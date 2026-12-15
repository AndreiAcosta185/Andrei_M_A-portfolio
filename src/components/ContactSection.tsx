import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Phone, Send, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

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

export const ContactSection: React.FC = () => {
  // Preserved Split-Curtain Door Reveal state & SVG node progression
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [reachedCount, setReachedCount] = useState(0);
  const prevReachedRef = useRef(0);
  const [coords, setCoords] = useState<{
    tops: { x: number; y: number }[];
    bottoms: { x: number; y: number }[];
  }>({ tops: [], bottoms: [] });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const boxRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Prototype Contact Form state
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
        setDoorsOpen(true);
      }
    };
    document.addEventListener('click', onHashOrAnchor);
    if (window.location.hash === '#contact') setDoorsOpen(true);
    return () => document.removeEventListener('click', onHashOrAnchor);
  }, []);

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
    setDoorsOpen(true);
    setReachedCount(1);
  };

  const handleCloseDoors = () => {
    setDoorsOpen(false);
    setTimeout(() => setReachedCount(0), 800);
  };

  const toggleQnaNode = (idx: number) => {
    setReachedCount((prev) => (idx < prev ? idx : idx + 1));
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
      className="relative z-10 overflow-hidden bg-[#09090B]"
    >
      {/* Part A: Preserved Split-Curtain Door Reveal + Sequential SVG Q&A */}
      <div className="relative h-[440px] overflow-hidden border-b border-white/[0.08] bg-[#09090B] [--door:30%] sm:h-[480px] sm:[--door:32%]">
        {/* Revealed Interior Stage */}
        <div
          inert={!doorsOpen}
          className="absolute inset-0 flex items-center justify-center px-[18%] py-10"
        >
          <div
            ref={stageRef}
            className={`relative grid w-full max-w-[720px] grid-cols-1 gap-y-6 transition-[opacity,scale] duration-500 ease-out motion-reduce:transition-none sm:block sm:h-full sm:w-full ${
              doorsOpen ? 'scale-100 opacity-100 delay-300' : 'scale-95 opacity-0'
            }`}
          >
            {/* Sequential SVG Cubic-Bezier Connectors */}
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
                    className={`col-start-1 row-start-1 cursor-pointer font-display text-lg font-semibold text-[#F4F1EA] underline decoration-[#FF7700]/60 underline-offset-4 transition-[opacity,translate,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:decoration-[#FF7700] sm:text-2xl ${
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
            <button
              type="button"
              onClick={handleCloseDoors}
              aria-label="Close split curtain reveal"
              className="absolute top-4 right-4 z-20 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-[#181920] px-3 py-1.5 font-mono text-xs text-[#A1A1AA] hover:border-[#FF7700] hover:text-[#F4F1EA]"
            >
              <X className="size-3.5" aria-hidden="true" />
              <span>Close Curtain</span>
            </button>
          )}
        </div>

        {/* Left & Right Split Curtain Doors */}
        {(['left', 'right'] as const).map((side) => {
          const isLeft = side === 'left';
          return (
            <div
              key={side}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 bg-[#111216] ${DOOR_TRANSITION} ${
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
              <div
                className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-300 ${
                  doorsOpen ? 'opacity-0' : 'opacity-100 delay-500'
                }`}
              >
                <p className="max-w-2xl font-display text-[clamp(1.75rem,3.6vw,3rem)] font-semibold leading-[1.15] text-[#F4F1EA] [text-wrap:balance]">
                  Looking for a designer-developer for your next project or team?
                </p>
                <p className="mt-4 font-display text-2xl font-semibold text-[#FF7700]">
                  Let’s connect.
                </p>
              </div>

              {/* Vertical Split Edge Accent & Side Statement */}
              <div
                className={`absolute inset-y-0 ${
                  isLeft ? 'right-1/2 left-(--door)' : 'right-(--door) left-1/2'
                }`}
              >
                <span
                  className={`absolute inset-y-0 ${
                    isLeft ? 'right-0' : 'left-0'
                  } w-[2px] bg-[#FF7700] transition-opacity duration-300 ${
                    doorsOpen ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <p
                  className={`absolute top-1/2 -translate-y-1/2 font-display text-xl font-semibold text-[#F4F1EA] transition-opacity sm:text-3xl ${
                    isLeft ? 'right-5 text-right' : 'left-5 text-left text-[#FF7700]'
                  } ${doorsOpen ? 'opacity-100 delay-500 duration-500' : 'opacity-0 duration-150'}`}
                >
                  {isLeft ? 'Thoughtful Design.' : 'Solid Delivery.'}
                </p>
              </div>
            </div>
          );
        })}

        {/* Accessible Trigger Overlay on Closed Doors */}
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
              className="mt-4 min-h-[44px] cursor-pointer rounded-md px-4 py-2 font-display text-2xl font-semibold text-transparent focus-visible:outline-2 focus-visible:outline-[#FF7700]"
            >
              Let’s connect.
            </button>
          </div>
        )}
      </div>

      {/* Part B: Interactive Prototype Contact Form & Direct Channels */}
      <div className="mx-auto max-w-[1200px] px-5 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Direct Channels Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs tracking-[0.08em] text-[#FF7700]">07. Contact</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4F1EA]">
                Start a Conversation
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#A1A1AA]">
                Open to employment opportunities, internship/OJT collaborations, and freelance
                UI/UX or web development engagements.
              </p>

              <div className="mt-8 space-y-4 border-t border-white/[0.08] pt-6">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm text-[#F4F1EA] transition-colors hover:text-[#FF7700]"
                >
                  <Mail className="size-4 shrink-0 text-[#FF7700]" aria-hidden="true" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-3 text-sm text-[#F4F1EA] transition-colors hover:text-[#FF7700]"
                >
                  <Phone className="size-4 shrink-0 text-[#FF7700]" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-xs text-[#71717A]">VERIFIED PROFILES</p>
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
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-[#111216] px-3.5 py-2 text-xs font-medium text-[#F4F1EA] transition-colors hover:border-[#FF7700] hover:text-[#FF7700]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Prototype Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-white/10 bg-[#111216] p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <h4 className="font-display text-xl font-semibold text-[#F4F1EA]">
                  Send a Message
                </h4>
                <span className="font-mono text-[11px] text-[#F4D35E]">
                  Simulated Prototype Form
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#A1A1AA]"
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
                    className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#181920] px-3.5 text-sm text-[#F4F1EA] placeholder:text-[#71717A] focus:border-[#FF7700] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#A1A1AA]"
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
                    className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#181920] px-3.5 text-sm text-[#F4F1EA] placeholder:text-[#71717A] focus:border-[#FF7700] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#A1A1AA]"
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
                  className="mt-2 h-11 w-full rounded-md border border-white/15 bg-[#181920] px-3.5 text-sm text-[#F4F1EA] placeholder:text-[#71717A] focus:border-[#FF7700] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#A1A1AA]"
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
                  className="mt-2 w-full rounded-md border border-white/15 bg-[#181920] p-3.5 text-sm text-[#F4F1EA] placeholder:text-[#71717A] focus:border-[#FF7700] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="mt-4 text-xs font-medium text-[#FF7700]">
                  {formError}
                </p>
              )}

              {submittedPreview && (
                <div
                  role="status"
                  className="mt-5 rounded-lg border border-[#F4D35E]/40 bg-[#181920] p-4 text-xs text-[#F4F1EA]"
                >
                  <p className="flex items-center gap-2 font-semibold text-[#F4D35E]">
                    <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                    <span>Prototype Submission Simulated</span>
                  </p>
                  <p className="mt-1.5 leading-relaxed text-[#A1A1AA]">
                    Captured inquiry from <strong className="text-[#F4F1EA]">{submittedPreview.name}</strong> (
                    {submittedPreview.email}) regarding “{submittedPreview.subject}”. No live
                    email was dispatched during this SDLC Phase 5 prototype demonstration—for real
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
                <p className="font-mono text-[11px] text-[#71717A]">
                  Prototype note: simulates form feedback locally without a backend.
                </p>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#FF7700] px-6 py-3 text-sm font-semibold text-[#09090B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F4D35E] focus-visible:outline-2 focus-visible:outline-[#F4D35E]"
                >
                  <Send className="size-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
