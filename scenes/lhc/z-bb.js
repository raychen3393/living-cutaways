/* LHC part — Section B–B fittings (dossier 2.9, Z17–Z23, M13): USA15 levels 0/1/2, the PX15 lifts, SDX1 access building
   with the airlock and token cabinet, SCX1 with the ATLAS control room, SX1 end-on, the shuttle stop and the fire post.
   The detector end-on and the UX15 B–B shell are in z-detector.js / main.js. Nav floors for B–B people are made here. */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, cap = L.cap, clamp = XS.clamp, sin = Math.sin, PI = Math.PI;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  var U0 = L.U0, UL = L.UL, F0 = UL[0], F1 = UL[1] + 0.5, F2 = UL[2];      // L1 walking level is the false floor, 0.5 m up
  L.BBF = { F0: F0, F1: F1, F2: F2 };
  /* r4: USA15 L1 rack rows run continuously (groups of four, aisles), leaving a work bay at 248.4–251.2 and the bench at 255 */
  var RX = L.u1racks = [], rx = 223.4, rk = 0;
  while (rx < 270.4) { if (!(rx > 247.9 && rx < 251.2) && !(rx > 253.9 && rx < 256.6)) { RX.push(rx); rk++; rx += 0.66; if (rk % 4 === 0) rx += 0.62; } else rx += 0.2; }

  /* =========================== USA15 level 0: cooling, power converters, dump units, batteries =========================== */
  S.back({ z: -30, name: 'USA15 L0', bbox: [222, F0 - 0.1, 284, UL[1] - 0.3] }, function (g) {
    var i, x;
    for (i = 0; i < 6; i++) {           // cooling skids: frame, pump, manifolds
      x = 224.6 + i * 2.55; g.rect(x, F0, 2.2, 0.18, st('#59616e'));
      K.pump(g, x + 0.6, F0 + 0.6, 0.4, { angle: 0 }); K.tank(g, x + 1.3, F0 + 0.18, 0.7, 1.4, { round: 'v', color: '#dfe3e6', level: 0, cut: null });
      K.pipe(g, [[x + 0.6, F0 + 1.0], [x + 0.6, F0 + 2.6], [x + 2.4, F0 + 2.6]], 0.12, { color: '#3d6fb0' });
      K.pipe(g, [[x + 1.65, F0 + 1.6], [x + 1.65, F0 + 3.0], [x + 2.4, F0 + 3.0]], 0.12, { color: '#3f9a4a' });
      if (g.px > 14) { K.gauge(g, x + 1.0, F0 + 1.9, 0.16, 0.45 + 0.08 * i); K.valve(g, x + 0.6, F0 + 2.1, 0.18); }
    }
    K.pipe(g, [[224, F0 + 2.6], [240, F0 + 2.6]], 0.22, { color: '#3d6fb0', flanges: true, every: 2.55 }); K.pipe(g, [[224, F0 + 3.0], [240, F0 + 3.0]], 0.22, { color: '#3f9a4a', flanges: true, every: 2.55 });
    if (g.px > 8 && g.px < 70) cap(g, 'detector cooling skids', 232, F0 + 3.6, 0.4);
    for (i = 0; i < 8; i++) {           // power converter cabinets, 2.2 m
      x = 242 + i * 1.25; g.rect(x, F0, 1.2, 2.2, st(i < 5 ? '#b7bcc2' : '#c9ced3')); g.shade(x + 0.95, F0, 0.25, 2.2, 0.12);
      if (g.px > 10) { g.rect(x + 0.15, F0 + 1.5, 0.5, 0.4, st('#2b3346', 'hair')); g.circle(x + 0.9, F0 + 1.7, 0.06, { fill: C.okG }); g.line(x + 0.6, F0 + 0.2, x + 0.6, F0 + 1.3, { stroke: INK, lw: 'hair' }); }
    }
    K.bar(g, [[252, F0 + 2.3], [252, F0 + 4.4], [222.4, F0 + 4.4]], 0.14, C.cu); K.bar(g, [[251.7, F0 + 2.3], [251.7, F0 + 4.15], [222.4, F0 + 4.15]], 0.14, '#b5642e');
    if (g.px > 8 && g.px < 70) { cap(g, 'toroid 20.5 kA · solenoid 7.73 kA converters', 247, F0 + 3.3, 0.36, { fit: 10 }); }
    g.rect(254, F0, 4, 2.6, st('#8a8d92')); for (i = 0; i < 5; i++) g.rect(254.3 + i * 0.72, F0 + 0.3, 0.55, 1.9, st('#6a6f78', 'hair'));
    if (g.px > 9) { cap(g, 'dump resistor + diodes', 256, F0 + 2.9, 0.3); K.sign(g, 255.2, F0 + 2.25, 1.6, 0.3, 'DANGER HV', { color: C.hvY, text: INK, size: 0.2 }); }
    g.rect(260, F0, 8, 3.4, { fill: '#c5cbbd' }); g.rect(260, F0, 0.15, 3.4, st('#8a8d92'));
    for (i = 0; i < 4; i++) { x = 260.6 + i * 1.85; for (var j = 0; j < 4; j++) { g.rect(x, F0 + 0.15 + j * 0.7, 1.5, 0.12, st('#8a8d92', 'hair')); g.rect(x + 0.05, F0 + 0.27 + j * 0.7, 1.4, 0.4, { fill: '#2a2e36' }); } }
    if (g.px > 8 && g.px < 70) cap(g, 'UPS batteries', 264, F0 + 3.0, 0.34);
    g.rect(269.2, F0, 1.0, 2.1, st('#9aa38f')); if (g.px > 12) cap(g, 'SAFE ROOM', 269.7, F0 + 2.3, 0.14);
    if (g.px > 12) { K.sign(g, 236.6, F0 + 1.2, 0.4, 0.5, '✚', { color: C.okG, text: '#fff', size: 0.3 }); g.rect(241.2, F0 + 0.4, 0.22, 0.55, st(C.red, 'hair')); g.rect(259.4, F0 + 0.4, 0.22, 0.55, st(C.red, 'hair')); }
  });
  /* =========================== USA15 level 1: counting rooms =========================== */
  S.back({ z: -30, name: 'USA15 L1', bbox: [222, UL[1] - 0.1, 284, UL[2] - 0.3] }, function (g) {
    var i, x, y0 = UL[1];
    g.rect(U0, y0, 50.8, 0.5, { fill: '#7d8791' }); g.rect(U0, F1 - 0.04, 50.8, 0.04, st('#c9ced3'));
    if (g.px > 6) { for (x = U0 + 0.6; x < 272.8; x += 0.6) g.line(x, y0, x, F1, { stroke: '#59616e', lw: 'hair' }); for (x = U0 + 0.4; x < 272; x += 1.1) g.circle(x, y0 + 0.22, 0.12, { fill: ['#2bb5c9', C.hvO, '#3d4654'][Math.floor(x) % 3] }); }
    for (i = 0; i < RX.length; i++) K.rack(g, RX[i], F1, 0.6, 2.2, { seed: 300 + i, rate: 1.5 });
    K.pipe(g, [[U0, UL[2] - 1.0], [272.6, UL[2] - 1.0]], 0.18, { color: '#3d6fb0', flanges: true, every: 4 }); K.pipe(g, [[U0, UL[2] - 1.3], [272.6, UL[2] - 1.3]], 0.18, { color: '#3d6fb0' });
    g.rect(U0, UL[2] - 0.75, 50.6, 0.08, st('#59616e', 'hair')); g.rect(U0, UL[2] - 0.67, 50.6, 0.18, { fill: '#2bb5c9', alpha: 0.6 });
    if (g.px > 18) { K.table(g, 255.2, F1, 1.0, { items: 'instruments', h: 0.9 }); K.sign(g, 236.4, F1 + 2.32, 1.5, 0.22, 'DO NOT POWER CYCLE', { color: '#fff', text: C.red, size: 0.12 }); }
    if (g.px > 8 && g.px < 70) cap(g, 'counting rooms: trigger, calorimeter and muon readout · about 100 racks', 247, UL[2] - 1.7, 0.36, { fit: 40 });
  });
  /* =========================== USA15 level 2: ventilation, muon gas, visitor walkway =========================== */
  S.back({ z: -30, name: 'USA15 L2', bbox: [222, UL[2] - 0.1, 284, L.UC] }, function (g) {
    var i, x, y0 = UL[2];
    for (i = 0; i < 3; i++) { x = 224 + i * 3; g.rect(x, y0, 2.6, 2.3, st('#c9ced3')); K.fan(g, x + 1.3, y0 + 1.3, 0.7, 0.3 * i, { blades: 6, guard: true }); }
    K.duct(g, [[224, y0 + 3.0], [272.4, y0 + 3.0]], 0.6, { color: '#aeb6bb' });
    for (i = 0; i < 8; i++) {
      x = 238 + i * 2.1; g.rect(x, y0, 1.8, 2.2, st('#dfe3e6'));
      if (g.px > 9) for (var j = 0; j < 4; j++) { g.rect(x + 0.2 + j * 0.38, y0 + 1.1, 0.12, 0.8, st('#e9f4f7', 'hair')); g.circle(x + 0.26 + j * 0.38, y0 + 1.25 + 0.15 * j, 0.05, { fill: C.okG }); }
      if (g.px > 9) { g.rect(x + 0.2, y0 + 0.3, 1.4, 0.5, st('#bfe0ee', 'hair')); }
    }
    if (g.px > 8 && g.px < 70) cap(g, 'muon chamber gas racks: flowmeters and bubblers', 246.4, y0 + 2.55, 0.34, { fit: 16 });
    for (i = 0; i < 6; i++) K.rack(g, 257.5 + i * 0.66, y0, 0.6, 2.2, { seed: 400 + i });
    g.rect(U0, y0, 50.8, 0.1, { fill: C.hvY }); K.railing(g, U0, y0 + 0.1, 272.6, y0 + 0.1, { h: 1.0, posts: 2.0, color: C.hvY, rails: 2 });
    if (g.px > 10) { K.sign(g, 225.2, y0 + 1.6, 1.6, 0.35, '→ UX15 balcony', { color: C.okG, text: '#fff', size: 0.2 }); }
  });
  /* lift shaft PX15: risers, stair tower ghost, landing doors, machine room */
  S.back({ z: -31, name: 'PX15 well', bbox: [271, F0 - 0.5, 281, 14] }, function (g) {
    var y, c = g.ctx;
    g.rect(275.2, F0, 0.6, -F0, { fill: '#b6b3a8' });
    // r3: emergency stair tower (flights of 3 m rise, landings, handrails) and cable ladders with rungs
    g.rect(279.15, F0, 1.4, -F0, { fill: '#c7c2b2' });
    if (g.px > 3) { var fl, k2; for (y = F0, fl = 0; y < -0.2; y += 3, fl++) { var xa = fl % 2 ? 280.45 : 279.25, xb = fl % 2 ? 279.25 : 280.45, y2 = Math.min(y + 3, 0);
        g.line(xa, y, xb, y2, { stroke: '#7d8791', lw: 'obj' }); g.rect(279.15, y2 - 0.08, 1.4, 0.08, st('#7d8791', 'hair'));
        if (g.px > 9) { c.beginPath(); for (k2 = 1; k2 < 10; k2++) { var tx = xa + (xb - xa) * k2 / 10, ty = y + (y2 - y) * k2 / 10; c.moveTo(tx, ty); c.lineTo(tx + (xb > xa ? -0.12 : 0.12), ty); } g.paint({ stroke: '#59616e', lw: 'hair' }); g.line(xa, y + 0.9, xb, y2 + 0.9, { stroke: C.hvY, lw: 'fine' }); if (g.px > 14 && fl % 3 === 2) cap(g, 'landing · ' + Math.round(-y2) + ' m', 279.85, y2 + 0.25, 0.13, { minPx: 6 }); } }
      }
    if (g.px > 10) { c.beginPath(); for (y = F0; y < 0; y += 0.3) { c.moveTo(271.62, y); c.lineTo(272.55, y); } g.paint({ stroke: '#8a9199', lw: 'hair' }); }
    [271.7, 272.0, 272.3].forEach(function (x, k) { g.rect(x, F0, 0.18, -F0, { fill: ['#3d4654', '#3d6fb0', '#c9ced3'][k] }); });
    [F0, F1, F2, 0].forEach(function (fy) { g.rect(272.95, fy, 0.12, 2.3, { fill: '#59616e' }); g.rect(275.85, fy, 0.12, 2.6, { fill: '#59616e' }); });
    if (g.px > 5) for (y = -10; y > F0; y -= 10) cap(g, (-y) + ' m', 276.5, y, 0.6, { alpha: 0.7, minPx: 6 });
    // machine room above the shaft with the two winding machines
    g.rect(271.5, 9.2, 9.1, 3.8, { fill: '#d6dbd2' }); g.shade(271.5, 12.5, 9.1, 0.5, 0.16);
    [274, 277.5].forEach(function (x) { g.rect(x - 0.9, 9.2, 1.8, 0.9, st('#3d6a9a')); g.circle(x, 10.6, 0.55, st('#8a8d92')); g.circle(x, 10.6, 0.12, { fill: INK }); });
    if (g.px > 8) cap(g, 'lift machine room', 276, 12.4, 0.36);
  });

  /* =========================== nav: USA15 and SDX1 floors, the personnel lift =========================== */
  S.floor('u0', 222.6, 272.8, F0, { label: 'USA15 level 0' });
  S.floor('u1', 222.6, 272.8, F1, { label: 'the counting rooms' });
  S.floor('u2', 222.6, 272.8, F2, { label: 'USA15 level 2' });
  S.floor('sdx', 262.6, 273, 0, { label: 'SDX1 access hall' });
  var LIFT = L.px15 = S.lift({ id: 'px15', x: 274, w: 1.8, h: 2.3, floors: ['u0', 'u1', 'u2', 'sdx'], side: -1, speed: 1.6, patrol: true, patrolWait: 8, top: 9.2, color: '#c9ced3' });
  /* the goods lift: drawn here, driven by a closed-form timetable (the visitors' story S6 rides it in access mode) */
  L.goodsY = function (t) { return XS.seq(t % 200, [[0, 0], [14, 0], [14 + 76 / 1.0, F2, 'inOut'], [110, F2], [120, F0, 'inOut'], [140, F0], [140 + 88.5 / 1.6, 0, 'inOut'], [200, 0]]); };
  L.goods = S.frame(function (t) { return [277.5, L.goodsY(t), 0]; }, { bbox: [276, F0 - 0.5, 279, 3.2] });
  S.mid({ z: 40, name: 'goods lift', bbox: [271, F0 - 0.5, 281, 10] }, function (g, t) {
    var y = L.goodsY(t);
    g.line(276.6, y + 2.8, 276.6, 9.2, { stroke: INK, lw: 'hair' }); g.line(278.4, y + 2.8, 278.4, 9.2, { stroke: INK, lw: 'hair' });
    K.liftCar(g, 276, y, 3, 2.8, { color: '#b7bcc2', door: 0 });
    if (g.px > 14) { g.rect(277.1, y + 2.85, 0.8, 0.3, st('#10203a', 'hair')); cap(g, Math.round(-y) + ' m', 277.5, y + 3.0, 0.2, { fill: '#ffb300', font: 'mono' }); }
  });

  /* =========================== SDX1 access building =========================== */
  S.back({ z: -40, name: 'SDX1 interior', bbox: [261, -0.5, 291, 13.5] }, function (g) {
    K.room(g, 262, 0, 9.5, 4.5, { wall: '#e8e6dc', floor: '#8a8d92', ceil: 0.4 }); K.room(g, 280.6, 0, 9.4, 4.5, { wall: '#e8e6dc', floor: '#8a8d92', ceil: 0.4 });
    K.room(g, 262, 4.9, 28, 3.9, { wall: '#dfe3e6', floor: '#7d8791', ceil: 0.4 }); K.room(g, 271.5, 0, 9.1, 4.5, { wall: '#d9ddd4', floor: '#8a8d92', ceil: 0.4 }); if (g.px > 9) cap(g, 'lift lobby · 80 m down to USA15', 276, 4.05, 0.18);
    // guard desk, MAD roll door, helmet shelves, dosimeter rack
    K.table(g, 262.4, 0, 1.4, { items: 'papers', h: 0.95 }); K.screen(g, 262.6, 0.98, 0.6, 0.4, { kind: 'text', seed: 4 });
    g.rect(264, 0, 2.5, 2.7, st('#b7bcc2')); if (g.px > 6) for (var y = 0.2; y < 2.6; y += 0.18) g.line(264, y, 266.5, y, { stroke: '#8a8d92', lw: 'hair' }); if (g.px > 10) cap(g, 'MAD', 265.25, 2.9, 0.25, { weight: 700 });
    K.shelf(g, 266.7, 2.4, 0.9, 1.1, { rows: 2, goods: 'boxes' });
    if (g.px > 9) { var k; for (k = 0; k < 5; k++) { g.sector(266.85 + k * 0.17, 2.93, 0.08, 0, PI, st('#f4f4f0', 'hair')); g.sector(266.85 + k * 0.17, 3.48, 0.08, 0, PI, st(C.hvY, 'hair')); } }
    g.rect(266.75, 0.9, 0.8, 1.2, st('#dfe3e6', 'hair')); if (g.px > 12) for (k = 0; k < 12; k++) g.rect(266.8 + (k % 4) * 0.18, 1.0 + Math.floor(k / 4) * 0.35, 0.1, 0.22, { fill: '#f4f4f0', stroke: INK, lw: 'hair' });
    g.rect(270.2, 0.8, 1.1, 1.7, st('#8a8d92')); if (g.px > 10) cap(g, 'TOKENS', 270.75, 2.65, 0.2, { weight: 700 });
    // right lobby: self-rescue masks, whiteboard, notice
    g.rect(281.2, 1.0, 1.6, 1.2, st('#dfe3e6')); if (g.px > 10) for (k = 0; k < 8; k++) g.rect(281.3 + (k % 4) * 0.38, 1.1 + Math.floor(k / 4) * 0.55, 0.3, 0.42, st(C.hvY, 'hair'));
    g.rect(283.4, 1.2, 3.4, 1.6, st('#f8f8f4')); if (g.px > 12) { cap(g, "TODAY'S ACCESS", 285.1, 2.6, 0.2, { weight: 700 }); for (k = 0; k < 5; k++) g.line(283.7, 2.3 - k * 0.22, 283.7 + 1.6 + XS.hash(k, 4) * 1.3, 2.3 - k * 0.22, { stroke: '#3d6fb0', lw: 'hair' }); }
    K.bench(g, 287.4, 0, 1.6); g.rect(289.3, 0, 0.7, 2.2, { fill: '#6a665e' });
    // upper floor: surface racks and ventilation
    for (k = 0; k < 10; k++) K.rack(g, 263 + k * 0.7, 4.9, 0.6, 2.1, { seed: 500 + k });
    K.duct(g, [[281, 8.1], [289.8, 8.1]], 0.5, { color: '#aeb6bb' }); g.rect(283, 4.9, 3, 2.2, st('#c9ced3')); K.fan(g, 284.5, 6.0, 0.7, 0, { blades: 5, guard: true });
    g.rect(280.6, 9.2, 9.4, 3.8, { fill: '#d2d6cc' });
  });
  S.front({ name: 'cut: SDX1', bbox: [261, -0.6, 291, 13.6] }, function (g) {
    var W = function (x, y, w, h) { g.rect(x, y, w, h, { cut: 'concrete', lw: 'obj' }); };
    W(261.6, 2.4, 0.4, 10.6); W(290, 2.4, 0.4, 10.6); W(261.6, 4.5, 10, 0.4); W(280.6, 4.5, 9.8, 0.4); W(271.3, 8.8, 19.1, 0.4); W(261.6, 8.8, 9.7, 0.4); W(261.2, 13, 29.6, 0.4);
    W(261.6, -0.5, 10, 0.5); W(280.6, -0.5, 9.8, 0.5);
    W(271.1, 4.5, 0.4, 4.3); W(280.6, 4.9, 0.4, 3.9);
  });
  /* PAD airlock (lamps follow the access mode), token cabinet (red keys = tokens IN the cabinet) */
  S.mid({ z: 20, name: 'PAD + token cabinet', bbox: [267.2, 0, 271.5, 3], minPx: 4 }, function (g, t) {
    var s = S.state, beam = s.mode === 0;
    g.rect(267.5, 0, 1.2, 2.3, { fill: '#bfe3ee', alpha: 0.45 }); g.rect(267.5, 0, 1.2, 2.3, { stroke: INK, lw: 'fine' }); g.ellipse(268.1, 2.3, 0.6, 0.12, st('#8a8d92', 'hair'));
    g.rect(268.8, 0, 0.15, 1.4, st('#59616e', 'hair')); g.rect(268.75, 1.3, 0.25, 0.18, st('#2b3346', 'hair'));
    g.circle(268.1, 2.55, 0.1, { fill: beam ? C.red : C.okG }); if (g.px > 16) { cap(g, beam ? 'UX15 ✕' : 'UX15 ✓', 268.1, 2.8, 0.12, { fill: beam ? C.red : C.okG, weight: 700 }); }
    if (g.px > 7) {
      var n = L.NTOK - s.tok, k, pts = [];
      for (k = 0; k < 40; k++) if (k < Math.round(n / L.NTOK * 40)) pts.push(270.32 + (k % 8) * 0.12, 1.0 + Math.floor(k / 8) * 0.27);
      var hk = []; for (k = 0; k < 40; k++) hk.push(270.32 + (k % 8) * 0.12, 1.0 + Math.floor(k / 8) * 0.27); g.dots(hk, 0.04, { fill: '#59616e' }); g.dots(pts, 0.04, { fill: C.okG }); if (g.px > 16) cap(g, s.tok ? (L.NTOK - s.tok) + ' in · ' + s.tok + ' out' : 'all tokens in', 270.75, 0.62, 0.1, { weight: 700, fill: s.tok ? C.red : C.okG });
      g.circle(270.75, 2.35, 0.08, { fill: s.permit ? C.okG : C.red });
    }
  });

  /* =========================== SCX1 and the ATLAS control room =========================== */
  var CR = L.CR = { x0: 170, x1: 190, f1: 4.6, f2: 8.2, h: 11 };
  S.back({ z: -40, name: 'SCX1 interior', bbox: [165, -0.5, 191, 12] }, function (g) {
    K.room(g, 170, 0, 20, 4.2, { wall: '#dfe2dc', floor: '#5d6670', ceil: 0.5 });
    K.room(g, 170, 4.6, 20, 3.2, { wall: '#ece6d6', floor: 'timber', ceil: 0.4 }); K.room(g, 170, 8.2, 20, 2.8, { wall: '#d6dbd2', floor: '#7d8791', ceil: 0.4 });
    // video wall: six panels across the far wall (content is dynamic, see below)
    g.rect(172.8, 2.15, 16.4, 1.75, st('#1b2230', 'obj'));
    // raised back platform, sofa, cabinet, clock, whiteboard
    g.rect(170.4, 0, 19.2, 0.3, st('#6f767e')); K.bench(g, 171, 0.3, 1.6, { back: true }); g.rect(171, 0.75, 1.6, 0.35, { fill: '#8a4b3a' });
    g.rect(188.8, 0.3, 0.9, 1.5, st('#dfe3e6')); if (g.px > 14) { K.bottles(g, 188.9, 1.8, 0.7); }
    K.clock(g, 171.8, 3.35, 0.28); g.rect(170.6, 1.4, 1.6, 0.6, st('#f8f8f4', 'hair')); if (g.px > 14) for (var k = 0; k < 4; k++) g.line(170.75, 1.85 - k * 0.12, 171.4 + XS.hash(k, 9) * 0.7, 1.85 - k * 0.12, { stroke: '#3d6fb0', lw: 'hair' });
    // back arc of desks (on the platform) and front arc
    [173.4, 175.6, 177.8, 180.0, 182.2, 184.4, 186.6].forEach(function (x, i) { K.table(g, x, 0.3, 1.7, { h: 0.74 }); for (var j = 0; j < 3; j++) K.screen(g, x + 0.1 + j * 0.52, 1.06, 0.48, 0.34, { kind: ['graph', 'lines', 'text', 'map'][(i + j) % 4], seed: i * 3 + j }); });
    // meeting room (first floor) with a video conference; plant room (second floor)
    K.table(g, 175, 4.6, 6, { items: 'papers' }); K.screen(g, 182.4, 5.5, 2.4, 1.4, { kind: 'text', seed: 77 }); g.rect(183.4, 4.6, 0.2, 0.9, { fill: '#59616e' });
    K.shelf(g, 186.4, 4.6, 1.6, 2.2, { goods: 'files' });
    g.rect(171, 8.2, 5, 2.2, st('#c9ced3')); K.fan(g, 173.5, 9.3, 0.8, 0, { blades: 6, guard: true }); K.duct(g, [[176, 9.8], [189.5, 9.8]], 0.6, { color: '#aeb6bb' }); K.pump(g, 180, 8.7, 0.45, {}); K.tank(g, 183, 8.2, 1.4, 1.8, { round: 'v', color: '#dfe3e6', level: 0, cut: null });
    // visitor gallery outside the glass wall
    g.rect(165.6, 0, 4.4, 3.2, { fill: '#e8e3d2' }); g.rect(165.6, 3.2, 4.4, 0.25, st('#8a8d92'));
    if (g.px > 8) cap(g, 'visitor gallery', 167.8, 2.8, 0.3);
  });
  S.front({ name: 'cut: SCX1', bbox: [165, -0.6, 191, 12] }, function (g) {
    var W = function (x, y, w, h) { g.rect(x, y, w, h, { cut: 'concrete', lw: 'obj' }); };
    W(169.7, 4.2, 0.3, 6.8); W(190, 2.3, 0.3, 8.7); W(169.7, 4.2, 20.6, 0.4); W(169.7, 7.8, 20.6, 0.4); W(169.4, 11, 21.2, 0.4); W(165.6, -0.5, 24.7, 0.5);
    g.rect(169.8, 0, 0.12, 4.2, { fill: '#bfe3ee', stroke: INK, lw: 'fine' }); g.rect(165.4, 3.45, 4.6, 0.2, { cut: 'steel', lw: 'fine' });
  });
  /* front desk arc: drawn in mid below the people so the front shifters sit at it */
  S.mid({ z: 30, name: 'control room front desks', bbox: [175, 0, 190, 1.6] }, function (g) {
    var x, i; for (i = 0; i < 5; i++) { x = 176.4 + i * 2.5; K.table(g, x, 0, 1.8, { h: 0.76 }); if (g.px > 5) for (var j = 0; j < 3; j++) g.rect(x + 0.15 + j * 0.53, 0.8, 0.46, 0.32, st(j === 1 ? '#203a5c' : '#2b4a6c', 'hair')); }
  });
  /* the video wall: status wheel, an event tile, luminosity, LHC page one */
  S.mid({ z: 3, name: 'video wall', bbox: [172.8, 2.1, 189.2, 4], minPx: 3 }, function (g, t) {
    var s = S.state, x0 = 173, w = 2.6, k, ready = s.stable && S.t - s.evT > -99;
    for (k = 0; k < 6; k++) g.rect(x0 + k * 2.7, 2.3, w, 1.45, { fill: '#0f1722' });
    // 1: detector status wheel: amber in standby, green once stable beams are declared
    for (k = 0; k < 8; k++) g.sector(x0 + 1.3, 3.02, 0.62, k * PI / 4, (k + 0.9) * PI / 4, { fill: s.stable ? C.okG : (s.mode ? '#59616e' : '#e8a020') });
    g.circle(x0 + 1.3, 3.02, 0.25, { fill: '#0f1722' });
    // 2: event tile
    var ev = L.event ? L.event(s.evN) : null, cx = x0 + 2.7 + 1.3;
    g.circle(cx, 3.02, 0.6, { stroke: '#3a5c7c', lw: 'hair' });
    if (s.stable && ev && ev.tr) for (k = 0; k < Math.min(14, ev.tr.length); k++) { var a = ev.tr[k].phi, rr = ev.tr[k].col ? 0.58 : 0.3; g.line(cx, 3.02, cx + rr * Math.cos(a), 3.02 + rr * Math.sin(a), { stroke: ev.tr[k].col || '#9fd0ff', lw: 'hair' }); }
    // 3-4: luminosity and beam-energy history (last 75 s), with axes, grid, filled area and the live value
    var h = s.hist, n = h.length;
    [[x0 + 5.4, 3, 2.4, '#f2d21d', 'LUMINOSITY', s.lumi.toFixed(2) + ' ×10³⁴'], [x0 + 8.1, 0, 7000, '#9fd0ff', 'BEAM ENERGY', Math.round(s.E) + ' GeV']].forEach(function (P) {
      var px0 = P[0] + 0.32, py0 = 2.45, pw = 2.15, ph = 0.95, c = g.ctx, q;
      g.line(px0, py0, px0 + pw, py0, { stroke: '#6f8aa8', lw: 'hair' }); g.line(px0, py0, px0, py0 + ph, { stroke: '#6f8aa8', lw: 'hair' });
      if (g.px > 14) for (q = 1; q < 4; q++) g.line(px0, py0 + q * ph / 4, px0 + pw, py0 + q * ph / 4, { stroke: '#24364d', lw: 'hair' });
      if (n > 1) {
        c.beginPath(); c.moveTo(px0, py0); for (q = 0; q < n; q++) c.lineTo(px0 + q / 149 * pw, py0 + clamp(h[q][P[1]] / P[2], 0, 1) * ph); c.lineTo(px0 + (n - 1) / 149 * pw, py0); c.closePath(); g.paint({ fill: P[3], alpha: 0.28 });
        c.beginPath(); for (q = 0; q < n; q++) c[q ? 'lineTo' : 'moveTo'](px0 + q / 149 * pw, py0 + clamp(h[q][P[1]] / P[2], 0, 1) * ph); g.paint({ stroke: P[3], lw: 'fine' });
        g.circle(px0 + (n - 1) / 149 * pw, py0 + clamp(h[n - 1][P[1]] / P[2], 0, 1) * ph, 0.04, { fill: P[3] });
      }
      cap(g, P[4], P[0] + 0.32, 3.6, 0.11, { fill: '#bcd0ea', align: 'left', minPx: 5, font: 'mono' }); cap(g, P[5], P[0] + 2.5, 3.6, 0.11, { fill: P[3], align: 'right', minPx: 5, font: 'mono' });
      if (g.px > 30) { cap(g, '−75 s', px0, 2.37, 0.07, { fill: '#6f8aa8', minPx: 5, font: 'mono' }); cap(g, 'now', px0 + pw, 2.37, 0.07, { fill: '#6f8aa8', minPx: 5, font: 'mono' }); }
    });
    // 5-6: LHC status strip
    g.rect(x0 + 10.8, 2.3, 5.3, 1.45, { fill: '#10203a' }); cap(g, s.banner, x0 + 13.45, 3.3, 0.32, { fill: '#fff6d8', fit: 5, weight: 700, font: 'mono', minPx: 4 });
    cap(g, Math.round(s.E) + ' GeV', x0 + 13.45, 2.75, 0.28, { fill: '#bcd0ea', font: 'mono', minPx: 4 });
    if (g.px > 12) { g.rect(181.3, 1.12, 0.3, 0.2, { fill: '#c8322c', stroke: INK, lw: 'hair' }); g.rect(181.25, 1.32, 0.4, 0.04, { fill: '#bfe3ee' }); }
  });

  /* =========================== SX1 end-on, shuttle stop, fire post =========================== */
  S.back({ z: -42, name: 'SX1 end-on', bbox: [192, -0.5, 218, 21] }, function (g) {
    g.rect(193, 0, 24, 18, { fill: '#e9e3cf' }); g.shade(193, 17.2, 24, 0.8, 0.16); g.poly([193, 18, 205, 20, 217, 18], { fill: '#e2dcc6' });
    g.rect(201, 0, 8, 9, st('#c9c3ad')); if (g.px > 4) for (var y = 0.5; y < 9; y += 0.5) g.line(201, y, 209, y, { stroke: '#b0a991', lw: 'hair' });
    g.rect(193, 15.2, 24, 1.0, st(C.jack)); g.rect(193, 14.6, 24, 0.5, { fill: '#c29216', alpha: 0.5 }); g.rect(203.6, 14.6, 2.2, 0.7, st('#59616e'));
    g.line(204.7, 14.6, 204.7, 6, { stroke: INK, lw: 'fine' }); g.rect(204.2, 5.4, 1.0, 0.6, st(C.jack));
    g.rect(193, 13.2, 24, 0.3, st('#59616e'));
    if (g.px > 6) cap(g, 'SX1 seen end-on: the two 140 t crane bridges span the 24 m hall', 205, 17, 0.6, { fit: 22 });
  });
  S.front({ name: 'cut: SX1 end-on', bbox: [192, -0.6, 218, 21] }, function (g) {
    g.poly([192.6, 0, 193, 0, 193, 18, 205, 20, 217, 18, 217, 0, 217.4, 0, 217.4, 18.3, 205, 20.4, 192.6, 18.3], { cut: 'steel', lw: 'obj' });
    g.rect(192.6, -0.5, 3.4, 0.5, { cut: 'concrete', lw: 'obj' }); g.rect(214, -0.5, 3.4, 0.5, { cut: 'concrete', lw: 'obj' });
  });
  S.mid({ z: 4, name: 'SX1 end-on shield beams', bbox: [195, -0.6, 215, 1.3] }, function (g) {
    var sh = S.state.shield; if (sh < 0.02) return; var w = 18 * sh;
    g.rect(196, -0.4, w, 1.2, st('#bdb9ae', 'obj')); if (g.px > 5) for (var x = 196 + 1.5; x < 196 + w; x += 1.5) g.line(x, -0.4, x, 0.8, { stroke: INK, lw: 'hair' });
  });
  S.back({ z: -20, name: 'shuttle stop + parking', bbox: [220, -0.5, 260, 7] }, function (g) {
    g.rect(222, -0.2, 36, 0.2, { fill: '#59616e' });
    g.rect(228, 0, 0.12, 2.6, { fill: '#59616e' }); g.rect(231.4, 0, 0.12, 2.6, { fill: '#59616e' }); g.rect(227.8, 2.6, 4, 0.18, st('#3d6a9a')); g.rect(228.2, 0, 3, 2.4, { fill: '#bfe3ee', alpha: 0.35 });
    K.bench(g, 228.6, 0, 1.8); K.sign(g, 232.2, 2.2, 1.2, 0.6, 'SHUTTLE', { color: '#3d6a9a', text: '#fff', size: 0.25 }); g.rect(232.75, 0, 0.1, 2.2, { fill: '#59616e' });
    for (var i = 0; i < 6; i++) { var x = 244 + i * 0.9; K.wheel(g, x, 0.35, 0.33, 0, { spokes: 8 }); g.line(x - 0.35, 0.35, x + 0.2, 0.9, { stroke: ['#d4322c', '#3d6a9a', '#2f4a3c', '#e9b92b', '#59616e', '#c97a3a'][i], lw: 'obj' }); }
    g.rect(243.6, 0, 5.8, 0.08, st('#8a8d92', 'hair'));
    K.lamp(g, 238, 4.6, { type: 'street', h: 4.6, on: false }); K.tree(g, 252, 0, 6, { type: 'round', seed: 3 }); K.tree(g, 256.5, 0, 5, { type: 'poplar', seed: 5 });
    [[223.5, '#dfe3e6'], [251, '#4E8A5A']].forEach(function (c) { g.rrect(c[0], 0.3, 4, 0.8, 0.25, st(c[1])); g.rrect(c[0] + 0.9, 1.0, 2.2, 0.6, 0.2, st(c[1])); g.rect(c[0] + 1.1, 1.08, 0.85, 0.45, { fill: '#bfe3ee' }); K.wheel(g, c[0] + 0.8, 0.32, 0.32, 0, { solid: true }); K.wheel(g, c[0] + 3.2, 0.32, 0.32, 0, { solid: true }); });
  });
  /* the minibus: at the stop 0-30 s, leaves -x and fades at the section line, back at 118 s (loop 150, story S5) */
  L.busX = function (t) { return XS.seq(t % 150, [[0, 234], [30, 234], [42, 160, 'in'], [108, 160], [118, 234, 'out'], [150, 234]]); };
  S.mid({ z: 46, name: 'minibus', bbox: [218, 0, 240, 3.2] }, function (g, t) {
    var x = L.busX(t); if (x < 223) return;
    g.push().translate(x, 0); g.rrect(-3, 0.3, 6, 2.3, 0.35, st('#f4f4f0', 'obj')); g.rect(-2.6, 1.45, 4.6, 0.8, { fill: '#9fc4d6', stroke: INK, lw: 'hair' }); g.rect(2.2, 0.5, 0.6, 1.8, st('#9fc4d6', 'hair'));
    K.wheel(g, -1.8, 0.35, 0.36, -x / 0.36, { solid: true }); K.wheel(g, 1.9, 0.35, 0.36, -x / 0.36, { solid: true }); g.rect(-3, 1.1, 6, 0.1, { fill: '#3d6a9a' }); g.pop();
  });
  S.back({ z: -20, name: 'fire post', bbox: [292, -0.5, 313, 7] }, function (g) {
    K.room(g, 293, 0, 19, 6, { wall: '#e6e2d6', floor: 'concrete', ceil: 0.5 });
    // generic red appliance
    g.rrect(295, 0.35, 9.5, 3.0, 0.3, st('#c8322c', 'obj')); g.rect(302.4, 1.6, 2.0, 1.4, { fill: '#9fc4d6', stroke: INK, lw: 'fine' }); g.rect(295.3, 0.9, 6.6, 1.9, st('#b02a25'));
    for (var k = 0; k < 5; k++) g.rect(295.5 + k * 1.3, 1.0, 1.1, 1.7, { stroke: '#8a2420', lw: 'hair' });
    g.rect(295, 1.6, 9.5, 0.12, { fill: '#f2d21d' }); g.rect(296, 3.35, 6, 0.3, st('#c9ced3', 'hair')); g.circle(303.5, 3.45, 0.15, { fill: '#5AA9FF' });
    [296.6, 299.6, 303.2].forEach(function (x) { L.tyre(g, x, 0.5, 0.5); });
    for (k = 0; k < 6; k++) { K.locker(g, 305.6 + k * 1.0, 0, 0.9, 1.9); if (g.px > 10) { g.rect(305.75 + k * 1.0, 2.0, 0.6, 0.7, st('#c9ced3', 'hair')); g.sector(306.05 + k * 1.0, 2.85, 0.15, 0, PI, st(C.red, 'hair')); } }
    if (g.px > 6) cap(g, 'FIRE & RESCUE', 302, 5.0, 0.7, { weight: 700, fill: C.red });
    g.rect(310.8, 2.6, 0.9, 0.5, st('#e8e8e8', 'hair'));
  });
  S.front({ name: 'cut: fire post', bbox: [292, -0.6, 313, 7] }, function (g) { g.rect(292.6, 4.4, 0.4, 1.6, { cut: 'concrete', lw: 'obj' }); g.rect(312, 0, 0.4, 6, { cut: 'concrete', lw: 'obj' }); g.rect(292.4, 6, 20.2, 0.4, { cut: 'concrete', lw: 'obj' }); g.rect(292.4, -0.5, 20.2, 0.5, { cut: 'concrete', lw: 'obj' }); });

  /* blinking status LEDs in the counting rooms (M5): faster while events are being recorded */
  S.mid({ z: 2, name: 'USA15 LEDs', bbox: [222, F1, 271, F1 + 2.3], minPx: 9 }, function (g, t) {
    var pts = [], i, j, rate = S.state.stable ? 6 : 1.2;
    for (i = 0; i < RX.length; i++) { var x = RX[i]; for (j = 0; j < 4; j++) if (XS.hash(i * 5 + j, Math.floor(t * rate + i)) > 0.45) pts.push(x + 0.12 + j * 0.11, F1 + 1.95); }
    g.dots(pts, 0.025, { fill: '#6fb6ff' });
  });

  /* =========================== r4: USA15 L1 work bay, lift machine room drums, SDX1 upper floor =========================== */
  S.back({ z: -29, name: 'USA15 L1 work bay', bbox: [247.5, F1, 252, F1 + 2.4], minPx: 5 }, function (g) {
    var x = 248.6; K.rack(g, x, F1, 0.6, 2.2, { seed: 399, rate: 1.5 }); g.rect(x - 0.02, F1 + 0.1, 0.12, 2.0, st('#59616e', 'hair'));          // open door
    g.rect(x + 0.05, F1 + 1.0, 0.5, 0.35, st('#2f4a3c', 'hair')); if (g.px > 20) for (var k = 0; k < 6; k++) g.rect(x + 0.08 + k * 0.075, F1 + 1.02, 0.05, 0.31, { fill: '#c9a04a' });   // crate with boards
    K.rack(g, 249.3, F1, 0.6, 2.2, { seed: 398, rate: 1.5 });
    var tx = 250.3; g.rect(tx, F1 + 0.18, 0.8, 0.05, st('#59616e', 'hair')); g.rect(tx, F1 + 0.75, 0.8, 0.05, st('#59616e', 'hair')); g.line(tx + 0.05, F1 + 0.18, tx + 0.05, F1 + 1.0, { stroke: INK, lw: 'fine' }); g.line(tx + 0.75, F1 + 0.18, tx + 0.75, F1 + 0.8, { stroke: INK, lw: 'fine' });
    [0.1, 0.35, 0.6].forEach(function (d) { g.rect(tx + d, F1 + 0.8, 0.14, 0.32, st('#2f4a3c', 'hair')); }); K.wheel(g, tx + 0.1, F1 + 0.08, 0.08, 0, { solid: true, color: '#2a2d33' }); K.wheel(g, tx + 0.7, F1 + 0.08, 0.08, 0, { solid: true, color: '#2a2d33' });
    if (g.px > 18) cap(g, 'spare boards', tx + 0.4, F1 + 1.3, 0.1, { minPx: 6 });
  });
  S.person({ at: [248.95, F1], pose: 'kneel', facing: -1, costume: L.costume('TDAQ', 4701), role: 'Trigger and DAQ expert', name: 'Kofi Mensah', note: 'Swapping a readout board in an open crate: USA15 stays open while the beams circulate', z: 47 });
  /* the two winding drums turn with the personnel lift; the cable runs down into the shaft */
  S.mid({ z: 2, name: 'PX15 winding drums', bbox: [272, 9.2, 279, 12], minPx: 6 }, function (g) {
    var a = -(LIFT.y || 0) / 0.55;
    [274, 277.5].forEach(function (x, k) { g.circle(x, 10.6, 0.55, st('#8a8d92')); for (var j = 0; j < 4; j++) { var b = a * (k ? -1 : 1) + j * PI / 2; g.line(x, 10.6, x + 0.5 * Math.cos(b), 10.6 + 0.5 * sin(b), { stroke: INK, lw: 'fine' }); } g.circle(x, 10.6, 0.12, { fill: INK }); });
    g.circle(279.4, 11.6, 0.09, { fill: LIFT.state === 'moving' ? C.okG : '#7a5600', stroke: INK, lw: 'hair' });
  });
  S.person({ at: [279.6, 9.2], pose: 'write', prop: 'clipboard', facing: -1, costume: L.costume('ELE', 4703), role: 'Lift technician', note: 'Monthly brake test of the PX15 lift winding machine', z: 47 });
  S.person({ at: [268.6, 4.9], pose: 'inspect', facing: -1, costume: L.costume('TDAQ', 4704), role: 'Network engineer', note: 'Checking the fibre links from USA15: everything ATLAS records comes up these', z: 47 });
});
