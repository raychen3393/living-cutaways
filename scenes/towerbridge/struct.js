/* TOWER BRIDGE part: struct.js — everything structural that lies beyond the cut plane:
   suspension chains and rods, parapets, lamp standards, the east walkway and its ties, the towers' steel skeleton,
   stairs and lift shafts, turrets, roofs, the hydraulic mains, plus the night/fog/lamp overlays. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, cos = Math.cos, mixc = XS.col.mix;

  /* ---- chain geometry (a-coords) ---- */
  var A = T.CHA, B = T.CHB, Cc = T.CHC;
  T.linkPt = function (p0, p1, u, sag) { return [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u - sag * 4 * u * (1 - u)]; };
  T.chainLow = function (a) { return a <= B[0] ? T.linkPt(Cc, B, (a - Cc[0]) / (B[0] - Cc[0]), 5.2)[1] : T.linkPt(B, A, (a - B[0]) / (A[0] - B[0]), 2.6)[1]; };
  T.chainUp = function (a) { return a <= B[0] ? T.linkPt(Cc, B, (a - Cc[0]) / (B[0] - Cc[0]), 1.2)[1] : T.linkPt(B, A, (a - B[0]) / (A[0] - B[0]), 0.5)[1]; };
  function link(g, s, p0, p1, sagU, sagL, n) {
    var up = [], lo = [], i, c = g.ctx;
    for (i = 0; i <= n; i++) { var u = i / n, a = T.linkPt(p0, p1, u, sagU), b = T.linkPt(p0, p1, u, sagL); up.push([s * a[0], a[1]]); lo.push([s * b[0], b[1]]); }
    // web bracing: verticals and single-triangulation diagonals
    if (g.px > 2.2) { c.beginPath(); for (i = 1; i < n; i++) { c.moveTo(up[i][0], up[i][1]); c.lineTo(lo[i][0], lo[i][1]); if (i < n - 1) { c.moveTo(i % 2 ? up[i][0] : lo[i][0], i % 2 ? up[i][1] : lo[i][1]); c.lineTo(i % 2 ? lo[i + 1][0] : up[i + 1][0], i % 2 ? lo[i + 1][1] : up[i + 1][1]); } } g.paint({ stroke: INK, lwWorld: 0.3, minLw: 0.8 }); g.paint({ stroke: C.choc, lwWorld: 0.2, minLw: 0.5 }); }
    K.bar(g, lo, 0.6, C.choc); K.bar(g, up, 0.6, C.choc);
    if (g.px > 16) { var pts = []; for (i = 0; i < n; i++) for (var k = 0; k < 6; k++) { var f = k / 6; pts.push(up[i][0] + (up[i + 1][0] - up[i][0]) * f, up[i][1] + (up[i + 1][1] - up[i][1]) * f + 0.2, lo[i][0] + (lo[i + 1][0] - lo[i][0]) * f, lo[i][1] + (lo[i + 1][1] - lo[i][1]) * f - 0.2); } g.dots(pts, 0.035, C.chocHi); }
    if (g.px > 22) { c.beginPath(); for (i = 0; i < n; i++) for (k = 0; k < 14; k++) { f = k / 14; var x = up[i][0] + (up[i + 1][0] - up[i][0]) * f, y = up[i][1] + (up[i + 1][1] - up[i][1]) * f + 0.3; c.moveTo(x, y); c.lineTo(x, y + 0.14); } g.paint({ stroke: C.chocSh, lw: 'hair' }); }   // inspection ladder rungs
  }
  T.rodXs = []; for (var ra = 57.3; ra < 133; ra += 5.49) T.rodXs.push(ra);

  [-1, 1].forEach(function (s) {
    var nm = s < 0 ? 'N' : 'S';
    S.back({ z: -50, name: 'chain ' + nm, bbox: s < 0 ? [-162, -3, -44, 48] : [44, -3, 164, 48] }, function (g) {
      // land tie behind the abutment tower down to the anchorage
      K.bar(g, T.mp(s, [[A[0], A[1]], [146, 9.0], [s > 0 ? 160.5 : 159, -2.4]]), 0.5, C.chocSh);
      // suspension rods with their screw couplings
      T.rodXs.forEach(function (a) { var y1 = T.chainLow(a), y0 = T.roadY(s * a) - 1.0; if (y1 - y0 < 0.4) return; g.line(s * a, y0, s * a, y1, { stroke: INK, lwWorld: 0.2, minLw: 1 }); g.line(s * a, y0, s * a, y1, { stroke: C.choc, lwWorld: 0.12, minLw: 0.5 }); if (g.px > 8 && y1 - y0 > 3) g.rect(s * a - 0.14, (y0 + y1) / 2 + 1, 0.28, 0.6, { fill: C.chocHi, stroke: INK, lw: 'hair' }); });
      link(g, s, Cc, B, 1.2, 5.2, 16); link(g, s, B, A, 0.5, 2.6, 8);
      [A, B, Cc].forEach(function (p) { g.circle(s * p[0], p[1], 0.62, { fill: C.chocSh, stroke: INK, lw: 'obj' }); g.circle(s * p[0], p[1], 0.3, { fill: C.bright, stroke: INK, lw: 'fine' }); });
      // pigeons in the lattice
      if (g.px > 12) [62, 71, 88, 117].forEach(function (a, i) { K.bird(g, s * a, T.chainLow(a) + 0.45, 0.35, { color: '#8a8f99', rate: 0.0001, phase: i }); });
    });
    S.back({ z: -48, name: 'parapet+lamps ' + nm, bbox: s < 0 ? [-135, 7, -51, 16] : [51, 7, 135, 16] }, function (g) {
      var a, c = g.ctx, a0 = 51.82, a1 = 134.11, n = 30, i, top = [], bot = [];
      for (i = 0; i <= n; i++) { a = a0 + (a1 - a0) * i / n; top.push([s * a, T.roadY(s * a) + 1.2]); bot.push([s * a, T.roadY(s * a) + 0.12]); }
      // longitudinal girder under the footway edge and the kerb
      for (i = 0; i <= n; i++) bot[i][2] = 0;
      g.poly(T.mx(s, [a0, 8.2, a1, 7.8, a1, 7.2, a0, 7.6]), { fill: C.chocSh, stroke: INK, lw: 'fine' });
      if (g.px > 4) { c.beginPath(); for (a = a0; a < a1; a += 1.35) { var y = T.roadY(s * a); c.moveTo(s * a, y + 0.12); c.lineTo(s * (a + 1.35), y + 1.2); c.moveTo(s * a, y + 1.2); c.lineTo(s * (a + 1.35), y + 0.12); } g.paint({ stroke: C.choc, lw: 'fine' }); }
      if (g.px > 7) { c.beginPath(); for (a = a0; a < a1; a += 2.7) { y = T.roadY(s * a); c.moveTo(s * a, y); c.lineTo(s * a, y + 1.3); } g.paint({ stroke: C.chocSh, lw: 1.6 }); }
      if (g.px > 18) for (a = a0 + 1.35; a < a1; a += 2.7) g.circle(s * a, T.roadY(s * a) + 0.66, 0.16, { fill: C.chocHi, stroke: INK, lw: 'hair' });      // shield roundels
      g.polyline(top, { stroke: INK, lwWorld: 0.16, minLw: 1.2 }); g.polyline(top, { stroke: C.choc, lwWorld: 0.1, minLw: 0.6 }); g.polyline(bot.map(function (p) { return [p[0], p[1]]; }), { stroke: C.chocSh, lwWorld: 0.12, minLw: 0.8 });
      // footway kerb and paving beyond the carriageway
      g.polyline(bot.map(function (p) { return [p[0], p[1] - 0.06]; }), { stroke: '#8d8a84', lwWorld: 0.1, minLw: 0.6 });
      // gas lamp standards
      [59, 75.5, 92, 108.5, 125].forEach(function (la) { var y0 = T.roadY(s * la); g.rect(s * la - 0.07, y0, 0.14, 5.1, { fill: C.chocSh, stroke: INK, lw: 'fine' }); g.rect(s * la - 0.2, y0, 0.4, 0.7, { fill: C.chocSh, stroke: INK, lw: 'fine' }); g.line(s * la - 0.45, y0 + 4.6, s * la + 0.45, y0 + 4.6, { stroke: INK, lw: 'obj' }); });
      // gas and water mains clipped under the footway (north); the hydraulic mains run here on the south side
      if (s < 0 && g.px > 6) { K.pipe(g, T.mp(s, [[a0 + 0.5, 7.42], [a1 - 0.5, 7.02]]), 0.12, { color: '#3c4a44', flanges: g.px > 14, every: 5.49 }); K.pipe(g, T.mp(s, [[a0 + 0.5, 7.2], [a1 - 0.5, 6.8]]), 0.1, { color: '#4b5560' }); }
    });
    /* turrets and steel skeleton of the main tower, stairs, lift shaft (BACK) */
    S.back({ z: -46, name: 'turrets ' + nm, bbox: s < 0 ? [-51.5, 1, -31, 66] : [31, 1, 51.5, 66] }, function (g) {
      [[T.TW0 + 0.8, 1], [T.TW1 - 0.8, -1]].forEach(function (tu) {
        var a = tu[0], w = 3.4, x = T.xl(s, a - w / 2, w), c = g.ctx, y;
        K.ashlar(g, x, T.ROAD, w, 46.5, { color: C.granite, course: 0.62, len: 1.2, seed: 21 + a });
        g.rect(x, T.ROAD, w, 46.5, { stroke: INK, lw: 'obj' }); g.rect(x + (s * tu[1] > 0 ? 0 : w * 0.72), T.ROAD, w * 0.28, 46.5, { fill: '#000', alpha: 0.13 });
        [T.F1, T.F2, T.F3, 51.5].forEach(function (yy) { g.rect(x - 0.15, yy - 0.3, w + 0.3, 0.45, { fill: C.portland, stroke: INK, lw: 'fine' }); });
        if (g.px > 6) for (y = 12; y < 52; y += 4.2) g.rect(x + w / 2 - 0.12, y, 0.24, 1.3, { fill: '#39414d', stroke: INK, lw: 'hair' });
        // ogee stone cap and finial
        g.path(function (c2) { c2.moveTo(x - 0.2, 55.5); c2.bezierCurveTo(x + 0.2, 57.5, x + w / 2 - 0.5, 58.5, x + w / 2, 61.2); c2.bezierCurveTo(x + w / 2 + 0.5, 58.5, x + w - 0.2, 57.5, x + w + 0.2, 55.5); c2.closePath(); }, { fill: C.portland, stroke: INK, lw: 'obj' });
        g.shadePoly([x + w / 2, 61.2, x + w + 0.2, 55.5, x + w * 0.62, 55.5], 0.14);
        g.line(x + w / 2, 61.2, x + w / 2, 62.2, { stroke: INK, lw: 'obj' }); g.circle(x + w / 2, 62.0, 0.16, { fill: C.brass, stroke: INK, lw: 'hair' });
      });
    });
    T.drawShaft = function (g, s) {
      var la = T.LIFTA - T.LIFTW / 2 - 0.2, lw = T.LIFTW + 0.4, c = g.ctx, y, top = T.F4 - 0.6, x0 = T.xl(s, la, lw);
      // the shaft: an open steel lattice enclosure, so the back wall of the tower shows dimly through it
      T.rect(g, s, la, T.ROAD, lw, top - T.ROAD, { fill: '#8f8571', stroke: INK, lw: 'fine' });
      T.rect(g, s, la, T.ROAD, lw, top - T.ROAD, { fill: '#000', alpha: 0.18 });
      T.rect(g, s, la + lw, T.ROAD, 0.45, top - T.ROAD, { fill: '#3b3833', stroke: INK, lw: 'hair' });      // counterweight slot
      if (g.px > 5) {
        g.push(); g.clipRect(x0, T.ROAD, lw, top - T.ROAD);
        c.beginPath(); var d = 0.55; for (y = T.ROAD - lw; y < top; y += d) { c.moveTo(x0, y); c.lineTo(x0 + lw, y + lw); c.moveTo(x0 + lw, y); c.lineTo(x0, y + lw); }
        g.paint({ stroke: '#5d564b', lw: 'fine' }); g.pop();
        c.beginPath(); for (y = T.ROAD; y < top; y += 2.4) { c.moveTo(x0, y); c.lineTo(x0 + lw, y); } g.paint({ stroke: '#3d3a34', lw: 'fine' });   // angle frames
        // guide rails (timber faced, on steel brackets) and the second car's guides far behind, lighter
        g.rect(x0 + 0.05, T.ROAD, 0.1, top - T.ROAD, { fill: '#8a6a44', stroke: INK, lw: 'hair' }); g.rect(x0 + lw - 0.15, T.ROAD, 0.1, top - T.ROAD, { fill: '#8a6a44', stroke: INK, lw: 'hair' });
        if (g.px > 14) { c.beginPath(); for (y = T.ROAD + 0.6; y < top; y += 1.2) { c.moveTo(x0, y); c.lineTo(x0 + 0.17, y); c.moveTo(x0 + lw, y); c.lineTo(x0 + lw - 0.17, y); } g.paint({ stroke: '#2b2f3a', lw: 'fine' }); }
        // counterweight chains running in the slot
        var cx = s > 0 ? x0 + lw + 0.22 : x0 - 0.22;
        if (g.px > 12) { c.beginPath(); for (y = T.ROAD; y < top; y += 0.16) { c.moveTo(cx - 0.04, y); c.lineTo(cx + 0.04, y + 0.08); } g.paint({ stroke: '#2b2a28', lw: 'fine' }); } else g.line(cx, T.ROAD, cx, top, { stroke: '#2b2a28', lw: 'fine' });
      }
      // landing gates (collapsible brass lattice) and a floor indicator over each landing
      if (g.px > 9) [T.ROAD, T.F1, T.F2, T.F3].forEach(function (yy) {
        var gy = yy, gh = 2.2; g.rect(x0 - 0.02, gy, lw + 0.04, 0.06, { fill: C.brass, stroke: INK, lw: 'hair' }); g.rect(x0 - 0.02, gy + gh, lw + 0.04, 0.06, { fill: C.brass, stroke: INK, lw: 'hair' });
        if (g.px > 16) { c.beginPath(); for (var q = 0; q <= 10; q++) { var gx = x0 + lw * q / 10; c.moveTo(gx, gy); c.lineTo(gx, gy + gh); if (q < 10) { c.moveTo(gx, gy + 0.1); c.lineTo(gx + lw / 10, gy + gh - 0.1); c.moveTo(gx + lw / 10, gy + 0.1); c.lineTo(gx, gy + gh - 0.1); } } g.paint({ stroke: '#a8873a', lw: 'hair' }); }
        g.circle(x0 + lw / 2, gy + gh + 0.38, 0.22, { fill: '#f1ead6', stroke: INK, lw: 'fine' }); g.circle(x0 + lw / 2, gy + gh + 0.38, 0.25, { stroke: C.brass, lw: 'fine' });
      });
    };
    S.back({ z: -38, name: 'tower steel ' + nm, bbox: s < 0 ? [-50, 8, -32, 50] : [32, 8, 50, 50] }, function (g) {
      var c = g.ctx, i, y, lit = T.lit();
      // wind bracing: flat bars in X in each storey panel between the columns
      [[19.2, T.F1 - 1.83], [T.F1, T.F2 - 1.83], [T.F2, T.F3 - 1.83]].forEach(function (p) { g.line(s * (T.COLR + 0.84), p[0], s * (T.COLL - 0.84), p[1], { stroke: C.choc, lwWorld: 0.22, minLw: 1, alpha: 0.75 }); g.line(s * (T.COLR + 0.84), p[1], s * (T.COLL - 0.84), p[0], { stroke: C.choc, lwWorld: 0.22, minLw: 1, alpha: 0.75 }); });
      // plate girders 6 ft deep under each landing
      [T.F1, T.F2, T.F3].forEach(function (yy) { K.plating(g, T.xl(s, T.COLR, T.COLL - T.COLR), yy - 0.35 - 1.83, T.COLL - T.COLR, 1.83, { color: C.choc, strake: 1.83, plate: 2.4, rivets: g.px > 14, outline: true }); });
      // octagonal riveted columns: the riverward one stands exposed in the recess, its stone coat broken away
      [T.COLR, T.COLL].forEach(function (a) {
        var x = T.xl(s, a - 0.84, 1.68);
        g.rect(x, T.ROAD + 1.6, 1.68, 45.9 - T.ROAD - 1.6, { fill: C.choc, stroke: INK, lw: 'obj' }); g.rect(x + 0.5, T.ROAD + 1.6, 0.68, 45.9 - T.ROAD - 1.6, C.chocHi); g.rect(x + 1.18, T.ROAD + 1.6, 0.5, 45.9 - T.ROAD - 1.6, C.chocSh);
        g.poly([x - 0.96, T.ROAD, x + 2.64, T.ROAD, x + 1.68, T.ROAD + 1.9, x, T.ROAD + 1.9], { fill: C.choc, stroke: INK, lw: 'obj' });
        if (g.px > 12) { var pts = []; for (y = T.ROAD + 2.2; y < 45.6; y += 0.45) pts.push(x + 0.5, y, x + 1.18, y); g.dots(pts, 0.03, C.chocSh); c.beginPath(); for (y = T.ROAD + 4; y < 45; y += 3.6) { c.moveTo(x, y); c.lineTo(x + 1.68, y); } g.paint({ stroke: INK, lw: 'hair' }); }
      });
      T.drawShaft(g, s);
      // dog-leg stair: iron strings, stone treads, half-landings
      var r = T.stairRoute(s);
      for (i = 2; i < r.length - 1; i++) { var p = r[i - 1], q = r[i]; if (i === r.length - 1) break; K.stairs(g, p[0], p[1], q[0], q[1], { color: '#8d8a84', thick: 0.18, rail: g.px > 6 ? { color: C.chocSh, h: 0.9, rails: 1, posts: 0.7 } : false }); g.rect(q[0] + (Math.abs(q[0]) > T.STA0 + 1 ? (s > 0 ? 0 : -0.75) : (s > 0 ? -0.75 : 0)), q[1] - 0.14, 0.75, 0.14, { fill: '#8d8a84', stroke: INK, lw: 'fine' }); }
      // doors in the portal wall: studded oak to the stairs; notice board
      K.door(g, T.xl(s, T.STA0 - 1.5, 1.1), T.ROAD, 1.1, 2.2, { type: 'plank', arch: true, color: 'oak' });
      if (g.px > 10) K.sign(g, T.xl(s, 39.6, 2.6), T.ROAD + 2.2, 2.6, 0.62, 'TO THE HIGH LEVEL FOOTWAYS · LIFT AND STAIRS · FREE', { color: '#f3efe2', text: '#27304a', size: 0.14 });
      if (g.px > 10) { for (i = 0; i < 3; i++) K.bucket(g, s * (38.4 + i * 0.4), T.ROAD + 1.2, { color: 'red', size: 0.28 }); g.line(s * 38.2, T.ROAD + 1.52, s * 39.5, T.ROAD + 1.52, { stroke: INK, lw: 'fine' }); }
    });
    /* roof: cresting, fleche, flag, attic truss, tank (BACK) */
    S.back({ z: -36, name: 'tower roof ' + nm, bbox: s < 0 ? [-51, 49, -31, 72] : [31, 49, 51, 72] }, function (g) {
      var cx = s * 41.15, c = g.ctx, a;
      // king-post trusses and the cast-iron water tank in the attic
      K.bar(g, T.mp(s, [[T.TW0 + 1.4, T.EAVES + 0.3], [T.TW1 - 1.4, T.EAVES + 0.3]]), 0.26, 'timberDark'); K.bar(g, [[cx, T.EAVES + 0.3], [cx, T.RIDGE - 0.6]], 0.22, 'timberDark');
      K.bar(g, T.mp(s, [[41.15, T.EAVES + 0.6], [37.2, 55.6]]), 0.16, 'timberDark'); K.bar(g, T.mp(s, [[41.15, T.EAVES + 0.6], [45.1, 55.6]]), 0.16, 'timberDark');
      K.tank(g, T.xl(s, 45.2, 2.0), T.F4, 2.0, 1.5, { level: 0.7, color: 'redOxide', bands: 2 });
      K.ladder(g, s * 36.6, T.F4, T.EAVES + 1.5, { color: 'iron' });
      // iron cresting along the ridge, fleche and flagstaff
      if (g.px > 4) { c.beginPath(); for (a = 37.9; a < 44.5; a += 0.5) { c.moveTo(s * a, T.RIDGE); c.lineTo(s * a, T.RIDGE + 0.7); c.moveTo(s * a - 0.18, T.RIDGE + 0.45); c.lineTo(s * a + 0.18, T.RIDGE + 0.45); } g.paint({ stroke: INK, lw: 'fine' }); }
      g.poly([cx - 0.75, T.RIDGE, cx + 0.75, T.RIDGE, cx + 0.45, T.RIDGE + 1.6, cx, T.FLECHE, cx - 0.45, T.RIDGE + 1.6], { fill: C.lead, stroke: INK, lw: 'obj' });
      g.shadePoly([cx, T.RIDGE, cx + 0.75, T.RIDGE, cx + 0.45, T.RIDGE + 1.6, cx, T.FLECHE], 0.18);
      // gabled dormers on the roof slope (beyond)
      [38.4, 43.9].forEach(function (da) { g.rect(s * da - 0.45, 54.3, 0.9, 1.3, { fill: C.portlandSh, stroke: INK, lw: 'hair' }); g.rect(s * da - 0.32, 54.4, 0.64, 1.05, { fill: T.lit() ? '#3a3f5a' : '#cfdde0', stroke: INK, lw: 'hair' }); g.line(s * da, 54.4, s * da, 55.45, { stroke: INK, lw: 'hair' }); g.shade(s * da - 0.45, 55.4, 0.9, 0.2, 0.25); });   // dormer lights in the far slope, seen from inside
    });
    /* chain-to-tie pin at the tower head: the chain's eyebars and the walkway tie's plates share one pin, about 30 in
       thick, carried on a nest of rollers between 3 in plates so the joint can creep (BACK, over the tower steel) */
    S.back({ z: -37, name: 'tie pin ' + nm, minPx: 6, bbox: s < 0 ? [-48.5, 44.6, -43.3, 47.4] : [43.3, 44.6, 48.5, 47.4] }, function (g) {
      var P = [s * Cc[0], Cc[1]], ch = Math.atan2(B[1] - Cc[1], (B[0] - Cc[0])), k, px = g.px;
      g.rect(P[0] - 1.5, 44.9, 3.0, 0.18, { fill: '#3b3f48', stroke: INK, lw: 'fine' }); g.rect(P[0] - 1.4, 45.36, 2.8, 0.1, { fill: '#3b3f48', stroke: INK, lw: 'hair' });
      for (k = 0; k < 9; k++) g.circle(P[0] - 1.2 + k * 0.3, 45.22, 0.12, { fill: C.bright, stroke: INK, lw: 'hair' });
      g.poly([P[0] - 1.1, 45.46, P[0] + 1.1, 45.46, P[0] + 0.5, P[1] - 0.3, P[0] - 0.5, P[1] - 0.3], { fill: '#5d646b', stroke: INK, lw: 'fine' });
      for (k = 0; k < 4; k++) { var o = (k - 1.5) * 0.14; K.bar(g, [[P[0] - Math.sin(ch) * o * s, P[1] + Math.cos(ch) * o], [P[0] + s * Math.cos(ch) * 2.0 - Math.sin(ch) * o * s, P[1] + Math.sin(ch) * 2.0 + Math.cos(ch) * o]], 0.5, k % 2 ? C.choc : C.chocHi, { hi: false }); }
      for (k = 0; k < 4; k++) { var oy = (k - 1.5) * 0.15; K.bar(g, [[P[0], P[1] + oy], [P[0] - s * 2.1, P[1] + oy]], 0.42, k % 2 ? C.chocSh : C.choc, { hi: false }); }
      g.circle(P[0], P[1], 0.4, { fill: '#39424e', stroke: INK, lw: 'obj' });
      g.poly([P[0] + 0.26, P[1], P[0] + 0.13, P[1] + 0.22, P[0] - 0.13, P[1] + 0.22, P[0] - 0.26, P[1], P[0] - 0.13, P[1] - 0.22, P[0] + 0.13, P[1] - 0.22], { fill: C.bright, stroke: INK, lw: 'fine' }); g.circle(P[0], P[1], 0.08, INK);
      // the oiler's can on the bedplate
      if (px > 20) { g.rect(P[0] + s * 1.1, 45.08, 0.16, 0.2, { fill: '#9a3a2c', stroke: INK, lw: 'hair' }); g.line(P[0] + s * 1.18, 45.28, P[0] + s * 1.4, 45.48, { stroke: INK, lw: 'fine' }); }
    });
    /* attic: steel roof trusses and purlins, flagstaff heel and halyard cleat, roof hatch, a pigeons' nest, the plumber (BACK) */
    S.back({ z: -35, name: 'attic ' + nm, minPx: 12, bbox: s < 0 ? [-50, 52, -32, 61] : [32, 52, 50, 61] }, function (g) {
      var c = g.ctx, k, cx = s * 41.15, px = g.px;
      function sl(a) { return a < 38.05 ? 52.6 + (a - 33.1) * (59.4 - 52.6) / (38.05 - 33.1) : a > 44.25 ? 52.6 + (49.2 - a) * (59.4 - 52.6) / (49.2 - 44.25) : 59.4; }
      var stl = '#4b3a33';
      // principal rafters and collar of a steel queen-rod truss (the king post is the old timber one)
      K.bar(g, T.mp(s, [[33.4, 52.55], [38.1, 59.2], [44.2, 59.2], [48.9, 52.55]]), 0.18, stl, { hi: false });
      K.bar(g, T.mp(s, [[35.7, 56.0], [46.6, 56.0]]), 0.14, stl, { hi: false });
      [[37.6, 52.55, 37.6, 56.0], [44.7, 52.55, 44.7, 56.0], [37.6, 52.55, 39.3, 56.0], [44.7, 52.55, 43.0, 56.0]].forEach(function (b) { g.line(s * b[0], b[1], s * b[2], b[3], { stroke: stl, lwWorld: 0.06, minLw: 1 }); });
      if (px > 20) { var gus = []; [[37.6, 56], [44.7, 56], [35.7, 56], [46.6, 56], [38.1, 59.2], [44.2, 59.2]].forEach(function (p) { g.circle(s * p[0], p[1], 0.14, { fill: stl, stroke: INK, lw: 'hair' }); gus.push(s * p[0] - 0.05, p[1], s * p[0] + 0.05, p[1]); }); g.dots(gus, 0.02, '#a8a29a'); }
      // purlins: rolled channels cut square, sitting on the rafters
      for (k = 0; k < 4; k++) { var u = (k + 0.5) / 4, pa = 33.4 + u * 4.7, pb = 48.9 - u * 4.7, py = 52.55 + u * 6.65; [pa, pb].forEach(function (a) { T.rect(g, s, a - 0.1, py + 0.08, 0.2, 0.24, { fill: '#3a2e29', stroke: INK, lw: 'hair' }); }); }
      [39.6, 41.15, 42.7].forEach(function (a) { T.rect(g, s, a - 0.1, 59.25, 0.2, 0.22, { fill: '#3a2e29', stroke: INK, lw: 'hair' }); });
      // boarding under the slates, seen between the rafters
      if (px > 24) { c.beginPath(); for (k = 0; k < 30; k++) { var t0 = k / 30, a0 = 33.6 + t0 * 4.4; c.moveTo(s * a0, sl(a0) - 0.12); c.lineTo(s * (a0 + 0.12), sl(a0) - 0.12 + 0.17); } g.paint({ stroke: '#8a7a5a', lw: 'hair' }); }
      // flagstaff heel: the pole comes down through the fleche to a cast-iron shoe on the collar; halyard belayed on a cleat
      g.rect(cx - 0.09, 56.1, 0.18, 3.5, { fill: '#c9b48a', stroke: INK, lw: 'fine' }); g.rect(cx - 0.18, 56.0, 0.36, 0.22, { fill: '#2b2f3a', stroke: INK, lw: 'hair' });
      g.rect(cx + s * 0.09, 57.6, s * 0.18, 0.06, { fill: C.brass, stroke: INK, lw: 'hair' }); g.line(cx + s * 0.18, 57.66, cx + s * 0.14, 59.6, { stroke: '#d9c9a0', lw: 'fine' });
      if (px > 20) { g.ellipse(cx + s * 0.25, 57.4, 0.12, 0.16, { stroke: '#d9c9a0', lw: 'fine' }); g.ellipse(cx + s * 0.25, 57.3, 0.1, 0.13, { stroke: '#d9c9a0', lw: 'hair' }); }
      // roof hatch at the top of a step ladder from the tie beam
      g.push().translate(s * 36.55, sl(36.55)).rotate(s * Math.atan2(6.8, 4.95)); g.rect(-0.45, -0.1, 0.9, 0.1, { fill: '#cfdde0', stroke: INK, lw: 'hair' }); g.rect(-0.45, -0.02, 0.9, 0.06, { fill: C.timber, stroke: INK, lw: 'hair' }); g.pop();
      K.ladder(g, s * 36.4, 52.43, sl(36.4) - 52.6, { color: 'timber', w: 0.38 });
      // a pigeons' nest on the tie beam in the eaves corner
      var nx = s * 47.6, ny = 52.45; g.ellipse(nx, ny + 0.05, 0.22, 0.07, { fill: '#8a7050', stroke: INK, lw: 'hair' });
      if (px > 20) { c.beginPath(); for (k = 0; k < 7; k++) { c.moveTo(nx - 0.24 + k * 0.07, ny + 0.02); c.lineTo(nx - 0.2 + k * 0.07, ny + 0.11); } g.paint({ stroke: '#5e4a34', lw: 'hair' }); g.ellipse(nx - 0.05, ny + 0.1, 0.035, 0.045, '#f2efe6'); g.ellipse(nx + 0.04, ny + 0.1, 0.035, 0.045, '#f2efe6'); }
      g.ellipse(nx + s * 0.35, ny + 0.2, 0.15, 0.09, { fill: '#8d939e', stroke: INK, lw: 'hair' }); g.circle(nx + s * 0.48, ny + 0.3, 0.055, { fill: '#8d939e', stroke: INK, lw: 'hair' }); g.poly([nx + s * 0.53, ny + 0.31, nx + s * 0.6, ny + 0.29, nx + s * 0.53, ny + 0.28], '#c98a6a');
      // the plumber's pitch: boards on the tie beam, a roll of milled lead, his firepot with the ladle and a dresser
      g.rect(s * 39.0 - (s < 0 ? 2.4 : 0), 52.43, 2.4, 0.06, { fill: C.timber, stroke: INK, lw: 'hair' });
      if (s < 0) { g.rect(-40.9, 52.49, 0.7, 0.24, { fill: C.lead, stroke: INK, lw: 'hair' }); g.ellipse(-40.2, 52.61, 0.04, 0.12, { fill: '#5d656c', stroke: INK, lw: 'hair' }); g.rect(-37.6, 52.49, 0.3, 0.32, { fill: '#2b2a30', stroke: INK, lw: 'hair' }); g.ellipse(-37.45, 52.83, 0.1, 0.03, '#e2502a'); g.line(-37.45, 52.86, -37.2, 53.1, { stroke: INK, lw: 'fine' }); }
    });
    S.mid({ z: 2, name: 'tower flag ' + nm, bbox: s < 0 ? [-45, 64, -36, 72] : [37, 64, 46, 72], minPx: 3 }, function (g) {
      K.flag(g, s * 41.15, 70.5, 3.2, 1.9, { colors: ['#f4f1e8'], pole: 5.6, wind: 1 });
      var w = 0.16 * sin(g.t * 2.2); g.rect(s * 41.15 + 0.1, 69.45 + w * 0.3, 3.0, 0.22, { fill: C.sigRed, alpha: 0.9 }); g.rect(s * 41.15 + 1.45, 68.65 + w, 0.26, 1.8, { fill: C.sigRed, alpha: 0.9 });   // red cross of the City flag
    });
    /* abutment tower turrets and chain saddle (BACK) */
    S.back({ z: -46, name: 'abut turrets ' + nm, bbox: s < 0 ? [-145, 8, -132, 30] : [132, 8, 145, 30] }, function (g) {
      [134.9, 142.5].forEach(function (a) { var x = T.xl(s, a - 1.1, 2.2); K.ashlar(g, x, 8.6, 2.2, 16.2, { color: C.granite, course: 0.55, len: 1.0, seed: 31 + a }); g.rect(x, 8.6, 2.2, 16.2, { stroke: INK, lw: 'obj' }); g.rect(x - 0.12, 24.3, 2.44, 0.4, { fill: C.portland, stroke: INK, lw: 'fine' }); g.poly([x - 0.1, 24.7, x + 1.1, 27.6, x + 2.3, 24.7], { fill: C.portland, stroke: INK, lw: 'obj' }); g.line(x + 1.1, 27.6, x + 1.1, 28.1, { stroke: INK, lw: 'obj' }); });
    });
    /* viaduct parapets, lamps and a few fixed street things (BACK) */
    S.back({ z: -48, name: 'approach parapet ' + nm, bbox: s < 0 ? [-276, 5, -143, 14] : [143, 3.5, 296, 14] }, function (g) {
      var a0 = 143.26, a1 = s > 0 ? 295 : 275, a, c = g.ctx;
      g.poly(T.mx(s, [a0, T.viaY(s, a0), a1, T.viaY(s, a1), a1, T.viaY(s, a1) + 1.15, a0, T.viaY(s, a0) + 1.15]), { fill: C.stock, stroke: INK, lw: 'obj' });
      g.poly(T.mx(s, [a0, T.viaY(s, a0) + 1.15, a1, T.viaY(s, a1) + 1.15, a1, T.viaY(s, a1) + 1.32, a0, T.viaY(s, a0) + 1.32]), { fill: C.portland, stroke: INK, lw: 'fine' });
      if (g.px > 7) { c.beginPath(); for (a = a0 + 3; a < a1; a += 3) { c.moveTo(s * a, T.viaY(s, a)); c.lineTo(s * a, T.viaY(s, a) + 1.15); } g.paint({ stroke: C.stockSh, lw: 'fine' }); }
      for (a = 152; a < a1 - 2; a += 20) { var y0 = T.viaY(s, a); g.rect(s * a - 0.06, y0, 0.12, 5.1, { fill: mixc(C.chocSh, '#a59a86', 0.45), stroke: mixc(INK, '#a59a86', 0.4), lw: 'hair' }); g.line(s * a - 0.45, y0 + 4.6, s * a + 0.45, y0 + 4.6, { stroke: mixc(INK, '#a59a86', 0.4), lw: 'fine' }); }   // r4: depth-tinted, they stand on the far parapet
      if (s > 0) { g.rrect(250, T.viaY(1, 250), 0.5, 1.5, 0.2, { fill: C.sigRed, stroke: INK, lw: 'fine' }); g.rect(249.95, T.viaY(1, 250) + 1.2, 0.6, 0.08, '#7d1711'); g.rect(212, T.viaY(1, 213), 2.4, 0.5, { fill: C.granite, stroke: INK, lw: 'fine' }); }   // pillar box, cabmen's trough
    });
  });

  /* ---- high-level walkway (east), ties (BACK), near-side rails (FRONT) ---- */
  T.wkBot = function (a) { return a <= T.WKC ? T.WK0 : T.WK0 - 2.7 * Math.pow((a - T.WKC) / (T.COLR - T.WKC), 1.8); };
  S.back({ z: -44, name: 'walkway', bbox: [-47, 39, 47, 51] }, function (g) {
    var c = g.ctx, a, s, i, lo = [], n = 40;
    // deck, roof and curved lower chord of the cantilevers
    for (i = -n; i <= n; i++) { a = T.COLR * i / n; lo.push([a, T.wkBot(Math.abs(a))]); }
    g.rect(-T.COLR, T.WKD, 2 * T.COLR, T.WK1 - T.WKD, { fill: mixc('#cdbf9c', '#59566a', S.state.night * 0 ) });
    g.rect(-T.COLR, T.WKD, 2 * T.COLR, 1.1, { fill: '#000', alpha: 0.08 }); g.rect(-T.COLR, T.WK1 - 0.8, 2 * T.COLR, 0.8, { fill: '#000', alpha: 0.12 });
    // far-side lattice: X panels 2.3 m wide
    if (g.px > 3) { c.beginPath(); for (a = -T.COLR; a < T.COLR - 0.1; a += 2.33) { c.moveTo(a, T.WKD); c.lineTo(a + 2.33, T.WK1); c.moveTo(a, T.WK1); c.lineTo(a + 2.33, T.WKD); c.moveTo(a, T.WKD); c.lineTo(a, T.WK1); } g.paint({ stroke: C.choc, lwWorld: 0.13, minLw: 0.7 }); }
    [-1, 1].forEach(function (s2) { for (i = 0; i < 7; i++) { var a0 = T.WKC + (T.COLR - T.WKC) * i / 7, a1 = T.WKC + (T.COLR - T.WKC) * (i + 1) / 7; g.line(s2 * a0, T.wkBot(a0), s2 * a1, T.WK0, { stroke: C.choc, lwWorld: 0.13, minLw: 0.7 }); g.line(s2 * a1, T.wkBot(a1), s2 * a1, T.WK0, { stroke: C.choc, lwWorld: 0.13, minLw: 0.7 }); } });
    K.bar(g, lo, 0.4, C.choc); K.bar(g, [[-T.COLR, T.WK0], [T.COLR, T.WK0]], 0.3, C.choc);
    g.rect(-T.COLR, T.WK1, 2 * T.COLR, 0.28, { fill: C.lead, stroke: INK, lw: 'obj' }); K.bar(g, [[-T.COLR, T.WK1 - 0.15], [T.COLR, T.WK1 - 0.15]], 0.34, C.choc);
    g.rect(-T.COLR, T.WKD - 0.12, 2 * T.COLR, 0.12, { fill: C.timber, stroke: INK, lw: 'fine' });
    // suspended span hung from the cantilever tips by links
    [-1, 1].forEach(function (s2) { g.line(s2 * T.WKC, T.WK0 - 0.2, s2 * T.WKC, T.WK1, { stroke: INK, lwWorld: 0.26, minLw: 1.2 }); g.circle(s2 * T.WKC, T.WK1 - 0.5, 0.3, { fill: C.bright, stroke: INK, lw: 'fine' }); g.circle(s2 * T.WKC, T.WK0 + 0.1, 0.24, { fill: C.bright, stroke: INK, lw: 'fine' }); });
    // the high-level tie: a stack of eight flat plates, pinned to the chains at each end
    g.rect(-45.9, 45.7, 91.8, 0.61, { fill: C.chocSh, stroke: INK, lw: 'obj' }); g.rect(-45.9, 46.1, 91.8, 0.1, C.chocHi);
    if (g.px > 14) { c.beginPath(); for (i = 1; i < 8; i++) { c.moveTo(-45.9, 45.7 + i * 0.076); c.lineTo(45.9, 45.7 + i * 0.076); } g.paint({ stroke: '#241713', lw: 'hair' }); }
    // gas lamps under the roof
    [-27, -18, -9, 0, 9, 18, 27].forEach(function (x) { g.line(x, T.WK1, x, T.WK1 - 0.9, { stroke: INK, lw: 'fine' }); });
  });
  S.front({ z: 6, name: 'walkway near rail', bbox: [-36, 43, 36, 50], minPx: 3 }, function (g) {
    [[T.TW0, T.COLR], [-T.COLR, -T.TW0]].forEach(function () {});
    g.line(-T.TW0, T.WKD + 1.1, T.TW0, T.WKD + 1.1, { stroke: C.chocSh, lwWorld: 0.07, minLw: 0.8 });
    if (g.px > 8) { var c = g.ctx, a; c.beginPath(); for (a = -T.TW0; a <= T.TW0; a += 2.33) { c.moveTo(a, T.WKD); c.lineTo(a, T.WKD + 1.1); } g.paint({ stroke: C.chocSh, lw: 'fine' }); }
  });

  /* ---- hydraulic mains: 2 x 6 in pressure (red oxide) + 7 in return (grey). Static pipes, moving dashes close up ---- */
  T.MAIN = [[162, 1.9], [150, 1.9], [150, 3.0], [146, 3.0], [144.6, 7.3], [143, 7.4], [52, 7.4], [44.8, 7.4], [44.8, 42.95], [0.6, 42.95], [0.6, 42.2], [-0.6, 42.2], [-0.6, 42.95], [-44.8, 42.95], [-44.8, 7.6], [-38, 7.6]];
  S.back({ z: -47, name: 'mains south span', bbox: [51, 6.6, 145, 8], minPx: 2.5 }, function (g) {
    K.pipe(g, [[143.2, 7.42], [52, 7.42]], 0.19, { color: C.press, flanges: g.px > 9, every: 5.49 }); K.pipe(g, [[143.2, 7.16], [52, 7.16]], 0.22, { color: C.ret, flanges: g.px > 9, every: 5.49 });
    if (g.px > 10) T.rodXs.forEach(function (a) { g.line(a, 7.0, a, 7.9, { stroke: INK, lw: 'fine' }); });
  });
  S.back({ z: -34, name: 'mains towers+walkway', bbox: [-46, 7, 46, 44], minPx: 2.5 }, function (g) {
    var fl = g.px > 9;
    K.pipe(g, [[38.3, 7.4], [38.3, 42.95], [0.6, 42.95], [0.6, 42.2], [-0.6, 42.2], [-0.6, 42.95], [-38.3, 42.95], [-38.3, 7.6]], 0.19, { color: C.press, flanges: fl, every: 2.7 });
    K.pipe(g, [[38.75, 7.2], [38.75, 42.7], [-38.75, 42.7], [-38.75, 7.4]], 0.22, { color: C.ret, flanges: fl, every: 2.7 });
    if (g.px > 14) for (var y = 10; y < 42; y += 3) { g.rect(38.05, y, 0.95, 0.12, { fill: C.chocSh, stroke: INK, lw: 'hair' }); g.rect(-39.0, y, 0.95, 0.12, { fill: C.chocSh, stroke: INK, lw: 'hair' }); }
  });
  S.mid({ z: 3, name: 'mains flow', minPx: 14, bbox: [-46, 6.5, 146, 44] }, function (g) {
    var v = 0.25 + 2.8 * S.state.demand;
    K.pipeFlow(g, [[143.2, 7.42], [52, 7.42], [38.3, 7.42], [38.3, 42.95], [0.6, 42.95], [0.6, 42.2], [-0.6, 42.2], [-0.6, 42.95], [-38.3, 42.95], [-38.3, 7.6]], { speed: v, color: '#f2c9b8', size: 0.07 });
    K.pipeFlow(g, [[-38.75, 7.4], [-38.75, 42.7], [38.75, 42.7], [38.75, 7.16], [143.2, 7.16]], { speed: v, color: '#c9d3dc', size: 0.07 });
  });

  /* smoke plumes (round 3): a few flat-toned puffs with one shadow tone each, stretched and drifting downwind,
     instead of stacks of translucent circles. Puffs live in a small ring buffer, emitted at the source's current place. */
  T.plume = function (o) {
    var band = o.band || 'fx';
    S.draw(band, { z: o.z == null ? 2 : o.z, name: o.name || 'plume', bbox: o.bbox || false, minPx: o.minPx || 0 }, function (g, t) {
      if (o.on && !o.on(t)) return;
      var src = o.at ? o.at(t) : [o.x, o.y], w = o.wind ? o.wind(t) : 1.2, life = o.life || 10, rate = o.rate || 1, n = Math.ceil(life * rate), k0 = Math.floor(t * rate), k;
      var col = typeof o.color === 'function' ? o.color(t) : o.color || '#77767a', sh = XS.col.shade(col, -0.22), base = o.alpha || 0.8, vx = o.vel ? o.vel[0] : 0, vy = o.vel ? o.vel[1] : 1.2;
      for (k = n; k >= 0; k--) {        // oldest first
        var id = k0 - k, a = t - id / rate; if (a < 0 || a > life) continue;
        var r = XS.hash(id, 5), f = a / life, sz = (o.size || 0.8) + (o.grow || 2) * a;
        var x = src[0] + vx * a + w * (a < 2.5 ? 0.2 * a * a : a - 1.25) + (r - 0.5) * sz * 0.6, y = src[1] + vy * (1 - Math.exp(-0.18 * a)) / 0.18 + (XS.hash(id, 6) - 0.5) * sz * 0.4;
        var al = base * (f < 0.6 ? Math.min(1, a * 3) : 1 - (f - 0.6) / 0.4), rx = sz * (1.2 + 1.1 * f + r * 0.25), ry = sz * (0.78 - 0.25 * f);
        if (!g.vis(x - rx, y - ry, x + rx, y + ry)) continue;
        g.ellipse(x + sz * 0.12, y - sz * 0.14, rx, ry, { fill: sh, alpha: al });
        g.ellipse(x, y, rx * 0.94, ry * 0.9, { fill: col, alpha: al });
      }
    });
  };
  /* period fittings (round 3): a deal locker-cupboard with plank doors and turnbuttons, and a rail of coat pegs */
  T.cupboard = function (g, x, y, w, h, o) {
    o = o || {}; var col = o.color || '#8a6a44', n = o.n || Math.max(1, Math.round(w / 0.5)), i;
    g.rect(x, y, w, h, { fill: col, stroke: INK, lw: 'fine' }); g.rect(x - 0.03, y + h - 0.06, w + 0.06, 0.08, { fill: XS.col.shade(col, -0.2), stroke: INK, lw: 'hair' });
    if (h * g.px < 10) return;
    for (i = 0; i < n; i++) { var dx = x + w * i / n; if (i) g.line(dx, y, dx, y + h - 0.06, { stroke: INK, lw: 'fine' }); if (g.px > 18) { var c = g.ctx; c.beginPath(); for (var p = 1; p < 3; p++) { c.moveTo(dx + w / n * p / 3, y + 0.05); c.lineTo(dx + w / n * p / 3, y + h - 0.1); } g.paint({ stroke: XS.col.shade(col, -0.15), lw: 'hair' }); g.rect(dx + w / n - 0.07, y + h * 0.55, 0.035, 0.09, '#2b2a30'); } if (g.px > 24) g.text(String(i + 1 + (o.first || 0)), dx + w / n / 2, y + h - 0.2, { size: 0.08, fill: '#efe6d0', minPx: 5 }); }
    g.shade(x + w - 0.06, y, 0.06, h, 0.2);
  };
  T.pegs = function (g, x, y, w, coats) {
    g.rect(x, y, w, 0.08, { fill: '#8a6a44', stroke: INK, lw: 'hair' }); var n = Math.max(2, Math.round(w / 0.35)), i;
    for (i = 0; i < n; i++) { var px = x + (i + 0.5) * w / n; g.line(px, y + 0.04, px + 0.04, y - 0.05, { stroke: '#3a2c20', lw: 'fine' }); var cc = coats && coats[i % coats.length]; if (cc) { g.poly([px - 0.13, y - 0.05, px + 0.13, y - 0.05, px + 0.17, y - 0.85, px - 0.17, y - 0.85], { fill: cc, stroke: INK, lw: 'hair' }); if (i % 3 === 0) g.rect(px - 0.11, y + 0.01, 0.22, 0.07, { fill: '#2b2a30' }); } }
  };
  /* ---- overlays (FX): night tint, fog, gas lamps ---- */
  T.lamps = [];     // [x, y, size, pool] — fixed at build time; other parts may push more before the first frame
  [-1, 1].forEach(function (s) {
    [59, 75.5, 92, 108.5, 125].forEach(function (a) { T.lamps.push([s * a, T.roadY(s * a) + 5.35, 0.3, 2.4]); });
    for (var a = 152; a < (s > 0 ? 293 : 273); a += 20) T.lamps.push([s * a, T.viaY(s, a) + 5.35, 0.3, 2.4]);
    var r = T.stairRoute(s); for (var i = 3; i < r.length - 1; i += 2) T.lamps.push([r[i][0] + s * 0.6, r[i][1] + 2.0, 0.12, 1.4]);
    T.lamps.push([s * 41, T.ROAD + 6.5, 0.26, 2], [s * 138.7, 13.6, 0.26, 2]);
  });
  [-27, -18, -9, 0, 9, 18, 27].forEach(function (x) { T.lamps.push([x, T.WK1 - 1.05, 0.16, 3]); });
  /* the cut-open rooms stay gas-lit at night: only the outside (sky, river, banks, deck tops) takes the night tint */
  T.inside = [[-47.4, T.WK0 - 0.45, 94.8, T.WK1 - T.WK0 + 0.45]];
  [-1, 1].forEach(function (s) {
    function ar(a0, y0, a1, y1) { T.inside.push([s > 0 ? a0 : -a1, y0, a1 - a0, y1 - y0]); }
    ar(30.48, -9.6, 51.82, 8.3); ar(T.TW0, T.ROAD, T.TW1, T.EAVES); ar(134.11, -2.0, 143.26, 26.0);
    for (var n = 1; n <= 10; n++) { var A = T.arch(s, n); ar(A.a0, A.floor - 0.3, A.a1, A.crown); }
  });
  S.fx({ z: 0, name: 'night+fog', bbox: false }, function (g) {
    var n = S.state.night, f = S.state.fog, v = g.view, c = g.ctx, i, r, I = T.inside;
    if (n > 0.01) {
      c.beginPath(); c.rect(v.x0 - 1, v.y0 - 1, v.x1 - v.x0 + 2, v.y1 - v.y0 + 2);
      for (i = 0; i < I.length; i++) { r = I[i]; c.rect(r[0], r[1], r[2], r[3]); }
      c.globalAlpha = 0.5 * n; c.fillStyle = '#10142e'; c.fill('evenodd');
      c.beginPath(); for (i = 0; i < I.length; i++) { r = I[i]; c.rect(r[0], r[1], r[2], r[3]); }
      c.globalAlpha = 0.13 * n; c.fillStyle = '#4a3010'; c.fill();                  // warm gaslight: about 85 % brightness
      c.globalAlpha = 1;
    }
    if (f > 0.01) g.rect(v.x0 - 1, v.y0 - 1, v.x1 - v.x0 + 2, v.y1 - v.y0 + 2, { fill: '#d9d2a8', alpha: 0.12 * f });     // a light veil only: the section stays crisp
  });
  /* the fog itself lies BEHIND the cut (under band, after the far banks and before the shipping): a flat pale-yellow
     bank with a slowly heaving top that swallows the warehouses and the Lower Pool */
  S.under({ z: -60, name: 'fog bank', bbox: false }, function (g, t) {
    var f = S.state.fog; if (f < 0.01) return;
    var v = g.view, c = g.ctx, x, a = Math.max(v.x0 - 2, -275), b = Math.min(v.x1 + 2, 295), st = Math.max(2, 6 / g.px), n = S.state.night, col = XS.col.mix('#ddd5ad', '#3a3d52', n);
    c.beginPath(); c.moveTo(a, -12);
    for (x = a; x <= b + st; x += st) c.lineTo(x, 22 + 7 * f + 2.2 * Math.sin(x * 0.031 + t * 0.05) + 1.3 * Math.sin(x * 0.087 - t * 0.08));
    c.lineTo(b + st, -12); c.closePath(); g.paint({ fill: col, alpha: 0.62 * f });
    if (g.px > 3) { c.beginPath(); c.moveTo(a, -12); for (x = a; x <= b + st; x += st) c.lineTo(x, 12 + 4 * f + 1.5 * Math.sin(x * 0.05 - t * 0.06)); c.lineTo(b + st, -12); c.closePath(); g.paint({ fill: col, alpha: 0.4 * f }); }
    // r4: a London particular also swallows the tower tops: a veil from about 38 m, thickest above 45 m
    c.beginPath(); c.moveTo(a, 95); for (x = a; x <= b + st; x += st) c.lineTo(x, 44 + 1.8 * Math.sin(x * 0.04 + t * 0.03)); c.lineTo(b + st, 95); c.closePath(); g.paint({ fill: col, alpha: 0.35 * f });
    c.beginPath(); c.moveTo(a, 95); for (x = a; x <= b + st; x += st) c.lineTo(x, 38 + 1.5 * Math.sin(x * 0.06 - t * 0.04)); c.lineTo(b + st, 95); c.closePath(); g.paint({ fill: col, alpha: 0.15 * f });
  });
  /* round 4: an indoor gas pendant: ceiling rose, chain and gas pipe, a fishtail burner (no mantle in 1894) in an
     open-mouthed glass globe with a brass gallery. top = ceiling y. Drawn to scale so it no longer reads as a map pin. */
  T.gasPendant = function (g, x, y, on, top) {
    var px = g.px, gc = on ? '#ffe3a0' : '#dfe6e4';
    if (px < 6) { g.line(x, top, x, y + 0.12, { stroke: INK, lw: 'hair' }); g.circle(x, y, 0.09, { fill: gc, stroke: INK, lw: 'hair' }); return; }
    g.ellipse(x, top - 0.03, 0.12, 0.05, { fill: '#e6dfcf', stroke: INK, lw: 'hair' });                      // rose
    g.line(x, top - 0.04, x, y + 0.2, { stroke: '#7a6a3a', lwWorld: 0.025, minLw: 0.8 });                     // gas drop pipe
    if (px > 30) { var c = g.ctx, yy; c.beginPath(); for (yy = top - 0.1; yy > y + 0.25; yy -= 0.07) { c.moveTo(x + 0.045, yy); c.lineTo(x + 0.045, yy - 0.04); } g.paint({ stroke: '#5a4a2a', lw: 'hair' }); }   // chain beside it
    g.rect(x - 0.035, y + 0.12, 0.07, 0.1, { fill: C.brass, stroke: INK, lw: 'hair' });                       // cock
    g.line(x - 0.12, y + 0.17, x + 0.12, y + 0.17, { stroke: C.brass, lwWorld: 0.02, minLw: 0.7 });           // cock key
    g.rect(x - 0.1, y + 0.06, 0.2, 0.05, { fill: C.brass, stroke: INK, lw: 'hair' });                         // gallery
    g.path(function (c2) { c2.moveTo(x - 0.09, y + 0.06); c2.bezierCurveTo(x - 0.2, y - 0.02, x - 0.17, y - 0.17, x - 0.08, y - 0.2); c2.lineTo(x + 0.08, y - 0.2); c2.bezierCurveTo(x + 0.17, y - 0.17, x + 0.2, y - 0.02, x + 0.09, y + 0.06); c2.closePath(); },
      { fill: gc, stroke: INK, lw: 'fine', alpha: 0.9 });                                                    // tulip globe, open below
    if (on) { g.ellipse(x, y - 0.03, 0.06, 0.035, '#fff6d6'); g.ellipse(x, y - 0.03, 0.035, 0.02, '#ffb84a'); }   // fishtail flame
    else if (px > 20) g.rect(x - 0.012, y - 0.08, 0.024, 0.1, '#7a6a3a');                                       // burner
  };
  /* round 4: a cork lifebuoy to scale (stroke in metres): red ring, four white quarter bands, grab-line festoons, hung on a peg by its line */
  T.lifebuoy = function (g, x, y, r) {
    r = r || 0.36; var w = r * 0.34, k, a, px = g.px;
    g.line(x, y + r + 0.22, x, y + r - w * 0.3, { stroke: '#cdb88a', lwWorld: 0.025, minLw: 0.7 }); g.rect(x - 0.04, y + r + 0.18, 0.08, 0.08, { fill: C.timber, stroke: INK, lw: 'hair' });   // peg and hanging line
    g.circle(x, y, r, { stroke: '#c2281f', lwWorld: w });
    for (k = 0; k < 4; k++) { a = k * Math.PI / 2 + Math.PI / 4; g.arc(x, y, r, a - 0.28, a + 0.28, { stroke: '#f3efe2', lwWorld: w, cap: 'butt' }); }
    g.circle(x, y, r + w / 2, { stroke: INK, lw: 'fine' }); g.circle(x, y, r - w / 2, { stroke: INK, lw: 'fine' });
    if (px > 25) { for (k = 0; k < 4; k++) { a = k * Math.PI / 2 + Math.PI / 4; var a0 = a + 0.28, a1 = a + Math.PI / 2 - 0.28, am = (a0 + a1) / 2, rr = r + w * 0.75;
      g.path(function (c) { c.moveTo(x + (r + w * 0.45) * Math.cos(a0), y + (r + w * 0.45) * Math.sin(a0)); c.quadraticCurveTo(x + (rr + 0.05) * Math.cos(am), y + (rr + 0.05) * Math.sin(am), x + (r + w * 0.45) * Math.cos(a1), y + (r + w * 0.45) * Math.sin(a1)); }, { stroke: '#cdb88a', lwWorld: 0.02, minLw: 0.6 }); } }
    if (px > 40) g.text('T.B.', x, y - r, { size: w * 0.55, fill: '#f3efe2', minPx: 5 });
  };
  S.fx({ z: 5, name: 'gas lamps', bbox: false, minPx: 2.2 }, function (g) {
    var L = T.lamps, on = S.state.night > 0.35, i, l, tt = S.actionRunning('night') ? S.actionTime('night') : 99;
    for (i = 0; i < L.length; i++) { l = L[i]; if (!g.vis(l[0] - l[3], l[1] - l[3], l[0] + l[3], l[1] + l[3])) continue; if (l[2] * g.px < 1.4 && !on) continue; var lon = on && tt > (T.lampT && T.lampT[i] != null ? T.lampT[i] : 2 + Math.abs(Math.abs(l[0]) - 140) * 0.09); if (l[4] != null) T.gasPendant(g, l[0], l[1], lon, l[4]); else K.lamp(g, l[0], l[1], { type: l[2] > 0.25 ? 'lantern' : 'gas', size: l[2], on: lon, pool: 0 }); if (lon && g.px > 18) { if (l[2] > 0.25) g.ellipse(l[0], l[1] - 5.3, 1.6, 0.12, { fill: '#ffcf7a', alpha: 0.25 }); } }
  });
});
