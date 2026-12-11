/* ISS part — view D–D, the Integrated Truss seen face-on (Z26 S0/S1/P1, Z27 S3/P3 + alpha joints, Z28 power modules).
   Static structure and equipment (BACK, behind the modules).  Wings, radiators, carts and arms are in mech-ext.js. */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, T = G.T, X0 = G.DX;
  function R(g, x, y, w, h, f, lw) { g.rect(x, y, w, h, { fill: f, stroke: INK, lw: lw || 'fine' }); }
  /* open lattice between world x0..x1: longerons, verticals + diagonals every ~2.3 m */
  function lattice(g, x0, x1, y0, y1, fill) {
    var n = Math.max(1, Math.round((x1 - x0) / 2.3)), dx = (x1 - x0) / n, c = g.ctx, i;
    if (fill !== false) g.rect(x0, y0, x1 - x0, y1 - y0, { fill: '#2f3650' });
    if (g.px > 3.5) { c.beginPath(); for (i = 0; i <= n; i++) { var x = x0 + i * dx; c.moveTo(x, y0); c.lineTo(x, y1); if (i < n) { c.moveTo(x, i % 2 ? y0 : y1); c.lineTo(x + dx, i % 2 ? y1 : y0); } } g.paint({ stroke: P.trussSh, lwWorld: 0.09, minLw: 0.6 }); }
    g.line(x0, (y0 + y1) / 2, x1, (y0 + y1) / 2, { stroke: P.trussSh, lwWorld: 0.07, minLw: 0.5 });
    g.rect(x0, y1 - 0.16, x1 - x0, 0.16, { fill: P.truss, stroke: INK, lw: 'hair' }); g.rect(x0, y0, x1 - x0, 0.16, { fill: P.truss, stroke: INK, lw: 'hair' });
  }
  function box(g, x, y, w, h, col, pin) { R(g, x, y, w, h, col); if (pin !== false && g.px > 10) g.circle(x + w * 0.5, y + h * 0.5, Math.min(w, h) * 0.12, { fill: '#fff', stroke: INK, lw: 'hair' }); }
  function batt(g, x, y) { R(g, x, y, 1.0, 0.5, '#f2f1ea', 'hair'); }
  /* ---------------- inboard truss S3 … P3 ---------------- */
  [-1, 1].forEach(function (s) {
    var xa = X0 + s * T.seg[0], xb = X0 + s * T.sarj, x0 = Math.min(xa, xb), x1 = Math.max(xa, xb);
    S.back({ z: -52, name: 'truss inboard ' + s, bbox: [x0 - 0.5, 0.5, x1 + 0.5, 13] }, function (g) {
      lattice(g, x0, x1 - 0.3 * 0, T.h0, T.h1);
      // rails for the Mobile Transporter
      g.rect(Math.max(x0, X0 - 27), 4.95, Math.min(x1, X0 + 27) - Math.max(x0, X0 - 27), 0.12, { fill: P.rail, stroke: INK, lw: 'hair' }); g.rect(Math.max(x0, X0 - 27), 7.75, Math.min(x1, X0 + 27) - Math.max(x0, X0 - 27), 0.12, { fill: P.rail, stroke: INK, lw: 'hair' });
      // S1/P1: radiator rotary joint drum, ammonia tank, pump module, nitrogen tank, lagged lines, S-band antenna
      var xj = X0 + s * 13.5; g.circle(xj, 6.4, 0.8, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); g.circle(xj, 6.4, 0.45, { fill: '#c9cdd6', stroke: INK, lw: 'hair' });
      g.rrect(X0 + s * 9.2 - 0.9, 6.7, 1.8, 1.0, 0.5, { fill: '#f2f1ea', stroke: INK, lw: 'fine' }); box(g, X0 + s * 12 - 0.85, 5.15, 1.7, 0.9, '#c9cdd6'); g.circle(X0 + s * 17.5, 7.1, 0.45, { fill: '#f2f1ea', stroke: INK, lw: 'fine' });
      g.line(xa, 5.4, xb, 5.4, { stroke: '#f2f1ea', lwWorld: 0.07, minLw: 0.6 }); g.line(xa, 5.0 + 0.3, xb, 5.0 + 0.3, { stroke: '#dfe3e6', lwWorld: 0.07, minLw: 0.6 });
      K.bar(g, [[X0 + s * 11, T.h1], [X0 + s * 11, 9.5]], 0.07, P.truss); g.poly([X0 + s * 11 - 0.2, 9.5, X0 + s * 11 + 0.2, 9.5, X0 + s * 11, 10.1], { fill: '#e9e7df', stroke: INK, lw: 'hair' });
      // camera stanchions
      [8, 20].forEach(function (p) { var cx = X0 + s * p; K.bar(g, [[cx, T.h1], [cx, T.h1 + 1.2]], 0.06, P.truss); R(g, cx - 0.2, T.h1 + 1.2, 0.4, 0.22, '#e9e7df', 'hair'); });
      // CETA cart
      var cc = X0 + (s < 0 ? -4 : 12); if (s < 0 || true) { R(g, cc - 1.2, 5.6, 2.4, 1.6, '#b7bcc6', 'hair'); if (g.px > 12) g.line(cc - 1.2, 6.4, cc + 1.2, 6.4, { stroke: P.hand, lw: 1 }); }
      // S3/P3: pallets with spares above and below
      var xp = X0 + s * 23.8, r = XS.rand(400 + s), i;
      [[T.h1 + 0.5, 1], [T.h0 - 0.5 - 0.3, -1]].forEach(function (q) {
        R(g, xp - 2.45, q[0], 4.9, 0.3, P.truss); K.bar(g, [[xp, q[1] > 0 ? T.h1 : T.h0], [xp, q[0] + (q[1] > 0 ? 0 : 0.3)]], 0.1, P.truss);
        var n = (s < 0 && q[1] > 0) ? 2 : 5; for (i = 0; i < n; i++) { var w = 0.8 + r() * 0.5, h = 0.8 + r() * 0.6; box(g, xp + (s < 0 && q[1] > 0 ? 0.6 : -2.3) + i * (s < 0 && q[1] > 0 ? 0.95 : 0.93), q[1] > 0 ? q[0] + 0.3 : q[0] - h, Math.min(w, 0.88), h, r.pick(['#e9e7df', '#c9cdd6', P.foil, '#f2f1ea'])); }
      });
      if (s < 0) {   // AMS-02 on S3 zenith
        g.rect(104.5, 9.4, 5, 2.6, { fill: P.foil, stroke: INK, lw: 'fine' }); g.rect(105.5, 9.0, 3.0, 3.2, { fill: '#f2f1ea', stroke: INK, lw: 'fine' }); g.ellipse(107, 10.6, 1.5, 1.2, { fill: '#e2e0d8', stroke: INK, lw: 'fine' });
        g.rect(104.2, 9.6, 0.25, 2.4, { fill: '#f2f1ea', stroke: INK, lw: 'hair' }); g.rect(109.55, 9.6, 0.25, 2.4, { fill: '#f2f1ea', stroke: INK, lw: 'hair' }); K.bar(g, [[106.0, 12.2], [105.6, 13.0]], 0.12, '#3a3f52'); K.bar(g, [[108.0, 12.2], [108.4, 13.0]], 0.12, '#3a3f52'); R(g, 106.3, 9.05, 0.9, 0.35, '#3a3f52', 'hair');
      }
      // alpha joint: toothed gold race ring edge-on, drive-lock assemblies, trundles
      // seen edge-on: fixed inboard bulkhead ring | toothed race ring (3.2 m) | rotating outboard ring, held by 12 trundle bearings
      g.rect(xb - s * 0.42 - 0.13, 4.75, 0.26, 3.3, { fill: '#9aa0ac', stroke: INK, lw: 'fine' });   // inboard (fixed) bulkhead flange
      g.rect(xb + s * 0.42 - 0.13, 4.75, 0.26, 3.3, { fill: '#c3c8d0', stroke: INK, lw: 'fine' });   // outboard (rotating) flange
      g.rect(xb - 0.125, 4.8, 0.25, 3.2, { fill: P.foil, stroke: INK, lw: 'fine' });   // race ring
      if (g.px > 8) { [4.95, 7.85].forEach(function (y) { [-1, 1].forEach(function (k) { R(g, xb + k * 0.22 - 0.09, y - 0.09, 0.18, 0.18, '#55607a', 'hair'); }); }); }
      if (g.px > 14) {
        for (var tb = 0; tb < 6; tb++) { var ty = 5.15 + tb * 0.5; g.rect(xb - 0.3, ty - 0.06, 0.18, 0.12, { fill: '#6f7890', stroke: INK, lw: 'hair' }); g.circle(xb - 0.13, ty, 0.04, { fill: '#2c3040' }); }   // trundle bearing assemblies on the race face
        // two drive-lock assemblies: motor drum + pinion on the race ring, with the lock pawl
        [5.55, 7.15].forEach(function (y, k) { R(g, xb - s * 0.75 - 0.22, y - 0.25, 0.44, 0.5, '#8d93a0', 'fine'); g.circle(xb - s * 0.75, y, 0.13, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.rect(xb - s * 0.53 - 0.04, y - 0.05, 0.4 * 1, 0.1, { fill: '#3a3f52' }); });
        // utility transfer assembly: roll-ring drum passing power and data across the joint, cable loops either side
        g.rect(xb - 0.32, 6.15, 0.64, 0.5, { fill: '#e2e0d8', stroke: INK, lw: 'fine' }); g.line(xb - 0.32, 6.4, xb + 0.32, 6.4, { stroke: INK, lw: 'hair' });
        K.cable(g, [xb - s * 0.32, 6.25], [xb - s * 1.4, 6.0], 0.15, { color: '#3a3f52' }); K.cable(g, [xb + s * 0.32, 6.55], [xb + s * 1.4, 6.8], 0.15, { color: '#3a3f52' });
      }
      if (g.px > 30) { g.text('drive-lock', xb - s * 0.75, 7.55, { size: 0.12, fill: '#c9cdd6', align: 'center', minPx: 6 }); g.text('roll ring', xb + s * 0.42, 6.4, { size: 0.12, fill: '#2c3040', align: 'center', baseline: 'middle', rot: Math.PI / 2, minPx: 6 }); g.text('trundles', xb - 0.22, 4.55, { size: 0.12, fill: '#c9cdd6', align: 'center', minPx: 6 }); }
      G.extRails(g, [[x0 + 0.5, T.h1], [x1 - 0.5, T.h1]], 0.08);
    });
  });
  /* ---------------- S0 centre segment ---------------- */
  S.back({ z: -52, name: 'truss S0', bbox: [123, 4, 137, 9.4] }, function (g) {
    lattice(g, X0 - 6.7, X0 + 6.7, T.h0, T.h1);
    g.rect(X0 - 6.7, 4.95, 13.4, 0.12, { fill: P.rail, stroke: INK, lw: 'hair' }); g.rect(X0 - 6.7, 7.75, 13.4, 0.12, { fill: P.rail, stroke: INK, lw: 'hair' });
    [-5.2, -3.4, 3.2, 5.0].forEach(function (p) { R(g, X0 + p, 5.55, 0.9, 1.2, '#9aa0ac'); if (g.px > 12) g.rect(X0 + p + 0.06, 5.6, 0.78, 0.14, { fill: '#c9cdd6' }); });
    [-5.8, -2.5, 2.5, 5.8].forEach(function (p) { g.rect(X0 + p - 0.2, T.h1, 0.4, 0.1, { fill: '#f2f1ea', stroke: INK, lw: 'hair' }); });
    K.bar(g, [[X0 - 2.0, T.h0], [X0 - 1.6, 2.2]], 0.1, P.truss); K.bar(g, [[X0 + 2.0, T.h0], [X0 + 1.6, 2.2]], 0.1, P.truss);
    G.extRails(g, [[X0 - 6.5, T.h1], [X0 + 6.5, T.h1]], 0.08);
  });
  /* ---------------- outboard power modules S4–S6 / P4–P6 ---------------- */
  [-1, 1].forEach(function (s) {
    var xa = X0 + s * T.sarj, xb = X0 + s * T.end, x0 = Math.min(xa, xb), x1 = Math.max(xa, xb);
    S.back({ z: -52, name: 'truss outboard ' + s, bbox: [x0 - 0.5, 3.5, x1 + 0.5, 9.3] }, function (g) {
      lattice(g, X0 + s * 34.1 - (s < 0 ? 10.4 : 0), X0 + s * 34.1 + (s > 0 ? 10.4 : 0), 5.0, 7.8);   // S5 + long spacer (slimmer)
      [[28.5, 34.1, T.mast4], [44.5, 49.5, T.mast6]].forEach(function (q) {
        var a = X0 + s * q[0], b = X0 + s * q[1], e0 = Math.min(a, b), e1 = Math.max(a, b), xm = X0 + s * q[2], i;
        lattice(g, e0, e1, T.h0, T.h1);
        for (i = 0; i < 6; i++) batt(g, e0 + 0.3 + (i % 3) * 1.15, 5.0 + Math.floor(i / 3) * 1.9);   // six Li-ion batteries (charge bars dynamic)
        R(g, e1 - 1.3, 5.6, 0.9, 1.5, '#9aa0ac', 'hair');
        // beta gimbals + mast canisters at the wing roots
        [1, -1].forEach(function (u) { g.rect(xm - 0.55, 6.4 + u * 2.2 - (u > 0 ? 0 : 2.3) + (u > 0 ? 0 : 0), 1.1, 2.3 * 0 + 0.9, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.circle(xm, 6.4 + u * 2.0, 0.4, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); });
        if (g.px > 26) { g.line(xm + 0.42, 6.75, xm + 1.1, 7.25, { stroke: '#c9cdd6', lw: 'hair' }); g.circle(xm + 0.42, 6.75, 0.03, { fill: '#c9cdd6' }); g.text('beta gimbal, 20° today', xm + 1.15, 7.3, { size: 0.18, fill: '#c9cdd6', align: 'left' }); }
      });
      G.extRails(g, [[x0 + 0.5, T.h1], [x1 - 0.5, T.h1]], 0.08);
    });
  });
});
