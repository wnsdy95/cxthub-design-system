// The numbers of the profile page. Which days were active, and how dark each one is, stays out of the repository: it is
// read from activity.local.json, which Git ignores: { "stats": [[label, value], ...], "days": [["2026-12-01", 1..4], ...] }.
// Without that file the film shows placeholder days, and render.mjs refuses to make a master.
const day = (n) => new Date(Date.UTC(2026, 10, 28 + n)).toISOString().slice(0, 10);
const streak = Array.from({ length: 30 }, (_, i) => [day(i), 1 + ((i * 7 + (i >> 2)) % 4)]);
const before = [-13, -12, -11, -9, -8, -5, -4, -2].map((n, i) => [day(n), 1 + (i % 3)]);
const local = await fetch('./activity.local.json').then((r) => (r.ok ? r.json() : undefined), () => undefined);

export const ACTIVITY = {
  real: Boolean(local),
  to: '2026-12-27',
  total: 65285825,
  stats: local?.stats ?? [['Total', '65.3M'], ['Active days', '38 days'], ['Longest streak', '30 days']],
  days: local?.days ?? [...before, ...streak],
};
