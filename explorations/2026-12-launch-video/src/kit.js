// What the demos draw with: computers, the conversations in them, the graph of the commits, the product's own page and the
// end card.
import { LOGO } from './logo.js';
import { clamp, during, inOut, lerp, measure, palette, smooth, span, text, wrap, MONO } from './util.js';

export const load = async (name) => createImageBitmap(await (await fetch(new URL(name, import.meta.url))).blob());

export function makeKit(canvas, w, h) {
  const band = 200, stage = h - band, margin = 72;
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const p = palette('light'), d = palette('dark'), logo = new Path2D(LOGO.path);
  const WIN = { head: 58, pad: 40, line: 56, size: 34 };
  const mono = { size: WIN.size, font: MONO };

  // Where every line of a conversation stands. Nothing scrolls: each one fits its window.
  const lay = (talk, wide) => {
    let y = WIN.head + 22;
    return talk.map((part, i) => {
      const x = part.kind === 'you' ? 138 : part.kind === 'quote' ? 34 : 0, lines = part.text.split('\n').flatMap((row) => wrap(g, row, wide - 2 * WIN.pad - x, mono));
      const block = { ...part, x, y, lines }; y += lines.length * WIN.line + (part.kind === 'tool' && talk[i + 1]?.kind === 'tool' ? 0 : 22);
      return block;
    });
  };
  // A computer: x, y, w and h are its outline, k is how large the words are, and `foot` is the table it stands on.
  const gap = 12, computer = (c) => { const W = (c.w - 2 * gap) / c.k; return { ...c, W, H: (c.h - 2 * gap) / c.k, talk: lay(c.talk, W) }; };
  function drawComputer(c) {
    const mid = c.x + c.w / 2, low = c.y + c.h;
    g.strokeStyle = p.ink; g.fillStyle = p.ink; g.lineWidth = 4;
    g.beginPath(); g.roundRect(c.x, c.y, c.w, c.h, 20); g.stroke();
    if (c.laptop) { g.beginPath(); g.roundRect(c.x - 24, low, c.w + 48, c.foot - low, [0, 0, 18, 18]); g.fill(); g.fillStyle = p.paper; g.fillRect(mid - 80, low, 160, 9); }
    else { g.fillRect(mid - 46, low, 92, c.foot - low); g.fillRect(mid - 150, c.foot - 12, 300, 12); }
    if (c.aside) text(g, `${c.who}\u2019s computer`, c.x, c.foot + c.aside, { size: 40, bold: true, track: -0.8, color: p.ink });
    else text(g, `${c.who}\u2019s computer`, mid, c.foot + 88, { size: 50, bold: true, track: -1.2, color: p.ink, align: 'center' });
  }

  function drawWindow({ who, repository, branch, talk, W, H }, t) {
    g.fillStyle = d.paper; g.fillRect(0, 0, W, H);
    g.fillStyle = d.panel; g.fillRect(0, 0, W, WIN.head);
    text(g, who, WIN.pad, 38, { size: 25, font: MONO, bold: true, color: d.ink });
    text(g, `${repository} / ${branch}`, W - WIN.pad, 38, { size: 25, font: MONO, color: d.inkSoft, align: 'right' });
    for (const part of talk) {
      if (t < part.at) continue;
      let left = Math.ceil(part.text.length * span(t, part.at, part.at + part.over));
      const y0 = part.y, tall = part.lines.length * WIN.line, X = WIN.pad + part.x;
      if (part.kind === 'you') {
        g.fillStyle = d.panel; g.fillRect(0, y0 - 6, W, tall + 12);
        g.fillStyle = d.ink; g.fillRect(WIN.pad, y0 + 7, 104, 42); text(g, who, WIN.pad + 12, y0 + 39, { size: 32, font: MONO, bold: true, color: d.paper });
      }
      if (part.kind === 'quote') { g.fillStyle = d.inkSoft; g.fillRect(WIN.pad, y0 + 4, 4, tall - 8); }
      if (part.kind === 'commit') { g.fillStyle = d.inkSoft; g.fillRect(WIN.pad, y0 + 27, W - 2 * WIN.pad, 2); const wide = measure(g, part.text, { ...mono, bold: true }); g.fillStyle = d.paper; g.fillRect(WIN.pad + 30, y0, W - 2 * WIN.pad - wide - 70 < 40 ? W : wide + 40, 56); text(g, part.text, WIN.pad + 50, y0 + 40, { ...mono, bold: true, color: d.ink }); continue; }
      if (part.kind === 'tool') { text(g, part.name, X, y0 + 40, { ...mono, bold: true, color: d.ink }); text(g, part.text, X + 88 + (part.name.length - 3) * 20.4, y0 + 40, { ...mono, color: d.inkSoft }); continue; }
      if (part.kind === 'code') text(g, part.name, W - WIN.pad, y0 + 40, { ...mono, color: d.inkSoft, align: 'right' });
      const whole = part.lines.join(' '), from = part.mark ? whole.indexOf(part.mark[0]) : 0, to = part.mark ? whole.indexOf(part.mark[1]) + part.mark[1].length : 0, on = part.mark ? smooth(span(t, part.markAt, part.markAt + 0.35)) * (part.markEnd ? 1 - smooth(span(t, part.markEnd, part.markEnd + 0.3)) : 1) : 0;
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

  /** A computer that comes up from below, over what was there, from `at` on. */
  function rise(c, t, at) {
    const y = (stage + 20) * (1 - (1 - (1 - span(t, at, at + 0.7)) ** 4));
    g.fillStyle = p.paper; g.fillRect(0, y, w, h);
    g.save(); g.translate(0, y); drawComputer(c); g.translate(c.x + gap, c.y + gap);
    g.beginPath(); g.roundRect(0, 0, c.W * c.k, c.H * c.k, 10); g.clip(); g.scale(c.k, c.k); drawWindow(c, t); g.restore();
  }

  // The graph as the product draws it: each commit in its branch's lane, and the branches merged into main. `root` is the
  // commit the branches start at, `late` the commits whose points something else brings, at the second `landed`.
  function graph(commits, { rowH, top = (stage - commits.length * rowH) / 2, right = w - margin, indent = 176, people = true, root, late = [], landed = 0 }) {
    const nodeX = (lane) => margin + 24 + lane * 50, nodeY = (i) => top + i * rowH + rowH / 2;
    const edges = commits.flatMap((c, i) => {
      let parent = commits.findIndex((o, j) => j > i && o.lane === c.lane);
      const list = [];
      if (parent < 0 && c.lane) parent = commits.findIndex((o) => o.subject === root);
      if (parent > 0) list.push({ from: parent, to: i, lane: c.lane });
      if (c.merge) list.push({ from: c.merge, to: i, lane: commits[c.merge].lane });
      return list;
    });
    function draw(t) {
      const R = right, X = margin + indent, bend = 20;
      g.lineWidth = 5;
      for (const e of edges) {
        const at = commits[e.to].at, q = smooth(span(t, at - 0.35, at)), x0 = nodeX(commits[e.from].lane), y0 = nodeY(e.from), x1 = nodeX(commits[e.to].lane), y1 = nodeY(e.to);
        if (q <= 0) continue;
        const path = new Path2D(); path.moveTo(x0, y0);
        if (x0 === x1) path.lineTo(x1, y1);
        else if (x1 > x0) { const j = y0 - 34; path.quadraticCurveTo(x0, j, x0 + bend, j); path.lineTo(x1 - bend, j); path.quadraticCurveTo(x1, j, x1, j - bend); path.lineTo(x1, y1); }
        else { path.lineTo(x0, y1 + bend); path.quadraticCurveTo(x0, y1, x0 - bend, y1); path.lineTo(x1, y1); }
        const length = Math.abs(x1 - x0) + Math.abs(y1 - y0) + 10;
        g.setLineDash(q < 1 ? [length * q, length * 2] : []); g.strokeStyle = p.lanes[e.lane]; g.stroke(path);
      }
      g.setLineDash([]);
      commits.forEach((c, i) => {
        const a = smooth(span(t, c.at, c.at + 0.25)), y = top + i * rowH, mid = nodeY(i), x = nodeX(c.lane);
        if (a <= 0) return;
        g.globalAlpha = a;
        g.fillStyle = p.hairline; g.fillRect(margin, y + rowH - 2, R - margin, 2);
        if (!late.includes(i) || t > landed) {
          g.fillStyle = p.lanes[c.lane]; g.beginPath(); g.arc(x, mid, c.merge ? 17 : 13, 0, 7); g.fill();
          if (c.merge) { g.fillStyle = p.paper; g.beginPath(); g.arc(x, mid, 12, 0, 7); g.fill(); g.fillStyle = p.lanes[0]; g.beginPath(); g.arc(x, mid, 6, 0, 7); g.fill(); }
        }
        const name = { size: 37, bold: true, track: -0.8 };
        text(g, c.subject, X, mid + 13, { ...name, color: p.ink });
        if (c.head) {
          const tag = { size: 25, font: MONO, bold: true }, x0 = X + measure(g, c.subject, name) + 24, wide = measure(g, c.head, tag);
          g.strokeStyle = p.ink; g.lineWidth = 2; g.strokeRect(x0, mid - 20, wide + 48, 40);
          g.fillStyle = p.lanes[c.lane]; g.fillRect(x0 + 12, mid - 8, 16, 16); text(g, c.head, x0 + 36, mid + 9, { ...tag, color: p.ink });
        }
        if (people) {
          text(g, c.who, R - 390, mid + 12, { size: 34, color: p.ink });
          text(g, c.session ? '1 segment' : '', R - 220, mid + 12, { size: 34, color: p.ink });
        }
        g.globalAlpha = 1;
      });
    }
    return { draw, nodeX, nodeY, right, indent };
  }

  /** The product's own page, first whole and from `turn` on close. It stands still while the rule uncovers it, and paper
   *  comes between the two views: a page of text that rushes past would flash. */
  function page(t, at, turn, whole, close) {
    const y = stage * (1 - inOut(span(t, at, at + 0.7))), near = t > turn, view = near ? close : whole;
    g.save(); g.beginPath(); g.rect(0, y, w, stage - y); g.clip();
    g.fillStyle = p.paper; g.fillRect(0, y, w, stage);
    g.globalAlpha = near ? smooth(span(t, turn, turn + 0.3)) : 1 - smooth(span(t, turn - 0.25, turn));
    g.imageSmoothingQuality = 'high'; g.drawImage(view, 0, 0, w, (view.height * w) / view.width);
    g.restore();
    g.fillStyle = p.ink; g.fillRect(0, y - 2, w, 2);
  }

  function end(t, at, closing, size) {
    const show = (after) => { g.globalAlpha = smooth(span(t, at + after, at + after + 0.3)); };
    const [bx, by, bw] = LOGO.box, mark = 160, y = 200;
    show(0.1);
    g.save(); g.translate(margin, y); g.scale(mark / bw, mark / bw); g.translate(-bx, -by); g.fillStyle = p.ink; g.fill(logo); g.restore();
    text(g, 'CXTHub', margin + mark + 36, y + mark * 0.71, { size: 138, track: -5, color: p.ink });
    show(0.4); text(g, closing, margin, y + 350, { size, track: -3.2 * (size / 92), color: p.ink });
    show(0.9); g.fillStyle = p.ink; g.fillRect(margin, y + 440, w - 2 * margin, 2);
    text(g, 'cxthub.io', margin, y + 524, { size: 62, track: -1.7, color: p.ink });
    text(g, 'Git-native \u00b7 Open-source CLI \u00b7 Self-hostable', w - margin, y + 520, { size: 40, track: -0.8, color: p.inkSoft, align: 'right' });
    g.globalAlpha = 1;
  }

  /** One frame: the scene above the rule, the line below it, and from `last` on the end card. */
  function compose(t, { scene, lines, note, last, closing, closingSize = 92 }) {
    g.globalAlpha = 1; g.fillStyle = p.paper; g.fillRect(0, 0, w, h);
    g.save(); g.beginPath(); g.rect(0, 0, w, stage); g.clip(); scene(t); g.restore();
    const lift = inOut(span(t, last - 0.5, last + 0.1));
    g.fillStyle = p.paper; g.fillRect(0, stage * (1 - lift), w, h);
    if (lift < 1) { g.fillStyle = p.ink; g.fillRect(0, stage * (1 - lift) - 1, w, 2); }
    for (const l of lines) {
      if (l.scene) continue;
      g.globalAlpha = during(t, l.from, l.to, 0.18, 0.12);
      if (g.globalAlpha > 0) text(g, l.text, margin, stage + 98, { size: 62, track: -1.8, color: p.ink });
    }
    g.globalAlpha = 1 - span(t, last - 0.7, last - 0.5); text(g, note, margin, stage + 158, { size: 28, track: -0.2, color: p.inkSoft });
    if (t > last) end(t, last, closing, closingSize);
    g.globalAlpha = 1;
  }
  return { g, p, d, w, h, stage, margin, gap, WIN, computer, drawComputer, drawWindow, rise, graph, page, compose };
}
