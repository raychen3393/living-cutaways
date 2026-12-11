/* TYPHOON part (round 3) — the forward third of the boat brought to life.
   - Missile compartment: 7 of the 10 tubes are drawn CLOSED (seen whole: ring frames, hull number, access door, lid
     hydraulics, climate duct, varied stencils); tubes 5, 13 and 19 are cut open and show the plain museum-model
     silhouette of a missile (no internals — deliberately generic). Gratings, ladders and frame webs in the gaps.
   - Forward main-hull flank (x 21-66): ghosted rooms beyond the tubes (decks, frames, dim lit rooms, machinery
     blocks, silhouettes) at reduced contrast, and a michman at the tube-climate valve rack in the open strip x 25.5-29.5.
   - Bow: MBT-1 labelled with flood grates and vent valve; cylindrical sonar array with transducer staves, baffle and
     cable trunk; bow shutters and muzzle doors on the torpedo tubes.
   Draws over items of z-bow.js (by z), never edits their geometry. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, R = T.TUBE_R, clamp = XS.clamp, cs = T.cos, hash = XS.hash;
  var OPEN = { 2: 1, 6: 1, 9: 1 };            // tube index -> cut open (tube numbers 5, 13, 19)
  T.TUBE_OPEN = OPEN;
  var hair = function (f) { return { fill: f, stroke: INK, lw: 'hair' }; };
  var TCOL = ['#7f8a78', '#7a8676', '#84907c'];

  /* ---------------- forward main-hull flank, beyond the tubes (ghosted) ---------------- */
  var GH = '#93a2a8', gm = function (c, k) { return XS.col.mix(c, GH, k == null ? 0.55 : k); };
  var FR = [[21.6, 33, 7.6, '#d9dcd6'], [21.6, 27, 5.1, C.mach], [27, 33, 5.1, C.mach], [23, 33, 3.2, '#59616e'], [33, 42, 7.6, '#d9dcd6'], [42, 48, 7.6, '#cfd6e0'], [33, 48, 5.1, C.green], [33, 48, 3.2, '#59616e'],
    [48, 57, 7.6, '#d9dcd6'], [57, 66, 7.6, C.cream], [48, 57, 5.1, '#d8d2b2'], [57, 66, 5.1, C.mach], [48, 66, 3.2, '#59616e']];
  S.back({ z: -31, name: 'fwd flank ghost', bbox: [20.9, 2.6, 66.1, 10] }, function (g) {
    var i, c = g.ctx, x;
    g.push(); g.clip(function (c) { T.mainHullPath(c, 21, 0.12); });
    FR.forEach(function (r) { var h = r[2] < 3 ? 1.85 : r[2] < 7 ? 2.4 : 2.2; g.rect(r[0], r[2], r[1] - r[0], h, gm(r[3])); g.rect(r[0], r[2], r[1] - r[0], 0.05, gm(C.lino, 0.5)); g.rect(r[0], r[2] + h - 0.22, r[1] - r[0], 0.22, gm('#c9c3a2')); });
    /* decks and bulkheads */
    [3.2, 5.1, 7.6].forEach(function (y) { g.rect(21.4, y - 0.1, 44.6, 0.1, gm(C.steel, 0.45)); });
    [33, 48].forEach(function (bx) { g.rect(bx - 0.08, 2.8, 0.16, 7, gm(C.steel, 0.45)); });
    /* frames every 0.6 m, faint */
    if (g.px > 10) { c.beginPath(); for (x = Math.max(21.6, Math.floor(g.view.x0 / 0.6) * 0.6); x < Math.min(66, g.view.x1); x += 0.6) { c.moveTo(x, 9.75); c.lineTo(x, 9.55); c.moveTo(x, 2.85); c.lineTo(x, 3.05); } g.paint({ stroke: gm(C.steel, 0.4), lw: 'hair' }); }
    /* lit fittings, dim */
    if (g.px > 8) FR.forEach(function (r) { var h = r[2] < 3 ? 1.85 : r[2] < 7 ? 2.4 : 2.2; for (x = r[0] + 0.9; x < r[1] - 0.4; x += 2.2) g.rect(x - 0.25, r[2] + h - 0.27, 0.5, 0.05, '#e9e4c8'); });
    /* machinery blocks: battery cells, racks, climate units, converters, diesel, compressors */
    if (g.px > 5) {
      for (i = 0; i < 24; i++) g.rect(23.3 + i * 0.4, 3.2, 0.32, 1.1, gm('#1a1c22', 0.45));
      for (i = 0; i < 12; i++) g.rect(33.4 + i * 1.2, 3.2, 0.9, 1.1, gm('#1a1c22', 0.45));
      for (i = 0; i < 14; i++) g.rect(33.4 + i * 0.62, 7.6, 0.5, 1.6, gm('#9fb0a8', 0.45));
      [34.0, 38.6, 43.2].forEach(function (x) { g.rect(x, 5.1, 2.4, 1.5, gm('#7f9a8a', 0.45)); g.circle(x + 0.6, 5.9, 0.3, gm('#5a6a62', 0.45)); g.rect(x + 1.5, 6.6, 0.3, 1.0, gm('#b9cdb6', 0.45)); });
      g.rect(50.0, 5.15, 3.6, 1.9, gm('#d9b84a', 0.5)); [58.5, 61.5].forEach(function (x) { g.rrect(x, 5.2, 1.6, 0.9, 0.3, gm('#8c96a0', 0.45)); });
      [49, 51.5, 54].forEach(function (x) { g.rect(x, 7.6, 1.8, 1.4, gm('#8c96a0', 0.45)); });
      g.rect(22.2, 5.1, 2.6, 1.2, gm('#6f8a7a', 0.45)); g.circle(25.6, 5.6, 0.45, gm('#5f7a6a', 0.45));
      for (i = 0; i < 6; i++) g.rect(22 + i * 1.7, 7.6, 1.2, 1.5, gm('#9fb0a8', 0.45));
      /* silhouettes of the people furnished on plate B-B, at reduced contrast */
      [[36.6, 7.6], [40.9, 7.6], [45.2, 7.6], [35.4, 5.1], [52.4, 5.1], [60.2, 7.6], [62.0, 7.6], [63.4, 7.6], [59.6, 5.1], [29.6, 7.6], [24.5, 7.6], [44.1, 5.1]].forEach(function (p, k) {
        var h = 1.7 - 0.08 * (k % 3); g.rrect(p[0] - 0.17, p[1], 0.34, h - 0.32, 0.14, gm('#4a5f86', 0.5)); g.circle(p[0], p[1] + h - 0.15, 0.15, gm('#c9a58a', 0.55)); });
    }
    g.pop();
  });

  /* ---------------- tube-climate valve rack + michman in the open strip under the torpedo module ---------------- */
  S.back({ z: -30, name: 'climate valve rack', bbox: [25.6, 5, 29.5, 7.8] }, function (g) {
    g.rect(26.9, 5.1, 2.4, 2.45, hair('#a9bfb0')); g.rect(26.9, 7.25, 2.4, 0.3, hair('#7f9a8a'));
    var cols = [C.fresh, C.seaPipe, C.air, C.fresh], i;
    for (i = 0; i < 4; i++) { var y = 5.55 + i * 0.42; g.rect(26.95, y - 0.05, 2.3, 0.1, hair(cols[i])); if (g.px > 18) { K.valve(g, 27.4 + (i % 2) * 0.6, y, 0.13, { color: C.fire }); K.valve(g, 28.6 - (i % 2) * 0.3, y, 0.13, { color: C.fire }); } }
    K.pipe(g, [[29.2, 5.4], [29.5, 5.4]], 0.09, { color: C.fresh }); K.pipe(g, [[29.2, 6.6], [29.5, 6.6]], 0.09, { color: C.air });
    if (g.px > 26) { K.gauge(g, 27.2, 7.0, 0.1, 0.45); K.gauge(g, 27.6, 7.0, 0.1, 0.6); T.stencil(g, 'КЛИМАТ ШАХТ', 28.3, 7.4, 0.1, '#e9eef0'); g.rect(28.85, 6.85, 0.35, 0.3, hair('#f4f1e6')); }
  });
  S.person({ name: 'Michman Kuzmenko', role: 'Missile-tube climate michman', costume: cs.mich(441), at: [27.25, 5.1], facing: 1,
    pose: function (t) { var u = t % 40; return u < 14 ? { pose: 'turn', note: 'Trimming the cooling water to the tube jackets: every tube is held at a steady temperature and humidity' } : u < 26 ? { pose: 'write', prop: 'clipboard', note: 'Logging tube temperatures, every four hours' } : { pose: 'inspect', prop: undefined, note: 'Reading the dew-point gauges for tubes 1 to 19' }; } });

  /* r4: a gyro / navigation technician in the forward main hull, seen through the gap between tubes 5 and 7 (behind the tube layer) */
  S.person({ name: 'Starshina Belov', role: 'Gyro-compass technician', costume: cs.mich(442, { hat: 'none' }), at: [40.25, 7.55], facing: 1, z: 1, scale: 0.88,
    pose: 'write', prop: 'clipboard', note: 'In the forward main hull behind the tubes: logging the gyro-compass drift. Under the ice there are no stars to check it against.' });

  /* ---------------- closed tubes: seen whole ---------------- */
  var STC = ['ШАХТА', 'НЕ СТУПАТЬ', 'ТО 11.84', 'ОСМОТР', 'ТО 02.85'];
  function closedTube(g, tx, i) {
    var x0 = tx - R + 0.06, w = 2 * R - 0.12, y0 = 0.62, y1 = 16.3, col = TCOL[i % 3], k, y;
    g.rect(x0, y0, w, y1 - y0, col); g.light(x0 + 0.18, y0, 0.5, y1 - y0, 0.28); g.shade(x0 + w - 0.7, y0, 0.7, y1 - y0, 0.2); g.shade(x0 + w - 0.25, y0, 0.25, y1 - y0, 0.12);
    g.path(function (c) { c.moveTo(x0, y0 + 0.4); c.quadraticCurveTo(tx, y0 - 0.45, x0 + w, y0 + 0.4); c.lineTo(x0 + w, y0); c.lineTo(x0, y0); c.closePath(); }, { fill: INK, alpha: 0.25 });
    /* ring frames */
    if (g.px > 4) for (y = 1.9; y < 16; y += 1.55) { g.rect(x0, y, w, 0.12, XS.col.shade(col, -0.25)); if (g.px > 14) g.rect(x0, y + 0.12, w, 0.04, XS.col.shade(col, 0.25)); }
    if (g.px < 5) return;
    /* hull number and a stencil */
    T.stencil(g, String(i * 2 + 1), tx - 0.15, 9.1, 0.9, '#eef0e6', { alpha: 0.9 }); T.stencil(g, STC[i % STC.length], tx - 0.15, 7.75, 0.22, i % 2 ? '#e3c23a' : '#eef0e6', { fit: w - 0.4 });
    /* climate-control duct and umbilical box up the aft side */
    K.pipe(g, [[tx + R - 0.32, 0.9], [tx + R - 0.32, 13.2]], 0.16, { color: C.green }); if (g.px > 12) for (y = 2.5; y < 13; y += 3.1) g.rect(tx + R - 0.45, y, 0.26, 0.1, hair('#6f8a7a'));
    g.rect(tx + R - 0.62, 13.2, 0.5, 0.75, hair('#c9a24a')); if (g.px > 18) { for (k = 0; k < 4; k++) g.rect(tx + R - 0.62, 13.25 + k * 0.18, 0.5, 0.07, '#20242e'); }
    K.pipe(g, [[tx + R - 0.37, 13.95], [tx + R - 0.37, 15.2], [tx + R - 0.05, 15.2]], 0.07, { color: '#20242e' });
    /* access door low down, inspection port at mid height */
    g.rrect(tx - 0.55, 1.15, 0.8, 1.25, 0.25, F(XS.col.shade(col, 0.12), 'fine')); if (g.px > 14) { g.circle(tx - 0.15, 1.78, 0.14, { stroke: C.fire, lw: 'obj' }); g.rect(tx - 0.62, 1.4, 0.08, 0.2, '#3a424e'); g.rect(tx - 0.62, 1.95, 0.08, 0.2, '#3a424e'); }
    g.circle(tx - 0.5, 11.6, 0.26, F(XS.col.shade(col, 0.1), 'fine')); if (g.px > 20) g.dots([tx - 0.72, 11.6, tx - 0.28, 11.6, tx - 0.5, 11.82, tx - 0.5, 11.38], 0.03, { fill: INK });
    /* lid hydraulics: ram cylinder on the aft side of the top */
    if (g.px > 8) { g.rect(tx + 0.75, 14.7, 0.22, 1.5, F(C.hyd, 'hair')); g.rect(tx + 0.8, 16.2, 0.12, 0.4, F('#d9dcd6', 'hair')); K.pipe(g, [[tx + 0.86, 14.7], [tx + 0.86, 14.3], [tx + 0.2, 14.3]], 0.05, { color: C.hyd }); }
    if (g.px > 30) T.stencil(g, 'Р-' + (i * 2 + 1), tx - 0.6, 15.6, 0.14, '#20242e');
  }
  S.back({ z: -27, name: 'tubes closed', bbox: [29.4, 0.4, 66, 16.5] }, function (g) {
    T.TUBES.forEach(function (tx, i) { if (OPEN[i] || !g.vis(tx - 1.5, 0.5, tx + 1.5, 16.5)) return; closedTube(g, tx, i); });
    /* r4: open tubes read as CUT: dark interior, hatched cut walls, a pale outlined generic missile with a nose cone
       standing on its support ring, shock-absorber pads to the wall, membrane under the lid. Generic museum shape only. */
    T.TUBES.forEach(function (tx, i) { if (!OPEN[i] || !g.vis(tx - 1.5, 0.5, tx + 1.5, 16.5)) return;
      var y, mr = 0.95, mb = 1.55, mt = 13.4, nz = 16.0;
      g.rect(tx - R, 0.55, 2 * R, 16.2, '#232a33'); g.light(tx - R + 0.2, 0.6, 0.6, 16, 0.08); g.shade(tx + R - 0.6, 0.6, 0.6, 16, 0.25);
      g.rect(tx - R - 0.02, 0.55, 0.2, 16.2, { cut: 'steel', stroke: INK, lw: 'fine' }); g.rect(tx + R - 0.18, 0.55, 0.2, 16.2, { cut: 'steel', stroke: INK, lw: 'fine' });
      g.rect(tx - R + 0.15, 0.62, 2 * R - 0.3, 0.32, { cut: 'steel', stroke: INK, lw: 'fine' });
      /* support ring + cradle */
      g.rect(tx - R + 0.18, 0.94, 2 * R - 0.36, 0.22, F('#59616e', 'fine')); g.rect(tx - mr - 0.12, 1.16, 2 * mr + 0.24, 0.39, F('#8c96a0', 'fine'));
      if (g.px > 10) for (y = 1.2; y < 1.5; y += 0.12) g.line(tx - mr - 0.1, y, tx + mr + 0.1, y, { stroke: '#59616e', lw: 'hair' });
      /* shock-absorber pads */
      [3.6, 7.4, 11.2].forEach(function (yy) { g.rect(tx - R + 0.18, yy, R - mr - 0.18, 0.3, F('#3a3f30', 'hair')); g.rect(tx + mr, yy, R - mr - 0.18, 0.3, F('#3a3f30', 'hair')); });
      /* missile: cylinder + ogive nose, pale, ink outline */
      g.path(function (c) { c.moveTo(tx - mr, mb); c.lineTo(tx + mr, mb); c.lineTo(tx + mr, mt); c.quadraticCurveTo(tx + mr, nz - 0.9, tx + 0.12, nz); c.lineTo(tx - 0.12, nz); c.quadraticCurveTo(tx - mr, nz - 0.9, tx - mr, mt); c.closePath(); }, { fill: '#dcdccd', stroke: INK, lw: 'obj' });
      g.light(tx - mr + 0.1, mb, 0.35, mt - mb, 0.3); g.shade(tx + mr - 0.5, mb, 0.5, mt - mb, 0.16);
      g.line(tx - mr, mt, tx + mr, mt, { stroke: INK, lw: 'fine' });
      if (g.px > 5) [5.6, 9.8].forEach(function (yy) { g.line(tx - mr, yy, tx + mr, yy, { stroke: INK, lw: 'fine', alpha: 0.6 }); });
      g.rect(tx - mr, mb, 2 * mr, 0.35, '#b9bcae'); g.rect(tx - 0.08, nz - 0.05, 0.16, 0.25, F('#8c96a0', 'hair'));
      /* membrane under the lid */
      g.rect(tx - R + 0.18, 16.45, 2 * R - 0.36, 0.1, { fill: '#cfc7a0', stroke: INK, lw: 'hair' });
      if (g.px > 14) { T.stencil(g, 'ШАХТА ' + (i * 2 + 1), tx, 3.0, 0.28, '#3a424e'); T.stencil(g, 'museum model, generic', tx, 2.55, 0.13, '#59616e', { font: 'text', weight: 400 }); } });
  });

  /* ---------------- gaps between tubes: frame webs, gratings, ladders ---------------- */
  S.back({ z: -29, name: 'tube gaps', bbox: [27, 0.4, 66.5, 16.8] }, function (g) {
    var i, j, c = g.ctx;
    for (i = 0; i < 9; i++) {
      var a = T.TUBES[i] + R, b = T.TUBES[i + 1] - R; if (!g.vis(a, 0, b, 17)) continue;
      [4.6, 9.6, 14.6].forEach(function (y) { g.rect(a, y - 0.06, b - a, 0.06, hair('#59616e')); if (g.px > 16) { c.beginPath(); for (j = a + 0.08; j < b; j += 0.12) { c.moveTo(j, y - 0.06); c.lineTo(j, y); } g.paint({ stroke: INK, lw: 'hair', alpha: 0.5 }); } });
      if (i % 3 === 1) { K.ladder(g, (a + b) / 2, 0.9, 15.4, { w: 0.4, color: '#8c96a0' }); if (i === 4) K.lamp(g, (a + b) / 2 + 0.25, 10.4, { type: 'bulkhead', on: true, pool: 0.8 }); }
      else if (g.px > 8) { g.rect((a + b) / 2 - 0.05, 0.8, 0.1, 15.6, { fill: '#4a5a6a', alpha: 0.6 }); }
    }
  });
  /* the free-flood space is sea water while submerged: keep the forward main hull out of the water tint (see mech-ballast) */
  T.FWD_HULL_DRY = true;

  /* ---------------- bow: MBT 1, sonar array, shutters ---------------- */
  S.front({ z: 7, name: 'MBT 1 fittings', bbox: [11, 0, 21.2, 8] }, function (g) {
    var i; if (g.px < 4) return;
    for (i = 0; i < 6; i++) g.rect(12.2 + i * 1.4, T.keelY(12.2 + i * 1.4) + 0.08, 0.9, 0.12, { fill: '#0e131c' });           // flood grates in the bottom
    if (g.px > 14) for (i = 0; i < 6; i++) { var gx = 12.2 + i * 1.4, gy = T.keelY(gx) + 0.08; for (var k = 0; k < 4; k++) g.line(gx + 0.15 + k * 0.2, gy, gx + 0.15 + k * 0.2, gy + 0.12, { stroke: '#59616e', lw: 'hair' }); }
    g.rect(15.6, 7.35, 0.7, 0.2, F('#3a424e', 'fine')); g.rect(15.8, 7.55, 0.3, 0.25, F(C.fire, 'hair'));                       // main vent valve
    [13.8, 16.2, 18.6].forEach(function (x) { g.rect(x - 0.04, 0.6, 0.08, 6.8, { fill: '#59616e', alpha: 0.7 }); });           // tank frames
    T.stencil(g, 'ЦГБ 1', 17.0, 4.2, 0.55, '#e9eef0', { alpha: 0.85 }); if (g.px > 12) T.stencil(g, 'main ballast tank 1', 17.0, 3.5, 0.22, '#e9eef0', { font: 'text', weight: 400, alpha: 0.8 });
    K.pipe(g, [[19.8, 7.5], [19.8, 6.0]], 0.1, { color: C.air }); if (g.px > 20) T.stencil(g, 'ВВД', 20.2, 6.6, 0.15, '#e9eef0');
  });
  /* cylindrical sonar array (drawn over the old disc): transducer staves, top and bottom rings, baffle, cable trunk */
  S.back({ z: -29, name: 'sonar array', bbox: [3.8, 1.2, 11.2, 8.2] }, function (g) {
    var i, x0 = 4.85, x1 = 9.35, y0 = 1.9, y1 = 7.3, n = 16;
    g.circle(7.6, 4.6, 3.02, { fill: C.inner });
    g.rect(x0, y0, x1 - x0, y1 - y0, F('#4a453c', 'obj'));
    for (i = 0; i < n; i++) { var u = (i + 0.5) / n, xc = 7.1 - Math.cos(u * Math.PI) * (x1 - x0) / 2, wv = Math.max(0.04, Math.sin(u * Math.PI) * (x1 - x0) / n * 1.45);
      g.rect(xc - wv / 2, y0 + 0.2, wv, y1 - y0 - 0.4, { fill: i % 2 ? '#7a6f5a' : '#8a7e66', stroke: INK, lw: 'hair' });
      if (g.px > 22 && wv > 0.1) for (var k = 0; k < 9; k++) g.circle(xc, y0 + 0.55 + k * 0.6, Math.min(0.08, wv * 0.3), { fill: '#2f2a24' }); }
    g.light(x0, y0, 1.2, y1 - y0, 0.12); g.shade(x1 - 1.4, y0, 1.4, y1 - y0, 0.2);
    g.rect(x0 - 0.1, y1 - 0.2, x1 - x0 + 0.2, 0.25, F('#5a6470', 'fine')); g.rect(x0 - 0.1, y0 - 0.05, x1 - x0 + 0.2, 0.25, F('#5a6470', 'fine'));
    g.rect(6.8, 0.9, 0.6, 1.0, F('#5a6470', 'fine')); g.rect(6.85, 7.55, 0.5, 0.6, F('#5a6470', 'fine'));
    K.pipe(g, [[7.1, 8.15], [7.1, 8.6], [10.9, 8.6]], 0.18, { color: '#20242e' }); K.pipe(g, [[9.35, 4.6], [10.9, 4.6]], 0.12, { color: '#20242e' });
    if (g.px > 14) { T.stencil(g, "ГАК", 7.1, 7.0, 0.3, '#e9eef0'); }
  });
  S.back({ z: -29, name: 'bow shutters', bbox: [0.6, 9, 4, 13] }, function (g) {
    if (g.px < 6) return;
    [9.7, 10.9, 12.1].forEach(function (y, k) {
      var sx = 1.05 + k * 0.1 - (k === 0 ? 0.2 : 0);
      g.rect(sx - 0.04, y - 0.4, 0.58, 0.8, F('#2f3642', 'fine')); g.line(sx + 0.54, y - 0.4, sx + 0.54, y + 0.4, { stroke: '#9aa6ae', lw: 'fine' });   // shutter, flush with the skin
      g.circle(sx + 0.5, y + 0.33, 0.05, { fill: '#9aa6ae' }); g.circle(sx + 0.5, y - 0.33, 0.05, { fill: '#9aa6ae' });                                     // hinge pins
      g.ellipse(3.3, y, 0.14, 0.42, F(C.brass, 'fine')); if (g.px > 16) { K.bar(g, [[sx + 0.56, y + 0.2], [3.2, y + 0.3]], 0.04, '#8c96a0'); g.rect(3.0, y + 0.38, 0.25, 0.08, F(C.hyd, 'hair')); }  // muzzle door + linkage
    });
    if (g.px > 20) T.stencil(g, 'ТА', 2.2, 13.0, 0.25, '#e9eef0');
  });
});
