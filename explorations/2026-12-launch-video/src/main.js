// The page: draws one frame when render.mjs asks for it, or plays the film slowly when opened by hand.

const FONTS = [['Arimo', 'arimo/files/arimo', 400], ['Arimo', 'arimo/files/arimo', 700], ['Roboto Mono', 'roboto-mono/files/roboto-mono', 400], ['Roboto Mono', 'roboto-mono/files/roboto-mono', 700]];
await Promise.all(FONTS.map(async ([name, path, weight]) => {
  const face = new FontFace(name, `url(./node_modules/@fontsource/${path}-latin-${weight}-normal.woff2)`, { weight: String(weight) });
  document.fonts.add(await face.load());
}));
const ask = new URLSearchParams(location.search), demo = ['handoff', 'research'].find((name) => name === ask.get('film'));
const { makeFilm } = await import(demo ? `./${demo}.js` : './film.js'), { ACTIVITY } = await import('./activity.js');
const canvas = document.getElementById('film');
const film = makeFilm(canvas, Number(ask.get('w') ?? 1920), Number(ask.get('h') ?? 1080));
window.film = film;
window.activityIsReal = Boolean(demo) || ACTIVITY.real;
/** Draws a frame and posts it to the renderer. */
window.shoot = async (t, length, quality, scale, to) => {
  film.frame(t, length, quality);
  let from = canvas;
  if (scale !== 1) {
    from = new OffscreenCanvas(canvas.width * scale, canvas.height * scale);
    const g = from.getContext('2d');
    g.imageSmoothingQuality = 'high'; g.drawImage(canvas, 0, 0, from.width, from.height);
  }
  const blob = from.convertToBlob ? await from.convertToBlob({ type: 'image/png' }) : await new Promise((done) => from.toBlob(done, 'image/png'));
  await fetch(to, { method: 'POST', body: blob });
};
if (ask.has('play')) {
  const start = performance.now() - Number(ask.get('play') || 0) * 1000;
  const tick = () => { film.frame(((performance.now() - start) / 1000) % film.END, 1 / 60, 0); requestAnimationFrame(tick); };
  tick();
}
