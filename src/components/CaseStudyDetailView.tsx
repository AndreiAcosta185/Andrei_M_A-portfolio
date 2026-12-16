import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  ShieldCheck,
} from 'lucide-react';
import { CASE_STUDIES, PROFILE } from '../data/portfolioData';
import { Typed } from './ScrollTypewriter';

interface CaseStudyDetailViewProps {
  studyId: 'citracker' | 'posture-vest';
  onBackToSummary: () => void;
}

export const CaseStudyDetailView: React.FC<CaseStudyDetailViewProps> = ({
  studyId,
  onBackToSummary,
}) => {
  const study = CASE_STUDIES[studyId];
  const [activeBlockId, setActiveBlockId] = useState<string>(study.sections[0].id);
  const [showAllChapters, setShowAllChapters] = useState(false);

  useEffect(() => {
    setActiveBlockId(CASE_STUDIES[studyId].sections[0].id);
    setShowAllChapters(false);
  }, [studyId]);

  const activeIndex = Math.max(
    0,
    study.sections.findIndex((s) => s.id === activeBlockId)
  );
  const activeSection = study.sections[activeIndex] ?? study.sections[0];

  const handlePrevChapter = () => {
    const prevIdx = (activeIndex - 1 + study.sections.length) % study.sections.length;
    setActiveBlockId(study.sections[prevIdx].id);
  };

  const handleNextChapter = () => {
    const nextIdx = (activeIndex + 1) % study.sections.length;
    setActiveBlockId(study.sections[nextIdx].id);
  };

  return (
    <div className="space-y-5">
      {/* Top Return Bar & Study Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <button
          type="button"
          onClick={onBackToSummary}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#FF7700] bg-[#0E1016] px-3 py-1.5 font-mono text-xs font-semibold text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          <Typed text="Back to Project Overview" />
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <Typed text={study.timeline} className="font-mono text-[11px] text-[#F4D35E]" />
          {studyId === 'citracker' && (
            <a
              href={PROFILE.links.thesisDoc}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[4px] border border-[#FF7700] bg-[#0E1016] px-3 py-1 text-xs font-semibold text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white"
            >
              <BookOpen className="size-3.5 text-[#F4D35E]" aria-hidden="true" />
              <Typed text="Thesis Doc" />
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      {/* Overview Header + Visual + Integrated Quick Facts */}
      <div className="overflow-hidden rounded-[8px] border border-[#FF7700] bg-[#0E1016]">
        <div className="grid grid-cols-1 items-center gap-5 p-4 sm:p-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] text-[#FF7700]">
              <Typed text={study.discipline} />
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#FAF0CA]">
              <Typed text={study.title} />
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[#F4D35E]">
              <Typed text={study.subtitle} />
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#B0B3C0] sm:text-sm">
              <Typed
                segments={[
                  { text: 'My Role: ', className: 'font-semibold text-[#FAF0CA]' },
                  { text: study.roleSummary },
                ]}
              />
            </p>
            {study.scopeBoundaryNote && (
              <div className="mt-3 rounded-[6px] border border-[#F4D35E]/50 bg-[#14161F] px-3 py-2">
                <p className="flex items-start gap-2 text-xs leading-relaxed text-[#FAF0CA]/90">
                  <ShieldCheck
                    className="mt-0.5 size-3.5 shrink-0 text-[#F4D35E]"
                    aria-hidden="true"
                  />
                  <Typed text={study.scopeBoundaryNote} />
                </p>
              </div>
            )}
          </div>

          <div className="overflow-hidden rounded-[6px] border border-[#FF7700] bg-[#07070A] lg:col-span-5">
            {study.heroImage ? (
              <img
                src={study.heroImage}
                alt={study.heroAlt ?? study.title}
                referrerPolicy="no-referrer"
                className="block aspect-video size-full max-h-[200px] bg-[#0E1016] object-contain"
              />
            ) : (
              <div className="flex min-h-[150px] size-full flex-col justify-between bg-[#14161F] p-3.5 text-center">
                <Typed
                  text="WEARABLE STUDY · PHOTO PENDING"
                  className="font-mono text-[10px] text-[#F4D35E]"
                />
                <p className="font-display text-base font-semibold text-[#FAF0CA]">
                  <Typed text={study.title} />
                </p>
                <Typed
                  text="Ergonomics · Fit Trials · Evaluation"
                  className="font-mono text-[10px] text-[#B0B3C0]"
                />
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-white/10 bg-[#14161F] lg:grid-cols-4">
          {study.quickFacts.map((fact, idx) => (
            <div
              key={fact.label}
              className={`px-3.5 py-2.5 ${
                idx > 0 ? 'border-t border-white/10 lg:border-t-0 lg:border-l' : ''
              } ${idx % 2 === 1 ? 'border-l border-white/10' : ''}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.04em] text-[#FF7700]">
                <Typed text={fact.label} />
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#FAF0CA]">
                <Typed text={fact.value} />
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 15-Chapter Case Study Monograph */}
      <div className="rounded-[8px] border border-[#FF7700] bg-[#0E1016] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <p className="font-mono text-xs tracking-[0.06em] text-[#FF7700]">
              <Typed text="CASE STUDY CHAPTERS" />
            </p>
            <Typed
              text={`(${activeSection.label} / ${study.sections.length})`}
              className="font-mono text-[11px] text-[#787C8C] tabular-nums"
            />
          </div>

          <div className="flex items-center gap-2">
            {!showAllChapters && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrevChapter}
                  aria-label="Previous chapter"
                  className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[4px] border border-white/15 bg-[#14161F] text-[#FAF0CA] transition-colors hover:border-[#FF7700] hover:text-[#F4D35E]"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextChapter}
                  aria-label="Next chapter"
                  className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[4px] border border-white/15 bg-[#14161F] text-[#FAF0CA] transition-colors hover:border-[#FF7700] hover:text-[#F4D35E]"
                >
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setShowAllChapters((prev) => !prev)}
              aria-pressed={showAllChapters}
              className={`inline-flex min-h-[28px] cursor-pointer items-center gap-1.5 rounded-[4px] border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                showAllChapters
                  ? 'border-[#F4D35E] bg-[#F4D35E] text-[#002350]'
                  : 'border-[#FF7700] bg-[#14161F] text-[#FAF0CA] hover:text-[#F4D35E]'
              }`}
            >
              <LayoutGrid className="size-3.5" aria-hidden="true" />
              <Typed text={showAllChapters ? 'Compact View' : 'View All (15)'} />
            </button>
          </div>
        </div>

        {!showAllChapters ? (
          <div className="mt-3.5 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <nav aria-label="Case study chapters" className="lg:col-span-5">
              <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2">
                {study.sections.map((sec) => {
                  const isSelected = activeSection.id === sec.id;
                  const isTestingFocus =
                    studyId === 'posture-vest' &&
                    (sec.id === 'testing-methodology' ||
                      sec.id === 'testing-results' ||
                      sec.id === 'evaluation');
                  return (
                    <li key={sec.id}>
                      <button
                        type="button"
                        onClick={() => setActiveBlockId(sec.id)}
                        className={`flex w-full cursor-pointer items-center gap-1.5 rounded-[4px] border px-2 py-1.5 text-left text-[11px] transition-colors ${
                          isSelected
                            ? 'border-[#F4D35E] bg-[#F4D35E] font-semibold text-[#002350]'
                            : isTestingFocus
                              ? 'border-[#FF7700] bg-[#14161F] text-[#FAF0CA] hover:text-[#F4D35E]'
                              : 'border-white/10 bg-[#14161F] text-[#B0B3C0] hover:border-white/25 hover:text-[#FAF0CA]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] tabular-nums ${
                            isSelected ? 'text-[#002350]' : 'text-[#FF7700]'
                          }`}
                        >
                          <Typed text={sec.label} showCaret={false} />
                        </span>
                        <Typed text={sec.heading} block layerClassName="truncate" />
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            <article
              key={activeSection.id}
              className="fade-swap flex flex-col justify-between rounded-[6px] border border-[#FF7700] bg-[#14161F] p-4 lg:col-span-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                  <h4 className="font-display text-lg font-semibold text-[#FAF0CA]">
                    <Typed text={activeSection.heading} />
                  </h4>
                  <Typed
                    text={`${activeSection.label} / ${study.sections.length}`}
                    className="font-mono text-[11px] tabular-nums text-[#FF7700]"
                  />
                </div>

                <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#B0B3C0] sm:text-sm">
                  {(Array.isArray(activeSection.body) ? activeSection.body : [activeSection.body]).map(
                    (p, i) => (
                      <p key={i}>
                        <Typed text={p} />
                      </p>
                    )
                  )}

                  {activeSection.bullets && (
                    <ul className="mt-2 space-y-1.5 pt-1 text-xs leading-relaxed text-[#FAF0CA]/90">
                      {activeSection.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 size-1.5 shrink-0 bg-[#FF7700]"
                            aria-hidden="true"
                          />
                          <Typed text={bullet} />
                        </li>
                      ))}
                    </ul>
                  )}

                  {activeSection.placeholderNote && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-[4px] border border-dashed border-[#F4D35E]/50 bg-[#0E1016] p-2.5 font-mono text-[11px] text-[#F4D35E]">
                      <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                      <Typed text={activeSection.placeholderNote} />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-2.5 font-mono text-[11px] text-[#787C8C]">
                {activeIndex > 0 ? (
                  <button
                    type="button"
                    onClick={handlePrevChapter}
                    className="inline-flex cursor-pointer items-center gap-1 text-[#B0B3C0] transition-colors hover:text-[#FAF0CA]"
                  >
                    <ChevronLeft className="size-3.5 shrink-0" aria-hidden="true" />
                    <Typed
                      text={`Prev: ${study.sections[activeIndex - 1].heading}`}
                      block
                      layerClassName="truncate"
                    />
                  </button>
                ) : (
                  <Typed text={`Start of ${study.title}`} />
                )}
                <button
                  type="button"
                  onClick={handleNextChapter}
                  className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#F4D35E] transition-colors hover:text-[#FF7700]"
                >
                  <Typed
                    text={`Next: ${study.sections[(activeIndex + 1) % study.sections.length].heading}`}
                    block
                    layerClassName="truncate"
                  />
                  <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        ) : (
          <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {study.sections.map((sec) => {
              const isTestingHighlight =
                studyId === 'posture-vest' &&
                (sec.id === 'testing-methodology' ||
                  sec.id === 'testing-results' ||
                  sec.id === 'evaluation');

              return (
                <article
                  key={`${studyId}-${sec.id}`}
                  className={`rounded-[6px] border p-3.5 ${
                    isTestingHighlight
                      ? 'border-[#FF7700] bg-[#181B26]'
                      : 'border-white/10 bg-[#14161F]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-1.5">
                    <h4 className="font-display text-base font-semibold text-[#FAF0CA]">
                      <Typed text={sec.heading} />
                    </h4>
                    <Typed
                      text={sec.label}
                      className="font-mono text-[11px] tabular-nums text-[#FF7700]"
                    />
                  </div>
                  <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#B0B3C0]">
                    {(Array.isArray(sec.body) ? sec.body : [sec.body]).map((p, i) => (
                      <p key={i}>
                        <Typed text={p} />
                      </p>
                    ))}
                    {sec.bullets && (
                      <ul className="space-y-1 pt-1 text-[#FAF0CA]/90">
                        {sec.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 size-1 shrink-0 bg-[#FF7700]"
                              aria-hidden="true"
                            />
                            <Typed text={bullet} />
                          </li>
                        ))}
                      </ul>
                    )}
                    {sec.placeholderNote && (
                      <div className="mt-1.5 flex items-start gap-1.5 rounded-[4px] border border-dashed border-[#F4D35E]/50 bg-[#0E1016] p-2 font-mono text-[10px] text-[#F4D35E]">
                        <AlertCircle className="mt-0.5 size-3 shrink-0" aria-hidden="true" />
                        <Typed text={sec.placeholderNote} />
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
