/* BAGGER part: everything below the ball race and the fixed discharge side.
   Live face block (Z32), crawlers and steering (Z11, Z12), substructure hall (Z10), ball race (Z9), inner bridge (Z24),
   telescopic joint (Z25), outer bridge (Z26), loading car and hopper (Z27), bench conveyor end-on (Z28). */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, K = XS.kit, INK = C.ink, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, TAU = XS.TAU;
  var T = G.TAU;

  /* soil ribbon on a belt from (x0,y0) to (x1,y1); loadFn(u) -> height factor 0..1 */
  G.ribbon = function (g, x0, y0, x1, y1, loadFn, hmax) {
    var L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(4, Math.min(90, Math.round(L / Math.max(0.6, 5 / g.px)))), i, c = g.ctx, nx = -(y1 - y0) / L, ny = (x1 - x0) / L, any = false;
    c.beginPath(); c.moveTo(x0, y0);
    for (i = 0; i <= n; i++) { var u = i / n, h = loadFn(u) * (hmax || 0.8); if (h > 0.03) any = true; c.lineTo(x0 + (x1 - x0) * u + nx * h, y0 + (y1 - y0) * u + ny * h); }
    c.lineTo(x1, y1); c.closePath(); if (!any) return; c.fillStyle = C.soil; c.fill(); if (g.px > 3) { c.lineWidth = 0.8 / g.px; c.strokeStyle = '#6e5a30'; c.stroke(); }
  };
  /* belt: carrying + return strand, pulleys, idlers. speed m/s signed along x0->x1 */
  G.belt = function (g, x0, y0, x1, y1, o) {
    var c = g.ctx, px = g.px, ret = o.ret || 1.6, r0 = o.r0 || 0.8, r1 = o.r1 || 0.9, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, run = o.run == null ? 1 : o.run, d = (g.t * (o.speed || 5) * 1) % 1.25, i;
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.moveTo(x0, y0 - ret); c.lineTo(x1, y1 - ret); c.lineWidth = max(0.14, 1.3 / px); c.strokeStyle = C.belt; c.stroke();
    if (px < 5) return;
    var dist = G.S.state.bdist || 0;
    g.circle(x0, y0 - ret / 2, ret / 2, { fill: '#5c6066', stroke: INK, lw: 'fine' }); g.circle(x1, y1 - ret / 2, ret / 2, { fill: '#7b6a3a', stroke: INK, lw: 'fine' });
    if (px > 9) { // idlers every 1.25 m (carrying), 5 m (return); spin shown by a tick
      var st = o.pitch || 1.25, sp = (o.dist == null ? g.t * 5 * run : o.dist) / 0.095; c.beginPath();
      for (i = st; i < L - 0.5; i += st) { var x = x0 + ux * i, y = y0 + uy * i - 0.16; if (!o.nocull && (x < g.view.x0 - 20 || x > g.view.x1 + 20)) continue; c.moveTo(x + 0.095, y); c.arc(x, y, 0.095, 0, 6.3); if (px > 40) { c.moveTo(x, y); c.lineTo(x + 0.09 * cos(-sp + i), y + 0.09 * sin(-sp + i)); } }
      for (i = 2.5; i < L - 0.5; i += 5) { c.moveTo(x0 + ux * i + 0.09, y0 + uy * i - ret - 0.15); c.arc(x0 + ux * i, y0 + uy * i - ret - 0.15, 0.09, 0, 6.3); }
      c.fillStyle = '#9aa0a6'; c.fill(); c.lineWidth = 0.7 / px; c.strokeStyle = INK; c.stroke();
      // idler stools
      c.beginPath(); for (i = st; i < L - 0.5; i += st * 2) { var xs = x0 + ux * i, ys = y0 + uy * i; c.moveTo(xs, ys - 0.26); c.lineTo(xs, ys - ret + 0.1); } c.lineWidth = 0.6 / px; c.strokeStyle = '#6b7076'; c.stroke();
    }
  };
  /* falling stream of soil along pts (pairs), thickness w at full load */
  G.fall = function (g, pts, w, load) {
    if (load < 0.04) return; var c = g.ctx, i, n = pts.length, ww = w * (0.4 + 0.6 * load), px = g.px;
    // a curtain that narrows as it accelerates (continuity: thickness ~ 1/speed), outlined in the shadow tone
    var L = [0], tot = 0; for (i = 1; i < n; i++) { tot += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(tot); }
    c.beginPath(); var side = [], k;
    for (k = 0; k < 2; k++) for (i = (k ? n - 1 : 0); k ? i >= 0 : i < n; i += (k ? -1 : 1)) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, u = L[i] / tot, hw = ww * 0.5 * (1 - 0.45 * Math.sqrt(u)) * (i === n - 1 ? 1.6 : 1), sg = k ? -1 : 1;
      var x = pts[i][0] - dy / d * hw * sg, y = pts[i][1] + dx / d * hw * sg; if (!k && i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath(); c.fillStyle = C.soil; c.fill(); if (px > 3) { c.lineWidth = 1 / px; c.strokeStyle = C.soilS; c.stroke(); }
    if (px > 6) { // clods tumbling down faster than the sheet, scattered across it
      c.beginPath(); var q = [0, 0];
      for (i = 0; i < 12; i++) { var h = XS.hash(i, 5.3), uu = XS.loop(g.t, 0.9 + 0.4 * h, h), dd = tot * uu * uu, j = 1; while (j < n - 1 && L[j] < dd) j++; var f = (dd - L[j - 1]) / ((L[j] - L[j - 1]) || 1); q[0] = pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * f + (h - 0.5) * ww * 0.8; q[1] = pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * f; var r = ww * (0.06 + 0.08 * XS.hash(i, 1.7)); c.moveTo(q[0] + r, q[1]); c.ellipse(q[0], q[1], r, r * 0.8, 0, 0, 6.3); }
      c.fillStyle = '#8a7040'; c.fill(); }
  };

  /* ============================ Z32: the live face block ============================ */
  G.facePts = function () {
    var Af = S.state.Af, p = [], i; for (i = 0; i < G.FACE.length; i++) p.push([G.FACE[i][0] - Af, G.FACE[i][1]]);
    var cx = -72.2 - Af, cy = 20.8, a0 = Math.atan2(19.5 - 20.8, -10.7), a1 = Math.atan2(10.9 - 20.8, -4.3) + TAU; if (a0 < 0) a0 += TAU;
    for (i = 0; i <= 10; i++) { var a = a0 + (a1 - a0) * i / 10; p.push([cx + G.WR * cos(a), cy + G.WR * sin(a)]); }
    for (i = 0; i < G.FACE2.length; i++) p.push([G.FACE2[i][0] - Af, G.FACE2[i][1]]);
    return p;
  };
  /* The face beyond the cut plane. The wheel swings +-32 deg about the slewing axis, so the cut surface of slices 3 and 4 is
     an arc in plan: seen in elevation it curves toward the machine as x_m cos(phi). We draw the half behind the cut plane
     as flat, unhatched soil out to the block end (phi = 32 deg), so the buckets are always in soil wherever the wheel is.
     The part the wheel has already swept this pass (|phi'| < |phi|) is the dark, damp fresh cut with tooth scores. */
  var _fA = [], _fB = [];
  function farProf(P, i0, i1, cs, ax, out) { out.length = 0; for (var i = i0; i <= i1; i++) out.push([(P[i][0] + ax) * cs - ax, P[i][1]]); return out; }
  S.mid({ z: 0.5, name: 'face beyond the cut', bbox: [-112, -1, -28, 22] }, function (g) {
    var st = S.state, P = G.facePts(), c = g.ctx, i, Af = st.Af, cm = cos(G.PHIMAX), ph = Math.abs(st.phi), cp = cos(ph), px = g.px;
    // whole far block (slices 3 + 4 below the terrace-2 floor): section profile out to its projection at the block end
    var far = farProf(P, 5, P.length - 1, cm, Af, _fA);
    g.path(function (c) { c.moveTo(P[5][0], P[5][1]); for (i = 6; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); for (i = far.length - 1; i >= 0; i--) c.lineTo(far[i][0], far[i][1]); c.closePath(); }, { fill: '#cbb584' });
    // shadow band: the curved face turns away from the light toward the block end
    if (px > 1.5) { var sh = farProf(P, 5, P.length - 1, (cm + 2) / 3, Af, _fB); g.path(function (c) { c.moveTo(sh[0][0], sh[0][1]); for (i = 1; i < sh.length; i++) c.lineTo(sh[i][0], sh[i][1]); for (i = far.length - 1; i >= 0; i--) c.lineTo(far[i][0], far[i][1]); c.closePath(); }, { fill: '#b9a274' }); }
    // fresh cut swept this pass (slice 3 arc only, idx 6..17), drawn to the wheel's own outline (axis at -A, incl. the chip)
    var inSlice3 = Math.abs(st.th - G.TH[2] * G.DEG) < 1.2 * G.DEG && st.A > Af - 1;
    if (inSlice3 && ph > 0.01) {
      var fr = farProf(P, 6, 17, cp, Af, _fB), dA = st.A - Af;
      for (i = 0; i < fr.length; i++) fr[i][0] -= dA;
      g.path(function (c) { c.moveTo(P[6][0], P[6][1]); for (i = 7; i <= 17; i++) c.lineTo(P[i][0], P[i][1]); for (i = fr.length - 1; i >= 0; i--) c.lineTo(fr[i][0], fr[i][1]); c.closePath(); }, { fill: '#a98f5c' });
      // tooth scores left in the soil every 3 deg, only where the wheel has passed
      if (px > 2.5) { c.beginPath(); for (var k = 1; k * 3 * G.DEG < ph; k++) { var sc = farProf(P, 6, 17, cos(k * 3 * G.DEG), Af, _fA); c.moveTo(sc[0][0], sc[0][1]); for (i = 1; i < sc.length; i++) c.lineTo(sc[i][0], sc[i][1]); } g.paint({ stroke: '#8d7647', lw: 'hair' }); }
      // crumbs rolling off the fresh cut onto the terrace floor below the bite
      if (px > 6) { c.beginPath(); for (i = 0; i < 14; i++) { var h = XS.hash(i, 3.7), u = XS.loop(g.t, 1.1 + h, h); var x0 = fr[3 + (i % 7)][0] + 0.3, y0 = fr[3 + (i % 7)][1]; var y = y0 - (y0 - 10.15) * u * u; if (y < 10.15) continue; c.moveTo(x0 - 0.4 * u + 0.12, y); c.arc(x0 - 0.4 * u, y, 0.06 + 0.06 * h, 0, 6.3); } c.fillStyle = '#8d7647'; c.fill(); }
      far = farProf(P, 5, P.length - 1, cm, Af, _fA);
    }
    // outline of the block end and the spill heaped where the swept chip meets the floor
    g.polyline(far, { stroke: '#8a7650', lw: 'fine', join: 'round' });
    var wb = G.wheelC()[0] * cp - st.A; if (inSlice3) g.poly([wb - 5.5, 10, wb - 3.2, 10.7, wb - 1.8, 10.5, wb - 0.6, 10], { fill: '#bba56f', stroke: '#8a7650', lw: 'hair' });
  });
  S.mid({ z: 1, name: 'face block', bbox: [G.FX0 - 4, -1, -30, 48] }, function (g) {
    var p = G.facePts(), c = g.ctx, i, Af = S.state.Af;
    function path(c) { c.moveTo(G.FX0 - 3, 44); for (i = 0; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.lineTo(G.FX0 - 3, 0); c.closePath(); }
    g.push(); g.clip(path); g.rect(G.FX0 - 3, 0, 86, 44.1, { fill: C.sand });
    // capillary damp band at the base, pebble lenses, cross-bedding
    g.rect(G.FX0 - 3, 0, 86, 1.6, { fill: '#c2ad78' });
    if (g.px > 2) { [[-112, 33, 14], [-104, 17, 11], [-96, 7, 16], [-116, 9, 9]].forEach(function (l) { g.ellipse(l[0], l[1], l[2] / 2, 0.8, { fill: C.gravel, alpha: 0.7 }); }); }
    G.hatch(g, 'stipple', G.FX0 - 3, 0, -36, 44.5, '#a08c58', 52);
    // tooth score marks: concentric arcs on the fresh cut
    if (g.px > 3) { c.beginPath(); for (i = 1; i < 6; i++) { c.moveTo(-72.2 - Af + (G.WR + i * 0.5) * cos(3.3), 20.8 + (G.WR + i * 0.5) * sin(3.3)); c.arc(-72.2 - Af, 20.8, G.WR + i * 0.5, 3.3, 4.25); } g.paint({ stroke: '#b09a62', lw: 'hair' }); }
    g.pop();
    var line = [[G.FX0 - 3, 44]].concat(p); g.polyline(line, { stroke: INK, lw: 'cut', join: 'round' });
    // edge berm on bench 1, talus at each terrace heel and at the toe
    g.poly([-112 - Af, 44, -110.5 - Af, 45, -109 - Af, 44], { fill: '#bfae7c', stroke: INK, lw: 'fine' });
    [[-97, 30], [-88.5, 20], [-76.5, 10]].forEach(function (h) { g.poly([h[0] - Af - 0.6, h[1] + 1.5, h[0] - Af + 0.2, h[1], h[0] - Af + 2.6, h[1]], { fill: '#cbb680', stroke: INK, lw: 'fine' }); });
    g.poly([-62.6 - Af, 1.2, -62 - Af, 0, -55 - Af, 0, -58 - Af, 0.5], { fill: '#cbb680', stroke: INK, lw: 'fine' });
    // planum surface line continues under the machine
    g.line(-62 - Af, 0, -48, 0, { stroke: INK, lw: 'cut' });
  });

  /* ============================ crawlers ============================ */
  /* individual track pads (close zoom): 0.6 m pitch, cast plate with a grouser rib outside and a pin at each joint.
     The loop runs bottom (left->right), round the sprocket, top (right->left), round the idler; when the machine crawls
     left the pads circulate counter-clockwise, so the bottom run stays still on the ground. */
  var _pp = [0, 0, 0, 0];
  function loopAt(d, xi, xs, r, out) {
    var Lb = xs - xi, Pa = PI * r, P = 2 * Lb + 2 * Pa; d = ((d % P) + P) % P;
    if (d < Lb) { out[0] = xi + d; out[1] = 1.6 - r; out[2] = 1; out[3] = 0; return; } d -= Lb;
    if (d < Pa) { var a = -PI / 2 + d / r; out[0] = xs + r * cos(a); out[1] = 1.6 + r * sin(a); out[2] = -sin(a); out[3] = cos(a); return; } d -= Pa;
    if (d < Lb) { out[0] = xs - d; out[1] = 1.6 + r; out[2] = -1; out[3] = 0; return; } d -= Lb;
    var b = PI / 2 + d / r; out[0] = xi + r * cos(b); out[1] = 1.6 + r * sin(b); out[2] = -sin(b); out[3] = cos(b);
  }
  function pads(g, xi, xs, r, tr, x0) {
    var c = g.ctx, Lb = xs - xi, P = 2 * Lb + 2 * PI * r, n = Math.round(P / 0.6), pitch = P / n, k, v = g.view, px = g.px;
    if (x0 + 15 < v.x0 || x0 > v.x1) return;
    var plates = new Path2D(), ribs = new Path2D(), pins = new Path2D();
    for (k = 0; k < n; k++) {
      loopAt(k * pitch + tr, xi, xs, r, _pp); var x = _pp[0], y = _pp[1], tx = _pp[2], ty = _pp[3], nx = ty, ny = -tx;   // n = outward normal
      if (x < v.x0 - 1 || x > v.x1 + 1) continue;
      var h = 0.13, w = 0.27, ix = -nx, iy = -ny;
      // plate: from the pitch line outward 0.12 and inward 0.12
      plates.moveTo(x - tx * w + nx * 0.05, y - ty * w + ny * 0.05); plates.lineTo(x + tx * w + nx * 0.05, y + ty * w + ny * 0.05); plates.lineTo(x + tx * w * 0.8 + ix * 0.17, y + ty * w * 0.8 + iy * 0.17); plates.lineTo(x - tx * w * 0.8 + ix * 0.17, y - ty * w * 0.8 + iy * 0.17); plates.closePath();
      // grouser rib on the outside face
      ribs.moveTo(x - tx * 0.05 + nx * 0.05, y - ty * 0.05 + ny * 0.05); ribs.lineTo(x - tx * 0.03 + nx * h, y - ty * 0.03 + ny * h); ribs.lineTo(x + tx * 0.08 + nx * h, y + ty * 0.08 + ny * h); ribs.lineTo(x + tx * 0.1 + nx * 0.05, y + ty * 0.1 + ny * 0.05); ribs.closePath();
      var jx = x + tx * pitch / 2, jy = y + ty * pitch / 2; pins.moveTo(jx + 0.05, jy); pins.arc(jx, jy, 0.05, 0, 6.3);
    }
    c.fillStyle = '#4c4d50'; c.fill(plates); c.lineWidth = 0.8 / px; c.strokeStyle = INK; c.stroke(plates);
    c.fillStyle = '#3a3b3e'; c.fill(ribs); c.stroke(ribs);
    c.fillStyle = '#9a9c9a'; c.fill(pins);
  }
  function crawler(g, x0, o) {
    var c = g.ctx, px = g.px, st = S.state, far = o.far, xi = x0 + 1.6, xs = x0 + 13.4, r = 1.48, i, tr = st.trav;
    function loop(c) { c.moveTo(xi, 0.12); c.lineTo(xs, 0.12); c.arc(xs, 1.6, r, -PI / 2, PI / 2); c.lineTo(xi, 3.08); c.arc(xi, 1.6, r, PI / 2, PI * 1.5); c.closePath(); }
    if (far) { g.path(loop, { fill: '#8e8f8c' }); g.rect(x0 + 1.5, 0.9, 12, 1.5, { fill: '#a5a498' }); return; }
    g.path(loop, { fill: o.cut ? '#5d6066' : '#74756f' });
    // side frame
    if (!o.cut || px < 6) { g.rect(x0 + 1.4, 0.75, 12.2, 1.75, { fill: C.steelS, stroke: INK, lw: 'fine' }); if (px > 5) { g.light(x0 + 1.4, 2.2, 12.2, 0.3, 0.2); g.rect(x0 + 5.6, 1.1, 3.8, 1.0, { fill: C.steel, stroke: INK, lw: 'hair' }); } }
    if (px > 5) {
      // bottom rollers in rockers, top carriers, idler, sprocket
      c.beginPath(); for (i = 0; i < 10; i++) { var rx = x0 + 2.55 + i * 1.15; c.moveTo(rx + 0.4, 0.66); c.arc(rx, 0.66, 0.4, 0, 6.3); } for (i = 0; i < 4; i++) { var tx = x0 + 3.4 + i * 2.75; c.moveTo(tx + 0.25, 2.72); c.arc(tx, 2.72, 0.25, 0, 6.3); }
      c.fillStyle = '#9a9c9a'; c.fill(); c.lineWidth = 0.9 / px; c.strokeStyle = INK; c.stroke();
      if (o.cut && px > 9) { c.beginPath(); for (i = 0; i < 5; i++) { var bx = x0 + 3.125 + i * 2.3; c.moveTo(bx - 0.75, 0.66); c.lineTo(bx, 1.35); c.lineTo(bx + 0.75, 0.66); } c.lineWidth = 0.22; c.strokeStyle = INK; c.stroke(); c.lineWidth = 0.14; c.strokeStyle = C.steel; c.stroke();
        c.beginPath(); for (i = 0; i < 10; i++) { var rr = x0 + 2.55 + i * 1.15, an = tr / 0.4 + i; c.moveTo(rr, 0.66); c.lineTo(rr + 0.36 * cos(an), 0.66 + 0.36 * sin(an)); } c.lineWidth = 0.7 / px; c.strokeStyle = INK; c.stroke();
        g.rect(x0 + 2, 1.35, 11, 0.9, { fill: C.steelS, stroke: INK, lw: 'fine' });
        // tensioner spindle at the idler
        g.rect(xi + 0.9, 1.5, 2.6, 0.22, { fill: '#c9c2b4', stroke: INK, lw: 'hair' }); g.rect(xi + 2.6, 1.3, 0.9, 0.6, { fill: C.motor, stroke: INK, lw: 'hair' });
      }
      K.wheel(g, x0 + 1.3, 1.6, 1.2, tr / 1.2, { spokes: 6, color: '#8a8c8a', rim: 0.2 });
      // sprocket (tumbler) on the loop's own axis: 15 lugs at the 0.6 m pad pitch, so each lug sits in a pad joint, and the
      // planetary travel gearbox bolted to its hub
      var sa = tr / r, sxc = xs; g.circle(sxc, 1.6, 1.12, { fill: '#7d7f7d', stroke: INK, lw: 'fine' }); c.beginPath(); for (i = 0; i < 15; i++) { var a = sa + i * TAU / 15; c.moveTo(sxc + 1.08 * cos(a - 0.12), 1.6 + 1.08 * sin(a - 0.12)); c.lineTo(sxc + 1.42 * cos(a - 0.06), 1.6 + 1.42 * sin(a - 0.06)); c.lineTo(sxc + 1.42 * cos(a + 0.06), 1.6 + 1.42 * sin(a + 0.06)); c.lineTo(sxc + 1.08 * cos(a + 0.12), 1.6 + 1.08 * sin(a + 0.12)); }
      c.fillStyle = '#8a8c8a'; c.fill(); c.lineWidth = 0.8 / px; c.strokeStyle = INK; c.stroke();
      g.circle(sxc, 1.6, 0.62, { fill: C.gear, stroke: INK, lw: 'fine' }); g.circle(sxc, 1.6, 0.3, { fill: C.steel, stroke: INK, lw: 'fine' });
      if (px > 12) { c.beginPath(); for (i = 0; i < 10; i++) { var ba = sa + i * TAU / 10; c.moveTo(sxc + 0.5 * cos(ba) + 0.04, 1.6 + 0.5 * sin(ba)); c.arc(sxc + 0.5 * cos(ba), 1.6 + 0.5 * sin(ba), 0.04, 0, 6.3); } c.fillStyle = INK; c.fill(); g.line(sxc, 1.6, sxc + 0.28 * cos(sa), 1.6 + 0.28 * sin(sa), { stroke: INK, lw: 'hair' }); }
    }
    // track: pad band, pad joints as a dash pattern that stays put on the ground along the bottom run
    c.beginPath(); loop(c); c.lineWidth = max(0.26, 1.4 / px); c.strokeStyle = C.pad; c.lineJoin = 'round'; c.stroke();
    if (px > 7 && px <= 16) { c.setLineDash([0.06, 0.54]); c.lineDashOffset = -tr; c.lineWidth = 0.3; c.strokeStyle = '#1c2026'; c.stroke(); c.setLineDash([]); }
    if (px > 16) pads(g, xi, xs, r, tr, x0);
    // travel drive: motor + planetary gearbox on the frame above the sprocket
    g.rrect(x0 + 10.2, 2.5, 2.6, 1.25, 0.2, { fill: C.motor, stroke: INK, lw: 'fine' }); g.rect(x0 + 12.8, 2.7, 0.6, 0.85, { fill: C.gear, stroke: INK, lw: 'fine' }); if (px > 10) { for (i = 0; i < 9; i++) g.line(x0 + 10.4 + i * 0.26, 2.55, x0 + 10.4 + i * 0.26, 3.7, { stroke: '#3d5068', lw: 'hair' }); g.polyline([[x0 + 8.0, 2.55], [x0 + 8.0, 3.0], [xs - 0.2, 3.0], [xs, 1.95]], { stroke: '#b87333', lw: 'hair' }); }
    if (false) if (px > 8) { g.rect(x0 + 12.0, 3.8, 0.5, 0.25, { fill: '#e2a81c', stroke: INK, lw: 'hair' }); g.shade(x0 + 13.2, 2.5, 0.8, 1.3, 0.15); for (i = 0; i < 5; i++) g.line(x0 + 11.8 + i * 0.22, 2.6, x0 + 11.8 + i * 0.22, 3.7, { stroke: '#3d5068', lw: 'hair' }); }
    if (px > 30) { g.poly([x0 + 8.2, 2.52, x0 + 8.5, 2.52, x0 + 8.55, 2.6, x0 + 8.25, 2.62], { fill: '#d9a03a', stroke: INK, lw: 'hair' }); }   // the lost glove
    // amber travel beacon
    if (px > 6) { var on = S.state.mode === 'crawl' && (g.t * 2 % 1) < 0.5; g.rect(x0 + 7.4, 2.5, 0.3, 0.35, { fill: on ? '#ffb020' : '#a87820', stroke: INK, lw: 'hair' }); if (on) g.circle(x0 + 7.55, 2.7, 0.9, { fill: '#ffb020', alpha: 0.3 }); }
  }
  function yoke(g, xa, xb) { yoke0(g, xa, xb); if (g.px > 6) [xa, xb].forEach(function (x) { g.circle(x, 3.15, 0.38, { fill: C.steelL, stroke: INK, lw: 'fine' }); g.circle(x, 3.15, 0.14, { fill: '#55585c', stroke: INK, lw: 'hair' }); }); }
  function yoke0(g, xa, xb) { var xm = (xa + xb) / 2; g.poly([xa - 1.2, 3.3, xa + 1.2, 3.3, xm + 1.0, 6.6, xb - 1.2, 3.3, xb + 1.2, 3.3, xm + 1.6, 7.2, xm - 1.6, 7.2], { fill: C.steel, stroke: INK, lw: 'obj' }); g.shadePoly([xm, 7.2, xm + 1.6, 7.2, xb + 1.2, 3.3, xb, 3.3], 0.12); g.sector(xm, 7.2, 0.9, 0, PI, { fill: '#6b6f73', stroke: INK, lw: 'fine' }); g.rect(xa - 1.6, 2.9, 3.2, 0.5, { fill: C.steelS, stroke: INK, lw: 'fine' }); g.rect(xb - 1.6, 2.9, 3.2, 0.5, { fill: C.steelS, stroke: INK, lw: 'fine' }); }

  G.sub({ z: 6, name: 'far crawlers B' }, [-4, 0, 28, 4], function (g) { g.push().translate(0.9, 0.35); crawler(g, -4, { far: true }); crawler(g, 12, { far: true }); g.pop(); });

  /* ============================ substructure, hall (W8), ball race (W7) ============================ */
  G.sub({ z: 10, name: 'substructure' }, [-30, 7, 22, 15.2], function (g, t) {
    var c = g.ctx, px = g.px, i, st = S.state;
    g.poly([-29, 7.2, -29, 9.6, -14, 14.2, 14, 14.2, 18, 12.4, 18, 7.2], { fill: C.steel, stroke: INK, lw: 'obj' });
    g.lightPoly([-29, 9.6, -14, 14.2, 14, 14.2, 14, 13.7, -13.8, 13.7, -29, 9.0], 0.25);
    if (px > 4) { c.beginPath(); for (i = -26; i < -11; i += 3) { c.moveTo(i, 7.3); c.lineTo(i, 7.2 + (i + 29) * 0.3067 + 2.2); } g.paint({ stroke: C.steelS, lw: 'fine' }); }
    // W8: the hall inside the ring girder
    g.rect(-10.6, 7.5, 28.2, 6.4, { fill: '#59605f' }); g.rect(-10.6, 7.5, 28.2, 0.14, { fill: '#3d4244' });
    if (px > 4) {
      // bridge inner slewing bearing, sump pump, ladder, cable termination box with lightning sign
      g.rect(-2, 7.64, 4, 0.5, { fill: '#6b6f73', stroke: INK, lw: 'fine' }); g.rect(-1.3, 8.14, 2.6, 0.3, { fill: '#8f8d80', stroke: INK, lw: 'hair' });
      g.rect(-9.6, 7.64, 1.0, 0.9, { fill: C.motor, stroke: INK, lw: 'fine' }); K.pipe(g, [[-9.1, 8.5], [-9.1, 9.8], [-10.5, 9.8]], 0.16, { color: '#3f6f9a' });
      K.ladder(g, -6.8, 7.64, 13.8, { color: '#e2b21c' });
      g.rect(15.2, 7.9, 1.7, 1.5, { fill: '#c9ccc8', stroke: INK, lw: 'fine' }); g.poly([15.75, 8.5, 16.05, 9.2, 16.35, 8.5], { fill: '#e6c319', stroke: INK, lw: 'hair' });
      if (px > 20) g.polyline([[16.1, 9.05], [15.98, 8.82], [16.1, 8.82], [16.0, 8.6]], { stroke: INK, lw: 'hair' });
      // power cable up to the slip-ring column
      g.polyline([[16.0, 9.4], [16.0, 13.3], [-2.9, 13.3], [-2.9, 13.9]], { stroke: '#22252b', lw: max(1, 0.12 * px) }); g.polyline([[16.0, 9.4], [16.0, 13.3], [-2.9, 13.3], [-2.9, 13.9]], { stroke: C.cable, lw: max(0.6, 0.06 * px), dash: [4, 4] });
      [-8, -4, 5, 12].forEach(function (x) { g.rect(x - 0.15, 13.3, 0.3, 0.3, { fill: st.night > 0.3 ? C.lamp : '#e8e2c4', stroke: INK, lw: 'hair' }); });
    }
    if (px > 5) { // under the substructure: hydraulic lines to the steering cylinders, a cable tray, a caged lamp and a fitter on a step ladder
      K.pipe(g, [[-27, 6.95], [-16, 6.95], [-16, 6.2], [-12, 6.2]], 0.12, { color: '#3f6f9a' }); K.pipe(g, [[-27, 6.75], [-15.6, 6.75], [-15.6, 6.0], [-12, 6.0]], 0.1, { color: '#c8322c' });
      g.rect(-9, 6.7, 24, 0.12, { fill: '#8f9399', stroke: INK, lw: 'hair' }); if (px > 10) { var cc = g.ctx; cc.beginPath(); for (i = 0; i < 4; i++) { cc.moveTo(-9, 6.86 + i * 0.05); cc.lineTo(15, 6.86 + i * 0.05); } g.paint({ stroke: i % 2 ? '#22252b' : '#3b3f45', lw: 'hair' }); for (i = -8; i < 15; i += 3) g.line(i, 6.82, i, 7.2, { stroke: '#6b6f73', lw: 'hair' }); }
      g.line(-21, 7.2, -21, 6.3, { stroke: INK, lw: 'hair' }); g.rect(-21.15, 6.0, 0.3, 0.3, { fill: st.night > 0.3 ? C.lamp : '#e8e2c4', stroke: INK, lw: 'hair' });
      g.line(-17.3, 0, -16.55, 3.6, { stroke: C.yel, lw: 'obj' }); g.line(-15.5, 0, -16.15, 3.6, { stroke: C.yel, lw: 'obj' }); g.rect(-16.7, 3.55, 0.7, 0.1, { fill: C.yel, stroke: INK, lw: 'hair' }); if (px > 10) for (i = 1; i < 7; i++) g.line(-17.3 + i * 0.107, i * 0.514, -15.5 - i * 0.093, i * 0.514, { stroke: C.yel, lw: 'fine' });
    }
    // central chute lower part with rock-box ledge, belt 2 loading skirts
    g.rect(-2.2, 11.2, 4.4, 3.0, { fill: '#4a4f52' }); g.rect(-2.2, 11.2, 0.25, 3.0, { fill: C.wear, stroke: INK, lw: 'fine' }); g.rect(1.95, 11.2, 0.25, 3.0, { fill: C.wear, stroke: INK, lw: 'fine' });
    g.poly([-2.6, 11.2, -1.2, 10.5, 2.6, 10.5, 2.6, 11.2], { fill: C.wear, stroke: INK, lw: 'fine' });
    // ball race and ring gear
    g.rect(-11, 14.3, 22, 0.6, { fill: '#55595e', stroke: INK, lw: 'fine' }); g.rect(-10, 14.2, 20, 0.8, { fill: '#7d8085', stroke: INK, lw: 'fine' });
    if (px > 6) { c.beginPath(); var off = 0; for (i = -10.9; i < 10.95; i += 0.35) { c.moveTo(i, 14.3); c.lineTo(i, 14.9); } g.paint({ stroke: '#2c3036', lw: 'hair' }); }
    if (px > 9) { // W7: raceway in section at x = +8.5..12 and mirrored at the other end
      [[8.6, 1], [-11.6, -1]].forEach(function (w) { var x = w[0]; g.rect(x, 13.7, 3.0, 1.6, { fill: '#e9e6da', stroke: INK, lw: 'obj' }); g.rect(x + 0.4, 14.0, 2.2, 0.42, { cut: 'steel', lw: 'fine' }); g.rect(x + 0.4, 14.7, 2.2, 0.42, { cut: 'steel', lw: 'fine' }); g.circle(x + 1.5, 14.56, 0.2, { fill: '#d6d4c6', stroke: INK, lw: 'fine' }); if (px > 30) { g.circle(x + 1.42, 14.62, 0.06, { fill: '#fff' }); g.rect(x + 0.2, 14.48, 0.2, 0.16, { fill: '#2b2d33' }); g.rect(x + 2.6, 14.48, 0.2, 0.16, { fill: '#2b2d33' }); g.circle(x + 2.9, 14.9, 0.06, { fill: '#b87333', stroke: INK, lw: 'hair' }); } });
    }
    // lower gallery and ring gallery, degree scale
    G.walk(g, -29, 7.8, 21, 7.8); g.rect(18, 7.55, 3.2, 0.25, { fill: C.steelS, stroke: INK, lw: 'hair' });
    G.walk(g, -13, 14.4, 16.5, 14.4); g.rect(-13, 14.15, 2, 0.25, { fill: C.steelS, stroke: INK, lw: 'hair' }); g.rect(11, 14.15, 5.5, 0.25, { fill: C.steelS, stroke: INK, lw: 'hair' });
    if (px > 14) for (i = -9; i <= 9; i++) { g.line(i, 14.2, i, 14.05, { stroke: INK, lw: 'hair' }); g.text(String(Math.abs(i) * 10), i, 13.85, { size: 0.22, fill: INK, align: 'center', minPx: 5 }); }
    G.stair(g, 21, 7.8, 13.2, 14.4);
    // steering spindles
    var ex = st.mode === 'crawl' ? 0.3 * sin(S.actionTime('crawl') * 0.2) : 0; g.rect(-18 - ex, 5.75, 6 + ex, 0.34, { fill: '#c9c2b4', stroke: INK, lw: 'fine' }); g.rect(-14.6, 5.6, 2.8, 0.66, { fill: C.motor, stroke: INK, lw: 'fine' });
  });

  /* ============================ Z24: inner bridge with belt 2 (moves with the machine) ============================ */
  G.sub({ z: 12, name: 'inner bridge' }, [-4, 7.5, 80, 17], function (g, t) {
    var B = G.BRI, c = g.ctx, px = g.px, i, top = [], bot = [], st = S.state;
    for (i = 0; i <= 14; i++) { var x = 22 + i * 4; top.push([x, x < 26 ? 13.2 + (x - 22) * 0.775 : B.hi2]); bot.push([x, B.lo]); }
    G.lattice(g, [[-3, B.hi1], [2, B.hi1], [6, B.hi1], [10, B.hi1], [14, B.hi1], [18, B.hi1], [22, B.hi1]], [[-3, B.lo], [2, B.lo], [6, B.lo], [10, B.lo], [14, B.lo], [18, B.lo], [22, B.lo]], { type: 'w', w: 0.45, gusset: false });
    G.lattice(g, top, bot, { type: 'w', w: 0.5 });
    // walkway on the near side, cable tray, lamps
    G.walk(g, 1, 9.2, 78, 9.2);
    if (px > 5) { g.line(-2, 12.6, 78, 12.9, { stroke: '#22252b', lw: max(1, 0.1 * px) }); for (i = 6; i < 78; i += 8) g.rect(i - 0.15, 15.0, 0.3, 0.25, { fill: st.lights > 0.6 ? C.lamp : '#e8e2c4', stroke: INK, lw: 'hair' }); }
    // belt 2 and its load
    var b = G.BELT2; G.belt(g, b.x0, b.y0, b.x1, b.y1, { ret: 1.2, run: st.b2, nocull: true });
    var t0 = T.chute + T.b1 + T.drop; G.ribbon(g, b.x0 + 2, b.y0 + 0.06, b.x1, b.y1 + 0.06, function (u) { return G.load(t0 + u * T.b2) * min(1, u * 12); }, 0.75);
    // gravity take-up weight at the tail, drive station at the head
    if (px > 5) { var bob = 0.1 * sin(t * 1.3); g.rect(-2.75, 8.5 + bob - 0.2, 1.5, 0.9, { fill: '#6b6f73', stroke: INK, lw: 'fine' }); g.line(-2, 9.2 + bob, -2, 9.9, { stroke: INK, lw: 'fine' });
      g.rect(70, 11.5, 6.5, 0.18, { fill: C.steelS, stroke: INK, lw: 'hair' }); K.motor(g, 70.6, 11.68, 2.0, 1.0, { color: C.motor }); g.rect(72.9, 11.68, 1.5, 1.2, { fill: C.gear, stroke: INK, lw: 'fine' }); G.rail(g, 70, 11.68, 76.5, 11.68, 1.0); }
    // transfer chute 2 -> 3 and the roller carriage riding on the outer section's lower chord
    g.poly([74.6, 10.9, 78.2, 10.9, 78.0, 8.9, 75.6, 8.9], { fill: C.wear, stroke: INK, lw: 'obj' });
    if (px > 5) { for (i = 0; i < 4; i++) { K.wheel(g, 66 + i * 3.2, 7.35, 0.28, -st.trav / 0.28, { solid: true, color: '#55595e' }); } g.rect(65.2, 7.6, 11.2, 0.5, { fill: C.steelS, stroke: INK, lw: 'fine' });
      // pointer for the length scale
      g.poly([77.6, 16.3, 78.4, 16.3, 78, 15.5], { fill: C.red, stroke: INK, lw: 'hair' }); }
    G.fall(g, [[76.3, 10.7], [77.0, 10.2], [77.3, 9.0]], 0.8, G.load(t0 + T.b2));
    // smoking idler of story S5 at m:x 58
    if (px > 10) g.circle(58, 9.84, 0.1, { fill: '#a0522d', stroke: INK, lw: 'hair' });
  });

  /* ============================ crawlers C and A, yokes, access stair (in front) ============================ */
  G.sub({ z: 14, name: 'crawlers' }, [-39, 0, 34, 8], function (g) {
    var px = g.px, st = S.state;
    // three-point ball supports and balance beams
    yoke(g, -31, -15); yoke(g, 3.5, 19.5);
    crawler(g, -38.5, { cut: true }); crawler(g, -22.5, {}); crawler(g, -4, {}); crawler(g, 12, { cut: true });
    // pad imprints left in the planum (ribs), relative to ground: drawn in world by undoing A
    // access stair: two flights, the bottom one hinged
    var lift = st.stairUp * 1.2; G.stair(g, 33, 0 + lift, 27, 3.9); g.rect(26.2, 3.72, 1.6, 0.18, { fill: C.steelS, stroke: INK, lw: 'hair' }); G.stair(g, 27, 3.9, 21, 7.8);
    g.line(27, 3.9, 27, 7.8, { stroke: C.steelS, lw: 'fine' });
  });
  S.mid({ z: 2, name: 'pad imprints', bbox: [-60, -0.3, 60, 0.3], minPx: 9 }, function (g) {
    var c = g.ctx, i, A = S.state.A, x0 = max(g.view.x0, -24 - A), x1 = min(g.view.x1, 42); c.beginPath(); for (i = Math.ceil(x0 / 0.6) * 0.6; i < x1; i += 0.6) { c.moveTo(i, -0.02); c.lineTo(i, -0.12); } c.lineWidth = 1 / g.px; c.strokeStyle = '#8a7648'; c.stroke();
  });

  /* ============================ Z26 outer bridge, Z27 loading car, Z28 bench conveyor (static) ============================ */
  S.back({ z: -30, name: 'outer bridge' }, function (g) {
    var O = G.BRO, i, top = [], bot = [];
    for (i = 0; i <= 20; i++) { top.push([O.x0 + i * 4.3, O.hi]); bot.push([O.x0 + i * 4.3, O.lo]); }
    G.lattice(g, top, bot, { type: 'w', w: 0.55, color: '#aeab9b', webColor: '#85837a' });
    // length scale 0..30 m for the telescopic joint: shown only while the machine crawls (A2) and the bridge telescopes
    if (g.px > 4 && S.actionRunning('crawl')) for (i = 0; i <= 30; i += 2) { var x = 60 + i; g.line(x, 17.5, x, 17.5 + (i % 10 ? 0.25 : 0.5), { stroke: INK, lw: 'hair' }); if (i % 10 === 0) g.text(String(i), x, 18.3, { size: 0.55, fill: INK, align: 'center', minPx: 5 }); }
    G.walk(g, 80, 7.7, 132, 7.7);
    // belt 3 drive platform at the head
    g.rect(128, 13.4, 8, 0.18, { fill: C.steelS, stroke: INK, lw: 'hair' }); K.motor(g, 129, 13.58, 2.2, 1.0, { color: C.motor }); g.rect(131.6, 13.58, 1.6, 1.3, { fill: C.gear, stroke: INK, lw: 'fine' }); G.rail(g, 128, 13.58, 136, 13.58, 1.0);
    // take-up tower at the tail
    g.rect(63.2, 7.0, 1.6, 2.4, { stroke: INK, lw: 'fine' });
  });
  S.mid({ z: 9, name: 'belt 3', bbox: [60, 6, 142, 14] }, function (g, t) {
    var b = G.BELT3, st = S.state; G.belt(g, b.x0, b.y0, b.x1, b.y1, { ret: 1.2, run: st.b3, speed: 5.5 });
    var xs = G.BELT2.x1 - st.A + 0.8, p = (xs - b.x0) / (b.x1 - b.x0), t0 = T.chute + T.b1 + T.drop + T.b2 + T.xfer;
    G.ribbon(g, xs, b.y0 + (b.y1 - b.y0) * p + 0.06, b.x1, b.y1 + 0.06, function (u) { return G.load(t0 + u * T.b3) * min(1, u * 14); }, 0.75);
    if (g.px > 5) g.rect(63.4, 7.5 + 0.1 * sin(t * 1.1), 1.2, 1.0, { fill: '#6b6f73', stroke: INK, lw: 'fine' });
    // head pulley throws into the hopper; stream down onto the bench belt
    var ld = G.load(t0 + T.b3); G.fall(g, [[138.9, 12.5], [139.6, 11.6], [139.4, 8], [138.9, 3.0], [138.75, 2.0]], 1.1, ld);
    // the loaded bench belt end-on: heap on the trough
    var hb = G.load(t0 + T.b3 + T.hop); if (hb > 0.05) g.poly([137.5, 1.72, 138.1, 1.9 + 0.55 * hb, 139.4, 1.9 + 0.55 * hb, 140.0, 1.72], { fill: C.soil, stroke: '#6e5a30', lw: 'hair' });
    // soil ribs receding along the bench conveyor (speed scaled by the oblique factor)
    if (g.px > 1.5 && hb > 0.05) { var c = g.ctx, i, Z = G.convZ(1) - 6; c.beginPath(); for (i = 0; i < 8; i++) { var z = ((t * 7.5 + i * Z / 8) % Z), q = G.oblique(138.75, 1.85, z), q2 = G.oblique(138.75, 1.85, z + 2.4 * (1 - z / 300)); if (G.load(t0 + T.b3 + 1 + z / 7.5) < 0.5) continue; c.moveTo(q[0], q[1]); c.lineTo(q2[0], q2[1]); } c.lineWidth = max(0.32, 1.2 / g.px); c.strokeStyle = C.soilS; c.lineCap = 'round'; c.stroke(); c.lineCap = 'butt'; }
  });
  S.back({ z: -28, name: 'loading car' }, function (g) {
    var c = g.ctx, px = g.px, i, Cc = G.CAR;
    // bench conveyor end-on: steel sleeper, rails, idler frame, belt trough and return belt
    g.rect(135, 0, 7.5, 0.25, { fill: '#6b6f73', stroke: INK, lw: 'fine' });
    [133.25, 144.25].forEach(function (x) { g.rect(x - 1.6, 0, 3.2, 0.2, { fill: '#6b6f73', stroke: INK, lw: 'hair' }); g.rect(x - 0.9, 0.2, 0.1, 0.16, { fill: INK }); g.rect(x + 0.8, 0.2, 0.1, 0.16, { fill: INK }); });
    g.poly([136.4, 0.25, 136.9, 1.35, 140.6, 1.35, 141.1, 0.25], { stroke: INK, lw: 'obj', fill: '#8f9399' });
    g.poly([137.35, 1.9, 137.9, 1.5, 139.6, 1.5, 140.15, 1.9, 140.15, 1.78, 139.6, 1.4, 137.9, 1.4, 137.35, 1.78], { fill: C.belt, stroke: INK, lw: 'fine' }); g.rect(137.4, 0.55, 2.7, 0.1, { fill: C.belt });
    if (px > 8) { [[137.6, 1.5, 0.5], [138.75, 1.3, 0], [139.9, 1.5, -0.5]].forEach(function (r) { g.ellipse(r[0], r[1], 0.52, 0.09, { fill: '#9aa0a6', stroke: INK, lw: 'hair' }, r[2] * 0.7); }); g.ellipse(138.75, 0.48, 1.2, 0.08, { fill: '#9aa0a6', stroke: INK, lw: 'hair' }); }
    // portal: legs, bogies, deck
    [Cc.xl, Cc.xr].forEach(function (x) {
      g.rect(x - 0.45, 0.9, 0.9, Cc.deck - 0.9, { fill: C.steel, stroke: INK, lw: 'obj' }); g.shade(x + 0.15, 0.9, 0.3, Cc.deck - 0.9, 0.14);
      g.rect(x - 1.3, 0.62, 2.6, 0.4, { fill: C.steelS, stroke: INK, lw: 'fine' }); K.wheel(g, x - 0.85, 0.67, 0.315, 0, { solid: true, color: '#55595e' }); K.wheel(g, x + 0.85, 0.67, 0.315, 0, { solid: true, color: '#55595e' });
      if (px > 12) g.rect(x - 0.2, 0.36, 0.4, 0.3, { fill: C.red, stroke: INK, lw: 'hair' });   // rail clamp
    });
    g.poly([Cc.xl + 0.45, 4.4, Cc.xl + 0.45, 3.6, Cc.xl + 2.6, Cc.deck - 0.5, Cc.xl + 3.4, Cc.deck - 0.5], { fill: C.steel, stroke: INK, lw: 'fine' }); g.poly([Cc.xr - 0.45, 4.4, Cc.xr - 0.45, 3.6, Cc.xr - 2.6, Cc.deck - 0.5, Cc.xr - 3.4, Cc.deck - 0.5], { fill: C.steel, stroke: INK, lw: 'fine' });
    g.rect(131.5, Cc.deck - 0.5, 15.2, 0.5, { fill: C.steel, stroke: INK, lw: 'obj' });
    // hopper (cut open): wear plates, impact table
    g.poly([135.2, 11.0, 142.3, 11.0, 140.3, 3.2, 137.2, 3.2], { fill: '#5a5148' });
    g.poly([135.2, 11.0, 135.6, 11.0, 137.55, 3.2, 137.2, 3.2], { fill: C.wear, stroke: INK, lw: 'obj' }); g.poly([141.9, 11.0, 142.3, 11.0, 140.3, 3.2, 139.95, 3.2], { fill: C.wear, stroke: INK, lw: 'obj' });
    if (px > 10) for (i = 0; i < 7; i++) { g.line(135.5 + i * 0.28, 10 - i * 1.1, 136.2 + i * 0.28, 10 - i * 1.1, { stroke: C.wearL, lw: 'hair' }); g.line(141.3 - i * 0.28, 10 - i * 1.1, 142.0 - i * 0.28, 10 - i * 1.1, { stroke: C.wearL, lw: 'hair' }); }
    if (px > 7) { c.beginPath(); for (i = 0; i < 6; i++) { c.moveTo(137.75 + i * 0.4 + 0.16, 2.3); c.arc(137.75 + i * 0.4, 2.3, 0.16, 0, 6.3); } g.paint({ fill: '#2b2d33', stroke: INK, lw: 'hair' }); }
    // outer bridge bearing, stair down, ladder up the leg
    g.circle(133, 6.9, 0.7, { fill: C.gear, stroke: INK, lw: 'fine' }); g.rect(131.5, 6.5, 3, 0.35, { fill: '#55595e', stroke: INK, lw: 'fine' });
    K.ladder(g, 145.0, 0.3, Cc.deck, { color: C.yel }); G.rail(g, 131.5, Cc.deck, 143, Cc.deck);
    G.stair(g, 132, 7.7, 131.6, 6.5);
    // cab (cut window): seat, two screens, heater
    G.room(g, 143, 6.5, 146.6, 9.1, '#dfe3da', '#3d4244'); K.chair(g, 144.4, 6.62, { type: 'office', facing: -1 }); if (px > 10) { g.rect(143.12, 6.62, 0.78, 0.74, { fill: '#9aa0a4', stroke: INK, lw: 'hair' }); g.rect(143.05, 7.36, 0.95, 0.06, { fill: '#55585c' }); K.screen(g, 143.2, 7.45, 0.5, 0.38, { kind: 'graph', seed: 4 }); K.screen(g, 143.2, 7.9, 0.5, 0.38, { kind: 'lines', seed: 5 }); if (px > 25) { g.rect(143.75, 7.42, 0.08, 0.16, { fill: INK }); g.circle(143.79, 7.6, 0.035, { fill: C.red }); } g.rect(146.0, 6.62, 0.45, 0.6, { fill: '#b8b0a0', stroke: INK, lw: 'hair' }); }
    g.rect(143, 7.4, 0.12, 1.3, { fill: '#a9d3e0', stroke: INK, lw: 'hair' }); G.cutFrame(g, 143, 6.5, 146.6, 9.1);
    g.rect(144.3, 9.1, 0.3, 0.4, { fill: '#e2a81c', stroke: INK, lw: 'hair' }); g.poly([145.3, 9.1, 145.5, 9.6, 146.1, 9.6, 146.1, 9.1], { fill: '#c8c4b4', stroke: INK, lw: 'hair' });
  });
  S.floor('carcab', 143.4, 146.2, 6.62, { wander: false });
});
