import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePresence } from './usePresence';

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
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
];

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  // Keeps the mobile menu mounted while it slides shut.
  const menuPresence = usePresence(mobileOpen);
  const [condensed, setCondensed] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);

  const progressRef = useRef<HTMLSpanElement | null>(null);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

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
      className={`fixed top-3 left-1/2 z-50 w-[min(1200px,calc(100%-24px))] -translate-x-1/2 overflow-hidden rounded-[12px] border border-[#FF7700] transition-[box-shadow,background-color] duration-300 motion-reduce:transition-none ${
        condensed || mobileOpen
          ? 'bg-[#0E1016]/95 shadow-[3px_3px_0px_0px_#FF7700] backdrop-blur-md'
          : 'bg-[#0E1016]/90 shadow-[4px_4px_0px_0px_#FF7700] backdrop-blur-sm'
      }`}
    >
      <div
        className={`flex items-center justify-between gap-6 px-4 transition-[height] duration-200 motion-reduce:transition-none sm:px-5 ${
          condensed ? 'h-[46px]' : 'h-[54px]'
        }`}
      >
        {/* Zone 1: Signature A.A Monogram + 3 Interactive Dots */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Andrei Acosta, back to top"
          className="group/logo flex items-center gap-2.5 rounded-[4px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FF7700]"
        >
          <span aria-hidden="true" className="flex gap-[5px]">
            <span className="size-3 rounded-full border-2 border-[#FF7700] bg-[#FAF0CA] transition-colors duration-150 group-hover/logo:bg-[#FF7700]" />
            <span className="size-3 rounded-full border-2 border-[#FF7700] bg-[#FAF0CA] transition-colors duration-150 delay-[60ms] group-hover/logo:bg-[#F4D35E]" />
            <span className="size-3 rounded-full border-2 border-[#FF7700] bg-[#FAF0CA] transition-colors duration-150 delay-[120ms] group-hover/logo:bg-[#002350]" />
          </span>
          <span className="font-display text-lg font-semibold tracking-[0.14em] text-[#FAF0CA] transition-colors group-hover/logo:text-[#FF7700]">
            A.A
          </span>
        </a>

        {/* Zone 2: Single-Line Navigation Links with Sliding Highlight */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul ref={navListRef} className="relative flex items-center gap-1 xl:gap-2">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-8 rounded-[6px] bg-[#FF7700]/16 border border-[#FF7700] transition-[transform,width,opacity] duration-[250ms] ease-out motion-reduce:transition-none"
              style={{
                width: indicator?.w ?? 0,
                transform: `translateX(${indicator?.x ?? 0}px)`,
                opacity: indicator ? 1 : 0,
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex h-8 items-center rounded-[6px] px-2.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7700] ${
                      isActive ? 'font-semibold text-[#F4D35E]' : 'text-[#FAF0CA]/80 hover:text-[#FAF0CA]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-[6px] bg-[#F4D35E] px-4 py-1.5 text-xs font-semibold text-[#002350] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#FF7700] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E]"
          >
            Contact
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex size-10 items-center justify-center rounded-[6px] border border-[#FF7700] text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white focus-visible:outline-2 focus-visible:outline-[#FF7700] lg:hidden"
          >
            {mobileOpen ? (
              <X key="x" className="fade-swap size-5" aria-hidden="true" />
            ) : (
              <Menu key="menu" className="fade-swap size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Preserved Scroll Progress Hairline */}
      <span aria-hidden="true" className="pointer-events-none block h-[2px] w-full bg-white/[0.06]">
        <span
          ref={progressRef}
          className="block h-full origin-left scale-x-0 bg-[#FF7700] motion-reduce:hidden"
        />
      </span>

      {/* Mobile / Tablet Navigation Drawer */}
      {menuPresence.mounted && (
      <nav
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        data-closing={menuPresence.closing || undefined}
        className="expand lg:hidden"
      >
        <div>
        <ul className="grid grid-cols-1 gap-1 border-t border-[#FF7700] bg-[#0E1016] px-3 py-3 sm:grid-cols-2">
          {[...NAV_ITEMS, { id: 'contact', label: 'Contact', href: '#contact' }].map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between rounded-[8px] px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F4D35E] font-semibold text-[#002350]'
                      : 'text-[#FAF0CA]/85 hover:bg-white/5 hover:text-[#FAF0CA]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs opacity-60" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        </div>
      </nav>
      )}
    </header>
  );
};
