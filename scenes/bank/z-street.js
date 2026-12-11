/* BANK part — everything above ground. The buildings stand BEHIND the cut (flat, lighter, one shadow tone);
   only the Monument column and the Cannon Street block are opened up. Also: buses, cyclists, statues, street people. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume, G = B.ground, COL = B.COL;
  var STONE = C.stone, SH = C.stoneSh;
  function lit(seed) { var n = (B.nightDrawn = S.state.night > 0.5); return n ? (XS.hash(seed, 77) < 0.22 ? '#ffe9a0' : '#27304a') : (XS.hash(seed, 78) < 0.5 ? '#9db4c4' : '#8aa3b6'); }
  /* generic facade: rusticated base, window grid, cornice. o: color, floorH, bay, glass, attic, base */
  function block(g, x0, x1, top, o) {
    o = o || {}; var y0 = Math.min(G(x0), G(x1)) - 0.2, col = o.color || STONE, fh = o.floorH || 3.9, bay = o.bay || 3.2, base = o.base == null ? 5.2 : o.base, w = x1 - x0, i, j, seed = Math.round(x0 * 3);
    g.rect(x0, y0, w, top - y0, { fill: col, stroke: INK, lw: 'obj' }); g.shade(x1 - w * 0.12, y0, w * 0.12, top - y0, 0.1);
    if (base) { g.rect(x0, y0, w, base, XS.col.shade(col, -0.1)); if (g.px > 4) for (j = 1; j < 6; j++) g.line(x0, y0 + j * base / 6, x1, y0 + j * base / 6, { stroke: 'rgba(60,56,48,0.3)', lw: 'hair' }); }
    var nb = Math.max(1, Math.floor((w - 1.2) / bay)), bw = (w - 1.2) / nb, nf = Math.floor((top - y0 - base - 1.2) / fh), c = g.ctx;
    if (g.px > 2.2) {
      for (j = 0; j < nf; j++) for (i = 0; i < nb; i++) { var wx = x0 + 0.6 + i * bw + bw * (o.glass ? 0.06 : 0.25), wy = y0 + base + 0.9 + j * fh; g.rect(wx, wy, bw * (o.glass ? 0.88 : 0.5), fh * (o.glass ? 0.78 : 0.56), lit(seed + i * 7 + j * 131)); }
      if (base) for (i = 0; i < nb; i++) { var ax = x0 + 0.6 + i * bw + bw * 0.5; if (o.arcade) { g.rect(ax - bw * 0.36, y0, bw * 0.72, base * 0.84, '#4d5361'); } else g.path(function (c) { K.archPath(c, ax, y0 + base * 0.52, bw * 0.5, bw * 0.25, base * 0.52 - 0.2, 'round'); }, { fill: lit(seed + i * 3 + 900) }); }
    }
    g.rect(x0 - 0.3, top - 0.6, w + 0.6, 0.6, { fill: XS.col.shade(col, 0.06), stroke: INK, lw: 'fine' }); if (base) g.rect(x0 - 0.15, y0 + base, w + 0.3, 0.3, { fill: XS.col.shade(col, 0.06), stroke: INK, lw: 'hair' });
    if (o.attic) { g.rect(x0 + w * 0.12, top, w * 0.76, o.attic, { fill: XS.col.shade(col, -0.14), stroke: INK, lw: 'fine' }); }
  }
  function portico(g, x0, x1, y0, colH, n, o) {
    o = o || {}; var w = x1 - x0, i; g.rect(x0, y0, w, 0.5, { fill: SH, stroke: INK, lw: 'fine' }); g.rect(x0 + 0.5, y0 + 0.5, w - 1, colH, '#8f8a7c');
    for (i = 0; i < n; i++) K.column(g, x0 + 1 + (w - 2) * i / (n - 1), y0 + 0.5, colH, { order: o.order || 'corinthian', d: o.d || 1.0, color: STONE });
    g.rect(x0, y0 + 0.5 + colH, w, 1.3, { fill: STONE, stroke: INK, lw: 'fine' }); if (!o.flat) g.poly([x0 - 0.3, y0 + colH + 1.8, x1 + 0.3, y0 + colH + 1.8, (x0 + x1) / 2, y0 + colH + 1.8 + w * 0.17], { fill: STONE, stroke: INK, lw: 'obj' });
  }

  /* ================= LEG 1 buildings ================= */
  S.back({ z: -70, name: 'bld:bloomberg' }, function (g) {
    var x0 = -345, x1 = -282, y0 = G(-300) - 0.2, i, j; g.rect(x0, y0, x1 - x0, 40 - y0, { fill: '#c9a877', stroke: INK, lw: 'obj' }); g.rect(x0, y0, x1 - x0, 5.6, '#59514a');
    for (j = 0; j < 8; j++) { g.rect(x0, y0 + 5.6 + j * 4.2, x1 - x0, 3.2, lit(j * 9 + 5)); }
    if (g.px > 2.5) { var c = g.ctx; c.beginPath(); for (i = x0 + 1; i < x1; i += 1.5) { c.rect(i, y0 + 5.6, 0.45, 33.6); } g.paint({ fill: '#8b6a3c' }); }
    for (j = 0; j <= 8; j++) g.rect(x0, y0 + 5.0 + j * 4.2, x1 - x0, 0.9, { fill: '#c9a877', stroke: INK, lw: 'hair' });
    g.rect(x0 + 8, 40, 44, 3.5, { fill: '#8f8a80', stroke: INK, lw: 'fine' });
    for (i = x0 + 2; i < -314; i += 5.5) g.rect(i, y0, 4.2, 4.8, '#3e3a38');
    // water-sculpture basins at pavement level
    g.rect(-336, G(-336), 8, 0.25, { fill: '#7a5a34', stroke: INK, lw: 'hair' }); g.rect(-335.6, G(-336) + 0.12, 7.2, 0.14, XS.mat.water.base);
  });
  S.back({ z: -70, name: 'bld:leg1' }, function (g) {
    block(g, -281, -252, 26, { color: '#d9d2c0', glass: true, bay: 3.6 });
    // St Stephen Walbrook: Wren's dome and steeple
    var y0 = G(-237) - 0.2; g.rect(-250, y0, 25, 12, { fill: STONE, stroke: INK, lw: 'obj' }); g.shade(-229, y0, 4, 12, 0.1);
    [-246, -240.5, -235].forEach(function (x) { K.window(g, x, y0 + 4.5, 2, 4.2, { type: 'arch', glass: lit(x) }); });
    g.path(function (c) { c.moveTo(-246, y0 + 12); c.quadraticCurveTo(-246, y0 + 19.5, -238.5, y0 + 19.8); c.quadraticCurveTo(-231, y0 + 19.5, -231, y0 + 12); c.closePath(); }, { fill: '#8fa7a0', stroke: INK, lw: 'obj' }); g.rect(-239.1, y0 + 19.6, 1.2, 1.8, { fill: STONE, stroke: INK, lw: 'fine' });
    g.rect(-229.5, y0, 4.5, 19, { fill: XS.col.shade(STONE, -0.05), stroke: INK, lw: 'obj' }); g.rect(-229, y0 + 19, 3.5, 3.5, { fill: STONE, stroke: INK, lw: 'fine' }); g.poly([-228.6, y0 + 22.5, -225.9, y0 + 22.5, -227.25, y0 + 30.5], { fill: '#8fa7a0', stroke: INK, lw: 'fine' });
    block(g, -224, -217, 20, { bay: 3 });
    // Mansion House: rusticated base, six-column Corinthian portico, pediment
    y0 = G(-180) - 0.2; g.rect(-215, y0, 65, 22, { fill: STONE, stroke: INK, lw: 'obj' }); g.rect(-215, y0, 65, 5, SH); g.shade(-158, y0, 8, 22, 0.1);
    if (g.px > 2.2) for (var i = 0; i < 13; i++) { var wx = -213 + i * 4.85; if (i < 4 || i > 8) { g.rect(wx, y0 + 7, 2, 4.2, lit(i)); g.rect(wx, y0 + 13.5, 2, 3.2, lit(i + 40)); } g.rect(wx + 0.2, y0 + 1, 1.6, 2.6, '#4d5361'); }
    portico(g, -196, -169, y0 + 5, 11.5, 6, { d: 1.25 }); g.rect(-215.3, y0 + 21.4, 65.6, 0.8, { fill: STONE, stroke: INK, lw: 'fine' }); g.rect(-205, y0 + 22.2, 45, 2.2, { fill: SH, stroke: INK, lw: 'fine' });
    block(g, -148, -112, 28, { color: '#e2dccb', bay: 3.4 }); block(g, -110, -70, 25, { color: '#d5d9dc', glass: true, bay: 4, attic: 3 });
    // plane tree
    K.tree(g, -230, G(-230), 11, { type: 'round', seed: 4 });
  });
  S.back({ z: -70, name: 'bld:junction' }, function (g) {
    // Bank of England: the set-back columned block behind Soane's windowless curtain wall
    g.rect(-58, 9, 50, 21, { fill: XS.col.shade(STONE, -0.04), stroke: INK, lw: 'obj' }); if (g.px > 2.2) { for (var i = 0; i < 12; i++) { g.rect(-56.5 + i * 4.1, 11.5, 2.2, 3.4, lit(i + 60)); g.rect(-56.5 + i * 4.1, 24.5, 2.2, 3, lit(i + 90)); } }
    portico(g, -46, -20, 15.5, 7.5, 8, { d: 0.9, flat: true }); g.poly([-44, 30, -22, 30, -33, 33.4], { fill: STONE, stroke: INK, lw: 'fine' });
    g.rect(-66, -0.2, 62, 10.2, { fill: STONE, stroke: INK, lw: 'obj' }); g.rect(-66, 9.2, 62, 0.9, { fill: XS.col.shade(STONE, 0.05), stroke: INK, lw: 'fine' }); g.shade(-10, -0.2, 6, 10.2, 0.1);
    if (g.px > 3) { for (var j = 1; j < 10; j++) g.line(-66, -0.2 + j * 0.93, -4, -0.2 + j * 0.93, { stroke: 'rgba(60,56,48,0.28)', lw: 'hair' }); for (var k = 0; k < 9; k++) { g.rect(-63 + k * 6.6, 1.2, 0.5, 7.4, SH); g.rect(-60.4 + k * 6.6, 2.4, 2.6, 4.6, XS.col.shade(STONE, -0.07)); } }
    g.rect(-38, -0.2, 6, 7.5, { fill: SH, stroke: INK, lw: 'fine' }); K.door(g, -36.4, 0, 2.8, 5, { type: 'panel', arch: true, color: 'bronze' });
    // Royal Exchange: eight-column portico at the fold
    g.rect(1, -0.2, 20, 17, { fill: XS.col.shade(STONE, -0.05), stroke: INK, lw: 'obj' }); portico(g, 0.5, 21.5, 0, 13.5, 8, { d: 1.2 });
    // St Mary Woolnoth: Hawksmoor's broad tower with twin turrets
    g.rect(22, 0, 26, 15, { fill: STONE, stroke: INK, lw: 'obj' }); g.rect(22, 0, 26, 4.4, SH); g.shade(44.5, 0, 3.5, 15, 0.1);
    [26, 32.5, 39].forEach(function (x) { K.window(g, x, 6.5, 2.4, 5, { type: 'arch', glass: lit(x) }); });
    g.rect(28.5, 15, 13, 9.5, { fill: STONE, stroke: INK, lw: 'obj' }); for (var q = 0; q < 6; q++) K.column(g, 29.6 + q * 2.16, 16.2, 6.4, { order: 'corinthian', d: 0.7, color: STONE });
    g.rect(28.2, 24.5, 13.6, 1, { fill: STONE, stroke: INK, lw: 'fine' }); [29, 36.5].forEach(function (x) { g.rect(x, 25.5, 4.5, 5, { fill: STONE, stroke: INK, lw: 'fine' }); g.rect(x + 1.3, 26.5, 1.9, 2.8, '#59606d'); g.rect(x - 0.2, 30.5, 4.9, 0.6, { fill: STONE, stroke: INK, lw: 'hair' }); for (var b = 0; b < 4; b++) g.rect(x + 0.3 + b * 1.15, 31.1, 0.5, 0.9, STONE); });
    K.door(g, 33.6, 0, 2.8, 4.2, { type: 'panel', arch: true, color: 'oak' });
    // nave interior glimpsed: black baldacchino
    g.rect(41, 1.2, 5, 0.2, '#6b5a4a');
  });
  /* ================= LEG 2 buildings ================= */
  S.back({ z: -70, name: 'bld:kws' }, function (g) {
    [[52, 88, 30, '#e2dccb'], [90, 132, 26, STONE], [134, 176, 34, '#cfd3d6', 1], [178, 206, 24, '#e6dccb'], [208, 232, 29, STONE]].forEach(function (b) { block(g, b[0], b[1], b[2], { color: b[3], glass: !!b[4], bay: b[4] ? 4 : 3.3, attic: 2.5 }); });
    // St Clement Eastcheap
    var y0 = G(244) - 0.2; g.rect(236, y0, 12, 11, { fill: '#e9e3d0', stroke: INK, lw: 'obj' }); K.window(g, 238, y0 + 4, 2, 4.4, { type: 'arch', glass: lit(238) }); K.window(g, 243, y0 + 4, 2, 4.4, { type: 'arch', glass: lit(243) });
    g.rect(247, y0, 5, 26, { fill: STONE, stroke: INK, lw: 'obj' }); g.rect(246.7, y0 + 26, 5.6, 0.8, { fill: STONE, stroke: INK, lw: 'fine' }); g.rect(248.4, y0 + 19, 2.2, 3.4, '#59606d'); K.clock(g, 249.5, y0 + 15.5, 0.9);
    block(g, 294, 333, 27, { color: '#ded8c6', bay: 3.4, attic: 2.5 }); K.tree(g, 320, G(320), 10, { type: 'round', seed: 9 });
  });
  /* Cannon Street over-station block: eight office storeys above the ticket hall, opened up */
  S.back({ z: -70, name: 'bld:cannon' }, function (g) {
    var h = B.CAN.hall, x0 = h[0] - 0.35, x1 = h[1] + 0.35, y = h[3] + 0.35, fh = 3.9, j, i;
    g.rect(x0, y, x1 - x0, B.CAN.top - y, { fill: '#b9bfc4', stroke: INK, lw: 'cut' });
    for (j = 0; j < 8; j++) { var fy = y + j * fh; g.rect(x0 + 0.5, fy + 0.45, x1 - x0 - 1, fh - 0.45, B.nightDrawn ? '#27304a' : (j % 2 ? '#edf0ee' : '#e6eaec')); g.rect(x0 + 0.5, fy + 0.45, x1 - x0 - 1, 0.1, '#8d949c'); g.shade(x0 + 0.5, fy + fh - 0.45, x1 - x0 - 1, 0.45, 0.14);
      if (j < 7) for (i = 0; i < 5; i++) { var dx = x0 + 3 + i * 6.3 + (j % 2) * 1.2; K.table(g, dx, fy + 0.55, 2.2, { items: 'papers', color: 'white', h: 0.74 }); K.chair(g, dx + 2.7, fy + 0.55, { type: 'office', facing: -1 }); if (g.px > 10) K.screen(g, dx + 0.7, fy + 1.3, 0.7, 0.45, { kind: 'lines', seed: i + j * 5 }); }
      if (j >= 5) { K.shrub(g, x1 - 2, fy + 0.55, 1.6); K.shrub(g, x0 + 2, fy + 0.55, 1.2); } }
    g.rect(x0, B.CAN.top, x1 - x0, 0.6, { fill: '#8d949c', stroke: INK, lw: 'fine' }); for (i = 0; i < 4; i++) g.rect(264 + i * 3.2, B.CAN.top + 0.6, 2.6, 1.6, { fill: '#9aa3ab', stroke: INK, lw: 'fine' });
    g.rect(270.5, B.CAN.plant[3], 3, y - B.CAN.plant[3], '#59606b');
  });
  var k, desks = 0;
  for (k = 0; k < 22; k++) { var fl = k % 7, ix = Math.floor(k / 7) + (k % 2); S.person({ role: 'Office worker', note: fl === 3 && ix < 2 ? 'In the 08:30 meeting that could have been an e-mail.' : 'At a desk above the station: the building was added once the work site was cleared.', costume: Cs.office(900 + k), at: [B.CAN.hall[0] - 0.35 + 3 + ix * 6.3 + (fl % 2) * 1.2 + 2.7, B.CAN.hall[3] + 0.35 + fl * 3.9 + 0.55], facing: -1, pose: k % 5 === 0 ? 'sit+drink' : 'sit+type', minPx: 3, z: 40 }); }
  /* ================= LEG 3 buildings and the Monument ================= */
  S.back({ z: -70, name: 'bld:leg3' }, function (g) {
    block(g, 337.6, 356.4, 22, { color: '#e2dccb', bay: 3.1, base: 0 }); block(g, 358, 392, 27, { color: STONE, bay: 3.4, attic: 2 }); block(g, 394, 434, 23, { color: '#d5d9dc', glass: true, bay: 4 }); block(g, 447, 484, 29, { color: '#e6dccb', bay: 3.3, attic: 2.5 }); block(g, 506, 520, 20, { bay: 3.2 });
  });
  S.back({ z: -68, name: 'the Monument' }, function (g) {
    var cx = COL.cx, b = COL.base, y, i, c = g.ctx;
    // pedestal, plinth steps, relief panel
    g.rect(cx - 5, b, 10, 0.9, { fill: SH, stroke: INK, lw: 'obj' }); K.ashlar(g, cx - 4, b + 0.9, 8, COL.ped - b - 0.9, { color: STONE, outline: true, course: 0.8 }); g.rect(cx - 4.4, COL.ped - 0.9, 8.8, 0.9, { fill: STONE, stroke: INK, lw: 'fine' }); g.rect(cx - 2.6, b + 2.6, 5.2, 5.6, { fill: SH, stroke: INK, lw: 'hair' });
    // shaft cut open down its axis: stone wall in section, the open well and the cantilevered spiral stair (311 steps)
    var r0 = 2.3, r1 = 2.0, y0 = COL.ped, y1 = COL.gal - 1.2;
    g.poly([cx - r0, y0, cx + r0, y0, cx + r1, y1, cx - r1, y1], { fill: '#d9d2bf', stroke: INK, lw: 'obj' });
    g.poly([cx - r0, y0, cx - r0 + 0.75, y0, cx - r1 + 0.7, y1, cx - r1, y1], { cut: 'stone', lw: 'cut' }); g.poly([cx + r0, y0, cx + r0 - 0.75, y0, cx + r1 - 0.7, y1, cx + r1, y1], { cut: 'stone', lw: 'cut' });
    c.beginPath(); for (i = 0, y = y0; y < y1 - 1.7; i++, y += 1.67) { c.moveTo(i % 2 ? cx - 1.45 : cx + 1.45, y); c.lineTo(i % 2 ? cx + 1.45 : cx - 1.45, y + 1.67); } g.paint({ stroke: '#8a8272', lwWorld: 0.16, minLw: 0.7 });
    if (g.px > 5) for (y = y0 + 6; y < y1; y += 9) g.rect(cx - r0 + 0.1, y, 0.5, 0.9, '#cfe1ee');
    // capital, caged gallery, drum and the gilded flaming urn
    g.poly([cx - r1, y1, cx + r1, y1, cx + 3.1, COL.gal - 0.3, cx - 3.1, COL.gal - 0.3], { fill: STONE, stroke: INK, lw: 'obj' }); g.rect(cx - 3.4, COL.gal - 0.3, 6.8, 0.3, { fill: STONE, stroke: INK, lw: 'obj' });
    g.rect(cx - 1.5, COL.gal, 3, 6, { fill: STONE, stroke: INK, lw: 'obj' }); K.door(g, cx - 0.5, COL.gal, 1, 2, { type: 'open' });
    g.path(function (c) { c.moveTo(cx - 1.5, COL.gal + 6); c.quadraticCurveTo(cx, COL.gal + 8.4, cx + 1.5, COL.gal + 6); c.closePath(); }, { fill: SH, stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(cx - 0.8, COL.gal + 7.3); c.quadraticCurveTo(cx - 1.9, COL.gal + 9.4, cx - 0.5, COL.gal + 10.2); c.quadraticCurveTo(cx - 1.2, COL.gal + 11.6, cx, COL.top); c.quadraticCurveTo(cx + 1.4, COL.gal + 11.2, cx + 0.5, COL.gal + 10.2); c.quadraticCurveTo(cx + 1.9, COL.gal + 9.4, cx + 0.8, COL.gal + 7.3); c.closePath(); }, { fill: XS.mat.gold.base, stroke: INK, lw: 'fine' });
  });
  S.front({ z: 3, name: 'Monument cage', minPx: 3 }, function (g) { K.railing(g, COL.cx - 3.3, COL.gal, COL.cx + 3.3, COL.gal, { h: 2.4, style: 'mesh', color: 'blackIron', posts: 1.1 }); });
  [[-2.6, 'photo'], [-1.9, 'point'], [2.0, 'wave'], [2.7, 'lean'], [-0.9, 'stand'], [1.2, 'photo']].forEach(function (p, i) { S.person({ role: 'Tourist', note: 'On the gallery, 45 m up: 311 steps, and a certificate at the bottom to prove it.', costume: Cs.tourist(950 + i), at: [COL.cx + p[0], COL.gal], facing: p[0] < 0 ? -1 : 1, pose: p[1], prop: p[1] === 'photo' ? 'camera' : undefined, minPx: 3 }); });
  for (k = 0; k < 9; k++) (function (k) { var per = 150, o = k / 9 * per; S.person({ role: 'Tourist', note: 'Climbing the Monument: 311 steps round an open well.', costume: Cs.tourist(970 + k), minPx: 3, z: 45,
    at: function (t) { var u = ((t + o) % per) / per, up = u < 0.5, v = up ? u * 2 : 2 - u * 2, y = COL.ped + v * (COL.gal - 3 - COL.ped), s = ((y - COL.ped) / 1.67) % 2; return [COL.cx + (s < 1 ? 1.45 - s * 2.9 : -1.45 + (s - 1) * 2.9), y]; },
    facing: function (t) { var u = ((t + o) % per) / per, v = u < 0.5 ? u * 2 : 2 - u * 2, s = ((v * (COL.gal - 3 - COL.ped)) / 1.67) % 2; return (s < 1 ? -1 : 1) * (u < 0.5 ? 1 : -1); }, pose: function (t) { return { pose: 'stairs', u: t * 0.6 }; } }); })(k);
  S.person({ role: 'Monument attendant', note: 'Sells the tickets and hands out the certificates.', costume: Cs.guardModern(990, { top: '#6a2a3a' }), at: [COL.cx - 5.6, G(492)], facing: -1, pose: 'stand' });

  /* ================= street furniture, statues ================= */
  S.back({ z: -60, name: 'street furniture' }, function (g) {
    // subway stair wells: railings and plain blue boxes
    B.HALL.stairs.forEach(function (s) { var up = s[1] > s[0] ? 1 : -1; K.railing(g, s[1] - up * 5.2, 0, s[1] + up * 0.2, 0, { h: 1.0, color: 'blackIron', posts: 1.3 }); g.rect(s[1] + up * 0.5 - 0.08, 0, 0.16, 3.1, { fill: '#22252e' }); B.sign(g, s[1] + up * 0.5 - 1.3, 3.1, 2.6, 0.9, 'SUBWAY · TRAINS'); });
    // Wellington on his horse; Greathead on the vent-shaft plinth
    K.ashlar(g, -14.5, 0, 4, 3.4, { color: STONE, outline: true }); K.horse(g, -12.5, 3.4, { facing: -1, moving: false, color: '#4a5a4a' }); K.person(g, -12.6, 4.55, { pose: 'ride', facing: -1, costume: { top: '#4a5a4a', bottom: '#4a5a4a', skin: '#4a5a4a', hair: '#4a5a4a', shoes: '#4a5a4a' } });
    g.rect(10, -2.1, 3, 2.1, '#59606b'); K.ashlar(g, 10, 0, 3, 3.2, { color: STONE, outline: true }); if (g.px > 6) for (var i = 0; i < 5; i++) g.line(10.4, 1.2 + i * 0.3, 12.6, 1.2 + i * 0.3, { stroke: '#6b5a3a', lw: 'fine' });
    K.person(g, 11.5, 3.2, { pose: 'stand', facing: -1, scale: 1.6, costume: { top: '#5a4a34', bottom: '#5a4a34', skin: '#5a4a34', hair: '#5a4a34', shoes: '#5a4a34', hat: 'bowler', hatColor: '#5a4a34', garment: 'longcoat', garmentColor: '#5a4a34' } });
    // traffic signals, lamp columns, dragon boundary mark, coffee cart, newspaper stand
    [-30, 26, 150, 330, 360].forEach(function (x) { g.rect(x - 0.07, G(x), 0.14, 3.2, '#22252e'); g.rect(x - 0.22, G(x) + 2.3, 0.44, 1.1, { fill: '#15171c', stroke: INK, lw: 'hair' }); });
    for (var x = -330; x < 515; x += 28) if (Math.abs(x - 498) > 12) K.lamp(g, x, G(x) + 6.5, { type: 'street', h: 6.5, on: false });
    g.rect(-48.9, 0, 2, 1.2, { fill: '#3d6b5a', stroke: INK, lw: 'fine' }); g.poly([-49.3, 2.3, -46.5, 2.3, -46.9, 2.0, -48.9, 2.0], { fill: '#e8dcc0', stroke: INK, lw: 'hair' }); g.line(-48.8, 1.2, -48.8, 2.0, { stroke: INK, lw: 'fine' }); g.line(-47, 1.2, -47, 2.0, { stroke: INK, lw: 'fine' });
    g.rect(-3.2, 0, 1.2, 1.1, { fill: '#b33a2c', stroke: INK, lw: 'fine' }); g.rect(27.4, 0, 0.5, 1.6, { fill: '#c9ccd0', stroke: INK, lw: 'hair' }); g.poly([27.2, 1.6, 28.1, 1.6, 27.9, 2.3, 27.4, 2.2], { fill: '#b33a2c', stroke: INK, lw: 'hair' });
  });
  S.person({ role: 'Barista', note: 'Three hundred flat whites before ten.', costume: Cs.waiter(301, { garment: 'apron', garmentColor: '#3d6b5a' }), at: [-47.9, 0], facing: -1, pose: 'stir', z: 40 });
  S.person({ role: 'City of London police officer', note: 'Watching the bus gate: only buses and bicycles cross the junction on weekdays.', costume: Cs.police(303, { hat: 'helmet' }), at: [-27, 0], facing: 1, pose: 'guard' });
  S.person({ role: 'Newspaper distributor', note: 'Handing out the free morning paper at the top of the stairs.', costume: Cs.commuter(305, { tabard: '#d8342c' }), at: [-1.4, 0], facing: -1, pose: 'reach', prop: 'book' });
  S.flock({ kind: 'bird', n: 12, area: [-40, 4, 40, 22], speed: 5, size: 0.5, color: '#6b7280', seed: 4, band: 'mid', minPx: 3 });
  S.flock({ kind: 'bird', n: 4, area: [440, 30, 520, 58], speed: 7, size: 1.1, color: '#f4f4f0', seed: 8, band: 'mid', minPx: 2 });

  /* ================= traffic: two plain red buses and ten cyclists, following the ground profile ================= */
  function bus(g, x, dir) {
    var y = G(x); g.push().translate(x, y); if (dir < 0) g.scale(-1, 1);
    g.rrect(-5.25, 0.35, 10.5, 4.05, 0.35, { fill: '#c8281e', stroke: INK, lw: 'obj' }); g.rect(-5.0, 2.7, 10, 1.25, B.nightDrawn ? '#ffe9a0' : '#bcd3de'); g.rect(-5.0, 1.0, 7.4, 1.2, B.nightDrawn ? '#ffe9a0' : '#bcd3de'); g.rect(3.0, 0.5, 1.5, 2.1, { fill: '#2f3340', stroke: INK, lw: 'hair' });
    if (g.px > 5) { for (var i = -4; i < 5; i += 1.25) g.line(i, 2.7, i, 3.95, { stroke: '#c8281e', lw: 'fine' }); g.rect(4.3, 3.2, 0.9, 0.5, '#15171c'); }
    g.circle(-3.2, 0.5, 0.5, { fill: '#22252e', stroke: INK, lw: 'fine' }); g.circle(3.4, 0.5, 0.5, { fill: '#22252e', stroke: INK, lw: 'fine' }); g.circle(-3.2, 0.5, 0.2, '#9aa1aa'); g.circle(3.4, 0.5, 0.2, '#9aa1aa'); g.pop();
  }
  var cycCos = [];
  function cyclist(g, x, dir, seed, t) {
    var y = G(x), a = t * 6 * dir; g.push().translate(x, y); if (dir < 0) g.scale(-1, 1);
    K.wheel(g, -0.52, 0.34, 0.34, -a, { spokes: 6, color: 'darkSteel' }); K.wheel(g, 0.52, 0.34, 0.34, -a, { spokes: 6, color: 'darkSteel' });
    g.polyline([[-0.52, 0.34], [-0.1, 0.9], [0.4, 0.9], [0.52, 0.34]], { stroke: ['#d8342c', '#2f7f84', '#22252e', '#e2b23a'][seed % 4], lw: 'obj' }); g.line(-0.1, 0.9, 0, 0.36, { stroke: INK, lw: 'fine' }); g.line(0.4, 0.9, 0.45, 1.1, { stroke: INK, lw: 'fine' });
    K.person(g, -0.15, 0.55, { pose: 'ride', facing: 1, costume: cycCos[seed] || (cycCos[seed] = B.noBrolly(Cs.commuter(seed + 400, { hat: 'helmet', hatColor: seed % 2 ? '#f0c12a' : '#e8e8e8', tabard: seed % 3 ? undefined : '#d7f03a' }))), scale: 0.95, t: t }); g.pop();
  }
  S.mid({ z: 44, name: 'traffic', bbox: [B.X0, -5, B.X1, 6] }, function (g) {
    var t = S.t, i, x;
    if (S.state.night < 0.5 || true) { x = -330 + ((t * 5.5) % 840); bus(g, x, 1); x = 510 - ((t * 5.5 + 400) % 840); bus(g, x, -1); }
    if (S.state.night < 0.5) for (i = 0; i < 10; i++) { var d = i % 2 ? -1 : 1, sp = 4.2 + (i % 3) * 0.7; x = d > 0 ? -340 + ((t * sp + i * 97) % 828) : 488 - ((t * sp + i * 97) % 828); if (g.vis(x - 2, -5, x + 2, 4)) { var fa = XS.clamp(Math.max(240 - x, x - 300) / 4, 0, 1); if (fa <= 0) continue; g.alpha(fa); cyclist(g, x, d, i, t); g.alpha(1); } }   // r4: cyclists keep to the carriageway, out of the Cannon St entrance forecourt (240–300)
  });
  /* pedestrians along the three streets (routes follow the ground profile) */
  function streetWalk(n, xa, xb, seed) {
    var pts = [[xa, G(xa)]]; B.GP.forEach(function (p) { if (p[0] > xa && p[0] < xb) pts.push([p[0], p[1]]); }); pts.push([xb, G(xb)]);
    for (var i = 0; i < n; i++) S.walker({ costume: B.commuter(seed + i), role: 'Pedestrian', note: 'Walking to the office', route: i % 2 ? pts : pts.slice().reverse(), mode: 'pingpong', speed: 1.1 + XS.hash(seed, i) * 0.6, offset: XS.hash(seed + 1, i) * 400, hidden: function () { return S.state.night > 0.5; } });
  }
  streetWalk(14, -338, -62, 1200); streetWalk(12, 44, 256, 1300); streetWalk(6, 293, 336, 1400); streetWalk(10, 358, 490, 1500);
});
