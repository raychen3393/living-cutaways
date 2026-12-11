/* OILRIG part: the three vessels (dossier 2.7, Z31-Z33, 4.13) and the crew-change helicopter (2.5, 4.11, action A2).
   Each vessel has a frame at its midship waterline that heaves and pitches with the swell; its art is written in
   world x and shifted by the frame, so `at` for people on board is [worldX - midX, y]. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, M = XS.mat, C = R.C, INK = C.ink, lerp = XS.lerp, clamp = XS.clamp, sm = XS.smooth, sin = Math.sin, cos = Math.cos;
  function motion(xm, len, kp, t) { return [0.5 * R.wave(xm, t - 0.5), kp * Math.atan((R.wave(xm + len / 2, t) - R.wave(xm - len / 2, t)) / len)]; }
  function tintBelow(g, x0, x1, heave, pathFn) { g.push(); g.clipRect(x0, -12, x1 - x0, 12 - heave - 0.1); g.path(pathFn, { fill: '#1f5263', alpha: 0.5 }); g.pop(); }
  function wins(g, x0, x1, y, w, h, gap) { for (var x = x0; x + w <= x1; x += w + gap) g.rect(x, y, w, h, { fill: '#9fc3d6', stroke: INK, lw: 'hair' }); }

  /* =========================== PLATFORM SUPPLY VESSEL =========================== */
  var PX = -114;
  R.psvErrvX = function (S) { var h = R.heliT(S); return h < 0 ? 0 : 65 * sm(clamp(h / 60, 0, 1)) * (1 - sm(clamp((h - 104) / 21, 0, 1))); };
  // round 3: during the muster drill the supply boat stops pumping and backs off 45 m west, so lifeboat 1 launches
  // into clear water instead of into the boat's working area
  R.psvShift = function (S) { if (!S.actionRunning('muster') || S.actionRunning('lift')) return 0; var a = S.actionTime('muster'); return 45 * sm(clamp((a - 8) / 50, 0, 1)) * (1 - sm(clamp((a - 165) / 15, 0, 1))); };
  var psv = R.psvFrame = S.frame(function (t, S) { var x = PX - R.psvShift(S), m = motion(x, 76, 0.4, t); return [x, m[0], m[1]]; }, { bbox: [-201, -9, -72, 30] });
  function psvHull(c) { c.moveTo(-76, 2.0); c.lineTo(-76, -3.2); c.quadraticCurveTo(-77, -5.5, -82, -5.5); c.lineTo(-140, -5.5); c.quadraticCurveTo(-149, -5.3, -152.5, 1.5); c.lineTo(-153.5, 7.4); c.lineTo(-126, 7.4); c.lineTo(-126, 2.0); c.closePath(); }
  S.mid({ frame: psv, z: 24, name: 'supply boat' }, function (g, t) {
    var hv = 0.5 * R.wave(PX, t - 0.5), i, x;
    g.push().translate(-PX, 0);
    // north cargo rail behind the cargo
    g.rect(-125, 2, 48, 3, { fill: '#55617a', alpha: 0.55 }); for (x = -125; x < -77; x += 4) g.line(x, 2, x, 5, { stroke: INK, lw: 'hair' }); g.line(-125, 5, -77, 5, { stroke: INK, lw: 'fine' });
    // superstructure: decks at +6.5, +9.2, +11.9; wheelhouse +14.6..+17.6; funnel casings; mast with radar
    g.rect(-146, 7.4, 18, 7.2, { fill: '#f3f1ea', stroke: INK, lw: 'obj' }); g.shade(-131, 7.4, 3, 7.2, 0.14); g.line(-146, 9.2, -128, 9.2, { stroke: INK, lw: 'fine' }); g.line(-146, 11.9, -128, 11.9, { stroke: INK, lw: 'fine' });
    wins(g, -145, -130, 9.9, 0.7, 0.7, 1.0); wins(g, -145, -130, 12.6, 0.7, 0.7, 1.0); wins(g, -145, -134, 7.9, 0.5, 0.5, 1.4);
    g.rect(-145, 14.6, 16, 3.0, { fill: '#f3f1ea', stroke: INK, lw: 'obj' }); g.rect(-144.6, 15.6, 15.2, 1.3, { fill: '#9fc3d6', stroke: INK, lw: 'fine' }); if (g.px > 5) for (x = -143; x < -130; x += 1.9) g.line(x, 15.6, x, 16.9, { stroke: INK, lw: 'fine' });
    g.rect(-145.4, 17.6, 16.8, 0.25, { fill: '#d9d6cc', stroke: INK, lw: 'fine' });
    g.rect(-130.6, 7.4, 3.2, 8.6, { fill: '#27365a', stroke: INK, lw: 'obj' }); g.rect(-130.6, 14.8, 3.2, 1.2, '#16233a');
    K.bar(g, [[-137, 17.8], [-137, 27]], 0.3, '#f3f1ea'); g.line(-139.5, 22, -134.5, 22, { stroke: INK, lw: 'obj' }); g.line(-137, 27, -128, 16, { stroke: INK, lw: 'hair' });
    var ra = t * 2.5; g.line(-137 - 1.4 * cos(ra), 23.2, -137 + 1.4 * cos(ra), 23.2, { stroke: INK, lwWorld: 0.22, minLw: 1.6 }); g.line(-138.6 - 1.0 * cos(ra + 1), 20.4, -138.6 + 1.0 * cos(ra + 1), 20.4, { stroke: INK, lwWorld: 0.2, minLw: 1.4 });
    // hull: dark blue, red boot-top
    g.path(psvHull, { fill: '#27365a', stroke: INK, lw: 'obj' });
    g.push(); g.clipRect(-154, -1.2, 80, 1.6); g.path(psvHull, { fill: '#a8382c' }); g.pop();
    g.rect(-126, 1.82, 50, 0.18, { fill: M.timber.base, stroke: INK, lw: 'hair' }); g.rect(-76.6, 1.4, 0.8, 0.8, { fill: C.steelSh, stroke: INK, lw: 'hair' });     // timber-sheathed deck, stern roller
    if (g.px > 4) { for (x = -90; x > -124; x -= 12) g.circle(x, 0.9, 0.55, { fill: '#22262c', stroke: INK, lw: 'hair' }); [-146, -143].forEach(function (bx) { g.circle(bx, -3.5, 1.0, { fill: '#16233a', stroke: INK, lw: 'fine' }); }); }
    // dashed tank outlines under the deck
    if (g.px > 5) { for (x = -122; x < -80; x += 7) g.rect(x, -4.6, 6.4, 5.6, { stroke: '#8f9bb5', lw: 'hair', dash: [4, 3] }); ['FUEL', 'MUD', 'BRINE', 'CEMENT', 'BARITE', 'WATER'].forEach(function (s, k) { g.text(s, -118.8 + k * 7, -2, { size: 0.7, minPx: 6, fill: '#aeb9d0', align: 'center' }); }); }
    g.circle(-78, -3.9, 1.6, { stroke: INK, lw: 'fine', fill: '#3a4660' }); K.propeller(g, -78, -3.9, 1.5, t * 6, { blades: 4 });
    tintBelow(g, -154, -75, hv, psvHull);
    // deck cargo (single height), x -124..-78. The food container at the stern is lifted in A3.
    var l = R.liftT(S), t0 = S.state.liftT0, gone = t0 != null && S.t - t0 >= 28;
    if (!gone) { R.container(g, -83, 2, '#f3f1ea', C.fire); if (g.px > 6) { g.line(-83, 4.59, -81.5, 5.3, { stroke: INK, lw: 'hair' }); g.line(-80.01, 4.59, -81.5, 5.3, { stroke: INK, lw: 'hair' }); } }
    [['#2f6b8f', -87.5], ['#7d8a52', -91], ['#a8382c', -94.5], ['#d9d6cc', -104], ['#3f6f5b', -107.5], ['#5b6b8f', -111], ['#c98f2f', -121]].forEach(function (q) { R.container(g, q[1], 2, q[0]); });
    g.rect(-100.4, 2, 2.99, 1.3, { fill: '#8f958f', stroke: INK, lw: 'fine' }); g.rect(-117.6, 2, 6, 1.1, { stroke: INK, lw: 'fine', fill: '#6f7f8a' }); if (g.px > 6) for (i = 0; i < 5; i++) g.line(-117.4, 2.3 + i * 0.16, -111.8, 2.3 + i * 0.16, { stroke: INK, lw: 'hair' });
    for (i = 0; i < 3; i++) { g.rect(-124.8 + i * 1.15, 2, 1.05, 1.2, { fill: '#d0d4d2', stroke: INK, lw: 'fine' }); }
    // round 3: tag lines from the next container to be lifted to the two ABs; hose-handling crane on the north rail
    if (g.px > 4) { g.line(-107.5, 3.3, -105.2, 2.9, { stroke: '#d8c070', lw: 'fine' }); g.line(-104.0, 3.3, -102.6, 2.9, { stroke: '#d8c070', lw: 'fine' }); }
    K.bar(g, [[-98.2, 2], [-98.2, 6.4], [-95.4, 7.4]], 0.22, C.yellow); g.line(-95.4, 7.4, -95.4, 3.4, { stroke: INK, lw: 'hair' });
    // bulk hoses arrive at the manifold; chief's transfer panel
    g.rect(-96.6, 2, 1.2, 1.3, { fill: C.steel, stroke: INK, lw: 'fine' });
    g.pop();
  });
  // bulk hoses: catenaries from the platform hose station (-54, 24) to the boat manifold (moves with the boat)
  S.mid({ z: 23, name: 'bulk hoses', bbox: [-100, -3, -53, 26], minPx: 2 }, function (g, t) {
    if (R.psvShift(S) > 0.3) { g.rect(-54.9, 24.9, 0.9, 0.6, { fill: C.fire, stroke: INK, lw: 'hair' }); return; }    // hoses disconnected for the drill
    var hv = 0.5 * R.wave(PX, t - 0.5), cols = ['#2c6fd0', '#7a5a3a', '#8f958f'], i;
    for (i = 0; i < 3; i++) { var pts = K.catenary([-54.2, 24.6 - i * 0.3], [-96 + i * 0.3, 3.3 + hv], 9 + i * 1.5, 14); g.polyline(pts, { stroke: INK, lwWorld: 0.2, minLw: 1.4 }); g.polyline(pts, { stroke: cols[i], lwWorld: 0.11, minLw: 0.7 }); }
    g.rect(-54.9, 24.9, 0.9, 0.6, { fill: C.fire, stroke: INK, lw: 'hair' });       // the red BUNKERING flag
  });
  // thruster and propeller wash bursts
  S.fx({ z: -3, name: 'psv wash', bbox: [-197, -3, -64, 2], minPx: 2 }, function (g, t) {
    var sh = R.psvShift(S); if (sh > 0.3) { g.push().translate(-sh, 0); }
    var k = (t % 6.5) < 1.6 ? 1 : 0.25, y = R.wave(-74, t), i; for (i = 0; i < 5; i++) g.ellipse(-74.5 + i * 1.8 + (t * 3 % 1.8), y - 0.1, 1.2 * k + 0.4, 0.3, { fill: '#e6f6f2', alpha: 0.55 * k + 0.1 });
    if ((t + 3) % 8 < 1.5) for (i = 0; i < 3; i++) g.ellipse(-147 + i * 2, R.wave(-146, t) - 0.2, 1.3, 0.3, { fill: '#e6f6f2', alpha: 0.55 });
    if (sh > 0.3) g.pop();
  });
  [[-132.5, 14.6, 1, 'sit', 'Master', 'At the aft control console, holding the boat stern-on to the platform with joystick and thruster levers. He will radio the crane when his deck is ready.'],
   [-134.2, 14.6, 1, 'read', 'Mate', 'Checking the cargo manifest against what has gone up: food container, chemicals, scaffold fittings.'],
   [-88.6, 2, 1, 'stand', 'Deckhand', 'Waiting in the safe haven behind the crash rail with a boat-hook. Nobody stands under a crane block.'],
   [-89.6, 2, 1, 'lookout', 'Deckhand', 'Watching the crane hook and the swell.'],
   [-97.4, 2, 1, 'inspect', 'Chief engineer', 'At the bulk-transfer panel: barite powder is being blown up the grey hose to the platform silos at about 5 bar.'],
   [-127.4, 7.4, 1, 'drink', 'Cook', 'Leaning in the accommodation doorway with a mug, watching the lift.'],
   [-150, 7.4, -1, 'lean', 'Deckhand', 'Forecastle lookout.'],
   [-105.0, 2, -1, 'haul', 'Able seaman', 'Holding a tag line on the next container so it cannot spin when the hook takes it.'],
   [-102.4, 2, -1, 'haul', 'Able seaman', 'Second tag line. Both men will let go and walk to the safe haven before the lift.']].forEach(function (p, i) {
    var spec = { frame: psv, at: [p[0] - PX, p[1]], facing: p[2], pose: p[3], role: p[4] + ', supply boat', note: p[5], costume: p[4] === 'Cook' ? 'cook' : R.cos('VS', 40 + i, i < 2 ? { hat: 'none' } : null) };
    if (i === 2 || i === 3) spec.pose = function (t, S) { var l = R.liftT(S); return l > 19 && l < 24 ? { pose: 'reach', at: [-82.6 + i * 0.6 - 2 - PX + 2, 2] } : l > 26 && l < 34 ? { pose: 'wave', at: [p[0] - PX, 2] } : { pose: p[3], at: [p[0] - PX, 2] }; };
    S.person(spec);
  });

  /* =========================== STANDBY VESSEL (converted trawler) =========================== */
  var EX = -272.5;
  var errv = S.frame(function (t, S) { var x = EX + R.psvErrvX(S), m = motion(x, 55, 0.7, t); return [x, m[0], m[1] + 0.02 * sin(t * 0.9)]; }, { bbox: [-304, -8, -160, 22] });
  function errvHull(c) { c.moveTo(-245, 2.2); c.quadraticCurveTo(-244.4, -1, -247, -4.8); c.lineTo(-290, -4.8); c.quadraticCurveTo(-297, -4, -300.5, 4.8); c.lineTo(-282, 4.8); c.lineTo(-282, 2.2); c.lineTo(-262, 1.2); c.lineTo(-252, 1.2); c.lineTo(-250, 2.2); c.closePath(); }
  S.mid({ frame: errv, z: 24, name: 'standby vessel' }, function (g, t) {
    var x = EX + R.psvErrvX(S), hv = 0.5 * R.wave(x, t - 0.5);
    g.push().translate(-EX, 0);
    g.rect(-281, 2.2, 14, 5.0, { fill: '#efe6c8', stroke: INK, lw: 'obj' }); wins(g, -280, -268, 4.6, 0.6, 0.6, 1.2);
    // round 4: wheelhouse and the survivor reception room drawn cut open, so the crew stand on real decks
    g.rect(-280, 7.2, 8, 2.6, { fill: '#efe6c8', stroke: INK, lw: 'obj' }); g.rect(-279.8, 7.3, 7.6, 2.3, '#e4dcc4'); g.rect(-279.7, 8.5, 7.4, 0.8, { fill: '#9fc3d6', stroke: INK, lw: 'hair' });
    g.rect(-280, 7.2, 8, 0.12, { fill: '#8a949a', stroke: INK, lw: 'hair' }); if (g.px > 8) { g.rect(-275.0, 7.32, 1.2, 0.9, { fill: '#5d6b74', stroke: INK, lw: 'hair' }); g.rect(-274.9, 8.05, 0.6, 0.12, '#7fd08a'); g.circle(-278.6, 8.0, 0.22, { stroke: INK, lw: 'fine' }); }
    g.rect(-280.6, 2.35, 12.8, 2.0, { fill: '#e8e2cf', stroke: INK, lw: 'fine' });
    if (g.px > 6) { for (var b = 0; b < 3; b++) { g.rect(-280.2 + b * 2.6, 2.35, 2.0, 0.45, { fill: '#5f7f9a', stroke: INK, lw: 'hair' }); g.rect(-280.2 + b * 2.6, 2.8, 2.0, 0.14, '#c9b27a'); }
      g.rect(-272.2, 2.85, 2.2, 0.22, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); g.rect(-272.0, 2.35, 0.08, 0.5, C.steel); g.rect(-270.3, 2.35, 0.08, 0.5, C.steel); g.rect(-271.6, 3.07, 1.0, 0.14, '#c8372b');
      g.rect(-269.4, 3.2, 0.9, 0.7, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); g.line(-269.1, 3.55, -268.8, 3.55, { stroke: '#c8372b', lw: 'fine' }); g.line(-268.95, 3.4, -268.95, 3.7, { stroke: '#c8372b', lw: 'fine' });
      if (g.px > 10) g.text('SURVIVOR RECEPTION  -  blankets, stretchers, first aid', -276.6, 4.05, { size: 0.22, fill: INK, font: 'mono', align: 'center' }); }
    R.tube(g, -268, 7.2, -267.6, 12.5, 1.6, 1.4, '#22262c'); K.bar(g, [[-276, 9.8], [-276, 19 + 0]], 0.2, '#efe6c8'); g.line(-277.5, 15, -274.5, 15, { stroke: INK, lw: 'obj' });
    g.line(-276 - 1.1 * cos(t * 2.5), 11.2, -276 + 1.1 * cos(t * 2.5), 11.2, { stroke: INK, lwWorld: 0.2, minLw: 1.4 });
    g.path(errvHull, { fill: '#e2542a', stroke: INK, lw: 'obj' });
    // round 3: the rescue zone, a low freeboard amidships painted in a contrasting colour, with a scramble net over the side
    g.rect(-263, -1.6, 12, 2.8, { fill: '#f0c419', stroke: INK, lw: 'fine' });
    if (g.px > 4) for (var k = 0; k < 8; k++) g.poly([-263 + k * 1.5, 1.2, -262.3 + k * 1.5, 1.2, -261.6 + k * 1.5, 0.6, -262.3 + k * 1.5, 0.6], '#1c2340');
    if (g.px > 6) g.text('RESCUE ZONE', -257, -0.4, { size: 0.75, fill: INK, font: 'display', weight: 700, align: 'center' });
    if (g.px > 5) { var c = g.ctx, nx; c.beginPath(); for (nx = -262.4; nx <= -258.4; nx += 0.5) { c.moveTo(nx, 1.2); c.lineTo(nx + 0.15, -1.4); } for (var ny = 1.0; ny > -1.5; ny -= 0.45) { c.moveTo(-262.4, ny); c.lineTo(-258.3, ny); } g.paint({ stroke: '#5a4a2a', lw: 'fine' }); }
    g.rect(-263, 1.2, 12, 0.18, { fill: '#c9cfd2', stroke: INK, lw: 'hair' });
    // two fast rescue craft on single-arm davits
    [-262, -255].forEach(function (fx) { K.bar(g, [[fx + 2.6, 1.3], [fx + 2.6, 6.2], [fx, 6.4]], 0.16, C.steel); g.line(fx, 6.4, fx, 4.6, { stroke: INK, lw: 'hair' }); g.rrect(fx - 3.2, 3.6, 6.5, 0.9, 0.4, { fill: C.orange, stroke: INK, lw: 'fine' }); g.rect(fx + 1.8, 4.5, 0.7, 0.6, { fill: '#22262c', stroke: INK, lw: 'hair' }); });
    tintBelow(g, -302, -244, hv, errvHull);
    g.pop();
  });
  [[-277.5, 7.2, 1, 'lookout', 'Master', 'Binoculars on the platform. The standby vessel exists to pull people out of the sea: it can take 300 survivors.', 'binoculars'],
   [-274, 7.2, -1, 'inspect', 'Watchkeeper', 'At the radar, logging every vessel that comes near the 500 m safety zone.', undefined],
   [-262.6, 4.5, 1, 'crouch+inspect', 'Rescue-craft coxswain', 'Daily engine start on the fast rescue craft, cover off.', undefined],
   [-259.9, 4.5, -1, 'stand', 'Rescue-craft crewman', 'Orange dry-suit and helmet, ready to go if someone falls in.', undefined],
   [-247, 1.2, 1, 'lean', 'Deckhand', 'Jigging a hand-line over the stern for mackerel.', 'rod'],
   [-270.6, 2.35, 1, 'inspect', 'Medic', 'Checking the stretchers and the oxygen in the survivor reception room: up to 300 cold people could come aboard here.', undefined],
   [-257.5, 1.38, 1, 'lookout', 'Mate', 'Rescue-zone watch: the scramble net and the low freeboard here are where survivors are pulled aboard.', 'binoculars']].forEach(function (p, i) {
    S.person({ frame: errv, at: [p[0] - EX, p[1]], facing: p[2], pose: p[3], prop: p[6], role: p[4] + ', standby vessel', note: p[5], costume: (i === 2 || i === 3) ? R.cos('HX', 60 + i, { hat: 'helmet', hatColor: '#c8281e', pack: null }) : R.cos('VS', 50 + i, i < 2 ? { hat: 'none' } : null) });
  });

  /* =========================== DIVING SUPPORT VESSEL =========================== */
  var DX = 197.5;
  var dsv = R.dsvFrame = S.frame(function (t) { var m = motion(DX, 95, 0.4, t); return [DX, m[0], m[1]]; }, { bbox: [144, -10, 250, 32] });
  function dsvHull(c) { c.moveTo(245, 4); c.lineTo(245, -2.5); c.quadraticCurveTo(244, -6.5, 238, -6.5); c.lineTo(160, -6.5); c.quadraticCurveTo(152, -6.2, 149.6, 0); c.lineTo(148.6, 4); c.closePath(); }
  S.mid({ frame: dsv, z: 14, name: 'DSV', bbox: false }, function (g, t) {
    var hv = 0.5 * R.wave(DX, t - 0.5), x, i;
    g.push().translate(-DX, 0);
    // accommodation block and bridge, bow helideck
    g.rect(150.5, 4, 34.5, 11.2, { fill: '#f3f1ea', stroke: INK, lw: 'obj' }); g.shade(180, 4, 5, 11.2, 0.12); [6.8, 9.6, 12.4].forEach(function (y) { g.line(150.5, y, 185, y, { stroke: INK, lw: 'fine' }); wins(g, 152, 175, y - 1.9, 0.7, 0.7, 1.3); });
    g.rect(154, 15.2, 20, 3.0, { fill: '#f3f1ea', stroke: INK, lw: 'obj' }); g.rect(154.4, 16.2, 19.2, 1.3, { fill: '#9fc3d6', stroke: INK, lw: 'fine' });
    g.rect(148, 18.7, 22, 0.3, { fill: C.heli, stroke: INK, lw: 'obj' }); K.bar(g, [[150, 18.7], [152, 15.2]], 0.2, C.steel); K.bar(g, [[168, 18.7], [166, 18.2]], 0.2, C.steel); K.bar(g, [[149, 18.7], [151, 10]], 0.2, C.steel);
    K.bar(g, [[176, 18.2], [176, 28]], 0.3, '#f3f1ea'); g.line(176 - 1.6 * cos(t * 2.5), 24, 176 + 1.6 * cos(t * 2.5), 24, { stroke: INK, lwWorld: 0.22, minLw: 1.6 }); g.circle(179, 20.4, 1.3, { fill: '#f1efe6', stroke: INK, lw: 'fine' });
    R.tube(g, 181.5, 15.2, 181.5, 21, 2.2, 2.0, '#d3a12a');
    // hull, yellow-ochre
    g.path(dsvHull, { fill: '#d3a12a', stroke: INK, lw: 'obj' }); g.push(); g.clipRect(146, -1.2, 100, 1.5); g.path(dsvHull, { fill: '#a8382c' }); g.pop();
    // ---- window cut x 176..206, y -6.5..13: the saturation system ----
    g.rect(176, -5.9, 30, 9.9, { fill: '#d7dbd6', stroke: INK, lw: 'cut' }); g.rect(176, 4, 13.2, 5.6, { fill: '#dfe5e2', stroke: INK, lw: 'cut' });
    g.line(176, 6.8, 189.2, 6.8, { stroke: INK, lw: 'obj' }); g.line(182.6, 4, 182.6, 9.6, { stroke: INK, lw: 'obj' });
    // moonpool through the hull + bell hangar gantry above
    g.rect(187.75, -6.5, 4.5, 10.5, { fill: '#3f8f9a', stroke: INK, lw: 'obj' }); g.rect(187.75, -6.5, 4.5, 6.5 - hv - 0.2, '#2f7f8f');
    g.rect(186.6, 4, 7.4, 9, { fill: '#c9ced1', stroke: INK, lw: 'obj', alpha: 0.5 }); K.bar(g, [[187.2, 4], [187.2, 12.6], [192.8, 12.6], [192.8, 4]], 0.3, C.yellow); g.circle(190, 12.2, 0.5, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    g.line(190, 12.2, 190, -6 - hv, { stroke: INK, lw: 'fine' }); g.line(190.2, 12.2, 190.2, -6 - hv, { stroke: '#c9a227', lw: 'fine' }); g.line(189, 12.4, 189, -6 - hv, { stroke: INK, lw: 'hair' }); g.line(191, 12.4, 191, -6 - hv, { stroke: INK, lw: 'hair' });
    // bell cursor frame (rides the guide rails through the splash zone), main bell winch drum sized to the 1 m sheave,
    // umbilical winch, and a heliox gas quad on the hangar deck
    g.rect(187.5, 9.4, 5.0, 0.35, { fill: C.yellow, stroke: INK, lw: 'fine' }); g.line(187.6, 9.4, 187.6, 4.2, { stroke: '#8a7a2a', lw: 'fine' }); g.line(192.4, 9.4, 192.4, 4.2, { stroke: '#8a7a2a', lw: 'fine' });
    if (g.px > 10) { g.text('CURSOR', 190, 9.57, { size: 0.2, fill: INK, font: 'mono', align: 'center' }); g.text('BELL LARS GANTRY', 190, 12.95, { size: 0.18, fill: INK, font: 'mono', align: 'center' }); }
    // round 4: upper hangar deck over dive control: divers' hot-water machine and the bell umbilical basket
    g.rect(176.15, 9.55, 10.4, 0.16, { fill: '#8a949a', stroke: INK, lw: 'fine' });
    g.rect(176.6, 9.71, 3.6, 1.7, { fill: '#c8372b', stroke: INK, lw: 'fine' }); g.rect(176.8, 10.6, 1.2, 0.6, { fill: '#5d6b74', stroke: INK, lw: 'hair' }); g.circle(179.4, 10.6, 0.4, { fill: '#e8ecee', stroke: INK, lw: 'hair' });
    K.pipe(g, [[180.2, 11.0], [181.4, 11.0], [181.4, 9.71]], 0.12, { color: '#c8372b' });
    if (g.px > 12) g.text('HOT WATER  diver suits 40 C', 178.4, 11.6, { size: 0.16, fill: INK, font: 'mono', align: 'center' });
    g.rect(182.2, 9.71, 3.8, 1.9, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); for (i = 0; i < 5; i++) g.ellipse(184.1, 10.0 + i * 0.32, 1.7, 0.12, { stroke: '#e2b521', lw: 'fine' });
    if (g.px > 12) g.text('BELL UMBILICAL', 184.1, 11.8, { size: 0.16, fill: INK, font: 'mono', align: 'center' });
    K.pipe(g, [[186.0, 11.4], [187.4, 11.4], [189.0, 12.2]], 0.1, { color: '#2a2d33' });
    K.winch(g, 195.5, 5.5, 1.4, t * 0.1, { color: 'steel' }); K.winch(g, 198.6, 4.9, 0.8, t * 0.1, { color: 'yellow' });
    g.rect(194.0, 4, 3.0, 0.3, { fill: C.steelSh, stroke: INK, lw: 'hair' });
    g.rect(200.2, 4, 2.4, 2.2, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); for (i = 0; i < 8; i++) g.rrect(200.3 + i * 0.28, 4.05, 0.22, 1.9, 0.08, { fill: i % 2 ? '#5b3d2e' : '#e9e4d2', stroke: INK, lw: 'hair' });
    if (g.px > 14) g.text('HELIOX 2%', 201.4, 6.35, { size: 0.18, fill: INK, font: 'mono', align: 'center' });
    // chamber complex: two living chambers and the transfer chamber with the mating trunk
    [[176.6, 1.0, 6.2, 'LIVING 1'], [176.6, -2.2, 6.2, 'LIVING 2'], [183.4, -0.6, 3.6, 'TRANSFER']].forEach(function (ch) {
      g.rrect(ch[0], ch[1], ch[2], 2.2, 1.0, { fill: '#f6f4ec', stroke: INK, lw: 'cut' }); g.rrect(ch[0] + 0.16, ch[1] + 0.16, ch[2] - 0.32, 1.88, 0.85, { fill: '#e9dfc4', stroke: INK, lw: 'hair' });
      g.text(ch[3], ch[0] + ch[2] / 2, ch[1] + 2.0, { size: 0.22, minPx: 6, fill: INK, align: 'center' });
      if (g.px > 14 && ch[2] > 5) { g.rect(ch[0] + 0.7, ch[1] + 0.25, 1.9, 0.12, { fill: '#7d8fa3', stroke: INK, lw: 'hair' }); g.rect(ch[0] + 0.7, ch[1] + 1.15, 1.9, 0.12, { fill: '#7d8fa3', stroke: INK, lw: 'hair' }); g.rect(ch[0] + 3.6, ch[1] + 0.65, 0.9, 0.08, { fill: M.steel.base, stroke: INK, lw: 'hair' }); g.circle(ch[0] + ch[2] - 0.3, ch[1] + 1.1, 0.18, { fill: '#9fc3d6', stroke: M.brass.base, lw: 'fine' }); }
    });
    g.rect(184.7, 1.6, 1.0, 2.4, { fill: '#f6f4ec', stroke: INK, lw: 'obj' }); g.rect(182.8, 0.2, 0.6, 0.5, { fill: '#f6f4ec', stroke: INK, lw: 'fine' });                         // mating trunk up to the bell position, connecting spool
    if (g.px > 8) { K.pipe(g, [[176.4, 3.5], [186, 3.5]], 0.1, { color: 'copper' }); K.pipe(g, [[176.4, 3.75], [186, 3.75]], 0.08, { color: 'green' }); }
    // round 3: a real deck plate under sat control / dive control, so nobody stands on a wall line
    g.rect(176.15, 6.62, 13.0, 0.18, { fill: '#8a949a', stroke: INK, lw: 'fine' }); g.rect(176.15, 3.86, 10.4, 0.14, { fill: '#8a949a', stroke: INK, lw: 'hair' });
    if (g.px > 20) { g.rect(188.6, 6.8, 0.5, 2.5, { fill: '#5a646a', stroke: INK, lw: 'hair' }); g.text('DIVE CONTROL', 186.0, 9.35, { size: 0.16, fill: INK, font: 'mono', align: 'center' }); }
    // sat control and dive control: gauge wall, monitors
    K.panel(g, 176.3, 4.9, 2.2, 1.6, { seed: 3 }); K.console(g, 179, 4, 1.6, 1.0, { seed: 5 }); K.console(g, 184.2, 6.8, 2.4, 1.0, { seed: 8 }); K.screen(g, 184.4, 8.2, 0.8, 0.6, { kind: 'lines', seed: 2 }); K.screen(g, 185.4, 8.2, 0.8, 0.6, { kind: 'graph', seed: 4 });
    // gas storage: long helium / heliox tubes low in the hull, reclaim unit
    for (i = 0; i < 5; i++) for (x = 0; x < 2; x++) { g.rrect(197.4 + x * 4.3, -5.6 + i * 0.62, 4.1, 0.5, 0.25, { fill: '#5b3d2e', stroke: INK, lw: 'hair' }); g.rect(197.4 + x * 4.3, -5.6 + i * 0.62, 0.5, 0.5, i % 2 ? '#e9e4d2' : '#8a5a3a'); }
    g.rect(194, -5.6, 2.6, 2.4, { fill: '#8fa3a8', stroke: INK, lw: 'fine' }); g.text('RECLAIM', 195.3, -4.4, { size: 0.3, minPx: 6, fill: INK, align: 'center' }); g.text('HELIUM', 201.6, -2.0, { size: 0.4, minPx: 6, fill: INK, align: 'center' });
    // hyperbaric lifeboat (behind), main crane, ROV A-frame, aft deck gear
    g.rrect(160, 6.9, 9, 2.6, 1.0, { fill: C.orange, stroke: INK, lw: 'fine', alpha: 0.9 }); g.rect(160, 7.8, 9, 0.5, C.white);
    R.tube(g, 215, 4, 215, 11, 2.4, 2.4, '#f3f1ea'); g.rect(213.4, 11, 4.4, 3, { fill: '#f3f1ea', stroke: INK, lw: 'obj' }); K.truss(g, [216, 13.4], [243, 9.5], 1.4, { type: 'warren', bays: 9, color: C.boom, member: 0.14 });
    K.bar(g, [[219.5, 4], [222, 12], [224.5, 4]], 0.3, C.yellow); g.line(222, 12, 222, -6 - hv, { stroke: INK, lw: 'fine' }); g.rect(225.5, 4, 5.4, 2.6, { fill: '#f3f1ea', stroke: INK, lw: 'fine' });
    K.winch(g, 205, 5.4, 1.4, 0.4, { color: 'steel' }); g.rect(232, 4, 4, 1.2, { stroke: INK, lw: 'fine', fill: '#6f7f8a' }); K.pipe(g, [[236.5, 5.2], [243, 5.2]], 0.5, { color: 'steel', flanges: true }); g.rect(237, 4, 0.3, 1.0, C.steel); g.rect(242, 4, 0.3, 1.0, C.steel);
    g.line(186, 4, 245, 4, { stroke: INK, lw: 'obj' });
    // azimuth thrusters aft, tunnel thrusters forward
    [236, 241].forEach(function (tx) { g.rect(tx - 0.3, -7.6, 0.6, 1.2, { fill: '#55595c', stroke: INK, lw: 'hair' }); g.ellipse(tx, -7.9, 1.0, 0.7, { fill: '#55595c', stroke: INK, lw: 'fine' }); K.propeller(g, tx + 1.0, -7.9, 0.75, t * 7, { blades: 4 }); });
    if (g.px > 4) [156, 160, 164].forEach(function (bx) { g.circle(bx, -3.6, 0.9, { fill: '#16233a', stroke: INK, lw: 'fine' }); });
    g.push(); g.clipRect(146, -12, 30, 12 - hv); g.path(dsvHull, { fill: '#1f5263', alpha: 0.5 }); g.pop(); g.push(); g.clipRect(206, -12, 40, 12 - hv); g.path(dsvHull, { fill: '#1f5263', alpha: 0.5 }); g.pop();
    g.pop();
  });
  S.fx({ z: -3, name: 'dsv wash', bbox: [232, -4, 262, 2], minPx: 2 }, function (g, t) { for (var i = 0; i < 4; i++) g.ellipse(244 + i * 2.2 + (t * 1.5 % 2.2), R.wave(246, t) - 0.15, 1.4, 0.25, { fill: '#e6f6f2', alpha: 0.4 - i * 0.07 }); });
  var DP = [
    [160, 15.2, 1, 'sit+type', 'DP operator', 'office', 'At the dynamic-positioning console: computers hold the ship within about a metre using satellite fixes, a taut wire and acoustic beacons.'],
    [165, 15.2, -1, 'lookout', 'Master', 'office', 'Keeping an eye on the flare downwind and the platform 150 m away.'],
    [185.2, 6.8, 1, 'sit+type', 'Dive supervisor', 'office', 'Talking to the divers through a helium-speech unscrambler and watching their helmet cameras.'],
    [183.1, 6.8, 1, 'write', 'Assistant dive supervisor', 'office', 'Keeping the dive log: times, depths, gas.'],
    [177.6, 4, -1, 'inspect', 'Life-support technician', 'technician', 'Trimming oxygen in the chambers to about 3 percent: at 13.7 bar that is all a body needs.'],
    [180.4, 4, -1, 'sit+write', 'Life-support technician', 'technician', 'Logging chamber temperature, about 30 degrees C, because helium strips body heat.'],
    [178.2, 1.16, 1, 'sleep', 'Diver (off shift)', 'dv', 'Asleep in a bunk at the pressure of 127 m of sea water.'],
    [181.4, 1.16, -1, 'sit+eat', 'Diver (off shift)', 'dv', 'Dinner came in through the supply lock.'],
    [180.4, 1.16, 1, 'sit+read', 'Diver (off shift)', 'dv', 'Reading. Decompression at the end of the job will take about five days.'],
    [178.2, -2.04, 1, 'sleep', 'Diver (off shift)', 'dv', 'Asleep.'],
    [181.0, -2.04, -1, 'sit+eat', 'Diver (off shift)', 'dv', 'Everything tastes bland in helium.'],
    [182.2, -2.04, 1, 'wave', 'Diver (off shift)', 'dv', 'Thumbs-up at the viewport.'],
    [196.6, 4, -1, 'lever', 'Bell-winch operator', 'VS', 'Holding the bell on its heave-compensated wire.'],
    [186.9, 4, 1, 'lookout', 'Deck tender', 'VS', 'Watching the bell umbilical at the moonpool.'],
    [193.4, 4, -1, 'haul', 'Deck tender', 'VS', 'Tending the umbilical.'],
    [226.6, 4, 1, 'sit+type', 'ROV pilot', 'office', 'Flying the work ROV: holding its lights on the divers.'],
    [228.6, 4, -1, 'sit', 'ROV co-pilot', 'office', 'Working the manipulator arm.'],
    [215.6, 11, 1, 'sit', 'Crane driver', 'VS', 'Waiting for the next tool-basket run.'],
    [233, 4, 1, 'kneel+hammer', 'Rigger', 'VS', 'Lashing tools into a basket for the seabed.'],
    [235.2, 4, -1, 'carryStand', 'Rigger', 'VS', 'Bringing a bolt-tensioner pump.'],
    [203, -5.9, 1, 'inspect', 'Gas man', 'VS', 'Checking tube pressures: helium is recovered from the divers\' breath and used again.'],
    [209, 4, -1, 'write', 'Client representative', 'PR', 'The oil company\'s eyes on the job, clipboard in hand.']
  ];
  DP.forEach(function (p, i) {
    var cst = p[5] === 'dv' ? XS.costume.tourist(70 + i, { top: ['#c9d3d9', '#d9c9a9', '#9fb3c9'][i % 3], bottom: '#3d4c66', legs: 'short', sleeves: 'short', hat: 'none', shoes: 'none' }) : p[5] === 'VS' ? R.cos('VS', 80 + i) : p[5] === 'PR' ? R.cos('PR', 99, { hairStyle: 'ponytail' }) : p[5];
    var pose = p[3];
    if (p[4] === 'Dive supervisor') pose = function (t) { var k = (t + 4) % 24;
      return k < 9 ? { pose: 'sit+type', note: 'Watching the helmet cameras of both divers on the monitors' }
        : k < 16 ? { pose: 'sit+phone', note: 'Hand on the talk-back: "Diver 1, bell. Confirm you have the torque tool"' }
        : { pose: 'sit+point', note: 'Pointing out diver 2\'s gas reading to his assistant: helmet pressure steady' }; };
    S.person({ frame: dsv, at: [p[0] - DX, p[1]], facing: p[2], pose: pose, role: p[4] + ', diving support vessel', note: p[6], costume: cst, scale: p[5] === 'dv' ? 0.93 : 1, prop: p[4] === 'Client representative' ? 'clipboard' : undefined });
  });

  /* =========================== HELICOPTER (A2) =========================== */
  // path keys: t -> [x, y] of the main-wheel contact point; deck spot (-57, 57)
  var HP = [[5, [-320, 122]], [10, [-200, 100]], [15, [-120, 80]], [20, [-88, 68]], [26, [-58.5, 62.5], 'out'], [29, [-57, 62.5]], [33, [-57, 57], 'inOut'], [90, [-57, 57]], [93, [-57, 59.5], 'inOut'], [97, [-100, 70], 'in'], [101, [-200, 95]], [104, [-320, 125]]];
  R.heli = function (S) {
    var h = R.heliT(S), o = { on: h >= 5 && h < 104, h: h }; if (!o.on) return o;
    var p = XS.seq(h, HP); o.x = p[0]; o.y = p[1];
    o.sx = h < 26 ? 1 : h < 29 ? cos((h - 26) / 3 * Math.PI) : -1;                 // +1 = nose east (arriving), -1 = nose west
    o.rot = h < 18 ? -0.04 : h < 26 ? 0.14 * sm((h - 18) / 4) * (1 - sm((h - 24) / 2)) : h > 93 && h < 99 ? 0.1 : 0;
    o.deck = h >= 33 && h <= 90; o.door = clamp((h - 34) / 2, 0, 1) * (1 - clamp((h - 84) / 2, 0, 1));
    return o;
  };
  var heliF = R.heliFrame = S.frame(function (t, S) { var o = R.heli(S); return o.on ? [o.x, o.y, o.rot * (o.sx > 0 ? -1 : 1)] : [-57, 400, 0]; }, { bbox: false });
  S.mid({ frame: heliF, z: 46, name: 'helicopter', bbox: false }, function (g, t) {
    var o = R.heli(S); if (!o.on) return;
    var s = o.sx, oleo = o.deck ? -0.2 : 0;
    g.push().scale(Math.abs(s) < 0.12 ? 0.12 * (s < 0 ? -1 : 1) : s, 1).translate(0, oleo);
    // drawn nose towards +x; main wheels at x 0, nose wheel at +4.5, tail to -8.5; rotor hub at (1.5, 4.6)
    g.path(function (c) { c.moveTo(7.4, 1.5); c.quadraticCurveTo(7.6, 2.6, 5.6, 3.3); c.lineTo(3.6, 3.9); c.lineTo(-1.6, 3.9); c.quadraticCurveTo(-2.6, 3.4, -3.4, 2.9); c.lineTo(-7.6, 2.5); c.lineTo(-8.6, 4.9); c.lineTo(-9.4, 4.9); c.lineTo(-9.0, 2.0); c.lineTo(-3.2, 1.2); c.quadraticCurveTo(-2.0, 0.75, 0, 0.7); c.lineTo(5.6, 0.7); c.quadraticCurveTo(7.0, 0.8, 7.4, 1.5); c.closePath(); }, { fill: '#f3f1ea', stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(7.3, 1.4); c.quadraticCurveTo(7.0, 0.8, 5.6, 0.7); c.lineTo(0, 0.7); c.quadraticCurveTo(-2.0, 0.75, -3.2, 1.2); c.lineTo(-3.0, 1.45); c.lineTo(7.3, 1.45); c.closePath(); }, { fill: '#a8382c' });
    g.rect(-3.2, 1.45, 10.4, 0.16, '#27365a'); g.poly([-8.75, 4.2, -9.3, 4.2, -9.4, 4.9, -8.6, 4.9], '#a8382c');
    g.path(function (c) { c.moveTo(7.2, 2.0); c.quadraticCurveTo(7.0, 2.8, 5.5, 3.2); c.lineTo(5.3, 2.0); c.closePath(); }, { fill: '#9fc3d6', stroke: INK, lw: 'fine' });
    for (var i = 0; i < 5; i++) g.rrect(0.2 + i * 0.95 - 1.2, 2.2, 0.6, 0.7, 0.15, { fill: '#9fc3d6', stroke: INK, lw: 'hair' });
    if (o.door > 0) g.rect(3.2, 0.9, 1.2, 2.4, { fill: '#3a3d40', stroke: INK, lw: 'fine' }); g.rect(3.2 - 1.3 * o.door, 0.9, 1.2, 2.4, { stroke: INK, lw: 'fine', fill: o.door > 0.1 ? '#f3f1ea' : 'rgba(0,0,0,0)' });
    g.rrect(-0.4, 3.9, 3.6, 0.9, 0.3, { fill: '#d9d6cc', stroke: INK, lw: 'fine' }); g.rect(-0.9, 4.0, 0.6, 0.45, { fill: '#55595c', stroke: INK, lw: 'hair' }); g.rect(1.35, 4.8, 0.3, 0.5, { fill: '#55595c', stroke: INK, lw: 'hair' });
    // wheels (down from t 10)
    if (o.h > 10 && o.h < 99) { g.line(0, 0.8, 0, 0.35 - oleo, { stroke: INK, lw: 'obj' }); g.circle(0, 0.3 - oleo, 0.3, { fill: '#22262c', stroke: INK, lw: 'fine' }); g.line(4.5, 0.8, 4.5, 0.3 - oleo, { stroke: INK, lw: 'obj' }); g.circle(4.5, 0.25 - oleo, 0.25, { fill: '#22262c', stroke: INK, lw: 'fine' }); }
    // main rotor: blurred disc line 15.6 m with two ghost blades, coning when lifting; tail rotor disc 3.05 m
    var cone = o.deck ? 0.02 : 0.055, ph = cos(t * 27.6), ph2 = cos(t * 27.6 + 1.6);
    g.poly([1.5, 5.3, 1.5 + 7.8, 5.3 + 7.8 * cone, 1.5 + 7.8, 5.42 + 7.8 * cone], { fill: '#3a3d40', alpha: 0.25 }); g.poly([1.5, 5.3, 1.5 - 7.8, 5.3 + 7.8 * cone, 1.5 - 7.8, 5.42 + 7.8 * cone], { fill: '#3a3d40', alpha: 0.25 });
    [ph, ph2].forEach(function (p) { g.line(1.5, 5.3, 1.5 + 7.8 * p, 5.3 + 7.8 * cone * Math.abs(p), { stroke: INK, lwWorld: 0.1, minLw: 1.2 }); g.line(1.5 + 7.0 * p, 5.3 + 7.0 * cone * Math.abs(p), 1.5 + 7.8 * p, 5.3 + 7.8 * cone * Math.abs(p), { stroke: '#f0c419', lwWorld: 0.1, minLw: 1.2 }); });
    g.circle(-9.0, 4.5, 1.52, { fill: '#3a3d40', alpha: 0.18 }); g.line(-9.0 + 1.5 * cos(t * 40), 4.5 + 1.5 * sin(t * 40), -9.0 - 1.5 * cos(t * 40), 4.5 - 1.5 * sin(t * 40), { stroke: INK, lw: 'fine' });
    if ((t * 1.5 % 1) < 0.25) g.circle(-1, 5.0, 0.16, '#e02b20');
    g.pop();
  });
  // pilots seen through the windscreen
  [0, 1].forEach(function (i) { S.person({ frame: heliF, at: [-6.0 - i * 0.0, 0.5], scale: 0.9, z: 47, role: i ? 'Co-pilot' : 'Helicopter captain', note: 'Rotors stay turning for the whole crew change: about ten minutes on deck.', costume: XS.costume.pilot(i + 2, { hat: 'headset' }), pose: 'sit', facing: -1, hidden: function (t, S) { var o = R.heli(S); return !o.on || o.sx > -0.9 || i === 1; } }); });
  S.emitter({ kind: 'spray', at: function (t, S) { var o = R.heli(S); return [o.on ? o.x : -60, 1]; }, box: [16, 1], rate: 30, life: 0.9, size: 0.25, color: '#ffffff', alpha: 0.6, name: 'downwash on sea', minPx: 2, bbox: [-200, -1, -60, 6], on: function (t, S) { var o = R.heli(S); return o.on && o.y < 85 && o.x < -72; } });
});
