/* BURJ part — city context: lake water, promenade, podium, entry pavilion, boulevard and traffic, mall mass,
   Metro Link, metro viaduct + train, wildlife, aircraft; people outdoors. Geometry from XS.sc_burj. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, M = XS.mat, P = G.P, INK = XS.INK, box = G.box, hash = XS.hash, C = XS.costume, sin = Math.sin;

  /* ---------- bespoke vehicles (kit has none) ---------- */
  G.car = function (g, x, y, dir, col, kind) {            // x = centre, y = road surface. kind: car | taxi | suv | super | van | truck | bus
    var L = kind === 'bus' ? 11 : kind === 'truck' ? 7 : kind === 'van' ? 5.4 : kind === 'suv' ? 4.9 : 4.5, H = kind === 'bus' ? 3.9 : kind === 'truck' ? 3.1 : kind === 'van' ? 2.3 : kind === 'suv' ? 1.8 : kind === 'super' ? 1.15 : 1.45, px = g.px;
    if (px * L < 3) return;
    g.push().translate(x, y).scale(dir, 1);
    if (px < 5) { g.rect(-L / 2, 0.2, L, H - 0.2, col); g.pop(); return; }
    var st = { fill: col, stroke: INK, lw: 'fine' };
    if (kind === 'bus') { g.rrect(-L / 2, 0.35, L, 2.0, 0.25, st); g.rect(-L / 2 + 0.3, 2.35, L - 2.2, 0.9, st); g.rect(L / 2 - 1.8, 2.35, 1.6, 1.2, { fill: '#cfe3ea', stroke: INK, lw: 'hair' }); for (var i = 0; i < 6; i++) g.rect(-L / 2 + 0.7 + i * 1.45, 1.2, 1.1, 0.8, { fill: '#cfe3ea', stroke: INK, lw: 'hair' }); }
    else if (kind === 'truck' || kind === 'van') { g.rrect(-L / 2, 0.45, L * 0.72, H - 0.45, 0.1, { fill: '#f1f1ee', stroke: INK, lw: 'fine' }); g.rrect(L * 0.24, 0.45, L * 0.26, H * 0.62, 0.2, st); g.rect(L * 0.34, 0.45 + H * 0.3, L * 0.13, H * 0.26, { fill: '#cfe3ea', stroke: INK, lw: 'hair' }); }
    else { var hb = kind === 'super' ? 0.55 : 0.75; g.rrect(-L / 2, 0.28, L, hb, 0.22, st); g.poly([-L * 0.3, 0.28 + hb, -L * 0.2, H, L * 0.14, H, L * 0.3, 0.28 + hb], { fill: kind === 'taxi' ? '#c8372d' : col, stroke: INK, lw: 'fine' }); g.poly([-L * 0.25, 0.3 + hb, -L * 0.18, H - 0.1, L * 0.11, H - 0.1, L * 0.24, 0.3 + hb], '#cfe3ea'); if (px > 14) g.line(-L * 0.03, 0.3 + hb, -L * 0.03, H - 0.1, { stroke: INK, lw: 'hair' }); }
    var wr = kind === 'bus' || kind === 'truck' ? 0.5 : 0.34, wx = L * 0.32; g.circle(-wx, wr, wr, { fill: '#22252c', stroke: INK, lw: 'hair' }); g.circle(wx, wr, wr, { fill: '#22252c', stroke: INK, lw: 'hair' }); if (px > 12) { g.circle(-wx, wr, wr * 0.45, '#9aa3a8'); g.circle(wx, wr, wr * 0.45, '#9aa3a8'); }
    if (S.state.night > 0.5) g.circle(L / 2, 0.7, 0.14, '#fff3b0');
    g.pop();
  };
  G.palm = function (g, x, y, h, seed) { K.tree(g, x, y, h, { type: 'palm', seed: seed }); };

  /* ---------- lake (dynamic water) ---------- */
  S.under({ z: 0, name: 'lake', bbox: [-421, -7.2, -69, -5] }, function (g) {
    var x0 = g.visX0(-420), x1 = g.visX1(-70.8); if (x1 <= x0) return;
    K.water(g, x0, x1, G.LAKE, { bottom: G.LAKEBED, amp: 0.06 + 0.1 * S.state.wind, len: 5, speed: 0.6, color: S.state.night > 0.5 ? '#173e4a' : P.lake, bands: 2 });
  });
  S.back({ z: -57, name: 'fountain hardware', bbox: [-346, -7, -70, -5.5], minPx: 3 }, function (g) {
    G.RINGS.forEach(function (r) { g.line(r[0] - r[1] / 2, -6.1, r[0] + r[1] / 2, -6.1, { stroke: '#4d5a60', lwWorld: 0.18, minLw: 0.6 }); for (var x = r[0] - r[1] / 2; x <= r[0] + r[1] / 2; x += 2) g.rect(x - 0.12, -6.1, 0.24, 0.5, '#39444a'); });
    g.line(-345, -6.4, -70, -6.4, { stroke: '#4d5a60', lw: 'fine' });
  });
  G.RINGS = [[-318, 36], [-268, 28], [-207, 60], [-146, 28], [-96, 36]];

  /* ---------- promenade (left) and W2 podium beyond ---------- */
  S.back({ z: -56, name: 'promenade', bbox: [-76, -5.2, -34.5, 20] }, function (g) {
    box(g, -70, G.CON, -35, 7, '#d6cebd'); box(g, -70, 0.2, -35, 7, '#cbc3b0'); g.shade(-70, G.CON, 35, 5, 0.1);
    for (var x = -68; x < -37; x += 4.5) { g.rect(x, G.CON + 0.1, 3.2, 3.6, { fill: '#9fb9c4', stroke: '#6d7a80', lw: 'hair' }); if (g.px > 6) g.line(x + 1.6, G.CON + 0.1, x + 1.6, G.CON + 3.7, { stroke: '#6d7a80', lw: 'hair' }); }
    box(g, -75, 6.6, -35, 7, { fill: '#b9b19c', stroke: INK, lw: 'fine' }); K.railing(g, -72, 7, -35.5, 7, { h: 1.0, color: '#cfe0e6', posts: 1.5 });
    [-66, -57, -47].forEach(function (x, i) { G.palm(g, x, 7, 6 + i, 3 + i); }); g.rect(-63, 7, 9, 0.35, { fill: '#39c0c8', stroke: INK, lw: 'hair' });
    g.rect(-70, G.CON, 35, 0.08, '#e3d9c2'); if (g.px > 5) for (x = -69; x < -35; x += 2.4) g.rect(x, G.CON, 0.5, 0.08, '#b59f7c');
    box(g, -35.3, G.CON, -35, -0.4, { fill: '#cfe3ea', stroke: INK, lw: 'fine' }); K.door(g, -35.4, G.CON + 0.08, 0.2, 2.3, { type: 'open' });
    [-64.5, -52, -42].forEach(function (x, i) { G.palm(g, x, G.CON, 8.5 + (i * 7 % 4), 11 + i); });
    [-60, -46].forEach(function (x) { K.lamp(g, x, G.CON + 4.2, { type: 'street', h: 4.2, on: S.state.night > 0.5 }); });
    K.railing(g, -70.2, G.CON, -69.8, G.CON, { h: 1.05, color: '#8d9aa3' }); K.bench(g, -56, G.CON, 1.8, { back: true, color: 'teak' }); K.bench(g, -44.5, G.CON, 1.8, { back: true, color: 'teak' });
  });
  S.front({ z: 3, name: 'lake rail', bbox: [-71, -5, -69, -3.8], minPx: 4 }, function (g) { g.rect(-70.75, G.CON, 0.08, 1.05, { fill: '#cfe3ea', stroke: INK, lw: 'hair' }); });
  /* boardwalk and far-shore crowd ticks (static 2-tone) */
  S.back({ z: -55, name: 'boardwalk', bbox: [-121, -5.6, -74, -3], minPx: 1.5 }, function (g) {
    g.rect(-120, -5.35, 45, 0.2, { fill: '#b08d60', stroke: INK, lw: 'hair' }); if (g.px > 4) K.railing(g, -120, -5.15, -75, -5.15, { h: 0.9, posts: 3, color: '#6d767d' });
  });
  /* show crowds: the boardwalk and the far shore (engine crowd: real figures as bitmaps, ticks when tiny) */
  S.crowd({ name: 'boardwalk crowd', z: 30, x0: -119, x1: -76, y: -5.15, rows: 2, rowDy: 0.05, rowDx: 0.3, spacing: 0.9, density: 0.75, pose: function (i) { return i % 7 === 0 ? 'photo' : i % 5 === 0 ? 'point' : 'stand'; }, facing: 0, seed: 77,
    costume: ['tourist', 'tourist', 'gulfMan', 'gulfWoman', 'child'], wave: function (t, x, row, S) { return S.actionRunning('fountain') && S.actionTime('fountain') > 84 && S.actionTime('fountain') < 92 ? 1 : 0; } });
  S.crowd({ name: 'far shore crowd', x0: -439, x1: -421, y: -5, rows: 2, rowDy: 0.05, spacing: 0.8, density: 0.7, pose: 'stand', facing: 1, seed: 78, costume: ['tourist', 'gulfMan', 'gulfWoman'] });
  S.back({ z: -56, name: 'far shore palms', bbox: [-441, -5.2, -419, 9], minPx: 1.2 }, function (g) { [-437, -431, -425].forEach(function (x, i) { G.palm(g, x, -5, 9 + i * 1.3, 30 + i); }); });

  /* ---------- entry pavilion, canopy, podium beyond, boulevard furniture ---------- */
  S.back({ z: -56, name: 'podium right', bbox: [69, -0.4, 113, 22] }, function (g) {
    box(g, 82, -0.3, 112, 7, '#d3cbb9'); box(g, 100, -0.3, 112, 7, '#c6beab'); box(g, 82, 6.6, 112, 7, { fill: '#b9b19c', stroke: INK, lw: 'fine' });
    g.rect(84, 7, 16, 0.25, { fill: '#7fae5c', stroke: INK, lw: 'hair' }); [86, 93, 104, 109].forEach(function (x, i) { G.palm(g, x, 7, 8 + (i * 5 % 4), 50 + i); });
    for (var x = 84; x < 111; x += 5.5) g.rect(x, 0.6, 3.6, 4.2, { fill: '#9fb9c4', stroke: '#6d7a80', lw: 'hair' });
    [79.5].forEach(function (x, i) { G.palm(g, x, -0.3, 11 + i, 60 + i); });      // round 4: only the palm clear of the podium (the others ran up through the shop roof)
    g.rect(71, -0.3, 6.6, 0.06, '#77797c'); if (g.px > 4) g.rect(101, -0.3, 5.5, 2.6, { fill: '#cfe3ea', stroke: INK, lw: 'fine', alpha: 0.8 });           // lay-by; air-conditioned bus shelter
  });
  S.back({ z: -45, name: 'pavilion', bbox: [51, 0, 81, 14] }, function (g) {
    g.path(function (c) { c.moveTo(52, 0); c.lineTo(52, 9); c.quadraticCurveTo(61, 15.5, 70, 11); c.lineTo(70, 0); c.closePath(); }, { fill: '#c9dfe7', stroke: INK, lw: 'fine' });
    if (g.px > 3) { var c = g.ctx, i; g.push(); g.clip(function (c) { c.moveTo(52, 0); c.lineTo(52, 9); c.quadraticCurveTo(61, 15.5, 70, 11); c.lineTo(70, 0); c.closePath(); });
      c.beginPath(); for (i = 0; i < 24; i++) { c.moveTo(52 + i * 1.5, 0); c.lineTo(52 + i * 1.5 - 3, 14); c.moveTo(52 + i * 1.5 - 12, 0); c.lineTo(52 + i * 1.5 - 9 + 3, 14); } g.paint({ stroke: '#8fa5ae', lw: 'hair' }); g.pop(); }
    g.rect(52, 0, 18, 0.08, '#cfc6b8');
    K.bar(g, [[66, 6], [80, 6.3]], 0.3, '#7a5c3a'); g.rect(79.2, -0.3, 0.3, 6.4, { fill: '#7a5c3a', stroke: INK, lw: 'hair' });                       // porte-cochère canopy
    if (g.px > 5) { g.circle(66, 1.3, 1.3, { fill: '#b8d2dc', stroke: INK, lw: 'fine' }); g.line(64.7, 1.3, 67.3, 1.3, { stroke: INK, lw: 'hair' }); g.line(66, 0, 66, 2.6, { stroke: INK, lw: 'hair' }); }
  });
  S.front({ z: 1, name: 'pavilion cut', bbox: [51, 0, 71, 14], minPx: 2.5 }, function (g) {
    g.path(function (c) { c.moveTo(52, 9); c.quadraticCurveTo(61, 15.5, 70, 11); }, { stroke: INK, lw: 'cut' }); g.rect(69.85, 2.6, 0.15, 8.4, { fill: '#cfe3ea', stroke: INK, lw: 'fine' });
  });
  /* ---------- mall mass, Metro Link, viaduct and station (all beyond the cut: pale) ---------- */
  S.back({ z: -62, name: 'mall', bbox: [169, -0.4, 561, 29] }, function (g) {
    box(g, 170, -0.3, 560, 28, '#d8cfbd'); box(g, 170, 24, 560, 28, '#cdc4b1'); box(g, 420, -0.3, 560, 21, '#d1c8b5'); g.line(170, 28, 560, 28, { stroke: '#a69c86', lw: 'fine' });
    if (g.px > 1.4) { for (var x = 180; x < 555; x += 14) g.rect(x, 2, 8, 9 + (hash(x, 1) > 0.5 ? 6 : 0), '#c5bca8'); box(g, 250, -0.3, 290, 18, { fill: '#b9cfd6', stroke: '#8d9aa3', lw: 'hair' }); }
    if (g.px > 2.5) [176, 205, 240, 300, 345, 392, 450, 510, 548].forEach(function (x, i) { G.palm(g, x, -0.3, 10 + (i * 3 % 4), 80 + i); });
  });
  S.back({ z: -61, name: 'metro link', bbox: [559, -0.4, 861, 28] }, function (g) {
    for (var x = 575; x < 790; x += 30) g.rect(x - 0.7, -0.3, 1.4, 7.3, { fill: '#cfc8b8', stroke: '#a69c86', lw: 'hair' });
    g.rrect(560, 7, 230, 4, 1.2, { fill: '#dfe4e2', stroke: '#8d9aa3', lw: 'fine' }); g.rect(562, 8.2, 226, 1.7, '#b9cfd6');
    if (g.px > 3) { var r = XS.rand(9); for (var i = 0; i < 30; i++) { var px0 = 564 + r() * 222; g.rect(px0, 8.2, 0.4, 1.2, '#7d8f98'); g.circle(px0 + 0.2, 9.55, 0.17, '#7d8f98'); } }
    for (x = 660; x < 860; x += 24) g.rect(x - 1, -0.3, 2, 10.3, { fill: '#cbc5b6', stroke: '#a69c86', lw: 'hair' });
    g.rect(640, 10, 220, 1.0, { fill: '#c9c3b4', stroke: '#8f8776', lw: 'fine' });
    g.path(function (c) { c.moveTo(775, 11); c.bezierCurveTo(778, 30, 850, 31, 858, 11); c.closePath(); }, { fill: '#d9bf7c', stroke: '#a68c4e', lw: 'fine' });
    g.path(function (c) { c.moveTo(783, 11); c.bezierCurveTo(786, 24, 842, 25, 850, 11); c.closePath(); }, { fill: '#e8dcb6' });
    if (g.px > 3) for (x = 790; x < 846; x += 4) g.rect(x, 11, 2.6, 2.3, { fill: '#b9cfd6', stroke: '#8d9aa3', lw: 'hair' });                // platform screen doors
  });

  /* ---------- traffic on the boulevard ---------- */
  var cars = [], r = XS.rand(5), cols = ['#f1f1ee', '#f1f1ee', '#c7ccd0', '#f1f1ee', '#22252c', '#c7ccd0', '#8c2f2a', '#f1f1ee', '#3d5a80'], kinds = ['car', 'suv', 'car', 'taxi', 'car', 'suv', 'car', 'taxi', 'car', 'van', 'taxi', 'super', 'bus', 'car'];
  for (var i = 0; i < 14; i++) cars.push({ off: r(), v: 8 + r() * 4, dir: i % 2 ? 1 : -1, kind: kinds[i], col: kinds[i] === 'taxi' ? '#efe2c0' : kinds[i] === 'bus' ? '#c8372d' : kinds[i] === 'super' ? '#e8742a' : cols[i % cols.length] });
  /* two lanes: the far lane (eastbound) is drawn behind the arrival taxi and a shade paler; a near-lane car that would
     overlap the taxi on its run in or out drops behind it too, so no car is ever drawn through another */
  function lane(g, t, far) {
    var tx = G.taxiNow ? G.taxiNow(t) : null;
    for (var i = 0; i < cars.length; i++) { var c = cars[i], span = 780, u = XS.loop(t * c.v / span, 1, c.off), x = c.dir > 0 ? 82 + u * span : 862 - u * span; if (x < g.view.x0 - 12 || x > g.view.x1 + 12) continue;
      var behind = c.dir > 0 || (tx !== null && Math.abs(x - tx) < 6.5); if (behind !== far) continue;
      if (far) { g.alpha(0.82); G.car(g, x, -0.3, c.dir, c.col, c.kind); g.alpha(1); } else G.car(g, x, -0.3, c.dir, c.col, c.kind); }
  }
  S.mid({ z: 27, name: 'traffic far lane', bbox: [80, -0.4, 860, 4.5], minPx: 0.9 }, function (g, t) { lane(g, t, true); });
  S.mid({ z: 30, name: 'traffic', bbox: [80, -0.4, 860, 4.5], minPx: 0.9 }, function (g, t) { lane(g, t, false); });
  /* taxi rank at the hotel lay-by: static taxis + limousine (the story taxi is in stories.js) */
  S.mid({ z: 28, name: 'layby cars', bbox: [56, -0.4, 80, 2], minPx: 2 }, function (g) { G.car(g, 61.5, 0, -1, '#1d1f26', 'suv'); /* the drop-off taxi is story S9 (stories2.js) */ });

  /* ---------- metro train: arrives from the right, 15 s dwell, leaves to the left (clipped where the viaduct turns away) ---------- */
  S.mid({ z: 20, name: 'metro train', bbox: [640, 11, 861, 15.5], minPx: 0.9 }, function (g, t) {
    var u = XS.loop(t, 90), s = u * 90, x;               // x = left end of the 85 m train
    if (s < 22) x = 772 + 120 * (1 - XS.ease(s / 22, 'out')); else if (s < 37) x = 772; else if (s < 62) x = 772 - 250 * XS.ease((s - 37) / 25, 'in'); else return;
    g.push(); g.clipRect(640, 10.9, 221, 5);
    for (var k = 0; k < 5; k++) { var cx = x + k * 17.1; g.rrect(cx, 11.35, 16.7, 3.3, 0.5, { fill: '#b9cbd6', stroke: INK, lw: 'fine' }); g.rect(cx + 0.8, 12.9, 15.1, 1.1, '#3c5266'); if (g.px > 5) { g.rect(cx + 3.5, 11.5, 1.4, 2.1, { fill: '#93a9b6', stroke: INK, lw: 'hair' }); g.rect(cx + 11.5, 11.5, 1.4, 2.1, { fill: '#93a9b6', stroke: INK, lw: 'hair' }); } g.rect(cx + 2, 11.05, 2.4, 0.4, '#3a424c'); g.rect(cx + 12, 11.05, 2.4, 0.4, '#3a424c'); }
    g.pop();
  });

  /* ---------- abras on the lake, helicopter, airliner, birds, falcon ---------- */
  function abraX(t, k) { var show = S.actionRunning('fountain'); var u = XS.pingpong(t * 1.2 / 300 + k * 0.5, 1); return -400 + u * 300; }
  [0, 1].forEach(function (k) {
    var fr = S.frame(function (t) { var x = abraX(t, k); return [x, G.LAKE + 0.05 + 0.04 * sin(t * 1.3 + k), 0.015 * sin(t * 0.9 + k)]; }, { bbox: [-410, -6.5, -90, -1] });
    S.mid({ frame: fr, z: 45, name: 'abra' + k, minPx: 1.5 }, function (g) {
      g.path(function (c) { c.moveTo(-3.2, 0.55); c.quadraticCurveTo(-2.6, -0.35, 0, -0.35); c.quadraticCurveTo(2.6, -0.35, 3.3, 0.7); c.lineTo(2.4, 0.3); c.lineTo(-2.5, 0.3); c.closePath(); }, { fill: '#8a5a33', stroke: INK, lw: 'fine' });
      if (g.px > 4) { g.rect(-2.2, 1.9, 4.2, 0.12, { fill: '#e9e2cf', stroke: INK, lw: 'hair' }); [-2.1, -0.1, 1.9].forEach(function (x) { g.line(x, 0.3, x, 1.9, { stroke: INK, lw: 'hair' }); }); }
    });
    for (var i = 0; i < 3; i++) S.person({ frame: fr, at: [-1.4 + i * 1.1, 0.0], pose: i === 1 ? 'photo' : 'sit', facing: i % 2 ? 1 : -1, costume: C.tourist(200 + k * 10 + i), role: 'Abra passenger', note: 'Crossing the lake on an electric abra.', minPx: 4 });
    S.person({ frame: fr, at: [2.3, 0.3], pose: 'stand', facing: -1, costume: C.tourist(230 + k, { top: '#f4f1e8', bottom: '#f4f1e8', hat: 'straw' }), role: 'Boatman', minPx: 4 });
  });
  S.mid({ z: 10, name: 'helicopter', bbox: [-385, 292, -195, 312], minPx: 0.9 }, function (g, t) {
    var x = -290 + 90 * sin(t * 0.05), d = Math.cos(t * 0.05) > 0 ? 1 : -1, y = 300 + 4 * sin(t * 0.21);
    g.push().translate(x, y).scale(d, 1); g.ellipse(0, 0, 2.2, 1.1, { fill: '#e9ecec', stroke: INK, lw: 'hair' }); g.rect(-6, -0.1, 4.2, 0.35, '#e9ecec'); g.line(-6, 0, -6, 1.2, { stroke: INK, lw: 'fine' }); var w = 5.5 * Math.abs(sin(t * 23)); g.line(-w, 1.5, w, 1.5, { stroke: INK, lw: 'fine' }); g.line(0, 1, 0, 1.5, { stroke: INK, lw: 'fine' }); g.pop();
  });
  S.under({ z: -5, name: 'airliner', bbox: false, minPx: 0.8 }, function (g, t) {
    var u = XS.loop(t, 240); if (u > 0.6) return; var x = 860 - u / 0.6 * 1300, y = 800 - u / 0.6 * 100;
    g.rect(x - 4, y, 8, 0.9, '#eef2f3'); g.poly([x - 1, y + 0.4, x + 2.5, y - 2.4, x + 1.2, y + 0.4], '#dfe5e8'); g.poly([x + 3.2, y + 0.8, x + 4.4, y + 2.4, x + 4, y + 0.8], '#dfe5e8');
  });
  S.flock({ kind: 'bird', n: 12, area: [-30, 10, 110, 40], speed: 7, size: 0.5, color: '#6d7480', seed: 4, minPx: 2.5 });
  S.flock({ kind: 'bird', n: 3, area: [-380, 2, -90, 30], speed: 6, size: 1.0, color: '#f4f6f6', seed: 6, minPx: 2 });
  /* the peregrine: perched on the y 750 service ring, swaying with the tip; stoops down the W1 face every 3 minutes (and in the window-cleaning action) */
  G.falcon = function (t) {
    var at = S.actionRunning('wash') ? S.actionTime('wash') - 58 : (t % 180) - 150, sx = G.sway(750, t, S);
    if (at > 0 && at < 9) return [1.4 + 25 * Math.min(1, at / 1.2) + sx, 750 - 60 * at * Math.min(1, at) / (at > 6.5 ? 1 + (at - 6.5) * 3 : 1), 1];
    if (at >= 9 && at < 24) { var u = (at - 9) / 15; return [26.4 * (1 - u) + 1.4 * u, 360 + 390 * u, 2]; }
    return [1.4 + sx, 750.02, 0];
  };
  S.mid({ z: 60, name: 'falcon', bbox: false, minPx: 2 }, function (g, t) {
    var f = G.falcon(t); if (!g.vis(f[0] - 2, f[1] - 2, f[0] + 2, f[1] + 2)) return;
    if (f[2] === 0) { g.ellipse(f[0], f[1] + 0.25, 0.14, 0.26, { fill: '#59616d', stroke: INK, lw: 'hair' }); g.circle(f[0] + 0.03, f[1] + 0.52, 0.09, '#2f3540'); g.rect(f[0] - 0.02, f[1] + 0.02, 0.1, 0.08, '#e3c62f'); }
    else if (f[2] === 1) g.poly([f[0], f[1] - 0.5, f[0] - 0.16, f[1] + 0.3, f[0] + 0.16, f[1] + 0.3], { fill: '#59616d', stroke: INK, lw: 'hair' });
    else K.bird(g, f[0], f[1], 1.0, { phase: t * 3, color: '#59616d' });
  });
  S.person({ critter: 'cat', name: 'Luna', role: 'Resident cat, level 87', note: 'Watches the window cleaners come down past her sill every few months.', at: function (t) { return G.lunaAt ? G.lunaAt(t) : [G.tip(87) - 2.6, G.Y[87] + 0.09]; }, facing: 1, pose: function (t) { var p = G.lunaAt ? G.lunaAt(t) : null; return p && p[0] > G.tip(87) - 1 ? 'reach' : 'stand'; }, critterOpts: { moving: false }, minPx: 6 });

  /* ---------- people outdoors ---------- */
  S.floor('prom', -69, -36.5, G.CON, { label: 'the lake promenade' });
  S.floor('plaza', 53, 69, 0, { label: 'the entry pavilion' });
  S.floor('layby', 70.5, 81, -0.3, { label: 'the hotel drop-off' });
  S.link('plaza', 69, 'layby', 70.5, 'door');
  ['photo', 'point', 'photo', 'lean', 'phone', 'talk'].forEach(function (p, i) { S.poi('prom', -68.5 + i * 2.2, { pose: p, dur: [6, 16], facing: -1, note: 'Waiting for the fountain' }); });
  S.wander({ n: 16, floors: ['prom'], costume: ['tourist', 'tourist', 'child', 'gulfMan', 'gulfWoman', 'commuter'], role: 'Visitor on the promenade', seed: 31, notes: ['Out for an evening stroll by the lake.', 'Looking up, and up, and up.'] });
  S.person({ name: 'Bride', role: 'Bride', note: 'Wedding photographs by the lake before tonight\'s banquet on level 3.', costume: C.gulfWoman(3, { garment: 'dress', garmentColor: '#f7f4ee', hat: 'veil', hatColor: '#f7f4ee' }), at: [-62.2, G.CON], facing: 1, pose: 'stand' });
  S.person({ name: 'Groom', role: 'Groom', costume: C.office(5, { top: '#22252c', bottom: '#22252c' }), at: [-61.4, G.CON], facing: 1, pose: function (t) { return XS.loop(t, 9) < 0.3 ? 'wave' : 'stand'; } });
  S.person({ role: 'Wedding photographer', note: 'Trying to fit 828 m of tower and two people into one frame.', costume: C.tourist(8, { top: '#2b3140' }), at: [-58.6, G.CON], facing: -1, pose: 'crouch+inspect', prop: 'camera' });
  S.person({ role: 'Balloon seller', costume: C.tourist(9, { hat: 'cap' }), at: [-50.5, G.CON], facing: -1, pose: 'stand', prop: 'flag', propColor: '#c8372d' });
  S.wander({ n: 5, floors: ['plaza', 'layby'], costume: ['office', 'tourist', 'gulfMan', 'gulfWoman'], role: 'Hotel guest', seed: 33 });
  S.person({ name: 'Yusuf', role: 'Doorman', note: 'Opens the taxi door before it has quite stopped.', costume: C.office(12, { top: '#2e2f38', bottom: '#2e2f38' }), at: [70.9, -0.3], facing: 1, pose: function (t) { return XS.loop(t, 14) < 0.2 ? 'wave' : 'attention'; } });
  S.person({ role: 'Doorman', costume: C.office(13, { top: '#2e2f38', bottom: '#2e2f38' }), at: [67.6, 0], facing: 1, pose: 'attention' });
  S.person({ role: 'Street sweeper', costume: C.cleaner(15), at: function (t) { return [92 + 8 * sin(t * 0.05), -0.3]; }, facing: function (t) { return Math.cos(t * 0.05) > 0 ? 1 : -1; }, pose: 'sweep' });
  S.floor('bus', 101.5, 106, -0.3, { label: 'the bus shelter' }); S.wander({ n: 3, floors: ['bus'], costume: ['commuter', 'tourist'], role: 'Waiting for the bus', idlePoses: ['stand', 'phone', 'read'], seed: 35 });
  S.floor('metro', 792, 846, 11.0, { label: 'the metro platform' }); S.wander({ n: 6, floors: ['metro'], costume: ['commuter', 'office', 'tourist', 'gulfMan'], role: 'Metro passenger', idlePoses: ['stand', 'phone', 'read'], seed: 36 });
});
