// Scene 7: the commits become days of the activity calendar (components/SPEC.md section 30).
import { T } from './graph.js';
import { inOut, inOutQuint, lerp, measure, out, rng, smooth, span, text, MONO } from './util.js';
import { ACTIVITY } from './activity.js';

const DAY = 86400000, MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

export function makeCalendar(size, palettes, graph) {
  const p = palettes.light, tall = size.w < size.h, r = rng(3);
  // On the narrow frame only the newest weeks fit, as in the product, where the calendar starts at its newest end.
  const weeks = tall ? 25 : 53, k = tall ? 2.5 : 2.2, cell = 12 * k, pitch = 14 * k;
  const axis = 32 * k, width = tall ? size.w - 128 : axis + 53 * pitch - 2 * k, X = (size.w - width) / 2;
  const last = Date.parse(ACTIVITY.to), firstDay = last - (weeks * 7 - 7 + new Date(last).getUTCDay()) * DAY;
  const levels = new Map(ACTIVITY.days);
  const top = tall ? 150 : 104, grid = top + (tall ? 420 : 372);
  const cells = [];
  for (let d = firstDay; d <= last; d += DAY) {
    const n = Math.round((d - firstDay) / DAY), date = new Date(d).toISOString().slice(0, 10);
    cells.push({ x: X + axis + Math.floor(n / 7) * pitch, y: grid + (n % 7) * pitch, level: levels.get(date) ?? 0, week: Math.floor(n / 7), d });
  }
  const active = cells.filter((c) => c.level > 0);
  const start = T.leave;
  let nodes;
  const flights = active.map((c, i) => ({ c, go: start + 0.1 + (i / active.length) * 0.75 + r() * 0.1, over: 0.95 }));

  function draw(g, t) {
    if (t < start) return;
    nodes ??= graph.nodesAt(start);
    const show = smooth(span(t, start + 0.35, start + 0.85));
    if (show > 0) {
      g.globalAlpha = show;
      text(g, 'Token activity', X, top + 44, { size: 24 * k * 0.86, bold: true, track: -1.4, color: p.ink });
      text(g, `${ACTIVITY.total.toLocaleString('en-US')} output tokens in the last year`, X, top + 96, { size: 14 * k * 0.92, track: -0.4, color: p.ink });
      const y0 = top + 136, h = 58 * k, stats = ACTIVITY.stats, w = width / stats.length;
      g.fillStyle = p.ink; g.fillRect(X, y0, width, k); g.fillRect(X, y0 + h, width, k);
      stats.forEach(([label, value], i) => {
        if (i) g.fillRect(X + i * w, y0, k, h);
        const x = X + i * w + (i ? (tall ? 10 : 16) * k : 0);
        text(g, label, x, y0 + 23 * k, { size: (tall ? 10.4 : 12) * k, color: p.inkSoft });
        text(g, value, x, y0 + 44 * k, { size: 18 * k, track: -0.6, color: p.ink });
        g.fillStyle = p.ink;
      });
      let month = -1;
      for (const c of cells) if (new Date(c.d).getUTCDay() === 0) {
        const m = new Date(c.d + 6 * DAY > last ? last : c.d + 6 * DAY).getUTCMonth();
        if (m !== month && c.week < weeks - 2) text(g, MONTHS[m], c.x, grid - 9 * k, { size: 11 * k, font: MONO, color: p.inkSoft });
        month = m;
      }
      ['Mon', 'Wed', 'Fri'].forEach((name, i) => text(g, name, X, grid + (1 + 2 * i) * pitch + 9.6 * k, { size: 11 * k, font: MONO, color: p.inkSoft }));
      for (const c of cells) {
        const a = show * smooth(span(t, start + 0.3 + c.week * 0.008, start + 0.6 + c.week * 0.008));
        g.globalAlpha = a; g.strokeStyle = p.hairline; g.lineWidth = k;
        g.strokeRect(c.x + k / 2, c.y + k / 2, cell - k, cell - k);
      }
      g.globalAlpha = show;
      const ky = grid + 7 * pitch + 14 * k, kx = X + width - 5 * pitch - 34 * k;
      text(g, 'Less', kx - 6 * k, ky + 10 * k, { size: 12 * k, color: p.inkSoft, align: 'right' });
      p.heat.forEach((color, i) => { g.fillStyle = color; g.fillRect(kx + i * pitch, ky, cell, cell); if (!i) { g.lineWidth = k; g.strokeStyle = p.hairline; g.strokeRect(kx + k / 2, ky + k / 2, cell - k, cell - k); } });
      text(g, 'More', kx + 5 * pitch + 4 * k, ky + 10 * k, { size: 12 * k, color: p.inkSoft });
      g.globalAlpha = 1;
    }
    // Each commit flies to a day; the older ones, further down the list, to the earlier days.
    flights.forEach((f, i) => {
      const n = nodes[Math.min(nodes.length - 1, Math.round((1 - i / flights.length) * (nodes.length - 1)))];
      const q = span(t, f.go, f.go + f.over), e = inOut(q), d = lerp(n.r * 2, cell, e);
      const x = lerp(n.x, f.c.x + cell / 2, inOutQuint(q)), y = lerp(n.y, f.c.y + cell / 2, e);
      if (y < -d || y > size.stage + d) return;
      const round = (d / 2) * (1 - smooth(span(q, 0.55, 0.95))), tint = smooth(span(q, 0.5, 1));
      for (const [color, a] of [[n.color, tint < 1 ? 1 : 0], [p.heat[f.c.level], tint]]) {
        if (a <= 0) continue;
        g.globalAlpha = a; g.fillStyle = color; g.beginPath(); g.roundRect(x - d / 2, y - d / 2, d, d, round); g.fill();
      }
      g.globalAlpha = 1;
    });
  }
  // Scene 8 goes on from here: the days from the first active one to the last, each with its level.
  const n0 = cells.indexOf(active[0]), days = cells.slice(n0, cells.indexOf(active.at(-1)) + 1).map((c) => c.level);
  return { draw, X, width, grid, left: X + axis, pitch, cell, k, weeks, days, firstWeek: Math.floor(n0 / 7), row0: n0 % 7 };
}
