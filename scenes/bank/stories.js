/* BANK part — stories (dossier §5.3). All train-linked stories run from B.trainTime so they stay phase-locked to the
   timetable even after an action re-phases it. S1 Amara (also action A4), S2 Drain commuter (x2), S6 latte,
   S7 busker's coins, S8 W&C stepping-back drivers, S10 sewer flushers, S14 late runner. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, INK = XS.INK, Cs = XS.costume, T = B.TLOOP;
  var WC = B.WC, CEN = B.CEN, NOR = B.NOR, DLR = B.DLR, H = B.HALL, E = B.ESC;
  var dayClock = function (t, S) { return S.state.night > 0.5 ? null : t; };
  function tclock(off, per) { per = per || T; return function (t, S) { if (S.state.night > 0.5) return null; return ((B.trainTime(S) - off) % per + per) % per; }; }

  /* ---------- S1 Amara: DLR -> Central by the 2022 link (period 240, starts as the DLR doors open) ---------- */
  var amClock = tclock(42), win = [];
  var st1 = S.story({ name: 'Amara', clock: amClock, idleHidden: true, loop: 240,
    actors: { am: { name: 'Amara Osei', role: 'Commuter (DLR → Central)', costume: Cs.commuter(7001, { top: '#2f8f8a', garment: 'longcoat', garmentColor: '#2f8f8a', pack: 'pack', packColor: '#f2c230' }), prop: 'cup',
      hidden: function (t, S) { var s = amClock(t, S); if (s == null) return true; for (var i = 0; i < win.length; i++) if (s >= win[i][0] && s < win[i][1]) return true; return false; } },
      amF: { name: 'Amara Osei', role: 'Commuter (DLR → Central)', note: 'On the concourse beyond the new platform (far layer)', costume: Cs.commuter(7001, { top: '#2f8f8a', garment: 'longcoat', garmentColor: '#2f8f8a', pack: 'pack', packColor: '#f2c230' }), prop: 'cup', z: 21, scale: 0.94 } },
    script: function (a) {
      var am = a.am, e = E.ND, P = function (u) { return [e.bot[0] + (e.top[0] - e.bot[0]) * u, e.bot[1] + (e.top[1] - e.bot[1]) * u]; }, t0;
      am.at(150, DLR.plat, -1).note('Off the DLR from Lewisham, flat white in hand').walkTo(128, DLR.plat).note('Through the cross-passage to the DLR concourse').walkTo(e.bot[0], e.bot[1]);
      am.note('Three escalators, 2022: straight up to the Northern line'); t0 = am.time(); am.walkTo(P(0.43)[0], P(0.43)[1], { speed: 2.3 }); win.push([t0, am.time()]);
      am.walkTo(P(0.76)[0], P(0.76)[1], { speed: 2.3 }); t0 = am.time(); am.walkTo(e.top[0], e.top[1], { speed: 2.3 }); win.push([t0, am.time()]);
      // the concourse (the old SB platform tunnel) is a FAR layer, drawn 0.5 m up and behind the near platform and its
      // trains: a far-layer double (amF, z 21) walks it while the main actor is hidden (the camera still follows her)
      var FY = NOR.plat + 0.5, tc0 = am.time();
      am.note('Along the old southbound platform, now a concourse; a glance at the Northern board').walkTo(e.top[0] - 0.4, FY, { speed: 1.4 }).walkTo(110, FY, { speed: 1.4 }).pose('read', 2, { note: '"1 MORDEN via Bank 2 min" — not her train' }).walkTo(B.LOBBY.x0 + 1, FY, { speed: 1.4 }).walkTo(B.LOBBY.x0, NOR.plat, { speed: 1.4 });
      var tc1 = am.time(); win.push([tc0, tc1 - 0.8]);
      a.amF.at(e.top[0], FY, -1).hide(tc0).walkTo(e.top[0] - 0.4, FY, { speed: 1.4 }).walkTo(110, FY, { speed: 1.4 }).pose('read', 2).walkTo(B.LOBBY.x0 + 1, FY, { speed: 1.4 }).hide(240 - tc1 + 1);
      am.note('95 m moving walkway, walking — and here the drawing folds 90°').walkTo(B.WALK.x0, B.WALK.fl, { speed: 2.2 }).walkTo(E.CL.bot[0], E.CL.bot[1]);
      am.note('Up between the two Central line platforms').walkTo(E.CL.top[0], E.CL.top[1], { speed: 1.2 }).walkTo(-68, CEN.plat).note('Through the cross-passage to the westbound platform').walkTo(-99.6, CEN.plat)
        .until(221, 'phone', { note: 'Waiting for the westbound: three and a half minutes from the DLR' }).walkTo(-100.3, CEN.plat, { speed: 0.6 }).hide(30);
    } });
  B.amara = st1.people[0]; B.amaraF = st1.people[1];

  /* ---------- S2 the Drain commuter (two clones, one per W&C arrival) ---------- */
  [10, 130].forEach(function (off, j) {
    S.story({ name: 'Drain commuter ' + j, clock: tclock(off), idleHidden: true, loop: 240,
      actors: { m: { name: j ? 'Rupert Hale' : 'Geoffrey Lam', role: 'Commuter from Waterloo', costume: Cs.office(7010 + j, { top: '#4a4e58', bottom: '#4a4e58' }), prop: 'book' } },
      script: function (a) {
        a.m.at(-200, WC.plat, 1).hide(3).note('Off the Drain: four minutes from Waterloo').walkTo(-181, WC.plat).note('Walking up the travolator on the left').walkTo(B.TRAV.top[0], B.TRAV.top[1], { speed: 1.45 })
          .walkTo(-35, H.fl).pose('reach', 2, { note: 'Touching out at the gates' }).walkTo(-24, H.fl).walkTo(-19, 0).note('Across the junction on the green light').walkTo(-6, 0).wait(1.5, 'stand').hide(60);
      } });
  });

  /* ---------- S6 the spilled latte (period 180) ---------- */
  var lat = S.story({ name: 'latte', loop: 180, clock: dayClock, idleHidden: true,
    actors: { w: { role: 'City worker', costume: B.commuter(7020), prop: 'cup' }, cl: { name: 'Gloria Mensah', role: 'Cleaner', costume: Cs.cleaner(7021, { top: '#2f8f8a' }), prop: 'mop' } },
    script: function (a) {
      a.w.at(48, B.WALK.fl, -1).note('Late, on the phone, latte in the other hand').walkTo(20.5, B.WALK.fl).pose('crouch', 1.5, { note: 'Drops the latte. Keeps walking.', prop: 'phone' }).prop('phone').walkTo(-22, B.WALK.fl, { speed: 1.5 }).hide(120);
      a.cl.at(75, B.WALK.fl, -1).until(24, 'lean', { note: 'On her break by the lobby' }).note('Radio call: "spill on the walkway landing"').walkTo(21.8, B.WALK.fl)
        .pose('crouch', 1.5, { note: 'Wet-floor cone first' }).pose('mop', 15, { note: 'Mopping up the latte' }).wait(30, 'stand', { note: 'Waiting for the floor to dry; people step round the cone' })
        .pose('crouch', 1.5, { note: 'Picking up the cone' }).walkTo(75, B.WALK.fl).until(180, 'lean');
    } });
  S.mid({ z: 44, name: 'latte splat + cone', bbox: [17, B.WALK.fl - 0.2, 25, B.WALK.fl + 1] }, function (g, t) {
    var s = ((t % 180) + 180) % 180;
    if (s > 22.5 && s < 82) { var k = s < 67 ? 1 : 1 - (s - 67) / 15; g.ellipse(20.2, B.WALK.fl + 0.015, 0.45 * (0.5 + 0.5 * Math.min(1, (s - 22.5) * 2)), 0.04, { fill: '#7a4a2a', alpha: 0.85 * k }); if (g.px > 25) g.rect(20.6, B.WALK.fl, 0.09, 0.13, { fill: '#fff', stroke: INK, lw: 'hair', alpha: k }); }
    if (s > 67 && s < 113.5) { g.poly([20.6, B.WALK.fl, 21.2, B.WALK.fl, 20.98, B.WALK.fl + 0.62, 20.82, B.WALK.fl + 0.62], { fill: C.yellow, stroke: INK, lw: 'fine' }); if (g.px > 30) g.text('!', 20.9, B.WALK.fl + 0.3, { size: 0.25, fill: INK, font: 'display', minPx: 4 }); }
  });

  /* ---------- S7 the violinist's coins (period 40) and the licence check (period 240) ---------- */
  var BX = 22, MY = B.MID.fl;
  S.story({ name: 'coin', loop: 40, clock: dayClock, idleHidden: true, actors: { p: { role: 'Passer-by', costume: B.commuter(7030) } },
    script: function (a) { a.p.at(-12, MY, 1).note('Changing lines').walkTo(23.2, MY).pose('reach', 1.4, { note: 'Tossing a pound coin into the violin case' }).walkTo(49, MY).hide(9); } });
  S.mid({ z: 52, name: 'coin arc', bbox: [20, MY, 25, MY + 2], minPx: 20 }, function (g, t) { var s = ((t % 40) + 40) % 40 - 27.9; if (s < 0 || s > 0.8) return; var u = s / 0.8; g.circle(23.4 - 1.0 * u, MY + 1.1 + 0.6 * Math.sin(u * Math.PI) - 0.9 * u, 0.04, { fill: '#e5c04a', stroke: INK, lw: 'hair' }); });
  S.story({ name: 'licence', loop: 240, clock: dayClock, idleHidden: true, actors: { s: { role: 'Station assistant', costume: B.staff(7031) } },
    script: function (a) { a.s.at(-14, MY, 1).hide(150).note('Checking the busking pitch booking').walkTo(20.6, MY).pose('read', 4, { prop: 'tablet', note: 'Pitch No. 2, 07:00–10:00: all in order' }).pose('talk', 2).walkTo(-14, MY).hide(40); } });
  S.fx({ z: 12, name: 'violin notes', bbox: [BX - 1, MY + 1, BX + 3, B.MID.ceil], minPx: 22 }, function (g, t) {
    var slow = S.actionRunning('pigeon') ? 0.4 : 1;
    for (var i = 0; i < 4; i++) { var u = XS.loop(t * slow, 3, i / 4); g.text(i % 2 ? '♪' : '♫', BX + 0.3 + 1.3 * u + 0.15 * Math.sin(u * 7 + i), MY + 1.85 + 0.6 * u, { size: 0.32, fill: '#2a3050', alpha: 1 - u, minPx: 4, font: 'text' }); }
  });

  /* ---------- S8 W&C stepping-back drivers: the arriving driver walks to the far end and takes the NEXT train ---------- */
  var west = WC.stop - B.STOCK.wc.len + 1.5;
  S.story({ name: 'W&C drivers', clock: tclock(10), idleHidden: true, loop: 240,
    actors: { d1: { name: 'Bev Harding', role: 'Train operator', costume: Cs.trainDriver(7040) }, d2: { name: 'Sunil Rao', role: 'Train operator', costume: Cs.trainDriver(7041) } },
    script: function (a) {
      a.d1.at(WC.stop - 1.2, WC.plat, -1).hide(2.5).note('Stepping back: leaving the east cab, walking to the far end').walkTo(west, WC.plat, { speed: 1.25 }).until(123, 'phone', { note: 'Waits for the next train in, then takes it out' }).hide(120);
      a.d2.at(west, WC.plat, 1).until(3, 'stand', { note: 'Boarding the west cab: this train leaves as soon as it is in' }).hide(119).teleport(WC.stop - 1.2, WC.plat).note('Stepping back: walking to the far end').walkTo(west, WC.plat, { speed: 1.25 }).until(240, 'phone');
    } });

  /* ---------- S10 sewer flushers in the King William Street egg sewer (period 400) + a rat ---------- */
  var SW = B.SEWER2 || { x0: 58, x1: 136, inv: -7.2 };
  S.story({ name: 'flushers', loop: 400,
    actors: { f1: { name: 'Dean Kelly', role: 'Sewer flusher', costume: Cs.miner(7050, { top: '#3a4a3a', garment: 'overalls', garmentColor: '#2b3a5a', hat: 'hardhat', hatColor: '#f2f2f2' }), prop: 'lantern' },
      f2: { name: 'Mo Hussain', role: 'Sewer flusher', costume: Cs.miner(7051, { garment: 'overalls', garmentColor: '#2b3a5a', hat: 'hardhat', hatColor: '#f2f2f2' }), prop: 'rod' },
      rat: { name: 'Rat', role: 'Brown rat', critter: 'rat', scale: 0.8 } },
    script: function (a) {
      var y = SW.inv + 0.12;
      a.f1.at(SW.x0 + 3, y, 1).note('Walking the sewer at a slow 0.6 m/s, lamp sweeping the brickwork').walkTo(118, y, { speed: 0.6 }).pose('inspect', 12, { note: 'Checking the side entrance for fat build-up' }).walkTo(SW.x1 - 3, y, { speed: 0.6 }).wait(10, 'talk').walkTo(SW.x0 + 3, y, { speed: 0.7 });
      a.f2.at(SW.x0 + 1.4, y, 1).note('Raking silt as they go').walkTo(116.4, y, { speed: 0.6 }).pose('sweep', 12, { note: 'Raking a fatberg off the side entrance' }).walkTo(SW.x1 - 4.4, y, { speed: 0.6 }).wait(10, 'listen').walkTo(SW.x0 + 1.4, y, { speed: 0.7 });
      a.rat.at(SW.x0 + 9, y, 1).note('Scurrying ahead of the lamps').wait(4).runTo(100, y).wait(30).runTo(SW.x1 - 1, y).hide(60).teleport(SW.x1 - 1, y).wait(40);
    } });

  /* ---------- S14 the late runner (phase-locked to the southbound Northern line departures, period 90 approx) ---------- */
  [30, 120, 210].forEach(function (arr, j) {
    var dep = arr + B.SVC.norS.dwell;   // doors close at the end of the dwell
    S.story({ name: 'late runner ' + j, clock: tclock(dep - 38), idleHidden: true, loop: 240,
      actors: { r: { name: ['Hamish Grant', 'Tess Albright', 'Jonah Weiss'][j], role: 'Late commuter', costume: Cs.office(7060 + j, { garment: 'longcoat', garmentColor: '#3a3d48' }), prop: 'briefcase' } },
      script: function (a) {
        var ca = E.CaU, cb = E.CaL;
        a.r.at(ca.top[0], ca.top[1], -1).note('Sprinting down the walking side of the Cannon Street escalators').walkTo([ca.bot, [cb.top[0], cb.top[1]]], { speed: 3.0 }).walkTo(cb.bot[0], cb.bot[1], { speed: 3.0 })
          .note('Along the south lobby...').runTo(NOR.x1 - 4, NOR.plat).note('...as the doors close').pose('stand', 4, { note: 'Shoulders slump. The board says 2 min.' }).pose('read', 3, { note: 'Checks his watch' }).wait(10, 'phone').hide(180);
      } });
  });
});
