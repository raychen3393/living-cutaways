/* BANK part — LEG 3 (x 335..520): Monument station (District & Circle), King William Street ghost station,
   Arthur Street shaft, Monument cellar. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume, MON = B.MON, KWS = B.KWS;

  /* ================= Z31 Monument station box ================= */
  S.back({ z: -15, name: 'fit:monument' }, function (g) {
    var y = MON.plat, x, h = MON.hall;
    // brick side wall with arched recesses; girder roof with jack arches; olive riveted columns
    for (x = MON.x0 + 12; x < MON.exit[0] - 3; x += 7) K.arch(g, x, y + 0.1, 4.2, 1.1, { type: 'round', legs: 1.5, thick: 0.25, color: 'brick', fill: '#5d4034', voussoirs: true });
    K.bricks(g, MON.x0, y + 3.3, MON.x1 - MON.x0, 0.35, { color: 'brickYellow' });
    for (x = MON.x0 + 1; x < MON.x1 - 1; x += 3) { g.rect(x - 0.15, MON.soffit - 0.7, 0.3, 0.7, { fill: '#4d5a3c', stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(x + 0.15, MON.soffit - 0.55); c.quadraticCurveTo(x + 1.5, MON.soffit + 0.05, x + 2.85, MON.soffit - 0.55); c.lineTo(x + 2.85, MON.soffit); c.lineTo(x + 0.15, MON.soffit); c.closePath(); }, { fill: '#6d4a3a', stroke: INK, lw: 'hair' }); }
    for (x = MON.x0 + 15.5; x < MON.exit[0] - 2; x += 14) K.column(g, x, y, MON.soffit - 0.7 - y, { order: 'iron', d: 0.36, color: 'olive' });
    B.names(g, MON.x0 + 14, MON.exit[0] - 6, y + 2.25, 'MONUMENT', C.district, 21); for (x = MON.x0 + 14; x < MON.exit[0] - 6; x += 21) g.rect(x + 1.6, y + 2.25, 1.6, 0.136, C.circle);
    [372, 394, 428, 452].forEach(function (bx) { K.bench(g, bx, y, 2.2, { back: true, color: 'timber' }); });
    for (x = MON.x0 + 6; x < MON.x1; x += 9) K.lamp(g, x, MON.soffit - 0.9, { type: 'strip', on: true, w: 1.6 });
    // daylight shaft to a pavement grille, radio antennas, bagged old signal
    var gy = B.ground(MON.grille); g.poly([MON.grille - 1, MON.soffit, MON.grille + 1, MON.soffit, MON.grille + 0.8, gy - 0.1, MON.grille - 0.8, gy - 0.1], { fill: '#cfe1ee', stroke: INK, lw: 'fine' }); g.lightPoly([MON.grille - 1, MON.soffit, MON.grille + 1, MON.soffit, MON.grille + 3, y, MON.grille - 3, y], 0.12);
    if (g.px > 8) { for (x = MON.x0 + 20; x < MON.x1; x += 30) g.rect(x, y + 3.75, 0.5, 0.18, { fill: '#9aa1aa', stroke: INK, lw: 'hair' }); g.rect(MON.x0 + 1.2, MON.rail, 0.14, 2.6, '#3a3d49'); g.rect(MON.x0 + 0.9, MON.rail + 2.4, 0.75, 1.0, { fill: '#22252e', stroke: INK, lw: 'hair' }); g.line(MON.x0 + 0.9, MON.rail + 2.4, MON.x0 + 1.65, MON.rail + 3.4, { stroke: '#ddd', lw: 'fine' }); g.line(MON.x0 + 1.65, MON.rail + 2.4, MON.x0 + 0.9, MON.rail + 3.4, { stroke: '#ddd', lw: 'fine' }); }
    // ticket hall in the corner building
    B.strip(g, h[0] + 1, h[1] - 1, h[3] - 0.12); B.gate(g, 346, h[2]); B.gate(g, 346.6, h[2] + 0.001); B.tvm(g, 340.2, h[2]); B.tvm(g, 341.3, h[2]); B.sign(g, 343, h[2] + 2.9, 6.5, 0.6, 'MONUMENT STATION', C.district);
    K.door(g, h[0] - 0.4, h[2], 0.4, 2.3, { type: 'open' });
    // soot on the covered-way arches
    g.shade(B.F2 + 2, MON.inv + 0.5, 15, 4.6, 0.25); g.shade(MON.x1, MON.inv + 0.5, B.X1 - MON.x1, 5, 0.25);
  });
  B.crowd(34, MON.x0 + 12, MON.exit[0] - 2, MON.plat, 800, { svc: 'dcW', refill: 55 });
  B.alight('dcW', 12, [353, 353, 470], MON.plat, 2700, { note: 'Off the District line, heading for the link to Bank' });
  S.person({ role: 'Platform staff', note: 'District and Circle trains share these two tracks: about one every two and a half minutes each way.', costume: B.staff(95), at: [408, MON.plat], facing: -1, pose: 'stand', prop: 'baton' });
  S.person({ role: 'Gateline staff', costume: B.staff(96), note: 'Monument ticket hall: the oldest part of the complex, opened in 1884.', at: [348.5, MON.hall[2]], facing: -1, pose: 'stand' });
  B.walkers(22, ['monP', 'monHall', 'link'], 41, { roam: 0.6 });

  /* ================= Z32 King William Street ghost station (1890–1900) ================= */
  S.back({ z: -15, name: 'fit:kws' }, function (g) {
    var y = KWS.plat, i;
    B.sootBrick && B.sootBrick(g, KWS.x0, y + 1.6, KWS.x1 - KWS.x0, KWS.crown - y - 1.6);
    // remains of the island platform, WWII shelter relics: bunk frames, blast wall with a doorway, painted notices
    g.rect(KWS.x0 + 6, KWS.inv, KWS.x1 - KWS.x0 - 8, y - KWS.inv, { fill: '#4b4540', stroke: INK, lw: 'fine' });
    for (i = 0; i < 3; i++) K.bunk(g, 406 + i * 3, y, 2.0, { tiers: 3, gap: 0.6 });
    g.rect(420.5, y, 0.8, 3.6, { cut: 'concrete', lw: 'obj' }); g.rect(420.5, y, 0.8, 1.9, '#1d1c22');
    g.rect(423, y + 1.5, 2.6, 0.9, { fill: '#b9ad92', stroke: INK, lw: 'hair', alpha: 0.6 }); g.text('TO SHELTER · NO SMOKING', 424.3, y + 1.95, { size: 0.17, fit: 2.4, fill: '#4a3a30', minPx: 4 });
    for (i = 0; i < 4; i++) g.line(KWS.x0, y + 2.9 + i * 0.14, KWS.x1, y + 2.9 + i * 0.14, { stroke: i === 1 ? '#c8641e' : '#15171c', lw: 'fine' });
    // iron spiral stair up to an office basement manhole
    var s = KWS.stair, n = 18, c = g.ctx; g.rect(397.85, y, 0.3, s[2] - y, { fill: '#2b2f3a' }); c.beginPath(); for (i = 0; i < n; i++) { var y0 = y + (s[2] - y) * i / n, y1 = y + (s[2] - y) * (i + 1) / n; c.moveTo(i % 2 ? s[0] + 0.2 : s[1] - 0.2, y0); c.lineTo(i % 2 ? s[1] - 0.2 : s[0] + 0.2, y1); } g.paint({ stroke: '#59606d', lwWorld: 0.1, minLw: 0.6 });
    g.rect(s[0] - 0.5, s[2], 5, 0.18, '#59606d');
    // tripod
    if (g.px > 8) { g.line(415, y + 1.3, 414.5, y, { stroke: C.yellow, lw: 'fine' }); g.line(415, y + 1.3, 415.5, y, { stroke: C.yellow, lw: 'fine' }); g.rect(414.85, y + 1.3, 0.3, 0.22, { fill: '#e8792a', stroke: INK, lw: 'hair' }); }
  });
  /* the three surveyors and their torches are story S12 in stories2.js */

  /* ================= Monument cellar laboratory ================= */
  S.back({ z: -15, name: 'fit:cellar' }, function (g) {
    var cl = B.COL.cellar; K.arch(g, 498, cl[2] + 1.6, 5.2, 1.5, { type: 'round', thick: 0.25, color: 'brickDark', fill: '#5a4a40' }); K.table(g, 496, cl[2], 1.4, { color: 'oak' }); B.hookeTable && B.hookeTable(g, 496, cl[2] + 0.75); g.circle(498, cl[3] - 0.05, 0.35, { fill: '#cfe1ee', stroke: INK, lw: 'fine' });
  });
});
