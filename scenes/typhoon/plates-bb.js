/* TYPHOON part — close-zoom furnishing of plate B-B (the PORT main hull), round 2.
   Compartments 1-3 (x 21-66, the 7.2 m forward part beside the missile tubes) appear ONLY on this plate, so they get
   their own equipment here: sonar cabinets and test bench, the pump room valve chest and trim pump, the battery wells
   with cells, bus bars and the hydrogen analyser, missile-systems racks and consoles, the gyro room, the tube
   climate plant, converter sets, the diesel generator and the HP air compressors. Plus the beyond-cut missile tubes
   above the hull get rounded tops, hatch lids and tie frames. All items are static (back band, z -69, drawn over the
   room fills of plates.js) and LOD-gated; geometry is the S frame shifted by T.BBY. Layout is illustrative (dossier §3 Z31-Z38). */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, BY = T.BBY, TAU = XS.TAU;
  var D1 = T.D1, D2 = T.D2, BW = 3.2;
  var hair = function (c) { return { fill: c, stroke: INK, lw: 'hair' }; };
  function item(name, x0, x1, fn, minPx) {
    S.back({ z: -69, name: name, bbox: [x0, BY + 2.6, x1, BY + 10], minPx: minPx || 9 }, function (g) {
      g.push().translate(0, BY); g.clip(function (c) { T.mainHullPath(c, 21, 0.08); }); fn(g); g.pop();
    });
  }
  function cab(g, x, y, w, h, col, seed) {        // equipment cabinet with a lamp row and a meter
    g.rect(x, y, w, h, F(col || '#9fb0a8', 'fine')); g.rect(x + 0.04, y + h - 0.3, w - 0.08, 0.22, hair('#3a4440'));
    if (g.px > 22) { var r = XS.rand(seed || 1), i; for (i = 0; i < Math.floor(w / 0.12); i++) g.circle(x + 0.1 + i * 0.12, y + h - 0.19, 0.025, r.pick(['#6aff6a', '#ffcf4a', '#3a4a3a', '#ff6a4a', '#6aff6a'])); g.circle(x + w / 2, y + h * 0.55, Math.min(0.1, w * 0.2), hair('#f4f1e6')); g.line(x + 0.04, y + 0.5, x + w - 0.04, y + 0.5, { stroke: INK, lw: 'hair', alpha: 0.5 }); }
  }

  /* ---------- the missile tubes seen beyond the cut, above the port hull ---------- */
  S.back({ z: -69, name: 'B-B tubes beyond', bbox: [28, BY + 9.8, 67, BY + 17.2], minPx: 4 }, function (g) {
    g.push().translate(0, BY);
    T.TUBES.forEach(function (x) {
      g.rrect(x - 1.45, 9.95, 2.9, 6.8, 0.5, { fill: '#a9b5ad', stroke: '#7d8a84', lw: 'hair' }); g.rect(x - 1.45, 9.95, 2.9, 0.4, '#a9b5ad');
      g.rect(x - 1.55, 16.62, 3.1, 0.3, { fill: '#5a6470', stroke: '#3a424e', lw: 'hair' });
      if (g.px > 10) { g.line(x - 1.45, 13, x - 2.3, 13, { stroke: '#7d8a84', lw: 'hair' }); g.line(x + 1.45, 13, x + 1.8, 13, { stroke: '#7d8a84', lw: 'hair' }); g.text(String(T.TUBES.indexOf(x) * 2 + 2), x, 13.4, { size: 0.7, fill: '#6f7c76', font: 'mono', weight: 700, minPx: 5 }); }
    });
    g.pop();
  });

  /* ---------- compartment 1 (21-33): sonar equipment, pump room, battery 1 ---------- */
  item('B-B comp 1 detail', 21, 33.1, function (g) {
    var i;
    /* D1: sonar processing cabinets + test bench */
    for (i = 0; i < 5; i++) cab(g, 25.2 + i * 0.75, D1, 0.7, 1.75, '#b9c4c8', 30 + i);
    g.rect(29.2, D1, 1.6, 0.8, F('#7a8690', 'fine')); K.screen(g, 29.35, D1 + 0.85, 0.5, 0.38, { kind: 'graph', seed: 3 }); K.screen(g, 30.0, D1 + 0.85, 0.6, 0.38, { kind: 'lines', seed: 4 });
    K.chair(g, 30.3, D1, { type: 'stool' }); K.shelf(g, 31.2, D1 + 0.9, 1.5, 0.7, { rows: 2, goods: 'parts' });
    if (g.px > 18) { K.cable(g, [22.5, 9.4], [32.8, 9.4], 0.15, { color: '#2a2d33' }); K.duct(g, [[21.8, 9.35], [32.9, 9.35]], 0.14, { color: C.green }); }
    /* D2: pump room — valve chest with 12 hand-wheels, trim pump, drain pump */
    g.rect(22.6, D2 + 0.3, 2.4, 1.3, F('#8fae96', 'fine'));
    for (i = 0; i < 12; i++) K.valve(g, 22.85 + (i % 6) * 0.38, D2 + 0.65 + Math.floor(i / 6) * 0.55, 0.13, { type: 'wheel', color: i % 4 ? 'red' : 'green' });
    K.pump(g, 26.0, D2 + 0.35, 0.32, { color: '#3f7a4a' }); K.motor(g, 26.4, D2, 0.6, 0.6, { color: '#3f7a4a' });
    K.pipe(g, [[26.0, D2 + 0.65], [26.0, 7.3], [22.0, 7.3]], 0.1, { color: C.seaPipe }); K.pipe(g, [[25.0, D2 + 0.4], [25.6, D2 + 0.4]], 0.1, { color: C.seaPipe });
    K.pump(g, 28.4, D2 + 0.3, 0.26, { color: '#5a6a8a' }); g.rect(29.2, D2, 1.4, 1.1, F(C.fresh, 'fine')); g.rect(31.0, D2, 1.6, 1.9, F('#b9c4c8', 'fine'));
    if (g.px > 20) { K.gauge(g, 29.9, D2 + 1.45, 0.13, 0.5, {}); K.gauge(g, 31.8, D2 + 1.55, 0.13, 0.35, {}); T.stencil(g, 'ТРЮМ', 24.0, D2 + 1.85, 0.14, '#2a2d33'); }
    /* forward trim tank below the pump room (x 22-27) */
    g.rect(22.2, 2.95, 4.6, 1.95, F(XS.col.mix(C.balW, '#59616e', 0.4), 'fine')); g.rect(22.25, 3.0, 4.5, 0.9, { fill: C.balW, alpha: 0.7 }); if (g.px > 18) g.text('TRIM', 24.5, 4.4, { size: 0.3, fill: '#e9eef0', font: 'mono', minPx: 5 });
    /* battery 1 cells: caps, bus bars, hydrogen analyser */
    batt(g, 27.2, 33);
  });
  function batt(g, x0, x1) {
    var i, n = Math.floor((x1 - x0 - 0.2) / 0.48);
    for (i = 0; i < n; i++) { var x = x0 + i * 0.48; g.rect(x, BW, 0.4, 1.3, F('#1f2228', 'hair')); if (g.px > 16) { g.rect(x + 0.06, BW + 1.3, 0.08, 0.06, '#c0392b'); g.rect(x + 0.26, BW + 1.3, 0.08, 0.06, '#2a2d33'); g.rect(x + 0.04, BW + 0.95, 0.32, 0.18, '#3a3f48'); } }
    if (g.px > 14) { g.rect(x0, BW + 1.42, x1 - x0 - 0.2, 0.05, '#c9a24a'); g.rect(x0 + 0.3, BW + 1.55, 0.5, 0.25, hair('#cfd3d6')); if (g.px > 28) { g.circle(x0 + 0.42, BW + 1.68, 0.05, '#6aff6a'); T.stencil(g, 'H₂', x0 + 0.65, BW + 1.68, 0.09, INK); } }
  }

  /* ---------- compartment 2 (33-48): missile-systems equipment, gyro room, tube climate plant, battery 2 ---------- */
  item('B-B comp 2 detail', 32.9, 48.1, function (g) {
    var i;
    /* D1: a long console in front of the racks, screens, the duty officer's desk */
    K.console(g, 37.5, D1, 3.0, 1.05, { color: '#6a7a78' }); K.screen(g, 37.8, D1 + 1.1, 0.7, 0.45, { kind: 'text', seed: 7 }); K.screen(g, 38.8, D1 + 1.1, 0.7, 0.45, { kind: 'lines', seed: 8 }); K.screen(g, 39.8, D1 + 1.1, 0.5, 0.45, { kind: 'graph', seed: 9 });
    K.table(g, 40.6, D1, 1.0, { h: 0.74, color: '#6a4426', items: 'papers' }); K.chair(g, 41.0, D1, { type: 'office', facing: -1 });
    if (g.px > 18) { K.duct(g, [[33.2, 9.35], [47.8, 9.35]], 0.16, { color: C.green }); for (i = 0; i < 6; i++) g.rect(33.5 + i * 2.4, 9.15, 0.1, 0.25, '#5a6170'); }
    /* gyro room: the gyro-compass binnacle under its glass dome, a cabinet, a warning lamp */
    g.rect(44.45, D1, 1.1, 0.55, F('#5a6470', 'fine')); g.rect(44.6, D1 + 0.55, 0.8, 0.3, F('#8c96a0', 'fine')); g.circle(45.0, 8.6, 0.42, hair('#9fb6c2'));
    cab(g, 46.2, D1, 0.8, 1.7, '#b9c4c8', 41); cab(g, 42.6, D1, 0.7, 1.7, '#b9c4c8', 42); if (g.px > 26) { g.circle(43.9, 9.3, 0.06, '#ffcf4a'); T.stencil(g, 'ГИРО', 45.0, 9.35, 0.12, '#2a2d33'); }
    /* D2: tube climate plant — three air-conditioning units with fans, ducts up through the hull side to the tubes */
    [34.0, 38.6, 43.2].forEach(function (x, k) {
      g.rect(x, D2, 2.4, 1.5, F('#7f9a8a', 'fine')); K.fan(g, x + 0.6, D2 + 0.8, 0.32, k * 0.7, { blades: 5, guard: true }); g.rect(x + 1.2, D2 + 0.2, 1.0, 1.0, hair('#9fb0a8'));
      if (g.px > 18) for (var j = 0; j < 5; j++) g.line(x + 1.3, D2 + 0.35 + j * 0.17, x + 2.1, D2 + 0.35 + j * 0.17, { stroke: INK, lw: 'hair' });
      K.duct(g, [[x + 1.7, D2 + 1.5], [x + 1.7, 7.35]], 0.3, { color: '#b9cdb6' });
      if (g.px > 22) K.gauge(g, x + 2.0, D2 + 1.25, 0.09, 0.4 + 0.15 * k);
    });
    if (g.px > 18) K.pipe(g, [[33.2, D2 + 1.95], [47.8, D2 + 1.95]], 0.08, { color: C.fresh });
    batt(g, 33.4, 48);
  });

  /* ---------- compartment 3 (48-66): converters, spares and classroom, diesel generator, HP compressors ---------- */
  item('B-B comp 3 detail', 47.9, 66.1, function (g) {
    var i;
    /* D1: converters — two motor-generator sets and distribution boards */
    [48.6, 51.4].forEach(function (x) { K.motor(g, x, D1, 1.1, 0.9, { color: '#3f6a8a' }); K.generator(g, x + 1.15, D1, 1.2, 0.95, { color: '#3f7a5a' }); g.rect(x - 0.05, D1, 2.5, 0.1, '#2a2d33'); });
    for (i = 0; i < 3; i++) K.panel(g, 54.3 + i * 0.85, D1, 0.8, 1.8, { color: '#9aa6a8', seed: 60 + i });
    /* D1: spares and the damage-control classroom (blackboard, benches) */
    g.rect(58.5, D1 + 0.75, 2.2, 1.0, { fill: '#2f3a34', stroke: '#6a4426', lw: 'fine' });
    if (g.px > 20) { g.text('ПЛ 941', 59.0, D1 + 1.5, { size: 0.16, fill: '#e8e2cc', font: 'mono', minPx: 4 }); g.path(function (c) { c.moveTo(58.8, D1 + 1.05); c.lineTo(60.4, D1 + 1.05); c.moveTo(59.2, D1 + 0.95); c.lineTo(59.2, D1 + 1.25); c.moveTo(59.8, D1 + 0.95); c.lineTo(59.8, D1 + 1.25); }, { stroke: '#e8e2cc', lw: 'fine' }); }
    K.bench(g, 59.6, D1, 1.2, {}); K.bench(g, 61.3, D1, 1.2, {});
    K.shelf(g, 62.8, D1, 3.0, 1.8, { rows: 4, goods: 'parts' });
    /* D2: diesel generator — exhaust, fuel day tank, control panel */
    K.pipe(g, [[51.8, D2 + 1.95], [51.8, 7.3], [49.0, 7.3]], 0.18, { color: '#7a6a5a', lagging: true }); g.rect(48.4, D2 + 1.5, 1.0, 0.7, F(C.oil, 'fine')); if (g.px > 18) g.rect(48.5, D2 + 1.55, 0.8, 0.35, { fill: '#b98a2e', alpha: 0.8 });
    K.panel(g, 55.5, D2, 1.1, 1.9, { color: '#9aa6a8', seed: 70 }); if (g.px > 22) { K.gauge(g, 50.6, D2 + 2.05, 0.1, 0.6); K.gauge(g, 51.0, D2 + 2.05, 0.1, 0.3); }
    if (g.px > 26) T.stencil(g, 'ДГ-800', 51.8, D2 + 0.4, 0.14, '#2a2d33');
    /* below D2: diesel fuel and fresh-water tanks in the bilge of the forward hull */
    [[48.3, 56.8, '#7a6a50', 'ДТ  diesel fuel'], [57.1, 65.7, C.fresh, 'fresh water']].forEach(function (k) { g.rect(k[0], 2.85, k[1] - k[0], 2.1, F(XS.col.mix(k[2], '#59616e', 0.35), 'fine')); g.rect(k[0] + 0.05, 2.9, k[1] - k[0] - 0.1, 1.2, { fill: k[2], alpha: 0.55 }); if (g.px > 14) { g.text(k[3], (k[0] + k[1]) / 2, 4.5, { size: 0.28, fill: '#e9eef0', font: 'mono', minPx: 4 }); g.rect(k[1] - 0.6, 3.0, 0.08, 1.7, hair('#e9eef0')); } });
    /* D2: HP air compressors and a bank of air flasks */
    [58.5, 61.5].forEach(function (x) { g.rect(x + 0.1, D2 + 0.9, 1.4, 0.3, F('#5a6470', 'hair')); K.motor(g, x + 0.2, D2 + 1.2, 0.8, 0.5, { color: '#3f7a4a' }); });
    for (i = 0; i < 4; i++) g.rrect(63.8 + i * 0.45, D2, 0.36, 1.95, 0.17, F(C.air, 'fine'));
    if (g.px > 18) { K.pipe(g, [[59.3, D2 + 1.7], [59.3, 7.1], [65.4, 7.1], [65.4, D2 + 1.95]], 0.06, { color: C.air }); K.gauge(g, 63.0, D2 + 1.6, 0.13, 0.8, { redline: 0.9 }); }
  });

  /* ---------- aft spaces on B-B that were bare: bakery, study, turbine and comp 8 fittings ---------- */
  item('B-B living detail', 65.9, 100.1, function (g) {
    /* bakery: deck oven with glowing door, dough mixer, bread racks */
    g.rect(66.6, D2, 1.4, 1.5, F('#a0a6ac', 'fine')); g.rect(66.75, D2 + 0.55, 1.1, 0.45, '#e0662e'); g.rect(66.75, D2 + 0.55, 1.1, 0.45, { stroke: INK, lw: 'hair' });
    if (g.px > 20) for (var i = 0; i < 8; i++) g.ellipse(68.95 + (i % 4) * 0.22, D2 + 0.62 + Math.floor(i / 4) * 0.4, 0.09, 0.05, '#c98a3e');
    K.lamp(g, 75.0, 9.75, { type: 'bulb', on: true, pool: 0.5 }); g.rect(68.6, 9.0, 0.2, 0.2, hair('#3a4a3a'));
    /* crew mess: the cinema screen on the forward bulkhead */
    g.rect(68.85, 8.35, 1.2, 1.0, hair('#f4f1e6'));
  }, 12);
});
