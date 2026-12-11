/* TYPHOON part (round 3) — detail for the middle and aft of plate A-A, after the r3 critique:
   reactor compartment fittings (generic, safe: rod-drive housings, pressuriser tag, hatched shield blocks, dosimetry
   board, airlock door with gauge, radiation monitor, a man changing into white overshoes); compartment 8 walls (colour-
   banded pipe runs, gauges, cable trays, tool board, compartment number, the valve the shaft-alley sailor reaches for);
   buoy hangars (cable drum, winch motor, release latch, door hinge line); the service void above the hotel decks
   (cable bundles, vent trunk with dampers, emergency lights, a crawling electrician); pool-room props and attendant. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, cs = T.cos, D1 = T.D1, D2 = T.D2, D3 = T.D3, sin = Math.sin;
  var hair = function (f) { return { fill: f, stroke: INK, lw: 'hair' }; };
  var BAND = [[C.seaPipe, 'green: sea water'], [C.fresh, 'fresh water'], [C.air, 'HP air'], [C.hyd, 'hydraulics'], [C.oil, 'oil'], [C.fire, 'fire main']];
  function bandedPipe(g, x0, x1, y, col, d) {
    K.pipe(g, [[x0, y], [x1, y]], d || 0.08, { color: '#c9ccc4' });
    if (g.px > 10) for (var x = x0 + 0.6; x < x1 - 0.2; x += 1.8) { g.rect(x, y - (d || 0.08) / 2, 0.16, d || 0.08, col); if (g.px > 30) g.poly([x + 0.22, y - 0.03, x + 0.32, y, x + 0.22, y + 0.03], INK); }
  }

  /* ---------------- reactor compartment ---------------- */
  S.back({ z: -29, name: 'reactor r3 fittings', bbox: [100.1, 1.3, 113, 9.9] }, function (g) {
    var i;
    /* hatched lead/steel shield blocks round the vessel head, under the shield deck */
    g.rect(104.62, 6.15, 0.7, 0.92, { cut: 'lead', lw: 'fine' }); g.rect(107.68, 6.15, 0.7, 0.92, { cut: 'lead', lw: 'fine' });
    /* vessel lid with control-rod drive housings (generic: a row of slim housings, nothing more) */
    g.rect(105.45, 6.55, 2.1, 0.25, F('#6f7a84', 'fine'));
    for (i = 0; i < 8; i++) { var x = 105.62 + i * 0.25; g.rect(x - 0.05, 6.8, 0.1, 0.27, F('#aab2b8', 'hair')); if (g.px > 30) g.rect(x - 0.06, 7.0, 0.12, 0.04, '#3a424e'); }
    if (g.px > 24) { T.stencil(g, 'ПРИВОДЫ СУЗ', 106.5, 6.66, 0.09, '#e9eef0'); T.stencil(g, 'КД', 111.4, 6.6, 0.14, '#2a2d33'); }
    /* passage: dosimetry board with the sign-in log, airlock door with pressure gauge, radiation monitor, bench, overshoe rack */
    g.rect(102.5, 8.15, 0.9, 1.05, hair('#e9e4d0')); if (g.px > 18) { for (i = 0; i < 12; i++) g.rect(102.58 + (i % 6) * 0.13, 8.75 + ((i / 6) | 0) * 0.25, 0.05, 0.2, i % 5 === 2 ? '#e9e4d0' : '#3a424e'); g.rect(102.6, 8.25, 0.7, 0.4, hair('#f4f1e6')); if (g.px > 40) for (i = 0; i < 4; i++) g.line(102.65, 8.33 + i * 0.08, 103.2, 8.33 + i * 0.08, { stroke: '#8c96a0', lw: 'hair' }); T.stencil(g, 'ДОЗИМЕТРЫ', 102.95, 9.28, 0.08, '#2a2d33'); }
    g.rect(108.0, 8.4, 0.45, 0.55, F('#d9dcd6', 'fine')); g.rect(108.05, 8.6, 0.35, 0.2, '#20242e'); if (g.px > 22) T.stencil(g, 'РАДИАЦИЯ', 108.22, 9.04, 0.07, '#2a2d33');
    /* airlock: inner door frame with its own hand-wheel and a pressure-equalising gauge */
    g.rect(111.9, D1, 0.12, 2.05, F(C.steel, 'fine')); g.rect(112.02, D1 + 0.15, 0.6, 1.75, hair('#c9c6b4')); g.circle(112.3, D1 + 1.0, 0.13, { stroke: C.fire, lw: 'obj' });
    if (g.px > 18) { K.gauge(g, 111.6, D1 + 1.65, 0.11, 0.5); T.stencil(g, 'ШЛЮЗ', 112.3, D1 + 1.72, 0.09, '#2a2d33'); }
    K.bench(g, 110.55, D1, 0.9, { color: '#8c96a0' });
    g.rect(109.4, D1, 0.6, 0.9, hair('#d9dcd6')); if (g.px > 20) for (i = 0; i < 3; i++) { g.ellipse(109.55 + i * 0.15, D1 + 0.25 + i * 0.22, 0.08, 0.04, { fill: '#f4f1e8', stroke: INK, lw: 'hair' }); }
    if (g.px > 26) T.stencil(g, 'БАХИЛЫ', 109.7, D1 + 1.0, 0.08, '#2a2d33');
  });
  S.mid({ z: 12, name: 'radiation monitor lamp', bbox: [108, 8.4, 108.5, 9], minPx: 12 }, function (g, t) { g.circle(108.22, 8.7, 0.05, { fill: XS.loop(t, 2) < 0.5 ? '#5fe07a' : '#2a5a34' }); });
  S.person({ name: 'Matros Ilyin', role: 'Changing into white overshoes', costume: cs.eng(193), at: [110.95, D1], facing: -1,
    pose: function (t) { var u = t % 50; return u < 30 ? { pose: 'sit+inspect', note: 'Pulling white overshoes over his boots before the reactor compartment' } : { pose: 'sit+write', prop: 'clipboard', note: 'Signing the dosimetry log: name, time in, dosimeter number' }; } });

  /* ---------------- compartment 8 walls ---------------- */
  S.back({ z: -28, name: 'comp 8 r3 walls', bbox: [131, 2.6, 152, 10], minPx: 6 }, function (g) {
    var i;
    bandedPipe(g, 131.4, 143.2, 7.15, C.seaPipe, 0.1); bandedPipe(g, 131.4, 143.2, 6.95, C.fresh, 0.07); bandedPipe(g, 134.6, 143.3, 9.72, C.air, 0.07); bandedPipe(g, 131.4, 141.3, 4.75, C.oil, 0.08);
    bandedPipe(g, 146.4, 151.2, 7.05, C.hyd, 0.07); bandedPipe(g, 141.6, 151.0, 4.6, C.fire, 0.08);
    /* cable trays under the D1 and D2 decks */
    [[131.3, 150, 7.38], [131.3, 141.4, 4.92]].forEach(function (c) { g.rect(c[0], c[2], c[1] - c[0], 0.08, hair('#7a8690')); if (g.px > 16) { var cx = g.ctx; cx.beginPath(); for (var x = c[0] + 0.3; x < c[1]; x += 0.5) { cx.moveTo(x, c[2]); cx.lineTo(x, c[2] + 0.08); } g.paint({ stroke: INK, lw: 'hair', alpha: 0.4 }); } });
    /* gauges on the D2 wall, a valve for the shaft-alley sailor */
    if (g.px > 14) { [133.2, 133.6, 140.6, 141.0, 147.2].forEach(function (x, k) { K.gauge(g, x, 6.55, 0.12, 0.35 + 0.12 * k); }); }
    K.pipe(g, [[145.7, 7.3], [145.7, 7.0]], 0.07, { color: C.hyd }); K.valve(g, 145.7, 7.0, 0.16, { type: 'wheel', color: 'red' });
    /* tool board on the D3 wall */
    g.rect(139.1, D3 + 1.0, 1.5, 0.9, hair('#c9b58a')); if (g.px > 18) { [[139.3, 'sp'], [139.55, 'h'], [139.8, 'sp'], [140.05, 'w'], [140.3, 'h']].forEach(function (p, k) { g.rect(p[0] - 0.03, D3 + 1.2, 0.06, 0.5, '#4a4f5a'); g.rect(p[0] - 0.07, D3 + 1.6 + (k % 2) * 0.05, 0.14, 0.08, k % 2 ? C.fire : '#4a4f5a'); }); }
    /* DC locker on D1, extinguisher pair, compartment number on the bulkhead */
    K.locker(g, 149.6, D1, 0.5, 1.4, { color: C.fire }); if (g.px > 22) T.stencil(g, 'ПДУ', 149.85, D1 + 1.1, 0.1, '#f4f1e6');
    T.kit(g, 132.0, D2);
    if (g.px > 10) { g.circle(131.75, 8.9, 0.32, { stroke: '#2a2d33', lw: 'obj' }); T.stencil(g, '8', 131.75, 8.9, 0.36, '#2a2d33'); }
  });

  /* ---------------- buoy hangars ---------------- */
  S.back({ z: -24, name: 'buoy hangar r3', bbox: [107.5, 13.4, 119.5, 16.9] }, function (g) {
    [108, 114].forEach(function (x, k) {
      /* cable drum on the winch, winch motor, cable fairlead, release latch at the buoy's nose */
      g.circle(x + 0.9, 14.2, 0.42, F('#3a424e', 'hair')); if (g.px > 18) for (var i = 0; i < 5; i++) g.arc(x + 0.9, 14.2, 0.2 + i * 0.045, 0, Math.PI * 2, { stroke: '#1a1c22', lw: 'hair' });
      g.rect(x + 0.1, 13.62, 0.42, 0.36, F('#4a6a5a', 'fine')); g.rect(x + 0.52, 13.72, 0.18, 0.12, hair('#8c96a0'));
      g.rect(x + 4.55, 14.55, 0.32, 0.8, F('#59616e', 'fine')); g.poly([x + 4.55, 15.2, x + 4.3, 15.05, x + 4.55, 14.9], F(C.hyd, 'hair'));
      if (g.px > 22) { T.stencil(g, 'БУЙ ' + (k + 1), x + 3.3, 13.85, 0.14, '#e9eef0'); T.stencil(g, 'СБРОС', x + 4.7, 15.5, 0.08, '#e9eef0'); }
    });
  });
  S.front({ z: 21, name: 'buoy door hinge', bbox: [107.6, 16, 119, 16.9], minPx: 8 }, function (g) {
    [108, 114].forEach(function (x) { var y = T.topY(x) - 0.12; g.line(x, y, x + 4.5, T.topY(x + 4.5) - 0.12, { stroke: '#9aa6ae', lw: 'fine', dash: [5, 3] }); g.circle(x + 0.05, y, 0.1, { fill: '#9aa6ae', stroke: INK, lw: 'hair' }); });
  });

  /* ---------------- service void above the hotel decks (y 9.9-11.3, x 68-100) ---------------- */
  S.back({ z: -38, name: 'service void r3', bbox: [67.8, 9.85, 100.2, 11.4], minPx: 9 }, function (g) {
    var i;
    for (i = 0; i < 6; i++) { var x = 70 + i * 5.3; g.rect(x, 10.38, 0.12, 0.34, F('#6a7a70', 'hair')); if (g.px > 24) g.line(x + 0.06, 10.4, x + 0.06, 10.7, { stroke: '#2a2d33', lw: 'fine' }); }   // vent dampers in the trunk
    g.bezier(68.4, 10.25, 75, 10.1, 82, 10.3, 99.6, 10.2, { stroke: '#1a1f2c', lwWorld: 0.07, minLw: 1.2 }); g.bezier(68.4, 10.18, 78, 10.05, 88, 10.22, 99.6, 10.13, { stroke: '#3a3226', lwWorld: 0.05, minLw: 1 });
    if (g.px > 18) for (i = 0; i < 16; i++) g.rect(68.8 + i * 2.0, 10.05, 0.05, 0.28, '#59616e');                     // cable hangers
    [74.5, 87.2, 96.0].forEach(function (x) { g.rect(x - 0.15, 11.05, 0.3, 0.14, F('#d9dcd6', 'hair')); g.rect(x - 0.1, 11.0, 0.2, 0.05, '#fff2b0'); });   // emergency lights
    if (g.px > 26) { T.stencil(g, 'ВЕНТ', 72.6, 10.55, 0.1, '#2a2d33'); T.stencil(g, 'КАБ. ТРАССА', 84, 10.3, 0.08, '#e9eef0'); }
  });
  S.walker({ name: 'Matros Danilchenko', role: 'Electrician in the cable void', costume: cs.eng(197, { hat: 'none' }), route: [[90.5, 9.92], [95.5, 9.92]], mode: 'pingpong', gait: 'crawl', speed: 0.18, scale: 0.95,
    stops: [{ i: 0, dur: 25, pose: 'crawl', prop: 'torch', note: 'Tracing a faulty lighting circuit along the cable run, torch in his teeth' }, { i: 1, dur: 20, pose: 'crawl', prop: 'tool', note: 'Re-making a joint in a junction box' }], note: 'Crawling the cable void above the sauna deck' });

  /* ---------------- pool-room props and the duty attendant ---------------- */
  S.back({ z: -27, name: 'pool props r3', bbox: [91.5, 7.6, 96.5, 9.9], minPx: 10 }, function (g) {
    g.rect(91.6, 8.0, 0.35, 0.06, hair('#c9ccc4')); g.rect(91.62, 7.62, 0.04, 0.42, '#8c96a0'); g.rect(91.89, 7.62, 0.04, 0.42, '#8c96a0');      // towel rail with towels
    g.rect(91.62, 7.8, 0.14, 0.24, hair('#e9a8a0')); g.rect(91.78, 7.75, 0.14, 0.29, hair('#a8c8e9'));
    g.rect(94.75, 8.18, 0.7, 0.24, hair('#f4f1e6')); if (g.px > 18) g.text('НЕ НЫРЯТЬ', 95.1, 8.3, { size: 0.09, fill: C.fire, font: 'mono', weight: 700, minPx: 4 });
    g.rect(92.45, 7.95, 0.06, 0.45, hair('#f4f1e6')); g.rect(92.465, 7.97, 0.03, 0.22, C.fire); g.circle(92.48, 7.97, 0.04, C.fire);                  // pool thermometer
    if (g.px > 30) T.stencil(g, '+28°', 92.48, 8.5, 0.07, '#2a2d33');
  });
  S.person({ name: 'Starshina Tarasov', role: 'Pool attendant', costume: cs.sail(198, { top: '#f4f1e6', hat: 'beret' }), at: [96.0, D1 + 0.05], facing: -1, z: 5,
    pose: function (t) { var k = t % 45; return k > 3.5 && k < 7 ? { pose: 'point', note: '"Ne nyryat!" — no diving. Every 45 seconds, without effect.' } : { pose: 'stand', prop: 'clipboard', note: 'Duty attendant: twenty minutes per man, water at +28 °C, a log of who swam' }; } });

  /* ---------------- surfacing finale: waterline across the cut hull, broken ice on the casing ---------------- */
  S.fx({ z: 3, name: 'surfaced waterline', bbox: false }, function (g, t) {
    if (!T.surfaced(S)) return; var p1 = T.w2s(S, -20, 0), p2 = T.w2s(S, 200, 0), w = 0.05 * sin(t * 1.3);
    g.push(); g.clip(function (c) { T.hullPath(c); }); g.poly([p1[0], p1[1] + w, p2[0], p2[1] + w, p2[0], -2, p1[0], -2], { fill: '#2f8f9f', alpha: 0.13 }); g.pop();
    g.line(p1[0], p1[1] + w, p2[0], p2[1] + w, { stroke: '#e9fbff', lw: 'fine', alpha: 0.85, dash: [6, 4] });
    if (g.px > 14) T.stencil(g, 'waterline, surfaced', -14, p1[1] + 0.25 + w, 0.3, '#e9fbff', { font: 'text', weight: 400, align: 'left', alpha: 0.8 });
  });
  var BLK = [[71.2, 1.8, 0.7, 0.35], [73.6, 1.4, 0.6, -0.5], [75.0, 1.2, 0.5, 0.9], [102.6, 1.6, 0.7, -0.3], [104.8, 1.3, 0.55, 0.42], [38.0, 1.5, 0.5, -0.15], [122.0, 1.7, 0.6, 0.2], [133.5, 1.2, 0.5, -0.28], [87.0, 1.5, 0.5, 0.18], [93.6, 1.2, 0.45, -0.22]];
  S.mid({ z: 62, name: 'ice on the casing', bbox: [36, 15, 136, 27.5] }, function (g, t) {
    var st = S.state; if (!st.ice || !T.surfaced(S)) return; var gone = XS.clamp((st.deck - 0.85) * 0, 0, 1);
    BLK.forEach(function (b, i) {
      if (i < 2 && st.deck > 0.99 && XS.loop(t, 60) > 0.5 + 0.2 * i) return;                     // the deck party shovels the two nearest blocks overboard now and then
      var x = b[0], onSail = x > 86 && x < 95, y = onSail ? T.interp(T.SAIL, x) : T.topY(x); g.push().translate(x, y + b[2] * 0.45).rotate(b[3]);
      g.rect(-b[1] / 2, -b[2] / 2, b[1], b[2], { fill: '#bfe0ea', stroke: INK, lw: 'fine' }); g.rect(-b[1] / 2, b[2] / 2 - 0.12, b[1], 0.12, '#ffffff'); g.shade(b[1] / 2 - 0.3, -b[2] / 2, 0.3, b[2], 0.15);
      if (g.px > 18) g.line(-b[1] / 2 + 0.2, -b[2] / 2 + 0.1, -b[1] / 2 + 0.5, b[2] / 2 - 0.15, { stroke: '#86b8cc', lw: 'hair' }); g.pop();
    });
  });

  /* ---------------- plate B-B aft (113-152): the A-A kit at lower density, so the port hull is no longer schematic ---------------- */
  var BY = T.BBY;
  S.back({ z: -60, name: 'B-B aft r3', bbox: [113, BY + 1.2, 152, BY + 10], minPx: 8 }, function (g) {
    var i; g.push().translate(0, BY);
    /* turbine compartment: condenser under the LP turbine, lube-oil tank, gratings with rails, banded pipes, gauge boards */
    g.rrect(118.2, 2.75, 6.6, 1.65, 0.4, F('#8fa69c', 'fine')); if (g.px > 16) for (i = 0; i < 12; i++) g.line(118.6 + i * 0.5, 2.95, 118.6 + i * 0.5, 4.2, { stroke: '#6f8a7e', lw: 'hair' });
    K.pump(g, 126.6, 3.3, 0.45, { angle: 0.3 }); g.rect(127.8, 2.65, 2.0, 1.4, F(C.oil, 'fine')); if (g.px > 20) T.stencil(g, 'МАСЛО', 128.8, 3.4, 0.16, '#2a2d33');
    [[5.1, 113.3, 131], [2.6, 113.3, 131]].forEach(function (d) { g.rect(d[1], d[0] - 0.06, d[2] - d[1], 0.06, F(C.grating, 'hair')); if (g.px > 18) K.railing(g, d[1], d[0], d[2], d[0], { h: 0.95, posts: 1.6, color: 'steel' }); });
    bandedPipe(g, 113.4, 130.8, 9.4, C.steam, 0.14); bandedPipe(g, 113.4, 130.8, 7.25, C.seaPipe, 0.09); bandedPipe(g, 131.4, 150.6, 7.2, C.fresh, 0.07); bandedPipe(g, 131.4, 141.3, 4.75, C.oil, 0.08);
    [114.0, 128.0].forEach(function (x) { g.rect(x, 7.6, 1.6, 1.5, hair('#a9b4b0')); if (g.px > 14) for (i = 0; i < 3; i++) K.gauge(g, x + 0.3 + i * 0.5, 8.75, 0.12, 0.3 + 0.2 * i); });
    /* compartment 8 (port): switchboard row, evaporator, HP air flasks, DC locker, compartment number */
    for (i = 0; i < 4; i++) K.panel(g, 136.2 + i * 0.9, 7.6, 0.85, 1.6, { color: '#9aa6a0', meters: 2, seed: 30 + i });
    g.rrect(137.3, 5.45, 1.8, 1.2, 0.4, hair('#e9eef0')); for (i = 0; i < 3; i++) g.rrect(146.6, 2.9 + i * 0.5, 2.4, 0.4, 0.18, F('#4a7ad0', 'hair'));
    K.locker(g, 149.4, 7.6, 0.5, 1.3, { color: C.fire }); T.kit(g, 133.4, 5.1); if (g.px > 10) { g.circle(131.85, 6.5, 0.32, { stroke: '#2a2d33', lw: 'obj' }); T.stencil(g, '8', 131.85, 6.5, 0.36, '#2a2d33'); }
    g.pop();
  });
  S.person({ name: 'Matros Zuev', role: 'Condensate watch (port)', costume: cs.eng(380), at: [123.0, BY + D3], facing: 1, pose: function (t) { return XS.loop(t, 18) < 0.5 ? 'inspect' : 'write'; }, prop: 'clipboard', note: 'Port hull: reading the condenser vacuum and the hot-well level' });
  S.walker({ role: 'Shaft-alley round (port)', costume: cs.eng(381), route: [[132.5, BY + D2], [148.5, BY + D2]], mode: 'pingpong', speed: 0.55, stops: [{ i: 1, dur: 8, pose: 'reach', note: 'Feeling the port thrust-block bearing for heat' }, { i: 0, dur: 6, pose: 'write', prop: 'clipboard', note: 'Logging bearing temperatures' }], note: 'Walking the port shaft alley' });
});
