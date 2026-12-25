// What moves the film in chase.js. The page scrolls it: a place on the page is a moment of the story, both ways. The dog
// has a clock of its own, so it runs on while the page stands still; and an action that was begun (the first spring, the
// dot coming at us, the last leap, the product opening) is played to its end, so that nothing hangs in the air.
//   ?t=1800   one moment, still     ?play   the film by itself     ?manual   waits for step(ms), for a recording
const root = document.documentElement, hold = $('pause'), at = q.get('t'), play = q.has('play'), manual = q.has('manual');

// How far down the pinned part, in hundredths of a screen (chase.css has the same 520; a phone has fewer), and the
// moment of the story there. Between two of these it is even.
const MAP = [[0, 0], [5, 260], [84, 2960], [178, 5500], [208, 6450], [236, 7350], [336, 9500], [386, 11000], [436, 13100], [446, 13100], [500, 14850], [520, 14850]].map(([v, ms]) => [v / 520, ms]);
const ACTS = [[0, T.near[1]], [T.gulp[0], T.road[1]], [T.leap[0], T.move[0]], [T.move[0], T.app[1]]], LAST = MAP[MAP.length - 1][1];
const story = (share) => { for (let i = 1; i < MAP.length; i++) if (share <= MAP[i][0]) return mix(MAP[i - 1][1], MAP[i][1], unit(share, [MAP[i - 1][0], MAP[i][0]])); return LAST; };
const length = () => intro.offsetHeight - pin.offsetHeight, share = () => unit(scrollY, [intro.offsetTop, intro.offsetTop + length()]);

const run = { now: 0, phase: 0, dist: 0, mark: null, fork: null };
let live = moving, t = 0, goal = 0, rest = null, way = 1, turn = 0, wanted = 0, place = 0, quiet = 1e4, touching = false, paused = false, seen = true, drawn = -1;

function scrolled() {
  if ((scrollY - turn) * way > 0) turn = scrollY; else if (Math.abs(scrollY - turn) > 12) { way = -way; turn = scrollY; }      // a finger that slips a little does not turn the film round
  place = share(); const next = story(place); if (next === wanted) return;
  wanted = next; quiet = 0;
  if (rest !== null) {
    if (ACTS.some(([a, b]) => wanted > a && wanted < b && rest >= a && rest <= b)) { const [a, b] = ACTS.find(([a, b]) => wanted > a && wanted < b); rest = way > 0 ? b : a; return; }      // the action goes on, forward or back
    if (way > 0 ? wanted < rest : wanted > rest) return;      // the page has to catch up with it before it moves on
    rest = null;
  }
  goal = wanted;
}
function step(ms) {
  quiet += ms;
  if (rest === null && quiet > 170 && !touching && !paused) { const act = ACTS.find(([a, b]) => wanted > a + 1 && wanted < b - 1); if (act) rest = way > 0 ? act[1] : act[0]; }
  if (rest !== null && !paused) goal = goal < rest ? Math.min(rest, goal + ms) : Math.max(rest, goal - ms);
  t += (goal - t) * (1 - Math.exp(-ms / 90)); if (Math.abs(goal - t) < .5) t = goal;
  const running = !paused && t < T.leap[1];
  if (running) stride(run, t, ms); else if (paused) Object.assign(run, film(t), { now: run.now }); else run.now += ms;      // paused, the dog moves only when the page does
  if (running || t !== drawn) { draw(t, run); drawn = t; }
}

let was = [];
const redraw = () => { layout(); drawn = -1; if (at) draw(+at); else if (!live) draw(T.end); else if (!play && seen) draw(t, run); };
const still = () => { live = false; root.classList.remove('is-live', 'is-film'); app.style.visibility = 'visible'; app.style.clipPath = 'none'; };      // the page without the film
addEventListener('resize', () => {
  if (pin.clientWidth === was[0] && pin.clientHeight === was[1]) return;      // only the address bar folded away
  was = [pin.clientWidth, pin.clientHeight]; if (live && place > 0 && place < 1) scrollTo(0, intro.offsetTop + place * length()); redraw();
});
document.querySelectorAll('#theme input').forEach((e) => e.addEventListener('change', redraw));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redraw);
if (document.fonts) document.fonts.ready.then(redraw);      // the full stop is where the letters put it
hero.addEventListener('focusin', () => { if (live && t > L.lift[0]) scrollTo(0, intro.offsetTop); });      // a link that has gone up with the first screen brings it back

try { layout(); if (live) intro.classList.add('is-drawn'); draw(at ? +at : live ? 0 : T.end); } catch (e) { still(); console.error(e); }
was = [W, H];
if (live && !at) {
  if (!play) { place = share(); t = goal = wanted = story(place); turn = scrollY; if (t >= T.hop[1]) Object.assign(run, film(t)); addEventListener('scroll', scrolled, { passive: true }); }
  addEventListener('touchstart', () => { touching = true; }, { passive: true });
  for (const e of ['touchend', 'touchcancel']) addEventListener(e, () => { touching = false; quiet = 0; }, { passive: true });
  hold.addEventListener('click', () => { paused = !paused; hold.setAttribute('aria-pressed', paused); });
  new IntersectionObserver(([e]) => { const back = e.isIntersecting && !seen; seen = e.isIntersecting; if (!seen) { t = goal = rest === null ? wanted : rest; draw(t, run); } else if (back && !manual) requestAnimationFrame(begin); }).observe(pin);
  let last = 0, slow = 0, from = 0;
  const begin = (now) => { last = now; from = from || now; requestAnimationFrame(tick); };
  const tick = (now) => {
    if (!seen) return;                             // off the screen nothing is drawn
    const gap = now - last, ms = Math.min(50, gap), start = performance.now(); last = now;
    if (play) draw((now - from) % (T.end + 600)); else step(ms);
    slow = Math.max(0, slow + (performance.now() - start > 12 || gap > 40 ? 1 : -1)); if (slow > 20 && sharp > 1) { sharp = sharp > 1.5 ? 1.5 : 1; slow = 0; layout(); drawn = -1; }      // a device that cannot keep up gets fewer pixels
    requestAnimationFrame(tick);
  };
  step(16); if (!manual) requestAnimationFrame(begin);
}
