import React, { useState } from 'react';
import { AlertCircle, ArrowUpRight, BookOpen, ShieldCheck } from 'lucide-react';
import { CASE_STUDIES, PROFILE } from '../data/portfolioData';

interface CaseStudiesSectionProps {
  activeStudyId: 'citracker' | 'posture-vest';
  onSelectStudy: (id: 'citracker' | 'posture-vest') => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  activeStudyId,
  onSelectStudy,
}) => {
  const study = CASE_STUDIES[activeStudyId];
  const [activeBlockId, setActiveBlockId] = useState<string>(study.sections[0].id);

  const handleSwitchStudy = (id: 'citracker' | 'posture-vest') => {
    onSelectStudy(id);
    setActiveBlockId(CASE_STUDIES[id].sections[0].id);
  };

  const scrollToBlock = (blockId: string) => {
    setActiveBlockId(blockId);
    const el = document.getElementById(`cs-${activeStudyId}-${blockId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="relative z-10 border-b border-white/[0.08] bg-[#09090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        {/* Section Header & Primary Case Study Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
              04. In-Depth Case Studies
            </p>
            <h2
              id="case-studies-heading"
              className="mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F1EA]"
            >
              Process, Architecture &amp; Evaluation
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select primary case study"
            className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-[#111216] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeStudyId === 'citracker'}
              onClick={() => handleSwitchStudy('citracker')}
              className={`min-h-[40px] cursor-pointer rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeStudyId === 'citracker'
                  ? 'bg-[#FF7700] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              01 · CiTracker App
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeStudyId === 'posture-vest'}
              onClick={() => handleSwitchStudy('posture-vest')}
              className={`min-h-[40px] cursor-pointer rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                activeStudyId === 'posture-vest'
                  ? 'bg-[#FF7700] text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
              }`}
            >
              02 · Smart Posture-Assisting Vest
            </button>
          </div>
        </div>

        {/* Case Study Hero Banner */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 rounded-xl border border-white/10 bg-[#111216] p-6 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-xs text-[#FF7700]">
                {study.discipline} · {study.timeline}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4F1EA] sm:text-4xl">
                {study.title}
              </h3>
              <p className="mt-2 text-base font-medium text-[#F4D35E]">{study.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                <strong className="font-semibold text-[#F4F1EA]">My Role: </strong>
                {study.roleSummary}
              </p>
            </div>

            {study.scopeBoundaryNote && (
              <div className="mt-6 rounded-lg border border-[#F4D35E]/35 bg-[#181920] p-4">
                <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F4F1EA]/90">
                  <ShieldCheck
                    className="mt-0.5 size-4 shrink-0 text-[#F4D35E]"
                    aria-hidden="true"
                  />
                  <span>{study.scopeBoundaryNote}</span>
                </p>
              </div>
            )}

            {activeStudyId === 'citracker' && (
              <div className="mt-6">
                <a
                  href={PROFILE.links.thesisDoc}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#FF7700] hover:text-[#FF7700]"
                >
                  <BookOpen className="size-3.5 text-[#FF7700]" aria-hidden="true" />
                  <span>Reference Thesis Document</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#09090B] lg:col-span-6">
            <img
              src={study.heroImage}
              alt={study.heroAlt}
              referrerPolicy="no-referrer"
              className="block size-full max-h-[360px] object-cover"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Quick Facts Row Below Hero Split */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {study.quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-lg border border-white/[0.08] bg-[#181920] p-4"
            >
              <p className="font-mono text-[11px] text-[#71717A]">{fact.label}</p>
              <p className="mt-1.5 text-sm font-medium text-[#F4F1EA]">{fact.value}</p>
            </div>
          ))}
        </div>

        {/* Sticky Index + Complete 15-Section Editorial Monograph */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky Chapter Outline */}
          <aside className="lg:col-span-4">
            <div className="rounded-xl border border-white/[0.08] bg-[#111216] p-5 lg:sticky lg:top-20">
              <p className="font-mono text-xs tracking-[0.06em] text-[#FF7700]">
                CASE STUDY CHAPTERS
              </p>
              <nav aria-label="Case study sections" className="mt-4">
                <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
                  {study.sections.map((sec) => {
                    const isSelected = activeBlockId === sec.id;
                    return (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => scrollToBlock(sec.id)}
                          className={`flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                            isSelected
                              ? 'bg-[#181920] font-semibold text-[#FF7700]'
                              : 'text-[#A1A1AA] hover:bg-[#181920]/50 hover:text-[#F4F1EA]'
                          }`}
                        >
                          <span className="font-mono text-[11px] tabular-nums text-[#71717A]">
                            {sec.label}
                          </span>
                          <span className="truncate">{sec.heading}</span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>
          </aside>

          {/* Main Case Study Narrative Blocks */}
          <div className="space-y-8 lg:col-span-8">
            {study.sections.map((sec) => {
              const isTestingHighlight =
                activeStudyId === 'posture-vest' &&
                (sec.id === 'testing-methodology' ||
                  sec.id === 'testing-results' ||
                  sec.id === 'evaluation');

              return (
                <article
                  key={`${activeStudyId}-${sec.id}`}
                  id={`cs-${activeStudyId}-${sec.id}`}
                  className={`scroll-mt-24 rounded-xl border p-6 sm:p-7 ${
                    isTestingHighlight
                      ? 'border-[#FF7700]/40 bg-[#181920]'
                      : 'border-white/[0.08] bg-[#111216]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-3">
                    <h4 className="font-display text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
                      {sec.heading}
                    </h4>
                    <span className="font-mono text-xs tabular-nums text-[#FF7700]">
                      {sec.label} / 15
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 text-[15px] leading-[1.7] text-[#A1A1AA]">
                    {Array.isArray(sec.body) ? (
                      sec.body.map((p, i) => <p key={i}>{p}</p>)
                    ) : (
                      <p>{sec.body}</p>
                    )}

                    {sec.bullets && (
                      <ul className="mt-3 space-y-2 pt-1 text-sm text-[#F4F1EA]/90">
                        {sec.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 size-1.5 shrink-0 bg-[#FF7700]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.placeholderNote && (
                      <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-dashed border-[#F4D35E]/40 bg-[#09090B]/70 p-3.5 font-mono text-xs text-[#F4D35E]">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <span>{sec.placeholderNote}</span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
