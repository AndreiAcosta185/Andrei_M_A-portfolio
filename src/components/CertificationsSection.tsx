import React, { useState } from 'react';
import { Award, ExternalLink, Eye, X } from 'lucide-react';
import { CERTIFICATIONS, CertificationItem } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative z-10 border-b border-white/[0.08] bg-[#09090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">
              06. Credentials
            </p>
            <h2
              id="certifications-heading"
              className="mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F1EA]"
            >
              Verified Certifications
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#A1A1AA]">
            Select any certificate to inspect credential details and verification references.
          </p>
        </div>

        {/* 3-Column Visual Certification Gallery */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, index) => (
            <article
              key={cert.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#181920] transition-colors duration-200 hover:border-[#FF7700]/50"
            >
              {/* Rendered Editorial Certificate Sheet Preview */}
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                aria-label={`Inspect ${cert.title} certificate`}
                className="relative flex aspect-[4/3] w-full cursor-pointer flex-col justify-between border-b border-white/[0.08] bg-[#111216] p-5 text-left transition-colors hover:bg-[#14161D] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#FF7700]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-[0.08em] text-[#FF7700]">
                    {cert.issuer.toUpperCase()} · 0{index + 1}
                  </span>
                  <Award className="size-4 text-[#F4D35E]" aria-hidden="true" />
                </div>

                <div className="my-auto border-y border-white/[0.08] py-4">
                  <p className="font-mono text-[10px] text-[#71717A]">CERTIFICATE OF COMPLETION</p>
                  <p className="mt-1.5 font-display text-xl font-semibold text-[#F4F1EA]">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">Awarded to Andrei Acosta</p>
                </div>

                <div className="flex items-center justify-between font-mono text-[10px] text-[#71717A]">
                  <span className="truncate max-w-[180px]">{cert.credentialId}</span>
                  <span className="inline-flex items-center gap-1 text-[#FF7700] group-hover:underline">
                    <Eye className="size-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </div>
              </button>

              {/* Details Footer */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="font-mono text-[11px] text-[#A1A1AA]">
                    {cert.category} · {cert.issueDate}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#F4F1EA]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{cert.summary}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="cursor-pointer text-xs font-semibold text-[#FF7700] transition-colors hover:text-[#F4D35E]"
                  >
                    Open Certificate
                  </button>
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#A1A1AA] transition-colors hover:text-[#F4F1EA]"
                    >
                      <span>Verify</span>
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[10px] text-[#F4D35E]">Image Pending</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCert.title} certificate viewer`}
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/88 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[#FF7700]/55 bg-[#181920] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#111216] px-5 py-3.5">
              <span className="font-mono text-xs text-[#A1A1AA]">
                {selectedCert.issuer} · Certificate Viewer
              </span>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate viewer"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-white/15 text-[#F4F1EA] hover:border-[#FF7700] hover:text-[#FF7700]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="rounded-lg border border-white/15 bg-[#09090B] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.1em] text-[#FF7700]">
                    {selectedCert.issuer.toUpperCase()}
                  </span>
                  <Award className="size-6 text-[#F4D35E]" aria-hidden="true" />
                </div>

                <p className="mt-6 font-mono text-[11px] tracking-[0.08em] text-[#71717A]">
                  THIS CERTIFIES THAT
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#F4F1EA]">
                  Andrei Acosta
                </p>
                <p className="mt-4 text-sm text-[#A1A1AA]">
                  has successfully completed the verified curriculum for
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4D35E]">
                  {selectedCert.title}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-4 font-mono text-xs text-[#A1A1AA] sm:grid-cols-2">
                  <div>
                    <span className="block text-[10px] text-[#71717A]">CREDENTIAL ID</span>
                    <span className="text-[#F4F1EA]">{selectedCert.credentialId}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#71717A]">DATE / STATUS</span>
                    <span className="text-[#F4F1EA]">{selectedCert.issueDate}</span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">{selectedCert.summary}</p>

              {selectedCert.isPlaceholderAsset && (
                <p className="mt-3 rounded-md border border-dashed border-[#F4D35E]/40 bg-[#09090B]/70 p-3 font-mono text-xs text-[#F4D35E]">
                  [Placeholder — Actual certificate export image &amp; verification URL will be
                  attached once supplied.]
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#FF7700] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#F4D35E]"
                  >
                    <span>Open Verified Certificate</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-[#F4F1EA] hover:border-[#FF7700]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
