import React, { useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Download, Pointer, Repeat, RotateCcw } from 'lucide-react';
import { Hint } from './Hint';
import { CERTIFICATIONS, PORTFOLIO_ASSETS, PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';

interface HeroSectionProps {
  onViewProjects: () => void;
  onOpenCaseStudy: (id: 'citracker' | 'posture-vest') => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onViewProjects,
  onOpenCaseStudy,
  onContactClick,
}) => {
  const [resumeDownloaded, setResumeDownloaded] = useState(false);

  const handleDownloadCv = () => {
    const resumeText = [
      'ANDREI ACOSTA — CURRICULUM VITAE (SDLC PHASE 5 PROTOTYPE SUMMARY)',
      '==================================================================',
      `Email: ${PROFILE.email}`,
      `Phone: ${PROFILE.phone}`,
      `LinkedIn: ${PROFILE.links.linkedin}`,
      `GitHub: ${PROFILE.links.github}`,
      `Figma: ${PROFILE.links.figma}`,
      '',
      'EDUCATION',
      `${PROFILE.education.degree}`,
      `${PROFILE.education.institution} (Expected Graduation: ${PROFILE.education.expectedGraduation})`,
      '',
      'SKILLS & TOOLS',
      ...SKILL_CATEGORIES.map((c) => `${c.label}: ${c.items.join(', ')}`),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} — ${c.issuer} (${c.credentialId})`),
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Andrei-Acosta-Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setResumeDownloaded(true);
    setTimeout(() => setResumeDownloaded(false), 3000);
  };
  // Preserved Deck Swap State & Pointer Logic from https://andreiportfolio-opal.vercel.app/
  const [flipped, setFlipped] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [pinned, setPinned] = useState(false);
  const pointerTypeRef = useRef<string>('mouse');

  const [featuredIndex, setFeaturedIndex] = useState<0 | 1>(0);

  const triggerSwap = (next: boolean) => {
    setHasInteracted(true);
    setFlipped(next);
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    if (pointerTypeRef.current === 'mouse') {
      const next = !flipped;
      setPinned(next);
      triggerSwap(next);
    } else {
      triggerSwap(!flipped);
    }
  };

  const deckClass = (isFront: boolean) => {
    if (!hasInteracted) return isFront ? 'z-20' : 'z-10';
    return isFront ? 'deck-to-front' : 'deck-to-back';
  };

  const featuredProjects = [
    {
      id: 'citracker' as const,
      kicker: 'Featured · 01',
      title: 'CiTracker App',
      image: PORTFOLIO_ASSETS.citrackerCover,
      alt: 'CiTracker app screens: the sign-in page and the student home dashboard',
    },
    {
      id: 'posture-vest' as const,
      kicker: 'Featured · 02',
      title: 'Smart Posture-Assisting Vest',
      image: null,
      alt: 'Smart Posture-Assisting Vest ergonomic case study placeholder',
    },
  ];

  const activeFeatured = featuredProjects[featuredIndex];

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden border-b border-[#FF7700] bg-[#07070A] px-5 pt-24 pb-16 sm:px-8"
    >
      {/* Hybrid Architectural Grid + Subtle Dot Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(250,240,202,0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,240,202,0.3) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Preserved Ambient Orbital Rings from existing hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-98px] right-[-99px] size-[240px] rounded-full border border-white/10 bg-white/[0.025] md:top-[-83px] md:right-[-66px] md:size-[474px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-12px] left-[-37px] size-[230px] rounded-full border border-white/10 bg-white/[0.025] md:top-[-37px] md:left-[41px] md:size-[379px]"
      />

      {/* Centered Clickable / Hoverable Flipping Card Deck Hero */}
      <div className="relative z-10 w-full max-w-[840px]">
        <div
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label="Andrei Acosta hero introduction card. Click, tap, hover, or press Enter to flip."
          onPointerDown={(e) => {
            pointerTypeRef.current = e.pointerType;
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse' && !pinned) triggerSwap(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse' && !pinned) triggerSwap(false);
          }}
          onClick={handleCardClick}
          onKeyDown={(e) => {
            if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              const next = !flipped;
              setPinned(next);
              triggerSwap(next);
            }
          }}
          className="relative h-[540px] w-full cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#F4D35E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#07070A] sm:h-[480px]"
        >
          {/* Back Face: Elevated Dark Retro-Desktop Window with Butter Gold 3-Dot Title Bar */}
          <div
            className={`absolute inset-[14px_14px_0_0] flex flex-col overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[5px_5px_0px_0px_#FF7700] [--deck-x:-48%] [--deck-y:8%] [--deck-r:-4.5deg] sm:[--deck-x:-54%] sm:[--deck-y:10%] sm:[--deck-r:-5deg] ${deckClass(
              flipped
            )}`}
          >
            {/* Retro Butter Header Bar */}
            <div
              className="flex h-[42px] shrink-0 items-center justify-between border-b border-[#FF7700] bg-[#F4D35E] px-4 text-[#002350]"
              aria-hidden={!flipped}
            >
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex gap-[5px]">
                  <span className="size-3 rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-3 rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-3 rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                </span>
                <span className="font-mono text-xs font-semibold tracking-[1px] uppercase">
                  andrei-acosta.brief
                </span>
              </div>

              <button
                type="button"
                tabIndex={flipped ? 0 : -1}
                onClick={(e) => {
                  e.stopPropagation();
                  setPinned(false);
                  triggerSwap(false);
                }}
                aria-label="Flip card back to front"
                title="Flip back"
                className="inline-flex min-h-[28px] min-w-[28px] cursor-pointer items-center justify-center gap-1 rounded-[4px] border border-[#002350] bg-[#FAF0CA] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[#002350] transition-colors hover:bg-[#FF7700] hover:border-[#FF7700] hover:text-white"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="flex flex-1 flex-col justify-between p-5 sm:p-8"
              aria-hidden={!flipped}
            >
              <div>
                <p className="font-mono text-xs text-[#FF7700]">
                  UI/UX Designer &amp; Full-Stack Developer
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#FAF0CA] sm:text-3xl">
                  {PROFILE.name}
                </h2>
              </div>

              <div className="my-auto grid grid-cols-1 items-center gap-5 py-3 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="text-sm leading-relaxed text-[#B0B3C0] sm:text-[15px]">
                    {PROFILE.supportingText}
                  </p>
                  <p className="mt-3 font-mono text-[11px] text-[#F4D35E]">
                    Bulacan State University · Open for Employment &amp; Freelance
                  </p>
                </div>

                {/* Compact Featured Project Preview */}
                <div className="overflow-hidden rounded-[8px] border border-[#FF7700] bg-[#0E1016] md:col-span-5">
                  <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
                    <span className="font-mono text-[10px] text-[#F4D35E]">
                      {activeFeatured.kicker}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        tabIndex={flipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          setFeaturedIndex(0);
                        }}
                        aria-label="Preview CiTracker"
                        className={`cursor-pointer rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] ${
                          featuredIndex === 0
                            ? 'bg-[#FF7700] font-semibold text-[#07070A]'
                            : 'text-[#B0B3C0] hover:text-[#FAF0CA]'
                        }`}
                      >
                        01
                      </button>
                      <button
                        type="button"
                        tabIndex={flipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          setFeaturedIndex(1);
                        }}
                        aria-label="Preview Smart Posture-Assisting Vest"
                        className={`cursor-pointer rounded-[2px] px-1.5 py-0.5 font-mono text-[10px] ${
                          featuredIndex === 1
                            ? 'bg-[#FF7700] font-semibold text-[#07070A]'
                            : 'text-[#B0B3C0] hover:text-[#FAF0CA]'
                        }`}
                      >
                        02
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-2.5">
                    {activeFeatured.image ? (
                      <img
                        src={activeFeatured.image}
                        alt={activeFeatured.alt}
                        referrerPolicy="no-referrer"
                        className="h-14 w-20 shrink-0 rounded-[2px] border border-white/10 bg-[#14161F] object-contain p-0.5"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-14 w-20 shrink-0 items-center justify-center rounded-[2px] border border-dashed border-[#FF7700] bg-[#14161F] font-mono text-[10px] text-[#F4D35E]"
                      >
                        STUDY 02
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-semibold text-[#FAF0CA]">
                        {activeFeatured.title}
                      </p>
                      <button
                        type="button"
                        tabIndex={flipped ? 0 : -1}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenCaseStudy(activeFeatured.id);
                        }}
                        className="mt-1 inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-[#FF7700] hover:text-[#F4D35E]"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-3.5 sm:gap-3">
                <button
                  type="button"
                  tabIndex={flipped ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onViewProjects();
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[6px] bg-[#F4D35E] px-4 py-2 text-xs font-semibold text-[#002350] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FF7700] hover:text-white"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="size-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  tabIndex={flipped ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onContactClick();
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-[#FF7700] bg-[#0E1016] px-4 py-2 text-xs font-semibold text-[#FAF0CA] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FF7700] hover:text-white"
                >
                  <span>Contact Me</span>
                </button>

                <button
                  type="button"
                  tabIndex={flipped ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDownloadCv();
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-[6px] border border-white/15 px-3.5 py-2 text-xs font-medium text-[#B0B3C0] whitespace-nowrap shrink-0 transition-colors hover:border-[#F4D35E] hover:text-[#F4D35E]"
                >
                  {resumeDownloaded ? (
                    <>
                      <Check className="size-3.5 text-[#F4D35E]" aria-hidden="true" />
                      <span className="text-[#F4D35E]">Resume Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="size-3.5 text-[#FF7700]" aria-hidden="true" />
                      <span>Download Resume</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  tabIndex={flipped ? 0 : -1}
                  onClick={(e) => {
                    e.stopPropagation();
                    onContactClick();
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1 px-2 py-2 text-xs font-semibold text-[#F4D35E] whitespace-nowrap shrink-0 transition-colors hover:text-[#FF7700]"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Front Face: Clean Editorial Dark Studio Card with Butter Gold & Tangerine Monogram */}
          <div
            className={`absolute inset-[0_0_14px_14px] overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#0E1016] shadow-[5px_5px_0px_0px_#FF7700] [--deck-x:48%] [--deck-y:-8%] [--deck-r:4.5deg] sm:[--deck-x:54%] sm:[--deck-y:-10%] sm:[--deck-r:5deg] ${deckClass(
              !flipped
            )}`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 42%, rgba(255,119,0,0.14), rgba(244,211,94,0.04) 40%, rgba(7,7,10,0.92) 78%)',
              }}
            />

            <div className="relative flex h-full flex-col justify-between p-6 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs tracking-[0.06em] text-[#F4D35E]">
                  Andrei Acosta · Portfolio
                </span>
                <Hint
                  label="Click, tap or hover to flip"
                  icons={[Pointer, Repeat]}
                  className="text-[#FF7700]"
                  iconClassName="size-4"
                />
              </div>

              <div className="my-auto text-center">
                <p className="font-display text-[clamp(4.5rem,11vw,7.5rem)] font-semibold leading-none tracking-[0.16em] text-[#FF7700]">
                  {PROFILE.initials}
                </p>
                <h1 className="mx-auto mt-4 max-w-xl font-display text-[clamp(1.45rem,3vw,2.25rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-[#FAF0CA] [text-wrap:balance]">
                  {PROFILE.headline}
                </h1>
                <p className="mt-3 font-mono text-xs tracking-[0.04em] text-[#B0B3C0]">
                  UI/UX Design · Front-End Development · Full-Stack Development
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3.5 font-mono text-[11px] text-[#787C8C]">
                <span>Bulacan State University</span>
                <span className="font-semibold text-[#F4D35E]">
                  Open for Employment &amp; Freelance
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
