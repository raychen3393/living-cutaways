/* TOWER BRIDGE part: z-engines.js — the steam-hydraulic power station under the southern approach:
   arch 1 valve house, the accumulator tower and chimney behind it, arches 2-3 pumping engine room,
   arches 4-5 boiler house, firing floor and coal store; their machinery and their people. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, CO = XS.costume, st = S.state;
  var FL = T.FLOOR_S;
  /* backdrop of one arch room (the cut spandrels in FRONT trim it to the vault shape) */
  T.archRoom = function (g, a0, a1, crown, o) {
    g.rect(a0 - 0.1, FL, a1 - a0 + 0.2, crown - FL + 0.1, o.wall);
    if (o.dado) { g.rect(a0 - 0.1, FL, a1 - a0 + 0.2, o.dadoH || 1.5, o.dado); if (o.band) g.rect(a0 - 0.1, FL + (o.dadoH || 1.5), a1 - a0 + 0.2, 0.12, o.band); }
    g.rect(a0 - 0.1, crown - 1.6, a1 - a0 + 0.2, 1.7, { fill: '#000', alpha: o.soot || 0.12 });
    g.rect(a0 - 0.1, FL - 0.14, a1 - a0 + 0.2, 0.14, { fill: o.floor || '#8d8a84', stroke: INK, lw: 'fine' });
  };
  T.EX = [157.6, 169.4];                      // x0 of pumping engines No. 1 and No. 2
  T.BOIL = { x0: 183.5, x1: 192.64, cy: 3.55, r: 1.145 };

  /* ======================= accumulator tower and chimney (beyond, rising behind arch 1) ======================= */
  S.back({ z: -52, name: 'chimney', bbox: [142, 1, 148, 35] }, function (g) {
    K.chimney(g, 144.8, FL, 3.2, 31.4, { taper: 0.69, bands: 3, color: C.stock, cap: true });
    g.rect(143.6, 30.2, 2.4, 0.16, { fill: '#39424e' }); g.rect(143.65, 28.6, 2.3, 0.16, { fill: '#39424e' });
  });
  S.back({ z: -51, name: 'accumulator tower', bbox: [145, 1, 155, 30] }, function (g) {
    var c = g.ctx, y, i;
    // brown stock brick with grey brick bands; opened from top to bottom (secondary cut)
    K.bricks(g, 145.6, FL, 8.8, 25.4, { color: '#a88458', course: 0.3, len: 0.9, seed: 3 });
    for (y = 6; y < 27; y += 4.2) g.rect(145.6, y, 8.8, 0.4, { fill: '#8a8f93' });
    g.rect(145.6, FL, 8.8, 25.4, { stroke: INK, lw: 'obj' });
    g.rect(146.2, FL, 7.6, 24.9, { fill: '#d6c9a8', stroke: INK, lw: 'obj' }); g.rect(146.2, 22, 7.6, 4.5, { fill: '#000', alpha: 0.1 }); g.rect(152.6, FL, 1.2, 24.9, { fill: '#000', alpha: 0.08 });
    if (g.px > 5) { var rp = [[146.2, 9.6]]; for (i = 0; i <= 19; i++) rp.push([146.2 + 7.6 * i / 19, 9.6 + XS.hash(i, 7) * 0.3]); g.polyline(rp, { stroke: '#7a5f33', lw: 1.4 }); }
    // parapet, stone cap and little lantern roof
    g.rect(145.3, 27, 9.4, 0.5, { fill: C.portland, stroke: INK, lw: 'obj' }); g.poly([146.6, 27.5, 150, 29.6, 153.4, 27.5], { fill: C.slate, stroke: INK, lw: 'obj' });
    // timber guides, galleries with ladders, painted height scale
    [146.45, 149.95, 153.45].forEach(function (x) { g.rect(x - 0.1, FL, 0.2, 24.6, { fill: C.timber, stroke: INK, lw: 'hair' }); });
    [13.6, 24.6].forEach(function (yy) { g.rect(146.2, yy - 0.1, 7.6, 0.1, { fill: '#39424e', stroke: INK, lw: 'fine' }); K.railing(g, 146.2, yy, 153.8, yy, { color: 'iron', h: 0.9, posts: 1.9 }); });
    K.ladder(g, 153.3, 9.9, 13.6, { color: 'iron', w: 0.36 }); K.ladder(g, 153.3, 13.6, 24.6, { color: 'iron', w: 0.36 });
    if (g.px > 8) { c.beginPath(); for (y = 8; y <= 24.2; y += 0.61) { c.moveTo(146.25, y); c.lineTo(146.25 + (Math.round((y - 8) / 0.61) % 5 ? 0.18 : 0.36), y); } g.paint({ stroke: INK, lw: 'hair' }); }
    // fixed cylinders (cut away at the gland) standing on the valve-house floor
    [148.1, 151.9].forEach(function (x) { g.rect(x - 0.375, FL, 0.75, 11.4, { fill: '#39424e', stroke: INK, lw: 'obj' }); g.rect(x - 0.5, 12.8, 1.0, 0.3, { fill: C.brass, stroke: INK, lw: 'fine' }); });
  });
  S.mid({ z: 4, name: 'eh accumulators', bbox: [146, 7.5, 154, 27], minPx: 2 }, function (g) {
    [st.hE1, st.hE2].forEach(function (h, k) {
      var x = 148.1 + k * 3.8, hb = 8.0 + 10.7 * clamp(h, 0, 1), top = hb + 5.5, y;
      if (top > 13.1) { g.rect(x - 0.254, 13.1, 0.508, top - 13.1, { fill: C.bright, stroke: INK, lw: 'fine' }); g.rect(x - 0.17, 13.1, 0.09, top - 13.1, '#f3f5f6'); }       // 20 in ram, one highlight
      g.rect(x - 1.6, hb, 3.2, 5.5, { fill: '#6b4a3a', stroke: INK, lw: 'obj' }); g.rect(x + 0.7, hb, 0.9, 5.5, { fill: '#000', alpha: 0.16 }); g.rect(x - 1.5, hb, 0.35, 5.5, { fill: '#fff', alpha: 0.08 });
      if (g.px > 5) for (y = hb + 0.5; y < top; y += 0.75) g.line(x - 1.6, y, x + 1.6, y, { stroke: '#3d2720', lw: 'fine' });
      if (g.px > 18) { var rv = []; for (y = hb + 0.5; y < top; y += 0.75) for (var i = 0; i < 12; i++) rv.push(x - 1.5 + i * 0.27, y + 0.08); g.dots(rv, 0.025, '#a08a7c'); }
      g.rect(x - 1.75, top, 3.5, 0.3, { fill: '#39424e', stroke: INK, lw: 'obj' });      // crosshead
      g.rect(x - 1.86, hb + 0.6, 0.2, 0.5, { fill: C.timber, stroke: INK, lw: 'hair' }); g.rect(x + 1.66, hb + 4.2, 0.2, 0.5, { fill: C.timber, stroke: INK, lw: 'hair' });   // guide shoes
      // tell-tale chain to the engine room throttle
      if (g.px > 6) { g.line(x + 1.75, top + 0.15, x + 1.75, 26.2, { stroke: INK, lw: 'hair', dash: [2, 2] }); g.circle(x + 1.75, 26.2, 0.14, { fill: '#39424e', stroke: INK, lw: 'hair' }); }
    });
  });
  S.emitter({ kind: 'spray', x: 149.9, y: 26.0, rate: 16, life: 0.5, vel: [0.6, 0.4], size: 0.05, minPx: 6, on: function () { return st.hE1 > 0.962; } });
  var wind = T.wind;
  // r4: while firing up (the first ~35 s of "Stoke up") a second, thicker and blacker plume: fresh coal on every grate
  T.plume({ name: 'chimney smoke firing', x: 144.8, y: 33.6, rate: 1.6, life: 14, size: 0.9, grow: 0.22, vel: [0.3, 1.5], wind: wind, color: '#2f2e33', alpha: 0.95, bbox: [138, 30, 215, 66], on: function () { var a = S.actionTime('stoke'); return S.actionRunning('stoke') && a >= 2 && a < 36; } });
  T.plume({ name: 'chimney smoke', x: 144.8, y: 33.6, rate: 0.8, life: 18, size: 0.7, grow: 0.17, vel: [0.3, 1.3], wind: wind, color: function () { return XS.col.mix('#9a989a', '#3a383f', clamp((st.fire - 0.5) * 2, 0, 1)); }, alpha: 0.92, bbox: [138, 30, 215, 66] });

  /* ======================= arch 1: valve house ======================= */
  S.back({ z: -30, name: 'valve house', bbox: [144.7, 1.3, 156.1, 6.4] }, function (g) {
    T.archRoom(g, 144.9, 155.9, 6.2, { wall: '#d6c9a8', dado: C.glazed, dadoH: 1.6, band: C.choc, floor: '#9a4a3a' });
    // cast header with branches to each accumulator, stop valves, weighted relief valve, outgoing mains, return to the suction tank
    K.pipe(g, [[156.2, 1.95], [150.6, 1.95], [150.6, 3.0]], 0.19, { color: C.press, flanges: g.px > 9 });
    g.rrect(147.0, 2.85, 3.9, 0.3, 0.12, { fill: C.press, stroke: INK, lw: 'obj' });
    K.pipe(g, [[148.1, 3.0], [148.1, 2.2]], 0.16, { color: C.press }); K.pipe(g, [[149.9, 3.0], [149.9, 3.9], [151.9, 3.9], [151.9, 2.2]], 0.16, { color: C.press });
    K.pipe(g, [[147.2, 3.0], [146.0, 3.0], [145.3, 6.3]], 0.19, { color: C.press, flanges: g.px > 9 });
    K.pipe(g, [[145.7, 6.3], [146.5, 4.4], [152.8, 4.4], [152.8, 2.9]], 0.22, { color: C.ret });
    K.valve(g, 148.1, 2.55, 0.6, { type: 'wheel' }); K.valve(g, 151.2, 3.9, 0.6, { type: 'wheel' }); K.valve(g, 146.6, 3.0, 0.5, { type: 'lever', angle: 0.5 });
    if (g.px > 10) { g.line(149.3, 3.15, 150.3, 3.5, { stroke: INK, lw: 'obj' }); g.rect(150.2, 3.3, 0.3, 0.3, { fill: '#2a2630' }); }       // relief valve lever and weight
    // pressure recorder with clockwork drum, desk
    g.rect(145.2, FL, 0.7, 1.3, { fill: C.timber, stroke: INK, lw: 'fine' }); g.rect(145.3, FL + 1.3, 0.5, 0.55, { fill: C.brass, stroke: INK, lw: 'fine' });
    if (g.px > 14) { g.rect(145.36, FL + 1.38, 0.38, 0.38, '#f3efe2'); g.polyline([[145.4, FL + 1.6], [145.5, FL + 1.63], [145.58, FL + 1.55], [145.7, FL + 1.62]], { stroke: C.sigRed, lw: 'hair' }); }
  });
  S.mid({ z: 6, name: 'suction tank', bbox: [150.8, 0.5, 155.4, 3.4], minPx: 3 }, function (g) { K.tank(g, 151.0, 0.9, 4.2, 2.0, { level: 0.55 + 0.25 * (1 - (st.hE1 + st.hE2 + st.hPS + st.hPN) / 4), color: 'redOxide', bands: 3, slosh: true }); });
  S.person({ name: 'Harry Vine', role: 'Hydraulic attendant', costume: T.cos.greaser(201), at: [147.4, FL], facing: 1, prop: 'lantern', pose: function (t) { return XS.loop(t, 17) < 0.5 ? 'inspect' : 'crouch'; }, note: 'Feeling the accumulator glands for weeping water.' });
  S.person({ role: 'Brass boy', costume: CO.victBoy(202), at: [149.3, FL], facing: -1, pose: 'scrub', note: 'Every handwheel is polished once a week.' });

  /* ======================= arches 2-3: pumping engine room ======================= */
  S.back({ z: -30, name: 'engine room', bbox: [157.3, -0.2, 181.3, 6.4] }, function (g) {
    var lit = T.lit(), c = g.ctx, x, i;
    T.archRoom(g, 157.5, 181.1, 6.2, { wall: C.cream, dado: C.glazed, dadoH: 2.0, band: C.choc, floor: '#9a4a3a', soot: 0.08 });
    if (g.px > 8) { c.beginPath(); for (x = 157.6; x < 181; x += 0.3) { c.moveTo(x, FL - 0.14); c.lineTo(x, FL); } g.paint({ stroke: '#2a2630', lw: 'hair' }); }      // red and black quarry tiles
    // iron-framed east windows (beyond), cast-iron columns and girder where the pier was cut out
    [159.6, 164.2, 172.6, 177.2].forEach(function (wx) { K.window(g, wx, 2.9, 2.0, 2.3, { type: 'arch', cols: 3, rows: 3, lit: lit, frame: C.mgreen }); });
    K.column(g, 168.7, FL, 3.2, { order: 'iron', d: 0.3, color: C.mgreen }); K.column(g, 169.9, FL, 3.2, { order: 'iron', d: 0.3, color: C.mgreen });
    K.ibeam(g, 168.3, 4.85, 170.3, 4.85, 0.4, { color: C.mgreen });
    // steam main from the boilers (lagged white, brass bands), drops to each stop valve
    K.pipe(g, [[188, 5.2], [162.7, 5.2], [162.7, 3.35]], 0.2, { color: C.lag, lagging: true }); K.pipe(g, [[174.5, 5.2], [174.5, 3.35]], 0.2, { color: C.lag, lagging: true });
    // hand travelling crane on rails under the vault
    K.ibeam(g, 158.5, 5.55, 180, 5.55, 0.22, { color: '#55595e' }); g.rect(166.2, 5.25, 1.2, 0.3, { fill: C.mgreen, stroke: INK, lw: 'fine' }); if (g.px > 8) K.hook(g, 166.8, 5.25, 4.4, {});
    // flywheel pits and bedplates
    T.EX.forEach(function (x0) { g.rect(x0 + 7.15, 0.3, 4.5, 1.3, { fill: '#4a3f3a', stroke: INK, lw: 'obj' }); g.rect(x0 + 7.15, 0.3, 4.5, 0.4, { fill: '#000', alpha: 0.25 }); g.rect(x0 + 0.3, FL, 6.9, 0.3, { fill: XS.col.shade(C.mgreen, -0.2), stroke: INK, lw: 'obj' }); });
    // fittings: clock, tall desk with the log, oil cabinet, aspidistra, fire buckets, telegraph bell
    K.clock(g, 169.3, 4.4, 0.28); K.table(g, 179.6, FL, 1.1, { items: 'papers', h: 1.1, color: 'oak' }); K.locker(g, 158.0, FL, 0.9, 1.5, { color: C.mgreen });
    if (g.px > 10) { g.rect(164.9, 2.86, 0.5, 0.08, { fill: C.portland, stroke: INK, lw: 'hair' }); g.rect(165.0, 2.94, 0.24, 0.2, { fill: '#a8563c', stroke: INK, lw: 'hair' }); for (i = 0; i < 6; i++) g.line(165.12, 3.14, 164.9 + i * 0.09, 3.5 + (i % 2) * 0.08, { stroke: '#3d6b3a', lw: 1.6 }); K.bell(g, 170.8, 4.6, 0.16, {}); for (i = 0; i < 3; i++) K.bucket(g, 180.2 + i * 0.3, 3.2, { color: 'red', size: 0.26 }); }
    // accumulator-height indicator board (sliders are dynamic)
    g.rect(170.5, 2.2, 0.9, 1.9, { fill: C.timber, stroke: INK, lw: 'fine' });
    // delivery pipes in the floor trench to the manifold
    g.rect(157.5, 1.72, 13.2, 0.36, { fill: '#3f3531' }); K.pipe(g, [[157.4, 1.9], [170.4, 1.9]], 0.19, { color: C.press, flanges: g.px > 9, every: 2.7 });
  });
  T.lamps.push([160.5, 5.0, 0.14, 2.6], [165.5, 5.0, 0.14, 2.6], [172.5, 5.0, 0.14, 2.6], [177.5, 5.0, 0.14, 2.6], [150.4, 5.2, 0.14, 2.6], [186, 5.3, 0.13, 2.4], [201, 5.2, 0.13, 2.4]);
  function cyl(g, x, len, dia, pist, lag) {      // horizontal cutaway cylinder on the rod centre line y 2.5
    var y = 2.5;
    g.rect(x, y - dia / 2 - 0.12, len, dia + 0.24, { fill: lag, stroke: INK, lw: 'obj' });
    g.rect(x + 0.1, y - dia / 2, len - 0.2, dia, '#efe8d6');
    g.rect(pist - 0.08, y - dia / 2, 0.16, dia, { fill: C.bright, stroke: INK, lw: 'fine' });
    if (g.px > 10) { g.rect(x + len * 0.2, y - dia / 2 - 0.12, 0.06, dia + 0.24, C.brass); g.rect(x + len * 0.8, y - dia / 2 - 0.12, 0.06, dia + 0.24, C.brass); }
  }
  T.EX.forEach(function (x0, k) {
    S.mid({ z: 20, name: 'pumping engine ' + (k + 1), bbox: [x0, 0.2, x0 + 11.8, 5], minPx: 1.5 }, function (g) {
      var a = k ? st.a2 : st.a1, rpm = k ? st.rpm2 : st.rpm1, r = 0.4825, L = 2.4, xc = x0 + 9.4, y = 2.5, px = g.px;
      var xh = xc - (r * cos(a) + Math.sqrt(L * L - r * r * sin(a) * sin(a))), f = (xh - (xc - L - r)) / (2 * r), pxn = xc - r * cos(a), pyn = y + r * sin(a);
      // flywheel 14 ft, turning "over" (clockwise with the cylinders to the left)
      K.flywheel(g, xc, y, 2.15, -a, { spokes: 6, color: C.mgreen });
      if (px < 4) { g.rect(x0 + 0.5, 2.0, 6.6, 1.1, { fill: C.mgreen, stroke: INK, lw: 'obj' }); return; }
      // force pumps driven by the tail rod, air vessel
      g.rect(x0 + 0.5, 2.05, 1.6, 0.9, { fill: C.mgreen, stroke: INK, lw: 'obj' }); g.rect(x0 + 0.62, 2.36, 1.36, 0.28, '#b9cfd6');
      g.rect(x0 + 0.62 + f * 0.9, 2.4, 0.5, 0.2, { fill: C.bright, stroke: INK, lw: 'hair' });
      g.rrect(x0 + 1.0, 2.95, 0.4, 1.5, 0.2, { fill: C.mgreen, stroke: INK, lw: 'obj' });
      g.rect(x0 + 0.5, FL + 0.3, 0.5, 0.45, { fill: C.mgreen, stroke: INK, lw: 'fine' }); g.rect(x0 + 1.6, FL + 0.3, 0.5, 0.45, { fill: C.mgreen, stroke: INK, lw: 'fine' });
      // tandem rod through pumps, LP and HP cylinders to the crosshead
      g.line(x0 + 1.0 + f * 0.9, y, xh, y, { stroke: INK, lwWorld: 0.13, minLw: 1.2 }); g.line(x0 + 1.0 + f * 0.9, y, xh, y, { stroke: C.bright, lwWorld: 0.08, minLw: 0.6 });
      cyl(g, x0 + 2.6, 1.5, 0.94, x0 + 2.87 + f * 0.965, '#7a4a32'); cyl(g, x0 + 4.5, 1.2, 0.5, x0 + 4.62 + f * 0.965, '#7a4a32');
      g.rect(x0 + 2.75, FL + 0.3, 1.2, 0.45, { fill: C.mgreen, stroke: INK, lw: 'fine' }); g.rect(x0 + 4.6, FL + 0.3, 1.0, 0.6, { fill: C.mgreen, stroke: INK, lw: 'fine' });
      // valve chest, eccentric rod (leads the crank by about 110 degrees), stop valve
      var ea = a + 1.92, ex = xc - 0.14 * cos(ea), ey = y + 0.14 * sin(ea), vx = x0 + 4.9 + 0.12 * cos(ea);
      g.rect(x0 + 4.6, 2.9, 1.0, 0.4, { fill: C.mgreen, stroke: INK, lw: 'obj' }); g.rect(vx - 0.2, 2.98, 0.4, 0.22, { fill: C.brass, stroke: INK, lw: 'hair' });
      g.line(vx + 0.2, 3.1, ex, ey, { stroke: INK, lwWorld: 0.07, minLw: 1 });
      K.valve(g, k ? 174.5 : 162.7, 3.5, 0.5, { type: 'wheel', angle: g.t * (rpm > 1 ? 0 : 0) });
      // slide bars, crosshead, connecting rod, crank
      g.rect(x0 + 6.0, y + 0.22, 1.7, 0.08, { fill: C.bright, stroke: INK, lw: 'hair' }); g.rect(x0 + 6.0, y - 0.3, 1.7, 0.08, { fill: C.bright, stroke: INK, lw: 'hair' });
      g.rect(x0 + 6.0, FL + 0.3, 0.2, 0.9, { fill: C.mgreen, stroke: INK, lw: 'fine' }); g.rect(x0 + 7.5, FL + 0.3, 0.2, 0.9, { fill: C.mgreen, stroke: INK, lw: 'fine' });
      g.rect(xh - 0.2, y - 0.22, 0.4, 0.44, { fill: '#39424e', stroke: INK, lw: 'fine' });
      K.conrod(g, xh, y, pxn, pyn, { w: 0.16 });
      K.bar(g, [[xc, y], [pxn, pyn]], 0.26, C.bright, { cap: 'round' }); g.circle(xc, y, 0.2, { fill: C.brass, stroke: INK, lw: 'fine' });
      // governor: the balls rise with speed
      var gx = x0 + 8.0, gy = 3.9, sp = (25 + 25 * clamp(rpm / 36, 0, 1)) * PI / 180, sw = cos(a * 3.2), gl = 0.42;
      g.rect(gx - 0.12, FL + 0.3, 0.24, 1.6, { fill: C.mgreen, stroke: INK, lw: 'fine' }); g.line(gx, 3.2, gx, gy + 0.1, { stroke: INK, lw: 'obj' });
      [-1, 1].forEach(function (d) { var bx = gx + d * gl * sin(sp) * sw, by = gy - gl * cos(sp); g.line(gx, gy, bx, by, { stroke: INK, lw: 'fine' }); g.circle(bx, by, 0.1, { fill: C.brass, stroke: INK, lw: 'hair' }); });
      // surface condenser beyond, with a wisp at the air-pump vent
      if (px > 6) { g.rrect(x0 + 2.4, 3.55, 2.5, 0.7, 0.3, { fill: C.copper, stroke: INK, lw: 'obj' }); g.rect(x0 + 3.5, 3.1, 0.14, 0.45, { fill: C.copper, stroke: INK, lw: 'hair' }); }
      // polished handrail round the flywheel pit
      if (px > 6) K.railing(g, x0 + 7.2, FL, x0 + 11.6, FL, { color: C.brass, h: 1.0, posts: 2.2 });
    });
  });
  S.mid({ z: 22, name: 'engine room gauges', bbox: [168, 2, 172, 5], minPx: 8 }, function (g) {
    K.gauge(g, 169.3, 3.55, 0.27, st.psi / 1000, { label: 'LB' }); K.gauge(g, 168.6, 4.2, 0.16, st.steam / 100, {});
    [st.hE1, st.hE2].forEach(function (h, k) { g.rect(170.68 + k * 0.4, 2.35, 0.1, 1.6, '#2a2630'); g.rect(170.62 + k * 0.4, 2.35 + 1.5 * clamp(h, 0, 1), 0.22, 0.1, { fill: C.brass, stroke: INK, lw: 'hair' }); });
  });
  S.emitter({ kind: 'wisp', x: 160.8, y: 4.3, rate: 3, life: 1.4, size: 0.05, vel: [0.1, 0.5], strands: 1, color: '#e8e8e4', alpha: 0.45, minPx: 9, on: function () { return st.rpm1 > 2; } });
  S.emitter({ kind: 'wisp', x: 172.6, y: 4.3, rate: 3, life: 1.4, size: 0.05, vel: [0.1, 0.5], strands: 1, color: '#e8e8e4', alpha: 0.45, minPx: 9, on: function () { return st.rpm2 > 2; } });
  // people of the engine room
  S.person({ name: 'Mr Edwin Marsh', role: 'Chief engine driver', costume: T.cos.engineman(211), at: [171.9, FL], facing: -1,
    pose: function () { var tau = T.tau(); return tau >= 2 && tau < 10 ? 'turn' : XS.loop(S.t, 21) < 0.4 ? 'inspect' : 'stand'; },
    note: function () { var tau = T.tau(); return tau >= 0 && tau < 12 ? 'The bell from the cabin: opening the stop valve of No. 2.' : st.rpm2 > 5 ? 'Both engines pumping at ' + Math.round(st.rpm1) + ' revolutions a minute.' : 'Watching the accumulator indicators. No. 1 ticks over at ' + Math.round(st.rpm1) + ' rpm.'; } });
  S.person({ role: 'Engine driver', costume: T.cos.greaser(212), at: [163.6, FL], facing: -1, pose: function (t) { return XS.loop(t, 14) < 0.5 ? 'reach' : 'stand'; }, note: 'A hand on the cylinder lagging tells him more than a thermometer.' });
  S.walker({ role: 'Greaser', costume: T.cos.greaser(213), route: [[164.4, FL], [165.8, FL], [176.2, FL], [177.6, FL]], mode: 'pingpong', speed: 0.9, prop: 'tool', stops: [{ i: 0, dur: 6, pose: 'crouch', note: 'Oiling the slide bars of No. 1' }, { i: 3, dur: 6, pose: 'crouch', note: 'Oiling the slide bars of No. 2' }] });
  S.person({ role: 'Cleaner', costume: CO.victBoy(214), at: [179.0, FL], facing: -1, pose: 'scrub', note: 'Polishing the handrail brass.' });
  S.person({ role: 'Engine driver', costume: T.cos.engineman(215), at: [180.3, FL], facing: -1, pose: 'write', note: 'Entering pressures and revolutions in the log, every hour.' });

  /* ======================= arches 4-5: boiler house, firing floor, coal store ======================= */
  var B = T.BOIL;
  S.back({ z: -30, name: 'boiler house', bbox: [182.5, -1, 206.5, 6.4] }, function (g) {
    var c = g.ctx, i;
    T.archRoom(g, 182.7, 206.3, 6.2, { wall: '#8f7a5c', floor: '#55595e', soot: 0.3 });
    g.rect(182.7, FL, 23.6, 4.7, { fill: '#000', alpha: 0.12 });
    K.column(g, 194.1, FL, 3.3, { order: 'iron', d: 0.3, color: '#3b3f46' }); K.column(g, 195.0, FL, 3.3, { order: 'iron', d: 0.3, color: '#3b3f46' }); K.ibeam(g, 193.6, 4.95, 195.5, 4.95, 0.4, { color: '#3b3f46' });
    // fronts and fittings of the other boilers further back
    g.rect(183.3, 4.85, 9.4, 0.5, { fill: '#b9b29f', stroke: INK, lw: 'fine' }); if (g.px > 6) [185, 188.6, 191].forEach(function (x) { g.rect(x, 5.35, 0.3, 0.4, { fill: '#39424e', stroke: INK, lw: 'hair' }); });
    // brick seating with the bottom flue; the main flue to the chimney runs under the engine-room floor
    K.bricks(g, 183.1, FL, 9.6, B.cy - B.r - FL + 0.5, { color: '#8a5a44', outline: true, seed: 8 });
    g.rect(183.4, 1.72, 9.0, 0.62, { fill: '#2a2226', stroke: INK, lw: 'fine' }); g.rect(183.15, 1.72, 0.5, 2.4, { fill: '#2a2226' });
    // coal store behind a boarded partition; tramway rails; feed pumps and hot well; firing tools
    g.path(function (c2) { c2.moveTo(198.6, FL); c2.lineTo(198.6, 2.7); c2.quadraticCurveTo(201, 4.6, 203.6, 4.1); c2.quadraticCurveTo(205.4, 3.8, 206.3, 4.5); c2.lineTo(206.3, FL); c2.closePath(); }, { fill: C.coal, stroke: INK, lw: 'obj' });
    g.path(function (c2) { c2.moveTo(199.5, 2.9); c2.quadraticCurveTo(201.2, 4.2, 203.4, 3.9); }, { stroke: '#4b4b55', lw: 'fine' });
    K.planks(g, 198.45, FL, 0.16, 1.5, { color: 'timberDark', dir: 'v', outline: true });
    g.rect(202.4, 5.5, 1.2, 0.7, { fill: '#2a2226', stroke: INK, lw: 'fine' });      // coal hatch from the yard
    K.tank(g, 195.6, 4.1, 2.0, 0.9, { level: 0.7, color: 'iron', bands: 2 });
    g.rrect(197.25, FL, 0.4, 1.25, 0.1, { fill: C.mgreen, stroke: INK, lw: 'obj' }); g.rrect(197.8, FL, 0.4, 1.25, 0.1, { fill: C.mgreen, stroke: INK, lw: 'obj' });
    K.bench(g, 196.0, FL, 1.2, {}); K.clock(g, 196.9, 3.6, 0.2);
    if (g.px > 9) { [[193.2, 3.2, 195.9], [193.2, 3.0, 195.7]].forEach(function (b) { g.line(b[0], b[1] + 2.2, b[2], b[1] + 2.2, { stroke: '#2a2630', lw: 1.6 }); }); K.bucket(g, 197.0, FL, { size: 0.34 }); g.line(193.3, 5.6, 197.8, 5.5, { stroke: INK, lw: 'hair' }); for (i = 0; i < 4; i++) g.rect(194.6 + i * 0.7, 5.25, 0.3, 0.3, { fill: i % 2 ? '#c9c2b0' : '#a8563c', alpha: 0.9 }); }
    g.line(192.7, FL + 0.03, 206.3, FL + 0.03, { stroke: '#2a2630', lw: 1.4 });
  });
  S.back({ z: -62, name: 'main flue', bbox: [144, -1.2, 184, 0.8], minPx: 2.5 }, function (g) {
    // a brick culvert with an arched crown, soot-black inside, with a soot-door every few metres; it reads as a flue, not a road
    g.rect(144.2, -0.95, 39.4, 1.5, { cut: 'brick', lw: 'fine' });
    g.path(function (c) { c.moveTo(144.2, -0.75); c.lineTo(183.6, -0.75); c.lineTo(183.6, 0.05); for (var x = 183.6; x > 144.2; x -= 1.2) c.quadraticCurveTo(x - 0.6, 0.42, x - 1.2, 0.05); c.closePath(); }, { fill: '#2e2622' });
    g.rect(144.2, -0.75, 39.4, 0.22, '#1d1817');
    if (g.px > 10) { for (var dx = 150; dx < 183; dx += 8) { g.rect(dx, -0.62, 0.5, 0.5, { fill: '#4a3d36', stroke: INK, lw: 'hair' }); } g.text('main flue to the chimney', 164, -0.45, { size: 0.22, fill: '#8a7f76', minPx: 6 }); }
  });
  S.mid({ z: 2, name: 'flue gas', bbox: [144, -1, 184, 0.6], minPx: 9 }, function (g, t) {     // hot gas as drifting curls of smoke, faster when the fires are pushed
    var c = g.ctx, v = 1.5 + 2 * st.fire, k, x, y, r;
    c.beginPath();
    for (k = 0; k < 26; k++) { x = 183.2 - ((t * v + k * 1.52) % 39); if (x < g.view.x0 - 1 || x > g.view.x1 + 1) continue; y = -0.3 + 0.12 * Math.sin(k * 2.3 + t * 1.3); r = 0.1 + 0.05 * Math.sin(k * 1.7); c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.283); c.moveTo(x + 0.25 + r * 0.7, y + 0.08); c.arc(x + 0.25, y + 0.08, r * 0.7, 0, 6.283); }
    g.paint({ fill: '#6f6a70', alpha: 0.55 });
  });
  S.mid({ z: 20, name: 'boiler', bbox: [183, 1.6, 193.6, 6], minPx: 1.5 }, function (g) {
    var px = g.px, fk = st.fire, wl = 4.15 + 0.02 * sin(S.t * 1.7) - (S.actionRunning('stoke') ? 0.03 : 0), c = g.ctx, i;
    // shell in longitudinal section: plate cut, water, steam space, furnace flue
    g.rrect(B.x0, B.cy - B.r, B.x1 - B.x0, 2 * B.r, 0.35, { fill: '#e6ded0', stroke: INK, lw: 'cut' });
    g.rect(B.x0 + 0.08, B.cy - B.r + 0.08, B.x1 - B.x0 - 0.16, wl - (B.cy - B.r) - 0.08, '#7fb0c4'); g.line(B.x0 + 0.08, wl, B.x1 - 0.08, wl, { stroke: '#d8eef4', lw: 1.2 });
    g.rect(B.x0 + 0.08, 3.0, B.x1 - B.x0 - 0.08, 0.9, { fill: '#3a2a26', stroke: INK, lw: 'obj' });        // furnace flue through the water
    g.rect(190.8, 3.0, 1.84, 0.28, { fill: '#221c20' }); g.rect(190.8, 3.26, 1.84, 0.05, '#55595e'); g.rect(190.7, 3.0, 0.14, 0.5, { fill: '#c9a86a', stroke: INK, lw: 'hair' });   // ash pit, grate, firebrick bridge
    K.fire(g, 190.85, 3.3, 1.75, 0.25 + 0.3 * fk, { intensity: 0.6 + 0.4 * fk, seed: 3 });
    if (px > 9) { K.pipeFlow(g, [[190.6, 3.55], [183.8, 3.55], [183.4, 2.0], [192.2, 2.0]], { speed: 1.5 + 2 * fk, color: '#f2b86a', size: 0.08, dash: 0.4, gap: 1.2 }); c.beginPath(); for (i = 0; i < 9; i++) { var bx = 184 + i * 0.95 + 0.2 * sin(i * 7), by = 4.0 + XS.loop(S.t * 0.5 + i * 0.37, 1) * (wl - 4.02); c.moveTo(bx + 0.03, by); c.arc(bx, by, 0.03, 0, 6.3); } g.paint({ stroke: '#e6f4f8', lw: 'hair' }); }
    // lagging on top, fittings: dead-weight safety valve, stop valve, manhole
    g.rect(B.x0 + 0.3, B.cy + B.r, B.x1 - B.x0 - 0.6, 0.12, { fill: C.lag, stroke: INK, lw: 'fine' });
    g.rect(187.8, 4.8, 0.36, 0.5, { fill: C.mgreen, stroke: INK, lw: 'fine' }); g.rect(185.2, 4.8, 0.3, 0.3, { fill: C.brass, stroke: INK, lw: 'fine' }); g.rect(185.05, 5.1, 0.6, 0.3, { fill: '#2a2630', stroke: INK, lw: 'hair' }); g.ellipse(190, 4.83, 0.3, 0.08, { fill: '#39424e', stroke: INK, lw: 'hair' });
    // front plate: furnace door (swings when a stoker fires), gauge glass, pressure gauge
    var open = XS.loop(S.t * (fk > 0.75 ? 2 : 1), 12) < 0.45 ? 1 : 0;
    g.rect(B.x1 - 0.04, B.cy - B.r, 0.1, 2 * B.r, { fill: '#2a2630', stroke: INK, lw: 'fine' });
    g.push().translate(B.x1 + 0.06, 3.72).rotate(-open * 1.2); g.rect(0, -0.5, 0.07, 0.5, { fill: '#39424e', stroke: INK, lw: 'fine' }); g.pop();
    if (open && px > 4) g.rect(B.x1 + 0.02, 3.3, 0.1, 0.4, C.fire2);
    if (px > 12) { g.rect(B.x1 + 0.12, 3.95, 0.05, 0.4, { fill: '#e6f4f8', stroke: INK, lw: 'hair' }); g.rect(B.x1 + 0.12, 3.95, 0.05, (wl - 3.95) , '#7fb0c4'); g.rect(B.x1 + 0.08, 2.5, 0.12, 0.1, C.brass); }
    K.gauge(g, B.x1 + 0.2, 5.0, 0.2, st.steam / 110, { redline: 0.77 });
  });
  S.emitter({ kind: 'exhaust', x: 185.35, y: 5.45, rate: 12, life: 1.2, vel: [0.2, 1.6], size: 0.12, color: '#f4f6f6', minPx: 5, on: function () { return st.steam > 81.5; } });
  // stokers: fire, wipe, look at the gauge glass, rake, drink (S2); double time during a lift or when raising steam
  function stokerPose(off, home) {
    return function (t) {
      var hard = st.fire > 0.75, c = XS.loop(t * (hard ? 2 : 1) + off, 60) * 60;
      if (c < 12) return { pose: 'shovel', facing: -1, prop: undefined, note: hard ? 'Firing little and often, at the double.' : 'Three shovels, spread thin, door shut.' };
      if (c < 15) return { pose: 'stand', facing: 1, prop: undefined, note: 'Wiping his face with the sweat rag.' };
      if (c < 20) return { pose: 'inspect', facing: -1, prop: undefined, note: 'Checking the water in the gauge glass.' };
      if (c < 32) return { pose: 'shovel', facing: -1, prop: undefined, note: 'Firing the right-hand furnace.' };
      if (c < 42) return { pose: 'haul', facing: -1, prop: 'rod', note: 'Raking the fire with the slice bar.' };
      if (c < 50) return { pose: 'drink', facing: 1, prop: 'mug', note: 'Cold tea from an enamel can.' };
      return { pose: 'lean', facing: -1, prop: 'shovel', note: 'A breather before the next round.' };
    };
  }
  S.person({ name: 'Dan Flowers', role: 'Stoker', costume: T.cos.stoker(221), at: [193.7, FL], pose: stokerPose(0) });
  S.person({ name: 'Mick Roper', role: 'Stoker', costume: T.cos.stoker(222), at: [194.6, FL], z: 48, pose: stokerPose(30) });
  S.walker({ role: 'Ash wheeler', costume: T.cos.stoker(223), route: [[193.2, FL], [197.5, FL], [205.9, FL]], mode: 'pingpong', speed: 1.0, gait: 'push', stops: [{ i: 0, dur: 14, pose: 'shovel', note: 'Drawing clinker out of the ash pit.' }, { i: 2, dur: 3, pose: 'reach', note: 'Tipping the ashes in the yard.' }] });
  S.person({ name: 'Old Tom Sayer', role: 'Leading stoker', costume: T.cos.stoker(224, { hat: 'bowler' }), at: [196.9, FL], facing: -1, pose: function (t) { return XS.loop(t, 19) < 0.6 ? 'inspect' : 'point'; }, note: function () { return 'Steam at ' + Math.round(st.steam) + ' lb. Never let the water out of sight in the glass.'; } });
  S.person({ role: 'Coal trimmer', costume: T.cos.stoker(225), at: [200.2, 3.35], facing: 1, pose: 'shovel', note: 'Levelling the heap as the trucks tip.' });
  S.person({ role: 'Stoker', costume: T.cos.stoker(226), at: [199.4, FL], facing: 1, pose: function (t) { return XS.loop(t, 16) < 0.7 ? 'shovel' : 'stand'; }, note: 'Filling a tub for the firing floor.' });
  S.mid({ z: 45, name: 'coal tubs', bbox: [192.8, 1.5, 206.4, 2.9], minPx: 5 }, function (g) {
    var x = 196.4 + 4.2 * XS.pingpong(S.t, 40); K.cart(g, x, FL, { load: 'coal', color: 'iron', w: 1.0, h: 0.5, r: 0.2, roll: x, shaft: false }); K.cart(g, 204.6, FL, { color: 'iron', w: 1.0, h: 0.5, r: 0.2, shaft: false });
  });
});
