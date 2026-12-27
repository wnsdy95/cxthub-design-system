// The numbers of the profile page. `days` holds the level (1 to 4) of each active day.
// PLACEHOLDER: which days were active and how dark each one is are not known yet. They must be replaced by those of the
// real page before the master is made (render.mjs refuses a master while `real` is false).
const day = (n) => new Date(Date.UTC(2026, 10, 28 + n)).toISOString().slice(0, 10);
const streak = Array.from({ length: 30 }, (_, i) => [day(i), 1 + ((i * 7 + (i >> 2)) % 4)]);
const before = [-13, -12, -11, -9, -8, -5, -4, -2].map((n, i) => [day(n), 1 + (i % 3)]);

export const ACTIVITY = {
  real: false,
  to: '2026-12-27',
  total: 65285825,
  stats: [['Total', '65.3M'], ['Active days', '38 days'], ['Longest streak', '30 days']],
  days: [...before, ...streak],
};
