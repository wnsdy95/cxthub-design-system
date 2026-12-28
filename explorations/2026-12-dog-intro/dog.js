// The dog, drawn live. It is a small white Maltese made of brush strokes and a few ovals: one stroke for the body, a
// round head with a muzzle, a tuft and two long ears, four short legs and a slim tail. Every frame they are posed,
// turned to the camera and flattened, and one smooth line is drawn around all of them, so the dog can be seen from any
// side and move without steps.
// There is no shading and no line inside it. The proportions are those of the earlier frames, which were drawn after
// the owner's own videos.
//
// Units: the dog is about 400 high. x is to its left, y down (the ground is at GY), z forward.
const Dog = (() => {
  const HY = 150, BY = 256, GY = 410, ZC = -80, RAD = Math.PI / 180, TAU = Math.PI * 2;

  // Standing still. th: heading (0 at the viewer, 90 in profile to the left, 180 away); el: how high the camera is.
  const STAND = { th: 90, el: 8, lens: 1100, roll: 0, pitch: 0, crouch: 0, lift: 0, long: 0, arch: 0, head: 0, nod: 0, tilt: 0, ear: .1, sweep: 0, tail: 66, curl: 18, plume: 1, brush: 26, wag: 0, swish: 0, flick: 0,
    f1u: 0, f1z: 34, f2u: 0, f2z: 22, h1u: 0, h1z: -190, h2u: 0, h2z: -206 };
  const pose = (...more) => Object.assign({}, STAND, ...more);
  const blend = (a, b, k) => { const o = {}; for (const n in a) o[n] = a[n] + (b[n] - a[n]) * k; return o; };

  // What the camera sees of a pose, flat, with the ground under the dog at 0, 0: ovals [x, y, a, b, turn] and strands,
  // each a row of [x, y, r].
  const between = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), hyp = Math.hypot;
  function parts(p) {
    const ovals = [], strands = [];
    const ct = Math.cos(p.th * RAD), st = Math.sin(p.th * RAD), ce = Math.cos(p.el * RAD), se = Math.sin(p.el * RAD),
      cp = Math.cos(p.pitch * RAD), sp = Math.sin(p.pitch * RAD), cr = Math.cos(p.roll * RAD), sr = Math.sin(p.roll * RAD),
      cn = Math.cos(p.nod * RAD), sn = Math.sin(p.nod * RAD), ch = Math.cos(p.head * RAD), sh = Math.sin(p.head * RAD), ci = Math.cos(p.tilt * RAD), si = Math.sin(p.tilt * RAD);
    // The turns, on directions: the head on the body, the body on the ground, all of it to the camera.
    const headTurn = ([x, y, z]) => { [x, y] = [x * ci - y * si, y * ci + x * si]; [y, z] = [y * cn - z * sn, z * cn + y * sn]; return [x * ch + z * sh, y, z * ch - x * sh]; };
    const bodyTurn = ([x, y, z]) => [x, y * cp - z * sp, z * cp + y * sp];
    const ground = ([x, y, z]) => [x * cr + y * sr, y * cr - x * sr, z];
    const view = ([x, y, z]) => { const a = x * ct - z * st, d = z * ct + x * st; return [a, y * ce + d * se, d * ce - y * se]; };
    const own = ([x, y, z]) => { const t = bodyTurn([x, y - BY, z - ZC]); return [t[0], t[1] + BY + p.crouch, t[2] + ZC]; };      // from the body, in the dog's own space
    const skull = ([x, y, z]) => { const t = headTurn([x, y - HY, z - 40]); return own([t[0], t[1] + HY, t[2] + 40]); };      // and from the head
    const flat = ([x, y, z], r = 0) => { const t = ground([x, y - GY, z]), v = view([t[0], t[1] - p.lift, t[2] - ZC]), k = p.lens / (p.lens - v[2]); return [v[0] * k, v[1] * k, r * k]; };
    // An ellipsoid of the head is an ellipse on screen, whichever way it is turned.
    const blob = (c, r, head = true) => {
      const o = flat((head ? skull : own)(c), 1); let xx = 0, xy = 0, yy = 0;
      for (let i = 0; i < 3; i++) { let e = [i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0]; if (head) e = headTurn(e); e = view(ground(bodyTurn(e))); const u = e[0] * r[i], v = e[1] * r[i]; xx += u * u; xy += u * v; yy += v * v; }
      const m = (xx + yy) / 2, d = hyp((xx - yy) / 2, xy); ovals.push([o[0], o[1], Math.sqrt(m + d) * o[2], Math.sqrt(Math.max(1, m - d)) * o[2], .5 * Math.atan2(2 * xy, xx - yy)]);
    };
    // A strand is one brush stroke: it runs through its points in a curve, and is as wide as each of them says.
    const strand = (pts, n = 3, end) => {
      const q = pts.map(([v, r]) => flat(v, r)), line = [q[0]];
      for (let i = 0; i < q.length - 1; i++) { const a = q[i - 1] || q[i], b = q[i], c = q[i + 1], d = q[i + 2] || c;
        for (let j = 1; j <= n; j++) { const k = j / n; line.push(b.map((v, m) => v + .5 * k * (c[m] - a[m] + k * (2 * a[m] - 5 * v + 4 * c[m] - d[m] + k * (3 * (v - c[m]) + d[m] - a[m]))))); } }
      if (end) line.push(flat(end[0], end[1])); strands.push(line);
    };

    // The body: one stroke from the rump over the waist and the chest up the neck into the head.
    const L = p.long, A = p.arch;
    strand([[own([0, BY + 4, -166 - L]), 60], [own([0, BY - 4 - A * .8 + Math.max(0, L) * .1, -104 - L * .5]), 57.5], [own([0, BY + 5 - A * .3 + Math.max(0, L) * .22, -32 + L * .2]), 62.5], [own([0, BY - 10, 16 + L * .4]), 63], [own([0, BY - 56, 29 + L * .3]), 49], [skull([0, HY + 14, 47]), 47]], 2); blob([0, BY - 4 - A * .8, -96 - L * .4], [76, 48, 84], false);      // broad in the back, which only shows from behind
    // The legs. A two-bone leg keeps its length: the joint goes out as the ends come near.
    const joint = (a, b, l1, l2, out) => { const d = Math.max(1, hyp(b[1] - a[1], b[2] - a[2])), e = Math.min(d, l1 + l2), u = (l1 * l1 - l2 * l2 + e * e) / (2 * e), h = Math.sqrt(Math.max(0, l1 * l1 - u * u)) * out, y = (b[1] - a[1]) / d, z = (b[2] - a[2]) / d;
      return [a[0] + (b[0] - a[0]) * u / d, a[1] + y * u + z * h, a[2] + z * u - y * h]; };
    // The toes: flat on the ground, under the paw as it pushes off, and in line with the leg when it is off the ground.
    const toes = (from, paw, up, l, hang = 0) => { const y = paw[1] - from[1], z = paw[2] - from[2], d = hyp(y, z) || 1, k = Math.min(1, Math.max(up / 46, (-z - 12) / 40)); return [paw[0], paw[1] + Math.min(up + 1, (.06 + (y / d + hang * Math.max(0, -z / d) - .06) * k) * l), paw[2] + (1 + (z / d - 1) * k) * l]; };
    const back = Math.max(0, -ct);      // from behind the hind paws are a little wider than the ankle
    for (const [sd, fu, fz, hu, hz] of [[-1, p.f1u, p.f1z, p.h1u, p.h1z], [1, p.f2u, p.f2z, p.h2u, p.h2z]]) {
      const sho = own([sd * 26, BY + 12, 28 + L * .4]), paw = [sd * 42, GY - 14 - fu, fz], elb = joint(sho, paw, 64, 68, 1); elb[1] = Math.min(elb[1], GY - 26);
      strand([[sho, 48], [elb, 30], [between(elb, paw, .55), 22.5], [paw, 20], [toes(elb, paw, fu, 19), 17]], 3);
      const hip = own([sd * 30, BY + 14, -164 - L]), toe = [sd * 48, GY - 14 - hu, hz], d = hyp(hip[1] - toe[1], hip[2] - toe[2]) || 1, a = Math.atan2(hip[2] - toe[2], toe[1] - hip[1]) + Math.min(1.6, Math.max(0, (180 - d) / 60)) * (-.55 + .9 * Math.min(1, Math.max(0, (hip[2] - toe[2]) / 90))),
        hock = [sd * 48, toe[1] - 40 * Math.cos(a), toe[2] + 40 * Math.sin(a)], knee = joint(hip, hock, 60, 60, -1); knee[1] = Math.min(knee[1], GY - 34);
      strand([[hip, Math.min(54, GY + 4 - hip[1])], [knee, 38], [hock, 21 - 1.5 * back], [toe, 20 + 2 * back], [toes(hock, toe, hu, 18, .55), 17.5 + 2.5 * back]], 3);
    }
    // The head: a round skull with a tuft on it, and a short square muzzle under a clear stop.
    blob([0, HY - 6, 63], [80, 79, 83]); blob([0, HY - 42, 44], [50, 44, 46]);
    strand([[skull([0, HY + 24, 100]), 44], [skull([0, HY + 16, 164]), 21], [skull([0, HY + 40, 158]), 25], [skull([0, HY + 44, 108]), 37]], 1);
    for (const sd of [-1, 1]) {      // a long ear on a hinge: it hangs, lifts to the side and streams back, and its end hangs behind
      const sw = p.sweep * RAD, k = Math.sin(sw), a = (-86 + 110 * p.ear) * RAD, out = Math.cos(a) * Math.cos(sw) * sd, down = -Math.sin(a) * Math.cos(sw), row = []; let q = [sd * (58 - 14 * k), HY - 24, 18];
      for (let i = 0; i < 4; i++) { row.push([skull(q), [20, 25, 25, 19][i]]); const y = down + (.12 + .24 * k) * i, l = 28 / hyp(out, y, k); q = [q[0] + out * l, q[1] + y * l, q[2] - k * l]; }
      strand(row, 2);
    }
    // The tail: slim, and less than half as thick at its round tip, in one sweep.
    const row = []; let q = [0, BY - 20 + 28 * Math.min(1, Math.max(0, -p.tail / 70)), -196 - L], dir = p.tail;
    for (let i = 0; i <= 16; i++) {
      const k = i / 16, w = (p.wag + (p.swish - p.wag) * k) * RAD, s = p.brush * .375, c = Math.cos(w) * s; row.push(flat(own(q), 3 + (18.5 - 5 * k - 7.5 * k * k) * p.plume));
      q = [q[0] + Math.sin(w) * s, q[1] - Math.sin(dir * RAD) * c, q[2] - Math.cos(dir * RAD) * c]; dir += p.curl * .375 + p.flick * .75 * (k - .47);
    }
    strands.push(row);
    return { ovals, strands };
  }

  // One line around all the parts. Every part adds to a field that falls off with the distance from it, so where two of
  // them meet they flow into each other, as ink does; the line is where the field is 1. It is followed over a grid. (TRIM takes off what the field adds.)
  const JOIN = [[], [3, 0], [0, 1], [3, 1], [1, 2], [3, 0, 1, 2], [0, 2], [3, 2], [2, 3], [2, 0], [0, 1, 2, 3], [2, 1], [1, 3], [1, 0], [0, 3], []];
  const FAR = 1e6;
  let field = new Float32Array(0), close = field, near = new Int32Array(0), next = near;
  // X, Y: where the middle of the dog stands on screen; size: screen pixels per unit. The line can flow into another
  // shape: far(x, y) is the distance to that one, and k how much of the way it has gone.
  function outline(p, path, X, Y, size, k = 0, far) {
    const back = Math.max(0, -Math.cos(p.th * RAD)), SOFT = 6.5 + 4 * back, TRIM = 4 + back;      // from behind, the volumes lie over each other and need a softer line
    const { ovals, strands } = parts(p), M = SOFT * 4, CELL = Math.min(6, Math.max(4, 3 / size));      // a small dog needs a coarser grid
    const box = ovals.map(([x, y, a, b, r]) => { const w = hyp(a * Math.cos(r), b * Math.sin(r)) + M, h = hyp(a * Math.sin(r), b * Math.cos(r)) + M; return [x - w, y - h, x + w, y + h]; });
    const span = (q) => { const o = [1e9, 1e9, -1e9, -1e9]; for (const [x, y, r] of q) { o[0] = Math.min(o[0], x - r - M); o[1] = Math.min(o[1], y - r - M); o[2] = Math.max(o[2], x + r + M); o[3] = Math.max(o[3], y + r + M); } return o; }, all = [...box, ...strands.map(span)];
    const x0 = Math.min(...all.map((b) => b[0])) - CELL, y0 = Math.min(...all.map((b) => b[1])) - CELL, nx = Math.ceil((Math.max(...all.map((b) => b[2])) - x0) / CELL) + 2, ny = Math.ceil((Math.max(...all.map((b) => b[3])) - y0) / CELL) + 2;
    if (field.length < nx * ny) { field = new Float32Array(nx * ny * 2); close = new Float32Array(nx * ny * 2).fill(FAR); near = new Int32Array(nx * ny * 2); next = new Int32Array(nx * ny * 4); } field.fill(0); next.fill(-1);
    const cells = ([l, t, r, b]) => [Math.ceil((l - x0) / CELL), Math.ceil((r - x0) / CELL), Math.ceil((t - y0) / CELL), Math.ceil((b - y0) / CELL)];
    ovals.forEach(([x, y, a, b, r], n) => {
      const c = Math.cos(r), s = Math.sin(r), [i0, i1, j0, j1] = cells(box[n]);
      for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const px = i * CELL + x0 - x, py = j * CELL + y0 - y, u = (px * c + py * s) / a, v = (py * c - px * s) / b, g = Math.sqrt(u * u + v * v), e = u / a, f = v / b; field[j * nx + i] += Math.exp(-((g < .1 ? -Math.min(a, b) : g * (g - 1) / Math.sqrt(e * e + f * f)) + TRIM) / SOFT); }
    });
    for (const q of strands) {      // of a strand the nearest piece counts, and only that one
      let touched = 0;
      for (let m = 1; m < q.length; m++) {      // a piece is two circles and the straight lines that touch both of them
        const [x, y, r] = q[m - 1], dx = q[m][0] - x, dy = q[m][1] - y, l = Math.sqrt(dx * dx + dy * dy) || 1e-9, c = dx || dy ? dx / l : 1, s = dy / l, w = Math.max(-.97, Math.min(.97, (q[m][2] - r) / l)), lean = w / Math.sqrt(1 - w * w), [i0, i1, j0, j1] = cells(span([q[m - 1], q[m]]));
        for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) { const px = i * CELL + x0 - x, py = j * CELL + y0 - y, h = px * c + py * s, v = Math.abs(py * c - px * s), k = Math.min(l, Math.max(0, h + v * lean)), d = Math.sqrt((h - k) * (h - k) + v * v) - r - w * k, n = j * nx + i;
          if (d < close[n]) { if (close[n] === FAR) near[touched++] = n; close[n] = d; } }
      }
      while (touched) { const n = near[--touched]; field[n] += Math.exp(-(close[n] + TRIM) / SOFT); close[n] = FAR; }
    }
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
      const z = raw.length; let line = raw, area = 0; raw.forEach((q, i) => { const r = raw[(i + 1) % z]; area += q[0] * r[1] - r[0] * q[1]; }); if (z * CELL < (area > 0 ? 160 : 230)) continue;      // a speck between two legs
      // Where two parts meet, the corner between them is filled, as ink fills it: there every point goes toward the middle of its
      // neighbors. Then a few passes, there and a little further back again so that nothing
      // shrinks, take out what is short and leave the long curves alone.
      for (let n = 0; n < 28; n++) {
        const f = n === 0 ? .5 : (n < 14 ? .5 : n & 1 ? -.52 : .5) * (1 - k), was = line; line = new Array(z);
        for (let i = 0, a = was[z - 1]; i < z; i++) { const q = was[i], b = was[i < z - 1 ? i + 1 : 0], u = (a[0] + b[0]) / 2 - q[0], v = (a[1] + b[1]) / 2 - q[1], go = n && n < 14 && ((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) * area > 0 ? 0 : f; line[i] = [q[0] + go * u, q[1] + go * v]; a = q; }
      }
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
    hz: [-128, -84, -206, -300, -330, -304, -252, -190], hu: [30, 0, 0, 14, 58, 84, 76, 58],
    pitch: [-3, 4, 10, 8, 1, -7, -10, -7], crouch: [-20, 6, 12, -4, -20, -10, 8, 4], long: [-14, -6, 10, 24, 30, 16, -2, -14], arch: [20, 12, 0, -6, -8, 0, 10, 18],
    ear: [.76, .64, .5, .46, .56, .76, .9, .86], nod: [0, -5, -8, -5, 0, 5, 7, 4], sweep: [68, 64, 62, 64, 68, 72, 74, 72] };
  function gallop(phase, more) {
    const o = { ...STAND }, g = (n, d = 0) => curve(G[n], phase + d), near = (mid, half) => { const d = Math.abs(((phase - mid + .5) % 1 + 1) % 1 - .5); return d < half ? .5 + .5 * Math.cos(d / half * Math.PI) : 0; };
    const f = -.09 * (1 - .3 * Math.min(1, 1.25 * near(.76, .3)) - .5 * near(.27, .3)), h = -.06 * (1 - .92 * near(.73, .25)) - .05 * near(.965, .125);      // how far the second leg of a pair is behind the first; it stays the same while its paw is down
    o.f1z = g('fz'); o.f1u = Math.max(0, g('fu')); o.f2z = g('fz', f); o.f2u = Math.max(0, g('fu', f)); o.h1z = g('hz'); o.h1u = Math.max(0, g('hu')); o.h2z = g('hz', h); o.h2u = Math.max(0, g('hu', h));
    for (const n of ['pitch', 'crouch', 'long', 'arch', 'ear', 'nod', 'sweep']) o[n] = g(n);
    const swing = (mean, by, at) => mean + by * Math.cos((phase - at) * TAU), root = swing(30, 20, .78), mid = swing(68, 30, .85), end = swing(114, 42, .92); o.tail = root; o.curl = (end - root) / 6; o.flick = ((root + end) / 2 - mid) / 1.5; return Object.assign(o, more);
  }
  // Sitting, as in the logo; bowing to play, chest down and rump up; and the leap.
  const SIT = pose({ th: 80, el: 4, pitch: 38.9, crouch: 15, nod: -34.5, f1z: 3, f2z: -4, h1z: -79, h2z: -130, long: -22, arch: 6, ear: .6, sweep: 3, tail: 22, curl: 22.5, plume: 1, brush: 33 });      // fitted to the logo's outline
  const BOW = pose({ pitch: -20, crouch: 34, nod: 26, f1z: 150, f2z: 132, h1z: -196, h2z: -214, long: 12, arch: -8, tail: 76, curl: 11, ear: .5, sweep: 20 });
  const COIL = pose({ pitch: 4, crouch: 78, nod: 16, f1z: 74, f2z: 58, h1z: -118, h2z: -136, long: -24, arch: 26, tail: 22, curl: 12, ear: 0, sweep: 30 });
  const LEAP = pose({ pitch: 16, crouch: -10, nod: -10, f1z: 176, f1u: 96, f2z: 154, f2u: 88, h1z: -330, h1u: 32, h2z: -302, h2u: 38, long: 34, arch: -10, tail: 46, curl: 6, ear: .42, sweep: 62 });
  // Coming down: the front paws reach for the ground, the hind ones trail, ears and tail float up. Then the weight of it.
  const DROP = { ...LEAP, pitch: -12, crouch: -2, nod: 4, f1z: 150, f1u: 36, f2z: 128, f2u: 34, h1z: -300, h1u: 74, h2z: -276, h2u: 84, long: 20, tail: 72, curl: 14, ear: .62, sweep: 46 };
  const LAND = { ...COIL, pitch: -6, crouch: 44, nod: 2, f1z: 40, f2z: 26, tail: 84, curl: 12, ear: .45 };
  return { STAND, SIT, BOW, COIL, LEAP, DROP, LAND, pose, blend, gallop, outline };
})();
