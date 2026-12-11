/* LHC part — the seven framed plates set into the molasse (dossier 2.11, P1–P7). Each has its own scale; nothing in a plate
   is at world scale. Static art in BACK (z -30), animated overlays in MID (z 2..3, behind people: nobody walks here anyway). */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, P = L.PL, TAU = XS.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos, cap = L.cap;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  function bb(p) { return [p[0] - 1, p[1] - 1, p[2] + 1, p[3] + 1]; }
  function arrow(g, x0, y0, x1, y1, col, lw) { var a = Math.atan2(y1 - y0, x1 - x0), h = 0.7; g.line(x0, y0, x1, y1, { stroke: col, lw: lw || 'obj' }); g.poly([x1, y1, x1 - h * cos(a - 0.4), y1 - h * sin(a - 0.4), x1 - h * cos(a + 0.4), y1 - h * sin(a + 0.4)], { fill: col }); }
  function box(g, x, y, w, h, t1, t2, fill) { g.rrect(x, y, w, h, 0.3, st(fill || '#e9dfc6')); cap(g, t1, x + w / 2, y + h / 2 + (t2 ? 0.45 : 0), 0.75, { fit: w - 0.4, weight: 700 }); if (t2) cap(g, t2, x + w / 2, y + h / 2 - 0.55, 0.6, { fit: w - 0.4 }); }

  /* leader lines from plates to the real objects (drawn under everything else) */
  S.back({ z: -50, name: 'plate leaders', minPx: 1.5 }, function (g) {
    var s = { stroke: INK, lw: 'fine' }, ring = function (x, y) { g.circle(x, y, 0.45, { stroke: INK, lw: 'obj' }); };
    g.polyline([[-282, -62], [-203, -62], [-203, -75.6]], s); ring(-203, -76);
    g.polyline([[-244, -68], [-244, -72.3], [-115.6, -72.3], [-115.6, -75.6]], s); ring(-115.6, -76);
    g.polyline([[-164, -68], [-153.4, -75.6]], s); ring(-153.4, -76);
    g.polyline([[-70, -62], [-30.5, -74.5]], s); ring(-30.1, -74.6); if (g.px > 4) cap(g, 'to the collision point', -50, -67.4, 0.6, { rot: -0.3 });
    g.polyline([[56, -68], [55.7, -75.6]], s); ring(55.7, -76);
    g.polyline([[152, -66], [152, -67.6], [98, -67.6], [50, -74], [50, -75.6]], s); ring(50, -76); if (g.px > 4) cap(g, 'the same kind of cable', 76, -70, 0.6, { rot: 0.13 });
  });

  /* =========================== P1  PL-DIP: dipole cross-section x50 (1 world m = 20 mm) =========================== */
  var DX = -164, DY = -43;
  S.back({ z: -30, name: 'PL-DIP', bbox: bb(P.DIP) }, function (g) {
    L.plateFrame(g, P.DIP); var c = g.ctx, i, sg;
    g.circle(DX, DY, 22.85, st(C.dip, 'cut')); g.circle(DX, DY, 22.25, st('#f7f2e4'));                          // vacuum vessel + insulation vacuum
    g.circle(DX, DY, 18.0, { stroke: '#9BA3AB', lw: 'obj' }); if (g.px > 6) { c.beginPath(); for (i = 0; i < 180; i++) { var a = i * TAU / 180, r = 18.4 + (i % 2) * 0.35; c[i ? 'lineTo' : 'moveTo'](DX + r * cos(a), DY + r * sin(a)); } c.closePath(); g.paint({ stroke: '#b9bec4', lw: 'hair' }); g.circle(DX + 17.2, DY + 4, 0.5, st(C.ss, 'hair')); }
    g.rect(DX - 2, DY - 22.3, 4, 8.2, st(C.poly)); g.rect(DX - 3, DY - 22.3, 6, 0.6, st('#b9bec4'));          // support post
    g.circle(DX, DY, 14.25, st('#3b4250', 'cut')); g.circle(DX, DY, 13.75, st('#a8a59c'));                       // shrinking cylinder + iron yoke
    if (g.px > 7) { g.push(); g.clip(function (cc) { cc.arc(DX, DY, 13.7, 0, TAU); }); c.beginPath(); for (var y = -13.6; y < 13.7; y += g.px > 20 ? 0.25 : 0.7) { c.moveTo(DX - 14, DY + y); c.lineTo(DX + 14, DY + y); } g.paint({ stroke: '#8f8c84', lw: 'hair' }); g.pop(); }
    g.line(DX, DY - 13.75, DX, DY + 13.75, { stroke: INK, lw: 'fine' });
    [[-8, 9.5], [8, 9.5], [-8, -9.5], [8, -9.5], [-11.5, 0], [11.5, 0]].forEach(function (h) { g.circle(DX + h[0], DY + h[1], 0.7, st('#d5f0f3', 'hair')); });
    g.circle(DX, DY + 9, 1.5, st(C.cu)); g.circle(DX, DY + 9, 1.35, { fill: '#eaf7f8' }); g.sector(DX, DY + 9, 1.35, PI + 0.5, TAU - 0.5, { fill: C.he });   // heat exchanger tube with He II puddle
    g.rect(DX - 1.25, DY - 11.4, 2.5, 1.5, st('#d5f0f3', 'hair')); g.rect(DX - 1.0, DY - 11.2, 2.0, 1.1, st(C.cu, 'hair'));                                  // bus-bar slot
    g.rrect(DX - 10, DY - 5, 20, 10, 4.2, st('#7890a8', 'obj'));                                                // twin collars
    if (g.px > 10) [[-8.3, 3.2], [8.3, 3.2], [-8.3, -3.2], [8.3, -3.2], [0, 4], [0, -4]].forEach(function (h) { g.circle(DX + h[0], DY + h[1], 0.3, st('#3b4250', 'hair')); });
    [-4.85, 4.85].forEach(function (ax) {
      var cx = DX + ax; g.circle(cx, DY, 3.12, st('#d5f0f3', 'hair'));
      // coils: per quadrant inner layer 4 blocks, outer layer 2 blocks, copper wedges between
      [[1.4, 2.17, [[0, 21], [24, 43], [47, 59], [63, 71]]], [2.2, 2.97, [[0, 29], [33, 62]]]].forEach(function (ly) {
        ly[2].forEach(function (b) { for (var qd = 0; qd < 4; qd++) { var a0 = b[0] * PI / 180, a1 = b[1] * PI / 180, s0, s1; if (qd === 0) { s0 = a0; s1 = a1; } else if (qd === 1) { s0 = PI - a1; s1 = PI - a0; } else if (qd === 2) { s0 = PI + a0; s1 = PI + a1; } else { s0 = TAU - a1; s1 = TAU - a0; }
          g.path(function (cc) { cc.arc(cx, DY, ly[1], s0, s1); cc.arc(cx, DY, ly[0], s1, s0, true); cc.closePath(); }, st('#b5482f', 'hair')); } });
      });
      if (g.px > 25) { for (i = 0; i < 4; i++) g.circle(cx, DY, 1.4 + 0.19 * i + 0.1, { stroke: '#7c2d1b', lw: 'hair' }); }
      g.circle(cx, DY, 1.325, st('#8f97a0', 'hair')); g.circle(cx, DY, 1.25, { fill: '#fbfaf5' });
      g.path(function (cc) { cc.moveTo(cx - 0.72, DY + 0.9); cc.lineTo(cx + 0.72, DY + 0.9); cc.arc(cx, DY, 1.15, 0.9, -0.9, true); cc.lineTo(cx - 0.72, DY - 0.9); cc.arc(cx, DY, 1.15, PI + 0.9, PI - 0.9, true); cc.closePath(); }, { stroke: C.cu, lw: 'obj' });
      if (g.px > 20) { g.circle(cx, DY + 1.0, 0.1, st(C.ss, 'hair')); g.circle(cx, DY - 1.0, 0.1, st(C.ss, 'hair')); }
    });
    g.circle(DX + 9.2, DY - 2.4, 0.575, { stroke: INK, lw: 'fine', dash: [2, 2] }); if (g.px > 12) cap(g, 'coin, 23 mm', DX + 9.2, DY - 3.4, 0.4, { minPx: 6 });
    L.scaleBar(g, -193, -65.5, 5, '100 mm');
    if (g.px > 3.2) {
      var T = function (s, x, y, tx, ty) { g.line(DX + x, DY + y, DX + tx, DY + ty, { stroke: INK, lw: 'hair' }); cap(g, s, DX + tx + (tx > x ? 0.4 : -0.4), DY + ty, 0.8, { align: tx > x ? 'left' : 'right', minPx: 4 }); };
      T('vacuum vessel, 914 mm', -16.5, 15.8, -22, 22.5); T('insulation vacuum 10⁻⁶ mbar', 14.5, 14.5, 12, 23.5); T('thermal shield 55–75 K', 16, -8.3, 19, -18); T('iron yoke (cold)', -10, -8, -22, -20.5);
      T('heat exchanger 1.8 K, 16 mbar', 1.2, 9.6, 12.5, 20.2); T('collars', -8.5, 4.4, -24, 8); T('coil: NbTi cable', -6.4, 1.9, -22, 2.5); T('beam screen 5–20 K', 5.6, 0.5, 23.6, 4.5); T('He II 1.9 K, 1.3 bar', 11.5, 0, 23.6, -2); T('support post (glass fibre)', 2, -18, 4, -22.9);
      cap(g, '8.33 T at 11,850 A (7 TeV design) · 0.54 T at injection', DX, -18.6, 0.9, { fit: 60 });
    }
  });
  S.mid({ z: 2, name: 'PL-DIP field', bbox: [DX - 14, DY - 14, DX + 14, DY + 14], minPx: 3 }, function (g) {
    var I = L.cur(S), n = Math.round(1 + 14 * I), i, s0 = S.state, on = s0.E > 300;
    if (on) for (i = 0; i < n; i++) { var d = (n === 1 ? 0 : (i / (n - 1) - 0.5)) * 2.2, w = 9.7 - 2 * d, h = 8 + (1.1 - Math.abs(d)) * 9; g.rrect(DX - w / 2, DY - h / 2, w, h, Math.min(w, h) * 0.45, { stroke: '#2c6bd4', lw: 'fine', alpha: 0.35 + 0.4 * I });
      if (i % 3 === 0 || n < 4) { var ph = XS.loop(g.t, 2, i * 0.13) * 2 - 1; g.poly([DX - w / 2 - 0.25, DY + ph, DX - w / 2 + 0.25, DY + ph, DX - w / 2, DY + ph + 0.6], { fill: '#2c6bd4' }); g.poly([DX + w / 2 - 0.25, DY - ph, DX + w / 2 + 0.25, DY - ph, DX + w / 2, DY - ph - 0.6], { fill: '#2c6bd4' }); } }
    if (s0.nb1 || s0.probe) { var pu = 0.6 + 0.4 * sin(g.t * 5); g.circle(DX - 4.85, DY, 0.32 * pu + 0.1, { fill: C.b1 }); g.circle(DX + 4.85, DY, 0.32 * pu + 0.1, { fill: C.b2 }); if (g.px > 14) { cap(g, '⊙', DX - 4.85, DY + 0.02, 0.5, { fill: '#fff' }); cap(g, '⊗', DX + 4.85, DY + 0.02, 0.5, { fill: '#fff' }); } }
    if (g.px > 5) cap(g, 'B = ' + (I * 8.33).toFixed(2) + ' T  ↑ in one aperture, ↓ in the other', DX, DY - 24.3, 0.85, { fill: '#2c6bd4' });
  });

  /* =========================== P3  PL-MAP: the ring and its injectors (1 world m = 200 m) =========================== */
  var MX = -327, MY = -38, MR = 21.2;
  function brg(b, r) { var a = b * PI / 180; return [MX + (r || MR) * sin(a), MY + (r || MR) * cos(a)]; }
  var PT = [162, 207, 252, 297, 342, 27, 72, 117], PN = ['ATLAS', 'ALICE', 'momentum collimation', 'RF', 'CMS', 'beam dump', 'betatron collimation', 'LHCb'];
  var SPS = [-324.25, -55.25, 5.5], HAL = 'rgba(230,236,210,0.92)';   // r4: paper halo behind labels the ring crosses
  S.back({ z: -30, name: 'PL-MAP', bbox: bb(P.MAP) }, function (g) {
    L.plateFrame(g, P.MAP); var i, c = g.ctx;
    g.push(); g.clipRect(-391.6, -67.6, 94.6, 52.2);
    g.rect(-391.6, -67.6, 95, 52.2, { fill: '#e6ecd2' });
    g.poly([-391.6, -15.4, -352, -15.4, -391.6, -52], { fill: '#cfd8b8' }); if (g.px > 3) for (i = 0; i < 16; i++) { var hx = -389 + i * 2.3, hy = -50 + i * 2.2; g.line(hx, hy, hx + 1.6, hy - 1.2, { stroke: '#8a9a78', lw: 'hair' }); g.line(hx - 3, hy + 3.6, hx - 1.4, hy + 2.4, { stroke: '#8a9a78', lw: 'hair' }); }
    g.poly([-297, -67.6, -297, -49, -300.5, -55, -304, -67.6], { fill: '#a9d3ea', stroke: '#6fa6c4', lw: 'fine' });
    g.push().translate(-309, -59.8).rotate(PI / 4); g.rect(-9.75, -0.35, 19.5, 0.7, st('#9aa3ab', 'hair')); g.pop();
    g.polyline([[-391, -60], [-356, -52], [-340, -55], [-330, -50], [-318, -53], [-309, -46], [-297, -40]], { stroke: C.red, lw: 'fine', dash: [5, 3] });
    [[-333, -24], [-347, -40], [-312, -30], [-336, -62], [-360, -30], [-316, -64]].forEach(function (v) { g.circle(v[0], v[1], 0.28, { fill: '#7a6a55' }); });
    g.pop();
    g.circle(MX, MY, MR, { stroke: '#fff', lw: 4 }); g.circle(MX, MY, MR, { stroke: INK, lw: 'obj' });
    g.circle(SPS[0], SPS[1], SPS[2], { stroke: INK, lw: 'obj' }); g.circle(-321.5, -61, 0.5, st('#e9dfc6')); g.circle(-320.6, -61.3, 0.22, { fill: INK }); g.line(-320.4, -61.4, -319.9, -61.8, { stroke: INK, lw: 'obj' });
    g.polyline([[-321.6, -60.5], [-322.4, -59.9]], { stroke: INK, lw: 'fine' }); g.polyline([[-329.5, -56.6], brg(203)], { stroke: INK, lw: 'fine' }); g.polyline([[-319.5, -52.4], brg(121)], { stroke: INK, lw: 'fine' });
    PT.forEach(function (b, k) { var p = brg(b), q = brg(b, MR + 2.6), exp = k === 0 || k === 1 || k === 4 || k === 7; g.circle(p[0], p[1], exp ? 0.8 : 0.5, st(exp ? C.hvO : '#e9dfc6', 'fine')); cap(g, 'P' + (k + 1), q[0], q[1], 1.0, { weight: 700, minPx: 4, halo: HAL }); if (g.px > 5) cap(g, PN[k], q[0], q[1] - 1.1, 0.62, { minPx: 5, halo: HAL }); });
    var d6 = brg(27); g.line(d6[0], d6[1], d6[0] + 4, d6[1] + 2.4, { stroke: INK, lw: 'fine' }); g.line(d6[0], d6[1], d6[0] - 4.4, d6[1] + 1.6, { stroke: INK, lw: 'fine' }); g.circle(d6[0] + 4, d6[1] + 2.4, 0.3, { fill: INK }); g.circle(d6[0] - 4.4, d6[1] + 1.6, 0.3, { fill: INK });
    if (g.px > 4) { cap(g, 'SPS', SPS[0], SPS[1], 0.9, { weight: 700 }); cap(g, 'PS', -322.9, -62.3, 0.6); cap(g, 'TI 2', -334.2, -55.6, 0.55); cap(g, 'TI 8', -313.5, -51.6, 0.55); cap(g, 'Jura', -384, -22, 1.0, { fill: '#5d6b4c' }); cap(g, 'Lake Geneva', -300.4, -62, 0.6, { rot: PI / 2, fill: '#2f6a99' }); cap(g, 'airport', -305.5, -58.5, 0.55, { rot: PI / 4 }); cap(g, 'Meyrin', -313.4, -63.2, 0.55); cap(g, 'Cessy', -334.2, -22.9, 0.55); cap(g, 'FRANCE', -372, -44, 0.9, { fill: C.red, alpha: 0.7 }); cap(g, 'SWITZERLAND', -304.5, -44.5, 0.6, { fill: C.red, alpha: 0.8, rot: 0.5, halo: HAL }); cap(g, 'Geneva →', -301, -66.5, 0.55);
      cap(g, 'beam 1 clockwise ↻ · beam 2 anticlockwise ↺ · one lap drawn in 8 s (really 1/11,245 s)', -344, -66.4, 0.62, { fit: 78 }); }
    g.poly([-389, -19, -388.3, -17.2, -387.6, -19], { fill: INK }); cap(g, 'N', -388.3, -20, 0.8, { minPx: 4 }); L.scaleBar(g, -389, -64.5, 10, '2 km');
    // side strip: the injector ladder and the bar chart of circumferences
    g.line(-296.6, -67.6, -296.6, -15.4, { stroke: INK, lw: 'fine' });
    var lad = [['Linac 4', '160 MeV (H⁻)'], ['Booster', '2 GeV'], ['PS', '26 GeV'], ['SPS', '450 GeV'], ['LHC', '6.8 TeV']];
    lad.forEach(function (l, k) { var y = -62 + k * 5.2; box(g, -295.6, y, 12, 3.6, l[0], l[1], k === 4 ? '#f6d9a8' : null); if (k < 4) arrow(g, -289.6, y + 3.7, -289.6, y + 5.1, INK, 'fine'); });
    cap(g, 'circumference', -289.6, -25.2, 0.7, { weight: 700 }); [[157, 'Booster 157 m'], [628, 'PS 628 m'], [6911, 'SPS 6,911 m'], [26659, 'LHC 26,659 m']].forEach(function (b, k) { var y = -35.6 + k * 2.4; g.rect(-295.4, y, Math.max(0.12, 11.6 * b[0] / 26659), 0.9, st(C.dip, 'hair')); cap(g, b[1], -295.4, y + 1.45, 0.6, { align: 'left', minPx: 5 }); });
  });
  S.mid({ z: 2, name: 'PL-MAP beams', bbox: [MX - 24, MY - 30, MX + 24, MY + 24], minPx: 1.5 }, function (g) {
    var s0 = S.state, t = g.t, b, k, lap = (t / 8) % 1, td = t - s0.dumpT;
    for (b = 0; b < 2; b++) {
      var nb = b ? s0.nb2 : s0.nb1, dir = b ? -1 : 1, r = MR + (b ? -0.45 : 0.45), col = b ? C.b2 : C.b1;
      if (s0.probe) { var pa = PI / 2 - dir * lap * TAU; g.circle(MX + r * cos(pa), MY + r * sin(pa), 0.4, { fill: col }); }
      for (k = 0; k < nb; k++) { var b0 = dir * (lap * 360) + k * 58 * dir, a0 = PI / 2 - (b0) * PI / 180, a1 = PI / 2 - (b0 + dir * 50) * PI / 180; g.arc(MX, MY, r, Math.min(a0, a1), Math.max(a0, a1), { stroke: col, lw: 2.2, dash: [2.5, 1.5] }); }
    }
    // injection packet: PS -> one SPS lap -> transfer line -> ring
    var ts = t - s0.shotT; if (ts >= 0 && ts < 1.2 && s0.shotN >= 0) { var b2 = s0.shotN % 2, px, py; if (ts < 0.2) { px = lerp(-321.5, -322.4, ts / 0.2); py = lerp(-61, -59.9, ts / 0.2); } else if (ts < 0.8) { var aa = -1.0 + (ts - 0.2) / 0.6 * TAU * (b2 ? 1 : -1); px = SPS[0] + SPS[2] * cos(aa); py = SPS[1] + SPS[2] * sin(aa); } else { var e = brg(b2 ? 121 : 203), f = (ts - 0.8) / 0.4, sx = b2 ? -319.5 : -329.5, sy = b2 ? -52.4 : -56.6; px = lerp(sx, e[0], f); py = lerp(sy, e[1], f); } g.circle(px, py, 0.55, { fill: '#fff', stroke: b2 ? C.b2 : C.b1, lw: 2 }); }
    if (td >= 0 && td < 1.2) { var d6 = brg(27); g.circle(d6[0], d6[1], 1 + td * 4, { fill: '#fff8c8', alpha: 1 - td / 1.2 }); g.line(d6[0], d6[1], d6[0] + 4, d6[1] + 2.4, { stroke: C.hvO, lw: 3, alpha: 1 - td / 1.2 }); g.line(d6[0], d6[1], d6[0] - 4.4, d6[1] + 1.6, { stroke: C.hvO, lw: 3, alpha: 1 - td / 1.2 }); }
  });
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* =========================== P4  PL-EVT: event display (fisheye radial scale) =========================== */
  var EX = -97, EY = -42.2; function fe(r) { return 24 * Math.pow(Math.max(r, 0) / 11, 0.45); }
  S.back({ z: -30, name: 'PL-EVT', bbox: bb(P.EVT) }, function (g) {
    L.plateFrame(g, P.EVT, true); var k, s = { stroke: '#55667d', lw: 'fine' };
    [[0.12, C.pix], [0.51, C.sct], [1.07, C.trt]].forEach(function (r) { g.circle(EX, EY, fe(r[0]), { stroke: r[1], lw: 'fine', alpha: 0.7 }); });
    g.circle(EX, EY, fe(1.25), { stroke: C.cu, lw: 'fine' }); g.circle(EX, EY, (fe(1.4) + fe(2.0)) / 2, { stroke: '#1d5850', lw: (fe(2.0) - fe(1.4)) * g.px * 0.9, alpha: 0.55 }); g.circle(EX, EY, (fe(2.28) + fe(4.25)) / 2, { stroke: '#32425a', lw: (fe(4.25) - fe(2.28)) * g.px * 0.92, alpha: 0.6 });
    [fe(1.4), fe(2.0), fe(2.28), fe(4.25)].forEach(function (r) { g.circle(EX, EY, r, s); });
    for (k = 0; k < 16; k++) { g.push().translate(EX, EY).rotate(k * PI / 8 - PI / 2); [[5, 2.4], [7.5, 3.4], [10, 4.3]].forEach(function (m) { var w = (k % 2 ? 0.62 : 0.86) * m[1] * 2.2, r = fe(m[0]) - (k % 2 ? 0.35 : 0); g.rect(-w / 2, r, w, 0.55, { fill: '#27364d', stroke: '#6c7f99', lw: 'hair' }); }); g.pop(); }
    for (k = 0; k < 8; k++) { g.push().translate(EX, EY).rotate(PI / 8 + k * PI / 4 - PI / 2); g.rect(-0.3, fe(5.3) - 0.6, 0.6, fe(9.4) - fe(5.3) + 1.2, { stroke: '#8a6a3f', lw: 'hair', dash: [3, 3] }); g.pop(); }
    // curved radial scale bar
    g.line(EX, EY, EX + 25 * cos(-0.9), EY + 25 * sin(-0.9), { stroke: '#8fa3bd', lw: 'hair' }); [0.5, 1, 2, 4, 8].forEach(function (r) { var R = fe(r), x = EX + R * cos(-0.9), y = EY + R * sin(-0.9); g.circle(x, y, 0.18, { fill: '#dfe7f2' }); cap(g, r + ' m', x + 1.3, y - 0.2, 0.6, { fill: '#dfe7f2', minPx: 5 }); });
    if (g.px > 4) { cap(g, 'radial scale compressed outward: R = 24 (r / 11 m)^0.45', EX, -66.4, 0.62, { fill: '#8fa3bd', fit: 50 }); cap(g, 'view along the beam', -116, -19.4, 0.6, { fill: '#8fa3bd' }); }
  });
  S.mid({ z: 2, name: 'PL-EVT event', bbox: [P.EVT[0], P.EVT[1], P.EVT[2], P.EVT[3]], minPx: 1.5 }, function (g) {
    var s0 = S.state, tt = L.evTime();
    if (!s0.stable) { cap(g, s0.nb1 ? 'beams not yet colliding' : 'NO BEAM', EX, EY, 1.6, { fill: '#8fa3bd', minPx: 3 }); return; }
    if (tt > 2.4 || tt < 0) return; var ev = L.event(s0.evN), al = tt > 2.2 ? 1 - (tt - 2.2) / 0.2 : 1; g.alpha(al);
    L.drawTracksXY(g, EX, EY, ev, XS.clamp(tt / 0.4, 0, 1), fe, 0.7, '#8fa3bd');
    if (tt > 0.4) { var q = XS.clamp((tt - 0.4) / 0.4, 0, 1);
      ev.em.forEach(function (m) { g.push().translate(EX, EY).rotate(m.phi - PI / 2); g.rect(-0.45, fe(1.4), 0.9, (fe(2.0) - fe(1.4)) + 2.2 * m.e * q, { fill: m.gam ? '#fff27a' : '#c8e86a', stroke: '#fff', lw: 'hair' }); g.pop(); });
      ev.had.forEach(function (m) { g.push().translate(EX, EY).rotate(m.phi - PI / 2); g.rect(-0.7, fe(2.28), 1.4, (fe(4.25) - fe(2.28)) * m.e * q, { fill: '#ff9a3c', stroke: '#fff', lw: 'hair' }); g.pop(); }); }
    if (tt > 0.8) { var pm = XS.clamp((tt - 0.8) / 0.4, 0, 1); ev.mu.forEach(function (m) { var r0 = fe(1.07), r1 = r0 + (fe(10.6) - r0) * pm; g.line(EX + r0 * cos(m.phi), EY + r0 * sin(m.phi), EX + r1 * cos(m.phi), EY + r1 * sin(m.phi), { stroke: '#ff5a4f', lw: 2 }); if (pm >= 1) [5, 7.5, 10].forEach(function (r) { g.circle(EX + fe(r) * cos(m.phi), EY + fe(r) * sin(m.phi) , 0.4, { fill: '#ffd0c8' }); }); }); }
    if (tt > 1.2 && ev.met) { var pe = XS.clamp((tt - 1.2) / 0.4, 0, 1), R = 16 * ev.met.m * pe; g.line(EX, EY, EX + R * cos(ev.met.phi), EY + R * sin(ev.met.phi), { stroke: '#e9e2ff', lw: 2, dash: [5, 4] }); g.circle(EX + R * cos(ev.met.phi), EY + R * sin(ev.met.phi), 0.45, { fill: '#e9e2ff' }); }
    if (tt > 1.2) cap(g, ev.cap, EX, -18.9, 0.85, { fill: '#fff6d8', fit: 51, minPx: 3 });
    g.alpha(1);
  });

  /* =========================== P5  PL-FILL: fill monitor (own design strip chart) =========================== */
  var FX0 = 45, FX1 = 84, FY0 = -35.6, FY1 = -17;
  S.back({ z: -30, name: 'PL-FILL', bbox: bb(P.FILL) }, function (g) {
    L.plateFrame(g, P.FILL); g.rect(FX0, FY0, FX1 - FX0, FY1 - FY0, st('#fbf7ea')); var i;
    for (i = 1; i < 4; i++) g.line(FX0, FY0 + (FY1 - FY0) * i / 4, FX1, FY0 + (FY1 - FY0) * i / 4, { stroke: '#d8cfb6', lw: 'hair' });
    if (g.px > 4) { cap(g, '4×10¹⁴ p', FX0 - 0.3, FY1 - 0.3, 0.55, { align: 'right', fill: C.b1 }); cap(g, '0', FX0 - 0.3, FY0, 0.55, { align: 'right' }); cap(g, '7 TeV', FX1 + 0.3, FY1 - 0.3, 0.55, { align: 'left' }); cap(g, '← 75 s of drawing time →', (FX0 + FX1) / 2, FY0 - 0.9, 0.55); cap(g, 'intensity beam 1 / beam 2 · energy · luminosity', (FX0 + FX1) / 2, FY1 + 0.9, 0.55, { fit: 38 }); }
  });
  S.mid({ z: 2, name: 'PL-FILL traces', bbox: [P.FILL[0], P.FILL[1], P.FILL[2], P.FILL[3]], minPx: 2 }, function (g) {
    var s0 = S.state, h = s0.hist, n = 150, off = n - h.length, W = FX1 - FX0, H = FY1 - FY0, k, i;
    function tr(idx, max, col, lw) { var pts = []; for (i = 0; i < n; i++) { var v = i < off ? [6800, 6, 6, 2][idx] : h[i - off][idx]; pts.push([FX0 + W * i / (n - 1), FY0 + H * 0.96 * v / max]); } g.polyline(pts, { stroke: col, lw: lw || 1.4 }); }
    tr(3, 2.5, C.okG); tr(0, 7000, INK); tr(1, 6.15, C.b1); tr(2, 6.3, C.b2);
    g.rrect(86, -19.8, 13, 3.2, 0.3, { fill: s0.stable ? C.okG : s0.mode ? '#59616e' : C.hvO }); cap(g, s0.banner, 92.5, -18.2, 0.8, { fill: '#fff', fit: 12.4, weight: 700, minPx: 3 });
    if (g.px > 4) [['bunches', L.fmt((s0.nb1 + s0.nb2) / 12 * 2464)], ['E (GeV)', L.fmt(s0.E)], ['I dipole (A)', L.fmt(s0.E / 7000 * 11850)], ['β* (m)', lerp(11, 0.3, s0.sq).toFixed(2)], ['turns/s', '11,245']].forEach(function (b, k) { var y = -23.4 - k * 3; g.rect(86, y, 13, 2.6, st('#fbf7ea')); cap(g, b[0], 86.4, y + 1.3, 0.6, { align: 'left' }); cap(g, b[1], 98.6, y + 1.3, 0.85, { align: 'right', font: 'mono', weight: 700 }); });
    if (g.px > 5 && s0.E > 6000 && s0.nb1 === 6) cap(g, 'stored: about 430 MJ per beam = a 400 t train at 165 km/h', (FX0 + FX1) / 2, FY0 + 1, 0.55, { fit: 38, fill: C.red });
  });

  /* =========================== P6  PL-CRYO: making 1.9 K =========================== */
  S.back({ z: -30, name: 'PL-CRYO', bbox: bb(P.CRYO) }, function (g) {
    L.plateFrame(g, P.CRYO); var y = -53.5, i;
    box(g, 41.5, y, 8, 4, 'compressors', '300 K · 20 bar'); arrow(g, 49.6, y + 2, 51.4, y + 2, INK, 'fine');
    g.rrect(51.5, y - 1.5, 5, 6.6, 1, st(C.rf)); for (i = 0; i < 8; i++) { g.circle(52.8 + (i % 2) * 2.4, y - 0.6 + Math.floor(i / 2) * 1.6, 0.5, st('#fbf7ea', 'hair')); g.line(52.4 + (i % 2) * 2.4, y - 0.6 + Math.floor(i / 2) * 1.6, 53.2 + (i % 2) * 2.4, y - 0.6 + Math.floor(i / 2) * 1.6, { stroke: INK, lw: 'hair' }); } cap(g, '4.5 K cold box', 54, y + 5.6, 0.6); cap(g, '18 kW at 4.5 K', 54, y - 2.2, 0.55);
    arrow(g, 56.6, y + 2, 58.4, y + 2, INK, 'fine'); g.rrect(58.5, y, 9, 4, 0.3, st('#e9dfc6')); for (i = 0; i < 4; i++) K.fan(g, 59.9 + i * 2.1, y + 1.3, 0.8, i, { blades: 6 }); cap(g, '1.8 K unit: cold compressors', 63, y + 3.2, 0.55, { fit: 8.6 }); cap(g, '2.4 kW at 1.8 K · 16 mbar', 63, y - 0.7, 0.55);
    arrow(g, 67.6, y + 2, 69.4, y + 2, INK, 'fine');
    [['B', '1.8 K pumping return', '#9fd8e6'], ['C', '4.6 K supply', C.he], ['D', '20 K quench/return', '#c7d7a8'], ['E', '50 K shield supply', '#e9c9a0'], ['F', '75 K shield return', '#e2a98a']].forEach(function (h, k) { var yy = y + 4.2 - k * 1.25; g.rect(69.5, yy, 17, 0.9, st(h[2], 'hair')); cap(g, h[0] + '  ' + h[1], 70, yy + 0.45, 0.58, { align: 'left', minPx: 4 }); });
    cap(g, 'QRL headers', 78, y + 5.9, 0.6, { weight: 700 }); arrow(g, 86.6, y + 2, 88.4, y + 2, INK, 'fine');
    g.rrect(88.5, y + 0.2, 10, 3.6, 1.6, st(C.dip)); g.circle(93.5, y + 2, 1.3, st('#3b4250')); g.circle(93.5, y + 2.75, 0.3, st(C.cu, 'hair')); cap(g, 'magnet cell · heat-exchanger tube', 93.5, y - 0.6, 0.5, { fit: 10.4 });
    // cooldown curve of a sector
    g.rect(45, -66.5, 40, 8.3, st('#fbf7ea')); g.polyline([[45, -58.6], [57, -62.2], [60, -62.2], [72, -65.2], [75, -65.2], [85, -65.9]], { stroke: INK, lw: 'obj' });
    if (g.px > 4) { cap(g, '300 K', 44.6, -58.6, 0.55, { align: 'right' }); cap(g, '80 K: liquid-nitrogen precooling, ≈ 1,200 t per sector', 60, -60.6, 0.5, { align: 'left', fit: 24 }); cap(g, '4.5 K', 73.5, -64.3, 0.5); cap(g, '1.9 K', 84.4, -64.9, 0.5, { align: 'right' }); cap(g, 'about 4–6 weeks per 3.3 km sector', 65, -67.2, 0.5, { fit: 30 }); }
    cap(g, '8 sectors · 8 refrigerators', 92.7, -59.6, 0.6, { fit: 13 }); cap(g, '≈ 130 t of helium', 92.7, -61.2, 0.6, { fit: 13 }); cap(g, '≈ 37,000 t kept cold', 92.7, -62.8, 0.6, { fit: 13 }); cap(g, 'colder than space (2.7 K)', 92.7, -64.4, 0.55, { fit: 13 });
  });
  S.mid({ z: 2, name: 'PL-CRYO cursor', bbox: [44, -67, 100, -52], minPx: 3 }, function (g) {
    var u = XS.loop(g.t, 60), p = XS.seq(u, [[0, [45, -58.6]], [0.3, [57, -62.2]], [0.375, [60, -62.2]], [0.675, [72, -65.2]], [0.75, [75, -65.2]], [1, [85, -65.9]]]);
    g.circle(p[0], p[1], 0.45, { fill: C.red, stroke: '#fff', lw: 1 }); g.rrect(88.5, -53.3, 10, 3.6, 1.6, { fill: XS.col.mix(XS.col.mix(C.red, '#ffffff', XS.clamp(u * 2, 0, 1)), C.dip, XS.clamp(u * 2 - 1, 0, 1)), alpha: 0.75 });
    for (var k = 0; k < 4; k++) K.fan(g, 59.9 + k * 2.1, -52.2, 0.8, g.t * 6 + k, { blades: 6 });
  });

  /* =========================== P7  PL-QPS: one circuit, 154 magnets =========================== */
  S.back({ z: -30, name: 'PL-QPS', bbox: bb(P.QPS) }, function (g) {
    L.plateFrame(g, P.QPS); var i, y = -24;
    g.polyline([[-270, y], [-218, y], [-218, y - 16], [-270, y - 16], [-270, y]], { stroke: INK, lw: 'obj' });
    for (i = 0; i < 10; i++) { var x = -267 + i * 4.6 + (i > 4 ? 3.5 : 0); g.rect(x, y - 0.8, 3, 1.6, st(i === 2 ? '#f6d9a8' : C.dip)); g.polyline([[x - 0.3, y], [x - 0.3, y - 3], [x + 3.3, y - 3], [x + 3.3, y]], { stroke: INK, lw: 'fine' }); g.poly([x + 1.0, y - 2.5, x + 1.0, y - 3.5, x + 1.9, y - 3], st('#3b4250', 'hair')); g.line(x + 1.9, y - 2.5, x + 1.9, y - 3.5, { stroke: INK, lw: 'fine' }); }
    cap(g, '… 154 …', -237.6, y + 1.9, 0.9, { weight: 700 }); cap(g, 'each dipole has a cold bypass diode', -244, y - 4.6, 0.65);
    g.polyline([[-257.8, y + 0.8], [-257.8, y + 3], [-254, y + 3]], { stroke: C.red, lw: 'fine' }); g.polyline([[-254, y + 3], [-253.4, y + 3.6], [-252.8, y + 2.4], [-252.2, y + 3.6], [-251.6, y + 2.4], [-251, y + 3]], { stroke: C.red, lw: 'obj' }); box(g, -250.6, y + 1.9, 8, 2.2, 'quench heaters', null);
    box(g, -269, y - 18.2, 11, 4.4, 'power converter', '13 kA · ±190 V');
    [-250, -232].forEach(function (x) { g.rect(x, y - 17.2, 6, 2.4, st('#fbf7ea')); g.line(x + 0.6, y - 16, x + 2.2, y - 15.2, { stroke: INK, lw: 'obj' }); g.polyline([[x + 3, y - 16], [x + 3.4, y - 15.4], [x + 3.9, y - 16.6], [x + 4.4, y - 15.4], [x + 4.9, y - 16.6], [x + 5.4, y - 16]], { stroke: INK, lw: 'fine' }); cap(g, 'energy extraction', x + 3, y - 18.2, 0.6); cap(g, 'switch + dump resistor', x + 3, y - 19.1, 0.5); });
    box(g, -226, y + 1.6, 7, 2.6, 'QPS', 'voltage taps'); g.line(-222.5, y + 1.6, -222.5, y + 0.8, { stroke: INK, lw: 'hair', dash: [2, 2] });
    g.rect(-268, -64.5, 48, 15, st('#fbf7ea')); if (g.px > 4) { cap(g, '11.6 kA', -268.4, -50.4, 0.55, { align: 'right' }); cap(g, 'circuit current after the switches open: time constant ≈ 100 s', -244, -65.5, 0.6, { fit: 46 }); cap(g, 'stored: about 1 GJ per sector circuit, 7 MJ per dipole', -244, -47.4, 0.6, { fit: 46 }); }
  });
  S.mid({ z: 2, name: 'PL-QPS live', bbox: [P.QPS[0], P.QPS[1], P.QPS[2], P.QPS[3]], minPx: 2.5 }, function (g) {
    var s0 = S.state, qt = s0.qT, i, y = -24, pts = [], pts2 = [];
    // decay graph (always drawn as the reference curve; a cursor runs along it during a quench)
    for (i = 0; i <= 40; i++) { var tt = i / 40 * 36; pts.push([-268 + 48 * i / 40, -64.5 + 14 * Math.exp(-tt / 12)]); pts2.push([-268 + 48 * i / 40, -64.5 + 14 * Math.exp(-tt / 0.6)]); }
    g.polyline(pts, { stroke: C.dip, lw: 1.6 }); g.polyline(pts2, { stroke: C.quench, lw: 1.4 });
    if (g.px > 4) { cap(g, 'the other 153 magnets', -240, -57.5, 0.55, { fill: C.dip }); cap(g, 'quenched magnet: into its diode in ≈ 1 s', -256.5, -62.6, 0.5, { fill: '#a85a10', align: 'left' }); }
    var I = L.cur(S), ph = XS.loop(g.t, 1.2); if (I > 0.02) for (i = 0; i < 6; i++) { var x = -268 + ((i + ph) / 6) * 48; g.poly([x, y + 0.4, x, y - 0.4, x + 0.7, y], { fill: C.red, alpha: 0.4 + 0.6 * I }); }
    if (qt < 0) return;
    var x2 = -267 + 2 * 4.6; g.rect(x2, y - 0.8, 3, 1.6, { fill: C.quench, alpha: s0.qn[1] }); if (qt > 0.5 && qt < 30) { g.polyline([[x2 - 0.3, y], [x2 - 0.3, y - 3], [x2 + 3.3, y - 3], [x2 + 3.3, y]], { stroke: C.red, lw: 2.5 }); if (qt < 3) g.polyline([[-254, y + 3], [-253.4, y + 3.6], [-252.8, y + 2.4], [-252.2, y + 3.6], [-251.6, y + 2.4], [-251, y + 3]], { stroke: '#ff3b1f', lw: 3 }); }
    if (qt > 1 && qt < 30) [-250, -232].forEach(function (xx) { g.rect(xx + 2.8, y - 17, 2.8, 2, { fill: C.quench, alpha: 0.7 * Math.exp(-(qt - 1) / 12) }); });
    if (qt > 1) { var cx = -268 + 48 * Math.min(1, (qt - 1) / 36); g.circle(cx, -64.5 + 14 * Math.exp(-(qt - 1) / 12), 0.5, { fill: C.red, stroke: '#fff', lw: 1 }); }
  });

  /* =========================== P2  PL-CABLE: cable -> strand -> filament =========================== */
  S.back({ z: -30, name: 'PL-CABLE', bbox: bb(P.CABLE) }, function (g) {
    L.plateFrame(g, P.CABLE); var i, j;
    // (i) Rutherford cable x100: 15.1 mm wide keystoned, 28 strands in two layers, polyimide wrap (1 world m = 1 mm at x1000/… drawn 2 m per mm)
    g.poly([111.5, -27.4, 143.5, -27.9, 143.5, -31.3, 111.5, -30.6], st('#d9a441', 'obj')); for (i = 0; i < 14; i++) for (j = 0; j < 2; j++) g.circle(113 + i * 2.2, -28.2 - j * 1.7 - i * 0.03, 0.8, st(C.cu, 'hair'));
    cap(g, '×100  Rutherford cable: 28 strands of 1.065 mm, 15.1 mm wide', 132.5, -21.6, 0.72, { fit: 46 }); cap(g, 'outer-layer cable: 36 strands of 0.825 mm · amber polyimide tape wrap', 132.5, -23.2, 0.6, { fit: 46 }); L.scaleBar(g, 146, -31, 2.1, '1 mm');
    // zoom wedge to (ii) one strand x1000
    g.poly([113.6, -30.7, 112.4, -30.7, 111, -35, 127, -35], { fill: '#e9dfc6', stroke: INK, lw: 'hair' });
    g.circle(119, -44, 8.6, st(C.cu, 'obj')); var r; for (r = 2.2; r < 7.6; r += 1.35) { var n = Math.round(r * 4.2); for (i = 0; i < n; i++) g.circle(119 + r * cos(i * TAU / n + r), -44 + r * sin(i * TAU / n + r), 0.52, st('#59616e', 'hair')); }
    cap(g, '×1,000  one strand: copper', 119, -54.3, 0.65, { fit: 20 }); cap(g, 'with ≈ 8,900 NbTi filaments', 119, -55.5, 0.65, { fit: 20 });
    // zoom wedge to (iii) filaments x20,000
    g.poly([124.6, -40.3, 124.6, -41.4, 135, -52, 135, -35.5], { fill: '#e9dfc6', stroke: INK, lw: 'hair' });
    g.rect(135, -53, 21, 18, st('#d9905a', 'obj')); for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) { var hx = 137.6 + i * 4 + (j % 2) * 2, hy = -37.6 - j * 3.6, p = []; if (hx > 154.5) continue; for (var k = 0; k < 6; k++) p.push(hx + 1.5 * cos(k * PI / 3), hy + 1.5 * sin(k * PI / 3)); g.poly(p, st('#59616e', 'hair')); }
    g.path(function (c) { c.arc(190, -45, 46, PI - 0.22, PI + 0.26); }, { stroke: '#5b3a1e', lw: 'cut' }); cap(g, 'a human hair, 70 µm', 146, -55.3, 0.6, { fit: 20 }); cap(g, '×20,000  filaments 6–7 µm', 145.5, -33.6, 0.65, { fit: 21 }); L.scaleBar(g, 137, -51.8, 1.5, '7 µm', '#fff');
    cap(g, '7,600 km of cable in the machine', 133, -59.4, 0.8, { fit: 46, weight: 700 }); cap(g, 'unravelled, the filaments would reach the Sun and back five times', 133, -61.2, 0.68, { fit: 46 }); cap(g, 'superconducting below about 9 K; run at 1.9 K to carry 11,850 A', 133, -62.9, 0.68, { fit: 46 });
  });
});
