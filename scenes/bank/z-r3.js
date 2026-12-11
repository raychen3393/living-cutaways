/* BANK part — round 3 dressing of the non-public spaces the tour points at (review r3 §4 item 4–5):
   DLR headshunt, sump S1, Arthur Street shaft, King William Street ghost station, London Mithraeum, St Mary
   Woolnoth crypt, the King William Street egg sewer, and incident in the London Clay (fossils, grout and
   instrument boreholes, an old trial borehole). Also the violinist's violin, Hooke's observing table and the
   Monument plinth relief. Loads after z-ground.js (needs B.SEWER2) and before the stories. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume, DLR = B.DLR, KWS = B.KWS, MON = B.MON;
  var hs = DLR.hs, H = function (a, b) { return XS.hash(a, b); };

  /* ======================= helpers used by other parts' static items ======================= */
  B.sootBrick = function (g, x, y, w, h) {
    g.rect(x, y, w, h, '#3f3836'); if (g.px < 10) return;
    var c = g.ctx, yy, xx, k = 0, x0 = g.visX0(x), x1 = g.visX1(x + w);
    c.beginPath(); for (yy = y + 0.075; yy < y + h; yy += 0.075) { c.moveTo(x0, yy); c.lineTo(x1, yy); } g.paint({ stroke: 'rgba(20,16,14,0.45)', lw: 'hair' });
    if (g.px > 30) { c.beginPath(); for (yy = y, k = 0; yy < y + h - 0.07; yy += 0.075, k++) for (xx = x + (k % 2) * 0.1125 + Math.floor((x0 - x) / 0.225) * 0.225; xx < x1; xx += 0.225) { c.moveTo(xx, yy); c.lineTo(xx, yy + 0.075); } g.paint({ stroke: 'rgba(20,16,14,0.3)', lw: 'hair' }); }
    g.shade(x, y + h - 0.6, w, 0.6, 0.2);        // a century of soot, darker toward the crown
  };
  B.hookeTable = function (g, x, y) {
    // a 17th-century observer's table: brass eyepiece tube pointing up the column, a candle, notebook and quill
    g.rect(x + 0.5, y, 0.12, 0.5, { fill: '#b08a3a', stroke: INK, lw: 'hair' }); g.rect(x + 0.44, y + 0.5, 0.24, 0.08, { fill: '#c9a24a', stroke: INK, lw: 'hair' });
    g.rect(x + 0.15, y, 0.3, 0.04, { fill: '#efe6cc', stroke: INK, lw: 'hair' }); g.line(x + 0.3, y + 0.04, x + 0.4, y + 0.2, { stroke: '#f4f1e8', lw: 'fine' });
    g.rect(x + 1.05, y, 0.07, 0.18, '#f1ead2'); g.ellipse(x + 1.085, y + 0.22, 0.025, 0.05, '#ffcf5a');
    if (g.px > 20) g.text('display: Hooke\'s zenith telescope', x + 0.7, y - 0.95, { size: 0.09, fill: '#e6dcc0', minPx: 4 });
  };

  /* ======================= wanderers on the two far escalators (ND, CL) show only where the barrel is drawn ======================= */
  var CLIPE = ['ND', 'CL'].map(function (id) { var e = B.ESC[id]; return { x0: Math.min(e.bot[0], e.top[0]), x1: Math.max(e.bot[0], e.top[0]), b: e.bot, tp: e.top, c0: e.clipY[0] - 0.2, c1: e.clipY[1] - 1.9 }; });
  S.eachPerson(function (p) {
    if (!p.ctrl || p.ctrl.type !== 2) return; var h0 = p.hidden;
    p.hidden = function (t, S) {
      if (typeof h0 === 'function' ? h0(t, S) : h0) return true; var st = p.st, x = st.x, y = st.y;
      for (var i = 0; i < CLIPE.length; i++) { var e = CLIPE[i]; if (x < e.x0 || x > e.x1 || y <= e.b[1] + 0.05 || y >= e.tp[1] - 0.05) continue;
        var u = (x - e.b[0]) / (e.tp[0] - e.b[0]), ly = e.b[1] + (e.tp[1] - e.b[1]) * u; if (Math.abs(y - ly) < 0.5 && (y < e.c0 || y > e.c1)) return true; }
      return false;
    };
  });

  /* ======================= the violinist's open case (violin + bow: engine 'violin' pose, r3) ======================= */
  S.mid({ z: 51, name: 'violin case', minPx: 18, bbox: [20.5, B.MID.fl, 23.5, B.MID.fl + 2] }, function (g, t) {
    var p = B.violinist; if (!p || !p.st || p.st.hidden) return; var f = p.st.facing || -1, x = p.wx, y = p.wy;
    // open violin case at her feet
    g.rect(x - f * 0.4 - 0.35, y, 0.7, 0.08, { fill: '#2a2a33', stroke: INK, lw: 'hair' }); g.rect(x - f * 0.4 - 0.3, y + 0.05, 0.6, 0.03, '#8a2a3a');
  });

  /* ======================= DLR headshunt (x 0–95, crown −37.9, invert −42.9) ======================= */
  S.back({ z: -14, name: 'r3:headshunt', bbox: [hs.x0, hs.inv - 0.2, hs.x1, hs.crown + 0.2] }, function (g) {
    var y = hs.inv, top = hs.crown, x, i, c = g.ctx, a = g.visX0(hs.x0 + 2.5), b = g.visX1(hs.x1);
    // cable brackets and four cable runs on the back wall
    if (g.px > 4) {
      [[-39.0, '#15171c', 1.4], [-39.18, '#15171c', 1.4], [-39.36, '#c8641e', 1.6], [-39.54, '#6a6f78', 1.1]].forEach(function (q) { g.line(a, q[0], b, q[0], { stroke: q[1], lw: q[2] }); });
      if (g.px > 9) { c.beginPath(); for (x = Math.ceil(a / 1.5) * 1.5; x < b; x += 1.5) { c.rect(x - 0.03, -39.75, 0.06, 0.9); } g.paint({ fill: '#8a8f97' }); }
    }
    // walkway handrail on the wall above the cess walkway
    if (g.px > 5) { g.line(a, y + 1.6, b, y + 1.6, { stroke: '#c9a830', lw: 'fine' }); if (g.px > 10) { c.beginPath(); for (x = Math.ceil(a / 2.5) * 2.5; x < b; x += 2.5) { c.moveTo(x, y + 1.6); c.lineTo(x, y + 1.35); } g.paint({ stroke: '#8a8f97', lw: 'fine' }); } }
    // refuges: recesses in the wall every 20 m, painted white round the edge
    [22, 42, 62, 82].forEach(function (x) { g.rect(x - 0.6, y + 0.67, 1.2, 2.1, { fill: '#3a3e47', stroke: '#e8e8e0', lw: 'fine' }); if (g.px > 20) g.text('REFUGE', x, y + 2.95, { size: 0.14, fill: '#f0f0e8', minPx: 4, font: 'display' }); });
    // emergency telephone, fire hydrant valve, kilometre posts
    g.rect(31.5, y + 1.0, 0.45, 0.6, { fill: '#2a62b0', stroke: INK, lw: 'hair' }); if (g.px > 25) g.text('TEL', 31.72, y + 1.45, { size: 0.12, fill: '#fff', minPx: 3, font: 'display' });
    g.line(52, y + 0.67, 52, y + 1.4, { stroke: '#c0392b', lw: 2 }); g.circle(52, y + 1.45, 0.09, { fill: '#c0392b', stroke: INK, lw: 'hair' });
    if (g.px > 12) for (x = 10; x < 92; x += 10) { g.rect(x - 0.12, y + 2.2, 0.24, 0.2, { fill: '#f2f2ea', stroke: INK, lw: 'hair' }); if (g.px > 40) g.text(String(x), x, y + 2.3, { size: 0.09, fill: INK, minPx: 3, font: 'mono' }); }
    // loop cable in the four-foot (the train's position reference), crossing over every 25 m
    if (g.px > 8) { c.beginPath(); for (x = Math.max(4, a); x < Math.min(94, b); x += 0.5) { var ph = ((x - 4) % 25) / 25, d = ph < 0.04 ? (ph / 0.04 * 2 - 1) : ph > 0.96 ? (1 - (ph - 0.96) / 0.04 * 2) : 1; c.lineTo(x, DLR.rail + 0.06 + 0.05 * d * (Math.floor((x - 4) / 25) % 2 ? 1 : -1)); } g.paint({ stroke: '#d8b43a', lw: 'fine' }); }
    // buffer stop with red lamps, and an end-of-track board
    g.poly([2.2, DLR.rail, 3.3, DLR.rail, 3.3, DLR.rail + 0.15, 2.45, DLR.rail + 0.75, 2.2, DLR.rail + 0.75], { fill: '#5a5f68', stroke: INK, lw: 'fine' });      // raked stop (side view)
    g.rect(3.3, DLR.rail + 0.5, 0.18, 0.35, { fill: '#c0392b', stroke: INK, lw: 'hair' }); if (g.px > 10) for (i = 0; i < 3; i++) g.rect(3.3, DLR.rail + 0.55 + i * 0.1, 0.18, 0.05, '#f2f2ea');   // buffer beam
    g.line(2.4, DLR.rail + 0.75, 2.4, DLR.rail + 1.65, { stroke: '#2a2d33', lw: 'fine' }); g.rect(2.2, DLR.rail + 1.5, 0.5, 0.22, { fill: '#1a1c20', stroke: INK, lw: 'hair' });
    g.circle(2.33, DLR.rail + 1.61, 0.07, { fill: '#ff3b30', stroke: INK, lw: 'hair' }); g.circle(2.57, DLR.rail + 1.61, 0.07, { fill: '#ff3b30', stroke: INK, lw: 'hair' });
    // r4: drainage grates in the cess every 5 m, a shunt-limit board and a cable-gang drum in the refuge at x 42
    if (g.px > 10) { c.beginPath(); for (x = Math.ceil(Math.max(10, a) / 5) * 5; x < Math.min(90, b); x += 5) c.rect(x - 0.3, y + 0.62, 0.6, 0.05); g.paint({ fill: '#1d1f24' }); }
    g.rect(12, y + 1.9, 1.7, 0.55, { fill: '#f2f2ea', stroke: INK, lw: 'hair' }); if (g.px > 14) { g.text('DLR LIMIT', 12.85, y + 2.27, { size: 0.15, fill: '#c0392b', font: 'display', weight: 700, minPx: 4 }); g.text('OF SHUNT', 12.85, y + 2.06, { size: 0.15, fill: '#c0392b', font: 'display', weight: 700, minPx: 4 }); }
    g.circle(42, y + 1.05, 0.38, { fill: '#8a6a3a', stroke: INK, lw: 'fine' }); g.circle(42, y + 1.05, 0.12, '#3a2a1a'); if (g.px > 20) g.circle(42, y + 1.05, 0.3, { stroke: '#15171c', lw: 2 });
    // the sump's rising main climbs the end wall and runs on the cable brackets to the vent shaft at x 88
    K.pipe(g, [[7.4, y + 0.35], [7.4, y + 3.12], [70, y + 3.12], [70, top + 0.05]], 0.16, { color: 'green' }); g.rect(69.78, top - 0.02, 0.44, 0.1, { fill: '#2f6b3a', stroke: INK, lw: 'hair' });
    if (g.px > 18) g.text('rising main ↑ to the street sewer (route not in this cut)', 70.4, top - 0.45, { size: 0.16, align: 'left', fill: '#eef2ee', minPx: 4, font: 'text' });
    if (g.px > 9) { c.beginPath(); for (x = 10; x < 70; x += 3) c.rect(x - 0.03, y + 2.95, 0.06, 0.2); g.paint({ fill: '#6a6f78' }); }
  });
  // a maintainer in a refuge with a torch; rats on the cess walkway
  S.person({ name: 'Kwame Asante', role: 'DLR maintainer', note: 'Standing in a refuge while the empty train reverses past. Torch, radio, and a rat count.', costume: Cs.engineerHiVis(8101, { hat: 'hardhat', hatColor: '#f2f2f2' }), at: [62, hs.inv + 0.67], facing: 1, pose: function (t) { return XS.loop(t, 14) < 0.6 ? 'stand' : 'inspect'; }, prop: 'torch', z: 40, hidden: function () { return S.state.night > 0.5; } });
  S.person({ name: 'Gita Rao', role: 'Cable jointer', note: 'Waiting in the refuge with her cable drum until the train has reversed out.', costume: Cs.engineerHiVis(8102, { hat: 'hardhat', hatColor: '#f28c28' }), at: [22, hs.inv + 0.67], facing: -1, pose: function (t) { return XS.loop(t, 20) < 0.5 ? 'phone' : 'stand'; }, z: 40, hidden: function () { return S.state.night > 0.5; } });
  [0, 1].forEach(function (k) {
    S.person({ role: 'Brown rat', critter: 'rat', scale: 0.8, note: 'Commuting along the cess walkway.', z: 41,
      at: function (t) { var u = XS.pingpong(t * 0.03 + k * 0.4, 1); return [12 + 70 * u, hs.inv + 0.67]; }, facing: function (t) { return XS.loop(t * 0.03 + k * 0.4, 2) < 0.5 ? 1 : -1; },
      pose: function (t) { return { pose: 'walk', u: t * 3 }; } });
  });
  S.fx({ z: 8, name: 'r3:headshunt torch', minPx: 8, bbox: [60, hs.inv, 66, hs.crown] }, function (g, t) { if (S.state.night > 0.5 || XS.loop(t, 14) < 0.6) return; g.poly([62.4, hs.inv + 1.6, 65.5, hs.inv + 0.6, 65.5, hs.inv + 1.6], { fill: '#fff6c0', alpha: 0.22 }); });

  /* ======================= sump S1 (x 4–8, −46.5 to −42.8): two submersible pumps on guide rails ======================= */
  S.back({ z: -14, name: 'r3:sump static', minPx: 4, bbox: [3.5, -46.6, 8.5, -42.6] }, function (g) {
    var y0 = -46.5, i;
    // level gauge on the left wall
    g.rect(4.08, y0 + 0.2, 0.06, 3.2, '#f2f2ea'); for (i = 0; i <= 12; i++) g.line(4.08, y0 + 0.2 + i * 0.25, i % 4 ? 4.2 : 4.28, y0 + 0.2 + i * 0.25, { stroke: INK, lw: 'hair' });
    if (g.px > 25) [['LOW', -45.9], ['START', -44.8], ['ALARM', -44.5]].forEach(function (q) { g.text(q[0], 4.32, q[1], { size: 0.1, fill: '#f2f2ea', align: 'left', minPx: 3, font: 'mono' }); });
    // guide rails, lifting chains, and a float-switch bar
    [4.95, 6.85].forEach(function (x) { g.line(x - 0.3, y0, x - 0.3, -42.9, { stroke: '#8a8f97', lw: 'fine' }); g.line(x + 0.12, -45.4, x + 0.12, -42.9, { stroke: '#b9bec4', lw: 'hair', dash: [2, 2] }); });
    g.line(4.4, -43.2, 7.9, -43.2, { stroke: '#8a8f97', lw: 'obj' });
    // valve chamber at the top: non-return valves and gate valves on each column, joined to the rising main
    [4.95, 6.85].forEach(function (x) { g.rect(x - 0.12, -43.15, 0.24, 0.2, { fill: '#2e6a3c', stroke: INK, lw: 'hair' }); g.circle(x, -42.78, 0.09, { fill: '#c0392b', stroke: INK, lw: 'hair' }); });
    K.pipe(g, [[4.95, -42.95], [7.4, -42.95], [7.4, hs.inv + 0.35]], 0.12, { color: 'green' });
  });
  S.mid({ z: 8, name: 'r3:sump', minPx: 4, bbox: [3.5, -46.6, 8.5, -42.6] }, function (g, t) {
    var lv = B.sumpLevel(t), run = t % 62 >= 50 || S.state.night > 0.5, duty = Math.floor(t / 62) % 2, wy = -46 + lv * 1.3, i;
    g.rect(4, -46.5, 4, wy + 46.5, { fill: '#5f6e46', alpha: 0.92 }); g.line(4, wy, 8, wy, { stroke: '#c7d6b5', lw: 'fine' });
    if (g.px > 20) for (i = 0; i < 5; i++) { var rx = 4.3 + ((t * 0.3 + i * 0.77) % 3.4); g.line(rx, wy - 0.02, rx + 0.25, wy - 0.02, { stroke: '#a8b996', lw: 'hair' }); }
    [4.95, 6.85].forEach(function (x, k) {
      var on = run && k === duty, j = on ? Math.sin(t * 60) * 0.008 : 0;
      // motor (finned) on top of the pump volute, discharge bend to the column pipe
      g.rrect(x - 0.28 + j, -46.45, 0.56, 0.3, 0.08, { fill: '#3b5a74', stroke: INK, lw: 'fine' });
      g.rrect(x - 0.22 + j, -46.15, 0.44, 0.72, 0.06, { fill: on ? '#3f8fbf' : '#4b6a80', stroke: INK, lw: 'fine' });
      if (g.px > 18) for (i = 0; i < 5; i++) g.line(x - 0.2 + j, -46.05 + i * 0.13, x + 0.2 + j, -46.05 + i * 0.13, { stroke: 'rgba(20,30,50,0.4)', lw: 'hair' });
      g.rect(x + 0.22, -46.35, 0.14, 0.12, { fill: '#2e6a3c', stroke: INK, lw: 'hair' });
      g.line(x, -45.43, x, -43.15, { stroke: '#2e6a3c', lw: Math.max(2, g.px * 0.1) });
      if (on) { K.pipeFlow(g, [[x, -45.4], [x, -43.0]], { speed: 1.5, color: '#cfe8ff', size: 0.06 }); if (g.px > 14) for (i = 0; i < 3; i++) g.arc(x, -46.0, 0.35 + i * 0.12 + (t * 0.4 % 0.12), 0.3, 2.8, { stroke: '#c7d6b5', lw: 'hair', alpha: 0.6 }); }
      if (g.px > 22) g.text(k === duty ? 'DUTY' : 'STANDBY', x, -45.1, { size: 0.09, fill: '#f2f2ea', minPx: 3, font: 'mono' });
    });
    // float switches hanging from the bar: tilt up once the water reaches them
    [[5.85, -45.9], [6.2, -44.8], [7.5, -44.5]].forEach(function (q, k) {
      var wet = wy > q[1], fx = q[0] + (wet ? 0.12 : 0), fy = wet ? Math.min(wy, q[1] + 0.22) : q[1];
      g.line(q[0], -43.2, fx - 0.06, fy, { stroke: '#22252e', lw: 'hair' }); g.ellipse(fx, fy, 0.09, 0.05, { fill: ['#f2c230', '#e8792a', '#d8342c'][k], stroke: INK, lw: 'hair' }, wet ? 0.5 : -1.2);
    });
  });

  /* ======================= Arthur Street shaft (x 436–445.5, −36.2 to −3.2) ======================= */
  var A = B.ARTHUR;
  S.back({ z: -14, name: 'r3:arthur shaft', bbox: [A[0] - 1, A[2] - 0.5, A[1] + 1, A[3] + 0.3] }, function (g) {
    var x0 = A[0], x1 = A[1], y0 = A[2], y1 = A[3], th = 0.4, y, i, c = g.ctx;
    g.push(); g.clipRect(x0 - 2, y0 - 1, x1 - x0 + 6, MON.inv - 0.6 - y0 + 1);   // the shaft stands behind the Monument box: only its lower part shows
    // segmental concrete lining (rings 1 m deep), left in place
    g.rect(x0, y0, th, y1 - y0, { cut: 'concrete', lw: 'fine' }); g.rect(x1 - th, y0, th, y1 - y0, { cut: 'concrete', lw: 'fine' });
    if (g.px > 5) { c.beginPath(); for (y = y0 + 1; y < y1; y += 1) { c.moveTo(x0, y); c.lineTo(x0 + th, y); c.moveTo(x1 - th, y); c.lineTo(x1, y); } g.paint({ stroke: INK, lw: 'hair' }); }
    // fill in layers: a mass-concrete plug, foamed concrete in lifts, a reinforced cap slab under the road
    g.rect(x0 + th, y0, x1 - x0 - 2 * th, 3.2, { cut: 'concrete', stroke: null });
    var lifts = [-33, -28.5, -24, -19.5, -15, -10.5, -6.6];
    for (i = 0; i < lifts.length - 1; i++) g.rect(x0 + th, lifts[i], x1 - x0 - 2 * th, lifts[i + 1] - lifts[i], { cut: 'bkFoam', stroke: null, alpha: i % 2 ? 1 : 0.88 });
    c.beginPath(); for (i = 0; i < lifts.length; i++) { c.moveTo(x0 + th, lifts[i]); c.lineTo(x1 - th, lifts[i]); } g.paint({ stroke: '#6f6d64', lw: 'fine', dash: [5, 3] });
    g.rect(x0 + th, -6.6, x1 - x0 - 2 * th, 1.6, { cut: 'bkFoam', stroke: null }); g.rect(x0 - 0.3, -5.0, x1 - x0 + 0.6, 1.8, { cut: 'concrete', lw: 'obj' });
    if (g.px > 12) { var pts = []; for (var xx = x0 + 0.1; xx < x1; xx += 0.4) pts.push(xx, -4.75, xx + 0.2, -3.45); g.dots(pts, 0.04, { fill: '#2a2d36' }); }
    // r4: two cored test holes through the fill (sample breaks marked)
    if (g.px > 7) [x0 + 2.2, x1 - 2.6].forEach(function (cx, k) { var yb = k ? -24 : -30; g.rect(cx - 0.08, yb, 0.16, -5.0 - yb, { fill: '#5d5a52', stroke: INK, lw: 'hair' });
      if (g.px > 14) { c.beginPath(); for (y = yb + 1.5; y < -5.2; y += 1.5) { c.moveTo(cx - 0.18, y); c.lineTo(cx + 0.18, y); } g.paint({ stroke: '#c9a830', lw: 'fine' }); }
      if (g.px > 12) g.text(k ? 'test core 2' : 'test core 1', cx + 0.3, yb + 0.4, { size: 0.24, align: 'left', fill: '#2a2d36', minPx: 4, font: 'text', halo: '#d8d4c8' }); });
    // where the shaft cut through the 1890 approach tunnel: a brick bulkhead closes the stub
    g.rect(x0 - 0.5, -22.8, 0.5, 3.0, { cut: 'brick', lw: 'fine' });
    if (g.px > 4) {
      g.text('ARTHUR STREET SHAFT 2016–22', (x0 + x1) / 2, -13.2, { size: 0.55, fit: x1 - x0 - 1.2, fill: '#3a3a36', font: 'display', minPx: 5 });
      g.text('backfilled 2022', (x0 + x1) / 2, -14.0, { size: 0.42, fit: x1 - x0 - 1.4, fill: '#3a3a36', font: 'text', minPx: 5 });
    }
    if (g.px > 9) {
      [['foamed concrete, poured in lifts', -17.2], ['mass-concrete plug', -34.6]].forEach(function (q) { g.text(q[0], (x0 + x1) / 2, q[1], { size: 0.3, fit: x1 - x0 - 1.4, fill: q[1] < -34 || q[1] > -5 ? '#f2eee2' : '#3a3a36', font: 'text', minPx: 4 }); });
      g.text('33 m', x1 + 0.6, -20, { size: 0.4, fill: '#f2eee2', font: 'mono', align: 'left', minPx: 4, halo: '#2a3040' });
      g.line(x1 + 0.4, y0 + 3.2, x1 + 0.4, -3.2, { stroke: '#f2eee2', lw: 'fine' });
    }
    g.pop();
  });
  // ghost of the 2017 work site: gantry crane over the shaft and the muck skip (dashed outline, in front of the street)
  S.front({ z: 6, name: 'r3:arthur ghost', minPx: 20, bbox: [A[0] - 6, A[3], A[1] + 6, 18] }, function (g) {
    var gy = B.ground(440), st = { stroke: '#b23a2a', lw: 'fine', dash: [5, 4], alpha: 0.75 };
    g.rect(A[0] - 3, gy, A[1] - A[0] + 6, 14, { fill: '#f3ecd9', alpha: 0.45 });   // r4: pale backing so the ghost reads as an annotation, close views only
    g.polyline([[A[0] - 3, gy], [A[0] - 3, gy + 14], [A[1] + 3, gy + 14], [A[1] + 3, gy]], st);
    g.line(A[0] - 3, gy + 12.6, A[1] + 3, gy + 12.6, st); g.rect(440.2, gy + 10.4, 1.6, 2.2, st); g.line(441, gy + 10.4, 441, gy + 5.5, st); g.rect(439.9, gy + 3.6, 2.2, 1.9, st);
    g.polyline([[A[0] - 5.5, gy], [A[0] - 5.5, gy + 3], [A[0] - 3, gy + 3]], st);
    g.text('2017: gantry crane and muck skip over the shaft (now gone)', 440.75, gy + 15.2, { size: 0.7, fill: '#8f2a20', font: 'text', minPx: 5, halo: 'rgba(243,236,217,0.85)' });
  });

  /* ======================= King William Street ghost station ======================= */
  S.back({ z: -14, name: 'r3:kws', bbox: [KWS.x0, KWS.inv, KWS.x1, KWS.crown] }, function (g) {
    var y = KWS.plat, i;
    // old platform coping, edge of the 1890 island platform
    g.rect(KWS.x0 + 6, y - 0.18, KWS.x1 - KWS.x0 - 8, 0.18, { fill: '#8f877a', stroke: INK, lw: 'hair' }); g.line(KWS.x0 + 6, y - 0.02, KWS.x1 - 2, y - 0.02, { stroke: '#d8d0bc', lw: 'fine' });
    // 1940s brick partitions with doorways, dividing the shelter into compartments
    [403.2, 427.4].forEach(function (x) { g.rect(x, y, 0.35, 3.3, { cut: 'brick', lw: 'obj' }); g.rect(x, y, 0.35, 1.95, '#1d1c22'); });
    // shelter notices (stencilled, faded)
    [[401.2, 'WAY OUT ↑'], [409.2, 'BUNKS 1–36'], [418.0, 'FIRST AID'], [429.6, 'NO ENTRY']].forEach(function (q) {
      g.rect(q[0] - 1.0, y + 2.3, 2.0, 0.42, { fill: '#c9bc98', stroke: INK, lw: 'hair', alpha: 0.75 }); g.text(q[1], q[0], y + 2.51, { size: 0.2, fit: 1.8, fill: '#3a2a20', minPx: 4, font: 'display' });
    });
    // an enamel-free survivor: the station name painted on the wall, half flaked away
    if (g.px > 10) { g.text('KING WILLIAM STREET', 415, y + 3.6, { size: 0.42, fill: '#8a7d68', font: 'display', minPx: 4, alpha: 0.55 }); for (i = 0; i < 9; i++) g.rect(408 + i * 1.7 + H(i, 3), y + 3.4 + H(i, 5) * 0.3, 0.5 + H(i, 7) * 0.6, 0.25, '#3f3836'); }
    // survey targets on the wall (monitoring the ground over the new tunnels)
    if (g.px > 14) [405, 413, 421, 429].forEach(function (x) { g.circle(x, y + 1.7, 0.08, { fill: '#f2f2ea', stroke: INK, lw: 'hair' }); g.line(x - 0.06, y + 1.7, x + 0.06, y + 1.7, { stroke: INK, lw: 'hair' }); });
  });
  S.person({ name: 'Priya Natarajan', role: 'Monitoring surveyor', note: 'Reading the prisms on the ghost station walls: the old tunnel must not move more than a few millimetres.', costume: Cs.engineerHiVis(8121, { hat: 'hardhat', hatColor: '#f2f2f2' }), at: [414.3, KWS.plat], facing: 1, pose: 'photo', prop: null, z: 46 });

  /* ======================= London Mithraeum (light-and-haze walls of the lost temple) ======================= */
  var MI = B.WB.mith;
  S.back({ z: -14, name: 'r3:mithraeum', bbox: [MI[0], MI[2], MI[1], MI[3]] }, function (g) {
    var y = MI[2] + 0.18, x0 = MI[0] + 3, x1 = MI[1] - 3, i;
    // projected light: the missing walls and the two rows of columns, as pale haze to about roof height
    g.rect(x0 - 0.6, y + 0.9, x1 - x0 + 0.6, 2.5, { fill: '#cfd6e6', alpha: 0.08 });
    for (i = 0; i < 7; i++) g.rect(x0 + 3.55 + i * 1.9, y + 1.1, 0.3, 2.6, { fill: '#e6ecf6', alpha: 0.22 });
    g.line(x0 - 0.6, y + 3.4, x1, y + 3.4, { stroke: '#e6ecf6', lw: 'fine', alpha: 0.45 });
    // altar stone in the apse, and the bull-slaying relief as a plain plaque on the back wall above it
    g.rect(x0 + 0.2, y + 0.18, 0.6, 0.85, { fill: '#b7ab92', stroke: INK, lw: 'fine' }); g.rect(x0 + 0.12, y + 1.0, 0.76, 0.1, { fill: '#c9bea6', stroke: INK, lw: 'hair' });
    g.rect(x0 - 0.3, y + 1.55, 1.6, 1.15, { fill: '#c7bca6', stroke: INK, lw: 'fine' }); g.rect(x0 - 0.2, y + 1.65, 1.4, 0.95, { stroke: '#8d8474', lw: 'hair' });
    if (g.px > 14) {   // a simplified tauroctony: the bull, the god kneeling on its back, the zodiac band
      g.ellipse(x0 + 0.5, y + 1.95, 0.42, 0.14, '#9d927c'); g.line(x0 + 0.15, y + 1.95, x0 + 0.05, y + 2.1, { stroke: '#8d8474', lw: 'fine' }); g.circle(x0 + 0.6, y + 2.3, 0.08, '#9d927c'); g.line(x0 + 0.6, y + 2.2, x0 + 0.45, y + 2.0, { stroke: '#8d8474', lw: 'fine' });
      g.arc(x0 + 0.5, y + 1.75, 0.62, 0.35, Math.PI - 0.35, { stroke: '#8d8474', lw: 'hair' });
    }
    if (g.px > 16) {
      g.text('apse', x0 + 0.5, y - 0.12, { size: 0.16, fill: '#c9c2b2', minPx: 4 }); g.text('nave', (x0 + x1) / 2, y - 0.12, { size: 0.16, fill: '#c9c2b2', minPx: 4 }); g.text('bull-slaying relief (cast)', x0 + 0.5, y + 2.85, { size: 0.12, fill: '#c9c2b2', minPx: 4 });
      g.text('entrance', x1 - 0.2, y - 0.12, { size: 0.16, fill: '#c9c2b2', minPx: 4 });
    }
  });
  S.fx({ z: 6, name: 'r3:mithraeum voices', minPx: 22, bbox: [MI[0], MI[2], MI[1], MI[3]] }, function (g, t) {
    var y = MI[2] + 2.4; ['...nama...', '...deo invicto...', '...Sol...'].forEach(function (w, i) { var u = XS.loop(t, 9, i / 3); g.text(w, MI[0] + 6 + i * 4.5, y + u * 0.8, { size: 0.18, fill: '#e6ecf6', alpha: 0.5 * Math.sin(u * Math.PI), minPx: 4, font: 'text' }); });
  });

  /* ======================= St Mary Woolnoth crypt: 1900 steel columns, vault brickwork, a tablet ======================= */
  var CR = B.CRYPT;
  S.back({ z: -14, name: 'r3:crypt', bbox: [CR[0], CR[2], CR[1], CR[3]] }, function (g) {
    var y = CR[2], i;
    // brick vault surfaces between the arches and the girder (seen beyond the cut)
    for (i = 0; i < 4; i++) { var ax = CR[0] + 3.4 + i * 6.4; g.rect(ax - 2.8, y + 2.2, 5.6, CR[3] - 0.95 - y - 2.2, { fill: '#a46e4e', alpha: 0.5 }); }
    if (g.px > 12) { var c = g.ctx, yy; c.beginPath(); for (yy = y + 2.25; yy < CR[3] - 0.95; yy += 0.15) { c.moveTo(CR[0] + 0.6, yy); c.lineTo(CR[1] - 0.6, yy); } g.paint({ stroke: 'rgba(60,30,20,0.25)', lw: 'hair' }); }
    for (i = 0; i < 4; i++) K.arch(g, CR[0] + 3.4 + i * 6.4, y + 2.2, 5.6, 1.3, { type: 'segmental', thick: 0.3, color: 'brickYellow', fill: '#efe7d2', voussoirs: true });
    // riveted steel columns (1897–1900) between the vault bays, carrying the church on the girders
    [CR[0] + 6.6, CR[0] + 13.0, CR[0] + 19.4].forEach(function (x) {
      if (Math.abs(x - (B.OLDLIFT[0] + 3.5)) < 1.8) return;
      g.rect(x - 0.14, y, 0.28, 2.2, { fill: '#4b5568', stroke: INK, lw: 'fine' }); g.rect(x - 0.3, y + 2.05, 0.6, 0.15, { fill: '#3e4757', stroke: INK, lw: 'hair' }); g.rect(x - 0.25, y, 0.5, 0.12, { fill: '#3e4757', stroke: INK, lw: 'hair' });
      if (g.px > 20) g.dots([x - 0.08, y + 0.4, x + 0.08, y + 0.4, x - 0.08, y + 1.0, x + 0.08, y + 1.0, x - 0.08, y + 1.6, x + 0.08, y + 1.6], 0.018, { fill: '#2a2f3a' });
    });
    // memorial tablet and a ledger stone kept from the burial vaults
    g.rect(CR[1] - 6.6, y + 1.25, 1.3, 0.75, { fill: '#e2dcc8', stroke: INK, lw: 'fine' }); g.rect(CR[1] - 6.52, y + 1.32, 1.14, 0.61, { stroke: '#8d8474', lw: 'hair' });
    if (g.px > 24) { g.text('ST MARY WOOLNOTH', CR[1] - 5.95, y + 1.78, { size: 0.11, fill: '#3a3428', minPx: 3, font: 'display' }); g.text('crypt cleared 1897–1900', CR[1] - 5.95, y + 1.62, { size: 0.085, fill: '#3a3428', minPx: 3 }); g.text('for the City & South London', CR[1] - 5.95, y + 1.5, { size: 0.085, fill: '#3a3428', minPx: 3 }); }
    g.rect(CR[0] + 9, y, 1.8, 0.03, '#8a8578');
    // r4: the 1900 lift landing (bricked up behind): a closed folding lattice gate in a brass-edged frame
    var L0 = B.OLDLIFT[0] + 1.0, L1 = B.OLDLIFT[1] - 1.0, gh = 2.3;
    g.rect(L0 - 0.12, y, L1 - L0 + 0.24, gh + 0.12, { fill: '#2a2620', stroke: INK, lw: 'fine' }); g.rect(L0 - 0.12, y + gh, L1 - L0 + 0.24, 0.12, '#b8923a');
    if (g.px > 8) { var cc = g.ctx, xx; cc.beginPath(); for (xx = L0; xx <= L1 + 0.01; xx += 0.3) { cc.moveTo(xx, y); cc.lineTo(xx, y + gh); } for (xx = L0; xx < L1 - 0.01; xx += 0.3) { cc.moveTo(xx, y + 0.1); cc.lineTo(xx + 0.3, y + gh - 0.1); cc.moveTo(xx + 0.3, y + 0.1); cc.lineTo(xx, y + gh - 0.1); } g.paint({ stroke: '#b8923a', lw: 'fine' }); }
    if (g.px > 22) g.text('C&SLR LIFT 1900 · OUT OF USE', (L0 + L1) / 2, y + gh + 0.3, { size: 0.16, fill: '#f0e6c8', font: 'display', minPx: 4, halo: '#3a3428' });
  });

  /* ======================= egg sewer: tide line, fatberg, flow ======================= */
  var SW = B.SEWER2;
  S.back({ z: -59, name: 'r3:sewer', bbox: [SW.x0, SW.inv, SW.x1, SW.crown] }, function (g) {
    var c = g.ctx, x;
    g.line(SW.x0, SW.inv + 0.42, SW.x1, SW.inv + 0.42, { stroke: '#5a4a2a', lw: 'fine' }); g.rect(SW.x0, SW.inv + 0.12, SW.x1 - SW.x0, 0.3, { fill: '#3a3226', alpha: 0.35 });
    // the fatberg on the side entrance: grey-white lumps, wet wipes trailing
    g.path(function (c) { c.moveTo(114.6, SW.inv + 0.1); c.quadraticCurveTo(114.7, SW.inv + 0.62, 115.4, SW.inv + 0.7); c.quadraticCurveTo(115.9, SW.inv + 1.02, 116.7, SW.inv + 0.82); c.quadraticCurveTo(117.4, SW.inv + 0.9, 117.6, SW.inv + 0.5); c.lineTo(117.8, SW.inv + 0.1); c.closePath(); }, { fill: '#cfc7a8', stroke: INK, lw: 'fine' });
    if (g.px > 14) { g.shadePoly([116.2, SW.inv + 0.1, 117.8, SW.inv + 0.1, 117.6, SW.inv + 0.5, 116.6, SW.inv + 0.7], 0.2); c.beginPath(); for (x = 0; x < 5; x++) { c.moveTo(114.9 + x * 0.55, SW.inv + 0.4 + H(x, 2) * 0.3); c.lineTo(115.15 + x * 0.55, SW.inv + 0.3 + H(x, 4) * 0.3); } g.paint({ stroke: '#f4f1e8', lw: 'fine' }); }
    if (g.px > 20) g.text('fatberg: fat, oil and wet wipes', 116.2, SW.inv + 1.25, { size: 0.16, fill: '#e6dcc0', minPx: 4 });
  });
  S.mid({ z: 12, name: 'r3:sewer flow', minPx: 10, bbox: [SW.x0, SW.inv, SW.x1, SW.inv + 0.4] }, function (g, t) {
    var c = g.ctx, x, a = g.visX0(SW.x0), b = g.visX1(SW.x1), ph = (t * 0.8) % 1.5; c.beginPath();
    for (x = SW.x0 + ph + Math.floor((a - SW.x0) / 1.5) * 1.5; x < b; x += 1.5) { if (x > 114.4 && x < 118) continue; c.moveTo(x, SW.inv + 0.1); c.lineTo(x + 0.4, SW.inv + 0.1); }
    g.paint({ stroke: '#8f8a5c', lw: 'fine' });
  });
  S.person({ name: 'Ola Bankole', role: 'Flow-survey technician', note: 'Downloading the flow logger bolted to the sewer wall. The fatberg is next week\'s job.', costume: Cs.miner(8131, { garment: 'overalls', garmentColor: '#2b3a5a', hat: 'hardhat', hatColor: '#f2f2f2' }), at: [125.5, SW.inv + 0.12], facing: 1, pose: 'inspect', prop: 'tablet', z: 46 });
  S.back({ z: -58, name: 'r3:flow logger', minPx: 8, bbox: [126, SW.inv, 127, SW.inv + 1.5] }, function (g) { g.rect(126.3, SW.inv + 0.85, 0.35, 0.4, { fill: '#f2c230', stroke: INK, lw: 'hair' }); g.line(126.45, SW.inv + 0.85, 126.45, SW.inv + 0.1, { stroke: '#22252e', lw: 'hair' }); });

  /* ======================= the London Clay: fossils, nodules, boreholes, grout and instrument tubes ======================= */
  // 50-million-year-old fossils (shark teeth, nautilus, crab, Nipa palm nuts, pyritised wood) and septarian nodules
  var FOS = [], r = XS.rand(8801), i;
  [[-300, -180, -28, -14], [-100, -20, -36, -24], [-100, -20, -46, -36], [350, 480, -36, -14], [350, 480, -46, -36], [200, 330, -44, -36], [-340, -170, -46, -30], [100, 190, -21, -14], [-160, -60, -15, -12.5], [-165, -100, -46, -24], [-60, 60, -46, -32], [240, 340, -36, -27]].forEach(function (z, k) {
    for (var n = 0; n < 30; n++) FOS.push({ x: z[0] + r() * (z[1] - z[0]), y: z[2] + r() * (z[3] - z[2]), k: Math.floor(r() * 6), a: r() * 6.28 });
  });
  var FOSN = ['shark\'s tooth', 'nautilus', 'fossil crab', 'Nipa palm nut', 'pyritised wood', 'septarian nodule'];
  function inSpace(x, y) {   // keep fossils out of tunnels and rooms (rough boxes)
    var Q = [[-345, -264, -19.5, -12.5], [-264, -180, -19.5, -12.5], [-145, -15, -22, -15], [-60, 60, -31, -16], [-182, -86, -18.8, -4], [-46, 0, -31, -18], [78, 193, -32, -22], [92, 192, -44, -36], [0, 95, -43.2, -37.5], [193, 300, -44, -26], [190, 340, -44, -36.3], [130, 155, -42, -28], [200, 270, -31, -1], [335, 520, -10.5, 0], [394, 432, -21.5, -14.5], [436, 446, -37, -3], [395, 401, -16, -6], [140, 175, -22, -8]];
    for (var q = 0; q < Q.length; q++) if (x > Q[q][0] - 1 && x < Q[q][1] + 1 && y > Q[q][2] - 1 && y < Q[q][3] + 1) return true; return false;
  }
  FOS = FOS.filter(function (f) { return !inSpace(f.x, f.y) && f.y < B.layerY('clayTop', f.x) - 0.5 && f.y > B.layerY('lambeth', f.x) + 0.5; });
  // r4: each find is a small cluster (shell fragments round the main fossil) so the clay reads as a fossil bed at tour zoom
  FOS.forEach(function (f, j) { f.frag = []; for (var m = 0; m < 4; m++) f.frag.push(f.x + (XS.hash(j, m) - 0.5) * 1.4, f.y + (XS.hash(j, m + 9) - 0.5) * 0.8); });
  S.back({ z: -86, name: 'r4:warm clay', minPx: 6 }, function (g) {
    // the clay round the deep tubes is warmed by braking trains (H 'Warm clay'): a faint warm band, illustrative
    [[B.CEN.x0, B.CEN.x1, B.CEN.inv, B.CEN.crown], [B.NOR.x0, B.NOR.x1, B.NOR.inv, B.NOR.crown], [B.DLR.c0, B.DLR.c1, B.DLR.inv, B.DLR.crown], [B.WALK.x0, B.WALK.x1, B.WALK.inv, B.WALK.ceil]].forEach(function (b) {
      if (!g.vis(b[0] - 4, b[2] - 4, b[1] + 4, b[3] + 4)) return;
      g.rrect(b[0] - 3.2, b[2] - 3.2, b[1] - b[0] + 6.4, b[3] - b[2] + 6.4, 2.5, { fill: '#b88660', alpha: 0.13 });
      g.rrect(b[0] - 1.6, b[2] - 1.6, b[1] - b[0] + 3.2, b[3] - b[2] + 3.2, 1.5, { fill: '#c8865a', alpha: 0.12 });
    });
    if (g.px > 9 && g.vis(-48, -36, -30, -32)) g.text('warm clay round the tunnels (illustrative)', -40, -33.6, { size: 0.8, fill: '#f0dcc8', minPx: 4, font: 'text', halo: '#5a4a46' });
  });
  S.back({ z: -85, name: 'r3:fossils', minPx: 8 }, function (g) {
    FOS.forEach(function (f) {
      if (!g.vis(f.x - 1, f.y - 1, f.x + 1, f.y + 1)) return; var x = f.x, y = f.y;
      var fr = f.frag, m; for (m = 0; m < fr.length; m += 2) { if (inSpace(fr[m], fr[m + 1])) continue; g.ellipse(fr[m], fr[m + 1], 0.09 + 0.04 * (m % 3), 0.05, { fill: m % 4 ? '#d8cfb4' : '#a89a7c', stroke: g.px > 20 ? INK : null, lw: 'hair' }, f.a + m); }
      if (f.k === 0) g.poly([x - 0.05, y, x + 0.05, y, x, y + 0.13], { fill: '#e8e2cf', stroke: INK, lw: 'hair' });
      else if (f.k === 1) { g.circle(x, y, 0.16, { fill: '#cbbf9e', stroke: INK, lw: 'hair' }); g.path(function (c) { for (var a = 0; a < 12; a += 0.4) { var rr = 0.15 * Math.exp(-a * 0.16); c.lineTo(x + Math.cos(a + f.a) * rr, y + Math.sin(a + f.a) * rr); } }, { stroke: '#7d7058', lw: 'hair' }); }
      else if (f.k === 2) { g.ellipse(x, y, 0.13, 0.08, { fill: '#9a8a70', stroke: INK, lw: 'hair' }); g.line(x - 0.12, y - 0.02, x - 0.2, y - 0.08, { stroke: INK, lw: 'hair' }); g.line(x + 0.12, y - 0.02, x + 0.2, y - 0.08, { stroke: INK, lw: 'hair' }); }
      else if (f.k === 3) g.ellipse(x, y, 0.09, 0.12, { fill: '#6e5a40', stroke: INK, lw: 'hair' }, f.a);
      else if (f.k === 4) g.line(x - 0.3, y - 0.05, x + 0.3, y + 0.05, { stroke: '#8a7a3a', lwWorld: 0.05, minLw: 1 });
      else { g.ellipse(x, y, 0.5, 0.25, { fill: '#7d8a92', stroke: INK, lw: 'hair' }); if (g.px > 14) { g.line(x - 0.25, y, x + 0.25, y + 0.03, { stroke: '#e8e2cf', lw: 'hair' }); g.line(x, y - 0.18, x + 0.05, y + 0.18, { stroke: '#e8e2cf', lw: 'hair' }); } }
      if (g.px > 60) g.text(FOSN[f.k], x, y - 0.22 - (f.k === 5 ? 0.15 : 0), { size: 0.09, fill: '#d6dde2', minPx: 3, font: 'text' });
    });
  });
  // boreholes from the ground surface: inclinometer tubes and extensometers (2016–22 monitoring), grout tubes over the
  // new tunnels, piezometer tips, and an old 1890s trial borehole
  var BH = [
    { x: -96, y1: -34, kind: 'incl', lab: 'inclinometer tube' }, { x: -24, y1: -36, kind: 'ext', lab: 'rod extensometer' }, { x: -58, y1: -38, kind: 'piezo', lab: 'piezometer' },
    { x: -230, y1: -27, kind: 'old', lab: 'trial borehole, 1890s' }, { x: -205, y1: -30, kind: 'piezo', lab: 'piezometer' },
    { x: 360, y1: -30, kind: 'incl', lab: 'inclinometer tube' }, { x: 384, y1: -34, kind: 'old', lab: 'trial borehole, 1890s' }, { x: 462, y1: -32, kind: 'ext', lab: 'rod extensometer' }
  ];
  S.back({ z: -84, name: 'r3:boreholes', minPx: 5 }, function (g) {
    BH.forEach(function (b) {
      var gy = B.ground(b.x) - 0.45; if (!g.vis(b.x - 2, b.y1 - 1, b.x + 2, gy)) return;
      var col = b.kind === 'old' ? '#a08a5a' : '#c9cfc9', st = { stroke: col, alpha: 0.75, lwWorld: 0.08, minLw: 0.8, dash: b.kind === 'old' ? [6, 4] : null };
      g.line(b.x, gy, b.x, b.y1, st);
      if (b.kind === 'incl' && g.px > 10) for (var y = gy - 3; y > b.y1; y -= 3) g.line(b.x - 0.12, y, b.x + 0.12, y, { stroke: col, lw: 'hair' });
      if (b.kind === 'ext' && g.px > 8) [0.35, 0.65, 1].forEach(function (u) { var y = gy + (b.y1 - gy) * u; g.rect(b.x - 0.15, y - 0.1, 0.3, 0.2, { fill: '#c9a830', stroke: INK, lw: 'hair' }); });
      if (b.kind === 'piezo') g.rect(b.x - 0.1, b.y1 - 0.3, 0.2, 0.6, { fill: '#5a8fb0', stroke: INK, lw: 'hair' });
      if (g.px > 16) g.text(b.lab, b.x + 0.35, b.y1 + 0.6, { size: 0.22, align: 'left', fill: '#e6ecef', minPx: 4, font: 'text', halo: '#3d4a56' });
    });
    // grout tubes (tubes-à-manchette) fanned down from the Arthur Street side over the new tunnels: injected to stop
    // the ground settling as the tunnels were dug
    if (g.vis(150, -30, 340, -10)) { var c = g.ctx; c.beginPath(); for (var k = 0; k < 7; k++) { var xa = 300 + k * 1.2, ya = -13, a = -0.25 - k * 0.07, L = 70; c.moveTo(xa, ya); c.lineTo(xa - Math.cos(a) * L, ya + Math.sin(a) * L * 0.2); } g.paint({ stroke: '#c9c2a6', lw: 'fine', dash: [8, 2] });
      if (g.px > 12) g.text('grout tubes (approx.)', 270, -15.6, { size: 0.35, fill: '#e6ecef', minPx: 4, font: 'text', halo: '#3d4a56' }); }
  });

  /* ======================= 2022 chamber: the three escalator drive units, chains down to the heads below ======================= */
  S.back({ z: -13, name: 'r3:chamber drives', minPx: 5, bbox: [-69, -21, -60.5, -14] }, function (g) {
    var y = -15.6, i;
    for (i = 0; i < 3; i++) { var x = -67.4 + i * 2.1;
      g.rect(x - 0.1, y, 1.9, 0.12, { fill: '#59606d', stroke: INK, lw: 'hair' });
      K.motor(g, x, y + 0.12, 0.95, 0.6, { color: 'teal' });
      g.rect(x + 1.0, y + 0.12, 0.6, 0.75, { fill: '#5d6a78', stroke: INK, lw: 'fine' }); g.circle(x + 1.3, y + 0.5, 0.18, { fill: '#c0392b', stroke: INK, lw: 'hair' });   // gearbox, brake
      g.line(x + 1.3, y + 0.12, x + 1.3, -17.2, { stroke: '#2a2d36', lw: 'fine', dash: [3, 2] }); g.line(x + 1.45, y + 0.12, x + 1.45, -17.2, { stroke: '#2a2d36', lw: 'fine', dash: [3, 2] });
      if (g.px > 22) g.text(['up', 'up', 'down'][i], x + 0.5, y + 0.95, { size: 0.16, fill: INK, minPx: 4, font: 'mono' }); }
    if (g.px > 14) g.text('drive chains down to the three escalator heads', -64.6, -16.25, { size: 0.2, fill: '#2a2d36', minPx: 4, halo: '#dfe3e6' });
  });

  /* ======================= 1960 travolator tunnel: ribbed aluminium wall panels ======================= */
  var TR = B.TRAV;
  S.back({ z: -16, name: 'r3:travolator panels', minPx: 9 }, function (g) {
    var b = TR.bot, t = TR.top, L = Math.hypot(t[0] - b[0], t[1] - b[1]), ux = (t[0] - b[0]) / L, uy = (t[1] - b[1]) / L, c = g.ctx, d;
    var y0 = 1.15, y1 = TR.head - 0.55, a = g.view.x0, e = g.view.x1;
    c.beginPath(); for (d = 0.6; d < L - 0.6; d += 1.22) { var x = b[0] + ux * d; if (x < a - 2 || x > e + 2) continue; var yb = b[1] + uy * d; c.moveTo(x, yb + y0); c.lineTo(x, yb + y1); } g.paint({ stroke: 'rgba(110,118,128,0.55)', lw: 'fine' });
    if (g.px > 18) { c.beginPath(); for (d = 0.6; d < L - 0.6; d += 0.305) { var x2 = b[0] + ux * d; if (x2 < a - 2 || x2 > e + 2) continue; var yb2 = b[1] + uy * d; c.moveTo(x2, yb2 + y0 + 0.1); c.lineTo(x2, yb2 + y1 - 0.1); } g.paint({ stroke: 'rgba(150,158,166,0.35)', lw: 'hair' }); }
    c.beginPath(); c.moveTo(b[0], b[1] + y0); c.lineTo(t[0], t[1] + y0); c.moveTo(b[0], b[1] + y1); c.lineTo(t[0], t[1] + y1); g.paint({ stroke: '#9aa2ab', lw: 'fine' });
  });

  /* ======================= Monument: Cibber's relief on the west face of the pedestal (r4: figures, after the original) ======================= */
  // Left: the City of London as a drooping woman seated on ruins, held up by winged Time, houses burning behind.
  // Right: Charles II in Roman dress on a stepped dais with attendants; a cloud with two allegories above; Envy (a dragon) under the steps.
  var STONE = { top: '#e4ddca', bottom: '#e4ddca', skin: '#e9e3d2', hair: '#d6ceb8', shoes: '#d6ceb8', hat: 'none' };
  S.back({ z: -67, name: 'r3:monument relief', minPx: 6, bbox: [B.COL.cx - 3, B.COL.base, B.COL.cx + 3, B.COL.ped] }, function (g) {
    var cx = B.COL.cx, y = B.COL.base + 2.6, L = '#e9e3d2', D = '#b8af98', E = '#a39a82', i;
    g.rect(cx - 2.4, y + 0.2, 4.8, 5.2, { fill: '#cfc7b2', stroke: E, lw: 'fine' }); g.rect(cx - 2.25, y + 0.35, 4.5, 4.9, { stroke: D, lw: 'hair' });
    // burning houses behind the City, flames licking out of the gables
    g.poly([cx - 2.2, y + 1.4, cx - 2.2, y + 3.3, cx - 1.85, y + 3.8, cx - 1.5, y + 3.3, cx - 1.5, y + 3.6, cx - 1.1, y + 4.1, cx - 0.7, y + 3.6, cx - 0.7, y + 1.4], D);
    if (g.px > 14) { [[-1.85, 3.7], [-1.5, 3.5], [-1.1, 4.0], [-0.75, 3.5]].forEach(function (q, k) { var fx = cx + q[0], fy = y + q[1]; g.poly([fx - 0.15, fy, fx - 0.05, fy + 0.5 + 0.12 * (k % 2), fx + 0.02, fy + 0.22, fx + 0.12, fy + 0.4, fx + 0.15, fy], E); });
      g.dots([cx - 1.95, y + 2.6, cx - 1.6, y + 2.2, cx - 1.25, y + 2.8, cx - 0.95, y + 2.3], 0.08, { fill: '#8f866e' }); }   // empty windows
    // rubble the City sits on
    g.poly([cx - 2.2, y + 0.35, cx - 0.1, y + 0.35, cx - 0.3, y + 0.75, cx - 0.9, y + 0.95, cx - 1.6, y + 0.85, cx - 2.2, y + 1.0], D);
    if (g.px > 10) {
      // winged Time behind her, bending to lift her
      g.poly([cx - 1.45, y + 2.25, cx - 1.7, y + 2.9, cx - 2.1, y + 3.3, cx - 2.0, y + 2.85, cx - 2.15, y + 2.7, cx - 1.95, y + 2.45, cx - 2.05, y + 2.25, cx - 1.6, y + 1.95], { fill: '#d8d0bb', stroke: E, lw: 'hair' });            // Time's wing
      K.person(g, cx - 1.35, y + 0.85, { costume: STONE, pose: 'reach', facing: 1, scale: 0.82, u: 0 });
      // the City: seated, slumped, head down, one arm hanging
      K.person(g, cx - 0.9, y + 0.85, { costume: Object.assign({ garment: 'longcoat', garmentColor: '#e4ddca' }, STONE), pose: 'sit', facing: -1, scale: 0.8, u: 0 });
      // dais steps and the King with three attendants (Liberty, Architecture, Science)
      for (i = 0; i < 3; i++) g.rect(cx + 0.1 + i * 0.25, y + 0.35 + i * 0.22, 2.1 - i * 0.25, 0.22, { fill: '#d8d0bb', stroke: E, lw: 'hair' });
      K.person(g, cx + 1.85, y + 1.01, { costume: Object.assign({ garment: 'longcoat', garmentColor: '#e4ddca' }, STONE), pose: 'point', facing: -1, scale: 0.95, u: 0 });
      [[1.25, 0.79, 0.8], [0.75, 0.57, 0.74], [0.35, 0.35, 0.7]].forEach(function (q, j) { K.person(g, cx + q[0], y + q[1] + 0.0, { costume: STONE, pose: j === 1 ? 'reach' : 'stand', facing: -1, scale: q[2], u: 0 }); });
      // a cloud with two allegories (Peace and Plenty) over the King
      g.path(function (c) { c.moveTo(cx - 0.2, y + 4.1); for (i = 0; i < 6; i++) c.arc(cx + 0.05 + i * 0.4, y + 4.1, 0.24, Math.PI, 0, true); c.lineTo(cx + 2.2, y + 3.95); c.closePath(); }, { fill: L, stroke: E, lw: 'hair' });
      K.person(g, cx + 0.6, y + 4.15, { costume: STONE, pose: 'point', facing: -1, scale: 0.55, u: 0 }); K.person(g, cx + 1.35, y + 4.15, { costume: STONE, pose: 'sit', facing: -1, scale: 0.55, u: 0 });
      // Envy, a dragon, under the steps
      g.path(function (c) { c.moveTo(cx + 0.15, y + 0.42); c.quadraticCurveTo(cx + 0.6, y + 0.85, cx + 1.0, y + 0.45); c.quadraticCurveTo(cx + 1.3, y + 0.3, cx + 1.6, y + 0.5); }, { stroke: E, lw: 'fine' });
    } else {
      g.ellipse(cx - 1.0, y + 1.1, 0.8, 0.3, L); [[0.5, 2.0], [1.0, 2.2], [1.6, 2.4]].forEach(function (f) { g.rect(cx + f[0] - 0.16, y + 0.5, 0.32, f[1] - 0.6, L); });
    }
    if (g.px > 18) g.text('relief by C. G. Cibber, about 1674', cx, y + 0.05, { size: 0.2, fill: '#5a5240', minPx: 4 });
  });
});
