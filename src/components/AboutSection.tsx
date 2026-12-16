import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Hand, Move, RotateCcw } from 'lucide-react';
import { Hint } from './Hint';
import { ABOUT_PORTRAITS, PROFILE } from '../data/portfolioData';
import { useDesktopPointerEnabled, useDraggableWindow } from './PreservedEffects';
import { ScrollTypewriter, Typed } from './ScrollTypewriter';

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
      className={`overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] [rotate:var(--card-rotate,0deg)] transition-[translate,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-[7px_7px_0px_0px_#FF7700] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        drag.isDragging
          ? 'shadow-[9px_9px_0px_0px_#FF7700]!'
          : 'shadow-[5px_5px_0px_0px_#FF7700]'
      } ${className}`}
    >
      {/* Preserved 3-Dot Retro-Desktop Title Bar */}
      <div
        {...drag.handleProps}
        className={`flex h-[42px] items-center justify-between gap-3 border-b border-[#FF7700] px-4 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset ${
          isAccent
            ? 'bg-[#002350] text-[#FAF0CA] focus-visible:ring-[#FAF0CA]'
            : 'bg-[#F4D35E] text-[#002350] focus-visible:ring-[#002350]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span aria-hidden="true" className="flex shrink-0 gap-[6px]">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className={`size-[12px] rounded-full border-2 bg-[#FAF0CA] ${
                  isAccent ? 'border-[#FAF0CA]' : 'border-[#002350]'
                }`}
              />
            ))}
          </span>
          <Typed
            text={title}
            block
            layerClassName="truncate"
            className="font-mono text-xs font-semibold tracking-[1.2px] uppercase"
          />
        </div>

        {ctx?.enabled && (
          <span
            className={`font-mono text-[10px] hidden sm:inline ${
              isAccent ? 'text-[#FAF0CA]/75' : 'text-[#002350]/75'
            }`}
          >
            <Hint label="Drag to move this window" icons={[Move]} iconClassName="size-3.5" />
          </span>
        )}
      </div>

      <div className={flush ? '' : 'px-5 py-6 sm:px-7'}>{children}</div>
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
  const [portraitIndex, setPortraitIndex] = useState(0);

  const activePortrait = ABOUT_PORTRAITS[portraitIndex] ?? ABOUT_PORTRAITS[0];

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
        className="relative z-10 border-b border-[#FF7700] bg-[#0E1016] py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
          {/* Editorial Section Header */}
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
                <ScrollTypewriter text="01. About" startRatio={0.96} endRatio={0.72} />
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#FAF0CA]"
              >
                <ScrollTypewriter
                  segments={[{ text: 'About ' }, { text: 'Me', className: 'text-[#FF7700]' }]}
                  startRatio={0.96}
                  endRatio={0.64}
                />
              </h2>
            </div>

            {hasAnyMoved ? (
              <button
                type="button"
                onClick={() => setResetToken((t) => t + 1)}
                aria-label="Reset windows"
                title="Reset windows"
                className="fade-swap inline-flex min-h-[40px] min-w-[40px] w-fit cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-[#FF7700] bg-[#07070A] px-2.5 py-2 font-mono text-xs text-[#FF7700] transition-colors hover:bg-[#FF7700] hover:text-white"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
              </button>
            ) : (
              desktopEnabled && (
                <Hint
                  label="You can drag these windows around"
                  icons={[Hand, Move]}
                  nudge={[Hand]}
                  className="fade-swap text-[#B0B3C0]"
                  iconClassName="size-4"
                />
              )
            )}
          </div>

          {/* Preserved Asymmetric Draggable Retro-Desktop Windows */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start lg:grid-cols-12 lg:gap-8">
            <div className="contents lg:col-span-8 lg:flex lg:flex-col lg:gap-8 lg:pt-2">
              <EditorialWindow title="about-me.txt" className="order-2 lg:order-none lg:mr-[4%]">
                <p className="font-mono text-xs font-medium text-[#F4D35E]">
                  <ScrollTypewriter text="Hi, I’m" startRatio={0.96} endRatio={0.72} />
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#FF7700] lg:text-4xl">
                  <ScrollTypewriter text="Andrei Acosta" startRatio={0.96} endRatio={0.65} />
                </h3>
                <div className="mt-4 space-y-3.5 text-[15px] leading-[1.7] text-[#B0B3C0]">
                  <p>
                    <ScrollTypewriter
                      text="I’m a UI/UX designer and developer pursuing a Bachelor of Industrial Technology major in Computer Technology at Bulacan State University. I enjoy learning by creating—bridging thoughtful interface design with front-end and full-stack engineering."
                      startRatio={0.97}
                      endRatio={0.54}
                    />
                  </p>
                  <p>
                    <ScrollTypewriter
                      text="My problem-solving approach starts with observing real user friction—such as manual attendance roll calls or laboratory equipment tracking—and crafting clean, intuitive, and enjoyable digital experiences."
                      startRatio={0.97}
                      endRatio={0.52}
                    />
                  </p>
                </div>
              </EditorialWindow>

              <div className="contents lg:grid lg:grid-cols-2 lg:items-start lg:gap-7">
                <EditorialWindow title="education" className="order-3 lg:order-none">
                  <h3 className="font-display text-xl font-semibold text-[#FF7700]">
                    <ScrollTypewriter text="Academic Background" startRatio={0.97} endRatio={0.64} />
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#FAF0CA]/90">
                    <ScrollTypewriter
                      text={`${PROFILE.education.degree} — ${PROFILE.education.institution}.`}
                      startRatio={0.97}
                      endRatio={0.56}
                    />
                  </p>
                  <p className="mt-3 font-mono text-xs font-medium text-[#F4D35E]">
                    <ScrollTypewriter
                      text={`Expected Graduation: ${PROFILE.education.expectedGraduation}`}
                      startRatio={0.97}
                      endRatio={0.58}
                    />
                  </p>
                </EditorialWindow>

                <EditorialWindow
                  title="career-direction"
                  variant="accent"
                  className="order-4 lg:order-none lg:mt-6 lg:[--card-rotate:1deg]"
                >
                  <h3 className="font-display text-xl font-semibold text-[#FF7700]">
                    <ScrollTypewriter text="Employment & Freelance" startRatio={0.97} endRatio={0.64} />
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#B0B3C0]">
                    <ScrollTypewriter
                      text={PROFILE.careerDirection}
                      startRatio={0.97}
                      endRatio={0.56}
                    />
                  </p>
                  <p className="mt-3 font-mono text-xs font-semibold text-[#F4D35E]">
                    <ScrollTypewriter
                      text={PROFILE.locationPreferences}
                      startRatio={0.97}
                      endRatio={0.58}
                    />
                  </p>
                </EditorialWindow>
              </div>
            </div>

            {/* Right Column: Real Uploaded Portrait Window + Core Focus */}
            <div className="contents lg:col-span-4 lg:flex lg:flex-col lg:gap-8">
              <EditorialWindow
                title="photo.jpg"
                flush
                className="order-1 lg:order-none lg:[--card-rotate:1deg]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#1a1d28] via-[#101219] to-[#07070a]">
                  {/* Subtle studio rim glow behind formal cutout portrait */}
                  {activePortrait.isCutout && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 35%, rgba(244,211,94,0.22), rgba(255,119,0,0.08) 45%, transparent 72%)',
                      }}
                    />
                  )}
                  <img
                    key={activePortrait.src}
                    src={activePortrait.src}
                    alt={activePortrait.alt}
                    draggable={false}
                    className={`fade-swap relative z-10 block size-full ${
                      activePortrait.isCutout
                        ? 'object-contain object-bottom pt-5'
                        : 'object-contain bg-[#0E1016]'
                    }`}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#FF7700] bg-[#0E1016] px-4 py-2.5 sm:px-5">
                  <p className="font-display text-sm font-semibold tracking-[0.02em] text-[#F4D35E]">
                    <Typed text="Open for employment & freelance!" />
                  </p>
                  <div
                    role="group"
                    aria-label="Switch portrait photo"
                    className="flex items-center gap-1"
                  >
                    {ABOUT_PORTRAITS.map((portrait, idx) => (
                      <button
                        key={portrait.id}
                        type="button"
                        onClick={() => setPortraitIndex(idx)}
                        aria-pressed={portraitIndex === idx}
                        className={`cursor-pointer rounded-[2px] px-2 py-1 font-mono text-[10px] transition-colors ${
                          portraitIndex === idx
                            ? 'bg-[#F4D35E] font-semibold text-[#002350]'
                            : 'text-[#B0B3C0] hover:bg-white/10 hover:text-[#FAF0CA]'
                        }`}
                      >
                        <Typed text={`0${idx + 1}`} showCaret={false} />
                      </button>
                    ))}
                  </div>
                </div>
              </EditorialWindow>

              <EditorialWindow
                title="interests.spec"
                className="order-5 md:col-span-2 lg:order-none lg:-ml-2 lg:[--card-rotate:-1deg]"
              >
                <h3 className="font-display text-xl font-semibold text-[#FF7700]">
                  <ScrollTypewriter
                    text="Design & Technical Focus"
                    startRatio={0.97}
                    endRatio={0.62}
                  />
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#B0B3C0]">
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 size-2 shrink-0 rounded-none bg-[#FF7700]" aria-hidden="true" />
                    <ScrollTypewriter
                      text="UI/UX design systems & motion choreography"
                      startRatio={0.97}
                      endRatio={0.58}
                    />
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 size-2 shrink-0 rounded-none bg-[#FF7700]" aria-hidden="true" />
                    <ScrollTypewriter
                      text="Front-end & full-stack web and mobile apps"
                      startRatio={0.97}
                      endRatio={0.58}
                    />
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="mt-1.5 size-2 shrink-0 rounded-none bg-[#FF7700]" aria-hidden="true" />
                    <ScrollTypewriter
                      text="Database architecture & usability testing"
                      startRatio={0.97}
                      endRatio={0.58}
                    />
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
