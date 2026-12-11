/* BANK part — LEG 1 (x -345..0): Walbrook entrance, Mithraeum, Waterloo & City, travolators, main ticket hall,
   Central line, the 2022 chamber and walkway west half. Fittings (static) + people. Geometry comes from S.B only. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume, WC = B.WC, CEN = B.CEN, H = B.HALL, W = B.WB, WK = B.WALK, TR = B.TRAV;

  function travY(x) { return TR.bot[1] + (TR.top[1] - TR.bot[1]) * ((x - TR.bot[0]) / (TR.top[0] - TR.bot[0])); }
  B.travY = travY;
  /* ================= Z02/Z04 Walbrook entrance + gateline hall ================= */
  S.back({ z: -15, name: 'fit:walbrook' }, function (g) {
    var h = W.hall, p = W.pav;
    B.strip(g, h[0] + 0.5, h[1] - 0.5, h[3] - 0.1); B.strip(g, p[0] + 1, p[1] - 1, p[3] - 0.15);
    // glazed street front (the far wall of the pavilion) and the plain blue totem
    for (var x = p[0] + 0.6; x < -306; x += 1.5) g.rect(x, p[2] + 0.1, 1.3, 3.6, { fill: '#cfe6ee', stroke: '#6b5a3a', lw: 'fine' });
    g.rect(-310.6, -1.5, 0.5, 3.4, { fill: C.blue, stroke: INK, lw: 'fine' }); g.rect(-310.6, 1.5, 0.5, 0.4, C.wc);
    B.sign(g, -304, 1.6, 6, 0.8, 'BANK  ·  WATERLOO & CITY LINE', C.wc);
    // gates (6, seen side-on as a row), ticket machines, help point, etched glass frieze
    [-290.6, -289.9].forEach(function (x) { B.tvm(g, x - 0.45, h[2]); });
    B.gate(g, -284.9, h[2]); B.gate(g, -285.6, h[2] + 0.001);
    g.rect(-291.6, h[2] + 0.4, 0.25, 1.4, { fill: '#2f6fb0', stroke: INK, lw: 'hair' });
    g.rect(h[0] + 0.3, h[2] + 1.2, 6.5, 1.5, { fill: '#cfe3e6', stroke: '#8fa9b0', lw: 'fine', alpha: 0.8 });
    if (g.px > 12) for (var i = 0; i < 11; i++) K.person(g, h[0] + 0.8 + i * 0.55, h[2] + 1.3, { costume: { top: '#9fb9c0', bottom: '#9fb9c0', skin: '#9fb9c0', hair: '#9fb9c0', shoes: '#9fb9c0' }, pose: 'walk', u: i * 0.37, facing: 1, scale: 0.42 });
    // lift landing doors
    [[W.w1[0], -1.5], [W.w1[0], -9.5], [W.w2[1] - 0.12, -9.5], [W.w2[1] - 0.12, -17.4]].forEach(function (d) { g.rect(d[0], d[1], 0.12, 2.2, '#8fa3ad'); });
    B.sign(g, -276, -15.2, 4.2, 0.6, 'LIFT ↑  WAY OUT', C.wc);
  });
  B.crowd(3, -309, -300, -1.5, 100, { costume: function (s) { return B.commuter(s); }, note: 'Checking the way to Cannon Street' });
  S.person({ name: 'Priya Nair', role: 'Customer service assistant', note: 'Watches the Walbrook gates with a tablet. Mostly points people to the lifts.', costume: B.staff(11), at: [-287.5, -9.5], facing: 1, pose: 'read', prop: 'tablet' });
  B.walkers(10, ['wbSt', 'wbHall', 'wcP'], 21, { roam: 0.9 });

  /* ---------- station control: a 4 x 3 CCTV wall (each tile a platform view), plain desk with PA microphone ---------- */
  var CTV = { cols: 4, rows: 3, w: 0.66, h: 0.4, gap: 0.04 };
  B.cctvWall = function (g, x, y) {
    var W = CTV.cols * (CTV.w + CTV.gap) + CTV.gap, Hh = CTV.rows * (CTV.h + CTV.gap) + CTV.gap, i, j;
    g.rect(x, y, W, Hh, { fill: '#15181f', stroke: INK, lw: 'fine' });
    for (i = 0; i < CTV.cols; i++) for (j = 0; j < CTV.rows; j++) {
      var tx = x + CTV.gap + i * (CTV.w + CTV.gap), ty = y + CTV.gap + j * (CTV.h + CTV.gap), k = i + j * 4, wall = ['#d9d2bd', '#c9ced2', '#dfe3e0', '#cdb99a'][k % 4];
      g.rect(tx, ty, CTV.w, CTV.h, '#2a3140'); g.rect(tx, ty + CTV.h * 0.35, CTV.w, CTV.h * 0.65, XS.col.mix(wall, '#2a3140', 0.35));
      g.rect(tx, ty + CTV.h * 0.3, CTV.w, 0.03, k % 3 ? '#c9a830' : '#e8e0c8');           // platform edge line
      if (k % 4 === 1) g.rect(tx + 0.05, ty + 0.02, CTV.w * 0.7, CTV.h * 0.26, XS.col.mix([B.C.central, B.C.wc, B.C.dlrL, '#888'][(k >> 2) % 4], '#2a3140', 0.4));   // a train in the frame
      if (g.px > 40) g.text(['P5', 'P6', 'P8', 'P9', 'NB', 'SB', 'CL', 'A', 'TH', 'P10', 'WK', 'MON'][k], tx + 0.06, ty + CTV.h - 0.06, { size: 0.05, fill: '#e8f0e0', align: 'left', minPx: 2, font: 'mono' });
    }
  };
  B.controlDesk = function (g, x, y) {
    g.rect(x, y, 2.0, 0.74, { fill: '#7c8590', stroke: INK, lw: 'fine' }); g.rect(x - 0.05, y + 0.72, 2.1, 0.06, { fill: '#c9ccc4', stroke: INK, lw: 'hair' });
    g.rect(x + 0.15, y + 0.78, 0.55, 0.04, '#2a2d36'); g.rect(x + 1.05, y + 0.78, 0.38, 0.32, { fill: '#2a2d36', stroke: INK, lw: 'hair' }); g.rect(x + 1.08, y + 0.82, 0.32, 0.25, '#7fb0c8');
    // PA microphone on a gooseneck, desk phone
    g.rect(x + 0.85, y + 0.78, 0.12, 0.05, '#2a2d36'); g.quad(x + 0.91, y + 0.83, x + 0.95, y + 1.05, x + 0.8, y + 1.12, { stroke: '#2a2d36', lw: 'fine' }); g.ellipse(x + 0.78, y + 1.13, 0.04, 0.03, '#2a2d36');
    g.rect(x + 1.6, y + 0.78, 0.25, 0.07, { fill: '#e2e0d6', stroke: INK, lw: 'hair' });
    if (g.px > 30) { g.text('PA', x + 0.9, y + 0.55, { size: 0.09, fill: '#fff', minPx: 3, font: 'display' }); g.rect(x + 0.2, y + 0.3, 0.12, 0.12, '#d83a2c'); }
  };
  // people moving on the camera tiles
  S.mid({ z: 12, name: 'cctv dots', minPx: 14, bbox: [H.office[0], H.fl + 1, H.office[0] + 3.2, H.fl + 2.6] }, function (g, t) {
    if (S.state.night > 0.5) return; var x = H.office[0] + 0.25, y = H.fl + 1.15, i, j, n;
    for (i = 0; i < CTV.cols; i++) for (j = 0; j < CTV.rows; j++) { var tx = x + CTV.gap + i * (CTV.w + CTV.gap), ty = y + CTV.gap + j * (CTV.h + CTV.gap), k = i + j * 4, pts = [];
      for (n = 0; n < 3 + (k % 4); n++) pts.push(tx + 0.04 + XS.loop(t * (0.05 + 0.03 * XS.hash(k, n)) + XS.hash(n, k), 1) * (CTV.w - 0.08), ty + 0.1 + XS.hash(k * 3, n) * 0.12);
      g.dots(pts, 0.016, { fill: '#e6edf0' }); }
  });

  /* ================= Z03 London Mithraeum ================= */
  S.back({ z: -15, name: 'fit:mithraeum' }, function (g) {
    var m = W.mith, y = m[2], x0 = m[0] + 3, x1 = m[1] - 3;
    g.rect(x0 - 1.5, y, x1 - x0 + 3, 0.18, '#57504a');
    // the ruin, long side on: apse at the left (west), sleeper walls, column pads; ragstone with tile courses
    g.path(function (c) { c.moveTo(x0 + 2.2, y + 0.18); c.lineTo(x0, y + 0.18); c.quadraticCurveTo(x0 - 1.2, y + 0.7, x0, y + 1.25); c.lineTo(x0 + 2.2, y + 1.05); c.closePath(); }, { fill: '#8d8474', stroke: INK, lw: 'fine' });
    K.ashlar(g, x0 + 2.2, y + 0.18, x1 - x0 - 2.2, 0.75, { color: '#8d8474', course: 0.19, outline: true }); g.rect(x0 + 2.2, y + 0.55, x1 - x0 - 2.2, 0.07, '#a3523a');
    for (var i = 0; i < 7; i++) g.rect(x0 + 3.4 + i * 1.9, y + 0.93, 0.6, 0.16, { fill: '#a39a88', stroke: INK, lw: 'hair' });
    g.rect(x1 - 0.4, y + 0.18, 0.4, 1.3, { fill: '#8d8474', stroke: INK, lw: 'fine' }); g.circle(x0 + 0.6, y + 0.36, 0.28, { fill: '#20222a', stroke: '#a39a88', lw: 'fine' });
    g.lightPoly([x0, y + 0.2, x1, y + 0.2, x1 + 1, y + 3.4, x0 - 1, y + 3.4], 0.07);
    // perimeter walkway rail and the mezzanine finds case
    K.railing(g, m[0] + 0.4, y + 0.18, m[1] - 0.4, y + 0.18, { h: 1.0, color: 'darkSteel', posts: 2 });
    g.rect(m[1] - 5.5, y + 2.4, 5.5, 0.12, '#4a4750'); K.shelf(g, m[1] - 4.8, y + 2.52, 3.4, 1.4, { goods: 'jars', rows: 3 });
  });
  B.crowd(6, W.mith[0] + 2, W.mith[1] - 7, W.mith[2] + 0.18, 140, { jit: 0.4, costume: function (s) { return Cs.tourist(s, { hat: ['none', 'none', 'headscarf', 'none', 'fedora', 'none'][s % 6] }); }, role: 'Visitor', note: 'Looking at a temple of Mithras built about AD 240', z: 46 });
  S.person({ name: 'Dr Helen Ostrowska', role: 'Mithraeum guide', note: 'Explains that the temple was found by accident on a bomb site in 1954.', costume: Cs.office(77, { top: '#1b1b22', bottom: '#1b1b22' }), at: [W.mith[1] - 4, W.mith[2] + 0.18], facing: -1, pose: 'point' });

  /* ================= Z05/Z06 Waterloo & City ================= */
  S.back({ z: -15, name: 'fit:w&c' }, function (g) {
    B.strip(g, WC.x0 + 1, WC.buf - 1, WC.crown - 0.25); B.names(g, WC.x0 + 6, WC.x1 - 4, WC.plat + 1.95, 'BANK', C.wc, 15);
    [-255, -236, -214, -193].forEach(function (x) { B.bench(g, x, WC.plat); });
    if (g.px > 7) { g.rect(WC.x0 + 3, WC.plat + 2.75, WC.x1 - WC.x0 - 6, 0.22, '#f5f2e6'); g.line(WC.x0 + 6, WC.plat + 2.86, WC.x1 - 9, WC.plat + 2.86, { stroke: C.wc, lw: 1.5 }); g.circle(WC.x0 + 6, WC.plat + 2.86, 0.09, { fill: '#fff', stroke: INK, lw: 'hair' }); g.circle(WC.x1 - 9, WC.plat + 2.86, 0.09, { fill: '#fff', stroke: INK, lw: 'hair' }); }
    g.rect(WC.x0 + 0.02, WC.plat, 0.35, 3.2, '#c9c0a8'); K.clock(g, WC.x0 + 2.4, WC.plat + 3.3, 0.3);
    // running tunnel: cable brackets, tunnel telephone wires, a light every 12 m, draught relief
    var r = WC.run, x; if (g.px > 5) { for (var k = 0; k < 6; k++) g.line(r.x0, r.inv + 1.4 + k * 0.17, r.x1, r.inv + 1.4 + k * 0.17, { stroke: k === 2 ? '#a33' : '#15171c', lw: 'fine' }); g.line(r.x0, r.crown - 0.9, r.x1, r.crown - 0.9, { stroke: '#c9803a', lw: 'hair' }); g.line(r.x0, r.crown - 1.0, r.x1, r.crown - 1.0, { stroke: '#c9803a', lw: 'hair' }); }
    for (x = -336; x < r.x1; x += 12) K.lamp(g, x, r.crown - 0.35, { type: 'bulkhead', on: true, pool: 1.2 });
    g.rect(-316.5, r.crown, 1.8, 12.9, { fill: '#59606b', stroke: INK, lw: 'fine' });
    if (g.px > 20) { g.line(-229, WC.plat + 0.03, -228.2, WC.plat + 0.06, { stroke: '#7a2f3a', lw: 2 }); }
  });
  B.crowd(26, WC.x0 + 4, WC.x1 - 3, WC.plat, 200, { svc: 'wc7', refill: 60 });
  B.alight('wc7', 16, [-181, -181, -265], WC.plat, 2300, { note: 'Off the Drain from Waterloo, heading for the travolators' });
  S.mid({ z: 47, name: 'w&c benches (near)', minPx: 4, bbox: [-256, WC.plat, -190, WC.plat + 1] }, function (g) { if (S.state.night > 0.5) return; [-255, -236, -214, -193].forEach(function (x) { B.bench(g, x, WC.plat); }); });
  [[-255, 0.55], [-236, 1.5], [-214, 0.6], [-214, 1.6], [-193, 1.1]].forEach(function (q, i) { S.person({ costume: B.commuter(260 + i), role: 'Passenger', note: 'Sitting this one out', at: [q[0] + q[1], WC.plat], facing: i % 2 ? -1 : 1, pose: i === 2 ? 'sit+read' : 'sit', z: 48, hidden: function () { return S.state.night > 0.5; } }); });   // on the benches (x = bench left end)
  B.walkers(14, ['wcP'], 23, { roam: 0 });

  /* ================= Z07/Z08 travolator passage, old slope ================= */
  S.back({ z: -15, name: 'fit:passage' }, function (g) {
    var P = B.PASS; B.strip(g, P.x0, P.x1, P.ceil - 0.08); B.sign(g, -80, P.fl + 1.7, 6.5, 0.6, '← WATERLOO & CITY    WAY OUT →', C.wc);
    for (var x = -86; x < -62; x += 4.2) if (Math.abs(x + 77) > 4) g.rect(x, P.fl + 0.9, 3, 1.3, { fill: ['#c9503c', '#3d6fa8', '#e2b23a', '#4d9a6a'][Math.abs(x | 0) % 4], stroke: INK, lw: 'hair', alpha: 0.85 });
    // Z08 the 1898 sloping subway seen through a wall broken away (far layer): dim glazed tiles, a wet-floor cone
    var u0 = 0.36, u1 = 0.6, ax = TR.bot[0] + (TR.top[0] - TR.bot[0]) * u0, ay = TR.bot[1] + (TR.top[1] - TR.bot[1]) * u0, bx = TR.bot[0] + (TR.top[0] - TR.bot[0]) * u1, by = TR.bot[1] + (TR.top[1] - TR.bot[1]) * u1;
    g.poly([ax, ay + 0.75, bx, by + 0.75, bx - 0.6, by + 2.9, ax + 0.8, ay + 3.0], { fill: '#b9b29a', stroke: INK, lw: 'obj' }); g.poly([ax + 0.3, ay + 0.75, bx - 0.2, by + 0.75, bx - 0.2, by + 0.86, ax + 0.3, ay + 0.86], '#8d8878');
    var cy = travY(-133.75) + 0.86; g.poly([-134, cy, -133.75, cy + 0.55, -133.5, cy], { fill: C.yellow, stroke: INK, lw: 'hair' });
  });
  S.person({ role: 'Cleaner', note: 'Mopping the 1898 sloping subway: 340 ft long, and now hardly used.', costume: Cs.cleaner(31, { top: '#2f8f8a' }), at: [-131, travY(-131) + 0.86], facing: -1, pose: 'mop', scale: 0.92, z: 20 });

  /* ================= Z09/Z10 main ticket hall and the services above it ================= */
  S.back({ z: -15, name: 'fit:ticket hall' }, function (g) {
    var y = H.fl, x;
    B.strip(g, H.x0 + 1, H.x1 - 1, H.ceil - 0.1);
    H.gates.forEach(function (gx) { B.gate(g, gx, y); B.gate(g, gx + 0.5, y + 0.001); g.rect(gx - 0.9, y + 2.2, 2.4, 0.5, { fill: C.blue }); g.text('TICKETS', gx + 0.3, y + 2.45, { size: 0.26, fill: '#fff', font: 'display', minPx: 4 }); });
    for (x = -48; x < -41; x += 1.15) B.tvm(g, x < -45 ? x : x + 0.0, y);
    // glazed station control office: CCTV wall and the mimic panel with line-colour lamps
    g.rect(H.office[0], y, 6, 2.7, { fill: '#cfdfe4', stroke: INK, lw: 'fine' }); B.cctvWall(g, H.office[0] + 0.25, y + 1.15); B.controlDesk(g, H.office[0] + 0.25, y);
    g.rect(H.office[0] + 3.2, y + 1.2, 2.5, 1.2, { fill: '#1d2230', stroke: INK, lw: 'hair' }); [C.central, C.northern, C.wc, C.dlrL, C.district, C.circle].forEach(function (col, i) { g.line(H.office[0] + 3.4, y + 1.35 + i * 0.17, H.office[0] + 5.5, y + 1.35 + i * 0.17, { stroke: col === C.northern ? '#aaa' : col, lw: 1.3 }); });
    // florist and key-cutting kiosks, memorial plaque, lost-property shelf
    g.rect(-58.5, y, 3.2, 2.5, { fill: '#5d8a5a', stroke: INK, lw: 'fine' }); g.rect(-58.3, y + 0.9, 2.8, 1.3, '#e9f1e1'); if (g.px > 9) { var pts = []; for (var i = 0; i < 16; i++) pts.push(-58.1 + (i % 8) * 0.34, y + 1.1 + (i > 7 ? 0.5 : 0) + XS.hash(i, 3) * 0.2); g.dots(pts, 0.11, { fill: '#e8597a' }); g.dots(pts.map(function (v, j) { return j % 2 ? v + 0.12 : v + 0.15; }), 0.09, { fill: '#f2c230' }); }
    g.rect(-9.5, y, 2.6, 2.5, { fill: '#a8483a', stroke: INK, lw: 'fine' }); g.rect(-9.3, y + 1.0, 2.2, 1.1, '#f1e6c8'); g.text('KEYS · HEELS', -8.2, y + 2.28, { size: 0.2, fill: '#fff', minPx: 4, font: 'display' });
    g.rect(-40.4, y + 1.45, 0.8, 0.6, { fill: '#8b7a55', stroke: INK, lw: 'hair' }); g.rect(-40.33, y + 1.52, 0.66, 0.46, { stroke: '#d8c690', lw: 'hair' }); if (g.px > 40) { g.text('11 JANUARY 1941', -40, y + 1.85, { size: 0.065, fill: '#2a2418', minPx: 3 }); g.text('in memory of the 56', -40, y + 1.7, { size: 0.05, fill: '#2a2418', minPx: 3 }); }
    K.shelf(g, 3.2, y + 1.2, 1.6, 0.8, { goods: 'mixed', rows: 1 });
    B.sign(g, -29, y + 2.25, 5.5, 0.55, 'CENTRAL  ·  NORTHERN  ·  DLR  ↓', C.central);
    if (g.px > 14) { g.rect(-37.6 - 1.1, y, 2.2, 0.025, C.yellow); if (g.px > 30) g.text('BUSKING PITCH', -37.6, y + 0.06, { size: 0.07, fill: '#7a6a2a', minPx: 3 }); }
    // staff mess (kettle, lockers, rota board) and crypt connector
    K.locker(g, 2.3, -9, 1.8, 1.9, { color: 'navy' }); K.table(g, 5.2, -9, 1.6, { items: 'food' }); K.chair(g, 7.4, -9, { type: 'office', facing: -1 }); g.rect(8.4, -7.6, 1.2, 0.9, { fill: '#f4f1e4', stroke: INK, lw: 'hair' });
  });
  S.back({ z: -45, name: 'fit:services raft' }, function (g) {
    // Z10: mains and ducts packed between the hall roof and the road, and beside it
    K.pipe(g, [[-70, -1.55], [-60.6, -1.55]], 0.9, { color: 'castIron', flanges: true, every: 3.6 }); K.pipe(g, [[12.6, -1.55], [25, -1.55]], 0.9, { color: 'castIron', flanges: true, every: 3.6 });
    K.pipe(g, [[-70, -2.45], [-61, -2.45]], 0.45, { color: 'yellow' }); K.pipe(g, [[13, -2.45], [21.4, -2.45]], 0.45, { color: 'yellow' });
    if (g.px > 6) { for (var i = 0; i < 9; i++) g.circle(-66 + (i % 3) * 0.32, -0.75 - Math.floor(i / 3) * 0.3, 0.12, { fill: '#b9a37a', stroke: INK, lw: 'hair' }); for (var x = H.x0 + 1; x < H.x1 - 1; x += 0.8) if (Math.abs(x + 54.5) > 4 && Math.abs(x + 21.5) > 4 && Math.abs(x - 6.5) > 4) g.circle(x, H.roof - 0.25 - (Math.round(x * 5) % 3) * 0.22, 0.09, { fill: ['#15171c', '#a33', '#15171c', '#2a6fb0'][Math.abs(Math.round(x * 5)) % 4] }); }
    g.ellipse(-64, -3.9, 0.55, 0.75, { cut: 'brick' }); g.ellipse(-64, -3.9, 0.4, 0.6, '#2b2a33'); g.ellipse(-64, -4.3, 0.25, 0.1, XS.mat.sewage.base);
  });
  S.person({ name: 'Desmond Achebe', role: 'Station controller', note: 'Twelve camera views on the wall, a PA microphone and the line mimic. If a platform fills up he holds people at the gates.', costume: B.staff(41, { tabard: undefined }), at: [-16.2, H.fl], facing: -1, pose: 'sit+type', z: 40 });
  S.person({ role: 'Florist', note: 'Tulips sell best on Fridays.', costume: Cs.office(43, { top: '#4d7a4a', garment: 'apron', garmentColor: '#3a5a3a' }), at: [-56.2, H.fl], facing: 1, pose: 'reach' });
  S.person({ name: 'Leroy', role: 'Busker (saxophone)', note: 'On the painted pitch in the ticket hall until 10 o\'clock.', costume: Cs.busker(45, { hat: 'fedora' }), at: [-37.6, H.fl], facing: 1, pose: 'drink', prop: 'bottle' });
  S.person({ role: 'Gateline staff', note: 'Ready to open two more gates when the Drain empties.', costume: B.staff(47), at: [-33, H.fl], facing: -1, pose: 'stand', prop: 'radio' });
  S.person({ role: 'Off shift', note: 'Tea, two sugars, and the rota board.', costume: B.staff(49, { tabard: undefined }), at: [7.4, -9], facing: -1, pose: 'sit+drink', prop: 'mug' });
  B.crowd(6, -48.4, -42.6, H.fl, 300, { jit: 0.25, pose: 'press', note: 'Paying at a ticket machine by phone', z: 44 });
  B.walkers(34, ['hall', 'junction', 'mid'], 25);

  /* ================= Z12 Central line platforms + Z13 chamber ================= */
  S.back({ z: -15, name: 'fit:central' }, function (g) {
    B.strip(g, CEN.x0 + 1, CEN.x1 - 1, CEN.crown - 0.25); B.names(g, CEN.x0 + 5, CEN.x1 - 8, CEN.plat + 1.95, 'BANK', C.central, 15);
    [-138, -112, -88, -48, -24].forEach(function (x) { B.bench(g, x, CEN.plat); });
    g.rect(CEN.x1 - 0.4, CEN.plat, 0.4, 3.4, '#c9c0a8'); g.rect(CEN.x0, CEN.plat, 0.4, 3.4, '#c9c0a8');
    // headwall kit: clock, convex mirror, monitor bank, block marker board
    K.clock(g, CEN.x0 + 2.2, CEN.plat + 3.3, 0.3); g.circle(CEN.x0 + 3.6, CEN.plat + 2.5, 0.38, { fill: '#cfe3ea', stroke: INK, lw: 'fine' }); K.screen(g, CEN.x0 + 4.6, CEN.plat + 2.2, 1.5, 0.7, { kind: 'lines', seed: 9 });
    if (g.px > 12) for (var i = 0; i < 4; i++) g.rect(CEN.x0 + 0.5, CEN.plat + 0.6 + i * 0.3, 0.5, 0.15, i % 2 ? '#fff' : '#2a55b0');
    B.sign(g, -64.5, CEN.plat + 2.75, 5, 0.55, 'NORTHERN · DLR  ↓', C.northern);
    // chamber between the platforms: the escalator machine room perched above the top comb
    var ch = CEN.chamber, cx0 = ch[0] + 0.5, cx1 = ch[1] - 0.5;
    // the upper chamber (9.5 m high): crane beam for lifting machinery, supply duct, cable trays, louvres, a catwalk
    K.ibeam(g, cx0, ch[3] - 0.9, cx1, ch[3] - 0.9, 0.45, { color: 'yellow' }); g.rect(cx0 + 5.5, ch[3] - 1.9, 0.9, 0.55, { fill: '#c9a227', stroke: INK, lw: 'fine' }); g.line(cx0 + 5.95, ch[3] - 1.9, cx0 + 5.95, -14.2, { stroke: INK, lw: 'fine' }); g.rect(cx0 + 5.7, -14.5, 0.5, 0.3, '#59606d');
    K.duct(g, [[cx0, ch[3] - 2.4], [cx1, ch[3] - 2.4]], 0.8, { color: 'zinc' }); for (var lv = 0; lv < 3; lv++) g.rect(cx1 - 3.2 + lv * 0.9, ch[3] - 4.2, 0.7, 1.1, { fill: '#7a8594', stroke: INK, lw: 'hair' });
    if (g.px > 6) { for (var ct = 0; ct < 3; ct++) g.line(cx0, -13.6 + ct * 0.22, cx1 - 4, -13.6 + ct * 0.22, { stroke: ct === 1 ? '#a33' : '#15171c', lw: 'fine' }); }
    g.rect(cx0, -12.95, 6.5, 0.12, '#59606d'); K.railing(g, cx0, -12.83, cx0 + 6.5, -12.83, { h: 0.9, color: 'yellow', posts: 1.1 }); K.ladder(g, cx0 + 6.2, -15.6, -12.83, { color: 'steel' });
    B.sign(g, cx0 + 1, -12.2, 5.2, 0.5, 'ESCALATOR MACHINE ROOM', '#888');
    g.rect(ch[0] + 1, -16, 6, 0.2, { fill: '#8f959c', stroke: INK, lw: 'fine' }); K.motor(g, ch[0] + 1.6, -15.8, 2.2, 1.1, { color: 'orange' }); K.panel(g, ch[0] + 4.6, -15.8, 1.2, 1.7, { seed: 12 }); B.strip(g, ch[0] + 1, ch[1] - 1, ch[3] - 0.3);
    if (g.px > 8) for (var k = 0; k < 9; k++) g.line(CEN.run.x0, CEN.run.inv + 1.2 + k * 0.16, CEN.x0, CEN.run.inv + 1.2 + k * 0.16, { stroke: k === 3 ? '#a33' : '#15171c', lw: 'fine' });
  });
  B.crowd(44, CEN.x0 + 3, CEN.x1 - 3, CEN.plat, 400, { svc: 'cenW', refill: 55 });
  B.alight('cenW', 16, [-68, -16, -16], CEN.plat, 2400, { note: 'Off the Central line: down to the Northern line by the 2022 link, or up to the street' });
  B.crowd(5, -70, -62, CEN.plat + 0.0, 480, { note: 'Coming up from the 2022 link', z: 20, scale: 0.94 });
  S.person({ name: 'Marta Kowalczyk', role: 'Platform staff', note: 'Central line, westbound: "please use the whole length of the platform".', costume: B.staff(51), at: [-120, CEN.plat], facing: 1, pose: function (t) { return B.atPlatform('cenW', B.trainTime(S)) ? 'pointUp' : 'stand'; }, prop: 'baton' });
  B.walkers(16, ['cenP', 'mid'], 27, { roam: 0.5 });
  /* mice between the rails: they vanish 3 s before a train and come back 5 s after it has gone (story S13) */
  [0, 1, 2].forEach(function (i) {
    S.person({ critter: 'rat', role: 'Tube mouse', name: ['Mind', 'The', 'Gap'][i], note: 'Lives on crumbs. Feels a train coming through the rails before you can hear it.', scale: 0.45, minPx: 40, z: 12,
      at: function (t) { return [-90 + 22 * Math.sin(t * 0.31 + i * 2.1) + i * 6, CEN.rail - 0.16]; }, facing: function (t) { return Math.cos(t * 0.31 + i * 2.1) > 0 ? 1 : -1; },
      hidden: function () { var t = B.trainTime(S), sv = B.SVC.cenW; for (var k = 0; k < 3; k++) { var ta = ((t - sv.arr[k] + 60) % 240 + 240) % 240 - 60; if (ta > -13 && ta < sv.dwell + 15) return true; } return false; } });
  });

  /* ================= Z14 walkway tunnel, west half; Z17 interchange; Z18 spiral ================= */
  S.back({ z: -15, name: 'fit:walkway+mid' }, function (g) {
    B.strip(g, WK.x0, WK.x1 - 2, WK.ceil - 0.12); B.sign(g, -42.8, WK.fl + 2.6, 3.4, 0.55, 'CENTRAL ↑', C.central); B.sign(g, 44, WK.fl + 2.9, 5, 0.55, 'NORTHERN · DLR →', C.northern);
    if (g.px > 6) for (var x = WK.x0 + 2; x < WK.x1 - 3; x += 2.4) g.line(x, WK.fl + 1.2, x, WK.ceil - 0.5, { stroke: 'rgba(90,100,120,0.25)', lw: 'hair' });
    if (g.px > 24) g.text('↻ 90°', 0.8, WK.fl + 3.2, { size: 0.35, fill: '#b23a2a', align: 'left', minPx: 6 });
    var M = B.MID; B.strip(g, M.x0 + 1, M.x1 + 2, M.ceil - 0.1); B.sign(g, -3, M.fl + 2.1, 4.6, 0.5, '← CENTRAL', C.central); B.sign(g, 38, M.fl + 2.1, 5.2, 0.5, 'NORTHERN · DLR ↓', C.northern);
    if (g.px > 14) { g.rect(22 - 1.1, M.fl, 2.2, 0.025, C.yellow); if (g.px > 30) g.text('BUSKING PITCH', 22, M.fl + 0.06, { size: 0.07, fill: '#7a6a2a', minPx: 3 }); }
    // spiral emergency stair: about 80 steps round a central column
    var sp = B.SPIRAL, n = 26, c = g.ctx; g.rect(15.85, sp[2], 0.3, sp[3] - sp[2], { fill: '#5a6270', stroke: INK, lw: 'hair' });
    c.beginPath(); for (var i = 0; i < n; i++) { var y0 = sp[2] + (sp[3] - sp[2]) * i / n, y1 = sp[2] + (sp[3] - sp[2]) * (i + 1) / n; c.moveTo(i % 2 ? sp[0] + 0.2 : sp[1] - 0.2, y0); c.lineTo(i % 2 ? sp[1] - 0.2 : sp[0] + 0.2, y1); } g.paint({ stroke: '#3d4654', lwWorld: 0.12, minLw: 0.7 });
    g.rect(sp[0], B.MID.fl, 0.12, 2.1, '#3a5a8a'); g.rect(ol(0), -20, 0.14, 2.2, '#5a4a36'); function ol(i) { return B.OLDLIFT[i]; }
  });
  B.violinist = S.person({ name: 'Sofia Lindqvist', role: 'Busker (violin)', note: 'Licensed pitch No. 2. Bach before nine, film themes after.', costume: Cs.busker(61, { top: '#1b1b22', garment: 'longcoat', garmentColor: '#1b1b22', prop: null }), at: [22, B.MID.fl], facing: -1, pose: 'violin' });
  S.person({ role: 'Tourist', note: 'Took the emergency stairs by mistake. About eighty steps. Regrets it.', costume: Cs.tourist(63), at: [16.9, -12.4], facing: -1, pose: 'lean', z: 46 });
  B.walkers(15, ['mid', 'walk', 'cenP'], 29);
  B.walkers(12, ['walk', 'norP'], 31, { roam: 0.9 });
});
