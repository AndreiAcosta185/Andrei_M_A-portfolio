import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { ScrollTypewriter, Typed, TypewriterScope } from './ScrollTypewriter';

export const SkillsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [connector, setConnector] = useState<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  } | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const measureConnector = useCallback(() => {
    const sectionRect = sectionRef.current?.getBoundingClientRect();
    const labelRect = tabRefs.current[activeIndex]
      ?.querySelector('[data-skill-label]')
      ?.getBoundingClientRect();
    const panelRect = panelRef.current?.getBoundingClientRect();

    if (!sectionRect || !labelRect || !panelRect || panelRect.left <= labelRect.right) {
      setConnector(null);
      return;
    }

    setConnector({
      x1: labelRect.right - sectionRect.left + 20,
      y1: labelRect.top + labelRect.height / 2 - sectionRect.top,
      x2: panelRect.left - sectionRect.left - 8,
      y2: panelRect.top + panelRect.height * 0.34 - sectionRect.top,
    });
  }, [activeIndex]);

  useLayoutEffect(() => {
    measureConnector();
  }, [measureConnector]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ro = new ResizeObserver(measureConnector);
    ro.observe(el);
    document.fonts?.ready.then(measureConnector);
    return () => ro.disconnect();
  }, [measureConnector]);

  const selectTab = (index: number, moveFocus = false) => {
    setActiveIndex(index);
    if (moveFocus) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const last = SKILL_CATEGORIES.length - 1;
    const nextMap: Record<string, number> = {
      ArrowDown: activeIndex + 1,
      ArrowRight: activeIndex + 1,
      ArrowUp: activeIndex - 1,
      ArrowLeft: activeIndex - 1,
      Home: 0,
      End: last,
    };
    const next = nextMap[e.key];
    if (next === undefined) return;
    e.preventDefault();
    selectTab(next < 0 ? last : next > last ? 0 : next, true);
  };

  const current = SKILL_CATEGORIES[activeIndex];
  const midX = connector ? (connector.x1 + connector.x2) / 2 : 0;

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 border-b border-[#FF7700] bg-[#07070A] py-24 lg:py-28"
    >
      {/* Preserved draw-line SVG Cubic-Bezier Connector on Desktop */}
      {connector && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden size-full overflow-visible lg:block"
        >
          <path
            key={activeIndex}
            d={`M ${connector.x1} ${connector.y1} C ${midX} ${connector.y1}, ${midX} ${connector.y2}, ${connector.x2} ${connector.y2}`}
            pathLength={1}
            fill="none"
            stroke="#FF7700"
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={1}
            className="animate-[draw-line_550ms_cubic-bezier(0.65,0,0.35,1)_both] motion-reduce:animate-none"
          />
          <circle cx={connector.x1} cy={connector.y1} r={6} fill="#FF7700" />
          <circle cx={connector.x2} cy={connector.y2} r={5} fill="#F4D35E" />
        </svg>
      )}

      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-16">
          {/* Header aligned top-right on desktop */}
          <div className="lg:col-span-6 lg:col-start-7 lg:text-right">
            <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
              <ScrollTypewriter text="02. Capabilities" startRatio={0.96} endRatio={0.7} />
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#FAF0CA]"
            >
              <ScrollTypewriter
                segments={[{ text: 'Skills and ' }, { text: 'Tools', className: 'text-[#FF7700]' }]}
                startRatio={0.96}
                endRatio={0.64}
              />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B0B3C0] lg:ml-auto lg:max-w-md">
              <ScrollTypewriter
                text="Organized across design, engineering, and workflow tools—without arbitrary proficiency bars."
                startRatio={0.96}
                endRatio={0.56}
              />
            </p>
          </div>

          {/* Interactive Category Selector (Left Column) */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Skill categories"
            onKeyDown={handleKeyDown}
            className="flex flex-col gap-3 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:justify-center lg:gap-6"
          >
            {SKILL_CATEGORIES.map((cat, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`skills-tab-${cat.id}`}
                  aria-selected={selected}
                  aria-controls="skills-tabpanel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectTab(idx)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') selectTab(idx);
                  }}
                  className={`group flex min-h-[44px] cursor-pointer items-baseline gap-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7700] ${
                    selected ? 'text-[#FAF0CA]' : 'text-[#FAF0CA]/35 hover:text-[#FAF0CA]/75'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selected ? 'text-[#FF7700]' : 'text-[#787C8C]'
                    }`}
                  >
                    <Typed text={`0${idx + 1}`} showCaret={false} />
                  </span>
                  <span
                    data-skill-label
                    className="inline-block font-display text-[clamp(1.5rem,2.6vw,2.35rem)] font-semibold leading-[1.15]"
                  >
                    <ScrollTypewriter text={cat.label} startRatio={0.96} endRatio={0.58} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hybrid Dark-Editorial & Butter 3-Dot Retro Skill Window (Right Column) */}
          <div ref={panelRef} className="lg:col-span-6 lg:col-start-7 lg:row-start-2">
            <TypewriterScope mode="inview" key={current.id}>
            <div
              id="skills-tabpanel"
              role="tabpanel"
              aria-labelledby={`skills-tab-${current.id}`}
              className="overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[5px_5px_0px_0px_#FF7700]"
            >
              <div className="flex h-[42px] items-center justify-between border-b border-[#FF7700] bg-[#F4D35E] px-4 text-[#002350]">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="flex gap-[5px]">
                    <span className="size-[12px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                    <span className="size-[12px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                    <span className="size-[12px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  </span>
                  <Typed
                    text={current.fileTag}
                    className="font-mono text-xs font-semibold tracking-[1px] uppercase"
                  />
                </div>
                <span className="font-mono text-xs font-medium text-[#002350]/75 tabular-nums">
                  <Typed text={`${current.items.length} items`} />
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <p className="fade-swap text-sm leading-relaxed text-[#B0B3C0]">
                  <Typed text={current.summary} />
                </p>

                {/* Preserved fade-up staggered reveal */}
                <ul
                  key={current.id}
                  className="mt-6 grid min-h-[210px] grid-cols-1 content-start gap-3.5 sm:grid-cols-2"
                >
                  {current.items.map((item, idx) => (
                    <li
                      key={item}
                      style={{ animationDelay: `${120 + idx * 50}ms` }}
                      className="flex animate-[fade-up_400ms_ease-out_both] items-center gap-3 border-b border-white/10 pb-3 text-[16px] font-semibold text-[#FAF0CA] motion-reduce:animate-none"
                    >
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-none bg-[#FF7700]"
                      />
                      <Typed text={item} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            </TypewriterScope>
          </div>
        </div>
      </div>
    </section>
  );
};
