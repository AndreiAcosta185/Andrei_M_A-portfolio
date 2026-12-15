import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PORTFOLIO_ASSETS, PROFILE } from '../data/portfolioData';
import { useDesktopPointerEnabled, useDraggableWindow } from './PreservedEffects';

interface WindowManagerContextValue {
  enabled: boolean;
  sectionRef: React.RefObject<HTMLElement | null>;
  zIndexOf: (id: string) => number | undefined;
  bringToFront: (id: string) => void;
  setMoved: (id: string, moved: boolean) => void;
  resetToken: number;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

interface EditorialWindowProps {
  title: string;
  variant?: 'default' | 'accent';
  flush?: boolean;
  className?: string;
  children: React.ReactNode;
}

const EditorialWindow: React.FC<EditorialWindowProps> = ({
  title,
  variant = 'default',
  flush = false,
  className = '',
  children,
}) => {
  const ctx = useContext(WindowManagerContext);
  const onActivate = useCallback(() => ctx?.bringToFront(title), [ctx, title]);
  const onMovedChange = useCallback((moved: boolean) => ctx?.setMoved(title, moved), [ctx, title]);

  const drag = useDraggableWindow({
    enabled: Boolean(ctx?.enabled),
    label: title,
    boundsRef: ctx?.sectionRef ?? { current: null },
    onActivate,
    onMovedChange,
    resetToken: ctx?.resetToken ?? 0,
  });

  const isAccent = variant === 'accent';

  return (
    <article
      ref={drag.cardRef}
      aria-label={title}
      onPointerDownCapture={onActivate}
      style={{
        ...(drag.style ?? {}),
        zIndex: ctx?.zIndexOf(title),
      }}
      className={`overflow-hidden rounded-xl border bg-[#181920] [rotate:var(--card-rotate,0deg)] transition-[translate,box-shadow,border-color] duration-200 ease-out motion-reduce:transition-none ${
        isAccent ? 'border-[#FF7700]/45' : 'border-white/10 hover:border-[#FF7700]/40'
      } ${
        drag.isDragging
          ? 'border-[#FF7700] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.85)]'
          : 'shadow-[0_12px_32px_-16px_rgba(0,0,0,0.7)]'
      } ${className}`}
    >
      {/* Draggable Window Title Bar */}
      <div
        {...drag.handleProps}
        className={`flex h-10 items-center justify-between border-b px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
          isAccent
            ? 'border-[#FF7700]/30 bg-[#1E1A16] focus-visible:ring-[#FF7700]'
            : 'border-white/[0.08] bg-[#111216] focus-visible:ring-[#F4D35E]'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span aria-hidden="true" className="flex shrink-0 gap-1.5">
            <span className="size-2.5 rounded-full border border-white/25 bg-[#FF7700]/80" />
            <span className="size-2.5 rounded-full border border-white/25 bg-[#F4D35E]/75" />
            <span className="size-2.5 rounded-full border border-white/25 bg-white/20" />
          </span>
          <span className="truncate font-mono text-[11px] font-medium tracking-[0.06em] text-[#A1A1AA]">
            {title}
          </span>
        </div>

        {ctx?.enabled && (
          <span className="font-mono text-[10px] text-[#71717A] hidden sm:inline">
            Drag
          </span>
        )}
      </div>

      <div className={flush ? '' : 'p-6 sm:p-7'}>{children}</div>
    </article>
  );
};

export const AboutSection: React.FC = () => {
  const desktopEnabled = useDesktopPointerEnabled();
  const sectionRef = useRef<HTMLElement | null>(null);
  const topZRef = useRef(1);
  const [zMap, setZMap] = useState<Record<string, number>>({});
  const [movedMap, setMovedMap] = useState<Record<string, boolean>>({});
  const [resetToken, setResetToken] = useState(0);

  const bringToFront = useCallback((id: string) => {
    setZMap((prev) => (prev[id] === topZRef.current ? prev : { ...prev, [id]: ++topZRef.current }));
  }, []);

  const setMoved = useCallback((id: string, moved: boolean) => {
    setMovedMap((prev) => (prev[id] === moved ? prev : { ...prev, [id]: moved }));
  }, []);

  const hasAnyMoved = desktopEnabled && Object.values(movedMap).some(Boolean);

  const contextValue = useMemo<WindowManagerContextValue>(
    () => ({
      enabled: desktopEnabled,
      sectionRef,
      zIndexOf: (id) => zMap[id],
      bringToFront,
      setMoved,
      resetToken,
    }),
    [desktopEnabled, zMap, bringToFront, setMoved, resetToken]
  );

  return (
    <WindowManagerContext.Provider value={contextValue}>
      <section
        ref={sectionRef}
        id="about"
        aria-labelledby="about-heading"
        className="relative z-10 border-b border-white/[0.08] bg-[#111216] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
          {/* Editorial Section Header */}
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">01. About</p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F1EA]"
              >
                Design craft grounded in engineering discipline.
              </h2>
            </div>

            {hasAnyMoved ? (
              <button
                type="button"
                onClick={() => setResetToken((t) => t + 1)}
                className="inline-flex min-h-[40px] w-fit cursor-pointer items-center gap-2 rounded-md border border-[#FF7700]/60 bg-[#181920] px-3.5 py-2 font-mono text-xs text-[#FF7700] transition-colors hover:bg-[#FF7700] hover:text-[#09090B]"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                <span>Reset windows</span>
              </button>
            ) : (
              desktopEnabled && (
                <p className="font-mono text-xs text-[#71717A]">
                  Interactive desktop — drag window bars or double-click to reset
                </p>
              )
            )}
          </div>

          {/* Asymmetric Draggable Editorial Windows Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
            {/* Left / Primary Editorial Narrative */}
            <div className="contents lg:col-span-8 lg:flex lg:flex-col lg:gap-7">
              <EditorialWindow title="about-andrei.md" className="order-2 lg:order-none">
                <p className="font-mono text-xs text-[#FF7700]">Philosophy &amp; Approach</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA] lg:text-3xl">
                  Solving real problems with clarity, restraint, and playable craft.
                </h3>
                <div className="mt-4 space-y-4 text-[15px] leading-[1.7] text-[#A1A1AA]">
                  <p>
                    I’m Andrei Acosta, a UI/UX designer and developer pursuing a{' '}
                    <span className="text-[#F4F1EA]">
                      Bachelor of Industrial Technology major in Computer Technology
                    </span>{' '}
                    at Bulacan State University. I enjoy bridging design thinking with hands-on
                    front-end and full-stack implementation so interfaces feel intentional both on
                    the canvas and in the browser.
                  </p>
                  <p>
                    My problem-solving approach begins with observing friction in everyday systems—like
                    manual classroom roll calls, laboratory equipment logs, or campus portals—then
                    simplifying flows through wireframing, interactive prototyping, and iterative
                    usability evaluation.
                  </p>
                </div>
              </EditorialWindow>

              <div className="contents lg:grid lg:grid-cols-2 lg:gap-7">
                <EditorialWindow title="education.txt" className="order-3 lg:order-none">
                  <p className="font-mono text-xs text-[#F4D35E]">Educational Background</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F1EA]">
                    Bulacan State University
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[#71717A]">
                    College of Industrial Technology · Expected {PROFILE.education.expectedGraduation}
                  </p>
                </EditorialWindow>

                <EditorialWindow
                  title="career-direction.json"
                  variant="accent"
                  className="order-4 lg:order-none lg:[--card-rotate:0.6deg]"
                >
                  <p className="font-mono text-xs text-[#FF7700]">Career Direction</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F4F1EA]">
                    Employment &amp; Freelance
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {PROFILE.careerDirection}
                  </p>
                  <p className="mt-3 font-mono text-xs text-[#F4D35E]">
                    {PROFILE.locationPreferences}
                  </p>
                </EditorialWindow>
              </div>
            </div>

            {/* Right / Portrait & Technical Interests */}
            <div className="contents lg:col-span-4 lg:flex lg:flex-col lg:gap-7">
              <EditorialWindow
                title="portrait.jpg"
                flush
                className="order-1 lg:order-none lg:[--card-rotate:0.8deg]"
              >
                <div className="relative aspect-[3/4] w-full bg-[#09090B]">
                  <img
                    src={PORTFOLIO_ASSETS.portraitEditorial}
                    alt="Editorial studio portrait of Andrei Acosta"
                    referrerPolicy="no-referrer"
                    className="block size-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#181920] to-transparent"
                  />
                </div>
                <div className="border-t border-white/[0.08] px-6 py-4">
                  <p className="font-display text-base font-semibold text-[#F4F1EA]">
                    Andrei Acosta
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[#A1A1AA]">
                    UI/UX Designer · Front-End &amp; Full-Stack
                  </p>
                </div>
              </EditorialWindow>

              <EditorialWindow
                title="interests.spec"
                className="order-5 md:col-span-2 lg:order-none lg:[--card-rotate:-0.6deg]"
              >
                <p className="font-mono text-xs text-[#FF7700]">Design &amp; Technical Focus</p>
                <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 bg-[#FF7700]" aria-hidden="true" />
                    <span>Design systems, editorial typography &amp; motion choreography</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 bg-[#FF7700]" aria-hidden="true" />
                    <span>Accessible responsive web apps &amp; mobile interface engineering</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 bg-[#FF7700]" aria-hidden="true" />
                    <span>Relational database structure &amp; practical usability testing</span>
                  </li>
                </ul>
              </EditorialWindow>
            </div>
          </div>
        </div>
      </section>
    </WindowManagerContext.Provider>
  );
};
