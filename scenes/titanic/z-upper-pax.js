/* TITANIC part — first- and second-class public rooms and staterooms on C, B and A decks (Z21, Z23–Z26),
   the forward Grand Staircase with its dome and three lifts, the aft first-class staircase, purser's office,
   à la carte restaurant and Café Parisien, lounge, smoking room, Verandah café, second-class library and smoking room. */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, Cs = XS.costume, P = T.P, W = T.W, CO = T.CO, sin = Math.sin, st = S.state;
  var CD = DK.C, B = DK.B, A = DK.A, BO = DK.boat;
  function top(d) { return DK[T.UP[d]] - 0.2; }
  function panels(g, x0, x1, y0, y1, sp, col) { if (g.px < 9) return; var c = g.ctx, x; c.beginPath(); for (x = x0 + 0.15; x < x1 - sp * 0.5; x += sp) c.rect(x, y0, sp - 0.3, y1 - y0); g.paint({ stroke: col || 'rgba(60,40,20,0.25)', lw: 'hair' }); }
  function bayWins(g, x0, x1, y, h, step, glass) { if (g.px < 6) return; for (var x = x0; x < x1 - 0.8; x += step) { g.rect(x, y, 0.9, h, { fill: glass || '#cfe3ea', stroke: INK, lw: 'fine' }); if (g.px > 12) g.line(x + 0.45, y, x + 0.45, y + h, { stroke: INK, lw: 'hair' }); } }
  function lamps(g, x0, x1, y, step, big) { for (var x = x0 + step / 2; x < x1; x += step) { if (big && g.px > 8) { g.line(x, y + 0.2, x, y, { stroke: INK, lw: 'hair' }); g.ellipse(x, y - 0.08, 0.28, 0.12, { fill: C.lamp, stroke: C.brass, lw: 'fine' }); g.circle(x, y - 0.1, 0.5, { fill: C.lamp, alpha: 0.18 }); } else g.circle(x, y, 0.08, { fill: C.lamp, stroke: INK, lw: 'hair' }); } }

  /* ================= stateroom rows (Z26) ================= */
  [['C', 52.6, 73, 1, 91], ['C', 79.05, 81.5, 1, 92], ['C', 97, 108, 1, 93], ['C', 114, 143, 1, 94], ['C', 171, 178, 2, 95], ['C', 184, 201.6, 2, 96], ['C', 217, 220, 2, 97],
   ['B', 52.6, 73, 1, 101], ['B', 79.05, 85.6, 1, 102], ['B', 114, 143, 1, 103], ['B', 188, 201.6, 2, 104], ['B', 217, 220, 2, 105],
   ['A', 56, 73, 1, 111], ['A', 79.05, 85.6, 1, 112], ['A', 97.5, 108, 1, 113], ['A', 135, 143, 1, 114]].forEach(function (r) {
    T.item(S, { x0: r[1], x1: r[2], y0: DK[r[0]], y1: top(r[0]), name: r[0] + ' staterooms ' + r[1] }, function (g) { T.cabins(g, r[1], r[2], r[0], r[3], r[4]); });
  });
  T.item(S, { x0: 52.5, x1: 56, y0: A, y1: top('A'), name: 'A fwd end' }, function (g) { T.rm(g, 54.6, 56, A, top('A'), '#e9e2c6', '#9a7a52'); });

  /* ================= Z21 forward Grand Staircase, dome and lifts ================= */
  var GS = T.GS, L1 = T.LIFT1;
  T.item(S, { x0: 85.6, x1: 97, y0: DK.D, y1: 22.4, name: 'grand staircase' }, function (g) {
    var dks = GS.decks; // E..boat
    dks.forEach(function (d, i) {
      var y0 = DK[d], y1 = i < dks.length - 1 ? DK[dks[i + 1]] : 20.4;
      if (d === 'E') return;
      T.rm(g, 85.6, 97, y0, y1 - 0.2, '#d9b98a', '#8d2f37', { panel: 0.55, dado: '#b8874f', dadoH: 1.1, ceil: 0.15 });
      panels(g, 88.1, 97, y0 + 1.15, y1 - 0.5, 0.75, 'rgba(90,60,30,0.3)');
      if (g.px > 10) { g.rect(88.1, y0, 0.06, 0.04, { fill: INK }); for (var x = 88.3; x < 97; x += 0.5) g.poly([x, y0 + 0.02, x + 0.12, y0 + 0.06, x + 0.24, y0 + 0.02, x + 0.12, y0 - 0.02], { fill: '#1c2340' }); }
    });
    // lift trunk (three cars abreast; the centreline one is cut), brass arrow dials over the gates
    g.rect(85.6, DK.E, 2.4, BO + 2.6 - DK.E, { fill: '#5a3a28' });
    ['E', 'D', 'C', 'B', 'A'].forEach(function (d) { var y = DK[d]; g.rect(85.65, y, 0.1, 2.3, { fill: C.brass }); g.rect(87.85, y, 0.1, 2.3, { fill: C.brass }); if (g.px > 10) { g.circle(86.8, y + 2.5, 0.16, { fill: C.gold, stroke: INK, lw: 'hair' }); g.line(86.8, y + 2.5, 86.7, y + 2.62, { stroke: INK, lw: 'hair' }); } });
    g.rect(85.6, BO, 2.4, 2.6, { fill: '#cfd3cc', stroke: INK, lw: 'fine' }); if (g.px > 8) { K.motor(g, 85.9, BO, 1.0, 0.8, {}); K.winch(g, 87.4, BO + 1.3, 0.35, 0, {}); }
    // trunk detail: guide rails, counterweight slot, hoisting cables from the sheave, lit landing gates, and the two outer cars
    // (port and starboard, beyond the cut) parked at C and A deck, drawn paler
    g.rect(85.72, DK.E, 0.06, BO - DK.E, { fill: '#8a8f98' }); g.rect(87.78, DK.E, 0.06, BO - DK.E, { fill: '#8a8f98' });
    g.rect(87.86, DK.E, 0.1, BO - DK.E, { fill: '#3a2418' });
    [['C', 0], ['A', 1]].forEach(function (pc) { var y = DK[pc[0]] + 0.05; g.rect(85.85, y, 1.9, 2.15, { fill: '#9a7a5a', stroke: '#6a4a32', lw: 'hair' }); g.rect(85.95, y + 0.1, 1.7, 1.95, { fill: '#c9ad86' });
      g.line(86.8, y + 2.2, 86.8, BO, { stroke: '#2a1a12', lw: 'hair' }); if (g.px > 14) g.text('car beyond', 86.8, y + 1.05, { size: 0.12, fill: '#6a4a32', align: 'center', minPx: 6 }); });
    if (g.px > 8) { g.circle(86.8, BO + 2.2, 0.28, { fill: '#8a8f98', stroke: INK, lw: 'fine' }); g.circle(86.8, BO + 2.2, 0.06, { fill: INK }); }
    if (g.px > 10) ['E', 'D', 'C', 'B', 'A'].forEach(function (d) { var y = DK[d], c = g.ctx, x; g.rect(85.62, y + 2.05, 2.36, 0.12, { fill: C.brass, stroke: INK, lw: 'hair' });
      c.beginPath(); for (x = 85.65; x < 88; x += 0.2) { c.moveTo(x, y); c.lineTo(x + 0.2, y + 2.05); c.moveTo(x + 0.2, y); c.lineTo(x, y + 2.05); } g.paint({ stroke: 'rgba(216,169,59,0.55)', lw: 'hair' }); });
    // the flights: central flight (cut) up to the half-landing on the aft wall, return flights beyond (lighter)
    dks.forEach(function (d, i) {
      if (i === dks.length - 1) return; var y0 = DK[d], y1 = DK[dks[i + 1]], ym = (y0 + y1) / 2;
      // return flight beyond the cut: one flat, pale silhouette (no outlines), so it reads behind the cut flight instead of crossing it
      g.poly([GS.x1 + 0.3, ym, GS.x0, y1, GS.x0, y1 - 0.42, GS.x1 + 0.3, ym - 0.42], { fill: '#caa676' });
      if (g.px > 16) { var cst = g.ctx, ns = 14, q; cst.beginPath(); for (q = 1; q < ns; q++) { var fx = GS.x1 + 0.3 + (GS.x0 - GS.x1 - 0.3) * q / ns, fy = ym + (y1 - ym) * q / ns; cst.moveTo(fx, fy - 0.12); cst.lineTo(fx, fy); } g.paint({ stroke: '#b38c5c', lw: 'hair' }); }
      g.line(GS.x1 + 0.3, ym + 0.9, GS.x0, y1 + 0.9, { stroke: '#a07a4c', lw: 'fine' });
      g.rect(GS.x1, ym - 0.22, GS.xl - GS.x1 + 0.6, 0.22, { fill: C.oak, stroke: INK, lw: 'fine' });
      K.stairs(g, GS.x0, y0, GS.x1, ym, { color: 'oak', thick: 0.2, rail: { h: 0.92, style: 'baluster', color: '#2a2a2a' } });
      if (g.px > 9) { g.rect(GS.x0 - 0.2, y0, 0.22, 1.1, { fill: '#6b4a2a', stroke: INK, lw: 'fine' }); g.circle(GS.x0 - 0.09, y0 + 1.18, 0.1, { fill: C.oak, stroke: INK, lw: 'hair' }); }
      // gallery balustrade at the well edge on the deck above
      K.railing(g, 88.1, y1, GS.x0, y1, { h: 0.95, style: 'baluster', color: '#3a2a1a', posts: 0.6 });
    });
    // "Honour and Glory Crowning Time": carved panel with clock at the A-deck half-landing
    var yA = (A + BO) / 2; g.rect(95.2, yA + 0.2, 1.6, 1.6, { fill: '#a87a4a', stroke: INK, lw: 'fine' });
    if (g.px > 8) { g.circle(96.0, yA + 1.05, 0.35, { fill: '#f4efe0', stroke: C.gold, lw: 'fine' }); var a1 = Math.PI / 2 - (5 + 50 / 60) / 12 * XS.TAU, a2 = Math.PI / 2 - 50 / 60 * XS.TAU;
      g.line(96.0, yA + 1.05, 96.0 + 0.18 * Math.cos(a1), yA + 1.05 + 0.18 * Math.sin(a1), { stroke: INK, lw: 'fine' }); g.line(96.0, yA + 1.05, 96.0 + 0.28 * Math.cos(a2), yA + 1.05 + 0.28 * Math.sin(a2), { stroke: INK, lw: 'hair' });
      if (g.px > 20) { K.person(g, 95.45, yA + 0.3, { costume: { skin: '#c8a070', top: '#c8a070', garment: 'robe', garmentColor: '#b8874f', hair: '#8a6a3a', shoes: 'none' }, pose: 'pointUp', facing: 1, scale: 0.55 }); K.person(g, 96.55, yA + 0.3, { costume: { skin: '#c8a070', top: '#c8a070', garment: 'robe', garmentColor: '#b8874f', hair: '#8a6a3a', shoes: 'none' }, pose: 'write', facing: -1, scale: 0.55 }); } }
    // bronze cherub with a torch at the foot of the A-deck flight
    g.rect(GS.x0 - 0.5, A, 0.35, 0.5, { fill: '#5a4a3a', stroke: INK, lw: 'hair' }); if (g.px > 10) { g.circle(GS.x0 - 0.33, A + 0.85, 0.13, { fill: '#6a5a3a', stroke: INK, lw: 'hair' }); g.line(GS.x0 - 0.3, A + 0.8, GS.x0 - 0.15, A + 1.3, { stroke: '#6a5a3a', lw: 'fine' }); g.circle(GS.x0 - 0.15, A + 1.36, 0.08, { fill: C.lamp, stroke: INK, lw: 'hair' }); }
    // dome: wrought iron and glass, chandelier
    g.rect(88.1, BO, 8.9, 20.4 - BO, { fill: '#e6cf9e' }); panels(g, 88.1, 97, BO + 0.6, 20.2, 0.9, 'rgba(90,60,30,0.3)');
    g.path(function (c) { c.moveTo(90.0, 20.4); c.quadraticCurveTo(93.25, 22.6, 96.5, 20.4); c.closePath(); }, { fill: '#cfe3ea', stroke: INK, lw: 'obj' });
    if (g.px > 7) { var c = g.ctx; c.beginPath(); for (var k = 1; k < 8; k++) { var xx = 90 + k * 0.8125; c.moveTo(xx, 20.4); c.lineTo(93.25 + (xx - 93.25) * 0.6, 20.4 + 1.1 * (1 - Math.pow((xx - 93.25) / 3.25, 2)) + 0.05); } g.paint({ stroke: '#5a5a5a', lw: 'hair' }); }
    g.line(93.2, 21.4, 93.2, 20.95, { stroke: C.brass, lw: 'fine' }); g.ellipse(93.2, 20.75, 0.55, 0.22, { fill: C.gold, stroke: INK, lw: 'fine' }); lamps(g, 92.6, 93.9, 20.6, 0.4); if (g.px > 6) g.circle(93.2, 20.7, 1.1, { fill: C.lamp, alpha: 0.2 });
  });
  S.front({ z: 15, name: 'dome glazing', bbox: [89.6, 20.2, 96.9, 22.5] }, function (g) { var s = T.s(93.2); g.path(function (c) { c.moveTo(89.8, 20.4 + s); c.quadraticCurveTo(93.25, 22.75 + s, 96.7, 20.4 + s); }, { stroke: C.steel, lw: 'cut', fill: false }); g.rect(89.6, 20.25 + s, 7.3, 0.18, { fill: C.steel }); });
  // nav floors on the stair and the lift
  var gsF = ['E', 'D', 'C', 'B', 'A'];
  gsF.forEach(function (d) { S.floor('gs' + d, 85.9, 91.2, Y(d, 89), { label: 'the Grand Staircase, ' + d + ' deck' }); });
  S.floor('gsBoat', 88.4, 91.2, Y('boat', 89), { label: 'the boat-deck entrance' });
  ['E', 'D', 'C', 'B', 'A', 'boat'].forEach(function (d, i, arr) { if (i === arr.length - 1) return; var y0 = Y(d, 91), y1 = Y(arr[i + 1], 91), ym = (y0 + y1) / 2;
    S.link('gs' + d, 91.1, i + 1 === 5 ? 'gsBoat' : 'gs' + arr[i + 1], 91.1, 'stairs', { via: [[94.4, ym], [96.0, ym]] }); });
  T.L1 = S.lift({ id: 'gslift', x: L1.x, w: 1.6, h: 2.2, floors: ['gsE', 'gsD', 'gsC', 'gsB', 'gsA'], side: 1, speed: 0.75, capacity: 6, patrol: true, patrolWait: 7, top: Y('boat', 87) + 1.5, color: 'mahogany', counterweight: false, z: 40 });
  S.person({ frame: T.L1.frame, at: [-0.45, 0], pose: 'stand', facing: 1, costume: CO.bellboy(900, { top: '#4a2a1a' }), z: 41, name: 'Frederick Allen', role: 'Lift attendant', note: 'Working the first-class lift: five landings, A to E deck.' });
  S.wander({ n: 12, floors: ['gsE', 'gsD', 'gsC', 'gsB', 'gsA', 'gsBoat'], seed: 31, roam: 0.8, speed: [0.7, 1.0], idle: [2, 6],
    costume: function (i) { return i % 5 === 4 ? CO.bellboy(910 + i) : i % 2 ? CO.lady(910 + i) : CO.gent(910 + i, { hat: 'none' }); },
    role: function (i) { return i % 5 === 4 ? 'Bell boy' : 'First-class passenger'; }, notes: ['On the Grand Staircase.', 'Reading the notice of the day\'s run: 546 miles.', 'Admiring the dome.', 'Going down to dress for dinner.'] });
  P('A', 93.6, CO.kid(920, { top: '#e9e4d6' }), 'walk', { role: 'Child', note: 'Sliding a hand down the balustrade, strictly against orders.', facing: -1, dy: 0.7 });
  // the boat-deck landing under the dome: people coming in from the cold, one admiring the glass
  P('boat', 90.6, CO.lady(924, { garment: 'longcoat', garmentColor: '#5a3a3a', hat: 'bonnet' }), 'talk', { role: 'First-class passenger', note: 'In from the boat deck, rubbing her hands: "It must be near freezing out there."', facing: 1 });
  P('boat', 91.5, CO.gent(925, { hat: 'bowler', garment: 'longcoat', garmentColor: '#3a3a42' }), 'listen', { role: 'First-class passenger', note: 'Holding the door to the boat deck for his wife.', facing: -1 });
  P('boat', 94.6, CO.gent(926, { hat: 'none' }), 'pointUp', { role: 'First-class passenger', note: 'Pointing out the wrought-iron and glass dome to his son.', facing: 1 });
  P('boat', 95.3, CO.kid(927), 'stand', { role: 'Child', note: 'Head right back, looking up into the dome.', facing: -1 });
  P('D', 89.4, CO.lady(921, { garmentColor: '#e2d6c0' }), 'stand', { role: 'First-class passenger', note: 'With her Pomeranian, waiting for the lift.' });
  S.person({ critter: 'dog', critterOpts: { color: '#c9883a' }, at: [89.9, Y('D', 89.9)], facing: -1, scale: 0.4, role: 'Pomeranian', name: 'Lady', note: 'A small dog. Several dogs were aboard, kennelled on F deck.' });

  /* ================= Z25 C deck: purser, aft hall, barber, 2nd-class library ================= */
  T.item(S, { x0: 81.5, x1: 85.6, y0: CD, y1: top('C'), name: 'purser office' }, function (g) {
    var t0 = top('C'); T.rm(g, 81.5, 85.6, CD, t0, C.mahog, '#2F4C7A', { panel: 0.5 });
    g.rect(81.6, CD, 3.9, 1.05, { fill: '#6B2F23', stroke: INK, lw: 'fine' }); g.rect(81.55, CD + 1.05, 4.0, 0.07, { fill: '#e8e4dc' });
    if (g.px > 8) { var c = g.ctx, x; c.beginPath(); for (x = 81.7; x < 85.5; x += 0.12) { c.moveTo(x, CD + 1.12); c.lineTo(x, CD + 1.7); } g.paint({ stroke: C.brass, lw: 'hair' }); g.rect(81.6, CD + 1.7, 3.9, 0.06, { fill: C.brass });
      K.shelf(g, 82.0, CD + 1.85, 2.4, 0.7, { goods: 'files', rows: 2 }); g.rect(84.6, CD + 1.0, 0.9, 1.6, { fill: '#3a3f4a', stroke: INK, lw: 'fine' }); g.circle(85.05, CD + 1.8, 0.12, { fill: C.brass, stroke: INK, lw: 'hair' });
      g.rect(81.65, CD + 1.9, 0.15, t0 - CD - 1.9, { fill: C.brass, stroke: INK, lw: 'hair' }); g.rect(82.5, CD + 2.1, 0.7, 0.45, { fill: '#f4f1e4', stroke: INK, lw: 'hair' }); g.text('546', 82.85, CD + 2.3, { size: 0.16, fill: INK, align: 'center', minPx: 6 }); }
  });
  P('C', 83.0, CO.officer(930, { build: 1.0, bulk: 1.3, hat: 'none', moustache: true }), 'write', { name: 'Hugh McElroy', role: 'Purser', note: 'Behind the grille: he holds the passengers\' valuables in two big safes.', facing: -1 });
  P('C', 84.3, CO.clerk(931), 'read', { role: 'Assistant purser', note: 'Sorting Marconigrams that came down the pneumatic tube.', facing: -1 });
  P('C', 80.5, CO.gent(932, { hat: 'none' }), 'talk', { role: 'First-class passenger', note: 'Handing in a Marconigram to be sent: 12s 6d for ten words.', facing: 1 });
  P('C', 81.1, CO.lady(933), 'stand', { role: 'First-class passenger', note: 'Asking for her jewel case from the safe.', facing: 1 });
  T.item(S, { x0: 149, x1: 160, y0: CD, y1: top('A') + 3, name: 'aft staircase' }, function (g) {
    ['C', 'B', 'A'].forEach(function (d, i) { var y0 = DK[d], y1 = (i < 2 ? DK[['B', 'A'][i]] : BO) - 0.2;
      T.rm(g, 149.05, 157, y0, y1, '#d9b98a', '#8d2f37', { panel: 0.55, dado: '#b8874f', dadoH: 1.1 }); panels(g, 149.1, 157, y0 + 1.15, y1 - 0.4, 0.75, 'rgba(90,60,30,0.3)');
      if (i < 2) { var yn = DK[['B', 'A'][i]], ym = (y0 + yn) / 2; g.alpha(0.55); K.stairs(g, T.AS.x1, ym, T.AS.x0, yn, { color: 'oak', rail: { h: 0.9, style: 'baluster', color: '#3a2a1a' } }); g.alpha(1);
        g.rect(T.AS.x1, ym - 0.22, 1.6, 0.22, { fill: C.oak, stroke: INK, lw: 'fine' }); K.stairs(g, T.AS.x0, y0, T.AS.x1, ym, { color: 'oak', thick: 0.2, rail: { h: 0.92, style: 'baluster', color: '#2a2a2a' } }); } });
    g.rect(149.05, BO, 8, 20.4 - BO, { fill: '#e6cf9e' }); g.path(function (c) { c.moveTo(150.6, 20.4); c.quadraticCurveTo(153.6, 21.3, 156.6, 20.4); c.closePath(); }, { fill: '#cfe3ea', stroke: INK, lw: 'obj' });
    if (g.px > 8) { K.clock(g, 156.2, A + 1.9, 0.25); } lamps(g, 150, 157, top('A') - 0.1, 2.3);
    // barber shop x 157-160 on C deck: two chairs, souvenirs from the ceiling
    T.rm(g, 157, 160, CD, top('C'), '#f1eee4', '#2f4c7a'); [157.8, 159.2].forEach(function (x) { g.rect(x - 0.3, CD, 0.6, 0.5, { fill: '#8a2f37', stroke: INK, lw: 'fine' }); g.rect(x - 0.08, CD, 0.16, 0.5, { fill: C.bright }); });
    if (g.px > 9) { for (var k = 0; k < 7; k++) { var xx = 157.3 + k * 0.4; g.line(xx, top('C') - 0.2, xx, top('C') - 0.5, { stroke: INK, lw: 'hair' }); g.poly([xx - 0.1, top('C') - 0.5, xx + 0.1, top('C') - 0.5, xx, top('C') - 0.8], { fill: ['#c2332b', '#2f4c7a', '#e8c36a'][k % 3], stroke: INK, lw: 'hair' }); } g.rect(158.2, CD + 1.0, 0.8, 0.9, { fill: '#cfe0e6', stroke: C.brass, lw: 'fine' }); }
  });
  P('C', 157.85, CO.gent(935, { hat: 'none' }), 'sit', { role: 'First-class passenger', note: 'Having a shave before dinner.', facing: -1 }); P('C', 158.6, CO.stew(936, { top: '#fff' }), 'inspect', { name: 'August Weikman', role: 'Barber', note: 'Lathering a customer. He also sells pennants, dolls and postcards.', facing: -1 });
  P('C', 159.5, CO.kid(937), 'point', { role: 'Child', note: 'Wants a souvenir pennant.', facing: -1 });
  ['C', 'B', 'A'].forEach(function (d, i) { W(d, [149.6, T.AS.x0 - 0.2], i === 1 ? CO.lady(940 + i) : CO.gent(940 + i, { hat: 'none' }), { speed: 0.7, role: 'First-class passenger', note: 'Crossing the aft staircase hall.' }); });
  T.item(S, { x0: 206, x1: 217, y0: CD, y1: top('C'), name: '2nd library' }, function (g) {
    var t0 = top('C'); T.rm(g, 206, 217, CD, t0, '#e9dcb8', '#4F7A5A', { panel: 0.8, dado: C.mahog, dadoH: 0.9 });
    K.shelf(g, 206.2, CD, 1.8, 2.2, { goods: 'books', rows: 5 }); bayWins(g, 209, 216.5, CD + 1.0, 1.3, 2.0); if (g.px > 8) for (var x = 209.9; x < 216.5; x += 2.0) g.rect(x, CD + 0.85, 0.15, 1.6, { fill: '#3f6a4a' });
    [209.0, 211.6, 214.2].forEach(function (x) { K.table(g, x, CD, 1.3, { items: 'papers', color: 'mahogany', h: 0.74 }); });
    lamps(g, 207, 217, t0 - 0.1, 2.2);
  });
  [[208.7, 'sit+write', 1], [210.5, 'sit+read', -1], [211.3, 'sit+read', 1], [213.1, 'sit+write', -1], [213.9, 'sit', 1], [215.7, 'sit+read', -1], [207.8, 'read', 1]].forEach(function (d, i) {
    P('C', d[0], i % 2 ? Cs.edw2nd(950 + i) : CO.lady(950 + i, { garmentColor: '#4a5a6a', hat: 'none' }), d[1], { facing: d[2], role: 'Second-class passenger', note: ['Writing letters to post at Queenstown... no: they left Queenstown on Thursday. To post in New York.', 'Reading in the library.', 'Writing a postcard of the ship.'][i % 3] }); });
  W('C', [206.4, 216.6], CO.stew(958), { speed: 0.6, role: 'Library steward', note: 'Handing out writing paper headed with the White Star flag.', stops: [{ i: 1, dur: 4, pose: 'talk' }] });

  /* ================= Z24 B deck: promenade suite, restaurant, Café Parisien, 2nd-class smoking room ================= */
  T.item(S, { x0: 97, x1: 108, y0: B, y1: top('B'), name: 'promenade suite' }, function (g) {
    var t0 = top('B'); T.rm(g, 97.05, 101, B, t0, '#f4f1e8', '#2F4C7A', { panel: 0.7, dado: '#e9e4d6' }); T.rm(g, 101, 104.5, B, t0, '#efe6cf', '#7a2f3a', { panel: 0.7 }); T.rm(g, 104.5, 108, B, t0, '#e7e2d6', '#4F7A5A', { panel: 0.7 });
    [101, 104.5].forEach(function (x) { g.rect(x - 0.04, B, 0.08, t0 - B, { fill: '#d8d2c2', stroke: INK, lw: 'hair' }); });
    K.bed(g, 97.3, B, 2.0, { blanket: '#e7dcc0', head: true, color: 'brass' }); g.rect(99.6, B, 0.9, 1.0, { fill: '#f4f1ea', stroke: INK, lw: 'fine' });
    g.rect(101.2, B, 1.0, 1.15, { fill: '#e8e4dc', stroke: INK, lw: 'fine' }); g.rect(101.3, B + 0.1, 0.8, 0.5, { fill: '#2a1a1a' }); K.table(g, 102.6, B, 0.9, { cloth: true, items: 'food' }); K.chair(g, 103.9, B, { type: 'arm', facing: -1, color: '#c9a66a' });
    g.rect(104.7, B, 1.6, 0.55, { fill: '#e9ecee', stroke: INK, lw: 'fine' }); K.bed(g, 106.0, B, 1.9, { blanket: '#c9d6e2', head: true, color: 'mahogany' });
    if (g.px > 8) { g.rect(97.2, B + 1.6, 3.6, 0.9, { fill: '#e8e0cc', stroke: INK, lw: 'hair' }); g.line(98.4, B + 1.6, 98.4, B + 2.5, { stroke: '#6b4a2a', lw: 'fine' }); g.line(99.6, B + 1.6, 99.6, B + 2.5, { stroke: '#6b4a2a', lw: 'fine' }); g.text('private promenade beyond', 99, B + 2.05, { size: 0.13, fill: '#6b4a2a', align: 'center', minPx: 8 }); }
  });
  P('B', 102.2, CO.gent(960, { hat: 'none', moustache: true }), 'sit+read', { name: 'J. Bruce Ismay', role: 'Managing director, White Star Line', note: 'In the parlour suite with a sheaf of papers.', facing: 1 });
  P('B', 103.9, CO.stew(961), 'stand', { role: 'Valet', note: 'Brushing a tail coat for this evening.', prop: 'tool' });
  P('B', 98.2, Cs.stewardess(962), 'press', { role: 'Maid', note: 'Lacing a gown for dinner.' }); P('B', 98.8, CO.lady(963, { garmentColor: '#e2d6c0' }), 'stand', { role: 'First-class passenger', note: 'Being laced into her dinner gown.', facing: -1 });
  T.item(S, { x0: 156, x1: 188, y0: B, y1: top('B'), name: 'a la carte restaurant' }, function (g) {
    var t0 = top('B'); T.rm(g, 156.05, 160, B, t0, '#e9dcc0', '#b04a5a', { panel: 0.6 });
    if (g.px > 6) { K.chair(g, 157.0, B, { facing: 1, color: 'mahogany' }); K.chair(g, 157.9, B, { facing: 1, color: 'mahogany' }); K.chair(g, 158.9, B, { type: 'stool', color: 'mahogany' });       /* the trio's seats */
      g.rect(159.15, B, 0.8, 1.25, { fill: '#3a2420', stroke: INK, lw: 'fine' }); g.rect(159.12, B + 0.72, 0.86, 0.06, { fill: '#f4f1ea', stroke: INK, lw: 'hair' }); g.rect(159.3, B + 0.9, 0.5, 0.3, { fill: '#f4f1ea', stroke: INK, lw: 'hair' });   /* upright piano */
      g.ellipse(158.35, B + 0.55, 0.17, 0.34, { fill: '#9a5a2a', stroke: INK, lw: 'hair' }); g.line(158.35, B + 0.2, 158.35, B + 1.25, { stroke: '#2a1a14', lw: 'fine' });  /* cello */
      g.rect(157.35, B + 0.95, 0.3, 0.05, '#2a2420'); g.line(157.5, B + 1.0, 157.4, B + 1.25, { stroke: INK, lw: 'hair' }); }   /* music stand */
    T.rm(g, 160, 178, B, t0, '#c9a06a', '#c27a7a', { panel: 0.7, dado: '#a87a4a', dadoH: 0.9, ceil: 0.2 });
    panels(g, 160, 178, B + 0.95, t0 - 0.3, 0.9, '#e8c36a');
    // glazed doors in the far wall onto the Café Parisien: trellis and ivy, sea beyond
    [163.0, 170.0].forEach(function (x) { g.rect(x, B, 3.2, 2.2, { fill: '#f2ead2', stroke: INK, lw: 'fine' }); g.rect(x + 0.1, B + 1.2, 3.0, 0.9, { fill: '#a9d0dc' });
      if (g.px > 9) { var c = g.ctx, k; c.beginPath(); for (k = 0; k <= 8; k++) { c.moveTo(x + 0.1 + k * 0.37, B); c.lineTo(x + 0.1 + k * 0.37, B + 2.15); } c.moveTo(x, B + 1.1); c.lineTo(x + 3.2, B + 1.1); g.paint({ stroke: '#3f6a4a', lw: 'fine' }); for (k = 0; k < 10; k++) g.circle(x + 0.2 + XS.hash(k, x) * 2.8, B + 0.3 + XS.hash(x, k) * 1.8, 0.09, { fill: '#4f7a3a' }); }
      g.rect(x - 0.05, B + 2.2, 3.3, 0.08, { fill: C.gold }); });
    for (var tx = 160.5; tx < 177.5; tx += 2.45) { if (g.px > 5) { K.chair(g, tx - 0.15, B, { facing: 1, color: 'mahogany' }); K.chair(g, tx + 1.15, B, { facing: -1, color: 'mahogany' }); }   /* a chair for every diner */
      K.table(g, tx, B, 1.0, { cloth: true, items: 'plates', h: 0.74 }); if (g.px > 9) { g.rect(tx + 0.47, B + 0.79, 0.04, 0.2, { fill: C.brass }); g.poly([tx + 0.35, B + 0.99, tx + 0.63, B + 0.99, tx + 0.57, B + 1.15, tx + 0.41, B + 1.15], { fill: '#f0a0a0', stroke: INK, lw: 'hair' }); } }
    g.rect(176.2, B, 1.6, 0.95, { fill: '#e8e4dc', stroke: INK, lw: 'fine' }); if (g.px > 9) for (var f = 0; f < 6; f++) g.circle(176.5 + f * 0.2, B + 1.02, 0.08, { fill: ['#e8a030', '#c2332b', '#8ab040'][f % 3] });
    // restaurant galley (x 184-188) and the box round the funnel-4 trunk
    T.rm(g, 184, 188, B, t0, '#f4f4ee', '#b04a3a'); K.stove(g, 184.3, B, 1.8, 0.95, { fire: true }); K.shelf(g, 186.3, B, 1.5, 2.2, { goods: 'jars', rows: 4 });
    if (g.px > 10) for (var p = 184.4; p < 186; p += 0.35) g.circle(p, B + 2.0, 0.1, { fill: C.copper, stroke: INK, lw: 'hair' });
    lamps(g, 160, 178, t0 - 0.05, 3.0, true);
    if (g.px > 6) g.text('RESTAURANT', 169, t0 - 0.5, { size: 0.2, fill: '#7a4a2a', align: 'center', minPx: 7, spacing: 0.12 });
  });
  S.front({ z: 15, name: 'restaurant floor over casing', bbox: [159.8, 11.6, 171.2, 12] }, function (g) { var s = T.s(165); g.rect(160, B + s - 0.2, 11, 0.2, { fill: C.steel }); });
  // trio, Gatti, waiters, early diners
  [[157.0, 'sit', 'violin'], [157.9, 'sit', 'cello'], [158.9, 'sit+type', 'piano']].forEach(function (d, i) { P('B', d[0], Cs.bandsman(970 + i), d[1], { facing: 1, role: 'Musician (' + d[2] + ')', note: 'The restaurant trio plays at the door.' }); });
  P('B', 160.6, Cs.edwGent(973, { top: '#15171c', bottom: '#15171c', hat: 'none', moustache: true }), 'bow', { name: 'Luigi Gatti', role: 'Restaurant manager', note: 'The restaurant is a concession: he hires his own French and Italian staff.', facing: 1 });
  (function () { var n = 0; for (var tx = 160.5; tx < 177.5; tx += 2.45) { [[tx - 0.15, 1], [tx + 1.15, -1]].forEach(function (sd, k) { var s = 975 + n * 2 + k; if (n % 3 === 2 && k) return;
      P('B', sd[0], k ? CO.lady(s) : CO.evGent(s), function (t) { return (t + s) % 7 < 3 ? 'sit+eat' : (t + s) % 7 < 5 ? 'sit+drink' : 'sit'; }, { facing: sd[1], role: 'First-class passenger', note: 'An early dinner a la carte.' }); }); n++; } })();
  [163.4, 168.2, 173.0].forEach(function (x, i) { W('B', [x - 1.2, x + 1.3], Cs.waiter(990 + i, { garment: 'apron', garmentColor: '#fff' }), { speed: 0.7, carry: i === 1 ? 'drinks' : 'tray', role: 'Waiter', note: 'Long white apron, black jacket: a Gatti waiter.' }); });
  [[184.8, 'stir'], [186.0, 'stir'], [187.2, 'inspect']].forEach(function (d, i) { P('B', d[0], CO.cook(995 + i), d[1], { role: 'Restaurant cook', facing: i ? -1 : 1 }); });
  T.item(S, { x0: 206, x1: 217, y0: B, y1: top('B'), name: '2nd smoking room' }, function (g) {
    var t0 = top('B'); T.rm(g, 206, 217, B, t0, C.oak, '#7a3a2a', { panel: 0.8, dado: '#8a5a32', dadoH: 1.0 });
    if (g.px > 8) { var c = g.ctx, x; c.beginPath(); for (x = 206; x < 217; x += 0.5) c.rect(x, B, 0.25, 0.05); g.paint({ fill: '#2f4c7a' }); }
    [207.6, 210.4, 213.2].forEach(function (x) { K.table(g, x, B, 1.0, { h: 0.72, color: 'oak', items: 'bottles' }); K.chair(g, x - 0.45, B, { type: 'arm', facing: 1, color: '#3f5a3a' }); K.chair(g, x + 1.45, B, { type: 'arm', facing: -1, color: '#3f5a3a' }); });
    bayWins(g, 207, 216.5, B + 1.2, 1.1, 2.4, '#d9c9a0'); lamps(g, 207, 217, t0 - 0.05, 2.2);
  });
  [207.15, 209.05, 209.95, 211.85, 212.75, 214.65].forEach(function (x, i) { P('B', x, Cs.edw2nd(1000 + i, { hat: i % 3 ? 'none' : 'bowler' }), i % 2 ? 'sit+drink' : 'sit+read', { facing: i % 2 ? -1 : 1, role: 'Second-class passenger', note: 'Pipe smoke and the evening papers printed aboard.' }); });
  P('B', 216.2, CO.stew(1006), 'stand', { carry: 'drinks', role: 'Smoke-room steward' });

  /* ================= Z23 A deck: lounge, smoking room, Verandah café ================= */
  T.item(S, { x0: 116.9, x1: 135, y0: A, y1: 18.4, name: 'lounge' }, function (g) {
    var t0 = 18.35; T.rm(g, 117, 135, A, t0, '#dfe6cf', '#4F7A5A', { panel: 1.1, dado: '#c9cfb2', dadoH: 1.0, ceil: 0.3 });
    panels(g, 117, 135, A + 1.05, t0 - 0.5, 1.1, '#b8a060');
    if (g.px > 8) { var c = g.ctx, x; c.beginPath(); for (x = 117.3; x < 135; x += 1.1) { c.moveTo(x, t0 - 0.3); c.quadraticCurveTo(x + 0.55, t0 - 0.05, x + 1.1, t0 - 0.3); } g.paint({ stroke: C.gold, lw: 'fine' }); }
    // marble fireplace on the forward wall, bookcase (lending library) on the aft wall, bay windows
    g.rect(117.05, A, 1.4, 1.3, { fill: '#e8e4dc', stroke: INK, lw: 'fine' }); g.rect(117.35, A, 0.8, 0.75, { fill: '#2a1a1a' }); g.rect(117.0, A + 1.3, 1.5, 0.08, { fill: '#d9d2c2', stroke: INK, lw: 'hair' });
    if (g.px > 10) { K.person(g, 117.75, A + 1.38, { costume: { skin: '#d8d4c8', top: '#d8d4c8', garment: 'robe', garmentColor: '#d8d4c8', hair: '#d8d4c8', shoes: 'none' }, pose: 'stand', scale: 0.25 }); g.rect(117.25, A + 1.6, 1.0, 1.1, { fill: '#cfe0e6', stroke: C.gold, lw: 'fine' }); }
    g.rect(133.0, A, 1.95, 2.4, { fill: '#6B2F23', stroke: INK, lw: 'fine' }); if (g.px > 7) K.shelf(g, 133.1, A + 0.1, 1.75, 2.2, { goods: 'books', rows: 5 }); if (g.px > 10) g.rect(133.1, A + 0.1, 1.75, 2.2, { fill: '#cfe3ea', alpha: 0.25 });
    bayWins(g, 119.5, 132.5, A + 1.15, 1.7, 2.6, '#cfe3ea');
    [[120.0, 'tea'], [123.2, 'cards'], [126.4, 'tea'], [129.6, 'cards']].forEach(function (tb) { K.table(g, tb[0], A, 0.75, { h: 0.7, color: 'oak', cloth: tb[1] === 'tea', items: tb[1] === 'tea' ? 'food' : 'papers' }); K.chair(g, tb[0] - 0.45, A, { type: 'arm', facing: 1, color: '#7f9a6a' }); K.chair(g, tb[0] + 1.2, A, { type: 'arm', facing: -1, color: '#7f9a6a' }); });
    g.line(126, t0, 126, t0 - 0.5, { stroke: C.brass, lw: 'fine' }); g.ellipse(126, t0 - 0.65, 0.7, 0.2, { fill: C.gold, stroke: INK, lw: 'fine' }); if (g.px > 6) g.circle(126, t0 - 0.7, 1.4, { fill: C.lamp, alpha: 0.18 });
    if (g.px > 6) g.text('LOUNGE', 126, A + 2.7, { size: 0.24, fill: '#8a7a3a', align: 'center', minPx: 7, spacing: 0.2 });
  });
  S.front({ z: 15, name: 'lounge raised roof walls', bbox: [116.8, 17, 135.2, 19] }, function (g) { var s = T.s(126); g.rect(116.93, 17.3 + s, 0.14, 1.3, { fill: C.steel }); g.rect(134.93, 17.3 + s, 0.14, 1.3, { fill: C.steel }); });
  [[119.55, 'sit+drink', 1, 'l'], [121.2, 'sit+eat', -1, 'g'], [122.75, 'sit', 1, 'g'], [124.4, 'sit', -1, 'g'], [125.95, 'sit+drink', 1, 'l'], [127.6, 'sit+write', -1, 'l'], [129.15, 'sit', 1, 'g'], [130.8, 'sit+read', -1, 'g'], [118.6, 'stand', 1, 'g'], [131.8, 'read', 1, 'l']].forEach(function (d, i) {
    var notes = { 'sit+drink': 'Taking tea in the lounge.', 'sit+eat': 'Bridge: the rubber is going badly.', sit: 'Playing bridge.', 'sit+write': 'Writing a letter on lounge notepaper.', 'sit+read': 'Nodding off behind the Atlantic Daily Bulletin after a large tea.', stand: 'Warming his back at the marble fireplace.', read: 'Choosing a novel from the lending library.' };
    P('A', d[0], d[3] === 'l' ? CO.lady(1010 + i) : CO.gent(1010 + i, { hat: 'none' }), d[1], { facing: d[2], role: 'First-class passenger', note: notes[d[1]], dy: d[1] === 'sleep' ? 0.45 : 0 }); });
  W('A', [118.8, 132.4], CO.stew(1025), { speed: 0.7, carry: 'tray', role: 'Lounge steward', note: 'Clearing tea things on a silver salver.', stops: [{ i: 1, dur: 4, pose: 'reach' }] });
  P('A', 132.9, CO.stew(1026, { glasses: true }), 'write', { role: 'Library steward', note: 'Stamping a book out of the lending library.', facing: 1 });
  T.item(S, { x0: 171, x1: 199, y0: A, y1: 18.3, name: 'smoking room + verandah' }, function (g) {
    var t0 = 18.15; T.rm(g, 171.5, 190.5, A, t0, '#6B2F23', '#7a2f2a', { panel: 0.8, dado: '#4a1f18', dadoH: 1.1, ceil: 0.3 });
    if (g.px > 8) { var c = g.ctx, x; c.beginPath(); for (x = 171.5; x < 190.5; x += 0.5) c.rect(x, A, 0.25, 0.05); g.paint({ fill: '#2f4c7a' }); }
    // painted-glass windows lit from behind; mother-of-pearl inlay dots
    for (var w = 172.4; w < 189.5; w += 2.3) { if (w > 177 && w < 184.5) continue; g.rect(w, A + 1.3, 1.1, 1.6, { fill: '#f0dca0', stroke: '#4a1f18', lw: 'obj' });
      if (g.px > 9) { var pc = ['#e8c36a', '#c9d8a0', '#a8c8d8', '#e8a070', '#f4ecc8', '#b8a8d0'], ix, iy; for (ix = 0; ix < 3; ix++) for (iy = 0; iy < 4; iy++) g.rect(w + 0.08 + ix * 0.32, A + 1.38 + iy * 0.37, 0.3, 0.35, { fill: pc[(ix * 3 + iy + Math.round(w)) % 6], stroke: '#3a2a20', lw: 'hair' });     /* painted-glass panes in lead cames */
        g.circle(w + 0.55, A + 2.1, 0.2, { fill: '#7a2f4a', stroke: '#3a2a20', lw: 'hair' }); g.circle(w + 0.55, A + 2.1, 0.09, { fill: '#e8c36a' }); } }
    // mahogany box round the funnel-4 trunk
    g.rect(178, A, 6, t0 - A, { fill: '#4a1f18', stroke: INK, lw: 'fine' }); panels(g, 178, 184, A + 0.3, t0 - 0.3, 1.0, '#8a5a32');
    // coal fireplace on the aft wall with "Plymouth Harbour" above
    g.rect(188.9, A, 1.55, 1.3, { fill: '#e8e4dc', stroke: INK, lw: 'fine' }); g.rect(189.25, A, 0.85, 0.75, { fill: '#2a1a1a' }); g.rect(188.6, A + 1.6, 1.9, 1.15, { fill: '#c8a24a', stroke: INK, lw: 'fine' }); g.rect(188.7, A + 1.7, 1.7, 0.95, { fill: '#7fa8c0' });
    if (g.px > 10) { g.rect(188.7, A + 1.7, 1.7, 0.3, { fill: '#3f5f6a' }); g.poly([189.3, A + 2.0, 189.6, A + 2.5, 189.65, A + 2.0], { fill: '#f4f1e4' }); }
    [[172.6, 0], [175.4, 1], [185.3, 0], [187.6, 1]].forEach(function (tb) { K.table(g, tb[0], A, 0.9, { h: 0.7, color: 'mahogany', items: tb[1] ? 'bottles' : 'papers' }); K.chair(g, tb[0] - 0.4, A, { type: 'arm', facing: 1, color: '#3f6a4a' }); K.chair(g, tb[0] + 1.3, A, { type: 'arm', facing: -1, color: '#3f6a4a' }); });
    lamps(g, 172, 190.5, t0 - 0.05, 2.6, true);
    // Verandah café: green trellis, ivy, arched windows looking aft, wicker chairs, palms
    T.rm(g, 191.5, 198.5, A, 17.3, '#f4f1e8', '#2a4a3a', { ceil: 0.15 }); g.rect(190.5, A, 1.0, 17.3 - A, { fill: '#c9b48a' });
    if (g.px > 8) { var c2 = g.ctx, k; c2.beginPath(); for (k = 191.7; k < 198.4; k += 0.35) { c2.moveTo(k, A); c2.lineTo(k, 17.2); } for (k = A + 0.35; k < 17.2; k += 0.35) { c2.moveTo(191.5, k); c2.lineTo(198.5, k); } g.paint({ stroke: '#5a8a5a', lw: 'hair' }); for (k = 0; k < 30; k++) g.circle(191.8 + XS.hash(k, 3) * 6.5, A + 0.2 + XS.hash(k, 9) * 2.4, 0.08, { fill: '#3f7a3a' }); }
    [193.0, 196.0].forEach(function (x) { K.window(g, x, A + 1.1, 1.0, 1.4, { type: 'arch', glass: '#cfe3ea' }); });
    K.table(g, 193.1, A, 0.7, { h: 0.7, color: '#d9c08a', cloth: true, items: 'food' }); K.table(g, 196.0, A, 0.7, { h: 0.7, color: '#d9c08a' });
    [192.1, 194.8, 197.8].forEach(function (x) { g.rect(x - 0.25, A, 0.5, 0.45, { fill: '#8a5a32', stroke: INK, lw: 'fine' }); K.tree(g, x, A + 0.45, 1.6, { type: 'palm', seed: x | 0 }); });
  });
  S.emitter({ kind: 'wisp', x: 189.65, y: Y('A', 189.6) + 0.7, rate: 1, life: 2.5, size: 0.03, vel: [0, 0.25], wind: 0.1, strands: 1, color: '#9a9080', minPx: 12, bbox: [188.6, 15, 190.6, 18.4] });
  [[172.15, 'sit+drink', 1], [173.9, 'sit', -1], [174.95, 'sit+read', 1], [176.7, 'sit+drink', -1], [184.85, 'sit', 1], [186.6, 'sit+drink', -1], [187.15, 'sit', 1], [188.9, 'sit+read', -1], [189.7, 'stand', -1], [180.5, 'talk', 1], [181.4, 'listen', -1], [177.45, 'stand', 1], [184.55, 'talk', -1], [190.1, 'drink', -1]].forEach(function (d, i) {
    var nm = i === 0 ? { name: 'Major Archibald Butt', role: 'Military aide to President Taft' } : i === 1 ? { name: 'Francis Millet', role: 'Painter' } : i === 9 ? { name: 'John Jacob Astor', role: 'First-class passenger' } : { role: 'First-class passenger' };
    P('A', d[0], CO.evGent(1030 + i, i % 3 ? {} : { top: '#2a2a30', bottom: '#2a2a30' }), d[1], Object.assign({ facing: d[2], note: i === 8 ? 'Warming his hands at the only real coal fire on the ship\'s public decks.' : ['Cigars, cards and whisky-and-soda: men only in here.', 'Bridge at a penny a point.', 'Discussing the day\'s run in the pool on the ship\'s speed.'][i % 3] }, nm)); });
  W('A', [172, 177.4], CO.stew(1045), { speed: 0.6, prop: 'bottle', role: 'Smoke-room steward', note: 'With a soda siphon.' });
  [[192.6, 'sit+drink', 1], [193.9, 'sit', -1], [195.5, 'sit', 1], [196.8, 'stand', -1]].forEach(function (d, i) { P('A', d[0], i % 2 ? CO.kid(1050 + i) : Cs.stewardess(1050 + i, { top: '#f4f1ea' }), d[1], { facing: d[2], role: i % 2 ? 'Child' : 'Nanny', note: i % 2 ? 'Tea in the Palm Court.' : 'A nanny with her charges in the Verandah cafe.' }); });
  W('A', [191.9, 198.2], CO.stew(1055), { speed: 0.6, carry: 'tray', role: 'Verandah steward' });
  // open after end of A deck
  [[200.5, 'lean', 1], [203, 'talk', 1], [203.8, 'listen', -1], [207, 'lookout', 1], [211, 'lean', 1], [214.5, 'sit', 1], [216.8, 'point', 1]].forEach(function (d, i) { P('A', d[0], i % 2 ? CO.lady(1060 + i, { hat: 'bonnet' }) : Cs.edw2nd(1060 + i, { hat: 'bowler' }), d[1], { facing: d[2], role: 'Second-class passenger', note: 'At the rail at the after end of A deck, watching the wake.' }); });

  /* stateroom life (Z26 vignettes) */
  [['C', 62.3, 'stand', 'gent', 'Tying a white tie at the mirror.'], ['C', 70.5, 'stir', 'maid', 'A maid laying out a gown.'], ['C', 100.2, 'sit+write', 'lady', 'Writing a letter on ship\'s notepaper.'], ['C', 118.8, 'stand', 'valet', 'A valet brushing a tail coat.'],
   ['C', 126.0, 'sit', 'lady', 'Putting on her earrings.'], ['C', 134.8, 'stand', 'stew', 'Delivering a can of hot water for shaving.'], ['C', 140.6, 'sleep', 'kid', 'A child being put to bed early.'], ['B', 58.6, 'stand', 'gent', 'Winding his watch.'],
   ['B', 66.0, 'sit+read', 'lady', 'Reading a novel.'], ['B', 121.0, 'crouch+inspect', 'maid', 'Unpacking an evening bag.'], ['B', 129.4, 'stand', 'gent', 'Dressing for dinner.'], ['B', 138.5, 'talk', 'lady', 'Ringing for the stewardess.'],
   ['A', 60.4, 'sit+read', 'gent', 'Reading the ship\'s newspaper.'], ['A', 68.6, 'stand', 'lady', 'Trying a hat.'], ['A', 103.0, 'stir', 'maid', 'Turning down the bed.'], ['A', 139.0, 'sit+write', 'gent', 'Writing up his diary.'],
   ['C', 175.0, 'stand', '2nd', 'Second-class: changing for dinner.'], ['C', 190.0, 'sit', '2nd', 'Second-class: resting before dinner.'], ['C', 197.0, 'kneel', '2ndL', 'Unpacking a trunk.'], ['B', 192.5, 'sit+read', '2nd', 'Reading.'], ['B', 198.5, 'stand', '2ndL', 'Fixing her hair.']].forEach(function (d, i) {
    var s = 1100 + i, cs = d[3] === 'gent' ? CO.gent(s, { hat: 'none' }) : d[3] === 'lady' ? CO.lady(s) : d[3] === 'maid' ? Cs.stewardess(s) : d[3] === 'valet' || d[3] === 'stew' ? CO.stew(s) : d[3] === 'kid' ? CO.kid(s) : d[3] === '2nd' ? Cs.edw2nd(s) : CO.lady(s, { garmentColor: '#4a5a6a', hat: 'none' });
    P(d[0], d[1], cs, d[2], { role: d[3] === 'maid' ? 'Lady\'s maid' : d[3] === 'valet' ? 'Valet' : d[3] === 'stew' ? 'Bedroom steward' : d[3] === 'kid' ? 'Child' : d[3].charAt(0) === '2' ? 'Second-class passenger' : 'First-class passenger', note: d[4], dy: d[2] === 'sleep' ? 0.5 : 0 });
  });
  // corridor walkers on C and B
  W('C', [53, 72.5], CO.stew(1130), { speed: 1.0, carry: 'tray', role: 'Bedroom steward', note: 'Room service: tea and toast to C-62.' });
  /* a B-deck stewardess's round: linen from the pantry, along the alleyway (beyond the cut, so hidden), into a stateroom, and back */
  (function () { var yB = function (x) { return Y('B', x); };
    S.story({ name: 'B-deck stewardess', loop: 64, actors: { s: { name: 'Mrs Ellen Hartley', role: 'Stewardess, B deck', costume: Cs.stewardess(1131) } }, script: function (a) {
      a.s.at(115.2, yB(115.2), 1).note('Taking clean towels and pillow-slips from the linen locker').pose('stir', 5).carry('laundry')
        .walkTo([[116.4, yB(116.4)]], { speed: 0.9, note: 'Out into the alleyway' }).hide(10).teleport(130.0, yB(130.0))
        .walkTo([[130.9, yB(130.9)]], { speed: 0.8 }).pose('press', 2, { note: 'A knock at B-60: "Your towels, madam. Dinner is at seven."' }).carry(null)
        .pose('stir', 9, { note: 'Turning down the bed and laying out the evening towels' }).pose('talk', 4, { note: 'Asked whether the boat deck is cold: "Bitter, madam. Take your furs."' })
        .walkTo([[130.0, yB(130.0)]], { speed: 0.9, note: 'Back along the alleyway' }).hide(10).teleport(116.4, yB(116.4)).walkTo([[115.2, yB(115.2)]], { speed: 0.9 }).until(64, 'stand', { note: 'Waiting for the next bell from a stateroom' });
    } }); })();
  W('C', [114.5, 142.5], CO.bellboy(1132), { speed: 1.6, role: 'Bell boy', note: 'Running a message from the purser.' });
});
