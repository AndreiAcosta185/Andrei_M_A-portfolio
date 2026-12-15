import React, { useState } from 'react';
import { ArrowUpRight, Check, Download, FileText } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeSectionProps {
  onWorkWithMe: () => void;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ onWorkWithMe }) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPlaceholderCv = () => {
    const resumeText = [
      'ANDREI ACOSTA — CURRICULUM VITAE (SDLC PHASE 5 PROTOTYPE PLACEHOLDER)',
      '======================================================================',
      `Email: ${PROFILE.email}`,
      `Phone: ${PROFILE.phone}`,
      `LinkedIn: ${PROFILE.links.linkedin}`,
      `GitHub: ${PROFILE.links.github}`,
      `Figma: ${PROFILE.links.figma}`,
      '',
      'PROFESSIONAL POSITIONING',
      'UI/UX Design · Front-End Development · Full-Stack Development',
      '',
      'EDUCATION',
      `${PROFILE.education.degree}`,
      `${PROFILE.education.institution} (Expected Graduation: ${PROFILE.education.expectedGraduation})`,
      '',
      'SELECTED PROJECTS',
      '1. CiTracker — Classroom Attendance & Performance Monitoring App (UI/UX, Front-End, Back-End, DB, Testing, Docs)',
      '2. Smart Posture-Assisting Vest — Ergonomic Vest Design, Testing Methodology & Evaluation',
      '3. CIT Laboratory Inventory System — System Flow & Interactive Figma Prototype',
      '4. Amplified CIT Organizations — Visual & Digital Identity Concept',
      '5. BulSU Website Redesign — Information Architecture & Web Redesign Concept',
      '6. Login & Registration UI — Accessible Authentication Flow',
      '',
      'SKILLS & TOOLS',
      ...SKILL_CATEGORIES.map((c) => `${c.label}: ${c.items.join(', ')}`),
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map((c) => `- ${c.title} — ${c.issuer} (${c.credentialId})`),
      '',
      '[NOTE: Replace this prototype CV file with the final exported Andrei-Acosta-CV.pdf in Phase 6.]',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Andrei-Acosta-Resume-Prototype-Placeholder.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3500);
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="relative z-10 border-b border-white/[0.08] bg-[#111216] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction & Actions */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">05. Resume</p>
              <h2
                id="resume-heading"
                className="mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F1EA]"
              >
                Qualifications at a Glance
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#A1A1AA]">
                Review a structured preview of my academic background, project roles, technical
                stack, and verified credentials tailored for IT companies, software teams, and
                design agencies.
              </p>

              <div className="mt-6 rounded-lg border border-dashed border-[#F4D35E]/40 bg-[#09090B]/70 p-4 font-mono text-xs leading-relaxed text-[#F4D35E]">
                Prototype Placeholder Notice: Final downloadable PDF CV will replace this structured
                placeholder summary upon supply in Phase 6.
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleDownloadPlaceholderCv}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FF7700] px-5 py-3 text-sm font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F4D35E] focus-visible:outline-2 focus-visible:outline-[#F4D35E]"
              >
                {downloaded ? (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    <span>Downloaded Placeholder CV</span>
                  </>
                ) : (
                  <>
                    <Download className="size-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onWorkWithMe}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-md border border-white/20 bg-[#181920] px-5 py-3 text-sm font-medium text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:border-[#FF7700] hover:text-[#FF7700]"
              >
                <span>Work With Me</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Resume Document Preview */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#181920] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.8)]">
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#09090B] px-6 py-3.5">
                <span className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                  <FileText className="size-3.5 text-[#FF7700]" aria-hidden="true" />
                  <span>Andrei-Acosta-CV-Preview.pdf</span>
                </span>
                <span className="font-mono text-[11px] text-[#71717A]">Page 01 / 01</span>
              </div>

              <div className="space-y-6 p-6 sm:p-8">
                {/* Resume Header */}
                <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1EA]">
                      Andrei Acosta
                    </h3>
                    <p className="mt-1 text-sm text-[#FF7700]">
                      UI/UX Designer · Front-End &amp; Full-Stack Developer
                    </p>
                  </div>
                  <div className="font-mono text-xs text-[#A1A1AA] sm:text-right">
                    <p>{PROFILE.email}</p>
                    <p className="mt-0.5">{PROFILE.phone}</p>
                  </div>
                </div>

                {/* Education Block */}
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.08em] text-[#F4D35E]">
                    EDUCATION
                  </h4>
                  <p className="mt-2 text-sm font-semibold text-[#F4F1EA]">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {PROFILE.education.institution} · Expected {PROFILE.education.expectedGraduation}
                  </p>
                </div>

                {/* Featured Experience / Projects */}
                <div className="border-t border-white/[0.06] pt-5">
                  <h4 className="font-mono text-[11px] tracking-[0.08em] text-[#F4D35E]">
                    KEY PROJECT CONTRIBUTIONS
                  </h4>
                  <div className="mt-3 space-y-3 text-xs leading-relaxed text-[#A1A1AA]">
                    <div>
                      <p className="font-semibold text-[#F4F1EA]">
                        CiTracker — Classroom Attendance &amp; Performance Monitoring App
                      </p>
                      <p className="mt-0.5">
                        UI/UX design, Android front-end, basic back-end, database management,
                        testing, thesis documentation, and team coordination.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#F4F1EA]">
                        Smart Posture-Assisting Vest — Wearable Ergonomics &amp; Evaluation
                      </p>
                      <p className="mt-0.5">
                        Vest form-factor design, ergonomic requirements, usability testing
                        methodology, and user evaluation analysis.
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold text-[#F4F1EA]">
                        CIT Laboratory Inventory System &amp; Web Redesign Concepts
                      </p>
                      <p className="mt-0.5">
                        Interactive Figma prototyping, system workflows, and responsive UI systems.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compact Stack & Credentials */}
                <div className="grid grid-cols-1 gap-5 border-t border-white/[0.06] pt-5 sm:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.08em] text-[#F4D35E]">
                      CORE STACK
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      HTML · CSS · Python · C++ · Java · MySQL · Figma · VS Code
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] tracking-[0.08em] text-[#F4D35E]">
                      CERTIFICATIONS
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      Introduction to C++ · Introduction to SQL · SQL Intermediate (Sololearn)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
