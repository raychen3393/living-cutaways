/* HMS VICTORY part: rig-detail.js (R3) — close-zoom level of detail for the rig, drawn only above 40 px/m:
   tops with rim, rail, lubber's hole, trestle- and crosstrees, futtock shrouds with their deadeyes; topmast crosstrees;
   yardarm blocks, lifts, studding-sail booms with their irons; clewlines, buntlines and bolt ropes on the topsails;
   upper deadeyes and lanyards of the lower shrouds; and three more topmen at work. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, MA = V.MAST, INK = P.INK, C = V.C, LOD = 40;
  function block(g, x, y, s) { g.rrect(x - 0.09 * s, y - 0.13 * s, 0.18 * s, 0.26 * s, 0.06 * s, { fill: '#7a5a3a', stroke: INK, lw: 'hair' }); if (g.px > 70) g.circle(x, y, 0.04 * s, P.IRON); }
  function deadeye(g, x, y, r) { g.circle(x, y, r, { fill: P.BLACK, stroke: INK, lw: 'hair' }); if (g.px > 60) g.dots([x - r * 0.4, y + r * 0.2, x + r * 0.4, y + r * 0.2, x, y - r * 0.4], r * 0.16, '#6a6e78'); }

  /* ---- tops and crosstrees (static, behind the lower masts) ---- */
  /* tops are drawn in MID just above the sails (z 1.3) so the canvas does not wash them out */
  S.mid({ z: 1.3, name: 'rig detail: tops', bbox: [-2, 17, 58, 48] }, function (g) {
    ['fore', 'main', 'mizzen'].forEach(function (k) {
      var m = MA[k], x = V.mastX(m, m.top), a = x - m.topL * 0.4, b = x + m.topL * 0.6, y = m.top, c = g.ctx, i;
      if (!g.vis(a - 3, y - 3, b + 3, m.th + 1)) return;
      if (g.px < LOD) { g.rect(a, y - 0.12, m.topL, 0.12, { fill: P.BLACK, stroke: INK, lw: 'obj' }); g.rect(a + 0.3, y - 0.32, m.topL - 0.6, 0.2, { fill: P.OAKS, stroke: INK, lw: 'fine' }); if (g.px > 7) { g.line(a, y, a, y + 1.05, { stroke: INK, lw: 'fine' }); g.line(a, y + 1.05, a + 0.9, y + 1.05, { stroke: INK, lw: 'fine' }); } return; }
      g.rect(a, y - 0.12, m.topL, 0.12, { fill: P.BLACK, stroke: INK, lw: 'obj' });
      /* trestletrees + crosstree ends under the platform, bolsters, the lubber's hole either side of the mast */
      g.rect(a + 0.15, y - 0.5, m.topL - 0.3, 0.2, { fill: P.OAKS, stroke: INK, lw: 'fine' });
      [0.12, 0.38, 0.66, 0.88].forEach(function (u) { g.rect(a + u * m.topL - 0.11, y - 0.52, 0.22, 0.24, { fill: P.POCHE, stroke: INK, lw: 'hair' }); });
      g.rect(x - 0.75, y - 0.13, 1.5, 0.14, { fill: '#cbb98f', stroke: INK, lw: 'hair' });          /* the lubber's hole: light shows through the gap */
      g.rect(x - 0.75, y - 0.13, 0.12, 0.14, P.BLACK); g.rect(x + 0.63, y - 0.13, 0.12, 0.14, P.BLACK);
      /* rim and the rail with stanchions at the after edge; netting */
      g.rect(a - 0.06, y - 0.16, 0.16, 0.24, { fill: P.BLACK, stroke: INK, lw: 'fine' }); g.rect(b - 0.1, y - 0.16, 0.16, 0.24, { fill: P.BLACK, stroke: INK, lw: 'fine' });
      g.rect(a - 0.02, y, 0.07, 1.05, { fill: P.BLACK }); g.rect(a + 0.85, y, 0.06, 1.05, { fill: P.BLACK }); g.rect(a - 0.04, y + 1.0, 1.0, 0.07, { fill: P.BLACK, stroke: INK, lw: 'hair' });
      c.beginPath(); for (i = 1; i < 6; i++) { c.moveTo(a + i * 0.15, y); c.lineTo(a + i * 0.15, y + 1.0); c.moveTo(a, y + i * 0.17); c.lineTo(a + 0.88, y + i * 0.17); } g.paint({ stroke: '#5a5040', lw: 'hair' });
      /* futtock shrouds: from deadeyes in the rim down to the futtock stave on the lower shrouds, with ratlines */
      var fy = y - 2.3, fa = [a + 0.05, a + 0.3, a + 0.55], fb = [b - 0.05, b - 0.3, b - 0.55];
      c.beginPath(); fa.forEach(function (q, j) { c.moveTo(q, y - 0.05); c.lineTo(x - 0.45 - j * 0.05, fy); }); fb.forEach(function (q, j) { c.moveTo(q, y - 0.05); c.lineTo(x + 0.45 + j * 0.05, fy); }); g.paint({ stroke: P.TAR, lw: 'fine' });
      c.beginPath(); for (i = 1; i < 6; i++) { var u = i / 6, yy = y - 0.05 - u * 2.25; c.moveTo(fa[0] + (x - 0.45 - fa[0]) * u, yy); c.lineTo(fa[2] + (x - 0.55 - fa[2]) * u, yy); c.moveTo(fb[0] + (x + 0.45 - fb[0]) * u, yy); c.lineTo(fb[2] + (x + 0.55 - fb[2]) * u, yy); } g.paint({ stroke: P.TAR, lw: 'hair' });
      g.rect(x - 0.75, fy - 0.05, 1.5, 0.1, { fill: P.BLACK, stroke: INK, lw: 'hair' });   /* futtock stave */
      fa.concat(fb).forEach(function (q) { deadeye(g, q, y + 0.12, 0.07); });
      /* topmast crosstrees and trestletrees, the little top of the topgallant shrouds */
      var xh = V.mastX(m, m.xt) + 0.55, xt = m.xt;
      g.rect(xh - 1.0, xt - 0.3, 2.3, 0.14, { fill: P.OAKS, stroke: INK, lw: 'fine' }); [-0.9, -0.2, 0.55, 1.15].forEach(function (d) { g.rect(xh + d - 0.07, xt - 0.32, 0.14, 0.18, { fill: P.POCHE, stroke: INK, lw: 'hair' }); });
      c.beginPath(); for (i = 0; i < 3; i++) { c.moveTo(xh - 0.95 + i * 0.25, xt); c.lineTo(xh + 0.2, m.th - 0.4); c.moveTo(xh + 1.2 - i * 0.25, xt); c.lineTo(xh + 0.5, m.th - 0.4); } g.paint({ stroke: P.TAR, lw: 'hair' });
      /* lift and tie blocks at the mastheads */
      block(g, V.mastX(m, m.cap) - 0.35, m.cap - 0.35, 1); block(g, V.mastX(m, m.cap) + 0.65, m.cap - 0.35, 1); block(g, xh - 0.4, m.th - 0.5, 0.8); block(g, xh + 0.8, m.th - 0.5, 0.8);
    });
  });
  S.back({ z: 3, name: 'rig detail: deadeyes', minPx: LOD }, function (g) {
    /* upper deadeyes and lanyards of the lower shrouds, showing above the hammock nettings */
    V.SHR.forEach(function (s) {
      var n = s[1], u1 = (s[3] - s[7]) / (s[3] - s[6]), i, c = g.ctx;
      for (i = 0; i < n; i++) { var xe = s[4] + s[5] * i, x = s[2] + (xe - s[2]) * u1, y = s[7] + 0.4;
        deadeye(g, x, y + 0.02, 0.13);
        c.beginPath(); c.moveTo(x - 0.07, y - 0.08); c.lineTo(x - 0.06, s[7]); c.moveTo(x, y - 0.1); c.lineTo(x, s[7]); c.moveTo(x + 0.07, y - 0.08); c.lineTo(x + 0.06, s[7]); g.paint({ stroke: P.HEMP, lw: 'fine' });
        g.rect(x - 0.03, y + 0.12, 0.06, 0.18, P.TAR); }
    });
  });

  /* ---- yards: blocks, lifts, studding-sail booms and irons; sail gear on the topsails (dynamic, follows reef/brace) ---- */
  var YK = ['main', 'fore', 'mainTop', 'foreTop', 'mizTop', 'mainTg', 'foreTg', 'cro'];
  S.mid({ z: 1.4, name: 'rig detail: yards', minPx: LOD, bbox: [-12, 16, 64, 58] }, function (g, t) {
    var st = S.state, c = g.ctx;
    YK.forEach(function (key) {
      var Y = V.YARD[key], dyn = /Top$/.test(key), y = dyn ? V.topY(key) : Y.y, cx = V.rigX(Y.m, y), h = Y.len / 2, d = Y.d, m = MA[Y.m];
      if (!g.vis(cx - h - 2, y - 6, cx + h + 2, y + 2)) return;
      var b = V.braceOn(g, Y.m);
      /* studding-sail booms lying on top of the yard, run in, with the boom irons at the yardarm */
      if (key !== 'cro' && !/Tg$/.test(key)) [-1, 1].forEach(function (sd) { var x0 = cx + sd * h * 0.42, x1 = cx + sd * (h + 0.9); g.line(x0, y + d * 0.55, x1, y + d * 0.55, { stroke: INK, lwWorld: d * 0.42, minLw: 1.6, cap: 'round' }); g.line(x0, y + d * 0.55, x1, y + d * 0.55, { stroke: P.MAST, lwWorld: d * 0.3, minLw: 1, cap: 'round' }); [cx + sd * h * 0.98, cx + sd * h * 0.55].forEach(function (ix) { g.rect(ix - 0.04, y + d * 0.2, 0.08, d * 0.62, { fill: P.IRON }); }); });
      /* yardarm sheet and lift blocks, quarter blocks */
      [-1, 1].forEach(function (sd) { block(g, cx + sd * (h - 0.15), y - d * 0.7, 0.9); block(g, cx + sd * h * 0.25, y - d * 0.75, 0.8); });
      if (b) g.pop();
      /* topsails: clewlines from the clews to the quarter blocks, three buntlines down the face, bolt rope on the leeches */
      if (dyn && st.drop < 0.5) {
        var fy = Y.foot, fx = V.rigX(Y.m, fy), fw = Y.fw / 2, belly = 1.4 + 0.15 * Math.sin(t * Math.PI * 2 / 5 + cx), k = b ? S.state.brace : 1;
        var X = function (xx) { return b ? V.rigX('main', 30) + 0.3 + (xx - V.rigX('main', 30) - 0.3) * k : xx; };
        c.beginPath(); c.moveTo(X(fx - fw + belly * 0.2), fy); c.lineTo(X(cx - h * 0.25), y - d); c.moveTo(X(fx + fw + belly * 0.5), fy); c.lineTo(X(cx + h * 0.25), y - d);
        [-0.33, 0, 0.33].forEach(function (u) { c.moveTo(X(cx + u * h * 1.4), y - d * 0.5); c.quadraticCurveTo(X(cx + u * h * 1.4 + belly * 0.7), (y + fy) / 2, X(fx + u * fw * 1.4 + belly * 0.4), fy + 0.6); });
        g.paint({ stroke: '#8f7a52', lw: 'fine' });
        c.beginPath(); c.moveTo(X(cx - h), y - 0.2); c.quadraticCurveTo(X(cx - h + belly * 0.55), (y + fy) / 2, X(fx - fw + belly * 0.2), fy); c.moveTo(X(cx + h), y - 0.2); c.quadraticCurveTo(X(cx + h + belly * 1.2), (y + fy) / 2, X(fx + fw + belly * 0.5), fy); g.paint({ stroke: P.HEMP, lwWorld: 0.05, minLw: 1.4 });
        [-1, 1].forEach(function (sd) { var qx = sd < 0 ? fx - fw + belly * 0.2 : fx + fw + belly * 0.5; g.circle(X(qx), fy, 0.09, { fill: P.IRON, stroke: INK, lw: 'hair' }); });
      }
    });
  });

  /* ---- three more topmen at work ---- */
  var mm = MA.main, fm = MA.fore;
  S.person({ role: 'Main topman', note: 'Slushing the main topmast with tallow from a bucket so the parrel and the yard slide freely when they reef.', costume: C.sailor({ sleeves: 'short' }), at: [V.mastX(mm, mm.top) + 0.78, mm.top], facing: -1, pose: 'reach', carry: 'bucket', minPx: 18 });
  S.person({ role: 'Boy, main crosstrees', note: 'Sent up to the crosstrees to learn to hold on with one hand. Sixteen years old, 44 m above the sea.', costume: C.boy(), at: [V.mastX(mm, mm.xt) + 1.4, mm.xt + 0.02], facing: -1, pose: 'sit', scale: 0.9, minPx: 18 });
  S.person({ role: 'Fore topman', note: 'Passing a gasket round the furled fore topgallant studding sail in the top.', costume: C.sailor({ hat: 'bandana' }), at: [V.mastX(fm, fm.top) + 1.2, fm.top], facing: -1, pose: 'haul', minPx: 18 });
});
