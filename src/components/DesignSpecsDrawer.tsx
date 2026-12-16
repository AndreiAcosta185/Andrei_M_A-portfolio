import React, { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  ANIMATION_INVENTORY,
  COLOR_TOKENS,
  RESPONSIVE_BEHAVIOR,
  SPACING_TOKENS,
  TYPOGRAPHY_TOKENS,
  VALIDATION_CHECKLIST,
} from '../data/designSystemSpecs';

interface DesignSpecsDrawerProps {
  open: boolean;
  onClose: () => void;
}

type SpecTab = 'tokens' | 'animations' | 'responsive' | 'validation';

export const DesignSpecsDrawer: React.FC<DesignSpecsDrawerProps> = ({ open, onClose }) => {
  const [tab, setTab] = useState<SpecTab>('tokens');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  if (!open) return null;

  const copyToken = (val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedHex(val);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SDLC Phase 5 Design System and Animation Specifications"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#07070A]/88 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[7px_7px_0px_0px_rgba(255,119,0,0.55)]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#FF7700] bg-[#F4D35E] px-6 py-3.5 text-[#002350]">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="hidden gap-[5px] sm:flex">
              <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
              <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
              <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#002350]/75">
                SDLC PHASE 5 REFERENCE
              </p>
              <h2 className="font-display text-lg font-semibold text-[#002350] sm:text-xl">
                Design System, Animation Inventory &amp; Validation
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#002350] bg-[#FAF0CA] text-[#002350] hover:bg-[#FF7700] hover:border-[#FF7700] hover:text-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tab Bar */}
        <div
          role="tablist"
          aria-label="Specification categories"
          className="flex flex-wrap gap-2 border-b border-white/10 bg-[#0E1016] px-6 py-3"
        >
          {(
            [
              { id: 'tokens', label: 'Design Tokens & Scale' },
              { id: 'animations', label: 'Animation Preservation (9)' },
              { id: 'responsive', label: 'Responsive Matrix' },
              { id: 'validation', label: 'Validation Report' },
            ] as { id: SpecTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`min-h-[36px] cursor-pointer rounded-[5px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                tab === item.id
                  ? 'bg-[#F4D35E] text-[#002350]'
                  : 'text-[#B0B3C0] hover:bg-white/5 hover:text-[#FAF0CA]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'tokens' && (
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                  Color Palette (Dark Editorial 60-30-10)
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {COLOR_TOKENS.map((t) => (
                    <div
                      key={t.variable}
                      className="rounded-[6px] border border-white/10 bg-[#181920] p-3.5"
                    >
                      <div
                        className="h-10 w-full rounded-[2px] border border-white/10"
                        style={{ backgroundColor: t.hex }}
                      />
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#F4F1EA]">{t.name}</span>
                        <button
                          type="button"
                          onClick={() => copyToken(t.hex)}
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-[#FF7700] hover:text-[#F4D35E]"
                        >
                          {copiedHex === t.hex ? (
                            <>
                              <Check className="size-3" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3" aria-hidden="true" />
                              <span>{t.hex}</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-1 text-[11px] text-[#A1A1AA]">{t.role}</p>
                      <p className="mt-1 font-mono text-[10px] text-[#71717A]">{t.ratioNote}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                  Typography Scale (Fraunces + Plus Jakarta Sans + JetBrains Mono)
                </h3>
                <div className="mt-3 overflow-x-auto rounded-[6px] border border-white/10">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-white/10 bg-[#181920] font-mono text-[11px] text-[#A1A1AA]">
                      <tr>
                        <th className="px-4 py-2.5">Role</th>
                        <th className="px-4 py-2.5">Font Family</th>
                        <th className="px-4 py-2.5">Scale</th>
                        <th className="px-4 py-2.5">Tracking / Leading</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06] text-[#F4F1EA]">
                      {TYPOGRAPHY_TOKENS.map((row) => (
                        <tr key={row.role}>
                          <td className="px-4 py-2.5 font-semibold">{row.role}</td>
                          <td className="px-4 py-2.5 text-[#A1A1AA]">{row.font}</td>
                          <td className="px-4 py-2.5 font-mono text-[11px] text-[#F4D35E]">
                            {row.scale}
                          </td>
                          <td className="px-4 py-2.5 font-mono text-[11px] text-[#A1A1AA]">
                            {row.tracking} / {row.leading}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-[#F4F1EA]">
                  Spacing &amp; Layout Rhythm
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SPACING_TOKENS.map((s) => (
                    <div
                      key={s.token}
                      className="rounded-[6px] border border-white/[0.08] bg-[#181920] p-3.5 text-xs"
                    >
                      <p className="font-semibold text-[#F4F1EA]">{s.token}</p>
                      <p className="mt-1 font-mono text-[11px] text-[#A1A1AA]">
                        Desktop: {s.desktop}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#71717A]">
                        Mobile: {s.mobile}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'animations' && (
            <div>
              <p className="text-sm text-[#A1A1AA]">
                Verified animation inventory inspected directly from{' '}
                <span className="font-mono text-xs text-[#FF7700]">
                  https://andreiportfolio-opal.vercel.app/
                </span>{' '}
                and preserved across the prototype.
              </p>
              <div className="mt-4 overflow-x-auto rounded-[6px] border border-white/10">
                <table className="w-full min-w-[760px] text-left text-xs">
                  <thead className="border-b border-white/10 bg-[#181920] font-mono text-[11px] text-[#A1A1AA]">
                    <tr>
                      <th className="px-3.5 py-2.5">Animation</th>
                      <th className="px-3.5 py-2.5">Trigger</th>
                      <th className="px-3.5 py-2.5">Timing &amp; Easing</th>
                      <th className="px-3.5 py-2.5">Direction &amp; Element</th>
                      <th className="px-3.5 py-2.5">Mobile Behavior</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {ANIMATION_INVENTORY.map((anim) => (
                      <tr key={anim.name} className="align-top">
                        <td className="px-3.5 py-3">
                          <p className="font-semibold text-[#F4F1EA]">{anim.name}</p>
                          <p className="mt-0.5 font-mono text-[10px] text-[#FF7700]">
                            {anim.origin}
                          </p>
                        </td>
                        <td className="px-3.5 py-3 text-[#A1A1AA]">{anim.trigger}</td>
                        <td className="px-3.5 py-3 font-mono text-[11px] text-[#F4D35E]">
                          <div>{anim.duration}</div>
                          <div className="text-[#71717A]">Delay: {anim.delay}</div>
                          <div className="mt-0.5 text-[#A1A1AA]">{anim.easing}</div>
                        </td>
                        <td className="px-3.5 py-3 text-[#A1A1AA]">
                          <p className="text-[#F4F1EA]">{anim.element}</p>
                          <p className="mt-1">{anim.direction}</p>
                        </td>
                        <td className="px-3.5 py-3 text-[#A1A1AA]">{anim.mobileBehavior}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'responsive' && (
            <div className="space-y-4">
              {RESPONSIVE_BEHAVIOR.map((bp) => (
                <div
                  key={bp.breakpoint}
                  className="rounded-[6px] border border-white/10 bg-[#181920] p-5"
                >
                  <h3 className="font-display text-lg font-semibold text-[#F4D35E]">
                    {bp.breakpoint}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{bp.notes}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'validation' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {VALIDATION_CHECKLIST.map((group) => (
                <div
                  key={group.category}
                  className="rounded-[6px] border border-white/10 bg-[#181920] p-5"
                >
                  <h3 className="font-display text-lg font-semibold text-[#FF7700]">
                    {group.category}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#A1A1AA]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-[#F4D35E]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
