// The whole film as one function of time.
import { LINES, SMALL_PRINT, END } from './story.js';
import { makeWindows, STOP } from './windows.js';
import { makeGraph, T } from './graph.js';
import { makeCalendar } from './calendar.js';
import { LOGO } from './logo.js';
import { during, inOut, measure, palette, smooth, span, text } from './util.js';

export { END };
export function makeFilm(canvas, w, h) {
  const tall = w < h, band = tall ? 250 : 200, size = { w, h, stage: h - band };
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const palettes = { light: palette('light'), dark: palette('dark') }, p = palettes.light;
  const windows = makeWindows(size, palettes), graph = makeGraph(size, palettes, windows), calendar = makeCalendar(size, palettes, graph);
  const margin = tall ? 56 : 72, logo = new Path2D(LOGO.path);
  const RISE = 46.4, WHY_OUT = 55.2;

  /** How many pictures one frame is averaged from. Fast motion needs them: without, moving text flickers. */
  function samples(t) {
    if (t < 0.4) return 1;
    if (t < STOP) return 10;
    if (t < T.cut) return 1;
    if (t < T.near + 0.2) return 8;
    if (t < T.pane + 1) return 4;
    if (t > T.pane + 1 && t < T.leave) return 2;
    if (t < T.leave + 2.5) return 6;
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
    if (t >= T.leave) calendar.draw(g, t);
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
    const L = LINES.filter((l) => l.scene === 'why'), fade = 1 - smooth(span(t, WHY_OUT - 0.25, WHY_OUT));
    if (fade <= 0) return;
    const x = margin, right = w - margin, big = tall ? 150 : 190, rowsY = tall ? [340, 580] : [300, 540];
    [['Agents given summaries', '34.9%'], ['Agents given the raw record', '50.0%']].forEach(([label, value], i) => {
      const a = smooth(span(t, L[i].from, L[i].from + 0.3)) * fade;
      g.globalAlpha = a;
      g.fillStyle = p.ink; g.fillRect(x, rowsY[i] - (tall ? 170 : 184), right - x, 2);
      const labelStyle = { size: tall ? 44 : 62, track: -1.6, color: p.ink };
      if (tall) text(g, label, x, rowsY[i] - 112, { ...labelStyle });
      else text(g, label, x, rowsY[i], labelStyle);
      text(g, value, right, rowsY[i] + (tall ? 30 : 0), { size: big, track: -big * 0.05, color: p.ink, align: 'right' });
    });
    const s = smooth(span(t, L[1].from + 0.3, L[1].from + 0.6)) * fade;
    g.globalAlpha = s;
    const small = { size: tall ? 24 : 28, track: -0.2, color: p.inkSoft }, y0 = tall ? 700 : 640;
    g.fillStyle = p.ink; g.fillRect(x, y0 - 56, right - x, 2);
    SMALL_PRINT.forEach((words, i) => text(g, words, x, y0 + i * (tall ? 34 : 38), small));
    g.globalAlpha = smooth(span(t, L[2].from, L[2].from + 0.3)) * fade;
    text(g, 'So we keep the raw history. In order.', x, tall ? 980 : 900, { size: tall ? 54 : 92, track: tall ? -1.6 : -3.2, color: p.ink });
    g.globalAlpha = 1;
  }

  function end(t) {
    const a = smooth(span(t, 55.6, 56.0));
    if (a <= 0) return;
    const [bx, by, bw] = LOGO.box, d = tall ? 190 : 200, x = margin, y = tall ? 330 : 220;
    g.globalAlpha = a;
    g.save(); g.translate(x, y); g.scale(d / bw, d / bw); g.translate(-bx, -by); g.fillStyle = p.ink; g.fill(logo); g.restore();
    text(g, 'CXTHub', x + d + 44, y + d * 0.71, { size: tall ? 150 : 172, track: tall ? -5 : -6, color: p.ink });
    g.globalAlpha = smooth(span(t, 56.3, 56.6));
    const style = { size: tall ? 50 : 62, track: -1.7, color: p.ink };
    if (tall) { text(g, 'Your coding-agent sessions,', x, y + 330, style); text(g, 'kept with their Git commits.', x, y + 394, style); } else text(g, 'Your coding-agent sessions, kept with their Git commits.', x, y + 360, style);
    g.globalAlpha = smooth(span(t, 57.0, 57.3));
    g.fillStyle = p.ink; g.fillRect(x, y + (tall ? 480 : 440), w - 2 * margin, 2);
    text(g, 'cxthub.io', x, y + (tall ? 560 : 526), { ...style });
    g.globalAlpha = 1;
  }

  function overlay(t) {
    // The rule over the lines. In scene 8 it goes up and takes the picture away.
    const rise = inOut(span(t, RISE, RISE + 0.7)), y = size.stage * (1 - rise);
    if (rise > 0) { g.fillStyle = p.paper; g.fillRect(0, y, w, h - y); }
    if (rise < 1) { g.fillStyle = p.ink; g.fillRect(0, y - 1, w, 2); }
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
