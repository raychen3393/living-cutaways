/* BATHS part — Z1 opposite shop, Z2 main street (water tower, fountain, litter), Z3 vestibule, Z4 lodger upstairs,
   Z5 wheel-house (treadwheel + bucket chain, the only powered machine), Z6 latrine, Z25 drain water. */
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, cyc = B.cyc, sin = Math.sin, cosf = Math.cos, PI = Math.PI, PF = B.PF, WH = B.WHEEL;

  S.back({ z: -15, name: 'st:shop', bbox: [-15.4, 0, -9, 6.2] }, function (g) {
    var i, c = g.ctx;
    K.shelf(g, -14.0, 1.5, 2.4, 1.4, { goods: 'jars', gaps: 1.1, rows: 3 }); B.romanGoods(g, -14.0, 1.5, 2.4, 1.4, 3);   /* r3: Roman oil flasks, not wine bottles */ K.shelf(g, -11.4, 1.6, 1.5, 1.2, { goods: 'jars', rows: 2 });
    if (g.px > 14) { for (i = 0; i < 2; i++) B.strigilSet(g, -13.55 + i * 0.9, 3.27);   /* r3: strigils as curved blades hung on rings, with an oil flask (the bather's kit) */
      for (i = 0; i < 3; i++) { g.rrect(-11.3 + i * 0.3, 2.86, 0.22, 0.07, 0.02, { fill: M.timber.base, stroke: INK, lw: 'hair' }); g.rrect(-11.25 + i * 0.3, 2.95, 0.22, 0.07, 0.02, { fill: M.timber.base, stroke: INK, lw: 'hair' }); } for (i = 0; i < 4; i++) g.rrect(-12.0 + i * 0.02, 0.98 + i * 0.07, 0.5, 0.07, 0.02, { fill: '#f1ebdd', stroke: INK, lw: 'hair' }); }
    g.rect(-11.4, 0, 1.5, 0.95, { fill: '#cfc6b4', stroke: INK, lw: 'obj' }); if (g.px > 12) { c.beginPath(); for (i = 0; i < 9; i++) { var px = -11.3 + XS.hash(i, 1) * 1.3, py = 0.1 + XS.hash(i, 2) * 0.7; c.moveTo(px, py); c.lineTo(px + 0.2, py + 0.12); c.lineTo(px + 0.05, py + 0.25); } g.paint({ stroke: '#8d8676', lw: 'hair' }); }
    g.ellipse(-10.7, 0.5, 0.35, 0.42, { fill: '#5d3a2a', stroke: C.terra, lw: 'obj' }); g.rect(-10.9, 0.9, 0.4, 0.06, C.terra); g.ellipse(-10.7, 0.38, 0.28, 0.25, '#6a2f3a');           /* a dolium of wine cut in half inside the counter */
    K.stove(g, -9.95, 0.95, 0.3, 0.25, { fire: 0.5 }); K.amphora(g, -15.0, 0, { h: 1.0 }); K.amphora(g, -14.65, 0, { h: 0.95 }); K.amphora(g, -14.3, 0, { h: 1.0 });
    K.ladder(g, -14.2, 0, 3.5, { x1: -15.0, color: 'timber' }); K.lamp(g, -12.4, 2.75, { type: 'oil', on: false, drop: 0.5, size: 0.14 });
    g.rect(-13.3, 0.25, 1.0, 0.75, { fill: C.stucco, stroke: C.red, lw: 'fine' }); if (g.px > 22) { g.text('OLEVM  A·I', -12.8, 0.78, { size: 0.1, minPx: 4, align: 'center', fill: C.red }); g.text('STRIGIL  A·II', -12.8, 0.6, { size: 0.1, minPx: 4, align: 'center', fill: C.red }); g.text('LINTEVM  A·II', -12.8, 0.42, { size: 0.1, minPx: 4, align: 'center', fill: C.red }); }
    K.bed(g, -13.0, 3.5, 1.9, { blanket: '#8b6a48' }); g.rect(-15.2, 3.5, 0.8, 0.5, { fill: M.timberDark.base, stroke: INK, lw: 'fine' }); g.rect(-10.4, 4.2, 0.8, 1.1, { fill: '#8fa8b5', stroke: INK, lw: 'fine' });
    if (g.px > 50) { c.beginPath(); for (i = 0; i < 9; i++) { c.moveTo(-9.9 + i * 0.04, 1.5); c.lineTo(-9.9 + i * 0.04, 1.62); } g.paint({ stroke: '#5d4a44', lw: 'hair' }); }
  });
  S.back({ z: -15, name: 'st:street', bbox: [-9, -0.3, 0, 7] }, function (g) {
    var i, c = g.ctx;
    /* water tower: brick pier with a lead tank; riser and fall pipes in a groove; lime-scale streaks */
    K.bricks(g, -2.8, 0, 1.4, 5.6, { color: 'brick', outline: true }); g.rect(-2.25, 0, 0.3, 5.6, { fill: '#7a3f30' }); K.pipe(g, [[-2.17, 0], [-2.17, 5.7]], 0.1, { color: C.lead }); K.pipe(g, [[-2.03, 0], [-2.03, 5.6]], 0.07, { color: C.lead });
    g.poly([-2.75, 5.6, -2.6, 5.6, -2.55, 2.4, -2.72, 1.3], { fill: '#f1ebdd', alpha: 0.75 }); if (g.px > 14) for (i = 1; i < 5; i++) g.rect(-2.3, i * 1.2, 0.4, 0.05, '#3a3d44');
    g.rect(-2.9, 5.5, 1.6, 0.12, { fill: M.stone.base, stroke: INK, lw: 'fine' });
    /* public fountain: four lava slabs clamped with iron; cow's-head spout */
    g.rect(-3.25, 0, 1.4, 0.8, { fill: '#6a707a', stroke: INK, lw: 'obj' }); g.rect(-3.17, 0.62, 1.24, 0.14, C.wCold); g.rect(-2.72, 0.8, 0.34, 0.62, { fill: '#6a707a', stroke: INK, lw: 'fine' });
    g.circle(-2.55, 1.25, 0.1, { fill: '#7d838c', stroke: INK, lw: 'fine' }); if (g.px > 26) { g.line(-2.64, 1.33, -2.7, 1.42, g.ink('fine')); g.line(-2.46, 1.33, -2.4, 1.42, g.ink('fine')); g.dots([-3.2, 0.4, -1.9, 0.4], 0.03, { fill: '#3a3d44' }); }
    /* litter set down in the carriageway */
    g.rect(-7.1, 0.35, 1.9, 0.55, { fill: '#8f2a24', stroke: INK, lw: 'obj' }); g.rect(-7.1, 0.9, 1.9, 0.75, { fill: '#c9a85a', stroke: INK, lw: 'fine', alpha: 0.9 }); g.rect(-7.2, 1.65, 2.1, 0.1, { fill: '#8f2a24', stroke: INK, lw: 'fine' });
    g.line(-8.0, 0.75, -4.3, 0.75, { stroke: M.timberDark.base, lw: 3 }); [-7.0, -5.3].forEach(function (x) { g.rect(x - 0.04, -0.3, 0.08, 0.65, { fill: M.timberDark.base, stroke: INK, lw: 'hair' }); });
    if (g.px > 14) { c.beginPath(); for (i = 0; i < 6; i++) { c.moveTo(-7.0 + i * 0.34, 1.62); c.quadraticCurveTo(-6.9 + i * 0.34, 1.2, -7.0 + i * 0.34, 0.92); } g.paint({ stroke: '#a88a45', lw: 'fine' }); }
    if (g.px > 30) { g.rect(-8.2, 3.0, 1.0, 0.7, { fill: C.stucco, alpha: 0.7 }); g.text('C·IVLIVM·AED', -7.7, 3.4, { size: 0.09, minPx: 4, align: 'center', fill: C.red }); g.text('O·V·F', -7.7, 3.2, { size: 0.09, minPx: 4, align: 'center', fill: '#26242a' }); }
  });
  S.back({ z: -15, name: 'st:vestibule+flat', bbox: [0.6, 0.1, 5.4, 6.5] }, function (g) {
    var i, c = g.ctx;
    [[0.8, 0.9], [3.1, 1.0], [4.2, 0.2]].forEach(function (p) { g.rect(p[0], 2.45, p[1], 0.7, { fill: '#a9c3d2', stroke: C.stucco, lw: 'fine' }); });
    if (g.px > 26) { K.person(g, 1.25, 2.5, { costume: { skin: '#f4f1e8', hair: '#f4f1e8', garment: 'none', top: '#f4f1e8', bottom: '#f4f1e8', child: true }, pose: 'cheer', scale: 0.3, t: 0, seed: 2 }); K.person(g, 3.6, 2.5, { costume: { skin: '#f4f1e8', hair: '#f4f1e8', garment: 'none', top: '#f4f1e8', bottom: '#f4f1e8', child: true }, pose: 'dance', scale: 0.3, t: 0, seed: 3 }); }
    /* serving hatch into the snack bar */
    g.rect(1.1, 1.2, 1.8, 1.2, { fill: '#5d4a44', stroke: INK, lw: 'obj' }); g.rect(1.05, 1.12, 1.9, 0.1, { fill: C.marble, stroke: INK, lw: 'fine' }); g.ellipse(1.5, 1.24, 0.16, 0.04, '#3a2a22'); g.ellipse(2.5, 1.24, 0.16, 0.04, '#3a2a22');
    if (g.px > 14) { for (i = 0; i < 5; i++) g.rrect(1.3 + i * 0.12, 1.95, 0.06, 0.32, 0.03, { fill: '#8a3a2a', stroke: INK, lw: 'hair' }); for (i = 0; i < 3; i++) g.ellipse(2.05, 1.25 + i * 0.05, 0.14, 0.03, { fill: '#d9b98a', stroke: INK, lw: 'hair' }); K.amphora(g, 2.75, 1.22, { h: 0.35 }); }
    K.table(g, 1.6, PF, 1.0, { h: 0.75, color: 'oak' }); g.rect(1.7, PF + 0.75, 0.6, 0.4, { fill: M.oak.base, stroke: INK, lw: 'fine' }); g.rect(1.7, PF + 0.85, 0.6, 0.05, '#3a3d44'); g.rect(1.7, PF + 1.02, 0.6, 0.05, '#3a3d44'); g.ellipse(2.45, PF + 0.79, 0.11, 0.04, { fill: M.timber.base, stroke: INK, lw: 'hair' });
    K.bench(g, 3.0, PF, 1.0, {}); B.doorBack(g, 4.6, PF, 0.8, 2.0); g.rect(3.2, 1.75, 0.6, 0.45, { fill: M.timber.base, stroke: INK, lw: 'fine' }); if (g.px > 34) g.text('QVADRANS', 3.5, 1.95, { size: 0.07, minPx: 4, align: 'center', fill: '#f1ebdd' });
    g.rect(1.2, 0.2, 1.8, 0.12, { fill: '#f4f1ea', stroke: '#26242a', lw: 'fine' }); if (g.px > 45) g.text('BENE LAVA', 2.1, 0.225, { size: 0.08, minPx: 4, align: 'center', fill: '#26242a' });
    g.rect(0.75, 0.2, 0.3, 0.14, { fill: M.stone.base, stroke: INK, lw: 'fine' });                                               /* stop-box lid over the main stopcock */
    /* the flat upstairs: writing table at the window, book-box, couch, shrine niche, bust */
    K.table(g, 1.2, 3.9, 1.0, { items: 'papers', h: 0.72 }); g.rrect(2.35, 3.9, 0.3, 0.42, 0.05, { fill: M.leather.base, stroke: INK, lw: 'fine' }); K.bed(g, 3.0, 3.9, 2.0, { blanket: '#6f8f5a' });
    g.path(function (c) { c.moveTo(4.5, 5.2); c.lineTo(4.5, 5.6); c.arc(4.7, 5.6, 0.2, PI, 0, true); c.lineTo(4.9, 5.2); c.closePath(); }, { fill: '#b9a98a', stroke: INK, lw: 'fine' }); g.rect(2.7, 5.5, 0.5, 0.05, M.timber.base); g.circle(2.95, 5.68, 0.1, { fill: C.marble, stroke: INK, lw: 'hair' }); g.rect(2.88, 5.55, 0.14, 0.06, C.marble);
    if (g.px > 30) { g.ellipse(2.6, 3.94, 0.08, 0.04, '#e9dfc8'); g.ellipse(2.85, 3.93, 0.07, 0.04, '#e9dfc8'); }
  });
  S.back({ z: -15, name: 'st:wheelhouse+latrine', bbox: [6, 0, 14.6, 7] }, function (g) {
    var i, c = g.ctx;
    /* timber staging for the machine, ladder, store below */
    g.rect(6.0, 3.1, 1.3, 0.14, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(8.5, 3.1, 1.1, 0.14, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(6.25, 0, 0.14, 3.1, { fill: M.timberDark.base, stroke: INK, lw: 'fine' }); g.rect(9.25, 0, 0.14, 3.1, { fill: M.timberDark.base, stroke: INK, lw: 'fine' });
    g.line(6.39, 2.2, 7.2, 3.1, { stroke: M.timberDark.base, lw: 2.5 }); g.line(9.25, 2.2, 8.6, 3.1, { stroke: M.timberDark.base, lw: 2.5 }); K.ladder(g, 9.0, 0, 3.3, { x1: 8.75, color: 'timber' });
    [[6.9, 4.9], [8.9, 4.9]].forEach(function (p) { g.poly([p[0] - 0.35, 3.24, p[0] + 0.35, 3.24, p[0] + 0.1, p[1] + 0.2, p[0] - 0.1, p[1] + 0.2], { fill: M.oak.base, stroke: INK, lw: 'fine' }); });                 /* axle A-frames */
    B.doorBack(g, 6.6, 0, 0.7, 1.9); K.table(g, 6.05, 0, 0.9, { items: 'tools', h: 0.8 });
    for (i = 0; i < 4; i++) K.pipe(g, [[9.42 + i * 0.03, 0.05], [9.5 - i * 0.02, 2.9]], 0.07, { color: C.lead }); g.circle(8.95, 0.3, 0.22, { stroke: M.rope.base, lw: 3 }); g.circle(8.95, 0.3, 0.12, { stroke: M.rope.base, lw: 2 });
    if (g.px > 40) g.text('REI PVBLICAE', 9.47, 1.5, { size: 0.05, minPx: 3.5, align: 'center', rot: PI / 2, fill: '#3a3d44' });
    /* trough from the drum through the wall, bracket for the lead tank over the latrine roof */
    g.poly([8.5, 5.32, 10.3, 5.2, 10.3, 5.12, 8.5, 5.22], { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.poly([10.2, 4.4, 11.5, 4.4, 10.2, 3.9], { fill: M.timberDark.base, stroke: INK, lw: 'fine' });
    K.pipe(g, [[11.5, 4.5], [11.7, 4.5], [11.7, 3.9]], 0.07, { color: C.lead }); K.pipe(g, [[10.3, 4.4], [10.3, 3.2]], 0.04, { color: C.lead });
    /* latrine: seat bench in elevation with keyhole openings, rinse gutter, spout, sponge sticks, Fortuna */
    g.rect(10.75, PF, 3.35, 0.45, { fill: M.limestone.base, stroke: INK, lw: 'obj' }); g.rect(10.75, PF + 0.4, 3.35, 0.05, M.limestone.light);
    for (i = 0; i < 6; i++) { var sx = 11.1 + 0.55 * i; g.rect(sx - 0.05, PF + 0.12, 0.1, 0.3, '#3d3835'); g.ellipse(sx, PF + 0.42, 0.1, 0.03, '#3d3835'); }
    g.rect(10.9, PF - 0.02, 3.1, 0.05, C.wCold); K.pipe(g, [[10.3, 3.2], [10.3, 0.95], [10.9, 0.95]], 0.04, { color: C.lead }); K.bucket(g, 13.75, PF, { size: 0.3, color: 'timber' });
    if (g.px > 14) for (i = 0; i < 3; i++) { g.line(13.68 + i * 0.07, PF + 0.2, 13.62 + i * 0.1, PF + 0.75, { stroke: M.timber.base, lw: 1.4 }); g.circle(13.62 + i * 0.1, PF + 0.78, 0.045, { fill: '#d9c48a', stroke: INK, lw: 'hair' }); }
    g.path(function (c) { c.moveTo(12.25, 2.1); c.lineTo(12.25, 2.6); c.arc(12.5, 2.6, 0.25, PI, 0, true); c.lineTo(12.75, 2.1); c.closePath(); }, { fill: '#a9c3d2', stroke: INK, lw: 'fine' });
    if (g.px > 20) K.person(g, 12.5, 2.12, { costume: cos.woman(4, { garmentColor: '#e2a93b' }), pose: 'stand', scale: 0.3, t: 0, seed: 1 });
    if (g.px > 55) { c.beginPath(); for (i = 0; i < 4; i++) { c.moveTo(11.33 + i * 0.03, PF + 0.47); c.lineTo(11.33 + i * 0.03, PF + 0.53); } g.paint({ stroke: '#5d4a44', lw: 'hair' }); }
  });

  /* ---------------- the treadwheel and bucket chain ---------------- */
  S.onUpdate(function (t, dt) {
    var st = S.state, d = B.seq(S, 'drain'), on = (t % 120) < 22 || (d > 24 && d < 64) || S.actionRunning('wheel');
    st.wheelV += ((on ? 0.42 : 0) - st.wheelV) * Math.min(1, dt * 0.8); st.wheelA += st.wheelV * dt;               /* 4 rpm = 0.42 rad/s, clockwise */
  });
  S.mid({ z: 20, name: 'treadwheel', bbox: [6.2, -7, 11.6, 6.6] }, function (g) {
    var st = S.state, a = st.wheelA, i, s = a * WH.drum, c = g.ctx, top = WH.cy + WH.drum;
    /* chains: left run rises full, right run descends empty */
    g.line(7.4, -7, 7.4, WH.cy, { stroke: M.rope.base, lw: 1.5 }); g.line(8.4, -7, 8.4, WH.cy, { stroke: M.rope.base, lw: 1.5 });
    for (i = 0; i < 15; i++) { var yu = -7.2 + ((s + i * 0.9) % 13.5), yd = WH.cy - ((s + i * 0.9) % 13.5);
      if (yu < WH.cy) { g.poly([7.28, yu, 7.52, yu, 7.56, yu + 0.26, 7.24, yu + 0.26], { fill: M.timber.base, stroke: INK, lw: 'hair' }); g.rect(7.27, yu + 0.2, 0.26, 0.04, C.wCold); if (g.px > 30) g.line(7.26, yu + 0.1, 7.54, yu + 0.1, { stroke: C.bronze, lw: 'hair' }); }
      if (yd > -7) g.poly([8.28, yd + 0.26, 8.52, yd + 0.26, 8.56, yd, 8.24, yd], { fill: M.timber.shade, stroke: INK, lw: 'hair' }); }
    g.circle(WH.cx, WH.cy, WH.drum, { fill: M.oak.shade, stroke: INK, lw: 'obj' });
    K.wheel(g, WH.cx, WH.cy, WH.r, -a, { spokes: 8, color: 'oak', rim: 0.16 });
    if (g.px > 16) { var pts = []; for (i = 0; i < 24; i++) pts.push(WH.cx + 1.36 * cosf(-a + i * PI / 12), WH.cy + 1.36 * sin(-a + i * PI / 12)); g.dots(pts, 0.03, { fill: M.oak.shade }); }
    g.circle(WH.cx, WH.cy, 0.15, { fill: M.oak.base, stroke: INK, lw: 'fine' });
    if (g.px > 20) { var pk = 0.12 * Math.abs(sin(a * 4)); g.line(9.0, 4.9 + pk, 8.6, 5.0, { stroke: M.timberDark.base, lw: 2 }); }                    /* the pawl clicks once per eighth of a turn */
    if (st.wheelV > 0.1) { B.spout(g, 8.45, 5.42, 8.62, 5.3, 0.04, '#d9f0f4', g.t, 3); if (g.px > 10) K.pipeFlow(g, [[8.6, 5.28], [10.25, 5.17]], { speed: 0.8, color: '#d9f0f4', size: 0.04 }); B.spout(g, 10.28, 5.14, 10.45, 5.0, 0.03, '#d9f0f4', g.t, 4); }
    /* the lead tank on its bracket */
    g.rect(10.2, 4.4, 1.3, 0.9, '#e3ddcc'); g.rect(10.25, 4.45, 1.2, 0.72 + 0.02 * sin(g.t), C.wCold); g.rect(10.2, 4.4, 1.3, 0.9, { stroke: INK, lw: 'obj' }); g.rect(10.2, 4.4, 0.05, 0.9, C.lead); g.rect(11.45, 4.4, 0.05, 0.9, C.lead); g.rect(10.2, 4.4, 1.3, 0.05, C.lead);
  });
  S.emitter({ kind: 'drip', x: 7.4, y: 1.5, box: [0.2, 3], rate: 5, life: 0.7, minPx: 12, on: function (t, S) { return S.state.wheelV > 0.1; } });
  [0, 1].forEach(function (i) {
    S.person({ costume: cos.slave(900 + i), role: 'Treadwheel man', name: i ? 'Hilarus' : 'Phoebus', z: 22,
      at: function (t, S) { return S.state.wheelV > 0.05 ? [8.25 + i * 0.5, 3.47 + i * 0.13] : [6.55 + i * 2.35, 3.24]; }, facing: function (t, S) { return S.state.wheelV > 0.05 ? -1 : (i ? -1 : 1); },
      pose: function (t, S) { return S.state.wheelV > 0.05 ? { pose: 'stairs', u: S.state.wheelA * 1.4 + i, note: 'Walking inside the wheel: about a bucket every four seconds' } : { pose: 'sitGround', note: 'Resting. The aqueduct does the work now; the wheel is the standby.' }; } });
  });
  S.mid({ z: 12, name: 'tower tank + fountain', bbox: [-3.4, 0, -1.2, 6.6], minPx: 4 }, function (g) {
    var t = g.t; g.rect(-2.75, 5.62, 1.3, 0.78, '#e3ddcc'); g.rect(-2.7, 5.66, 1.2, 0.6 + 0.02 * sin(t * 2), C.wCold); g.rect(-2.75, 5.62, 1.3, 0.78, { stroke: INK, lw: 'obj' }); g.rect(-2.75, 5.62, 0.05, 0.78, C.lead); g.rect(-1.5, 5.62, 0.05, 0.78, C.lead);
    g.path(function (c) { c.moveTo(-2.3, 6.26); c.quadraticCurveTo(-2.17, 6.5 + 0.03 * sin(t * 7), -2.04, 6.26); }, { fill: '#d9f0f4' }); B.spout(g, -2.72, 6.38, -2.78, 5.6, 0.015, '#d9f0f4', t, 1);
    B.spout(g, -2.55, 1.2, -2.5, 0.76, 0.03, '#d9f0f4', t, 2); if (g.px > 10) { K.pipeFlow(g, [[-2.17, 0.1], [-2.17, 5.6]], { speed: 0.8, color: '#4f9fd0', size: 0.05 }); K.pipeFlow(g, [[-2.03, 5.5], [-2.03, 0.1]], { speed: 0.8, color: '#4f9fd0', size: 0.04 }); }
    var ov = S.state.rain > 0.3 ? 0.03 : 0.012; B.spout(g, -3.25, 0.74, -3.34, 0, ov, '#d9f0f4', t, 3);
  });
  /* gong and bell in the vestibule */
  S.mid({ z: 30, name: 'gong+bell', bbox: [0.6, 1.7, 1.7, 2.9], minPx: 8 }, function (g) {
    var a = B.seq(S, 'bell'), ring = a >= 0 && a < 3.2, sh = ring ? 0.02 * sin(g.t * 60) : 0;
    g.line(0.72, 2.5, 1.18, 2.5, { stroke: '#3a3d44', lw: 2 }); g.line(0.72, 2.5, 0.72, 1.8, { stroke: '#3a3d44', lw: 2 }); g.line(0.95, 2.5, 0.95 + sh, 2.42, g.ink('hair')); g.circle(0.95 + sh, 2.2, 0.225, { fill: C.bronze, stroke: INK, lw: 'fine' }); g.circle(0.95 + sh, 2.2, 0.08, { stroke: C.bronzeOld, lw: 'fine' });
    g.push().translate(1.3, 2.72).rotate(ring ? 0.44 * sin(g.t * 12.6) : 0); g.line(0, 0, 0, -0.06, g.ink('hair')); g.poly([-0.04, -0.06, 0.04, -0.06, 0.08, -0.2, -0.08, -0.2], { fill: C.bronze, stroke: INK, lw: 'hair' }); g.circle(0, -0.22, 0.02, INK); g.pop();
    if (ring) for (var i = 0; i < 3; i++) { var r = ((a * 2 + i / 3) % 1) * 1.6 + 0.3; g.arc(1.0, 2.3, r, -0.6, 0.9, { stroke: C.bronze, lw: 'fine', alpha: 1 - r / 2 }); }
  });
  /* drain water (Z25): everything runs left to the latrine and the sewer; the women's drain runs right */
  S.mid({ z: 2, name: 'drain water', bbox: [-6, -2.7, 150, 0.4], minPx: 7 }, function (g) {
    var st = S.state, d = 0.12 + 0.28 * st.surge, c = g.ctx, t = g.t, x, x0 = Math.max(-4.9, g.view.x0), x1 = Math.min(104.9, g.view.x1), v = 0.6 + 0.6 * st.surge;
    var segs = [[x0, Math.min(x1, 21.08)], [Math.max(x0, 26.92), x1]];   /* r3: D1 is hidden where it passes behind the cistern */
    segs.forEach(function (q) { var a0 = q[0], a1 = q[1]; if (a1 <= a0) return; g.poly([a0, B.d1(a0), a1, B.d1(a1), a1, B.d1(a1) + d, a0, B.d1(a0) + d], { fill: C.wDrain, alpha: 0.9 });
      c.beginPath(); for (x = Math.floor(a0 / 1.3) * 1.3 - ((t * v) % 1.3); x < a1; x += 1.3) if (x > a0) { c.moveTo(x, B.d1(x) + d); c.lineTo(Math.min(a1, x + 0.35), B.d1(x) + d); } g.paint({ stroke: '#d9e6e0', lw: 'fine' }); });
    /* r3: overflow channel O1 (natatio rim -> latrine), the open channel under the seats, the drop to D1, the rinse gutter at the seats' feet */
    if (g.vis(10, -2.6, 36, 0.4)) { var o = 0.06 + 0.05 * st.surge, xa = Math.max(14.45, g.view.x0), xb = Math.min(35.6, g.view.x1), oy = function (x) { return -0.46 + 0.14 * (x - 14.45) / 21.15; };
      if (xb > xa) { g.poly([xa, oy(xa), xb, oy(xb), xb, oy(xb) + o, xa, oy(xa) + o], { fill: C.wNat, alpha: 0.95 }); if (g.px > 14) { c.beginPath(); for (x = Math.floor(xa / 0.9) * 0.9 - ((t * 0.7) % 0.9); x < xb; x += 0.9) if (x > xa) { c.moveTo(x, oy(x) + o); c.lineTo(x + 0.25, oy(x) + o); } g.paint({ stroke: '#d9f0f4', lw: 'hair' }); } }
      var lw0 = 0.14 + 0.1 * st.surge; g.rect(10.75, -0.7, 3.7, lw0, { fill: C.wDrain, alpha: 0.95 });
      if (g.px > 14) { c.beginPath(); for (x = 10.75 + 0.7 - ((t * 0.8) % 0.7); x < 14.45; x += 0.7) { c.moveTo(x, -0.7 + lw0); c.lineTo(Math.min(14.45, x + 0.2), -0.7 + lw0); } g.paint({ stroke: '#d9e6e0', lw: 'hair' }); }
      g.poly([14.45, -0.46, 14.45, -0.46 + o, 14.3, -0.7 + lw0, 14.1, -0.7 + lw0], { fill: C.wNat, alpha: 0.9 });                      /* inflow spilling in */
      var fx = 10.6 + 0.04 * Math.sin(t * 7); g.rect(fx - 0.06, B.d1(10.4) + 0.2, 0.12, -0.7 + lw0 - B.d1(10.4) - 0.2, { fill: C.wDrain, alpha: 0.85 });   /* falling into D1 */
      if (g.px > 20) { c.beginPath(); for (x = 10.9 + 0.5 - ((t * 0.5) % 0.5); x < 14.0; x += 0.5) { c.moveTo(x, B.PF + 0.01); c.lineTo(Math.min(14.0, x + 0.16), B.PF + 0.01); } g.paint({ stroke: '#e8f6f9', lw: 'hair' }); } }
    x0 = Math.max(120.3, g.view.x0); x1 = Math.min(148.4, g.view.x1);
    if (x1 > x0) { g.poly([x0, B.d2(x0), x1, B.d2(x1), x1, B.d2(x1) + d, x0, B.d2(x0) + d], { fill: C.wDrain, alpha: 0.9 }); c.beginPath(); for (x = Math.floor(x0 / 1.3) * 1.3 + ((t * v) % 1.3); x < x1; x += 1.3) if (x > x0) { c.moveTo(x, B.d2(x) + d); c.lineTo(x + 0.35, B.d2(x) + d); } g.paint({ stroke: '#d9e6e0', lw: 'fine' }); }
    if (g.px > 12) [[74.8, B.d1], [47.7, B.d1], [104.6, B.d1], [121, B.d2], [139.8, B.d2]].forEach(function (p) { g.line(p[0], p[1](p[0]) + 0.5, p[0], p[1](p[0]) + d, { stroke: '#d9e6e0', lw: 1.5 }); });
  });

  /* ======================= PEOPLE ======================= */
  var n = 0; function tu(o) { return cos.tunic(800 + (n++), o); } function sl(o) { return cos.slave(850 + (n++), o); }
  /* Z1 shop (7) */
  P(S, -10.9, 0, cyc([['talk', 4], ['reach', 2], ['stand', 3]]), cos.woman(1), 1, 'Shopkeeper', 'Sells what bathers forgot: oil, strigils, towels, sponges, pumice, clogs.', { name: 'Fortunata', z: 20 }); P(S, -10.3, 0, 'reach', tu(), 1, 'Her husband', 'Ladling wine out of the jar sunk in the counter.', { prop: 'ladle', z: 20 });
  P(S, -9.4, 0, 'drink', tu(), -1, 'Customer', 'One cup before the bath.', { prop: 'cup' }); P(S, -12.0, 0, 'talk', tu(), 1, 'Customer', 'Towel already over his shoulder.', { carry: 'towel' });
  P(S, -11.7, 0, 'reach', cos.boy(2, { garmentColor: '#8d8a84' }), 1, 'Slave boy', 'Holding out a coin for a flask of oil.'); P(S, -12.2, 3.5, 'sit', cos.woman(3, { hair: '#d8d5cc', garmentColor: '#8b6a48' }), 1, 'Lodger', 'Spinning wool by the window.', { z: 46 });
  S.person({ critter: 'dog', at: [-9.1, 0], facing: 1, role: 'Dog', note: 'Asleep on the threshold.', critterOpts: { moving: false } });
  /* Z2 street (20) */
  P(S, -4.65, 0, cyc([['stand', 4], ['talk', 3]]), cos.woman(5), 1, 'Woman', 'Waiting for her jar to fill.', { carry: 'jug' }); P(S, -1.7, 0, 'reach', cos.woman(6), -1, 'Woman', 'Filling a water jar at the fountain. It runs day and night.', { carry: 'amphora' }); P(S, -2.2, 0, 'drink', cos.boy(7), -1, 'Child', 'Drinking straight from the cow\'s mouth.', { prop: null });
  P(S, -0.9, 0, cyc([['wave', 3], ['stand', 4]]), cos.seller(8), -1, 'Sausage-seller', 'Hot sausages from a brazier tray. Seneca knew his cry by heart.', { carry: 'tray', name: 'Botularius' });
  [-7.7, -7.3, -4.9, -4.5].forEach(function (x, i) { P(S, x, -0.3, 'stand', tu({ garmentColor: '#a8553a' }), i < 2 ? 1 : -1, 'Litter-bearer', 'Four matched bearers in rust-red tunics.', { z: i % 2 ? 51 : 30 }); });
  P(S, -3.9, 0, cyc([['stand', 3], ['point', 2]]), cos.toga(9, { bulk: 1.3 }), 1, 'Rich man', 'Just stepped down from his litter.', { name: 'Publius Vedius Siricus' });
  P(S, -0.45, 0, 'sitGround', cos.hood(10), -1, 'Beggar', 'Best pitch in town: everybody passes this door.'); P(S, -8.6, 0, cyc([['crouch', 4], ['reach', 2, 'sponge'], ['talk', 3]]), cos.seller(11, { garmentColor: '#6f8f5a' }), 1, 'Pedlar', 'Sponges and pumice from a basket on the kerb, cheaper than the shop.', { carry: 'basket' });   /* r3: was a second identical beggar */
  S.walker({ costume: cos.hood(12), role: 'Porter', note: 'Leading a pack-mule along the pavement.', route: [[-8.9, 0], [-0.8, 0]], mode: 'pingpong', speed: 0.9, offset: 2 }); S.walker({ critter: 'horse', role: 'Pack-mule', route: [[-8.9, 0], [-0.8, 0]], mode: 'pingpong', speed: 0.9, offset: 0.4, scale: 0.7, critterOpts: { color: '#7d6a58' } });
  S.walker({ costume: cos.boy(13), name: 'Hermes', role: 'Bell boy', note: 'Rings the bell when the water is hot.', route: [[1.3, PF], [3.0, PF]], mode: 'pingpong', speed: 0.8, stops: [{ i: 0, dur: 20, pose: 'stand' }, { i: 1, dur: 6, pose: 'talk' }] });
  S.wander({ n: 5, floors: ['street'], seed: 41, role: 'Passer-by', costume: function (i, r) { return i % 4 === 0 ? cos.woman(860 + i) : i % 4 === 1 ? cos.rich(860 + i) : i % 4 === 2 ? cos.slave(860 + i) : cos.tunic(860 + i); }, notes: ['Crossing on the stepping stones', 'On the way to the baths', 'Carrying his master\'s bath kit'] });
  /* Z3 vestibule (12) */
  P(S, 2.1, PF, cyc([['write', 4, 'tablet'], ['reach', 2], ['stand', 2]]), cos.tunic(20, { garmentColor: '#c9a030', bulk: 1.3 }), -1, 'Bath-keeper (balneator)', 'Leases the baths from the town. Entry is one quadrans, the smallest coin there is.', { name: 'Quintus Poppaeus', z: 30 });
  P(S, 2.75, PF, cyc([['write', 5, 'tablet'], ['reach', 1.5], ['write', 3, 'tablet'], ['talk', 2]], 1), sl(), -1, 'Clerk', 'Keeping the tally on a wax tablet.', { prop: 'tablet', z: 30 }); P(S, 3.3, PF, 'sit', sl(), -1, 'Slave', 'Waiting on the bench for his master.', { z: 46 }); P(S, 3.75, PF, 'sit', sl(), 1, 'Slave', 'Guarding a bundle of clothes.', { z: 46, carry: 'laundry' });
  [0.95, 1.35].forEach(function (x, i) { P(S, x, PF, i ? 'reach' : 'stand', tu(), 1, 'Bather', i ? 'Paying his quadrans.' : 'Queuing to pay.'); });
  P(S, 4.9, PF, cyc([['stand', 3], ['reach', 1.5], ['talk', 3], ['point', 2]]), tu(), -1, 'Father', 'Pays for himself. His two small boys go in free.'); P(S, 4.45, PF, cyc([['wave', 2], ['stand', 2], ['dance', 2]], 2), cos.boy(21), 1, 'Boy', 'Not yet old enough to pay at the baths.'); P(S, 4.2, PF, cyc([['stand', 3], ['point', 2], ['reach', 1.5]], 4), cos.boy(22), 1, 'Boy', 'Wants a sausage first.');
  P(S, 3.95, PF, 'lean', cos.tunic(23, { garmentColor: '#e9dfc8', belt: '#3d2c22', shoes: '#3d2c22' }), -1, 'Soldier on leave', 'Military belt, hobnailed boots, nothing to do until tomorrow.', { name: 'Marcus Aufidius', hidden: function (t, S) { var a = B.seq(S, 'thief'); return a > 21 && a < 38; } });
  P(S, 1.9, 1.3 - 0.9, 'stand', cos.seller(24), 1, 'Snack-seller', 'Sausages, flat loaves and watered wine through the hatch.', { z: 4, scale: 0.9 }); P(S, 0.75, PF, cyc([['talk', 3], ['reach', 1.5], ['listen', 3]], 3), cos.rich(25), 1, 'Bather', 'Just arrived from the forum.');
  /* Z4 lodger (2) */
  S.person({ at: [1.9, 3.9], facing: -1, costume: cos.sage(30), name: 'Annaeus', role: 'Philosopher', z: 46, pose: function (t, S) { var a = B.seq(S, 'bell'); return (a > 0 && a < 30) || (t % 23) < 4 ? { pose: 'cheer', note: 'Fingers in his ears. He lodges over a bath and can hear everything.' } : { pose: 'sit+write', note: 'Trying to write. Grunts, slaps, splashes, the sausage-seller...' }; } });
  P(S, 3.6, 3.9, 'sit+write', sl(), -1, 'Copyist', 'Copying yesterday\'s letter on the couch.', { z: 46 });
  /* Z5 wheel-house (5: two treaders above) */
  P(S, 6.75, 0, 'hammer', cos.worker(31), -1, 'Plumber (plumbarius)', 'Soldering a sleeve joint in lead pipe with a hot iron and stick-solder.', { name: 'Stabilio', z: 30 }); P(S, 7.0, 0, 'crouch', cos.boy(32, { garmentColor: '#8b6a48' }), -1, "Plumber's boy", 'Blowing on the charcoal pot.');
  P(S, 8.95, 0, 'reach', sl(), -1, 'Water-carrier', 'Filling a jar at the well kerb.', { carry: 'amphora' });
  /* Z6 latrine (8) */
  [11.1, 11.65, 12.75, 13.3, 13.85].forEach(function (x, i) { P(S, x, PF, ['sit+talk', 'sit', 'sit+read', 'sit', 'sit+talk'][i], tu(), i < 2 ? 1 : -1, 'Bather', ['Chatting. Nobody here expects privacy.', 'In no hurry.', 'Reading a wax tablet.', 'Holding a sponge-stick upright.', 'Complaining about the price of oil.'][i], { z: 46, prop: i === 3 ? 'sponge' : undefined }); });
  P(S, 12.2, PF, 'crouch', tu(), 1, 'Bather', 'Rinsing a sponge-stick in the gutter.'); P(S, 14.3, PF, 'stand', tu(), -1, 'Bather', 'Waiting for a seat.'); P(S, 10.95, PF, 'mop', cos.att(33), 1, 'Attendant', 'Sluicing the floor into the gutter.');

  S.zone({ x: -12.4, y: 6.6, w: 6, title: 'Bath-goods shop', minPx: 12, maxPx: 60 }); S.zone({ x: 3, y: 3.05, w: 4, title: 'Vestibule', minPx: 16, maxPx: 80 }); S.zone({ x: 7.8, y: 2.2, w: 3.2, title: 'Wheel-house', minPx: 16, maxPx: 80 });
  S.zone({ x: 12.4, y: 3.0, w: 4, title: 'Latrine', minPx: 16, maxPx: 80 }); S.zone({ x: -4.5, y: 8.6, w: 9, title: 'Main street', minPx: 9, maxPx: 50 });
});
