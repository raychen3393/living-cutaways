/* COLOSSEUM part — outside the building: hills and background monuments, the piazza, Meta Sudans, vendors' row,
   bollards, the south porch with its quadriga, the sailors' ground store. Fixed art in BACK; moving bits in MID/FX. */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, PI = Math.PI, hz = C.hz, FINK = C.FINK;
  var GY = -0.4;   // piazza level
  C.STALLS = [[-110.5, 'sausages', '#b8402f'], [-107, 'bread', '#d9b65a'], [-103.5, 'wine', '#6f8f9a'], [-100, 'fruit', '#8a9a62'], [-96.8, 'souvenirs', '#a88ab5'], [-91.5, 'cushions', '#c96f5a'], [-88, 'fortunes', '#4f5665']];

  /* ---------------- south: Caelian hill, Temple of Divus Claudius terrace, Neronian arches of the Aqua Claudia ---------------- */
  S.back({ z: -70, name: 'caelian', bbox: [-151, -0.5, -108, 40] }, function (g) {
    var i, x;
    /* aqueduct arches stepping along the skyline (beyond the temple) */
    for (i = 0; i < 6; i++) { x = -150.5 + i * 8; var top = 38 - i * 0.5; g.rect(x, 20, 8, top - 20, { fill: hz('#c58a68', 0.5) }); g.path(function (c) { K.archPath(c, x + 4, 20, 5.6, 2.8, top - 20 - 5.2, 'round'); }, { fill: C.col.skyLow }); g.rect(x, top - 1.1, 8, 1.1, { fill: hz('#b57a5a', 0.45) }); }
    g.rect(-150.5, 37.0, 46, 0.5, { fill: hz('#8fa9b8', 0.4) });
    /* hill slope */
    g.poly([-151, GY, -128, GY, -134, 6, -141, 15, -151, 22], { fill: hz('#9aa37e', 0.35), stroke: FINK, lw: 'fine' });
    /* the temple terrace: massive rusticated travertine arcades, 15 m high, at 40 % contrast */
    g.rect(-151, 8, 17, 15, { fill: hz(col.travSh, 0.4), stroke: FINK, lw: 'fine' });
    for (i = 0; i < 4; i++) { x = -150 + i * 4.2; g.path(function (c) { K.archPath(c, x + 1.7, 9, 2.6, 1.3, 5.2, 'round'); }, { fill: hz('#6b6355', 0.45) }); g.path(function (c) { K.archPath(c, x + 1.7, 17, 2.6, 1.3, 3.2, 'round'); }, { fill: hz('#6b6355', 0.5) }); }
    if (g.px > 6) for (i = 0; i < 9; i++) g.line(-151, 9.5 + i * 1.5, -134, 9.5 + i * 1.5, { stroke: hz('#8f8468', 0.4), lw: 'hair' });
    /* temple colonnade and pediment above the terrace */
    g.rect(-150, 23, 13, 0.8, { fill: hz(col.marbleSh, 0.4) }); for (i = 0; i < 7; i++) g.rect(-149.6 + i * 2, 23.8, 0.7, 7, { fill: hz(col.marble, 0.35) });
    g.rect(-150, 30.8, 13, 1, { fill: hz(col.marbleSh, 0.4) }); g.poly([-150.4, 31.8, -143.5, 34.6, -136.6, 31.8], { fill: hz('#c9a48a', 0.4), stroke: FINK, lw: 'hair' });
    /* umbrella pines and cypresses on the slope */
    K.tree(g, -131.5, 3.5, 6, { type: 'round', seed: 3 }); K.tree(g, -129.5, 1.2, 5, { type: 'poplar', seed: 5 }); K.tree(g, -133.6, 6.5, 4.6, { type: 'poplar', seed: 6 });
  });

  /* ---------------- north: Oppian slope, Baths of Titus porch, Baths of Trajan with scaffolding ---------------- */
  S.back({ z: -70, name: 'oppian', bbox: [118, -0.5, 151, 46] }, function (g) {
    var i;
    /* Baths of Trajan: brick-faced concrete exedra, taller, behind */
    g.rect(130, 20, 21, 20, { fill: hz('#c58a68', 0.45), stroke: FINK, lw: 'fine' }); g.path(function (c) { K.archPath(c, 143, 22, 9, 4.5, 8, 'round'); }, { fill: hz('#a06a50', 0.5) });
    g.rect(130, 39.4, 21, 0.9, { fill: hz('#b57a5a', 0.4) }); for (i = 0; i < 3; i++) g.path(function (c) { K.archPath(c, 132.2 + i * 2.6, 33, 1.4, 0.7, 2.2, 'round'); }, { fill: hz('#6b6355', 0.5) });
    /* scaffolding on the unfinished corner */
    if (g.px > 3) { for (i = 0; i < 4; i++) g.line(130.4 + i * 1.8, 20, 130.4 + i * 1.8, 42.5, { stroke: hz(col.timberDk, 0.25), lw: 'fine' }); for (i = 0; i < 8; i++) g.line(130, 22.5 + i * 2.7, 136.4, 22.5 + i * 2.7, { stroke: hz(col.timberDk, 0.25), lw: 'fine' }); for (i = 0; i < 7; i++) g.line(130.4, 22.5 + i * 2.7, 135.8, 25.2 + i * 2.7, { stroke: hz(col.timberDk, 0.4), lw: 'hair' }); }
    /* hill slope with the broad stair */
    g.poly([120, GY, 151, GY, 151, 20, 146, 20, 122, 0], { fill: hz('#9aa37e', 0.3), stroke: FINK, lw: 'fine' });
    K.stairs(g, 122.5, GY, 146, 20, { solid: true, color: hz(col.trav, 0.2), steps: 44 });
    /* Baths of Titus porch on the brow */
    g.rect(138, 20, 13, 0.8, { fill: hz(col.marbleSh, 0.3), stroke: FINK, lw: 'hair' }); for (i = 0; i < 6; i++) K.column(g, 139.2 + i * 2.2, 20.8, 7.4, { order: 'corinthian', d: 0.8, color: hz(col.marble, 0.25) });
    g.rect(138, 28.2, 13, 1.1, { fill: hz(col.marbleSh, 0.3), stroke: FINK, lw: 'hair' }); g.poly([137.6, 29.3, 144.5, 32.4, 151, 29.6, 151, 29.3], { fill: hz('#c9a48a', 0.3), stroke: FINK, lw: 'hair' });
    K.tree(g, 127, 3.4, 5.5, { type: 'poplar', seed: 8 }); K.tree(g, 133.5, 9.2, 5.2, { type: 'round', seed: 9 });
  });
  /* treadwheel crane on the Baths of Trajan: one turn in 20 s, the block rising 0.1 m/s */
  S.mid({ z: 2, name: 'crane', bbox: [126, 30, 140, 50], minPx: 3 }, function (g, t) {
    var bx = 133.2, by = 42.5, jx = 128.4, jy = 49, u = XS.loop(t, 80), ly = 30 + (u < 0.75 ? u / 0.75 * 9 : 9 - (u - 0.75) / 0.25 * 9);
    K.bar(g, [[bx, by], [jx, jy]], 0.22, hz(col.timber, 0.2)); K.bar(g, [[bx + 1.6, by], [bx, by + 2.4]], 0.14, hz(col.timber, 0.2));
    g.line(jx, jy, jx, ly + 1, { stroke: hz(col.rope, 0.2), lw: 'fine' }); g.line(jx, jy, bx + 0.6, by + 1.9, { stroke: hz(col.rope, 0.2), lw: 'hair' });
    g.rect(jx - 0.6, ly, 1.2, 1.0, { fill: hz(col.trav, 0.15), stroke: FINK, lw: 'fine' });
    K.wheel(g, bx + 0.6, by + 2.0, 2.0, -t * PI / 10 * (u < 0.75 ? 1 : -3), { spokes: 8, color: hz(col.timber, 0.2) });
  });

  /* ---------------- Meta Sudans (moved ~60 m south so it can be seen; drawn at reduced contrast) ---------------- */
  /* r4: an opaque brick-and-stone cone (warm travertine tone, shaded on the right, ink outline), a stepped base with niches,
     and only thin streaks of water running down it, clipped to the cone (no translucent blue film: it read as glass) */
  function conePath(c) { c.moveTo(-121.2, 3.3); c.quadraticCurveTo(-118.9, 9, -118.3, 16.6); c.lineTo(-117.7, 16.6); c.quadraticCurveTo(-117.1, 9, -114.8, 3.3); c.closePath(); }
  S.back({ z: -40, name: 'meta sudans', bbox: [-126.5, -0.5, -109.5, 18] }, function (g) {
    var c1 = hz(col.trav, 0.12), c2 = hz(col.travSh, 0.12), c3 = XS.col.shade(c2, -0.12), i;
    g.rect(-126, GY, 16, 1.0, { fill: c2, stroke: INK, lw: 'obj' }); g.rect(-126.2, 0.5, 16.4, 0.18, { fill: c1, stroke: INK, lw: 'fine' });
    /* two steps, then the drum with four round-headed niches */
    g.rect(-122.4, 0.6, 8.8, 0.5, { fill: c2, stroke: INK, lw: 'fine' }); g.rect(-121.9, 1.1, 7.8, 0.45, { fill: c1, stroke: INK, lw: 'fine' });
    g.rect(-121.5, 1.55, 7, 1.55, { fill: c1, stroke: INK, lw: 'obj' }); g.rect(-121.7, 3.0, 7.4, 0.3, { fill: c2, stroke: INK, lw: 'fine' });
    for (i = 0; i < 4; i++) g.path(function (c) { K.archPath(c, -120.4 + i * 1.6, 1.75, 0.9, 0.45, 1.05, 'round'); }, { fill: '#5d5650', stroke: INK, lw: 'fine' });
    g.path(conePath, { fill: c1, stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(-117.9, 16.6); c.quadraticCurveTo(-117.3, 9, -115.6, 3.3); c.lineTo(-114.8, 3.3); c.quadraticCurveTo(-117.1, 9, -117.7, 16.6); c.closePath(); }, { fill: c3 });
    g.circle(-118, 17.0, 0.38, { fill: hz(col.bronze, 0.1), stroke: INK, lw: 'fine' }); g.poly([-118.3, 16.5, -117.7, 16.5, -118, 16.9], { fill: hz(col.bronze, 0.1) });
    if (g.px > 6) { var cc = g.ctx; g.push(); g.clip(conePath); cc.beginPath(); for (i = 1; i < 9; i++) { var y = 3.3 + i * 1.45; cc.moveTo(-122, y); cc.lineTo(-114, y); } g.paint({ stroke: c3, lw: 'hair' }); g.pop(); }   /* courses of the cladding */
  });
  S.mid({ z: 3, name: 'meta water', bbox: [-126.5, -0.5, -109.5, 18], minPx: 3 }, function (g, t) {
    var i, c = g.ctx; g.rect(-125.7, 0.3, 15.4, 0.22, { fill: hz(col.water, 0.15) });
    if (g.px < 6) return;
    g.push(); g.clip(conePath);
    if (g.px > 12) { c.beginPath(); for (i = 0; i < 9; i++) { var fx = -1 + i * 0.25; c.moveTo(-118 + fx * 0.25, 16.4); c.quadraticCurveTo(-118 + fx * 1.0, 9, -118 + fx * 3.0, 3.4); } g.paint({ stroke: '#bfe1ee', lw: 'hair', alpha: 0.8 }); }
    c.beginPath(); for (i = 0; i < 16; i++) { var u = XS.loop(t * 2 / 13.3 + i * 0.37, 1), f = (i % 8) / 7 * 2 - 1, y = 16.4 - u * 13.1, w = (2.9 * Math.pow(1 - (y - 3.3) / 13.3, 1.6) + 0.25) * f; c.moveTo(-118 + w, y); c.lineTo(-118 + w * 1.03, y - 0.7); } g.paint({ stroke: '#e9f6fa', lw: 'fine', alpha: 0.9 });
    g.pop();
    if (g.px > 12) g.rect(-126.2, 0.5, 16.4, 0.2, { fill: hz(col.travSh, 0.15), stroke: INK, lw: 'fine' });
    for (i = 0; i < 4; i++) { var r = XS.loop(t * 0.4 + i * 0.25, 1); g.ellipse(-122.5 + i * 3.1, 0.5, 0.3 + r * 0.9, 0.04, { stroke: '#e9f6fa', lw: 'hair', alpha: 1 - r }); }
  });

  /* ---------------- south piazza: vendors' row, bollards, the axial porch with its bronze quadriga ---------------- */
  S.back({ z: -30, name: 'south porch', bbox: [-85, -0.5, -77.5, 16] }, function (g) {
    /* 6.6 m beyond the cut: projecting porch, two columns 7 m high, attic block, four-horse chariot (as on the coin of Titus) */
    g.rect(-84.2, GY, 6.2, 0.6, { fill: hz(col.travSh, 0.1), stroke: INK, lw: 'fine' });
    K.column(g, -83.5, 0.2, 7, { order: 'corinthian', d: 0.8, color: hz(col.marble, 0.08) }); K.column(g, -80.6, 0.2, 7, { order: 'corinthian', d: 0.8, color: hz(col.marble, 0.08) });
    g.rect(-84.3, 7.2, 6.3, 1.2, { fill: hz(col.trav, 0.08), stroke: INK, lw: 'fine' }); g.rect(-84.0, 8.4, 6.0, 3.1, { fill: hz(col.trav, 0.08), stroke: INK, lw: 'fine' }); g.rect(-84.3, 11.5, 6.3, 0.4, { fill: hz(col.travSh, 0.08), stroke: INK, lw: 'fine' });
    if (g.px > 11) g.text('IMP · CAES · VESPASIANVS · AVG', -81, 9.9, { size: 0.32, fit: 5.4, align: 'center', fill: '#8a3b2c' });
    /* quadriga: four horses abreast seen from the side overlap into one, a chariot and a driver */
    var b = hz(col.bronze, 0.1);
    K.horse(g, -82.7, 11.9, { facing: -1, color: b, mane: b, h: 2.0, phase: 0.2 }); K.horse(g, -82.3, 11.9, { facing: -1, color: XS.col.shade(b, -0.1), mane: b, h: 2.0, phase: 0.45 });
    g.rect(-80.9, 12.3, 1.5, 0.9, { fill: b, stroke: INK, lw: 'fine' }); g.circle(-80.2, 12.4, 0.5, { fill: b, stroke: INK, lw: 'fine' }); g.circle(-80.2, 12.4, 0.12, { fill: XS.col.shade(b, -0.2) });
    K.person(g, -80.2, 13.1, { costume: { skin: b, hair: b, garment: 'toga', garmentColor: b, top: b, bottom: b, shoes: b }, pose: 'steer', facing: -1, scale: 1.25, t: 0 });
  });
  S.back({ z: -28, name: 'vendors row', bbox: [-113, -0.5, -84, 4] }, function (g) {
    C.STALLS.forEach(function (st, i) {
      var x = st[0];
      g.rect(x - 1.05, GY, 0.08, 2.5, { fill: col.timberDk }); g.rect(x + 0.97, GY, 0.08, 2.3, { fill: col.timberDk });
      g.poly([x - 1.35, GY + 2.55, x + 1.3, GY + 2.3, x + 1.3, GY + 2.12, x - 1.35, GY + 2.3], { fill: st[2], stroke: INK, lw: 'fine' });
      if (g.px > 14) for (var k = 0; k < 6; k++) g.poly([x - 1.3 + k * 0.44, GY + 2.3 - k * 0.03, x - 1.08 + k * 0.44, GY + 2.08 - k * 0.03, x - 0.86 + k * 0.44, GY + 2.27 - k * 0.03], { fill: col.linen, stroke: INK, lw: 'hair' });
      K.table(g, x - 0.9, GY, 1.7, { h: 0.85, color: 'timber', items: st[1] === 'wine' ? 'bottles' : st[1] === 'fortunes' ? 'papers' : 'food' });
      if (st[1] === 'sausages') { g.rect(x + 0.95, GY, 0.6, 0.5, { fill: '#4a4038', stroke: INK, lw: 'fine' }); g.rect(x + 0.9, GY + 0.5, 0.7, 0.1, { fill: col.bronze, stroke: INK, lw: 'hair' }); }
      if (st[1] === 'wine') { K.amphora(g, x + 1.25, GY, { h: 1.0 }); K.amphora(g, x + 1.6, GY, { h: 0.9 }); }
      if (st[1] === 'bread' && g.px > 12) for (var q = 0; q < 5; q++) g.circle(x - 0.6 + q * 0.28, GY + 1.75, 0.11, { stroke: '#b98a3a', lw: 1.6 });
      if (st[1] === 'souvenirs' && g.px > 16) for (q = 0; q < 6; q++) { g.rect(x - 0.7 + q * 0.26, GY + 0.92, 0.12, 0.2, { fill: q % 2 ? '#8fc0b8' : '#b5683f', stroke: INK, lw: 'hair' }); }
      if (st[1] === 'cushions') { for (q = 0; q < 5; q++) g.rrect(x - 0.75, GY + 0.92 + q * 0.13, 0.6, 0.12, 0.05, { fill: q % 2 ? '#b8402f' : '#c9953a', stroke: INK, lw: 'hair' }); if (g.px > 10) for (q = 0; q < 3; q++) g.ellipse(x + 0.2 + q * 0.3, GY + 1.6, 0.26, 0.05, { fill: '#d8c27a', stroke: INK, lw: 'hair' }); }
    });
    /* the barber's stool at the end of the row */
    K.chair(g, -85.6, GY, { type: 'stool' });
  });
  [-1, 1].forEach(function (s) {
    S.back({ z: -31, name: 'bollards ' + s, bbox: s < 0 ? [-98, -0.5, -93, 2] : [93, -0.5, 98, 2] }, function (g) {
      /* a ring of travertine posts 17.5 m out; those beyond the cut recede along the curve */
      for (var i = 3; i >= 0; i--) { var x = s * (95.8 - i * 0.55 - i * i * 0.08), k = 1 - i * 0.1, a = hz(col.trav, i * 0.12);
        g.path(function (c) { c.moveTo(x - 0.37 * k, GY); c.lineTo(x - 0.37 * k, GY + 1.45 * k); c.quadraticCurveTo(x, GY + 1.95 * k, x + 0.37 * k, GY + 1.45 * k); c.lineTo(x + 0.37 * k, GY); c.closePath(); }, { fill: a, stroke: i ? FINK : INK, lw: i ? 'hair' : 'obj' });
        if (!i && g.px > 20) { g.circle(x - 0.2 * s, GY + 0.6, 0.05, INK); g.circle(x - 0.2 * s, GY + 1.2, 0.05, INK); } }
    });
  });
  /* ---------------- north piazza: sailors' ground store, water trough, litters ---------------- */
  S.back({ z: -28, name: 'north piazza', bbox: [83, -0.5, 120, 4.2] }, function (g) {
    var i;
    /* lean-to store with rope coils, blocks and a tar boiler */
    g.poly([99.6, GY + 3.4, 112.6, GY + 2.6, 112.6, GY + 2.4, 99.6, GY + 3.2], { fill: '#8f5a3f', stroke: INK, lw: 'obj' });
    [100, 104, 108, 112.2].forEach(function (x, k) { g.rect(x - 0.08, GY, 0.16, 3.2 - k * 0.26, { fill: col.timberDk, stroke: INK, lw: 'hair' }); });
    g.rect(100, GY, 12.2, 2.3, { fill: '#6f5a44', alpha: 0.45 });
    for (i = 0; i < 5; i++) { g.ellipse(101 + i * 0.95, GY + 0.16, 0.38, 0.16, { fill: col.rope, stroke: INK, lw: 'fine' }); g.ellipse(101 + i * 0.95, GY + 0.32, 0.36, 0.15, { fill: col.rope, stroke: INK, lw: 'fine' }); if (i % 2) g.ellipse(101 + i * 0.95, GY + 0.48, 0.34, 0.14, { fill: col.rope, stroke: INK, lw: 'fine' }); }
    for (i = 0; i < 4; i++) g.rect(106.2 + i * 0.4, GY + 1.5, 0.22, 0.34, { fill: col.timber, stroke: INK, lw: 'hair' });
    g.rect(109.6, GY, 0.9, 0.7, { fill: '#3a3230', stroke: INK, lw: 'fine' }); g.rect(109.5, GY + 0.7, 1.1, 0.14, { fill: '#2a2424', stroke: INK, lw: 'hair' });
    /* two 12 m spare spars on trestles */
    [113.6, 119.5, 124.6].forEach(function (x) { g.poly([x - 0.4, GY, x, GY + 0.8, x + 0.4, GY], { stroke: col.timberDk, lw: 2 }); });
    K.bar(g, [[113, GY + 0.9], [125.2, GY + 0.9]], 0.36, col.timber); K.bar(g, [[113.4, GY + 1.24], [125, GY + 1.2]], 0.3, col.timber);
    /* stone water trough */
    g.rect(88.8, GY, 2.4, 0.7, { fill: col.travSh, stroke: INK, lw: 'obj' }); g.rect(88.95, GY + 0.5, 2.1, 0.14, { fill: col.water });
    /* wreath and palm-branch seller's stand */
    g.rect(117.4, GY, 0.08, 2.2, { fill: col.timberDk }); g.rect(118.6, GY, 0.08, 2.2, { fill: col.timberDk }); g.rect(117.2, GY + 2.1, 1.7, 0.1, { fill: col.timber, stroke: INK, lw: 'hair' });
    if (g.px > 8) { for (i = 0; i < 4; i++) g.circle(117.55 + i * 0.32, GY + 1.85, 0.14, { stroke: '#5f8a4a', lw: 2 }); for (i = 0; i < 3; i++) g.quad(118.9 + i * 0.15, GY, 119.4 + i * 0.2, GY + 1.3, 119.2 + i * 0.3, GY + 2.2, { stroke: '#6f9a4a', lw: 2 }); }
  });
  /* two litters waiting (lecticae) */
  C.litter = function (g, x, y, c) {
    g.rect(x - 1.0, y + 0.55, 2.0, 0.5, { fill: c || '#7a4f9a', stroke: INK, lw: 'obj' }); g.rect(x - 1.0, y + 1.05, 2.0, 0.75, { fill: col.linen, stroke: INK, lw: 'fine' }); g.rect(x - 1.1, y + 1.8, 2.2, 0.12, { fill: c || '#7a4f9a', stroke: INK, lw: 'fine' });
    g.rect(x - 2.0, y + 0.62, 4.0, 0.09, { fill: col.timber, stroke: INK, lw: 'hair' });
    g.rect(x - 0.95, y, 0.07, 0.55, col.timberDk); g.rect(x + 0.88, y, 0.07, 0.55, col.timberDk);
  };
  S.back({ z: -27, name: 'litters', bbox: [84, -0.5, 88.5, 2], minPx: 4 }, function (g) { C.litter(g, 86.2, GY, '#6f8f9a'); });

  /* smoke: the sausage brazier (south) and the sailors' tar boiler (north), leaning to +x */
  /* r3: wisps instead of balloons: two or three thin wavy strokes rising and drifting downwind (+x) */
  [[-109.2, 0.3, '#8a8a90', 3.2], [110, 0.5, '#4a4a52', 4.2]].forEach(function (P, n) {
    S.fx({ z: 4, name: n ? 'tar smoke' : 'brazier smoke', bbox: [P[0] - 1, P[1], P[0] + 4, P[1] + P[3] + 1], minPx: 5 }, function (g, t) {
      var c = g.ctx, k, j;
      for (k = 0; k < 3; k++) { c.beginPath(); var ph = t * 0.9 + k * 2.1;
        for (j = 0; j <= 14; j++) { var f = j / 14, x = P[0] + 0.1 * k + f * f * 2.2 + 0.18 * f * Math.sin(ph * 1.7 + f * 9), y = P[1] + f * P[3]; if (j) c.lineTo(x, y); else c.moveTo(x, y); }
        g.paint({ stroke: P[2], lw: 1.4 - k * 0.3, alpha: 0.45 - k * 0.1 }); }
    });
  });

  /* clouds, swifts, a kite */
  S.under({ name: 'clouds', bbox: false }, function (g, t) {
    for (var i = 0; i < 6; i++) K.cloud(g, -190 + XS.loop(t * 1.5, 380, i / 6) * 380, 52 + (i * 37 % 15), 16 + (i * 53 % 11), { color: '#f6f6f0', seed: i + 2 });
  });
  S.flock({ kind: 'bird', n: 14, area: [-70, 38, 70, 64], speed: 9, size: 0.45, color: '#2c2f3a', seed: 4, minPx: 4 });
  S.flock({ kind: 'bird', n: 6, area: [-140, 6, -85, 30], speed: 5, size: 0.4, color: '#8a8d92', seed: 9, minPx: 6 });
  S.mid({ z: 1, name: 'kite', bbox: false, minPx: 3 }, function (g, t) { K.bird(g, 30 + 34 * Math.cos(t * 0.11), 65 + 3 * Math.sin(t * 0.22), 1.5, { color: '#5b4632', facing: Math.sin(t * 0.11) > 0 ? -1 : 1, rate: 0.8 }); });
});
