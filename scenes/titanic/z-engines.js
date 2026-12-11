/* TITANIC part — reciprocating engine room (Z14), turbine room (Z15), dynamo room (Z16), shafts, propellers, rudder (Z37).
   Starboard engine in side elevation: LP-HP-IP-LP from forward; cranks move vertically on screen (see dossier 4.1). */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, E = T.ENG, TB = T.TURB, sin = Math.sin, cos = Math.cos, TAU = XS.TAU, st = S.state;
  TB.drumR = function (k) { return TB.r - 0.13 * Math.min(2, Math.floor(k / 3)); };
  TB.bladeH = function (k, x) { return (x < 186.6 ? 2.35 : 2.6) - TB.drumR(k) - 0.06; };
  var STEAMC = { HP: '#f2b0a0', IP: '#f3cfd0', LP: '#d6e6f0' };

  /* ======================= reciprocating engine room: static ======================= */
  S.back({ z: -60, name: 'engine room', bbox: [156.6, -8.7, 177.8, 3.3] }, function (g) {
    var top = Y('E', 167) - 0.2;
    g.rect(156.75, -8.63, 20.9, top + 8.63, { fill: C.mach }); g.shade(156.75, top - 0.5, 20.9, 0.5, 0.14); g.rect(156.75, -8.63, 20.9, 1.6, { fill: '#cfc9b6' });
    g.rect(156.75, -8.63, 20.9, 0.63, { fill: '#3a3840' });                                             // bilge under the floor plates
    // far wall detail: tool boards, evaporators, gauge board
    if (g.px > 7) { K.tank(g, 174.2, -4.55, 1.1, 2.3, { round: 'v', color: 'copper', level: 0.5, bands: 2 }); K.tank(g, 175.6, -4.55, 1.1, 2.3, { round: 'v', color: 'copper', level: 0.6, bands: 2 });
      g.rect(157.3, -3.9, 1.6, 1.3, { fill: '#7a5a3a', stroke: INK, lw: 'fine' }); K.bar(g, [[157.5, -3.6], [158.7, -2.9]], 0.09, 'steel'); K.bar(g, [[157.5, -3.0], [158.5, -3.7]], 0.07, 'steel');
      K.tank(g, 157.0, -1.5, 1.3, 2.9, { round: 'v', color: 'white', level: 0, bands: 3 }); K.valve(g, 157.65, 1.75, 0.4, {}); }
    // back A-columns, bedplate
    E.cyl.forEach(function (c) { g.poly([c.x - c.w * 0.62, -7.75, c.x + c.w * 0.62, -7.75, c.x + c.w * 0.36, -1.95, c.x - c.w * 0.36, -1.95], { fill: '#8fa094', stroke: INK, lw: 'fine' });
      g.rect(c.x - 0.22, -6.0, 0.44, 3.9, { fill: C.bright, stroke: INK, lw: 'hair' }); });               // water-cooled guide face
    g.rect(157.6, -8.63, 16.0, 0.88, { fill: '#55685c', stroke: INK, lw: 'obj' });
    // galleries (gratings) at three levels, ladders
    [-4.6].forEach(function (y) { g.rect(157.0, y - 0.07, 16.6, 0.07, { fill: '#6a6e78', stroke: INK, lw: 'hair' }); if (g.px > 6) K.railing(g, 157.0, y, 173.6, y, { h: 0.95, posts: 1.7, rails: 2, color: 'brass' }); });
    g.rect(156.75, -8.07, 20.9, 0.07, { fill: '#4a4a56', stroke: INK, lw: 'hair' });
    K.ladder(g, 172.9, -8.0, -4.6, { color: 'steel' }); K.ladder(g, 158.3, -4.6, 1.15, { color: 'steel' }); K.ladder(g, 173.3, 1.15, top, { color: 'steel' });
    // main steam arriving through bulkhead K, exhaust trunk leaving aft to the change-over valves
    K.pipe(g, [[156.8, -0.35], [163.6, -0.35], [163.6, 0.6]], 0.5, { color: 'white', lagging: true }); K.pipe(g, [[160.2, 1.0], [160.2, 1.75], [171.2, 1.75], [171.2, 1.0]], 0.55, { color: '#b9c9d6' });
    K.pipe(g, [[171.9, 1.75], [174.4, 1.75], [174.4, -1.5], [177.6, -1.5]], 1.2, { color: '#b9c9d6' });
    // starting platform: gauge board, desk, clock; refrigerating machinery aft
    if (g.px > 6) { g.rect(157.0, -6.9, 0.12, 1.9, { fill: C.mahog, stroke: INK, lw: 'fine' }); [0, 1, 2, 3].forEach(function (k) { K.gauge(g, 157.3, -5.3 - k * 0.42, 0.17, 0.55 + 0.1 * k, {}); });
      K.table(g, 157.1, -8.0, 1.1, { items: 'papers', color: 'mahogany', h: 0.95 }); K.clock(g, 157.5, -4.9, 0.2);
      g.text('No. 401', 165.6, -8.2, { size: 0.22, fill: C.brass, align: 'center', minPx: 6 }); }
    [173.9, 175.6].forEach(function (x, k) { g.rect(x - 0.1, -8.0, 1.8, 0.35, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rrect(x, -7.65, 1.0, 0.7, 0.2, { fill: '#6F8576', stroke: INK, lw: 'fine' }); g.rect(x + 1.0, -7.45, 0.6, 0.3, { fill: '#e9eef0', stroke: INK, lw: 'hair' }); });
    K.pipe(g, [[176.6, -7.3], [177.2, -7.3], [177.2, -4.0], [177.6, -4.0]], 0.14, { color: '#f4f7f8' });
    T.lampRow(g, 157.5, 177, top - 0.5, 3.3); T.lampRow(g, 157.5, 174, -4.9, 4);
  });
  /* cylinders: drawn sectioned so the pistons can be seen (static shells) */
  S.back({ z: -10, name: 'cylinder shells', bbox: [156.8, -2.2, 174, 2.4] }, function (g) {
    // cylinder-top gallery (grating on brackets, railing), in front of the exhaust pipes
    g.rect(157.0, 1.08, 16.6, 0.07, { fill: '#6a6e78', stroke: INK, lw: 'fine' }); if (g.px > 6) K.railing(g, 157.0, 1.15, 173.6, 1.15, { h: 0.95, posts: 1.7, rails: 2, color: 'brass' });
    E.cyl.forEach(function (c) { var w = c.w, x = c.x;
      g.rect(x - w / 2, -1.95, w, 2.5, { fill: '#39485c', stroke: INK, lw: 'obj' }); g.rect(x - w / 2 + 0.16, -1.8, w - 0.32, 2.2, { fill: '#e8e6dc' });
      g.rect(x - w / 2 - 0.1, 0.55, w + 0.2, 0.35, { fill: C.enamel, stroke: INK, lw: 'obj' }); g.rect(x - 0.3, -2.2, 0.6, 0.28, { fill: C.brass, stroke: INK, lw: 'fine' });
      g.rect(x + w / 2, -1.7, 0.8, 2.1, { fill: C.enamel, stroke: INK, lw: 'fine' }); g.rect(x + w / 2 + 0.16, -1.55, 0.48, 1.8, { fill: '#e8e6dc' });       // valve chest
      if (g.px > 9) { g.text(c.n, x, 1.08, { size: 0.3, fill: '#fff', align: 'center', minPx: 5, weight: 700 }); [-0.3, 0.3].forEach(function (dx) { g.rect(x + dx * w - 0.06, 0.9, 0.12, 0.22, { fill: C.brass, stroke: INK, lw: 'hair' }); }); }
    });
  });
  /* ======================= the engine in motion ======================= */
  var ek = {};
  S.mid({ z: 10, name: 'recip engine', bbox: [157.5, -8.2, 174.6, 0.8] }, function (g, t) {
    var far = g.px < 9, i;
    K.bar(g, [[157.9, E.axis], [173.6, E.axis]], 0.69, 'steel');
    for (i = 0; i < 4; i++) {
      var c = E.cyl[i], x = c.x, k = T.eng(S, i, ek), bw = 0.62 + 0.16 * Math.abs(k.sn), lo = Math.min(E.axis, k.pin) - 0.4, hi = Math.max(E.axis, k.pin) + 0.4;
      // piston and steam (above when going down, below when coming up)
      var up = k.sn > 0, sc = STEAMC[c.n]; g.rect(x - c.w / 2 + 0.16, up ? -1.8 : k.pist + 0.15, c.w - 0.32, up ? k.pist + 1.65 : 0.4 - k.pist - 0.15, { fill: sc, alpha: 0.8 });
      g.rect(x - c.w / 2 + 0.18, k.pist - 0.15, c.w - 0.36, 0.3, { fill: '#8a8f98', stroke: INK, lw: 'fine' });
      g.rect(x - 0.12, k.xh, 0.24, k.pist - k.xh, { fill: C.bright, stroke: INK, lw: 'hair' });                                  // piston rod
      // valve spindle (leads the piston by about 100 deg) and eccentric rods
      var vy = 0.11 * cos(k.th + 1.75), ex = x + c.w / 2 + 0.4; g.rect(ex - 0.2, -0.9 + vy * 4, 0.4, 0.5, { fill: '#8a8f98', stroke: INK, lw: 'hair' }); g.line(ex, -0.9 + vy * 4, ex, -3.15 + vy, { stroke: C.bright, lw: 2 });
      if (!far) { g.line(ex - 0.12, -3.15 + 0.14 * cos(k.th + 1.75), ex - 0.2, E.axis + 0.35 * cos(k.th + 1.75), { stroke: C.bright, lw: 1.6 }); g.line(ex + 0.12, -3.15 - 0.14 * cos(k.th + 1.75), ex + 0.2, E.axis - 0.35 * cos(k.th + 1.75), { stroke: C.bright, lw: 1.6 });
        g.circle(ex - 0.2, E.axis, 0.55, { fill: '#8fa094', stroke: INK, lw: 'fine' }); g.circle(ex - 0.2 + 0.12 * k.sn, E.axis + 0.2 * k.c, 0.12, C.steel);
        /* Stephenson link: a curved slotted link joins the ends of the two eccentric rods; the die block on the valve spindle rides in it; a drag link hangs it from the weigh shaft */
        var ly = -3.15 + vy, tilt = 0.14 * cos(k.th + 1.75); g.push().translate(ex, ly).rotate(tilt);
        g.path(function (cx) { cx.moveTo(-0.42, -0.05); cx.quadraticCurveTo(0, 0.16, 0.42, -0.05); cx.lineTo(0.42, 0.07); cx.quadraticCurveTo(0, 0.28, -0.42, 0.07); cx.closePath(); }, { fill: '#c9d2d6', stroke: INK, lw: 'fine' });
        g.rect(-0.09, 0.03, 0.18, 0.12, { fill: C.brass, stroke: INK, lw: 'hair' }); g.pop();
        g.line(ex - 0.4, ly + 0.05, ex - 0.62, -3.6, { stroke: '#6d7480', lw: 1.4 }); }
      // crosshead, connecting rod (stays vertical on screen), crank webs and pin
      g.rect(x - 0.5, k.xh - 0.25, 1.0, 0.5, { fill: '#8a8f98', stroke: INK, lw: 'fine' }); g.rect(x - 0.36, k.xh - 0.33, 0.72, 0.1, { fill: C.brass });
      g.rect(x - 0.17, k.pin, 0.34, k.xh - k.pin, { fill: C.bright, stroke: INK, lw: 'fine' }); g.light(x - 0.17, k.pin, 0.1, k.xh - k.pin, 0.4);
      g.rect(x - 0.75, lo, 0.42, hi - lo, { fill: '#6d7480', stroke: INK, lw: 'fine' }); g.rect(x + 0.33, lo, 0.42, hi - lo, { fill: '#6d7480', stroke: INK, lw: 'fine' });
      g.rrect(x - bw / 2, k.pin - 0.36, bw, 0.72, 0.1, { fill: C.brass, stroke: INK, lw: 'fine' });
      if (g.px > 26) { g.circle(x, k.pin, 0.07, INK); g.circle(x, k.xh, 0.07, INK); }
    }
    // main bearings, weigh shaft, turning wheel at the aft end
    [158.3, 161.9, 165.3, 169.1, 173.1].forEach(function (x) { g.rect(x - 0.3, E.axis - 0.85, 0.6, 1.2, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rect(x - 0.12, E.axis + 0.35, 0.24, 0.16, { fill: C.brass, stroke: INK, lw: 'hair' }); });
    K.bar(g, [[158.6, -3.6], [173.4, -3.6]], 0.14, 'steel');
    if (!far) K.gear(g, 173.75, E.axis, 1.25, 40, S.state.ang, { color: 'steel', spokes: 6 });
  });
  S.emitter({ kind: 'steam', style: 'disc', alpha: 0.4, x: 162.2, y: -7.7, rate: 10, life: 1.2, size: 0.12, grow: 3, vel: [-0.4, 0.5], on: function (t) { var a = T.aT('slow'); return XS.loop(t, 15) < 0.06 || (a > 3 && a < 8) || (a > 32 && a < 36); }, minPx: 9, bbox: [160, -8, 164, -5.5], name: 'drain cocks' });
  S.emitter({ kind: 'drip', x: 163.6, y: -2.25, rate: 1, life: 0.6, minPx: 40, bbox: [163, -3.2, 164.2, -2.2] });
  /* engine-order telegraph receivers on the forward LP columns */
  T.teleAngle = function (ord) { return ord === 'FULL' ? -0.95 : ord === 'SLOW' ? -0.35 : 0; };
  S.mid({ z: 12, name: 'ER telegraphs', minPx: 10, bbox: [158.5, -7, 160, -5.6] }, function (g, t) {
    [158.95, 159.55].forEach(function (x) { var a = T.aT('slow'), ord = T.order(), an = 1.571 + T.teleAngle(ord), rep = 1.571 + T.teleAngle(a >= 0 && (a < 2.5 || (a >= 30 && a < 32)) ? (a < 2.5 ? 'FULL' : 'SLOW') : ord), ring = a >= 0 && (a < 2.5 || (a >= 30 && a < 32));
      g.circle(x + (ring ? 0.01 * sin(t * 70) : 0), -6.3, 0.24, { fill: '#f4f1e4', stroke: C.brass, lw: 2 }); g.line(x, -6.3, x + 0.2 * cos(an), -6.3 + 0.2 * sin(an), { stroke: '#c2332b', lw: 1.6 }); g.line(x, -6.3, x + 0.25 * cos(rep), -6.3 + 0.25 * sin(rep), { stroke: INK, lw: 1.3 }); g.line(x, -6.55, x, -7.2, { stroke: C.brass, lw: 2 }); });
    K.steeringWheel(g, 160.75, -6.9, 0.45, S.state.N * 0.08); K.steeringWheel(g, 161.6, -6.9, 0.45, -S.state.N * 0.08);
  });

  /* ======================= turbine room ======================= */
  S.back({ z: -60, name: 'turbine room', bbox: [177.7, -9, 195.2, 1] }, function (g) {
    var top = Y('F', 186) - 0.2;
    g.rect(177.78, DK.tank, 17.2, top - DK.tank, { fill: C.mach }); g.rect(177.78, DK.tank, 17.2, 1.4, { fill: '#cfc9b6' }); g.shade(177.78, top - 0.5, 17.2, 0.5, 0.14);
    g.rect(177.78, DK.tank, 17.2, 0.5, { fill: '#3a3840' }); g.rect(177.78, DK.tank + 0.5, 17.2, 0.07, { fill: '#4a4a56', stroke: INK, lw: 'hair' });
    // starboard main condenser beyond, with water boxes and circulating pipes
    g.rrect(183.3, -8.6, 6.4, 4.6, 0.7, { fill: '#9fb0a8', stroke: INK, lw: 'obj' }); g.rect(183.0, -8.3, 0.5, 4.0, { fill: '#7f9088', stroke: INK, lw: 'fine' }); g.rect(189.5, -8.3, 0.5, 4.0, { fill: '#7f9088', stroke: INK, lw: 'fine' });
    K.pipe(g, [[194.9, -7.5], [193.4, -7.5]], 0.74, { color: '#5f8f6a', flanges: true }); K.pipe(g, [[191.0, -7.2], [190.0, -7.2]], 0.74, { color: '#5f8f6a' }); K.pipe(g, [[183.0, -5.2], [182.0, -5.2], [182.0, top]], 0.74, { color: '#5f8f6a', flanges: true });
    // exhaust trunk from the engines, change-over valve chest, down to the turbine inlet and to the condenser
    K.pipe(g, [[177.8, -1.5], [180.7, -1.5]], 1.2, { color: '#b9c9d6' }); K.pipe(g, [[182.5, -2.2], [183.4, -2.2], [183.4, -3.5]], 1.2, { color: '#b9c9d6' }); K.pipe(g, [[181.6, -3.0], [181.6, -4.3], [183.3, -4.9]], 0.9, { color: '#9fb0c0' });
    g.rrect(180.6, -3.0, 2.0, 1.9, 0.3, { fill: C.enamel, stroke: INK, lw: 'obj' });
    // thrust block of the starboard wing shaft
    g.rect(178.4, -7.7, 2.7, 0.75, { fill: '#55685c', stroke: INK, lw: 'obj' }); g.rect(178.5, -7.0, 2.5, 0.75, { fill: '#6F8576', stroke: INK, lw: 'obj' });
    // workshop flat at G level
    g.rect(190.6, -1.85, 4.4, top + 1.85, { fill: '#ddd8c6' }); K.table(g, 191.0, -1.85, 1.8, { items: 'tools', color: 'oak', h: 0.9 }); g.rect(193.3, -1.85, 1.3, 0.8, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rect(193.4, -1.05, 1.1, 0.3, { fill: '#8a8f98', stroke: INK, lw: 'fine' });
    K.ladder(g, 190.9, DK.tank + 0.57, -1.85, { color: 'steel' });
    // hotwell tank, feed filters
    K.tank(g, 191.2, -5.2, 1.6, 1.5, { level: 0.6, color: 'steel' }); K.tank(g, 193.2, -5.2, 1.3, 1.5, { level: 0.4, color: 'steel' });
    T.lampRow(g, 178.5, 194.5, top - 0.5, 3.4);
  });
  S.back({ z: -8, name: 'turbine section', bbox: [182, -8.6, 191, -3.2] }, function (g) {
    var ax = TB.axis;
    // casing interior, exhaust mouth, rotor drum (hollow, cut), end wheels, shaft
    g.poly([183.2, ax - 2.35, 186.6, ax - 2.35, 186.6, ax - 2.6, 190.2, ax - 2.6, 190.2, ax + 2.6, 186.6, ax + 2.6, 186.6, ax + 2.35, 183.2, ax + 2.35], { fill: '#e6eef2' });
    g.ellipse(189.5, ax, 0.65, 1.7, { fill: '#2b3040', stroke: INK, lw: 'fine' });
    g.rect(182.2, ax - 0.35, 8.6, 0.7, { fill: '#8a8f98', stroke: INK, lw: 'fine' });
    /* rotor drum in three steps: as the steam expands aft the drum steps down and the blades grow from about 18 in to 25 in */
    var L3 = (TB.rx1 - TB.rx0) / 3; for (var sg = 0; sg < 3; sg++) { var rr = TB.drumR(sg * 3), xa = TB.rx0 + sg * L3; g.rect(xa, ax - rr, L3 + 0.01, 2 * rr, { cut: 'steel', lw: 'obj' }); g.rect(xa + 0.2, ax - rr + 0.2, L3 - 0.2, 2 * rr - 0.4, { fill: '#aeb6bf' }); }
    g.rect(TB.rx0 + 0.35, ax - 0.35, TB.rx1 - TB.rx0 - 0.7, 0.7, { fill: '#8a8f98', stroke: INK, lw: 'hair' });
    g.rect(183.5, ax - 1.2, 0.5, 2.4, { cut: 'steel', lw: 'fine' });                                                  // dummy (balance) piston
    // fixed blade rows (in the casing)
    for (var k = 0; k < 9; k++) { var x = TB.rx0 + 0.18 + k * 0.42, dr = TB.drumR(k), h = TB.bladeH(k, x); g.rect(x, ax + dr, 0.13, h, { fill: '#4a5262' }); g.rect(x, ax - dr - h, 0.13, h, { fill: '#4a5262' }); }
  });
  S.front({ z: 8, name: 'turbine casing', bbox: [182, -8.9, 191, -3] }, function (g) {
    var ax = TB.axis;
    // casing in two level steps (the drum steps down aft and the casing steps out), split at the horizontal joint
    [1, -1].forEach(function (sg) { g.poly([183.2, ax + sg * 2.35, 186.6, ax + sg * 2.35, 186.6, ax + sg * 2.6, 190.2, ax + sg * 2.6, 190.4, ax + sg * 2.6, 190.4, ax + sg * 2.82, 186.4, ax + sg * 2.82, 186.4, ax + sg * 2.57, 183.0, ax + sg * 2.57, 183.0, ax + sg * 0.5, 182.6, ax + sg * 0.5, 182.6, ax + sg * 0.36, 183.2, ax + sg * 0.36], { cut: 'iron', lw: 'obj' }); });
    
    g.rect(190.2, ax + 0.36, 0.2, 2.3, { cut: 'iron', lw: 'obj' }); g.rect(190.2, ax - 2.66, 0.2, 2.3, { cut: 'iron', lw: 'obj' });
    g.rect(182.4, ax - 0.75, 0.5, 0.4, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rect(190.4, ax - 0.75, 0.6, 0.4, { fill: '#55685c', stroke: INK, lw: 'fine' });
    g.rect(184.2, DK.tank + 0.5, 0.8, 0.55, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rect(188.2, DK.tank + 0.5, 0.8, 0.5, { fill: '#55685c', stroke: INK, lw: 'fine' });
  });
  S.mid({ z: 6, name: 'turbine blading', minPx: 4, bbox: [182, -8.6, 191, -3.2] }, function (g, t) {
    var ax = TB.axis, on = S.state.turb, c = g.ctx, k, sc = (S.state.angT * 0.17) % 0.16;
    for (k = 0; k < 9; k++) { var x = TB.rx0 + 0.02 + k * 0.42, dr = TB.drumR(k), h = TB.bladeH(k, x) - 0.02; g.rect(x, ax + dr, 0.14, h, { fill: C.copper }); g.rect(x, ax - dr - h, 0.14, h, { fill: C.copper });
      if (g.px > 16) { c.beginPath(); for (var y = sc; y < h - 0.05; y += 0.16) { c.moveTo(x, ax + dr + y); c.lineTo(x + 0.14, ax + dr + y + 0.05); c.moveTo(x, ax - dr - h + (h - y) - 0.05); c.lineTo(x + 0.14, ax - dr - h + (h - y)); } g.paint({ stroke: '#f2d9a0', lw: 'fine' }); } }
    // coupling bolts: two ticks crossing the shaft at Nt
    var cb = 0.3 * cos(S.state.angT); g.line(190.7, ax + cb, 190.9, ax + cb, { stroke: INK, lw: 'obj' }); g.line(190.7, ax - cb, 190.9, ax - cb, { stroke: INK, lw: 'obj' });
    if (on > 0.5 && g.px > 9) { K.pipeFlow(g, [[184.3, ax + 2.06], [188.6, ax + 2.2], [189.6, ax + 1.2]], { speed: 3.5, color: '#ffffff', size: 0.06, alpha: 0.8 }); K.pipeFlow(g, [[184.3, ax - 2.06], [188.6, ax - 2.2], [189.6, ax - 1.2]], { speed: 3.5, color: '#ffffff', size: 0.06, alpha: 0.8 }); K.pipeFlow(g, [[178, -1.5], [180.6, -1.5]], { speed: 4, color: '#ffffff', size: 0.08 }); K.pipeFlow(g, [[182.6, -2.2], [183.4, -2.2], [183.4, -3.6]], { speed: 4, color: '#ffffff', size: 0.08 }); }
    else if (g.px > 9) { K.pipeFlow(g, [[178, -1.5], [180.6, -1.5]], { speed: 3, color: '#ffffff', size: 0.08 }); K.pipeFlow(g, [[181.6, -3.0], [181.6, -4.3], [183.2, -4.85]], { speed: 3, color: '#ffffff', size: 0.08 }); }
    // change-over valve rod and index plate
    var ry = -2.6 + 1.1 * on; g.rect(181.5, ry, 0.2, 1.6, { fill: C.bright, stroke: INK, lw: 'fine' }); g.rect(181.2, ry + 1.5, 0.8, 0.22, { fill: C.brass, stroke: INK, lw: 'fine' });
    g.rect(180.75, -1.05, 1.7, 0.3, { fill: C.brass, stroke: INK, lw: 'hair' }); g.text(on > 0.5 ? 'TURBINE' : 'CONDENSER', 181.6, -0.9, { size: 0.18, fill: INK, align: 'center', baseline: 'middle', minPx: 5 });
    // thrust collars turning, air pumps bobbing, circulating pumps
    var c2 = g.ctx; c2.beginPath(); for (k = 0; k < 14; k++) { c2.moveTo(178.7 + k * 0.16, -7.1); c2.lineTo(178.7 + k * 0.16, -6.4); } g.paint({ stroke: INK, lw: 'fine' });
    var b = 0.25 * sin(t * 2.1); g.rect(179.6, -5.6, 0.7, 1.9, { fill: '#8fa094', stroke: INK, lw: 'fine' }); g.rect(180.5, -5.6, 0.7, 1.9, { fill: '#8fa094', stroke: INK, lw: 'fine' }); K.bar(g, [[179.95, -3.4 + b], [180.85, -3.4 - b]], 0.1, 'steel'); g.line(179.95, -3.4 + b, 179.95, -3.7, { stroke: C.bright, lw: 2 }); g.line(180.85, -3.4 - b, 180.85, -3.7, { stroke: C.bright, lw: 2 });
    K.pump(g, 191.9, -7.6, 0.6, { angle: t * 20 }); K.pump(g, 193.4, -7.6, 0.6, { angle: t * 20 + 1 });
    if (g.px > 9) K.pipeFlow(g, [[194.9, -7.5], [190, -7.3]], { speed: 2, color: '#bfe8c8', size: 0.07 });
  });
  /* starboard wing shaft from the engine to bulkhead M (it then runs in its own tunnel, out of the plane) */
  S.mid({ z: 4, name: 'wing shaft', bbox: [173.5, -7.2, 195.2, -6.3], minPx: 3 }, function (g) {
    var y = T.SHAFT.wingY; K.bar(g, [[174.3, E.axis], [177.2, y], [182.4, y]], 0.6, '#9aa2ac'); K.bar(g, [[190.5, y], [195, y]], 0.6, '#9aa2ac');
    if (g.px > 8) { var c = g.ctx, x, off = (S.state.ang / TAU * 1.2) % 1.2; c.beginPath(); for (x = 190.6 + off; x < 194.9; x += 1.2) { c.moveTo(x, y - 0.3); c.lineTo(x + 0.25, y + 0.3); } for (x = 174.6 + off; x < 178.2; x += 1.2) { c.moveTo(x, y - 0.35); c.lineTo(x + 0.25, y + 0.25); } g.paint({ stroke: '#fff', lw: 'obj' }); }
  });

  /* ======================= dynamo room ======================= */
  S.back({ z: -60, name: 'dynamo room', bbox: [195, -9, 214.4, -1.6] }, function (g) {
    g.rect(195.15, DK.tank, 19.04, 6.9, { fill: C.mach }); g.rect(195.15, DK.tank, 19.04, 1.2, { fill: '#cfc9b6' }); g.shade(195.15, -2.55, 19.04, 0.5, 0.14);
    [198.5, 206].forEach(function (x) { g.rect(x - 0.2, DK.tank, 6.4, 0.45, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rrect(x, DK.tank + 0.45, 2.6, 3.4, 0.25, { fill: '#3f6a4a', stroke: INK, lw: 'obj' }); g.light(x + 0.15, DK.tank + 0.6, 0.3, 3.0, 0.2);
      if (g.px > 8) { [0.45, 1.3, 2.15].forEach(function (dx) { g.rect(x + dx - 0.3, DK.tank + 3.85, 0.6, 0.5, { fill: '#3f6a4a', stroke: INK, lw: 'fine' }); g.circle(x + dx, DK.tank + 2.2, 0.28, { fill: '#2f4f38', stroke: INK, lw: 'hair' }); }); K.pipe(g, [[x + 1.3, DK.tank + 4.35], [x + 1.3, -2.4]], 0.25, { color: 'white', lagging: true }); } });
    // switchboard gallery at the after bulkhead
    g.rect(211.9, -4.36, 2.3, 0.07, { fill: '#6a6e78', stroke: INK, lw: 'hair' }); g.rect(212.8, -4.29, 1.2, 2.2, { fill: '#22242c', stroke: INK, lw: 'obj' });
    if (g.px > 9) { for (var i = 0; i < 3; i++) { K.gauge(g, 213.05 + i * 0.35, -2.5, 0.13, 0.4 + i * 0.15, {}); g.line(213.05 + i * 0.35, -3.2, 213.05 + i * 0.35, -3.6, { stroke: C.copper, lw: 2 }); g.rect(212.95 + i * 0.35, -4.0, 0.2, 0.25, { fill: C.copper, stroke: INK, lw: 'hair' }); }
      K.railing(g, 211.9, -4.29, 212.8, -4.29, { h: 0.9, posts: 0.9, color: 'brass' }); K.ladder(g, 212.15, DK.tank, -4.29, { color: 'steel' }); g.text('100 VOLTS', 213.4, -2.22, { size: 0.12, fill: C.brass, align: 'center', minPx: 5 }); }
    K.cable(g, [213.9, -2.1], [213.9, -1.9], 0, {}); g.rect(213.75, -2.1, 0.3, 0.3, { fill: '#6a6e78' });
    T.lampRow(g, 196, 213, -2.3, 3.2);
    [198.2, 205.7].forEach(function (x) { g.rect(x, DK.tank + 0.02, 6.6, 0.05, { fill: '#2a2c30' }); });                 /* rubber mats */
    if (g.px > 8) { g.rect(196.0, DK.tank, 1.6, 1.0, { fill: '#7a5a3a', stroke: INK, lw: 'fine' }); g.text('SPARES', 196.8, DK.tank + 0.55, { size: 0.16, fill: '#f0e0c0', align: 'center', minPx: 6 });
      g.rect(209.4, DK.tank + 1.2, 0.5, 0.7, { fill: '#c2332b', stroke: INK, lw: 'hair' }); g.text('DANGER 100 V', 209.65, DK.tank + 2.1, { size: 0.1, fill: '#c2332b', align: 'center', minPx: 6 }); }
  });
  S.mid({ z: 6, name: 'dynamos', bbox: [198, -9, 213, -4.5], minPx: 3 }, function (g, t) {
    [198.5, 206].forEach(function (x, i) { var cx = x + 4.4, cy = DK.tank + 1.9, a = S.state.angD * (i ? 1 : 1.02);
      g.circle(cx, cy, 1.3, { fill: '#22242c', stroke: INK, lw: 'obj' }); g.circle(cx, cy, 1.02, { fill: '#3a3d48', stroke: INK, lw: 'fine' });
      if (g.px > 10) { for (var k = 0; k < 8; k++) { var b = k * TAU / 8; g.rect(cx + 0.82 * cos(b) - 0.12, cy + 0.82 * sin(b) - 0.12, 0.24, 0.24, { fill: C.copper, stroke: INK, lw: 'hair' }); } }
      g.circle(cx, cy, 0.6, { fill: C.copper, stroke: INK, lw: 'fine' }); for (var q = 0; q < 3; q++) g.line(cx + 0.15 * cos(a + q * 2.09), cy + 0.15 * sin(a + q * 2.09), cx + 0.58 * cos(a + q * 2.09), cy + 0.58 * sin(a + q * 2.09), { stroke: '#f2d9a0', lw: 'fine' });
      K.flywheel(g, x + 2.95, cy, 0.95, a, { spokes: 6, color: '#3f6a4a' });
      if (g.px > 14) { for (var bq = 0; bq < 2; bq++) { var bx = cx + (bq ? 0.62 : -0.62), fl2 = XS.hash(Math.floor(t * 18), i * 2 + bq);   // brush sparkle on the commutator
          g.rect(bx - 0.06, cy - 0.12, 0.12, 0.24, { fill: '#2a2a30', stroke: INK, lw: 'hair' }); if (fl2 > 0.4) { g.circle(bx, cy + (fl2 - 0.7) * 0.3, 0.05 + 0.04 * fl2, { fill: fl2 > 0.75 ? '#ffffff' : '#bfe0ff' }); } } }
      if (g.px > 18) g.text('100 VOLTS', cx, cy + 1.5, { size: 0.18, fill: '#e8c36a', align: 'center', weight: 700, halo: '#22242c', minPx: 6 });
      // governor balls
      var gx = x + 0.4, sp = 0.3; g.line(gx, DK.tank + 3.85, gx, DK.tank + 4.7, { stroke: INK, lw: 'fine' }); g.circle(gx + sp * cos(a * 0.5), DK.tank + 4.5, 0.09, C.brass); g.circle(gx - sp * cos(a * 0.5), DK.tank + 4.5, 0.09, C.brass); });
  });

  /* ======================= centre shaft, tunnel, propellers, rudder ======================= */
  S.back({ z: -60, name: 'shaft tunnel', bbox: [214.2, -9, 248.2, -4.2] }, function (g) {
    // the tunnel is a watertight arched passage: dark steel round it, a curved roof, a grated walkway beside the shaft
    g.rect(214.35, DK.tank, 33.7, 4.45, { fill: '#4a4248' });
    g.path(function (c) { c.moveTo(214.35, DK.tank); c.lineTo(214.35, -6.0); c.bezierCurveTo(214.35, -4.75, 248.05, -4.75, 248.05, -6.0); c.lineTo(248.05, DK.tank); c.closePath(); }, { fill: '#c9c4b4', stroke: INK, lw: 'fine' });
    if (g.px > 8) { var c0 = g.ctx, ax; c0.beginPath(); for (ax = 215.5; ax < 248; ax += 1.8) { var ry = -6.0 + 0.95 * (1 - Math.pow((ax - 231.2) / 16.85, 2)); c0.moveTo(ax, ry); c0.lineTo(ax, ry - 0.25); } g.paint({ stroke: '#8a8478', lw: 'hair' }); }
    g.shade(214.35, -6.0, 33.7, 0.8, 0.12); g.rect(214.35, DK.tank, 33.7, 0.3, { fill: '#6a5a48' });
    g.rect(214.35, DK.tank + 0.3, 33.7, 0.12, { fill: '#8a8f98', stroke: INK, lw: 'hair' });
    if (g.px > 12) { var c1 = g.ctx, gx; c1.beginPath(); for (gx = 214.5; gx < 248; gx += 0.2) { c1.moveTo(gx, DK.tank + 0.3); c1.lineTo(gx, DK.tank + 0.42); } g.paint({ stroke: '#2a2e3a', lw: 'hair' }); }
    // escape trunk at the after end: a ladder up through the stores to the deck above
    g.rect(245.6, DK.tank + 0.3, 1.2, 4.3, { fill: '#dcd8cc', stroke: INK, lw: 'fine' }); if (g.px > 7) K.ladder(g, 246.2, DK.tank + 0.42, -4.3, { color: 'iron', w: 0.45 });
    if (g.px > 12) g.text('escape trunk', 246.2, -5.3, { size: 0.16, fill: '#4a4d5e', align: 'center', rot: 1.5708, minPx: 6 });
    if (g.px > 6) { for (var x = 218; x < 248; x += 7.5) { var y = T.ctrShaftY(x); g.poly([x - 0.6, DK.tank + 0.3, x + 0.6, DK.tank + 0.3, x + 0.35, y - 0.3, x - 0.35, y - 0.3], { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rect(x - 0.45, y - 0.45, 0.9, 0.9, { fill: '#6F8576', stroke: INK, lw: 'fine' }); g.rect(x - 0.1, y + 0.45, 0.2, 0.15, C.brass); g.rect(x - 0.05, y + 0.6, 0.1, 0.18, C.brass); g.circle(x, y + 0.82, 0.08, { fill: C.brass, stroke: INK, lw: 'hair' }); }
      T.lampRow(g, 216, 247, -5.0, 6); }
    g.rect(248.2, -7.6, 6.0, 1.0, { fill: '#8a8f98', stroke: INK, lw: 'fine' });                                       // stern tube
  });
  /* the centre shaft crosses the dynamo room on the centreline in a low guard: drawn ghosted so the generator sets beyond read whole */
  S.fx({ z: 1, name: 'centre shaft guard (dynamo room)', minPx: 4, bbox: [195, -7.6, 214.4, -4.8] }, function (g) {
    var ya = T.ctrShaftY(195.15), yb = T.ctrShaftY(214.2);
    // only two dashed hairlines: the shaft runs low on the centreline, behind the sets, and must not hide them
    g.line(195.15, ya - 0.3, 214.2, yb - 0.3, { stroke: 'rgba(74,77,94,0.5)', lw: 'hair', dash: [5, 4] }); g.line(195.15, ya + 0.3, 214.2, yb + 0.3, { stroke: 'rgba(74,77,94,0.5)', lw: 'hair', dash: [5, 4] });
  });
  S.mid({ z: 5, name: 'centre shaft', bbox: [190.4, -8, 257, -5.4], minPx: 3 }, function (g) {
    var x0 = Math.max(191, g.visX0(191)), x1 = Math.min(254.6, g.visX1(254.6)); if (x1 <= x0) return;
    var gh = function (xa, xb) { return xa < 214.2 && xb > 195.15; };
    [[x0, Math.min(x1, 195.15)], [Math.max(x0, 195.15), Math.min(x1, 214.2)], [Math.max(x0, 214.2), x1]].forEach(function (r, k) { if (r[1] <= r[0]) return; if (k === 1) return; K.bar(g, [[r[0], T.ctrShaftY(r[0])], [r[1], T.ctrShaftY(r[1])]], 0.6, 'steel'); g.alpha(1); });
    if (g.px > 8) { var c = g.ctx, x, off = (S.state.angT / TAU * 1.2) % 1.2; c.beginPath(); for (x = Math.floor(x0 / 1.2) * 1.2 + off; x < x1 - 0.3; x += 1.2) { if (x < x0 || (x > 195 && x < 214.3)) continue; var y = T.ctrShaftY(x); c.moveTo(x, y - 0.3); c.lineTo(x + 0.25, y + 0.3); } g.paint({ stroke: '#fff', lw: 'obj' });
      for (x = 198.6; x < 250; x += 7.6) if (x > 214.3) g.rect(x - 0.12, T.ctrShaftY(x) - 0.48, 0.24, 0.96, { fill: '#6d7480', stroke: INK, lw: 'fine' }); }
  });
  function prop(g, cx, cy, R, n, ang, bossR, col) {
    var k, a, h, behind;
    for (var pass = 0; pass < 2; pass++) { if (pass === 1) { g.rrect(cx - bossR * 0.9, cy - bossR, bossR * 1.8, bossR * 2, bossR * 0.5, { fill: XS.col.shade(col, -0.25), stroke: INK, lw: 'obj' }); g.poly([cx + bossR * 0.9, cy - bossR * 0.8, cx + bossR * 2.1, cy, cx + bossR * 0.9, cy + bossR * 0.8], { fill: XS.col.shade(col, -0.35), stroke: INK, lw: 'fine' }); }
      for (k = 0; k < n; k++) { a = ang + k * TAU / n; h = R * cos(a); behind = sin(a) < 0; if (behind !== (pass === 0)) continue;
        g.ellipse(cx + 0.12 * sin(a), cy + h * 0.52, 0.42 + 0.3 * Math.abs(sin(a)) * R / 3.5, Math.abs(h) * 0.5 + 0.12, { fill: behind ? XS.col.shade(col, -0.3) : col, stroke: INK, lw: 'fine' }); } }
  }
  S.mid({ z: 8, name: 'centre propeller', bbox: [254.3, -10.2, 258.8, -4.4] }, function (g) { g.rect(254.4, -7.65, 1.4, 0.7, { fill: '#8a8f98', stroke: INK, lw: 'fine' }); prop(g, 256.6, -7.3, 2.59, 3, S.state.angT, 0.5, '#b08a4a'); });
  S.fx({ z: 2, name: 'wing propeller (beyond)', bbox: [243, -10.4, 251.5, -2.8] }, function (g) {
    /* outboard of the starboard shell, so drawn as a ghost over the after-peak tank */
    g.alpha(0.42); g.poly([243.5, -6.0, 248.6, -6.15, 248.6, -7.05, 243.5, -7.4], { fill: C.anti, stroke: INK, lw: 'fine', dash: [4, 3] }); g.poly([247.6, -6.2, 248.3, -6.2, 248.9, -4.0, 248.4, -4.0], { fill: C.anti, stroke: INK, lw: 'fine', dash: [4, 3] });
    prop(g, 249.5, -6.6, 3.58, 3, -S.state.ang, 0.75, '#c09a52'); g.alpha(1);
    if (g.px > 14) g.text('wing propeller, outboard', 249.0, -9.75, { size: 0.3, fill: '#e8e0c8', align: 'center', minPx: 6, halo: '#4a4d5e' });
  });
  /* propeller wash: helical threads of bubbles trailing aft (advance per rev = speed / N) */
  S.under({ z: 2, name: 'prop wash', minPx: 5, bbox: [249, -10.5, 290, -2.5] }, function (g) {
    var pts = [], adv = Math.max(2, S.state.speed * 0.5144 / Math.max(0.2, S.state.N / 60)), k, d;
    for (k = 0; k < 3; k++) for (d = 0.5; d < 26; d += 0.55) pts.push(250.2 + d, -6.6 + 3.5 * cos(-S.state.ang + k * 2.094 + TAU * d / adv) * (1 - d / 60));
    for (k = 0; k < 4; k++) for (d = 0.5; d < 22; d += 0.6) pts.push(257.6 + d, -7.3 + 2.45 * cos(S.state.angT + k * 1.571 - TAU * d / (adv * S.state.N / Math.max(20, S.state.Nt))) * (1 - d / 70));
    g.dots(pts, 0.07, { fill: '#cfe9e6', alpha: 0.75 });
  });
  S.back({ z: 20, name: 'rudder', bbox: [258.9, -10.3, 264, 1.2] }, function (g) {
    g.poly([259.2, -10.1, 262.6, -10.1, 263.7, -8.4, 263.7, -2.6, 262.4, 0.4, 259.9, 0.9, 259.2, 0.9], { fill: '#6a2a24', stroke: INK, lw: 'obj' }); g.shade(261.5, -10.1, 2.2, 10.5, 0.14);
    g.rect(259.08, -10.1, 0.12, 11.0, { fill: '#cfe0e0' });                       /* the gap between sternpost and rudder */ g.poly([259.08, 0.25, 261.5, 0.25, 262.4, 0.4, 259.9, 0.9, 259.08, 0.9], { fill: C.hull });
    if (g.px > 6) { [-8.3, -6.4, -4.5, -2.6, -0.8].forEach(function (y) { g.line(259.1, y, 263.5, y, { stroke: INK, lw: 'hair' }); g.rect(258.7, y - 0.2, 0.8, 0.4, { fill: '#6a2f26', stroke: INK, lw: 'hair' }); });
      for (var i = 0; i < 6; i++) g.text(['XXXIV', 'XXXIII', 'XXXII', 'XXXI', 'XXX', 'XXIX'][i], 259.5, -0.25 - i * 0.3048, { size: 0.17, fill: '#fff', minPx: 4 }); }
  });
  S.floor('er0', 157.2, 177.3, -8.0, { label: 'the engine-room floor plates', wander: false });
});
