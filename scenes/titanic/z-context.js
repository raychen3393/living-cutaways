/* TITANIC part — simulation state, sea, bow wave, wake, smoke, wildlife, dusk. (Z38 + global state of §4) */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, TAU = XS.TAU, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, mix = XS.col.mix;

  /* closed-form action clocks shared by all parts */
  T.aT = function (id) { return S.actionRunning(id) ? S.actionTime(id) : -1; };
  T.wtFrac = function () { var a = T.aT('doors'); return a < 10.5 ? 0 : a < 38 ? (a - 10.5) / 27.5 : a < 46 ? 1 : a < 58 ? 1 - (a - 46) / 12 : 0; };
  T.order = function () { var a = T.aT('slow'); return a >= 0 && a < 30 ? 'SLOW' : 'FULL'; };          // telegraph order
  T.stokeOrder = function () { var a = T.aT('slow'); return a >= 5 && a < 36 ? 'SLOW' : 'FULL'; };

  S.onUpdate(function (t, dt) {
    var st = S.state, a = T.aT('slow'), target = (a >= 3 && a < 32) ? 30 : 75, r = 4.2 * dt;
    st.N += clamp(target - st.N, -r, r);
    var tt = st.N >= 50 ? 1 : 0; st.turb += clamp(tt - st.turb, -dt / 3, dt / 3);
    var ntT = st.turb > 0.5 ? 2.2 * st.N : 20, k = (st.turb > 0.5 ? 8.3 : 5.8) * dt; st.Nt += clamp(ntT - st.Nt, -k, k);
    st.ang += st.N / 60 * TAU * dt; st.angT += st.Nt / 60 * TAU * dt; st.angD += 5.4 * TAU * dt;
    st.speed += (22 * st.N / 75 - st.speed) * Math.min(1, dt / 9);
    st.way += st.speed * 0.5144 * dt;
    st.blow += clamp(((a >= 10 && a < 43) ? 1 : 0) - st.blow, -dt / 2, dt / 1.5);
    if (st.dinner > 0) { st.dinner += dt; if (st.dinner > 400) st.dinner = 0; }
    st.dusk += clamp((st.dinner > 0 ? 1 : 0) - st.dusk, -dt / 6, dt / 6);
    st.wheel = 0.5 * sin(t * 0.7) * (sin(t * 0.13) > 0.2 ? 1 : 0.15); st.rud += (st.wheel * 0.05 - st.rud) * Math.min(1, dt / 0.8);
  });

  /* ---------------- sea (behind the hull) ---------------- */
  S.under({ z: -10, name: 'sea', bbox: false }, function (g) {
    var v = g.view, d = S.state.dusk; if (v.y0 > 1) return;
    var x0 = v.x0 - 1, w = v.x1 - v.x0 + 2, bands = [[0, '#1F4E5F'], [-3, '#19414f'], [-10, '#123445'], [-18, '#0E2A3A'], [-30, '#0E2A3A']];
    g.rect(x0, v.y0 - 1, w, 31 - 0 + (-30 - v.y0) + 1 > 0 ? -29 - v.y0 : 0.01, { fill: mix('#0E2A3A', '#0a1424', d * 0.5) }); for (var i = 0; i < 4; i++) g.rect(x0, bands[i + 1][0], w, bands[i][0] - bands[i + 1][0], { fill: mix(bands[i][1], '#0a1424', d * 0.5) });
    // long faint swell, only visible clear of the hull
    var c = g.ctx, x, t = g.t; c.beginPath(); c.moveTo(x0, -0.6);
    for (x = Math.floor(x0 / 4) * 4; x <= v.x1 + 4; x += 4) c.lineTo(x, 0.07 * sin(x / 9.5 - t * 0.78));
    c.lineTo(v.x1 + 1, -0.6); c.closePath(); g.paint({ fill: mix('#2c6072', '#16283a', d * 0.6) });
    if (g.px > 3) { c.beginPath(); for (i = 0; i < 40; i++) { x = -30 + ((i * 23.7 + S.state.way * 0.25) % 330); var yy = -0.25 - (i * 7 % 5) * 0.12; if (x > -1 && x < 259) continue; c.moveTo(x, yy); c.lineTo(x + 1.6 + (i % 3), yy); } g.paint({ stroke: '#7fb4bd', lw: 'hair', alpha: 0.6 }); }
    g.text('sea floor about 3.8 km below', 134, -44, { size: 1.6, fill: '#4f7a88', align: 'center', minPx: 2 });
    // depth scale off the bow: the ship draws 10.5 m (34 ft 7 in) at load
    if (v.x0 < -2) { c.beginPath(); for (i = 0; i <= 8; i++) { c.moveTo(-6.5, -i * 5); c.lineTo(i % 2 ? -5.6 : -5.0, -i * 5); } c.moveTo(-6.5, 0); c.lineTo(-6.5, -40); g.paint({ stroke: '#6f97a3', lw: 'fine' });
      if (g.px > 3) for (i = 2; i <= 8; i += 2) g.text(i * 5 + ' m', -4.7, -i * 5 - 0.7, { size: 2.0, fill: '#6f97a3', minPx: 2 }); }
  });
  S.under({ z: -6, name: 'whale', bbox: [6, -34, 34, -27], minPx: 3 }, function (g) {
    var x = 20 + 3 * sin(g.t * 0.05), y = -30.5 + 0.3 * sin(g.t * 0.2);
    g.path(function (c) { c.moveTo(x - 5, y); c.quadraticCurveTo(x - 4.8, y + 1.5, x - 1, y + 1.3); c.quadraticCurveTo(x + 3, y + 1.0, x + 5.5, y + 0.2); c.lineTo(x + 6.8, y + 1.0); c.lineTo(x + 6.5, y); c.lineTo(x + 6.9, y - 0.8); c.lineTo(x + 5.5, y - 0.1); c.quadraticCurveTo(x, y - 1.2, x - 5, y); c.closePath(); }, { fill: '#17384a' });
  });
  /* the deep below, for the whole-ship view: a calf beside the whale, a depth arrow to the wreck site, growlers on the western horizon */
  S.under({ z: -6, name: 'deep', bbox: false, minPx: 2, maxPx: 14 }, function (g) {
    var x = 31 + 3 * sin(g.t * 0.05), y = -33.2 + 0.3 * sin(g.t * 0.2 + 1);
    g.ellipse(x, y, 2.6, 0.75, { fill: '#2a4c5c', stroke: '#1a3440', lw: 'hair' }); g.poly([x + 2.4, y, x + 3.4, y + 0.6, x + 3.3, y - 0.6], { fill: '#2a4c5c' });
    g.rect(208.8, -58, 0.6, 38, { fill: '#5f8f9a', alpha: 0.6 }); g.poly([207.6, -58, 210.6, -58, 209.1, -62], { fill: '#5f8f9a', alpha: 0.6 });
    g.text('3,800 m straight down: where the wreck lies today, in two pieces', 211.6, -40, { size: 1.5, fill: '#7fb4bd', align: 'left', minPx: 2 });
    g.text('a humpback and her calf', 22, -37.5, { size: 1.3, fill: '#5f8f9a', align: 'center', minPx: 2 });
  });
  S.back({ z: -120, name: 'growlers', bbox: [-40, -1, -6, 3], maxPx: 20 }, function (g) {
    [[-14.2, 1.3, 1.7], [-10.4, 0.6, 0.8], [-24, 1.6, 2.2], [-32, 0.8, 1.2]].forEach(function (b) { g.poly([b[0] - b[2], 0, b[0] - b[2] * 0.4, b[1], b[0] + b[2] * 0.2, b[1] * 0.8, b[0] + b[2], 0], { fill: '#eef4f6', stroke: '#8fb0bc', lw: 'hair' }); });
    g.text('ice ahead, far to the west', -13, 3.4, { size: 1.2, fill: '#4f6a78', align: 'center', minPx: 2 });
  });
  S.flock({ kind: 'fish', n: 14, area: [-27, -17, -12, -12], size: 0.35, band: 'under', minPx: 8, color: '#5f8f9a', seed: 4 });
  /* the open ocean below the keel: mackerel shoals, a blue shark, drifting moon jellies (all far, flat, cheap) */
  S.flock({ kind: 'fish', n: 14, area: [30, -24, 90, -16], size: 0.5, band: 'under', minPx: 3, color: '#4f8090', seed: 11 });
  S.flock({ kind: 'fish', n: 12, area: [150, -34, 215, -24], size: 0.5, band: 'under', minPx: 3, color: '#4a7888', seed: 12 });
  S.flock({ kind: 'fish', n: 8, area: [100, -40, 140, -30], size: 1.6, band: 'under', minPx: 2, color: '#24485a', seed: 13 });
  S.under({ z: -7, name: 'jellies', bbox: [215, -40, 275, -14], minPx: 4 }, function (g) {
    for (var i = 0; i < 9; i++) { var x = 220 + i * 6.1 + 1.2 * sin(g.t * 0.08 + i), y = -18 - (i * 7.3 % 19) + 0.6 * sin(g.t * 0.3 + i * 1.7), p = 0.12 * sin(g.t * 1.6 + i);
      g.ellipse(x, y, 0.55 + p, 0.32 - p * 0.5, { fill: '#9fc3cf', alpha: 0.45 }); if (g.px > 10) { g.line(x - 0.3, y - 0.2, x - 0.35, y - 1.0, { stroke: '#9fc3cf', lw: 'hair' }); g.line(x + 0.3, y - 0.2, x + 0.35, y - 1.1, { stroke: '#9fc3cf', lw: 'hair' }); } }
  });
  S.flock({ kind: 'bird', n: 5, area: [268, 5, 297, 21], size: 1.1, color: '#e8ecee', seed: 9 });
  /* dolphins bow-riding (artistic) */
  S.under({ z: -4, name: 'dolphins', bbox: [-18, -2.5, -1.5, 3], minPx: 4 }, function (g) {
    for (var i = 0; i < 4; i++) {
      var per = 7 + i * 0.9, ph = XS.loop(g.t, per, i * 0.27), x = -13.5 + i * 2.6 + 0.6 * sin(g.t * 0.3 + i), leap = ph < 0.22 ? ph / 0.22 : -1;
      var y = leap >= 0 ? -0.5 + 1.9 * sin(leap * Math.PI) : -0.9 - 0.2 * sin(ph * 9), rot = leap >= 0 ? 0.7 * cos(leap * Math.PI) : 0;
      g.push().translate(x, y).rotate(Math.PI - rot).scale(1, -1);
      g.path(function (c) { c.moveTo(-1.0, 0); c.quadraticCurveTo(-0.3, 0.36, 0.7, 0.1); c.lineTo(1.0, 0.05); c.lineTo(0.72, -0.05); c.quadraticCurveTo(-0.2, -0.3, -1.0, 0); c.lineTo(-1.3, 0.25); c.lineTo(-1.25, -0.2); c.closePath(); }, { fill: '#4b6a7c', stroke: INK, lw: 'hair' });
      g.poly([-0.1, 0.24, -0.35, 0.55, -0.4, 0.22], { fill: '#3b5869' }); g.pop();
    }
  });
  /* bow wave ahead of the stem and wake aft; both scale with speed */
  S.under({ z: -3, name: 'bow wave', bbox: [-9, -1, 3, 3] }, function (g) {
    var k = clamp(S.state.speed / 22, 0, 1.1), h = 0.5 + 1.7 * k * k, w = 0.2 * sin(g.t * 3.1);
    g.path(function (c) { c.moveTo(-7.5, 0); c.quadraticCurveTo(-3.4, 0.1, -1.6, h * 0.75 + w * 0.2); c.quadraticCurveTo(-0.4, h + 0.2, 1.5, h * 0.8); c.lineTo(2.5, 0); c.closePath(); }, { fill: '#e9f1ef', stroke: '#9fc0c4', lw: 'fine' });
    g.path(function (c) { c.moveTo(-5.6, 0); c.quadraticCurveTo(-2.9, 0.1, -1.2, h * 0.45); c.lineTo(1.5, 0.2); c.lineTo(1.5, 0); c.closePath(); }, { fill: '#bcd8d6' });
  });
  S.under({ z: -3, name: 'wake', bbox: [246, -11, 301, 1.2] }, function (g) {
    var st = S.state, k = clamp(st.speed / 22, 0.2, 1.1), c = g.ctx, i, x;
    g.path(function (c) { c.moveTo(261, 0.1); c.lineTo(300.5, 0.1); c.lineTo(300.5, -1.2); c.quadraticCurveTo(280, -3.4 * k, 264, -3.0 * k); c.quadraticCurveTo(261, -1.5, 261, 0.1); }, { fill: '#5fa39a', alpha: 0.55 });
    g.path(function (c) { c.moveTo(262, 0.12); c.quadraticCurveTo(266, 0.75 * k, 271, 0.15); c.quadraticCurveTo(276, 0.5 * k, 283, 0.12); c.lineTo(300, 0.1); c.lineTo(300, -0.25); c.lineTo(262, -0.25); c.closePath(); }, { fill: '#e9f1ef' });
    if (g.px > 3) { c.beginPath(); for (i = 0; i < 46; i++) { x = 262 + ((i * 6.13 + st.way * 0.9) % 39); var y = -0.4 - XS.hash(i, 3) * 2.2 * k; c.moveTo(x, y); c.lineTo(x + 0.5 + XS.hash(i, 5), y + 0.05); } g.paint({ stroke: '#d6ece6', lw: 'fine', alpha: 0.7 }); }
    // taffrail log line
    g.line(266.9, 13.6, 300, 0.1, { stroke: INK, lw: 'hair' });
  });
  /* near-side water sheet (only outside the hull outline) */
  S.fx({ z: 1, name: 'water sheet', bbox: false }, function (g) {
    var v = g.view; if (v.y0 > 0) return;
    var c = g.ctx, hull = [0, 0, 0.2, -4, 0.55, -7.2, 1.3, -9.2, 2.6, -10.15, 4.5, -10.54, 259.08, -10.54, 259.08, -10.1, 262.6, -10.1, 263.7, -8.4, 263.7, -2.6, 262.6, 0];
    c.beginPath(); c.rect(v.x0 - 1, v.y0 - 1, v.x1 - v.x0 + 2, -v.y0 + 1);
    c.moveTo(hull[0], hull[1]); for (var i = 2; i < hull.length; i += 2) c.lineTo(hull[i], hull[i + 1]); c.closePath();
    c.save(); c.fillStyle = '#2b6377'; c.globalAlpha *= 0.21; c.fill('evenodd'); c.restore();
    g.line(v.x0 - 1, 0, 0, 0, { stroke: '#cfe6e6', lw: 'fine' }); g.line(262.6, 0, v.x1 + 1, 0, { stroke: '#cfe6e6', lw: 'fine' });
  });
  /* dusk: tint everything OUTSIDE the cut-open interior (sky, sea, funnels, masts, boats), so the lit ship glows against the evening */
  var LIT = (function () { var pts = [], x;
    pts.push([2.5, T.DK.keel - 0.2]);
    for (x = 2.5; x <= 40; x += 2.5) pts.push([x, T.Y('B', x) + 0.2]);
    pts.push([40, T.Y('B', 40) + 0.2], [41, T.Y('boat', 41) + 2.6]);
    for (x = 45; x <= 225; x += 5) pts.push([x, T.Y('boat', x) + 2.6]);
    pts.push([226, T.Y('boat', 226) + 2.6], [227, T.Y('B', 227) + 0.2]);
    for (x = 230; x <= 262; x += 4) pts.push([x, T.Y('B', x) + 0.2]);
    pts.push([262, T.DK.keel - 0.2]); return pts; })();
  S.fx({ z: 0, name: 'dusk tint', bbox: false }, function (g) { var d = S.state.dusk; if (d < 0.02) return; var v = g.view, c = g.ctx, i;
    c.beginPath(); c.moveTo(v.x0 - 1, v.y0 - 1); c.lineTo(v.x1 + 1, v.y0 - 1); c.lineTo(v.x1 + 1, v.y1 + 1); c.lineTo(v.x0 - 1, v.y1 + 1); c.closePath();
    // opposite winding: the interior is a hole in the tint
    for (i = 0; i < LIT.length; i++) { if (!i) c.moveTo(LIT[i][0], LIT[i][1]); else c.lineTo(LIT[i][0], LIT[i][1]); } c.closePath();
    g.paint({ fill: '#10142e', alpha: 0.3 * d }); });
  /* navigation lights at dusk */
  S.fx({ z: 6, name: 'nav lights', bbox: [36, 12, 268, 42], minPx: 2 }, function (g) {
    var d = S.state.dusk; if (d < 0.3) return;
    K.lamp(g, T.mastX(0, 40) - 0.6, 40, { type: 'bulb', on: true, pool: 2.2, size: 0.25 }); g.circle(59.2, T.Y(19.6, 59), 0.22, { fill: '#e2332b' }); g.circle(59.2, T.Y(19.6, 59), 0.9, { fill: '#e2332b', alpha: 0.25 });
    g.circle(267.1, 12.2, 0.2, { fill: '#fff6d8' }); g.circle(267.1, 12.2, 0.8, { fill: '#fff6d8', alpha: 0.25 });
  });

  /* ---------------- smoke: funnels 1-3 only; funnel 4 never smokes ---------------- */
  var wind = function () { return 2.2 + 7.5 * clamp(S.state.speed / 22, 0, 1.1); };
  [0, 1, 2].forEach(function (i) {
    var x = T.FUN[i] + 4.2, y = T.FTOP + 0.2;
    /* a continuous plume (two soft overlapping ribbons) with a few puffs riding on it: reads as smoke, not as beads */
    S.fx({ z: -2, name: 'plume ' + (i + 1), bbox: [x - 6, 40, x + 125, 66] }, function (g, t) {
      var k = clamp(S.state.speed / 22, 0.15, 1.1), L = 40 + 80 * k, n = 18, c = g.ctx, j, s, up = [], dn = [];
      for (j = 0; j <= n; j++) { s = L * j / n; var yc = y + (13 - 6 * k) * (1 - Math.exp(-s / (14 + 10 * k))) + 0.8 * sin(s / 9 - t * 0.6 + i) * (s / L), u = j / n, w = (1.2 + s * 0.075 + 0.4 * sin(s / 5 + t * 0.9 + i * 2) * u) * (u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4 * 0.95);
        up.push([x + s, yc + w]); dn.push([x + s, yc - w * 0.8]); }
      [[1, '#8b8078', 0.34], [0.55, '#6e6460', 0.3]].forEach(function (lay) {
        c.beginPath(); c.moveTo(x - 2.2, y); for (j = 0; j <= n; j++) c.lineTo(up[j][0], dn[j][1] + (up[j][1] - dn[j][1]) * (0.5 + lay[0] / 2)); for (j = n; j >= 0; j--) c.lineTo(dn[j][0], dn[j][1] + (up[j][1] - dn[j][1]) * (0.5 - lay[0] / 2)); c.lineTo(x + 2.2, y); c.closePath();
        g.paint({ fill: mix(lay[1], '#3a3640', S.state.dusk * 0.5), alpha: lay[2] }); });
    });
    S.emitter({ kind: 'smoke', x: x, y: y, box: [5, 0.3], rate: 3, life: 6, size: 1.6, grow: 1.6, vel: [1.5, 3.4], wind: wind, color: '#7d736c', alpha: 0.3, name: 'smoke ' + (i + 1), bbox: [x - 6, 41, x + 80, 60] });
    S.emitter({ kind: 'smoke', x: x, y: y, box: [5, 0.3], rate: 8, life: 9, size: 1.8, grow: 1.6, vel: [1.5, 4], wind: wind, color: '#4a4448', alpha: 0.5, on: function () { return S.state.blow > 0.3; }, bbox: [x - 6, 41, x + 115, 66] });
    S.emitter({ kind: 'exhaust', x: T.funX(i, 42.2) - T.FW / 2 - 0.3, y: 42.4, rate: 16, life: 2.6, size: 0.5, grow: 2.6, vel: [1.0, 5.5], wind: wind, color: '#f6f8f8', on: function () { return S.state.blow > 0.3; }, bbox: [x - 12, 41, x + 40, 62] });
  });
  S.emitter({ kind: 'smoke', x: T.FUN[3] + 5.6, y: T.FTOP + 0.2, rate: 0.8, life: 6, size: 0.6, grow: 1.2, vel: [1.5, 1.5], wind: wind, color: '#b9b4ae', alpha: 0.18, minPx: 4, bbox: [180, 41, 250, 55] });
});
