import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

export interface TypewriterSegment {
  text: string;
  className?: string;
}

/**
 * How a typewriter decides when to type:
 * - scroll: typing follows the scroll position while the text moves up the screen.
 * - inview: types by itself whenever the text comes into view (sideways carousels, sticky decks).
 * - auto: types by itself as soon as it appears (popups and dialogs).
 * In every mode the text erases when it leaves the screen and types again when it returns.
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
  /** Show blinking amber caret while actively mid-typing */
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

  const erase = () => {
    stopTyping();
    applyProgress(0);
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
      erase();
      typeToEnd();
      return stopTyping;
    }

    if (mode === 'inview') {
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) typeToEnd();
          else erase();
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

      // Came back in from above (scrolling up or a jump link), or the page can't scroll
      // far enough to finish it: type it out by itself instead of snapping it in.
      if ((entering && raw >= 1) || atPageBottom) {
        typeToEnd();
        return;
      }

      const p = Math.min(1, Math.max(0, raw));
      if (p > progressRef.current) applyProgress(p);
    };

    let unsubscribe: (() => void) | null = null;
    const onScroll = () => measure(false);

    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          measure(true);
          if (!unsubscribe) unsubscribe = subscribeScroll(onScroll);
        } else {
          unsubscribe?.();
          unsubscribe = null;
          erase();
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

  return (
    <span
      ref={rootRef}
      className={`${
        block ? 'grid min-w-0 grid-cols-[minmax(0,1fr)]' : 'inline-grid'
      } align-top ${alignClass} ${className}`}
    >
      {/* Full text for screen readers, which skip the animated layers below */}
      <span className="sr-only">{fullText}</span>

      {/* Reserve exact multi-line layout box so typing never causes layout jump */}
      <span
        aria-hidden="true"
        className={`col-start-1 row-start-1 invisible select-none ${layerClassName}`}
      >
        {normalizedSegments.map((seg, idx) => (
          <span key={idx} className={seg.className}>
            {seg.text}
          </span>
        ))}
      </span>

      {/* Actively typed overlay */}
      <span aria-hidden="true" className={`col-start-1 row-start-1 self-start ${layerClassName}`}>
        {normalizedSegments.map((seg, idx) => {
          if (remaining <= 0) return null;
          const sliceLen = Math.min(seg.text.length, remaining);
          remaining -= sliceLen;
          return (
            <span key={idx} className={seg.className}>
              {seg.text.slice(0, sliceLen)}
            </span>
          );
        })}
        {isTyping && (
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[0.88em] w-[2px] translate-y-[0.08em] bg-[#FF7700] animate-pulse"
          />
        )}
      </span>
    </span>
  );
};

/** Short alias used for typing everyday labels. */
export const Typed = ScrollTypewriter;
