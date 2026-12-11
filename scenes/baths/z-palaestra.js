/* BATHS part — Z7 south portico, Z8 palaestra court, Z9 natatio + nymphaeum, Z10 north portico, Z24 rain cistern.
   "Far" figures in the court stand at y 0.05 and are drawn 8% smaller: the court is 20 m deep. */
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, cyc = B.cyc, sin = Math.sin, PI = Math.PI, PF = B.PF;

  S.back({ z: -15, name: 'pal:porticoes+court', bbox: [15.2, 0, 54.8, 4.6] }, function (g) {
    var i, c = g.ctx;
    /* south portico: bench, rack of halteres, hoops on pegs, sand bin */
    K.bench(g, 15.4, PF, 1.9, { color: 'stone' }); g.rect(17.5, PF + 0.9, 1.0, 0.05, { fill: M.timber.base, stroke: INK, lw: 'hair' }); g.rect(17.55, PF, 0.05, 0.9, M.timber.shade); g.rect(18.4, PF, 0.05, 0.9, M.timber.shade);
    if (g.px > 12) { for (i = 0; i < 4; i++) g.rrect(17.56 + i * 0.22, PF + 0.95, 0.17, 0.1, 0.04, { fill: i % 2 ? C.lead : '#b9b2a2', stroke: INK, lw: 'hair' }); [16.85, 17.3].forEach(function (x, k) { var cy = 2.2 + 0.02 * k, lw = Math.max(1.6, 0.045 * g.px); g.circle(x, cy, 0.42, { stroke: INK, lw: lw + 1.4 }); g.circle(x, cy, 0.42, { stroke: C.bronze, lw: lw }); if (g.px > 30) g.arc(x, cy, 0.42, 3.6, 5.2, { stroke: '#e8c27a', lw: Math.max(1, lw * 0.35) });   /* r4: bronze hoops with real thickness, hung on wall pegs */
        g.rect(x - 0.03, cy + 0.38, 0.06, 0.12, { fill: M.timberDark.base, stroke: INK, lw: 'hair' }); g.rect(x - 0.05, cy + 0.44, 0.1, 0.04, { fill: M.timber.base, stroke: INK, lw: 'hair' }); });
      g.line(17.62, 1.85, 17.62, 2.75, { stroke: M.timberDark.base, lw: Math.max(1.2, 0.03 * g.px) }); g.path(function (cc) { cc.moveTo(17.62, 2.75); cc.quadraticCurveTo(17.62, 2.85, 17.52, 2.84); }, { stroke: M.timberDark.base, lw: Math.max(1.2, 0.03 * g.px) }); }   /* the hooked driving stick */
    g.rect(16.3, PF, 0.5, 0.35, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(16.33, PF + 0.3, 0.44, 0.05, M.sand.base);
    /* sundial on a short column, out in the sun */
    g.rect(19.5, 0, 0.2, 1.0, { fill: C.marble, stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(19.3, 1.3); c.arc(19.6, 1.3, 0.3, PI, 0, false); c.closePath(); }, { fill: C.marble, stroke: INK, lw: 'obj' }); g.line(19.6, 1.3, 19.52, 1.12, { stroke: C.bronzeOld, lw: 'fine' });
    /* court: sanded wrestling ground, cistern well-head, fencing post, laurels in pots, bowling strip with stone balls */
    g.rect(18.8, -0.04, 17.2, 0.04, '#dcc9a0'); g.rect(21, -0.06, 4, 0.06, { fill: '#e6d7ae', stroke: '#b9a880', lw: 'hair' });
    g.rect(23.72, 0, 0.56, 0.7, { fill: C.marble, stroke: INK, lw: 'obj' }); if (g.px > 14) { c.beginPath(); for (i = 1; i < 5; i++) { c.moveTo(23.72 + i * 0.112, 0.05); c.lineTo(23.72 + i * 0.112, 0.62); } g.paint({ stroke: C.vein, lw: 'hair' }); } g.rect(23.68, 0.7, 0.64, 0.05, { fill: M.timber.base, stroke: INK, lw: 'hair' }); K.bucket(g, 24.55, 0, { size: 0.26, color: 'timber' });
    g.rect(33.44, 0, 0.12, 1.7, { fill: M.timber.base, stroke: INK, lw: 'fine' }); if (g.px > 20) { g.line(33.44, 1.2, 33.56, 1.3, g.ink('hair')); g.line(33.44, 0.9, 33.56, 1.05, g.ink('hair')); }
    [35.3, 48.9].forEach(function (x) { g.poly([x - 0.2, 0, x + 0.2, 0, x + 0.26, 0.4, x - 0.26, 0.4], { fill: C.terra, stroke: INK, lw: 'fine' }); K.shrub(g, x, 0.4, 0.7, { seed: 3 }); });
    g.rect(20, 0.15, 10, 0.03, '#a8a195'); g.circle(22.4, 0.28, 0.1, { fill: '#8d8a84', stroke: INK, lw: 'fine' }); g.circle(26.9, 0.28, 0.1, { fill: '#8d8a84', stroke: INK, lw: 'fine' });
    if (g.px > 26) { g.path(function (c) { c.moveTo(29.5, 0.02); c.quadraticCurveTo(29.62, 0.1, 29.7, 0.0); }, { stroke: C.bronze, lw: 'fine' }); c.beginPath(); for (i = 0; i < 12; i++) { var fx = 19.6 + XS.hash(i, 3) * 16; c.moveTo(fx, -0.02); c.lineTo(fx + 0.12, -0.02); } g.paint({ stroke: '#b9a880', lw: 'fine' }); }
    /* north portico: herm with a garland, drinks table with a cooling jar in wet sand, bench, painted notice */
    g.rect(54.3, PF, 0.26, 1.5, { fill: C.marble, stroke: INK, lw: 'fine' }); g.circle(54.43, PF + 1.66, 0.17, { fill: C.marble, stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(54.28, PF + 1.45); c.quadraticCurveTo(54.43, PF + 1.2, 54.58, PF + 1.45); }, { stroke: C.green, lw: 2 });
    K.table(g, 51.4, PF, 0.9, { h: 0.75 }); K.amphora(g, 51.85, PF + 0.75, { h: 0.5 }); K.bench(g, 52.4, PF, 1.6, { color: 'stone' }); g.rect(53.0, 2.0, 0.9, 0.6, { fill: C.stucco, stroke: C.red, lw: 'fine' });
    if (g.px > 30) { c.beginPath(); for (i = 0; i < 4; i++) { c.moveTo(53.08, 2.12 + i * 0.12); c.lineTo(53.82, 2.12 + i * 0.12); } g.paint({ stroke: '#3a3028', lw: 'hair' }); }
    g.rect(53.25, PF + 0.3, 0.4, 0.04, { fill: M.leather.base, stroke: INK, lw: 'hair' }); g.line(53.3, PF, 53.6, PF + 0.3, g.ink('fine')); g.line(53.6, PF, 53.3, PF + 0.3, g.ink('fine'));
  });
  S.back({ z: -14, name: 'pal:nymphaeum', bbox: [35.8, 0, 48.2, 4.5] }, function (g) {
    var i, c = g.ctx;
    g.rect(36, 0.1, 12, 4.1, { fill: '#e9e2d0', stroke: INK, lw: 'obj' }); g.rect(36, 4.1, 12, 0.18, { fill: C.stucco, stroke: INK, lw: 'fine' }); g.rect(36, 0.1, 12, 0.5, '#9fb7b0');
    [[37.2, 2.0], [44.8, 2.0]].forEach(function (n) { g.rect(n[0], 0.6, n[1], 2.6, { fill: '#8fb7c4', stroke: INK, lw: 'fine' }); g.rect(n[0], 0.6, n[1], 1.0, '#6f9f62'); for (var k = 0; k < 7; k++) g.circle(n[0] + 0.2 + XS.hash(k, n[0]) * 1.6, 1.5 + XS.hash(k, 5) * 0.5, 0.22, '#5f8f55');
      if (g.px > 14) { c.beginPath(); for (k = 0; k < 9; k++) { c.moveTo(n[0] + k * 0.22, 0.6); c.lineTo(n[0] + 0.22 + k * 0.22, 1.2); c.moveTo(n[0] + 0.22 + k * 0.22, 0.6); c.lineTo(n[0] + k * 0.22, 1.2); } g.paint({ stroke: '#d9c99a', lw: 'hair' }); for (k = 0; k < 5; k++) g.circle(n[0] + 0.3 + XS.hash(k, 9) * 1.4, 1.7 + XS.hash(k, 8) * 0.4, 0.045, '#e6a0b0'); }
      g.path(function (c) { c.moveTo(n[0] + 0.75, 1.1); c.quadraticCurveTo(n[0] + 1.0, 1.35, n[0] + 1.25, 1.0); c.quadraticCurveTo(n[0] + 1.0, 0.95, n[0] + 0.75, 1.1); }, { fill: C.bronze, stroke: INK, lw: 'fine' }); });
    g.path(function (c) { c.moveTo(40.6, 0.6); c.lineTo(40.6, 2.4); c.arc(42, 2.4, 1.4, PI, 0, true); c.lineTo(43.4, 0.6); c.closePath(); }, { fill: '#55788a', stroke: INK, lw: 'obj' }); g.shade(40.6, 0.6, 0.5, 2.2, 0.18);
    for (i = 0; i < 5; i++) g.rect(41.2 - i * 0.08, 0.3 + i * 0.38, 1.6 + i * 0.16, 0.38, { fill: C.marble, stroke: INK, lw: 'fine' });                               /* marble water-stair */
    if (g.px > 9) [39.9, 44.1].forEach(function (x) { g.rect(x - 0.1, 0.6, 0.2, 3.5, { fill: C.stucco, stroke: C.stuccoSh, lw: 'hair' }); });
  });
  /* portico columns standing on the cut line (in front of the back wall, behind people) */
  S.back({ z: -6, name: 'pal:cut columns', bbox: [18, 0, 52, 3.5] }, function (g) { [18.5, 51.5].forEach(function (x) { K.column(g, x, PF, 3.3, { order: 'doric', d: 0.48, color: C.stucco }); g.rect(x - 0.24, PF, 0.48, 1.1, { fill: C.red, stroke: INK, lw: 'fine' }); }); });

  /* ---------------- water: natatio, cascade and dolphins, cistern ---------------- */
  S.mid({ z: 60, name: 'natatio water', bbox: [36, -1.6, 48, 2.4] }, function (g) {
    var L = S.state.nat, t = g.t, i; g.push(); g.clip(function (c) { c.moveTo(36, 0.2); c.lineTo(36, -0.35); c.lineTo(36.4, -0.35); c.lineTo(36.4, -0.7); c.lineTo(36.8, -0.7); c.lineTo(36.8, -1.05); c.lineTo(37.2, -1.05); c.lineTo(37.2, -1.42); c.lineTo(48, -1.5); c.lineTo(48, 0.2); c.closePath(); });
    K.water(g, 36, 48, L, { bottom: -1.5, amp: 0.03, len: 2.4, color: C.wNat, alpha: 0.68, bands: 1 }); g.pop();
    g.path(function (c) { for (var k = 0; k < 5; k++) { c.rect(41.22 - k * 0.08, 0.3 + k * 0.38, 1.56 + k * 0.16, 0.05); } }, { fill: '#d9f0f4', alpha: 0.75 });
    if (g.px > 9) { var cc = g.ctx; cc.beginPath(); for (i = 0; i < 10; i++) { var x = 41.1 + i * 0.2, off = (t * 1.5 + i * 0.37) % 0.38; cc.moveTo(x, 2.2 - off); cc.lineTo(x, 2.1 - off); cc.moveTo(x, 1.2 - off); cc.lineTo(x, 1.1 - off); } g.paint({ stroke: '#f4fbfc', lw: 'fine' }); }
    B.spout(g, 38.2, 1.0, 38.6, L, 0.04, '#d9f0f4', t, 1); B.spout(g, 45.8, 1.0, 45.4, L, 0.04, '#d9f0f4', t, 2); B.spout(g, 42, 0.3, 42, L, 0.2, '#d9f0f4', t, 3);
  });
  S.mid({ z: 5, name: 'cistern water', bbox: [21, -4.2, 27, -0.2], minPx: 4 }, function (g) {
    var L = S.state.cist; g.rect(21.08, -4.02, 5.84, L + 4.02, { fill: '#5f97a3', alpha: 0.92 }); g.line(21, L, 27, L, { stroke: '#d9f0f4', lw: 'fine' }); g.line(24, 0.7, 24, L + 0.25, { stroke: M.rope.base, lw: 'fine' }); K.bucket(g, 24, L, { size: 0.25, color: 'timber' });
    if (S.state.rain > 0.3) B.spout(g, 22.36, -1.5, 22.62, L, 0.05, '#d9f0f4', g.t, 7);   /* r4: in through the vault from the court gutter pipe */
  });
  S.emitter({ kind: 'spray', x: 42, y: 0, rate: 16, life: 0.45, vel: [0, 0.6], spread: 0.7, size: 0.03, grow: 0, minPx: 12 });

  /* ---------------- ball games ---------------- */
  var TR = [[26.25, 1.25], [28.6, 1.22], [30.95, 1.25]];
  S.mid({ z: 54, name: 'balls', bbox: [25, 0, 34, 3.8], minPx: 6 }, function (g) {
    var t = g.t, hold = B.seq(S, 'bell') > 1 && B.seq(S, 'bell') < 50, k;
    if (!hold) for (k = 0; k < 2; k++) { var c = (t + k * 0.9) % 1.8, seg = Math.floor(c / 0.6), u = (c % 0.6) / 0.6, a = TR[k ? (3 - seg) % 3 : seg], b = TR[k ? (2 - seg) % 3 : (seg + 1) % 3];
      g.circle(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + 2 * u * (1 - u), 0.055, { fill: k ? '#b5483a' : '#f1ebdd', stroke: INK, lw: 'hair' }); }
    var fu = (t % 2.4) / 2.4, fx = 27.2 + 2.6 * XS.pingpong(t, 7.2) , fy = hold ? 0.18 : 1.9 + 1.5 * 4 * (fu % 0.5 * 2) * (1 - fu % 0.5 * 2) * 0.5;
    g.circle(hold ? 31.8 : fx, fy, 0.175, { fill: '#e6d7b8', stroke: INK, lw: 'fine' }); if (g.px > 30) g.arc(hold ? 31.8 : fx, fy, 0.175, 0.4, 2.2, { stroke: '#b9a880', lw: 'hair' });
  });

  /* ======================= PEOPLE ======================= */
  var n = 0; function b(o) { return cos.bather(500 + (n++), o); } function sl() { return cos.slave(600 + (n++)); }
  var far = { scale: 0.92, z: 40 }, chat = function (o) { return cyc([['talk', 4], ['listen', 5], ['stand', 2]], o); };
  function rush() { return B.seq(S, 'bell') > 3; }
  /* Z7 south portico (9) */
  P(S, 15.7, PF, 'sit', b(), 1, 'Bather', 'Resting between bouts.', { z: 46 }); P(S, 16.3, PF, 'sit+talk', b(), -1, 'Bather', 'Arguing about a trigon score.', { z: 46 }); P(S, 16.9, PF, 'sit+drink', cos.old(1), -1, 'Bather', 'Watching the young ones run.', { z: 46 });
  P(S, 17.9, PF, 'stand', cos.seller(2), -1, 'Oil-seller', 'Olive oil by the flask: you bring your own strigil.', { carry: 'tray' }); P(S, 18.2, PF, 'point', cos.tunic(3, { garmentColor: '#c9a85a' }), 1, 'Trainer (exercitator)', 'Shouting at the runners to lift their knees.', { prop: 'staff', name: 'Pamphilus' });
  P(S, 15.5, PF, 'stand', sl(), 1, 'Slave', 'Holding his master\'s cloak.', { carry: 'laundry' }); P(S, 17.3, PF, 'stand', sl(), -1, 'Slave', 'Holding a cloak and a pair of sandals.', { carry: 'towel' });
  [0].forEach(function (i) { S.walker({ costume: cos.boy(10 + i), role: 'Boy with a hoop', note: 'Bowling a bronze hoop along with a hooked stick.', route: [[18.9, 0], [35, 0]], mode: 'pingpong', speed: 2.6, offset: i * 5, prop: 'cane', z: 56 }); });
  /* Z8 palaestra: runners (6) */
  for (var i = 0; i < 2; i++) S.walker({ costume: b(), role: 'Runner', note: 'Back and forth along the front of the court.', route: [[19.6, 0], [35.2, 0]], mode: 'pingpong', speed: 3.0 + (i % 3) * 0.35, offset: i * 4.7, z: 57 });
  /* wrestlers (4) + referee */
  [[21.7, 22.2], [23.4, 23.95]].forEach(function (e, i) { P(S, e[0], 0, function (t) { return rush() ? 'stand' : { pose: 'fight', u: t }; }, b({ skin: '#a86f47' }), 1, 'Wrestler', 'Oiled, then dusted with sand for grip.', i ? far : null); P(S, e[1], 0, function (t) { return rush() ? 'talk' : { pose: 'fight', u: t + 1 }; }, b({ skin: '#8a5636' }), -1, 'Wrestler', 'Three throws wins the bout.', i ? far : null); });
  P(S, 22.9, 0.05, cyc([['point', 2], ['stand', 4]]), cos.tunic(20, { garmentColor: '#e9dfc8' }), -1, 'Referee', 'Carries a rod, and uses it.', { prop: 'cane', scale: 0.92, z: 39 });
  /* trigon (3) + ball-boys (2) */
  TR.forEach(function (p, i) { P(S, p[0] + (i === 2 ? 0.3 : -0.3), i === 1 ? 0.05 : 0, function (t) { return rush() ? 'stand' : { pose: ((t + i * 0.6) % 1.8) < 0.5 ? 'reach' : 'stand' }; }, b(), i === 2 ? -1 : 1, 'Trigon player', 'Small hard balls, thrown fast and caught left-handed.', i === 1 ? far : null); });
  P(S, 25.5, 0, 'write', cos.boy(21, { garmentColor: '#8d8a84' }), 1, 'Scorer (pilicrepus)', 'Counting the catches aloud. Seneca could hear him from upstairs.', { prop: 'tablet' });
  S.walker({ costume: cos.boy(22, { garmentColor: '#8b6a48' }), role: 'Ball-boy', note: 'Fetching the one that got away.', route: [[31.6, 0], [33.2, 0]], mode: 'pingpong', speed: 2.8, stops: [{ i: 0, dur: 9, pose: 'stand' }, { i: 1, dur: 1, pose: 'crouch' }] });
  /* follis (5), in the far row */
  [27.0, 28.9, 30.2].forEach(function (x, i) { P(S, x, 0.05, function (t) { return rush() ? 'stand' : { pose: ((t + i * 1.2) % 2.4) < 0.8 ? 'cheer' : 'stand' }; }, i === 2 ? b({ bulk: 1.45 }) : b(), i < 2 ? 1 : -1, 'Follis player', i === 2 ? 'Doing it badly, and enjoying it.' : 'Batting the big light ball up with a fist.', far); });
  /* weights (4), sword-post (2), boxer */
  [31.8, 33.0].forEach(function (x, i) { P(S, x, 0.05, cyc([['cheer', 1], ['stand', 1]], i * 0.6), b(), 1, 'Weight-swinger', 'Halteres: two to four kilos in each hand. The grunting is partly for show.', far); });
  P(S, 32.6, 0, cyc([['crouch', 3], ['reach', 2], ['stand', 2]]), b({ bulk: 1.25 }), -1, 'Lifter', 'Heaving a stone weight overhead.', { carry: 'box', carryColor: '#9d968a' });
  P(S, 33.9, 0, function (t) { return { pose: 'fight', u: t * 0.8 }; }, b(), -1, 'Fencer', 'Wooden sword against the post: army drill borrowed as exercise.', { prop: 'sword' }); P(S, 34.5, 0.05, 'guard', b(), -1, 'Fencer', 'Waiting his turn with a wicker shield.', { prop: 'shield', scale: 0.92, z: 40 });
  P(S, 35.4, 0, function (t) { return { pose: 'fight', u: t * 1.4 }; }, b(), -1, 'Boxer', 'Shadow-sparring.');
  /* bowls (2), spectators at the columns (8), slaves (6), board game (4) */
  P(S, 20.6, PF, 'crouch', b(), 1, 'Bowls player', 'Rolling a stone ball along the paved strip. Nobody now knows the rules.', { scale: 0.9, z: 30 }); P(S, 29.2, PF, 'stand', b(), -1, 'Bowls player', 'Waiting for the ball to come back.', { scale: 0.9, z: 30 });
  [20.4, 27.9, 35.4, 49.6].forEach(function (x, i) { P(S, x, PF, i % 3 === 0 ? 'lean' : chat(i * 2), i % 2 ? cos.tunic(30 + i) : b(), i % 2 ? 1 : -1, 'Spectator', 'Leaning on the red-painted lower shaft: that is what it is for.', { scale: 0.9, z: 31 }); });
  [21.2, 31.2, 50.4].forEach(function (x, i) { P(S, x, PF, 'stand', sl(), i % 2 ? 1 : -1, 'Slave', 'Waiting with towel and oil flask.', { scale: 0.9, z: 31, carry: i % 2 ? 'towel' : 'jug' }); });
  P(S, 23.6, PF, 'sitGround', cos.old(40), 1, 'Player', 'Twelve Lines: a board scratched on the step.', { scale: 0.9, z: 32 }); P(S, 24.4, PF, 'sitGround', cos.old(41), -1, 'Player', 'Thinking.', { scale: 0.9, z: 32 }); P(S, 23.2, PF, 'inspect', b(), 1, 'Onlooker', 'Knows the right move.', { scale: 0.9, z: 31 }); P(S, 24.8, PF, 'stand', b(), -1, 'Onlooker', 'Has money on it.', { scale: 0.9, z: 31 });
  /* philosopher and three bored youths */
  P(S, 33.4, PF, cyc([['point', 3], ['talk', 4], ['pointUp', 2]]), cos.sage(42), -1, 'Philosopher', 'Lecturing on the good life. Colonnades were public space and teachers used them.', { scale: 0.9, z: 31, name: 'Demetrius' });
  [32.3, 32.65].forEach(function (x, i) { P(S, x, PF, i === 1 ? 'sitGround' : 'listen', cos.tunic(43 + i), 1, 'Pupil', 'Would rather be playing ball.', { scale: 0.88, z: 31 }); });
  /* sellers, children, dog */
  S.walker({ name: 'Mustius', costume: cos.seller(46), role: 'Pastry-seller', note: 'Each hawker has his own tune, Seneca complained.', carry: 'tray', route: [[19.5, 0.05], [34.5, 0.05]], mode: 'pingpong', speed: 0.8, scale: 0.92, z: 41, stops: [{ i: 0, dur: 5, pose: 'wave' }, { i: 1, dur: 5, pose: 'wave' }] });
  S.walker({ costume: cos.seller(47), role: 'Drink-seller', note: 'Watered wine, cooled in a jar of wet sand.', carry: 'jug', route: [[51.6, PF], [54.2, PF]], mode: 'pingpong', speed: 0.7, stops: [{ i: 0, dur: 8, pose: 'reach' }, { i: 1, dur: 5, pose: 'talk' }] });
  [0, 1].forEach(function (i) { S.walker({ costume: cos.boy(48 + i), role: 'Child', note: 'Chasing each other round the court.', route: [[20, 0.05], [34.6, 0.05], [30, 0.05], [22, 0.05]], mode: 'loop', speed: 3.0, offset: i * 0.8, scale: 0.92, z: 42 }); });
  S.walker({ critter: 'dog', name: 'Ferox', role: 'Dog', note: 'Belongs to nobody. Fed by everybody.', route: [[20, 0.05], [34.6, 0.05], [30, 0.05], [22, 0.05]], mode: 'loop', speed: 3.0, offset: -1.2, z: 42 });
  /* Z9 natatio (26) */
  var ny = function () { return S.state.nat; };
  [[38.4, 'stand'], [39.6, 'talk'], [41.2, 'stand'], [43.3, 'cheer'], [44.2, 'stand'], [46.5, 'talk']].forEach(function (e, i) { P(S, e[0], -1.5 + (e[0] - 37.2) * -0.007, e[1] === 'cheer' ? cyc([['cheer', 1.5], ['stand', 3]]) : e[1], i === 2 ? cos.old(60) : b(), i % 2 ? -1 : 1, 'Swimmer', ['Standing chest-deep: the pool is 1.5 m everywhere.', 'Splashing a friend.', 'Cooling off after a run.'][i % 3]); });
  [0, 1].forEach(function (i) { S.walker({ costume: cos.boyB(61 + i), role: 'Boy', note: 'Racing his friend across the pool.', route: [[38, -0.1], [47.2, -0.1]], mode: 'pingpong', gait: 'swim', speed: 0.9 + i * 0.12, offset: i * 0.7, z: 52 }); });
  S.walker({ costume: b(), role: 'Swimmer', note: 'Slow lengths, twelve metres each.', route: [[47.3, -0.1], [37.8, -0.1]], mode: 'pingpong', gait: 'swim', speed: 0.6, z: 48 });
  S.person({ at: function (t) { return [40.4 + 0.5 * sin(t * 0.4), ny() - 0.03]; }, pose: function (t) { return { pose: 'swim', u: t * 0.5 }; }, facing: 1, costume: cos.boyB(64), role: 'Learner', note: 'Learning with a cork float. Horace: one day you will swim without cork.', carry: 'box', carryColor: '#c9a574' });
  [0, 1, 2].forEach(function (i) { S.person({ costume: cos.boyB(65 + i), role: 'Boy', name: ['Primus', 'Secundus', 'Tertius'][i], at: function (t) { var c = (t + i * 3) % 9; if (c < 3) return [48.25, 0.1]; if (c < 3.8) { var u = (c - 3) / 0.8; return [48.25 - 1.5 * u, 0.1 + 2.2 * u * (1 - u) - 0.2 * u]; } if (c < 7.4) return [46.75 + 0.95 * (c - 3.8) / 3.6, ny() - 0.05]; return [48.25, 0.1]; },
    pose: function (t) { var c = (t + i * 3) % 9; return c < 2.4 ? { pose: 'stand', note: 'Next in line to jump' } : c < 3 ? { pose: 'crouch', note: 'Ready...' } : c < 3.8 ? { pose: 'cheer', note: 'Jumping in!' } : c < 7.4 ? { pose: 'swim', u: t, note: 'Swimming back to the edge' } : { pose: 'stand', note: 'Dripping' }; }, facing: function (t) { var c = (t + i * 3) % 9; return c > 3.8 && c < 7.4 ? 1 : -1; }, z: 53 }); });
  /* r3: the kerb-sitters were hovering mid-pool; now on the entry steps and on the deep-end coping, legs in the water */
  [[36.2, -0.35, 1, 'sit'], [47.72, -0.36, -1, 'sit+talk']].forEach(function (e, i) { P(S, e[0], e[1], e[3], b(), e[2], 'Bather', i ? 'Sitting on the coping at the deep end, legs in the water.' : 'Sitting on the top step, legs in the water.', { z: 44 + i, scale: 0.94 }); });
  [[48.9, 'sleep', 0.02], [49.7, 'lounge', 0], [50.3, 'sleep', 0.02], [50.9, 'sitGround', 0]].forEach(function (e, i) { P(S, e[0] + (e[1] === 'sleep' ? 0.6 : 0), e[2], e[1], b(), i % 2 ? 1 : -1, 'Sunbather', 'Seneca: the modern taste is to bathe and get a tan at the same time.', { z: 45 }); });
  P(S, 48.25, 0.1, 'sweep', cos.att(70), -1, 'Pool attendant', 'Skimming leaves with a long-handled net.', { prop: 'net', z: 49 }); P(S, 35.6, 0, 'stand', sl(), 1, 'Slave', 'Holding a towel open.', { carry: 'towel' });
  P(S, 36.6, -0.7, cyc([['crouch', 4], ['stand', 3]]), cos.old(71), 1, 'Old man', 'Lowering himself down the steps, one at a time.');
  /* Z10 north portico (10) */
  P(S, 52.6, PF, 'sit', b(), 1, 'Bather', 'Cooling off after exercise.', { z: 46 }); P(S, 53.05, PF, 'sit+drink', b(), -1, 'Bather', 'A cup of something cold.', { z: 46 });
  P(S, 53.45, PF + 0.0, 'sit', b({ skin: '#8a5636', bulk: 1.2 }), 1, 'Wrestler', 'A wrenched shoulder.', { z: 47 }); P(S, 53.85, PF, 'inspect', cos.sage(80, { garmentColor: '#d9e0d6', hair: '#3a2a22' }), -1, 'Doctor (medicus)', 'Probes, hooks and a bronze box of ointment in his case. Prescribes baths for almost everything.', { name: 'Eutychus', prop: 'tool' });
  P(S, 52.2, PF, cyc([['wave', 3], ['talk', 3]]), cos.att(81), -1, 'Hair-plucker (alipilus)', 'Touting for custom, tweezers in hand.', { prop: 'tool' }); P(S, 51.8, PF, 'lean', b(), 1, 'Bather', 'Waiting for the bell.');
  P(S, 54.0, PF, 'stand', sl(), -1, 'Slave', 'Carrying the kit: strigils on a ring, flask, towel.', { carry: 'bag', z: 44 }); P(S, 51.5, PF, 'stand', sl(), 1, 'Slave', 'Minding the drinks table.', { z: 44 });
  P(S, 53.55, PF + 0.02, 'sleep', cos.boy(82), 1, 'Boy', 'Asleep in the shade.', { z: 45 }); P(S, 52.9, PF, 'stand', b(), -1, 'Bather', 'Stretching.', { z: 44 });
  S.poi('court', 24.0, { pose: 'drink', dur: [3, 5], note: 'A drink from the cistern bucket', prop: 'cup' }); S.poi('courtN', 49.0, { pose: 'lean', dur: [4, 8], note: 'Watching the swimmers' });
  S.wander({ n: 2, floors: ['sport', 'court'], costume: function (i, r) { return i % 3 ? cos.bather(700 + i) : cos.tunic(700 + i); }, role: 'Bather', seed: 31, notes: ['Crossing the court', 'Looking for a game to join'], z: 43 });

  S.zone({ x: 28, y: 6.2, w: 20, title: 'Palaestra' }); S.zone({ x: 42, y: -0.75, w: 8, title: 'Natatio', minPx: 9, maxPx: 60, color: '#f1ebdd' }); S.zone({ x: 24, y: -3.5, w: 5, title: 'Rain cistern', minPx: 14, maxPx: 70 });
});
