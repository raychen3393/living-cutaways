/* HMS VICTORY part: z-stern.js (R3) — the stern as the 1803 refit left it, seen beyond the cut: the far quarter
   gallery (closed, two tiers of lights with gilt mouldings, lower and upper finishings), the stern lights glazed
   and lit; and Captain Hardy's cabin properly furnished (box cot with curtains, chart desk, coat on a peg). */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, INK = P.INK, dy = V.dy, sx = V.sternX;
  var GILT = P.GILT, GS = '#9a7a2a';
  /* the far quarter gallery: its after face stands a little proud of the counter, so in profile it shows aft of the
     stern line from below the UGD to the poop rail */
  S.back({ z: -46, name: 'stern: quarter gallery' }, function (g) {
    var o = function (y, d) { return sx(y) - d; }, i, c = g.ctx;
    var body = [o(3.0, -0.2), 3.0, o(3.9, 0.35), 3.9, o(4.9, 0.62), 4.9, o(7.0, 0.66), 7.0, o(9.3, 0.7), 9.3, o(10.0, 0.45), 10.0, o(10.4, 0.1), 10.4, o(10.4, -0.3), 10.4, o(3.0, -0.6), 3.0];
    g.poly(body, { fill: P.OCHRE, stroke: INK, lw: 'obj' });
    /* black lower finishing (the "badge" base) and the cupola cap */
    g.poly([o(3.0, -0.2), 3.0, o(3.9, 0.35), 3.9, o(4.9, 0.62), 4.9, o(4.9, -0.6), 4.9, o(3.0, -0.6), 3.0], { fill: P.BLACK, stroke: INK, lw: 'fine' });
    g.poly([o(9.3, 0.7), 9.3, o(10.0, 0.45), 10.0, o(10.4, 0.1), 10.4, o(10.4, -0.3), 10.4, o(9.3, -0.3), 9.3], { fill: P.BLACK, stroke: INK, lw: 'fine' });
    /* two tiers of lights (UGD = Nelson's cabins, QD = Hardy's), sash bars, gilt rails */
    [[5.45, 6.75], [7.75, 9.0]].forEach(function (tier) {
      var y0 = tier[0], y1 = tier[1], xa = o(y0, 0.6), xb = o(y1, 0.66);
      g.poly([xa, y0, xb, y1, xb + 0.55, y1, xa + 0.55, y0], { fill: '#cfe3ea', stroke: INK, lw: 'fine' });
      if (g.px > 14) { c.beginPath(); for (i = 1; i < 4; i++) { var u = i / 4; c.moveTo(xa + (xb - xa) * u, y0 + (y1 - y0) * u); c.lineTo(xa + (xb - xa) * u + 0.55, y0 + (y1 - y0) * u); } c.moveTo(xa + 0.27, y0); c.lineTo(xb + 0.27, y1); g.paint({ stroke: INK, lw: 'hair' }); }
      g.rect(Math.min(xa, xb) - 0.06, y0 - 0.14, 0.75, 0.12, { fill: GILT, stroke: INK, lw: 'hair' }); g.rect(Math.min(xa, xb) - 0.06, y1 + 0.02, 0.75, 0.12, { fill: GILT, stroke: INK, lw: 'hair' });
    });
    if (g.px > 20) { for (i = 0; i < 4; i++) { var yy = 3.5 + i * 0.35; g.arc(o(yy, 0.1), yy, 0.1, 0, Math.PI * 1.6, { stroke: GS, lw: 'fine' }); } g.circle(o(10.1, 0.1), 10.55, 0.1, { fill: GILT, stroke: INK, lw: 'hair' }); }
  });
  /* the lit stern lights of the cut: warm panes and gilt bands (FRONT, over the plain cut lights) */
  S.front({ z: 1.5, name: 'stern: lights', minPx: 8 }, function (g) {
    var s = V.STERN; [[8, 9], [11, 12], [14, 15]].forEach(function (q) {
      var a = s[q[0]], b = s[q[1]];
      g.poly([a[0] + 0.06, a[1], b[0] + 0.06, b[1], b[0] + 0.18, b[1], a[0] + 0.18, a[1]], { fill: S.state.night > 0.5 ? '#f3d48a' : '#d8ecf2', stroke: INK, lw: 'fine' });
      g.rect(a[0] - 0.1, a[1] - 0.14, 0.42, 0.12, { fill: GILT, stroke: INK, lw: 'hair' });
    });
  });
  /* daylight from the stern windows lying across the cabin floors */
  S.back({ z: -35, name: 'stern: window light' }, function (g) {
    [['QD', -3.3], ['UGD', -2.6], ['MGD', -2.1]].forEach(function (q) { var x0 = q[1], y = dy(q[0], x0); if (S.state.night > 0.5) return; g.poly([x0 + 0.1, y + 0.02, x0 + 1.7, y + 0.02, x0 + 1.2, y + 0.07, x0 + 0.1, y + 0.07], { fill: '#f4ecd0' }); });
  });
  /* Captain Hardy's cabin: box cot slung from the beams with its curtains, a coat and hat on pegs, a chart rack */
  S.back({ z: -18, name: "Hardy's cot and coat" }, function (g) {
    var f = function (x) { return dy('QD', x); }, by = V.ceil('QD', 0.9) - 0.12, y = f(0.9) + 0.95;
    g.line(0.1, y + 0.3, 0.25, by, { stroke: P.HEMP, lw: 'fine' }); g.line(1.85, y + 0.3, 1.7, by, { stroke: P.HEMP, lw: 'fine' });
    g.rect(0.25, by - 0.06, 1.45, 0.06, { fill: P.OAK, stroke: INK, lw: 'hair' });
    g.poly([0.0, y, 1.95, y, 1.95, y + 0.32, 0.0, y + 0.32], { fill: '#e6dfc8', stroke: INK, lw: 'fine' }); g.rect(-0.02, y + 0.28, 1.99, 0.06, { fill: P.OAK, stroke: INK, lw: 'hair' });
    g.rect(0.6, y + 0.3, 1.2, 0.1, { fill: '#2f4368', stroke: INK, lw: 'hair' }); g.rrect(0.1, y + 0.3, 0.4, 0.14, 0.05, { fill: '#f1efe6', stroke: INK, lw: 'hair' });
    /* curtains, drawn back, hanging straight from a rod */
    g.poly([0.25, by - 0.06, 0.55, by - 0.06, 0.42, y + 0.34, 0.2, y + 0.34], { fill: '#8c2f2a', stroke: INK, lw: 'hair' }); g.poly([1.4, by - 0.06, 1.7, by - 0.06, 1.75, y + 0.34, 1.52, y + 0.34], { fill: '#8c2f2a', stroke: INK, lw: 'hair' });
    if (g.px > 18) { g.line(0.33, by - 0.1, 0.3, y + 0.4, { stroke: '#6a2420', lw: 'hair' }); g.line(1.6, by - 0.1, 1.62, y + 0.4, { stroke: '#6a2420', lw: 'hair' }); }
    /* coat with gold lace and a bicorne on pegs by the bulkhead */
    var cx = 2.15, cy = f(2.15) + 1.75; g.rect(cx - 0.02, cy, 0.04, 0.06, P.OAK);
    g.poly([cx - 0.2, cy - 0.05, cx + 0.2, cy - 0.05, cx + 0.26, cy - 0.95, cx - 0.26, cy - 0.95], { fill: '#1c2a4a', stroke: INK, lw: 'fine' }); if (g.px > 16) { g.line(cx - 0.2, cy - 0.08, cx - 0.25, cy - 0.9, { stroke: GILT, lw: 'fine' }); g.line(cx + 0.2, cy - 0.08, cx + 0.25, cy - 0.9, { stroke: GILT, lw: 'fine' }); g.rect(cx - 0.27, cy - 0.98, 0.54, 0.06, '#e9e2d0'); }
    g.path(function (c) { c.moveTo(cx - 0.32, cy + 0.12); c.quadraticCurveTo(cx, cy + 0.36, cx + 0.32, cy + 0.12); c.closePath(); }, { fill: P.BLACK, stroke: INK, lw: 'hair' });
    /* chart rack and a sea chest */
    g.rect(-1.95, f(-1.95) + 1.3, 1.1, 0.45, { fill: '#6a3d27', stroke: INK, lw: 'fine' }); if (g.px > 16) for (var i = 0; i < 5; i++) g.circle(-1.85 + i * 0.22, f(-1.95) + 1.52, 0.08, { fill: '#e9e2d0', stroke: INK, lw: 'hair' });
    g.rect(-0.85, f(-0.85), 0.75, 0.45, { fill: '#3d5a6a', stroke: INK, lw: 'fine' }); g.rect(-0.87, f(-0.85) + 0.4, 0.79, 0.07, { fill: '#2d4250', stroke: INK, lw: 'hair' });
  });
});
