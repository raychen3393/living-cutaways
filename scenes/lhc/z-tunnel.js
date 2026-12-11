/* LHC part — everything inside the tunnel segments (dossier 2.4, 2.5, Z9–Z15) and the machine mechanisms seen there:
   circulating bunches (M2), beam envelope (M4), quench of MB3 (A3/M6), beam dump (M7), collimation (M8),
   RF (M3), TIM robot (M11), transport tractor (M10). Beam axis y = BY; people walk at TF in front of the magnets. */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, BY = L.BY, TF = L.TF, TC = L.TC, TAU = XS.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  var RC = 0.457;
  /* a cryostat / cylinder seen from the side, centred on the beam axis */
  function cyl(g, x0, x1, col, r, yc) { r = r || RC; yc = yc == null ? BY : yc; g.rect(x0, yc - r, x1 - x0, 2 * r, st(col, 'obj')); g.shade(x0, yc - r, x1 - x0, r * 0.55, 0.2); g.light(x0, yc + r * 0.45, x1 - x0, r * 0.3, 0.22); }
  function jack(g, x) { g.rect(x - 0.22, TF, 0.44, BY - RC - TF, st(C.jack)); g.rect(x - 0.3, TF, 0.6, 0.1, st(C.jackS)); }
  function stand(g, x, top) { g.rect(x - 0.06, TF, 0.12, (top || BY - 0.1) - TF, { fill: '#6a6f78' }); g.rect(x - 0.2, TF, 0.4, 0.06, { fill: '#6a6f78' }); }
  function pipe(g, x0, x1, y) { g.rect(x0, (y == null ? BY : y) - 0.04, x1 - x0, 0.08, { fill: '#b9bec4', stroke: INK, lw: 'hair' }); }
  function sleeve(g, x) { g.rect(x - 0.25, BY - 0.5, 0.5, 1.0, st(C.ss)); g.shade(x - 0.25, BY - 0.5, 0.5, 0.3, 0.2); if (g.px > 30) for (var i = 1; i < 5; i++) g.line(x - 0.25 + i * 0.1, BY - 0.5, x - 0.25 + i * 0.1, BY + 0.5, { stroke: C.ssS, lw: 'hair' }); }
  function blm(g, x) { if (g.px > 14) g.rect(x, BY - 0.62, 0.5, 0.09, st(C.hvY, 'hair')); }
  function trefoil(g, x, y, r) { g.circle(x, y, r, { fill: C.hvY, stroke: INK, lw: 'hair' }); for (var k = 0; k < 3; k++) g.sector(x, y, r * 0.85, k * TAU / 3 + 0.3, k * TAU / 3 + 1.3, { fill: INK }); g.circle(x, y, r * 0.2, { fill: INK }); }
  L.trefoil = trefoil;

  /* =========================== ARC: one true cell of sector 8-1 =========================== */
  var names = ['MB.A12L1', 'MB.B12L1', 'MB.C12L1', 'MB.A13L1', 'MB.B13L1', 'MB.C13L1', 'MB.A14L1'];
  S.back({ z: -22, name: 'arc QRL + alcove + door', bbox: [-200, L.TI, -68, TC] }, function (g) {
    // alcove RE: a niche in the far wall with racks
    g.rect(-156, TF, 6, 3, { fill: '#8b8a82' }); g.shade(-156, TF + 2.6, 6, 0.4, 0.25); g.rect(-156, TF, 6, 3, { stroke: INK, lw: 'fine' });
    for (var i = 0; i < 4; i++) K.rack(g, -155.6 + i * 1.0, TF, 0.8, 2.0, { seed: i + 3 }); g.rect(-151.4, TF, 1.1, 1.7, st('#b7bcc2')); g.rect(-150.25, TF + 0.2, 0.14, 0.5, st(C.red, 'hair'));
    if (g.px > 20) { L.cap(g, 'RE', -153, TF + 2.72, 0.22, { fill: '#fff' }); g.rect(-151.3, TF + 0.3, 0.9, 1.1, st('#8a3a2a', 'hair')); L.cap(g, 'energy-extraction resistor', -150.9, TF + 1.9, 0.12, { minPx: 6, fill: '#fff', fit: 1.6 }); }
    // QRL behind the magnets
    g.rect(-200, -78.075, 132, 0.65, st(C.ss)); g.shade(-200, -78.075, 132, 0.2, 0.2); g.light(-200, -77.6, 132, 0.08, 0.3);
    if (g.px > 12) { for (var x = -198; x < -68; x += 6) g.line(x, -78.075, x, -77.425, { stroke: C.ssS, lw: 'hair' }); }
    if (g.px > 25) for (var x2 = -195; x2 < -70; x2 += 12) { L.cap(g, '‹ C 4.6 K', x2, -77.55, 0.11, { minPx: 6, fill: '#2d6f80' }); }
  });
  S.back({ z: -18, name: 'arc magnets', bbox: [-200, L.TI, -68, TC] }, function (g) {
    var i, x0;
    // sector door: red-framed steel bulkhead with a personnel door and a magnet hatch
    g.rect(-69.6, TF, 0.2, 3.1, st('#7d8791', 'obj')); g.rect(-69.75, TF, 0.5, 3.1, { stroke: C.red, lw: 'obj' });
    // short straight sections
    L.SSS.forEach(function (sx, k) {
      cyl(g, sx + 0.25, sx + 6.35, C.dip); cyl(g, sx + 0.25, sx + 1.5, C.dipS, 0.56);       // service module end
      K.pipe(g, [[sx + 0.9, BY + 0.5], [sx + 0.9, -77.75]], 0.25, { color: C.ss });             // jumper to the QRL
      g.rect(sx + 0.55, -77.5, 0.7, 0.34, st(C.ss)); jack(g, sx + 1.2); jack(g, sx + 5.4);
      for (i = 0; i < 6; i++) blm(g, sx + 1.8 + i * 0.75); sleeve(g, sx); sleeve(g, sx + 6.6);
      if (g.px > 16) { g.rect(sx + 3.3, BY + 1.03, 1.2, 0.3, { fill: '#f4f4ea', stroke: INK, lw: 'hair' }); L.cap(g, ['MQ.11L1', 'MQ.12L1', 'MQ.13L1'][k], sx + 3.9, BY + 1.18, 0.19, { minPx: 6, font: 'mono' }); g.rect(sx + 2.2, BY - 0.25, 3.1, 0.5, { stroke: C.dipL, lw: 'hair' }); }
      if (g.px > 20 && k === 1) { g.rect(sx + 3.2, -77.55, 0.24, 0.42, st('#dfe3e6', 'hair')); g.rect(sx + 3.7, -77.55, 0.24, 0.42, st('#dfe3e6', 'hair')); }   // quench relief valves
    });
    // dipoles
    L.MB.forEach(function (mx, k) {
      var v0 = mx + 0.25, v1 = mx + 15.35, cut = k === 0;
      if (cut) {   // MB1 cut-away over its right 6 m: thermal shield, cold mass, support post, lyre
        cyl(g, v0, v1 - 6, C.dip); g.rect(v1 - 6, BY - RC, 6, 2 * RC, { fill: '#e9edf0', stroke: INK, lw: 'fine' });
        g.rect(v1 - 5.8, BY - 0.36, 5.5, 0.72, st('#cfd4d8')); if (g.px > 25) { var c = g.ctx, x; c.beginPath(); for (x = v1 - 5.8; x < v1 - 0.3; x += 0.08) { c.moveTo(x, BY + 0.36); c.lineTo(x + 0.04, BY + 0.39); c.lineTo(x + 0.08, BY + 0.36); } g.paint({ stroke: '#9BA3AB', lw: 'hair' }); }
        g.rect(v1 - 5.5, BY - 0.285, 5.35, 0.57, st('#3b4250', 'obj')); g.light(v1 - 5.5, BY + 0.1, 5.35, 0.08, 0.25);
        g.rect(v1 - 2.3, BY - RC + 0.02, 0.24, RC - 0.3, st(C.poly)); g.rect(v1 - 5.0, BY - RC + 0.02, 0.24, RC - 0.3, st(C.poly));
        if (g.px > 30) { g.arc(v1 - 0.12, BY, 0.16, -PI / 2, PI / 2, { stroke: C.cu, lw: 'obj' }); g.line(v1 - 0.3, BY + 0.06, v1 + 0.1, BY + 0.06, { stroke: '#dfe3e6', lw: 'fine' }); g.line(v1 - 0.3, BY - 0.06, v1 + 0.1, BY - 0.06, { stroke: '#dfe3e6', lw: 'fine' }); L.cap(g, 'cold mass 1.9 K', v1 - 3, BY, 0.16, { fill: '#fff', minPx: 6 }); L.cap(g, 'thermal shield 55–75 K', v1 - 3, BY + 0.5, 0.12, { minPx: 6 }); }
      } else cyl(g, v0, v1, C.dip);
      g.rect(v0 + 3.775 - 0.06, BY - RC - 0.04, 0.12, 2 * RC + 0.08, st(C.dipS, 'hair')); g.rect(v0 + 11.325 - 0.06, BY - RC - 0.04, 0.12, 2 * RC + 0.08, st(C.dipS, 'hair'));
      [1.9, 7.55, 13.2].forEach(function (d) { jack(g, v0 + d); });
      sleeve(g, mx + 15.6); if (k === 6) sleeve(g, mx);
      g.rect(v0 + 4.6, TF, 0.6, 0.4, st('#8a9199'));                                              // instrumentation crate (QPS / cryo electronics)
      if (g.px > 12) { var nx = v0 + (cut ? 3.5 : 7.5); g.rect(nx - 0.62, BY + 1.03, 1.24, 0.3, { fill: '#f4f4ea', stroke: INK, lw: 'hair' }); L.cap(g, names[k], nx, BY + 1.18, 0.2, { minPx: 5, font: 'mono' }); }   // r4: name tag on the wall, above head height
      if (g.px > 30) { [v0 + 0.3, v1 - 0.3].forEach(function (fx) { g.poly([fx - 0.05, BY + RC, fx + 0.05, BY + RC, fx + 0.08, BY + RC + 0.07, fx - 0.08, BY + RC + 0.07], st('#dfe3e6', 'hair')); }); }
      if (g.px > 60 && k === 2) L.cap(g, 'OK', v0 + 7.55, TF + 0.25, 0.1, { fill: '#fff', minPx: 6 });
    });
    if (g.px > 40) { g.rect(-140.2, -76.72, 0.25, 0.05, st(C.hvY, 'hair')); }     // a tape-measure left on a tray
  });
  /* the opened interconnect MB3/MB2 at x -107.8 in a technical stop (S8) */
  S.mid({ z: 11, name: 'open interconnect', bbox: [-109, BY - 0.6, -107, BY + 0.6], minPx: 8 }, function (g) {
    if (S.state.ppl < 0.6) return; g.rect(-108.05, BY - 0.5, 0.5, 1.0, { fill: '#e9edf0', stroke: INK, lw: 'fine' });
    g.rect(-108.0, BY + 0.05, 0.4, 0.14, st('#b9bec4', 'hair')); g.rect(-108.0, BY - 0.19, 0.4, 0.14, st('#b9bec4', 'hair')); g.rect(-107.95, BY + 0.26, 0.3, 0.1, st(C.cu, 'hair')); g.rect(-108.65, BY - 0.5, 0.5, 1.0, st(C.ss));
    g.rect(-105.9, TF, 0.7, 0.8, st('#59616e')); g.circle(-105.55, TF + 1.0, 0.16, st(C.ss));        // orbital welder + leak detector trolley
  });

  /* =========================== LSS left + right: inner triplet, DFBX, D1 =========================== */
  function lss(g, s) {
    function R(a, b) { return s > 0 ? [a, b] : [-b, -a]; }
    var q, i;
    pipe(g, s > 0 ? 26.5 : -62, s > 0 ? 84 : -26.5);
    [[22.96, 29.33, 'Q1'], [31.0, 43.5, 'Q2a · Q2b'], [46.9, 53.3, 'Q3']].forEach(function (m) { q = R(Math.max(m[0], 26.5), m[1]); cyl(g, q[0], q[1], C.trip); jack(g, q[0] + 0.9); jack(g, q[1] - 0.9); if (m[1] - m[0] > 8) jack(g, (q[0] + q[1]) / 2); blm(g, q[0] + 1.5); blm(g, q[1] - 2); if (g.px > 12) L.cap(g, m[2], (q[0] + q[1]) / 2, BY + 0.7, 0.24, { weight: 700, minPx: 5 }); });
    [[29.33, 31.0], [43.5, 46.9], [53.3, 54.2]].forEach(function (m) { q = R(m[0], m[1]); g.rect(q[0], BY - 0.3, q[1] - q[0], 0.6, st(C.ss)); stand(g, (q[0] + q[1]) / 2, BY - 0.3); });
    // DFBX feedbox with its chimney of current leads
    q = R(54.2, 57.2); g.rect(q[0], BY - 0.8, 3, 1.6, st('#b9c4cc', 'obj')); g.shade(q[0], BY - 0.8, 3, 0.4, 0.18); g.rect(q[0] + 1.0, BY + 0.8, 1.0, 1.3, st('#aab2b8')); jack(g, q[0] + 0.5); jack(g, q[0] + 2.5);
    if (g.px > 10) { for (i = 0; i < 4; i++) g.line(q[0] + 1.15 + i * 0.23, BY + 0.8, q[0] + 1.15 + i * 0.23, TC - 0.3, { stroke: [C.cu, '#3d4654', C.cu, C.ss][i], lw: 'obj' }); L.cap(g, 'DFBX', q[0] + 1.5, BY, 0.3, { minPx: 5 }); }
    // vacuum sector valve + ion pump
    q = R(58, 58.4); g.rect(q[0], BY - 0.25, 0.4, 0.7, st('#7d8791')); stand(g, q[0] + 0.2, BY - 0.25); g.rect(q[0] - 0.5 * s, BY - 0.45, 0.3, 0.3, st('#3d4654', 'hair'));
    if (s > 0) {
      // alcove of power converters (behind), six warm D1 modules, the Y where one pipe becomes two
      g.rect(62, TF, 12, 3.2, { fill: '#8b8a82' }); g.shade(62, TF + 2.8, 12, 0.4, 0.25); g.rect(62, TF, 12, 3.2, { stroke: INK, lw: 'fine' });
      for (i = 0; i < 8; i++) { g.rect(62.5 + i * 1.4, TF, 1.2, 2.0, st('#b7bcc2')); if (g.px > 20) { K.gauge(g, 63.1 + i * 1.4, TF + 1.6, 0.16, 0.6); g.rect(62.65 + i * 1.4, TF + 0.3, 0.9, 0.7, { stroke: INK, lw: 'hair' }); } }
      for (i = 0; i < 6; i++) { var x = 59.6 + i * 4.1; g.rect(x, BY - 0.45, 3.4, 0.9, st(C.warm, 'obj')); g.shade(x, BY - 0.45, 3.4, 0.28, 0.2); g.rect(x - 0.12, BY - 0.2, 0.24, 0.4, st(C.cu, 'hair')); g.rect(x + 3.28, BY - 0.2, 0.24, 0.4, st(C.cu, 'hair')); g.rect(x + 0.5, TF, 0.3, BY - 0.45 - TF, st('#59616e', 'hair')); g.rect(x + 2.6, TF, 0.3, BY - 0.45 - TF, st('#59616e', 'hair')); if (g.px > 22) { for (var k = 1; k < 12; k++) g.line(x + k * 0.283, BY - 0.45, x + k * 0.283, BY + 0.45, { stroke: '#9c3f2b', lw: 'hair' }); g.line(x + 0.3, BY + 0.45, x + 0.3, BY + 0.9, { stroke: C.red, lw: 'fine' }); } }
      g.polyline([[84, BY], [86, BY + 0.05], [90, BY + 0.05]], { stroke: INK, lw: 'obj' }); g.polyline([[84, BY], [86, BY - 0.05], [90, BY - 0.05]], { stroke: INK, lw: 'obj' });
      if (g.px > 10) L.cap(g, 'D1 · six warm modules', 71.5, BY + 0.8, 0.26, { minPx: 6 });
    }
  }
  S.back({ z: -18, name: 'LSS-R', bbox: [26.5, L.TI, 90, TC] }, function (g) { lss(g, 1); });
  S.back({ z: -18, name: 'LSS-L', bbox: [-62, L.TI, -26.5, TC] }, function (g) { lss(g, -1); });

  /* =========================== P7: betatron collimation (warm) =========================== */
  S.back({ z: -18, name: 'P7', bbox: [-262, L.TI, -206, TC] }, function (g) {
    var i; g.shade(-262, L.TI, 56, 3.8, 0.1);
    pipe(g, -262, -206, BY + 0.03); pipe(g, -262, -206, BY - 0.07); for (i = -260; i < -206; i += 3.5) stand(g, i, BY - 0.12);
    [-212, -215, -218].forEach(function (x, k) { g.rect(x - 0.6, BY - 0.2, 1.2, 0.38, st('#aab2b8', 'obj')); g.rect(x - 0.45, BY + 0.18, 0.22, 0.25, st('#3d4654', 'hair')); g.rect(x + 0.23, BY + 0.18, 0.22, 0.25, st('#3d4654', 'hair')); g.rect(x - 0.5, TF, 1.0, BY - 0.2 - TF, st('#59616e')); if (g.px > 16) { g.line(x - 0.3, BY + 0.18, x - 0.5, TC - 0.4, { stroke: C.b1, lw: 'fine' }); L.cap(g, 'TCP', x, BY + 0.62, 0.16, { weight: 700, minPx: 6 }); } });
    [-240, -244, -248, -252].forEach(function (x) { g.rect(x - 0.75, BY - 0.2, 1.5, 0.38, st('#aab2b8', 'obj')); g.rect(x - 0.6, BY + 0.18, 0.22, 0.25, st('#3d4654', 'hair')); g.rect(x + 0.38, BY + 0.18, 0.22, 0.25, st('#3d4654', 'hair')); g.rect(x - 0.6, TF, 1.2, BY - 0.2 - TF, st('#59616e')); if (g.px > 16) L.cap(g, 'TCSG', x, BY - 0.5, 0.18, { fill: '#fff', minPx: 6 }); });
    for (i = 0; i < 3; i++) { var x = -236 + i * 4.2; g.rect(x, BY - 0.3, 3.1, 0.6, st(C.warm, 'obj')); g.shade(x, BY - 0.3, 3.1, 0.2, 0.2); g.rect(x - 0.12, BY - 0.15, 0.24, 0.3, st(C.cu, 'hair')); g.rect(x + 2.98, BY - 0.15, 0.24, 0.3, st(C.cu, 'hair')); g.rect(x + 0.4, TF, 0.3, 0.65, st('#59616e', 'hair')); g.rect(x + 2.4, TF, 0.3, 0.65, st('#59616e', 'hair')); }
    [-256, -259].forEach(function (x, k) { g.rect(x - 0.6, TF, 1.2, 1.5, st(k ? '#3d4654' : C.iron, 'obj')); if (g.px > 16) L.cap(g, k ? 'TCLA' : 'absorber', x, TF + 1.65, 0.16, { minPx: 6 }); });
    [-221, -238].forEach(function (x) { for (var r = 0; r < 3; r++) for (var c = 0; c < 2; c++) g.rect(x - 0.4 + c * 0.4, TF + r * 0.6, 0.4, 0.6, st(C.iron, 'hair')); });
    [-207, -261].forEach(function (x) { g.rect(x - 0.5, TF + 1.3, 1.0, 0.9, st(C.hvY)); if (g.px > 12) { trefoil(g, x, TF + 1.9, 0.22); L.cap(g, 'ZONE CONTRÔLÉE', x, TF + 1.5, 0.09, { minPx: 5, fit: 0.9 }); } g.rect(x - 0.03, TF, 0.06, 1.3, { fill: INK }); });
    if (g.px > 10) for (i = -230; i < -206; i += 4) { g.rect(i, TF, 1.6, 0.9, { stroke: C.hvY, lw: 'obj', dash: [4, 4] }); }
    // cut-away of the middle primary: two carbon jaws (gap exaggerated)
    if (g.px > 40) { g.rect(-215.5, BY - 0.16, 1.0, 0.3, { fill: '#e9edf0', stroke: INK, lw: 'hair' }); g.line(-215, BY + 0.16, -215, BY + 1.22, { stroke: INK, lw: 'hair' }); L.cap(g, 'jaw gap drawn 2 cm (really about 2 mm)', -215, BY + 1.3, 0.1, { minPx: 6 }); }
  });
  S.mid({ z: 12, name: 'collimator jaws + halo', bbox: [-262, BY - 0.3, -206, BY + 0.3], minPx: 9 }, function (g) {
    var st0 = S.state, gap = st0.E > 500 ? XS.lerp(0.03, 0.01, XS.clamp((st0.E - 450) / 6000, 0, 1)) : 0.03;
    if (g.px > 40) { g.rect(-215.3, BY - 0.02 + gap, 0.6, 0.1, st('#2a2d33', 'hair')); g.rect(-215.3, BY - 0.12 - gap, 0.6, 0.1, st('#2a2d33', 'hair')); }
    if (st0.nb1 > 0 && st0.E > 1000) { var ph = XS.loop(g.t, 1.5), k; if (ph < 0.5) { var x0 = [-212, -215, -218][Math.floor(g.t / 1.5) % 3]; g.circle(x0, BY, 0.08 + ph * 0.25, { fill: '#bfe0ff', alpha: 1 - ph * 2 }); for (k = 0; k < 4; k++) g.circle(x0 - 6 - ph * (22 + k * 9) - k * 2, BY + (k % 2 ? 0.05 : -0.05), 0.05, { fill: '#bfe0ff', alpha: 1 - ph * 2 }); } }
  });

  /* =========================== P6: extraction kickers, Q4, septa =========================== */
  S.back({ z: -18, name: 'P6', bbox: [-318, L.TI, -268, TC] }, function (g) {
    var i; pipe(g, -318, -268, BY);
    g.polyline([[-303, BY + 0.1], [-316.5, BY + 0.15], [-318, BY + 0.16]], { stroke: INK, lw: 'obj' });     // extracted beam pipe rising 5 cm
    for (i = 0; i < 15; i++) { var x = -271.42 - i * 1.42; g.rect(x, BY - 0.25, 1.3, 0.5, st('#9aa3ab', 'obj')); g.shade(x, BY - 0.25, 1.3, 0.16, 0.2); g.rect(x + 0.45, TF, 0.4, BY - 0.25 - TF, st('#59616e', 'hair')); if (g.px > 8) g.line(x + 0.65, BY + 0.25, x + 0.65, TC - 0.25, { stroke: '#2a2d33', lw: 'obj' }); }
    cyl(g, -301, -295, C.dip); jack(g, -300); jack(g, -296); if (g.px > 12) { L.cap(g, 'Q4', -298, BY + 0.05, 0.26, { fill: '#fff' }); L.cap(g, 'MKD · 15 extraction kickers', -281, BY + 1.3, 0.24, { minPx: 6 }); L.cap(g, 'MSD septa (first 3 of 15)', -309.7, BY + 1.3, 0.24, { minPx: 6 }); }
    for (i = 0; i < 3; i++) { var x2 = -316.4 + i * 4.5; g.rect(x2, BY - 0.42, 4.3, 0.8, st(C.septa, 'obj')); g.shade(x2, BY - 0.42, 4.3, 0.25, 0.2); g.rect(x2 + 0.6, TF, 0.4, 0.55, st('#59616e', 'hair')); g.rect(x2 + 3.3, TF, 0.4, 0.55, st('#59616e', 'hair')); if (g.px > 20) for (var k = 1; k < 14; k++) g.line(x2 + k * 0.307, BY - 0.42, x2 + k * 0.307, BY + 0.38, { stroke: '#3c6e47', lw: 'hair' }); }
  });

  /* =========================== UD: dump cavern =========================== */
  S.back({ z: -40, name: 'UD interior', bbox: [-362, L.TI - 1, -324, -71] }, function (g) {
    g.rect(-358, TF, 32, 7.45, { fill: '#c9c6ba' }); g.shade(-358, -72.5, 32, 0.5, 0.2); g.rect(-358, L.TI, 32, 0.7, { fill: C.tfloor }); g.line(-358, TF, -326, TF, { stroke: INK, lw: 'fine' });
    g.rect(-357, -72.9, 30, 0.25, st(C.jack)); g.rect(-350, -73.3, 1.4, 0.45, st('#59616e')); g.line(-349.3, -73.3, -349.3, -74.2, { stroke: INK, lw: 'fine' }); if (g.px > 12) L.cap(g, '10 t', -345, -72.78, 0.2);
    // dump line widening to the window, the TDE block, shielding (partly removed in cut-away), spare blocks
    g.poly([-324, BY - 0.12, -338, BY - 0.3, -338, BY + 0.3, -324, BY + 0.12], st('#b9bec4', 'obj')); [-327, -331, -335].forEach(function (x) { stand(g, x, BY - 0.2); });
    var bx, by; for (bx = -349; bx < -336; bx += 1.3) for (by = TF; by < -76; by += 1.18) { if (by > TF + 0.5 && bx > -346.6 && bx < -338.5 && by < -77.2) continue; g.rect(bx, by, 1.3, 1.18, st(by > -77.2 ? '#8e9198' : '#7d8087', 'fine')); }
    g.rect(-345.7, BY - 0.42, 7.7, 0.84, st('#59616e', 'obj')); g.rect(-345.6, BY - 0.35, 7.5, 0.7, st('#2a2d33'));
    g.rect(-356.5, TF, 1.3, 1.18, st('#8e9198')); g.rect(-355.1, TF, 1.3, 1.18, st('#8e9198')); g.rect(-355.8, TF + 1.18, 1.3, 1.18, st('#8e9198'));
    if (g.px > 10) { K.pipe(g, [[-345, BY + 0.42], [-345, -75.3], [-352, -75.3], [-352, TF + 1.4]], 0.12, { color: C.hvG }); K.gauge(g, -352, TF + 1.7, 0.2, 0.4); L.cap(g, 'N₂', -352.5, TF + 1.25, 0.2, { minPx: 6 }); L.cap(g, 'TDE: graphite core 7.7 m', -341.8, BY - 0.72, 0.22, { fill: '#fff', minPx: 6 }); }
    g.circle(-342, -74.5, 1.25, st(C.paper)); g.circle(-342, -74.5, 0.9, st('#2a2d33')); if (g.px > 10) L.cap(g, 'face of the block', -342, -72.95, 0.2, { minPx: 6 });
  });
  S.front({ name: 'cut: UD', bbox: [-363, L.TI - 1, -324, -71] }, function (g) {
    K.wall(g, -358.4, -72, 32.8, 0.4, 'concrete'); K.wall(g, -358.4, L.TI - 0.3, 0.4, 8.45, 'concrete'); K.wall(g, -326, TC + 0.3, 0.4, -72 - TC - 0.3, 'concrete'); g.rect(-358, L.TI - 0.3, 32, 0.3, { cut: 'concrete', lw: 'obj' });
  });
  /* dump animation (M7): kicker flashes, streak, spiral on the face medallion, glowing core */
  S.mid({ z: 14, name: 'dump fx', bbox: [-362, TF, -268, -72] }, function (g) {
    var td = S.t - S.state.dumpT, i; if (td < 0 || td > 22) return;
    if (td < 0.6) for (i = 0; i < 15; i++) { var a = 1 - Math.abs(td - i * 0.02) / 0.25; if (a > 0) g.rect(-271.42 - i * 1.42, BY - 0.25, 1.3, 0.5, { fill: '#fff', alpha: XS.clamp(a, 0, 1) }); }
    if (td < 0.5) g.line(-300 - td * 40, BY + 0.05 + td * 0.2, -292 - td * 40, BY + 0.03, { stroke: '#fff', lw: 2.5, alpha: 0.9 });
    if (td > 0.4 && td < 0.9) g.rect(-338 - (td - 0.4) * 8, BY - 0.1, 14, 0.2, { fill: '#fff8c8', alpha: 0.9 - (td - 0.4) });
    var heat = td < 1.2 ? XS.clamp((td - 0.4) / 0.8, 0, 1) : Math.max(0, 1 - (td - 1.2) / 20);
    if (heat > 0.01) g.rect(-345.6, BY - 0.35, 7.5, 0.7, { fill: C.quench, alpha: 0.85 * heat });
    if (td > 0.4) { var p = XS.clamp((td - 0.4) / 0.8, 0, 1), pts = [], n = Math.floor(40 * p), k; for (k = 0; k <= n; k++) { var aa = k / 40 * TAU * 1.6, r = 0.15 + 0.6 * k / 40; pts.push([-342 + r * cos(aa), -74.5 + r * sin(aa)]); } if (pts.length > 1) g.polyline(pts, { stroke: C.quench, lw: 2, alpha: XS.clamp(heat * 1.5, 0, 1) }); }
    if (g.px > 14) { g.rect(-336.9, TF + 2.4, 0.12, 0.9, st('#fff', 'hair')); g.rect(-336.9, TF + 2.4, 0.12, 0.1 + 0.8 * heat, { fill: C.red }); }
  });

  /* =========================== RF segment (Point 4) + klystron gallery =========================== */
  S.back({ z: -40, name: 'klystron gallery', bbox: [99, -74.5, 147, -68] }, function (g) {
    g.rect(100, -74, 46, 5, { fill: '#e6dfc9' }); g.shade(100, -69.4, 46, 0.4, 0.18); g.rect(100, -74, 46, 0.08, { fill: '#59616e' });
    for (var i = 0; i < 8; i++) { var x = 103 + i * 5.3; g.rect(x - 0.35, -74, 0.7, 2.5, st('#9aa3ab', 'obj')); g.rect(x - 0.5, -73.3, 1.0, 0.9, st('#6a7fa0')); g.rect(x - 0.45, -72.2, 0.9, 0.3, st(C.iron, 'hair')); g.rect(x - 0.25, -71.5, 0.5, 0.5, st(C.cu, 'hair')); g.rect(x + 0.6, -72.6, 1.0, 0.6, st('#b7bcc2')); g.rect(x + 1.8, -74, 0.7, 1.2, st('#3d4654')); if (g.px > 9) { g.rect(x - 1.3, -74, 0.05, 1.1, { fill: C.hvY }); g.line(x - 1.3, -72.9, x - 0.5, -72.9, { stroke: C.hvY, lw: 'fine' }); } }
    for (i = 0; i < 6; i++) K.rack(g, 100.4 + i * 0.75, -74, 0.7, 2.1, { seed: 40 + i }); if (g.px > 7) L.cap(g, 'KLYSTRON GALLERY · 300 kW each', 123, -69.9, 0.5, { minPx: 5 });
  });
  S.front({ name: 'cut: klystron gallery', bbox: [99, -75, 147, -68] }, function (g) { K.wall(g, 99.6, -69, 46.8, 0.4, 'concrete'); K.wall(g, 99.6, -74.4, 0.4, 5.4, 'concrete'); K.wall(g, 146, -74.4, 0.4, 5.4, 'concrete'); g.rect(100, -74.4, 46, 0.4, { cut: 'concrete', lw: 'obj' }); });
  S.back({ z: -18, name: 'RF modules', bbox: [96, L.TI, 150, -73] }, function (g) {
    pipe(g, 96, 150, BY + 0.04); pipe(g, 96, 150, BY - 0.06);
    [104, 114, 124, 134].forEach(function (x, m) {
      var k; for (k = 0; k < 4; k++) g.rect(x + 0.55 + k * 1.6 - 0.14, BY + 0.9, 0.58, TC - BY + 2.1, st('#c5cace', 'hair'));       // waveguide risers through the roof
      g.rrect(x, BY - 0.9, 6.5, 2.0, 0.35, st(C.rf, 'obj')); g.shade(x + 0.1, BY - 0.9, 6.3, 0.55, 0.16); g.light(x + 0.2, BY + 0.6, 6.1, 0.25, 0.3);
      for (k = 0; k < 4; k++) { g.ellipse(x + 0.85 + k * 1.6, BY + 0.1, 0.55, 0.62, { fill: '#e9c9a0', stroke: INK, lw: 'fine' }); g.rect(x + 0.6 + k * 1.6, BY + 0.72, 0.5, 0.3, st('#aab2b8', 'hair')); }
      g.rect(x + 0.8, TF, 0.5, 0.05 + BY - 0.9 - TF, st('#59616e')); g.rect(x + 5.2, TF, 0.5, 0.05 + BY - 0.9 - TF, st('#59616e'));
      if (g.px > 10) L.cap(g, 'ACS M' + (m + 1) + ' · beam ' + (m % 2 + 1), x + 3.25, BY - 0.6, 0.24, { minPx: 6 });
    });
    g.rect(99, BY - 0.35, 3, 0.1, st('#3d4654')); g.rect(99.4, BY - 0.25, 0.8, 0.45, st('#2a2d33')); g.rect(101, BY - 0.25, 0.5, 0.6, st('#7d8791')); stand(g, 99.5, BY - 0.35); stand(g, 101.5, BY - 0.35);
  });
  S.mid({ z: 12, name: 'RF pulse', bbox: [100, L.TI, 146, -69], minPx: 5 }, function (g) {
    var on = S.state.rf, k, m; if (on < 0.05) return;
    [104, 114, 124, 134].forEach(function (x, mi) { for (k = 0; k < 4; k++) { var a = 0.5 + 0.5 * sin(g.t * TAU * 2 + k * PI + mi); g.ellipse(x + 0.85 + k * 1.6, BY + 0.1, 0.4, 0.46, { fill: k % 2 ? C.b2 : C.b1, alpha: 0.5 * a * on }); if (g.px > 12) { var ph = XS.loop(g.t, 1.2, k * 0.25); g.poly([x + 0.7 + k * 1.6, -75.2 - ph * 1.6, x + 1.0 + k * 1.6, -75.2 - ph * 1.6, x + 0.85 + k * 1.6, -75.5 - ph * 1.6], { fill: C.hvO, alpha: 0.8 * on }); } } });
    for (k = 0; k < 8; k++) g.rect(103 + k * 5.3 - 0.25, -71.5, 0.5, 0.5, { fill: '#ffb060', alpha: 0.45 * on * (0.7 + 0.3 * sin(g.t * 3 + k)) });
  });

  /* =========================== circulating bunches (M2) =========================== */
  var runs = [[-318, -268], [-262, -206], [-200, -68], [-62, 90], [96, 150]];
  S.mid({ z: 20, name: 'bunches', bbox: [-318, BY - 0.3, 150, BY + 0.3] }, function (g) {
    var s0 = S.state, v = g.view, t = g.t, off = Math.max(0.03, 1.3 / g.px), len = XS.lerp(0.5, 0.3, XS.clamp((s0.E - 450) / 6350, 0, 1)), lw = Math.max(0.09, 1.6 / g.px), b, ri, x;
    if (!(s0.nb1 || s0.nb2 || s0.probe)) return; if (S.t - s0.dumpT < 0.6 && S.t - s0.dumpT >= 0) return;
    g.alpha(XS.lerp(0.75, 1, XS.clamp(s0.E / 6800, 0, 1)));
    for (b = 0; b < 2; b++) {
      var dir = b ? -1 : 1, nb = b ? s0.nb2 : s0.nb1, sh = dir * 40 * t, c = g.ctx; c.beginPath();
      for (ri = 0; ri < runs.length; ri++) {
        var x0 = Math.max(runs[ri][0], v.x0 - 1), x1 = Math.min(runs[ri][1], v.x1 + 1); if (x1 <= x0) continue;
        var k0 = Math.ceil((x0 - sh) / 7.5);
        for (x = k0 * 7.5 + sh; x < x1; x += 7.5, k0++) {
          var slot = ((k0 % 16) + 16) % 16, tr = ((Math.floor(k0 / 16) % 6) + 6) % 6;
          if (s0.probe ? (((k0 % 96) + 96) % 96 !== 0) : (slot >= 12 || tr >= nb)) continue;
          var y = BY + (Math.abs(x) < 60 ? 0 : (b ? -off : off)); c.moveTo(x - len / 2, y); c.lineTo(x + len / 2, y);
        }
      }
      g.paint({ stroke: b ? C.b2 : C.b1, lwWorld: lw, cap: 'round' }); c.beginPath();
    }
    g.alpha(1);
  });
  /* beam envelope overlay x300 between the D1 magnets (M4) */
  function envH(x, sq) { var ax = Math.abs(x), inj = 0.42 + 0.05 * cos(ax * 0.12), s; if (ax < 23) s = 0.02 + 0.6 * ax / 23; else if (ax < 53) s = 0.6 + 0.07 * sin((ax - 23) * 0.42); else s = 0.6 - 0.35 * (ax - 53) / 7; return inj + (s - inj) * sq; }
  S.mid({ z: 22, name: 'beam envelope', bbox: [-60, BY - 1.2, 60, BY + 1.2], minPx: 4 }, function (g) {
    var s0 = S.state; if (!(s0.nb1 || s0.probe) || s0.E < 400) return; var b, x, sep = 0.2 * (1 - s0.adj) * (s0.sq > 0.99 ? 1 : 0.4);
    for (b = 0; b < 2; b++) { var p = [], dy = (b ? -1 : 1) * sep * Math.max(0, 1 - Math.abs(0) / 1); for (x = -60; x <= 60; x += 1.5) p.push(x, BY + dy * Math.max(0, 1 - Math.abs(x) / 20) + envH(x, s0.sq)); for (x = 60; x >= -60; x -= 1.5) p.push(x, BY + dy * Math.max(0, 1 - Math.abs(x) / 20) - envH(x, s0.sq)); g.poly(p, { fill: b ? C.b2 : C.b1, alpha: 0.1, stroke: b ? C.b2 : C.b1, lw: 'hair', dash: [3, 3] }); }
    if (g.px > 14) L.cap(g, 'beam size drawn ×300', 40, BY + 0.95, 0.2, { fill: '#1d4f96', minPx: 6 });
  });

  /* =========================== quench of MB3 with secondaries in MB2, MB4 (A3) =========================== */
  var QM = [1, 2, 3];   // indices into L.MB
  S.mid({ z: 12, name: 'quench', bbox: [-200, TF, -68, TC] }, function (g) {
    var s0 = S.state, i; if (s0.qT < 0) return; var qt = s0.qT;
    QM.forEach(function (mi, k) {
      var f = s0.qn[k]; if (f < 0.01) return; var v0 = L.MB[mi] + 0.25, len = 15.1, rec = qt > 10, w = rec ? len * f : Math.max(0.5, len * f), cx = k === 1 && !rec ? XS.clamp(-115, v0 + w / 2, v0 + len - w / 2) : v0 + len / 2;
      g.rrect(cx - w / 2, BY - 0.33, w, 0.66, 0.3, { fill: C.quench, alpha: 0.85 });
      if (!rec && qt > 0.5 && g.px > 8) for (i = 0; i < 4; i++) g.line(v0 + 0.3, BY - 0.3 + i * 0.2, v0 + len - 0.3, BY - 0.3 + i * 0.2, { stroke: C.red, lw: 'fine', dash: [3, 2] });
      if (qt < 6 && qt > 1) { var pu = 0.5 + 0.5 * sin(g.t * 9); g.rect(v0 - 0.1, BY - RC - 0.12, len + 0.2, 2 * RC + 0.24, { stroke: '#fff', lw: 'obj', alpha: 0.3 + 0.5 * pu }); }
      if (g.px > 7) { g.rect(v0 + 6, BY + 0.6, 3.1, 0.55, st(C.paper)); L.cap(g, s0.qK[k].toFixed(1) + ' K', v0 + 7.55, BY + 0.87, 0.36, { fill: s0.qK[k] > 5 ? C.red : '#1d4f96', font: 'mono' }); }
    });
    if (qt < 0.6) g.circle(-115, BY, 0.1 + qt * 0.5, { fill: '#fff', alpha: 1 - qt / 0.6 });
    // relief valves at SSS-2 open: cold helium goes INTO the QRL header D and travels -x
    if (s0.valve > 0.05) {
      var c = g.ctx, x; g.rect(-126.9, -77.6, 0.9, 0.5, { stroke: '#fff', lw: 'obj', alpha: s0.valve }); g.rect(-126.95, -77.65, 1.0, 0.6, { stroke: '#BFE9F5', lw: 'fine', alpha: s0.valve });
      var h0 = -127 - ((qt - 2) * 15) % 70; for (i = 0; i < 4; i++) { x = -127 - (((qt - 2) * 15 + i * 18) % 72); if (x > -199) g.rect(Math.max(-199.5, x - 20), -77.95, Math.min(20, x + 199.5), 0.36, { fill: '#fff', alpha: 0.75 * s0.valve * XS.clamp((x + 200) / 20, 0, 1) }); }
      if (g.px > 9) L.cap(g, 'relief valves open: helium recovered into QRL header D', -127, -76.95, 0.2, { minPx: 6, fill: '#1d4f96' });
    }
    if (qt > 10 && qt < 30 && g.px > 6) { var ph = XS.loop(g.t, 0.8); QM.forEach(function (mi) { var cx = L.MB[mi] + 7.8; for (i = -3; i <= 3; i++) if (i) { var xx = cx + i * 2.2 - Math.sign(i) * ph * 2.2; g.polyline([[xx - 0.15 * Math.sign(i), BY + 0.15], [xx, BY], [xx - 0.15 * Math.sign(i), BY - 0.15]], { stroke: C.he, lw: 'obj' }); } }); }
    if (qt < 3 && g.px > 10) { g.rect(L.MB[2] + 4.5, TF + 0.45, 3.4, 0.5, st(C.paper)); L.cap(g, 'QPS: U > 100 mV for 10 ms', L.MB[2] + 6.2, TF + 0.7, 0.2, { fill: C.red, minPx: 6 }); }
  });
  /* current needles on every dipole crate (M3); fall together when a quench opens the extraction switches */
  S.mid({ z: 12, name: 'dipole needles', bbox: [-200, TF, -68, TF + 1], minPx: 22 }, function (g) {
    var I = L.cur(S); L.MB.forEach(function (mx, k) { var q = (k >= 1 && k <= 3) ? S.state.qn[k - 1] : 0; K.gauge(g, mx + 5.15, TF + 0.62, 0.16, I * (1 - q), { redline: 0.92 }); });
    if (g.px > 60) L.cap(g, 'training quench no. ' + S.state.qCount, L.MB[2] + 5.15, TF + 0.2, 0.06, { minPx: 6 });
  });

  /* =========================== TIM inspection monorail train (M11) =========================== */
  var timKeys = [[0, -198], [12, -180], [15, -180], [50.5, -126.7], [53.5, -126.7], [89.1, -73.3], [92.1, -73.3], [94.3, -70], [96.5, -73.3], [99.5, -73.3], [135.1, -126.7], [138.1, -126.7], [173.6, -180], [176.6, -180], [188.6, -198]];
  L.timX = function () { return S.state.acc > 0.3 ? -209 : XS.seq(S.t, timKeys, 188.6); };
  S.mid({ z: 13, name: 'TIM robot', bbox: [-212, TC - 0.9, -68, TC], minPx: 3 }, function (g) {
    var x = L.timX(), i, y = TC - 0.52; for (i = 0; i < 5; i++) { g.rect(x - 2.25 + i * 0.9, y, 0.8, 0.3, st(i === 2 ? C.hvO : '#dfe3e6')); g.line(x - 1.85 + i * 0.9, y + 0.3, x - 1.85 + i * 0.9, TC - 0.12, { stroke: INK, lw: 'fine' }); }
    if (g.px > 14) { g.circle(x + 2.2, y + 0.15, 0.07, { fill: XS.loop(g.t, 1) < 0.5 ? C.red : INK }); var stop = [-180, -126.7, -73.3].some(function (sx) { return Math.abs(x - sx) < 0.05; }); if (stop) { g.line(x, y, x - 0.2, y - 0.5, { stroke: INK, lw: 'obj' }); g.circle(x - 0.2, y - 0.55, 0.07, st('#3d4654', 'hair')); } }
  });

  /* =========================== transport tractor + trailers (M10, technical stop) =========================== */
  var trK = [[0, -72], [118, -178], [124, -178], [137, -196], [143, -196], [221, -100], [227, -100], [245, -72], [320, -72]];   // r4: stops clear of the arc crews
  L.trX = function () { return XS.seq(S.t, trK, 320); }; L.trDir = function () { var p = S.t % 320; return p < 140 ? -1 : 1; };
  L.tractor = S.frame(function () { return [L.trX(), TF, 0]; }, { bbox: [-200, TF, -66, TF + 2.2] });
  S.mid({ z: 46, name: 'tractor', frame: L.tractor, minPx: 2 }, function (g) {
    if (S.state.ppl < 0.5) return; var d = L.trDir(), roll = -L.trX() / 0.25, i;
    g.scale(-d, 1);    // drawn facing -x; flipped when it drives back
    g.rect(-1.8, 0.25, 3.6, 0.85, st(C.jack, 'obj')); g.shade(-1.8, 0.25, 3.6, 0.3, 0.18); g.rect(-0.6, 1.1, 1.3, 0.3, st('#3d4654')); g.circle(-1.5, 1.2, 0.1, { fill: XS.loop(g.t, 0.8) < 0.5 ? '#ffb300' : '#7a5600', stroke: INK, lw: 'hair' });
    [-1.2, 1.2].forEach(function (x) { K.wheel(g, x, 0.25, 0.25, roll, { solid: true, color: '#2a2d33' }); });
    [2.2, 7.6].forEach(function (x, k) { g.rect(x, 0.5, 5, 0.12, st('#59616e')); g.line(x - 0.4, 0.55, x, 0.55, { stroke: INK, lw: 'obj' }); K.wheel(g, x + 0.8, 0.25, 0.25, roll, { solid: true, color: '#2a2d33' }); K.wheel(g, x + 4.2, 0.25, 0.25, roll, { solid: true, color: '#2a2d33' });
      if (!k) { g.rect(x + 1.4, 0.62, 3.2, 0.75, st('#b08d57')); if (g.px > 14) { g.line(x + 1.4, 0.62, x + 4.6, 1.37, { stroke: INK, lw: 'hair' }); } } else { [0.6, 1.6, 2.6].forEach(function (dx) { g.rrect(x + dx, 0.62, 0.7, 1.0, 0.25, st('#dfe3e6')); }); g.rect(x + 3.6, 0.62, 1.0, 0.5, st(C.hvG)); } });
  });
});
