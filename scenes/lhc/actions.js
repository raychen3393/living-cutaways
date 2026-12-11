/* LHC part — the machine sequencer (dossier section 6, M14) and the five actions.
   All state lives in S.state (see main.js). A sequence is {seq, sT}; further ones wait in S.state.queue.
   Sequences: fill (A1, 70 s) · stop (A2a, 30 s) · back (A2b, 24 s) · quench (A3, 40 s) · lower (A4, 60 s) · open/close (A5, 50 s).
   Everything else in the scene only READS the state, so any other part can be changed without touching this file. */
XS.part('lhc', function (S) {
  var L = S.L, C = L.C, clamp = XS.clamp, lerp = XS.lerp;
  L.FAST = 30 / 8;
  var DUR = L.DUR = { fill: 70, stop: 30, back: 24, quench: 40, lower: 60, open: 50, close: 50 };
  L.NTOK = 118;
  function dump() { var s = S.state; if (s.nb1 || s.nb2 || s.probe) s.dumpT = S.t; s.nb1 = s.nb2 = 0; s.probe = 0; s.stable = 0; s.lumi = 0; }
  function start(name) {
    var s = S.state;
    if (name === 'back' && s.open > 0.5) { s.queue.unshift('back'); name = 'close'; }
    if ((name === 'lower' || name === 'open' || name === 'close') && s.mode !== 1) { s.queue.unshift(name); name = 'stop'; }
    if ((name === 'fill' || name === 'quench') && s.mode === 1) { s.queue.unshift(name); name = 'back'; }
    if (name === 'stop' && s.mode === 1) return next();
    if (name === 'back' && s.mode === 0) return next();
    if (name === 'open' && s.open > 49) return next();
    if (name === 'close' && s.open < 1) return next();
    s.seq = name; s.sT = 0; s.idleT = 0; s.E0 = s.E;
    if (name === 'fill') { dump(); s.banner = 'RAMP DOWN / PRE-CYCLE'; s.shotN = -1; }
    if (name === 'stop') { dump(); s.banner = 'BEAM DUMP'; s.fast = (s.queue.indexOf('lower') >= 0 || s.queue.indexOf('open') >= 0) ? 1 : 0; }
    if (name === 'back') { s.banner = 'END OF ACCESS — PATROL'; }
    if (name === 'quench') { if (s.E < 6400 || !s.nb1) { s.E = 6500; s.nb1 = s.nb2 = 6; s.sq = 0; s.adj = 0; s.stable = 0; s.lumi = 0; } s.banner = 'RAMP · ' + (s.E >= 6800 ? '6.8' : '6.5') + ' TeV'; s.qT = 0; s.qn = [0, 0, 0]; s.qK = [1.9, 1.9, 1.9]; }
    if (name === 'lower') s.banner = s.chDir > 0 ? 'ACCESS — LOWERING A MUON CHAMBER' : 'ACCESS — EXTRACTING A MUON CHAMBER FOR SERVICE';
    if (name === 'open') s.banner = 'ACCESS — OPENING THE DETECTOR, SIDE A'; if (name === 'close') s.banner = 'ACCESS — CLOSING THE DETECTOR';
  }
  function next() { var s = S.state; s.seq = ''; s.sT = 0; if (s.queue.length) start(s.queue.shift()); }
  L.enqueue = function (name) { var s = S.state; if (!s.seq) start(name); else if (s.queue.length < 3 && s.queue[s.queue.length - 1] !== name && s.seq !== name) s.queue.push(name); };
  function finish(name) {
    var s = S.state;
    if (name === 'fill') { s.banner = 'STABLE BEAMS'; }
    if (name === 'stop') { s.banner = 'NO BEAM – ACCESS'; s.ppl = 1; s.acc = 1; s.shield = 0; s.mode = 1; s.permit = 0; s.tok = L.NTOK; }
    if (name === 'back') { s.banner = 'NO BEAM – MACHINE CLOSED, SETUP'; s.ppl = 0; s.acc = 0; s.shield = 1; s.mode = 0; s.permit = 1; s.tok = 0; s.siren = 0; }
    if (name === 'quench') { s.qT = -1; s.qn = [0, 0, 0]; s.qK = [1.9, 1.9, 1.9]; s.qCount++; s.valve = 0; s.E = 0; s.banner = 'CRYO OK – PRE-CYCLE'; }
    if (name === 'lower') { s.chamber = s.chDir > 0 ? 1 : 0; s.chDir = -s.chDir; s.banner = 'NO BEAM – ACCESS'; }
    if (name === 'open') { s.open = 50; s.banner = 'NO BEAM – ACCESS · DETECTOR OPEN'; } if (name === 'close') { s.open = 0; s.banner = 'NO BEAM – ACCESS'; }
    next();
  }

  S.onUpdate(function (t, dt) {
    var s = S.state, q = s.seq, k, u;
    /* ---- events while in stable beams (M4), data path (M5), luminosity sag ---- */
    if (s.stable) { if (t - s.evT >= 2.4) { s.evT = t; s.evN++; if (s.evN % 4 === 0) s.tapeT = t; } s.lumi *= Math.exp(-dt * 0.00085); s.fillT += dt; }
    s.histT += dt; if (s.histT >= 0.5) { s.histT -= 0.5; s.hist.push([Math.round(s.E), s.nb1 + (s.probe ? 0.15 : 0), s.nb2 + (s.probe ? 0.15 : 0), +s.lumi.toFixed(3)]); if (s.hist.length > 150) s.hist.shift(); }
    s.tankP += ((s.qT > 6 && s.qT < 30 ? 16 : 12) - s.tankP) * Math.min(1, dt * 0.4);
    if (!q) { if (s.mode === 0 && !s.nb1 && !s.probe) { s.idleT += dt; if (s.idleT > 5) start('fill'); } return; }
    s.sT += dt; var T = s.sT;
    if (q === 'stop' && s.fast) T = T * L.FAST;      // r4: a stop on the way to lower/open runs dump → access in 8 s
    if (q === 'fill') {
      if (T < 3) { s.E = lerp(s.E0, 450, T / 3); s.sq = Math.max(0, s.sq - dt / 2); s.adj = Math.max(0, s.adj - dt / 2); s.rf = 0.4; }
      else if (T < 5) { s.E = 450; s.sq = s.adj = 0; s.probe = 1; s.banner = 'INJECTION PROBE BEAM'; s.fillT = 0; }
      else if (T < 21) { s.probe = 0; k = Math.min(11, Math.floor((T - 5) / 1.3)); s.nb1 = Math.min(6, Math.ceil((k + 1) / 2)); s.nb2 = Math.min(6, Math.floor((k + 1) / 2)); if (k !== s.shotN) { s.shotN = k; s.shotT = t; } s.banner = 'INJECTION PHYSICS BEAM'; }
      else if (T < 23) { s.nb1 = s.nb2 = 6; s.banner = 'PREPARE RAMP'; s.rf = 1; }
      else if (T < 43) { u = (T - 23) / 20; s.E = 450 + 6350 * (0.5 * u + 0.5 * XS.smooth(u)); s.banner = 'RAMP'; }
      else if (T < 45) { s.E = 6800; s.banner = 'FLAT TOP'; }
      else if (T < 55) { s.sq = (T - 45) / 10; s.banner = 'SQUEEZE'; }
      else if (T < 59) { s.sq = 1; s.adj = (T - 55) / 4; s.banner = 'ADJUST'; }
      else if (!s.stable) { s.adj = 1; s.stable = 1; s.lumi = 2.0; s.evT = t - 1.4; s.banner = 'STABLE BEAMS'; }
    } else if (q === 'stop') {
      if (T >= 2 && T < 10) { s.banner = 'RAMP DOWN'; s.E = lerp(s.E0, 0, (T - 2) / 8); s.rf = Math.max(0, s.rf - dt); s.sq = Math.max(0, s.sq - dt / 3); s.adj = s.sq; }
      else if (T >= 10 && T < 14 && s.fast) { s.E = 0; s.rf = 0; s.banner = 'COOL-DOWN ≥ 30 min (skipped here)'; }
      else if (T >= 10 && T < 14) { s.E = 0; s.rf = 0; s.banner = 'RADIATION COOL-DOWN ≥ 30 min'; }
      else if (T >= 14 && T < 18) { s.banner = 'ACCESS GRANTED'; s.mode = 1; s.permit = 0; s.acc = (T - 14) / 4; s.shield = 1 - (T - 14) / 4; }
      else if (T >= 18) { s.acc = 1; s.shield = 0; s.ppl = clamp((T - 18) / 12, 0, 1); s.tok = Math.round(s.ppl * L.NTOK); }
    } else if (q === 'back') {
      s.siren = T < 3 ? 1 : 0;
      if (T >= 3 && T < 14) { s.ppl = 1 - (T - 3) / 11; s.tok = Math.max(1, Math.round(s.ppl * L.NTOK)); s.shield = clamp((T - 4) / 8, 0, 1); }
      else if (T >= 14 && T < 20) { s.ppl = 0; s.tok = T < 19 ? 1 : 0; s.banner = 'LAST TOKEN MISSING — BEAM PERMIT RED'; }
      else if (T >= 20) { s.tok = 0; s.mode = 0; s.acc = clamp(1 - (T - 20) / 2, 0, 1); s.banner = 'DOORS LOCKED'; if (T > 22) s.permit = 1; }
    } else if (q === 'quench') {
      s.qT = T;
      if (T < 0.5) s.qn[1] = 0.04 + 0.1 * T;
      else { if (s.nb1) { dump(); s.banner = 'BEAM DUMP — QUENCH IN MB.C12L1'; } if (T < 10) s.qn[1] = clamp((T - 0.5) / 0.5, 0.09, 1); }
      if (T >= 1) { s.E *= Math.exp(-dt / 12); s.rf = 0; s.sq = Math.max(0, s.sq - dt); s.adj = s.sq; }
      if (T >= 3 && T < 10) { s.qn[0] = s.qn[2] = clamp((T - 3) / 2, 0, 1) * 0.8; }
      s.valve = clamp(Math.min(T - 2, 12.5 - T) * 2, 0, 1);
      if (T < 10) for (k = 0; k < 3; k++) s.qK[k] = Math.max(s.qK[k], 1.9 + 33 * s.qn[k] * clamp((T - 0.5) / 4, 0, 1));
      else if (T < 30) { u = (T - 10) / 20; s.banner = 'CRYO RECOVERY (8–12 h real, shown in 20 s)'; for (k = 0; k < 3; k++) { s.qn[k] = (k === 1 ? 1 : 0.8) * (1 - u); s.qK[k] = XS.seq(u, [[0, k === 1 ? 35 : 28], [0.3, 20], [0.7, 4.5], [1, 1.9]]); } }
      else { s.qn = [0, 0, 0]; s.qK = [1.9, 1.9, 1.9]; s.banner = 'CRYO OK – PRE-CYCLE'; }
    } else if (q === 'open') s.open = clamp(T, 0, 50);
    else if (q === 'close') s.open = clamp(50 - T, 0, 50);
    if (T >= DUR[q]) finish(q);
  });

  /* ---- r3: action cameras (the engine eases to these each frame; a drag cancels for that run) ---- */
  function seqCam(name, fn) { return function () { var T = L.seqT(name); return T >= 0 ? fn(T) : null; }; }
  function queued(n) { var s = S.state; return s.seq === 'stop' && s.queue.indexOf(n) >= 0; }
  var camFill = seqCam('fill', function (T) { return T < 23 ? { x: -134, y: -78, w: 40 } : T < 45 ? { x: -160, y: -49, w: 56 } : T < 58 ? { x: 0, y: -77, w: 62 } : { x: -97, y: -42, w: 64 }; });
  var camQuench = seqCam('quench', function (T) { return T < 14 ? { x: -117, y: -76.6, w: 34 } : T < 24 ? { x: -244, y: -40, w: 70 } : T < 36 ? { x: -122, y: -77.4, w: 26 } : null; });
  var camLower = function () { if (queued('lower')) return { x: -20, y: 6, w: 44 }; if (S.state.seq !== 'lower') return null; var tt = L.chT(), p = L.chPos(clamp(tt, 0, 60)); if (tt < 16) return { x: -20, y: 6, w: 44 }; if (tt < 46) return { x: -9, y: clamp(p.y, -60, -6), w: 80 }; return { x: -6, y: -70, w: 34 }; };
  var camOpen = function () { var q = S.state.seq; return (q === 'open' || q === 'close' || queued('open')) ? { x: -14, y: -78, w: 36 } : null; };
  /* r4: tstop follows the people: dump, the airlock queue, the arc crews, the cavern gangway (then lets go) */
  var camStop = function (p, time) { if (S.actionCount('tstop') === S.state.camOff) return null; var T = L.seqT('back'); if (T >= 0) return T < 14 ? { x: -10, y: -82, w: 60 } : { x: 268, y: 2, w: 24 };
    if (S.state.seq === 'stop' && S.state.fast) return null;
    if (time < 14) return { x: -40, y: -70, w: 110 }; if (time < 24) return { x: 266, y: 2, w: 24 }; if (time < 42) return { x: -120, y: -78, w: 30 }; if (time < 56) return { x: -6, y: -70, w: 36 }; return null; };
  /* ---- the buttons ---- */
  function tOn() { return S.actionRunning('tstop'); }
  S.action({ id: 'fill', camera: camFill, label: 'Fill, ramp & collide', desc: 'Dump, inject 12 shots from the SPS, ramp 450 GeV → 6.8 TeV, squeeze, collide. A 2-hour job shown in 70 s.', duration: 70, cooldown: 2,
    onStart: function (S) { if (tOn()) S.fire('tstop'); L.enqueue('fill'); } });
  S.action({ id: 'tstop', camera: camStop, label: 'Technical stop ⇄ Back to beam', desc: 'Dump the beams and open the machine for access: riggers, surveyors, cyclists. Press again to patrol, lock up and refill.', toggle: true,
    onStart: function (S) { L.enqueue('stop'); }, onEnd: function (S) { L.enqueue('back'); } });
  S.action({ id: 'quench', camera: camQuench, label: 'Quench a dipole', desc: 'Dipole MB.C12L1 loses superconductivity. Beam is dumped, heaters fire, 1 GJ goes into resistors and the helium is recovered.', duration: 40, cooldown: 2,
    onStart: function (S) { if (tOn()) S.fire('tstop'); L.enqueue('quench'); } });
  S.action({ id: 'lower', camera: camLower, label: 'Lower a muon chamber', desc: 'The 140 t hall crane lowers a 5 m muon chamber down the 60 m shaft PX14 to the cavern top gangway, 66 m of hook travel (real descent about 30–40 min). Press again to bring it back up.', duration: 70, cooldown: 2,
    onStart: function (S) { L.enqueue('lower'); if (!tOn()) S.fire('tstop'); } });
  S.action({ id: 'open', camera: camOpen, label: 'Open / close the detector', desc: 'Side A opens along the beam: big wheels roll back, the 240 t end-cap toroid floats out on air pads.', duration: 60, cooldown: 2,
    onStart: function (S) { L.enqueue(S.state.open > 25 ? 'close' : 'open'); if (!tOn()) S.fire('tstop'); } });

  /* ---- r4: tour stops jump the machine straight into access (people in the cavern and arc) or stable beams ---- */
  L.forceAccess = function () { var s = S.state; if (s.mode === 1 && !s.seq) return;
    Object.assign(s, { seq: '', sT: 0, queue: [], fast: 0, idleT: 0, mode: 1, acc: 1, ppl: 1, shield: 0, permit: 0, tok: L.NTOK, nb1: 0, nb2: 0, probe: 0, stable: 0, lumi: 0, E: 0, rf: 0, sq: 0, adj: 0, siren: 0, fullT: 30, banner: 'NO BEAM – ACCESS (technical stop)' });
    if (!tOn()) S.fire('tstop'); s.camOff = S.actionCount('tstop'); S.redrawStatic(); };
  L.forceBeam = function () { var s = S.state; if (s.mode === 0 && s.stable && !s.seq) return;
    Object.assign(s, { seq: '', sT: 0, queue: [], fast: 0, idleT: 0, mode: 0, acc: 0, ppl: 0, shield: 1, permit: 1, tok: 0, nb1: 6, nb2: 6, probe: 0, stable: 1, lumi: 2.0, E: 6800, rf: 1, sq: 1, adj: 1, siren: 0, open: 0, fullT: 0, banner: 'STABLE BEAMS' });
    if (tOn()) S.fire('tstop'); s.camOff = S.actionCount('tstop'); S.redrawStatic(); };
  /* ---- sequence-clock helpers for the other parts ---- */
  L.seqT = function (name) { return S.state.seq === name ? S.state.sT : -1; };
  /* chamber timeline time for A4: runs 0..60 when installing, 60..0 when extracting */
  L.chT = function () { var s = S.state; if (s.seq !== 'lower') return s.chamber ? 60 : -1; return s.chDir > 0 ? s.sT : 60 - s.sT; };

  /* ---- HUD chip: mode + machine banner, fixed on screen (top centre) ---- */
  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  L.fmt = fmt;
  L.subline = function () {
    var s = S.state, nb = Math.round((s.nb1 + s.nb2) / 12 * 2464), q = s.seq;
    if (q === 'lower') return '66 m of hook travel: real time 30–40 min, shown in 30 s';
    if (q === 'open' || q === 'close') return 'real moves take whole shifts · shown in 50 s';
    if (q === 'back') return 'every token must be back in its cabinet before the beam permit goes green';
    if (s.mode === 1) return 'magnets stay cold at 1.9 K · ' + s.tok + ' access tokens out';
    if (q === 'quench' && s.sT > 1) return 'circuit current ' + fmt(s.E / 7000 * 11850) + ' A · helium recovered, none lost';
    return 'E ' + fmt(s.E) + ' GeV · I ' + fmt(s.E / 7000 * 11850) + ' A · ' + (s.probe ? 'probe bunch' : fmt(nb) + ' bunches/beam') + ' · β* ' + lerp(11, 0.3, s.sq).toFixed(2) + ' m' + (s.stable ? ' · L ' + s.lumi.toFixed(2) + '×10³⁴' : (q === 'fill' && s.sT > 23 && s.sT < 43 ? ' · ramp: 1 s = 1 min' : ''));
  };
  S.fx({ z: 90, name: 'HUD', bbox: false }, function (g) {
    var s = S.state, v = g.view, u = 1 / g.px, cx = (v.x0 + v.x1) / 2, y = v.y1 - 58 * u, w = 470 * u, beam = s.mode === 0;
    g.rrect(cx - w / 2, y, w, 46 * u, 8 * u, { fill: '#10203a', alpha: 0.9 }); g.rrect(cx - w / 2, y, w, 46 * u, 8 * u, { stroke: '#f3ebd8', lw: 1 });
    var blink = s.siren && XS.loop(g.t, 1) < 0.5;
    var nob = beam && !s.nb1 && !s.nb2 && !s.probe;
    g.rrect(cx - w / 2 + 8 * u, y + 9 * u, 96 * u, 28 * u, 5 * u, { fill: blink ? '#fff' : nob ? '#b8860b' : beam ? C.red : C.okG });
    g.text(nob ? 'NO BEAM' : beam ? 'BEAM' : 'ACCESS', cx - w / 2 + 56 * u, y + 23 * u, { px: 13, fill: '#fff', align: 'center', baseline: 'middle', weight: 700, font: 'display', minPx: 0 });
    g.text(s.banner, cx + 50 * u, y + 30 * u, { px: 14, fill: '#fff6d8', align: 'center', baseline: 'middle', weight: 700, font: 'mono', minPx: 0, fit: 350 * u });
    g.text(L.subline(), cx + 50 * u, y + 13 * u, { px: 10.5, fill: '#bcd0ea', align: 'center', baseline: 'middle', font: 'mono', minPx: 0, fit: 350 * u });
  });
  /* siren lamps in every underground zone during the first 3 s of "back" */
  S.fx({ z: 6, name: 'siren lamps', bbox: [-330, L.TF, 150, L.TC], minPx: 3 }, function (g) {
    if (!S.state.siren || XS.loop(g.t, 1) > 0.5) return; for (var x = -310; x < 150; x += 25) g.circle(x, L.TC - 0.6, 0.5, { fill: C.odh, alpha: 0.8 });
  });
});
