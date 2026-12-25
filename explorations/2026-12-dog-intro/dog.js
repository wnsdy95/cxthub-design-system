// The dog, drawn live. It is a small white Maltese made of rounded volumes: a chest, a waist and a pelvis, a head with
// a muzzle, a topknot and two long ears, four short legs and a plume of a tail. Every frame the volumes are posed,
// turned to the camera and flattened, and one smooth line is drawn around all of them, so the dog can be seen from any
// side and move without steps.
// There is no shading and no line inside it. The proportions are those of the earlier frames, which were drawn after
// the owner's own videos.
//
// Units: the dog is about 400 high. x is to its left, y down (the ground is at GY), z forward.
const Dog = (() => {
  const HY = 150, BY = 256, GY = 410, ZC = -80, RAD = Math.PI / 180, TAU = Math.PI * 2;

  // Standing still. th: heading (0 at the viewer, 90 in profile to the left, 180 away); el: how high the camera is.
  const STAND = { th: 90, el: 8, lens: 1100, roll: 0, pitch: 0, crouch: 0, lift: 0, long: 0, arch: 0, head: 0, nod: 0, tilt: 0, ear: .1, sweep: 0, tail: 78, curl: 34, plume: 1, brush: 22, wag: 0,
    f1u: 0, f1z: 34, f2u: 0, f2z: 22, h1u: 0, h1z: -190, h2u: 0, h2z: -206 };
  const pose = (...more) => Object.assign({}, STAND, ...more);
  const blend = (a, b, k) => { const o = {}; for (const n in a) o[n] = a[n] + (b[n] - a[n]) * k; return o; };

  // What the camera sees of a pose, flat, with the ground under the dog at 0, 0: ovals [x, y, a, b, turn] and limbs
  // [x, y, r, x, y, r].
  function parts(p) {
    const ovals = [], limbs = [];
    const ct = Math.cos(p.th * RAD), st = Math.sin(p.th * RAD), ce = Math.cos(p.el * RAD), se = Math.sin(p.el * RAD),
      cp = Math.cos(p.pitch * RAD), sp = Math.sin(p.pitch * RAD), cr = Math.cos(p.roll * RAD), sr = Math.sin(p.roll * RAD),
      cn = Math.cos(p.nod * RAD), sn = Math.sin(p.nod * RAD), ch = Math.cos(p.head * RAD), sh = Math.sin(p.head * RAD), ci = Math.cos(p.tilt * RAD), si = Math.sin(p.tilt * RAD);
    // The turns, on directions: the head on the body, the body on the ground, all of it to the camera.
    const headTurn = ([x, y, z]) => { [x, y] = [x * ci - y * si, y * ci + x * si]; [y, z] = [y * cn - z * sn, z * cn + y * sn]; return [x * ch + z * sh, y, z * ch - x * sh]; };
    const bodyTurn = ([x, y, z]) => [x, y * cp - z * sp, z * cp + y * sp];
    const ground = ([x, y, z]) => [x * cr + y * sr, y * cr - x * sr, z];
    const view = ([x, y, z]) => { const a = x * ct - z * st, d = z * ct + x * st; return [a, y * ce + d * se, d * ce - y * se]; };
    const at = (q, body, head) => {      // a point, to the camera's space
      let [x, y, z] = q;
      if (head) { const t = headTurn([x, y - HY, z - 40]); x = t[0]; y = t[1] + HY; z = t[2] + 40; }
      if (body) { const t = bodyTurn([x, y - BY, z - ZC]); x = t[0]; y = t[1] + BY + p.crouch; z = t[2] + ZC; }
      const t = ground([x, y - GY, z]); return view([t[0], t[1] - p.lift, t[2] - ZC]);
    };
    const flat = (v) => { const k = p.lens / (p.lens - v[2]); return [v[0] * k, v[1] * k, k]; };
    // An ellipsoid is an ellipse on screen, whichever way it is turned.
    const blob = (c, r, body = true, head = false, axes) => {
      const o = flat(at(c, body, head)); let xx = 0, xy = 0, yy = 0;
      for (let i = 0; i < 3; i++) { let e = axes ? axes[i] : [i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0]; if (head) e = headTurn(e); if (body) e = bodyTurn(e); e = view(ground(e)); const u = e[0] * r[i], v = e[1] * r[i]; xx += u * u; xy += u * v; yy += v * v; }
      const m = (xx + yy) / 2, d = Math.hypot((xx - yy) / 2, xy); ovals.push([o[0], o[1], Math.sqrt(m + d) * o[2], Math.sqrt(Math.max(1, m - d)) * o[2], .5 * Math.atan2(2 * xy, xx - yy)]);
    };
    const limb = (a, b, ra, rb) => { const A = flat(a), B = flat(b); limbs.push([A[0], A[1], ra * A[2], B[0], B[1], rb * B[2]]); };      // two round ends and what is between them

    // The body.
    blob([0, BY - p.arch, -80], [68, 62 - p.long * .15, 100]); blob([0, BY + 2, -150 - p.long], [70, 66, 72]); blob([0, BY - 2, 14 + p.long * .4], [72, 72, 68]); blob([0, BY - 44, 40 + p.long * .3], [54, 56, 50]);
    // The legs: a thigh or a shoulder, a joint, a paw on the ground.
    for (const [sd, fu, fz, hu, hz] of [[-1, p.f1u, p.f1z, p.h1u, p.h1z], [1, p.f2u, p.f2z, p.h2u, p.h2z]]) {
      const joint = (a, b, len, out) => {      // a two-bone leg keeps its length: the joint goes out as the paw comes near
        const d = Math.hypot(b[1] - a[1], b[2] - a[2]) || 1, h = Math.sqrt(Math.max(0, len * len - d * d)) / 2 * out, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
        return [m[0], m[1] + (b[2] - a[2]) / d * h, m[2] - (b[1] - a[1]) / d * h]; };
      const own = (q) => { const t = bodyTurn([q[0], q[1] - BY, q[2] - ZC]); return [t[0], t[1] + BY + p.crouch, t[2] + ZC]; };      // from the body, in the dog's own space
      const sho = own([sd * 46, BY + 26, 30 + p.long * .4]), paw = [sd * 48, GY - 14 - fu, fz], elb = joint(sho, paw, 120, 1);
      limb(at(sho), at(elb), 34, 25); limb(at(elb), at(paw), 25, 18); blob([paw[0], paw[1] - 1, paw[2] + 8], [23, 17, 30], false);
      const hip = own([sd * 50, BY + 18, -172 - p.long]), toe = [sd * 54, GY - 14 - hu, hz], hock = joint(hip, toe, 134, -1);
      blob([sd * 42, BY + 14, -162 - p.long], [38, 54, 58]); limb(at(hip), at(hock), 40, 26); limb(at(hock), at(toe), 26, 18); blob([toe[0], toe[1] - 1, toe[2] + 8], [23, 17, 30], false);
    }
    // The head.
    blob([0, HY, 70], [88, 80, 84], true, true); blob([0, HY + 40, 140], [37, 30, 48], true, true); blob([0, HY - 50, 60], [54, 42, 54], true, true);
    for (const sd of [-1, 1]) {      // a long ear on a hinge: it hangs, lifts to the side and streams back
      const a = (-86 + 110 * p.ear) * RAD, s = p.sweep * RAD, dir = [sd * Math.cos(a) * Math.cos(s), -Math.sin(a) * Math.cos(s), -Math.sin(s)], w = 58;
      const u = [-sd * dir[1], sd * dir[0], 0], ul = Math.hypot(u[0], u[1]) || 1, side = [u[0] / ul, u[1] / ul, 0], up = [dir[1] * side[2] - dir[2] * side[1], dir[2] * side[0] - dir[0] * side[2], dir[0] * side[1] - dir[1] * side[0]];
      blob([sd * 60 + dir[0] * 42, HY - 22 + dir[1] * 46, 30 + dir[2] * 46], [w, 24, 36], true, true, [dir, side, up]);
    }
    // The tail: a plume that grows fuller toward its end.
    let q = [0, BY - 30, -200 - p.long], dir = p.tail, last = at(q, true), was = 24; const full = [24, 31, 37, 40, 37, 29, 17], half = p.brush / 2;
    for (let i = 1; i <= 12; i++) {
      q = [q[0] + p.wag * .035 * (i / 2 + .5), q[1] - Math.sin(dir * RAD) * half, q[2] - Math.cos(dir * RAD) * half]; dir += p.curl / 2;
      const f = i / 2, n = Math.floor(f), wide = full[n] + ((full[n + 1] || full[n]) - full[n]) * (f - n), now = at(q, true); limb(last, now, was * p.plume, wide * p.plume); last = now; was = wide;
    }
    return { ovals, limbs };
  }

  // One line around all the parts. Every part adds to a field that falls off with the distance from it, so where two of
  // them meet they flow into each other, as ink does; the line is where the field is 1. It is followed over a grid. (TRIM takes off what the field adds.)
  const JOIN = [[], [3, 0], [0, 1], [3, 1], [1, 2], [3, 0, 1, 2], [0, 2], [3, 2], [2, 3], [2, 0], [0, 1, 2, 3], [2, 1], [1, 3], [1, 0], [0, 3], []];
  let field = new Float32Array(0), next = new Int32Array(0);
  // X, Y: where the middle of the dog stands on screen; size: screen pixels per unit. The line can flow into another
  // shape: far(x, y) is the distance to that one, and k how much of the way it has gone.
  function outline(p, path, X, Y, size, k = 0, far) {
    const back = Math.max(0, -Math.cos(p.th * RAD)), SOFT = 6.5 + 4 * back, TRIM = 4 + 2 * back;      // from behind, the volumes lie over each other and need a softer line
    const { ovals, limbs } = parts(p), box = [], M = SOFT * 4, CELL = Math.min(6, Math.max(4, 3 / size));      // a small dog needs a coarser grid
    for (const [x, y, a, b, r] of ovals) { const w = Math.hypot(a * Math.cos(r), b * Math.sin(r)) + M, h = Math.hypot(a * Math.sin(r), b * Math.cos(r)) + M; box.push([x - w, y - h, x + w, y + h]); }
    for (const [x, y, r, x2, y2, r2] of limbs) box.push([Math.min(x - r, x2 - r2) - M, Math.min(y - r, y2 - r2) - M, Math.max(x + r, x2 + r2) + M, Math.max(y + r, y2 + r2) + M]);
    const x0 = Math.min(...box.map((b) => b[0])) - CELL, y0 = Math.min(...box.map((b) => b[1])) - CELL, nx = Math.ceil((Math.max(...box.map((b) => b[2])) - x0) / CELL) + 2, ny = Math.ceil((Math.max(...box.map((b) => b[3])) - y0) / CELL) + 2;
    if (field.length < nx * ny) { field = new Float32Array(nx * ny * 2); next = new Int32Array(nx * ny * 4); } field.fill(0); next.fill(-1);
    const add = ([l, t, r, b], away) => { for (let j = Math.ceil((t - y0) / CELL); j * CELL + y0 < b; j++) for (let i = Math.ceil((l - x0) / CELL); i * CELL + x0 < r; i++) field[j * nx + i] += Math.exp(-(away(i * CELL + x0, j * CELL + y0) + TRIM) / SOFT); };
    ovals.forEach(([x, y, a, b, r], n) => { const c = Math.cos(r), s = Math.sin(r); add(box[n], (px, py) => { const u = ((px - x) * c + (py - y) * s) / a, v = ((py - y) * c - (px - x) * s) / b, g = Math.sqrt(u * u + v * v), e = u / a, f = v / b; return g < .1 ? -Math.min(a, b) : g * (g - 1) / Math.sqrt(e * e + f * f); }); });
    limbs.forEach(([x, y, r, x2, y2, r2], n) => { const dx = x2 - x, dy = y2 - y, l = dx * dx + dy * dy || 1; add(box[ovals.length + n], (px, py) => { const k = Math.min(1, Math.max(0, ((px - x) * dx + (py - y) * dy) / l)); const u = px - x - dx * k, v = py - y - dy * k; return Math.sqrt(u * u + v * v) - r - (r2 - r) * k; }); });
    if (k) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const n = j * nx + i, v = Math.max(-6, Math.log(field[n] + 1e-9)); field[n] = Math.exp(v + (Math.max(-6, -far(i * CELL + x0, j * CELL + y0) / SOFT) - v) * k); }
    // Each cell of the grid that the line crosses joins two of its edges: 2n is the edge to the right of point n, 2n + 1 the one below it.
    const starts = [];
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const n = j * nx + i, kind = (field[n] > 1) + 2 * (field[n + 1] > 1) + 4 * (field[n + nx + 1] > 1) + 8 * (field[n + nx] > 1); if (kind === 0 || kind === 15) continue;
      const top = 2 * n, edge = [top, top + 3, top + 2 * nx, top + 1], go = JOIN[kind]; for (let k = 0; k < go.length; k += 2) { next[edge[go[k]]] = edge[go[k + 1]]; starts.push(edge[go[k]]); }
    }
    const spot = (e) => { const n = e >> 1, m = e & 1 ? n + nx : n + 1, a = Math.log(field[n] + 1e-9), b = Math.log(field[m] + 1e-9), k = Math.min(1, Math.max(0, a / (a - b))), i = n % nx, j = (n - i) / nx; return [X + (x0 + (i + (e & 1 ? 0 : k)) * CELL) * size, Y + (y0 + (j + (e & 1 ? k : 0)) * CELL) * size]; };
    for (const s of starts) {
      if (next[s] < 0) continue; const raw = []; let e = s; while (e >= 0 && next[e] >= 0) { raw.push(spot(e)); const n = next[e]; next[e] = -1; e = n; }
      // Where the line cuts the corner of a cell, two points sit close together and would show as a kink: every point goes halfway to the middle of its neighbors.
      const z = raw.length, line = raw.map((q, i) => { const a = raw[(i + z - 1) % z], b = raw[(i + 1) % z]; return [q[0] / 2 + (a[0] + b[0]) / 4, q[1] / 2 + (a[1] + b[1]) / 4]; });
      let area = 0; line.forEach((q, i) => { const r = line[(i + 1) % line.length]; area += q[0] * r[1] - r[0] * q[1]; }); if (line.length * CELL < (area > 0 ? 80 : 230)) continue;      // a speck between two legs
      line.forEach((q, i) => { const r = line[(i + 1) % line.length], m = [(q[0] + r[0]) / 2, (q[1] + r[1]) / 2]; if (i) path.quadraticCurveTo(q[0], q[1], m[0], m[1]); else path.moveTo(m[0], m[1]); }); const r = line[1 % line.length]; path.quadraticCurveTo(line[0][0], line[0][1], (line[0][0] + r[0]) / 2, (line[0][1] + r[1]) / 2); path.closePath();
    }
    return path;
  }

  // One stride of a gallop, as a share of it from 0 to 1: gathered in the air, hind paws down, the push, stretched in the
  // air, front paws down, over them, and up again. Each leg has its own curve, and the two sides follow each other.
  const curve = (keys, t) => { const n = keys.length; t = ((t % 1) + 1) % 1 * n; const i = Math.floor(t), k = t - i, a = keys[(i + n - 1) % n], b = keys[i], c = keys[(i + 1) % n], d = keys[(i + 2) % n];
    return b + .5 * k * (c - a + k * (2 * a - 5 * b + 4 * c - d + k * (3 * (b - c) + d - a))); };
  //            gathered  hind down  push  leaving  stretched  front down  over  up
  const G = {
    fz: [40, 100, 136, 160, 172, 112, 0, -64], fu: [62, 92, 96, 74, 36, 0, 0, 26],
    hz: [-124, -84, -206, -300, -330, -302, -240, -176], hu: [26, 0, 0, 14, 60, 92, 84, 58],
    pitch: [-3, 4, 10, 8, 1, -7, -10, -7], crouch: [-20, 6, 12, -4, -20, -10, 8, 4], long: [-14, -6, 10, 24, 30, 16, -2, -14], arch: [20, 12, 0, -6, -8, 0, 10, 18],
    ear: [.5, .34, .2, .2, .34, .56, .7, .64], nod: [0, -5, -8, -5, 0, 5, 7, 4], tail: [40, 30, 20, 14, 18, 32, 46, 48], curl: [14, 8, 0, -4, 4, 16, 24, 22], sweep: [50, 56, 62, 64, 60, 54, 48, 48] };
  function gallop(phase, more) {
    const o = { ...STAND }, g = (n, d = 0) => curve(G[n], phase + d);
    o.f1z = g('fz'); o.f1u = Math.max(0, g('fu')); o.f2z = g('fz', -.09); o.f2u = Math.max(0, g('fu', -.09)); o.h1z = g('hz'); o.h1u = Math.max(0, g('hu')); o.h2z = g('hz', -.07); o.h2u = Math.max(0, g('hu', -.07));
    for (const n of ['pitch', 'crouch', 'long', 'arch', 'ear', 'nod', 'tail', 'curl', 'sweep']) o[n] = g(n); return Object.assign(o, more);
  }
  // Sitting, as in the logo; bowing to play, chest down and rump up; and the leap.
  const SIT = pose({ th: 80, el: 4, pitch: 41, crouch: 17, nod: -32, f1z: -12, f2z: 5, h1z: -86, h2z: -166, long: -24, tail: 22, curl: 22.5, plume: .46, brush: 33, ear: .5 });      // fitted to the logo's outline
  const BOW = pose({ pitch: -20, crouch: 34, nod: 26, f1z: 150, f2z: 132, h1z: -196, h2z: -214, long: 12, arch: -8, tail: 96, curl: 14, ear: .5, sweep: 20 });
  const COIL = pose({ pitch: 4, crouch: 78, nod: 16, f1z: 74, f2z: 58, h1z: -118, h2z: -136, long: -24, arch: 26, tail: 22, curl: 12, ear: 0, sweep: 30 });
  const LEAP = pose({ pitch: 16, crouch: -10, nod: -10, f1z: 176, f1u: 96, f2z: 150, f2u: 70, h1z: -330, h1u: 26, h2z: -290, h2u: 4, long: 34, arch: -10, tail: 46, curl: 6, ear: .42, sweep: 62 });
  // Coming down: the front paws reach for the ground, the hind ones trail, ears and tail float up. Then the weight of it.
  const DROP = { ...LEAP, pitch: -12, crouch: -2, nod: 4, f1z: 150, f1u: 36, f2z: 124, f2u: 14, h1z: -300, h1u: 74, h2z: -276, h2u: 92, long: 20, tail: 72, curl: 14, ear: .85, sweep: 40 };
  const LAND = { ...COIL, pitch: -6, crouch: 44, nod: 2, f1z: 40, f2z: 26, tail: 100, curl: 12, ear: .45 };
  return { STAND, SIT, BOW, COIL, LEAP, DROP, LAND, pose, blend, gallop, outline };
})();
