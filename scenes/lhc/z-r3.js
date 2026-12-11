/* LHC part — round 3 (reviews/lhc-r3.md): people who move (SDX1 airlock queue, tram boarding, tram riders),
   the beam-size inset at the collision point, the visible fill (SPS shots arriving), quench extras, crane hooks,
   room fillers and prop upgrades. The ATLAS side view itself is in z-atlas.js. */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, cap = L.cap, clamp = XS.clamp, lerp = XS.lerp, CO = L.costume;
  var TF = L.TF, BY = L.BY, TC = L.TC, CF = L.CF;
  function st(f, lw) { return { fill: f, stroke: INK, lw: lw || 'fine' }; }

  /* =========================== SDX1: the airlock queue advances ===========================
     A conveyor of 12 people through stations (front → back): lift door, token cabinet, PAD airlock, five queue places, the street door.
     S.state.qPh grows at the access rate (one person through every ~2 s while the crews go down, every 5 s later, every 9 s in beam
     when only USA15 is open); in "back to beam" it runs backwards: people come up, hang their token and leave. */
  var QX = [273.3, 270.55, 268.1, 267.0, 266.4, 265.8, 265.2, 264.6, 261.9], NQ = 12;
  S.state.qPh = 0;
  S.onUpdate(function (t, dt) {
    var s = S.state, r = s.seq === 'back' ? (s.sT > 3 && s.sT < 14 ? -1 / 1.2 : 0) : s.mode === 1 ? (s.ppl < 1 ? 1 / 2.2 : 1 / 5) : (s.seq === 'stop' ? 0 : 1 / 9);
    s.qPh += r * dt;
    s.fullT = (s.mode === 1 && s.ppl >= 1 && s.seq !== 'back') ? s.fullT + dt : 0;
  });
  function qRate() { var s = S.state; return s.seq === 'back' ? -1 : 1; }
  var QC = ['RIG', 'MUO', 'MAG', 'ELE', 'SUR', 'MUO', 'CRY', 'VAC', 'TDAQ', 'RP', 'MAG', 'TDAQ'];
  var QN = ['Queueing for the personnel airlock (PAD): one person at a time', 'Waiting for the PAD, dosimeter clipped on', 'In the queue, checking the work permit on the phone', 'In the queue, chatting about the job'];
  QC.forEach(function (code, k) {
    S.person({ costume: CO(code, 4600 + k), role: code === 'TDAQ' ? 'Trigger and DAQ expert' : ({ RIG: 'Rigger', MUO: 'Muon-system physicist', MAG: 'Magnet technician', ELE: 'Electrician', SUR: 'Surveyor', CRY: 'Cryogenics operator', VAC: 'Vacuum technician', RP: 'Radiation protection' })[code], seed: 4600 + k, z: 49,
      at: [QX[7], 0],
      pose: function (t, S) {
        var s = S.state, d = ((k - s.qPh) % NQ + NQ) % NQ, j = Math.floor(d), f = d - j, back = qRate() < 0, x, u;
        if (j >= 8) return { pose: 'stand', hidden: true, at: [QX[8], 0], facing: 1 };
        if (j >= 3 + Math.max(0, 5 - Math.floor(s.fullT / 3))) return { pose: 'stand', hidden: true, at: [QX[Math.min(7, j)], 0], facing: 1 };   // r4: the queue thins once the crews are down
        var xa = QX[j], xb = QX[j + 1], dist = Math.abs(xb - xa), T = s.mode === 1 ? (s.ppl < 1 ? 2.2 : 5) : 9, m = clamp(dist / (1.15 * (back ? 1.2 : T)), 0.25, 0.92);
        u = back ? clamp((f - (1 - m)) / m, 0, 1) : clamp((f - (1 - m)) / m, 0, 1);     // 0 = at station j, 1 = at station j+1
        // forward: u runs 1→0 as f falls (walking from j+1 to j); backward: 0→1 as f rises
        x = lerp(xa, xb, u);
        var moving = u > 0.001 && u < 0.999;
        if ((j === 0 && u < 0.25) || (j === 7 && u > 0.85)) return { pose: 'stand', hidden: true, at: [x, 0], facing: 1 };
        if (moving) return { pose: 'walk', u: x, at: [x, 0], facing: back ? -1 : 1, hidden: false, note: back ? 'Token back, heading out' : (j < 2 ? 'Through the airlock, to the lift: 80 m down' : 'Moving up the queue') };
        var beam = s.mode === 0 && !back;
        if (j === 1) return { pose: 'reach', at: [x, 0], facing: 1, hidden: false, note: back ? 'Hanging the token back in the cabinet' : 'Taking an access token: no token, no entry' };
        if (j === 2) return { pose: 'stand', at: [x, 0], facing: 1, hidden: false, note: back ? 'Out through the PAD airlock' : 'Inside the PAD airlock: iris scan and badge, one person at a time' };
        return { pose: ['stand', 'phone', 'stand', 'talk'][(k + j) % 4], at: [x, 0], facing: (k + j) % 4 === 3 ? -1 : 1, hidden: false, note: beam ? 'Going down to USA15: the service cavern stays open while beams circulate' : back ? 'Leaving SDX1 after the shift' : QN[(k + j) % 4] };
      } });
  });

  /* =========================== tram: the waiting commuters walk to a door and board =========================== */
  var DOORS = [-149.85, -141.05, -132.25];
  for (var i = 0; i < 7; i++) (function (k) {
    var hx = -149 + k * 1.6, door = DOORS.reduce(function (a, b) { return Math.abs(b - hx) < Math.abs(a - hx) ? b : a; }), t0 = 12 + k * 1.7, dur = Math.abs(door - hx) / 1.1 + 0.6, back0 = 60 + k * 9;
    S.person({ costume: XS.costume.commuter(860 + k), role: 'Waiting for the tram', seed: 860 + k, at: [hx, 0.25], facing: -1,
      pose: function (t) {
        var u = t % 150;
        if (u < t0) return { pose: k % 3 ? 'phone' : 'stand', at: [hx, 0.25], facing: -1, hidden: false, note: u > 8 ? 'The 18 is in: picking up the bag' : 'Waiting for tram 18 to Geneva' };
        if (u < t0 + dur) { var q = (u - t0) / dur, x = lerp(hx, door, q); return { pose: 'walk', u: x, at: [x, 0.25], facing: door > hx ? 1 : -1, hidden: false, note: 'Boarding tram 18' }; }
        if (u < back0) return { pose: 'stand', at: [door, 0.25], hidden: true };
        if (u < back0 + 14) { var q2 = (u - back0) / 14, x2 = lerp(-123, hx, q2); return { pose: 'walk', u: x2, at: [x2, x2 < -131 ? 0.25 : 0], facing: -1, hidden: false, note: 'Walking out of the gate to wait for the next tram' }; }
        return { pose: k % 3 ? 'phone' : 'stand', at: [hx, 0.25], facing: -1, hidden: false, note: 'Waiting for the next tram: one every 10 minutes' };
      } });
  })(i);
  /* tram riders: real figures, seated behind the windows (replaces the r2 blob passengers) */
  var riders = []; for (i = 0; i < 9; i++) riders.push({ c: XS.costume.mix(['commuter', 'office', 'physicist', 'tourist'], 5100 + i), s: 5100 + i });
  L.tramRiders = function (g, x) {
    var u = S.t % 150, n = u < 10 ? 9 : u < 26 ? Math.round(lerp(2, 9, (u - 10) / 16)) : 9, k = 0, ii, jj;
    for (ii = 0; ii < 5; ii++) { var sx = -11 + ii * 4.4 + 0.05, seatsX = ii % 2 === 0 ? [0.75, 3.55] : [0.8, 1.95, 3.1];
      g.push(); g.clipRect(sx + 0.3, 1.5, 3.7, 1.1);
      for (jj = 0; jj < seatsX.length; jj++) { if (k >= n) break; var r = riders[k % 9]; k++; K.person(g, sx + seatsX[jj], 0.6, { costume: r.c, pose: (k % 3) ? 'sit' : 'sit+read', facing: (ii + jj) % 2 ? 1 : -1, t: g.t, seed: r.s }); }
      g.pop(); }
  };

  /* =========================== fill: SPS shots arriving, squeeze pulse on the triplets =========================== */
  S.fx({ z: 8, name: 'injection shots', bbox: [-206, BY - 2, -60, BY + 6] }, function (g) {
    var s = S.state; if (L.seqT('fill') < 5 || L.seqT('fill') > 22) return; var dt = S.t - s.shotT; if (dt < 0 || dt > 3.6) return;
    var b1 = s.shotN % 2 === 0, x = b1 ? -199 + dt * 40 : -69 - dt * 40, col = b1 ? C.b1 : C.b2, d = b1 ? 1 : -1;
    g.line(x - d * 14, BY, x, BY, { stroke: col, lwWorld: 1.6, alpha: 0.35, cap: 'round' }); g.line(x - d * 8, BY, x, BY, { stroke: '#fff6c8', lwWorld: 0.5, cap: 'round' });
    g.circle(x, BY, 1.1, { fill: '#fff6c8', alpha: 0.7 });
    if (dt < 0.5) g.circle(b1 ? -199 : -69, BY, 1.5 + dt * 4, { fill: '#fff6c8', alpha: 0.6 * (1 - dt / 0.5) });
    if (g.px > 4) { var lx = clamp(x, -190, -78); g.rect(lx - 13, BY + 3.0, 26, 2.4, { fill: '#10203a', alpha: 0.85 }); L.cap(g, 'SPS shot ' + (s.shotN + 1) + ' of 12 → beam ' + (b1 ? '1 (via TI 2)' : '2 (via TI 8)') + ' · up to 144 bunches', lx, BY + 4.2, 1.1, { fill: '#fff6d8', fit: 25, minPx: 3 }); }
  });
  S.fx({ z: 8, name: 'squeeze pulse', bbox: [-60, BY - 1.5, 60, BY + 1.5], minPx: 3 }, function (g) {
    var T = L.seqT('fill'); if (T < 45 || T > 55) return; var a = 0.25 + 0.2 * Math.sin(S.t * 6);
    [-1, 1].forEach(function (sd) { g.rect(Math.min(sd * 23, sd * 55), BY - 0.7, 32, 1.4, { fill: '#9fe7ff', alpha: a }); });
    if (g.px > 5) L.cap(g, 'SQUEEZE: the triplets focus the beams from 11 m to 30 cm β*', 0, BY + 6.5, 0.9, { fill: '#1d4f96', minPx: 4 });
  });
  /* =========================== quench: the energy-extraction callout (1 GJ into resistors) =========================== */
  S.fx({ z: 9, name: 'energy extraction', bbox: [-118, -75.2, -106, -69.8] }, function (g) {
    var qt = S.state.qT; if (!(qt >= 0.5 && qt < 16)) return; var on = qt < 10 ? 1 : 1 - (qt - 10) / 6, x0 = -118, y0 = -75.2, k;
    g.rect(x0, y0, 12, 5.4, { fill: C.paper, stroke: INK, lw: 'obj', alpha: 0.95 });
    L.cap(g, 'ENERGY EXTRACTION · 1 GJ into steel resistors', x0 + 6, y0 + 4.8, 0.36, { weight: 700, fit: 11.4 });
    for (k = 0; k < 8; k++) { var gx = x0 + 0.8 + k * 1.3, heat = on * (0.6 + 0.4 * Math.sin(S.t * 3 + k)); g.rect(gx, y0 + 1.2, 1.0, 2.8, { fill: XS.col.mix('#59616e', '#ff7a1a', heat), stroke: INK, lw: 'hair' }); for (var j = 0; j < 5; j++) g.line(gx + 0.1, y0 + 1.5 + j * 0.5, gx + 0.9, y0 + 1.5 + j * 0.5, { stroke: XS.col.mix('#2b2b2b', '#ffd27a', heat), lw: 'hair' }); }
    L.cap(g, 'circuit current ' + L.fmt(S.state.E / 7000 * 11850) + ' A · decays in ~100 s (shown faster)', x0 + 6, y0 + 0.6, 0.28, { fit: 11.4, fill: '#8a2a22' });
    g.line(x0 + 6, y0, -115, -77.1, { stroke: INK, lw: 'fine', dash: [3, 3] });
  });

  /* =========================== crane hook blocks: 4 falls of rope, two sheaves, shank and a real hook =========================== */
  L.hookBlock = function (g, x, ytop, yb, sz, o) {
    o = o || {}; var w = sz, h = sz * 0.8, k, yt = yb + h;
    for (k = 0; k < 4; k++) { var rx = x - w * 0.36 + k * w * 0.24; g.line(rx, ytop, rx, yt - h * 0.25, { stroke: INK, lw: 'fine' }); }
    g.rrect(x - w / 2, yb, w, h, w * 0.08, st(C.jack, 'obj')); g.shade(x + w * 0.1, yb, w * 0.4, h, 0.14);
    if (g.px * sz > 14) { g.circle(x - w * 0.24, yt - h * 0.32, w * 0.16, st('#8a9199', 'hair')); g.circle(x + w * 0.24, yt - h * 0.32, w * 0.16, st('#8a9199', 'hair')); g.circle(x - w * 0.24, yt - h * 0.32, w * 0.04, { fill: INK }); g.circle(x + w * 0.24, yt - h * 0.32, w * 0.04, { fill: INK }); }
    var sh = sz * 0.3, r = sz * 0.22, cy = yb - sh - r;
    g.rect(x - sz * 0.06, yb - sh, sz * 0.12, sh, st('#59616e', 'hair')); g.rect(x - sz * 0.12, yb - sh * 0.4, sz * 0.24, sh * 0.25, st('#3d4654', 'hair'));
    g.arc(x, cy, r, 2.75, 7.85, { stroke: '#3d4654', lwWorld: sz * 0.11, minLw: 2, cap: 'round' });
    if (g.px * sz > 10) g.line(x - r * 0.95, cy + r * 0.4, x - r * 0.55, cy + r * 0.9, { stroke: C.hvY, lwWorld: sz * 0.04, minLw: 1 });   // safety latch
    if (o.basket) { var by = cy - r - sz * 1.5; g.line(x, cy - r, x - sz * 0.7, by + sz * 0.6, { stroke: INK, lw: 'fine' }); g.line(x, cy - r, x + sz * 0.7, by + sz * 0.6, { stroke: INK, lw: 'fine' });
      g.rect(x - sz * 0.75, by, sz * 1.5, sz * 0.6, st('#c9ced3', 'hair')); if (g.px * sz > 14) { for (k = 1; k < 5; k++) g.line(x - sz * 0.75 + k * sz * 0.3, by, x - sz * 0.75 + k * sz * 0.3, by + sz * 0.6, { stroke: '#7d8791', lw: 'hair' }); g.rect(x - sz * 0.5, by + sz * 0.6, sz * 0.4, sz * 0.2, st(C.red, 'hair')); g.rect(x + sz * 0.05, by + sz * 0.6, sz * 0.5, sz * 0.12, st('#59616e', 'hair')); } }
  };

  /* =========================== climbers on the ATLAS access-tower ladders (access only) =========================== */
  [[-12.86, 4700, 'MUO'], [12.86, 4701, 'ELE']].forEach(function (c, k) {
    S.walker({ costume: CO(c[2], c[1]), name: k ? 'Tomasz Wojcik' : 'Ines Garnier', role: k ? 'Electrician' : 'Muon-system physicist', note: 'Climbing the access tower: 25 m of cage ladder, platform every 2.6 m',
      route: [[c[0], CF], [c[0], -81.6], [c[0], -73.8], [c[0], -66]], mode: 'pingpong', speed: 1.0, offset: k * 40,
      stops: [{ i: 1, dur: 8, pose: 'inspect', note: 'At the third platform: checking a chamber gas manifold' }, { i: 2, dur: 10, pose: 'reach', note: 'Reseating an HV connector at the end of a BMS chamber' }, { i: 3, dur: 12, pose: 'write', note: 'At the top: logging the work' }],
      hidden: function (t, S) { return S.state.ppl < 0.35 + k * 0.2; }, z: 52 });
  });

  /* rubber tyre with steel rim, hub and wheel nuts (replaces the cart wheels on vehicles) */
  L.tyre = function (g, x, y, r) { g.circle(x, y, r, st('#24272c', 'obj')); g.circle(x, y, r * 0.62, st('#c9ced3', 'hair')); g.circle(x, y, r * 0.25, st('#8a9199', 'hair')); if (g.px * r > 8) { var a = [], k; for (k = 0; k < 6; k++) a.push(x + r * 0.42 * Math.cos(k * 1.047), y + r * 0.42 * Math.sin(k * 1.047)); g.dots(a, r * 0.05, { fill: '#3d4654' }); } };
  S.person({ at: [-47.3, 8.9], costume: CO('SRV', 4800), role: 'Services technician', name: 'Pauline Mercier', note: 'On the cooling-tower platform, checking the fan gearbox oil level', pose: function (t) { var u = t % 40; return u < 18 ? 'inspect' : u < 30 ? 'crouch+inspect' : 'write'; }, facing: -1 });

  /* a proper bicycle (wheels with spokes, diamond frame, saddle, bars); x = centre, y = ground */
  L.bike = function (g, x, y, col, d) {
    var r = 0.33, a = x - d * 0.52, b = x + d * 0.52, yw = y + r, bb = [x - d * 0.05, y + 0.32], st0 = [x - d * 0.18, y + 0.85], hd = [x + d * 0.38, y + 0.85];
    K.wheel(g, a, yw, r, 0, { spokes: 12 }); K.wheel(g, b, yw, r, 0, { spokes: 12 });
    g.polyline([[a, yw], bb, st0, [a, yw]], { stroke: col, lw: 'obj' }); g.polyline([bb, hd, st0], { stroke: col, lw: 'obj' }); g.line(hd[0], hd[1], b, yw, { stroke: col, lw: 'obj' });
    g.rect(st0[0] - 0.13, st0[1] + 0.08, 0.26, 0.06, { fill: '#2b2b2b' }); g.line(st0[0], st0[1], st0[0], st0[1] + 0.08, { stroke: '#2b2b2b', lw: 'fine' });
    g.line(hd[0], hd[1], hd[0] + d * 0.02, hd[1] + 0.15, { stroke: '#2b2b2b', lw: 'fine' }); g.line(hd[0] - d * 0.08, hd[1] + 0.15, hd[0] + d * 0.12, hd[1] + 0.15, { stroke: '#2b2b2b', lw: 'obj' });
    g.circle(bb[0], bb[1], 0.06, st('#8a9199', 'hair'));
  };
});
