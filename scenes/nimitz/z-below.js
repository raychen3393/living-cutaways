/* NIMITZ part — below the 3rd deck: chain locker (Z27), forward stores and pump rooms (Z28), magazines (Z29, Z36),
   JP-5 pump rooms (Z30b, Z37), reactor compartments (Z31, Z34: GENERIC SCHEMATIC ONLY), main machinery rooms (Z32, Z35),
   auxiliary machinery (Z33), shaft alleys, steering gear (Z38), propellers / struts / rudder outside the hull (Z39).
   Shaft No.1 (outboard) is drawn as a lighter line "beyond" where it passes reactor 2 and engine room 2. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, TAU = XS.TAU, cl = XS.clamp;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var Y4 = N.D4 + 0.07, Y5 = N.D5 + 0.07, Y6 = N.D6 + 0.07, YH = N.IB + 0.07, D3 = N.D3;
  var GR = [-7.6, -5.0, -2.4];                                   // machinery-room grating levels
  function grating(g, x0, x1, y) { g.rect(x0, y - 0.1, x1 - x0, 0.1, F('#6f787e', 'hair')); if (g.px > 12) for (var x = x0; x < x1; x += 0.25) g.line(x, y - 0.1, x, y, { stroke: '#3a424c', lw: 'hair' }); K.railing(g, x0, y, x1, y, { h: 1.0, posts: 1.4, color: '#e8cf3a', rails: 2 }); }
  function lag(g, pts, d) { K.pipe(g, pts, d, { color: 'white', lagging: true }); }
  N.shaftA = function () { return S.state.prop; };

  /* ======================= TANK STRUCTURE (frames, longitudinals, manholes, sounding tubes, labels) ======================= */
  (function () { var L = [];
    N.ROOMS.forEach(function (r) { if (r[4] === 'tank') L.push([r[0], r[1], r[2], r[3]]); });
    var lab = function (r) { var j, k; for (k in N.TANKS) for (j = 0; j < N.TANKS[k].length; j++) { var q = N.TANKS[k][j]; if (q[0] === r[0] && q[2] === r[2]) return k === 'jp5' ? (j === 3 ? 'JP-5 (SERVICE)' : 'JP-5') : ['POTABLE WATER', 'RESERVE FEED WATER', 'POTABLE WATER (AFT)', 'FEED WATER'][j % 4]; } return r[1] < 60 ? 'BALLAST' : 'VOID'; };
    S.back({ z: -87, name: 'tank structure', bbox: [11, N.KEEL, 300, N.D3], minPx: 7 }, function (g) { g.push(); N.hullClip(g);
      L.forEach(function (r) { var x, y, x0 = r[0], x1 = r[1], y0 = r[2], y1 = r[3];
        for (x = Math.ceil(x0 / 1.2) * 1.2; x < x1; x += 1.2) g.line(x, y0, x, y1, { stroke: '#3a454e', lw: 'hair', alpha: 0.6 });
        for (y = y0 + 0.9; y < y1 - 0.2; y += 0.9) { g.line(x0, y, x1, y, { stroke: '#3a454e', lw: 'hair', alpha: 0.45 }); if (g.px > 20) for (x = Math.ceil(x0 / 1.2) * 1.2; x < x1; x += 1.2) g.rect(x - 0.05, y - 0.05, 0.1, 0.1, { fill: '#3a454e', alpha: 0.5 }); }
        var mx = x0 + Math.min(2.2, (x1 - x0) * 0.25), my = y0 + (y1 - y0) * 0.5; g.ellipse(mx, my, 0.3, 0.42, { fill: '#7d878c', stroke: XS.INK, lw: 'fine' }); if (g.px > 16) { var b = []; for (var k = 0; k < 10; k++) b.push(mx + 0.36 * Math.cos(k * TAU / 10), my + 0.48 * Math.sin(k * TAU / 10)); g.dots(b, 0.025, '#30343c'); }
        var st = x1 - 1.4; g.line(st, y0 + 0.3, st, y1 + 0.12, { stroke: '#8a939a', lw: g.px > 20 ? 2 : 1 }); g.rect(st - 0.07, y1 + 0.12, 0.14, 0.1, '#b08a3a');   // sounding tube, brass cap on the deck above
        if (g.px > 12 && x1 - x0 > 6) g.text(lab(r), (x0 + x1) / 2 + 1, y0 + (y1 - y0) * 0.72, { size: 0.32, fill: '#e8ecec', weight: 700, font: 'mono', alpha: 0.75, fit: x1 - x0 - 4 }); });
      // bulbous bow: breasthooks and a centreline web inside the bulb
      for (var by = -9.4; by < -2.4; by += 1.0) g.line(11.0, by, 16.5, by, { stroke: '#3a454e', lw: 'fine', alpha: 0.7 }); g.line(13.2, -10.2, 13.2, -2.6, { stroke: '#3a454e', lw: 'fine', alpha: 0.7 });
      if (g.px > 12) g.text('BULB (VOID)', 14.2, -6.2, { size: 0.28, fill: '#e8ecec', weight: 700, font: 'mono', alpha: 0.75 });
      g.pop(); });
  })();
  N.crew([['S', 32.0, Y4, 'crouch+inspect', 1, 'Tank sounder', 'Lowers a weighted tape down the sounding tube and logs the level: every tank is sounded each watch, ballast shifted to keep the ship upright.', { minPx: 0 }]]);
  /* ======================= Z27 CHAIN LOCKER ======================= */
  S.back({ z: -60, name: 'chain locker', bbox: [23, N.D4, 31, N.D2] }, function (g) { var i;
    g.rect(23, N.D4, 8, N.D2 - N.D4, '#6b5244'); g.rect(23.1, Y4, 7.8, 0.35, F('#4a3a30', 'hair')); if (g.px > 10) for (i = 0; i < 12; i++) g.circle(23.5 + i * 0.65, Y4 + 0.17, 0.08, '#2a2018');
    // (the heaped chain is a MID item below: it shrinks as the chain pays out during the anchor action)
    g.circle(30.6, 4.4, 0.18, F('#c0282d', 'hair')); g.line(30.6, 4.3, 30.2, Y4 + 1.6, { stroke: '#c0282d', lw: Math.max(1, g.px * 0.05) }); K.lamp(g, 24.5, 4.8, { type: 'bulkhead', on: true });
  });  S.mid({ z: 4, name: 'chain locker heap', bbox: [23, N.D4, 31, N.D2] }, function (g) { var i, paid = N.chainPaid ? N.chainPaid() : 0, k = 1 - 0.7 * paid, b = Y4 + 0.35;
    g.push().translate(0, b).scale(1, k).translate(0, -b);
    g.path(function (c) { c.moveTo(23.2, b); c.quadraticCurveTo(25, Y4 + 2.0, 27.8, Y4 + 2.6); c.quadraticCurveTo(29.8, Y4 + 2.4, 30.9, Y4 + 1.2); c.lineTo(30.9, b); c.closePath(); }, F('#2a2a2e'));
    if (g.px > 6) { var r = XS.rand(27); for (i = 0; i < 70; i++) { var x = 23.6 + r() * 7, y = Y4 + 0.5 + r() * 1.9 * (1 - Math.abs(x - 27.8) / 5); g.ellipse(x, y, 0.36, 0.2, { stroke: '#5a5a62', lw: 'hair' }, r() * 3); } }
    g.pop();
    // chain falling from the chain pipe onto the heap, links sliding up or down while the wildcat turns
    var off = S.state.anchor ? (S.state.anchorA * 0.2) % 0.72 : 0; for (var y = b + 2.2 * k + off - 0.72; y < N.D2 - 0.2; y += 0.72) if (y > b + 2.0 * k) g.rrect(28.3, y, 0.36, 0.68, 0.14, { fill: '#22262e', stroke: INK, lw: 'hair' });
  });


  /* ======================= Z28 FORWARD STORES, REEFERS, PUMP ROOM, DIESEL ======================= */
  S.back({ z: -60, name: 'forward stores', bbox: [31, N.IB, 58, D3] }, function (g) { var i;
    for (i = 0; i < 5; i++) K.shelf(g, 31.6 + i * 4.6, Y4, 4.0, 2.3, { rows: 4, goods: i % 2 ? 'sacks' : 'boxes' });
    K.shelf(g, 34.6, Y5, 3.6, 2.3, { rows: 4, goods: 'tins' }); K.shelf(g, 38.6, Y5, 3.6, 2.3, { rows: 4, goods: 'crates' }); K.shelf(g, 42.4, Y5, 3.2, 2.3, { rows: 4, goods: 'mixed' });
    // reefers: frosted walls, boxed meat
    g.rect(46, Y5, 12, 2.6, { fill: '#ffffff', alpha: 0.35 }); for (i = 0; i < 4; i++) { for (var j = 0; j < 4; j++) K.crate(g, 46.6 + i * 2.8, Y5 + j * 0.55, 2.2, 0.5, { color: '#d8d0c0' }); } g.rect(57.0, Y5, 0.9, 2.0, F('#eef4f6'));
    K.shelf(g, 34.6, Y6, 3.6, 2.3, { rows: 4, goods: 'parts' }); K.shelf(g, 38.6, Y6, 3.6, 2.3, { rows: 4, goods: 'boxes' });
    // emergency diesel generator on resilient mounts, silencer trunk, switchboard
    g.rect(47.0, Y6, 5.0, 0.3, F('#3a3f48')); g.rrect(47.3, Y6 + 0.3, 3.5, 1.5, 0.2, F('#5a7a6a')); for (i = 0; i < 8; i++) g.rect(47.5 + i * 0.4, Y6 + 1.8, 0.25, 0.25, F('#4a6a5a', 'hair')); g.rrect(50.8, Y6 + 0.4, 1.2, 1.2, 0.2, F('#7d878c'));
    K.duct(g, [[49, Y6 + 2.05], [49, N.D5 - 0.15], [55, N.D5 - 0.15]], 0.4, { color: '#9aa3a8' }); K.panel(g, 53.4, Y6, 2.0, 2.2, { seed: 4 });
    // forward auxiliary / fire-pump room (hold)
    [36.5, 40.5].forEach(function (x) { g.rect(x - 0.9, YH, 1.8, 0.25, F('#3a3f48')); K.pump(g, x, YH + 0.85, 0.6, {}); K.motor(g, x - 0.5, YH + 1.5, 1.0, 1.0, { color: '#4f7f9a' }); });
    K.pipe(g, [[36.0, YH + 0.85], [34.5, YH + 0.85], [34.5, N.D6 - 0.5], [46, N.D6 - 0.5]], 0.3, { color: C.sw }); K.pipe(g, [[41.0, YH + 0.85], [44.8, YH + 0.85], [44.8, YH - 0.05]], 0.3, { color: C.sw });   // r4: discharge to the main, suction from the sea chest below
    g.rect(44.2, YH - 0.06, 1.2, 0.12, F('#59636e', 'hair')); K.valve(g, 44.8, YH + 1.6, 0.35, {});
  });

  /* ======================= Z29 FORWARD MAGAZINES (and Z36 aft) ======================= */
  function bombStack(g, x, y, n, len, col) { for (var j = 0; j < n; j++) { g.rect(x, y + j * 0.62, len + 0.2, 0.08, '#8a6a4a'); for (var k = 0; k < 2; k++) N.bomb(g, x + 0.1 + k * 0.05, y + 0.32 + j * 0.62 + k * 0.0, len, { color: col }); } }
  function magazine(g, x0, x1, ys, hold) { var x, i;
    // bi-rail hoists and sprinkler grid
    ys.forEach(function (y) { g.rect(x0, y + 2.5, x1 - x0, 0.1, F('#e2b21c', 'hair')); if (g.px > 10) for (x = x0 + 0.5; x < x1; x += 0.8) g.circle(x, y + 2.6, 0.04, '#c0282d'); });
  }
  S.back({ z: -60, name: 'forward magazines', bbox: [58, N.IB, 110, N.D3] }, function (g) { var x, i;
    magazine(g, 58, 110, [Y5, Y6, YH]);
    // 4th deck weapons shops
    for (i = 0; i < 4; i++) { K.table(g, 59.5 + i * 5.5, Y4, 3.0, { items: 'tools' }); K.shelf(g, 62.8 + i * 5.5, Y4, 1.8, 2.2, { rows: 4, goods: 'parts' }); }
    for (i = 0; i < 2; i++) K.table(g, 89 + i * 5.5, Y4, 3.0, { items: 'tools' }); g.rect(100, Y4 + 0.9, 2.2, 1.2, F('#e9e8d8', 'hair'));
    // 5th deck bomb magazine: pallets of six, two high, with dunnage; assembly table x 76-82 and 87-92
    for (x = 59; x < 75; x += 2.9) bombStack(g, x, Y5, 2, 2.2, '#69744a');
    g.rect(76, Y5 + 0.7, 6.3, 0.12, F('#8a939a')); for (x = 76.2; x < 82.2; x += 0.4) g.circle(x, Y5 + 0.66, 0.06, '#59636e'); g.rect(76.2, Y5, 0.15, 0.7, '#59636e'); g.rect(81.9, Y5, 0.15, 0.7, '#59636e');
    g.rect(87, Y5 + 0.7, 5.0, 0.12, F('#8a939a')); g.rect(87.2, Y5, 0.15, 0.7, '#59636e'); g.rect(91.7, Y5, 0.15, 0.7, '#59636e');
    for (i = 0; i < 4; i++) g.rect(92.6 + i * 0.7, Y5, 0.6, 0.45, F('#7d878c', 'hair')); for (x = 95.6; x < 109; x += 3.3) bombStack(g, x, Y5, 2, 3.0, '#5c6640');
    if (g.px > 8) { [61, 99].forEach(function (x) { g.poly([x, Y5 + 1.8, x + 0.3, Y5 + 2.1, x + 0.6, Y5 + 1.8, x + 0.3, Y5 + 1.5], F('#f0a020', 'hair')); }); }
    // 6th deck missile magazine: containers 5 high, linkless drums, countermeasure lockers
    for (x = 58.6; x < 82; x += 4.6) for (i = 0; i < 5; i++) g.rect(x, Y6 + 0.1 + i * 0.5, 4.1, 0.42, F('#8a939a', 'hair'));
    for (i = 0; i < 3; i++) g.circle(87.6 + i * 1.3, Y6 + 0.55, 0.55, F('#59636e')); for (i = 0; i < 4; i++) g.rect(92 + i * 1.2, Y6, 1.1, 2.0, F('#c9ced2', 'hair')); for (x = 97.4; x < 109; x += 4.6) for (i = 0; i < 4; i++) g.rect(x, Y6 + 0.1 + i * 0.55, 4.1, 0.45, F('#9aa3a8', 'hair'));
    // hold: bomb bodies, sonobuoys, helicopter torpedoes in cradles
    for (x = 59; x < 80; x += 2.9) bombStack(g, x, YH, 3, 2.2, '#69744a');
    for (i = 0; i < 12; i++) g.rect(87.4 + (i % 6) * 0.4, YH + ((i / 6) | 0) * 0.95, 0.32, 0.9, F('#8a939a', 'hair'));
    for (i = 0; i < 6; i++) { var tx = 90.4 + (i % 3) * 2.9, ty = YH + 0.4 + ((i / 3) | 0) * 0.8; g.rect(tx + 0.3, ty - 0.4, 0.15, 0.25, '#59636e'); g.rrect(tx, ty - 0.16, 2.6, 0.32, 0.16, F('#e8e2c8', 'hair')); g.rect(tx + 2.4, ty - 0.2, 0.2, 0.4, '#59636e'); }
    for (x = 99.5; x < 109; x += 3.3) bombStack(g, x, YH, 3, 3.0, '#5c6640');
    g.rect(58.3, Y5 + 1.0, 0.6, 0.9, F('#59636e', 'hair')); N.gaugeRow(g, 58.5, Y5 + 1.6, 2, 0.08, 7);
  });
  S.back({ z: -60, name: 'aft magazines + weapons shops', bbox: [236, N.D6, 264, D3] }, function (g) { var x, i;
    magazine(g, 236, 264, [Y5, Y6]);
    for (i = 0; i < 3; i++) K.table(g, 247 + i * 5.5, Y4, 3.0, { items: 'tools' }); K.shelf(g, 237, Y4, 4, 2.2, { rows: 4, goods: 'parts' });
    for (x = 236.6; x < 242; x += 2.9) bombStack(g, x, Y5, 2, 2.2, '#69744a'); g.rect(247, Y5 + 0.7, 9, 0.12, F('#8a939a')); g.rect(247.2, Y5, 0.15, 0.7, '#59636e'); g.rect(255.7, Y5, 0.15, 0.7, '#59636e');
    for (x = 257; x < 263; x += 3.0) bombStack(g, x, Y5, 2, 2.2, '#5c6640');
    for (x = 236.6; x < 242; x += 4.6) for (i = 0; i < 5; i++) g.rect(x, Y6 + 0.1 + i * 0.5, 4.1, 0.42, F('#8a939a', 'hair')); // aft 6th deck: stowage racks loaded with palletised Mk 80-series bodies, fin and fuze crates, missile containers
    for (x = 247; x < 263; x += 4.6) { g.rect(x, Y6, 0.08, 2.5, '#59636e'); g.rect(x + 4.02, Y6, 0.08, 2.5, '#59636e');
      for (i = 0; i < 3; i++) { var sy = Y6 + 0.05 + i * 0.82; g.rect(x, sy, 4.1, 0.06, F('#8a939a', 'hair')); var kind = (Math.round(x) + i) % 3;
        if (kind === 0) { N.bomb(g, x + 0.3, sy + 0.08, 3.4, { color: '#69744a' }); if (g.px > 6) N.bomb(g, x + 0.4, sy + 0.4, 3.2, { color: '#5c6640' }); }
        else if (kind === 1) { for (var c = 0; c < 4; c++) { g.rect(x + 0.15 + c * 0.97, sy + 0.06, 0.9, 0.6, F('#b98d5c', 'hair')); if (g.px > 22) g.text(c % 2 ? 'FIN' : 'FUZE', x + 0.6 + c * 0.97, sy + 0.36, { size: 0.12, fill: '#3a2a1a', weight: 700 }); } }
        else { g.rrect(x + 0.15, sy + 0.08, 3.8, 0.55, 0.12, F('#7d8a6a', 'hair')); if (g.px > 14) { g.rect(x + 0.6, sy + 0.25, 0.5, 0.2, '#e2b21c'); g.line(x + 0.15, sy + 0.36, x + 3.95, sy + 0.36, { stroke: '#59603a', lw: 'hair' }); } } } }
    // 5th deck assembly table: a bomb being built up (body on the table, tail fin kit going on, nose fuze beside it)
    N.bomb(g, 248.0, Y5 + 0.82, 2.6, { color: '#69744a' }); g.poly([250.6, Y5 + 0.95, 251.6, Y5 + 1.35, 251.6, Y5 + 0.82, 250.6, Y5 + 1.08], F('#8a939a', 'hair'));
    g.rect(252.8, Y5 + 0.82, 0.9, 0.5, F('#b98d5c', 'hair')); g.rrect(254.0, Y5 + 0.84, 0.5, 0.16, 0.06, F('#c9ced2', 'hair')); if (g.px > 20) g.rect(254.4, Y5 + 0.87, 0.12, 0.1, '#e2b21c');
  });
  // bi-rail hoist lifting a bomb body in each magazine (story S4 rhythm)
  S.mid({ z: 6, name: 'magazine hoists', bbox: [58, N.D6, 262, N.D4], minPx: 4 }, function (g, t) { [[64, 79, Y5, 0], [240, 251, Y5, 17]].forEach(function (h) { var u = XS.loop(t + h[3], 40), x = h[0] + (h[1] - h[0]) * XS.smooth(cl((u - 0.2) / 0.4, 0, 1)), lift = u < 0.2 ? XS.smooth(u / 0.2) : u < 0.6 ? 1 : u < 0.75 ? 1 - XS.smooth((u - 0.6) / 0.15) : 0, y = h[2] + 0.35 + 0.9 * lift;
      g.rect(x - 0.3, h[2] + 2.35, 0.6, 0.2, F('#e2b21c', 'hair')); g.line(x, h[2] + 2.35, x, y + 0.2, { stroke: '#30343c', lw: 'hair' }); if (u < 0.78) N.bomb(g, x - 1.1, y, 2.2, { color: '#69744a' }); }); });

  /* ======================= JP-5 PUMP ROOMS (Z30b, Z37) ======================= */
  function jp5Room(g, x0, x1, y, n) { var i;
    for (i = 0; i < n; i++) { var x = x0 + 1.2 + i * 2.2; g.rect(x - 0.4, y, 0.8, 0.8, F('#7d5a9a')); g.rect(x - 0.3, y + 0.8, 0.6, 0.7, F('#4f7f9a')); g.rect(x - 0.1, y + 1.5, 0.2, 0.15, '#30343c'); }
    var px = x0 + 1.2 + n * 2.2; [0, 1].forEach(function (k) { var x = px + k * 1.8; g.rect(x - 0.5, y, 1.0, 0.6, F('#8a939a')); g.ellipse(x, y + 1.05, 0.5, 0.45, F('#c9ced2')); g.rect(x - 0.15, y + 1.5, 0.3, 0.3, F('#4f7f9a', 'hair')); });
    var fx = px + 3.8; for (i = 0; i < 2; i++) g.rrect(fx + i * 1.1, y, 0.8, 2.0, 0.35, F('#eef0ec'));
    var mx = fx + 2.6; K.pipe(g, [[x0 + 0.5, y + 2.25], [x1 - 0.5, y + 2.25]], 0.22, { color: '#d9c36a' }); for (i = 0; i < 4; i++) { K.valve(g, mx + i * 0.9, y + 1.6, 0.28, {}); if (g.px > 10) g.rect(mx - 0.1 + i * 0.9, y + 2.12, 0.2, 0.26, C.jp); }
    if (g.px > 14) for (i = 0; i < 5; i++) g.rect(mx + 3.8 + i * 0.22, y + 1.2, 0.14, 0.35, { fill: '#e8d880', stroke: INK, lw: 'hair' });
  }
  S.back({ z: -60, name: 'JP-5 pump rooms', bbox: [110, N.D5, 292, N.D3] }, function (g) { jp5Room(g, 110, 138, Y5, 4); jp5Room(g, 265, 292, Y4, 2);
    for (var i = 0; i < 4; i++) { g.rect(113 + i * 6, N.D6 - 0.12, 0.12, -2.0, '#59636e'); } });
  S.mid({ z: 6, name: 'JP-5 purifier spin + flow', bbox: [110, N.D5, 292, N.D3], minPx: 5 }, function (g, t) { [[119.0, Y5], [120.8, Y5], [270.0, Y4], [271.8, Y4]].forEach(function (p, i) { var a = t * 12 + i; g.line(p[0] - 0.4 * cos(a), p[1] + 1.05, p[0] + 0.4 * cos(a), p[1] + 1.05, { stroke: '#59636e', lw: 'fine' }); });
    K.pipeFlow(g, [[110.5, Y5 + 2.25], [137.5, Y5 + 2.25]], { speed: 1.2, color: C.jp }); K.pipeFlow(g, [[128, -0.3], [128, 16.8]], { speed: 1.6, color: '#e8d8f0' }); });

  /* ======================= REACTOR COMPARTMENTS (generic schematic) ======================= */
  // m = 1: vessel left, steam generator right (No.1); m = -1 mirrored (No.2). v = 0/1 varies the fit-out so the two rooms are not copies.
  // Still a SIMPLIFIED, generic pressurised-water plant: no real A4W arrangement is shown.
  N.radSign = function (g, x, y, s) {   // magenta trefoil on yellow, s = side (m)
    g.rect(x - s / 2, y - s / 2, s, s, { fill: '#f2d21b', stroke: INK, lw: 'hair' }); if (g.px * s < 6) return;
    for (var k = 0; k < 3; k++) { var a = PI / 2 + k * TAU / 3; g.sector(x, y, s * 0.4, a - 0.52, a + 0.52, '#a0207a'); } g.circle(x, y, s * 0.12, '#f2d21b'); g.circle(x, y, s * 0.08, '#a0207a'); };
  function reactor(g, x0, m, v) { var cx = x0 + 7 - m * 2.6, sx = x0 + 7 + m * 2.4, px = x0 + 7 + m * 0.2, y0 = YH + 0.5, i, X = function (d) { return x0 + 7 + m * d; }, top = N.D4 - 0.6;
    g.rect(x0 + 0.5, YH, 13, top - YH, '#d9dcd6');
    if (g.px > 10) { for (i = 1; i < 13; i += 1.5) g.line(x0 + 0.5 + i, YH, x0 + 0.5 + i, top, { stroke: '#c5c9c3', lw: 'hair' }); g.rect(x0 + 0.5, YH, 13, 0.1, '#9aa0a0'); }
    // cable tray + CRDM cabling under the overhead shield
    g.rect(x0 + 0.6, top - 0.45, 12.8, 0.14, F('#8a939a', 'hair'));
    // beyond: the second steam generator of this plant (No.2 room shows it, paler, behind its partner)
    if (v) { var bx = X(4.6); g.rrect(bx - 0.9, y0 + 0.4, 1.8, 5.6, 0.8, F(N.farTone('#a9b0b3', 0.45), 'hair')); }
    // primary shield tank: water-filled annulus around the vessel, lead/steel plug on top
    g.rrect(cx - 2.2, y0 - 0.3, 4.4, 6.6, 0.8, { fill: '#a9c7d1', stroke: INK, lw: 'fine' }); if (g.px > 18) for (i = 0; i < 9; i++) g.line(cx - 2.0, y0 + 0.2 + i * 0.7, cx + 2.0, y0 + 0.2 + i * 0.7, { stroke: '#c6dce3', lw: 'hair' });
    g.rect(cx - 2.35, y0 + 6.0, 4.7, 0.4, { cut: 'lead' });
    g.rrect(cx - 1.25, y0 + 0.4, 2.5, 5.0, 1.0, F('#8a939a', 'obj')); g.rect(cx - 1.4, y0 + 4.6, 2.8, 0.3, F('#6f787e', 'fine'));   // vessel + closure flange
    if (g.px > 22) { var st = []; for (i = 0; i < 9; i++) st.push(cx - 1.3 + i * 0.325, y0 + 4.75); g.dots(st, 0.045, '#30343c'); }
    g.rect(cx - 0.7, y0 + 5.3, 1.4, 0.7, F('#6f787e')); for (i = 0; i < 5; i++) { var hx = cx - 0.55 + i * 0.26; g.rect(hx, y0 + 6.4, 0.1, 0.7, '#59636e'); if (g.px > 8) g.bezier(hx + 0.05, y0 + 7.1, hx + 0.05, top - 0.1, hx + 0.5 * m, top - 0.5, hx + 0.9 * m, top - 0.38, { stroke: ['#2a2a2a', '#3f5f88', '#b02a20'][i % 3], lw: 'hair' }); }   // rod drives + cables
    g.rrect(cx - 0.85, y0 + 1.0, 1.7, 3.4, 0.6, '#e8d8a8'); if (g.px > 14) for (i = 0; i < 6; i++) g.line(cx - 0.6 + i * 0.24, y0 + 1.3, cx - 0.6 + i * 0.24, y0 + 4.1, { stroke: '#c9b27a', lw: 'hair' });   // core cutaway, fuel modules
    // steam generator with manway, secondary steam outlet and main steam stop valve
    g.rrect(sx - 1.0, y0 + 0.2, 2.0, 6.0, 0.9, F('#a9b0b3', 'obj')); if (g.px > 8) for (i = 0; i < 6; i++) g.arc(sx, y0 + 1.2, 0.2 + i * 0.12, 0, PI, { stroke: '#7d878c', lw: 'hair' });
    if (g.px > 10) { g.circle(sx, y0 + 4.6, 0.3, F('#8a939a', 'fine')); var mb = []; for (i = 0; i < 8; i++) mb.push(sx + 0.36 * cos(i * TAU / 8), y0 + 4.6 + 0.36 * sin(i * TAU / 8)); g.dots(mb, 0.03, '#30343c'); g.rect(sx - 0.98, y0 + 3.0, 1.96, 0.08, '#8a939a'); }
    g.rrect(px - 0.3, y0 + 2.5, 0.6, 3.4, 0.3, F('#c9ced2'));                                                          // pressuriser
    if (g.px > 12) { if (!v) { g.rect(px - 0.2, y0 + 2.7, 0.4, 0.8, '#e8a060'); for (i = 0; i < 4; i++) g.line(px - 0.15 + i * 0.1, y0 + 2.6, px - 0.15 + i * 0.1, y0 + 3.4, { stroke: '#b05a2a', lw: 'hair' }); }   // heater bundle cutaway
      K.valve(g, px, y0 + 6.1, 0.22, { type: 'lever' }); K.pipe(g, [[px, y0 + 5.9], [px, y0 + 6.0]], 0.12, { color: '#c9ced2' }); }
    g.rect(px + m * 0.9 - 0.4, y0 - 0.2, 0.8, 0.7, F('#4f7f9a')); g.rect(px + m * 0.9 - 0.3, y0 + 0.5, 0.6, 0.6, F('#3a6a8a', 'hair')); if (g.px > 12) { g.rect(px + m * 0.9 - 0.25, y0 + 1.1, 0.5, 0.35, F('#4f7f9a', 'hair')); }   // canned-motor coolant pump
    // loop pipes
    K.pipe(g, [[cx + m * 1.25, y0 + 3.8], [sx - m * 1.0, y0 + 3.8]], 0.5, { color: '#d8583a' });
    K.pipe(g, [[sx - m * 1.0, y0 + 1.0], [px + m * 0.9, y0 + 1.0], [px + m * 0.9, y0 + 0.2], [cx + m * 1.25, y0 + 0.2], [cx + m * 1.25, y0 + 1.0]], 0.5, { color: '#6a5fb8' });
    K.pipe(g, [[sx, y0 + 6.2], [sx, N.D4 - 1.3], [x0 + 7 + m * 7.2, N.D4 - 1.3]], 0.45, { color: '#f0d8dc' });
    K.pipe(g, [[x0 + 7 + m * 7.2, y0 + 0.9], [sx + m * 1.0, y0 + 0.9]], 0.3, { color: C.feed });
    if (g.px > 8) { K.valve(g, X(5.3), N.D4 - 1.3, 0.32, { type: 'wheel' }); K.valve(g, X(5.6), y0 + 0.9, 0.24, { type: 'wheel' }); K.valve(g, X(0.9) + m * 0.9, y0 + 0.2, 0.22, { type: 'wheel' }); }
    // instrument rack and gauge board on the far bulkhead, beside the access ladder from the hatch above
    var ix = X(-5.9) - 0.75; g.rect(ix, YH, 1.5, 2.1, F('#59636e')); if (g.px > 8) { N.gaugeRow(g, ix + 0.25, YH + 1.75, 4, 0.1, 60 + v); N.gaugeRow(g, ix + 0.25, YH + 1.4, 4, 0.1, 70 + v); K.rack(g, ix + 0.15, YH + 0.15, 1.2, 1.0, { seed: 5 + v, rate: 0.5 }); }
    if (v && g.px > 8) { g.rect(ix + 0.15, YH + 0.15, 0.6, 1.0, '#1c2028'); g.poly([ix + 0.15, YH + 0.15, ix - 0.25, YH + 0.3, ix - 0.25, YH + 1.0, ix + 0.15, YH + 1.15], F('#7d878c', 'hair')); }   // panel door left open
    var lx = X(-6.3); XS.kit.ladder(g, lx, YH + 2.2, top, { w: 0.42, color: '#8a9499' }); g.rect(lx - 0.45, top - 0.02, 0.9, 0.1, '#e8cf3a');
    N.radSign(g, X(-4.0), top - 1.1, 0.42); N.radSign(g, X(6.4), YH + 1.5, 0.42);
    if (g.px > 26) g.text('RADIATION AREA', X(6.4), YH + 1.0, { size: 0.12, fill: '#a0207a', weight: 700 });
    g.circle(x0 + 7 + m * 6.4, N.D4 - 2.6, 0.25, F('#8fc2d4', 'fine'));        // viewing port on the bulkhead
  }
  S.back({ z: -60, name: 'reactor compartments', bbox: [138, N.IB, 208, N.D4] }, function (g) { reactor(g, 138, 1, 0); reactor(g, 194, -1, 1); });
  // 4th deck above each compartment: the access hatch is a radiological-controls boundary (step-off pad, frisker, rope, signs).
  // No.2's room also has a tagged-out ventilation pump (red DANGER tag on its isolation valve).
  S.back({ z: -38, name: 'RC access boundaries', bbox: [138, N.D4, 208, N.D3], minPx: 5 }, function (g) {
    [[139.7, 1], [206.3, -1]].forEach(function (h, k) { var x = h[0], d = h[1];
      K.hatch(g, x - 0.45, Y4 - 0.05, 0.9, { open: 0, color: '#8a939a' }); g.rect(x - 0.6, Y4, 1.2, 0.03, '#e8cf3a');
      g.rect(x + d * 0.7 - 0.35, Y4, 0.7, 0.03, '#f0f0f0');                                                   // step-off pad
      for (var j = 0; j < 4; j++) g.line(x + d * (1.25 + j * 0.25), Y4 + 0.9 - 0.06 * (j % 2), x + d * (1.5 + j * 0.25), Y4 + 0.9 - 0.06 * ((j + 1) % 2), { stroke: j % 2 ? '#f2d21b' : '#a0207a', lw: g.px > 30 ? 2 : 1 });   // boundary rope
      g.rect(x + d * 1.2 - 0.03, Y4, 0.06, 1.0, '#59636e'); g.rect(x + d * 2.3 - 0.03, Y4, 0.06, 1.0, '#59636e');
      g.rect(x + d * 2.7 - 0.3, Y4 + 0.9, 0.6, 0.35, F('#e8e6da', 'hair')); g.rect(x + d * 2.7 - 0.06, Y4, 0.12, 0.9, '#8a939a'); if (g.px > 20) { g.rect(x + d * 2.7 - 0.2, Y4 + 1.05, 0.22, 0.12, '#2a3442'); g.line(x + d * 2.7 + 0.3 * d, Y4 + 1.0, x + d * 2.7 + 0.45 * d, Y4 + 0.7, { stroke: INK, lw: 'hair' }); }   // frisker
      N.radSign(g, x + d * 1.75, Y4 + 1.6, 0.36); if (g.px > 26) g.text('RAD-CON BOUNDARY', x + d * 1.75, Y4 + 2.0, { size: 0.11, fill: '#a0207a', weight: 700 });
    });
    // No.2: tagged-out pump
    var px = 197.2; K.pump(g, px, Y4 + 0.45, 0.4, {}); K.motor(g, px + 0.5, Y4 + 0.05, 0.9, 0.8, { color: '#4f7f9a' }); K.pipe(g, [[px - 0.4, Y4 + 0.45], [px - 1.4, Y4 + 0.45], [px - 1.4, N.D3 - 0.3]], 0.2, { color: C.chill }); K.valve(g, px - 1.4, Y4 + 1.4, 0.2, { type: 'wheel' });
    if (g.px > 14) { g.line(px - 1.4, Y4 + 1.25, px - 1.25, Y4 + 0.95, { stroke: INK, lw: 'hair' }); g.rect(px - 1.38, Y4 + 0.7, 0.18, 0.28, { fill: '#d02a20', stroke: INK, lw: 'hair' }); if (g.px > 50) g.text('DANGER', px - 1.29, Y4 + 0.9, { size: 0.035, fill: '#fff', rot: PI / 2 }); }
  });
  N.crew([
    ['S', 143.3, Y4, 'write', -1, 'Reactor compartment watch', 'Logs the hatch log and checks the boundary. Nobody enters the compartment at power; his dosimeter badge (TLD) clips to his belt.', { minPx: 0 }],
    ['S', 203.3, Y4, 'inspect', 1, 'Radiological controls technician', 'A rad-con monitor with a survey meter: frisks anyone crossing the boundary and keeps the survey map current.', { minPx: 0 }],
    ['S', 198.6, Y4, 'crouch+inspect', -1, 'Machinist\'s mate, A-gang', 'Working on a pump that is tagged out: the isolation valve carries a red DANGER tag, signed by the watch officer.', { minPx: 0 }]
  ]);
  S.fx({ z: 2, name: 'reactor glow', bbox: [138, N.IB, 208, N.D4], minPx: 2 }, function (g, t) { var a = 0.18 + 0.12 * sin(t * TAU / 6); [138 + 7 - 2.6, 194 + 7 + 2.6].forEach(function (cx) { g.rrect(cx - 0.85, YH + 1.5, 1.7, 3.4, 0.6, { fill: '#fff2c0', alpha: a }); }); });
  S.mid({ z: 6, name: 'reactor loop flow', bbox: [138, N.IB, 208, N.D4], minPx: 4 }, function (g) { [[138, 1], [194, -1]].forEach(function (r) { var x0 = r[0], m = r[1], cx = x0 + 7 - m * 2.6, sx = x0 + 7 + m * 2.4, px = x0 + 7 + m * 0.2, y0 = YH + 0.5;
      K.pipeFlow(g, [[cx + m * 1.25, y0 + 3.8], [sx - m * 1.0, y0 + 3.8]], { speed: 2, color: '#ffd0b0' }); K.pipeFlow(g, [[sx - m * 1.0, y0 + 1.0], [px + m * 0.9, y0 + 1.0], [px + m * 0.9, y0 + 0.2], [cx + m * 1.25, y0 + 0.2]], { speed: 2, color: '#c8c0f0' });
      K.pipeFlow(g, [[sx, y0 + 6.2], [sx, N.D4 - 1.3], [x0 + 7 + m * 7.2, N.D4 - 1.3]], { speed: 3, color: '#ffffff' }); K.pipeFlow(g, [[x0 + 7 + m * 7.2, y0 + 0.9], [sx + m * 1.0, y0 + 0.9]], { speed: 1.5, color: '#bfe1ee' }); }); });

  /* ======================= MAIN MACHINERY ROOMS ======================= */
  // d = x offset of the room's left edge; v = variant (0 = No.1, 1 = No.2); m = side the steam arrives from
  function mmr(g, x0, v) { var hp = x0 + 8, lp = x0 + 13.5, rg = x0 + 21, tb = x0 + 25, sy = v ? -6.3 : -6.1, i, inlet = v ? x0 + 28 : x0;
    grating(g, x0 + 0.3, x0 + 27.7, GR[2]); grating(g, x0 + 0.3, x0 + 5.5, GR[1]); grating(g, x0 + 24.5, x0 + 27.7, GR[1]); grating(g, x0 + 0.3, x0 + 6.5, GR[0]); grating(g, x0 + 18, x0 + 27.7, GR[0]);
    N.ladderWell(g, x0 + 1.2, GR[0], GR[1], 1); N.ladderWell(g, x0 + 2.4, GR[1], GR[2], 1); N.ladderWell(g, x0 + 26.4, GR[0], GR[1], -1); N.ladderWell(g, x0 + 25.4, GR[2], N.D4, -1);
    g.rect(x0, YH, 28, 0.25, C.deckRed); g.rect(x0 + 3, YH, 22, 0.12, { fill: '#2a2a20', alpha: 0.5 });
    // main steam line from the reactor compartment to the throttle
    lag(g, [[inlet, -2.0], [x0 + 3.5, -2.0], [x0 + 3.5, -4.6], [hp - 1.3, -4.6]], 0.6);
    g.circle(x0 + 3.5, -1.4, 0.45, { stroke: v ? '#c0282d' : '#59636e', lwWorld: 0.09 }); g.line(x0 + 3.05, -1.4, x0 + 3.95, -1.4, { stroke: '#59636e', lw: 'fine' });
    g.rect(x0 + 2.0, GR[2], 3.0, 1.6, F('#e8e8e0')); N.gaugeRow(g, x0 + 2.2, GR[2] + 1.35, 10, 0.1, 30 + v); N.gaugeRow(g, x0 + 2.2, GR[2] + 1.0, 10, 0.1, 40 + v); N.gaugeRow(g, x0 + 2.2, GR[2] + 0.65, 10, 0.1, 50 + v);
    // HP turbine, crossover, LP turbine, condenser
    g.rrect(hp - 1.25, sy - 1.1, 2.5, 2.2, 0.5, F('#8a939a', 'obj')); g.rrect(lp - 2.0, sy - 1.6, 4.0, 3.2, 0.7, F('#7d878c', 'obj'));
    lag(g, [[hp, sy + 1.1], [hp, sy + 2.0], [lp, sy + 2.0], [lp, sy + 1.6]], 0.45);
    g.rect(lp - 2.5, N.IB + 0.2, 5.0, 2.3, F('#6f8a8a', 'obj')); if (g.px > 8) for (i = 0; i < 7; i++) g.line(lp - 2.3 + i * 0.7, N.IB + 0.4, lp - 2.3 + i * 0.7, N.IB + 2.3, { stroke: '#4a6a6a', lw: 'hair' });
    K.pipe(g, [[lp - 2.5, N.IB + 1.0], [lp - 3.2, N.IB + 1.0], [lp - 3.2, N.KEEL + 0.1]], 0.9, { color: C.sw }); K.pipe(g, [[lp + 2.5, N.IB + 1.6], [lp + 3.0, N.IB + 1.6], [lp + 3.0, N.KEEL + 0.1]], 0.9, { color: C.sw });
    // reduction gear case with cutaway window, thrust bearing
    g.rrect(rg - 2.5, sy - 2.25, 5.0, 4.5, 0.4, F('#6a7480', 'obj')); g.rect(rg - 2.5, sy - 2.25, 5.0, 0.3, '#59636e');
    g.rect(tb - 0.7, sy - 0.9, 1.4, 1.8, F('#59636e')); g.rect(tb - 0.9, N.IB + 0.25, 1.8, sy - 0.9 - N.IB - 0.25, F('#4a535c', 'hair'));
    // feed pump, condensate pump, SSTGs and switchboard on the upper level, EOS booth
    K.pump(g, x0 + 4, N.IB + 0.9, 0.55, {}); K.motor(g, x0 + 4.7, N.IB + 0.3, 1.2, 1.1, { color: '#4f7f9a' }); K.pipe(g, [[x0 + 3.4, N.IB + 0.9], [x0 + 0.2, N.IB + 0.9]], 0.3, { color: C.feed });
    for (i = 0; i < 2; i++) { var sg = x0 + 6.3 + i * 6.2; g.rect(sg, GR[2], 5.6, 0.25, F('#3a3f48')); g.rrect(sg + 0.2, GR[2] + 0.25, 1.8, 1.3, 0.3, F('#8a939a')); g.rect(sg + 2.0, GR[2] + 0.3, 1.2, 1.0, F('#6a7480')); g.rrect(sg + 3.2, GR[2] + 0.25, 2.2, 1.5, 0.2, F('#4f7f9a')); }
    for (i = 0; i < 5; i++) g.rect(x0 + 6.3 + i * 1.6, N.D4 - 0.35, 1.5, 0.25, F('#c9ced2', 'hair'));
    g.rect(x0 + 19, GR[2], 8, 2.0, F('#b9c2c4')); g.rect(x0 + 19.2, GR[2] + 0.9, 7.6, 0.95, '#cfe6ee'); N.consoles(g, x0 + 19.5, 3, 2.5, GR[2], { kinds: ['lines', 'graph', 'text'], seed: 80 + v, w: 1.0 });
    if (v) { g.rect(tb + 1.0, sy - 2.1, 1.2, 1.0, F('#59636e')); g.rect(tb + 1.05, sy - 1.0, 1.1, 0.35, F('#e8cf3a', 'hair')); K.table(g, x0 + 18.5, GR[0], 2.2, { items: 'tools' }); lag(g, [[x0 + 12, N.D4 - 0.4], [x0 + 12, N.D4 + 0.5]], 0.35); }
    else { g.rrect(x0 + 5.0, N.D4 - 1.7, 3.0, 1.0, 0.5, F('#c9ced2')); }
    N.fireStn(g, x0 + 18.4, GR[2]);
  }
  S.back({ z: -60, name: 'engine room 1', bbox: [152, N.KEEL, 180, N.D4] }, function (g) { mmr(g, 152, 0); });
  S.back({ z: -60, name: 'engine room 2', bbox: [208, N.KEEL, 236, N.D4] }, function (g) { mmr(g, 208, 1); });
  // close-zoom machinery detail: split-casing flanges and bolts, lagging bands, nameplates, condenser tube sheet, gear-case covers
  function mmrDetail(g, x0, v) { var sy = v ? -6.3 : -6.1, rg = x0 + 21, hp = x0 + 8, lp = x0 + 13.5, tb = x0 + 25, i, b = [];
    function bolts(xa, xb, y, step) { b.length = 0; for (var x = xa; x <= xb; x += step) b.push(x, y); g.dots(b, 0.035, '#30343c'); }
    // HP and LP turbines: horizontal joint flange with a bolt row, lifting lugs, nameplate
    g.rect(hp - 1.25, sy - 0.06, 2.5, 0.12, F('#9aa3a8', 'hair')); bolts(hp - 1.1, hp + 1.1, sy, 0.18); g.rect(hp - 0.45, sy + 0.45, 0.9, 0.32, F('#d8c48a', 'hair')); g.text('HP', hp, sy + 0.61, { size: 0.16, fill: '#30343c', font: 'mono', minPx: 4 });
    g.rect(lp - 2.0, sy - 0.07, 4.0, 0.14, F('#8f999e', 'hair')); bolts(lp - 1.85, lp + 1.85, sy, 0.18); g.rect(lp - 0.55, sy + 0.7, 1.1, 0.36, F('#d8c48a', 'hair')); g.text('LP', lp, sy + 0.88, { size: 0.18, fill: '#30343c', font: 'mono', minPx: 4 });
    [hp - 0.9, hp + 0.9, lp - 1.5, lp + 1.5].forEach(function (x) { g.rect(x - 0.08, (x < lp - 2 ? sy + 1.1 : sy + 1.6) - 0.02, 0.16, 0.2, F('#6a7480', 'hair')); });
    g.text('ROTOR TURNING - KEEP CLEAR', lp, sy + 2.45, { size: 0.12, fill: '#c0282d', font: 'mono', minPx: 4 });
    // condenser: waterbox end with bolt circle and the tube-sheet seen through an inspection cover
    g.rect(lp + 2.3, N.IB + 0.35, 0.25, 2.0, F('#59736f', 'hair')); bolts(lp + 2.42, lp + 2.42, N.IB + 0.5, 1); for (i = 0; i < 9; i++) g.circle(lp + 2.42, N.IB + 0.5 + i * 0.22, 0.03, '#30343c');
    g.rrect(lp - 1.3, N.IB + 0.7, 2.0, 1.2, 0.2, F('#8fb0ab', 'hair')); for (i = 0; i < 24; i++) g.circle(lp - 1.15 + (i % 8) * 0.24 + ((i / 8 | 0) % 2) * 0.12, N.IB + 0.95 + (i / 8 | 0) * 0.33, 0.07, { stroke: '#3f5f5a', lw: 'hair' });
    // reduction gear case: inspection covers, oil sight glasses, lube-oil temperature gauges
    [[rg - 2.0, sy + 1.2], [rg + 0.6, sy + 1.2]].forEach(function (c) { g.rrect(c[0], c[1], 1.4, 0.7, 0.1, F('#7d8792', 'hair')); bolts(c[0] + 0.1, c[0] + 1.3, c[1] + 0.07, 0.2); bolts(c[0] + 0.1, c[0] + 1.3, c[1] + 0.63, 0.2); });
    g.rect(rg + 2.1, sy - 1.5, 0.18, 0.6, F('#d9b13a', 'hair')); g.rect(rg + 2.13, sy - 1.5, 0.12, 0.35, '#b98a2a'); N.gaugeRow(g, rg - 1.8, sy - 1.85, 4, 0.09, 70 + v);
    g.text('MAIN REDUCTION GEAR', rg, sy + 2.05, { size: 0.12, fill: '#e8e6d8', font: 'mono', minPx: 4 });
    // thrust bearing: bearing-temperature dial, shaft revolution counter
    g.circle(tb, sy + 1.25, 0.16, F('#f3f1e4', 'hair')); g.rect(tb - 0.4, sy + 1.55, 0.8, 0.22, F('#1c2430', 'hair')); g.text('036', tb, sy + 1.66, { size: 0.12, fill: '#ffbf3a', font: 'mono', minPx: 4 });
    // valve tags, deck-plate tread and a drip tray with a rag
    [[x0 + 3.5, -3.2], [hp - 1.3, -4.3], [x0 + 3.5, -2.4]].forEach(function (p, k) { g.rect(p[0] + 0.32, p[1] - 0.1, 0.22, 0.14, k % 2 ? '#e8cf3a' : '#e8e6d8'); g.line(p[0] + 0.32, p[1] - 0.03, p[0] + 0.2, p[1], { stroke: INK, lw: 'hair' }); });
    g.rect(x0 + 9.4, N.IB + 0.12, 1.4, 0.08, '#59636e'); g.rect(x0 + 9.8, N.IB + 0.2, 0.4, 0.06, '#c9b58a');
  }
  S.back({ z: -59, name: 'engine room 1 close detail', bbox: [152, N.KEEL, 180, N.D4], minPx: 30 }, function (g) { mmrDetail(g, 152, 0); });
  S.back({ z: -59, name: 'engine room 2 close detail', bbox: [208, N.KEEL, 236, N.D4], minPx: 30 }, function (g) { mmrDetail(g, 208, 1); });
  // moving parts: bull gear and pinions, turbine rotors, condensate/feed flow, shaft rotation
  S.mid({ z: 8, name: 'turbines + gears', bbox: [152, N.IB, 236, N.D4], minPx: 3 }, function (g, t) { var a = N.shaftA();
    [[152, 0], [208, 1]].forEach(function (r) { var x0 = r[0], sy = r[1] ? -6.3 : -6.1, rg = x0 + 21, hp = x0 + 8, lp = x0 + 13.5;
      if (!r[1]) { g.circle(rg, sy, 1.85, '#3a424c'); K.gear(g, rg, sy, 1.8, 48, a, { color: '#b8a060' }); var p = K.meshPos(rg, sy, 1.8, 48, 12, -2.3); K.gear(g, p.x, p.y, p.r, 12, K.meshAngle(a, 48, 12, -2.3), { color: '#c9ced2' }); var p2 = K.meshPos(rg, sy, 1.8, 48, 12, 0.8); K.gear(g, p2.x, p2.y, p2.r, 12, K.meshAngle(a, 48, 12, 0.8), { color: '#c9ced2' }); }
      else if (g.px > 10) { g.text('SHAFT TURNING', rg, sy + 1.4, { size: 0.22, fill: '#e8cf3a', font: 'mono' }); }
      if (g.px > 6) { var s = (t * 25) % 0.6; for (var k = -1; k < 2; k++) { g.line(hp - 1.0 + s + k * 0.6, sy - 0.7, hp - 1.0 + s + k * 0.6, sy + 0.7, { stroke: '#c9ced2', lw: 'hair' }); g.line(lp - 1.6 + s * 1.5 + (k + 1) * 0.9, sy - 1.2, lp - 1.6 + s * 1.5 + (k + 1) * 0.9, sy + 1.2, { stroke: '#a9b0b3', lw: 'hair' }); } }
      K.pipeFlow(g, [[x0, -2.0], [x0 + 3.5, -2.0], [x0 + 3.5, -4.6], [hp - 1.3, -4.6]], { speed: 4, color: '#ffffff' }); K.pipeFlow(g, [[x0 + 3.4, N.IB + 0.9], [x0 + 0.2, N.IB + 0.9]], { speed: -1.2, color: '#bfe1ee' }); });
    // the throttleman's wheel turns a little as he follows engine orders
    var w = 0.3 * sin(t * 0.21); K.valve(g, 155.5, -1.4, 0.45, { angle: w }); K.valve(g, 211.5, -1.4, 0.45, { angle: -w });
  });

  /* ======================= Z33 AUXILIARY MACHINERY ======================= */
  S.back({ z: -60, name: 'auxiliary machinery', bbox: [180, N.IB, 194, N.D4] }, function (g) { var i;
    grating(g, 180.3, 193.7, GR[2]); grating(g, 180.3, 186, GR[1]); N.ladderWell(g, 192.4, GR[2], N.D4, -1); N.ladderWell(g, 181, GR[1], GR[2], 1); N.ladderWell(g, 185.2, N.IB, GR[1], -1);
    g.rect(180, YH, 14, 0.2, C.deckRed);
    // two flash evaporators with stage sight-glasses
    [[181, GR[1]], [187.7, GR[2]]].forEach(function (e) { g.rrect(e[0], e[1] + 0.2, 4.5, 2.0, 1.0, F('#c9ced2', 'obj')); for (i = 0; i < 4; i++) g.circle(e[0] + 0.9 + i * 0.9, e[1] + 1.2, 0.17, F('#9cc7d6', 'hair')); });
    // chill-water compressor, air compressors and flasks
    g.rrect(186.6, -9.2, 3.0, 1.6, 0.4, F('#7fb7c8')); g.rrect(186.8, -7.6, 2.6, 0.9, 0.4, F('#6aa4b8', 'hair')); K.pipe(g, [[188, -6.7], [188, -5.4], [193.8, -5.4]], 0.25, { color: C.chill });
    for (i = 0; i < 5; i++) g.rrect(190.2 + i * 0.7, -9.3, 0.55, 2.0, 0.27, F('#d8d4c2', 'hair')); K.motor(g, 181, YH + 0.2, 1.6, 1.2, { color: '#4f7f9a' });
    g.rect(192.0, GR[2] + 0.9, 1.6, 1.0, F('#e8e8e0', 'hair')); if (g.px > 10) for (i = 0; i < 6; i++) g.circle(192.25 + (i % 3) * 0.5, GR[2] + 1.2 + ((i / 3) | 0) * 0.4, 0.08, i === 4 ? '#e23a2a' : '#2fa84f');
  });

  /* ======================= SHAFTS, STEERING GEAR, PROPELLERS, RUDDER ======================= */
  S.back({ z: -55, name: 'shaft alleys + steering + aft stores', bbox: [236, N.KEEL, 326, D3] }, function (g) { var i;
    // shaft alley grating and bearings drawn with the shafts (mid); steering gear room
    g.push(); N.hullClip(g);
    g.rect(306, Y4, 20, 0.15, F('#4a535c')); [308.0, 314.4].forEach(function (x) { g.rect(x - 0.6, Y4 + 0.15, 1.2, 0.6, F('#3a6aa8')); g.rect(x - 0.4, Y4 + 0.75, 0.8, 0.6, F('#4f7f9a', 'hair')); });
    g.circle(318.5, Y4 + 1.6, 0.7, F('#e8d9a0', 'obj')); g.arc(318.5, Y4 + 1.6, 0.55, PI * 0.15, PI * 0.85, { stroke: INK, lw: 'hair' }); g.rect(319.6, Y4, 0.6, 1.0, F('#59636e')); g.circle(319.9, Y4 + 1.15, 0.22, { stroke: '#30343c', lw: 'fine' });
    // steering gear room fit-out: overhead hydraulic headers + cable trays, oil header tank, trick wheel, sound-powered phone, ram foundation
    [1.75, 1.92, 2.06].forEach(function (py, k) { K.pipe(g, [[306.3, py], [325.5, py]], 0.1, { color: ['#c9a83a', '#7d878c', C.fire][k] }); }); g.rect(306.3, 2.12, 19.2, 0.06, F('#8a939a', 'hair'));
    for (i = 0; i < 6; i++) { var hx = 307.5 + i * 3.1; g.line(hx, 1.7, hx, 2.12, { stroke: '#59636e', lw: 'hair' }); }
    K.pipe(g, [[308.0, Y4 + 1.35], [308.0, 1.75]], 0.09, { color: '#c9a83a' }); K.pipe(g, [[314.4, Y4 + 1.35], [314.4, 1.75]], 0.09, { color: '#c9a83a' });
    g.rrect(321.2, Y4 + 1.4, 1.6, 0.75, 0.2, F('#c9a83a', 'fine')); if (g.px > 14) { g.rect(321.4, Y4 + 1.5, 0.12, 0.55, '#f6eef0'); g.rect(321.4, Y4 + 1.5, 0.12, 0.3, '#d9a400'); } g.rect(321.5, Y4, 0.15, 1.4, '#59636e'); g.rect(322.5, Y4, 0.15, 1.4, '#59636e');   // header tank
    g.rect(306.8, Y4 + 0.15, 9.0, 0.18, F('#59636e', 'hair'));                                                                              // ram foundation
    g.rect(312.2, Y4, 0.18, 1.0, F('#59636e')); XS.kit.wheel(g, 312.29, Y4 + 1.15, 0.28, 0, { spokes: 6, color: 'brass' });                  // trick wheel (local steering)
    g.rect(316.6, Y4 + 1.1, 0.32, 0.45, F('#3a4656', 'hair')); g.line(316.75, Y4 + 1.05, 316.75, Y4 + 0.7, { stroke: '#30343c', lw: 'hair' }); // sound-powered phone
    if (g.px > 20) { N.gaugeRow(g, 309.6, Y4 + 1.25, 3, 0.09, 81); N.gaugeRow(g, 315.8, Y4 + 1.25, 2, 0.09, 82); g.text('RUDDER ANGLE', 318.5, Y4 + 2.42, { size: 0.09, fill: '#30343c', weight: 700 }); }
    K.shelf(g, 292.6, Y4, 3.4, 2.2, { rows: 4, goods: 'parts' }); K.shelf(g, 296.4, Y4, 3.4, 2.2, { rows: 3, goods: 'sacks' }); for (i = 0; i < 6; i++) g.ellipse(301 + (i % 3) * 0.75, Y4 + 0.2 + ((i / 3) | 0) * 0.35, 0.36, 0.17, F('#3a3f48', 'hair'));
    g.pop();
  });
  N.rudA = function (t) { return 0.08 * sin(t * 0.09) + 0.05 * sin(t * 0.23); };
  S.mid({ z: 6, name: 'shafts', bbox: [173, -11.5, 306, -4], minPx: 2 }, function (g, t) { var a = N.shaftA(), i;
    N.SHAFT.forEach(function (s, k) { var x0 = s.gx + 4, x1 = s.px - 0.5, y0 = N.shaftY(k, x0), y1 = N.shaftY(k, x1);
      // No.1 passes reactor 2 and engine room 2 "beyond" the cut: lighter
      if (k === 0) { g.line(194, N.shaftY(0, 194), 236, N.shaftY(0, 236), { stroke: '#a9b0b3', lwWorld: 0.55, alpha: 0.55 }); g.line(x0, y0, 194, N.shaftY(0, 194), { stroke: '#8a939a', lwWorld: 0.6, minLw: 1.4 }); g.line(236, N.shaftY(0, 236), x1, y1, { stroke: '#8a939a', lwWorld: 0.6, minLw: 1.4 }); }
      else g.line(x0, y0, x1, y1, { stroke: '#8a939a', lwWorld: 0.6, minLw: 1.4 });
      if (g.px > 6) { var ph = ((a / TAU) * 3) % 1; for (var x = Math.max(x0, g.visX0(x0)) - ((x0 + ph * 1.5) % 1.5); x < Math.min(x1, g.visX1(x1)); x += 1.5) { if (x < x0 || (k === 0 && x > 194 && x < 236)) continue; var y = N.shaftY(k, x); g.line(x, y + 0.27, x + 0.5, y - 0.27, { stroke: '#dfe3e3', lw: 'fine' }); } }
      for (var b = x0 + 6; b < x1 - 10; b += 8) { if (k === 0 && b > 192 && b < 238) continue; if (b > 270) break; var by = N.shaftY(k, b); g.rect(b - 0.5, by - 0.45, 1.0, 0.9, F('#59636e', 'hair')); var fy = Math.max(N.bottomY(b), N.IB); if (fy < by - 0.6) g.rect(b - 0.35, fy, 0.7, by - 0.45 - fy, '#4a535c'); }
      for (var c = x0 + 9; c < x1; c += 9) { if (k === 0 && c > 194 && c < 236) continue; var cy = N.shaftY(k, c); g.rect(c - 0.12, cy - 0.42, 0.24, 0.84, '#6a7480'); } });
    // struts (V-strut shown as two arms)
    [[284, 0], [294, 0], [302, 1]].forEach(function (st) { var x = st[0], y = N.shaftY(st[1], x), hy = N.bottomY(x); g.line(x, y, x - 1.6, hy + 0.2, { stroke: '#7d878c', lwWorld: 0.35, minLw: 1 }); if (x !== 284) g.line(x, y, x + 1.6, hy + 0.2, { stroke: '#6a7480', lwWorld: 0.3, minLw: 1 }); g.circle(x, y, 0.5, F('#6a7480', 'hair')); if (g.px > 8) g.rect(x - 0.9, (y + hy) / 2, 0.4, 0.25, '#d8dcd6'); });
  });
  function prop(g, cx, cy, a, far) { var R = N.PROPR, i, bl = [];
    for (i = 0; i < 5; i++) { var b = a + i * TAU / 5; bl.push([b, cos(b)]); } bl.sort(function (p, q) { return p[1] - q[1]; });
    bl.forEach(function (p) { var b = p[0], ty = cy + R * sin(b), w = 0.35 + 0.9 * Math.abs(cos(b)), dk = p[1] < 0; var col = XS.col.mix(dk ? '#8a6a30' : '#b5893c', '#cfe0ea', far);
      g.path(function (c) { c.moveTo(cx - 0.3, cy); c.quadraticCurveTo(cx - w, (cy + ty) / 2, cx - w * 0.3, ty); c.quadraticCurveTo(cx + w * 0.6, ty - 0.1 * sin(b), cx + w * 0.5, (cy + ty) / 2); c.lineTo(cx + 0.3, cy); c.closePath(); }, { fill: col, stroke: INK, lw: 'hair' }); });
    g.rrect(cx - 0.6, cy - 0.55, 1.2, 1.1, 0.4, F('#a88438')); g.poly([cx + 0.6, cy + 0.5, cx + 1.6, cy, cx + 0.6, cy - 0.5], F('#9a7a34', 'hair')); }
  S.mid({ z: 7, name: 'propellers + rudder', bbox: [288, -11.5, 320, -1], minPx: 1 }, function (g, t) { var a = S.state.prop;
    prop(g, N.SHAFT[0].px, N.SHAFT[0].py, a, 0.12); prop(g, N.SHAFT[1].px, N.SHAFT[1].py, a + 0.7, 0);
    // rudder: semi-balanced spade, apparent length shrinks with helm angle
    var R = N.RUD, ra = N.rudA(t), L = (R.x1 - R.x0) * (0.75 + 0.25 * cos(ra * 6)), st = R.stock, f = (st - R.x0) / (R.x1 - R.x0);
    g.line(st, -1.6, st, 0.4, { stroke: '#6a7480', lwWorld: 0.9, minLw: 2 });
    g.poly([st - L * f, -1.7, st + L * (1 - f), -1.6, st + L * (1 - f) - 0.4, R.bot, st - L * f + 0.3, R.bot + 0.3], F('#7d878c', 'obj')); if (g.px > 6) { g.line(st, -1.7, st, R.bot + 0.2, { stroke: '#59636e', lw: 'hair' }); g.rect(st + 1.5, -6, 0.5, 0.3, '#d8dcd6'); }
    // prop wash bubbles
    if (g.px > 3) for (var i = 0; i < 18; i++) { var u = XS.loop(t * 0.8 + i * 0.37, 3), bx = 299 + u * 40 + (i % 2) * 8, by = -7 + 3.2 * sin(i * 2.3) * (0.4 + u); g.circle(bx, by, 0.12 + 0.15 * u, { fill: '#e8f6f8', alpha: 0.55 * (1 - u) }); }
  });
  // steering gear: rams and tiller follow the rudder
  S.mid({ z: 6, name: 'steering gear rams', bbox: [306, -0.4, 326, 2.4], minPx: 4 }, function (g, t) { var ra = N.rudA(t), st = N.RUD.stock, d = ra * 4, y = Y4 + 0.55;
    g.rect(st - 0.45, Y4, 0.9, 0.9, F('#59636e')); g.rect(st - 1.6 + d, y - 0.12, 3.2, 0.24, F('#8a939a', 'hair'));
    // the second pair of rams sits beyond (paler, a little higher): four rams on the tiller
    g.alpha(0.55); K.cylinder(g, st - 4.6, y + 0.42, 3.0, 0.36, { angle: 0, piston: 0.5 + d / 3, rod: 2.6, steam: false }); K.cylinder(g, st + 4.6, y + 0.42, 3.0, 0.36, { angle: PI, piston: 0.5 - d / 3, rod: 2.6, steam: false }); g.alpha(1);
    K.cylinder(g, st - 4.6, y, 3.0, 0.4, { angle: 0, piston: 0.5 + d / 3, rod: 2.6, steam: false }); K.cylinder(g, st + 4.6, y, 3.0, 0.4, { angle: PI, piston: 0.5 - d / 3, rod: 2.6, steam: false });
    g.arc(318.5, Y4 + 1.6, 0.5, PI / 2 - 0.1, PI / 2 + 0.1, { stroke: '#30343c', lw: 'hair' }); g.line(318.5, Y4 + 1.6, 318.5 + 0.55 * sin(-ra * 4), Y4 + 1.6 + 0.55 * cos(ra * 4), { stroke: '#c0282d', lw: 'fine' }); });

  /* ======================= PEOPLE BELOW ======================= */
  N.crew([
    // Z28
    ['S', 33.0, Y4, 'carryStand', 1, 'Storekeeper', 'Breaking out flour for the bakery.'], ['S', 41.0, Y4, 'write', 1, 'Supply clerk', 'Counting cases against the inventory.'],
    ['S', 49.5, Y5, 'write', 1, 'Storekeeper', 'In a parka in the freezer, breath fogging over the clipboard.', { costume: N.cos('S', 601, { top: '#2f4f86', hat: 'hood' }) }], ['S', 54.3, Y6, 'write', 1, 'Electrician', 'Logging the idle emergency diesel generator.'],
    ['E', 38.5, YH, 'inspect', 1, 'Machinist\'s mate', 'Checking the fire pump\'s seawater suction pressure.'], ['E', 43.0, YH, 'turn', -1, 'Machinist\'s mate'],
    // Z29 forward magazines
    ['R', 77.2, Y5, 'reach', 1, 'Aviation ordnanceman', 'Fitting a tail kit to a 500-lb bomb body on the assembly table.'], ['R', 79.0, Y5, 'turn', 1, 'Aviation ordnanceman', 'Fitting the guidance kit.'], ['R', 81.0, Y5, 'crouch+inspect', -1, 'Aviation ordnanceman', 'Installing the fuze last of all.'],
    ['R', 88.0, Y5, 'push', 1, 'Aviation ordnanceman', 'Pushing the loaded skid toward the weapons elevator.'], ['R', 89.2, Y5, 'push', 1, 'Aviation ordnanceman'], ['R', 86.6, Y5 + 0.0, 'lever', -1, 'Elevator operator', 'Runs the lower-stage weapons elevator.'],
    ['R', 66.0, Y5, 'lever', 1, 'Hoist operator', 'Walking the bi-rail hoist over the bomb stacks.'], ['R', 68.4, Y5, 'reach', -1, 'Aviation ordnanceman'], ['K', 92.4, Y5, 'inspect', -1, 'Ordnance officer ("Gunner")', 'Signs for every weapon that leaves the magazine.'], ['W', 74.0, Y5, 'stand', 1, 'Safety observer'],
    ['R', 84.0, Y6, 'inspect', 1, 'Magazine sprinkler watch', 'Hand near the sprinkler valve; temperatures logged every hour.'], ['R', 93.6, YH, 'inspect', 1, 'Aviation ordnanceman', 'Checking a helicopter torpedo in its cradle.'],
    ['R', 63.0, Y4, 'kneel+hammer', 1, 'Aviation ordnanceman', 'Servicing a bomb rack in the weapons shop.'], ['R', 92.0, Y4, 'inspect', -1, 'Aviation ordnanceman'],
    // Z30b JP-5
    ['P', 113.6, Y5, 'inspect', 1, 'Aviation boatswain\'s mate (fuels)', 'Holding a sample bottle to the light: "clear and bright" or it does not go to the deck.'], ['P', 117.6, Y5, 'turn', 1, 'Aviation fuels'], ['P', 126.5, Y5, 'turn', -1, 'Aviation fuels', 'Lining up valves on the purple-banded manifold.'], ['K', 131.0, Y5, 'write', 1, 'Fuels chief'],
    // MMR1
    ['E', 156.4, GR[2], 'turn', -1, 'Throttleman', 'Answers engine orders from the bridge by opening or closing the main throttle.'], ['E', 158.0, GR[2], 'write', 1, 'Upper-level watch', 'Taking readings for the hourly log.'],
    ['E', 175.5, GR[0], 'crouch+inspect', -1, 'Lower-level watch', 'Feeling a bearing with the back of the hand: too hot to hold is too hot.'], ['E', 162.0, GR[2], 'inspect', 1, 'Generator watch'], ['E', 168.4, GR[2], 'inspect', -1, 'Generator watch'],
    ['E', 172.0, GR[2], 'sit+type', -1, 'Engineering officer of the watch', 'In the enclosed operating station, the plant\'s control desk.'], ['E', 174.5, GR[2], 'sit+type', -1, 'Electrical operator'], ['E', 177.0, GR[2], 'sit+type', -1, 'Propulsion operator'],
    ['E', 155.2, GR[0], 'reach', 1, 'Oil king', 'Drawing a lube-oil sample.'], ['E', 157.0, GR[0], 'turn', 1, 'Machinist\'s mate', 'Changing a strainer basket.'], ['E', 178.6, GR[1], 'walk', -1, 'Messenger'],
    // Z33
    ['E', 183.0, GR[2], 'inspect', 1, 'Machinist\'s mate', 'Watching the brine flash in the evaporator sight-glasses.'], ['E', 193.2, GR[2] + 0, 'write', -1, 'Machinist\'s mate', 'Logging the evaporator stage pressures.'], ['E', 187.4, YH, 'inspect', 1, 'Chill-water watch'], ['E', 183.6, YH, 'crouch+inspect', 1, 'Shaft-alley patrol', 'Temperature gun on the line-shaft bearing.'], ['S', 191.5, YH, 'reach', 1, 'Fireman', 'Painting pipe valve handles.'],
    // MMR2
    ['E', 212.4, GR[2], 'turn', 1, 'Throttleman'], ['E', 214.6, GR[2], 'write', -1, 'Upper-level watch'], ['E', 228.0, GR[2], 'sit+type', -1, 'Engineering officer of the watch', 'A plastic plant taped to the console; the coffee pot never cold.'], ['E', 230.5, GR[2], 'sit+type', -1, 'Propulsion operator'],
    ['E', 233.4, GR[2], 'drink', -1, 'Machinist\'s mate'], ['E', 227.0, GR[0], 'hammer', 1, 'Machinist\'s mate', 'At the workbench vice.'], ['E', 231.0, GR[0], 'inspect', 1, 'Lower-level watch'], ['E', 216.0, N.IB + 0.07, 'crouch+inspect', 1, 'Bilge watch'],
    // aft magazines, JP-5, shaft alleys, steering
    ['R', 248.5, Y5, 'reach', 1, 'Aviation ordnanceman'], ['R', 251.0, Y5, 'turn', 1, 'Aviation ordnanceman'], ['R', 253.5, Y5, 'reach', -1, 'Aviation ordnanceman'], ['R', 245.0, Y5, 'lever', 1, 'Elevator operator'], ['R', 250.0, Y4, 'inspect', 1, 'Aviation ordnanceman'], ['K', 258.0, Y4, 'write', 1, 'Ordnance chief'],
    ['P', 267.0, Y4, 'turn', 1, 'Aviation fuels'], ['P', 275.5, Y4, 'inspect', -1, 'Aviation fuels'], ['E', 272.0, Y6, 'inspect', 1, 'Shaft-seal watch', 'Checking the stern tube seal for leaks.'],
    ['E', 313.0, Y4, 'steer', 1, 'After-steering helmsman', 'Stands by the emergency helm: if the bridge loses steering, the ship is steered from here.'], ['E', 316.6, Y4, 'phone', -1, 'After-steering phone talker'], ['E', 309.5, Y4, 'inspect', 1, 'Steering gear watch'],
    ['S', 297.8, Y4, 'reach', 1, 'Storekeeper']
  ]);

  /* ======================= r4: rooms the critic found bare at close zoom ======================= */
  S.back({ z: -40, name: 'r4 fo\'c\'sle wall', bbox: [9, 10.8, 46, 16.1], minPx: 5 }, function (g) { var FY0 = N.L01 + 0.07, i;
    K.pipe(g, [[9.5, 15.55], [45.8, 15.55]], 0.22, { color: 'steel' }); K.pipe(g, [[9.5, 15.2], [45.8, 15.2]], 0.14, { color: C.fire });              // deck drains + fire main overhead
    [14.6, 18.2].forEach(function (x) { g.rect(x - 0.9, 12.75, 0.12, 1.7, F('#59636e', 'hair')); g.rect(x + 0.78, 12.75, 0.12, 1.7, F('#59636e', 'hair'));   // mooring-line reels on wall brackets
      g.circle(x, 13.6, 0.78, F('#c8a86a', 'fine')); for (var r = 0.25; r < 0.75; r += 0.12) g.circle(x, 13.6, r, { stroke: '#8a6a3a', lw: 'hair' }); g.circle(x, 13.6, 0.16, F('#59636e', 'hair')); });
    [28.6, 39.4].forEach(function (x) { g.rect(x - 0.45, 12.6, 0.9, 1.2, F('#c0282d', 'hair')); g.circle(x, 13.25, 0.38, F('#e8e2cc', 'hair')); g.circle(x, 13.25, 0.18, { stroke: '#b02a20', lw: 'fine' });   // fire hose racks
      if (g.px > 12) g.text('FIRE HOSE', x, 12.72, { size: 0.09, fill: '#f4f4ee', weight: 700, minPx: 4 }); });
    g.rect(20.6, FY0, 1.8, 2.0, F('#8f9a9e')); g.rect(20.6, FY0, 0.9, 2.0, { stroke: INK, lw: 'hair' }); if (g.px > 10) { g.text("BOATSWAIN'S", 21.5, FY0 + 1.6, { size: 0.11, fill: '#f4f4ee', weight: 700, minPx: 4 }); g.text('LOCKER', 21.5, FY0 + 1.42, { size: 0.11, fill: '#f4f4ee', weight: 700, minPx: 4 }); }
    for (i = 0; i < 6; i++) { g.rect(35.0 + i * 0.42, 12.7, 0.34, 0.6, F('#e0762a', 'hair')); } g.rect(34.9, 13.3, 2.6, 0.06, '#59636e');                  // life-jacket rack
    g.rect(43.0, 14.2, 1.7, 0.42, F('#f4f4ee', 'hair')); if (g.px > 10) g.text('PAINT LOCKER →', 43.85, 14.41, { size: 0.12, fill: '#b02a20', weight: 700, minPx: 4 });
    g.rect(10.6, 13.8, 1.1, 0.5, F('#f0c419', 'hair')); if (g.px > 12) g.text('STAND CLEAR', 11.15, 14.05, { size: 0.08, fill: '#1c1c1c', weight: 700, minPx: 4 });
  });
  S.back({ z: -61, name: 'r4 bay wall GSE racks', bbox: [131, 8, 146, 10], minPx: 5 }, function (g) { var y = N.HD + 0.07, i;   // behind the parked El 2 jet
    for (i = 0; i < 5; i++) g.rect(131.6 + i * 0.5, y, 0.4, 0.3, F('#f0c419', 'hair'));                                                         // chocks
    g.rect(134.4, y, 3.4, 0.08, '#59636e'); for (i = 0; i < 4; i++) g.line(134.6 + i * 0.8, y + 0.08, 134.9 + i * 0.8, y + 1.5, { stroke: C.gse, lw: Math.max(1, g.px * 0.05) });   // tow bars standing in a rack
    for (i = 0; i < 8; i++) g.line(138.6 + i * 0.22, y + 1.6, 138.6 + i * 0.22, y + 0.5, { stroke: '#4a4f58', lw: 'fine' }); g.rect(138.4, y + 1.6, 1.9, 0.08, '#59636e');   // tie-down chains on hooks
    N.stand(g, 141.0, y, 1.6, 1.2); g.rect(143.0, y, 0.6, 0.9, F('#c0282d', 'hair')); g.rect(143.7, y, 0.6, 0.9, F('#3d9a6a', 'hair'));            // maintenance stand, oxygen + nitrogen carts
  });
  S.back({ z: -40, name: 'r4 magazine hold racks', bbox: [86, -9.5, 101, -6.1], minPx: 5 }, function (g) { var y = YH, i, k;
    g.rect(86.4, -6.5, 14.2, 0.12, F('#59636e', 'hair')); g.rect(93.2, -6.95, 0.7, 0.45, F(C.gse, 'hair')); g.line(93.55, -6.95, 93.55, -7.5, { stroke: INK, lw: 'hair' });   // hoist rail + trolley
    for (k = 0; k < 2; k++) for (i = 0; i < 3; i++) { var px = 86.8 + k * 3.2; g.rect(px, y + i * 0.62, 2.8, 0.1, F('#8a6a3a', 'hair')); N.bomb(g, px + 0.1, y + 0.36 + i * 0.62, 2.4); }   // palletised bomb bodies
    [93.6, 95.8].forEach(function (x) { g.rect(x, y + 0.2, 1.9, 0.5, F('#7d8a6a', 'hair')); g.rect(x, y + 0.75, 1.9, 0.5, F('#7d8a6a', 'hair')); g.circle(x + 0.3, y + 0.1, 0.1, F('#22262e', 'hair')); g.circle(x + 1.6, y + 0.1, 0.1, F('#22262e', 'hair')); });   // missile canisters on dollies
    for (k = 0; k < 3; k++) for (i = 0; i < 3 - (k === 2 ? 1 : 0); i++) g.rect(98.2 + i * 0.75, y + k * 0.5, 0.7, 0.48, F('#6b7044', 'hair'));      // ammunition crates
    if (g.px > 14) { g.text('20MM', 98.95, y + 0.24, { size: 0.12, fill: '#e8e2cc', font: 'mono', minPx: 4 }); g.text('AIM-9X', 94.55, y + 0.95, { size: 0.12, fill: '#e8e2cc', font: 'mono', minPx: 4 }); }
  });
  S.back({ z: -40, name: 'r4 aft store + steering flat', bbox: [306, -0.4, 331, 5.1], minPx: 5 }, function (g) { var i;
    g.push(); N.hullClip(g);
    // lazarette rope + paint store abaft the steering gear (under the 3rd deck)
    g.rect(326.1, -0.33, 4, 2.6, '#d6d3c4'); g.rect(326.1, -0.33, 0.1, 2.6, C.poche);
    for (i = 0; i < 3; i++) { g.ellipse(326.9 + i * 0.95, -0.05, 0.45, 0.25, F('#c8a86a', 'hair')); g.ellipse(326.9 + i * 0.95, 0.42, 0.42, 0.22, F('#c8a86a', 'hair')); }
    K.shelf(g, 326.6, 0.8, 2.8, 1.3, { rows: 2, goods: 'parts' });
    g.pop();
    // upper steering level / aft stores: ventilation trunk, stores racks
    K.duct(g, [[306.2, 4.65], [318, 4.65]], 0.5, { color: '#b9c2c4' }); K.duct(g, [[311.5, 4.65], [311.5, 2.5]], 0.5, { color: '#b9c2c4' });
    K.shelf(g, 306.6, N.D3 + 0.07, 4.2, 1.9, { rows: 3, goods: 'parts' }); K.shelf(g, 312.4, N.D3 + 0.07, 4.6, 1.9, { rows: 3, goods: 'sacks' });
  });
});
