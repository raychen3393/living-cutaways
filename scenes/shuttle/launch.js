/* SHUTTLE part — actions, the simulation state they drive, the flying vehicle (twang, liftoff, the cutaway "healing"),
   engine plumes, sparklers, deluge water, steam and smoke. Timing comes from X.ph(S) (main.js): a = action seconds,
   T = seconds about booster ignition (real time between T-31 and T+20). */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C, INK = XS.INK, lerp = XS.lerp, clamp = XS.clamp, sin = Math.sin, cos = Math.cos, PI = Math.PI, F = X.flat;
  var st0 = S.state; st0.hatch = 0; st0.srbArm = 0; st0.rssPrep = 0;

  /* =========================== ACTIONS =========================== */
  S.action({ id: 'launch', label: 'LAUNCH', desc: 'Clear the pad, run the terminal count, light three engines and two boosters. T-31 s to T+20 s plays in real time.', duration: 120, cooldown: 4,
    /* the camera frames the pad from T-9 s, then rises with the vehicle (bounds reach 300 m; above that the column fills the frame) */
    camera: function (pr, time, S) {
      var p = X.ph(S), T = p.T; if (T == null || T < -9) return p.gone && time < 96 ? { x: 0, y: 150, w: 330 } : null;
      if (T <= 0) return { x: -2, y: 36, w: 150 };
      var h = p.h, w = Math.min(330, 150 + 1.3 * h); return { x: -2 + Math.min(1, h / 120) * -6, y: Math.max(36, h + 28 - 0.12 * w), w: w };
    } });
  S.action({ id: 'arm', label: 'Swing the access arm', desc: 'The crew bridge swings 70° back to the tower. It can be put back in about 15 seconds if the crew has to get out.', toggle: true,
    onStart: function (S) { if (X.armWalkStart) X.armWalkStart(S); }, camera: function () { return { x: 12, y: 46, w: 34 }; } });
  S.action({ id: 'fill', label: 'Fill the tank', desc: 'Time-lapse of tanking: 2 million litres of liquid oxygen and hydrogen in 3 hours, loaded through the orbiter.', duration: 30, cooldown: 3, camera: function () { return { x: 0, y: 40, w: 60 }; } });
  S.action({ id: 'rss', label: 'Roll back the service structure', desc: 'Flashback to the day before: the Rotating Service Structure swings 120° away from the orbiter.', duration: 60, cooldown: 3, camera: function () { return { x: -10, y: 40, w: 110 }; } });
  S.action({ id: 'orbit', label: 'On orbit: doors and arm', desc: 'In the plan-view inset the payload-bay doors open, the radiators rise and the robot arm flies a demonstration.', duration: 45, cooldown: 3, camera: function () { var c = X.INSET.C; return { x: (c[0] + c[2]) / 2, y: (c[1] + c[3]) / 2 + 1, w: 56 }; } });
  S.action({ id: 'slowmo', label: 'Engine start, slow motion', desc: 'The first five seconds of a main engine’s life, slowed five times. Watch the pumps, the flame and the nozzle.', duration: 30, cooldown: 3, camera: function () { return { x: -9, y: 20, w: 16 }; } });

  /* =========================== STATE INTEGRATION =========================== */
  function toward(v, target, rate, dt) { return v < target ? Math.min(target, v + rate * dt) : Math.max(target, v - rate * dt); }
  var FILL_H = [[0, 0], [6, 0], [20, 0.98], [24, 1]], FILL_O = [[0, 0], [7, 0], [22, 0.98], [25, 1]];
  S.onUpdate(function (t, dt) {
    var st = S.state, p = X.ph(S), a = p.a, lr = p.run && a < 116;
    st.veh = p.fly ? 1 : 0; st.hatch = p.p1 ? 0 : 1; st.srbArm = lr && a >= 18 ? 1 : 0;
    var sig = st.veh + '|' + st.hatch + '|' + st.srbArm; if (sig !== X.sig) { X.sig = sig; S.redrawStatic(); }
    st.armPhi = toward(st.armPhi, (lr && a >= 14) || (S.actionRunning('arm') && S.actionTime('arm') >= (st.armWait || 0)) ? 70 : 0, lr ? 17.5 : 8, dt);
    var capOff = lr && a >= 25;
    st.hood = toward(st.hood, capOff ? 40 : 0, capOff || st.gox < 0.02 ? 13.3 : 0, dt);
    st.gox = toward(st.gox, capOff && st.hood > 39 ? 1 : 0, 0.25, dt);
    st.vent = toward(st.vent, lr && a >= 67 ? 1 : 0, 0.5, dt);
    if (S.actionRunning('fill')) { var f = S.actionTime('fill'); st.lh2 = X.interp(FILL_H, f); st.lox = X.interp(FILL_O, f); }
    else if (S.actionRunning('rss')) { var r = S.actionTime('rss'); st.lox = st.lh2 = clamp((r - 53) / 6, 0, 1); st.rss = r < 1 ? 120 * (1 - r) : r < 12 ? 0 : r < 52 ? 120 * XS.smooth((r - 12) / 40) : 120; st.rssPrep = clamp((r - 4) / 8, 0, 1); }
    else { st.rss = 120; st.rssPrep = 0; if (p.T != null && p.T > -6.6) { var u = clamp((p.T + 6.6) / 26.6, 0, 1); st.lox = 1 - 0.26 * u; st.lh2 = 1 - 0.055 * u; } else { st.lox = toward(st.lox, 1, 0.5, dt); st.lh2 = toward(st.lh2, 1, 0.5, dt); } }
    st.scorch = p.T != null && p.T > 0 ? 1 : toward(st.scorch, 0, 0.02, dt);
  });

  /* =========================== VEHICLE FRAME (twang about the hold-down plane, then the climb) =========================== */
  X.veh = S.frame(function (t, S) { var p = X.ph(S); if (!p.fly) return [0, 0, 0]; var r = -p.tw; return [15.2 * sin(r), 15.2 - 15.2 * cos(r) + p.h, r]; });

  /* engine plume in world/vehicle coordinates. pw 0..1; early = ragged orange hydrogen flame, then pale blue with shock diamonds */
  X.plume = function (g, e, pw, t, seed) {
    if (pw <= 0.01) return; var E = X.ep(e, 4.27, 0), a = e.a, q = e.p, i;
    function P(s, r) { return [E[0] + s * a[0] + r * q[0], E[1] + s * a[1] + r * q[1]]; }
    if (pw < 0.36) {               // start transient: a soft two-tone hydrogen flame growing out of the throat, no shock cells yet
      var L = 1.5 + 15 * pw, fk = 0.12 * sin(t * 37 + seed) + 0.08 * sin(t * 59 + seed * 2), wb = 1.05;
      var shape = function (sc, wsc) { var pts = [], n = 10, j; for (j = 0; j <= n; j++) { var u = j / n, wv = wsc * (wb + 0.55 * Math.sqrt(u) - 1.6 * u * u * u) * (1 + fk * u); pts.push(P(L * sc * u, -Math.max(0.05, wv))); }
        for (j = n; j >= 0; j--) { var u2 = j / n, wv2 = wsc * (wb + 0.55 * Math.sqrt(u2) - 1.6 * u2 * u2 * u2) * (1 - fk * u2); pts.push(P(L * sc * u2, Math.max(0.05, wv2))); } return F(pts); };
      g.poly(shape(1.0 + fk, 1.0), { fill: '#ff9a3a', alpha: 0.8 }); g.poly(shape(0.7, 0.62), { fill: '#ffe27a', alpha: 0.9 }); g.poly(shape(0.4, 0.35), { fill: '#fffbe6', alpha: 0.9 });
      if (pw > 0.03 && pw < 0.09) { var fp = (pw - 0.03) / 0.06, Ep = P(0.6, 0); g.circle(Ep[0], Ep[1], 0.8 + 2.4 * fp, { fill: '#fff6d0', alpha: 0.75 * (1 - fp) }); }     // the "pop": unburnt hydrogen lighting at the exit
      if (pw < 0.12) for (i = 0; i < 4; i++) { var c0 = P(1 + i * 1.2 + (t * 6 % 1.2), 0.6 * sin(i * 2 + seed)); g.circle(c0[0], c0[1], 0.5 + i * 0.2, { fill: '#f4f6f7', alpha: 0.5 }); }     // cold vapour falling from the bell
      return; }
    var k = clamp((pw - 0.36) / 0.4, 0, 1), Lb = lerp(8, 15, k), w1 = lerp(1.6, 0.75, k), fl = 0.05 * sin(t * 53 + seed);
    // hydrogen-rich exhaust afterburning where it meets the air: a ragged orange-pink sheath
    g.poly(F([P(0, -1.2), P(Lb * 0.45, -w1 - 0.55 - fl), P(Lb * 1.12, -w1 * 0.6), P(Lb * 1.3, 0), P(Lb * 1.12, w1 * 0.6), P(Lb * 0.45, w1 + 0.55 + fl), P(0, 1.2)]), { fill: '#ffb070', alpha: 0.32 * (0.6 + 0.4 * k) });
    // the plume proper: translucent blue, then a bright blue-white core
    g.poly(F([P(0, -1.13), P(Lb, -w1), P(Lb + 1.2, 0), P(Lb, w1), P(0, 1.13)]), { fill: '#a9cdf6', alpha: 0.72 });
    g.poly(F([P(0, -0.85), P(Lb * 0.85, -w1 * 0.45), P(Lb * 0.95, 0), P(Lb * 0.85, w1 * 0.45), P(0, 0.85)]), { fill: '#eef6ff', alpha: 0.8 });
    // Mach diamonds: standing shock cells 3 m apart, the first one brightest
    if (k > 0.15) for (i = 0; i < 4; i++) { var d = 1.6 + i * 3.0 + 0.06 * sin(t * 60 + i), w = 0.78 - i * 0.12, h = 1.25 - i * 0.12, al = (0.95 - i * 0.16) * clamp(k * 1.5, 0, 1);
      g.poly(F([P(d - h, 0), P(d, -w), P(d + h, 0), P(d, w)]), { fill: '#fffbe0', stroke: '#ffd27a', lw: 'hair', alpha: al }); g.poly(F([P(d - h * 0.5, 0), P(d, -w * 0.45), P(d + h * 0.5, 0), P(d, w * 0.45)]), { fill: '#ffffff', alpha: al }); }
  };
  /* X.srbPlume (booster flame) lives in launchfx.js */

  /* =========================== THE MOVING STACK =========================== */
  function exterior(g) {       // the vehicle as a solid object (after the cutaway heals)
    g.poly(F(X.srbOutline(0)), { fill: C.srbW, stroke: INK, lw: 'obj' }); g.shade(X.SRBX + 0.6, 17.5, 1.25, 38, 0.14); [27, 35.2, 43.4, 52.2, 55.4].forEach(function (y) { g.line(X.SRBX - X.SRBR, y, X.SRBX + X.SRBR, y, { stroke: '#8d949b', lw: 'fine' }); });
    g.poly(F(X.etOutline(0.08)), { fill: C.foam, stroke: INK, lw: 'obj' }); g.rect(-4.28, 49.33, 8.56, 7.06, { fill: C.foamD }); g.shade(1.6, 24, 2.6, 34, 0.14); g.light(-3.6, 26, 0.9, 30, 0.12);
    g.rect(-4.8, 26, 0.5, 26, { fill: '#b9c9a8', stroke: INK, lw: 'hair' });
    g.poly(F(X.TAIL), { fill: C.orbW, stroke: INK, lw: 'obj' }); g.poly(F(X.OMS), { fill: C.orbW, stroke: INK, lw: 'obj' });
    g.poly(F(X.ORB), { fill: C.orbW, stroke: INK, lw: 'obj' });
    g.poly([-6.98, 53.2, -6.39, 52.59, -5.96, 51.57, -5.71, 50.05, -5.55, 48.02, -5.45, 44.41, -5.45, 26.17, -5.55, 20.59, -6.5, 20.7, -6.5, 44.4, -6.7, 48.5, -7.2, 51.6, -7.6, 52.8], { fill: C.tile });
    g.poly([-10.95, 47.3, -10.28, 48.2, -9.42, 49.05, -9.2, 48.6, -10.1, 47.7, -10.7, 47.0], { fill: C.tile }); g.line(-11.14, 26, -11.22, 44.5, { stroke: '#8d949b', lw: 'fine' });
    g.rect(-9.4, 46.9, 0.9, 0.5, { fill: '#b03030' }); g.rect(-9.4, 47.15, 0.9, 0.08, { fill: '#fff' }); g.rect(-9.4, 47.15, 0.35, 0.25, { fill: '#2b3a75' });                         // plain flag on the sidewall
  }
  function interiorSimple(g, p, t) {   // the cut vehicle at mid detail, used while it sways and lifts
    var E = X.ENG;
    g.poly(F(X.TAIL), { fill: '#a7b07a', stroke: C.orbW, lwWorld: 0.12 }); g.poly(F(X.OMS), { fill: C.orbW, stroke: INK, lw: 'obj' });
    g.poly(F(X.ORB), { fill: '#3d4654', stroke: INK, lw: 'obj' });
    g.push(); g.clip(function (c) { X.trace(c, X.ORBIN); }); g.rect(-11.5, 49.59, 6.2, 3.7, C.primerS); g.rect(-11.5, 44.41, 6.2, 5.18, '#5d6746'); g.rect(-11.5, 26.12, 6.2, 18.29, '#b5b7af'); g.rect(X.BAY.x1, 26.12, 1, 18.29, C.primerS); g.rect(-11.5, 20.4, 6.2, 5.6, C.aft); g.pop();
    g.poly(F(X.CM), { fill: C.cabin, stroke: '#2c3340', lw: 'obj' }); g.rect(-8.71, 44.56, 0.06, 4.3, { fill: '#2c3340' }); g.rect(-6.68, 44.56, 0.06, 5, { fill: '#2c3340' }); g.rect(-6.62, 44.6, 0.58, 4.95, { fill: '#7d8468' }); g.rect(-8.68, 48.0, 2.0, 0.5, { fill: C.nomex, stroke: INK, lw: 'hair' });
    g.poly([-8.85, 48.5, -10.15, 48.07, -10.07, 47.83, -8.77, 48.26], { fill: '#3c4250' }); g.circle(X.HATCH[0], X.HATCH[1], 0.51, { fill: '#b9bec3', stroke: INK, lw: 'fine' });
    X.drawSeat(g, -9.05, 47.0, 1); X.drawSeat(g, -9.05, 45.75, 1); X.drawSeat(g, -6.95, 46.33, 0);
    g.rect(-9.2, 36.4, 1.3, 6.8, { fill: '#f4f1e8', stroke: INK, lw: 'fine' }); g.poly([-9.2, 36.4, -10.58, 35.6, -10.58, 30.2, -9.45, 29.4, -7.65, 29.4, -6.52, 30.2, -6.52, 35.6, -7.9, 36.4], { fill: '#5d584c', stroke: '#f4f1e8', lwWorld: 0.1 });
    g.poly([-5.55, 20.59, -5.9, 20.6, -6.03, 18.24, -5.68, 18.22], { fill: '#d7dbe0', stroke: INK, lw: 'obj' });
    g.polyline(X.BELLY.map(function (q) { return [q[0] - 0.045, q[1]]; }), { stroke: C.tile, lwWorld: 0.11, minLw: 1.8 });
    var gim = p.T > 0 ? 0.017 * sin(t * 7) : 0; X.drawEngine(g, E[1], false, gim, p.ssme, t); X.drawEngine(g, E[0], true, -gim, p.ssme1, t);
    // tank
    g.poly(F(X.etOutline(0.08)), { fill: C.foam }); g.rect(-4.15, 49.33, 8.3, 7.06, '#7f8a6c'); g.rect(-4.15, 52.62, 8.3, 0.76, { fill: '#9aa3ad', stroke: INK, lw: 'fine' });
    g.path(function (c) { X.loxPath(c); }, { fill: C.tankIn, stroke: '#2c3340', lw: 'obj' }); g.path(function (c) { X.lh2Path(c); }, { fill: C.tankIn, stroke: '#2c3340', lw: 'obj' });
    X.drawLiquids(g, t, S.state.lox, S.state.lh2); K.pipe(g, X.LOXLINE, 0.43, { color: '#b9c9a8' });
    // booster
    var burn = p.T > 0 ? 0.009 * p.T : 0; X.srbInside(g, burn, p.T >= 0); g.polyline(X.srbOutline(0), { stroke: '#2c3340', lwWorld: 0.07, minLw: 1.5 });
    if (p.T >= 0 && p.T < 0.6) { var fy = lerp(51.5, 20, clamp(p.T / 0.5, 0, 1)); g.circle(X.SRBX, fy, 1.2, { fill: '#ffffff', alpha: 0.9 }); g.circle(X.SRBX, 51.5, 1.6 * (1 - p.T / 0.6), { fill: '#ffffff' }); }      // igniter flash, flame front down the bore
  }
  S.mid({ z: 20, frame: X.veh, name: 'vehicle', bbox: false }, function (g, t) {
    var p = X.ph(S); if (!S.state.veh || p.T == null || p.gone) return;
    var len = Math.min(150, 15.45 + p.h + 5.5);
    if (p.srb) X.srbPlume(g, len, t);
    X.plume(g, X.ENG[1], p.ssme, t, 1); X.plume(g, X.ENG[0], p.ssme1, t, 4);
    if (p.heal < 1) interiorSimple(g, p, t);
    if (p.heal > 0) { g.alpha(p.heal); exterior(g); g.alpha(1); }
    if (p.T > 1 && p.T < 3.5) { var i, r = XS.rand(3); for (i = 0; i < 10; i++) g.rect(-7.5 + r.range(-0.8, 0.8), 51 - (p.T - 1) * (6 + r.range(0, 9)), 0.16, 0.16, { fill: '#fff' }); }     // RCS rain covers tear away
  });

  /* =========================== SLOW-MOTION ENGINE START (A6): live engines over the static ones =========================== */
  var STEPS = [[0, 'Start command: spark igniters fire in both preburners and the main chamber'], [0.5, 'Main fuel valve opens: liquid hydrogen chills the nozzle tubes'], [1.0, 'Preburner oxidiser valves crack open in scheduled steps'], [1.5, 'Turbopumps spin up on tank pressure and first combustion'],
    [7.0, 'Prime: preburners and main chamber fully lit'], [12, 'Closed-loop thrust control; chamber pressure climbing'], [15, 'Flow separation: the bell flexes under side loads'], [19, '100 % rated power: mixture ratio 6.03 : 1'], [25, 'Illustration only: on launch day they keep burning for 8½ minutes']];
  X.slowPw = function () { var s = S.actionTime('slowmo'); if (!S.actionRunning('slowmo')) return 0; return s < 25 ? clamp(s / 5 / 4.2, 0, 1) : clamp(1 - (s - 25) / 4, 0, 1); };
  S.mid({ z: 21, name: 'slow-mo engines', bbox: [-16, 0, -2, 24] }, function (g, t) {
    if (!S.actionRunning('slowmo')) return; var s = S.actionTime('slowmo'), pw = X.slowPw(), ts = s / 5, i, lab = STEPS[0][1];
    X.plume(g, X.ENG[1], pw, ts, 1); X.plume(g, X.ENG[0], pw, ts, 4);
    X.drawEngine(g, X.ENG[1], false, 0, pw, ts); X.drawEngine(g, X.ENG[0], true, 0, pw, ts);
  });
  S.fx({ z: 90, name: 'slow-mo caption', bbox: [-14.7, 22.8, -10.3, 24.2] }, function (g) {
    if (!S.actionRunning('slowmo')) return; var s = S.actionTime('slowmo'), pw = X.slowPw(), ts = s / 5, i, lab = STEPS[0][1];
    for (i = 0; i < STEPS.length; i++) if (s >= STEPS[i][0]) lab = STEPS[i][1];
    g.rect(-14.6, 22.9, 4.2, 1.25, { fill: '#fbfaf3', stroke: INK, lw: 'fine' }); g.text(lab, -12.5, 23.8, { size: 0.2, fit: 3.9, fill: INK, align: 'center', minPx: 4 });
    g.text('fuel pump ' + Math.round(35360 * pw) + ' rpm   oxidiser pump ' + Math.round(28120 * pw) + ' rpm', -12.5, 23.35, { size: 0.17, fit: 3.9, fill: C.pLox, align: 'center', font: 'mono', minPx: 4 });
    g.text('T+' + ts.toFixed(2) + ' s', -12.5, 23.02, { size: 0.16, fill: C.red, align: 'center', font: 'mono', minPx: 4 });
  });
  function sparkOn(t, S) { var p = X.ph(S); return (p.T != null && p.T > -10 && p.T < -2) || (S.actionRunning('slowmo') && S.actionTime('slowmo') < 26); }
  S.emitter({ kind: 'spark', x: -12.5, y: 16.3, rate: 40, life: 0.9, vel: [3.5, 4.5], spread: 0.9, size: 0.09, color: '#fff6c8', color2: '#ffb347', on: sparkOn, minPx: 5, name: 'sparkler 1' });
  S.emitter({ kind: 'spark', x: -6.1, y: 16.1, rate: 40, life: 0.9, vel: [-3.0, 4.5], spread: 0.9, size: 0.09, color: '#fff6c8', color2: '#ffb347', on: sparkOn, minPx: 5, name: 'sparkler 2' });

  /* =========================== WATER, STEAM, FIRE at the pad (world-fixed) =========================== */
  /* trench exhaust, deluge, rainbirds and the clouds: launchfx.js */
  function TT(S) { var p = X.ph(S); return p.T == null ? (p.gone ? 99 : -99) : p.T; }
  // auxiliary power unit exhaust at the fin root (T-5:00 on), booster hydraulic unit wisp (T-28 s on), hold-down nut puffs at T-0
  S.emitter({ kind: 'exhaust', x: -11.2, y: 24.9, rate: 8, life: 1.6, size: 0.3, grow: 0.5, vel: [-2.2, 1.6], wind: -1, alpha: 0.45, color: '#e8e4d6', minPx: 5, name: 'APU exhaust', on: function (t, S) { var p = X.ph(S); return p.run && p.a >= 18 && p.a < 67.5; } });
  S.emitter({ kind: 'exhaust', x: 8.7, y: 16.9, rate: 6, life: 1.4, size: 0.25, grow: 0.4, vel: [1.6, 1.2], wind: -1, alpha: 0.45, color: '#e8e4d6', minPx: 5, name: 'SRB HPU exhaust', on: function (t, S) { var T = TT(S); return T > -28 && T < 0.3; } });
  S.emitter({ kind: 'dust', x: 6.36, y: 15.3, box: [4.4, 0.3], rate: 60, life: 0.5, size: 0.3, vel: [0, 1], spread: 3, color: '#fff', minPx: 5, name: 'frangible nuts', on: function (t, S) { var T = TT(S); return T >= 0 && T < 0.2; } });
  // flare stack reacts in site.js; scorch on the deck after launch
  S.fx({ z: 1, name: 'deck scorch', bbox: [-27, 14, 21, 14.6], minPx: 4 }, function (g) { var s = S.state.scorch; if (s > 0.02) g.rect(-26.4, 14.33, 47, 0.1, { fill: '#3d2c28', alpha: 0.6 * s }); });
});

/* ASCENT RULER (r4): while the launch camera follows the climb, an altitude scale and call-outs stand in the empty sky */
XS.part('shuttle', function (S) {
  var X = XS.sc_shuttle, INK = XS.INK, RX = 62;
  var CALLS = [[125, 'Clears the lightning mast, T+6 s'], [170, 'Roll: turns onto its course, T+7 s'], [320, 'Already 300 km/h, T+10 s'], [700, 'At T+26 s the engines throttle back to ease through maximum air pressure (max‑Q)'], [1100, 'Speed of sound at about T+50 s; max‑Q at T+60 s, 11 km up']];
  S.fx({ z: 80, name: 'ascent ruler', bbox: [RX - 6, 0, RX + 60, 1300] }, function (g) {
    var p = X.ph(S); if (!p.run || p.a < 69 || p.a > 88 || !(p.h > 12)) return;
    var top = Math.min(1300, p.h + 260), y, i, al = Math.min(1, (p.h - 12) / 20);
    g.alpha(al);
    g.line(RX, 0, RX, top, { stroke: INK, lw: 'fine' });
    for (y = 50; y <= top; y += 50) { var big = y % 250 === 0; g.line(RX - (big ? 2.4 : 1.2), y, RX, y, { stroke: INK, lw: big ? 'obj' : 'fine' });
      if (Math.abs(y - p.h) * g.px > 16) g.text(y + ' m', RX - 3, y, { px: big ? 13 : 11, fill: INK, align: 'right', baseline: 'middle', halo: '#dfeaf4', minPx: 0 }); }
    for (i = 0; i < CALLS.length; i++) { var c = CALLS[i]; if (c[0] > top) continue;
      g.line(RX, c[0], RX + 3, c[0], { stroke: X.C.red, lw: 'obj' }); g.text(c[1], RX + 4, c[0], { px: 13, fill: INK, baseline: 'middle', halo: '#dfeaf4', minPx: 0 }); }
    // the climbing vehicle's own height on the scale
    g.poly([RX, p.h, RX + 1.8, p.h + 1.2, RX + 1.8, p.h - 1.2], { fill: X.C.red });
    g.text(Math.round(p.h) + ' m', RX - 3, p.h, { px: 13, fill: X.C.red, weight: 700, align: 'right', baseline: 'middle', halo: '#dfeaf4', minPx: 0 });
    g.alpha(1);
  });
});
