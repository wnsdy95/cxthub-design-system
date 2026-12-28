// What moves the film in chase.js. The page scrolls it: a place on the page is a moment of the story, both ways. The dog
// has a clock of its own, so it runs on while the page stands still; and an action that was begun (the first spring, the
// dot coming at us, the last leap, the product opening) is played to its end, so that nothing hangs in the air.
// Without the film (chase.html decides that before the first paint) nothing here runs.
//   ?t=1800   one moment, still     ?play   the film by itself     ?manual   waits for step(ms), for a recording
const root = document.documentElement, hold = $('pause'), at = q.get('t'), play = q.has('play'), manual = q.has('manual');

// How far down the pinned part, in hundredths of a screen (chase.css has the same 520; a phone has fewer), and the
// moment of the story there. Between two of these it is even.
const MAP = [[0, 0], [5, 260], [84, 2960], [178, 5500], [208, 6450], [236, 7350], [336, 9500], [386, 11000], [436, 13100], [446, 13100], [500, 14850], [520, 14850]].map(([v, ms]) => [v / 520, ms]);
const ACTS = [[0, T.near[1]], [T.gulp[0], T.road[1]], [T.leap[0], T.move[0]], [T.move[0], T.app[1]]], LAST = MAP[MAP.length - 1][1];
const story = (share) => { for (let i = 1; i < MAP.length; i++) if (share <= MAP[i][0]) return mix(MAP[i - 1][1], MAP[i][1], unit(share, [MAP[i - 1][0], MAP[i][0]])); return LAST; };
const length = () => intro.offsetHeight - pin.offsetHeight, share = () => unit(scrollY, [intro.offsetTop, intro.offsetTop + length()]);

const run = { now: 0, phase: 0, dist: 0, mark: null, fork: null };
let live = root.classList.contains('is-live'), t = 0, goal = 0, wanted = 0, place = 0, past = 0;      // where the film is, where it is going, what the page asks for; past: screens below the intro
let rest = null, way = 1, turn = 0, quiet = 1e4, touching = false, paused = false, seen = true, drawn = -1;

function look() { place = share(); past = Math.max(0, scrollY - intro.offsetTop - length()) / pin.offsetHeight; return story(place); }
function scrolled() {
  if (!live) return;
  if ((scrollY - turn) * way > 0) turn = scrollY; else if (Math.abs(scrollY - turn) > 12) { way = -way; turn = scrollY; }      // a finger that slips a little does not turn the film round
  const next = look(); if (place === 0) { way = -1; turn = scrollY; }      // but the top of the page is always the beginning
  if (next === wanted) return;
  wanted = next; quiet = 0; if (paused) rest = null;
  if (rest !== null) {
    const act = ACTS.find(([a, b]) => wanted > a && wanted < b && rest >= a && rest <= b);
    if (act) { rest = way > 0 ? act[1] : act[0]; return; }      // the action goes on, forward or back
    if (way > 0 ? wanted < rest : wanted > rest) return;      // the page has to catch up with it before it moves on
    rest = null;
  }
  goal = wanted;
}
function step(ms) {
  quiet += ms;
  if (rest === null && quiet > 170 && !touching && !paused && !(t < L.lift[0] && hero.querySelector(':focus-visible'))) {      // it does not take away a link that has the focus
    const act = ACTS.find(([a, b]) => wanted > a + 1 && wanted < b - 1); if (act) rest = way > 0 ? act[1] : act[0];
  }
  if (rest !== null && !paused) goal = goal < rest ? Math.min(rest, goal + ms) : Math.max(rest, goal - ms);
  t += (goal - t) * (1 - Math.exp(-ms / 90)); if (Math.abs(goal - t) < .5) t = goal;
  const running = !paused && t < T.leap[1];
  if (running) stride(run, t, ms);
  else if (!paused) run.now += ms;
  else if (drawn >= 0 && t !== drawn) {      // paused, the dog moves only when the page does, by what the film's own run covers in between
    const a = film(drawn), b = film(t), { now } = run; run.phase += b.phase - a.phase; run.dist = Math.max(run.mark || 0, run.dist + b.dist - a.dist); stride(run, t, 0); run.now = now;
  }
  if (running || t !== drawn) { draw(t, run); drawn = t; }
}

const LOW = matchMedia('(max-height: 299px), (max-height: 420px) and (max-width: 500px)'), CALM = matchMedia('(prefers-reduced-motion: reduce)');
let was = [], focused = null;
const size = () => [pin.clientWidth, pin.clientHeight, devicePixelRatio];
const redraw = () => { if (!live) return; layout(); if (at) draw(+at); else if (!play && seen) { draw(t, run); drawn = t; } };
// The page without the film: the first screen, the product, and what comes after them.
function plain() {
  if (!live) return; live = false; root.classList.remove('is-live', 'is-film'); intro.classList.remove('is-drawn', 'is-done');
  title.style.opacity = hero.style.transform = app.style.visibility = app.style.clipPath = ''; rim.style.visibility = 'hidden'; if (place > 0 && place < 1) scrollTo(0, intro.offsetTop);
}
const attempt = (work) => { try { work(); } catch (e) { plain(); throw e; } };

if (live) attempt(() => { layout(); draw(at ? +at : 0); intro.classList.add('is-drawn'); was = size(); });
if (live) {
  addEventListener('resize', () => {
    if (!live || size().every((v, i) => v === was[i])) return;      // only the address bar folded away
    if (LOW.matches) return plain();
    was = size(); if (!at && !play && place > 0) { scrollTo(0, intro.offsetTop + place * length() + past * pin.offsetHeight); turn = scrollY; wanted = look(); if (rest === null) goal = wanted; }      // the reader stays where they were
    redraw();
  });
  CALM.addEventListener('change', () => { if (CALM.matches) plain(); });
  document.querySelectorAll('#theme input').forEach((e) => e.addEventListener('change', redraw));
  for (const m of ['(prefers-color-scheme: dark)', '(forced-colors: active)']) matchMedia(m).addEventListener('change', redraw);
  addEventListener('pageshow', redraw);      // the browser has put the theme back that was chosen before
  new ResizeObserver(() => { if (live && Math.abs(period.getBoundingClientRect().left + L.dot[2] - L.dot[0]) > .5) redraw(); }).observe(title);      // the web font came: the full stop is where the letters put it
}
if (live && !at) {
  if (!play) { t = goal = wanted = look(); turn = scrollY; if (t >= T.hop[1]) Object.assign(run, film(t)); addEventListener('scroll', scrolled, { passive: true }); }
  addEventListener('touchstart', () => { touching = true; }, { passive: true });
  for (const e of ['touchend', 'touchcancel']) addEventListener(e, () => { touching = false; quiet = 0; }, { passive: true });
  hold.addEventListener('click', () => { paused = !paused; hold.setAttribute('aria-pressed', paused); });
  // A link that has gone up with the first screen brings it back, when the focus really moves there (not when a window comes to the front).
  document.addEventListener('focusin', (e) => { const same = e.target === focused; focused = e.target; if (live && !same && t > L.lift[0] && hero.contains(focused)) scrollTo(0, intro.offsetTop); });
  new IntersectionObserver(([e]) => {
    if (!live) return; const back = e.isIntersecting && !seen; seen = e.isIntersecting;
    if (!seen) { t = goal = rest === null ? wanted : rest; draw(t, run); drawn = t; } else if (back && !manual) requestAnimationFrame(begin);
  }).observe(pin);
  let last = 0, slow = 0, from = 0;
  const begin = (now) => { last = now; from = from || now; requestAnimationFrame(tick); };
  const tick = (now) => {
    if (!seen || !live) return;                    // off the screen nothing is drawn
    const gap = now - last, ms = Math.min(50, gap), start = performance.now(); last = now;
    attempt(() => { if (play) draw((now - from) % (T.end + 600)); else step(ms); });
    slow = Math.max(0, slow + (performance.now() - start > 12 || gap > 40 ? 1 : -1));
    if (slow > 20 && Math.min(sharp, devicePixelRatio) > 1) { sharp = sharp > 1.5 ? 1.5 : 1; slow = 0; redraw(); }      // a device that cannot keep up gets fewer pixels
    requestAnimationFrame(tick);
  };
  attempt(() => step(16)); if (!manual) requestAnimationFrame(begin);
}
