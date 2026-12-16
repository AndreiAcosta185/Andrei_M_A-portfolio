import React from 'react';
import type { LucideIcon } from 'lucide-react';

/**
 * A how-to hint shown as symbols instead of a sentence, e.g. a pointer and a flip arrow
 * for "click to flip". The words stay available: screen readers read `label`, and it
 * shows as a tooltip on hover. Icons listed in `nudge` bob gently to suggest motion.
 */
export const Hint: React.FC<{
  label: string;
  icons: LucideIcon[];
  nudge?: LucideIcon[];
  className?: string;
  iconClassName?: string;
  /** Extra visible bits after the icons, such as a "1/3" counter. */
  children?: React.ReactNode;
}> = ({ label, icons, nudge = [], className = '', iconClassName = 'size-3.5', children }) => (
  <span role="img" aria-label={label} title={label} className={`inline-flex items-center gap-1.5 ${className}`}>
    {icons.map((Icon, idx) => (
      <Icon
        key={idx}
        aria-hidden="true"
        className={`${iconClassName} shrink-0 ${nudge.includes(Icon) ? 'hint-nudge' : ''}`}
      />
    ))}
    {children}
  </span>
);
