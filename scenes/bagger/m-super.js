/* BAGGER part: the slewing superstructure except the wheel boom.
   Turntable house (Z8), deck, tower/stair/lift (Z13), main cabin (Z7), masts and ropes (Z14, Z15), counterweight boom,
   E-house (Z16, Z17), winch house (Z18), ballast (Z19), workshop, crew room, lockers, store (Z20..Z23), central chute (Z6 lower).
   Everything is drawn in m: coordinates inside G.inSuper (x foreshortened by cos phi). */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, K = XS.kit, INK = C.ink, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, TAU = XS.TAU;
  /* superstructure item with live culling against the view */
  function sup(o, bb, fn) {
    o.bbox = [bb[0] - 15, bb[1] - 1, bb[2] + 15, bb[3] + 1];
    return S.mid(o, function (g, t) { var st = S.state, c = cos(st.phi), v = g.view, x0 = min(bb[0] * c, bb[0]) - st.A - 1, x1 = max(bb[2] * c, bb[2]) - st.A + 1; if (x1 < v.x0 || x0 > v.x1 || bb[3] + 1 < v.y0 || bb[1] - 1 > v.y1) return; g.push().translate(-st.A, 0).scale(c, 1); fn(g, t); g.pop(); });
  }
  G.supItem = sup;
  var lit = function () { return S.state.lights > 0.5; };
  function lamp(g, x, y) { g.rect(x - 0.18, y - 0.12, 0.36, 0.12, { fill: lit() ? C.lamp : '#e8e2c4', stroke: INK, lw: 'hair' }); }
  function sign(g, x, y) { if (g.px < 12) return; g.poly([x, y, x + 0.42, y, x + 0.21, y + 0.38], { fill: '#e6c319', stroke: INK, lw: 'hair' }); if (g.px > 30) g.polyline([[x + 0.24, y + 0.3], [x + 0.17, y + 0.17], [x + 0.25, y + 0.17], [x + 0.19, y + 0.05]], { stroke: INK, lw: 'hair' }); }
  function ext(g, x, y) { if (g.px < 12) return; g.rrect(x, y, 0.16, 0.5, 0.05, { fill: '#c8322c', stroke: INK, lw: 'hair' }); }

  /* ============================ masts, stays, hoist ropes ============================ */
  sup({ z: 15, name: 'masts+ropes' }, [-62, 14, 66, 97], function (g) {
    var c = g.ctx, px = g.px, i, tk = G.tackle(), M1 = G.M1, M2 = G.M2, st = S.state;
    // stays: mast tie (twin), backstays (twin) to the counterweight boom anchor
    G.rope(g, M1[0], M1[1] - 0.3, M2[0], M2[1] - 0.3, 1.2); G.rope(g, M1[0], M1[1] + 0.3, M2[0], M2[1] + 0.3, 1.2);
    G.rope(g, M2[0] - 0.3, M2[1], 63.7, 36.5, 1.3); G.rope(g, M2[0] + 0.3, M2[1], 64.3, 36.5, 1.3);
    // hoist rope: winch -> roof slot sheave -> M2 -> M1 -> tackle
       // (drawn after the mast heads below, wrapped round the sheaves)
    // multi-part tackle M1 -> travelling block T, pendants T -> boom
    c.beginPath(); for (i = 0; i < 6; i++) { var o = (i - 2.5) * 0.18; c.moveTo(M1[0] - 0.2 + o, M1[1] - 3.2); c.lineTo(tk.t[0] + o, tk.t[1]); } c.lineWidth = max(0.7 / px, 0.05); c.strokeStyle = '#3b4250'; c.stroke();
    G.rope(g, tk.t[0] - 0.25, tk.t[1], tk.b[0] - 0.25, tk.b[1], 1.5); G.rope(g, tk.t[0] + 0.25, tk.t[1], tk.b[0] + 0.25, tk.b[1], 1.5);
    g.push().translate(tk.t[0], tk.t[1]).rotate(Math.atan2(M1[1] - tk.t[1], M1[0] - tk.t[0]) - PI / 2); g.rrect(-0.85, -0.9, 1.7, 1.9, 0.3, { fill: C.yel, stroke: INK, lw: 'fine' }); if (px > 6) { g.circle(0, 0.3, 0.55, { fill: C.gear, stroke: INK, lw: 'hair' }); var ba = st.drum * 0.5; for (i = 0; i < 3; i++) g.line(-0.5 * cos(ba + i * 1.05), 0.3 - 0.5 * sin(ba + i * 1.05), 0.5 * cos(ba + i * 1.05), 0.3 + 0.5 * sin(ba + i * 1.05), { stroke: '#3b4250', lw: 'hair' }); g.circle(0, 0.3, 0.13, { fill: C.steelL, stroke: INK, lw: 'hair' }); g.rect(-0.6, -0.95, 1.2, 0.3, { fill: C.steelS, stroke: INK, lw: 'hair' }); if (px > 16) { g.dots([-0.65, 0.85, 0.65, 0.85, -0.65, -0.3, 0.65, -0.3], 0.05, { fill: '#3b3a36' }); } } g.pop();
    // mast 1 (A-frame of two tubular legs, seen as one tapering lattice leg), mast 2
    function mast(f, h, w0, w1, n) {
      var dx = h[0] - f[0], dy = h[1] - f[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, a = [], b = [], k, ux = dx / L, uy = dy / L;
      for (k = 0; k <= n; k++) { var u = k / n, w = (w0 + (w1 - w0) * u) / 2; a.push([f[0] + dx * u + nx * w, f[1] + dy * u + ny * w]); b.push([f[0] + dx * u - nx * w, f[1] + dy * u - ny * w]); }
      // far leg of the A-frame, offset by the oblique depth cue and drawn paler behind
      if (px > 2.5) { c.beginPath(); c.moveTo(a[0][0] + 0.5, a[0][1] + 0.25); c.lineTo(a[n][0] + 0.25, a[n][1] + 0.12); c.moveTo(b[0][0] + 0.5, b[0][1] + 0.25); c.lineTo(b[n][0] + 0.25, b[n][1] + 0.12); c.lineWidth = 0.28; c.strokeStyle = '#a3a294'; c.stroke(); }
      g.poly([a[0][0], a[0][1], a[n][0], a[n][1], b[n][0], b[n][1], b[0][0], b[0][1]], { fill: C.steelL, alpha: 0.35 });
      G.lattice(g, a, b, { type: 'x', w: 0.42, gusset: false });
      if (px > 18) { // splice flanges every 4 bays and bolt dots on the chords
        c.beginPath(); for (k = 4; k < n; k += 4) { c.moveTo(a[k][0] - ux * 0.25 + nx * 0.3, a[k][1] - uy * 0.25 + ny * 0.3); c.lineTo(a[k][0] - ux * 0.25 - nx * 0.3, a[k][1] - uy * 0.25 - ny * 0.3); c.moveTo(b[k][0] - ux * 0.25 + nx * 0.3, b[k][1] - uy * 0.25 + ny * 0.3); c.lineTo(b[k][0] - ux * 0.25 - nx * 0.3, b[k][1] - uy * 0.25 - ny * 0.3); }
        c.lineWidth = 0.09; c.strokeStyle = INK; c.stroke(); }
      // ladder and rest platforms every 6 m of height
      if (px > 4) for (k = 1; k * 6 < dy; k++) { var uu = k * 6 / dy, x = f[0] + dx * uu, y = f[1] + dy * uu; g.rect(x - 1.3, y - 0.1, 2.6, 0.14, { fill: C.steelS, stroke: INK, lw: 'hair' }); G.rail(g, x - 1.3, y, x + 1.3, y, 1.0); }
      if (px > 8) { var lx0 = f[0] + nx * w0 * 0.15, ly0 = f[1] + ny * w0 * 0.15, lx1 = h[0] + nx * w1 * 0.15, ly1 = h[1] + ny * w1 * 0.15; g.line(lx0, ly0, lx1, ly1, { stroke: C.yel, lw: 'fine' }); if (px > 20) { c.beginPath(); for (k = 0.3; k < L; k += 0.3) { c.moveTo(lx0 + ux * k - nx * 0.2, ly0 + uy * k - ny * 0.2); c.lineTo(lx0 + ux * k + nx * 0.2, ly0 + uy * k + ny * 0.2); } c.lineWidth = 0.04; c.strokeStyle = C.yel; c.stroke(); } }
    }
    mast(G.F1, [M1[0], M1[1] - 1.6], 1.8, 1.0, 24); mast(G.F2, [M2[0], M2[1] - 1.2], 1.5, 0.9, 16);
    // sheave: rim, spokes turning with the rope, hub
    function sheave(x, y, r, ang) { g.circle(x, y, r, { fill: C.gear, stroke: INK, lw: 'fine' }); if (px * r > 6) { g.circle(x, y, r * 0.82, { stroke: '#3b4250', lw: 'hair' }); c.beginPath(); for (var j = 0; j < 6; j++) { var aj = ang + j * PI / 3; c.moveTo(x + r * 0.2 * cos(aj), y + r * 0.2 * sin(aj)); c.lineTo(x + r * 0.8 * cos(aj), y + r * 0.8 * sin(aj)); } c.lineWidth = max(0.05, 0.6 / px); c.strokeStyle = '#3b4250'; c.stroke(); g.circle(x, y, r * 0.22, { fill: C.steelL, stroke: INK, lw: 'hair' }); } }
    function bolts(pts) { if (px < 16) return; c.beginPath(); for (var j = 0; j < pts.length; j += 2) { c.moveTo(pts[j] + 0.06, pts[j + 1]); c.arc(pts[j], pts[j + 1], 0.06, 0, 6.3); } c.fillStyle = '#3b3a36'; c.fill(); }
    var sang = st.drum * 0.6;
    // mast 1 head: platform, head frame, rope-deflection sheave, upper tackle block (12 sheaves on one axle), light, rod, anemometer
    g.rect(M1[0] - 1.9, M1[1] - 2.0, 3.8, 0.16, { fill: C.steelS, stroke: INK, lw: 'fine' }); G.rail(g, M1[0] - 1.9, M1[1] - 1.84, M1[0] + 1.9, M1[1] - 1.84, 1.0);
    g.poly([M1[0] - 1.2, M1[1] - 1.84, M1[0] + 1.3, M1[1] - 1.84, M1[0] + 1.0, M1[1] - 0.1, M1[0] - 0.4, M1[1] + 0.05], { fill: C.steel, stroke: INK, lw: 'obj' });
    if (px > 5) g.shadePoly([M1[0] + 0.5, M1[1] - 1.84, M1[0] + 1.3, M1[1] - 1.84, M1[0] + 1.0, M1[1] - 0.1, M1[0] + 0.6, M1[1] - 0.05], 0.14);
    sheave(M1[0] + 0.35, M1[1] - 0.55, 0.62, sang);                                   // hoist-rope deflection sheave
    // upper tackle block hanging under the head, cheek plates, axle
    var bx = M1[0] - 0.2, by = M1[1] - 2.7;
    g.rrect(bx - 0.75, by - 0.75, 1.5, 1.5, 0.25, { fill: C.yel, stroke: INK, lw: 'fine' }); sheave(bx, by, 0.55, -sang); bolts([bx - 0.55, by + 0.55, bx + 0.55, by + 0.55, bx - 0.55, by - 0.55, bx + 0.55, by - 0.55]);
    g.line(bx, by + 0.75, M1[0] - 0.2, M1[1] - 1.84, { stroke: INK, lw: 'obj' });
    // obstruction light: red lens on a short post, glows at night
    g.rect(M1[0] - 0.05, M1[1], 0.1, 0.35, { fill: C.steelS }); g.rrect(M1[0] - 0.16, M1[1] + 0.32, 0.32, 0.3, 0.1, { fill: C.red, stroke: INK, lw: 'hair' });
    g.line(M1[0] + 0.7, M1[1] - 0.2, M1[0] + 0.7, M1[1] + 2.2, { stroke: INK, lw: 'fine' });
    if (px > 9) { var aa = g.t * 5; g.line(M1[0] - 0.9, M1[1] - 0.1, M1[0] - 0.9, M1[1] + 0.8, { stroke: INK, lw: 'hair' }); for (i = 0; i < 3; i++) { var ca = aa + i * 2.09; g.line(M1[0] - 0.9, M1[1] + 0.8, M1[0] - 0.9 + 0.3 * cos(ca), M1[1] + 0.8 + 0.06 * sin(ca), { stroke: INK, lw: 'hair' }); g.circle(M1[0] - 0.9 + 0.3 * cos(ca), M1[1] + 0.8 + 0.06 * sin(ca), 0.06, { fill: '#f4f2ea', stroke: INK, lw: 'hair' }); } }
    // mast 2 head: twin deflection sheaves, eye-bar stay anchors, platform
    g.rect(M2[0] - 1.6, M2[1] - 1.6, 3.2, 0.16, { fill: C.steelS, stroke: INK, lw: 'fine' }); G.rail(g, M2[0] - 1.6, M2[1] - 1.44, M2[0] + 1.6, M2[1] - 1.44, 1.0);
    g.poly([M2[0] - 1.0, M2[1] - 1.44, M2[0] + 1.1, M2[1] - 1.44, M2[0] + 0.7, M2[1] + 0.8, M2[0] - 0.7, M2[1] + 0.8], { fill: C.steel, stroke: INK, lw: 'obj' });
    sheave(M2[0] - 0.25, M2[1] + 0.05, 0.55, sang); sheave(M2[0] + 0.45, M2[1] - 0.75, 0.42, sang * 1.3);
    bolts([M2[0] - 0.75, M2[1] - 1.25, M2[0] + 0.85, M2[1] - 1.25, M2[0] - 0.55, M2[1] + 0.6, M2[0] + 0.55, M2[1] + 0.6]);
    g.rect(M2[0] - 0.05, M2[1] + 0.8, 0.1, 0.3, { fill: C.steelS }); g.rrect(M2[0] - 0.15, M2[1] + 1.05, 0.3, 0.28, 0.1, { fill: C.red, stroke: INK, lw: 'hair' });
    if (px > 9) { g.circle(M2[0] + 0.9, M2[1] - 0.2, 0.16, { fill: '#d6d4c6', stroke: INK, lw: 'hair' }); g.circle(63.9, 36.9, 0.25, { fill: '#d6d4c6', stroke: INK, lw: 'hair' }); }
    // the hoist rope wrapped round its sheaves: roof-slot sheave -> over the main sheave at mast 2 -> across to the
    // deflection sheave at mast 1 -> down its far side into the upper tackle block. Tangents and wrap arcs are computed.
    (function () {
      var q0 = [42, 42.3, 0.45], q1 = [M2[0] - 0.25, M2[1] + 0.05, 0.55], q2 = [M1[0] + 0.35, M1[1] - 0.55, 0.62], q3 = [bx, by, 0.55];
      function tang(a, b, pick) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), k = Math.acos((a[2] - b[2]) / L), t1 = ph + k, t2 = ph - k, n1 = [cos(t1), sin(t1)], th = pick(n1) ? t1 : t2; return th; }
      var t01 = tang(q0, q1, function (n) { return n[0] > 0; }), t12 = tang(q1, q2, function (n) { return n[1] > 0; }), t23 = tang(q2, q3, function (n) { return n[0] < 0; });
      c.beginPath(); c.moveTo(q0[0] + q0[2] * cos(t01), q0[1] + q0[2] * sin(t01)); c.lineTo(q1[0] + q1[2] * cos(t01), q1[1] + q1[2] * sin(t01));
      c.arc(q1[0], q1[1], q1[2], t01, t12 < t01 ? t12 + 2 * PI : t12, false); c.lineTo(q2[0] + q2[2] * cos(t12), q2[1] + q2[2] * sin(t12));
      c.arc(q2[0], q2[1], q2[2], t12, t23 < t12 ? t23 + 2 * PI : t23, false); c.lineTo(q3[0] + q3[2] * cos(t23), q3[1] + q3[2] * sin(t23));
      c.lineWidth = max(0.9 / px, 0.09); c.strokeStyle = '#3b4250'; c.lineJoin = 'round'; c.stroke();
    })();
    // stay sockets (open spelter sockets) at both mast heads and the backstay anchor
    if (px > 12) [[M1[0] + 0.9, M1[1] - 0.3], [M2[0] - 0.8, M2[1] - 0.3], [M2[0] + 0.5, M2[1] - 1.1], [64, 37.3]].forEach(function (q) { g.rrect(q[0] - 0.18, q[1] - 0.12, 0.36, 0.24, 0.06, { fill: C.steelS, stroke: INK, lw: 'hair' }); });
  });

  /* ============================ tower, stair, lift, head platform ============================ */
  sup({ z: 16, name: 'tower' }, [-12, 19.5, 12, 49], function (g, t) {
    var c = g.ctx, px = g.px, i;
    // bracing: horizontals at 30 and 36.5, K-diagonals
    function lx(y) { return -11 + (y - 20) * 6 / 26; } function rx(y) { return 11 - (y - 20) * 6 / 26; }
    var br = [[lx(30), 30, rx(30), 30], [lx(36.5), 36.5, rx(36.5), 36.5], [lx(20.5), 20.5, 0, 30], [rx(20.5), 20.5, 0, 30], [lx(30), 30, 0, 36.5], [rx(30), 30, 0, 36.5], [lx(36.5), 36.5, 0, 46], [rx(36.5), 36.5, 0, 46], [lx(41.5), 41.5, rx(41.5), 41.5]];
    c.beginPath(); br.forEach(function (b) { c.moveTo(b[0], b[1]); c.lineTo(b[2], b[3]); }); c.lineWidth = 0.5; c.strokeStyle = INK; c.stroke(); c.lineWidth = max(0.5 - 2.2 / px, 0.15); c.strokeStyle = C.steelS; c.stroke();
    // lift mast and cab (rack and pinion), tower stair zig-zag with landings every 3.25 m
    g.rect(1.3, 20, 0.4, 26.5, { fill: C.steelS, stroke: INK, lw: 'fine' }); if (px > 14) { c.beginPath(); for (i = 20.2; i < 46.4; i += 0.3) { c.moveTo(1.3, i); c.lineTo(1.45, i); } g.paint({ stroke: INK, lw: 'hair' }); }
    var ly = G.liftY(t); g.rect(1.7, ly, 1.2, 2.2, { fill: '#e8c21e', stroke: INK, lw: 'obj' }); if (px > 8) { g.rect(1.85, ly + 0.9, 0.9, 1.0, { fill: '#a9d3e0', stroke: INK, lw: 'hair' }); g.circle(1.62, ly + 1.9, 0.16, { fill: C.gear, stroke: INK, lw: 'hair' }); }
    if (px > 3) for (i = 0; i < 8; i++) { var y0 = 20 + i * 3.25, y1 = y0 + 3.25, xa = i % 2 ? 0.4 : -3.0, xb = i % 2 ? -3.0 : 0.4; G.stair(g, xa, y0, xb, y1); g.rect(xb - 0.5 + (i % 2 ? -0.5 : 0.5), y1 - 0.12, 1.0, 0.12, { fill: C.steelS, stroke: INK, lw: 'hair' }); }
    // box legs with access doors
    [[-1, lx], [1, rx]].forEach(function (L) { var f = L[1]; g.poly([f(20) - 0.8, 20, f(20) + 0.8, 20, f(46) + 0.8, 46, f(46) - 0.8, 46], { fill: C.steel, stroke: INK, lw: 'obj' }); g.shadePoly([f(20) + 0.3, 20, f(20) + 0.8, 20, f(46) + 0.8, 46, f(46) + 0.3, 46], 0.14); if (px > 9) for (i = 23; i < 46; i += 6.5) { g.line(f(i) - 0.8, i, f(i) + 0.8, i, { stroke: C.steelS, lw: 'hair' }); } if (px > 12) g.rect(f(20.2) - 0.35, 20.1, 0.7, 1.8, { fill: C.steelS, stroke: INK, lw: 'hair' }); });
    // machine number painted once, stacked, down the right box leg (no separate board)
    [['2', 27.2], ['9', 25.5], ['3', 23.8]].forEach(function (d) { g.text(d[0], rx(d[1]), d[1], { size: 1.45, fill: C.num, align: 'center', baseline: 'middle', font: 'display', weight: 700, minPx: 4 }); });
    // head platform: mast hinges, windsock, wind gauge
    g.rect(-6, 46, 12, 2, { fill: C.steel, stroke: INK, lw: 'obj' }); g.light(-6, 47.6, 12, 0.4, 0.25); G.rail(g, -6, 48, 6, 48);
    g.circle(-5, 47, 0.55, { fill: C.gear, stroke: INK, lw: 'fine' }); g.circle(5, 47, 0.55, { fill: C.gear, stroke: INK, lw: 'fine' });
    if (px > 5) { g.line(2.5, 48, 2.5, 50.6, { stroke: INK, lw: 'fine' }); var w = 0.15 * sin(t * 2.3); g.poly([2.5, 50.6, 4.3, 50.3 + w, 4.3, 49.95 + w, 2.5, 50.1], { fill: '#f07a1a', stroke: INK, lw: 'hair' }); g.rect(2.9, 50.52 + w * 0.2, 0.4, 0.5 - 0.1, { fill: '#f4f2ea' }); }
    // cable riser up the rear leg
    if (px > 6) g.polyline([[12.0, 20], [rx(30) + 0.95, 30], [10.6, 36.5]], { stroke: '#22252b', lw: 'obj' });
  });
  G.liftY = function (t) { var p = (t + 20) % 124; return p < 12 ? 20 : p < 56 ? 20 + (p - 12) * 0.6023 : p < 68 ? 46.5 : 46.5 - (p - 68) * 0.6023 > 20 ? 46.5 - (p - 68) * 0.6023 : 20; };

  /* ============================ Z7: main control cabin (W5) ============================ */
  sup({ z: 17, name: 'main cabin' }, [-15.5, 29, -8, 35], function (g, t) {
    var px = g.px, Q = G.CAB, i;
    g.poly([-9, 29.2, -11.5, 29.2, -9, 27.2], { fill: C.steelS, stroke: INK, lw: 'fine' }); g.rect(-15.2, 29.75, 6.6, 0.25, { fill: C.steelS, stroke: INK, lw: 'fine' });
    G.room(g, Q.x0, Q.y0, Q.x1, Q.y1, '#e6e2d2', '#8d9390');
    g.poly([-15, 30.9, -15.6, 31.3, -15.6, 33.4, -15, 33.4], { fill: '#a9d3e0', stroke: INK, lw: 'fine', alpha: 0.9 });
    if (px > 5) {
      g.rect(-14.7, 30.12, 0.9, 0.85, { fill: '#b8b0a0', stroke: INK, lw: 'fine' }); g.rect(-14.8, 30.97, 2.6, 0.08, { fill: '#6e5a48', stroke: INK, lw: 'hair' });
      for (i = 0; i < 5; i++) K.screen(g, -14.7 + i * 0.5, 31.1, 0.44, 0.36, { kind: i === 1 ? 'map' : i === 3 ? 'graph' : 'lines', seed: i + 2 });
      K.chair(g, -12.6, 30.12, { type: 'office', facing: -1 }); K.chair(g, -11.4, 30.12, { type: 'office', facing: -1 });   // her seat; the spare is the shift-change seat (A3)
      // mimic board with lamps on the back wall, key cabinet, pinboard, kettle, binoculars
      g.rect(-11.4, 31.3, 2.0, 1.3, { fill: '#39424c', stroke: INK, lw: 'fine' }); if (px > 14) { g.polyline([[-11.2, 32.2], [-10.6, 32.2], [-10.6, 31.7], [-9.7, 31.7]], { stroke: '#5fd36a', lw: 'fine' }); for (i = 0; i < 8; i++) g.circle(-11.2 + i * 0.24, 31.45, 0.045, { fill: (i + Math.floor(t * 0.7)) % 5 ? '#5fd36a' : '#e23b2e' }); }
      if (px > 14) { g.rect(-12.6, 32.0, 0.8, 0.7, { fill: '#c9a878', stroke: INK, lw: 'hair' }); g.rect(-12.5, 32.3, 0.3, 0.32, { fill: '#f4f2ea' }); g.rect(-12.15, 32.1, 0.28, 0.3, { fill: '#f1d9a0' }); g.rect(-9.5, 30.12, 0.4, 1.0, { fill: '#8d9390', stroke: INK, lw: 'hair' }); g.rect(-10.3, 30.12, 0.7, 0.8, { fill: '#b8b0a0', stroke: INK, lw: 'hair' }); g.rrect(-10.15, 30.92, 0.22, 0.26, 0.05, { fill: '#d6d4c6', stroke: INK, lw: 'hair' }); }
      if (px > 30) { g.polyline([[-12.12, 32.14], [-12.0, 32.3], [-11.92, 32.16]], { stroke: '#56708a', lw: 'hair' }); g.circle(-11.98, 32.33, 0.03, { fill: '#e2b21c' }); g.rect(-13.9, 31.05, 0.3, 0.05, { fill: '#f4f2ea', stroke: INK, lw: 'hair' }); }
      lamp(g, -12, 33.3);
    }
    G.cutFrame(g, Q.x0, Q.y0, Q.x1, Q.y1); g.rect(Q.x0 - 0.1, Q.y1, 6.3, 0.22, { fill: C.clad, stroke: INK, lw: 'fine' });
    g.rect(-13.6, 33.62, 1.6, 0.55, { fill: '#b8bcc0', stroke: INK, lw: 'hair' });
  });

  /* ============================ counterweight boom truss + ballast box (W12) ============================ */
  sup({ z: 16, name: 'counterweight boom' }, [8, 23.5, 69, 37.5], function (g) {
    var B = G.CB, top = [], bot = [], i, px = g.px, c = g.ctx; top.push([8.2, B.y1]); bot.push([8.8, B.y0]);
    for (i = 12; i <= 68; i += 4) { top.push([i, B.y1]); bot.push([i, B.y0]); }
    G.lattice(g, top, bot, { type: 'w', w: 0.7 });
    // ballast box: cut window showing stacked slabs with chalk numbers, hazard bands on the end face
    var Q = G.BAL; g.rect(Q.x0, Q.y0, Q.x1 - Q.x0, Q.y1 - Q.y0, { fill: C.steelS, stroke: INK, lw: 'obj' });
    // the cut window shows the ballast in section: cast concrete blocks laid in courses (concrete poche, speckle hatch) with
    // loose iron-ore ballast tamped into the gaps and topping the stack
    g.rect(57, 25, 8.2, 10.4, { fill: '#6d6a62' });
    var bw = [2.6, 2.6, 2.6], yy, row; for (row = 0; row < 7; row++) { yy = 25.1 + row * 1.25; var off = row % 2 ? 1.3 : 0, xx = 57.1 - off;
      for (i = 0; i < 5; i++) { var xa = Math.max(57.1, xx + i * 2.75), xb = Math.min(65.1, xx + i * 2.75 + 2.65); if (xb - xa < 0.3) continue; g.rect(xa, yy, xb - xa, 1.15, { fill: (row + i) % 3 ? '#a3a197' : '#98968c', stroke: INK, lw: 'fine' }); if (px > 18) { g.rect(xa + (xb - xa) / 2 - 0.12, yy + 1.0, 0.24, 0.15, { fill: '#55585c' }); } } }
    G.hatch(g, 'stipple', 57.1, 25.1, 65.1, 33.8, '#6d6a62', 77);
    g.poly([57.1, 33.85, 58.6, 34.5, 60.4, 34.25, 62.2, 34.7, 64.0, 34.35, 65.1, 34.6, 65.1, 33.85], { fill: '#5b4a3e', stroke: INK, lw: 'hair' }); G.hatch(g, 'pebble', 57.1, 33.85, 65.1, 34.7, '#3c3029', 78);
    G.cutFrame(g, 57, 25, 65.2, 35.4);
    c.save(); c.beginPath(); c.rect(66, Q.y0, 2, Q.y1 - Q.y0); c.clip(); for (i = 0; i < 12; i++) g.poly([66, Q.y0 + i * 2 - 2, 68, Q.y0 + i * 2, 68, Q.y0 + i * 2 + 1, 66, Q.y0 + i * 2 - 1], { fill: i % 1 === 0 ? '#c8322c' : '#fff' }); c.restore(); g.rect(66, Q.y0, 2, Q.y1 - Q.y0, { stroke: INK, lw: 'fine' });
    g.rect(60.5, 36.5, 1.2, 0.25, { fill: C.steel, stroke: INK, lw: 'hair' }); if (px > 6) K.ladder(g, 55.6, 30, 36.5, { color: C.yel });
    G.walk(g, 44, 36.62, 56, 36.62);
    if (px > 12 && S.state.night > 0.5) { g.ellipse(50, 37.0, 0.18, 0.3, { fill: '#b8a888', stroke: INK, lw: 'hair' }); g.circle(50, 37.34, 0.17, { fill: '#c9b998', stroke: INK, lw: 'hair' }); }   // the owl
  });

  /* ============================ rooms between the chords (W13): workshop, crew room, lockers/WC, store ============================ */
  sup({ z: 17, name: 'workshop' }, [12, 30, 24, 36.5], function (g, t) {
    var px = g.px, y = G.CB.fl, i; G.room(g, 12, y, 24, G.CB.ceil, '#b9cbb0', C.mfloor);
    if (px > 4) {
      K.table(g, 12.5, y + 0.12, 2.6, { items: 'tools', color: '#7d6a4f', h: 0.9 }); g.rect(13.0, y + 1.02, 0.4, 0.3, { fill: C.motor, stroke: INK, lw: 'hair' });
      g.rect(15.6, y + 0.12, 0.5, 1.9, { fill: '#4f6a58', stroke: INK, lw: 'fine' }); g.rect(15.35, y + 1.7, 1.0, 0.4, { fill: '#4f6a58', stroke: INK, lw: 'hair' }); g.rect(15.4, y + 0.9, 0.9, 0.08, { fill: C.gear, stroke: INK, lw: 'hair' });
      g.rect(17.2, y + 0.12, 0.9, 0.9, { fill: '#8d9390', stroke: INK, lw: 'fine' }); K.wheel(g, 17.65, y + 1.2, 0.2, t * 30, { solid: true, color: '#9a9c98' });
      // welding set, screen, chained gas bottles
      g.rect(19.0, y + 0.12, 0.8, 0.7, { fill: '#c8322c', stroke: INK, lw: 'fine' }); g.rect(20.1, y + 0.12, 0.08, 2.0, { fill: INK }); g.rect(20.1, y + 0.5, 1.5, 1.6, { fill: '#b0553a', alpha: 0.55, stroke: INK, lw: 'hair' });
      g.rrect(21.9, y + 0.12, 0.26, 1.5, 0.1, { fill: '#3f6f9a', stroke: INK, lw: 'hair' }); g.rrect(22.2, y + 0.12, 0.26, 1.5, 0.1, { fill: '#8a2c22', stroke: INK, lw: 'hair' });
      // shelving of spare idler rollers stacked like logs, tooth pallet, chain hoist on a roof beam, oil drums
      g.rect(12.3, y + 2.6, 4.4, 0.08, { fill: C.gear }); g.rect(12.3, y + 3.6, 4.4, 0.08, { fill: C.gear });
      if (px > 8) for (i = 0; i < 20; i++) g.circle(12.5 + (i % 10) * 0.42, y + 2.78 + Math.floor(i / 10) * 1.0, 0.1 + 0.0, { fill: '#9aa0a6', stroke: INK, lw: 'hair' });
      K.pallet(g, 22.6, y + 0.12, 1.1); if (px > 10) for (i = 0; i < 6; i++) g.poly([22.7 + (i % 3) * 0.33, y + 0.28 + Math.floor(i / 3) * 0.2, 22.98 + (i % 3) * 0.33, y + 0.28 + Math.floor(i / 3) * 0.2, 22.84 + (i % 3) * 0.33, y + 0.5 + Math.floor(i / 3) * 0.2], { fill: '#c9c2b4', stroke: INK, lw: 'hair' });
      g.rect(12, G.CB.ceil - 0.5, 12, 0.14, { fill: C.steelS }); K.hook(g, 18.6, G.CB.ceil - 0.5, y + 3.2, { size: 0.25 });
      K.drum(g, 23.3, y + 1.0 - 0.88, { color: '#3f6f9a' });
      if (px > 20) { g.rect(16.9, y + 3.0, 0.5, 0.7, { fill: '#f4f2ea', stroke: INK, lw: 'hair' }); g.rect(16.9, y + 3.5, 0.5, 0.2, { fill: '#c8322c' }); ext(g, 23.75, y + 1.4); }
      lamp(g, 15, G.CB.ceil - 0.02); lamp(g, 21, G.CB.ceil - 0.02);
    }
    G.cutFrame(g, 12, y, 24, G.CB.ceil);
  });
  sup({ z: 17, name: 'crew room' }, [24, 30, 33, 36.5], function (g, t) {
    var px = g.px, y = G.CB.fl, f = y + 0.12; G.room(g, 24, y, 33, G.CB.ceil, '#efe6c8', '#8d9390');
    if (px > 4) {
      K.window(g, 26.4, y + 1.5, 1.6, 1.3, { type: 'grid', cols: 2, rows: 1, lit: false }); if (px > 12) g.poly([26.4, y + 2.8, 26.9, y + 2.8, 26.5, y + 1.6, 26.4, y + 1.6], { fill: '#c86a4a', stroke: INK, lw: 'hair' });
      K.table(g, 27.2, f, 2.0, { items: 'food', color: '#9a7a52' }); K.chair(g, 27.0, f, { facing: 1 }); K.chair(g, 29.5, f, { facing: -1 }); K.chair(g, 27.9, f, { facing: 1 }); K.chair(g, 28.7, f, { facing: -1 });
      // kitchenette: sink, microwave, coffee machine, fridge
      g.rect(30.6, f, 2.2, 0.9, { fill: '#d6d4c6', stroke: INK, lw: 'fine' }); g.rect(32.0, f, 0.75, 1.75, { fill: '#f4f2ea', stroke: INK, lw: 'fine' });
      if (px > 10) { g.rect(30.7, f + 0.9, 0.55, 0.34, { fill: '#55585c', stroke: INK, lw: 'hair' }); g.rect(31.4, f + 0.9, 0.3, 0.42, { fill: '#2b2d33', stroke: INK, lw: 'hair' }); g.rect(31.48, f + 0.9, 0.14, 0.16, { fill: '#e8e2c4' }); g.line(32.05, f + 1.1, 32.7, f + 1.1, { stroke: INK, lw: 'hair' }); }
      g.rect(24.3, f, 1.6, 0.42, { fill: '#7d6a4f', stroke: INK, lw: 'fine' });  // bench
      if (px > 10) { g.rect(24.2, y + 2.1, 0.9, 0.9, { fill: '#c9a878', stroke: INK, lw: 'hair' }); g.rect(24.3, y + 2.5, 0.3, 0.4, { fill: '#f4f2ea' }); g.rect(24.68, y + 2.2, 0.3, 0.42, { fill: '#f6e8a8' }); g.rect(25.4, y + 2.2, 0.55, 0.6, { fill: '#f4f2ea', stroke: INK, lw: 'hair' }); g.rect(25.6, y + 2.42, 0.15, 0.05, { fill: '#c8322c' }); g.rect(25.65, y + 2.37, 0.05, 0.15, { fill: '#c8322c' });
        g.rect(24.25, y + 3.3, 1.8, 0.12, { fill: '#f07a1a', stroke: INK, lw: 'hair' });   // stretcher
        K.clock(g, 29.6, y + 2.9, 0.28); g.rect(30.0, y + 0.2, 0.5, 0.12, { fill: '#6e5a48' }); g.rect(30.05, f, 0.16, 0.3, { fill: '#3a2a22' }); g.rect(30.28, f, 0.16, 0.3, { fill: '#3a2a22' }); }
      if (px > 30) { [0, 1, 2, 3, 4].forEach(function (i) { g.rect(27.9 + i * 0.13, f + 0.76, 0.09, 0.012 * 5, { fill: i % 2 ? '#f4f2ea' : '#e0d8c0', stroke: INK, lw: 'hair' }); }); }   // card game
      lamp(g, 28.2, G.CB.ceil - 0.02);
    }
    G.cutFrame(g, 24, y, 33, G.CB.ceil);
  });
  sup({ z: 17, name: 'lockers+store' }, [33, 30, 44, 36.5], function (g) {
    var px = g.px, y = G.CB.fl, f = y + 0.12, i; G.room(g, 33, y, 36, G.CB.ceil, '#d5dde0', '#7d8a86'); G.room(g, 36, y, 44, G.CB.ceil, '#c9c5b5', '#6d6f70');
    if (px > 4) {
      K.locker(g, 33.15, f, 1.5, 1.9, { color: '#7fa0b8', n: 3 }); g.rect(34.9, f, 1.0, 2.1, { fill: '#e8e6dc', stroke: INK, lw: 'fine' }); if (px > 10) { g.circle(35.75, f + 1.0, 0.04, { fill: INK }); g.rect(34.2, f + 2.3, 0.5, 0.12, { fill: '#f4f2ea', stroke: INK, lw: 'hair' }); g.rect(33.3, y + 2.6, 0.3, 0.7, { fill: C.hivis, stroke: INK, lw: 'hair' }); g.rect(33.7, y + 2.6, 0.3, 0.7, { fill: C.hivis, stroke: INK, lw: 'hair' }); }
      // store: belt-splice material on racks, drums of belt cement, rolls of skirt rubber, grating panels, lamps
      K.shelf(g, 36.3, f, 2.6, 3.4, { goods: 'boxes', rows: 4 }); K.shelf(g, 39.1, f, 1.8, 3.4, { goods: 'parts', rows: 4 });
      K.drum(g, 41.2, f, { color: '#4f6a58' }); K.drum(g, 41.9, f, { color: '#4f6a58' }); g.circle(42.9, f + 0.45, 0.45, { fill: '#2b2d33', stroke: INK, lw: 'fine' }); g.circle(42.9, f + 0.45, 0.14, { fill: '#6d6f70', stroke: INK, lw: 'hair' }); g.circle(43.4, f + 1.2, 0.4, { fill: '#2b2d33', stroke: INK, lw: 'fine' });
      if (px > 8) for (i = 0; i < 5; i++) g.rect(41.0, f + 1.3 + i * 0.07, 1.6, 0.05, { fill: '#8f9399', stroke: INK, lw: 'hair' });
      lamp(g, 34.5, G.CB.ceil - 0.02); lamp(g, 40, G.CB.ceil - 0.02);
    }
    g.rect(35.94, y, 0.12, G.CB.ceil - y, { fill: INK }); G.cutFrame(g, 33, y, 44, G.CB.ceil);
  });

  /* ============================ Z16/Z17: electrical house (W11) ============================ */
  sup({ z: 17, name: 'e-house' }, [10.5, 36, 34, 47], function (g, t) {
    var px = g.px, E = G.EH, i, f0 = E.y0 + 0.12, f1 = E.y1 + 0.14, st = S.state;
    g.rect(E.x0 - 0.2, E.y0 - 0.1, E.x1 - E.x0 + 0.4, E.y2 - E.y0 + 0.3, { fill: C.clad, stroke: INK, lw: 'obj' });
    G.room(g, E.x0, E.y0, E.x1, E.y1, '#d9ddd6', '#8a8f92'); G.room(g, E.x0, E.y1, E.x1, E.y2, '#dfe2da', '#9aa0a4');
    if (px > 3.5) {
      // lower floor: three oil transformers in bunded bays, 30 kV line-up (6), 6 kV motor switchgear (8)
      for (i = 0; i < 3; i++) { var x = 12.3 + i * 3.0; g.rect(x - 0.2, f0, 2.8, 0.2, { fill: '#6d6f70', stroke: INK, lw: 'hair' }); g.rect(x, f0 + 0.2, 2.4, 2.3, { fill: '#7d8f86', stroke: INK, lw: 'fine' }); g.shade(x + 1.7, f0 + 0.2, 0.7, 2.3, 0.12);
        if (px > 8) { var k; for (k = 0; k < 9; k++) g.line(x + 0.2 + k * 0.25, f0 + 0.4, x + 0.2 + k * 0.25, f0 + 2.0, { stroke: '#56655e', lw: 'hair' }); g.rrect(x + 0.5, f0 + 2.6, 1.4, 0.4, 0.2, { fill: '#7d8f86', stroke: INK, lw: 'hair' }); [0.5, 1.2, 1.9].forEach(function (b) { g.rect(x + b - 0.06, f0 + 2.5, 0.12, 0.5, { fill: '#b56a3a', stroke: INK, lw: 'hair' }); }); }
        if (i < 2 && px > 6) g.rect(x + 2.62, f0, 0.1, 3.2, { fill: '#8a8f92' }); sign(g, x + 0.95, f0 + 1.0); }
      for (i = 0; i < 6; i++) { g.rect(22 + i * 0.84, f0, 0.8, 2.3, { fill: '#a9aeb2', stroke: INK, lw: 'fine' }); if (px > 10) { g.rect(22.12 + i * 0.84, f0 + 1.5, 0.56, 0.5, { fill: '#39424c', stroke: INK, lw: 'hair' }); g.circle(22.25 + i * 0.84, f0 + 1.3, 0.05, { fill: '#5fd36a' }); g.circle(22.45 + i * 0.84, f0 + 1.3, 0.05, { fill: '#e23b2e' }); g.rect(22.3 + i * 0.84, f0 + 0.7, 0.2, 0.3, { fill: INK }); } }
      for (i = 0; i < 8; i++) { var cx = 27.5 + i * 0.63; g.rect(cx, f0, 0.6, 2.3, { fill: '#b7b9a8', stroke: INK, lw: 'fine' }); if (px > 10) { g.rect(cx + 0.1, f0 + 1.6, 0.4, 0.4, { fill: '#39424c', stroke: INK, lw: 'hair' }); g.circle(cx + 0.3, f0 + 1.35, 0.05, { fill: (i === 0 && st.lock) ? '#e23b2e' : '#5fd36a' }); } }
      // isolation flag + padlock on the wheel-drive cubicle during the tooth change
      if (st.lock) { g.poly([27.8, f0 + 2.3, 27.8, f0 + 3.0, 28.5, f0 + 2.8, 27.8, f0 + 2.6], { fill: C.red, stroke: INK, lw: 'hair' }); if (px > 20) g.rect(27.74, f0 + 1.0, 0.1, 0.14, { fill: '#e2b21c', stroke: INK, lw: 'hair' }); }
      g.rect(21.8, f0 - 0.04, 11, 0.05, { fill: '#2b2d33' }); if (px > 12) { g.line(11.3, f0 + 2.9, 11.3, f0 + 1.2, { stroke: '#e2b21c', lw: 'fine' }); ext(g, 21.4, f0 + 0.9); ext(g, 32.75, f0 + 0.9); g.line(22, f0 + 0.03, 33, f0 + 0.03, { stroke: C.yel, lw: 'hair' }); }
      // upper floor: converter cubicles (10) with vent grilles, PLC racks, battery cabinet, air-conditioners, desk
      for (i = 0; i < 10; i++) { var ux = 11.4 + i * 0.92; g.rect(ux, f1, 0.88, 2.4, { fill: '#c4c8cc', stroke: INK, lw: 'fine' }); if (px > 10) { var k2; for (k2 = 0; k2 < 4; k2++) g.line(ux + 0.15, f1 + 0.2 + k2 * 0.09, ux + 0.73, f1 + 0.2 + k2 * 0.09, { stroke: '#6d7378', lw: 'hair' }); g.rect(ux + 0.2, f1 + 1.6, 0.48, 0.3, { fill: '#243240' }); g.circle(ux + 0.44, f1 + 1.35, 0.05, { fill: '#5fd36a' }); } }
      K.rack(g, 21.0, f1, 0.9, 2.3, { seed: 3 }); K.rack(g, 22.0, f1, 0.9, 2.3, { seed: 7 }); K.rack(g, 23.0, f1, 0.9, 2.3, { seed: 9 });
      g.rect(24.4, f1, 1.3, 1.9, { fill: '#9aa3a6', stroke: INK, lw: 'fine' }); if (px > 12) for (i = 0; i < 3; i++) g.rect(24.5, f1 + 0.15 + i * 0.6, 1.1, 0.45, { fill: '#55585c', stroke: INK, lw: 'hair' });
      K.table(g, 27.2, f1, 2.2, { items: 'papers', color: '#9aa0a4' }); K.chair(g, 28.2, f1, { type: 'office', facing: -1 }); if (px > 12) { g.rect(27.5, f1 + 0.76, 0.42, 0.03, { fill: '#55585c' }); g.rect(27.5, f1 + 0.79, 0.4, 0.28, { fill: '#243240', stroke: INK, lw: 'hair' }); }
      g.rect(30.6, f1 + 2.3, 1.4, 0.7, { fill: '#e8e6dc', stroke: INK, lw: 'fine' }); g.rect(31.4, f1, 1.3, 2.0, { fill: '#b7bcc0', stroke: INK, lw: 'fine' });
      if (px > 8) { g.rect(11, E.y1 - 0.06, 22, 0.06, { fill: '#22252b' }); lamp(g, 15, E.y1 - 0.08); lamp(g, 25, E.y1 - 0.08); lamp(g, 30, E.y1 - 0.08); lamp(g, 15, E.y2 - 0.02); lamp(g, 27, E.y2 - 0.02); }
      // internal stair between the floors
      G.stair(g, 30.2, f0, 33 - 0.3, E.y1 + 0.14);
    }
    g.rect(E.x0, E.y1 - 0.08, E.x1 - E.x0 - 3.4, 0.22, { fill: INK }); G.cutFrame(g, E.x0, E.y0, E.x1, E.y2);
    // roof: ventilator cowls and a davit
    [14, 19, 24, 29].forEach(function (x) { g.rect(x - 0.4, E.y2 + 0.2, 0.8, 0.5, { fill: C.steelS, stroke: INK, lw: 'fine' }); g.sector(x, E.y2 + 0.7, 0.6, 0, PI, { fill: C.clad, stroke: INK, lw: 'fine' }); });
    g.polyline([[32.3, E.y2 + 0.2], [32.3, E.y2 + 2.4], [34.2, E.y2 + 2.9]], { stroke: INK, lw: 'obj' }); g.line(34.2, E.y2 + 2.9, 34.2, E.y2 + 1.6, { stroke: INK, lw: 'hair' });
    // outside walkway and stair down to the room level and to the tower
    G.walk(g, 33, 36.62, 36, 36.62);
  });

  /* ============================ Z18: hoist winch house ============================ */
  sup({ z: 17, name: 'winch house' }, [35.5, 36, 53.5, 44], function (g, t) {
    var px = g.px, Wn = G.WH, f = Wn.y0 + 0.12, st = S.state, a = st.drum;
    g.rect(Wn.x0 - 0.15, Wn.y0 - 0.1, Wn.x1 - Wn.x0 + 0.3, Wn.y1 - Wn.y0 + 0.3, { fill: C.clad, stroke: INK, lw: 'obj' });
    G.room(g, Wn.x0, Wn.y0, Wn.x1, Wn.y1, C.mwall, C.mfloor);
    // rope up through the roof slot via the load-cell deflection sheave
    // drum seen end-on: the big gear ring on its far flange shows round the near flange; three layers of rope on the grooved
    // barrel; the rope pays off the barrel at the tangent toward the load-cell sheave and up through the roof slot
    var DX = Wn.dx, DY = Wn.dy, RR = 1.32, sx = 42, sy = 42.3, sr = 0.45, al = Math.atan2(sy - DY, sx - DX), D = Math.hypot(sx - DX, sy - DY), tg = al + Math.acos((RR - sr) / D);
    g.rect(DX - 2.1, f, 4.2, 0.5, { fill: '#55585c', stroke: INK, lw: 'fine' }); g.poly([DX - 1.3, f + 0.5, DX - 0.5, DY, DX + 0.5, DY, DX + 1.3, f + 0.5], { fill: C.steelS, stroke: INK, lw: 'fine' });
    K.gear(g, DX, DY, 1.78, 56, a, { color: C.gear, spokes: 0 });
    g.circle(DX, DY, 1.56, { fill: C.steel, stroke: INK, lw: 'obj' });
    var c2 = g.ctx; if (px > 9) { c2.beginPath(); for (var bi = 0; bi < 16; bi++) { var ba = a + bi * XS.TAU / 16, bx = DX + 1.45 * cos(ba), by = DY + 1.45 * sin(ba); c2.moveTo(bx + 0.04, by); c2.arc(bx, by, 0.04, 0, 6.3); } c2.fillStyle = INK; c2.fill(); }
    g.circle(DX, DY, RR, { fill: '#3b4250', stroke: INK, lw: 'fine' });
    if (px > 7) { c2.beginPath(); [1.04, 1.18].forEach(function (r) { c2.moveTo(DX + r, DY); c2.arc(DX, DY, r, 0, 6.3); }); c2.lineWidth = 1 / px; c2.strokeStyle = '#7d8696'; c2.stroke();
      c2.beginPath(); for (bi = 0; bi < 36; bi++) { var ra = -a * 1 + bi * XS.TAU / 36, r0 = 0.92 + 0.14 * (bi % 3); c2.moveTo(DX + r0 * cos(ra), DY + r0 * sin(ra)); c2.lineTo(DX + (r0 + 0.1) * cos(ra + 0.05), DY + (r0 + 0.1) * sin(ra + 0.05)); } c2.lineWidth = 1 / px; c2.strokeStyle = '#99a2b0'; c2.stroke(); }
    g.circle(DX, DY, 0.9, { fill: '#8a8c8a', stroke: INK, lw: 'fine' }); K.winch(g, DX, DY, 0.75, a, { color: '#a3a59f' }); g.circle(DX, DY, 0.22, { fill: C.gear, stroke: INK, lw: 'fine' });
    G.rope(g, DX + RR * cos(tg), DY + RR * sin(tg), sx + sr * cos(tg), sy + sr * sin(tg), 1, '#3b4250'); K.pulley(g, sx, sy, sr, a * 4, { color: C.gear }); G.rope(g, sx - sr, sy, sx - sr, Wn.y1 + 0.3, 1, '#3b4250');
    var gp = K.meshPos(DX, DY, 1.78, 56, 14, 0.18); K.gear(g, gp.x, gp.y, gp.r, 14, K.meshAngle(a, 56, 14, 0.18), { color: '#c9c2b4' });
    if (px > 8) { // rope-dressing box with brush on the drum, fitter's toolbox, heater, wall log and the rope-change chart
      g.rect(DX - 0.35, DY - RR - 0.45, 0.7, 0.32, { fill: '#e2a81c', stroke: INK, lw: 'hair' }); K.toolbox(g, 51.2, f);
      g.rect(52.2, f + 0.3, 0.6, 0.9, { fill: '#e4e1d6', stroke: INK, lw: 'hair' }); if (px > 14) for (bi = 0; bi < 5; bi++) g.line(52.27, f + 0.42 + bi * 0.16, 52.73, f + 0.42 + bi * 0.16, { stroke: '#b23a2a', lw: 'hair' });
      g.rect(39.4, f + 2.6, 0.55, 0.75, { fill: '#f1eedb', stroke: INK, lw: 'hair' }); g.rect(40.2, f + 2.5, 1.1, 0.8, { fill: '#e4e1d6', stroke: INK, lw: 'hair' }); if (px > 18) { g.line(40.3, f + 2.65, 41.2, f + 3.15, { stroke: '#3f7fb5', lw: 'hair' }); g.text('Seilwechsel', 40.75, f + 3.2, { size: 0.1, fill: INK, align: 'center', minPx: 6 }); } }
    g.rect(46.6, f, 2.0, 1.9, { fill: C.gear, stroke: INK, lw: 'fine' }); K.motor(g, 49.0, f + 0.3, 2.4, 1.2, { color: C.motor });
    if (px > 6) { g.circle(48.8, f + 0.95, 0.55, { fill: '#b9b6a6', stroke: INK, lw: 'fine' }); g.rect(48.6, f + 1.35, 0.4, 0.3, { fill: C.red, stroke: INK, lw: 'hair' }); g.rect(38.0, f, 2.6, 1.4, { fill: '#8d9390', stroke: INK, lw: 'fine' }); g.rect(37.0, f, 0.8, 0.9, { fill: '#e2a81c', stroke: INK, lw: 'hair' }); g.rect(42.2, f - 0.02, 3.6, 0.08, { fill: '#2b2d33' }); }
    if (px > 14) { g.rect(41.6, 42.6, 0.3, 0.2, { fill: '#e2b21c', stroke: INK, lw: 'hair' }); K.gauge(g, 36.6, f + 1.8, 0.2, 0.55 + 0.05 * sin(t)); ext(g, 52.6, f + 0.9); lamp(g, 40, Wn.y1 - 0.02); lamp(g, 49, Wn.y1 - 0.02); }
    G.cutFrame(g, Wn.x0, Wn.y0, Wn.x1, Wn.y1); g.rect(41.6, Wn.y1, 0.8, 0.3, { fill: INK });
  });

  /* ============================ Z8: turntable machinery house (W6), deck, slew drives, central chute ============================ */
  sup({ z: 18, name: 'turntable house' }, [-15.5, 14.2, 20.5, 28], function (g, t) {
    var px = g.px, c = g.ctx, i, st = S.state, f = 15.12;
    g.rect(-15, 15, 30, 5, { fill: C.clad, stroke: INK, lw: 'obj' });
    G.room(g, -14.6, 15, 14.6, 19.7, C.mwall, C.mfloor);
    // slew drives: vertical motor-gearbox units with brake discs on top, pinions meshing the ring gear
    [-11.5, 11.5].forEach(function (x, k) {
      g.rect(x - 0.7, f, 1.4, 1.5, { fill: C.gear, stroke: INK, lw: 'fine' }); g.rect(x - 0.55, f + 1.5, 1.1, 1.5, { fill: C.motor, stroke: INK, lw: 'fine' }); g.shade(x + 0.2, f, 0.5, 3.0, 0.12);
      var clamp = (st.mode === 'cut' && S.actionTime('cut') > 14 && S.actionTime('cut') < 24) ? 1 : 0;
      g.rect(x - 0.6, f + 3.0, 1.2, 0.14, { fill: '#d6d4c6', stroke: INK, lw: 'hair' }); g.rect(x + 0.45 - clamp * 0.1, f + 2.92, 0.3, 0.3, { fill: C.red, stroke: INK, lw: 'hair' });
      if (px > 5) { var pa = st.phi * 22 * (k ? 1 : 1); K.gear(g, x, 14.6, 0.5, 10, pa, { color: '#c9c2b4' }); g.line(x, 14.9, x, f, { stroke: INK, lw: 'obj' }); }
      if (px > 12) for (i = 0; i < 5; i++) g.line(x - 0.45, f + 1.7 + i * 0.25, x + 0.45, f + 1.7 + i * 0.25, { stroke: '#3d5068', lw: 'hair' });
    });
    // central chute casing with bolted wear-plate doors; slip-ring column beside it
    g.rect(-2.2, 15, 4.4, 5, { fill: '#4a4f52' }); g.rect(-2.2, 15, 0.25, 5, { fill: C.wear, stroke: INK, lw: 'fine' }); g.rect(1.95, 15, 0.25, 5, { fill: C.wear, stroke: INK, lw: 'fine' });
    g.poly([-1.95, 18.5, -0.6, 18.2, -0.6, 18.05, -1.95, 18.05], { fill: C.wear, stroke: INK, lw: 'fine' }); g.poly([1.95, 15.4, 0.6, 15.1, 0.6, 15.0, 1.95, 15.0], { fill: C.wear, stroke: INK, lw: 'fine' });
    g.poly([-1.95, 18.5, -0.6, 18.2, -1.95, 19.4], { fill: C.soilS }); g.poly([1.95, 15.4, 0.6, 15.1, 1.95, 16.2], { fill: C.soilS });
    if (px > 5) { for (i = 0; i < 8; i++) g.rect(-3.4, 15.4 + i * 0.4, 1.0, 0.26, { fill: '#b87333', stroke: INK, lw: 'hair' }); g.rect(-3.0, 15.2, 0.2, 3.6, { fill: '#55585c' }); g.rect(-3.75, 15.3, 0.22, 3.4, { fill: '#2b2d33', stroke: INK, lw: 'hair' }); }
    if (px > 6) {
      // central lubrication station: two 200 l grease drums, pumps, distributor block with copper lines
      K.drum(g, -6.6, f, { color: '#e2a81c' }); K.drum(g, -5.8, f, { color: '#e2a81c' }); g.rect(-6.5, f + 0.9, 0.3, 0.5, { fill: C.motor, stroke: INK, lw: 'hair' }); g.rect(-5.7, f + 0.9, 0.3, 0.5, { fill: C.motor, stroke: INK, lw: 'hair' });
      g.rect(-7.9, f + 1.2, 0.9, 0.5, { fill: '#8d9390', stroke: INK, lw: 'hair' });
      if (px > 12) { c.beginPath(); for (i = 0; i < 8; i++) { c.moveTo(-7.8 + i * 0.1, f + 1.7); c.lineTo(-7.8 + i * 0.1, 19.5 - i * 0.03); c.lineTo(i % 2 ? -14 : 9, 19.5 - i * 0.03); } g.paint({ stroke: '#b87333', lw: 'hair' });
        var u = (t % 20) / 20; if (u < 0.3) g.circle(-7.8 + (-6.2) * (u / 0.3), 19.5, 0.07, { fill: '#ffd28a' }); }
      // hydraulic power pack with accumulator bottles, compressor, tool board
      g.rect(4.0, f, 1.5, 1.2, { fill: '#4f6a58', stroke: INK, lw: 'fine' }); g.rect(4.2, f + 1.2, 0.5, 0.4, { fill: C.motor, stroke: INK, lw: 'hair' }); [5.8, 6.15, 6.5].forEach(function (x) { g.rrect(x, f, 0.26, 1.5, 0.12, { fill: '#2b2d33', stroke: INK, lw: 'hair' }); });
      g.rrect(7.6, f + 0.1, 1.6, 0.7, 0.3, { fill: '#c8322c', stroke: INK, lw: 'fine' }); g.rect(7.9, f + 0.8, 0.6, 0.4, { fill: C.motor, stroke: INK, lw: 'hair' });
      g.rect(-9.6, f + 1.5, 1.4, 1.0, { fill: '#c9a878', stroke: INK, lw: 'hair' }); if (px > 20) { g.line(-9.4, f + 2.3, -9.4, f + 1.8, { stroke: INK, lw: 'fine' }); g.line(-9.1, f + 2.3, -9.1, f + 1.7, { stroke: INK, lw: 'fine' }); g.circle(-8.7, f + 2.1, 0.12, { stroke: INK, lw: 'hair' }); }
      lamp(g, -8, 19.68); lamp(g, 8, 19.68); ext(g, 13.9, f + 0.8); ext(g, -14.2, f + 0.8);
    }
    G.cutFrame(g, -14.6, 15, 14.6, 19.7);
    // main deck
    g.rect(-15.3, 19.7, 30.6, 0.3, { fill: C.steel, stroke: INK, lw: 'obj' }); G.rail(g, -15.3, 20, -11.9, 20); G.rail(g, 11.9, 20, 15.3, 20);
    // rotating access platform and stair from the ring gallery level up to the deck
    g.rect(15, 14.85, 5.2, 0.15, { fill: C.steelS, stroke: INK, lw: 'hair' }); G.rail(g, 17, 15, 20.2, 15, 1.0); G.stair(g, 19.6, 15, 15.3, 20);
    // transfer hood on the slew axis (W4): wear-plated, inspection door, the belt 1 head pulley works inside it
    g.poly([-1.5, 21.5, -1.5, 27.5, 3.5, 27.5, 3.5, 23.0, 2.2, 21.5], { fill: '#5a5148' }); g.poly([3.1, 27.5, 3.5, 27.5, 3.5, 23.0, 2.2, 21.5, 1.9, 21.7, 3.1, 23.2], { fill: C.wear, stroke: INK, lw: 'obj' }); g.rect(-1.5, 27.2, 5, 0.3, { fill: C.wear, stroke: INK, lw: 'obj' });
    g.rect(-2.2, 20, 0.25, 1.7, { fill: C.wear, stroke: INK, lw: 'fine' }); g.rect(1.95, 20, 0.25, 1.7, { fill: C.wear, stroke: INK, lw: 'fine' }); g.rect(-1.95, 20, 3.9, 1.6, { fill: '#4a4f52' });
    if (px > 9) { g.rect(3.5, 24.2, 0.1, 1.2, { fill: C.steelS, stroke: INK, lw: 'hair' }); for (i = 0; i < 5; i++) g.line(3.14, 23.6 + i * 0.8, 3.46, 23.6 + i * 0.8, { stroke: C.wearL, lw: 'hair' }); g.line(1.2, 27.2, 1.2, 25.6, { stroke: '#e2b21c', lw: 'fine' }); }
  });
  /* soil through the hood and central chute: thrown off belt 1, bouncing off the two rock boxes onto belt 2 */
  S.mid({ z: 19, name: 'central chute flow', bbox: [-18, 9, 18, 29] }, function (g, t) {
    var T = G.TAU, A = S.state.A, ld = 0, k;
    // belt 1 carries ~14 s of soil, so the dwell gaps at each reversal arrive smeared: average the feed over 8 s
    for (k = -5; k <= 5; k++) ld += G.load(T.chute + T.b1 + k * 0.8) / 11; ld = min(1, ld * 1.6); if (ld < 0.04) return;
    var c = g.ctx, px = g.px, w = 0.22 + 0.34 * ld, D = G.bw(-9, 0.9), i;
    // thrown forward off the top of the head drum against the hood's back wear plate, down it and its sloping foot,
    // then a straight curtain onto the right rock box, off its lip and a second straight curtain onto belt 2
    // (clipped to the hood and chute walls, so it never crosses a room)
    var x0 = -A, xw = x0 + 2.9, xa = x0 + 1.72, xb = x0 + 0.5;
    g.push(); g.clip(function (c) { c.rect(x0 - 1.5, 21.5, 5.0, 6.0); c.rect(x0 - 1.95, 10.4, 3.9, 11.2); });
    c.beginPath(); c.moveTo(D[0], D[1]); c.quadraticCurveTo(xw - 0.5, D[1] + 0.35, xw, min(D[1] - 0.6, 26)); c.lineTo(xw, 23.2); c.lineTo(xa, 21.75); c.lineTo(xa, 16.15); c.lineTo(xb + 0.15, 15.5); c.lineTo(xb, 15.3); c.lineTo(xb, 10.5);
    c.lineJoin = 'round'; c.lineCap = 'butt'; c.lineWidth = w + 1.6 / px; c.strokeStyle = C.soilS; c.stroke(); c.lineWidth = w; c.strokeStyle = C.soil; c.stroke();
    if (px > 5) { // the curtains fray: clods and crumbs falling faster than the sheet, staggered across its width
      c.beginPath(); for (i = 0; i < 20; i++) { var h = XS.hash(i, 9.1), lo = i % 2, u = XS.loop(t, 0.55 + 0.25 * h, h), ytop = lo ? 15.2 : 21.4, fall = lo ? 4.7 : 5.2, y = ytop - fall * u * u, x = (lo ? xb : xa) + (h - 0.5) * (w + 0.35), r = (0.05 + 0.08 * XS.hash(i, 2.3)) * (0.5 + ld * 0.5); c.moveTo(x + r, y); c.ellipse(x, y, r, r * 0.8, 0, 0, 6.3); }
      c.fillStyle = '#8a7040'; c.fill(); }
    // the sheet lands on belt 2 in a spreading heap between the skirts
    g.poly([xb - 1.2, 10.45, xb - 0.35, 10.9 + 0.3 * ld, xb + 0.35, 10.9 + 0.3 * ld, xb + 1.2, 10.45], { fill: C.soil, stroke: C.soilS, lw: 'hair' });
    g.pop();
    // heaps on the rock boxes (the soil itself takes the wear)
    g.poly([-1.95 - A, 18.5, -0.6 - A, 18.5, -1.95 - A, 19.5 + 0.3 * ld], { fill: C.soil, stroke: C.soilS, lw: 'hair' }); g.poly([1.95 - A, 15.4, 0.6 - A, 15.4, 1.95 - A, 16.3 + 0.3 * ld], { fill: C.soil, stroke: C.soilS, lw: 'hair' });
  });
  S.emitter({ kind: 'dust', at: function () { return [1 - S.state.A, 27.6]; }, rate: 14, life: 2.4, size: 0.05, grow: 0.5, vel: [0.7, 0.4], wind: 1.4, color: '#a88c52', alpha: 0.5, on: function () { return G.load(G.TAU.chute + G.TAU.b1) > 0.5; }, bbox: [-14, 26, 40, 40], minPx: 6 });
});
