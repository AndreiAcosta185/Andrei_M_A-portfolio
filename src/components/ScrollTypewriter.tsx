import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

export interface TypewriterSegment {
  text: string;
  className?: string;
}

/**
 * Text starts translucent and a glowing cursor sweeps across it, leaving solid text behind.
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
  /** Show the glowing cursor while the reveal is in progress */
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

/** Self-typing speed: ms per character, clamped so short labels and long paragraphs both feel quick. */
const MS_PER_CHAR = 12;
const MIN_TYPE_MS = 160;
const MAX_TYPE_MS = 750;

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

  const [visibleChars, setVisibleChars] = useState<number>(() =>
    isReducedMotion() ? totalChars : 0
  );

  const applyProgress = (p: number) => {
    progressRef.current = p;
    const total = totalRef.current;
    const next = p >= 1 ? total : Math.min(total, Math.floor(p * total));
    setVisibleChars((prev) => (prev !== next ? next : prev));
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

  const isTyping = showCaret && visibleChars > 0 && visibleChars < totalChars;

  const alignClass =
    align === 'right'
      ? 'text-right'
      : align === 'center'
      ? 'text-center'
      : align === 'left'
      ? 'text-left'
      : '';

  let remaining = visibleChars;
  let cursorPlaced = false;

  const cursor = (
    <span aria-hidden="true" className="relative inline-block h-[1em] w-0 align-[-0.12em]">
      <span className="absolute top-[-0.06em] left-0 h-[1.12em] w-[2px] -translate-x-1/2 rounded-full bg-[#FFB066] shadow-[0_0_4px_1px_#FF7700,0_0_12px_4px_rgba(255,119,0,0.55)]" />
    </span>
  );

  return (
    <span
      ref={rootRef}
      className={`${
        block ? 'grid min-w-0 grid-cols-[minmax(0,1fr)]' : 'inline-grid'
      } align-top ${alignClass} ${className}`}
    >
      {/* Full text for screen readers, which skip the animated layer below */}
      <span className="sr-only">{fullText}</span>

      {/* All text is always laid out, so the reveal never shifts the layout:
          solid before the cursor, translucent after it. */}
      <span aria-hidden="true" className={layerClassName}>
        {normalizedSegments.map((seg, idx) => {
          const solidLen = Math.max(0, Math.min(seg.text.length, remaining));
          remaining -= solidLen;
          const showCursorHere = isTyping && !cursorPlaced && solidLen < seg.text.length;
          if (showCursorHere) cursorPlaced = true;
          return (
            <React.Fragment key={idx}>
              {solidLen > 0 && <span className={seg.className}>{seg.text.slice(0, solidLen)}</span>}
              {showCursorHere && cursor}
              {solidLen < seg.text.length && (
                <span className={`${seg.className ?? ''} opacity-25`}>{seg.text.slice(solidLen)}</span>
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
