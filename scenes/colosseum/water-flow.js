/* COLOSSEUM part — M5 water supply and M6 drains, animated (dossier 6, M5/M6).
   Lead pipes (fistulae, ~0.1 m) run in chases cut into pier ring 2; we draw them in the cut as lead strips with
   blue flow dashes (1.5 m/s, pressurised, flowing up the risers). Drains carry grey-green dashes at 0.6 m/s and
   everything drains SOUTH (-x). Fountains run all the time: a jet from the lion spout and an overflow dribble. */
XS.part('colosseum', function (S) {
  var C = S.C, INK = XS.INK, col = C.col, PI = Math.PI;
  var LEAD = '#7d8590', WAT = '#7cc3db', DRN = '#9fb8a6';
  /* polylines: [points, speed m/s] ; flow goes from the first point to the last */
  var PIPES = [
    [[[-150, -1.4], [-68.35, -1.4], [-68.35, 11.7]], 1.5],          // aqueduct branch from the Caelian, riser in the pier chase (south)
    [[[-68.35, 1.35], [-68.05, 1.35]], 0.6],                         // spout branch, ground fountain
    [[[-68.35, 11.75], [-69.75, 11.75]], 0.6],
    [[[-68.35, 11.7], [-68.35, 20.6]], 1.5],   // r4: the riser stops in the level-II pier; the run to the media fountain is beyond the cut (no horizontal under the vault)
    [[[66.0, -0.7], [68.35, -0.7], [68.35, 11.7]], 1.5],             // north: from the ring main under ambulacrum 2
    [[[68.35, 1.35], [68.05, 1.35]], 0.6], [[[68.35, 11.75], [69.75, 11.75]], 0.6],
    [[[68.35, 11.7], [68.35, 20.6]], 1.5],
    [[[-22.6, -1.2], [-22.6, -5.3], [-22.1, -5.3]], 1.0]             // branch down corridor A to the hypogeum trough
  ];
  var DRAINS = [
    [[[-22.8, -7.4], [-87, -7.8]], 0.6],                            // main axial drain, south outfall
    [[[0, -6.3], [-22.0, -6.3]], 0.6], [[[22.0, -6.3], [0.3, -6.3]], 0.6],   // hypogeum channels falling to the south drain
    [[[47.8, 18.9], [47.8, -2.2], [65.2, -2.6]], 0.9], [[[-47.8, 18.9], [-47.8, -2.2], [-65.2, -2.6]], 0.9],   // rain downpipes (dry today: only a trickle)
    [[[66.4, -2.6], [80.2, -2.9]], 0.6], [[[-66.4, -2.6], [-80.2, -2.9]], 0.6]
  ];
  function prep(list) { return list.map(function (p) { var pts = p[0], L = [0]; for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts: pts, L: L, v: p[1] }; }); }
  var PP = prep(PIPES), DD = prep(DRAINS);
  function dashes(g, P, t, len, gap, view) {
    var c = g.ctx, i, k, ph = (t * P.v) % (len + gap);
    for (i = 1; i < P.pts.length; i++) {
      var a = P.pts[i - 1], b = P.pts[i], seg = P.L[i] - P.L[i - 1]; if (seg <= 0) continue;
      if (Math.max(a[0], b[0]) < view.x0 - 1 || Math.min(a[0], b[0]) > view.x1 + 1 || Math.max(a[1], b[1]) < view.y0 - 1 || Math.min(a[1], b[1]) > view.y1 + 1) continue;
      var ux = (b[0] - a[0]) / seg, uy = (b[1] - a[1]) / seg, s0 = ((P.L[i - 1] - ph) % (len + gap) + (len + gap)) % (len + gap);
      for (k = (len + gap) - s0 - (len + gap); k < seg; k += len + gap) { var s1 = Math.max(0, k), s2 = Math.min(seg, k + len); if (s2 <= s1) continue; c.moveTo(a[0] + ux * s1, a[1] + uy * s1); c.lineTo(a[0] + ux * s2, a[1] + uy * s2); }
    }
  }
  S.fx({ z: -20, name: 'water pipes', bbox: [-151, -8.2, 151, 22], minPx: 9 }, function (g, t) {
    var c = g.ctx, i, j, v = g.view;
    /* r3: no pipe at all below 14 px/m (it read as a selection box over the façade); closer, each pipe lies in a chase:
       a dark groove 0.26 m wide cut into the pier, the lead pipe in it */
    if (g.px < 14) return;
    c.beginPath(); for (i = 0; i < PP.length; i++) { var p = PP[i].pts; c.moveTo(p[0][0], p[0][1]); for (j = 1; j < p.length; j++) c.lineTo(p[j][0], p[j][1]); }
    g.paint({ stroke: '#4f4a44', lwWorld: 0.24, join: 'miter', alpha: 0.7 });
    g.paint({ stroke: '#6f7c8a', lwWorld: 0.1, minLw: 1, join: 'round' });
    /* r4: flow dashes only close up, thin and darker, inside the pipe: one solid pipe line, not a pale double line */
    if (g.px > 30) { c.beginPath(); for (i = 0; i < PP.length; i++) dashes(g, PP[i], t, 0.35, 0.45, v); g.paint({ stroke: '#5aa3c0', lwWorld: 0.035, minLw: 0.6 }); }
    { c.beginPath(); for (i = 0; i < DD.length; i++) dashes(g, DD[i], t, 0.5, 0.7, v); g.paint({ stroke: DRN, lwWorld: 0.07, minLw: 0.8, alpha: 0.9 }); }
    if (g.px > 18) {   // a stopcock on each riser, the joints of the pipe (lead was cast in sheets and rolled round a mandrel)
      [-68.35, 68.35].forEach(function (x) { g.rect(x - 0.12, 0.25, 0.24, 0.16, { fill: col.bronze, stroke: INK, lw: 'hair' }); g.line(x, 0.41, x + 0.18, 0.55, { stroke: col.bronze, lw: 'fine' }); });
    }
  });
  /* fountain jets: a thin arc from each lion spout into its basin, and the overflow lip dribbling */
  var JETS = [[-68.05, 1.35, -67.7, 0.95, -1], [68.05, 1.35, 67.7, 0.95, 1], [-69.75, 11.75, -70.1, 11.4, 1], [69.75, 11.75, 70.1, 11.4, -1], [-51.3, 20.3, -51.0, 19.85, 1], [51.3, 20.3, 51.0, 19.85, -1]];
  S.mid({ z: 47, name: 'fountain jets', bbox: [-71, 0.5, 71, 21], minPx: 6 }, function (g, t) {
    var c = g.ctx, i, k;
    for (i = 0; i < JETS.length; i++) { var J = JETS[i]; if (!g.vis(Math.min(J[0], J[2]) - 0.5, J[3] - 1, Math.max(J[0], J[2]) + 0.5, J[1] + 0.5)) continue;
      var mx = (J[0] + J[2]) / 2, my = J[1] + 0.06;
      g.quad(J[0], J[1], mx, my, J[2], J[3], { stroke: WAT, lwWorld: 0.035, minLw: 0.8 });
      if (g.px > 20) { c.beginPath(); for (k = 0; k < 3; k++) { var f = ((t * 1.6 + k / 3) % 1), x = (1 - f) * (1 - f) * J[0] + 2 * f * (1 - f) * mx + f * f * J[2], y = (1 - f) * (1 - f) * J[1] + 2 * f * (1 - f) * my + f * f * J[3]; c.moveTo(x + 0.025, y); c.arc(x, y, 0.025, 0, 6.3); } g.paint({ fill: '#e8f6fb' });
        var rr = 0.04 + 0.1 * ((t * 1.3) % 1); g.ellipse(J[2], J[3] + 0.01, rr, rr * 0.25, { stroke: '#e8f6fb', lw: 'hair', alpha: 1 - ((t * 1.3) % 1) }); }
    }
  });
  /* water's surface in the drains: a slow glint moving downstream */
  S.hotspot({ x: -68.35, y: 6, title: 'Lead water pipe', text: 'Lead pipes (we draw them about 10 cm across, a guess) ran up chases cut in the travertine piers, feeding drinking fountains on every level; grooves for them survive. We estimate around a hundred fountains; no ancient count survives.', minPx: 14 });
  S.hotspot({ x: -40, y: -7.6, title: 'Everything drains south', text: 'Rain off about 2 hectares of seats ran down pipes in the piers to two ring drains, and the hypogeum drained into axial sewers. All flow went south and west to the Tiber: the drains were for getting water out.', minPx: 10 });
});
