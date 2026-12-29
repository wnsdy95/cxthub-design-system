// The demo with two people. The picture is cut in two: alex works on the light half, mina on the dark one. The cut moves to
// whoever is at work, stands in the middle as `main` when the branches merge, and lets alex's words through at the end.
import { BRANCHES, BROUGHT, COMMITS, END, LINES, MAILS, NOTE, PAGE, SAID, SCREENS, SENT } from './handoff-story.js';
import { LOGO } from './logo.js';
import { clamp, during, inOut, lerp, measure, palette, smooth, span, text, wrap, MONO } from './util.js';

const shot = await createImageBitmap(await (await fetch(new URL('./handoff-words.png', import.meta.url))).blob());
const page = await createImageBitmap(await (await fetch(new URL('./handoff-page.png', import.meta.url))).blob());
// Where the cut stands, and when it moves.
const MOVES = [[3.4, 4.2, 1770], [11.5, 12.3, 150], [18.1, 18.8, 960], [22.2, 22.9, 150], [28.4, 29.1, 904], [33.1, 33.6, 960]];
const HEAD = { size: 76, track: -2.4 }, CODE = { size: 28, font: MONO }, PITCH = 38;
const WORDS = /\b(import|from|const|let|export|async|function|for|try|catch|return|await|throw|new)\b/, STRINGS = /('[^']*'?|`[^`]*`?)/;

export function makeFilm(canvas, w, h) {
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true }), logo = new Path2D(LOGO.path), mid = w / 2;
  const light = palette('light'), dark = palette('dark');
  const SIDE = { alex: { p: light, color: light.lanes[2] }, mina: { p: dark, color: dark.lanes[1] } };
  const disc = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const cut = (t) => MOVES.reduce((x, [a, b, to]) => lerp(x, to, inOut(span(t, a, b))), mid);
  const tint = (who, p) => (who === 'agent' ? p.claude : SIDE[who].color);

  /** A commit: a ring in the ink of the half it is drawn on. */
  function ring(x, y, p, r = 18) { g.fillStyle = p.ink; disc(x, y, r); g.fillStyle = p.paper; disc(x, y, r * 0.7); g.fillStyle = p.ink; disc(x, y, r * 0.36); }

  function code(t, lines, x, y, wide, p, base) {
    let at = y, number = 0;
    for (const l of lines) {
      const come = l.born === undefined ? 1 : inOut(span(t, l.born, l.born + 0.22)), go = l.gone === undefined ? 0 : inOut(span(t, l.gone + 0.75, l.gone + 1.15)), tall = come * (1 - go);
      if (tall <= 0) continue;
      const alpha = base * tall, typed = l.born === undefined ? l.text : l.text.slice(0, Math.ceil(l.text.length * span(t, l.born + 0.1, l.born + 0.55)));
      const bad = l.gone === undefined ? 0 : smooth(span(t, l.gone, l.gone + 0.2)), good = l.born === undefined ? 0 : 1 - smooth(span(t, l.born + 1.5, l.born + 1.9)), look = l.look ? during(t, l.look[0], l.look[1], 0.25, 0.25) : 0;
      number += tall > 0.5 ? 1 : 0;
      g.save(); g.beginPath(); g.rect(x, at, wide, PITCH * tall + 0.5); g.clip();
      for (const [much, color] of [[good, p.okBg], [bad, p.badBg]]) if (much > 0) { g.globalAlpha = alpha * much; g.fillStyle = color; g.fillRect(x, at, wide, PITCH); }
      if (look > 0) { g.globalAlpha = alpha * look; g.fillStyle = p.claude; g.fillRect(x, at, 8, PITCH); }
      g.globalAlpha = alpha; const base1 = at + 28, x0 = x + 76;
      text(g, String(number), x + 54, base1, { size: 22, font: MONO, color: p.inkMuted, align: 'right' });
      if (/^\s*(\/\*|\*)/.test(l.text)) text(g, typed, x0, base1, { ...CODE, color: p.inkSoft });
      else {
        let to = x0;
        for (const piece of typed.split(STRINGS).flatMap((part) => (/^['`]/.test(part) ? [part] : part.split(WORDS)))) { const style = { ...CODE, bold: !/^['`]/.test(piece) && WORDS.test(piece) }; text(g, piece, to, base1, { ...style, color: p.ink }); to += measure(g, piece, style); }
      }
      g.restore(); at += PITCH * tall;
    }
    g.globalAlpha = 1;
  }

  // One screen: the file, and under it what was run when it is full.
  function screen(t, s, p, x0, alpha) {
    const [x, y, wide] = s.full ? [x0 + 776, 110, 922] : [x0 + 96, 290, 816], foot = 62 + s.rows * PITCH + 12, tall = foot + (s.full ? 172 : 0);
    g.globalAlpha = alpha; g.fillStyle = p.panel; g.fillRect(x, y, wide, tall); g.strokeStyle = p.ink; g.lineWidth = 2; g.strokeRect(x, y, wide, tall);
    g.fillStyle = p.hairline; g.fillRect(x + 1, y + 54, wide - 2, 2);
    text(g, s.file, x + 24, y + 37, { size: 26, font: MONO, bold: true, color: p.ink });
    code(t, s.code, x + 1, y + 62, wide - 2, p, alpha);
    if (!s.full) return;
    g.globalAlpha = alpha; g.fillStyle = p.hairline; g.fillRect(x + 1, y + foot, wide - 2, 2);
    g.save(); g.beginPath(); g.rect(x, y + foot + 16, wide, 152); g.clip();
    const up = s.ran.slice(3).reduce((n, r) => n + inOut(span(t, r.at - 0.1, r.at + 0.1)), 0);
    s.ran.forEach((r, i) => {
      const on = smooth(span(t, r.at, r.at + 0.15)); if (on <= 0) return;
      const yy = y + foot + 50 + (i - up) * 46; g.globalAlpha = alpha * on;
      if (r.sha) { ring(x + 38, yy - 9, p, 14); text(g, r.sha, x + 66, yy, { size: 27, font: MONO, bold: true, color: p.ink }); text(g, r.text, x + 200, yy, { size: 28, color: p.ink }); }
      else text(g, r.text, x + 24, yy, { size: 27, font: MONO, color: r.text[0] === '#' ? p.ok : p.inkSoft });
    });
    g.restore(); g.globalAlpha = 1;
  }

  /** What the change does, at the foot of the column of words. */
  function effect(t, who, x, p) {
    const label = (words, a) => { g.globalAlpha = a; text(g, words, x, 836, { size: 27, color: p.inkSoft }); };
    if (who === 'alex') {
      const a = during(t, SENT.from, SENT.to, 0.2, 0.15); if (a <= 0) return;
      const less = inOut(span(t, SENT.change, SENT.change + 0.4)); label(SENT.label, a);
      for (let i = 0; i < SENT.before; i++) {
        const on = smooth(span(t, SENT.from + 0.2 + i * 0.5, SENT.from + 0.4 + i * 0.5)), left = i < SENT.after ? 1 : 1 - less;
        g.globalAlpha = a * on; g.strokeStyle = p.hairline; g.lineWidth = 3; g.beginPath(); g.arc(x + 32 + i * 92, 908, 28, 0, 7); g.stroke();
        if (left > 0) { g.globalAlpha = a * on; g.fillStyle = i < SENT.after ? p.ink : p.bad; disc(x + 32 + i * 92, 908, 30 * left); }
      }
      const count = less > 0.5 ? SENT.after : clamp(Math.floor((t - SENT.from - 0.2) / 0.5) + 1, 1, SENT.before);
      g.globalAlpha = a * smooth(span(t, SENT.from + 0.2, SENT.from + 0.4)); text(g, String(count), x + 32 + 3 * 92 - 10, 932, { size: 68, color: p.ink });
    } else for (const m of [MAILS.before, MAILS.after]) {
      const a = during(t, m.from, m.to, 0.15, 0.1); if (a <= 0) continue;
      label(MAILS.label, a);
      m.amounts.forEach((amount, i) => {
        let to = x; const y = 896 + i * 52, style = { size: 32, font: MONO };
        for (const [words, bold] of [['... payment of ', false], [amount, true], [' for ...', false]]) { text(g, words, to, y, { ...style, bold, color: bold ? SIDE.mina.color : p.inkSoft }); to += measure(g, words, { ...style, bold }); }
      });
    }
    g.globalAlpha = 1;
  }

  // The branches. Each half draws its own branch, and its own half of main.
  function graph(t, who, x, p) {
    const a = during(t, 18.6, 22.2, 0.2, 0.15); if (a <= 0) return;
    const out = who === 'alex' ? -1 : 1, lane = x + out * 90, R = 34, Y = (i) => [356, 476, 596, 716, 850, 960][i], mine = COMMITS.map((c, i) => ({ ...c, y: Y(i) })).filter((c) => c.who === who), last = mine[mine.length - 1];
    const tip = lerp(280, h, inOut(span(t, 18.6, 20.4))), color = SIDE[who].color;
    g.save(); g.beginPath(); g.rect(0, 270, w, tip - 270); g.clip(); g.globalAlpha = a;
    g.fillStyle = p.ink; g.fillRect(x - 3, 270, 6, h);
    g.strokeStyle = color; g.lineWidth = 6; g.beginPath(); g.moveTo(x, 300); g.arcTo(lane, 300, lane, 300 + R, R); g.lineTo(lane, last.y - R); g.arcTo(lane, last.y, x, last.y, R); g.lineTo(x, last.y); g.stroke();
    g.restore();
    for (const c of COMMITS.map((o, i) => ({ ...o, y: Y(i) })).filter((o) => o.merge || o.who === who)) {
      const on = smooth(span(t, c.at, c.at + 0.2)); if (on <= 0) continue;
      g.globalAlpha = a * on;
      if (c.merge) { g.fillStyle = p.paper; disc(x, c.y, 25); ring(x, c.y, p, 20); } else { g.fillStyle = p.paper; disc(lane, c.y, 20); g.fillStyle = color; disc(lane, c.y, 14); }
      if (c.who !== who) continue;
      const lx = lane + out * 42, align = out < 0 ? 'right' : 'left', y = c.merge ? c.y + 6 : c.y - 6;
      text(g, c.subject, lx, y, { size: 34, bold: c.merge, color: p.ink, align }); text(g, c.sha, lx, y + 37, { size: 26, font: MONO, color: p.inkMuted, align });
      const said = c.said ? smooth(span(t, 20.7 + (c.y - 356) / 1200, 20.95 + (c.y - 356) / 1200)) : 0;
      if (said > 0) { g.globalAlpha = a * said; text(g, c.said, lx + out * (measure(g, c.sha, { size: 26, font: MONO }) + 22), y + 37, { size: 26, font: MONO, color, align }); }
    }
    g.globalAlpha = 1;
  }

  function half(t, who, x0, x1) {
    const { p, color } = SIDE[who], out = who === 'alex' ? -1 : 1, away = who === 'alex' ? 1 - span(x1, 150, mid) : span(x0, mid, 1770), near = 1 - away;
    g.save(); g.beginPath(); g.rect(x0, 0, x1 - x0, h); g.clip(); g.fillStyle = p.paper; g.fillRect(x0, 0, x1 - x0, h);
    const named = during(t, 0.1, 28.6, 0.2, 0.2), nx = x0 + lerp(96, 28, away);
    const now = (o) => o.who === who && t >= o.from && t < o.to, s = SCREENS.find(now), branch = BRANCHES.find(now);
    g.globalAlpha = named; g.fillStyle = color; disc(nx + 11, 71, 11); text(g, who, nx + 34, 81, { size: 32, bold: true, color: p.ink });
    if (branch) { g.globalAlpha = near * during(t, branch.from, branch.to, 0.2, 0.15); text(g, `checkout-service${branch.name}`, nx + 134, 80, { size: 26, font: MONO, color: p.inkSoft }); }
    if (s && near > 0) screen(t, s, p, x0, near * during(t, s.from, s.to, 0.2, 0.15));
    for (const l of LINES) {
      if (l.scene) continue;
      const a = during(t, l.from, l.to, 0.2, 0.14) * near; if (a <= 0) continue;
      g.globalAlpha = a;
      if (l.left) { const words = out < 0 ? l.left : l.right, edge = out < 0 ? x1 - 40 : x0 + 40; if (l.apart) text(g, words, x0 + 96, 212, { ...HEAD, color: p.ink }); else text(g, words, edge, l.high ? 116 : 212, { ...HEAD, color: p.ink, align: out < 0 ? 'right' : 'left' }); }
      else if (l.side === who) wrap(g, l.text, 640, HEAD).forEach((line, i) => text(g, line, x0 + 96, 200 + i * 84, { ...HEAD, color: p.ink }));
    }
    for (const q of SAID) {
      const line = LINES.find((l) => l.from <= q.from && l.to >= q.to), a = line.side === who ? during(t, q.from, q.to, 0.2, 0.14) * near : 0; if (a <= 0) continue;
      const y = 200 + wrap(g, line.text, 640, HEAD).length * 84 + 14, x = x0 + 96, style = { size: 30, font: MONO };
      g.globalAlpha = a; g.fillStyle = tint(q.who, p); disc(x + 11, y - 9, 11); text(g, q.who, x + 36, y, { size: 30, bold: true, color: p.ink });
      wrap(g, q.text, 630, style).forEach((row, i) => text(g, row, x, y + 52 + i * 42, { ...style, color: p.inkSoft }));
    }
    effect(t, who, x0 + 96, p); graph(t, who, out < 0 ? x1 : x0, p);
    if (near > 0 && t < 25.4) { g.globalAlpha = near * during(t, 0.2, 25.3, 0.2, 0.2) * (who === 'mina' ? span(x0, mid, 400) : 1); text(g, NOTE, x0 + 96, h - 30, { size: 25, color: p.inkMuted }); }
    g.restore(); g.globalAlpha = 1;
  }

  // CXTHub's page, on both halves at once. The cut stands where the page itself parts its commits from the conversation.
  function site(t) {
    const a = during(t, PAGE.from, PAGE.to, 0.3, 0.15); if (a <= 0) return;
    const top = 172, k = w / page.width, down = inOut(span(t, ...PAGE.scroll)) * (page.height * k - (h - top));
    g.save(); g.beginPath(); g.rect(0, top, w, h - top); g.clip(); g.globalAlpha = a; g.imageSmoothingQuality = 'high'; g.drawImage(page, 0, top - down, w, page.height * k); g.restore();
    g.globalAlpha = 1;
  }

  // alex's half reaches into mina's, with alex's message as CXTHub shows it.
  function brought(t, x) {
    if (t < BROUGHT.from || t > 29.1) return;
    const { p, color } = SIDE.alex, top = 726, to = lerp(lerp(x, w, inOut(span(t, BROUGHT.from, BROUGHT.from + 0.6))), 904, inOut(span(t, 28.4, 29.1))), a = during(t, BROUGHT.from + 0.3, BROUGHT.to, 0.3, 0.15);
    if (to <= x) return;
    g.save(); g.beginPath(); g.rect(x - 1, top, to - x + 1, h - top); g.clip(); g.fillStyle = p.paper; g.fillRect(0, top, w, h - top);
    if (a > 0) {
      const wide = 1640, k = wide / shot.width, left = x + 96 - 82 * k; g.globalAlpha = a;
      ring(x + 110, top + 47, p, 14); text(g, BROUGHT.sha, x + 138, top + 57, { size: 28, font: MONO, bold: true, color: p.ink }); text(g, `${BROUGHT.subject}, by alex`, x + 272, top + 57, { size: 30, color: p.ink });
      g.imageSmoothingQuality = 'high'; g.drawImage(shot, left, top + 78, wide, shot.height * k);
      const line = (x0, x1, y, q) => { g.fillStyle = color; g.fillRect(left + x0 * k, top + 78 + y * k, (x1 - x0) * k * q, 5); };
      line(865, 1785, 144, span(t, 26.4, 26.9)); line(82, 806, 222, span(t, 26.9, 27.3));
    }
    g.restore(); g.globalAlpha = 1;
  }

  function end(t) {
    const from = LINES[LINES.length - 1].from; if (t < from) return;
    const l = LINES[LINES.length - 1], [bx, by, bw] = LOGO.box, mark = 104, show = (at) => { g.globalAlpha = smooth(span(t, at, at + 0.35)); };
    show(from); g.save(); g.translate(96, 150); g.scale(mark / bw, mark / bw); g.translate(-bx, -by); g.fillStyle = light.ink; g.fill(logo); g.restore();
    text(g, 'CXTHub', 96 + mark + 24, 150 + mark * 0.73, { size: 88, track: -3, color: light.ink });
    show(from + 0.2); text(g, l.left, mid - 40, 570, { size: 84, track: -2.8, color: light.ink, align: 'right' }); show(from + 0.7); text(g, l.right, mid + 40, 570, { size: 84, track: -2.8, color: dark.ink });
    show(from + 1.1); text(g, 'cxthub.io', 96, 920, { size: 52, track: -1.3, color: light.ink }); text(g, 'Git-native \u00b7 Open-source CLI \u00b7 Self-hostable', mid + 40, 920, { size: 32, track: -0.4, color: dark.inkSoft });
    g.globalAlpha = 1;
  }

  function frame(t) { const x = cut(t); g.globalAlpha = 1; half(t, 'alex', 0, x); half(t, 'mina', x, w); brought(t, x); site(t); end(t); }
  return { frame, END, size: { w, h, stage: h } };
}
