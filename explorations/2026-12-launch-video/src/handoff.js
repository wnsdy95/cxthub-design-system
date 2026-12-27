// The 30-second demo: alex and mina work on two branches, and later mina's agent finds what alex said.
import { ALEX, COMMITS, END, LINES, MINA, NOTE, RECEIPT } from './handoff-story.js';
import { load, makeKit } from './kit.js';
import { inOut, lerp, smooth, span } from './util.js';

const open = await load('./handoff-open.png'), close = await load('./handoff-close.png');

export function makeFilm(canvas, w, h) {
  const kit = makeKit(canvas, w, h), { g, p, stage, margin } = kit;
  // A laptop for alex and a screen on a stand for mina; C is mina's again, close.
  const A = kit.computer({ who: 'alex', repository: 'checkout-service', branch: 'fix-double-charge', laptop: true, x: 80, y: 60, w: 932, h: 628, k: 0.88, foot: 720, talk: ALEX });
  const B = kit.computer({ who: 'mina', repository: 'checkout-service', branch: 'receipt-email', x: 1084, y: 60, w: 780, h: 540, k: 0.78, foot: 720, talk: RECEIPT });
  const C = kit.computer({ who: 'mina', repository: 'checkout-service', branch: 'retry-timeouts', aside: -6, x: margin, y: 28, w: w - 2 * margin, h: 762, k: 0.95, foot: 856, talk: MINA });
  const OWN = [4, 5], graph = kit.graph(COMMITS, { rowH: 104, root: 'Set up CXTHub', late: OWN, landed: 10 });

  function scene(t) {
    if (t < 10.1) {
      // Each conversation leaves its computer and becomes the point of its commit.
      const q = inOut(span(t, 8.7, 10.0)), here = 1 - smooth(span(t, 8.6, 9));
      if (t > 8.7) graph.draw(t);
      g.fillStyle = p.hairline; g.globalAlpha = here; g.fillRect(0, A.foot, w, 3);
      for (const c of [B, A]) { g.globalAlpha = here; if (here > 0) kit.drawComputer(c); }
      g.globalAlpha = 1;
      [[B, OWN[1]], [A, OWN[0]]].forEach(([c, i]) => {
        const ww = lerp(c.W * c.k, 26, q), hh = lerp(c.H * c.k, 26, q), x = lerp(c.x + c.w / 2, graph.nodeX(COMMITS[i].lane), q), y = lerp(c.y + c.h / 2, graph.nodeY(i), q);
        g.save(); g.translate(x - ww / 2, y - hh / 2);
        g.beginPath(); g.roundRect(0, 0, ww, hh, lerp(10, 13, q)); g.clip();
        g.scale(ww / c.W, hh / c.H); kit.drawWindow(c, t); g.restore();
      });
    } else if (t < 14.4) graph.draw(t);
    if (t >= 13.7 && t < 25) kit.rise(C, t, 13.7);
    if (t >= 24.2 && t < 28.6) kit.page(t, 24.2, 26.1, open, close);
  }
  const frame = (t) => kit.compose(t, { scene, lines: LINES, note: NOTE, last: 28.6, closing: 'Different developers. Same context.' });
  return { frame, END, size: { w, h, stage } };
}
