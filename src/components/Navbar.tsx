import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'case-studies', label: 'Case Studies', href: '#case-studies' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
];

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);

  const progressRef = useRef<HTMLSpanElement | null>(null);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Scroll progress bar (scaleX) & condensed header height
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
      setCondensed(window.scrollY > 48);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = [...NAV_ITEMS.map((i) => i.id), 'contact'];
    const visible = new Set<string>();

    const pickActive = () => {
      for (const id of ids) {
        if (visible.has(id)) {
          setActiveId(id);
          return;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        pickActive();
      },
      { rootMargin: '-32% 0px -52% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Measure active link underline/highlight slider
  const measureIndicator = useCallback(() => {
    const listEl = navListRef.current;
    const targetEl = activeId ? linkRefs.current[activeId] : null;
    if (!listEl || !targetEl) {
      setIndicator(null);
      return;
    }
    const listRect = listEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    setIndicator({
      x: targetRect.left - listRect.left,
      w: targetRect.width,
    });
  }, [activeId]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    const listEl = navListRef.current;
    if (!listEl) return;
    const ro = new ResizeObserver(measureIndicator);
    ro.observe(listEl);
    document.fonts?.ready.then(measureIndicator);
    return () => ro.disconnect();
  }, [measureIndicator]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        condensed || mobileOpen
          ? 'border-white/10 bg-[#09090B]/92 backdrop-blur-md'
          : 'border-white/[0.06] bg-[#09090B]/75 backdrop-blur-sm'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-5 transition-[height] duration-200 motion-reduce:transition-none lg:px-8 ${
          condensed ? 'h-12' : 'h-14'
        }`}
      >
        {/* Zone 1: Brand Wordmark (Single Text Element) */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-lg font-semibold tracking-tight text-[#F4F1EA] whitespace-nowrap shrink-0 transition-colors hover:text-[#FF7700] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7700]"
        >
          Andrei Acosta
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul ref={navListRef} className="relative flex items-center gap-5 xl:gap-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-0 h-[2px] bg-[#FF7700] transition-[transform,width,opacity] duration-[250ms] ease-out motion-reduce:transition-none"
              style={{
                width: indicator?.w ?? 0,
                transform: `translateX(${indicator?.x ?? 0}px)`,
                opacity: indicator ? 1 : 0,
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7700] ${
                      isActive ? 'text-[#F4F1EA]' : 'text-[#A1A1AA] hover:text-[#F4F1EA]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#FF7700] px-4 py-2 text-[13px] font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#F4D35E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E]"
          >
            Contact
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex size-11 items-center justify-center rounded-md border border-white/10 text-[#F4F1EA] transition-colors hover:border-[#FF7700]/60 hover:text-[#FF7700] focus-visible:outline-2 focus-visible:outline-[#FF7700] lg:hidden"
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <span aria-hidden="true" className="pointer-events-none block h-[2px] w-full bg-white/[0.04]">
        <span
          ref={progressRef}
          className="block h-full origin-left scale-x-0 bg-[#FF7700] motion-reduce:hidden"
        />
      </span>

      {/* Tablet & Mobile Navigation Drawer */}
      <nav
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        hidden={!mobileOpen}
        className="border-t border-white/10 bg-[#09090B]/98 px-5 py-4 lg:hidden"
      >
        <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
          {[...NAV_ITEMS, { id: 'contact', label: 'Contact', href: '#contact' }].map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#181920] text-[#FF7700]'
                      : 'text-[#A1A1AA] hover:bg-[#181920]/60 hover:text-[#F4F1EA]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#71717A]" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};
