import React from 'react';
import { ArrowUp, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Typed } from './ScrollTypewriter';

interface FooterProps {
  onOpenSpecs: () => void;
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSpecs, onBackToTop }) => {
  return (
    <footer className="relative z-10 border-t border-[#FF7700] bg-[#0E1016] px-5 py-8 text-[#FAF0CA] lg:px-8">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-[#FF7700]">
            <Typed text="Let’s Make it Happen" />
          </p>
          <p className="mt-1 text-xs font-medium text-[#787C8C]">
            <Typed text={`© 2026 Andrei Acosta · ${PROFILE.education.institution}`} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold">
          <button
            type="button"
            onClick={onOpenSpecs}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[#F4D35E] transition-colors hover:text-[#FF7700]"
          >
            <Layers className="size-3.5 text-[#FF7700]" aria-hidden="true" />
            <Typed text="Design System & Specs" />
          </button>

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer"
            className="text-[#B0B3C0] transition-colors hover:text-[#FF7700]"
          >
            <Typed text="GitHub" />
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-[#B0B3C0] transition-colors hover:text-[#FF7700]"
          >
            <Typed text="LinkedIn" />
          </a>
          <a
            href={PROFILE.links.figma}
            target="_blank"
            rel="noreferrer"
            className="text-[#B0B3C0] transition-colors hover:text-[#FF7700]"
          >
            <Typed text="Figma" />
          </a>

          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-[#FAF0CA] decoration-[#FF7700] decoration-2 underline-offset-4 transition-colors hover:text-[#FF7700] hover:underline"
          >
            <ArrowUp className="size-3.5" aria-hidden="true" />
            <Typed text="Back to top" />
          </button>
        </div>
      </div>
    </footer>
  );
};
