// The demo for researchers: GitHub keeps the versions of a Lean proof, CXTHub keeps how each one came about.
import { ALEX, COMMITS, END, LINES, MINA, NOTE } from './research-story.js';
import { load, makeKit } from './kit.js';
import { inOut, lerp, smooth, span, text } from './util.js';

const open = await load('./research-open.png'), close = await load('./research-close.png');

export function makeFilm(canvas, w, h) {
  const kit = makeKit(canvas, w, h), { g, p, d, stage, margin, gap } = kit;
  const A = kit.computer({ who: 'alex', repository: 'odd-squares', branch: 'odd-square', laptop: true, aside: 52, x: margin + 24, y: 28, w: w - 2 * margin - 48, h: 740, k: 0.82, foot: 800, talk: ALEX });
  const C = kit.computer({ who: 'mina', repository: 'odd-squares', branch: 'main', aside: -6, x: margin, y: 28, w: w - 2 * margin, h: 762, k: 0.82, foot: 856, talk: MINA });
  const graph = kit.graph(COMMITS, { rowH: 142, top: 140, right: 940, indent: 126, people: false, root: 'Set up CXTHub' });

  // The conversation is cut at its commits. Each part goes next to the commit it led to.
  const cuts = A.talk.filter((part) => part.kind === 'commit').map((part) => part.y + 66), left = 1024, k = (w - margin - left) / A.W;
  const parts = [{ from: 0, to: cuts[0], row: 2, mid: 40, leave: 8.9 }, { from: cuts[0], to: cuts[1], row: 1, mid: -26, leave: 8.6 }];

  function scene(t) {
    if (t < 14.4) {
      const here = 1 - smooth(span(t, 8.6, 9.2));
      if (t > 8.7) {
        graph.draw(t);
        const title = { size: 44, bold: true, track: -1.2, color: p.ink };
        g.globalAlpha = smooth(span(t, 9.1, 9.4)); text(g, 'On GitHub: the Lean code', margin, 92, title);
        g.globalAlpha = smooth(span(t, 11.4, 11.7)); text(g, 'On CXTHub: the conversation', left, 92, title);
        g.globalAlpha = 1;
        for (const part of parts) {
          const y = graph.nodeY(part.row), far = smooth(span(t, 11.5, 12));
          if (far > 0) { g.fillStyle = p.ink; g.fillRect(graph.right + 12, y - 2, (left - graph.right - 12) * far, 4); }
        }
      }
      if (here > 0) { g.globalAlpha = here; kit.drawComputer(A); g.beginPath(); g.roundRect(A.x + gap, A.y + gap, A.W * A.k, A.H * A.k, 10); g.fillStyle = d.paper; g.fill(); g.globalAlpha = 1; }
      for (const part of parts) {
        const q = inOut(span(t, part.leave, part.leave + 1.2)), s = lerp(A.k, k, q), tall = part.to - part.from, x = lerp(A.x + gap, left, q), y = lerp(A.y + gap + part.from * A.k, graph.nodeY(part.row) + part.mid - (tall * k) / 2, q);
        g.save(); g.translate(x, y); g.beginPath(); g.roundRect(0, 0, A.W * s, tall * s, q > 0 ? 10 : [part.from ? 0 : 10, part.from ? 0 : 10, 0, 0]);
        if (q > 0) { g.strokeStyle = p.paper; g.lineWidth = 8; g.stroke(); }
        g.clip(); g.scale(s, s); g.translate(0, -part.from); kit.drawWindow(A, t); g.restore();
      }
    }
    if (t >= 13.8 && t < 25) kit.rise(C, t, 13.8);
    if (t >= 24.2 && t < 28.6) kit.page(t, 24.2, 26.3, open, close);
  }
  const frame = (t) => kit.compose(t, { scene, lines: LINES, note: NOTE, last: 28.6, closing: 'Lean checks the proof. CXTHub shows the work.', closingSize: 80 });
  return { frame, END, size: { w, h, stage } };
}
