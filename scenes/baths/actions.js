/* BATHS part — the six actions of dossier section 6, plus the heat-overlay toggle.
   Every action drives S.state in update() with closed-form keyframes (XS.seq on the action time), so any time can be
   evaluated; the zone parts read the state and B.seq(S, id). Extra people for the set pieces are created here, hidden
   until their action runs. */
XS.part('baths', function (S) {
  var K = XS.kit, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, cyc = B.cyc, seq = XS.seq, sin = Math.sin, F = B.FFL;
  var DEF = { alv: 1.02, boil: 2.40, tep: 3.00, cold: 4.80, frig: 0.35, nat: -0.08, walv: 0.97, wcold: 0.65, cist: -2.9, surge: 0, dusk: 0, lamps: 0, rain: 0, closed: 0, k1: 0, k2: 0, k3: 0, k4: 0, doorShut: 0 };
  function restore(S, keys) { keys.forEach(function (k) { S.state[k] = DEF[k]; }); }
  function on(t, a, b) { return t >= a && t < b ? 1 : 0; }
  /* r3: action cameras. cam([[t, x, y, w], ...]) eases between keyframes on the action time */
  function cam(K) { return function (p, t) { var i; if (t <= K[0][0]) return { x: K[0][1], y: K[0][2], w: K[0][3] };
    for (i = 1; i < K.length; i++) if (t < K[i][0]) { var a = K[i - 1], b = K[i], u = (t - a[0]) / (b[0] - a[0]); u = u * u * (3 - 2 * u); return { x: a[1] + (b[1] - a[1]) * u, y: a[2] + (b[2] - a[2]) * u, w: a[3] + (b[3] - a[3]) * u }; }
    var e = K[K.length - 1]; return { x: e[1], y: e[2], w: e[3] }; }; }
  B.cam = cam;
  function during(id, a, b) { return function (t, S) { var x = B.seq(S, id); return !(x >= a && x < b); }; }

  /* ---------------- A1 stoke ---------------- */
  S.action({ id: 'stoke', label: 'Stoke the furnaces', desc: 'Fires raked up for the afternoon: heat shown about 2,000 times faster than life.', duration: 65, cooldown: 10, camera: cam([[0, 112, 0.6, 18], [12, 112, 0.6, 18], [20, 100, 4.0, 34], [65, 100, 4.0, 34]]),
    onStart: function (S) { S.state.front = 0; } });
  S.action({ id: 'heat', label: 'Show the heat', desc: 'Colour every floor, wall and pool by its temperature.', toggle: true });

  /* ---------------- A2 open the stopcocks ---------------- */
  S.action({ id: 'cocks', label: 'Open the stopcocks', desc: 'Refill the hot pool: hot from the boiler, tepid behind it, cold behind that.', duration: 40, cooldown: 5, camera: cam([[0, 106.5, 2.2, 15], [40, 107.5, 2.2, 15]]),
    update: function (p, t, S) { var st = S.state;
      st.alv = seq(t, [[0, 1.02], [3, 0.78], [5, 0.78], [27, 1.02]]); st.boil = seq(t, [[0, 2.40], [5, 2.40], [14, 2.08], [27, 1.85], [36, 2.40]]);
      st.tep = seq(t, [[0, 3.00], [9, 3.00], [27, 2.45], [34, 3.00]]); st.cold = seq(t, [[0, 4.80], [12, 4.80], [20, 4.55], [34, 4.55], [40, 4.80]]);
      st.k3 = on(t, 5, 27); st.k2 = on(t, 9, 30); st.k1 = on(t, 12, 34); st.k4 = on(t, 20, 24); st.surge = seq(t, [[0, 0], [1, 1], [6, 1], [9, 0]]); },
    onEnd: function (S) { restore(S, ['alv', 'boil', 'tep', 'cold', 'k1', 'k2', 'k3', 'k4', 'surge']); } });
  P(S, 104.6, F, function (t, S) { var a = B.seq(S, 'cocks'); return a < 3.5 ? { pose: 'haul', note: 'Pulling the waste-plug chain: the pool drops so it can be refilled hot' } : a > 18 && a < 21 ? { pose: 'crouch+inspect', note: 'Testing the water with his hand' } : { pose: 'point', note: 'Calling the levels through the wall to the foreman' }; },
    cos.att(700), -1, 'Pool attendant', null, { z: 58, hidden: during('cocks', 0, 40) });
  [0, 1, 2, 3].forEach(function (i) { P(S, 103.7 + i * 0.5, 0.75, function (t, S) { return B.seq(S, 'cocks') < 5 ? { pose: 'cheer' } : { pose: 'stand' }; }, cos.bather(710 + i), i % 2 ? -1 : 1, 'Grumbling bather', 'Standing up in the half-empty pool. "It was hot a moment ago!"', { z: 45, hidden: during('cocks', 0, 9) }); });

  /* ---------------- A3 ring the bell ---------------- */
  S.action({ id: 'bell', label: 'Ring the bell', desc: 'The eighth hour: the bronze of the baths sounds and the exercisers crowd in.', duration: 60, cooldown: 10,
    camera: (function () { var gong = cam([[0, 2.2, 2.2, 12], [3.0, 2.2, 2.2, 12]]), lead = null, lx = null;
      /* r4: after the gong, follow the lead runner (Sextus Popidius) from the street into the destrictarium, 20 m across at y 2.6 */
      return function (p, t, S) { if (t < 3.0) { lx = null; return gong(p, t); }
        if (!lead) S.people.forEach(function (q) { if (q.name === 'Sextus Popidius' && q.story) lead = q; });
        var x = lead ? (lead.wx != null ? lead.wx : lead.st.x) : 20; if (lead && lead.st.hidden && t < 12) x = lx == null ? -8 : lx;
        x = Math.max(-8, Math.min(56, x + 3)); lx = x; return { x: x, y: 2.6, w: 20 }; }; })() });

  /* ---------------- A4 stop, thief! ---------------- */
  S.action({ id: 'thief', label: 'Stop, thief!', desc: 'A cloak goes missing from the changing room. Chase him!', duration: 38, cooldown: 4,
    camera: function (p, t, S) { var best = null; S.people.forEach(function (q) { if (q.name === 'Furax' && q.st && !q.st.hidden && q._fv !== 0 && q.story) best = q; });   /* follow whichever thief actor is out */
      if (!best) S.people.forEach(function (q) { if (q.name === 'Furax' && q.st && !q.st.hidden) best = q; });
      return best ? { x: best.st.x, y: best.st.y + 1.2, w: 15 } : { x: 66, y: 2, w: 15 }; } });
  P(S, 67.6, F, cyc([['sit', 9], ['stand', 3], ['reach', 2], ['stand', 2], ['sit', 12], ['lean', 6]]), cos.tunic(730, { garmentColor: '#3b3048', hat: 'hood', hatColor: '#2c2436' }), 1, 'Loiterer', 'Never bathes. Watches the dozing capsarius, and the fine blue cloak in niche XI.', { z: 47, hidden: function (t, S) { return S.actionRunning('thief'); } });
  var RUN = [[64, F], [59.5, F], [56, F], [55.0, 0.15], [51.3, 0.15], [51.0, 0], [48.4, 0]], RUN2 = [[18.9, 0], [18.6, 0.15], [16.0, 0.15]];
  ['A', 'B'].forEach(function (V) { S.story({ name: 'A4 the bath-thief ' + V, loop: false, idleHidden: true, clock: function (t, S) { return S.actionRunning('thief') && (S.actionCount('thief') % 2 === 1) === (V === 'A') ? S.actionTime('thief') : null; }, actors: {
    th: { name: 'Furax', role: 'Bath-thief (fur balnearius)', z: 66, costume: cos.tunic(730, { garmentColor: '#3b3048', hat: 'hood', hatColor: '#2c2436' }) },
    ow: { name: 'Titus Vettius', role: 'Owner of the cloak', z: 65, costume: cos.bather(731) },
    ca: { name: 'Dama', role: 'Capsarius', costume: cos.slave(63, { garmentColor: '#8d8676' }) },
    so: { name: 'Marcus Aufidius', role: 'Soldier on leave', z: 65, costume: cos.tunic(23, { garmentColor: '#e9dfc8', belt: '#3d2c22', shoes: '#3d2c22' }) } }, script: function (a) {
    a.th.at(67.6, F, 1).pose('sit', 2, { note: 'The capsarius has nodded off' }).walkTo(68.5, F, { speed: 0.8 }).pose('reach', 1.5, { note: 'Lifting the blue cloak and a pair of red shoes from niche XI' }).carry('laundry', 'hands', '#3f6fb0')
      .walkTo(65.8, F, { speed: 1.1, note: 'Walking off, casually' }).until(8, 'stand')
      .runTo(RUN, { speed: 3.6, note: 'Running for it!' }).hide(2.6).teleport(35.7, 0).pose('fall', 0.8, { note: 'Slipping on the wet kerb of the pool. He recovers.' })
      .runTo(RUN2, { speed: 3.6 }).hide(2).teleport(4.6, 0.15).runTo(3.4, 0.15, { speed: 3.6 }).pose('fall', 0.5, { note: 'Tripped by a hobnailed boot!' }).pose('sleep', V === 'A' ? 6 : 1.4, { note: 'Sat on by a soldier' });
    if (V === 'A') a.th.carry(null).walkTo([[0.3, 0.15], [-0.1, 0], [-9.5, 0]], { speed: 0.9, note: 'Marched off to the magistrates' }).hide(5);
    else a.th.runTo([[0.3, 0.15], [-0.1, 0], [-17.5, 0]], { speed: 4.5, note: 'Wriggled free! Off down the street with the cloak' }).hide(12);
    a.ow.at(66.9, F, 1).hide(6).walkTo(68.3, F, { speed: 1.2 }).pose('cheer', 1.5, { note: 'My cloak! Stop, thief!' })
      .runTo(RUN, { speed: 3.3, note: 'After him, clutching his towel' }).hide(2.6).teleport(35.9, 0).runTo(RUN2, { speed: 3.6 }).hide(2).teleport(4.6, 0.15).walkTo(3.9, 0.15, { speed: 1.4 })
      .pose('cheer', 3, { note: 'Shaking his fist at the thief' });
    if (V === 'A') a.ow.pose('reach', 2, { note: 'Getting his cloak back' }).pose('talk', 8, { note: 'Telling the crowd all about it' });
    else a.ow.walkTo([[0.3, 0.15], [-0.1, 0], [-1.0, 0]], { speed: 1.2, note: 'Off to the shop for a scrap of lead' }).pose('reach', 1.5, { note: 'Buying a scrap of lead sheet from the shop boy' })
      .pose('write', 7, { note: 'Scratching a curse with a nail: "Whoever stole my blue cloak, man or woman, slave or free..."' }).pose('inspect', 2.5, { note: 'Folding the curse tablet, to nail it up at the shrine' }).hide(5);
    a.ca.at(68.6, F, -1).hide(9).runTo(RUN, { speed: 3.2, note: 'Chasing the thief: the clothes are his responsibility' }).hide(1.6).teleport(37.0, 0).pose('fall', 0.7, { note: 'Into the pool!' })
      .teleport(37.3, -0.2).pose('tread', 8, { note: 'In the swimming pool, fully dressed' }).walkTo([[36.8, -1.05], [36.4, -0.7], [36.0, -0.35], [35.6, 0], [33.5, 0]], { speed: 0.7, note: 'Squelching back to his bench, dripping' }).hide(5);
    a.so.at(3.95, 0.15, -1).hide(21.5).pose('lean', 2.3);
    if (V === 'A') a.so.pose('kneel', 6, { note: 'Sitting on the thief' }).walkTo([[0.3, 0.15], [-0.1, 0], [-9.2, 0]], { speed: 0.9, note: 'Marching the thief off' }).hide(5);
    else a.so.pose('kneel', 1.4, { note: 'Sitting on the thief' }).pose('cheer', 4, { note: 'He slipped out of my hands like an eel!' }).pose('talk', 8, { note: 'Telling everyone it was the oil' }).hide(4);
  } }); });
  S.mid({ z: 62, name: 'thief marks', bbox: [2, 0.4, 70, 2.8], minPx: 10 }, function (g) { var a = B.seq(S, 'thief'); if (a < 0) return;
    if (a > 7 && a < 9.5) g.text('!', 68.9, 2.35, { size: 0.3, fill: C.red, weight: 700, align: 'center' });
    if (a > 23.5 && a < 26) { g.text('!', 3.4, 1.4, { size: 0.24, fill: C.red, weight: 700, align: 'center' }); g.poly([2.6, 1.0, 2.9, 1.2, 2.8, 1.0], C.blue); } });
  S.emitter({ kind: 'spray', x: 37.2, y: -0.08, rate: 40, life: 0.6, vel: [0, 2.2], spread: 1.2, size: 0.05, minPx: 6, on: function (t, S) { var a = B.seq(S, 'thief'); return a > 16 && a < 16.8; } });

  /* ---------------- A5 drain and clean ---------------- */
  S.action({ id: 'drain', label: 'Drain and clean', desc: 'Closing time: plugs out, lamps lit, brushes out.', duration: 70, cooldown: 5, camera: cam([[0, 64, 2.5, 40], [8, 64, 2.5, 40], [62, 132, 2.5, 40], [70, 132, 2.5, 40]]),
    update: function (p, t, S) { var st = S.state;
      st.dusk = seq(t, [[0, 0], [4, 1], [66, 1], [70, 0]]); st.lamps = seq(t, [[0, 0], [1, 0], [6, 1], [66, 1], [70, 0]]); st.closed = seq(t, [[0, 0], [6, 0], [20, 1], [66, 1], [68, 0]]);
      st.frig = seq(t, [[0, 0.35], [6, 0.35], [26, -0.85], [50, -0.85], [66, 0.05], [70, 0.35]]); st.alv = seq(t, [[0, 1.02], [8, 1.02], [24, 0.5], [66, 0.5], [70, 1.02]]);
      st.walv = seq(t, [[0, 0.97], [8, 0.97], [24, 0.5], [66, 0.5], [70, 0.97]]); st.wcold = seq(t, [[0, 0.65], [8, 0.65], [24, -0.35], [66, -0.35], [70, 0.65]]);
      st.nat = seq(t, [[0, -0.08], [10, -0.08], [40, -0.6], [66, -0.6], [70, -0.08]]); st.surge = seq(t, [[0, 0], [6, 0], [9, 1], [50, 1], [60, 0]]); st.doorShut = seq(t, [[0, 0], [57, 0], [59, 1], [66, 1], [70, 0]]); },
    onEnd: function (S) { restore(S, ['dusk', 'lamps', 'closed', 'frig', 'alv', 'walv', 'wcold', 'nat', 'surge', 'doorShut']); } });
  /* the cleaning crew (12) */
  [[73.7, -0.85, 'scrub', 27, 50, 'Scrubbing the marble steps with sand and a brush'], [74.8, -0.85, 'scrub', 27, 50, 'Scrubbing the empty plunge pool'], [75.9, -0.85, 'mop', 27, 50, 'Swilling the floor of the plunge pool'],
   [103.9, 0.5, 'scrub', 25, 60, 'Scrubbing the scum line off the hot pool'], [105.0, 0.5, 'mop', 25, 60, 'Swilling the hot pool with buckets'], [96.0, F, 'mop', 12, 62, 'Mopping the hot floor toward the gully'], [99.0, F, 'mop', 12, 62, 'Mopping the hot floor'],
   [62.5, F, 'sweep', 15, 60, 'Sweeping the changing room'], [67.2, F, 'reach', 15, 60, 'Checking the niches: a forgotten sandal goes on the lost-property peg'], [12.4, 0.15, 'mop', 20, 62, 'Sluicing the latrine seats'],
   [57.3, F, 'scrub', 14, 60, 'Scraping the oily floor of the scraping room'], [139.9, -0.35, 'scrub', 25, 62, 'Scrubbing the women\'s cold basin']].forEach(function (e, i) {
    P(S, e[0], e[1], e[2], cos.att(740 + i), i % 2 ? -1 : 1, 'Cleaner', e[5], { z: 57, hidden: during('drain', e[3], e[4]) }); });
  P(S, 96.0, F, cyc([['crouch', 3], ['reach', 2]]), cos.boy(760, { garmentColor: '#8d8a84' }), -1, 'Ash-boy', 'Raking ash out through the lifting slab. Soot choking the draught is the hypocaust\'s chronic fault.', { z: 58, hidden: during('drain', 14, 46) });
  P(S, 118.0, 0.3, cyc([['reach', 3], ['inspect', 2]]), cos.slave(761), -1, 'Slave', 'Greasing and polishing the bronze boiler: the Vipasca lease demands it every 30 days.', { z: 22, hidden: during('drain', 20, 50) });
  /* dusk: a flat night tint over the building, then lamps switching on left to right */
  var LAMPS = []; [[2.0, 2.2], [3.8, 2.2], [12.4, 2.4], [17, 2.9], [24, 2.9], [32, 2.9], [52.5, 2.9], [57.3, 2.6], [61.5, 2.9], [65.4, 2.9], [69.5, 2.9], [74.8, 2.7], [80.2, 2.6], [83.2, 2.6], [87.1, 2.9],
    [92.6, 2.9], [95.5, 2.9], [98.5, 2.9], [101.5, 2.9], [104.5, 2.4], [111.0, 2.0], [115.0, 2.0], [121.5, 2.6], [124.6, 2.6], [127.2, 2.6], [130.0, 2.4], [132.2, 2.4], [135.2, 1.8], [139.8, 2.4], [143.6, 2.3]].forEach(function (p) { LAMPS.push(p); });
  S.fx({ z: 6, name: 'dusk tint + lamps', bbox: [-18, -7, 156, 12] }, function (g) {
    var st = S.state, d = st.dusk; if (d < 0.01) return; var a = B.seq(S, 'drain'), i;
    g.rect(Math.max(-18, g.view.x0), -0.3, Math.min(156, g.view.x1) - Math.max(-18, g.view.x0), 15.3, { fill: '#2a2550', alpha: 0.34 * d });
    for (i = 0; i < LAMPS.length; i++) { var p = LAMPS[i]; if (p[0] < g.view.x0 - 2 || p[0] > g.view.x1 + 2) continue; var k = XS.clamp((a - 1 - i * 0.15) / 0.4, 0, 1) * st.lamps; if (k <= 0) continue;
      g.poly([p[0] - 0.05, p[1], p[0] - 1.3, p[1] - 1.6, p[0] + 1.3, p[1] - 1.6], { fill: '#ffd98a', alpha: 0.16 * k }); g.poly([p[0], p[1] - 0.09, p[0] + 0.06, p[1], p[0], p[1] + 0.12, p[0] - 0.06, p[1]], { fill: '#ffd24a', alpha: k });
      if (g.px > 12) g.ellipse(p[0], p[1] - 0.12, 0.12, 0.05, { fill: C.terra, stroke: INK, lw: 'hair', alpha: k }); }
  });
  /* the main street door swings shut at the very end of the day */
  S.mid({ z: 61, name: 'street door leaf', bbox: [-0.1, 0.1, 1.3, 3.2], minPx: 5 }, function (g) { var k = S.state.doorShut; if (k <= 0.01) return; g.rect(0.0, 0.15, 0.6 * k, 2.85, { fill: '#6b4a2a', stroke: INK, lw: 'obj' }); if (k > 0.95) g.rect(0.0, 1.4, 0.6, 0.1, '#3a3d44'); });
  /* water swirling into the plug as a pool drains */
  S.mid({ z: 61, name: 'vortex marks', bbox: [72, -1, 141, 1.2], minPx: 14 }, function (g) { var a = B.seq(S, 'drain'); if (a < 6 || a > 26) return; var st = S.state, r = 0.12 + 0.04 * sin(g.t * 6);
    if (st.frig > -0.8) g.ellipse(74.8, st.frig, r * 1.6, 0.04, { stroke: '#f4fbfc', lw: 'fine' }); if (st.alv > 0.55) g.ellipse(104.6, st.alv, r, 0.03, { stroke: '#f4fbfc', lw: 'fine' }); if (st.wcold > -0.3) g.ellipse(139.8, st.wcold, r, 0.03, { stroke: '#f4fbfc', lw: 'fine' }); });

  /* ---------------- A6 summer shower ---------------- */
  S.action({ id: 'rain', label: 'Summer shower', desc: 'Every roof is a catchment: rain to gutters, gutters to cistern, overflow to drain.', duration: 40, cooldown: 5, camera: cam([[0, 40, 3.5, 48], [9, 40, 3.5, 48], [15, 24, 0.2, 20], [40, 24, 0.2, 20]]),
    update: function (p, t, S) { var st = S.state; st.rain = seq(t, [[0, 0], [3, 1], [28, 1], [34, 0]]); st.cist = seq(t, [[0, -2.9], [4, -2.9], [30, -2.45], [40, -2.45]]); st.surge = Math.max(st.surge, 0.5 * st.rain); },
    onEnd: function (S) { restore(S, ['rain', 'cist', 'surge']); } });
  function raining(t, S) { return S.state.rain > 0.5; }
  [[-4.5, 9, 9.5, 0.85], [35, 32, 10.5, 0.95], [113, 12, 10.5, 0.95], [148.7, 7.6, 9.5, 0.85], [66, 20, 11, 0.32], [97, 18, 11.5, 0.32], [130, 22, 10.5, 0.42]].forEach(function (r) {
    S.emitter({ kind: 'rain', x: r[0], y: r[2], box: [r[1], 0.4], rate: Math.min(130, r[1] * 4 / r[3] * 0.85), life: r[3], vel: [1.2, -11], size: 0.045, alpha: 0.95, color: '#9fbccc', streak: 0.12, name: 'rain', on: raining, bbox: [r[0] - r[1] / 2 - 1, r[2] - 12, r[0] + r[1] / 2 + 3, r[2] + 1] }); });
  [[19.3, 3.9], [50.7, 3.9], [15.3, 4.8], [54.7, 4.8], [106.9, 6.5], [119.1, 6.5], [141.7, 4.4]].forEach(function (p) { S.emitter({ kind: 'drip', x: p[0], y: p[1], rate: 12, life: 0.9, minPx: 6, on: raining }); });
  S.fx({ z: 4, name: 'rain shade + oculus column', bbox: [-18, -4, 156, 12] }, function (g) { var r = S.state.rain; if (r < 0.01) return;
    g.rect(Math.max(-18, g.view.x0), -0.4, Math.min(156, g.view.x1) - Math.max(-18, g.view.x0), 12.4, { fill: '#33405a', alpha: 0.1 * r });
    var L = S.state.frig, c = g.ctx, i; if (g.vis(74, L, 75.6, 7.6)) { g.rect(74.35, L, 0.9, 7.45 - L, { fill: '#cfe6ef', alpha: 0.12 * r }); c.beginPath(); for (i = 0; i < 9; i++) { var y = 7.45 - ((g.t * 9 + i * 0.83) % 7.4); c.moveTo(74.42 + i * 0.095, y); c.lineTo(74.45 + i * 0.095, y - 0.4); } g.paint({ stroke: '#e6f4f8', lw: 'fine', alpha: r });
      for (i = 0; i < 3; i++) { var k = (g.t * 1.3 + i / 3) % 1; g.ellipse(74.6 + i * 0.3, L, 0.05 + 0.25 * k, 0.015 + 0.03 * k, { stroke: '#f4fbfc', lw: 'hair', alpha: (1 - k) * r }); } }
  });
  /* court people run for the porticoes and steam rises off the hot roof when the sun returns */
  S.emitter({ kind: 'wisp', x: 99, y: 8.3, box: [12, 0.1], size: 0.08, life: 2.5, vel: [0.1, 0.4], strands: 5, color: '#e8e4dc', alpha: 0.6, minPx: 5, on: function (t, S) { var a = B.seq(S, 'rain'); return a > 33 && a < 40; }, bbox: [90, 7.8, 110, 11] });
  [0, 1, 2, 3, 4, 5].forEach(function (i) { var x = 20 + i * 2.7, dst = i < 3 ? 17.2 + i * 0.5 : 52.4 + (i - 3) * 0.6;
    S.story({ name: 'shelter ' + i, loop: false, idleHidden: true, clock: function (t, S) { var a = B.seq(S, 'rain'); return a >= 0 && a < 40 ? a : null; }, actors: { m: { role: 'Exerciser', costume: cos.bather(770 + i) } }, script: function (a) {
      a.m.at(x, 0, i < 3 ? -1 : 1).hide(3).note('Caught in the shower!').runTo([[i < 3 ? 18.9 : 51.0, 0], [dst, 0.15]], { speed: 3.0 }).wait(27, 'cheer', { note: 'Holding his cloak over his head under the portico, watching the eaves drip' }).hide(5);
    } }); });
});
