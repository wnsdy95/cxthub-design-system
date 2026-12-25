// What moves the film in run.js. The page scrolls it: a place on the page is a moment of the story, both ways. The dog
// has a clock of its own, so it runs on while the page stands still; and an action that was begun (the camera coming
// down, the fold, the turn, the jump) is played to its end, so that the dog never hangs in the air.
//   ?t=6400   one moment, still     ?play   the film by itself     ?manual   waits for step(ms), for a recording
const root = document.documentElement, intro = $('intro'), hero = $('hero'), title = $('title'), actor = $('actor'), hold = $('pause');
const live = root.classList.contains('is-live'), at = q.get('t'), play = q.has('play'), manual = q.has('manual');

// How far down the pinned part, in hundredths of a screen (run.css has the same 430; a phone has fewer), and the
// moment of the story there. Between two of these it is even.
const MAP = [[0, 600], [19, 900], [95, 3300], [114, 3500], [171, 5200], [209, 7000], [220, 7450], [226, 7500], [240, 8150], [301, 10750], [308, 10950], [380, 14000], [388, 14550], [422, 17050], [430, 17050]].map(([v, ms]) => [v / 430, ms]);
// Actions that are played to their end; the walk, the sprint and the run to the front can go on for ever.
const ACTS = [T.turn, T.stop, [T.line[0], T.back[1]], [T.spin[0], T.jump[1]], [T.move[0], T.zoom[1]]];
const FIRST = MAP[0][1], LAST = MAP[MAP.length - 1][1];

function story(share) {
  for (let i = 1; i < MAP.length; i++) if (share <= MAP[i][0]) return mix(MAP[i - 1][1], MAP[i][1], unit(share, [MAP[i - 1][0], MAP[i][0]]));
  return LAST;
}
const share = () => Math.min(1, Math.max(0, (scrollY - intro.offsetTop) / (intro.offsetHeight - pin.offsetHeight)));

const run = { now: 0, phase: 0, dist: 0, speed: 0, lands: [], seed: null };
let t = FIRST, goal = FIRST, rest = null, way = 1, wanted = FIRST, quiet = 1e4, touching = false, paused = false, seen = true, drawn = -1;

function scrolled() {
  intro.classList.toggle('is-done', scrollY > intro.offsetTop + intro.offsetHeight - pin.offsetHeight + 40);      // nothing is left to skip
  const next = story(share()); if (next === wanted) return;
  way = next > wanted ? 1 : -1; wanted = next; quiet = 0;
  // Coming out of an action that was played to its end: the page has to catch up with it before it moves on.
  if (rest !== null && (way > 0 ? wanted < rest : wanted > rest) && Math.sign(rest - wanted) === way) return;
  rest = null; goal = wanted;
}

function step(ms) {
  quiet += ms;
  if (rest === null && quiet > 170 && !touching) { const act = ACTS.find(([a, b]) => wanted > a + 1 && wanted < b - 1); if (act) rest = way > 0 ? act[1] : act[0]; }
  if (rest !== null) goal = goal < rest ? Math.min(rest, goal + ms) : Math.max(rest, goal - ms);
  t += (goal - t) * (1 - Math.exp(-ms / 90)); if (Math.abs(goal - t) < .5) t = goal;
  const runs = !paused && t < T.stop[1];
  if (runs) { stride(run, t, ms); while (run.lands.length > 60) run.lands.shift(); } else { run.speed = 0; run.now += ms; }
  if (t < T.field[0]) run.seed = null; else if (!run.seed && t > T.ramp[1]) run.seed = { t: run.now - 4000, d: run.dist - 5000 };      // the page was opened further down, or thrown there
  const rings = run.lands.length && run.now - run.lands[run.lands.length - 1].t < 460;
  if (runs || rings || t !== drawn) { draw(t, run); drawn = t; follow(); }
}

// While the headline is on the screen: the dog again, over it, and the lane's edges, where the letters turn.
let frame = '';
function follow() {
  const on = scrollY < hero.offsetTop + hero.offsetHeight; actor.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
  if (dog.id !== frame) { frame = dog.id; const s = $(frame); actor.setAttribute('viewBox', s.getAttribute('viewBox')); actor.firstElementChild.setAttribute('href', '#' + frame); }
  actor.style.cssText = 'left:0;top:0;width:' + dog.size + 'px;height:' + dog.size + 'px;margin:0;transform:translate(' + (dog.x - dog.size / 2) + 'px,' + (dog.y - dog.size / 2) + 'px)';
  title.style.setProperty('--road', dog.road + 'px');
}

layout();
const redraw = () => { layout(); drawn = -1; if (at) draw(+at); else if (!live) draw(T.end); else if (!play && seen) { draw(t, run); follow(); } };
let was = [W, H];
addEventListener('resize', () => { if (pin.clientWidth !== was[0] || pin.clientHeight !== was[1]) { redraw(); was = [W, H]; } });     // not when only the address bar folds away
document.querySelectorAll('#theme input').forEach((e) => e.addEventListener('change', redraw));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redraw);

if (at) draw(+at);
else if (!live) draw(T.end);                       // reduced motion or Save-Data: the last frame, under the first screen
else {
  if (!play) { t = goal = wanted = story(share()); addEventListener('scroll', scrolled, { passive: true }); }
  addEventListener('touchstart', () => { touching = true; }, { passive: true });
  for (const e of ['touchend', 'touchcancel']) addEventListener(e, () => { touching = false; quiet = 0; }, { passive: true });
  hold.addEventListener('click', () => { paused = !paused; hold.setAttribute('aria-pressed', paused); });
  new IntersectionObserver(([e]) => { const back = e.isIntersecting && !seen; seen = e.isIntersecting; if (back && !manual) requestAnimationFrame(begin); }).observe(pin);
  let last = 0, slow = 0, from = 0;
  const begin = (now) => { last = now; from = from || now; requestAnimationFrame(tick); };
  const tick = (now) => {
    if (!seen) return;                             // off the screen nothing is drawn
    const ms = Math.min(50, now - last); slow = Math.max(0, slow + (now - last > 24 ? 1 : -1)); last = now;
    if (slow > 30 && sharp > 1) { sharp = 1; layout(); drawn = -1; }       // a device that cannot keep up gets one pixel per CSS pixel
    if (play) draw((now - from) % (T.end + 600)); else step(ms);
    requestAnimationFrame(tick);
  };
  step(16); intro.classList.add('is-drawn'); if (!manual) requestAnimationFrame(begin);
}
