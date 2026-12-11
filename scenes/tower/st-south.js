/* TOWER part: st-south.js — leg A1 and the start of A2 (x -5 … 100): wharf bridge, St Thomas's Tower and Traitors' Gate,
   Water Lane, the Garden (Bloody) Tower, the ramp, the inmost ward and the Jewel House.
   BACK = what is seen beyond the cut (room shells, far walls, backdrop towers); FRONT = the poché. Fittings: z-river.js, z-gate.js. */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, M = XS.mat, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU;
  var WH = T.WH, ST = T.ST, GT = T.GT, IW = T.IW;
  var FAR = 0.45, fink = mix(P.ink, '#cfd6d6', 0.4);

  /* ================= far backdrop of leg A1: west inner curtain, Bell Tower, Byward's inner face, Lieutenant's Lodging ================= */
  S.back({ z: -78, name: 'west curtain backdrop', bbox: [46, 2, 200, 24] }, function (g) {
    // the west inner curtain, 60 m beyond the plane, with lodgings built against it (seen between and above nearer things)
    var col = T.fade(P.rag, 0.6), i;
    g.rect(63, 6, 69.6, 10.4, col); g.rect(132.6, 9, 54.4, 7.4, col); T.crenel(g, 63, 187, 16.4, 0.9, { color: P.rag, far: 0.6, m: 1.6, c: 0.9 });
    g.line(63, 15.6, 187, 15.6, { stroke: '#a9b0ae', lw: 'hair' });
    for (i = 0; i < 9; i++) { var x = 152 + i * 2.1; if (i === 4) continue; g.rect(x, 9, 1.9, 3.2 + (i % 3) * 0.5, T.fade(P.daub, 0.55)); g.poly([x - 0.1, 12.2 + (i % 3) * 0.5, x + 0.95, 13.4 + (i % 3) * 0.5, x + 2.0, 12.2 + (i % 3) * 0.5], T.fade(P.tile, 0.55)); }
    // Beauchamp Tower shows either side of nothing here (hidden behind the keep); a hint above the green
    T.farTower(g, 150.5, 156, 9, 21, { far: 0.58, slits: 2 });
  });
  S.back({ z: -60, name: 'bell tower + byward backdrop', bbox: [44, 2, 68, 24] }, function (g) {
    // Byward Tower's inner (east) face closing the west end of Water Lane: timber-framed above a stone gate
    T.elev(g, 46.6, 2.4, 55.9, 7.4, { far: 0.5, plain: g.px < 9 }); g.path(function (c) { K.archPath(c, 51.2, 5.0, 2.8, 1.4, 2.6, 'pointed'); }, { fill: '#8a8f8e', stroke: fink, lw: 'hair' });
    T.frame(g, 46.6, 7.4, 9.3, 3.6, { far: 0.5, stud: 0.5, rails: [0, 0.5, 1] }); T.win(g, 48.4, 8.4, 1.0, 1.3, { far: 1 }); T.win(g, 52.6, 8.4, 1.0, 1.3, { far: 1 });
    T.crenel(g, 46.4, 56.1, 11.0, 0.9, { far: 0.5, m: 1.3, c: 0.8 });
    // Bell Tower at the corner: polygonal base, round above, to y 21, timber bell-turret (curfew and alarm)
    T.farTower(g, 53, 63, 2.4, 21, { far: 0.48, slits: 3, seed: 3 });
    g.line(53, 9.5, 63, 9.5, { stroke: fink, lw: 'hair' }); g.poly([53, 2.4, 54.2, 9.5, 53, 9.5], { fill: '#1c2536', alpha: 0.06 });
    g.rect(57.2, 22.2, 1.7, 1.5, { fill: T.fade(P.oak, 0.4), stroke: fink, lw: 'hair' }); g.poly([56.9, 23.7, 58.05, 24.9, 59.2, 23.7], { fill: T.fade(P.lead, 0.3), stroke: fink, lw: 'hair' });
  });
  S.back({ z: -58, name: 'lieutenant lodging', bbox: [66, 4, 81, 21] }, function (g) {
    // the Lieutenant's new lodging (c. 1540): close-studded gables, honey-pale new oak, still scaffolded at the north gable
    var i, oak = P.oakNew;
    g.rect(67, 6, 13, 3.2, T.fade(P.brick, 0.35));
    for (i = 0; i < 3; i++) { var x = 67 + i * 4.33;
      T.frame(g, x, 9.2, 4.33, 3.0, { oak: oak, far: 0.3, stud: 0.42, rails: [0, 1] }); T.frame(g, x - 0.2, 12.2, 4.73, 2.6, { oak: oak, far: 0.3, stud: 0.42, rails: [0, 1] });
      g.poly([x - 0.3, 14.8, x + 2.17, 18.6, x + 4.63, 14.8], { fill: T.fade(P.daub, 0.3), stroke: fink, lw: 'fine' });
      if (g.px > 6) { g.line(x + 2.17, 14.8, x + 2.17, 18.2, { stroke: T.fade(oak, 0.3), lw: 1.2 }); g.line(x + 0.9, 14.8, x + 0.9, 16.5, { stroke: T.fade(oak, 0.3), lw: 1.2 }); g.line(x + 3.4, 14.8, x + 3.4, 16.5, { stroke: T.fade(oak, 0.3), lw: 1.2 }); g.line(x + 0.6, 16.0, x + 3.7, 16.0, { stroke: T.fade(oak, 0.3), lw: 1.2 }); }
      g.polyline([[x - 0.45, 14.6], [x + 2.17, 18.75], [x + 4.78, 14.6]], { stroke: T.fade(P.tile, 0.25), lwWorld: 0.28, minLw: 1 });
      T.win(g, x + 1.3, 9.9, 1.7, 1.5, { far: 1 }); T.win(g, x + 1.3, 12.8, 1.7, 1.3, { far: 1 }); T.win(g, x + 1.8, 15.4, 0.8, 0.9, { far: 1 });
    }
    K.chimney(g, 75.6, 16.5, 1.1, 4.2, { taper: 0.9, color: T.fade(P.brick, 0.3) });
    // scaffold poles and a ladder against the north gable; shavings heap is in z-gate
    if (g.px > 4) { [76.4, 78.3, 79.8].forEach(function (x) { g.line(x, 8.6, x, 17.4, { stroke: '#a08a62', lw: 'fine' }); }); g.line(76.2, 12.2, 80, 12.2, { stroke: '#a08a62', lw: 'fine' }); g.line(76.2, 14.9, 80, 14.9, { stroke: '#a08a62', lw: 'fine' }); g.rect(76.3, 14.9, 3.6, 0.1, '#b89a6a'); g.rect(76.3, 12.2, 3.6, 0.1, '#b89a6a'); K.ladder(g, 77.2, 8.6, 14.9, { color: '#a08a62', x1: 77.9 }); }
  });
  /* round 3: one bay of the lodging's first floor drawn cut away (a vignette beyond the plane): a prisoner's chamber */
  S.back({ z: -57, name: 'lodging cut-away bay', bbox: [71.2, 9.1, 75.8, 12.3] }, function (g) {
    var x0 = 71.45, x1 = 75.55, f = 9.3, c1 = 12.0;
    g.poly([x0, f, x0 + 0.1, c1 - 0.2, x0 + 0.5, c1, x1 - 0.3, c1 - 0.05, x1, c1 - 0.4, x1 - 0.05, f], { fill: '#efe2c4', stroke: P.ink, lw: 'fine' });
    g.rect(x0, f - 0.1, x1 - x0, 0.12, { fill: P.oak, stroke: P.ink, lw: 'hair' });                                   // boards
    if (g.px > 6) { for (var i = 0; i < 5; i++) g.line(x0 + 0.4 + i * 0.85, f, x0 + 0.4 + i * 0.85, c1 - 0.15, { stroke: '#d6c6a2', lw: 'hair' }); g.rect(x0, c1 - 0.45, x1 - x0, 0.12, '#c9a46a'); }
    // fireplace (brick, four-centred arch) and the fire; table and stool; door to the stair
    g.rect(74.2, f, 1.1, 1.3, { fill: P.brickSh, stroke: P.ink, lw: 'hair' }); g.rect(74.38, f, 0.74, 0.8, '#2a2018'); g.poly([74.45, f, 74.75, f + 0.55, 75.05, f], { fill: P.fire }); g.poly([74.6, f, 74.75, f + 0.3, 74.9, f], { fill: '#ffe9a8' });
    g.rect(72.3, f, 0.08, 0.72, P.oakDk); g.rect(73.3, f, 0.08, 0.72, P.oakDk); g.rect(72.15, f + 0.72, 1.4, 0.08, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    if (g.px > 10) { g.rect(72.6, f + 0.8, 0.3, 0.02, '#f4f1e8'); g.rect(73.15, f + 0.8, 0.06, 0.18, '#d8c070'); }   // paper, candle
    g.rect(x0 + 0.05, f, 0.7, 1.95, { fill: '#6b4a30', stroke: P.ink, lw: 'hair' });                                 // door
    g.path(function (c) { c.moveTo(x0, f); c.lineTo(x0 + 0.1, c1 - 0.2); c.lineTo(x0 + 0.5, c1); c.lineTo(x1 - 0.3, c1 - 0.05); c.lineTo(x1, c1 - 0.4); c.lineTo(x1 - 0.05, f); }, { stroke: P.ink, lw: 'obj' });   // ragged cut-away edge
  });
  S.back({ z: -52, name: 'garden wall', bbox: [66.5, 4.5, 80.5, 12] }, function (g) {
    // brick wall of the Lieutenant's garden along the ramp, espalier pears over the top
    var i; for (i = 0; i < 6; i++) K.tree(g, 68.4 + i * 2.2, 6.2 + i * 0.22, 2.2 + (i % 2) * 0.3, { seed: 20 + i, color: P.foliage });   // round 3: espaliers kept low so the cut-open bay shows
    g.poly([67, 4.6, 80, 6.0, 80, 8.6, 67, 7.2], { fill: mix(P.brick, '#d8c8b0', 0.18), stroke: P.ink, lw: 'fine' });
    if (g.px > 9) { g.push(); g.clip(function (c) { c.moveTo(67, 4.6); c.lineTo(80, 6.0); c.lineTo(80, 8.6); c.lineTo(67, 7.2); c.closePath(); }); K.bricks(g, 67, 4.6, 13, 4.0, { color: mix(P.brick, '#d8c8b0', 0.18) }); g.pop(); }
    g.poly([67, 7.2, 80, 8.6, 80, 8.8, 67, 7.4], { fill: P.caenSh, stroke: P.ink, lw: 'hair' });
    K.door(g, 72.6, 5.22, 1.1, 2.0, { type: 'plank', color: P.oak, arch: true });
  });

  /* ================= WHARF: channel wall beyond, quay ends, rail (BACK) ================= */
  S.back({ z: -50, name: 'wharf channel wall', bbox: [-1, -5.4, 25, 3.4] }, function (g) {
    T.elev(g, 0, -4.2, 24, 1.7, { color: P.ragSh, course: 0.42, len: 0.95 });
    g.rect(0, -4.0, 24, 4.0, { fill: P.slime, alpha: 0.45 }); g.rect(1.6, -4.0, 21.2, 5.6, { fill: '#1c2536', alpha: 0.42 });   // slime to the tide line, deep gloom in the tunnel
    // round 4: the far half of the tunnel's barrel vault, seen from inside: a dark band from the crown (cut at 1.6) down to the
    // springing at 0.2, voussoir joints raking towards the springing, so the channel reads as a passage the barge rows through
    g.rect(1.6, 0.2, 21.2, 1.4, { fill: '#2a2f38', alpha: 0.55 });
    if (g.px > 6) { for (var vx = 2.2; vx < 22.6; vx += 0.55) g.line(vx, 1.6, vx - 0.12, 0.2, { stroke: '#11151c', lw: 'hair', alpha: 0.6 });
      for (var vy = 0.55; vy < 1.6; vy += 0.45) g.line(1.6, vy, 22.8, vy, { stroke: '#11151c', lw: 'hair', alpha: 0.45 }); }
    g.line(1.6, 0.2, 22.8, 0.2, { stroke: '#11151c', lw: 'fine' });   // springing line
    g.line(0, 0, 24, 0, { stroke: '#3c4a3a', lw: 'fine' });
    // quay ends of the channel walls in ashlar; timber piles under the river wall
    T.elev(g, 0, -4.6, 1.6, 2.2, { color: P.rag, course: 0.46, len: 0.8 }); T.elev(g, 22.8, -4.2, 24, 2.2, { color: P.rag, course: 0.46, len: 0.8 });
    [0.15, 0.4, 0.65, 0.9, 1.15, 1.4].forEach(function (x) { g.rect(x - 0.09, -6.6, 0.18, 2.0, { fill: P.oakDk, stroke: P.ink, lw: 'hair' }); });
    if (g.px > 8) { [5, 11, 17, 21.5].forEach(function (x) { g.circle(x, -0.5, 0.14, { stroke: P.iron, lw: 1.3 }); g.circle(x + 0.4, 0.8, 0.14, { stroke: P.iron, lw: 1.3 }); }); }
    if (g.px > 14) { for (var i = 0; i < 6; i++) g.sector(4 + i * 3.3, 1.6, 0.16, PI, TAU, { fill: '#6b5a48', stroke: P.ink, lw: 'hair' }); }   // swallows' nests on the soffit
    // tide gauge on the quay face: painted staff, feet 0–12
    g.rect(1.25, -3.7, 0.16, 3.8, { fill: '#efe7d2', stroke: P.ink, lw: 'hair' }); if (g.px > 12) for (var k = 0; k <= 12; k++) { g.line(1.25, -3.66 + k * 0.3048, 1.25 + (k % 3 ? 0.08 : 0.16), -3.66 + k * 0.3048, { stroke: P.ink, lw: 'hair' }); if (k % 3 === 0) g.text(String(k), 1.05, -3.66 + k * 0.3048, { size: 0.16, align: 'right', baseline: 'middle', fill: P.ink, minPx: 4 }); }
  });
  S.back({ z: -46, name: 'wharf deck beyond', bbox: [-0.5, 2.1, 24.5, 3.5] }, function (g) {
    // the paved wharf beyond the channel and the oak post-and-rail along the bridge
    g.rect(0, 2.2, 24, 0.12, P.sett);
    var x; for (x = 0.3; x < 24; x += 2.15) g.rect(x - 0.07, 2.2, 0.14, 1.0, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    g.rect(0.2, 3.1, 23.6, 0.12, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(0.2, 2.68, 23.6, 0.08, { fill: P.oak, stroke: P.ink, lw: 'hair' });
  });
  S.front({ name: 'cut:wharf bridge', bbox: [-0.2, 1.4, 24.2, 2.4] }, function (g) {
    // the bridge arch cut at its crown (the arch spans east–west over the 8 m channel)
    g.path(function (c) { c.moveTo(0, 1.6); c.quadraticCurveTo(12, 1.78, 24, 1.6); c.lineTo(24, 2.2); c.lineTo(0, 2.2); c.closePath(); }, { cut: 'twRag' });
    g.rect(0, 2.12, 24, 0.08, P.sett);
  });

  /* ================= ST THOMAS'S TOWER (1275–79) ================= */
  S.back({ z: -50, name: 'st thomas turret beyond', bbox: [29.5, -4, 35, 19] }, function (g) {
    // SW corner turret beyond: round, 3.8 m, conical lead cap; and the river front running west
    g.rect(30.2, -3.8, 3.8, 20, P.rag); if (g.px > 7) K.ashlar(g, 30.2, -3.8, 3.8, 20, { color: P.rag, course: 0.45, len: 0.9, seed: 9 });
    g.shade(32.9, -3.8, 1.1, 20, 0.14); g.light(30.2, -3.8, 0.5, 20, 0.2); g.rect(30.2, -3.8, 3.8, 20, { stroke: P.ink, lw: 'fine' });
    g.rect(30.2, -3.8, 3.8, 3.8, { fill: P.slime, alpha: 0.4 });
    g.poly([30.0, 16.2, 32.1, 18.0, 34.2, 16.2], { fill: P.lead, stroke: P.ink, lw: 'fine' }); g.line(32.1, 18, 32.1, 18.9, { stroke: P.ink, lw: 'fine' });
    g.rect(31.9, 10.2, 0.35, 1.3, P.dark); g.rect(31.9, 5.0, 0.3, 1.1, P.dark);
  });
  S.back({ z: -40, name: 'basin shell', bbox: [31, -4, 46.6, 7.1] }, function (g) {
    // far (west) wall of the gate passage and of the basin: ragstone, Caen quoins, slime below the tide line
    T.elev(g, 31, -3.8, 33.6, 3.6, { color: P.ragSh, course: 0.4 });
    T.elev(g, 33.6, -3.8, 44, 6.4, { color: P.ragSh, course: 0.42, len: 0.9, seed: 11 });
    g.rect(31, -3.8, 13, 3.8, { fill: P.slime, alpha: 0.55 }); g.rect(31, 0, 13, 1.2, { fill: '#1c2536', alpha: 0.12 });
    g.rect(31, -3.8, 15, 10.2, { fill: '#1c2536', alpha: 0.2 });                                // the gloom of the tank
    g.line(31, 0, 44, 0, { stroke: '#33402f', lw: 'fine' });
    // the great flat arch (61 ft span, traditional figure): its far springing and soffit seen under the cut slab
    g.poly([44, 1.0, 46, 1.0, 46, 5.2, 44, 5.2], { fill: mix(P.ragSh, '#1c2536', 0.3), stroke: P.ink, lw: 'fine' });
    if (g.px > 8) { for (var i = 0; i < 6; i++) g.line(44, 1.4 + i * 0.7, 46, 1.4 + i * 0.7, { stroke: P.ragDk, lw: 'hair' }); }
    g.rect(44, -3.8, 2.5, 4.8, mix(P.ragSh, '#1c2536', 0.35)); g.rect(44, -3.8, 2.5, 3.8, { fill: P.slime, alpha: 0.4 });
    // corbels for the hall floor joists, quoins
    if (g.px > 7) { for (var x = 34.2; x < 44; x += 1.4) g.poly([x, 6.4, x + 0.5, 6.4, x + 0.4, 6.05, x + 0.1, 6.05], { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); for (var y = -3.6; y < 6; y += 0.8) g.rect(33.6, y, 0.5 + ((y * 10 | 0) % 2 ? 0.25 : 0), 0.4, { fill: mix(P.caen, P.slime, y < 0 ? 0.5 : 0.1), stroke: P.ragDk, lw: 'hair' }); }
    // mooring rings, slime line, weed bands
    if (g.px > 8) { [35.4, 38.8, 42.2].forEach(function (x) { g.circle(x, 0.6, 0.13, { stroke: P.iron, lw: 1.4 }); g.circle(x, 0.75, 0.04, P.iron); }); }
    if (g.px > 16) { for (var k = 0; k < 4; k++) g.line(33.7, -0.2 - k * 0.45, 43.9, -0.2 - k * 0.45, { stroke: '#4a5c44', lw: 'hair', alpha: 0.7 }); }
  });
  S.back({ z: -38, name: 'st thomas hall shell', bbox: [33.5, 7, 45.4, 14.7] }, function (g) {
    // roof space, then the first-floor hall: plaster, green say hangings with a red border, new moulded oak ceiling of 1532
    g.poly([33.6, 11.8, 45.2, 11.8, 45.2, 12.3, 38.6, 14.4, 33.6, 12.6], '#57493a');
    K.room(g, 33.6, 7.0, 11.6, 4.8, { wall: P.plaster, ceil: 0.3, side: 0 });
    g.rect(35.8, 7.5, 6.6, 3.0, '#3f6a4a'); g.rect(35.8, 10.3, 6.6, 0.2, '#9a2f2a'); g.rect(35.8, 7.5, 6.6, 0.16, '#9a2f2a');
    if (g.px > 10) { for (var x = 36.3; x < 42.4; x += 0.55) g.line(x, 7.66, x, 10.3, { stroke: '#335a3e', lw: 'hair' }); }
    // hooded stone fireplace beyond, a window in the far gable
    g.poly([43.0, 7.0, 44.6, 7.0, 44.6, 8.5, 44.3, 10.9, 43.3, 10.9, 43.0, 8.5], { fill: P.caen, stroke: P.ink, lw: 'fine' }); g.rect(43.25, 7.0, 1.1, 1.2, '#3a3028');
    T.win(g, 34.1, 8.3, 0.9, 1.6, {});
    // ceiling beams
    for (var b = 34.6; b < 45; b += 1.3) g.rect(b, 11.5, 0.24, 0.3, { fill: '#a8845a', stroke: P.ink, lw: 'hair' });
    g.rect(33.6, 11.74, 11.6, 0.1, '#8d6c44');
    K.planks(g, 33.6, 6.96, 11.6, 0.08, { color: P.oak });
    // garderobe door in the turret corner
    K.door(g, 33.7, 7.04, 0.75, 1.85, { type: 'plank', color: P.oak, arch: true });
  });
  S.front({ name: 'cut:st thomas', bbox: [30, -5.2, 46.7, 15] }, function (g) {
    // south (river) wall, battered plinth, water-gate arch cut at its crown, a hall window embrasure with its stone seat, parapet
    T.cutP(g, [30.45, -5.0, 33.6, -5.0, 33.6, -3.2, 31, -3.2, 30.55, -3.2]);
    g.path(function (c) { c.moveTo(31, 3.4); c.lineTo(33.6, 3.4); c.lineTo(33.6, 8.0); c.lineTo(32.1, 8.0); c.lineTo(32.1, 7.6); c.lineTo(31.5, 7.6); c.lineTo(31, 7.8); c.closePath(); }, { cut: 'twRag' });
    g.path(function (c) { c.moveTo(31, 10.1); c.lineTo(33.6, 10.3); c.lineTo(33.6, 12.2); c.lineTo(31.6, 12.2); c.lineTo(31.6, 13.6); c.lineTo(31, 13.6); c.closePath(); }, { cut: 'twRag' });
    g.rect(31.0, 3.4, 2.6, 0.42, { cut: 'twCaen' });                                                    // arch voussoir at the crown
    // great inner arch cut at the crown, and the timber-framed north wall of 1532–33 over it
    g.rect(44, 5.2, 2, 1.8, { cut: 'twRag' }); g.rect(44, 5.2, 2, 0.5, { cut: 'twCaen' });
    g.rect(45.2, 7.0, 0.42, 5.2, { cut: 'twOak' }); g.rect(45.62, 7.0, 0.38, 0.3, { cut: 'twRag' });
    // hall floor: oak joists on corbels, boards
    g.rect(33.6, 6.4, 10.4, 0.6, { cut: 'twOak' });
    // low-pitched lead roof behind the river parapet
    g.poly([31.6, 12.2, 38.6, 14.6, 45.9, 12.2, 45.9, 11.9, 38.6, 14.25, 31.6, 11.85], { cut: 'twLead' });
    g.rect(33.6, 11.8, 11.6, 0.14, { cut: 'twOak' });
    // landing steps: 30 risers of 0.19 m, cut through; the lower dozen weed-green
    g.path(function (c) { var i, n = 30, dx = 9 / n, dy = 5.8 / n; c.moveTo(37.5, -3.8); c.lineTo(37.5, -3.4 + dy); for (i = 0; i < n; i++) { c.lineTo(37.5 + (i + 1) * dx, -3.4 + (i + 1) * dy); if (i < n - 1) c.lineTo(37.5 + (i + 1) * dx, -3.4 + (i + 2) * dy); } c.lineTo(46.5, 1.9); c.lineTo(38.2, -3.8); c.closePath(); }, { cut: 'twRag', lw: 'obj' });
    g.poly([37.5, -3.4, 41.4, -0.9, 41.4, -1.1, 37.5, -3.6], { fill: P.slime, alpha: 0.7 });
  });

  /* ================= WATER LANE ================= */
  S.back({ z: -30, name: 'water lane', bbox: [46, 2.2, 56.2, 3.2] }, function (g) {
    g.rect(50.8, 2.26, 0.5, 0.14, { fill: '#5d5a50', stroke: P.ink, lw: 'hair' });                     // open gutter
  });

  /* ================= GARDEN (BLOODY) TOWER: gateway c. 1225, heightened and vaulted c. 1360–62 ================= */
  S.back({ z: -40, name: 'garden tower shell', bbox: [55.8, 2.3, 67.2, 18.6] }, function (g) {
    // passage: west wall in elevation, floor ramp 1 in 5, shadowed and lit from both ends
    g.poly([56, 2.4, 67, 4.6, 67, 9.4, 56, 9.4], P.ragSh);
    if (g.px > 7) { g.push(); g.clip(function (c) { c.moveTo(57, 2.6); c.lineTo(66, 4.4); c.lineTo(66, 9.2); c.lineTo(57, 7.2); c.closePath(); }); K.ashlar(g, 56, 2.4, 11, 7, { color: P.ragSh, course: 0.4, len: 0.85, seed: 4 }); g.pop(); }
    g.poly([58.2, 2.84, 65, 4.2, 65, 9.4, 58.2, 9.4], { fill: '#1c2536', alpha: 0.22 });
    // far jambs of the outer and inner arches (Caen), the second (empty) portcullis slot at the north end
    g.rect(56, 2.4, 1.0, 4.5, { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); g.rect(66, 4.4, 1.0, 4.8, { fill: P.caenSh, stroke: P.ink, lw: 'hair' });
    g.rect(57.0, 2.6, 0.35, 7, '#2f2c33'); g.rect(66.25, 4.45, 0.28, 4.7, '#2f2c33');
    // two bays of rib vault seen from the side: wall ribs and diagonals in Caen stone, lion-mask bosses at the crown
    var bays = [[57.4, 61.7, 5.4, 6.4], [61.7, 66.0, 6.4, 7.4]];
    bays.forEach(function (b) { var x0 = b[0], x1 = b[1], s0 = b[2], s1 = b[3], cx = (x0 + x1) / 2, cr = (s0 + s1) / 2 + 1.6;
      g.path(function (c) { c.moveTo(x0, s0); c.quadraticCurveTo(x0 + 0.5, cr - 0.1, cx, cr); c.quadraticCurveTo(x1 - 0.5, cr + 0.1, x1, s1); }, { stroke: P.caen, lwWorld: 0.2, minLw: 1 });
      g.path(function (c) { c.moveTo(x0, s0); c.quadraticCurveTo(x0 + 0.5, cr - 0.1, cx, cr); c.quadraticCurveTo(x1 - 0.5, cr + 0.1, x1, s1); }, { stroke: P.ink, lw: 'hair' });
      g.line(x0, s0, x0, s0 - 1.8, { stroke: P.caen, lwWorld: 0.18, minLw: 1 });
      g.circle(cx, cr - 0.05, 0.22, { fill: P.caen, stroke: P.ink, lw: 'fine' }); if (g.px > 30) { g.circle(cx - 0.07, cr - 0.02, 0.025, P.ink); g.circle(cx + 0.07, cr - 0.02, 0.025, P.ink); g.arc(cx, cr - 0.09, 0.07, PI, TAU, { stroke: P.ink, lw: 'hair' }); } });
    // stone bench for the watch, drawbar socket, lantern hook
    g.poly([59.2, 3.04, 61.4, 3.48, 61.4, 3.94, 59.2, 3.5], { fill: P.caenSh, stroke: P.ink, lw: 'fine' });
    g.rect(58.9, 4.2, 0.3, 0.3, '#2f2c33');
    // the chamber above: ONE tall room in 1540. Plaster, patterned tile floor, hooded fireplace, door to the wall-walk
    K.room(g, 57.0, 9.8, 8.6, 7.2, { wall: P.plaster, ceil: 0.35, side: 0 });
    g.poly([61.4, 9.8, 63.6, 9.8, 63.6, 11.6, 63.2, 14.2, 61.8, 14.2, 61.4, 11.6], { fill: P.caen, stroke: P.ink, lw: 'fine' }); g.rect(61.75, 9.8, 1.5, 1.4, '#3a3028'); g.rect(61.4, 11.5, 2.2, 0.14, { fill: P.caenSh, stroke: P.ink, lw: 'hair' });
    K.door(g, 64.3, 9.8, 0.95, 2.0, { type: 'plank', color: P.oak, arch: true });
    T.win(g, 59.5, 12.6, 0.8, 1.7, { arch: true }); if (g.px > 12) { g.line(59.5, 13.2, 60.3, 13.2, { stroke: P.iron, lw: 'hair' }); g.line(59.5, 13.8, 60.3, 13.8, { stroke: P.iron, lw: 'hair' }); g.line(59.76, 12.6, 59.76, 14.5, { stroke: P.iron, lw: 'hair' }); g.line(60.03, 12.6, 60.03, 14.5, { stroke: P.iron, lw: 'hair' }); }
    for (var b = 57.8; b < 65.4; b += 1.25) g.rect(b, 16.62, 0.26, 0.38, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    // 14th-century tiles: yellow slip on red, 13 cm squares
    g.rect(57.35, 9.8, 8.25, 0.07, '#a8553c'); if (g.px > 40) { for (var x = 57.4; x < 65.6; x += 0.13) g.rect(x + 0.02, 9.805, 0.07, 0.05, ((x * 100) | 0) % 3 ? '#d8b24a' : '#a8553c'); }
  });
  S.front({ name: 'cut:garden tower', bbox: [55.5, 0, 67.5, 18.6] }, function (g) {
    // south wall: outer arch cut at the crown (6.9), the portcullis groove 57.0–57.35 rising through the floor, a river-side window, parapet
    T.cutP(g, [56, 0.4, 57.4, 0.4, 57.4, 2.56, 56, 2.3]);                                              // footings under the threshold
    g.path(function (c) { c.moveTo(56, 6.9); c.lineTo(57.0, 6.9); c.lineTo(57.0, 12.4); c.lineTo(56.55, 12.4); c.lineTo(56, 12.0); c.closePath(); }, { cut: 'twRag' });
    g.path(function (c) { c.moveTo(56, 14.3); c.lineTo(57.0, 14.1); c.lineTo(57.0, 17.3); c.lineTo(56.6, 17.3); c.lineTo(56.6, 18.4); c.lineTo(56, 18.4); c.closePath(); }, { cut: 'twRag' });
    g.rect(56, 6.9, 1.0, 0.4, { cut: 'twCaen' });
    // vault fill between the passage crown and the chamber floor; tile floor on it, slotted for the grille
    g.path(function (c) { c.moveTo(57.35, 7.0); c.quadraticCurveTo(59.5, 7.6, 61.7, 7.45); c.quadraticCurveTo(64, 8.6, 66, 8.5); c.lineTo(66, 9.2); c.lineTo(67, 9.2); c.lineTo(67, 9.75); c.lineTo(57.35, 9.75); c.closePath(); }, { cut: 'twRag' });
    g.rect(57.35, 9.62, 8.25, 0.16, { cut: 'twTile', lw: 'fine' });
    // north wall over the inner arch, parapet
    g.path(function (c) { c.moveTo(65.6, 9.75); c.lineTo(67, 9.75); c.lineTo(67, 18.4); c.lineTo(66.4, 18.4); c.lineTo(66.4, 17.3); c.lineTo(65.6, 17.3); c.closePath(); }, { cut: 'twRag' });
    T.cutP(g, [65.6, 2.2, 67, 2.2, 67, 4.6, 65.6, 4.32]);
    // lead flat on oak beams
    g.rect(57.0, 17.0, 8.6, 0.3, { cut: 'twLead' }); g.rect(57.0, 16.9, 8.6, 0.1, { cut: 'twOak', lw: 'fine' });
  });
  /* the battlements of the far side of the roof, seen over the leads */
  S.back({ z: -41, name: 'garden tower far parapet', bbox: [55.8, 17, 67.2, 18.6] }, function (g) { T.crenel(g, 56.6, 66.4, 17.3, 1.1, { color: P.ragSh, m: 1.5, c: 0.8 }); });

  /* ================= INMOST WARD: Coldharbour Gate, palace roofs, forebuilding (beyond); Jewel House (in plane) ================= */
  S.back({ z: -62, name: 'palace + coldharbour', bbox: [80, 5.8, 101, 24] }, function (g) {
    // king's and queen's lodgings (refitted 1532–33) with a long timber gallery, tall brick stacks
    g.rect(80, 6, 6, 6.2, T.fade(P.plaster, 0.3)); T.tileRoof(g, [79.8, 12.2, 80, 14.6, 86, 14.6, 86.2, 12.2], { far: 0.3 });
    T.frame(g, 80, 9.2, 5, 1.9, { far: 0.3, stud: 0.45 }); T.win(g, 80.8, 9.6, 0.8, 1.1, { far: 1 }); T.win(g, 82.4, 9.6, 0.8, 1.1, { far: 1 }); T.win(g, 81.2, 6.9, 0.9, 1.4, { far: 1 });
    K.chimney(g, 82, 14.4, 0.9, 4.0, { taper: 0.9, color: T.fade(P.brick, 0.3) }); K.chimney(g, 84.8, 14.4, 0.9, 3.4, { taper: 0.9, color: T.fade(P.brick, 0.3) });
    // Coldharbour Gate: twin drum towers against the keep's SW corner (stood until 1675–76; form approximate)
    T.farTower(g, 84, 89, 6, 19, { far: 0.25, slits: 2, seed: 2 }); T.farTower(g, 91, 96, 6, 19, { far: 0.25, slits: 2, seed: 6 });
    T.elev(g, 89, 6, 91, 16.5, { far: 0.3 }); g.path(function (c) { K.archPath(c, 90, 8.3, 1.9, 1.1, 2.3, 'pointed'); }, { fill: '#5d5f66', stroke: P.ink, lw: 'fine' }); T.crenel(g, 89, 91, 16.5, 0.9, { far: 0.3, m: 0.8, c: 0.4 });
    // round 3: its portcullis hanging raised in the arch head (teeth showing), a gate-chamber window, arrow loops lit from inside
    g.push(); g.clip(function (c) { K.archPath(c, 90, 8.3, 1.9, 1.1, 2.3, 'pointed'); });
    for (var pq = 0; pq < 6; pq++) g.line(89.15 + pq * 0.34, 9.0, 89.15 + pq * 0.34, 11.0, { stroke: T.fade('#3a3028', 0.25), lwWorld: 0.07, minLw: 0.8 });
    for (pq = 0; pq < 4; pq++) g.line(88.9, 9.3 + pq * 0.4, 91.1, 9.3 + pq * 0.4, { stroke: T.fade('#3a3028', 0.25), lwWorld: 0.06, minLw: 0.7 });
    for (pq = 0; pq < 6; pq++) g.poly([89.08 + pq * 0.34, 9.0, 89.15 + pq * 0.34, 8.75, 89.22 + pq * 0.34, 9.0], T.fade(P.iron, 0.25));
    g.pop();
    g.rect(89.6, 12.6, 0.8, 1.2, { fill: '#e9c27a', stroke: T.fade(P.ink, 0.4), lw: 'hair' }); g.line(90, 12.6, 90, 13.8, { stroke: T.fade(P.ink, 0.4), lw: 'hair' });
    // round 4: no floating label; the gate chamber shows its windlass drum through the lit window, and a lantern on a bracket
    if (g.px > 20) { g.circle(90, 12.95, 0.32, { fill: '#8a6a44', stroke: T.fade(P.ink, 0.3), lw: 'hair' }); g.line(89.7, 12.95, 90.3, 12.95, { stroke: '#5a4026', lw: 'fine' }); g.line(90, 12.65, 90, 9.4, { stroke: T.fade('#3a3028', 0.25), lw: 'hair' });
      g.line(91.1, 11.0, 91.5, 11.0, { stroke: P.iron, lw: 'fine' }); g.line(91.5, 11.0, 91.5, 10.8, { stroke: P.iron, lw: 'hair' }); g.rect(91.38, 10.45, 0.24, 0.34, { fill: T.lit() ? '#ffd27a' : '#c9b48a', stroke: P.ink, lw: 'hair' });
      g.rect(89.2, 14.6, 1.6, 0.9, { fill: '#7a2a24', stroke: T.fade(P.ink, 0.3), lw: 'hair' }); g.poly([89.2, 14.6, 90, 14.2, 90.8, 14.6], '#7a2a24'); g.text('H', 90, 15.05, { size: 0.4, fill: '#e8c25a', align: 'center', baseline: 'middle', font: 'display', minPx: 6 }); }   // Tudor badge banner over the arch
    // 12th-century forebuilding at the west end of the keep's south face, with its timber stair to the first-floor door
    T.elev(g, 94, 6, 100, 20, { far: 0.22, shade: 0.25 }); T.crenel(g, 93.9, 100.1, 20, 1.0, { far: 0.22, m: 1.3, c: 0.7 }); T.win(g, 96.6, 16.6, 0.5, 1.4, { arch: true, far: 1, dark: true });
  });
  S.back({ z: -40, name: 'jewel house shell', bbox: [91.8, 6, 100, 15.7] }, function (g) {
    // two storeys, two rooms deep; brick paviours below, boards above; plaster; barred windows
    g.poly([92.4, 14.0, 100, 15.4, 100, 13.6, 92.4, 13.6], '#5a4a3a');
    K.room(g, 92.45, 6.2, 7.55, 3.4, { wall: P.plaster, ceil: 0.25 }); K.room(g, 92.45, 9.9, 7.55, 3.7, { wall: P.plaster, ceil: 0.25 });
    g.rect(92.45, 6.0, 7.55, 0.2, mix(P.brick, '#c9b79a', 0.3)); K.planks(g, 92.45, 9.86, 7.55, 0.08, { color: P.oak });
    T.win(g, 94.0, 7.6, 0.7, 1.1, {}); T.win(g, 97.9, 7.6, 0.7, 1.1, {}); T.win(g, 93.8, 11.1, 0.9, 1.3, {}); T.win(g, 97.8, 11.1, 0.9, 1.3, {});
    if (g.px > 12) [[94.0, 7.6, 0.7, 1.1], [97.9, 7.6, 0.7, 1.1], [93.8, 11.1, 0.9, 1.3], [97.8, 11.1, 0.9, 1.3]].forEach(function (w) { for (var i = 1; i < 4; i++) g.line(w[0] + w[2] * i / 4, w[1], w[0] + w[2] * i / 4, w[1] + w[3], { stroke: P.iron, lw: 'fine' }); });
    for (var b = 93; b < 99.8; b += 1.1) { g.rect(b, 9.44, 0.2, 0.2, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(b, 13.36, 0.2, 0.22, { fill: P.oak, stroke: P.ink, lw: 'hair' }); }
    // door reveals in the cut walls, stair beyond
    g.rect(92, 6.2, 0.45, 2.0, '#6b5d4a'); g.rect(95.9, 6.2, 0.3, 1.95, '#6b5d4a'); g.rect(95.9, 9.9, 0.3, 1.95, '#6b5d4a');
    K.stairs(g, 96.6, 6.2, 99.6, 9.9, { color: P.oak, rail: { color: P.oakDk, h: 0.9, rails: 1, posts: 1 } });
  });
  S.front({ name: 'cut:jewel house', bbox: [91.5, 4.6, 100.2, 15.8] }, function (g) {
    // rebuilt in the 1530s on Cromwell's orders (form reconstructed): brick, stone quoins, tiled lean-to against the keep
    g.rect(92, 4.8, 0.45, 1.4, { cut: 'twBrick' });
    g.rect(92, 8.2, 0.45, 2.7, { cut: 'twBrick' }); g.rect(92, 12.2, 0.45, 2.0, { cut: 'twBrick' });           // door below, window above
    g.rect(92, 8.2, 0.45, 0.25, { cut: 'twCaen', lw: 'fine' });
    g.rect(95.9, 8.15, 0.3, 1.45, { cut: 'twBrick' }); g.rect(95.9, 11.85, 0.3, 1.75, { cut: 'twBrick' });
    g.rect(92.45, 9.6, 4.15, 0.3, { cut: 'twOak' }); g.rect(99.4, 9.6, 0.6, 0.3, { cut: 'twOak' });           // upper floor with the stair well
    g.rect(92.45, 13.6, 7.55, 0.16, { cut: 'twOak', lw: 'fine' });
    g.poly([91.6, 13.95, 100, 15.6, 100, 15.3, 91.7, 13.65], { cut: 'twTile' });
  });
});
