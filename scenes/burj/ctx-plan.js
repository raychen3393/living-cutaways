/* BURJ part — orientation aids: the removed near wing W3 as a dashed ghost, a 100 m height ruler on the far left,
   and the screen-fixed plan inset (dossier §2.9): three Y-plans (L5, L80, L140) with the dog-leg cut line and a dot
   that follows the altitude of the view. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, Y = G.Y, INK = XS.INK, P = G.P;
  /* ---- W3 ghost (in front of the cut, removed): dashed hairline ---- */
  S.front({ z: 6, name: 'W3 ghost', bbox: [-36, 0, -11, 600], minPx: 0.9 }, function (g) {
    var pts = [[-35, 0]], i; for (i = 0; i < G.T3.length; i++) { pts.push([pts[pts.length - 1][0], G.T3[i][0]]); pts.push([G.T3[i][1], G.T3[i][0]]); }
    pts.push([-14.75, 595]); g.polyline(pts, { stroke: '#2b3a67', lw: 'fine', dash: [5, 4], alpha: 0.55 });
    if (g.px > 3) g.text('removed near wing (W3)', -31, 30, { size: 1.2, fill: '#2b3a67', rot: Math.PI / 2, alpha: 0.6 });
  });
  /* ---- height ruler ---- */
  S.back({ z: -10, name: 'ruler', bbox: [-440, -2, -420, 830] }, function (g) {
    g.line(-432, 0, -432, 828, { stroke: '#5c6b80', lw: 'hair', alpha: 0.7 });
    for (var h = 0; h <= 800; h += 100) { g.line(-432, h, -427, h, { stroke: '#5c6b80', lw: 'fine' }); if (h) g.text(h + ' m', -426, h, { px: 11, fill: '#3d4a60', align: 'left', minPx: 0 }); }
    g.line(-432, 828, -425, 828, { stroke: P.fire, lw: 'fine' }); g.text('828 m', -424, 828, { px: 11, fill: P.fire, align: 'left', minPx: 0 });
  });
  /* ---- plan inset ---- */
  function radius(T, y, r0, conv) { var r = r0, i; for (i = 0; i < T.length; i++) if (y >= T[i][0] - 0.05) r = conv(T[i][1]); return r; }
  function tips(y) { return [radius(G.T1, y, 52, function (v) { return v; }), radius(G.T2, y, 52, function (v) { return 2 * (-v - 9); }), radius(G.T3, y, 52, function (v) { return 2 * (-v - 9); })]; }
  function wing(a, R) {                                   // polygon of one wing in plan metres: half-width 11 at the core → 7 at the nose, round nose
    var c = Math.cos(a), s = Math.sin(a), out = [], k, L = R - 7;
    function p(u, v) { out.push(u * c - v * s, u * s + v * c); }
    p(4, -11); p(L, -7); for (k = 1; k < 8; k++) { var th = -Math.PI / 2 + Math.PI * k / 8; p(L + 7 * Math.cos(th), 7 * Math.sin(th)); } p(L, 7); p(4, 11);
    return out;
  }
  var LV = [[5, 'L5'], [80, 'L80'], [140, 'L140']], PL = LV.map(function (l) { var y = Y[l[0]] + 0.1, t = tips(y); return { n: l[0], y: y, label: l[1], w: [wing(0, t[0]), wing(2 * Math.PI / 3, t[1]), wing(4 * Math.PI / 3, t[2])] }; });
  var HEX = []; for (var k = 0; k < 6; k++) HEX.push(11.5 * Math.cos(k * Math.PI / 3), 11.5 * Math.sin(k * Math.PI / 3));
  var buf = [];
  function tr(pts, ox, oy, sc) { buf.length = 0; for (var i = 0; i < pts.length; i += 2) buf.push(ox + pts[i] * sc, oy + pts[i + 1] * sc); return buf; }
  S.fx({ z: 90, name: 'plan inset', bbox: false }, function (g, t) {
    if (S.actionRunning('ride') || S.actionRunning('jack') || !S.labelsOn()) return;      // round 4: documented S.labelsOn() replaces the XS.rt.labels read
    var v = g.view, u = 1 / g.px, W = 210, H = 330, x0 = v.x1 - (W + 16) * u, y1 = v.y1 - 64 * u, y0 = y1 - H * u, sc = 0.85 * u, cy = (v.y0 + v.y1) / 2, cur = cy < 100 ? 0 : cy < 300 ? 1 : 2, i;
    g.rrect(x0, y0, W * u, H * u, 6 * u, { fill: '#f6f1e6', alpha: 0.92, stroke: '#8d969c', lw: 1 });
    g.text('PLAN · cut line', x0 + 10 * u, y1 - 13 * u, { px: 10, fill: '#3d4a60', align: 'left', font: 'mono', minPx: 0 });
    PL.forEach(function (pl, j) {
      var ox = x0 + 92 * u, oy = y1 - (66 + (2 - j) * 94) * u, on = j === cur;
      pl.w.forEach(function (w, wi) { g.poly(tr(w, ox, oy, sc), { fill: wi === 2 ? '#e9e4da' : on ? '#cfd8de' : '#dde2e5', stroke: wi === 2 ? '#9aa3ab' : '#59616d', lw: 0.8, dash: wi === 2 ? [3, 2] : undefined }); });
      g.poly(tr(HEX, ox, oy, sc), { fill: on ? '#aab3ba' : '#c3c9cd', stroke: '#59616d', lw: 0.8 });
      /* the stepped cut: along W1 at plan-y +4, dog-leg to the centre, out at 180° */
      g.polyline([[ox + 60 * sc, oy + 4 * sc], [ox + 8 * sc, oy + 4 * sc], [ox, oy], [ox - 40 * sc, oy]], { stroke: P.fire, lw: 1.4, dash: [5, 2] });
      g.text(pl.label, ox + 62 * u, oy - 28 * u, { px: 10, fill: on ? INK : '#59616d', align: 'left', weight: on ? 700 : 400, minPx: 0 });
      if (j === 2) { g.text('W1 cut', ox + 40 * u, oy + 10 * u, { px: 9, fill: '#3d4a60', align: 'left', minPx: 0 }); g.text('W2 beyond', ox - 84 * u, oy + 36 * u, { px: 9, fill: '#3d4a60', align: 'left', minPx: 0 }); g.text('W3 removed', ox - 84 * u, oy - 38 * u, { px: 9, fill: '#8d969c', align: 'left', minPx: 0 }); }
    });
    /* altitude bar */
    var bx = x0 + 196 * u, ba = y0 + 18 * u, bb = y1 - 26 * u, f = XS.clamp(cy / 828, 0, 1);
    g.line(bx, ba, bx, bb, { stroke: '#8d969c', lw: 1 }); g.circle(bx, ba + (bb - ba) * f, 3.5 * u, { fill: P.fire });
    g.text(Math.round(Math.max(0, cy)) + ' m', bx - 4 * u, ba + (bb - ba) * f + 9 * u, { px: 9, fill: P.fire, align: 'right', minPx: 0, halo: '#f6f1e6' });
    /* view arrow: looking toward +plan-y */
    g.polyline([[x0 + 14 * u, y0 + 16 * u], [x0 + 14 * u, y0 + 34 * u]], { stroke: '#3d4a60', lw: 1 }); g.poly([x0 + 10 * u, y0 + 30 * u, x0 + 18 * u, y0 + 30 * u, x0 + 14 * u, y0 + 36 * u], '#3d4a60');
  });
});
