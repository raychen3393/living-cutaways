/* BURJ part — stories, round 2 (dossier §5.4): S2 room service at altitude · S7 the commuter · S8 the lift engineer and
   the stuck door · S9 hotel arrival (with the taxi) · S10 security patrol. (S5's second drop and the cat are in mech-bmu.js.)
   Rule used throughout: nobody walks across the open lift shafts. Lift lobbies and corridors lie beyond the cut, so an
   actor walks to the core door at x ≈ 12.4 (or to a unit's front door), is hidden for the ride or the corridor walk,
   and reappears at the destination. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, C = XS.costume, CO = G.CO, clamp = XS.clamp;
  function fy(n) { return Y[n] + 0.09; }
  var LX = 12.5, CN = G.CON + 0.08, G0 = 0.09;
  /* round 3: story actors ride a visible car. A private cabin on its own frame runs up the named shaft during the span
     (story time = (t + offset) % loop, so the cabin and the script agree); the actor is attached inside it. */
  var rides = 0;
  function ride(A, loop, off, sh, y0, y1, dur, dx, note) {
    var T0 = A.time(), cx = (G.SH[sh][0] + G.SH[sh][1]) / 2 - 0.2, w = 2.2, h = 2.5, lo = Math.min(y0, y1), hi = Math.max(y0, y1), id = rides++;
    function u(t) { return ((t + off) % loop + loop) % loop - T0; }
    var fr = S.frame(function (t) { var k = XS.smooth(clamp((u(t) - 3) / (dur - 6), 0, 1)); return [cx, y0 - 0.09 + (y1 - y0) * k]; }, { bbox: [cx - 1.5, lo - 1, cx + 1.5, hi + 3] });
    {
      S.mid({ frame: fr, z: 13, name: 'story car ' + id, minPx: 1.5 }, function (g, t) {
        var s = u(t); if (s < 0 || s > dur) return;
        g.rect(-w / 2, -0.12, w, h + 0.24, { fill: '#dfe3e5', stroke: INK, lw: 'fine' }); if (g.px < 3.5) return; g.rect(-w / 2 + 0.12, 0, w - 0.24, h - 0.1, '#f3ead6');
        if (g.px > 9) g.rect(-w / 2 + 0.12, h - 0.3, w - 0.24, 0.2, '#fff3c4');
        if (g.px > 7) g.rect(-w / 2 - 0.1, h + 0.12, w + 0.2, 0.16, { fill: '#59616d', stroke: INK, lw: 'hair' });
      });
      S.fx({ frame: fr, z: 3, name: 'story car doors ' + id, minPx: 3.5 }, function (g, t) {
        var s = u(t); if (s < 0 || s > dur) return; var o = 1 - clamp(Math.min(s, dur - s) / 1.8, 0, 1), dw = (w - 0.24) / 2 * (1 - o);
        if (dw > 0.03) { g.rect(-w / 2 + 0.12, 0, dw, h - 0.3, { fill: '#cfd5d8', stroke: INK, lw: 'hair', alpha: 0.5 }); g.rect(w / 2 - 0.12 - dw, 0, dw, h - 0.3, { fill: '#cfd5d8', stroke: INK, lw: 'hair', alpha: 0.5 }); }
      });
    }
    A.attach(fr, dx || 0, 0).wait(dur, 'stand', { note: note }).attach(null, LX + (dx || 0), y1);
    return A;
  }
  function bedIn(n, a0, a1) { var pl = G.homePlan(n), i, j; for (i = 0; i < pl.length; i++) for (j = 0; j < pl[i].slots.length; j++) { var s = pl[i].slots[j]; if (s.v === 'hotel' && s.x > a0 && s.x < a1) return s.x; } return a0 + 1.4; }

  /* ===================== S2 — room service at altitude (loop 240 s) ===================== */
  S.story({ name: 'room service', loop: 240, offset: 30, actors: {
    w: { name: 'Elif Demir', role: 'Room-service waiter', costume: C.waiter(2001) },
    b: { name: 'Mr Fernando', role: 'Butler, suite 3902', costume: C.office(2002, { top: '#1d1f26', bottom: '#1d1f26' }) } }, script: function (a) {
    var y1 = fy(1), y39 = fy(39);
    a.w.at(20.2, y1, -1).note('Collecting a soufflé and a silver coffee pot from the kitchen pass.').pose('reach', 6).carry('tray')
      .walkTo(LX, y1, { speed: 1.0, gait: 'push', note: 'Wheeling the trolley to the hotel service lift. A soufflé starts to fall after about 4 minutes.' })
      .wait(3, 'carryStand', { note: 'Waiting for the lift.' }).hide(34).teleport(LX, y39)
      .walkTo(15.3, y39, { speed: 1.1, note: 'Level 39: out of the lift, along the corridor to suite 3902.' }).hide(6).teleport(25.9, y39)
      .walkTo(26.6, y39, { speed: 0.9 }).wait(4, 'carryStand', { note: 'Knocking. The butler opens.' }).carry(null).pose('bow', 3, { note: '"Enjoy your evening."' })
      .walkTo(25.9, y39, { speed: 1.1 }).hide(6).teleport(15.3, y39).walkTo(LX, y39).hide(34).teleport(LX, y1).walkTo(20.2, y1, { speed: 1.2, note: 'Back to the pass: the next order is already up.' });
    a.b.at(29.5, y39, -1).until(88, 'stand', { note: 'Laying the table for dinner in the suite.' }).walkTo(27.4, y39, { speed: 0.8 }).wait(4, 'stand', { note: 'Opening the door to room service.' })
      .carry('tray').wait(3, 'carryStand').walkTo(31.8, y39, { speed: 0.7, note: 'Carrying the soufflé in. Still standing tall.' }).carry(null).pose('reach', 4, { note: 'Setting it down with the coffee.' })
      .walkTo(29.5, y39, { speed: 0.7 }).until(240, 'stand');
  } });

  /* ===================== S9 — hotel arrival (loop 280 s), with the taxi ===================== */
  var S9 = 280, TX0 = 160, TXS = 73.6;
  function taxiX(u) { if (u < 14) { var f = u / 14; return TXS + (TX0 - TXS) * (1 - f) * (1 - f); } if (u < 38) return TXS; if (u < 52) { var h = (u - 38) / 14; return TXS + (TX0 - TXS) * h * h; } return TX0 + 50; }
  G.taxiNow = function (t) { var u = ((t % S9) + S9) % S9; return u > 52 ? null : taxiX(u); };
  var taxiFrame = S.frame(function (t) { var u = ((t % S9) + S9) % S9; return [taxiX(u), -0.3]; }, { bbox: [60, -1, 220, 3] });
  S.mid({ z: 29, name: 'arrival taxi', frame: taxiFrame, minPx: 1.2 }, function (g, t) { var u = ((t % S9) + S9) % S9; if (u > 52) return; G.car(g, 0, 0, u < 38 ? -1 : 1, '#efe2c0', 'taxi');
    if (g.px > 8 && u > 14 && u < 30) g.line(-0.9, 0.55, -1.6, 1.3, { stroke: INK, lw: 'fine' }); });                                   // the rear door, held open
  var x6 = bedIn(6, 34, 43), tip6 = G.tip(6);
  S.story({ name: 'hotel arrival', loop: S9, actors: {
    he: { name: 'Mr Okafor', role: 'Hotel guest', costume: C.tourist(2101, { top: '#3d5a80', hat: 'none' }) },
    she: { name: 'Mrs Okafor', role: 'Hotel guest', costume: C.tourist(2102, { garment: 'dress', garmentColor: '#c8372d' }) },
    bell: { name: 'Karim', role: 'Bellhop', costume: C.office(2103, { top: '#7a1f2b', bottom: '#1d1f26', hat: 'cap', hatColor: '#7a1f2b' }) },
    door: { name: 'Yusuf', role: 'Doorman', costume: C.office(2104, { top: '#efe2c0', bottom: '#1d1f26', hat: 'peaked', hatColor: '#1d1f26' }) } }, script: function (a) {
    var y6 = fy(6);
    a.door.at(70.8, -0.3, 1).until(13, 'attention', { note: 'Watching for the next car at the hotel drop-off.' }).walkTo(72.2, -0.3, { speed: 1.2 }).pose('reach', 3, { note: 'Opening the rear door: "Welcome to Dubai."' })
      .pose('bow', 3).until(40, 'stand').walkTo(70.8, -0.3).until(S9, 'attention', { note: 'Back at his post by the revolving door.' });
    a.he.at(TXS, -0.3, -1).hide(16).wait(2, 'stand', { note: 'Out of the taxi after a 7-hour flight.' }).walkTo(69.5, -0.3, { speed: 1.0 }).walkTo(66.2, 0, { note: 'Through the revolving door: a quarter turn each.' })
      .walkTo(22.6, G0, { speed: 1.1, note: 'Across the lobby to the desk.' }).until(78, 'talk', { note: 'Checking in: passports, a card, a welcome date and a cold towel.' })
      .walkTo(LX + 0.3, G0, { speed: 1.0 }); ride(a.he, S9, 0, 'loc', G0, y6, 26, 0, 'In the hotel lift to level 6.'); a.he.teleport(LX + 0.3, y6).walkTo(15.3, y6, { note: 'Level 6. Room 609 is along the corridor.' }).hide(7).teleport(35.0, y6)
      .walkTo(x6 + 1.2, y6, { speed: 0.9 }).pose('sleep', S9 - 1, { note: 'Face first on the bed. He will not move for some time.' });
    a.she.at(TXS - 0.6, -0.3, -1).hide(18).wait(2, 'stand').walkTo(69.0, -0.3, { speed: 1.0 }).walkTo(65.6, 0).walkTo(21.6, G0, { speed: 1.1 }).until(78, 'listen', { note: 'Asking about tickets for the observation deck.' })
      .walkTo(LX + 0.8, G0, { speed: 1.0 }); ride(a.she, S9, 0, 'loc', G0, y6, 26, 0.55, 'In the hotel lift, level six.'); a.she.teleport(LX + 0.8, y6).walkTo(15.3, y6).hide(7).teleport(35.6, y6).walkTo(tip6 - 0.9, y6, { speed: 0.9 })
      .pose('reach', 5, { note: 'Opening the curtains: the fountain, right below.' }).until(S9, 'lookout', { note: 'Looking at the lake from level 6.' });
    a.bell.at(70.2, -0.3, 1).until(20, 'stand', { note: 'Waiting with the luggage trolley.' }).walkTo(74.4, -0.3, { speed: 1.0 }).pose('reach', 6, { note: 'Four cases out of the boot, onto the trolley.' })
      .carry('suitcase').walkTo(69.5, -0.3, { gait: 'push', speed: 0.9 }).walkTo(66.0, 0, { gait: 'push' }).walkTo(26.0, G0, { gait: 'push', speed: 1.0, note: 'Wheeling the cases through the lobby.' })
      .until(80, 'carryStand').walkTo(LX, G0, { gait: 'push' }); ride(a.bell, S9, 0, 'svc', G0, y6, 26, 0, 'Up with the cases in the service lift.'); a.bell.teleport(LX, y6).walkTo(15.3, y6, { gait: 'push' }).hide(7).teleport(35.6, y6).walkTo(37.2, y6, { gait: 'push' })
      .carry(null).pose('reach', 4, { note: 'Cases on the rack.' }).pose('salute', 3, { note: 'Tipping his cap.' }).walkTo(35.6, y6, { speed: 1.2 }).hide(7).teleport(15.3, y6).walkTo(LX, y6).hide(26).teleport(LX, G0)
      .walkTo(70.2, -0.3, { speed: 1.2, note: 'Back to the door for the next arrival.' }).until(S9, 'stand');
  } });

  /* ===================== S7 — the commuter (loop 360 s; a colleague runs the same commute 180 s behind) ===================== */
  [0, 180].forEach(function (off, k) {
    S.story({ name: 'commuter ' + (k + 1), loop: 360, offset: off, actors: {
      c: { name: k ? 'Sophie Laurent' : 'Rahul Iyer', role: 'Office worker, level 117', costume: k ? C.office(2202, { garment: 'skirt' }) : C.commuter(2201, { top: '#e9ecec' }), carry: 'briefcase' } }, script: function (a) {
      var y123 = fy(123), y117 = fy(117);
      a.c.at(818 - k * 6, 11.0, -1).note('Off the metro at Burj Khalifa / Dubai Mall station.').wait(3, 'stand').walkTo([[792, 11.0], [786, 7.0], [560, 7.0]], { speed: 2.2, note: 'Through the 800 m Metro Link on the travelator.' })
        .hide(60).teleport(112, -0.3).walkTo([[81, -0.3], [69.5, -0.3], [69, 0], [51.5, G0], [LX + 0.5, G0]], { speed: 1.4, note: 'Out of the mall and across the boulevard to the tower.' })
        .hide(8).teleport(-12.8, CN).walkTo(-29.5, CN, { speed: 1.3, note: 'Down to the corporate lobby on the Concourse.' }).pose('reach', 2, { note: 'Badge on the turnstile: beep.' })
        .walkTo(-12.8, CN, { speed: 1.3 }).hide(14).teleport(LX, CN); ride(a.c, 360, off, 'obs', CN, y123, 56, 0, 'In the express car: 447 m in under a minute. Ears pop on the way.'); a.c.teleport(LX, y123).walkTo(14.6, y123, { note: 'Out at the level-123 sky lobby, across to the office lifts.' }).wait(3, 'stand');
      ride(a.c, 360, off, 'loc', y123, y117, 22, 0, 'Six floors down in the office local.'); a.c.teleport(LX, y117).walkTo(19.4, y117, { speed: 1.2, note: 'Level 117: nearly 425 m up, and he is still not the first one in.' })
        .pose('reach', 3, { note: 'Hanging up the jacket.' }).carry(null).until(360, 'sit+type', { note: 'At the desk: 412 unread emails.' });
    } });
  });

  /* ===================== S8 — the lift engineer and the stuck door at L61 (loop 300 s) ===================== */
  var S8 = 300, y61 = fy(61), DX = 12.35;
  function s8(t) { return ((t % S8) + S8) % S8; }
  function doorOpen(u) { if (u < 20 || u > 150) return 0; if (u < 126) return 0.35 + 0.65 * Math.abs(Math.sin((u - 20) * 0.9)); return clamp(1 - (u - 126) / 3, 0, 1); }   // blocked: it keeps bouncing open
  S.mid({ z: 22, name: 'L61 landing door', bbox: [DX - 0.2, y61 - 0.1, DX + 1.8, y61 + 2.6], minPx: 4 }, function (g, t) {
    var u = s8(t), o = doorOpen(u), w = 0.7 * (1 - o);
    g.rect(DX, y61, 1.4, 2.2, { fill: '#2b2f38', stroke: INK, lw: 'fine' }); if (o > 0.05) g.rect(DX + 0.1, y61, 1.2, 2.1, '#f3ead6');
    g.rect(DX, y61, w, 2.15, { fill: '#cfd5d8', stroke: INK, lw: 'hair' }); g.rect(DX + 1.4 - w, y61, w, 2.15, { fill: '#cfd5d8', stroke: INK, lw: 'hair' });
    if (g.px > 10) { g.rect(DX + 1.5, y61 + 1.0, 0.14, 0.3, { fill: '#59616d', stroke: INK, lw: 'hair' }); g.circle(DX + 1.57, y61 + 1.1, 0.03, u > 30 && u < 135 && (t % 1) < 0.5 ? '#e8742a' : '#8d969c'); }
    if (u >= 20 && u < 131 && g.px > 8) g.rect(DX + 0.64, y61, 0.12, 0.06, '#c8372d');                                          // the toy car in the sill
  });
  S.story({ name: 'the stuck door', loop: S8, actors: {
    eng: { name: 'Stefan Novak', role: 'Lift engineer', costume: CO.tech(2301), prop: 'toolbox' },
    mum: { name: 'Hessa', role: 'Resident, level 61', costume: C.gulfWoman(2302) },
    kid: { name: 'Zayed', role: 'Resident, aged 4', costume: C.child(2303, { build: 0.58 }) } }, script: function (a) {
    var y75 = fy(75);
    a.mum.at(15.2, y61, -1).hide(10).wait(10, 'stand', { note: 'Waiting for the lift down to the pool on 43.' }).until(34, 'stand', { note: 'The doors open, close, open, close…' })
      .pose('phone', 8, { note: 'Pressing the help button: the control room answers at once.' }).until(128, 'talk', { note: '"Someone is coming up from 75."' }).until(138, 'point').walkTo(DX + 0.7, y61, { speed: 0.7 }).hide(30).until(S8, 'stand');
    a.kid.at(14.6, y61, -1).hide(10).wait(10, 'stand', { note: 'He has dropped his toy car. Somewhere.' }).until(126, 'crouch', { note: 'Crying a little. The car is in the door track.' })
      .until(134, 'cheer', { note: 'The car is back!' }).walkTo(DX + 0.6, y61, { speed: 0.6 }).hide(30).until(S8, 'stand');
    a.eng.at(14.0, y75, -1).until(42, 'inspect', { note: 'In the level-75 lift machine area. The pager goes: door fault, car R-MID-A, level 61.' })
      .walkTo(LX, y75, { speed: 1.3 }).hide(30).teleport(LX + 1.9, y61).walkTo(DX + 1.5, y61, { speed: 1.0, note: 'Out of the service lift at 61.' })
      .pose('kneel', 26, { note: 'Kneeling at the sill: there it is, a red toy car in the door track.' }).pose('reach', 4, { note: 'Handing the car back. The doors close properly at last.' })
      .wait(6, 'talk', { note: '"Keep it in your pocket in lifts, okay?"' }).walkTo(LX + 1.9, y61, { speed: 1.2 }).hide(30).teleport(LX, y75).walkTo(14.0, y75).until(S8, 'write', { note: 'Logging the call-out: 18 minutes, one toy car.' });
  } });

  /* ===================== S10 — security patrol (loop 500 s) ===================== */
  var tagAt = [], tagT = [];
  S.story({ name: 'security patrol', loop: 500, actors: { g: { name: 'Sgt. Omar Nasser', role: 'Security patrol', costume: CO.sec(57) } }, script: function (a) {
    var B2 = G.B2 + 0.06, A = a.g;
    function tag(x, y, note) { tagAt.push([x + 0.45, y + 1.35]); tagT.push(A.time()); A.pose('reach', 3, { note: note }); }
    A.at(-100, B2, 1).note('Walking the B2 car-park loop.').walkTo(-43, B2, { speed: 1.15 }); tag(-43, B2, 'Patrol tag at the west water room: green blink.');
    A.hide(12).teleport(43, B2).walkTo(100, B2, { speed: 1.15, note: 'East side of B2: 1.2 km of loop a night.' }); tag(100, B2, 'Patrol tag at the east ramp.');
    A.walkTo(43, B2, { speed: 1.15 }).hide(12).teleport(-41, B2).walkTo(-14.2, B2, { speed: 1.1 }).pose('inspect', 6, { note: 'Checking the cathodic-protection cabinet door is locked.' }); tag(-14.2, B2, 'Tag at the CP cabinet.');
    A.walkTo(-12.4, B2).hide(28).teleport(LX + 0.2, fy(42)).walkTo(20.5, fy(42), { speed: 1.1, note: 'Refuge floor 42.' }).pose('phone', 10, { note: 'Testing the emergency phone: the control room in B1 picks up.' }); tag(20.5, fy(42), 'Tag on the refuge floor.');
    A.walkTo(LX + 0.2, fy(42)).hide(30).teleport(LX + 0.2, fy(111)).walkTo(19.5, fy(111), { note: 'Refuge floor 111.' }).pose('inspect', 6); tag(19.5, fy(111), 'Tag, level 111.');
    A.walkTo(LX + 0.2, fy(111)).hide(24).teleport(LX + 0.2, fy(138)).walkTo(15.5, fy(138), { note: 'Refuge floor 138, 520 m up.' }).pose('lookout', 8, { note: 'A look out through the louvres.' }); tag(15.5, fy(138), 'Tag, level 138: last one.');
    A.walkTo(LX + 0.2, fy(138)).hide(60).teleport(-41, B2).walkTo(-100, B2, { speed: 1.15, note: 'Back down to B2 to start again.' });
  } });
  /* green blink on each tag reader; the console lamp in the B1 control room lights while he tests the phone */
  S.fx({ z: 3, name: 'patrol tags', bbox: false, minPx: 6 }, function (g, t) {
    var u = ((t % 500) + 500) % 500, i;
    for (i = 0; i < tagAt.length; i++) { var p = tagAt[i]; if (!g.vis(p[0] - 1, p[1] - 1, p[0] + 1, p[1] + 1)) continue; g.rect(p[0] - 0.06, p[1] - 0.1, 0.12, 0.2, { fill: '#3b3f47', stroke: INK, lw: 'hair' }); var on = u > tagT[i] && u < tagT[i] + 2.5; g.circle(p[0], p[1] + 0.05, 0.035, on ? '#39e07a' : '#2f6f4a'); }
  });
});
