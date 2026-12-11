/* BURJ part — the core above the lift heads (round 2).
   (1) The shuttle shaft (SH.shu) ends at its machine room near L77; above it the 2.8 m band becomes stacked core
       service closets: electrical, telecom, janitor, and a refuse chute that runs L78–L121 (bags drop down it).
   (2) Above L130 the observation, shuttle and local shafts have all ended (G.UPCORE), so the 8.4 m band between the
       service lift and lift bank 2 becomes usable floor: boardrooms, pantries and receptions on the office floors,
       the SKY 148 lounge, The Lounge bar / high tea / terrace bar with its internal stair, and plant on 136–138, 155.
   Slabs here are cut (front); rooms and furniture back; people mid. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, C = XS.costume, F = G.F, CO = G.CO, hash = XS.hash;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  function fy(n) { return Y[n] + 0.09; }

  /* =============================== (1) shuttle band closets L78–129 =============================== */
  var BX0 = G.SH.shu[0] + 0.1, BX1 = G.SH.shu[1] - 0.1, CH0 = 78, CH1 = 121, CHX = BX1 - 0.38;
  G.closet = function (n) { if (G.type(n) === 'mech' || G.type(n) === 'sky') return 'plant'; var h = hash(n, 77); return h < 0.3 ? 'elec' : h < 0.55 ? 'tel' : h < 0.75 ? 'jan' : 'store'; };
  for (var c0 = 78; c0 < 130; c0 += 8) (function (n0) {
    var n1 = Math.min(130, n0 + 8);
    S.back({ z: -25, name: 'closets ' + n0, minPx: 3, bbox: [BX0 - 0.1, Y[n0] - 0.3, BX1 + 0.1, Y[n1]] }, function (g) {
      var n, px = g.px;
      for (n = n0; n < n1; n++) {
        var y = Y[n], top = Y[n + 1] - 0.25, k = G.closet(n);
        g.rect(BX0, y, BX1 - BX0, top - y, k === 'plant' ? '#aab0b3' : '#d5d3cb'); if (px > 5) g.shade(BX0, top - 0.25, BX1 - BX0, 0.25, 0.18);
        if (px < 6) continue;
        if (k === 'elec') { g.rect(BX0 + 0.15, y + 0.3, 0.9, 1.7, st('#b9c0c4')); if (px > 14) { g.rect(BX0 + 0.25, y + 1.4, 0.7, 0.4, '#22252c'); g.text('400 V', BX0 + 0.6, y + 1.1, { size: 0.14, fill: '#c8372d', font: 'mono' }); } g.rect(BX0 + 1.15, y + 0.5, 0.45, 0.8, st('#e3c62f', 'hair')); }
        else if (k === 'tel') { K.rack(g, BX0 + 0.15, y, 0.7, 1.9, { seed: n }); g.line(BX0 + 0.5, y + 1.9, BX0 + 0.5, top, { stroke: '#2f6fb2', lw: 'fine' }); }
        else if (k === 'jan') { g.rect(BX0 + 0.15, y + 0.6, 0.6, 0.3, st('#e9ecec', 'hair')); K.bucket(g, BX0 + 1.0, y); if (px > 12) { g.line(BX0 + 1.4, y, BX0 + 1.55, y + 1.3, { stroke: '#8a6f52', lw: 'fine' }); } }
        else if (k === 'store') { K.shelf(g, BX0 + 0.12, y, 1.1, 1.8, { goods: 'boxes' }); }
        else { F.vpump(g, BX0 + 0.6, y + 0.12, P.cold); }
        if (n >= CH0 && n <= CH1 && k !== 'plant') { g.rect(CHX - 0.3, y + 0.75, 0.32, 0.45, st('#9aa3a9', 'hair')); if (px > 16) g.text('REFUSE', CHX - 0.5, y + 1.32, { size: 0.08, fill: INK, font: 'mono' }); }
      }
      /* the chute: a steel tube running past every closet */
      var ya = Math.max(Y[n0], Y[CH0] - 1.5), yb = Math.min(Y[n1], Y[CH1 + 1]); if (yb > ya) { g.rect(CHX, ya, 0.34, yb - ya, st('#b8c0c4', 'hair')); if (px > 8) g.line(CHX + 0.08, ya, CHX + 0.08, yb, { stroke: '#e9ecec', lw: 'fine' }); }
    });
    S.front({ z: -1, name: 'closet slabs ' + n0, minPx: 3, bbox: [BX0 - 0.2, Y[n0] - 0.4, BX1 + 0.2, Y[n1]] }, function (g) {
      for (var n = n0; n < n1; n++) g.rect(BX0 - 0.1, Y[n] - 0.25, BX1 - BX0 + 0.2, 0.25, { cut: 'concrete', lw: 'fine' });
    });
  })(c0);
  /* refuse bags: one drops every ~40 s from a random floor and falls (free-fall, then slowed by the chute's brakes) */
  S.mid({ z: 20, name: 'refuse bags', minPx: 4, bbox: [CHX - 0.2, Y[CH0] - 6, CHX + 0.6, Y[CH1 + 1]] }, function (g, t) {
    for (var k = 0; k < 2; k++) {
      var cyc = Math.floor((t + k * 21) / 42), u = (t + k * 21) - cyc * 42, n = CH0 + 3 + Math.floor(hash(cyc, 5 + k) * (CH1 - CH0 - 3)), y0 = Y[n] + 1.0;
      var y = y0 - Math.min(0.5 * 9.8 * u * u, 4 + 18 * u); if (u > 30 || y < Y[CH0] - 5) continue;
      g.rrect(CHX + 0.04, y, 0.26, 0.3, 0.08, { fill: k ? '#2b3140' : '#3f6f4a', stroke: INK, lw: 'hair' });
    }
  });
  /* the cleaner who empties the chute hopper doors, and a technician in a riser closet */
  S.person({ name: 'Bayu Santoso', role: 'Floor porter', note: 'Wiping down the refuse-chute hopper door. One chute serves 44 floors of homes and offices.', costume: CO.keeper(3101), at: [BX0 + 1.3, fy(96)], facing: 1, pose: 'scrub' });
  S.person({ name: 'Omar Nasser', role: 'Telecom technician', note: 'Patching fibre in the telecom closet on level 88. Every floor has one, stacked straight up the core.', costume: CO.tech(3102), at: [BX0 + 1.4, fy(88)], facing: -1, pose: 'reach' });

  /* =============================== (2) upper-core rooms L130–155 =============================== */
  var UX0 = G.UPCORE.x0 + 0.1, UX1 = G.UPCORE.x1 - 0.1, UW = UX1 - UX0, n0 = G.UPCORE.n0;
  var KIND = {};
  (function () { var office = ['board', 'pantry', 'recep', 'majlis', 'quiet', 'board', 'it']; for (var n = n0; n <= 155; n++) { var tp = G.type(n); KIND[n] = tp === 'mech' ? 'plant' : n === 148 ? 'sky' : n === 152 ? 'bar' : n === 153 ? 'tea' : n === 154 ? 'tbar' : office[(n * 5 + 3) % office.length]; } })();
  G.upKind = function (n) { return KIND[n]; };
  var BAR_STAIR = { x0: UX0 + 0.4, x1: UX0 + 5.4, cx: UX0 + 6.5, r: 0.85 };   // Lounge: straight stair 152 → 153 (4.8 m over 5 m), spiral 153 → 154
  /* a spiral stair seen in elevation: a centre column, treads fanning round it (near half dark, far half pale), and a
     sinusoidal handrail. Used here and by At.mosphere (z-sky). */
  G.spiral = function (g, cx, y0, y1, r, o) {
    o = o || {}; var px = g.px, rise = 0.19, n = Math.max(4, Math.round((y1 - y0) / rise)), turn = o.turn || 14, i, col = o.color || '#7a5c3a', far = XS.col.shade(col, 0.35);
    var pts = [], pass;
    for (pass = 0; pass < 2; pass++) for (i = 0; i < n; i++) {
      var a = i / turn * XS.TAU, s = Math.sin(a), near = Math.cos(a) > 0; if ((pass === 0) === near) continue;
      var y = y0 + (i + 1) * (y1 - y0) / n, xe = cx + r * s;
      g.rect(Math.min(cx, xe), y - 0.06, Math.max(0.05, Math.abs(xe - cx)), 0.06, { fill: near ? col : far, stroke: px > 14 ? INK : undefined, lw: 'hair' });
    }
    g.rect(cx - 0.07, y0, 0.14, y1 - y0 + 1.0, { fill: o.column || '#59616d', stroke: INK, lw: 'hair' });
    if (px > 6) { for (i = 0; i <= n * 2; i++) { var aa = i / (2 * turn) * XS.TAU; pts.push([cx + r * Math.sin(aa), y0 + 0.95 + i * (y1 - y0) / (2 * n)]); } g.polyline(pts, { stroke: o.rail || '#d6a94a', lw: 'fine' }); }
  };
  /* walker route over a spiral: alternate sides each half turn */
  G.spiralRoute = function (cx, y0, y1, r, exitX) { var p = [], k, nh = Math.max(2, Math.round((y1 - y0) / 1.15)); for (k = 0; k <= nh; k++) p.push([cx + (k % 2 ? r * 0.85 : -r * 0.85), y0 + (y1 - y0) * k / nh]); if (exitX !== undefined) p[p.length - 1][0] = exitX; return p; };
  function room(g, n) {
    var y = Y[n], top = Y[n + 1] - 0.3, k = KIND[n], px = g.px, x0 = UX0, i, wall = { board: '#e6e2d6', pantry: '#e3ebe6', recep: '#ece7dc', majlis: '#d9c7a8', quiet: '#e2e5e8', it: '#c9cdd1', plant: '#b3b8ba', sky: '#3e4352', bar: '#4b3a44', tea: '#e6d9cf', tbar: '#56434c' }[k];
    g.rect(x0, y, UW, top - y, wall); g.rect(x0, y, UW, 0.09, k === 'plant' ? '#7d8a88' : k === 'sky' || k === 'bar' || k === 'tbar' ? '#2b2e36' : '#b9a98d');
    if (px < 3) return;
    g.shade(x0, top - 0.3, UW, 0.3, 0.16); g.shade(UX1 - 0.6, y, 0.6, top - y, 0.12);
    if (px < 5) { g.rect(x0 + 1, y + 0.1, UW - 2, 0.7, XS.col.shade(wall, -0.25)); return; }
    var mx = x0 + UW / 2;
    if (k === 'board') {
      K.table(g, mx - 2.4, y, 4.8, { h: 0.74, color: '#6a4c35' }); for (i = 0; i < 4; i++) K.chair(g, mx - 2.0 + i * 1.3, y, { type: 'office', facing: i < 2 ? 1 : -1, color: '#2b3140' });
      g.rect(x0 + 0.3, y + 1.0, 1.6, 0.95, st('#1d2230')); if (px > 12) K.screen(g, x0 + 0.38, y + 1.08, 1.44, 0.79, { kind: 'graph', seed: n });
      if (px > 10) for (i = 0; i < 3; i++) g.rect(mx - 1.6 + i * 1.4, y + 0.76, 0.3, 0.03, '#f4f1e8');
    } else if (k === 'pantry') {
      F.kitchen(g, x0 + 0.2, y, 3.2, '#e9ecec'); g.rect(x0 + 3.6, y, 0.8, 1.85, st('#d9dcde')); if (px > 10) { g.rect(x0 + 0.5, y + 0.93, 0.35, 0.45, st('#2b3140', 'hair')); g.circle(x0 + 0.68, y + 1.25, 0.05, '#e3c62f'); }
      K.table(g, x0 + 5.0, y, 1.2, { h: 1.05, color: '#d9d2c4' }); K.chair(g, x0 + 5.0, y, { type: 'stool', color: '#59616d' }); K.chair(g, x0 + 6.4, y, { type: 'stool', color: '#59616d' });
    } else if (k === 'recep') {
      g.rrect(mx - 1.2, y, 2.4, 1.05, 0.08, st('#d6c7a8')); g.rect(mx - 1.25, y + 1.0, 2.5, 0.07, '#7a5c3a'); F.plant(g, x0 + 0.5, y, 1.2); F.sofa(g, UX1 - 2.4, y, 1.9, '#5d6b80', -1); F.art(g, x0 + 1.0, y + 1.6, 1.0, 0.8, n);
      if (px > 16) g.text('LEVEL ' + n, mx, y + 2.4, { size: 0.18, fill: '#5c646b', font: 'display', spacing: 0.15 });
    } else if (k === 'majlis') {
      g.rect(x0 + 0.2, y + 0.09, UW - 0.4, 0.05, '#8c2f2a'); g.rect(x0 + 0.3, y + 0.14, 2.6, 0.35, st('#a33a30')); g.rect(x0 + 0.3, y + 0.14, 0.3, 0.8, st('#8c2f2a')); g.rect(UX1 - 2.9, y + 0.14, 2.6, 0.35, st('#a33a30')); g.rect(UX1 - 0.6, y + 0.14, 0.3, 0.8, st('#8c2f2a'));
      K.table(g, mx - 0.5, y, 1.0, { h: 0.35, color: '#6a4c35' }); if (px > 12) { g.poly([mx - 0.1, y + 0.37, mx + 0.1, y + 0.37, mx + 0.06, y + 0.62, mx + 0.13, y + 0.7, mx - 0.03, y + 0.72, mx - 0.06, y + 0.62], st('#d6a94a', 'hair')); }
    } else if (k === 'quiet') {
      F.sofa(g, x0 + 0.4, y, 2.0, '#7d6b5d', 1); F.sofa(g, UX1 - 2.4, y, 2.0, '#7d6b5d', -1); F.lamp(g, mx, y); K.shelf(g, mx - 0.9, y, 0.6, 1.8, { goods: 'books' }); K.shelf(g, mx + 0.4, y, 0.6, 1.8, { goods: 'books' });
    } else if (k === 'it') {
      for (i = 0; i < 5; i++) K.rack(g, x0 + 0.4 + i * 0.9, y, 0.75, 2.0, { seed: n * 7 + i }); g.rect(UX1 - 2.2, y, 1.8, 1.9, st('#d9dcde')); if (px > 10) g.text('UPS', UX1 - 1.3, y + 1.4, { size: 0.2, fill: INK, font: 'mono' });
    } else if (k === 'plant') {
      F.ahu(g, x0 + 0.3, y, 3.4); F.pump(g, x0 + 4.2, y, '#3f8f5a'); F.vpump(g, UX1 - 0.8, y + 0.12, P.chs);
      if (px > 8) { K.pipe(g, [[x0 + 0.3, top - 0.5], [UX1 - 0.2, top - 0.5]], 0.22, { color: P.chs }); K.pipe(g, [[x0 + 0.3, top - 0.85], [UX1 - 0.2, top - 0.85]], 0.22, { color: P.chr }); }
    } else if (k === 'sky') {                 // At the Top SKY, level 148: the guest lounge
      g.rect(x0, y + 0.09, UW, 0.05, '#d6a94a');
      g.rrect(x0 + 0.3, y, 2.0, 1.05, 0.08, st('#1d1f26')); g.rect(x0 + 0.25, y + 1.0, 2.1, 0.06, '#d6a94a'); if (px > 10) { g.rect(x0 + 0.5, y + 1.06, 0.12, 0.3, '#d6a94a'); g.circle(x0 + 1.8, y + 1.15, 0.09, '#8fd0e8'); }
      F.sofa(g, x0 + 3.0, y, 1.8, '#c9b48a', 1); F.sofa(g, UX1 - 2.2, y, 1.8, '#c9b48a', -1); K.table(g, mx + 0.4, y, 0.8, { h: 0.42, color: '#d6a94a' });
      g.rect(x0 + 3.0, y + 1.4, 3.6, 1.3, st('#1d2230')); if (px > 9) { g.rect(x0 + 3.08, y + 1.48, 3.44, 1.14, '#5a98c2'); g.poly([x0 + 3.08, y + 1.48, x0 + 3.9, y + 2.1, x0 + 4.6, y + 1.8, x0 + 5.3, y + 2.4, x0 + 6.52, y + 1.48], '#d9c08a'); g.rect(x0 + 4.85, y + 1.48, 0.06, 1.0, '#e9ecec'); }
      if (px > 14) g.text('SKY · 555 m', x0 + 1.3, y + 2.6, { size: 0.22, fill: '#d6a94a', font: 'display', spacing: 0.2 });
    } else if (k === 'bar') {
      g.rrect(UX1 - 3.6, y, 3.2, 1.1, 0.06, st('#2b1f24')); g.rect(UX1 - 3.65, y + 1.05, 3.3, 0.07, '#d6a94a');
      K.shelf(g, UX1 - 3.4, y + 1.5, 2.8, 1.2, { goods: 'bottles' }); for (i = 0; i < 3; i++) K.chair(g, UX1 - 3.2 + i * 1.0, y, { type: 'stool', color: '#d6a94a' });
      if (px > 10) for (i = 0; i < 4; i++) K.lamp(g, UX1 - 3.3 + i * 0.85, top - 0.6, { type: 'bulb', on: true, drop: 0.4, size: 0.1 });
    } else if (k === 'tea') {                 // the stair hall of The Lounge: arrival from 152, spiral on to 154
      K.stairs(g, BAR_STAIR.x0, Y[n - 1] + 0.09, BAR_STAIR.x1, y + 0.09, { steps: 26, color: '#7a5c3a', rail: true });
      G.spiral(g, BAR_STAIR.cx, y + 0.09, Y[n + 1] + 0.09, BAR_STAIR.r, { color: '#7a5c3a' });
      F.art(g, UX1 - 0.55, y + 1.0, 0.4, 1.2, n); if (px > 10) for (i = 0; i < 3; i++) K.lamp(g, UX0 + 1.0 + i * 1.6, top - 0.5, { type: 'bulb', on: true, drop: 0.3, size: 0.09 });
    } else if (k === 'tbar') {
      F.sofa(g, UX0 + 0.4, y, 1.8, '#8a6f52', 1); K.table(g, UX0 + 2.7, y, 0.6, { h: 0.45, color: '#d6a94a' }); F.sofa(g, UX0 + 3.6, y, 1.6, '#8a6f52', -1); K.table(g, BAR_STAIR.x1 - 0.3, y, 0.6, { h: 1.05, color: '#d6a94a' }); F.plant(g, UX0 + 0.2, y, 1.0);
      if (px > 12) g.text('LEVEL 154 · 584.5 m', UX0 + 2.6, top - 0.6, { size: 0.16, fill: '#d6a94a', font: 'display', spacing: 0.15 });
    }
  }
  for (var n = n0; n <= 155; n++) (function (n) {
    S.back({ z: -24, name: 'upcore ' + n, bbox: [UX0 - 0.1, Y[n] - 5, UX1 + 0.1, Y[n + 1]] }, function (g) { room(g, n); });
    S.front({ z: -1, name: 'upcore slab ' + n, bbox: [UX0 - 0.2, Y[n] - 0.4, UX1 + 0.2, Y[n] + 0.1] }, function (g) {
      var th = G.slab(n), h0 = null, h1;
      if (KIND[n] === 'tea') { h0 = BAR_STAIR.x0 + 0.4; h1 = BAR_STAIR.x1; } else if (KIND[n] === 'tbar') { h0 = BAR_STAIR.cx - BAR_STAIR.r - 0.1; h1 = BAR_STAIR.cx + BAR_STAIR.r + 0.1; }
      if (h0 === null) g.rect(UX0 - 0.1, Y[n] - th, UW + 0.2, th, { cut: 'concrete', lw: 'fine' });
      else { g.rect(UX0 - 0.1, Y[n] - th, h0 - UX0 + 0.1, th, { cut: 'concrete', lw: 'fine' }); g.rect(h1, Y[n] - th, UX1 + 0.1 - h1, th, { cut: 'concrete', lw: 'fine' }); }
    });
  })(n);

  /* people of the upper core */
  var seat = 0;
  for (n = n0; n <= 155; n++) (function (n) {
    var k = KIND[n], y = fy(n), mx = UX0 + UW / 2, s = 3200 + n * 10;
    var P_ = function (o) { o.at = o.at || [mx, y]; S.person(o); };
    if (k === 'board') {
      P_({ role: 'Executive', note: 'Board meeting, level ' + n + '. The quarterly numbers are on the screen.', costume: C.office(s), at: [mx - 2.0, y], facing: 1, pose: 'sit+write' });
      P_({ role: 'Executive', note: 'Listening, not convinced.', costume: C.gulfMan(s + 1), at: [mx + 1.9, y], facing: -1, pose: 'sit+drink' });
      if (hash(n, 3) > 0.4) P_({ role: 'Analyst', note: 'Presenting slide 14 of 31.', costume: C.office(s + 2), at: [UX0 + 2.2, y], facing: -1, pose: 'point' });
    } else if (k === 'pantry') {
      P_({ role: 'Office worker', note: 'Waiting for the coffee machine. At 500 m, water boils at about 98 °C.', costume: C.office(s), at: [UX0 + 0.9, y], facing: -1, pose: 'drink' });
      if (hash(n, 4) > 0.5) P_({ role: 'Office worker', note: 'Lunch from a box, standing at the counter.', costume: C.commuter(s + 1), at: [UX0 + 5.6, y], facing: 1, pose: 'eat' });
    } else if (k === 'recep') {
      P_({ role: 'Receptionist', note: 'Signing in a visitor for a meeting on level ' + n + '.', costume: CO.hstaff(s), at: [mx + 0.2, y], facing: -1, pose: 'sit+type' });
      S.walker({ role: 'Visitor', note: 'Pacing before an interview.', costume: C.office(s + 1), route: [[UX0 + 1.0, y], [UX0 + 3.0, y]], mode: 'pingpong', speed: 0.6, stops: [{ i: 1, dur: 6, pose: 'phone' }] });
    } else if (k === 'majlis') {
      P_({ role: 'Family-office principal', note: 'Receiving guests in the majlis: coffee first, business later.', costume: C.gulfMan(s), at: [UX0 + 1.4, y], facing: 1, pose: 'sit+drink' });
      P_({ role: 'Guest', note: 'Accepting a third cup of qahwa. Shake the cup to say "no more".', costume: C.gulfMan(s + 1), at: [UX1 - 1.6, y], facing: -1, pose: 'sit+drink' });
      S.walker({ role: 'Host\'s assistant', note: 'Going round with cardamom coffee from the dallah: guest first, host last.', costume: CO.hstaff(s + 2), route: [[UX1 - 2.4, y], [mx + 0.8, y], [UX0 + 2.3, y]], mode: 'pingpong', speed: 0.5, stops: [{ i: 0, dur: 7, pose: 'talk' }, { i: 2, dur: 7, pose: 'talk' }], prop: 'cup', minPx: 3 });      // round 4: off the coffee table, serving
    } else if (k === 'quiet') {
      P_({ role: 'Consultant', note: 'Reading in the quiet room, shoes off.', costume: C.office(s), at: [UX0 + 1.2, y], facing: 1, pose: 'sit+read' });
    } else if (k === 'it') {
      P_({ role: 'IT technician', note: 'Swapping a failed disk in rack 3. The UPS hums.', costume: C.technician(s), at: [UX0 + 2.4, y], facing: 1, pose: 'reach' });
    } else if (k === 'plant' && hash(n, 9) > 0.4) {
      P_({ role: 'Plant engineer', note: 'Logging chilled-water temperatures on level ' + n + '.', costume: CO.tech(s), at: [UX0 + 4.0, y], facing: -1, pose: 'write', prop: 'clipboard' });
    } else if (k === 'sky') {
      P_({ name: 'Lina Haddad', role: 'SKY host', note: 'Welcoming guests to level 148 with dates and Arabic coffee.', costume: C.office(s, { top: '#1d1f26', bottom: '#1d1f26', sash: '#d6a94a' }), at: [UX0 + 1.3, y], facing: 1, pose: 'talk' });
      P_({ role: 'SKY guest', note: 'Sinking into the sofa after the ride up to 555 m.', costume: C.tourist(s + 1), at: [UX0 + 3.5, y], facing: 1, pose: 'sit+drink' });
      P_({ role: 'SKY guest', note: 'Watching the live view on the screen, which is less frightening than the real one.', costume: C.gulfWoman(s + 2), at: [UX1 - 1.6, y], facing: -1, pose: 'sit' });
      S.walker({ role: 'SKY server', note: 'Carrying a tray of fresh juice to the sofas.', costume: CO.hstaff(s + 3), carry: 'tray', route: [[UX0 + 2.3, y], [UX1 - 2.6, y]], mode: 'pingpong', speed: 0.8, stops: [{ i: 1, dur: 5, pose: 'carryStand' }, { i: 0, dur: 4, pose: 'carryStand' }] });
    } else if (k === 'bar') {
      P_({ name: 'Ravi Menon', role: 'Bartender, The Lounge', note: 'Shaking a mocktail at 575 m: the highest bar counter he has ever worked.', costume: C.waiter(s), at: [UX1 - 2.0, y], facing: -1, pose: 'stir' });
      P_({ role: 'Lounge guest', note: 'On a bar stool, phone out for the sunset.', costume: C.tourist(s + 1), at: [UX1 - 3.2, y], facing: 1, pose: 'sit+drink' });
      P_({ role: 'Lounge guest', note: 'Toasting an anniversary.', costume: C.gulfWoman(s + 2), at: [UX1 - 2.2 - 1.0, y], facing: 1, pose: 'drink' });
    } else if (k === 'tea') {
      P_({ role: 'Lounge guest', note: 'Photographing the stair hall on level 153 before climbing to the top bar.', costume: C.tourist(s), at: [UX1 - 0.9, y], facing: -1, pose: 'photo' });
    } else if (k === 'tbar') {
      P_({ role: 'Lounge guest', note: 'At the top bar, 584.5 m: the highest occupied floor in the tower.', costume: C.office(s), at: [BAR_STAIR.x1 - 0.6, y], facing: 1, pose: 'drink' });
      P_({ role: 'Lounge guest', note: 'Sunset from the highest sofa in the world.', costume: C.gulfWoman(s + 1), at: [UX0 + 1.2, y], facing: 1, pose: 'sit+drink' });
      P_({ role: 'Lounge guest', note: 'Telling the story of the ride up, again.', costume: C.gulfMan(s + 2), at: [UX0 + 4.4, y], facing: -1, pose: 'sit' });
    }
  })(n);
  /* the Lounge's internal stair: a waiter carrying trays between the levels */
  (function () {
    var a = BAR_STAIR, y2 = fy(152), y3 = fy(153), y4 = fy(154);
    S.walker({ name: 'Grace Achieng', role: 'Lounge waiter', note: 'Running orders up the internal stair between the three Lounge levels.', costume: C.waiter(3290), carry: 'tray',
      route: [[UX1 - 3.8, y2], [a.x0 + 0.1, y2], [a.x1, y3]].concat(G.spiralRoute(a.cx, y3, y4, a.r, a.cx - a.r - 0.3)).concat([[UX0 + 3.0, y4]]),
      mode: 'pingpong', speed: 1.0, stops: [{ i: 0, dur: 8, pose: 'carryStand', note: 'Picking up drinks at the bar on 152.' }, { i: 8, dur: 6, pose: 'carryStand', note: 'Drinks for the top bar on 154.' }] });
  })();
});
