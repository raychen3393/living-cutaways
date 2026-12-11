/* TOWER part: st-north.js — leg A3 and the end of A2 (x 132 … 330): the green north of the keep with the old ordnance
   house, Tower Green, St Peter ad Vincula (1519–20), the north inner curtain, Mint Street (melting house, coining house),
   the outer curtain, the north moat, the counterscarp and Tower Hill with the City's scaffold. */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, N = T.NG;
  var fink = mix(P.ink, '#cfd6d6', 0.4);

  /* ================= beyond: Devereux Tower, Legge's Mount, the old ordnance house ================= */
  S.back({ z: -60, name: 'north towers beyond', bbox: [185, -4, 219, 23] }, function (g) {
    T.farTower(g, 186, 198, 9, 21, { far: 0.36, slits: 3, seed: 12, string: true }); g.rect(193.3, 7, 4.7, 2, T.fade(P.rag, 0.36));                             // Devereux Tower (the later name)
    T.farTower(g, 203, 218, 7, 13, { far: 0.36, slits: 1, seed: 14, m: 1.6, cc: 0.9 }); T.elev(g, 209.6, -3.6, 218, 7, { far: 0.36, shade: 0.3, course: 0.5, len: 1.1 });                        // Legge's Mount, in 1540 no taller than the curtain
    g.rect(209.6, -3.6, 8.4, 3.4, { fill: P.slime, alpha: 0.3 });
  });
  S.back({ z: -58, name: 'mint street backdrop', bbox: [193, 7, 207.2, 14] }, function (g) {
    // Mint Street running away west between the two curtains: workshop gables receding
    g.rect(193.3, 7, 13.7, 6.2, T.fade(P.rag, 0.55));
    [[198.4, 3.6, 4.6], [199.0, 2.4, 3.6]].forEach(function (b, i) { T.frame(g, b[0], 7, b[1], b[2], { far: 0.5 - i * 0.12, stud: 0.4 }); g.poly([b[0] - 0.15, 7 + b[2], b[0] + b[1] / 2, 7 + b[2] + 1.1, b[0] + b[1] + 0.15, 7 + b[2]], { fill: T.fade(P.tile, 0.5 - i * 0.12), stroke: fink, lw: 'hair' }); });
    g.rect(199.5, 7, 1.4, 2.0, '#8d8a80');
  });
  S.back({ z: -54, name: 'old ordnance house', bbox: [135, 8.4, 150.5, 16] }, function (g) {
    // long, low, timber-and-tile shed, visibly decayed (the new storehouse is 1545–47)
    T.frame(g, 136, 8.6, 14, 3.4, { far: 0.3, stud: 0.5, oak: '#6f5a3e', daub: '#cdbb8c' });
    g.path(function (c) { c.moveTo(135.6, 12.0); c.lineTo(136.2, 14.9); c.quadraticCurveTo(143, 14.3, 150, 14.8); c.lineTo(150.3, 12.0); c.closePath(); }, { fill: T.fade(P.tile, 0.28), stroke: fink, lw: 'fine' });
    if (g.px > 6) { [[138.5, 13.2, 0.8, 0.5], [144.2, 12.9, 1.1, 0.6], [147.6, 13.6, 0.6, 0.4], [141.2, 13.9, 0.5, 0.3]].forEach(function (h) { g.rect(h[0], h[1], h[2], h[3], '#5a4a3a'); }); for (var y = 12.4; y < 14.6; y += 0.32) g.line(135.9, y, 150.1, y, { stroke: T.fade(P.tileSh, 0.3), lw: 'hair' }); }
    g.rect(147.2, 8.7, 1.6, 2.3, '#5d574c'); g.rect(147.2, 8.7, 0.7, 2.3, { fill: '#7a6548', stroke: fink, lw: 'hair' });
  });
  S.back({ z: -50, name: 'forge lean-to', bbox: [136.5, 8.5, 146.6, 13.6] }, function (g) {
    // open-fronted forge built against the south end of the shed (reconstruction): posts, tiled pentice, smoke-blackened back wall
    g.rect(137, 8.56, 9, 3.5, '#7a6f60'); g.rect(137, 8.56, 9, 3.5, { fill: '#1c2536', alpha: 0.18 });
    if (g.px > 8) K.bricks(g, 137, 8.56, 9, 1.2, { color: '#8a5a48' });
    T.tileRoof(g, [136.6, 12.0, 146.4, 12.0, 146.0, 13.3, 137.0, 13.3], {});
    [137.1, 141.6, 146.0].forEach(function (x) { g.rect(x - 0.11, 8.56, 0.22, 3.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); });
    g.rect(137, 8.5, 9, 0.08, '#6f675a');
  });

  /* ================= TOWER GREEN furniture that is structure: churchyard wall ================= */
  // round 4: the churchyard gate pier, seen beyond the plane (people walk through the open gate here, so it is not a cut wall)
  S.back({ z: -20, name: 'churchyard gate pier', bbox: [169.8, 8.8, 170.6, 10.4] }, function (g) { T.elev(g, 170, 8.9, 170.4, 10.2, { color: P.rag, course: 0.3, len: 0.4 }); g.poly([169.92, 10.2, 170.2, 10.32, 170.48, 10.2], { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); });

  /* ================= ST PETER AD VINCULA ================= */
  S.back({ z: -52, name: 'st peter bell turret', bbox: [173.5, 14, 177.5, 21.6] }, function (g) {
    // west bell turret beyond: brick and flint, timber lantern cap, one bell (the bell itself swings in z-north)
    g.rect(174, 14, 3, 5.5, T.fade(P.brick, 0.3)); if (g.px > 8) K.bricks(g, 174, 14, 3, 5.5, { color: T.fade(P.brick, 0.3) });
    g.rect(174, 14, 3, 5.5, { stroke: fink, lw: 'fine' }); g.rect(174.6, 17.4, 1.8, 1.7, '#3b3a45'); g.sector(175.5, 19.1, 0.9, 0, PI, '#3b3a45');
    g.rect(174.3, 19.5, 2.4, 0.9, { fill: T.fade(P.oak, 0.2), stroke: fink, lw: 'hair' }); g.poly([174.0, 20.4, 175.5, 21.5, 177.0, 20.4], { fill: T.fade(P.lead, 0.2), stroke: fink, lw: 'hair' });
  });
  S.back({ z: -40, name: 'st peter shell', bbox: [171.8, 7.2, 188.7, 16.6] }, function (g) {
    var i;
    // roof spaces (dark), then nave and north aisle: plaster, tiled and ledger-stone floor with rushes
    g.poly([172.4, 14.6, 176.9, 16.2, 181.3, 15.0, 181.3, 14.6, 172.4, 14.6], '#5a4a3a'); g.poly([181.3, 15.0, 187.9, 14.1, 181.3, 14.1], '#5a4a3a');
    K.room(g, 172.8, N.fl, 8.5, 5.6, { wall: P.plaster, ceil: 0.3, side: 0 }); K.room(g, 181.3, N.fl, 6.4, 5.1, { wall: P.plaster, ceil: 0.3, side: 0 });
    g.rect(172.8, N.fl, 14.9, 0.07, '#a39c88'); if (g.px > 14) for (i = 0; i < 37; i++) g.line(173 + i * 0.4, N.fl, 173 + i * 0.4, N.fl + 0.07, { stroke: P.ragDk, lw: 'hair' });
    // west wall beyond: the west door, a three-light Perpendicular window over it, the painted rood on its beam
    K.door(g, 176.0, N.fl + 0.07, 1.5, 2.3, { type: 'plank', color: P.oak, arch: true });
    [176.0, 176.55, 177.1].forEach(function (x) { T.win(g, x, 12.0, 0.42, 1.7, { arch: true, fill: '#9fc0cc' }); });
    g.path(function (c) { K.archPath(c, 176.76, 12.9, 1.9, 1.3, 1.1, 'pointed'); }, { stroke: P.caenSh, lwWorld: 0.12, minLw: 0.8 });
    T.win(g, 183.9, 11.0, 0.42, 1.5, { arch: true, fill: '#9fc0cc' }); T.win(g, 184.5, 11.0, 0.42, 1.5, { arch: true, fill: '#9fc0cc' });
    g.rect(172.8, 13.25, 8.2, 0.18, { fill: '#9a2f2a', stroke: P.ink, lw: 'hair' }); if (g.px > 10) { g.line(176.9, 13.4, 176.9, 14.5, { stroke: '#d8b24a', lw: 1.6 }); g.line(176.45, 14.1, 177.35, 14.1, { stroke: '#d8b24a', lw: 1.6 }); }
    // the five-bay arcade seen end-on: one slim pier, the arch over it receding
    g.rect(181.02, N.fl, 0.56, 3.2, { fill: P.caen, stroke: P.ink, lw: 'fine' }); g.shade(181.38, N.fl, 0.2, 3.2, 0.12); g.rect(180.94, N.fl, 0.72, 0.25, { fill: P.caen, stroke: P.ink, lw: 'hair' }); g.rect(180.94, 12.1, 0.72, 0.18, { fill: P.caen, stroke: P.ink, lw: 'hair' }); g.rect(181.02, 12.28, 0.56, 1.12, { fill: P.caenSh, stroke: P.ink, lw: 'hair' });
    // moulded timber tie-beam and its braces (timber unverified as to species)
    g.rect(172.8, 14.72, 8.2, 0.28, { fill: P.oakNew, stroke: P.ink, lw: 'fine' }); g.path(function (c) { c.moveTo(172.8, 13.6); c.quadraticCurveTo(173.2, 14.5, 174.4, 14.72); c.moveTo(181.0, 13.6); c.quadraticCurveTo(180.6, 14.5, 179.4, 14.72); }, { stroke: P.oakNew, lwWorld: 0.16, minLw: 0.8 });
    g.rect(181.6, 13.9, 6.1, 0.2, { fill: P.oakNew, stroke: P.ink, lw: 'hair' });
    // door and window reveals in the cut walls
    g.rect(172, N.fl, 0.8, 2.3, '#b9b29c'); g.rect(187.7, 10.8, 0.8, 2.2, '#b9d0d6');
    // under the floor near the altar: quiet grave cuts (close zoom only shows the shrouded forms)
    // round 3: four distinct burials. Fisher and More in plain winding sheets (no coffins), Anne Boleyn in the narrow elm
    // arrow chest she was buried in, George Boleyn in a plain coffin. Which grave is whose under the floor is not recorded
    // exactly: the order here is a reconstruction.
    [[174.2, 1.9], [176.5, 1.9], [178.8, 1.9], [183.2, 1.25]].forEach(function (gr, k) { g.rect(gr[0], 7.5, gr[1], 1.25, { fill: k === 2 ? '#52432f' : '#4a3c2c', stroke: P.ink, lw: 'hair' }); });
    if (g.px > 14) {
      [174.2, 176.5].forEach(function (x0, k) {   // shrouds: knotted at head and feet, the body's form showing through
        g.path(function (c) { c.moveTo(x0 + 0.18, 7.62); c.quadraticCurveTo(x0 + 0.1, 7.8, x0 + 0.22, 7.92); c.quadraticCurveTo(x0 + 0.5, 7.98 + k * 0.02, x0 + 0.75, 7.88); c.quadraticCurveTo(x0 + 1.2, 7.84, x0 + 1.6, 7.8); c.lineTo(x0 + 1.72, 7.7); c.lineTo(x0 + 1.6, 7.6); c.closePath(); }, { fill: k ? '#d6cfb8' : '#ddd6c0', stroke: P.ink, lw: 'hair' });
        g.line(x0 + 0.2, 7.62, x0 + 0.08, 7.7, { stroke: '#a39c86', lw: 'hair' }); g.line(x0 + 1.72, 7.7, x0 + 1.82, 7.76, { stroke: '#a39c86', lw: 'hair' });
        if (g.px > 30) for (var j = 0; j < 4; j++) g.line(x0 + 0.5 + j * 0.28, 7.63, x0 + 0.55 + j * 0.28, 7.86, { stroke: '#b9b29c', lw: 'hair' }); });
      // the arrow chest: long, narrow, rough elm boards, rope handles, too short for its contents
      g.rect(178.95, 7.58, 1.55, 0.36, { fill: '#9a7a52', stroke: P.ink, lw: 'fine' }); g.line(178.95, 7.76, 180.5, 7.76, { stroke: '#6a5236', lw: 'hair' }); g.rect(178.95, 7.92, 1.55, 0.05, '#6a5236');
      [179.3, 180.15].forEach(function (x) { g.arc(x, 7.74, 0.09, Math.PI, Math.PI * 2, { stroke: '#c9b48a', lw: 'fine' }); });
      if (g.px > 24) for (var q = 0; q < 6; q++) g.circle(179.05 + q * 0.27, 7.92, 0.012, P.iron);
      // George Boleyn's coffin: tapered, lid
      g.poly([183.3, 7.56, 184.35, 7.56, 184.35, 7.9, 183.75, 7.98, 183.3, 7.9], { fill: '#8a6a44', stroke: P.ink, lw: 'hair' }); g.line(183.3, 7.9, 184.35, 7.9, { stroke: P.ink, lw: 'hair' });
      if (g.px > 22) { [['More', 175.15], ['Fisher', 177.45], ['Anne', 179.75], ['George', 183.82]].forEach(function (n) { g.text(n[0], n[1], 8.3, { size: 0.15, fill: '#e8dfc6', align: 'center', baseline: 'middle', minPx: 5 }); });
        g.text('(which grave is whose is not recorded)', 177.45, 8.56, { size: 0.1, fill: '#cfc6ac', align: 'center', baseline: 'middle', minPx: 5 }); }   // round 4: inside the grave cuts, clear of the lenses below
    }
    if (g.px > 60) {   // dust of the bones inside, at very close zoom
      [174.2, 176.5].forEach(function (x0) { g.circle(x0 + 0.42, 7.78, 0.07, { stroke: '#a39c86', lw: 'hair' }); for (var j = 0; j < 4; j++) g.line(x0 + 0.62 + j * 0.06, 7.72, x0 + 0.62 + j * 0.06, 7.82, { stroke: '#a39c86', lw: 'hair' }); g.line(x0 + 0.6, 7.77, x0 + 1.55, 7.75, { stroke: '#a39c86', lw: 'hair' }); });
    }
  });
  S.front({ name: 'cut:st peter', bbox: [171.5, 6.5, 189, 16.8] }, function (g) {
    // rebuilt 1519–20 after the fire of 1512: flint and ragstone rubble. South wall cut through the south door.
    g.rect(172, 7.0, 0.8, 2.0, { cut: 'twRag' }); g.rect(172, 11.3, 0.8, 3.3, { cut: 'twRag' }); g.rect(172, 11.3, 0.8, 0.22, { cut: 'twCaen', lw: 'fine' });
    g.rect(187.7, 7.0, 0.8, 3.8, { cut: 'twRag' }); g.rect(187.7, 13.0, 0.8, 1.2, { cut: 'twRag' });
    g.rect(181.0, 13.4, 0.6, 1.8, { cut: 'twRag' });                                                    // arcade wall cut at the arch crown
    g.rect(172.8, 8.8, 14.9, 0.2, { cut: 'tile', lw: 'fine' });
    // low-pitched roofs: lead on boards (nave), lean-to over the aisle
    g.poly([171.7, 14.5, 176.9, 16.4, 181.6, 15.2, 181.6, 14.95, 176.9, 16.12, 171.8, 14.25], { cut: 'twLead' });
    g.poly([181.3, 15.2, 188.7, 14.2, 188.7, 13.95, 181.3, 14.95], { cut: 'twLead' });
  });

  /* ================= NORTH INNER CURTAIN (Henry III, c. 1240) ================= */
  S.back({ z: -45, name: 'inner curtain far parapet', bbox: [190, 16.4, 193.6, 18.4] }, function (g) { g.rect(190.5, 16.6, 0.5, 0.9, { fill: P.ragSh, stroke: P.ink, lw: 'hair' }); });
  S.front({ name: 'cut:inner curtain', bbox: [189.8, 3.8, 194, 18.4] }, function (g) {
    T.cutP(g, [190.2, 4.0, 193.7, 4.0, 193.7, 7.0, 193.3, 7.0, 193.3, 12.0, 193.3, 18.2, 192.7, 18.2, 192.7, 16.6, 190.5, 16.6, 190.5, 9.0, 190.2, 9.0]);
    if (g.px > 10) g.rect(192.7, 17.2, 0.6, 0.12, P.caen);
  });

  /* ================= THE MINT ================= */
  S.back({ z: -40, name: 'melting house shell', bbox: [193.2, 6.9, 198.8, 15.4] }, function (g) {
    // brick, blackened; brick-on-edge floor with cinders; shared brick stack against the curtain
    g.poly([193.3, 7, 198.6, 7, 198.6, 10.6, 193.3, 13.3], '#8a6a58'); g.poly([193.3, 7, 198.6, 7, 198.6, 10.6, 193.3, 13.3], { fill: '#1c2536', alpha: 0.26 });
    if (g.px > 9) { g.push(); g.clip(function (c) { c.moveTo(193.3, 7); c.lineTo(198.6, 7); c.lineTo(198.6, 10.5); c.lineTo(193.3, 13.2); c.closePath(); }); K.bricks(g, 193.3, 7, 5.3, 6.3, { color: '#7a5a4a' }); g.pop(); }
    g.rect(193.3, 7, 5.3, 0.07, '#4f463e');
    g.rect(193.5, 7, 1.3, 8.2, { fill: P.brickSh, stroke: P.ink, lw: 'fine' }); if (g.px > 9) K.bricks(g, 193.5, 7, 1.3, 8.2, { color: P.brickSh }); g.rect(193.4, 15.1, 1.5, 0.22, { fill: P.brick, stroke: P.ink, lw: 'hair' });
    g.rect(198.3, 7, 0.3, 2.0, '#5d4a3a');
    T.win(g, 196.6, 9.2, 0.7, 0.8, { dark: true });
  });
  S.back({ z: -40, name: 'coining house shell', bbox: [201.7, 7.1, 207.1, 12.8] }, function (g) {
    // timber-framed, two storeys: striking below, sizing and shearing above
    T.frame(g, 201.8, 7.2, 5.2, 2.7, { stud: 0.5, daub: '#e6d3a2' }); T.frame(g, 201.8, 10.2, 5.2, 2.3, { stud: 0.5, daub: '#e6d3a2' });
    g.rect(201.8, 7.2, 5.2, 5.3, { fill: '#1c2536', alpha: 0.08 }); g.shade(201.8, 9.6, 5.2, 0.3, 0.18); g.shade(201.8, 12.2, 5.2, 0.3, 0.18);
    g.rect(201.8, 7.2, 5.2, 0.06, '#6f675a'); K.planks(g, 201.8, 10.2, 5.2, 0.06, { color: P.oak });
    T.win(g, 203.6, 11.0, 0.8, 0.8, {}); T.win(g, 205.2, 8.2, 0.7, 0.8, {});
    g.rect(201.8, 7.2, 0.3, 2.0, '#8a7a5c'); g.rect(201.8, 10.9, 0.3, 1.0, '#cdd9d6');
    K.ladder(g, 206.45, 7.2, 10.5, { color: P.oak, w: 0.5 });
  });
  S.front({ name: 'cut:mint', bbox: [193, 6.4, 207.2, 13.6] }, function (g) {
    // melting house: brick front wall with its door, tiled lean-to against the inner curtain
    g.rect(198.3, 6.5, 0.3, 0.5, { cut: 'twBrick' }); g.rect(198.3, 9.0, 0.3, 1.6, { cut: 'twBrick' });
    g.poly([193.3, 13.4, 198.9, 10.55, 198.9, 10.3, 193.3, 13.12], { cut: 'twTile' });
    // coining house: oak frame cut at the lane wall (door below, shutter above), upper floor with the ladder well, shallow tiled roof
    g.rect(201.8, 9.2, 0.3, 1.7, { cut: 'twOak' }); g.rect(201.8, 11.9, 0.3, 0.6, { cut: 'twOak' }); g.rect(201.8, 6.9, 0.3, 0.3, { cut: 'twOak' });
    g.rect(202.1, 9.95, 3.9, 0.25, { cut: 'twOak' });
    g.poly([201.5, 12.3, 207, 12.75, 207, 12.5, 201.5, 12.05], { cut: 'twTile' });
    // shutters propped open on the lane
    g.poly([201.8, 11.9, 201.1, 11.5, 201.12, 11.42, 201.8, 11.8], { fill: P.oak, stroke: P.ink, lw: 'fine' });
  });

  /* ================= OUTER CURTAIN (Edward I, 1275–85) ================= */
  S.front({ name: 'cut:outer curtain', bbox: [206.8, -5.2, 211, 14.2] }, function (g) {
    T.cutP(g, [207, -5.0, 210.75, -5.0, 210.6, -3.6, 209.6, 2.0, 209.6, 14.0, 209.0, 14.0, 209.0, 12.4, 207, 12.4, 207, 7.0]);
    g.poly([209.6, -3.6, 210.6, -3.6, 209.6, 2.0], { fill: P.slime, alpha: 0.5 });
    if (g.px > 10) g.rect(209.0, 13.0, 0.6, 0.12, P.caen);
  });
  S.back({ z: -45, name: 'outer curtain wet face', bbox: [209, -4, 211, 1] }, function (g) { g.rect(209.6, -3.6, 0.9, 3.6, { fill: P.slime, alpha: 0.5 }); });

  /* ================= MOAT EDGE AND TOWER HILL ================= */
  S.back({ z: -30, name: 'counterscarp + hill fittings', bbox: [238, -4.5, 304, 17] }, function (g) {
    var i;
    // timber revetment at the waterline; wicker fish-trap stakes (the trap itself is in z-north)
    for (i = 0; i < 5; i++) g.rect(249 + i * 0.26, -2.6 + i * 0.05, 0.16, 1.9, { fill: P.oakDk, stroke: P.ink, lw: 'hair' });
    g.rect(248.9, -1.1, 1.4, 0.14, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    // liberty boundary post with a painted T
    g.rect(275.86, 11.1, 0.28, 1.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(275.82, 12.1, 0.36, 0.36, '#efe7d2'); g.text('T', 276, 12.28, { size: 0.3, align: 'center', baseline: 'middle', fill: '#9a2f2a', weight: 700, minPx: 5 });
    // the City's permanent scaffold: 5.5 m square, platform 1.6 m up, posts and rail, straw (form reconstructed; standing here since 1485)
    var gy = T.surf(299), x;
    for (x = 296; x <= 301.6; x += 1.83) g.rect(x - 0.1, gy - 0.1, 0.2, 2.8, { fill: P.oak, stroke: P.ink, lw: 'fine' });
    g.rect(296, gy, 5.5, 1.5, { fill: '#6b5236', alpha: 0.5 }); for (x = 296.3; x < 301.4; x += 0.5) g.line(x, gy, x, gy + 1.5, { stroke: P.oakDk, lw: 'hair' });
    g.rect(295.85, gy + 1.5, 5.8, 0.16, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(295.9, gy + 2.6, 5.7, 0.1, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    g.rect(296.4, gy + 1.66, 4.6, 0.08, P.grass);
    K.stairs(g, 294.0, gy - 0.05, 295.9, gy + 1.6, { color: P.oak, steps: 8 });
  });
});
