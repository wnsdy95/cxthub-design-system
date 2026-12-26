// The dog intro. "Where the code goes, the context follows." The full stop of that sentence is a commit: it jumps out of
// the line, and the dog runs after it. One dot, one line, one dog, two colors and no cut: the dot draws the line, swallows
// the page, draws a road through the dark, rises as a moon, and is the logo's disc when the dog lands in it.
//
// draw(t) shows the story at the time t, in ms, so it can be scrubbed. The dog's stride and the ground it has covered are
// a second clock, so that it runs on while the page stands still.
const $ = (id) => document.getElementById(id), q = new URLSearchParams(location.search);
if ($('t-' + q.get('theme'))) $('t-' + q.get('theme')).checked = true;      // ?theme=light|dark pins it, like the radios

const T = { hop: [260, 2020], bow: [540, 880], wiggle: [880, 1160], coil: [1160, 1300], spring: [1300, 2060], pace: [1800, 2500], lift: [1980, 2720], near: [1960, 2960], line: [2020, 2460], bars: [3000, 5500],
  gulp: [5500, 6450], fly: [5640, 6110], orbit: [5950, 7150], road: [6500, 7350], tilt: [7100, 9500], climb: [8100, 11000], leap: [11000, 12440], ring: [12140, 13050], move: [13100, 13700], app: [13700, 14850], end: 15900 };
const STRIDE = [510, 430], REACH = 1000;             // ms per stride, at first and at full speed; ground per stride, in the dog's units (dog.js)
const FIT = 1.43;                                    // the logo's units to one of the dog's (Dog.SIT)
const HOP = 1000, STEP = 4, TAU = Math.PI * 2;       // ground from one bounce of the dot to the next: every bounce is a commit
const ROAD = [420, 540], WIND = 460, BENDS = 1500, LANE = 3700;      // the road in the dark: its width (far below us, and behind the dog), how far it swings out, how soon, and the ground from one branch to the next

const pin = $('pin'), canvas = $('stage'), ctx = canvas.getContext('2d', { alpha: false }), app = $('app'), intro = $('intro'), rim = $('rim'), period = $('stop'), seat = $('seat'), title = $('title'), hero = $('hero'), probe = $('probe');
const unit = (t, [a, b]) => Math.min(1, Math.max(0, (t - a) / (b - a))), mix = (a, b, k) => a + (b - a) * k;
const ease = (x) => x * x * (3 - 2 * x), inout = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, out = (x) => 1 - Math.pow(1 - x, 3), into = (x) => x * x * x;
const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

let sharp = 2, W, H, S, small, dark, C, L, PH, DS, FILM;
const logo = new Path2D($('dog-logo').getAttribute('d'));

function layout() {
  W = pin.clientWidth; H = pin.clientHeight; small = matchMedia('(max-width: 800px) and (max-aspect-ratio: 1/1)').matches; S = Math.min(W / 1440, H / 900);
  const dpr = Math.min(sharp, devicePixelRatio || 1); canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const color = (name) => { probe.style.color = 'var(' + name + ')'; return getComputedStyle(probe).color; };
  C = { light: color('--f-light'), dark: color('--f-dark') }; dark = getComputedStyle(probe).colorScheme === 'dark' || color('--color-paper') === C.dark;
  // Where the sentence has its full stop, and the dog its seat, on the first screen.
  const box = pin.getBoundingClientRect(), a = period.getBoundingClientRect(), b = seat.getBoundingClientRect(), slot = $('slot').getBoundingClientRect();
  L = { dot: [a.left + a.width / 2, a.top - box.top + a.height / 2, a.width / 2], sit: [b.left + b.width / 2, b.bottom - box.top, b.height / 470], slot: [slot.left - box.left + slot.width / 2, slot.top - box.top + slot.height / 2, slot.width / 2] };
  L.y = L.sit[1]; L.size = Math.min(1.02, H / 900 * .98, W / (small ? 880 : 1300)); L.lift = small ? [1500, 2260] : T.lift; L.dog = W * (small ? .62 : .6); L.leap = W * (small ? .5 : .47); L.ball = W * (small ? .12 : .2); L.r = 31 * L.size; L.thin = Math.max(5, 11 * L.size);
  L.R = Math.min(H * .34, W * .38); L.my = H * .47;
  letters(box.top);
  // The bars: branches that leave the line, run beside it and come back.
  L.rows = [-1, -2, 1, -3, -4]; L.gap = H * (small ? .115 : .158);
  // The film's own run, worked out ahead.
  const n = Math.ceil(T.end / STEP) + 2, r = { now: 0, phase: 0, dist: 0, mark: null, fork: null }; PH = new Float32Array(n); DS = new Float32Array(n);
  for (let i = 1; i < n; i++) { stride(r, i * STEP, STEP); PH[i] = r.phase; DS[i] = r.dist; } FILM = r;
}
// The letters of the sentence, each where the page has it, so that the canvas can take them over; and the dot's way along
// them: it goes up and steps on a few letters of the first line, "where the code goes", as the bouncing ball of an old
// sing-along does, and comes down on the ground.
function letters(top) {
  const css = getComputedStyle(title), walk = document.createTreeWalker(title, NodeFilter.SHOW_TEXT), at = document.createRange(); L.em = parseFloat(css.fontSize); L.font = css.fontWeight + ' ' + css.fontSize + ' ' + css.fontFamily; L.text = []; ctx.font = L.font;
  const m = ctx.measureText('x'), up = m.fontBoundingBoxAscent / (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent);
  for (let n; (n = walk.nextNode());) if (!n.parentNode.classList.contains('vh')) for (let i = 0; i < n.data.length; i++) { if (!n.data[i].trim()) continue; at.setStart(n, i); at.setEnd(n, i + 1); const r = at.getBoundingClientRect(); L.text.push({ c: n.data[i], x: r.left, w: r.width, y: r.top - top + r.height * up }); }
  const high = Math.min(...L.text.map((g) => g.y)), keys = L.text.filter((g) => g.y < high + 4 && 'acegmnopqrsuvwxyz'.includes(g.c) && g.x > L.ball - L.em * .2).reverse(), n = keys.length ? (small ? 3 : 5) : 0, first = T.hop[0] + 460, last = small ? 1380 : 1650;
  L.path = [[T.hop[0], L.dot[0], L.dot[1] + L.dot[2]], ...Array.from({ length: n }, (e, i) => keys[Math.round(i / (n - 1) * (keys.length - 1))]).map((g, i) => [mix(first, last, i / (n - 1)), g.x + g.w / 2, g.y - ctx.measureText(g.c).actualBoundingBoxAscent, g]), [T.hop[1], L.ball, L.y + 7 * L.size]];
}
function sentence(t, ink) {
  ctx.font = L.font; ctx.fillStyle = ink; ctx.textAlign = 'left';
  L.text.forEach((g) => {
    const rise = inout(unit(t, [L.lift[0] + g.x * .06, L.lift[1] - 90 + g.x * .06])) * H; let dip = 0;
    for (const [ms, x, , on] of L.path) if (on && t > ms && on.y === g.y) { const age = (t - ms) / 1000, far = Math.abs(g.x + g.w / 2 - x) / L.em; dip += L.em * .11 * Math.exp(-far * far * 3.2) * Math.exp(-age * 7) * Math.sin(age * 24); }
    if (g.y - rise > -L.em * .3) ctx.fillText(g.c, g.x, g.y - rise + dip);
  });
}
// One step of the run. mark: the ground covered when the dot first came down on the line; fork: when the first branch left it.
function stride(run, t, ms) {
  const go = ease(unit(t, T.pace)) * (1 - unit(t, [T.leap[0], T.leap[0] + 160])), len = mix(STRIDE[0], STRIDE[1], ease(unit(t, [3000, 5200])));
  if (t < T.pace[0]) run.phase = .58;      // so that the leap comes down on its front paws
  run.now += ms; run.phase += ms / len * go; run.dist += REACH * ms / len * go; 
  if (t < T.hop[1]) run.mark = null; else if (run.mark === null) run.mark = run.dist;
  if (t < T.bars[0]) run.fork = null; else if (run.fork === null) run.fork = run.dist;
}
const film = (t) => { const i = Math.min(PH.length - 1, Math.floor(t / STEP)); return { now: t, phase: PH[i], dist: DS[i], mark: t < T.hop[1] ? null : FILM.mark, fork: t < T.bars[0] ? null : FILM.fork }; };

// ---- Drawing: everything is white or black. A shape drawn with flip() turns what is under it: white on black, black on white. ----
const WHITE = '#fff', BLACK = '#000';
const circle = (x, y, r, color) => { if (r <= 0) return; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
const flip = (path, rule) => { ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = WHITE; ctx.fill(path, rule || 'nonzero'); ctx.globalCompositeOperation = 'source-over'; };
function ball(x, y, r, color, sx = 1, sy = 1, turn = 0) { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, r * sx, r * sy, turn, 0, TAU); ctx.fill(); }
// How far a place is from the logo's outline, in its own units (inside it: less than 0). Worked out once, over a grid: the
// distance along each column, then along each row (Felzenszwalb and Huttenlocher), out of the coverage of its pixels.
let map = null;
function toLogo(x, y) {
  const N = 190, k = .25;
  if (!map) {
    const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = N; g.setTransform(k, 0, 0, k, -132 * k, -123 * k); g.fill(logo); const px = g.getImageData(0, 0, N, N).data, far = 1e9;
    const line = (d, at, by) => { const f = new Float64Array(N), v = new Int32Array(N), z = new Float64Array(N + 1); let n = 0; for (let i = 0; i < N; i++) f[i] = d[at + i * by]; z[0] = -far; z[1] = far;
      for (let i = 1; i < N; i++) { let s; do { const j = v[n]; s = (f[i] - f[j] + i * i - j * j) / (i - j) / 2; } while (s <= z[n] && --n > -1); n++; v[n] = i; z[n] = s; z[n + 1] = far; } n = 0; for (let i = 0; i < N; i++) { while (z[n + 1] < i) n++; d[at + i * by] = f[v[n]] + (i - v[n]) * (i - v[n]); } };
    const field = (cost) => { const d = new Float64Array(N * N); for (let i = 0; i < N * N; i++) d[i] = cost(px[i * 4 + 3] / 255); for (let i = 0; i < N; i++) line(d, i, N); for (let i = 0; i < N; i++) line(d, i * N, 1); return d; };
    const a = field((q) => q === 0 ? far : Math.max(0, .5 - q) ** 2), b = field((q) => q === 1 ? far : Math.max(0, q - .5) ** 2); map = Float32Array.from(a, (q, i) => (Math.sqrt(q) - Math.sqrt(b[i])) / k);
  }
  const u = Math.min(N - 1.01, Math.max(0, (x - 132) * k - .5)), v = Math.min(N - 1.01, Math.max(0, (y - 123) * k - .5)), i = Math.floor(u), j = Math.floor(v), n = j * N + i, e = u - i;
  return mix(mix(map[n], map[n + 1], e), mix(map[n + N], map[n + N + 1], e), v - j);
}
// The tail where the logo has it; and the gallop seen from behind, where the tail is what tells how the dog feels: it
// waits at each side and crosses quickly, once in two strides. The lower the camera (low: 0 to 1), the lower the tail, or
// it would meet the ears.
const HOME = { tail: -54.3, curl: 36.5, flick: -29, brush: 35.4, plume: 1.57 };
const REAR = (phase, low = 0) => { const a = phase * TAU / 2, s = Math.sin(a - .2), p = Dog.gallop(phase, { tail: -10 - 36 * low - (50 - 26 * low) * s * s + 150 * (1 - .3 * low) * s * s * (1 - s * s), curl: 16 + 16 * s * s, flick: 0, brush: 30, wag: -98 * s * (1.4 - .4 * s * s), swish: -20 * Math.sin(a - .85), sweep: 32 }); p.ear = .31 + p.ear * .2; return p; };
// The logo's outline, alive: it breathes, wags its tail and looks up.
function seated(now, look) {
  const wag = .13 * Math.sin(now / 78), breath = .007 * Math.sin(now / 640), turn = (x, y, cx, cy, a) => { const c = Math.cos(a), s = Math.sin(a); return [cx + (x - cx) * c - (y - cy) * s, cy + (y - cy) * c + (x - cx) * s]; };
  return (u, v) => { let x = u * FIT + 543, y = 807 + v * FIT * (1 - breath); [x, y] = turn(x, y, 725, 775, wag * ease(unit(x, [715, 775]))); [x, y] = turn(x, y, 560, 470, -look * ease(unit(-y, [-520, -430]))); return toLogo(x, y) / FIT; };
}
// Between key poses: [time, pose, how it eases in]
function track(t, keys) { let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++; const [a, p] = keys[i], [b, r, e] = keys[i + 1]; return Dog.blend(p, r, (e || ease)(unit(t, [a, b]))); }

// ---- The road in the dark ----
let cam;
function camera(c) { cam = { ...c, s: Math.sin(c.th * Math.PI / 180), c: Math.cos(c.th * Math.PI / 180) }; cam.d = -c.dist * cam.c; cam.h = c.dist * cam.s; cam.near = Math.max(-5000, cam.d - (cam.h * cam.s - 90) / Math.max(cam.c, .001)); }
function project(x, d, h) { const a = d - cam.d, b = h - cam.h, z = Math.max(60, a * cam.c - b * cam.s), k = cam.F / z; return [W / 2 + (x - cam.x) * k, cam.y - (a * cam.s + b * cam.c) * k, k]; }
const wind = (s) => WIND * (Math.sin(s / BENDS) + .35 * Math.sin(s / BENDS * 2.3 + 1.2));

function draw(t, run = film(t)) {
  const page = dark ? BLACK : WHITE, ink = dark ? WHITE : BLACK, { phase, dist } = run;
  const gulp = unit(t, T.gulp), inside = gulp >= 1;
  ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = inside ? BLACK : page; ctx.fillRect(0, 0, W, H);
  title.style.opacity = t > T.hop[0] ? 0 : 1; hero.style.transform = 'translateY(' + -inout(unit(t, L.lift)) * H + 'px)'; intro.classList.toggle('is-done', t > T.app[0]);

  // ---- On the page ----
  const set = ease(unit(t, T.spring)), y = mix(L.sit[1], L.y, set), size = mix(L.sit[2], L.size, set);      // the dog comes closer as it springs
  let bx, by, br;
  if (!inside) {
    if (t > T.hop[0] && t < L.lift[1] + 40) sentence(t, ink);      // before that, the page's own headline is there
    const hop = unit(t, T.hop), ran = run.mark === null ? 0 : dist - run.mark, f = (ran / HOP) % 1;
    br = mix(L.dot[2], L.r, set);
    // The bars. First they are thin branches of the line, then they swell until the page is half black.
    const thick = L.thin, px = L.size, grow = inout(unit(t, [T.bars[0] + 400, T.bars[1] - 250])), base = mix(thick, L.gap * .42, grow), yc = y + 7 * px + base / 2;
    if (t > T.line[0]) {
      const shoot = out(unit(t, T.line)) * W * 1.1; ctx.fillStyle = ink; ctx.strokeStyle = ink;
      ctx.fillRect(L.ball - shoot, y + 7 * px, shoot * 2, base);
      // A commit on a branch closes while it passes behind the dog or the dot, so that neither gets a spot.
      const hole = (x, n) => base * .21 * grow * (n < 0 ? ease(unit(Math.abs(x - L.dog + 20 * px), [250 * px, 360 * px])) * ease(unit(Math.abs(x - L.ball), [60 * px, 130 * px])) : 1);
      if (run.fork !== null) for (const [q, n] of L.rows.entries()) {
        // The dog runs to the left, so a branch comes in from there: it leaves the line and runs on beside it. Each of the five
        // comes once and stays; more curves that sweep past the dog would make the page flash. Scrolled back, they draw back.
        const w = base, bend = 640 * px, yr = yc + n * L.gap, head = (dist - run.fork - q * 1000) * px, tip = Math.min(head, ease(unit(t, [T.bars[0], T.bars[0] + 400])) * (W + 2 * bend)); if (tip < 0) continue;
        ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(tip, yc); ctx.bezierCurveTo(tip - bend * .55, yc, tip - bend * .45, yr, tip - bend, yr); ctx.lineTo(Math.min(-w, tip - bend), yr); ctx.stroke();
        for (let e = Math.max(0, Math.floor((head - bend - W) / 1080 / px) - 1); ; e++) {
          const cx = head - bend - (260 + 1080 * e + 420 * hash(n, e)) * px; if (cx < -w) break; if (cx > Math.min(W + w, tip - bend)) continue;
          circle(cx, yr, Math.max(w * .5, 15 * px), ink); circle(cx, yr, hole(cx, n), page);
        }
      }
      // Every bounce leaves a commit on the line.
      for (let i = Math.floor(ran / HOP); i >= 0; i--) { const x = L.ball + (ran - i * HOP) * px; if (x > Math.min(W + 60, L.ball + out(unit(t, T.line)) * W * 1.1)) break; const age = (ran - i * HOP) / HOP, pop = age < .12 ? mix(.3, 1.3, age / .12) : mix(1.3, 1, unit(age, [.12, .3]));
        circle(x, yc, Math.max(17 * px, base * .5) * (base > 34 * px ? 1 : pop), ink); circle(x, yc, hole(x, 0), page);
        const w = unit(age, [0, .8]); if (w < 1 && grow < .5) { ctx.lineWidth = mix(7, .5, w) * px; ctx.beginPath(); ctx.ellipse(x, y + 7 * px, mix(20, 150, out(w)) * px, mix(6, 34, out(w)) * px, 0, Math.PI, TAU); ctx.stroke(); } }
    }
    // The dot: out of the sentence, over the letters, and then bouncing ahead of the dog.
    let sq = 1; const floor = y + 7 * px;
    if (hop < 1) {
      let i = 0; while (i < L.path.length - 2 && t > L.path[i + 1][0]) i++;
      const press = unit(t, [60, T.hop[0]]), [t0, x0, y0] = L.path[i], [t1, x1, y1] = L.path[i + 1], k = unit(t, [t0, t1]), touch = Math.max(0, 1 - Math.min(i ? k : 1, 1 - k) / .1), idle = t < 60 ? Math.max(0, Math.sin(run.now / 2600 * TAU) - .72) * 1.1 : 0;
      sq = hop === 0 ? 1 - .34 * Math.sin(press * Math.PI * .5) : 1 + .24 * Math.abs(k - .5) * 2 - .5 * touch; bx = mix(x0, x1, k); by = mix(y0, y1, k) - 4 * k * (1 - k) * (L.em * .5 + Math.abs(y1 - y0) * .3) - br * sq - idle * br * 5;
    } else {
      const v = Math.abs(f - .5) * 2, touch = Math.max(0, 1 - Math.min(f, 1 - f) / .07), high = 4 * f * (1 - f) * H * (small ? .2 : .27) * ease(unit(t, [T.hop[1], T.hop[1] + 240])), hit = T.gulp[0] + 150; sq = 1 + .2 * v - .5 * touch; bx = L.ball;
      if (gulp > 0) {      // one last bounce, off the line and straight at us: it swallows the page
        const fall = unit(t, [T.gulp[0], hit]), press = Math.max(0, 1 - Math.abs(t - hit - 15) / 60); sq = mix(sq, 1, ease(fall)) - .42 * press;
        bx = mix(L.ball, W / 2, ease(unit(t, [hit + 30, T.gulp[1]]))); by = mix(floor - br * sq - high * (1 - into(fall)), H * .46, out(unit(t, [hit + 30, T.gulp[1] - 250]))); br = mix(br, Math.hypot(W, H) * .62, into(unit(t, [hit + 30, T.gulp[1]])));
        if (t > hit) circle(bx, by, br + 12 * px * ease(unit(t, [hit, hit + 70])), page);
      } else by = floor - br * sq - high;
    }
    const o = new Path2D(); o.ellipse(bx, by, br / Math.sqrt(sq), br * sq, 0, 0, TAU); if (t > T.gulp[0] + 150) { ctx.fillStyle = ink; ctx.fill(o); if (dark) circle(bx, by, Math.hypot(W, H) * .62 * into(unit(gulp, [.62, 1])), BLACK); } else flip(o);
  }

  // ---- Inside the dot ----
  const orbit = inout(unit(t, T.orbit)), tilt = inout(unit(t, T.tilt)), climb = unit(t, T.climb), lp = unit(t, T.leap);
  let spot = null, disc = null;
  const el = mix(42, 19, tilt), up1 = ease(climb), wide = mix(ROAD[0], ROAD[1], tilt);
  if (inside || t > T.orbit[0]) {
    const away = mix(15000, 2300, up1), bend = .6 - .3 * tilt, at = (u) => wind(dist + u) * bend, here = at(0), slope = (at(60) - at(-60)) / 120, F = 1120 * S * (small ? 2 : 1);
    camera({ th: el, dist: mix(2300, 1750, tilt), F, y: mix(H * .6, H * .84, tilt), x: here * .6 });
    // The road climbs from the dog to where its end should be on the screen.
    const end = mix(mix(-H * .7, H * .27, tilt), H * .535, up1), Y = (cam.y - end) / F, rise = Math.max(0, (away - cam.d) * (Y * cam.c - cam.s) / (cam.c + Y * cam.s) + cam.h);
    const calm = (u) => 1 - Math.pow(Math.min(1, Math.max(0, u / away)), 1.6), along = mix(.62, .92, tilt), follow = along * slope,      // the camera looks along the road, so near the dog it runs straight up the screen
      side = (u) => mix(here * .6, mix(here + (slope - follow) * u, at(u) - follow * u * Math.exp(-Math.max(0, u) / 2600), ease(unit(Math.abs(u), [mix(900, 1200, tilt), mix(2800, 3400, tilt)]))), calm(u)),      // straight for as far as the dog's head reaches on the screen
      up = (u) => u > 0 ? rise * Math.pow(u / away, 1.7) : 0;
    if (inside) {
      // The road: the dot comes from below, past the dog, and draws it as far as the horizon; after the leap it takes it in again.
      const drawn = inout(unit(t, T.road)), gone = inout(unit(lp, [.14, .44])), below = Math.max(cam.near, -1500), far = mix(below, away, drawn), near = mix(below, away, gone);
      const strip = (from, to, mid, wide) => {
        const a = [], b = [], n = 150; for (let i = 0; i <= n; i++) { const e = i / n, u = mix(from, to, e * e * .6 + e * .4), m = mid(u); a.push(project(m - wide / 2, u, up(u))); b.unshift(project(m + wide / 2, u, up(u))); }
        ctx.fillStyle = WHITE; ctx.beginPath();
        // Each edge is one curve: the points only steer it, and it passes halfway between them, so that no bend shows a corner.
        for (const q of [a, b]) { ctx.lineTo(q[0][0], q[0][1]); for (let i = 1; i < n; i++) ctx.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); ctx.lineTo(q[n][0], q[n][1]); }
        ctx.fill();
        for (const u of [from, to]) if (u > cam.near) { const e = project(mid(u), u, up(u)); ctx.beginPath(); ctx.ellipse(e[0], e[1], wide / 2 * e[2], wide / 2 * e[2] * cam.s, 0, 0, TAU); ctx.fill(); }      // round ends
      };
      // The commits on it are gone when the dog has passed them.
      const commits = (from, to, mid, every, r) => { for (let i = Math.ceil((dist + Math.max(from, 0)) / every); i * every < dist + to; i++) { const u = i * every - dist, k = r * ease(unit(u, [mix(760, 2300, tilt), mix(1250, 3100, tilt)])); if (u < near + 60 || k < 16) continue; const p = project(mid(u), u, up(u)); ctx.fillStyle = BLACK; ctx.beginPath(); ctx.ellipse(p[0], p[1], k * p[2], k * p[2] * Math.max(.3, cam.s), 0, 0, TAU); ctx.fill(); } };
      const last = project(side(far), far, up(far)), R0 = mix(300, mix(420, small ? 860 : 700, up1), drawn) * last[2]; disc = drawn > 0 ? [last[0], last[1] - R0 * mix(.96, 1.26, inout(climb)), R0] : null;      // the dot stands at its end, and rises from it as the moon
      if (drawn > 0 && near < away - 5) {
        // Branches leave the road, run beside it and join it again.
        for (let i = Math.floor((dist - 9000) / LANE); i * LANE < dist + away; i++) {
          const s0 = i * LANE - dist + 1300, s1 = s0 + LANE * (1.55 + .3 * hash(i, 1)), sd = i % 2 ? 1 : -1, turn = 2100, reach = (700 + 220 * hash(i, 2)) * ease(unit(away - s1, [0, 2600])) * (1 - ease(unit(climb, [.4, .8]))) * ease(unit(t, [6850, 7300])); if (reach < 8 || s0 > far || s1 < near) continue;      // all of them are back in the road before its end
          const off = (u) => side(u) + sd * reach * ease(unit(u, [s0, s0 + turn])) * (1 - ease(unit(u, [s1 - turn, s1])));
          strip(Math.max(s0, near), Math.min(s1, far), off, wide * .44); commits(s0 + turn * .7, Math.min(far, s1 - turn * .7), off, HOP * 1.5, 48);
        }
        strip(near, far, side, wide); commits(near, far, side, HOP, 66);
      }
    }
    spot = project(here, 0, 0); spot.slope = slope * (1 - along * .87); spot.turn = (at(200) + at(-200) - 2 * here) / 40000;
  }
  // The moon comes to the middle and waits; the dog lands in it.
  if (inside) {
    const k = inout(unit(lp, [.05, .7])), m = unit(t, T.move), home = inout(m);
    if (disc === null) disc = [W / 2, L.my, 0];
    let [dx, dy, dr] = [mix(disc[0], W / 2, k), mix(disc[1], L.my, k), mix(disc[2], L.R, out(unit(lp, [.05, .5])))];
    if (t >= T.road[0]) {
      const land = unit(t, [T.leap[0] + (T.leap[1] - T.leap[0]) * .79, T.leap[1] + 160]); if (land < 1) dr *= 1 + .06 * Math.sin(Math.PI * land);      // it gives under the dog's weight
      dx = mix(dx, L.slot[0], home); dy = mix(dy, L.slot[1], home) - Math.sin(Math.PI * m) * H * .04; dr = mix(dr, L.slot[2], home);
      const rings = unit(t, T.ring); if (rings > 0 && rings < 1) { ctx.strokeStyle = WHITE; for (let n = 0; n < 3; n++) { const w = out(unit(rings, [n * .13, .7 + n * .15])); if (w <= 0 || w >= 1) continue; ctx.lineWidth = mix(16, .1, w) * S; ctx.beginPath(); ctx.arc(dx, dy, dr * mix(1, 2.9, w), 0, TAU); ctx.stroke(); } }
      circle(dx, dy, dr, WHITE);
      if (lp >= 1) { const g = dr / 361.6, p = new Path2D(); p.addPath(logo, new DOMMatrix([g, 0, 0, g, dx - 512.6 * g, dy - 503.3 * g])); ctx.save(); ctx.beginPath(); ctx.arc(dx, dy, dr + .5, 0, TAU); ctx.clip(); ctx.fillStyle = BLACK; ctx.fill(p); ctx.restore(); }
    }
    disc = [dx, dy, dr];
  }

  // ---- The dog ----
  if (lp < 1) {
    const drift = (k) => .6 * k + .4 * k * k, rear = REAR(phase, tilt);
    let p, x = mix(L.sit[0], L.dog, set), yy = y, z = size, flow = 0, far = 0;
    if (t < T.gulp[0]) {
      const look = t < 60 ? Math.max(0, Math.sin(run.now / 2600 * TAU) - .72) * .3 : .1 * ease(unit(t, [T.hop[0], 420])), sit = { ...Dog.SIT, ...HOME, nod: Dog.SIT.nod + 6 };
      const B = Dog.BOW, s = (t - T.wiggle[0] + 300) / 36, wig = { ...B, th: 90 + 13 * Math.sin(s), tail: B.tail - 4 + 16 * Math.sin(s - .9), curl: B.curl - 2 + 4 * Math.sin(s - 1.9), crouch: B.crouch + 4 * Math.sin(s), nod: B.nod + 8 };
      p = track(t, [[0, sit], [T.bow[0], sit], [T.bow[1], wig], [T.wiggle[1], wig], [T.coil[1], Dog.COIL, out], [T.spring[0] + 190, Dog.LEAP, out], [T.spring[1], Dog.DROP, drift]]);
      if (t > T.coil[0] && t < T.coil[1]) { const k = ease(unit(t, T.coil)); p.tail = mix(wig.tail, Dog.COIL.tail, k); p.curl = mix(wig.curl, Dog.COIL.curl, k); }      // the tail comes after the body
      flow = 1 - ease(unit(t, [400, T.bow[0]])); far = flow && seated(run.now, look);      // it begins as the logo
      const j = unit(t, T.spring), air = 4 * j * (1 - j); yy -= air * H * (small ? .1 : .15); x = mix(mix(L.sit[0], L.leap, j), L.dog, inout(unit(t, T.near)));      // one long leap through the sentence
      p = Dog.blend(p, Dog.gallop(phase), ease(unit(t, [T.spring[1] - 60, T.spring[1] + 110]))); p.crouch += 26 * Math.sin(Math.PI * unit(t, [T.spring[1] - 20, T.spring[1] + 210]));
    } else {
      // It leaps after the dot, and turns in the dark until we are above and behind it.
      const fly = unit(t, T.fly), own = Dog.blend(Dog.gallop(phase), Dog.COIL, .8 * ease(unit(t, [T.fly[0] - 130, T.fly[0] - 20]))), touch = T.road[0] + 420;
      p = Dog.blend(Dog.blend(own, Dog.LEAP, out(unit(fly, [0, .5]))), Dog.DROP, drift(unit(t, [5800, 6700]))); const low = ease(unit(t, [6100, 6480])); p.ear = Math.min(p.ear, mix(1, .42, low)); p.sweep = mix(p.sweep, 28, low); p.tail = mix(p.tail, 12, low); p.curl *= 1 - .6 * low; { const o = ease(unit(t, [6420, 6760])); p.wag = -80 * o; p.swish = -30 * o; p.curl += 14 * o; } p = Dog.blend(p, rear, ease(unit(t, [touch - 80, touch + 260]))); p.th = mix(90, 180, orbit); p.el = mix(8, el, orbit); p.lens = mix(1100, 3200, orbit);
      p.crouch += 22 * Math.sin(Math.PI * unit(t, [touch - 10, touch + 220])); x = mix(L.dog, W / 2, ease(fly)); yy = mix(L.y, H * .64, ease(fly)) - Math.sin(Math.PI * unit(t, [T.fly[0], touch])) * H * .06;
      if (spot) {
        const lean = 1 - unit(lp, [0, .1]); x = mix(x, spot[0], orbit); yy = mix(yy, spot[1], orbit); z = mix(L.size, spot[2], orbit);
        p.th += Math.atan(spot.slope) * 57.3 * orbit * lean; p.roll = -spot.turn * 26000 * orbit * lean;
      }
      if (lp > 0) {
        // The last leap: it gathers, goes up in front of the moon, turns to the side in the air, and sits down in the
        // middle, and its outline flows into the logo's.
        const R = lp > .75 ? disc[2] : L.R, mx = lp > .75 ? disc[0] : W / 2, my = lp > .75 ? disc[1] : L.my, from = [x, yy, z], tail = { tail: 60, curl: 14, brush: 28 }, end = { ...Dog.SIT, ...HOME, el: 0 }, q0 = { ...rear, th: p.th, roll: p.roll, el, lens: 3200 }, up = { ...Dog.LEAP, tail: 6, curl: 20, wag: -78, swish: -30, ear: .5, sweep: 28, th: 180, el: 8, lens: 2400 }, over = { ...Dog.LEAP, th: 100, el: 4, lens: 2000, pitch: 4 }, reach = { ...Dog.DROP, th: 90, el: 0, lens: 2000 }, down = { ...Dog.SIT, ...tail, el: 0, crouch: Dog.SIT.crouch + 12, nod: Dog.SIT.nod + 10, ear: .2 };
        const leap = (l) => { const f = unit(l, [.12, .79]); return [track(l, [[0, q0], [.12, { ...Dog.COIL, th: 180, el, lens: 3200, crouch: 64, h1z: -240, h2z: -250, nod: 0, tail: -14, curl: 16, wag: -72, swish: -24, long: -10, ear: .38, sweep: 26 }], [.24, up, out], [.5, over], [.7, reach], [.82, { ...Dog.LAND, th: 86, el: 0 }], [.9, down], [.96, end], [1, end]]),
          mix(from[0], mx + R * .084, ease(f)), mix(from[1], my + R * .84, ease(f)) - 4 * f * (1 - f) * H * (small ? .2 : .16), mix(from[2], FIT * R / 361.6, ease(f) * .3 + into(f) * .55 + ease(unit(l, [.76, .9])) * .15)]; };
        // A tail that comes from the left passes low, clear of the ear.
        [p, x, yy, z] = leap(lp); p.tail -= 34 * Math.sin(Math.PI * unit(lp, [0, .12])) * unit(rear.wag, [0, 60]); flow = ease(unit(lp, [.92, 1])); far = flow && ((u, v) => toLogo(u * FIT + 543, v * FIT + 807) / FIT);
      }
    }
    flip(Dog.outline(p, new Path2D(), x, yy, z, flow, far));
  }

  // Two colors: the page's own white and black.
  ctx.globalCompositeOperation = 'lighten'; ctx.fillStyle = C.dark; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'darken'; ctx.fillStyle = C.light; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';

  // ---- The product: it is there, whole, and a circle opens it out of the logo in its corner. ----
  const pa = unit(t, T.app); app.style.visibility = pa > 0 ? 'visible' : 'hidden'; rim.style.visibility = pa > 0 && pa < 1 ? 'visible' : 'hidden';
  if (pa > 0) { const [sx, sy, sr] = L.slot, r = mix(sr - 1, Math.hypot(W - sx, H - sy) + 4, inout(pa)); app.style.clipPath = pa < 1 ? 'circle(' + r + 'px at ' + sx + 'px ' + sy + 'px)' : 'none'; Object.assign(rim.style, { left: sx - r + 'px', top: sy - r + 'px', width: 2 * r + 'px', height: 2 * r + 'px' }); }
}
