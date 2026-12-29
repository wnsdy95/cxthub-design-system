// Scene 6: the columns are cut into segments, the segments fly to the commits they made, and one commit is opened.
// The graph, its rows and the open commit follow components/SPEC.md sections 29 and 43, and cxthub's AnchoredGraph.tsx.
import { COMMITS, TALK } from './story.js';
import { clamp, curve, inOut, inOutQuint, lerp, measure, out, rng, smooth, span, text, wrap, MONO, SANS } from './util.js';

export const T = { cut: 29.5, fly: 30.3, landed: 34.3, push: 33.3, near: 35.7, select: 36.1, pane: 36.35, leave: 41.3 };
const HEX = '0123456789abcdef';

/** A slow, even scroll with soft ends: text that moves faster than about a hundred pixels a second flickers. */
const scrollEase = (q) => (q < 0.15 ? (q * q) / 0.3 : q > 0.85 ? 0.85 - (1 - q) ** 2 / 0.3 : q - 0.075) / 0.85;

export function makeGraph(size, palettes, windows) {
  const p = palettes.light, dark = palettes.dark, r = rng(7);
  const tall = size.w < size.h;
  const probe = new OffscreenCanvas(8, 8).getContext('2d');

  // ---------------------------------------------------------------- rows, in the product's own pixels
  let y = 0, day = 27, hour = 16;
  const rows = COMMITS.map((commit, i) => {
    const tags = Boolean(commit.heads || commit.pull);
    if (!commit.day) { hour -= 1 + Math.floor(r() * 3); if (hour < 9 || (i < 14 && i % 3 === 0)) { hour = 17 - Math.floor(r() * 3); day -= i < 14 ? 2 : 1; } }
    else { day = Number(commit.day.slice(3, 5)); hour = Number(commit.day.slice(6, 8)); }
    const row = { ...commit, tags, y, h: tags ? 103 : 77,
      sha: commit.sha ?? Array.from({ length: 10 }, () => HEX[Math.floor(r() * 16)]).join(''),
      day: commit.day ?? `12-${day} ${String(hour).padStart(2, '0')}:${String(Math.floor(r() * 60)).padStart(2, '0')}`,
      agent: commit.id === 'sel' || r() < 0.6 ? 'Claude Code' : 'Codex' };
    y += row.h;
    return row;
  });
  const at = new Map(rows.map((row, i) => [row.id, i])), selected = at.get('sel');
  const edges = [];
  rows.forEach((row, i) => {
    let parent = row.base ? at.get(row.base) : rows.findIndex((o, j) => j > i && o.lane === row.lane);
    if (parent < 0) parent = undefined;
    edges.push({ child: i, parent, lane: row.lane, kind: row.base ? 'base' : 'line' });
    if (row.merge) edges.push({ child: i, parent: at.get(row.merge), lane: rows[at.get(row.merge)].lane, kind: 'merge' });
  });
  // Up to which lane each row draws: its text starts beside that one.
  rows.forEach((row, i) => { row.lanes = Math.max(row.lane, ...edges.filter((e) => e.child <= i && (e.parent ?? 99) >= i && !(e.kind !== 'merge' && e.child === i && e.lane !== row.lane)).map((e) => e.lane)); });

  // ---------------------------------------------------------------- the camera of this scene
  // k is the size of a product pixel; the selected row stands at `sy`; `rail` is the left edge of the graph.
  const near = tall ? 1.9 : 1.72, wide = tall ? 1 : 0.86;
  const kAt = curve([[T.fly, Math.log(wide * 0.94)], [T.push, Math.log(wide)], [T.near, Math.log(near)], [T.leave, Math.log(near * 1.02)], [T.leave + 1.3, Math.log(1.1)]]);
  const wideW = Math.min(size.w * 0.9, 1320), listW = tall ? size.w : Math.round(size.w * 0.45);
  const view = (t) => {
    const k = Math.exp(kAt(t)), q = clamp((k - wide) / (near - wide)), pane = inOut(span(t, T.pane, T.pane + 0.75)) * (1 - inOut(span(t, T.leave, T.leave + 0.6)));
    const left = lerp((size.w - wideW) / 2, 0, q), full = lerp((size.w + wideW) / 2, size.w, q);
    const right = tall ? full : lerp(full, listW, pane);
    const row = rows[selected], sy = tall ? lerp(size.stage * 0.3, size.stage * 0.13, q) : lerp(size.stage * 0.5, size.stage * 0.44, q);
    return { k, q, pane, left, right, top: sy - (row.y + row.h / 2) * k };
  };
  const laneX = (v, lane) => v.left + lerp(26, 20 * near, v.q) * (lane + 1) * (v.k < wide ? 1 : 1);
  const nodeY = (v, i) => v.top + (rows[i].y + 25) * v.k;

  // ---------------------------------------------------------------- segments: which column part goes to which commit
  const cols = windows.columns(), pieces = [], middle = size.w / 2;
  // Only commits near the frame are seen; the others take theirs outside it.
  const order = [];
  rows.forEach((row, i) => { const share = i === selected ? 1 : Math.abs(i - selected) < 4 ? 4 + (i % 3) : 5 + Math.floor(r() * 4); for (let n = 0; n < share; n++) order.push(i); });
  const slots = [];
  cols.forEach((col, c) => {
    const parts = 3 + Math.floor(r() * 2), marks = [0];
    for (let n = 1; n < parts; n++) marks.push((n + (r() - 0.5) * 0.6) / parts);
    marks.push(1);
    for (let n = 0; n < parts; n++) slots.push({ x: col.x, w: col.w, y: marks[n] * size.stage, h: (marks[n + 1] - marks[n]) * size.stage, c, first: n === 0, last: n === parts - 1 });
  });
  // The picture clears from the bottom up: the oldest commits take the lowest parts, and take them first.
  const shuffled = slots.map((s) => ({ s, key: s.y + s.h / 2 + (r() - 0.5) * size.stage * 0.3 })).sort((a, b) => b.key - a.key).map(({ s }) => s);
  order.sort((a, b) => b - a);
  // On the narrow frame there are fewer parts than places; the commit that is opened always gets its one.
  const chosen = Math.floor(((order.indexOf(selected) + 0.5) / order.length) * shuffled.length);
  shuffled.forEach((slot, n) => {
    const row = n === chosen ? selected : order[Math.floor((n / shuffled.length) * order.length)];
    const go = T.fly + (n / shuffled.length) * 1.9 + r() * 0.45;
    pieces.push({ ...slot, row, go, over: 1.05 + r() * 0.25, far: Math.abs(slot.x - middle) / size.w });
  });
  rows.forEach((row, i) => {
    const mine = pieces.filter((q) => q.row === i);
    row.lands = mine.length ? Math.min(...mine.map((q) => q.go + q.over)) : T.fly + 1.2 + ((rows.length - i) / rows.length) * 1.9;
    row.segments = i === selected ? 1 : Math.max(1, mine.length);
  });

  let shot;
  function snapshot() {
    if (shot) return shot;
    shot = new OffscreenCanvas(size.w, size.stage);
    windows.draw(shot.getContext('2d', { willReadFrequently: true }), 29.4);
    return shot;
  }

  // ---------------------------------------------------------------- drawing
  function trace(v, e) {
    const c = rows[e.child], from = rows[e.parent], path = new Path2D(), k = v.k, bend = Math.min(10 * k, 14 + 4 * v.q);
    const x0 = laneX(v, c.lane), y0 = nodeY(v, e.child);
    if (e.parent === undefined) { path.moveTo(x0, v.top + (y + 400) * k); path.lineTo(x0, y0); return { path, length: Math.abs(v.top + (y + 400) * k - y0) }; }
    const x1 = laneX(v, from.lane), y1 = nodeY(v, e.parent);
    path.moveTo(x1, y1);
    if (Math.abs(x0 - x1) < 0.5) path.lineTo(x0, y0);
    else if (e.kind === 'merge') { const s = Math.sign(x1 - x0); path.lineTo(x1, y0 + bend); path.quadraticCurveTo(x1, y0, x1 - s * bend, y0); path.lineTo(x0, y0); }
    else { const s = Math.sign(x0 - x1), j = y1 - 13 * k; path.lineTo(x1, y1 - 3 * k); path.quadraticCurveTo(x1, j, x1 + s * Math.min(bend, 10 * k), j); path.lineTo(x0 - s * bend, j); path.quadraticCurveTo(x0, j, x0, j - bend); path.lineTo(x0, y0); }
    return { path, length: Math.abs(y1 - y0) + Math.abs(x1 - x0) };
  }

  function drawLines(g, v, t, colors, fade) {
    g.lineWidth = lerp(3, 2 * near, v.q); g.lineCap = 'butt';
    for (const pass of ['merge', 'base', 'line']) for (const e of edges) {
      if (e.kind !== pass) continue;
      const start = e.parent === undefined ? T.fly + 0.9 : rows[e.parent].lands, end = Math.max(start + 0.3, rows[e.child].lands);
      const q = smooth(span(t, start, end));
      if (q <= 0) continue;
      const { path, length } = trace(v, e);
      g.strokeStyle = colors[e.lane]; g.globalAlpha = fade;
      if (q < 1) g.setLineDash([length * q, length * 3]); else g.setLineDash([]);
      g.stroke(path);
    }
    g.setLineDash([]); g.globalAlpha = 1;
  }

  function drawNode(g, v, i, color, ground, scale, on) {
    const row = rows[i], x = laneX(v, row.lane), yy = nodeY(v, i), size1 = Math.max(v.k, 1.35) * scale;
    g.fillStyle = color;
    if (row.merge) {
      const R = 6.5 * size1;
      g.beginPath(); g.arc(x, yy, R, 0, 7); g.fill();
      g.fillStyle = ground; g.beginPath(); g.arc(x, yy, R - 2 * size1, 0, 7); g.fill();
      g.fillStyle = color; g.beginPath(); g.arc(x, yy, 2.5 * size1, 0, 7); g.fill();
      const mx = x + 7 * size1, my = yy - 7 * size1, m = 2.5 * size1;
      g.beginPath(); g.moveTo(mx, my - m); g.lineTo(mx + m, my); g.lineTo(mx, my + m); g.lineTo(mx - m, my); g.fill();
    } else { g.beginPath(); g.arc(x, yy, (on ? 5.5 : 4.5) * size1, 0, 7); g.fill(); }
  }

  function drawRowText(g, v, i, c, colors) {
    const row = rows[i], k = v.k, X = Math.max(laneX(v, row.lanes) + lerp(26, 20 * near, v.q) + 6 * k, 0), R = v.right - 20 * k, Y = v.top + row.y * k;
    const f = (px, more) => ({ size: px * k, ...more });
    text(g, row.subject, X, Y + 31 * k, f(14, { bold: true, track: -0.2 * k, color: c.ink }));
    text(g, row.sha, R, Y + 31 * k, f(11, { font: MONO, color: c.soft, align: 'right' }));
    let line = 16 + 20 + 8;
    if (row.tags) {
      let x = X;
      const label = (words, bold, swatch) => {
        const style = f(11, { font: MONO, bold }), w = measure(g, words, style) + (10 + (swatch ? 12 : 0)) * k;
        g.strokeStyle = c.ink; g.lineWidth = k; g.strokeRect(x + k / 2, Y + (line + 0.5) * k, w, 17 * k);
        if (swatch) { g.fillStyle = swatch; g.fillRect(x + 5.5 * k, Y + (line + 5.5) * k, 7 * k, 7 * k); }
        text(g, words, x + (5.5 + (swatch ? 12 : 0)) * k, Y + (line + 13) * k, { ...style, color: c.ink });
        x += w + 5 * k;
      };
      for (const head of row.heads ?? []) label(head, true, colors[row.lane]);
      if (row.pull) label(`Squash-merged #${row.pull} \u00b7 ${row.count} commit${row.count > 1 ? 's' : ''}`, false);
      line += 26;
    }
    text(g, `${row.who} \u00b7 ${row.day}`, X, Y + (line + 12) * k, f(12, { color: c.soft }));
    const held = `${row.segments} segment${row.segments > 1 ? 's' : ''}`, tool = row.agent === 'Codex' ? 'Codex' : 'Claude Code on a computer';
    text(g, tool, R, Y + (line + 11.5) * k, f(11, { color: c.ink, align: 'right' }));
    text(g, held, R - measure(g, tool, f(11)) - 12 * k, Y + (line + 11.5) * k, f(11, { color: c.ink, align: 'right' }));
  }

  function drawPieces(g, v, t) {
    const image = snapshot();
    for (const q of pieces) {
      const near1 = 1 - q.far * 2, open = smooth(span(t, T.cut + (1 - near1) * 0.25, T.cut + 0.35 + (1 - near1) * 0.25));
      const f = span(t, q.go, q.go + q.over);
      if (f >= 1) continue;
      const row = rows[q.row], tx = laneX(v, row.lane), ty = nodeY(v, q.row), d = 9 * Math.max(v.k, 1.35);
      const gap = 7 * open, x0 = q.x + q.w / 2, y0 = q.y + q.h / 2;
      // It gets small where it stands and only then flies: large dark parts that cross light gaps flash.
      const shrink = inOut(clamp(f / 0.5)), fly = span(f, 0.24, 1), mx = inOutQuint(fly), my = inOut(fly);
      const w = lerp(q.w, d, shrink), h = lerp(q.h - (q.first ? 0 : gap) - (q.last ? 0 : gap), d, shrink);
      const x = lerp(x0, tx, mx), yy = lerp(y0, ty, my), tint = smooth(span(f, 0.08, 0.4));
      if (yy < -h || yy > size.stage + h) continue;
      if (tint < 1) g.drawImage(image, q.x, q.y, q.w, q.h, x - w / 2, yy - h / 2, w, h);
      if (tint > 0) {
        g.globalAlpha = tint; g.fillStyle = p.lanes[row.lane];
        const round = (Math.min(w, h) / 2) * smooth(span(f, 0.45, 0.95));
        g.beginPath(); g.roundRect(x - w / 2, yy - h / 2, w, h, round); g.fill();
        g.globalAlpha = 1;
      }
    }
  }

  // ---------------------------------------------------------------- the open commit
  const paneW = tall ? size.w / near : (size.w - listW) / near;
  const body = { size: 14, track: -0.2 }, inner = paneW - 48, measureW = Math.min(inner, 560);
  const talk = [['user', TALK.ask], ['Claude', TALK.finding], ['user', TALK.choice], ['Claude', TALK.answer], ['Claude', TALK.done]].map(([who, words]) => ({ who, lines: wrap(probe, words, measureW, body) }));

  function drawPane(g, v, t) {
    if (v.pane <= 0) return;
    // It comes in from the right. On the narrow frame that would push whole paragraphs up the screen, line after line, and
    // flicker: there the text stands still and the edge above it moves.
    const k = near, row = rows[selected], still = tall ? view(Math.min(t, T.leave)) : v, under = still.top + (row.y + row.h) * still.k;
    const X0 = tall ? 0 : size.w - (size.w - listW) * v.pane, Y0 = tall ? lerp(size.stage, under, v.pane) : 0;
    const scroll = 170 * scrollEase(span(t, T.pane + 0.9, T.leave - 0.4));
    g.save();
    g.beginPath(); g.rect(X0, Y0, size.w, size.stage); g.clip();
    g.fillStyle = p.paper; g.fillRect(X0, Y0, size.w, size.stage);
    g.translate(X0, tall ? under : 0); g.scale(k, k);
    const rule = (yy, color = p.ink, x0 = 0, x1 = paneW) => { g.fillStyle = color; g.fillRect(x0, yy, x1 - x0, 1); };
    const x = 24;
    g.save(); g.translate(0, -scroll);
    text(g, row.subject, x, 36, { size: 20, bold: true, track: -0.6, color: p.ink });
    text(g, row.sha, x, 63, { size: 12, font: MONO, color: p.ink });
    text(g, `alex \u00b7 2026-${row.day}`, x + 86, 63, { size: 13, color: p.inkSoft });
    g.strokeStyle = p.ink; g.lineWidth = 1;
    const tag = (words, bx, by) => { const w = measure(g, words, { size: 11, font: MONO, bold: true }) + 22; g.strokeRect(bx + 0.5, by + 0.5, w, 17); g.fillStyle = p.lanes[row.lane]; g.fillRect(bx + 6, by + 6, 7, 7); text(g, words, bx + 17, by + 13, { size: 11, font: MONO, bold: true, color: p.ink }); };
    tag('retry-queue', x + 232, 50);
    g.fillStyle = p.ink; g.fillRect(x, 84, 152, 30); text(g, 'Fork from this commit', x + 12, 103.5, { size: 13, color: p.paper });
    g.strokeRect(x + 160.5, 84.5, 142, 29); text(g, 'Set as compare base', x + 172, 103.5, { size: 13, color: p.ink });
    rule(130);
    g.fillStyle = p.claude; g.fillRect(x, 154, 6, 6);
    text(g, 'Claude', x + 14, 161, { size: 12, font: MONO, color: p.ink });
    text(g, row.subject, x + 69, 161, { size: 14, bold: true, track: -0.2, color: p.ink });
    text(g, 'Segment 1 of 1   \u00b7   9 commands   \u00b7   12-17 14:03 \u2013 12-17 14:41', x, 184, { size: 12, color: p.inkSoft });
    rule(204);
    for (const [words, xx] of [['Summary at this commit', x], ['About this segment', x + 179]]) {
      g.fillStyle = p.ink; g.beginPath(); g.moveTo(xx + 1, 220); g.lineTo(xx + 7, 224.5); g.lineTo(xx + 1, 229); g.fill();
      text(g, words, xx + 12, 229, { size: 13, bold: true, track: -0.2, color: p.ink });
    }
    rule(245);
    let yy = 290 + 12;
    for (const { who, lines } of talk) {
      yy += 12;
      if (who === 'user') { g.fillStyle = p.ink; g.fillRect(x, yy, 45, 18); text(g, who, x + 8, yy + 13, { size: 12, font: MONO, bold: true, color: p.paper }); }
      else text(g, who, x, yy + 13, { size: 12, font: MONO, bold: true, color: p.ink });
      yy += 26;
      for (const words of lines) { text(g, words, x, yy + 15.5, { ...body, color: p.ink }); yy += 22; }
      yy += 12; rule(yy, p.hairline, x, paneW - x);
    }
    g.restore();
    // The conversation's own bar stays at the top once the rest has gone by.
    const bar = Math.max(0, 246 - scroll);
    g.fillStyle = p.paper; g.fillRect(0, bar, paneW, 45);
    text(g, 'CONVERSATION', x, bar + 27, { size: 11, font: MONO, bold: true, track: 0.4, color: p.ink });
    const seg = [['Conversation only', 128, true], ['Prompts only', 92], ['Everything', 80]];
    let sx = paneW - x - 300;
    g.strokeStyle = p.ink; g.lineWidth = 1; g.strokeRect(sx + 0.5, bar + 8.5, 299, 27);
    for (const [words, w, on] of seg) {
      if (on) { g.fillStyle = p.ink; g.fillRect(sx, bar + 8, w, 28); } else { g.fillStyle = p.ink; g.fillRect(sx, bar + 8, 1, 28); }
      text(g, words, sx + w / 2, bar + 26, { size: 12, bold: on, color: on ? p.paper : p.ink, align: 'center' });
      sx += w;
    }
    rule(bar + 45);
    g.restore();
    g.fillStyle = p.ink; if (tall) g.fillRect(0, Y0, size.w, near); else g.fillRect(X0, 0, near, size.stage);
  }

  function draw(g, t) {
    if (t < T.fly) { drawPieces(g, view(T.fly), t); return; }
    const v = view(t), gone = 1 - smooth(span(t, T.leave, T.leave + 0.55));
    const c = { ink: p.ink, soft: p.inkSoft };
    const on = smooth(span(t, T.select, T.select + 0.12)) * gone;
    // Rows: a rule under each, then the words, once its first segment has landed.
    rows.forEach((row, i) => {
      const a = smooth(span(t, row.lands - 0.05, row.lands + 0.3)) * gone, Y = v.top + row.y * v.k;
      if (a <= 0 || Y > size.stage || Y + row.h * v.k < 0) return;
      g.globalAlpha = a;
      g.fillStyle = p.hairline; g.fillRect(v.left, Y + row.h * v.k - 1, v.right - v.left, Math.max(1, v.k));
      drawRowText(g, v, i, c, p.lanes);
      g.globalAlpha = 1;
    });
    drawLines(g, v, t, p.lanes, gone);
    const nodes = (colors, ground) => rows.forEach((row, i) => {
      const a = span(t, row.lands, row.lands + 0.18);
      if (a <= 0 || t > T.leave) return;
      drawNode(g, v, i, colors[row.lane], ground, 0.6 + 0.4 * out(a), i === selected && on > 0.5);
    });
    nodes(p.lanes, p.paper);
    if (on > 0) {
      // The selected row turns to ink, and its lanes to their colors on ink.
      const row = rows[selected], Y = v.top + row.y * v.k;
      g.save(); g.globalAlpha = on;
      g.beginPath(); g.rect(v.left, Y, v.right - v.left, row.h * v.k); g.clip();
      g.fillStyle = p.ink; g.fillRect(v.left, Y, v.right - v.left, row.h * v.k);
      drawRowText(g, v, selected, { ink: p.paper, soft: p.paper }, p.lanesOnInk);
      g.globalAlpha = on; drawLines(g, v, t, p.lanesOnInk, on);
      drawNode(g, v, selected, p.lanesOnInk[row.lane], p.ink, 1, true);
      g.strokeStyle = p.paper; g.lineWidth = 2 * v.k; g.beginPath(); g.arc(laneX(v, row.lane), nodeY(v, selected), 9.5 * v.k, 0, 7); g.stroke();
      g.restore();
    }
    drawPieces(g, v, t);
    drawPane(g, v, t);
  }

  /** Where the commits stand when the scene leaves, for the calendar to take them over. */
  const nodesAt = (t) => { const v = view(t); return rows.map((row, i) => ({ x: laneX(v, row.lane), y: nodeY(v, i), r: 4.5 * v.k, color: p.lanes[row.lane] })); };
  return { draw, nodesAt };
}
