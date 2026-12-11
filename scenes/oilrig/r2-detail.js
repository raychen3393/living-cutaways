/* OILRIG part (round 2): filling the gaps the review found.
   - Z17 upper wellbay (+32 .. +41): wellbay hoist on its runway, a slickline job on slot 7 (lubricator up through the
     hatch deck, sheave, hay pulley, wireline unit on the mezzanine with its drum turning), deluge header, gas detectors,
     slot board, control-line bundles; three wireline crew.
   - Z10 goods lift in the stair core (stewards with provisions and laundry ride it between A1, A3, A5 and A8).
   - Z26 fire pump B in its H-60 box (behind), with its caisson.
   - Z13 / Z22 crane drivers in both cabs; Z13 skips; Z02 nav-aid cluster and sheltering songbirds; Z28 kittiwake nests. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, A = R.A, cs = R.cos, sin = Math.sin, cos = Math.cos, TAU = Math.PI * 2;
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); if (g.px * w > 6) g.shade(x + w * 0.72, y, w * 0.28, h, 0.14); }
  function label(g, s, x, y, sz, col) { if (g.px * sz > 4) g.text(s, x, y, { size: sz, fill: col || INK, font: 'mono', align: 'center' }); }

  /* =========================== Z17 UPPER WELLBAY =========================== */
  var SL = 6.9;                                   // slot 7: the slickline job
  S.back({ z: -29, name: 'Z17 upper wellbay', bbox: [-9, 32, 12, 41.2] }, function (g) {
    var i, px = g.px;
    // slot board on the back wall: name, service and status of every well
    var NAMES = ['WI-1', 'WI-2', 'P-7', 'P-5', 'P-9 drilling', 'P-3', 'P-2 wireline', 'GI-1'];
    R.COND.forEach(function (x, k) {
      g.rect(x - 0.95, 37.3, 1.9, 0.62, { fill: k === 4 ? '#f0c419' : k === 6 ? '#f3d8a0' : '#e8e6df', stroke: INK, lw: 'hair' });
      if (k === 6) { label(g, 'SLOT 7', x - 0.5, 37.74, 0.12); label(g, 'P-2', x - 0.5, 37.48, 0.12, '#2a3a4a'); label(g, 'WIRE', x + 0.48, 37.74, 0.09, '#2a3a4a'); label(g, 'LINE', x + 0.48, 37.5, 0.09, '#2a3a4a'); }
      else { label(g, 'SLOT ' + (k + 1), x, 37.74, 0.15); label(g, NAMES[k], x, 37.48, 0.12, k === 4 ? '#7a2f2a' : '#2a3a4a'); }
      if (px > 20) g.circle(x + 0.78, 37.8, 0.06, k === 4 || k === 6 ? '#e2b521' : '#36b35a');
    });
    // control-line bundles (hydraulic, to each tree's safety valves) running up from the wellhead panel
    K.pipe(g, [[-8.45, 29.8], [-8.45, 36.6], [11.6, 36.6]], 0.12, { color: '#2a2d33' });
    if (px > 12) R.COND.forEach(function (x) { g.line(x - 0.5, 36.6, x - 0.5, 31.4, { stroke: '#2a2d33', lw: 'hair' }); });
    // cable tray along the wall and a deluge header with open nozzles under the hatch deck
    g.rect(-8.8, 35.4, 20.6, 0.16, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); if (px > 14) { var c = g.ctx; c.beginPath(); for (var x = -8.6; x < 11.6; x += 0.5) { c.moveTo(x, 35.42); c.lineTo(x, 35.54); } g.paint({ stroke: '#2a2d33', lw: 'hair' }); }
    K.pipe(g, [[-8.8, 40.75], [11.8, 40.75]], 0.16, { color: C.fire, flanges: px > 10, every: 4 });
    // gas detectors (yellow heads) and flame detectors, an escape sign, a fire point
    [-6.0, 0.8, 8.2].forEach(function (x) { g.rect(x - 0.1, 39.6, 0.2, 0.28, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.rect(x - 0.05, 39.45, 0.1, 0.15, '#2a2d33'); });
    [-3.4, 5.6].forEach(function (x) { g.rect(x - 0.12, 39.9, 0.24, 0.2, { fill: '#c9cfd2', stroke: INK, lw: 'hair' }); g.circle(x, 39.86, 0.07, '#c8372b'); });
    if (px > 16) { g.rect(-8.6, 34.0, 0.7, 0.35, { fill: '#2f8a4a', stroke: INK, lw: 'hair' }); label(g, 'EXIT >', -8.25, 34.1, 0.1, '#ffffff'); g.rect(11.0, 32.3, 0.5, 1.0, { fill: C.fire, stroke: INK, lw: 'hair' }); g.circle(11.25, 32.9, 0.18, { fill: '#9c2219', stroke: INK, lw: 'hair' }); }
    // wellbay hoist runway (10 t) under the hatch deck
    K.ibeam(g, -8.8, 40.35, 11.8, 40.35, 0.3, { color: C.yellow });
    if (px > 10) label(g, 'SWL 10 t', -6.5, 40.2, 0.13);
    // round 4: the upper wall: chain-block trolley parked on the runway, a valve-key rack, a second cable tray, a tree-cap stand
    g.rect(-2.6, 39.95, 0.9, 0.25, { fill: C.yellowSh, stroke: INK, lw: 'hair' }); g.circle(-2.4, 40.2, 0.07, INK); g.circle(-1.9, 40.2, 0.07, INK);
    g.rect(-2.4, 39.35, 0.5, 0.6, { fill: '#c8372b', stroke: INK, lw: 'hair' }); g.line(-2.25, 39.35, -2.25, 38.3, { stroke: '#5a5f66', lw: 'fine' }); g.line(-2.05, 39.35, -2.05, 38.6, { stroke: '#5a5f66', lw: 'fine' });
    g.rect(-2.38, 38.0, 0.26, 0.3, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.path(function (c) { c.arc(-2.25, 37.92, 0.1, 0, Math.PI * 1.6); }, { stroke: INK, lw: 'fine' });
    g.rect(-7.6, 38.25, 1.9, 1.0, { fill: '#e8e6df', stroke: INK, lw: 'hair' }); for (i = 0; i < 6; i++) { var kx = -7.4 + i * 0.3; g.line(kx, 39.1, kx, 38.4, { stroke: '#3a3f46', lw: 'fine' }); g.line(kx - 0.1, 39.1, kx + 0.1, 39.1, { stroke: '#3a3f46', lw: 'fine' }); }
    if (px > 14) label(g, 'VALVE KEYS', -6.65, 39.38, 0.1);
    g.rect(1.0, 39.0, 10.6, 0.12, { fill: '#9aa3a8', stroke: INK, lw: 'hair' });
    g.rect(9.6, 38.1, 1.2, 0.08, C.steelSh); g.rect(9.8, 38.18, 0.8, 0.45, { fill: '#2c5fa8', stroke: INK, lw: 'hair' }); if (px > 14) label(g, 'SPARE CAP', 10.2, 38.75, 0.09);
    // slot 7 slickline rig-up: wireline valve (pressure-control BOP) on the tree cap, 9 m lubricator, stuffing box
    g.rect(SL - 0.32, 29.6, 0.64, 0.6, { fill: '#b5261e', stroke: INK, lw: 'fine' }); g.rect(SL - 0.5, 29.75, 0.18, 0.3, '#7a1d16'); g.rect(SL + 0.32, 29.75, 0.18, 0.3, '#7a1d16');
    K.pipe(g, [[SL, 30.2], [SL, 39.0]], 0.2, { color: '#c9cfd2', flanges: true, every: 3 });
    g.rect(SL - 0.18, 39.0, 0.36, 0.55, { fill: '#5a5f66', stroke: INK, lw: 'fine' });                             // stuffing box + grease head
    if (px > 18) { K.pipe(g, [[SL + 0.18, 39.3], [SL + 0.9, 39.3], [SL + 0.9, 32.0]], 0.04, { color: '#2a2d33' }); g.text('LUBRICATOR', SL - 0.3, 34.5, { size: 0.13, fill: INK, font: 'mono', rot: Math.PI / 2 }); }
    // hay pulley chained to the tree, wireline unit + power pack on the mezzanine east end
    g.circle(SL + 0.55, 30.6, 0.16, { fill: '#9aa3a8', stroke: INK, lw: 'fine' });
    box(g, 8.3, 32, 2.4, 1.5, '#d5552b'); g.rect(8.45, 32.9, 0.8, 0.45, { fill: '#9fc3d6', stroke: INK, lw: 'hair' });  // operator's cab on the skid
    box(g, 10.8, 32, 0.95, 1.2, '#2f5a3e');                                                                          // diesel-hydraulic power pack (zone II)
    if (px > 14) { g.rect(10.95, 33.2, 0.12, 0.6, '#3a3f46'); K.gauge(g, 8.7, 32.55, 0.13, 0.55, {}); label(g, '0.108 in', 9.5, 32.2, 0.08, '#f3f1ea'); }
  });
  // moving: hoist trolley (parked over slot 7, holding the lubricator), the sheave, the drum, the wire
  S.mid({ z: 30, name: 'Z17 wireline moving', bbox: [5, 29.5, 12, 41], minPx: 4 }, function (g, t) {
    var run = XS.osc(t, 90, -1, 1), dir = run > 0 ? 1 : -1, sp = Math.abs(run) > 0.15 ? dir : 0;        // the tool string runs in and pulls out
    var hx = SL, hy = 39.9;
    g.rect(hx - 0.45, 40.0, 0.9, 0.3, { fill: '#e2b521', stroke: INK, lw: 'fine' }); g.line(hx, 40.0, hx, 39.85, { stroke: INK, lw: 'fine' });
    // sheave hung off the hoist hook
    g.circle(hx + 0.24, 39.75, 0.22, { fill: '#9aa3a8', stroke: INK, lw: 'fine' });
    var a = S.t * 3 * sp; g.line(hx + 0.24 - 0.2 * cos(a), 39.75 - 0.2 * sin(a), hx + 0.24 + 0.2 * cos(a), 39.75 + 0.2 * sin(a), { stroke: INK, lw: 'hair' });
    // wire: stuffing box -> over the sheave -> down to the hay pulley -> across to the drum
    var dr = [9.7, 33.0];
    g.polyline([[hx, 39.55], [hx, 39.97], [hx + 0.46, 39.75], [hx + 0.62, 30.6], [dr[0] - 0.3, dr[1] - 0.25]], { stroke: '#3a3f46', lw: 'hair' });
    if (g.px > 20 && sp) K.pipeFlow(g, [[hx + 0.62, 30.6], [hx + 0.46, 39.75]], { speed: -0.8 * dir, color: '#f3f1ea', size: 0.025, dash: 0.12, gap: 0.5 });
    K.winch(g, dr[0], dr[1], 0.36, -S.t * 2.2 * sp, { color: 'steel' });
    // depth counter on the cab
    if (g.px > 30) { var depth = 1450 + 620 * (run + 1); g.rect(8.45, 32.45, 0.7, 0.18, '#14181d'); g.text(Math.round(depth) + ' m', 8.8, 32.53, { size: 0.09, fill: '#5fe08a', font: 'mono', align: 'center' }); }
  });
  S.person({ name: 'Ally Gibb', role: 'Slickline operator', costume: cs('CN', 801, { top: '#2c5fa8', bottom: '#2c5fa8', garmentColor: '#2c5fa8' }), at: [8.9, 32], pose: 'lever', facing: -1, z: 52,
    note: function (t) { var r = XS.osc(t, 90, -1, 1); return r > 0.15 ? 'Running the gauge-cutter down P-2 on 0.108-inch wire, watching the weight and the depth counter' : r < -0.15 ? 'Pulling out of hole at 60 m a minute' : 'Holding at depth: jarring to free the tool string'; } });
  S.person({ role: 'Slickline assistant', costume: cs('CN', 802, { top: '#2c5fa8', bottom: '#2c5fa8', garmentColor: '#2c5fa8' }), at: [7.6, 32], pose: 'lookout', facing: -1, note: 'Watching the wire at the hay pulley: a kink here would snap it' });
  S.person({ role: 'Production technician (well services)', costume: cs('PR', 803), at: [7.8, 28.2], pose: 'inspect', facing: -1, note: 'At P-2\'s tree, holding the swab valve open for the wireline job under the permit' });

  /* =========================== Z10 GOODS LIFT in the stair core =========================== */
  var LX = -36.0, LW = 1.2;
  S.back({ z: -39, name: 'Z10 goods-lift shaft', bbox: [-36.7, 24, -35.3, 52] }, function (g) {
    g.ctx.globalAlpha = 0.5; g.rect(LX - LW / 2 - 0.08, 24, LW + 0.16, 27.4, '#9a9686'); g.ctx.globalAlpha = 1;
    for (var i = 1; i <= 8; i += (i === 1 ? 2 : i === 3 ? 2 : 3)) { g.rect(LX - 0.55, A[i], 1.1, 2.1, { fill: '#b9b4a2', stroke: INK, lw: 'hair', alpha: 0.8 }); }
    g.line(LX - LW / 2, 24, LX - LW / 2, 51.4, { stroke: '#7f8a8f', lw: 'hair' }); g.line(LX + LW / 2, 24, LX + LW / 2, 51.4, { stroke: '#7f8a8f', lw: 'hair' });
    g.rect(LX - 0.7, 51.0, 1.4, 0.4, { fill: C.steelSh, stroke: INK, lw: 'hair' });
  });
  var GL = S.lift({ id: 'goods', x: LX, w: LW, h: 2.1, floors: ['core1', 'core3', 'core5', 'core8'], speed: 1.0, side: -1, capacity: 2, patrol: true, patrolWait: 9, top: 51.2,
    draw: function (g, L) { g.ctx.globalAlpha = 0.72; K.liftCar(g, L.x, L.y, LW, 2.1, { color: '#c9ced1', door: L.door, top: 51.2, style: 'cage' }); g.ctx.globalAlpha = 1;
      if (g.px > 12) { g.rect(L.x - 0.35, L.y, 0.7, 0.95, { fill: '#d8dcda', stroke: INK, lw: 'hair', alpha: 0.85 }); g.line(L.x - 0.35, L.y + 0.5, L.x + 0.35, L.y + 0.5, { stroke: INK, lw: 'hair' }); } } });
  S.wander({ n: 2, floors: ['A1', 'A3', 'A8'], muster: false, tag: 'goods', seed: 71, roam: 0.9, speed: [0.9, 1.1], idle: [4, 10], carry: 'crate', pois: false,
    costume: function (i) { return cs('ST', 840 + i); }, role: 'Steward (stores run)', notes: ['Taking frozen stores from the provisions room up to the galley', 'Bringing clean bed linen up for the cabins', 'Waiting for the goods lift'] });

  /* =========================== Z26 FIRE PUMP B (behind) =========================== */
  // Round 3: drawn opaque, in front of the closed-drain vessels and the pipe rack: an H-60 box cut open to show the
  // red diesel skid, right-angle gearbox, its day tank and the line shaft going down the caisson to the pump in the sea.
  S.back({ z: -6, name: 'Z26 fire pump B', bbox: [43.6, 21.5, 49.3, 28] }, function (g) {
    var i;
    g.rect(43.9, 24, 5.2, 3.5, { fill: '#d9d4c6', stroke: INK, lw: 'obj' }); g.rect(44.05, 24, 4.9, 3.3, '#ece6d6');
    g.rect(43.9, 27.3, 5.2, 0.2, { cut: 'insulation' }); g.rect(43.9, 24, 0.15, 3.3, { cut: 'insulation' }); g.rect(48.95, 24, 0.15, 3.3, { cut: 'insulation' });
    g.rect(44.15, 24, 3.4, 0.22, { fill: C.steelSh, stroke: INK, lw: 'hair' });                                                 // skid
    box(g, 44.3, 24.22, 2.3, 1.45, '#b8372b'); for (i = 0; i < 6; i++) g.rect(44.38 + i * 0.36, 25.67, 0.3, 0.26, { fill: '#9c2f25', stroke: INK, lw: 'hair' });   // diesel + rocker covers
    box(g, 46.65, 24.4, 0.75, 0.95, '#5d6b74');                                                                                   // right-angle gearbox
    g.rect(46.95, 24.0, 0.18, 0.4, '#3a3f46');
    g.rect(44.3, 26.3, 1.4, 0.75, { fill: '#8a6a3c', stroke: INK, lw: 'hair' }); if (g.px > 14) label(g, 'DAY TANK', 45.0, 26.67, 0.12, '#f3f1ea');
    g.rect(47.6, 24.2, 0.6, 1.1, { fill: '#c3c9cc', stroke: INK, lw: 'hair' });                                                  // radiator
    g.rect(48.25, 24, 0.7, 2.05, { fill: C.fire, stroke: INK, lw: 'fine' });                                                     // door
    K.pipe(g, [[44.4, 25.9], [44.1, 25.9], [44.1, 27.6]], 0.14, { color: '#5a5f66' });                                            // exhaust
    if (g.px > 14) { label(g, 'FIRE PUMP B', 47.0, 27.05, 0.15, '#6a1d16'); label(g, 'H-60  AUTO', 47.0, 26.85, 0.1, '#6a1d16'); g.circle(47.6, 26.3, 0.06, '#36d35a'); }
    // caisson + line shaft down to the sea
    g.rect(46.75, 21.6, 0.55, 2.4, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); if (g.px > 10) g.line(47.03, 24.0, 47.03, 21.6, { stroke: '#3a3f46', lw: 'fine', dash: [3, 2] });
    K.pipe(g, [[45.5, 24.0], [45.5, 22.4]], 0.4, { color: C.fire });
  });

  /* =========================== crane drivers in the cabs =========================== */
  [[R.WCRANE, 'Iain Dow', 'Watching the supply boat heave: he lifts only as the deck rises, so the load never snatches'], [R.ECRANE, 'Pete Sinclair', 'Laying 9 5/8-inch casing joints on rack B for the next hole section']].forEach(function (q, k) {
    var x = q[0].x;
    S.person({ name: q[1], role: 'Crane operator', costume: cs('DK', 860 + k, { hat: 'none' }), at: [x - 2.2, 62.6], pose: "sit+type", facing: -1, scale: 0.92, z: 30, note: q[2] });
    S.front({ z: 4, name: 'crane cab front ' + k, bbox: [x - 3.1, 62.1, x - 1.4, 63.2] }, function (g) { g.rect(x - 3.0, 62.2, 1.5, 0.9, { fill: '#e9e4d2', stroke: INK, lw: 'obj' }); g.shade(x - 1.9, 62.2, 0.4, 0.9, 0.12); });
  });

  /* =========================== Z13 skips, Z02 nav-aids + songbirds, Z28 kittiwakes =========================== */
  S.back({ z: -21, name: 'Z13 skips', bbox: [-24.2, 42, -21.8, 44] }, function (g) {
    g.poly([-24.1, 42, -21.9, 42, -21.7, 43.25, -24.3, 43.25], { fill: '#2f6b4a', stroke: INK, lw: 'fine' }); g.shade(-22.6, 42, 0.8, 1.25, 0.14);
    if (g.px > 10) { g.path(function (c) { c.moveTo(-24.2, 43.25); c.quadraticCurveTo(-23, 43.8, -21.8, 43.25); }, { fill: '#8a8f7a', stroke: INK, lw: 'hair' }); label(g, 'GENERAL WASTE', -23.0, 42.6, 0.12, '#f3f1ea'); }
  });
  S.back({ z: -19, name: 'Z02 nav-aid cluster', bbox: [-54.2, 52, -51.4, 55.4] }, function (g) {
    g.rect(-53.9, 52, 0.12, 2.6, C.steel); g.rect(-54.1, 54.6, 0.55, 0.42, { fill: '#f3f1ea', stroke: INK, lw: 'fine' }); g.rect(-54.05, 55.02, 0.45, 0.12, C.steelSh);       // main nav light (Morse U)
    g.rrect(-53.2, 52.4, 0.8, 0.5, 0.2, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); g.poly([-52.4, 52.55, -51.7, 52.4, -51.7, 53.0, -52.4, 52.75], { fill: '#9aa3a8', stroke: INK, lw: 'hair' });  // fog horn
    if (g.px > 20) label(g, 'U', -53.82, 54.75, 0.16, '#2a3a4a');
  });
  S.fx({ z: 2, name: 'Z02 nav light', bbox: [-54.4, 54.4, -53.2, 55.4], minPx: 4 }, function (g, t) {        // Morse U: . . -   every 15 s
    var k = t % 15, on = (k < 0.5) || (k > 1.0 && k < 1.5) || (k > 2.0 && k < 3.5);
    if (on) { g.circle(-53.82, 54.82, 0.16, '#fff8d0'); g.circle(-53.82, 54.82, 0.5, { fill: '#fff6b0', alpha: 0.25 }); }
  });
  // migrant songbirds sheltering in the lee (east side) of an HVAC intake housing; one hops
  S.mid({ z: 40, name: 'Z02 songbirds', bbox: [-39.6, 52, -37.4, 52.6], minPx: 30 }, function (g, t) {
    var B = [[-39.3, 0], [-39.0, 1], [-38.75, 0], [-38.3, 2]];
    B.forEach(function (b, i) { var hop = i === 3 ? Math.max(0, sin(t * 2.3)) * 0.12 : 0, x = b[0] + (i === 3 ? 0.05 * sin(t * 0.7) : 0);
      g.ellipse(x, 52.08 + hop, 0.07, 0.05, b[1] === 2 ? '#8a5a3a' : '#7a8a4a'); g.circle(x + 0.06, 52.12 + hop, 0.03, b[1] === 2 ? '#8a5a3a' : '#7a8a4a');
      if (b[1] === 0) g.rect(x + 0.05, 52.14 + hop, 0.03, 0.015, '#f0c419'); g.line(x - 0.05, 52.08 + hop, x - 0.11, 52.1 + hop, { stroke: '#4a3a2a', lw: 'hair' }); });
  });
  S.hotspot({ x: -38.9, y: 52.3, minPx: 30, title: 'Tired migrants', text: 'In September, goldcrests and redwings crossing from Scandinavia drop on to platforms to rest in the lee of anything warm. A goldcrest weighs about 5 grams, as much as a sheet of paper.' });
  // kittiwake nests on the beam flanges under the cellar deck, birds coming and going
  S.back({ z: -17, name: 'Z28 kittiwake nests', bbox: [19.5, 21.6, 28.5, 22.6], minPx: 6 }, function (g) {
    for (var i = 0; i < 9; i++) { var x = 20 + i * 0.95; g.ellipse(x, 21.75, 0.2, 0.07, '#8a7a5a'); if (g.px > 16) g.line(x - 0.25, 21.66, x + 0.25, 21.66, { stroke: '#f3f1ea', lw: 'hair', alpha: 0.8 }); }
    g.rect(19.6, 21.55, 8.8, 0.06, { fill: '#f3f1ea', alpha: 0.5 });                                                     // guano streak on the flange
  });
  S.mid({ z: 35, name: 'Z28 kittiwakes', bbox: [18, 14, 32, 22.8], minPx: 6 }, function (g, t) {
    var flare = S.actionRunning('flare') && S.actionTime('flare') < 20;
    for (var i = 0; i < 9; i++) {
      var x = 20 + i * 0.95, out = flare || ((t * 0.07 + XS.hash(i, 9)) % 1) > 0.72;
      if (!out) { g.ellipse(x, 21.86, 0.14, 0.08, '#f3f1ea'); g.circle(x + (i % 2 ? 0.1 : -0.1), 21.94, 0.05, '#f3f1ea'); g.rect(x + (i % 2 ? -0.16 : 0.08), 21.84, 0.08, 0.04, '#5a5f66'); }
      else { var k = (t * 0.6 + i) % 1, bx = x + 4 * sin(t * 0.5 + i), by = 18.5 + 2.4 * sin(t * 0.8 + i * 1.7); K.bird(g, bx, by, 0.5, { facing: cos(t * 0.5 + i) > 0 ? 1 : -1, phase: t * 6 + i }); }
    }
  });
});
