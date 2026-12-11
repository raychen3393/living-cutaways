/* ISS part — the five actions (dossier §6): A1 crew rotation, A2 spacewalk + roll-out array, A3 cargo-ship capture,
   A4 reboost, A5 orbital sunrise.  Vehicles and arms are driven by replacing G.dragonB / G.cygnus / G.armPose (defaults
   in mech-ext.js); people are taken over through G.crewOverride (crew.js).  All positions are pure functions of the
   action clock and S.state. */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, PI = Math.PI, sin = Math.sin, cos = Math.cos, atan2 = Math.atan2, seq = XS.seq, clamp = XS.clamp, sm = XS.smooth;
  var st = S.state;
  if (st.cyg == null) st.cyg = 0; if (st.rosa1A == null) st.rosa1A = 0; st.rel = 0; st.pen = 0;
  /* ---------- helpers ---------- */
  /* keyframed float through world points: keys [[t, x, y], …] → {x, y, pose:'float', rot, facing} */
  var MV = {};
  function glide(t, keys, id) {
    var o = MV[id] || (MV[id] = {}), i, n = keys.length;
    if (t <= keys[0][0]) { o.x = keys[0][1]; o.y = keys[0][2]; o.moving = false; o.dx = 0; o.dy = 0; }
    else if (t >= keys[n - 1][0]) { o.x = keys[n - 1][1]; o.y = keys[n - 1][2]; o.moving = false; }
    else { for (i = 1; i < n; i++) if (t < keys[i][0]) break; var a = keys[i - 1], b = keys[i], f = sm((t - a[0]) / (b[0] - a[0])); o.x = a[1] + (b[1] - a[1]) * f; o.y = a[2] + (b[2] - a[2]) * f; o.dx = b[1] - a[1]; o.dy = b[2] - a[2]; o.moving = Math.hypot(o.dx, o.dy) > 0.05; }
    o.pose = o.moving ? 'float' : 'floatWork'; o.facing = o.dx < -0.01 ? -1 : 1; o.rot = o.moving ? (atan2(o.dy, Math.abs(o.dx) + 1e-6) - PI / 2) * 0.85 * o.facing : 0;
    o.prop = undefined; o.carry = null; o.u = null; o.hidden = false; o.eva = false; o.force = false; o.note = '';
    return o;
  }
  var W = G.nodeW;
  function at(code) { return W(code); }
  /* world positions of the EVA route (dossier 5.2), B–B then D–D */
  var E6 = [103.0, 6.4], E7 = [99.4, 9.2], E8 = [97.6, 9.2];
  var EV_OUT = function (dx) { var q = [at('QCL'), at('QEX'), at('E1'), at('E2'), at('E3'), at('E4'), at('E5'), E6]; return q.map(function (p) { return [p[0] + dx, p[1]]; }); };

  /* =========================== A1 crew rotation =========================== */
  var ROT = 125;
  S.action({ id: 'rotation', label: 'Crew rotation — a Dragon leaves, a Dragon docks', desc: 'Four visitors board their Dragon and leave; a new Dragon flies in, docks and four more come aboard.', duration: ROT, cooldown: 5,
    onStart: function (S) { S.state.dragonB = 1; },
    update: function (p, t, S) { if (t > 32 && t < 100) S.state.visitors = 0; if (t >= 100) S.state.visitors = 1; },
    onEnd: function (S) { S.state.visitors = 1; S.state.dragonB = 1; },
    /* r4: the camera follows the ships (boarding at the forward port, departure, approach with holds, welcome in Harmony) */
    camera: function (p, t, S) { var d = G.dragonB(S); if (t < 28) return { x: 17, y: 0, w: 22 }; if (t < 93) { var far = Math.max(d.x, 24); return { x: (far + 14) / 2 + 2, y: 0, w: Math.max(30, far - 14 + 12) }; } return { x: 11, y: 0, w: 26 }; } });
  G.dragonB = function (S) {
    if (!S.actionRunning('rotation')) return { x: 21.4, y: 0, vis: true, ring: 0, lid: 1.9 };
    var t = S.actionTime('rotation'), o = { x: 21.4, y: 0, vis: true, ring: 0, lid: 1.9 };
    if (t < 28) return o;
    if (t < 32) { o.x = 21.4 + 0.3 * sm((t - 28) / 4); return o; }
    if (t < 45) { var f = (t - 32) / 13; o.x = 21.7 + 40.3 * f * f; o.lid = t > 40 ? 1.9 * (1 - clamp((t - 40) / 4, 0, 1)) : 1.9; o.puffF = (t % 2.6) < 0.25 && t < 40; o.vis = o.x < 64; return o; }
    // the new ship
    var w = 0.3 * (1 - clamp((t - 45) / 39, 0, 1)) * sin(t * 0.4);
    if (t < 65) o.x = 61 - (t - 45); else if (t < 69) o.x = 41; else if (t < 84) { var g = (t - 69) / 15; o.x = 41 - 19.6 * (1 - (1 - g) * (1 - g)); } else o.x = 21.4 + (t < 87 ? 0.05 * sin((t - 84) * 9) * (1 - (t - 84) / 3) : 0);
    o.y = w; o.ring = t > 69 && t < 87 ? 0.25 : t < 93 && t >= 87 ? 0.25 * (1 - (t - 87) / 6) : 0;
    o.puff = (t < 84 && (t % 3) < 0.25) ? ((Math.floor(t / 3) % 2) ? 1 : -1) : 0;
    o.lid = 1.9; return o;
  };
  /* IDA ring lamps + capture lamp + vestibule gauge */
  S.mid({ z: 22, name: 'IDA-2 lamps', bbox: [18.6, -1.4, 21.8, 1.6], minPx: 10 }, function (g) {
    var on = S.actionRunning('rotation'), t = on ? S.actionTime('rotation') : -1, i, col;
    for (i = 0; i < 6; i++) { var y = -0.7 + i * 0.28; col = !on ? '#5ad07a' : t < 28 ? '#5ad07a' : t < 32 ? (i < (t - 28) * 1.6 ? '#3a3f52' : '#5ad07a') : t < 87 ? '#3a3f52' : t < 93 ? (i < (t - 87) ? '#5ad07a' : '#3a3f52') : '#5ad07a'; g.circle(21.3, y, 0.045, { fill: col, stroke: INK, lw: 'hair' }); }
    if (on && t > 84 && t < 93) { g.rect(20.4, 0.95, 0.5, 0.2, { fill: '#f0c64a', stroke: INK, lw: 'hair' }); if (g.px > 40) g.text('CAPTURE', 20.65, 1.05, { size: 0.08, fill: INK, align: 'center' }); }
    /* twelve structural hooks (six drawn) round the docking ring: open in turn at undocking, close in turn after capture */
    if (g.px > 18) for (i = 0; i < 6; i++) { var yh = -0.72 + i * 0.288 + 0.14, cl = !on ? 1 : t < 28 ? 1 : t < 32 ? 1 - clamp((t - 28) * 1.6 - i, 0, 1) : t < 87 ? 0 : t < 93 ? clamp(t - 87 - i, 0, 1) : 1, side = yh > 0 ? 1 : -1;
      g.push().translate(21.36, yh).rotate(side * (PI / 2) * (1 - cl)); g.rect(-0.015, -0.02, 0.11, 0.04, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.rect(0.08, -0.02, 0.03, 0.07 * side, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.pop(); }
    var kpa = !on ? 1 : t < 28 ? 1 : t < 93 ? 0 : clamp((t - 93) / 7, 0, 1); K.gauge(g, 19.4, 0.9, 0.12, kpa * 0.8, { label: g.px > 60 ? 'kPa' : '' });
  });
  function rotOverride(code, S, base) {
    var t = S.actionTime('rotation'), c = G.crewByCode[code];
    var vis = ['C8', 'C9', 'C10', 'C11'], vi = vis.indexOf(code);
    if (t >= 115) {   // welcome line-up across Harmony, two floating rows
      var order = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'C9', 'C10', 'C11'], k = order.indexOf(code), row = k < 6 ? 0 : 1, col = row ? k - 6 : k;
      var o = glide(0, [[0, 12.3 + col * (row ? 1.15 : 1.0) + (row ? 0.4 : 0), row ? -0.55 : 0.55]], 'rw' + code); o.pose = code === 'C1' ? 'floatWork' : (t > 120 ? 'float' : 'floatWork'); o.prop = code === 'C1' ? 'phone' : undefined; o.rot = row ? 0.15 * sin(t + k) : -0.1 * sin(t * 0.8 + k); o.force = true;
      o.note = code === 'C1' ? 'Welcoming the new crew, microphone in hand, live to Houston and Moscow' : 'Welcome ceremony: eleven people in Harmony'; o.launch = ['C8', 'C9', 'C10', 'C11'].indexOf(code) >= 0; return o;
    }
    if (vi >= 0) {
      if (t < 8) { var b = glide(0, [[0, 17.5, 0]], 'x'); b.hidden = true; return b; }
      if (t < 32) { var tin = 10 + vi * 4; var o2 = glide(t, [[8, 15.0 - vi * 0.8, 0.3 * (vi % 2 ? 1 : -1)], [tin, 17.6, 0], [tin + 4, 23.4, 0]], 'r' + code); o2.hidden = t > tin + 4; o2.force = true; o2.launch = t > 8; o2.note = t < tin ? 'Saying goodbye in Harmony' : 'Boarding Dragon B for the ride home'; return o2; }
      if (t < 100) return null;   // away (visitors flag 0 hides them)
      var te = 100 + vi * 3, o3 = glide(t, [[te, 23.0, 0], [te + 3, 19.6, 0], [te + 6, 16.2 - vi * 0.9, vi % 2 ? 0.6 : -0.6]], 'n' + code); o3.hidden = t < te; o3.force = true; o3.launch = true; o3.note = 'Arriving on the station — grabbed into a hug'; o3.rot = t < te + 6 ? o3.rot : PI * sm(clamp((t - te - 6) / 2, 0, 1)) * 0.5; return o3;
    }
    if ((code === 'C4' || code === 'C6') && t > 50 && t < 100) { var o4 = glide(t, [[50, base.x, base.y], [60, code === 'C4' ? 17.9 : 17.7, code === 'C4' ? 0.5 : -0.5]], 'w' + code); if (Math.abs(base.y) > 3 || base.x > 60) o4 = glide(0, [[0, 17.8, code === 'C4' ? 0.5 : -0.5]], 'w' + code); o4.note = t < 84 ? 'At Harmony\'s forward hatch window, watching the Dragon fly in' : 'Opening Harmony\'s forward hatch'; o4.pose = 'floatWork'; o4.rot = PI / 2; return o4; }
    if ((code === 'C1' || code === 'C2') && t > 60) { var o5 = glide(t, [[60, base.x, base.y], [100, 15.0 + (code === 'C1' ? 0 : 0.8), code === 'C1' ? 0.4 : -0.4]], 'g' + code); if (base.x > 30 || Math.abs(base.y) > 3) o5 = glide(0, [[0, 15.0, 0.4]], 'g' + code); o5.note = 'Bringing bread and salt — a traditional welcome'; o5.prop = t > 100 ? 'cup' : undefined; return o5; }
    if (t > 100 && t < 115 && !(Math.abs(base.y) > 3 || base.x > 60)) { var o6 = glide(t, [[100, base.x, base.y], [112, 13 + (code.charCodeAt(1) % 4) * 0.8, 0.5]], 'h' + code); o6.note = 'Gathering in Harmony for the welcome'; return o6; }
    return null;
  }

  /* =========================== A2 spacewalk and roll-out array =========================== */
  S.action({ id: 'eva', label: 'Spacewalk — unroll a new solar array', desc: 'Two astronauts leave through Quest, climb along the truss and release a roll-out array that unrolls itself.', duration: 165, cooldown: 5,
    update: function (p, t, S) { var s = S.state; s.sarjLock = t < 25 ? 0 : t < 40 ? (t - 25) / 15 : t < 150 ? 1 : t < 162 ? 1 - (t - 150) / 12 : 0; if (t > 105) s.rosa1A = Math.max(s.rosa1A, clamp((t - 105) / 12, 0, 1)); },
    onEnd: function (S) { S.state.sarjLock = 0; },
    /* r4: suit-up and pump-down in Quest, then follow EV1 along the truss, then the array unrolling, then home */
    camera: function (p, t, S) { var c = G.crewByCode.C4, q = c && (c.suited && t >= 20 && t < 160 ? c.suited : c.person);
      if (t < 40 || t >= 152) return { x: 125, y: -30, w: 10 };
      if ((t < 92 || t > 118) && q && q.wx != null) return { x: q.wx, y: q.wy, w: 12 };
      return { x: 99, y: 13, w: 28 }; } });
  var EVK = {};
  (function () {
    var out4 = EV_OUT(0), out5 = EV_OUT(0.6);
    function keys(out, end, t0, ex) { var k = [[t0, out[0][0], out[0][1]]], d = (55 - t0 > 0 ? 0 : 0), tt = 55, i; k.push([ex, out[1][0], out[1][1]]); var L = 0, segs = []; for (i = 2; i < out.length; i++) segs.push(i === 4 ? 0 : Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]) || 1); /* E2 (B–B) → E3 (D–D) is a view hop, not a glide across the sheet */ var tot = segs.reduce(function (a, b) { return a + b; }, 0) + Math.hypot(end[0] - out[out.length - 1][0], end[1] - out[out.length - 1][1]); var tc = ex + 2;
      for (i = 2; i < out.length; i++) { tc += 33 * segs[i - 2] / tot; if (i === 4) { tc += 1.2; k.push([tc, out[i - 1][0], out[i - 1][1]]); tc += 0.01; k.push([tc, out[i][0], out[i][1]]); tc += 0.6; k.push([tc, out[i][0], out[i][1]]); } else k.push([tc, out[i][0], out[i][1]]); }
      k.push([90, end[0], end[1]]); return k; }
    EVK.C4 = keys(out4, E7, 40, 46); EVK.C5 = keys(out5, E8, 46, 52);
  })();
  function evaOverride(code, S, base) {
    var t = S.actionTime('eva'), o, k;
    if (code === 'C7') { if (t < 160) { o = glide(t, [[0, base.x, base.y], [12, W('QEQ')[0] + 0.9, W('QEQ')[1] + 0.3]], 'e7'); if (Math.abs(base.y + 30) > 4 || base.x < 110) o = glide(0, [[0, W('QEQ')[0] + 0.9, W('QEQ')[1] + 0.3]], 'e7'); o.note = t < 25 ? 'Helping the spacewalkers into their suits' : t < 150 ? 'Watching through the inner hatch window' : 'Opening the inner hatch: welcome back'; o.pose = 'floatWork'; o.rot = 0; return o; } return null; }
    if (code !== 'C4' && code !== 'C5') return null;
    var q = W('QEQ'), qx = q[0] + (code === 'C4' ? -0.5 : 0.4);
    if (t < 20) { o = glide(0, [[0, qx, q[1]]], 'eq' + code); o.pose = 'float'; o.note = 'Quick suit-up: legs into the lower torso, then wriggle up into the hard upper torso'; return o; }
    var ks = EVK[code], tt;
    if (t < 90) { tt = t; o = glide(t, [[20, qx, q[1]], [25, ks[0][1], ks[0][2]]].concat(ks), 'ev' + code); }
    else if (t < 120) { o = glide(0, [[0, ks[ks.length - 1][1], ks[ks.length - 1][2]]], 'ev' + code); o.pose = 'floatWork'; o.rot = code === 'C4' ? 0 : 0.2; }
    else { tt = 90 - (t - 120) * (65 / 30); if (tt < 25) tt = 25; o = glide(t < 150 ? tt : 25 - Math.min(5, t - 150), [[20, qx, q[1]], [25, ks[0][1], ks[0][2]]].concat(ks), 'ev' + code); }
    o.eva = t >= 20 && t < 160; if (t >= 160) { o = glide(0, [[0, qx, q[1]]], 'eq' + code); o.pose = 'floatWork'; o.prop = code === 'C4' ? 'bottle' : undefined; o.note = 'Helmet off — drinking a whole bag of water'; return o; }
    o.note = t < 25 ? 'In the crew lock, helmet on' : t < 40 ? 'Waiting while the crew lock is pumped down to vacuum' : t < 90 ? 'Hand over hand along the handrails, two tethers trailing' : t < 105 ? (code === 'C4' ? 'In a foot restraint, driving the bolts with the pistol-grip tool' : 'Mating the power connectors') : t < 120 ? 'Watching the new array unroll' : 'Heading back to the airlock';
    if (t > 105 && t < 118 && code === 'C5') { o.pose = 'pointUp'; o.rot = 0; }
    return o;
  }
  /* airlock pressure gauge, hatch, vent puff, LOCKED flag is in mech-ext; tool LED + tether lines here */
  S.mid({ z: 57, name: 'EVA extras', bbox: false, minPx: 6 }, function (g) {
    var on = S.actionRunning('eva'), t = on ? S.actionTime('eva') : -1, q = W('QCL');
    // crew-lock pressure: 70→34 (25–31), hold, →0 (34–40); repress 150–158
    var kpa = !on ? 101 : t < 20 ? 101 : t < 25 ? XS.map(t, 20, 25, 101, 70) : t < 31 ? XS.map(t, 25, 31, 70, 34) : t < 34 ? 34 : t < 40 ? XS.map(t, 34, 40, 34, 0) : t < 150 ? 0 : t < 158 ? XS.map(t, 150, 158, 0, 101) : 101;
    if (g.vis(121, -32.5, 128, -27.5)) { K.gauge(g, 124.9, -28.6, 0.13, kpa / 120, { redline: 0.85 }); if (g.px > 40) g.text(Math.round(kpa) + ' kPa', 124.9, -28.85, { size: 0.08, fill: INK, align: 'center' });
      if (on && t > 25 && t < 40 && g.px > 14) { var a = S.t * 12; g.circle(123.4, -31.3, 0.12, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.line(123.4, -31.3, 123.4 + 0.11 * cos(a), -31.3 + 0.11 * sin(a), { stroke: INK, lw: 'fine' }); }
      if (on && t > 39.5 && t < 41.5) G.puff(g, 122.1, -30.9, PI, 1.2, 0.4);
      if (on && t > 40 && t < 158) G.leaf(g, 122.25, -30.6, 0.9, -PI / 2 - 1.3 * sm(clamp((t - 40) / 4, 0, 1)) * (t < 152 ? 1 : 1 - (t - 152) / 6)); }
    if (!on) return;
    // where the walkers leave one section and appear in the other: a dotted arrow on Quest's roof and a tag on the truss
    if (t > 40 && t < 152 && g.px > 8) { var e2 = at('E2'), e3 = at('E3'), dl = { stroke: '#e8c84a', lw: 'fine', dash: [3, 3] };
      g.line(e2[0], e2[1] + 0.2, e2[0] + 1.6, e2[1] + 1.6, dl); g.poly([e2[0] + 1.6, e2[1] + 1.6, e2[0] + 1.25, e2[1] + 1.55, e2[0] + 1.55, e2[1] + 1.25], { fill: '#e8c84a' });
      g.text('route continues in D–D ↗', e2[0] + 0.25, e2[1] - 0.25, { size: 0.28, fill: '#e8c84a', align: 'left', minPx: 6 });
      g.line(e3[0] - 1.6, e3[1] - 1.4, e3[0], e3[1], dl); g.text('from Quest (B–B)', e3[0] - 1.7, e3[1] - 1.6, { size: 0.28, fill: '#e8c84a', align: 'right', minPx: 6 }); }
    // tethers from each suited double to the last rail clip
    ['C4', 'C5'].forEach(function (code) { var c = G.crewByCode[code]; if (!c.suited) return; var o = evaOverride(code, S, G.crewState(c, S)); if (!o || !o.eva || t < 40) return; var ax = o.x < 110 ? Math.max(o.x - 1.4, 96) : (o.x > 121 && o.y < -26 ? 122.2 : o.x + 1.0), ay = o.y < -26 ? -31.6 : 6.9; g.quad(o.x, o.y, (o.x + ax) / 2, Math.min(o.y, ay) - 0.6, ax, ay, { stroke: '#e8c84a', lw: 'fine' });
      if (code === 'C4' && t > 90 && t < 105 && (t % 2) < 0.2) g.circle(o.x + 0.45, o.y + 0.1, 0.06, { fill: '#5ad07a' }); });
  });

  /* =========================== A3 catch a cargo ship =========================== */
  var LF = [6.0, 0, 2.4], MBB = [10.9, 9.5, 6.4], PARKT = [16.5, 12.0, 12.5];
  S.action({ id: 'capture', label: 'Catch a cargo ship with the arm', desc: 'A Cygnus freighter climbs up from Earth; the robot arm grabs it and berths it under Unity.', duration: 132, cooldown: 5,
    onStart: function (S) { S.state.rel = S.state.cyg ? 1 : 0; S.state.cyg = 0; },
    update: function (p, t, S) { var m = t - (S.state.rel ? 12 : 0); if (m > 80) S.state.cyg = 1; },
    onEnd: function (S) { S.state.cyg = 1; S.state.rel = 0; },
    camera: function (p, t, S) { var m = capT(S); if (m < -2 || m > 82) return null; if (m >= 41 && m < 56) { var cp = cygTop(m); return { x: cp[0] + 1.9, y: cp[1] - 2.6, w: 12 }; } if (m < 50) { var c = G.cygnus(S); return { x: 3, y: Math.min(-2, (c.top - 8 + 4) / 2), w: Math.max(34, 10 - c.top + 8) * 1.2 }; } return { x: 2, y: -2, w: 30 }; } });
  function capT(S) { return S.actionTime('capture') - (S.state.rel ? 12 : 0); }
  function cygTop(m) { // top of the ship (H) and X, by main-sequence time m
    if (m < 40) return [3.0, -56 + 42.5 * sm(m / 40) + 3.2];   // from ~50 m below up to the 10 m capture point
    if (m < 50) return [3.0, -10.3];
    if (m < 65) return [3.0, -10.3 + 6 * sm((m - 50) / 15)];
    if (m < 75) return [3.0 - 3.0 * sm((m - 65) / 10), -4.3 + 1.71 * sm((m - 65) / 10)];
    if (m < 80) return [0, -2.59 + 0.3 * sm((m - 75) / 5)];
    return [0, -2.29];
  }
  G.cygnus = function (S) {
    if (!S.actionRunning('capture')) return S.state.cyg ? { mode: 2, X: 0, top: -2.29, solid: false } : { mode: 0, X: 0, top: -2.29 };
    var t = S.actionTime('capture'), m = capT(S);
    if (m < 0) { var r = t / 12; return { mode: 1, X: 0, top: -2.29 - 8 * sm(r) - (r > 0.7 ? (r - 0.7) * 30 : 0), solid: true, puff: t > 9 && t < 9.4 }; }
    var p = cygTop(m); return { mode: m < 50 ? 1 : 2, X: p[0], top: p[1], solid: m < 82, puff: (m < 45 && (m % 4) < 0.2) || (m > 47 && m < 47.3) };
  };
  var armDef = G.armPose;
  function lerp3(a, b, f) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]; }
  G.armPose = function (S) {
    var base = armDef(S); if (!S.actionRunning('capture')) return base;
    var m = capT(S); if (m < 0) { var pin0 = [1.9, 0, -2.29 - 2.6]; return { B: LF, T: pin0, n: [1, 0, 0.2] }; }
    var c = cygTop(m), pin = [c[0] + 1.9, 0, c[1] - 2.6];
    if (m < 12) return { B: base.B, T: lerp3(base.T, LF, sm(m / 12)), n: [0.4, 0, 0.92] };
    if (m < 25) { var f = sm((m - 12) / 13); return { B: LF, T: lerp3(MBB, [9.5, 0, -7.0], f), n: [1, 0, 0.3 * (1 - f)] }; }
    if (m < 45) { var f2 = sm((m - 25) / 20), pre = [pin[0] + 0.6, 0, pin[2]]; return { B: LF, T: lerp3([9.5, 0, -7.0], m < 43 ? pre : pin, m < 43 ? f2 : 1), n: [1, 0, 0] }; }
    if (m < 100) return { B: LF, T: pin, n: [1, 0, 0] , load: 1 };
    if (m < 110) return { B: LF, T: lerp3(pin, MBB, sm((m - 100) / 10)), n: [1, 0, 0.4] };
    return { B: base.B, T: lerp3(LF, base.T, sm((m - 110) / 10)), n: [0.4, 0, 0.92] };
  };
  function capOverride(code, S, base) {
    var m = capT(S), o;
    if (code === 'C6' && m > -12) { o = glide(0, [[0, W('CUP')[0] - 0.3, W('CUP')[1] + 0.2]], 'c6'); o.pose = m > 45 && m < 50 ? 'pointUp' : 'floatWork'; o.rot = PI; o.note = m < 45 ? 'Flying the arm from the Cupola robotics station, hand controllers in both hands' : m < 52 ? 'Capture! Letting go of the controls' : 'The ground takes over the berthing; watching from the Cupola'; if (m > 45 && m < 50) o.rot = 0; return o; }
    if (code === 'C3' && m > -12) { if (m < 88) { o = glide(0, [[0, W('CUP')[0] + 0.5, W('CUP')[1] + 1.0]], 'c3'); o.note = 'Backing up the arm operator, reading out the checklist'; o.prop = 'clipboard'; o.rot = PI * 0.8; return o; } o = glide(m, [[88, W('UCN', 'A')[0] + 0.2, -1.0], [96, 0.2, -3.6]], 'c3b'); o.note = m < 96 ? 'Opening Unity\'s nadir hatch' : 'Opening the cargo ship: it smells of a new car — and fresh fruit'; o.prop = m > 98 ? 'bag' : undefined; return o; }
    return null;
  }

  /* =========================== A4 reboost =========================== */
  S.action({ id: 'reboost', label: 'Reboost', desc: 'The Progress fires its thrusters for a few minutes to lift the station back up; loose things drift aft.', duration: 45, cooldown: 5,
    onStart: function (S) { S.state.alt0 = S.state.alt; },
    update: function (p, t, S) { S.state.alt = t < 25 ? S.state.alt0 : t < 35 ? S.state.alt0 + 1.7 * (t - 25) / 10 : S.state.alt0 + 1.7; },
    onEnd: function (S) { if (S.state.alt > 412) S.state.alt = 408.0; },
    /* r4: the burn at Zvezda's tail, then pull out to show loose things drifting aft through Unity and Destiny */
    camera: function (p, t, S) { return t < 25 ? { x: -27, y: 0, w: 26 } : { x: -10, y: 0, w: 48 }; } });
  var ACC = 0.0112;   // drawn drift acceleration, chosen so a 2.7 m fall takes 22 s
  function driftX(t) { if (t < 5) return 0; if (t < 25) return 0.5 * ACC * (t - 5) * (t - 5); return 0.5 * ACC * 400 + ACC * 20 * (t - 25); }
  function reOverride(code, S, base) {
    var t = S.actionTime('reboost'), o;
    if (code === 'C1') { o = glide(t, [[0, base.x, base.y], [5, -23.3, 0.1]], 'rb1'); if (base.x > -16 || Math.abs(base.y) > 3) o = glide(0, [[0, -23.3, 0.1]], 'rb1'); o.note = t < 5 ? 'To the central post: burn in five seconds' : 'Watching the burn from the central post'; o.pose = t > 5 ? 'floatWork' : o.pose; o.prop = t > 5 ? 'tablet' : undefined; return o; }
    if (code === 'C2') { var x = Math.max(-28.3, -25.7 - driftX(t)); o = glide(0, [[0, x, 0.25]], 'rb2'); o.pose = 'float'; o.rot = -0.2; o.note = t < 5 ? 'Letting go of the table on purpose' : x > -28.3 ? '"Falling" aft, arms folded: the station is speeding up underneath him' : 'Bumped gently into the hatch rim'; return o; }
    if (code === 'C7' && t > 24 && t < 36) { o = glide(t, [[24, 9.2, -0.4], [30, 8.0 - driftX(30) + 0.3, 0.2]], 'rb7'); o.note = t < 30 ? 'Chasing a drifting pen' : 'Caught the pen'; o.prop = t > 30 ? 'tool' : undefined; return o; }
    if (base.act === 'run' || base.act === 'runT2' || base.act === 'cycle' || base.act === 'weights') { if (t < 25) { var b = {}; for (var k in base) b[k] = base[k]; b.pose = base.act === 'runT2' ? b.pose : 'stand'; b.u = null; b.note = 'Exercise paused for the burn'; return b; } }
    return null;
  }
  S.mid({ z: 58, name: 'reboost drift', bbox: [-30, -2, 22, 2], minPx: 10 }, function (g) {
    if (!S.actionRunning('reboost')) return; var t = S.actionTime('reboost'), d = driftX(t);
    if (t < 30) { g.push().translate(8.0 - d, 0.3).rotate(t * 0.3); g.rect(-0.07, -0.008, 0.14, 0.016, { fill: '#3d6fb0', stroke: INK, lw: 'hair' }); g.pop(); }
    g.push().translate(-0.8 - d * 0.9, 0.6); g.rrect(-0.08, -0.1, 0.16, 0.2, 0.04, { fill: '#9fd0ee', stroke: INK, lw: 'hair' }); g.pop();
    if (t > 5 && t < 30) { var s = Math.min(1, (t - 5) / 4) * (t < 25 ? 1 : 0.5); g.ellipse(-1.2 - d * 0.8, 0.55, 0.05 + 0.03 * s, 0.05 - 0.015 * s, { fill: '#b9741f', alpha: 0.9 }); }
    if (t < 5 && (S.t * 3 % 1) < 0.5 && g.px > 14) [[-23.8, 0.45], [3.75, 0.35], [9.7, 0.6], [134.5, -29.2]].forEach(function (q) { g.rect(q[0] - 0.17, q[1], 0.34, 0.05, { fill: '#f0c64a' }); });
  });
  S.fx({ z: 6, name: 'old orbit line', bbox: [-48, -1, 62, 0], minPx: 3 }, function (g) {
    if (!S.actionRunning('reboost')) return; var t = S.actionTime('reboost'); if (t < 25 || t > 40) return; var a = t < 30 ? (t - 25) / 5 : 1 - (t - 30) / 10;
    g.line(-46, -0.4, 60, -0.4, { stroke: '#ffd36a', lw: 'fine', dash: [6, 6], alpha: 0.7 * a }); if (g.px > 6) g.text('old orbit (symbolic)', 40, -0.75, { size: 0.35, fill: '#ffd36a', alpha: a, align: 'left' });
  });

  /* =========================== A5 orbital sunrise =========================== */
  S.action({ id: 'sunrise', label: 'Orbital sunrise', desc: 'Skip to the end of the night and watch the Sun come up over the curve of the Earth — sixteen times a day.', duration: 45, cooldown: 3,
    onStart: function (S) { var o = S.state.orb, base = Math.floor(o / 180) * 180; S.state.orb = base + 0.95 * 180; if (S.state.orb < o) S.state.orb += 180; },
    /* r4: the limb of the Earth and the Cupola (B–B) in one view */
    camera: function (p, t, S) { return t < 32 ? { x: 128, y: -37.5, w: 32 } : null; } });
  /* §8.5 / A5 18–24 s: at every sunrise the light comes from below and ahead, so Earth-facing undersides (and the
     forward faces of the upright modules in A–A) turn orange-pink first, then white, while the rest is still dark */
  var GLOW = [];
  G.mods.forEach(function (m) {
    if (m.v && m.view !== 'A') return; var pts = [], k, q;
    for (k = 0; k < m.p.length; k++) { q = G.mp(m, m.p[k][0], (m.v ? 1 : -1) * (m.p[k][1] + 0.05)); pts.push([q[0], q[1]]); }
    GLOW.push({ pts: pts, bb: m.bbox });
  });
  S.fx({ z: 85, name: 'sunrise glow', bbox: false }, function (g) {
    var ph = G.phi(S); if (ph > 0.03) return; var ts = ph * 180, a, col;
    if (ts < 2) { col = '#ff8a4a'; a = 0.55 * Math.min(1, ts / 0.4); } else if (ts < 3.5) { col = XS.col.mix('#ff8a4a', '#fff4d8', (ts - 2) / 1.5); a = 0.55; } else { col = '#fff4d8'; a = 0.55 * (1 - (ts - 3.5) / 1.9); }
    if (a <= 0.01) return;
    for (var i = 0; i < GLOW.length; i++) { var b = GLOW[i].bb; if (!b || !g.vis(b[0], b[1], b[2], b[3])) continue; g.polyline(GLOW[i].pts, { stroke: col, lw: 1.4, alpha: Math.min(0.55, a), join: 'round' }); }
  });
  function sunOverride(code, S, base) {
    if (code !== 'C3') return null; var t = S.actionTime('sunrise'), cu = W('CUP');
    var o = glide(t, [[1, cu[0] - 2.4, cu[1] + 2.6], [9, cu[0], cu[1]]], 'sr3'); o.hidden = t < 1; o.note = t < 9 ? 'Hurrying to the Cupola for the sunrise' : 'Shooting the sunrise through the Cupola windows'; if (t >= 9) { o.pose = 'floatWork'; o.prop = 'camera'; o.rot = PI; } return o;
  }

  /* =========================== who is taken over =========================== */
  G.crewOverride = function (code, S, base, suited) {
    var o = null;
    if (S.actionRunning('rotation')) o = rotOverride(code, S, base);
    if (!o && S.actionRunning('eva')) o = evaOverride(code, S, base);
    if (!o && S.actionRunning('capture')) o = capOverride(code, S, base);
    if (!o && S.actionRunning('reboost')) o = reOverride(code, S, base);
    if (!o && S.actionRunning('sunrise')) o = sunOverride(code, S, base);
    if (o && base.act === 'runT2' && !o.hidden && o !== base) { /* taken over: no longer on the T2 */ }
    return o;
  };
  /* while the capture action runs, the timetable's spacewalk (S8) is not drawn outside to keep the truss clear */
});
