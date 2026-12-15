import React from 'react';
import { ArrowUp, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onOpenSpecs: () => void;
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSpecs, onBackToTop }) => {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#111216] px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-[#F4F1EA]">
            Andrei Acosta
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            © 2026 Andrei Acosta · {PROFILE.education.institution}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs">
          <button
            type="button"
            onClick={onOpenSpecs}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 font-medium text-[#F4D35E] transition-colors hover:text-[#FF7700]"
          >
            <Layers className="size-3.5" aria-hidden="true" />
            <span>Design System &amp; Specs</span>
          </button>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="text-[#A1A1AA] transition-colors hover:text-[#F4F1EA]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-[#A1A1AA] transition-colors hover:text-[#F4F1EA]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.figma}
            target="_blank"
            rel="noreferrer"
            className="text-[#A1A1AA] transition-colors hover:text-[#F4F1EA]"
          >
            Figma
          </a>

          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 font-medium text-[#FF7700] transition-colors hover:text-[#F4D35E]"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
