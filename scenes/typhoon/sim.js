/* TYPHOON part — simulation state machine and the action buttons.
   All boat motion is a "manoeuvre": a timeline of TARGET values (depth, pitch, rpm, ballast, masts ...) which the
   real state chases with rate limits, so any manoeuvre can start from any state (dossier §6: chained, reversible).
   Other parts read S.state only:  Yk th rpm sh bal[3] mast[9] bowExt bowTilt sternTilt rud lid quiet power turb
   bridge deck vent blow flask diesel buoy ice breakT tv lamp wet sway man mt mode.   T.manT(S,'surface') = time or -1. */
XS.part('typhoon', function (S) {
  var T = S.T, clamp = XS.clamp, seq = XS.seq, TAU = XS.TAU;
  function ap(v, tg, rate, dt) { var d = tg - v, m = rate * dt; return Math.abs(d) <= m ? tg : v + (d > 0 ? m : -m); }
  var st0 = S.state; st0.Y0 = -75; st0.quietOn = 0; st0.breakT = 0; st0.frz = 0; st0.capT = 0; st0.pingT = -99; st0.gag = 0;
  var TG = { Yk: -75, th: 0, rpm: 20, b: [1, 1, 1], mast: [0, 0, 0, 0, 0, 0, 0, 0, 0], bowExt: 1, bowTilt: 0, sternTilt: 0, lid: 0, power: 0.25, turb: 1, bridge: 0, deck: 0, vent: 0, blow: 0, diesel: 0, tv: 0, lamp: 0 };
  var DUR = { dive: 70, rise: 45, surface: 110, pd: 60, hatch: 70, divesurf: 60 }, END = { dive: 'deep', rise: 'patrol', surface: 'surfaced', pd: 'pd', hatch: 'surfaced', divesurf: 'patrol' };
  T.DUR = DUR;
  T.manT = function (S, id) { return S.state.man === id ? S.state.mt : -1; };
  T.startMan = function (S, id) {
    var st = S.state;
    if (st.mode === 'surfaced' && !st.man && (id === 'dive' || id === 'pd')) { st.queue = id; id = 'divesurf'; }
    else if (st.mode !== 'surfaced' && id === 'hatch') { if (st.man === 'surface') { st.queue = 'hatch'; return; } st.queue = 'hatch'; id = 'surface'; }
    else if (st.mode !== 'surfaced' && id === 'divesurf') { st.mode = st.man === 'surface' ? 'surfaced' : st.mode; if (st.mode !== 'surfaced') return; }
    else st.queue = '';
    if (id === 'dive' && st.mode === 'deep' && !st.man) id = 'rise';
    st.man = id; st.mt = 0; st.Y0 = st.Yk; st.caption = '';
  };
  function target(st, t) {
    var g = TG, m = st.man, mt = st.mt, md = st.mode, i, sf = md === 'surfaced', Y0 = st.Y0;
    g.Yk = md === 'deep' ? -150 : sf ? -11.2 : md === 'pd' ? -31.5 : -75; if (!sf) g.Yk += 0.25 * Math.sin(t * TAU / 40);
    g.th = 0; g.rpm = md === 'deep' ? 50 : md === 'patrol' ? 20 : 0; g.b[0] = g.b[1] = g.b[2] = sf ? 0 : 1; for (i = 0; i < 9; i++) g.mast[i] = 0;
    if (sf) g.mast[1] = g.mast[3] = g.mast[6] = 1;
    g.bowExt = sf ? 0 : 1; g.bowTilt = 0; g.sternTilt = 0; g.lid = 0; g.power = md === 'deep' ? 0.3 : sf ? 0.15 : 0.25; g.turb = 1; g.bridge = sf ? 1 : 0; g.deck = g.bridge; g.vent = 0; g.blow = 0; g.diesel = 0; g.tv = 0; g.lamp = 0;
    if (st.quietOn && !sf) { g.rpm = Math.min(g.rpm, 20); g.turb = 0; g.power = 0.1; }
    if (m === 'dive') {
      g.rpm = mt < 46 ? 60 : 50; g.turb = 1; g.power = mt < 46 ? 0.6 : 0.3; g.bowTilt = mt < 2 ? 0 : mt < 46 ? -15 : mt < 58 ? 8 : 0; g.sternTilt = mt < 2 ? 0 : mt < 46 ? -10 : mt < 58 ? 5 : 0;
      g.th = seq(mt, [[4, 0], [14, -7, 'inOut'], [46, -7], [58, 0, 'inOut']]); g.Yk = seq(mt, [[6, Y0], [52, -150, 'inOut']]);
    } else if (m === 'rise') {
      g.rpm = 50; g.power = 0.4; g.bowTilt = mt > 2 && mt < 32 ? 12 : 0; g.sternTilt = mt > 2 && mt < 32 ? 8 : 0; g.th = seq(mt, [[2, 0], [10, 6, 'inOut'], [32, 6], [42, 0, 'inOut']]); g.Yk = seq(mt, [[4, Y0], [40, -75, 'inOut']]);
    } else if (m === 'surface') {
      var Ya = Math.max(Y0, -75); g.rpm = 0; g.turb = 0; g.power = 0.15; g.tv = mt < 60 ? 1 : 0; g.bowExt = mt < 6 ? 1 : 0;
      g.Yk = mt < 10 ? Ya : seq(mt, [[10, Ya], [40, Math.max(Ya, -29.5), 'inOut'], [46, Math.max(Ya, -26.7), 'out'], [52, Math.max(Ya, -26.7)], [75, -11.2, 'inOut']]);
      g.th = mt > 10 && mt < 46 ? 0.5 : 0; g.b[1] = mt < 46 ? 1 : 0; g.b[0] = mt < 52 ? 1 : 0; g.b[2] = mt < 54 ? 1 : 0; g.blow = mt > 46 && mt < 68 ? 1 : 0;
      g.bridge = mt > 75 ? 1 : 0; g.mast[1] = g.mast[3] = g.mast[6] = mt > 78 ? 1 : 0; g.deck = mt > 92 ? 1 : 0;
    } else if (m === 'pd') {
      g.Yk = seq(mt, [[0, Y0], [20, -31.5, 'inOut']]); g.th = mt > 2 && mt < 18 ? 2 : 0; g.rpm = mt < 20 ? 20 : 0; g.bowTilt = mt > 2 && mt < 18 ? 8 : 0;
      g.mast[1] = mt > 20 && mt < 56 ? 1 : 0; g.mast[5] = mt > 30 && mt < 52 ? 1 : 0; g.mast[6] = mt > 33 && mt < 51 ? 1 : 0; g.mast[7] = mt > 34 && mt < 50 ? 1 : 0; g.mast[2] = mt > 37 && mt < 48 ? 1 : 0; g.mast[8] = mt > 40 && mt < 54 ? 1 : 0; g.diesel = mt > 43 && mt < 53 ? 1 : 0;
    } else if (m === 'hatch') {
      g.lamp = mt > 10 && mt < 52 ? 1 : 0; g.lid = mt > 13 && mt < 40 ? 1 : 0;
    } else if (m === 'divesurf') {
      g.bridge = 0; g.deck = 0; g.mast[1] = g.mast[3] = g.mast[6] = 0; g.vent = mt > 12 && mt < 45 ? 1 : 0; g.b[0] = mt > 14 ? 1 : 0; g.b[1] = mt > 17 ? 1 : 0; g.b[2] = mt > 20 ? 1 : 0;
      g.Yk = seq(mt, [[16, -11.2], [40, -31, 'inOut'], [58, -75, 'inOut']]); g.th = mt > 16 && mt < 50 ? -3 : 0; g.rpm = mt > 14 ? 40 : 0; g.bowExt = mt > 40 ? 1 : 0; g.bowTilt = mt > 42 && mt < 54 ? -10 : 0; g.power = 0.3;
    }
    return g;
  }
  S.onUpdate(function (t, dt) {
    var st = S.state, i, m = st.man; st.quietOn = S.actionRunning('silent') ? 1 : 0;
    if (m) {
      var mt = st.mt + dt;
      if (m === 'surface') { if (st.mt < 10 && mt >= 10 && st.Yk < -77) mt = st.mt; if (st.mt < 46 && mt >= 46 && st.Yk < -27.2 && st.Y0 < -27) mt = st.mt; }
      if (m === 'pd' && st.mt < 20 && mt >= 20 && Math.abs(st.Yk + 31.5) > 1.2) mt = st.mt;
      if (m === 'divesurf' && st.mt < 12 && mt >= 12 && st.bridge > 0.02) mt = st.mt;
      st.mt = mt;
      if (mt >= DUR[m]) { st.mode = END[m]; st.man = ''; if (st.queue) { var q = st.queue; st.queue = ''; T.startMan(S, q); } }
    }
    var g = target(st, t);
    st.Yk += clamp((g.Yk - st.Yk) * Math.min(1, dt * 1.3), -4 * dt, 4 * dt);
    st.th += (g.th - st.th) * Math.min(1, dt * 0.9);
    st.rpm += (g.rpm - st.rpm) * Math.min(1, dt * 0.4); st.sh += Math.min(st.rpm, 90) * TAU / 60 * dt;
    for (i = 0; i < 3; i++) st.bal[i] = ap(st.bal[i], g.b[i], g.b[i] > st.bal[i] ? 1 / 22 : 1 / 12, dt);
    for (i = 0; i < 9; i++) st.mast[i] = ap(st.mast[i], g.mast[i], 1 / (i < 2 ? 8 : 7), dt);
    st.bowExt = ap(st.bowExt, g.bowExt, 0.1, dt); st.bowTilt = ap(st.bowTilt, g.bowTilt * (st.bowExt > 0.95 ? 1 : 0), 5, dt); st.sternTilt = ap(st.sternTilt, g.sternTilt, 5, dt);
    st.rud = 4 * Math.sin(t * 0.13) * Math.min(1, st.rpm / 20) * (st.rpm > 3 ? 1 : 0);
    st.lid = ap(st.lid, g.lid, 1 / 9, dt); st.quiet = ap(st.quiet, st.quietOn, 0.2, dt);
    st.power += (g.power - st.power) * Math.min(1, dt * 0.5); st.rods += (st.power - st.rods) * Math.min(1, dt * 0.25); st.turb = ap(st.turb, g.turb, 1 / 8, dt);
    st.bridge = ap(st.bridge, g.bridge, g.bridge > st.bridge ? 1 / 22 : 1 / 11, dt); st.deck = ap(st.deck, g.deck, 1 / 14, dt);
    st.vent = g.vent; st.blow = g.blow; st.flask = g.blow ? Math.max(0.55, st.flask - dt * 0.03) : Math.min(1, st.flask + dt * 0.0075);
    st.diesel = ap(st.diesel, g.diesel, 0.5, dt); st.tv = ap(st.tv, g.tv, 0.5, dt); st.lamp = g.lamp;
    if (T.surfaced(S) && st.mast[3] > 0.9) st.radar += dt * TAU * 0.2;
    st.buoy = ap(st.buoy, (st.mode === 'patrol' && !m && !st.quietOn && XS.loop(t, 300, 0.92) < 0.16) ? 1 : 0, 1 / 22, dt);
    st.trimPump = (XS.loop(t, 75, 0.2) < 0.08 || (m === 'dive' && st.mt > 46 && st.mt < 52) || (m === 'divesurf' && st.mt > 52)) && !st.quietOn ? 1 : 0;
    st.comp = 0.5 - 0.12 * Math.sin(t * TAU / 40) + (m === 'dive' ? 0.1 : 0) - (m === 'surface' ? 0.25 * clamp((st.mt - 10) / 30, 0, 1) : 0);
    /* ice in the lead: broken by the sail, refreezes about three minutes after the boat has gone deep again */
    if (!st.ice && st.Yk > -27.3 && ((m === 'surface' && st.mt >= 46) || st.Yk > -26)) { st.ice = 1; st.breakT = 0; }
    if (st.ice) { st.breakT += dt; if (st.Yk < -40) { st.frz += dt; if (st.frz > 180) { st.ice = 0; st.frz = 0; st.breakT = 0; } } else st.frz = 0; }
    st.wet = (m === 'surface' && st.mt > 52 && st.mt < 78) ? 1 : Math.max(0, st.wet - dt / 8);
    st.sway = (m === 'surface' && st.mt > 45.2 && st.mt < 46.2 && st.Y0 < -27) ? 1 : Math.max(0, st.sway - dt * 0.5);
    /* captions */
    var cap = '';
    if (m === 'dive') cap = st.mt < 30 ? 'Dive: planes down, 7° bow-down. (Rates are sped up for the drawing.)' : st.mt < 46 ? 'Crossing the layer at 125 m: sound from above is bent away.' : 'Operating depth is about 380 m — the drawing stops at 150 m to keep the ice in view.';
    else if (m === 'rise') cap = 'Returning to patrol depth, 75 m.';
    else if (m === 'surface') cap = st.mt < 10 ? 'All stop. Ice sounders search for thin ice.' : st.mt < 40 ? 'Vertical ascent with no way on: bow planes housed, masts down.' : st.mt < 52 ? 'The reinforced sail touches the ice — then high-pressure air blows the ballast tanks.' : st.mt < 80 ? 'About 24,000 tonnes of buoyancy lift the ice aside.' : 'Published figures: the class could break ice 2 to 2.5 m thick.';
    else if (m === 'pd') cap = st.mt < 20 ? 'Rising slowly to periscope depth.' : st.mt < 40 ? 'Up periscope. The warning receiver goes up before any other mast.' : st.mt < 55 ? 'Air-induction mast up: a short test run of the diesel generators.' : 'Masts down.';
    else if (m === 'hatch') cap = st.mt < 40 ? 'Maintenance drill: one tube hatch is raised for inspection. The lid stands taller than a man.' : '20 tubes in two rows ahead of the sail — unique to this class. Most boats were scrapped after the Cold War.';
    else if (m === 'divesurf') cap = st.mt < 12 ? 'Clear the bridge!' : st.mt < 40 ? 'Vents open bow to stern: air roars out, the sea floods in from below.' : 'Bow planes out. Levelling at 75 m.';
    if (!cap && st.pingT > -50 && t - st.pingT >= 0 && t - st.pingT < 9) cap = 'Ping! The pulse goes out at 1,450 m/s… echoes come back from the ice keel, the bed and a whale.';
    st.caption = cap;
  });

  /* ---------------- action buttons ---------------- */
  var A = {};
  /* r3: action cameras (engine round 2). The boat never moves in S, so each one frames the boat and the world it meets. */
  var CAM = {
    rise: function (p, time, S) { var st = S.state, top = -st.Yk; if (st.man === 'hatch' || (st.man === '' && st.mode === 'surfaced' && st.lid > 0.01)) return { x: 53, y: 15, w: 22 }; return { x: 88, y: Math.max(16, (14 + top) / 2), w: Math.max(80, top * 1.5 + 45) }; },
    hatch: function (p, time, S) { var st = S.state; if (st.man === 'surface') return CAM.rise(p, time, S); return { x: 53, y: 15, w: 22 }; },
    dive: function () { return { x: 86, y: 4, w: 190 }; },
    pd: function () { return { x: 88, y: 30, w: 90 }; },
    ping: function () { return { x: 60, y: 0, w: 200 }; }
  };
  A.dive = S.action({ id: 'dive', label: 'Dive below the layer', desc: 'Planes down and 7° bow-down to 150 m, under the thermal layer. Press again to come back up.', duration: 70, camera: CAM.dive, onStart: function (S) { T.startMan(S, 'dive'); A.dive.duration = S.state.man === 'rise' ? 45 : S.state.man === 'divesurf' ? 130 : 70; } });
  A.surface = S.action({ id: 'surface', label: 'Surface through the ice', desc: 'Stop, rise vertically under the refrozen lead, touch the ice with the sail, blow ballast and break through.', duration: 110, camera: CAM.rise, onStart: function (S) { T.startMan(S, 'surface'); } });
  A.pd = S.action({ id: 'pd', label: 'Periscope depth: raise masts', desc: 'Creep up under the thin ice, push the periscope through, then the other masts; test-run the diesel.', duration: 60, camera: CAM.pd, onStart: function (S) { T.startMan(S, 'pd'); A.pd.duration = S.state.man === 'divesurf' ? 120 : 60; } });
  A.silent = S.action({ id: 'silent', label: 'Silent running', desc: 'Turbines stopped, shafts on the creep motors, pumps off, red lighting, everyone still.', toggle: true });
  A.hatch = S.action({ id: 'hatch', label: 'Missile-hatch maintenance drill', desc: 'Surfaced: a deck party opens one tube lid for inspection. An exercise only.', duration: 70, camera: CAM.hatch, onStart: function (S) { T.startMan(S, 'hatch'); A.hatch.duration = S.state.man === 'surface' ? 180 : 70; } });
  A.divesurf = S.action({ id: 'divesurf', label: 'Dive from the surface', desc: 'Clear the bridge, open the vents and slide back under to 75 m. (Only when surfaced.)', duration: 60, camera: CAM.dive, onStart: function (S) { T.startMan(S, 'divesurf'); } });
  S.action({ id: 'ping', label: 'One active ping', desc: 'A single sonar pulse from the bow array. It gives the boat away, so it is used sparingly.', duration: 9, cooldown: 3, camera: CAM.ping, onStart: function (S) { S.state.pingT = S.t; } });

  /* ---------------- overlays: silent-running tint, caption ---------------- */
  S.fx({ z: 2, name: 'night tint', bbox: [20, -110, 160, 18] }, function (g) {
    var q = S.state.quiet; if (q < 0.01) return; var st = { fill: '#7a1e10', alpha: 0.34 * q };
    g.path(function (c) { T.mainHullPath(c, 66, 0.1); }, st); g.path(function (c) { T.capsule(c, T.TM, 0.1); }, st); g.path(function (c) { T.capsule(c, T.AM, 0.1); }, st);
    g.push(); g.clipRect(74, 11.45, 22, 6); g.path(function (c) { T.capsule(c, T.CM, 0.1); }, st); g.pop();
    g.push(); g.translate(0, T.BBY); g.path(function (c) { T.mainHullPath(c, 21, 0.1); }, st); g.pop();
  });
  S.fx({ z: 90, name: 'caption', bbox: false }, function (g) {
    var s = S.state.caption; if (!s) return; var v = g.view, x = (v.x0 + v.x1) / 2, y = v.y0 + (v.y1 - v.y0) * 0.1, vw = (v.x1 - v.x0) * g.px, lines = [s];
    if (s.length * 7.4 + 24 > vw * 0.92) { var m = s.length >> 1, a = s.lastIndexOf(' ', m), b = s.indexOf(' ', m), k = a < 0 ? b : b < 0 ? a : (m - a < b - m ? a : b); if (k > 0) lines = [s.slice(0, k), s.slice(k + 1)]; }
    var n = lines.length, L = Math.max(lines[0].length, lines[n - 1].length), w = Math.min(L * 7.4 + 24, vw * 0.96) / g.px, h = (12 + 18 * n) / g.px;
    g.rrect(x - w / 2, y - h / 2, w, h, 6 / g.px, { fill: '#141a2c', alpha: 0.86 });
    for (var i = 0; i < n; i++) g.text(lines[i], x, y + ((n - 1) / 2 - i) * 18 / g.px, { px: 13.5, fill: '#f4eedc', weight: 600, fit: w * 0.97 });
  });
});
