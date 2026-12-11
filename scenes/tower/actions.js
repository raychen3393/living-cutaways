/* TOWER part: actions.js — the six buttons (dossier section 6). The mechanisms themselves read S.actionRunning /
   S.actionTime in main.js (gates, portcullises, tide, dusk) and in the z-files (salute guns, coinage, birds).
   Here: the action definitions, the night lantern party (A6) and the garrison manning the walls (A2). */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, CO = T.cos, Wp = T.Wp, PW = T.PW, wy = PW.y;

  /* ---- action cameras (round 3): each set piece frames itself while it runs; a drag or wheel cancels it ---- */
  var who = {};
  function find(name) { if (who[name] === undefined) { who[name] = null; S.eachPerson(function (p) { if (p.name === name && !who[name]) who[name] = p; });
      if (name === 'Thomas Cromwell') S.eachPerson(function (p) { if (p.name === name && /Essex/.test(p.role || '')) who[name] = p; }); }   // round 4: a random Tudor name can also come out as "Thomas Cromwell"
    return who[name]; }
  function camPrisoner() { var s = S.state.s1, E = T.S1;
    if (s < E.land + 2) return { x: Math.max(-60, T.bargeX() + 4), y: 2, w: 34 };
    var c = find('Thomas Cromwell'); if (c && c.wx != null && s < 200) return { x: Math.max(40, Math.min(72, c.wx + 1.5)), y: c.wy + 1.6, w: 24 };   // round 4: tighter, following him up the lane
    return { x: 60, y: 6, w: 40 }; }
  /* round 4: "Shut the gates!" as four shots: the alarm bell and drum; the Byward portcullis dropping free and its
     drawbridge rising (Detail W); the Garden Tower grille running down; the garrison running to its posts */
  function camGates(p, a) { if (a < 4.5) return { x: 52, y: 13.6, w: 40 }; if (a < 14.5) return { x: 13.5, y: -50, w: 26 };
    if (a < 24) return { x: 60.5, y: 8.4, w: 24 }; if (a < 41) return { x: 72, y: 10.5, w: 46 }; return null; }
  function camNight(p, a) {
    var A = find('The Gentleman Porter (on A–A)'), W = find('The Gentleman Porter');
    if (a < 3) return { x: 10, y: -50, w: 40 };
    if (a < sch.a0 - 0.5) { if (W && W.wx != null) return { x: W.wx, y: W.wy + 2, w: 26 }; return null; }
    if (A && A.wx != null && a < N.end) return { x: Math.min(70, A.wx + 3), y: A.wy + 2, w: 26 };
    return { x: 60, y: 8, w: 40 }; }
  S.action({ id: 'prisoner', label: 'Bring in the prisoner', duration: 108, cooldown: 5, camera: camPrisoner,
    desc: '10 June 1540: Thomas Cromwell is rowed in under the wharf, lands at the water stairs and is handed to the Lieutenant.',
    onStart: function (S) { var st = S.state; st.a1 = 1; if (st.s1 > 40 || st.s1 < 30) st.s1 = 30; } });   // round 4: start clear of the hulk, already pulling for the wharf
  S.action({ id: 'gates', label: 'Shut the gates!', duration: 45, cooldown: 5, camera: camGates,
    desc: 'Alarm: the bell and the drum, the Byward portcullis dropped and its drawbridge raised, the Garden Tower grille run down, the garrison at its posts.' });
  S.action({ id: 'salute', label: 'Fire a salute', duration: 40, cooldown: 8, camera: function () { return { x: 12, y: 5, w: 36 }; }, onStart: function (S) { var st = S.state; st.cro = ((36 - (S.t + 20)) % 98 + 98) % 98; },   // round 4: the crane slings and hoists a barrel while the guns fire
    desc: 'Twelve salute chambers and three great guns on the wharf. No salute is recorded for this day: this is the Tower\'s practice for royal occasions.' });
  S.action({ id: 'coin', label: 'Strike the coinage', duration: 50, cooldown: 5, camera: function (p, a) {   // round 4: the camera steps through the stations of the chain at about w 10
      if (a < 9) return { x: 197.0, y: 7.9, w: 9 }; if (a < 15) { var v = XS.clamp((a - 9) / 6, 0, 1); return { x: XS.lerp(197.6, 204.0, v), y: XS.lerp(7.9, 10.7, v), w: 11 }; }
      if (a < 23) return { x: 204.4, y: 10.7, w: 9 }; if (a < 31) return { x: 203.2, y: 10.7, w: 9 }; if (a < 38) return { x: 205.2, y: 9.0, w: 10 }; return { x: 203.8, y: 7.4, w: 10 }; },   // centres a little low: the step card sits in the lower-left corner
    desc: 'One bar of silver followed from the crucible to the struck groat, sped up and in order.' });
  S.action({ id: 'tide', label: 'Turn the tide', duration: 35, cooldown: 3, camera: function () { return { x: 17, y: 0.5, w: 38 }; },
    desc: 'Runs a whole tide in about a minute: watch the sluice, the basin, the foreshore and the boats.' });
  S.action({ id: 'night', label: 'Lock up for the night', duration: 128, cooldown: 5, camera: function (p, a) { return camNight(p, a); },
    desc: 'Dusk; the Gentleman Porter and his warders lock the gates with a lantern and keys. Not the modern Ceremony of the Keys.' });

  /* ---- A6: the lantern party. Detail W: Byward -> out to the Lion Gate (locked), back through the Middle Tower and the
     Byward (each locked, each drawbridge raised behind them); then on A-A: in from the backdrop at Water Lane, challenged
     at the Garden Tower, up the ramp (grille lowered behind them) and the keys into the Lieutenant's garden door.
     The schedule is computed here and written into T.N, which main.js uses to drive the gates. */
  function nT() { return S.actionRunning('night') ? S.actionTime('night') : null; }
  var V = 2.3, N = T.N, tt = 3, sch = {};
  sch.t1 = tt + (97.5 - 6.0) / V; sch.t2 = sch.t1 + 4; sch.t3 = sch.t2 + 8 / V; sch.t4 = sch.t3 + 3;
  sch.t5 = sch.t4 + 42.5 / V; sch.t6 = sch.t5 + 3; sch.t7 = sch.t6 + 40 / V; sch.t8 = sch.t7 + 3; sch.t9 = sch.t8 + 5.5 / V;
  sch.a0 = sch.t9 + 0.6; sch.a1 = sch.a0 + 4.4 / 1.8; sch.a2 = sch.a1 + 4.5; sch.a3 = sch.a2 + (73 - 54.4) / 1.6;
  N.gl = [sch.t1 + 0.6, sch.t5 + 0.6, sch.t7 + 0.6]; N.db = [sch.t3 + 0.4, sch.t4 + 37 / V, sch.t6 + 36.5 / V];
  N.pcDown = sch.a2 + (68.5 - 54.4) / 1.6; N.door = [sch.a3, sch.a3 + 3.5]; N.chal = [sch.a1, sch.a2]; N.end = sch.a3 + 8; T.Nsch = sch;
  var party = { gp: { costume: CO.officer(980, { garmentColor: '#2a2630', cape: '#3a2a22' }), role: 'Gentleman Porter', name: 'The Gentleman Porter' } };
  [0, 1, 2, 3].forEach(function (k) { party['w' + k] = { costume: CO.warder(981 + k), role: 'Warder of the night watch', prop: 'halberd' }; });
  S.story({
    name: 'Locking up (W)', actors: party, loop: false, clock: nT, idleHidden: true,
    script: function (a) {
      a.gp.at.apply(a.gp, Wp(97.5, wy).concat([-1])).prop('lantern').hide(tt)
        .note('Out to the Lion Gate with the keys and a lantern: the gates are locked every night').walkTo([Wp(6.0, wy)], { speed: V })
        .pose('turn', 4, { note: 'Locking the Lion Gate: leaves shut, key turned, bar across', facing: -1 })
        .walkTo([Wp(14, wy)], { speed: V, facing: 1 }).pose('stand', 3, { facing: -1, note: 'Watching the Lion Gate drawbridge go up behind them' })
        .walkTo([Wp(56.5, wy)], { speed: V, facing: 1, note: 'Back across the causeway to the Middle Tower' }).pose('turn', 3, { facing: -1, note: 'Locking the Middle Tower gate' })
        .walkTo([Wp(96.5, wy)], { speed: V, facing: 1, note: 'Over the bridge to the Byward Tower' }).pose('turn', 3, { facing: -1, note: 'Locking the Byward gate behind them' })
        .walkTo([Wp(102, wy)], { speed: V, facing: 1, note: 'On into Water Lane' }).hide(60);
      [0, 1, 2, 3].forEach(function (k) {
        var A = a['w' + k], off = 1.0 + k * 0.9;
        A.at.apply(A, Wp(97.5 + off, wy).concat([-1])).hide(tt).walkTo([Wp(6.0 + off, wy)], { speed: V }).until(sch.t2, 'guard')
          .walkTo([Wp(14 + off, wy)], { speed: V, facing: 1 }).until(sch.t4, 'guard').walkTo([Wp(56.5 + off, wy)], { speed: V, facing: 1 }).until(sch.t6, 'guard')
          .walkTo([Wp(96.5 + off, wy)], { speed: V, facing: 1 }).until(sch.t8, 'guard').walkTo([Wp(102 + off, wy)], { speed: V, facing: 1 }).hide(60);
      });
    }
  });
  var partyA = { gp: { costume: CO.officer(980, { garmentColor: '#2a2630', cape: '#3a2a22' }), role: 'Gentleman Porter', name: 'The Gentleman Porter (on A–A)' } };
  [0, 1, 2, 3].forEach(function (k) { partyA['w' + k] = { costume: CO.warder(981 + k), role: 'Warder of the night watch', prop: 'halberd' }; });
  S.story({
    name: 'Locking up (A–A)', actors: partyA, loop: false, clock: nT, idleHidden: true,
    script: function (a) {
      var ry = T.rampY;
      a.gp.at(50, 2.4, 1).prop('lantern').hide(sch.a0).note('Bringing the keys up Water Lane from the Byward Tower').walkTo(54.4, 2.4, { speed: 1.8 })
        .pose('stand', sch.a2 - sch.a1, { note: 'Challenged by the sentry at the Garden Tower; he answers and is let pass (no words are recorded for 1540)' })
        .walkTo([[56, 2.4], [67, 4.6], [73.1, ry(73.1)]], { speed: 1.6, note: 'Up the ramp to the Lieutenant\'s lodging: the keys are kept there overnight' })
        .hide(60);
      [0, 1, 2, 3].forEach(function (k) {
        var A = a['w' + k], off = 1.0 + k * 0.9, sx = 71.6 - k * 1.0;
        A.at(50 - off, 2.4, 1).hide(sch.a0).walkTo(54.4 - off, 2.4, { speed: 1.8 }).until(sch.a2, 'guard')
          .walkTo([[56, 2.4], [67, 4.6], [sx, ry(sx)]], { speed: 1.6 }).pose('guard', 4, { facing: 1, note: 'Waiting while the keys are taken in' }).walkTo([[67, 4.6], [62, ry(62)]], { speed: 1.2, facing: -1, note: 'Down to the Garden Tower guard room for the night' }).hide(60);
      });
    }
  });
  /* the Lieutenant's garden door opens on a bar of warm light for the keys, then shuts */
  S.fx({ z: 2, name: 'lodging door light', bbox: [72, 5, 74.5, 8] }, function (g) {
    var n = nT(); if (n == null || n < N.door[0] - 0.5 || n > N.door[1] + 0.5) return;
    var o = XS.clamp(Math.min(n - N.door[0] + 0.5, N.door[1] + 0.5 - n) / 0.8, 0, 1);
    g.rect(72.6, 5.22, 1.1 * o, 1.7, { fill: '#ffd98a', alpha: 0.85 }); g.poly([72.6, 5.22, 72.6 + 1.1 * o, 5.22, 73.6 + 1.1 * o, 4.9, 71.9, 4.9], { fill: '#ffd98a', alpha: 0.35 * o });
  });

  /* round 4: while "Bring in the prisoner" runs, a small marker over Cromwell so he can be picked out of his escort */
  S.fx({ z: 20, name: 'A1 prisoner marker', bbox: false }, function (g, t) {
    if (!S.actionRunning('prisoner')) return; var c = find('Thomas Cromwell'); if (!c || c.wx == null || c.hidden === true) return;
    if (S.state.s1 > 200) return; var x = c.wx, y = c.wy + 2.15 + 0.06 * Math.sin(t * 3), k = 1 / g.px;
    g.poly([x - 7 * k, y + 9 * k, x + 7 * k, y + 9 * k, x, y], { fill: '#b03a1e', stroke: '#fff8e8', lw: 'fine' });
    g.text('Cromwell', x, y + 18 * k, { px: 12, align: 'center', fill: '#b03a1e', weight: 700, halo: true, minPx: 0 });
  });
  /* ---- A2: the garrison runs to the walls (visible 18–32 s of the alarm) ---- */
  var MATCH = [], PI = Math.PI;
  function manned() { if (!S.actionRunning('gates')) return false; var a = S.actionTime('gates'); return a > 18 && a < 40; }
  [[191.2, T.NG.icWalk, -1], [192.6, T.NG.icWalk, -1], [207.6, T.NG.ocWalk, 1], [209.0, T.NG.ocWalk, 1],
   [104.4, T.WT.walk, -1], [108.0, T.WT.walk, -1], [124.6, T.WT.walk, 1], [128.4, T.WT.walk, 1],
   [59.2, T.GT.roof, -1], [61.4, T.GT.roof, -1], [63.4, T.GT.roof, 1], [65.4, T.GT.roof, 1], [Wp(96, PW.bwTop)[0], Wp(96, PW.bwTop)[1], -1], [Wp(56, PW.mtTop)[0], Wp(56, PW.mtTop)[1], -1]].forEach(function (p, i) {
    S.person({ at: [p[0], p[1]], pose: i % 3 === 0 ? 'aim' : 'guard', facing: p[2], prop: i % 3 === 0 ? 'musket' : 'halberd', costume: CO.soldier(990 + i), role: 'Soldier of the garrison', note: i % 3 === 0 ? 'A hagbutter: his match is lit and blown on, ready for the pan' : 'Called to the walls by the alarm bell', hidden: function () { return !manned(); } });
    if (i % 3 === 0 || i % 3 === 2) MATCH.push([p[0] + p[2] * (i % 3 === 0 ? 0.25 : 0.32), p[1] + (i % 3 === 0 ? 1.18 : 0.95), i]);
  });
  /* slow-match glowing at the hagbutters' and gunners' hands while the walls are manned (dossier A2: "matches lit") */
  S.fx({ z: 6, name: 'lit matches', bbox: false, minPx: 6 }, function (g, t) {
    if (!manned()) return; var i, m, k;
    for (i = 0; i < MATCH.length; i++) { m = MATCH[i]; if (!g.vis(m[0] - 1, m[1] - 1, m[0] + 1, m[1] + 1)) continue; k = 0.75 + 0.25 * Math.sin(t * 9 + m[2] * 2.1);
      g.circle(m[0], m[1], 0.05, { fill: '#ff5a2a', alpha: k }); g.circle(m[0], m[1], 0.12, { fill: '#ff8a3a', alpha: 0.25 * k });
      if (g.px > 20) g.line(m[0], m[1] + 0.05, m[0] + 0.05 * Math.sin(t + m[2]), m[1] + 0.4, { stroke: '#c9c2b0', lw: 'hair', alpha: 0.6 }); }
  });
  /* round 4: ten men of the garrison run from the Coldharbour gate down the inner ward and post themselves behind the
     lowered grille, four more line Water Lane facing the Byward; each starts a little later and runs at his own pace */
  var RUN = [];
  for (var rk = 0; rk < 14; rk++) RUN.push({ k: rk, inner: rk < 10, x0: rk < 10 ? 96 - (rk % 3) * 1.3 : 46.8 + (rk - 10) * 0.5, x1: rk < 10 ? 60.6 + rk * 1.75 : 48.6 + (rk - 10) * 1.9, t0: 19 + rk * 0.55 + (rk % 4) * 0.3, v: 3.4 + (rk * 37 % 7) * 0.12 });
  function runPos(R) { if (!S.actionRunning('gates')) return null; var a = S.actionTime('gates'); if (a < R.t0 || a > 41) return null;
    var d = R.x1 - R.x0, dur = Math.abs(d) / R.v, u = Math.min(1, (a - R.t0) / dur); return { x: R.x0 + d * u, run: u < 1, dir: d < 0 ? -1 : 1, a: a }; }
  RUN.forEach(function (R) {
    S.person({ at: function () { var q = runPos(R); var x = q ? q.x : R.x1; return [x, T.rampY(x)]; },
      pose: function () { var q = runPos(R); if (!q) return { hidden: true }; if (q.run) return { pose: 'run', u: q.a * 2.4 + R.k, facing: q.dir, prop: R.k % 4 === 1 ? 'musket' : 'halberd' };
        return { pose: R.k % 4 === 1 ? 'aim' : 'guard', facing: R.inner ? -1 : -1, prop: R.k % 4 === 1 ? 'musket' : 'halberd' }; },
      costume: CO.soldier(1010 + R.k, R.k % 3 === 0 ? { garmentColor: '#7a2a24' } : R.k % 3 === 1 ? { garmentColor: '#3a4a2a' } : {}), role: 'Soldier of the garrison',
      note: R.inner ? 'Running to his post behind the Garden Tower grille' : 'Holding Water Lane against the Byward gate' });
  });
  /* the alarm bell swinging in the Bell Tower's timber turret (H27), rung while the alarm lasts */
  S.mid({ z: 2, name: 'alarm bell', bbox: [56.4, 21.6, 59.8, 25.2], minPx: 5 }, function (g, t) {
    var on = S.actionRunning('gates') && S.actionTime('gates') < 37, sw = on ? Math.sin(t * 4.2) * 0.75 : 0, x = 58.05, y = 23.45, c = Math.cos(sw), s = Math.sin(sw);
    g.rect(57.4, 22.35, 1.3, 1.2, '#3c3a3e');
    function R(px, py) { return [x + px * c - py * s, y + px * s + py * c]; }
    var pts = [[-0.12, 0], [0.12, 0], [0.2, -0.32], [0.36, -0.62], [-0.36, -0.62], [-0.2, -0.32]], fl = [];
    pts.forEach(function (q) { var r = R(q[0], q[1]); fl.push(r[0], r[1]); }); g.poly(fl, { fill: '#b08a3a', stroke: P.ink, lw: 'hair' });
    g.line(x - 0.75, y + 0.05, x + 0.75, y + 0.05, { stroke: '#5a4026', lw: 'fine' });
    if (on && g.px > 6) { var b = XS.loop(t, 0.75); if (b < 0.45) for (var r = 1; r <= 3; r++) { g.arc(x, y - 0.3, 0.6 * r + b * 2.2, -0.5, 0.5, { stroke: '#b03a1e', lw: 'fine', alpha: 0.7 - b * 1.4 }); g.arc(x, y - 0.3, 0.6 * r + b * 2.2, PI - 0.5, PI + 0.5, { stroke: '#b03a1e', lw: 'fine', alpha: 0.7 - b * 1.4 }); } }
  });
  /* the alarm drum on Water Lane, beaten from 0 to 30 s */
  function drumming() { if (!S.actionRunning('gates')) return false; var a = S.actionTime('gates'); return a < 37; }
  S.person({ at: [46.4, 2.4], facing: 1, prop: 'baton', costume: CO.soldier(1003, { garmentColor: '#2f4f8a' }), name: 'Wat the drummer', role: 'Drummer of the garrison', note: 'Beating the alarm on Water Lane: every man to his post',
    pose: function (t) { return { pose: 'hammer', facing: 1 }; }, hidden: function () { return !drumming(); } });
  S.mid({ z: 55, name: 'alarm drum', bbox: [45.6, 2.4, 48.2, 5], minPx: 4 }, function (g, t) {
    if (!drumming()) return; var x = 46.95, y = 3.15;
    g.rect(x - 0.28, y - 0.3, 0.56, 0.5, { fill: '#9a2f2a', stroke: P.ink, lw: 'fine' }); g.ellipse(x, y + 0.2, 0.28, 0.06, { fill: '#e6dcc0', stroke: P.ink, lw: 'hair' });
    if (g.px > 14) { g.path(function (c) { c.moveTo(x - 0.28, y - 0.25); for (var k = 0; k < 4; k++) { c.lineTo(x - 0.28 + 0.14 * (k + 0.5), y + 0.15); c.lineTo(x - 0.28 + 0.14 * (k + 1), y - 0.25); } }, { stroke: '#e6dcc0', lw: 'hair' }); g.line(x - 0.1, y + 0.2, x - 0.5, y + 0.6, { stroke: '#d8b24a', lw: 'hair' }); }
    var b = XS.loop(t, 0.45); if (b < 0.25 && g.px > 8) for (var r = 1; r <= 2; r++) g.arc(x, y + 0.25, 0.3 * r + b * 2, 0.3, PI - 0.3, { stroke: P.ink, lw: 'hair', alpha: 0.5 - b * 1.5 });
  });
});
