/* LHC part — round 3: ATLAS in section A-A, redrawn as a full cutaway (reviews/lhc-r3.md #2).
   Detector coordinates: z = world x, r = y - BY; the cut is the vertical plane through a barrel-toroid coil (a "small sector"),
   so the coil appears as two solid cut racetracks, with the small-sector muon chambers BIS / BMS / BOS inside and outside it.
   Overall: 46 m long (EO wheels and their wall frames at |z| 23 m), 25 m high (big wheels r 12.5 m). Real radii and lengths:
   beam pipe r 23.5 mm · IBL 33 mm · pixels 50.5/88.5/122.5 mm · SCT 299–514 mm · TRT 0.56–1.07 m · solenoid 1.23–1.28 m (5.3 m long)
   · LAr barrel 1.15–2.25 m (EM accordion 1.50–1.97) · Tile 2.28–3.82 m + girder to 4.25 (barrel 5.8 m, extended barrels 2.6 m)
   · barrel toroid 4.7–10.05 m × 25.3 m · end-cap toroid 0.83–5.35 m × 5 m · NSW at |z| 7 m · big wheels |z| 13–15.3 m · EO |z| 22 m.
   The opening sequence (action A5) moves side A: o.w big wheels, o.e end-cap toroid, o.n JD disk + NSW, o.c LAr end-cap + tile EB. */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, BY = L.BY, CF = L.CF, PI = Math.PI, clamp = XS.clamp, BO = L.BO;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  function hr(g, z0, z1, r0, r1, s) { g.rect(z0, BY + r0, z1 - z0, r1 - r0, s); g.rect(z0, BY - r1, z1 - z0, r1 - r0, s); }
  function lines(g, segs, s) { var c = g.ctx, i; c.beginPath(); for (i = 0; i < segs.length; i += 4) { c.moveTo(segs[i], segs[i + 1]); c.lineTo(segs[i + 2], segs[i + 3]); } g.paint(s); }
  /* vertical (constant z) and horizontal (constant r) line fields, both halves, clipped to the view */
  function vfield(g, z0, z1, r0, r1, step, s) { var a = [], z, za = Math.max(z0, g.visX0(z0) - step), zb = Math.min(z1, g.visX1(z1) + step); for (z = z0 + step / 2 + Math.max(0, Math.floor((za - z0) / step)) * step; z < zb; z += step) a.push(z, BY + r0, z, BY + r1, z, BY - r0, z, BY - r1); lines(g, a, s); }
  function hfield(g, z0, z1, r0, r1, step, s) { var a = [], r; for (r = r0 + step / 2; r < r1; r += step) a.push(z0, BY + r, z1, BY + r, z0, BY - r, z1, BY - r); lines(g, a, s); }
  /* projective (pointing to the IP) cell boundaries of constant eta between radii r0..r1, |z| <= zmax */
  function eta(g, r0, r1, zmax, deta, emax, s) {
    var a = [], e, k; for (e = 0; e <= emax + 1e-6; e += deta) { var sh = Math.sinh(e); for (k = -1; k <= 1; k += 2) { if (!e && k > 0) continue; var za = k * sh * r0, zb = k * sh * r1; if (Math.abs(za) > zmax) continue; zb = clamp(zb, -zmax, zmax); var rb = Math.abs(zb) < Math.abs(k * sh * r1) - 1e-6 ? Math.abs(zb) / sh : r1; a.push(za, BY + r0, zb, BY + rb, za, BY - r0, zb, BY - rb); } }
    lines(g, a, s);
  }

  /* ---------- a muon chamber: MDT (two multilayers of 30 mm tubes on a spacer frame) with RPCs; drawn in one half (sg = ±1) ---------- */
  function mdt(g, z, w, r0, r1, sg, o) {
    o = o || {}; var y0 = BY + sg * r0, y1 = BY + sg * r1, yb = Math.min(y0, y1), h = Math.abs(y1 - y0), px = g.px;
    g.rect(z, yb, w, h, st(C.mdt, px > 20 ? 'fine' : 'hair'));
    if (px < 9) return;
    var ml = h * (o.ml || 0.3);                       // multilayer thickness
    g.rect(z, yb, w, ml, { fill: '#d6dbe0', stroke: INK, lw: 'hair' }); g.rect(z, yb + h - ml, w, ml, { fill: '#d6dbe0', stroke: INK, lw: 'hair' });
    g.rect(z, yb + ml, w, h - 2 * ml, { fill: '#9aa3ad' });                               // spacer frame
    if (px > 22) { var a = [], k, n = Math.max(2, Math.round(w / 0.9)); for (k = 0; k <= n; k++) { var zz = z + w * k / n; a.push(zz, yb + ml, zz, yb + h - ml); if (k < n) a.push(zz, yb + ml, zz + w / n, yb + h - ml); } lines(g, a, { stroke: '#6f7884', lw: 'hair' }); }
    if (px > 70) {                                     // the tubes themselves: 3 layers of Ø 30 mm per multilayer, hexagonal packing
      var pts = [], d = 0.03, j, zt, zs = Math.max(z, g.visX0(z)), ze = Math.min(z + w, g.visX1(z + w)); if (ze > zs) for (j = 0; j < 3; j++) [yb, yb + h - ml].forEach(function (yy) { var ry = yy + (ml - 3 * 0.026) / 2 + 0.013 + j * 0.026; for (zt = z + d / 2 + (j % 2) * d / 2 + Math.max(0, Math.floor((zs - z) / d)) * d; zt < ze; zt += d) pts.push(zt, ry); });
      g.dots(pts, 0.0135, { fill: '#eef1f3', stroke: '#7d8791', lw: 'hair' });
    } else if (px > 14) { var b = []; [yb, yb + h - ml].forEach(function (yy) { for (var q = 1; q < 3; q++) b.push(z, yy + ml * q / 3, z + w, yy + ml * q / 3); }); lines(g, b, { stroke: '#a3acb6', lw: 'hair' }); }
    if (o.rpc) o.rpc.forEach(function (rr) { var ya = BY + sg * rr[0], yc = BY + sg * rr[1]; g.rect(z + 0.05, Math.min(ya, yc), w - 0.1, Math.abs(yc - ya), st('#5f7f6c', 'hair')); if (px > 40) g.line(z + 0.05, (ya + yc) / 2, z + w - 0.05, (ya + yc) / 2, { stroke: '#a9d3b4', lw: 'hair', dash: [2, 2] }); });
    if (px > 30 && o.tag) L.cap(g, o.tag, z + w / 2, BY + sg * (r0 + r1) / 2, Math.min(0.11, h * 0.25), { fill: '#3a4660', minPx: 6 });
  }
  /* rounded racetrack ring (both halves): outer z0..z1 × r0..r1, wall thickness t */
  function race(g, z0, z1, r0, r1, t, rad, sOut, sIn) { [1, -1].forEach(function (sg) { var y0 = sg > 0 ? BY + r0 : BY - r1; g.rrect(z0, y0, z1 - z0, r1 - r0, rad, sOut); g.rrect(z0 + t, y0 + t, z1 - z0 - 2 * t, r1 - r0 - 2 * t, Math.max(0.05, rad - t), sIn); }); }

  /* =========================== feet, rails and the HS access structure (behind everything) =========================== */
  S.back({ z: -13.5, name: 'atlas feet + rails' }, function (g) {
    g.rect(-24, CF, 48, 0.25, st('#9aa3ab')); g.rect(-24, CF + 0.25, 48, 0.1, { fill: '#59616e' });
    var top = BY - 10.05, z;
    for (z = -11.2; z <= 11.21; z += 2.8) {
      g.poly([z - 0.75, CF + 0.35, z + 0.75, CF + 0.35, z + 0.42, top, z - 0.42, top], st('#5b7fa8', 'obj')); g.shadePoly([z + 0.1, CF + 0.35, z + 0.75, CF + 0.35, z + 0.42, top, z + 0.1, top], 0.18);
      g.rect(z - 0.9, CF + 0.25, 1.8, 0.25, st('#3d4654', 'hair')); g.rect(z - 0.55, top - 0.3, 1.1, 0.3, st('#3d4654', 'hair'));
      if (g.px > 10) { g.line(z - 0.55, CF + 0.6, z + 0.4, top - 0.35, { stroke: INK, lw: 'hair' }); g.line(z + 0.55, CF + 0.6, z - 0.4, top - 0.35, { stroke: INK, lw: 'hair' }); }
      if (g.px > 30) L.cap(g, 'FOOT ' + (Math.round((z + 11.2) / 2.8) + 1), z, CF + 1.6, 0.12, { fill: '#e6edf5', minPx: 6 });
    }
    // end-cap rails and air pads
    [-1, 1].forEach(function (s) { g.rect(Math.min(s * 7.5, s * 16), CF + 0.35, 8.5, 0.3, st('#8a9199', 'hair')); });
    [-12, -9, 9, 12].forEach(function (z2) { g.ellipse(z2, CF + 0.72, 0.6, 0.12, st('#8a9199')); });
    g.rect(23.4, CF, 1, 1, st('#6a6f78')); if (g.px > 20) { g.circle(23.9, CF + 0.55, 0.22, { fill: C.hvY, stroke: INK, lw: 'hair' }); [0.3, 2.4, 4.5].forEach(function (a) { g.sector(23.9, CF + 0.55, 0.2, a, a + 1, { fill: INK }); }); }
  });
  S.back({ z: -13.2, name: 'atlas HS access structure', minPx: 3 }, function (g) {
    // two steel access towers in the gaps between the barrel and the big wheels, platforms every 2.6 m, cage ladders
    [-1, 1].forEach(function (s) {
      var za = s * 12.75, zb = s * 12.98, x0 = Math.min(za, zb), y;
      g.rect(x0, CF, 0.23, 25.7, { fill: '#6f9180' });
      for (y = -89.4; y < -66; y += 2.6) { g.rect(x0 - 0.05, y, 0.33, 0.08, st('#6f9180', 'hair')); if (g.px > 18) { g.line(x0 + 0.03, y, x0 + 0.03, y + 2.5, { stroke: '#c9a04a', lw: 'hair' }); g.line(x0 + 0.2, y, x0 + 0.2, y + 2.5, { stroke: '#c9a04a', lw: 'hair' }); } }
    });
  });

  /* =========================== outer services: cryo ring, cable trays, flexible chains, the LAr and cryo feeds =========================== */
  S.back({ z: -12.6, name: 'atlas outer services' }, function (g) {
    var rT = BY + 10.85;
    g.rect(-12.6, rT, 25.2, 0.12, st('#8a9199', 'hair'));                                  // cable tray on the outer chambers
    if (g.px > 8) { [0, 1, 2].forEach(function (k) { g.rect(-12.6, rT + 0.12 + k * 0.04, 25.2, 0.035, { fill: ['#2b2b2b', '#f08a2a', '#3d6fb0'][k] }); }); }
    K.pipe(g, [[-12.4, BY + 11.25], [12.4, BY + 11.25]], 0.22, { color: C.ss });             // barrel-toroid cryo ring (4.5 K helium)
    K.pipe(g, [[12.4, BY + 11.25], [14.0, BY + 11.25], [15.3, -65.0], [17.0, -65.0]], 0.22, { color: C.ss });
    if (g.px > 14) { [-9, -3, 3, 9].forEach(function (z) { g.rect(z - 0.12, BY + 10.97, 0.24, 0.17, st('#59616e', 'hair')); }); L.cap(g, 'barrel-toroid cryo ring · helium at 4.5 K', -4, BY + 11.6, 0.28, { fill: '#3a4660', minPx: 6 }); }
    // bottom: cable trays under the chambers run to the floor trenches
    g.rect(-12.6, BY - 10.95, 25.2, 0.12, st('#8a9199', 'hair'));
  });

  /* =========================== barrel toroid: the cut coil, top and bottom =========================== */
  var BT = { z0: -12.65, z1: 12.65, r0: 4.7, r1: 10.05, t: 0.9 };
  S.back({ z: -12, name: 'atlas barrel toroid coil' }, function (g) {
    var px = g.px;
    race(g, BT.z0, BT.z1, BT.r0, BT.r1, BT.t, 1.3, { cut: 'aluminium', lw: 'cut' }, { fill: '#b4b8b1', stroke: INK, lw: 'fine' });
    // cold mass inside the vacuum vessel: the aluminium-stabilised NbTi double pancake, seen cut
    race(g, BT.z0 + 0.22, BT.z1 - 0.22, BT.r0 + 0.22, BT.r1 - 0.22, 0.46, 1.0, { fill: '#c98a45', stroke: INK, lw: 'fine' }, { fill: '#b4b8b1' });
    race(g, BT.z0 + 0.32, BT.z1 - 0.32, BT.r0 + 0.32, BT.r1 - 0.32, 0.26, 0.9, { fill: '#d9dcd6' }, { fill: '#b4b8b1' });
    if (px > 10) { [1, -1].forEach(function (sg) { [[BT.r0 + 0.38, BT.r0 + 0.52], [BT.r1 - 0.52, BT.r1 - 0.38]].forEach(function (q) { var a = []; for (var k = 0; k < 4; k++) { var rr = q[0] + (q[1] - q[0]) * k / 3; a.push(-11.2, BY + sg * rr, 11.2, BY + sg * rr); } lines(g, a, { stroke: '#b07434', lw: 'hair' }); }); }); }
    // voussoirs (inner ring) and struts (outer ring): the warm structure that joins the 8 coils, seen beyond the cut at 8 places along z
    [-10.5, -7.5, -4.5, -1.5, 1.5, 4.5, 7.5, 10.5].forEach(function (z) {
      hr(g, z - 0.28, z + 0.28, BT.r0 - 0.12, BT.r0 + 0.05, st('#7d8791', 'hair')); hr(g, z - 0.18, z + 0.18, BT.r1 - 0.05, BT.r1 + 0.08, st('#7d8791', 'hair'));
      if (px > 6) hr(g, z - 0.05, z + 0.05, BT.r0 + BT.t, BT.r1 - BT.t, { fill: '#9da19a' });   // rib tie inside the coil, behind the chambers
    });
    // inside the racetrack, beyond the cut: the large-sector chambers (BML) between this coil and the next, services, alignment rays
    [1, -1].forEach(function (sg) {
      var y0 = BY + sg * 5.6, y1 = BY + sg * 9.15, yl = Math.min(y0, y1);
      g.shade(BT.z0 + BT.t, sg > 0 ? y1 - 0.9 : yl, 25.3 - 2 * BT.t, 0.9, 0.08);
      for (var k = 0; k < 6; k++) { var z = -9.6 + k * 3.2 + 0.1; g.rect(z, BY + sg * (sg > 0 ? 6.75 : 7.2), 3.0, 0.45, { fill: '#c9ced3', alpha: 0.55 }); g.rect(z, BY + sg * (sg > 0 ? 6.75 : 7.2), 3.0, 0.45, { stroke: '#7d8791', lw: 'hair', alpha: 0.7 }); }
      if (px > 8) { var cb = [], q; for (q = 0; q < 3; q++) cb.push(-11.6, BY + sg * (5.72 + q * 0.07), 11.6, BY + sg * (5.72 + q * 0.07)); lines(g, cb, { stroke: '#59616e', lw: 'fine' }); g.line(-11.6, BY + sg * 9.0, 11.6, BY + sg * 9.0, { stroke: '#d4a93a', lw: 'fine' }); g.line(-11.6, BY + sg * 8.92, 11.6, BY + sg * 8.92, { stroke: '#3d6fb0', lw: 'fine' }); }
      if (px > 14) { [0.25, 0.55, 0.85].forEach(function (e) { [-1, 1].forEach(function (d) { var sh = Math.sinh(e) * d; g.line(sh * 4.68, BY + sg * 4.68, sh * BO[0], BY + sg * BO[0], { stroke: C.red, lw: 'hair', dash: [3, 3], alpha: 0.8 }); }); }); if (sg > 0) L.cap(g, 'laser alignment rays: chambers kept to 30 µm', Math.sinh(0.55) * 6.6 + 2.6, BY + 6.45, 0.16, { fill: '#8a2a22', minPx: 6 }); }
      if (px > 10 && sg > 0) L.cap(g, 'large-sector chambers beyond the cut', -6.4, BY + 6.45, 0.16, { fill: '#3a4660', minPx: 6 });
    });
    // the coil's own shading: the cylindrical feel of a long racetrack
    g.shade(BT.z0 + 0.4, BY + BT.r1 - 0.34, 25.3 - 0.8, 0.22, 0.1); g.shade(BT.z0 + 0.4, BY - BT.r0 - 0.34, 25.3 - 0.8, 0.22, 0.1);
    if (px > 12) { L.cap(g, 'BARREL TOROID COIL 2 · 25.3 m × 5.4 m · 20.5 kA', 0, BY + BT.r1 - 0.12 - 0.45, 0.24, { fill: '#5a3a12', weight: 700, minPx: 6 }); L.cap(g, 'BARREL TOROID COIL 6', 0, BY - BT.r1 + 0.57, 0.24, { fill: '#5a3a12', weight: 700, minPx: 6 }); }
    if (px > 20) [-12.0, 12.0].forEach(function (z) { g.circle(z, BY + 9.0, 0.16, st('#e9edf0', 'hair')); g.circle(z, BY - 9.0, 0.16, st('#e9edf0', 'hair')); });   // cryo feedthrough turrets
  });

  /* =========================== barrel muon spectrometer, small sector: BIS, BMS (RPC1/2), BOS (RPC3) =========================== */
  S.back({ z: -11, name: 'atlas muon barrel' }, function (g) {
    [1, -1].forEach(function (sg) {
      var n, l, i, z;
      for (n = 8, l = 13.6 / n, i = 0; i < n; i++) mdt(g, -6.8 + i * l + 0.04, l - 0.08, 4.47, 4.68, sg, { ml: 0.36, tag: g.px > 50 ? 'BIS' : null });
      for (n = 6, l = 19.2 / n, i = 0; i < n; i++) mdt(g, -9.6 + i * l + 0.05, l - 0.1, 7.7, 8.15, sg, { ml: 0.3, rpc: [[7.5, 7.62], [8.23, 8.35]], tag: g.px > 40 ? 'BMS · RPC' : null });
      for (n = 10, l = 24.8 / n, i = 0; i < n; i++) { z = -12.4 + i * l; if (sg > 0 && (i === 3 || i === 4)) continue; mdt(g, z + 0.05, l - 0.1, BO[0], BO[1], sg, { ml: 0.28, rpc: [[BO[1] + 0.04, BO[1] + 0.16]], tag: g.px > 40 ? 'BOS · RPC' : null }); }
      // chamber supports: rails on the coil, kinematic mounts
      if (g.px > 12) { var a = []; for (z = -9.6; z <= 9.61; z += 3.2) a.push(z, BY + sg * 7.0, z, BY + sg * 7.5, z, BY + sg * 8.35, z, BY + sg * 9.15); for (z = -12.4; z <= 12.41; z += 2.48) a.push(z, BY + sg * 10.05, z, BY + sg * BO[0]); lines(g, a, { stroke: '#59616e', lw: 'fine' }); }
    });
    // the empty BO slot on top (A4 fills it): rails and dangling connectors
    if (g.px > 18) { hr(g, -4.96, 0, BO[0] - 0.04, BO[0], {}); g.line(-4.96, BY + BO[0], 0, BY + BO[0], { stroke: '#59616e', lw: 'fine', dash: [4, 3] }); g.line(-4.3, BY + BO[1], -4.3, BY + BO[0] + 0.1, { stroke: C.hvY, lw: 'fine' }); g.line(-3.9, BY + BO[1], -3.9, BY + BO[0] + 0.2, { stroke: C.red, lw: 'fine' }); if (g.px > 26) L.cap(g, 'empty slot: a chamber is out for repair', -2.48, BY + (BO[0] + BO[1]) / 2, 0.14, { fill: '#3a4660', minPx: 6 }); }
  });
  S.mid({ z: 5, name: 'BO spare chamber', bbox: [-5.2, BY + BO[0] - 0.2, 0.2, BY + BO[1] + 0.3], minPx: 2 }, function (g) {
    if (!S.state.chamber || S.state.seq === 'lower') return; mdt(g, -4.91, 2.38, BO[0], BO[1], 1, { ml: 0.28, rpc: [[BO[1] + 0.04, BO[1] + 0.16]] }); mdt(g, -2.43, 2.38, BO[0], BO[1], 1, { ml: 0.28, rpc: [[BO[1] + 0.04, BO[1] + 0.16]] });
    if (g.px > 20) g.circle(-0.3, BY + BO[1] - 0.1, 0.05, { fill: C.okG });
  });

  /* =========================== calorimeters (barrel) =========================== */
  S.back({ z: -9, name: 'atlas calorimeter barrel' }, function (g) {
    var px = g.px;
    // Tile: steel + scintillator tiles stacked along z (|z| < 2.9 m, 5.8 m long), girder with the electronics drawers
    hr(g, -2.91, 2.91, 2.28, 3.82, st(C.tile, 'obj')); hr(g, -2.91, 2.91, 3.82, 4.25, st('#3d4654', 'fine'));
    if (px > 9) { var a = []; [2.6, 3.44].forEach(function (r) { a.push(-2.91, BY + r, 2.91, BY + r, -2.91, BY - r, 2.91, BY - r); }); lines(g, a, { stroke: '#2f4157', lw: 'fine' }); eta(g, 2.28, 3.82, 2.91, 0.1, 1.0, { stroke: '#2f4157', lw: 'hair' }); }
    if (px > 30) vfield(g, -2.91, 2.91, 2.3, 3.8, px > 80 ? 0.036 : 0.09, { stroke: C.tileT, lw: 'hair', alpha: 0.7 });
    if (px > 16) { var b = []; for (var z = -2.8; z < 2.81; z += 0.35) b.push(z, BY + 3.9, z + 0.25, BY + 3.9); lines(g, b, { stroke: '#8a9199', lw: 'obj' }); if (px > 40) L.cap(g, 'girder · PMT drawers', 0, BY + 4.12, 0.08, { fill: '#cfd6dc', minPx: 6 }); }
    // ITC + cable crack between barrel and extended barrel
    hr(g, -3.42, -2.91, 2.28, 4.25, { fill: '#3b4250' }); hr(g, 2.91, 3.42, 2.28, 4.25, { fill: '#3b4250' });
    hr(g, -3.3, -3.02, 2.9, 3.82, st(C.tile, 'hair')); hr(g, 3.02, 3.3, 2.9, 3.82, st(C.tile, 'hair'));
    if (px > 14) [-3.38, -3.12, -2.96, 2.96, 3.12, 3.38].forEach(function (z, i) { g.line(z, BY + 2.3, z, BY + 4.3, { stroke: [C.hvY, C.b1, C.hvO][i % 3], lw: 'fine' }); g.line(z, BY - 2.3, z, BY - 4.3, { stroke: [C.hvY, C.b1, C.hvO][i % 3], lw: 'fine' }); });
    // LAr barrel cryostat (outer + inner vessels), presampler, EM accordion in three samplings, solenoid inside the inner wall
    hr(g, -3.4, 3.4, 1.15, 2.25, st('#8f97a0', 'obj')); hr(g, -3.3, 3.3, 1.32, 2.17, { fill: '#b7e0da' });
    hr(g, -3.2, 3.2, 1.5, 1.97, st(C.lar)); hr(g, -3.15, 3.15, 1.41, 1.45, { fill: '#7fc7bd' });
    if (px > 10) { var c2 = []; [1.58, 1.84].forEach(function (r) { c2.push(-3.2, BY + r, 3.2, BY + r, -3.2, BY - r, 3.2, BY - r); }); lines(g, c2, { stroke: '#1d6e64', lw: 'fine' }); eta(g, 1.5, 1.97, 3.2, px > 50 ? 0.025 : 0.1, 1.475, { stroke: '#1d6e64', lw: 'hair' }); }
    if (px > 60) { var c3 = [], k; for (k = 0; k < 200; k++) { var zz = -3.2 + k * 0.032; c3.push(zz, BY + 1.5, zz, BY + 1.58, zz, BY - 1.5, zz, BY - 1.58); } lines(g, c3, { stroke: '#7fd0c4', lw: 'hair' }); L.cap(g, 'strips · middle · back', 0.15, BY + 2.06, 0.06, { fill: '#2b3346', minPx: 6 }); }
    hr(g, -2.65, 2.65, 1.23, 1.28, { fill: C.cu, stroke: INK, lw: 'hair' });
    if (px > 30) L.cap(g, 'SOLENOID 2 T · 4.5 cm thick', 0, BY + 1.255, 0.032, { fill: '#fff', minPx: 5 });
    if (px > 20) { hr(g, -3.4, -3.25, 2.25, 2.29, { fill: '#59616e' }); L.cap(g, 'LAr 88 K', -1.9, BY + 2.11, 0.07, { fill: '#1d6e64', minPx: 6, halo: true }); }
  });

  /* =========================== inner detector =========================== */
  S.back({ z: -8, name: 'atlas inner detector' }, function (g) {
    var px = g.px, c = g.ctx;
    hr(g, -3.51, 3.51, 0.03, 1.15, { fill: '#ece7da' });
    g.rect(-3.51, BY - 1.15, 7.02, 2.3, { stroke: INK, lw: 'fine' });
    // TRT barrel: straws along the beam (lines along z), three module rings; end-cap wheels: radial straws (lines along r)
    hr(g, -0.72, 0.72, 0.56, 1.07, st(C.trt)); hr(g, 0.85, 2.71, 0.64, 1.0, st(C.trt)); hr(g, -2.71, -0.85, 0.64, 1.0, st(C.trt));
    if (px > 25) { hfield(g, -0.72, 0.72, 0.56, 1.07, px > 90 ? 0.014 : 0.04, { stroke: '#b89a2a', lw: 'hair' }); var a = []; [0.69, 0.86].forEach(function (r) { a.push(-0.72, BY + r, 0.72, BY + r, -0.72, BY - r, 0.72, BY - r); }); lines(g, a, { stroke: '#7a6418', lw: 'fine' });
      [-1, 1].forEach(function (s) { vfield(g, Math.min(s * 0.85, s * 2.71), Math.max(s * 0.85, s * 2.71), 0.64, 1.0, px > 90 ? 0.016 : 0.04, { stroke: '#b89a2a', lw: 'hair' }); var b = []; for (var w = 0; w <= 20; w++) { var zw = 0.85 + (w <= 12 ? w * 0.0717 : 0.86 + (w - 12) * 0.125); b.push(s * zw, BY + 0.64, s * zw, BY + 1.0, s * zw, BY - 0.64, s * zw, BY - 1.0); } lines(g, b, { stroke: '#7a6418', lw: 'hair' }); }); }
    // SCT barrel: 4 layers × 12 modules (12.8 cm), staggered; end-cap: 9 disks
    var sr = [0.299, 0.371, 0.443, 0.514];
    if (px > 40) { sr.forEach(function (r, li) { for (var m = 0; m < 12; m++) { var z0 = -0.749 + m * 0.1248, dr = (m % 2 ? 0.006 : -0.006); hr(g, z0, z0 + 0.124, r + dr - 0.006, r + dr + 0.006, { fill: C.sct, stroke: INK, lw: 'hair' }); } }); }
    else { c.beginPath(); sr.forEach(function (r) { c.moveTo(-0.75, BY + r); c.lineTo(0.75, BY + r); c.moveTo(-0.75, BY - r); c.lineTo(0.75, BY - r); }); g.paint({ stroke: C.sct, lw: 'fine' }); }
    [0.853, 0.934, 1.091, 1.299, 1.399, 1.771, 2.115, 2.505, 2.72].forEach(function (z) { [z, -z].forEach(function (zz) { if (px > 40) { hr(g, zz - 0.008, zz + 0.008, 0.275, 0.44, { fill: C.sct }); hr(g, zz - 0.012 + 0.006, zz + 0.012 + 0.006, 0.44, 0.56, { fill: C.sct }); } else hr(g, zz - 0.01, zz + 0.01, 0.275, 0.56, { fill: C.sct }); }); });
    // pixel detector: IBL at 33 mm, three barrel layers, three disks per side; support tube
    hr(g, -0.4, 0.4, 0.028, 0.15, { fill: '#efe9f7' });
    var pl = [[0.033, 0.332, '#4b2a80'], [0.0505, 0.4, C.pix], [0.0885, 0.4, C.pix], [0.1225, 0.4, C.pix]];
    pl.forEach(function (p) { hr(g, -p[1], p[1], p[0] - 0.003, p[0] + 0.003, { fill: p[2] }); if (px > 110) { var a2 = []; for (var z = -p[1]; z <= p[1] + 1e-6; z += p[1] * 2 / (p[0] < 0.04 ? 16 : 13)) a2.push(z, BY + p[0] - 0.006, z, BY + p[0] + 0.006, z, BY - p[0] - 0.006, z, BY - p[0] + 0.006); lines(g, a2, { stroke: '#e6dcf5', lw: 'hair' }); } });
    [0.495, 0.58, 0.65].forEach(function (z) { hr(g, z - 0.006, z + 0.006, 0.089, 0.15, { fill: C.pix }); hr(g, -z - 0.006, -z + 0.006, 0.089, 0.15, { fill: C.pix }); });
    hr(g, -3.51, 3.51, 0.226, 0.232, { fill: '#7d8791' });                                // pixel support tube
    if (px > 90) { L.cap(g, 'IBL 33 mm', 0.36, BY + 0.045, 0.012, { fill: '#4b2a80', minPx: 5, align: 'left' }); L.cap(g, 'pixel layers', 0.45, BY + 0.1, 0.016, { fill: '#4b2a80', minPx: 5, align: 'left' }); L.cap(g, 'SCT · 4,088 modules', 0, BY + 0.54, 0.024, { fill: '#7a1d54', minPx: 5 }); L.cap(g, 'TRT · 300,000 straws', 0, BY + 1.1, 0.03, { fill: '#5a4a10', minPx: 5 }); }
    // ID services out through the crack: cooling and cable bundles along the cryostat face
    if (px > 14) [-1, 1].forEach(function (s) { [0, 1, 2, 3].forEach(function (k) { var z = s * (3.44 + k * 0.035); g.line(z, BY + 0.3, z, BY + 4.3, { stroke: ['#2b2b2b', '#3d6fb0', '#f08a2a', '#c9ced3'][k], lw: 'fine' }); g.line(z, BY - 0.3, z, BY - 4.3, { stroke: ['#2b2b2b', '#3d6fb0', '#f08a2a', '#c9ced3'][k], lw: 'fine' }); }); });
    if (px > 110) { g.rect(3.42, BY + 0.9, 0.1, 0.5, st('#59616e')); [0, 1, 2, 3, 4].forEach(function (k) { g.rect(3.44, BY + 0.93 + k * 0.09, 0.06, 0.05, { fill: [C.red, C.b1, C.hvY, C.okG, C.hvO][k] }); }); L.cap(g, 'PP1', 3.47, BY + 1.47, 0.07, { minPx: 6 }); }
  });
  /* beam pipe: beryllium centre section, aluminium and steel beyond, bellows, flanges, supports */
  S.back({ z: -7.5, name: 'atlas beam pipe' }, function (g) {
    var px = g.px;
    g.rect(-23, BY - 0.03, 46, 0.06, { fill: '#e9edf0', stroke: INK, lw: 'hair' });
    if (px > 20) { g.rect(-3.5, BY - 0.0245, 7, 0.049, { fill: '#cfd6dc' }); g.line(-3.5, BY, 3.5, BY, { stroke: '#8a9199', lw: 'hair', dash: [3, 4] }); }
    if (px > 30) [-1, 1].forEach(function (s) {
      [3.55, 7.0, 13.0].forEach(function (z) { var a = []; for (var k = 0; k <= 8; k++) a.push([s * (z + k * 0.02), BY + (k % 2 ? 0.045 : 0.032)]); g.polyline(a, { stroke: INK, lw: 'hair' }); a = []; for (k = 0; k <= 8; k++) a.push([s * (z + k * 0.02), BY - (k % 2 ? 0.045 : 0.032)]); g.polyline(a, { stroke: INK, lw: 'hair' }); hr(g, s > 0 ? z - 0.03 : -z - 0.03 - 0.16, s > 0 ? z - 0.01 : -z - 0.01 - 0.16, 0.03, 0.06, { fill: '#8a9199' }); });
      if (px > 60) { L.cap(g, s > 0 ? 'Be beam pipe · Ø 47 mm' : 'bellows', s * 2.2, BY + 0.055, 0.02, { fill: '#3a4660', minPx: 5 }); }
    });
  });

  /* =========================== end-caps =========================== */
  function endcap(g, s, o) {
    var px = g.px;
    function X(z, off) { return s * (z + off); }
    function R(z0, z1, r0, r1, off, sty) { var x = s > 0 ? z0 + off : -(z1 + off); hr(g, x, x + (z1 - z0), r0, r1, sty); return x; }
    function W(z0, z1, off) { return s > 0 ? z0 + off : -(z1 + off); }
    var x;
    // EO wheel (MDT outer end-cap) on its wall frame (fixed): |z| 22.1–22.6, r 3–12
    [1, -1].forEach(function (sg) { mdt(g, W(22.1, 22.6, 0), 0.5, 3.0, 12.0, sg, { ml: 0.3 }); });
    R(22.85, 23.0, 2.9, 12.4, 0, st('#59616e')); if (px > 6) { g.line(X(22.95, 0), BY + 12.4, X(26.5, 0), BY + 12.4, { stroke: '#59616e', lw: 'fine' }); g.line(X(22.95, 0), BY - 12.4, X(22.95, 0), CF, { stroke: '#59616e', lw: 'obj' }); }
    if (px > 12) L.cap(g, 'EO', X(22.35, 0), BY + 12.25, 0.22, { minPx: 6, weight: 700 });
    // big wheels: TGC1 triplet, MDT middle wheel, TGC2 + TGC3 doublets (moved together by o.w), each on a support frame from the top rail
    var bw = [[13.0, 13.35, 1.9, 12.5, 'tgc'], [14.0, 14.4, 1.9, 11.8, 'mdt'], [14.6, 14.9, 1.9, 12.5, 'tgc'], [15.0, 15.3, 1.9, 12.5, 'tgc']];
    bw.forEach(function (b) {
      if (b[4] === 'mdt') { [1, -1].forEach(function (sg) { mdt(g, W(b[0], b[1], o.w), b[1] - b[0], b[2], b[3], sg, { ml: 0.3 }); }); return; }
      x = R(b[0], b[1], b[2], b[3], o.w, st(C.tgc, 'fine'));
      if (px > 20) { var a = [], r; for (r = b[2] + 0.5; r < b[3]; r += 0.5) a.push(x, BY + r, x + b[1] - b[0], BY + r, x, BY - r, x + b[1] - b[0], BY - r); lines(g, a, { stroke: '#6f8a6a', lw: 'hair' }); var a2 = []; for (var q = 1; q < 3; q++) a2.push(x + (b[1] - b[0]) * q / 3, BY + b[2], x + (b[1] - b[0]) * q / 3, BY + b[3], x + (b[1] - b[0]) * q / 3, BY - b[2], x + (b[1] - b[0]) * q / 3, BY - b[3]); lines(g, a2, { stroke: '#4f6a4a', lw: 'hair' }); }
    });
    x = R(13.0, 15.3, 12.5, 12.65, o.w, st('#59616e', 'hair')); R(13.0, 15.3, 1.75, 1.9, o.w, st('#59616e', 'hair'));
    if (px > 8) { g.rect(x + 0.3, -66.0, 1.7, 0.5, st('#c9a04a', 'hair')); if (px > 18) { g.circle(x + 0.6, -66.05, 0.12, st('#59616e', 'hair')); g.circle(x + 1.7, -66.05, 0.12, st('#59616e', 'hair')); } }
    if (px > 12) { L.cap(g, 'TGC', x + 0.17, BY + 12.95, 0.2, { minPx: 6 }); L.cap(g, 'MDT', x + 1.2, BY + 12.95, 0.2, { minPx: 6 }); L.cap(g, 'TGC', x + 2.15, BY + 12.95, 0.2, { minPx: 6 }); }
    if (px > 6) K.chain(g, [x + 1.1, BY - 12.65], [x + 1.1 + s * 3.5, CF + 0.1], { link: 0.3, sag: 0.4 });
    // JF forward shielding (lifted out when the side is opened)
    if (!(o.open > 2.5)) { R(13.2, 15, 0.2, 1.5, 0, st(C.poly)); R(13.3, 15, 0.2, 1.38, 0, st(C.iron)); R(15, 18.5, 0.2, 2.3, 0, st(C.poly)); R(15.1, 18.4, 0.2, 2.18, 0, st(C.iron)); }
    // TX1S fixed shielding round the TAS, to the end wall
    R(18.5, 26.5, 0.3, 2.8, 0, { cut: 'concrete', lw: 'obj' }); R(18.5, 21.6, 0.26, 2.2, 0, st(C.iron)); R(19.05, 20.85, 0.02, 0.25, 0, st(C.cu));
    if (px > 14) L.cap(g, 'TAS absorber', X(19.95, 0), BY + 0.4, 0.18, { minPx: 6 });
    // end-cap toroid: cryostat cut, with the coil racetrack inside (5 m long, 10.7 m across, 240 t)
    x = W(7.9, 12.9, o.e);
    hr(g, x, x + 5, 0.83, 5.35, { cut: 'aluminium', lw: 'cut' }); hr(g, x + 0.15, x + 4.85, 0.98, 5.2, { fill: '#b4b8b1' });
    [1, -1].forEach(function (sg) { var y0 = sg > 0 ? BY + 1.55 : BY - 5.0; g.rrect(x + 0.35, y0, 4.3, 3.45, 0.5, { fill: '#c98a45', stroke: INK, lw: 'fine' }); g.rrect(x + 0.75, y0 + 0.4, 3.5, 2.65, 0.3, { fill: '#cfd2cc', stroke: INK, lw: 'hair' }); if (px > 14) { var kb = []; for (var k = 1; k < 5; k++) kb.push(x + 0.75 + k * 0.7, y0 + 0.4, x + 0.75 + k * 0.7, y0 + 3.05); lines(g, kb, { stroke: '#9da19a', lw: 'hair' }); } });
    hr(g, x, x + 5, 0.2, 0.83, st(C.iron));
    g.shade(x, BY + 0.83, 5, 0.4, 0.12); g.shade(x, BY - 5.35, 5, 0.4, 0.16);
    if (px > 12) L.cap(g, 'END-CAP TOROID', x + 2.5, BY + 3.3, 0.2, { fill: '#5a3a12', weight: 700, minPx: 6 });
    if (o.lift) g.ellipse(x + 2.5, CF + 0.5, 3.2, 0.12, { fill: '#e9e4d6', alpha: 0.5 });
    // JD shielding disk + New Small Wheel (Run 3): sTGC – Micromegas – Micromegas – sTGC
    x = W(6.75, 7.0, o.n); hr(g, x, x + 0.25, 0.5, 4.65, st(C.iron)); x = W(7.0, 7.8, o.n);
    [[0, 0.16, '#8fbf7a'], [0.16, 0.4, '#7aa2c8'], [0.4, 0.64, '#7aa2c8'], [0.64, 0.8, '#8fbf7a']].forEach(function (q) { var zz = s > 0 ? x + q[0] : x + 0.8 - q[1]; hr(g, zz, zz + q[1] - q[0], 0.9, 4.9, st(q[2], 'hair')); });
    if (px > 20) { var nn = []; for (var rr = 1.2; rr < 4.9; rr += 0.4) nn.push(x, BY + rr, x + 0.8, BY + rr, x, BY - rr, x + 0.8, BY - rr); lines(g, nn, { stroke: '#4f6a8a', lw: 'hair' }); }
    if (px > 12) L.cap(g, 'NSW', x + 0.4, BY + 5.15, 0.22, { minPx: 6, weight: 700 });
    // tile extended barrel (2.6 m) and the LAr end-cap cryostat with EMEC, HEC wheels and FCal (move together)
    x = W(3.42, 6.02, o.c); hr(g, x, x + 2.6, 2.28, 3.82, st(C.tile, 'obj')); hr(g, x, x + 2.6, 3.82, 4.25, st('#3d4654'));
    if (px > 9) { var tb = []; [2.6, 3.44].forEach(function (r) { tb.push(x, BY + r, x + 2.6, BY + r, x, BY - r, x + 2.6, BY - r); }); for (var zt = 0.45; zt < 2.6; zt += 0.45) tb.push(x + zt, BY + 2.28, x + zt + 0.12 * s, BY + 3.82, x + zt, BY - 2.28, x + zt + 0.12 * s, BY - 3.82); lines(g, tb, { stroke: '#2f4157', lw: 'hair' }); }
    if (px > 30) vfield(g, x, x + 2.6, 2.3, 3.8, 0.09, { stroke: C.tileT, lw: 'hair', alpha: 0.7 });
    x = W(3.5, 6.7, o.c); hr(g, x, x + 3.2, 0.08, 2.25, st('#8f97a0', 'obj')); hr(g, x + 0.08, x + 3.12, 0.14, 2.17, { fill: '#b7e0da' });
    var emec = W(3.7, 4.3, o.c), hec1 = W(4.35, 5.15, o.c), hec2 = W(5.2, 6.2, o.c), fcal = W(4.7, 6.1, o.c);
    hr(g, emec, emec + 0.6, 0.33, 2.08, st(C.lar)); hr(g, hec1, hec1 + 0.8, 0.47, 2.03, st(C.hec)); hr(g, hec2, hec2 + 1.0, 0.47, 2.03, st(C.hec)); hr(g, fcal, fcal + 1.4, 0.08, 0.455, st(C.fcal));
    if (px > 14) { vfield(g, hec1, hec1 + 0.8, 0.47, 2.03, 0.1, { stroke: C.cu, lw: 'hair' }); vfield(g, hec2, hec2 + 1.0, 0.47, 2.03, 0.14, { stroke: C.cu, lw: 'hair' }); hfield(g, fcal, fcal + 1.4, 0.08, 0.455, 0.06, { stroke: '#5a3a12', lw: 'hair' }); }
    if (px > 20) { L.cap(g, 'EMEC', emec + 0.3, BY + 1.2, 0.1, { fill: '#fff', minPx: 6, rot: PI / 2 }); L.cap(g, 'HEC', hec2 + 0.5, BY + 1.25, 0.14, { fill: '#fff', minPx: 6 }); L.cap(g, 'FCal', fcal + 0.7, BY + 0.27, 0.1, { fill: '#fff', minPx: 6 }); }
    if (o.c > 0.2) { x = s > 0 ? 3.2 : -(3.2 + o.c); var cc = g.ctx, n = 6, i; cc.beginPath(); for (i = 0; i <= n; i++) { cc.moveTo(x + o.c * i / n, BY + 2.4); cc.lineTo(x + o.c * (i + 0.5) / n, BY + 4.2); cc.lineTo(x + o.c * (i + 1) / n, BY + 2.4); } g.paint({ stroke: '#59616e', lw: 'fine' }); }
  }
  L.openOffs = function () {
    var t = S.state.open, e = clamp((t - 13) / 12, 0, 1);
    var bite = (Math.floor(e * 4) + XS.smooth(clamp((e * 4 % 1) * 1.6, 0, 1))) / 4; if (e >= 1) bite = 1;
    return { open: t, w: 4.5 * XS.smooth(clamp((t - 5) / 8, 0, 1)), e: 3.5 * bite, lift: t > 13 && t < 25, n: 2.5 * XS.smooth(clamp((t - 25) / 7, 0, 1)), c: 2.0 * XS.smooth(clamp((t - 32) / 8, 0, 1)) };
  };
  var ZERO = { open: 0, w: 0, e: 0, n: 0, c: 0 };
  S.back({ z: -9.5, name: 'end-cap C', bbox: [3, -91.5, 27, -65.3] }, function (g) { endcap(g, 1, ZERO); });
  S.mid({ z: 6, name: 'end-cap A', bbox: [-27, -91.5, -3, -65.3] }, function (g) { endcap(g, -1, L.openOffs()); });

  /* =========================== work lights on the access towers + dimension lines (labels on) =========================== */
  S.mid({ z: 1, name: 'atlas work lights', bbox: [-14, -92, 14, -65], minPx: 6 }, function (g) {   // r4: behind the detector (mid z 1), small lamp heads, halo only when far out
    var a = S.state.acc; if (a < 0.05) return; var y;
    for (y = -89.4; y < -66; y += 2.6) [-12.86, 12.86].forEach(function (z) { g.rect(z - 0.1, y + 2.12, 0.2, 0.14, { fill: '#fff4c2', stroke: C.ink, lw: 'hair', alpha: a }); if (g.px < 40) g.circle(z, y + 2.2, 0.35, { fill: '#fff4c2', alpha: 0.12 * a }); });
  });
  S.mid({ z: 31, name: 'atlas dimensions', bbox: [-24, -96, 25, -64], minPx: 6, maxPx: 45 }, function (g) {
    if (!S.labelsOn()) return; var col = '#b5482f', x = 24.6;
    g.line(x, BY - 12.5, x, BY + 12.5, { stroke: col, lw: 'fine' }); g.line(x - 0.5, BY - 12.5, x + 0.5, BY - 12.5, { stroke: col, lw: 'fine' }); g.line(x - 0.5, BY + 12.5, x + 0.5, BY + 12.5, { stroke: col, lw: 'fine' });
    L.cap(g, '25 m', x - 0.6, BY, 0.7, { fill: col, weight: 700, rot: PI / 2, minPx: 6 });
    var y = CF - 2.2; g.line(-23, y, 23, y, { stroke: col, lw: 'fine' }); g.line(-23, y - 0.5, -23, y + 0.5, { stroke: col, lw: 'fine' }); g.line(23, y - 0.5, 23, y + 0.5, { stroke: col, lw: 'fine' });
    g.rect(-7, y - 0.55, 14, 1.1, { fill: '#e9e4d6' }); L.cap(g, 'ATLAS: 46 m long · 25 m high · 7,000 t', 0, y, 0.6, { fill: col, weight: 700, minPx: 6 });
  });

  /* =========================== the collision point: beam-size inset (screen overlay) =========================== */
  S.overlay({ name: 'beam-size inset' }, function (c, W, H, S2, camV) {     // r4: engine passes the camera (camera-probe workaround removed)
    if (!camV || camV.px < 90 || Math.abs(camV.x) > 2.5 || Math.abs(camV.y - BY) > 1.5) return;
    var w = 336, h = 150, x0 = 16, y0 = H - h - 16, t = S.t, i; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillStyle = 'rgba(16,32,58,0.92)'; c.fillRect(x0, y0, w, h); c.strokeStyle = '#f3ebd8'; c.lineWidth = 1; c.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
    c.fillStyle = '#fff6d8'; c.font = '700 12px ' + XS.fonts.display; c.fillText('INSIDE THE BEAM PIPE · magnified ×5,000 across', x0 + 10, y0 + 18);
    c.font = '10.5px ' + XS.fonts.text; c.fillStyle = '#bcd0ea';
    c.fillText('bunches ~8 cm long, squeezed to ~10 µm wide,', x0 + 10, y0 + h - 30); c.fillText('cross at ≈ 0.3 mrad: ~60 collisions per crossing', x0 + 10, y0 + h - 15);
    var cx = x0 + w / 2, cy = y0 + 64, ph = ((t % 1.25) / 1.25) * 2 - 1, k, stable = S.state.stable;
    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x0 + 10, cy - 14); c.lineTo(x0 + w - 10, cy + 14); c.moveTo(x0 + 10, cy + 14); c.lineTo(x0 + w - 10, cy - 14); c.stroke(); c.setLineDash([]);
    if (!stable) { c.fillStyle = '#bcd0ea'; c.fillText('no beam at the moment', cx - 50, cy + 4); return; }
    [[C.b1, 1], [C.b2, -1]].forEach(function (b) { var bx = cx - b[1] * ph * (w / 2 - 40), by = cy - ph * 14; c.save(); c.translate(bx, by); c.rotate(b[1] * 0.1); c.globalAlpha = 0.35; c.fillStyle = b[0]; c.beginPath(); c.ellipse(0, 0, 34, 7, 0, 0, XS.TAU); c.fill(); c.globalAlpha = 1; c.beginPath(); c.ellipse(0, 0, 18, 3.5, 0, 0, XS.TAU); c.fill(); c.restore(); });
    if (Math.abs(ph) < 0.12) { var a = 1 - Math.abs(ph) / 0.12; c.fillStyle = 'rgba(255,248,200,' + a.toFixed(2) + ')'; for (i = 0; i < 9; i++) { var h1 = XS.hash(Math.floor(t / 1.25), i); c.beginPath(); c.arc(cx - 18 + h1 * 36, cy - 3 + XS.hash(i, 3) * 6, 2.2, 0, XS.TAU); c.fill(); } }
    c.fillStyle = '#bcd0ea'; c.fillText('beam 1 →', x0 + 12, cy - 18); c.fillText('← beam 2', x0 + w - 62, cy - 18);
  });
});
