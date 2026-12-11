/* BURJ part — round 3: filling the base. Shopfronts and shoppers in the podium beyond the boulevard (x 82–112),
   a mashrabiya frieze on the promenade podium, palms with ringed trunks and fine fronds at close zoom, the service
   level under the forecourt (refuse room, roll cages, a forklift, pipe runs), turning jet fans and a sump in B2. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, INK = XS.INK, C = XS.costume, CO = G.CO, box = G.box;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  var hair = { stroke: INK, lw: 'hair' };

  /* ---------- palms: K.tree when small; up close a tapered, ringed trunk and arching fronds with leaflets ---------- */
  var oldPalm = G.palm;
  G.palm = function (g, x, y, h, seed) {
    if (g.px * h < 90) return oldPalm(g, x, y, h, seed);
    var r = XS.rand(seed * 13 + 5), lean = (r() - 0.5) * 0.08 * h, tx = x + lean, ty = y + h, i, k, c = g.ctx;
    g.poly([x - 0.24, y, x + 0.24, y, tx + 0.15, ty, tx - 0.15, ty], st('#8a6a48'));
    c.beginPath(); for (i = 0.35; i < h - 0.3; i += 0.32) { var u = i / h, cx = x + lean * u, w = 0.24 - 0.09 * u; c.moveTo(cx - w, y + i); c.quadraticCurveTo(cx, y + i - 0.08, cx + w, y + i); } g.paint({ stroke: '#5e4630', lw: 'hair' });
    g.circle(tx, ty, 0.28, st('#6f5a2e', 'hair')); for (i = 0; i < 4; i++) g.circle(tx - 0.2 + i * 0.13, ty - 0.12, 0.08, '#c98a2c');                 // dates under the crown
    for (k = 0; k < 11; k++) {
      var a = -Math.PI * 0.08 + Math.PI * 1.16 * k / 10 + (r() - 0.5) * 0.15, L = 2.2 + r() * 0.9, ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.55 - (Math.abs(Math.cos(a)) * 0.9),
        mx = tx + Math.cos(a) * L * 0.55, my = ty + Math.sin(a) * L * 0.55 + 0.35, col = k % 3 ? '#4f8a3c' : '#3f7a34';
      g.quad(tx, ty, mx, my, ex, ey, { stroke: col, lwWorld: 0.07, minLw: 0.8 });
      c.beginPath(); for (i = 1; i < 9; i++) { var q = i / 9, px0 = (1 - q) * (1 - q) * tx + 2 * (1 - q) * q * mx + q * q * ex, py0 = (1 - q) * (1 - q) * ty + 2 * (1 - q) * q * my + q * q * ey, ll = 0.45 * (1 - q * 0.6);
        c.moveTo(px0, py0); c.lineTo(px0 + Math.cos(a - 1.9) * ll, py0 + Math.sin(a - 1.9) * ll - 0.12); c.moveTo(px0, py0); c.lineTo(px0 + Math.cos(a + 1.9) * ll, py0 + Math.sin(a + 1.9) * ll - 0.12); }
      g.paint({ stroke: col, lwWorld: 0.035, minLw: 0.5 });
    }
  };

  /* ---------- the podium beyond the boulevard: shopfronts under awnings, goods, a café ---------- */
  var SHOPS = ['fashion', 'cafe', 'perfume', 'shoes', 'dates', 'books'];
  S.back({ z: -55, name: 'podium shopfronts', bbox: [82, -0.4, 112, 6], minPx: 5 }, function (g) {
    var px = g.px, i, k;
    for (i = 0; i < 5; i++) {
      var x = 84 + i * 5.5, w = 3.6, y0 = 0.6, kind = SHOPS[i], cols = ['#8c2f2a', '#3d5a80', '#6c5fb5', '#4b6b57', '#b08d60', '#1f3a8a'];
      g.rect(x, y0, w, 3.4, '#f1e9d8'); g.rect(x, y0, w, 0.35, '#d9cfbb');                                                          // lit interior
      g.rect(x - 0.2, y0 + 3.4, w + 0.4, 0.5, st(cols[i])); if (px > 9) for (k = 0; k < 6; k++) g.rect(x - 0.2 + k * (w + 0.4) / 6, y0 + 3.4, (w + 0.4) / 12, 0.5, '#f4f1e8');   // striped awning
      g.poly([x - 0.2, y0 + 3.4, x + w + 0.2, y0 + 3.4, x + w + 0.45, y0 + 3.05, x - 0.45, y0 + 3.05], st(cols[i], 'hair'));
      var by = y0 + 0.35;
      if (kind === 'fashion') { for (k = 0; k < 3; k++) { var mx = x + 0.7 + k * 1.1; g.line(mx, by, mx, by + 0.4, hair); g.poly([mx - 0.25, by + 0.4, mx + 0.25, by + 0.4, mx + 0.15, by + 1.4, mx - 0.15, by + 1.4], st(['#c8372d', '#f4f1e8', '#1b2238'][k], 'hair')); g.circle(mx, by + 1.58, 0.14, st('#e7dfcf', 'hair')); } }
      else if (kind === 'cafe') { g.rect(x + 0.3, by, 1.4, 1.0, st('#5a4638', 'hair')); g.rect(x + 0.5, by + 1.0, 0.4, 0.45, st('#8d969c', 'hair')); for (k = 0; k < 2; k++) K.table(g, x + 2.1 + k * 0.8, by, 0.55, { h: 0.7, color: '#3b2a22' }); g.text('CAFÉ', x + w / 2, y0 + 3.62, { size: 0.28, fill: '#f4f1e8', font: 'display', minPx: 5 }); }
      else if (kind === 'perfume') { for (k = 0; k < 3; k++) { g.rect(x + 0.4 + k * 1.1, by, 0.8, 0.9, st('#e7dfcf', 'hair')); for (var b = 0; b < 4; b++) g.rrect(x + 0.47 + k * 1.1 + b * 0.18, by + 0.9, 0.12, 0.22 + (b % 2) * 0.08, 0.03, st(['#d6a94a', '#8c2f2a', '#39c0c8', '#6c5fb5'][b], 'hair')); } }
      else if (kind === 'shoes') { for (k = 0; k < 3; k++) { g.rect(x + 0.3, by + 0.5 + k * 0.7, w - 0.6, 0.05, '#8d969c'); for (var s = 0; s < 6; s++) g.rrect(x + 0.4 + s * 0.5, by + 0.55 + k * 0.7, 0.36, 0.13, 0.05, ['#1b2238', '#c8372d', '#f4f1e8', '#b08d60'][(s + k) % 4]); } }
      else if (kind === 'dates') { for (k = 0; k < 4; k++) { g.rect(x + 0.3 + k * 0.82, by, 0.7, 0.8, st('#d6a94a', 'hair')); g.ellipse(x + 0.65 + k * 0.82, by + 0.85, 0.3, 0.1, '#5a3a22'); } }
      else { for (k = 0; k < 2; k++) K.shelf(g, x + 0.3 + k * 1.7, by, 1.4, 2.0, { goods: 'books', rows: 4 }); }
      g.rect(x, y0, w, 3.4, { fill: '#cfe3ea', alpha: 0.28 }); g.line(x, y0, x, y0 + 3.4, { stroke: '#6d7a80', lw: 'hair' }); g.line(x + w, y0, x + w, y0 + 3.4, { stroke: '#6d7a80', lw: 'hair' });
      if (px > 14) g.line(x + w / 2, y0, x + w / 2, y0 + 3.0, { stroke: '#6d7a80', lw: 'hair' });
    }
  });
  S.crowd({ name: 'podium shoppers', x0: 83.5, x1: 110.5, y: 0.6, rows: 1, spacing: 1.1, density: 0.45, pose: function (i) { return ['stand', 'talk', 'phone', 'point', 'drink'][i % 5]; }, facing: 0, seed: 331, costume: ['tourist', 'gulfMan', 'gulfWoman', 'office', 'child'], z: 30, minPx: 4 });

  /* ---------- promenade podium (W2 side): a mashrabiya frieze over the shop glass, café parasols ---------- */
  S.back({ z: -55, name: 'mashrabiya frieze', bbox: [-70, 0, -35, 6.6], minPx: 6 }, function (g) {
    var c = g.ctx, x, y; g.rect(-69.6, 0.4, 34.2, 5.9, '#c9bea5');
    c.beginPath(); for (x = -69.2; x < -35.6; x += 0.8) for (y = 0.8; y < 6.0; y += 0.8) { c.moveTo(x, y + 0.4); c.lineTo(x + 0.4, y); c.lineTo(x + 0.8, y + 0.4); c.lineTo(x + 0.4, y + 0.8); c.closePath(); }
    g.paint({ stroke: '#9c8f72', lw: 'hair' }); if (g.px > 14) { c.beginPath(); for (x = -68.8; x < -35.6; x += 0.8) for (y = 1.2; y < 6.0; y += 0.8) { c.moveTo(x + 0.06, y); c.arc(x, y, 0.06, 0, 6.29); } g.paint({ fill: '#8a7d60' }); }
    g.line(-70, 0.4, -35, 0.4, { stroke: INK, lw: 'fine' });
  });

  /* ---------- service level under the forecourt (x 52–112, Concourse level) ---------- */
  var yS = G.CON + 0.08;
  S.back({ z: -29, name: 'service level fit', bbox: [52, G.CON, 112, -0.6], minPx: 5 }, function (g) {
    var px = g.px, i;
    g.rect(53, yS, 58, 0.05, '#e3c62f'); if (px > 8) for (i = 0; i < 12; i++) g.rect(54 + i * 4.8, yS, 2.2, 0.05, '#22252c');       // aisle line
    /* refuse room: compactor and skip, the chute from L78–129 ends far above; here the bags come by trolley */
    g.rect(54, yS, 3.4, 2.2, st('#3f6f3a')); g.rect(54.2, yS + 1.4, 3.0, 0.5, st('#5a8f6a', 'hair')); g.rect(57.6, yS, 2.6, 1.4, st('#59616d')); if (px > 10) { g.text('REFUSE', 55.7, yS + 2.5, { size: 0.28, fill: '#59616d', font: 'mono' }); g.rect(57.8, yS + 1.4, 2.2, 0.12, '#22252c'); }
    /* roll cages of linen and stock */
    [63, 64.3, 65.6, 72].forEach(function (x, k) { g.rect(x, yS + 0.12, 1.1, 1.6, { fill: ['#f4f1e8', '#bcd6e0', '#f4f1e8', '#d6a94a'][k], alpha: 0.9 }); g.rect(x, yS + 0.12, 1.1, 1.6, { stroke: '#59616d', lw: 'fine' }); if (px > 10) { for (var j = 1; j < 4; j++) g.line(x, yS + 0.12 + j * 0.4, x + 1.1, yS + 0.12 + j * 0.4, { stroke: '#59616d', lw: 'hair' }); g.line(x + 0.55, yS + 0.12, x + 0.55, yS + 1.72, { stroke: '#59616d', lw: 'hair' }); } g.circle(x + 0.15, yS + 0.06, 0.06, '#22252c'); g.circle(x + 0.95, yS + 0.06, 0.06, '#22252c'); });
    /* forklift, parked and charging */
    g.rect(78, yS + 0.25, 1.6, 0.9, st('#e3c62f')); g.rect(78.2, yS + 1.15, 0.9, 1.0, { fill: 'none', stroke: '#22252c', lw: 'fine' }); g.line(79.8, yS, 79.8, yS + 2.1, { stroke: '#22252c', lw: 'obj' }); g.rect(79.8, yS + 0.05, 0.9, 0.08, '#22252c');
    g.circle(78.35, yS + 0.22, 0.22, st('#22252c', 'hair')); g.circle(79.35, yS + 0.22, 0.22, st('#22252c', 'hair')); g.rect(76.6, yS + 0.6, 0.4, 0.8, st('#59616d', 'hair')); g.quad(77, yS + 1.0, 77.4, yS + 0.3, 78, yS + 0.8, { stroke: '#22252c', lw: 'hair' });
    /* pallets of water and a bank of AHU louvres */
    K.pallet(g, 84, yS, 1.2); for (i = 0; i < 8; i++) g.rect(84.05 + (i % 4) * 0.28, yS + 0.15 + Math.floor(i / 4) * 0.35, 0.26, 0.33, st('#8fd0e8', 'hair'));
    g.rect(92, yS, 7.5, 2.8, st('#b9c0c4')); if (px > 6) for (i = 0; i < 14; i++) g.line(92.2, yS + 0.2 + i * 0.18, 99.3, yS + 0.2 + i * 0.18, { stroke: '#7d878e', lw: 'hair' });
    g.rect(101, yS, 1.4, 2.2, st('#c8372d')); if (px > 10) g.text('FIRE PUMP', 101.7, yS + 2.4, { size: 0.2, fill: '#59616d', font: 'mono' });
    /* pipe runs under the soffit: sprinkler, chilled water, drainage */
    var ys = -0.9; g.line(52, ys - 0.05, 112, ys - 0.05, { stroke: P.fire, lwWorld: 0.12, minLw: 0.6 }); g.line(52, ys - 0.35, 112, ys - 0.35, { stroke: P.chs, lwWorld: 0.25, minLw: 0.8 }); g.line(52, ys - 0.65, 112, ys - 0.65, { stroke: P.drain, lwWorld: 0.2, minLw: 0.7 });
    if (px > 10) for (i = 53; i < 112; i += 3) { g.line(i, ys, i, ys - 0.7, { stroke: '#59616d', lw: 'hair' }); g.circle(i + 1.5, ys - 0.12, 0.05, '#c8372d'); }
  });
  S.walker({ role: 'Porter', note: 'Pushing a roll cage of clean linen from the laundry lift to the hotel service lift.', costume: CO.keeper ? CO.keeper(331) : 'cleaner', route: [[60, yS], [74, yS]], mode: 'pingpong', speed: 0.8, gait: 'push', stops: [{ i: 1, dur: 10, pose: 'reach' }], minPx: 3 });
  S.person({ role: 'Waste handler', note: 'Sorting: cardboard, glass, food waste. A tower this size makes about a skip a day.', costume: C.cleaner ? C.cleaner(332) : 'cleaner', at: [56.2, yS], facing: 1, pose: 'haul', minPx: 3 });
  S.person({ role: 'Fire-pump tester', note: 'Weekly churn test: the diesel pump runs for half an hour against a closed valve.', costume: C.technician(333), at: [100.4, yS], facing: 1, pose: 'inspect', prop: 'clipboard', minPx: 3 });

  /* ---------- B2: the jet fans really turn; a sump pit with a float switch in the water room ---------- */
  S.mid({ z: 10, name: 'B2 jet fans', bbox: [-101, G.B1 - 1.5, 112, G.B1 - 1.0], minPx: 9 }, function (g, t) {
    for (var x = -100; x < 110; x += 26) { if (!g.vis(x, G.B1 - 1.5, x + 1.6, G.B1 - 1.0)) continue; var cx = x + 0.8, cy = G.B1 - 1.25, a = t * 9 + x;
      g.ellipse(cx - 0.62, cy, 0.06, 0.18, { fill: '#59616d', stroke: INK, lw: 'hair' }); for (var k = 0; k < 3; k++) { var dy = 0.17 * Math.sin(a + k * 2.094); g.line(cx - 0.62, cy, cx - 0.6, cy + dy, { stroke: '#22252c', lw: 'fine' }); } }
  });
  S.back({ z: -29, name: 'B2 sump', bbox: [28, G.B2 - 1.3, 40, G.B1], minPx: 6 }, function (g) {
    var y = G.B2 + 0.06; box(g, 30, y - 1.1, 32.4, y, '#3f4a52'); g.rect(30.1, y - 1.0, 2.2, 0.55, { fill: '#5d7a7a', alpha: 0.9 }); g.rect(30, y - 0.02, 2.4, 0.06, '#8d969c');
    F_vpump(g, 31.2, y); g.circle(30.6, y - 0.42, 0.08, '#e3c62f'); g.line(30.6, y - 0.42, 30.6, y + 0.3, { stroke: INK, lw: 'hair' });
    K.pipe(g, [[31.4, y + 1.3], [31.4, y + 2.2], [36, y + 2.2]], 0.15, { color: P.drain }); g.rect(34.5, y, 0.8, 1.5, st('#c9cfd3', 'hair')); g.circle(34.9, y + 1.15, 0.18, st('#f4f1e8', 'hair'));
    if (g.px > 12) g.text('SUMP · DEWATERING', 31.2, y + 2.55, { size: 0.22, fill: '#59616d', font: 'mono' });
  });
  function F_vpump(g, x, y) { G.F.vpump(g, x, y); }
});
