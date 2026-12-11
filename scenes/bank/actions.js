/* BANK part — the six actions of dossier §6, the shared air-streak layer (§4.6) and the train-clock offset.
   B.trainTime(S) = S.t + S.state.toff: actions re-phase the whole timetable (roll call, follow Amara) by moving toff,
   which persists afterwards so trains never jump back. Night (engineering hours) hides all trains via B.trainsOff. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume, clamp = XS.clamp;
  var CEN = B.CEN, WC = B.WC, NOR = B.NOR, DLR = B.DLR, MON = B.MON, T = B.TLOOP, SVC = B.SVC, TR = B.TRAV;

  B.trainTime = function (S) { return S.t + (S.state.toff || 0); };
  B.trainsOff = function () { return S.state.night > 0.5; };
  /* re-phase the timetable so that train time is `target` (mod 240) right now */
  B.syncTrains = function (target) { var cur = ((S.t + S.state.toff) % T + T) % T; S.state.toff += ((target - cur) % T + T) % T; };
  function tauOf(id, t, k) { return ((t - SVC[id].arr[k] + 60) % T + T) % T - 60; }
  /* +1 while a train of this service is pushing air ahead of it, -1 while one drags air after it */
  function piston(id, t) {
    var s = 0, k;
    if (id === 'dlr') { for (k = 0; k < 2; k++) { var d = B.dlrAt(t, k).tau; if (d > -25 && d < 0) s += 1; else if (d > 124 && d < 145) s -= 1; } return clamp(s, -1, 1); }
    var sv = SVC[id]; for (k = 0; k < sv.arr.length; k++) { var ta = tauOf(id, t, k); if (ta > -25 && ta < 0) s += 1 - ta / -25 * 0.4; else if (ta > sv.dwell && ta < sv.dwell + 20) s -= 1; }
    return clamp(s, -1, 1);
  }
  function bubble(g, x, y, text, w, o) {
    if (g.px < 4) return; o = o || {}; var h = o.h || 1.7;
    g.poly([x - 0.9, y + 0.05, x + 0.1, y + 0.05, x - 1.2, y - 1.0], { fill: o.fill || '#fffdf3', stroke: INK, lw: 'fine' });
    g.rrect(x - w / 2, y, w, h, 0.45, { fill: o.fill || '#fffdf3', stroke: INK, lw: 'fine' });
    g.text(text, x, y + h / 2, { fit: w * 0.92, size: o.size || 0.75, fill: o.ink || INK, font: 'text', minPx: 3 });
  }
  B.bubble = bubble;
  var nightOn = function () { return S.actionRunning('night'); }, nightT = function () { return S.actionTime('night'); };

  /* ---------------- state integration ---------------- */
  var AIR = [   // [polyline, service]: shafts and barrels the piston gusts travel along (bottom first)
    [[[-320, -15.0], [-320, -1.6]], 'wc7'], [[[TR.bot[0], TR.bot[1] + 1.6], [TR.top[0], TR.top[1] + 1.6]], 'wc7'],
    [[[-4.2, -18.4], [-30, -3.5], [-24, -3.5], [-20.5, 0.6]], 'cenW'], [[[-44, -28], [-60.5, -18.5], [-66, -18.5]], 'cenW'],
    [[[-20, -18.4], [-140, -18.4]], 'cenW'], [[[56, -27.4], [-39, -27.4]], 'norS'], [[[30.8, -21.5], [30.8, -1.4]], 'norS'],
    [[[16, -19.5], [16, -5.4]], 'cenW'], [[[66.5, -27.9], [50, -18.4]], 'norS'], [[[88, -37.5], [88, -31.2]], 'dlr'],
    [[[131.4, -39.8], [152, -27.9]], 'dlr'], [[[92.6, -39.8], [72, -27.9]], 'dlr'], [[[201.8, -27.9], [226, -13.9], [233.8, -13.9], [257.5, -0.2]], 'norS'],
    [[[222, -27.9], [243.7, -15.4], [250, -15.4], [264.6, -7.0], [340, -7.0]], 'norS'], [[[272, -9.3], [272, -1.9]], 'norS'], [[[420, -4.3], [420, 0.4]], 'dcW']
  ];
  AIR.forEach(function (a) { a.len = XS.pathLen(a[0]); });
  S.state.airPh = AIR.map(function () { return 0; }); S.state.airAmp = AIR.map(function () { return 0; });
  S.onUpdate(function (t, dt) {
    var st = S.state, tt = B.trainTime(S), i;
    // night: fade over 6 s; static art (lit windows) redraws when crossing half
    st.dawn = clamp(st.dawn + ((nightOn() && nightT() > 75) ? 1 : -1) * dt / 8, 0, 1);
    var was = st.night; st.night = clamp(st.night + (nightOn() ? 1 : -1) * dt / 6, 0, 1); if ((was > 0.5) !== (st.night > 0.5)) S.redrawStatic();
    st.surge = S.actionRunning('surge') ? Math.min(1, st.surge + dt / 4) : Math.max(0, st.surge - dt / 20);
    var show = st.air > 0.5 || S.actionRunning('roll');
    for (i = 0; i < AIR.length; i++) {
      var s = st.night > 0.5 ? -0.5 : piston(AIR[i][1], tt), base = st.night > 0.5 ? -0.5 : 0.25;   // a slow steady exhaust between gusts
      var tgt = Math.abs(s) > 0.05 ? s : base; st.airAmp[i] += (tgt - st.airAmp[i]) * Math.min(1, dt / 1.5);
      if (show) st.airPh[i] += st.airAmp[i] * 4.5 * dt;
    }
  });

  /* ---------------- the air layer (A6, also during A2) ---------------- */
  S.fx({ z: 20, name: 'air streaks', bbox: false }, function (g) {
    if (!(S.state.air > 0.5 || S.actionRunning('roll'))) return;
    if (g.px < 1.2) return;
    var c = g.ctx, i, d, P = [0, 0];
    for (i = 0; i < AIR.length; i++) {
      var a = AIR[i], pts = a[0], bb = XS.bbox(pts, 2); if (!g.vis(bb[0], bb[1], bb[2], bb[3])) continue;
      var amp = S.state.airAmp[i], ph = S.state.airPh[i], col = amp >= 0 ? '#d8603a' : '#2f7fd0', step = 3.2;
      c.beginPath();
      for (d = ((ph % step) + step) % step; d < a.len; d += step) {
        XS.along(pts, d, P); var x0 = P[0], y0 = P[1]; XS.along(pts, Math.min(a.len, d + 1.4 * (0.4 + Math.abs(amp))), P);
        var w = 0.35 * Math.sin(d * 1.7 + i); c.moveTo(x0, y0 + w); c.lineTo(P[0], P[1] + w);
      }
      g.paint({ stroke: col, lw: Math.max(1.6, Math.min(4, g.px * 0.12)), alpha: 0.45 + 0.5 * Math.abs(amp), cap: 'round' });
      // arrowhead at the downstream end of the run shows the current direction
      if (g.px > 3 && Math.abs(amp) > 0.2) { XS.along(pts, amp > 0 ? a.len - 0.5 : 0.5, P); var Q = [0, 0]; XS.along(pts, amp > 0 ? a.len - 2 : 2, Q); var ux = P[0] - Q[0], uy = P[1] - Q[1], l = Math.hypot(ux, uy) || 1; ux /= l; uy /= l;
        g.poly([P[0] + ux * 0.8, P[1] + uy * 0.8, P[0] - uy * 0.5, P[1] + ux * 0.5, P[0] + uy * 0.5, P[1] - ux * 0.5], { fill: col, alpha: 0.8 }); }
    }
    if (S.state.air > 0.5) {
      var tags = [[-100, 3.2, 'street 9 °C'], [-40, -3.0, 'ticket hall 17 °C'], [-92, -16.6, 'Central platform about 26 °C'], [150, -38.0, 'DLR about 21 °C'], [130, -23.4, 'new Northern platform 22 °C'], [420, -5.0, 'Monument 15 °C']];
      tags.forEach(function (tg) { if (!g.vis(tg[0] - 8, tg[1] - 2, tg[0] + 8, tg[1] + 2)) return; g.rrect(tg[0] - 0.2, tg[1] - 0.45, 0.4, 1.4, 0.2, { fill: '#fff', stroke: INK, lw: 'hair' }); g.circle(tg[0], tg[1] - 0.45, 0.32, { fill: '#d4382c', stroke: INK, lw: 'hair' });
        g.text(tg[2] + ' (illustrative)', tg[0] + 0.7, tg[1] + 0.3, { size: 0.7, align: 'left', fill: '#fff', halo: '#1d2a44', minPx: 5, font: 'text' }); });
    }
  });
  // the Greathead plinth puffs with each Central/Northern gust (A6)
  S.emitter({ kind: 'wisp', x: 11, y: 3.3, rate: 3, life: 2.4, vel: [0.3, 1.0], size: 0.2, strands: 3, wind: 0.5, color: '#d8dde2', name: 'greathead puff', minPx: 3,   // r4: tunnel air from the grille: wisps, not opaque puffs
    on: function (t, S) { return S.state.air > 0.5 && (S.state.airAmp[2] > 0.4 || S.state.airAmp[5] > 0.4); } });

  /* ===================== A6 Show the air (toggle) ===================== */
  S.action({ id: 'air', label: 'Show the air', desc: 'Piston gusts from every train, pushed up the escalator barrels and shafts; fans spin up; temperatures (illustrative).', toggle: true,
    onStart: function (S) { S.state.air = 1; }, onEnd: function (S) { S.state.air = 0; } });

  /* ===================== A1 Rush-hour surge ===================== */
  S.action({ id: 'surge', label: 'Rush-hour surge', desc: '08:42 at its worst: every escalator full, crowds at the doors, staff opening extra gates.', duration: 60, cooldown: 5,
    onStart: function (S) { B.syncTrains(B.SVC.cenW.arr[0] - 20); },
    // r4: a camera so the surge is seen: travolator foot -> gateline -> Central doors -> Northern (staff directing)
    camera: function (p, a) { var K = SURGECAM, i; for (i = K.length - 1; i > 0; i--) if (a >= K[i][0]) break; return { x: K[i][1], y: K[i][2], w: K[i][3] }; } });
  var SURGECAM = [[0, -150, -12, 90], [13, -27, -3.5, 70], [27, -90, -9, 64], [43, 135, -28, 80]];
  var surgeOn = function (h) { return function () { return S.state.night > 0.5 || S.state.surge < h; }; };
  function rider(i, n, p0, p1, seed, walk) {
    var L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), off = (i + XS.hash(seed, 3) * 0.7) / n * L, sx = p1[0] > p0[0] ? 1 : -1, sp = walk ? B.SPEED + 0.7 : 0;
    S.person({ costume: B.commuter(seed), role: 'Passenger', note: walk ? 'Walking up the left-hand side' : 'Standing on the right', facing: sx,
      at: function (t) { var u = ((S.state.escS + sp * t + off) % L + L) % L / L; return [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u]; },
      pose: walk ? function (t) { return { pose: Math.abs(p1[1] - p0[1]) / L > 0.3 ? 'stairs' : 'walk', u: t * 1.4 }; } : (XS.hash(seed, 5) < 0.4 ? 'phone' : 'stand'),
      hidden: surgeOn(XS.hash(seed, 8) * 0.9), z: 52 });
  }
  var E = B.ESC, i;
  for (i = 0; i < 30; i++) rider(i, 30, TR.bot, TR.top, 5000 + i, i % 3 === 0);
  [['A', 12], ['CL', 12], ['CaL', 10], ['CaU', 10], ['Ck', 8], ['Bk', 8], ['wl', 6], ['Ek', 6]].forEach(function (q, j) {
    var e = E[q[0]]; if (e.clipY) return; for (var k = 0; k < q[1]; k++) rider(k, q[1], e.bot, e.top, 5100 + j * 40 + k, k % 4 === 1);
  });
  // Central westbound: a crowd squeezed at the doors; 8 of them get left behind and step back
  (function () {
    var x0 = CEN.stop, L = 16.25, n = 0, ci, dj;
    for (ci = 0; ci < 8; ci++) for (dj = 0; dj < 4; dj++) {
      if ((ci * 4 + dj) % 2) continue;
      [-0.6, 0.6].forEach(function (dx, m) {
        var seed = 5600 + n++, x = x0 + (ci + [0.12, 0.37, 0.63, 0.88][dj]) * L + dx * 1.3, left = n % 4 === 0;
        S.person({ costume: B.commuter(seed), role: 'Passenger', note: left ? 'Left behind: stepping back behind the yellow line for the next one' : 'Squeezed at the doors, letting people off first', facing: dx < 0 ? 1 : -1,
          at: function () { var tt = B.trainTime(S), ta = tauOf('cenW', tt, 0); for (var k = 1; k < 3; k++) { var tk = tauOf('cenW', tt, k); if (Math.abs(tk - 10) < Math.abs(ta - 10)) ta = tk; } var back = left && ta > 6 && ta < 40 ? 1.1 : 0; return [x - dx * 0.2, CEN.plat + 0.0 * back]; },
          pose: function () { return left ? 'phone' : 'stand'; },
          hidden: function () { if (S.state.night > 0.5 || S.state.surge < XS.hash(seed, 4) * 0.8) return true; if (left) return false; var tt = B.trainTime(S); for (var k = 0; k < 3; k++) { var ta = tauOf('cenW', tt, k); if (ta > 6 + m * 2 && ta < 40) return true; } return false; }, z: 53 });
      });
    }
  })();
  // Northern southbound: extra crowd and a member of staff directing them to the wide end
  for (i = 0; i < 22; i++) (function (i) { var seed = 5800 + i, x = NOR.x0 + 6 + i * 3.1 + XS.hash(seed, 1); S.person({ costume: B.commuter(seed), role: 'Passenger', note: 'Moving down towards the wide southern end', at: [x, NOR.plat], facing: 1, pose: function (t) { return { pose: 'walk', u: t * 0.6 + i }; }, hidden: surgeOn(0.2 + XS.hash(seed, 2) * 0.7), z: 52 }); })(i);
  S.person({ name: 'Denise Clarke', role: 'Station assistant', note: '"Plenty of room further along — all the way down, please."', costume: B.staff(5900), at: [96, NOR.plat], facing: 1, prop: 'baton',
    pose: function (t) { return XS.loop(t, 4) < 0.6 ? 'point' : 'wave'; }, hidden: function () { return !(S.actionRunning('surge') && S.actionTime('surge') > 30); }, z: 54 });
  // the surge must read at 7 px/m: queues back up at the travolator foot, deeper crowds on Central, Northern and W&C
  [[WC.buf - 1, -14.5, 28, 0.42, WC.plat, 'Queuing for the travolators: the Drain has just emptied'], [CEN.x0 + 4, -20, 34, 0, CEN.plat, 'Three deep on the platform'], [NOR.x0 + 3, NOR.x1 - 4, 30, 0, NOR.plat, 'The platform is full: staff are holding people upstairs']].forEach(function (q, qi) {
    for (var k = 0; k < q[2]; k++) (function (k) {
      var seed = 6600 + qi * 50 + k, x = q[3] ? q[0] - k * q[3] - XS.hash(seed, 1) * 0.3 : q[0] + (q[1] - q[0]) * (k + XS.hash(seed, 1)) / q[2];
      S.person({ costume: B.commuter(seed), role: 'Passenger', note: q[5], at: [x, q[4]], facing: q[3] ? 1 : (XS.hash(seed, 2) < 0.5 ? 1 : -1), pose: XS.hash(seed, 3) < 0.5 ? 'phone' : 'stand', z: 51,
        hidden: function () { if (S.state.night > 0.5 || S.state.surge < 0.3 + XS.hash(seed, 4) * 0.6) return true; if (qi === 1) { var tt = B.trainTime(S); for (var j = 0; j < 3; j++) { var ta = tauOf('cenW', tt, j); if (ta > 8 && ta < 30 && XS.hash(seed, 6) < 0.6) return true; } } return false; } });
    })(k);
  });
  S.fx({ z: 34, name: 'surge flags', bbox: false }, function (g) {
    if (S.state.surge < 0.2 || g.px > 30 || g.px < 4.5) return; var al = Math.min(1, S.state.surge * 1.5);
    [[-20, B.HALL.fl + 1.5, 'HOLDING AT THE GATES'], [-135, -6.0, 'TRAVOLATORS: QUEUE AT THE FOOT'], [135, NOR.plat + 7.5, 'PLATFORM FULL']].forEach(function (f) {
      var hw = f[2].length * 4.6 / g.px, v = g.view; if (f[0] - hw < v.x0 || f[0] + hw > v.x1 || f[1] < v.y0 || f[1] > v.y1) return; g.text(f[2], f[0], f[1], { px: 12, fill: '#fff', halo: '#b23a2a', font: 'display', weight: 700, minPx: 0, alpha: al }); });
  });
  // gateline: two extra gates flip to green arrows; control office mimic flashes amber; announcement bubbles
  S.fx({ z: 30, name: 'surge fx', bbox: false }, function (g, t) {
    if (!S.actionRunning('surge')) return; var at = S.actionTime('surge'), H = B.HALL;
    if (g.vis(-40, -6, 0, -1) && at > 5) [-33.2, -31.4].forEach(function (x) { g.rect(x - 0.32, H.fl + 1.25, 0.64, 0.4, { fill: '#123', stroke: INK, lw: 'hair' }); g.poly([x - 0.2, H.fl + 1.35, x - 0.2, H.fl + 1.55, x + 0.05, H.fl + 1.55, x + 0.05, H.fl + 1.62, x + 0.25, H.fl + 1.45, x + 0.05, H.fl + 1.28, x + 0.05, H.fl + 1.35], '#3ee07a'); });
    if (at > 30 && at < 45 && XS.loop(t, 0.8) < 0.5 && g.vis(-19, -5, -11, -2)) g.rect(-16.6, H.fl + 1.6, 1.8, 0.7, { fill: '#ffb21e', alpha: 0.7 });
    if (at > 30 && at < 42) { bubble(g, -95, CEN.plat + 3.4, 'Station control: please use the whole length of the platform.', 26); bubble(g, -16, H.fl + 3.1 - 0.1, 'Platforms busy: holding at the gates', 15, { h: 1.3, size: 0.6 }); }
    if (at > 35 && at < 52) bubble(g, 99, NOR.plat + 3.6, 'Move right down inside the platform, please!', 20);
  });

  // the street stairs disgorge a pulse of people about 40 s after each Central/W&C arrival
  B.HALL.stairs.forEach(function (s, si) {
    var up = s[1] > s[0] ? 1 : -1, pts = [[s[0] - up * 3, B.HALL.fl], [s[0], B.HALL.fl], [s[1], 0], [s[1] + up * 14, 0]], len = XS.pathLen(pts), P = [0, 0];
    for (var j = 0; j < 7; j++) (function (j) {
      var seed = 5950 + si * 10 + j, sp = 1.2 + XS.hash(seed, 1) * 0.4, lag = 38 + j * 1.1 + si * 2;
      function u(t) { var tt = B.trainTime(S), best = -1, k; for (k = 0; k < 3; k++) { var ta = tauOf('cenW', tt, k) - lag; if (ta >= 0 && ta * sp < len) best = ta; } return best; }
      S.person({ costume: B.commuter(seed), role: 'Passenger', note: 'Up the stairs into Bank junction with the rest of the train', z: 53,
        at: function (t) { var a = u(t); XS.along(pts, Math.max(0, a) * sp, P); return P; }, facing: up,
        pose: function (t) { var a = u(t), d = Math.max(0, a) * sp; return { pose: d > 3 && d < len - 14 ? 'stairs' : 'walk', u: d }; },
        hidden: function (t) { return S.state.night > 0.5 || S.state.surge < 0.5 || u(t) < 0; } });
    })(j);
  });

  /* ===================== A2 Roll call ===================== */
  S.action({ id: 'roll', label: 'Roll call: a train on every line', desc: 'W&C, Central, Northern, DLR, then District and Circle arrive one after another; the camera pans from line to line. Air streaks on.', duration: 75, cooldown: 5,
    onStart: function (S) { B.syncTrains(0); },
    // train time = action time (synced to 0): W&C arrives 10, Central 20, Northern 30, DLR 40, Circle/District 60
    camera: function (p, a) { var K = ROLLCAM, i; for (i = K.length - 1; i > 0; i--) if (a >= K[i][0]) break; return { x: K[i][1], y: K[i][2], w: K[i][3] }; } });
  var ROLLCAM = [[0, -222, -9, 80], [15, -80, -12, 90], [26.5, 135, -25, 90], [38, 140, -33, 80], [53, 420, -5, 100]];
  var ROLL = [['wc7', -1], ['cenW', 1], ['norS', 1], ['dcW', 1], ['dcE', 1]];
  S.fx({ z: 31, name: 'roll captions', bbox: false }, function (g) {
    if (!S.actionRunning('roll') || g.px < 2.5) return; var tt = B.trainTime(S);
    ROLL.forEach(function (r) {
      var id = r[0], sv = SVC[id], k = B.atPlatform(id, tt); if (!k) return; var s = B.trainAt(id, tt, k - 1), st = s.st, x = s.x0 + st.len / 2, y = sv.rail + st.h + 1.2 + (sv.far ? 3.2 : 0);
      if (!g.vis(x - 40, y - 3, x + 40, y + 3)) return;
      var name = (id === 'dcW' || id === 'dcE') ? (st === B.STOCK.district ? 'District · ' : 'Circle · ') + st.name : st.name;
      bubble(g, x, y, name, Math.max(16, name.length * 0.55), { fill: '#1d2f6f', ink: '#fff' });
      if (s.tau > sv.dwell - 5 && s.tau < sv.dwell - 1) g.text('beep-beep-beep', s.x0 + st.len * 0.3, sv.rail + st.h + 0.5, { size: 0.9, fill: '#fff', halo: '#1d2a44', minPx: 4, font: 'display' });
    });
    for (var k = 0; k < 2; k++) { var d = B.dlrAt(tt, k); if (d.door > 0 && d.tau < 40) { var x = d.x0 + B.STOCK.dlr.len / 2; bubble(g, x, DLR.rail + 4.6, B.STOCK.dlr.name, 22, { fill: '#1d2f6f', ink: '#fff' }); } }
  });
  // Central: flange sparks as the train squeals round the unseen curve into the platform
  for (i = 0; i < 3; i++) (function (k) {
    S.emitter({ kind: 'spark', rate: 18, life: 0.5, name: 'central sparks ' + k, minPx: 4, bbox: [CEN.x0 - 10, CEN.rail - 1, CEN.x1 + 10, CEN.rail + 2],
      at: function () { var s = B.trainAt('cenW', B.trainTime(S), k); return [s.x0 + 2.4, CEN.rail + 0.15]; },
      on: function () { if (B.trainsOff()) return false; var ta = tauOf('cenW', B.trainTime(S), k); return ta > -9 && ta < -0.5; } });
  })(i);

  /* ===================== A3 Engineering hours ===================== */
  S.action({ id: 'night', label: 'Engineering hours', desc: '01:10: last trains gone, current off, escalators stopped, the night gangs at work. Toggle off for 08:42.', toggle: true });
  var gang = function (t0, t1) { t1 = t1 || 77; return function () { return !(nightOn() && nightT() > t0 && nightT() < t1 && S.state.night > 0.5); }; };   // gangs clear the track at 04:40 (t 75)
  // public lighting dims to about 40 %
  S.fx({ z: -10, name: 'night dim', bbox: false }, function (g) { var n = S.state.night; if (n < 0.02) return; var v = g.view; g.rect(v.x0, Math.max(v.y0, -50), v.x1 - v.x0, Math.max(0, Math.min(v.y1, -0.5) - Math.max(v.y0, -50)), { fill: '#0b1030', alpha: 0.5 * n }); });
  // current-rail indicator boxes at each headwall: 3 lamps, dark while the current is off
  var IND = [[WC.x0 + 1.5, WC.rail], [CEN.x1 - 1.5, CEN.rail], [NOR.x0 + 2, NOR.rail], [DLR.x1 - 2, DLR.rail], [MON.x0 + 3, MON.rail]];
  S.mid({ z: 45, name: 'current indicators', bbox: false, minPx: 5 }, function (g) {
    if (!nightOn() || nightT() < 10) return; var on = nightT() > 80;
    IND.forEach(function (p) { if (!g.vis(p[0] - 2, p[1] - 1, p[0] + 2, p[1] + 2)) return; g.rect(p[0] - 0.4, p[1], 0.8, 0.45, { fill: '#2b2f3a', stroke: INK, lw: 'hair' }); for (var j = 0; j < 3; j++) g.circle(p[0] - 0.24 + j * 0.24, p[1] + 0.3, 0.08, on ? '#7dff9a' : '#3a3d44'); });
  });
  // Central gang (8): lamps along the track, ultrasonic rail-test trolley, insulator change at x -90
  for (i = 0; i < 5; i++) (function (i) { var x0 = -20 - i * 22; S.person({ role: 'Track patroller', note: 'Walking the four-foot of the Central line with a lamp, looking at every rail joint', costume: Cs.engineerHiVis(6000 + i, { hat: 'hardhat' }), prop: 'lantern', at: function (t) { return [patX(i, t), CEN.rail - 0.25]; }, facing: function (t) { return XS.loop(t + i * 7, 60) < 0.5 ? -1 : 1; }, pose: function (t) { return { pose: 'walk', u: t * 0.6 }; }, hidden: gang(15), z: 46 }); })(i);
  var trolleyX = function (t) { return -20 - 115 * XS.pingpong(t, 230); };
  S.person({ name: 'Chidi Okafor', role: 'Rail flaw detection', note: 'Pushing the ultrasonic test trolley at walking pace: it listens for cracks inside the rail', costume: Cs.engineerHiVis(6010, { hat: 'hardhat' }), at: function (t) { return [trolleyX(t) + 1.0 * (XS.loop(t, 230) < 0.5 ? 1 : -1), CEN.rail]; }, facing: function (t) { return XS.loop(t, 230) < 0.5 ? -1 : 1; }, pose: function (t) { return { pose: 'push', u: t }; }, hidden: gang(15), z: 47 });
  S.mid({ z: 46, name: 'rail-test trolley', bbox: [CEN.x0, CEN.rail - 0.5, CEN.x1, CEN.rail + 1.5] }, function (g, t) { if (gang(15)()) return; var x = trolleyX(t); g.rect(x - 0.6, CEN.rail + 0.2, 1.2, 0.45, { fill: '#f2c230', stroke: INK, lw: 'fine' }); g.line(x + (XS.loop(t, 230) < 0.5 ? 0.6 : -0.6), CEN.rail + 0.6, x + (XS.loop(t, 230) < 0.5 ? 1.0 : -1.0), CEN.rail + 1.1, { stroke: INK, lw: 'fine' }); g.circle(x - 0.4, CEN.rail + 0.15, 0.13, '#333'); g.circle(x + 0.4, CEN.rail + 0.15, 0.13, '#333'); if (g.px > 20) g.rect(x - 0.3, CEN.rail + 0.5, 0.35, 0.2, '#7dff9a'); });
  [['kneel+hammer', -90.6, 1], ['crouch+inspect', -89.2, -1]].forEach(function (q, j) { S.person({ role: 'Track fitter', note: 'Changing a cracked porcelain insulator under the negative rail', costume: Cs.engineerHiVis(6020 + j, { hat: 'hardhat' }), at: [q[1], CEN.rail], facing: q[2], pose: q[0], hidden: gang(18), z: 46 }); });
  // work lights: pools of lamplight round the patrollers' lamps, two tripod floodlights over the rail gang, the truss lamp
  var patX = function (i, t) { return -20 - i * 22 - 18 * XS.pingpong(t + i * 7, 60); };
  S.fx({ z: -8, name: 'night work light', bbox: false, minPx: 3 }, function (g, t) {
    if (!nightOn() || S.state.night < 0.5) return; var a = nightT(), i;
    function pool(x, y, rx, ry, k) { g.ellipse(x, y - 0.8, rx * 1.5, Math.min(ry, 0.9), { fill: '#ffd98a', alpha: 0.36 * k }); }   // on the floor / four-foot, below the workers' faces   // r4: one flat warm patch, big enough to read at 7 px/m
    if (a > 15 && a < 77) { for (i = 0; i < 5; i++) { var x = patX(i, t); if (g.vis(x - 4, CEN.inv, x + 4, CEN.crown)) pool(x + 0.3, CEN.rail + 0.9, 2.6, 1.4, 1); } var tx = trolleyX(t); if (g.vis(tx - 4, CEN.inv, tx + 4, CEN.crown)) pool(tx, CEN.rail + 0.6, 2.2, 1.0, 0.9); pool(-90, CEN.rail + 1.0, 3.0, 1.5, 1); }
    if (a > 40 && a < 77 && g.vis(115, NOR.inv, 150, NOR.crown)) { [124, 141].forEach(function (x) {
      g.line(x, NOR.plat, x, NOR.plat + 2.6, { stroke: '#2a2d36', lw: 'fine' }); g.line(x, NOR.plat + 2.6, x - 0.5, NOR.plat, { stroke: '#2a2d36', lw: 'fine' }); g.line(x, NOR.plat + 2.6, x + 0.5, NOR.plat, { stroke: '#2a2d36', lw: 'fine' });
      g.rect(x - 0.3, NOR.plat + 2.6, 0.6, 0.35, { fill: '#f2c230', stroke: INK, lw: 'hair' }); g.rect(x - 0.25, NOR.plat + 2.65, 0.5, 0.12, '#fffbe0');
      g.poly([x - 0.3, NOR.plat + 2.65, x + 0.3, NOR.plat + 2.65, x + 5, NOR.rail - 0.2, x - 5, NOR.rail - 0.2], { fill: '#fff3c0', alpha: 0.16 }); }); }
    if (a > 15 && a < 77) pool(-7.5, -19.6, 3.2, 1.8, 1);
    if (a > 40 && a < 77) [124, 133, 141].forEach(function (x) { if (g.vis(x - 6, NOR.inv, x + 6, NOR.crown)) pool(x, NOR.plat + 0.9, 3.4, 1.5, 1); });
    if (a > 15 && a < 77) for (i = 0; i < 3; i++) { var cx = -250 + i * 22 + 8 * XS.pingpong(t * 0.6 + i * 5, 50); if (g.vis(cx - 4, WC.inv, cx + 4, WC.crown)) pool(cx, WC.rail + 0.9, 2.4, 1.2, 1); }
    if (a > 15) { var sx = scrubX(t); if (g.vis(sx - 5, NOR.inv, sx + 5, NOR.crown)) pool(sx, NOR.plat + 0.8, 3.0, 1.2, 0.9); }
  });
  // Northern new tunnel: battery works locomotive with two flat wagons, a 9 m rail unloaded on rollers
  var locoFront = function () { var a = nightT(); return a > 80 ? 120 - 2.2 * (a - 80) : Math.min(120, 70 + 2 * (a - 15)); };
  S.mid({ z: 32, name: 'works train', bbox: [NOR.x0, NOR.rail - 0.5, NOR.x1, NOR.rail + 4] }, function (g) {
    if (gang(15, 140)()) return; var f = locoFront(), r = NOR.rail; g.push(); g.clipRect(NOR.x0, r - 0.5, NOR.x1 - NOR.x0, 5);
    g.rect(f - 16, r + 0.35, 16, 2.3, { fill: '#e9b51f', stroke: INK, lw: 'obj' }); g.rect(f - 2.2, r + 1.3, 1.6, 0.9, '#9fc0cc'); g.rect(f - 15.4, r + 1.3, 1.6, 0.9, '#9fc0cc'); g.rect(f - 12, r + 0.6, 8, 1.3, { fill: '#c99a14', stroke: INK, lw: 'hair' });
    for (var j = 0; j < 4; j++) g.circle(f - 14 + j * 4, r + 0.35, 0.4, { fill: '#3a3f4c', stroke: INK, lw: 'hair' });
    g.circle(f - 0.1, r + 0.9, 0.12, '#fffbe0');
    for (var w = 0; w < 2; w++) { var x0 = f - 16.6 - (w + 1) * 10.4; g.rect(x0, r + 0.5, 10, 0.4, { fill: '#5a5f6b', stroke: INK, lw: 'fine' }); g.circle(x0 + 1.5, r + 0.35, 0.33, '#3a3f4c'); g.circle(x0 + 8.5, r + 0.35, 0.33, '#3a3f4c'); if (w === 0) for (var q = 0; q < 4; q++) g.rect(x0 + 0.3, r + 0.9 + q * 0.14, 9.4, 0.12, '#8a8f99'); }
    g.pop();
    if (nightT() > 40 && nightT() < 80) { g.rect(126, NOR.plat + 0.2, 9, 0.16, { fill: '#8a8f99', stroke: INK, lw: 'hair' }); for (var rr = 0; rr < 4; rr++) g.circle(127 + rr * 2.3, NOR.plat + 0.1, 0.1, '#444'); }
  });
  [['haul', 125.5, 1], ['haul', 128, 1], ['lever', 131, -1], ['point', 136, -1], ['crouch+inspect', 133.5, 1], ['talk', 139, -1]].forEach(function (q, j) { S.person({ role: 'Permanent-way gang', note: 'Unloading a 9 m length of rail from the works train', costume: Cs.engineerHiVis(6030 + j, { hat: 'hardhat' }), at: [q[1], NOR.plat], facing: q[2], pose: q[0], hidden: gang(40), z: 47 }); });
  // W&C tunnel cleaning; a mouse steals a crisp
  for (i = 0; i < 3; i++) (function (i) { S.person({ role: 'Tunnel cleaner', note: 'Litter-picking the invert: crisp packets, a glove, two umbrellas', costume: Cs.cleaner(6040 + i, [{ tabard: C.hivis, hair: '#2a2420', skin: '#8a5a3a' }, { tabard: C.hivis, hair: '#b0b0b0', skin: '#e7bf9e', hat: 'bandana', hatColor: '#2a62b0' }, { tabard: C.hivis, hair: '#a34a2a', skin: '#e7bf9e' }][i]), carry: 'sack', prop: 'tool', at: function (t) { return [-250 + i * 22 + 8 * XS.pingpong(t * 0.6 + i * 5, 50), WC.rail]; }, facing: 1, pose: function (t) { return XS.loop(t + i, 6) < 0.5 ? 'reach' : { pose: 'walk', u: t * 0.4 }; }, hidden: gang(15), z: 46 }); })(i);
  // escalator bank A: steps out, inspection lamp in the truss
  [['crouch+inspect', -6.5, -1], ['kneel+hammer', -8.4, 1], ['carryStand', -29, -1], ['stand', -31.5, 1]].forEach(function (q, j) { S.person({ role: 'Escalator fitter', note: j < 2 ? 'Twelve steps are out of bank A\'s middle machine: checking the step chain' : 'Stacking the removed steps by the machine room', costume: Cs.technician(6050 + j, { garment: 'overalls', garmentColor: '#2a3a6a' }), carry: q[0] === 'carryStand' ? 'box' : undefined, at: [q[1], j < 2 ? B.ESC.A.bot[1] : B.HALL.fl], facing: q[2], pose: q[0], hidden: gang(15), z: 47 }); });
  S.fx({ z: 5, name: 'truss lamp', bbox: [-12, -21, 0, -15] }, function (g, t) { if (gang(15)()) return; g.circle(-7.5, -19.2, 1.4, { fill: '#fff3b0', alpha: 0.18 + 0.04 * Math.sin(t * 9) }); g.circle(-7.5, -19.2, 0.18, '#fff7cf'); });
  // ride-on scrubber on the Northern platform, leaving a wet shine
  var scrubX = function (t) { return 86 + 96 * XS.pingpong(t, 160); };
  S.mid({ z: 47, name: 'scrubber', bbox: [80, NOR.plat - 0.2, 190, NOR.plat + 2.5] }, function (g, t) { if (gang(15, 1e9)()) return; var x = scrubX(t), d = XS.loop(t, 160) < 0.5 ? 1 : -1; g.rect(Math.min(x, x - d * 14), NOR.plat + 0.01, 14, 0.05, { fill: '#e8f6ff', alpha: 0.6 }); g.rrect(x - 0.8, NOR.plat + 0.12, 1.6, 0.75, 0.15, { fill: '#2a7fc0', stroke: INK, lw: 'fine' }); g.circle(x - 0.5, NOR.plat + 0.12, 0.12, '#222'); g.circle(x + 0.5, NOR.plat + 0.12, 0.12, '#222'); g.line(x + d * 0.5, NOR.plat + 0.85, x + d * 0.6, NOR.plat + 1.3, { stroke: INK, lw: 'fine' }); });
  S.person({ role: 'Night cleaner', note: 'Driving the ride-on scrubber down the platform', costume: Cs.cleaner(6060), at: function (t) { return [scrubX(t) - 0.1, NOR.plat + 0.75]; }, facing: function (t) { return XS.loop(t, 160) < 0.5 ? 1 : -1; }, pose: 'sit', hidden: gang(15, 1e9), z: 48 });
  for (i = 0; i < 5; i++) (function (i) { S.person({ role: 'Night cleaner', note: ['Mopping round the benches', 'Wiping the platform-edge doors... there are none here, so the handrails', 'Emptying the bins', 'Scraping chewing gum off the terrazzo', 'Polishing the brass of the 1933 lamps'][i], costume: Cs.cleaner(6061 + i), at: [[60, 150, 230, 300, 280][i], [B.LOBBY.fl, NOR.plat, -29.5, B.LINK.fl, -1.8][i]], facing: i % 2 ? 1 : -1, pose: ['mop', 'scrub', 'reach', 'crouch', 'mop'][i], hidden: gang(15, 1e9), z: 47 }); })(i);
  // gates: red crosses while the station is shut; staff unlock them at 04:40 (green arrows)
  var GATES = [[-35, B.HALL.fl], [-34.5, B.HALL.fl], [-5, B.HALL.fl], [-4.5, B.HALL.fl], [-284.9, -9.5], [-285.6, -9.5], [268, -1.8], [268.6, -1.8], [269.2, -1.8], [346, -2.7], [346.6, -2.7]];
  S.fx({ z: 33, name: 'gate crosses', bbox: false, minPx: 4 }, function (g) {
    if (!nightOn() || S.state.night < 0.5) return; var open = nightT() > 82;
    GATES.forEach(function (p) { var x = p[0], y = p[1] + 1.15; if (!g.vis(x - 1, y - 1, x + 1, y + 1)) return; g.rect(x - 0.22, y, 0.44, 0.36, { fill: '#15171c', stroke: INK, lw: 'hair' });
      if (open) g.poly([x - 0.14, y + 0.12, x + 0.02, y + 0.12, x + 0.02, y + 0.05, x + 0.16, y + 0.18, x + 0.02, y + 0.31, x + 0.02, y + 0.24, x - 0.14, y + 0.24], '#3ee07a');
      else { g.line(x - 0.13, y + 0.05, x + 0.13, y + 0.31, { stroke: '#ff3b30', lw: 1.6 }); g.line(x + 0.13, y + 0.05, x - 0.13, y + 0.31, { stroke: '#ff3b30', lw: 1.6 }); } });
    if (nightT() > 75 && nightT() < 90) bubble(g, -20, B.HALL.fl + 3.2, '04:40 — current on, gates unlocked, first trains running empty', 22, { h: 1.3, size: 0.6 });
  });
  // 04:40: the first trains of the day run through empty, headlights on, to take up service
  [['central', CEN.rail, -1, CEN.x1, B.J1, 82, 9, [B.J1, CEN.x1]], ['northern', NOR.rail, 1, 20, B.F2, 86, 9, [NOR.x0, NOR.x1]], ['wc', WC.rail, 1, -345, WC.stop, 80, 6, [-345, WC.buf]]].forEach(function (q) {
    var st = B.STOCK[q[0]], len = st.n * st.L;
    S.mid({ z: 31, name: 'first train ' + q[0], bbox: [q[7][0], q[1] - 0.5, q[7][1], q[1] + 4] }, function (g) {
      if (!nightOn() || nightT() < q[5]) return; var a = nightT() - q[5], d = q[6] * a, x0 = q[2] > 0 ? q[3] - len + d : q[3] - d;
      if (q[0] === 'wc') x0 = Math.min(x0, q[4] - len);           // runs in and stops at the buffers
      g.push(); g.clipRect(q[7][0], q[1] - 0.5, q[7][1] - q[7][0], 5); drawT(g, st, x0, q[1], { dir: q[2], v: 5, s: x0, empty: true }); g.pop();
    });
  });
  var drawT = function (g, st, x0, r, o) { B.drawTrain(g, st, x0, r, o); };
  // a fox trots down King William Street
  S.person({ name: 'Fox', role: 'Urban fox', note: 'Trotting down an empty King William Street at 2 a.m.', critter: 'dog', critterOpts: { color: '#c8622a', h: 0.42 }, at: function () { var a = nightT(), x = 200 - 140 * clamp((a - 40) / 50, 0, 1); return [x, B.ground(x)]; }, facing: -1, pose: function (t) { return { pose: 'walk', u: t * 1.6 }; }, hidden: function () { var a = nightT(); return !(nightOn() && a > 40 && a < 90); }, z: 55 });

  /* ===================== A4 Follow Amara ===================== */
  S.action({ id: 'amara', label: 'Follow Amara: DLR → Central', desc: 'One commuter\'s 3½-minute change from the deepest platform to the Central line, by the 2022 link.', duration: 236, cooldown: 3,
    onStart: function (S) { B.syncTrains(42); },
    // the action camera tracks whichever of her two figures is visible (the near one, or the far-layer double on the
    // concourse); inside the far escalator barrel it keeps tracking her computed position, marked by a chevron
    camera: function () { var q = B.amaraPos(); return q ? { x: q[0], y: q[1] + 1.2, w: 36 } : null; } });
  B.amaraPos = function () {
    var p = B.amara, f = B.amaraF; if (!p || !S.actionRunning('amara')) return null; S._evalPerson(p);
    if (p.st.hidden && f && S._evalPerson(f)) return [f.st.x, f.st.y, 'far'];
    return [p.st.x, p.st.y, p.st.hidden ? 'hidden' : 'near'];
  };

  // breadcrumb trail and ticker: positions sampled into S.state while the action runs (so a rewind clears them)
  S.state.trail = []; S.state.amWalk = 0;
  S.onUpdate(function (t) {
    var st = S.state; if (!S.actionRunning('amara')) { if (st.trail.length && !S.actionRunning('amara')) { st.trail.length = 0; st.amWalk = 0; } return; }
    var q = B.amaraPos(); if (!q) return; if (q[2] === 'hidden' && st.trail.length === 0) return; var x = q[0], y = q[1], n = st.trail.length; st.amHid = q[2] === 'hidden';
    if (n === 0 || Math.hypot(x - st.trail[n - 2], y - st.trail[n - 1]) > 1.2) { if (n) st.amWalk += Math.hypot(x - st.trail[n - 2], y - st.trail[n - 1]); st.trail.push(x, y); }
  });
  S.overlay({ labels: false }, function (c, W, H) {
    if (!S.actionRunning('amara') || !B.amTxt) return; var txt = 'Amara  ·  ' + B.amTxt;
    c.save(); c.font = '600 13px ' + (XS.fonts && XS.fonts.mono || 'monospace'); var w = c.measureText(txt).width + 28, x = (W - w) / 2, y = H - 46;
    c.fillStyle = 'rgba(29,74,74,0.92)'; c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, 26, 13); else c.rect(x, y, w, 26); c.fill();
    c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(txt, x + 14, y + 13); c.restore();
  });
  S.fx({ z: 40, name: 'amara trail', bbox: false }, function (g) {
    var tr = S.state.trail; if (!S.actionRunning('amara') || tr.length < 4) return; var c = g.ctx, i;
    c.beginPath(); c.moveTo(tr[0], tr[1] + 0.15); for (i = 2; i < tr.length; i += 2) c.lineTo(tr[i], tr[i + 1] + 0.15); g.paint({ stroke: '#2f8f8a', lw: 2.4, dash: [6, 4], alpha: 0.85, cap: 'round' });
    var n = tr.length, x = tr[n - 2], y = tr[n - 1], climb = Math.max(0, y - tr[1]), el = Math.max(0, S.actionTime('amara')), m = Math.floor(el / 60), s = Math.floor(el % 60);
    var txt = Math.round(S.state.amWalk) + ' m travelled · ' + climb.toFixed(1) + ' m climbed · ' + m + ':' + (s < 10 ? '0' : '') + s;
    B.amTxt = txt;   // r4: drawn as a screen-fixed pill (overlay below), so it never overprints signs and boards
    var hq = B.amaraPos(); if (hq && g.px > 6) { var hx = hq[0], hy = hq[1] + (hq[2] === 'far' ? -0.1 : 0), b = Math.sin(S.t * 5) * 0.1, k = Math.max(1, 12 / g.px);
      g.poly([hx - 0.3 * k, hy + 2.25 + b, hx + 0.3 * k, hy + 2.25 + b, hx, hy + 1.85 + b], { fill: '#2f8f8a', stroke: INK, lw: 'fine' });
      if (hq[2] === 'hidden') g.text('Amara, inside the escalator barrel', hx, hy + 2.7 + b, { px: 12, fill: '#fff', halo: '#1d4a4a', font: 'text', minPx: 0 }); }
  });

  /* ===================== A5 Service announcement (pigeon) ===================== */
  S.action({ id: 'pigeon', label: 'Service announcement', desc: 'The Waterloo & City is held while a pigeon is coaxed out of the tunnel. Nobody runs.', duration: 45, cooldown: 5,
    onStart: function (S) { B.syncTrains(B.SVC.wc7.arr[0] + B.SVC.wc7.dwell + 5); },
    camera: function () { return { x: B.pigeonCamX(), y: -14.2, w: 34 }; } });
  B.pigeonCamX = function () { var a = pa(); if (a < 3) return -255; var p = B.pigeonAt(); return clamp(p[0] + 4, -258, -176); };
  var pa = function () { return S.actionTime('pigeon'); }, pOn = function () { return S.actionRunning('pigeon'); };
  B.pigeonAt = function () { var a = pa(); return XS.seq(a, [[3, [-263, WC.rail]], [21, [-252, WC.rail]], [22.2, [-250.6, WC.plat], 'out'], [25.5, [-246.5, WC.plat]], [26.3, [-245.4, WC.plat + 0.48], 'out'], [28.3, [-245.4, WC.plat + 0.48]], [29.2, [-242.2, WC.plat], 'out'], [33, [-226, WC.plat]], [34.6, [-181, WC.plat]], [45, [B.TRAV.bot[0] + (B.TRAV.top[0] - B.TRAV.bot[0]) * 0.085, B.TRAV.bot[1] + (B.TRAV.top[1] - B.TRAV.bot[1]) * 0.085]]]); };
  S.mid({ z: 56, name: 'pigeon', bbox: [WC.x0 - 2, WC.inv, -168, WC.plat + 5] }, function (g, t) {
    if (!pOn() || pa() < 3 || pa() > 45) return; var p = B.pigeonAt(), a = pa(), fly = (a > 21 && a < 22.2) || (a > 25.5 && a < 26.3) || (a > 28.3 && a < 29.2) || (a > 33 && a < 34.6), bob = fly ? 0 : Math.abs(Math.sin(t * 9)) * 0.03, x = p[0], y = p[1] + bob, s = 1;
    g.ellipse(x, y + 0.17, 0.17, 0.1, { fill: '#8a919e', stroke: INK, lw: 'hair' }); g.circle(x + 0.15 * s, y + 0.29, 0.065, { fill: '#7a8190', stroke: INK, lw: 'hair' }); g.poly([x + 0.2, y + 0.29, x + 0.26, y + 0.27, x + 0.2, y + 0.26], '#d9a050');
    if (g.px > 30) g.circle(x + 0.12, y + 0.24, 0.035, '#5fae8a');
    if (g.px < 45) { var rr = 9 / g.px + 0.3; g.circle(x + 0.05, y + 0.2, rr, { stroke: '#c8402f', lw: 1.6 }); g.text('pigeon', x + 0.05, y + 0.2 + rr + 7 / g.px, { px: 11, fill: '#fff', halo: '#8f2a20', font: 'text', minPx: 0 }); }
    if (fly) { var fl = Math.sin(t * 30) * 0.15; g.poly([x - 0.05, y + 0.2, x - 0.25, y + 0.35 + fl, x + 0.05, y + 0.22], { fill: '#9aa1ad', stroke: INK, lw: 'hair' }); }
    else { g.line(x - 0.02, y + 0.08, x - 0.03, y, { stroke: '#c0606a', lw: 'hair' }); g.line(x + 0.04, y + 0.08, x + 0.05, y, { stroke: '#c0606a', lw: 'hair' }); g.poly([x - 0.15, y + 0.17, x - 0.3, y + 0.2, x - 0.15, y + 0.12], '#6a7180'); }
  });
  // the next W&C train is held at a red signal in the tunnel, headlights on, until the pigeon is clear
  S.mid({ z: 30, name: 'held W&C train', bbox: [-345, WC.rail - 0.5, -284, WC.rail + 4] }, function (g) {
    if (!pOn()) return; var a = pa(), st = B.STOCK.wc, len = st.n * st.L, x0 = -302 - len + (a > 38 ? 5 * (a - 38) : 0);
    g.push(); g.clipRect(-345, WC.rail - 0.5, 60.6, 5); B.drawTrain(g, st, x0, WC.rail, { dir: 1, v: a > 38 ? 8 : 0.5, s: x0 }); g.pop();
    if (a < 38 && g.px > 4) bubble(g, -306, WC.rail + 4.2, 'Held at the signal', 9, { h: 1.0, size: 0.55 });
  });
  S.story({ name: 'pigeon wrangler', clock: function (t, S) { return S.actionRunning('pigeon') ? S.actionTime('pigeon') : null; }, idleHidden: true, loop: false,
    actors: { st: { name: 'Bernie Walsh', role: 'Customer service assistant', costume: B.staff(6100), carry: 'box' }, tour: { role: 'Tourist', costume: Cs.tourist(6101) }, w1: { role: 'City worker', costume: B.commuter(6102) }, w2: { role: 'City worker', costume: B.commuter(6103) } },
    script: function (a) {
      a.st.at(-228, WC.plat, -1).note('Off to rescue a pigeon with a cardboard box and a litter picker').prop('tool').walkTo(-244.3, WC.plat, { speed: 0.6 }).pose('crouch', 2.5, { note: 'Easing the box down over the pigeon...' })
        .pose('reach', 1.2, { note: '...and missing.' }).wait(1.5, 'stand', { note: 'Following at a polite distance' }).walkTo(-236, WC.plat, { speed: 0.9 }).wait(8, 'stand');
      a.tour.at(-238, WC.plat, -1).note('Photographing the pigeon').wait(4, 'stand').pose('photo', 18).pose('cheer', 3).wait(20, 'photo');
      a.w1.at(-205, WC.plat, 1).note('"I\'ll walk it." Off up the travolator on foot').wait(6, 'phone').walkTo([[-181, WC.plat], [-150, -13.2]], { speed: 1.5 }).hide(30);
      a.w2.at(-203, WC.plat, 1).note('Sighs, and follows her colleague up the slope').wait(9, 'stand').walkTo([[-181, WC.plat], [-155, -13.9]], { speed: 1.4 }).hide(30);
    } });
  S.fx({ z: 32, name: 'pigeon bubbles', bbox: [WC.x0 - 60, WC.inv, TR.top[0] + 5, TR.top[1] + 8] }, function (g) {
    if (!pOn()) return; var a = pa();
    var bx = B.pigeonCamX() + 3;
    if (a < 24) { bubble(g, bx, WC.plat + 3.3, 'The Waterloo & City line is suspended while we coax a pigeon out of the tunnel.', 26); bubble(g, -134, -8.6, 'Waterloo & City: suspended (pigeon)', 18, { h: 1.3, size: 0.6 }); }
    else if (a > 36) bubble(g, bx, WC.plat + 3.3, 'Good service has resumed on the Waterloo & City line. The pigeon is travelling without a ticket.', 28);
    if (a > 5 && a < 30 && g.px > 10) { [-212, -205, -197].forEach(function (x, j) { g.text('sigh', x, WC.plat + 2.3 + 0.2 * Math.sin(a * 2 + j), { size: 0.45, fill: '#5a6480', font: 'text', minPx: 5, alpha: 0.8 }); }); }
  });
});
