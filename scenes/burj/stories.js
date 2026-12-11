/* BURJ part — stories (dossier §5.4). Each loops. Times are story seconds.
   S1 the tourist family's ascent (rides OBS-1, synchronised to its timetable) · S3 water's journey (a 1-litre packet
   with a pressure readout) · S4 fish for the banquet · S6 the engineer's rounds of the L40–42 plant band ·
   S11 strobe replacement in the spire · S12 fountain crew on the pontoon. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, C = XS.costume, clamp = XS.clamp, CO = G.CO;
  function fy(n) { return Y[n] + 0.09; }

  /* ===================== S1 — the tourist's ascent ===================== */
  /* OBS-1 timetable (mech-lifts): period T = 2 × (25 s dwell + 55.2 s travel), offset 12 s. Story time 0 = the moment
     the car arrives at the Concourse. Story loop = 3 periods: explore → ride up (2nd up-run) → deck → ride down (3rd). */
  var L1 = G.LIFT['OBS-1'], T = 2 * (25 + G.legTime(452, 10, 1)), LOOP = 3 * T, OFF = ((-(T - 12)) % LOOP + LOOP) % LOOP;
  var lx = L1.x, CN = G.CON + 0.08, y123 = fy(123), y124 = fy(124);
  var UP = G.stairRoute('stB', 123, 124);
  var fam = {
    dad: { name: 'Tomás Herrera', role: 'Visitor (father)', costume: C.tourist(1001, { top: '#3d5a80', hat: 'cap', hatColor: '#22252c' }), prop: 'camera' },
    mum: { name: 'Priya Herrera', role: 'Visitor (mother)', costume: C.tourist(1002, { top: '#c8372d', hat: 'sunhat' }) },
    girl: { name: 'Ana', role: 'Visitor, aged 8', costume: C.child(1003, { top: '#e3c62f', garment: 'dress', garmentColor: '#e3c62f' }) },
    boy: { name: 'Leo', role: 'Visitor, aged 5', costume: C.child(1004, { top: '#2f6fb2', build: 0.62 }) },
    gran: { name: 'Kamala', role: 'Visitor (grandmother)', costume: C.tourist(1005, { garment: 'robe', garmentColor: '#d6587a', hat: 'none', hair: '#d9d9d9', hairStyle: 'bun' }) }
  };
  S.story({ name: 'the tourist\'s ascent', actors: fam, loop: LOOP, offset: OFF, script: function (a) {
    var keys = ['dad', 'mum', 'girl', 'boy', 'gran'];
    keys.forEach(function (k, i) {
      var dx = -0.8 + i * 0.4, A = a[k], sp = k === 'gran' ? 1.0 : 1.1, deckX = { dad: 17.2, mum: 22.6, girl: 18.4, boy: 23.3, gran: 15.9 }[k];
      A.at(lx + dx, CN, 1).note('Back down at the Concourse after the ride.').wait(3 + i * 0.6)
        .walkTo(lx + dx + 0.01, CN).hide(5 + i * 0.3).teleport(12.0, CN).walkTo([[16.0, CN], [43.2 - i * 0.7, CN]], { speed: sp, note: 'Through the gallery to the 1:500 model of the tower: 1.66 m tall.' })
        .pose(k === 'girl' ? 'pointUp' : k === 'dad' ? 'photo' : 'inspect', 20, { note: 'Looking at the model: the real thing is 500 times taller.' })
        .walkTo(30 - i * 0.95, CN, { speed: sp, note: 'Joining the queue for the double-deck lift.' })
        .until(146 + i * 0.5, k === 'boy' ? 'listen' : 'stand', { note: 'In the queue. The lift is on its way down from level 123.' })
        .walkTo(12.0, CN, { speed: 1.25, note: 'Through the lift lobby to board the lower deck.' }).hide(4).teleport(lx + dx, CN).wait(0.5, 'stand', { note: 'Boarding the lower deck.' })
        .until(168, 'stand').attach(L1.frame, dx, 0).note(k === 'boy' ? 'Ears popping: he has been told to swallow.' : 'Riding at 10 m/s: 452 m in under a minute.').until(243, k === 'girl' ? 'pointUp' : 'stand')
        .attach(null, lx + dx, y123).wait(1, 'stand', { note: 'Out of the lift at level 123.' }).hide(4).teleport(UP[0][0], UP[0][1]).walkTo(UP.concat([[deckX, y124]]), { speed: sp, note: 'Up the stairs from the level-123 landing to the deck.' })
        .until(375, k === 'girl' ? 'inspect' : k === 'dad' ? 'photo' : k === 'gran' ? 'lean' : k === 'boy' ? 'cheer' : 'point', {
          note: k === 'girl' ? 'On tiptoe at a telescope.' : k === 'dad' ? 'Filming everything.' : k === 'gran' ? 'Staying close to the core wall, thank you.' : k === 'boy' ? 'His red balloon has just floated away, past level 130 and still going.' : 'Out on the terrace, 452 m up.' })
        .walkTo([[UP[UP.length - 1][0], y124]].concat(UP.slice().reverse()), { speed: sp, note: 'Down to 123 for the lift back.' }).hide(4).teleport(lx + dx, y123)
        .until(414, 'stand').attach(L1.frame, dx, 0).note('Going down: the ears pop the other way.').until(LOOP - 0.01, 'stand');
    });
  } });
  /* the balloon that got away (story time 300 → 380) */
  S.mid({ z: 62, name: 'red balloon', bbox: [18, 450, 60, 600], minPx: 2 }, function (g, t) {
    var s = ((t + OFF) % LOOP + LOOP) % LOOP - 300; if (s < 0 || s > 80) return;
    var x = 23.6 + s * 0.35 + 0.4 * Math.sin(s * 0.9), y = 453.6 + s * 1.5;
    g.line(x, y - 0.25, x - 0.1 + 0.1 * Math.sin(s * 2), y - 1.1, { stroke: INK, lw: 'hair' }); g.ellipse(x, y, 0.2, 0.26, { fill: '#e03a30', stroke: INK, lw: 'hair' });
  });

  /* ===================== S3 — water's journey (180 s) ===================== */
  var tankC = function (n) { var pl = G.plantPlan[n] || [], i; for (i = 0; i < pl.length; i++) if (pl[i].k === 'tank') return [pl[i].x + pl[i].w / 2, Y[n] + 2.0]; return [20, Y[n] + 2]; };
  var t40 = tankC(40), t73 = tankC(73), t109 = tankC(109), B2y = G.B2 + 0.06;
  /* [x, y, kind]: kind 'p' = pumped (pressure counts up from the last pump), 'g' = gravity (counts down from the last tank) */
  var WP = [[-110, -9.5], [-34, -9.5], [-34, B2y + 1.4, 'tank'], [-18, B2y + 0.5], [-14.4, B2y + 0.5, 'pump'], [-14.4, G.B1 - 1.25], [6.6, G.B1 - 1.25], [6.6, Y[40] + 2], [t40[0], Y[40] + 2], [t40[0], t40[1], 'tank'],
    [t40[0] + 4, Y[40] + 0.6, 'pump'], [6.6, Y[40] + 0.6], [6.6, Y[73] + 2], [t73[0], Y[73] + 2], [t73[0], t73[1], 'tank'], [t73[0] + 4, Y[73] + 0.6, 'pump'], [6.6, Y[73] + 0.6], [6.6, Y[109] + 2], [t109[0], Y[109] + 2], [t109[0], t109[1], 'tank'],
    [6.82, Y[109] + 0.6], [6.82, G.top(100) - 0.2], [18, G.top(100) - 0.2], [18, Y[100] + 1.0, 'tap'], [18, Y[100] + 0.4], [7.72, Y[100] - 0.2], [7.72, B2y + 1.2], [7.72, -10], [112, -10]];
  var SEG = [], tt = 0;
  for (var i = 0; i < WP.length - 1; i++) { var a = WP[i], b = WP[i + 1], len = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]), vert = Math.abs(b[1] - a[1]) > 20, d = vert ? len / (b[1] < a[1] ? 14 : 9) : len / 3; SEG.push([tt, d, a, b]); tt += d; if (b[2]) tt += b[2] === 'tap' ? 8 : 4; }
  var WT = Math.max(180, tt + 6), wpos = { x: 0, y: 0, bar: 0, label: '' };
  function water(t) {
    var u = t % WT, s = SEG[0], k, ref = -9.5, mode = 'mains';
    for (k = 0; k < SEG.length; k++) { var sg = SEG[k]; if (sg[3][2] === 'pump') { if (u >= sg[0] + sg[1]) { ref = sg[3][1]; mode = 'p'; } } if (sg[3][2] === 'tank' && u >= sg[0] + sg[1]) { ref = sg[3][1]; mode = 'g'; } if (u >= sg[0]) s = sg; }
    var f = clamp((u - s[0]) / s[1], 0, 1); wpos.x = XS.lerp(s[2][0], s[3][0], f); wpos.y = XS.lerp(s[2][1], s[3][1], f);
    var bar = mode === 'g' ? Math.max(0, (ref - wpos.y) / 10.2) : mode === 'p' ? Math.max(0, (G.T1 && 0) + 1.5 + Math.max(0, 0)) : 2.5;
    if (mode === 'p') { var tgt = wpos.y < Y[40] + 3 ? Y[40] + 3 : wpos.y < Y[73] + 3 ? Y[73] + 3 : Y[109] + 3; bar = (tgt - wpos.y) / 10.2 + 1.5; }
    if (wpos.x > 7 && wpos.x < 8 && wpos.y < Y[100]) { mode = 'd'; bar = 0; }
    wpos.bar = bar; wpos.label = mode === 'd' ? 'down the drain' : u > SEG[SEG.length - 5][0] && u < SEG[SEG.length - 4][0] + 8 && wpos.y > Y[100] ? 'into a kettle, level 100' : bar.toFixed(1) + ' bar';
    return wpos;
  }
  G.waterPacket = water;
  S.mid({ z: 64, name: 'water packet', bbox: false, minPx: 1.6 }, function (g, t) {
    var w = water(t); if (!g.vis(w.x - 3, w.y - 3, w.x + 3, w.y + 3)) return; var r = Math.max(0.18, 3 / g.px);
    g.circle(w.x, w.y, r * 1.8, { fill: '#8fd0e8', alpha: 0.35 }); g.circle(w.x, w.y, r, { fill: '#2f8fe0', stroke: '#ffffff', lw: 1 });
    if (g.px > 7) g.text('1 L · ' + w.label, w.x + r * 2, w.y + r * 1.6, { px: 10, fill: '#1f4f8a', align: 'left', halo: true });
  });

  /* ===================== S4 — fish for the banquet (loop 240 s) ===================== */
  S.story({ name: 'fish for the banquet', loop: 240, actors: {
    dock: { name: 'Ramon Cruz', role: 'Dock worker', costume: C.construction(1010, { hat: 'cap', hatColor: '#3f8f5a' }) },
    chef: { name: 'Chef Hassan', role: 'Fish chef', costume: C.chef(1011) } }, script: function (a) {
    var B1 = G.B1, y1 = fy(1);
    a.dock.at(92, B1, -1).note('Unloading fish boxes from the refrigerated van.').pose('reach', 6).carry('crate').walkTo(-5.6, B1, { speed: 1.1, gait: 'push', note: 'Wheeling the fish across the whole basement to the service lift.' })
      .wait(6, 'carryStand', { note: 'Waiting for the service lift: 5,500 kg capacity, so one box is easy.' }).hide(24)
      .teleport(11.0, y1).walkTo(24.2, y1, { speed: 1.1, note: 'Out of the service lift at level 1, into the kitchen.' }).wait(4, 'carryStand').carry(null).pose('talk', 4, { note: 'Handing over: today\'s hammour, on ice.' })
      .walkTo(11.0, y1, { speed: 1.2 }).hide(24).teleport(-5.6, B1).walkTo(92, B1, { speed: 1.3, note: 'Back to the dock for the next delivery.' });
    a.chef.at(25.2, y1, -1).until(140, 'inspect', { note: 'Waiting for the fish delivery at the pass.' }).pose('carryStand', 3, { note: 'Fish in.' }).pose('stir', 30, { note: 'Filleting, then into a very hot pan.' }).pose('point', 3, { note: '"Two for the wedding table!"' }).until(240, 'inspect');
  } });

  /* ===================== S6 — the engineer's rounds of the L40–42 band (loop 300 s) ===================== */
  (function () {
    var s0 = G.SH.stB[0] + 0.65, s1 = G.SH.stB[1] - 0.55, y40 = fy(40), y41 = fy(41), y42 = fy(42);
    function flight(n) { return G.stairRoute('stB', n, n + 1); }   // a whole storey of switchback flights
    var ahu = (G.plantPlan[41] || []).filter(function (m) { return m.k === 'ahu'; })[0] || { x: 24, w: 5.4 };
    S.story({ name: 'the engineer\'s rounds', loop: 300, actors: { eng: { name: 'Nadia Rahman', role: 'HVAC technician', costume: C.technician(1020, { hat: 'hardhat', hatColor: '#e3c62f' }), prop: 'tablet' } }, script: function (a) {
      a.eng.at(14.0, y40, 1).note('Starting the round at the level-40 tanks.').pose('write', 8, { prop: 'clipboard' }).walkTo(21, y40, { speed: 1.0 }).pose('inspect', 10, { note: 'Reading the tank gauge: water waits here before the next lift.' })
        .walkTo(flight(40)).walkTo(ahu.x + ahu.w + 0.3, y41, { note: 'To air-handling unit 2.' }).pose('reach', 10, { note: 'Pulling a filter: Dubai dust has turned it from white to tan.' }).carry('box', 'hands', '#cdb58a')
        .walkTo(13, y41, { note: 'Taking the dirty filter away.' }).wait(4, 'carryStand').carry('box', 'hands', '#f4f1e8').walkTo(ahu.x + ahu.w + 0.3, y41, { note: 'A clean one in.' }).pose('reach', 8).carry(null)
        .walkTo(flight(41)).walkTo(24, y42, { note: 'Up to the refuge floor.' }).pose('phone', 12, { note: 'Radio call to the control room: "AHU-2 filter changed."' })
        .walkTo(17.4, y42).pose('sit+drink', 40, { note: 'Tea on a refuge-floor bench, looking out through the louvres at 157 m.' })
        .walkTo(flight(41).slice().reverse()).walkTo(flight(40).slice().reverse()).walkTo(14.0, y40);
    } });
  })();

  /* ===================== S11 — strobe replacement in the spire (loop 600 s) ===================== */
  var STROBE0 = 0, STROBE1 = 0;
  S.story({ name: 'strobe replacement', loop: 600, actors: {
    r1: { name: 'Pavel Sokol', role: 'Rope-access technician', costume: C.construction(1030, { top: '#c8372d', hat: 'hardhat', hatColor: '#c8372d', pack: 'pack' }) },
    r2: { name: 'Ade Okafor', role: 'Rope-access technician', costume: C.construction(1031, { top: '#c8372d', hat: 'hardhat', hatColor: '#c8372d', pack: 'pack' }) } }, script: function (a) {
    var y0 = fy(160), lx = -1.6;
    [a.r1, a.r2].forEach(function (A, i) {
      A.at(-3.2 + i * 0.6, y0, 1).note('Kit check: harness, two lanyards, a spare xenon lamp unit.').pose('strap', 20 + i * 4).walkTo(lx, y0);
      for (var y = y0; y < 700; y += 6) A.walkTo(lx, Math.min(y + 6, 704), { note: 'Climbing the cat-ladder inside the spire, clipping on at every platform.' }).wait(i ? 3 : 2, 'ladder');
      A.walkTo(-0.2 - i * 0.9, 705.0, { note: i ? 'Holding the lanyard while his partner leans out.' : 'Hatch open, leaning out on a lanyard at 705 m to swap the strobe.' });
      if (i === 0) STROBE0 = A.time();
      A.pose(i ? 'haul' : 'reach', 44, { note: i ? 'Holding the lanyard.' : 'Swapping the xenon lamp unit: this strobe is dark for 40 seconds.' });
      if (i === 0) STROBE1 = A.time();
      A.walkTo(lx, 704).walkTo(lx, y0, { note: 'Down the ladder: 85 m, slowly.' }).walkTo(-3.2 + i * 0.6, y0).until(600, 'talk', { note: 'Job logged.' });
    });
  } });
  G.strobeDark = function (t) { var s = t % 600; return s > STROBE0 + 2 && s < STROBE0 + 42; };

  /* ===================== S12 — fountain crew and the pontoon (loop 300 s; idle while the show runs) ===================== */
  var PX = G.PONT ? G.PONT[0] : -240, LY = G.LAKE;
  S.story({ name: 'fountain crew', loop: 300, actors: {
    diver: { name: 'Sami Haddad', role: 'Fountain diver', costume: C.diver ? C.diver(1040) : C.tourist(1040, { top: '#22252c', bottom: '#22252c' }) },
    tech: { name: 'Lina Barakat', role: 'Fountain technician', costume: C.technician(1041, { hat: 'cap', hatColor: '#e8742a' }) } }, script: function (a) {
    a.tech.at(PX - 2.5, LY + 0.3, 1).until(60, 'inspect', { note: 'Watching the bubbles: her colleague is down at the nozzle frame.' }).pose('reach', 8, { note: 'Taking a clogged oarsman nozzle from the diver.' })
      .pose('crouch+inspect', 40, { note: 'Clearing the nozzle with a jet: a plastic bag, again.' }).pose('point', 10, { note: 'Test squirt! The abra passengers get a shower.' }).until(300, 'stand');
    a.diver.at(PX + 2.6, LY - 1.2, -1).hide(30).wait(30, 'swim', { note: 'Underwater at the ring frame, 1.5 m down.' }).teleport(PX + 1.4, LY - 0.6).pose('tread', 8, { note: 'Surfacing with the clogged nozzle.' })
      .pose('tread', 50, { note: 'Waiting while it is cleared.' }).hide(200);
  } });
  S.mid({ z: 36, name: 'test squirt', bbox: [PX - 4, LY, PX + 4, LY + 8], minPx: 2 }, function (g, t) { var s = t % 300; if (s < 108 || s > 116 || S.actionRunning('fountain')) return; var h = 5 * Math.sin(Math.PI * (s - 108) / 8); g.line(PX + 1, LY + 0.3, PX + 1.5, LY + 0.3 + h, { stroke: '#f4fbff', lwWorld: 0.25, minLw: 1, cap: 'round' }); });
});
