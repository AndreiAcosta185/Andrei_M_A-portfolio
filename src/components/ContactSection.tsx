import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, ChevronsDown, Mail, Phone, Send, X } from 'lucide-react';
import { Hint } from './Hint';
import { PROFILE } from '../data/portfolioData';
import { Portal } from './Portal';
import { usePresence } from './usePresence';
import { Typed } from './ScrollTypewriter';

const DOOR_TRANSITION = 'transition-[translate] duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none';
const NODE_STAGGER_MS = 380;

interface QnaNode {
  question: string;
  answer: string;
  at: [number, number];
}

const QNA_NODES: QnaNode[] = [
  {
    question: 'What roles am I open to?',
    answer: 'UI/UX Design, Front-End & Full-Stack roles (Full-time or Freelance).',
    at: [25, 22],
  },
  {
    question: 'Where can I collaborate?',
    answer: PROFILE.locationPreferences,
    at: [75, 42],
  },
  {
    question: 'Ready to send an inquiry?',
    answer: 'Use the interactive prototype form or direct channels below.',
    at: [34, 68],
  },
];

const isReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const ContactSection: React.FC = () => {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [reachedCount, setReachedCount] = useState(0);
  const [composerOpen, setComposerOpen] = useState(false);
  const composerPresence = usePresence(composerOpen);
  const prevReachedRef = useRef(0);
  const baselineTopRef = useRef(0);
  const [coords, setCoords] = useState<{
    tops: { x: number; y: number }[];
    bottoms: { x: number; y: number }[];
  }>({ tops: [], bottoms: [] });

  const curtainWrapperRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<{
    name: string;
    email: string;
    subject: string;
  } | null>(null);

  useEffect(() => {
    prevReachedRef.current = reachedCount;
  }, [reachedCount]);

  useEffect(() => {
    const onHashOrAnchor = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest('a');
      if (link?.getAttribute('href') === '#contact') {
        baselineTopRef.current = 0;
        setDoorsOpen(true);
        setReachedCount(isReducedMotion() ? QNA_NODES.length : 0);
      }
    };
    document.addEventListener('click', onHashOrAnchor);
    if (window.location.hash === '#contact') {
      baselineTopRef.current = 0;
      setDoorsOpen(true);
    }
    return () => document.removeEventListener('click', onHashOrAnchor);
  }, []);

  useEffect(() => {
    if (!doorsOpen) return;
    if (isReducedMotion()) {
      setReachedCount(QNA_NODES.length);
      return;
    }
    const wrapper = curtainWrapperRef.current;
    if (!wrapper) return;

    let raf = 0;
    const measureScrollReveal = () => {
      raf = 0;
      const rect = wrapper.getBoundingClientRect();
      const scrolledPastPin = Math.max(0, baselineTopRef.current - rect.top);
      const stepPx = Math.max(130, window.innerHeight * 0.2);

      let next = 0;
      if (scrolledPastPin >= stepPx * 2.15) {
        next = 3;
      } else if (scrolledPastPin >= stepPx * 1.2) {
        next = 2;
      } else if (scrolledPastPin >= stepPx * 0.35) {
        next = 1;
      }

      setReachedCount((prev) => (next !== prev ? next : prev));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measureScrollReveal);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [doorsOpen]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const sRect = stage.getBoundingClientRect();
      const scale = sRect.width / (stage.offsetWidth || 1);
      const tops: { x: number; y: number }[] = [];
      const bottoms: { x: number; y: number }[] = [];
      for (const box of boxRefs.current) {
        const q = box?.querySelector('[data-question]');
        if (!box || !q) return;
        const bRect = box.getBoundingClientRect();
        const qRect = q.getBoundingClientRect();
        const cx = (qRect.left + qRect.width / 2 - sRect.left) / scale;
        tops.push({ x: cx, y: (bRect.top - sRect.top) / scale - 10 });
        bottoms.push({ x: cx, y: (bRect.bottom - sRect.top) / scale + 10 });
      }
      setCoords({ tops, bottoms });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [doorsOpen]);

  const handleOpenDoors = () => {
    const rectTop = curtainWrapperRef.current?.getBoundingClientRect().top ?? 0;
    baselineTopRef.current = Math.min(0, rectTop);
    setDoorsOpen(true);
    setReachedCount(isReducedMotion() ? QNA_NODES.length : 0);
  };

  const handleCloseDoors = () => {
    setDoorsOpen(false);
    setTimeout(() => setReachedCount(0), 800);
  };

  const toggleQnaNode = (idx: number) => {
    setReachedCount((prev) => (idx < prev ? idx : idx + 1));
  };

  useEffect(() => {
    if (!composerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setComposerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [composerOpen]);

  const handleOpenComposer = () => {
    setComposerOpen(true);
    setTimeout(() => {
      const nameInput = document.getElementById('contact-name') as HTMLInputElement | null;
      nameInput?.focus({ preventScroll: true });
    }, 60);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFormError('Please complete all fields before testing the prototype submission.');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Please provide a valid email address.');
      return;
    }
    setFormError(null);
    setSubmittedPreview({ name: name.trim(), email: email.trim(), subject: subject.trim() });
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const prevReached = prevReachedRef.current;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 border-b border-[#FF7700] bg-[#0E1016]"
    >
      {/* Part A: Split-curtain door reveal + scroll-stepped answers. The curtain and the
          screen it reveals run edge to edge, behind the floating navbar (never under 440px);
          the answers and Close button keep clear of the navbar. */}
      <div
        ref={curtainWrapperRef}
        className="relative border-b border-[#FF7700] bg-[#07070A]"
        style={doorsOpen ? { height: 'calc(max(440px, 100svh) + 82svh)' } : undefined}
      >
        <div
          className={`overflow-hidden bg-[#07070A] [--door:30%] sm:[--door:32%] ${
            doorsOpen
              ? 'sticky top-0 h-[max(440px,100svh)]'
              : 'relative h-[max(440px,100svh)]'
          }`}
        >
        <div
          inert={!doorsOpen}
          className="absolute inset-0 flex items-center justify-center px-[18%] pt-24 pb-12"
        >
          <div
            ref={stageRef}
            className={`relative grid w-full max-w-[720px] grid-cols-1 gap-y-6 transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none sm:block sm:h-full sm:w-full ${
              doorsOpen ? 'scale-100 opacity-100 delay-300' : 'scale-95 opacity-0'
            }`}
          >
            {coords.tops.length > 0 && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden size-full overflow-visible sm:block"
              >
                {coords.tops.map((top, idx) => {
                  const start = idx === 0 ? { x: top.x, y: 0 } : coords.bottoms[idx - 1];
                  const dy = top.y - start.y;
                  const pathD = `M ${start.x} ${start.y} C ${start.x} ${start.y + dy * 0.5}, ${
                    top.x
                  } ${top.y - dy * 0.5}, ${top.x} ${top.y}`;
                  const active = idx < reachedCount;
                  const delay =
                    reachedCount >= prevReached
                      ? Math.max(0, idx - prevReached) * NODE_STAGGER_MS
                      : Math.max(0, prevReached - 1 - idx) * NODE_STAGGER_MS;
                  return (
                    <g key={idx}>
                      <path
                        d={pathD}
                        pathLength={1}
                        fill="none"
                        stroke="#FF7700"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeDasharray={1}
                        strokeDashoffset={active ? 0 : 1}
                        style={{ transitionDelay: `${delay}ms` }}
                        className="transition-[stroke-dashoffset] duration-[450ms] ease-in-out motion-reduce:transition-none"
                      />
                      <circle
                        cx={top.x}
                        cy={top.y}
                        r={4}
                        fill="#FF7700"
                        style={{ transitionDelay: `${delay + (active ? 400 : 0)}ms` }}
                        className={`transition-opacity duration-200 ${
                          active ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </g>
                  );
                })}
              </svg>
            )}

            {QNA_NODES.map((node, idx) => {
              const shown = idx < reachedCount;
              return (
                <div
                  key={node.question}
                  ref={(el) => {
                    boxRefs.current[idx] = el;
                  }}
                  style={
                    {
                      '--x': `${node.at[0]}%`,
                      '--y': `${node.at[1]}%`,
                    } as React.CSSProperties
                  }
                  className="grid sm:absolute sm:top-(--y) sm:left-(--x) sm:w-[min(320px,46%)] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:text-center"
                >
                  <button
                    type="button"
                    data-question="true"
                    aria-expanded={shown}
                    onClick={() => toggleQnaNode(idx)}
                    className={`col-start-1 row-start-1 cursor-pointer font-display text-lg font-semibold text-[#FAF0CA] underline decoration-[#FF7700] decoration-2 underline-offset-4 transition-[opacity,translate,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-2xl ${
                      shown
                        ? 'pointer-events-none -translate-y-2 opacity-0 blur-sm'
                        : 'translate-y-0 opacity-100 blur-0'
                    }`}
                  >
                    {node.question}
                  </button>

                  <button
                    type="button"
                    tabIndex={shown ? 0 : -1}
                    onClick={() => toggleQnaNode(idx)}
                    className={`col-start-1 row-start-1 cursor-pointer text-sm leading-relaxed text-[#F4D35E] transition-[opacity,translate,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      shown
                        ? 'translate-y-0 opacity-100 blur-0'
                        : 'pointer-events-none translate-y-2 opacity-0 blur-sm'
                    }`}
                  >
                    {node.answer}
                  </button>
                </div>
              );
            })}
          </div>

          {doorsOpen && (
            <>
              <p
                key={reachedCount < QNA_NODES.length ? 'counting' : 'done'}
                className="fade-swap pointer-events-none absolute bottom-4 left-1/2 z-20 -translate-x-1/2 font-mono text-[11px] tracking-[0.04em] text-[#F4D35E]/90">
                {reachedCount < QNA_NODES.length ? (
                  <Hint
                    label={`Scroll down to reveal hidden answers, ${reachedCount} of ${QNA_NODES.length} revealed`}
                    icons={[ChevronsDown]}
                    nudge={[ChevronsDown]}
                    iconClassName="size-4"
                  >
                    {reachedCount}/{QNA_NODES.length}
                  </Hint>
                ) : (
                  <Hint
                    label="All answers revealed. Scroll down to Contact"
                    icons={[Check, ChevronsDown]}
                    nudge={[ChevronsDown]}
                    iconClassName="size-4"
                  />
                )}
              </p>
              <button
                type="button"
                onClick={handleCloseDoors}
                aria-label="Close split curtain reveal"
                title="Close curtain"
                className="fade-swap absolute top-20 right-4 z-20 inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border border-[#FF7700] bg-[#14161F] px-2 py-1.5 font-mono text-xs text-[#FAF0CA] hover:bg-[#FF7700] hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Left & Right Split Curtain Doors (Dark Editorial #0E1016 Doors) */}
        {(['left', 'right'] as const).map((side) => {
          const isLeft = side === 'left';
          return (
            <div
              key={side}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-[#0E1016] ${DOOR_TRANSITION} ${
                isLeft
                  ? '[clip-path:inset(0_calc(50%-1px)_0_0)]'
                  : '[clip-path:inset(0_0_0_calc(50%-1px))]'
              } ${
                doorsOpen
                  ? isLeft
                    ? '-translate-x-(--door)'
                    : 'translate-x-(--door)'
                  : ''
              }`}
            >
              {/* Subtle vertical center seam line when doors meet */}
              <span
                className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#FF7700]/30 transition-opacity duration-300 ${
                  doorsOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />

              <div
                className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-300 ${
                  doorsOpen ? 'opacity-0' : 'opacity-100 delay-500'
                }`}
              >
                {/* Each curtain half draws the same heading at the same spot, so both
                    reveals run in step and meet seamlessly at the seam. */}
                <p className="max-w-2xl font-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.15] text-[#FAF0CA] [text-wrap:balance]">
                  <Typed
                    text="Looking for a designer-developer for your next project or team?"
                    block
                  />
                </p>
                {/* Glows and breathes while the curtain is closed: before the first click
                    and again every time the visitor closes it. */}
                <span
                  className={`mt-5 inline-flex items-center gap-2 rounded-[6px] bg-[#F4D35E] px-5 py-2.5 font-display text-xl font-semibold text-[#002350] ${
                    doorsOpen ? '' : 'connect-pulse'
                  }`}
                >
                  Let’s connect.
                </span>
              </div>

              <div
                className={`absolute inset-y-0 ${
                  isLeft ? 'right-1/2 left-(--door)' : 'right-(--door) left-1/2'
                }`}
              >
                <span
                  className={`absolute inset-y-0 ${
                    isLeft ? 'right-0' : 'left-0'
                  } w-[3px] bg-[#FF7700] transition-opacity duration-300 ${
                    doorsOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <p
                  className={`absolute top-1/2 -translate-y-1/2 font-display text-xl font-semibold transition-opacity sm:text-3xl ${
                    isLeft ? 'right-5 text-right text-[#FAF0CA]' : 'left-5 text-left text-[#FF7700]'
                  } ${doorsOpen ? 'opacity-100 delay-500 duration-500' : 'opacity-0 duration-150'}`}
                >
                  {isLeft ? 'I won’t' : 'let you down.'}
                </p>
              </div>
            </div>
          );
        })}

        {!doorsOpen && (
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <h2
              id="contact-heading"
              className="max-w-2xl font-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.15] text-transparent select-none"
            >
              Looking for a designer-developer for your next project or team?
            </h2>
            <button
              type="button"
              onClick={handleOpenDoors}
              className="mt-5 min-h-[44px] cursor-pointer rounded-[6px] px-5 py-2.5 font-display text-xl font-semibold text-transparent focus-visible:outline-2 focus-visible:outline-[#F4D35E]"
            >
              Let’s connect.
            </button>
          </div>
        )}
        </div>
      </div>

      {/* Part B: Direct Channels + Modal Trigger */}
      <div className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-end gap-8 rounded-[12px] border border-[#FF7700] bg-[#14161F] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">05. Contact</p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#FAF0CA]">
              Start a Conversation
            </h3>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#B0B3C0]">
              Open to employment opportunities, internship/OJT collaborations, and freelance UI/UX
              or web development engagements.
            </p>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={handleOpenComposer}
                aria-expanded={composerOpen}
                aria-haspopup="dialog"
                className="flex cursor-pointer items-center gap-3 text-left text-sm text-[#FAF0CA] transition-colors hover:text-[#FF7700]"
              >
                <Mail className="size-4 shrink-0 text-[#FF7700]" aria-hidden="true" />
                <span className="break-all underline decoration-[#FF7700]/60 underline-offset-4">
                  {PROFILE.email}
                </span>
              </button>
              <a
                href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                className="flex items-center gap-3 text-sm text-[#FAF0CA] transition-colors hover:text-[#FF7700]"
              >
                <Phone className="size-4 shrink-0 text-[#FF7700]" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-mono text-xs text-[#787C8C]">VERIFIED PROFILES &amp; INQUIRY</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {[
                { label: 'LinkedIn', href: PROFILE.links.linkedin },
                { label: 'GitHub', href: PROFILE.links.github },
                { label: 'Figma', href: PROFILE.links.figma },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[6px] border border-[#FF7700] bg-[#0E1016] px-3.5 py-2 text-xs font-semibold text-[#FAF0CA] transition-colors hover:bg-[#FF7700] hover:text-white"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ))}
              <button
                type="button"
                onClick={handleOpenComposer}
                aria-expanded={composerOpen}
                aria-haspopup="dialog"
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-[6px] bg-[#F4D35E] px-4 py-2 text-xs font-semibold text-[#002350] transition-colors hover:bg-[#FF7700] hover:text-white"
              >
                <Mail className="size-3.5" aria-hidden="true" />
                <span>Email Me</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Message Composer Popup Modal */}
      {composerPresence.mounted && (
        <Portal>
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Message composer"
          onClick={() => setComposerOpen(false)}
          data-closing={composerPresence.closing || undefined}
          className="pop-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
            noValidate
            className="pop-panel max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[12px] border border-[#FF7700] bg-[#14161F] shadow-[7px_7px_0px_0px_#FF7700]"
          >
            <div className="flex h-[42px] items-center justify-between border-b border-[#FF7700] bg-[#F4D35E] px-5 text-[#002350]">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex gap-[5px]">
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                  <span className="size-[11px] rounded-full border-2 border-[#002350] bg-[#FAF0CA]" />
                </span>
                <span className="font-mono text-xs font-semibold">MESSAGE-COMPOSER.FORM</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-[11px] font-semibold text-[#002350]/80 sm:inline">
                  Simulated Prototype Form
                </span>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  aria-label="Close message composer"
                  className="inline-flex size-[28px] cursor-pointer items-center justify-center rounded-[5px] border border-[#002350] bg-[#FAF0CA] text-[#002350] hover:bg-[#FF7700] hover:border-[#FF7700] hover:text-white"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#B0B3C0]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 h-11 w-full rounded-[6px] border border-white/15 bg-[#07070A] px-3.5 text-sm text-[#FAF0CA] placeholder:text-[#787C8C] focus:border-[#FF7700] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#B0B3C0]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-2 h-11 w-full rounded-[6px] border border-white/15 bg-[#07070A] px-3.5 text-sm text-[#FAF0CA] placeholder:text-[#787C8C] focus:border-[#FF7700] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#B0B3C0]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Employment inquiry, UI/UX project, or collaboration"
                  className="mt-2 h-11 w-full rounded-[6px] border border-white/15 bg-[#07070A] px-3.5 text-sm text-[#FAF0CA] placeholder:text-[#787C8C] focus:border-[#FF7700] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#B0B3C0]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, project scope, or timeline..."
                  className="mt-2 w-full rounded-[6px] border border-white/15 bg-[#07070A] p-3.5 text-sm text-[#FAF0CA] placeholder:text-[#787C8C] focus:border-[#FF7700] focus:outline-none"
                />
              </div>

              {formError && (
                <p key={formError} role="alert" className="fade-swap mt-4 text-xs font-medium text-[#FF7700]">
                  {formError}
                </p>
              )}

              {submittedPreview && (
                <div
                  role="status"
                  className="fade-swap mt-5 rounded-[6px] border border-[#F4D35E]/50 bg-[#07070A] p-4 text-xs text-[#FAF0CA]"
                >
                  <p className="flex items-center gap-2 font-semibold text-[#F4D35E]">
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                    <span>Prototype Submission Simulated</span>
                  </p>
                  <p className="mt-1.5 leading-relaxed text-[#B0B3C0]">
                    Captured inquiry from{' '}
                    <strong className="text-[#FAF0CA]">{submittedPreview.name}</strong> (
                    {submittedPreview.email}) regarding “{submittedPreview.subject}”. No live email
                    was dispatched during this SDLC Phase 5 prototype demonstration—for real
                    correspondence, please email{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-[#FF7700] underline underline-offset-2"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-[#787C8C]">
                  Prototype note: simulates form feedback locally without a backend.
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[6px] bg-[#F4D35E] px-6 py-2.5 text-sm font-semibold text-[#002350] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FF7700] hover:text-white focus-visible:outline-2 focus-visible:outline-[#F4D35E]"
                >
                  <Send className="size-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </div>
          </form>
        </div>
        </Portal>
      )}
    </section>
  );
};
