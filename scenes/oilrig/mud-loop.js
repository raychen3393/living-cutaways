/* OILRIG part: the drilling-mud circulation as one readable, working loop (dossier 4.3).
   DOWN (pale sand chevrons): active pit -> charging pump -> triplex suction -> fluid end -> dampener -> HP line up the
   mud-module wall -> standpipe -> rotary hose -> swivel -> inside the top drive and the drill string -> down the riser
   and the sectioned conductor -> (inset: down P-9 to the bit, deep.js).
   UP (dark chevrons with cuttings flecks): the annulus outside the pipe, up the conductor, riser and BOP bore to the bell
   nipple -> flowline -> header box -> over the shaker screens (moving WEST) -> through the mesh into the sand trap ->
   degasser -> desander/desilter -> back into the active pit. Cuttings leave the screen ends down the chute to the sea.
   Everything moves only while the pumps run (R.drill(S).pump) and freezes during connections and trips.
   Chevrons are world-sized and appear from 10 px/m; a faint ribbon shows the circuit at 5-24 px/m. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, WX = R.WELLX;
  var DOWNC = '#efe3c4', UPC = '#3a2c22', FLECK = '#101215';

  /* ---------------- static pipework that closes the loop (BACK) ---------------- */
  S.back({ z: -11, name: 'mud loop: suction, solids-control links', bbox: [-16, 24, -9, 46] }, function (g) {
    // pit 2 bottom outlet -> charging pump is in z-drill; charging pump -> triplex suction manifold
    K.pipe(g, [[-10.0, 28.25], [-9.7, 28.25], [-9.7, 24.34], [-9.8, 24.34]], 0.18, { color: C.mud });
    // header box under the flowline end, distributing to both shakers
    g.rect(-10.1, 45.1, 0.75, 0.9, { fill: '#8a949a', stroke: INK, lw: 'fine' }); g.rect(-10.05, 45.75, 0.65, 0.2, C.mudRet);
    // sand trap -> degasser -> desander manifold -> overflow back to the active pit
    K.pipe(g, [[-14.2, 40.6], [-13.6, 40.6], [-13.6, 38.75]], 0.14, { color: C.mudRet });
    K.pipe(g, [[-11.8, 38.2], [-11.5, 38.2], [-11.5, 40.5]], 0.14, { color: C.mudRet });
    K.pipe(g, [[-9.8, 40.6], [-9.5, 40.6], [-9.5, 36.95]], 0.14, { color: C.mud });
    if (g.px > 14) { g.text('ACTIVE PIT', -10.85, 36.4, { size: 0.16, fill: '#f3f1ea', font: 'mono', align: 'center' }); g.text('RESERVE PIT', -14.15, 36.4, { size: 0.16, fill: '#f3f1ea', font: 'mono', align: 'center' }); }
  });

  /* ---------------- the loop as polylines ---------------- */
  var SUCT = [[-10.2, 32.5], [-10.0, 31.7], [-10.0, 28.95], [-10.0, 28.25], [-9.7, 28.25], [-9.7, 24.34], [-11.0, 24.34], [-11.0, 26.2], [-10.4, 26.6], [-10.4, 27.6]];
  var HP = R.MUD_HP;                                                    // dampener -> wall -> standpipe -> gooseneck (mech-drill.js)
  var RET_TOP = R.MUD_RET.concat([[-9.9, 45.3], [-10.2, 44.85], [-15.3, 44.85]]);       // flowline -> header box -> over the screens, west
  var SOLIDS = [[-15.0, 44.2], [-15.0, 41.4], [-15.0, 40.6], [-14.2, 40.6], [-13.6, 40.6], [-13.6, 38.75], [-12.8, 38.2], [-11.8, 38.2], [-11.5, 38.2], [-11.5, 40.5], [-9.8, 40.6], [-9.5, 40.6], [-9.5, 36.95], [-9.9, 35.0], [-10.2, 32.5]];
  var hose = [], i; for (i = 0; i <= 12; i++) hose.push([0, 0]);
  function hosePts(T, d, t) {
    var hx = 1.45, hy = T + 5.2, low = Math.min((69 + hy - 18.5) / 2, Math.min(69, hy) - 0.8), th = 1 + 0.06 * Math.sin(t * 10) * d.pump;
    for (var k = 0; k <= 12; k++) { var u = k / 12, a = 1 - u; hose[k][0] = a * a * a * -2.3 + 3 * a * a * u * -2.5 + 3 * a * u * u * (hx - 0.3) + u * u * u * hx; hose[k][1] = a * a * a * 69 + 3 * a * a * u * (low - 1.5 * th) + 3 * a * u * u * (low - 1.5) + u * u * u * hy; }
    return hose;
  }

  /* chevrons marching along a polyline at a fixed screen spacing */
  function chevrons(g, pts, off, spacePx, sizePx, col, alpha, fleck) {
    var sp = spacePx / g.px, sz = sizePx / g.px, i, d = ((off % sp) + sp) % sp, c = g.ctx, v = g.view, m = 6 * sz;
    c.beginPath();
    var fl = fleck ? [] : null;
    for (i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], sl = Math.hypot(dx, dy); if (sl < 1e-6) continue;
      var ux = dx / sl, uy = dy / sl;
      // clip the segment to the view (Liang-Barsky) and start at the first chevron inside it
      var t0 = 0, t1 = sl, P = [-ux, ux, -uy, uy], Q = [a[0] - (v.x0 - m), (v.x1 + m) - a[0], a[1] - (v.y0 - m), (v.y1 + m) - a[1]], ok = true;
      for (var k = 0; k < 4 && ok; k++) { if (Math.abs(P[k]) < 1e-9) { if (Q[k] < 0) ok = false; } else { var r = Q[k] / P[k]; if (P[k] < 0) { if (r > t0) t0 = r; } else if (r < t1) t1 = r; } }
      if (!ok || t0 > t1) { d = ((d - sl) % sp + sp) % sp; continue; }
      if (d < t0) d += Math.ceil((t0 - d) / sp) * sp;
      var dEnd = Math.min(sl, t1);
      while (d <= dEnd) {
        var x = a[0] + ux * d, y = a[1] + uy * d;
        c.moveTo(x - ux * sz - uy * sz * 0.8, y - uy * sz + ux * sz * 0.8); c.lineTo(x, y); c.lineTo(x - ux * sz + uy * sz * 0.8, y - uy * sz - ux * sz * 0.8);
        if (fl) fl.push(x - ux * sz * 1.6, y - uy * sz * 1.6);
        d += sp;
      }
      if (d <= sl) d += Math.ceil((sl - d) / sp + 1e-9) * sp;
      d -= sl;
    }
    g.paint({ stroke: INK, lw: Math.max(2.6, sizePx * 0.55), alpha: alpha, cap: 'round', join: 'round' });
    g.paint({ stroke: col, lw: Math.max(1.4, sizePx * 0.32), alpha: alpha, cap: 'round', join: 'round' });
    if (fl && fl.length && g.px > 8) g.dots(fl, Math.max(0.03, 1.2 / g.px), { fill: FLECK, alpha: alpha });
  }

  // Round 3: chevrons are world-sized (~0.25 m, clamped 3..7 px), hidden below 10 px/m, and stop at the slot-5 wellhead
  // (+26.5). Below it the cased, cemented well is only a thin dashed line. They also leave gaps over the slot board and the
  // BOP stack so those labels stay legible at close zoom.
  function strGaps(top, px) { return px > 18 ? [[top, 49.4], [43.4, 38.4], [37.0, 26.5]] : [[top, 26.5]]; }
  S.mid({ z: 62, name: 'mud loop ribbon', bbox: [-17, 24, 4, 70], minPx: 5, maxPx: 24 }, function (g, t) {
    var d = R.drill(S), T = d.T, rw = 1.6, ra = 0.35, hp = hosePts(T, d, t);
    [SUCT, HP, hp, [[WX - 0.02, T + 5.0], [WX - 0.02, 26.5]]].forEach(function (q) { g.polyline(q, { stroke: '#c9b48a', lw: rw, alpha: ra, cap: 'round', join: 'round' }); });
    [RET_TOP, SOLIDS].forEach(function (q) { g.polyline(q, { stroke: '#5a4636', lw: rw, alpha: ra, cap: 'round', join: 'round' }); });
  });
  S.mid({ z: 62, name: 'mud loop below wellhead', bbox: [0, -234, 4, 27], minPx: 10 }, function (g) {
    g.line(WX, 26.5, WX, -232, { stroke: '#5a4636', lw: 'fine', alpha: 0.45, dash: [3, 5] });
  });
  S.mid({ z: 62, name: 'mud loop chevrons', bbox: [-17, 24, 4, 70], minPx: 10 }, function (g, t) {
    var d = R.drill(S), p = d.pump, on = p > 0.05, a = on ? 0.9 : 0.4, T = d.T;
    var size = Math.max(3, Math.min(7, 0.25 * g.px)), space = Math.max(26, 1.6 * g.px);
    var s = S.state.mudS || 0, sDown = s * 6, sUp = s * 1.5, k, G;
    // DOWN: pits -> pumps -> HP line -> standpipe -> hose -> string
    chevrons(g, SUCT, sDown * 0.5, space, size, DOWNC, a);
    chevrons(g, HP, sDown, space, size, DOWNC, a);
    chevrons(g, hosePts(T, d, t), sDown, space, size, DOWNC, a);
    G = strGaps(d.conn ? T + 5.0 : 51.6, g.px);
    for (k = 0; k < G.length; k++) chevrons(g, [[WX - 0.02, G[k][0]], [WX - 0.02, G[k][1]]], sDown, space, size * 0.9, DOWNC, d.conn ? a : 0.4);
    // UP: annulus each side of the string from the wellhead to the bell nipple, then flowline, shakers, solids control
    var ao = g.px > 30 ? 0.17 : 0.34;
    G = strGaps(50.4, g.px);
    for (k = 0; k < G.length; k++) {
      chevrons(g, [[WX + ao, G[k][1]], [WX + ao, G[k][0]]], sUp, space * 1.2, size * 0.85, UPC, a, true);
      chevrons(g, [[WX - ao, G[k][1]], [WX - ao, G[k][0]]], sUp + space * 0.6 / g.px, space * 1.2, size * 0.85, UPC, a, true);
    }
    chevrons(g, RET_TOP, sUp, space, size, UPC, a, true);
    chevrons(g, SOLIDS, sUp * 0.8, space, size * 0.9, '#8a7d6c', a);
  });
  S.state.mudS = 0;
  S.onUpdate(function (t, dt, S) { S.state.mudS = (S.state.mudS + dt * R.drill(S).pump) % 100000; });

  // mud falling through the shaker screens into the sand trap, and the clean-mud overflow into the active pit
  S.mid({ z: 24, name: 'mud curtains', bbox: [-16, 36.5, -9, 44.8], minPx: 9 }, function (g, t) {
    var p = R.drill(S).pump; if (p < 0.05) return;
    var c = g.ctx, i;
    c.beginPath();
    for (i = 0; i < 10; i++) { var x = -15.55 + i * 0.13, ph = ((t * 2.2 + XS.hash(i, 3)) % 1); c.moveTo(x, 44.5 - ph * 2.6); c.lineTo(x, 44.5 - ph * 2.6 - 0.35 * p); }
    for (i = 0; i < 4; i++) { var x2 = -9.5 + (i - 1.5) * 0.04, ph2 = ((t * 1.6 + i * 0.25) % 1); c.moveTo(x2, 36.95 - ph2 * 0.5); c.lineTo(x2, 36.75 - ph2 * 0.5); }
    g.paint({ stroke: C.mudRet, lw: 'fine', alpha: 0.85 });
  });

  // a big, quiet legend arrow for the loop at whole-topsides zoom
  // only with Labels on (round 3), and only at mid zoom where it helps
  S.fx({ z: 3, name: 'mud loop legend', bbox: [-30, 26, 10, 72], minPx: 7, maxPx: 16 }, function (g, t) {
    if (!S.labelsOn()) return;
    g.text('MUD DOWN THE STRING', WX - 0.9, 60.5, { px: 10, fill: '#5a4a30', halo: '#eef0ec', align: 'right', font: 'mono', rot: 0 });
    g.text('RETURNS UP THE ANNULUS', WX + 0.9, 38.5, { px: 10, fill: '#3a2c22', halo: '#eef0ec', align: 'left', font: 'mono' });
    g.text('OVER THE SHAKERS', -12.6, 46.4, { px: 9, fill: '#3a2c22', halo: '#eef0ec', align: 'center', font: 'mono' });
    g.text('PITS', -12.6, 33.4, { px: 9, fill: '#3a2c22', halo: '#eef0ec', align: 'center', font: 'mono' });
    g.text('PUMPS', -12.6, 28.6, { px: 9, fill: '#3a2c22', halo: '#eef0ec', align: 'center', font: 'mono' });
  });
});
