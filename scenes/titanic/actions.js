/* TITANIC part — the five actions (dossier §6). Most of the choreography lives with the machinery it moves
   (z-context: rpm/speed/turbine change-over; z-boilers: firing, gongs, telegraphs, watertight doors; z-engines: telegraphs,
   drain cocks; z-topside: bridge, Marconi). This file registers the buttons and adds the travelling crowds. */
XS.part('titanic', function (S) {
  var T = S.T, Y = T.Y, DK = T.DK, CO = T.CO, Cs = XS.costume, st = S.state, PL = DK.plate;

  S.action({ id: 'watch', label: 'Change the watch', desc: 'Every four hours 73 fresh men go below. Shown here as at 8 pm.', duration: 75, cooldown: 3,
    camera: function (p, a) { return a < 8 ? { x: 22, y: 6.4, w: 24 } : a < 27 ? { x: 35, y: 20.6, w: 28 } : a < 42 ? { x: 44, y: -5.2, w: 26 } : a < 60 ? { x: 84, y: -3.2, w: 32 } : a < 72 ? { x: 35, y: 20.6, w: 28 } : null; } });
  S.action({ id: 'dinner', label: 'Sound the dinner bugle', desc: 'First-class dinner, 7 pm. The bugler plays "The Roast Beef of Old England" and the saloon fills.', duration: 90, cooldown: 3,
    camera: function (p, a) { return a < 20 ? { x: 92, y: 11.5, w: 22 } : a < 40 ? { x: 100, y: 8, w: 24 } : a < 66 ? { x: 128, y: 7.6, w: 30 } : a < 80 ? { x: 155, y: 7.2, w: 16 } : null; },
    onStart: function (S) { S.state.dinner = 0.001; S.redrawStatic(); }, onEnd: function (S) { S.redrawStatic(); } });
  S.action({ id: 'slow', label: 'Ring down: SLOW AHEAD, then FULL', desc: 'A demonstration: no speed change was actually ordered that afternoon.', duration: 70, cooldown: 3,
    camera: function (p, a) { return a < 4 ? { x: 61, y: 18.6, w: 20 } : a < 9 ? { x: 160.5, y: -5.2, w: 16 } : a < 16 ? { x: 186.5, y: -5.2, w: 18 } : a < 27 ? { x: 120, y: 47, w: 64 }
      : a < 33 ? { x: 61, y: 18.6, w: 20 } : a < 44 ? { x: 84, y: -1.5, w: 30 } : a < 62 ? { x: 166, y: -1.5, w: 30 } : null; } });
  S.action({ id: 'doors', label: 'Test the watertight doors', desc: 'Done daily at sea. One switch on the bridge drops all twelve doors on the tank top.', duration: 60, cooldown: 3,
    camera: function (p, a) { return a < 9 ? { x: 61, y: 18.4, w: 18 } : a < 46 ? { x: 68.4, y: -2.2, w: 26 } : a < 58 ? { x: 93.5, y: -3.0, w: 40 } : null; } });
  S.action({ id: 'marconi', label: 'Send a Marconigram', desc: 'Call sign MGY. 5 kW rotary spark, about 12 words a minute by hand.', duration: 45, cooldown: 2,
    camera: function (p, a) { return a < 9 ? { x: 83.4, y: 19.4, w: 12 } : a < 17 ? { x: 135, y: 40, w: 300 } : a < 32 ? { x: 83.4, y: 19.4, w: 12 } : a < 41 ? { x: 135, y: 42, w: 170 } : null; } });

  function clk(id) { return function () { return S.actionRunning(id) ? S.actionTime(id) : null; }; }

  /* A1: the oncoming firemen go from the forecastle down the spiral stair, aft along the tunnel and into the stokeholds */
  var reliefs = {}, dest = [61.2, 64.0, 77.6, 86.0, 95.0, 103.2, 112.6, 121.0, 130.0, 138.4];
  dest.forEach(function (x, i) { reliefs['f' + i] = { role: i % 4 === 3 ? 'Trimmer' : 'Fireman', costume: CO.greaser(1300 + i, { top: '#e9e4d6', bottom: '#3a3a40', hat: i % 3 ? 'flatcap' : 'none', hatColor: '#2a2a30' }), name: i === 0 ? 'Fred Barrett' : i === 1 ? 'George Beauchamp' : undefined }; });
  S.story({ name: 'watch relief', actors: reliefs, clock: clk('watch'), idleHidden: true, loop: false, script: function (a) {
    dest.forEach(function (x, i) { var p = a['f' + i], x0 = 15.5 + (i % 6) * 2.0, yD = Y('D', x0);
      p.at(x0, yD, 1).note('Turned out of his bunk for the eight-to-twelve').until(2 + i * 0.4, 'stand').pose('stand', 2.5)
        .walkTo([[27.4, Y('D', 27.4)]], { speed: 1.3, note: 'Down the firemen\'s spiral stair' }).hide(4).teleport(28.6, -8.9).until(28 + i * 1.6, 'stand')
        .walkTo([[58.4, -8.9]], { speed: 1.5, note: 'Single file through the firemen\'s tunnel, under the holds' }).walkTo([[59.2, PL], [x, PL]], { speed: 1.4, note: 'Out through the watertight doorways to his stokehold' })
        .pose('shovel', 75 - 52 - i * 0.3 + 6, { note: 'Taking the shovel from the man he relieves' }).hide(10); });
  } });
  /* the off-going men climb the escape ladders and stream forward to wash */
  var off = {}, ladX = [76.0, 93.4, 110.8, 128.2];
  ladX.forEach(function (x, i) { off['o' + i] = { role: 'Fireman, off watch', costume: CO.greaser(1320 + i, { top: '#5a5a5a', bottom: '#2a2a30', hat: 'none' }), note: 'Black with coal dust, a sweat rag round his neck.' }; });
  S.story({ name: 'watch off-going', actors: off, clock: clk('watch'), idleHidden: true, loop: false, script: function (a) {
    ladX.forEach(function (x, i) { var p = a['o' + i];
      p.at(x + 1.4, PL, -1).hide(60 + i).pose('talk', 2, { note: 'Handing over: "she\'s steaming well"' }).walkTo([[x + 0.6, PL]], { speed: 1.0 }).walkTo([[x + 0.6, Y('E', x) + 0.02]], { note: 'Up the escape ladder towards E deck' })
        .walkTo([[x - 2, Y('E', x - 2)]], { speed: 1.2, note: 'Forward to the wash-place and a mug of tea' }).hide(5); });
  } });

  /* A2: the bugler, and passengers in evening dress converging on the Grand Staircase and down to the saloon */
  var gsDown = function (from, to) { var pts = [], dks = ['boat', 'A', 'B', 'C', 'D', 'E'], i = dks.indexOf(from), j = dks.indexOf(to), k;
    for (k = i; k < j; k++) { var y0 = Y(dks[k], 91), y1 = Y(dks[k + 1], 91), ym = (y0 + y1) / 2; pts.push([96.0, ym], [94.4, ym], [91.0, y1]); } return pts; };
  S.story({ name: 'dinner bugle', actors: { b: { name: 'Percy Fletcher', role: 'Bugler (saloon steward)', costume: CO.saloon(1330) } }, clock: clk('dinner'), idleHidden: true, loop: false, script: function (a) {
    a.b.at(89.2, Y('A', 89.2), 1).note('Sounding "The Roast Beef of Old England" for first-class dinner').pose('lookout', 4, { prop: 'telescope' })
      .walkTo([[91.0, Y('A', 91)]].concat(gsDown('A', 'D')), { speed: 1.4, note: 'Down the Grand Staircase, deck by deck' })
      .walkTo([[99, Y('D', 99)]], { speed: 1.2 }).pose('lookout', 5, { prop: 'telescope', note: 'Playing it once more in the reception room' })
      .walkTo([[110.8, Y('D', 110.8)]], { speed: 1.0 }).pose('stand', 70, { prop: undefined, note: 'At the saloon door' });
  } });
  var diners = {}, starts = [[80.2, 'C'], [82.8, 'B'], [98.4, 'A'], [100.6, 'B'], [103.8, 'C'], [80.6, 'A'], [104.8, 'B'], [99.6, 'C'], [84.0, 'A'], [106.6, 'C'], [101.5, 'A'], [83.2, 'C']];
  starts.forEach(function (s, i) { diners['d' + i] = { role: 'First-class passenger', costume: i % 2 ? CO.lady(1340 + i) : CO.evGent(1340 + i), note: 'Going down to dinner in evening dress.' }; });
  S.story({ name: 'down to dinner', actors: diners, clock: clk('dinner'), idleHidden: true, loop: false, script: function (a) {
    starts.forEach(function (s, i) { var p = a['d' + i], ex = s[0], d = s[1], y = Y(d, ex);
      p.at(ex, y, ex < 91 ? 1 : -1).hide(5 + i * 2.6).walkTo([[ex < 91 ? 90.6 : 92.0, Y(d, 91)], [91.0, Y(d, 91)]].concat(gsDown(d, 'D')), { speed: 1.0 })
        .walkTo([[97.4 + (i * 0.87) % 10.2, Y('D', 100)]], { speed: 0.9, note: 'Gathering in the reception room' }).pose(i % 2 ? 'listen' : 'talk', 12 + (i % 3) * 3)
        .walkTo([[114.4 + (i * 2.3) % 26, Y('D', 115)]], { speed: 0.8, note: 'Shown to a table by the Second Steward' }).hide(60); });
  } });
  S.emitter({ kind: 'dust', at: function (t) { var a = S.actionTime('dinner'); return a < 9 ? [90.2, Y('A', 90) + 1.8] : [99.6, Y('D', 99.6) + 1.8]; }, on: function () { var a = S.actionRunning('dinner') ? S.actionTime('dinner') : -1; return (a >= 0 && a < 4) || (a > 21 && a < 30); },
    rate: 3, life: 2.2, size: 0.12, vel: [0.3, 0.4], gravity: 0, color: '#2a2a50', alpha: 0.9, minPx: 10, bbox: [88, 5, 102, 18.5] });

  /* A4: the officer at the bridge's after wall works the bell-push and the switch (pose handled in z-topside) */
  /* A5: Bride passes the form; Phillips keys (poses in z-topside) */
});
