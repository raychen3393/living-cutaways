/* LHC part — the surface strip of section A-A (dossier 2.8, Z1, Z24–Z31): hall SX1 with its 140 t cranes and the
   PX14 shielding beams, helium plant, tanks, cooling towers, SUX1/SGX1/SE1, fields; and beyond the site breaks the
   timber globe, tram terminus, restaurant + blackboard offices, data centre and the accelerator control centre.
   Shaft crane kinematics for action A4 (M9) live here: L.chPos(tt), L.hook(). */
XS.part('lhc', function (S) {
  var K = XS.kit, M = XS.mat, L = S.L, C = L.C, INK = C.ink, TAU = XS.TAU, PI = Math.PI, sin = Math.sin, cos = Math.cos, cap = L.cap, lerp = XS.lerp, clamp = XS.clamp;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  /* a simple cut building: interior (BACK) + cut walls and roof (FRONT). doors: list of [side(-1|1), y] */
  function shell(name, x0, x1, h, o) {
    o = o || {}; var w = x1 - x0, t = o.t || 0.35;
    S.back({ z: -40, name: name + ' room', bbox: [x0 - 1, -0.6, x1 + 1, h + 3] }, function (g) {
      K.room(g, x0, 0, w, h, { wall: o.wall || '#e4e0d2', floor: o.floor || 'concrete', dado: o.dado, dadoH: o.dadoH, ceil: 0.5, panel: o.panel });
      (o.floors || []).forEach(function (fy) { g.rect(x0, fy - 0.3, w, 0.3, st('#8a8d92')); g.shade(x0, fy - 0.75, w, 0.45, 0.14); });
      (o.doors || [[-1, 0], [1, 0]]).forEach(function (d) { g.rect(d[0] < 0 ? x0 - t : x1, d[1], t, 2.2, { fill: '#6a665e' }); });
    });
    S.front({ name: name + ' cut', bbox: [x0 - 1, -0.6, x1 + 1, h + 3] }, function (g) {
      var cut = o.cut || 'steel', doors = o.doors || [[-1, 0], [1, 0]];
      [-1, 1].forEach(function (sd) { var x = sd < 0 ? x0 - t : x1, ys = [-0.4], k; doors.filter(function (d) { return d[0] === sd; }).sort(function (a, b) { return a[1] - b[1]; }).forEach(function (d) { ys.push(d[1], d[1] + 2.2); }); ys.push(h); for (k = 0; k < ys.length; k += 2) if (ys[k + 1] > ys[k]) g.rect(x, ys[k], t, ys[k + 1] - ys[k], { cut: cut, lw: 'obj' }); });
      if (o.ridge) g.poly([x0 - t - 0.3, h, (x0 + x1) / 2, h + o.ridge, x1 + t + 0.3, h, x1 + t + 0.3, h + 0.3, (x0 + x1) / 2, h + o.ridge + 0.3, x0 - t - 0.3, h + 0.3], { cut: cut, lw: 'obj' });
      else g.rect(x0 - t - 0.2, h, w + 2 * t + 0.4, 0.35, { cut: cut, lw: 'obj' });
      g.rect(x0 - t, -0.5, w + 2 * t, 0.5, { cut: 'concrete', lw: 'obj' });
    });
  }
  function siteBreak(x0, x1, txt) { S.front({ name: 'site break ' + x0, bbox: [x0 - 3, -1, x1 + 3, 9] }, function (g) { [x0, x1].forEach(function (x) { g.polyline([[x, -1], [x, 2.6], [x - 0.5, 3.0], [x + 0.5, 3.4], [x, 3.8], [x, 8]], { stroke: INK, lw: 'obj' }); }); g.rect(x0 + 0.4, 4.6, x1 - x0 - 0.8, 1.6, st(C.paper)); cap(g, txt, (x0 + x1) / 2, 5.4, 0.8, { fit: x1 - x0 - 1.2, weight: 700, minPx: 3 }); }); }

  /* =========================== Z1  SX1 surface hall =========================== */
  S.back({ z: -40, name: 'SX1 interior', bbox: [-43, -1, 43, 21] }, function (g) {
    g.rect(-42, 0, 84, 20, { fill: '#e9e3cf' }); g.shade(-42, 19.2, 84, 0.8, 0.18); g.rect(-42, 10, 84, 2, { fill: '#bfe0ee' }); g.rect(-42, 10, 84, 2, { stroke: INK, lw: 'fine' });
    var x, c = g.ctx; for (x = -42; x <= 42.01; x += 6) { g.rect(x - 0.15, 0, 0.3, 19.6, { fill: '#b9b29a' }); if (g.px > 4 && x < 42) { g.line(x, 18, x + 3, 19.6, { stroke: '#a39c84', lw: 'fine' }); g.line(x + 3, 19.6, x + 6, 18, { stroke: '#a39c84', lw: 'fine' }); } }
    g.rect(-42, 18, 84, 0.2, { fill: '#a39c84' }); g.rect(-42, 13.2, 84, 0.3, st('#59616e')); g.rect(-42, 12.6, 84, 0.6, { fill: '#cfc7ad' });
    g.rect(-42, 0, 84, 0.1, { fill: '#aeb2b0' });
    if (g.px > 6) { g.line(-40, 0.05, -20, 0.05, { stroke: C.hvY, lw: 'obj' }); cap(g, 'PX14', -9, 2.4, 1.2, { alpha: 0.5, weight: 700, maxPx: 22 }); cap(g, 'PX16', 14, 2.4, 1.0, { alpha: 0.5, weight: 700, maxPx: 22 }); }
    // mural (own design: concentric layered detector with a wedge cut out)
    g.rect(1.6, 1.8, 4.8, 10.6, st('#f6f0dc')); [[3.6, C.mdt], [2.9, C.tile], [2.0, C.lar], [1.2, C.trt], [0.6, C.sct], [0.25, C.pix]].forEach(function (r) { g.circle(4, 7.2, r[0] * 0.62, st(r[1], 'hair')); }); g.sector(4, 7.2, 2.3, -0.2, 0.9, { fill: '#f6f0dc' });
    // r4 upper half: crane-rail service walkway with railing and ladder, a stored muon-chamber rack, cable reels on a mezzanine
    g.rect(-42, 13.5, 30, 0.12, st('#7d8791', 'hair')); K.railing(g, -42, 13.62, -12, 13.62, { h: 1.0, posts: 1.5, color: C.hvY }); g.line(-41.2, 0, -41.2, 13.5, { stroke: '#7d8791', lw: 'obj' }); g.line(-40.8, 0, -40.8, 13.5, { stroke: '#7d8791', lw: 'obj' }); if (g.px > 8) for (x = 0.4; x < 13.5; x += 0.35) g.line(-41.2, x, -40.8, x, { stroke: '#7d8791', lw: 'hair' });
    g.rect(-38.5, 4.0, 0.2, 5.6, st('#59616e', 'hair')); g.rect(-30.7, 4.0, 0.2, 5.6, st('#59616e', 'hair')); [4.0, 5.9, 7.8].forEach(function (yy, k) { g.rect(-38.5, yy, 8, 0.14, st('#59616e', 'hair')); g.rect(-38.1, yy + 0.14, 7.2, 1.2, st(k === 1 ? '#c9ced3' : C.mdt, 'fine')); if (g.px > 10) for (x = -37.9; x < -31; x += 0.3) g.line(x, yy + 0.2, x, yy + 1.28, { stroke: '#59616e', lw: 'hair' }); });
    if (g.px > 8) cap(g, 'spare muon chambers (BIS / BMS)', -34.5, 9.95, 0.32);
    g.rect(22, 8.0, 12, 0.18, st('#59616e')); K.railing(g, 22, 8.18, 34, 8.18, { h: 1.0, posts: 2, color: '#7d8791' }); [24, 26.4, 28.8].forEach(function (cx, k) { g.circle(cx, 8.98, 0.8, st(['#8a6a44', '#b08d57', '#8a6a44'][k], 'fine')); g.circle(cx, 8.98, 0.22, { fill: '#3d4654' }); });
    if (g.px > 8) cap(g, 'fibre and cable reels', 27, 10.5, 0.3);
    // lay-down side A: transport frames, trestles, slings rack, flatbed trailer inside the roller door
    g.rect(-40.6, 0.9, 9.6, 0.25, st('#59616e')); K.wheel(g, -39, 0.45, 0.45, 0, { solid: true, color: '#2a2d33' }); K.wheel(g, -37.8, 0.45, 0.45, 0, { solid: true, color: '#2a2d33' }); K.wheel(g, -32.2, 0.45, 0.45, 0, { solid: true, color: '#2a2d33' });
    [-33.2, -28.8].forEach(function (tx) { g.line(tx - 0.5, 0, tx, 1.0, { stroke: INK, lw: 'obj' }); g.line(tx + 0.5, 0, tx, 1.0, { stroke: INK, lw: 'obj' }); });
    g.rect(-26.5, 0, 0.2, 2.6, st('#59616e')); g.rect(-24.3, 0, 0.2, 2.6, st('#59616e')); g.rect(-26.5, 2.5, 2.4, 0.15, st('#59616e')); if (g.px > 8) [-26, -25.5, -25, -24.6].forEach(function (sx) { g.quad(sx, 2.5, sx + 0.15, 1.2, sx, 0.6, { stroke: C.hvO, lw: 'obj' }); });
    // side C: tool crib, forklift, leak detector, lead bricks, bike rack; V2 viewing platform
    g.rect(22, 0, 6, 3, { stroke: '#59616e', lw: 'obj' }); if (g.px > 6) { for (x = 22.5; x < 28; x += 0.5) g.line(x, 0, x, 3, { stroke: '#8a9199', lw: 'hair' }); K.shelf(g, 22.3, 0, 2.4, 2.2, { goods: 'parts', rows: 4 }); K.table(g, 25.2, 0, 2.2, { items: 'tools' }); }
    /* forklift: mast, carriage and forks, overhead guard, seat, counterweight */ g.rect(28.55, 0.15, 0.1, 2.7, st('#3d4654', 'hair')); g.rect(28.7, 0.15, 0.1, 2.5, st('#3d4654', 'hair')); g.rect(28.45, 0.55, 0.45, 0.5, st('#59616e', 'hair')); g.rect(27.4, 0.08, 1.2, 0.07, st('#3d4654', 'hair')); g.rect(28.5, 0.08, 0.08, 0.6, st('#3d4654', 'hair'));
    g.poly([28.9, 0.35, 31.3, 0.35, 31.3, 1.2, 30.6, 1.35, 29.4, 1.35, 28.9, 1.0], st(C.hvO, 'obj')); g.rect(30.7, 0.35, 0.6, 1.1, st('#3d4654', 'hair')); g.rect(29.9, 1.35, 0.5, 0.35, st('#2b2b2b', 'hair')); g.rect(29.8, 1.35, 0.1, 0.8, { fill: '#2b2b2b' });
    g.line(29.2, 1.35, 29.2, 2.45, { stroke: '#3d4654', lw: 'obj' }); g.line(30.75, 1.45, 30.75, 2.45, { stroke: '#3d4654', lw: 'obj' }); g.line(29.1, 2.45, 30.85, 2.45, { stroke: '#3d4654', lw: 'obj' }); if (g.px > 14) for (var gx = 29.4; gx < 30.7; gx += 0.25) g.line(gx, 2.45, gx, 2.4, { stroke: '#3d4654', lw: 'fine' }); g.line(29.3, 1.9, 29.6, 1.6, { stroke: '#2b2b2b', lw: 'fine' });
    L.tyre(g, 29.45, 0.3, 0.3); L.tyre(g, 30.8, 0.26, 0.26);
    K.pallet(g, 20.6, 0, 1.2); g.rect(20.7, 0.15, 1.0, 0.5, st('#6a6f78'));
    g.rect(30, 5.85, 8.5, 0.15, st('#59616e')); K.railing(g, 30, 6, 38.5, 6, { h: 1.05, posts: 1.7, color: '#7d8791' }); K.stairs(g, 39.5, 0, 38.5, 6, { color: '#7d8791', steps: 18 }); g.rect(31, 0, 0.2, 5.85, { fill: '#7d8791' }); g.rect(37, 0, 0.2, 5.85, { fill: '#7d8791' });
    for (x = 0; x < 4; x++) L.bike(g, 32.7 + x * 1.15, 0, ['#d4322c', '#3d6a9a', '#2f4a3c', '#e9b92b'][x], 1);
    if (g.px > 30) { g.ellipse(-12.6, 18.35, 0.18, 0.1, st('#8a8d92', 'hair')); g.circle(-12.42, 18.45, 0.06, { fill: '#8a8d92' }); }     // a pigeon on a truss
  });
  S.front({ name: 'cut: SX1', bbox: [-43.5, -1, 43.5, 21] }, function (g) {
    g.rect(-42.4, 9.5, 0.4, 10.5, { cut: 'steel', lw: 'obj' }); g.rect(42, 2.4, 0.4, 17.6, { cut: 'steel', lw: 'obj' }); g.rect(-42.6, 20, 85.2, 0.4, { cut: 'steel', lw: 'obj' });
    [[-42.4, -20.5], [2.5, 5.3], [22.7, 42.4]].forEach(function (s) { g.rect(s[0], -0.6, s[1] - s[0], 0.6, { cut: 'concrete', lw: 'obj' }); });
    g.rect(1, -0.6, 1.5, 0.6, { cut: 'concrete', lw: 'obj' });
    for (var i = 0; i < 10; i++) g.rect(7.75 + i * 1.255, 0.3, 1.2, 1.2, { cut: 'concrete', lw: 'fine' });      // PX16 always beamed over
    K.railing(g, 7.7, 1.5, 20.3, 1.5, { h: 1.0, posts: 2.1, color: C.jack });
  });
  /* SX1 high-bay lamps (half off with beam), shielding beams over PX14 (craned off in a technical stop) */
  S.mid({ z: 3, name: 'SX1 lamps + shield beams', bbox: [-42, 0, 42, 19] }, function (g) {
    var s0 = S.state, i, n = 15, on = Math.round(s0.shield * n);
    for (i = 0; i < 14; i++) { var lit = s0.acc > 0.5 || i % 2 === 0, x = -39 + i * 6; g.poly([x - 0.35, 17.6, x + 0.35, 17.6, x + 0.2, 17.95, x - 0.2, 17.95], { fill: lit ? '#fff6d8' : '#8a8d92', stroke: INK, lw: 'hair' }); }
    for (i = 0; i < n; i++) { if (i < on) g.rect(-18 + i * 1.2, 0.3, 1.2, 1.2, { cut: 'concrete', lw: 'fine' }); else { var k = i - on, j = n - 1 - i; g.rect(-36 + (j % 8) * 1.3, 0.05 + Math.floor(j / 8) * 1.22, 1.2, 1.2, { cut: 'concrete', lw: 'fine' }); } }
    if (on < n) K.railing(g, -18, 0, -18 + (n - on) * 1.2, 0, { h: 1.05, posts: 1.5, color: C.jack });
  });

  /* ---- shaft crane SX-1 and the muon chamber of action A4 (M9) ---- */
  /* chamber: x,y = centre-bottom; w = drawn length (foreshortens while it turns); hang = on the hook */
  L.chPos = function (tt) {
    if (tt < 6) return { x: -31, y: 1.0, w: 5, hang: tt > 5 };
    if (tt < 16) return { x: lerp(-31, -9, XS.smooth(clamp((tt - 8) / 6, 0, 1))), y: lerp(1.0, 6, clamp((tt - 6) / 4, 0, 1)), w: 5, hang: true };
    if (tt < 46) { var u = (tt - 16) / 30, sw = 0.15 * Math.exp(-(tt - 16) / 12) * sin((tt - 16) * TAU / 6), rot = clamp((tt - 20) / 10, 0, 1); return { x: -9 + sw, y: lerp(6, -66, u), w: 2.2 + 2.8 * Math.abs(cos(rot * PI)), hang: true }; }
    if (tt < 50) return { x: -9, y: -66, w: 5, hang: tt < 47 };
    var q = XS.smooth(clamp((tt - 50) / 8, 0, 1)); return { x: lerp(-9, -2.48, q), y: lerp(-66, L.BY + L.BO[0], q), w: 5, hang: false };
  };
  L.craneTarget = function () {   // [bridge x, hook y] wanted now
    var s0 = S.state; if (s0.seq !== 'lower') return [-9, 10]; var tt = L.chT(), p = L.chPos(tt);
    if (tt < 5.5) return [lerp(-9, -31, XS.smooth(tt / 5.5)), lerp(10, 3.9, clamp(tt / 5, 0, 1))];
    if (tt < 47) return [p.x, p.y + 2.9]; if (tt < 58) return [-9, -62.1]; return [-9, -62.1 + (tt - 58) * 4];
  };
  S.onUpdate(function (t, dt) { var s0 = S.state; if (s0.hookY == null) { s0.hookY = 10; s0.brX = -9; } var tg = L.craneTarget(), lim = s0.seq === 'lower' ? 80 : 6; s0.hookY += clamp(tg[1] - s0.hookY, -lim * dt, lim * dt); s0.brX += clamp(tg[0] - s0.brX, -8 * dt, 8 * dt); });
  function chamber(g, p) { g.rect(p.x - p.w / 2 - 0.15, p.y, p.w + 0.3, 0.12, st('#59616e')); g.rect(p.x - p.w / 2, p.y + 0.12, p.w, 0.36, st('#9fc2e8')); g.rect(p.x - p.w / 2, p.y + 0.48, p.w, 0.1, st('#59616e')); }
  S.mid({ z: 44, name: 'SX1 cranes + chamber', bbox: [-42, -70, 42, 17] }, function (g) {
    var s0 = S.state, bx = s0.brX == null ? -9 : s0.brX, hy = s0.hookY == null ? 10 : s0.hookY, lower = s0.seq === 'lower', tt = L.chT();
    [[bx, hy], [34, 11]].forEach(function (c, i) {
      g.rect(c[0] - 1.1, 13.5, 2.2, 2.6, { fill: C.jack, stroke: INK, lw: 'obj' }); g.shade(c[0] - 1.1, 13.5, 2.2, 0.8, 0.16); g.rect(c[0] - 0.9, 16.1, 1.8, 0.9, st('#59616e'));
      K.winch(g, c[0], 16.55, 0.4, -c[1] * 4 / 0.6); L.hookBlock(g, c[0], 16.2, c[1], 1.5, { basket: i === 1 });
      if (g.px > 8) cap(g, '140 t', c[0], 14.8, 0.6, { weight: 700 });
    });
    if (s0.ppl < 0.3 && !lower) return;
    // the chamber: on its trestles, on the hook, or on the HS landing
    var p = lower ? L.chPos(tt) : null;
    if (!lower) { if (!s0.chamber) chamber(g, { x: -31, y: 1.0, w: 5 }); return; }
    chamber(g, p);
    if (p.hang) { var sy = hy; g.rect(p.x - 3, sy - 0.75, 6, 0.3, st(C.jack)); g.line(p.x, sy, p.x - 2.6, sy - 0.5, { stroke: INK, lw: 'fine' }); g.line(p.x, sy, p.x + 2.6, sy - 0.5, { stroke: INK, lw: 'fine' }); [-1, 1].forEach(function (sd) { g.line(p.x + sd * 2.8, sy - 0.75, p.x + sd * p.w / 2 * 0.9, p.y + 0.55, { stroke: C.hvO, lw: 'fine' }); g.line(p.x + sd * 1.2, sy - 0.75, p.x + sd * p.w / 2 * 0.4, p.y + 0.55, { stroke: C.hvO, lw: 'fine' }); }); }
    if (tt > 50 && g.px > 10) { var k = clamp(Math.floor(tt - 55), 0, 3); [C.hvY, C.red, C.b1].forEach(function (col, i) { if (i < k) g.line(-0.3 - i * 0.25, L.BY + L.BO[1], -0.3 - i * 0.25, L.BY + L.BO[1] + 0.8, { stroke: col, lw: 'obj' }); }); if (tt > 58) g.circle(-0.4, L.BY + 10.25, 0.08, { fill: C.okG }); }
    if (tt > 16 && tt < 46 && g.px > 3) { g.rect(-7.6, p.y + 1.2, 9, 1.3, { fill: C.paper, stroke: INK, lw: 'hair', alpha: 0.9 }); cap(g, 'depth ' + Math.max(0, -p.y).toFixed(0) + ' m · real descent 30–40 min', -3.1, p.y + 1.85, 0.5, { fit: 8.6, minPx: 3 }); }
  });

  /* =========================== plant around SX1: SH1, tanks, cooling towers, SUX1, SGX1, SE1 =========================== */
  shell('SH1', -120, -94, 9, { cut: 'concrete', t: 0.6, wall: '#d8d4c4' });
  S.back({ z: -20, name: 'SH1 plant', bbox: [-120, 0, -94, 9] }, function (g) {
    for (var i = 0; i < 4; i++) { var x = -118.6 + i * 4.6; g.rect(x, 0, 4, 0.3, st('#59616e')); K.motor(g, x + 0.1, 0.3, 1.5, 1.2, { color: '#6a7fa0' }); g.rrect(x + 1.7, 0.3, 2.2, 1.5, 0.3, st('#7f95b5', 'obj')); K.tank(g, x + 2.5, 1.9, 1.0, 3.6, { round: 'v', color: '#aab2b8', level: 0 }); if (g.px > 14) cap(g, 'C' + (i + 1), x + 2.8, 1.05, 0.3, { weight: 700, fill: '#fff' }); }
    K.pipe(g, [[-118, 6.2], [-100.5, 6.2], [-100.5, 5.2]], 0.4, { color: '#b08d57', flanges: true, every: 3 }); K.pipe(g, [[-118, 7.1], [-99, 7.1]], 0.3, { color: C.okG });
    g.rect(-99.4, 0, 5, 2.8, st('#e9e3cf')); K.window(g, -99, 1.0, 2.2, 1.3, { type: 'grid', cols: 2, rows: 1 }); K.console(g, -98.8, 0, 1.8, 1.0); if (g.px > 14) { g.rect(-104.5, 2.2, 1.0, 1.0, st(C.b1)); g.arc(-104, 2.62, 0.3, 0.2, PI - 0.2, { stroke: '#fff', lwWorld: 0.07 }); g.rrect(-104.4, 2.35, 0.18, 0.3, 0.06, { fill: '#fff' }); g.rrect(-103.78, 2.35, 0.18, 0.3, 0.06, { fill: '#fff' }); }
  });
  S.back({ z: -20, name: 'tank farm + pipe bridge', bbox: [-94, 0, -42, 12] }, function (g) {
    [-88, -83, -78].forEach(function (x) { g.rect(x - 1.2, 0, 0.3, 1.6, st('#8a8d92')); g.rect(x + 0.9, 0, 0.3, 1.6, st('#8a8d92')); g.circle(x, 3.25, 1.75, st('#e6e8e6', 'obj')); g.arc(x, 3.25, 1.4, 2.2, 3.6, { stroke: '#fff', lw: 'obj' }); g.shadePoly([x - 1.5, 2.4, x + 1.5, 2.4, x + 1.0, 1.75, x - 1.0, 1.75], 0.1); if (g.px > 10) cap(g, 'He', x, 3.25, 0.7); });
    [-73, -68].forEach(function (x, k) { g.rrect(x - 1.5, 1.0, 3, 10, 1.4, st('#f2f3f1', 'obj')); g.shade(x + 0.6, 1.4, 0.9, 9.2, 0.1); g.rect(x - 1.2, 0, 0.2, 1.4, st('#8a8d92')); g.rect(x + 1.0, 0, 0.2, 1.4, st('#8a8d92')); if (g.px > 8) cap(g, k ? 'LAr' : 'LN₂', x, 6.5, 0.8); g.rect(x + 1.6, 0.2, 1.2, 1.6, st('#dfe9f0', 'hair')); if (g.px > 10) for (var i = 0; i < 5; i++) g.line(x + 1.75 + i * 0.22, 0.2, x + 1.75 + i * 0.22, 1.8, { stroke: '#fff', lw: 'obj' }); });
    // pipe bridge at y 5 from SH1 to SX1 / PX16
    [-92, -80, -66, -52, -44].forEach(function (x) { g.rect(x - 0.12, 0, 0.24, 5, st(C.jack, 'hair')); }); g.rect(-94, 4.9, 52, 0.25, st(C.jack)); K.pipe(g, [[-94, 5.5], [-42, 5.5]], 0.35, { color: C.ss }); K.pipe(g, [[-94, 5.95], [-42, 5.95]], 0.25, { color: '#b08d57' });
  });
  S.back({ z: -20, name: 'cooling towers', bbox: [-64, 0, -46, 12] }, function (g) {
    [-63.5, -54.5].forEach(function (x) { g.rect(x, 1.2, 8, 7.6, st('#cfd4d0', 'obj')); g.rect(x, 0, 8, 1.2, st('#7d8791')); g.rect(x + 0.3, 0.3, 7.4, 0.6, { fill: '#4d86b3' }); for (var y = 2; y < 6; y += 0.6) g.line(x + 0.4, y, x + 7.6, y + 0.25, { stroke: '#8a9199', lw: 'fine' }); g.rect(x + 2, 8.8, 4, 1.2, st('#aab2b8')); g.rect(x + 1.6, 8.8, 4.8, 0.12, st('#7d8791', 'hair'));
      if (g.px > 4) { for (var lv = 0; lv < 8; lv++) g.line(x + 0.2 + lv * 0.97, 1.3, x + 0.9 + lv * 0.97, 1.3, { stroke: '#59616e', lw: 'fine' }); var fl = []; for (var fx = x + 0.6; fx < x + 7.6; fx += 0.45) { fl.push(fx, 6.2, fx, 2.0); } g.ctx.beginPath(); for (var q = 0; q < fl.length; q += 4) { g.ctx.moveTo(fl[q], fl[q + 1]); g.ctx.lineTo(fl[q + 2], fl[q + 3]); } g.paint({ stroke: '#7fb3d6', lw: 'hair', dash: [3, 4] }); }
      if (g.px > 6) { K.ladder(g, x + 7.8, 0, 9.0); g.rect(x + 6.2, 8.8, 1.9, 0.1, st('#7d8791', 'hair')); K.railing(g, x + 6.2, 8.9, x + 8.1, 8.9, { h: 1.0, posts: 0.9, color: C.hvY }); if (g.px > 10) cap(g, 'fill: water falls, air rises', x + 4, 4.4, 0.32, { fill: '#3a4660' }); } });
  });
  S.mid({ z: 3, name: 'cooling fans', bbox: [-64, 8, -46, 11], minPx: 5 }, function (g) { [-59.5, -50.5].forEach(function (x) { var a = g.t * 12.5, w = 1.8 * Math.abs(cos(a)); g.rect(x - w, 9.9, 2 * w, 0.14, { fill: '#3d4654' }); g.rect(x - 0.1, 9.3, 0.2, 0.7, { fill: '#3d4654' }); }); });
  S.emitter({ kind: 'steam', x: -59.5, y: 10.4, rate: 1.5, life: 7, size: 1.1, grow: 2.4, vel: [0.4, 1.3], wind: 2, alpha: 0.5, bbox: [-64, 10, -20, 30], minPx: 2 });
  S.emitter({ kind: 'steam', x: -50.5, y: 10.4, rate: 1.5, life: 7, size: 1.1, grow: 2.4, vel: [0.4, 1.3], wind: 2, alpha: 0.5, bbox: [-56, 10, -12, 30], minPx: 2 });
  S.emitter({ kind: 'steam', x: -71.2, y: 0.9, rate: 3, life: 2.5, size: 0.25, grow: 2, vel: [0.3, -0.25], gravity: 0.3, alpha: 0.3, style: 'disc', color: '#f4f8fa', bbox: [-73, 0, -66, 2], minPx: 9 });   // r4: faint disc fog, not outlined puffs   // cold nitrogen fog FALLS
  shell('SUX1', 46, 64, 13, { cut: 'steel', wall: '#dcdcd0' });
  S.back({ z: -20, name: 'SUX1 plant', bbox: [46, 0, 64, 18] }, function (g) {
    K.duct(g, [[47, 9], [62, 9]], 3.2, { color: '#b7bfc4' }); g.rect(55.5, 0, 0.4, 7.4, st('#c9d2c0')); if (g.px > 6) for (var y = 0.4; y < 7; y += 0.5) g.line(55.5, y, 55.9, y + 0.3, { stroke: INK, lw: 'hair' });
    K.motor(g, 47.5, 0, 2.2, 1.4); K.motor(g, 51, 0, 2.2, 1.4); K.panel(g, 58, 0, 2.4, 2.1); [50, 59].forEach(function (x) { g.rect(x - 0.7, 13.3, 1.4, 3.7, st('#b7bfc4', 'obj')); g.rect(x - 0.85, 16.9, 1.7, 0.25, st('#59616e')); });
  });
  S.mid({ z: 3, name: 'SUX1 fans', bbox: [48, 7, 62, 11], minPx: 4 }, function (g) { K.fan(g, 50, 9, 1.25, g.t * 18.8, { blades: 8 }); K.fan(g, 59, 9, 1.25, -g.t * 18.8, { blades: 8 }); });
  shell('SGX1', 68, 80, 6, { cut: 'concrete', wall: '#e2e6d8' });
  S.back({ z: -20, name: 'SGX1 gas', bbox: [68, 0, 80, 9] }, function (g) {
    for (var i = 0; i < 9; i++) { g.rrect(68.5 + i * 0.5, 0, 0.36, 1.6, 0.15, st([C.b1, '#8a9199', '#8a9199', C.hvG, '#8a9199', C.red, '#8a9199', C.b1, '#8a9199'][i], 'hair')); }
    K.panel(g, 73.6, 0.6, 2.6, 2.2); if (g.px > 16) for (i = 0; i < 6; i++) { g.rect(73.8 + i * 0.4, 0.9, 0.12, 1.2, st('#eaf7f8', 'hair')); g.circle(73.86 + i * 0.4, 1.1 + 0.6 * XS.hash(i, 3), 0.05, { fill: C.red }); }
    g.rect(77.3, 0, 2.2, 2.4, { stroke: C.hvY, lw: 'obj' }); g.rrect(77.6, 0, 0.36, 1.5, 0.15, st(C.red, 'hair')); g.rrect(78.2, 0, 0.36, 1.5, 0.15, st(C.red, 'hair')); if (g.px > 14) { g.poly([78.9, 1.6, 79.3, 1.6, 79.1, 2.0], st(C.hvY, 'hair')); } g.rect(79, 6.3, 0.4, 2.2, st('#8a9199'));
  });
  shell('SE1', 84, 98, 7, { cut: 'concrete', wall: '#dcdcd0' });
  S.back({ z: -20, name: 'SE1 switchgear + transformers', bbox: [84, -6, 111, 8] }, function (g) {
    for (var i = 0; i < 9; i++) { g.rect(85 + i * 1.3, 0, 1.2, 2.3, st('#b7bcc2')); if (g.px > 12) { g.rect(85.2 + i * 1.3, 1.5, 0.8, 0.5, st('#3d4654', 'hair')); g.circle(85.6 + i * 1.3, 1.1, 0.08, { fill: i % 3 ? C.okG : C.red }); } }
    [100.5, 106].forEach(function (x) { g.rect(x - 1.2, 0, 0.4, 4.2, { cut: 'concrete', lw: 'obj' }); g.rect(x, 0.3, 3, 2.4, st('#7d8791', 'obj')); for (var k = 0; k < 6; k++) g.rect(x + 0.2 + k * 0.45, 0.5, 0.25, 1.9, st('#8f97a0', 'hair')); [0.5, 1.5, 2.5].forEach(function (d) { g.rect(x + d - 0.08, 2.7, 0.16, 0.9, st('#b5482f', 'hair')); }); g.rect(x - 0.2, 0, 3.4, 0.3, st('#59616e')); });
    g.rect(109.6, 0, 0.4, 4.2, { cut: 'concrete', lw: 'obj' }); K.pipe(g, [[100, -1.2], [24, -1.2]], 0.3, { color: '#3d4654' }); if (g.px > 10) cap(g, '18 kV', 91, 3.2, 0.6);
  });
  /* fields: hedge, vines, survey pillar, mowing tractor, cows */
  S.back({ z: -20, name: 'fields', bbox: [111, 0, 162, 6] }, function (g) {
    for (var x = 113; x < 124; x += 1.3) K.shrub(g, x, 0, 1.6); for (x = 141; x < 160; x += 1.6) { g.line(x, 0, x, 1.3, { stroke: '#7a5a3a', lw: 'fine' }); g.ellipse(x, 0.9, 0.45, 0.5, { fill: '#5f8f3e' }); }
    g.rect(137.6, 0, 0.5, 1.3, st('#c9c6ba')); g.rect(137.45, 1.3, 0.8, 0.1, st('#8a8d92')); if (g.px > 20) cap(g, 'survey pillar', 137.85, 1.75, 0.2, { minPx: 6 });
  });
  [126, 129.5, 131, 134, 152, 156].forEach(function (x, i) { S.person({ critter: 'cow', name: ['Marguerite', 'Bella', 'Noisette', 'Flocon', 'Tulipe', 'Quark'][i], role: 'Cow', note: 'Grazing directly above a 6.8 TeV proton beam, unbothered.', at: [x, 0], facing: i % 2 ? 1 : -1, z: 10 }); });
  S.mid({ z: 12, name: 'mower', bbox: [112, 0, 160, 3], minPx: 3 }, function (g) { var x = 114 + XS.pingpong(g.t, 44) * 42, d = (g.t % 44) < 22 ? 1 : -1; g.push().translate(x, 0).scale(d, 1); g.rect(-1.2, 0.5, 2.2, 0.8, st(C.red)); g.rect(-0.9, 1.3, 1.0, 0.9, st('#bfe0ee')); K.wheel(g, -0.6, 0.6, 0.6, -x / 0.6 * d, { color: '#2a2d33' }); K.wheel(g, 0.8, 0.35, 0.35, -x / 0.35 * d, { color: '#2a2d33' }); g.rect(1.1, 0.1, 0.9, 0.25, st(C.jack)); g.pop(); });
  S.flock({ kind: 'bird', n: 1, area: [120, 24, 150, 36], size: 1.6, color: '#8a4a2a', speed: 3 }); S.flock({ kind: 'bird', n: 5, area: [-40, 18, 44, 30], size: 0.5, color: '#2a2d33' });

  /* =========================== Z27/28: road, tram terminus, globe =========================== */
  siteBreak(-220, -216, '600 m'); siteBreak(-344, -340, '3 km');
  S.back({ z: -20, name: 'road + terminus', bbox: [-164, -1, -122, 9] }, function (g) {
    g.rect(-164, -0.25, 40, 0.25, { fill: '#59616e' }); g.rect(-150, 0, 18, 0.3, st('#c9c6ba')); K.track(g, -164, -131, 0.02, { ballast: false });
    g.rect(-146, 0.3, 0.12, 2.6, { fill: '#59616e' }); g.rect(-139, 0.3, 0.12, 2.6, { fill: '#59616e' }); g.rect(-146.6, 2.9, 8.4, 0.15, st('#7d8791')); g.rect(-146, 0.3, 7, 2.2, { fill: '#bfe0ee', alpha: 0.35 }); K.bench(g, -144.5, 0.3, 2);
    g.line(-164, 5.6, -131, 5.6, { stroke: INK, lw: 'hair' }); [-160, -148, -136].forEach(function (x) { g.rect(x - 0.08, 0, 0.16, 6, { fill: '#59616e' }); g.line(x, 6, x + 1.2, 5.65, { stroke: INK, lw: 'fine' }); });
    g.rect(-126.2, 0, 2.2, 2.6, st('#e9e3cf')); K.window(g, -125.8, 1.1, 1.3, 1.0, { type: 'grid', cols: 2, rows: 1 }); g.rect(-126.5, 2.6, 2.8, 0.15, st('#59616e')); g.rect(-124.05, 0, 0.1, 2.2, { fill: '#59616e' }); if (g.px > 5) for (var x = -123.8; x < -120.4; x += 0.35) g.line(x, 0, x, 2.0, { stroke: '#59616e', lw: 'fine' });
  });
  S.mid({ z: 2, name: 'flags + barrier', bbox: [-131, 0, -121, 9], minPx: 3 }, function (g) {
    var cols = [['#d52b1e', '#fff'], ['#0055a4', '#fff', '#ef4135'], ['#000', '#dd0000', '#ffce00'], ['#009246', '#fff', '#ce2b37'], ['#aa151b', '#f1bf00', '#aa151b'], ['#012169', '#fff', '#c8102e'], ['#ae1c28', '#fff', '#21468b'], ['#006aa7', '#fecc00'], ['#dc143c', '#fff'], ['#ed2939', '#fff', '#ed2939'], ['#0d5eaf', '#fff'], ['#ba0c2f', '#fff', '#00205b']];
    cols.forEach(function (c, i) { K.flag(g, -163 + i * 1.05 + 32.5, 7.2 - (i % 2) * 0.5, 0.9, 0.55, { colors: c, pole: 7.2 - (i % 2) * 0.5 }); });
    g.push().translate(-126.6, 1.0).rotate(-(0.05 + 1.3 * clamp(sin(g.t * 0.2) * 3, 0, 1))); g.rect(-3.4, -0.05, 3.4, 0.12, st(C.red, 'hair')); g.pop();
  });
  /* tram (S9): arrives at t 0-8, stands to 36, leaves 40-50; loop 150 s */
  L.tramX = function () { return XS.seq(S.t % 150, [[0, -200], [8, -141, 'out'], [40, -141], [50, -200, 'in'], [150, -200]]); };
  L.tram = S.frame(function () { return [L.tramX(), 0.3, 0]; }, { bbox: [-200, 0, -128, 5] });
  S.mid({ z: 45, name: 'tram', frame: L.tram, bbox: [-164, 0, -124, 5] }, function (g) {
    var x = L.tramX(); if (x < -182) return; g.push(); g.clipRect(-164 - x, -1, 60, 8); var i, open = (S.t % 150) > 10 && (S.t % 150) < 36;
    for (i = 0; i < 5; i++) { var sx = -11 + i * 4.4 + 0.05; g.rrect(sx, 0.25, 4.3, 2.9, 0.35, st('#f4f4f0', 'obj')); g.rect(sx, 0.75, 4.3, 0.35, { fill: C.hvO }); g.rect(sx + 0.3, 1.5, 3.7, 1.1, st('#9fc6da', 'hair')); if (i % 2 === 0) { g.rect(sx + 1.4, 0.3, 1.5, 2.3, st(open ? '#3d4654' : '#dfe3e6', 'hair')); K.wheel(g, sx + 0.9, 0.2, 0.3, -x / 0.3, { solid: true, color: '#2a2d33' }); K.wheel(g, sx + 3.4, 0.2, 0.3, -x / 0.3, { solid: true, color: '#2a2d33' }); } }
    g.line(-2, 3.15, -1, 5.3, { stroke: INK, lw: 'obj' }); g.line(-1, 5.3, 0.5, 5.3, { stroke: INK, lw: 'obj' }); g.pop();
  });
  /* road traffic passing behind the terminus (cars one every 6-9 s each way) */
  S.mid({ z: 1, name: 'cars', bbox: [-164, 0, -128, 2.5], minPx: 3 }, function (g) {
    g.push(); g.clipRect(-164, 0, 37, 3); for (var i = 0; i < 6; i++) { var d = i % 2 ? 1 : -1, ph = XS.loop(g.t, 7.5 * 3, i / 6), x = d > 0 ? -170 + ph * 270 : -122 - ph * 270 + 220; if (x < -166 || x > -126) continue; g.push().translate(x, 0.02).scale(d, 1); g.rrect(-2, 0.3, 4, 0.8, 0.25, st(['#b5482f', '#3d6a9a', '#dfe3e6', '#59616e', '#4E8A5A', '#e9b92b'][i])); g.rrect(-1.1, 1.0, 2.2, 0.6, 0.25, st('#9fc6da', 'hair')); g.circle(-1.2, 0.3, 0.3, { fill: '#2a2d33' }); g.circle(1.2, 0.3, 0.3, { fill: '#2a2d33' }); g.pop(); } g.pop();
  });
  /* timber globe: 40 m sphere, 27 m showing; cut on its centre */
  var GX = -186, GY = 7;
  S.back({ z: -40, name: 'globe', bbox: [-207, 0, -165, 28] }, function (g) {
    g.push(); g.clipRect(-207, 0, 42, 28);
    g.circle(GX, GY, 20, { fill: '#c99a5b' }); g.circle(GX, GY, 17.2, { fill: '#3a2f3d' }); g.push(); g.clip(function (c) { c.arc(GX, GY, 17.2, 0, TAU); }); g.rect(GX - 17, 11.7, 34, 0.3, st('#8a6a44')); g.rect(GX - 17.2, 12, 34.4, 12, { fill: '#5a4636' }); g.pop();
    g.circle(GX, GY, 17.2, { stroke: INK, lw: 'obj' }); g.rect(GX - 20, 0, 40, 0.15, { fill: '#59616e' });
    g.pop();
    g.push(); g.clip(function (c) { c.arc(GX, GY, 17.1, 0, TAU); });
    g.rect(GX - 18, 12, 36, 14, { fill: '#6b5442' }); g.rect(GX - 18, 11.7, 36, 0.3, { fill: '#8a6a44' }); g.ellipse(GX, 19.5, 9, 3.6, { fill: '#2b3350', stroke: INK, lw: 'fine' }); g.ellipse(GX - 2, 19.8, 3, 1.2, { fill: '#6c8fd0', alpha: 0.7 }); g.ellipse(GX + 3.5, 18.6, 1.6, 0.7, { fill: '#e9c26a', alpha: 0.7 });
    // r4: real exhibits instead of glowing discs: a dipole section, a detector-wheel mock-up, two screens, spot lamps
    g.ellipse(GX, 0.05, 15, 0.5, { fill: '#4a3c45' });
    var dx = GX - 9; g.rect(dx - 1.3, 0, 2.6, 0.5, st('#59616e', 'hair')); g.circle(dx, 1.75, 1.2, st('#2f6fb3', 'obj')); g.circle(dx, 1.75, 0.82, st('#e9edf0', 'hair')); g.circle(dx - 0.3, 1.75, 0.13, st('#e8a020', 'hair')); g.circle(dx + 0.3, 1.75, 0.13, st('#e8a020', 'hair'));
    var wx = GX + 5, wy = 3.0; g.rect(wx - 0.3, 0, 0.6, 0.4, st('#59616e', 'hair')); g.circle(wx, wy, 2.6, st('#3d4654', 'obj')); for (k = 0; k < 8; k++) { var aa = k * PI / 4 + PI / 8; g.line(wx, wy, wx + 2.6 * cos(aa), wy + 2.6 * sin(aa), { stroke: '#9fe08a', lw: 'fine' }); } g.circle(wx, wy, 1.5, st('#4E8A5A', 'fine')); g.circle(wx, wy, 0.7, st('#e9c26a', 'fine')); g.circle(wx, wy, 0.15, { fill: '#fff' });
    [[GX - 14, 4.2], [GX + 12.5, 4.6]].forEach(function (q) { g.rect(q[0] - 1.3, q[1], 2.6, 1.5, st('#1b2540', 'fine')); g.rect(q[0] - 1.15, q[1] + 0.12, 2.3, 1.26, { fill: '#6c8fd0' }); g.line(q[0] - 1, q[1] + 0.4, q[0] + 1, q[1] + 1.1, { stroke: '#ff5a4f', lw: 'fine' }); });
    [-10, -3, 4, 11].forEach(function (x) { g.line(GX + x, 11.7, GX + x, 10.6, { stroke: '#8a6a44', lw: 'hair' }); g.rect(GX + x - 0.18, 10.4, 0.36, 0.25, { fill: '#e9c26a', stroke: INK, lw: 'hair' }); });
    g.pop();
    // outer lattice ribs (timber end-grain squares) round the cut, two helical ramps between the skins
    var k, p = []; for (k = -19; k <= 199; k += 6.2) { var a = k * PI / 180, x = GX + 19.3 * cos(a), y = GY + 19.3 * sin(a); if (y > 0.3) g.rect(x - 0.4, y - 0.4, 0.8, 0.8, { cut: 'timber', lw: 'fine' }); }
    [[1, 0], [-1, 6]].forEach(function (rp) { var pts = []; for (k = 0; k <= 12; k++) { var a2 = (rp[0] > 0 ? -12 + k * 9 : 192 - k * 9) * PI / 180; pts.push([GX + 18.4 * cos(a2), GY + 18.4 * sin(a2) + 0.0]); } g.polyline(pts, { stroke: '#8a6a44', lw: 'obj' }); });
    if (g.px > 4) { for (k = 20; k < 160; k += 10) { var a3 = k * PI / 180; g.line(GX + 17.2 * cos(a3), GY + 17.2 * sin(a3), GX + 20 * cos(a3 + 0.08), GY + 20 * sin(a3 + 0.08), { stroke: '#8a6a44', lw: 'fine' }); } K.sign(g, GX - 3.2, 9.4, 6.4, 1.2, 'EXHIBITION', { color: '#3a2f3d', size: 0.7 }); }
    g.rect(-167.6, 0, 2.4, 2.6, st('#6a665e'));
  });

  /* =========================== Z29: restaurant, terrace, blackboard offices =========================== */
  shell('R1', -276, -236, 5, { cut: 'concrete', wall: '#efe6cf', floor: 'tile', dado: '#d9c9a0', dadoH: 0.9, doors: [[1, 0]] });
  S.back({ z: -39, name: 'R1 offices shell', bbox: [-277, 5, -249, 15] }, function (g) {
    K.room(g, -276, 6, 13, 3.6, { wall: '#e6e9dc', floor: 'timber', ceil: 0.4 }); K.room(g, -262.6, 6, 12.6, 3.6, { wall: '#eadfce', floor: 'timber', ceil: 0.4 }); K.room(g, -276, 10, 26, 3.6, { wall: '#dfe3dc', floor: 'timber', ceil: 0.4 });
    g.rect(-275.4, 6.3, 9, 3.0, st('#2f4a3c', 'obj')); g.rect(-275.4, 6.2, 9, 0.12, st('#8a6a44'));
    if (g.px > 14) { var c = '#f4f4ea'; g.polyline([[-274.6, 8.6], [-273.6, 8.0], [-274.6, 7.4]], { stroke: c, lw: 'fine' }); g.spline([[-273.6, 8.0], [-273.2, 8.25], [-272.8, 7.75], [-272.4, 8.25], [-272, 8.0]], { stroke: c, lw: 'fine' }); g.polyline([[-271, 8.6], [-272, 8.0], [-271, 7.4]], { stroke: c, lw: 'fine' }); cap(g, '∫ d⁴x  ℒ  = 0 ?', -269, 8.3, 0.42, { fill: c }); g.circle(-267.6, 7.0, 0.22, { stroke: '#c9b79a', lw: 'fine' }); g.circle(-270.5, 7.2, 0.3, { stroke: c, lw: 'fine' }); g.line(-270.8, 7.2, -271.6, 6.8, { stroke: c, lw: 'fine' }); g.line(-270.2, 7.2, -269.4, 6.8, { stroke: c, lw: 'fine' }); }
    K.table(g, -261.6, 6, 2.4, { items: 'papers' }); K.shelf(g, -257.4, 6, 2, 2.6, { goods: 'files', rows: 4 }); K.chair(g, -260.4, 6, { type: 'office', facing: -1 }); L.bike(g, -252.9, 6, C.red, -1);
    [-273, -267, -259, -254].forEach(function (x) { K.window(g, x, 10.9, 2.2, 1.6, { type: 'grid', cols: 2, rows: 1 }); }); K.table(g, -270, 10, 3, { items: 'papers' }); g.rect(-263.4, 11.0, 2.6, 1.6, st('#f8f8f4')); if (g.px > 10) { cap(g, '?', -262.1, 11.8, 0.9, { fill: C.red, weight: 700 }); g.spline([[-263.2, 11.3], [-262.8, 12.2], [-262.4, 11.5], [-261.6, 12.4]], { stroke: '#3d6fb0', lw: 'fine' }); } g.rect(-251.9, 10, 0.8, 1.0, st('#cfd3d6')); g.rect(-252.0, 11.0, 1.0, 0.5, st('#3d4654')); g.rect(-251.7, 10.45, 0.4, 0.06, { fill: INK });
  });
  S.front({ name: 'R1 offices cut', bbox: [-277, 5, -249, 15] }, function (g) { [[-276.35, 5.35, 0.35, 8.65], [-250, 5.35, 0.35, 8.65], [-263, 6, 0.3, 3.6]].forEach(function (w) { g.rect(w[0], w[1], w[2], w[3], { cut: 'concrete', lw: 'obj' }); }); [9.6, 13.6].forEach(function (y) { g.rect(-276.35, y, 26.7, 0.4, { cut: 'concrete', lw: 'obj' }); }); });
  S.back({ z: -20, name: 'cafeteria', bbox: [-276, 0, -221, 5] }, function (g) {
    var i; g.rect(-275.5, 0, 6.5, 1.0, st('#c9ced3')); g.rect(-275.5, 1.0, 6.5, 0.08, st('#8a8d92')); g.rect(-275.5, 1.9, 6.5, 0.1, { fill: '#bfe0ee' }); if (g.px > 10) for (i = 0; i < 6; i++) g.ellipse(-275 + i * 1.05, 1.14, 0.35, 0.08, st(['#7fa35a', '#e9b92b', '#b5482f', '#efe6cf', '#c97a3a', '#7fa35a'][i], 'hair'));
    g.rect(-268.3, 0, 1.0, 1.9, st('#3d4654')); if (g.px > 12) { g.rect(-268.1, 1.0, 0.6, 0.6, st('#b08d57', 'hair')); cap(g, 'CAFÉ', -267.8, 1.75, 0.16, { fill: '#fff' }); } g.rect(-266.6, 0, 1.6, 1.0, st('#b7bcc2')); g.rect(-264.2, 0, 1.6, 1.0, st('#b7bcc2'));
    g.rect(-275.8, 0, 0.1, 0.0, {}); K.conveyor(g, [-275.6, 2.6], [-270.2, 2.6], { speed: 0.2, items: 'boxes', pitch: 1.3, r: 0.12 });
    for (i = 0; i < 9; i++) { var x = -262 + i * 2.9; K.table(g, x, 0, 1.5, { items: i % 3 ? 'food' : 'plates', h: 0.74 }); K.chair(g, x - 0.35, 0, { facing: 1 }); K.chair(g, x + 1.85, 0, { facing: -1 }); }
    [-258, -250, -242].forEach(function (x2) { K.window(g, x2, 1.5, 4.5, 2.6, { type: 'grid', cols: 3, rows: 1 }); }); K.clock(g, -263.5, 4.1, 0.35);
    // terrace: parasols, tables, the view arrow
    g.rect(-236, 0, 14, 0.12, st('#c9b79a')); [-233.5, -229.5, -225.5].forEach(function (x3, k) { K.table(g, x3 - 0.7, 0.12, 1.4, { items: 'bottles', h: 0.74 }); K.chair(g, x3 - 1.05, 0.12, { facing: 1 }); K.chair(g, x3 + 1.05, 0.12, { facing: -1 }); g.rect(x3 - 0.04, 0.12, 0.08, 2.6, { fill: '#8a8d92' }); g.poly([x3 - 1.7, 2.5, x3 + 1.7, 2.5, x3, 3.2], st([C.red, C.hvY, '#3d6a9a'][k])); });
    if (g.px > 8) { cap(g, 'Mont Blanc on a clear day →', -226, 4.3, 0.5); }
  });
  S.flock({ kind: 'bird', n: 4, area: [-236, 0.2, -222, 3], size: 0.25, color: '#7a5a3a', speed: 1.5, minPx: 8 });

  /* =========================== Z30: data centre with tape library =========================== */
  shell('DC', -338, -282, 9, { cut: 'concrete', wall: '#dfe3e6', floor: '#8a9199', ridge: 1 });
  S.back({ z: -20, name: 'data centre', bbox: [-338, 0, -282, 9] }, function (g) {
    var i; g.rect(-338, 0, 56, 0.8, { fill: '#59616e' }); g.rect(-338, 0.8, 56, 0.1, st('#c9ced3')); if (g.px > 6) for (i = -337; i < -283; i += 1.2) g.line(i, 0.1, i, 0.8, { stroke: '#8a9199', lw: 'hair' });
    for (i = 0; i < 24; i++) { var x = -334 + i * 1.25 + Math.floor(i / 8) * 1.6; if (x > -301.5) break; K.rack(g, x, 0.9, 0.6, 2.2, { seed: 100 + i, rate: 2 }); }
    g.rect(-336, 6.6, 34, 0.25, st('#59616e')); g.rect(-337.6, 0.9, 1.4, 2.6, st('#b7bcc2')); g.rect(-302.6, 0.9, 1.4, 2.6, st('#b7bcc2'));
    // tape library: glass-fronted enclosure 14 m long with cartridge slots and 8 drives at the right end
    g.rect(-300, 0.9, 14, 2.4, st('#1f2836', 'obj')); if (g.px > 22) { for (var cx = -299.7; cx < -288.4; cx += 0.22) for (var cy = 1.1; cy < 3.2; cy += 0.2) { if (Math.abs(cy - 2.15) < 0.12) continue; var hh = XS.hash(cx * 9, cy * 7); g.rect(cx - 0.08, cy - 0.07, 0.16, 0.14, { fill: hh < 0.08 ? '#1f2836' : hh < 0.4 ? '#c9a04a' : hh < 0.7 ? '#d9c27a' : '#5a8fc4', stroke: '#11161f', lw: 'hair' }); } } else if (g.px > 5) { var pts = []; for (var cx2 = -299.7; cx2 < -288.4; cx2 += 0.22) for (var cy2 = 1.1; cy2 < 3.2; cy2 += 0.2) pts.push(cx2, cy2); g.dots(pts, 0.05, { fill: '#c9a04a' }); } for (i = 0; i < 8; i++) g.rect(-288 + (i % 4) * 0.5, 1.2 + Math.floor(i / 4) * 1.0, 0.4, 0.7, st('#59616e', 'hair'));
    g.rect(-300, 0.9, 14, 2.4, { fill: '#bfe0ee', alpha: 0.18 }); g.rect(-300, 2.15, 12, 0.05, { fill: '#8a9199' });
    K.console(g, -285.6, 0.9, 2.6, 1.0); K.screen(g, -285.2, 2.4, 1.8, 1.0, { kind: 'map' }); if (g.px > 7) cap(g, 'TAPE LIBRARY', -293, 3.6, 0.45);
    if (g.px > 10) for (i = -330; i < -300; i += 6) { g.polyline([[i, 0.25], [i, 0.65]], { stroke: C.b1, lw: 'obj' }); g.poly([i - 0.15, 0.6, i + 0.15, 0.6, i, 0.85], { fill: C.b1 }); }
  });
  S.mid({ z: 3, name: 'tape robots', bbox: [-300, 0.9, -286, 3.3], minPx: 5 }, function (g) {
    var tt = S.t - S.state.tapeT, slot = -298 + XS.hash(Math.floor(S.state.evN / 4), 3) * 8, x = slot;
    if (tt >= 0 && tt < 12) x = XS.seq(tt, [[0, slot], [0.4, slot], [0.4 + (-288.6 - slot) / -2 * -1, -288.6], [6, -288.6], [6 + (-288.6 - slot) / -2 * -1, slot], [12, slot]]);
    [[x, 1], [-296 + 2 * sin(g.t * 0.3), 0]].forEach(function (r) { g.rect(r[0] - 0.12, 1.0, 0.24, 2.2, st('#dfe3e6')); g.rect(r[0] - 0.3, 1.9 + (r[1] ? 0.5 * sin(tt * 3) : 0.3), 0.6, 0.3, st(C.hvO, 'hair')); });
    if (tt > 1 && tt < 6) g.circle(-287.8, 1.55, 0.08, { fill: '#ffb300' });
  });

  /* =========================== Z31: accelerator control centre =========================== */
  shell('CCC', -396, -346, 6, { cut: 'concrete', wall: '#e9e6dc', floor: '#7d8791', ridge: 1.5 });
  S.back({ z: -20, name: 'CCC room', bbox: [-396, 0, -346, 7.5] }, function (g) {
    var i, isl = [['LHC', -374], ['SPS', -386], ['PS complex', -362], ['TI · CRYO', -352]];
    for (i = 0; i < 14; i++) K.screen(g, -394.6 + i * 3.4, 3.3, 3.0, 1.8, { kind: ['graph', 'text', 'lines', 'graph', 'map', 'text', 'graph'][i % 7], seed: i });
    isl.forEach(function (s, k) { var x = s[1]; g.poly([x - 3.4, 0, x + 3.4, 0, x + 3.0, 0.95, x - 3.0, 0.95], st('#8a8d92')); for (var j = 0; j < 6; j++) K.screen(g, x - 2.9 + j * 1.0, 0.98, 0.85, 0.55, { kind: j % 2 ? 'graph' : 'text', seed: k * 7 + j }); g.rect(x - 1.7, 2.3, 3.4, 0.55, st('#1f3350', 'hair')); g.rect(x - 1.7, 2.3, 0.18, 0.55, { fill: ['#2fa35b', '#e8a020', '#5AA9FF', '#7FD3E6'][k] }); if (g.px > 4) cap(g, s[0], x + 0.1, 2.58, 0.34, { fill: '#fff', weight: 700, fit: 3 }); });
    g.rect(-395.6, 5.0, 8, 0.08, st('#8a6a44')); if (g.px > 10) for (i = 0; i < 14; i++) g.rrect(-395.4 + i * 0.55, 5.08, 0.16, 0.45, 0.05, st('#2f5a3c', 'hair'));
    g.rect(-349.6, 0, 0.1, 3, { fill: '#bfe0ee' }); K.shrub(g, -394.8, 0, 1.0); g.rect(-391.4, 0, 1.2, 1.0, st('#59616e')); g.rect(-391.2, 1.0, 0.4, 0.5, st('#3d4654', 'hair'));
  });
  S.mid({ z: 3, name: 'CCC page one', bbox: [-378, 3, -369, 5.5], minPx: 6 }, function (g) {
    var s0 = S.state, x0 = -377.6, k;
    // r3: an "LHC Page 1" style panel: title, energy, beam intensities, comments box, ring overview; permit lamp on its own tile
    g.rect(x0, 3.3, 6.4, 1.8, st('#10203a')); g.rect(x0, 4.85, 6.4, 0.25, { fill: '#1f3a66' });
    cap(g, 'LHC PAGE 1 · ' + s0.banner, x0 + 3.2, 4.975, 0.15, { fill: '#fff6d8', fit: 6.1, weight: 700, font: 'mono' });
    cap(g, 'E: ' + L.fmt(s0.E) + ' GeV', x0 + 0.95, 4.62, 0.14, { fill: '#fff', font: 'mono', fit: 1.8 });
    g.rect(x0 + 0.15, 4.32, 1.9 * s0.nb1 / 6, 0.12, { fill: C.b1 }); g.rect(x0 + 0.15, 4.12, 1.9 * s0.nb2 / 6, 0.12, { fill: C.b2 });
    if (g.px > 20) { cap(g, 'I(B1)', x0 + 2.35, 4.38, 0.08, { fill: '#bcd0ea', font: 'mono' }); cap(g, 'I(B2)', x0 + 2.35, 4.18, 0.08, { fill: '#bcd0ea', font: 'mono' }); }
    // history plot of energy
    g.rect(x0 + 0.15, 3.42, 2.4, 0.6, { stroke: '#3d5a86', lw: 'hair' }); var h = s0.hist, pts = []; for (k = Math.max(0, h.length - 60); k < h.length; k++) pts.push([x0 + 0.15 + 2.4 * (k - Math.max(0, h.length - 60)) / 60, 3.42 + 0.6 * h[k][0] / 7000]); if (pts.length > 1) g.polyline(pts, { stroke: '#ffffff', lw: 'fine' });
    // comments box
    g.rect(x0 + 2.75, 3.42, 2.3, 1.32, { fill: '#0b1628', stroke: '#3d5a86', lw: 'hair' }); if (g.px > 14) { cap(g, 'Comments', x0 + 3.9, 4.62, 0.08, { fill: '#7FD3E6', font: 'mono' }); var cm = s0.stable ? ['Stable beams.', 'Lumi levelling at IP1/5.', 'Next fill in ~10 h.'] : s0.mode ? ['Technical stop.', 'Access in progress.', 'Tunnel patrol after.'] : ['Fill in progress.', 'Injecting / ramping.', 'Do not disturb.']; cm.forEach(function (t, j) { cap(g, t, x0 + 3.9, 4.42 - j * 0.2, 0.075, { fill: '#e6edf5', font: 'mono', fit: 2.1 }); }); }
    // ring overview: 8 points, beam on/off colour
    var rcx = x0 + 5.75, rcy = 4.1, on = s0.nb1 || s0.probe; g.circle(rcx, rcy, 0.42, { stroke: on ? C.b1 : '#59616e', lw: 'obj' }); for (k = 0; k < 8; k++) g.circle(rcx + 0.42 * Math.cos(k * PI / 4 + PI / 2), rcy + 0.42 * Math.sin(k * PI / 4 + PI / 2), 0.05, { fill: (k === 2 && s0.qT > 6 && s0.qT < 30) ? '#ffb300' : C.okG });
    if (g.px > 20) cap(g, 'IP1', rcx, rcy + 0.55, 0.07, { fill: '#bcd0ea', font: 'mono' });
    for (var i = 0; i < 8; i++) g.rect(-360.8 + i * 0.34, 3.5, 0.26, 1.3, { fill: (i === 0 && s0.qT > 6 && s0.qT < 30) ? '#ffb300' : C.okG });
    g.rect(-370.9, 3.5, 1.2, 1.4, st('#10203a')); g.circle(-370.3, 4.35, 0.28, { fill: s0.permit ? C.okG : C.red, stroke: '#fff', lw: 1 }); if (g.px > 30) cap(g, 'BEAM PERMIT', -370.3, 3.75, 0.11, { fill: '#fff', fit: 1.1 });
  });
});
