/* COLOSSEUM part — round-2 stories: ST3 "Fresh sand", ST11 "The bear's dinner", ST12 the cup for Flamma (the
   bandage itself is the medicus in mech-hypogeum.js), and the schoolboys' wedge in the north media cavea (Z22). */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, CO = XS.costume, PI = Math.PI;
  var busyArena = function (S) { return S.actionRunning('beasts') || S.actionRunning('parade') || S.actionRunning('mountain') || S.state.peg > 0.01; };

  /* ---------------- ST3 Fresh sand (south, 90 s) ---------------- */
  var SAND = 90, TIP = 37.6;
  S.story({ name: 'Fresh sand', loop: SAND, idleHidden: true, clock: function (t, S) { return busyArena(S) ? null : t % SAND; },
    actors: { h: { name: 'Sabinus', role: 'Harenarius (sand man)', costume: C.cos.haren(161) }, r: { name: 'Pudens', role: 'Harenarius with a broom', costume: C.cos.haren(162) } },
    script: function (a) {
      a.h.at(-9.2, -6, -1).note('Filling two baskets from the bin of clean, sieved sand').pose('crouch', 6)
        .carry('basket', 'shoulder', '#b8964f').walkTo(-22.2, -6, { speed: 1.0, note: 'Two baskets on a yoke, out along the corridor' })
        .note('Up the service stair inside the arena wall').hide(8).teleport(-24, 0)
        .walkTo(-12.6, 0, { speed: 1.0, note: 'Out onto the sand to the dark patch' })
        .pose('reach', 3, { facing: 1, note: 'Tipping fresh sand over the blood: harena, the Latin for sand, gave the arena its name' }).carry(null)
        .walkTo(-24, 0, { speed: 1.0, note: 'Back for more' }).hide(8).teleport(-22.2, -6).walkTo(-9.2, -6, { speed: 1.0 }).until(SAND, 'sitGround', { note: 'A breather by the sand bin' });
      a.r.at(-19.5, 0, 1).note('Waiting by the arena wall with his broom').until(33.6, 'lean')
        .walkTo(-11.6, 0, { speed: 1.0, note: 'Over to the patch' }).pose('sweep', 14, { facing: -1, note: 'Spreading and smoothing the new sand in arcs' })
        .walkTo(-19.5, 0, { speed: 0.9 }).until(SAND, 'lean');
    } });
  S.mid({ z: 30, name: 'blood patch', bbox: [-13.4, -0.05, -11.2, 0.25], minPx: 5 }, function (g, t) {
    if (busyArena(S)) return; var u = t % SAND;
    if (u < TIP) { g.ellipse(-12.3, 0.02, 0.62, 0.05, { fill: '#8a5a3a', alpha: 0.8 }); g.ellipse(-12.1, 0.02, 0.3, 0.035, { fill: '#6f3a2a', alpha: 0.7 }); }
    else if (u < 56) { var k = (u - TIP) / (56 - TIP), h = 0.16 * (1 - k); g.path(function (c) { c.moveTo(-13.0 - 0.3 * k, 0); c.quadraticCurveTo(-12.3, h * 2, -11.6 + 0.3 * k, 0); c.closePath(); }, { fill: '#efdba6', stroke: k < 0.5 ? INK : undefined, lw: 'hair' }); }
  });

  /* ---------------- ST11 The bear's dinner (north hypogeum, 70 s; the bear rears at 29-35 s in keeper cages) ---------------- */
  S.story({ name: 'The bear’s dinner', loop: 70, clock: function (t) { return t % 70; },
    actors: { k: { name: 'Ursio', role: 'Animal keeper (ursarius)', costume: C.cos.keeper(91) } },
    script: function (a) {
      a.k.at(8.55, -6, -1).prop('staff').note('Keeping an eye on the bear and the leopard').until(18, 'lean')
        .pose('pointUp', 2.5, { note: 'Lifting a joint of meat off the hook' }).carry('food', 'hands', '#a8432f')
        .pose('stand', 4.7, { note: 'Spiking the joint on the end of his pole' }).carry(null)
        .pose('reach', 10, { note: 'Pushing the meat through the bars on the pole: nobody puts a hand in' })
        .pose('stand', 8, { note: 'The bear sits down to eat. The leopard next door paces faster' }).until(70, 'lean', { note: 'Bears were kept hungry before a hunt, fed after' });
    } });
  S.mid({ z: 9, name: 'bear meat', bbox: [7.6, -5.3, 8.7, -4.5], minPx: 8 }, function (g, t) {
    var u = t % 70; if (u < 25.2 || u > 62) return;
    var x = u < 31 ? XS.lerp(8.45, 8.05, (u - 25.2) / 5.8) : 7.98, y = u < 31 ? -4.95 : -5.02;
    if (u < 35) g.line(x + 0.05, y, 8.62, -4.62, { stroke: col.timberDk, lw: 'fine' });
    g.ellipse(x, y, 0.1, 0.06, { fill: '#a8432f', stroke: INK, lw: 'hair' }); g.circle(x + 0.09, y, 0.025, '#efe6d0');
  });

  /* ---------------- ST12 the cup for Flamma (south hypogeum, 80 s; he drinks at 64-80 s) ---------------- */
  S.story({ name: 'A cup for Flamma', loop: 80, clock: function (t) { return t % 80; },
    actors: { s: { role: 'Slave of the troupe', costume: C.cos.slave(171) } },
    script: function (a) {
      a.s.at(-9.05, -6, -1).note('Waiting for the doctor to finish').until(52, 'stand')
        .walkTo(-9.55, -6, { speed: 0.8 }).pose('reach', 3, { note: 'Pouring watered wine from an amphora' }).prop('cup')
        .walkTo(-8.8, -6, { speed: 0.8, note: 'A cup for the man who has fought' }).pose('reach', 3, { facing: 1, note: 'Handing over the cup' }).prop(undefined)
        .walkTo(-9.05, -6, { speed: 0.8 }).until(80, 'stand', { note: 'Flamma raises the cup to Nemesis, goddess of fate, before he drinks' });
    } });

  /* ---------------- Z22 schoolboys' wedge: five boys in bordered togas and their tutor, north media rows 12-14 ---------------- */
  var RY = function (k) { return 11 + 0.44 * k; };
  [[38.8, 12], [39.35, 12], [39.95, 12], [40.5, 12], [41.05, 12], [38.95, 13], [39.6, 13], [40.3, 13], [38.8, 14], [39.5, 14]].forEach(function (b, i) {
    var cos = CO.romanCitizen(181 + i, { child: true, build: 0.66, garment: 'toga', garmentColor: '#f4efe4', trim: '#7a2a5a', beard: false, moustache: false });
    S.person({ role: 'Schoolboy (praetextatus)', costume: cos, at: [b[0], RY(b[1] - 1)], facing: -1, z: 4, scale: 0.95, minPx: 4,
      note: 'Boys wore the toga with a purple border and sat in their own wedge, by Augustus’s law',
      pose: function (t, S) { var u = (t + i * 7.3) % 23, ev = C.crowdAt(S, 20, 990 + i);
        if (i === 2 && u > 12 && u < 16) return { pose: 'stand', note: 'Standing up to see better. The tutor will have something to say' };
        if (ev === 'cheer' || ev === 'half') return { pose: 'cheer', note: 'Cheering with the crowd' };
        return { pose: u < 2 ? 'sit+point' : u < 4 && i % 2 ? 'sit+talk' : 'sit' }; } });
  });
  S.person({ name: 'Diodotus', role: 'Tutor (paedagogus)', costume: CO.romanCitizen(190, { garment: 'cloak', garmentColor: '#8a7558', beard: true, hair: '#8a8478' }), at: [41.0, RY(14)], facing: -1, z: 3, prop: 'cane', minPx: 4,
    pose: function (t) { var u = (t + 2 * 7.3) % 23; return u > 13 && u < 16 ? { pose: 'point', note: 'Sit down! A Greek slave who walks the boys to school and to the games' } : { pose: 'stand', note: 'Tutors sat in the wedge behind their boys: a Greek slave who escorts them everywhere' }; } });

  S.hotspot({ x: -12.3, y: 1.2, title: 'Fresh sand', text: 'Harenarii carried clean sand out between events and tipped it over blood and churned patches. Harena is Latin for sand, and it gave the arena its name.', minPx: 18 });
  S.hotspot({ x: 8.0, y: -4.3, title: 'Feeding the bear', text: 'Keepers fed animals through the bars on poles. Beasts for the hunts came from Africa, Asia and northern Europe and were held in pens outside the building until the day.', minPx: 22 });
  S.hotspot({ x: 40.0, y: 18.6, title: 'The boys and their tutors', text: 'Under Augustus’s seating law boys in the purple-bordered toga sat in a block of their own, with their tutors (paedagogi, usually Greek slaves) in the next block.', minPx: 14 });
  S.hotspot({ x: 0, y: 3.2, title: 'The next pair', text: 'Pairs were matched for contrast: a heavy murmillo against a nimble thraex, or the smooth-helmeted secutor chasing a retiarius with net and trident. A day’s programme could hold a dozen pairs.', minPx: 24 });
});
