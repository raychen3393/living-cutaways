/* BATHS part — men's suite: Z11 destrictarium, Z12 apodyterium, Z13 frigidarium, Z14 tepidarium, Z15 laconicum, Z16 caldarium.
   Fittings (static back), local mechanisms (water, spouts, clipeus, sun patches) and the people of each room. */
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, cyc = B.cyc, sin = Math.sin, PI = Math.PI, F = B.FFL;
  var CL = ['#e9dfc8', '#8b6a48', '#4f6f96', '#f1ebdd', '#b5483a', '#6f8f5a', '#8d8a84', '#e9dfc8'];
  function bronzeBench(g, x, w) { g.rect(x, F + 0.4, w, 0.06, { fill: C.bronze, stroke: INK, lw: 'fine' }); [x + 0.08, x + w - 0.14].forEach(function (lx) { g.rect(lx, F, 0.06, 0.4, { fill: C.bronze, stroke: INK, lw: 'hair' }); g.rect(lx - 0.02, F, 0.1, 0.05, C.bronzeOld); if (g.px > 40) g.circle(lx + 0.03, F + 0.36, 0.045, { fill: C.bronze, stroke: INK, lw: 'hair' }); }); }
  function niches(g, x0, n, sill, cols) {                          /* open clothes pigeonholes with folded clothes and shoes */
    for (var i = 0; i < n; i++) { var x = x0 + 0.7 * i - 0.25; g.rect(x, sill, 0.5, 0.55, { fill: '#4a3a34', stroke: INK, lw: 'fine' }); g.rect(x - 0.13, sill - 0.05, 0.06, 0.72, C.stucco);
      var full = XS.hash(i, x0) > 0.28; if (full && g.px > 9) { g.rrect(x + 0.05, sill, 0.4, 0.14 + XS.hash(i, 3) * 0.12, 0.03, { fill: cols[(i * 5 + (x0 | 0)) % cols.length], stroke: INK, lw: 'hair' }); if (XS.hash(i, 9) > 0.5) g.rrect(x + 0.1, sill + 0.2, 0.3, 0.1, 0.03, { fill: cols[(i * 3 + 1) % cols.length], stroke: INK, lw: 'hair' }); }
      if (g.px > 45) g.text(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'][i], x + 0.25, sill + 0.62, { size: 0.07, minPx: 4, align: 'center', fill: C.red }); }
    g.rect(x0 - 0.45, sill + 0.68, n * 0.7 + 0.2, 0.08, { fill: C.stucco, stroke: INK, lw: 'hair' }); g.rect(x0 - 0.45, sill - 0.08, n * 0.7 + 0.2, 0.05, C.stuccoSh);
  }
  B.niches = niches;
  function mbench(g, x0, x1, col) { g.rect(x0, F, x1 - x0, 0.45, { fill: col || '#d9d2c2', stroke: INK, lw: 'fine' }); g.rect(x0, F, x1 - x0, 0.15, { fill: '#c9c1b0' }); g.light(x0, F + 0.4, x1 - x0, 0.05, 0.3); }
  B.mbench = mbench;

  /* ======================= Z11 + Z12 ======================= */
  S.back({ z: -15, name: 'men:destr+apod', bbox: [55.4, 0.4, 71, 7] }, function (g) {
    var i, c = g.ctx;
    /* destrictarium: massage couches, oil shelf, amphora, strigils on pegs, gloios bucket, cupboard door BD10 */
    K.door(g, 56.9, F, 0.8, 1.9, { type: 'plank', color: 'timberDark' });
    g.rect(55.7, F + 0.42, 1.9, 0.08, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(55.8, F, 0.08, 0.42, M.timber.shade); g.rect(57.42, F, 0.08, 0.42, M.timber.shade); g.rrect(55.72, F + 0.5, 0.4, 0.1, 0.04, { fill: '#b56a4a', stroke: INK, lw: 'hair' });
    g.rect(58.1, F + 0.42, 0.7, 0.08, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(58.15, F, 0.08, 0.42, M.timber.shade); g.rect(58.67, F, 0.08, 0.42, M.timber.shade);
    K.shelf(g, 55.6, 2.3, 1.1, 0.7, { goods: 'jars', rows: 2 }); K.amphora(g, 59.0, F + 0.12, { h: 1.0 }); g.rect(58.82, F, 0.36, 0.14, { fill: M.timber.base, stroke: INK, lw: 'hair' });
    if (g.px > 14) { for (i = 0; i < 4; i++) { g.circle(58.0 + i * 0.22, 2.5, 0.025, INK); g.path(function (c) { c.moveTo(58.0 + i * 0.22, 2.5); c.lineTo(58.0 + i * 0.22, 2.3); c.quadraticCurveTo(58.0 + i * 0.22, 2.12, 58.1 + i * 0.22, 2.1); }, { stroke: C.bronze, lw: 1.6 }); } K.bucket(g, 57.75, F, { size: 0.3, color: 'timber' }); g.ellipse(57.3, F + 0.02, 0.12, 0.03, '#5d4a44'); }
    if (g.px > 40) { g.ellipse(58.75, 1.5, 0.05, 0.07, { fill: '#8b6a48', alpha: 0.4 }); g.ellipse(58.9, 1.42, 0.05, 0.07, { fill: '#8b6a48', alpha: 0.4 }); }
    /* apodyterium: bench, 14 niches, cornice, lunette window, coffered vault, door BD4 */
    mbench(g, 61.2, 70.9); niches(g, 61.0, 14, 2.05, CL); B.doorBack(g, 60.6, F, 0.9, 2.0, '#8f5a3a');
    g.path(function (c) { c.moveTo(64.2, 4.3); c.lineTo(66.6, 4.3); c.arc(65.4, 4.3, 1.2, 0, PI, false); c.closePath(); }, { fill: '#bfe3df', stroke: C.bronzeOld, lw: 'obj' });
    c.beginPath(); for (i = 1; i < 6; i++) { c.moveTo(64.2 + i * 0.4, 4.3); c.lineTo(64.2 + i * 0.4, 4.3 + Math.sqrt(Math.max(0, 1.44 - Math.pow(i * 0.4 - 1.2, 2)))); } c.moveTo(64.35, 4.85); c.lineTo(66.45, 4.85); g.paint({ stroke: C.bronzeOld, lw: 'fine' });
    if (g.px > 16) { for (i = 0; i < 16; i++) { var cx = 60.5 + i * 0.68, r = 0.2; [3.9, 4.75, 5.5].forEach(function (y, j) { if (cx > 63.9 && cx < 66.9 && j < 2) return; g.path(function (c) { for (var k = 0; k < 8; k++) { var a = k * PI / 4 + PI / 8, sy = j === 2 ? 0.7 : 1; if (k) c.lineTo(cx + r * Math.cos(a), y + r * sy * Math.sin(a)); else c.moveTo(cx + r * Math.cos(a), y + r * sy * Math.sin(a)); } c.closePath(); }, { stroke: C.stuccoSh, lw: 'hair', fill: j === 1 && i % 3 === 0 ? '#c9d6e6' : undefined }); }); } }
    g.rect(70.0, F, 0.05, 1.5, INK); K.lamp(g, 70.02, F + 1.55, { type: 'oil', on: false, size: 0.14 });
    if (g.px > 26) { for (i = 0; i < 9; i++) g.rrect(61.4 + i * 1.0 + XS.hash(i, 1) * 0.3, F + 0.15, 0.24, 0.07, 0.03, { fill: '#8a5a36', stroke: INK, lw: 'hair' }); }
    if (g.px > 60) { g.path(function (c) { c.moveTo(69.2, 1.5); c.quadraticCurveTo(69.4, 1.38, 69.6, 1.5); c.lineTo(69.2, 1.5); c.moveTo(69.4, 1.5); c.lineTo(69.4, 1.75); c.lineTo(69.55, 1.6); }, { stroke: '#5d4a44', lw: 'hair' }); g.circle(66.7, F + 0.02, 0.02, C.bronze); }
  });

  /* ======================= Z13 frigidarium ======================= */
  S.back({ z: -15, name: 'men:frig', bbox: [71.8, 0.4, 77.8, 7] }, function (g) {
    var i, c = g.ctx;
    for (i = 0; i < 26; i++) g.circle(72 + XS.hash(i, 1) * 5.6, 1.4 + XS.hash(i, 2) * 0.9, 0.2 + XS.hash(i, 3) * 0.22, XS.hash(i, 4) > 0.5 ? '#5f8f55' : '#6fa062');                     /* painted garden: shrubs over a fence */
    c.beginPath(); for (i = 0; i < 30; i++) { c.moveTo(71.9 + i * 0.2, 0.5); c.lineTo(72.0 + i * 0.2, 1.3); c.moveTo(72.1 + i * 0.2, 0.5); c.lineTo(72.0 + i * 0.2, 1.3); } g.paint({ stroke: '#d9c99a', lw: 'fine' }); g.line(71.8, 1.3, 77.8, 1.3, { stroke: '#d9c99a', lw: 'obj' });
    if (g.px > 20) { [[73.9, 2.6], [75.9, 3.0], [74.6, 3.3]].forEach(function (b) { g.path(function (c) { c.moveTo(b[0] - 0.12, b[1] + 0.05); c.quadraticCurveTo(b[0], b[1] - 0.05, b[0] + 0.12, b[1] + 0.06); }, { stroke: '#3a3028', lw: 'fine' }); }); for (i = 0; i < 12; i++) g.circle(72.2 + XS.hash(i, 7) * 5.2, 1.5 + XS.hash(i, 8) * 0.8, 0.04, XS.hash(i, 9) > 0.5 ? '#e6a0a0' : '#f1ebdd'); }
    for (i = 0; i < 22; i++) { var u = XS.hash(i, 11), v = 0.1 + XS.hash(i, 12) * 0.8, y = 3.9 + v * 3, hw = 3 * (1 - v) + 0.45 * v; g.circle(74.8 + (u - 0.5) * 2 * hw * 0.9, y, 0.035, '#e6c36a'); }                 /* gold stars on the blue cone */
    [72.9, 76.7].forEach(function (x) { g.path(function (c) { c.moveTo(x - 0.6, F); c.lineTo(x - 0.6, 2.25); c.arc(x, 2.25, 0.6, PI, 0, true); c.lineTo(x + 0.6, F); c.closePath(); }, { fill: '#55788a', stroke: INK, lw: 'obj' }); g.shade(x - 0.6, F, 0.3, 1.8, 0.2); g.circle(x, 1.62, 0.05, { fill: C.bronze, stroke: INK, lw: 'hair' }); });
    g.rect(74.68, 2.84, 0.24, 0.14, { fill: C.bronze, stroke: INK, lw: 'fine' }); g.line(71.8, 0.72, 77.8, 0.72, { stroke: '#c9d6d2', lw: 'fine' });
    K.pipe(g, [[71.9, F], [71.9, 2.9], [74.7, 2.9]], 0.05, { color: C.lead }); g.rect(71.84, 1.12, 0.12, 0.16, { fill: C.bronze, stroke: INK, lw: 'hair' });
  });
  S.mid({ z: 2, name: 'frig sunbeam', bbox: [73, 0, 77.8, 7], minPx: 5 }, function (g) {
    var dx = (g.t * 0.02) % 0.9; g.poly([74.35, 6.9, 75.25, 6.9, 76.5 + dx, 2.2, 75.3 + dx, 2.2], { fill: '#fff6cf', alpha: 0.2 }); g.ellipse(75.9 + dx, 2.2, 0.6, 0.28, { fill: '#fff6cf', alpha: 0.5 });
  });
  S.mid({ z: 60, name: 'frig water', bbox: [72.6, -0.9, 77, 3] }, function (g) {
    var L = S.state.frig, t = g.t; if (L > -0.83) { g.push(); g.clip(function (c) { c.moveTo(72.6, 0.5); c.lineTo(72.6, 0.05); c.lineTo(72.95, 0.05); c.lineTo(72.95, -0.35); c.lineTo(73.3, -0.35); c.lineTo(73.3, -0.85); c.lineTo(76.3, -0.85); c.lineTo(76.3, -0.35); c.lineTo(76.65, -0.35); c.lineTo(76.65, 0.05); c.lineTo(77, 0.05); c.lineTo(77, 0.5); c.closePath(); });
      K.water(g, 72.6, 77.0, L, { bottom: -0.85, amp: 0.025, len: 1.3, color: C.wCold, alpha: 0.72 }); g.pop(); }
    B.spout(g, 74.8, 2.86, 74.9, Math.max(L, -0.8), 0.07, '#d9f0f4', t, 2); [72.85, 76.75].forEach(function (x, i) { B.spout(g, x, 2.42, x + (i ? -0.55 : 0.55), Math.max(L, 0.05), 0.035, '#d9f0f4', t, i); g.circle(x, 2.45, 0.05, { fill: C.bronze, stroke: INK, lw: 'hair' }); });   /* r4: niche spouts above head height: a shower on the head, not at the hip */
    if (g.px > 14 && L > -0.5) { g.ellipse(74.9, L, 0.25 + 0.1 * sin(t * 5), 0.03, { stroke: '#f4fbfc', lw: 'fine' }); }
  });

  /* ======================= Z14 tepidarium + Z15 laconicum ======================= */
  S.back({ z: -15, name: 'men:tepid+lacon', bbox: [78.6, 0.4, 89.3, 7.1] }, function (g) {
    var i, c = g.ctx;
    g.rect(78.6, 2.2, 5.6, 0.06, { fill: C.stuccoSh, stroke: INK, lw: 'hair' }); g.rect(78.6, 2.88, 5.6, 0.1, { fill: C.stucco, stroke: INK, lw: 'fine' });
    for (i = 0; i < 6; i++) g.rect(80.2 + 0.55 * i - 0.2, 2.3, 0.4, 0.5, { fill: '#4a3a34', stroke: INK, lw: 'hair' });
    for (i = 0; i < 7; i++) { var x = 79.93 + 0.55 * i; if (g.px > 11) { K.person(g, x, 2.26, { costume: { skin: '#c98a62', hair: '#3a2a22', garment: 'towel', garmentColor: '#8b5a3a', beard: true, legs: 'bare', sleeves: 'none', barefoot: true }, pose: 'cheer', facing: i % 2 ? 1 : -1, scale: 0.34, t: 0, seed: i }); } else g.rect(x - 0.06, 2.26, 0.12, 0.6, '#c98a62'); }   /* telamones */
    if (g.px > 14) { c.beginPath(); for (i = 0; i < 9; i++) { c.moveTo(79.0 + i * 0.6, 3.3); c.quadraticCurveTo(79.15 + i * 0.6, 3.5, 79.3 + i * 0.6, 3.3); c.quadraticCurveTo(79.45 + i * 0.6, 3.1, 79.6 + i * 0.6, 3.3); } g.paint({ stroke: '#b9a26a', lw: 'fine' });   /* rinceau frieze */
      /* r3: stucco coffers in fine relief (were three flat blue/claret targets): rings x rays, a small rosette in each coffer */
      var rr = [2.72, 2.28, 1.86, 1.46], a0, j2; c.beginPath(); rr.forEach(function (r) { c.moveTo(81.4 + r, 3.9); c.arc(81.4, 3.9, r, 0, PI, false); }); for (a0 = 1; a0 < 12; a0++) { var ca = Math.cos(a0 * PI / 12), sa = Math.sin(a0 * PI / 12); c.moveTo(81.4 + 1.46 * ca, 3.9 + 1.46 * sa); c.lineTo(81.4 + 2.72 * ca, 3.9 + 2.72 * sa); } g.paint({ stroke: '#cfc4ab', lw: 'fine' });
      if (g.px > 22) { c.beginPath(); rr.forEach(function (r) { c.moveTo(81.4 + r - 0.04, 3.9); c.arc(81.4, 3.9, r - 0.04, 0, PI, false); }); g.paint({ stroke: '#fbf7ee', lw: 'hair' }); }
      for (j2 = 0; j2 < 3; j2++) for (a0 = 0; a0 < 12; a0++) { var am = (a0 + 0.5) * PI / 12, rm = (rr[j2] + rr[j2 + 1]) / 2; g.circle(81.4 + rm * Math.cos(am), 3.9 + rm * Math.sin(am), 0.05 + 0.012 * (2 - j2), { fill: '#e8dcc0', stroke: '#c2b594', lw: 'hair' }); }
      g.circle(81.4, 3.9 + 1.2, 0.0001, C.stucco); }
    B.doorBack(g, 79.0, F, 0.8, 2.0, '#8f5a3a'); B.doorBack(g, 83.5, F, 0.8, 2.0, '#8f5a3a'); bronzeBench(g, 79.7, 1.9); bronzeBench(g, 81.75, 1.25);
    if (g.px > 30) for (i = 0; i < 4; i++) g.rrect(83.05 + i * 0.13, F, 0.1, 0.05, 0.015, { fill: M.timber.base, stroke: INK, lw: 'hair' });                              /* clogs lined up by the door */
    /* laconicum: bench ring with wooden slats, duckboards, chain cleat, tally marks */
    g.rect(85.1, F, 4.0, 0.4, { fill: '#cfc8b8', stroke: INK, lw: 'fine' }); g.rect(85.1, F + 0.4, 4.0, 0.06, { fill: M.timber.base, stroke: INK, lw: 'hair' }); g.rect(85.1, F, 4.0, 0.04, M.timber.shade);
    /* r3: red dado, three round-headed niches with a lamp and oil flasks, a stucco cornice at the springing */
    g.rect(85.1, F + 0.46, 4.0, 0.9, '#a8322a'); g.rect(85.1, F + 1.36, 4.0, 0.05, C.stuccoSh); g.rect(84.9, 4.75, 4.4, 0.1, { fill: C.stucco, stroke: INK, lw: 'hair' });
    [85.75, 87.1, 88.45].forEach(function (x, j) { g.path(function (cc) { cc.moveTo(x - 0.28, 2.3); cc.lineTo(x - 0.28, 3.1); cc.arc(x, 3.1, 0.28, PI, 0, true); cc.lineTo(x + 0.28, 2.3); cc.closePath(); }, { fill: '#cfc6b2', stroke: INK, lw: 'fine' }); g.shade(x - 0.28, 2.3, 0.56, 0.12, 0.15);
      if (j === 1 && g.px > 12) { g.ellipse(x, 2.36, 0.12, 0.04, { fill: C.terra, stroke: INK, lw: 'hair' }); } else if (g.px > 12) { g.rect(x - 0.14, 2.3, 0.08, 0.24, { fill: '#7fa3a8', stroke: INK, lw: 'hair' }); g.rect(x + 0.04, 2.3, 0.09, 0.18, { fill: C.terra, stroke: INK, lw: 'hair' }); } });
    if (g.px > 40) { c.beginPath(); for (i = 0; i < 7; i++) { c.moveTo(86.2 + i * 0.05, 1.7); c.lineTo(86.2 + i * 0.05, 1.85); } g.paint({ stroke: '#7d7468', lw: 'hair' }); }
  });
  S.front({ name: 'men:bench end-on + curtain', bbox: [83.8, 0.4, 85, 2.4], minPx: 6 }, function (g) { g.rect(83.85, F + 0.4, 0.35, 0.06, { fill: C.bronze, stroke: INK, lw: 'fine' }); g.rect(83.9, F, 0.05, 0.4, C.bronze); g.rect(84.1, F, 0.05, 0.4, C.bronze);
    g.path(function (c) { c.moveTo(84.25, 2.35); c.lineTo(84.85, 2.35); c.lineTo(84.85, 1.5); c.quadraticCurveTo(84.5, 1.2, 84.3, 0.55); c.closePath(); }, { fill: '#7a4a32', stroke: INK, lw: 'fine' }); });
  S.mid({ z: 56, name: 'cow brazier', bbox: [80.3, 0.4, 82.6, 1.4], minPx: 4 }, function (g) {            /* stands nearer the viewer than the benches */
    var lit = S.actionRunning('stoke'), i;
    g.rect(80.4, F + 0.32, 2.1, 0.3, { fill: C.bronze, stroke: INK, lw: 'obj' }); for (i = 0; i < 10; i++) g.rect(80.42 + i * 0.21, F + 0.62, 0.11, 0.07, { fill: C.bronze, stroke: INK, lw: 'hair' });
    [80.5, 82.3].forEach(function (x) { g.rect(x, F, 0.1, 0.32, { fill: C.bronzeOld, stroke: INK, lw: 'hair' }); }); g.shade(80.4, F + 0.32, 2.1, 0.1, 0.2);
    /* r3: lion-paw feet, a cow's head on the front (Vaccula's pun, CIL X 818), charcoal always glowing, brighter when stoked, and a shimmer */
    [80.55, 82.35].forEach(function (x) { g.path(function (c) { c.moveTo(x - 0.1, F); c.quadraticCurveTo(x - 0.12, F + 0.1, x - 0.03, F + 0.12); c.lineTo(x + 0.05, F + 0.12); c.quadraticCurveTo(x + 0.12, F + 0.06, x + 0.1, F); c.closePath(); }, { fill: C.bronze, stroke: INK, lw: 'hair' }); });
    var hx = 81.45, hy = F + 0.47; g.path(function (c) { c.moveTo(hx - 0.13, hy + 0.1); c.quadraticCurveTo(hx - 0.16, hy - 0.04, hx - 0.06, hy - 0.12); c.lineTo(hx + 0.06, hy - 0.12); c.quadraticCurveTo(hx + 0.16, hy - 0.04, hx + 0.13, hy + 0.1); c.closePath(); }, { fill: '#c99a4a', stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(hx - 0.12, hy + 0.08); c.quadraticCurveTo(hx - 0.3, hy + 0.12, hx - 0.26, hy + 0.26); c.moveTo(hx + 0.12, hy + 0.08); c.quadraticCurveTo(hx + 0.3, hy + 0.12, hx + 0.26, hy + 0.26); }, { stroke: '#e6d29a', lw: Math.max(1, 0.03 * g.px), cap: 'round' });   /* horns */
    g.poly([hx - 0.13, hy + 0.06, hx - 0.24, hy + 0.02, hx - 0.14, hy - 0.01], { fill: '#c99a4a', stroke: INK, lw: 'hair' }); g.poly([hx + 0.13, hy + 0.06, hx + 0.24, hy + 0.02, hx + 0.14, hy - 0.01], { fill: '#c99a4a', stroke: INK, lw: 'hair' });
    if (g.px > 18) { g.dots([hx - 0.05, hy + 0.03, hx + 0.05, hy + 0.03], 0.016, INK); g.ellipse(hx, hy - 0.09, 0.05, 0.025, { fill: '#8a6a30' }); }
    var k = lit ? 1 : 0.45; for (i = 0; i < 9; i++) g.circle(80.6 + i * 0.22, F + 0.66, 0.045 + 0.012 * sin(g.t * 3 + i), XS.col.mix('#7a2a18', '#ee7a2b', k * (0.6 + 0.4 * sin(g.t * 2.3 + i * 1.7))));
    if (g.px > 16) { var c3 = g.ctx; c3.beginPath(); for (i = 0; i < 4; i++) { var sx = 80.75 + i * 0.5, ph = g.t * 1.6 + i; c3.moveTo(sx, F + 0.75); c3.bezierCurveTo(sx + 0.06 * sin(ph), F + 0.95, sx - 0.06 * sin(ph + 1), F + 1.1, sx + 0.04 * sin(ph + 2), F + 1.3); } g.paint({ stroke: '#fff2d6', lw: 'fine', alpha: 0.35 + 0.25 * k }); }
  });
  /* r3: the clipeus as a working device: a 0.9 m bronze disc on three chains, gathered to one chain that runs over a pulley at the oculus,
     down the dome to a cleat by the door where Onesimus works it. Drop below the opening 0.3-1.0 m; during "Stoke" he lowers it to let heat out. */
  S.lacDrop = function () { var a = B.seq(S, 'stoke'), k = a < 0 ? 0 : XS.seq(a, [[0, 0], [30, 0], [34, 1], [58, 1], [64, 0]]); return 0.3 + 0.7 * Math.max(XS.clamp(S.state.clip, 0, 1) * 0.3, k); };
  S.mid({ z: 8, name: 'clipeus', bbox: [86.4, 1.4, 89.4, 7.4], minPx: 4 }, function (g) {
    var d = S.lacDrop(), y = 7.0 - d, cy = 6.92, c = g.ctx, lw = Math.max(1, 0.025 * g.px);
    g.poly([86.75, 7.05, 87.45, 7.05, 87.62 + 0.15 * d, y, 86.58 - 0.15 * d, y], { fill: '#fff6cf', alpha: 0.05 + 0.12 * d });                      /* daylight + escaping heat round the rim */
    /* r4: a real chain (links), not a dashed line: three short chains to a ring, one chain over the pulley and down the dome to the cleat */
    var pts = [[87.1, cy], [87.42, 7.02]], a, R = 2.15; for (a = 1.42; a >= 0; a -= 0.1) pts.push([87.1 + R * Math.cos(a), 4.85 + R * Math.sin(a)]); pts.push([89.22, 4.85], [89.22, 1.76]);
    var chains = [[[86.7, y + 0.04], [87.1, cy]], [[87.5, y + 0.04], [87.1, cy]], [[87.1, y + 0.08], [87.1, cy]], pts];
    chains.forEach(function (P) { c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); g.paint({ stroke: '#5a4a2a', lw: lw * 0.8 }); });
    if (g.px > 22) { var L = 0.055; chains.forEach(function (P) { var k = 0; for (var i = 1; i < P.length; i++) { var x0 = P[i - 1][0], y0 = P[i - 1][1], dx = P[i][0] - x0, dy = P[i][1] - y0, len = Math.hypot(dx, dy), an = Math.atan2(dy, dx);
      for (var u = 0; u < len; u += L, k++) { var px = x0 + dx * u / len, py = y0 + dy * u / len; if (k % 2) g.line(px - 0.012 * Math.cos(an + 1.57), py - 0.012 * Math.sin(an + 1.57), px + 0.012 * Math.cos(an + 1.57), py + 0.012 * Math.sin(an + 1.57), { stroke: '#a88a4a', lw: lw * 0.9 }); else { c.beginPath(); c.ellipse(px, py, L * 0.55, 0.016, an, 0, 6.3); g.paint({ stroke: '#a88a4a', lw: Math.max(1, lw * 0.55) }); } } } }); }
    g.circle(87.42, 7.0, 0.07, { fill: C.bronzeOld, stroke: INK, lw: 'hair' }); g.circle(87.1, cy, 0.035, { fill: C.bronzeOld, stroke: INK, lw: 'hair' });             /* pulley, ring */
    g.path(function (cc) { cc.moveTo(86.65, y); cc.quadraticCurveTo(87.1, y + 0.1, 87.55, y); cc.lineTo(87.55, y - 0.04); cc.quadraticCurveTo(87.1, y - 0.02, 86.65, y - 0.04); cc.closePath(); }, { fill: C.bronze, stroke: INK, lw: 'fine' });
    if (g.px > 20) { g.circle(87.1, y + 0.06, 0.05, { fill: '#d8b060', stroke: INK, lw: 'hair' }); g.line(86.7, y - 0.035, 87.5, y - 0.035, { stroke: '#e6c47a', lw: 'hair' }); }
    g.rect(89.16, 1.5, 0.1, 0.32, { fill: M.timberDark.base, stroke: INK, lw: 'hair' }); g.path(function (cc) { cc.moveTo(89.0, 1.7); cc.quadraticCurveTo(89.21, 1.6, 89.42, 1.7); cc.lineTo(89.42, 1.64); cc.quadraticCurveTo(89.21, 1.56, 89.0, 1.64); cc.closePath(); }, { fill: C.bronze, stroke: INK, lw: 'fine' });   /* r4: a horned bronze cleat on a timber post */
    g.path(function (cc) { cc.moveTo(89.22, 1.68); cc.quadraticCurveTo(89.05, 1.3, 89.2, 1.15); cc.quadraticCurveTo(89.36, 1.3, 89.24, 1.62); }, { stroke: '#7d6a3a', lw: lw });   /* loose end of the chain hanging in a loop */
  });
  S.fx({ z: 1, name: 'lacon dimness', bbox: [85.1, 0.45, 89.1, 7] }, function (g) { g.rect(85.1, 0.45, 4.0, 4.4, { fill: '#b5532a', alpha: 0.07 }); });

  /* ======================= Z16 caldarium ======================= */
  S.back({ z: -15, name: 'men:caldarium', bbox: [90, 0.4, 106, 7] }, function (g) {
    var i, c = g.ctx, x;
    for (x = 93.2; x < 103; x += 1.9) g.rect(x - 0.11, 1.95, 0.22, 2.25, { fill: '#8a3a5a', stroke: INK, lw: 'hair' });                 /* purple-red stucco pilasters */
    g.rect(92.6, 4.18, 13.4, 0.12, { fill: C.stucco, stroke: INK, lw: 'fine' });
    c.beginPath(); for (x = 92.9; x < 105.9; x += 0.22) { c.moveTo(x, 4.32); c.lineTo(x, 6.95); } g.paint({ stroke: '#c9a34a', lw: 'hair' });                                           /* flutes of the vault */
    c.beginPath(); for (i = 1; i < 7; i++) { var a = PI - i * PI / 14; c.moveTo(92.6, 3.6); c.lineTo(92.6 + 2.6 * Math.cos(a), 3.6 + 2.6 * Math.sin(a)); } g.paint({ stroke: '#d9c48a', lw: 'fine' });   /* shell semi-dome */
    [96, 100].forEach(function (x) { K.window(g, x - 0.3, 3.0, 0.6, 0.9, { type: 'grid', cols: 2, rows: 3, glass: '#bfe3df', frame: C.bronzeOld, sill: false }); });
    B.doorBack(g, 93.4, F, 0.9, 2.0, '#8f5a3a'); mbench(g, 94.5, 98.5, C.marble); mbench(g, 99.5, 102.0, C.marble);
    /* plaster fallen: tubuli faces with combed keying and iron clamps (a repair in progress) */
    B.plasterHole(g, 100.55, 1.95, 101.45, 2.75, 'tubuli', F, 7);
    /* alveus: marble back-rest and seat step beyond the water, lion-mask spout */
    g.rect(103.4, 0.5, 2.4, 1.3, C.marble); g.rect(103.4, 0.5, 2.4, 0.3, { fill: '#dcd6cc', stroke: C.vein, lw: 'hair' }); g.poly([105.5, 0.8, 105.8, 1.7, 105.8, 0.8], '#d6d0c6');
    g.circle(105.72, 1.42, 0.11, { fill: C.bronze, stroke: INK, lw: 'fine' }); g.circle(105.7, 1.56, 0.04, { fill: C.bronzeOld });
    if (g.px > 24) { [[97.2, 0.47], [98.4, 0.47]].forEach(function (p, j) { g.path(function (c) { c.moveTo(p[0] - 0.2, p[1]); c.quadraticCurveTo(p[0], p[1] + 0.1, p[0] + 0.2, p[1]); }, { stroke: '#26242a', lw: 'fine' }); }); g.rrect(99.2, F, 0.12, 0.16, 0.04, { fill: '#9fc9c2', stroke: INK, lw: 'hair' }); }
    g.rect(95.7, F - 0.02, 0.6, 0.04, { fill: '#b9b2a2', stroke: INK, lw: 'hair' });                                                     /* lifting slab over the hypocaust */
  });
  S.mid({ z: 1, name: 'cald sun patches', bbox: [90, 0.45, 104, 5.8], minPx: 4 }, function (g) {
    var dx = (g.t * 0.02) % 1.0, i; for (i = 0; i < 3; i++) { var x = 94 + i * 3 + dx; g.poly([x, 0.5, x + 2, 0.5, x + 2.5, 2.7, x + 0.5, 2.7], { fill: '#fff3c4', alpha: 0.3 }); }
    g.poly([90.85, 5.45, 91.2, 5.85, 93.9 + dx, 0.5, 92.5 + dx, 0.5], { fill: '#fff3c4', alpha: 0.2 });
  });
  S.mid({ z: 40, name: 'labrum', bbox: [90.3, 0.45, 92.7, 1.9] }, function (g) {
    var t = g.t; g.rect(91.25, F, 0.5, 0.06, { fill: C.marble, stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(91.3, F + 0.06); c.quadraticCurveTo(91.5, 0.9, 91.36, 1.2); c.lineTo(91.64, 1.2); c.quadraticCurveTo(91.5, 0.9, 91.7, F + 0.06); c.closePath(); }, { fill: C.marble, stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(90.35, 1.40); c.quadraticCurveTo(90.9, 1.2, 91.5, 1.18); c.quadraticCurveTo(92.1, 1.2, 92.65, 1.40); c.closePath(); }, { fill: C.marble, stroke: INK, lw: 'obj' }); g.rect(90.4, 1.36, 2.2, 0.04, C.wCold);
    if (g.px > 30) { var pts = [], i; for (i = 0; i < 20; i++) pts.push(90.5 + i * 0.105, 1.33 - 0.1 * Math.sin(i / 19 * PI)); g.dots(pts, 0.012, { fill: C.bronze }); }
    g.path(function (c) { c.moveTo(91.38, 1.4); c.quadraticCurveTo(91.5, 1.72 + 0.03 * sin(t * 8), 91.62, 1.4); }, { fill: '#d9f0f4', stroke: '#f4fbfc', lw: 'fine', alpha: 0.9 });
    if (g.px > 14) { B.spout(g, 90.36, 1.38, 90.33, F, 0.015, '#d9f0f4', t, 4); g.rect(91.83, F + 0.06, 0.12, 0.16, { fill: C.bronze, stroke: INK, lw: 'hair' }); }
  });
  S.mid({ z: 60, name: 'alveus water', bbox: [103.4, 0.5, 106, 1.6] }, function (g) {
    var L = S.state.alv, st = S.state, t = g.t; K.water(g, 103.4, 105.8, L, { bottom: 0.5, amp: 0.012, len: 0.9, color: XS.col.mix(C.wHot, '#b9d6c4', 0.3), alpha: 0.7 });
    if (st.k3 > 0.5) { B.spout(g, 105.72, 1.38, 105.2, L, 0.09, '#eaf6f4', t, 5); g.ellipse(105.2, L, 0.22, 0.04, { stroke: '#f4fbfc', lw: 'fine' }); } else if (g.px > 20) B.spout(g, 105.72, 1.38, 105.66, L, 0.012, '#eaf6f4', t, 5);
    if (st.k4 > 0.5) B.spout(g, 105.75, 1.56, 105.4, L, 0.04, '#eaf6f4', t, 6);
  });
  S.emitter({ kind: 'wisp', x: 105.25, y: 1.05, size: 0.05, life: 1.6, vel: [-0.05, 0.3], strands: 2, color: '#eeeae2', alpha: 0.6, on: function (t, S) { return S.state.k3 > 0.5; }, minPx: 6 });
  S.emitter({ kind: 'spray', x: 74.9, y: 0.4, rate: 14, life: 0.4, vel: [0, 0.7], spread: 0.6, size: 0.03, grow: 0, minPx: 14, on: function (t, S) { return S.state.frig > 0; } });

  /* ======================= PEOPLE ======================= */
  var n = 0; function b() { return cos.bather(200 + (n++)); } function sl() { return cos.slave(300 + (n++)); }
  var chatS = function (o) { return cyc([['sit+talk', 4], ['sit', 5], ['sit+drink', 0.01]], o); }, chat = function (o) { return cyc([['talk', 4], ['listen', 5], ['stand', 2]], o); };
  /* Z11 destrictarium (9) */
  P(S, 56.6, F + 0.98, 'sleep', b(), -1, 'Client', 'Face down on the couch, being kneaded.', { z: 44 }); P(S, 56.7, F, cyc([['reach', 2], ['hammer', 2.5]]), cos.att(1, { sleeves: 'none' }), -1, 'Masseur (unctor)', 'Seneca heard this from upstairs: the slap of a hand on a shoulder, flat or cupped.', { prop: undefined, name: 'Thallus' });
  P(S, 58.45, F + 0.5, 'sit', b(), -1, 'Client', 'Waiting for the oil to soak in.', { z: 44 }); P(S, 58.85, F, 'reach', cos.att(2, { sleeves: 'none' }), -1, 'Masseur (unctor)', 'Pouring oil from a drip-flask into his palm.', { prop: 'bottle' });
  P(S, 57.55, F, cyc([['cheer', 5], ['stand', 3]]), b(), -1, 'Bather', 'Arm up while his slave scrapes his back.'); P(S, 57.95, F, 'reach', sl(), -1, 'Slave', 'Scraping oil, sweat and dust off with a bronze strigil.', { prop: 'strigil' });
  P(S, 55.85, F, cyc([['inspect', 4, 'strigil'], ['reach', 2, 'strigil']]), b(), 1, 'Bather', 'Scraping his own forearm, then flicking the strigil clean.');
  P(S, 59.0, F, cyc([['lean', 3], ['dance', 2]]), cos.old(7), 1, 'Old soldier', 'No slave to scrape him, so he rubs his back on the wall. Hadrian once saw a veteran do the same.', { name: 'Gaius Veturius' });
  P(S, 56.2, F, 'stand', cos.boy(8, { garmentColor: '#8d8a84' }), 1, 'Oil-boy', 'Fetching a full flask from the store.', { carry: 'jug' });
  /* Z12 apodyterium (30) */
  [[62.0, 'Capsarius', 'Minding niches I to IV for a tip.'], [64.8, 'Capsarius', 'Knows every cloak in his block by sight.'], [67.1, 'Capsarius', 'Watching the door and the niches at once.']].forEach(function (e, i) { P(S, e[0], F, i === 1 ? 'sit+read' : 'sit', cos.slave(60 + i, { garmentColor: '#8d8676' }), i ? -1 : 1, e[1], e[2], { z: 46 }); });
  S.person({ at: [68.6, F], facing: -1, costume: cos.slave(63, { garmentColor: '#8d8676' }), name: 'Dama', role: 'Capsarius', z: 46, pose: function (t, S) { var a = B.seq(S, 'thief'); return a > 6 && a < 38 ? { pose: 'cheer', note: 'Thief! Stop him!' } : { pose: 'sit', rot: 0.25, note: 'Dozing in the warm. He is paid to watch niches IX to XIV.' }; }, hidden: function (t, S) { var a = B.seq(S, 'thief'); return a > 9 && a < 36; } });
  [[61.5, 'reach', 'Pulling his tunic over his head.', 't'], [63.3, 'sit', 'Unlacing his boots.', 't'], [64.0, 'stand', 'Wrapping a towel round his waist.', 'b'], [65.6, 'reach', 'Putting his folded tunic into niche VII.', 'b'], [66.4, 'sit', 'Drying between his toes.', 'b'], [67.6, 'reach', 'Dressing again: an hour and a half well spent.', 't'],
    [69.4, 'stand', 'Combing wet hair.', 'b'], [70.3, 'crouch', 'Looking for a dropped coin.', 't'], [62.7, 'stand', 'Just in from the palaestra, still out of breath.', 'b'], [65.0, 'sit+drink', 'A cup of watered wine before the heat.', 'b'], [66.0, 'stand', 'Towel over his shoulder, heading for the warm room.', 'b'], [69.9, 'sit', 'Lacing his sandals.', 't']].forEach(function (e, i) {
    P(S, e[0], F, e[1] === 'reach' ? cyc([['reach', 3], ['stand', 3]], i) : e[1], e[3] === 't' ? cos.tunic(70 + i) : b(), i % 2 ? 1 : -1, 'Bather', e[2], e[1].indexOf('sit') === 0 ? { z: 46 } : (e[1] === 'stand' && e[3] === 'b' && i % 2 ? { carry: 'towel' } : null)); });
  [[61.9, 'towel'], [66.9, 'jug'], [70.6, 'bag']].forEach(function (e, i) { P(S, e[0], F, 'stand', sl(), i % 2 ? -1 : 1, 'Slave', 'Holding his master\'s things: strigil ring, oil flask, towel, sandals.', { carry: e[1] }); });
  P(S, 62.6, F, cyc([['cheer', 2], ['point', 3], ['talk', 3]]), cos.rich(81), 1, 'Angry bather', 'Insists his cloak was in niche III. It is in niche IV.', { name: 'Lucius Caecilius' });
  P(S, 60.3, F, 'stand', cos.boyB(82), 1, 'Boy', 'Too young to pay at the baths.'); P(S, 60.0, F, 'wave', cos.boy(83), 1, 'Boy', 'Waiting for his father.');
  [[67.9, 1], [68.3, -1], [68.95, -1]].forEach(function (e, i) { P(S, e[0] + 1.3, F + 0.0, chat(i * 3), i === 1 ? cos.tunic(85) : b(), e[1], 'Bather', 'Gossip: who is standing for aedile, and whose money is behind him.', { z: 51 }); });
  /* Z13 frigidarium (12) */
  var fy = function () { return S.state.frig - 1.32; };
  [[73.8, 'tread', 'Gasping. Fifteen degrees after the hot room.'], [74.4, 'float', 'Floating and looking up at the painted stars.'], [75.6, 'stand', 'Arms wrapped round himself.'], [76.0, 'tread', 'Ducking his head under.']].forEach(function (e, i) {
    S.person({ at: function () { return [e[0], e[1] === 'stand' ? -0.85 : S.state.frig - 0.12]; }, pose: e[1] === 'stand' ? 'stand' : function (t) { return { pose: e[1], u: t * 0.8 }; }, facing: i % 2 ? -1 : 1, costume: b(), role: 'Bather', note: e[2], hidden: function () { return S.state.frig < -0.3 || S.state.closed > 0.2; } }); });
  P(S, 73.12, 0.05 - 0.46, 'sit', b(), 1, 'Bather', 'Sitting on the step with the water to his chest.', { z: 46 }); P(S, 76.48, 0.05 - 0.46, 'sit', b(), -1, 'Bather', 'Getting used to it, one step at a time.', { z: 46 }); P(S, 76.8, 0.05 - 0.46, 'sit+talk', cos.old(90), -1, 'Bather', 'Says it was colder in his day.', { z: 46 });
  P(S, 72.9, F, 'stand', b(), 1, 'Bather', 'Standing under the niche fountain.', { z: 20 }); P(S, 76.7, F, cyc([['cheer', 2], ['stand', 3]]), b(), -1, 'Bather', 'Standing under the niche fountain.', { z: 20 });
  P(S, 72.25, F, 'stand', cos.att(91), 1, 'Attendant', 'Sluicing the wet marble with a bucket.', { carry: 'bucket' }); P(S, 77.4, F, cyc([['crouch', 3], ['stand', 2]]), cos.old(92), -1, 'Old man', 'Testing the water with one toe.');
  /* Z14 tepidarium (22) */
  [79.95, 80.35, 80.8, 81.25, 82.0, 82.4, 82.8].forEach(function (x, i) { P(S, x, F, i % 3 === 0 ? chatS(i) : i % 3 === 1 ? 'sit' : 'sit+talk', i === 4 ? cos.old(100) : b(), i % 2 ? -1 : 1, 'Bather', ['Sweating gently on Vaccula\'s bronze bench.', 'Talking prices.', 'Letting the warmth soak in before the hot room.'][i % 3], { z: 46 }); });
  P(S, 83.95, F, 'sit', b(), -1, 'Bather', 'On the bench by the laconicum door.', { z: 52 }); P(S, 81.55, F, 'sit+read', b(), 1, 'Bather', 'Reading someone else\'s letter.', { z: 46 });
  P(S, 79.45, F, 'stand', b(), 1, 'Bather', 'Being oiled before the heat.'); P(S, 79.75, F + 0.0, 'reach', sl(), -1, 'Slave', 'Oiling his master\'s shoulders.', { prop: 'bottle', z: 51 });
  P(S, 83.1, F, cyc([['cheer', 1.2], ['stand', 4]]), b(), 1, 'Client', 'Yelps each time. Seneca noted it from upstairs.'); P(S, 83.4, F, 'inspect', cos.att(101), -1, 'Hair-plucker (alipilus)', 'Tweezers and a pot of pitch plaster: armpits a speciality.', { prop: 'tool' });
  P(S, 80.9, F, 'crouch', b(), 1, 'Dice player', 'Three dice from a cup. Gambling was illegal, except at the Saturnalia.', { z: 58 }); P(S, 81.5, F, cyc([['crouch', 4], ['cheer', 1.5]]), b(), -1, 'Dice player', 'The "Venus" throw: all different.', { z: 58 });
  P(S, 82.75, F, 'stand', cos.att(102), -1, 'Attendant', 'Jug of water for anyone who feels faint.', { carry: 'jug', z: 58 });
  P(S, 79.2, F, cyc([['point', 3, 'scroll'], ['read', 5, 'scroll'], ['cheer', 2, 'scroll']]), cos.sage(103, { garment: 'towel', garmentColor: '#e6dcc6' }), 1, 'Poet', 'Reciting his own verses to men who cannot easily leave.', { z: 58, name: 'Ligurinus' });
  P(S, 79.9, F, 'listen', b(), -1, 'Trapped listener', 'Martial: "You read to me as I stand, you read to me as I sit, you read to me in the baths."', { z: 58 }); P(S, 80.3, F, 'lean', b(), -1, 'Trapped listener', 'Edging toward the door.', { z: 58 });
  /* Z15 laconicum (8) */
  [85.4, 85.95, 86.5, 87.1, 87.7, 88.2].forEach(function (x, i) { P(S, x, F, ['sit', 'sit+drink', 'sit', 'sit+talk', 'sit', 'sit+wave'][i], b(), i < 3 ? 1 : -1, 'Bather', ['Glistening. Dry heat at about 55 degrees.', 'Wiping his face.', 'A wet cloth on his head.', 'Counting how long he can stand it.', 'Eyes shut.', 'Fanning himself.'][i], { z: 46, prop: i === 1 ? 'sponge' : undefined }); });
  P(S, 86.2, F, 'stand', b(), 1, 'Bather', 'Just come in: the heat hits like a wall.');
  S.person({ at: [88.75, F], facing: 1, costume: cos.att(110), role: 'Attendant', name: 'Onesimus', pose: function (t, S) { var a = B.seq(S, 'stoke'); return a > 30 && a < 34 ? { pose: 'haul', note: 'Lowering the bronze disc to let the heat out' } : { pose: 'stand', note: 'Minds the chain that raises and lowers the bronze disc under the dome.' }; } });
  /* Z16 caldarium (34) */
  /* r3: five bathers on the seat step (was eleven, an illegible blob); drawn above the water item, with a tint over what is below the surface */
  [[103.75, 1, 'sit', 0], [104.25, 1, 'chat', 1], [104.75, 1, 'sit', 0], [105.15, -1, 'sit+talk', 9], [105.55, -1, 'sit', 10]].forEach(function (e, i) { var ax = e[0];
    S.person({ hidden: B.closedHide(ax), at: [ax, 0.36], pose: e[2] === 'chat' ? chatS(2) : e[2], facing: e[1], z: 61 + i * 0.1, costume: e[3] === 10 ? cos.old(120, { bulk: 1.35 }) : b(),
    name: e[3] === 10 ? 'Gnaeus Helvius Sabinus' : undefined, role: e[3] === 10 ? 'Magistrate' : e[3] === 9 ? 'Hanger-on' : 'Bather', note: e[3] === 10 ? 'Holding court from the best corner of the hot pool.' : e[3] === 9 ? 'Agrees with everything the magistrate says.' : ['Shoulder to shoulder in water at 40 degrees.', 'Eyes closed.', 'Talking too much.'][i % 3] }); });
  S.mid({ z: 64, name: 'alveus tint', bbox: [103.4, 0.5, 105.8, 1.2] }, function (g) { var L = S.state.alv; if (L > 0.52) { g.rect(103.42, 0.5, 2.36, L - 0.5, { fill: C.wHot, alpha: 0.55 }); g.line(103.42, L, 105.78, L, { stroke: '#e6f4f0', lw: 'fine' }); } });
  P(S, 102.9, 0.75, cyc([['stand', 4], ['crouch', 2]]), b(), 1, 'Bather', 'One foot in. It is hotter than it looks.'); P(S, 103.3, 1.10, 'sit', b(), -1, 'Bather', 'Sitting on the rim to cool off.', { z: 46 });
  [[90.6, 1], [90.95, 1], [92.2, -1], [92.55, -1], [91.3, 1], [91.75, -1]].forEach(function (e, i) { P(S, e[0], F, cyc([['inspect', 2.5], ['stand', 2], ['drink', 1.5, 'sponge']], i * 1.7), b(), e[1], 'Bather', 'Splashing cool water from the labrum on face and neck.', { z: i === 0 || i === 3 ? 52 : 30 }); });
  [[94.8, 'sit'], [95.5, 'sit+talk'], [96.6, 'sit'], [97.4, 'sit+drink'], [98.1, 'sit'], [99.9, 'sit+talk'], [100.6, 'sit'], [101.5, 'sit']].forEach(function (e, i) { P(S, e[0], F, e[1], i === 6 ? cos.old(121) : b(), i % 2 ? -1 : 1, 'Bather', ['Sweating on the stone bench.', 'The air is only about 40 degrees, but nearly saturated.', 'Watching the light move across the floor.'][i % 3], { z: 46, prop: e[1] === 'sit+drink' ? 'sponge' : undefined }); });
  [[93.9, 94.3], [98.9, 99.3], [101.9, 102.3]].forEach(function (e, i) { P(S, e[0], F, i === 1 ? 'cheer' : 'stand', b(), 1, 'Bather', 'Being scraped down.'); P(S, e[1], F, cyc([['reach', 2, 'strigil'], ['inspect', 2, 'strigil']], i), sl(), -1, 'Slave', 'Strigil work: long strokes down the back, then flick.'); });
  P(S, 96.9, F, cyc([['reach', 2], ['stand', 3]]), cos.att(122), -1, 'Bath attendant', 'Pouring hot water over a client with a ladle.', { prop: 'ladle', z: 52 });
  S.person({ at: function (t) { return [97.9 + 0.5 * sin(t * 0.7), F + 0.07 * Math.abs(sin(t * 6))]; }, pose: function (t) { return { pose: 'dance', u: t }; }, costume: b(), role: 'Bather', note: 'Lost a clog. The floor is at 45 degrees.', facing: function (t) { return Math.cos(t * 0.7) > 0 ? 1 : -1; }, z: 53 });

  /* wanderers: bathers drifting through the changing room and the hot hall */
  S.poi('apod', 63.0, { pose: 'reach', dur: [3, 6], note: 'Looking for his niche' }); S.poi('cald', 93.0, { pose: 'reach', dur: [3, 5], facing: -1, note: 'A splash at the labrum' }); S.poi('tepid', 81.0, { pose: 'talk', dur: [4, 8], note: 'Stopping for a word' });
  S.wander({ n: 5, floors: ['apod', 'destr'], costume: function (i, r) { return cos.bather(400 + i); }, role: 'Bather', seed: 21, speed: [0.6, 1.0], notes: ['On his way round the circuit', 'Looking for a friend'] });
  S.wander({ n: 4, floors: ['cald'], costume: function (i, r) { return cos.bather(420 + i); }, role: 'Bather', seed: 22, speed: [0.5, 0.8], notes: ['Walking on wooden clogs: the floor is too hot for bare feet'] });
  S.wander({ n: 2, floors: ['tepid'], costume: function (i, r) { return cos.bather(430 + i); }, role: 'Bather', seed: 23, speed: [0.5, 0.8], notes: ['Passing through to the hot room'] });

  S.zone({ x: 65.4, y: 5.9, w: 9, title: 'Apodyterium', minPx: 9, maxPx: 60 }); S.zone({ x: 74.8, y: 3.3, w: 5, title: 'Frigidarium', minPx: 12, maxPx: 70 }); S.zone({ x: 81.4, y: 4.4, w: 5, title: 'Tepidarium', minPx: 12, maxPx: 70 });
  S.zone({ x: 87.1, y: 5.2, w: 4, title: 'Laconicum', minPx: 14, maxPx: 70 }); S.zone({ x: 98, y: 5.6, w: 12, title: 'Caldarium', minPx: 8, maxPx: 60 }); S.zone({ x: 57.3, y: 3.6, w: 3.4, title: 'Destrictarium', minPx: 16, maxPx: 80 });
  S.zone({ x: 98, y: -0.33, w: 10, title: 'Hypocaust', minPx: 22, maxPx: 70, color: '#f1ebdd' });
});
