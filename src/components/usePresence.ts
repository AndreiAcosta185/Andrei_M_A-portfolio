import { useEffect, useState } from 'react';

/** How long closing animations run (keep in step with the CSS in index.css). */
export const EXIT_MS = 200;

/**
 * Keeps something on screen long enough to animate it out.
 * Pass the thing that decides whether it shows (a boolean, or the selected item):
 * - `mounted` stays true while the closing animation plays, then turns false;
 * - `closing` is true during that closing animation (put it on `data-closing`);
 * - `item` is the last selected item, so a popup keeps its content while it fades out.
 */
export function usePresence<T>(value: T, exitMs = EXIT_MS) {
  const active = Boolean(value);
  const [wasActive, setWasActive] = useState(active);
  const [leaving, setLeaving] = useState(false);
  const [kept, setKept] = useState<T>(value);

  // Adjusting state while rendering (React's documented pattern) so the very first
  // render after closing already knows to stay mounted: no one-frame flash.
  if (active !== wasActive) {
    setWasActive(active);
    setLeaving(!active);
  }
  if (active && value !== kept) setKept(value);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setLeaving(false), exitMs);
    return () => window.clearTimeout(t);
  }, [leaving, exitMs]);

  return {
    mounted: active || leaving,
    closing: !active,
    item: (active ? value : kept) as T,
  };
}
