/* OILRIG part: stories (dossier 5.4) and the people side of the actions (A2 crew change, A4 muster).
   Routes use the real circulation: the accommodation stair core (two flights per storey, main.js), the airlocks
   through the blast wall at +24 / +32 / +42, the green escape walkways and the N2/N4 stair towers. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, A = R.A, cs = R.cos;

  /* ---------------- route helpers ---------------- */
  function coreUp(l0, l1) { var r = [], l; for (l = l0; l < l1; l++) { r.push([-37.2, A[l]]); r.push([-35.0, A[l] + 1.75]); } r.push([-37.2, A[l1]]); return r; }
  function coreDown(l0, l1) { return coreUp(l1, l0).reverse(); }
  var OUT24 = [[-37.0, 24], [-34.7, 24], [-33.8, 24]], OUT32 = [[-36.6, 31], [-34.9, 32], [-33.8, 32]], OUT42 = [[-36.0, 41.5], [-34.9, 42], [-33.8, 42]];
  function rev(a) { return a.slice().reverse(); }
  function cat() { var o = []; for (var i = 0; i < arguments.length; i++) o = o.concat(arguments[i]); return o; }

  // N4 east stair tower (behind), used by the operator's round
  S.back({ z: -37, name: 'N4 east stair tower', bbox: [35.8, 24, 41.4, 42.2] }, function (g) {
    [[36.2, 24, 41, 28], [41, 28, 36.2, 32], [36.2, 32, 41, 37], [41, 37, 36.2, 42]].forEach(function (s) { K.stairs(g, s[0], s[1], s[2], s[3], { color: C.steelSh, rail: { color: C.yellow, h: 0.9, rails: 1, posts: 1.2 } }); });
    g.rect(40.4, 27.85, 1.2, 0.15, C.steelSh); g.rect(40.4, 36.85, 1.2, 0.15, C.steelSh);
  });

  /* ---------------- S1 The plate (about 200 s) ---------------- */
  S.story({ name: 'S1 the plate', actors: { tech: { name: 'Stuart Ogilvie', role: 'Production technician', costume: cs('PR', 701, { hat: 'none' }) } },
    script: function (a) {
      a.tech.at(-44.8, 31, -1).note('Collecting his lunch at the servery: steak pie').carry('tray').wait(3, 'stand')
        .walkTo(-51.05, 31, { speed: 1.1 }).carry(null).face(1).pose('sit+eat', 50, { note: 'Eating, talking football with the drill crew' }).pose('sit+talk', 18, { note: 'Finishing his tea before going on shift' })
        .carry('tray').walkTo(-46.3, 31, { note: 'Returning the tray to the hatch' }).pose('reach', 2).carry(null)
        .walkTo(cat([[-37.4, 31]], coreDown(3, 2), [[-50, 27.5]]), { note: 'Down to the locker room to get his hard hat' })
        .pose('strap', 8, { note: 'Zipping up his coverall: no work gear goes further into the quarters than this room' })
        .walkTo(cat([[-37.2, 27.5]], coreDown(2, 1), OUT24, [[-22.3, 24]]), { note: 'Out through the blast-wall airlock to relieve the injection-pump watch', speed: 1.3 })
        .pose('write', 30, { note: 'Taking over: reading the water-injection flow meter' })
        .walkTo(cat(rev(OUT24), coreUp(1, 3), [[-44.8, 31]]), { note: 'Back up to the mess', speed: 1.3 }).wait(2);
    } });

  /* ---------------- S2 Permit to work (about 240 s) ---------------- */
  S.story({ name: 'S2 permit to work', actors: { it: { name: 'Neil Pirie', role: 'Instrument technician', costume: cs('MT', 702) } },
    script: function (a) {
      var go = cat([[-39.5, 38], [-37.2, 38]], coreDown(5, 3), OUT32, [[-16, 32], [12, 32], [19, 32], [31.2, 32]]);
      a.it.at(-39.5, 38, 1).note('At the permit desk: the supervisor signs his permit to work on V-101\'s level transmitter').pose('talk', 14)
        .walkTo(go, { speed: 1.3, note: 'Walking out to the separation module with his permit' })
        .pose('reach', 8, { facing: 1, note: 'Hanging the permit tag and a DO NOT OPERATE label on the transmitter' })
        .pose('kneel', 40, { note: 'Calibrating the level transmitter with a hand-held calibrator' }).pose('inspect', 40, { note: 'Checking the reading against the sight glass' })
        .pose('reach', 6, { note: 'Removing his tag: the job is done' })
        .walkTo(rev(go), { speed: 1.3, note: 'Taking the permit back to the control room' }).pose('talk', 6, { note: 'Handing the permit back to be signed off' });
    } });

  /* ---------------- S3 The operator's round (about 300 s) ---------------- */
  S.story({ name: 'S3 operator round', actors: { op: { name: 'Lorna Begg', role: 'Production technician', costume: cs('PR', 703), prop: 'clipboard' } },
    script: function (a) {
      a.op.at(-2.0, 28.2, 1).note('On the wellbay grating logging annulus pressures').pose('write', 18)
        .walkTo([[-8.0, 28.2], [-8.0, 24], [15, 24]], { note: 'Down the ladder and along the cellar deck' }).pose('inspect', 14, { note: 'Tapping a gauge on the production manifold' })
        .walkTo(25, 24).pose('inspect', 14, { note: 'Looking at the oil-water level in V-102\'s sight glass' })
        .walkTo(33.0, 24).pose('drink', 10, { prop: 'bottle', note: 'Holding a produced-water sample to the light: it must be nearly clear' })
        .walkTo([[36.2, 24], [41, 28], [36.2, 32], [42.6, 32]], { note: 'Up the east stair tower' }).pose('write', 18, { note: 'Logging compressor bearing temperatures' })
        .walkTo(27, 32).pose('inspect', 14, { note: 'Checking V-101 pressure: about 18 bar' })
        .walkTo([[-16, 32], [-22, 32], [-17, 28], [-22, 24], [-22.3, 24]], { note: 'Down the west stair tower' }).pose('write', 14, { note: 'Reading the injection discharge pressure: 190 bar' })
        .walkTo([[-8.0, 24], [-8.0, 28.2], [-2.0, 28.2]], { note: 'Back to the wellbay' });
    } });

  /* ---------------- S4 Laundry bag (about 220 s) ---------------- */
  S.story({ name: 'S4 laundry bag', actors: { st: { name: 'Agnes Moir', role: 'Steward', costume: cs('ST', 704) } },
    script: function (a) {
      a.st.at(-49.0, 48.5, 1).note('Bagging a cabin\'s dirty coveralls in a numbered net bag').carry('laundry').wait(3)
        .walkTo(cat([[-37.4, 48.5]], coreDown(8, 1), [[-46.0, 24]]), { note: 'Down seven storeys to the laundry' })
        .pose('reach', 18, { note: 'Loading the washer-extractor' }).carry('laundry').wait(3, 'stand', { note: 'Taking a clean bag from the cage' })
        .walkTo(cat([[-37.2, 24]], coreUp(1, 6), [[-45.6, 41.5]]), { note: 'Up to level A6 with a clean bag' })
        .pose('reach', 4, { note: 'Hanging the clean bag on the door of cabin 603' }).carry(null)
        .walkTo(cat([[-37.2, 41.5]], coreUp(6, 8), [[-49.0, 48.5]]), { note: 'Back up to the cabins on A8' });
    } });

  /* ---------------- S13 Lifeboat weekly check (about 160 s) ---------------- */
  S.story({ name: 'S13 lifeboat check', actors: { cox: { name: 'Gordon Laing', role: 'Lifeboat coxswain', costume: cs('DK', 705), prop: 'clipboard' } },
    script: function (a) {
      a.cox.at(-52, 24, -1).note('In the muster lobby with the weekly lifeboat checklist').pose('read', 8)
        .walkTo([[-54.2, 24], [-56.4, 24], [-55.0, 27.25], [-56.0, 27.5]], { note: 'Out of the west door and up to the embarkation platform' })
        .pose('reach', 4, { note: 'Opening lifeboat 1\'s side hatch' }).hide(60).pose('crouch', 4, { note: 'Climbing back out after testing the engine and the water spray' })
        .pose('write', 8, { note: 'Ticking the sheet and hanging a green tag on the boat' })
        .walkTo([[-55.0, 27.5], [-55.0, 27.25], [-56.4, 24], [-54.2, 24], [-52, 24]], { note: 'Back to the lobby' }).wait(20, 'stand');
    } });

  /* ---------------- A2 Helicopter crew change: 19 out, 19 in ---------------- */
  // The lounge stair (z-accom.js) rises WEST along the north wall from (-42.3, 48.5) to the roof doghouse at (-45.8, 52);
  // the roof walkway leads east to the helideck stair (-40.2, 52) -> (-45.2, 57). Departing passengers wait in the lounge,
  // are called up to the roof walkway (behind the chain barrier) when the helicopter is on finals, and walk to the cabin
  // door only once the 19 arrivals are clear. Arrivals get their briefing in the lounge, then go to find their cabins.
  var LST = [[-42.3, 48.5], [-45.8, 52], [-44.6, 52]], HSTAIR = [[-40.2, 52], [-45.2, 57]];
  R.LOUNGE_STAIR = LST;
  var heliClock = function (t, S) { var h = R.heliT(S); return h >= 0 ? h : null; };
  // Round 3: only 10 departing passengers wait in the lounge at rest (seated with a free seat between them, one on the
  // scales, one at the TV). The other 9 are the last men off shift: they appear from the core when the flight is called
  // and queue in the passage east of the lounge at 0.55 m pitch, so the lounge never becomes one orange heap.
  var SEATS = [], i;
  [0, 2, 4].forEach(function (i, k) { SEATS.push({ x: -46.25 + i * 0.45, p: ['sit', 'sit+read', 'sleep'][k], z: 52, sc: 1 }); });
  SEATS.push({ x: -43.55, p: 'sit+drink', z: 44, sc: 0.94 });
  SEATS.push({ x: -42.7, p: 'stand', z: 50, sc: 1, q: 1 });
  SEATS.push({ x: -46.85, p: 'listen', z: 45, sc: 0.95, tv: 1 });
  for (i = 0; i < 13; i++) SEATS.push({ x: -42.0 + i * 0.55, p: i % 3 ? 'listen' : 'stand', z: 50, sc: 1, late: 1 + i });
  var DNOTE = { sit: 'Waiting for flight 21A home after 14 days', 'sit+read': 'A paperback he started on the flight out, two weeks ago', sleep: 'Asleep in the seat before the flight is even called',
    'sit+drink': 'A last coffee from the machine', 'sit+talk': 'Comparing what they will do first when they get home', stand: 'On the scales: body and bag are weighed for the load sheet', listen: 'Queuing for the scales with his holdall', lookout: 'Half-watching the helicopter safety video' };
  var LATE = 'Last off shift: queuing in the passage for the scales with his holdall';
  var dep = {}, depL = {}, arr = {};
  SEATS.forEach(function (s, k) {
    (s.late ? depL : dep)['d' + k] = { role: 'Departing, end of a 14-day trip', costume: cs('HX', 30 + k), carry: 'bag', carryHow: 'hang', z: s.z, scale: s.sc };
    arr['a' + k] = { role: 'Arriving for a 14-day trip', costume: cs('HX', 60 + k) };
  });
  function depScript(late) {
    return function (a) {
      SEATS.forEach(function (s, k) {
        if (!!s.late !== late) return;
        var sleep = s.p === 'sleep', pose = sleep ? 'sit' : s.p, wy = -44.3 + k * 0.33, called = 22 + k * 0.7, board = 50 + k * 0.8, w = a['d' + k];
        if (late) w.at(-34.9, A[8], -1).hide(1 + s.late * 1.1).walkTo([[s.x, A[8]]], { speed: 1.1, note: 'Up from the changing room: the flight has been called' }).until(called, 'listen', { facing: -1, note: LATE });
        else w.at(s.x, A[8], k % 2 ? -1 : 1).note(DNOTE[s.p]).pose(pose, called, { note: DNOTE[s.p] });
        w.walkTo([[-42.3, 48.5], [-45.8, 52], [-44.6, 52], [Math.min(-38.2, wy), 52]], { speed: 1.2, note: 'Flight called: up the lounge stair to wait on the roof walkway' })
          .until(board, 'listen', { facing: -1, note: 'Behind the chain barrier until the arriving passengers are clear of the deck' })
          .walkTo([[-40.2, 52], [-45.2, 57], [-55.4 + (k % 3) * 0.3, 57]], { speed: 1.35, note: 'Walking round the front of the helicopter to the cabin door, never near the tail rotor' }).hide(300);
      });
    };
  }
  S.story({ name: 'A2 departing passengers', actors: dep, clock: heliClock, loop: false, script: depScript(false) });
  S.story({ name: 'A2 departing passengers (late)', actors: depL, clock: heliClock, loop: false, idleHidden: true, script: depScript(true) });
  S.story({ name: 'A2 arriving passengers', actors: arr, clock: heliClock, loop: false, idleHidden: true,
    script: function (a) {
      SEATS.forEach(function (s, k) {
        var bx = -46.8 + (k % 10) * 0.48;
        a['a' + k].at(-55.6 + (k % 3) * 0.3, 57, 1).hide(37 + k * 0.6).note('Just landed: walking off the deck, ear defenders still on')
          .walkTo([[-45.2, 57], [-40.2, 52], [-44.6, 52], [-45.8, 52], [-42.3, 48.5], [bx, 48.5]], { speed: 1.25 })
          .until(78 + k * 0.4, 'listen', { note: 'Arrival briefing in the lounge: muster station, lifeboat number, and "no smoking outside the smoke room"' })
          .walkTo([[-37.4, 48.5]], { note: 'Off to find his cabin and sleep before his first night shift' }).hide(300);
      });
    } });

  /* ---------------- A4 Muster drill: the checker at the T-card board (everyone else: muster.js / muster-end.js) ---------------- */
  S.story({ name: 'A4 muster checker', actors: { cox: { name: 'Gordon Laing (muster)', role: 'Muster checker', costume: cs('DK', 730), prop: 'clipboard' } }, loop: false, idleHidden: true,
    clock: function (t, S) { return S.actionRunning('muster') ? S.actionTime('muster') : null; },
    script: function (a) { a.cox.at(-51.0, 24, -1).note('General alarm: moving each T-card from ON BOARD to MUSTERED as people arrive').pose('write', 170); } });
});
