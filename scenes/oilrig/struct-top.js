/* OILRIG part: static superstructure above the module block — helideck, roof gear, telecom mast, derrick,
   drill-floor substructure, flare boom, crane pedestals, exhaust stacks, lifeboats 2 and 4 (static ones). */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, M = XS.mat, C = R.C, INK = C.ink, lerp = XS.lerp, CUT = { cut: 'steel' };

  /* ---- derrick geometry helpers (shared) ---- */
  var DK = R.DERRICK;
  R.derX0 = function (y) { return lerp(DK.x0, DK.tx0, (y - DK.y0) / (DK.y1 - DK.y0)); };
  R.derX1 = function (y) { return lerp(DK.x1, DK.tx1, (y - DK.y0) / (DK.y1 - DK.y0)); };
  R.GIRTS = (function () { var a = [52, 55, 58, 61, 64], y; for (y = 1; y <= 15; y++) a.push(64 + y * 37 / 15); return a; })();
  /* ---- flare boom geometry ---- */
  R.flareLo = function (k) { return [lerp(50, 105.9, k), lerp(42, 96.5, k)]; };
  R.flareUp = function (k) { return [lerp(50, 104.5, k), lerp(46.5, 97.9, k)]; };
  R.FLARETIP = [105.2, 100.4];

  /* =========================== HELIDECK =========================== */
  S.back({ z: -20, name: 'helideck support', bbox: [-72, 45, -39, 58.5] }, function (g) {
    // truss under the pancake
    K.truss(g, [-69, 56.5], [-46, 56.5], 1.3, { type: 'warren', bays: 12, color: C.steel, member: 0.16 });
    [[-52, 52, -52, 55.2], [-46.4, 52, -46.4, 55.2], [-68, 55.2, -54, 46], [-60, 55.2, -54, 46.6]].forEach(function (m) { K.bar(g, [[m[0], m[1]], [m[2], m[3]]], 0.32, C.steel); });
    K.bar(g, [[-54, 52], [-60, 55.2]], 0.2, C.steel);
    // east access stair from the roof walkway, crash-rescue cabinet at the stair head
    K.stairs(g, -40.2, 52, -45.2, 57, { color: C.steel, rail: { color: C.yellow, h: 1.0, rails: 2, posts: 1.2 } });
    // foam monitor platforms 1.2 m below the deck edge
    [-70.5, -45.5].forEach(function (x) { g.rect(x - 1.0, 55.7, 2.0, 0.1, { fill: C.steel, stroke: INK, lw: 'fine' }); K.railing(g, x - 1.0, 55.8, x + 1.0, 55.8, { color: C.yellow, h: 1.0, posts: 1 });
      K.bar(g, [[x, 55.8], [x, 56.9], [x + (x < -60 ? 0.5 : -0.5), 57.3]], 0.1, C.fire); });
    K.bar(g, [[-70.5, 55.7], [-69, 55.3]], 0.14, C.steel);
    // drains to the spill tank
    g.rect(-50.5, 53.2, 2.2, 1.1, { fill: '#8d969b', stroke: INK, lw: 'fine' }); K.pipe(g, [[-58, 56.3], [-58, 54.8], [-50.5, 53.9]], 0.12, { color: 'steel' });
  });
  S.front({ z: 2, name: 'helideck', bbox: [-72, 56.3, -44, 57.3] }, function (g) {
    g.rect(-70, 56.5, 24, 0.5, { fill: C.heli, stroke: INK, lw: 'cut' }); g.rect(-70, 56.7, 24, 0.3, C.white); g.rect(-69.9, 56.5, 23.8, 0.2, '#22463a');
    g.line(-70, 57, -46, 57, { stroke: INK, lw: 'obj' });
    g.text('NNS-A', -58, 56.84, { size: 0.26, minPx: 4, fill: C.heli, weight: 700, align: 'center', baseline: 'middle' });
    // perimeter safety net, sloping up-and-out, never above deck level
    [[-70, -71.5], [-46, -44.5]].forEach(function (n) { g.line(n[0], 56.6, n[1], 56.9, { stroke: C.galv, lw: 'obj' }); if (g.px > 14) for (var k = 0; k < 6; k++) g.line(lerp(n[0], n[1], k / 6), lerp(56.6, 56.9, k / 6) - 0.12, lerp(n[0], n[1], (k + 1) / 6), lerp(56.6, 56.9, (k + 1) / 6), { stroke: C.galv, lw: 'hair' }); });
    // rope landing net over the centre; perimeter lights
    if (g.px > 6) { var c = g.ctx, x; c.beginPath(); for (x = -64; x < -52; x += 0.3) { c.moveTo(x, 57); c.lineTo(x + 0.15, 57.06); c.lineTo(x + 0.3, 57); } g.paint({ stroke: '#c9b888', lw: 'fine' });
      for (x = -70; x <= -46; x += 3) g.rect(x - 0.06, 57, 0.12, 0.1, '#f0c419'); }
    // round 4: green perimeter lights (domes), deck floodlights on the net frame, tie-down rings, chocks and a strap bag
    for (var px = -69.6; px <= -46.4; px += 2.9) { g.path(function (c) { c.arc(px, 57.0, 0.11, Math.PI, 0); c.closePath(); }, { fill: '#3fd06a', stroke: INK, lw: 'hair' }); }
    [-70.9, -45.1].forEach(function (x, k) { g.rect(x - 0.18, 56.9, 0.36, 0.24, { fill: '#5a5f66', stroke: INK, lw: 'hair' }); g.rect(x + (k ? -0.22 : 0.12), 56.95, 0.1, 0.14, '#fff6c8'); });
    if (g.px > 14) { for (var tx = -66; tx <= -50; tx += 2) g.circle(tx, 57.03, 0.05, { stroke: INK, lw: 'hair' });
      g.poly([-50.4, 57, -49.9, 57, -50.15, 57.22], { fill: C.yellow, stroke: INK, lw: 'hair' }); g.poly([-49.7, 57, -49.2, 57, -49.45, 57.22], { fill: C.yellow, stroke: INK, lw: 'hair' });
      g.rrect(-48.9, 57, 0.6, 0.35, 0.1, { fill: '#2f5d4a', stroke: INK, lw: 'hair' }); }
  });
  S.back({ z: -19, name: 'roof gear', bbox: [-54, 52, -34, 59] }, function (g) {
    g.rect(-54, 52, 20, 0.06, '#5d6468');
    [-45, -49.2].forEach(function (x, i) { g.rect(x, 52, 3, 2.2, { fill: '#c2c8c6', stroke: INK, lw: 'obj' }); g.shade(x + 2.5, 52, 0.5, 2.2); if (g.px > 6) for (var k = 0; k < 7; k++) g.line(x + 0.2, 52.3 + k * 0.27, x + 2.3, 52.3 + k * 0.27, { stroke: INK, lw: 'hair' }); g.rect(x - 0.2, 54.2, 3.4, 0.15, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); });
    // satcom radome, emergency-generator exhaust, header tank, windsock pole
    g.rect(-41.1, 52, 1.2, 0.6, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); g.circle(-40.5, 53.75, 1.2, { fill: '#f1efe6', stroke: INK, lw: 'obj' }); g.path(function (c) { c.arc(-40.5, 53.75, 1.2, -1.2, 0.9); c.arc(-40.9, 53.75, 1.0, 0.7, -1.0, true); }, { fill: 'rgba(22,35,58,0.13)' });
    K.pipe(g, [[-38.8, 52], [-38.8, 55.5]], 0.4, { color: 'darkSteel' }); g.line(-39.05, 55.5, -38.5, 55.7, { stroke: INK, lw: 'obj' });
    g.rect(-53.4, 52, 1.6, 1.3, { fill: '#3e6f8f', stroke: INK, lw: 'fine' });
    g.line(-40, 52, -40, 58, { stroke: INK, lw: 'obj' });
    K.railing(g, -45, 52, -34.3, 52, { color: C.yellow, h: 1.05, posts: 1.6 });
  });
  S.front({ z: 3, name: 'crash cabinet' , minPx: 4 }, function (g) { g.rect(-47.9, 57, 1.5, 0.9, { fill: C.fire, stroke: INK, lw: 'fine' }); g.rect(-49.6, 57, 0.5, 0.8, { fill: C.fire, stroke: INK, lw: 'fine' }); g.circle(-49.35, 57.9, 0.14, { fill: C.fire, stroke: INK, lw: 'hair' }); });

  /* =========================== TELECOM MAST =========================== */
  S.back({ z: -18, name: 'telecom mast', bbox: [-40, 52, -34, 75] }, function (g) {
    var c = g.ctx, y, n = 11, a, b;
    function mx(y, s) { return -37 + s * lerp(1.0, 0.4, (y - 52) / 22); }
    c.beginPath(); for (y = 0; y < n; y++) { a = 52 + y * 2; b = a + 2; c.moveTo(mx(a, -1), a); c.lineTo(mx(b, 1), b); c.moveTo(mx(a, 1), a); c.lineTo(mx(b, -1), b); c.moveTo(mx(b, -1), b); c.lineTo(mx(b, 1), b); }
    g.paint({ stroke: C.red, lw: 'fine' });
    K.bar(g, [[-38, 52], [-37.4, 74]], 0.14, C.red); K.bar(g, [[-36, 52], [-36.6, 74]], 0.14, C.red);
    for (y = 0; y < 3; y++) { g.rect(mx(59 + y * 6, -1) - 0.05, 58 + y * 6 - 0.01, 2 * lerp(1.0, 0.4, (6 + y * 6) / 22) + 0.1, 3, { fill: '#e4e3dc', stroke: INK, lw: 'hair' }); }
    // round 4: rest platform at +57.4 for the telecom technician, a feeder junction box and the feeder up to the low dish
    g.rect(-38.5, 57.28, 3.0, 0.14, { fill: C.steel, stroke: INK, lw: 'fine' }); K.railing(g, -38.5, 57.42, -35.5, 57.42, { color: C.yellow, h: 1.0, posts: 1.0 });
    g.rect(-36.55, 58.0, 0.5, 0.7, { fill: '#c9cfd2', stroke: INK, lw: 'hair' }); g.line(-36.3, 58.7, -36.3, 61.4, { stroke: '#2a2d33', lw: 'fine' });
    // two 3 m microwave dishes at +66, whips, aero light
    g.ellipse(-38.3, 66, 0.45, 1.5, { fill: '#f1efe6', stroke: INK, lw: 'obj' }); g.rect(-38.0, 65.8, 0.5, 0.4, { fill: C.galv, stroke: INK, lw: 'hair' });
    g.ellipse(-36.1, 62.5, 0.8, 1.5, { fill: '#dcdcd4', stroke: INK, lw: 'obj' }, -0.2);
    g.line(-37.3, 74, -37.3, 77.5, { stroke: INK, lw: 'fine' }); g.line(-36.7, 74, -36.7, 76.4, { stroke: INK, lw: 'fine' }); g.circle(-37, 74.3, 0.18, C.red);
    g.line(-37.6, 70, -39.2, 70.6, { stroke: INK, lw: 'fine' }); g.line(-39.2, 69.6, -39.2, 72.4, { stroke: INK, lw: 'fine' });
  });

  /* =========================== DRILL-FLOOR SUBSTRUCTURE =========================== */
  S.back({ z: -30, name: 'substructure', bbox: [-9.2, 41, 13.2, 52] }, function (g) {
    g.rect(-9, 42, 22, 9.7, '#aab3b8'); g.shade(-9, 50.2, 22, 1.5, 0.2);
    // far truss face
    var xs = [-9, -3.5, 2, 7.5, 13], i; g.ctx.globalAlpha = 0.6;
    for (i = 0; i < 4; i++) { K.bar(g, [[xs[i], 42.6], [xs[i + 1], 50.8]], 0.3, C.steel); K.bar(g, [[xs[i + 1], 42.6], [xs[i], 50.8]], 0.3, C.steel); }
    g.ctx.globalAlpha = 1;
    K.ibeam(g, -9, 50.6, 13, 50.6, 1.1, { color: C.steel, stiffeners: true, spacing: 2.2 });
    xs.forEach(function (x) { K.bar(g, [[x + (x < 0 ? 0.3 : x > 12 ? -0.3 : 0), 42.6], [x + (x < 0 ? 0.3 : x > 12 ? -0.3 : 0), 50.2]], 0.5, C.steel); });
    // skid beams on the upper deck + skidding jacks
    K.ibeam(g, -9, 42.6, 13, 42.6, 1.2 * 0.5, { color: C.yellowSh, stiffeners: true, spacing: 1.5 });
    R.escape(g, -9, 13, 42);
  });

  /* =========================== DERRICK =========================== */
  S.back({ z: -26, name: 'derrick lattice', bbox: [-4.5, 52, 9, 107] }, function (g) {
    var G = R.GIRTS, c = g.ctx, i, y0, y1, band;
    function colAt(y) { return y < 80 ? C.galv : (Math.floor((y - 80) / 7) % 2 === 0 ? C.red : C.white); }
    for (i = 0; i < G.length - 1; i++) {
      y0 = G[i]; y1 = G[i + 1]; if (!g.vis(-5, y0, 9, y1)) continue;
      band = colAt((y0 + y1) / 2);
      c.beginPath(); c.moveTo(R.derX0(y0), y0); c.lineTo(R.derX1(y1), y1); c.moveTo(R.derX1(y0), y0); c.lineTo(R.derX0(y1), y1);
      g.paint({ stroke: INK, lwWorld: 0.16, minLw: 0.9, alpha: y0 < 58 ? 0.45 : 1 }); g.paint({ stroke: band, lwWorld: 0.1, minLw: 0.5, alpha: y0 < 58 ? 0.45 : 1 });
      c.beginPath(); c.moveTo(R.derX0(y1), y1); c.lineTo(R.derX1(y1), y1); g.paint({ stroke: INK, lwWorld: 0.2, minLw: 1.1 }); g.paint({ stroke: band, lwWorld: 0.13, minLw: 0.6 });
      K.bar(g, [[R.derX0(y0), y0], [R.derX0(y1), y1]], 0.3, band); K.bar(g, [[R.derX1(y0), y0], [R.derX1(y1), y1]], 0.3, band);
    }
    // water table, crown block (seven sheaves, drawn in mech-drill.js), gin pole, aviation light
    g.rect(0.6, 100.8, 3.4, 0.35, { fill: C.steel, stroke: INK, lw: 'obj' }); K.railing(g, 0.5, 101.15, 4.1, 101.15, { color: C.yellow, h: 1.0, posts: 1.2 });
    g.rect(1.9, 100.45, 0.8, 0.35, { fill: M.timber.base, stroke: INK, lw: 'hair' });
    K.bar(g, [[1.0, 101.1], [2.3, 105.6], [3.6, 101.1]], 0.14, C.red); g.line(2.3, 105.6, 2.3, 106, { stroke: INK, lw: 'obj' }); g.circle(2.3, 106.1, 0.2, C.red);
    // floodlights
    [64, 80, 96].forEach(function (y) { g.rect(R.derX0(y) - 0.5, y, 0.5, 0.35, { fill: '#e9edf0', stroke: INK, lw: 'hair' }); g.rect(R.derX1(y), y, 0.5, 0.35, { fill: '#e9edf0', stroke: INK, lw: 'hair' }); });
    // caged ladder up the NW leg with rest platforms every 9 m
    if (g.px > 4) { K.ladder(g, R.derX0(52) + 0.5, 52, 78.5, { x1: R.derX0(78.5) + 0.5, color: C.yellow, w: 0.45 }); K.ladder(g, R.derX0(78.5) + 0.5, 78.5, 101, { x1: R.derX0(101) + 0.3, color: C.yellow, w: 0.45 });
      [61, 70, 87, 96].forEach(function (y) { g.rect(R.derX0(y) - 0.2, y, 1.4, 0.08, { fill: C.steel, stroke: INK, lw: 'hair' }); }); }
    // standpipe up the leg to the gooseneck at (-2.3, 69)
    K.pipe(g, [[-3.6, 52], [-3.6, 53.5], [-3.5, 55], [-2.25, 68.6], [-2.3, 69]], 0.16, { color: C.mud });
    // guide rail (twin beams) for the top drive
    g.line(3.25, 54, 3.25, 99, { stroke: C.steelSh, lwWorld: 0.14, minLw: 0.7 });
    // casing stabbing board folded at +64; vent line up the NE leg
    g.rect(R.derX1(64) - 1.6, 64.2, 1.6, 0.1, { fill: C.steel, stroke: INK, lw: 'hair' });
    g.polyline([[12.2, 48.5], [12.2, 50], [8.3, 52.6], [R.derX1(101) + 0.25, 101], [R.derX1(101) + 0.25, 104]], { stroke: '#6d7378', lwWorld: 0.12, minLw: 0.7 });
  });
  // setback: racked stands behind the cut (lighter), fingerboard and monkeyboard
  R.RACK = { x0: -3.0, n: 27, dx: 0.14 };
  S.back({ z: -25, name: 'monkeyboard', bbox: [-3.6, 77, 2, 82] }, function (g) {
    g.rect(-3.2, 81.4, 0.12, -2.9, C.galv); g.rect(-3.2, 78.5, 3.4, 3.0, { fill: '#b9bfbd', stroke: INK, lw: 'fine', alpha: 0.9 }); g.shade(-3.2, 78.5, 3.4, 0.5, 0.12);
    if (g.px > 8) { var c = g.ctx, x; c.beginPath(); for (x = -3.0; x < 0.2; x += 0.3) { c.moveTo(x, 78.5); c.lineTo(x, 81.5); } g.paint({ stroke: '#8d9596', lw: 'hair' }); }
    g.rect(-3.2, 77.95, 4.0, 0.1, { fill: C.steelSh, stroke: INK, lw: 'hair' });                                  // fingerboard
    g.rect(-2.6, 78.4, 4.0, 0.12, { fill: C.steel, stroke: INK, lw: 'fine' }); K.railing(g, -2.6, 78.52, 1.4, 78.52, { color: C.yellow, h: 1.0, posts: 1.3 });
    g.rect(-2.2, 78.52, 0.5, 0.4, { fill: C.yellowSh, stroke: INK, lw: 'hair' });                                 // air winch
  });
  // Geronimo line: the derrickman's escape slide wire
  S.back({ z: -24, name: 'geronimo line', minPx: 1.5 }, function (g) { g.line(-3.2, 79.5, -30, 43, { stroke: INK, lw: 'hair' }); g.rect(-30.2, 42, 0.4, 1.0, { fill: C.yellow, stroke: INK, lw: 'hair' }); });

  /* drill floor: wind walls (W and N), drawworks house shell, driller's cabin shell */
  S.back({ z: -27, name: 'drill floor back', bbox: [-9.2, 52, 13.2, 58.2] }, function (g) {
    g.rect(-9, 52, 22, 6, { fill: '#b7bfbf' }); K.corrugated(g, -9, 52, 22, 6, { color: '#b7bfbf', pitch: 0.4, dir: 'v' }); g.shade(-9, 57.2, 22, 0.8, 0.12);
    g.rect(-9, 52, 22, 0.1, '#6f797c'); g.rect(R.WELLX - 1.6, 52, 3.2, 0.12, '#3b4046');                   // non-slip matting round the rotary
    g.line(-9, 58, 13, 58, { stroke: INK, lw: 'obj' });
  });
  S.front({ z: 1, name: 'drill floor windwall W' }, function (g) { g.rect(-9.15, 52, 0.15, 6, CUT); });

  /* =========================== FLARE BOOM =========================== */
  S.back({ z: -22, name: 'flare boom', bbox: [45, 41, 108, 102] }, function (g) {
    var n = 26, i, a, b, c2, d, col;
    // back-stay A-frame and ties
    K.bar(g, [[45.6, 42], [47, 56], [48.4, 42]], 0.3, C.steel); g.line(47, 56, 78, 70.6, { stroke: INK, lwWorld: 0.12, minLw: 0.8 }); g.line(47, 56, 50, 46.5, { stroke: INK, lwWorld: 0.1, minLw: 0.6 });
    for (i = 0; i < n; i++) {
      a = R.flareLo(i / n); b = R.flareLo((i + 1) / n); c2 = R.flareUp(i / n); d = R.flareUp((i + 1) / n); col = (Math.floor(i / 3) % 2) ? C.white : C.boom;
      g.line(a[0], a[1], d[0], d[1], { stroke: INK, lwWorld: 0.2, minLw: 0.9 }); g.line(a[0], a[1], d[0], d[1], { stroke: col, lwWorld: 0.12, minLw: 0.45 });
      g.line(d[0], d[1], b[0], b[1], { stroke: INK, lwWorld: 0.2, minLw: 0.9 }); g.line(d[0], d[1], b[0], b[1], { stroke: col, lwWorld: 0.12, minLw: 0.45 });
      K.bar(g, [a, b], 0.34, col); K.bar(g, [c2, d], 0.34, col);
    }
    // HP (24 in) and LP (12 in) flare lines along the boom, caged walkway on the upper side
    var p0 = R.flareLo(0), p1 = R.flareLo(1), u0 = R.flareUp(0), u1 = R.flareUp(1);
    g.line(lerp(p0[0], u0[0], 0.45), lerp(p0[1], u0[1], 0.45), lerp(p1[0], u1[0], 0.5), lerp(p1[1], u1[1], 0.5), { stroke: INK, lwWorld: 0.7, minLw: 1.2 });
    g.line(lerp(p0[0], u0[0], 0.45), lerp(p0[1], u0[1], 0.45), lerp(p1[0], u1[0], 0.5), lerp(p1[1], u1[1], 0.5), { stroke: '#8f979c', lwWorld: 0.56, minLw: 0.7 });
    g.line(lerp(p0[0], u0[0], 0.75), lerp(p0[1], u0[1], 0.75), lerp(p1[0], u1[0], 0.8) - 2, lerp(p1[1], u1[1], 0.8) - 2, { stroke: '#7c858b', lwWorld: 0.3, minLw: 0.6 });
    if (g.px > 4) K.railing(g, u0[0], u0[1] + 0.2, u1[0] - 1, u1[1] - 0.8, { color: C.yellow, h: 1.0, posts: 2.4 });
    // tips: HP tip 3 m x 1.2 m pointing straight up; LP tip 2 m lower, inboard; three pilots
    g.rect(104.6, 97.4, 1.2, 3.0, { fill: '#55595c', stroke: INK, lw: 'obj' }); g.rect(104.5, 99.9, 1.4, 0.5, { fill: '#2f3236', stroke: INK, lw: 'fine' }); g.shade(105.3, 97.4, 0.5, 3.0, 0.25);
    g.rect(102.6, 96.0, 0.6, 2.4, { fill: '#55595c', stroke: INK, lw: 'fine' });
    [104.4, 106.0].forEach(function (x) { g.line(x, 98.6, x, 100.5, { stroke: INK, lw: 'fine' }); });
  });

  /* =========================== CRANE PEDESTALS + HOUSES (booms are dynamic: mech-top.js) =========================== */
  [R.WCRANE, R.ECRANE].forEach(function (cr, ci) {
    S.back({ z: -23, name: 'crane pedestal ' + ci, bbox: [cr.x - 4, 42, cr.x + 4, 73] }, function (g) {
      var x = cr.x;
      R.tube(g, x, 42, x, 61.6, 2.4, 2.4, C.yellow); g.rect(x - 1.7, 61.3, 3.4, 0.5, { fill: C.steelSh, stroke: INK, lw: 'obj' });
      if (g.px > 5) K.ladder(g, x + 1.0, 42, 61.4, { color: C.steel, w: 0.4 });
      // machinery house with the cab on the left front
      g.rrect(x - 1.6, 61.8, 5.0, 3.6, 0.2, { fill: C.boom, stroke: INK, lw: 'obj' }); g.shade(x + 2.4, 61.8, 1.0, 3.6, 0.2); g.shade(x - 1.6, 61.8, 5, 0.6, 0.15);
      g.rrect(x - 3.0, 62.2, 1.5, 2.3, 0.15, { fill: '#e9e4d2', stroke: INK, lw: 'obj' }); g.rect(x - 2.9, 63.1, 1.1, 1.2, { fill: '#9fc3d6', stroke: INK, lw: 'fine' });
      if (g.px > 8) { for (var k = 0; k < 5; k++) g.line(x + 0.2 + k * 0.5, 62.3, x + 0.2 + k * 0.5, 63.6, { stroke: INK, lw: 'hair' }); K.pipe(g, [[x + 2.8, 65.4], [x + 2.8, 66.6]], 0.2, { color: 'darkSteel' }); }
      // A-frame (gantry) to +72
      K.bar(g, [[x - 0.8, 65.4], [x + 1.2, 72], [x + 3.2, 65.4]], 0.22, C.boom); g.circle(x + 1.2, 72, 0.3, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    });
  });
  // boom-rest cradle for the west crane
  S.back({ z: -24, name: 'boom rest' }, function (g) { K.bar(g, [[-28.6, 42], [-28.6, 57.5]], 0.25, C.yellow); g.poly([-29.3, 58.3, -28.6, 57.5, -27.9, 58.3, -28.1, 58.3, -28.6, 57.8, -29.1, 58.3], { fill: C.yellowSh, stroke: INK, lw: 'fine' }); });

  /* =========================== EXHAUST STACKS, WHRU, FILTER HOUSE =========================== */
  function stack(g, x, y0, y1, od, col) {
    R.tube(g, x, y0, x, y1 - 1, od, od, col); g.poly([x - od / 2, y1 - 1, x + od / 2, y1 - 1, x + od / 2 + 0.5, y1 - 0.3, x - od / 2 + 0.2, y1], { fill: XS.col.shade(col, -0.25), stroke: INK, lw: 'fine' });
    for (var y = y0 + 4; y < y1 - 2; y += 4) g.line(x - od / 2, y, x + od / 2, y, { stroke: INK, lw: 'hair' });
  }
  S.back({ z: -24, name: 'power stacks + WHRU', bbox: [-28, 42, -16, 69] }, function (g) {
    R.behind(g, function () { stack(g, -22.6, 50, 67.4, 2.4, '#9ea6aa'); });
    stack(g, -20, 50, 68, 2.4, '#aab1b3');
    g.rect(-21.6, 43.5, 3.2, 6.5, { fill: '#b9c0c1', stroke: INK, lw: 'obj' }); g.shade(-19.2, 43.5, 0.8, 6.5, 0.2); g.poly([-21.6, 50, -18.4, 50, -18.9, 50.9, -21.1, 50.9], { fill: '#a9b0b2', stroke: INK, lw: 'fine' });
    if (g.px > 6) for (var k = 0; k < 9; k++) g.line(-21.3, 44.4 + k * 0.6, -18.7, 44.4 + k * 0.6, { stroke: '#8a4a2a', lw: 'fine' });
    g.rect(-21.2, 42, 0.3, 1.5, C.steel); g.rect(-19.1, 42, 0.3, 1.5, C.steel);
    // turbine air-inlet filter house with weather hoods
    g.rect(-27, 43, 4, 6, { fill: '#d5d9d6', stroke: INK, lw: 'obj' }); g.shade(-23.9, 43, 0.9, 6, 0.18);
    for (var j = 0; j < 4; j++) { g.poly([-27, 44 + j * 1.25, -27.7, 43.6 + j * 1.25, -27.7, 43.45 + j * 1.25, -27, 43.45 + j * 1.25], { fill: '#b9bfbd', stroke: INK, lw: 'fine' }); if (g.px > 6) g.rect(-26.7, 43.5 + j * 1.25, 2.6, 0.9, { fill: '#8e9a9c', stroke: INK, lw: 'hair' }); }
    g.rect(-26.6, 42, 0.3, 1, C.steel); g.rect(-23.7, 42, 0.3, 1, C.steel);
    g.text('G1 AIR INTAKE', -25, 48.5, { size: 0.3, minPx: 5, fill: INK, align: 'center' });
  });
  S.back({ z: -24, name: 'compressor stack', bbox: [46, 42, 50, 63] }, function (g) { stack(g, 48.2, 42, 62, 2.0, '#aab1b3'); });

  /* =========================== SHAKER HOUSE SHELL + MUD LOGGING UNIT =========================== */
  S.back({ z: -30, name: 'shaker house shell', bbox: [-16.2, 42, -8.9, 51] }, function (g) {
    K.room(g, -16, 42, 7, 5.3, { wall: '#c3c0ae', ceil: 0.5 }); R.escape(g, -16, -9, 42);
    // the logging unit: an orange-brown pressurised cabin on the roof
    g.rect(-15.6, 47.5, 6.2, 2.9, { fill: '#e6e2d2', stroke: INK, lw: 'obj' }); g.shade(-15.6, 50.0, 6.2, 0.4, 0.15);
    K.railing(g, -16, 47.5, -15.6, 47.5, { color: C.yellow, h: 1 });
  });
  S.front({ z: 1, name: 'logging unit cut' }, function (g) { g.rect(-15.7, 47.5, 0.12, 3.0, CUT); g.rect(-9.5, 49.6, 0.12, 0.9, CUT); g.rect(-15.7, 50.4, 6.32, 0.12, CUT); });

  /* =========================== LIFEBOATS (static: LB2 behind LB1, LB4 at the east end) =========================== */
  R.lifeboatEnd = function (g, x, y, a) {      // end-on TEMPSC: 3.6 m beam, 3.3 m high, keel at y
    g.push(); if (a != null && 'filter' in g.ctx) g.ctx.filter = 'saturate(0.6) contrast(0.6) brightness(1.12)';
    g.path(function (c) { c.moveTo(x, y); c.quadraticCurveTo(x - 1.9, y + 0.5, x - 1.8, y + 1.6); c.quadraticCurveTo(x - 1.6, y + 2.7, x - 0.5, y + 2.8); c.lineTo(x - 0.45, y + 3.3); c.lineTo(x + 0.45, y + 3.3); c.lineTo(x + 0.5, y + 2.8); c.quadraticCurveTo(x + 1.6, y + 2.7, x + 1.8, y + 1.6); c.quadraticCurveTo(x + 1.9, y + 0.5, x, y); c.closePath(); }, { fill: C.orange, stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(x, y); c.quadraticCurveTo(x + 1.9, y + 0.5, x + 1.8, y + 1.6); c.quadraticCurveTo(x + 1.6, y + 2.7, x + 0.5, y + 2.8); c.quadraticCurveTo(x + 1.3, y + 1.4, x, y); c.closePath(); }, { fill: 'rgba(22,35,58,0.18)' });
    g.line(x - 1.8, y + 1.6, x + 1.8, y + 1.6, { stroke: INK, lw: 'fine' }); g.rect(x - 0.35, y + 2.9, 0.7, 0.3, { fill: '#9fc3d6', stroke: INK, lw: 'hair' });
    if (g.px > 10) { g.rect(x - 1.2, y + 1.8, 0.4, 0.3, { fill: '#9fc3d6', stroke: INK, lw: 'hair' }); g.rect(x + 0.8, y + 1.8, 0.4, 0.3, { fill: '#9fc3d6', stroke: INK, lw: 'hair' }); g.line(x, y - 0.05, x, y + 0.4, { stroke: INK, lw: 'obj' }); }
    g.pop();
  };
  R.davit = function (g, xw, dir, yArm) {      // davit arm from the wall at xw reaching out dir (+1 east, -1 west)
    K.bar(g, [[xw, yArm - 2.2], [xw + dir * 1.2, yArm + 0.4], [xw + dir * 5.4, yArm + 0.2]], 0.3, C.yellow);
    g.circle(xw + dir * 4.9, yArm + 0.1, 0.28, { fill: C.steelSh, stroke: INK, lw: 'fine' });
  };
  R.LB1 = { x: -57.6, y: 25.2 }; R.LB4 = { x: 53.4, y: 25.2 };
  S.back({ z: -21, name: 'lifeboat 2 + davits W', bbox: [-60.6, 23, -53.6, 33] }, function (g) {
    R.lifeboatEnd(g, -56.7, 25.7, 0.55);
    R.davit(g, -54, -1, 31);
    g.rect(-56, 27.25, 2, 0.12, { fill: C.steel, stroke: INK, lw: 'fine' });                         // embarkation platform, level A2
    K.railing(g, -56, 27.37, -54.1, 27.37, { color: C.yellow, h: 1.0, posts: 1 });
    K.stairs(g, -56.4, 24, -55.0, 27.25, { color: C.steel });
    // round 3: the stair foot lands on a cantilevered walkway at A1 level (it used to end in mid-air), and the bulk-hose
    // station below it has its manifold and bracket, not just a red flag on the wall
    g.rect(-57.0, 23.85, 3.0, 0.15, { fill: C.steel, stroke: INK, lw: 'fine' }); K.railing(g, -57.0, 24, -56.3, 24, { color: C.yellow, h: 1.0, posts: 0.7 });
    K.bar(g, [[-54.1, 23.0], [-56.8, 23.85]], 0.12, C.steelSh);
    g.rect(-55.3, 24.1, 1.25, 0.45, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); [-55.1, -54.8, -54.5].forEach(function (x, k) { g.circle(x, 24.3, 0.1, { fill: ['#2c6fd0', '#7a5a3a', '#8f958f'][k], stroke: INK, lw: 'hair' }); });
    if (g.px > 20) g.text('HOSE STN', -54.68, 24.5, { size: 0.08, fill: INK, font: 'mono', align: 'center' });
  });
  S.back({ z: -21, name: 'lifeboat 4 + davits E', bbox: [50, 23, 56.5, 33] }, function (g) {
    R.davit(g, 50, 1, 31); g.line(54.9, 31.1, 53.4, 28.5, { stroke: INK, lw: 'fine' });
    R.lifeboatEnd(g, R.LB4.x, R.LB4.y);
    g.rect(50, 27.25, 1.8, 0.12, { fill: C.steel, stroke: INK, lw: 'fine' }); K.railing(g, 50.1, 27.37, 51.8, 27.37, { color: C.yellow, h: 1.0, posts: 0.9 });
    K.stairs(g, 50.2, 24, 51.6, 27.25, { color: C.steel }); g.rect(50, 23.75, 2.2, 0.25, { fill: C.steel, stroke: INK, lw: 'fine' });
  });

  /* upper-deck plate finish west + east */
  S.back({ z: -31, name: 'upper deck finish' }, function (g) {
    R.escape(g, -34, -16, 42); R.escape(g, 13, 50, 42);
    g.rect(-33, 42.09, 9, 0.08, M.timber.base);                                                       // timber-sheathed laydown
    K.railing(g, -34, 42, -16, 42, { color: C.yellow, h: 1.1, posts: 2 }); K.railing(g, 13, 42, 49.7, 42, { color: C.yellow, h: 1.1, posts: 2 });
  });
  S.floor('lb12', -56, -54.1, 27.37 - 0.12 + 0.12, { label: 'the lifeboat platform', wander: false });
});

/* round 3: red aviation obstruction lights (steady) on the derrick gin pole and the flare tip */
XS.part('oilrig', function (S) {
  S.fx({ z: 6, name: 'obstruction lights', bbox: [0, 95, 107, 107], minPx: 1.5 }, function (g, t) {
    [[2.3, 106.1], [105.2, 97.9]].forEach(function (p) { g.circle(p[0], p[1], Math.max(0.22, 2 / g.px), '#ff3a2a'); g.circle(p[0], p[1], Math.max(0.6, 5 / g.px), { fill: '#ff5a3a', alpha: 0.25 }); });
  });
});
