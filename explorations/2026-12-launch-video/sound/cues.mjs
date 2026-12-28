// Prints when each sound of a film starts, as JSON. The times come from the same files the pictures are drawn from.
//   node sound/cues.mjs handoff
// A cue is [kind, seconds, gain in dB, pan from -1 to 1, what the kind needs: a length, a pitch or an end].
const film = process.argv[2], cues = [], add = (kind, at, gain = 0, pan = 0, more = 0) => cues.push([kind, Number(at.toFixed(3)), gain, pan, more]);

if (film === 'launch') {
  const { T } = await import('../src/graph.js'), { LINES, PACE } = await import('../src/story.js'), eighth = 0.2; // the music has 150 beats a minute
  add('office', 0.2, 0, 0, 28.9); // one typist becomes many, and all stop at once
  for (const [i, at] of [7.75, 10.9, 12.55, 13.9, 18.7, 20.1].entries()) { add('whoosh', at - 0.1, -3 + i, i % 2 ? 0.2 : -0.2, 0.9); add('note', at, -2, 0, i); }
  for (const at of [21.1, 22.3, 23.3]) add('whoosh', at, -4, 0, 0.8);
  for (const [i, at] of [17.5, 18.75, 20.1].entries()) add('keys', at, 0, i % 2 ? 0.3 : -0.3, 0.4);
  add('slice', T.cut, 0); add('boom', T.cut, -7); add('whoosh', T.fly, -1, 0, 2.6);
  // The commits land: a tune in eighth notes that climbs and ends on the beat when the last one is down.
  for (let i = 0; i < 14; i++) add('note', T.landed - (14 - i) * eighth, -5 + i * 0.15, ((i * 7) % 11) / 11 - 0.5, (i >> 1) + (i % 2) * 2);
  add('pair', T.landed, -2, 0, 8);
  add('tick', T.select, 0, -0.3); add('whoosh', T.pane, -6, 0.4, 0.7); add('whoosh', T.leave, -4, 0, 0.8);
  for (let i = 0; i < 8; i++) add('note', 42.3 + i * eighth / 2, -7, i / 8 - 0.5, i); add('pair', 43.1, -4, 0.3, 8); // the days fill in
  PACE.steps.forEach((s, i) => { for (const n of [0, 1, 2]) add('note', s.at + n * eighth, -3 - n, n * 0.3 - 0.3, i + n * 2); }); // ding, dong, dang on the first beat of each bar
  add('boom', PACE.lost, -8); add('whoosh', PACE.lost, -2, 0, 1.4);
  add('whoosh', PACE.from, -5, 0, 0.8); add('whoosh', PACE.to, -4, 0, 0.8); add('chime', LINES.at(-1).from, -2, 0, 5);
  const [, less, more] = LINES.filter((l) => l.scene === 'why').map((l) => l.from); // the lower number, and the one that counts
  add('note', less, -2, -0.2, 1); add('whoosh', more - 0.45, 0, 0, 0.9); add('stamp', more, 1); add('boom', more, -4); add('pair', more, 2, 0, 4); add('pair', more + eighth, -1, 0, 6);
}
if (film === 'handoff') {
  const { COMMITS, CHARGE, RECEIPT, SCREENS, SENT, BROUGHT, PAGE } = await import('../src/handoff-story.js'), side = { alex: -0.35, mina: 0.35 };
  for (const at of [3.4, 11.5, 18.1, 22.2, 28.4]) add('whoosh', at - 0.05, -2, at === 3.4 ? 0.3 : -0.3, 0.8);
  // Lines that are written one right after the other are one person typing, not several at once.
  for (const [lines, who] of [[CHARGE, 'alex'], [RECEIPT, 'mina']]) {
    const spells = [];
    for (const at of lines.filter((l) => l.born !== undefined).map((l) => l.born + 0.1).sort((a, b) => a - b)) {
      const last = spells.at(-1);
      if (last && at < last[1] + 0.1) last[1] = Math.max(last[1], at + 0.45); else spells.push([at, at + 0.45]);
    }
    for (const [from, to] of spells) add('keys', from, 0, side[who], to - from);
  }
  const gone = [...new Set([...CHARGE, ...RECEIPT].filter((l) => l.gone).map((l) => l.gone))];
  for (const at of gone) { add('tick', at, -4, at < 12 ? side.alex : side.mina); add('whoosh', at + 0.7, -5, at < 12 ? side.alex : side.mina, 0.5); }
  for (const s of SCREENS) for (const r of s.ran ?? []) if (r.sha) add('stamp', r.at, -3, side[s.who]); else if (!r.text.startsWith('#')) add('keys', r.at, 0, side[s.who], 0.25);
  for (let i = 0; i < SENT.before; i++) add('note', SENT.from + 0.2 + i * 0.5, -1, -0.5, 1);
  add('note', SENT.change, -1, -0.5, 4); add('chime', 17, -6, 0.4, 3);
  for (const c of COMMITS) add(c.merge ? 'stamp' : 'note', c.at, c.merge ? -2 : -4, side[c.who], c.who === 'alex' ? 2 : 4);
  add('whoosh', BROUGHT.from, 0, -0.2, 0.9); add('whoosh', PAGE.scroll[0], -8, 0, 0.9); add('chime', 33.6, -2, 0, 5);
}
if (film === 'research') {
  const { STEPS } = await import('../src/research-story.js'), pan = (i) => -0.6 + (i / (STEPS.length - 1)) * 1.2;
  for (const [i, at] of [0.5, 1.045, 1.59, 2.135].entries()) add('pair', at, -3, 0, i); // a beat for each new square
  STEPS.forEach((s, i) => { if (s.bad) add('wrong', s.at, 0, pan(i)); else if (s.who === 'Lean') add('chime', s.at, 0, 0.2, 5); else if (s.who === 'commit') add('stamp', s.at, -2, pan(i)); else add('keys', s.at, 0, pan(i), 0.7); });
  add('whoosh', 8.65, -4, 0.3, 0.9); add('whoosh', 10.85, -4, 0.3, 0.8); add('whoosh', 12.7, -7, 0.4, 0.8); add('whoosh', 16.8, -6, 0, 0.8);
  add('keys', 20.4, 0, 0, STEPS.length * 0.28); // the steps are written out one after the other
  add('whoosh', 24.3, -5, 0.3, 0.8); add('whoosh', 25.9, -7, 0.4, 1.1); add('whoosh', 29.4, -5, 0.4, 1.2); add('chime', 30.5, -4, 0.4, 5);
}
console.log(JSON.stringify(cues));
