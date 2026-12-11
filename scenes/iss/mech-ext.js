/* ISS part — exterior mechanisms (all dynamic): solar wings + roll-out arrays + radiators in D–D and A–A, battery bars,
   power and ammonia flow dots, Mobile Transporter / MBS / Dextre, Canadarm2, ERA, Kibo arm + airlock + cubesats,
   Ku dishes, gyroscopes, AMS streaks, Dragon B and Cygnus (positions come from G.dragonB(S) / G.cygnus(S), which
   actions.js overrides), thruster plumes. */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, T = G.T, X0 = G.DX, TAU = XS.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos, RAD = PI / 180;
  /* which wings carry a roll-out array: key side_mast_u.  1A (S4 +) is unrolled by the spacewalk action. */
  var ROSA = { '1_1_1': 1, '1_1_-1': 1, '1_0_-1': 1, '-1_0_-1': 1 };
  G.rosa = function (S, side, mi, u) { if (side === -1 && mi === 0 && u === 1) return S.state.rosa1A; return ROSA[side + '_' + mi + '_' + u] || 0; };
  /* defaults, replaced by actions.js */
  G.dragonB = function (S) { return { x: 21.4, y: 0, vis: true, ring: 0, lid: 1.9 }; };
  G.cygnus = function (S) { return { mode: 0, X: 0, top: -2.29, solid: false }; };
  var PARK = { B: [10.9, 9.5, 6.4], T: [16.5, 12.0, 12.5], n: [0.4, 0, 0.92] };
  G.armPose = function (S) { var d = G.mtP(S) - 8; return { B: [10.9, 9.5 + d, 6.4], T: [16.5 + 0.6 * sin(S.t * 0.13), 12.0 + d, 12.5 + 0.4 * sin(S.t * 0.09)], n: PARK.n }; };
  G.arm3 = function (S) {
    var p = G.armPose(S), B = p.B, Tt = p.T, n = p.n, L = 7.8, d = Math.hypot(Tt[0] - B[0], Tt[1] - B[1], Tt[2] - B[2]), nl = Math.hypot(n[0], n[1], n[2]) || 1, h = d / 2 < L ? Math.sqrt(L * L - d * d / 4) : 0;
    return { B: B, T: Tt, E: [(B[0] + Tt[0]) / 2 + n[0] / nl * h, (B[1] + Tt[1]) / 2 + n[1] / nl * h, (B[2] + Tt[2]) / 2 + n[2] / nl * h], load: p.load };
  };

  /* ====================== D–D: wings, roll-out arrays, PV radiators, HRS radiators ====================== */
  function blanket(g, x, y0, y1, w, front, rosa) {
    var lo = Math.min(y0, y1), h = Math.abs(y1 - y0), thin = h < 0.5; if (thin) { lo -= (0.5 - h) / 2; h = 0.5; }
    /* back face: the blanket's rear is a dull tan Kapton-like sheet with the hinge grid; muted so it never outshouts the cells */
    g.rect(x, lo, w, h, { fill: rosa ? (front ? P.rosa : P.rosaBack) : (front ? P.cell : '#a8875a'), stroke: rosa ? '#9aa6d4' : (front ? P.cellGrid : '#6f5a3e'), lw: 'fine', alpha: front || rosa ? 1 : 0.6 });
    if (thin || g.px < 6) return; var c = g.ctx, n = Math.max(2, Math.round(h / (rosa ? 1.5 : g.px > 20 ? 0.43 : 1.7))), i; c.beginPath(); for (i = 1; i < n; i++) { c.moveTo(x, lo + h * i / n); c.lineTo(x + w, lo + h * i / n); } if (g.px > 14 && !rosa) for (i = 1; i < 6; i++) { c.moveTo(x + w * i / 6, lo); c.lineTo(x + w * i / 6, lo + h); }
    g.paint({ stroke: rosa ? '#2c3458' : (front ? P.cellGrid : '#6f5a3e'), lw: 'hair', alpha: front ? 0.7 : 0.45 });
  }
  [-1, 1].forEach(function (side) {
    [T.mast4, T.mast6].forEach(function (m, mi) {
      var xm = X0 + side * m, xr = X0 + side * T.pvr[mi];
      S.under({ z: -60, name: 'wings D ' + side + mi, bbox: [xm - 6.2, -31, xm + 6.2, 44] }, function (g) {
        var a = G.alpha(S, side), sa = sin(a), ca = cos(a), front = sa > 0, cb = cos(T.beta), hw = T.wingW * cb / 2;
        // PV radiator (trails away from the Sun): zig-zag panel
        var r0 = 6.4 + ca * 3, r1 = 6.4 + ca * 16.6, lo = Math.min(r0, r1), hh = Math.max(0.4, Math.abs(r1 - r0));
        g.rect(xr - 1.7, lo, 3.4, hh, { fill: P.rad, stroke: P.radSh, lw: 'fine' }); if (g.px > 5 && hh > 1) for (var i = 1; i < 7; i++) g.line(xr - 1.7, lo + hh * i / 7, xr + 1.7, lo + hh * i / 7, { stroke: P.radSh, lw: 'hair' });
        g.line(xr, 6.4, xr, r0, { stroke: P.truss, lw: 'obj' });
        [1, -1].forEach(function (u) {
          var y0 = 6.4 + u * sa * T.wingR0, y1 = 6.4 + u * sa * (T.wingR0 + T.wingL);
          blanket(g, xm - hw, y0, y1, hw - 0.5, front); blanket(g, xm + 0.5, y0, y1, hw - 0.5, front);
          G.mast(g, xm, 6.4 + u * sa * 0.4, xm, y1, 0.7, P.truss);
          var ro = G.rosa(S, side, mi, u); if (ro > 0) {   // roll-out array in front of the old wing, canted
            var ya = 6.4 + u * sa * 3.5, yb = 6.4 + u * sa * (3.5 + 18.3 * ro); blanket(g, xm - 2.8, ya, yb, 5.6, front, true);
            g.line(xm - 2.8, ya, xm - 2.8, yb, { stroke: '#8d93a0', lw: 'obj' }); g.line(xm + 2.8, ya, xm + 2.8, yb, { stroke: '#8d93a0', lw: 'obj' }); g.rect(xm - 3.0, yb - 0.25, 6.0, 0.5, { fill: '#c9cdd6', stroke: INK, lw: 'fine' });
          } else if (side === -1 && mi === 0 && u === 1) g.rect(xm - 3.0, 6.4 + u * sa * 3.5 - 0.25, 6.0, 0.5, { fill: '#c9cdd6', stroke: INK, lw: 'fine' });   // the rolled drum waiting
        });
      });
    });
    S.under({ z: -58, name: 'HRS D ' + side, bbox: [X0 + side * 13.5 - 6, -12, X0 + side * 13.5 + 6, 25] }, function (g) {
      var sr = sin(G.rho(S)), i, k;
      T.hrs.forEach(function (p) {
        var x = X0 + side * p, y0 = 6.4 + sr * 3, y1 = 6.4 + sr * 26, lo = Math.min(y0, y1), h = Math.max(0.35, Math.abs(y1 - y0));
        g.rect(x - 1.7, lo, 3.4, h, { fill: P.rad, stroke: P.radSh, lw: 'fine' }); g.shade(x + 0.9, lo, 0.8, h, 0.08);
        if (g.px > 5 && h > 2) for (i = 1; i < 8; i++) g.line(x - 1.7, lo + h * i / 8, x + 1.7, lo + h * i / 8, { stroke: P.radSh, lw: 'hair' });
        g.line(x, 6.4, x, y0, { stroke: P.truss, lw: 'obj' });
        if (g.px > 9 && h > 3) for (k = 0; k < 2; k++) { var yy = lo + h * (0.3 + 0.4 * k) + 0.4 * sin(S.t * 0.7 + p), xx = x + (k ? 2.0 : -2.6); g.spline([[xx, yy], [xx + 0.2, yy + 0.25], [xx, yy + 0.5], [xx + 0.2, yy + 0.75]], { stroke: '#e8a08a', lw: 'hair', alpha: 0.6 }); }
        G.flow(g, [[x - 1.5, y0], [x - 1.5, y1], [x + 1.5, y1], [x + 1.5, y0]], P.nh3, 0.1, 2, { minPx: 9 });
      });
    });
  });
  /* battery charge bars, power dots, ammonia loops, alpha-joint marks, AMS streaks (D–D) */
  S.mid({ z: 8, name: 'truss flows D', bbox: [80, 3.5, 180, 13.5], minPx: 6 }, function (g) {
    var day = G.isDay(S), ph = G.phi(S), lvl = day ? Math.min(1, 0.4 + ph / 0.611 * 0.6) : Math.max(0.4, 1 - (ph - 0.611) / 0.389 * 0.6), i, k;
    [-1, 1].forEach(function (s) {
      [[28.5, 34.1], [44.5, 49.5]].forEach(function (q, mi) {
        var e0 = X0 + Math.min(s * q[0], s * q[1]);
        if (g.px > 10) for (i = 0; i < 6; i++) { var bx = e0 + 0.38 + (i % 3) * 1.15, by = 5.08 + Math.floor(i / 3) * 1.9; for (k = 0; k < 5; k++) g.rect(bx + k * 0.17, by, 0.13, 0.2, { fill: k < Math.round(lvl * 5) ? (day ? '#5ad07a' : '#f0a04a') : '#55607a' }); if (g.px > 30) g.text(day ? '▲' : '▼', bx + 0.9, by + 0.14, { size: 0.14, fill: day ? '#5ad07a' : '#f0a04a' }); }
        var xm = X0 + s * (mi ? T.mast6 : T.mast4), sa = sin(G.alpha(S, s));
        if (day) [1, -1].forEach(function (u) { G.flow(g, [[xm, 6.4 + u * sa * 36], [xm, 6.4 + u * 0.3]], P.power, 0.12, 6, { gap: 1.2 }); });
      });
      G.flow(g, [[X0 + s * 49, 6.0], [X0 + s * 2, 6.0]], P.power, 0.12, 6, { gap: 1.5, alpha: day ? 0.95 : 0.5 });
      G.flow(g, [[X0 + s * 1.8, 5.4], [X0 + s * 17, 5.4]], P.nh3, 0.1, 2, { gap: 0.9, minPx: 9 }); G.flow(g, [[X0 + s * 17, 5.3], [X0 + s * 1.8, 5.3]], '#e8a08a', 0.1, 2, { gap: 0.9, minPx: 9 });
      // race-ring marks crawl: down on the port joint, up on the starboard one
      if (g.px > 10) { var xj = X0 + s * T.sarj, off = (S.t * 0.2 * (S.state.sarjLock > 0.99 && s < 0 ? 0 : 1)) % 0.3; for (i = 0; i < 10; i++) { var yy = 4.85 + ((i * 0.3 + (s > 0 ? -off : off)) % 3 + 3) % 3; g.rect(xj - 0.125, yy, 0.25, 0.05, { fill: '#7a5a1a' }); } }
    });
    if (S.state.sarjLock > 0.9 && g.px > 5) { g.rect(X0 - T.sarj - 0.9, 8.75, 1.8, 0.5, { fill: '#c8332b', stroke: INK, lw: 'fine' }); g.text('LOCKED', X0 - T.sarj, 9.0, { size: 0.3, fill: '#fff', align: 'center', baseline: 'middle', weight: 700 }); }
    // AMS-02 cosmic-ray streaks and counter
    var tt = S.t * 1.3, n = Math.floor(tt), f = tt - n; if (f < 0.07) { var a = XS.hash(n, 3) * PI, cx = 107 + (XS.hash(n, 5) - 0.5) * 1.5; g.line(cx - cos(a) * 2.2, 10.6 - sin(a) * 2.2, cx, 10.6, { stroke: '#fff', lw: 'hair' }); g.line(cx, 10.6, cx + cos(a + 0.12) * 2.2, 10.6 + sin(a + 0.12) * 2.2, { stroke: '#fff', lw: 'hair' }); }
    if (g.px > 40) g.text(('000' + (n % 10000)).slice(-4), 106.75, 9.22, { size: 0.16, fill: '#f04a3a', align: 'center', baseline: 'middle', font: 'mono' });
  });
  /* Mobile Transporter + MBS + Dextre (end-on) in D–D, cameras */
  S.mid({ z: 10, name: 'MT D', bbox: [136, 3.9, 148.5, 9.2] }, function (g) {
    var x = X0 + G.mtP(S), w = (S.t * 0.4) % TAU, mov = Math.abs(G.mtP(S) - 8) > 0.01 && Math.abs(G.mtP(S) - 14) > 0.01;
    g.rect(x - 1.4, 4.8, 2.8, 3.2, { fill: '#aeb4c0', stroke: INK, lw: 'fine' }); [[-1.1, 5.0], [1.1, 5.0], [-1.1, 7.8], [1.1, 7.8]].forEach(function (q) { K.wheel(g, x + q[0], q[1], 0.16, mov ? -S.t * 2 : 0, { spokes: 3, color: '#55607a' }); });
    g.rect(x - 2.85, 4.4, 5.7, 4.0, { fill: '#c9cdd6', stroke: INK, lw: 'obj', alpha: 0.95 }); g.rect(x - 2.6, 4.6, 5.2, 0.5, { fill: P.foil, stroke: INK, lw: 'hair' });
    [-1.5, 1.5].forEach(function (d) { g.circle(x + d, 6.4, 0.32, { fill: '#e9e7df', stroke: INK, lw: 'fine' }); g.circle(x + d, 6.4, 0.12, { fill: '#55607a' }); });
    // Dextre seen end-on on PDGF-1: body, shoulders, two arms (one swings a box while the cart is parked at WS6)
    var dx = x - 1.5, sw = (!mov && G.mtP(S) > 13) ? sin((S.t % 120 - 40) / 20 * PI) : 0;
    g.rect(dx - 0.35, 6.0, 0.7, 0.8, { fill: P.arm, stroke: INK, lw: 'fine' }); g.rect(dx - 1.2, 6.25, 2.4, 0.3, { fill: P.arm, stroke: INK, lw: 'fine' });
    G.armDraw(g, [[dx - 1.2, 6.4], [dx - 1.5, 7.6], [dx - 0.8 + sw * 1.0, 8.4 + Math.abs(sw) * 0.4]], 0.14); G.armDraw(g, [[dx + 1.2, 6.4], [dx + 1.5, 5.3], [dx + 0.9, 4.6]], 0.14);
    if (Math.abs(sw) > 0.02) g.rect(dx - 1.1 + sw * 1.0, 8.4 + Math.abs(sw) * 0.4, 0.6, 0.5, { fill: P.foil, stroke: INK, lw: 'fine' });
    if (g.px > 14) K.cable(g, [x + 2.6, 5.2], [X0 + 15.5, 5.3], 0.3, { color: '#3a3f52' });
  });
  /* ====================== Canadarm2 in both views ====================== */
  function armView(g, map, w) {
    var a = G.arm3(S), b = map(a.B), e = map(a.E), t = map(a.T), d = Math.hypot(t[0] - e[0], t[1] - e[1]) || 1, ux = (t[0] - e[0]) / d, uy = (t[1] - e[1]) / d;
    G.armDraw(g, [b, e, t], w); g.rect(t[0] - 0.22, t[1] - 0.22, 0.44, 0.44, { fill: '#e2e0d8', stroke: INK, lw: 'fine' });
    if (g.px > 16) { g.circle(t[0] + ux * 0.3, t[1] + uy * 0.3, 0.08, { fill: G.night(S) > 0.5 ? '#fffbe0' : '#2c3040', stroke: INK, lw: 'hair' }); g.line(e[0], e[1] + 0.3, e[0], e[1] + 0.55, { stroke: P.arm, lw: 'fine' }); g.rect(e[0] - 0.12, e[1] + 0.55, 0.24, 0.16, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); }
  }
  S.mid({ z: 14, name: 'canadarm2 A', bbox: [-4, -16, 22, 16] }, function (g) { armView(g, function (p) { return [p[0], p[2]]; }, 0.35); });
  S.mid({ z: 14, name: 'canadarm2 D', bbox: [126, -16, 150, 16] }, function (g) { armView(g, function (p) { return [X0 + p[1], p[2]]; }, 0.35); });
  /* ====================== A–A tier 2: port wings as clock hands, radiators edge-on ====================== */
  S.under({ z: -80, name: 'wings A', bbox: [-31, -31, 45, 44] }, function (g) {
    var a = G.alpha(S, 1), th = T.wingW * sin(T.beta), cx = T.X, cy = T.H, k, u;
    g.push(); if (g.view) G.clipOutInteriors(g);   // r4: the far-side wings and radiators pass BEHIND the cut modules, never over the cabins
    for (k = 1; k >= 0; k--) [1, -1].forEach(function (u) {
      g.push().translate(cx + (k ? 0.6 : 0), cy + (k ? 0.6 : 0)).rotate(a + (u < 0 ? PI : 0));
      g.poly([T.wingR0, -th / 2, T.wingR0 + T.wingL, -th / 2 + 0.6, T.wingR0 + T.wingL, th / 2 + 0.6, T.wingR0, th / 2], k ? { stroke: '#3a4a7a', lw: 'hair' } : { fill: '#1d2a52', stroke: '#4a5a8a', lw: 'fine' });
      if (!k && g.px > 5) { g.line(0.5, 0, T.wingR0 + T.wingL, 0.3, { stroke: '#4a5a8a', lw: 'hair' }); for (var i = 1; i < 12; i++) g.line(T.wingR0 + i * 2.9, -th / 2 + 0.05 * i, T.wingR0 + i * 2.9, th / 2 + 0.05 * i, { stroke: '#31406e', lw: 'hair' }); }
      g.pop();
    });
    var rho = G.rho(S), pv = a + PI / 2;
    /* radiators seen edge-on: a thin panel (double line) on a boom from a rotary-joint drum, with an end cap */
    var edgeOn = function (ang, r0, r1, th2, col, drum) {
      var ux = cos(ang), uy = sin(ang), nx = -uy * th2, ny = ux * th2, x0 = cx + ux * r0, y0 = cy + uy * r0, x1 = cx + ux * r1, y1 = cy + uy * r1;
      g.line(cx + ux * drum, cy + uy * drum, x0, y0, { stroke: '#6d7694', lw: 'fine' });
      g.poly([x0 + nx, y0 + ny, x1 + nx, y1 + ny, x1 - nx, y1 - ny, x0 - nx, y0 - ny], { fill: col, stroke: '#4a5372', lw: 'hair' });
      g.line(x1 + nx * 2.2, y1 + ny * 2.2, x1 - nx * 2.2, y1 - ny * 2.2, { stroke: '#7d86a4', lw: 'fine' });
      g.circle(cx + ux * drum, cy + uy * drum, 0.35, { fill: '#6d7694', stroke: '#3a4260', lw: 'hair' });
    };
    edgeOn(rho, 3, 26, 0.09, '#5d6684', 2.3); edgeOn(pv, 3, 16.6, 0.08, '#4d5674', 2.4);
    g.pop();
  });
  /* ====================== Z1: gyroscopes, Ku dishes, plasma contactors ====================== */
  S.mid({ z: 6, name: 'CMG + Ku', bbox: [-3.5, 2.9, 3.5, 11.2], minPx: 5 }, function (g) {
    var k = 0, wide = (S.actionRunning('reboost') || S.actionRunning('rotation')) ? 2 : 1;
    [[-1.0, 3.6], [1.0, 3.6], [-1.0, 5.2], [1.0, 5.2]].forEach(function (q, i) {
      var inner = 25 * RAD * wide * sin(TAU * S.t / 60 + i * PI / 2), outer = 15 * RAD * wide * sin(TAU * S.t / 90 + i * PI / 3), up = i > 1;
      g.circle(q[0], q[1], 0.62, { fill: up ? '#59607a' : '#3f465e', stroke: INK, lw: 'fine' });
      g.push().translate(q[0], q[1]).rotate(outer); g.ellipse(0, 0, 0.56, 0.56 * Math.max(0.25, cos(inner)), { stroke: P.truss, lwWorld: 0.05, minLw: 0.8 });
      g.rotate(inner); g.ellipse(0, 0, 0.45, 0.16, { fill: P.foil, stroke: INK, lw: 'fine' }); g.ellipse(0, 0, 0.45, 0.16, { stroke: '#fff', lw: 'hair', alpha: 0.5 });
      if (g.px > 14) { var sp = S.t * PI * (i % 2 ? 1 : -1); for (k = 0; k < 6; k++) { var a = sp + k * PI / 3; g.line(0, 0, 0.43 * cos(a), 0.15 * sin(a), { stroke: P.foilSh, lw: 'hair' }); } }
      g.rect(-0.03, -0.3, 0.06, 0.6, { fill: '#8d93a0' }); g.pop();
    });
    // Ku-band dishes nod as if tracking relay satellites
    var nod = 60 * RAD * sin(TAU * S.t / 40);
    [[1.2, 9.4, 0.9, nod], [-1.2, 8.6, 0.6, -nod * 0.7]].forEach(function (d) { g.push().translate(d[0], d[1]).rotate(d[3]); g.path(function (c) { c.moveTo(-d[2], 0.25); c.quadraticCurveTo(0, -0.35, d[2], 0.25); c.quadraticCurveTo(0, 0, -d[2], 0.25); c.closePath(); }, { fill: '#f2f1ea', stroke: INK, lw: 'fine' }); g.line(0, 0, 0, 0.5, { stroke: P.truss, lw: 'fine' }); g.circle(0, 0.5, 0.06, { fill: '#8d93a0' }); g.pop(); g.circle(d[0], d[1] - 0.12, 0.1, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); });
    if (g.px > 10) [-1.9, 1.9].forEach(function (x) { g.ellipse(x, 6.95 + 0.12 * sin(S.t * 3 + x), 0.07, 0.2 + 0.05 * sin(S.t * 5), { fill: '#b08aff', alpha: 0.4 }); });
  });
  /* ====================== ERA on Nauka ====================== */
  S.mid({ z: 12, name: 'ERA', bbox: [-16.6, -15, -10, -1] }, function (g) {
    var c = S.t % 90, tip = XS.seq(c, [[0, [-13.5, -3.0]], [22, [-12.6, -9.0], 'inOut'], [40, [-14.4, -12.9], 'inOut'], [55, [-14.4, -12.9]], [70, [-12.6, -9.0], 'inOut'], [90, [-13.5, -3.0], 'inOut']]);
    var b = [-16.3, -6.0], e = G.elbow(b[0], b[1], tip[0], tip[1], 5.65, -1); if (e[0] < b[0]) e = G.elbow(b[0], b[1], tip[0], tip[1], 5.65, 1);
    g.rect(-16.35, -6.25, 0.3, 0.5, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); G.armDraw(g, [b, e, tip], 0.26);
    g.circle(tip[0], tip[1], 0.1, { fill: G.night(S) > 0.5 ? '#fffbe0' : '#2c3040', stroke: INK, lw: 'hair' }); if (G.night(S) > 0.5) g.poly([tip[0], tip[1], tip[0] - 1.2, tip[1] - 0.35, tip[0] - 1.2, tip[1] + 0.35], { fill: '#fffbe0', alpha: 0.18 });
    [[-16.3, -9.5], [-20.5, -4.0]].forEach(function (q) { g.rect(q[0] - 0.12, q[1] - 0.2, 0.24, 0.4, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); });
  });
  /* ====================== Kibo: airlock slide table, JEMRMS, cubesats (150 s cycle) ====================== */
  G.kiboCycle = function (S) { return S.t % 150; };
  S.mid({ z: 12, name: 'JEMRMS', bbox: [141, -12, 152, 7.5] }, function (g) {
    var c = G.kiboCycle(S), out = XS.seq(c, [[0, 0], [30, 0], [40, 1.6, 'inOut'], [108, 1.6], [118, 0, 'inOut'], [150, 0]]);
    var hatch = XS.seq(c, [[0, 0], [28, 0], [32, 1], [118, 1], [122, 0], [150, 0]]);
    var tip = XS.seq(c, [[0, [146.5, 5.0]], [40, [146.5, 5.0]], [54, [146.1, -0.3], 'inOut'], [58, [146.1, -0.3]], [69, [147.5, -4.2], 'inOut'], [78, [147.5, -4.2]], [94, [146.1, -0.3], 'inOut'], [98, [146.1, -0.3]], [112, [146.5, 5.0], 'inOut'], [150, [146.5, 5.0]]]);
    var held = c > 56 && c < 96, dx = held ? tip[0] : 144.3 + out + 0.3 - 1.3 + 1.0, dy = held ? tip[1] - 0.35 : -0.55;
    // slide table and outer hatch
    g.rect(143.0 + out, -0.86, 1.4, 0.06, { fill: P.foil, stroke: INK, lw: 'hair' }); g.push().translate(144.3, -1.05).rotate(-hatch * 1.7); g.rect(-0.04, 0, 0.08, 1.0, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.pop();
    // the deployer (0.5 m box with three doors)
    g.rect(dx - 0.25, dy - 0.25, 0.5, 0.5, { fill: '#e9e7df', stroke: INK, lw: 'fine' }); if (g.px > 20) for (var i = 0; i < 3; i++) g.rect(dx - 0.2 + i * 0.14, dy - 0.25, 0.1, 0.3, { fill: c > 70 + i * 2 && c < 96 ? '#2c3040' : '#c9cdd6', stroke: INK, lw: 'hair' });
    var b = [143.0, 2.0], e = G.elbow(b[0], b[1], tip[0], tip[1], 5.0, -1); G.armDraw(g, [b, e, tip], 0.22);
    // cubesats: sprung out aft-and-down, 2 s apart
    for (i = 0; i < 3; i++) { var tc = c - 70 - i * 2; if (tc > 0 && tc < 7) { var cx = 147.5 - 0.3 * 1.2 * tc, cy = -4.6 - 1.2 * tc, sz = 0.2 * (1 - tc / 9); g.push().translate(cx, cy).rotate(tc * 0.8 + i); g.rect(-sz / 2, -sz * 0.75, sz, sz * 1.5, { fill: '#d3a53a', stroke: INK, lw: 'hair', alpha: 1 - tc / 7 }); g.pop(); } }
    if (c > 15 && c < 17) G.puff(g, 144.35, -0.55, 0, 0.8, 0.3);
  });
  S.mid({ z: 12, name: 'cubesats A', bbox: [6, -16, 17, -4], minPx: 8 }, function (g) {
    var c = G.kiboCycle(S); for (var i = 0; i < 3; i++) { var tc = c - 70 - i * 2; if (tc > 0 && tc < 8) { g.push().translate(16.3 - 0.9 * tc, -4.5 - 1.0 * tc).rotate(tc * 0.9 + i); g.rect(-0.05, -0.15, 0.1, 0.3, { fill: '#d3a53a', stroke: INK, lw: 'hair', alpha: 1 - tc / 8 }); g.pop(); } }
  });
  /* ====================== Dragon B (forward port) ====================== */
  S.mid({ z: 20, name: 'dragon B', bbox: false }, function (g) {
    var d = G.dragonB(S); if (!d.vis || !g.vis(d.x - 1, -3, d.x + 9, 3)) return;
    g.push().translate(d.x, d.y); G.dragonDraw(g, { lid: d.lid, ring: d.ring });
    if (d.puff) { G.puff(g, 0.6, d.puff > 0 ? 0.9 : -0.9, d.puff > 0 ? 2.2 : -2.2, 0.9, 0.35); } if (d.puffF) { G.puff(g, 0.5, 0.85, PI - 0.3, 0.9, 0.35); G.puff(g, 0.5, -0.85, PI + 0.3, 0.9, 0.35); }
    g.pop();
  });
  /* ====================== Cygnus (A–A and B–B) ====================== */
  function fan(g, x, y, r) { g.circle(x, y, r, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' }); if (g.px > 6) for (var i = 0; i < 10; i++) g.line(x, y, x + r * cos(i * TAU / 10), y + r * sin(i * TAU / 10), { stroke: P.cellGrid, lw: 'hair' }); g.circle(x, y, 0.15, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); }
  S.mid({ z: 18, name: 'cygnus A', bbox: false }, function (g) {
    var c = G.cygnus(S); if (!c.mode || !g.vis(c.X - 3, c.top - 8, c.X + 3, c.top + 1)) return;
    if (c.X > -3 && c.top < -3) [-1, 1].forEach(function (k) {   // round fan arrays, seen obliquely (only while free-flying clear of the station)
      var fx = c.X + k * 3.3, fy = c.top - 5.71; g.line(c.X + k * 1.25, fy, fx - k * 1.85, fy, { stroke: P.truss, lw: 'obj' }); g.ellipse(fx, fy, 1.85, 0.55, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' });
      if (g.px > 6) for (var i = 0; i < 10; i++) { var aa = i * TAU / 10; g.line(fx, fy, fx + 1.85 * cos(aa), fy + 0.55 * sin(aa), { stroke: P.cellGrid, lw: 'hair' }); } });
    g.push().translate(c.X, c.top).rotate(-PI / 2); G.cygnusDraw(g, { solid: c.solid }); g.rect(5.6, -0.3, 0.2, 0.6, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' });
    if (c.puff) { G.puff(g, 6.0, 1.2, 0.9, 0.8, 0.35); G.puff(g, 6.0, -1.2, -0.9, 0.8, 0.35); } if (c.mode === 1 && (S.t * 2 % 1) < 0.15) g.circle(6.5, 0, 0.12, { fill: '#fff' });
    g.pop();
  });
  S.mid({ z: 18, name: 'cygnus B', bbox: false }, function (g) {
    var c = G.cygnus(S); if (!c.mode || Math.abs(c.X) > 2.9) return; var ty = G.BY + c.top; if (!g.vis(124, ty - 8, 136, ty + 1) || ty < -41) return;
    g.push(); g.clipRect(121.5, -40.9, 21, 14.5);
    fan(g, 126.6, ty - 5.71, 1.85); fan(g, 133.4, ty - 5.71, 1.85); g.line(128.8, ty - 5.71, 131.2, ty - 5.71, { stroke: P.truss, lw: 'obj' });
    g.translate(130, ty).rotate(-PI / 2); G.cygnusDraw(g, { solid: c.solid }); g.pop();
  });
  /* ====================== thrusters: reboost plumes on the aft Progress, desaturation puffs on Zvezda ====================== */
  S.fx({ z: 5, name: 'thrusters', bbox: [-41, -3, -28, 3] }, function (g) {
    if (S.actionRunning('reboost')) { var t = S.actionTime('reboost'); if (t > 5 && t < 25) [1.36, 0.9, -0.9, -1.36].forEach(function (y) { G.puff(g, -37.5, y, PI, 2.5, 0.22); G.puff(g, -37.5, y * 0.92, PI, 2.3, 0.14); }); if (t > 15 && t < 15.4) { G.puff(g, -29.8, 2.1, PI / 2, 1.0, 0.35); } }
    var c = S.t % 100; if (c > 50 && c < 50.3) { G.puff(g, -29.8, 2.1, PI / 2, 1.0, 0.3); G.puff(g, -29.8, -2.1, -PI / 2, 1.0, 0.3); }
  });
});
