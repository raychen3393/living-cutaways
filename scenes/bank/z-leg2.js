/* BANK part — LEG 2 (x 0..335): St Mary Woolnoth crypt, old lift shaft, lobby, Northern line (new SB tunnel, concourse,
   NB glimpses), cut piles + transfer arch, DLR, south lobby, Cannon Street escalators and hall, Monument link. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume, NOR = B.NOR, DLR = B.DLR, CA = B.CAN, LK = B.LINK, E = B.ESC;

  /* ================= Z15 crypt hall, Z16 old lift shaft, Z19 lobby ================= */
  S.back({ z: -15, name: 'fit:crypt+lobby' }, function (g) {
    var cr = B.CRYPT, y = cr[2], i;
    // brick vault springers and the six riveted plate girders that carry the church
    for (i = 0; i < 4; i++) K.arch(g, cr[0] + 3.4 + i * 6.4, y + 2.2, 5.6, 1.3, { type: 'segmental', thick: 0.3, color: 'brickYellow', fill: '#efe7d2', voussoirs: true });
    for (i = 0; i < 6; i++) g.rect(cr[0] + 1.2 + i * 4.6, cr[3] - 0.95, 0.5, 0.9, { fill: '#4b5568', stroke: INK, lw: 'fine' });
    K.ibeam(g, cr[0], cr[3] - 0.5, cr[1], cr[3] - 0.5, 0.9, { color: 'darkSteel', stiffeners: true, spacing: 1.2 });
    K.door(g, cr[1] - 3.2, y, 1.5, 2.3, { type: 'plank', arch: true, color: 'brickDark' }); K.door(g, B.OLDLIFT[0] + 2.2, y, 2.6, 2.3, { type: 'bars', color: 'blackIron' });
    B.sign(g, cr[0] + 1, y + 2.3, 4.2, 0.5, '← TICKET HALL', C.northern); B.strip(g, cr[0] + 1, cr[1] - 1, cr[3] - 1.1);
    // lobby: a cluster of direction panels (one of them points five ways)
    var L = B.LOBBY; B.strip(g, L.x0 + 1, L.x1, L.ceil - 0.1);
    [['CENTRAL ←', C.central], ['NORTHERN →', C.northern], ['DLR ↓', C.dlrL], ['W&C ←', C.wc], ['MONUMENT →', C.district], ['← ↑ → ↓ ↗', '#888']].forEach(function (p, i) { B.sign(g, 57.2 + (i % 3) * 3.3, L.fl + 2.55 - Math.floor(i / 3) * 0.55, 3.1, 0.48, p[0], p[1]); });
    // headshunt: walkway ledge, lamps, the vent shaft F5
    var hs = DLR.hs; g.rect(hs.x0 + 3, hs.inv + 0.55, 80, 0.12, '#8a8f97'); for (var x = 10; x < 84; x += 12) K.lamp(g, x, hs.crown - 0.4, { type: 'bulkhead', on: true, pool: 1.3 });
    if (g.px > 6) B.rings(g, hs.x0 + 2, 84, hs.inv, hs.crown, 1.0, 'rgba(30,34,46,0.3)');
  });
  B.crowd(4, 24, 46, B.CRYPT[2], 500, { note: 'Using the quiet way in under the church' });
  S.person({ role: 'Ventilation engineer', note: 'Up the cat ladder with a head-torch to check the fan bearings.', costume: Cs.engineerHiVis(71, { hat: 'hardhat' }), at: [33.9, -11.2], facing: -1, pose: function (t) { return { pose: 'ladder', u: Math.sin(t * 0.4) * 0.8 }; }, z: 44 });
  S.person({ role: 'Signal technician', note: 'The Northern line has no lineside signals: these racks talk to the trains through cables between the rails.', costume: Cs.technician(73), at: [72.6, -25.9], facing: 1, pose: 'inspect', prop: 'tablet' });
  S.person({ role: 'Track walker', note: 'Checking the DLR loop cable in the reversing siding.', costume: Cs.engineerHiVis(75, { hat: 'hardhat' }), at: [40, DLR.hs.inv + 0.67], facing: -1, pose: 'inspect', prop: 'torch', hidden: function () { return S.state.night < 0.5; } });

  /* ================= Z20–Z22 Northern line ================= */
  S.back({ z: -15, name: 'fit:northern' }, function (g) {
    var y = NOR.plat, fy = y + 0.5, i;
    B.strip(g, NOR.x0 + 1, NOR.x1 - 1, NOR.crown - 1.2); B.names(g, NOR.x0 + 5, NOR.x1 - 6, y + 3.35, 'BANK', '#444', 22);
    if (g.px > 5) for (var x = NOR.x0 + 2; x < NOR.x1; x += 2.5) g.line(x, y + 0.1, x, NOR.crown - 1.4, { stroke: 'rgba(90,100,120,0.2)', lw: 'hair' });
    [84, 95, 132.5, 137.5, 176, 186].forEach(function (x) { B.bench(g, x - 1.1, y); });
    // far-layer silhouettes: the concourse crowd in the broken-away windows and adits (2-tone, no articulation needed)
    if (S.state.night < 0.5) NOR.win.forEach(function (w, wi) { for (i = 0; i < 16; i++) { var hx = XS.hash(i, 40 + wi), px = w[0] + 1.2 + (w[1] - w[0] - 2.4) * (i + hx) / 16, col = B.far(['#2e3038', '#34527a', '#7a2f3a', '#3a3f4a', '#b08d5a'][i % 5], 0.45); K.person(g, px, fy, { costume: { top: col, bottom: B.far('#2e3038', 0.45), skin: B.far('#c99a7a', 0.4), hair: B.far('#2a2420', 0.4), shoes: col }, pose: hx < 0.6 ? 'walk' : 'stand', u: hx * 5, facing: hx < 0.3 ? -1 : 1, scale: 0.93 }); } });
    // head of the 2022 triple escalator to the DLR, in the concourse
    g.poly([146.6, fy, 151.7, fy, 151.7, fy + 1.0, 148.4, fy + 1.0], { fill: B.far('#bcd7dc', 0.3), stroke: INK, lw: 'hair' }); g.path(function (c) { c.moveTo(148.4, fy + 1.0); c.lineTo(151.7, fy + 1.0); c.arc(151.7, fy + 0.55, 0.45, Math.PI / 2, -Math.PI / 2, true); c.lineTo(151.7, fy); }, { stroke: '#1d2030', lw: 'obj' }); g.rect(151.5, fy, 0.9, 0.12, '#9aa0a8'); if (g.px > 12) g.text('escalators down to the DLR', 149.4, fy - 0.0 + 1.25, { size: 0.22, fill: B.far(INK, 0.3), minPx: 4 }); B.sign(g, 147.5, fy + 2.3, 4.4, 0.45, 'DLR ↓', C.dlrL);
    // platform hump for level boarding, help point, driver's countdown lamp
    g.poly([146, y, 148, y + 0.07, 156, y + 0.07, 158, y], '#bdb6a2'); g.rect(170.5, y + 0.4, 0.3, 1.4, { fill: '#2f6fb0', stroke: INK, lw: 'hair' }); g.circle(190.6, y + 2.6, 0.14, { fill: '#fff', stroke: INK, lw: 'hair' });
    g.rect(NOR.x0, y, 0.5, 4.2, '#c5c9cd'); g.rect(NOR.x1 - 0.5, y, 0.5, 4.2, '#c5c9cd');
  });
  B.crowd(46, NOR.x0 + 4, NOR.x1 - 4, NOR.plat, 600, { svc: 'norS', refill: 60 });
  B.alight('norS', 16, [78, 193, 193], NOR.plat, 2500, { note: 'Off the Northern line, making for the Cannon Street exit' });
  S.person({ name: 'Kwame Boateng', role: 'Platform staff', note: 'Sends people toward the wide southern end of the new platform.', costume: B.staff(81), at: [135, NOR.plat], facing: 1, pose: function (t) { return XS.loop(t, 14) < 0.4 ? 'point' : 'stand'; }, prop: 'baton' });
  B.walkers(20, ['norP', 'walk', 'lowP'], 33);

  /* ================= Z23 cut piles and the transfer arch, with the 1970s basement above ================= */
  S.back({ z: -46, name: 'fit:piles' }, function (g) {
    B.shell(g, [{ b: [134, 176, -5.9, -2.9], cut: 'concrete', th: 0.3, wall: '#b9b7ae', fl: '#77777a' }]);
    [140, 150, 160, 170].forEach(function (x) { g.rect(x - 0.9, -21.0, 1.8, 14.9, { cut: 'concrete', lw: 'obj' }); g.rect(x - 1.6, -6.9, 3.2, 0.9, { cut: 'concrete', lw: 'obj' }); if (g.px > 14) { g.rect(x - 0.2, -20.4, 0.4, 0.25, { fill: '#f2c230', stroke: INK, lw: 'hair' }); } });
    g.path(function (c) { c.moveTo(136, -21.75); c.lineTo(136, -20.9); c.quadraticCurveTo(155, -19.6, 174, -20.9); c.lineTo(174, -21.75); c.closePath(); }, { cut: 'concrete', lw: 'cut' });
    if (g.px > 14) { g.circle(155, -20.6, 0.12, { fill: '#e33', stroke: INK, lw: 'hair' }); }
    // basement car park and boiler room
    [137, 143.5, 150].forEach(function (x, i) { g.rrect(x, -5.75, 4.2, 1.0, 0.3, { fill: ['#7a8ea8', '#a84a3a', '#d8d8d2'][i], stroke: INK, lw: 'fine' }); g.rrect(x + 0.9, -4.8, 2.3, 0.6, 0.25, { fill: '#cfe3ea', stroke: INK, lw: 'fine' }); g.circle(x + 0.9, -5.75, 0.3, { fill: '#22252e' }); g.circle(x + 3.3, -5.75, 0.3, { fill: '#22252e' }); });
    g.rect(157, -5.9, 0.25, 3, '#8f8c82'); K.boiler(g, 159.5, -5.6, 4.5, 1.6, { fire: 0.5 }); K.tank(g, 166.5, -5.9, 2, 2.4, { level: 0.7 }); K.pipe(g, [[164, -4.2], [166.5, -4.2]], 0.15, { color: 'copper' });
  });

  /* ================= Z24–Z26 DLR ================= */
  S.back({ z: -15, name: 'fit:dlr' }, function (g) {
    var y = DLR.plat; B.strip(g, DLR.x0 + 1, DLR.x1 - 1, DLR.crown - 0.3); B.names(g, DLR.x0 + 6, DLR.x1 - 5, y + 2.75, 'BANK', C.dlrL, 23);
    [100, 120, 145, 165].forEach(function (x) { B.bench(g, x, y); });
    if (g.px > 6) for (var x = DLR.x0 + 1.5; x < DLR.x1; x += 1.5) g.line(x, y + 0.1, x, y + 3.3, { stroke: 'rgba(90,110,120,0.22)', lw: 'hair' });
    g.circle(DLR.x0 + 0.8, y + 2.2, 0.12, { fill: '#3a7bff' }); g.circle(DLR.x1 - 0.8, y + 2.2, 0.12, { fill: '#3a7bff' });
    B.sign(g, 127, y + 2.05, 4.6, 0.5, 'NORTHERN · CENTRAL ↑', C.northern); B.sign(g, 186, y + 2.9, 3.6, 0.5, 'WAY OUT →', C.dlrL);
    B.strip(g, 193, 213, -38.75);
  });
  B.crowd(6, DLR.x0 + 3, DLR.x1 - 3, DLR.plat, 700, { stay: 1, note: 'Waiting for a friend off the next train' });
  B.alight('dlr', 18, [128, 152, 192], DLR.plat, 2600, { note: 'Off the DLR from Lewisham: everyone gets off here, the train reverses empty' });
  /* Yusuf Demir (DLR agent) is a story in stories2.js (S9) */
  B.walkers(26, ['dlrP', 'norP', 'lowP'], 35);

  /* ================= Z27–Z29 south lobby, Cannon Street ================= */
  S.back({ z: -15, name: 'fit:cannon' }, function (g) {
    var h = CA.hall, y = h[2], i;
    B.strip(g, B.LOWP.x0 + 1, B.LOWP.x1 - 4, B.LOWP.ceil - 0.08); B.sign(g, 194, -27.4, 6, 0.55, 'CANNON STREET ↑   MONUMENT →', C.district); B.sign(g, 270, -27.5, 5, 0.5, '← NORTHERN · DLR   LIFT →', C.northern);
    K.shelf(g, 196.2, -26, 1.8, 2.0, { goods: 'bottles', rows: 3 }); K.bucket(g, 199.6, -26);
    // ribbed ceilings of the two flights (drawn along the barrel soffit)
    ['CaL', 'CaU'].forEach(function (id) { var e = E[id], n = 16, c = g.ctx; if (g.px < 6) return; c.beginPath(); for (i = 1; i < n; i++) { var u = i / n, x = e.bot[0] + (e.top[0] - e.bot[0]) * u, yy = e.bot[1] + (e.top[1] - e.bot[1]) * u; c.moveTo(x, yy + e.head); c.lineTo(x, yy + e.head - 0.9); } g.paint({ stroke: 'rgba(80,90,110,0.45)', lw: 'fine' }); });
    B.strip(g, CA.mid[0], CA.mid[1], CA.mid[2] + 4.4);
    // street-level ticket hall: 12 gates (a row seen side-on), staff podium, tall glazed front, lift doors
    B.strip(g, h[0] + 1, h[1] - 1, h[3] - 0.12); B.gate(g, 268, y); B.gate(g, 268.6, y + 0.001); B.gate(g, 269.2, y + 0.002);
    g.rect(273, y, 1.2, 1.1, { fill: '#39507a', stroke: INK, lw: 'fine' }); for (i = 0; i < 3; i++) B.tvm(g, 262 + i * 1.1, y);
    for (i = 0; i < 4; i++) g.rect(277 + i * 2.4, y + 0.1, 2.2, 4.6, { fill: '#cfe6ee', stroke: '#59606d', lw: 'fine', alpha: 0.75 });
    B.sign(g, 262, y + 3.9, 7.5, 0.75, 'BANK STATION · CANNON STREET ENTRANCE', C.northern);
    g.rect(B.M1[0] - 0.12, y, 0.12, 2.3, '#8fa3ad'); g.rect(B.M1[0] - 0.12, -29.5, 0.12, 2.3, '#8fa3ad'); g.rect(B.M2[0] - 0.12, -29.5, 0.12, 2.3, '#8fa3ad'); g.rect(B.M2[0] - 0.12, -41.4, 0.12, 2.3, '#8fa3ad');
  });
  S.person({ role: 'Cleaner', note: 'Fetching the wet-floor cone: someone has dropped a latte on the walkway landing again.', costume: Cs.cleaner(85, { top: '#2f8f8a' }), at: [198.2, -26], facing: 1, pose: 'reach', z: 30 });
  S.person({ role: 'Customer service assistant', note: 'At the podium: "Northern line, down two escalators; lifts are behind you."', costume: B.staff(87), at: [273.6, CA.hall[2]], facing: -1, pose: 'talk', z: 46 });
  S.person({ role: 'Fan engineer', note: 'These fans pull warm air out of the tunnels and push it out through the roof of the building above.', costume: Cs.engineerHiVis(89), at: [272, CA.plant[2]], facing: -1, pose: 'inspect', prop: 'clipboard' });
  B.crowd(6, 260, 266, CA.hall[2], 760, { jit: 0.25, pose: 'press', note: 'Buying a ticket by phone', z: 44 });
  B.walkers(26, ['lowP', 'canMid', 'canHall'], 37, { roam: 0.9 });

  /* ================= Z30 Monument link: banks E and F, passage ================= */
  S.back({ z: -15, name: 'fit:link' }, function (g) {
    var y = LK.fl, x, i;
    B.strip(g, LK.x0 + 1, LK.x1 - 1, LK.ceil - 0.08);
    for (x = 268; x < 334; x += 5.5) if (Math.abs(x - 288.5) > 4 && Math.abs(x - 305.5) > 4) g.rect(x, y + 0.75, 3.6, 1.5, { fill: ['#c9503c', '#3d6fa8', '#e2b23a', '#4d9a6a', '#8a5aa0'][Math.round(x) % 5], stroke: INK, lw: 'hair', alpha: 0.85 });
    B.sign(g, 318, y + 2.0, 5.4, 0.5, 'DISTRICT & CIRCLE →', C.district); B.sign(g, 266, y + 2.0, 4.6, 0.5, '← BANK', C.northern);
    if (g.px > 14) { g.rect(300 - 1.1, y, 2.2, 0.025, C.yellow); if (g.px > 30) g.text('BUSKING PITCH', 300, y + 0.06, { size: 0.07, fill: '#7a6a2a', minPx: 3 }); }
    g.rect(B.P1[0] - 0.12, y, 0.12, 2.3, '#8fa3ad');
    // street kiosk of lift P1 (glazed box over the shaft head)
    var ky = B.ground(305.5); g.rect(B.P1[0] - 0.4, ky, B.P1[1] - B.P1[0] + 0.8, 1.15 - ky, { fill: '#cfe6ee', stroke: INK, lw: 'fine', alpha: 0.55 }); g.rect(B.P1[0] - 0.5, 1.15, B.P1[1] - B.P1[0] + 1.0, 0.25, { fill: '#59606d', stroke: INK, lw: 'fine' }); B.sign(g, B.P1[0] - 0.3, 1.45, 3.6, 0.5, 'LIFT · STATION', C.district);
    // 1933 uplighter columns on the balustrades of E and F: bronze torches
    ['Ek', 'Fk'].forEach(function (id) { var e = E[id]; for (i = 1; i < 5; i++) { var u = i / 5, px = e.bot[0] + (e.top[0] - e.bot[0]) * u, py = e.bot[1] + (e.top[1] - e.bot[1]) * u; g.rect(px - 0.06, py + 0.95, 0.12, 0.9, { fill: XS.mat.bronze.base, stroke: INK, lw: 'hair' }); g.poly([px - 0.28, py + 2.05, px + 0.28, py + 2.05, px + 0.1, py + 1.82, px - 0.1, py + 1.82], { fill: '#fff1b8', stroke: INK, lw: 'hair' }); } });
    // bank E down machine boarded off: blue hoarding at the lower landing, a stack of steps behind it
    g.rect(216.5, -29.5, 5.2, 2.2, { fill: '#2a55b0', stroke: INK, lw: 'fine' }); g.text('ESCALATOR REFURBISHMENT', 219.1, -28.3, { size: 0.3, fit: 4.8, fill: '#fff', font: 'display', weight: 700, minPx: 4 });
    // (the stack of removed steps is dynamic: stories2.js S11)
  });
  S.person({ name: 'Gareth Pugh', role: 'Escalator fitter', note: 'Bank E, down side: steps out, chain being measured. With about 30 escalators, one is usually in bits.', costume: Cs.technician(91, { top: '#1f2a4a', bottom: '#1f2a4a', garment: 'overalls', garmentColor: '#1f2a4a' }), at: [246.6, -17], facing: -1, pose: 'kneel+hammer', z: 46 });
  /* the second fitter is a story in stories2.js (S11) */
  S.person({ name: 'Tomás', role: 'Busker (guitar)', note: 'Pitch No. 3 in the 1933 link passage. The acoustics are the best on the network.', costume: Cs.busker(93, { top: '#4a6a9a' }), at: [300, LK.fl], facing: -1, pose: 'photo', prop: 'tool' });
  B.walkers(30, ['link', 'lmid', 'lowP', 'monP'], 39, { roam: 0.85 });
});
