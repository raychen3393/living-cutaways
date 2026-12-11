/* HMS VICTORY part: rig.js — masts, tops, yards, sails, standing rigging, bowsprit, flags, stern lanterns, people aloft (Z38).
   Lower masts and bowsprit stand on the centreline and are drawn whole in FRONT; topmasts, sails and stays in BACK;
   the three topsails with their yards are dynamic (MID, low z) so they can breathe, be reefed (A6) and lowered (A2). */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, INK = P.INK, TAU = Math.PI * 2, dy = V.dy, MA = V.MAST;
  var SAIL = P.CANVAS, SAILS = P.CANVASS;

  /* ---- yard table (2.7): drawn (foreshortened) lengths ---- */
  V.YARD = {
    main: { m: 'main', y: 23.2, len: 15.6, d: 0.55, foot: 10.7, fw: 16.6 }, mainTop: { m: 'main', y: 41.6, len: 11.2, d: 0.36, foot: 24.2, fw: 15.4, bands: 4 }, mainTg: { m: 'main', y: 52.4, len: 7.4, d: 0.22, foot: 42.2, fw: 11.0 }, mainRoy: { m: 'main', y: 55.0, len: 4.9, d: 0.15 },
    fore: { m: 'fore', y: 20.6, len: 13.7, d: 0.5, foot: 10.6, fw: 14.6 }, foreTop: { m: 'fore', y: 37.4, len: 9.9, d: 0.33, foot: 21.6, fw: 13.5, bands: 2 }, foreTg: { m: 'fore', y: 47.6, len: 6.5, d: 0.2, foot: 38.0, fw: 9.7 },
    cro: { m: 'mizzen', y: 17.9, len: 11.0, d: 0.36 }, mizTop: { m: 'mizzen', y: 31.6, len: 7.8, d: 0.26, foot: 18.6, fw: 10.8, bands: 2 }, mizTg: { m: 'mizzen', y: 39.4, len: 5.2, d: 0.16 }
  };
  function mx(m, y) { return V.mastX(MA[m], y) + (y > MA[m].cap ? 0.55 : 0) + (y > MA[m].th ? 0.3 : 0); }
  V.rigX = mx;
  function yard(g, Y, yy, o) {
    o = o || {}; var y = yy == null ? Y.y : yy, cx = mx(Y.m, y), h = Y.len / 2, d = Y.d;
    g.poly([cx - h, y - d * 0.25, cx - h * 0.3, y - d / 2, cx + h * 0.3, y - d / 2, cx + h, y - d * 0.25, cx + h, y + d * 0.25, cx + h * 0.3, y + d / 2, cx - h * 0.3, y + d / 2, cx - h, y + d * 0.25], { fill: P.BLACK, stroke: INK, lw: 'fine' });
    if (g.px > 9) { g.line(cx - h * 0.95, y + d * 0.12, cx + h * 0.95, y + d * 0.12, { stroke: '#4c4f58', lw: 'hair' }); g.path(function (c) { var i, n = 6; for (i = 0; i < n; i++) { var a = cx - h + i * Y.len / n; c.moveTo(a, y - d * 0.3); c.quadraticCurveTo(a + Y.len / n / 2, y - d * 0.3 - 0.9, a + Y.len / n, y - d * 0.3); } }, { stroke: P.TAR, lw: 'hair' }); }   /* foot-ropes on stirrups */
    if (o.furled) { g.path(function (c) { c.moveTo(cx - h * 0.9, y + d * 0.3); c.quadraticCurveTo(cx, y + d * 0.3 + Y.d * 1.6, cx + h * 0.9, y + d * 0.3); c.closePath(); }, { fill: SAIL, stroke: INK, lw: 'fine' }); if (g.px > 12) for (var i = 1; i < 8; i++) g.line(cx - h * 0.9 + i * h * 0.225, y + d * 0.3, cx - h * 0.9 + i * h * 0.225, y + d * 0.3 + Y.d * 0.9, { stroke: SAILS, lw: 'fine' }); }
  }
  /* a square sail set between its yard and the yard below; reef = metres of sail gathered at the head */
  function squareSail(g, Y, yy, t, reef, flog) {
    var y = (yy == null ? Y.y : yy) - 0.2, cx = mx(Y.m, y), hw = Y.len / 2, fy = Y.foot, fx = mx(Y.m, fy), fw = Y.fw / 2, belly = 1.4 + 0.15 * Math.sin(t * TAU / 5 + cx) + (flog || 0) * 0.4 * Math.sin(t * 9 + cx), c = g.ctx;
    function shape() { c.beginPath(); c.moveTo(cx - hw, y); c.lineTo(cx + hw, y); c.quadraticCurveTo(cx + hw + belly * 1.2, (y + fy) / 2, fx + fw + belly * 0.5, fy); c.quadraticCurveTo(fx + belly * 0.4, fy + 1.3, fx - fw + belly * 0.2, fy); c.quadraticCurveTo(cx - hw + belly * 0.55, (y + fy) / 2, cx - hw, y); c.closePath(); }
    g.alpha(0.93); shape(); g.paint({ fill: SAIL }); g.alpha(1);
    /* R3 (performance): no clip path; the lee-side shadow follows the leech and the foot directly */
    c.beginPath(); c.moveTo(cx + hw * 0.35, y); c.lineTo(cx + hw, y); c.quadraticCurveTo(cx + hw + belly * 1.2, (y + fy) / 2, fx + fw + belly * 0.5, fy); c.quadraticCurveTo(fx + fw * 0.75 + belly * 0.45, fy + 0.62, fx + fw * 0.45 + belly * 0.4, fy + 0.98); c.closePath(); g.paint({ fill: SAILS, alpha: 0.45 });
    if (g.px > 6) { var n = Math.round(Y.len / (g.px > 30 ? 0.31 : 1.24)), i; c.beginPath(); for (i = 1; i < n; i++) { var u = i / n, bx = belly * (0.2 + 0.5 * u); c.moveTo(cx - hw + u * Y.len, y); c.quadraticCurveTo(cx - hw + u * Y.len + bx, (y + fy) / 2, fx - fw + u * Y.fw + belly * 0.3, fy + 0.9); } g.paint({ stroke: SAILS, lw: 'hair' }); }
    var nb = Y.bands || 0, b; for (b = 1; b <= nb; b++) { var ry = y - b * 1.8, u2 = (y - ry) / (y - fy), w2 = hw + (fw - hw) * u2, off = belly * 1.1 * u2 * (1 - u2) * 2; if (b * 1.8 <= reef + 0.1) continue; g.line(mx(Y.m, ry) - w2 + off * 0.4, ry, mx(Y.m, ry) + w2 + off, ry, { stroke: '#a39878', lw: 'fine' });
      if (g.px > 24) { c.beginPath(); for (var rx = mx(Y.m, ry) - w2 + 0.5; rx < mx(Y.m, ry) + w2 + off; rx += 0.45) { c.moveTo(rx, ry); c.lineTo(rx + 0.05 * Math.sin(t * 2 + rx), ry - 0.45); } g.paint({ stroke: '#8f8468', lw: 'hair' }); } }
    shape(); g.paint({ stroke: INK, lw: g.px < 16 ? 'obj' : 'fine' });
    if (reef > 0.05) { g.path(function (cc) { cc.moveTo(cx - hw, y); cc.quadraticCurveTo(cx, y - 0.25 - reef * 0.3, cx + hw, y); cc.quadraticCurveTo(cx, y - reef * 0.55, cx - hw, y); }, { fill: SAIL, stroke: INK, lw: 'fine' }); }
  }
  /* ---- state for the dynamic yards ---- */
  S.state.reef = 0; S.state.drop = 0; S.state.flog = 0;
  V.topY = function (key) { var st = S.state, Y = V.YARD[key]; return Y.y - st.drop * (Y.y - MA[Y.m].cap - 0.6) - Math.min(2, st.reef * 2) + (st.reef > 1 ? (st.reef - 1) * 0.2 : 0); };

  /* ================= far rigging, topmasts, static sails (BACK) ================= */
  S.back({ z: -70, name: 'rig:topmasts' }, function (g) {
    ['fore', 'main', 'mizzen'].forEach(function (k) {
      var m = MA[k], x0 = V.mastX(m, m.top) + 0.55, xh = V.mastX(m, m.th) + 0.55, xt = xh + 0.3;
      g.poly([x0 - m.dT / 2, m.top - 0.4, x0 + m.dT / 2, m.top - 0.4, xh + m.dT * 0.36, m.th, xh - m.dT * 0.36, m.th], { fill: P.MAST, stroke: INK, lw: 'fine' }); g.poly([x0 + m.dT * 0.15, m.top - 0.4, x0 + m.dT / 2, m.top - 0.4, xh + m.dT * 0.36, m.th, xh + m.dT * 0.1, m.th], { fill: P.MASTS });
      g.poly([xt - m.dG / 2, m.xt - 0.6, xt + m.dG / 2, m.xt - 0.6, xt + m.dG * 0.3, m.truck, xt - m.dG * 0.3, m.truck], { fill: P.MAST, stroke: INK, lw: 'fine' });
      g.rect(xt - 0.22, m.truck, 0.44, 0.12, { fill: P.GILT, stroke: INK, lw: 'hair' });
      g.rect(xh - 0.9, m.xt - 0.08, 2.1, 0.16, { fill: P.BLACK, stroke: INK, lw: 'fine' }); g.rect(xh - 0.2, m.th - 0.15, 0.85, 0.3, { fill: P.BLACK, stroke: INK, lw: 'fine' });   /* crosstrees, topmast cap */
      if (g.px > 14) g.rect(x0 - 0.08, m.top + 0.3, 0.5, 0.12, { fill: P.IRON });   /* fid */
    });
  });
  S.back({ z: -60, name: 'rig:static sails' }, function (g) {
    var t = 0, c = g.ctx;
    squareSail(g, V.YARD.foreTg, null, t, 0);
    /* driver */
    g.poly([8.2, 17.0, -3.0, 25.0, -9.3, 12.75, 8.2, 11.85], { fill: SAIL, stroke: INK, lw: 'fine', alpha: 0.95 }); g.poly([-3.0, 25.0, -9.3, 12.75, -4.5, 12.5, -0.5, 23.2], { fill: SAILS, alpha: 0.4 });
    if (g.px > 6) { c.beginPath(); for (var i = 1; i < (g.px > 30 ? 28 : 9); i++) { var u = i / (g.px > 30 ? 28 : 9); c.moveTo(8.2 - u * 11.2, 17 + u * 8); c.lineTo(8.2 - u * 17.5, 11.85 + u * 0.9); } g.paint({ stroke: SAILS, lw: 'hair' }); }
    /* headsails */
    g.poly([79.5, 18.0, 51.2, 38.0, 60.5, 11.5], { fill: SAIL, stroke: INK, lw: 'fine', alpha: 0.9 }); g.poly([70.0, 13.6, 50.8, 36.0, 57.5, 10.6], { fill: SAIL, stroke: INK, lw: 'fine', alpha: 0.92 }); g.poly([70.0, 13.6, 60.4, 24.8, 61.5, 12.0], { fill: SAILS, alpha: 0.35 });
    if (g.px > 6) { c.beginPath(); for (var j = 1; j < 8; j++) { var v = j / 8; c.moveTo(79.5 - v * 28.3, 18 + v * 20); c.lineTo(79.5 - v * 19, 18 - v * 6.5); c.moveTo(70 - v * 19.2, 13.6 + v * 22.4); c.lineTo(70 - v * 12.5, 13.6 - v * 3); } g.paint({ stroke: SAILS, lw: 'hair' }); }
    /* furled staysails on their stays */
    g.poly([31.6, 40.1, 46.4, 26.5, 36.6, 26.9], { fill: SAIL, stroke: INK, lw: g.px < 16 ? 'obj' : 'fine', alpha: 0.92 }); g.poly([31.6, 40.1, 36.6, 26.9, 34.6, 27.2, 31.0, 38.0], { fill: SAILS, alpha: 0.35 });
    if (g.px > 6) { c.beginPath(); for (var q = 1; q < 7; q++) { var w = q / 7; c.moveTo(31.6 + w * 14.8, 40.1 - w * 13.6); c.lineTo(36.6 + w * 1.2, 26.9 + w * 0.1); } g.paint({ stroke: SAILS, lw: 'hair' }); }
    /* mizzen staysail stowed: a furled sausage lashed along its stay */
    g.path(function (cc) { cc.moveTo(12.0, 18.2); cc.quadraticCurveTo(16.5, 16.3, 21.5, 13.4); cc.lineTo(21.2, 12.95); cc.quadraticCurveTo(16.2, 15.7, 11.8, 17.8); cc.closePath(); }, { fill: SAIL, stroke: INK, lw: 'fine' });
    if (g.px > 10) for (var q2 = 0; q2 < 8; q2++) { var w2 = q2 / 7, sx = 12.4 + w2 * 8.6, sy = 18.0 - w2 * 4.65; g.line(sx, sy + 0.12, sx - 0.12, sy - 0.25, { stroke: P.HEMP, lw: 'hair' }); }
  });
  S.back({ z: -55, name: 'rig:yards+spars' }, function (g) {
    var Y = V.YARD; yard(g, Y.fore); yard(g, Y.cro); yard(g, Y.foreTg); yard(g, Y.mizTg, null, { furled: 1 });
    /* courses: drawn dynamic (set in ROUTINE, clewed up in the brails at quarters and when hove to) */
    [].forEach(function (y) { var cx = mx(y.m, y.y), n = 6, i, w = y.len / n; for (i = 0; i < n; i++) { var a = cx - y.len / 2 + i * w, dp = 1.4 + 1.1 * Math.sin((i + 0.5) / n * Math.PI); g.path(function (c) { c.moveTo(a, y.y - 0.2); c.quadraticCurveTo(a + w * 0.1, y.y - dp, a + w / 2, y.y - dp); c.quadraticCurveTo(a + w * 0.9, y.y - dp, a + w, y.y - 0.2); c.closePath(); }, { fill: SAIL, stroke: INK, lw: 'fine' }); if (g.px > 10) { g.line(a + w * 0.35, y.y - 0.25, a + w * 0.4, y.y - dp * 0.9, { stroke: SAILS, lw: 'hair' }); g.line(a + w * 0.65, y.y - 0.25, a + w * 0.6, y.y - dp * 0.9, { stroke: SAILS, lw: 'hair' }); } } });
    /* gaff and driver boom */
    K.bar(g, [[8.2, 17.0], [-3.0, 25.0]], 0.28, P.BLACK, { hi: false }); K.bar(g, [[8.3, 11.6], [-9.5, 12.6]], 0.34, P.MAST);
    if (g.px > 8) { g.line(-3.0, 25.0, MA.mizzen.x - 0.5, 23.3, { stroke: P.TAR, lw: 'fine' }); g.line(-9.3, 12.7, -4.2, 11.0, { stroke: P.HEMP, lw: 'fine' }); g.line(-9.3, 12.7, MA.mizzen.x - 0.4, 19.6, { stroke: P.TAR, lw: 'hair' }); }
    /* tops */
    ['fore', 'main', 'mizzen'].forEach(function (k) { var m = MA[k], x = V.mastX(m, m.top), a = x - m.topL * 0.4, b = x + m.topL * 0.6; g.rect(a, m.top - 0.12, m.topL, 0.12, { fill: P.BLACK, stroke: INK, lw: 'obj' }); g.rect(a + 0.3, m.top - 0.32, m.topL - 0.6, 0.2, { fill: P.OAKS, stroke: INK, lw: 'fine' });
      if (g.px > 7) { g.line(a, m.top, a, m.top + 1.05, { stroke: INK, lw: 'fine' }); g.line(a, m.top + 1.05, a + 0.9, m.top + 1.05, { stroke: INK, lw: 'fine' }); g.line(a, m.top - 0.12, x - 0.45, m.top - 2.3, { stroke: P.TAR, lw: 'fine' }); g.line(b, m.top - 0.12, x + 0.45, m.top - 2.3, { stroke: P.TAR, lw: 'fine' }); } });
  });
  /* ================= lower masts and bowsprit: whole, on the centreline (FRONT) ================= */
  V.BSP = [51.6, 4.95, 52.0, 4.15, 70.5, 13.42, 70.85, 14.18];
  S.back({ z: -6, name: 'rig:bowsprit inboard' }, function (g) {
    g.push(); g.clipRect(50, 3.5, 8.75, 6); var B = V.BSP;
    if (g.px < 45) { g.poly(B, { fill: P.MAST, stroke: INK, lw: 'fine' }); g.poly([51.8, 4.55, 52.0, 4.15, 70.5, 13.42, 70.68, 13.8], { fill: P.MASTS, alpha: 0.6 }); }
    else { g.poly(B, { fill: P.MAST, alpha: 0.16 }); g.line(B[0], B[1], B[6], B[7], { stroke: P.MASTS, lw: 'fine' }); g.line(B[2], B[3], B[4], B[5], { stroke: P.MASTS, lw: 'fine' }); g.line(51.8, 4.55, 70.68, 13.8, { stroke: P.MASTS, lw: 'hair', dash: [6, 5] }); }
    g.pop();
  });
  S.front({ z: 4, name: 'rig:lower masts' }, function (g) {
    ['fore', 'main', 'mizzen'].forEach(function (k) {
      var m = MA[k], xa = V.mastX(m, m.heel), xb = V.mastX(m, m.top), xc = V.mastX(m, m.cap), r0 = m.d / 2, r1 = m.d * 0.375, y;
      g.poly([xa - r0, m.heel, xa + r0, m.heel, V.mastX(m, 8) + r0, 8, xb + r1, m.top, xc + r1 * 0.85, m.cap, xc - r1 * 0.85, m.cap, xb - r1, m.top, V.mastX(m, 8) - r0, 8], { fill: P.MAST, stroke: INK, lw: 'obj' });
      g.poly([xa + r0 * 0.35, m.heel, xa + r0, m.heel, V.mastX(m, 8) + r0, 8, xb + r1, m.top, xc + r1 * 0.85, m.cap, xc + r1 * 0.3, m.cap, xb + r1 * 0.35, m.top, V.mastX(m, 8) + r0 * 0.35, 8], { fill: P.MASTS, alpha: 0.7 });
      if (g.px > 6) { var c = g.ctx; c.beginPath(); for (y = m.heel + 1.2; y < m.top - 0.5; y += 1.6) { var xx = V.mastX(m, y), rr = y < 8 ? r0 : r0 + (r1 - r0) * (y - 8) / (m.top - 8); c.moveTo(xx - rr, y); c.lineTo(xx + rr, y); } g.paint({ stroke: '#8f6f25', lwWorld: 0.09, minLw: 0.7 }); }
      if (g.px > 20) g.line(V.mastX(m, m.heel + 1) - r0 * 0.45, m.heel + 1, xb - r1 * 0.45, m.top, { stroke: P.MASTS, lw: 'hair' });   /* the fish of a made mast */
      g.rect(xc - 0.25, m.cap - 0.14, 1.25, 0.3, { fill: P.BLACK, stroke: INK, lw: 'fine' });   /* cap */
      g.rect(xa - 0.12, m.heel - 0.18, 0.24, 0.2, { fill: P.MASTS, stroke: INK, lw: 'hair' });    /* heel tenon */
      /* canvas mast coats on the weather decks */
      if (g.px > 10) [['QD', k !== 'fore'], ['FC', k === 'fore'], ['POOP', k === 'mizzen']].forEach(function (q) { if (!q[1]) return; var yy = dy(q[0], m.x), xm = V.mastX(m, yy); g.poly([xm - r0 - 0.16, yy, xm + r0 + 0.16, yy, xm + r0, yy + 0.3, xm - r0, yy + 0.3], { fill: P.CANVAS, stroke: INK, lw: 'hair' }); });
    });
    /* bowsprit, jib-boom, flying jib-boom, dolphin striker, spritsail yard */
    /* R3: solid only outboard of the stem head; the inboard part is drawn in BACK behind the sick berth people */
    g.push(); g.clipRect(58.75, 0, 30, 20); g.poly(V.BSP, { fill: P.MAST, stroke: INK, lw: 'obj' }); g.poly([51.8, 4.55, 52.0, 4.15, 70.5, 13.42, 70.68, 13.8], { fill: P.MASTS, alpha: 0.7 }); g.pop();
    K.bar(g, [[67.0, 12.55], [80.6, 18.85]], 0.34, P.MAST); K.bar(g, [[78.4, 18.1], [85.0, 21.0]], 0.2, P.MAST);
    g.rect(70.45, 13.3, 0.5, 1.0, { fill: P.BLACK, stroke: INK, lw: 'fine' }); g.line(70.7, 13.3, 70.9, 10.3, { stroke: P.BLACK, lwWorld: 0.16 });
    if (g.px > 7) { var i; for (i = 0; i < 9; i++) g.line(60.0 + i * 0.1, 8.25 + i * 0.05, 60.3 + i * 0.07, 5.2, { stroke: P.HEMP, lw: 1.2 });   /* gammoning */
      g.line(70.9, 10.3, 80.6, 18.7, { stroke: P.TAR, lw: 'fine' }); g.line(70.9, 10.3, 85.0, 20.9, { stroke: P.TAR, lw: 'hair' }); g.line(70.9, 10.3, 60.2, 2.6, { stroke: P.TAR, lw: 'fine' });
      [[66.0, 11.1], [64.2, 10.2], [62.6, 9.4]].forEach(function (b, j) { g.line(b[0], b[1], 60.0 + j * 0.25, 2.2 + j * 0.3, { stroke: P.TAR, lwWorld: 0.045, minLw: 0.7 }); }); }
    g.poly([64.4, 11.18, 68.8, 11.18, 68.9, 10.98, 64.3, 10.98], { fill: P.BLACK, stroke: INK, lw: 'fine' }); g.path(function (cc) { cc.moveTo(64.6, 10.98); cc.quadraticCurveTo(66.6, 10.45, 68.6, 10.98); cc.closePath(); }, { fill: SAIL, stroke: INK, lw: 'hair' });
    if (g.px > 8) { g.line(66.6, 11.18, 66.75, 11.95, { stroke: P.TAR, lw: 'fine' }); }
    for (var w = 0; w < 4 && g.px > 12; w++) { var u = 0.2 + w * 0.2; g.line(53 + u * 17 - 0.3, 5.0 + u * 8.9 - 0.42 + 0.9, 53 + u * 17 + 0.25, 5.0 + u * 8.9 - 0.42 - 0.02, { stroke: '#8f6f25', lwWorld: 0.09 }); }
  });
  /* ================= standing rigging on the near side (FRONT, thin) ================= */
  var SHR = [   /* [mast key, n, hounds x, hounds y, x of first deadeye, pitch, channel y, rail y where the near set is cut off] */
    ['main', 11, 25.0, 25.0, 24.3, -0.70, 7.3, 9.05], ['fore', 10, 50.0, 22.4, 49.3, -0.70, 7.4, 9.1], ['mizzen', 7, 8.2, 19.6, 8.0, -0.60, 9.6, 10.75]
  ];
  V.SHR = SHR;
  V.shroudPt = function (k, y, which) { var s = SHR[k === 'main' ? 0 : k === 'fore' ? 1 : 2], i = which == null ? Math.floor(s[1] / 2) : which, xe = s[4] + s[5] * i, u = (s[3] - y) / (s[3] - s[6]); return [s[2] + (xe - s[2]) * u, y]; };
  S.front({ z: 6, name: 'rig:shrouds' }, function (g) {
    var c = g.ctx;
    SHR.forEach(function (s) {
      var i, y, n = s[1], u1 = (s[3] - s[7]) / (s[3] - s[6]);
      c.beginPath(); for (i = 0; i < n; i++) { var xe = s[4] + s[5] * i; c.moveTo(s[2], s[3]); c.lineTo(s[2] + (xe - s[2]) * u1, s[7] + 0.4); } g.paint({ stroke: P.TAR, lw: g.px > 20 ? 1.6 : 1, alpha: 0.9 });
      if (g.px > 9) { c.beginPath(); for (y = s[7] + 1.3; y < s[3] - 1.2; y += 0.38) { var u = (s[3] - y) / (s[3] - s[6]); c.moveTo(s[2] + (s[4] - s[2]) * u, y); c.lineTo(s[2] + (s[4] + s[5] * (n - 1) - s[2]) * u, y); } g.paint({ stroke: P.TAR, lw: 'hair', alpha: 0.75 }); }
      /* (the deadeyes and channels lie outboard, below the nettings, out of sight) */
    });
    /* topmast shrouds from the rim of each top to the crosstrees */
    [['main', 6], ['fore', 6], ['mizzen', 4]].forEach(function (q) { var m = MA[q[0]], x = V.mastX(m, m.top), a = x - m.topL * 0.4 + 0.15, i, y; c.beginPath(); for (i = 0; i < q[1]; i++) { c.moveTo(a + i * 0.35, m.top); c.lineTo(V.mastX(m, m.xt) + 0.5, m.xt); } g.paint({ stroke: P.TAR, lw: 1, alpha: 0.85 });
      if (g.px > 12) { c.beginPath(); for (y = m.top + 0.6; y < m.xt - 1.5; y += 0.38) { var u = (y - m.top) / (m.xt - m.top), xr = V.mastX(m, m.xt) + 0.5; c.moveTo(a + (xr - a) * u, y); c.lineTo(a + (q[1] - 1) * 0.35 + (xr - a - (q[1] - 1) * 0.35) * u, y); } g.paint({ stroke: P.TAR, lw: 'hair', alpha: 0.7 }); } });
  });
  V.STAYS = [  /* x0,y0,x1,y1,dia */
    [24.7, 25.6, 55.9, 8.3, 0.14], [24.7, 26.1, 55.9, 8.8, 0.1], [50.0, 22.9, 64.8, 10.9, 0.12], [8.3, 20.1, 24.6, 11.6, 0.09], [25.4, 46.0, 50.2, 23.0, 0.07], [50.4, 41.6, 70.5, 13.9, 0.07], [8.2, 35.2, 24.8, 25.6, 0.05],
    [25.7, 59.0, 50.6, 39.4, 0.04], [50.7, 54.0, 80.5, 18.8, 0.04], [50.7, 55.5, 85.0, 20.9, 0.035], [8.5, 44.5, 25.5, 43.8, 0.035],
    /* backstays */ [25.4, 46.0, 16.4, 9.05, 0.06], [25.7, 58.5, 15.8, 9.05, 0.045], [50.4, 41.6, 42.2, 9.1, 0.06], [50.7, 54.0, 41.6, 9.1, 0.045], [8.2, 35.2, 3.6, 10.75, 0.05], [8.5, 45.0, 3.2, 10.75, 0.035]
  ];
  S.back({ z: -50, name: 'rig:stays' }, function (g) {
    V.STAYS.forEach(function (s) { g.line(s[0], s[1], s[2], s[3], { stroke: P.TAR, lwWorld: s[4], minLw: s[4] > 0.08 ? 1.2 : 0.7 }); });
    if (g.px > 5) {   /* running rigging suggested: braces, lifts, halliards, sheets */
      var Y = V.YARD, c = g.ctx; c.beginPath();
      [[Y.fore, 27.4, 25.4, 22], [Y.cro, 23.5, 3, 11.2], [Y.foreTg, 54, 25.6, 44]].forEach(function (q) { var y = q[0], cx = mx(y.m, y.y); c.moveTo(cx - y.len / 2, y.y); c.lineTo(mx(y.m, q[1]), q[1]); c.lineTo(cx + y.len / 2, y.y); c.moveTo(cx - y.len / 2, y.y); c.lineTo(q[2], q[3]); });
      c.moveTo(60.5, 11.5); c.lineTo(54.5, 8.9); c.moveTo(57.5, 10.6); c.lineTo(53.5, 8.9); c.moveTo(21, dy('QD', 21)); c.lineTo(24.9, 41); g.paint({ stroke: P.HEMP, lw: 'hair', alpha: 0.8 });
    }
  });
  /* ================= dynamic: topsails and their yards (MID z 1), flags ================= */
  ['mainTop', 'foreTop', 'mizTop'].forEach(function (key) {
    var Y = V.YARD[key], m = MA[Y.m];
    S.mid({ z: 1, name: 'rig:' + key, bbox: [m.x - Y.fw / 2 - 4, Y.foot - 1, m.x + Y.fw / 2 + 4, Y.y + 1.5] }, function (g, t) {
      var st = S.state, y = V.topY(key), b = V.braceOn(g, Y.m);
      if (st.drop > 0.5) { var cx = mx(Y.m, y); g.path(function (c) { c.moveTo(cx - Y.len / 2, y); c.quadraticCurveTo(cx - Y.len / 4, y - 3.2 - 0.2 * Math.sin(t), cx, y - 0.9); c.quadraticCurveTo(cx + Y.len / 4, y - 3.4 + 0.2 * Math.sin(t * 1.3), cx + Y.len / 2, y); c.closePath(); }, { fill: SAIL, stroke: INK, lw: 'fine' }); }
      else squareSail(g, Y, y, t, Math.min(1, st.reef) * 1.8, st.flog);
      yard(g, Y, y);
      if (g.px > 5) { var cx2 = mx(Y.m, y); g.line(cx2 - Y.len / 2, y, mx(Y.m, m.th), m.th - 0.3, { stroke: P.HEMP, lw: 'hair' }); g.line(cx2 + Y.len / 2, y, mx(Y.m, m.th), m.th - 0.3, { stroke: P.HEMP, lw: 'hair' }); }
      if (b) g.pop();
    });
  });
  /* ---- bracing the main yards (A2 heaves to with the main topsail aback). In profile a yard braced an angle b from
     square shows sin(b) of its length: k = sin(b) / sin(30 deg) is 1 in ROUTINE, passes 0 (end-on) and goes negative
     (the lee arm and the belly swap sides) when braced aback. ---- */
  S.state.brace = 1;
  S.onUpdate(function (t, dt) { var st = S.state, ta = S.actionRunning('anchor') ? S.actionTime('anchor') : -1, k = ta >= 3 && ta < 82 ? -0.6 : 1; st.brace += XS.clamp(k - st.brace, -dt * 0.22, dt * 0.22); });
  var BPX = V.mastX(MA.main, 30) + 0.3;
  V.braceOn = function (g, m) { if (m !== 'main') return false; var k = S.state.brace; if (Math.abs(k - 1) < 1e-3) return false; if (Math.abs(k) < 0.04) k = k < 0 ? -0.04 : 0.04; g.push().translate(BPX, 0).scale(k, 1).translate(-BPX, 0); return true; };
  S.mid({ z: 0.5, name: 'rig:main yards', bbox: [12, 21, 40, 57] }, function (g, t) {
    var Y = V.YARD, b = V.braceOn(g, 'main');
    squareSail(g, Y.mainTg, null, t, 0); yard(g, Y.main); yard(g, Y.mainTg); yard(g, Y.mainRoy, null, { furled: 1 });
    if (g.px > 5) { var c = g.ctx; c.beginPath(); [[Y.main, 30.4, 8.6, 14], [Y.mainTg, 59, 8.6, 34.5]].forEach(function (q) { var y = q[0], cx = mx(y.m, y.y); c.moveTo(cx - y.len / 2, y.y); c.lineTo(mx(y.m, q[1]), q[1]); c.lineTo(cx + y.len / 2, y.y); }); g.paint({ stroke: P.HEMP, lw: 'hair', alpha: 0.8 }); }
    if (b) g.pop();
    if (g.px > 5) { var k = S.state.brace, cx = BPX + (mx('main', Y.main.y) - Y.main.len / 2 - BPX) * k, cx2 = BPX + (mx('main', Y.mainTg.y) - Y.mainTg.len / 2 - BPX) * k; g.line(cx, Y.main.y, 14, 8.6, { stroke: P.HEMP, lw: 'hair', alpha: 0.8 }); g.line(cx2, Y.mainTg.y, 34.5, 8.6, { stroke: P.HEMP, lw: 'hair', alpha: 0.8 }); }   /* braces lead to the deck, not braced with the yard */
  });
  /* ---- courses: set (1) or clewed up in the brails (0); S.state.course eases between ---- */
  S.state.course = 1;
  V.courseTarget = function () { var tq = S.actionRunning('quarters') ? S.actionTime('quarters') : -1, ta = S.actionRunning('anchor') ? S.actionTime('anchor') : -1; return (tq >= 8 && tq < 121) || (ta >= 2 && ta < 84) ? 0 : 1; };
  S.onUpdate(function (t, dt) { var st = S.state, k = V.courseTarget(); st.course += XS.clamp(k - st.course, -dt / 7, dt / 7); });
  function swags(g, y) { var cx = mx(y.m, y.y), n = 6, i, w = y.len / n; for (i = 0; i < n; i++) { var a = cx - y.len / 2 + i * w, dp = 1.0 + 0.9 * Math.sin((i + 0.5) / n * Math.PI); g.path(function (c) { c.moveTo(a, y.y - 0.2); c.quadraticCurveTo(a + w * 0.15, y.y - dp, a + w / 2, y.y - dp * 0.92); c.quadraticCurveTo(a + w * 0.85, y.y - dp, a + w, y.y - 0.2); c.closePath(); }, { fill: SAIL, stroke: INK, lw: 'fine' }); if (g.px > 10) g.line(a + w * 0.5, y.y - 0.25, a + w * 0.5, y.y - dp * 0.85, { stroke: SAILS, lw: 'hair' }); } }
  [['main', 'Main course'], ['fore', 'Fore course']].forEach(function (q) {
    var Y = V.YARD[q[0]], tmp = { m: Y.m, len: Y.len, d: Y.d, y: Y.y, foot: Y.foot, fw: Y.fw };
    S.mid({ z: 0, name: 'rig:' + q[1], bbox: [MA[Y.m].x - Y.fw / 2 - 4, Y.foot - 1.5, MA[Y.m].x + Y.fw / 2 + 4, Y.y + 0.5] }, function (g, t) {
      var k = XS.smooth(XS.clamp(S.state.course, 0, 1)), b = V.braceOn(g, Y.m);
      if (k < 0.12) { swags(g, Y); if (b) g.pop(); return; }
      tmp.foot = XS.lerp(Y.y - 2.4, Y.foot, k); tmp.fw = XS.lerp(Y.len * 0.92, Y.fw, k);
      squareSail(g, tmp, null, t * (0.4 + 0.6 * k), 0, 0);
      if (g.px > 5 && k > 0.9) { var fx = mx(Y.m, Y.foot), c = g.ctx; c.beginPath(); c.moveTo(fx - Y.fw / 2 + 0.3, Y.foot); c.lineTo(Y.m === 'main' ? 16.0 : 43.4, Y.m === 'main' ? dy('QD', 16) + 1.5 : dy('FC', 43.4) + 1.3); c.moveTo(fx + Y.fw / 2 + 1, Y.foot); c.lineTo(Y.m === 'main' ? 34.2 : 57.6, Y.m === 'main' ? 7.2 : dy('FC', 55) + 1.3); g.paint({ stroke: P.HEMP, lw: 'fine' }); }   /* sheet aft, tack forward */
      if (b) g.pop();
    });
  });
  function cross(g, w, h) { g.rect(0, h * 0.4, w, h * 0.2, P.MRED); g.rect(w * 0.44, 0, w * 0.12, h, P.MRED); }
  S.mid({ z: 2, name: 'rig:flags', bbox: [-4, 21, 56, 58] }, function (g) {
    K.flag(g, -3.0, 25.0, 4.5, 2.25, { colors: ['#f1efe6'], draw: function (g, w, h) {
      g.rect(0, h * 0.42, w, h * 0.16, P.MRED); g.rect(w * 0.46, 0, w * 0.08, h, P.MRED);
      g.rect(0, h * 0.58, w * 0.46, h * 0.42, '#27407a'); g.line(0, h * 0.58, w * 0.46, h, { stroke: '#f1efe6', lw: 1.6 }); g.line(0, h, w * 0.46, h * 0.58, { stroke: '#f1efe6', lw: 1.6 }); g.rect(0, h * 0.75, w * 0.46, h * 0.08, '#f1efe6'); g.rect(w * 0.2, h * 0.58, w * 0.06, h * 0.42, '#f1efe6'); g.rect(0, h * 0.77, w * 0.46, h * 0.04, P.MRED); g.rect(w * 0.215, h * 0.58, w * 0.03, h * 0.42, P.MRED);
    } });
    K.flag(g, mx('fore', 55.6) + 0.1, 55.9, 3.0, 2.0, { colors: ['#f1efe6'], draw: cross });
  });
  /* stern lanterns */
  S.back({ z: -45, name: 'stern lanterns' }, function (g) {
    /* R4: the far lantern is clearly smaller, darker and opaque (it read as a translucent ghost copy) */
    [[-4.85, 11.55, 0.85, 0], [-5.3, 12.4, 1.4, 1]].forEach(function (l) { var x = l[0], y = l[1], h = l[2], w = h * 0.54, far = !l[3]; g.line(-4.55, 10.9, x, y - h / 2, { stroke: P.IRON, lw: 'obj' });
      g.poly([x - w * 0.4, y - h / 2, x + w * 0.4, y - h / 2, x + w / 2, y + h * 0.25, x - w / 2, y + h * 0.25], { fill: far ? '#a99c6e' : '#e9dfae', stroke: INK, lw: 'fine' }); g.poly([x - w / 2, y + h * 0.25, x + w / 2, y + h * 0.25, x + w * 0.2, y + h / 2, x - w * 0.2, y + h / 2], { fill: far ? '#7d5236' : P.COPPER, stroke: INK, lw: 'fine' }); g.line(x, y - h / 2, x, y + h * 0.25, { stroke: far ? '#7d5236' : P.COPPER, lw: 'fine' }); g.circle(x, y + h / 2 + 0.06, far ? 0.05 : 0.07, far ? '#9a7a2a' : P.GILT); });
  });
  S.fx({ z: 3, name: 'night lights', bbox: [-7, 7, 13, 14] }, function (g) { if (S.state.night < 0.4) return; K.lamp(g, -5.3, 12.3, { type: 'lantern', on: true, pool: 2.6, size: 0.3 }); K.lamp(g, 11.5, dy('QD', 11.5) + 0.9, { type: 'candle', on: true, pool: 1.2, size: 0.1 }); });

  /* ================= people aloft (Z38) ================= */
  var C = V.C, mt = MA.main.top, ft = MA.fore.top, zt = MA.mizzen.top;
  S.person({ role: 'Main topman, lookout', note: 'Watching the horizon to leeward from the main top.', costume: C.sailor({ top: '#e9e2d0' }), at: [26.9, mt], facing: 1, pose: 'lookout' });
  S.person({ role: 'Main topman', note: 'Stowing a studding sail in the top. No marines here: Nelson would not have muskets fired aloft.', costume: C.sailor(), at: [23.6, mt], facing: 1, pose: 'crouch+inspect' });
  S.person({ role: 'Fore topman', costume: C.sailor(), at: [51.6, ft], facing: 1, pose: 'lookout' });
  S.person({ role: 'Fore topman', note: 'Overhauling a spare block.', costume: C.sailor(), at: [48.8, ft], facing: 1, pose: 'sitGround' });
  S.person({ role: 'Mizzen topman', costume: C.sailor(), at: [9.6, zt], facing: -1, pose: 'point' });
  S.person({ role: 'Boy, mizzen top', note: 'Learning the ropes: there are several hundred of them.', costume: C.boy(), at: [8.0, zt], facing: 1, pose: 'listen' });
  S.person({ name: 'John Dunkin', role: 'Masthead lookout', note: 'At the main topmast crosstrees, 44 m up. He can see about 13 sea miles from here.', costume: C.sailor({ hat: 'straw' }), at: [26.2, MA.main.xt + 0.08], facing: 1, pose: function (t) { return XS.loop(t, 23) < 0.25 ? 'point' : 'lookout'; }, prop: 'telescope' });
  S.person({ role: 'Masthead lookout', costume: C.sailor(), at: [51.2, MA.fore.xt + 0.08], facing: 1, pose: 'lookout' });
  /* six men on the main yard foot-ropes re-passing a gasket: they lean over the yard */
  /* R4: three men at different jobs on the yard, not six waving */
  [19.9, 22.3, 28.7].forEach(function (x, i) { S.person({ role: 'Main yardman', note: 'Feet on the foot-rope, belly on the yard, re-seizing a chafed buntline block. At quarters they will clew the mainsail up out of harm\'s way.', costume: C.sailor(), at: [x, 23.2 - 0.95], facing: i % 2 ? 1 : -1, pose: function (t) { var c = XS.loop(t + i * 2.3, 9 + i * 1.3); return i === 1 ? (c < 0.5 ? 'inspect' : 'lean') : c < 0.35 ? 'crouch+inspect' : 'lean'; }, hidden: function () { return Math.abs(S.state.brace - 1) > 0.02 || S.state.course < 0.98; }, minPx: 9, z: 3 }); });
  /* S14: tarring the mainstay in a bosun's chair */
  S.person({ role: 'Able seaman', note: "Slung in a bosun's chair, working down the mainstay with a tar pot. Everything standing is tarred against the wet.", costume: C.sailor({ top: '#6f6658', bottom: '#6f6658' }), at: function (t) { var u = XS.pingpong(t, 560); return [30 + u * 14, 22.65 - u * 7.75 - 1.15]; }, facing: 1, pose: 'sit', prop: 'bucket', minPx: 7 });
  S.back({ z: -49, name: 'gull on cap', minPx: 14 }, function (g) { K.bird(g, 70.7, 14.45, 0.5, { facing: -1, phase: 0.5, color: 'white' }); });
});
