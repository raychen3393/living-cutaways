/* BAGGER part: action A5 "Night shift lighting". S.state.night (0..1) fades the sky (main.js background) and the tint here;
   S.state.lights (0..1 over 6 s) switches the lamps on in sequence from the wheel head back to the bench conveyors.
   Lit rooms are cut out of the night tint (even-odd clip) so the cutaway interiors stay bright. Light cones are flat
   translucent shapes with crisp edges (house style: no blurry glow). */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, cos = Math.cos, sin = Math.sin, max = Math.max, min = Math.min;
  var WARM = C.lamp, COOL = '#e8f1ff', SOD = C.sodium;
  function on(k) { return S.state.lights > k; }
  /* lit rooms: [kind, x0, y0, x1, y1] ; kind s = superstructure (foreshortened), w = world */
  var ROOMS = [['s', G.CAB.x0, G.CAB.y0, G.CAB.x1, G.CAB.y1], ['s', 12, 30.3, 44, 36.2], ['s', G.EH.x0, G.EH.y0, G.EH.x1, G.EH.y2], ['s', G.WH.x0, G.WH.y0, G.WH.x1, G.WH.y1],
    ['s', -15, 15, 15, 20], ['w', 143, 6.5, 146, 9.1], ['w', 166, 0.35, 176, 3.35]];
  function roomRect(c, r) {
    var a, b; if (r[0] === 's') { a = G.sw(r[1], r[2]); b = G.sw(r[3], r[4]); } else { a = [r[1], r[2]]; b = [r[3], r[4]]; }
    c.rect(min(a[0], b[0]), a[1], Math.abs(b[0] - a[0]), b[1] - a[1]);
  }
  /* night tint over everything except the lit rooms */
  S.fx({ z: 0, name: 'night tint', bbox: false }, function (g) {
    var n = S.state.night; if (n < 0.01) return; var v = g.view, c = g.ctx;
    c.beginPath(); c.rect(v.x0 - 10, v.y0 - 10, v.x1 - v.x0 + 20, v.y1 - v.y0 + 20);
    ROOMS.forEach(function (r, k) { if (k === 4 || on(0.1 + k * 0.05)) roomRect(c, r); });
    var p = G.cabPos(); if (on(0.05)) roomRect(c, ['s', p[0] - 1.7, p[1], p[0] + 1.7, p[1] + 2.6]);
    // proper night palette: MULTIPLY by a deep blue, so ink, hatching and strata keep their contrast and go blue-dark
    c.globalCompositeOperation = 'multiply'; c.fillStyle = XS.col.mix('#ffffff', '#3e4f7c', n); c.fill('evenodd');
    c.globalCompositeOperation = 'source-over';
    // warm cast over the lit rooms
    c.beginPath(); ROOMS.forEach(function (r, k) { if (on(0.1 + k * 0.05)) roomRect(c, r); }); c.fillStyle = WARM; c.globalAlpha = 0.07 * n; c.fill(); c.globalAlpha = 1;
    // stars and moon above the horizon, after the tint
    if (n > 0.3 && v.y1 > 108) { g.push(); g.clipRect(v.x0 - 10, 108, v.x1 - v.x0 + 20, 400); g.alpha(n); XS.kit.stars(g, v, { n: 150, cell: 300, color: '#e8ecff' }); g.circle(700, 200, 7, { fill: '#f1eedb' }); g.circle(703.5, 201, 6.4, { fill: '#16224a' }); g.pop(); }
  });

  function cone(g, x, y, x1, y1, x2, y2, col, a) { var c = g.ctx; c.globalCompositeOperation = 'screen'; g.poly([x, y, x1, y1, x2, y2], { fill: col, alpha: Math.min(1, a * 1.4) }); c.globalCompositeOperation = 'source-over'; }
  function dot(g, x, y, r, col) { g.circle(x, y, max(r, 1.6 / g.px), { fill: col }); }
  S.fx({ z: 10, name: 'machine lamps', bbox: false }, function (g, t) {
    var st = S.state, n = st.night, L = st.lights, i, p, px = g.px; if (L < 0.01 || n < 0.05) return;
    var wv = g.view;
    // 1 boom-head floodlights x6 (on the top chord behind the wheel) aimed at the face: one broad flat cone plus lamp heads
    if (on(0.02)) { var l0 = G.bw(47.4, 5.3), l1 = G.bw(51.4, 5.3), w = G.bw(G.WS, G.WN); cone(g, (l0[0] + l1[0]) / 2, l0[1], w[0] - 26, w[1] - 13, w[0] - 26, w[1] + 15, WARM, 0.13); cone(g, (l0[0] + l1[0]) / 2, l0[1], w[0] - 20, w[1] - 6, w[0] - 20, w[1] + 7, WARM, 0.1); for (i = 0; i < 6; i++) { p = G.bw(51.4 - i * 0.8, 5.3); dot(g, p[0], p[1], 0.13, WARM); } }   // lamp row on the boom head's top chord, clear behind the wheel
    // 2 boom walkway bulkheads every 8.8 m with short downward fans
    for (i = 0; i < 8; i++) { if (!on(0.06 + i * 0.012)) break; p = G.bw(58 - i * 8.8, 2.3); dot(g, p[0], p[1], 0.14, WARM); if (px > 2) cone(g, p[0], p[1], p[0] - 1.6, p[1] - 3.2, p[0] + 1.6, p[1] - 3.2, WARM, 0.12); }
    // 3 tower legs and both masts: string lights every 6 m of height
    if (on(0.2)) {
      [[G.F1, G.M1], [G.F2, G.M2], [[-11, 20], [-5, 46]], [[11, 20], [5, 46]]].forEach(function (m) { var a = m[0], b = m[1], h = b[1] - a[1], k, nn = Math.floor(h / 6); for (k = 1; k <= nn; k++) { var u = k / (h / 6); p = G.sw(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u); dot(g, p[0], p[1], 0.18, '#fff8e0'); } });
      p = G.sw(G.M1[0], G.M1[1]); dot(g, p[0], p[1] + 0.4, 0.4, C.red); p = G.sw(G.M2[0], G.M2[1]); dot(g, p[0], p[1] + 0.4, 0.35, C.red);
      if (px > 1.5) { p = G.sw(G.M1[0], G.M1[1]); g.circle(p[0], p[1] + 0.4, 2.2, { fill: C.red, alpha: 0.18 }); }
    }
    // 4 deck and gallery floods: cool pools on crawlers and planum
    if (on(0.3)) {
      [G.sw(-14, 22), G.sw(14, 22), G.uw(-28, 9.5), G.uw(20, 9.5)].forEach(function (q) { cone(g, q[0], q[1], q[0] - 9, 0, q[0] + 9, 0, COOL, 0.1); dot(g, q[0], q[1], 0.25, COOL); });
      g.rect(-45 - st.A, -0.05, 80, 0.2, { fill: COOL, alpha: 0.25 });
    }
    // 5 counterweight boom: house roof lamps + ballast box floods
    if (on(0.4)) { [16, 26, 40, 50, 60, 66].forEach(function (x) { p = G.sw(x, 37); dot(g, p[0], p[1], 0.16, WARM); }); p = G.sw(62, 24); cone(g, p[0], p[1], p[0] - 5, 8, p[0] + 5, 8, WARM, 0.07); }
    // 6 bridge lamps every 8 m at y 15
    for (i = 0; i < 19; i++) { if (!on(0.5 + i * 0.008)) break; var bx = (i < 10 ? -st.A : 0) + 2 + i * 8, by = i < 10 ? 15 : 16.2; if (bx < wv.x0 - 10 || bx > wv.x1 + 10) continue; dot(g, bx, by, 0.14, WARM); if (px > 2) cone(g, bx, by, bx - 2, by - 6, bx + 2, by - 6, WARM, 0.1); }
    // 7 loading-car floods on the hopper and the bench belt
    if (on(0.68)) { [[133, 13], [145, 13]].forEach(function (q) { cone(g, q[0], q[1], q[0] - 7, 0, q[0] + 7, 0, WARM, 0.12); dot(g, q[0], q[1], 0.25, WARM); }); }
    // moths circling the floodlights (close zoom)
    if (px > 10) { var mth = [[133, 13], [145, 13], G.sw(-14, 22), G.sw(14, 22), G.uw(-28, 9.5), G.uw(20, 9.5)], mc = g.ctx; mc.beginPath();
      mth.forEach(function (q, k) { if (!g.vis(q[0] - 2, q[1] - 2, q[0] + 2, q[1] + 2)) return; for (var j = 0; j < 5; j++) { var ph = t * (2.1 + j * 0.37) + j * 1.7 + k, rx = 0.5 + 0.35 * XS.hash(j, k), mx = q[0] + rx * cos(ph) + 0.15 * sin(ph * 3.1), my = q[1] - 0.3 + rx * 0.6 * sin(ph * 1.3); mc.moveTo(mx + 0.04, my); mc.arc(mx, my, 0.04, 0, 6.3); } });
      mc.fillStyle = '#f4eed8'; mc.fill(); }
    // cab screens glow
    if (on(0.05) && px > 6) { var cp = G.cabPos(), cw = G.sw(cp[0] - 1.2, cp[1] + 1.0); g.rect(cw[0], cw[1], 0.8, 0.5, { fill: '#7fe0c0', alpha: 0.5 }); }
  });
  /* 8 bench conveyor lamps receding obliquely on every bench (sodium chains), distant machines as light clusters */
  S.fx({ z: 9, name: 'bench lamp chains', bbox: false }, function (g, t) {
    var st = S.state, L = st.lights, n = st.night; if (L < 0.7 || n < 0.05) return; var f = (L - 0.7) / 0.3, c = g.ctx, r = max(0.35, 1.5 / g.px);
    c.beginPath();
    G.BENCHCONV.forEach(function (b, k) { var zmax = G.convZ(k) * f, z; for (z = 0; z <= zmax; z += 25) { var q = G.oblique(b[0] + 3.3, b[1] + 6.3, z); c.moveTo(q[0] + r, q[1]); c.arc(q[0], q[1], r, 0, 6.3); } });
    c.fillStyle = SOD; c.fill();
    if (f > 0.5) { c.beginPath(); [[550, -24], [1010, -112], [1740, -120], [1078, -240]].forEach(function (m, k) { var j; for (j = 0; j < 9; j++) { var x = m[0] + (XS.hash(j, k) - 0.5) * 60, y = m[1] + XS.hash(k, j) * 40; c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.3); } }); c.fillStyle = '#fff2c8'; c.fill(); }
  });

  /* night-only life: a fox trotting along bench 1, an owl on the counterweight boom */
  S.walker({ name: 'Fox', role: 'Red fox', critter: 'dog', critterOpts: { color: '#b8582a' }, route: [[-350, 44], [-140, 44]], mode: 'pingpong', speed: 1.6, hidden: function () { return S.state.night < 0.6; }, note: 'Out hunting mice along the quiet bench.' });
  S.mid({ z: 40, name: 'owl', bbox: [40, 30, 80, 40], minPx: 8 }, function (g, t) { if (S.state.night < 0.6) return; var p = G.sw(66.6, 36.5), x = p[0], y = p[1] + 0.02, tt = (t % 9) < 1.2 ? 0.08 : 0;
    g.ellipse(x, y + 0.2, 0.13, 0.2, { fill: '#c9b48a', stroke: C.ink, lw: 'hair' }); g.circle(x + tt, y + 0.45, 0.1, { fill: '#e8dcc0', stroke: C.ink, lw: 'hair' }); g.circle(x + tt - 0.035, y + 0.46, 0.02, { fill: C.ink }); g.circle(x + tt + 0.035, y + 0.46, 0.02, { fill: C.ink }); });

  /* Z33 the hare in the beet field: sits, nibbles, then lollops a few metres and sits again (close zoom only) */
  S.mid({ z: 44, name: 'hare', bbox: [-512, 91, -470, 94], minPx: 8 }, function (g, t) { var INK = XS.sc_bagger.C.ink;
    var u = t % 24, hop = u > 18 ? (u - 18) / 6 : 0, x = -505 + 9 * XS.pingpong(Math.floor(t / 24) * 0.37 + hop * 0.12, 1) + hop * 2.5, y = 92 + (hop > 0 ? 0.25 * Math.abs(Math.sin(hop * Math.PI * 4)) : 0);
    g.ellipse(x, y + 0.14, 0.24, 0.13, { fill: '#9a7a52', stroke: INK, lw: 'hair' }); g.circle(x + 0.22, y + 0.24, 0.08, { fill: '#9a7a52', stroke: INK, lw: 'hair' });
    g.line(x + 0.22, y + 0.3, x + 0.17, y + 0.52, { stroke: '#7d6040', lw: 'fine' }); g.line(x + 0.25, y + 0.3, x + 0.23, y + 0.53, { stroke: '#7d6040', lw: 'fine' }); g.circle(x - 0.24, y + 0.17, 0.04, { fill: '#f4f2ea' });
  });
});
