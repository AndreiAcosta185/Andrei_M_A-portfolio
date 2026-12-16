import React, { useEffect, useMemo, useRef, useState } from 'react';

export interface TypewriterSegment {
  text: string;
  className?: string;
}

interface ScrollTypewriterProps {
  text?: string;
  segments?: TypewriterSegment[];
  className?: string;
  /** Viewport height ratio where typing begins (default 0.96 = near bottom edge) */
  startRatio?: number;
  /** Viewport height ratio where typing completes (default 0.54 = upper-middle) */
  endRatio?: number;
  /** Show blinking amber caret while actively mid-typing */
  showCaret?: boolean;
  /** Optional alignment inside flex/grid parents */
  align?: 'inherit' | 'left' | 'right' | 'center';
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

export const ScrollTypewriter: React.FC<ScrollTypewriterProps> = ({
  text,
  segments,
  className = '',
  startRatio = 0.96,
  endRatio = 0.54,
  showCaret = true,
  align = 'inherit',
}) => {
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
  const maxProgressRef = useRef(0);
  const [visibleChars, setVisibleChars] = useState<number>(() =>
    isReducedMotion() ? totalChars : 0
  );

  useEffect(() => {
    if (isReducedMotion() || totalChars === 0) {
      maxProgressRef.current = 1;
      setVisibleChars(totalChars);
      return;
    }

    const measure = () => {
      const el = rootRef.current;
      if (!el) return;

      const vh = window.innerHeight || 800;
      const rect = el.getBoundingClientRect();
      const startY = vh * startRatio;
      const endY = vh * endRatio;
      const spanPx = Math.max(80, startY - endY);

      let progress = (startY - rect.top) / spanPx;
      if (rect.bottom < 0 || rect.top <= endY) {
        progress = 1;
      } else if (progress < 0) {
        progress = 0;
      } else if (progress > 1) {
        progress = 1;
      }

      if (progress > maxProgressRef.current) {
        maxProgressRef.current = progress;
      }

      const nextChars = Math.min(totalChars, Math.floor(maxProgressRef.current * totalChars));
      setVisibleChars((prev) => (prev !== nextChars ? nextChars : prev));
    };

    measure();
    const unsubscribe = subscribeScroll(measure);
    return unsubscribe;
  }, [totalChars, startRatio, endRatio]);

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
      aria-label={fullText}
      className={`inline-grid align-top ${alignClass} ${className}`}
    >
      {/* Reserve exact multi-line layout box so scrolling never causes layout jump */}
      <span aria-hidden="true" className="col-start-1 row-start-1 invisible select-none">
        {normalizedSegments.map((seg, idx) => (
          <span key={idx} className={seg.className}>
            {seg.text}
          </span>
        ))}
      </span>

      {/* Actively typed overlay synced to downward scroll speed */}
      <span aria-hidden="true" className="col-start-1 row-start-1 self-start">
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
