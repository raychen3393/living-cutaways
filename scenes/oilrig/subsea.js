/* OILRIG part: below the cellar deck — conductors, risers, caissons, spider deck and scaffold, splash zone,
   marine growth and anodes, pile sleeves, pipelines and isolation valves, the satellite template, bell, ROVs,
   divers and sea life (dossier 2.4, 2.6, Z28, Z29, Z30, Z34). */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, M = XS.mat, C = R.C, INK = C.ink, lerp = XS.lerp, sin = Math.sin, cos = Math.cos, hash = XS.hash;

  /* ---- conductors, caissons, risers ---- */
  function vtube(g, x, y0, y1, od, band) {       // vertical tube coloured by depth, optional coloured band at the deck
    var segs = [[24.5, 9, C.redox], [9, -5, '#6b3524'], [-5, -40, R.jcol(-20)], [-40, -90, R.jcol(-65)], [-90, -141, R.jcol(-120)]], i;
    for (i = 0; i < segs.length; i++) { var a = Math.min(y1, segs[i][0]), b = Math.max(y0, segs[i][1]); if (a > b && g.vis(x - 1, b, x + 1, a)) { g.rect(x - od / 2, b, od, a - b, { fill: segs[i][2], stroke: INK, lw: 'hair' }); if (g.px * od > 3) g.shade(x + od * 0.15, b, od * 0.35, a - b, 0.2); } }
    if (band) g.rect(x - od / 2 - 0.04, 22.6, od + 0.08, 0.8, { fill: band, stroke: INK, lw: 'hair' });
  }
  S.back({ z: -27, name: 'conductors', bbox: [-8, -141, 10, 25] }, function (g) {
    R.COND.forEach(function (x, i) { vtube(g, x, -140, 24.3, 0.76); if (g.px > 14) g.text(String(i + 1), x, 17.2, { size: 0.5, fill: C.white, align: 'center', baseline: 'middle' }); });
  });
  S.back({ z: -27, name: 'caissons', bbox: [-51, -46, 47, 42] }, function (g) {
    vtube(g, -31, -15, 24, 0.9, C.fire); vtube(g, -28, -25, 24, 0.9, C.inj); vtube(g, -26.6, -25, 24, 0.9, C.inj); vtube(g, 45.5, -15, 24, 0.9, C.fire);
    vtube(g, 26, -45, 24, 1.2, C.pw); vtube(g, -50, -10, 24, 0.4); g.rect(-15.5, -12, 0.6, 54, { fill: '#7b8388', stroke: INK, lw: 'hair' });
    // intake strainers, guide clamps at +11 and -12
    [-28, -26.6].forEach(function (x) { g.rect(x - 0.6, -26.6, 1.2, 1.6, { fill: '#59645f', stroke: INK, lw: 'hair' }); });
    if (g.px > 5) [[-31, 0.9], [-28, 0.9], [-26.6, 0.9], [45.5, 0.9], [26, 1.2], [-50, 0.4], [-15.2, 0.6]].forEach(function (q) { [11, -12].forEach(function (y) { g.rect(q[0] - q[1] / 2 - 0.15, y - 0.2, q[1] + 0.3, 0.4, { fill: R.jcol(y), stroke: INK, lw: 'hair' }); }); });
  });
  var RIS = [[40.2, 50.4, 0.7, '#22262c'], [38.9, 49.1, 0.51, '#3a3d40'], [37.6, 47.8, 0.36, '#7f878c'], [36.6, 46.8, 0.25, '#7f878c']];
  S.back({ z: -27, name: 'risers', bbox: [35, -141, 53, 26] }, function (g) {
    RIS.forEach(function (r, i) {
      var yb = i < 2 ? -139 : -138, xb = lerp(r[0], r[1], (24 - yb) / 164);
      R.tube(g, r[0], 25, lerp(r[0], r[1], 15 / 164), 9, r[2], r[2], i === 0 ? '#2b2e33' : i === 1 ? '#3a3d40' : r[3]);
      R.tube(g, lerp(r[0], r[1], 15 / 164), 9, lerp(r[0], r[1], 30 / 164), -6, r[2] + 0.14, r[2] + 0.14, '#9fb5a5');                  // splash-zone sheath
      R.tube(g, lerp(r[0], r[1], 30 / 164), -6, xb, yb, r[2], r[2], XS.col.mix(r[3], R.jcol(-80), 0.55));
      if (i < 2) g.rect(r[0] - r[2] / 2 - 0.03, 23, r[2] + 0.06, 0.7, { fill: C.yellow, stroke: INK, lw: 'hair' });
      if (i >= 2) g.poly([xb - 0.2, yb, xb + 0.9, yb - 0.5, xb + 0.9, yb + 0.5], { fill: '#7f878c', stroke: INK, lw: 'hair' });          // J-tube bell-mouth facing east
    });
    // clamps to the row-4 leg every 12 m
    if (g.px > 4) for (var y = 6; y > -136; y -= 12) g.line(lerp(36.6, 46.8, (24 - y) / 164), y, R.legX(4, y), y, { stroke: INK, lw: 'obj' });
  });

  /* ---- spider deck, under-deck services, scaffold, habitat, boat landing ---- */
  S.back({ z: -26, name: 'spider deck', bbox: [-52, 5, 47, 23] }, function (g) {
    g.rect(-44.5, 11.55, 89, 0.12, { fill: C.steel, stroke: INK, lw: 'hair' });
    if (g.px > 10) { var c = g.ctx, x; c.beginPath(); for (x = -44.5; x < 44.5; x += 0.25) { c.moveTo(x, 11.55); c.lineTo(x, 11.67); } g.paint({ stroke: INK, lw: 'hair', alpha: 0.5 }); }
    K.railing(g, -44.5, 11.67, 44.5, 11.67, { color: C.yellow, h: 1.05, posts: 2.2 });
    // stairs to the cellar deck at x -13 and x +30 (two flights each)
    [[-13, -19.5], [30, 23.5]].forEach(function (s) { K.stairs(g, s[0], 11.67, s[1], 17.5, { color: C.steel, rail: { color: C.yellow, h: 1, rails: 1, posts: 1.6 } }); g.rect(s[1] - 1.2, 17.4, 1.3, 0.1, { fill: C.steel, stroke: INK, lw: 'hair' }); K.stairs(g, s[1], 17.5, s[0], 23.75, { color: C.steel, rail: { color: C.yellow, h: 1, rails: 1, posts: 1.6 } }); });
    // under-deck headers: drains, fire main (red), sea water (green), cable ladder
    K.pipe(g, [[-33, 21.6], [49, 21.6]], 0.3, { color: C.fire }); K.pipe(g, [[-30, 20.9], [10, 20.9]], 0.4, { color: C.inj }); K.pipe(g, [[12, 20.7], [26, 20.7], [26, 22.5]], 0.3, { color: '#6b5a48' });
    g.rect(-34, 20.1, 84, 0.12, { fill: C.galv, stroke: INK, lw: 'hair' });
    // liferaft canisters on tilting racks
    [-44, 44].forEach(function (x) { g.rrect(x - 0.7, 12.0, 1.4, 0.7, 0.3, { fill: C.white, stroke: INK, lw: 'fine' }); g.line(x, 12.0, x, 12.7, { stroke: INK, lw: 'hair' }); });
    // painting / blasting habitat: white shrink-wrap tent with a grit hose
    g.path(function (c) { c.moveTo(-32, 11.67); c.lineTo(-32, 13.6); c.quadraticCurveTo(-29, 14.4, -26, 13.6); c.lineTo(-26, 11.67); c.closePath(); }, { fill: '#f1f1ec', stroke: INK, lw: 'fine', alpha: 0.92 });
    g.rrect(-25.3, 11.67, 0.7, 1.1, 0.2, { fill: C.red, stroke: INK, lw: 'hair' }); g.bezier(-25.0, 12.2, -25.6, 11.5, -26.4, 12.2, -26.2, 12.4, { stroke: INK, lw: 'obj' });
    // boat-landing fender and caged ladder on row 1
    var bx = R.legX(1, 2) - 1.6; K.bar(g, [[bx - 2.6, -2], [bx - 2.6, 6], [bx + 0.4, 6]], 0.4, '#7a3f28'); K.bar(g, [[bx - 2.6, -2], [bx + 0.5, -2]], 0.4, '#7a3f28');
    if (g.px > 4) { for (var y = -1; y < 6; y += 1.4) g.circle(bx - 2.95, y, 0.45, { fill: '#22262c', stroke: INK, lw: 'hair' }); K.ladder(g, bx - 1.5, 6, 11.6, { color: C.yellow, w: 0.45 }); }
    // sign
    if (g.px > 16) K.sign(g, -15.6, 12.2, 2.3, 0.6, 'MEN WORKING OVERSIDE', { color: C.fire, size: 0.16 });
  });
  S.back({ z: -25, name: 'hanging scaffold', bbox: [-6.5, 11.5, 10.5, 22.6], minPx: 2 }, function (g) {
    var c = g.ctx, x, y; c.beginPath(); for (x = -6; x <= 10; x += 2) { c.moveTo(x, 12); c.lineTo(x, 22.5); } for (y = 12; y <= 21; y += 1.25) { c.moveTo(-6, y); c.lineTo(10, y); } g.paint({ stroke: '#aeb5b8', lwWorld: 0.05, minLw: 0.7 });
    c.beginPath(); c.moveTo(-6, 13.5); c.lineTo(-4, 16); c.moveTo(8, 16); c.lineTo(10, 18.5); c.moveTo(0, 13.5); c.lineTo(2, 16); g.paint({ stroke: '#aeb5b8', lwWorld: 0.05, minLw: 0.7 });
    [13.5, 16, 18.5].forEach(function (y) { g.rect(-6.1, y - 0.06, 16.2, 0.06, { fill: M.pine.base, stroke: INK, lw: 'hair' }); });
    K.ladder(g, 9.4, 13.5, 18.5, { color: C.galv, w: 0.4 }); if (g.px > 14) g.rect(9.0, 14.6, 0.14, 0.3, '#2f9a55');
  });
  S.floor('scaf1', -5.8, 9.2, 13.5, { wander: false }); S.floor('scaf2', -5.8, 9.2, 16, { wander: false }); S.floor('scaf3', -5.8, 9.2, 18.5, { wander: false });

  /* ---- marine growth, kelp, anodes: dressing on the jacket ---- */
  S.back({ z: -24, name: 'marine growth', bbox: [-56, -138, 56, 3], minPx: 3 }, function (g) {
    var v = g.view, i, r, y, x, lev = R.LEV;
    // mussel collars and algae on the legs near the surface, anemones lower, Lophelia deep
    for (r = 1; r <= 4; r++) for (i = 0; i < 70; i++) {
      y = -0.5 - hash(i, r) * 134; x = R.legX(r, y) + (hash(i, r + 9) - 0.5) * R.legOD(r, y) * 1.05; if (y > v.y1 + 1 || y < v.y0 - 1) continue;
      if (y > -12) g.ellipse(x, y, 0.28, 0.16, { fill: '#1d2533', stroke: INK, lw: 'hair' }, hash(i, 3) * 3);
      else if (y > -80) { if (g.px > 6) { g.circle(x, y, 0.16, hash(i, 5) > 0.5 ? '#e7873b' : '#f1ece0'); g.line(x, y, x, y - 0.25, { stroke: '#c9c2b0', lw: 'fine' }); } }
      else if (i % 4 === 0 && g.px > 5) { var cr = 0.12 + hash(i, 6) * 0.1;      // Lophelia: a branching white coral tuft, not a disc
        for (var q = 0; q < 5; q++) { var qa = 0.6 + q * 0.48, qx = x + Math.cos(qa) * cr * 2.2, qy = y + Math.sin(qa) * cr * 2.2; g.line(x, y, qx, qy, { stroke: '#e9e6dc', lwWorld: 0.05, minLw: 0.8 }); g.circle(qx, qy, cr * 0.55, { fill: '#f1f1ec', stroke: '#9aa3a8', lw: 'hair' }); } }
    }
    // kelp fronds streaming east on the top horizontals and legs
    if (g.px > 5 && v.y1 > -13) for (i = 0; i < 26; i++) { x = -44 + i * 3.4 + hash(i, 2); y = i % 3 === 0 ? -11.4 : -2 - hash(i, 8) * 8; if (i % 3) x = R.legX(1 + (i % 4), y) + 0.9;
      g.bezier(x, y, x + 0.6, y + 0.5, x + 1.2, y - 0.3, x + 1.9 + hash(i, 4), y + 0.2, { stroke: '#5b4a22', lwWorld: 0.14, minLw: 1 }); }
    // sacrificial anodes: pale bars stood off the members, from -3 down
    for (i = 0; i < lev.length; i++) { y = lev[i]; if (y > 0 || y > v.y1 + 2 || y < v.y0 - 2) continue; for (x = -40; x <= 40; x += 6.5) { if (Math.abs(x) < 12) continue; g.rect(x, y + 0.75, 2.5 * (hash(x, i) > 0.2 ? 1 : 0.4), 0.25, { fill: '#d5d8d2', stroke: INK, lw: 'hair' }); if (g.px > 8) { g.line(x + 0.3, y + 0.6, x + 0.3, y + 0.75, { stroke: INK, lw: 'hair' }); } } }
    for (r = 1; r <= 4; r += 3) for (y = -8; y > -134; y -= 9) { if (y > v.y1 || y < v.y0) continue; x = R.legX(r, y) + (r === 1 ? 1 : -1) * (R.legOD(r, y) / 2 + 0.3); g.rect(x - 0.12, y, 0.25, 2.5, { fill: '#d5d8d2', stroke: INK, lw: 'hair' }); }
  });
  // wave collars round the legs (foam rises and falls with the swell)
  S.fx({ z: -4, name: 'foam collars', bbox: [-52, -3, 54, 3], minPx: 2.5 }, function (g, t) {
    [R.legX(1, 0), R.legX(2, 0), R.legX(3, 0), R.legX(4, 0), 26, -31, -28, 45.5].concat(R.COND).forEach(function (x, i) {
      var y = R.wave(x, t), w = i < 4 ? 1.9 : 0.8; g.ellipse(x, y, w, 0.28, { fill: '#ffffff', alpha: 0.85 }); g.ellipse(x + w + 1.2, y - 0.1, w * 1.2, 0.16, { fill: '#ffffff', alpha: 0.45 });
    });
  });

  /* ---- pile sleeves ---- */
  S.back({ z: -28, name: 'pile sleeves', bbox: [-61, -141, 61, -116] }, function (g) {
    [[-58.5, 0], [-55.2, 0], [-48.6, 1], [48.6, 0], [55.2, 0], [58.5, 0]].forEach(function (p) {
      var x = p[0], leg = x < 0 ? R.legX(1, -130) : R.legX(4, -130);
      [-124, -130, -136].forEach(function (y) { g.line(x, y, x < 0 ? R.legX(1, y) : R.legX(4, y), y, { stroke: INK, lwWorld: 0.5, minLw: 1.5 }); g.line(x, y, x < 0 ? R.legX(1, y) : R.legX(4, y), y, { stroke: R.jcol(-130), lwWorld: 0.34, minLw: 0.8 }); });
      if (p[1]) { // sectioned sleeve: sleeve wall, grout annulus, pile, shear keys
        g.rect(x - 1.3, -140, 2.6, 20, { fill: '#b9bdb6', stroke: INK, lw: 'obj' }); g.rect(x - 1.3, -140, 0.1, 20, C.cut); g.rect(x + 1.2, -140, 0.1, 20, C.cut);
        g.rect(x - 1.065, -140, 2.13, 22, { fill: '#59636a', stroke: INK, lw: 'fine' }); g.rect(x - 1.0, -140, 2.0, 22, '#2f3a40');
        if (g.px > 8) for (var y = -139; y < -120.5; y += 1) { g.line(x - 1.2, y, x - 1.065, y, { stroke: INK, lw: 'fine' }); g.line(x + 1.065, y, x + 1.2, y, { stroke: INK, lw: 'fine' }); }
        // round 3: grout packer at the sleeve foot, grout line, shear plates to the leg, lifting pad-eye, CP stab, growth
        g.rect(x - 1.2, -139.8, 2.4, 0.35, { fill: '#1e2226', stroke: INK, lw: 'hair' });
        K.pipe(g, [[x + 1.3, -138.5], [x + 1.7, -138.5], [x + 1.7, -121]], 0.12, { color: '#c9cfd2' });
        var lx = R.legX(1, -130), sx = x - 1.3, d = sx - lx;
        [-138, -133, -127.5].forEach(function (yy) { g.poly([sx, yy, sx, yy + 3.2, sx + (lx - sx) * 0.55 - d * 0, yy + 0.4], { fill: R.jcol(-130), stroke: INK, lw: 'fine' }); });
        g.path(function (c) { c.moveTo(x - 0.4, -120); c.lineTo(x - 0.25, -119.3); c.arc(x, -119.3, 0.25, Math.PI, 0, true); c.lineTo(x + 0.4, -120); c.closePath(); }, { fill: '#8a949a', stroke: INK, lw: 'fine' });
        if (g.px > 6) { g.rect(x + 1.3, -129.2, 0.45, 0.55, { fill: C.yellow, stroke: INK, lw: 'hair' }); if (g.px > 20) g.text('CP', x + 1.52, -128.92, { size: 0.16, fill: INK, font: 'mono', align: 'center' }); }
        if (g.px > 10) for (var k = 0; k < 16; k++) { var gy = -139.5 + XS.hash(k, 21) * 19, side = k % 2 ? -1 : 1; g.ellipse(x + side * (1.3 + 0.08), gy, 0.12 + XS.hash(k, 22) * 0.14, 0.18, k % 3 ? '#8a8f6a' : '#d9d2c2'); }
      } else { R.tube(g, x, -120, x, -140, 2.6, 2.6, R.jcol(-130)); R.tube(g, x, -118, x, -120, 2.13, 2.13, '#59636a'); }
    });
  });

  /* ---- pipelines, isolation valves, flowline, mattresses, debris ---- */
  S.back({ z: -27, name: 'seabed pipelines', bbox: [45, -141, 302, -134] }, function (g) {
    var x;
    g.rect(49.5, -140.06, 252.5, 0.68, { fill: '#5f6a66', stroke: INK, lw: 'hair' });                               // gas line, 1 m behind
    g.rect(50.4, -140.0, 251.6, 0.8, { fill: '#8f958f', stroke: INK, lw: 'fine' }); g.shade(50.4, -140, 251.6, 0.3, 0.2);
    if (g.px > 4) for (x = 62.6; x < 300; x += 12.2) g.line(x, -140, x, -139.2, { stroke: INK, lw: 'hair' });
    for (x = 100; x < 300; x += 146) g.rect(x, -140.05, 0.8, 0.9, { fill: '#d5d8d2', stroke: INK, lw: 'hair' });
    g.path(function (c) { c.moveTo(90, -140); c.quadraticCurveTo(140, -139.2, 302, -139.45); c.lineTo(302, -140.1); c.lineTo(90, -140.1); c.closePath(); }, { fill: C.silt, stroke: INK, lw: 'hair' });   // half-buried beyond x +90
    // subsea isolation valves in protective frames
    [[118, 'GAS SSIV'], [128, 'OIL SSIV']].forEach(function (s) { var x0 = s[0]; g.rect(x0 + 1.6, -139.6, 2.8, 1.6, { fill: '#c9b23a', stroke: INK, lw: 'fine' }); g.rect(x0 + 2.6, -138, 0.8, 0.8, { fill: C.fire, stroke: INK, lw: 'hair' });
      K.bar(g, [[x0 - 1, -140], [x0 + 0.6, -137], [x0 + 5.4, -137], [x0 + 7, -140]], 0.22, C.yellow); K.bar(g, [[x0 + 0.6, -137], [x0 + 0.6, -140]], 0.14, C.yellow); K.bar(g, [[x0 + 5.4, -137], [x0 + 5.4, -140]], 0.14, C.yellow); });
    // satellite flowline + umbilical from the template to the J-tubes, with concrete mattresses
    g.polyline([[196, -139.7], [150, -139.75], [72, -139.72], [60, -139.6], [48.7, -138]], { stroke: INK, lwWorld: 0.3, minLw: 1.2 }); g.polyline([[196, -139.7], [150, -139.75], [72, -139.72], [60, -139.6], [48.7, -138]], { stroke: '#2b2e33', lwWorld: 0.2, minLw: 0.6 });
    g.polyline([[196, -139.85], [60, -139.8], [47.7, -138]], { stroke: '#c9a227', lwWorld: 0.11, minLw: 0.6 });
    [[60, 72], [150, 190]].forEach(function (m) { for (x = m[0]; x < m[1]; x += 6.2) { g.rrect(x, -140, 6, 0.42, 0.1, { fill: '#a9aaa2', stroke: INK, lw: 'hair' }); if (g.px > 8) for (var k = 1; k < 10; k++) g.line(x + k * 0.6, -140, x + k * 0.6, -139.58, { stroke: INK, lw: 'hair' }); } });
  });
  S.back({ z: -26, name: 'seabed debris + life', bbox: [-110, -141, 110, -138.5], minPx: 5 }, function (g) {
    K.bar(g, [[-30, -139.9], [-25, -139.75]], 0.06, C.galv); K.bar(g, [[-27, -139.95], [-22, -139.85]], 0.06, C.galv);
    g.path(function (c) { c.arc(31, -139.95, 0.16, 0, Math.PI); }, { fill: C.yellow, stroke: INK, lw: 'hair' });                 // the lost hard hat
    K.drum(g, -36, -140, { color: 'rust' });
    for (var i = 0; i < 40; i++) { var x = -108 + hash(i, 41) * 216; if (Math.abs(x) < 27) continue; if (i % 3 === 0) { g.line(x, -140, x + 0.1, -139.3, { stroke: '#e8b9a0', lw: 'fine' }); g.ellipse(x + 0.1, -139.2, 0.1, 0.25, '#f1c9b0'); } else g.ellipse(x, -139.93, 0.3 + hash(i, 42) * 0.6, 0.2 + hash(i, 43) * 0.3, { fill: '#77796f', stroke: INK, lw: 'hair' }); }
    g.polyline([[-57, -139.6], [-55.5, -139.2], [-54, -139.6], [-52.6, -139.3]], { stroke: '#4f7f6a', lw: 'fine', dash: [2, 2] });   // snagged trawl net
  });

  /* ---- satellite template ---- */
  var TP = R.TEMPLATE;
  S.back({ z: -26, name: 'template', bbox: [194, -141, 216, -133] }, function (g) {
    g.rect(197, -139.4, 16, 0.5, { fill: '#7f878c', stroke: INK, lw: 'fine' });                                              // manifold header
    [[199, C.treeP], [203, C.treeP], [207, C.treeW]].forEach(function (s) { var x = s[0]; g.rect(x - 1.25, -139.9, 2.5, 3.0, { fill: s[1], stroke: INK, lw: 'obj' }); g.shade(x + 0.5, -139.9, 0.75, 3, 0.2); g.rect(x - 0.9, -138.9, 1.4, 1.5, { fill: C.white, stroke: INK, lw: 'hair' });
      if (g.px > 10) { for (var k = 0; k < 4; k++) { g.circle(x - 0.6 + (k % 2) * 0.7, -138.5 + Math.floor(k / 2) * 0.7, 0.13, '#1c2340'); g.rect(x - 0.38 + (k % 2) * 0.7, -138.55 + Math.floor(k / 2) * 0.7, 0.18, 0.08, '#f07a1a'); } } g.rect(x - 0.3, -136.9, 0.6, 0.5, { fill: '#55595c', stroke: INK, lw: 'hair' }); });
    g.rect(210.2, -140, 1.6, 0.6, { fill: '#7f878c', stroke: INK, lw: 'fine' }); g.rect(210.5, -139.4, 1.0, 0.25, { fill: C.orange, stroke: INK, lw: 'hair' });  // empty slot, debris cap
    // over-trawlable protection frame: flat roof at -134, sloping ends, roof hatch over slot 2 propped open
    K.bar(g, [[TP.x0 - 6, -140], [TP.x0, -134], [201, -134]], 0.3, C.yellow); K.bar(g, [[205, -134], [TP.x1, -134], [TP.x1 + 6, -140]], 0.3, C.yellow);
    [TP.x0, 201, 205, 209, TP.x1].forEach(function (x) { K.bar(g, [[x, -134], [x, -140]], 0.22, C.yellow); });
    K.bar(g, [[201, -134], [202.3, -130.6]], 0.2, C.yellow); g.line(204.6, -134, 202.2, -131, { stroke: INK, lw: 'fine' });
    if (g.px > 6) for (var x = TP.x0 + 1; x < TP.x1; x += 2.6) g.rect(x, -134.5, 0.9, 0.2, { fill: '#d5d8d2', stroke: INK, lw: 'hair' });
  });

  /* ---- diving bell (A6 not implemented: bell stays down), clump weight, wires ---- */
  var BL = R.BELL;
  S.mid({ z: 20, name: 'diving bell', bbox: [186, -142, 194, 6] }, function (g, t) {
    if (BL.up) return; var x = BL.x, y = BL.y;
    g.line(x - 1, -6, x - 1, -138.5, { stroke: INK, lw: 'hair' }); g.line(x + 1, -6, x + 1, -138.5, { stroke: INK, lw: 'hair' });       // guide wires
    g.line(x, -6, x, y + 3, { stroke: INK, lw: 'fine' }); g.line(x + 0.2, -6, x + 0.25, y + 2.8, { stroke: '#c9a227', lw: 'fine' });   // lift wire + umbilical
    g.rect(x - 1.2, -139.0, 2.4, 1.0, { fill: '#55595c', stroke: INK, lw: 'fine' });                                              // clump weight
    g.rect(x - 1.5, y - 0.8, 3.0, 3.6, { stroke: C.yellow, lwWorld: 0.12, minLw: 1 });
    g.rrect(x - 1.15, y, 2.3, 2.8, 1.0, { fill: '#f1efe6', stroke: INK, lw: 'obj' }); g.shade(x + 0.3, y + 0.3, 0.7, 2.2, 0.16);
    g.rect(x - 0.4, y - 0.7, 0.8, 0.7, { fill: '#c9ced1', stroke: INK, lw: 'fine' });
    g.circle(x - 0.45, y + 1.6, 0.3, { fill: '#f6e9a6', stroke: '#b98f12', lw: 'fine' }); if (g.px > 20) g.circle(x - 0.45, y + 1.55, 0.14, '#3b2f2a');     // the bellman at the port
    g.poly([x - 1.3, y - 0.8, x + 1.3, y - 0.8, x + 3.2, y - 8, x - 3.2, y - 8], { fill: '#fff6c8', alpha: 0.10 });                     // floodlight pool
    for (var i = 0; i < 4; i++) g.rect(x - 1.4 + i * 0.25, y + 0.2, 0.18, 1.5, { fill: i % 2 ? '#2f6b4a' : '#d1a531', stroke: INK, lw: 'hair' });  // onboard gas bottles
  });
  S.emitter({ kind: 'bubble', x: BL.x + 0.6, y: BL.y + 2.8, rate: 1.2, life: 9, size: 0.12, name: 'bell bubbles', minPx: 6, bbox: [188, -132, 194, -100], on: function () { return BL.y < -125; } });

  /* ---- divers (people) with umbilicals, tool basket ---- */
  var dv = XS.costume.diver ? 'diver' : null;
  function diverCos(seed) { return XS.costume.diver(seed, { top: '#1d2228', bottom: '#1d2228', hat: 'divinghelmet', hatColor: '#f0c419', pack: 'tank', packColor: '#f0c419' }); }
  S.mid({ z: 48, name: 'diver umbilicals', bbox: [189, -141, 204, -130], minPx: 4 }, function (g, t) {
    var sw = 0.4 * sin(t * 0.5), D = R.DIVERS || [], cols = ['#d9b520', '#2c6fd0'];
    if (BL.y > -129) return;
    for (var i = 0; i < D.length; i++) { if (!S._evalPerson(D[i])) continue; var st = D[i].st; var sw2 = st.pose === 'swim', dx = st.x + (sw2 ? 0.5 * (st.facing || 1) : 0), dy = st.y + (sw2 ? 0.45 : 1.6), mx = (BL.x + dx) / 2;
      g.bezier(BL.x, BL.y - 0.7, BL.x + (dx - BL.x) * 0.2 + sw, Math.min(BL.y, dy) - 2.5, mx, Math.min(dy, -134) - 1 + sw, dx - 0.1 * (dx > BL.x ? 1 : -1), dy, { stroke: cols[i % 2], lwWorld: 0.07, minLw: 1 });
      g.circle(dx + 0.15 * (st.facing || 1), dy + 0.25, 0.09, '#fff6c8'); }
  });

  /* ---- ROVs ---- */
  S.mid({ z: 22, name: 'work ROV + TMS', bbox: [213, -137, 226, 6] }, function (g, t) {
    var x = 216.5 + 0.25 * sin(t * 0.6), y = -133.5 + 0.2 * sin(t * 0.43);
    g.line(222, -6, 222, -116.8, { stroke: INK, lw: 'fine' }); g.rect(221, -119.6, 2, 2.8, { stroke: C.yellow, lwWorld: 0.1, minLw: 1 }); g.rect(221.3, -119.3, 1.4, 1.2, { fill: '#55595c', stroke: INK, lw: 'hair' });
    g.bezier(222, -119.6, 222.5, -128, 219.5, -128.5, x + 1.0, y + 1.7, { stroke: '#d9b520', lw: 'fine' });
    g.push().translate(x, y).rotate(0.17);
    g.rect(-1.3, 0, 2.6, 1.0, { fill: '#aab1b3', stroke: INK, lw: 'fine' }); g.rrect(-1.3, 0.95, 2.6, 0.75, 0.15, { fill: C.yellow, stroke: INK, lw: 'obj' });
    g.circle(-0.5, 0.5, 0.3, { fill: '#22262c', stroke: INK, lw: 'hair' }); g.line(-0.5, 0.5, -0.5 + 0.3 * cos(t * 25), 0.5 + 0.3 * sin(t * 25), { stroke: '#aab1b3', lw: 'fine' }); g.circle(0.7, 0.5, 0.3, { fill: '#22262c', stroke: INK, lw: 'hair' });
    var a = -0.5 + 0.35 * sin(t * 1.05); g.polyline([[-1.3, 0.3], [-2.0, 0.3 + 0.5 * sin(a)], [-2.6, 0.0 + 0.6 * sin(a)]], { stroke: INK, lwWorld: 0.1, minLw: 1.2 });
    g.poly([-1.3, 0.8, -1.3, 0.5, -9, -3.2, -9, 1.6], { fill: '#fff6c8', alpha: 0.08 }); g.circle(-1.3, 0.7, 0.12, '#fff6c8');
    g.pop();
  });
  R.irov = function (t, S) {   // inspection ROV: nosing the row-1 node at -40; parks clear during the muster drill
    if (S.actionRunning('muster')) { var k = XS.smooth(XS.clamp(S.actionTime('muster') / 12, 0, 1)) * (1 - XS.smooth(XS.clamp((S.actionTime('muster') - 165) / 12, 0, 1))); return [lerp(-46.8, -40, k), lerp(-38, -30, k)]; }
    return [-46.9 + 0.5 * sin(t * 0.21), -38.4 + 1.6 * sin(t * 0.13)];
  };
  S.mid({ z: 22, name: 'inspection ROV', bbox: [-50, -42, -28, 2], minPx: 3 }, function (g, t) {
    var p = R.irov(t, S), x = p[0], y = p[1];
    g.spline([[-31, R.wave(-31, t)], [-33, -8], [-38, -22 + sin(t * 0.3)], [-42, -30], [x + 0.5, y + 0.5]], { stroke: '#d9b520', lwWorld: 0.05, minLw: 0.8 });
    g.poly([x - 0.5, y + 0.2, x - 0.5, y - 0.1, x - 4.5, y - 1.6, x - 4.5, y + 1.5], { fill: '#fff6c8', alpha: 0.12 });
    g.rect(x - 0.55, y - 0.3, 1.1, 0.35, { fill: '#22262c', stroke: INK, lw: 'hair' }); g.rrect(x - 0.55, y, 1.1, 0.3, 0.1, { fill: C.yellow, stroke: INK, lw: 'fine' }); g.circle(x - 0.55, y - 0.1, 0.1, '#fff6c8');
    g.line(x - 0.55, y - 0.25, x - 1.0, y - 0.35, { stroke: INK, lw: 'fine' });
  });

  /* ---- plumes: disposal caisson, cuttings chute ---- */
  S.emitter({ kind: 'dust', x: 26, y: -45.5, rate: 3, life: 9, vel: [0.5, 0.5], size: 0.7, grow: 0.5, color: '#8a6f4f', alpha: 0.2, gravity: 0, wind: 0, name: 'produced water plume', minPx: 4, bbox: [24, -48, 40, -34] });
  S.emitter({ kind: 'dust', x: -15.2, y: -12.2, rate: 5, life: 14, vel: [0.35, -0.6], size: 0.5, grow: 0.35, color: '#6f6f6a', alpha: 0.3, gravity: 0, wind: 0, name: 'cuttings dribble', minPx: 4, bbox: [-17, -24, -6, -11],
    on: function (t, S) { return R.drill(S).pump > 0.5; } });

  /* ---- sea life ---- */
  S.flock({ kind: 'fish', n: 70, area: [-40, -108, 40, -62], size: 0.8, speed: 1.1, color: '#5f7480', seed: 3, band: 'mid', z: 4, minPx: 3.2 });           // saithe inside the jacket
  S.flock({ kind: 'fish', n: 60, area: [-100, -15, -58, -5], size: 0.38, speed: 2.2, color: '#9fd0c8', seed: 5, band: 'mid', z: 4, minPx: 5 });            // mackerel
  S.flock({ kind: 'fish', n: 9, area: [-70, -139, 70, -131], size: 1.2, speed: 0.4, color: '#7d7a5f', seed: 9, band: 'mid', z: 4, minPx: 4 });             // cod and ling
  S.flock({ kind: 'fish', n: 14, area: [150, -138, 260, -118], size: 0.7, speed: 0.7, color: '#5f7480', seed: 12, band: 'mid', z: 4, minPx: 4 });
  S.flock({ kind: 'fish', n: 16, area: [-300, -120, -80, -30], size: 0.6, speed: 0.9, color: '#54707a', seed: 15, band: 'under', minPx: 4 });
  // grey seal, porpoises, jellyfish
  S.mid({ z: 5, name: 'seal + porpoises + jellyfish', bbox: [-300, -40, 120, 3], minPx: 3 }, function (g, t) {
    var sx = 60 + 4 * sin(t * 0.2), sy = -6 + 1.5 * sin(t * 0.33);
    g.ellipse(sx, sy, 1.0, 0.35, { fill: '#6d7479', stroke: INK, lw: 'fine' }, 0.2 * sin(t * 0.33)); g.circle(sx - 0.95, sy + 0.1, 0.22, { fill: '#6d7479', stroke: INK, lw: 'hair' });
    for (var i = 0; i < 2; i++) { var u = ((t + i * 3) / 90) % 1, px = -210 + u * 60 + i * 4, py = -9 + 9.6 * Math.max(0, sin(u * Math.PI * 6 + i)) - 8 * Math.abs(cos(u * Math.PI * 3));
      py = Math.min(py, R.wave(px, t) + 0.3); g.path(function (c) { c.moveTo(px - 0.9, py); c.quadraticCurveTo(px, py + 0.6, px + 0.9, py); c.quadraticCurveTo(px, py - 0.35, px - 0.9, py); }, { fill: '#3b4650', stroke: INK, lw: 'hair' }); g.poly([px - 0.1, py + 0.25, px - 0.35, py + 0.6, px - 0.5, py + 0.2], '#3b4650'); }
    for (i = 0; i < 5; i++) { var jx = -260 + ((i * 97 + t * 0.3) % 380), jy = -8 - i * 5 + sin(t * 0.5 + i); g.path(function (c) { c.arc(jx, jy, 0.45, 0, Math.PI); c.closePath(); }, { fill: '#d98a5a', alpha: 0.7 }); if (g.px > 7) for (var k = 0; k < 4; k++) g.line(jx - 0.3 + k * 0.2, jy, jx - 0.3 + k * 0.2 - 0.3, jy - 1.6, { stroke: '#d98a5a', lw: 'hair' }); }
  });
  // birds: gannets west, kittiwakes under the east cellar deck, gulls at the outfall, fulmars low
  S.flock({ kind: 'bird', n: 8, area: [-135, 26, -88, 42], size: 1.8, speed: 5, color: '#f3f1ea', seed: 21, minPx: 2 });
  S.flock({ kind: 'bird', n: 14, area: [14, 12, 40, 21], size: 0.9, speed: 3, color: '#e9ecea', seed: 22, minPx: 4 });
  S.flock({ kind: 'bird', n: 10, area: [-75, 6, -52, 24], size: 1.3, speed: 4, color: '#d9dcd9', seed: 23, minPx: 3 });
  S.flock({ kind: 'bird', n: 10, area: [-300, 2, 280, 7], size: 1.1, speed: 7, color: '#c9ccc6', seed: 24, minPx: 2.5 });
  S.flock({ kind: 'bird', n: 2, area: [112, 96, 140, 112], size: 1.4, speed: 5, color: '#5b4a3a', seed: 25, minPx: 3 });
});
