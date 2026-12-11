/* BANK part — the ground itself (Z34 and §8): sewers, the Queen Victoria Street pipe subway, the buried Walbrook,
   archaeology and small finds, tree roots; and the title-block band (§2.9): plan key, five true-scale key sections,
   scale bar. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume;
  var SEW = XS.mat.sewage ? XS.mat.sewage.base : '#5d5a3c';
  var SW = B.SEWER2 = { x0: 58, x1: 136, inv: -7.2, crown: -5.3 };      // King William Street egg sewer (side-on along the cut)
  var PS = B.PIPESUB = { x0: -240, x1: -165, fl: -4.6, crown: -2.2 };     // City pipe subway under Queen Victoria Street

  /* ---------- Z34 leg 2: the egg sewer along King William Street, with a side entrance and manhole ---------- */
  S.back({ z: -60, name: 'sewer:KWS', bbox: [SW.x0 - 1, SW.inv - 1, SW.x1 + 1, 0.2] }, function (g) {
    g.rect(SW.x0, SW.inv - 0.35, SW.x1 - SW.x0, SW.crown - SW.inv + 0.7, { cut: 'brick', lw: 'cut' });
    g.rect(SW.x0, SW.inv, SW.x1 - SW.x0, SW.crown - SW.inv, '#4a4038'); g.shade(SW.x0, SW.crown - 0.3, SW.x1 - SW.x0, 0.3, 0.25);
    g.rect(SW.x0, SW.inv, SW.x1 - SW.x0, 0.12, SEW);
    if (g.px > 10) { var c = g.ctx, x; c.beginPath(); for (x = g.visX0(SW.x0); x < g.visX1(SW.x1); x += 0.3) { c.moveTo(x, SW.inv + 0.12); c.lineTo(x, SW.crown); } g.paint({ stroke: 'rgba(0,0,0,0.12)', lw: 'hair' }); }
    // ends: shown end-on as egg sections, narrow end down
    [SW.x0, SW.x1].forEach(function (x) { g.ellipse(x, (SW.inv + SW.crown) / 2 + 0.1, 0.65, 1.05, { cut: 'brick' }); g.path(function (c) { c.ellipse(x, (SW.inv + SW.crown) / 2 + 0.1, 0.45, 0.85, 0, 0, XS.TAU); }, '#2b2620'); });
    // side entrance shaft and manhole to the street at x 118
    g.rect(117.2, SW.crown, 1.6, B.ground(118) - SW.crown, { cut: 'brick', lw: 'obj' }); g.rect(117.5, SW.crown, 1.0, B.ground(118) - SW.crown - 0.1, '#3d3530');
    K.ladder(g, 117.6, SW.inv + 0.1, B.ground(118) - 0.1, { w: 0.5 }); g.rect(117.3, B.ground(118) - 0.1, 1.4, 0.1, '#2b2f3a');
    if (g.px > 18) { for (var i = 0; i < 6; i++) g.ellipse(90 + i * 7.3, SW.inv + 0.13, 0.25, 0.04, { fill: '#e6dcc0', alpha: 0.7 }); }
  });
  S.emitter({ kind: 'drip', x: 104, y: SW.crown - 0.05, rate: 0.8, life: 1.2, minPx: 25, name: 'sewer drip' });

  /* ---------- leg 1: the pipe subway, the Walbrook sewer end-on, a mosaic; leg 3: the low-level interceptor ---------- */
  S.back({ z: -60, name: 'sewer:leg1', bbox: [-345, -9, -160, 0.2] }, function (g) {
    // pipe subway: brick arch 3.6 wide x 2.4 high, mains on brackets
    g.path(function (c) { c.moveTo(PS.x0, PS.fl - 0.4); c.lineTo(PS.x1, PS.fl - 0.4); c.lineTo(PS.x1, PS.crown + 0.45); c.lineTo(PS.x0, PS.crown + 0.45); c.closePath(); }, { cut: 'brick', lw: 'cut' });
    g.rect(PS.x0, PS.fl, PS.x1 - PS.x0, PS.crown - PS.fl, '#c9b796'); g.rect(PS.x0, PS.crown - 0.9, PS.x1 - PS.x0, 0.9, '#d6c6a4'); g.shade(PS.x0, PS.crown - 0.35, PS.x1 - PS.x0, 0.35, 0.18); g.rect(PS.x0, PS.fl, PS.x1 - PS.x0, 0.1, '#8b7f6c');
    K.pipe(g, [[PS.x0, PS.fl + 1.75], [PS.x1, PS.fl + 1.75]], 0.6, { color: 'castIron', flanges: true, every: 3.66 });
    K.pipe(g, [[PS.x0, PS.fl + 0.95], [PS.x1, PS.fl + 0.95]], 0.4, { color: 'yellow' });
    if (g.px > 6) { var c = g.ctx, x; c.beginPath(); for (x = PS.x0 + 1.5; x < PS.x1; x += 3) { c.rect(x, PS.fl + 0.6, 0.12, 1.6); } g.paint({ fill: '#3a3f4c' }); for (x = PS.x0 + 6; x < PS.x1; x += 12) { g.rect(x, PS.crown - 0.12, 0.6, 0.1, '#fff3c0'); } }
    // manhole shafts to the pavement at both ends
    [PS.x0 + 2, PS.x1 - 2].forEach(function (x) { var gy = B.ground(x); g.rect(x - 0.6, PS.crown, 1.2, gy - PS.crown, '#3d3530'); K.ladder(g, x - 0.25, PS.fl + 0.1, gy - 0.1, { w: 0.45 }); g.rect(x - 0.7, gy - 0.1, 1.4, 0.1, '#2b2f3a'); });
    // the Walbrook: a brick sewer end-on, in the old river channel cut into the alluvium
    var wx = -313, wy = -6.75;
    g.path(function (c) { c.moveTo(wx - 7, B.layerY('roman', wx - 7)); c.quadraticCurveTo(wx, -9.4, wx + 5, B.layerY('roman', wx + 5)); c.closePath(); }, { fill: '#56503e', stroke: INK, lw: 'fine', alpha: 0.85 });
    if (g.px > 5) { var c2 = g.ctx; c2.beginPath(); for (var k = 0; k < 7; k++) { c2.moveTo(wx - 5 + k * 0.4, -7.6 - k * 0.12); c2.lineTo(wx + 3.5 - k * 0.5, -7.6 - k * 0.12); } g.paint({ stroke: '#7d7458', lw: 'hair' }); }
    g.circle(wx, wy, 0.95, { cut: 'brick' }); g.circle(wx, wy, 0.75, '#2b2620'); g.path(function (c) { c.moveTo(wx - 0.72, wy - 0.25); c.lineTo(wx + 0.72, wy - 0.25); c.arc(wx, wy, 0.75, -0.34, Math.PI + 0.34, true); c.closePath(); }, { fill: '#6d6a45' });
    if (g.px > 8) g.text('river Walbrook', wx, wy - 1.6, { size: 0.5, fill: '#e6dcc0', font: 'text', minPx: 5, alpha: 0.8 });
    // a Roman mosaic fragment (a nod to the pavement found under Queen Victoria Street in 1869)
    var mx = -235, my = -5.8; g.rect(mx - 2, my - 0.2, 4, 0.2, { fill: '#c8b48a', stroke: INK, lw: 'hair' });
    if (g.px > 12) { var cc = ['#e9e2d0', '#2b2b33', '#b84a2e', '#e2b64a']; for (var q = 0; q < 20; q++) g.rect(mx - 2 + q * 0.2, my - 0.08, 0.18, 0.08, cc[(q * 7 + (q >> 2)) % 4]); }
    // tree root ball under the plane tree at x -230
    roots(g, -230);
  });
  S.back({ z: -60, name: 'sewer:leg3', bbox: [330, -14, 360, 0.2] }, function (g) {
    var x = 345, y = -11.5; g.circle(x, y, 1.55, { cut: 'brick' }); g.circle(x, y, 1.2, '#2b2620'); g.path(function (c) { c.moveTo(x - 1.1, y - 0.5); c.lineTo(x + 1.1, y - 0.5); c.arc(x, y, 1.2, -0.43, Math.PI + 0.43, true); c.closePath(); }, { fill: '#6d6a45' });
    if (g.px > 8) g.text('low-level interceptor', x, y - 2.0, { size: 0.5, fill: '#e6dcc0', font: 'text', minPx: 5, alpha: 0.8 });
  });
  function roots(g, x) {
    var gy = B.ground(x), c = g.ctx, i; if (g.px < 3) return;
    g.ellipse(x, gy - 0.9, 2.6, 1.0, { fill: '#5a4636', alpha: 0.55 });
    c.beginPath(); for (i = 0; i < 9; i++) { var a = -0.3 - i / 8 * 2.55, l = 1.6 + XS.hash(x, i) * 1.4; c.moveTo(x, gy - 0.2); c.quadraticCurveTo(x + Math.cos(a) * l * 0.5, gy - 0.4 + Math.sin(a) * l * 0.3, x + Math.cos(a) * l, Math.max(gy - 2.1, gy + Math.sin(a) * l * 0.8)); }
    g.paint({ stroke: '#3a2a20', lw: 1.6, cap: 'round' });
  }
  S.back({ z: -60, name: 'roots 320', bbox: [315, -3, 325, 0] }, function (g) { roots(g, 320); });

  /* ---------- the 1941 bomb crater under the junction (back-filled rubble round the ticket hall) and piles under Bloomberg ---------- */
  S.back({ z: -59, name: 'crater+piles', bbox: [-345, -15, 22, 0.2] }, function (g) {
    g.path(function (c) { c.moveTo(-72, -0.5); c.quadraticCurveTo(-68, -9.6, -26, -10.2); c.quadraticCurveTo(14, -9.6, 20, -0.4); c.closePath(); }, { cut: 'gravel', lw: 'fine', alpha: 0.55 });
    g.path(function (c) { c.moveTo(-72, -0.5); c.quadraticCurveTo(-68, -9.6, -26, -10.2); c.quadraticCurveTo(14, -9.6, 20, -0.4); }, { stroke: '#2a1c14', lw: 'fine', dash: [5, 3] });
    if (g.px > 6) g.text('1941 bomb crater, back-filled', -66, -8.6, { size: 0.55, fill: '#f0e6d0', align: 'left', font: 'text', minPx: 5, halo: '#3d3229' });
    for (var x = -340; x <= -320; x += 4) { g.rect(x - 0.45, -14.0, 0.9, 5.4, { fill: '#a9aaa4', stroke: INK, lw: 'hair', alpha: 0.75 }); }
    if (g.px > 10) g.text('piles of the building above stop short of the W&C tunnel', -330, -14.6, { size: 0.4, fill: '#e6dcc0', font: 'text', minPx: 5 });
  });

  /* ---------- archaeology: a Roman road, a timber-lined well, small finds at close zoom ---------- */
  S.back({ z: -59, name: 'archaeology', bbox: [55, -10, 185, 0] }, function (g) {
    // Roman road section x 60..72: cambered gravel layers at about -4.6
    for (var k = 0; k < 4; k++) { var y = -4.6 + k * 0.22, w = 6 - k * 0.3; g.path(function (c) { c.moveTo(66 - w, y - 0.2); c.quadraticCurveTo(66, y + 0.35, 66 + w, y - 0.2); c.lineTo(66 + w, y - 0.42); c.quadraticCurveTo(66, y + 0.12, 66 - w, y - 0.42); c.closePath(); }, { fill: ['#b8a272', '#cdb98a', '#a99364', '#d8c79c'][k], stroke: INK, lw: 'hair' }); }
    if (g.px > 6) g.text('Roman road', 66, -3.55, { size: 0.45, fill: '#3a2a20', font: 'text', minPx: 5 });
    // Roman timber-lined well, x 176, to -9
    var wx = 176, top = B.layerY('roman', wx) + 0.2; g.rect(wx - 0.75, -9, 1.5, top + 9, { fill: '#7b5a3c', stroke: INK, lw: 'fine' }); g.rect(wx - 0.55, -8.8, 1.1, top + 8.8, '#3a3026');
    if (g.px > 8) { var c = g.ctx; c.beginPath(); for (var y2 = -9; y2 < top; y2 += 0.3) { c.moveTo(wx - 0.75, y2); c.lineTo(wx - 0.55, y2); c.moveTo(wx + 0.55, y2); c.lineTo(wx + 0.75, y2); } g.paint({ stroke: '#4a3424', lw: 'hair' }); }
  });
  S.back({ z: -58, name: 'small finds', minPx: 22, bbox: [B.X0, -8, B.X1, 0] }, function (g) {
    var F = [[-262, 'pipe'], [-215, 'oyster'], [-205, 'wall'], [92, 'pipe'], [104, 'oyster'], [128, 'pot'], [188, 'wall'], [215, 'pipe'], [238, 'coin'], [384, 'oyster'], [398, 'pipe'], [456, 'pot']];
    F.forEach(function (f) {
      var x = f[0]; if (!g.vis(x - 2, -8, x + 2, 0)) return; var yd = B.layerY('dark', x), yr = B.layerY('roman', x);
      if (f[1] === 'pipe') { var y = yd - 0.5; g.line(x - 0.18, y, x + 0.12, y + 0.04, { stroke: '#eee6d6', lw: 2.2, cap: 'round' }); g.circle(x + 0.15, y + 0.06, 0.05, { fill: '#eee6d6', stroke: INK, lw: 'hair' }); }
      else if (f[1] === 'oyster') { var y3 = yr - 0.6; for (var j = 0; j < 4; j++) g.ellipse(x + j * 0.22, y3 + (j % 2) * 0.08, 0.12, 0.06, { fill: '#d9d4c4', stroke: '#6d6758', lw: 'hair' }, j * 0.6); }
      else if (f[1] === 'wall') { var y4 = yd - 1.8; for (var r = 0; r < 4; r++) for (var q = 0; q < 3; q++) g.rect(x - 0.9 + q * 0.6 + (r % 2) * 0.3, y4 + r * 0.28, 0.56, 0.26, { fill: r % 2 ? '#e8e3d3' : '#8f8a78', stroke: INK, lw: 'hair' }); }
      else if (f[1] === 'pot') { var y5 = yr - 1.0; g.path(function (c) { c.moveTo(x - 0.15, y5); c.quadraticCurveTo(x - 0.25, y5 + 0.25, x - 0.1, y5 + 0.35); c.lineTo(x + 0.1, y5 + 0.35); c.quadraticCurveTo(x + 0.25, y5 + 0.25, x + 0.15, y5); c.closePath(); }, { fill: '#b8643a', stroke: INK, lw: 'hair' }); }
      else { g.circle(x, yr - 0.4, 0.06, { fill: '#9a7a3a', stroke: INK, lw: 'hair' }); }
    });
  });

  /* ---------- people in the ground: flushers in the pipe subway and the Walbrook ---------- */
  S.walker({ name: 'Kath Doyle', role: 'Sewer flusher', note: 'Walking the pipe subway with a gas detector clipped to her chest', costume: Cs.miner(7080, { garment: 'overalls', garmentColor: '#2b3a5a', hat: 'hardhat', hatColor: '#f2f2f2' }), prop: 'lantern',
    route: [[PS.x0 + 3, PS.fl], [PS.x1 - 3, PS.fl]], mode: 'pingpong', speed: 0.6, stops: [{ i: 1, dur: 12, pose: 'inspect', note: 'Checking a water-main joint for weeping' }] });
  S.person({ role: 'Brown rat', critter: 'rat', note: 'Lives in the pipe subway. Knows every bracket.', at: function (t) { return [-200 + 18 * XS.pingpong(t, 25), PS.fl]; }, facing: function (t) { return XS.loop(t, 25) < 0.5 ? 1 : -1; }, pose: function (t) { return { pose: 'walk', u: t * 3 }; }, scale: 0.8, minPx: 20 });

  /* =================== TITLE-BLOCK BAND =================== */
  var TY0 = B.TB0, TY1 = B.TB1;
  function caption(g, x, y, s, o) { g.text(s, x, y, Object.assign({ size: 1.4, fill: INK, font: 'display', minPx: 4 }, o || {})); }
  function tube(g, x, y, d, col, o) { o = o || {}; g.circle(x, y, d / 2 + (o.th || 0.25), { cut: o.cut || 'bkIron' }); g.circle(x, y, d / 2, col || C.tile); if (o.plat != null) g.path(function (c) { var py = y + o.plat, r = d / 2, hw = Math.sqrt(Math.max(0, r * r - o.plat * o.plat)); c.moveTo(x - hw, py); c.lineTo(x + hw, py); c.arc(x, y, r, Math.asin(o.plat / r), Math.PI - Math.asin(o.plat / r), true); c.closePath(); }, o.pit || C.pit); }
  function sc(g, px, py, k) { g.push().translate(px, py).scale(k, k).translate(-px, -py); }
  function man(g, x, y) { K.person(g, x, y, { costume: Cs.commuter(9), pose: 'stand', facing: 1 }); }
  function trainEnd(g, x, y, w, h, col) { g.rrect(x - w / 2, y, w, h, Math.min(0.5, h * 0.2), { fill: C.train, stroke: INK, lw: 'fine' }); g.rect(x - w / 2 + 0.2, y + h * 0.45, w - 0.4, h * 0.3, '#f3e6b8'); g.rect(x - 0.4, y + 0.3, 0.8, h * 0.6, col); }

  // plan key x -60..60
  S.back({ z: -28, name: 'tb:plan key', bbox: [-62, TY0, 62, TY1] }, function (g) {
    g.rect(-60, TY0 + 2, 120, 23, { fill: '#efe6cf', stroke: INK, lw: 'fine' });
    caption(g, 0, TY1 - 1.6, 'PLAN KEY · north up · not to scale', { size: 1.2 });
    var y1 = -57.5, y3 = -70, xF1 = -6, xF2 = 8;
    // streets as pale bands
    g.line(-56, y1, xF1, y1, { stroke: '#d8ccb0', lw: 9 }); g.line(xF1, y1, xF2, y3, { stroke: '#d8ccb0', lw: 9 }); g.line(xF2, y3, 56, y3, { stroke: '#d8ccb0', lw: 9 });
    // the cut strip (red dashed) and the fold points
    g.polyline([[-56, y1], [xF1, y1], [xF2, y3], [56, y3]], { stroke: '#b23a2a', lw: 1.4, dash: [6, 3] });
    // line traces
    g.spline([[-54, y1 + 1.6], [-30, y1 + 1.4], [-14, y1 + 2.6], [-4, y1 + 0.4], [12, y1 - 0.2], [30, y1 + 0.6]], { stroke: C.central, lw: 2.4 });
    g.polyline([[-52, y3 + 4], [-30, y1 - 1.4], [-24, y1 - 1.4]], { stroke: C.wc, lw: 2.4 });
    g.polyline([[xF1 - 1.6, y1 + 5], [xF1 - 0.6, y1], [xF2 - 0.6, y3], [xF2 + 0.4, y3 - 4.5]], { stroke: C.northern, lw: 2.4 });
    g.spline([[xF1 + 1.2, y1 + 4], [xF1 + 1.8, y1 - 2], [xF2 + 1.6, y3 + 3], [xF2 + 10, y3 + 1.4], [24, y3 + 3]], { stroke: C.dlrL, lw: 2.4 });
    g.polyline([[xF2 - 8, y3 - 1.0], [56, y3 - 1.0]], { stroke: C.district, lw: 2.4 }); g.polyline([[xF2 - 8, y3 - 1.9], [56, y3 - 1.9]], { stroke: C.circle, lw: 2.4 });
    // labels
    caption(g, -32, y1 + 3.6, 'LEG 1  (W → E, looking north)', { size: 1.15 }); caption(g, xF2 + 8, (y1 + y3) / 2 + 1, 'LEG 2  (N → S, looking east)', { size: 0.9, align: 'left' }); caption(g, 34, y3 - 4, 'LEG 3  (W → E, looking north)', { size: 1.15 });
    caption(g, xF1 - 2.5, y1 + 4.2, 'F1 Bank junction', { size: 1.0, align: 'right', fill: '#8f2a20' }); caption(g, xF2 - 2, y3 + 1.6, 'F2 Monument', { size: 1.0, align: 'right', fill: '#8f2a20' });
    [[-36, y1 + 0.2, 'Central — curved'], [-44, y1 - 4.0, 'W&C'], [xF1 - 5, (y1 + y3) / 2 - 1, 'Northern'], [24, y3 + 4.6, 'DLR → Tower Hill'], [44, y3 + 1.4, 'District & Circle']].forEach(function (l) { caption(g, l[0], l[1], l[2], { size: 0.95, font: 'text' }); });
    // slides: small arrows
    [[xF2 - 1, (y1 + y3) / 2 + 3], [0, y1 - 3], [36, y3 + 0.2]].forEach(function (p) { g.line(p[0] - 1.2, p[1], p[0] + 1.2, p[1], { stroke: '#5a6480', lw: 1 }); g.poly([p[0] + 1.6, p[1], p[0] + 1.0, p[1] + 0.4, p[0] + 1.0, p[1] - 0.4], '#5a6480'); });
    caption(g, -40, TY0 + 3.4, '→ slides: three things moved along the strip so they do not hide each other', { size: 0.85, font: 'text', align: 'left' });
    // north arrow
    g.poly([52, -54.5, 51, -57.5, 52, -56.8, 53, -57.5], { fill: INK }); caption(g, 52, -53.3, 'N', { size: 1.4 });
  });

  // C–C: W&C platform tunnels
  S.back({ z: -28, name: 'tb:C-C', bbox: [-262, TY0, -188, TY1] }, function (g) {
    caption(g, -225, TY1 - 1.9, 'C–C  Waterloo & City platforms, end-on  ·  ×1.6', { size: 1.8 });
    var y = -62; sc(g, -225, -62, 1.6); [-229.5, -220.5].forEach(function (x) { tube(g, x, y, 6.46, C.tile, { plat: -1.9 }); g.rect(x - 2.9, y - 1.9, 5.8, 0.12, C.terrazzo); trainEnd(g, x + (x < -225 ? 1.2 : -1.2), y - 2.5, 2.6, 2.87, C.wc); });
    g.rect(-226.6, y - 1.9, 3.2, 2.4, { fill: C.tile, stroke: INK, lw: 'fine' }); man(g, -225, y - 1.9); g.pop();
    caption(g, -225, TY0 + 3.5, '6.46 m bores, centres about 9 m apart, cross-passage between', { size: 0.85, font: 'text' });
  });
  // B–B: Central platforms with the 2022 chamber
  S.back({ z: -28, name: 'tb:B-B', bbox: [-142, TY0, -60.5, TY1] }, function (g) {
    caption(g, -95, TY1 - 1.9, 'B–B  Central line platforms and the 2022 chamber  ·  ×1.6', { size: 1.8 });
    var y = -63; sc(g, -95, -62.5, 1.6);
    g.rect(-101, y - 3.2, 12, 9.5, { cut: 'bkSCL' }); g.rect(-100.6, y - 2.8, 11.2, 8.7, C.panel); g.rect(-100.6, y - 2.8, 11.2, 0.12, C.floorNew);
    [-107.5, -82.5].forEach(function (x) { tube(g, x, y, 6.46, C.tile, { plat: -2.2 }); trainEnd(g, x + (x < -95 ? -1.1 : 1.1), y - 2.8, 2.6, 2.87, C.central); });
    man(g, -96, y - 2.8); man(g, -94, y - 2.8);
    g.line(-104.6, y - 4.6, -101, y - 4.6, { stroke: '#b23a2a', lw: 'fine' }); caption(g, -103, y - 5.0, '600 mm', { size: 0.85, font: 'text', fill: '#8f2a20' });
    g.pop(); caption(g, -95, TY0 + 3.5, 'passengers stood 600 mm from the new lining while the 9.5 m chamber was mined', { size: 0.85, font: 'text' });
    // plan sliver showing the curve
    g.push().translate(-63, 0); g.spline([[-77, -56], [-69, -58.5], [-64, -63], [-62.5, -69]], { stroke: C.central, lw: 3 }); g.spline([[-79, -57.2], [-71, -59.8], [-66, -64], [-64.6, -69.6]], { stroke: '#b9b1a0', lw: 6, alpha: 0.6 }); g.pop();
    caption(g, -134, -71.5, 'in plan: the curve', { size: 0.85, font: 'text' });
  });
  // E–E: bare running tunnels compared
  S.back({ z: -28, name: 'tb:E-E', bbox: [205, TY0, 309, TY1] }, function (g) {
    caption(g, 257, TY1 - 1.9, 'E–E  running tunnels at one scale  ·  ×1.6', { size: 1.8 });
    var y = -64.5; sc(g, 257, -64.5, 1.6); [[233, 3.10, 'C&SLR 1890 · 3.10 m', '#3d4654'], [249, 3.56, 'standard tube · 3.56 m', C.northern], [265, 3.70, 'W&C · 3.70 m', C.wc], [282, 5.0, 'DLR · about 5.0 m', C.dlrL]].forEach(function (q) {
      var x = q[0], d = q[1]; tube(g, x, y, d, '#565c68', { th: 0.2 }); var by = y - d / 2 + 0.35, h = d > 4 ? 3.47 : (d < 3.3 ? 2.2 : 2.87), w = d > 4 ? 2.65 : (d < 3.3 ? 2.1 : 2.6); trainEnd(g, x, by, w, Math.min(h, d - 0.7), q[3]);
      man(g, x + d / 2 + 1.4, y - d / 2 - 0.25); caption(g, x, y - d / 2 - 2.0, q[2], { size: 0.95, font: 'text' });
    }); g.pop();
  });
  // A–A: the Northern and DLR tunnels side by side
  S.back({ z: -28, name: 'tb:A-A', bbox: [78, TY0, 192, TY1] }, function (g) {
    caption(g, 135, TY1 - 1.9, 'A–A  Northern line and DLR, end-on (west on the left)  ·  true scale', { size: 1.8 });
    var yt = -58.5, yd = -69.5;
    // new SB tunnel 10.5 x 9.6
    g.path(function (c) { c.moveTo(118 - 5.25, yt - 4.8); c.lineTo(118 + 5.25, yt - 4.8); c.lineTo(118 + 5.25, yt + 0.6); c.quadraticCurveTo(118 + 5.25, yt + 4.8, 118, yt + 4.8); c.quadraticCurveTo(118 - 5.25, yt + 4.8, 118 - 5.25, yt + 0.6); c.closePath(); }, { cut: 'bkSCL' });
    g.path(function (c) { c.moveTo(118 - 4.8, yt - 4.4); c.lineTo(118 + 4.8, yt - 4.4); c.lineTo(118 + 4.8, yt + 0.5); c.quadraticCurveTo(118 + 4.8, yt + 4.4, 118, yt + 4.4); c.quadraticCurveTo(118 - 4.8, yt + 4.4, 118 - 4.8, yt + 0.5); c.closePath(); }, C.panel);
    g.rect(113.2, yt - 4.4, 9.6, 1.0, C.pit); g.rect(116.2, yt - 3.4, 6.6, 0.12, C.floorNew); trainEnd(g, 114.8, yt - 4.0, 2.6, 2.87, C.northern); man(g, 119.5, yt - 3.4); man(g, 121.2, yt - 3.4);
    caption(g, 112.2, yt - 4.0, 'new SB 2022 · 10.5 × 9.6 m', { size: 0.85, font: 'text', align: 'right' });
    tube(g, 129, yt - 1.3, 6.46, C.tile); g.rect(126, yt - 3.8, 6, 0.12, C.terrazzo); man(g, 128, yt - 3.8); man(g, 130.3, yt - 3.8); caption(g, 129, yt + 3.0, 'concourse (old SB)', { size: 0.85, font: 'text' });
    tube(g, 136.7, yt - 1.3, 6.46, C.tile, { plat: -2.0 }); trainEnd(g, 137.6, yt - 4.2, 2.6, 2.87, C.northern); caption(g, 138.5, yt + 3.0, 'NB', { size: 0.85, font: 'text' });
    g.line(132.3, yt - 6.0, 133.4, yt - 6.0, { stroke: '#b23a2a', lw: 'fine' }); caption(g, 133, yt - 6.9, '0.9 m', { size: 0.75, font: 'text', fill: '#8f2a20' });
    [124, 142].forEach(function (x) { tube(g, x, yd, 7.0, C.dlr, { plat: -2.0, th: 0.3, cut: 'concrete' }); trainEnd(g, x + (x < 133 ? -1.4 : 1.4), yd - 3.1, 2.65, 3.47, C.dlrL); });
    g.rect(130.2, yd - 2.0, 5.6, 4.0, { cut: 'concrete' }); g.rect(130.5, yd - 2.0, 5.0, 3.7, C.dlr); man(g, 133, yd - 2.0);
    caption(g, 152, yd + 1.0, 'DLR 7.0 m bores, about 18 m apart, 12 m lower', { size: 0.85, font: 'text', align: 'left' });
  });
  // D–D: Monument box
  S.back({ z: -28, name: 'tb:D-D', bbox: [378, TY0, 452, TY1] }, function (g) {
    caption(g, 415, TY1 - 1.9, 'D–D  Monument: a cut-and-cover box  ·  ×1.6', { size: 1.8 });
    sc(g, 415, -71.6, 1.6); var y0 = -70, x0 = 407.5, w = 15, h = 6.2;
    g.rect(x0 - 0.8, y0 - 0.6, w + 1.6, h + 1.6, { cut: 'brick' }); g.rect(x0, y0, w, h, C.brick); g.rect(x0, y0, w, 1.0, C.pit);
    g.rect(x0, y0 + 1.0, 2.6, 0.1, C.terrazzo); g.rect(x0 + w - 2.6, y0 + 1.0, 2.6, 0.1, C.terrazzo); g.rect(x0, y0, 2.6, 1.0, '#8a7f6c'); g.rect(x0 + w - 2.6, y0, 2.6, 1.0, '#8a7f6c');
    trainEnd(g, x0 + 5.2, y0 + 0.2, 2.9, 3.68, C.district); trainEnd(g, x0 + 9.8, y0 + 0.2, 2.9, 3.68, C.circle); man(g, x0 + 1.3, y0 + 1.1); man(g, x0 + w - 1.3, y0 + 1.1);
    for (var x = x0; x <= x0 + w; x += 2.5) g.rect(x - 0.15, y0 + h - 0.6, 0.3, 0.6, '#3d4654'); g.rect(x0 - 0.8, y0 + h + 1.0, w + 1.6, 0.3, '#3b3e48');
    caption(g, x0 + w / 2, y0 + h + 2.2, 'street', { size: 0.85, font: 'text' }); g.pop(); caption(g, 415, TY0 + 3.5, '15 m wide, two tracks, side platforms, girder roof', { size: 0.85, font: 'text' });
  });
  // scale bar and title
  S.back({ z: -28, name: 'tb:scale', bbox: [300, TY0, 376, TY1] }, function (g) {
    var x0 = 310, y = -72; for (var i = 0; i < 5; i++) g.rect(x0 + i * 10, y, 10, 0.8, { fill: i % 2 ? '#f3ecd9' : INK, stroke: INK, lw: 'fine' });
    [0, 10, 20, 30, 40, 50].forEach(function (m) { caption(g, x0 + m, y + 1.8, m + (m === 50 ? ' m' : ''), { size: 1.0, font: 'mono' }); });
    caption(g, 335, -57, 'BANK–MONUMENT', { size: 2.6 }); caption(g, 335, -60.4, 'an unfolded section, true depth, true lengths along each leg', { size: 1.0, font: 'text' }); caption(g, 335, -62.4, 'sideways offsets closed up · trains about three times as frequent as in life', { size: 1.0, font: 'text' });
    caption(g, 335, -65.8, 'Signs and trains drawn plain: line colours are a code only.', { size: 0.95, font: 'text', fill: '#5a6480' });
  });
});
