// The demo for researchers. A proof is found in dots, and every step of the way leaves a mark on one line: Git holds two of
// the marks, CXTHub holds them all.
import { END, LINES, NOTE, PROOF, SAID, STEPS } from './research-story.js';
import { LOGO } from './logo.js';
import { during, inOut, lerp, measure, palette, smooth, span, text, wrap, MONO } from './util.js';

const shot = await createImageBitmap(await (await fetch(new URL('./research-page.png', import.meta.url))).blob());
const K = 3;

export function makeFilm(canvas, w, h) {
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true }), p = palette('dark'), logo = new Path2D(LOGO.path);
  const left = 96, right = w - 96, column = 660;
  const COLOR = { alex: p.lanes[2], agent: p.claude, Lean: p.ink, commit: p.ink };
  const disc = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };

  // A square of 7 by 7 dots. alex's idea cuts it into four blocks of k by k+1 around one dot; each block halves.
  const DOTS = [];
  for (let j = -K; j <= K; j++) for (let i = -K; i <= K; i++) {
    const ring = Math.max(Math.abs(i), Math.abs(j));
    const [sx, sy, along] = !ring ? [0, 0, 0] : j < 0 && i <= 0 ? [-1, -1, i < -1 ? -1 : 1] : i > 0 && j <= 0 ? [1, -1, j < -1 ? -1 : 1] : j > 0 && i >= 0 ? [1, 1, i > 1 ? 1 : -1] : [-1, 1, j > 1 ? 1 : -1];
    DOTS.push({ i, j, ring, sx, sy, hx: sx === sy ? along : 0, hy: sx !== sy ? along : 0 });
  }
  function dots({ x, y, scale, shown = () => 1, tint = () => null, split = 0, halve = 0 }) {
    const step = 84 * scale;
    for (const o of DOTS) {
      const a = shown(o); if (a <= 0) continue;
      const X = x + o.i * step + (o.sx * split * 26 + o.hx * halve * 13) * scale, Y = y + o.j * step + (o.sy * split * 26 + o.hy * halve * 13) * scale, [color, much] = tint(o) ?? [null, 0];
      g.globalAlpha = a; g.fillStyle = p.ink; disc(X, Y, 25 * scale);
      if (much > 0) { g.globalAlpha = a * much; g.fillStyle = color; disc(X, Y, 25.5 * scale); }
    }
    g.globalAlpha = 1;
  }
  function figure(t) {
    if (t > 16.9) return;
    const three = smooth(span(t, 3.5, 3.9)) * (1 - smooth(span(t, 7.8, 8.3))), eight = smooth(span(t, 5.8, 6.2)) * (1 - smooth(span(t, 7.6, 8))), cut = smooth(span(t, 8.6, 9.1));
    const away = inOut(span(t, 12.7, 13.5)), gone = 1 - smooth(span(t, 16.5, 16.8)), x = lerp(1330, 1690, away), y = lerp(400, 232, away), scale = lerp(1, 0.44, away);
    dots({
      x, y, scale, split: inOut(span(t, 8.7, 9.5)), halve: inOut(span(t, 10.9, 11.6)),
      shown: (o) => gone * smooth(span(t, 0.5 + 0.5 * o.ring, 0.85 + 0.5 * o.ring)) * (o.ring > 1 ? lerp(1, 0.13, three) : 1),
      tint: (o) => (!o.ring ? null : cut > 0 ? [COLOR.alex, cut] : o.ring === 1 ? [COLOR.agent, eight] : null),
    });
    const big = { size: 46, font: MONO, align: 'center', color: p.ink }, under = 400 + 372, say = (words, a, b) => { g.globalAlpha = during(t, a, b, 0.25, 0.15); if (g.globalAlpha > 0) text(g, words, 1330, under, big); g.globalAlpha = 1; };
    [1, 9, 25, 49].forEach((n, i) => { g.globalAlpha = during(t, 0.6 + 0.5 * i, 3.4, 0.25, 0.15); if (g.globalAlpha > 0) text(g, String(n), 1330 + (i - 1.5) * 130, under, big); }); g.globalAlpha = 1;
    say('9 = 0 * 16 + 9', 3.8, 5.6); say('9 = 8 + 1', 6, 7.7); say('n = 7, k = 3', 8.2, 9.2); say('49 = 4 * 3 * 4 + 1', 9.4, 10.9); say('49 = 8 * 6 + 1', 11.3, 12.7);
    // The sides of one block.
    const side = during(t, 9.3, 10.9, 0.25, 0.2);
    if (side > 0) {
      g.globalAlpha = side; g.fillStyle = COLOR.alex;
      const x0 = 1330 - 3 * 84 - 26, y0 = 400 - 3 * 84 - 26, name = { size: 34, font: MONO, color: COLOR.alex, align: 'center' };
      g.fillRect(x0 - 25, y0 - 46, 3 * 84 + 50, 3); text(g, 'k+1', x0 + 1.5 * 84, y0 - 58, name);
      g.fillRect(x0 - 49, y0 - 25, 3, 2 * 84 + 50); text(g, 'k', x0 - 76, y0 + 84 + 11, name); g.globalAlpha = 1;
    }
  }

  // Lean's three answers, and the proof it accepted.
  function lean(t) {
    const x = 850, out = 1 - smooth(span(t, 16.5, 16.8));
    if (t < 13.2 || out <= 0) return;
    STEPS.filter((s) => s.who === 'Lean').slice(1).forEach((s, i) => {
      g.globalAlpha = out * smooth(span(t, s.at, s.at + 0.2)); if (g.globalAlpha <= 0) return;
      sign(x + 14, 166 + i * 62, s.bad, 13, 5); text(g, s.text, x + 48, 176 + i * 62, { size: 30, font: MONO, color: s.bad ? p.bad : p.ok });
    });
    PROOF.forEach((line, i) => {
      g.globalAlpha = out * smooth(span(t, 14.8 + i * 0.05, 15.1 + i * 0.05)); if (g.globalAlpha <= 0) return;
      let at = x, color = p.ink;
      for (const piece of line.split(/([<>{}])/)) {
        if ('<{'.includes(piece) && piece) color = piece === '<' ? COLOR.alex : COLOR.agent;
        else if ('>}'.includes(piece) && piece) color = p.ink;
        else { const style = { size: 29, font: MONO, bold: color !== p.ink }; text(g, piece, at, 446 + i * 50, { ...style, color }); at += measure(g, piece, style); }
      }
    });
    g.globalAlpha = 1;
  }
  /** A cross for what Lean rejected, a tick for what it accepted. */
  function sign(x, y, bad, r, wide) {
    g.strokeStyle = bad ? p.bad : p.ok; g.lineWidth = wide; g.lineCap = 'round'; g.beginPath();
    if (bad) { g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); } else { g.moveTo(x - r, y); g.lineTo(x - r * 0.25, y + r * 0.8); g.lineTo(x + r * 1.1, y - r * 0.9); }
    g.stroke(); g.lineCap = 'butt';
  }

  // The line of steps. It stands at the foot of the picture, and comes to the middle when it is what the film is about.
  const railX = (i) => left + 16 + (i * (right - left - 32)) / (STEPS.length - 1);
  function rail(t) {
    if (t < 0.9 || t > 28.7) return;
    const mid = inOut(span(t, 16.8, 17.6)) * (1 - inOut(span(t, 24.3, 25))), y = lerp(908, 590, mid), all = 1 - smooth(span(t, 28.4, 28.7)), named = 1 - smooth(span(mid, 0, 0.35)), told = smooth(span(mid, 0.65, 1));
    const until = STEPS.filter((s) => t >= s.at).length - 1, tip = until < 0 ? left + 16 : lerp(railX(Math.max(0, until - 1)), railX(until), out3(span(t, STEPS[until].at, STEPS[until].at + 0.35)));
    g.globalAlpha = all; g.fillStyle = p.inkMuted; g.fillRect(left + 16, y - 1.5, tip - left - 16, 3);
    const hidden = smooth(span(t, 17.4, 17.9));
    STEPS.forEach((s, i) => {
      const on = smooth(span(t, s.at, s.at + 0.25)), git = s.who === 'commit', back = smooth(span(t, 20.4 + i * 0.28, 20.7 + i * 0.28)), x = railX(i), lit = git ? 1 : lerp(1, 0.16, hidden * (1 - back));
      if (on <= 0) return;
      const now = t > 25 ? (i >= 5 && i <= 7 ? 1 : 0.45) : 1;
      g.globalAlpha = on * all; g.fillStyle = p.paper; disc(x, y, git ? 22 : 20);
      g.globalAlpha = on * all * lit * lerp(1, now, smooth(span(t, 25, 25.5)));
      if (git) { g.fillStyle = p.ink; disc(x, y, 18); g.fillStyle = p.paper; disc(x, y, 12.5); g.fillStyle = p.ink; disc(x, y, 6.5); }
      else if (s.who === 'Lean') sign(x, y, s.bad, 10, 5);
      else { g.fillStyle = COLOR[s.who]; disc(x, y, 13); }
      const edge = i === 0 ? 'left' : i === STEPS.length - 1 ? 'right' : 'center', lx = i === 0 ? left : i === STEPS.length - 1 ? right : x, alpha = g.globalAlpha;
      if (named > 0) {
        g.globalAlpha = alpha * named;
        text(g, s.who, lx, y + 52, { size: 25, bold: true, color: p.ink, align: edge }); text(g, s.what, lx, y + 84, { size: 25, color: p.inkSoft, align: edge, ...(git ? { font: MONO, size: 23 } : {}) });
      }
      // In the middle each mark says what stands behind it, in turn above and below the line.
      const open = (git ? smooth(span(t, 17.6, 18)) : back) * told;
      if (open > 0) {
        const last = i >= STEPS.length - 2, lines = wrap(g, s.text, s.wide ?? 350, { size: 28, font: MONO }), up = i % 2 === 0, tall = 40 + lines.length * 38, top = up ? y - 74 - tall : y + 74, X = last ? right : i ? x : left, align = last ? 'right' : 'left';
        g.globalAlpha = open * all; g.fillStyle = p.hairline; g.fillRect(x - 1, up ? y - 66 : y + 26, 2, 40);
        text(g, git ? s.what : s.who, X, top + 26, { size: 30, bold: true, color: COLOR[s.who], align, ...(git ? { font: MONO } : {}) });
        lines.forEach((line, n) => text(g, line, X, top + 66 + n * 38, { size: 28, font: MONO, color: p.ink, align }));
      }
    });
    g.globalAlpha = 1;
  }
  const out3 = (v) => 1 - (1 - v) ** 3;

  // The product's own page, as a visitor who is not signed in sees it: whole, then close on the idea and what failed.
  function page(t) {
    const a = during(t, 24.8, 28.6, 0.45, 0.25); if (a <= 0) return;
    const x = 800, wide = w - x, tall = 830, unit = shot.width / 1180, q = inOut(span(t, 25.9, 27)), vw = lerp(1180, 624, q), vh = (vw * tall) / wide, vx = lerp(0, 556, q), vy = lerp(0, 486, q);
    g.globalAlpha = a; g.imageSmoothingQuality = 'high'; g.drawImage(shot, vx * unit, vy * unit, vw * unit, vh * unit, x, 0, wide, tall);
    g.fillStyle = p.ink; g.fillRect(x - 2, 0, 2, tall + 2); g.fillRect(x - 2, tall, wide + 2, 2); g.globalAlpha = 1;
  }

  function words(t) {
    for (const l of LINES) {
      const a = l.scene ? 0 : during(t, l.from, l.to, 0.2, 0.14); if (a <= 0) continue;
      const style = { size: 76, track: -2.4 }; g.globalAlpha = a;
      (l.wide ? [l.text] : wrap(g, l.text, column, style)).forEach((line, i) => text(g, line, left, 176 + i * 86, { ...style, color: p.ink }));
    }
    for (const s of SAID) {
      const a = during(t, s.from, s.to, 0.2, 0.14); if (a <= 0) continue;
      const line = LINES.find((l) => l.from <= s.from && l.to >= s.to), y = 176 + wrap(g, line.text, column, { size: 76, track: -2.4 }).length * 86 + 20;
      g.globalAlpha = a; g.fillStyle = COLOR[s.who]; disc(left + 11, y - 9, 11); text(g, s.who, left + 36, y, { size: 30, bold: true, color: p.ink });
      wrap(g, s.text, column - 20, { size: 30, font: MONO }).forEach((row, i) => text(g, row, left, y + 54 + i * 44, { size: 30, font: MONO, color: p.inkSoft }));
    }
    g.globalAlpha = during(t, 0.2, 28.6, 0.2, 0.2); text(g, NOTE, left, h - 34, { size: 25, color: p.inkMuted }); g.globalAlpha = 1;
  }

  function end(t) {
    if (t < 28.6) return;
    const show = (at) => { g.globalAlpha = smooth(span(t, at, at + 0.35)); }, [bx, by, bw] = LOGO.box, mark = 112, together = 1 - inOut(span(t, 29.4, 30.6));
    dots({ x: 1500, y: 500, scale: 1.05, split: together, halve: together, shown: () => smooth(span(t, 28.7, 29.1)), tint: (o) => (o.ring ? [COLOR.alex, 1] : null) });
    show(28.8); g.save(); g.translate(left, 190); g.scale(mark / bw, mark / bw); g.translate(-bx, -by); g.fillStyle = p.ink; g.fill(logo); g.restore();
    text(g, 'CXTHub', left + mark + 26, 190 + mark * 0.72, { size: 96, track: -3.4, color: p.ink });
    show(29); text(g, 'Lean checks the proof.', left, 480, { size: 88, track: -3, color: p.ink }); show(29.5); text(g, 'CXTHub shows the work.', left, 584, { size: 88, track: -3, color: p.ink });
    show(30); text(g, 'cxthub.io', left, 760, { size: 56, track: -1.4, color: p.ink }); text(g, 'Git-native \u00b7 Open-source CLI \u00b7 Self-hostable', left, 830, { size: 34, track: -0.5, color: p.inkSoft });
    g.globalAlpha = 1;
  }

  function frame(t) {
    g.globalAlpha = 1; g.fillStyle = p.paper; g.fillRect(0, 0, w, h);
    figure(t); lean(t); page(t); rail(t); words(t); end(t);
  }
  return { frame, END, size: { w, h, stage: h } };
}
