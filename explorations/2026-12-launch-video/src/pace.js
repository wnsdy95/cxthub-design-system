// Scene 8: one person's days, carried on at the same pace: more months, then more people. Then none of it is there any more.
import { PACE } from './story.js';
import { clamp, inOut, inOutQuint, lerp, out, smooth, span, text } from './util.js';

const COLS = 53, YEAR = 360;

/** `calendar` gives the days of the scene before: where its grid is, how large, and the level of each day from the first one. */
export function makePace(size, palettes, calendar) {
  const p = palettes.light, tall = size.w < size.h, { X, width, grid, left, pitch, cell, days, firstWeek, row0 } = calendar;
  const seat = (n) => { const i = n + row0; return [Math.floor(i / 7), i % 7]; }, level = (n) => days[n % days.length];
  const full = Math.min(pitch, width / COLS), small = full * 0.415;
  const listY = 350, rowH = (size.stage - 28 - listY) / 5, one = { x: X, y: tall ? 600 : 476, s: full };
  // The calendars of ten people: two columns of five, or one column of ten where the frame is narrow.
  const place = (i) => (tall ? { x: X + (i % 2) * (width / 2 + 6), y: 480 + Math.floor(i / 2) * (7 * full * 0.49 + 14), s: full * 0.49 } : { x: i < 5 ? X : X + width - COLS * small, y: listY + (i % 5) * rowH, s: small });
  const at = Object.fromEntries(PACE.steps.map((s) => [s.key, s.at])), { from, lost } = PACE;

  function filledDays(t) { // how many days are filled in at `t`
    let n = days.length;
    for (const s of PACE.steps) if (s.days) n = lerp(n, s.days, out(span(t, s.at, s.at + (s.days === YEAR ? 0.8 : 0.4))));
    return n;
  }

  function number(t) {
    let v = Math.log(PACE.real);
    for (const s of PACE.steps) v = lerp(v, Math.log(s.tokens), inOut(span(t, s.at, s.at + 0.4)));
    v = Math.exp(v);
    if (t < PACE.steps[0].at) return `${(PACE.real / 1e6).toFixed(1)} million`;
    return v < 9.995e8 ? `${Math.round(v / 1e6)} million` : `${(v / 1e9).toFixed(1).replace('.0', '')} billion`;
  }

  function person(g, t, i, box, alpha, filled) {
    const c = box.s * (cell / pitch), line = Math.max(1, (box.s / pitch) * calendar.k);
    for (let n = -row0; n < COLS * 7 - row0; n++) {
      const [col, row] = seat(n), x = box.x + col * box.s, y = box.y + row * box.s;
      // Lost: the days go, the oldest first, and their empty places stay.
      const gone = smooth(span(t, lost + (col / COLS) * 0.7 + (i % 5) * 0.03, lost + 0.35 + (col / COLS) * 0.7 + (i % 5) * 0.03));
      const lit = n >= 0 && n < YEAR + 1 && level(n) ? clamp(filled - n) * (1 - gone) : 0;
      if (lit < 1) { g.globalAlpha = alpha; g.strokeStyle = p.hairline; g.lineWidth = line; g.strokeRect(x + line / 2, y + line / 2, c - line, c - line); }
      if (lit > 0) { g.globalAlpha = alpha * lit; g.fillStyle = p.heat[level(n)]; g.fillRect(x, y, c, c); }
    }
    g.globalAlpha = 1;
  }

  function draw(g, t) {
    const come = inOutQuint(span(t, from, from + 0.5)), filled = filledDays(t);
    const shrink = inOutQuint(span(t, at.five, at.five + 0.5)), first = place(0);
    if (come < 1) { // the real days move to the start of the year
      const box = { x: lerp(left, one.x, come), y: lerp(grid, one.y, come), s: lerp(pitch, one.s, come) };
      const c = box.s * (cell / pitch), line = calendar.k;
      g.strokeStyle = p.hairline; g.lineWidth = line;
      for (let n = 0; n < calendar.weeks * 7; n++) g.strokeRect(box.x + Math.floor(n / 7) * box.s + line / 2, box.y + (n % 7) * box.s + line / 2, c - line, c - line);
      days.forEach((l, n) => { if (!l) return; const [col, row] = seat(n); g.fillStyle = p.heat[l]; g.fillRect(box.x + (col + lerp(firstWeek, 0, come)) * box.s, box.y + row * box.s, c, c); });
    } else {
      for (let i = 9; i >= 1; i--) { // each of the others is a copy that leaves the one before it
        const start = i < 5 ? at.five + 0.12 + i * 0.05 : at.ten + (i - 5) * 0.05, go = inOutQuint(span(t, start, start + 0.45));
        if (go <= 0) continue;
        const a = place(i < 5 ? i - 1 : i - 5), b = place(i);
        person(g, t, i, { x: lerp(a.x, b.x, go), y: lerp(a.y, b.y, go), s: b.s }, smooth(span(go, 0, 0.25)), filled);
      }
      person(g, t, 0, { x: lerp(one.x, first.x, shrink), y: lerp(one.y, first.y, shrink), s: lerp(one.s, first.s, shrink) }, 1, filled);
    }
  }

  /** The words and the number over the calendars. They are drawn once for a frame, not averaged, so that every digit is sharp. */
  function head(g, t) {
    const show = smooth(span(t, from + 0.15, from + 0.4)), right = X + width, note = { size: tall ? 24 : 28, track: -0.2, color: p.inkSoft };
    const { label, sum } = PACE.steps.filter((s) => t >= s.at).at(-1) ?? PACE, swap = smooth(span(t, lost, lost + 0.3)), size = tall ? 52 : 68;
    g.globalAlpha = show; g.fillStyle = p.ink; g.fillRect(X, tall ? 60 : 72, width, 2);
    text(g, label, X, tall ? 140 : 154, { size, track: -size * 0.032, color: p.ink });
    text(g, sum, X, tall ? 206 : 238, { size, track: -size * 0.032, color: p.inkSoft });
    text(g, number(t), right, tall ? 350 : 238, { size: tall ? 150 : 176, track: tall ? -7 : -8.5, color: p.ink, align: 'right' });
    PACE.notes.forEach((words, i) => {
      g.globalAlpha = show * (i ? swap : 1 - smooth(span(t, lost - 0.2, lost)));
      if (g.globalAlpha > 0) (tall ? words.match(/.{1,78}(?: |$)/g) : [words]).forEach((w, j) => text(g, w.trim(), X, (tall ? 404 : 306) + j * 32, note));
    });
    g.globalAlpha = 1;
  }
  return { draw, head };
}
