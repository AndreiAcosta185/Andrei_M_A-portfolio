import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, Layers, Lock, Mail, X } from 'lucide-react';
import { PROJECTS, ProjectFilter, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onOpenCaseStudy: (id: 'citracker' | 'posture-vest') => void;
}

/* ==========================================================================
   CUSTOM INTERACTIVE / EDITORIAL VISUALS FOR SECONDARY PROJECTS (NO BROKEN IMGS)
   ========================================================================== */
const AmplifiedCitVisual: React.FC = () => (
  <div className="relative flex size-full flex-col justify-between overflow-hidden bg-[#121318] p-5">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-20"
      style={{
        backgroundImage:
          'radial-gradient(circle at 80% 20%, rgba(255,119,0,0.45), transparent 55%)',
      }}
    />
    <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
      <span className="font-mono text-[11px] tracking-[0.08em] text-[#FF7700]">
        CIT ORGANIZATIONS HUB
      </span>
      <span className="font-mono text-[10px] text-[#A1A1AA]">IDENTITY SYSTEM</span>
    </div>
    <div className="relative my-auto py-3">
      <p className="font-display text-2xl font-semibold leading-tight text-[#F4F1EA]">
        Amplified Campus Voices
      </p>
      <p className="mt-1.5 text-xs text-[#A1A1AA]">
        Unified event calendar · Org directory · Editorial publication grid
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {['Events', 'Officers', 'Bulletins'].map((item, i) => (
          <div key={item} className="rounded-md border border-white/10 bg-[#181920] p-2.5">
            <span className="font-mono text-[10px] text-[#FF7700]">0{i + 1}</span>
            <p className="mt-1 text-xs font-medium text-[#F4F1EA]">{item}</p>
          </div>
        ))}
      </div>
    </div>
    <div className="relative flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-[#71717A]">
      <span>Typography: Fraunces / Sans</span>
      <span className="text-[#F4D35E]">Prototype Visual</span>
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
      className="flex size-full flex-col justify-between bg-[#121318] p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] tracking-[0.06em] text-[#FF7700]">
          LIVE MICRO-PROTOTYPE
        </span>
        <div className="flex items-center gap-1 rounded-md bg-[#09090B] p-0.5">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setFeedback(null);
            }}
            className={`cursor-pointer rounded px-2 py-1 text-[11px] font-medium transition-colors ${
              mode === 'login' ? 'bg-[#FF7700] text-[#09090B]' : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setFeedback(null);
            }}
            className={`cursor-pointer rounded px-2 py-1 text-[11px] font-medium transition-colors ${
              mode === 'register'
                ? 'bg-[#FF7700] text-[#09090B]'
                : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
            }`}
          >
            Register
          </button>
        </div>
      </div>

      <form onSubmit={handleDemoSubmit} className="my-auto space-y-2.5 py-2">
        <div className="flex items-center gap-2 rounded-md border border-white/10 bg-[#181920] px-2.5 py-1.5">
          <Mail className="size-3.5 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
          <input
            type="email"
            aria-label="Demo email input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent text-xs text-[#F4F1EA] outline-none"
          />
        </div>
        <div className="flex items-center gap-2 rounded-md border border-white/10 bg-[#181920] px-2.5 py-1.5">
          <Lock className="size-3.5 shrink-0 text-[#A1A1AA]" aria-hidden="true" />
          <input
            type="password"
            aria-label="Demo password input"
            defaultValue="••••••••••"
            className="w-full bg-transparent text-xs text-[#F4F1EA] outline-none"
          />
        </div>
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <button
            type="submit"
            className="cursor-pointer rounded bg-[#F4D35E] px-3 py-1.5 text-[11px] font-semibold text-[#09090B] transition-colors hover:bg-[#FF7700]"
          >
            {mode === 'login' ? 'Test Sign In' : 'Test Register'}
          </button>
          {feedback && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#F4D35E]">
              <CheckCircle2 className="size-3 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-[160px]">{feedback}</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

export const ProjectMediaPreview: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.image) {
    return (
      <img
        src={project.image.src}
        alt={project.image.alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="block size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }
  if (project.customVisual === 'amplified-cit') {
    return <AmplifiedCitVisual />;
  }
  if (project.customVisual === 'auth-ui') {
    return <InteractiveAuthUiVisual />;
  }
  return (
    <div className="flex size-full items-center justify-center bg-[#181920] p-6 text-center">
      <span className="font-mono text-xs text-[#71717A]">{project.title}</span>
    </div>
  );
};

/* ==========================================================================
   PRESERVED STICKY SCROLL-FANNING PROJECT DECK + WAAPI FLIP MODAL
   Exact timing & curves from https://andreiportfolio-opal.vercel.app/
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
  onOpenCaseStudy: (id: 'citracker' | 'posture-vest') => void;
}> = ({ deckProjects, onOpenCaseStudy }) => {
  const count = deckProjects.length;
  const [revealedCount, setRevealedCount] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
        [{ backgroundColor: 'rgba(9, 9, 11, 0)' }, { backgroundColor: 'rgba(9, 9, 11, 0.85)' }],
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
      [{ backgroundColor: 'rgba(9, 9, 11, 0.85)' }, { backgroundColor: 'rgba(9, 9, 11, 0)' }],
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
      className="relative"
      style={{ height: `calc(100svh + ${(count + 0.5) * SCROLL_STEP_SVH}svh)` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-16">
        <div
          role="group"
          aria-label="Interactive featured project deck"
          className="relative isolate h-[400px] overflow-x-clip [--card-h:340px] [--card-w:min(300px,68vw)] [--drop:22px] [--spread:min(calc(var(--card-w)_+_28px),calc((100vw_-_var(--card-w))_/_2_-_16px))] [--tilt:9deg] sm:h-[490px] sm:[--card-h:420px] sm:[--card-w:min(350px,64vw)] sm:[--drop:14px] sm:[--tilt:4deg] lg:[--card-w:clamp(280px,calc((100vw_-_240px)_/_3),370px)] xl:h-[520px] xl:[--card-h:440px]"
        >
          {/* Background Prompt Headline that fades as deck fans out */}
          <div
            className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center transition-opacity duration-500 motion-reduce:transition-none ${
              revealedCount === count ? 'opacity-15' : 'opacity-100'
            }`}
          >
            <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
              Scroll to fan deck · Click any card
            </p>
            <h3 className="mt-2 font-display text-[clamp(2.4rem,7vw,5.4rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-[#F4F1EA]">
              Selected <span className="text-[#FF7700]">Works</span>
            </h3>
          </div>

          {/* Fanned Deck Cards */}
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
                  <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#FF7700]/45 bg-[#181920] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] transition-[translate,border-color,box-shadow] duration-200 ease-out group-hover:-translate-y-2 group-hover:border-[#FF7700]">
                    <div className="flex h-10 shrink-0 items-center gap-2.5 border-b border-white/[0.08] bg-[#111216] px-4">
                      <span aria-hidden="true" className="flex gap-1.5">
                        <span className="size-2.5 rounded-full bg-[#FF7700]" />
                        <span className="size-2.5 rounded-full bg-[#F4D35E]/75" />
                        <span className="size-2.5 rounded-full bg-white/20" />
                      </span>
                      <span className="truncate font-mono text-[11px] tracking-[0.04em] text-[#A1A1AA]">
                        {project.file}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div className="aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#09090B]">
                        <ProjectMediaPreview project={project} />
                      </div>
                      <div className="mt-3">
                        <p className="font-mono text-[11px] text-[#FF7700]">{project.year}</p>
                        <h4 className="mt-1 font-display text-lg font-semibold text-[#F4F1EA] sm:text-xl">
                          {project.title}
                        </h4>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">
                          {project.role}
                        </p>
                      </div>
                    </div>
                  </article>

                  <button
                    type="button"
                    aria-label={`Open quick preview for ${project.title}`}
                    onClick={() => handleOpenCard(idx)}
                    className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7700]"
                  />
                </div>
              );
            })}
          </div>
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
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-[#09090B]/85 p-4 text-left backdrop:bg-transparent"
      >
        <div data-backdrop="true" className="flex min-h-full items-center justify-center py-6">
          {activeProject && (
            <div
              ref={modalBoxRef}
              className="relative w-[min(720px,100%)] overflow-hidden rounded-xl border border-[#FF7700]/60 bg-[#181920] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9)]"
            >
              <div className="flex h-11 items-center justify-between border-b border-white/10 bg-[#111216] px-5">
                <span className="font-mono text-xs text-[#A1A1AA]">{activeProject.file}</span>
                <button
                  type="button"
                  onClick={handleCloseCard}
                  aria-label="Close"
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-[#181920] text-[#F4F1EA] transition-colors hover:border-[#FF7700] hover:text-[#FF7700]"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#09090B]">
                  <ProjectMediaPreview project={activeProject} />
                </div>

                <div className="mt-5">
                  <p className="font-mono text-xs text-[#FF7700]">
                    {activeProject.category} · {activeProject.year}
                  </p>
                  <h4 className="mt-1.5 font-display text-2xl font-semibold text-[#F4F1EA]">
                    {activeProject.title}
                  </h4>
                  <p className="mt-1 text-sm text-[#F4D35E]">Role: {activeProject.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {activeProject.description}
                  </p>

                  <p className="mt-4 font-mono text-xs text-[#71717A]">
                    {activeProject.tags.join(' · ')}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    {activeProject.caseStudyId && (
                      <button
                        type="button"
                        onClick={() => {
                          const targetId = activeProject.caseStudyId!;
                          handleCloseCard();
                          setTimeout(() => onOpenCaseStudy(targetId), 400);
                        }}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#FF7700] px-4 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#F4D35E]"
                      >
                        <span>View Full Case Study</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </button>
                    )}
                    {activeProject.externalLinks?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/20 px-4 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#FF7700] hover:text-[#FF7700]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
};

/* ==========================================================================
   MAIN PROJECTS GALLERY SECTION
   ========================================================================== */
export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenCaseStudy }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [inspectProject, setInspectProject] = useState<ProjectItem | null>(null);

  const deckProjects = PROJECTS.slice(0, 3);
  const filteredProjects = PROJECTS.filter((p) => p.filterGroups.includes(activeFilter));
  const primaryProjects = filteredProjects.filter((p) => p.tier === 'primary');
  const secondaryProjects = filteredProjects.filter((p) => p.tier === 'secondary');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 border-b border-white/[0.08] bg-[#111216]"
    >
      {/* Preserved Sticky Scroll-Fanning Project Deck */}
      <PreservedScrollDeck deckProjects={deckProjects} onOpenCaseStudy={onOpenCaseStudy} />

      {/* Full Asymmetric Editorial Project Gallery */}
      <div className="mx-auto max-w-[1200px] border-t border-white/[0.08] px-5 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
              03. Project Archive
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F1EA]"
            >
              Primary Case Studies &amp; Selected Systems
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] p-1"
          >
            {(
              [
                { id: 'all', label: 'All Works' },
                { id: 'primary', label: 'Primary Case Studies' },
                { id: 'ui-ux', label: 'UI/UX Design' },
                { id: 'systems', label: 'Systems' },
              ] as { id: ProjectFilter; label: string }[]
            ).map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#FF7700] font-semibold text-[#09090B]'
                      : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Primary Projects: Editorial Asymmetric Spread */}
        {primaryProjects.length > 0 && (
          <div className="mt-12 space-y-10">
            {primaryProjects.map((project, index) => {
              const reverse = index % 2 === 1;
              return (
                <article
                  key={project.id}
                  className="group grid grid-cols-1 overflow-hidden rounded-xl border border-white/10 bg-[#181920] transition-colors duration-200 hover:border-[#FF7700]/45 lg:grid-cols-12"
                >
                  <div
                    className={`relative aspect-[4/3] overflow-hidden bg-[#09090B] lg:col-span-7 lg:aspect-auto lg:min-h-[360px] ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <ProjectMediaPreview project={project} />
                  </div>

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
                      reverse ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <p className="font-mono text-xs text-[#FF7700]">
                        Primary 0{index + 1} · {project.year}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#F4D35E]">{project.subtitle}</p>
                      <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.description}
                      </p>

                      <div className="mt-5 border-t border-white/[0.08] pt-4">
                        <p className="font-mono text-[11px] text-[#71717A]">Role</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#F4F1EA]/90">
                          {project.role}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      {project.caseStudyId && (
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.caseStudyId!)}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FF7700] px-5 py-2.5 text-sm font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F4D35E]"
                        >
                          <span>View Case Study</span>
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setInspectProject(project)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border border-white/15 px-4 py-2.5 text-xs font-medium text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#FF7700] hover:text-[#FF7700]"
                      >
                        <Eye className="size-3.5" aria-hidden="true" />
                        <span>Summary</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Secondary Projects: Varied 2-Column Editorial Grid */}
        {secondaryProjects.length > 0 && (
          <div className="mt-14">
            <div className="mb-6 flex items-center justify-between border-b border-white/[0.08] pb-3">
              <h3 className="flex items-center gap-2 font-mono text-xs tracking-[0.06em] text-[#A1A1AA]">
                <Layers className="size-3.5 text-[#FF7700]" aria-hidden="true" />
                <span>ADDITIONAL SYSTEMS &amp; UI/UX EXPLORATIONS</span>
              </h3>
              <span className="font-mono text-xs text-[#71717A] tabular-nums">
                {secondaryProjects.length} projects
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {secondaryProjects.map((project, idx) => (
                <article
                  key={project.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#181920] transition-colors duration-200 hover:border-[#FF7700]/45"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#09090B]">
                      <ProjectMediaPreview project={project} />
                    </div>
                    <div className="p-6">
                      <p className="font-mono text-xs text-[#FF7700]">
                        0{idx + 3} · {project.category}
                      </p>
                      <h4 className="mt-1.5 font-display text-xl font-semibold text-[#F4F1EA]">
                        {project.title}
                      </h4>
                      <p className="mt-1 text-xs font-medium text-[#F4D35E]">
                        Role: {project.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-6 py-4">
                    <span className="font-mono text-[11px] text-[#71717A]">
                      {project.tags.slice(0, 3).join(' · ')}
                    </span>
                    <div className="flex items-center gap-3">
                      {project.externalLinks?.[0] && (
                        <a
                          href={project.externalLinks[0].href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F4D35E] transition-colors hover:text-[#FF7700]"
                        >
                          <span>Prototype</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setInspectProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#FF7700] transition-colors hover:text-[#F4D35E]"
                      >
                        <span>Inspect Details</span>
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Secondary Project Detail Modal */}
      {inspectProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${inspectProject.title} project details`}
          onClick={() => setInspectProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[#FF7700]/50 bg-[#181920] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#111216] px-5 py-3.5">
              <span className="font-mono text-xs text-[#A1A1AA]">{inspectProject.file}</span>
              <button
                type="button"
                onClick={() => setInspectProject(null)}
                aria-label="Close project details"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-white/15 text-[#F4F1EA] hover:border-[#FF7700] hover:text-[#FF7700]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#09090B]">
                <ProjectMediaPreview project={inspectProject} />
              </div>

              <p className="mt-5 font-mono text-xs text-[#FF7700]">
                {inspectProject.category} · {inspectProject.year}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F4F1EA]">
                {inspectProject.title}
              </h3>
              <p className="mt-1 text-sm text-[#F4D35E]">Role: {inspectProject.role}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                {inspectProject.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-sm text-[#F4F1EA]/90">
                {inspectProject.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 size-1.5 shrink-0 bg-[#FF7700]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {inspectProject.note && (
                <p className="mt-4 font-mono text-xs text-[#71717A]">{inspectProject.note}</p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {inspectProject.caseStudyId && (
                  <button
                    type="button"
                    onClick={() => {
                      const id = inspectProject.caseStudyId!;
                      setInspectProject(null);
                      onOpenCaseStudy(id);
                    }}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#FF7700] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#F4D35E]"
                  >
                    <span>Open Full Case Study</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </button>
                )}
                {inspectProject.externalLinks?.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/20 px-4 py-2 text-xs font-medium text-[#F4F1EA] hover:border-[#FF7700] hover:text-[#FF7700]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
