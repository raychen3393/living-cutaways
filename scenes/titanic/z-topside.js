/* TITANIC part — boat-deck level (Z19, Z20, Z22, Z34): navigating bridge, wheelhouse, chart room, captain's and
   officers' quarters, Marconi room and silent room, gymnasium, lifeboats and Welin davits (starboard, beyond the cut),
   compass platform, engine-room skylight, ventilators, deck strollers. */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, Cs = XS.costume, P = T.P, W = T.W, CO = T.CO, sin = Math.sin, cos = Math.cos, st = S.state;
  var BO = DK.boat, RF = 20.4 - 0.2, TAU = XS.TAU;

  /* ================= lifeboats and davits beyond the cut (starboard side, 12 m away) ================= */
  T.BOATS = [[61.0, 68.7, 'cutter', 1], [70.5, 79.6, 'std', 3], [80.4, 89.5, 'std', 5], [90.3, 99.4, 'std', 7], [168.0, 177.1, 'std', 9], [177.9, 187.0, 'std', 11], [187.8, 196.9, 'std', 13], [197.7, 206.8, 'std', 15]];
  function lifeboat(g, x0, x1, y, o) {
    var L = x1 - x0, h = o && o.coll ? 0.75 : 1.1;
    g.path(function (c) { c.moveTo(x0, y + h); c.lineTo(x1, y + h); c.quadraticCurveTo(x1 - 0.2, y + 0.2, x1 - L * 0.12, y); c.lineTo(x0 + L * 0.12, y); c.quadraticCurveTo(x0 + 0.2, y + 0.2, x0, y + h); c.closePath(); }, { fill: '#f4f2ea', stroke: INK, lw: 'obj' });
    if (g.px > 7) { var c = g.ctx, k; c.beginPath(); for (k = 1; k < 4; k++) { c.moveTo(x0 + 0.25 + k * 0.05, y + h * k / 4); c.lineTo(x1 - 0.25 - k * 0.05, y + h * k / 4); } g.paint({ stroke: '#b9b6ac', lw: 'hair' }); }
    if (!(o && o.coll)) { g.rect(x0 + 0.1, y + h, L - 0.2, 0.22, { fill: '#9a9e9a', stroke: INK, lw: 'fine' }); if (g.px > 10) for (var x = x0 + 0.4; x < x1 - 0.3; x += 0.6) g.arc(x + 0.3, y + h - 0.05, 0.3, Math.PI, TAU, { stroke: INK, lw: 'hair' }); }
    else g.rect(x0 + 0.2, y + h, L - 0.4, 0.08, { fill: '#b9a27a', stroke: INK, lw: 'hair' });
    if (g.px > 9 && o && o.num) g.text(String(o.num), x0 + L * 0.2, y + h * 0.55, { size: 0.28, fill: INK, align: 'center', weight: 700 });
  }
  function davit(g, x, y, dir, out) {        // Welin quadrant davit, arm leaning out (dir = +1 aft end, -1 fore end)
    g.rect(x - 0.35, y, 0.7, 0.35, { fill: '#e9e6dc', stroke: INK, lw: 'fine' });
    if (g.px > 8) { g.arc(x, y + 0.35, 0.45, 0, Math.PI, { stroke: INK, lw: 'fine' }); g.circle(x + 0.5 * dir, y + 0.25, 0.12, { fill: '#55607a', stroke: INK, lw: 'hair' }); }
    var tx = x + dir * 0.2 * (out ? -1 : 1), ty = y + 4.1; K.bar(g, [[x, y + 0.35], [x + dir * 0.1, y + 2.6], [tx, ty]], 0.18, '#e9e6dc');
    g.line(tx, ty, tx, y + 1.6, { stroke: '#8a7a52', lw: 'fine' }); if (g.px > 8) { g.rect(tx - 0.08, y + 1.45, 0.16, 0.25, { fill: '#7a6a4a', stroke: INK, lw: 'hair' }); }
  }
  /* Oblique depth cue: the starboard boat deck, 12 m beyond the cut, is drawn as if seen from slightly above, so its far
     edge (and the boats on it) rise OB metres above the cut deck line and show over the centreline deckhouse roofs. */
  var OB = 2.75; T.OB = OB;
  S.back({ z: -82, name: 'far boat deck', bbox: [57, 17, 210, 23.5] }, function (g) {
    var c = g.ctx, x0 = Math.max(58, g.visX0(58)), x1 = Math.min(208, g.visX1(208)), x, k;
    g.poly(T.bandPts(58, 208, 'boat', 'boat', 0, OB), { fill: '#e6d7b4' });
    if (g.px > 6) { c.beginPath(); for (k = 1; k < 9; k++) { var f = 1 - Math.pow(1 - k / 9, 1.4); for (x = x0; x < x1; x += 6) { c.moveTo(x, Y('boat', x) + f * OB); c.lineTo(Math.min(x + 6, x1), Y('boat', Math.min(x + 6, x1)) + f * OB); } } g.paint({ stroke: '#cdb98e', lw: 'hair' }); }
    if (g.px > 14) { c.beginPath(); for (x = Math.ceil(x0 / 7.3) * 7.3; x < x1; x += 7.3) { c.moveTo(x, Y('boat', x)); c.lineTo(x + 0.25, Y('boat', x) + OB); } g.paint({ stroke: '#d4c199', lw: 'hair' }); }
    // far-side rail along the deck edge
    var top = T.bandPts(58, 208, 'boat', 'boat', OB, OB + 1.0);
    g.poly(T.bandPts(58, 208, 'boat', 'boat', OB - 0.08, OB + 0.02), { fill: '#b9a274' });
    if (g.px > 4) { c.beginPath(); for (x = x0; x < x1; x += 6) { var y0 = Y('boat', x), xe = Math.min(x + 6, x1), y1 = Y('boat', xe); c.moveTo(x, y0 + OB + 1.0); c.lineTo(xe, y1 + OB + 1.0); c.moveTo(x, y0 + OB + 0.5); c.lineTo(xe, y1 + OB + 0.5); }
      if (g.px > 9) for (x = Math.ceil(x0 / 1.5) * 1.5; x < x1; x += 1.5) { c.moveTo(x, Y('boat', x) + OB); c.lineTo(x, Y('boat', x) + OB + 1.0); } g.paint({ stroke: '#c9c4b4', lw: 'fine' }); }
  });
  S.back({ z: -78, name: 'lifeboats beyond', bbox: [58, 17, 210, 27] }, function (g) {
    T.BOATS.forEach(function (b) { var xm = (b[0] + b[1]) / 2, y = Y('boat', xm) + OB, ky = b[3] === 1 ? y + 2.2 : y + 0.6;
      if (b[3] !== 1) { g.rect(b[0] + 1.2, y, 0.35, 0.6, { fill: '#8a7a5a', stroke: INK, lw: 'hair' }); g.rect(b[1] - 1.55, y, 0.35, 0.6, { fill: '#8a7a5a', stroke: INK, lw: 'hair' }); }
      lifeboat(g, b[0], b[1], ky, { num: b[3] }); davit(g, b[0] - 0.3, y, -1, b[3] === 1); davit(g, b[1] + 0.3, y, 1, b[3] === 1);
      if (g.px > 6) { g.line(b[0] - 0.3, y + 4.1, b[1] + 0.3, y + 4.1, { stroke: '#8a7a52', lw: 'hair' }); } });   // span (life-) line between the davit heads
    lifeboat(g, 61.5, 69.9, Y('boat', 65) + OB + 0.05, { coll: 1 }); lifeboat(g, 70.0, 78.4, 20.4 + T.s(74), { coll: 1 });
  });
  /* ventilator cowls and fan housings on the deck beyond */
  S.back({ z: -74, name: 'ventilators', bbox: [58, 17, 210, 23.5] }, function (g) {
    [[71.2, 0.7], [80.2, 0.9], [99.0, 0.8], [109.5, 1.0], [113.0, 0.7], [136.0, 0.9], [141.5, 0.7], [147.3, 0.9], [158.0, 0.8], [172.8, 0.9], [189.0, 0.8], [199.0, 0.7], [207.0, 0.6]].forEach(function (v, i) {
      var x = v[0], d = v[1], y = Y('boat', x); g.rect(x - d * 0.3, y, d * 0.6, 1.2 + d * 0.4, { fill: '#f1eee4', stroke: INK, lw: 'fine' });
      var cy = y + 1.2 + d * 0.4 + d * 0.4, f = i % 2 ? 1 : -1; g.ellipse(x, cy, d * 0.55, d * 0.5, { fill: '#f1eee4', stroke: INK, lw: 'fine' }); g.ellipse(x + f * d * 0.18, cy, d * 0.32, d * 0.36, { fill: '#c2332b', stroke: INK, lw: 'hair' }); });
    [[145.5, 2.2], [176.0, 2.0]].forEach(function (fh) { g.rect(fh[0], Y('boat', fh[0]), fh[1], 1.6, { fill: '#e9e6dc', stroke: INK, lw: 'fine' }); });
  });

  /* ================= Z19 bridge, wheelhouse, chart room, captain, officers ================= */
  T.item(S, { x0: 58, x1: 73, y0: BO, y1: 21.4, name: 'bridge + officers' }, function (g) {
    // navigating bridge: open-backed shelter with teak-framed windows forward
    g.rect(58.07, BO, 2.43, RF - BO + 0.2, { fill: '#e6e0cc' }); g.shade(58.07, RF - 0.2, 2.43, 0.4, 0.12);
    g.rect(58.07, BO, 2.43, 0.06, { fill: C.teak }); if (g.px > 10) { var c = g.ctx, x; c.beginPath(); for (x = 58.2; x < 60.5; x += 0.13) { c.moveTo(x, BO + 0.06); c.lineTo(x, BO + 0.02); } g.paint({ stroke: INK, lw: 'hair' }); }
    g.rect(58.0, BO + 1.0, 0.12, 1.3, { fill: '#cfe3ea', stroke: C.teak, lw: 'fine' });
    // wheelhouse (enclosed), chart room, navigating room, captain's quarters, officers' cabin
    T.rm(g, 60.5, 63.5, BO, RF, '#f1eee4', C.teak, { panel: 0.6 }); T.rm(g, 63.5, 66.5, BO, RF, '#f1eee4', '#8a6a52', { panel: 0.6 }); T.rm(g, 66.5, 69.5, BO, RF, '#f1eee4', '#2F4C7A', { panel: 0.6, dado: C.mahog, dadoH: 0.8 }); T.rm(g, 69.5, 73, BO, RF, '#f1eee4', '#2F4C7A', { panel: 0.6 });
    [60.5, 63.5, 66.5, 69.5].forEach(function (x) { g.rect(x - 0.05, BO, 0.1, RF - BO, { fill: '#d8d2c2', stroke: INK, lw: 'hair' }); });
    g.rect(60.55, BO + 1.1, 0.5, 0.9, { fill: '#cfe3ea', stroke: C.teak, lw: 'fine' });
    // course board and clock in the wheelhouse; telemotor pedestal
    if (g.px > 8) { g.rect(62.2, BO + 1.4, 0.8, 0.5, { fill: '#2a2a2a', stroke: C.teak, lw: 'fine' }); g.text('S 86 W', 62.6, BO + 1.65, { size: 0.12, fill: '#fff', align: 'center', minPx: 6 }); K.clock(g, 63.1, BO + 2.3, 0.15); }
    g.rect(61.55, BO, 0.35, 1.0, { fill: C.brass, stroke: INK, lw: 'fine' }); g.rect(61.2, BO, 1.0, 0.05, { fill: C.teak });
    // chart room: chart table, chronometers, barometer, message board
    g.rect(63.8, BO, 2.2, 0.95, { fill: C.teak, stroke: INK, lw: 'fine' }); g.rect(63.75, BO + 0.95, 2.3, 0.06, { fill: '#e9e2c6', stroke: INK, lw: 'hair' });
    if (g.px > 9) { g.rect(64.0, BO + 1.01, 1.6, 0.02, { fill: '#cfe0e6' }); [64.2, 64.6].forEach(function (x) { g.rect(x, BO + 1.01, 0.3, 0.2, { fill: C.mahog, stroke: INK, lw: 'hair' }); }); g.rect(65.6, BO + 1.4, 0.7, 0.8, { fill: '#cbb990', stroke: INK, lw: 'hair' }); for (var m = 0; m < 4; m++) g.rect(65.65 + (m % 2) * 0.33, BO + 1.45 + Math.floor(m / 2) * 0.37, 0.28, 0.3, { fill: '#f4f1e4' }); K.gauge(g, 63.9, BO + 1.8, 0.16, 0.62, {}); }
    // captain's sitting room and bedroom
    K.table(g, 67.0, BO, 1.0, { color: 'mahogany', items: 'papers', h: 0.74 }); g.rect(68.3, BO, 1.0, 0.45, { fill: '#3f5a7a', stroke: INK, lw: 'fine' }); K.bed(g, 69.7, BO, 2.0, { blanket: '#c9d6e2', head: true, color: 'mahogany' }); K.locker(g, 71.9, BO, 0.9, 1.9, { color: 'mahogany' });
    if (g.px > 9) { K.window(g, 67.5, BO + 1.4, 0.45, 0.45, { type: 'porthole', frame: 'brass' }); g.rect(70.4, BO + 1.3, 0.6, 0.7, { fill: '#c8a24a', stroke: INK, lw: 'hair' }); g.rect(70.47, BO + 1.37, 0.46, 0.56, { fill: '#8aa0b0' }); }
    T.lampRow(g, 60.5, 73, RF - 0.08, 1.6);
    if (g.px > 6) g.text('BRIDGE', 59.3, RF - 0.35, { size: 0.16, fill: '#8a6a3a', align: 'center', minPx: 7, spacing: 0.1 });
  });
  T.item(S, { x0: 79, x1: 85.6, y0: BO, y1: 21.4, name: 'officers + marconi' }, function (g) {
    T.rm(g, 79.05, 81.0, BO, RF, '#f1eee4', '#8a6a52'); K.bunk(g, 79.2, BO, 1.6, { tiers: 1, color: 'mahogany' }); if (g.px > 8) g.rect(80.5, BO, 0.45, 0.9, { fill: C.mahog, stroke: INK, lw: 'fine' });
    // Marconi operating room: bench, induction-coil transmitter, key, magnetic detector, tuner, clocks, tube
    T.rm(g, 81.0, 83.6, BO, RF, '#f1eee4', '#6f5a48'); g.rect(80.97, BO, 0.06, RF - BO, { fill: '#d8d2c2' });
    g.rect(81.1, BO + 0.75, 2.4, 0.07, { fill: C.teak, stroke: INK, lw: 'fine' }); g.rect(81.15, BO, 0.07, 0.75, { fill: C.teak }); g.rect(83.4, BO, 0.07, 0.75, { fill: C.teak });
    g.rect(81.2, BO + 0.82, 0.5, 0.45, { fill: '#3a3a40', stroke: INK, lw: 'hair' }); g.rect(82.3, BO + 0.82, 0.5, 0.28, { fill: C.mahog, stroke: INK, lw: 'hair' }); g.rect(82.9, BO + 0.82, 0.45, 0.35, { fill: '#6a5a3a', stroke: C.brass, lw: 'hair' });
    if (g.px > 10) { K.clock(g, 81.9, BO + 2.15, 0.14); K.clock(g, 82.5, BO + 2.15, 0.14); g.text('NY', 82.5, BO + 1.92, { size: 0.08, fill: INK, align: 'center', minPx: 5 }); g.rect(83.2, BO + 1.0, 0.12, RF - BO - 1.0, { fill: C.brass, stroke: INK, lw: 'hair' }); g.rect(81.3, BO + 1.5, 0.35, 0.5, { fill: '#f4f1e4', stroke: INK, lw: 'hair' }); }
    // silent room: motor-generator, transformer, condenser tanks, inductance helix
    T.rm(g, 83.6, 85.6, BO, RF, '#c9b48a', '#6f5a48'); if (g.px > 9) { var c = g.ctx, k; c.beginPath(); for (k = 83.7; k < 85.6; k += 0.25) { c.moveTo(k, BO); c.lineTo(k, RF); } g.paint({ stroke: '#a8946a', lw: 'hair' }); }
    g.rect(83.7, BO, 1.1, 0.25, { fill: '#55685c', stroke: INK, lw: 'fine' }); K.motor(g, 83.75, BO + 0.25, 0.75, 0.55, {});
    g.rect(84.9, BO, 0.6, 0.7, { fill: '#5a5a60', stroke: INK, lw: 'fine' }); [0, 1, 2].forEach(function (k) { g.rect(83.75 + k * 0.6, BO + 1.4, 0.5, 0.45, { fill: '#7a6a52', stroke: INK, lw: 'hair' }); });
    if (g.px > 10) { var c2 = g.ctx, j; c2.beginPath(); for (j = 0; j < 7; j++) { c2.moveTo(84.8, BO + 2.0 + j * 0.06); c2.lineTo(85.3, BO + 2.03 + j * 0.06); } g.paint({ stroke: C.copper, lw: 'fine' }); }
    g.rect(83.85, RF, 0.3, 0.2, { fill: '#e8e2d0', stroke: INK, lw: 'hair' });
    if (g.px > 14) {      /* on the bench: the Maggie (magnetic detector: two pulleys and an iron band past horseshoe magnets), the tuner with its dials, the key, the spike of forms */
      var my = BO + 0.82; g.rect(81.18, my, 0.6, 0.06, { fill: C.mahog }); g.circle(81.3, my + 0.2, 0.09, { fill: '#e8e2d0', stroke: INK, lw: 'hair' }); g.circle(81.66, my + 0.2, 0.09, { fill: '#e8e2d0', stroke: INK, lw: 'hair' });
      g.line(81.3, my + 0.29, 81.66, my + 0.29, { stroke: '#4a4d5e', lw: 'fine' }); g.line(81.3, my + 0.11, 81.66, my + 0.11, { stroke: '#4a4d5e', lw: 'fine' }); g.path(function (c) { c.moveTo(81.42, my + 0.32); c.lineTo(81.42, my + 0.45); c.lineTo(81.54, my + 0.45); c.lineTo(81.54, my + 0.32); }, { stroke: '#b03a2e', lw: 'fine' });
      g.rect(82.3, my, 0.5, 0.42, { fill: C.mahog, stroke: INK, lw: 'hair' }); [82.43, 82.67].forEach(function (dx) { g.circle(dx, my + 0.24, 0.08, { fill: '#2a2420', stroke: C.brass, lw: 'hair' }); g.line(dx, my + 0.24, dx + 0.05, my + 0.3, { stroke: '#f4f1ea', lw: 'hair' }); });
      g.rect(81.9, my, 0.3, 0.04, { fill: '#2a2420' }); g.line(81.92, my + 0.07, 82.15, my + 0.06, { stroke: C.brass, lw: 'fine' }); g.circle(82.15, my + 0.08, 0.025, { fill: '#2a2420' });
      g.line(83.05, my + 0.36, 83.05, my + 0.62, { stroke: INK, lw: 'hair' }); for (var f = 0; f < 4; f++) g.rect(82.94, my + 0.36 + f * 0.04, 0.22, 0.03, { fill: '#f4f1ea', stroke: INK, lw: 'hair' }); }
  });
  /* bridge instruments: telegraphs (follow the engine order), wheel (follows S.state.wheel), bell */
  S.mid({ z: 20, name: 'bridge telegraphs', minPx: 5, bbox: [58.2, 17.5, 62.5, 20] }, function (g, t) {
    var s = T.s(59.5), y = BO + s, a = T.aT('slow'), ord = T.order();
    [58.6, 59.0, 59.4].forEach(function (x, i) { g.rect(x - 0.07, y, 0.14, 1.0, { fill: C.brass, stroke: INK, lw: 'fine' }); g.circle(x, y + 1.15, 0.2, { fill: '#f4efe0', stroke: C.brass, lw: 'obj' });
      var an = i === 2 ? 1.571 + 0.95 : 1.571 + (i === 0 ? T.teleAngle(ord) : T.teleAngle(ord)) * (a >= 0 && a < 1 ? a : 1) + (a >= 0 && a < 1 ? -0.95 * (1 - a) : 0);
      g.line(x, y + 1.15, x + 0.32 * cos(an), y + 1.15 + 0.32 * sin(an), { stroke: '#2a2a2a', lw: 'obj' }); g.circle(x + 0.32 * cos(an), y + 1.15 + 0.32 * sin(an), 0.04, { fill: '#2a2a2a' }); });
    g.rect(59.55, y, 0.12, 1.15, { fill: C.brass, stroke: INK, lw: 'fine' }); g.ellipse(59.61, y + 1.2, 0.17, 0.08, { fill: C.brass, stroke: INK, lw: 'fine' });
    K.steeringWheel(g, 61.72, y + 1.15, 0.6, S.state.wheel * 2.2, {});
    var ring = (a >= 0 && (a < 2.5 || (a >= 30 && a < 32))) ? sin(t * 40) : 0; if (g.px > 12 && ring) g.arc(60.3, y + 1.9, 0.18, -0.6, 0.6, { stroke: INK, lw: 'hair' });
  });
  S.fx({ z: 3, name: 'bridge bell', minPx: 8, bbox: [59.5, 19.2, 60.2, 20.1] }, function (g) { var s = T.s(59.8), w = T.aT('watch'), sw = 0; if (w >= 0 && w < 5) { var u = w % 1.4; sw = u < 0.5 ? 0.6 * sin(u * 25) : 0; } K.bell(g, 59.85, 19.75 + s, 0.13, { color: 'brass', swing: sw }); });
  /* Marconi: rotary spark disc, sparks, aerial flashes and expanding rings (A5) */
  T.MORSE = '-.-. --.-|-.. .|-- --. -.--';
  T.keyDown = function (a) {           // is the key down at action time a? (12 wpm-ish, 0.14 s dot)
    if (a < 4 || a > 36 || (a > 12 && a < 16)) return false; var u = (a - 4) / 0.14, i, p = 0, seq = T.MORSE + '|' + T.MORSE + '|' + T.MORSE;
    for (i = 0; i < seq.length; i++) { var ch = seq.charAt(i), d = ch === '.' ? 1 : ch === '-' ? 3 : ch === ' ' ? 2 : 6; if (u < p + d) return ch === '.' || ch === '-'; p += d + (ch === '.' || ch === '-' ? 1 : 0); }
    return XS.hash(Math.floor(u / 2), 3) > 0.45;
  };
  S.mid({ z: 22, name: 'spark gap', minPx: 6, bbox: [83.6, 16.9, 85.7, 19.2] }, function (g, t) {
    var s = T.s(84.5), y = BO + s, a = T.aT('marconi'), run = a >= 2 && a < 38, spin = run ? Math.min(1, (a - 2) / 2) : a >= 38 && a < 41 ? (41 - a) / 3 : 0;
    var cx = 84.62, cy = y + 0.53; g.line(84.4, cy, cx, cy, { stroke: '#4a4d5e', lw: 'obj' }); g.circle(cx, cy, 0.23, { fill: '#cfd3cc', stroke: INK, lw: 'fine' });     /* the disc rides on the motor-generator shaft */
    for (var k = 0; k < 8; k++) { var an = k / 8 * TAU + t * 30 * spin * 0.37; g.circle(cx + 0.19 * cos(an), cy + 0.19 * sin(an), 0.03, { fill: C.copper }); }
    g.rect(cx - 0.32, cy - 0.04, 0.08, 0.08, { fill: C.brass }); g.rect(cx + 0.24, cy - 0.04, 0.08, 0.08, { fill: C.brass });
    if (run && T.keyDown(a)) { g.line(cx + 0.24, cy, cx + 0.15, cy + 0.02, { stroke: '#e9d8ff', lw: 3 }); g.circle(cx + 0.2, cy, 0.12, { fill: '#c9b0ff', alpha: 0.6 }); }
  });
  S.fx({ z: 6, name: 'marconi rings', bbox: false }, function (g, t) {
    var a = T.aT('marconi'); if (a < 4 || a > 41) return; var cx = 135, cy = 60.5, i, r;
    var cat = T.aerialPts || (T.aerialPts = K.catenary([45.5, 60.5], [223, 60.5], 1.5, 30));
    if (T.keyDown(a)) { // the aerial itself flashes: a wide violet glow under a bright core, thick enough to see at the whole-ship view
      var pul = 0.6 + 0.4 * Math.sin(t * 40); g.polyline(cat, { stroke: '#8a5aff', lwWorld: Math.max(0.5, 5 / g.px), alpha: 0.45 * pul }); g.polyline(cat, { stroke: '#ffffff', lwWorld: Math.max(0.18, 2.2 / g.px) });
      g.line(96, 59.35, 84.0, Y(20.5, 84), { stroke: '#8a5aff', lwWorld: Math.max(0.4, 4 / g.px), alpha: 0.45 * pul }); g.line(96, 59.35, 84.0, Y(20.5, 84), { stroke: '#ffffff', lwWorld: Math.max(0.14, 1.8 / g.px) });
      if (g.px < 12) { g.circle(45.5, 60.5, 8 / g.px, { fill: '#fff7c0' }); g.circle(223, 60.5, 8 / g.px, { fill: '#fff7c0' }); } }
    else { var rx = a > 12 && a < 16; g.polyline(cat, { stroke: rx ? '#9fe0ff' : '#d8ccff', lwWorld: Math.max(0.1, (rx ? 3 * (0.6 + 0.4 * Math.sin(t * 9)) : 2) / g.px), alpha: 0.9 }); }   // receiving (12-16 s): the reply pulses cyan
    for (i = 0; i < 6; i++) { var t0 = a - i * 1.1; if (t0 < 0) continue; r = (t0 % 6.6) * 60; if (r > 300 || r < 2) continue; var on = T.keyDown(a - r / 60);
      g.circle(cx, cy, r, { stroke: on ? '#efe6ff' : '#b0a6d0', lw: on ? 1.6 : 0.6, fill: false, alpha: 0.6 * (1 - r / 300) }); }
    if (a > 12 && a < 16) { for (i = 0; i < 3; i++) { r = 200 - ((a - 12) * 60 + i * 30) % 200; g.arc(-30 + 0, cy, r + 165, -0.25, 0.25, { stroke: '#9fc0e0', lw: 0.8, alpha: 0.5 }); } }
    if (a > 4 && a < 36 && g.px > 3) { var s = T.s(82); g.text(a > 16 ? 'ARRIVING WEDNESDAY ALL WELL FINE PASSAGE LOVE' : 'CQ DE MGY MGY', 82.3, 22.2 + s, { size: 0.32, px: undefined, fill: '#3a2a6a', align: 'center', halo: '#f4f1ea', font: 'mono', minPx: 3 }); }
  });
  S.mid({ z: 52, name: 'Phillips headphones', minPx: 18, bbox: [81.7, 17.5, 82.6, 20.4] }, function (g) {
    var s = T.s(82.15), hx = 82.2, hy = BO + s + 1.27; g.arc(hx, hy, 0.13, 0.2, 2.9, { stroke: '#2a2420', lw: 'fine' }); g.rrect(hx - 0.04, hy - 0.08, 0.08, 0.12, 0.03, { fill: '#2a2420' }); g.line(hx, hy - 0.08, 81.75, BO + s + 0.88, { stroke: '#2a2420', lw: 'hair' });
  });
  S.mid({ z: 24, name: 'pneumatic carrier', minPx: 8, bbox: [82.8, 17.5, 83.5, 20.4] }, function (g) { var a = T.aT('marconi'), s = T.s(83); if (a < 0 || a > 2) return; var y = 20.1 - Math.min(1, a) * 1.3 + s; g.rrect(83.12, y, 0.16, 0.32, 0.06, { fill: C.brass, stroke: INK, lw: 'hair' }); });
  P('boat', 82.15, CO.clerk(1200, { top: '#f4f1ea', hat: 'none', moustache: false, hair: '#3a2a20' }), function (t) { var a = T.aT('marconi'); return a >= 4 && a < 36 && !(a > 12 && a < 16) ? 'sit+type' : a > 12 && a < 16 ? 'sit+write' : 'sit+type'; },
    { name: 'Jack Phillips', role: 'Senior Marconi operator', note: function () { var a = T.aT('marconi'); return a < 0 ? 'Clearing a backlog of passengers\' messages to Cape Race. The set broke down last night and he and Bride mended it.' : a < 12 ? 'Calling: CQ DE MGY.' : a < 16 ? 'Listening: the reply ticks in his headphones.' : a < 36 ? 'Sending a passenger\'s greeting at about 12 words a minute.' : 'Message acknowledged. Next form on the spike.'; }, facing: 1 });
  /* Harold Bride is a story actor (stories.js, S5) */
  // bridge people
  P('boat', 63.15, CO.officer(1210, { hair: '#f0f0f0', beard: true, cuffs: '#d8a93b' }), 'read', { hidden: function () { return !!(T.captainAway && T.captainAway()); }, name: 'Captain Edward J. Smith', role: 'Master', note: 'Reading an ice report in the chart room. He is 62; this was to be one of his last voyages.', facing: -1 });
  W('boat', [58.3, 59.5], CO.officer(1211, { garment: 'longcoat', garmentColor: '#1f2a44' }), { speed: 0.5, name: 'Henry Wilde', role: 'Chief Officer (officer of the watch)', note: 'Pacing the bridge front. A lookout\'s report or an order from the captain would reach him first.', stops: [{ i: 0, dur: 6, pose: 'lookout', prop: 'binoculars' }] });
  P('boat', 64.6, CO.officer(1212), 'sit+write', { name: 'Joseph Boxhall', role: 'Fourth Officer', note: 'Working up the ship\'s position for the noon-to-dusk log.', facing: -1 });
  P('boat', 61.3, CO.seaman(1213, { hat: 'cap' }), function () { var w = T.aT('watch'); return w > 66 && w < 70 ? 'talk' : 'steer'; }, { name: 'Robert Hichens', role: 'Quartermaster', note: 'At the wheel, steering by the compass. The telemotor sends each turn to the steering engine 200 m aft.', facing: -1 });
  P('boat', 60.2, CO.seaman(1214, { hat: 'cap' }), function () { var w = T.aT('watch'), d = T.aT('doors'); return w >= 0 && w < 5 ? 'reach' : d >= 0 && d < 11 ? 'reach' : 'stand'; }, { role: 'Stand-by quartermaster', note: 'Strikes the bell every half hour and runs messages.', facing: 1 });
  P('boat', 70.6, CO.officer(1215, { hat: 'none' }), 'sleep', { dy: 0.5, role: 'Off-watch officer', note: 'Asleep: officers stand four hours on, eight off.', facing: -1 });
  W('boat', [72.6, 66.8], CO.stew(1216), { speed: 0.6, carry: 'tray', role: 'Officers\' steward', note: 'Bringing a pot of tea to the chart room.' });
  P('boat', 72.0, CO.officer(1217, { garment: 'longcoat', garmentColor: '#1f2a44' }), 'strap', { name: 'Charles Lightoller', role: 'Second Officer', note: 'Buttoning his greatcoat: he takes the watch at six. The air is falling towards freezing.', facing: -1 });
  P('boat', 79.9, CO.bellboy(1218), 'stand', { role: 'Bridge messenger', note: 'Waiting to run a message from the Marconi room to the bridge.', facing: -1 });

  /* ================= Z22 gymnasium ================= */
  T.item(S, { x0: 96.5, x1: 108, y0: BO, y1: 20.4, name: 'gymnasium' }, function (g) {
    T.rm(g, 96.6, 108, BO, RF, '#f4f2ea', '#8a8f78', { panel: 0.7, dado: C.oak, dadoH: 0.9 });
    [99.2, 102.0, 104.8].forEach(function (x) { K.window(g, x, BO + 1.0, 1.0, 1.55, { type: 'arch', glass: '#f3d9a0' }); });
    if (g.px > 8) { g.rect(106.0, BO + 1.3, 1.6, 0.9, { fill: '#2f4c7a', stroke: C.gold, lw: 'fine' }); g.ellipse(106.5, BO + 1.75, 0.25, 0.3, { fill: '#7fa060' }); g.ellipse(107.2, BO + 1.7, 0.2, 0.32, { fill: '#7fa060' });
      g.rect(97.0, BO + 1.6, 1.6, 0.45, { fill: '#f4f1e4', stroke: INK, lw: 'hair' }); g.rect(97.1, BO + 1.75, 1.4, 0.12, { fill: C.hull }); for (var k = 0; k < 4; k++) g.rect(97.5 + k * 0.25, BO + 1.87, 0.1, 0.12, { fill: C.buff }); }
    // cycle-racing dial, rowing-machine rail, weight-pulley, club rack
    g.circle(105.3, BO + 2.4, 0.3, { fill: '#f4efe0', stroke: INK, lw: 'fine' });
    g.rect(107.0, BO, 1.0, 0.12, { fill: '#6b4a2a', stroke: INK, lw: 'hair' }); g.rect(107.5, BO, 0.06, 2.2, { fill: '#55607a' });
    if (g.px > 9) { K.pulley(g, 107.53, BO + 2.2, 0.1, 0, {}); for (var c = 0; c < 4; c++) g.ellipse(96.9 + c * 0.12, BO + 0.45, 0.04, 0.2, { fill: '#c8a24a', stroke: INK, lw: 'hair' }); }
    if (g.px > 6) g.text('GYMNASIUM', 102.2, RF - 0.18, { size: 0.13, halo: '#f4efe2', fill: '#8a6a3a', align: 'center', minPx: 7, spacing: 0.12 });
  });
  S.mid({ z: 22, name: 'gym machines', minPx: 5, bbox: [97, 17.4, 108.2, 20.3] }, function (g, t) {
    var s = T.s(103), y = BO + s, k;
    // punch bag on a swivel
    var pb = 0.25 * sin(t * 5.3) * (XS.loop(t, 9) < 0.5 ? 1 : 0.2); g.line(98.6, y + 2.6, 98.6 + pb * 0.4, y + 1.85, { stroke: INK, lw: 'fine' }); g.ellipse(98.6 + pb * 0.5, y + 1.6, 0.16, 0.3, { fill: '#8a5a32', stroke: INK, lw: 'fine' }, pb * 0.3);
    // electric horses and camel: saddle bobbing on a pedestal (driven by a motor under the floor)
    [[100.2, 0.75, 2.1], [101.6, 0.75, 2.4], [103.2, 1.05, 1.5]].forEach(function (m, i) { var b = 0.06 * sin(t * m[2] * TAU / 2 + i), r = 0.12 * sin(t * m[2] * TAU / 2 + i + 1);
      g.rect(m[0] - 0.12, y, 0.24, m[1], { fill: '#55607a', stroke: INK, lw: 'fine' }); g.rect(m[0] - 0.3, y, 0.6, 0.1, { fill: '#3a3f4a' });
      g.push().translate(m[0], y + m[1] + b).rotate(r); g.rrect(-0.38, 0, 0.76, 0.16, 0.06, { fill: '#7a3a2a', stroke: INK, lw: 'fine' }); if (i === 2) g.rrect(-0.15, 0.16, 0.3, 0.12, 0.05, { fill: '#7a3a2a', stroke: INK, lw: 'hair' }); g.pop(); });
    // two cycle-racing machines: wheels turning, dial hands racing
    [104.7, 105.9].forEach(function (x, i) { K.wheel(g, x, y + 0.32, 0.3, t * (5.5 + i * 0.6), { spokes: 8 }); g.rect(x - 0.05, y, 0.1, 0.9, { fill: '#55607a' }); g.rect(x - 0.18, y + 0.9, 0.36, 0.06, { fill: '#3a2a24' }); });
    [['#c2332b', 0.55], ['#2f4c7a', 0.61]].forEach(function (h) { var an = Math.PI / 2 - t * h[1]; g.line(105.3, y + 2.4, 105.3 + 0.24 * cos(an), y + 2.4 + 0.24 * sin(an), { stroke: h[0], lw: 'fine' }); });
    // rowing machine: sliding seat and sculls
    var rw = 0.5 + 0.5 * sin(t * 2.4); g.rect(107.0 + rw * 0.55, y + 0.12, 0.3, 0.1, { fill: '#6b4a2a', stroke: INK, lw: 'hair' }); g.line(107.9, y + 0.35, 107.9 - 0.6 + rw * 0.5, y + 0.6, { stroke: '#6b4a2a', lw: 'fine' });
  });
  P('boat', 106.55, Cs.edwGent(1220, { hat: 'none', top: '#f4f1e4', bottom: '#f4f1e4', shoes: '#fff', garment: 'none' }), 'talk', { name: 'Thomas McCawley', role: 'Gymnasium instructor', note: 'In white flannels, urging on a rower. The gym is open to first-class gentlemen and, at set hours, ladies and children.', facing: 1 });
  P('boat', 103.2, CO.gent(1221, { hat: 'none', bulk: 1.4, top: '#f4f1e4', garment: 'none' }), function (t) { return { pose: 'ride', u: t }; }, { role: 'First-class passenger', note: 'On the electric camel, in shirtsleeves and braces. It lurches like the real thing.', dy: 1.05, facing: -1, z: 23 });
  P('boat', 100.2, CO.kid(1222), 'ride', { role: 'Child', note: 'On an electric horse: trotting at the slow setting.', dy: 0.72, facing: -1, z: 23 });
  [104.7, 105.9].forEach(function (x, i) { P('boat', x + 0.05, CO.gent(1223 + i, { hat: 'none', top: '#f4f1e4', garment: 'none' }), 'ride', { role: 'First-class passenger', note: 'Racing his friend on the cycle machines. The big dial shows who is ahead.', dy: 0.45, facing: -1, z: 23 }); });
  P('boat', 107.4, CO.gent(1225, { hat: 'none', top: '#f4f1e4', garment: 'none' }), function (t) { return 'row'; }, { role: 'First-class passenger', note: 'On the rowing machine: 24 strokes a minute, going nowhere.', dy: 0.2, facing: 1, z: 23, prop: 'tool' });
  P('boat', 97.3, CO.lady(1226, { hat: 'bonnet' }), 'stand', { role: 'First-class passenger', note: 'Looking in at the door.', facing: 1 });

  /* ================= compass platform, engine skylight, tank room ================= */
  T.item(S, { x0: 125, x1: 131, y0: 18.6, y1: 23.5, name: 'compass platform', flat: true }, function (g) {
    var s = T.s(128), y = 18.6 + s; g.rect(127.2, y, 0.12, 2.2, { fill: C.teak }); g.rect(128.7, y, 0.12, 2.2, { fill: C.teak }); g.line(127.3, y, 128.7, y + 2.2, { stroke: C.teak, lw: 'fine' }); g.line(128.7, y, 127.3, y + 2.2, { stroke: C.teak, lw: 'fine' });
    g.rect(126.9, y + 2.2, 2.2, 0.12, { fill: C.teak, stroke: INK, lw: 'fine' }); K.railing(g, 126.9, y + 2.32, 129.1, y + 2.32, { h: 0.8, posts: 0.7, rails: 2, color: '#d9d6cc' }); K.ladder(g, 129.3, y, y + 2.3, { color: C.teak });
    g.rect(127.85, y + 2.32, 0.3, 0.9, { fill: C.brass, stroke: INK, lw: 'fine' }); g.ellipse(128.0, y + 3.3, 0.28, 0.14, { fill: C.brass, stroke: INK, lw: 'fine' });
  });
  T.item(S, { x0: 160, x1: 171, y0: 20.2, y1: 21.8, name: 'engine skylight', flat: true }, function (g) {
    var s = T.s(165), y = 20.4 + s; g.poly([161, y, 170, y, 170, y + 0.4, 165.5, y + 1.2, 161, y + 0.4], { fill: '#cfe3ea', stroke: INK, lw: 'obj' });
    if (g.px > 7) for (var x = 161.5; x < 170; x += 1.0) { g.line(x, y + 0.4, x, y + 0.4 + 0.8 * (1 - Math.abs(x - 165.5) / 4.5), { stroke: INK, lw: 'hair' }); }
    g.poly([161, y + 0.4, 163.4, y + 0.85, 163.2, y + 1.25, 160.9, y + 0.6], { fill: '#e9e6dc', stroke: INK, lw: 'fine' }); g.poly([170, y + 0.4, 167.6, y + 0.85, 167.8, y + 1.25, 170.1, y + 0.6], { fill: '#e9e6dc', stroke: INK, lw: 'fine' });
  });
  T.item(S, { x0: 172, x1: 190, y0: 18.2, y1: 19, name: 'smoke room roof', flat: true }, function (g) { var s = T.s(181); g.rect(172, 18.15 + s, 18, 0.3, { fill: '#f1eee4', stroke: INK, lw: 'fine' }); });

  /* ================= boat-deck people (it is turning cold) ================= */
  var deckWalks = [[135.3, 142.7], [114.2, 116.8], [118.6, 124.4], [156.7, 159.8], [135.6, 142.4], [190.6, 200.8], [191, 201], [119.2, 132.4], [126.2, 133.6]];
  deckWalks.forEach(function (r, i) { var s = 1240 + i, two = i % 2 === 0;
    W('boat', r, i === 5 || i === 6 ? Cs.edw2nd(s, { hat: 'bowler', garment: 'longcoat', garmentColor: '#4a4a52' }) : two ? CO.lady(s, { hat: 'bonnet', garment: 'longcoat', garmentColor: ['#5a3a3a', '#3a3a5a', '#e8e0d0'][i % 3] }) : CO.gent(s, { hat: 'bowler', garment: 'longcoat', garmentColor: '#3a3a42' }),
      { speed: 0.8, offset: i * 3, role: r[0] > 189 ? 'Second-class passenger' : 'First-class passenger', note: ['A brisk turn on the boat deck before dressing. The temperature is falling fast.', 'Walking off the luncheon.', 'Promenading in furs: it is barely 6 °C and dropping.'][i % 3] }); });
  P('boat', 138.0, CO.stew(1260, { garment: 'longcoat', garmentColor: '#e8e4dc' }), 'press', { role: 'Deck steward', note: 'Stacking steamer chairs and folding rugs for the night.' });
  P('boat', 122.8, CO.evLady(1269), 'lean', { role: 'First-class passenger', note: 'Watching the sun go down astern, a fur stole over her shoulders.', facing: -1 }); P('boat', 123.5, CO.gent(1264, { hat: 'bowler', garment: 'longcoat', garmentColor: '#3a3a42' }), 'talk', { role: 'First-class passenger', note: '"We shall be in New York by Wednesday night."', facing: -1 });
  P('boat', 140.2, CO.kid(1261), 'crouch', { role: 'Child', note: 'Spinning a top on the planking.', facing: 1 }); P('boat', 140.9, CO.kid(1262), 'crouch', { role: 'Child', note: 'Waiting his turn with the top.', facing: -1 });
  P('boat', 142.2, CO.gent(1263, { hat: 'bowler', garment: 'longcoat', garmentColor: '#4a4a52' }), 'photo', { prop: 'camera', role: 'First-class passenger', note: 'Photographing the funnels with a folding camera.', facing: 1 });
  P('boat', 115.6, CO.officer(1264), 'inspect', { name: 'William Murdoch', role: 'First Officer', note: 'Reading the thermometer: the air has fallen 4 degrees in two hours. Ice is reported ahead.', facing: -1 });
  P('boat', 157.4, CO.seaman(1265), 'turn', { role: 'Able seaman', note: 'Trimming a ventilator cowl to the wind.', facing: 1 }); P('boat', 158.8, CO.seaman(1266), 'reach', { role: 'Able seaman', facing: -1 });
  P('boat', 196.0, CO.gent(1267, { hat: 'bowler', garment: 'longcoat', garmentColor: '#3a3a42' }), 'walk', { role: 'First-class passenger', note: 'Walking his Airedale on the deck above the kennels.' });
  W('boat', [192, 200], CO.gent(1268, { hat: 'flatcap', garment: 'longcoat', garmentColor: '#5a4a3a' }), { speed: 0.9, role: 'Second-class passenger', critter: undefined });
  S.walker({ critter: 'dog', critterOpts: { color: '#8a5a2a' }, route: [[192.6, Y('boat', 192.6)], [200.6, Y('boat', 200.6)]], mode: 'pingpong', speed: 0.9, scale: 0.6, name: 'Kitty', role: 'Airedale terrier', note: 'One of about a dozen dogs aboard.' });
  P('boat', 171.4, CO.greaser(1269, { hat: 'none', top: '#e9e4d6' }), 'lean', { role: 'Engineer, off watch', note: 'A pipe on the engineers\' promenade by the skylight, the only fresh air he will get today.', facing: 1 });
});
