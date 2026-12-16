export interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  role: string;
  ratioNote: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Primary Background',
    variable: '--color-obsidian',
    hex: '#07070A',
    role: '60% deep obsidian editorial canvas',
    ratioNote: 'AAA with #FAF0CA / #F4D35E',
  },
  {
    name: 'Secondary Background',
    variable: '--color-charcoal',
    hex: '#0E1016',
    role: 'Alternating editorial band separation',
    ratioNote: '+4% luminance step',
  },
  {
    name: 'Elevated Window Surface',
    variable: '--color-surface',
    hex: '#14161F',
    role: '30% dark retro-desktop windows, case studies & cards',
    ratioNote: '+8% luminance step',
  },
  {
    name: 'Interactive Surface',
    variable: '--color-surface-hover',
    hex: '#1C1F2B',
    role: 'Hover & active control containers',
    ratioNote: '+11% luminance step',
  },
  {
    name: 'Primary Cream Ink',
    variable: '--color-cream',
    hex: '#FAF0CA',
    role: 'High-contrast warm editorial headlines & body prose',
    ratioNote: '16.5:1 on #07070A',
  },
  {
    name: 'Butter Gold Title Chrome',
    variable: '--color-butter',
    hex: '#F4D35E',
    role: 'Signature 3-dot window headers & primary CTA surface',
    ratioNote: 'Paired with #002350 Navy ink',
  },
  {
    name: 'Deep Navy Chrome Ink',
    variable: '--color-navy',
    hex: '#002350',
    role: 'Crisp typography inside Butter Gold headers & CTAs',
    ratioNote: '10.6:1 on #F4D35E',
  },
  {
    name: 'Signature Tangerine',
    variable: '--color-tangerine',
    hex: '#FF7700',
    role: '10% editorial borders, subtle offset shadows & SVG lines',
    ratioNote: 'Preserved brand accent',
  },
];

export const TYPOGRAPHY_TOKENS = [
  {
    role: 'Hero Display',
    font: 'Fraunces (600–700)',
    scale: 'clamp(2.5rem, 4.8vw, 4.35rem)',
    tracking: '-0.025em',
    leading: '1.06',
  },
  {
    role: 'Section Heading',
    font: 'Fraunces (600)',
    scale: 'clamp(1.85rem, 3.2vw, 3rem)',
    tracking: '-0.02em',
    leading: '1.14',
  },
  {
    role: 'Project & Case Study Title',
    font: 'Fraunces (600)',
    scale: '1.375rem – 2.25rem',
    tracking: '-0.015em',
    leading: '1.2',
  },
  {
    role: 'Subheading',
    font: 'Plus Jakarta Sans (600)',
    scale: '1rem – 1.125rem',
    tracking: '0em',
    leading: '1.4',
  },
  {
    role: 'Body Text',
    font: 'Plus Jakarta Sans (400)',
    scale: '0.9375rem – 1.0625rem (15–17px)',
    tracking: '+0.01em (dark optical comp.)',
    leading: '1.68',
  },
  {
    role: 'Navigation & Buttons',
    font: 'Plus Jakarta Sans (500–600)',
    scale: '0.8125rem – 0.875rem (13–14px)',
    tracking: '0.01em',
    leading: '1',
  },
  {
    role: 'Metadata & Tabular Figures',
    font: 'JetBrains Mono (400–500)',
    scale: '0.75rem – 0.8125rem (12–13px)',
    tracking: '0.04em',
    leading: '1.4',
  },
];

export const SPACING_TOKENS = [
  { token: 'Section Vertical Rhythm', desktop: '96px – 128px (py-24 to py-32)', mobile: '64px (py-16)' },
  { token: 'Max Editorial Container', desktop: '1200px (max-w-[1200px])', mobile: '100% with 20px gutter' },
  { token: 'Card Outer Padding', desktop: '24px – 32px (p-6 to p-8)', mobile: '20px (p-5)' },
  { token: 'Grid / Column Gap', desktop: '24px – 40px (gap-6 to gap-10)', mobile: '20px (gap-5)' },
  { token: 'Button Padding Ratio', desktop: '12px vertical × 24px horizontal (2:1)', mobile: '44px minimum touch height' },
];

export interface AnimationSpecRow {
  name: string;
  origin: 'Preserved' | 'Complementary';
  trigger: string;
  duration: string;
  delay: string;
  easing: string;
  direction: string;
  element: string;
  mobileBehavior: string;
}

export const ANIMATION_INVENTORY: AnimationSpecRow[] = [
  {
    name: 'deck-to-back / deck-to-front',
    origin: 'Preserved',
    trigger: 'Mouse hover, touch tap, or Enter/Space on Hero Card Deck',
    duration: '750ms',
    delay: '0ms',
    easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
    direction: 'Swings cards apart horizontally/rotationally (--deck-x/y/r) and swaps z-index 10 ↔ 20 at 50%',
    element: 'Hero Dual Editorial Profile Card',
    mobileBehavior: 'Tap-to-flip toggle; reduced-motion collapses to 1ms',
  },
  {
    name: 'shoot-up (Scroll Shooting Stars)',
    origin: 'Preserved',
    trigger: 'Every 200px cumulative scrollY delta',
    duration: '1400ms – 2100ms',
    delay: '0ms',
    easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)',
    direction: 'Bottom-to-top vertical ascent (top: 100% → translateY(-100vh - 260px)), alternating left/right columns',
    element: 'Fixed Ambient Starfield Trails (max 6 active)',
    mobileBehavior: 'Active at reduced visual scale; disabled under prefers-reduced-motion',
  },
  {
    name: '4px Pixel-Grid Cursor Burst & Trail',
    origin: 'Preserved',
    trigger: 'pointermove (≥22px step) & pointerdown (primary click)',
    duration: '18–27 frames (trail) / 40–65 frames (burst)',
    delay: '0ms',
    easing: 'Physics velocity × 0.98 drag + 0.09 gravity',
    direction: 'Radial 28-particle burst on click; snapped to 4px grid',
    element: 'Fullscreen pointer-events-none <canvas>',
    mobileBehavior: 'Tap triggers burst; hover trail skipped on coarse touch pointers',
  },
  {
    name: 'Draggable Desktop Windows + Spring Reset',
    origin: 'Preserved',
    trigger: 'Pointer drag on title bar, arrow keys, Escape, or Reset button',
    duration: '0ms during drag / 300ms on reset',
    delay: '0ms',
    easing: 'ease-out on reset',
    direction: '2D clamped translation within section bounds + scale(1.02) lift + z-index bringToFront',
    element: 'About Section Editorial Windows',
    mobileBehavior: 'Static clean vertical stack below 1024px (no awkward touch dragging)',
  },
  {
    name: 'draw-line + fade-up (Skill Connector)',
    origin: 'Preserved',
    trigger: 'Click, hover, or keyboard arrow selection of skill category',
    duration: '550ms (SVG line) / 400ms (items)',
    delay: '0ms (line) / 120ms + index × 50ms (items)',
    easing: 'cubic-bezier(0.65, 0, 0.35, 1) & ease-out',
    direction: 'Stroke-dashoffset 1→0 cubic bezier path + upward 8px item reveal',
    element: 'Skills Section SVG Connector & Item List',
    mobileBehavior: 'SVG line hidden below lg; staggered fade-up item reveal preserved',
  },
  {
    name: 'Sticky Scroll-Fanning Project Deck',
    origin: 'Preserved',
    trigger: 'Scroll progress inside sticky project deck stage',
    duration: '700ms',
    delay: 'Card index sequential threshold',
    easing: 'cubic-bezier(0.34, 1.2, 0.5, 1)',
    direction: 'Cards rise from translateY(70svh) into fanned arc with progressive tilt & scale',
    element: 'Featured Interactive Project Deck',
    mobileBehavior: 'Compact card width & tighter fan spread/tilt (--spread, --tilt)',
  },
  {
    name: 'WAAPI FLIP Project Modal Expand/Close',
    origin: 'Preserved',
    trigger: 'Clicking any card in the interactive project deck',
    duration: '480ms open / 380ms close',
    delay: '0ms',
    easing: 'cubic-bezier(0.2, 0.9, 0.25, 1.08) open / cubic-bezier(0.4, 0, 0.2, 1) close',
    direction: 'Interpolates transform/rotate/scale from card bounding box to centered modal',
    element: 'Project Quick-Detail Dialog',
    mobileBehavior: 'Full-width modal card; instant open/close when reduced-motion is enabled',
  },
  {
    name: 'Split-Curtain Door Reveal + Q&A Path',
    origin: 'Preserved',
    trigger: 'Click "Let’s connect." or #contact anchor navigation',
    duration: '800ms (doors) / 450ms (SVG path) / 500ms (blur Q&A)',
    delay: '300ms content fade + 380ms node stagger',
    easing: 'cubic-bezier(0.65, 0, 0.35, 1) / ease-in-out / cubic-bezier(0.22, 1, 0.36, 1)',
    direction: 'Left & right clip-path curtains slide ±door horizontally revealing Q&A & Contact Form',
    element: 'Contact Section Interactive Curtain',
    mobileBehavior: 'Single-column stacked Q&A + full-width contact form',
  },
  {
    name: 'Adaptive Header & Scroll Progress Hairline',
    origin: 'Preserved',
    trigger: 'Window scrollY + IntersectionObserver across 8 sections',
    duration: '200ms height / 250ms active underline',
    delay: '0ms',
    easing: 'ease-out',
    direction: 'Header condenses (56px→48px), active indicator glides horizontally, bottom scaleX 0→1',
    element: 'Top Navigation Bar',
    mobileBehavior: 'Compact mobile header with accessible slide-down 8-link menu',
  },
];

export const RESPONSIVE_BEHAVIOR = [
  {
    breakpoint: 'Desktop (≥ 1024px / 1440px baseline)',
    notes:
      'Full 12-column editorial grids, horizontal single-line 3-zone header, draggable About windows, SVG cubic-bezier skill connector, sticky scroll-fanning project deck + asymmetric gallery, side-by-side Case Study sticky table of contents.',
  },
  {
    breakpoint: 'Tablet (768px – 1023px)',
    notes:
      '2-column balanced grids with stacked hero visual below headline, non-draggable structured About window grid (preventing pointer overlap), 2-column project masonry, collapsible case study navigation bar.',
  },
  {
    breakpoint: 'Mobile (360px – 767px)',
    notes:
      'Intentional mobile-first single-column editorial rhythm, hamburger drawer exposing all 8 sections, ≥44px touch targets, tap-to-flip Hero card, tighter scroll-deck spread, zero horizontal overflow.',
  },
];

export const VALIDATION_CHECKLIST = [
  {
    category: 'Visual Quality',
    items: [
      'Consistent dark editorial palette (#09090B / #111216 / #181920) with disciplined #FF7700 accent.',
      'Fraunces + Plus Jakarta Sans + JetBrains Mono hierarchy without generic template clutter.',
      'No static pill badges, no watermark ghost text, no thick left accent stripes.',
    ],
  },
  {
    category: 'Usability & Navigation',
    items: [
      'All 8 required sections reachable from desktop header, mobile drawer, and footer.',
      'Every CTA (View Projects, Contact Me, Download Resume, Hire Me, View Case Study) performs a working interaction.',
      'Clear prototype simulation banners and [Placeholder] markers distinguish prototype vs. final data.',
    ],
  },
  {
    category: 'Animation Preservation',
    items: [
      'All 8 animations from https://andreiportfolio-opal.vercel.app/ faithfully preserved.',
      'GPU-composited transforms/opacity and full prefers-reduced-motion compliance.',
    ],
  },
  {
    category: 'Content Integrity',
    items: [
      'Smart Posture-Assisting Vest strictly scopes Andrei’s role to vest design, considerations, testing, and evaluation.',
      'CiTracker covers UI/UX, front-end, back-end, database, testing, documentation, and coordination.',
    ],
  },
];
