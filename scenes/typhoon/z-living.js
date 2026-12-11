/* TYPHOON part — the starboard living compartments 4 and 5 in plate A-A (dossier §3 Z9-Z24, M14):
   D1 library, lounge + aviary, gym, sauna suite, pool, solarium/smoking; D2 sick bay, wardroom, galley, michman cabins,
   pool machinery, laundry; D3 cold rooms, officers' cabins, ratings' berthing, air-regeneration plant.  ~70 people.
   Geometry from XS.sc_typhoon (T): decks D1 7.6 / D2 5.1 / D3 2.6, rooms in T.ROOMS. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, cs = T.cos, sin = Math.sin, TAU = XS.TAU, clamp = XS.clamp;
  var D1 = T.D1, D2 = T.D2, D3 = T.D3;
  var H = { lw: 'hair' }, hair = function (c) { return { fill: c, stroke: INK, lw: 'hair' }; };
  function room(name, bb, fn) { S.back({ z: -30, name: name, bbox: bb }, fn); }
  function sleeper(x, y, seed, o) {   // a man asleep in a bunk tier: head at x (pillow end, left), body to the right
    o = o || {}; S.person(Object.assign({ role: 'Off watch, asleep', costume: cs.sleep(seed), at: [x, y], facing: -1, pose: "sleep", note: 'Asleep. One third of the crew is always asleep.' }, o));
  }
  function bunks(g, x, y, w, n, blanket) { K.bunk(g, x, y, w, { tiers: n || 2, gap: 0.82, blanket: blanket || '#6c6f7c', color: '#5a6170' }); }
  function photo(g, x, y) { if (g.px > 40) g.rect(x, y, 0.08, 0.06, hair('#e8e2cc')); }

  /* ============================ D1: Z9 library ============================ */
  room('library', [68, 7.6, 72, 9.9], function (g) {
    var i, r = XS.rand(91);
    K.shelf(g, 68.3, 7.65, 1.3, 1.5, { rows: 4, goods: 'books', color: '#6a4426' });
    if (g.px > 20) for (i = 0; i < 18; i++) g.rect(68.36 + i * 0.07, 9.2, 0.05, 0.22, r.pick(['#8e3a32', '#3f6a4a', '#34508a', '#c0a060']));
    K.chair(g, 70.0, D1, { type: 'arm', facing: 1, color: '#7a2f2a' }); K.chair(g, 71.4, D1, { type: 'arm', facing: -1, color: '#6a3a2a' });
    g.rect(70.4, 8.75, 0.8, 0.55, hair('#f4f1e6')); if (g.px > 14) g.rect(70.45, 8.8, 0.7, 0.45, '#cfd8c0');
    K.lamp(g, 71.75, 9.6, { type: 'bulb', on: true, pool: 0.6 });
  });
  S.mid({ z: 20, name: 'slide projector', bbox: [70.3, 8.6, 71.3, 9.4], minPx: 10 }, function (g, t) {   // the landscape slide changes every 10 s
    var k = Math.floor(t / 10) % 4, x = 70.45, y = 8.8, w = 0.7, h = 0.45;
    var sky = ['#bcd7e6', '#c6dce6', '#e6d9a8', '#d6e2e8'][k], gnd = ['#4f7a3a', '#3f6a8a', '#d9b84a', '#6a8a4a'][k];
    g.rect(x, y, w, h, sky); g.rect(x, y, w, h * 0.42, gnd);
    if (k === 0) for (var i = 0; i < 6; i++) g.rect(x + 0.06 + i * 0.11, y + 0.1, 0.02, 0.28, '#f4f1e6');
    if (k === 1) g.poly([x, y + 0.08, x + w, y + 0.16, x + w, y + 0.1, x, y + 0.03], '#bcd7e6');
    if (k === 3) { g.rect(x + 0.1, y + 0.19, 0.12, 0.12, '#a07050'); g.circle(x + 0.5, y + 0.28, 0.08, '#4f7a3a'); }
  });
  S.person({ role: 'Sailor, off watch', costume: cs.off2(101), at: [70.0, D1], facing: 1, pose: 'sit+read', note: 'Reading in an armchair under the amber lamp' });
  S.person({ role: 'Officer, off watch', costume: cs.off(102, { hat: 'none' }), at: [69.0, D1], facing: -1, pose: function (t) { return XS.loop(t, 26) < 0.5 ? 'reach' : 'read'; }, note: 'Choosing a book from the library' });

  /* ============================ D1: Z10 lounge, mural, plants, aviary, aquarium ============================ */
  room('lounge', [72, 7.6, 79, 9.9], function (g) {
    var c = g.ctx;
    /* painted mural: river bend, birches, distant village (five flat colours) */
    g.rect(72, 8.5, 7, 1.4, '#cfe3ea'); g.poly([72, 8.5, 79, 8.5, 79, 8.9, 76.5, 8.95, 74, 8.85, 72, 8.95], '#6f9a4a');
    g.poly([72, 8.5, 73.5, 8.5, 75.5, 8.75, 78.5, 8.62, 79, 8.68, 79, 8.74, 75.6, 8.83, 73.4, 8.62], '#6aa6c6');
    if (g.px > 8) { for (var i = 0; i < 9; i++) { var bx = 72.4 + i * 0.75 + (i % 3) * 0.1; g.rect(bx, 8.85, 0.04, 0.6 + (i % 2) * 0.2, '#f4f1e6'); g.circle(bx + 0.02, 9.5 + (i % 2) * 0.2, 0.18, '#7faa4a'); }
      [[77.4, 0.2], [77.7, 0.16], [78.0, 0.22]].forEach(function (h) { g.rect(h[0], 8.92, 0.22, h[1], '#c07a4a'); g.poly([h[0] - 0.03, 8.92 + h[1], h[0] + 0.11, 9.02 + h[1], h[0] + 0.25, 8.92 + h[1]], '#8e3a32'); }); }
    g.rect(72, 7.6, 7, 0.06, '#8e2a2a');
    /* plants in tubs */
    [[72.6, 1.6, 'round'], [73.4, 0.9, 'round'], [74.2, 1.2, 'round']].forEach(function (p, k) { g.rect(p[0] - 0.22, D1, 0.44, 0.38, hair(C.wood)); K.tree(g, p[0], D1 + 0.38, p[1], { type: p[2], seed: k + 3 }); });
    if (g.px > 30) [[74.1, 8.9], [74.35, 9.1], [74.25, 8.7]].forEach(function (l) { g.circle(l[0], l[1], 0.04, '#f2d33a'); });
    /* aviary frame (birds are dynamic) */
    g.rect(74.9, 7.9, 1.2, 1.4, { fill: '#e8efe6', alpha: 0.5 }); g.rect(74.9, 7.6, 1.2, 0.3, hair('#7a5a3a'));
    if (g.px > 18) { c.beginPath(); for (var x = 74.95; x < 76.1; x += 0.08) { c.moveTo(x, 7.9); c.lineTo(x, 9.3); } g.paint({ stroke: '#8c96a0', lw: 'hair' }); }
    g.rect(74.9, 7.9, 1.2, 1.4, { stroke: INK, lw: 'fine' }); [8.3, 8.7, 9.0].forEach(function (y) { g.line(75.0, y, 76.0, y, { stroke: '#7a5a3a', lw: 1 }); });
    if (g.px > 50) g.rect(76.15, 8.6, 0.16, 0.22, hair('#f4f1e6'));          // bird-care roster
    /* aquarium stand */
    g.rect(76.3, 7.6, 1.0, 0.75, hair('#5a4030'));
    /* chess table + samovar, TV shelf */
    K.table(g, 77.35, D1, 0.6, { h: 0.5, color: '#6a4426' }); if (g.px > 30) { g.rect(77.45, 8.1, 0.4, 0.02, '#e8dcc0'); g.rrect(77.75, 8.1, 0.12, 0.22, 0.04, hair(C.brass)); }
    g.rect(78.35, 8.85, 0.6, 0.06, hair(C.wood)); g.rect(78.4, 8.91, 0.5, 0.36, hair('#2a2d33')); g.rect(78.4, 8.66, 0.5, 0.18, hair('#3a3d44'));
  });
  S.mid({ z: 20, name: 'aviary + aquarium + tv', bbox: [74.8, 7.6, 79, 9.4], minPx: 8 }, function (g, t) {
    var i, q = S.state.quiet;
    for (i = 0; i < 7; i++) {   // 5 canaries, 2 budgies hop between three perches every 1-4 s
      var per = 1 + 3 * XS.hash(i, 3), k = Math.floor(t / per + i * 1.7), hop = (t / per + i * 1.7) % 1, py = [8.3, 8.7, 9.0][(k + i) % 3], px = 75.1 + ((k * 7 + i * 3) % 9) * 0.1;
      var lift = hop > 0.85 ? (1 - hop) * 0.4 : 0, col = i < 5 ? '#f2d33a' : (i === 5 ? '#6ac46a' : '#6aa6e6');
      g.ellipse(px, py + 0.06 + lift, 0.06, 0.04, hair(col)); if (g.px > 40) { g.circle(px + 0.05, py + 0.1 + lift, 0.025, col); g.line(px - 0.05, py + 0.05 + lift, px - 0.1, py + 0.03 + lift, { stroke: col, lw: 1.5 }); }
    }
    g.rect(76.3, 8.35, 1.0, 0.5, { fill: '#5fb0c0', stroke: INK, lw: 'fine' });
    for (i = 0; i < 6; i++) { var fx = 76.4 + 0.8 * XS.pingpong(t * 0.06 + i * 0.23, 1), fy = 8.45 + 0.3 * XS.hash(i, 9) + 0.03 * sin(t + i); K.fish(g, fx, fy, 0.08, { facing: Math.floor(t * 0.06 + i * 0.23) % 2 ? -1 : 1, phase: t + i, color: ['#f28a3a', '#e9e6dc', '#f2d33a'][i % 3] }); }
    if (q < 0.5) K.bubbles(g, 77.15, 8.36, 0.46, { n: 4, size: 0.015 });
    if (q < 0.5) { var fl = XS.hash(Math.floor(t * 3), 5); g.rect(78.43, 8.94, 0.44, 0.3, fl > 0.5 ? '#8fb6c8' : '#7aa0b8'); }
  });
  S.person({ role: 'Michman, at chess', costume: cs.mich(103), at: [77.15, D1], facing: 1, pose: 'sit+inspect', note: 'Studying the chess board, rocking gently' });
  S.person({ role: 'Sailor, at chess', costume: cs.off2(104), at: [78.1, D1], facing: -1, pose: function (t) { return XS.loop(t, 14) < 0.15 ? 'sit+reach' : 'sit+inspect'; }, note: 'Moves a piece every few minutes' });
  S.person({ name: 'Starshina Fedotov', role: 'Bird-keeper', costume: cs.sail(105), at: [76.35, D1], facing: -1, pose: function (t) { return XS.loop(t, 30) < 0.5 ? 'reach' : 'inspect'; }, prop: undefined, note: 'Feeding the canaries and changing their water' });
  S.walker({ role: 'Sailor, watering plants', costume: cs.sail(106), route: [[72.9, D1], [74.6, D1]], mode: 'pingpong', speed: 0.5, prop: 'pail', stops: [{ i: 0, dur: 8, pose: 'reach', note: 'Watering the lemon tree' }, { i: 1, dur: 6, pose: 'crouch+inspect', note: 'Checking a fern for new fronds' }] });
  S.back({ z: -29, name: 'rocking chairs', bbox: [76.8, 7.6, 78.6, 8.6] }, function (g) { K.chair(g, 77.15, D1, { type: 'wood', facing: 1, color: '#7a5a3a' }); K.chair(g, 78.1, D1, { type: 'wood', facing: -1, color: '#7a5a3a' }); });

  /* ============================ D1: Z11 gymnasium ============================ */
  room('gym', [79, 7.6, 86, 9.9], function (g) {
    var i; g.rect(79, 7.6, 7, 0.06, '#2f5a45');
    for (i = 0; i < 6; i++) g.rect(79.3 + i * 0.3, 7.6, 0.06, 2.1, hair('#c0904a')); for (i = 0; i < 10; i++) g.rect(79.3, 7.8 + i * 0.2, 1.56, 0.04, hair('#c0904a'));
    g.rect(81.0, 7.6, 2.0, 0.12, hair('#5a6170')); g.rect(81.1, 7.72, 0.2, 0.3, hair('#5a6170')); g.rect(82.5, 7.72, 0.08, 0.35, hair('#5a6170'));
    /* exercise bicycle */
    g.rect(83.45, 7.6, 0.5, 0.06, hair('#5a6170')); g.line(83.55, 7.66, 83.62, 8.15, { stroke: INK, lw: 'obj' }); g.line(83.9, 7.66, 83.95, 8.4, { stroke: INK, lw: 'obj' }); g.circle(83.85, 7.95, 0.2, hair('#c8402f'));
    g.line(84.4, 9.7, 84.4, 9.88, { stroke: INK, lw: 'fine' }); g.line(84.0, 9.7, 84.8, 9.7, { stroke: '#8c96a0', lw: 'obj' });
    g.rect(85.45, 7.6, 0.4, 0.3, hair('#5a6170')); for (i = 0; i < 3; i++) g.circle(85.55 + i * 0.1, 7.95, 0.05, '#2a2d33'); g.circle(85.5, 7.7, 0.1, '#2a2d33'); g.circle(85.75, 7.7, 0.1, '#2a2d33');
    if (g.px > 26) { g.rect(80.95, 9.0, 0.2, 0.4, hair('#f4f1e6')); g.rect(81.03, 9.05, 0.04, 0.3, C.fire); g.rect(83.1, 8.9, 0.5, 0.4, hair('#f4f1e6')); }
  });
  S.mid({ z: 40, name: 'gym motion', bbox: [80.8, 7.6, 85.6, 9.9], minPx: 8 }, function (g, t) {
    var q = S.state.quiet < 0.5, a = q ? t * TAU * 1.0 : 0;   // pedals 60 rpm
    g.line(83.85, 7.95, 83.85 + 0.14 * Math.cos(a), 7.95 + 0.14 * sin(a), { stroke: INK, lw: 'fine' });
    var sw = q ? 0.06 * sin(t * 2.1) : 0; g.line(85.1, 9.9, 85.1 + sw, 9.3, { stroke: '#5a5a5a', lw: 'fine' }); g.rrect(85.0 + sw, 8.5, 0.22, 0.8, 0.08, hair('#8e2a2a'));
    var s = q ? XS.pingpong(t * 28 / 60, 1) : 0; g.rect(81.35 + s * 0.6, 7.72, 0.3, 0.08, hair('#3a3d44'));   // rowing seat, 28 strokes/min
  });
  S.person({ role: 'Sailor, rowing machine', costume: cs.off2(107), at: function (t, S) { return [81.5 + (S.state.quiet < 0.5 ? XS.pingpong(t * 28 / 60, 1) * 0.6 : 0), D1 - 0.25]; }, facing: 1, pose: function (t, S) { return S.state.quiet > 0.5 ? 'sit' : { pose: 'row', u: t * 28 / 60 }; }, note: '28 strokes a minute: a patrol\'s worth of rowing goes nowhere' });
  S.person({ role: 'Michman, exercise bicycle', costume: cs.off2(108), at: [83.75, D1 - 0.05], facing: 1, pose: function (t, S) { return S.state.quiet > 0.5 ? 'ride' : { pose: 'ride', u: t }; }, note: 'Pedalling at 60 rpm, watching the clock' });
  S.person({ role: 'Sailor, pull-ups', costume: cs.off2(109), at: function (t) { var k = t % 30, up = k < 20 ? 0.35 * XS.pingpong(k / 2.5, 1) : 0; return [84.4, k < 20 ? 7.75 + up : D1]; }, facing: 1, pose: function (t) { return (t % 30) < 20 ? 'hang' : 'stand'; }, note: 'One pull-up every 2.5 seconds; rests after eight' });
  S.person({ role: 'Michman, kettlebells', costume: cs.off2(110), at: [85.3, D1], facing: -1, pose: function (t) { return XS.loop(t, 24) < 0.7 ? 'haul' : 'stand'; }, prop: undefined, note: 'Swinging a kettlebell, then towelling off' });

  /* ============================ D1: Z12 sauna suite, Z14 solarium + smoking ============================ */
  room('sauna suite', [86, 7.6, 91.5, 9.9], function (g) {
    var c = g.ctx, x;
    K.bench(g, 86.2, D1, 1.0, { color: C.wood }); K.table(g, 87.4, D1, 0.6, { h: 0.7, color: C.wood }); if (g.px > 26) { g.rrect(87.5, 8.3, 0.14, 0.26, 0.05, hair(C.brass)); g.ellipse(87.85, 8.31, 0.1, 0.02, hair('#d9c08a')); }
    [86.3, 86.6, 86.9].forEach(function (hx, k) { g.circle(hx, 9.3, 0.03, INK); g.rect(hx - 0.1, 8.65, 0.2, 0.62, hair(k === 1 ? '#f4f1e6' : C.rbOff)); });
    if (g.px > 20) for (x = 87.0; x < 88; x += 0.3) { g.line(x, 9.6, x, 9.4, { stroke: '#5a4030', lw: 1 }); g.ellipse(x, 9.3, 0.08, 0.12, '#6a8a3a'); }
    /* wash room: tiles, showers, cold tub, tip bucket */
    if (g.px > 14) { c.beginPath(); for (x = 88.3; x < 89.6; x += 0.15) { c.moveTo(x, 7.6); c.lineTo(x, 9.5); } for (var y = 7.75; y < 9.5; y += 0.15) { c.moveTo(88.2, y); c.lineTo(89.6, y); } g.paint({ stroke: '#a9c4c0', lw: 'hair' }); }
    g.rect(88.3, 7.6, 0.6, 0.55, hair(C.wood)); g.line(89.25, 9.85, 89.25, 9.55, { stroke: INK, lw: 'fine' }); g.circle(89.25, 9.5, 0.06, '#8c96a0');
    /* steam room: honey-brown vertical boards, two benches, stove, thermometer */
    g.rect(89.6, 7.6, 1.9, 2.3, '#d39a4e'); if (g.px > 10) { c.beginPath(); for (x = 89.72; x < 91.5; x += 0.12) { c.moveTo(x, 7.6); c.lineTo(x, 9.9); } g.paint({ stroke: '#a8743a', lw: 'hair' }); }
    g.rect(89.75, 8.05 - 0.05, 1.2, 0.06, hair('#b07a3a')); g.rect(90.15, 8.55 - 0.05, 1.0, 0.06, hair('#b07a3a')); g.rect(89.8, 7.6, 0.06, 0.4, '#a8743a'); g.rect(90.2, 8.05, 0.06, 0.45, '#a8743a');
    g.rect(91.0, 7.6, 0.4, 0.9, hair('#5a6170')); if (g.px > 16) for (var i = 0; i < 5; i++) g.circle(91.07 + i * 0.065, 8.55, 0.04, '#7a7870');
    if (g.px > 30) { g.rect(90.0, 9.1, 0.07, 0.35, hair('#f4f1e6')); g.rect(90.02, 9.12, 0.03, 0.28, C.fire); g.circle(90.9, 9.7, 0.08, hair('#f6f0c8')); }
    g.rect(89.6, 7.6, 0.07, 2.0, hair('#a8743a')); if (g.px > 20) g.rect(89.6, 8.9, 0.07, 0.25, '#bcd7e6');
    /* Z14 solarium + smoking room */
    g.rect(96.6, D1, 1.6, 0.45, hair('#8a4a3a')); for (i = 0; i < 6; i++) g.rect(96.7 + i * 0.25, 9.6, 0.2, 0.05, hair('#d8c8ff'));
    if (g.px > 30) { g.rect(98.2, 8.6, 0.12, 0.16, hair('#f4f1e6')); }
    g.rect(97.6, 7.6, 0.8, 2.3, '#d0c8a6'); g.rect(97.62, 7.6, 0.76, 2.3, { stroke: INK, lw: 'hair' });
    K.bench(g, 98.8, D1, 1.0, { color: C.wood }); if (g.px > 30) { g.ellipse(99.2, 8.3, 0.06, 0.02, '#8c96a0'); }
  });
  S.mid({ z: 20, name: 'sauna + smoking motion', bbox: [88.2, 7.6, 100, 9.9], minPx: 8 }, function (g, t) {
    var k = t % 30, tip = k > 28 ? (k - 28) / 2 : 0, a = tip * 2.2;   // tip-bucket fills 28 s, tips 2 s
    g.push().translate(89.25, 9.45).rotate(-a); g.poly([-0.15, 0, 0.15, 0, 0.12, -0.25, -0.12, -0.25], hair(C.wood)); g.rect(-0.12, -0.24, 0.24, 0.2 * Math.min(1, k / 28) * (tip ? 1 - tip : 1), '#6aa6c6'); g.pop();
    if (tip > 0.2) for (var i = 0; i < 8; i++) g.line(89.1 + i * 0.04, 9.2 - (tip - 0.2) * 2, 89.08 + i * 0.04, 8.6 - (tip - 0.2) * 2, { stroke: '#8ec6e6', lw: 1.2 });
    var fa = S.state.quiet > 0.5 ? 0 : t * 12; K.fan(g, 99.7, 9.6, 0.14, fa, { blades: 4 });
    if (g.px > 18 && S.state.quiet < 0.5) for (var j = 0; j < 2; j++) { var u = (t * 0.25 + j * 0.5) % 1; g.circle(99.0 + u * 0.6, 8.8 + u * 0.75, 0.04 + u * 0.06, { fill: '#e8e8e0', alpha: 0.5 * (1 - u) }); }
    if (S.state.quiet < 0.5) for (var b = 0; b < 6; b++) g.rect(96.7 + b * 0.25, 9.56, 0.2, 0.04, '#e9d8ff');
  });
  S.emitter({ kind: 'wisp', strands: 2, x: 91.2, y: 8.6, rate: 6, life: 2.2, vel: [-0.15, 0.3], size: 0.07, alpha: 0.45, color: '#e6e2da', minPx: 10, name: 'sauna stones', on: function (t, S) { return (t % 20) < 1.4 && S.state.quiet < 0.5; }, bbox: [89.6, 8.4, 91.5, 9.9] });
  var bt = function (s, o) { return cs.bath(s, Object.assign({ hat: 'cowl', hatColor: '#8c8f98' }, o)); };
  S.person({ role: 'Steam-room bather', costume: bt(111), at: [90.6, D1 + 0.48], facing: -1, pose: function (t) { return (t % 20) > 18 ? 'sit+wave' : 'sit'; }, note: 'Upper bench, about 90-100 °C (approx): sweating it out' });
  S.person({ role: 'Steam-room bather', costume: bt(112), at: [90.0, D1], facing: 1, pose: function (t) { return (t % 4) < 2 ? 'sit+hammer' : 'sit+wave'; }, prop: 'broom', propColor: '#6a8a3a', note: 'Swatting his neighbour with an oak-twig venik' });
  S.person({ role: 'Steam-room bather', costume: bt(113), at: [90.7, D1], facing: 1, pose: function (t) { return (t % 20) < 1.5 ? 'reach' : 'stand'; }, prop: 'ladle', note: 'Ladles water on the stones every 20 seconds' });
  S.person({ role: 'Bather under the bucket', costume: cs.bath(114), at: [89.15, D1], facing: -1, pose: function (t) { var k = t % 30; return k > 28 ? 'cheer' : k > 26 ? 'reach' : 'stand'; }, note: function (t) { return (t % 30) > 28 ? 'Brrr! A bucket of cold water over the head' : 'Waiting for the tip-bucket to fill'; } });
  S.person({ role: 'Michman, tea after the sauna', costume: cs.bath(115, { garment: 'towel', garmentColor: '#f4f1e6' }), at: [86.5, D1], facing: 1, pose: 'sit+drink', note: 'Wrapped in a sheet, drinking tea from a glass in a metal holder' });
  S.person({ role: 'Sailor in the solarium', costume: cs.bath(116, { hat: 'goggles' }), at: [97.4, D1 + 0.45], facing: -1, pose: 'sleep', note: 'Ten minutes under ultraviolet lamps, in dark goggles: "sunshine" by prescription' });
  S.person({ role: 'Smoker', costume: cs.mich(117), at: [98.95, D1], facing: -1, pose: function (t) { return XS.loop(t, 12) < 0.3 ? 'sit+drink' : 'sit+talk'; }, note: 'The only place aboard where smoking was allowed' });
  S.person({ role: 'Smoker', costume: cs.sail(118), at: [99.5, D1], facing: -1, pose: 'sit+listen', note: 'Listening to a story about home' });

  /* ============================ D1/D2: Z13 swimming pool, Z19 pool machinery ============================ */
  var P = T.POOL;
  room('pool room', [91.5, 5.1, 96.5, 9.9], function (g) {
    var c = g.ctx, x;
    /* mosaic of waves and dolphins on the far wall */
    if (g.px > 16) { c.beginPath(); for (x = 91.6; x < 96.5; x += 0.2) { c.moveTo(x, 7.65); c.lineTo(x, 8.5); } for (var yy = 7.85; yy < 8.5; yy += 0.2) { c.moveTo(91.5, yy); c.lineTo(96.5, yy); } g.paint({ stroke: '#c9d6cc', lw: 'hair' }); }
    g.rect(91.5, 8.5, 5, 0.06, '#5fa8a8');
    g.rect(92.1, 8.75, 3.9, 0.85, { fill: '#cfe8f0', stroke: '#6a4426', lw: 'obj' }); g.rect(92.1, 8.75, 3.9, 0.38, '#5f9fc0'); if (g.px > 8) { for (x = 92.2; x < 95.9; x += 0.6) g.path(function (c) { c.moveTo(x, 9.13); c.quadraticCurveTo(x + 0.15, 9.22, x + 0.3, 9.13); c.quadraticCurveTo(x + 0.45, 9.04, x + 0.6, 9.13); }, { stroke: '#2f6f9a', lw: 1.2 });
      [[92.9, 9.3, 1], [95.0, 9.38, -1]].forEach(function (d) { g.push().translate(d[0], d[1]).scale(d[2] * 0.7, 0.7); g.path(function (c) { c.moveTo(-0.35, 0); c.quadraticCurveTo(0, 0.25, 0.35, 0.02); c.quadraticCurveTo(0, -0.08, -0.35, 0); }, { fill: '#5a7a9a' }); g.poly([0.3, 0.02, 0.42, 0.12, 0.42, -0.08], '#5a7a9a'); g.pop(); }); }
    K.clock(g, 95.9, 9.55, 0.12); if (g.px > 20) { g.circle(96.25, 9.1, 0.14, { stroke: C.fire, lw: 3 }); }
    /* tank lining */
    g.rect(P.x0, P.y0, P.x1 - P.x0, P.y1 - P.y0, C.poolTile); if (g.px > 16) { c.beginPath(); for (x = P.x0 + 0.15; x < P.x1; x += 0.15) { c.moveTo(x, P.y0); c.lineTo(x, P.y1); } g.paint({ stroke: '#5fb8b0', lw: 'hair' }); }
    g.rect(91.5, 7.6, 0.5, 0.05, '#cfe3e0'); g.rect(96, 7.6, 0.5, 0.05, '#cfe3e0');
    K.ladder(g, 92.2, 5.7, 7.9, { w: 0.3, color: 'chrome' }); K.railing(g, 95.6, 7.65, 96.4, 7.65, { h: 0.9, posts: 0.8, color: 'chrome' });
    /* Z19 machinery round the tank: catwalk, pump, filter, heater */
    g.rect(91.5, 5.1, 0.5, 0.5, hair(C.mach)); g.rect(96.0, 5.1, 0.5, 2.1, C.mach);
    K.motor(g, 96.05, 5.12, 0.4, 0.3, { color: '#3f7a4a' }); K.tank(g, 96.1, 5.5, 0.32, 0.8, { round: 'v', color: '#8c96a0', level: 0 }); g.rect(96.1, 6.45, 0.3, 0.3, hair('#c8402f'));
    K.pipe(g, [[96.25, 5.45], [96.25, 5.5]], 0.06, { color: C.seaPipe }); K.pipe(g, [[96.0, 6.9], [95.9, 6.9], [95.9, 7.3]], 0.08, { color: C.fresh });
  });
  S.mid({ z: 5, name: 'pool water', bbox: [P.x0 - 0.5, P.y0, P.x1 + 0.5, P.y1 + 0.6] }, function (g, t) {
    /* the water surface is level in the WORLD frame: it tilts in the drawing when the boat pitches */
    var x0 = P.x0, x1 = P.x1, yl = function (x) { return clamp(T.levelY(S, 94, P.lvl, x), P.y0, P.rim + 0.06); }, sw = S.state.quiet > 0.5 ? 0 : 0.02;
    g.poly([x0, P.y0, x1, P.y0, x1, yl(x1) + sw * sin(t * 2), x0, yl(x0) - sw * sin(t * 2)], { fill: C.poolW, alpha: 0.75 });
    g.line(x0, yl(x0) - sw * sin(t * 2), x1, yl(x1) + sw * sin(t * 2), { stroke: '#e6fbfb', lw: 'fine' });
    if (g.px > 20 && S.state.quiet < 0.5) for (var i = 0; i < 3; i++) { var u = (t * 0.3 + i / 3) % 1; g.line(95.6, 5.8 + u * 1.4, 95.6, 5.9 + u * 1.4, { stroke: '#e6fbfb', lw: 1.2 }); }
    var k = t % 45; if (k > 6.2 && k < 7.4) for (var j = 0; j < 7; j++) { var a = j / 6 * Math.PI, r = (k - 6.2) * 0.7; g.circle(94.5 + Math.cos(a) * r, P.lvl + sin(a) * r * 0.8, 0.04, { fill: '#e6fbfb' }); }
  });
  S.walker({ role: 'Swimmer', costume: cs.bath(119), route: [[93.6, 6.95], [95.0, 6.95]], mode: 'pingpong', gait: 'swim', speed: 0.6, z: 6, note: 'Breaststroke lengths of a 4-metre pool, 50 m under the ice' });
  S.person({ role: 'Sailor on the pool rim', costume: cs.bath(120), at: [91.85, P.rim - 0.46], facing: 1, z: 7, pose: function (t) { var k = t % 45; return k > 6.2 && k < 8 ? 'sit+cheer' : 'sit'; }, note: 'Feet in the water, waiting for his friend to jump' });
  S.person({ role: 'Diver (of a sort)', costume: cs.bath(121), z: 6, at: function (t) { var k = t % 45; return k < 5 ? [95.8, D1 + 0.05] : k < 6.2 ? [95.8 - (k - 5) * 1.0, D1 + 0.6 * sin((k - 5) / 1.2 * Math.PI)] : k < 30 ? [Math.max(92.6, 94.6 - (k - 6.2) * 0.5), 6.9] : [92.4, D1 + 0.05]; },
    facing: -1, pose: function (t) { var k = t % 45; return k < 5 ? 'stand' : k < 6.2 ? 'fall' : k < 30 ? 'tread' : k < 31 ? 'stand' : { pose: 'walk', u: t }; }, hidden: function (t) { var k = t % 45; return k > 31; }, note: 'Jumps in every 45 seconds' });
  S.person({ role: 'Engineer michman, pool plant', costume: cs.mich(122, { hat: 'none' }), at: [95.0, D2], facing: 1, pose: 'crawl', prop: 'torch', scale: 0.85, note: 'On his front in the half-metre space under the tank, checking the circulation pump by torchlight' });

  /* ============================ D2: Z15 sick bay ============================ */
  room('sick bay', [66, 5.1, 72, 7.4], function (g) {
    g.rect(67.5, D2, 1.8, 0.85, hair('#e9eef0')); g.rect(67.6, D2 + 0.85, 1.6, 0.08, hair('#f4f1e6')); g.line(68.4, 7.2, 68.4, 6.9, { stroke: INK, lw: 'fine' }); g.ellipse(68.4, 6.85, 0.32, 0.08, hair('#d9dcd6'));
    g.rect(66.6, 5.8, 0.6, 0.9, hair('#e9eef0')); if (g.px > 18) { g.rect(66.65, 5.85, 0.5, 0.8, '#cfe3ea'); g.rect(66.85, 6.45, 0.1, 0.03, C.fire); g.rect(66.88, 6.42, 0.04, 0.09, C.fire); }
    g.rect(69.5, D2, 0.4, 0.7, hair('#d9dcd6')); g.rect(69.55, D2 + 0.7, 0.3, 0.12, hair('#8c96a0'));
    K.bunk(g, 70.2, D2, 1.6, { tiers: 2, gap: 0.85, blanket: '#cfe3ea', color: '#d9dcd6' }); g.rect(70.2, 5.95, 0.8, 1.1, { fill: '#e9e0c8', alpha: 0.9 });
    if (g.px > 30) { g.rect(69.3, 6.4, 0.25, 0.35, hair('#f4f1e6')); [0, 1, 2].forEach(function (r) { g.rect(69.35 + r * 0.02, 6.68 - r * 0.1, 0.15 - r * 0.04, 0.04, INK); }); }
    g.line(69.3, 7.1, 69.0, 6.6, { stroke: '#8c96a0', lw: 'fine' });   // dental drill arm
  });
/* (moved to stories2.js) */
/* (moved to stories2.js) */

  /* ============================ D2: Z16 wardroom ============================ */
  room('wardroom', [72, 5.1, 80, 7.4], function (g) {
    var c = g.ctx, x;
    if (g.px > 10) { c.beginPath(); for (x = 72.6; x < 80; x += 0.6) { c.moveTo(x, 5.9); c.lineTo(x, 7.2); } g.paint({ stroke: '#6a4426', lw: 'hair' }); } g.rect(72, 5.1, 8, 0.8, '#7a4a2c'); g.line(72, 5.9, 80, 5.9, { stroke: '#5a3420', lw: 1 });
    g.rect(75.4, 6.4, 0.7, 0.45, hair('#c9a24a')); if (g.px > 18) { g.rect(75.45, 6.45, 0.6, 0.35, '#8fb6c8'); g.rect(75.7, 6.5, 0.02, 0.28, '#5a3420'); g.poly([75.55, 6.55, 75.95, 6.55, 75.75, 6.48], '#5a3420'); }
    [72.8, 76.2].forEach(function (tx) { K.bench(g, tx - 0.55, D2, 0.5, { color: '#8e2a2a', back: true }); K.bench(g, tx + 2.45, D2, 0.5, { color: '#8e2a2a', back: true }); K.table(g, tx, D2, 2.4, { h: 0.74, cloth: '#f4f1e6', items: 'food' }); });
    g.rect(79.0, D2, 0.6, 0.9, hair('#6a4426')); if (g.px > 22) { g.rrect(79.1, 6.0, 0.2, 0.32, 0.06, hair(C.brass)); g.rrect(79.35, 6.0, 0.18, 0.28, 0.06, hair('#b0b3a6')); }
    g.rect(79.7, 6.0, 0.3, 0.6, hair('#cfd3d6'));  // serving hatch roller shutter
    K.clock(g, 74.1, 6.85, 0.12); if (g.px > 30) { g.rect(78.3, 6.5, 0.4, 0.2, hair('#7a2f2a')); g.ellipse(72.4, 6.6, 0.12, 0.2, hair('#b07a3a')); }
  });
  var offSeat = [[72.5, 1, 'sit+eat'], [73.35, -1, 'sit+read'], [73.95, 1, 'sit+eat'], [75.4, -1, 'sit+drink'], [75.9, 1, 'sit+eat'], [76.8, -1, 'sit+eat'], [78.0, 1, 'sit+talk'], [78.85, -1, 'sit+eat']];
  offSeat.forEach(function (o, k) { S.person({ role: 'Officer at dinner', costume: cs.off(130 + k, { hat: 'none' }), at: [o[0], D2], facing: o[1], pose: o[2], note: o[2] === 'sit+read' ? 'Reading yesterday\'s radio news over his borscht' : o[2] === 'sit+drink' ? 'Pouring tea for the table' : 'Dinner: borscht, black bread, cutlets with buckwheat' }); });

  /* ============================ D2: Z17 galley ============================ */
  room('galley', [80, 5.1, 86, 7.4], function (g) {
    var c = g.ctx, x;
    if (g.px > 12) { c.beginPath(); for (x = 80; x < 86; x += 0.15) { c.moveTo(x, 5.1); c.lineTo(x, 6.7); } for (var y = 5.25; y < 6.7; y += 0.15) { c.moveTo(80, y); c.lineTo(86, y); } g.paint({ stroke: '#d0d0c4', lw: 'hair' }); }
    g.rect(80.6, D2, 1.8, 0.85, hair('#b0b6bc')); g.rect(80.55, D2 + 0.85, 1.9, 0.05, hair('#8c96a0')); if (g.px > 20) for (x = 80.8; x < 82.4; x += 0.45) g.rect(x, 5.18, 0.3, 0.5, hair('#cfd3d6'));
    g.poly([80.5, 6.75, 82.5, 6.75, 82.2, 7.05, 80.8, 7.05], hair('#cfd3d6')); g.rect(81.3, 7.05, 0.4, 0.18, hair('#cfd3d6'));
    g.rect(82.6, D2 + 0.3, 0.9, 0.6, hair('#cfd3d6')); g.ellipse(83.05, 6.0, 0.42, 0.12, hair('#b0b6bc'));
    g.rect(83.6, D2, 0.8, 1.6, hair('#a0a6ac')); if (g.px > 16) [5.3, 5.85, 6.4].forEach(function (y) { g.rect(83.68, y, 0.64, 0.42, hair('#2a2d33')); g.rect(83.7, y + 0.36, 0.6, 0.03, '#cfd3d6'); });
    K.table(g, 82.55, D2, 1.0, { h: 0.9, color: '#b0b6bc' }); if (g.px > 26) { g.ellipse(82.75, 6.02, 0.1, 0.03, '#7faa4a'); g.ellipse(82.95, 6.02, 0.08, 0.03, '#8e2a4a'); g.rect(83.15, 6.0, 0.25, 0.03, '#d39a4e'); }
    K.sink(g, 84.45, D2, 0.45); g.rect(84.45, D2, 0.4, 0.85, hair('#b0b6bc'));
    g.rect(85.6, D2, 0.3, 0.55, hair(C.brass)); if (g.px > 26) { g.rect(84.6, 6.5, 0.25, 0.3, hair('#2a2d33')); g.text('МЕНЮ', 84.72, 6.75, { size: 0.05, fill: '#f4f1e6', minPx: 30 }); }
    g.line(81.0, 7.2, 83.4, 7.2, { stroke: '#8c96a0', lw: 'fine' });
  });
  S.mid({ z: 20, name: 'galley motion', bbox: [80.6, 5.9, 83.6, 7.3], minPx: 10 }, function (g, t) {
    var r = S.state.quiet > 0.5 ? 0 : 0.01;
    [81.0, 81.9].forEach(function (cx, k) { g.rect(cx - 0.3, 5.95, 0.6, 0.5, hair('#cfd3d6')); g.rect(cx - 0.32, 6.45 + r * sin(t * TAU * 3 + k), 0.64, 0.04, hair('#b0b6bc')); g.circle(cx, 6.53 + r * sin(t * TAU * 3 + k), 0.03, INK); });
    var sw = (S.state.th * Math.PI / 180) + 0.04 * sin(t * 0.9);   // pot rack hangs to world vertical
    [81.3, 81.8, 82.3, 82.9].forEach(function (px, k) { var l = 0.25 + (k % 2) * 0.08, ex = px + sin(sw) * l, ey = 7.2 - Math.cos(sw) * l; g.line(px, 7.2, ex, ey, { stroke: INK, lw: 'hair' }); if (k % 2) g.ellipse(ex, ey - 0.04, 0.07, 0.04, hair('#b0b6bc')); else g.circle(ex, ey - 0.05, 0.05, hair('#cfd3d6')); });
  });
  S.emitter({ kind: 'wisp', strands: 2, x: 81.45, y: 6.5, box: [0.5, 0.05], rate: 5, life: 1.6, vel: [0, 0.25], size: 0.05, alpha: 0.45, color: '#e6e2da', minPx: 12, name: 'cauldron steam', bbox: [80.6, 6.4, 82.4, 7.3], on: function (t, S) { return S.state.quiet < 0.5; } });
  S.person({ name: 'Michman Grishin', role: 'Chef', costume: cs.chef(140), at: [81.5, D2], facing: -1, pose: 'stir', note: 'Stirring 50 litres of borscht' });
/* (moved to stories2.js) */
  S.person({ role: 'Cook', costume: cs.cook(142), at: [84.0, D2], facing: 1, pose: function (t) { return XS.loop(t, 25) < 0.35 ? 'crouch+reach' : 'stand'; }, note: 'Taking a tray of cutlets from the oven' });
  S.person({ role: 'Mess-duty sailor', costume: cs.sail(143, { garment: 'apron', garmentColor: '#f4f1e6' }), at: [84.7, D2], facing: 1, pose: function (t) { return XS.loop(t, 12) < 0.7 ? 'scrub' : 'reach'; }, note: 'Washing, drying and stacking plates' });

  /* ============================ D2: Z18 michman cabins, Z20 laundry ============================ */
  room('michman cabins', [86, 5.1, 91.5, 7.4], function (g) {
    [86.15, 88.9].forEach(function (cx) { bunks(g, cx, D2, 1.9, 2); bunks(g, cx + 1.95, D2, 0.7, 2, '#7a6a5a'); photo(g, cx + 0.3, 5.55); photo(g, cx + 0.5, 6.37); });
    K.locker(g, 88.1, D2, 0.6, 1.9, { color: '#9aa6a0' });
    g.rect(89.2, 5.6, 0.7, 0.05, hair(C.wood)); K.sink(g, 90.6, D2, 0.4); if (g.px > 30) { g.rect(90.65, 6.3, 0.3, 0.35, hair('#cfe3ea')); g.rect(86.2, 6.75, 0.25, 0.3, hair('#f4f1e6')); }
  });
  T.sleepIn(S, 86.15, 1.9, D2, 0); T.sleepIn(S, 88.9, 1.9, D2, 0); T.sleepIn(S, 86.15, 1.9, D2, 1, { role: 'Michman, dozing over a book', note: 'Fell asleep reading by the tiny bunk lamp' });
  S.person({ name: 'Michman Panteleev', role: 'Writing a letter home', costume: cs.mich(153, { hat: 'none' }), at: [89.5, D2], facing: 1, z: 58, pose: 'sit+write', note: 'Writing page six. Letters wait in a tin under his pillow until the boat comes home.' });
  room('laundry', [96.5, 5.1, 100, 7.4], function (g) {
    g.rect(96.6, D2, 0.9, 0.95, hair('#e9eef0')); g.rect(97.6, D2, 0.6, 0.85, hair('#d9dcd6')); g.rect(98.3, D2, 0.7, 1.9, hair('#cfd3d6'));
    if (g.px > 16) [98.45, 98.65, 98.85].forEach(function (x, k) { g.rect(x - 0.08, 6.1, 0.16, 0.7, k === 1 ? '#e9e6dc' : C.rbOff); });
    g.rect(99.1, D2, 0.8, 2.0, { fill: '#cfe3ea', stroke: INK, lw: 'hair' }); g.rect(99.1, 6.0, 0.8, 1.1, { fill: '#e9e0c8', alpha: 0.85 });
    g.line(97.2, 6.0, 97.9, 6.0, { stroke: INK, lw: 'fine' });
  });
  S.mid({ z: 20, name: 'washing drum', bbox: [96.6, 5.1, 97.5, 6.1], minPx: 10 }, function (g, t) {
    var dir = Math.floor(t / 8) % 2 ? -1 : 1, a = S.state.quiet > 0.5 ? 0 : dir * (t % 8) * TAU * 0.75;
    g.circle(97.05, 5.55, 0.34, hair('#3a4a5a')); K.wheel(g, 97.05, 5.55, 0.3, a, { spokes: 3, color: '#cfd3d6' }); g.circle(97.05 + 0.15 * Math.cos(a), 5.55 + 0.15 * sin(a), 0.08, '#e9e6dc');
  });
  S.emitter({ kind: 'wisp', strands: 1, x: 99.5, y: 6.8, rate: 3, life: 1.8, vel: [0, 0.15], size: 0.05, alpha: 0.4, color: '#e6e2da', minPx: 14, name: 'shower steam', bbox: [99.1, 6.6, 99.9, 7.4] });
  S.person({ role: 'Laundryman', costume: cs.sail(154), at: [97.8, D2], facing: 1, pose: function (t) { return XS.loop(t, 10) < 0.5 ? 'reach' : 'carryStand'; }, carry: 'laundry', note: 'Folding sheets; every man gets clean linen each week (approx)' });
  S.person({ role: 'Sailor in the shower', costume: cs.bath(155), at: [99.45, D2], facing: -1, pose: function (t) { return XS.loop(t, 9) < 0.6 ? 'reach' : 'stand'; }, note: 'Showering behind the curtain: fresh water is rationed, so be quick' });

  /* ============================ D3: Z21 cold rooms and stores ============================ */
  room('cold rooms', [69.5, 2.6, 76, 4.9], function (g) {
    var i;
    for (i = 0; i < 5; i++) { var x = 69.9 + i * 0.4; g.line(x, 4.7, x, 4.3, { stroke: '#8c96a0', lw: 'fine' }); g.rrect(x - 0.12, 3.5, 0.24, 0.8, 0.1, hair('#b05a4a')); }
    K.crate(g, 71.2, D3, 0.6, 0.4, { color: '#cfe3ea' }); K.crate(g, 71.25, D3 + 0.4, 0.5, 0.35, { color: '#cfe3ea' });
    g.line(69.6, 4.55, 71.9, 4.55, { stroke: '#f4fbff', lw: 3 });
    g.rect(72.1, D3, 0.35, 0.5, hair('#cfd3d6')); g.rect(72.5, D3, 0.35, 0.5, hair('#cfd3d6')); K.shelf(g, 72.9, D3, 1.0, 1.6, { rows: 3, goods: 'jars' });
    if (g.px > 20) for (i = 0; i < 5; i++) g.circle(72.3 + i * 0.12, 3.25, 0.06, i % 2 ? '#7faa4a' : '#e8dcc0');
    K.sack(g, 74.1, D3, 0.9, { n: 3 }); K.shelf(g, 74.2, 3.4, 1.6, 1.2, { rows: 3, goods: 'tins' }); K.crate(g, 75.0, D3, 0.5, 0.4, { color: '#c0904a' });
    if (g.px > 26) for (i = 0; i < 6; i++) g.circle(75.65, 4.6 - i * 0.1, 0.045, i % 2 ? '#e8dcc0' : '#d9c08a');
    g.rect(75.2, D3, 0.6, 0.45, hair('#7a8690'));
    [71.95, 73.95].forEach(function (x) { g.rect(x, D3, 0.1, 2.1, hair('#d9dcd6')); });
  });
  S.person({ name: 'Michman Lysenko', role: 'Supply michman', costume: cs.mich(160), at: [70.6, D3], facing: 1, pose: function (t) { return XS.loop(t, 20) < 0.5 ? 'write' : 'inspect'; }, prop: 'clipboard', note: 'Ticking the ledger: 120 days of food is counted tin by tin' });

  /* ============================ D3: Z22 officers' cabins ============================ */
  room('officers cabins', [76, 2.6, 86, 4.9], function (g) {
    [76, 79.3, 82.6].forEach(function (x0, k) {
      bunks(g, x0 + 0.1, D3, 1.9, 2, '#4a5a8a'); K.locker(g, x0 + 2.05, D3, 0.5, 1.95, { color: '#8a6a4a' });
      g.rect(x0 + 2.6, 3.35, 0.55, 0.05, hair(C.wood)); K.lamp(g, x0 + 2.85, 3.75, { type: 'bulb', on: true, pool: 0.4 }); g.rect(x0 + 2.65, 4.1, 0.45, 0.3, hair('#2a2d33'));
      if (g.px > 26) { g.rect(x0 + 2.12, 4.6, 0.3, 0.06, '#12161f'); g.rect(x0 + 0.3, D3 + 0.02, 0.2, 0.05, '#7a5a3a'); photo(g, x0 + 0.4, 3.0); }
      if (k < 2) K.chair(g, x0 + (k ? 2.95 : 2.85), D3, { type: 'stool', color: '#7a5a3a' });
    });
  });
  T.sleepIn(S, 76.1, 1.9, D3, 0, null, '#4a5a8a'); T.sleepIn(S, 76.1, 1.9, D3, 1, null, '#4a5a8a'); T.sleepIn(S, 79.4, 1.9, D3, 1, null, '#4a5a8a'); T.sleepIn(S, 82.7, 1.9, D3, 0, null, '#4a5a8a');
  S.person({ role: 'Officer drawing up the watch bill', costume: cs.off(165, { hat: 'none' }), at: [78.85, D3], facing: 1, pose: 'sit+write', note: 'Planning who stands which watch for the next week' });
  S.person({ role: 'Officer with guitar', costume: cs.off2(166), at: [82.2, D3], facing: -1, pose: function (t) { return XS.loop(t, 4) < 0.5 ? 'sit+turn' : 'sit+reach'; }, prop: undefined, note: 'Playing quietly on the edge of his bunk; the others sleep through it' });

  /* ============================ D3: Z23 ratings' berthing (night light) ============================ */
  room('ratings berthing', [86, 2.6, 94, 4.9], function (g) {
    [86, 88.7, 91.3].forEach(function (x0) { bunks(g, x0 + 0.1, D3, 1.9, 2, '#3a4a6a'); K.locker(g, x0 + 2.05, D3, 0.5, 1.95, { color: '#6a7080' }); for (var i = 0; i < 3; i++) g.rect(x0 + 0.3 + i * 0.25, D3, 0.12, 0.25, '#1a1c22'); photo(g, x0 + 0.6, 3.05); });
    g.circle(88.6, 4.6, 0.06, '#5a8aff'); g.circle(91.2, 4.6, 0.06, '#5a8aff'); g.rect(86, 2.6, 8, 2.3, { fill: '#1a2a5a', alpha: 0.22 });
  });
  [[86.1, 0], [86.1, 1], [88.8, 0], [88.8, 1]].forEach(function (b) { T.sleepIn(S, b[0], 1.9, D3, b[1], null, '#3a4a6a'); });
  S.mid({ z: 57, name: 'guitar', bbox: [81.1, 2.8, 82.3, 3.9], minPx: 12 }, function (g, t) {   // on the lap of the officer at 82.2
    var k = XS.loop(t, 4) < 0.5 ? 0 : 0.02; g.push().translate(81.95, D3 + 0.62).rotate(-0.5 + k);
    g.rect(-0.62, -0.025, 0.42, 0.05, { fill: '#5a3a22', stroke: INK, lw: 'hair' }); g.rect(-0.7, -0.035, 0.09, 0.07, '#3a2414');
    g.ellipse(0.02, 0, 0.17, 0.13, { fill: '#c98a3e', stroke: INK, lw: 'hair' }); g.ellipse(-0.16, 0, 0.11, 0.1, { fill: '#c98a3e', stroke: INK, lw: 'hair' }); g.circle(-0.09, 0, 0.035, '#3a2414');
    if (g.px > 40) g.line(-0.62, 0, 0.12, 0, { stroke: '#e8e2cc', lw: 0.5 }); g.pop();
  });
  S.back({ z: -29, name: 'chess stools', bbox: [91.6, 2.6, 93.5, 3.4] }, function (g) { K.chair(g, 92.0, D3, { type: 'stool', color: '#6a7080' }); K.chair(g, 93.0, D3, { type: 'stool', color: '#6a7080' }); g.rect(92.3, D3, 0.4, 0.55, hair('#8a6a4a')); if (g.px > 30) { g.rect(92.33, D3 + 0.55, 0.34, 0.03, '#e8e2cc'); g.rect(92.4, D3 + 0.58, 0.04, 0.06, INK); g.rect(92.56, D3 + 0.58, 0.04, 0.05, '#f4f1e6'); } });
  S.person({ role: 'Sailor, pocket chess', costume: cs.off2(177), at: [92.0, D3], facing: 1, pose: 'sit+inspect', note: 'Pocket chess on a folding board between two stools, whispering: the bunk above is empty' });
  S.person({ role: 'Sailor, pocket chess', costume: cs.off2(178), at: [93.0, D3], facing: -1, pose: function (t) { return XS.loop(t, 11) < 0.2 ? 'sit+reach' : 'sit+listen'; }, note: 'Thinking about his next move' });

  /* ============================ D3: Z24 air-regeneration plant ============================ */
  room('air plant', [94, 2.6, 100, 4.9], function (g) {
    var i; g.rect(94.4, D3, 1.6, 1.8, hair('#9aa6a0')); if (g.px > 16) for (i = 0; i < 4; i++) K.gauge(g, 94.65 + i * 0.36, 4.1, 0.12, 0.4 + 0.1 * i);
    K.pipe(g, [[95.0, 4.4], [95.0, 4.7], [94.2, 4.7], [94.2, 1.4]], 0.05, { color: C.oil });
    [96.4, 97.1].forEach(function (x) { K.tank(g, x - 0.25, D3, 0.5, 1.8, { round: 'v', color: '#b9cdb6', level: 0 }); }); K.fan(g, 97.6, 3.0, 0.18, 0);
    g.rect(97.8, D3 + 0.3, 0.8, 0.6, hair('#8c96a0')); [98.8, 99.15].forEach(function (x) { K.drum(g, x, D3, { color: '#5a6a5a' }); });
    g.rect(97.4, 3.7, 0.7, 0.8, hair('#d9dcd6')); if (g.px > 20) for (i = 0; i < 4; i++) K.gauge(g, 97.52 + i * 0.16, 4.35, 0.06, 0.3 + 0.15 * i);
    K.shelf(g, 99.0, 3.6, 0.8, 1.1, { rows: 3, goods: 'tins' });
  });
  S.mid({ z: 20, name: 'analyser chart', bbox: [97.4, 3.7, 98.1, 4.2], minPx: 20 }, function (g, t) { g.rect(97.45, 3.75, 0.6, 0.35, '#f4f1e6'); var p = []; for (var i = 0; i <= 12; i++) p.push([97.47 + i * 0.047, 3.92 + 0.08 * XS.noise(t * 0.05 + i * 0.3, 4)]); g.polyline(p, { stroke: C.fire, lw: 1 }); });
  S.person({ name: 'Michman Ivashko', role: 'Chemical-service michman', costume: cs.mich(180), at: [97.6, D3], facing: -1, pose: function (t) { return XS.loop(t, 30) < 0.4 ? 'write' : 'inspect'; }, prop: 'clipboard', note: 'Logging oxygen, CO2, hydrogen and carbon monoxide: the air must be made, not breathed in from outside' });
  S.person({ role: 'Sailor changing a filter drum', costume: cs.sail(181), at: [99.05, D3], facing: 1, pose: function (t) { return XS.loop(t, 18) < 0.5 ? 'crouch+reach' : 'turn'; }, note: 'Swapping a charcoal filter drum' });
});
