import React, { useState } from 'react';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolioData';
import { ScrollTypewriter, Typed, TypewriterScope } from './ScrollTypewriter';
import { Portal } from './Portal';
import { usePresence } from './usePresence';

export const CertificationsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  // Keeps the viewer (and its content) on screen while it animates closed.
  const certPresence = usePresence(selectedCert);
  const shownCert = certPresence.item;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative z-10 border-b border-[#FF7700] bg-[#07070A] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
              <ScrollTypewriter text="04. Credentials" startRatio={0.96} endRatio={0.7} />
            </p>
            <h2
              id="certifications-heading"
              className="mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#FAF0CA]"
            >
              <ScrollTypewriter
                segments={[
                  { text: 'Verified ' },
                  { text: 'Certifications', className: 'text-[#FF7700]' },
                ]}
                startRatio={0.96}
                endRatio={0.62}
              />
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#B0B3C0]">
            <ScrollTypewriter
              text="Select any certificate to inspect credential details and verification references."
              startRatio={0.96}
              endRatio={0.58}
            />
          </p>
        </div>

        {/* 3-Column Visual Certification Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <article
              key={cert.id}
              className="group flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[5px_5px_0px_0px_#FF7700] transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0px_0px_#FF7700]"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Inspect ${cert.title} certificate`}
                className="relative flex aspect-[4/3] w-full cursor-pointer flex-col justify-between border-b border-[#FF7700] bg-[#0E1016] p-5 text-left text-[#FAF0CA] transition-colors hover:bg-[#191C27] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F4D35E]"
              >
                <div className="flex items-center justify-between">
                  <Typed
                    text={`${cert.issuer.toUpperCase()} · 0${index + 1}`}
                    className="font-mono text-[11px] tracking-[0.08em] text-[#FF7700]"
                  />
                  <Award className="size-4 text-[#F4D35E]" aria-hidden="true" />
                </div>

                <div className="my-auto border-y border-white/10 py-4">
                  <p className="font-mono text-[10px] text-[#787C8C]">
                    <Typed text="CERTIFICATE OF COMPLETION" />
                  </p>
                  <p className="mt-1.5 font-display text-xl font-semibold text-[#FAF0CA]">
                    <Typed text={cert.title} />
                  </p>
                  <p className="mt-1 text-xs text-[#B0B3C0]">
                    <Typed text="Awarded to Andrei Acosta" />
                  </p>
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-[#787C8C]">
                  <Typed
                    text={cert.credentialId}
                    block
                    layerClassName="truncate"
                    className="max-w-[180px]"
                  />
                  <span className="inline-flex items-center gap-1 text-[#F4D35E] group-hover:underline">
                    <Eye className="size-3" aria-hidden="true" />
                    <Typed text="View" />
                  </span>
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[11px] font-medium text-[#F4D35E]">
                    <Typed text={`${cert.category} · ${cert.issueDate}`} />
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#FAF0CA]">
                    <ScrollTypewriter text={cert.title} startRatio={0.97} endRatio={0.62} />
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B0B3C0]">
                    <ScrollTypewriter text={cert.summary} startRatio={0.97} endRatio={0.54} />
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="cursor-pointer text-xs font-semibold text-[#FF7700] transition-colors hover:text-[#F4D35E]"
                  >
                    <Typed text="Open Certificate" />
                  </button>
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FAF0CA] transition-colors hover:text-[#FF7700]"
                    >
                      <Typed text="Verify" />
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] font-semibold text-[#F4D35E]">
                      <Typed text="Image Pending" />
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {certPresence.mounted && shownCert && (
        <Portal>
        <TypewriterScope mode="auto">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${shownCert.title} certificate viewer`}
          onClick={() => setSelectedCert(null)}
          data-closing={certPresence.closing || undefined}
          className="pop-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="pop-panel w-full max-w-xl overflow-hidden rounded-[12px] border border-[#FF7700] bg-[#14161F] text-[#FAF0CA] shadow-[7px_7px_0px_0px_#FF7700]"
          >
            <div className="flex h-[42px] items-center justify-between border-b border-[#FF7700] bg-[#F4D35E] px-5 text-[#002350]">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex gap-[5px]">
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                </span>
                <Typed
                  text={`${shownCert.issuer} · Certificate Viewer`}
                  className="font-mono text-xs font-semibold uppercase"
                />
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate viewer"
                className="inline-flex size-[28px] cursor-pointer items-center justify-center rounded-[5px] border border-[#002350] bg-[#FAF0CA] text-[#002350] hover:bg-[#FF7700] hover:border-[#FF7700] hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="rounded-[8px] border border-[#FF7700] bg-[#0E1016] p-6 text-[#FAF0CA] sm:p-8">
                <div className="flex items-center justify-between">
                  <Typed
                    text={shownCert.issuer.toUpperCase()}
                    className="font-mono text-xs tracking-[0.1em] text-[#FF7700]"
                  />
                  <Award className="size-6 text-[#F4D35E]" aria-hidden="true" />
                </div>

                <p className="mt-6 font-mono text-[11px] tracking-[0.08em] text-[#787C8C]">
                  <Typed text="THIS CERTIFIES THAT" />
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#FAF0CA]">
                  <Typed text="Andrei Acosta" />
                </p>
                <p className="mt-4 text-sm text-[#B0B3C0]">
                  <Typed text="has successfully completed the verified curriculum for" />
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4D35E]">
                  <Typed text={shownCert.title} />
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 font-mono text-xs text-[#B0B3C0] sm:grid-cols-2">
                  <div>
                    <Typed text="CREDENTIAL ID" block className="text-[10px] text-[#787C8C]" />
                    <Typed text={shownCert.credentialId} className="text-[#FAF0CA]" />
                  </div>
                  <div>
                    <Typed text="DATE / STATUS" block className="text-[10px] text-[#787C8C]" />
                    <Typed text={shownCert.issueDate} className="text-[#FAF0CA]" />
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#B0B3C0]">
                <Typed text={shownCert.summary} />
              </p>

              {shownCert.isPlaceholderAsset && (
                <p className="mt-3 rounded-[6px] border border-dashed border-[#F4D35E]/50 bg-[#0E1016] p-3 font-mono text-xs text-[#F4D35E]">
                  <Typed text="[Placeholder — Actual certificate export image & verification URL will be attached once supplied.]" />
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                {shownCert.verifyUrl && (
                  <a
                    href={shownCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-[6px] bg-[#F4D35E] px-4 py-2 text-xs font-semibold text-[#002350] hover:bg-[#FF7700] hover:text-white"
                  >
                    <Typed text="Open Verified Certificate" />
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-[6px] border border-[#FF7700] bg-[#0E1016] px-4 py-2 text-xs font-semibold text-[#FAF0CA] hover:bg-[#FF7700] hover:text-white"
                >
                  <Typed text="Close" />
                </button>
              </div>
            </div>
          </div>
        </div>
        </TypewriterScope>
        </Portal>
      )}
    </section>
  );
};
