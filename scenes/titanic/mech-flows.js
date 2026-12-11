/* TITANIC part — the "systems" overlay (dossier §4.16): a toggle action that dims the drawing and runs colour-coded
   moving dashes along the real routes of coal, air, flue gas, steam, exhaust, feed and sea water, brine, electricity,
   the telemotor and the telegraph wires. Dash speed and direction show the direction of flow. */
XS.part('titanic', function (S) {
  var T = S.T, Y = T.Y, DK = T.DK, PL = DK.plate, INK = XS.INK;
  S.action({ id: 'flows', label: 'Show the systems', toggle: true, desc: 'Colour-coded flows: coal, air, flue gas, steam, water, brine, power, steering and telegraph lines.' });
  var along = function (deck, x0, x1, dy) { var pts = [], n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / 12)), i; for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; pts.push([x, Y(deck, x) + dy]); } return pts; };
  var F = [];   // [name, colour, width px, dash speed m/s, points, label point index]
  F.push(['Main steam', '#e2332b', 4, 2.4, [[62, -1.2], [156, -1.2], [156.8, -0.35], [163.6, -0.35], [163.6, 0.4]]]);
  F.push(['Steam, expanding HP to IP to LP', '#f08a9a', 3.5, 1.8, [[163.6, 0.9], [163.6, 1.75], [167.0, 1.75], [171.2, 1.75], [160.2, 1.75]]]);
  F.push(['Exhaust steam to the turbine', '#9fc3e6', 4, 1.6, [[171.9, 1.75], [174.4, 1.75], [174.4, -1.5], [180.7, -1.5], [183.4, -2.2], [183.4, -4.3], [186.5, -5.9], [190.2, -5.9]]]);
  F.push(['Feed water back to the boilers', '#2f6fd0', 3, 1.2, [[192.0, -5.2], [192.0, -2.4], [62.0, -2.4]]]);
  F.push(['Sea water through the condenser', '#2f9a5a', 3.5, 1.4, [[196.5, -7.6], [190.0, -7.4], [183.3, -6.4], [182.0, -5.2], [182.0, Y('E', 182) - 0.6], [182.0, 0.6]]]);
  F.push(['Brine to the cold rooms', '#f4f4f4', 3, 0.9, [[175.6, -7.3], [177.2, -4.0], [231.0, -4.0]]]);
  F.push(['Electric power, 100 V', '#f2c21b', 3, 3.0, [[200.0, -6.5], [213.3, -6.5], [213.3, Y('E', 213) + 2.35]].concat(along('E', 213, 60, 2.35))]);
  F.push(['Telemotor to the steering engine', '#8a5ad0', 3, 2.0, [[61.7, Y('boat', 61.7) + 0.9], [61.7, Y('boat', 61.7) + 0.25]].concat(along('boat', 61.7, 207, 0.25)).concat([[236, Y('B', 236) + 2.4], [254.5, Y('C', 254.5) + 1.2]])]);
  F.push(['Engine telegraph wires', '#c8a24a', 2, 2.6, [[59.4, Y('boat', 59.4) + 1.0], [59.4, Y('E', 59.4) + 2.15]].concat(along('E', 59.4, 158.4, 2.15)).concat([[158.6, -1.0], [158.9, -6.4]])]);
  [0, 1, 2].forEach(function (i) { var c = T.CAS[i], xc = (c[0] + c[1]) / 2; F.push([i ? null : 'Flue gas to the funnels', '#e8822b', 4, 2.2, [[xc, -4.0], [xc, 20.4 + T.s(xc)], [T.funX(i, 42.5), 42.5]]]); });
  [[99.0, 'Air down the fan trunks'], [136.0, null], [158.0, null]].forEach(function (v) { F.push([v[1], '#cfe6f6', 3, 1.5, [[v[0], Y('boat', v[0]) + 2.2], [v[0], Y('boat', v[0])], [v[0], -6.2]]]); });
  T.BR.forEach(function (b, i) { if (!b.lit) return; F.push([i ? null : 'Coal: bunker to furnace', '#15171c', 3, 1.0, [[b.x0 + 0.5, PL + 0.6], [b.b0 - 0.5, PL + 0.6]]]); F.push([null, '#15171c', 3, 1.0, [[b.x1 - 0.5, PL + 0.6], [b.b1 + 0.5, PL + 0.6]]]); });

  S.fx({ z: 20, name: 'systems overlay', bbox: false }, function (g, t) {
    if (!S.actionRunning('flows')) return;
    var v = g.view, c = g.ctx; g.rect(v.x0 - 1, v.y0 - 1, v.x1 - v.x0 + 2, v.y1 - v.y0 + 2, { fill: '#0d1426', alpha: 0.45 });
    F.forEach(function (f) {
      var p = f[4], dl = Math.max(0.5, 9 / g.px) * (f[1] === '#15171c' ? 0.5 : 1);
      g.polyline(p, { stroke: INK, lw: f[2] + 2.5, alpha: 0.6 });
      c.save(); c.setLineDash([dl * 1.4, dl]); c.lineDashOffset = -t * f[3]; g.polyline(p, { stroke: f[1] === '#15171c' ? '#6a6f80' : f[1], lw: f[2] }); c.restore();
      if (f[0] && g.px > 3.5) { var a = p[Math.floor((p.length - 1) / 2)], b = p[Math.floor((p.length - 1) / 2) + 1] || a; g.text(f[0], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.5, { size: Math.max(0.35, 11 / g.px), fill: '#fff', halo: '#0d1426', align: 'center' }); }
    });
  });
});
