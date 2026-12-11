/* TYPHOON part — the starboard power plant in plate A-A and the stern (dossier §3 Z25-Z29, M4 reactor, M5 steam,
   M6 propulsion, M3 stern planes/rudder, towed array, buoy hangars).  GENERIC PWR SCHEMATIC: the real internal
   arrangement of the OK-650 is not public.  Reads S.state: power rods rpm sh turb quiet sternTilt rud buoy. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, cs = T.cos, sin = Math.sin, cos = Math.cos, TAU = XS.TAU, clamp = XS.clamp;
  var D1 = T.D1, D2 = T.D2, D3 = T.D3, AX = T.AX;
  var hair = function (c) { return { fill: c, stroke: INK, lw: 'hair' }; };
  var st = function () { return S.state; };
  var steamSt = function (d) { return { color: C.steam, lagging: true }; };

  /* ============================ Z25 reactor compartment ============================ */
  S.back({ z: -30, name: 'reactor plant', bbox: [100, 1.3, 113, 9.9] }, function (g) {
    var c = g.ctx, i;
    /* biological shield (hatched), water shield tank, vessel */
    g.rect(103.9, 1.9, 5.2, 5.2, { cut: 'concrete', lw: 'fine' }); g.rect(104.6, 2.1, 3.8, 4.95, hair('#9fd0e0'));
    g.rrect(105.4, 2.3, 2.2, 4.6, 1.0, F('#8c96a0', 'obj')); g.light(105.55, 4.6, 0.4, 2.0, 0.25); g.shade(107.1, 2.5, 0.4, 4.2, 0.18);
    /* steam generators, coolant pumps, pressuriser, emergency cooling tank */
    [103.0, 110.0].forEach(function (x) { g.rrect(x - 0.65, 3.0, 1.3, 3.6, 0.6, F('#b0b6bc', 'obj')); g.light(x - 0.55, 4.0, 0.25, 2.2, 0.25); if (g.px > 18) for (i = 0; i < 6; i++) g.line(x - 0.45, 3.4 + i * 0.45, x + 0.45, 3.4 + i * 0.45, { stroke: '#7a8690', lw: 'hair' }); g.rect(x + 0.66, 3.6, 0.08, 2.2, hair('#e9eef0')); });
    [104.3, 108.7].forEach(function (x) { g.rrect(x - 0.4, 2.2, 0.8, 1.8, 0.2, F('#6f7f88', 'fine')); g.rect(x - 0.3, 3.6, 0.6, 0.4, hair('#3f7a4a')); });
    g.rrect(111.05, 3.8, 0.7, 2.6, 0.32, F('#b0b6bc', 'fine')); if (g.px > 20) { g.rect(111.32, 4.2, 0.16, 1.8, hair('#e9eef0')); g.rect(111.34, 4.2, 0.12, 1.2, '#6aa6c6'); }
    g.rrect(101.0, 4.6, 1.6, 2.2, 0.5, F('#9fb0a8', 'fine')); g.rect(100.2, 1.35, 12.6, 0.6, hair('#59616e'));
    /* primary pipes (lagged): hot legs orange, cold legs violet */
    K.pipe(g, [[107.6, 5.6], [109.2, 5.6], [109.2, 6.2], [109.35, 6.2]], 0.35, { color: C.hot }); K.pipe(g, [[105.4, 5.6], [103.8, 5.6], [103.8, 6.2], [103.65, 6.2]], 0.35, { color: C.hot });
    K.pipe(g, [[110.0, 3.0], [110.0, 2.7], [108.7, 2.7], [108.7, 3.1], [107.6, 3.1]], 0.35, { color: C.cold }); K.pipe(g, [[103.0, 3.0], [103.0, 2.7], [104.3, 2.7], [104.3, 3.1], [105.4, 3.1]], 0.35, { color: C.cold });
    /* secondary: feed (blue-grey) in at y 3.2, steam out of the tops to the header y 6.9 */
    K.pipe(g, [[112.9, 2.4], [111.0, 2.4], [110.7, 3.2]], 0.16, { color: C.fresh }); K.pipe(g, [[102.0, 2.4], [102.35, 3.2]], 0.16, { color: C.fresh });
    K.pipe(g, [[103.0, 6.6], [103.0, 6.9], [112.95, 6.9]], 0.3, { color: C.steam }); K.pipe(g, [[110.0, 6.6], [110.0, 6.9]], 0.3, { color: C.steam });
    if (g.px > 14) for (i = 0; i < 5; i++) g.rect(104 + i * 2, 6.82, 0.08, 0.16, C.steamBand);
    K.valve(g, 112.4, 6.9, 0.25, { type: 'wheel', color: 'red' });
    /* the passage above: trefoils, dosimeter stations, access plug, viewing port, log desk */
    for (i = 0; i < 4; i++) { var tx = [102.2, 104.6, 107.1, 109.9][i]; g.poly([tx - 0.18, 8.75, tx + 0.18, 8.75, tx, 9.06], hair('#f2d33a')); if (g.px > 22) g.circle(tx, 8.86, 0.04, INK); }
    if (g.px > 14) for (i = 0; i < 3; i++) g.rect(103.6 + i * 2.9, 8.1, 0.25, 0.35, hair('#d9dcd6'));
    g.rect(104.5, 7.6, 4, 0.3, F('#8c96a0', 'fine')); if (g.px > 18) for (i = 0; i < 9; i++) g.circle(104.7 + i * 0.45, 7.75, 0.04, INK);
    g.rect(109.25, 7.58, 0.5, 0.06, '#9fd0e0'); K.table(g, 100.4, D1, 0.9, { h: 0.75, color: '#8c96a0', items: 'papers' });
  });
  S.mid({ z: 10, name: 'reactor loop', bbox: [101.5, 2.0, 113, 7.3] }, function (g, t) {
    var s = S.state, pw = s.power, flow = s.quiet > 0.5 ? 0.25 : 1, sp = 1.2 * (0.3 + pw) * flow;
    /* core glow: two flat tones only */
    g.rect(105.6, 2.9, 1.8, 1.6, pw > 0.5 ? '#f2a23a' : '#d9883a'); if (g.px > 20) { var c = g.ctx; c.beginPath(); for (var x = 105.75; x < 107.4; x += 0.15) { c.moveTo(x, 2.9); c.lineTo(x, 4.5); } g.paint({ stroke: '#9a5a2a', lw: 'hair' }); }
    var rt = 6.9 - 0.5 + s.rods * 1.0; for (var i = 0; i < 8; i++) { var rx = 105.7 + i * 0.23; g.line(rx, 4.5 - (1 - s.rods) * 0.9, rx, rt, { stroke: '#2a2d33', lw: 1.3 }); }
    g.rect(105.6, rt - 0.02, 1.8, 0.1, hair('#5a6170'));
    K.pipeFlow(g, [[107.6, 5.6], [109.2, 5.6], [109.2, 6.2]], { speed: sp, color: '#ffe0b0', size: 0.12 }); K.pipeFlow(g, [[105.4, 5.6], [103.8, 5.6], [103.8, 6.2]], { speed: sp, color: '#ffe0b0', size: 0.12 });
    K.pipeFlow(g, [[110.0, 2.7], [108.7, 2.7], [108.7, 3.1], [107.6, 3.1]], { speed: sp, color: '#e0d8ff', size: 0.12 }); K.pipeFlow(g, [[103.0, 2.7], [104.3, 2.7], [104.3, 3.1], [105.4, 3.1]], { speed: sp, color: '#e0d8ff', size: 0.12 });
    var on = s.turb > 0.5 ? 1 : 0.15; K.pipeFlow(g, [[103.0, 6.9], [112.95, 6.9]], { speed: 3 * on, color: '#ffffff', size: 0.1 });
    [104.3, 108.7].forEach(function (x) { var a = s.quiet > 0.5 ? t * 0.6 : t * TAU * 3; g.line(x - 0.12 * cos(a), 3.8 - 0.12 * sin(a) * 0.3, x + 0.12 * cos(a), 3.8 + 0.12 * sin(a) * 0.3, { stroke: '#e9eef0', lw: 1.5 }); });
    if (g.px > 16) [103.0, 110.0].forEach(function (x) { for (var k = 0; k < 3; k++) { var u = (t * 0.6 + k / 3) % 1; g.circle(x + 0.7, 3.7 + u * 2.0, 0.03, '#ffffff'); } });
  });
  S.person({ name: 'Starshina Mukhin', role: 'Reactor-compartment watch', costume: cs.white(190), at: function (t) { var u = XS.pingpong(t / 40, 1); return [100.6 + u * 9.2, D1]; }, facing: function (t) { return Math.floor(t / 20) % 2 ? -1 : 1; }, pose: function (t) { return { pose: 'walk', u: XS.pingpong(t / 40, 1) * 9.2 / 0.75 }; }, prop: 'phone', note: 'Walking the shielded passage with a hand dosimeter. Nobody lingers here.' });
  S.person({ name: 'Michman Rudenko', role: 'Dosimetrist', costume: cs.white(191), at: [101.45, D1], facing: -1, pose: 'sit+write', note: 'Logging every man\'s pencil dosimeter as he passes door 100' });

  /* ============================ Z26 turbine compartment ============================ */
  S.back({ z: -30, name: 'turbine plant', bbox: [113, 1.3, 131, 9.9] }, function (g) {
    var i, c = g.ctx;
    /* raft on rubber mounts */
    g.rect(114.4, 4.2, 12, 0.3, F('#4a5a52', 'fine')); for (i = 0; i < 12; i++) g.ellipse(114.9 + i, 4.1, 0.16, 0.12, '#1a1c22');
    /* condenser under the LP turbine, scoop pipes */
    g.rrect(117.5, 1.7, 5, 2.4, 1.1, F('#a0aab0', 'obj')); if (g.px > 14) { g.circle(117.9, 2.9, 0.9, hair('#8c96a0')); for (i = 0; i < 18; i++) g.circle(117.9 + 0.6 * cos(i * 2.4) * Math.sqrt(i / 18), 2.9 + 0.6 * sin(i * 2.4) * Math.sqrt(i / 18), 0.04, INK); }
    K.pipe(g, [[116.5, 1.25], [116.5, 2.2], [117.5, 2.6]], 0.5, { color: C.seaPipe }); K.pipe(g, [[122.5, 2.6], [123, 2.0], [123, 1.25]], 0.5, { color: C.seaPipe });
    K.pump(g, 116.0, 2.2, 0.3, { color: '#3f7a4a' }); K.pump(g, 124.2, 2.0, 0.25, { color: '#5a6a8a' }); K.pump(g, 126.0, 2.2, 0.28, { color: '#5a6a8a' });
    K.pipe(g, [[126.0, 2.45], [126.0, 2.4], [113.1, 2.4]], 0.14, { color: C.fresh });
    K.tank(g, 126.3, 1.45, 1.7, 1.1, { color: C.oil, level: 0.6, liquid: C.oil }); g.rect(128.3, 2.6, 0.5, 0.7, hair('#8c96a0'));
    /* steam chest, manoeuvring valve, gearbox casing, coupling, steam lines */
    g.rect(114.8, 5.2, 1.0, 2.0, F('#b0b6bc', 'fine')); K.pipe(g, [[113.05, 6.9], [114.8, 6.9]], 0.3, { color: C.steam });
    g.rect(122.0, 4.7, 3.5, 3.2, F('#7a8a84', 'obj'));
    /* D1 control station + TG No.1 */
    K.console(g, 113.7, D1, 3.6, 1.3, { color: '#5a6a68' }); [114.2, 115.4, 116.6].forEach(function (x) { K.chair(g, x, D1, { type: 'office', facing: -1 }); });
    K.panel(g, 113.4, 8.95, 3.8, 0.62, { color: '#cfd3cf' });
    K.turbine(g, 126.3, 7.95, 1.6, 0.9, { stages: 4 }); g.rect(128.0, 8.1, 0.6, 0.7, F('#7a8a84', 'fine')); K.generator(g, 128.8, 7.95, 1.8, 1.25, { color: '#3f7a5a' });
    K.pipe(g, [[113.1, 9.78], [126.8, 9.78], [126.8, 8.85]], 0.18, { color: C.steam }); g.line(125.8, 9.85, 130.8, 9.85, { stroke: '#5a6170', lw: 'obj' });
    if (g.px > 16) { g.rect(119.4, 9.6, 0.25, 0.25, hair('#5a6170')); }
  });
  /* turbine casings seen in section: lower half-casing solid with its bolted horizontal joint, upper half cut away to show
     the rotor and its blade rows (rows grow toward the exhaust). The LP set is double-flow: steam enters in the middle,
     flows out to both ends and down through the exhaust neck into the condenser. Blade tips tick past as the rotor turns. */
  function casing(g, x0, x1, r0, r1, rows, ang, dbl) {
    var y = AX, i, c = g.ctx, rr = function (x) { var u = (x - x0) / (x1 - x0); return dbl ? r0 * (0.72 + 0.28 * Math.abs(u * 2 - 1)) : r0 + (r1 - r0) * u; };
    var R = function (x) { return (dbl ? r0 : rr(x)) + 0.12; };
    g.path(function (c) { c.moveTo(x0, y); c.lineTo(x0, y - R(x0) + 0.1); c.quadraticCurveTo(x0, y - R(x0), x0 + 0.15, y - R(x0)); c.lineTo(x1 - 0.15, y - R(x1)); c.quadraticCurveTo(x1, y - R(x1), x1, y - R(x1) + 0.1); c.lineTo(x1, y); c.closePath(); }, F('#8f9aa0', 'obj'));
    g.path(function (c) { c.moveTo(x0, y); c.lineTo(x0, y + R(x0) - 0.1); c.quadraticCurveTo(x0, y + R(x0), x0 + 0.15, y + R(x0)); c.lineTo(x1 - 0.15, y + R(x1)); c.quadraticCurveTo(x1, y + R(x1), x1, y + R(x1) - 0.1); c.lineTo(x1, y); c.closePath(); }, { fill: '#cdd5d0', stroke: C.ink, lw: 'fine' });
    g.rect(x0 + 0.08, y - 0.22, x1 - x0 - 0.16, 0.44, F('#9aa4aa', 'hair'));    // rotor drum (draw blades after)
    if (g.px > 6) for (i = 0; i < rows; i++) {
      var x = dbl ? x0 + 0.35 + (x1 - x0 - 0.7) * i / (rows - 1) : x0 + 0.25 + (x1 - x0 - 0.5) * i / (rows - 1), h = rr(x) - 0.06, w = 0.07 + 0.02 * h;
      g.rect(x - w / 2, y, w, h, { fill: i % 2 ? '#b8bec2' : '#e6e1d0', stroke: C.ink, lw: 'hair' });
      if (g.px > 22) { var k, ph = (ang * 0.5 + i * 0.37) % 1, cc = []; for (k = 0; k < 4; k++) { var v = (ph + k / 4) % 1; cc.push(x - w / 2, y + 0.22 + v * (h - 0.22), x + w / 2, y + 0.19 + v * (h - 0.22)); } c.beginPath(); for (k = 0; k < cc.length; k += 4) { c.moveTo(cc[k], cc[k + 1]); c.lineTo(cc[k + 2], cc[k + 3]); } g.paint({ stroke: '#5a6170', lw: 'hair' }); }
    }
    g.line(x0, y, x1, y, { stroke: C.ink, lw: 'fine' });
    if (g.px > 14) { var b = []; for (var xb = x0 + 0.2; xb < x1 - 0.1; xb += 0.35) b.push(xb, y - 0.06); g.dots(b, 0.035, { fill: '#2a2d33' }); }
    g.rect(x0 - 0.12, y - 0.45, 0.12, 0.9, F('#7a8690', 'hair')); g.rect(x1, y - 0.45, 0.12, 0.9, F('#7a8690', 'hair'));   // bearing pedestals
    if (dbl) { g.rect((x0 + x1) / 2 - 0.25, y + R(x0) - 0.05, 0.5, 0.35, F('#b0b6bc', 'hair')); g.path(function (c) { c.moveTo(x0 + 0.3, y - R(x0)); c.lineTo(x1 - 0.3, y - R(x1)); c.lineTo(x1 - 0.6, 4.15); c.lineTo(x0 + 0.6, 4.15); c.closePath(); }, F('#8f9aa0', 'fine')); }
  }
  S.mid({ z: 10, name: 'turbine train', bbox: [114.5, 1.6, 131.5, 8.2] }, function (g, t) {
    var s = S.state, eng = s.turb, sh = s.sh, bladeA = sh * 5.2 * 6 * eng;
    casing(g, 115.9, 118.1, 0.5, 0.78, 7, bladeA, false); casing(g, 118.5, 121.9, 1.15, 1.15, 8, bladeA, true);
    K.valve(g, 115.3, 6.9, 0.22, { type: 'wheel', rot: (1 - eng) * TAU * 3, color: 'red' });
    K.pipe(g, [[117.7, AX + 0.9], [117.7, 8.05], [120.2, 8.05], [120.2, AX + 1.27]], 0.22, { color: C.steam }); if (g.px > 30) { T.stencil(g, 'ВД', 117.0, AX - 0.1, 0.16, '#2a2d33'); T.stencil(g, 'НД', 120.2, AX - 0.4, 0.18, '#2a2d33'); }
    /* gearbox window: pinion 0.5 m meshing a 2.6 m bull gear, ratio 5.2 */
    var bull = -sh * eng, pin = -bull * (52 / 10);
    g.push(); g.clipRect(122.2, 4.9, 3.1, 2.8); g.rect(122.2, 4.9, 3.1, 2.8, '#3a4440'); K.gear(g, 124.0, AX, 1.3, 52, bull, { color: 'brass', spokes: 6 });
    var mp = K.meshPos(124.0, AX, 1.3, 52, 10, Math.PI * 0.75); K.gear(g, mp.x, mp.y, mp.r, 10, K.meshAngle(bull, 52, 10, Math.PI * 0.75), { color: 'steel' }); g.pop();
    g.rect(122.2, 4.9, 3.1, 2.8, { stroke: INK, lw: 'fine' });
    /* shaft from the coupling to the stern tube, white stripe shows rotation */
    var y = AX, x0 = 125.4, x1 = 152, ph = (sh % TAU) / TAU, sw = 0.6;
    K.bar(g, [[x0, y], [x1 + 8, y]], 0.6, 'steel'); var xx = g.visX0(x0), xe = g.visX1(x1);
    var c = g.ctx; c.beginPath(); for (var x = x0; x < x1; x += 1.0) { var off = ((x - x0) * 0.4 + ph) % 1; var sy = y - 0.28 + 0.56 * off; c.moveTo(x, sy); c.lineTo(x + 0.6, sy); } g.paint({ stroke: '#ffffff', lw: 1.6, alpha: 0.9 });
    g.rect(125.55, 5.6, 0.35, 1.4, F('#5a6a5a', 'fine'));
    /* clutch: two toothed rings that part 0.15 m when the turbine is declutched */
    var gap = 0.15 * (1 - eng); g.rect(139.0 - gap, 5.5, 0.35, 1.6, F('#8a7a5a', 'fine')); g.rect(139.4 + gap, 5.5, 0.35, 1.6, F('#8a7a5a', 'fine'));
    /* creep motor (green ribbed drum) and its status lamp */
    g.rrect(140, 5.35, 2, 1.9, 0.3, F('#3f7a4a', 'obj')); if (g.px > 14) for (var k = 0; k < 7; k++) g.line(140.2 + k * 0.27, 5.4, 140.2 + k * 0.27, 7.2, { stroke: '#2f5a3a', lw: 'hair' });
    g.circle(141.0, 7.45, 0.1, s.quiet > 0.5 ? '#6aff6a' : '#3a4a3a');
    /* condenser droplets and cooling chevrons */
    if (g.px > 14) { for (k = 0; k < 4; k++) { var u = (t * 0.7 + k / 4) % 1; g.circle(119 + k * 0.9, 3.9 - u * 1.6, 0.04, '#cfe3ea'); } K.pipeFlow(g, [[116.5, 1.3], [116.5, 2.2], [117.5, 2.6]], { speed: 1 + s.rpm / 30, color: '#9fe0a0', size: 0.15 }); }
    K.pipeFlow(g, [[126.0, 2.4], [113.1, 2.4]], { speed: 1.5 * (0.3 + s.power), color: '#e0f0ff', size: 0.08 });
    K.pipeFlow(g, [[113.05, 6.9], [114.8, 6.9]], { speed: 3 * (eng > 0.5 ? 1 : 0.1), color: '#ffffff', size: 0.1 });
    /* turbogenerators always run: 5 Hz flicker on the couplings */
    var fl = Math.floor(t * 10) % 2; g.rect(127.95, 8.3, 0.08, 0.3, fl ? '#e9eef0' : '#8c96a0');
  });
  var crewT = [[114.2, 'Reactor-control officer', cs.off(200), 'Holding reactor power steady: rods move a few millimetres at a time'], [115.4, 'Turbine officer', cs.off(201), 'Turbine speed and steam pressure for this hull\'s shaft'], [116.6, 'Electrical michman', cs.mich(202), 'Balancing the load on the turbogenerators']];
  crewT.forEach(function (c) { S.person({ role: c[1], costume: c[2], at: [c[0], D1], facing: -1, pose: function (t) { return c[0] < 116 && XS.loop(t + c[0], 13) < 0.2 ? 'sit+reach' : 'sit+type'; }, note: c[3] }); });
/* (moved to stories2.js) */
  S.person({ role: 'Sailor wiping the LP casing', costume: cs.eng(204), at: [119.0, D1], facing: 1, pose: 'reach', note: 'Wiping oil off the lagging from the D1 gallery' });
  S.person({ role: 'Condensate watch', costume: cs.eng(205), at: [124.6, D3], facing: -1, pose: function (t) { return XS.loop(t, 30) < 0.4 ? { pose: 'inspect', prop: undefined } : { pose: 'write', prop: 'clipboard' }; }, note: 'Reading the hot-well sight glass and logging the level every half hour' });
  S.person({ role: 'Lube-oil man', costume: cs.eng(206, { hat: 'none' }), at: [129.0, D3], facing: -1, pose: function (t) { return XS.loop(t, 16) < 0.5 ? { pose: 'turn', prop: undefined } : { pose: 'crouch+reach', prop: 'spanner' }; }, note: 'Running the oil purifier' });
  S.walker({ role: 'Turbogenerator watch', costume: cs.mich(207), route: [[126.5, D1], [130.6, D1]], mode: 'pingpong', speed: 0.6, stops: [{ i: 1, dur: 8, pose: 'write', prop: 'clipboard', note: 'Logging turbogenerator No. 1: 3,200 kW' }] });

  /* ============================ Z27 compartment 8: switchboards, shaft, workshop, hydraulics ============================ */
  S.back({ z: -30, name: 'compartment 8', bbox: [131, 1.3, 152, 11.3] }, function (g) {
    var i;
    for (i = 0; i < 5; i++) K.panel(g, 131.4 + i * 1.15, D1, 1.1, 1.9, { color: '#9aa6a8', seed: 300 + i }); g.rect(137.2, D1, 1.8, 1.4, F('#7a8a84', 'fine')); g.rect(131.3, D1, 7.8, 0.04, '#1a1c22');
    g.rrect(137.0, 5.25, 2.4, 1.7, 0.6, F('#cfd3d6', 'fine')); if (g.px > 18) g.rect(138.0, 5.6, 0.12, 0.9, hair('#9fd0e0'));
    K.turbine(g, 132.0, 2.75, 1.6, 1.0, { stages: 4 }); K.generator(g, 133.8, 2.75, 2.6, 1.5, { color: '#3f7a5a' }); K.pipe(g, [[131.2, 4.6], [132.8, 4.6], [132.8, 3.75]], 0.16, { color: C.steam });
    /* thrust block, plummer bearing, stern-tube seal */
    g.rect(143.4, 4.4, 2.2, 0.6, F('#4a5a52', 'obj')); g.rrect(143.5, 5.0, 2.0, 2.6, 0.3, F('#6f7f88', 'obj')); g.rect(147.6, 5.0, 0.8, 1.9, F('#6f7f88', 'fine')); g.rect(151.0, 5.2, 0.6, 2.2, F('#59616e', 'fine'));
    if (g.px > 24) { g.ellipse(151.3, 4.75, 0.12, 0.08, hair('#8c96a0')); g.line(151.3, 5.2, 151.3, 4.85, { stroke: '#6aa6c6', lw: 1 }); }
    /* workshop: bench, vice, lathe; hydraulic plant */
    K.table(g, 143.0, D1, 1.3, { h: 0.85, color: '#5a6a5a', items: 'tools' }); g.rect(144.4, D1, 1.6, 0.8, F('#5a7a6a', 'fine')); K.shelf(g, 143.0, 8.9, 3, 0.8, { rows: 2, goods: 'parts' });
    for (i = 0; i < 4; i++) g.rrect(147.2 + i * 0.4, D1, 0.3, 1.2, 0.14, F('#c9a24a', 'fine')); K.pipe(g, [[147.35, 8.8], [147.35, 9.0], [149.0, 9.0]], 0.06, { color: C.hyd }); K.pump(g, 149.6, 7.9, 0.22, { color: '#b98a2e' });
    K.ladder(g, 140, D1, 11.1, { w: 0.44, color: 'steel' });
  });
  S.mid({ z: 12, name: 'lathe chuck', bbox: [144.3, 7.6, 146.1, 8.7], minPx: 14 }, function (g, t) { K.wheel(g, 144.7, 8.3, 0.2, t * 9, { spokes: 3, color: '#cfd3d6' }); g.line(144.9, 8.3, 145.8, 8.3, { stroke: '#cfd3d6', lw: 'obj' }); });
  [[134.0, 'Electrician', cs.mich(210), 'Watching the ammeters on the main switchboard'], [136.0, 'Electrician', cs.eng(211), 'Changing over a breaker on the converter set']].forEach(function (p) { S.person({ role: p[1], costume: p[2], at: [p[0], D1], facing: -1, pose: function (t) { return XS.loop(t + p[0], 15) < 0.25 ? 'lever' : 'inspect'; }, note: p[3] }); });
  S.person({ role: 'Turbogenerator No. 2 watch', costume: cs.eng(212), at: [137.0, D3], facing: -1, pose: 'inspect', note: 'Checking turbogenerator No. 2 on the lower flat' });
  S.person({ role: 'Shaft-alley sailor', costume: cs.eng(213), at: [146.0, D2], facing: -1, pose: function (t) { return XS.loop(t, 20) < 0.5 ? 'reach' : 'write'; }, note: 'Feeling the thrust-block bearing with the back of his hand, then noting the temperature' });
  S.person({ role: 'Hydraulics michman', costume: cs.mich(214), at: [148.7, D1], facing: -1, pose: 'crouch+inspect', note: 'Accumulator pressures for planes, rudder and masts' });
  S.person({ role: 'Machinist', costume: cs.eng(215), at: [145.9, D1], facing: -1, pose: 'turn', note: 'Turning a spare pump spindle on the lathe' });

  /* ============================ Z28 aft steering module ============================ */
  S.back({ z: -30, name: 'steering gear', bbox: [152.3, 6.6, 159.6, 10.4] }, function (g) {
    var i; [8.8, 7.7].forEach(function (y) { g.rrect(153.3, y, 1.6, 0.45, 0.2, F('#7a8a84', 'fine')); g.rrect(156.0, y, 1.6, 0.45, 0.2, F('#7a8a84', 'fine')); });
    g.rect(158.6, 7.4, 0.5, 1.2, F('#6f7f88', 'fine')); K.gauge(g, 153.1, 9.9, 0.14, 0.5); g.rect(158.9, 9.5, 0.6, 0.15, hair('#5a6170'));
    g.line(155.6, D1 - 0.1 + 0.2, 156.6, 8.6, { stroke: INK, lw: 'obj' });
  });
  S.mid({ z: 12, name: 'steering rams', bbox: [152.3, 6.5, 160, 9.8] }, function (g) {
    var s = S.state, r = s.rud / 30 * 0.4, p = s.sternTilt / 25 * 0.4; g.line(154.9, 9.02, 156.0 + r, 9.02, { stroke: '#e9eef0', lw: 'obj' }); g.line(157.6 + r, 9.02, 159.5, 9.6, { stroke: INK, lw: 'fine' });
    g.line(154.9, 7.92, 156.0 + p, 7.92, { stroke: '#e9eef0', lw: 'obj' });
    /* r4: emergency hand pump, worked by the kneeling sailor */
    var fy = T.AM.floor, on = XS.loop(S.t, 20) < 0.4, ha = on ? 0.5 * Math.sin(S.t * 5) : 0.3;
    g.rect(155.55, fy, 0.24, 0.42, F('#3f7a4a', 'fine')); g.rect(155.5, fy + 0.42, 0.34, 0.06, '#59616e');
    g.line(155.67, fy + 0.46, 155.67 + 0.45 * Math.cos(0.6 + ha), fy + 0.46 + 0.45 * Math.sin(0.6 + ha), { stroke: '#2a2d33', lwWorld: 0.04, minLw: 1.4, cap: 'round' });
  });
  S.person({ role: 'Steering-gear michman', costume: cs.mich(220), at: [153.4, T.AM.floor], facing: 1, pose: 'inspect', scale: 0.95, note: 'Watching the ram pressure gauges' });
  S.person({ role: 'Sailor, steering gear', costume: cs.eng(221), at: [156.3, T.AM.floor], facing: -1, pose: function (t) { return XS.loop(t, 20) < 0.4 ? 'kneel+pump' : 'scrub'; }, scale: 0.95, note: 'Wiping the rams; in drills he works the emergency hand pump' });

  /* ============================ stern exterior: bossing, port shroud beyond, rudders, prop, stern planes ============================ */
  var PR = T.PROP;
  S.back({ z: -20, name: 'stern beyond', bbox: [150, -1, 173, 21] }, function (g) {
    /* stern-tube bossing */
    g.poly([152, 5.0, 160.8, 5.6, 161.3, 6.0, 161.3, 6.6, 160.8, 7.0, 152, 7.6], F('#3e4a56', 'fine'));
    /* port shroud seen beyond, pale */
    g.rrect(PR.sx0 + 0.4, PR.y - PR.sr + 0.2, 2.6, PR.sr * 2 - 0.4, 0.6, { fill: '#4f6a7a', stroke: '#2c3f4a', lw: 'fine' });
  });
  /* one raked upper fin: fixed stub (155-159.6) + balanced rudder blade (pivot 162), and the lower blade (pivot 166).
     Tiled charcoal like the hull, leading-edge highlight, hinge gap; the blade foreshortens with rudder angle. */
  var FIN = '#3c4454', FIN2 = '#4a5468';
  function tiles(g, x0, x1, y0, y1) { if (g.px < 6) return; var c = g.ctx, x, y, r = 0; c.beginPath(); for (y = y0 + 0.85; y < y1; y += 0.85) { c.moveTo(x0, y); c.lineTo(x1, y); }
    for (y = y0; y < y1; y += 0.85, r++) for (x = x0 + (r % 2) * 0.42; x < x1; x += 0.85) { c.moveTo(x, y); c.lineTo(x, y + 0.85); } g.paint({ stroke: '#232936', lw: 'hair', alpha: 0.85 });
    if (g.px > 18) { var q = XS.rand(162 + (x0 | 0)), i; for (i = 0; i < 6; i++) { var tx = x0 + q.range(0.5, x1 - x0 - 1), ty = y0 + Math.floor(q.range(0, (y1 - y0) / 0.85)) * 0.85; g.rect(tx, ty + 0.06, 0.78, 0.73, q.chance(0.5) ? '#596270' : '#2f3542'); } } }
  S.mid({ z: 8, name: 'rudders', bbox: [154, 0, 171, 21] }, function (g) {
    var k = Math.cos(S.state.rud * Math.PI / 180), rk = Math.tan(8 * Math.PI / 180), yb = T.topY(159.6) - 0.1, yt = 19.6;
    /* stub: from the casing up to the tip line, leading edge raked */
    var stub = [155, T.topY(155) - 0.1, 159.45, yb, 159.45 + (yt - 0.6 - yb) * rk, yt - 0.6, 158.6 + (yt - 0.6 - yb) * rk, yt - 0.6];
    var le = function (y) { return 155 + (y - T.topY(155)) * 0.47; };
    stub = [155, T.topY(155) - 0.1, 159.45, yb, 159.45 + (yt - 0.3 - yb) * rk, yt - 0.3, le(yt - 0.3) + 0.4, yt - 0.3, le(yt - 1.2), yt - 1.2];
    g.poly(stub, F(FIN, 'obj')); g.push(); g.clip(function (c) { c.moveTo(stub[0], stub[1]); for (var i = 2; i < stub.length; i += 2) c.lineTo(stub[i], stub[i + 1]); c.closePath(); }); tiles(g, 154, 160, 10, 20); g.shadePoly([157.8, 10, 159.5, 10, 160.5, 20, 159, 20], 0.12); g.pop();
    g.line(stub[0], stub[1], stub[8], stub[9], { stroke: '#7d889c', lw: 'fine' });
    /* blade, foreshortened about the pivot */
    var piv = 162.0, f0 = (piv - 159.6) * k, a0 = (165.4 - piv) * k, f1 = (piv - 160.9) * k, a1 = (164.9 - piv) * k, dx = (yt - yb) * rk;
    var bl = [piv - f0, yb, piv + a0, T.topY(165.4) - 0.1, piv + dx * 0.15 + a1, yt - 0.2, piv + dx * 0.15 + a1 - 0.3, yt, piv + dx * 0.15 - f1 + 0.2, yt, piv + dx * 0.15 - f1, yt - 0.25];
    g.poly(bl, F(FIN2, 'obj')); g.push(); g.clip(function (c) { c.moveTo(bl[0], bl[1]); for (var i = 2; i < bl.length; i += 2) c.lineTo(bl[i], bl[i + 1]); c.closePath(); }); tiles(g, 158, 167, 10, 20); g.shadePoly([piv + 0.5, 10, 167, 10, 167, 20, piv + 1.2, 20], 0.1); g.pop();
    g.line(piv - f0 + 0.08, yb + 0.1, piv + dx * 0.15 - f1 + 0.08, yt - 0.3, { stroke: '#1a1f2c', lw: 'fine' });
    /* r4: hinge gap between stub and blade, rudder-stock fairing at the root and a cap at the tip */
    g.line(159.5, yb + 0.05, 159.5 + (yt - 0.3 - yb) * rk, yt - 0.35, { stroke: '#0e131c', lwWorld: 0.1, minLw: 1.4 });
    g.rrect(piv - 0.55, yb - 0.25, 1.1, 1.1, 0.45, F('#525c70', 'fine')); g.light(piv - 0.5, yb + 0.3, 0.4, 0.4, 0.2);
    g.rrect(piv + dx * 0.15 - 0.45, yt - 0.55, 0.9, 0.45, 0.2, F('#525c70', 'hair'));
    if (g.px > 10) for (var hy = yb + 1.6; hy < yt - 0.8; hy += 2.2) g.rect(159.38 + (hy - yb) * rk, hy, 0.26, 0.18, F('#8c96a0', 'hair'));
    /* lower blade */
    var c1 = 166.0, lf = (c1 - 163.6) * k, la = (169 - c1) * k, lb = [c1 - lf, T.keelY(163.6) + 0.1, c1 + la, T.keelY(169) + 0.1, c1 + la - 0.35, 1.0, c1 + la - 0.6, 0.8, c1 - lf + 0.7, 0.8, c1 - lf + 0.45, 1.1];
    g.poly(lb, F(FIN2, 'obj')); g.push(); g.clip(function (c) { c.moveTo(lb[0], lb[1]); for (var i = 2; i < lb.length; i += 2) c.lineTo(lb[i], lb[i + 1]); c.closePath(); }); tiles(g, 162, 170, 0, 8); g.shadePoly([c1 + 0.6, 0, 170, 0, 170, 8, c1 + 0.6, 8], 0.1); g.pop();
    if (g.px > 12) { g.line(piv, yb, piv, yt - 0.3, { stroke: '#7d889c', lw: 'hair', dash: [3, 3] }); g.line(c1, 1.0, c1, T.keelY(166), { stroke: '#7d889c', lw: 'hair', dash: [3, 3] }); g.circle(piv + dx * 0.15 + a1 - 0.35, yt + 0.05, 0.12, '#e9eef0'); }
  });
  S.mid({ z: 14, name: 'propeller', bbox: [158, 2.5, 171, 10] }, function (g, t) {
    var s = S.state, ph = -s.sh, cx = PR.x, cy = PR.y, R = PR.r, i;
    K.bar(g, [[160.8, cy], [cx + 0.4, cy]], 0.6, 'steel');
    var bl = []; for (i = 0; i < 7; i++) { var a = ph + i * TAU / 7; bl.push(a); }
    bl.sort(function (a, b) { return cos(a) - cos(b); });   // back blades first
    bl.forEach(function (a) {
      var tipY = cy + R * sin(a), front = cos(a), wv = 0.25 + 0.55 * Math.abs(front), sk = 0.45 * front;
      g.path(function (c) { c.moveTo(cx - 0.18, cy + 0.3 * sin(a)); c.quadraticCurveTo(cx - wv, cy + R * 0.6 * sin(a), cx - wv * 0.4 + sk, tipY); c.quadraticCurveTo(cx + wv * 0.9, cy + R * 0.55 * sin(a), cx + 0.25, cy + 0.2 * sin(a)); c.closePath(); }, F(front > 0 ? '#9a8058' : '#c8a868', 'fine'));
    });
    g.poly([cx - 0.5, cy - 0.45, cx + 0.5, cy - 0.4, cx + 1.3, cy, cx + 0.5, cy + 0.4, cx - 0.5, cy + 0.45], F('#b09060', 'fine'));
    if (s.rpm > 60 && g.px > 8) for (i = 0; i < 3; i++) g.arc(cx, cy, R * (0.6 + i * 0.15), 0.5, 2.6, { stroke: '#e9eef0', lw: 1, alpha: 0.4 });
    /* the shroud, cut through: aerofoil sections top and bottom; struts at its fore edge */
    var foil = function (yy, sgn) { g.poly([PR.sx0, yy, PR.sx0 + 0.5, yy + 0.18 * sgn, PR.sx1 - 0.3, yy + 0.1 * sgn, PR.sx1, yy, PR.sx1 - 0.4, yy - 0.06 * sgn, PR.sx0 + 0.6, yy - 0.12 * sgn], { cut: 'steel', lw: 'obj' }); };
    foil(cy + PR.sr - 0.18, 1); foil(cy - PR.sr + 0.18, -1);
    g.line(PR.sx0 + 0.1, cy + PR.sr - 0.3, 160.8, cy + 0.6, { stroke: '#2a2e36', lw: 'obj' }); g.line(PR.sx0 + 0.1, cy - PR.sr + 0.3, 160.8, cy - 0.6, { stroke: '#2a2e36', lw: 'obj' });
    /* stern plane right behind the propeller, seen edge-on: rotates with the plane angle */
    var pa = -s.sternTilt * Math.PI / 180, SP = T.SPLANE; g.push().translate(SP.x, SP.y).rotate(pa); g.poly([-1.8, 0, -1.2, 0.22, 1.0, 0.16, 2.8, 0, 1.0, -0.14, -1.2, -0.2], F('#3a424e', 'obj')); g.circle(0, 0, 0.12, '#8c96a0'); g.pop();
  });
  S.emitter({ kind: 'dust', x: 164.2, y: 6.3, box: [0.2, 4.4], rate: 10, life: 6, vel: [3, 0], spread: 0.1, size: 0.05, color: '#cfe8ee', alpha: 0.35, name: 'prop wake', bbox: [163, 3, 185, 10], on: function (t, S) { return S.state.rpm > 10 && S.state.quiet < 0.5; } });
  /* towed array: drum in the stern casing, line trailing aft with a drogue */
  S.back({ z: -25, name: 'towed array drum', bbox: [149.8, 10.6, 154.4, 12.6] }, function (g) { K.winch(g, 152, 11.6, 0.75, 0); });
  S.mid({ z: 4, name: 'towed array', bbox: [172, -4, 300, 9] }, function (g, t) {
    var p = [], i, x0 = g.visX0(172.8), x1 = Math.min(g.visX1(292.8), 292.8); if (x1 <= x0) return;
    for (i = 0; i <= 30; i++) { var u = i / 30, x = 172.8 + u * 120; p.push([x, 8.0 - 9 * u * u + 0.4 * sin(t * 0.3 - u * 8) * u]); }
    g.polyline(p, { stroke: '#1a1c22', lw: 'fine' }); var e = p[30]; g.ellipse(e[0] + 0.6, e[1], 0.7, 0.2, F('#e9a03a', 'hair'));
  });
  /* ============================ Z29 communication-buoy hangars ============================ */
  S.back({ z: -25, name: 'buoy hangars', bbox: [107.5, 13.4, 119.5, 16.5] }, function (g) {
    [108, 114].forEach(function (x) { g.rect(x, 13.6, 5, 2.7, F('#2f4a58', 'fine')); K.winch(g, x + 0.9, 14.2, 0.6, 0, { color: 'steel' }); });
  });
  S.mid({ z: 6, name: 'comms buoys', bbox: [107, 13, 120, 60] }, function (g, t) {
    var b = S.state.buoy, y = 14.95 + b * 38;
    /* r4: buoy aft of its cable drum, tail fins toward the drum (cable on the tail), rounded nose at the release latch */
    [[108.9, 111.05, b], [114.9, 117.05, 0]].forEach(function (q, k) {
      var by = k ? 14.95 : y; if (k === 0 && b > 0.01) g.line(q[0], 14.2, q[1] - 1.65, by, { stroke: '#1a1c22', lw: 'fine' });
      g.poly([q[1] - 1.25, by + 0.2, q[1] - 1.65, by + 0.6, q[1] - 1.65, by - 0.6, q[1] - 1.25, by - 0.2], F('#b06a2a', 'hair'));
      g.rrect(q[1] - 1.3, by - 0.55, 2.6, 1.1, 0.5, F('#d9883a', 'fine')); if (g.px > 14) g.rect(q[1] - 0.2, by - 0.55, 0.06, 1.1, '#b06a2a');
    });
    if (b > 0.01 && b < 0.99) { var lid = clamp(b * 6, 0, 1); g.push().translate(108, T.topY(108) - 0.1).rotate(lid * 1.3); g.rect(0, -0.1, 4.5, 0.18, F(C.tile, 'fine')); g.pop(); }
  });
});
