/* SHUTTLE part — Mobile Launcher Platform (cut), pedestals, Fixed Service Structure with its three arms (swung into the
   picture plane), Rotating Service Structure (parked beyond the cut; rolls in action "rss"), lifts and nav floors. */
XS.part('shuttle', function (S) {
  var K = XS.kit, M = XS.mat, X = XS.sc_shuttle, C = X.C, INK = XS.INK, lerp = XS.lerp, clamp = XS.clamp, sin = Math.sin, cos = Math.cos, PI = Math.PI;
  var ML = X.MLP, FS = X.FSS, FL = FS.floors, DECK = ML.y1;
  /* light lattice between two chords, one path */
  X.lat = function (g, x0, y0, x1, y1, dx, dy, bays, st) {
    g.path(function (c) { var i; c.moveTo(x0, y0); c.lineTo(x1, y1); c.moveTo(x0 + dx, y0 + dy); c.lineTo(x1 + dx, y1 + dy);
      for (i = 0; i <= bays; i++) { var u = i / bays, ax = lerp(x0, x1, u), ay = lerp(y0, y1, u); c.moveTo(ax, ay); c.lineTo(ax + dx, ay + dy); if (i < bays) { var v = (i + 1) / bays, bx = lerp(x0, x1, v), by = lerp(y0, y1, v); if (i % 2) { c.moveTo(ax, ay); c.lineTo(bx + dx, by + dy); } else { c.moveTo(ax + dx, ay + dy); c.lineTo(bx, by); } } } }, st);
  };

  /* =========================== PEDESTALS and what is under the platform (beyond) =========================== */
  S.back({ z: -40, name: 'pedestals', bbox: [-24, 0, 18, 6.8] }, function (g) {
    g.rect(ML.x0, 0, ML.x1 - ML.x0, 0.5, { fill: '#000', alpha: 0.1 });
    [-23, -1, 17].forEach(function (x) { g.rect(x - 0.6, 0, 1.2, 5.9, { fill: C.mlp, stroke: INK, lw: 'obj' }); g.shade(x + 0.15, 0, 0.45, 5.9, 0.2); g.light(x - 0.45, 0, 0.18, 5.9, 0.3); g.poly([x - 0.6, 5.9, x + 0.6, 5.9, x + 0.35, 6.71, x - 0.35, 6.71], { fill: C.mlpS, stroke: INK, lw: 'obj' }); g.rect(x - 0.9, 0, 1.8, 0.3, { fill: C.padS, stroke: INK, lw: 'fine' }); });
    [-13, 10].forEach(function (x) { g.rect(x - 0.25, 0, 0.5, 6.71, { fill: '#9aa3ad', stroke: INK, lw: 'fine' }); g.rect(x - 0.32, 3.2, 0.64, 0.4, { fill: C.red, stroke: INK, lw: 'hair' }); });
    if (g.px > 30) { g.path(function (c) { c.arc(-22.3, 6.55, 0.14, PI, 0); c.closePath(); }, { fill: '#6b5d4a', stroke: INK, lw: 'hair' }); g.path(function (c) { c.arc(16.5, 6.55, 0.14, PI, 0); c.closePath(); }, { fill: '#6b5d4a', stroke: INK, lw: 'hair' }); }   // swallows' nests
  });
  S.flock({ kind: 'bird', n: 6, area: [-24, 1, 18, 6], speed: 5, size: 0.3, color: '#2c3550', seed: 5, minPx: 9 });

  /* =========================== MLP: far walls of the exhaust holes, rooms (BACK) =========================== */
  S.back({ z: -32, name: 'MLP exhaust holes', bbox: [-14.1, 6.7, 9.5, 14.4] }, function (g) {
    [ML.holeA, ML.holeB].forEach(function (h, k) {
      g.rect(h[0], ML.y0, h[1] - h[0], 7.62, '#7d828b'); g.shade(h[0], ML.y0, (h[1] - h[0]) * 0.3, 7.62, 0.2);
      var r = XS.rand(k + 3), i; for (i = 0; i < 14; i++) { var x = r.range(h[0] + 0.2, h[1] - 0.2); g.rect(x, ML.y0, r.range(0.1, 0.5), r.range(2, 7.4), { fill: k ? '#5a4a40' : '#9a9088', alpha: 0.35 }); }     // heat streaks
      if (g.px > 10) for (i = 1; i < 6; i++) g.line(h[0], ML.y0 + i * 1.27, h[1], ML.y0 + i * 1.27, { stroke: '#5f646e', lw: 'hair' });
    });
    // water spray rings inside the engine hole
    [12.5, 9.0].forEach(function (y) { K.pipe(g, [[ML.holeA[0] + 0.1, y], [ML.holeA[1] - 0.1, y]], 0.3, { color: C.pWater }); if (g.px > 14) { var p = [], x; for (x = ML.holeA[0] + 0.5; x < ML.holeA[1]; x += 0.5) p.push(x, y - 0.18); g.dots(p, 0.05, { fill: '#23252b' }); } });
    K.pipe(g, [[ML.holeB[0] + 0.1, 12.0], [ML.holeB[1] - 0.1, 12.0]], 0.3, { color: C.pWater });
  });
  var BLOCKS = [[-26.4, -14.6], [-4.0, 2.7], [10.0, 20.6]];
  S.back({ z: -30, name: 'MLP rooms left', bbox: [-26.4, 6.7, -14, 14.4] }, function (g) {
    var x, i;
    K.room(g, -26.1, 10.5, 11.5, 3.75, { wall: '#b8c4b6', floor: 'darkSteel', ceil: 0.35 }); K.room(g, -26.1, 6.83, 11.5, 3.55, { wall: '#a9b3a2', floor: 'darkSteel', ceil: 0.4 });
    // 1A: fourteen hardened electronics cabinets on spring mounts; 2A: pneumatic panels
    for (i = 0; i < 9; i++) { x = -25.7 + i * 0.68; K.rack(g, x, 10.62, 0.6, 2.0, { seed: i + 2, rate: 0.6 }); if (g.px > 30) { g.line(x + 0.1, 10.5, x + 0.1, 10.62, { stroke: INK, lw: 'obj' }); g.line(x + 0.5, 10.5, x + 0.5, 10.62, { stroke: INK, lw: 'obj' }); } }
    K.panel(g, -19.3, 11.0, 2.6, 1.7, { seed: 4 }); for (i = 0; i < 4; i++) K.gauge(g, -18.9 + i * 0.6, 13.3, 0.14, 0.3 + 0.15 * i, {}); K.valve(g, -16.2, 11.6, 0.3, {}); K.valve(g, -15.6, 11.6, 0.3, {}); K.pipe(g, [[-16.6, 11.3], [-15.0, 11.3]], 0.1, { color: C.pHe });
    // signs of occupation: a desk, a pushed-back chair, coffee flask, strapped tool cart
    K.table(g, -21.6, 10.5, 1.4, { items: 'papers', color: 'steel' }); K.chair(g, -22.3, 10.5, { type: 'office', facing: 1 }); if (g.px > 40) g.rect(-20.5, 11.27, 0.08, 0.22, { fill: '#3a5f8a', stroke: INK, lw: 'hair' });
    K.lamp(g, -23, 14.1, { type: 'bulkhead' }); K.lamp(g, -17, 14.1, { type: 'bulkhead' });
    // B level: the two 1.2 m sound-suppression mains, branch to the rainbird, ECS ducts, cable trays, ladder well
    K.pipe(g, [[-26.1, 9.4], [-14.6, 9.4]], 1.0, { color: '#3f7f66', flanges: true, every: 3 }); K.pipe(g, [[-20, 9.9], [-20, 14.2]], 0.6, { color: '#3f7f66' });
    K.duct(g, [[-26.1, 7.6], [-14.7, 7.6]], 0.5, { color: 'zinc' }); g.rect(-26.1, 10.05, 11.4, 0.1, { fill: '#59606c', stroke: INK, lw: 'hair' });
    K.ladder(g, -15.2, 6.83, 10.5, { color: 'steel' }); K.toolbox(g, -24.8, 6.83); g.rect(-25.9, 6.83, 0.5, 1.0, { fill: C.red, stroke: INK, lw: 'fine' });
    if (g.px > 60) { g.dots([-22.0, 7.87, -21.86, 7.9, -21.7, 7.86, -21.55, 7.9, -21.4, 7.87], 0.025, { fill: '#5a4636' }); }                       // raccoon paw-prints on the duct
  });
  S.back({ z: -30, name: 'MLP rooms centre', bbox: [-4.6, 6.7, 3.3, 14.4] }, function (g) {
    K.room(g, -3.7, 10.5, 6.1, 3.75, { wall: '#b8c4b6', floor: 'darkSteel', ceil: 0.35 }); K.room(g, -3.7, 6.83, 6.1, 3.55, { wall: '#a9b3a2', floor: 'darkSteel', ceil: 0.4 });
    // cryogenic valve complex: LH2 (silver, red bands) and LOX (silver, blue bands) arriving from the right, on to the tail masts
    K.pipe(g, [[2.4, 11.1], [-3.7, 11.1]], 0.3, { color: C.pLh2, flanges: true, every: 1.5 }); K.pipe(g, [[2.4, 11.9], [-3.7, 11.9]], 0.3, { color: C.pLh2, flanges: true, every: 1.5 });
    var x; for (x = -3; x < 2.4; x += 1.5) { g.rect(x, 10.94, 0.12, 0.32, C.pLh2b); g.rect(x + 0.5, 11.74, 0.12, 0.32, C.pLox); }
    K.valve(g, -1.4, 11.1, 0.36, {}); K.valve(g, 0.6, 11.9, 0.36, {}); g.rect(-1.6, 11.3, 0.4, 0.5, { fill: '#8d949b', stroke: INK, lw: 'fine' }); g.rect(0.4, 12.1, 0.4, 0.5, { fill: '#8d949b', stroke: INK, lw: 'fine' });
    K.tank(g, -3.4, 12.6, 1.4, 1.3, { round: 'h', color: C.pHyd, level: 0.6 }); K.pump(g, -1.2, 13.0, 0.35, {}); K.lamp(g, -0.6, 14.1, { type: 'bulkhead' });
    K.pipe(g, [[-3.7, 9.4], [2.4, 9.4]], 1.0, { color: '#3f7f66', flanges: true, every: 3 }); K.pipe(g, [[-1.5, 9.9], [-1.5, 14.2]], 0.6, { color: '#3f7f66' });
    K.duct(g, [[-3.7, 7.6], [2.4, 7.6]], 0.5, { color: 'zinc' }); g.rect(-0.5, 6.83, 1.2, 0.5, { fill: '#59606c', stroke: INK, lw: 'fine' });
  });
  S.back({ z: -30, name: 'MLP rooms right', bbox: [9.4, 6.7, 20.7, 14.4] }, function (g) {
    var i, x;
    K.room(g, 10.3, 10.5, 10.0, 3.75, { wall: '#b8c4b6', floor: 'darkSteel', ceil: 0.35 }); K.room(g, 10.3, 6.83, 10.0, 3.55, { wall: '#a9b3a2', floor: 'darkSteel', ceil: 0.4 });
    // switchgear cubicles with ammeters; pyrotechnic firing racks (red-striped, key switches); comms; stair to the deck
    for (i = 0; i < 5; i++) { x = 10.6 + i * 0.85; g.rect(x, 10.62, 0.8, 2.2, { fill: '#9aa3ad', stroke: INK, lw: 'fine' }); g.circle(x + 0.4, 12.4, 0.14, { fill: '#f4f1e8', stroke: INK, lw: 'hair' }); g.rect(x + 0.15, 11.0, 0.5, 0.8, { fill: '#8d949b', stroke: INK, lw: 'hair' }); }
    for (i = 0; i < 3; i++) { x = 15.2 + i * 0.75; g.rect(x, 10.62, 0.7, 2.0, { fill: '#d7dbe0', stroke: INK, lw: 'fine' }); g.rect(x, 12.2, 0.7, 0.16, C.red); g.rect(x, 11.2, 0.7, 0.1, C.red); g.circle(x + 0.35, 11.8, 0.07, { fill: '#e0c040', stroke: INK, lw: 'hair' }); }
    K.stairs(g, 17.9, 10.5, 20.0, 14.2, { color: 'steel', rail: { color: C.red, h: 0.9 } }); K.lamp(g, 13, 14.1, { type: 'bulkhead' });
    K.pipe(g, [[20.3, 11.4], [10.3, 11.4]], 0.2, { color: C.pLox }); K.pipe(g, [[20.3, 11.1], [10.3, 11.1]], 0.2, { color: C.pLh2 });
    K.pipe(g, [[10.3, 9.4], [20.3, 9.4]], 1.0, { color: '#3f7f66', flanges: true, every: 3 }); K.pipe(g, [[13, 9.9], [13, 14.2]], 0.6, { color: '#3f7f66' });
    K.duct(g, [[10.3, 7.6], [20.3, 7.6]], 0.5, { color: 'zinc' }); K.generator(g, 15.5, 6.83, 2.2, 1.3, {}); K.crate(g, 18.6, 6.83, 0.9, 0.7, {});
  });
  /* =========================== MLP: the cut steel (FRONT) =========================== */
  S.front({ z: 4, name: 'cut:MLP', bbox: [-26.5, 6.6, 20.7, 14.4] }, function (g) {
    var st = { cut: 'steel', lw: 'obj' };
    BLOCKS.forEach(function (b, k) {
      var x0 = b[0], x1 = b[1], h0 = k === 0 ? x1 + 0.6 : x1 + 0.6, lft = k === 0 ? x0 : x0 - 0.6, rgt = k === 2 ? x1 : x1 + 0.6;
      g.rect(lft, 14.19, rgt - lft, 0.14, st); g.rect(lft, 6.71, rgt - lft, 0.12, st); g.rect(lft, 10.38, rgt - lft, 0.12, st);                 // deck plate, bottom plate, A/B floor
      g.rect(lft, 6.71, k === 0 ? 0.3 : 0.6, 7.62, st); g.rect(rgt - (k === 2 ? 0.3 : 0.6), 6.71, k === 2 ? 0.3 : 0.6, 7.62, st);                // side shell / box girders lining the holes
    });
    // scorch round the three holes on the deck edge
    g.rect(-14.9, 14.3, 1.2, 0.05, C.scorch); g.rect(-4.9, 14.3, 1.2, 0.05, C.scorch); g.rect(2.4, 14.3, 1.2, 0.05, C.scorch); g.rect(9.1, 14.3, 1.2, 0.05, C.scorch);
  });
  /* =========================== MLP deck furniture (beyond the cut) =========================== */
  S.back({ z: -34, name: 'tail service mast', bbox: [-10.9, 14.3, -6.1, 23.9] }, function (g) {
    g.rect(-10.8, 14.33, 4.6, 9.45, { fill: '#e6e8e4', stroke: INK, lw: 'obj' }); g.shade(-7.6, 14.33, 1.4, 9.45, 0.16); g.light(-10.7, 14.4, 0.4, 9.3, 0.3);
    g.rect(-10.8, 14.33, 4.6, 0.5, { fill: C.mlpS, stroke: INK, lw: 'fine' }); g.line(-10.8, 20.6, -6.2, 20.6, g.ink('fine'));
    g.rect(-9.6, 15.2, 2.2, 3.4, { fill: '#cfd3d0', stroke: INK, lw: 'fine' }); if (g.px > 20) { g.line(-8.5, 15.2, -8.5, 18.6, g.ink('hair')); g.dots([-9.4, 16.9, -7.6, 16.9], 0.06, { fill: INK }); g.text('LH2', -9.3, 17.9, { size: 0.25, fill: C.pLh2b, align: 'center', weight: 700 }); }
  });
  S.front({ z: 10, name: 'LOX mast phantom', bbox: [-10.9, 14.3, -6.1, 23.9], minPx: 7 }, function (g) {
    if (S.state.veh && !g.measuring) return; var ph = { stroke: INK, lw: 'fine', dash: [10, 3, 2, 3, 2, 3], alpha: 0.6 };
    g.line(-10.8, 14.33, -10.8, 20.9, ph); g.line(-6.2, 14.33, -6.2, 20.5, ph);
  });
  S.back({ z: -12, name: 'MLP deck fittings', bbox: [-26.5, 14.3, 20.7, 18.2] }, function (g) {
    var i;
    // far side of the deck across the holes (so the deck reads continuous beyond the cut)
    g.rect(-14.0, 14.33, 9.4, 0.12, { fill: C.mlpS, stroke: INK, lw: 'hair' }); g.rect(3.3, 14.33, 6.1, 0.12, { fill: C.mlpS, stroke: INK, lw: 'hair' });
    // rainbirds: 3.7 m mushroom-headed nozzles
    [-20, -1.5, 13].forEach(function (x) { g.rect(x - 0.3, 14.33, 0.6, 3.1, { fill: '#c9ced6', stroke: INK, lw: 'obj' }); g.light(x - 0.22, 14.4, 0.12, 3.0, 0.3); g.shade(x + 0.05, 14.33, 0.25, 3.1, 0.18); g.path(function (c) { c.moveTo(x - 0.75, 17.4); c.quadraticCurveTo(x, 18.5, x + 0.75, 17.4); c.closePath(); }, { fill: '#c9ced6', stroke: INK, lw: 'obj' }); g.rect(x - 0.45, 14.33, 0.9, 0.3, { fill: C.mlpS, stroke: INK, lw: 'fine' }); });
    // hydrogen burn-off igniters on arms under the bells
    [[-12.6, 16.2, -14.3], [-6.0, 16.0, -4.4]].forEach(function (b) { K.bar(g, [[b[2], 14.33], [b[2], 15.9], [b[0], b[1]]], 0.08, '#8d949b'); g.rect(b[0] - 0.15, b[1] - 0.12, 0.3, 0.24, { fill: C.red, stroke: INK, lw: 'fine' }); });
    g.rect(-9.15, 15.5, 0.3, 0.24, { fill: '#a8503a', stroke: INK, lw: 'hair' });
    // rails along the deck edges (folded near the holes), camera housings, floodlight masts, joint-heater umbilical
    K.railing(g, -26.3, 14.33, -21.5, 14.33, { color: '#f1efe8', h: 1.1, posts: 1.6 }); K.railing(g, 14.5, 14.33, 20.5, 14.33, { color: '#f1efe8', h: 1.1, posts: 1.6 });
    g.rect(-22.4, 14.33, 0.6, 0.5, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.rect(17.7, 14.33, 0.6, 0.5, { fill: '#59606c', stroke: INK, lw: 'fine' });
    [-24.5, 11.5].forEach(function (x) { g.rect(x - 0.05, 14.33, 0.1, 2.6, { fill: '#8d949b', stroke: INK, lw: 'hair' }); g.rect(x - 0.3, 16.9, 0.6, 0.3, { fill: '#e8e4d6', stroke: INK, lw: 'fine' }); });
    if (g.px > 14) { g.line(-26.4, 14.36, -14.6, 14.36, { stroke: '#e0c040', lw: 'fine' }); g.line(10, 14.36, 20.6, 14.36, { stroke: '#e0c040', lw: 'fine' }); K.cable(g, [9.6, 14.4], [8.4, 27.0], 0.6, { color: '#3c4250' }); }
    // access bridge from the tower's floor 2
    g.rect(20.6, 14.2, 3.3, 0.13, { fill: C.mlpS, stroke: INK, lw: 'fine' }); K.railing(g, 20.6, 14.33, 23.9, 14.33, { color: C.red, h: 1.05, posts: 1.1 });
  });

  /* =========================== FIXED SERVICE STRUCTURE (open steel frame; back band so people stand in it) =========================== */
  S.back({ z: -38, name: 'lightning mast', bbox: [28.5, 75, 31.5, 106] }, function (g) {
    g.poly([29.25, 75.29, 30.75, 75.29, 30.3, 105.2, 29.7, 105.2], { fill: '#f4f6f7', stroke: INK, lw: 'obj' }); g.shadePoly([30.2, 75.29, 30.75, 75.29, 30.3, 105.2, 30.1, 105.2], 0.16);
    g.rect(29.95, 105.2, 0.1, 0.6, { fill: '#59606c' }); for (var y = 80; y < 105; y += 5) g.line(29.3 + (y - 75) * 0.014, y, 30.7 - (y - 75) * 0.014, y, { stroke: '#b9bec3', lw: 'hair' });
  });
  [[-305, 30], [30, 365]].forEach(function (w) {
    S.back({ z: -39, name: 'catenary wire ' + w[0], bbox: [w[0], -13, w[1], 106] }, function (g) {
      var a = w[0] < 0 ? [-305, -12.8] : [30, 105.8], b = w[0] < 0 ? [30, 105.8] : [365, -12.8]; g.polyline(K.catenary(a, b, 7, 40), { stroke: '#4b5160', lw: 'fine' });
      var ax = w[0] < 0 ? -305 : 365; g.poly([ax - 1.2, -12.8, ax + 1.2, -12.8, ax, -11.4], { fill: C.padS, stroke: INK, lw: 'fine' });
    });
  });
  S.back({ z: -37, name: 'slidewires', bbox: [36, -12.8, 404, 46.5] }, function (g) {
    for (var i = 0; i < 3; i++) g.polyline(K.catenary([36.1, 46.3 + i * 0.12], [402 - i * 1.5, -9.5], 9 + i, 36), { stroke: '#4b5160', lw: 'hair' });
  });
  FL.forEach(function (fy, fi) {
    var y0 = fi === 0 ? 0 : FL[fi - 1];
    S.back({ z: -36, name: 'FSS bay ' + (fi + 1), bbox: [23.5, y0, 36.6, fy + 0.2] }, function (g) {
      var h = fy - y0, x, c = g.ctx;
      // lift shaft cage and stair flight beyond
      g.rect(31, y0, 3, h, { fill: '#6d7582', alpha: 0.35 }); if (g.px > 9) { c.beginPath(); for (x = 31; x <= 34.01; x += 0.5) { c.moveTo(x, y0); c.lineTo(x, fy); } g.paint({ stroke: '#59606c', lw: 'hair' }); }
      g.line(31, y0, 31, fy, { stroke: C.red, lw: 'obj' }); g.line(32.5, y0, 32.5, fy, { stroke: '#59606c', lw: 'fine' }); g.line(34, y0, 34, fy, { stroke: C.red, lw: 'obj' });
      if (g.px > 6) { K.stairs(g, 34.3, y0, 35.4, y0 + h / 2, { color: '#8d949b', steps: 9 }); K.stairs(g, 35.4, y0 + h / 2, 34.3, fy, { color: '#8d949b', steps: 9 }); }
      // X-bracing in the outer bays, corner columns
      g.path(function (c) { c.moveTo(24.5, y0); c.lineTo(31, fy - 0.3); c.moveTo(31, y0); c.lineTo(24.5, fy - 0.3); }, { stroke: '#9aa3ad', lw: 'obj' });
      g.rect(23.9, y0, 0.6, h, { fill: C.mlp, stroke: INK, lw: 'obj' }); g.rect(35.5, y0, 0.6, h, { fill: C.mlp, stroke: INK, lw: 'obj' }); g.shade(24.25, y0, 0.25, h, 0.2); g.shade(35.85, y0, 0.25, h, 0.2);
      // floor: primary beam, grating, toe-board, handrails in safety red
      g.rect(23.9, fy - 0.35, 12.2, 0.35, { fill: C.mlpS, stroke: INK, lw: 'obj' }); g.light(23.9, fy - 0.1, 12.2, 0.08, 0.3);
      if (g.px > 16) { c.beginPath(); for (x = 24; x < 36; x += 0.15) { c.moveTo(x, fy - 0.07); c.lineTo(x, fy); } g.paint({ stroke: '#59606c', lw: 'hair' }); }
      if (fi < 11) { K.railing(g, 24.5, fy, 31, fy, { color: C.red, h: 1.07, posts: 1.6, rails: 2 }); }
      else { K.railing(g, 23.9, fy, 36.1, fy, { color: C.red, h: 1.07, posts: 1.5, rails: 2 }); }
      // services: risers on the left face (vents, GN2/He, firex water in red, cable tray)
      g.rect(24.52, y0, 0.14, h, { fill: '#e8e4d6' }); g.rect(24.7, y0, 0.1, h, { fill: C.red }); g.rect(24.84, y0, 0.08, h, { fill: C.pHe });
      if (g.px > 12) {   // fittings: light, hose reel, eye-wash station, sign
        g.rect(27.5, fy - 0.5, 0.5, 0.14, { fill: '#fffbe0', stroke: INK, lw: 'hair' });
        if (fi < 11) { g.circle(26.2, fy + 0.9, 0.3, { fill: C.red, stroke: INK, lw: 'fine' }); g.circle(26.2, fy + 0.9, 0.1, { fill: '#59606c' }); g.rect(29.6, fy, 0.3, 1.0, { fill: '#3f9a5a', stroke: INK, lw: 'hair' }); g.rect(29.5, fy + 1.4, 0.5, 0.08, '#3f9a5a'); }
        if (g.px > 40 && fi < 11) K.sign(g, 27.3, fy + 1.5, 1.2, 0.3, (27 + 20 * fi) + ' FT LEVEL', { color: '#f1efe8', text: INK, size: 0.14 });
      }
      if (g.px > 12 && fi < 11) {   // r4: each level gets its own equipment so the lower tower is not bare lattice
        var kind = fi === 0 ? 0 : fi % 4 + 1, bx;
        if (kind === 0) { g.rect(26.6, fy, 2.85, 2.4, { fill: '#c9c6b8', stroke: INK, lw: 'obj' }); g.rect(26.72, fy + 0.05, 2.6, 2.2, '#9aa3ad');               // pump room: firex booster pump and motor
          g.circle(27.2, fy + 0.5, 0.38, { fill: C.red, stroke: INK, lw: 'fine' }); g.rect(27.58, fy + 0.25, 0.85, 0.55, { fill: '#3f76b8', stroke: INK, lw: 'fine' }); K.pipe(g, [[27.2, fy + 0.88], [27.2, fy + 1.9], [26.72, fy + 1.9]], 0.12, { color: C.red });
          g.rect(28.6, fy + 0.05, 0.6, 2.0, { fill: '#8d949b', stroke: INK, lw: 'fine' }); if (g.px > 30) K.sign(g, 26.75, fy + 2.0, 2.0, 0.25, '27 FT · PUMP ROOM', { color: '#f1efe8', text: INK, size: 0.13 }); }
        else if (kind === 1) { g.rect(27.0, fy + 0.25, 1.6, 1.1, { fill: '#e8e4d6', stroke: INK, lw: 'fine' }); for (bx = 0; bx < 3; bx++) { g.circle(27.35 + bx * 0.45, fy + 1.0, 0.14, { fill: '#f7f7f2', stroke: INK, lw: 'hair' }); g.line(27.35 + bx * 0.45, fy + 1.0, 27.42 + bx * 0.45, fy + 1.09, { stroke: C.red, lw: 'hair' }); }
          g.rect(27.2, fy + 0.4, 1.2, 0.2, { fill: C.pHe }); g.rect(28.8, fy, 0.32, 1.5, { fill: '#59606c', stroke: INK, lw: 'hair' }); g.rect(29.17, fy, 0.32, 1.5, { fill: '#59606c', stroke: INK, lw: 'hair' }); }        // gas panel (GN2, helium) and two bottles
        else if (kind === 2) { for (bx = 0; bx < 3; bx++) g.rect(26.8 + bx * 0.75, fy, 0.65, 1.3 - bx * 0.15, { fill: ['#b9bec3', '#a9bccb', '#c9c2a8'][bx], stroke: INK, lw: 'fine' }); }   // junction boxes
        else if (kind === 3) { g.rect(26.9, fy, 1.6, 1.35, { fill: '#6d84a8', stroke: INK, lw: 'fine' }); g.line(27.7, fy, 27.7, fy + 1.35, { stroke: INK, lw: 'hair' }); g.rect(28.6, fy + 0.15, 0.9, 0.5, { fill: '#e0c040', stroke: INK, lw: 'fine' }); g.circle(28.75, fy + 0.1, 0.1, '#2b2d33'); g.circle(29.35, fy + 0.1, 0.1, '#2b2d33'); }   // tool lockers, a yellow cart
        else { for (bx = 0; bx < 3; bx++) g.rrect(28.5 + bx * 0.3, fy, 0.26, 1.3, 0.1, { fill: '#3f9a5a', stroke: INK, lw: 'hair' }); g.rect(27.1, fy, 1.0, 0.7, { fill: '#c9b98a', stroke: INK, lw: 'fine' }); g.line(27.1, fy, 28.1, fy + 0.7, { stroke: '#8a7a50', lw: 'hair' }); }   // breathing-air bottles, a parts crate
      }
      // floodlight banks on the right face
      if (fi === 3 || fi === 8 || fi === 11) { g.rect(36.1, fy + 0.5, 0.5, 1.2, { fill: '#e8e4d6', stroke: INK, lw: 'fine' }); if (g.px > 20) g.dots([36.35, fy + 0.75, 36.35, fy + 1.1, 36.35, fy + 1.45], 0.12, { fill: '#fffbe0', stroke: INK, lw: 'hair' }); }
      if (fi === 4 && g.px > 25) { var r = XS.rand(9), i; for (i = 0; i < 12; i++) g.line(36.1 + r.range(0, 0.6), fy + 1.75 + r.range(0, 0.15), 36.3 + r.range(0, 0.6), fy + 1.8 + r.range(0, 0.2), { stroke: '#6b5136', lw: 'fine' }); }   // osprey's sticks
      if (fi === 8 && g.px > 30) { g.rrect(23.75, fy + 0.2, 0.22, 0.4, 0.08, { fill: '#8a6a45', stroke: INK, lw: 'hair' }); g.dots([23.81, fy + 0.5, 23.91, fy + 0.5], 0.03, { fill: '#e0c040' }); }                       // plastic owl
    });
  });
  S.back({ z: -35, name: 'FSS special floors', bbox: [22, 0, 38, 77.5] }, function (g) {
    var i, f7 = FL[6];
    // base: footings; hinge columns for the arms on the left face
    g.rect(23.5, 0, 1.4, 0.4, { fill: C.padS, stroke: INK, lw: 'fine' }); g.rect(35.1, 0, 1.4, 0.4, { fill: C.padS, stroke: INK, lw: 'fine' });
    [f7 + 1.2, 50.9, 66.2].forEach(function (y) { g.rect(23.5, y - 0.6, 0.5, 1.2, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.circle(23.75, y, 0.22, { fill: '#c9ced6', stroke: INK, lw: 'fine' }); });
    // floor 7: yellow/black arrows to the baskets; helmet-bag rack; seven egress baskets on the right face
    if (g.px > 10) for (i = 0; i < 4; i++) g.poly([26 + i * 2, f7 + 0.02, 26.8 + i * 2, f7 + 0.02, 27.1 + i * 2, f7 + 0.06, 26.8 + i * 2, f7 + 0.1, 26 + i * 2, f7 + 0.1], { fill: '#e0c040', stroke: INK, lw: 'hair' });
    for (i = 0; i < 3; i++) { var bx = 36.3 + i * 0.5, by = f7 - 0.25 + i * 0.12; g.rect(bx, by, 1.5, 1.2, { fill: '#c9ced6', alpha: 0.5, stroke: INK, lw: 'fine' }); if (g.px > 14) { g.line(bx, by + 0.6, bx + 1.5, by + 0.6, g.ink('hair')); g.line(bx + 0.5, by, bx + 0.5, by + 1.2, g.ink('hair')); g.line(bx + 1, by, bx + 1, by + 1.2, g.ink('hair')); } g.line(bx + 0.75, by + 1.2, bx + 0.75, by + 1.75, g.ink('fine')); }
    g.rect(21.9 + 3.2, f7, 0.9, 1.3, { fill: '#e8e4d6', stroke: INK, lw: 'fine' }); if (g.px > 25) g.dots([25.3, f7 + 1.0, 25.55, f7 + 1.0, 25.8, f7 + 1.0, 25.3, f7 + 0.55, 25.55, f7 + 0.55], 0.1, { fill: '#f4f6f7', stroke: INK, lw: 'hair' });
    // roof: obstruction lights, anemometer, wind sock (streams left: sea breeze from the right), camera platform
    g.rect(25, 75.29, 0.08, 2.0, { fill: '#59606c' }); g.poly([25, 77.2, 23.6, 77.0, 23.6, 76.7, 25, 76.8], { fill: '#e8731a', stroke: INK, lw: 'fine' });
    g.rect(34.5, 75.29, 0.06, 1.4, { fill: '#59606c' }); g.line(34.2, 76.7, 34.86, 76.7, g.ink('fine')); g.rect(27.5, 75.29, 1.0, 0.7, { fill: '#59606c', stroke: INK, lw: 'fine' });
  });
  S.mid({ z: 2, name: 'FSS beacons', bbox: [23, 75, 37, 77], minPx: 3 }, function (g, t) { var on = (t % 1.6) < 0.5; g.circle(24.2, 75.6, 0.18, { fill: on ? '#ff5040' : '#7a2a20', stroke: INK, lw: 'hair' }); g.circle(35.8, 75.6, 0.18, { fill: on ? '#ff5040' : '#7a2a20', stroke: INK, lw: 'hair' }); });

  /* =========================== THE THREE ARMS (UNDER band: they pass behind the booster and the tank) =========================== */
  var PHI = [[0, 8.3], [10, 8.9], [20, 9.9], [30, 11.2], [40, 12.9], [50, 14.9], [60, 17.1], [70, 19.5]];
  X.armTip = function () { return X.interp(PHI, S.state.armPhi); };
  S.under({ z: 6, name: 'orbiter access arm', bbox: [8, 44.3, 24.2, 48.3] }, function (g) {
    var tip = X.armTip(), phi = S.state.armPhi, y = FL[6], n = Math.max(2, Math.round((23.9 - tip) / 1.7)), i;
    if (phi > 15) { var w = 3.0 * clamp((phi - 15) / 55, 0.15, 1); g.rect(tip - w, y - 0.1, w, 2.9, { fill: '#f7f7f2', stroke: INK, lw: 'obj' }); g.shade(tip - w, y - 0.1, w, 0.4, 0.14); if (w > 1.5 && g.px > 14) { g.rect(tip - w + 0.3, y + 0.1, 0.9, 2.0, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.text('WHITE ROOM', tip - w / 2, y + 2.5, { size: 0.22, fill: INK, align: 'center' }); } }
    g.rect(tip, y - 0.18, 23.9 - tip, 0.18, { fill: C.mlpS, stroke: INK, lw: 'obj' });
    g.rect(tip, y, 23.9 - tip, 2.44, { fill: '#c9ced6', alpha: 0.35 });
    X.lat(g, tip, y, 23.9, y, 0, 2.44, n, { stroke: '#7d8590', lw: 'obj' });
    if (g.px > 10) { g.line(tip, y + 0.02, 23.9, y + 0.02, { stroke: '#e0c040', lw: 'fine' }); g.line(tip, y + 1.05, 23.9, y + 1.05, { stroke: C.red, lw: 'fine' }); }
    if (g.px > 22) { for (i = 0; i < 6; i++) g.rect(lerp(tip, 23.9, (i + 0.5) / 6) - 0.05, y + 2.3, 0.1, 0.12, { fill: '#3f7fc4' }); g.circle(22.6, y + 1.2, 0.25, { fill: C.red, stroke: INK, lw: 'hair' }); }   // water-spray nozzles; hose reel
  });
  /* hidden-line continuation: in the real pad the arm is beside the stack, not behind it, so draw the hidden span to the hatch */
  S.fx({ z: 0, name: 'access arm hidden span', bbox: [-8.2, 44.4, 8.6, 47.6], minPx: 6 }, function (g) {
    var phi = S.state.armPhi; if (phi > 3) return; var y = FL[6], a = 1 - phi / 3, x0 = X.HATCH[0] - 0.3;
    g.alpha(0.8 * a);
    g.line(x0, y, 8.3, y, { stroke: '#f7f7f2', lw: 'obj', dash: [5, 4] }); g.line(x0, y + 2.44, 8.3, y + 2.44, { stroke: '#f7f7f2', lw: 'obj', dash: [5, 4] });
    g.line(x0, y, 8.3, y, { stroke: INK, lw: 'fine', dash: [5, 4] }); g.line(x0, y + 2.44, 8.3, y + 2.44, { stroke: INK, lw: 'fine', dash: [5, 4] });
    g.line(x0, y, x0, y + 2.44, { stroke: INK, lw: 'fine', dash: [3, 3] });
    if (g.px > 20) { g.alpha(a); g.rrect(-3.6, y + 2.62, 10.4, 0.46, 0.23, { fill: '#fbfaf3', stroke: INK, lw: 'hair' }); g.text('arm and White Room pass beside the booster and tank to the hatch (hidden)', 1.6, y + 2.85, { size: 0.22, fill: INK, align: 'center', baseline: 'middle', fit: 10 }); }
    g.alpha(1);
  });
  S.under({ z: 6, name: 'GH2 vent line', bbox: [3, 30, 24.2, 52.5] }, function (g) {
    // the intertank access arm is retracted days before launch (only a stub at the tower); the vent line hangs from the tower and drops at T-0
    var v = S.state.vent, L = 20.3, hx = 23.4, hy = 51.0, an = PI - 0.008 + v * 1.56, ex = hx + L * cos(an), ey = hy + L * sin(an);
    X.lat(g, 21.6, 50.3, 23.9, 50.3, 0, 1.1, 2, { stroke: '#7d8590', lw: 'obj' });
    K.pipe(g, [[hx, hy], [ex, ey]], 0.2, { color: '#d98fa0' });
    g.circle(hx, hy, 0.25, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.rect(ex - 0.3, ey - 0.3, 0.6, 0.6, { fill: '#d7dbe0', stroke: INK, lw: 'fine' });
    K.pipe(g, [[24.25, 50.9], [24.25, 0.5], [60, 0.5]], 0.2, { color: '#d98fa0' });
  });
  S.under({ z: 6, name: 'GOX vent arm', bbox: [-3, 64, 24.2, 74] }, function (g, t) {
    var st = S.state, tx = lerp(4.1, 20.5, st.gox), ty = lerp(68.6, 66.8, st.gox), n = Math.max(2, Math.round((23.9 - tx) / 2));
    X.lat(g, tx, ty - 1.0, 23.9, 65.2, 0, 2.0, n, { stroke: '#7d8590', lw: 'obj' });
    K.pipe(g, [[tx, ty], [23.9, 66.2]], 0.6, { color: '#e8e4d6' });
    if (st.gox < 0.5) { g.push().translate(4.1 + (tx - 4.1), ty).rotate(-st.hood * PI / 180).scale(1 - st.gox * 1.4, 1);
      g.poly([-6.1, -0.7, -2.1, -0.7, -3.3, 1.6, -4.1, 2.4, -4.9, 1.6], { fill: '#e6e8e4', alpha: 0.55 });
      g.polyline([[-6.1, -0.7], [-4.9, 1.6], [-4.1, 2.4], [-3.3, 1.6], [-2.1, -0.7]], { stroke: '#2c3340', lwWorld: 0.09, minLw: 1.6, join: 'round' });
      g.rrect(-5.9, -0.75, 0.9, 0.5, 0.2, { fill: '#e0c040', stroke: INK, lw: 'fine' }); g.rrect(-3.2, -0.75, 0.9, 0.5, 0.2, { fill: '#e0c040', stroke: INK, lw: 'fine' });       // inflatable dock seals over the louvres
      K.bar(g, [[-2.3, 0], [0, 0]], 0.3, '#8d949b'); g.circle(0, 0, 0.3, { fill: '#59606c', stroke: INK, lw: 'fine' });
      g.pop(); }
    else { g.rect(tx - 0.4, ty - 0.5, 2.0 * (st.gox - 0.5) * 2 + 0.4, 2.6, { fill: '#e6e8e4', stroke: INK, lw: 'obj' }); }
    K.bar(g, [[23.9, 63.4], [lerp(tx, 23.9, 0.6), lerp(ty, 66.2, 0.6) - 1.0]], 0.2, C.pHyd);                                                               // hydraulic cylinder
  });
  // oxygen vapour streaming off the hood exhaust and the tower's release point
  S.emitter({ kind: 'steam', x: 36.5, y: 66, rate: 9, life: 5, size: 0.9, grow: 0.9, vel: [-1.5, 0.8], wind: -2.2, alpha: 0.5, minPx: 2.5, on: function (t, S) { return S.state.lox > 0.3 && S.state.hood < 5; } });
  S.emitter({ kind: 'steam', x: 1.6, y: 68.6, rate: 5, life: 3.5, size: 0.45, grow: 0.5, vel: [-0.8, 0.5], wind: -1.6, alpha: 0.4, minPx: 5, on: function (t, S) { return S.state.lox > 0.3 && S.state.hood < 5 && !S.state.veh; } });

  /* =========================== ROTATING SERVICE STRUCTURE (true N-S projection; UNDER band) =========================== */
  S.under({ z: 2, name: 'RSS', bbox: [-52, 0, -5, 58.5] }, function (g, t) {
    var th = S.state.rss * PI / 180, be = (121 * PI / 180) + th, xc = -3.0 + 31.4 * cos(be), d = 27.0 - 31.4 * sin(be), a = 0.5 * (15.2 * Math.abs(cos(th)) + 20 * Math.abs(sin(th)));
    var far = clamp(d / 54.5, 0, 1), x0 = xc - a, x1 = xc + a, mated = far < 0.04, i, y;
    var tone = function (col) { return XS.col.mix(col, '#a9c8e6', far * 0.5); };
    // legs down to the bogies on the curved rail
    K.bar(g, [[x0 + 2, 18], [x0 + 2, 0.6]], 0.7, tone('#b9bec3')); K.bar(g, [[x0 + 5.5, 18], [x0 + 5.5, 0.6]], 0.7, tone('#b9bec3')); X.lat(g, x0 + 2, 0.8, x0 + 2, 18, 3.5, 0, 5, { stroke: tone('#8d949b'), lw: 'obj' });
    g.rect(x0 + 0.8, 0.12, 6, 0.9, { fill: tone('#59606c'), stroke: INK, lw: 'fine' }); for (i = 0; i < 4; i++) g.circle(x0 + 1.6 + i * 1.5, 0.45, 0.33, { fill: tone('#3c4250'), stroke: INK, lw: 'hair' });
    if (S.actionRunning('rss') && S.state.rss > 1 && S.state.rss < 119 && (t % 0.8) < 0.4) g.circle(x0 + 0.9, 1.3, 0.3, { fill: '#ffb030' });
    // main structure
    g.rect(x0, 18, x1 - x0, 39.6, { fill: tone('#c9ced6'), stroke: INK, lw: 'obj' });
    X.lat(g, x0, 18, x0, 57.6, x1 - x0, 0, 8, { stroke: tone('#8d949b'), lw: 'obj' });
    for (y = 22; y <= 50; y += 7) { g.rect(x0 - 0.6, y - 0.2, x1 - x0 + 1.2, 0.3, { fill: tone('#9aa3ad'), stroke: INK, lw: 'hair' }); if (g.px > 8) g.line(x0 - 0.6, y + 1.1, x1 + 0.6, y + 1.1, { stroke: tone(C.red), lw: 'fine' }); }
    if (!mated) {   // parked / swinging: blank clean-room box (the PCR) on its face, mid-body umbilical unit, stair tower
      g.rect(x0 + (x1 - x0) * 0.3, 20, (x1 - x0) * 0.5, 34, { fill: tone('#f1efe8'), stroke: INK, lw: 'fine' }); g.shade(x0 + (x1 - x0) * 0.62, 20, (x1 - x0) * 0.18, 34, 0.1);
      g.rect(x1 - 5, 33.5, 4.5, 5.5, { fill: tone('#b9bec3'), stroke: INK, lw: 'fine' });
      if (g.px > 6) for (y = 18; y < 57; y += 3.3) g.line(x0 + 0.3, y, x0 + (x1 - x0) * 0.22, y + 3.3, { stroke: tone('#7d8590'), lw: 'fine' });
    } else {        // mated: cut open round the payload bay. Payload Changeout Room, platforms with fold-down extensions
      g.rect(x0 + 1.2, 19, x1 - x0 - 1.2, 36.5, { fill: '#f7f7f2', stroke: INK, lw: 'obj' }); g.rect(x0 + 1.2, 19, 1.3, 36.5, { fill: '#cfe0ea', stroke: INK, lw: 'fine' });       // HEPA filter wall
      if (g.px > 8) for (y = 19.5; y < 55; y += 1.2) g.line(x0 + 1.2, y, x0 + 2.5, y, { stroke: '#9fb8c8', lw: 'hair' });
      X.lat(g, -22, 20, -22, 54, 3, 0, 12, { stroke: '#9aa3ad', lw: 'obj' });                                                                                                           // payload ground-handling mechanism
      for (y = 22; y <= 50; y += 7) { g.rect(x0 + 2.5, y - 0.25, x1 - x0 - 4.1, 0.25, { fill: '#b9bec3', stroke: INK, lw: 'fine' }); g.rect(x1 - 1.6, y - 0.2, 1.5 * (1 - clamp(S.state.rssPrep || 0, 0, 1)), 0.14, { fill: '#e0c040', stroke: INK, lw: 'hair' }); K.railing(g, x0 + 2.6, y, x1 - 1.7, y, { color: '#8d949b', h: 1.05, posts: 2.5 }); }
      g.rect(x1 - 0.2, 26, 0.25, 18.5, { fill: '#e8e0c8', stroke: INK, lw: 'fine' });                                                                                                 // inflatable seals at the doors
    }
    g.rect(x0, 57.2, x1 - x0, 0.9, { fill: tone('#9aa3ad'), stroke: INK, lw: 'fine' }); g.rect(xc - 2, 58.1, 4, 1.6, { fill: tone('#b9bec3'), stroke: INK, lw: 'fine' });
  });

  /* =========================== NAV: tower floors, deck, arm, lift =========================== */
  FL.forEach(function (fy, i) { S.floor('f' + (i + 1), 25.1, 32.4, fy, { label: 'tower level ' + (27 + 20 * i) + ' ft', wander: false }); });
  S.floor('deckN', 10.2, 20.4, DECK, { label: 'the launcher platform deck', wander: false });
  S.floor('deckS', -26, -14.9, DECK, { label: 'the launcher platform deck', wander: false });
  S.floor('arm', 8.6, 23.6, FL[6], { label: 'the orbiter access arm', wander: false });
  S.link('f2', 25.1, 'deckN', 20.4, 'door'); S.link('f7', 25.1, 'arm', 23.6, 'door');
  X.liftB = S.lift({ id: 'fssB', x: FS.liftB, w: 1.4, h: 2.2, floors: ['pad', 'f2', 'f5', 'f7', 'f8'], side: -1, speed: 1.5, style: 'cage', color: C.red, top: 76.5, capacity: 4, counterweight: false, patrolWait: 12 });
});
