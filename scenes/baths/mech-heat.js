/* BATHS part — heat: gas flow through the three heat trains (T-A, T-B, T-C), wall-flue risers, roof vents,
   testudo convection, and the temperature overlay (dossier 4.1, 4.2, 4.11).
   Model: S.state.front = display seconds since the fires were raked up (999 = long ago = steady "full fire").
   Every element is closed-form in `front`:  T = banked + (full - banked) * response. Shown ~2,000x faster than life. */
XS.part('baths', function (S) {
  var K = XS.kit, INK = XS.INK, B = S.B, C = B.col, clamp = XS.clamp, sin = Math.sin, TAU = XS.TAU, lerp = XS.lerp;
  B.heatW = function (delay, tau) { var f = S.state.front; return f > 900 ? 1 : 1 - Math.exp(-Math.max(0, f - delay) / tau); };
  function gasW(d) { var f = S.state.front; return f > 900 ? 1 : clamp((f - 4 - d / 1.9) / 3, 0, 1); }          /* the gas front runs at 1.9 m/s (display) */
  function pw(x, pts) { for (var i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], clamp((x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]), 0, 1)); return pts[pts.length - 1][1]; }
  /* trains: d = distance from the furnace mouth along the gas path; full/banked gas temperature by distance */
  var FULL = [[0, 800], [2.5, 600], [5.6, 350], [11.6, 180], [18.6, 110], [26, 80]], BANK = [[0, 300], [2.5, 200], [5.6, 120], [11.6, 70], [18.6, 45], [26, 38]];
  var FULLC = [[0, 300], [3, 280], [5, 110], [10, 80]], BANKC = [[0, 100], [3, 95], [5, 45], [10, 38]];
  B.gasT = function (h, x) {
    var d, c = 0;
    if (h === 'H1') d = 109.6 - x; else if (h === 'H4') d = x - 116.4; else if (h === 'H5') d = x - 116.4; else if (h === 'H2') { d = Math.abs(x - 88.8); c = 1; } else { d = 3 + (84.9 - x); c = 1; }
    return lerp(pw(d, c ? BANKC : BANK), pw(d, c ? FULLC : FULL), gasW(c ? d + 2 : d));
  };
  /* room temperatures: [banked, full] for air, floor, wall; water where there is a pool */
  var ROOM = B.ROOMT = { tepid: { air: [23, 28], floor: [24, 31], wall: [23, 27], name: 'TEPIDARIVM' }, lacon: { air: [35, 55], floor: [36, 58], wall: [33, 50], name: 'LACONICVM' },
    cald: { air: [28, 40], floor: [30, 45], wall: [27, 34], name: 'CALDARIVM' }, wcald: { air: [28, 39], floor: [30, 44], wall: [27, 33], name: 'CALDARIVM' }, wtepid: { air: [23, 27], floor: [24, 30], wall: [23, 26], name: 'TEPIDARIVM' } };
  B.temp = function (room, what) { var r = ROOM[room][what]; return lerp(r[0], r[1], B.heatW(8, what === 'air' ? 22 : what === 'wall' ? 16 : 12)); };
  B.alvT = function () { return lerp(33, 40, B.heatW(8, 30)); };

  S.onUpdate(function (t, dt) {
    var st = S.state, stoke = S.actionRunning('stoke');
    if (st.front < 900) st.front += dt; if (st.front > 140 && !stoke) st.front = 999;
    var tf = stoke ? 1 : (st.dusk > 0.5 && B.seq(S, 'drain') > 58 ? 0.12 : 0.55); st.fire += (tf - st.fire) * Math.min(1, dt * 0.6);
    var th = (stoke || S.actionRunning('heat')) ? 1 : 0; st.heat += (th - st.heat) * Math.min(1, dt * 1.6);
  });

  /* ---------------- gas chevrons under the floors, risers in the wall flues ---------------- */
  var LANES = [-0.47, -0.22, 0.02];
  function lane(g, h, xa, xb, y, n, v, ph) {
    var c = g.ctx, L = Math.abs(xb - xa), d = xb > xa ? 1 : -1, i, t = g.t;
    for (i = 0; i < n; i++) { var s = (t * v + (i + ph) * L / n) % L, x = xa + d * s; if (x < g.view.x0 - 0.5 || x > g.view.x1 + 0.5) continue;
      var yy = y + 0.06 * sin(TAU * x / 0.592), T = B.gasT(h, x);
      c.beginPath(); c.moveTo(x - d * 0.09, yy + 0.055); c.lineTo(x, yy); c.lineTo(x - d * 0.09, yy - 0.055); g.paint({ stroke: B.heatCol(T), lw: Math.max(1.1, 0.022 * g.px), alpha: T < 50 ? 0.55 : 0.95, cap: 'round' }); }
  }
  function riser(g, x, y0, y1, T, n) { var i, t = g.t, pts = [], H = y1 - y0; for (i = 0; i < n; i++) { pts.push(x + 0.08, y0 + ((t * 0.5 + i * H / n) % H)); } g.dots(pts, Math.max(0.03, 1.2 / g.px), { fill: B.heatCol(T), alpha: 0.9 }); }
  S.mid({ z: 3, name: 'gas T-A', bbox: [90, -0.8, 110, 4.4], minPx: 9 }, function (g) {
    LANES.forEach(function (y, i) { lane(g, 'H1', 105.9, 90.3, y, 14, 0.62, i * 0.33); }); lane(g, 'H1', 109.6, 105.9, -0.3, 3, 0.9, 0);
    riser(g, 90.0, 0.12, 3.6, B.gasT('H1', 90) * 0.75, 7); riser(g, 105.8, 1.5, 4.3, 160, 6);
  });
  S.mid({ z: 3, name: 'gas T-B', bbox: [116, -0.8, 133.4, 3.6], minPx: 9 }, function (g) {
    LANES.forEach(function (y, i) { lane(g, 'H4', 120.1, 127.6, y, 7, 0.62, i * 0.33); lane(g, 'H5', 128.6, 133.1, Math.min(y, -0.05), 4, 0.4, i * 0.33); }); lane(g, 'H4', 116.4, 120.1, -0.3, 3, 0.9, 0); lane(g, 'H4', 127.6, 128.6, -0.33, 1, 0.4, 0);
    riser(g, 127.6, 0.12, 3.5, 90, 6); riser(g, 120.0, 1.5, 3.5, 150, 4); riser(g, 128.5, 0.12, 3.0, 70, 5); riser(g, 133.1, 0.12, 3.0, 60, 5);
  });
  S.mid({ z: 3, name: 'gas T-C', bbox: [78.6, -0.9, 89.4, 5], minPx: 9 }, function (g) {
    var k = 0.5 + 0.5 * S.state.fire, f = Math.floor(g.t * 7), i;
    g.rect(88.56, -0.75, 0.48, 0.12, '#ee7a2b'); for (i = 0; i < 4; i++) g.poly([88.58 + i * 0.11, -0.66, 88.68 + i * 0.11, -0.66, 88.6 + i * 0.11 - 0.06 * k, -0.66 + k * (0.16 + 0.16 * XS.hash(i, f))], '#f6c445');   /* r3: flames inside the furnace mouth, leaning west with the draught */
    LANES.forEach(function (y, i) { lane(g, 'H2', 88.4, 85.1, Math.min(y, -0.1), 4, 0.5, i * 0.3); lane(g, 'H3', 84.0, 78.8, Math.min(y, -0.05), 5, 0.4, i * 0.33); });
    lane(g, 'H3', 84.9, 84.0, -0.33, 1, 0.4, 0);
    riser(g, 84.9, 0.12, 4.85, 200, 8); riser(g, 89.1, 0.12, 4.85, 200, 8); riser(g, 78.6, 0.12, 2.85, 70, 5); riser(g, 84.0, 0.12, 2.85, 75, 5);
  });

  /* ---------------- roof vents: small terracotta pots with a thin pale exhaust ---------------- */
  var VENTS = B.VENTS = [[93, 8.2], [96, 8.2], [99, 8.2], [102, 8.2], [105, 8.2], [79.0, 5.9], [83.8, 5.9], [85.1, 5.5], [89.1, 5.5], [121.5, 6.8], [124, 6.8], [126.5, 6.8], [128.9, 5.2], [132.9, 5.2]];
  S.back({ z: -12, name: 'vent pots', bbox: [78, 5, 134, 9], minPx: 5 }, function (g) {
    VENTS.forEach(function (v) { g.rect(v[0] - 0.12, v[1], 0.24, 0.45, { fill: C.terra, stroke: INK, lw: 'fine' }); g.rect(v[0] - 0.17, v[1] + 0.4, 0.34, 0.08, { fill: C.terraSh, stroke: INK, lw: 'hair' }); });
  });
  VENTS.forEach(function (v, i) {
    S.emitter({ kind: 'exhaust', x: v[0], y: v[1] + 0.5, rate: 2.2, life: 3.2, size: 0.1, grow: 2.2, vel: [0.08, 0.5], wind: 0.3, color: '#e6e4de', alpha: 0.35, minPx: 7, name: 'vent exhaust' });
    if (i % 2 === 0) S.emitter({ kind: 'exhaust', x: v[0], y: v[1] + 0.5, rate: 4, life: 4, size: 0.16, grow: 2.6, vel: [0.08, 0.6], wind: 0.3, color: '#cfccc4', alpha: 0.45, on: function (t, S) { return S.state.front > 16 && S.state.front < 80; } });
  });
  S.fx({ z: 2, name: 'heat hairlines', bbox: [92, 8.6, 107, 10.4], minPx: 12 }, function (g) {
    var c = g.ctx, t = g.t; c.beginPath(); [94.5, 97.5, 100.5, 103.5].forEach(function (x, i) { for (var y = 8.9; y < 10.2; y += 0.1) { var xx = x + 0.08 * sin(y * 7 + t * 2 + i) + (y - 8.9) * 0.25; if (y === 8.9) c.moveTo(xx, y); else c.lineTo(xx, y); } }); g.paint({ stroke: '#ffffff', lw: 'hair', alpha: 0.5 });
  });

  /* ---------------- testudo convection in the alveus; steam ---------------- */
  S.mid({ z: 62, name: 'testudo loop', bbox: [104.6, 0.3, 107.7, 1.1], minPx: 14 }, function (g) {
    var t = g.t * (S.state.front < 900 && S.state.front > 8 ? 2 : 1), i, c = g.ctx;
    for (i = 0; i < 6; i++) { var u = ((t / 12 + i / 6) % 1), x, y, hot = u > 0.5;
      if (u < 0.4) { x = 105.0 + u / 0.4 * 2.2; y = 0.56 - (x > 106 ? 0.2 : 0); } else if (u < 0.5) { x = 107.2 + (u - 0.4) * 2; y = 0.36 + (u - 0.4) * 4; } else if (u < 0.85) { x = 107.4 - (u - 0.5) / 0.35 * 2.0; y = 0.78; } else { x = 105.4 - (u - 0.85) * 2; y = 0.78 + (u - 0.85) * 1.4; }
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + (hot ? 0.16 : -0.16), y); g.paint({ stroke: hot ? '#f0803a' : '#3f7fd0', lw: Math.max(1.2, 0.03 * g.px), cap: 'round', alpha: 0.85 }); }
    K.bubbles(g, 106.9, 0.36, 0.3, { n: 4, spread: 0.5, size: 0.02 });
  });
  /* r4: thin wisps of steam off the hot pools, low (≈0.5 m) and in the gaps between bathers, never over a face */
  B.ALV_WISPS = [103.9, 104.4, 104.92];
  B.ALV_WISPS.forEach(function (x) { S.emitter({ kind: 'wisp', x: x, y: 1.06, size: 0.05, life: 2, vel: [0, 0.25], spread: 0.15, wind: 0.02, strands: 1, color: '#f2efe8', alpha: 0.8, minPx: 12, name: 'alveus steam', bbox: [x - 0.5, 1, x + 0.5, 1.7] }); });
  [120.65, 121.55].forEach(function (x) { S.emitter({ kind: 'wisp', x: x, y: 1.02, size: 0.05, life: 2, vel: [0, 0.25], spread: 0.15, wind: 0.02, strands: 1, color: '#f2efe8', alpha: 0.8, minPx: 12, name: 'w alveus steam', bbox: [x - 0.5, 1, x + 0.5, 1.7] }); });

  /* ---------------- the heat overlay ---------------- */
  var LIN = [[78.6, 0.15, 2.85, 'tepid'], [84.0, 0.15, 2.85, 'tepid'], [84.9, 0.15, 4.85, 'lacon'], [89.1, 0.15, 4.85, 'lacon'], [90.0, 0.15, 3.6, 'cald'], [105.8, 1.5, 4.3, 'cald'], [120.0, 1.5, 3.5, 'wcald'], [127.6, 0.15, 3.5, 'wcald'], [128.5, 0.15, 3.0, 'wtepid'], [133.1, 0.15, 3.0, 'wtepid']];
  var AIR = [['tepid', 78.8, 84.0, 3.9], ['lacon', 85.1, 89.1, 4.85], ['cald', 90.2, 105.8, 4.3], ['wcald', 120.2, 127.6, 3.5], ['wtepid', 128.7, 133.1, 3.2]];
  S.fx({ z: 20, name: 'heat overlay', bbox: [55, -1.6, 142, 8] }, function (g) {
    var a = S.state.heat; if (a < 0.02) return; var hc = B.heatCol, i, x, st = S.state, tubeLit = st.front > 900 ? 99 : Math.max(0, (st.front - 6) * 0.5);
    g.alpha(a);
    ['H1', 'H2', 'H3', 'H4', 'H5'].forEach(function (h) { var H = B.H[h]; for (x = H[0]; x < H[1] - 0.01; x += 0.592) { var w = Math.min(0.592, H[1] - x), by = B.hypBase(h, x); g.rect(x, by, w, 0.15 - by, { fill: hc(B.gasT(h, x + w / 2)), alpha: 0.62 }); } });
    g.rect(106.0, -0.8, 4.4, 1.1, { fill: hc(lerp(300, 800, st.fire)), alpha: 0.5 }); g.rect(115.6, -0.8, 4.4, 1.1, { fill: hc(lerp(300, 800, st.fire)), alpha: 0.5 });
    LIN.forEach(function (l) { var top = Math.min(l[2], l[1] + tubeLit); g.rect(l[0], l[1], 0.2, top - l[1], { fill: hc(B.temp(l[3], 'wall') + 30), alpha: 0.85 }); });
    AIR.forEach(function (r) { g.rect(r[1], 0.45, r[2] - r[1], r[3] - 0.45, { fill: hc(B.temp(r[0], 'air')), alpha: 0.22 }); g.rect(r[1], 0.45, r[2] - r[1], 0.16, { fill: hc(B.temp(r[0], 'floor')), alpha: 0.9 });
      g.rect(r[1], 0.61, r[2] - r[1], Math.min(tubeLit, r[3] - 0.61), { fill: hc(B.temp(r[0], 'wall')), alpha: 0.12 }); });
    g.rect(102.2, 0.45, 3.6, 0.16, { fill: hc(lerp(32, 52, B.heatW(8, 12))), alpha: 0.9 });
    /* unheated rooms and water */
    [[59.8, 71.0, 3.5, 21], [71.8, 77.8, 3.9, 18], [133.9, 141.3, 3.2, 21], [55.4, 59.2, 4.2, 22]].forEach(function (r) { g.rect(r[0], 0.45, r[1] - r[0], r[2] - 0.45, { fill: hc(r[3]), alpha: 0.2 }); });
    g.rect(73.3, -0.85, 3.0, st.frig + 0.85, { fill: hc(15), alpha: 0.6 }); g.rect(103.4, 0.5, 2.4, st.alv - 0.5, { fill: hc(B.alvT()), alpha: 0.6 }); g.rect(120.2, 0.5, 1.8, st.walv - 0.5, { fill: hc(B.alvT() - 1), alpha: 0.6 }); g.rect(138.6, -0.35, 2.5, st.wcold + 0.35, { fill: hc(16), alpha: 0.6 });
    [[111.65, 3.45, 2.7, st.cold - 3.45, 15], [107.05, 1.45, 1.1, st.tep - 1.45, lerp(30, 45, B.heatW(12, 30))], [108.65, 0.4, 1.4, st.boil - 0.4, lerp(55, 80, B.heatW(12, 30))], [117.85, 1.45, 1.1, 1.55, 45], [115.95, 0.4, 1.4, 2.0, 80]].forEach(function (v) { g.rect(v[0], v[1], v[2], v[3], { fill: hc(v[4]), alpha: 0.7 }); });
    /* labels */
    var L = function (s, x, y, sz) { if (!S.labelsOn()) return; g.text(s, x, y, { size: sz || 0.34, minPx: 6, align: 'center', fill: '#1b2433', halo: '#fbf7ea', weight: 600, font: 'display' }); }, r0 = Math.round;
    L('TEPIDARIVM ' + r0(B.temp('tepid', 'air')) + ' °C', 81.4, 3.3, 0.3); L('LACONICVM ' + r0(B.temp('lacon', 'air')) + ' °C', 87.1, 3.3, 0.27);
    L('CALDARIVM ' + r0(B.temp('cald', 'air')) + ' °C · floor ' + r0(B.temp('cald', 'floor')) + ' °C', 97.5, 3.3, 0.4); L('ALVEVS ' + r0(B.alvT()) + ' °C', 104.6, 1.9, 0.26); L('FRIGIDARIVM 15 °C water', 74.8, 2.9, 0.26);
    L('CALDARIVM ' + r0(B.temp('wcald', 'air')) + ' °C', 124, 2.9, 0.32); L('TEPIDARIVM ' + r0(B.temp('wtepid', 'air')) + ' °C', 130.9, 2.9, 0.26); L('APODYTERIVM 21 °C', 65.4, 3.0, 0.34); L('firebox ' + r0(lerp(300, 800, st.fire)) + ' °C', 108.6, -1.0, 0.24);
    L('gas ' + r0(B.gasT('H1', 104)) + ' °C', 104, -1.0, 0.22); L(r0(B.gasT('H1', 98)) + ' °C', 98, -1.0, 0.22); L(r0(B.gasT('H1', 91)) + ' °C', 91.2, -1.0, 0.22); L('boiler ' + r0(lerp(55, 80, B.heatW(12, 30))) + ' °C', 109.35, 3.25, 0.22);
    /* legend bar: r3 moved to a screen-fixed inset (S.overlay below), so it is readable at any zoom */
    g.alpha(1);
  });
  /* r3: heat legend as a screen-fixed inset, bottom left, while the overlay shows (hidden with the Labels toggle by the engine) */
  S.overlay({ name: 'heat legend' }, function (c, W, H, S) {
    var a = S.state.heat; if (a < 0.05) return; var R = B.RAMP, n = R.length, bw = Math.min(46, (W - 60) / n), x0 = 16, y0 = H - 66, i;
    c.globalAlpha = Math.min(1, a * 1.2); c.fillStyle = 'rgba(251,247,234,0.94)'; c.strokeStyle = '#1b2433'; c.lineWidth = 1; c.fillRect(x0 - 8, y0 - 22, bw * n + 16, 60); c.strokeRect(x0 - 8, y0 - 22, bw * n + 16, 60);
    c.font = '600 12px system-ui, sans-serif'; c.fillStyle = '#1b2433'; c.fillText('Temperature (heat shown about 2,000 times faster than life)', x0, y0 - 7);
    for (i = 0; i < n; i++) { c.fillStyle = i < n - 1 ? B.heatCol((R[i][0] + R[i + 1][0]) / 2) : R[i][1]; c.fillRect(x0 + i * bw, y0, bw, 14); c.fillStyle = '#1b2433'; c.font = '11px system-ui, sans-serif'; c.fillText(R[i][0] + '°', x0 + i * bw + 2, y0 + 30); }
    c.globalAlpha = 1;
  });
});
