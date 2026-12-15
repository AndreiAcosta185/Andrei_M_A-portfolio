import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Repeat } from 'lucide-react';
import { PORTFOLIO_ASSETS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onViewProjects: () => void;
  onOpenCaseStudy: (id: 'citracker' | 'posture-vest') => void;
  onDownloadResume: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onViewProjects,
  onOpenCaseStudy,
  onDownloadResume,
  onContactClick,
}) => {
  // Preserved Deck Swap State & Pointer Logic from https://andreiportfolio-opal.vercel.app/
  const [flipped, setFlipped] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const pointerTypeRef = useRef<string>('mouse');

  const [featuredIndex, setFeaturedIndex] = useState<0 | 1>(0);

  const triggerSwap = (next: boolean) => {
    setHasInteracted(true);
    setFlipped(next);
  };

  const deckClass = (isFront: boolean) => {
    if (!hasInteracted) return isFront ? 'z-20' : 'z-10';
    return isFront ? 'deck-to-front' : 'deck-to-back';
  };

  const featuredProjects = [
    {
      id: 'citracker' as const,
      kicker: 'Featured Thesis Case Study · 01',
      title: 'CiTracker App',
      role: 'UI/UX Design · Android & Database',
      image: PORTFOLIO_ASSETS.citracker,
      alt: 'CiTracker mobile attendance and grade monitoring interface',
    },
    {
      id: 'posture-vest' as const,
      kicker: 'Featured Evaluation Study · 02',
      title: 'Smart Posture-Assisting Vest',
      role: 'Wearable Design · Testing & Evaluation',
      image: PORTFOLIO_ASSETS.postureVest,
      alt: 'Smart Posture-Assisting Vest prototype on dark form',
    },
  ];

  const activeFeatured = featuredProjects[featuredIndex];

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#09090B] pt-28 pb-20 lg:pt-32 lg:pb-28"
    >
      {/* Subtle architectural dark grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,241,234,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.35) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Headline & Positioning */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
                Andrei Acosta · Bulacan State University
              </p>

              <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.35rem,4.7vw,4.15rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F4F1EA] [text-wrap:balance]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.7] tracking-[0.01em] text-[#A1A1AA] lg:text-[17px]">
                {PROFILE.supportingText}
              </p>

              {/* Clean unboxed discipline metadata */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#F4D35E]">
                <span>UI/UX Design</span>
                <span aria-hidden="true" className="text-[#71717A]">
                  ·
                </span>
                <span>Front-End Development</span>
                <span aria-hidden="true" className="text-[#71717A]">
                  ·
                </span>
                <span>Full-Stack Development</span>
              </div>
            </div>

            {/* Required Hero Actions with clear Focal Hierarchy */}
            <div className="mt-10 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onViewProjects}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FF7700] px-6 py-3 text-sm font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F4D35E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border border-white/20 bg-[#111216] px-5 py-3 text-sm font-medium text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#FF7700] hover:text-[#FF7700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7700]"
                >
                  <span>Contact Me</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-4 text-sm">
                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 font-medium text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-[#FF7700]"
                >
                  <Download className="size-4 text-[#FF7700]" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>

                <span aria-hidden="true" className="text-white/15">
                  /
                </span>

                <button
                  type="button"
                  onClick={onContactClick}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 font-medium text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:text-[#F4D35E] focus-visible:outline-2 focus-visible:outline-[#F4D35E]"
                >
                  <span>Hire Me / Work With Me</span>
                  <ArrowUpRight className="size-4 text-[#F4D35E]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Preserved Interactive Card Deck + Featured Project Preview */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            {/* Preserved deck-to-front / deck-to-back Interactive Editorial Card */}
            <div
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label="Andrei Acosta editorial profile card. Hover, tap, or press Enter to swap card deck."
              onPointerDown={(e) => {
                pointerTypeRef.current = e.pointerType;
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') triggerSwap(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === 'mouse') triggerSwap(false);
              }}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest('button, a')) return;
                if (pointerTypeRef.current !== 'mouse') {
                  triggerSwap(!flipped);
                }
              }}
              onKeyDown={(e) => {
                if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  triggerSwap(!flipped);
                }
              }}
              className="relative h-[300px] w-full cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-4 focus-visible:ring-offset-[#09090B] sm:h-[320px]"
            >
              {/* Back/Detail Card (Swaps to front on hover/activation) */}
              <div
                className={`absolute inset-[14px_14px_0_0] overflow-hidden rounded-xl border border-white/15 bg-[#181920] p-6 sm:p-7 [--deck-x:-36%] [--deck-y:8%] [--deck-r:-4deg] ${deckClass(
                  flipped
                )}`}
              >
                <div className="flex h-full flex-col justify-between" aria-hidden={!flipped}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-[#FF7700]">Profile Brief</p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-[#F4F1EA]">
                        Andrei Acosta
                      </h2>
                      <p className="mt-1 text-sm text-[#A1A1AA]">
                        BIT Computer Technology · BulSU (2027)
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#71717A] tabular-nums">01 / 02</span>
                  </div>

                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    Designing accessible interfaces and building reliable front-end &amp; full-stack
                    web and mobile solutions. Available for employment &amp; freelance work.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      tabIndex={flipped ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        onDownloadResume();
                      }}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md bg-[#F4D35E] px-3.5 py-2 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#FF7700]"
                    >
                      <span>Resume Preview</span>
                    </button>
                    <button
                      type="button"
                      tabIndex={flipped ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        onContactClick();
                      }}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-[#FF7700]/50 px-3.5 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:bg-[#FF7700] hover:text-[#09090B]"
                    >
                      <span>Let’s Connect</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Front Cover Card (Monogram & Studio Backdrop) */}
              <div
                className={`absolute inset-[0_0_14px_14px] overflow-hidden rounded-xl border border-[#FF7700]/45 bg-[#111216] [--deck-x:36%] [--deck-y:-8%] [--deck-r:4deg] ${deckClass(
                  !flipped
                )}`}
              >
                <img
                  src={PORTFOLIO_ASSETS.heroWorkspace}
                  alt="Andrei Acosta dark editorial design and development studio desk"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 size-full object-cover opacity-45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/65 to-[#09090B]/35"
                />
                <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.06em] text-[#F4D35E]">
                      Open for Opportunities
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A1A1AA]">
                      <Repeat className="size-3.5 text-[#FF7700]" aria-hidden="true" />
                      <span>Hover / Tap Deck</span>
                    </span>
                  </div>

                  <div>
                    <p className="font-display text-6xl font-semibold tracking-[0.14em] text-[#FF7700] sm:text-7xl">
                      AA
                    </p>
                    <p className="mt-2 text-sm text-[#F4F1EA]/90">
                      UI/UX Design · Front-End · Full-Stack
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Project Preview Card */}
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111216]">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  {activeFeatured.kicker}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setFeaturedIndex(0)}
                    aria-label="Preview CiTracker featured project"
                    className={`cursor-pointer rounded px-2 py-1 font-mono text-[11px] transition-colors ${
                      featuredIndex === 0
                        ? 'bg-[#FF7700] font-semibold text-[#09090B]'
                        : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                    }`}
                  >
                    01
                  </button>
                  <button
                    type="button"
                    onClick={() => setFeaturedIndex(1)}
                    aria-label="Preview Smart Posture-Assisting Vest featured project"
                    className={`cursor-pointer rounded px-2 py-1 font-mono text-[11px] transition-colors ${
                      featuredIndex === 1
                        ? 'bg-[#FF7700] font-semibold text-[#09090B]'
                        : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                    }`}
                  >
                    02
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-5">
                <div className="relative aspect-[4/3] bg-[#181920] sm:col-span-2 sm:aspect-auto">
                  <img
                    src={activeFeatured.image}
                    alt={activeFeatured.alt}
                    referrerPolicy="no-referrer"
                    className="block size-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between gap-3 p-4 sm:col-span-3">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#F4F1EA]">
                      {activeFeatured.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#A1A1AA]">{activeFeatured.role}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(activeFeatured.id)}
                    className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#FF7700] transition-colors hover:text-[#F4D35E] focus-visible:outline-2 focus-visible:outline-[#FF7700]"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
