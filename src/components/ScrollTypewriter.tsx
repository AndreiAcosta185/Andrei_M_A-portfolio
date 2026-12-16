import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

export interface TypewriterSegment {
  text: string;
  className?: string;
}

/**
 * Text starts translucent and a glow sweeps across it like karaoke lyrics: the letters it
 * reaches light up, brighten through a soft edge and settle solid behind it.
 * The reveal plays once and the text then stays solid.
 * How it decides when to sweep:
 * - scroll: the cursor follows the scroll position while the text moves up the screen.
 * - inview: sweeps by itself the first time the text comes into view (carousels, sticky decks).
 * - auto: sweeps by itself as soon as it appears (popups and dialogs).
 */
export type TypewriterMode = 'scroll' | 'inview' | 'auto';

const TypewriterModeContext = createContext<TypewriterMode>('scroll');

/** Sets the typing mode for every typewriter inside it, e.g. "auto" inside a popup. */
export const TypewriterScope: React.FC<{ mode: TypewriterMode; children: React.ReactNode }> = ({
  mode,
  children,
}) => <TypewriterModeContext.Provider value={mode}>{children}</TypewriterModeContext.Provider>;

interface ScrollTypewriterProps {
  text?: string;
  segments?: TypewriterSegment[];
  className?: string;
  /** Classes applied to the text layers themselves, e.g. "truncate" or "line-clamp-2". */
  layerClassName?: string;
  /** Render as a block-level grid instead of inline (needed for truncate / line-clamp). */
  block?: boolean;
  /** Viewport height ratio where typing begins (default 0.96 = near bottom edge) */
  startRatio?: number;
  /** Viewport height ratio where typing completes (default 0.54 = upper-middle) */
  endRatio?: number;
  /** Show the glow on the letters while the reveal is in progress */
  showCaret?: boolean;
  /** Optional alignment inside flex/grid parents */
  align?: 'inherit' | 'left' | 'right' | 'center';
  /** Overrides the mode set by the nearest TypewriterScope. */
  mode?: TypewriterMode;
}

type Listener = () => void;
const listeners = new Set<Listener>();
let rafId = 0;
let isBound = false;

const flushListeners = () => {
  rafId = 0;
  listeners.forEach((fn) => fn());
};

const scheduleFlush = () => {
  if (!rafId) {
    rafId = window.requestAnimationFrame(flushListeners);
  }
};

const subscribeScroll = (fn: Listener) => {
  listeners.add(fn);
  if (!isBound && typeof window !== 'undefined') {
    window.addEventListener('scroll', scheduleFlush, { passive: true });
    window.addEventListener('resize', scheduleFlush);
    isBound = true;
  }
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0 && isBound && typeof window !== 'undefined') {
      window.removeEventListener('scroll', scheduleFlush);
      window.removeEventListener('resize', scheduleFlush);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      isBound = false;
    }
  };
};

const isReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Self-sweep speed: ms per character, clamped so short labels and long paragraphs both feel quick. */
const MS_PER_CHAR = 16;
const MIN_TYPE_MS = 320;
const MAX_TYPE_MS = 1000;

/** How see-through the text is before the glow reaches it. */
const FADED_OPACITY = 0.4;
/** Characters over which a letter goes from translucent to solid (a soft edge, not a hard step). */
const EDGE_CHARS = 2.5;
/** Characters behind the head that still glow, fading out. */
const GLOW_CHARS = 6;

const smoothstep = (t: number) => t * t * (3 - 2 * t);

export const ScrollTypewriter: React.FC<ScrollTypewriterProps> = ({
  text,
  segments,
  className = '',
  layerClassName = '',
  block = false,
  startRatio = 0.96,
  endRatio = 0.54,
  showCaret = true,
  align = 'inherit',
  mode: modeProp,
}) => {
  const scopeMode = useContext(TypewriterModeContext);
  const mode = modeProp ?? scopeMode;

  const normalizedSegments = useMemo<TypewriterSegment[]>(
    () => (segments && segments.length > 0 ? segments : [{ text: text ?? '' }]),
    [segments, text]
  );

  const totalChars = useMemo(
    () => normalizedSegments.reduce((sum, seg) => sum + seg.text.length, 0),
    [normalizedSegments]
  );

  const fullText = useMemo(
    () => normalizedSegments.map((seg) => seg.text).join(''),
    [normalizedSegments]
  );

  const rootRef = useRef<HTMLSpanElement | null>(null);
  const progressRef = useRef(0);
  const animRef = useRef(0);
  const totalRef = useRef(totalChars);
  totalRef.current = totalChars;

  // Where the glowing head is, in characters. It runs GLOW_CHARS past the end so the
  // last letters finish brightening and the glow fades out before the reveal stops.
  const [headPos, setHeadPos] = useState<number>(() =>
    isReducedMotion() ? totalChars + GLOW_CHARS : 0
  );

  const applyProgress = (p: number) => {
    progressRef.current = p;
    const span = totalRef.current + GLOW_CHARS;
    // Quarter-character steps: smooth enough to glide mid-letter, without a render per pixel.
    const next = p >= 1 ? span : Math.round(p * span * 4) / 4;
    setHeadPos((prev) => (prev !== next ? next : prev));
  };

  const stopTyping = () => {
    if (animRef.current) {
      window.cancelAnimationFrame(animRef.current);
      animRef.current = 0;
    }
  };

  const typeToEnd = () => {
    if (animRef.current || progressRef.current >= 1) return;
    const from = progressRef.current;
    const duration = Math.min(
      MAX_TYPE_MS,
      Math.max(MIN_TYPE_MS, totalRef.current * (1 - from) * MS_PER_CHAR)
    );
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      applyProgress(from + (1 - from) * t);
      animRef.current = t < 1 ? window.requestAnimationFrame(step) : 0;
    };
    animRef.current = window.requestAnimationFrame(step);
  };

  // Keep the visible slice in step when the text itself changes (e.g. a live counter).
  useEffect(() => {
    applyProgress(progressRef.current);
  }, [totalChars]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    if (isReducedMotion() || totalChars === 0) {
      applyProgress(1);
      return;
    }

    if (mode === 'auto') {
      typeToEnd();
      return stopTyping;
    }

    if (mode === 'inview') {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          typeToEnd();
          io.disconnect();
        }
      });
      io.observe(el);
      return () => {
        io.disconnect();
        stopTyping();
      };
    }

    // mode === 'scroll'
    const measure = (entering = false) => {
      if (animRef.current) return;
      const vh = window.innerHeight || 800;
      const rect = el.getBoundingClientRect();
      const startY = vh * startRatio;
      const endY = vh * endRatio;
      const spanPx = Math.max(80, startY - endY);
      const raw = (startY - rect.top) / spanPx;
      const atPageBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 4;

      // Already above the finish line when it comes into view (a jump link or a reload
      // mid-page), or the page can't scroll far enough to finish it: sweep by itself.
      if ((entering && raw >= 1) || atPageBottom) {
        typeToEnd();
        return;
      }

      const p = Math.min(1, Math.max(0, raw));
      if (p > progressRef.current) applyProgress(p);
      if (progressRef.current >= 1) done();
    };

    const done = () => {
      io.disconnect();
      unsubscribe?.();
      unsubscribe = null;
    };

    let unsubscribe: (() => void) | null = null;
    const onScroll = () => measure(false);

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (progressRef.current >= 1) return done();
        if (entry.isIntersecting) {
          measure(true);
          if (!unsubscribe && progressRef.current < 1) unsubscribe = subscribeScroll(onScroll);
        } else {
          unsubscribe?.();
          unsubscribe = null;
        }
      }
    });
    io.observe(el);

    return () => {
      io.disconnect();
      unsubscribe?.();
      stopTyping();
    };
  }, [mode, totalChars, startRatio, endRatio]);

  const isTyping = showCaret && headPos > 0 && headPos < totalChars + GLOW_CHARS;

  const alignClass =
    align === 'right'
      ? 'text-right'
      : align === 'center'
      ? 'text-center'
      : align === 'left'
      ? 'text-left'
      : '';

  // Characters at or behind the glow window are solid, characters ahead of the head are
  // translucent, and only the handful in between are drawn one by one with their own
  // brightness and glow, so long paragraphs stay a few spans.
  const solidUpTo = Math.max(0, Math.floor(headPos - GLOW_CHARS));
  const fadedFrom = Math.min(totalChars, Math.ceil(headPos));

  const renderEdgeChar = (ch: string, index: number, segClass: string | undefined, key: string) => {
    const behind = headPos - index - 0.5; // how far the head has passed this character
    const fill = smoothstep(Math.min(1, Math.max(0, behind / EDGE_CHARS)));
    const opacity = FADED_OPACITY + (1 - FADED_OPACITY) * fill;
    const glow =
      isTyping && behind > 0
        ? behind < 1
          ? behind
          : Math.max(0, 1 - (behind - 1) / (GLOW_CHARS - 1))
        : 0;
    const style: React.CSSProperties = { opacity };
    if (glow > 0.02) {
      style.textShadow = [
        `0 0 ${(3 * glow).toFixed(1)}px rgba(255,244,230,${(0.85 * glow).toFixed(2)})`,
        `0 0 ${(9 * glow).toFixed(1)}px color-mix(in srgb, currentColor ${Math.round(80 * glow)}%, transparent)`,
        `0 0 ${(18 * glow).toFixed(1)}px rgba(255,119,0,${(0.55 * glow).toFixed(2)})`,
      ].join(', ');
    }
    return (
      <span key={key} className={segClass} style={style}>
        {ch}
      </span>
    );
  };

  let offset = 0;

  return (
    <span
      ref={rootRef}
      className={`${
        block ? 'grid min-w-0 grid-cols-[minmax(0,1fr)]' : 'inline-grid'
      } align-top ${alignClass} ${className}`}
    >
      {/* Full text for screen readers, which skip the animated layer below */}
      <span className="sr-only">{fullText}</span>

      {/* All text is always laid out, so the reveal never shifts the layout. */}
      <span aria-hidden="true" className={layerClassName}>
        {normalizedSegments.map((seg, idx) => {
          const segStart = offset;
          const segEnd = offset + seg.text.length;
          offset = segEnd;
          const solidEnd = Math.min(segEnd, Math.max(segStart, solidUpTo));
          const fadedStart = Math.max(solidEnd, Math.min(segEnd, Math.max(segStart, fadedFrom)));
          const edge: React.ReactNode[] = [];
          for (let i = solidEnd; i < fadedStart; i++) {
            edge.push(renderEdgeChar(seg.text[i - segStart], i, seg.className, `${idx}-${i}`));
          }
          return (
            <React.Fragment key={idx}>
              {solidEnd > segStart && (
                <span className={seg.className}>{seg.text.slice(0, solidEnd - segStart)}</span>
              )}
              {edge}
              {fadedStart < segEnd && (
                <span className={seg.className} style={{ opacity: FADED_OPACITY }}>
                  {seg.text.slice(fadedStart - segStart)}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </span>
    </span>
  );
};

/** Short alias used for typing everyday labels. */
export const Typed = ScrollTypewriter;
