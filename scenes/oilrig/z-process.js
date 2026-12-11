/* OILRIG part: the process end, x +12 .. +53 (dossier Z21 manifolds + cement room, Z22 pipe deck, Z23 separation,
   Z24 separation cellar, Z25 gas compression, Z26 compression cellar, Z27 flare KO drum) and the production flow markers.
   R.procOn(S): false while the "Flare up" action has tripped the plant (flow markers stop, bubbles stop). */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); if (g.px * w > 6) g.shade(x + w * 0.72, y, w * 0.28, h, 0.14); }
  function label(g, s, x, y, sz, col) { if (g.px * sz > 4) g.text(s, x, y, { size: sz, fill: col || INK, font: 'mono' }); }
  function vw(g, x, y, r) { if (g.px * r < 2) return; g.circle(x, y, r, { stroke: '#c8372b', lw: 'fine' }); g.line(x - r, y, x + r, y, { stroke: '#c8372b', lw: 'hair' }); }
  function grating(g, x0, x1, y) { g.rect(x0, y - 0.08, x1 - x0, 0.08, { fill: '#8a949a', stroke: INK, lw: 'hair' }); }
  R.procOn = function (S) { if (!S.actionRunning('flare')) return true; var a = S.actionTime('flare'); return a < 3 || a > 52; };

  /* a horizontal pressure vessel drawn SECTIONED: steel shell cut (dark), contents in layers, internals */
  function vesselPath(c, x0, x1, yc, r) { c.moveTo(x0 + r * 0.5, yc + r); c.lineTo(x1 - r * 0.5, yc + r); c.ellipse(x1 - r * 0.5, yc, r * 0.5, r, 0, Math.PI / 2, -Math.PI / 2, true); c.lineTo(x0 + r * 0.5, yc - r); c.ellipse(x0 + r * 0.5, yc, r * 0.5, r, 0, -Math.PI / 2, -3 * Math.PI / 2, true); c.closePath(); }
  function sepVessel(g, x0, x1, yc, D, o) {
    var r = D / 2, t = 0.09;
    g.path(function (c) { vesselPath(c, x0, x1, yc, r); }, { fill: C.cut, stroke: INK, lw: 'cut' });
    g.push(); g.clip(function (c) { vesselPath(c, x0 + t, x1 - t, yc, r - t); });
    var yb = yc - r, yw = yb + o.water, yo = yb + o.oil;
    g.rect(x0, yb, x1 - x0, D, '#f4ecc0');                                           // gas space, pale yellow tint
    g.rect(x0, yb, o.weir - x0, yo - yb, C.oil);                                     // oil (west of the weir)
    g.rect(o.weir, yb, x1 - o.weir, yo - yb - 0.55, C.oil);                          // oil compartment beyond the weir (lower)
    g.rect(x0, yb, o.weir - x0, yw - yb, C.pw);                                      // water at the bottom
    g.line(x0, yo, o.weir, yo, { stroke: '#e9d38a', lw: 'fine' }); g.line(x0, yw, o.weir, yw, { stroke: '#7fc6c8', lw: 'fine' });
    g.light(x0, yo - 0.12, o.weir - x0, 0.1, 0.12);
    // internals: inlet deflector, perforated calming baffle, weir plate, mist extractor pad, vortex breakers
    g.rect(o.inlet - 0.05, yc + r - 1.3, 0.1, 0.9, { fill: '#7f8a8f', stroke: INK, lw: 'hair' });
    g.rect(o.baffle - 0.05, yb + 0.15, 0.1, D - 0.6, { fill: '#7f8a8f', stroke: INK, lw: 'hair' });
    if (g.px > 14) for (var k = 0; k < 9; k++) g.circle(o.baffle, yb + 0.35 + k * (D - 0.9) / 8, 0.035, '#f4ecc0');
    g.rect(o.weir - 0.05, yb, 0.1, o.weirH, { fill: '#6f7a80', stroke: INK, lw: 'hair' });
    if (o.mist) { g.rect(o.mist - 0.5, yc + r - 0.6, 1.0, 0.35, { fill: '#c9cfd2', stroke: INK, lw: 'hair' }); if (g.px > 18) for (k = 0; k < 8; k++) g.line(o.mist - 0.45 + k * 0.12, yc + r - 0.58, o.mist - 0.4 + k * 0.12, yc + r - 0.27, { stroke: '#7f8a8f', lw: 'hair' }); }
    g.pop();
    // saddles
    [x0 + (x1 - x0) * 0.2, x0 + (x1 - x0) * 0.8].forEach(function (sx) { g.poly([sx - 0.6, o.floor, sx + 0.6, o.floor, sx + 0.45, yb + 0.2, sx - 0.45, yb + 0.2], { fill: C.steel, stroke: INK, lw: 'fine' }); });
    if (o.tag) { g.rect((x0 + x1) / 2 - 1.3, yc + r - 0.45, 2.6, 0.3, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); label(g, o.tag, (x0 + x1) / 2, yc + r - 0.3, 0.16); }
  }
  function bridle(g, x, y0, y1, lvl) {                                                 // magnetic-flag level gauge on the visible face
    g.rect(x - 0.06, y0, 0.12, y1 - y0, { fill: '#e8ecee', stroke: INK, lw: 'hair' });
    if (g.px > 14) { var n = Math.round((y1 - y0) / 0.08), k; for (k = 0; k < n; k++) { var yy = y0 + k * 0.08; g.rect(x - 0.05, yy, 0.1, 0.06, yy < lvl ? '#e0402b' : '#f3f1ea'); } }
  }
  function pv(g, x, y) { box(g, x - 0.18, y, 0.36, 0.5, '#c8372b'); g.rect(x - 0.08, y + 0.5, 0.16, 0.35, '#5a5f66'); }   // relief valve

  /* =========================== Z21 MANIFOLDS (cellar) =========================== */
  S.back({ z: -30, name: 'Z21 manifolds', bbox: [12, 24, 19, 32] }, function (g) {
    var i;
    K.pipe(g, [[12.2, 27.5], [18.9, 27.5]], 0.41, { color: C.well, flanges: true, every: 2.2 });         // production header
    K.pipe(g, [[12.2, 26.3], [18.9, 26.3]], 0.22, { color: C.well, flanges: true, every: 2.2 });         // test header
    K.pipe(g, [[12.2, 25.4], [18.9, 25.4]], 0.11, { color: C.gas });                                     // gas-lift distribution, ~140 bar
    K.pipe(g, [[12.2, 24.8], [18.9, 24.8]], 0.2, { color: C.inj });                                      // water injection
    for (i = 0; i < 6; i++) { var x = 12.7 + i * 1.05;
      K.pipe(g, [[x, 30.6], [x, 26.3]], 0.15, { color: C.well });
      box(g, x - 0.17, 28.6, 0.34, 0.45, '#5d6b74', 'hair'); g.rect(x - 0.06, 29.05, 0.12, 0.3, C.yellow);   // choke + position indicator
      if (g.px > 14) { vw(g, x + 0.25, 27.8, 0.11); vw(g, x + 0.25, 26.65, 0.11); }                         // diverter valve pair
      if (g.px > 22) { g.circle(x - 0.25, 29.6, 0.08, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); }
    }
    // chemical-injection rack: little plunger pumps on a drip tray
    g.rect(16.9, 29.6, 1.9, 1.3, { fill: '#c9cfd2', stroke: INK, lw: 'hair' }); for (i = 0; i < 3; i++) g.rect(17.0 + i * 0.6, 29.65, 0.5, 0.55, { fill: ['#e8d070', '#a9c9e0', '#d9a9c9'][i], stroke: INK, lw: 'hair' });
  });
  S.mid({ z: 22, name: 'Z21 chemical pumps', minPx: 14, bbox: [16.9, 30.2, 18.8, 31] }, function (g, t) {
    for (var i = 0; i < 3; i++) { var k = (t + i * 0.33) % 1, s = k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8; g.rect(17.15 + i * 0.6, 30.25 + 0.18 * s, 0.2, 0.08, '#5a5f66'); g.line(17.25 + i * 0.6, 30.25, 17.25 + i * 0.6, 30.25 + 0.18 * s, { stroke: '#9aa3a8', lw: 'fine' }); }
  });
  /* =========================== Z21 CEMENT UNIT + P-TANKS (module) =========================== */
  S.back({ z: -32, name: 'Z21 P-tanks (behind)', bbox: [12, 32, 19, 41.5] }, function (g) {
    R.behind(g, function () { ['BARITE', 'BENTONITE', 'CEMENT'].forEach(function (s, k) { var x = 12.3 + k * 2.2; g.rrect(x, 33.6, 2.1, 6.2, 0.8, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); label(g, s, x + 1.05, 38.4, 0.2); }); });
    g.poly([17.6, 40.6, 18.6, 40.6, 18.1, 39.6], { fill: '#d9dcd8', stroke: INK, lw: 'hair' }); g.rect(17.75, 40.6, 0.7, 0.6, { fill: '#d9dcd8', stroke: INK, lw: 'hair' });  // dust-collector cyclone
    K.pipe(g, [[12.2, 41.0], [18.9, 41.0]], 0.13, { color: '#c9cfd2' });
  });
  S.back({ z: -30, name: 'Z21 cementing unit', bbox: [12.5, 32, 18.2, 35] }, function (g) {
    var i;
    g.rect(12.6, 32, 5.5, 0.3, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    box(g, 12.7, 32.3, 1.6, 1.9, '#c8372b'); box(g, 14.4, 32.3, 1.6, 1.9, '#c8372b');                      // two plunger pumps
    for (i = 0; i < 2; i++) if (g.px > 12) { g.rect(12.85 + i * 1.7, 33.4, 1.3, 0.12, '#e8ecee'); g.rect(12.85 + i * 1.7, 32.9, 1.3, 0.12, '#e8ecee'); }
    g.rect(16.1, 32.3, 1.95, 1.4, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); label(g, 'DISPL bbl', 17.07, 33.0, 0.13);    // displacement tanks
    g.rrect(16.3, 33.7, 1.2, 0.7, 0.2, { fill: '#c9cfd2', stroke: INK, lw: 'hair' });                                          // mixer tub
    // round 4: plunger heads, HP treating iron to the drill floor, bulk drop from the cement tank, local panel with a pressure chart
    if (g.px > 12) for (i = 0; i < 6; i++) { var px0 = 12.85 + (i % 3) * 0.45 + (i > 2 ? 1.7 : 0); g.rect(px0, 33.75, 0.32, 0.38, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); g.rect(px0 + 0.12, 34.13, 0.08, 0.12, '#5a5f66'); }
    K.pipe(g, [[15.2, 34.2], [15.2, 35.2], [18.1, 35.2]], 0.14, { color: '#d8d4c8', flanges: true, every: 0.9 });
    if (g.px > 10) { g.text('HP LINE TO DRILL FLOOR  690 bar', 16.0, 35.42, { size: 0.1, fill: INK, font: 'mono', align: 'center' }); }
    K.pipe(g, [[16.9, 33.6], [16.9, 34.4]], 0.16, { color: '#8f958f' }); g.rect(16.75, 33.85, 0.3, 0.18, { fill: C.yellow, stroke: INK, lw: 'hair' });
    g.rect(12.75, 34.3, 1.3, 1.05, { fill: '#5d6b74', stroke: INK, lw: 'fine' }); g.circle(13.15, 34.82, 0.33, { fill: '#f1ead6', stroke: INK, lw: 'hair' });
    if (g.px > 20) { g.path(function (c) { for (var k = 0; k <= 24; k++) { var a = k / 24 * Math.PI * 2, r = 0.12 + 0.15 * (k > 8 && k < 15 ? 1 : 0.25); c[k ? 'lineTo' : 'moveTo'](13.15 + r * Math.cos(a), 34.82 + r * Math.sin(a)); } }, { stroke: '#c8372b', lw: 'hair' });
      [0, 1].forEach(function (k) { g.circle(13.75, 35.05 - k * 0.42, 0.14, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); g.line(13.75, 35.05 - k * 0.42, 13.84, 35.12 - k * 0.42, { stroke: INK, lw: 'hair' }); }); }
  });

  /* =========================== Z23 SEPARATION (module deck) =========================== */
  S.back({ z: -32, name: 'Z23 test separator + flare header', bbox: [19, 38.5, 35, 42] }, function (g) {
    g.ctx.globalAlpha = 0.6; g.rrect(21.0, 39.2, 7.0, 1.9, 0.9, { fill: '#b9c0c1', stroke: INK, lw: 'fine' }); g.ctx.globalAlpha = 1;
    if (g.px > 20) { g.rect(23.7, 39.6, 1.6, 0.3, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); label(g, 'ON TEST: P-4', 24.5, 39.75, 0.13); }
    K.pipe(g, [[19.2, 41.35], [34.8, 41.35]], 0.6, { color: '#2a2d33', flanges: true, every: 4 });                          // 24-in flare header
  });
  S.back({ z: -28, name: 'Z23 V-101 1st stage separator', bbox: [19.4, 32, 35, 41.2] }, function (g) {
    sepVessel(g, 20, 34, 36.1, 3.4, { water: 0.9, oil: 1.87, weir: 30.8, weirH: 1.7, inlet: 21.5, baffle: 23.5, mist: 32, floor: 33.15, tag: 'V-101 1ST STAGE SEP' });
    // nozzles: inlet (top west, from the manifold), gas out (top, x 32), oil out (bottom east 32.6), water out (bottom 29.8)
    K.pipe(g, [[21.0, 37.8], [21.0, 39.0], [19.2, 39.0]], 0.3, { color: C.well, flanges: true, every: 1 });
    K.pipe(g, [[32, 37.8], [32, 40.4], [34.8, 40.4]], 0.3, { color: C.gas, flanges: true, every: 1 });
    K.pipe(g, [[32.6, 34.4], [32.6, 33.6], [34.8, 33.6]], 0.25, { color: C.oil, flanges: true, every: 1 });
    K.pipe(g, [[29.8, 34.4], [29.8, 33.4], [29.0, 33.4], [29.0, 32]], 0.2, { color: C.pw, flanges: true, every: 1 });
    bridle(g, 27, 34.6, 37.6, 36.0); bridle(g, 31.6, 34.6, 37.6, 35.7);
    pv(g, 25.7, 37.8); pv(g, 26.3, 37.8); K.pipe(g, [[25.7, 38.65], [25.7, 41.05]], 0.2, { color: '#2a2d33' }); K.pipe(g, [[26.3, 38.65], [26.3, 41.05]], 0.2, { color: '#2a2d33' });
    // crude cooler under the vessel, step platform at the sight glass, sampling station
    g.rrect(24.0, 32.1, 6.0, 1.0, 0.45, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); g.rect(24.0, 32.1, 0.3, 1.0, { fill: '#7f8a8f', stroke: INK, lw: 'hair' });
    g.rect(26.3, 32, 1.4, 0.5, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.rect(26.35, 32.5, 1.3, 0.06, '#8a949a');
    box(g, 33.9, 32, 0.8, 1.2, '#c9cfd2'); if (g.px > 20) { g.rect(34.0, 33.2, 0.12, 0.25, '#4a3220'); g.rect(34.2, 33.2, 0.12, 0.25, '#4a3220'); }
    if (g.px > 26) { g.rect(29.3, 36.3, 0.5, 0.35, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); label(g, 'PERMIT', 29.55, 36.5, 0.07, '#c8372b'); }
  });
  S.mid({ z: 20, name: 'Z23/24 separator bubbles', minPx: 8, bbox: [20, 26, 32, 38] }, function (g, t) {
    if (!R.procOn(S)) return;
    var i, u;
    for (i = 0; i < 12; i++) { u = (t * 0.35 + i / 12) % 1; g.circle(20.9 + (i % 4) * 0.55 + 0.1 * sin(t + i), 35.0 + u * 1.3, 0.04 + 0.03 * (i % 2), { stroke: '#e9d38a', lw: 'hair' }); }
    for (i = 0; i < 22; i++) { u = (t * 0.5 + i / 22) % 1; g.circle(20.8 + (i % 11) * 0.8 + 0.1 * sin(t * 2 + i), 26.4 + u * 1.5, 0.035 + 0.03 * (i % 3), { stroke: '#f4ecc0', lw: 'hair' }); }
    // inlet spray against the deflector
    for (i = 0; i < 5; i++) { u = (t * 1.6 + i / 5) % 1; g.rect(21.05 + u * 0.4, 37.4 - u * 0.9, 0.06, 0.06, C.well); }
  });

  /* =========================== Z24 SEPARATION CELLAR =========================== */
  S.back({ z: -30, name: 'Z24 closed drain drum (behind)', bbox: [19.5, 29.8, 26, 31.8] }, function (g) { R.behind(g, function () { g.rrect(20.0, 30.05, 5.0, 1.6, 0.7, { fill: '#b9c0c1', stroke: INK, lw: 'fine' }); label(g, 'CLOSED DRAINS', 22.5, 30.85, 0.14); }); });
  S.back({ z: -28, name: 'Z24 V-102 + produced water', bbox: [19.4, 24, 35, 31.8] }, function (g) {
    var i;
    sepVessel(g, 20.3, 31.7, 27.6, 3.0, { water: 0.6, oil: 1.55, weir: 29.2, weirH: 1.5, inlet: 21.3, baffle: 23.0, mist: 30.6, floor: 24.0, tag: 'V-102 2ND STAGE' });
    K.pipe(g, [[30.6, 29.1], [30.6, 31.0], [34.8, 31.0]], 0.4, { color: C.gas });                                             // flash gas, LP
    K.pipe(g, [[31.0, 26.1], [31.0, 25.0], [34.8, 25.0]], 0.25, { color: C.oil });                                           // oil to the export pumps
    // hydrocyclones (horizontal) and the degasser drum
    for (i = 0; i < 2; i++) { g.rrect(31.9, 29.0 + i * 1.0, 2.9, 0.75, 0.35, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); if (g.px > 16) for (var k = 0; k < 6; k++) g.line(32.2 + k * 0.42, 29.1 + i, 32.3 + k * 0.42, 29.65 + i, { stroke: '#7f8a8f', lw: 'hair' }); }
    g.rrect(32.6, 25.3, 1.8, 3.4, 0.6, { fill: '#c9d5d6', stroke: INK, lw: 'obj' }); g.shade(33.9, 25.4, 0.5, 3.2, 0.15); label(g, 'DEGASSER', 33.5, 27.1, 0.12);
    K.pipe(g, [[33.5, 25.3], [33.5, 24.6], [26.0, 24.6], [26.0, 24.0]], 0.2, { color: C.pw, flanges: true, every: 2.5 });  // clean water down the disposal caisson
    K.pipe(g, [[34.4, 28.2], [34.8, 28.2]], 0.06, { color: C.oil });
    // open-drain gullies with yellow kerbs
    [20.6, 25.0, 31.6].forEach(function (x) { g.rect(x, 24, 0.6, 0.08, C.yellow); });
    if (g.px > 25) label(g, '< 40 mg/l', 33.5, 26.6, 0.08);
  });

  /* =========================== Z25 GAS COMPRESSION =========================== */
  S.back({ z: -32, name: 'Z25 standby train + bridge crane', bbox: [35, 32, 50, 42] }, function (g) {
    R.behind(g, function () { box(g, 36.6, 32.3, 4.0, 2.4, '#8a949a'); });
    g.rect(35.2, 40.85, 14.6, 0.2, { fill: C.yellowSh, stroke: INK, lw: 'hair' }); g.rect(41.0, 40.4, 2.0, 0.45, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.line(42.0, 40.4, 42.0, 39.4, { stroke: INK, lw: 'hair' });
    label(g, '10 t', 42.0, 40.62, 0.15);
  });
  S.back({ z: -28, name: 'Z25 compressor train K-201', bbox: [35, 32, 50, 42] }, function (g) {
    g.rect(35.8, 32, 13.4, 0.4, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    // LP and HP barrel compressors with nozzles up, gearbox, gas-turbine driver enclosure
    g.rrect(36.2, 32.7, 2.4, 1.6, 0.4, { fill: '#5d7a8a', stroke: INK, lw: 'obj' }); g.rect(36.5, 34.3, 0.5, 1.2, '#5d7a8a'); g.rect(37.8, 34.3, 0.5, 1.2, '#5d7a8a');
    g.rrect(39.2, 32.8, 2.2, 1.4, 0.4, { fill: '#5d7a8a', stroke: INK, lw: 'obj' }); g.rect(39.5, 34.2, 0.4, 1.3, '#5d7a8a'); g.rect(40.6, 34.2, 0.4, 1.3, '#5d7a8a');
    box(g, 41.8, 32.6, 1.2, 1.5, '#4c5763');
    g.rect(43.5, 32.4, 5.5, 4.1, { fill: '#c9cfd2', stroke: INK, lw: 'obj' }); g.shade(47.6, 32.4, 1.4, 4.1, 0.14);
    if (g.px > 8) for (var i = 0; i < 9; i++) g.line(43.6, 32.8 + i * 0.42, 48.9, 32.8 + i * 0.42, { stroke: '#a9b0b3', lw: 'hair' });
    K.duct(g, [[48.3, 36.5], [48.3, 41.7]], 1.4, { color: '#8e969a' }); label(g, 'K-201', 46.2, 35.8, 0.3);
    // overhead yellow suction / discharge lines with the anti-surge recycle valve
    K.pipe(g, [[36.75, 35.5], [36.75, 38.6], [35.2, 38.6]], 0.4, { color: C.gas, flanges: true, every: 1.2 });
    K.pipe(g, [[38.05, 35.5], [38.05, 37.6], [39.7, 37.6], [39.7, 35.5]], 0.32, { color: C.gas, flanges: true, every: 1.2 });
    K.pipe(g, [[40.8, 35.5], [40.8, 39.4], [49.6, 39.4]], 0.28, { color: C.gas, flanges: true, every: 1.5 });
    K.pipe(g, [[39.0, 39.4], [39.0, 38.6]], 0.2, { color: C.gas });
    box(g, 38.5, 37.95, 1.0, 0.65, '#c8372b'); g.rect(38.8, 38.6, 0.4, 0.5, '#5a5f66'); label(g, 'ASV', 39.0, 38.2, 0.12, '#f3f1ea');
    // seal-gas and lube-oil consoles at the skid side, local panel
    g.rect(35.95, 32.4, 0.1, 3.6, C.steelSh); g.rect(37.15, 32.4, 0.1, 3.6, C.steelSh); box(g, 35.8, 36.0, 1.6, 1.4, '#c9b27a'); label(g, 'LUBE', 36.6, 36.7, 0.13);
    box(g, 42.3, 34.4, 0.7, 1.7, '#c9cfd2');
    if (g.px > 20) for (i = 0; i < 6; i++) g.circle(42.45 + (i % 2) * 0.35, 34.8 + Math.floor(i / 2) * 0.4, 0.07, { fill: '#f3f1ea', stroke: INK, lw: 'hair' });
    label(g, 'DGS', 42.65, 36.2, 0.12);
    // round 4: barrel casings: bolted end covers (split flanges), bearing housings and casing nameplates
    [[36.2, 2.4, 32.7, 1.6, 'LP'], [39.2, 2.2, 32.8, 1.4, 'HP']].forEach(function (b) {
      [b[0] + 0.25, b[0] + b[1] - 0.25].forEach(function (x) { g.rect(x - 0.08, b[2] + 0.1, 0.16, b[3] - 0.2, { fill: '#46606e', stroke: INK, lw: 'hair' });
        if (g.px > 24) for (var k = 0; k < 5; k++) g.circle(x, b[2] + 0.25 + k * (b[3] - 0.5) / 4, 0.03, '#d8dcda'); });
      g.rect(b[0] - 0.3, b[2] + 0.45, 0.3, 0.6, { fill: '#5a5f66', stroke: INK, lw: 'hair' }); g.rect(b[0] + b[1], b[2] + 0.45, 0.3, 0.6, { fill: '#5a5f66', stroke: INK, lw: 'hair' });
      if (g.px > 14) { g.rect(b[0] + b[1] / 2 - 0.35, b[2] + 0.55, 0.7, 0.4, { fill: '#e8ecee', stroke: INK, lw: 'hair' }); label(g, b[4], b[0] + b[1] / 2 - 0.12, b[2] + 0.7, 0.14); }
    });
    // the GT enclosure cut open: gas generator and power turbine on the skid, intake plenum, fire & gas head
    g.rect(43.9, 32.6, 4.8, 2.7, { fill: '#e8ecee', stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(44.1, 33.4); c.lineTo(45.0, 33.1); c.lineTo(47.2, 33.25); c.lineTo(48.3, 33.0); c.lineTo(48.3, 34.6); c.lineTo(47.2, 34.35); c.lineTo(45.0, 34.5); c.lineTo(44.1, 34.2); c.closePath(); }, { fill: '#8a949a', stroke: INK, lw: 'fine' });
    g.rect(45.0, 33.0, 0.12, 1.6, '#5a5f66'); g.rect(47.2, 33.15, 0.12, 1.3, '#5a5f66'); g.rect(44.2, 32.6, 0.3, 0.5, C.steelSh); g.rect(47.8, 32.6, 0.3, 0.4, C.steelSh);
    if (g.px > 12) { label(g, 'GAS TURBINE 13 MW', 46.3, 34.95, 0.13); g.circle(48.4, 35.1, 0.07, '#e2b521'); }
  });
  S.mid({ z: 20, name: 'Z25 couplings', minPx: 8, bbox: [38.6, 32.7, 43.5, 34] }, function (g, t) {
    var a = R.procOn(S) ? t * 50 : 0;
    [[38.6, 39.2], [41.4, 41.8], [43.0, 43.5]].forEach(function (c) { var x = (c[0] + c[1]) / 2; g.rect(c[0], 33.2, c[1] - c[0], 0.5, { fill: C.yellow, stroke: INK, lw: 'hair' });
      for (var k = 0; k < 2; k++) { var yy = 33.45 + 0.2 * sin(a + k * Math.PI); g.line(c[0], yy, c[1], yy, { stroke: '#7a5a10', lw: 'fine' }); } });
  });

  /* =========================== Z26 COMPRESSION CELLAR =========================== */
  S.back({ z: -30, name: 'Z26 scrubbers + coolers (behind)', bbox: [43, 24, 48, 31.6] }, function (g) {
    R.behind(g, function () { [44.2, 46.6].forEach(function (x, k) { g.rrect(x - 0.9, 24, 1.8, 5.2, 0.7, { fill: '#b9c0c1', stroke: INK, lw: 'fine' }); label(g, 'V-20' + (k + 1), x, 28.0, 0.15); });
    g.rrect(40.5, 29.6, 7.0, 0.9, 0.4, { fill: '#a9b6b8', stroke: INK, lw: 'fine' }); });
  });
  S.back({ z: -27, name: 'Z26 export pumps + metering + glycol + pig launchers', bbox: [35, 24, 50, 32] }, function (g) {
    var i;
    // export pumps (A in front): 2 MW motor + multistage pump, 110 bar
    g.rect(35.6, 24, 4.6, 0.3, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    box(g, 35.7, 24.3, 1.8, 1.3, '#2f5f9e'); box(g, 37.7, 24.4, 2.4, 1.0, '#6a6f52'); if (g.px > 12) for (i = 0; i < 7; i++) g.line(37.8 + i * 0.33, 24.4, 37.8 + i * 0.33, 25.4, { stroke: '#4c5038', lw: 'hair' });
    K.pipe(g, [[39.6, 25.4], [39.6, 26.4], [40.2, 26.4], [40.2, 24.0]], 0.3, { color: C.oil, flanges: true, every: 1 });
    // riser ESD valves in fire-proof boxes at the riser tops
    [40.2, 38.9].forEach(function (x, k) { g.rect(x - 0.45, 24.0, 0.9, 0.8, { fill: '#c9b27a', stroke: INK, lw: 'fine' }); g.rect(x - 0.2, 24.8, 0.4, 0.4, { fill: k ? C.yellow : '#2a2d33', stroke: INK, lw: 'hair' }); });
    // fiscal metering skid: three meter runs and the prover loop
    for (i = 0; i < 3; i++) K.pipe(g, [[40.5, 26.9 + i * 0.45], [43.3, 26.9 + i * 0.45]], 0.18, { color: C.oil, flanges: true, every: 0.7 });
    K.pipe(g, [[40.6, 28.6], [43.2, 28.6], [43.2, 29.3], [40.6, 29.3]], 0.2, { color: '#6a6f52' });
    label(g, 'PROVER', 41.9, 28.95, 0.12);
    // glycol contactor tower, pig launchers (oil low, gas above) with pigs in a cradle
    g.rrect(48.15, 24.5, 1.5, 7.1, 0.6, { fill: '#c9c4d6', stroke: INK, lw: 'obj' }); g.shade(49.2, 24.6, 0.45, 6.9, 0.14); K.pipe(g, [[48.1, 30.6], [46.0, 30.6]], 0.1, { color: C.glycol });
    if (g.px > 10) for (i = 0; i < 6; i++) g.line(48.2, 25.3 + i * 1.0, 49.6, 25.3 + i * 1.0, { stroke: '#8a7aa6', lw: 'hair' });
    g.rrect(44.0, 25.15, 4.0, 0.76, 0.2, { fill: '#2a2d33', stroke: INK, lw: 'fine' }); g.rect(43.8, 25.0, 0.25, 1.05, { fill: '#5a5f66', stroke: INK, lw: 'fine' });    // oil launcher, door to the west
    g.rrect(44.2, 27.75, 3.6, 0.6, 0.2, { fill: C.yellow, stroke: INK, lw: 'fine' }); g.rect(44.0, 27.6, 0.22, 0.9, { fill: '#5a5f66', stroke: INK, lw: 'fine' });   // gas launcher
    g.rect(43.2, 24, 0.5, 0.25, C.steel); g.ellipse(43.45, 24.55, 0.3, 0.3, { fill: '#c8372b', stroke: INK, lw: 'hair' });
    if (g.px > 18) g.rect(42.5, 24.0, 0.35, 0.65, { fill: '#5a4a3a', stroke: INK, lw: 'hair' });
  });
  S.mid({ z: 20, name: 'Z26 prover sphere', minPx: 8, bbox: [40.5, 28.4, 43.4, 29.5] }, function (g, t) {
    var u = XS.pingpong(t, 30), L = [[40.6, 28.6], [43.2, 28.6], [43.2, 29.3], [40.6, 29.3]], p = XS.along(L, u * XS.pathLen(L));
    g.circle(p[0], p[1], 0.1, { fill: '#5a5f66', stroke: INK, lw: 'hair' });
  });

  /* =========================== Z27 FLARE KO DRUM (upper deck east) =========================== */
  S.back({ z: -26, name: 'Z27 flare KO drum', bbox: [37, 42, 50, 47] }, function (g) {
    R.behind(g, function () { g.rrect(39.0, 44.8, 5.0, 1.8, 0.8, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); });      // LP drum behind
    g.rect(38.6, 42, 0.4, 0.9, C.steel); g.rect(45.0, 42, 0.4, 0.9, C.steel);
    g.rrect(37.5, 42.8, 9.0, 3.0, 1.3, { fill: '#5a5f66', stroke: INK, lw: 'obj' }); g.shade(37.5, 42.8, 9.0, 1.0, 0.18); g.light(38.5, 45.0, 7.0, 0.35, 0.1);
    label(g, 'V-401 FLARE KO DRUM', 40.6, 44.9, 0.22, '#e8ecee');
    // round 4: section window at the outlet end (gas above, a little knocked-out liquid in the bottom), gauge glass, PSV, drain pump
    g.rect(42.6, 43.05, 3.4, 2.5, { fill: '#d9dcd6', stroke: INK, lw: 'fine' }); g.rect(42.6, 43.05, 3.4, 0.45, '#5a4632'); g.line(42.6, 43.5, 46.0, 43.5, { stroke: '#8a7a5a', lw: 'hair' });
    g.rect(42.45, 43.05, 0.15, 2.5, { cut: 'steel' }); g.rect(46.0, 43.05, 0.15, 2.5, { cut: 'steel' }); g.rect(43.9, 43.5, 0.12, 1.6, '#8f958f');
    if (g.px > 10) { label(g, 'gas to flare', 44.2, 45.0, 0.13); label(g, 'liquid', 43.0, 43.18, 0.11, '#e8d9a0'); }
    g.rect(37.85, 43.1, 0.14, 1.9, { fill: '#e8f2f0', stroke: INK, lw: 'hair' }); g.rect(37.87, 43.1, 0.1, 0.35, '#5a4632');
    g.rect(41.2, 45.8, 0.3, 0.35, { fill: '#c8372b', stroke: INK, lw: 'hair' }); g.rect(41.15, 46.15, 0.4, 0.22, { fill: '#c8372b', stroke: INK, lw: 'hair' }); K.pipe(g, [[41.5, 46.25], [42.6, 46.25], [42.6, 46.6]], 0.1, { color: '#2a2d33' });
    K.pipe(g, [[46.8, 42.8], [46.8, 42.45], [47.3, 42.45]], 0.12, { color: '#5a4632' }); box(g, 47.3, 42.0, 0.7, 0.6, '#2f5f9e'); g.rect(48.0, 42.1, 0.5, 0.4, { fill: '#5d6b74', stroke: INK, lw: 'hair' });
    if (g.px > 14) label(g, 'P-401', 47.35, 42.7, 0.1);
    K.pipe(g, [[35.0, 41.35], [36.8, 41.35], [36.8, 44.3], [37.5, 44.3]], 0.6, { color: '#2a2d33' });
    K.pipe(g, [[45.8, 45.8], [45.8, 46.6], [49.6, 46.6]], 0.6, { color: '#2a2d33' });
    g.rect(40.6, 42, 0.9, 0.7, { fill: '#2f5f9e', stroke: INK, lw: 'hair' }); g.rect(43.0, 42, 0.9, 0.7, { fill: '#2f5f9e', stroke: INK, lw: 'hair' });   // pump-out pumps
  });

  /* =========================== Z22 PIPE DECK =========================== */
  S.back({ z: -24, name: 'Z22 pipe racks', bbox: [13, 42, 37, 46] }, function (g) {
    var k;
    function layer(x0, x1, y, d, col, n) { g.rect(x0, y, x1 - x0, d, { fill: col, stroke: INK, lw: 'hair' }); g.light(x0, y + d * 0.6, x1 - x0, d * 0.25, 0.15);
      g.rect(x0 - 0.12, y - 0.01, 0.14, d + 0.02, C.orange); g.rect(x1 - 0.02, y - 0.01, 0.14, d + 0.02, C.orange);
      if (g.px > 18) { g.rect(x0 + 0.6, y, 0.25, d, '#f3f1ea'); if (g.px > 40 && n != null) label(g, '' + n, x0 + 2.0, y + d / 2, d * 0.5, '#f3f1ea'); } }
    // rack A: 5-in drill pipe, four layers on timber battens
    [14.5, 18.8, 23.1].forEach(function (x) { g.rect(x - 0.3, 42, 0.6, 1.4, { fill: C.steel, stroke: INK, lw: 'hair' }); });
    for (k = 0; k < 4; k++) { layer(14.0, 23.45, 43.4 + k * 0.23, 0.13, '#7f8a8f', 412 + k); g.rect(14.3, 43.53 + k * 0.23, 9.0, 0.1, { fill: '#a0784a', alpha: 0.0 }); [14.6, 18.8, 23.0].forEach(function (x) { g.rect(x - 0.2, 43.53 + k * 0.23, 0.4, 0.1, '#a0784a'); }); }
    // rack B: 9 5/8-in casing, 12.2 m joints, three layers, red float-shoe joint at the front
    [24.6, 30.3, 36.0].forEach(function (x) { g.rect(x - 0.3, 42, 0.6, 1.5, { fill: C.steel, stroke: INK, lw: 'hair' }); });
    for (k = 0; k < 3; k++) { layer(24.2, 36.4, 43.5 + k * 0.34, 0.245, k === 0 ? '#9c3b2e' : '#8a949a', 101 + k); [24.6, 30.3, 36.0].forEach(function (x) { g.rect(x - 0.2, 43.745 + k * 0.34, 0.4, 0.09, '#a0784a'); }); }
    // bow-spring centralisers stacked at the end
    if (g.px > 12) for (k = 0; k < 3; k++) g.ellipse(36.7, 42.3 + k * 0.35, 0.25, 0.15, { stroke: '#9aa3a8', lw: 'fine' });
  });
  S.back({ z: -14, name: 'Z22 catwalk + pipe ramp', bbox: [8.4, 42, 31, 52.4] }, function (g) {
    // catwalk table 1.2 m high with pipe stops; pipe ramp up at ~45 deg to the V-door sill
    g.rect(14.0, 43.0, 16.0, 0.2, { fill: '#6f7a80', stroke: INK, lw: 'fine' });
    [14.4, 18, 22, 26, 29.6].forEach(function (x) { g.rect(x - 0.12, 42, 0.24, 1.0, C.steelSh); });
    g.poly([18.5, 43.2, 19.2, 43.2, 9.3, 52.25, 8.6, 52.25], { fill: '#8a949a', stroke: INK, lw: 'fine' });
    g.line(18.85, 43.25, 8.95, 52.3, { stroke: '#5a5f66', lw: 'fine' });
    if (g.px > 14) { g.rect(22.0, 43.2, 9.45, 0.13, { fill: '#7f8a8f', stroke: INK, lw: 'hair' }); g.rect(21.88, 43.19, 0.14, 0.15, C.orange); g.rect(31.4, 43.19, 0.14, 0.15, C.orange); }   // a joint on the catwalk
    if (g.px > 40) g.text('TALLY 9.43 9.46 9.44', 26, 43.08, { size: 0.07, fill: '#f3f1ea', font: 'mono' });
    // tubular inspection corner: roller stands with a casing joint
    [31.4, 35.2].forEach(function (x) { g.rect(x - 0.15, 42, 0.3, 0.75, C.steelSh); g.circle(x, 42.85, 0.12, '#5a5f66'); });
    g.rect(30.8, 42.85, 5.0, 0.245, { fill: '#8a949a', stroke: INK, lw: 'hair' });
  });

  /* =========================== flow markers on the production pipes =========================== */
  var FLOWS = [
    [[[-8.8, 30.62], [11.9, 30.62]], C.well, 1.2], [[[12.7, 30.6], [12.7, 27.5], [18.9, 27.5]], C.well, 1.0],
    [[[19.2, 39.0], [21.0, 39.0], [21.0, 37.8]], C.well, 1.0], [[[32, 37.8], [32, 40.4], [34.8, 40.4]], C.gas, 2.0],
    [[[32.6, 34.4], [32.6, 33.6], [34.8, 33.6]], C.oil, 0.6], [[[29.8, 34.4], [29.8, 33.4], [29.0, 33.4], [29.0, 32]], C.pw, 0.6],
    [[[31.0, 26.1], [31.0, 25.0], [34.8, 25.0]], C.oil, 0.6], [[[33.5, 25.3], [33.5, 24.6], [26.0, 24.6], [26.0, 24.0]], C.pw, 0.7],
    [[[40.8, 35.5], [40.8, 39.4], [49.6, 39.4]], C.gas, 2.0], [[[39.6, 25.4], [39.6, 26.4], [40.2, 26.4], [40.2, 24.0]], C.oil, 0.8],
    [[[-20.2, 25.45], [-20.2, 26.6], [-19.0, 26.6], [-19.0, 27.4], [-16.2, 27.4]], C.inj, 1.2]
  ];
  S.mid({ z: 30, name: 'production flow markers', minPx: 5, bbox: [-21, 23.5, 50, 41] }, function (g, t) {
    if (!R.procOn(S)) return;
    for (var i = 0; i < FLOWS.length; i++) K.pipeFlow(g, FLOWS[i][0], { speed: FLOWS[i][2], color: '#ffffff', alpha: 0.55, size: 0.06, dash: 0.25, gap: 0.6 });
  });

  /* =========================== PEOPLE =========================== */
  var cs = R.cos;
  S.person({ role: 'Production technician', costume: cs('PR', 401), at: [15.85, 24], pose: 'turn', facing: -1, note: 'Easing the choke on slot 6\'s flowline, watching the gauge' });
  S.person({ role: 'Cementer', costume: cs('CN', 402), at: [14.2, 32], pose: 'crouch+inspect', facing: 1, z: 40, note: 'Greasing the cement pump plungers before tomorrow\'s casing job' });
  S.person({ role: 'Roustabout', costume: cs('DK', 403), at: [17.75, 33.7], pose: 'turn', facing: -1, z: 40, note: 'Blowing down a bulk line from the P-tanks' });
  S.person({ role: 'Cementer', costume: cs('CN', 412), at: [13.4, 32.3], pose: 'press', facing: -1, z: 41, note: 'Pressure-testing the cement line to 690 bar: the chart recorder draws the test so it can be signed off' });
  S.person({ role: 'Production technician', costume: cs('PR', 404), at: [27.0, 32.56], pose: 'inspect', facing: -1, note: 'Reading the level in V-101\'s sight glass: oil on top, water below' });
  S.person({ role: 'Production technician', costume: cs('PR', 405), at: [30.3, 32], pose: 'turn', facing: -1, note: 'Closing a hand valve on the water outlet' });
  S.person({ role: 'Lab chemist', costume: cs('OF', 406, { top: '#ffffff', bottom: '#2c5fa8', garment: 'longcoat', garmentColor: '#ffffff', hat: 'hardhat', hatColor: '#f3f1ea' }), at: [34.6, 32], facing: -1, note: 'Drawing an oil sample to test for water content',
    pose: function (t) { var k = t % 70; return k < 25 ? { pose: 'inspect', prop: 'bottle', facing: -1, at: [34.6, 32], note: 'Drawing an oil sample to test for water content' } : k < 32 ? { pose: 'walk', u: t, prop: 'bottle', facing: -1, at: [34.6 - (k - 25) * 0.1, 32], note: 'Carrying the sample bottle to the bench' } : k < 55 ? { pose: 'write', prop: undefined, facing: -1, at: [33.9, 32], note: 'Labelling the sample: well, time, separator pressure' } : k < 62 ? { pose: 'walk', u: t, prop: undefined, facing: 1, at: [33.9 + (k - 55) * 0.1, 32], note: 'Back to the sample point' } : { pose: 'lookout', prop: undefined, facing: -1, at: [34.6, 32], note: 'Waiting for the sample line to flush through' }; } });
  S.person({ role: 'Mechanic', costume: cs('MT', 407), at: [38.0, 32], pose: 'crouch+inspect', facing: 1, z: 30, note: 'Alignment check on the standby compressor coupling with a dial gauge' });
  S.person({ role: 'Mechanic', costume: cs('MT', 408), at: [39.4, 32], pose: 'write', facing: -1, z: 30, note: 'Writing down dial-gauge readings: a few hundredths of a millimetre matter at 10,000 rpm' });
  S.person({ role: 'Production technician', costume: cs('PR', 409), at: [43.6, 32], pose: 'write', facing: -1, z: 52, note: 'Logging bearing temperatures at the compressor local panel' });
  S.person({ role: 'Insulator', costume: cs('CN', 410), at: [35.45, 32], pose: 'reach', facing: 1, note: 'Refitting a lagging jacket to a suction flange' });
  S.person({ role: 'Metering technician', costume: cs('MT', 411), at: [42.2, 24], pose: 'inspect', facing: -1, note: 'Proving a meter run: the sphere sweeps a known volume, so the meter can be checked' });
  S.person({ role: 'Production technician', costume: cs('PR', 413), at: [43.3, 24], pose: 'crouch+inspect', facing: 1, z: 49, note: 'Checking the oil pig launcher door seal before tomorrow\'s pig run' });
  // pipe deck
  S.person({ name: 'Jim McAllister', role: 'Deck foreman', costume: cs('DK', 421, { hatColor: '#f3f1ea' }), at: [25.0, 42], pose: 'write', facing: 1, z: 30, note: 'Entering casing joint lengths in the tally book' });
  S.person({ role: 'Roustabout', costume: cs('DK', 422), at: [21.4, 43.2], pose: 'push', facing: 1, prop: 'rod', note: 'Rolling a joint along the catwalk with a pipe hook' });
  S.person({ role: 'Roustabout', costume: cs('DK', 423), at: [27.8, 43.2], pose: 'haul', facing: -1, prop: 'rod', note: 'Rolling a joint along the catwalk with a pipe hook' });
  // POIs for wanderers on the east decks
  S.poi('cellarE', 22.5, { pose: 'inspect', dur: [4, 9], facing: 1, note: 'Looking in V-102\'s sight glass' });
  S.poi('modE', 28.0, { pose: 'write', dur: [5, 10], facing: 1, note: 'Logging V-101 pressure: about 18 bar' });
  S.poi('modE', 45.5, { pose: 'inspect', dur: [3, 6], facing: 1, note: 'Listening to the compressor through ear defenders' });
  S.poi('upperE', 37.2, { pose: 'inspect', dur: [4, 8], facing: 1, note: 'Checking the flare KO drum level in the gauge glass' });
});
