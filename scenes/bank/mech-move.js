/* BANK part — moving ways: 31 escalators (12 banks drawn), the 1960 inclined Trav-o-lators, the 2022 level walkways,
   their riders, machine rooms, fans and sumps. All step speeds are the real 0.75 m/s.
   Exposes B.onEsc(id, u) → [x,y], B.rider(...) for other parts. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, E = B.ESC, TAU = XS.TAU, Cs = XS.costume;
  var night = function () { return S.state.night > 0.5; };
  B.moving = function () { return S.state.night > 0.5 ? 0 : 1; };          // escalators stop in engineering hours
  /* escalator clock: integrates so that machines decelerate smoothly when stopped */
  S.onUpdate(function (t, dt) { var st = S.state, tgt = B.moving(); st.escV += (tgt - st.escV) * Math.min(1, dt / 1.2); st.escS += st.escV * B.SPEED * dt; });

  /* ---------- commuter costume mix (dossier §5.1) ---------- */
  var SUITS = ['#232a3d', '#2e3038', '#3a3f4a', '#1f2533', '#4a4338'], COATS = ['#b08d5a', '#7a2f3a', '#2f7f84', '#5a6b3a', '#c9c2b2', '#34527a'], BRIGHT = ['#d8342c', '#f0c12a', '#58a8d8', '#e8792a', '#7ac06a'];
  /* no open umbrellas underground (the engine's commuter preset sometimes hands one out) */
  B.noBrolly = function (c) { if (c && c.prop === 'umbrella') c.prop = XS.hash(c.top ? c.top.length : 1, 3) < 0.5 ? 'briefcase' : 'bag'; return c; };
  B.commuter = function (seed) { return B.noBrolly(commuter0(seed)); };
  function commuter0(seed) {
    var r = XS.rand(seed * 7 + 3), v = r();
    if (v < 0.36) return Cs.office(seed, { top: r.pick(SUITS), bottom: r.pick(SUITS), garment: r.chance(0.45) ? 'longcoat' : undefined, garmentColor: r.pick(SUITS), pack: r.chance(0.4) ? 'pack' : undefined, packColor: r.pick(['#22252e', '#3b4a6a', '#6a3b3b']) });
    if (v < 0.56) return Cs.commuter(seed, { top: r.pick(['#dfe6ee', '#b9cbe0', '#e9e3d6']), garment: 'none', tabard: undefined, bottom: r.pick(['#8a7a5c', '#4a5568', '#2e3038']), pack: r.chance(0.5) ? 'pack' : undefined });
    if (v < 0.72) return Cs.commuter(seed, { garment: 'longcoat', garmentColor: r.pick(COATS), bottom: r.pick(SUITS) });
    if (v < 0.76) return Cs.construction(seed);
    if (v < 0.87) return Cs.tourist(seed, { top: r.pick(BRIGHT), pack: 'pack', packColor: r.pick(BRIGHT) });
    return Cs.commuter(seed);
  }
  B.staff = function (seed, o) { return Cs.stationStaff(seed, Object.assign({ top: '#1f2a4a', bottom: '#1f2a4a', tabard: C.hivis }, o || {})); };

  /* ---------- escalators ---------- */
  B.onEsc = function (id, u) { var e = E[id]; return [e.bot[0] + (e.top[0] - e.bot[0]) * u, e.bot[1] + (e.top[1] - e.bot[1]) * u]; };
  Object.keys(E).forEach(function (id, bi) {
    var e = E[id], len = Math.hypot(e.top[0] - e.bot[0], e.top[1] - e.bot[1]), sx = e.top[0] > e.bot[0] ? 1 : -1;
    var bb = [Math.min(e.bot[0], e.top[0]) - 7, e.bot[1] - 3, Math.max(e.bot[0], e.top[0]) + 7, e.top[1] + 3.5];
    /* static: truss under the steps, landings with comb plates, tension carriage, top machine */
    S.back({ z: -20, name: 'esc truss:' + id, minPx: 4 }, function (g) {
      var th = 1.3, b = e.bot, t = e.top, ux = (t[0] - b[0]) / len, uy = (t[1] - b[1]) / len;
      if (e.clipY) { g.push(); g.clipRect(bb[0], e.clipY[0], bb[2] - bb[0], e.clipY[1] - e.clipY[0]); }
      g.poly([b[0] - sx * 2.2, b[1], b[0], b[1], t[0], t[1], t[0] + sx * 2.6, t[1], t[0] + sx * 2.6, t[1] - 1.1, t[0] + sx * 0.4, t[1] - 1.5, b[0] + sx * 0.6, b[1] - 1.5, b[0] - sx * 2.2, b[1] - 1.2], { fill: '#59606d', stroke: INK, lw: 'fine' });
      if (g.px > 9) { var c = g.ctx, i; c.beginPath(); for (i = 1.5; i < len - 0.5; i += 1.5) { var x = b[0] + ux * i, y = b[1] + uy * i; c.moveTo(x, y - 0.25); c.lineTo(x + ux * 0.75, y + uy * 0.75 - 1.25); c.lineTo(x + ux * 1.5, y + uy * 1.5 - 0.25); } g.paint({ stroke: '#2f3541', lw: 'fine' }); }
      // drive sprocket housing (top) and tension carriage (bottom)
      g.circle(t[0] + sx * 1.1, t[1] - 0.62, 0.45, { fill: '#6f7785', stroke: INK, lw: 'fine' }); g.rect(b[0] - sx * 1.9 - 0.5, b[1] - 1.0, 1.0, 0.7, { fill: '#77808c', stroke: INK, lw: 'hair' });
      // landing plates and combs
      g.rect(Math.min(b[0], b[0] - sx * 2.2), b[1] - 0.06, 2.2, 0.06, '#c9ccd0'); g.rect(Math.min(t[0], t[0] + sx * 2.6), t[1] - 0.06, 2.6, 0.06, '#c9ccd0');
      if (g.px > 30) { g.rect(b[0] - 0.12, b[1] - 0.02, 0.24, 0.04, C.yellow); g.rect(t[0] - 0.12, t[1] - 0.02, 0.24, 0.04, C.yellow); }
      if (e.clipY) g.pop();
    });
    S.mid({ z: 22, name: 'esc:' + id, bbox: bb }, function (g) {
      if (e.clipY) { g.push(); g.clipRect(bb[0], e.clipY[0], bb[2] - bb[0], e.clipY[1] - e.clipY[0]); }
      g.t = S.state.escS / B.SPEED;      // K.escalator reads g.t: feed it the integrated clock so machines can stop
      K.escalator(g, e.bot, e.top, { dir: 1, speed: B.SPEED, color: e.kind === 'new' ? 'steel' : 'bronze', panel: e.kind === 'new' ? 'glass' : 'bronze' });
      g.t = S.t;
      if (g.px > 12) { var a = -S.state.escS / 0.4 * sx; K.gear(g, e.top[0] + sx * 1.1, e.top[1] - 0.62, 0.36, 12, a, { color: 'steel' }); }
      if (e.clipY) { g.pop(); return; }
      if (g.px > 6) { g.line(e.bot[0] - sx * 2.0, e.bot[1] + 0.95, e.bot[0], e.bot[1] + 0.95, { stroke: INK, lwWorld: 0.09 }); g.line(e.top[0], e.top[1] + 0.95, e.top[0] + sx * 2.2, e.top[1] + 0.95, { stroke: INK, lwWorld: 0.09 }); }
    });
    /* riders: standers on each machine; position is closed-form from the integrated step clock */
    if (id === 'Ek') e.up = 1;
    var nUp = Math.round(len / 2.6 * e.up), nDn = Math.round(len / 3.4 * (e.n - e.up)), i;
    function rider(k, dir, n) {
      var seed = bi * 100 + k + (dir > 0 ? 0 : 50), off = (k + XS.hash(seed, 3) * 0.7) / n * len, walk = XS.hash(seed, 8) < 0.22, extra = walk ? 0.7 : 0;
      if (id === 'Ek' && dir < 0) return;       // bank E down machine is boarded off for refurbishment
      S.person({ costume: B.commuter(seed), role: 'Passenger', note: dir > 0 ? (walk ? 'Walking up on the left' : 'Standing on the right, riding up') : 'Riding down',
        at: function (t) { var s = S.state.escS + extra * t, u = ((s + off) % len + len) % len / len; if (dir < 0) u = 1 - u; return [e.bot[0] + (e.top[0] - e.bot[0]) * u, e.bot[1] + (e.top[1] - e.bot[1]) * u]; },
        facing: dir > 0 ? sx : -sx, pose: walk ? function (t) { return { pose: 'stairs', u: t * 1.1 }; } : (XS.hash(seed, 5) < 0.3 ? 'phone' : 'stand'),
        hidden: e.clipY ? function (t) { if (S.state.night > 0.5) return true; var s = S.state.escS + extra * t, u = ((s + off) % len + len) % len / len; if (dir < 0) u = 1 - u; var y = e.bot[1] + (e.top[1] - e.bot[1]) * u; return y < e.clipY[0] - 0.2 || y > e.clipY[1] - 1.9; } : function () { return S.state.night > 0.5; }, z: dir > 0 ? 51 : 47, phase: XS.hash(seed, 1) * 9 });
    }
    for (i = 0; i < nUp; i++) rider(i, 1, nUp); for (i = 0; i < nDn; i++) rider(i, -1, nDn);
  });

  /* ---------- moving walkways: a deck of flat pallets, comb at each end, return run underneath ---------- */
  function walkway(g, p0, p1, s, o) {
    var dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, c = g.ctx, i, pitch = 0.4;
    g.poly([p0[0], p0[1], p1[0], p1[1], p1[0], p1[1] - 0.14, p0[0], p0[1] - 0.14], { fill: '#8d939c', stroke: INK, lw: 'fine' });
    if (g.px > 9) {
      var off = ((s % pitch) + pitch) % pitch, a = Math.max(0, (g.view.x0 - Math.min(p0[0], p1[0])) / Math.abs(ux) - 1), b = Math.min(L, (g.view.x1 - Math.min(p0[0], p1[0])) / Math.abs(ux) + 1); if (ux < 0) { var tmp = L - b; b = L - a; a = tmp; }
      c.beginPath(); for (i = Math.floor(a / pitch) * pitch + off; i < b; i += pitch) { var x = p0[0] + ux * i, y = p0[1] + uy * i; c.moveTo(x, y); c.lineTo(x, y - 0.14); }
      // return run, upside-down, moving the other way
      for (i = Math.floor(a / pitch) * pitch + (pitch - off); i < b; i += pitch) { var x2 = p0[0] + ux * i, y2 = p0[1] + uy * i - 0.62; c.moveTo(x2, y2); c.lineTo(x2, y2 - 0.12); } g.paint({ stroke: INK, lw: 'hair' });
      g.line(p0[0], p0[1] - 0.62, p1[0], p1[1] - 0.62, { stroke: '#6d737d', lw: 'fine' }); g.line(p0[0], p0[1] - 0.74, p1[0], p1[1] - 0.74, { stroke: '#6d737d', lw: 'fine' });
    }
    g.poly([p0[0], p0[1] + 0.1, p1[0], p1[1] + 0.1, p1[0], p1[1] + 0.9, p0[0], p0[1] + 0.9], { fill: o && o.panel || '#bcd7dc', alpha: 0.4, stroke: INK, lw: 'hair' });
    g.line(p0[0], p0[1] + 0.95, p1[0], p1[1] + 0.95, { stroke: INK, lwWorld: 0.09, cap: 'round' });
    g.line(p0[0], p0[1] + 0.95, p1[0], p1[1] + 0.95, { stroke: '#555b6a', lwWorld: 0.05, dash: [0.3, 0.5], dashWorld: true, dashOffset: -(s % 0.8) });
  }
  var TR = B.TRAV, WK = B.WALK, trLen = Math.hypot(TR.top[0] - TR.bot[0], TR.top[1] - TR.bot[1]);
  S.mid({ z: 22, name: 'travolator', bbox: [-184, -19, -84, -3] }, function (g) {
    walkway(g, TR.bot, TR.top, S.state.escS, { panel: '#d9c9a0' });
    // drive at the top: sprocket turning with the pallets, motor and gearbox in the chamber beneath
    var a = -S.state.escS / 0.5; K.gear(g, TR.top[0] - 0.4, TR.top[1] - 0.45, 0.42, 14, a, { color: 'steel' });
    if (g.px > 6) { K.motor(g, -94.5, TR.mach[2] + 0.05, 2.2, 1.2, { color: 'orange' }); K.pulley(g, -91.3, TR.mach[2] + 0.9, 0.55, a * 0.5, { color: 'steel' }); g.line(-91.3, TR.mach[2] + 1.45, TR.top[0] - 0.4, TR.top[1] - 0.87, { stroke: INK, lw: 'fine' }); g.line(-90.75, TR.mach[2] + 0.9, TR.top[0], TR.top[1] - 0.45, { stroke: INK, lw: 'fine' }); }
  });
  S.back({ z: -20, name: 'travolator fixed', minPx: 5 }, function (g) {
    // the fixed central stair (flights of five steps) drawn as the far edge of the incline, advert frames on the vault
    var i, n = 30; for (i = 0; i < n; i++) { var u = (i + 0.5) / n, x = TR.bot[0] + (TR.top[0] - TR.bot[0]) * u, y = TR.bot[1] + (TR.top[1] - TR.bot[1]) * u; if (g.px > 8) { if (!g.vis(x - 1, y + 1.4, x + 1, y + 2.6)) continue; g.rect(x - 0.9, y + 1.45, 1.8, 1.1, { fill: ['#c9503c', '#3d6fa8', '#e2b23a', '#4d9a6a', '#8a5aa0'][i % 5], stroke: INK, lw: 'hair', alpha: 0.85 });
      if (g.px > 36) { var k = i % 4;   // r4: poster content: a picture block, a headline bar and lines of small text
        g.rect(x - 0.8, y + 1.95, k % 2 ? 0.75 : 1.6, 0.5, ['#f2ead8', '#22252e', '#f2ead8', '#eef2f4'][k]);
        g.rect(x - 0.8, y + 1.72, 1.2, 0.14, '#fff'); for (var ln = 0; ln < 2; ln++) g.rect(x - 0.8, y + 1.52 + ln * 0.09, 1.0 - ln * 0.3, 0.04, 'rgba(255,255,255,0.75)');
        if (k % 2) g.circle(x + 0.45, y + 2.2, 0.22, '#f2ead8'); } } }
    g.rect(TR.bot[0] - 3.2, TR.bot[1] - 0.06, 3.2, 0.06, '#c9ccd0'); B.sign(g, -178, TR.bot[1] + 2.5, 5.2, 0.7, 'STAND ON THE RIGHT');
  });
  S.mid({ z: 22, name: 'walkways 2022', bbox: [WK.x0 - 2, WK.inv - 1.4, WK.x1 + 2, WK.fl + 1.2] }, function (g) {
    walkway(g, [WK.x0, WK.fl], [WK.x1 - 4, WK.fl], -S.state.escS);
    var a = S.state.escS / 0.5; if (g.px > 6) { K.gear(g, WK.x1 - 4.4, WK.fl - 0.4, 0.4, 14, a, { color: 'steel' }); K.motor(g, WK.x1 - 3.4, WK.inv - 1.15, 2.0, 0.9, { color: 'orange' }); }
  });
  /* riders on the walkways: standers ride at 0.75 m/s, walkers add 1.3 m/s. Travolators: both run UP in the morning peak */
  function wayRider(k, n, p0, p1, L, dir, seedBase, zz) {
    var seed = seedBase + k, off = (k + XS.hash(seed, 3) * 0.8) / n * L, walk = XS.hash(seed, 8) < 0.35, extra = walk ? 1.3 : 0, sl = Math.abs(p1[1] - p0[1]) > 1;
    S.person({ costume: B.commuter(seed), role: 'Passenger', note: walk ? 'Walking on the moving walkway: about 2 m/s over the ground' : 'Standing on the right',
      at: function (t) { var s = S.state.escS + extra * t * S.state.escV, u = ((s + off) % L + L) % L / L; if (dir < 0) u = 1 - u; return [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u]; },
      facing: (p1[0] > p0[0] ? 1 : -1) * dir, pose: walk ? function (t) { return { pose: 'walk', u: t * 1.3 }; } : (XS.hash(seed, 5) < 0.35 ? 'phone' : XS.hash(seed, 5) < 0.5 ? 'read' : 'stand'),
      hidden: function () { return S.state.night > 0.5; }, z: zz, phase: XS.hash(seed, 1) * 9 });
  }
  var i;
  for (i = 0; i < 28; i++) wayRider(i, 28, TR.bot, TR.top, trLen, 1, 3000, 51);
  for (i = 0; i < 13; i++) wayRider(i, 13, [WK.x1 - 4, WK.fl], [WK.x0, WK.fl], 91, 1, 3100, 51);          // toward the Central line
  for (i = 0; i < 10; i++) wayRider(i, 10, [WK.x0, WK.fl], [WK.x1 - 4, WK.fl], 91, 1, 3200, 47);          // toward the Northern line (far walkway)

  /* ---------- crowd helpers used by the z-leg parts ---------- */
  var POSES = ['stand', 'phone', 'phone', 'stand', 'read', 'talk', 'listen', 'stand', 'lean', 'phone', 'drink', 'stand'];
  var NOTES = { stand: 'Waiting for the next train', phone: 'Reading the morning headlines', read: 'Reading a paperback', talk: 'Complaining about the Central line', listen: 'Half listening', lean: 'Leaning on the wall, eyes shut', drink: 'Flat white, extra shot' };
  /* waiting passengers. o.svc: they board that service (vanish while its doors are open, drift back afterwards) */
  /* door centres [x, halfWidth] of a train stopped at the platform (k = 0 stock) */
  B.doorXs = function (id) {
    var sv = id === 'dlr' ? { stock: 'dlr', dir: -1, stop: B.DLR.stop } : B.SVC[id], st = B.STOCK[sv.stock], x0 = sv.dir > 0 ? sv.stop - st.n * st.L : sv.stop, r = [], i, j;
    for (i = 0; i < st.n; i++) for (j = 0; j < st.doors.length; j++) r.push([x0 + (i + st.doors[j]) * st.L, st.dw[j] / 2]); return r;
  };
  /* tau (s since arrival) of whichever arrival of a service is nearest, for dwell-window tests */
  var tauMemo = {}, tauMemoT = {};
  B.tauNow = function (id, t) { if (tauMemoT[id] === t) return tauMemo[id]; tauMemoT[id] = t; return (tauMemo[id] = tauNow0(id, t)); };
  function tauNow0(id, t) {
    var best = 1e9, k, ta;
    if (id === 'dlr') { for (k = 0; k < 2; k++) { ta = B.dlrAt(t, k).tau; if (Math.abs(ta - 20) < Math.abs(best - 20)) best = ta; } return best; }
    var sv = B.SVC[id], T = B.TLOOP; for (k = 0; k < sv.arr.length; k++) { ta = ((t - sv.arr[k] + 60) % T + T) % T - 60; if (Math.abs(ta - 20) < Math.abs(best - 20)) best = ta; } return best;
  }
  function nearestDoor(D, x) { var b = D[0], i; for (i = 1; i < D.length; i++) if (Math.abs(D[i][0] - x) < Math.abs(b[0] - x)) b = D[i]; return b; }
  /* waiting passengers. They stand clear of the door positions; o.svc: when the doors open they wait for people to get
     off, step to the nearest door and board (hidden while the train is in), then the platform refills afterwards */
  B.crowd = function (n, x0, x1, y, seed, o) {
    o = o || {}; var sv = o.svc && B.SVC[o.svc], D = o.svc ? B.doorXs(o.svc) : null;
    for (var i = 0; i < n; i++) (function (i) {
      var sd = seed + i, x = x0 + (x1 - x0) * (i + XS.hash(sd, 2) * (o.jit == null ? 0.9 : o.jit)) / n, pose = o.pose || POSES[Math.floor(XS.hash(sd, 4) * POSES.length)], del = 4 + XS.hash(sd, 6) * (o.refill || 45), brd = 7 + XS.hash(sd, 7) * 9, stay = XS.hash(sd, 9) < (o.stay || 0.12);
      var dr = D ? nearestDoor(D, x) : null, fac = XS.hash(sd, 5) < 0.5 ? 1 : -1;
      if (dr && Math.abs(x - dr[0]) < dr[1] + 0.35) x = dr[0] + (x < dr[0] ? -1 : 1) * (dr[1] + 0.4 + XS.hash(sd, 11) * 0.5);
      var dx = dr ? dr[0] + (x < dr[0] ? -0.25 : 0.25) : x, P = [x, y], Q = { pose: pose, facing: fac, u: 0 }, walkFrom = 4.5;
      function prog(t) { if (!sv || stay) return 0; var ta = B.tauNow(o.svc, B.trainTime(S)); return ta < walkFrom || ta > sv.dwell ? 0 : XS.clamp((ta - walkFrom) / (brd - walkFrom), 0, 1); }
      S.person({ costume: o.costume ? o.costume(sd) : B.commuter(sd), role: o.role || 'Passenger', note: function (t) { return prog(t) > 0 ? 'Letting people off first, then boarding' : (o.note || NOTES[pose] || NOTES.stand); },
        at: sv && !stay ? function (t) { P[0] = x + (dx - x) * prog(t); return P; } : [x, y], facing: sv && !stay ? function (t) { return prog(t) > 0 ? (dx > x ? 1 : -1) : fac; } : fac,
        pose: sv && !stay ? function (t) { var p = prog(t); if (p > 0 && p < 1) { Q.pose = 'walk'; Q.u = p * Math.abs(dx - x); } else { Q.pose = pose; Q.u = 0; } return Q; } : pose,
        prop: pose === 'drink' ? 'cup' : undefined, z: o.z || (48 + (i % 5)), scale: o.scale, minPx: o.minPx,
        hidden: function (t) { if (S.state.night > 0.5) return true; if (!sv || stay) return false; var ta = B.tauNow(o.svc, B.trainTime(S)); return ta >= brd && ta < sv.dwell + del; } });
    })(i);
  };
  /* passengers getting OFF: they step out of a door 2–7 s after the doors open and walk to an exit (closed form) */
  B.alight = function (id, n, exits, y, seed, o) {
    o = o || {}; var D = B.doorXs(id), dwell = id === 'dlr' ? 30 : B.SVC[id].dwell;
    for (var i = 0; i < n; i++) (function (i) {
      var sd = seed + i, dr = D[Math.floor(XS.hash(sd, 1) * D.length)], ex = exits[Math.floor(XS.hash(sd, 2) * exits.length)], sp = 1.1 + XS.hash(sd, 3) * 0.6, t0 = 2.2 + XS.hash(sd, 4) * 5, len = Math.abs(ex - dr[0]), dir = ex > dr[0] ? 1 : -1, P = [0, y], Q = { pose: 'walk', u: 0 };
      function s(t) { return B.tauNow(id, B.trainTime(S)) - t0; }
      S.person({ costume: B.commuter(sd), role: 'Passenger', note: o.note || 'Just off the train, heading for the way out', z: 49,
        at: function (t) { P[0] = dr[0] + dir * Math.min(len, Math.max(0, s(t)) * sp); return P; }, facing: dir,
        pose: function (t) { Q.u = Math.max(0, s(t)) * sp; return Q; },
        hidden: function (t) { if (S.state.night > 0.5) return true; var u = s(t); return u < 0 || u * sp > len || u > dwell + 60; } });
    })(i);
  };
  /* wanderers leave the station in engineering hours */
  /* r4: about half the wanderers who are on a platform when the doors open board the train: hidden from 6 s after the
     doors open until ~20 s after it leaves (they then read as new arrivals walking in) */
  var BOARD = [[B.CEN, 'cenW', 25], [B.NOR, 'norS', 28], [B.WC, 'wc7', 40], [B.DLR, 'dlr', 30]];
  function boarded(p, i, t) {
    if (XS.hash(i, 77) > 0.5 || p.wy == null) return false;
    for (var k = 0; k < BOARD.length; k++) { var P = BOARD[k][0]; if (Math.abs(p.wy - P.plat) < 0.3 && p.wx > P.x0 && p.wx < P.x1) { var ta = B.tauNow(BOARD[k][1], B.trainTime(S)); return ta > 6 + XS.hash(i, 78) * 6 && ta < BOARD[k][2] + 20; } }
    return false;
  }
  function nightHide(arr) { arr.forEach(function (p, i) { var h = p.hiddenFn, id = i + (p.seed || 0) * 31; p.hiddenFn = function (t, S) { return S.state.night > 0.5 || boarded(p, id, t) || (h ? h(t, S) : false); }; }); return arr; }
  B.nightHide = nightHide;
  B.walkers = function (n, floors, seed, o) { o = o || {}; return nightHide(S.wander(Object.assign({ n: n, floors: floors, role: 'Passenger', seed: seed, speed: [1.0, 1.7], idle: [0.4, 2.5], roam: 0.85, costume: function (i, r) { return B.commuter(seed * 13 + i); }, notes: ['Changing lines', 'Late for a nine o\'clock meeting', 'Following the signs', 'Heading for the exit'] }, o))); };
  B.bench = function (g, x, y, w) { K.bench(g, x, y, w || 2.2, { back: true, color: 'steel' }); };
  B.gate = function (g, x, y) { g.rrect(x - 0.8, y, 1.6, 1.0, 0.12, { fill: '#aab1b8', stroke: INK, lw: 'fine' }); g.rect(x - 0.7, y + 0.82, 0.5, 0.1, C.yellow); if (g.px > 14) { g.poly([x + 0.1, y + 0.35, x + 0.55, y + 0.35, x + 0.55, y + 0.95, x + 0.1, y + 0.85], { fill: '#d7e3e6', stroke: INK, lw: 'hair' }); g.circle(x - 0.45, y + 0.6, 0.07, { fill: '#34d058' }); } };
  B.tvm = function (g, x, y) { g.rect(x, y, 0.9, 1.9, { fill: '#39507a', stroke: INK, lw: 'fine' }); g.rect(x + 0.12, y + 1.1, 0.66, 0.5, '#bfe3f0'); if (g.px > 16) { g.rect(x + 0.15, y + 0.75, 0.3, 0.18, '#22252e'); g.rect(x + 0.55, y + 0.75, 0.2, 0.18, C.yellow); } };
  B.strip = function (g, x0, x1, y) { g.rect(x0, y - 0.07, x1 - x0, 0.07, { fill: '#fff6d8', stroke: 'rgba(40,46,70,0.5)', lw: 'hair' }); };
  B.names = function (g, x0, x1, y, text, bar, step) { for (var x = x0; x < x1; x += step || 15) B.sign(g, x, y, 3.2, 0.62, text, bar); };

  /* ---------- machine rooms, fans, plant ---------- */
  S.back({ z: -18, name: 'plant static', minPx: 4 }, function (g) {
    // bank A machine room: controller cabinets; switchroom; signal equipment room; Cannon St machine room
    K.panel(g, -37.6, -8.5, 1.4, 1.9, { seed: 3 }); K.rack(g, -57.6, -9, 1.2, 2.2, { seed: 4 }); K.rack(g, -56.2, -9, 1.2, 2.2, { seed: 5 }); K.panel(g, -54.6, -9, 1.6, 2.0, { seed: 6 }); g.rect(-52.6, -9, 1.9, 1.7, { fill: '#7b8794', stroke: INK, lw: 'fine' });
    for (var x = 68.4; x < 76; x += 1.25) K.rack(g, x, -25.9, 1.1, 2.1, { seed: x | 0 });
    K.panel(g, 232.2, -19, 1.4, 1.9, { seed: 8 });
    // old lift shaft: fan mezzanine, louvres, cable ladders
    var ol = B.OLDLIFT; g.rect(ol[0], -13.6, ol[1] - ol[0], 0.25, { fill: '#4b5261', stroke: INK, lw: 'fine' }); K.ladder(g, ol[1] - 0.6, ol[2], ol[3], { color: 'steel' });
    [28.0, 28.5, 29.0].forEach(function (lx) { g.line(lx, ol[2], lx, ol[3], { stroke: '#15171c', lw: 1.2 }); });
    // Cannon St ventilation plant: attenuators and the shaft up through the building
    var P = B.CAN.plant; g.rect(P[0] + 0.3, P[2] + 0.3, 2.2, 2.6, { fill: '#8f989f', stroke: INK, lw: 'fine' }); g.rect(P[1] - 2.5, P[2] + 0.3, 2.2, 2.6, { fill: '#8f989f', stroke: INK, lw: 'fine' });
  });
  S.mid({ z: 10, name: 'machines', minPx: 5, bbox: [-40, -26, 280, -4] }, function (g) {
    var a = S.state.escS / 0.4, t = S.t;
    if (g.vis(-39, -9, -29, -5)) { K.motor(g, -35.6, -8.5, 2.3, 1.2, { color: 'orange' }); K.gear(g, -32.3, -7.5, 0.7, 20, a, { color: 'steel' }); K.gear(g, -33.3, -7.9, 0.28, 8, -a * 2.5 + 0.2, { color: 'brass' }); }
    if (g.vis(225, -19, 235, -15)) { K.motor(g, 226.4, -19, 2.3, 1.2, { color: 'orange' }); K.gear(g, 230.4, -17.9, 0.7, 20, -a, { color: 'steel' }); }
    if (g.vis(27, -14, 35, -10)) K.fan(g, 30.8, -12.2, 1.0, t * (5 + 12 * S.state.air), { blades: 4, guard: true });
    var P = B.CAN.plant; if (g.vis(P[0], P[2], P[1], P[3])) { K.fan(g, P[0] + 4.2, P[2] + 1.7, 1.15, t * 7, { blades: 6, guard: true }); K.fan(g, P[1] - 4.2, P[2] + 1.7, 1.15, -t * 7 + 1, { blades: 6, guard: true }); }
  });
  /* ---------- sump S1 under the DLR headshunt: level rises for 50 s, the duty pump runs 12 s ---------- */
  B.sumpLevel = function (t) { var c = t % 62; return c < 50 ? c / 50 : 1 - (c - 50) / 12; };
  /* the sump itself is drawn in z-r3.js */
  /* the rising main is drawn with the headshunt (z-r3.js): along the cable brackets, then up through the crown at x 70 */
});
