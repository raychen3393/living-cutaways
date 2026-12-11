/* TYPHOON part — M1 main ballast (flood / blow), free-flood spaces, HP air, M2 trim and compensating tanks.
   The cached boat art shows every ballast cell full of AIR; this file lays the water over it every frame, with the
   surface level in the WORLD frame (so it tilts inside the boat when she pitches). Dossier §2.8, §4 M1–M2. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, clamp = XS.clamp, sin = Math.sin, TAU = XS.TAU;

  /* world waterline as a polygon "everything below the sea surface" in boat coordinates */
  function seaPoly(g, col, a) { var p1 = T.w2s(S, -80, 0.02), p2 = T.w2s(S, 260, 0.02); g.poly([p1[0], p1[1], p2[0], p2[1], p2[0], -6, p1[0], -6], { fill: col, alpha: a }); }
  function ffRects(c) { c.rect(0, 0, 9.45, 18); c.rect(21, 0.3, 6, 7.4); c.rect(27, 0.3, 39, 16.4); for (var i = 0; i < 10; i++) c.rect(T.TUBES[i] - T.TUBE_R + 0.03, T.TUBE_Y0 + 0.05, T.TUBE_R * 2 - 0.06, T.TUBE_Y1 - T.TUBE_Y0 - 0.05); }
  S.mid({ z: 1, name: 'free-flood water', bbox: [0, 0, 102, 26.2] }, function (g) {
    var st = S.state, col = st.Yk > -40 ? '#2a8090' : st.Yk > -120 ? '#1c5a80' : '#173a66', deep = st.Yk < -28, c = g.ctx;
    g.push(); g.clip(T.hullPath); c.beginPath(); ffRects(c); c.clip('evenodd'); if (T.FWD_HULL_DRY) { c.beginPath(); c.rect(-1, -1, 104, 28); T.mainHullPath(c, 21, 0.1); c.clip('evenodd'); }
    if (deep) g.rect(0, 0, 70, 18, { fill: col, alpha: 0.5 }); else seaPoly(g, col, 0.5); g.pop();
    g.push(); g.clip(T.sailPath); c.beginPath(); c.rect(70, 15, 40, 14); c.rect(77.3, 21.45, 2.95, 2.3); c.rect(82.15, 16.9, 0.9, 6.95); c.clip('evenodd'); if (deep) g.rect(76, 18, 26, 8.2, { fill: col, alpha: 0.3 }); else seaPoly(g, col, 0.3); g.pop();   // r3: the upper conning cabin and trunk are dry (the cockpit floods)
  });

  S.mid({ z: 2, name: 'ballast water', bbox: [10, 0, 160, 18] }, function (g) {
    var st = S.state, i, tan = Math.tan(T.phi(S)), c = g.ctx;
    for (i = 0; i < T.MBT.length; i++) {
      var m = T.MBT[i], L = st.bal[m.grp]; if (L < 0.01 || !g.vis(m.x0, m.y0, m.x1, m.y1)) continue;
      if (L > 0.995) { g.poly(m.pts, { fill: C.balW, alpha: 0.92 }); continue; }
      var xc = (m.x0 + m.x1) / 2, yl = m.y0 + (m.y1 - m.y0) * L, ya = yl + tan * (xc - m.x0), yb = yl - tan * (m.x1 - xc);
      g.push(); g.clip(function (c) { c.moveTo(m.pts[0], m.pts[1]); for (var k = 2; k < m.pts.length; k += 2) c.lineTo(m.pts[k], m.pts[k + 1]); c.closePath(); });
      g.poly([m.x0, ya, m.x1, yb, m.x1, m.y0 - 1, m.x0, m.y0 - 1], { fill: C.balW, alpha: 0.92 }); g.line(m.x0, ya, m.x1, yb, { stroke: '#bfe6ee', lw: 'fine' });
      if (st.blow && g.px > 6) K.bubbles(g, xc, m.y0, yl - m.y0, { n: 10, spread: (m.x1 - m.x0) * 0.8, size: 0.06, speed: 2, seed: i + 3 });
      g.pop();
    }
    /* water driven out through the bottom flood openings while blowing; air escaping from the vents under water */
    if (st.blow) for (i = 0; i < T.MBT.length; i++) { var q = T.MBT[i]; if (q.y0 > 3 || st.bal[q.grp] < 0.02 || st.bal[q.grp] > 0.98) continue; var x = (q.x0 + q.x1) / 2, k2; c.beginPath(); for (k2 = 0; k2 < 6; k2++) { var dx = (k2 - 2.5) * 0.25, len = 2.5 + 2 * XS.hash(k2, (S.t * 8 | 0) + i); c.moveTo(x + dx, T.keelY(x) - 0.1); c.lineTo(x + dx * 2.2, T.keelY(x) - len); } g.paint({ stroke: '#d9f2f4', lw: 'fine', alpha: 0.7 }); }
  });

  /* fixed fittings in the tanks: drawn in FRONT so the water layer does not veil them */
  var racks = [[104, 12, 6], [120, 12, 6], [141, 11, 4]];
  function mainPts() { var p = [[14, 16.0], [69, 16.2], [72, 17.45], [103.4, 17.45], [106.2, 16.1]], x; for (x = 112; x <= 148; x += 6) p.push([x, Math.min(16.1, T.topY(x) - 0.55)]); return p; }
  S.front({ z: 4, name: 'HP air system', bbox: [13, 10.5, 150, 18] }, function (g) {
    K.pipe(g, mainPts(), 0.1, { color: C.air });
    racks.forEach(function (r) {
      g.rect(r[0] - 0.1, r[1] - 0.1, 2.6, r[2] * 0.62 + 0.2, { fill: '#55616e', stroke: INK, lw: 'fine', alpha: 0.85 });
      for (var j = 0; j < r[2]; j++) { var y = r[1] + j * 0.62; g.rrect(r[0], y, 2.2, 0.45, 0.2, F(C.air, 'fine')); if (g.px > 9) { g.rect(r[0] + 0.5, y, 0.18, 0.45, '#f4f1e8'); g.rect(r[0] + 2.2, y + 0.16, 0.14, 0.13, F(C.brass, 'hair')); } }
      if (g.px > 9) g.line(r[0] + 2.38, r[1] + 0.2, r[0] + 2.38, 16.1, { stroke: C.air, lw: 1.4 });
    });
    /* drops from the blow main into each cell, vent valve seats on the cell tops, flood gratings in the keel */
    T.MBT.forEach(function (m) { var x = (m.x0 + m.x1) / 2; if (!g.vis(m.x0, m.y0 - 1, m.x1, m.y1 + 1)) return;
      if (m.y0 > 10) { if (g.px > 8) { g.line(x + 1, m.y1, x + 1, m.y1 - 0.5, { stroke: C.air, lw: 1.6 }); g.rect(x + 0.75, m.y1 - 0.62, 0.5, 0.1, F('#9fb6d8', 'hair')); } g.rect(x - 0.3, m.y1 - 0.02, 0.6, 0.12, F('#8c96a0', 'hair')); }
      else if (g.px > 6) { g.rect(x - 0.6, T.keelY(x) - 0.14, 1.2, 0.3, { fill: '#0e131c' }); if (g.px > 20) for (var k = 0; k < 6; k++) g.line(x - 0.5 + k * 0.2, T.keelY(x) - 0.14, x - 0.5 + k * 0.2, T.keelY(x) + 0.16, { stroke: '#8c96a0', lw: 'hair' }); } });
    /* keel ballast and zinc anodes */
    if (g.px > 8) { var x; for (x = 60.2; x < 100; x += 0.7) g.rect(x, 0.08, 0.6, 0.2, { fill: '#3d4350', stroke: INK, lw: 'hair' }); for (x = 18; x < 128; x += 6) g.rect(x, -0.12, 0.3, 0.1, F('#d9dcd6', 'hair')); }
    if (g.px > 5) { g.rect(35.7, -0.1, 0.6, 0.14, F(C.brass, 'hair')); }
  });
  /* moving parts: vent mushroom valves, rack pressure dials */
  S.mid({ z: 60, name: 'vents+dials', bbox: [10, 10, 160, 18.5], minPx: 6 }, function (g) {
    var st = S.state, lift = st.vent ? 0.16 : 0;
    T.MBT.forEach(function (m) { if (m.y0 < 10) return; var x = (m.x0 + m.x1) / 2; if (!g.vis(x - 1, m.y1 - 1, x + 1, m.y1 + 1)) return; g.rect(x - 0.03, m.y1 - 0.5, 0.06, 0.6 + lift, { fill: '#5d6672' }); g.path(function (c) { c.moveTo(x - 0.22, m.y1 + 0.1 + lift); c.quadraticCurveTo(x, m.y1 + 0.3 + lift, x + 0.22, m.y1 + 0.1 + lift); c.closePath(); }, F(st.vent ? '#d96a4a' : '#7fae8a', 'hair')); });
    if (g.px > 14) racks.forEach(function (r) { K.gauge(g, r[0] + 1.1, r[1] + r[2] * 0.62 + 0.42, 0.28, st.flask * 0.9, { redline: 0.95 }); });
  });
  var VX = [20.5, 70, 104, 117.5, 135.5];
  VX.forEach(function (x, i) {
    var y = T.topY(x) + 0.1;
    S.emitter({ kind: 'spray', at: function () { return [x, y]; }, rate: 26, life: 1.3, vel: [1.4, 6.5], spread: 0.5, size: 0.14, grow: 1.5, color: '#ffffff', bbox: [x - 4, y, x + 14, y + 9], on: function (t, S) { var st = S.state; return st.vent && st.Yk + y > 0.3 && st.bal[i < 1 ? 0 : i < 4 ? 1 : 2] < 0.97; }, name: 'vent spray' });
    S.emitter({ kind: 'bubble', at: function () { return [x, y]; }, rate: 16, life: 2.6, vel: [0.3, 4], spread: 0.4, size: 0.1, grow: 1.2, bbox: [x - 4, y, x + 6, y + 14], on: function (t, S) { var st = S.state; return st.vent && st.Yk + y < 0 && st.bal[i < 1 ? 0 : i < 4 ? 1 : 2] < 0.99; }, name: 'vent bubbles' });
  });

  /* ---------------- M2 trim: tanks, trim line, pump (starboard hull; B-B repeats the tanks statically) ---------------- */
  S.mid({ z: 3, name: 'trim system', bbox: [66, 1.3, 151, 5.2], minPx: 5 }, function (g) {
    var st = S.state, t = S.t, lv = 0.5 + 0.08 * sin(t * 0.08) - st.th * 0.02;
    K.tank(g, 143, 4.0, 7, 1.0, { level: clamp(lv, 0.1, 0.9), liquid: C.balW, color: '#8ea3ad', r: 0.15 });
    K.tank(g, 74, 1.42, 10, 1.05, { level: clamp(st.comp, 0.08, 0.92), liquid: C.balW, color: '#8ea3ad', r: 0.12 });
    if (g.px > 8) { K.pipe(g, [[67, 1.62], [73.6, 1.62]], 0.15, { color: C.fresh }); K.pipe(g, [[84.4, 1.62], [140, 1.62], [143.5, 3.4], [143.5, 4.0]], 0.15, { color: C.fresh });
      K.pump(g, 96, 2.0, 0.34, { angle: st.trimPump ? t * 9 : 0, color: C.seaPipe });
      if (st.trimPump) K.pipeFlow(g, [[140, 1.62], [84.4, 1.62]], { speed: 2, color: '#bfe6f5', size: 0.07 }); }
  });
});
