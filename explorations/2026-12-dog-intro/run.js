// The dog intro. One camera, one canvas: a field of commit lanes that bends up behind the dog like a studio cove, the
// dog's own lane as a solid sheet in the middle of it, and the laptop that sheet becomes. Only the product on the
// laptop's screen and the logo are HTML. draw(t) shows the story at the time t, so it can be scrubbed; the dog's stride
// and the ground it has covered are a second clock, so that it can run on while the story stands still (drive.js).
const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
if ($('t-' + q.get('theme'))) $('t-' + q.get('theme')).checked = true;      // ?theme=light|dark pins it, like the radios

// The timeline, in ms.
const T = { ramp: [1300, 3100], field: [900, 3300], turn: [3500, 5200], grow: [5200, 7000], stop: [7000, 7450], back: [7750, 9750], look: [8300, 9500],
  spin: [9950, 10900], jump: [11050, 12050], move: [12960, 13660], app: [12700, 14500], zoom: [12850, 15100], end: 17000 };
const WALK = 440, SPRINT = 250, FRONT = 360;        // ms per stride
const HOP = [0, 0, 1, .15];                         // how far off the ground each of the four frames of a bound is
const FEET = .88;                                   // where the paws touch the ground in a front-view frame, as a share of its height
const BEND = .306, FLY = .837;                      // the jump: it bends until BEND, flies until FLY, then lands
const TURN_FRAMES = 10, SPIN_FRAMES = 12, RAD = Math.PI / 180, STEP = 4;
const DOG = 132, COVE = { hinge: 1060, r: 700 };     // world units: the dog's frame; where the field has become a wall, and the radius of its bend
const PITCH = 26, GAP = 40, ROAD = 112, LOOP = 12000;                         // from one lane to the next; from the dog's lane to the first of them; the dog's lane, seen from above; the length after which the graph repeats

const pin = $('pin'), canvas = $('stage'), ctx = canvas.getContext('2d'), lid = $('lid'), app = $('app'), badge = $('badge'), probe = $('probe');
const bar = app.querySelector('.a-top'), body = app.querySelector('.a-body');
const stag = [...app.querySelectorAll('[data-r]')];
const unit = (t, [a, b]) => Math.min(1, Math.max(0, (t - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k;
const ease = (x) => x * x * (3 - 2 * x), inout = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, out = (x) => 1 - Math.pow(1 - x, 3),
  back = (x) => 1 + 2.1 * Math.pow(x - 1, 3) + 1.1 * Math.pow(x - 1, 2), push = (x) => x < .5 ? 16 * Math.pow(x, 5) : 1 - Math.pow(-2 * x + 2, 5) / 2;
const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

let sharp = 2;      // device pixels per CSS pixel, at most; lowered once if the device cannot keep up
let W, H, S, small, L, PH, DS, LANDS, lanes, C = {};

// ---- The drawings of the dog: outlines from the sprites, as paths and as points (for the shadow) ----
// The points are worked out from the outline's own curves; asking the browser for points along a path takes it a tenth
// of a second for each drawing.
const art = {};
function drawing(id) {
  if (art[id]) return art[id];
  const p = document.querySelector('#' + id + ' path'), d = p.getAttribute('d'), off = p.getAttribute('transform') ? 160 : 0, path = new Path2D(), pts = [];
  path.addPath(new Path2D(d), new DOMMatrix([1, 0, 0, 1, -off, -off]));
  const put = (x, y, cut) => pts.push([x - off - 256, FEET * 512 - (y - off), cut]);
  let x = 0, y = 0;
  for (const [, cmd, rest] of d.matchAll(/([MLCZ])([^MLCZ]*)/g)) {       // cut: a new piece of the outline starts here
    const n = (rest.match(/-?[\d.]+/g) || []).map(Number);
    if (cmd === 'M') { [x, y] = n; put(x, y, true); for (let i = 2; i < n.length; i += 2) put(x = n[i], y = n[i + 1]); }
    else if (cmd === 'L') for (let i = 0; i < n.length; i += 2) put(x = n[i], y = n[i + 1]);
    else if (cmd === 'C') for (let i = 0; i < n.length; i += 6) { const [a, b, c, e, u, v] = n.slice(i, i + 6);
      for (let k = 1; k <= 3; k++) { const t = k / 3, m = 1 - t; put(m * m * m * x + 3 * m * m * t * a + 3 * m * t * t * c + t * t * t * u, m * m * m * y + 3 * m * m * t * b + 3 * m * t * t * e + t * t * t * v); } x = u; y = v; }
  }
  return art[id] = { path, pts };
}

// The gait at a moment of the story: ms per stride, ground per stride, and how much of its speed is left as it brakes.
function gait(t) {
  const k = ease(unit(t, T.ramp)), u = inout(unit(t, T.turn));
  return { stride: mix(mix(WALK, SPRINT, k), FRONT, u), reach: DOG * mix(1.1 + 1.5 * k, 2.1, u), go: 1 - out(unit(t, T.stop)), sprint: k > .45 };
}
// One step of the run: every landing is a commit.
function stride(run, t, ms) {
  const g = gait(t), was = run.phase; run.now += ms; run.phase += ms / g.stride * g.go; run.speed = g.reach / g.stride * g.go; run.dist += run.speed * ms;
  if (Math.floor(run.phase) !== Math.floor(was) && t < T.stop[0]) run.lands.push({ t: run.now, d: run.dist, sprint: g.sprint });
}
// The run as the film has it: at the time t, having played from 0.
const film = (t) => { const i = Math.min(PH.length - 1, Math.floor(t / STEP)); return { now: t, phase: PH[i], dist: DS[i], speed: i ? (DS[i] - DS[i - 1]) / STEP : 0, lands: LANDS }; };

function layout() {
  W = pin.clientWidth; H = pin.clientHeight; small = W < 700; S = Math.min(1.7, Math.max(.72, Math.min(W / 1440, H / 900)));
  const dpr = Math.min(sharp, devicePixelRatio || 1); canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const color = (name) => { probe.style.color = 'var(' + name + ')'; return getComputedStyle(probe).color; };
  C = {}; for (const part of ['stage', 'field', 'dog', 'off', 'sheet', 'mark', 'bezel', 'deck', 'key', 'pad', 'shadow']) C[part] = color('--r-' + part);
  // The laptop at rest, worked back from where it should sit on screen, and the frame the camera ends on.
  const ar = small ? .985 : .62, w = small ? 430 : 640, h = w * ar, hinge = 500, deck = small ? 210 : 300, F = 1800 * S;
  const wide = small ? W * .84 : Math.min(W * .47, H * .78), z1 = F * w / wide, hy = H * (small ? .56 : .565), high = small ? 620 : 480;
  const tw = Math.round(small ? W * .92 : Math.min(W * .84, (H - 120) / ar)), z2 = F * w / tw, cy = small ? H * .47 : 60 + tw * ar / 2, bz = small ? 3 : 5;
  L = { w, h, hinge, deck, F, z1, z2, high, cy1: hy - wide * ar / 2, cy2: cy, bz: bz * w / tw, aw: tw - 2 * bz };

  // The film's run, worked out ahead.
  const n = Math.ceil(T.end / STEP) + 2, run = { now: 0, phase: 0, dist: 0, speed: 0, lands: LANDS = [] }; PH = new Float32Array(n); DS = new Float32Array(n);
  for (let i = 1; i < n; i++) { stride(run, i * STEP, STEP); PH[i] = run.phase; DS[i] = run.dist; }
  // The field: a graph in the system's terms. Two lanes in three run through; the third is a branch that leaves its
  // neighbour and is merged back. A commit is a dot, a merge a ring around a dot. Positions are along the ground,
  // and the whole graph repeats, so there is no end to it.
  const count = Math.min(64, Math.ceil(W / 2 / (.62 * S) / PITCH) + 1); lanes = [];
  for (const side of [-1, 1]) for (let c = 1; c <= count; c++) {
    const lane = { side, c, main: side < 0 && c === 1, runs: [], dots: [], rings: [] }, r = (i) => hash(side * c * 3.7, i + 1);
    if (c % 3 === 0) {
      for (let y = 900 * r(0), i = 1; y < LOOP - 1000; i++) { const len = 320 + 560 * r(i); lane.runs.push([y, y + len]); lanes[lanes.length - 1].rings.push(y);
        for (let d = y + 130 + 120 * r(i + .3); d < y + len - 90; d += 130 + 260 * r(i + d % 7)) lane.dots.push(d); y += len + 260 + 620 * r(i + .7); }
    } else { lane.runs.push(null); for (let y = 400 * r(0), i = 1; y < LOOP - 90; i++) { lane.dots.push(y); y += 170 + 520 * r(i) * r(i + .5) + 60 * c / count; } }
    lane.alpha = lane.main ? 1 : .13 + .5 * Math.exp(-(c - 1) / 12);
    lanes.push(lane);
  }
  for (const lane of lanes) { const again = (list, move) => list.flatMap((e) => [-LOOP, 0, LOOP].map((o) => move(e, o)));
    if (lane.runs[0]) lane.runs = again(lane.runs, (e, o) => [e[0] + o, e[1] + o]); lane.dots = again(lane.dots, (e, o) => e + o); lane.rings = again(lane.rings, (e, o) => e + o); }
}

// ---- The camera ----
let cam, dog;      // dog: where it was last drawn, for the copy of it that runs over the headline
function camera(c) { cam = { ...c, s: Math.sin(c.th * RAD), c: Math.cos(c.th * RAD) }; cam.d = -c.dist * cam.c; cam.h = c.dist * cam.s + c.high;
  cam.near = Math.max(-3000, cam.d - (cam.h * cam.s - 16) / Math.max(cam.c, .001)); }      // the ground nearest the viewer that is still in front of the lens
function project(X, d, h) {
  const a = d - cam.d, b = h - cam.h, z = Math.max(12, a * cam.c - b * cam.s), k = cam.F / z;
  return [W / 2 + X * k, cam.y - (a * cam.s + b * cam.c) * k, k];
}
// A sheet lies on the ground, then bends up by `turn` along an arc of radius r that ends at `hinge`. s is the way along it.
function sheet(hinge, r, turn) {
  const g = hinge - r, sn = Math.sin(turn), cs = Math.cos(turn), arc = r * turn;
  const at = (s) => { if (s <= g || turn < 1e-4) return [s, 0]; const e = s - g; if (e < arc) { const a = e / r; return [g + r * Math.sin(a), r * (1 - Math.cos(a))]; } const o = e - arc; return [g + r * sn + o * cs, r * (1 - cs) + o * sn]; };
  // Straight in space is straight on screen, so a line needs points only at its ends and along the arc.
  const steps = (from, to) => { const o = [from]; if (turn > 1e-4) for (let i = 0; i <= 18; i++) { const s = g + arc * i / 18; if (s > from && s < to) o.push(s); } o.push(to); return o; };
  return { at, steps, g, up: g + arc, on: (X, s) => { const p = at(s); return project(X, p[0], p[1]); } };
}
function edge(sh, want, lo, hi) { for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; sh.on(0, m)[1] > want ? (lo = m) : (hi = m); } return (lo + hi) / 2; }    // the s at which the sheet crosses a height on screen
function ribbon(sh, from, to, x, w, path) {
  const ss = sh.steps(from, to), X = typeof x === 'function' ? x : () => x;
  ss.forEach((s, i) => { const p = sh.on(X(s) - w / 2, s); i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1]); });
  for (let i = ss.length - 1; i >= 0; i--) { const p = sh.on(X(ss[i]) + w / 2, ss[i]); path.lineTo(p[0], p[1]); }
  path.closePath();
}
function disc(sh, X, s, r, stretch, path, hole) {      // a circle on the sheet, drawn out along it by speed
  const c = sh.on(X, s); if (c[1] < -40 || c[1] > H + 60 || c[0] < -40 || c[0] > W + 40) return;
  const a = sh.on(X + r, s), b = sh.on(X, s + r), ax = a[0] - c[0], ay = a[1] - c[1], bx = b[0] - c[0], by = b[1] - c[1], n = c[2] * r > 5 ? 32 : 16, dir = hole ? -1 : 1;
  for (let i = 0; i < n; i++) { const th = dir * i / n * 2 * Math.PI, u = Math.cos(th), v = Math.sin(th), e = v + Math.sign(v) * stretch / r / 2 * (Math.abs(v) > .02 ? 1 : 0); const x = c[0] + ax * u + bx * e, y = c[1] + ay * u + by * e; i ? path.lineTo(x, y) : path.moveTo(x, y); }
  path.closePath();
}
const fill = (path, color, alpha = 1, rule) => { if (alpha <= 0) return; ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.fill(path, rule || 'nonzero'); ctx.globalAlpha = 1; };

function draw(t, run = film(t)) {
  const { now, speed } = run, dist = run.dist % LOOP, p = run.phase % 1;
  const v = unit(t, T.turn), u = inout(v), grow = ease(unit(t, T.grow)), stop = unit(t, T.stop), b = unit(t, T.back), sp = unit(t, T.spin), j = unit(t, T.jump),
    pm = inout(unit(t, T.move)), pa = unit(t, T.app), ze = push(unit(t, T.zoom)), lag = ease(unit(t, T.ramp));
  let sprint = false; for (const l of run.lands) if (l.t <= now) sprint = l.sprint;      // the gait changes only at a landing

  // The camera: straight above; down in front of the dog, low; back and up for the laptop, looking level so that the
  // screen stands square; and in, until the screen is the frame.
  const be = inout(unit(b, [.12, .9])), zl = 1 / mix(1 / L.z1, 1 / L.z2, ze), high = mix(L.high, L.h * .62, ze), cy = mix(L.cy1, L.cy2, ze);
  const A = { th: 90, dist: 1000, F: 1000 * S * mix(1.12, .92, lag), high: 0, y: H * mix(small ? .3 : .4, .6, lag) }, B = { th: mix(13, 11, grow), dist: mix(560, 440, grow), F: 900 * S, high: 0, y: H * mix(.7, .77, grow) },
    E = { th: 0, dist: zl - L.hinge, F: L.F, high, y: cy + L.F * (L.h / 2 - high) / zl };
  const c = {}; for (const k in A) c[k] = mix(mix(A[k], B[k], k === 'th' ? u : inout(unit(v, [.05, 1]))), E[k], be); camera(c);

  ctx.fillStyle = C.stage; ctx.fillRect(0, 0, W, H);

  // The field.
  const fold = inout(unit(v, [.12, 1])) * 90 * RAD, field = sheet(COVE.hinge, COVE.r, fold), low = edge(field, H + 60, cam.near, 60), top = Math.min(6500, field.up + 5200);
  const wider = b > 0 ? 1 : inout(unit(v, [.18, .95])), broad = 1.06 * W / field.on(0, low)[2];
  const wide = mix(mix(ROAD, small ? 370 : Math.min(broad, 520), wider), L.w, inout(unit(b, [.3, .85])));
  const quiet = mix(1, .42, inout(unit(b, [0, .6]))) * mix(1, .6, ze), stretch = Math.max(0, speed - .35) * 34, half = mix(wide / 2, L.w * .32, inout(unit(b, [0, .6]))) + GAP;
  const buckets = new Map(), edge0 = u < .02 ? (H * .7) / cam.F * cam.dist + 40 : field.up + 1400;
  for (const lane of lanes) {
    const late = T.field[0] + 46 * lane.c, come = ease(unit(t, [late, late + 1500])); if (come <= 0) continue;      // they come after the dog in a wedge, the nearest first, and run on past it
    const X = lane.side * (half + (lane.c - 1) * PITCH), from = mix(edge0, low, come), key = lane.main ? 'main' : Math.round(lane.alpha * 16);
    if (!buckets.has(key)) buckets.set(key, { path: new Path2D(), dots: new Path2D(), alpha: lane.main ? .95 : key / 16 });
    const bk = buckets.get(key), lw = lane.main ? 3 : 1.5, inner = X - lane.side * PITCH;
    for (const r of lane.runs) {
      if (!r) { ribbon(field, from, top, X, lw, bk.path); continue; }
      const s0 = Math.max(from, dist - r[1]), s1 = dist - r[0]; if (s1 < from || s0 > top) continue;
      // a branch: out of its neighbour, along, and back into it
      const a = dist - r[1], z = dist - r[0], bow = (s) => mix(inner, X, ease(Math.min(1, Math.min(s - a, z - s) / 90))), cut = [];
      for (let e = 0; e <= 10; e++) cut.push(a + 9 * e, z - 9 * e); const ss = [...new Set([...cut, ...field.steps(a + 90, z - 90)])].filter((s) => s >= s0 && s <= s1).sort((m, n) => m - n); if (ss.length < 2) continue;
      ss.forEach((s, n) => { const o = field.on(bow(s) - lw / 2, s); n ? bk.path.lineTo(o[0], o[1]) : bk.path.moveTo(o[0], o[1]); });
      for (let n = ss.length - 1; n >= 0; n--) { const o = field.on(bow(ss[n]) + lw / 2, ss[n]); bk.path.lineTo(o[0], o[1]); } bk.path.closePath();
    }
    for (const y of lane.dots) { const s = dist - y; if (s > from && s < top) disc(field, X, s, lane.main ? 5.4 : 3.5, stretch, bk.dots); }
    for (const y of lane.rings) { const s = dist - y; if (s > from && s < top) { disc(field, X, s, 8, 0, bk.dots); disc(field, X, s, 5.8, 0, bk.dots, true); disc(field, X, s, 2.8, 0, bk.dots); } }
  }
  for (const bk of buckets.values()) { fill(bk.path, C.field, bk.alpha * quiet); fill(bk.dots, C.field, Math.min(1, bk.alpha * 1.9) * quiet); }
  // The wall goes up into the page.
  const dark = ctx.createLinearGradient(0, 0, 0, H * .5); dark.addColorStop(0, C.stage); dark.addColorStop(1, C.stage.replace(')', ' / 0)').replace(/rgb\((\d+), (\d+), (\d+)/, 'rgb($1 $2 $3'));
  ctx.globalAlpha = .92 * u; ctx.fillStyle = dark; ctx.fillRect(0, 0, W, H * .5); ctx.globalAlpha = 1;

  // The dog's lane: a broad stripe from above, and once the camera is down a sheet that fills the bottom of the frame. It lets go of the field and
  // comes forward; its far end runs in to the height of a screen, its near end to the depth of a keyboard: a bent
  // sheet, which is the laptop.
  const pull = inout(unit(b, [.02, .62])), own = sheet(mix(COVE.hinge, L.hinge, pull), mix(COVE.r, .5, pull), fold);
  const tip = own.up + mix(5200, L.h, b > 0 ? back(unit(b, [.05, .55])) : 0), near = mix(low, own.g - L.deck, inout(unit(b, [.42, .95]))), skin = unit(b, [.8, 1]);
  const lane = new Path2D(); ribbon(own, near, tip, 0, wide, lane); if (skin < 1) fill(lane, C.sheet);
  // Each landing is a commit on it: it pops, and one ring leaves it.
  const marks = new Path2D(), rings = new Path2D(), fade = 1 - unit(b, [.05, .3]);
  for (const l of run.lands) {
    const age = now - l.t, s = run.dist - l.d; if (age < 0 || s > 5000) continue;
    const a = unit(age, [0, 220]), pop = a < .6 ? mix(0, 1.3, a / .6) : mix(1.3, 1, (a - .6) / .4), r = out(unit(age, [0, 420])), base = mix(11, 13, u);
    disc(own, 0, s, base * pop, stretch * u * .5, marks);
    if (r < 1) { disc(own, 0, s, base * mix(1, 4.4, r), 0, rings); disc(own, 0, s, base * mix(1, 4.4, r) - mix(5, .3, r), 0, rings, true); }
  }
  fill(marks, C.mark, fade); fill(rings, C.mark, fade);
  // The laptop's own parts: a frame round the screen, the lower half, a block of keys and a trackpad.
  if (skin > 0) {
    const face = new Path2D(), base = new Path2D(), keys = new Path2D(), pad = new Path2D(), D = L.deck;
    ribbon(own, own.g, own.up + L.h, 0, L.w, face); { const m = [own.on(-L.w / 2 + L.bz, own.up + L.bz), own.on(L.w / 2 - L.bz, own.up + L.h - L.bz)]; face.rect(m[0][0], m[1][1], m[1][0] - m[0][0], m[0][1] - m[1][1]); }
    ribbon(own, own.g - D, own.g, 0, L.w, base); ribbon(own, own.g - D * .56, own.g - D * .1, 0, L.w * .88, keys); ribbon(own, own.g - D * .94, own.g - D * .64, 0, L.w * .3, pad);
    if (skin === 1) { const glass = new Path2D(), m = [own.on(-L.w / 2 + L.bz / 2, own.up + L.bz / 2), own.on(L.w / 2 - L.bz / 2, own.up + L.h - L.bz / 2)]; glass.rect(m[0][0], m[1][1], m[1][0] - m[0][0], m[0][1] - m[1][1]); fill(glass, pa > .5 ? C.bezel : C.sheet); }
    fill(face, C.bezel, skin, 'evenodd'); fill(base, C.deck, skin); fill(keys, C.key, skin); fill(pad, C.pad, skin);
  }

  // The dog. Which drawing: the camera's drop swaps frames only through its middle.
  const v2 = unit(v, [.2, .8]), f = unit(j, [BEND, FLY]), land = unit(j, [FLY, 1]);
  const id = j > 0 ? 'dog-jump-' + (j < .1 ? 0 : j < BEND ? 1 : f < .18 ? 2 : f < .62 ? 3 : 4)
    : sp > 0 && sp < 1 ? 'dog-spin-' + (6 + Math.round(sp * SPIN_FRAMES)) % SPIN_FRAMES
    : stop >= 1 ? 'dog-look-' + Math.round(7 * unit(t, T.look))
    : stop > 0 ? 'dog-brake-' + (stop < .5 ? 0 : 1)
    : v2 >= 1 ? 'dog-front-' + Math.floor(p * 12) % 12
    : v2 > 0 ? 'dog-turn-' + Math.min(TURN_FRAMES - 1, Math.floor(v2 * TURN_FRAMES))
    : (sprint ? 'dog-sprint-' : 'dog-top-') + Math.floor(p * 8) % 8;
  // The turn is a real circle on the ground: away first, round to the right and back. The jump is a bend with a step back, a take-off
  // that is fastest at the start, and an arc into the middle of the screen.
  const th = 2 * Math.PI * sp, kd = L.F / (L.z1 - L.hinge), r = Math.min(150, (W / 2 / kd - DOG * .55) / 2), hop = sp > 0 && sp < 1 ? HOP[Math.round(sp * SPIN_FRAMES) % 4] : 0;
  const jj = 1 - Math.pow(1 - f, 2.6), into = L.h * .5, size = mix(mix(DOG * 1.18, DOG, u), into, jj), bow = Math.sin(Math.PI * unit(j, [0, BEND + .04]));
  const X = r * (1 - Math.cos(th)), at = mix(r * .95 * Math.sin(th), L.hinge - 6, jj) - 46 * bow * (1 - jj), up = f > 0 ? mix(0, L.h / 2 - into * (FEET - .5), jj) + 4 * f * (1 - f) * L.h * .34 : 7 * hop;
  const o = project(X, at, up), k = o[2] * size / 512, foot = mix(.5, FEET, inout(unit(v, [.1, .9])));
  if (land < .5) {
    if (u > .3 && f < 1) {        // the light comes from the wall, so a long flat shadow runs ahead of the dog
      const sh = new Path2D(), q = size / 512, len = mix(.4, 1.5, unit(u, [.3, 1])) * (1 - .4 * be), slant = .5;
      drawing(id).pts.forEach(([x, y, cut]) => { const e = Math.max(0, y) * q, g = project(X + x * q + e * slant + up * .5, Math.max(cam.near + 6, at - e * len - up), 0); cut ? sh.moveTo(g[0], g[1]) : sh.lineTo(g[0], g[1]); });
      sh.closePath(); fill(sh, C.shadow, unit(u, [.3, 1]) * (1 - unit(f, [0, .25])), 'evenodd');
    }
    dog = { id, x: o[0], y: o[1], size: k * 512, road: wide * cam.F / cam.dist };
    ctx.save(); ctx.translate(o[0], o[1]); ctx.scale(k * (1 + .04 * bow), k * (1 - .07 * bow)); ctx.translate(-256, -512 * foot); fill(drawing(id).path, C.off, 1, 'evenodd'); ctx.restore();
    // Figure and ground: where the dog is over its lane it is white, and off it, on the page, it is the page's ink.
    ctx.save(); ctx.clip(lane); ctx.translate(o[0], o[1]); ctx.scale(k * (1 + .04 * bow), k * (1 - .07 * bow)); ctx.translate(-256, -512 * foot); fill(drawing(id).path, C.dog, 1, 'evenodd'); ctx.restore();
  }

  // The screen: rings run out over it as the dog lands.
  const g0 = own.on(-L.w / 2 + L.bz, own.up + L.h - L.bz), g1 = own.on(L.w / 2 - L.bz, own.up + L.bz), gw = g1[0] - g0[0], gh = g1[1] - g0[1], show = j > 0;
  const hit = T.jump[0] + (T.jump[1] - T.jump[0]) * FLY, wave = unit(t, [hit, hit + 900]);
  if (wave > 0 && wave < 1) {
    ctx.save(); ctx.beginPath(); ctx.rect(g0[0], g0[1], gw, gh); ctx.clip(); ctx.strokeStyle = C.mark;
    for (let n = 0; n < 3; n++) { const w = out(unit(wave, [n * .12, .76 + n * .12])); if (w <= 0) continue; ctx.globalAlpha = 1 - w; ctx.lineWidth = mix(14, 1, w) * S; ctx.beginPath(); ctx.arc((g0[0] + g1[0]) / 2, (g0[1] + g1[1]) / 2, gh * mix(.2, .95, w), 0, 7); ctx.stroke(); }
    ctx.restore();
  }
  // On the screen itself, in HTML: the logo, and the product. A white disc opens from the dog's middle and turns it from
  // white on black to black on white: the logo. The disc goes on opening and is the product's page, while the logo goes up to its place in the top bar.
  const ak = gw / L.aw, ah = gh / ak, big = ah * .62, slot = small ? 24 : 28, bs = mix(big, slot, pm);
  lid.style.cssText = 'left:' + g0[0] + 'px;top:' + g0[1] + 'px;width:' + L.aw + 'px;height:' + ah + 'px;transform:scale(' + ak + ');visibility:' + (show ? 'visible' : 'hidden');
  const open = land < .62 ? mix(0, 54, out(land / .62)) : mix(54, 50, ease((land - .62) / .38));
  badge.style.cssText = 'width:' + bs + 'px;height:' + bs + 'px;left:' + mix((L.aw - big) / 2, small ? 12 : 24, pm) + 'px;top:' + (mix((ah - big) / 2, small ? 8 : 12, pm) - Math.sin(Math.PI * pm) * ah * .05) + 'px;clip-path:circle(' + open + '%)';
  badge.dataset.pose = land < .55 ? 'jump' : 'sit'; badge.lastElementChild.style.transform = 'scale(' + (land < .55 ? 1 : 1 + .06 * Math.sin(Math.PI * unit(t, [hit + 80, hit + 420])) ) + ')';
  const iris = mix(big / 2 - 1, Math.hypot(L.aw, ah) / 2 + 4, inout(unit(pa, [0, .5])));
  app.style.clipPath = 'circle(' + iris + 'px at 50% 50%)'; app.style.visibility = pa > 0 ? 'inherit' : 'hidden';
  bar.style.transform = 'translateY(' + -100 * (1 - out(unit(pa, [.27, .47]))) + '%)'; body.style.opacity = unit(pa, [.36, .5]);
  stag.forEach((e, n) => { const a = out(unit(pa, [.42 + n * .018, .7 + n * .018])); e.style.opacity = a; e.style.transform = 'translateY(' + 16 * (1 - a) + 'px)'; });
}
