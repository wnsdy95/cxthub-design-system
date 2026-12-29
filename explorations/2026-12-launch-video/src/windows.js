// Scenes 1 to 5: one agent window, copied again and again while the camera moves back.
import { FIRST, PEOPLE, POOL } from './story.js';
import { clamp, curve, lerp, out, smooth, span, text, wrap, measure, MONO, SANS, rng } from './util.js';

// The window, in world units. At the start of the film one window is as wide as the frame.
export const WIN = { w: 1000, h: 900, gap: 40, head: 46, input: 58, pad: 30, line: 25, size: 15.5 };
const PITCH_X = WIN.w + WIN.gap, PITCH_Y = WIN.h + WIN.gap;
// One person: four by four windows, a name above them, and more air than between windows.
const GROUP = { w: 4 * PITCH_X - WIN.gap, h: 4 * PITCH_Y - WIN.gap, x: 4 * PITCH_X + 260, y: 4 * PITCH_Y + 560 };

// Every step copies all there is, to the right or down. `over` is how long the copy takes to arrive.
const STEPS = [
  { at: 7.75, over: 0.9, axis: 'cx', from: 1 }, { at: 10.9, over: 0.8, axis: 'cy', from: 1 },
  { at: 12.55, over: 0.75, axis: 'cx', from: 2 }, { at: 13.9, over: 0.75, axis: 'cy', from: 2 },
  { at: 18.7, over: 0.85, axis: 'px', from: 1 }, { at: 20.1, over: 0.8, axis: 'py', from: 1 },
];
// After four people the others appear around them, ring by ring. The camera then only moves back: a picture this fine
// that also rushed sideways would flash.
const RINGS = { px: [0, 21.1, 22.3, 23.3], py: [0, 21.7, 22.8, 23.6], over: 0.6 };
const ring = (i) => (i >= 0 && i <= 1 ? 0 : i >= -1 && i <= 2 ? 1 : i >= -3 && i <= 4 ? 2 : 3);
const TAG_AT = [17.5, 18.75, 20.1, 20.1];
export const STOP = 28.9; // everything stands still from here
const HALT_FROM = 27.7;

// ---------------------------------------------------------------- what is written in the windows
const TINT = { u: 'panel', '+': 'okBg', '-': 'badBg' };
function compose(g, talks) {
  const width = WIN.w - 2 * WIN.pad, style = { size: WIN.size, font: MONO }, rows = [];
  for (const talk of talks) for (const [kind, a, b] of talk) {
    const gap = () => rows.push({ kind: 'gap', cost: 0.05 });
    if (kind === 'u') {
      gap();
      const lines = wrap(g, a, width - 80, style);
      lines.forEach((words, i) => rows.push({ kind, words, first: i === 0, cost: i ? 0.05 : 0.15, type: i ? undefined : a }));
      gap();
    } else if (kind === 'a') {
      gap();
      wrap(g, a, width - 40, style).forEach((words) => rows.push({ kind, words, cost: words.length / 230 }));
      gap();
    } else if (kind === 't') rows.push({ kind, tool: a, words: b, cost: 0.22 });
    else if (kind === 'c') { gap(); rows.push({ kind, sha: a, words: b, cost: 0.35 }); gap(); }
    else rows.push({ kind, words: a, cost: 0.12 });
  }
  return rows;
}

/** One line of a window, its baseline box starting at y. */
function drawRow(g, row, y, p, shown = 1) {
  if (row.kind === 'gap') return;
  const { pad, line, size, w } = WIN, base = y + line * 0.7, tint = TINT[row.kind];
  if (tint) { g.fillStyle = p[tint]; g.fillRect(row.kind === 'u' ? 0 : pad, y, row.kind === 'u' ? w : w - 2 * pad, line + 0.5); }
  const cut = (s) => (shown >= 1 ? s : s.slice(0, Math.ceil(s.length * shown)));
  const mono = { size, font: MONO };
  if (row.kind === 'u') {
    if (row.first) {
      g.fillStyle = p.ink; g.fillRect(pad, y + 3, 44, line - 6);
      text(g, 'you', pad + 8, base, { ...mono, size: size - 1, bold: true, color: p.paper });
    }
    text(g, cut(row.words), pad + 60, base, { ...mono, color: p.ink });
  } else if (row.kind === 'a') text(g, cut(row.words), pad, base, { ...mono, color: p.ink });
  else if (row.kind === 't') {
    text(g, row.tool, pad, base, { ...mono, bold: true, color: p.ink });
    text(g, row.words, pad + measure(g, row.tool, { ...mono, bold: true }) + 12, base, { ...mono, color: p.inkSoft });
  } else if (row.kind === 'o') text(g, row.words, pad + 24, base, { ...mono, color: p.inkMuted });
  else if (row.kind === 'c') {
    g.fillStyle = p.inkSoft; g.fillRect(pad, y + line / 2 - 1, w - 2 * pad, 2);
    const words = `commit ${row.sha}  ${row.words}`, wide = measure(g, words, { ...mono, bold: true });
    g.fillStyle = p.paper; g.fillRect(pad + 24, y, wide + 24, line);
    text(g, words, pad + 36, base, { ...mono, bold: true, color: p.ink });
  } else {
    text(g, row.kind === '+' ? '+' : '\u2212', pad + 8, base, { ...mono, color: p.ink });
    text(g, row.words, pad + 30, base, { ...mono, color: p.ink });
  }
}

/** From far away a line is a bar: letters this small would only be gray. */
function drawBar(g, row, y, p) {
  if (row.kind === 'gap') return;
  const { pad, line, w } = WIN, chars = (row.words?.length ?? 0) + (row.tool?.length ?? 0);
  if (row.kind === 'u') { g.fillStyle = p.ink; g.fillRect(0, y - 6, w * 0.8, line + 12); return; }
  if (row.kind === 'c') { g.fillStyle = p.ink; g.fillRect(0, y - 4, w, line + 8); return; }
  g.fillStyle = row.kind === 'a' ? p.inkSoft : row.kind === '+' || row.kind === '-' ? p[TINT[row.kind]] : p.inkMuted;
  g.fillRect(pad, y + 3, Math.min(w - 2 * pad, chars * 9.3 + 30), line - 8);
}

export function makeWindows(size, palettes) {
  const p = palettes.dark, light = palettes.light;
  const probe = new OffscreenCanvas(8, 8).getContext('2d');
  // Eight conversations. The first window and its first copy show the same one.
  const scripts = Array.from({ length: 8 }, (_, k) => {
    const order = POOL.map((_, i) => POOL[(i * 3 + k * 5) % POOL.length]);
    return compose(probe, k === 0 ? [FIRST, ...order] : order);
  });
  const rowsHigh = Math.min(...scripts.map((s) => s.length));
  scripts.forEach((s) => { s.length = rowsHigh; });
  const period = rowsHigh * WIN.line;

  // Strips of the same lines at smaller scales, so that a small window is not hundreds of glyphs.
  const strip = (rows, scale, draw) => {
    const c = new OffscreenCanvas(Math.round(WIN.w * scale), Math.round(rows.length * WIN.line * scale));
    const g = c.getContext('2d', { willReadFrequently: true });
    g.scale(c.width / WIN.w, c.height / (rows.length * WIN.line));
    g.fillStyle = p.paper; g.fillRect(0, 0, WIN.w, rows.length * WIN.line);
    rows.forEach((row, i) => draw(g, row, i * WIN.line, p));
    return c;
  };
  const scales = [0.44, 0.2, 0.09];
  const strips = scripts.map((rows) => scales.map((s) => strip(rows, s, drawRow)));
  // From far away only the rhythm is left: long answers, quiet stretches of tool calls, and the prompts between them.
  const far = Array.from({ length: 12 }, (_, k) => {
    const r = rng(k + 1), rows = [], push = (n, make) => { for (let i = 0; i < n; i++) rows.push(make(i)); };
    while (rows.length < 1500) {
      push(6 + Math.floor(r() * 5), () => ({ kind: 'u', words: '' }));
      push(5, () => ({ kind: 'gap' }));
      for (let n = 1 + Math.floor(r() * 3); n > 0; n--) {
        push(14 + Math.floor(r() * 40), (i) => (i % 9 === 8 ? { kind: 'gap' } : { kind: 'a', words: 'x'.repeat(50 + Math.floor(r() * 45)) }));
        const change = r() < 0.4 ? (r() < 0.6 ? '+' : '-') : 't';
        push(14 + Math.floor(r() * 34), (i) => (change === 't' && i % 3 ? { kind: 'gap' } : { kind: change, words: 'x'.repeat(20 + Math.floor(r() * 50)) }));
      }
    }
    // The calm one is for motion: bright bars that rush past would flash. The clear one is for when it stands still.
    const calm = (g, row, y) => { g.globalAlpha = row.kind === 'u' ? 0.34 : 0.5; drawBar(g, row, y, p); g.globalAlpha = 1; };
    return [strip(rows.slice(0, 1500), 0.045, calm), strip(rows.slice(0, 1500), 0.045, (g, row, y) => { g.globalAlpha = row.kind === 'u' ? 0.9 : 0.75; drawBar(g, row, y, p); g.globalAlpha = 1; })];
  });

  // ---------------------------------------------------------------- the camera
  const box = (x0, y0, x1, y1, air) => Math.max((x1 - x0) / (size.w * air), (y1 - y0) / (size.stage * air));
  const groupsW = (n) => n * GROUP.x - (GROUP.x - GROUP.w), groupsH = (n) => n * GROUP.y - (GROUP.y - GROUP.h);
  const s1 = WIN.w / (size.w * 0.95);
  const keys = [
    // time, world units per pixel, center x, center y
    [0, s1, 500, WIN.h - (size.stage * s1) / 2 + 26 * s1], [7.4, s1 * 1.04, 500, WIN.h - (size.stage * s1) / 2 + 26 * s1],
    [9.5, box(0, 0, 2040, 900, 0.94), 1020, 450], [12.5, box(0, 0, 2040, 1840, 0.9), 1020, 920],
    [13.9, box(0, 0, 4120, 1840, 0.94), 2060, 920], [14.9, box(0, 0, 4120, 3720, 0.9), 2060, 1860],
    [17.6, box(0, -420, 4120, 3720, 0.9), 2060, 1640], [19.8, box(0, -420, groupsW(2), 3720, 0.94), groupsW(2) / 2, 1640],
    [21.0, box(0, -420, groupsW(2), groupsH(2), 0.92), groupsW(2) / 2, groupsH(2) / 2 - 220],
    [24.6, 27 * Math.max(1, size.w / 1920), groupsW(2) / 2, groupsH(2) / 2], [STOP - 0.2, 36.4, groupsW(2) / 2, groupsH(2) / 2],
  ];
  for (let i = 1; i < keys.length; i++) keys[i][1] = Math.max(keys[i][1], keys[i - 1][1] * 1.02);
  const zoom = curve(keys.map(([t, s]) => [t, Math.log(s)]));
  // The center follows the zoom, not the clock: then the picture grows around a fixed point instead of swimming.
  const cx = curve(keys.map(([, s, x]) => [Math.log(s), x])), cy = curve(keys.map(([, s, , y]) => [Math.log(s), y]));
  const camera = (t) => { const l = zoom(t); return { s: Math.exp(l), x: cx(l), y: cy(l) }; };

  // ---------------------------------------------------------------- the scroll
  // `pace` is how fast the conversation runs. It follows the zoom so that the lines cross the screen at a similar speed.
  const pace = (t) => {
    const ramp = t < 3.6 ? 1 : lerp(1, 6.5, smooth(span(t, 3.2, 7.4)));
    const back = (camera(t).s / s1) ** 0.8;
    const halt = 1 - smooth(span(t, HALT_FROM, STOP));
    return ramp * back * halt;
  };
  const DT = 1 / 240, clock = [0];
  for (let i = 1; i <= Math.ceil((STOP + 1) / DT); i++) clock.push(clock[i - 1] + pace((i - 0.5) * DT) * DT);
  const virtual = (t) => { const f = clamp(t, 0, STOP + 0.9) / DT, i = Math.floor(f); return lerp(clock[i], clock[i + 1], f - i); };
  // When each line of the first conversation starts, in the conversation's own time. A prompt is typed first.
  const starts = [], typing = [];
  let u = 0.35;
  for (const row of scripts[0]) {
    if (row.type) { const d = clamp(row.type.length / 48, 0.3, 1.6) * (typing.length > 2 ? 0.4 : 1); typing.push([u, u + d, row.type]); u += d + 0.12; }
    starts.push(u); u += row.cost;
  }
  const total = u;
  const begun = (v) => {
    const loops = Math.floor(v / total), rest = v - loops * total;
    let lo = 0, hi = starts.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (starts[mid] <= rest) lo = mid + 1; else hi = mid; }
    return { count: loops * rowsHigh + lo, rest, last: lo - 1 };
  };
  // Lines arrive one by one; the page follows them over a tenth of a second. Once it is fast this is an even scroll.
  const even = curve([[0, 0], [6, 0], [9, 1], [100, 1]]);
  const reach = (t) => {
    let sum = 0;
    for (let k = 0; k < 10; k++) sum += begun(virtual(t - k * 0.016)).count;
    const steady = (virtual(t) / total) * rowsHigh;
    return lerp(sum / 10, steady, even(t)) * WIN.line;
  };

  // ---------------------------------------------------------------- one window
  function drawWindow(g, x, y, s, k, H, t, alpha, extend, under) {
    const { w, h, head, input } = WIN, z = 1 / s;
    const top = y + head * (1 - extend), bottom = y + h - input * (1 - extend) + under * extend, high = bottom - top;
    g.globalAlpha = alpha;
    const lines = k * 39, base = H + lines * WIN.line + 12;
    if (z > 0.42) {
      g.fillStyle = p.paper; g.fillRect(x, y, w, h);
      g.save(); g.beginPath(); g.rect(x, top, w, high); g.clip(); g.translate(x, 0);
      const rows = scripts[k % 8], n = H / WIN.line + lines;
      const now = begun(virtual(t));
      for (let i = Math.floor(n); i >= Math.max(k ? -1e9 : 0, n - high / WIN.line - 1); i--) {
        const yy = bottom - 12 - (n - i) * WIN.line, row = rows[((i % rowsHigh) + rowsHigh) % rowsHigh];
        if (k === 0 && t < 6.4 && i >= now.count) continue;
        const shown = k === 0 && i === now.count - 1 && t < 6.4 ? clamp((now.rest - starts[now.last]) / row.cost) : 1;
        drawRow(g, row, yy, p, shown);
      }
      g.restore();
    } else if (z > 0.05) {
      let level = 0;
      while (level < scales.length - 1 && scales[level + 1] >= z * 0.9) level++;
      const c = strips[k % 8][level], f = c.height / period;
      let from = base - high, yy = top;
      from = ((from % period) + period) % period;
      let left = high;
      while (left > 0.01) {
        const part = Math.min(left, period - from);
        g.drawImage(c, 0, from * f, c.width, part * f, x, yy, w, part);
        yy += part; left -= part; from = 0;
      }
    }
    // The far picture takes over while the window is about a hundred pixels wide.
    const a = 1 - smooth(span(z, 0.05, 0.1));
    if (a > 0) {
      const [c, clear] = far[k % 12], still = smooth(span(t, STOP - 0.55, STOP)), hh = 1500 * WIN.line, f = c.height / hh;
      let from = (H + k * 2311) % hh;
      if (from + high > hh) from -= hh - high;
      g.globalAlpha = alpha * a;
      g.drawImage(c, 0, Math.max(0, from) * f, c.width, high * f, x, top, w, high);
      if (still > 0) { g.globalAlpha = alpha * a * still; g.drawImage(clear, 0, Math.max(0, from) * f, c.width, high * f, x, top, w, high); }
      g.globalAlpha = alpha;
    }
    if (extend < 1) {
      const chrome = 1 - extend;
      g.globalAlpha = alpha * chrome;
      g.fillStyle = p.panel; g.fillRect(x, y, w, head);
      g.fillStyle = p.paper; g.fillRect(x, y + h - input, w, input);
      g.fillStyle = z > 0.2 ? p.inkMuted : p.hairline; g.fillRect(x, y + h - input, w, Math.max(1.2, 0.6 * s));
      if (z > 0.11) {
        const yb = y + 29, turn = Math.floor(H / 260) + 1;
        g.fillStyle = p.ink; g.fillRect(x + WIN.pad, y + 17, 11, 11);
        text(g, 'checkout-service', x + WIN.pad + 24, yb, { size: 15, font: MONO, bold: true, color: p.ink });
        text(g, `turn ${turn}`, x + w - WIN.pad, yb, { size: 15, font: MONO, color: p.inkSoft, align: 'right' });
        const v = virtual(t) % total, typed = typing.find(([a0, b0]) => v >= a0 && v < b0 + 0.1);
        const words = typed ? typed[2].slice(0, Math.ceil(typed[2].length * span(v, typed[0], typed[1]))) : '';
        const fits = words.length > 92 ? words.slice(-92) : words, yi = y + h - input / 2 + 5.5;
        text(g, '>', x + WIN.pad, yi, { size: WIN.size, font: MONO, bold: true, color: p.ink });
        text(g, fits, x + WIN.pad + 22, yi, { size: WIN.size, font: MONO, color: p.ink });
        g.fillStyle = p.ink; g.fillRect(x + WIN.pad + 24 + fits.length * 9.3, yi - 14, 9, 18);
      }
      g.globalAlpha = alpha;
    }
  }

  const DELTA = { cx: PITCH_X, cy: PITCH_Y, px: GROUP.x, py: GROUP.y };

  function draw(g, t) {
    const cam = camera(t), H = reach(t), extend = smooth(span(t, 24.6, 26.6));
    g.save();
    g.translate(size.w / 2, size.stage / 2); g.scale(1 / cam.s, 1 / cam.s); g.translate(-cam.x, -cam.y);
    g.imageSmoothingQuality = 'high';
    const view = { x0: cam.x - (size.w / 2) * cam.s, x1: cam.x + (size.w / 2) * cam.s, y0: cam.y - (size.stage / 2) * cam.s, y1: cam.y + (size.stage / 2) * cam.s };
    // How many there are of each kind now; the newest copies are drawn first, under what they were copied from.
    const n = { cx: 1, cy: 1, px: 1, py: 1 }, live = [];
    for (const step of STEPS) if (t >= step.at) n[step.axis] = step.from * 2;
    const moving = STEPS.map((step) => ({ ...step, off: -(1 - out(span(t, step.at, step.at + step.over))) * step.from * DELTA[step.axis]}));
    const list = [], backs = [];
    for (let py = -7; py <= 8; py++) for (let px = -7; px <= 8; px++) {
      const at = Math.max(RINGS.px[ring(px)], RINGS.py[ring(py)]), alpha = at ? smooth(span(t, at, at + RINGS.over)) : 1;
      if (alpha <= 0 || (!at && (px >= n.px || py >= n.py))) continue;
      let gx = 0, gy = 0, born = 0;
      moving.forEach((m, k) => { if ((m.axis === 'px' ? px : m.axis === 'py' ? py : -1) >= m.from && !at) { born = Math.max(born, k); if (t < m.at + m.over && k === newest(px, py)) { if (m.axis === 'px') gx = m.off; else gy = m.off; } } });
      const X = px * GROUP.x + gx, Y = py * GROUP.y + gy;
      if (X > view.x1 || X + GROUP.w < view.x0 || Y - 420 > view.y1 || Y + GROUP.y < view.y0) continue;
      live.push({ px, py, X, Y, born });
      const back = smooth(span(cam.s, 8, 13)) * (1 - extend) * 0.8 * alpha;
      if (back > 0) backs.push([X, Y, back]);
      for (let b = 0; b < n.cy; b++) for (let a = 0; a < n.cx; a++) {
        let x = X + a * PITCH_X, y = Y + b * PITCH_Y, order = born;
        moving.forEach((m, k) => { if (k < 4 && (m.axis === 'cx' ? a : b) >= m.from && k === newestCell(a, b)) { order = Math.max(order, k); if (m.axis === 'cx') x += m.off; else y += m.off; } });
        if (x > view.x1 || x + WIN.w < view.x0 || y > view.y1 || y + PITCH_Y + 560 < view.y0) continue;
        const k = a < 2 && b === 0 && !px && !py ? 0 : a + b * 5 + (px + 8) * 3 + (py + 8) * 7 + 1;
        list.push({ x, y, k, order, alpha, under: b === 3 ? GROUP.y - GROUP.h : WIN.gap });
      }
    }
    list.sort((a, b) => b.order - a.order);
    // A line of paper around each window keeps a copy apart from what it slides out from under.
    for (const [X, Y, a] of backs) { g.globalAlpha = a; g.fillStyle = p.paper; g.fillRect(X, Y, GROUP.w, GROUP.h); }
    g.globalAlpha = 1;
    for (const w of list) {
      const plain = 1 - smooth(span(cam.s, 7, 9));
      if (plain > 0) { g.globalAlpha = plain; g.fillStyle = light.paper; const e = Math.max(4, 1.5 * cam.s); g.fillRect(w.x - e, w.y - e, WIN.w + 2 * e, WIN.h + 2 * e); g.globalAlpha = 1; }
      drawWindow(g, w.x, w.y, cam.s, w.k, H, t, w.alpha, extend, w.under);
      g.globalAlpha = 1;
    }
    // The names.
    const names = 1 - smooth(span(t, 23.2, 24.6));
    if (t > TAG_AT[0] && names > 0) for (const { px, py, X, Y } of live) {
      const who = px + py * 2;
      if (ring(px) || ring(py)) continue;
      const a = Math.min(names, span(t, TAG_AT[who], TAG_AT[who] + 0.2));
      if (a <= 0) continue;
      g.globalAlpha = a;
      g.fillStyle = light.ink; g.fillRect(X, Y - 70, GROUP.w, Math.max(14, 2 * cam.s));
      text(g, PEOPLE[who], X, Y - 150, { size: 300, font: SANS, color: light.ink, track: -8 });
      g.globalAlpha = 1;
    }
    g.restore();
  }
  function newest(px, py) { let best = -1; STEPS.forEach((s, k) => { if (k > 3 && (s.axis === 'px' ? px : py) >= s.from && (s.axis === 'px' ? px < s.from * 2 : py < s.from * 2)) best = k; }); return best; }
  function newestCell(a, b) { let best = -1; STEPS.forEach((s, k) => { if (k < 4 && (s.axis === 'cx' ? a : b) >= s.from && (s.axis === 'cx' ? a < s.from * 2 : b < s.from * 2)) best = k; }); return best; }

  /** The columns as they stand after STOP, in pixels: what scene 6 cuts into segments. */
  function columns() {
    const cam = camera(STOP + 0.5), list = [];
    for (let px = -7; px <= 8; px++) for (let a = 0; a < 4; a++) {
      const x = (a * PITCH_X + px * GROUP.x - cam.x) / cam.s + size.w / 2, w = WIN.w / cam.s;
      if (x + w > 0 && x < size.w) list.push({ x, w });
    }
    return list;
  }
  return { draw, columns, speed: (t) => pace(t) };
}
