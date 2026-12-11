/* SHUTTLE part — the people at the pad: seven astronauts (story S1, and strapped in for the count), the closeout crew (S2),
   the final-inspection "ice" team (S3), convoy and helicopter (S4), rescue standby at the bunker (S11), gate guards,
   the last man off (S15), the day-before crowd (P0, action "rss") and the post-launch safing team (S12).
   Truth first: with the tank full only 22 people are allowed on the pad (dossier 5). The crowds are in the insets. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C, CO = XS.costume, INK = XS.INK, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, lerp = XS.lerp;
  var FL = X.FSS.floors, DECK = X.Y.deck, F7 = FL[6], LIFTX = X.FSS.liftA;

  /* ---------------- costumes ---------------- */
  X.cos = {
    walkSuit: function (seed, o) { return CO.astronautLaunch(seed, Object.assign({ hat: 'cap', hatColor: '#e9e2d2', hairStyle: 'short' }, o || {})); },
    seatSuit: function (seed, o) { return CO.astronautLaunch(seed, o || {}); },
    closeout: function (seed) { return CO.launchTech(seed, { hat: 'headset', top: '#f4f3ee', bottom: '#f4f3ee', garmentColor: '#f4f3ee', shoes: '#20222c' }); },
    asp: function (seed) { return CO.launchTech(seed, { hat: 'headset', top: '#2b4fa0', bottom: '#2b4fa0', garment: 'overalls', garmentColor: '#2b4fa0', shoes: '#20222c' }); },
    ice: function (seed) { return CO.technician(seed, { top: '#e07a2a', bottom: '#e07a2a', garment: 'overalls', garmentColor: '#e07a2a', hat: 'hardhat', hatColor: '#f4f3ee', shoes: '#3a2a22' }); },
    prox: function (seed) { return CO.firefighter(seed, { top: '#c9ccd0', bottom: '#c9ccd0', garmentColor: '#c9ccd0', stripe: '#e8e8e8', hat: 'none' }); },
    medic: function (seed) { return CO.scientist(seed, { garment: 'none', top: '#f4f3ee', bottom: '#f4f3ee', glasses: false }); },
    olive: function (seed) { return CO.technician(seed, { top: '#5f6b45', bottom: '#5f6b45', garment: 'overalls', garmentColor: '#5f6b45', hat: 'cap', hatColor: '#5f6b45' }); },
    guard: function (seed) { return CO.guardModern(seed, { top: '#27375f', bottom: '#27375f', hat: 'cap', hatColor: '#1f2a44' }); },
    tech: function (seed, hat) { var r = XS.rand(seed); return CO.technician(seed, { top: r.pick(['#c9b98a', '#3f76b8', '#c9b98a', '#6d84a8']), bottom: r.pick(['#c9b98a', '#3a4660']), hat: 'hardhat', hatColor: hat || r.pick(['#f4f3ee', '#ecc53a', '#3f76b8', '#ecc53a']) }); },
    bunny: function (seed) { return CO.cleanroom(seed, { shoes: '#3f76b8' }); },
    scape: function (seed) { return CO.technician(seed, { top: '#c8cf5a', bottom: '#c8cf5a', garment: 'overalls', garmentColor: '#c8cf5a', hat: 'hood', hatColor: '#c8cf5a', bulk: 1.25, shoes: '#3a3f4f', pack: 'tank', packColor: '#c8cf5a' }); },
    hivis: function (seed) { return CO.construction(seed, { garmentColor: '#f07a20', hatColor: '#f4f3ee' }); }
  };
  var CS = X.cos;

  /* ---------------- phase gates ---------------- */
  function p1(S) { return X.ph(S).p1; }
  function aboard(S) { var p = X.ph(S); return (p.run && p.a < 107) || S.actionRunning('slowmo') || p.armOut; }   // crew strapped in for the count
  function p0(S) { return X.ph(S).p0; }
  function pcr(S) { var r = S.actionTime('rss'); return S.actionRunning('rss') && r > 1.5 && r < 11.5; }
  function notP1(t, S) { return !p1(S); }
  function notP0(t, S) { return !p0(S); }

  /* =========================== SEATS: frames that turn a sitting figure onto its back (dossier 5.2) ===========================
     A sitting figure rotated +90°: torso horizontal with the head to the LEFT (dorsal), thighs up, shins to the right. */
  var ORDER = ['CDR', 'PLT', 'MS2', 'MS1', 'MS3', 'PS1', 'PS2'];
  var CREW = {
    CDR: { name: 'Col. Ray Dalton', role: 'Commander', seed: 11, o: {}, note: 'Front left seat. Runs the checklist with the pilot and will fly the landing in 16 days.' },
    PLT: { name: 'Lt Cdr Ana Whitfield', role: 'Pilot', seed: 12, o: { hairStyle: 'bun' }, note: 'Front right seat. Watches the engines and the hydraulics on the way up.' },
    MS1: { name: 'Dr Lena Park', role: 'Mission specialist 1', seed: 13, o: { hairStyle: 'bun' }, note: 'Behind the commander. Keeps the ascent checklist and calls out the times.' },
    MS2: { name: 'Dr Sam Okafor', role: 'Mission specialist 2, flight engineer', seed: 14, o: {}, note: 'Centre seat on the flight deck: can see every panel and back up both pilots.' },
    MS3: { name: 'Dr Elena Ruiz', role: 'Mission specialist 3, payload commander', seed: 15, o: { hairStyle: 'ponytail' }, note: 'Middeck. Will be first into the laboratory when the doors are open.' },
    PS1: { name: 'Dr Hiro Tanaka', role: 'Payload specialist', seed: 16, o: {}, note: 'Middeck. A physiologist: the experiments are on the crew themselves.' },
    PS2: { name: 'Dr Marie Lefèvre', role: 'Payload specialist', seed: 17, o: { hairStyle: 'short' }, note: 'Middeck. Her first flight. The seats face the sky, so she sees only lockers.' }
  };
  X.seatFrame = {};
  ORDER.forEach(function (k) {
    var s = X.SEATS[k], o = s[2] * 0.15, hx = s[0] + o, hy = s[1] + o;
    X.seatFrame[k] = S.frame(function () { return [hx, hy, PI / 2]; }, { parent: X.veh });
  });
  var SEAT_AT = [0.08, -0.47];
  // strapped in for the terminal count (P2): shown only while the launch runs (the boarding story owns P1)
  ORDER.forEach(function (k, i) {
    var c = CREW[k];
    S.person({ name: c.name, role: c.role, costume: CS.seatSuit(c.seed, c.o), frame: X.seatFrame[k], at: SEAT_AT, facing: 1, z: 52 - X.SEATS[k][2],
      pose: function (t, S) { var p = X.ph(S); return { pose: p.T != null && p.T > -12 ? 'sit+lever' : 'sit+read', facing: 1 }; },
      note: function (t, S) { var p = X.ph(S); if (p.T == null) return 'Strapped in: two hours on her back before the count resumes.'.replace('her', i % 2 ? 'her' : 'his'); if (p.T < 0) return 'Visor down. Listening to the count on the intercom.'; if (p.T < 8) return 'Liftoff: 3 g of shaking, mostly from the boosters.'; return 'On the way to orbit, 8½ minutes.'; },
      hidden: function (t, S) { return !aboard(S); } });
  });

  /* =========================== S1 — SEVEN GO ABOARD (loop 480 s, starts well into the routine) ===========================
     Van up the ramp, crew to the tower lift (two trips), along the access arm, the White Room (beyond the hatch), then one by one
     through the hatch and into the seats. The lift car is a story-driven frame (lifts proper only carry wanderers). */
  var S1P = 480, S1OFF = 196;
  X.s1 = function (S) { return X.ph(S).p1 ? (S.t + S1OFF) % S1P : -1; };
  var LIFT_KEYS = [[0, 0], [45, 0], [75, F7, 'inOut'], [78, F7], [106, 0, 'inOut'], [108, 0], [138, F7, 'inOut'], [141, F7], [170, 0, 'inOut']];
  X.liftA = S.frame(function (t, S) { var s = X.s1(S); return [LIFTX, s < 0 ? 0 : XS.seq(s, LIFT_KEYS), 0]; }, { bbox: [30.8, -0.5, 32.7, 48] });
  S.mid({ z: 44, name: 'crew lift car', bbox: [30.8, -0.5, 32.7, 48] }, function (g) {
    var s = X.s1(S), y = s < 0 ? 0 : XS.seq(s, LIFT_KEYS), dr = (s > 42 && s < 46) || (s > 104 && s < 110) || (s > 74 && s < 79) || (s > 137 && s < 142) ? 1 : 0;
    K.liftCar(g, LIFTX, y, 1.4, 2.2, { style: 'cage', color: C.red, door: dr, top: 76.5 });
  });
  // Astrovan (a silver motorhome) with a lead car and a chase car (S4)
  var VAN = [[0, -352], [20, -60, 'linear'], [28, 19, 'out'], [62, 19], [70, -60, 'in'], [92, -352, 'linear']];
  function roadY(x) { return x < -316 ? -12.8 : x < -60 ? -12.8 + 0.05 * (x + 316) : 0; }
  function vanX(S) { var s = X.s1(S); return s < 0 ? -400 : XS.seq(s, VAN); }
  function carX(S, k) { var s = X.s1(S), x = vanX(S); if (s < 0) return -400; var park = k > 0 ? 39.5 : 9.5; var d = k * 11; return s >= 20 && s < 66 ? Math.min(park, x + d) + (k > 0 ? 0 : 0) : x + d; }
  X.drawVan = function (g, x, y, rot, col) {
    g.push().translate(x, y).rotate(rot || 0);
    g.rrect(-4.1, 0.45, 8.2, 2.75, 0.5, { fill: col || '#dfe3e6', stroke: INK, lw: 'obj' }); g.shade(-4.1, 0.45, 8.2, 0.6, 0.18); g.light(-3.8, 2.6, 7.4, 0.4, 0.4);
    g.rect(-3.6, 2.0, 1.4, 0.7, { fill: '#5c7d9c', stroke: INK, lw: 'hair' }); g.rect(-1.8, 2.0, 1.6, 0.7, { fill: '#5c7d9c', stroke: INK, lw: 'hair' }); g.rect(0.3, 2.0, 1.6, 0.7, { fill: '#5c7d9c', stroke: INK, lw: 'hair' });
    g.poly([3.0, 2.8, 4.0, 2.2, 4.0, 1.6, 3.0, 1.6], { fill: '#5c7d9c', stroke: INK, lw: 'hair' }); g.rect(2.2, 0.6, 0.75, 2.0, { fill: 'none', stroke: INK, lw: 'fine' });
    g.line(-4.1, 1.5, 4.1, 1.5, { stroke: '#3f76b8', lw: 'fine' });
    g.circle(-2.6, 0.45, 0.45, { fill: '#2b2d33', stroke: INK, lw: 'fine' }); g.circle(2.7, 0.45, 0.45, { fill: '#2b2d33', stroke: INK, lw: 'fine' }); g.circle(-2.6, 0.45, 0.18, '#b9bec3'); g.circle(2.7, 0.45, 0.18, '#b9bec3');
    g.pop();
  };
  X.drawCar = function (g, x, y, rot, col, light) {
    g.push().translate(x, y).rotate(rot || 0);
    g.poly([-2.4, 0.35, 2.4, 0.35, 2.45, 0.85, 1.4, 0.95, 0.8, 1.42, -1.1, 1.42, -1.7, 0.95, -2.4, 0.9], { fill: col || '#f1efe8', stroke: INK, lw: 'obj' });
    g.poly([0.7, 1.35, 1.25, 0.95, -0.2, 0.95, -0.2, 1.35], { fill: '#5c7d9c' }); g.poly([-0.35, 1.35, -0.35, 0.95, -1.55, 0.95, -1.05, 1.35], { fill: '#5c7d9c' });
    g.circle(-1.5, 0.35, 0.33, { fill: '#2b2d33', stroke: INK, lw: 'fine' }); g.circle(1.5, 0.35, 0.33, { fill: '#2b2d33', stroke: INK, lw: 'fine' });
    if (light) { g.rect(-0.5, 1.42, 0.5, 0.12, { fill: g.t % 0.6 < 0.3 ? '#e04030' : '#3060d0' }); }
    g.pop();
  };
  S.mid({ z: 8, name: 'astrovan and escort', bbox: false }, function (g) {
    var s = X.s1(S); if (s < 0 || s > 93) return;
    var x = vanX(S), k, cx;
    if (x > -345) X.drawVan(g, x, roadY(x), x < -60 ? 0.05 : 0);
    for (k = -1; k <= 1; k += 2) { cx = carX(S, k); if (cx > -345 && cx < 60) X.drawCar(g, cx, roadY(cx), cx < -60 ? 0.05 : 0, '#f1efe8', true); }
  });

  var s1Actors = {}, ORD = ORDER;
  ORD.forEach(function (k) { var c = CREW[k]; s1Actors[k] = { name: c.name, role: c.role, costume: CS.walkSuit(c.seed, c.o), carry: 'briefcase', carryColor: '#9aa3ad', z: 53 }; s1Actors[k + 'in'] = { name: c.name, role: c.role, costume: CS.seatSuit(c.seed, c.o), z: 52 - X.SEATS[k][2] }; });
  S.story({
    name: 'Seven go aboard', actors: s1Actors, loop: S1P, idleHidden: true,
    clock: function (t, S) { var s = X.s1(S); return s < 0 ? null : s; },
    script: function (a) {
      ORD.forEach(function (k, i) {
        var A = a[k], grpA = i < 3, j = grpA ? i : i - 3, off = grpA ? [-0.42, 0.02, 0.44][j] : [-0.5, -0.17, 0.17, 0.5][j];
        var H = 168 + i * 42, Q = 10.9 + i * 0.95, ride0 = grpA ? 45 : 108, ride1 = grpA ? 75 : 138;
        A.at(20.6, 0, 1).hide(28 + i * 1.5).note('Out of the van, carrying a portable air-conditioner for the suit')
          .walkTo(grpA ? 27.6 + j * 0.6 : 22.8 + j * 0.75, 0, { speed: 1.0 })
          .pose(i % 3 === 0 ? 'pointUp' : 'stand', 3, { facing: -1, note: 'Looking up at the stack: frost, vapour, the tank creaking as it cools' })
          .walkTo(grpA ? 29.4 + j * 0.5 : 28.0 + j * 0.55, 0, { speed: 1.0 }).until(ride0 - 3, i % 2 ? 'talk' : 'listen', { note: grpA ? 'Waiting for the lift' : 'Waiting for the second lift' })
          .walkTo(LIFTX + off, 0, { speed: 1 }).attach(X.liftA, off, 0).until(ride1, 'stand', { note: 'Riding 45 m up to the 147-foot level' })
          .attach(null, LIFTX + off, F7).note('Along the access arm to the White Room').walkTo([[25.1, F7], [23.6, F7], [Q, F7]], { speed: 1.2 })
          .face(-1);
        for (var jq = 0; jq < i; jq++) A.until(168 + jq * 42 - 12, ['stand', 'talk', 'listen', 'stand'][(i + jq) % 4], { facing: -1, note: 'Queueing on the arm. Only one person fits in the White Room with the closeout crew.' })
          .walkTo(10.9 + (i - jq - 1) * 0.95, F7, { speed: 0.6, note: 'Shuffling one place up the queue' });
        A.until(H - 14, 'stand', { facing: -1, note: 'Next in: helmet on, gloves on' })
          .walkTo(8.3, F7, { speed: 1.0 }).hide(1);
        var B = a[k + 'in'], fd = i < 4, seatF = X.seatFrame[k];
        B.at(-7.95, 46.16, 1).hide(H).note('Crawling in through the side hatch, helmet on').walkTo(-7.25, 46.16, { gait: 'crawl', speed: 0.25 });
        if (fd) B.hide(2.5);
        B.attach(seatF, SEAT_AT[0], SEAT_AT[1]).pose('sit+reach', 22, { facing: 1, note: 'Lying back in the seat while a suit technician connects oxygen and comm and tightens five straps' })
          .pose('sit+lever', 3, { facing: 1, note: 'Comm check: "Loud and clear."' }).until(S1P - 0.5, 'sit+read', { facing: 1, note: 'Strapped in. Checklist on the knee board; two and a half hours to wait.' });
      });
    }
  });

  /* =========================== S2 — CLOSEOUT CREW (7) =========================== */
  function boardIdx(s) { return Math.floor((s - 168) / 42); }           // which crew member is being strapped in now (0..6), else <0 or >6
  S.person({ name: 'Travis Kell', role: 'Closeout crew no. 1, the lead', costume: CS.closeout(31), at: [9.0, F7], facing: -1,
    pose: function (t, S) { var s = X.s1(S), b = boardIdx(s); return { pose: b >= 0 && b < 7 && (s - 168) % 42 < 8 ? 'reach' : 'stand', facing: -1 }; },
    note: 'At the hatch: guides each astronaut through, then will swing the 136 kg hatch shut and check it for leaks.', hidden: notP1 });
  S.person({ name: 'Rosa Delgado', role: 'Closeout crew no. 4, quality inspector', costume: CS.closeout(34), at: [10.0, F7], facing: -1, prop: 'clipboard',
    pose: function (t) { return XS.loop(t, 17) < 0.6 ? 'write' : 'inspect'; }, note: 'Ticks the White Room checklist: every strap, hose and switch has a line.', hidden: notP1 });
  S.person({ name: 'Dale Brummet', role: 'Closeout crew no. 2, suit technician', costume: CS.closeout(32), at: [-9.65, 44.56], facing: 1,
    pose: function (t, S) { var s = X.s1(S), b = boardIdx(s); return { pose: b >= 0 && b < 4 && (s - 168) % 42 > 3 && (s - 168) % 42 < 28 ? 'kneel+inspect' : 'stand', facing: 1 }; },
    note: 'Standing on the flight-deck aft bulkhead: connects each suit to oxygen and the intercom, then taps the helmet twice.', hidden: notP1 });
  S.person({ name: 'Wes Hamrick', role: 'Closeout crew no. 3, suit technician', costume: CS.closeout(33), at: [-7.55, 46.16], facing: 1,
    pose: function (t, S) { var s = X.s1(S), b = boardIdx(s); return { pose: b >= 4 && b < 7 && (s - 168) % 42 > 3 && (s - 168) % 42 < 28 ? 'kneel+inspect' : 'crouch+inspect', facing: 1 }; },
    note: 'On the airlock top in the middeck, the only flat place to kneel. Straps in the three middeck flyers.', hidden: notP1 });
  S.person({ name: 'Cdr Joan Pruitt', role: 'Astronaut support person (closeout no. 7)', costume: CS.asp(37), at: [-10.4, 44.56], facing: 1,
    pose: function (t) { var u = XS.loop(t, 23); return u < 0.5 ? 'reach' : u < 0.7 ? 'pointUp' : 'stand'; },
    note: 'An astronaut who is not flying: set more than 200 switches before the crew arrived and now helps them in.', hidden: notP1 });
  [[5, 'Lou Benning', 12.0, 35], [6, 'Marcus Teel', 16.0, 36]].forEach(function (q) {
    S.walker({ name: q[1], role: 'Closeout crew no. ' + q[0], costume: CS.closeout(q[3]), route: [[22.0, F7], [q[2], F7]], mode: 'pingpong', speed: 1.0, carry: 'bag', carryColor: '#3a4660',
      stops: [{ i: 0, dur: 6, pose: 'reach', note: 'Taking a helmet bag off the rack' }, { i: 1, dur: 5, pose: 'stand', note: 'Waiting for the next astronaut' }],
      note: 'Ferrying helmet bags and parachute harnesses along the arm.', hidden: notP1, z: 51 });
  });

  /* =========================== S3 — THE ICE TEAM (4 pairs rotate through 4 stations, 90 s each) =========================== */
  var STN = [
    { x: -22.5, y: DECK, w: 3.0, poses: ['inspect', 'pointUp', 'photo'], p2: ['write', 'pointUp'], prop: 'camera', note: 'MLP deck: an infrared scanner on a tripod tilted up at the tank, looking for cold spots' },
    { x: 25.6, y: FL[7], w: 2.5, poses: ['lookout', 'inspect'], p2: ['write', 'lookout'], prop: 'binoculars', note: 'Tower 167-ft level: binoculars on the intertank and the hydrogen vent plate' },
    { x: 25.6, y: FL[4], w: 2.5, poses: ['photo', 'inspect'], p2: ['pointUp', 'write'], prop: 'camera', note: 'Tower 107-ft level: photographing the booster joints and the feedline brackets' },
    { x: -46, y: 0, w: 5, poses: ['lookout', 'pointUp'], p2: ['write', 'inspect'], prop: 'binoculars', note: 'South apron: looking up the black tiles of the orbiter belly for ice' }
  ];
  var ICEN = [['Gene Corley', 'Ice team leader'], ['Patty Moss', 'Thermal-imaging operator'], ['Ray Ochoa', 'Ice team'], ['Debbie Sayer', 'Ice team photographer'],
              ['Ken Albee', 'Ice team'], ['Joyce Lim', 'Ice team'], ['Hal Stroud', 'Ice team'], ['Nora Fisk', 'Ice team, structures engineer']];
  [0, 1, 2, 3].forEach(function (pr) {
    var ac = {}; ac.a = { name: ICEN[pr * 2][0], role: ICEN[pr * 2][1], costume: CS.ice(41 + pr * 2) }; ac.b = { name: ICEN[pr * 2 + 1][0], role: ICEN[pr * 2 + 1][1], costume: CS.ice(42 + pr * 2) };
    S.story({
      name: 'Ice team pair ' + (pr + 1), actors: ac, loop: 360, idleHidden: true, clock: function (t, S) { return X.ph(S).p1 ? (t + pr * 17) % 360 : null; },
      script: function (a) {
        ['a', 'b'].forEach(function (m, mi) {
          var A = a[m]; A.at(STN[pr].x, STN[pr].y, 1);
          for (var k = 0; k < 4; k++) {
            var st = STN[(pr + k) % 4], x0 = st.x + mi * 0.9, ps = mi ? st.p2 : st.poses, j;
            A.teleport(x0, st.y).note(st.note).walkTo(x0 + st.w, st.y, { speed: 0.7, facing: 1 });
            for (j = 0; j < 4; j++) A.pose(ps[(j + mi) % ps.length], 18.5, { facing: st.x < 0 ? 1 : -1, prop: ps[(j + mi) % ps.length] === 'write' ? 'clipboard' : st.prop });
            A.walkTo(x0, st.y, { speed: 0.7 }).hide(90 * (k + 1) - A.time());
          }
        });
      }
    });
  });

  /* =========================== S4 — guards with the escort cars, helicopter racetrack =========================== */
  [[9.5, -1, 'Officer Kyle Brandt'], [8.0, 1, 'Officer Tanya Reeves'], [37.0, 1, 'Sgt Luis Ferro'], [42.1, -1, 'Officer Ben Hatch']].forEach(function (q, i) {
    S.person({ name: q[2], role: 'Security escort', costume: CS.guard(51 + i), at: [q[0] + (i < 2 ? -2.6 : 2.6) * 0, 0], facing: q[1], pose: i % 2 ? 'guard' : 'lookout', prop: i % 2 ? 'radio' : undefined,
      note: 'Facing outward while the crew is at the tower. The convoy will take them away if anything goes wrong.', z: 9,
      hidden: function (t, S) { var s = X.s1(S); return s < 29 || s > 61; } });
  });
  var HELI = 52;
  X.heliPos = function (t) {
    var u = XS.loop(t, HELI), x, y, f;
    if (u < 0.4) { x = lerp(-280, 380, u / 0.4); y = 119; f = 1; } else if (u < 0.5) { var a = (u - 0.4) / 0.1 * PI; x = 380 + 4 * sin(a); y = 123 - 4 * cos(a); f = a < PI / 2 ? 1 : -1; }
    else if (u < 0.9) { x = lerp(380, -280, (u - 0.5) / 0.4); y = 127; f = -1; } else { var b = (u - 0.9) / 0.1 * PI; x = -280 - 4 * sin(b); y = 123 + 4 * cos(b); f = b < PI / 2 ? -1 : 1; }
    return [x, y, f];
  };
  X.drawHeli = function (g, x, y, f, t) {
    g.push().translate(x, y).scale(f, 1);
    g.poly([-1.6, -0.6, 1.8, -0.6, 2.6, 0.2, 2.2, 1.0, -0.6, 1.1, -1.6, 0.5], { fill: '#5f6b45', stroke: INK, lw: 'obj' }); g.poly([1.0, 0.9, 2.15, 0.9, 2.5, 0.25, 1.2, 0.25], { fill: '#8fb2cc', stroke: INK, lw: 'hair' });
    g.poly([-1.6, 0.4, -7.4, 0.55, -7.4, 0.25, -1.6, -0.2], { fill: '#5f6b45', stroke: INK, lw: 'fine' }); g.poly([-7.4, 0.3, -7.9, 1.3, -7.2, 1.3, -6.9, 0.4], { fill: '#5f6b45', stroke: INK, lw: 'fine' });
    g.line(-1.2, -1.0, 2.0, -1.0, { stroke: INK, lw: 'fine' }); g.line(-0.7, -1.0, -0.7, -0.6, { stroke: INK, lw: 'hair' }); g.line(1.4, -1.0, 1.4, -0.6, { stroke: INK, lw: 'hair' });
    g.rect(0.0, 1.1, 0.25, 0.35, { fill: '#3a3f4f' }); var b = Math.abs(cos(t * 37)); g.line(0.12 - 5.5 * b, 1.48, 0.12 + 5.5 * b, 1.48, { stroke: INK, lw: 'fine' });
    g.circle(-7.55, 0.8, 0.7, { fill: 'none', stroke: '#59606c', lw: 'hair' });
    g.pop();
  };
  S.mid({ z: 30, name: 'security helicopter', bbox: false, minPx: 0.8 }, function (g, t) { if (S.actionRunning('launch') || S.actionRunning('orbit')) return; var p = X.heliPos(t); X.drawHeli(g, p[0], p[1], p[2], t); });

  /* =========================== G6 gate guards; G4 rescue standby at the slidewire bunker (S11) =========================== */
  function gx(S) { var k = X.gateShut ? X.gateShut(S) : 0, a = X.ph(S).a; if (k > 0 && k < 1) return -313.5 + 7.6 * Math.sin(k * PI / 2); if (S.actionRunning('launch') && a >= 13 && a < 19) return lerp(-305.9, -314.5, (a - 13) / 6); return -314.5; }
  [[-317.2, 1, 'guard'], [-319.5, -1, 'talk'], [-314.5, 1, 'lookout'], [-321.4, -1, 'drink']].forEach(function (q, i) {
    S.person({ role: 'Gate guard', costume: CS.guard(61 + i), facing: q[1],
      at: i !== 2 ? [q[0], -12.8] : function (t, S) { var x = gx(S); return [x, X.groundY(x)]; },
      pose: i !== 2 ? q[2] : function (t, S) { var k = X.gateShut ? X.gateShut(S) : 0, a = X.ph(S).a; if (k > 0 && k < 1) return { pose: 'push', u: k * 7, facing: a > 50 ? 1 : -1 }; if (a >= 13 && a < 19) return { pose: 'walk', u: a * 1.3, facing: -1 }; return { pose: q[2], u: 0, facing: q[1] }; }, note: i ? 'Pad gate: nobody without a badge and a reason gets past during the count.' : 'Checking the badge list for the closeout crew.' });
  });
  var RES = [[389.8, 'prox', 'inspect', 1, 'Checking the air bottle on a breathing set'], [391.0, 'prox', 'talk', -1, 'Talking through the egress drill'], [383.6, 'prox', 'sitGround', 1, 'Sitting on the carrier ramp'],
             [401.0, 'prox', 'stand', -1, 'Watching the baskets on the tower'], [402.6, 'prox', 'lookout', -1, 'Binoculars on the 147-foot level'], [404.2, 'prox', 'drink', 1, 'Water: it is hot in an aluminised suit'],
             [410.9, 'prox', 'lean', -1, 'Leaning on the bunker wall'], [392.3, 'prox', 'listen', 1, 'Listening to the countdown net'], [405.6, 'medic', 'sit', 1, 'In the shade of the bunker door'],
             [408.0, 'medic', 'sit+read', -1, 'Reading, in the shade of the bunker door'], [387.0, 'olive', 'turn', 1, 'Carrier driver: checking the track tension'], [381.4, 'olive', 'stand', -1, 'Carrier crew']];
  RES.forEach(function (q, i) {
    var co = CS[q[1]](71 + i);
    S.person({ role: q[1] === 'prox' ? 'Fire-rescue (silver proximity suit)' : q[1] === 'medic' ? 'Flight surgeon’s medic' : 'Armoured-carrier crew', costume: co, at: [q[0], -12.8], facing: q[3], pose: q[2],
      prop: q[2] === 'lookout' ? 'binoculars' : q[2] === 'drink' ? 'bottle' : undefined, note: q[4] + '. If the crew ever rode the slidewires down, these people would be the first to reach them.' });
  });

  /* =========================== S15 — LAST MAN OFF (launch a 0..9) =========================== */
  S.story({
    name: 'Last man off', loop: false, idleHidden: true, clock: function (t, S) { var p = X.ph(S); return p.run && p.a < 12 ? p.a : null; },
    actors: { pl: { name: 'Buck Harlan', role: 'Pad leader', costume: CO.technician(81, { top: '#f4f3ee', bottom: '#3a4660', hat: 'hardhat', hatColor: '#f4f3ee' }), prop: 'radio' } },
    script: function (a) { a.pl.at(12.0, DECK, 1).note('Walking the deck one last time: is anyone, or anything, left behind?').walkTo(20.2, DECK, { speed: 1.6 }).pose('pointUp', 1.5, { facing: -1, note: 'One look back up at the vehicle' }).walkTo(20.4, DECK, { speed: 1.4 }).hide(0.1).teleport(25.6, DECK).walkTo(31.2, DECK, { speed: 1.6, note: 'To the lift: the last person off the pad' }).hide(5); }
  });

  /* =========================== P0 — THE DAY BEFORE (action "rss"): the pad is crowded =========================== */
  var crowdR = XS.rand(902), n0 = 0;
  function crowd(x, y, co, pose, facing, note, role, hid) {
    n0++; S.person({ role: role, costume: co, at: [x, y], facing: facing || (crowdR() < 0.5 ? -1 : 1), pose: pose, note: note, hidden: hid || notP0, minPx: 2 });
  }
  function crowdW(x0, x1, y, co, note, role, stopPose, speed, hid) {
    n0++; S.walker({ role: role, costume: co, route: [[x0, y], [x1, y]], mode: 'pingpong', speed: speed || 1.0, note: note, minPx: 2, hidden: hid || notP0,
      stops: [{ i: 0, dur: 4 + crowdR() * 5, pose: stopPose[0], note: note }, { i: 1, dur: 4 + crowdR() * 5, pose: stopPose[1] || stopPose[0], note: note }] });
  }
  var WORK = ['inspect', 'turn', 'reach', 'crouch+inspect', 'write', 'talk', 'hammer', 'kneel+hammer', 'lever', 'pointUp', 'listen', 'carryStand'];
  // G10 MLP deck crew (20)
  for (var i = 0; i < 20; i++) {
    var side = i < 9, x = side ? -25.4 + i * 1.2 : 10.6 + (i - 9) * 0.85;
    if (i % 3 === 2) { crowdW(x - 1.5, x + 2.5, DECK, CS.tech(100 + i), ['Carrying a torque wrench to the next post', 'Walking the deck with a cable reel', 'Fetching a drum of fittings'][i % 3], 'MLP deck technician', ['turn', 'crouch+inspect'], 0.9); continue; }
    crowd(x, DECK, CS.tech(100 + i), i % 7 === 3 ? 'sweep' : i % 5 === 1 ? 'mop' : WORK[i % WORK.length], 0, ['Folding back the deck handrails', 'Checking the hold-down post cabling', 'Stowing a service platform', 'Hosing down the deck', 'Torque-checking a bolt'][i % 5], 'MLP deck technician');
  }
  // G11 MLP interior (18): upper (A) level y 10.5 and lower (B) level y 6.83
  [[-25.2, 10.5], [-23.4, 10.5], [-20.6, 10.5], [-17.5, 10.5], [-15.6, 10.5], [-24.6, 6.83], [-21.4, 6.83], [-18.0, 6.83], [-2.9, 10.5], [-0.6, 10.5], [1.6, 10.5], [-2.0, 6.83], [1.0, 6.83],
   [11.2, 10.5], [13.8, 10.5], [16.3, 10.5], [12.5, 6.83], [17.6, 6.83]].forEach(function (q, k) {
    crowd(q[0], q[1], CS.tech(130 + k, k % 4 ? undefined : '#f4f3ee'), ['inspect', 'turn', 'write', 'sit+drink', 'lever', 'reach', 'listen'][k % 7], 0, ['Lining up valves for tanking', 'Reading the pressure gauges', 'Torque-striping fittings', 'Coffee at the desk in room 1A', 'At the racks with a headset'][k % 5], 'MLP technician');
  });
  // G13 FSS crews (24, two per floor) + G18 painters at floor 3 and G20 biologists
  FL.forEach(function (fy, k) {
    if (k === 2) return;                                   // floor 3 belongs to the painters
    crowd(25.6 + (k * 1.7) % 4, fy, CS.tech(160 + k), ['turn', 'inspect', 'reach', 'lever'][k % 4], -1, ['Coiling an umbilical hose', 'At a gas service panel', 'Relamping a floodlight', 'Checking a hose reel'][k % 4], 'Tower crew');
    if (k % 2) crowdW(24.6, 30.4, fy, CS.tech(180 + k), 'Walking the level with a checklist', 'Tower crew', ['write', 'inspect'], 0.8);
    else crowd(29.2 + (k * 0.9) % 2, fy, CS.tech(180 + k), ['talk', 'write', 'listen', 'inspect'][k % 4], 1, 'Walking down the level with a checklist', 'Tower crew');
  });
  /* S14 — painters: chip, wire-brush, prime red, paint grey along a beam of the floor-3 level; the stripes grow as they go */
  function paintU(S) { return S.actionRunning('rss') ? clamp((S.actionTime('rss') - 3) / 48, 0, 1) : 0; }
  var PCO = function (k) { return CO.construction(200 + k, { top: '#eeece6', bottom: '#eeece6', garment: 'overalls', garmentColor: '#eeece6', hatColor: '#eeece6' }); };
  [['hammer', 'Chipping old paint off with a scaling hammer', 0], ['scrub', 'Wire-brushing the bare steel to a shine', 1.1], ['reach', 'Brushing on red primer', 2.2], ['reach', 'Top-coating in grey: the sea is 800 m away and salt eats steel', 3.3]].forEach(function (q, k) {
    n0++; S.person({ role: 'Painter', costume: PCO(k), facing: -1, minPx: 2, hidden: notP0, note: q[1], prop: k > 1 ? 'broom' : undefined,
      at: function (t, S) { return [lerp(27.8, 24.0, paintU(S)) + q[2], FL[2]]; },
      pose: function (t, S) { var u = XS.loop(t + k * 3, 7); return { pose: u < 0.8 ? q[0] : 'walk', u: t * 0.3, prop: k > 1 ? 'broom' : undefined }; } });
  });
  crowd(30.6, FL[2], PCO(4), 'sitGround+eat', -1, 'Lunch, legs dangling over the edge: a sandwich 20 m above the deck', 'Painter');
  S.mid({ z: 45, name: 'painters: fresh paint', bbox: [24, FL[2] + 2, 37, FL[2] + 3], minPx: 4 }, function (g) {
    if (!p0(S)) return; var x = lerp(27.8, 24.0, paintU(S)) - 0.3, y = FL[2] + 0.93, xe = 31.6;
    g.rect(x + 3.6, y, xe - x - 3.6, 0.14, { fill: '#9aa3ad' }); g.rect(x + 2.4, y, 1.2, 0.14, { fill: '#b8452e' }); g.rect(x + 1.1, y, 1.3, 0.14, { fill: '#d7dbe0' }); g.rect(x, y, 1.1, 0.14, { fill: '#a0704a' });
    if (g.px > 20) for (var i = 0; i < 6; i++) g.circle(x + 3.5 + i * 0.4, FL[2] + 0.04, 0.04, '#9aa3ad');      // spatter on the grating
  });
  crowd(26.4, FL[9], CO.tourist(210, { top: '#c9b98a', bottom: '#8a7a62', hat: 'sunhat', hatColor: '#c9b98a' }), 'lookout', -1, 'Wildlife biologist: eyeing the osprey nest and the plastic owls', 'Wildlife biologist');
  crowd(27.5, FL[9], CO.tourist(211, { top: '#c9b98a', bottom: '#8a7a62', hat: 'cap', hatColor: '#6b7a3a' }), 'write', -1, 'Counting woodpecker holes. In 1995 two birds pecked 200 of them in the tank foam.', 'Biologist’s assistant');
  // G14 clean-room technicians in the Payload Changeout Room (only while the RSS is mated)
  [22, 29, 36, 43, 50].forEach(function (py, k) {
    [0, 1, 2, 3].forEach(function (j) { if (k === 4 && j > 1) return; crowd(-24.0 + j * 2.6 + (k % 2) * 0.8, py, CS.bunny(220 + k * 4 + j), ['inspect', 'reach', 'write', 'crouch+inspect'][(j + k) % 4], 1, ['Wiping down a door seal', 'Checking the payload bay through the doors', 'Logging particle counts', 'Inspecting a cable run'][(j + k) % 4], 'Clean-room technician', function (t, S) { return !pcr(S); }); });
  });
  // G16 trench and pad inspectors (10), G17 engineers (14)
  for (i = 0; i < 10; i++) { var tx0 = -64 + i * 4.3 + (i > 6 ? 70 : 0); if (i % 2) crowdW(tx0, tx0 + 7, -12.8, CS.hivis(240 + i), 'Walking the flame trench looking for loose fire-brick, tapping the wall with a hammer', 'Trench inspector', ['hammer', 'crouch+inspect'], 0.6); else crowd(tx0, -12.8, CS.hivis(240 + i), i % 4 ? 'inspect' : 'pointUp', 0, 'Walking the flame trench looking for loose fire-brick', 'Trench inspector'); }
  for (i = 0; i < 14; i++) if (i > 3 && i % 3 === 1) crowdW(i < 7 ? -58 + i * 3.5 : 38 + (i - 7) * 2.8, (i < 7 ? -58 + i * 3.5 : 38 + (i - 7) * 2.8) + (i < 7 ? 9 : 5), 0, CS.tech(260 + i, '#f4f3ee'), 'Quality inspection: walking the pad with a punch list', 'Engineer', ['write', 'pointUp'], 1.1); else crowd(i < 7 ? -58 + i * 3.5 : 38 + (i - 7) * 2.8, 0, CS.tech(260 + i, '#f4f3ee'), ['pointUp', 'write', 'talk', 'photo', 'inspect', 'listen', 'pointUp'][i % 7], i < 7 ? 1 : -1, i < 3 ? 'Three engineers pointing up at a foam repair on the tank' : 'Quality inspection, in pairs, everywhere', 'Engineer');
  // G19 remote-camera photographers at the perimeter
  [[-306, 1], [-303.5, -1], [-300, 1], [97, 1], [99.5, -1], [102, 1]].forEach(function (q, k) { crowd(q[0], X.groundY(q[0]), CO.tourist(280 + k, { pack: 'pack' }), k % 2 ? 'photo' : 'crouch+inspect', q[1], 'Planting a remote camera with a sound trigger, wrapped in a plastic bag against the dew', 'Remote-camera photographer'); });
  X.p0Count = n0;

  /* =========================== S12 — AFTER THE FIRE (launch a 107..116) =========================== */
  function after(t, S) { var p = X.ph(S); return !(p.run && p.a > 106); }
  for (i = 0; i < 20; i++) {
    var ax = i < 4 ? -22 + i * 1.4 : i < 8 ? 11 + (i - 4) * 2 : i < 10 ? 26 + i : i < 12 ? -50 + i : -60 + i * 4;
    var ay = i < 8 ? DECK : i < 10 ? FL[2] : i < 12 ? -12.8 : 0;
    var pose = i < 4 ? 'sweep' : i < 8 ? (i === 6 ? 'photo' : 'crouch+inspect') : i < 10 ? 'inspect' : i < 12 ? 'crouch+inspect' : ['walk', 'pointUp', 'talk', 'inspect'][i % 4];
    S.person({ role: i < 4 ? 'Safing crew: sweeping debris into yellow bags' : i < 8 ? 'Damage assessment' : i < 10 ? 'Hypergol safing (SCAPE suit)' : 'Trench inspection', costume: i >= 8 && i < 10 ? CS.scape(300 + i) : CS.hivis(300 + i), at: [ax, ay], facing: i % 2 ? -1 : 1,
      pose: pose === 'walk' ? function (t) { return { pose: 'walk', u: t * 0.8 }; } : pose, note: 'After the launch: the pad is checked inch by inch before it is handed back.', hidden: after, minPx: 2 });
  }
  /* =========================== P0 extras: hypergol crew (S9), PTCR techs (G12), slidewire basket test (S11) =========================== */
  [[-16.2, 'turn'], [-15.3, 'reach'], [-14.4, 'crouch+inspect'], [-13.5, 'turn'], [-17.3, 'stand'], [-18.4, 'push']].forEach(function (q, k) {
    S.person({ role: k === 5 ? 'Hose tender (SCAPE suit)' : 'Hypergol technician (SCAPE suit)', costume: CS.scape(320 + k), at: [q[0], 22], facing: 1, pose: q[1], prop: k === 5 ? 'hose' : undefined,
      note: k === 5 ? 'Ready to hose down any whiff of brown oxidiser vapour.' : 'Disconnecting the fuel (yellow) and oxidiser (brown) hoses from the orbiter’s pod, in a sealed suit with its own air: the propellants are poisonous.',
      hidden: function (t, S) { return !pcr(S); } });
  });
  S.mid({ z: 46, name: 'hypergol barrier', bbox: [-19.5, 21.8, -12, 25.5], minPx: 5 }, function (g) { if (!pcr(S)) return; K.chain(g, [-19.3, 22.9], [-12.4, 22.9], { link: 0.08, sag: 0.15 }); K.sign(g, -18.9, 23.2, 1.6, 0.4, 'TOXIC VAPOR', { color: '#ecc53a', text: '#1c2233' }); K.pipe(g, [[-13.1, 23.0], [-12.4, 23.4], [-11.6, 23.4]], 0.1, { color: '#ecc53a' }); K.pipe(g, [[-13.1, 22.7], [-12.3, 22.9], [-11.6, 22.9]], 0.1, { color: '#8a5a32' }); });
  [[22.4, -10.6, 'inspect'], [26.0, -10.6, 'sit+type'], [31.5, -10.6, 'write'], [24.0, -6.6, 'reach'], [33.0, -6.6, 'talk'], [34.2, -6.6, 'listen']].forEach(function (q, k) {
    if (k === 0 || k === 3) { S.walker({ role: 'PTCR technician', costume: CO.office(340 + k, { hat: 'headset' }), route: [[q[0], q[1]], [q[0] + 18, q[1]]], mode: 'pingpong', speed: 0.8, prop: 'clipboard', hidden: notP0, z: 30,
      stops: [{ i: 0, dur: 6, pose: 'inspect', note: 'Reading a patch panel' }, { i: 1, dur: 7, pose: 'reach', note: 'Swapping a circuit card in a rack' }], note: 'Checking the signal paths between the firing room and the vehicle. Nobody is down here on launch day.' }); return; }
    S.person({ role: 'PTCR technician', costume: CO.office(340 + k, { hat: k % 3 ? 'none' : 'headset' }), at: [q[0], q[1]], facing: k % 2 ? -1 : 1, pose: q[2], note: 'Checking the signal paths between the firing room and the vehicle. Nobody is down here on launch day.', hidden: notP0, z: 30 });
  });
  var WIRE = K.catenary([36.1, 46.3], [402, -9.5], 9, 60);
  function basketU(S) { if (!S.actionRunning('rss')) return -1; var r = S.actionTime('rss'); return r < 14 ? -1 : r < 40 ? XS.ease(clamp((r - 14) / 26, 0, 1), 'inOut') : r < 52 ? 1 : -1; }
  S.mid({ z: 47, name: 'slidewire test basket', bbox: [35, -12.8, 404, 47] }, function (g) {
    var u = basketU(S); if (u < 0) return; var n = WIRE.length - 1, f = u * n, i = Math.min(n - 1, Math.floor(f)), k = f - i, x = lerp(WIRE[i][0], WIRE[i + 1][0], k), y = lerp(WIRE[i][1], WIRE[i + 1][1], k);
    g.line(x, y, x, y - 0.8, { stroke: '#4b5160', lw: 'fine' }); g.rect(x - 0.75, y - 2.0, 1.5, 1.2, { fill: '#c4533a', alpha: 0.85, stroke: INK, lw: 'fine' });
    if (g.px > 10) { g.rect(x - 0.6, y - 1.95, 0.35, 0.5, '#c9b98a'); g.rect(x - 0.15, y - 1.95, 0.35, 0.5, '#c9b98a'); g.rect(x + 0.3, y - 1.95, 0.35, 0.5, '#c9b98a'); }
  });
  [[396.0, 'Timing the run'], [397.4, 'Ready on the winch truck']].forEach(function (q, k) {
    S.person({ role: 'Slidewire test crew', costume: CS.tech(350 + k), at: [q[0], -12.8], facing: -1, pose: k ? 'lever' : 'lookout', prop: k ? undefined : 'binoculars', note: 'Test run: three sandbag dummies ride a basket 366 m into the net. ' + q[1] + '.', hidden: notP0 });
  });

  /* =========================== S6 — the flicker and the plastic owl =========================== */
  S.mid({ z: 47, name: 'flicker', bbox: [-70, 50, 30, 96], minPx: 5 }, function (g, t) {
    var r = S.actionRunning('rss') ? S.actionTime('rss') : -1, x, y, peck = 0;
    if (r > 14 && r < 50) { var u = r - 14; x = -4.32; y = 54.6 + (u > 18 ? 1 : 0); if (u > 30) { x = lerp(-4.32, -40, (u - 30) / 6); y = 54.6 + 1 + (u - 30) * 2; } peck = u < 30 && (u * 3) % 2 < 0.6 ? 1 : 0;
      if (u < 30 && peck) g.circle(x - 0.25, y + 0.05, 0.08 + 0.04 * sin(t * 30), { fill: '#d9a05a', alpha: 0.8 }); }
    else { x = -60; y = X.wireY2(-60); }
    g.push().translate(x, y).scale(-1, 1); g.ellipse(0, 0.12, 0.09, 0.15, { fill: '#a8835a', stroke: INK, lw: 'hair' }, 0.3); g.circle(0.04, 0.3, 0.06, '#a8835a'); g.line(0.08, 0.3 - peck * 0.04, 0.17, 0.28 - peck * 0.06, { stroke: '#3a3f4f', lw: 'fine' }); g.rect(0.0, 0.28, 0.06, 0.02, '#c4533a'); g.pop();
  });
  var catL = K.catenary([-305, -12.8], [30, 105.8], 7, 40);
  X.wireY2 = function (x) { for (var i = 1; i < catL.length; i++) if (catL[i][0] >= x) { var a = catL[i - 1], b = catL[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 0; };
  S.back({ z: -35, name: 'plastic owl + osprey nest', bbox: [23, 32, 37.5, 58], minPx: 6 }, function (g) {
    g.ellipse(23.7, 57.45, 0.13, 0.22, { fill: '#7a6a52', stroke: INK, lw: 'hair' }); g.circle(23.7, 57.72, 0.1, { fill: '#7a6a52', stroke: INK, lw: 'hair' }); g.circle(23.66, 57.74, 0.03, '#ecc53a'); g.circle(23.75, 57.74, 0.03, '#ecc53a');
    var r = XS.rand(9), i; for (i = 0; i < 14; i++) { var a = r.range(-0.5, 0.5); g.line(36.0 + r.range(0, 0.6), 32.9 + r.range(0, 0.35), 36.0 + r.range(0.4, 1.3), 32.9 + r.range(0, 0.4) + a * 0.2, { stroke: '#6b5d4a', lw: 'fine' }); }
  });
  /* =========================== vehicles leaving (A1 a 0..10) and the safing convoy arriving (a 106..120) =========================== */
  X.drawTruck = function (g, x, y, rot, col) {
    g.push().translate(x, y).rotate(rot || 0);
    g.rrect(-3.6, 0.55, 5.0, 2.0, 0.9, { fill: col || '#d9d6c8', stroke: INK, lw: 'obj' }); g.rect(1.5, 0.55, 2.1, 2.3, { fill: '#f1efe8', stroke: INK, lw: 'obj' }); g.rect(2.3, 1.8, 1.1, 0.8, { fill: '#5c7d9c' });
    [-2.6, -1.4, 2.6].forEach(function (wx) { g.circle(wx, 0.5, 0.5, { fill: '#2b2d33', stroke: INK, lw: 'fine' }); g.circle(wx, 0.5, 0.2, '#b9bec3'); });
    g.pop();
  };
  S.mid({ z: 7, name: 'departing vans + safing convoy', bbox: false }, function (g) {
    var p = X.ph(S); if (!p.run) return; var a = p.a, k, x;
    if (a < 12) for (k = 0; k < 2; k++) { x = lerp(k ? -11.6 : -20.2, -360, clamp((a - 1 - k * 1.5) / 9, 0, 1) * clamp((a - 1 - k * 1.5) / 9, 0, 1)); if (x > -345) X.drawVan(g, x, roadY(x), x < -60 ? 0.05 : 0, '#f4f3ee'); }
    if (a > 106) for (k = 0; k < 4; k++) { x = -350 + (a - 106 - k * 1.6) * 17; if (x < -345) continue; x = Math.min(x, -64 - k * 10); var y = roadY(x), r = x < -60 ? 0.05 : 0; if (k === 0) X.drawTruck(g, x, y, r, '#c4533a'); else if (k === 3) X.drawCar(g, x, y, r, '#f1efe8', false); else X.drawVan(g, x, y, r, '#f4f3ee'); }
  });
});
/* S8 — lowered into the laboratory (P0, action rss): late loading of live specimens on the Module Vertical Access Kit.
   One technician on a winch line goes down through the airlock, the tunnel and its joggle into the upright Spacelab, where a
   second, on a temporary ladder platform, hands him three foam-lined boxes passed down the line. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, CO = XS.costume, INK = XS.INK, clamp = XS.clamp, lerp = XS.lerp;
  var PATH = [[-7.66, 46.0], [-7.66, 42.0], [-8.55, 40.6], [-8.55, 34.2]], PL = XS.pathLen(PATH), OUT = [0, 0];
  function r8(S) { return S.actionRunning('rss') ? S.actionTime('rss') : -1; }
  function on(S) { var r = r8(S); return r > 3 && r < 52; }
  function down(S) { var r = r8(S); return r < 3 ? 0 : r < 11 ? XS.smooth((r - 3) / 8) : r < 43 ? 1 : r < 51 ? 1 - XS.smooth((r - 43) / 8) : 0; }
  function hangAt(S) { XS.along(PATH, down(S) * PL, OUT); return [OUT[0], OUT[1] - 1.75]; }
  function boxK(S) { var r = r8(S) - 11; if (r < 0 || r >= 30) return null; var k = Math.floor(r / 10), u = r - k * 10; return { k: k, u: u }; }
  S.person({ name: 'Gail Ostrow', role: 'Payload technician on the vertical access kit', costume: CO.cleanroom(611), facing: 1, z: 56, minPx: 3,
    at: function (t, S) { return hangAt(S); }, hidden: function (t, S) { return !on(S); },
    pose: function (t, S) { var b = boxK(S); return { pose: b && b.u > 4 && b.u < 7 ? 'reach' : 'hang' }; },
    note: function (t, S) { var r = r8(S); return r < 11 ? 'Being winched head-up down the tunnel, 1 m wide, 9 m long' : r < 43 ? 'Taking the specimen boxes and sliding them into the life-science rack' : 'Winched back up to the middeck'; } });
  S.person({ name: 'Ken Ruehl', role: 'Payload technician inside Spacelab', costume: CO.cleanroom(612), at: [-7.0, 32.6], facing: -1, z: 56, minPx: 3,
    hidden: function (t, S) { var r = r8(S); return !(r > 3 && r < 47); },
    pose: function (t, S) { var b = boxK(S); return b && b.u > 6 ? 'reach' : 'inspect'; }, note: 'Already inside on a temporary ladder platform: guides each box into its slot.' });
  S.mid({ z: 55, name: 'S8 winch line, platform, boxes', bbox: [-10.6, 29.4, -6.5, 47], minPx: 4 }, function (g) {
    if (!on(S)) return; var h = hangAt(S), b = boxK(S);
    // the line runs from the winch on the airlock top, following the tunnel, to the harness
    var d = down(S) * PL, pts = [PATH[0]], acc = 0, i; for (i = 1; i < PATH.length; i++) { var sl = XS.dist(PATH[i - 1], PATH[i]); if (acc + sl >= d) break; acc += sl; pts.push(PATH[i]); } pts.push([h[0], h[1] + 1.75]);
    g.polyline(pts, { stroke: '#3a3f4f', lw: 'fine' });
    g.rect(-7.95, 46.0, 0.6, 0.35, { fill: '#c9b98a', stroke: INK, lw: 'hair' });                              // the winch
    g.rect(-7.6, 32.5, 1.0, 0.1, { fill: '#8d949b', stroke: INK, lw: 'hair' }); K.ladder(g, -6.85, 30.2, 32.6, { w: 0.36 });   // temporary platform and ladder
    if (b) { var u = b.u, bx, by; if (u < 4) { XS.along(PATH, PL * (u / 4) * 0.94, OUT); bx = OUT[0] + 0.25; by = OUT[1] - 0.3; } else if (u < 7) { bx = h[0] + 0.3; by = h[1] + 0.8; } else { bx = lerp(h[0] + 0.3, -9.9, (u - 7) / 3); by = lerp(h[1] + 0.8, 31.2 + b.k * 0.55, (u - 7) / 3); }
      g.rect(bx - 0.2, by - 0.15, 0.4, 0.3, { fill: '#3f76b8', stroke: INK, lw: 'hair' }); }
    var n = b ? b.k : (r8(S) >= 41 ? 3 : 0); for (i = 0; i < n; i++) g.rect(-10.1, 31.05 + i * 0.55, 0.4, 0.3, { fill: '#3f76b8', stroke: INK, lw: 'hair' });   // stowed in the rack
  });
});

/* ARM WALK-OFF (r4): when the crew access arm is swung, everyone standing on the arm or in the White Room walks back into
   the tower at 1.5 m/s first; the arm only starts to swing once the last of them is inside (S.state.armWait). Twins with
   the same costume take over from the story actors / closeout crew, starting exactly where each one stood. */
XS.part('shuttle', function (S) {
  var X = XS.sc_shuttle, F7 = X.FSS.floors[6], DOOR = 24.4, SP = 1.5, st0 = S.state, src = [], names = {};
  st0.armWalk = []; st0.armWait = 0;
  ['Col. Ray Dalton', 'Lt Cdr Ana Whitfield', 'Dr Lena Park', 'Dr Sam Okafor', 'Dr Elena Ruiz', 'Dr Hiro Tanaka', 'Dr Marie Lefèvre'].forEach(function (n) { names[n] = 1; });
  S.people.slice().forEach(function (p) { if (names[p.name] || /^Closeout crew/.test(p.role)) src.push(p); });
  function walkT(S) { return S.actionRunning('arm') ? S.actionTime('arm') : -1; }
  src.forEach(function (p, i) {
    function x0(S) { var w = S.state.armWalk[i]; return w == null ? null : w; }
    function at(S) { var a = walkT(S), x = x0(S); if (x == null || a < 0) return [DOOR, F7]; return [Math.min(DOOR, x + SP * a), F7]; }
    S.person({ name: p.name, role: p.role, costume: p.st.costume, z: 53, at: function (t, S) { return at(S); }, facing: 1,
      pose: function (t, S) { var a = walkT(S), x = x0(S); return { pose: 'walk', u: Math.max(0, a) * SP + (x || 0), facing: 1 }; },
      hidden: function (t, S) { var a = walkT(S), x = x0(S); return x == null || a < 0 || x + SP * a >= DOOR; },
      note: 'The arm is about to swing: off the arm and back into the tower first.' });
  });
  X.armWalkStart = function (S) {
    var w = [], wait = 0; src.forEach(function (p, i) { var ok = !p.st.hidden && Math.abs(p.wy - F7) < 0.6 && p.wx > 6 && p.wx < DOOR;
      w[i] = ok ? p.wx : null; if (ok) wait = Math.max(wait, (DOOR - p.wx) / SP); });
    S.state.armWalk = w; S.state.armWait = wait > 0 ? wait + 0.6 : 0;
  };
});
