/* BURJ part — round 3: spire and pinnacle life (dossier Z33/Z34). Weld seams every 5 m on the pinnacle pipe (it was
   assembled from 5 m sections), strobe housings, the tip platform and anemometer, two rope-access technicians on
   the cat-ladder. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, INK = XS.INK, C = XS.costume;
  S.front({ z: 1, name: 'pinnacle seams', bbox: [-1.6, 640, 7.6, 830.5], minPx: 2.5 }, function (g) {
    var y, px = g.px;
    for (y = 755; y < 828; y += 5) { var h = G.hw(y) + 0.05; g.rect(-h, y - 0.06, 2 * h, 0.12, { fill: '#aeb6bb', stroke: px > 8 ? INK : undefined, lw: 'hair' });
      if (px > 14) { g.dots([-h * 0.6, y, -h * 0.2, y, h * 0.2, y, h * 0.6, y], 0.03, '#59616d'); if (px > 30) g.text((y - 750) / 5 + 1 + '', h + 0.15, y + 0.15, { size: 0.16, fill: '#8d979d', font: 'mono', align: 'left' }); } }
    /* strobe housings: a grey pod with a white lens, on a bracket */
    [[0, 828.3, 0], [1.1, 750.3, 1], [G.hw(705), 705, 1], [G.hw(660), 660, 1], [-G.hw(705), 705, -1], [-G.hw(660), 660, -1]].forEach(function (s) {
      var x = s[0], yy = s[1], d = s[2];
      if (d) g.rect(d > 0 ? x : x - 0.25, yy - 0.06, 0.25, 0.12, '#5d666e');
      var cx = x + d * 0.42; g.rect(cx - 0.2, yy - 0.22, 0.4, 0.3, { fill: '#59616d', stroke: INK, lw: 'hair' }); g.rrect(cx - 0.14, yy + 0.08, 0.28, 0.2, 0.08, { fill: '#f4f7f8', stroke: INK, lw: 'hair' });
    });
    /* tip platform: a small grated ring with a rail, for the anemometer and strobe service */
    g.rect(-0.95, 827.9, 1.9, 0.1, { fill: '#5d666e', stroke: INK, lw: 'hair' }); if (px > 8) K.railing(g, -0.9, 828, 0.9, 828, { h: 0.6, posts: 0.45, color: '#8d979d' });
    if (px > 10) g.text('828.0', 1.15, 827.95, { size: 0.2, fill: '#59616d', font: 'mono', align: 'left' });
  });
  /* anemometer cups: they spin with the wind */
  S.mid({ z: 40, name: 'anemometer', bbox: [0.3, 825.6, 1.6, 827], minPx: 6 }, function (g, t) {
    var w = 2 + 10 * (S.state.wind || 0), a = t * w, i; g.line(0.9, 826.3, 0.9, 826.75, { stroke: INK, lw: 'hair' });
    for (i = 0; i < 3; i++) { var u = a + i * 2.094, x = 0.9 + 0.32 * Math.cos(u); g.line(0.9, 826.75, x, 826.75, { stroke: INK, lw: 'hair' }); g.circle(x, 826.75, 0.06 * (0.5 + 0.5 * Math.abs(Math.sin(u))), { fill: '#f4f7f8', stroke: INK, lw: 'hair' }); }
  });
  /* two rope-access technicians on the cat-ladder (x ≈ -1.4), clipped on, climbing slowly with rests at the platforms */
  var lx = -1.4, stops = [];
  var route = [[lx, 641.0]]; for (var y = 647; y <= 747; y += 6) route.push([lx, y]);
  route.forEach(function (p, i) { if (i && i % 3 === 0) stops.push({ i: i, dur: 14, pose: 'hang', note: 'Resting on the lanyard: 6 m of ladder done, another 6 to the next platform.' }); });
  ['Rope-access technician', 'Rope-access technician (second)'].forEach(function (role, k) {
    S.walker({ name: k ? 'Tomasz Nowak' : 'Aisha Rahman', role: role, note: k ? 'Climbing second, carrying the spare strobe unit in a bag on a lanyard.' : 'Climbing the spire ladder to inspect the guide collar at 750 m. Two points of contact, always clipped on.',
      costume: C.technician(970 + k, { top: k ? '#e3c62f' : '#e8742a', bottom: k ? '#3d5a80' : '#22252c', hat: 'helmet', hatColor: k ? '#f4f1e8' : '#c8372d', pack: true, packColor: k ? '#c8372d' : '#22252c' }), route: route.map(function (p) { return [p[0], p[1] - k * 4]; }), mode: 'pingpong', speed: 0.3, z: 30, stops: stops, offset: 40 + k * 90 });
  });
  /* round 4: the spire's insides at close zoom — grated maintenance platforms every ~4 m (46 levels in all), a cable tray
     and riser up the pipe side, and a third technician resting, clipped to the platform at 690 m */
  S.back({ z: -24, name: 'spire platforms', bbox: [-6, 640, 6, 756], minPx: 5 }, function (g) {
    var y, px = g.px, c = g.ctx;
    for (y = 644; y < 754; y += 4) { var h = G.hw(y) - 0.15; if (h < 0.8) continue; g.rect(-h, y - 0.05, h - 1.9, 0.08, { fill: '#7d878e', stroke: INK, lw: 'hair' }); g.rect(-0.9, y - 0.05, h + 0.9, 0.08, { fill: '#7d878e', stroke: INK, lw: 'hair' });
      if (px > 14) { c.beginPath(); for (var x = -h + 0.1; x < h; x += 0.12) { if (x > -1.9 && x < -0.9) continue; c.moveTo(x, y - 0.05); c.lineTo(x, y + 0.03); } g.paint({ stroke: '#59616d', lw: 'hair' }); if (px > 22) g.text('P' + Math.round((y - 640) / 4 + 1), h - 0.3, y + 0.12, { size: 0.12, fill: '#59616d', font: 'mono' }); } }
    g.rect(0.75, 641, 0.18, 113, { fill: '#a8b0b5', stroke: INK, lw: 'hair' }); g.rect(1.05, 641, 0.08, 113, '#c8372d');      // cable tray (strobe + aviation-light feeds) and the riser beside it
    if (px > 10) { c.beginPath(); for (y = 642; y < 754; y += 1) { c.moveTo(0.72, y); c.lineTo(1.16, y); } g.paint({ stroke: '#59616d', lw: 'hair' }); g.text('STROBE FEED', 0.84, 700, { size: 0.12, fill: '#3a424c', font: 'mono', angle: Math.PI / 2 }); }
  });
  S.person({ name: 'Ravi Menon', role: 'Rope-access technician (resting)', note: 'Clipped to the platform at 690 m, eating a date bar. The anemometer says the wind is fine; his legs disagree.', costume: C.technician(975, { top: '#2f6fb2', hat: 'helmet', hatColor: '#e3c62f', pack: true, packColor: '#e8742a' }), at: [2.0, 692.03], facing: -1, pose: 'sitGround', prop: 'bottle', minPx: 4, z: 30 });
  /* (the 10-minute figure at the tip lives in z-sky.js: 'Somebody on the very top') */
});
