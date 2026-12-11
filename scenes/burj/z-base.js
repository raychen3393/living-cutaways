/* BURJ part — shared furniture stamps (G.F.*), then the base of the tower: B2 parking + water plant, B1 dock /
   laundry / control room, Concourse arrival gallery, Ground hotel lobby, L1–L3 hotel public floors; their people. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, M = XS.mat, P = G.P, Y = G.Y, INK = XS.INK, box = G.box, hash = XS.hash, C = XS.costume, sin = Math.sin;
  var F = G.F = {}, fine = { stroke: INK, lw: 'fine' }, hair = { stroke: INK, lw: 'hair' };
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  F.sofa = function (g, x, y, w, col, dir) { col = col || '#7d6b5d'; g.rrect(x, y + 0.12, w, 0.38, 0.1, st(col)); g.rrect(dir < 0 ? x + w - 0.28 : x, y + 0.12, 0.28, 0.85, 0.1, st(XS.col.shade(col, -0.12))); if (g.px > 14) { g.line(x + w / 2, y + 0.14, x + w / 2, y + 0.5, hair); g.rrect(x + (dir < 0 ? 0.2 : w - 0.7), y + 0.5, 0.45, 0.3, 0.08, st('#d6a94a', 'hair')); } };
  F.tv = function (g, x, y, w) { g.rect(x, y + 1.05, w, w * 0.56, st('#1d2230')); if (g.px > 10) g.rect(x + 0.06, y + 1.11, w - 0.12, w * 0.56 - 0.12, hash(x, y) > 0.5 ? '#3f6fa8' : '#5a8f6a'); g.rect(x - 0.1, y, w + 0.2, 0.42, st('#5a4638', 'hair')); };
  F.plant = function (g, x, y, h) { g.poly([x - 0.18, y + 0.36, x + 0.18, y + 0.36, x + 0.13, y, x - 0.13, y], st('#c9a877', 'hair')); K.shrub(g, x, y + 0.34, h || 0.8); };
  F.kitchen = function (g, x, y, w, col) { g.rect(x, y, w, 0.9, st(col || '#d9d2c4')); g.rect(x, y + 0.86, w, 0.07, st('#3d424c', 'hair')); g.rect(x, y + 1.55, w, 0.7, st(col || '#d9d2c4')); if (g.px > 10) { for (var i = 1; i < w / 0.6; i++) { g.line(x + i * 0.6, y, x + i * 0.6, y + 0.86, hair); g.line(x + i * 0.6, y + 1.55, x + i * 0.6, y + 2.25, hair); } g.rect(x + w - 0.55, y + 0.93, 0.3, 0.22, st('#c9cfd3', 'hair')); g.rect(x + 0.2, y + 0.93, 0.45, 0.05, '#22252c'); } };
  F.desk = function (g, x, y, w, n) { K.table(g, x, y, w, { h: 0.74, color: '#d9d2c4' }); for (var i = 0; i < (n || 1); i++) { var sx = x + 0.25 + i * (w - 0.5) / Math.max(1, n || 1); g.rect(sx, y + 0.9, 0.55, 0.36, st('#22252c', 'hair')); if (g.px > 12) g.rect(sx + 0.04, y + 0.94, 0.47, 0.28, hash(sx, y) > 0.5 ? '#8fd0e8' : '#eef1f2'); g.line(sx + 0.27, y + 0.76, sx + 0.27, y + 0.9, fine); } };
  F.piano = function (g, x, y, grand) { if (grand) { g.path(function (c) { c.moveTo(x, y + 0.75); c.lineTo(x + 2.3, y + 0.75); c.quadraticCurveTo(x + 2.4, y + 1.05, x + 1.5, y + 1.0); c.lineTo(x, y + 1.0); c.closePath(); }, st('#15171d')); g.poly([x + 0.5, y + 1.0, x + 2.2, y + 1.75, x + 2.25, y + 1.0], st('#22252c', 'hair')); [x + 0.15, x + 1.2, x + 2.1].forEach(function (lx) { g.rect(lx, y, 0.08, 0.75, '#15171d'); }); g.rect(x - 0.05, y + 0.72, 0.3, 0.08, '#f4f1e8'); } else { g.rect(x, y, 1.5, 1.25, st('#3b2a22')); g.rect(x - 0.05, y + 0.7, 1.6, 0.1, st('#f4f1e8', 'hair')); } };
  F.treadmill = function (g, x, y, dir) { g.rect(x, y + 0.1, 1.7, 0.14, st('#22252c', 'hair')); var hx = dir > 0 ? x + 1.6 : x + 0.1; g.line(hx, y + 0.2, hx + dir * 0.15, y + 1.3, { stroke: '#59616d', lw: 'obj' }); g.rect(hx + dir * 0.15 - 0.2, y + 1.25, 0.4, 0.22, st('#3d424c', 'hair')); };
  F.art = function (g, x, y, w, h, seed) {             // six picture styles, seeded, so no two walls hang the same print
    g.rect(x, y, w, h, st(seed % 5 === 0 ? '#3b2a22' : '#f4f1e8', 'hair')); if (g.px < 9) return;
    var r = XS.rand(seed * 7 + 3), sty = r.int(0, 5), pal = ['#c8372d', '#2f6fb2', '#d6a94a', '#3f8f5a', '#6c5fb5', '#e8742a', '#1b2238', '#7fb3d1'], a = r.pick(pal), b = r.pick(pal), i, x1 = x + 0.06, y1 = y + 0.06, iw = w - 0.12, ih = h - 0.12;
    if (sty === 0) { g.rect(x1, y1, iw, ih, a); g.circle(x + w * (0.3 + r() * 0.4), y + h * 0.5, Math.min(w, h) * 0.2, r.pick(['#f4f1e8', '#1b2238', '#e7dfcf'])); }
    else if (sty === 1) { g.rect(x1, y1, iw, ih, '#e9d9b4'); g.rect(x1, y1, iw, ih * 0.35, '#d6a94a'); g.poly([x1, y1 + ih * 0.35, x1 + iw * 0.3, y1 + ih * 0.6, x1 + iw * 0.55, y1 + ih * 0.38, x1 + iw, y1 + ih * 0.5, x1 + iw, y1 + ih * 0.35], '#c9a973'); g.circle(x1 + iw * 0.78, y1 + ih * 0.78, ih * 0.1, '#e8742a'); }   // dunes at sunset
    else if (sty === 2) { for (i = 0; i < 4; i++) g.rect(x1 + iw * i / 4, y1, iw / 4, ih, i % 2 ? a : b); }                                   // colour-field stripes
    else if (sty === 3) { g.rect(x1, y1, iw, ih, '#f6f0e2'); g.path(function (c) { c.moveTo(x1 + iw * 0.15, y1 + ih * 0.4); c.bezierCurveTo(x1 + iw * 0.35, y1 + ih * 0.9, x1 + iw * 0.6, y1 + ih * 0.1, x1 + iw * 0.85, y1 + ih * 0.6); }, { stroke: '#1b2238', lwWorld: 0.035, minLw: 0.7 }); g.circle(x1 + iw * 0.5, y1 + ih * 0.25, 0.025, '#c8372d'); }   // calligraphy
    else if (sty === 4) { g.rect(x1, y1, iw, ih, '#bcd6e0'); g.rect(x1 + iw * 0.45, y1, iw * 0.1, ih * 0.85, '#7d9aa9'); g.poly([x1 + iw * 0.47, y1 + ih * 0.85, x1 + iw * 0.5, y1 + ih, x1 + iw * 0.53, y1 + ih * 0.85], '#7d9aa9'); g.rect(x1, y1, iw, ih * 0.12, '#58a6b0'); }   // the tower, of course
    else { g.rect(x1, y1, iw, ih, '#efe6d6'); for (i = 0; i < 3; i++) g.rect(x1 + iw * (0.1 + i * 0.3), y1 + ih * 0.15, iw * 0.22, ih * 0.7, r.pick(pal)); }   // three small prints
  };
  /* a proper bed: plinth, padded headboard, mattress, two pillows, duvet with a turned-down fold and a throw */
  F.bed = function (g, x, y, w, duvet, o) {
    o = o || {}; var px = g.px, hb = o.headH || 1.05, d = duvet || '#f4f1e8';
    if (px < 6) { g.rect(x, y, w, 0.55, d); g.rect(x, y, 0.12, hb, '#8a6f52'); return; }
    g.rrect(x - 0.02, y + 0.02, 0.16, hb, 0.06, st(o.head || '#b9a58c', 'fine'));                                   // headboard
    g.rect(x + 0.12, y + 0.05, w - 0.12, 0.25, st(o.frame || '#6a5444', 'hair'));                                   // plinth
    g.rect(x + 0.14, y + 0.3, w - 0.16, 0.18, st('#f4f1e8', 'hair'));                                               // mattress
    g.rrect(x + 0.18, y + 0.47, 0.42, 0.2, 0.08, st('#ffffff', 'hair')); if (px > 12) g.rrect(x + 0.24, y + 0.6, 0.38, 0.17, 0.07, st('#ece6da', 'hair'));
    g.path(function (c) { c.moveTo(x + 0.66, y + 0.46); c.quadraticCurveTo(x + 0.7, y + 0.66, x + 0.9, y + 0.64); c.lineTo(w + x - 0.08, y + 0.6); c.quadraticCurveTo(x + w + 0.02, y + 0.5, x + w - 0.02, y + 0.22); c.lineTo(x + 0.66, y + 0.22); c.closePath(); }, st(d, 'fine'));
    if (px > 10) { g.rect(x + 0.66, y + 0.52, 0.32, 0.1, st(XS.col.shade(d, 0.25), 'hair')); g.rect(x + w * 0.62, y + 0.24, w * 0.3, 0.38, { fill: o.throw || XS.col.shade(d, -0.3), alpha: 0.85 }); }
    if (px > 18) g.line(x + 1.1, y + 0.6, x + 1.5, y + 0.3, { stroke: XS.col.shade(d, -0.2), lw: 'hair' });
  };
  F.boxes = function (g, x, y, n, seed) { var r = XS.rand(seed || 1), cx = x; for (var i = 0; i < n; i++) { var w = 0.45 + r() * 0.25, h = 0.35 + r() * 0.2, yy = y; if (i % 3 === 2) { yy = y + 0.45; cx -= 0.55; } g.rect(cx, yy, w, h, st('#c9a26c', 'hair')); if (g.px > 14) { g.line(cx, yy + h * 0.6, cx + w, yy + h * 0.6, { stroke: '#a8834f', lw: 'hair' }); g.rect(cx + w * 0.4, yy, w * 0.2, h, { fill: '#e8dcbc', alpha: 0.7 }); } cx += w + 0.08; } };
  F.lamp = function (g, x, y) { g.line(x, y, x, y + 1.5, fine); g.poly([x - 0.2, y + 1.45, x + 0.2, y + 1.45, x + 0.12, y + 1.8, x - 0.12, y + 1.8], st('#e0a445', 'hair')); };
  F.roundTable = function (g, x, y, w, cloth) { g.poly([x - w / 2, y + 0.74, x + w / 2, y + 0.74, x + w / 2 - 0.08, y + 0.08, x - w / 2 + 0.08, y + 0.08], st(cloth || '#f4f1e8', 'hair')); if (g.px > 12) { for (var i = 0; i < 3; i++) g.ellipse(x - w / 2 + 0.3 + i * (w - 0.6) / 2, y + 0.77, 0.13, 0.03, st('#ffffff', 'hair')); g.rect(x - 0.03, y + 0.74, 0.06, 0.3, '#3f8f5a'); g.circle(x, y + 1.08, 0.1, '#c8372d'); } };
  F.diningSet = function (g, x, y, w, cloth) { K.chair(g, x - w / 2 - 0.3, y, { facing: 1, color: '#5a4638' }); K.chair(g, x + w / 2 + 0.3, y, { facing: -1, color: '#5a4638' }); F.roundTable(g, x, y, w, cloth); };
  F.wardrobe = function (g, x, y, w) { g.rect(x, y, w, 2.1, st('#8a6f52')); g.line(x + w / 2, y, x + w / 2, y + 2.1, hair); };
  F.rug = function (g, x, y, w, col) { g.rect(x, y + 0.09, w, 0.04, col || '#8c2f2a'); };
  F.telescope = function (g, x, y) { g.rect(x - 0.08, y, 0.16, 1.2, st('#3b3f47', 'hair')); g.rrect(x - 0.3, y + 1.15, 0.6, 0.4, 0.08, st('#d6a94a', 'hair')); if (g.px > 14) g.rect(x - 0.2, y + 1.22, 0.4, 0.24, '#8fd0e8'); };
  /* plant-room machines */
  F.pump = function (g, x, y, col) { g.rect(x, y, 1.5, 0.15, st('#59616d', 'hair')); g.rrect(x + 0.1, y + 0.15, 0.75, 0.6, 0.12, st(col || '#3f8f5a')); g.circle(x + 1.15, y + 0.5, 0.33, st('#8d969c')); g.rect(x + 0.85, y + 0.38, 0.12, 0.18, '#e3c62f'); };
  F.vpump = function (g, x, y, col) { g.rect(x - 0.3, y, 0.6, 0.12, '#59616d'); g.rrect(x - 0.22, y + 0.12, 0.44, 1.0, 0.08, st('#c9cfd3')); g.rrect(x - 0.27, y + 1.12, 0.54, 0.6, 0.1, st(col || P.cold)); };
  F.hx = function (g, x, y) { g.rect(x, y, 0.14, 2.4, st('#2f6fb2')); g.rect(x + 1.06, y, 0.14, 2.4, st('#2f6fb2')); g.rect(x + 0.14, y + 0.25, 0.92, 2.0, st('#c9cfd3', 'hair')); if (g.px > 9) { var c = g.ctx; c.beginPath(); for (var i = 1; i < 12; i++) { c.moveTo(x + 0.14 + i * 0.077, y + 0.25); c.lineTo(x + 0.14 + i * 0.077, y + 2.25); } g.paint(hair); } g.circle(x + 0.07, y + 2.0, 0.09, P.chs); g.circle(x + 0.07, y + 0.5, 0.09, P.chr); };
  F.ahu = function (g, x, y, w) { g.rect(x, y + 0.2, w, 2.5, st('#d7dcde')); g.rect(x, y, w, 0.2, st('#59616d', 'hair')); g.line(x + w * 0.33, y + 0.2, x + w * 0.33, y + 2.7, fine); g.line(x + w * 0.62, y + 0.2, x + w * 0.62, y + 2.7, fine); if (g.px > 8) { for (var i = 0; i < 6; i++) g.line(x + w * 0.36 + i * w * 0.045, y + 0.4, x + w * 0.36 + i * w * 0.045, y + 2.5, { stroke: P.chs, lw: 'fine' }); g.rect(x + w * 0.66, y + 0.4, w * 0.3, 2.1, st(hash(x, y) > 0.5 ? '#f4f1e8' : '#cdb58a', 'hair')); g.circle(x + w * 0.165, y + 1.45, 0.95, st('#b9c0c4', 'hair')); } };
  F.trafo = function (g, x, y) { g.rect(x, y, 2.2, 2.4, { stroke: '#59616d', lw: 'fine', fill: '#cfd3d4' }); if (g.px > 7) { for (var i = 0; i < 3; i++) g.rrect(x + 0.2 + i * 0.65, y + 0.3, 0.5, 1.5, 0.1, st('#b5562a', 'hair')); g.rect(x + 0.15, y + 1.9, 1.9, 0.18, st('#3d424c', 'hair')); var c = g.ctx; c.beginPath(); for (i = 0; i < 9; i++) { c.moveTo(x + i * 0.27, y); c.lineTo(x + i * 0.27, y + 2.4); } g.paint({ stroke: '#8d969c', lw: 'hair' }); g.poly([x + 0.95, y + 2.05, x + 1.1, y + 2.33, x + 1.25, y + 2.05], st('#e3c62f', 'hair')); } };
  F.switchgear = function (g, x, y, w) { for (var i = 0; i < w / 0.8; i++) { g.rect(x + i * 0.8, y, 0.8, 2.2, st('#b9c0c4', 'hair')); if (g.px > 10) { g.rect(x + i * 0.8 + 0.2, y + 1.5, 0.4, 0.3, '#22252c'); g.circle(x + i * 0.8 + 0.25, y + 1.2, 0.05, i % 3 ? '#3f8f5a' : '#c8372d'); g.rect(x + i * 0.8 + 0.5, y + 0.8, 0.08, 0.3, '#22252c'); } } };
  F.car = function (g, x, y, i) { var cols = ['#f1f1ee', '#f1f1ee', '#c7ccd0', '#f1f1ee', '#22252c', '#c7ccd0', '#f1f1ee', '#8a8f96', '#f1f1ee', '#3d5a80']; G.car(g, x, y, i % 2 ? 1 : -1, i === 17 ? '#e8742a' : cols[i % 10], i === 17 ? 'super' : i % 4 === 1 ? 'suv' : 'car'); };
  /* costumes used all over the tower */
  var CO = G.CO = {
    tech: function (s) { return C.technician(s, { top: '#2b3a67', bottom: '#2b3a67', hat: 'hardhat', hatColor: '#e3c62f' }); },
    hstaff: function (s) { return C.office(s, { top: '#3a3a42', bottom: '#2e2f38' }); },
    keeper: function (s) { return C.cleaner(s, { top: '#b9bcc0', bottom: '#59616d', garmentColor: '#b9bcc0' }); },
    guide: function (s) { return C.office(s, { top: '#f4f1e8', sash: '#1f8f8a', bottom: '#2e2f38' }); },
    sec: function (s) { return C.guardModern(s); },
    resident: function (s) { return C.mix(['gulfMan', 'gulfWoman', 'office', 'tourist', 'commuter', 'tourist'], s); },
    robe: function (s) { return C.tourist(s, { garment: 'robe', garmentColor: '#f4f1e8', hat: 'none', barefoot: true }); },
    kid: function (s) { return C.child(s); }
  };

  /* =========================== B2: parking, incoming water, condensate tank =========================== */
  S.back({ z: -30, name: 'B2 fit', bbox: [-110, G.B2, 112, G.B1], minPx: 3 }, function (g) {
    var y = G.B2 + 0.06, x, i = 0, px = g.px;
    for (x = -104; x < 108; x += 5.6) { if ((x > -44 && x < 44) || Math.abs(x % 9) < 0.01) continue; i++; if (hash(i, 3) > 0.14) F.car(g, x, y, i); if (px > 12) g.text('' + (200 + i), x, y + 2.35, { size: 0.3, fill: '#8d969c' }); }
    g.line(-110, G.B1 - 0.75, 112, G.B1 - 0.75, { stroke: P.fire, lwWorld: 0.1, minLw: 0.6 }); g.line(-110, G.B1 - 0.95, 112, G.B1 - 0.95, { stroke: '#8d969c', lwWorld: 0.22, minLw: 0.6 });   // sprinkler main, cable tray
    /* incoming water room: municipal main, two break tanks (drawn dynamic in z-plant), transfer pumps PS-0 */
    g.line(-110, -9.5, -40, -9.5, { stroke: P.cold, lwWorld: 0.4, minLw: 1 }); K.pipe(g, [[-40, -9.5], [-38.5, -9.5], [-38.5, -8.9]], 0.4, { color: P.cold, flanges: true });
    [-19.5, -18.3, -17.1, -15.9].forEach(function (x) { F.vpump(g, x, y); });
    K.pipe(g, [[-15.2, y + 0.5], [-14.4, y + 0.5], [-14.4, G.B1 - 1.25], [6.6, G.B1 - 1.25]], 0.25, { color: P.cold });
    g.rect(-13.6, y, 0.9, 1.9, st('#c9cfd3')); if (px > 12) { g.circle(-13.15, y + 1.5, 0.08, '#c8372d'); g.text('CP', -13.15, y + 1.0, { size: 0.3, fill: INK }); }        // cathodic-protection cabinet
    /* condensate holding tank is dynamic (z-plant); irrigation pump and the district-cooling mains */
    F.pump(g, 26.5, y, '#3f8f5a'); K.pipe(g, [[7.9, G.B1 - 1.5], [15.5, G.B1 - 1.5], [15.5, y + 2.4]], 0.16, { color: P.cond });
    g.line(7.05, G.B1 - 1.1, 112, G.B1 - 1.1, { stroke: P.chs, lwWorld: 0.3, minLw: 1 }); g.line(7.27, G.B1 - 1.5, 112, G.B1 - 1.5, { stroke: P.chr, lwWorld: 0.3, minLw: 1 });
    if (px > 7) { [[-6.2, G.B1 - 1.5], [-3.4, G.CON - 1.5], [2.2, G.CON - 1.5], [5, -1.5]].forEach(function (p) { g.rect(p[0] - 0.5, p[1], 0.3, 0.9, st('#c8372d', 'hair')); g.rect(p[0] + 0.2, p[1], 0.3, 0.9, st('#c8372d', 'hair')); }); }      // lift pit buffers
    if (px > 9) for (x = -100; x < 110; x += 26) { g.rrect(x, G.B1 - 1.45, 1.6, 0.4, 0.2, st('#8d969c', 'hair')); }                 // jet fans
  });
  /* =========================== B1: control room, laundry, canteen, loading dock, generators =========================== */
  S.back({ z: -30, name: 'B1 fit', bbox: [-70, G.B1, 112, G.CON], minPx: 3 }, function (g) {
    var y = G.B1, px = g.px, i;
    for (i = 0; i < 24; i++) { var mx = -54 + (i % 12) * 1.25, my = y + 1.2 + Math.floor(i / 12) * 0.85; g.rect(mx, my, 1.1, 0.72, st('#11141c', 'hair')); if (px > 7) g.rect(mx + 0.06, my + 0.06, 0.98, 0.6, ['#3f6fa8', '#5a8f6a', '#59616d', '#7a5c3a'][i % 4]); }
    [-52, -47.5, -43].forEach(function (x) { K.console(g, x, y, 2.6, 0.9, { seed: x }); });
    /* fire command: a mimic panel of the tower — a tiny picture of the tower inside the tower */
    g.rect(-36.5, y + 0.5, 2.0, 2.2, st('#22252c')); if (px > 7) { g.poly([-35.5, y + 0.6, -35.2, y + 0.6, -35.33, y + 2.6], '#8fd0e8'); for (i = 0; i < 9; i++) g.circle(-35.35 + (i % 2) * 0.05, y + 0.75 + i * 0.18, 0.035, i === 4 ? '#e3c62f' : '#5fd08a'); }
    [-31, -29.4, -27.8, -26.2].forEach(function (x, k) { K.rack(g, x, y, 1.2, 2.1, { seed: k }); });
    K.locker(g, -22.5, y, 3, 1.9, { color: '#59616d' });
    /* laundry: washer-extractors (drums spin in mech), flatwork ironer, linen cages; canteen */
    [17, 19.6, 22.2].forEach(function (x) { g.rrect(x, y, 2.1, 2.3, 0.15, st('#c9cfd3')); g.circle(x + 1.05, y + 1.15, 0.82, st('#22303f')); });
    g.rect(27, y, 4.2, 1.1, st('#b9c0c4')); g.rect(27.2, y + 1.1, 3.8, 0.3, st('#f4f1e8', 'hair')); g.rect(33.2, y + 0.12, 1.1, 1.6, { fill: '#f4f1e8', stroke: '#59616d', lw: 'fine' }); if (px > 10) { for (var rc = 1; rc < 4; rc++) g.line(33.2, y + 0.12 + rc * 0.4, 34.3, y + 0.12 + rc * 0.4, { stroke: '#59616d', lw: 'hair' }); } g.circle(33.35, y + 0.06, 0.06, '#22252c'); g.circle(34.15, y + 0.06, 0.06, '#22252c');   // steel roll cage of linen
    for (i = 0; i < 4; i++) { K.table(g, 38.5 + i * 3.6, y, 1.6, { items: 'food' }); K.bench(g, 38.0 + i * 3.6, y, 0.45); K.bench(g, 40.15 + i * 3.6, y, 0.45); }
    /* dock: two box trucks (static, backed in), pallets; three standby generators with flues */
    G.car(g, 98, y, -1, '#f1f1ee', 'truck'); G.car(g, 88, y, -1, '#f1f1ee', 'truck'); K.pallet(g, 82, y, 1.2); K.crate(g, 82.1, y + 0.15, 1.0, 0.8); K.pallet(g, 79, y, 1.2); K.sack(g, 79.2, y + 0.15, 0.8, { n: 3 });
    [62, 68.5, 75].forEach(function (x) { K.generator(g, x - 14 + 14, y, 5.2, 2.0, {}); });
    K.railing(g, 61.5, y, 80.8, y, { h: 1.1, color: '#e3c62f', posts: 6 }); if (px > 10) g.text('GENERATORS · KEEP CLEAR', 71, y + 1.25, { size: 0.2, fill: '#3a424c', font: 'mono' });     // guard rail: the sets are fenced off
    box(g, 104, y, 112, y + 0.2, '#8d969c'); g.poly([104, y, 112, y, 112, y + 2.6], st('#9da1a6', 'hair'));             // ramp up to the boulevard
  });
  S.mid({ z: 20, name: 'laundry drums', bbox: [16, G.B1, 25, G.B1 + 2.5], minPx: 6 }, function (g, t) { [17, 19.6, 22.2].forEach(function (x, i) { var a = t * (2 + i * 0.4); g.circle(x + 1.05, G.B1 + 1.15, 0.68, { fill: '#e9eef0', stroke: INK, lw: 'hair' }); for (var k = 0; k < 3; k++) g.ellipse(x + 1.05 + 0.3 * Math.cos(a + k * 2.1), G.B1 + 1.15 + 0.3 * Math.sin(a + k * 2.1), 0.28, 0.16, ['#f4f1e8', '#8fd0e8', '#f4f1e8'][k], a + k); }); });
  /* =========================== Concourse: arrival gallery, corporate lobby =========================== */
  S.back({ z: -30, name: 'concourse fit', bbox: [-35, G.CON, 112, 0], minPx: 3 }, function (g) {
    var y = G.CON + 0.08, px = g.px, i;
    box(g, 50.5, y, 52, y + 3.4, '#22252c');                                                                                 // tunnel mouth from the mall side
    g.rect(22, y, 20, 0.18, st('#59616d', 'hair')); K.railing(g, 22, y + 0.18, 42, y + 0.18, { h: 0.9, color: '#8d969c', posts: 2 });          // moving walkway (belt marks are dynamic)
    g.rect(44.5, y, 1.2, 2.4, st('#f4f1e8', 'hair')); if (px > 6) { g.poly([44.9, y + 0.3, 45.3, y + 0.3, 45.1, y + 2.0], st('#c9cfd3', 'hair')); g.rect(44.5, y, 1.2, 0.3, '#3b3f47'); }      // 1:500 model of the tower: 1.66 m tall
    for (i = 0; i < 4; i++) F.art(g, 24 + i * 5, y + 1.6, 3.2, 1.6, 300 + i);
    g.rect(16.6, y, 0.18, 2.3, st('#3b3f47')); g.rect(18.4, y, 0.18, 2.3, st('#3b3f47')); g.rect(16.6, y + 2.2, 2.0, 0.18, st('#3b3f47'));     // security arch
    if (px > 6) for (i = 0; i < 5; i++) { g.rect(12.6 + i * 0.7, y, 0.07, 0.95, '#8d969c'); if (i < 4) g.line(12.63 + i * 0.7, y + 0.9, 13.33 + i * 0.7, y + 0.9, { stroke: '#2f6fb2', lw: 'fine' }); }
    g.rect(47, y, 3, 2.6, st('#3fae5a', 'hair'));                                                                            // souvenir-photo green screen
    /* corporate lobby under W2 */
    g.rect(-30, y, 5, 1.05, st('#e7dfcf')); F.plant(g, -33.5, y, 1.4); F.sofa(g, -23.5, y, 2.4, '#59616d');
    /* round 4: stone wall panels, directory screens, visitor X-ray + arch, glass-flap speed gates, a bench of art */
    if (px > 4) { for (i = 0; i < 12; i++) g.line(-34.5 + i * 2, y + 0.2, -34.5 + i * 2, -0.5, { stroke: '#bdb3a2', lw: 'hair' }); g.line(-35, y + 3.0, -11.5, y + 3.0, { stroke: '#bdb3a2', lw: 'hair' }); }
    g.rect(-29.2, y + 1.6, 3.4, 1.3, st('#1d2230')); if (px > 8) { g.text('OFFICES · LEVELS 112–154', -27.5, y + 2.65, { size: 0.16, fill: '#d6a94a', font: 'mono' }); for (i = 0; i < 5; i++) g.rect(-28.9, y + 2.35 - i * 0.16, 2.0 + (i % 3) * 0.3, 0.07, '#8fa4b8'); g.text('NEXT LIFT  0:40', -27.5, y + 1.68, { size: 0.12, fill: '#5fd08a', font: 'mono' }); }
    for (i = 0; i < 4; i++) { var tg = -19.5 + i * 1.3; g.rect(tg, y, 0.25, 1.0, st('#8d969c', 'hair')); if (px > 6) { g.rect(tg + 0.25, y + 0.45, 0.45, 0.5, { fill: '#cfe4ea', stroke: '#8d969c', lw: 'hair', alpha: 0.7 }); g.circle(tg + 0.12, y + 0.92, 0.04, '#5fd08a'); } }
    g.rect(-15.6, y, 2.4, 0.75, st('#b9c0c4', 'hair')); g.rect(-15.4, y + 0.75, 2.0, 0.6, { fill: '#59616d', stroke: INK, lw: 'hair' }); if (px > 8) { g.rect(-15.6, y + 0.72, 2.4, 0.06, '#22252c'); g.text('X-RAY', -14.4, y + 1.05, { size: 0.14, fill: '#f4f1e8', font: 'mono' }); }
    g.rect(-12.9, y, 0.14, 2.2, st('#3b3f47', 'hair')); g.rect(-12.0, y, 0.14, 2.2, st('#3b3f47', 'hair')); g.rect(-12.9, y + 2.1, 1.04, 0.14, st('#3b3f47', 'hair'));
    /* service level right of the wing: plant behind louvres */
    for (i = 0; i < 5; i++) K.duct(g, [[58 + i * 10, y + 2.6], [66 + i * 10, y + 2.6]], 0.7, { color: '#b9c0c4' });
  });
  S.mid({ z: 15, name: 'walkway belt', bbox: [22, G.CON, 42, G.CON + 0.4], minPx: 8 }, function (g, t) { var c = g.ctx, x; c.beginPath(); for (x = 42 - ((t * 0.6) % 1); x > 22; x -= 1) { c.moveTo(x, G.CON + 0.1); c.lineTo(x, G.CON + 0.26); } g.paint({ stroke: '#c9cfd3', lw: 'fine' }); });
  /* =========================== Ground: hotel lobby =========================== */
  S.back({ z: -30, name: 'lobby fit', bbox: [11.5, 0, 52, 7], minPx: 3 }, function (g) {
    var y = 0.09, px = g.px;
    g.rect(17, y, 8, 1.1, st('#7a5c3a')); g.rect(17, y + 1.1, 8, 0.07, '#d6a94a'); g.rect(17.5, y + 2.2, 7, 2.6, st('#6e5f51', 'hair'));
    [27, 33.5, 40].forEach(function (x, i) { g.path(function (c) { c.moveTo(x, y); c.quadraticCurveTo(x + 2.5, 11.5, x + 5, y); }, { stroke: P.bronze, lwWorld: 0.28, minLw: 1 }); });         // three bronze catenary arches
    F.sofa(g, 26, y, 2.4, '#6e6259', 1); F.sofa(g, 30.2, y, 2.4, '#6e6259', -1); K.table(g, 28.7, y, 1.2, { h: 0.42, color: '#3b2a22' }); F.sofa(g, 41, y, 2.2, '#6e6259', 1); F.sofa(g, 44.6, y, 2.2, '#6e6259', -1); K.table(g, 43.4, y, 1.0, { h: 0.42, color: '#3b2a22' });
    F.piano(g, 36.6, y, true); K.chair(g, 36.1, y, { type: 'stool', facing: 1 }); F.plant(g, 25.8, y, 1.6); F.lamp(g, 33, y); F.lamp(g, 46.9, y);
    g.rect(13.4, y, 0.5, 1.2, st('#3b2a22', 'hair')); K.shrub(g, 13.65, y + 1.2, 1.5);                                         // 1.5 m flower arrangement
    g.rect(47.5, y, 0.12, 2.8, st('#cfe3ea', 'hair')); g.rect(51.6, y, 0.12, 2.8, st('#cfe3ea', 'hair')); if (px > 12) g.text('air lock', 49.6, 3.2, { size: 0.3, fill: '#e7dfcf' });
  });
  /* =========================== L1 restaurant + kitchen, L2 spa + gym, L3 banquet =========================== */
  S.back({ z: -30, name: 'L1-3 fit', bbox: [11.5, 7, 52, 22], minPx: 3 }, function (g) {
    var y = Y[1] + 0.09, i, px = g.px;
    g.rect(16.6, y, 7.6, 0.92, st('#c9cfd3')); g.rect(16.6, y + 2.1, 7.6, 0.5, st('#8d969c', 'hair')); g.rect(24.4, y, 0.6, 1.25, st('#3d424c', 'hair')); if (px > 9) for (i = 0; i < 6; i++) { g.rect(17 + i * 1.15, y + 0.92, 0.6, 0.06, '#22252c'); g.circle(17.3 + i * 1.15, y + 1.07, 0.22, st(P.bronze, 'hair')); }
    for (i = 0; i < 7; i++) F.diningSet(g, 27.6 + i * 3.4, y, 1.1);
    y = Y[2] + 0.09;
    g.rect(17, y, 3, 2.3, st('#b08d60')); g.rect(17.3, y + 0.2, 0.9, 1.9, st('#e0a445', 'hair')); g.rect(21.5, y, 2.1, 0.6, st('#f4f1e8', 'hair'));         // sauna cabin, massage couch
    g.rect(25.4, y - 0.09, 8.2, 0.75, st('#d9d2c4')); g.rect(25.7, y + 0.05, 7.6, 0.55, '#39c0c8');                                                          // thermal pool (9 m)
    for (i = 0; i < 4; i++) F.treadmill(g, 36 + i * 2.6, y, 1); K.shelf(g, 47.2, y, 2.2, 1.3, { goods: 'parts', rows: 2 });
    y = Y[3] + 0.09;
    for (i = 0; i < 6; i++) F.roundTable(g, 18.2 + i * 3.4, y, 1.9); g.rect(37.5, y, 4.6, 0.35, st('#5a4638')); g.path(function (c) { c.moveTo(38.3, y + 0.35); c.quadraticCurveTo(39.8, y + 5.6, 41.3, y + 0.35); }, { stroke: '#e7a5b8', lwWorld: 0.3, minLw: 1 });
    g.rect(44.4, y, 5.6, 1.1, st('#e0a445')); K.shelf(g, 44.6, y + 1.5, 5.2, 1.6, { goods: 'bottles', rows: 3 });
    if (px > 6) { var cx = 35.3; for (i = 0; i < 5; i++) g.rect(cx - 0.42 + i * 0.07, y + 0.74 + i * 0.26, 0.84 - i * 0.14, 0.26, st('#f7f4ee', 'hair')); K.table(g, cx - 0.6, y, 1.2, { h: 0.74, cloth: '#f4f1e8' }); }   // the five-tier wedding cake: a cheeky echo of the tower
  });
  S.mid({ z: 20, name: 'kitchen flames', bbox: [16.5, Y[1], 25, Y[1] + 2.2], minPx: 8 }, function (g, t) { for (var i = 0; i < 6; i += 2) K.fire(g, 17.1 + i * 1.15, Y[1] + 1.25, 0.4, 0.3 + 0.25 * Math.max(0, sin(t * 0.7 + i)), { seed: i, intensity: 0.7 }); });

  /* =========================== people of the base =========================== */
  var B2 = G.B2 + 0.06, B1 = G.B1, CN = G.CON + 0.08;
  S.floor('B2w', -108, -42, B2, { label: 'the B2 car park' }); S.floor('B2e', 42, 108, B2, { label: 'the B2 car park' }); S.floor('B1dock', 81.2, 103, B1, { label: 'the loading dock' });      // round 4: the dock aisle starts past the generator sets
  S.floor('gallery', 12.5, 50, CN, { label: 'the arrival gallery' }); S.floor('corp', -34, -12.5, CN, { label: 'the corporate lobby' }); S.floor('lobby', 12.5, 51.5, 0.09, { label: 'the hotel lobby' });
  S.link('lobby', 51.5, 'plaza', 53, 'door'); S.link('corp', -34, 'prom', -36.5, 'door');
  S.wander({ n: 3, floors: ['B2w', 'B2e'], costume: ['office', 'gulfMan', 'tourist'], role: 'Resident, heading for the lifts', seed: 51 });
  S.person({ role: 'Valet', costume: C.office(52, { top: '#d9c9a8', bottom: '#3a3a42' }), at: [-60, B2], facing: 1, pose: 'wave', note: 'Guiding a car into bay 211.' });
  S.person({ role: 'Car washer', note: 'Waterless wash: a spray bottle, a trolley and a lot of microfibre.', costume: C.cleaner(53), at: [70.5, B2], facing: 1, pose: 'scrub' });
  S.person({ name: 'Imran Qureshi', role: 'Plumber', note: 'Reading the discharge pressure on transfer pump set PS-0: about 15 bar to reach the level-40 tanks.', costume: CO.tech(54), at: [-20.6, B2], facing: 1, pose: 'inspect' });
  S.person({ role: 'Plumber', costume: CO.tech(55), at: [-16.6, B2], facing: -1, pose: 'turn' });
  S.person({ role: 'Corrosion engineer', note: 'Checking the cathodic-protection current that keeps the raft\'s steel from rusting in salty groundwater.', costume: C.engineerHiVis(56), at: [-12.4, B2], facing: -1, pose: 'write', prop: 'clipboard' });
  /* the B2 security patrol is now story S10 (stories2.js) */
  [[-51, 'type'], [-46.6, 'sit+drink'], [-42.2, 'type']].forEach(function (a, i) { S.person({ role: 'Security operator', note: 'Twenty-four screens, around the clock.', costume: CO.sec(60 + i), at: [a[0] + 1.2, B1], facing: -1, pose: 'sit+' + (a[1] === 'type' ? 'type' : 'drink') }); });
  S.person({ role: 'Fire officer', note: 'The mimic panel shows every alarm zone as a light on a little tower.', costume: C.firefighter(63, { hat: 'none' }), at: [-37.4, B1], facing: 1, pose: 'point' });
  S.person({ role: 'BMS engineer', costume: C.technician(64), at: [-25.4, B1], facing: -1, pose: 'inspect', prop: 'tablet' });
  [[18.0, 'reach'], [20.7, 'crouch+inspect'], [26.4, 'push'], [29.4, 'reach'], [32.6, 'carryStand']].forEach(function (a, i) { S.person({ role: 'Laundry worker', note: 'Sheets and towels for 160 hotel rooms come down the service lift and go back up clean.', costume: CO.keeper(65 + i), at: [a[0], B1], facing: i % 2 ? -1 : 1, pose: a[1] === 'push' ? 'lean' : a[1], carry: a[1] === 'carryStand' ? 'laundry' : undefined }); });
  for (var i = 0; i < 6; i++) S.person({ role: 'Staff on a break', costume: i % 2 ? CO.hstaff(70 + i) : CO.keeper(70 + i), at: [38.25 + Math.floor(i / 2) * 3.6 + (i % 2) * 2.15, B1], facing: i % 2 ? -1 : 1, pose: i === 3 ? 'sit+drink' : 'sit+eat', minPx: 5 });
  S.wander({ n: 4, floors: ['B1dock'], costume: ['construction', 'offshore'], role: 'Dock worker', carry: 'box', seed: 76 });
  S.person({ role: 'Chef', note: 'Checking today\'s fish boxes against the order sheet.', costume: C.chef(78), at: [83.8, B1], facing: -1, pose: 'write', prop: 'clipboard' });
  /* concourse: the queue, staff, the family at the model */
  for (i = 0; i < 12; i++) S.person({ role: 'Visitor in the queue', costume: C.mix(['tourist', 'tourist', 'child', 'gulfWoman', 'tourist'], 80 + i), at: [19.6 + i * 0.95 + hash(i, 5) * 0.3, CN], facing: -1, pose: ['stand', 'phone', 'talk', 'listen', 'photo', 'stand'][i % 6], note: 'Queueing for the double-deck lift to level 124.', minPx: 4 });
  S.person({ role: 'Tour leader', note: 'Keeps a little flag in the air so nobody gets lost.', costume: C.tourist(95, { hat: 'sunhat' }), at: [31.8, CN], facing: 1, pose: 'pointUp', prop: 'flag' });
  S.person({ role: 'Ticket staff', costume: CO.guide(96), at: [15.7, CN], facing: 1, pose: 'point' }); S.person({ role: 'Security', costume: CO.sec(97), at: [19.0, CN], facing: 1, pose: 'attention', prop: 'radio' });
  S.person({ role: 'Souvenir photographer', costume: C.tourist(98, { top: '#22252c' }), at: [45.4, CN], facing: 1, pose: 'photo' }); S.person({ role: 'Visitor', note: 'Posing in front of a green screen; the tower is added later.', costume: C.tourist(99), at: [48.4, CN], facing: -1, pose: 'cheer' });
  S.person({ role: 'Lobby security', note: 'Visitors\' bags go through the X-ray; tenants just tap their badge.', costume: CO.sec ? CO.sec(171) : 'guardModern', at: [-13.4, CN], facing: -1, pose: 'inspect', z: 20 });
  S.person({ role: 'Courier', note: 'A parcel for level 140, signed for at the desk: couriers do not go up.', costume: C.tourist(172, { top: '#e3c62f', hat: 'cap', hatColor: '#22252c' }), at: [-24.6, CN], facing: -1, pose: 'stand', carry: 'box', z: 20 });
  S.wander({ n: 4, floors: ['corp'], costume: ['office', 'office', 'gulfMan', 'gulfWoman'], role: 'Office worker', seed: 101, notes: ['Badge out, heading for the express lift to sky lobby 123.'] });
  S.person({ role: 'Receptionist', costume: CO.hstaff(102), at: [-27.5, CN], facing: 1, pose: 'type' });
  /* lobby */
  [18.5, 21, 23.4].forEach(function (x, i) { S.person({ role: i === 2 ? 'Concierge' : 'Receptionist', note: i === 2 ? 'On the phone, finding a table for nine at short notice.' : 'Checking in a couple with four suitcases.', costume: CO.hstaff(110 + i), at: [x, 0.09], facing: 1, pose: i === 2 ? 'phone' : 'type', z: 20 }); });
  S.person({ name: 'Leila Mansour', role: 'Lobby pianist', note: 'Plays from four until eight; the grand piano came up the service lift in pieces.', costume: C.office(114, { top: '#15171d', bottom: '#15171d' }), at: [36.1, 0.09], facing: 1, pose: 'sit+type' });
  S.person({ role: 'Guest', note: 'Arabic coffee and dates before dinner.', costume: C.gulfMan(115), at: [27, 0.09], facing: 1, pose: 'sit+drink' }); S.person({ role: 'Guest', costume: C.office(116), at: [31.5, 0.09], facing: -1, pose: 'sit+read' });
  S.person({ role: 'Guest', costume: C.gulfWoman(117), at: [45.5, 0.09], facing: -1, pose: 'sit', carry: 'bag' }); S.person({ role: 'Cleaner', note: 'Polishing a floor that 3,000 pairs of shoes cross every day.', costume: C.cleaner(118), at: function (t) { return [40 + 3 * sin(t * 0.2), 0.09]; }, facing: function (t) { return Math.cos(t * 0.2) > 0 ? 1 : -1; }, pose: 'mop' });
  S.wander({ n: 6, floors: ['lobby'], costume: ['tourist', 'office', 'gulfMan', 'gulfWoman', 'child'], role: 'Hotel guest', seed: 119 });
  /* L1 kitchen + restaurant, L2 spa + gym, L3 banquet */
  var y1 = Y[1] + 0.09, y2 = Y[2] + 0.09, y3 = Y[3] + 0.09;
  S.floor('L1', 12.5, 51, y1, { label: 'the hotel restaurant' }); S.floor('L3', 12.5, 51, y3, { label: 'the ballroom floor' });
  [[17.6, 'stir'], [19.9, 'stir'], [22.2, 'reach'], [23.6, 'stand']].forEach(function (a, i) { S.person({ role: i === 3 ? 'Head chef' : 'Chef', note: i === 3 ? 'Calls every plate at the pass before it leaves the kitchen.' : 'Six burners, forty covers.', costume: C.chef(120 + i), at: [a[0], y1], facing: i === 3 ? 1 : -1, pose: i === 3 ? function (t) { return XS.loop(t, 11) < 0.25 ? 'point' : 'inspect'; } : a[1], z: 55 }); });
  for (i = 0; i < 12; i++) { var tx = 27.6 + Math.floor(i / 2) * 3.4; if (i === 5) continue; S.person({ role: 'Diner', costume: i % 5 === 0 ? CO.resident(130 + i) : C.mix(['office', 'tourist', 'gulfMan', 'gulfWoman'], 130 + i), at: [tx + (i % 2 ? 0.85 : -0.85), y1], facing: i % 2 ? -1 : 1, pose: ['sit+eat', 'sit+drink', 'sit+eat', 'sit'][i % 4], minPx: 4 }); }
  S.wander({ n: 3, floors: ['L1'], costume: ['waiter'], role: 'Waiter', carry: 'tray', seed: 145 });
  [[22.2, 'sleep', 0.6], [27.5, 'sit', 0.4], [30.5, 'sit', 0.4]].forEach(function (a, i) { S.person({ role: 'Spa guest', costume: CO.robe(150 + i), at: [a[0], y2 + (i ? 0.1 : 0.6)], facing: i === 2 ? -1 : 1, pose: i ? 'sitGround' : 'sleep' }); });
  S.person({ role: 'Therapist', costume: CO.keeper(153), at: [21, y2], facing: 1, pose: 'reach' });
  for (i = 0; i < 4; i++) (function (i) { S.person({ role: i === 3 ? 'Trainer' : 'Gym user', costume: C.tourist(155 + i, { legs: 'short', sleeves: 'short', hat: 'none' }), at: i === 3 ? [46.6, y2] : [36.9 + i * 2.6, y2 + 0.24], facing: i === 3 ? -1 : 1, pose: i === 3 ? 'clap' : function (t) { return { pose: i === 1 ? 'walk' : 'run', u: t * (i === 1 ? 1.4 : 2.8) }; } }); })(i);
  [[19, 'reach'], [25.5, 'carryStand'], [29, 'reach'], [32.5, 'inspect']].forEach(function (a, i) { S.person({ role: 'Banquet staff', note: 'Laying ten tables of ten for tonight\'s wedding.', costume: C.waiter(160 + i), at: [a[0], y3], facing: i % 2 ? -1 : 1, pose: a[1], carry: a[1] === 'carryStand' ? 'tray' : undefined }); });
  S.person({ role: 'Florist', note: 'Wiring roses into the arch over the stage.', costume: C.tourist(165, { garment: 'apron', garmentColor: '#3f8f5a' }), at: [38.1, y3 + 0.35], facing: 1, pose: 'reach' });
  S.person({ role: 'Bartender', costume: C.waiter(166), at: [46, y3], facing: 1, pose: 'stir', z: 20 }); S.person({ role: 'Bar guest', costume: C.office(167), at: [48.6, y3], facing: -1, pose: 'drink' }); S.person({ role: 'Bar guest', costume: C.gulfWoman(168), at: [49.6, y3], facing: -1, pose: 'talk' });
});
