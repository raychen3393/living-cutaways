/* TOWER BRIDGE part: z-life.js — round 2 additions: the daily round of stories that were missing and the close-zoom life.
   S3 the oiler's long round (engine room -> accumulator tower -> road -> south pier machinery room and back)
   S4 a family crossing by lift and walkway, back down the south stairs (state machine riding the real lift car)
   S5 two errand boys racing up the north tower stairs (and a constable who disapproves)
   S7 the Bridge Master's lunch carried from the mess kitchen along the approach and up the south abutment tower
   S10 the SE signalman's routine (telescope, bell, day book, speaking tube)
   S11 mudlarks who wait in the abutment stair shafts and walk out through the river doors as the mud uncovers
   S1 steps 3-4: the coal truck on the yard tramway, glimpsed through the engine-room windows, tipping in the store
   A4 lamplighters walking the footways with their poles; lamps light as each one passes
   A5 steamers answering the fog gong with whistle puffs
   Close zoom: the river door and skiff at the north stairs, pigeons on the steelwork, dung, straw, litter, sparrows. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, CO = XS.costume, st = S.state, H = XS.hash;
  var tau = function () { return T.tau(); };
  var OUT = [0, 0, 0];
  function legPose(ang, moving, u, run) {           // pose from the slope of the segment being walked
    var a = Math.abs(sin(ang));
    if (!moving) return 'stand';
    if (a > 0.83) return { pose: 'ladder', u: u };
    if (a > 0.34) return { pose: 'stairs', u: u };
    return { pose: run ? 'run' : 'walk', u: u };
  }
  function fac(ang, f0) { var c = cos(ang); return Math.abs(c) < 0.05 ? f0 : c > 0 ? 1 : -1; }
  var roadPts = function (x0, x1, n) { var p = [], i; for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n; p.push([x, T.roadY(x)]); } return p; };

  /* ======================================= S4: a family by lift ======================================= */
  var famA = roadPts(-128, -51.8, 6).concat([[-42.1, 9.0]]);
  var famC = [[-42.6, T.F3], [0, T.F3]], famC2 = [[0, T.F3], [T.STA0 - 0.9, T.F3]];
  var famD = T.stairRoute(1, true), famE = [[T.STA0 - 0.9, T.ROAD], [51.82, 9.0]].concat(roadPts(70, 126, 4));
  var LA = XS.pathLen(famA), LC = XS.pathLen(famC), LC2 = XS.pathLen(famC2), LD = XS.pathLen(famD), LE = XS.pathLen(famE);
  st.famPh = 0; st.famD = 0; st.famW = 0;
  S.onUpdate(function (t, dt) {
    if (!(dt > 0)) return;
    var L = T.liftN, v = 1.05;
    st.famW += dt;
    switch (st.famPh) {
      case 0: st.famD += v * dt; if (st.famD >= LA) { st.famPh = 1; st.famW = 0; } break;
      case 1: if (L.state === 'doors' && Math.abs(L.y - T.ROAD) < 0.05 && L.door > 0.6 && st.famW > 2) { st.famPh = 2; st.famW = 0; } break;
      case 2: if (L.state === 'doors' && Math.abs(L.y - T.F3) < 0.05 && L.door > 0.6) { st.famPh = 3; st.famD = 0; st.famW = 0; } break;
      case 3: st.famD += v * dt; if (st.famD >= LC) { st.famPh = 4; st.famW = 0; } break;
      case 4: if (st.famW > 9) { st.famPh = 5; st.famD = 0; } break;
      case 5: st.famD += v * dt; if (st.famD >= LC2) { st.famPh = 6; st.famD = 0; } break;
      case 6: st.famD += v * 0.62 * dt; if (st.famD >= LD + 1.5) { st.famPh = 7; st.famD = 0; } break;
      case 7: st.famD += v * dt; if (st.famD >= LE + 2.6) { st.famPh = 8; st.famW = 0; } break;
      case 8: if (st.famW > 12) { st.famPh = 0; st.famD = 0; } break;
    }
  });
  function famState(k) {         // k = 0 father, 1 mother, 2 girl: they walk in file, 0.8 m apart
    var ph = st.famPh, d = st.famD - k * 0.8, L = T.liftN, p, path = null;
    if (ph === 0) path = famA; else if (ph === 3) path = famC; else if (ph === 5) path = famC2; else if (ph === 6) path = famD; else if (ph === 7) path = famE;
    if (ph === 1) return { x: -42.1 + k * 0.7, y: T.ROAD, pose: k === 2 ? 'pointUp' : k ? 'talk' : 'stand', f: -1 };
    if (ph === 2) return { x: L.x - 0.55 + k * 0.5, y: L.y, pose: k === 2 ? 'lookout' : 'stand', f: -1 };
    if (ph === 4) return { x: -1.0 + k * 0.75, y: T.F3, pose: k === 2 ? 'point' : k ? 'lookout' : 'point', f: 1 };
    if (ph === 8) return null;
    if (ph === 3 && d < 0) return { x: famC[0][0] - d * 0, y: T.F3, pose: 'stand', f: 1 };
    var len = XS.pathLen(path); d = clamp(d, 0, len); p = XS.along(path, d, OUT);
    return { x: p[0], y: p[1], pose: legPose(p[2], st.famD - k * 0.8 > 0 && st.famD - k * 0.8 < len, d), f: fac(p[2], 1) };
  }
  [['Mr Herbert Pooley', 'Father', CO.victGent(1300, { hat: 'bowler' })], ['Mrs Emily Pooley', 'Mother', CO.victLady(1301, { hat: 'bonnet' })], ['Violet Pooley', 'Daughter, aged 8', CO.child(1302, { hat: 'straw', garment: 'dress', garmentColor: '#e8dccb' })]].forEach(function (m, k) {
    S.person({ name: m[0], role: m[1], costume: m[2], z: 52, scale: k === 2 ? 0.75 : 1,
      at: function () { var s2 = famState(k); return s2 ? [s2.x, s2.y] : [0, -50]; }, hidden: function () { return famState(k) === null; },
      facing: function () { var s2 = famState(k); return s2 ? s2.f : 1; }, pose: function () { var s2 = famState(k); return s2 ? s2.pose : 'stand'; },
      note: function () { return ['Walking up from the Minories to see the new bridge.', 'Waiting at the north tower for the hydraulic lift: a penny well saved, the stairs are free.', 'Going up 34 m in the lift: twenty-five people at a time, a minute and a half.', 'Out on the high-level footway, 43 m above the river.', 'Stopping halfway across to look down the Pool.', 'Heading for the south tower.', 'Down the south tower stairs: 206 steps, and Violet counts every one.', 'Off home to Bermondsey along the footway.', ''][st.famPh]; } });
  });

  /* ======================================= S5: the stair race ======================================= */
  S.story({ name: 'stair race', loop: 120,
    actors: { a: { role: 'Errand boy', name: 'Ernie Cobb', costume: CO.victBoy(1310, { hat: 'cap', top: '#7a3d2e' }), z: 52 },
              b: { role: 'Errand boy', name: 'Fred Mills', costume: CO.victBoy(1311, { hat: 'cap', top: '#3d5a7a' }), z: 52 },
              pc: { role: 'City constable', name: 'PC Dunn', costume: CO.bobby(1312), z: 52 } },
    script: function (a) {
      var up = T.stairRoute(-1), mid = 10, upA = up.slice(0, mid + 2), upB = up.slice(mid + 1), dn = T.stairRoute(-1, true);
      a.a.at(-49.0, T.ROAD, 1).note('Racing his pal to the top: 206 steps, loser buys the buns.').wait(4, 'talk').walkTo(upA, { speed: 2.5 }).wait(7, 'lean', { note: 'Panting on the second landing.' })
        .walkTo(upB, { speed: 2.3 }).wait(10, 'cheer', { note: 'At the top! The lift passengers who started after them are already there.' }).walkTo(dn, { speed: 3.0, note: 'Clattering down, two steps at a time.' }).wait(5, 'stand', { note: 'Getting a telling-off at the bottom.' }).walkTo(-49.0, T.ROAD, { speed: 1.2 });
      a.b.at(-48.4, T.ROAD, 1).wait(4, 'talk').walkTo(upA, { speed: 2.2 }).wait(9, 'lean', { note: 'Fred has a stitch.' }).walkTo(upB, { speed: 2.0 }).wait(7, 'stand', { note: 'Second, by a flight.' })
        .walkTo(dn, { speed: 3.0 }).wait(5, 'stand', { note: 'Looking at his boots while the constable speaks.' }).walkTo(-48.4, T.ROAD, { speed: 1.2 });
      a.pc.at(-38.2, T.ROAD, -1).note('On duty in the north tower archway.').until(a.a.time() - 18, 'guard').wait(5, 'point', { note: 'Wagging a finger: no running on the stairs.' }).wait(20, 'guard');
    } });

  /* ======================================= S7: the Bridge Master's lunch ======================================= */
  var w8 = T.arch(1, 8).a0;
  S.story({ name: "Bridge Master's lunch", loop: 200,
    actors: { cook: { role: 'Mess cook\'s girl', name: 'Polly Warren', costume: CO.cook(1320, { hat: 'mobcap', garment: 'apron' }), z: 52 } },
    script: function (a) {
      var road = roadPts(232, 143.0, 6);
      a.cook.at(w8 + 2.8, T.FLOOR_S, -1).note('Dishing up the Bridge Master\'s chop at the mess-room range.').wait(10, 'stir')
        .carry('tray').walkTo(w8 + 0.4, T.FLOOR_S, { speed: 1.0, note: 'Out of the mess room with a covered tray.' }).hide(6)
        .teleport(232, T.roadY(232)).walkTo(road, { speed: 1.15, note: 'Along the footway to the south abutment tower, holding the cover on in the wind.' })
        .hide(10).teleport(141.6, 20.8).walkTo(138.3, 20.8, { speed: 0.9, note: 'Up the turret stair: lunch is served.' }).carry(null).wait(8, 'reach', { note: 'Setting the dish on the table and lifting the cover.' })
        .wait(3, 'talk', { note: '"Your chop, sir."' }).walkTo(141.6, 20.8, { speed: 1.0 }).hide(10).teleport(143.0, T.roadY(143)).walkTo(road.slice().reverse(), { speed: 1.25, note: 'Back to the mess for the washing-up.' })
        .hide(6).teleport(w8 + 0.4, T.FLOOR_S).walkTo(w8 + 2.8, T.FLOOR_S, { speed: 1.0 }).wait(20, 'stir', { note: 'Back at the range.' });
    } });
  // the Bridge Master comes up from his desk for it
  S.person({ role: 'Bridge Master at lunch', name: 'The Bridge Master', costume: CO.shipOfficer(1050, { hat: 'peaked' }), at: [136.9, 20.8], facing: 1, pose: 'sit+eat', z: 40,
    hidden: function (t) { var u = XS.loop(t, 200) * 200; return u < 96 || u > 170; }, note: 'Lunch at his own table, one eye on the river through the window.' });
  T.bmAtLunch = function (t) { var u = XS.loop(t, 200) * 200; return u >= 96 && u <= 170; };

  /* ======================================= S3: the oiler's long round ======================================= */
  S.story({ name: "oiler's round", loop: 330,
    actors: { o: { role: 'Hydraulic oiler', name: 'Wilf Hatch', costume: T.cos.greaser(1330), prop: 'tool', z: 53 } },
    script: function (a) {
      var FL = T.FLOOR_S;
      a.o.at(160.6, FL, -1).note('Oiling the slide bars of No. 1 pumping engine.').wait(15, 'reach')
        .walkTo(153.3, FL, { speed: 1.1, note: 'Through to the foot of the accumulator tower.' })
        .walkTo([[153.3, 13.6]], { note: 'Up the iron ladder inside the accumulator tower.' }).walkTo(151.2, 13.6, { speed: 0.8 })
        .wait(10, 'reach', { note: 'Wiping the polished ram with a tallow rag: grit scores the gland.' }).walkTo(153.3, 13.6, { speed: 0.8 })
        .walkTo([[153.3, FL]], { note: 'Back down the ladder.' }).walkTo(145.4, FL, { speed: 1.1 }).hide(4)
        .teleport(141.9, 2.0).walkTo([[137.8, 8.2], [136.6, 8.6]], { speed: 1.0, note: 'Up the abutment stair to the road.' })
        .walkTo(roadPts(136.6, 51.82, 6).concat([[50.6, 9.0]]), { speed: 1.4, note: 'Along the footway to the south tower, oil can in hand.' })
        .walkTo([[50.6, T.MR[1]]], { note: 'Down the hatch ladder into the south pier machinery room.' }).walkTo(46.0, T.MR[1], { speed: 0.8 })
        .wait(14, 'crouch+inspect', { note: 'Feeling the crank-pin brasses of the hydraulic engines for heat.' }).walkTo(43.0, T.MR[1], { speed: 0.8 })
        .wait(8, 'reach', { note: 'Topping up the oil cups on the countershaft.' }).walkTo(50.6, T.MR[1], { speed: 0.8 })
        .walkTo([[50.6, 9.0]], { note: 'Back up to the road.' }).walkTo(roadPts(51.82, 136.6, 6), { speed: 1.4, note: 'Back to the engine house to report.' })
        .walkTo([[137.8, 8.2], [141.9, 2.0]], { speed: 0.9 }).hide(4).teleport(145.4, FL).walkTo(160.6, FL, { speed: 1.1 }).wait(10, 'write', { note: 'Chalking the round on the board.' });
    } });
  // the hatch and ladder he uses: from the south tower footway down into the pier machinery room
  S.back({ z: -23, name: 'pier hatch ladder', bbox: [50.2, 2.4, 51.2, 9.1], minPx: 5 }, function (g) {
    K.ladder(g, 50.6, T.MR[1], 9.0, { color: 'iron', w: 0.4 });
  });

  /* ======================================= S10: the SE signalman's idle routine ======================================= */
  // (mech-bascule.js draws the signalman during a lift; this adds what he does in between: see T.sigIdle there)
  T.sigIdle = function (t) {      // returns {x, pose, f, note} for the south cabin signalman when no lift is running
    var u = XS.loop(t, 70) * 70, CA0 = 32.95;
    if (u < 20) return { x: CA0 + 0.25, pose: 'lookout', f: -1, note: 'Scanning downstream with the telescope for a black ball at a ship\'s yardarm.' };
    if (u < 24) return { x: CA0 + 0.25 + (u - 20) * 0.35, pose: { pose: 'walk', u: u * 1.2 }, f: 1, note: 'Into the cabin.' };
    if (u < 26) return { x: CA0 + 1.65, pose: 'reach', f: 1, note: 'One ring on the bell from the Cherry Garden signal station: nothing coming.' };
    if (u < 40) return { x: CA0 + 1.65, pose: 'write', f: 1, note: 'Writing the time and the tide in the signal book.' };
    if (u < 50) return { x: CA0 + 2.5, pose: 'talk', f: 1, note: 'Talking down the speaking tube to the engine room: pressure 750, all quiet.' };
    if (u < 54) return { x: CA0 + 2.5 - (u - 50) * 0.56, pose: { pose: 'walk', u: u * 1.2 }, f: -1, note: 'Back to the window.' };
    return { x: CA0 + 0.25, pose: 'lookout', f: -1, note: 'Watching the river.' };
  };

  /* ======================================= S11: mudlarks ======================================= */
  // each child waits in the abutment stair shaft, walks out through the river door and down the steps when her
  // patch of mud uncovers, stoops and picks, and walks back as the flood covers it again (lowest patches first)
  var MUD = [[124.5, 'crouch', 1], [126.8, 'scrub', 1], [129.2, 'crouch+inspect', 1], [131.3, 'cheer', 1], [-125.0, 'crouch', -1], [-128.6, 'scrub', -1]];
  st.mlD = MUD.map(function () { return 0; });
  var mlPath = MUD.map(function (m, k) {
    var s = m[2], home = s * (137.2 + (k % 4) * 0.8), pts = [[home, -0.2], [s * 134.0, -0.2], [s * 133.35, T.bedY(s * 133.35) + 0.02]], x;
    for (x = 132.6; x > Math.abs(m[0]); x -= 1.5) pts.push([s * x, T.bedY(s * x) + 0.02]);
    pts.push([m[0], T.bedY(m[0]) + 0.02]); return pts;
  });
  var mlLen = mlPath.map(function (p) { return XS.pathLen(p); });
  S.onUpdate(function (t, dt) {
    if (!(dt > 0)) return;
    for (var k = 0; k < MUD.length; k++) { var y = T.bedY(MUD[k][0]), go = st.tide < y - 0.35, d = st.mlD[k]; d += (go ? 1 : -1) * dt * (go ? 0.9 : 1.2); st.mlD[k] = clamp(d, 0, mlLen[k]); }
  });
  MUD.forEach(function (m, k) {
    var s = m[2];
    S.person({ role: 'Mudlark', name: ['Lizzie', 'Alfie', 'Bet', 'Sammy', 'Nipper', 'Kit'][k], costume: CO.victBoy(1070 + k, { shoes: 'none', barefoot: true, hat: k % 2 ? 'cap' : 'none', top: ['#7a6a5a', '#8a5a44', '#5d6449', '#6d5a4a'][k % 4] }), z: 55, minPx: 3, scale: 0.8,
      at: function () { var p = XS.along(mlPath[k], st.mlD[k], OUT); return [p[0], p[1]]; },
      facing: function () { var d = st.mlD[k], y = T.bedY(m[0]), go = st.tide < y - 0.35; if (d >= mlLen[k] - 0.01) return k % 2 ? -1 : 1; return (go ? -s : s); },
      pose: function (t) { var d = st.mlD[k], y = T.bedY(m[0]), go = st.tide < y - 0.35; if (d >= mlLen[k] - 0.01) return m[1] === 'cheer' ? (XS.loop(t, 14) < 0.3 ? 'cheer' : 'crouch') : m[1]; if (d <= 0.01) return k % 3 ? 'sitGround' : 'stand'; var p = XS.along(mlPath[k], d, OUT); return legPose(p[2], true, d * 1.2 + (go ? 0 : 7), !go); },
      note: function () { var d = st.mlD[k]; return d <= 0.01 ? 'Waiting in the stair shaft for the tide to go down.' : d >= mlLen[k] - 0.01 ? (k === 3 ? 'Holding up a find: a copper nail worth a farthing to the marine-store dealer.' : 'Picking coal, rope and nails out of the mud at low water.') : 'Running for the stairs before the flood catches her feet.'; } });
  });
  S.person({ critter: 'dog', role: 'Mudlarks\' dog', z: 55, minPx: 6, at: function () { var p = XS.along(mlPath[4], Math.max(0, st.mlD[4] - 1.2), OUT); return [p[0] + 0.6, p[1]]; }, facing: function () { return st.tide < T.bedY(-125) - 0.35 ? 1 : -1; } });

  /* river doors at the foot of both abutment shafts, with steps down to the foreshore; at the north one the
     waterman's skiff floats at the door (or lies on the mud), a lifebuoy, a boathook, weed and a tide line */
  S.back({ z: -31, name: 'river doors', minPx: 3 }, function (g) {
    [-1, 1].forEach(function (s) {
      T.rect(g, s, 134.11, -0.2, 1.09, 2.1, '#3a3530'); T.rect(g, s, 134.11, -0.2, 1.09, 0.25, '#5d7350');
      K.stairs(g, s * 134.11, -0.2, s * 133.3, T.bedY(s * 133.3), { steps: 3, solid: true, color: C.granite });
      if (g.px > 9) {
        g.rect(T.xl(s, 134.15, 0.08), -0.2, 0.08, 2.05, { fill: '#2b2f3a' });           // open iron gate folded back
        for (var k = 0; k < 4; k++) g.line(s * (134.2 + k * 0.24), -0.2, s * (134.2 + k * 0.24), 1.85, { stroke: '#2b2f3a', lw: 'fine' });
        g.circle(s * 133.95, 0.9, 0.12, { stroke: '#2b2f3a', lw: 1.6 });                // mooring ring
      }
    });
    // inside the north shaft: boathook, lifebuoy, notice, stretcher with a sheet in the recess
    if (g.px > 7) {
      g.line(-135.5, -0.2, -135.3, 3.0, { stroke: C.timber, lw: 2 }); g.line(-135.3, 3.0, -135.1, 3.2, { stroke: '#2b2f3a', lw: 1.5 });
      T.lifebuoy(g, -135.95, 2.5, 0.3);
      K.sign(g, -137.9, 1.8, 1.3, 0.75, 'THAMES POLICE', { color: '#f3efe2', text: '#27304a', size: 0.14 });
      g.rect(-141.6, 0.35, 2.0, 0.12, { fill: '#7b5a35', stroke: INK, lw: 'hair' }); g.path(function (c) { c.moveTo(-141.5, 0.47); c.quadraticCurveTo(-140.6, 0.85, -139.7, 0.47); c.closePath(); }, { fill: '#e9e4d6', stroke: INK, lw: 'hair' });
      g.rect(-142.3, -0.2, 7.1, 0.6, { fill: '#3e5233', alpha: 0.35 });                      // the damp: weed and a tide line on the bottom steps
    }
  });
  S.mid({ z: 46, name: 'waterman skiff', bbox: [-133.8, -3, -126, 2.5], minPx: 3 }, function (g, t) {
    var x = -130.0, bed = T.bedY(x), y = Math.max(st.tide - 0.05 + 0.04 * sin(t * 1.1), bed + 0.28), heel = st.tide < bed + 0.33 ? 0.06 : 0.02 * sin(t * 0.9);
    g.push().translate(x, y).rotate(heel);
    g.path(function (c) { c.moveTo(-2.4, 0.5); c.lineTo(2.2, 0.62); c.quadraticCurveTo(2.0, -0.25, 1.1, -0.25); c.lineTo(-2.0, -0.25); c.closePath(); }, { fill: '#6b4a2e', stroke: INK, lw: 'fine' });
    g.line(-2.3, 0.45, 2.1, 0.57, { stroke: '#c9b48a', lw: 'fine' }); if (g.px > 8) { g.line(-1.0, 0.45, 1.6, 0.9, { stroke: '#a07c4f', lw: 'fine' }); g.line(-0.8, 0.5, 1.8, 0.95, { stroke: '#a07c4f', lw: 'fine' }); }
    g.pop();
    g.path(function (c) { c.moveTo(x + 2.1, y + 0.55); c.quadraticCurveTo(-132.6, Math.min(y, 0.9) - 0.5, -133.95, 0.9); }, { stroke: '#7a5a35', lw: 'hair' });
  });

  /* ======================================= S1: the coal truck on the yard tramway ======================================= */
  // 120 s: 0-10 being filled at the wharf; 10-60 out along the yard behind the arches (seen only through the engine-room
  // windows); 60-74 in at the coal-store door, tipped onto the heap; 74-118 back empty
  var WINS = [159.6, 164.2, 172.6, 177.2];
  T.truck = function (t) {
    var u = XS.loop(t, 120) * 120, x, full = 1, where = 'yard', tip = 0;
    if (u < 10) { x = 142; where = 'wharf'; } else if (u < 60) x = XS.lerp(142, 205.4, (u - 10) / 50);
    else if (u < 63) { x = XS.lerp(206.2, 204.3, (u - 60) / 3); where = 'store'; } else if (u < 71) { x = 204.3; where = 'store'; tip = clamp((u - 63) / 2.5, 0, 1) * (1 - clamp((u - 69) / 2, 0, 1)); full = u < 66 ? 1 : 0; }
    else if (u < 74) { x = XS.lerp(204.3, 206.2, (u - 71) / 3); where = 'store'; full = 0; } else if (u < 118) { x = XS.lerp(205.4, 142, (u - 74) / 44); full = 0; } else { x = 142; where = 'wharf'; full = 0; }
    return { x: x, where: where, tip: tip, full: full, dir: u < 60 || (u >= 60 && u < 63) ? 1 : -1, u: u };
  };
  function truckDraw(g, x, y, tip, full, dir) {
    g.push().translate(x, y); if (dir < 0) g.scale(-1, 1);
    g.push().translate(0.55, 0.62).rotate(tip * 0.9);
    g.poly([-1.15, 0, 0.55, 0, 0.7, 0.7, -1.3, 0.7], { fill: '#4a4d55', stroke: INK, lw: 'fine' }); if (full) g.path(function (c) { c.moveTo(-1.25, 0.7); c.quadraticCurveTo(-0.3, 1.1, 0.65, 0.7); c.closePath(); }, { fill: C.coal, stroke: INK, lw: 'hair' });
    g.pop();
    g.rect(-1.0, 0.38, 1.6, 0.2, { fill: '#3b3e46', stroke: INK, lw: 'hair' }); K.wheel(g, -0.6, 0.2, 0.2, -x / 0.2, { spokes: 6, color: '#3b3e46' }); K.wheel(g, 0.3, 0.2, 0.2, -x / 0.2, { spokes: 6, color: '#3b3e46' });
    g.pop();
  }
  var pusherCos = T.cos.stoker(1340);
  S.mid({ z: 3, name: 'yard tramway glimpses', bbox: [158, 1.5, 180, 5.4], minPx: 6 }, function (g, t) {
    var tr = T.truck(t); if (tr.where !== 'yard' || tr.x < 157 || tr.x > 181) return;
    g.clip(function (c) { WINS.forEach(function (wx) { c.rect(wx + 0.1, 2.95, 1.8, 1.7); }); });
    g.alpha(0.8);
    K.person(g, tr.x - tr.dir * 1.5, 1.85, { costume: pusherCos, pose: 'push', facing: tr.dir, t: t, u: tr.x * tr.dir, scale: 0.92 });
    truckDraw(g, tr.x, 1.85, 0, tr.full, tr.dir);
  });
  S.back({ z: -29, name: 'coal store yard door', bbox: [204.8, 1.5, 206.4, 4.0], minPx: 4 }, function (g) {
    g.rect(205.1, T.FLOOR_S, 1.15, 2.1, { fill: '#5a5248', stroke: INK, lw: 'fine' }); g.rect(205.2, T.FLOOR_S, 0.95, 1.95, '#c7bfa9');
    K.track(g, 203.2, 206.3, T.FLOOR_S + 0.05, { sleeper: 0.5 });
  });
  S.mid({ z: 30, name: 'coal truck in store', bbox: [202, 1.5, 207, 4.0], minPx: 4 }, function (g, t) {
    var tr = T.truck(t); if (tr.where !== 'store') return; truckDraw(g, tr.x, T.FLOOR_S, tr.tip, tr.full, -1);
    if (tr.tip > 0.5 && tr.full) { var c = g.ctx; c.beginPath(); for (var k = 0; k < 10; k++) { var u = XS.loop(t * 1.3, 1, k / 10); c.moveTo(tr.x - 0.8 - u * 0.5 + 0.06, T.FLOOR_S + 1.3 - u * 0.6); c.arc(tr.x - 0.8 - u * 0.5, T.FLOOR_S + 1.3 - u * 0.6, 0.06, 0, 6.283); } g.paint({ fill: C.coal }); }
  });
  S.person({ name: 'Jack Hoad', role: 'Tramway truck pusher', costume: pusherCos, z: 31,
    at: function (t) { var tr = T.truck(t); return [tr.x + 1.5, T.FLOOR_S]; }, hidden: function (t) { return T.truck(t).where !== 'store'; }, facing: -1,
    pose: function (t) { var tr = T.truck(t); return tr.tip > 0 ? 'haul' : { pose: 'push', u: tr.x * 1.3 }; },
    note: function (t) { var tr = T.truck(t); return tr.tip > 0 ? 'Tipping half a ton onto the heap: the boilers burn twenty tons a week.' : 'In from the yard tramway with a truck of coal from the lighter.'; } });

  /* ======================================= A4: lamplighters ======================================= */
  // four lamplighters: two work the bridge footway from each abutment towards the towers, two the approaches outward.
  // Each walks at 1.6 m/s and stops 1.6 s under every lamp to open the cock with his pole; the lamp lights then.
  T.lampT = [];
  var LL = [{ x0: -136, x1: -54, side: -1 }, { x0: 136, x1: 54, side: 1 }, { x0: -146, x1: -272, side: -1 }, { x0: 146, x1: 292, side: 1 }];
  LL.forEach(function (l) {
    var dir = l.x1 > l.x0 ? 1 : -1, stops = [];
    T.lamps.forEach(function (lp, i) { var x = lp[0]; if (lp[2] < 0.25) return; if ((x - l.x0) * dir < 0 || (x - l.x1) * dir > 0) return; if (Math.abs(lp[1] - (T.roadY(x) + 5.35)) > 0.3) return; stops.push({ x: x, i: i }); });
    stops.sort(function (a, b) { return (a.x - b.x) * dir; });
    var t0 = 2, xPrev = l.x0; l.sched = [];
    stops.forEach(function (sp) { var arr = t0 + Math.abs(sp.x - xPrev) / 1.6; l.sched.push([arr, sp.x]); T.lampT[sp.i] = arr + 0.9; t0 = arr + 1.6; xPrev = sp.x; });
    l.end = t0 + Math.abs(l.x1 - xPrev) / 1.6; l.dir = dir;
  });
  // walkway, stair and tower lamps are lit by the bridge staff once the lamplighters reach the towers
  T.lamps.forEach(function (lp, i) { if (T.lampT[i] == null) T.lampT[i] = 12 + Math.min(40, Math.abs(Math.abs(lp[0]) - 140) * 0.25); });
  function llState(l, tt) {
    var x = l.x0, k, sc = l.sched;
    if (tt < 2) return null; if (tt > l.end + 4) return null;
    var tPrev = 2, xPrev = l.x0;
    for (k = 0; k < sc.length; k++) { if (tt < sc[k][0]) { return { x: xPrev + (sc[k][1] - xPrev) * (tt - tPrev) / (sc[k][0] - tPrev), walk: true }; } if (tt < sc[k][0] + 1.6) return { x: sc[k][1] - l.dir * 0.45, walk: false }; tPrev = sc[k][0] + 1.6; xPrev = sc[k][1]; }
    return { x: xPrev + l.dir * Math.min(Math.abs(l.x1 - xPrev), (tt - tPrev) * 1.6), walk: true };
  }
  LL.forEach(function (l, k) {
    var ntt = function () { return S.actionRunning('night') ? S.actionTime('night') : -1; };
    S.person({ role: 'Lamplighter', name: ['Sam Wick', 'Ned Flint', 'Old Joe Gas', 'Billy Tapper'][k], costume: CO.victWorker(1350 + k, { hat: 'cap', top: '#5a4a3a', garment: 'longcoat', garmentColor: '#4a3d30' }), z: 46, minPx: 3,
      at: function () { var s2 = llState(l, ntt()); var x = s2 ? s2.x : l.x0; return [x, T.roadY(x)]; }, hidden: function () { return !llState(l, ntt()); }, facing: l.dir,
      pose: function () { var s2 = llState(l, ntt()); return s2 && !s2.walk ? { pose: 'pointUp', prop: 'staff' } : { pose: 'walk', u: (s2 ? s2.x : 0) * l.dir, prop: 'staff' }; },
      note: 'Lighting the gas: a hooked brass pole opens the cock and a little spirit flame in its head lights the mantle.' });
  });

  /* ======================================= A5: steamers answer the fog gong ======================================= */
  // two short blasts every 9 s from the standby tug, and from steamers lying in the Pool beyond (white puffs from the whistle)
  [[function () { return [T.tugX() - 0.9, st.tide + 8.5]; }, 0], [function () { return [-62, T.horizon() + 3.2]; }, 3.1], [function () { return [58, T.horizon() + 3.6]; }, 5.7]].forEach(function (w, k) {
    S.emitter({ kind: 'steam', at: function (t) { return w[0](t); }, rate: 14, life: 1.4, size: k ? 0.35 : 0.25, grow: 2.2, vel: [0.2, 1.4], spread: 0.3, color: '#f4f2ea', alpha: 0.85, minPx: 2.5, bbox: k ? [w[0](0)[0] - 6, 0, w[0](0)[0] + 8, 16] : [-10, -6, 130, 20],
      on: function (t) { var u = XS.loop(t + w[1], 9) * 9; return st.fog > 0.3 && ((u > 0 && u < 0.45) || (u > 0.8 && u < 1.25)); } });
  });
  S.fx({ z: 6, name: 'whistle marks', bbox: [-80, -6, 130, 22], minPx: 3 }, function (g, t) {
    if (st.fog < 0.3) return;
    [[T.tugX() - 0.9, st.tide + 8.6, 0], [-62, T.horizon() + 3.4, 3.1], [58, T.horizon() + 3.8, 5.7]].forEach(function (w) {
      var u = XS.loop(t + w[2], 9) * 9; if (u > 1.6) return; var a = 1 - u / 1.6;
      for (var k = 1; k <= 2; k++) g.arc(w[0], w[1], 0.6 * k + u * 1.2, -0.6, 0.6, { stroke: INK, lw: 'hair', alpha: a });
    });
  });

  /* ======================================= close zoom: pigeons, sparrows, dung, straw, litter ======================================= */
  var PIG = [];       // perches: chain upper booms, abutment and tower ledges, parapet rails
  [-1, 1].forEach(function (s) {
    [62, 71, 84, 96, 117, 124].forEach(function (a, i) { if (T.chainUp) PIG.push([s * a, T.chainUp(a) + 0.33, i]); });
    PIG.push([s * 133.9, 24.4, 7], [s * 143.4, 24.4, 8], [s * 32.4, T.F3 + 1.07, 9], [s * 49.9, T.EAVES + 0.5, 10], [s * 33.0, T.EAVES + 0.5, 11]);
  });
  function pigeon(g, x, y, f, t, i) {
    var bob = XS.loop(t * 0.7 + i * 0.37, 1) < 0.2 ? 0.035 : 0, peck = XS.loop(t * 0.23 + i * 0.61, 1) < 0.12;
    g.push().translate(x, y); if (f < 0) g.scale(-1, 1);
    g.ellipse(0, 0.11, 0.16, 0.09, { fill: '#8d939c', stroke: INK, lw: 'hair' }); g.poly([-0.12, 0.1, -0.27, 0.07, -0.25, 0.14], { fill: '#5d646b', stroke: INK, lw: 'hair' });
    var hx = peck ? 0.17 : 0.13 + bob, hy = peck ? 0.1 : 0.22;
    g.circle(hx, hy, 0.055, { fill: '#6d7480', stroke: INK, lw: 'hair' }); g.poly([hx + 0.05, hy, hx + 0.1, hy - 0.01, hx + 0.05, hy - 0.02], { fill: '#d9a441' });
    if (g.px > 60) g.ellipse(0.06, 0.15, 0.05, 0.03, { fill: '#5f8a76' });
    g.line(-0.01, 0.03, -0.02, 0, { stroke: '#c2564a', lw: 'hair' }); g.line(0.04, 0.03, 0.04, 0, { stroke: '#c2564a', lw: 'hair' });
    g.pop();
  }
  S.mid({ z: 47, name: 'pigeons', bbox: [-145, 8, 145, 53], minPx: 22 }, function (g, t) {
    for (var i = 0; i < PIG.length; i++) { var p = PIG[i]; if (!g.vis(p[0] - 1, p[1] - 0.5, p[0] + 1, p[1] + 0.5)) continue; pigeon(g, p[0], p[1], H(i, 3) > 0.5 ? 1 : -1, t, i); if (H(i, 4) > 0.5) pigeon(g, p[0] + 0.45, p[1] + (T.chainUp && Math.abs(p[0]) > 55 && Math.abs(p[0]) < 133 ? (T.chainUp(Math.abs(p[0]) + 0.45) - T.chainUp(Math.abs(p[0]))) : 0), -1, t + 1.7, i + 50); }
  });
  // litter on the carriageway and footway: dung, straw, a newspaper, orange peel, a lost glove, match-ends
  var LIT = [], lr = XS.rand(9191), lx;
  for (lx = -268; lx < 290; lx += 2.6 + lr() * 6) { if (Math.abs(lx) < 35.5 && Math.abs(lx) > 0) { /* the leaves are swept clean by the dung patrol */ if (lr() < 0.7) continue; } LIT.push([lx, lr.int(0, 5), lr()]); }
  S.back({ z: -10, name: 'road litter', minPx: 22 }, function (g) {
    var a = g.visX0(-270), b = g.visX1(292);
    for (var i = 0; i < LIT.length; i++) {
      var l = LIT[i], x = l[0]; if (x < a - 1 || x > b + 1) continue; var y = T.roadY(x) + 0.005, k = l[1];
      if (k === 0 || k === 1) { g.ellipse(x, y + 0.04, 0.12, 0.05, { fill: '#6b5638', stroke: INK, lw: 'hair' }); g.ellipse(x + 0.17, y + 0.035, 0.09, 0.04, { fill: '#5d4a30', stroke: INK, lw: 'hair' }); }
      else if (k === 2) { for (var q = 0; q < 6; q++) g.line(x + q * 0.07, y + 0.01, x + q * 0.07 + 0.18, y + 0.03 + H(i, q) * 0.03, { stroke: '#c9ac5c', lw: 'hair' }); }
      else if (k === 3) { g.poly([x, y, x + 0.42, y + 0.01, x + 0.38, y + 0.05, x + 0.03, y + 0.04], { fill: '#e6e0cc', stroke: INK, lw: 'hair' }); if (g.px > 60) g.line(x + 0.06, y + 0.025, x + 0.3, y + 0.03, { stroke: '#8a8478', lw: 'hair' }); }
      else if (k === 4) { g.arc(x, y + 0.01, 0.05, 0, PI, { stroke: '#e0862b', lw: 1.6 }); g.arc(x + 0.12, y + 0.01, 0.04, 0, PI, { stroke: '#e0862b', lw: 1.4 }); }
      else { g.line(x, y + 0.01, x + 0.04, y + 0.012, { stroke: '#e9e4d6', lw: 1 }); g.line(x + 0.1, y + 0.01, x + 0.14, y + 0.01, { stroke: '#e9e4d6', lw: 1 }); }
    }
  });
  // sparrows pecking at the dung, scattering when a wheel comes near
  var SPA = LIT.filter(function (l) { return l[1] < 2 && l[2] < 0.35; }).map(function (l) { return l[0]; });
  S.mid({ z: 53, name: 'sparrows', bbox: [-270, 3, 292, 12], minPx: 26 }, function (g, t) {
    var a = g.visX0(-270), b = g.visX1(292), i, k, v;
    for (i = 0; i < SPA.length; i++) {
      var x0 = SPA[i]; if (x0 < a - 2 || x0 > b + 2) continue;
      var scare = 0; for (v = 0; v < st.vx.length; v++) { var dx = st.vx[v] - x0; if (dx > -1.5 && dx < 2.5 && !T.vHidden(v)) scare = 1; }
      for (k = 0; k < 2; k++) {
        var hop = XS.loop(t * 0.9 + i + k * 0.4, 1), x = x0 + 0.25 + k * 0.35 + 0.08 * sin(t * 0.7 + i * 3 + k), y = T.roadY(x) + (scare ? 1.1 + 0.4 * sin(t * 9 + k) : hop < 0.15 ? 0.06 : 0), f = H(i, k) > 0.5 ? 1 : -1;
        g.push().translate(x + (scare ? 0.6 * k : 0), y); if (f < 0) g.scale(-1, 1);
        g.ellipse(0, 0.05, 0.065, 0.04, { fill: '#8a6a48', stroke: INK, lw: 'hair' }); g.circle(0.06, 0.08, 0.03, { fill: '#6b5038', stroke: INK, lw: 'hair' }); g.line(-0.05, 0.05, -0.11, 0.07, { stroke: '#5d4a30', lw: 'hair' });
        if (scare) { g.line(-0.02, 0.07, -0.08, 0.14 + 0.05 * sin(t * 30), { stroke: '#5d4a30', lw: 'hair' }); }
        g.pop();
      }
    }
  });
});
