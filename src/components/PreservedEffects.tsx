import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';

/* ==========================================================================
   1. PRESERVED 4PX PIXEL-GRID CURSOR BURST & TRAIL
   Matches behavior from https://andreiportfolio-opal.vercel.app/
   ========================================================================== */
const GRID_STEP = 4;
const BURST_COUNT = 28;
const MOVE_STEP_THRESHOLD = 22;
const MAX_PARTICLES = 400;
const GRAVITY = 0.09;
const PALETTE = ['#ff7700', '#f4d35e', '#f4f1ea', '#ffffff'];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

const snapToGrid = (v: number) => Math.round(v / GRID_STEP) * GRID_STEP;
const pickColor = () => PALETTE[Math.floor(Math.random() * PALETTE.length)];

export const PixelCursorCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let particles: Particle[] = [];
    let rafId = 0;
    let lastMouse: { x: number; y: number } | null = null;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.life > 0);
      for (const p of particles) {
        p.vy += GRAVITY;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        if (!(p.life < p.maxLife / 3 && p.life % 4 < 2)) {
          ctx.fillStyle = p.color;
          ctx.fillRect(snapToGrid(p.x), snapToGrid(p.y), p.size, p.size);
        }
      }
      rafId = particles.length ? requestAnimationFrame(tick) : 0;
    };

    const pushParticles = (incoming: Particle[]) => {
      particles = [...particles, ...incoming].slice(-MAX_PARTICLES);
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion.matches || e.button > 0) return;
      const burst: Particle[] = [];
      for (let i = 0; i < BURST_COUNT; i++) {
        const angle = (i / BURST_COUNT) * Math.PI * 2 + Math.random() * 0.3;
        const speed = 2.2 + Math.random() * 2.6;
        const maxLife = 40 + Math.floor(Math.random() * 25);
        burst.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1,
          life: maxLife,
          maxLife,
          color: pickColor(),
          size: Math.random() < 0.3 ? GRID_STEP * 2 : GRID_STEP,
        });
      }
      pushParticles(burst);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion.matches || e.pointerType !== 'mouse') return;
      if (lastMouse && Math.hypot(e.clientX - lastMouse.x, e.clientY - lastMouse.y) < MOVE_STEP_THRESHOLD) {
        return;
      }
      lastMouse = { x: e.clientX, y: e.clientY };
      const life = 18 + Math.floor(Math.random() * 10);
      pushParticles([
        {
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.8,
          vy: Math.random() * 0.4,
          life,
          maxLife: life,
          color: pickColor(),
          size: GRID_STEP,
        },
      ]);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
};

/* ==========================================================================
   2. PRESERVED SCROLL-TRIGGERED SHOOTING STAR TRAILS (shoot-up)
   ========================================================================== */
interface StarTrail {
  id: number;
  x: number;
  scale: number;
  duration: number;
}

const SCROLL_DELTA_THRESHOLD = 200;
const MAX_STARS = 6;
let starStore: StarTrail[] = [];
const starListeners = new Set<() => void>();
const notifyStars = () => starListeners.forEach((cb) => cb());
const subscribeStars = (cb: () => void) => {
  starListeners.add(cb);
  return () => starListeners.delete(cb);
};
const getStarSnapshot = () => starStore;

function spawnStar(star: StarTrail) {
  starStore = [...starStore.slice(-(MAX_STARS - 1)), star];
  notifyStars();
  setTimeout(() => {
    starStore = starStore.filter((item) => item.id !== star.id);
    notifyStars();
  }, star.duration + 100);
}

const STAR_PATH =
  'M0 -1 C0.12 -0.12 0.12 -0.12 1 0 C0.12 0.12 0.12 0.12 0 1 C-0.12 0.12 -0.12 0.12 -1 0 C-0.12 -0.12 -0.12 -0.12 0 -1 Z';

const ShootingStarGraphic: React.FC<{ idSuffix: number }> = ({ idSuffix }) => {
  const gradId = `star-trail-${idSuffix}`;
  return (
    <svg aria-hidden="true" width="70" height="230" viewBox="0 0 70 230" overflow="visible">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f1ea" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff7700" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x="23" y="44" width="1.5" height="180" fill={`url(#${gradId})`} />
      <rect x="40" y="56" width="1" height="120" fill={`url(#${gradId})`} />
      <path d={STAR_PATH} transform="translate(24 24) scale(18)" fill="#f4d35e" fillOpacity="0.9" />
      <path d={STAR_PATH} transform="translate(41 42) scale(12)" fill="#ff7700" fillOpacity="0.85" />
    </svg>
  );
};

export const ScrollShootingStars: React.FC = () => {
  const idCounter = useRef(0);
  const stars = useSyncExternalStore(subscribeStars, getStarSnapshot, getStarSnapshot);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lastScrollY = window.scrollY;
    let accum = 0;
    let leftSide = Math.random() < 0.5;

    const onScroll = () => {
      const currentY = window.scrollY;
      accum += Math.abs(currentY - lastScrollY);
      lastScrollY = currentY;
      if (accum < SCROLL_DELTA_THRESHOLD) return;
      accum = 0;
      leftSide = !leftSide;
      const x = leftSide ? 3 + Math.random() * 42 : 55 + Math.random() * 42;
      spawnStar({
        id: idCounter.current++,
        x,
        scale: 0.5 + Math.random() * 0.45,
        duration: 1400 + Math.random() * 700,
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-45">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute top-full animate-[shoot-up_var(--dur)_cubic-bezier(0.2,0.7,0.3,1)_both]"
          style={
            {
              left: `${star.x}%`,
              '--dur': `${star.duration}ms`,
              scale: star.scale,
            } as React.CSSProperties
          }
        >
          <ShootingStarGraphic idSuffix={star.id} />
        </div>
      ))}
    </div>
  );
};

/* ==========================================================================
   3. PRESERVED DRAGGABLE DESKTOP WINDOW HOOK (About Section)
   Clamped pointer-capture drag + arrow-key nudge + 300ms spring reset
   ========================================================================== */
const RESET_DURATION_MS = 300;
const DRAG_THRESHOLD_PX = 3;
const DRAG_SCALE = 1.02;
const KEY_STEP = 20;
const KEY_STEP_SHIFT = 60;
const DESKTOP_POINTER_QUERY = '(min-width: 1024px) and (pointer: fine)';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

export function useDesktopPointerEnabled() {
  const [enabled, setEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_POINTER_QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_POINTER_QUERY);
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return enabled;
}

interface DraggableOptions {
  enabled: boolean;
  label: string;
  boundsRef: React.RefObject<HTMLElement | null>;
  onActivate?: () => void;
  onMovedChange?: (moved: boolean) => void;
  resetToken?: number;
}

export function useDraggableWindow({
  enabled,
  label,
  boundsRef,
  onActivate,
  onMovedChange,
  resetToken = 0,
}: DraggableOptions) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const dragSession = useRef<{
    id: number;
    startX: number;
    startY: number;
    origin: { x: number; y: number };
    range: { minX: number; maxX: number; minY: number; maxY: number };
    moved: boolean;
  } | null>(null);
  const resetTimer = useRef<number | undefined>(undefined);
  const callbacks = useRef({ onActivate, onMovedChange });
  callbacks.current = { onActivate, onMovedChange };

  const computeBounds = (scalePadding = 0) => {
    const card = cardRef.current;
    const bounds = boundsRef.current;
    if (!card || !bounds) return null;
    const cRect = card.getBoundingClientRect();
    const bRect = bounds.getBoundingClientRect();
    const padX = cRect.width * scalePadding;
    const padY = cRect.height * scalePadding;
    return {
      minX: Math.min(0, bRect.left - cRect.left + padX),
      maxX: Math.max(0, bRect.right - cRect.right - padX),
      minY: Math.min(0, bRect.top - cRect.top + padY),
      maxY: Math.max(0, bRect.bottom - cRect.bottom - padY),
    };
  };

  const resetPosition = useCallback((animate: boolean) => {
    dragSession.current = null;
    setIsDragging(false);
    window.clearTimeout(resetTimer.current);
    if (animate && !prefersReducedMotion()) {
      setIsResetting(true);
      resetTimer.current = window.setTimeout(() => setIsResetting(false), RESET_DURATION_MS);
    } else {
      setIsResetting(false);
    }
    setOffset({ x: 0, y: 0 });
  }, []);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);
  useEffect(() => {
    if (!enabled) resetPosition(false);
  }, [enabled, resetPosition]);
  useEffect(() => {
    if (resetToken > 0) resetPosition(true);
  }, [resetToken, resetPosition]);

  const isMoved = offset.x !== 0 || offset.y !== 0;
  useEffect(() => {
    callbacks.current.onMovedChange?.(isMoved);
  }, [isMoved]);

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (!enabled || e.button !== 0) return;
    callbacks.current.onActivate?.();
    const range = computeBounds((DRAG_SCALE - 1) / 2);
    if (!range) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragSession.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origin: offset,
      range,
      moved: false,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const s = dragSession.current;
    if (!s || e.pointerId !== s.id) return;
    const dx = e.clientX - s.startX;
    const dy = e.clientY - s.startY;
    if (!s.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      s.moved = true;
      setIsDragging(true);
    }
    setOffset({
      x: s.origin.x + clamp(dx, s.range.minX, s.range.maxX),
      y: s.origin.y + clamp(dy, s.range.minY, s.range.maxY),
    });
  };

  const endDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!dragSession.current || e.pointerId !== dragSession.current.id) return;
    dragSession.current = null;
    setIsDragging(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!enabled) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      resetPosition(true);
      return;
    }
    const step = e.shiftKey ? KEY_STEP_SHIFT : KEY_STEP;
    const deltaMap: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    };
    const delta = deltaMap[e.key];
    if (!delta) return;
    e.preventDefault();
    callbacks.current.onActivate?.();
    const range = computeBounds();
    if (!range) return;
    setOffset((prev) => ({
      x: prev.x + clamp(delta[0], range.minX, range.maxX),
      y: prev.y + clamp(delta[1], range.minY, range.maxY),
    }));
  };

  return {
    cardRef,
    isDragging,
    isMoved,
    handleProps: enabled
      ? {
          role: 'button' as const,
          tabIndex: 0,
          'aria-label': `Move ${label} panel. Use arrow keys to nudge, Escape or double-click to reset.`,
          onPointerDown,
          onPointerMove,
          onPointerUp: endDrag,
          onPointerCancel: endDrag,
          onLostPointerCapture: endDrag,
          onKeyDown,
          onDoubleClick: () => resetPosition(true),
          style: {
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: isDragging ? 'none' : undefined,
            userSelect: isDragging ? 'none' : undefined,
          } as React.CSSProperties,
        }
      : {},
    style: enabled
      ? ({
          transform: `translate(${offset.x}px, ${offset.y}px) rotate(var(--card-rotate, 0deg))${
            isDragging ? ` scale(${DRAG_SCALE})` : ''
          }`,
          transition: isResetting ? `transform ${RESET_DURATION_MS}ms ease-out` : isDragging ? 'none' : undefined,
        } as React.CSSProperties)
      : undefined,
  };
}
