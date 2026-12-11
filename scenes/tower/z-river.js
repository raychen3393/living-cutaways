/* TOWER part: z-river.js — fittings, mechanisms and people of the river front (x -90 … 46.5):
   the Thames (hulk, lighter, wherries, eel boat, gulls, foreshore), Tower Wharf (guns, salute chambers, treadwheel crane, stacks),
   the wharf sluice and its windlass, Traitors' Gate leaves and basin, and the hall of St Thomas's Tower.
   Shared helpers defined here: T.wherry, T.gunBarrel, T.fieldGun, T.boatY. The prisoner's barge is in stories.js. */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, CO = T.cos, clamp = XS.clamp, seq = XS.seq;
  var WH = T.WH, ST = T.ST;

  /* ================= shared helpers ================= */
  T.boatY = function (x, t, lag) { return S.state.T + 0.04 * Math.sin(t * 0.9 + x * 0.7 + (lag || 0)); };
  /* clinker boat in side view, local origin at the waterline amidships; L length, f freeboard, d draught; o.tar, o.strake, o.stern 'transom'|'sharp' */
  T.wherry = function (g, L, o) {
    o = o || {}; var f = o.f || 0.42, d = o.d || 0.3, h = L / 2, hull = o.hull || '#6b4a30', sheer = o.strake || '#8a6a44';
    g.path(function (c) { c.moveTo(-h, f + 0.12); c.quadraticCurveTo(-h + L * 0.1, -d * 0.6, -h + L * 0.3, -d); c.lineTo(h - L * 0.25, -d); c.quadraticCurveTo(h - L * 0.05, -d * 0.4, h + L * 0.04, f + 0.28); c.quadraticCurveTo(0, f - 0.06, -h, f + 0.12); c.closePath(); }, { fill: hull, stroke: P.ink, lw: 'fine' });
    if (g.px * L > 30) { var c = g.ctx, i; c.beginPath(); for (i = 1; i < 4; i++) { var yy = f - i * (f + d) / 4.2; c.moveTo(-h + 0.15 * i, yy + 0.05); c.quadraticCurveTo(0, yy - 0.04, h - 0.1 * i, yy + 0.08); } g.paint({ stroke: XS.col.shade(hull, -0.3), lw: 'hair' }); }
    g.path(function (c) { c.moveTo(-h, f + 0.12); c.quadraticCurveTo(0, f - 0.06, h + L * 0.04, f + 0.28); }, { stroke: sheer, lwWorld: 0.09, minLw: 1 });
    if (g.px > 30) { var k; for (k = -h + 0.5; k < h - 0.3; k += 0.45) g.circle(k, f - 0.04 + 0.0, 0.018, '#c9b48a'); }   // rove heads
  };
  /* bronze or iron gun barrel lying along angle a (0 = muzzle to the right), breech at (x, y) */
  T.gunBarrel = function (g, x, y, len, a, o) {
    o = o || {}; var col = o.color || P.bronze, cal = o.cal || len * 0.055, ink = P.ink;
    g.push(); g.translate(x, y); g.rotate(a || 0);
    g.poly([0, -cal * 1.9, len, -cal * 1.2, len, cal * 1.2, 0, cal * 1.9], { fill: col, stroke: ink, lw: 'fine' });
    g.circle(-cal * 0.9, 0, cal * 0.75, { fill: col, stroke: ink, lw: 'hair' });                                   // cascabel
    if (g.px * len > 25) { [0.08, 0.32, 0.62, 0.96].forEach(function (u) { var w = cal * (1.9 - 0.7 * u) + 0.02; g.rect(len * u - 0.04, -w, 0.08, w * 2, { fill: XS.col.shade(col, 0.2), stroke: ink, lw: 'hair' }); });
      g.rect(len * 0.02, cal * 1.4, len * 0.92, cal * 0.4, { fill: XS.col.shade(col, 0.35), alpha: 0.5 });          // highlight
      if (o.green) g.rect(len * 0.1, -cal * 1.8, len * 0.7, cal * 0.5, { fill: '#6f8a62', alpha: 0.35 }); }
    if (g.px * len > 60) { g.path(function (c) { c.moveTo(len * 0.36, cal * 1.7); c.quadraticCurveTo(len * 0.39, cal * 2.6, len * 0.42, cal * 1.65); c.moveTo(len * 0.46, cal * 1.6); c.quadraticCurveTo(len * 0.49, cal * 2.5, len * 0.52, cal * 1.55); }, { stroke: ink, lw: 'fine' });   // dolphins
      if (o.rose) { g.circle(len * 0.72, 0, cal * 0.42, { fill: XS.col.shade(col, -0.2), stroke: ink, lw: 'hair' }); g.text('HR', len * 0.8, -cal * 0.02, { size: cal * 0.7, align: 'center', baseline: 'middle', fill: XS.col.shade(col, -0.45), minPx: 4 }); } }
    g.pop();
  };
  /* field gun on a two-wheeled carriage with a long trail; x = axle, y = ground; muzzle to the LEFT (towards the river) */
  T.fieldGun = function (g, x, y, o) {
    o = o || {}; var r = o.r || 0.75, len = o.len || 3.4, rc = o.recoil || 0, ax = x + rc, ay = y + r, wood = o.wood || '#7a4e30';
    if (g.px * len < 10) { g.rect(ax - len * 0.6, ay, len, 0.3, P.bronze); g.rect(ax - 0.1, y, 0.2, r * 2, wood); return; }
    g.poly([ax - 0.25, ay + 0.15, ax + 0.3, ay + 0.3, ax + 2.9, y + 0.12, ax + 2.9, y, ax + 2.55, y, ax + 0.2, ay - 0.15], { fill: wood, stroke: P.ink, lw: 'fine' });   // trail
    T.gunBarrel(g, ax + len * 0.32, ay + 0.32, len, PI + (o.elev || 0.03), { color: o.color || P.bronze, cal: o.cal, green: true, rose: o.rose });
    K.wheel(g, ax, ay, r, o.ang || 0, { spokes: 10, color: wood, rim: 0.07, hub: 0.13 });
  };
  function trimArr(a) { return a; }

  /* ================= THE THAMES ================= */
  /* foreshore at the quay foot: mooring posts, broken eel-trap, tide wrack with a dead cat (seen at low water) */
  S.mid({ z: 3, name: 'foreshore posts', bbox: [-14, -6, 0.2, 1.4] }, function (g) {
    [-11.2, -7.6, -3.9].forEach(function (x, i) { var b = T.surf(x); g.rect(x - 0.13, b - 0.4, 0.26, 2.4 + i * 0.4, { fill: P.oakDk, stroke: P.ink, lw: 'fine' }); if (g.px > 12) g.rect(x - 0.13, b + 0.9, 0.26, 0.5, { fill: P.slime, alpha: 0.6 }); });
    var st = S.state; if (st.T < -2.0 && g.px > 10) { var x0 = -9.4, b0 = T.surf(x0); g.path(function (c) { c.moveTo(x0, b0); c.lineTo(x0 + 1.2, b0 + 0.25); c.lineTo(x0 + 1.2, b0 - 0.05); c.closePath(); }, { stroke: '#8a7a52', lw: 'fine' }); for (var k = 0; k < 5; k++) g.line(x0 + k * 0.25, b0 + 0.05 * k, x0 + k * 0.25, b0 - 0.02, { stroke: '#8a7a52', lw: 'hair' });
      g.ellipse(-5.2, T.surf(-5.2) + 0.06, 0.25, 0.07, { fill: '#6d6a60', stroke: P.ink, lw: 'hair' }); g.rect(-6.4, T.surf(-6.4), 1.6, 0.05, '#4a5a3a'); }
  });
  /* the merchant hulk at anchor, a three-quarter view from astern (lying to the tide, along the stream) */
  var hulkF = S.frame(function (t) { return [-57, T.boatY(-57, t), 0.012 * Math.sin(t * 0.5)]; }, { bbox: [-74, -4, -40, 26] });
  S.mid({ frame: hulkF, z: 53, name: 'hulk' }, function (g, t) {   // round 4: z above the barge and its crew, so the barge passes BEYOND the hulk
    var dk = 2.2, hull = '#5a4030';
    // far (bow) end receding to the left, paler; the stern and quarter near us
    g.poly([-13, dk - 0.4, -6, -1.6, 3.5, -1.8, 3.5, dk + 2.6, -4, dk + 1.0, -13, dk + 0.9], { fill: mix(hull, '#cfd6d6', 0.25), stroke: P.ink, lw: 'fine' });
    if (g.px > 6) { var c = g.ctx, i; c.beginPath(); for (i = 1; i < 6; i++) { c.moveTo(-12.6 + i * 0.6, dk - 0.4 - i * 0.55); c.lineTo(3.5, dk + 2.5 - i * 0.75); } g.paint({ stroke: '#3a2a20', lw: 'hair' }); }
    // round 4: a level waist deck (planked, seen a little from above) between the quarter and the bow, so the crew stand on a deck
    g.poly([-12.8, dk + 0.3, -1.0, dk + 0.3, -1.0, dk + 1.0, -12.4, dk + 0.9], { fill: '#a88a62', stroke: P.ink, lw: 'hair' });
    if (g.px > 10) for (var dl = 1; dl < 4; dl++) g.line(-12.5, dk + 0.3 + dl * 0.15, -1.0, dk + 0.3 + dl * 0.175, { stroke: '#7a6040', lw: 'hair' });
    g.poly([3.5, -1.8, 9.5, -1.2, 10.2, dk + 3.4, 3.5, dk + 2.6], { fill: hull, stroke: P.ink, lw: 'obj' });                 // transom
    g.rect(4.2, dk + 0.8, 5.2, 0.9, { fill: '#7a2a24', stroke: P.ink, lw: 'hair' }); if (g.px > 8) { g.rect(5.0, dk + 0.95, 0.7, 0.6, '#d8c890'); g.rect(7.8, dk + 0.95, 0.7, 0.6, '#d8c890'); }
    g.line(6.8, -1.5, 6.9, dk + 3.0, { stroke: '#3a2a20', lwWorld: 0.18, minLw: 1 });                                       // rudder post
    g.rect(-1, dk + 2.2, 6.5, 1.6, { fill: '#6b4a34', stroke: P.ink, lw: 'fine' }); g.rect(-1, dk + 3.8, 6.6, 0.15, P.oakDk);  // stern castle
    // mast 22 m with the yard lowered and the sail furled; shrouds; flag of St George
    K.bar(g, [[-3, dk], [-3.1, dk + 20]], 0.42, '#8a6a44');
    K.bar(g, [[-9, dk + 13], [3, dk + 13.4]], 0.24, '#8a6a44'); g.rrect(-8.4, dk + 12.6, 10.7, 0.55, 0.25, { fill: '#e6dcc0', stroke: P.ink, lw: 'hair' });
    g.rect(-4, dk + 18, 2, 1.3, { fill: '#7a5a3c', stroke: P.ink, lw: 'hair' });   // top
    [[-12, dk + 0.8], [-8, dk + 0.4], [2.6, dk + 2.3], [5, dk + 2.6]].forEach(function (p) { g.line(-3.05, dk + 18, p[0], p[1], { stroke: '#4a3a2a', lw: 'hair' }); });
    if (g.px > 3) { var fw = 2.4 * (0.92 + 0.08 * Math.sin(t * 2)); g.rect(-3.1, dk + 20, fw, 1.4, { fill: '#f4f1e8', stroke: P.ink, lw: 'hair' }); g.rect(-3.1 + fw * 0.4, dk + 20, fw * 0.2, 1.4, '#c0282c'); g.rect(-3.1, dk + 20.55, fw, 0.3, '#c0282c'); }
    // anchor cable running out ahead (to the left, into the stream)
    g.line(-12.5, dk - 0.2, -15.5, -1.0, { stroke: '#5a4a32', lwWorld: 0.12, minLw: 1 });
    // barrels on deck at close zoom
    if (g.px > 10) { K.barrel(g, -6, dk, 0.8); K.barrel(g, -5.1, dk, 0.8); K.barrel(g, -5.55, dk + 0.8, 0.8); K.crate(g, -2.6, dk + 0.5, 0.8, 0.6); }
  });
  /* the near bulwark of the waist, drawn over the sailors' legs */
  S.mid({ frame: hulkF, z: 56, name: 'hulk bulwark' }, function (g) { var dk = 2.2;
    g.poly([-13, dk - 0.15, -1.0, dk - 0.15, -1.0, dk + 0.48, -13, dk + 0.42], { fill: '#5a4030', stroke: P.ink, lw: 'fine' }); g.rect(-13, dk + 0.38, 12.1, 0.1, { fill: '#7a5a3c', stroke: P.ink, lw: 'hair' });
    if (g.px > 8) for (var k = 0; k < 7; k++) g.rect(-12.4 + k * 1.75, dk + 0.02, 0.36, 0.22, { fill: '#2a2018', stroke: P.ink, lw: 'hair' }); });
  (function () {
    var spots = [[-9.5, 2.2, 'haul', 1], [-7.0, 2.2, 'haul', 1], [-4.2, 2.2, 'reach', -1], [0.6, 4.4, 'lookout', 1], [2.3, 4.4, 'talk', -1], [-1.5, 2.2, 'carryStand', 1], [4.3, 4.4, 'lean', -1], [-11.4, 2.2, 'sitGround', 1]];
    spots.forEach(function (s, i) { S.person({ frame: hulkF, z: 54, at: [s[0], s[1] < 3 ? s[1] + 0.55 : 6.15], pose: s[2], facing: s[3], costume: CO.sailor(300 + i), role: i === 3 ? 'Master of the hulk' : 'Sailor', nameSet: 'german', note: i < 2 ? 'Swaying a barrel out of the hold on the yard tackle' : i === 3 ? 'Watching the royal barge go by: something is up at Westminster' : 'At work on deck' }); });
  })();
  /* a ship's boat alongside the hulk, two lightermen passing barrels down */
  var hbF = S.frame(function (t) { return [-41.5, T.boatY(-41.5, t, 1), 0.02 * Math.sin(t * 0.8 + 1)]; }, { bbox: [-46, -2, -37, 3] });
  S.mid({ frame: hbF, z: 54, name: 'hulk boat' }, function (g) { T.wherry(g, 5.2, { hull: '#5d4632', f: 0.5 }); if (g.px > 8) { K.barrel(g, 0.6, 0.15, 0.7, { lying: true }); K.barrel(g, -0.6, 0.15, 0.7, { lying: true }); } });
  S.person({ frame: hbF, z: 55, at: [-1.6, 0.1], pose: 'haul', facing: -1, costume: CO.sailor(320), role: 'Lighterman', note: 'Taking barrels down from the hulk' });
  S.person({ frame: hbF, z: 55, at: [1.7, 0.1], pose: 'reach', facing: -1, costume: CO.sailor(321), role: 'Lighterman', note: 'Stowing the barrels low in the boat' });

  /* four wherries ferrying across the river (in this section a crossing runs along x) */
  [[0, -86, -16, 95, 2, 1], [1, -84, -14, 120, 1, 3], [2, -80, -18, 140, 3, 2], [3, -88, -30, 105, 2, 0]].forEach(function (w) {
    var k = w[0], xa = w[1], xb = w[2], per = w[3], np = w[4], seed = 330 + k * 10;
    function pos(t) { var u = XS.loop(t + k * 37, per), e; if (u < 0.45) { e = XS.smooth(u / 0.45); return [xa + (xb - xa) * e, 1]; } if (u < 0.5) return [xb, 0]; if (u < 0.95) { e = XS.smooth((u - 0.5) / 0.45); return [xb + (xa - xb) * e, -1]; } return [xa, 0]; }
    var F = S.frame(function (t) { var p = pos(t); return [p[0], T.boatY(p[0], t, k), 0.02 * Math.sin(t * 1.1 + k)]; }, { bbox: [-92, -2, -10, 3] });
    var dirOf = function (t) { var p = pos(t), q = pos(t + 0.5); return q[0] >= p[0] ? 1 : -1; };
    S.mid({ frame: F, z: 14 + k, name: 'wherry ' + k }, function (g, t) {
      var d = dirOf(t); g.push(); if (d < 0) g.scale(-1, 1);
      T.wherry(g, 6.5, { hull: k % 2 ? '#6b4a30' : '#5a4636', strake: k === 1 ? '#8a3a2a' : '#8a6a44' });
      var moving = pos(t)[1] !== 0, a = moving ? Math.sin(TAU * t / 2.1 + k) * 0.5 : 0.1;
      [[0.9, 1]].concat(k % 2 ? [[-1.0, 1]] : []).forEach(function (o) { var ox = o[0], oy = 0.62, tipx = ox - 2.2 * Math.cos(0.45) * Math.cos(a), tipy = oy - 1.9 * Math.sin(0.45 + Math.max(0, -a) * 0.3); g.line(ox, oy, tipx, Math.min(tipy, -0.05), { stroke: '#a88a5a', lwWorld: 0.07, minLw: 1 }); g.ellipse(tipx, Math.min(tipy, -0.05), 0.22, 0.06, { fill: '#a88a5a' }); });
      if (g.px > 8 && moving) g.ellipse(-3.8, 0.02, 0.7, 0.05, { fill: '#8a9a7c', alpha: 0.6 });
      g.pop();
    });
    S.person({ frame: F, at: [0.5, 0.25], pose: function (t) { return { pose: pos(t)[1] !== 0 ? 'row' : 'sit', facing: -dirOf(t) }; }, costume: CO.waterman(seed), role: 'Waterman', note: 'Pulling across from the Southwark side; fourpence a fare (approx)' });
    if (k % 2) S.person({ frame: F, at: [-1.4, 0.25], pose: function (t) { return { pose: pos(t)[1] !== 0 ? 'row' : 'sit', facing: -dirOf(t) }; }, costume: CO.waterman(seed + 1), role: 'Waterman' });
    for (var j = 0; j < np; j++) { (function (j) { S.person({ frame: F, at: [-2.2 + j * 0.0 + (j ? 0.6 : 0) + (k % 2 ? 0 : 0.6), 0.25], pose: j === 1 ? 'sit+talk' : 'sit', facing: function (t) { return dirOf(t); }, costume: CO.towns(seed + 5 + j), role: 'Passenger', note: j ? 'Full of the news from Westminster' : 'Crossing the river' }); })(j); }
  });
  /* eel boat with a wicker bow-net, grounding at low water */
  var eelF = S.frame(function (t) { var st = S.state, b = T.surf(-22) + 0.32, y = Math.max(b, T.boatY(-22, t, 5)); return [-22, y, y <= b + 0.01 ? 0.12 : 0.03 * Math.sin(t)]; }, { bbox: [-27, -6.5, -17, 2] });
  S.mid({ frame: eelF, z: 13, name: 'eel boat' }, function (g) {
    T.wherry(g, 4.6, { hull: '#4f4434', f: 0.36 });
    g.path(function (c) { c.moveTo(2.4, 0.4); c.lineTo(3.9, -0.2); c.lineTo(3.9, -0.9); c.lineTo(2.4, -0.4); }, { fill: '#a88a5a', stroke: P.ink, lw: 'hair', alpha: 0.85 });
    if (g.px > 10) for (var i = 0; i < 4; i++) g.line(2.5 + i * 0.4, 0.35 - i * 0.24, 2.5 + i * 0.4, -0.4 - i * 0.12, { stroke: '#6a5032', lw: 'hair' });
    if (g.px > 18) { K.bucket(g, -1.2, 0.3, { color: P.oak }); }
  });
  S.person({ frame: eelF, at: [1.2, 0.25], pose: 'haul', facing: 1, costume: CO.waterman(360, { hat: 'hood', hatColor: '#6a5a3a' }), name: 'Wat Eeles', role: 'Eel-man', note: function () { return S.state.T < -2.2 ? 'Aground on the mud: waiting for the flood' : 'Lifting his wicker bow-net'; } });
  /* mudlark boy on the foreshore, only at low water */
  S.person({ at: function (t) { var x = -10 + 4 * XS.pingpong(t, 46); return [x, T.surf(x)]; }, pose: function (t) { return { pose: XS.loop(t, 9) < 0.5 ? 'crouch+inspect' : 'walk', u: t * 0.7, facing: XS.loop(t, 46) < 0.5 ? 1 : -1 }; }, hidden: function () { return S.state.T > -2.25; }, costume: CO.child(370, { legs: 'bare', barefoot: true, shoes: 'none' }), name: 'Kit', role: 'Mudlark', note: 'Picking nails, rope and coal out of the mud at low water' });
  S.flock({ kind: 'bird', n: 7, area: [-88, 4, 20, 26], speed: 3.5, size: 0.9, color: '#f0ede0', seed: 11, minPx: 3, name: 'gulls' });

  /* ================= TOWER WHARF (beyond the channel; surface y 2.2) ================= */
  var Y = WH.top;
  S.floor('wharf', 0.4, 23.6, Y, { label: 'Tower Wharf' });
  /* static stacks: shot pyramid, barrels, pike staves, anchor, rope, the folded gin, skids with landed gun barrels */
  S.back({ z: -44, name: 'wharf stacks', bbox: [2, 2.1, 24, 5] }, function (g) {
    var i, j, r = 0.09;
    // skids at x 3.2…5.8 with two saker barrels already landed
    g.rect(3.0, Y, 3.0, 0.14, { fill: P.oakDk, stroke: P.ink, lw: 'hair' }); T.gunBarrel(g, 3.4, Y + 0.3, 2.4, 0, { cal: 0.06, green: true }); T.gunBarrel(g, 3.3, Y + 0.62, 2.4, 0, { cal: 0.06 });
    // 30 shot in a pyramid (iron, 14 cm)
    for (j = 0; j < 4; j++) for (i = 0; i < 4 - j; i++) g.circle(12.0 + i * 0.15 + j * 0.075, Y + 0.075 + j * 0.13, 0.075, { fill: P.iron, stroke: P.ink, lw: 'hair' });
    // barrels (14) in two tiers with chalk tally marks
    for (i = 0; i < 6; i++) K.barrel(g, 20.3 + i * 0.62, Y, 0.78, { color: P.oak }); for (i = 0; i < 5; i++) K.barrel(g, 20.6 + i * 0.62, Y + 0.78, 0.78, { color: P.oak });
    if (g.px > 30) for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) g.line(20.45 + i * 0.62 + j * 0.05, Y + 0.3, 20.45 + i * 0.62 + j * 0.05, Y + 0.45, { stroke: '#f0ede0', lw: 'hair' });
    // ash pike staves (9 m long, seen end-on in a pile) and the folded gin lying beside them
    for (i = 0; i < 9; i++) g.circle(16.8 + (i % 4) * 0.09 + ((i / 4) | 0) * 0.04, Y + 0.05 + ((i / 4) | 0) * 0.08, 0.045, { fill: '#c9a46a', stroke: P.ink, lw: 'hair' });
    g.rect(13.2, Y, 2.6, 0.12, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(13.2, Y + 0.12, 2.5, 0.1, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    K.anchor(g, 23.0, Y, 1.4, { rot: 0.25 });
    // coils of rope
    [[18.5, 0.32], [19.1, 0.26]].forEach(function (c) { g.ellipse(c[0], Y + 0.1, c[1], 0.1, { fill: '#b89a6a', stroke: P.ink, lw: 'hair' }); g.ellipse(c[0], Y + 0.2, c[1] * 0.9, 0.08, { fill: '#c9ab78', stroke: P.ink, lw: 'hair' }); });
    // salute chambers' plank and the powder budge-barrel, sponge and ladle rack, linstock in the ground
    g.rect(13.8, Y, 6.4, 0.08, { fill: P.oakDk, stroke: P.ink, lw: 'hair' });
    K.barrel(g, 9.2 - 0.3, Y, 0.62, { color: '#6b4a34' }); g.ellipse(9.2, Y + 0.64, 0.24, 0.05, '#4a3424');
    g.line(11.6, Y, 11.6, Y + 1.9, { stroke: P.oak, lw: 'fine' }); g.line(11.95, Y, 11.95, Y + 1.9, { stroke: P.oak, lw: 'fine' }); g.line(11.4, Y + 1.6, 12.15, Y + 1.6, { stroke: P.oak, lw: 'fine' });
    g.line(11.5, Y + 0.1, 11.7, Y + 2.6, { stroke: '#a88a5a', lw: 'fine' }); g.rect(11.6, Y + 2.5, 0.22, 0.2, '#5a4a3a'); g.line(11.85, Y + 0.1, 12.0, Y + 2.7, { stroke: '#a88a5a', lw: 'fine' }); g.ellipse(12.0, Y + 2.7, 0.12, 0.05, '#7a6a50');
  });
  /* the crane house (static): timber framed, tiled pyramid roof, open on the near side to show the wheel */
  var CR = T.CR = { cx: 8.5, wy: Y + 2.35, wr: 2.1, dr: 0.2, tipY: 11.2, Rh: 12.0, baseY: 8.9, rest: 4.4 };
  S.back({ z: -45, name: 'crane house', bbox: [5.5, 2.1, 11.5, 12.6] }, function (g) {
    g.rect(6, Y, 5, 7.5, '#6b5a44'); if (g.px > 7) K.planks(g, 6, Y, 5, 7.5, { color: '#7a6548', dir: 'v', width: 0.25 }); g.rect(6, Y, 5, 7.5, { fill: '#1c2536', alpha: 0.12 });
    g.rect(6.4, Y + 0.1, 4.2, 5.1, '#3e352c');     // the open side
    [6, 10.8].forEach(function (x) { g.rect(x, Y, 0.22, 7.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); }); g.rect(6, Y + 5.2, 5, 0.25, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(6, Y + 7.3, 5, 0.22, { fill: P.oak, stroke: P.ink, lw: 'fine' });
    T.tileRoof(g, [5.6, Y + 7.5, 11.4, Y + 7.5, 8.5, Y + 10.4], {});
    g.rect(8.4, Y, 0.2, 7.5, { fill: P.oakDk, alpha: 0.6 });      // the central post the house turns on
    g.rect(6, Y, 5, 7.5, { stroke: P.ink, lw: 'fine' });
  });
  /* crane cycle (S5): 98 s, slew in degrees from the river (0) to the landing over the skids */
  var cK = { slew: [[0, 68], [5, 0, 'inOut'], [69, 0], [74, 68, 'inOut'], [98, 68]] };
  function lighterDeck(t) { return T.boatY(-3.3, t, 2) + 0.55; }
  T.crane = function (t) {
    var tc = t + 20 + (S.state.cro || 0), c = XS.loop(tc, 98) * 98, k = Math.floor(tc / 98), net = k % 3 === 2, ld = lighterDeck(t), loadH = net ? 0.9 : 0.4, hy;
    var phi = seq(c, cK.slew) * PI / 180, low = ld + 0.15 + loadH * 0, land = Y + 0.95;
    if (c < 5) hy = CR.rest; else if (c < 34) hy = XS.lerp(CR.rest, low, XS.smooth((c - 5) / 29)); else if (c < 40) hy = low; else if (c < 69) hy = XS.lerp(low, CR.rest, XS.smooth((c - 40) / 29));
    else if (c < 74) hy = CR.rest; else if (c < 83) hy = XS.lerp(CR.rest, land, XS.smooth((c - 74) / 9)); else if (c < 89) hy = land; else hy = XS.lerp(land, CR.rest, XS.smooth((c - 89) / 9));
    var tipX = CR.cx - CR.Rh * Math.cos(phi), loaded = c >= 37 && c < 86;
    return { c: c, phi: phi, tipX: tipX, baseX: CR.cx - 1.6 * Math.cos(phi), hy: hy, loaded: loaded, net: net, ang: (CR.tipY - hy) / CR.dr, ld: ld };
  };
  S.mid({ z: 20, name: 'crane wheel+jib', bbox: [-6, -2, 12, 12] }, function (g, t) {
    var s = T.crane(t), a = s.ang * (CR.dr / CR.wr) * (CR.wr / CR.dr);   // wheel and drum share the axle
    // treadwheel 4.2 m dia, 1.3 m wide: two rims, spokes, the treads between
    K.wheel(g, CR.cx, CR.wy, CR.wr, -s.ang, { spokes: 8, rim: 0.16, hub: 0.25, color: '#8a6a44' });
    if (g.px > 8) { var c = g.ctx, i; c.beginPath(); for (i = 0; i < 28; i++) { var q = -s.ang + i * TAU / 28; c.moveTo(CR.cx + Math.cos(q) * (CR.wr - 0.08), CR.wy + Math.sin(q) * (CR.wr - 0.08)); c.lineTo(CR.cx + Math.cos(q) * (CR.wr - 0.24), CR.wy + Math.sin(q) * (CR.wr - 0.24)); } g.paint({ stroke: '#5a4026', lw: 'fine' }); }
    g.circle(CR.cx, CR.wy, CR.dr + 0.05, { fill: '#c9ab78', stroke: P.ink, lw: 'fine' }); g.circle(CR.cx, CR.wy, CR.dr * 0.5, P.oakDk);
    // brake pole against the rim
    g.line(CR.cx + 1.6, Y + 0.2, CR.cx + CR.wr + 0.12, CR.wy + 0.4, { stroke: P.oak, lwWorld: 0.1, minLw: 1 });
    // jib: from the house top out to the tip; the fall runs from the drum up the jib and down to the hook
    K.bar(g, [[s.baseX, CR.baseY], [s.tipX, CR.tipY]], 0.28, '#8a6a44');
    g.line(s.baseX, CR.baseY + 0.1, CR.cx, CR.baseY - 0.5, { stroke: '#6a5032', lwWorld: 0.14, minLw: 1 });
    g.circle(s.tipX, CR.tipY, 0.2, { fill: P.oakDk, stroke: P.ink, lw: 'hair' });
    g.line(CR.cx, CR.wy + CR.dr, s.baseX, CR.baseY, { stroke: '#b89a6a', lw: 'fine' }); g.line(s.baseX, CR.baseY, s.tipX, CR.tipY, { stroke: '#b89a6a', lw: 'fine' });
    g.line(s.tipX, CR.tipY, s.tipX, s.hy, { stroke: '#b89a6a', lw: 'fine' });
    g.rect(s.tipX - 0.12, s.hy, 0.24, 0.34, { fill: P.iron, stroke: P.ink, lw: 'hair' }); g.arc(s.tipX, s.hy - 0.05, 0.1, PI * 0.2, PI * 1.4, { stroke: P.iron, lw: 'fine' });
    if (s.loaded) {
      if (s.net) { g.line(s.tipX, s.hy - 0.1, s.tipX - 0.6, s.hy - 0.5, { stroke: '#b89a6a', lw: 'hair' }); g.line(s.tipX, s.hy - 0.1, s.tipX + 0.6, s.hy - 0.5, { stroke: '#b89a6a', lw: 'hair' }); for (var b = 0; b < 4; b++) K.barrel(g, s.tipX - 0.65 + (b % 2) * 0.66, s.hy - 1.32 + ((b / 2) | 0) * 0.66, 0.62, { color: P.oak }); g.rrect(s.tipX - 0.75, s.hy - 1.4, 1.5, 1.0, 0.3, { stroke: '#8a7a52', lw: 'hair' }); }
      else { g.line(s.tipX, s.hy - 0.1, s.tipX - 0.8, s.hy - 0.5, { stroke: '#b89a6a', lw: 'hair' }); g.line(s.tipX, s.hy - 0.1, s.tipX + 0.8, s.hy - 0.5, { stroke: '#b89a6a', lw: 'hair' }); T.gunBarrel(g, s.tipX - 1.2, s.hy - 0.55, 2.4, 0, { cal: 0.06, green: true }); }
    }
  });
  /* the lighter under the jib, with the next load */
  var ltF = S.frame(function (t) { return [-3.3, T.boatY(-3.3, t, 2), 0.01 * Math.sin(t * 0.7)]; }, { bbox: [-8, -2, 1.4, 3] });
  S.mid({ frame: ltF, z: 14, name: 'lighter' }, function (g, t) {
    var s = T.crane(t);
    g.path(function (c) { c.moveTo(-2.9, 0.55); c.lineTo(-2.6, -0.45); c.lineTo(2.6, -0.45); c.lineTo(2.9, 0.55); c.closePath(); }, { fill: '#4f3e2e', stroke: P.ink, lw: 'fine' });
    g.rect(-2.9, 0.48, 5.8, 0.1, P.oak);
    var waiting = !(s.c >= 37); if (waiting || s.c > 86) { if (!s.net) T.gunBarrel(g, -1.2, 0.85, 2.4, 0, { cal: 0.06, green: true }); else for (var b = 0; b < 4; b++) K.barrel(g, -0.7 + (b % 2) * 0.66, 0.55 + ((b / 2) | 0) * 0.66, 0.62, { color: P.oak }); }
    if (g.px > 10) { g.line(2.9, 0.5, 3.6, 1.3, { stroke: '#8a7a52', lw: 'fine' }); }   // mooring line to the quay
  });
  S.person({ frame: ltF, z: 16, at: [-2.1, 0.55], pose: function (t) { var c = T.crane(t).c; return { pose: c > 33 && c < 40 ? 'reach' : c < 33 ? 'pointUp' : 'stand', facing: 1 }; }, costume: CO.sailor(380), role: 'Lighterman', note: 'Slinging the next gun barrel for the crane' });
  S.person({ frame: ltF, z: 16, at: [2.0, 0.55], pose: function (t) { var c = T.crane(t).c; return { pose: c > 33 && c < 40 ? 'haul' : 'lean', facing: -1 }; }, costume: CO.sailor(381), role: 'Lighterman' });
  /* the two treaders inside the wheel: they walk on the treads at the bottom; uphill on the side away from the load to hoist */
  [-0.35, 0.35].forEach(function (dx, i) {
    S.person({ at: [CR.cx + dx, CR.wy - CR.wr + 0.22], z: 21, scale: 0.98, pose: function (t) { var s1 = T.crane(t), s2 = T.crane(t + 0.25), v = s2.ang - s1.ang; return Math.abs(v) < 0.01 ? { pose: 'stand', facing: i ? -1 : 1 } : { pose: 'walk', u: s1.ang * CR.wr * 0.5, facing: v > 0 ? 1 : -1 }; }, costume: CO.labourer(390 + i), role: 'Crane treader', note: function (t) { var c = T.crane(t).c; return (c > 40 && c < 69) ? 'Walking the wheel round: a tonne comes up out of the lighter' : (c > 5 && c < 34) ? 'Walking back under the brake to lower away' : 'Resting inside the wheel'; } });
  });
  S.person({ at: [11.6, Y], pose: function (t) { var c = T.crane(t).c; if (c < 5 || (c > 69 && c < 74)) return { pose: 'push', u: t, facing: -1 }; var main = c < 69 ? 'pointUp' : 'point';   // round 4: signals, then watches the load, then calls to the treaders
      var f = T.fidget(t, 1, [{ pose: main, facing: -1 }, { pose: 'lookout', facing: -1 }, { pose: main, facing: -1 }, { pose: 'talk', facing: 1 }], 3.5); f.u = t; return f; }, costume: CO.craft(395, { garment: 'none' }), name: 'Hugh Malyn', role: 'Crane master', note: 'Calling the treaders and swinging the jib with the tail-pole' });
  S.person({ at: function (t) { var c = T.crane(t).c; return [3.0 + (c > 8 && c < 70 ? T.pace(t, 3, 1.6, 24).dx : 0), Y]; }, pose: function (t) { var c = T.crane(t).c; if (c > 80 && c < 90) return { pose: 'haul', facing: 1 };
      if (c > 8 && c < 70) { var q = T.pace(t, 3, 1.6, 24); if (q.walk) return { pose: 'walk', u: t * 1.8, facing: q.dir }; } return T.fidget(t, 3, [{ pose: 'stand', facing: 1 }, { pose: 'talk', facing: 1 }, { pose: 'lean', facing: -1 }, { pose: 'pointUp', facing: -1 }], 5); }, costume: CO.labourer(396), role: 'Wharf porter', note: 'Guiding the barrel down onto the skids' });
  S.person({ at: [6.2, Y], pose: function (t) { var c = T.crane(t).c; if (c > 80 && c < 90) return { pose: 'lever', facing: -1 }; return T.fidget(t, 6, [{ pose: 'lean', facing: -1 }, { pose: 'listen', facing: -1 }, { pose: 'drink', facing: 1 }, { pose: 'stand', facing: 1 }], 6); }, costume: CO.labourer(397), role: 'Wharf porter', note: 'Ready with a handspike to roll the barrel along the skids' });

  /* ================= GUNS AND SALUTE CHAMBERS (fired by action "salute", A3) ================= */
  T.SAL = { x0: 14.2, dx: 0.5, n: 12, t0: 6, gap: 2, guns: [[12, 'saker1'], [20, 'saker2'], [28, 'demi']] };
  T.salAge = function (i) { var a = S.actionRunning('salute') ? S.actionTime('salute') : -1; if (a < 0) return -1; return a - (T.SAL.t0 + i * T.SAL.gap); };
  T.gunAge = function (k) { var a = S.actionRunning('salute') ? S.actionTime('salute') : -1; if (a < 0) return -1; return a - T.SAL.guns[k][0]; };
  var GUNS = [{ x: 3.4, len: 3.4, r: 0.75, k: 2, name: 'demi-cannon', rose: true }, { x: 19.0, len: 2.4, r: 0.62, k: 0, name: 'saker' }, { x: 22.6, len: 2.4, r: 0.62, k: 1, name: 'saker' }];
  function recoil(age) { if (age < 0) return 0; if (age < 0.12) return 1.2 * age / 0.12; if (age < 4) return 1.2; if (age < 10) return 1.2 * (1 - XS.smooth((age - 4) / 6)); return 0; }
  S.mid({ z: 30, name: 'wharf guns', bbox: [-1, 2, 25, 4.5] }, function (g) {
    // culverin and port-piece further back (static in effect)
    T.fieldGun(g, 9.6, Y, { len: 4.2, r: 0.75, cal: 0.05, wood: '#6a4430' });
    // the wrought-iron port-piece on its timber bed, with its mug-shaped chambers stacked beside it
    g.rect(15.2, Y, 2.4, 0.35, { fill: '#6a4430', stroke: P.ink, lw: 'fine' }); T.gunBarrel(g, 17.6, Y + 0.55, 2.2, PI, { color: P.iron, cal: 0.07 });
    if (g.px > 12) for (var i = 0; i < 3; i++) g.rrect(15.3 + i * 0.32, Y + 0.35, 0.26, 0.42, 0.05, { fill: P.iron, stroke: P.ink, lw: 'hair' });
    GUNS.forEach(function (G) { var age = T.gunAge(G.k), rc = recoil(age); T.fieldGun(g, G.x, Y, { len: G.len, r: G.r, recoil: rc, ang: -rc / G.r, rose: G.rose, cal: G.len > 3 ? 0.07 : 0.055 }); });
    // salute chambers: 12 iron pots stood upright, touch-holes up; each hops 5 cm when fired
    for (var j = 0; j < T.SAL.n; j++) { var a = T.salAge(j), hop = a > 0 && a < 0.25 ? 0.05 * Math.sin(a / 0.25 * PI) : 0, x = T.SAL.x0 + j * T.SAL.dx;
      g.rrect(x - 0.1, Y + 0.08 + hop, 0.2, 0.45, 0.04, { fill: a > 0 && a < 25 ? '#2c3036' : P.iron, stroke: P.ink, lw: 'hair' }); g.rect(x - 0.12, Y + 0.5 + hop, 0.24, 0.05, { fill: P.iron, stroke: P.ink, lw: 'hair' }); }
  });
  /* flash, flame and white powder smoke for every shot; smoke balls swell to 3 m and drift right with the wind */
  S.fx({ z: 10, name: 'salute smoke', bbox: [-6, 2, 70, 22] }, function (g) {
    if (!S.actionRunning('salute')) return; var w = S.state.wind, i;
    function shot(x, y, age, big, dir, seed) {
      if (age < 0 || age > 14) return;
      // muzzle flash: a white-yellow star with an orange tongue, held for a quarter second so it reads at any zoom
      if (age < 0.25) { var f = 1 - age / 0.25, fx = x + (dir || 0) * 0.3;
        g.circle(fx, y + 0.05, (0.35 + 0.25 * big) * f + 0.1, { fill: '#ffe9a8', alpha: 0.95 });
        if (dir) g.poly([x, y + 0.25, x + dir * 3.2 * big * (0.6 + f * 0.4), y + 0.55, x + dir * 2.2 * big, y + 0.1, x + dir * 3.0 * big * (0.6 + f * 0.4), y - 0.2, x, y - 0.15], { fill: P.fire, alpha: 0.9 * f });
        else g.poly([x - 0.2, y, x - 0.05, y + 1.3 * big * f + 0.3, x + 0.08, y + 0.6, x + 0.2, y + 1.1 * f + 0.2, x + 0.22, y], { fill: P.fire, alpha: 0.9 });
        if (g.px > 10) for (var q = 0; q < 6; q++) { var an = q * 1.05 + 0.3; g.line(fx, y + 0.05, fx + Math.cos(an) * 0.7 * big * f, y + 0.05 + Math.sin(an) * 0.7 * big * f, { stroke: '#fff6c0', lw: 'fine', alpha: f }); } }
      // the smoke: a low bank that rolls out from the muzzle, rises a little, drifts downwind and thins
      var grow = clamp(age / 1.6, 0, 1), r = (0.5 + 1.0 * grow) * big * (1 + age * 0.04), fade = clamp(1 - (age - 2) / 10, 0, 1);
      T.puff(g, x + (dir || 0) * Math.min(age, 0.5) * 2.0 * big + w * 1.3 * age, y + 0.3 + age * 0.22, r, 0.8 * fade, seed);
      if (age > 1.2) T.puff(g, x + (dir || 0) * 0.9 * big + w * age * 1.45 + 0.8, y + 0.9 + age * 0.3, r * 0.7, 0.55 * fade, seed + 7);
    }
    for (i = 0; i < T.SAL.n; i++) shot(T.SAL.x0 + i * T.SAL.dx, Y + 0.6, T.salAge(i), 0.8, 0, i + 1);
    GUNS.forEach(function (G) { shot(G.x - G.len * 0.68 + recoil(T.gunAge(G.k)), Y + G.r + 0.3, T.gunAge(G.k), G.len > 3 ? 1.6 : 1.2, -1, 20 + G.k); });
    // a pressure ripple fanning across the water under the muzzles
    GUNS.forEach(function (G) { var a = T.gunAge(G.k); if (a > 0 && a < 1.2) g.ellipse(G.x - 6 - a * 5, S.state.T + 0.02, 2 + a * 6, 0.08, { stroke: '#dfe8dc', lw: 'fine', alpha: 1 - a / 1.2 }); });
  });
  /* gun crews: master gunner walks the line with the linstock during the salute; otherwise drill, idle, cleaning */
  S.person({ at: function () { var a = S.actionRunning('salute') ? S.actionTime('salute') : -1; if (a > 5 && a < 30) return [T.SAL.x0 - 0.5 + clamp((a - 6) / 22, 0, 1) * 5.6, Y]; return [13.2, Y]; },
    pose: function () { var a = S.actionRunning('salute') ? S.actionTime('salute') : -1; if (a < 0) return { pose: 'inspect', facing: -1, prop: 'staff' }; if (a < 6) return { pose: 'pointUp', facing: 1, prop: 'staff' }; if (a < 30) return { pose: XS.loop(a - 6, 2) < 0.3 ? 'reach' : 'sneak', u: a * 0.25, facing: 1, prop: 'staff' }; return { pose: 'stand', facing: -1, prop: 'staff' }; },
    costume: CO.gunner(400, { sash: '#c0282c', hat: 'tudor' }), name: 'Christopher Morris', role: 'Master gunner (the name is that of a real Tudor master gunner; his presence today is invented)', note: function () { return S.actionRunning('salute') ? 'Touching off the chambers one by one with his linstock' : 'Checking the elevation of the demi-cannon with his quadrant'; } });
  [[1.6, 'sweep', 1, 'Sponging out the demi-cannon'], [4.8, 'lever', -1, 'Running the gun forward with a handspike'], [17.8, 'inspect', -1, 'Priming the saker'], [21.2, 'stand', -1, 'Waiting for orders'], [24.0, 'sweep', -1, 'Sponging the second saker']].forEach(function (s, i) {
    S.person({ at: [s[0], Y], pose: function () { var a = S.actionRunning('salute') ? S.actionTime('salute') : -1; return a > 4 && a < 30 ? { pose: i === 4 ? 'stand' : 'cheer', facing: s[2], prop: undefined } : { pose: s[1], facing: s[2], prop: s[1] === 'sweep' ? 'rammer' : undefined }; }, costume: CO.gunner(410 + i), role: 'Gunner', note: s[3] });
  });
  S.person({ at: [12.6, Y], pose: function () { var a = S.actionRunning('salute') ? S.actionTime('salute') : -1; return a > 5 && a < 30 ? 'crouch' : 'stand'; }, costume: CO.child(420), role: 'Gunner\'s boy', note: function () { return S.actionRunning('salute') ? 'Covering his ears' : 'Fetching match for the linstocks'; } });
  S.person({ at: [22.5, Y], pose: 'write', facing: -1, costume: CO.clerk(421), name: 'John Wynter', role: 'Clerk of the Ordnance', note: 'Notching a tally stick for every barrel landed' });
  S.person({ at: [0.9, Y], pose: 'guard', facing: -1, costume: CO.soldier(422), role: 'Sentry', note: 'Watching the river' });
  S.person({ at: [15.4, Y], pose: 'talk', facing: 1, costume: CO.woman(424, { garmentColor: '#8a5a3a' }), carry: 'basket', role: 'Fishwife', note: 'Selling dabs and smelts to the gunners' });
  S.person({ at: [16.2, Y], critter: 'dog', facing: -1, pose: 'stand', name: 'Bowser', role: 'Wharf dog', note: 'Hoping for a smelt' });
  S.wander({ n: 1, floors: ['wharf'], costume: function (i) { return i < 4 ? CO.labourer(430 + i) : CO.craft(434 + i); }, role: function (i) { return i < 4 ? 'Wharf porter' : 'Carpenter'; }, carry: undefined, seed: 43, notes: ['Carrying a coil of rope to the crane', 'Moving barrels for the ordnance', 'On the way to the gun park'] });
  S.poi('wharf', 18.4, { pose: 'haul', dur: [4, 8], note: 'Stacking barrels' }); S.poi('wharf', 13.6, { pose: 'hammer', dur: [5, 9], note: 'Mending the gin with a mallet' }); S.poi('wharf', 5.2, { pose: 'inspect', dur: [3, 6], note: 'Looking over the landed barrels' });

  /* ================= THE SLUICE: gate in grooves and its windlass on a timber gallows ================= */
  S.mid({ z: 25, name: 'sluice gate + gallows', bbox: [0.6, -3.6, 3.6, 5.2] }, function (g, t) {
    var st = S.state, y0 = WH.sill + 4.0 * st.gate, ang = st.gate * 4.2 * TAU;
    // the gate (seen edge-on): tarred oak planks, iron straps, the draining wicket near the foot
    g.rect(1.82, y0, 0.36, 4.0, { fill: '#3a3028', stroke: P.ink, lw: 'fine' }); if (g.px > 12) { for (var k = 0.5; k < 4; k += 0.9) g.rect(1.8, y0 + k, 0.4, 0.07, P.iron); g.rect(1.8, y0 + 0.3, 0.4, 0.5, { fill: '#5a4a3a', stroke: P.ink, lw: 'hair' }); }
    // grooves in the channel walls (beyond) and the gallows: two posts, a head-beam at 4.6, the barrel at 3.6
    g.rect(1.6, WH.top, 0.3, 2.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(2.3, WH.top, 0.3, 2.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(1.4, WH.beam - 0.15, 1.4, 0.3, { fill: P.oak, stroke: P.ink, lw: 'fine' });
    K.winch(g, 2.1, WH.wl, 0.15, ang, { color: P.oak });
    for (var h = 0; h < 4; h++) { var q = ang + h * PI / 2; g.line(2.1, WH.wl, 2.1 + Math.cos(q) * 0.75, WH.wl + Math.sin(q) * 0.75, { stroke: '#a88a5a', lwWorld: 0.06, minLw: 1 }); }
    g.line(2.0, WH.wl - 0.15, 2.0, y0 + 4.0, { stroke: P.iron, lw: g.px > 20 ? 'fine' : 'hair', dash: g.px > 30 ? [3, 1.5] : null });
    if (g.px > 14) { g.circle(2.38, WH.wl + 0.25, 0.08, { fill: P.iron, stroke: P.ink, lw: 'hair' }); g.line(2.38, WH.wl + 0.25, 2.24, WH.wl + 0.12, { stroke: P.iron, lw: 'fine' }); }  // pawl
    // lantern bracket under the bridge
    if (g.px > 10) { g.line(3.6, 1.6, 3.6, 1.2, { stroke: P.iron, lw: 'fine' }); K.lamp(g, 3.6, 1.0, { type: 'lantern', on: T.lit(), size: 0.25 }); }
  });
  S.person({ at: [1.05, Y], pose: function () { var st = S.state; return { pose: st.gate > 0.02 && st.gate < 0.98 ? 'turn' : 'lean', facing: 1 }; }, costume: CO.labourer(440, { hat: 'tudor', hatColor: '#4a3a2a' }), name: 'Robert Sluys', role: 'Keeper of the sluice', note: function () { var st = S.state; return st.gate > 0.02 && st.gate < 0.98 ? 'Heaving the windlass round a quarter turn at a time' : st.gate > 0.5 ? 'Gate up: the tide runs through the tunnel into the moat' : 'Gate down: holding the moat full while the river falls'; } });
  S.person({ at: [3.2, Y], pose: function () { var st = S.state; return { pose: st.gate > 0.02 && st.gate < 0.98 ? 'turn' : 'sitGround', facing: -1 }; }, costume: CO.child(441), role: 'The sluice keeper\'s boy', note: 'Working the other handspike' });

  /* round 3: tide-gauge staff on the river face of the wharf (feet painted on, the waterline reads against it) and, while
     "Turn the tide" runs, a large readout of the tide in a corner of the screen */
  S.mid({ z: 19, name: 'tide gauge', bbox: [-0.6, -4.2, 0.9, 2.3], minPx: 5 }, function (g) {
    var st = S.state, x = -0.35, i;
    g.rect(x, -4.0, 0.22, 6.1, { fill: '#efe7d2', stroke: P.ink, lw: 'fine' });
    for (i = 0; i <= 12; i++) { var y = -4.0 + i * 0.5; g.rect(x, y - 0.03, i % 2 ? 0.1 : 0.22, 0.06, i % 2 ? '#3a3a40' : '#b03a1e'); if (i % 2 === 0 && g.px > 18) g.text(String((y).toFixed(0)), x - 0.12, y, { size: 0.18, align: 'right', baseline: 'middle', fill: P.ink, minPx: 5 }); }
    g.line(x - 0.25, st.T, x + 0.45, st.T, { stroke: '#e8f0e0', lw: 'obj' });
    if (S.actionRunning('tide') && g.px > 8) g.text((st.T >= 0 ? '+' : '') + st.T.toFixed(2) + ' m', x - 0.3, st.T + 0.3, { size: 0.32, align: 'right', fill: '#b03a1e', weight: 700, minPx: 5, halo: true });
  });
  S.overlay({ labels: false }, function (c, W, H, S) {
    if (!S.actionRunning('tide')) return; var st = S.state, hr = st.tp / 300 * 12.4, rise = T.rising();
    var w = 340, h = 104, x = W - w - 16, y = 16;
    c.fillStyle = 'rgba(243,236,216,0.94)'; c.fillRect(x, y, w, h); c.strokeStyle = '#1c2536'; c.lineWidth = 1; c.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    c.fillStyle = '#1c2536'; c.font = '600 13px sans-serif'; c.fillText('Tide: one whole tide in about a minute', x + 12, y + 22);
    c.font = '700 22px sans-serif'; c.fillStyle = '#b03a1e'; c.fillText((rise ? 'Rising ' : 'Falling ') + (st.T >= 0 ? '+' : '') + st.T.toFixed(2) + ' m', x + 12, y + 50);
    c.font = '12px sans-serif'; c.fillStyle = '#1c2536'; c.fillText(hr.toFixed(1) + ' h after high water · basin ' + st.B.toFixed(2) + ' m', x + 12, y + 74); c.fillText(st.gate > 0.5 ? 'Sluice up: the basin follows the river' : 'Sluice down: the basin is held above the falling river', x + 12, y + 92);
  });
  /* ================= TRAITORS' GATE leaves and the basin ================= */
  /* Traitors' Gate leaves (round 3: they read backwards before). OPEN (tg 0): each leaf swung ~85 deg inward against the
     far jamb, face-on but BEYOND the plane: drawn in the faded backdrop tone, hairline, behind the barge (z 6 < 22).
     SHUT (tg 1): the leaf on the cut plane is drawn as a heavy cut oak section with iron straps, the far leaf receding
     obliquely through the arch in the faded tone, and the iron locking bar across. */
  S.mid({ z: 6, name: "traitors' gate leaf", bbox: [30.8, -3.4, 36, 3.6] }, function (g) {
    var st = S.state, k = st.tg, th = (1 - k) * 85 * PI / 180, w = 3.2 * Math.sin(th), x0 = 32.3, y0 = -3.0, h = 6.0, i, c = g.ctx;
    var far = T.fade('#5a4026', 0.5), farInk = T.fade(P.ink, 0.55);
    if (w > 0.25) {   // swung leaf seen face-on, set back against the far wall
      g.push(); g.alpha(Math.min(1, w / 1.2) * 0.9);
      g.rect(x0 + 0.1, y0, w, h, { fill: T.fade('#5a4026', 0.7), alpha: 0.18 });
      c.beginPath(); for (i = 0; i <= 13; i++) { var y = y0 + i * h / 13; c.moveTo(x0 + 0.1, y); c.lineTo(x0 + 0.1 + w, y); } for (i = 0; i <= 7; i++) { var x = x0 + 0.1 + i * w / 7; c.moveTo(x, y0); c.lineTo(x, y0 + h); }
      g.paint({ stroke: far, lwWorld: 0.07, minLw: 0.6 });
      g.rect(x0 + 0.1, y0, w, h, { stroke: farInk, lw: 'hair' });
      g.pop();
    }
    if (k > 0.05) {   // shut: far leaf receding through the arch (oblique), then the cut leaf and the bar
      g.push(); g.alpha(Math.min(1, k * 1.4));
      var d = 1.5 * k, sk = 0.35 * k;   // apparent depth and rise of the receding leaf
      c.beginPath(); for (i = 0; i <= 13; i++) { var yy = y0 + i * h / 13; c.moveTo(x0, yy); c.lineTo(x0 - d, yy + sk); } for (i = 1; i <= 5; i++) { var u = i / 5; c.moveTo(x0 - d * u, y0 + sk * u); c.lineTo(x0 - d * u, y0 + h + sk * u); }
      g.paint({ stroke: far, lwWorld: 0.06, minLw: 0.6 });
      g.poly([x0, y0, x0 - d, y0 + sk, x0 - d, y0 + h + sk, x0, y0 + h], { stroke: farInk, lw: 'hair' });
      g.rect(x0 - 0.13, y0, 0.26, h, { cut: 'twOak', stroke: P.ink, lw: 'obj' });
      if (g.px > 8) for (i = 0; i < 4; i++) g.rect(x0 - 0.17, y0 + 0.6 + i * 1.55, 0.34, 0.12, { fill: P.iron, stroke: P.ink, lw: 'hair' });
      if (k > 0.8) { g.rect(x0 - 0.9, y0 + 3.3, 1.8, 0.14, { fill: P.iron, stroke: P.ink, lw: 'fine' }); g.rect(x0 - 0.95, y0 + 3.15, 0.12, 0.44, { fill: P.iron, stroke: P.ink, lw: 'hair' }); g.rect(x0 + 0.83, y0 + 3.15, 0.12, 0.44, { fill: P.iron, stroke: P.ink, lw: 'hair' }); }
      g.pop();
    }
    g.rect(x0 - 0.15, Math.min(S.state.hi, 3), 0.3 + Math.max(0, w), -0.12, { fill: '#2b3a2e', alpha: 0.3 });
  });
  /* ripple caustics on the hall floor's underside: 7 moving pale lozenges */
  S.fx({ z: 2, name: 'basin caustics', bbox: [33.6, 3, 44, 6.4], minPx: 5 }, function (g, t) {
    var k = S.actionRunning('prisoner') ? 0.32 : 0.18, i; for (i = 0; i < 7; i++) { var x = 34.5 + ((i * 1.53 + t * 0.25 * (i % 2 ? 1 : -0.7)) % 9.2 + 9.2) % 9.2, y = 5.4 + (i % 3) * 0.35; g.ellipse(x, y, 0.45, 0.08, { fill: '#e8f0d8', alpha: k * (0.6 + 0.4 * Math.sin(t * 1.3 + i)) }); }
  });
  /* skiff tied at x 35, rope handrail, cresset, boat-hook rack; fish and a rat */
  var skF = S.frame(function (t) { var B = S.state.B; return [35.4, B + 0.03 * Math.sin(t * 0.8), 0.015 * Math.sin(t * 0.6)]; }, { bbox: [33, -4, 38, 3] });
  T.skiffAway = function () { var s = S.state.s1; return s > T.S1.wait - 4 && s < T.S1.out + 6; };   // the waterman takes the skiff out to the wharf stairs while the barge uses the basin
  S.mid({ frame: skF, z: 8, name: 'basin skiff' }, function (g) { if (T.skiffAway()) return; T.wherry(g, 3.6, { hull: '#5d4632', f: 0.35, d: 0.25 }); });
  S.person({ frame: skF, at: [-0.2, 0.2], pose: 'sit', facing: 1, costume: CO.waterman(450), hidden: function () { return T.skiffAway(); }, name: 'Simon Bowyer', role: 'Tower waterman', note: 'Keeps the skiff that runs errands to the wharf stairs' });
  S.mid({ z: 7, name: 'basin fittings', bbox: [33.5, -4, 46.6, 3.5], minPx: 6 }, function (g, t) {
    var st = S.state;
    // rope handrail on iron stanchions up the steps
    var pts = [], i; for (i = 0; i <= 6; i++) { var x = 38.2 + i * 1.35, y = -3.4 + (x - 37.5) * (5.8 / 9) + 1.0; pts.push([x, y]); g.line(x, y - 1.0, x, y, { stroke: P.iron, lw: 'fine' }); } g.polyline(pts, { stroke: '#b89a6a', lw: 'fine' });
    // iron cresset on the north pier, lit at dusk
    g.polyline([[44.0, 2.2], [43.55, 2.5], [43.55, 2.75]], { stroke: P.iron, lw: 'fine' }); if (T.lit()) K.fire(g, 43.25, 2.95, 0.6, 0.55, { intensity: 0.8, seed: 3 });
    g.path(function (c) { for (var q = 0; q < 5; q++) { c.moveTo(43.25 + q * 0.15, 2.75); c.lineTo(43.15 + q * 0.2, 3.15); } c.moveTo(43.2, 2.75); c.lineTo(43.9, 2.75); c.moveTo(43.12, 3.12); c.lineTo(43.98, 3.12); }, { stroke: '#2c3036', lw: 'fine' });
    // boat-hook rack against the far wall
    g.line(34.3, 1.4, 34.3, 3.0, { stroke: P.oak, lw: 'fine' }); g.line(34.6, 1.4, 34.75, 3.6, { stroke: P.oak, lw: 'fine' });
    if (g.px > 14) { K.fish(g, 36 + 2 * Math.sin(t * 0.1), Math.min(st.B - 1.2, -1), 0.3, { facing: Math.cos(t * 0.1) > 0 ? 1 : -1, phase: t }); K.fish(g, 40 + 1.5 * Math.sin(t * 0.13 + 2), -2.6, 0.5, { facing: Math.cos(t * 0.13 + 2) > 0 ? 1 : -1, phase: t * 1.2, color: '#4a4a3a' }); }
    if (g.px > 20) { var rx = T.stepsWaterX(st.B) + 0.4; K.rat(g, rx, -3.4 + (rx - 37.5) * 0.644 + 0.02, { facing: -1 }); }
    if (g.px > 30) { g.text('R·W 1536', 45.0, 1.2, { size: 0.09, fill: '#5a5448', align: 'center', rot: 0, minPx: 4 }); }
  });
  /* two warders and the Gentleman Porter waiting on the steps (they receive the prisoner in S1) */
  function stepY(x) { return -3.4 + (x - 37.5) * (5.8 / 9); }
  T.stepY = stepY;
  S.person({ at: [44.6, stepY(44.6)], pose: 'guard', facing: -1, costume: CO.warder(460), role: 'Tower warder', hidden: function () { return S.state.s1 > T.S1.land - 6 && S.state.s1 < T.S1.land + 40; }, note: 'Waiting on the water stairs: word came an hour ago that a barge was coming' });
  S.person({ at: [45.4, stepY(45.4) + 0.0], pose: 'guard', facing: -1, costume: CO.warder(461), role: 'Tower warder', hidden: function () { return S.state.s1 > T.S1.land - 6 && S.state.s1 < T.S1.land + 40; }, note: 'Waiting on the water stairs' });

  /* ================= ST THOMAS'S TOWER: the hall over the water ================= */
  S.back({ z: -30, name: 'st thomas hall furniture', bbox: [33.6, 7, 45, 11.6] }, function (g) {
    var f = ST.hall;
    // bed with a tester in the far (west) end, a great chest, trestle table with a carpet, joined stools, ewer, account rolls
    g.rect(34.0, f, 0.12, 3.2, P.oakDk); g.rect(36.6, f, 0.12, 3.2, P.oakDk); g.rect(33.9, f + 3.1, 2.9, 0.35, { fill: '#7a1f2e', stroke: P.ink, lw: 'hair' });
    K.bed(g, 34.0, f, 2.7, { blanket: '#7a1f2e' }); g.rect(34.12, f + 0.55, 0.12, 2.5, { fill: '#9a2f3a', alpha: 0.85 });
    K.crate(g, 37.0, f, 1.3, 0.62, { color: '#6b4a30' }); if (g.px > 14) { g.rect(37.05, f + 0.25, 1.2, 0.05, P.iron); g.rect(37.6, f + 0.35, 0.1, 0.12, P.iron); }
    K.table(g, 39.2, f, 3.0, { cloth: '#3f5a8a', items: 'papers' });
    K.chair(g, 39.6, f, { type: 'stool' }); K.chair(g, 41.6, f, { type: 'stool' });
    if (g.px > 16) { g.rect(41.4, f + 0.82, 0.12, 0.2, '#c9a24a'); g.ellipse(40.2, f + 0.84, 0.12, 0.05, '#e6dcc0'); g.rect(40.7, f + 0.8, 0.3, 0.06, '#e6dcc0'); }
    // rushes on the boards; a caged goldfinch by the window; a casement leaning against the wall
    if (g.px > 12) { var r = XS.rand(9); for (var i = 0; i < 40; i++) { var x = 34 + r() * 10.5; g.line(x, f + 0.01, x + 0.25, f + 0.04, { stroke: '#b9a65a', lw: 'hair' }); } g.rect(34.3, f + 2.3, 0.3, 0.35, { stroke: P.iron, lw: 'hair' }); g.circle(34.45, f + 2.42, 0.05, '#c9a43a'); }
    g.poly([42.7, f, 43.0, f, 42.9, f + 1.4, 42.6, f + 1.4], { fill: P.oakNew, stroke: P.ink, lw: 'hair' });
  });
  var hf = ST.hall;
  S.person({ at: [40.0, hf], pose: 'sit+write', facing: 1, costume: CO.clerk(470), name: 'Thomas Ellis', role: 'Clerk of the works', note: 'Paying the carpenters their week: sixpence a day for a master (approx)' });
  S.person({ at: [42.0, hf], pose: 'listen', facing: -1, costume: CO.craft(471), role: 'Carpenter', note: 'Waiting for his wages; the casement he eased this morning still sticks' });
  S.person({ at: [42.6, hf], pose: 'hammer', facing: 1, prop: 'hammer', costume: CO.craft(472), role: 'Carpenter', note: 'Easing a casement in the timber front of 1532' });
  S.walker({ route: [[35.0, hf], [38.4, hf]], mode: 'pingpong', speed: 0.5, gait: 'push', costume: CO.servant(473), role: 'Servant', prop: 'broom', note: 'Sweeping out the old rushes' });
  S.walker({ route: [[44.6, hf], [36.8, hf]], mode: 'pingpong', speed: 0.9, costume: CO.woman(474, { garmentColor: '#b8a98a' }), carry: 'laundry', role: 'Laundress', stops: [{ i: 1, dur: 6, pose: 'reach', note: 'Stripping the bed' }], note: 'Collecting the household linen' });
});
