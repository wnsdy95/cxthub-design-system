// The whole film as one function of time.
import { LINES, PACE, SMALL_PRINT, END } from './story.js';
import { makeWindows, STOP } from './windows.js';
import { makeGraph, T } from './graph.js';
import { makeCalendar } from './calendar.js';
import { makePace } from './pace.js';
import { LOGO } from './logo.js';
import { during, inOut, inOutQuint, measure, palette, smooth, span, text, wrap } from './util.js';

export { END };
export function makeFilm(canvas, w, h) {
  const tall = w < h, band = tall ? 250 : 200, size = { w, h, stage: h - band };
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const palettes = { light: palette('light'), dark: palette('dark') }, p = palettes.light;
  const windows = makeWindows(size, palettes), graph = makeGraph(size, palettes, windows), calendar = makeCalendar(size, palettes, graph), pace = makePace(size, palettes, calendar);
  const margin = tall ? 56 : 72, logo = new Path2D(LOGO.path);
  const RISE = PACE.to;

  /** How many pictures one frame is averaged from. Fast motion needs them: without, moving text flickers. */
  function samples(t) {
    if (t < 0.4) return 1;
    if (t < STOP) return 10;
    if (t < T.cut) return 1;
    if (t < T.near + 0.2) return 8;
    if (t < T.pane + 1) return 4;
    if (t > T.pane + 1 && t < T.leave) return 2;
    if (t < T.leave + 2.5) return 6;
    if (t > PACE.from && t < PACE.lost) return 4;
    if (t > RISE - 0.1 && t < RISE + 0.8) return 4;
    return 1;
  }

  function stage(t) {
    g.globalAlpha = 1;
    g.fillStyle = p.paper; g.fillRect(0, 0, w, h);
    if (t > RISE + 0.8) return;
    g.save(); g.beginPath(); g.rect(0, 0, w, size.stage); g.clip();
    if (t < T.cut) windows.draw(g, t);
    else if (t < T.leave + 0.7) graph.draw(g, t);
    if (t >= PACE.from) pace.draw(g, t);
    else if (t >= T.leave) calendar.draw(g, t);
    g.restore();
  }

  function lines(t) {
    const style = { size: tall ? 56 : 62, track: tall ? -1.6 : -1.8, color: p.ink };
    let x = margin, y = 0;
    const captions = LINES.filter((l) => !l.scene);
    captions.forEach((l, i) => {
      if (t < l.from || t >= l.to) { if (l.add ? false : t >= l.from) { x = margin; } }
      if (!l.add) { x = margin; y = 0; }
      const shown = during(t, l.from, l.to, 0.18, 0.12), rows = [];
      let line = '';
      for (const word of l.text.split(' ')) {
        const next = line ? `${line} ${word}` : word;
        if (x + measure(g, next, style) > w - margin && (line || x > margin)) { rows.push([line, x, y]); line = word; x = margin; y += 1; } else line = next;
      }
      rows.push([line, x, y]);
      x += measure(g, `${line} `, style);
      if (shown <= 0) return;
      g.globalAlpha = shown;
      const two = tall;
      for (const [words, xx, n] of rows) if (words) text(g, words, xx, size.stage + (two ? 104 + n * 68 : 122), style);
    });
    g.globalAlpha = 1;
  }

  function why(t) {
    const [head, ...L] = LINES.filter((l) => l.scene === 'why'), fade = 1 - smooth(span(t, head.to - 0.25, head.to));
    if (fade <= 0) return;
    const show = (at) => { g.globalAlpha = smooth(span(t, at, at + 0.3)) * fade; };
    const x = margin, right = w - margin, at = L[1].from;
    show(head.from);
    const style = { size: tall ? 54 : 62, track: -1.7, color: p.ink };
    wrap(g, head.text, right - x, style).forEach((words, i) => text(g, words, x, (tall ? 130 : 150) + i * 64, style));
    show(L[0].from);
    const calm = smooth(span(t, at - 0.2, at + 0.2)); // the lower number steps back when the higher one comes
    g.fillStyle = p.ink; g.fillRect(x, tall ? 290 : 208, right - x, 2);
    for (const [color, a] of [[p.inkSoft, 1], [p.ink, 1 - calm]]) {
      show(L[0].from); g.globalAlpha *= a;
      text(g, 'With scores and summaries', x, tall ? 362 : 332, { size: tall ? 44 : 62, track: -1.6, color });
      text(g, '34.9%', right, tall ? 500 : 332, { size: tall ? 130 : 120, track: -6, color, align: 'right' });
    }
    // The number the scene is about: a field of ink that opens on the beat, and the figure as large as it can be in there.
    const open = inOutQuint(span(t, at - 0.3, at + 0.15)), top = tall ? 560 : 388, high = tall ? 360 : 340, big = tall ? 290 : 350;
    if (open > 0) {
      g.save(); g.globalAlpha = fade; g.beginPath(); g.rect(x, top, (right - x) * open, high); g.clip();
      g.fillStyle = p.ink; g.fillRect(x, top, right - x, high);
      text(g, 'With the raw record', x + (tall ? 36 : 44), tall ? top + 76 : top + high / 2 + big * 0.36, { size: tall ? 52 : 76, track: -2, color: p.paper });
      text(g, '50.0%', right - (tall ? 36 : 44), tall ? top + high - 44 : top + high / 2 + big * 0.36, { size: big, track: -big * 0.055, color: p.paper, align: 'right' });
      g.restore();
    }
    show(at + 0.4);
    const small = { size: 28, track: -0.2, color: p.inkSoft };
    wrap(g, SMALL_PRINT, right - x, small).forEach((words, i) => text(g, words, x, (tall ? 976 : 782) + i * 38, small));
    show(L[2].from);
    text(g, L[2].text, x, tall ? 1150 : 950, { size: tall ? 52 : 92, track: tall ? -1.6 : -3.2, color: p.ink });
    g.globalAlpha = 1;
  }

  function end(t) {
    const { from } = LINES.at(-1), a = smooth(span(t, from - 0.4, from));
    if (a <= 0) return;
    const [bx, by, bw] = LOGO.box, d = tall ? 190 : 200, x = margin, y = tall ? 330 : 220;
    g.globalAlpha = a;
    g.save(); g.translate(x, y); g.scale(d / bw, d / bw); g.translate(-bx, -by); g.fillStyle = p.ink; g.fill(logo); g.restore();
    text(g, 'CXTHub', x + d + 44, y + d * 0.71, { size: tall ? 150 : 172, track: tall ? -5 : -6, color: p.ink });
    g.globalAlpha = smooth(span(t, from + 0.3, from + 0.6));
    const style = { size: tall ? 50 : 62, track: -1.7, color: p.ink };
    if (tall) { text(g, 'Your coding-agent sessions,', x, y + 330, style); text(g, 'kept with their Git commits.', x, y + 394, style); } else text(g, 'Your coding-agent sessions, kept with their Git commits.', x, y + 360, style);
    g.globalAlpha = smooth(span(t, from + 1.2, from + 1.5));
    g.fillStyle = p.ink; g.fillRect(x, y + (tall ? 480 : 440), w - 2 * margin, 2);
    text(g, 'cxthub.io', x, y + (tall ? 560 : 526), { ...style });
    g.globalAlpha = 1;
  }

  function overlay(t) {
    // The rule over the lines. In scene 9 it goes up and takes the picture away.
    const rise = inOut(span(t, RISE, RISE + 0.7)), y = size.stage * (1 - rise);
    if (rise > 0) { g.fillStyle = p.paper; g.fillRect(0, y, w, h - y); }
    if (rise < 1) { g.fillStyle = p.ink; g.fillRect(0, y - 1, w, 2); }
    if (t > PACE.from && rise < 1) { g.save(); g.beginPath(); g.rect(0, 0, w, y); g.clip(); pace.head(g, t); g.restore(); }
    lines(t); why(t); end(t);
  }

  let sum;
  /** Draws the frame at `t`. `length` is how long a frame lasts; the shutter is open for nine tenths of it. */
  function frame(t, length = 1 / 60, quality = 1) {
    const n = Math.max(1, Math.round(samples(t) * quality));
    if (n === 1) stage(t);
    else {
      sum ??= new Uint16Array(w * h * 4);
      sum.fill(0);
      let data;
      const used = w * size.stage * 4;
      for (let i = 0; i < n; i++) {
        stage(t + ((i + 0.5) / n - 0.5) * 0.9 * length);
        data = g.getImageData(0, 0, w, size.stage);
        const d = data.data;
        for (let j = 0; j < used; j++) sum[j] += d[j];
      }
      const d = data.data, half = n >> 1;
      for (let j = 0; j < used; j++) d[j] = (sum[j] + half) / n;
      g.putImageData(data, 0, 0);
      g.fillStyle = p.paper; g.fillRect(0, size.stage, w, band);
    }
    overlay(t);
  }
  return { frame, END, size };
}
