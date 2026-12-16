import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsDown,
  Eye,
  Lock,
  Mail,
  Pointer,
  X,
} from 'lucide-react';
import {
  PROJECTS,
  ProjectFilter,
  ProjectGalleryItem,
  ProjectItem,
} from '../data/portfolioData';
import { CaseStudyDetailView } from './CaseStudyDetailView';
import { ScrollTypewriter, Typed, TypewriterScope } from './ScrollTypewriter';
import { Portal } from './Portal';
import { Hint } from './Hint';
import { usePresence } from './usePresence';
import { Dropdown } from './Dropdown';

interface ProjectsSectionProps {
  requestedCaseStudy?: { id: 'citracker' | 'posture-vest'; nonce: number } | null;
}

const AmplifiedCitVisual: React.FC = () => (
  <div className="relative flex size-full flex-col justify-between overflow-hidden bg-[#0E1016] p-5 text-[#FAF0CA]">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-25"
      style={{
        backgroundImage:
          'radial-gradient(circle at 80% 20%, rgba(255,119,0,0.5), transparent 55%)',
      }}
    />
    <div className="relative flex items-center justify-between border-b border-[#FF7700] pb-3">
      <Typed
        text="CIT ORGANIZATIONS HUB"
        className="font-mono text-[11px] tracking-[0.08em] text-[#FF7700]"
      />
      <Typed text="IDENTITY SYSTEM" className="font-mono text-[10px] text-[#F4D35E]" />
    </div>
    <div className="relative my-auto py-3">
      <p className="font-display text-2xl font-semibold leading-tight text-[#FAF0CA]">
        <Typed text="Amplified Campus Voices" />
      </p>
      <p className="mt-1.5 text-xs text-[#B4B6C2]">
        <Typed text="Unified event calendar · Org directory · Editorial publication grid" />
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {['Events', 'Officers', 'Bulletins'].map((item, i) => (
          <div key={item} className="rounded-[6px] border border-[#FF7700] bg-[#14151C] p-2.5">
            <Typed text={`0${i + 1}`} showCaret={false} className="font-mono text-[10px] text-[#FF7700]" />
            <p className="mt-1 text-xs font-medium text-[#FAF0CA]">
              <Typed text={item} />
            </p>
          </div>
        ))}
      </div>
    </div>
    <div className="relative flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#7A7D8C]">
      <Typed text="Typography: Fraunces / Sans" />
      <Typed text="Prototype Visual" className="text-[#F4D35E]" />
    </div>
  </div>
);

const InteractiveAuthUiVisual: React.FC = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('andrei.student@bulsu.edu.ph');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!email.includes('@')) {
      setFeedback('Enter a valid email address.');
      return;
    }
    setFeedback(
      mode === 'login' ? 'Sign-in validation passed (demo).' : 'Account validation passed (demo).'
    );
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex size-full flex-col justify-between bg-[#0E1016] p-4 sm:p-5 text-[#FAF0CA]"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#FF7700] pb-2.5">
        <Typed
          text="LIVE MICRO-PROTOTYPE"
          className="font-mono text-[10px] tracking-[0.06em] text-[#FF7700]"
        />
        <div className="flex items-center gap-1 rounded-[4px] bg-black p-0.5 border border-white/10">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setFeedback(null);
            }}
            className={`cursor-pointer rounded-[2px] px-2 py-1 text-[11px] font-medium transition-colors ${
              mode === 'login' ? 'bg-[#F4D35E] text-[#002350] font-semibold' : 'text-[#B4B6C2] hover:text-[#FAF0CA]'
            }`}
          >
            <Typed text="Sign In" />
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setFeedback(null);
            }}
            className={`cursor-pointer rounded-[2px] px-2 py-1 text-[11px] font-medium transition-colors ${
              mode === 'register'
                ? 'bg-[#F4D35E] text-[#002350] font-semibold'
                : 'text-[#B4B6C2] hover:text-[#FAF0CA]'
            }`}
          >
            <Typed text="Register" />
          </button>
        </div>
      </div>

      <form onSubmit={handleDemoSubmit} className="my-auto space-y-2.5 py-2">
        <div className="flex items-center gap-2 rounded-[4px] border border-white/15 bg-[#14151C] px-2.5 py-1.5">
          <Mail className="size-3.5 shrink-0 text-[#FF7700]" aria-hidden="true" />
          <input
            type="email"
            aria-label="Demo email input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent text-xs text-[#FAF0CA] outline-none"
          />
        </div>
        <div className="flex items-center gap-2 rounded-[4px] border border-white/15 bg-[#14151C] px-2.5 py-1.5">
          <Lock className="size-3.5 shrink-0 text-[#FF7700]" aria-hidden="true" />
          <input
            type="password"
            aria-label="Demo password input"
            defaultValue="••••••••••"
            className="w-full bg-transparent text-xs text-[#FAF0CA] outline-none"
          />
        </div>
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <button
            type="submit"
            className="cursor-pointer rounded-[2px] bg-[#F4D35E] px-3 py-1.5 text-[11px] font-semibold text-[#002350] transition-colors hover:bg-[#FF7700] hover:text-white"
          >
            <Typed text={mode === 'login' ? 'Test Sign In' : 'Test Register'} />
          </button>
          {feedback && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F4D35E]">
              <CheckCircle2 className="size-3 shrink-0" aria-hidden="true" />
              <Typed
                text={feedback}
                block
                layerClassName="truncate"
                className="max-w-[160px]"
              />
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export const ProjectMediaPreview: React.FC<{
  project: ProjectItem;
  activeMedia?: ProjectGalleryItem;
}> = ({ project, activeMedia }) => {
  const media = activeMedia ?? project.image;

  if (media) {
    const bgClass = activeMedia?.bgClass ?? 'bg-[#07070A]';
    const fitClass = media.fit === 'cover' ? 'object-cover' : 'object-contain';
    return (
      <div className={`flex size-full items-center justify-center ${bgClass}`}>
        <img
          key={media.src}
          src={media.src}
          alt={media.alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`fade-swap block size-full ${fitClass} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
        />
      </div>
    );
  }
  if (project.customVisual === 'amplified-cit') {
    return <AmplifiedCitVisual />;
  }
  if (project.customVisual === 'auth-ui') {
    return <InteractiveAuthUiVisual />;
  }
  if (project.placeholderMeta) {
    return (
      <div className="relative flex size-full flex-col justify-between overflow-hidden bg-[#0E1016] p-5 text-[#FAF0CA]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
          <Typed
            text={project.placeholderMeta.code}
            className="font-mono text-[10px] tracking-[0.08em] text-[#FF7700]"
          />
          <Typed text="NEUTRAL PLACEHOLDER" className="font-mono text-[10px] text-[#787C8C]" />
        </div>
        <div className="relative my-auto py-3">
          <p className="font-display text-lg font-semibold leading-snug text-[#FAF0CA] sm:text-xl">
            <Typed text={project.placeholderMeta.label} />
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-[#B0B3C0]">
            <Typed text="Prototype photography pending — real UI screens omitted rather than fabricated" />
          </p>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {project.placeholderMeta.specs.map((spec, idx) => (
              <div
                key={spec}
                className="rounded-[4px] border border-white/10 bg-[#14161F] px-2.5 py-2"
              >
                <Typed
                  text={`0${idx + 1}`}
                  block
                  showCaret={false}
                  className="font-mono text-[10px] text-[#F4D35E]"
                />
                <Typed
                  text={spec}
                  block
                  className="mt-0.5 text-[11px] font-medium leading-snug text-[#FAF0CA]/90"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[10px] text-[#787C8C]">
          <Typed text={project.file} />
          <Typed text={project.year} />
        </div>
      </div>
    );
  }
  return (
    <div className="flex size-full items-center justify-center bg-[#14151C] p-6 text-center">
      <Typed text={project.title} className="font-mono text-xs text-[#7A7D8C]" />
    </div>
  );
};

const ProjectGalleryStrip: React.FC<{
  gallery: ProjectGalleryItem[];
  activeIndex: number;
  onSelect: (idx: number) => void;
}> = ({ gallery, activeIndex, onSelect }) => (
  <div className="mt-3">
    <p className="mb-2 font-mono text-[11px] text-[#F4D35E]">
      <Typed text={`Artwork & Sprite Gallery (${activeIndex + 1} / ${gallery.length})`} />
    </p>
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {gallery.map((item, idx) => {
        const active = idx === activeIndex;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(idx)}
            aria-pressed={active}
            className={`group/thumb cursor-pointer overflow-hidden rounded-[6px] border text-left transition-colors ${
              active
                ? 'border-[#F4D35E] bg-[#1C1F2B] text-[#FAF0CA]'
                : 'border-white/15 bg-[#0E1016] text-[#B0B3C0] hover:border-[#FF7700] hover:text-[#FAF0CA]'
            }`}
          >
            <div className="aspect-video w-full overflow-hidden bg-black p-1">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="block size-full object-contain"
              />
            </div>
            <Typed
              text={item.label}
              block
              layerClassName="truncate"
              className="px-2 py-1.5 font-mono text-[10px]"
            />
          </button>
        );
      })}
    </div>
  </div>
);

/* ==========================================================================
   PRESERVED STICKY SCROLL-FANNING PROJECT DECK + WAAPI FLIP MODAL
   ========================================================================== */
const CARD_SCALE_STEP = 0.03;
const SCROLL_STEP_SVH = 26;
const FLIP_OPEN_MS = 480;
const FLIP_OPEN_EASE = 'cubic-bezier(0.2, 0.9, 0.25, 1.08)';
const FLIP_CLOSE_MS = 380;
const FLIP_CLOSE_EASE = 'cubic-bezier(0.4, 0, 0.2, 1)';
const isReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PreservedScrollDeck: React.FC<{
  deckProjects: ProjectItem[];
}> = ({ deckProjects }) => {
  const count = deckProjects.length;
  const [revealedCount, setRevealedCount] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [deckGalleryIdx, setDeckGalleryIdx] = useState(0);
  const [deckShowCaseStudy, setDeckShowCaseStudy] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const modalBoxRef = useRef<HTMLDivElement | null>(null);
  const snapshotRef = useRef<{
    cx: number;
    cy: number;
    width: number;
    rotate: number;
  } | null>(null);
  const closingRef = useRef(false);
  const openIndexRef = useRef(openIndex);
  openIndexRef.current = openIndex;

  const centerOffset = (idx: number) => idx - (count - 1) / 2;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const top = -el.getBoundingClientRect().top;
      const stepPx = (window.innerHeight * SCROLL_STEP_SVH) / 100;
      const next = Math.max(0, Math.min(count, Math.floor(top / stepPx + 0.5)));
      setRevealedCount(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [count]);

  const measureCard = (idx: number) => {
    const el = cardRefs.current[idx];
    if (!el) return null;
    const offset = centerOffset(idx);
    const rect = el.getBoundingClientRect();
    const tiltDeg = parseFloat(getComputedStyle(el).getPropertyValue('--tilt')) || 0;
    return {
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      width: el.offsetWidth * (1 - Math.abs(offset) * CARD_SCALE_STEP),
      rotate: offset * tiltDeg,
    };
  };

  const computeDelta = (
    snap: { cx: number; cy: number; width: number; rotate: number },
    target: HTMLElement
  ) => {
    const r = target.getBoundingClientRect();
    return `translate(${snap.cx - (r.left + r.width / 2)}px, ${
      snap.cy - (r.top + r.height / 2)
    }px) rotate(${snap.rotate}deg) scale(${snap.width / r.width})`;
  };

  const handleOpenCard = (idx: number) => {
    snapshotRef.current = measureCard(idx);
    setDeckGalleryIdx(0);
    setDeckShowCaseStudy(false);
    setOpenIndex(idx);
  };

  useLayoutEffect(() => {
    if (openIndex === null) return;
    const dlg = dialogRef.current;
    const box = modalBoxRef.current;
    if (!dlg || !box) return;

    closingRef.current = false;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
    (box.querySelector('button[aria-label="Close"]') as HTMLElement | null)?.focus({
      preventScroll: true,
    });

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';

    const snap = snapshotRef.current;
    if (snap && !isReducedMotion()) {
      box.animate(
        [
          { transform: computeDelta(snap, box), opacity: 0.5 },
          { opacity: 1, offset: 0.35 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: FLIP_OPEN_MS, easing: FLIP_OPEN_EASE }
      );
      dlg.animate(
        [{ backgroundColor: 'rgba(0, 0, 0, 0)' }, { backgroundColor: 'rgba(0, 0, 0, 0.8)' }],
        { duration: FLIP_OPEN_MS, easing: 'ease-out' }
      );
    }

    return () => {
      html.style.overflow = prevOverflow;
    };
  }, [openIndex]);

  const handleCloseCard = () => {
    const dlg = dialogRef.current;
    const box = modalBoxRef.current;
    if (openIndex === null || !dlg || !box || closingRef.current) return;
    closingRef.current = true;

    const finish = () => {
      dlg.close();
      setDeckShowCaseStudy(false);
      setOpenIndex(null);
    };

    const snap = measureCard(openIndex);
    if (!snap || isReducedMotion()) {
      finish();
      return;
    }

    const opts: KeyframeAnimationOptions = {
      duration: FLIP_CLOSE_MS,
      easing: FLIP_CLOSE_EASE,
      fill: 'forwards',
    };

    const boxAnim = box.animate(
      [
        { transform: 'none', opacity: 1 },
        { opacity: 1, offset: 0.7 },
        { transform: computeDelta(snap, box), opacity: 0 },
      ],
      opts
    );

    dlg.animate(
      [{ backgroundColor: 'rgba(0, 0, 0, 0.8)' }, { backgroundColor: 'rgba(0, 0, 0, 0)' }],
      opts
    );

    boxAnim.finished.then(
      () => {
        finish();
        box.getAnimations().forEach((a) => a.cancel());
        dlg.getAnimations().forEach((a) => a.cancel());
      },
      finish
    );
  };

  const activeProject = openIndex === null ? null : deckProjects[openIndex];

  return (
    <div
      ref={stageRef}
      className="relative bg-[#07070A]"
      style={{ height: `calc(100svh + ${(count + 0.5) * SCROLL_STEP_SVH}svh)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-16">
        <div
          role="group"
          aria-label="Interactive featured project deck"
          className="relative isolate h-[400px] overflow-x-clip [--card-h:340px] [--card-w:min(300px,68vw)] [--drop:22px] [--spread:min(calc(var(--card-w)_+_28px),calc((100vw_-_var(--card-w))_/_2_-_16px))] [--tilt:9deg] sm:h-[490px] sm:[--card-h:420px] sm:[--card-w:min(350px,64vw)] sm:[--drop:14px] sm:[--tilt:4deg] lg:[--card-w:clamp(280px,calc((100vw_-_240px)_/_3),370px)] xl:h-[520px] xl:[--card-h:440px]"
        >
          <div
            className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center transition-opacity duration-500 motion-reduce:transition-none ${
              revealedCount === count ? 'opacity-10' : 'opacity-100'
            }`}
          >
            <Hint
              label="Scroll to fan out the deck, then click any window"
              icons={[ChevronsDown, Pointer]}
              nudge={[ChevronsDown]}
              className="text-[#F4D35E]"
              iconClassName="size-4"
            />
            <h3 className="mt-2 font-display text-[clamp(2.4rem,7vw,5.4rem)] font-semibold leading-[1.05] tracking-[0.04em] text-[#FAF0CA]">
              <ScrollTypewriter
                segments={[{ text: 'My ' }, { text: 'Projects', className: 'text-[#FF7700]' }]}
                startRatio={0.96}
                endRatio={0.58}
              />
            </h3>
          </div>

          <TypewriterScope mode="inview">
          <div className="absolute inset-0">
            {deckProjects.map((project, idx) => {
              const offset = centerOffset(idx);
              const absOffset = Math.abs(offset);
              const shown = idx < revealedCount;
              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  inert={!shown}
                  style={
                    {
                      '--z': Math.round(10 - absOffset * 2),
                      transform: shown
                        ? `translateX(calc(${offset} * var(--spread))) translateY(calc(${absOffset} * var(--drop))) rotate(calc(${offset} * var(--tilt))) scale(${
                            1 - absOffset * CARD_SCALE_STEP
                          })`
                        : `translateX(calc(${offset} * var(--spread))) translateY(70svh) rotate(calc(${
                            offset * 3
                          } * var(--tilt)))`,
                      opacity: shown ? 1 : 0,
                      visibility: openIndex === idx ? 'hidden' : undefined,
                    } as React.CSSProperties
                  }
                  className="group absolute bottom-[24px] left-1/2 z-(--z) ml-[calc(var(--card-w)/-2)] h-(--card-h) w-(--card-w) origin-[50%_120%] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.34,1.2,0.5,1)] hover:z-30 has-focus-visible:z-30 motion-reduce:transition-none"
                >
                  {/* Hybrid Dark Retro-Desktop Deck Card */}
                  <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[5px_5px_0px_0px_#FF7700] transition-[translate,box-shadow] duration-200 ease-out group-hover:-translate-y-2 group-hover:shadow-[7px_7px_0px_0px_#FF7700]">
                    <div className="flex h-[40px] shrink-0 items-center gap-2.5 border-b border-[#FF7700] bg-[#F4D35E] px-4 text-[#002350]">
                      <span aria-hidden="true" className="flex gap-[5px]">
                        <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                        <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                        <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                      </span>
                      <Typed
                        text={project.file}
                        block
                        layerClassName="truncate"
                        className="font-mono text-[11px] font-semibold tracking-[1px] uppercase"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div className="aspect-video w-full overflow-hidden rounded-[6px] border border-[#FF7700] bg-[#07070A]">
                        <ProjectMediaPreview project={project} />
                      </div>
                      <div className="mt-3">
                        <h4 className="font-display text-lg font-semibold text-[#FAF0CA] sm:text-xl">
                          <Typed text={project.title} />
                        </h4>
                        <Typed
                          segments={[
                            { text: 'Role: ', className: 'font-semibold text-[#FF7700]' },
                            { text: project.role },
                          ]}
                          block
                          layerClassName="line-clamp-2"
                          className="mt-1 text-xs text-[#B0B3C0]"
                        />
                      </div>
                    </div>
                  </article>

                  <button
                    type="button"
                    aria-label={`Open ${project.title}`}
                    onClick={() => handleOpenCard(idx)}
                    className="absolute inset-0 z-10 cursor-pointer rounded-[12px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4D35E]"
                  />
                </div>
              );
            })}
          </div>
          </TypewriterScope>
        </div>
      </div>

      {/* WAAPI FLIP Quick-Preview Dialog */}
      <dialog
        ref={dialogRef}
        aria-label={activeProject?.title}
        onCancel={(e) => {
          e.preventDefault();
          handleCloseCard();
        }}
        onClose={() => {
          if (openIndexRef.current !== null) setOpenIndex(null);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).dataset.backdrop !== undefined) {
            handleCloseCard();
          }
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-black/[0.84] p-4 text-left backdrop:bg-transparent"
      >
        <div data-backdrop="true" className="flex min-h-full items-center justify-center py-6">
          {activeProject && (
            <TypewriterScope mode="auto">
            <div
              ref={modalBoxRef}
              className={`relative overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[7px_7px_0px_0px_#FF7700] transition-[width] duration-200 ${
                deckShowCaseStudy ? 'w-[min(940px,100%)]' : 'w-[min(720px,100%)]'
              }`}
            >
              <div className="flex h-[42px] items-center justify-between border-b border-[#FF7700] bg-[#F4D35E] px-4 text-[#002350]">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="flex gap-[5px]">
                    <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                    <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                    <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  </span>
                  <Typed
                    text={
                      deckShowCaseStudy && activeProject.caseStudyId
                        ? `${activeProject.caseStudyId}.case-study`
                        : activeProject.file
                    }
                    className="font-mono text-xs font-semibold tracking-[1px] uppercase"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleCloseCard}
                  aria-label="Close"
                  className="inline-flex size-[28px] cursor-pointer items-center justify-center rounded-[5px] border border-[#002350] bg-[#FAF0CA] text-[#002350] transition-colors hover:bg-[#FF7700] hover:border-[#FF7700] hover:text-white"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>

              <div key={deckShowCaseStudy ? 'study' : 'summary'} className="fade-swap p-6 sm:p-7">
                {deckShowCaseStudy && activeProject.caseStudyId ? (
                  <CaseStudyDetailView
                    studyId={activeProject.caseStudyId}
                    onBackToSummary={() => setDeckShowCaseStudy(false)}
                  />
                ) : (
                  <>
                    <div className="aspect-video w-full overflow-hidden rounded-[6px] border border-[#FF7700] bg-[#07070A]">
                      <ProjectMediaPreview
                        project={activeProject}
                        activeMedia={activeProject.gallery?.[deckGalleryIdx]}
                      />
                    </div>
                    {activeProject.gallery && activeProject.gallery.length > 1 && (
                      <ProjectGalleryStrip
                        gallery={activeProject.gallery}
                        activeIndex={deckGalleryIdx}
                        onSelect={setDeckGalleryIdx}
                      />
                    )}

                    <div className="mt-5">
                      <p className="font-mono text-xs text-[#F4D35E]">
                        <Typed text={`${activeProject.category} · ${activeProject.year}`} />
                      </p>
                      <h4 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF0CA]">
                        <Typed text={activeProject.title} />
                      </h4>
                      <p className="mt-1 text-sm font-semibold text-[#FF7700]">
                        <Typed text={`Role: ${activeProject.role}`} />
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#B0B3C0]">
                        <Typed text={activeProject.description} />
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#FAF0CA]/90 sm:text-sm">
                        {activeProject.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 size-1.5 shrink-0 bg-[#FF7700]"
                              aria-hidden="true"
                            />
                            <Typed text={item} />
                          </li>
                        ))}
                      </ul>

                      <p className="mt-4 font-mono text-xs text-[#787C8C]">
                        <Typed text={activeProject.tags.join(' · ')} />
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        {activeProject.caseStudyId && (
                          <button
                            type="button"
                            onClick={() => setDeckShowCaseStudy(true)}
                            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[6px] bg-[#F4D35E] px-4 py-2 text-xs font-semibold text-[#002350] transition-colors hover:bg-[#FF7700] hover:text-white"
                          >
                            <BookOpen className="size-3.5" aria-hidden="true" />
                            <Typed text="Detailed Case Study" />
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </button>
                        )}
                        {activeProject.externalLinks?.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[6px] border border-[#FF7700] px-4 py-2 text-xs font-semibold text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white"
                          >
                            <Typed text={link.label} />
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
            </TypewriterScope>
          )}
        </div>
      </dialog>
    </div>
  );
};

/* ==========================================================================
   MAIN PROJECTS SECTION (DROPDOWN + HORIZONTAL CAROUSEL ARCHIVE)
   ========================================================================== */
export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ requestedCaseStudy }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [archiveOpen, setArchiveOpen] = useState(true);
  // Keeps the archive mounted while it slides shut.
  const archivePresence = usePresence(archiveOpen);
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null);
  // Keeps the popup (and its content) on screen while it animates closed.
  const inspectPresence = usePresence(inspectProject);
  const shownInspect = inspectPresence.item;
  const [inspectGalleryIdx, setInspectGalleryIdx] = useState(0);
  const [inspectShowCaseStudy, setInspectShowCaseStudy] = useState(false);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const deckProjects = PROJECTS.slice(0, 3);
  const filteredProjects = PROJECTS.filter((p) => p.filterGroups.includes(activeFilter));

  const openProjectDetails = (project: ProjectItem, startInCaseStudy = false) => {
    setInspectGalleryIdx(0);
    setInspectShowCaseStudy(startInCaseStudy && Boolean(project.caseStudyId));
    setInspectProject(project);
  };

  useEffect(() => {
    if (!requestedCaseStudy) return;
    const target = PROJECTS.find((p) => p.caseStudyId === requestedCaseStudy.id);
    if (target) {
      openProjectDetails(target, true);
    }
  }, [requestedCaseStudy]);

  useEffect(() => {
    if (!inspectProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [inspectProject]);

  useEffect(() => {
    setActiveSlide(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeFilter, archiveOpen]);

  const scrollCarouselBy = (direction: -1 | 1) => {
    const track = carouselRef.current;
    if (!track) return;
    const firstCard = track.querySelector('[data-carousel-card]') as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 24 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const jumpToSlide = (idx: number) => {
    const track = carouselRef.current;
    if (!track) return;
    const cards = track.querySelectorAll('[data-carousel-card]');
    const target = cards[idx] as HTMLElement | undefined;
    if (target) {
      track.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
      setActiveSlide(idx);
    }
  };

  const handleCarouselScroll = () => {
    const track = carouselRef.current;
    if (!track) return;
    const firstCard = track.querySelector('[data-carousel-card]') as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 24;
    if (step > 0) {
      const idx = Math.round(track.scrollLeft / step);
      setActiveSlide(Math.max(0, Math.min(filteredProjects.length - 1, idx)));
    }
  };

  const filterLabels: Record<ProjectFilter, string> = {
    all: `All Works (${PROJECTS.length})`,
    primary: `Primary Case Studies (${PROJECTS.filter((p) => p.filterGroups.includes('primary')).length})`,
    'ui-ux': `UI/UX Design (${PROJECTS.filter((p) => p.filterGroups.includes('ui-ux')).length})`,
    systems: `Systems & Dev (${PROJECTS.filter((p) => p.filterGroups.includes('systems')).length})`,
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 border-b border-[#FF7700] bg-[#0E1016]"
    >
      <PreservedScrollDeck deckProjects={deckProjects} />

      <div className="mx-auto max-w-[1200px] border-t border-white/10 px-5 py-16 lg:px-8 lg:py-20">
        {/* Dropdown Header Bar: Title + Filter Dropdown + Expand/Collapse Dropdown Toggle */}
        <div className="rounded-[12px] border border-[#FF7700] bg-[#14161F] p-5 shadow-[5px_5px_0px_0px_#FF7700] sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
                <ScrollTypewriter text="03. Project Archive" startRatio={0.96} endRatio={0.72} />
              </p>
              <h2
                id="projects-heading"
                className="mt-1.5 font-display text-[clamp(1.65rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#FAF0CA]"
              >
                <ScrollTypewriter
                  text="Case Studies & Selected Works"
                  startRatio={0.96}
                  endRatio={0.62}
                />
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Category Filter Dropdown (custom, so its menu can animate) */}
              <Dropdown
                label="Filter project archive category"
                value={activeFilter}
                options={(Object.keys(filterLabels) as ProjectFilter[]).map((key) => ({
                  value: key,
                  label: filterLabels[key],
                }))}
                onChange={(v) => {
                  setActiveFilter(v);
                  if (!archiveOpen) setArchiveOpen(true);
                }}
              />

              {/* Collapse / Expand Archive Dropdown Button */}
              <button
                type="button"
                aria-expanded={archiveOpen}
                aria-controls="project-archive-carousel-panel"
                onClick={() => setArchiveOpen((prev) => !prev)}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[6px] px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  archiveOpen
                    ? 'bg-[#F4D35E] text-[#002350] hover:bg-[#FF7700] hover:text-white'
                    : 'border border-[#FF7700] bg-[#0E1016] text-[#FAF0CA] hover:bg-[#FF7700] hover:text-white'
                }`}
              >
                <Typed
                  text={archiveOpen ? 'Collapse Archive' : `Open Archive (${filteredProjects.length})`}
                />
                <ChevronDown
                  className={`size-4 transition-transform duration-200 ${
                    archiveOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Expandable Archive Carousel Panel */}
          {archivePresence.mounted && (
            <div data-closing={archivePresence.closing || undefined} className="expand">
            <div>
            <div id="project-archive-carousel-panel" className="mt-6 border-t border-white/10 pt-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-[#B0B3C0]">
                  <Typed
                    text={`Slide ${String(activeSlide + 1).padStart(2, '0')} / ${String(
                      filteredProjects.length
                    ).padStart(2, '0')} · Click any card for details & case study options`}
                  />
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCarouselBy(-1)}
                    aria-label="Previous project slide"
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[6px] border border-[#FF7700] bg-[#0E1016] text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCarouselBy(1)}
                    aria-label="Next project slide"
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[6px] border border-[#FF7700] bg-[#0E1016] text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Horizontal Snap Carousel Track */}
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                role="region"
                aria-label="Project archive carousel"
                className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <TypewriterScope mode="inview">
                {filteredProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    data-carousel-card
                    className="group flex w-[88%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#0E1016] shadow-[4px_4px_0px_0px_#FF7700] transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#FF7700] sm:w-[calc(50%-12px)]"
                  >
                    <div>
                      <div
                        className={`flex h-[38px] items-center justify-between border-b border-[#FF7700] px-4 ${
                          project.tier === 'primary'
                            ? 'bg-[#F4D35E] text-[#002350]'
                            : 'bg-[#1C1F2B] text-[#FAF0CA]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span aria-hidden="true" className="flex gap-[5px]">
                            <span
                              className={`size-2.5 rounded-full border ${
                                project.tier === 'primary'
                                  ? 'border-[#002350] bg-[#FAF0CA]'
                                  : 'border-[#FAF0CA]/60 bg-[#FF7700]'
                              }`}
                            />
                            <span
                              className={`size-2.5 rounded-full border ${
                                project.tier === 'primary'
                                  ? 'border-[#002350] bg-[#FAF0CA]'
                                  : 'border-[#FAF0CA]/60 bg-[#F4D35E]'
                              }`}
                            />
                          </span>
                          <Typed text={project.file} className="font-mono text-[11px] font-semibold uppercase" />
                        </div>
                        <Typed
                          text={project.tier === 'primary' ? 'CASE STUDY' : project.year}
                          className="font-mono text-[10px] font-semibold"
                        />
                      </div>

                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#07070A]">
                        <ProjectMediaPreview project={project} />
                      </div>

                      <div className="p-5">
                        <p className="font-mono text-[11px] text-[#FF7700]">
                          <ScrollTypewriter
                            text={`${String(idx + 1).padStart(2, '0')} · ${project.category}`}
                            startRatio={0.97}
                            endRatio={0.66}
                          />
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-semibold text-[#FAF0CA]">
                          <ScrollTypewriter text={project.title} startRatio={0.97} endRatio={0.62} />
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#F4D35E]">
                          <Typed text={`Role: ${project.role}`} />
                        </p>
                        <Typed
                          text={project.description}
                          block
                          layerClassName="line-clamp-2"
                          className="mt-2.5 text-sm leading-relaxed text-[#B0B3C0]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 px-5 py-3.5">
                      <Typed
                        text={project.tags.slice(0, 2).join(' · ')}
                        className="font-mono text-[11px] text-[#787C8C]"
                      />
                      <div className="flex items-center gap-2.5">
                        {project.caseStudyId && (
                          <button
                            type="button"
                            onClick={() => openProjectDetails(project, true)}
                            className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#F4D35E] px-3 py-1.5 text-xs font-semibold text-[#002350] transition-colors hover:bg-[#FF7700] hover:text-white"
                          >
                            <BookOpen className="size-3.5" aria-hidden="true" />
                            <Typed text="Case Study" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openProjectDetails(project, false)}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-[4px] border border-[#FF7700] bg-[#14161F] px-3 py-1.5 text-xs font-semibold text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white"
                        >
                          <Eye className="size-3.5" aria-hidden="true" />
                          <Typed text="Details" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
                </TypewriterScope>
              </div>

              {/* Carousel Slide Index Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                {filteredProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => jumpToSlide(idx)}
                    aria-label={`Jump to ${project.title}`}
                    aria-current={activeSlide === idx ? 'true' : undefined}
                    className={`h-2 cursor-pointer rounded-[2px] transition-all ${
                      activeSlide === idx
                        ? 'w-7 bg-[#FF7700]'
                        : 'w-2.5 bg-white/20 hover:bg-[#F4D35E]'
                    }`}
                  />
                ))}
              </div>
            </div>
            </div>
            </div>
          )}
        </div>
      </div>

      {/* Unified Project & Detailed Case Study Popup */}
      {inspectPresence.mounted && shownInspect && (
        <Portal>
        <TypewriterScope mode="auto">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${shownInspect.title} project details`}
          onClick={() => setInspectProject(null)}
          data-closing={inspectPresence.closing || undefined}
          className="pop-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`pop-panel max-h-[90vh] w-full overflow-y-auto rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[7px_7px_0px_0px_#FF7700] transition-[max-width] duration-200 ${
              inspectShowCaseStudy ? 'max-w-4xl' : 'max-w-2xl'
            }`}
          >
            <div className="flex h-[42px] items-center justify-between border-b border-[#FF7700] bg-[#F4D35E] px-5 text-[#002350]">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex gap-[5px]">
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                </span>
                <Typed
                  text={
                    inspectShowCaseStudy && shownInspect.caseStudyId
                      ? `${shownInspect.caseStudyId}.case-study`
                      : shownInspect.file
                  }
                  className="font-mono text-xs font-semibold uppercase"
                />
              </div>
              <button
                type="button"
                onClick={() => setInspectProject(null)}
                aria-label="Close project details"
                className="inline-flex size-[28px] cursor-pointer items-center justify-center rounded-[5px] border border-[#002350] bg-[#FAF0CA] text-[#002350] hover:bg-[#FF7700] hover:border-[#FF7700] hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div key={inspectShowCaseStudy ? 'study' : 'summary'} className="fade-swap p-6 sm:p-7">
              {inspectShowCaseStudy && shownInspect.caseStudyId ? (
                <CaseStudyDetailView
                  studyId={shownInspect.caseStudyId}
                  onBackToSummary={() => setInspectShowCaseStudy(false)}
                />
              ) : (
                <>
                  <div className="aspect-video w-full overflow-hidden rounded-[6px] border border-[#FF7700] bg-[#07070A]">
                    <ProjectMediaPreview
                      project={shownInspect}
                      activeMedia={shownInspect.gallery?.[inspectGalleryIdx]}
                    />
                  </div>
                  {shownInspect.gallery && shownInspect.gallery.length > 1 && (
                    <ProjectGalleryStrip
                      gallery={shownInspect.gallery}
                      activeIndex={inspectGalleryIdx}
                      onSelect={setInspectGalleryIdx}
                    />
                  )}

                  <p className="mt-5 font-mono text-xs text-[#F4D35E]">
                    <Typed text={`${shownInspect.category} · ${shownInspect.year}`} />
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF0CA]">
                    <Typed text={shownInspect.title} />
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#FF7700]">
                    <Typed text={`Role: ${shownInspect.role}`} />
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#B0B3C0]">
                    <Typed text={shownInspect.description} />
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm text-[#FAF0CA]/90">
                    {shownInspect.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 bg-[#FF7700]" aria-hidden="true" />
                        <Typed text={item} />
                      </li>
                    ))}
                  </ul>

                  {shownInspect.note && (
                    <p className="mt-4 font-mono text-xs text-[#787C8C]">
                      <Typed text={shownInspect.note} />
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {shownInspect.caseStudyId && (
                      <button
                        type="button"
                        onClick={() => setInspectShowCaseStudy(true)}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-[6px] bg-[#F4D35E] px-4 py-2 text-xs font-semibold text-[#002350] hover:bg-[#FF7700] hover:text-white"
                      >
                        <BookOpen className="size-3.5" aria-hidden="true" />
                        <Typed text="Detailed Case Study" />
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </button>
                    )}
                    {shownInspect.externalLinks?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-[6px] border border-[#FF7700] px-4 py-2 text-xs font-semibold text-[#FAF0CA] hover:bg-[#FF7700] hover:text-white"
                      >
                        <Typed text={link.label} />
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        </TypewriterScope>
        </Portal>
      )}
    </section>
  );
};
