// Small helpers. Everything here is a pure function of its input, so a frame never depends on the one before it.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const span = (t, a, b) => clamp((t - a) / (b - a));
export const smooth = (t) => t * t * (3 - 2 * t);
export const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const inOutQuint = (t) => (t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2);
export const out = (t) => 1 - (1 - t) ** 4;
/** 0 to 1 over `up` seconds from a, and back to 0 over `down` seconds before b. */
export const during = (t, a, b, up = 0.2, down = 0.15) => Math.min(span(t, a, a + up), 1 - span(t, b - down, b));

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = Math.imul(a ^ (a >>> 15), 1 | a);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** A curve through [x, y] points that never overshoots (Fritsch-Carlson), so the camera has no stops and no wobble. */
export function curve(points) {
  const n = points.length, x = points.map((p) => p[0]), y = points.map((p) => p[1]);
  const d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (x[i + 1] - x[i]));
  m[0] = 0; m[n - 1] = 0;
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else {
      const h0 = x[i] - x[i - 1], h1 = x[i + 1] - x[i], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
      m[i] = (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]);
    }
  }
  return (at) => {
    if (at <= x[0]) return y[0];
    if (at >= x[n - 1]) return y[n - 1];
    let i = 0;
    while (at > x[i + 1]) i++;
    const h = x[i + 1] - x[i], t = (at - x[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

/** Reads the design tokens the film uses, in one theme. */
export function palette(theme) {
  const box = document.createElement('div');
  box.className = 'probe';
  box.style.colorScheme = theme;
  document.body.append(box);
  const read = (name) => { box.style.color = `var(--${name})`; return getComputedStyle(box).color; };
  const names = ['paper', 'ink', 'ink-soft', 'ink-muted', 'panel', 'hairline'];
  const p = Object.fromEntries(names.map((n) => [n.replace(/-(.)/g, (_, c) => c.toUpperCase()), read(`color-${n}`)]));
  p.okBg = read('status-ok-bg'); p.badBg = read('status-bad-bg');
  p.ok = read('status-ok-text'); p.bad = read('status-bad-text');
  p.claude = read('agent-claude'); p.codex = read('agent-codex');
  p.heat = [0, 1, 2, 3, 4].map((n) => read(`heat-${n}`));
  p.lanes = ['main', 1, 2, 3, 4, 5, 6, 7].map((n) => read(`lane-${n}`));
  p.lanesOnInk = ['main', 1, 2, 3, 4, 5, 6, 7].map((n) => read(`lane-${n}-on-ink`));
  box.remove();
  return p;
}

export const SANS = 'Arimo', MONO = '"Roboto Mono"';
export function text(g, words, x, y, { size, font = SANS, bold = false, color, track = 0, align = 'left' }) {
  g.font = `${bold ? 700 : 400} ${size}px ${font}`;
  g.letterSpacing = `${track}px`;
  g.textAlign = align;
  g.textBaseline = 'alphabetic';
  if (color) g.fillStyle = color;
  g.fillText(words, x, y);
}
export function measure(g, words, { size, font = SANS, bold = false, track = 0 }) {
  g.font = `${bold ? 700 : 400} ${size}px ${font}`;
  g.letterSpacing = `${track}px`;
  return g.measureText(words).width;
}
export function wrap(g, words, width, style) {
  const lines = [];
  let line = '';
  for (const word of words.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(g, next, style) > width) { lines.push(line); line = word; } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}
