/* LHC part — the ATLAS detector in section A-A (axial cut, side view) and B-B (end-on at z = 0),
   cavern fittings of UX15, cavern cranes, the simulated events (L.event) and their flashes in the detector.
   Detector coordinates: z = world x, r = y - BY. All sizes from dossier 2.6 / 2.10. */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, BY = L.BY, TAU = XS.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  /* both halves (r>0 and r<0) of a ring seen in the axial cut */
  function hr(g, z0, z1, r0, r1, s) { g.rect(z0, BY + r0, z1 - z0, r1 - r0, s); g.rect(z0, BY - r1, z1 - z0, r1 - r0, s); }
  function vlines(g, z0, z1, r0, r1, step, s) { var c = g.ctx, z; c.beginPath(); for (z = z0 + step / 2; z < z1; z += step) { c.moveTo(z, BY + r0); c.lineTo(z, BY + r1); c.moveTo(z, BY - r0); c.lineTo(z, BY - r1); } g.paint(s); }
  function hlines(g, z0, z1, r0, r1, step, s) { var c = g.ctx, r; c.beginPath(); for (r = r0 + step / 2; r < r1; r += step) { c.moveTo(z0, BY + r); c.lineTo(z1, BY + r); c.moveTo(z0, BY - r); c.lineTo(z1, BY - r); } g.paint(s); }
  function chambers(g, z0, z1, r0, r1, len, col, skip) {     // a row of muon chamber boxes, both halves
    var z, n = Math.round((z1 - z0) / len), l = (z1 - z0) / n, i, pts = [];
    for (i = 0; i < n; i++) { z = z0 + i * l; if (skip && skip(z, 1)) { } else g.rect(z + 0.05, BY + r0, l - 0.1, r1 - r0, st(col)); if (!(skip && skip(z, -1))) g.rect(z + 0.05, BY - r1, l - 0.1, r1 - r0, st(col)); }
    if (g.px > 55) { for (z = z0 + 0.1; z < z1; z += 0.06) { pts.push(z, BY + r0 + 0.06, z + 0.03, BY + r0 + 0.11, z, BY + r1 - 0.06, z, BY - r0 - 0.06, z, BY - r1 + 0.06); } g.dots(pts, 0.012, { fill: '#6c7480' }); }
    else if (g.px > 14) hlines(g, z0, z1, r0, r1, (r1 - r0) / 2, { stroke: '#8d96a1', lw: 'hair' });
  }

  /* =========================== A-A: far-side toroid coils, HS access structure (BACK) =========================== */
  /* work lights + caption in the opened gaps */
  S.mid({ z: 7, name: 'open caption', bbox: [-20, -66, 0, -62], minPx: 5 }, function (g) {
    var o = S.state.open; if (o < 1) return;
    g.rect(-21, -65.4, 16, 2.4, { fill: C.paper, stroke: INK, lw: 'fine', alpha: 0.92 });
    L.cap(g, o < 49.5 ? 'OPENING SIDE A — real moves are millimetres per second and take shifts' : 'SIDE A OPEN: inner detector end plate, calorimeter crates and small wheel reachable', -13, -63.8, 0.55, { fit: 15 });
    L.cap(g, 'toroids ramped to 0 A before opening', -13, -64.8, 0.45, { fit: 15, fill: C.red });
  });
  /* =========================== UX15 cavern fittings (BACK) =========================== */
  S.back({ z: -20, name: 'UX15 gangways + services' }, function (g) {
    var y, k;
    // end-wall gangways every 2.6 m, stair towers at x = ±25.5, ducts down from the shafts, trays
    [-1, 1].forEach(function (s) {
      var xw = s * 26.5, x0 = s < 0 ? -26.5 : 25;
      for (y = -89.4; y < -63; y += 2.6) { g.rect(x0, y - 0.12, 1.5, 0.12, st('#7d8791')); if (g.px > 6) K.railing(g, x0, y, x0 + 1.5, y, { h: 1.05, posts: 1.5, color: '#7d9a88' }); }
      if (g.px > 5) for (y = -92; y < -64; y += 2.6) g.line(s * 26.4, y, s * 25.1, y + 2.6, { stroke: '#59616e', lw: 'fine' });
      if (g.px > 5) { [-83, -75, -67.5].forEach(function (yy, i) { g.rect(Math.min(xw, s * 13.2), yy, 13.3, 0.12, { fill: ['#3d4654', C.hvY, C.red][i] }); }); }
      g.rect(s < 0 ? -26.3 : 25.5, L.CF, 0.8, 2.1, st('#59616e')); if (g.px > 14) { g.rect(s < 0 ? -26.2 : 25.6, L.CF + 2.2, 0.6, 0.25, { fill: C.okG }); L.cap(g, 'SORTIE', s * 25.9, L.CF + 2.33, 0.13, { fill: '#fff', minPx: 6 }); }
    });
    K.duct(g, [[-16.7, -30], [-16.7, -60.2], [-21, -60.2]], 1.6, { color: '#aeb6bb' }); K.duct(g, [[19.2, -30], [19.2, -59.9], [23, -59.9]], 1.6, { color: '#aeb6bb' });
    // visitor balcony (side A, high level) with glazed parapet
    g.rect(-26.5, -68.15, 4.5, 0.15, st('#59616e')); g.rect(-26.5, -68, 4.5, 1.1, { fill: '#bfe3ee', alpha: 0.45 }); g.rect(-26.5, -68, 4.5, 1.1, { stroke: INK, lw: 'fine' }); g.rect(-26.5, -68, 0.5, 2.1, { fill: '#6a665e' });
    // cryo platform by the PX16 foot (side C) and LAr expansion dewar platform (side A)
    g.rect(15.6, -65.75, 10.9, 0.15, st('#59616e')); K.railing(g, 15.6, -65.6, 26.5, -65.6, { h: 1.0, posts: 1.8, color: '#7d8791' });
    K.tank(g, 17, -65.6, 1.8, 2.6, { round: 'v', color: C.rf, level: 0, cut: null }); g.rect(19.3, -65.6, 2.6, 2.2, st(C.rf)); g.rect(22.3, -65.6, 1.4, 1.9, st('#aab2b8'));
    if (g.px > 10) { K.pipe(g, [[17.9, -63], [17.9, -62.7], [20.6, -62.7], [20.6, -63.4]], 0.2, { color: C.ss }); K.valve(g, 19.2, -62.7, 0.25); K.gauge(g, 20.6, -64.3, 0.22, 0.5); L.cap(g, 'He 4.5 K', 20.6, -64.9, 0.22, { minPx: 7 }); }
    K.pipe(g, [[17.5, -57], [17.5, -62.9]], 0.3, { color: C.ss }); K.pipe(g, [[16.9, -57], [16.9, -63]], 0.3, { color: C.ss });
    g.rect(-17.5, -64.75, 5, 0.15, st('#59616e')); K.tank(g, -17, -64.6, 4, 1.9, { round: 'h', color: '#dfe3e6', level: 0 }); if (g.px > 10) L.cap(g, 'LAr', -15, -63.65, 0.3, { minPx: 6 }); g.line(-17.5, -64.7, -17.5, -62.5, { stroke: '#59616e', lw: 'fine' }); g.line(-12.5, -64.7, -12.5, -62.5, { stroke: '#59616e', lw: 'fine' });
    // cable chains from the detector ends to the wall trenches
    [-1, 1].forEach(function (s) { K.chain(g, [s * 13.2, -90.2], [s * 24.5, L.CF + 0.1], { link: 0.35, sag: 0.6 }); });
    // vault: smoke ducts, sniffer tubes, tie-anchor heads
    g.rect(-26.5, -58.2, 8.3, 0.5, st('#aeb6bb')); g.rect(0.2, -58.2, 7.3, 0.5, st('#aeb6bb')); g.rect(20.5, -58.2, 6, 0.5, st('#aeb6bb'));
    if (g.px > 8) { g.line(-26.5, -58.6, 26.5, -58.6, { stroke: C.red, lw: 'hair' }); g.dots([-27, -57.2, -24, -57.2, -21, -57.2, 2, -57.2, 4, -57.2, 6, -57.2, 22, -57.2, 24, -57.2, 26, -57.2], 0.14, { fill: '#4a4f57' }); }
    if (g.px > 40) { g.sector(3.3, -60.25, 0.16, 0, PI, { fill: C.hvY, stroke: INK, lw: 'hair' }); }   // the forgotten hard hat on a girder
  });
  /* cavern cranes (2 x 65 t), seen end-on. Crane 1 works in A5 */
  S.mid({ z: 8, name: 'cavern cranes', bbox: [-26, -92, 26, -60] }, function (g) {
    var o = S.state.open, od = S.state.seq === 'open' || S.state.seq === 'close';
    var x1 = -20.5, hy = -63.5, load = 0;
    if (od && o < 5) { var k = XS.seq(o, [[0, 0], [1, 1], [2, 0], [3, 1], [4, 0], [5, 0]]); x1 = XS.lerp(-20.5, -16, XS.clamp(o / 1, 0, 1)); hy = XS.lerp(-63.5, -77, k); load = o > 1 && o < 4.6 ? 1 : 0; }
    [[x1, hy], [20.5, -63.2]].forEach(function (c, i) {
      g.rect(c[0] - 1.5, L.RAIL + 0.18, 3, 1.2, { fill: C.jack, stroke: INK, lw: 'obj' }); g.shade(c[0] - 1.5, L.RAIL + 0.18, 3, 0.4, 0.16);
      g.rect(c[0] - 0.7, L.RAIL - 0.35, 1.4, 0.55, st('#59616e')); g.rect(c[0] - 1.9, L.RAIL + 1.38, 3.8, 0.08, st('#7d8791', 'hair')); if (g.px > 6) K.railing(g, c[0] - 1.9, L.RAIL + 1.46, c[0] + 1.9, L.RAIL + 1.46, { h: 1.0, posts: 1.2, color: C.hvY });
      L.hookBlock(g, c[0], L.RAIL - 0.35, c[1], 0.9, { basket: i === 1 });
      if (g.px > 12) L.cap(g, '65 t', c[0], L.RAIL + 0.8, 0.5);
      if (!i && load) { g.line(c[0], c[1] - 0.75, c[0] - 2.4, c[1] - 1.3, { stroke: INK, lw: 'fine' }); g.line(c[0], c[1] - 0.75, c[0] + 2.4, c[1] - 1.3, { stroke: INK, lw: 'fine' }); g.rect(c[0] - 2.6, c[1] - 1.8, 5.2, 0.5, st(C.iron)); }
    });
    if (o >= 5) { g.rect(-24.6, L.CF, 5.2, 0.5, st(C.iron)); g.rect(-24.4, L.CF + 0.5, 4.8, 0.5, st(C.iron)); g.rect(-19, L.CF + 0.1, 5.6, 0.12, st('#dfe3e6')); }
  });
  /* [B] parked inspection robot + blinking camera; red beacons */
  S.mid({ z: 9, name: 'cavern beacons', bbox: [-26.5, -92, 26.5, -60], minPx: 4 }, function (g) {
    var a = S.state.acc, on = XS.loop(g.t, 1.2) < 0.5;
    [[-26.2, -70], [26.2, -70], [-26.2, -85], [26.2, -85]].forEach(function (p) { g.circle(p[0], p[1], 0.22, { fill: a < 0.5 ? (on ? C.red : '#6b1a17') : C.okG }); });
    if (a < 0.5) { g.rect(-24.5, L.CF + 0.05, 0.9, 0.35, st('#59616e')); g.circle(-24.3, L.CF + 0.1, 0.1, { fill: INK }); g.circle(-23.8, L.CF + 0.1, 0.1, { fill: INK }); g.line(-24, L.CF + 0.4, -24, L.CF + 0.9, { stroke: INK, lw: 'fine' }); g.circle(-24, L.CF + 0.95, 0.08, { fill: on ? C.red : INK }); }
  });

  /* =========================== simulated events =========================== */
  var evCache = { n: -1, e: null };
  L.event = function (n) {
    if (evCache.n === n) return evCache.e;
    var r = XS.rand(4000 + n * 7), u = r(), e = { tr: [], em: [], had: [], mu: [], met: null, cap: '' }, i, k;
    function th() { return r.range(0.55, PI - 0.55); }
    function jet(phi, pt, col) { var t0 = th(), nt = r.int(8, 12); for (k = 0; k < nt; k++) e.tr.push({ phi: phi + r.range(-0.22, 0.22), th: t0 + r.range(-0.15, 0.15), pt: r.range(1.5, pt), q: r.sign(), col: col }); e.em.push({ phi: phi + r.range(-0.08, 0.08), th: t0, e: r.range(0.4, 0.8) }); e.had.push({ phi: phi, th: t0, e: r.range(0.6, 1) }); e.had.push({ phi: phi + 0.17, th: t0 + 0.1, e: r.range(0.2, 0.5) }); }
    function mu(phi) { var m = { phi: phi, th: th(), q: r.sign() }; e.mu.push(m); e.tr.push({ phi: phi, th: m.th, pt: 45, q: m.q, col: '#ff5a4f', mu: 1 }); }
    function el(phi) { var t0 = th(); e.tr.push({ phi: phi, th: t0, pt: 40, q: r.sign(), col: '#7fe07a' }); e.em.push({ phi: phi, th: t0, e: 1 }); }
    var p0 = r.range(0, TAU);
    if (u < 0.40) { e.cap = 'Two jets of hadrons'; jet(p0, 18, '#f2c14e'); jet(p0 + PI + r.range(-0.3, 0.3), 18, '#f2c14e'); }
    else if (u < 0.60) { e.cap = 'Z → μ⁺μ⁻ candidate (91 GeV)'; mu(p0); mu(p0 + PI + r.range(-0.25, 0.25)); }
    else if (u < 0.72) { e.cap = 'W → eν candidate: one electron, missing momentum'; el(p0); e.met = { phi: p0 + PI + r.range(-0.4, 0.4), m: 0.8 }; }
    else if (u < 0.84) { e.cap = 'Top-quark pair candidate: four jets, a muon, a neutrino'; for (i = 0; i < 4; i++) jet(p0 + i * 1.45 + r.range(-0.3, 0.3), 12, '#f2c14e'); mu(p0 + 0.75); e.met = { phi: p0 + 2.2, m: 0.6 }; }
    else if (u < 0.92) { e.cap = 'Higgs candidate → γγ (125 GeV)'; var t1 = th(), t2 = th(); e.em.push({ phi: p0, th: t1, e: 1, gam: 1 }); e.em.push({ phi: p0 + PI + r.range(-0.5, 0.5), th: t2, e: 0.9, gam: 1 }); }
    else { e.cap = 'Higgs candidate → 4 leptons (125 GeV)'; mu(p0); mu(p0 + 2.6); el(p0 + 1.3); el(p0 + 4.2); }
    var ns = r.int(30, 55); for (i = 0; i < ns; i++) e.tr.push({ phi: r.range(0, TAU), th: th(), pt: r.range(0.25, 1.6), q: r.sign(), col: null });
    e.cap += ' · simulated for this drawing'; evCache.n = n; evCache.e = e; return e;
  };
  L.evTime = function () { return S.state.stable ? S.t - S.state.evT : 99; };       // seconds into the current event (shown for 2.2 s)
  /* draw the tracker part of an event in the transverse plane about (cx,cy). map(r) -> drawn radius. prog 0..1 = track growth */
  L.drawTracksXY = function (g, cx, cy, ev, prog, map, lw, softCol) {
    var c = g.ctx, i, k, pass;
    for (pass = 0; pass < 2; pass++) {
      c.beginPath();
      for (i = 0; i < ev.tr.length; i++) {
        var tr = ev.tr[i]; if ((tr.col ? 1 : 0) !== pass) continue;
        var Rc = tr.pt / 0.6, smax = Rc * 2 > 1.07 ? 2 * Rc * Math.asin(Math.min(1, 1.07 / (2 * Rc))) : Rc * TAU * 1.3, n = Rc < 1.2 ? 14 : 7, cp = cos(tr.phi), sp = sin(tr.phi);
        for (k = 0; k <= n; k++) { var s = smax * prog * k / n, a = s / Rc, lx = Rc * sin(a), ly = tr.q * Rc * (1 - cos(a)), r = Math.hypot(lx, ly) || 1e-6, m = map(r) / r, x = cx + (lx * cp - ly * sp) * m, y = cy + (lx * sp + ly * cp) * m; if (k) c.lineTo(x, y); else c.moveTo(x, y); }
        if (pass) { g.paint({ stroke: tr.col, lw: lw * 1.6 }); c.beginPath(); }
      }
      if (!pass) g.paint({ stroke: softCol || '#9aa7b8', lw: lw, alpha: 0.8 });
    }
  };
  /* event in the A-A view: straight tracks in r-z, calorimeter cells, muons bending in the toroid (sagitta drawn x10) */
  S.mid({ z: 30, name: 'event A-A', bbox: [-13, -91, 13, -66], minPx: 3 }, function (g) {
    var tt = L.evTime(); if (tt > 2.2 || tt < 0) return; var ev = L.event(S.state.evN), al = tt > 1.6 ? 1 - (tt - 1.6) / 0.6 : 1, i, c = g.ctx;
    if (tt < 0.25) g.circle(0, BY, 0.25 + tt * 3, { fill: '#fff8c8', alpha: 0.8 * (1 - tt / 0.25) });
    g.alpha(al);
    var p = XS.clamp(tt / 0.4, 0, 1);
    if (g.px > 12) for (var pass = 0; pass < 2; pass++) { c.beginPath(); for (i = 0; i < ev.tr.length; i++) { var tr = ev.tr[i]; if ((tr.col ? 1 : 0) !== pass || (tr.col === null && i % 2)) continue; var sg = sin(tr.phi) >= 0 ? 1 : -1, ct = 1 / Math.tan(tr.th), rr = Math.min(1.1, 2.7 / Math.abs(ct || 0.01)) * p; c.moveTo(0, BY); c.lineTo(rr * ct, BY + sg * rr); if (pass) { g.paint({ stroke: tr.col, lw: 1.2 }); c.beginPath(); } } if (!pass) g.paint({ stroke: '#fff', lw: 0.6, alpha: 0.75 * al }); }
    if (tt > 0.4) { var q = XS.clamp((tt - 0.4) / 0.3, 0, 1);
      ev.em.forEach(function (m) { var sg = sin(m.phi) >= 0 ? 1 : -1, ct = 1 / Math.tan(m.th), z = XS.clamp(1.6 * ct, -3, 3); g.rect(z - 0.2, BY + sg * 1.42 - (sg < 0 ? 0.55 * m.e * q : 0), 0.4, 0.55 * m.e * q, { fill: '#ffd21f', stroke: '#e0451f', lw: 'obj' }); });
      ev.had.forEach(function (m) { var sg = sin(m.phi) >= 0 ? 1 : -1, ct = 1 / Math.tan(m.th), z = XS.clamp(3.0 * ct, -5.6, 5.6); g.rect(z - 0.3, BY + sg * 2.35 - (sg < 0 ? 1.7 * m.e * q : 0), 0.6, 1.7 * m.e * q, { fill: '#ff9a3c', stroke: '#c8321e', lw: 'fine' }); }); }
    if (tt > 0.8) { var pm = XS.clamp((tt - 0.8) / 0.4, 0, 1);
      ev.mu.forEach(function (m) { var sg = sin(m.phi) >= 0 ? 1 : -1, ct = XS.clamp(1 / Math.tan(m.th), -0.9, 0.9), pts = [], k; for (k = 0; k <= 10; k++) { var r = 1.1 + (11 - 1.1) * pm * k / 10, bend = r > 4.6 ? m.q * 0.03 * (r - 4.6) * (r - 4.6) : 0; pts.push([r * ct + bend, BY + sg * r]); } g.polyline(pts, { stroke: '#ff5a4f', lw: 1.8 }); });
      if (ev.mu.length && g.px > 14) L.cap(g, 'muon bend drawn ×10', 6, BY + 11.2, 0.4, { fill: C.red, minPx: 6 }); }
    g.alpha(1);
  });

  /* =========================== B-B: detector end-on at z = 0 (BACK, static) =========================== */
  var BX = L.BX;
  function polar(g, phi, fn) { g.push().translate(BX, BY).rotate(phi - PI / 2); fn(); g.pop(); }
  S.back({ z: -14, name: 'BB wheel ghost + feet + HS' }, function (g) {
    var p = [], k; for (k = 0; k < 16; k++) p.push(BX + 12.5 * cos(k * TAU / 16 + PI / 16), BY + 12.5 * sin(k * TAU / 16 + PI / 16)); g.poly(p, { fill: '#cfd3c8', stroke: '#8d96a1', lw: 'fine' });
    if (g.px > 5) for (k = 0; k < 16; k++) g.line(BX + 2 * cos(k * TAU / 16), BY + 2 * sin(k * TAU / 16), BX + 12.4 * cos(k * TAU / 16), BY + 12.4 * sin(k * TAU / 16), { stroke: '#b3b8ae', lw: 'hair' });
    [198.5, 211.5].forEach(function (x) { g.poly([x - 1.4, L.CF + 0.3, x + 1.4, L.CF + 0.3, x + 0.5, -86, x - 0.5, -86], st('#c9ced3', 'obj')); g.rect(x - 1.7, L.CF, 3.4, 0.3, st('#7d8791')); if (g.px > 8) { g.line(x - 1.2, L.CF + 0.4, x + 0.4, -86.2, { stroke: INK, lw: 'hair' }); g.line(x + 1.2, L.CF + 0.4, x - 0.4, -86.2, { stroke: INK, lw: 'hair' }); } });
    // HS towers either side, cable trays up the walls
    var c = g.ctx, y; [[191, 193.5], [216.5, 219]].forEach(function (t) { c.beginPath(); for (y = -89.4; y < -63; y += 2.6) { c.moveTo(t[0], y); c.lineTo(t[1], y); } c.moveTo(t[0], L.CF); c.lineTo(t[0], -63.4); c.moveTo(t[1], L.CF); c.lineTo(t[1], -63.4); g.paint({ stroke: '#6f9180', lw: 'obj' }); if (g.px > 6) for (y = -92; y < -64; y += 2.6) g.line(t[0], y, t[1], y + 2.6, { stroke: '#7d9a88', lw: 'fine' }); });
    g.rect(190.1, L.CF, 0.35, 28, { fill: '#3d4654' }); g.rect(219.5, L.CF, 0.35, 26, { fill: '#3d4654' });
    // crane bridge seen full length, trolley at x 200
    g.rect(195.2, L.RAIL + 0.18, 19.6, 0.95, { fill: C.jack, stroke: INK, lw: 'obj' }); g.shade(195.2, L.RAIL + 0.18, 19.6, 0.3, 0.16); g.rect(199, L.RAIL - 0.3, 2.4, 0.5, st('#59616e')); g.line(200.2, L.RAIL + 0.2, 200.2, -63.6, { stroke: INK, lw: 'fine' }); g.rect(199.8, -64.2, 0.8, 0.6, st(C.jack));
    if (g.px > 7) L.cap(g, '65 t', 208, L.RAIL + 0.8, 0.6);
  });
  S.back({ z: -10, name: 'BB detector' }, function (g) {
    var k, c = g.ctx;
    // coil end loops (pale, 3.5 m back) + cut legs + struts (two octagons)
    for (k = 0; k < 8; k++) polar(g, PI / 8 + k * PI / 4, function () { g.rect(-0.27, 5.85, 0.54, 3.0, st('#e3e4dd')); });
    [5.3, 9.4].forEach(function (r) { var p = []; for (k = 0; k < 8; k++) p.push(BX + r * cos(PI / 8 + k * PI / 4), BY + r * sin(PI / 8 + k * PI / 4)); g.poly(p, { stroke: '#8d96a1', lw: g.px > 8 ? 'obj' : 'fine' }); });
    // muon chambers: 8 large (between coils) + 8 small (on coils) per layer
    [[7.0, 0.6, 3.5, 7.0, 2.5], [10.0, 0.5, 4.7, 10.05, 3.3], [4.72, 0.4, 2.35, 4.32, 1.6]].forEach(function (m, li) {
      for (k = 0; k < 16; k++) { if (li === 1 && (k === 11 || k === 13)) continue; polar(g, k * PI / 8, function () { var lg = k % 2 === 0, w = lg ? m[2] : m[4], r = lg ? m[0] : m[3]; g.rect(-w / 2, r, w, m[1], st(C.mdt)); if (li < 2) g.rect(-w / 2, r + m[1], w, 0.07, { fill: C.tgc }); if (g.px > 20) g.line(-w / 2, r + m[1] / 2, w / 2, r + m[1] / 2, { stroke: '#8d96a1', lw: 'hair' }); }); }
    });
    for (k = 0; k < 8; k++) polar(g, PI / 8 + k * PI / 4, function () {
      [[4.75, 5.85], [8.85, 9.95]].forEach(function (l) { g.rect(-0.28, l[0], 0.56, l[1] - l[0], { fill: C.tor, stroke: INK, lw: 'obj' }); g.rect(-0.28, l[0] + 0.15, 0.56, 0.16, { fill: C.torS }); g.rect(-0.28, l[1] - 0.31, 0.56, 0.16, { fill: C.torS }); if (g.px > 18) g.rect(-0.14, l[0] + 0.4, 0.28, l[1] - l[0] - 0.8, { fill: C.cu, stroke: INK, lw: 'hair' }); });
    });
    // tile calorimeter: 64 wedges with girders at the rim
    g.circle(BX, BY, 4.4, st('#3d4654')); g.circle(BX, BY, 4.25, st(C.tile, 'obj'));
    if (g.px > 5) { c.beginPath(); for (k = 0; k < 64; k++) { var a = k * TAU / 64; c.moveTo(BX + 2.28 * cos(a), BY + 2.28 * sin(a)); c.lineTo(BX + 4.25 * cos(a), BY + 4.25 * sin(a)); } g.paint({ stroke: '#566d8a', lw: 'hair' }); }
    if (g.px > 30) { for (var r = 2.5; r < 4.2; r += 0.25) g.circle(BX, BY, r, { stroke: C.tileT, lw: 'hair', alpha: 0.6 }); }
    g.circle(BX, BY, 2.28, st('#8f97a0', 'obj')); g.circle(BX, BY, 2.19, { fill: '#b7e0da' }); g.circle(BX, BY, 2.0, st(C.lar));
    if (g.px > 14) { c.beginPath(); var n = g.px > 50 ? 256 : 96; for (k = 0; k < n; k++) { var a2 = k * TAU / n, rr; c.moveTo(BX + 1.4 * cos(a2), BY + 1.4 * sin(a2)); for (rr = 1.5; rr <= 2.0; rr += 0.1) { var a3 = a2 + ((Math.round(rr * 10) % 2) ? 0.012 : -0.012) * (96 / n) * 2; c.lineTo(BX + rr * cos(a3), BY + rr * sin(a3)); } } g.paint({ stroke: '#17695f', lw: 'hair' }); }
    g.circle(BX, BY, 1.4, { fill: '#b7e0da', stroke: INK, lw: 'hair' }); g.circle(BX, BY, 1.3, st('#8f97a0')); g.circle(BX, BY, 1.28, { fill: C.cu }); g.circle(BX, BY, 1.23, { fill: '#8f97a0' }); g.circle(BX, BY, 1.15, { fill: '#e9e4d6', stroke: INK, lw: 'fine' });
    g.circle(BX, BY, 1.07, st(C.trt)); g.circle(BX, BY, 0.56, { fill: '#e9e4d6', stroke: INK, lw: 'hair' });
    if (g.px > 40) { for (var r3 = 0.6; r3 < 1.06; r3 += 0.05) g.circle(BX, BY, r3, { stroke: '#b89a2a', lw: 'hair', dash: [1.5, 1.5] }); }
    [0.514, 0.443, 0.371, 0.299].forEach(function (r4) { g.circle(BX, BY, r4, { stroke: C.sct, lw: g.px > 40 ? 'obj' : 'fine' }); });
    g.circle(BX, BY, 0.15, { fill: C.pix }); if (g.px > 80) [0.1225, 0.0885, 0.0505, 0.033].forEach(function (r5) { g.circle(BX, BY, r5, { stroke: '#d9c7f2', lw: 'hair' }); }); g.circle(BX, BY, 0.0235, { fill: '#fff' });
  });
  /* B-B dynamic: toroid field arrows circulating, solenoid marker, curling event tracks inside r < 1.07 */
  S.mid({ z: 30, name: 'BB field + event', bbox: [192, -91, 218, -66], minPx: 4 }, function (g) {
    var k, a0 = g.t * 0.12, on = S.state.open < 1 ? 1 : 0;
    if (on) { for (k = 0; k < 8; k++) { var a = -(a0 + k * PI / 4) % TAU, r = 7.9; g.arc(BX, BY, r, a, a + 0.32, { stroke: '#2c6bd4', lw: 'obj', alpha: 0.55 }); var hx = BX + r * cos(a), hy = BY + r * sin(a); g.poly([hx, hy, hx + 0.35 * cos(a + 1.0), hy + 0.35 * sin(a + 1.0), hx + 0.35 * cos(a + 2.2), hy + 0.35 * sin(a + 2.2)], { fill: '#2c6bd4', alpha: 0.6 }); }
      if (g.px > 9) { L.cap(g, 'toroid field circles the beam · about 0.5 T', BX, BY + 8.5, 0.45, { fill: '#2c6bd4', minPx: 6 }); L.cap(g, '⊗ solenoid field 2 T along the beam', BX, BY - 1.75, 0.22, { fill: '#7a3f12', minPx: 6 }); } }
    var tt = L.evTime(); if (tt < 2.2 && tt >= 0 && g.px > 10) { g.alpha(tt > 1.6 ? 1 - (tt - 1.6) / 0.6 : 1); L.drawTracksXY(g, BX, BY, L.event(S.state.evN), XS.clamp(tt / 0.4, 0, 1), function (r) { return r; }, 0.7, '#2d3a55'); if (tt > 0.8) L.event(S.state.evN).mu.forEach(function (m) { g.line(BX + 1.1 * cos(m.phi), BY + 1.1 * sin(m.phi), BX + 10.6 * cos(m.phi), BY + 10.6 * sin(m.phi), { stroke: '#ff5a4f', lw: 1.6 }); }); g.alpha(1); }
  });
});
