/* TITANIC part — boiler rooms 6..1 (Z8–Z13): bunkers, stokeholds, cut Scotch boilers, uptakes, steam mains,
   firing cycle, trimmers' barrows, Kilroy indicators and boiler-room telegraphs, the 12 watertight drop doors. */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, Cs = XS.costume, sin = Math.sin, PL = DK.plate, BO = T.BOILER;
  var CASX = { 6: 74.4, 5: 77.6, 4: 109.4, 3: 112.6, 2: 144.4, 1: 147.4 }, COALTOP = { 6: -3.6, 5: -1.4, 4: -1.0, 3: -1.6, 2: -3.2, 1: 0.0 };

  /* stokeholds, numbered 11 (forward) .. 1 (aft). fx = boiler end, d = +1 when the boiler lies aft (to the right) of the men */
  T.STOKE = [];
  T.BR.forEach(function (r, ri) {
    if (r.single) { T.STOKE.push({ r: r, n: 1, fx: r.b0, d: 1, bx: 148.2, lit: 0, k: 10 }); return; }
    T.STOKE.push({ r: r, n: 11 - ri * 2, fx: r.b0, d: 1, bx: r.side ? 61.5 : r.x0 + 2.75, lit: 1, k: ri * 2 });
    T.STOKE.push({ r: r, n: 10 - ri * 2, fx: r.b1, d: -1, bx: r.x1 - 2.75, lit: 1, k: ri * 2 + 1 });
  });
  /* firing clock of a stokehold: seconds into its 24 s cycle; door open during 0..10 */
  T.fireCyc = function (sk, t) { return XS.loop(t + sk.k * 8.9, 24) * 24; };
  T.doorOpen = function (sk, t) {
    if (!sk.lit || !T.fireOn(S)) return false; var a = T.aT('slow'); if (a >= 5 && a < 36) return false; if (a >= 36 && a < 41) return true;
    var w = T.aT('watch'); if (w >= 72) return w - 72 > sk.k * 0.3; return T.fireCyc(sk, t) < 10;
  };

  function coalHeap(g, x0, x1, yb, h, flip) {
    g.path(function (c) { if (flip) { c.moveTo(x1, yb); c.lineTo(x1, yb + h); c.quadraticCurveTo((x0 + x1) / 2, yb + h * 0.8, x0, yb); } else { c.moveTo(x0, yb); c.lineTo(x0, yb + h); c.quadraticCurveTo((x0 + x1) / 2, yb + h * 0.8, x1, yb); } c.closePath(); }, { fill: C.coal, stroke: INK, lw: 'fine' });
    if (g.px > 12) { var pts = [], r = XS.rand(Math.round(x0 * 10)); for (var i = 0; i < 14; i++) { var u = r(), v = r() * (1 - u) * 0.8; pts.push(flip ? x1 - u * (x1 - x0) : x0 + u * (x1 - x0), yb + 0.08 + v * h); } g.dots(pts, 0.035, { fill: C.coalHi }); }
  }
  function bunker(g, xa, xb, level, doorSide, empty) {      // cross bunker cut by the plane: coal as poché
    g.rect(xa, DK.tank, xb - xa, 9.3, { fill: empty ? '#5a4038' : '#30262a' });
    if (!empty) { var hi = level, lo = Math.max(PL + 0.9, level - 2.6);
      g.path(function (c) { c.moveTo(xa, DK.tank); c.lineTo(xb, DK.tank); if (doorSide > 0) { c.lineTo(xb, lo); c.quadraticCurveTo((xa + xb) / 2, hi - 0.3, xa, hi); } else { c.lineTo(xb, hi); c.quadraticCurveTo((xa + xb) / 2, hi - 0.3, xa, lo); } c.closePath(); }, { cut: 'coal', lw: 'obj' }); }
    else {                 /* the bunker that burned from Belfast until Saturday: emptied, the bulkhead plating scorched and dished */
      g.rect(xa, DK.tank, xb - xa, 9.3, { fill: '#6e5a4e' }); g.shade(xa, DK.tank, xb - xa, 9.3, 0.1);
      g.path(function (c) { c.moveTo(xa, DK.tank); c.lineTo(xb, DK.tank); c.lineTo(xb, DK.tank + 0.35); c.quadraticCurveTo((xa + xb) / 2, DK.tank + 0.5, xa, DK.tank + 1.3); c.closePath(); }, { cut: 'coal', lw: 'fine' });     /* last of the coal, raked into a slope */
      g.path(function (c) { c.moveTo(xa + 0.02, -7.6); c.quadraticCurveTo(xa + 0.9, -5.0, xa + 0.02, -1.6); c.lineTo(xa + 0.02, -7.6); }, { fill: '#2a1a18' });      /* scorched panel, bowed by the heat */
      g.path(function (c) { c.moveTo(xa + 0.02, -7.0); c.quadraticCurveTo(xa + 0.55, -5.0, xa + 0.02, -2.4); c.lineTo(xa + 0.02, -7.0); }, { fill: '#3a2a3a' });
      if (g.px > 8) { g.path(function (c) { c.moveTo(xa + 0.05, -7.6); c.quadraticCurveTo(xa + 0.95, -5.0, xa + 0.05, -1.6); }, { stroke: '#c96a2a', lw: 'fine', dash: [3, 2] }); g.text('scorched plating', xa + 0.75, -5.0, { size: 0.16, fill: '#f0c090', rot: Math.PI / 2, align: 'center', minPx: 6 });
        K.rope(g, [[xb - 1.9, DK.tank + 0.55], [xb - 0.9, DK.tank + 0.45], [xb - 1.8, DK.tank + 0.62], [xb - 0.8, DK.tank + 0.52], [xb - 1.7, DK.tank + 0.7], [xb - 0.4, DK.tank + 0.4], [xb - 0.1, -3.0]], { dia: 0.1, color: '#c8b88a' });  /* fire hose flaked on the slope, led up to the hydrant */
        g.rect(xb - 0.25, -3.1, 0.18, 0.3, { fill: '#c2332b', stroke: INK, lw: 'hair' }); g.text('No. 10 bunker: empty', (xa + xb) / 2, -0.6, { size: 0.18, fill: '#f0e0c0', align: 'center', minPx: 6 }); } }
    var wx = doorSide > 0 ? xb : xa;                         // bunker wall with two doors at plate level
    g.rect(wx - 0.05, PL + 1.0, 0.1, 8.3, { fill: C.steel }); g.rect(wx - 0.05, DK.tank, 0.1, 0.6, { fill: C.steel });
    if (!empty && g.px > 6) coalHeap(g, doorSide > 0 ? wx : wx - 0.9, doorSide > 0 ? wx + 0.9 : wx, PL, 0.55, doorSide < 0);
  }
  function boilerVar(g, r) {          /* small per-room differences so the six rooms do not look stamped from one plate */
    if (g.px < 10) return; var xe = r.b0;
    if (r.n === 4) { [0, 0.22, 0.44].forEach(function (dx) { g.rect(xe + 0.1 + dx, -3.5, 0.14, 0.22, { fill: '#8a8f98', stroke: XS.INK, lw: 'hair' }); g.line(xe + 0.1 + dx, -3.28, xe + 0.24 + dx, -3.28, { stroke: XS.INK, lw: 'hair' }); }); }    /* firemen's tea cans warming on the smokebox */
    if (r.n === 3) { g.line(r.b1 + 0.1, -7.35, r.b1 - 1.8, -7.5, { stroke: '#6a6e78', lw: 'obj' }); g.line(r.b1 + 0.1, -7.35, r.b1 + 0.9, -7.0, { stroke: '#6a6e78', lw: 'obj' }); }   /* a slice bar left in a furnace */
    if (r.n === 2) g.text('No. 2 · 215 lb', r.b0 + (r.b1 - r.b0) / 2, -3.95, { size: 0.18, fill: '#2a3550', align: 'center', minPx: 6 });
    if (r.n === 5) { g.rect(r.b0 + 2.4, -3.45, 0.9, 0.5, { fill: '#5a4a3a', stroke: XS.INK, lw: 'hair' }); g.text('LAGGING', r.b0 + 2.85, -3.2, { size: 0.1, fill: '#e8dcc0', align: 'center', minPx: 8 }); }
  }
  function uptake(g, xe, d, cx) {                          // smokebox over the furnace fronts, narrowing into the uptake
    var top = Y('F', cx) - 0.2;
    K.duct(g, [[xe + d * 0.25, -3.6], [xe + d * 0.25, -2.7], [cx, -0.6], [cx, top]], 1.25, { color: '#4a3a38' });
    g.poly([xe - d * 0.6, -5.25, xe + d * 0.15, -5.25, xe + d * 0.9, -3.5, xe - d * 0.45, -3.5], { fill: '#3a2e30', stroke: INK, lw: 'obj' });
    if (g.px > 12) { g.rect(Math.min(xe - d * 0.62, xe - d * 0.52), -5.0, 0.1, 1.2, { fill: '#5a4a44', stroke: INK, lw: 'hair' }); g.circle(xe - d * 0.3, -4.2, 0.05, C.brass); }
  }
  function boilerCut(g, r) {
    var b0 = r.b0, b1 = r.b1, L = b1 - b0, lit = r.lit, ends = r.single ? [[b0, 1]] : [[b0, 1], [b1, -1]], cc0 = r.single ? b1 - 1.0 : b0 + L / 2 - 0.55, cc1 = r.single ? b1 - 0.25 : b0 + L / 2 + 0.55;
    // boilers beyond (oblique cue) and cradles
    g.rrect(b0 + 0.7, BO.bot + 0.5, L, 4.8, 0.5, { fill: '#5d5350', stroke: INK, lw: 'fine' }); g.rrect(b0 + 0.35, BO.bot + 0.25, L, 4.8, 0.5, { fill: '#6d625c', stroke: INK, lw: 'fine' });
    g.rect(b0 + 0.6, DK.tank, 0.7, 0.72, { fill: '#3a3438', stroke: INK, lw: 'fine' }); g.rect(b1 - 1.3, DK.tank, 0.7, 0.72, { fill: '#3a3438', stroke: INK, lw: 'fine' });
    // cut shell: lagging + plate as poché ring, water and steam space inside
    g.rrect(b0, BO.bot, L, 4.8, 0.45, { fill: '#e9e6dc', stroke: INK, lw: 'cut' }); g.rrect(b0 + 0.09, BO.bot + 0.09, L - 0.18, 4.62, 0.4, { cut: 'steel', lw: 'fine' });
    var wl = 3.25 - (r.n % 3) * 0.14 + (r.n === 4 ? 0.1 : 0);     /* each boiler's water level a little different */
    g.rrect(b0 + 0.2, BO.bot + 0.2, L - 0.4, 4.4, 0.32, { fill: lit ? '#dfe9ec' : '#cfd2d2' }); g.rect(b0 + 0.2, BO.bot + 0.5, L - 0.4, wl, { fill: lit ? '#6fa3c0' : '#8aa0aa' }); g.rrect(b0 + 0.2, BO.bot + 0.2, L - 0.4, 1.0, 0.3, { fill: lit ? '#6fa3c0' : '#8aa0aa' });
    if (g.px > 10) { g.line(b0 + 0.3, -4.3, b1 - 0.3, -4.3, { stroke: '#e8f4f8', lw: 'fine' }); [-4.0, -3.78].forEach(function (y) { g.line(b0 + 0.25, y, b1 - 0.25, y, { stroke: '#8a8f98', lw: 'hair' }); }); }
    // combustion chamber, furnaces (lower-centre one cut, an upper one beyond), return tubes
    g.rect(cc0, -7.95, cc1 - cc0, 3.0, { fill: lit ? '#7a3a22' : '#3a3436', stroke: INK, lw: 'obj' });
    ends.forEach(function (e) {
      var xe = e[0], d = e[1], xin = d > 0 ? cc0 : cc1, fx0 = Math.min(xe + d * 0.1, xin), fw = Math.abs(xin - xe) - 0.1;
      g.rect(fx0, -6.55, fw, 1.0, { fill: lit ? '#8a4a2a' : '#4a4446', stroke: INK, lw: 'hair' });                 // upper furnace beyond
      g.rect(fx0, -7.95, fw, 1.2, { fill: lit ? '#3a1a14' : '#2a2628', stroke: INK, lw: 'obj' });                  // cut furnace: corrugated tube
      if (g.px > 14) { var c = g.ctx, x; c.beginPath(); for (x = fx0 + 0.1; x < fx0 + fw; x += 0.2) { c.moveTo(x, -6.75); c.lineTo(x + 0.1, -6.82); c.moveTo(x, -7.95); c.lineTo(x + 0.1, -7.88); } g.paint({ stroke: '#8a8f98', lw: 'fine' }); }
      g.poly([xe + d * 0.15, -7.52, xin - d * 0.5, -7.62, xin - d * 0.5, -7.67, xe + d * 0.15, -7.57], { fill: '#1c1a1e' });   // grate bars
      g.rect(Math.min(xin - d * 0.5, xin - d * 0.32), -7.95, 0.18, 0.5, { fill: '#9a6a52', stroke: INK, lw: 'hair' });    // brick bridge
      if (lit && g.px <= 5) g.rect(fx0, -7.55, fw, 0.45, { fill: C.fire });
      /* return fire-tube bank above the furnaces: tube plates at both ends, tubes in rows */
      var tx0 = Math.min(xe + d * 0.2, xin), tx1 = Math.max(xe + d * 0.2, xin); g.rect(tx0, -5.42, tx1 - tx0, 1.05, { fill: lit ? '#5a8aa8' : '#7a8e98' });
      if (g.px > 7) { var cc = g.ctx; cc.beginPath(); for (var k = 0; k < 7; k++) { cc.moveTo(tx0, -5.35 + k * 0.15); cc.lineTo(tx1, -5.35 + k * 0.15); } g.paint({ stroke: lit ? '#e0b080' : '#9a9496', lw: 'fine' }); }
      if (g.px > 22) { var dots = []; for (var k2 = 0; k2 < 7; k2++) for (var j2 = 0; j2 < 2; j2++) dots.push(xe + d * (0.12 + j2 * 0.08), -5.35 + k2 * 0.15); g.dots(dots, 0.035, { fill: '#2a2428' }); }
      g.rect(xe + d * 0.15 - 0.04, -5.45, 0.08, 1.12, { fill: '#5a5e66' }); g.rect(xin - 0.04, -5.45, 0.08, 1.12, { fill: '#5a5e66' });
      if (g.px > 18) { g.rect(xe - d * 0.16 - 0.03, -4.9, 0.06, 0.9, { fill: '#dfeff2', stroke: C.brass, lw: 'fine' }); g.rect(xe - d * 0.16 - 0.03, -4.9, 0.06, 0.6, { fill: '#6fa3c0' }); }
    });
    if (g.px > 8) { g.rect(b0 + L / 2 - 0.15, BO.top, 0.3, 0.5, { fill: '#8a8f98', stroke: INK, lw: 'fine' }); K.valve(g, b0 + L / 2, BO.top + 0.7, 0.3, {}); g.line(b0 + L / 2, BO.top + 0.5, b0 + L / 2, -1.5, { stroke: '#e9e6dc', lw: 2 });
      for (var s = 0; s < 4; s++) g.line(b0 + 0.3 + s * 0.2, -3.9, b0 + 0.3 + s * 0.2 + 1.4, -3.55, { stroke: '#8a8f98', lw: 'hair' }); }
  }
  function boilerSide(g, r) {                                 // BR 6: the plane passes between the two middle boilers
    var b0 = r.b0, L = r.b1 - r.b0;
    g.rect(b0 + 0.6, DK.tank, 0.7, 0.72, { fill: '#3a3438', stroke: INK, lw: 'fine' }); g.rect(r.b1 - 1.3, DK.tank, 0.7, 0.72, { fill: '#3a3438', stroke: INK, lw: 'fine' });
    g.rrect(b0, BO.bot, L, 4.8, 0.45, { fill: '#e2ded2', stroke: INK, lw: 'obj' }); g.shade(b0, BO.bot, L, 1.5, 0.18); g.light(b0, BO.top - 0.9, L, 0.5, 0.25);
    [0.9, 2.3, 3.8, 5.2].forEach(function (dx) { g.rect(b0 + dx, BO.bot, 0.08, 4.8, { fill: C.brass }); });
    g.rect(b0 - 0.12, BO.bot + 0.2, 0.2, 4.4, { fill: '#3a2e30', stroke: INK, lw: 'fine' }); g.rect(r.b1 - 0.08, BO.bot + 0.2, 0.2, 4.4, { fill: '#3a2e30', stroke: INK, lw: 'fine' });
    if (g.px > 10) g.text('walkway between the two middle boilers', b0 + L / 2, -8.1, { size: 0.2, fill: '#cfc8b8', align: 'center', minPx: 6 });
  }

  /* ---------------- static rooms ---------------- */
  T.BR.forEach(function (r) {
    var x0 = r.x0, x1 = r.x1, n = r.n, top = Y('F', (x0 + x1) / 2) - 0.2;
    S.back({ z: -60, name: 'BR' + n, bbox: [x0 - 0.2, -9, x1 + 0.2, top + 0.4] }, function (g) {
      g.rect(x0, DK.tank, x1 - x0, top - DK.tank, { fill: r.lit ? C.umber : '#6f6a66' }); g.shade(x0, top - 0.6, x1 - x0, 0.6, 0.2);
      if (g.px > 6) { var c = g.ctx, x; c.beginPath(); for (x = x0 + 1; x < x1; x += 1.83) { c.moveTo(x, -3.2); c.lineTo(x, top); } g.paint({ stroke: 'rgba(30,24,30,0.3)', lw: 'fine' });      // far side: bunker boundary with chute doors
        for (x = x0 + 3.5; x < x1 - 3; x += 3.6) g.rect(x, -1.6, 0.7, 0.9, { fill: '#4a3c38', stroke: INK, lw: 'hair' }); }
      // bunkers
      if (r.single) bunker(g, 145.8, 148.2, COALTOP[1], 1);
      else { if (r.side) { g.rect(x0, DK.tank, 2.67, 2.9, { fill: '#8f8a82' }); bunker(g, x0 + 0.08, 61.5, -3.0, 1, false); g.rect(x0 + 0.08, DK.tank, 2.6, 2.75, { fill: '#b8b2a6' }); g.rect(x0, -6.2, 2.75, 0.12, { fill: C.steel }); }
        else bunker(g, x0 + 0.08, x0 + 2.75, COALTOP[n], 1, n === 5);
        bunker(g, x1 - 2.75, x1 - 0.08, COALTOP[n] - 0.4, -1); }
      // floor plates and bilge
      var fa = r.single ? 148.2 : r.side ? x0 + 0.08 : x0 + 2.75, fb = r.single ? x1 : x1 - 2.75;
      g.rect(fa, DK.tank, fb - fa, 0.6, { fill: '#2a2428' }); g.rect(fa, PL - 0.07, fb - fa, 0.07, { fill: '#5a5a66', stroke: INK, lw: 'hair' });
      if (r.side) boilerSide(g, r); else { boilerCut(g, r); boilerVar(g, r); }
      if (!r.single) { uptake(g, r.b0, 1, CASX[n] + (n % 2 ? 0.7 : -0.7)); uptake(g, r.b1, -1, CASX[n] + (n % 2 ? -0.7 : 0.7)); } else uptake(g, r.b0, 1, CASX[1]);
      // catwalk and ladders
      g.rect(fa + 0.2, -2.95, fb - fa - 0.4, 0.07, { fill: '#5a5a66', stroke: INK, lw: 'hair' });
      if (g.px > 7) { K.railing(g, fa + 0.2, -2.88, fb - 0.2, -2.88, { h: 0.95, posts: 1.8, rails: 2, color: '#8a8f98' }); K.ladder(g, fa + 0.45, PL, -2.88, { color: 'iron' }); K.ladder(g, CASX[n] + (n % 2 ? -1.2 : 1.2), -2.88, Y('E', CASX[n]), { color: 'iron' }); }
      // tools, ash pit hints, lamps
      if (g.px > 12) { T.STOKE.forEach(function (sk) { if (sk.r !== r) return; var wx = sk.bx + sk.d * 0.18;
          g.line(wx, PL, wx + sk.d * 0.25, PL + 2.9, { stroke: '#8a8f98', lw: 'fine' }); g.line(wx + sk.d * 0.1, PL, wx + sk.d * 0.3, PL + 2.4, { stroke: '#8a8f98', lw: 'fine' });   // slice bar and rake leaning on the bunker wall
          K.bucket(g, sk.fx - sk.d * 2.2, PL, { color: 'iron' }); g.text('' + sk.n, sk.fx - sk.d * 0.3, -6.3, { size: 0.3, fill: '#efe6c8', align: 'center', minPx: 5 });
          if (g.px > 40) { g.rect(sk.fx - sk.d * 0.5 - 0.1, -5.28, 0.2, 0.2, { fill: '#c9cdd2', stroke: INK, lw: 'hair' }); g.rect(wx + sk.d * 0.02 - 0.08, PL + 1.5, 0.16, 0.11, { fill: '#e8dcc0', stroke: INK, lw: 'hair' }); } }); }
      T.lampRow(g, fa + 0.5, fb - 0.5, -3.3, 4.2);
    });
  });
  /* vestibule from the firemen's tunnel into BR 6 (second watertight door at x 61.5) */
  S.front({ z: 12, name: 'BR6 vestibule', bbox: [58.5, -9, 62, -6] }, function (g) { g.rect(61.42, PL + 1.72, 0.16, 0.5, { fill: C.steel }); g.rect(61.42, DK.tank, 0.16, 0.6, { fill: C.steel }); });
  /* steam mains (aft-going), feed main (forward-going) through every boiler room */
  S.back({ z: -20, name: 'steam mains', bbox: [62, -2.8, 158, -0.6] }, function (g) {
    K.pipe(g, [[62.5, -0.35], [157.4, -0.35]], 0.5, { color: '#d9d2c0', flanges: true, every: 5.8 }); K.pipe(g, [[78.5, -0.98], [157.4, -0.98]], 0.5, { color: '#d9d2c0', flanges: true, every: 5.8 });
    if (g.px > 9) { var c0 = g.ctx, xx; c0.beginPath(); for (xx = Math.max(62.5, Math.floor(g.visX0(62.5) / 1.45) * 1.45); xx < Math.min(157.4, g.visX1(157.4)); xx += 1.45) { c0.rect(xx, -0.6, 0.07, 0.5); if (xx > 78.5) c0.rect(xx + 0.7, -1.23, 0.07, 0.5); } g.paint({ fill: '#c8a24a' }); }   /* brass lagging bands */
    K.pipe(g, [[61.8, -3.15], [157.2, -3.15]], 0.2, { color: 'copper', flanges: true, every: 6 });
    if (g.px > 8) T.BH.forEach(function (b) { if (b[1] > 60 && b[1] < 157) { K.valve(g, b[1] - 0.7, 0.0, 0.26, {}); K.valve(g, b[1] + 0.7, 0.0, 0.26, {}); } });
  });
  S.mid({ z: 2, name: 'steam flow', minPx: 40, bbox: [62, -2.7, 158, -0.6] }, function (g) {
    var k = S.state.N / 75; K.pipeFlow(g, [[g.visX0(62.5), -0.35], [g.visX1(157.4), -0.35]], { speed: 3 * k, color: '#c9bfa8', size: 0.035 });
    K.pipeFlow(g, [[g.visX1(157.2), -3.15], [g.visX0(61.8), -3.15]], { speed: 1.5 * k, color: '#e9a878', size: 0.03 });
  });

  /* ---------------- fires, doors, flying coal, glow (dynamic, one item per room) ---------------- */
  T.BR.forEach(function (r) {
    if (!r.lit) return;
    S.mid({ z: 3, name: 'fires BR' + r.n, minPx: 5, bbox: [r.x0, -8.6, r.x1, -5] }, function (g, t) {
      for (var i = 0; i < T.STOKE.length; i++) {
        var sk = T.STOKE[i]; if (sk.r !== r) continue;
        var open = T.doorOpen(sk, t), on = T.fireOn(S), d = sk.d, fx = sk.fx, cyc = T.fireCyc(sk, t), slow = T.stokeOrder() === 'SLOW';
        if (!r.side) K.fire(g, d > 0 ? fx + 0.15 : fx - 2.15, -7.56, 2.0, 0.62, { intensity: on ? (slow ? 0.5 : open ? 1 : 0.8) : 0.25, seed: sk.k, glow: false });
        if (open) { g.poly([fx, -6.9, fx - d * 3.3, PL, fx - d * 0.15, PL, fx, -7.9], { fill: C.fire, alpha: 0.22 + 0.05 * sin(t * 9 + i) }); g.rect(fx - d * 0.02 - 0.06, -7.9, 0.12, 1.1, { fill: C.fireHi });
          g.rect(fx - d * 0.5 - (d > 0 ? 0 : -0.44) - 0.44 * (d > 0 ? 1 : 1) + (d > 0 ? 0 : 0), -6.72, 0.44, 0.07, { fill: '#2a2428', stroke: INK, lw: 'hair' });
          if (cyc > 1 && cyc < 9 && g.px > 10) { var u = (cyc - 1) % 2 / 2; if (u > 0.55) { var v = (u - 0.55) / 0.45, c = g.ctx; for (var q = 0; q < 4; q++) { var vv = XS.clamp(v - q * 0.07, 0, 1); g.circle(fx - d * (1.25 - 1.3 * vv), -7.25 + 0.45 * sin(vv * 3.14) + q * 0.03, 0.05, C.coal); } } } }
        else g.rect(fx - d * 0.05 - 0.05, -7.93, 0.1, 1.16, { fill: '#2a2428', stroke: INK, lw: 'fine' });
      }
    });
  });
  S.emitter({ kind: 'wisp', x: 89.3, y: PL + 0.1, size: 0.12, life: 1.6, vel: [0, 0.9], wind: 0.2, strands: 2, color: '#d8d6d0', on: function (t) { return XS.loop(t, 46) < 0.08 && T.fireOn(S); }, minPx: 9, name: 'clinker quench', bbox: [87, -8.5, 91, -5] });
  S.emitter({ kind: 'wisp', x: 123.2, y: PL + 0.1, size: 0.12, life: 1.6, vel: [0, 0.9], wind: 0.2, strands: 2, color: '#d8d6d0', on: function (t) { return XS.loop(t, 46, 0.5) < 0.08 && T.fireOn(S); }, minPx: 9, bbox: [121, -8.5, 125, -5] });

  /* Kilroy stoking indicators + boiler-room telegraphs on each bunker wall */
  S.mid({ z: 4, name: 'kilroy+telegraphs', minPx: 14, bbox: [59, -8, 157, -5.5] }, function (g, t) {
    var ord = T.stokeOrder(), names = ['STOP', 'SLOW', 'HALF', 'FULL'], cols = ['#d23a2e', '#3a6ad2', '#3aa25a', '#f4f1e4'];
    for (var i = 0; i < T.STOKE.length; i++) { var sk = T.STOKE[i], x = sk.bx + sk.d * 0.16, k; if (!sk.lit || !g.vis(x - 1, -8, x + 1, -5)) continue;
      g.rect(x - 0.12, -6.6, 0.24, 0.8, { fill: '#2a2428', stroke: C.brass, lw: 'fine' });
      for (k = 0; k < 4; k++) g.rect(x - 0.09, -5.98 - k * 0.19, 0.18, 0.15, { fill: names[k] === ord ? cols[k] : XS.col.shade(cols[k], -0.65) });
      var cyc = T.fireCyc(sk, t), gong = cyc < 0.5; g.circle(x, -7.0 + (gong ? 0.02 * sin(t * 60) : 0), 0.2, { fill: C.brass, stroke: INK, lw: 'fine' }); g.circle(x, -7.0, 0.14, '#f4f1e4');
      var a = 1.57 - (ord === 'FULL' ? Math.floor((t + sk.k * 8.9) / 24) % 3 : 0) * 2.09; g.line(x, -7.0, x + 0.12 * Math.cos(a), -7.0 + 0.12 * Math.sin(a), { stroke: INK, lw: 'fine' });
      if (gong && g.px > 30) { g.arc(x, -7.0, 0.3, 0.3, 1.2, { stroke: C.brass, lw: 'fine' }); g.arc(x, -7.0, 0.3, 1.9, 2.8, { stroke: C.brass, lw: 'fine' }); } }
  });

  /* ---------------- watertight drop doors, drawn face-on (illustrative: in reality they sit in the plane of the bulkhead) ----------------
     Each door is a 1.2 x 1.7 m steel slab in a guide frame above its doorway; the drop is checked by an oil cataract and takes ~27 s. */
  S.mid({ z: 60, name: 'watertight doors', minPx: 4, bbox: [57, -8.8, 233, -3.6] }, function (g, t) {
    var f = T.wtFrac(), a = T.aT('doors'), ring = a >= 0 && a < 38, wind = a >= 46 && a < 58, c = g.ctx;
    for (var i = 0; i < T.WTD.length; i++) {
      var x = T.WTD[i], lag = XS.hash(i, 3) * 0.015, ff = XS.clamp(f - (f < 1 && a < 40 ? lag : 0), 0, 1), fl = x > 156.6 && x < 177.9 ? -8.03 : PL,
        DW = 1.2, DH = 1.7, y = XS.lerp(fl + DH + 0.04, fl, ff), x0 = x - DW / 2;
      if (!g.vis(x - 1.4, -8.8, x + 1.6, -3.6)) continue;
      // doorway (ghosted opening through the bulkhead): warm light from the next stokehold
      g.rect(x0 - 0.05, fl, DW + 0.1, DH + 0.05, { fill: '#e3b36a', stroke: INK, lw: 'fine' });
      g.rect(x0 + 0.08, fl, DW - 0.16, DH - 0.12, { fill: '#c98a45' });
      // guide frame: two vertical channels and a head beam above the raised door
      g.rect(x0 - 0.16, fl, 0.12, DH * 2 + 0.25, { fill: '#5d636c', stroke: INK, lw: 'fine' });
      g.rect(x0 + DW + 0.04, fl, 0.12, DH * 2 + 0.25, { fill: '#5d636c', stroke: INK, lw: 'fine' });
      g.rect(x0 - 0.2, fl + DH * 2 + 0.2, DW + 0.4, 0.14, { fill: '#4b5058', stroke: INK, lw: 'fine' });
      // the door slab
      g.rect(x0, y, DW, DH, { fill: '#3f444c', stroke: INK, lw: 'obj' });
      g.rect(x0 + DW - 0.07, y + 0.04, 0.05, DH - 0.08, { fill: '#9aa2ac' });                // lit edge
      g.rect(x0, y + DH - 0.08, DW, 0.06, { fill: '#6c737c' });
      if (g.px > 14) { c.beginPath(); var k, r = 0.025;
        for (k = 0; k <= 8; k++) { var yy = y + 0.1 + k * (DH - 0.2) / 8; c.moveTo(x0 + 0.08 + r, yy); c.arc(x0 + 0.08, yy, r, 0, 6.3); c.moveTo(x0 + DW - 0.12 + r, yy); c.arc(x0 + DW - 0.12, yy, r, 0, 6.3); }
        for (k = 1; k < 7; k++) { var xx = x0 + 0.08 + k * (DW - 0.2) / 7; c.moveTo(xx + r, y + 0.1); c.arc(xx, y + 0.1, r, 0, 6.3); c.moveTo(xx + r, y + DH - 0.14); c.arc(xx, y + DH - 0.14, r, 0, 6.3); }
        g.paint({ fill: '#8a9099' });
        g.line(x0 + 0.1, y + DH * 0.5, x0 + DW - 0.14, y + DH * 0.5, { stroke: '#2a2e34', lw: 'fine' }); }
      // gear, cataract (piston moves while the door drops) and alarm bell, on the bulkhead beside the frame
      var gx = i === 7 ? x0 - 0.42 : x0 + DW + 0.42;
      if (g.px > 10) {
        K.gear(g, gx, fl + DH * 2 + 0.05, 0.16, 8, -(y - fl) / 0.16, { color: 'brass' });
        g.line(gx, fl + DH * 2 + 0.05, gx + 0.24 * Math.cos(wind ? t * 12 : y * 6), fl + DH * 2 + 0.05 + 0.24 * sin(wind ? t * 12 : y * 6), { stroke: INK, lw: 'fine' });
        g.rect(gx - 0.08, fl + 0.3, 0.16, 1.4, { fill: C.brass, stroke: INK, lw: 'fine' });                                  // cataract cylinder
        var py = fl + 0.4 + (y - fl) / (DH + 0.04) * 1.1; g.line(gx, py, gx, py + 0.9, { stroke: '#d8dce0', lw: 'obj' });   // piston rod
        g.rect(gx - 0.11, py + 0.88, 0.22, 0.06, { fill: '#8a9099', stroke: INK, lw: 'hair' });
        var by = fl + DH * 2 - 0.4, shake = ring ? 0.02 * sin(t * 70) : 0;
        g.circle(gx + shake, by, 0.13, { fill: '#d23a2e', stroke: INK, lw: 'fine' });                                          // alarm bell
        if (ring) { var rr = 0.2 + 0.18 * XS.loop(t, 0.35); g.alpha(1 - XS.loop(t, 0.35));
          g.circle(gx, by, rr, { stroke: '#ffd34a', lw: 'obj' }); g.alpha(1);
          if (XS.loop(t, 0.7) < 0.5) g.circle(gx, by, 0.3, { fill: '#ffe680' }), g.circle(gx + shake, by, 0.13, { fill: '#ff4a3a', stroke: INK, lw: 'fine' }); } }
      // THUD: a short dust puff and a word at the sill as the door seats
      var land = a - 38 - lag * 27.5;
      if (land >= 0 && land < 1.2 && g.px > 8) { var q = land / 1.2; g.alpha(1 - q);
        g.ellipse(x0 - 0.1 - q * 0.5, fl + 0.12, 0.25 + q * 0.4, 0.12 + q * 0.12, { fill: '#8a7d6c', stroke: INK, lw: 'hair' });
        g.ellipse(x0 + DW + 0.1 + q * 0.5, fl + 0.12, 0.25 + q * 0.4, 0.12 + q * 0.12, { fill: '#8a7d6c', stroke: INK, lw: 'hair' });
        if (g.px > 20) g.text('THUD', x0 - 0.3, fl + DH * 0.6 + q * 0.25, { size: 0.32, weight: 800, fill: '#fff2c8', halo: '#2a2428', align: 'right', font: 'display' });
        g.alpha(1); }
    }
  });

  /* ---------------- people of the stokeholds ---------------- */
  var fm = function (seed, o) { return Cs.stoker(seed, o); }, trim = function (seed) { return Cs.stoker(seed, { hat: 'flatcap', top: '#3a3a40', skin: '#8a6a58' }); };
  T.STOKE.forEach(function (sk, i) {
    var d = sk.d, fx = sk.fx, n = sk.n, bx = sk.bx;
    if (!sk.lit) return;
    // fireman 1: works the cut furnace to the gong
    S.person({ role: 'Fireman, stokehold No. ' + n, costume: fm(100 + i), at: [fx - d * 1.25, PL], facing: d,
      pose: function (t) { var w = T.aT('watch'); if (w > 40 && w < 72) return { pose: w > 62 ? 'talk' : 'lean', prop: 'shovel', note: 'Handing over to his relief at eight bells' };
        if (T.stokeOrder() === 'SLOW') return { pose: 'lean', prop: 'shovel', note: 'Standing easy: the telegraph shows SLOW' };
        var c = T.fireCyc(sk, t); if (c < 1) return { pose: 'reach', prop: undefined, note: 'The gong: swinging the furnace door open' };
        if (c < 9) return { pose: 'shovel', prop: undefined, note: 'Four shovelfuls, spread thin and even over the fire' };
        if (c < 10) return { pose: 'reach', prop: undefined, note: 'Clanging the door shut' };
        if (c < 17) return { pose: 'lean', prop: 'shovel', note: 'Waiting for the next ring of the Kilroy indicator' };
        return { pose: 'drink', prop: 'mug', note: 'Oatmeal water. It is about 50 degrees C down here.' }; } });
    // fireman 2: slices and rakes the furnace beyond
    S.person({ role: 'Fireman', costume: fm(140 + i, { sleeves: 'none' }), at: [fx - d * 0.75, PL], facing: d, z: 46,
      pose: function (t) { if (T.stokeOrder() === 'SLOW' || !T.fireOn(S)) return { pose: 'stand', prop: 'rod', note: 'Standing by' };
        var c = XS.loop(t + sk.k * 8.9 + 12, 24) * 24; if (c < 7) return { pose: 'haul', prop: 'rod', note: 'Driving a 3 m slice bar under the fire to break the clinker' };
        if (c < 13) return { pose: 'sweep', prop: 'rod', note: 'Raking the fire bed level' }; return { pose: 'inspect', prop: undefined, note: 'Reading the water gauge glass' }; } });
    // trimmer with his barrow (S2: 14 s loop) between the bunker door and the heap
    var xa = bx + d * 0.55, xb = fx - d * 1.9, bar = function (t) { var c = XS.loop(t + i * 3.1, 14) * 14; return c < 4 ? 0 : c < 7 ? (c - 4) / 3 : c < 8 ? 1 : c < 11 ? 1 - (c - 8) / 3 : 0; };
    S.person({ role: 'Trimmer', costume: trim(180 + i), z: 48, at: function (t) { return [XS.lerp(xa, xb, bar(t)), PL]; },
      pose: function (t) { var c = XS.loop(t + i * 3.1, 14) * 14, u = XS.lerp(xa, xb, bar(t));
        if (T.stokeOrder() === 'SLOW') return { pose: 'lean', facing: d, u: 0, note: 'Barrow down: the engines have slowed' };
        if (c < 4) return { pose: 'shovel', facing: -d, u: 0, note: 'Raking coal out of the bunker door into the barrow' }; if (c < 7) return { pose: 'push', facing: d, u: u, note: 'About 150 kg of coal a barrow' };
        if (c < 8) return { pose: 'reach', facing: d, u: 0, note: 'Tipping it at the fireman\'s left hand' }; if (c < 11) return { pose: 'push', facing: -d, u: u, note: 'Back for the next load' }; return { pose: 'stand', facing: -d, u: 0, note: 'A breath between loads' }; } });
    S.mid({ z: 47, name: 'barrow', minPx: 7, bbox: [Math.min(xa, xb) - 1.5, PL, Math.max(xa, xb) + 1.5, PL + 1.2] }, function (g, t) {
      var c = XS.loop(t + i * 3.1, 14) * 14, x = XS.lerp(xa, xb, bar(t)), dir = (c >= 8 && c < 11) || c >= 11 || c < 4 ? -d : d, bxx = x + dir * 0.75, full = c < 7.5 && c > 1.5, tip = c >= 7 && c < 8 ? 0.7 : 0;
      g.push().translate(bxx, PL + 0.2).rotate(dir * -tip).scale(dir, 1);
      g.poly([-0.4, 0.12, 0.45, 0.12, 0.6, 0.55, -0.5, 0.5], { fill: '#4a4a56', stroke: INK, lw: 'fine' }); if (full) g.ellipse(0.05, 0.56, 0.48, 0.16, { fill: C.coal });
      g.circle(0.4, 0, 0.2, { fill: '#2a2428', stroke: INK, lw: 'fine' }); g.line(-0.4, 0.3, -0.85, 0.5, { stroke: INK, lw: 'obj' }); g.pop();
    });
    // trimmer inside the bunker and a leading hand on the catwalk
    if (!(sk.r.n === 5 && d > 0) && !(sk.r.side && d > 0)) S.person({ role: 'Trimmer in the bunker', note: 'Working by a single lamp, keeping the coal running down to the doors.', costume: trim(220 + i), at: [bx - d * 1.1, PL + 0.75], facing: d, pose: 'shovel', z: 61, band: 'fx', minPx: 6 });
    if (d > 0) S.walker({ role: i % 4 === 0 ? 'Junior engineer' : 'Leading fireman', note: 'Walks the catwalk above the boilers watching steam pressure and water levels.', costume: i % 4 === 0 ? Cs.shipOfficer(260 + i, { hat: 'cap' }) : fm(260 + i, { hat: 'flatcap' }),
      route: [[bx + 0.6, -2.88], [sk.r.x1 - 3.4, -2.88]], mode: 'pingpong', speed: 0.7, stops: [{ i: 1, dur: 6, pose: 'inspect' }, { i: 0, dur: 5, pose: 'lean' }] });
  });
  // BR 5: the emptied bunker; BR 1 cold: sweeping and chipping scale
  S.person({ role: 'Leading fireman', note: 'Looking over the bulkhead plating where the bunker fire burned until Saturday.', costume: fm(301, { hat: 'flatcap' }), at: [76.6, DK.tank + 0.55], facing: -1, pose: 'inspect', prop: 'lantern', z: 61, band: 'fx', minPx: 5 });
  S.person({ role: 'Trimmer', note: 'Boiler Room 1 is cold today: sweeping the plates.', costume: trim(302), at: [149.3, PL], facing: 1, pose: 'sweep' });
  S.person({ role: 'Trimmer', note: 'Clearing ash from the empty grates.', costume: trim(303), at: [150.4, PL], facing: 1, pose: 'shovel', z: 48 });
  S.person({ role: 'Fireman', note: 'Chipping scale off a cold furnace front.', costume: fm(304), at: [150.9, PL], facing: 1, pose: 'hammer' });
  S.floor('plates', 62.2, 156.3, PL, { label: 'the stokehold plates', wander: false });
});
