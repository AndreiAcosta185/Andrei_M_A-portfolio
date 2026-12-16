import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { usePresence } from './usePresence';

export interface DropdownOption<V extends string> {
  value: V;
  label: string;
}

/**
 * A select box whose menu slides open and shut smoothly (a native <select> opens the
 * phone's or browser's own list, which can't be animated). Works with a keyboard too:
 * arrows move, Enter or Space picks, Escape or Tab closes.
 */
export function Dropdown<V extends string>({
  label,
  value,
  options,
  onChange,
  className = '',
}: {
  /** What the control is for, read by screen readers. */
  label: string;
  value: V;
  options: DropdownOption<V>[];
  onChange: (value: V) => void;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const presence = usePresence(open);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listId = useId();
  const current = options.find((o) => o.value === value) ?? options[0];

  // Close when tapping or clicking anywhere else.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // Move focus to the chosen option when the menu opens.
  useEffect(() => {
    if (!open) return;
    const idx = Math.max(0, options.findIndex((o) => o.value === value));
    optionRefs.current[idx]?.focus({ preventScroll: true });
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus({ preventScroll: true });
  };

  const pick = (v: V) => {
    onChange(v);
    close();
  };

  const onListKey = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = (idx + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
      optionRefs.current[next]?.focus({ preventScroll: true });
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      optionRefs.current[e.key === 'Home' ? 0 : options.length - 1]?.focus({ preventScroll: true });
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      close(false);
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={presence.mounted ? listId : undefined}
        aria-label={`${label}: ${current.label}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[6px] border border-[#FF7700] bg-[#0E1016] py-2 pr-3 pl-3.5 font-mono text-xs font-semibold text-[#FAF0CA] transition-colors hover:bg-[#191C27] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D35E]"
      >
        <span key={current.value} className="fade-swap">
          {current.label}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-4 text-[#F4D35E] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {presence.mounted && (
        <div
          id={listId}
          role="listbox"
          aria-label={label}
          data-closing={presence.closing || undefined}
          className="menu-pop absolute top-[calc(100%+6px)] left-0 z-30 min-w-full overflow-hidden rounded-[8px] border border-[#FF7700] bg-[#0E1016] p-1 shadow-[4px_4px_0px_0px_#FF7700]"
        >
          {options.map((opt, idx) => {
            const selected = opt.value === value;
            return (
              <button
                key={opt.value}
                ref={(el) => {
                  optionRefs.current[idx] = el;
                }}
                type="button"
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                onClick={() => pick(opt.value)}
                onKeyDown={(e) => onListKey(e, idx)}
                style={{ animationDelay: `${idx * 30}ms` }}
                className={`fade-swap flex w-full cursor-pointer items-center justify-between gap-4 rounded-[5px] px-3 py-2 text-left font-mono text-xs whitespace-nowrap transition-colors focus:outline-none ${
                  selected
                    ? 'bg-[#F4D35E] font-semibold text-[#002350]'
                    : 'text-[#FAF0CA] hover:bg-white/10 focus:bg-white/10'
                }`}
              >
                <span>{opt.label}</span>
                {selected && <Check className="size-3.5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
