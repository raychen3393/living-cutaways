/* TYPHOON part — the drawing sheet below the seabed (dossier §1 table, §2.10, §2.11, §3 Z31-Z40):
   plate B-B (port main hull, longitudinal), plate C (plan), plates T1-T3 (transverse), title block and colour key.
   Fixed S coordinates: B-B keel baseline y = T.BBY; plan centreline y = T.CY (starboard drawn UP);
   T-plates centred at x = T.TXC[i] on baseline T.BBY, looking forward (starboard to the right). */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, cs = T.cos, sin = Math.sin, cos = Math.cos, TAU = XS.TAU;
  var BY = T.BBY, CY = T.CY, D1 = T.D1, D2 = T.D2, D3 = T.D3;
  var hair = function (c) { return { fill: c, stroke: INK, lw: 'hair' }; };
  var X0 = -12, X1 = 312, Y0 = T.SH1, Y1 = T.SH0;

  /* ---------------- sheet, grid, frames, captions ---------------- */
  S.back({ z: -90, name: 'drawing sheet', bbox: [X0 - 2, Y0 - 2, X1 + 2, Y1 + 2] }, function (g) {
    var c = g.ctx, x, y;
    g.rect(X0, Y0, X1 - X0, Y1 - Y0, { fill: C.paper, stroke: INK, lw: 'cut' }); g.rect(X0 + 1.5, Y0 + 1.5, X1 - X0 - 3, Y1 - Y0 - 3, { stroke: INK, lw: 'fine' });
    if (g.px > 2.5) { c.beginPath(); for (x = Math.ceil(X0 / 5) * 5; x < X1; x += 5) { c.moveTo(x, Y0 + 1.5); c.lineTo(x, Y1 - 1.5); } for (y = Math.ceil(Y0 / 5) * 5; y < Y1; y += 5) { c.moveTo(X0 + 1.5, y); c.lineTo(X1 - 1.5, y); } g.paint({ stroke: C.grid, lw: 'hair', alpha: 0.6 }); }
    var cap = function (s, x, y, sz) { g.text(s, x, y, { size: sz || 2.2, fill: INK, font: 'display', weight: 700, align: 'left', minPx: 2 }); };
    cap('PLATE B–B   Longitudinal section through the PORT main pressure hull', 0, BY + 31, 2.4);
    cap('PLATE C   Plan: horizontal section at the main-hull axes (starboard up)', 0, CY + 15.5, 2.4);
    cap('T1   x = 45 m (missile tubes)', T.TXC[0] - 14, BY + 31, 1.7); cap('T2   x = 84 m (command module, sail)', T.TXC[1] - 14, BY + 31, 1.7); cap('T3   x = 106.5 m (reactors)', T.TXC[2] - 14, BY + 31, 1.7);
    /* frame ticks every 10 m under B-B and C */
    c.beginPath(); for (x = 0; x <= 170; x += 10) { c.moveTo(x, BY - 1.5); c.lineTo(x, BY - 2.5); c.moveTo(x, CY - 13); c.lineTo(x, CY - 14); } g.paint({ stroke: INK, lw: 'fine' });
    if (g.px > 3) { var tz = Math.min(1.0, 14 / g.px); for (x = 0; x <= 170; x += 20) { g.text(x + ' m', x, BY - 3.6, { size: tz, fill: INK, font: 'mono', minPx: 4 }); g.text(x + ' m', x, CY - 15, { size: tz, fill: INK, font: 'mono', minPx: 4 }); } }
    /* title block and colour key */
    var tx = 190, ty = Y0 + 3; g.rect(tx, ty, 118, 50, { fill: '#efe4c6', stroke: INK, lw: 'obj' }); g.line(tx, ty + 38, tx + 118, ty + 38, { stroke: INK, lw: 'fine' });
    g.text('PROJECT 941 — HEAVY MISSILE SUBMARINE', tx + 59, ty + 44, { size: 3.0, fill: INK, font: 'display', weight: 700, minPx: 2 });
    g.text('Museum cutaway, true scale. Layout of compartments partly illustrative (see notes); reactor drawn as a generic PWR schematic.', tx + 59, ty + 40.3, { size: 1.15, fill: INK, minPx: 3, fit: 112 });
    var key = [['Sea water', C.seaPipe], ['Fresh water', C.fresh], ['HP air', C.air], ['Hydraulics', C.hyd], ['Steam', C.steam], ['Fire main', C.fire], ['Oil', C.oil], ['Primary hot', C.hot], ['Primary cold', C.cold]];
    key.forEach(function (k, i) { var kx = tx + 4 + (i % 3) * 38, ky = ty + 32 - Math.floor(i / 3) * 5; g.rect(kx, ky - 0.7, 6, 1.4, { fill: k[1], stroke: INK, lw: 'hair' }); g.text(k[0], kx + 8, ky, { size: 1.6, fill: INK, align: 'left', minPx: 3 }); });
    [['Light hull: steel + rubber tiles', C.tile], ['Main pressure hulls', C.steel], ['Modules (titanium, sources differ)', C.titan]].forEach(function (k, i) { var kx = tx + 4 + i * 38, ky = ty + 15; g.rect(kx, ky - 0.7, 6, 1.4, { fill: k[1], stroke: INK, lw: 'hair' }); g.text(k[0], kx + 8, ky, { size: 1.3, fill: INK, align: 'left', minPx: 3, fit: 29 }); });
    /* scale bar */
    for (var i = 0; i < 5; i++) g.rect(tx + 4 + i * 10, ty + 6, 10, 1.4, { fill: i % 2 ? C.paper : INK, stroke: INK, lw: 'hair' }); g.text('0          10          20          30          40          50 m', tx + 29, ty + 4, { size: 1.2, fill: INK, minPx: 3 });
    g.text('Barents Sea, March 1985  ·  length 172.8 m  ·  beam 23.3 m  ·  crew 160', tx + 85, ty + 6.7, { size: 1.3, fill: INK, minPx: 3, fit: 60 });
  });

  /* ---------------- shared drawing helpers for the transverse plates ---------------- */
  function outline(c, xc, pts) { var i; c.moveTo(xc + pts[0][0], BY + pts[0][1]); for (i = 1; i < pts.length; i++) c.lineTo(xc + pts[i][0], BY + pts[i][1]); for (i = pts.length - 1; i >= 0; i--) c.lineTo(xc - pts[i][0], BY + pts[i][1]); c.closePath(); }
  function hullCircle(g, xc, z, y, r, decks, col) {
    g.circle(xc + z, BY + y, r, col || C.cream); g.push(); g.clip(function (c) { c.arc(xc + z, BY + y, r - 0.05, 0, TAU); });
    decks.forEach(function (d) { g.rect(xc + z - r, BY + d - 0.12, 2 * r, 0.12, F(C.steel, 'fine')); g.rect(xc + z - r, BY + d, 2 * r, 0.05, C.lino); }); g.rect(xc + z - r, BY + y - r, 2 * r, (decks.length ? Math.min.apply(null, decks) - 0.12 : 0) - (y - r), '#59616e'); g.pop();
    g.circle(xc + z, BY + y, r, { stroke: C.steel, lwWorld: 0.18, minLw: 2 });
  }
  function shell(g, xc, pts) {
    g.path(function (c) { outline(c, xc, pts); }, { fill: '#cfe4e6' });
    g.path(function (c) { outline(c, xc, pts); }, { stroke: C.tile, lwWorld: 0.28, minLw: 2.2, join: 'round' });
    g.line(xc - 12.6, BY + 11.2, xc - 11.8, BY + 11.2, { stroke: '#2f6f86', lw: 'obj' }); g.line(xc + 11.8, BY + 11.2, xc + 12.6, BY + 11.2, { stroke: '#2f6f86', lw: 'obj' });
  }
  function dim(g, xa, ya, xb, yb, s) { g.line(xa, ya, xb, yb, { stroke: INK, lw: 'hair' }); g.circle(xa, ya, 0.12, INK); g.circle(xb, yb, 0.12, INK); g.text(s, (xa + xb) / 2, (ya + yb) / 2 + 0.7, { size: 0.9, fill: INK, font: 'mono', minPx: 4, halo: C.paper }); }

  /* ---------------- T1: x = 45 ---------------- */
  var T1 = [[0, 17.0], [4.2, 17.0], [7.4, 16.4], [9.8, 14.8], [11.2, 12.0], [11.65, 8.6], [11.3, 5.4], [10.0, 2.8], [7.6, 1.0], [4.0, 0.15], [0, 0]];
  S.back({ z: -80, name: 'plate T1', bbox: [190, BY - 3, 220, BY + 30] }, function (g) {
    var xc = T.TXC[0]; shell(g, xc, T1);
    g.path(function (c) { outline(c, xc, T1); }, { fill: '#2f6f86', alpha: 0.35 });
    [-1, 1].forEach(function (s) {
      g.rect(xc + s * 3.2 - (s > 0 ? 2.9 : 0), BY + 0.5, 2.9, 16.25, F(C.tube, 'fine')); g.rrect(xc + s * 1.75 - 1.2, BY + 0.9, 2.4, 15.6, 1.0, F(C.missile, 'hair')); g.rect(xc + s * 1.75 - 1.55, BY + 16.75, 3.1, 0.3, F('#3a424e', 'hair'));
      hullCircle(g, xc, s * 7.2, 6.3, 3.6, [7.6, 5.1, 3.2]);
      [3, 8, 13].forEach(function (y) { g.line(xc + s * 3.2, BY + y, xc + s * (y > 10 ? 6 : 3.6 + 0.1), BY + y, { stroke: '#3a424e', lw: 'fine' }); });
      for (var i = 0; i < 6; i++) g.circle(xc + s * (6 + i * 0.5), BY + 14.9, 0.22, F(C.air, 'hair'));
      g.text('MBT', xc + s * 9.6, BY + 12.5, { size: 0.9, fill: INK, font: 'mono', minPx: 4 });
      if (g.px > 6) for (var b = 0; b < 8; b++) g.rect(xc + s * 7.2 - 2.4 + b * 0.6, BY + 3.25, 0.45, 1.3, '#1a1c22');
    });
    dim(g, xc - 11.65, BY - 1.5, xc + 11.65, BY - 1.5, '23.3 m beam'); dim(g, xc + 3.6, BY + 6.3, xc + 10.8, BY + 6.3, '7.2 m'); dim(g, xc - 13.5, BY, xc - 13.5, BY + 17, '≈17 m');
  });
  /* ---------------- T2: x = 84 ---------------- */
  var T2 = [[0, 18.0], [6.4, 18.0], [8.6, 17.2], [10.2, 15.0], [11.2, 12.2], [11.65, 8.6], [11.3, 5.4], [10.0, 2.8], [7.6, 1.0], [4.0, 0.15], [0, 0]];
  S.back({ z: -80, name: 'plate T2', bbox: [230, BY - 3, 260, BY + 30] }, function (g) {
    var xc = T.TXC[1];
    g.path(function (c) { c.moveTo(xc - 3.2, BY + 18); c.lineTo(xc - 2.9, BY + 22); c.lineTo(xc - 2.4, BY + 25); c.quadraticCurveTo(xc, BY + 26.6, xc + 2.4, BY + 25); c.lineTo(xc + 2.9, BY + 22); c.lineTo(xc + 3.2, BY + 18); c.closePath(); }, { fill: '#3d5560', stroke: C.tile, lwWorld: 0.24, minLw: 2 });
    shell(g, xc, T2);
    [-1, 1].forEach(function (s) { hullCircle(g, xc, s * 5.8, 6.3, 5.0, [7.6, 5.1, 2.6]); g.line(xc + s * 3.6, BY + 10.9, xc + s * 2.2, BY + 11.4, { stroke: C.titan, lw: 'obj' });
      g.path(function (c) { c.rect(xc + s * 5.6 - 2.2, BY + 12, 4.4, 5.6); }, { stroke: C.titan, lw: 'fine', dash: [4, 3] }); });
    hullCircle(g, xc, 0, 13.6, 3.3, [13.9, 11.4], '#cdd6cf'); g.circle(xc, BY + 13.6, 3.3, { stroke: C.titan, lwWorld: 0.16, minLw: 2 });
    g.rect(xc + 0.3, BY + 8.6, 0.2, 17.1, F('#8c96a0', 'hair')); g.rect(xc - 0.75, BY + 16.9, 0.3, 6.9, F('#d9d6c4', 'hair'));
    g.rect(xc - 1.5, BY, 3, 0.4, { cut: 'lead', lw: 'fine' });
    K.bunk(g, xc + 3.2, BY + 2.6, 1.6, { tiers: 1 }); K.stove(g, xc + 4.6, BY + 5.1, 1.0, 0.85); g.line(xc + 2.0, BY + 9.6, xc + 6.4, BY + 9.6, { stroke: '#8c96a0', lw: 'obj' });
    K.table(g, xc - 6.6, BY + 7.6, 1.4, { h: 0.7, color: '#6a4426' }); K.bunk(g, xc - 7.2, BY + 2.6, 1.6, { tiers: 2, gap: 0.82 });
    dim(g, xc - 11.65, BY - 1.5, xc + 11.65, BY - 1.5, '23.3 m beam'); dim(g, xc + 0.8, BY + 1.0, xc + 10.8, BY + 1.0, '10 m'); dim(g, xc - 13.5, BY, xc - 13.5, BY + 26, '≈26 m');
  });
  /* ---------------- T3: x = 106.5 ---------------- */
  var T3 = [[0, 16.6], [4.2, 16.6], [7.4, 16.1], [9.8, 14.6], [11.2, 12.0], [11.65, 8.6], [11.3, 5.4], [10.0, 2.8], [7.6, 1.0], [4.0, 0.15], [0, 0]];
  S.back({ z: -80, name: 'plate T3', bbox: [270, BY - 3, 300, BY + 30] }, function (g) {
    var xc = T.TXC[2]; shell(g, xc, T3);
    [-1, 1].forEach(function (s) { var z = xc + s * 5.8;
      hullCircle(g, xc, s * 5.8, 6.3, 5.0, [7.6], '#7f9a94'); g.rect(z - 4.8, BY + 7.1, 9.6, 0.5, { cut: 'lead', lw: 'hair' });
      g.rect(z - 1.8, BY + 2.0, 3.6, 5.1, { cut: 'concrete', lw: 'hair' }); g.rect(z - 1.45, BY + 2.1, 2.9, 4.95, '#9fd0e0'); g.rrect(z - 1.1, BY + 2.3, 2.2, 4.6, 1.0, F('#8c96a0', 'fine')); g.rect(z - 0.9, BY + 2.9, 1.8, 1.6, '#f2a23a');
      [-3.1, 3.1].forEach(function (d) { g.rrect(z + d - 0.65, BY + 3.0, 1.3, 3.6, 0.6, F('#b0b6bc', 'fine')); });
      g.rect(xc + s * 1.9 - (s > 0 ? 0 : 3), BY + 13.6, 3.0, 2.7, F('#2f4a58', 'hair')); g.ellipse(xc + s * 1.9 + s * 1.5 - (s > 0 ? 0 : 0), BY + 14.95, 0.6, 0.6, F('#d9883a', 'hair'));
    });
    g.rect(xc - 0.8, BY + 1.4, 1.6, 8.6, { fill: '#59616e', alpha: 0.6 }); dim(g, xc - 0.8, BY + 10.5, xc + 0.8, BY + 10.5, '1.6 m');
    g.text('TWO SEPARATE REACTOR PLANTS', xc, BY + 19.4, { size: 1.0, fill: INK, font: 'mono', weight: 700, minPx: 4 });
  });

  /* ---------------- plate C: plan ---------------- */
  var HB = [[0, 0], [0.5, 2.6], [1.5, 4.6], [3, 6.4], [6, 8.6], [10, 10.2], [16, 11.2], [24, 11.65], [120, 11.65], [132, 11.3], [142, 10.6], [150, 9.9], [158, 9.4], [161, 9.2], [164, 9.0], [167, 10.0], [169, 10.0], [170, 4.0], [172.8, 2.0], [172.8, 0]];
  function planPath(c) { var i; c.moveTo(HB[0][0], CY); for (i = 1; i < HB.length; i++) c.lineTo(HB[i][0], CY + HB[i][1]); for (i = HB.length - 1; i >= 0; i--) c.lineTo(HB[i][0], CY - HB[i][1]); c.closePath(); }
  S.back({ z: -80, name: 'plate C', bbox: [-1, CY - 13, 174, CY + 13] }, function (g) {
    var i; g.path(planPath, { fill: '#cfe4e6' }); g.path(planPath, { stroke: C.tile, lwWorld: 0.28, minLw: 2.2, join: 'round' });
    [-1, 1].forEach(function (s) {
      g.path(function (c) { c.moveTo(21, CY + s * 3.6); c.lineTo(66, CY + s * 3.6); c.lineTo(72, CY + s * 0.8); c.lineTo(138, CY + s * 0.8); c.lineTo(152, CY + s * 3.3); c.lineTo(152, CY + s * 8.3); c.lineTo(138, CY + s * 10.8); c.lineTo(21, CY + s * 10.8); c.quadraticCurveTo(19, CY + s * 7.2, 21, CY + s * 3.6); c.closePath(); }, { fill: C.cream, stroke: C.steel, lwWorld: 0.16, minLw: 1.8 });
      T.BH.forEach(function (x) { if (x > 21 && x < 152) g.line(x, CY + s * (x < 66 ? 3.6 : x < 72 ? 2 : x < 138 ? 0.8 : 2.5), x, CY + s * 10.8, { stroke: C.steel, lw: 'fine' }); });
      g.rect(100.5, CY + s * 5.8 - 2.2, 12, 4.4, hair('#7f9a94')); g.circle(106.5, CY + s * 5.8, 1.1, F('#f2a23a', 'hair'));
      g.ellipse(122, CY + s * 5.8, 6, 1.6, hair('#a9c2b4')); g.line(122, CY + s * 5.8, 162.6, CY + s * 5.8, { stroke: '#5a6170', lw: 'obj' });
      g.rect(161.3, CY + s * 5.8 - 3.15, 2.6, 6.3, { fill: '#4f6a7a', stroke: INK, lw: 'fine' }); g.poly([164.4, CY + s * 5.8, 169, CY + s * 6.3, 169, CY + s * 10, 165.5, CY + s * 10], F('#3a424e', 'hair'));
      for (i = 0; i < 10; i++) g.circle(T.TUBES[i], CY + s * 1.75, 1.45, F(C.tube, 'hair'));
      g.circle(98, CY + s * 5.6, 2.2, { fill: C.titan, alpha: 0.5, stroke: C.titan, lw: 'fine' });
      g.poly([20.2, CY + s * 11.6, 23.8, CY + s * 11.6, 23.4, CY + s * 16.8, 20.8, CY + s * 16.8], { stroke: INK, lw: 'hair', dash: [3, 3] });
    });
    g.path(function (c) { T.capsule(c, { x0: 9.5, x1: 25.5, cy: CY, r: 3.2, dome: 1.5 }, 0); }, { fill: '#e9dfc0', stroke: C.titan, lw: 'obj' });
    g.path(function (c) { T.capsule(c, { x0: 75, x1: 95, cy: CY, r: 3.3, dome: 1.6 }, 0); }, { fill: '#cdd6cf', alpha: 0.6, stroke: C.titan, lw: 'obj', dash: [5, 3] });
    g.path(function (c) { T.capsule(c, { x0: 150, x1: 159, cy: CY, r: 1.9, dome: 0.9 }, 0); }, { fill: '#bcd9c2', stroke: C.titan, lw: 'fine' });
    g.path(function (c) { c.moveTo(76.5, CY); c.quadraticCurveTo(80, CY + 3.2, 88, CY + 3.2); c.quadraticCurveTo(98, CY + 3.2, 101.5, CY); c.quadraticCurveTo(98, CY - 3.2, 88, CY - 3.2); c.quadraticCurveTo(80, CY - 3.2, 76.5, CY); }, { stroke: INK, lw: 'fine', dash: [3, 3] });
    g.rect(167, CY - 0.35, 5.8, 0.7, F('#2a2e36', 'hair')); g.circle(7.6, CY, 3.0, { fill: '#5a5348', alpha: 0.6 });
    g.rect(26.2, CY + 9.2, 1.6, 1.6, { stroke: INK, lw: 'hair', dash: [2, 2] }); g.rect(145.0, CY - 10.4, 1.8, 1.8, { stroke: INK, lw: 'hair', dash: [2, 2] });
    if (g.px > 4) [['Battery', 27], ['Missile eqpt', 40], ['Electrical', 57], ['Living I', 76], ['Living II', 93], ['Reactor', 106.5], ['Turbine', 122], ['Aux / shaft', 141]].forEach(function (n) { g.text(n[0], n[1], CY + 8.6, { size: 0.9, fill: INK, minPx: 4 }); });
  });
  var PCOMP = [[66.6, 85.5], [86.5, 99.5], [66.6, 85.5], [86.5, 99.5], [113.5, 130.5], [21.9, 32.6], [33.5, 47.5], [48.5, 65.5], [131.5, 149], [86.5, 99.5]];   // crew dots stay inside one compartment (between bulkheads)
  S.mid({ z: 30, name: 'plan crew + shafts', bbox: [20, CY - 12, 165, CY + 12] }, function (g, t) {
    var i, sh = S.state.sh; for (i = 0; i < 30; i++) { var s = i % 2 ? 1 : -1, cp = PCOMP[i % PCOMP.length], u = XS.smooth(XS.clamp(XS.pingpong(t / (20 + 15 * XS.hash(i, 2)) + XS.hash(i, 3), 1) * 1.5 - 0.25, 0, 1)), lo = cp[0] + (cp[1] - cp[0]) * 0.45 * XS.hash(i, 1), x = lo + (cp[1] - lo) * (0.3 + 0.7 * XS.hash(i, 5)) * u + (1 - u) * 0; g.circle(x, CY + s * (4.4 + 2.8 * XS.hash(i, 4)), 0.32, F(i % 5 ? C.rbOff : '#f4f1e6', 'hair')); g.circle(x, CY + s * (4.4 + 2.8 * XS.hash(i, 4)), 0.16, '#12161f'); }
    [-1, 1].forEach(function (s) { var ph = ((s * sh) / TAU) % 1; for (var x = 130 + ph * 2; x < 160; x += 2) g.line(x, CY + s * 5.8 - 0.25, x + 0.5, CY + s * 5.8 + 0.25, { stroke: '#ffffff', lw: 1.2 }); });
  });

  /* ---------------- plate B-B: the port main hull ---------------- */
  var BR = [   // x0, x1, floor y, wall, name
    [21.3, 33, 7.6, '#d9dcd6', 'Sonar equipment'], [21.3, 27, 5.1, C.mach, 'Pump room'], [27, 33, 3.2, '#59616e', 'Battery 1'], [27, 33, 5.1, C.mach, 'Pump room'],
    [33, 42, 7.6, '#d9dcd6', 'Missile-systems equipment'], [42, 48, 7.6, '#cfd6e0', 'Gyro room'], [33, 48, 5.1, C.green, 'Tube climate plant'], [33, 48, 3.2, '#59616e', 'Battery 2'],
    [48, 57, 7.6, '#d9dcd6', 'Converters'], [57, 66, 7.6, C.cream, 'Spares & class'], [48, 57, 5.1, '#d8d2b2', 'Diesel generator'], [57, 66, 5.1, C.mach, 'HP compressors'],
    [68, 78, 7.6, '#bcd6e6', 'Crew mess'], [78, 86, 7.6, C.cream, 'Michman lounge'], [66, 72, 5.1, '#f0e8d0', 'Bakery'], [72, 86, 5.1, '#e6dcb6', 'Cabins'], [69.5, 76, 2.6, '#d9cfa8', 'Store'], [76, 86, 2.6, '#55617f', 'Berthing'],
    [86, 93, 7.6, '#7a9a6a', 'Study room'], [93, 100, 7.6, '#e6dcb6', 'Cabins'], [86, 93, 5.1, '#d7e6e2', 'Bath-house'], [93, 100, 5.1, '#e6dcb6', 'Cabins'], [86, 94, 2.6, '#55617f', 'Berthing'], [94, 100, 2.6, C.green, 'Air plant 2']];
  S.back({ z: -70, name: 'plate B-B interior', bbox: [20, BY, 153, BY + 12] }, function (g) {
    g.push().translate(0, BY);
    g.path(T.hullPath, { fill: '#cfe4e6' }); g.path(T.sailPath, { fill: '#cfe4e6' }); g.path(T.hullPath, { stroke: C.tile, lwWorld: 0.28, minLw: 2, join: 'round' }); g.path(T.sailPath, { stroke: C.tile, lwWorld: 0.24, minLw: 1.8, join: 'round' });
    g.path(function (c) { T.capsule(c, T.TM, 0); }, { fill: '#e9dfc0', stroke: C.titan, lw: 'fine', alpha: 0.6 }); g.path(function (c) { T.capsule(c, T.CM, 0); }, { fill: '#cdd6cf', stroke: C.titan, lw: 'fine', alpha: 0.6 });
    T.TUBES.forEach(function (x) { g.rect(x - 1.45, 9.9, 2.9, 6.85, { fill: C.tube, alpha: 0.35 }); });
    T.hullInterior(g, 21);
    g.push(); g.clip(function (c) { T.mainHullPath(c, 21, 0.05); });
    BR.forEach(function (r) { var h = r[2] < 3 ? 1.6 : r[2] < 7 ? (r[0] < 66 ? 2.35 : 2.13) : (r[0] < 66 ? 2.0 : 2.3); g.rect(r[0], r[2], r[1] - r[0], h, r[3]); g.rect(r[0], r[2], r[1] - r[0], 0.06, C.lino); g.shade(r[0], r[2] + h - 0.25, r[1] - r[0], 0.25, 0.1); if (g.px > 5 && g.px < 28) g.text(r[4], (r[0] + r[1]) / 2, r[2] + h - 0.35, { size: 0.32, fill: INK, minPx: 5, fit: r[1] - r[0] - 0.4, alpha: 0.7 }); else if (g.px >= 28) { g.rect(r[0] + 0.2, r[2] + h - 0.42, Math.min(1.6, r[4].length * 0.075 + 0.1), 0.18, hair('#f4f1e6')); g.text(r[4], r[0] + 0.25, r[2] + h - 0.33, { size: 0.1, fill: INK, align: 'left', minPx: 3, fit: 1.5 }); } if (g.px > 16 && r[2] > 3) for (var lx = r[0] + 1.0; lx < r[1] - 0.4; lx += 2.5) T.strip(g, lx, r[2] + h - 0.02, true); });
    g.rect(100, 7.6, 13, 2.3, C.cream); g.rect(100, 1.3, 13, 5.8, '#7f9a94'); g.rect(113, 1.3, 39, 8.6, '#a9c2b4');
    var i;
    for (i = 0; i < 12; i++) { g.rect(27.2 + i * 0.48, 3.2, 0.4, 1.3, F('#1a1c22', 'hair')); g.rect(33.4 + i * 1.2, 3.2, 0.9, 1.3, F('#1a1c22', 'hair')); }
    for (i = 0; i < 14; i++) K.rack(g, 33.3 + i * 0.62, 7.6, 0.55, 1.7, { color: '#9fb0a8', seed: i }); g.ellipse(45, 8.6, 0.6, 0.5, { fill: '#cfe3ea', stroke: INK, lw: 'hair' });
    g.rect(50.0, 5.15, 3.6, 1.9, F('#d9b84a', 'fine')); for (i = 0; i < 8; i++) g.rect(50.2 + i * 0.42, 6.3, 0.3, 0.6, hair('#b09040')); g.rect(53.7, 5.15, 1.4, 1.4, F('#8c96a0', 'fine')); g.rect(49.6, 5.15, 4.4, 0.95, { fill: '#6a7a5a', alpha: 0.55 });
    [58.5, 61.5].forEach(function (x) { g.rrect(x, 5.2, 1.6, 0.9, 0.3, F('#8c96a0', 'fine')); });
    for (i = 0; i < 4; i++) { K.table(g, 71.4 + i * 1.6, 7.6, 1.1, { h: 0.74, color: '#a9c6d8', items: 'plates' }); } g.rect(68.5, 7.6, 2.0, 0.95, hair('#cfd3d6')); g.rect(68.9, 8.3, 0.08, 1.4, '#f4f1e6');
    K.table(g, 81.5, 7.6, 1.0, { h: 0.7, color: '#6a4426' });
    g.rect(66.8, 5.1, 1.6, 1.4, F('#a0a6ac', 'fine')); K.shelf(g, 68.7, 5.1, 1.0, 1.6, { rows: 4, goods: 'mixed' }); g.circle(71.2, 5.6, 0.35, hair('#cfd3d6'));
    [72.2, 75.8, 79.4, 83.0].forEach(function (x) { K.bunk(g, x, 5.1, 1.9, { tiers: 2, gap: 0.82 }); }); [76.2, 79.6, 83.0].forEach(function (x) { K.bunk(g, x, 2.6, 1.9, { tiers: 2, gap: 0.82 }); }); [86.2, 88.9, 91.6].forEach(function (x) { K.bunk(g, x, 2.6, 1.9, { tiers: 2, gap: 0.82 }); }); [93.3, 96.6].forEach(function (x) { K.bunk(g, x, 5.1, 1.9, { tiers: 2, gap: 0.82 }); K.bunk(g, x, 7.6, 1.9, { tiers: 1 }); });
    K.table(g, 86.6, 7.6, 5.0, { h: 0.76, cloth: '#3f6a4a', items: 'papers' }); g.rect(86.3, 8.6, 1.6, 1.0, hair('#cfe3ea')); g.rect(91.8, 8.9, 0.7, 0.9, hair('#c0392b'));
    for (i = 0; i < 4; i++) g.rect(86.3 + i * 0.6, 5.1, 0.5, 2.0, { fill: '#cfe3ea', stroke: INK, lw: 'hair' });
    /* reactor + turbine in outline (the same schematic as plate A-A) */
    g.rect(103.9, 1.9, 5.2, 5.2, { cut: 'concrete', lw: 'hair' }); g.rrect(105.4, 2.3, 2.2, 4.6, 1.0, F('#8c96a0', 'fine')); g.rect(105.6, 2.9, 1.8, 1.6, '#e0943a'); [103, 110].forEach(function (x) { g.rrect(x - 0.65, 3.0, 1.3, 3.6, 0.6, F('#b0b6bc', 'fine')); }); g.rect(100.17, 7.1, 12.66, 0.5, { cut: 'lead', lw: 'hair' });
    K.turbine(g, 116, 5.4, 2.0, 1.8, { stages: 5, taper: 1.2 }); K.turbine(g, 118.4, 4.9, 3.0, 2.8, { stages: 6, taper: 0.8 }); g.rect(122, 4.7, 3.5, 3.2, F('#7a8a84', 'fine')); g.rrect(117.5, 1.7, 5, 2.4, 1.1, F('#a0aab0', 'fine'));
    K.bar(g, [[125.5, 6.3], [152, 6.3]], 0.6, 'steel'); g.rrect(140, 5.35, 2, 1.9, 0.3, F('#3f7a4a', 'fine')); g.rrect(143.5, 5.0, 2, 2.6, 0.3, F('#6f7f88', 'fine')); for (i = 0; i < 5; i++) K.panel(g, 131.4 + i * 1.15, 7.6, 1.1, 1.9, { color: '#9aa6a8' });
    g.rect(145, 2.4, 2.5, 2.2, F('#5a6a7a', 'fine'));
    g.pop();
    /* cut shell, bulkheads, decks */
    T.hullCut(g, 21);
    T.BH.forEach(function (x) { if (x > 21) T.bulkhead(g, x, T.hullBot(x), T.hullTop(x), x === 100 || x === 113 ? 0.35 : 0.15, x === 100 || x === 113 ? [8.5] : x === 86 ? [6.0, 8.5] : [6.0]); });
    T.deck(g, 7.6, 21.3, 100, []); T.deck(g, 5.1, 21.3, 100, []); T.deck(g, 3.2, 27, 66, []); T.deck(g, 2.6, 69.3, 100, []);
    T.deck(g, 7.6, 113.2, 118.5, []); T.deck(g, 7.6, 126, 150, []); T.deck(g, 5.1, 131, 151, []);
    [24, 34, 47, 49, 65, 71, 85, 99, 114, 130, 147].forEach(function (x) { K.ladder(g, x, x < 66 ? 5.1 : 2.6, 8.4, { w: 0.4, color: 'steel' }); });
    g.pop();
  });
  S.mid({ z: 20, name: 'B-B motion', bbox: [49, BY + 5, 120, BY + 10] }, function (g, t) {
    var dsl = S.state.diesel; if (dsl > 0.05) for (var i = 0; i < 8; i++) g.rect(50.25 + i * 0.42, BY + 6.85 + 0.08 * sin(t * 30 + i * 2.4) * dsl, 0.2, 0.12, '#5a5a5a');
    var film = XS.loop(t, 120) > 0.5; if (film) { g.poly([77.6, BY + 8.6, 69, BY + 9.6, 69, BY + 8.4], { fill: '#fffbd0', alpha: 0.18 + 0.06 * sin(t * 25) }); g.rect(68.95, BY + 8.4, 0.1, 1.2, XS.hash(Math.floor(t * 4), 1) > 0.5 ? '#ffffff' : '#c0c0c0'); }
  });
  /* B-B crew (55): positioned on the plate's decks */
  function P(x, y, cos, pose, role, note, facing) { S.person({ role: role, costume: cos, at: [x, BY + y], facing: facing || 1, pose: pose, note: note }); }
  P(24.0, D1, cs.mich(300), 'inspect', 'Sonar technician', 'At the test bench: a green oscilloscope trace'); P(24.5, D2, cs.mich(301), 'turn', 'Pump-room michman', 'Opening a valve on the 12-wheel valve chest'); P(30, 3.2, cs.sail(302, { garment: 'apron', garmentColor: '#2a2d33' }), 'crouch+inspect', 'Battery electrician', 'Hydrometer readings, cell by cell, in rubber apron and gloves');
  P(41.0, D1, cs.off(303), 'sit+write', 'Duty officer', 'Hourly log of the missile-systems equipment', -1); P(40.0, D1, cs.mich(304), 'inspect', 'Michman', 'Checking cabinet lamps'); P(45.8, D1, cs.mich(305), 'inspect', 'Navigation electrician', 'Watching the gyro platform under its dome'); P(38, D2, cs.sail(306), 'turn', 'Climate-plant sailor', 'Keeping the tubes at controlled temperature and humidity');
  P(52, D1, cs.mich(307), 'lever', 'Electrician', 'At the distribution boards'); P(61, D1, cs.off(308), 'point', 'Instructor officer', 'Damage-control class at the blackboard', -1); P(60, D1, cs.sail(309), 'sit+write', 'Sailor', 'Taking notes in class'); P(54.4, D2, cs.mich(310), 'crouch+inspect', 'Diesel mechanic', 'Cleaning injectors; the 800 kW diesel is stopped'); P(60.2, D2, cs.sail(311), 'inspect', 'Compressor watch', 'HP air compressors');
  [[71.3, 1], [71.9, -1], [72.9, 1], [73.5, -1], [74.5, 1], [75.1, -1], [76.1, 1], [76.7, -1]].forEach(function (p, k) { P(p[0], D1, cs.mich(320 + k, { hat: 'none' }), function (t) { return XS.loop(t, 120) > 0.5 ? 'sit+listen' : 'sit+eat'; }, 'Michman at the crew mess', 'Dinner sitting, then the film', p[1]); });
  S.walker({ role: 'Messman', costume: cs.sail(330, { garment: 'apron', garmentColor: '#f4f1e6' }), route: [[69.0, BY + D1], [77.5, BY + D1]], mode: 'pingpong', speed: 0.9, carry: 'tray' }); P(77.6, D1, cs.sail(331), 'inspect', 'Projectionist', 'Threading the 16 mm projector', -1);
  P(81.2, D1, cs.mich(332), 'sit+reach', 'Michman, dominoes', 'Slamming down a domino'); P(82.8, D1, cs.mich(333), 'sit+inspect', 'Michman, dominoes', 'Counting spots', -1);
  P(67.5, D2, cs.cook(334), 'reach', 'Baker', 'Pulling eight loaves from the deck oven on a peel'); P(70.5, D2, cs.cook(335), 'stir', 'Baker\'s helper', 'Tending the dough mixer');
  [[72.2, D2, 0], [75.8, D2, 1], [79.4, D2, 0], [86.2, D3, 0], [88.9, D3, 1], [91.6, D3, 0], [76.2, D3, 1], [79.6, D3, 0], [83.0, D3, 1], [93.3, D2, 0], [96.6, D2, 0]].forEach(function (b) { T.sleepIn(S, b[0], 1.9, BY + b[1], b[2], { note: 'Asleep' }, '#8c8f98'); });
  P(84.0, D2, cs.off2(352), 'sit+write', 'Sailor sewing on a button', 'Needle and thread; buttons do not grow back at sea'); P(85.2, D2, cs.off2(353), 'crawl', 'Sailor, press-ups', 'Press-ups between bunks');
  P(73, D3, cs.mich(354), 'write', 'Store michman', 'Ship\'s shop: tobacco, sweets, toothpaste'); P(80.8, D3, cs.sleep(355), 'sit+read', 'Sailor reading a letter', 'Reading a letter from home by a bunk lamp');
  P(91.6, D1, cs.off(356), 'point', 'Officer at the map', 'Lecture at the wall map of the oceans', -1); P(88.0, D1, cs.sail(357), 'sit+write', 'Note-taker', 'Taking notes'); P(89.4, D1, cs.sail(358), 'sit+write', 'Note-taker', 'Taking notes');
  P(87.0, D2, cs.bath(359), 'reach', 'Sailor shaving', 'Shaving at the basins in the bath-house'); P(97.0, D3, cs.mich(360), 'inspect', 'Air-plant watch', 'Second air-regeneration plant');
  P(106, D1, cs.white(361), 'walk', 'Reactor-compartment watch (port)', 'Port shielded passage'); P(115.4, D1, cs.off(362), 'sit+type', 'Port control station', 'Reactor control, port side', -1); P(114.2, D1, cs.mich(363), 'sit+type', 'Port control station', 'Turbine control, port side', -1);
  P(120, D2, cs.mich(364), 'inspect', 'Turbine watch (port)', 'Feeling the LP bearing'); P(124, D3, cs.sail(365), 'inspect', 'Condensate watch (port)', 'Hot-well level');
  P(134, D1, cs.mich(366), 'lever', 'Electrician (port)', 'Port switchboard'); P(136, D3, cs.sail(367), 'inspect', 'Turbogenerator watch (port)', 'Turbogenerator No. 3'); P(144.5, D2, cs.sail(368), 'reach', 'Shaft-alley man (port)', 'Thrust-block bearing'); P(148, D1, cs.sail(369), 'scrub', 'Sailor painting a handrail', 'Grey paint, again');
  /* echoes in the transverse plates (not extra crew) */
  P(T.TXC[0] - 7.2 - 245 + 245, 7.6, cs.off(370), 'sit+write', 'Duty officer (T1 echo)', 'Seen end-on at his desk'); P(T.TXC[0] + 7.2, 7.6, cs.sail(371), 'carryStand', 'Sailors with a spares box (T1)', 'Carrying a box of spares');
  P(T.TXC[1] + 5.0, 5.1, cs.cook(372), 'stir', 'Cook (T2 echo)', 'The galley range end-on'); P(T.TXC[1] + 0.9, 13.9, cs.mich(373), 'inspect', 'Periscope michman (T2)', 'At the eyepiece'); P(T.TXC[1] - 6.0, 7.6, cs.mich(374), 'sit+reach', 'Dominoes (T2)', 'Michman lounge, port');
  P(T.TXC[2] + 5.8, 7.6, cs.white(375), 'walk', 'Passage watch (T3)', 'Crossing the shielded passage');
});
