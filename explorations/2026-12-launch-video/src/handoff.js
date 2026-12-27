// The 30-second demo: alex fixes a bug with an agent, and mina's agent finds what alex said.
import { ALEX, COMMITS, END, LINES, MINA, NOTE } from './handoff-story.js';
import { LOGO } from './logo.js';
import { clamp, during, inOut, lerp, measure, out, palette, smooth, span, text, wrap, MONO } from './util.js';

const picture = await createImageBitmap(await (await fetch(new URL('./handoff-commit.png', import.meta.url))).blob());

export function makeFilm(canvas, w, h) {
  const band = 200, stage = h - band, margin = 72;
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const p = palette('light'), d = palette('dark'), logo = new Path2D(LOGO.path);
  const WIN = { w: w - 2 * margin, h: stage - 80, head: 58, pad: 40, line: 56, size: 34 };
  const mono = { size: WIN.size, font: MONO };

  // Where every line of a conversation stands. Nothing scrolls: each one fits its window.
  const lay = (talk) => {
    let y = WIN.head + 22;
    return talk.map((part, i) => {
      const x = part.kind === 'you' ? 138 : part.kind === 'quote' ? 34 : 0, lines = wrap(g, part.text, WIN.w - 2 * WIN.pad - x, mono);
      const block = { ...part, x, y, lines }; y += lines.length * WIN.line + (part.kind === 'tool' && talk[i + 1]?.kind === 'tool' ? 0 : 22);
      return block;
    });
  };
  const alex = lay(ALEX), mina = lay(MINA);

  function drawWindow(who, talk, t) {
    g.fillStyle = d.paper; g.fillRect(0, 0, WIN.w, WIN.h);
    g.fillStyle = d.panel; g.fillRect(0, 0, WIN.w, WIN.head);
    text(g, who, WIN.pad, 38, { size: 25, font: MONO, bold: true, color: d.ink });
    text(g, 'checkout-service', WIN.w - WIN.pad, 38, { size: 25, font: MONO, color: d.inkSoft, align: 'right' });
    for (const part of talk) {
      if (t < part.at) continue;
      let left = Math.ceil(part.text.length * span(t, part.at, part.at + part.over));
      const y0 = part.y, tall = part.lines.length * WIN.line, X = WIN.pad + part.x;
      if (part.kind === 'you') {
        g.fillStyle = d.panel; g.fillRect(0, y0 - 6, WIN.w, tall + 12);
        g.fillStyle = d.ink; g.fillRect(WIN.pad, y0 + 7, 104, 42); text(g, who, WIN.pad + 12, y0 + 39, { size: 32, font: MONO, bold: true, color: d.paper });
      }
      if (part.kind === 'quote') { g.fillStyle = d.inkSoft; g.fillRect(WIN.pad, y0 + 4, 4, tall - 8); }
      if (part.kind === 'commit') { g.fillStyle = d.inkSoft; g.fillRect(WIN.pad, y0 + 27, WIN.w - 2 * WIN.pad, 2); const wide = measure(g, part.text, { ...mono, bold: true }); g.fillStyle = d.paper; g.fillRect(WIN.pad + 30, y0, wide + 40, 56); text(g, part.text, WIN.pad + 50, y0 + 40, { ...mono, bold: true, color: d.ink }); continue; }
      if (part.kind === 'tool') { text(g, part.name, X, y0 + 40, { ...mono, bold: true, color: d.ink }); text(g, part.text, X + 88, y0 + 40, { ...mono, color: d.inkSoft }); continue; }
      const whole = part.lines.join(' '), from = part.mark ? whole.indexOf(part.mark[0]) : 0, to = part.mark ? whole.indexOf(part.mark[1]) + part.mark[1].length : 0, on = part.mark ? smooth(span(t, part.markAt, part.markAt + 0.35)) : 0;
      let start = 0;
      part.lines.forEach((words, i) => {
        const y = y0 + i * WIN.line, shown = words.slice(0, Math.max(0, left));
        text(g, shown, X, y + 40, { ...mono, color: d.ink });
        // The words that matter turn to dark on light.
        const a = clamp(from - start, 0, words.length), b = clamp(to - start, 0, words.length);
        if (on > 0 && b > a) {
          const x0 = X + measure(g, words.slice(0, a), mono), piece = words.slice(a, b), wide = measure(g, piece, mono);
          g.save(); g.globalAlpha *= on; g.fillStyle = d.ink; g.fillRect(x0 - 5, y + 3, wide + 10, WIN.line - 6); text(g, piece, x0, y + 40, { ...mono, color: d.paper }); g.restore();
        }
        left -= words.length + 1; start += words.length + 1;
      });
    }
  }

  // The commits as the product lists them, four times as large.
  const rowH = 190, listY = (stage - 3 * rowH) / 2, node = { x: margin + 40, y: listY + 62 };
  function drawCommits(t) {
    const a = smooth(span(t, 9.0, 9.5));
    g.globalAlpha = a;
    g.fillStyle = p.ink; g.fillRect(node.x - 2.5, node.y, 5, 2 * rowH);
    COMMITS.forEach(([subject, sha, day, held], i) => {
      const y = listY + i * rowH, X = margin + 110, R = w - margin;
      if (i) { g.beginPath(); g.arc(node.x, node.y + i * rowH, 12, 0, 7); g.fillStyle = p.ink; g.fill(); }
      text(g, subject, X, y + 76, { size: 48, bold: true, track: -1, color: p.ink });
      text(g, sha, R, y + 76, { size: 34, font: MONO, color: p.inkSoft, align: 'right' });
      text(g, `alex \u00b7 ${day}`, X, y + 132, { size: 34, color: p.inkSoft });
      if (i) text(g, held, R, y + 132, { size: 34, color: p.inkSoft, align: 'right' });
      g.fillStyle = p.hairline; g.fillRect(margin, y + rowH - 2, w - 2 * margin, 2);
    });
    g.globalAlpha = smooth(span(t, 10.0, 10.3));
    text(g, COMMITS[0][3], w - margin, listY + 132, { size: 34, bold: true, color: p.ink, align: 'right' });
    g.globalAlpha = 1;
  }

  function scene(t) {
    const top = 40;
    if (t < 10.4) {
      // The window becomes the point of its commit.
      const q = inOut(span(t, 8.7, 10.0));
      if (t > 9) drawCommits(t);
      const ww = lerp(WIN.w, 24, q), hh = lerp(WIN.h, 24, q), x = lerp(w / 2, node.x, q), y = lerp(top + WIN.h / 2, node.y, q);
      g.save(); g.translate(x - ww / 2, y - hh / 2);
      g.beginPath(); g.roundRect(0, 0, ww, hh, 12 * smooth(span(q, 0.7, 1))); g.clip();
      g.scale(ww / WIN.w, hh / WIN.h); drawWindow('alex', alex, t); g.restore();
    } else if (t < 12.6) drawCommits(t);
    if (t >= 10.4 && t < 12.6) { g.fillStyle = p.ink; g.beginPath(); g.arc(node.x, node.y, 12 + 5 * smooth(span(t, 10, 10.3)), 0, 7); g.fill(); }
    if (t >= 12.0 && t < 23.2) {
      const y = lerp(stage + 20, top, out(span(t, 12.0, 12.7)));
      g.fillStyle = p.paper; g.fillRect(0, y - top, w, h);
      g.save(); g.translate(margin, y); drawWindow('mina', mina, t); g.restore();
    }
    if (t >= 22.4 && t < 26.6) {
      // The open commit, first whole and then close on the words that ruled the idea out. The page stands still while the
      // rule uncovers it, and paper comes between the two views: a page of text that rushes past would flash.
      const y = stage * (1 - inOut(span(t, 22.4, 23.1))), close = t > 24, full = picture.width, cw = close ? 1094 : full;
      g.save(); g.beginPath(); g.rect(0, y, w, stage - y); g.clip();
      g.fillStyle = p.paper; g.fillRect(0, y, w, stage);
      g.globalAlpha = close ? smooth(span(t, 24, 24.3)) : 1 - smooth(span(t, 23.75, 24));
      g.imageSmoothingQuality = 'high'; g.drawImage(picture, full - cw, close ? 2262 : 0, cw, (cw * stage) / w, 0, 0, w, stage);
      g.restore();
      g.fillStyle = p.ink; g.fillRect(0, y - 2, w, 2);
    }
  }

  function end(t) {
    const show = (at) => { g.globalAlpha = smooth(span(t, at, at + 0.3)); };
    const [bx, by, bw] = LOGO.box, size = 160, y = 200;
    show(26.7);
    g.save(); g.translate(margin, y); g.scale(size / bw, size / bw); g.translate(-bx, -by); g.fillStyle = p.ink; g.fill(logo); g.restore();
    text(g, 'CXTHub', margin + size + 36, y + size * 0.71, { size: 138, track: -5, color: p.ink });
    show(27.0); text(g, 'Different developers. Same context.', margin, y + 350, { size: 92, track: -3.2, color: p.ink });
    show(27.5); g.fillStyle = p.ink; g.fillRect(margin, y + 440, w - 2 * margin, 2);
    text(g, 'cxthub.io', margin, y + 524, { size: 62, track: -1.7, color: p.ink });
    text(g, 'Git-native \u00b7 Open-source CLI \u00b7 Self-hostable', w - margin, y + 520, { size: 40, track: -0.8, color: p.inkSoft, align: 'right' });
    g.globalAlpha = 1;
  }

  function frame(t) {
    g.globalAlpha = 1; g.fillStyle = p.paper; g.fillRect(0, 0, w, h);
    g.save(); g.beginPath(); g.rect(0, 0, w, stage); g.clip(); scene(t); g.restore();
    const lift = inOut(span(t, 26.1, 26.7));
    g.fillStyle = p.paper; g.fillRect(0, stage * (1 - lift), w, h);
    if (lift < 1) { g.fillStyle = p.ink; g.fillRect(0, stage * (1 - lift) - 1, w, 2); }
    for (const l of LINES) {
      if (l.scene) continue;
      g.globalAlpha = during(t, l.from, l.to, 0.18, 0.12);
      if (g.globalAlpha > 0) text(g, l.text, margin, stage + 98, { size: 62, track: -1.8, color: p.ink });
    }
    g.globalAlpha = 1 - span(t, 25.9, 26.1); text(g, NOTE, margin, stage + 158, { size: 28, track: -0.2, color: p.inkSoft });
    if (t > 26.6) end(t);
    g.globalAlpha = 1;
  }
  return { frame, END, size: { w, h, stage } };
}
