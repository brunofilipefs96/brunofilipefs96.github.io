/* Transitions between the two editions of the site.
   Going to the future, the parchment breaks into glowing pixels; going back to
   the past, ink spreads across the screen and turns it to parchment. Each page
   plays the matching "arrival" half after the navigation. */

export type EditionDirection = 'future' | 'past';

const KEY = 'edition-switch';
const MAX_AGE_MS = 10_000;
const FROST = '#f4f7fb';
const INK_FILTER_ID = 'edition-ink-filter';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function overlay(): HTMLDivElement {
  const el = document.createElement('div');
  el.setAttribute('aria-hidden', 'true');
  Object.assign(el.style, {
    position: 'fixed',
    inset: '0',
    zIndex: '9999',
    pointerEvents: 'none',
    overflow: 'hidden',
  });
  document.body.appendChild(el);
  return el;
}

function ensureInkFilter(): void {
  if (document.getElementById(INK_FILTER_ID)) return;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `<filter id="${INK_FILTER_ID}" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="7"/>
    <feDisplacementMap in="SourceGraphic" scale="70"/>
  </filter>`;
  document.body.appendChild(svg);
}

const PARCHMENT_FILL = `radial-gradient(ellipse at 50% 40%, #f4e7c5 0%, #ecdbb0 55%, #d6b980 100%)`;

/* ---------- pixels (future) ---------- */

interface Cell {
  el: HTMLSpanElement;
  dist: number;
}

function pixelGrid(host: HTMLElement, originX: number, originY: number, size = 72): Cell[] {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const cols = Math.ceil(w / size);
  const rows = Math.ceil(h / size);
  Object.assign(host.style, {
    display: 'grid',
    gridTemplateColumns: `repeat(${cols}, 1fr)`,
    gridTemplateRows: `repeat(${rows}, ${size}px)`,
  });
  const maxDist = Math.hypot(Math.max(originX, w - originX), Math.max(originY, h - originY));
  const cells: Cell[] = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const el = document.createElement('span');
      el.style.background = FROST;
      el.style.margin = '-0.5px';
      host.appendChild(el);
      const cx = c * size + size / 2;
      const cy = r * size + size / 2;
      cells.push({ el, dist: Math.hypot(cx - originX, cy - originY) / maxDist });
    }
  }
  return cells;
}

function scanBeam(host: HTMLElement, duration: number, delay = 0): void {
  const beam = document.createElement('span');
  Object.assign(beam.style, {
    position: 'absolute',
    left: '0',
    right: '0',
    top: '0',
    height: '2px',
    background: 'linear-gradient(90deg, transparent, #00c2ff, #7b5cff, #ff5cd6, transparent)',
    boxShadow: '0 0 18px #00c2ff, 0 0 40px #7b5cff',
    gridArea: '1 / 1',
  });
  host.appendChild(beam);
  beam.animate(
    [
      { transform: 'translateY(0)', opacity: 0 },
      { opacity: 1, offset: 0.15 },
      { transform: `translateY(${window.innerHeight}px)`, opacity: 0.2 },
    ],
    { duration, delay, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'both' },
  );
}

function exitToFuture(x: number, y: number): number {
  const host = overlay();
  const cells = pixelGrid(host, x, y);
  const spread = 520;
  const glow = ['#00c2ff', '#7b5cff', '#ff5cd6'];
  for (const { el, dist } of cells) {
    const delay = dist * spread + Math.random() * 120;
    const flash = glow[Math.floor(Math.random() * glow.length)];
    el.animate(
      [
        { opacity: 0, transform: 'scale(0.2)', background: flash },
        { opacity: 1, transform: 'scale(1.06)', background: flash, offset: 0.55 },
        { opacity: 1, transform: 'scale(1)', background: FROST },
      ],
      { duration: 300, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' },
    );
  }
  scanBeam(host, 520, 200);
  return spread + 120 + 300 + 40;
}

function arriveFromPast(): void {
  const host = overlay();
  const cells = pixelGrid(host, window.innerWidth / 2, window.innerHeight / 2);
  for (const { el, dist } of cells) {
    el.animate(
      [
        { opacity: 1, transform: 'scale(1)' },
        { opacity: 0, transform: 'scale(0.3)' },
      ],
      { duration: 280, delay: 60 + dist * 420 + Math.random() * 110, easing: 'ease-in', fill: 'both' },
    );
  }
  scanBeam(host, 650);
  window.setTimeout(() => host.remove(), 1000);
}

/* ---------- ink (past) ---------- */

function inkLayer(host: HTMLElement): HTMLDivElement {
  ensureInkFilter();
  const wrap = document.createElement('div');
  Object.assign(wrap.style, { position: 'absolute', inset: '-60px', filter: `url(#${INK_FILTER_ID})` });
  const paper = document.createElement('div');
  Object.assign(paper.style, {
    position: 'absolute',
    inset: '0',
    background: PARCHMENT_FILL,
    display: 'grid',
    placeItems: 'center',
  });
  const fleuron = document.createElement('span');
  fleuron.textContent = '❦';
  Object.assign(fleuron.style, {
    fontSize: '64px',
    color: '#8e2a1c',
    fontFamily: 'Georgia, serif',
    opacity: '0',
  });
  paper.appendChild(fleuron);
  wrap.appendChild(paper);
  host.appendChild(wrap);
  return paper;
}

function exitToPast(x: number, y: number): number {
  const host = overlay();
  const paper = inkLayer(host);
  const cx = x + 60;
  const cy = y + 60;
  const duration = 760;
  paper.animate(
    [{ clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(150% at ${cx}px ${cy}px)` }],
    { duration, easing: 'cubic-bezier(.55,0,.25,1)', fill: 'both' },
  );
  paper.firstElementChild?.animate(
    [
      { opacity: 0, transform: 'scale(.7)' },
      { opacity: 1, transform: 'scale(1)' },
    ],
    { duration: 300, delay: duration - 260, fill: 'both' },
  );
  return duration + 120;
}

function arriveFromFuture(): void {
  const host = overlay();
  const paper = inkLayer(host);
  const fleuron = paper.firstElementChild as HTMLElement | null;
  if (fleuron) fleuron.style.opacity = '1';
  const w = window.innerWidth + 120;
  const h = window.innerHeight + 120;
  const r = Math.hypot(w, h) / 2;
  const hole = (radius: number) =>
    `radial-gradient(circle at 50% 50%, transparent ${radius}px, #000 ${radius + 40}px)`;
  const frames = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const mask = hole(r * t * t * 1.05);
    return { WebkitMaskImage: mask, maskImage: mask } as Keyframe;
  });
  paper.animate(frames, { duration: 820, delay: 120, easing: 'cubic-bezier(.3,0,.3,1)', fill: 'both' });
  fleuron?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'both' });
  window.setTimeout(() => host.remove(), 1100);
}

/* ---------- public API ---------- */

export function switchEdition(href: string, direction: EditionDirection, x: number, y: number): void {
  if (reduceMotion()) {
    window.location.href = href;
    return;
  }
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ dir: direction, at: Date.now() }));
  } catch {
    /* storage unavailable: the arrival half is simply skipped */
  }
  const wait = direction === 'future' ? exitToFuture(x, y) : exitToPast(x, y);
  window.setTimeout(() => {
    window.location.href = href;
  }, wait);
}

/** Plays the arrival half of a transition if this page was reached through one. */
export function playEditionArrival(expected: EditionDirection): void {
  const root = document.documentElement;
  let pending: { dir?: string; at?: number } | null = null;
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    pending = raw ? JSON.parse(raw) : null;
  } catch {
    pending = null;
  }

  const fresh = pending && pending.dir === expected && Date.now() - (pending.at ?? 0) < MAX_AGE_MS;
  if (fresh && !reduceMotion()) {
    if (expected === 'future') arriveFromPast();
    else arriveFromFuture();
  }
  root.classList.remove('edition-arriving');
}
