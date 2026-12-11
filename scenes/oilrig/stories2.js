/* OILRIG part (round 2): the remaining stories of dossier 5.4 and action A6.
   S5 cut hand, S7 mud check, S8 cuttings sample (wrapped by muster-end: they muster from wherever they are);
   S9 tea-break relief (shares the green-hat floorman with z-drill.js), S10 ROV route, S11 diver tool run + A6 bell run
   (one diver timeline: S11 on story time 0..L, A6 on 200..300), S12 casing tally (on the east-crane clock), S14 gulls. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, A = R.A, cs = R.cos, sin = Math.sin, cos = Math.cos;
  function coreUp(l0, l1) { var r = [], l; for (l = l0; l < l1; l++) { r.push([-37.2, A[l]]); r.push([-35.0, A[l] + 1.75]); } r.push([-37.2, A[l1]]); return r; }
  function coreDown(l0, l1) { return coreUp(l1, l0).reverse(); }
  function rev(a) { return a.slice().reverse(); }
  function cat() { var o = []; for (var i = 0; i < arguments.length; i++) o = o.concat(arguments[i]); return o; }
  var IN42 = [[-33.8, 42], [-34.9, 42], [-36.0, 41.5]];
  var N3UP = [[-19.2, 42], [-16.2, 44.8], [-19.2, 47.6], [-16.2, 47.6], [-19.2, 50.6], [-10.6, 50.6], [-9.0, 52], [-8.6, 52]];

  /* ---------------- S5 The cut hand (260 s, starts at 100 so he is in the sick bay at load) ---------------- */
  S.story({ name: 'S5 cut hand', offset: 100, loop: 260, actors: { rg: { name: 'Tam Logan', role: 'Rigger', costume: cs('CN', 131) } },
    script: function (a) {
      var go = cat([[-28, 42]], IN42, coreDown(6, 5), [[-51.5, 38]]);
      a.rg.at(-28, 42, -1).note('Slinging a load on the laydown').pose('haul', 6).pose('wave', 3, { note: 'Caught his hand on a sling wire: shaking it, swearing' })
        .walkTo(go.slice(1), { speed: 1.25, note: 'Sent to the medic: in through the airlock and down to the sick bay on A5' })
        .face(1).pose('sit', 120, { note: 'In the sick-bay chair while the medic cleans and dresses the cut' })
        .pose('sit+talk', 10, { note: 'Waiting while the medic writes it up in the accident book' })
        .walkTo(rev(go).slice(1), { speed: 1.25, note: 'Back to work with a white bandage on his left hand' })
        .pose('haul', 30, { note: 'Back on the laydown, slinging loads with a bandaged hand' });
    } });

  /* ---------------- S7 Mud check (about 180 s) ---------------- */
  S.back({ z: -26, name: 'S7 pit hatch ladder', bbox: [-10.3, 37.3, -9.2, 42.4], minPx: 4 }, function (g) {
    K.ladder(g, -9.62, 37.35, 42.0, { color: C.steelSh });
    g.rect(-10.05, 41.75, 0.85, 0.25, '#2a2d33'); K.bar(g, [[-10.1, 42], [-10.1, 43.0], [-9.2, 43.0], [-9.2, 42]], 0.05, C.yellow);
  });
  S.story({ name: 'S7 mud check', actors: { me: { name: 'Fiona Gault', role: 'Mud engineer', costume: cs('OF', 321, { top: '#c9cfd2', bottom: '#c9cfd2', garment: 'overalls', garmentColor: '#c9cfd2', hat: 'hardhat', hatColor: '#f3f1ea' }) } },
    script: function (a) {
      var toDriller = cat([[-10.6, 42], [-16.6, 42]], N3UP, [[-8.2, 52], [-7.0, 53.6]]);
      a.me.at(-9.85, 42, 1).note('Dipping a jug of returning mud out of the header box').pose('reach', 8, { prop: 'bottle' })
        .walkTo([[-9.62, 42], [-9.62, 37.35], [-12.0, 37.35]], { note: 'Down the hatch ladder to the pit room' })
        .face(-1).pose('inspect', 25, { note: 'Mud balance: cup filled, rider slid along the beam until it levels. Reads 1.45: the mud is 1.45 times heavier than water' })
        .pose('drink', 30, { prop: 'bottle', note: 'Marsh funnel: timing how long a quart takes to run out, with a stopwatch. 52 seconds' })
        .pose('write', 10, { note: 'Writing up the mud report' })
        .walkTo([[-9.62, 37.35], [-9.62, 42]], { note: 'Back up the hatch ladder' })
        .walkTo(toDriller, { speed: 1.2, note: 'Up the N3 stair to tell the driller' })
        .face(1).pose('talk', 10, { note: '"Weight 1.45, vis 52": the driller nods' })
        .walkTo(rev(toDriller).concat([[-9.85, 42]]), { speed: 1.2, note: 'Back to the header box' });
    } });

  /* ---------------- S8 Cuttings sample (about 120 s) ---------------- */
  S.story({ name: 'S8 cuttings sample', actors: { sc: { name: 'Josh Rennie', role: 'Sample catcher', costume: cs('CN', 324, { top: '#3a6fb5', bottom: '#3a6fb5', garmentColor: '#3a6fb5' }) } },
    script: function (a) {
      var go = [[-15.3, 42], [-16.6, 42], [-19.2, 42], [-16.2, 44.8], [-19.2, 47.6], [-15.5, 47.6], [-13.6, 47.6]];
      a.sc.at(-15.3, 42, -1).note('Scooping cuttings off the shaker discharge into a sieve').pose('shovel', 8)
        .walkTo(-14.6, 42).face(1).pose('scrub', 17, { note: 'Washing the mud out of the cuttings at the sink' })
        .pose('write', 10, { note: 'Bagging and labelling them: 2,290 metres' })
        .walkTo(go.slice(1), { note: 'Out of the shaker house and up to the mud-logging unit' })
        .face(-1).pose('reach', 5, { note: 'Tipping a pinch of cuttings on to the logger\'s tray' })
        .pose('inspect', 30, { note: 'The logger has them under the microscope, then in the UV box: they stay dark. No oil show yet, the bit is still 500 m above the reservoir' })
        .walkTo(rev(go), { note: 'Back to the shakers for the next sample' });
    } });

  /* ---------------- S9 Tea-break relief (300 s): the green-hat floorman (z-drill.js hides his post copy) ---------------- */
  var s9T = 0, s9clock = function (t, S) {
    if (S.actionRunning('trip') || (S.actionRunning('muster') && S.actionTime('muster') < 240)) return null;
    return ((t + 7) % 300 + 300) % 300;
  };
  S.story({ name: 'Tea-break relief (S9)', clock: s9clock, idleHidden: true, loop: 300,
    actors: { gh: { name: 'Ryan Christie', role: 'Floorman (newcomer, green hat)', costume: cs('DR', 313, { hatColor: '#2f8a4a' }) } },
    script: function (a) {
      var go = cat([[4.2, 52]], rev(N3UP), IN42, coreDown(6, 2), [[-47.0, 27.5]]);
      a.gh.at(4.2, 52, -1).note('Sent for his tea break by the driller')
        .walkTo(go.slice(1), { speed: 1.3, note: 'Off the floor, down N3 and along to the accommodation' })
        .pose('crouch', 8, { note: 'At the boot rack: boot covers on before the quarters' })
        .walkTo(-44.2, 27.5).pose('reach', 4, { note: 'Pouring a mug of tea in the tea shack' })
        .pose('sit+drink', 56, { note: 'Tea and a biscuit: his first hitch offshore, and he is enjoying it' })
        .walkTo(-47.0, 27.5).pose('crouch', 4, { note: 'Boot covers off' })
        .walkTo(rev(go), { speed: 1.3, note: 'Back to the drill floor before the next connection' });
      s9T = a.gh.time(); a.gh.hide(300 - s9T);
    } });
  R.s9Away = function (t, S) { var c = s9clock(t, S); return c != null && c < s9T; };

  /* ---------------- S10 ROV weld inspection (240 s) ---------------- */
  var irov0 = R.irov, ROVK = [[0, [-46.8, -38]], [30, [-46.8, -38.6]], [60, [-48.2, -67.4], 'inOut'], [90, [-48.2, -67.6]], [140, [-17.6, -67.6], 'inOut'], [180, [-17.0, -41.2], 'inOut'], [230, [-46.8, -38], 'inOut'], [240, [-46.8, -38]]];
  R.irov = function (t, S) {
    if (S.actionRunning('muster')) return irov0(t, S);
    var p = XS.seq(t % 240, ROVK, 240); return [p[0] + 0.15 * sin(t * 0.7), p[1] + 0.12 * sin(t * 0.53)];
  };
  S.fx({ z: 4, name: 'ROV CP reading', bbox: [-52, -72, -44, -62], minPx: 18 }, function (g, t) {
    var c = t % 240; if (c < 62 || c > 90 || S.actionRunning('muster')) return;
    var p = R.irov(t, S); g.text('CP -0.95 V', p[0] + 0.2, p[1] + 0.9, { px: 10, fill: '#f0c419', font: 'mono' });
  });

  /* ---------------- S11 diver tool run (story 0..L) + A6 bell run (story 200..300) ---------------- */
  var BL = R.BELL, S11L = 120;
  function bellA(S) { var a = S.actionTime('bell'); return S.actionCount('bell') > 0 && a >= 0 && a < 100 ? a : -1; }
  function dcos(seed) { return XS.costume.diver(seed, { top: '#1d2228', bottom: '#1d2228', hat: 'divinghelmet', hatColor: '#f0c419', pack: 'tank', packColor: '#f0c419' }); }
  var divers = S.story({ name: 'A6 divers / S11 tool run', loop: false,
    clock: function (t, S) { var a = bellA(S); return a >= 0 ? 200 + a : t % S11L; },
    actors: {
      d1: { name: 'Calum Reid', role: 'Saturation diver 1', costume: dcos(3) },
      d2: { name: 'Per Halvorsen', role: 'Saturation diver 2', costume: dcos(8) } },
    script: function (a) {
      var toTool = [[199, -140], [199, -134], [201.8, -134], [201.8, -137.2], [202.3, -137.2]];
      a.d2.at(197.5, -140, 1).note('Watching the tool basket come down on the DSV crane wire').pose('pointUp', 20)
        .pose('reach', 4, { note: 'Steadying the basket and unclipping the hook' })
        .pose('crouch', 11, { note: 'Lifting out a yellow hydraulic tool and a hose reel' })
        .carry('toolbox').walkTo(toTool.slice(1), { speed: 0.8, note: 'Trudging over to the template in heavy boots and climbing in through the roof hatch' })
        .face(1).pose('reach', 6, { note: 'Handing the tool to his partner' }).carry(null)
        .pose('lookout', 26, { note: 'Watching his partner\'s umbilical while the bolts are tensioned' })
        .walkTo(rev(toTool).concat([[197.5, -140]]), { speed: 0.9, note: 'Back to the basket for the next tool' });
      S11L = Math.max(120, Math.ceil(a.d2.time()));
      a.d2.until(200, 'reach', { note: 'Standing by the tool basket' })
        .walkTo([[191.6, -140]], { speed: 1.2, note: 'Bell run: back along his umbilical to the bell' })
        .walkTo([[190.5, -131.3]], { gait: 'swim', speed: 1.6, note: 'Swimming up into the bell trunk' }).hide(270 - 208.5)
        .teleport(190.5, -131.3).walkTo([[191.6, -140]], { gait: 'swim', speed: 1.6, note: 'The fresh team: out of the bell and down to the template' })
        .walkTo([[197.5, -140]], { speed: 1.2 }).pose('reach', 20, { note: 'Standing by the tool basket' });
      a.d1.at(203.4, -137.2, -1).note('Fitting a hydraulic bolt-tensioning tool to a flange on producer 2').pose('kneel+hammer', 62)
        .pose('kneel', 8, { note: 'Taking the tool from his partner' })
        .pose('kneel+hammer', 40, { note: 'Four slow pump strokes: each bolt is stretched before its nut is run down' })
        .until(200, 'kneel+hammer', { note: 'Fitting the next bolt' })
        .walkTo([[202.6, -137.2], [202.6, -133.2], [191.2, -131.6]], { gait: 'swim', speed: 1.5, note: 'Bell run: up through the template hatch and back to the bell' }).hide(274 - 211)
        .teleport(190.6, -131.4).walkTo([[202.6, -133.2], [202.6, -137.2], [203.4, -137.2]], { gait: 'swim', speed: 1.5, note: 'The fresh team: down to the template to carry on the job' })
        .pose('kneel+hammer', 30, { note: 'Fitting a hydraulic bolt-tensioning tool to a flange on producer 2' });
    } });
  R.DIVERS = divers.people;
  // tool basket on the DSV crane wire
  S.mid({ z: 19, name: 'S11 tool basket', bbox: [196, -141, 201, 6], minPx: 3 }, function (g, t) {
    var a = bellA(S), c = a >= 0 ? 60 : t % S11L, by = c < 20 ? -126 - 13.35 * XS.smooth(c / 20) : c > S11L - 12 ? -139.95 + 14 * XS.smooth((c - S11L + 12) / 10) : -139.95;
    var hy = c < 20 ? by + 1.6 : c < 30 ? -138.35 + 12 * XS.smooth((c - 20) / 10) : c < S11L - 14 ? -126.35 : c < S11L - 12 ? -126.35 - 12 * XS.smooth((c - S11L + 14) / 2) : by + 1.6;
    g.line(198.9, -6, 198.9, hy, { stroke: INK, lw: 'fine' }); g.circle(198.9, hy, 0.12, { fill: C.yellow, stroke: INK, lw: 'hair' });
    if (c < 20 || c > S11L - 14) g.polyline([[198.3, by + 0.7], [198.9, hy], [199.5, by + 0.7]], { stroke: INK, lw: 'hair' });
    g.rect(198.2, by, 1.4, 0.7, { stroke: C.yellow, lwWorld: 0.08, minLw: 1 });
    if (c < 30 || c > S11L - 22) g.rect(198.4, by + 0.05, 0.5, 0.3, { fill: C.fire, stroke: INK, lw: 'hair' });
  });

  // A6: bell position. Below -8 the bell hangs in world space (subsea.js draws it); above, it is in the DSV's hangar.
  function bellY(a) {
    var sm = XS.smooth;
    if (a < 18) return -131; if (a < 36) return -131 + 123 * sm((a - 18) / 18); if (a < 40) return -8 + 12.3 * sm((a - 36) / 4);
    if (a < 56) return 4.3; if (a < 60) return 4.3 - 12.3 * sm((a - 56) / 4); if (a < 72) return -8 - 123 * sm((a - 60) / 12); return -131;
  }
  S.onUpdate(function (t, dt, S) { var a = bellA(S); BL.y = a >= 0 ? bellY(a) : -131; BL.up = BL.y > -8.01; BL.mated = a >= 40 && a < 56; BL.a = a; });
  S.mid({ frame: R.dsvFrame, z: 15, name: 'diving bell in the hangar', bbox: false }, function (g, t) {
    if (!BL.up) return; var x = BL.x, y = BL.y;
    g.push().translate(-197.5, 0);
    g.line(x, 12.2, x, y + 3, { stroke: INK, lw: 'fine' });
    g.rrect(x - 1.15, y, 2.3, 2.8, 1.0, { fill: '#f1efe6', stroke: INK, lw: 'obj' }); g.shade(x + 0.3, y + 0.3, 0.7, 2.2, 0.16);
    g.rect(x - 0.4, y - 0.7, 0.8, 0.7, { fill: '#c9ced1', stroke: INK, lw: 'fine' });
    g.circle(x - 0.45, y + 1.6, 0.3, { fill: '#f6e9a6', stroke: '#b98f12', lw: 'fine' });
    if (BL.mated) { g.rect(185.2, 3.8, x - 185.2 - 0.3, 0.45, { fill: '#f6f4ec', stroke: INK, lw: 'fine' }); g.rect(x - 0.6, y - 0.85, 1.2, 0.2, { fill: C.yellow, stroke: INK, lw: 'fine' });
      if (g.px > 10) g.text('MATED 13.7 bar', x, y + 3.3, { px: 9, fill: INK, font: 'mono', align: 'center' }); }
    g.pop();
  });

  /* ---------------- S12 casing tally, on the east-crane clock ---------------- */
  S.story({ name: 'Casing tally (S12)', idleHidden: true, loop: false,
    clock: function (t, S) { if (S.actionRunning('muster') && S.actionTime('muster') < 230) return null; return R.craneE(S).c; },
    actors: { ins: { name: 'Davie Moffat', role: 'Tubular inspector', costume: cs('CN', 424), prop: 'rod' },
      rb: { role: 'Roustabout', costume: cs('DK', 425) } },
    script: function (a) {
      a.ins.at(33.6, 42, -1).note('Waiting for the crane to land the next casing joint on rack B').pose('lean', 40)
        .walkTo(22.2, 42, { speed: 1.4 }).face(1).pose('crouch', 14, { note: 'Holding the end of the tape on the joint\'s pin end' })
        .pose('push', 1).walkTo(33.6, 42, { gait: 'push', speed: 0.5, note: 'Pushing the drift, a 2 m polished mandrel on a rod, through the joint: it must pass to prove the bore is round' })
        .until(90, 'lean');
      a.rb.at(27.0, 42, 1).note('Waiting for the joint to land').pose('lookout', 41)
        .walkTo(22.5, 42).walkTo(34.4, 42, { speed: 0.9, note: 'Running the tape along the 12.2 m joint' })
        .pose('crouch', 5, { note: 'Chalking the length on the joint: 12.19 m' })
        .pose('talk', 4, { note: 'Calling the length to the deck foreman for the tally book' })
        .walkTo(27.0, 42).until(90, 'lookout');
    } });
  S.mid({ z: 31, name: 'S12 chalk number', bbox: [32, 42, 35, 44], minPx: 30 }, function (g, t) {
    var c = R.craneE(S).c; if (c < 62 && c > 40) return; g.text('12.19', 33.4, 42.95, { size: 0.12, fill: '#f6f4ec', font: 'mono', align: 'center' });
  });

  /* ---------------- S14 gulls and the galley outfall (60 s) ---------------- */
  S.mid({ z: 8, name: 'S14 gulls at the outfall', bbox: [-70, -12, -38, 24], minPx: 3 }, function (g, t) {
    var u = t % 60, i, k = XS.smooth, W = R.wave;
    // the macerated food-waste pulse rising from the caisson and spreading on the surface
    if (u < 40) { var sp = Math.min(1, u / 10), al = 0.35 * (1 - u / 40);
      if (u < 10) for (i = 0; i < 5; i++) g.circle(-50 + i * 0.4 * sp, -10 + u + i * 0.3, 0.35, { fill: '#a89676', alpha: 0.5 });
      g.ellipse(-46, W(-46, t) - 0.15, 1 + 3 * sp, 0.25, { fill: '#a89676', alpha: al }); }
    for (i = 0; i < 8; i++) {
      var fulmar = i >= 6, ph = i * 0.79, cx = -60 + 5 * cos(t * 0.35 + ph), cy = 15 + 3 * sin(t * 0.5 + ph * 1.3), wx = -48.4 + i * 0.7, wy = W(wx, t) + 0.05;
      var f = u < 2 ? 0 : u < 10 ? k((u - 2) / 8) : u < 32 ? 1 : u < 40 ? 1 - k((u - 32) / 8) : 0;
      if (fulmar) f *= 0.6;
      var x = cx + (wx - cx) * f, y = cy + (wy - cy) * f, sit = f > 0.98;
      if (sit) { g.ellipse(x, y + 0.12, 0.28, 0.1, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); g.circle(x + (i % 2 ? 0.24 : -0.24), y + 0.26, 0.07, '#f3f1ea'); if ((t * 3 + i) % 4 < 0.6) g.line(x, y + 0.3, x + 0.2, y + 0.55, { stroke: INK, lw: 'hair' }); }
      else K.bird(g, x, y, fulmar ? 0.9 : 1.1, { facing: (wx - cx) * (u < 20 ? 1 : -1) > 0 ? 1 : -1, phase: t * 7 + i });
    }
  });
});
