/* COLOSSEUM part — people in the circulation (M9): the ambulacra, stairs, passages, inner corridors, upper corridors,
   the latrine, and both piazzas; and the stories ST1 Gaius, ST4 sausages, ST5 water, ST6 awning strip, ST7 signal
   chain, ST8 the late senator, ST9 cutpurse, ST13 jugs at the Meta Sudans. Routes follow the stairs of dossier 2.10. */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, CO = XS.costume, hash = XS.hash, PI = Math.PI;
  var GP = -0.4;   // piazza
  function rowSeat(bank, k, s, dx) { var b = C.R[bank]; return [s * (b.x + b.tr * k + (dx || 0.5)), b.y + b.ri * (k - 1)]; }
  function crowdCos(i) { var r = hash(i, 5); return r < 0.45 ? C.cos.citizen(i) : r < 0.75 ? C.cos.pullatus(i) : r < 0.92 ? C.cos.woman(i) : CO.romanPleb(i, { child: true, build: 0.7 }); }

  /* ---------------- the southern climb: piazza -> arch -> S1 -> S2 -> S3 -> media praecinctio (the steady trickle) ---------------- */
  var SOUTH = [[-92, GP], [-79.6, GP], [-78.4, 0], [-66, 0], [-61.0, 0], [-54.6, 5.1], [-53.3, 5.1], [-46.8, 10.6], [-53.0, 10.6], [-61.0, 16.9], [-61.3, 16.9], [-53.5, 18.92], [-51.4, 18.92]];
  for (var i = 0; i < 12; i++) S.walker({ role: 'Spectator going up', note: 'Following the painted numerals: arch, stair, gangway, wedge and row', costume: crowdCos(400 + i), route: SOUTH, mode: 'restart', gap: 2, speed: 1.1 + hash(i, 2) * 0.25, offset: i * 9.5, minPx: 6 });
  /* two boys running down, an old man resting on the landing */
  S.walker({ role: 'Boy', note: 'Racing his brother down the stairs', costume: CO.romanPleb(420, { child: true, build: 0.7 }), route: [[-61.3, 16.9], [-53.0, 10.6], [-46.8, 10.6], [-53.3, 5.1], [-54.6, 5.1], [-61, 0], [-70, 0]], mode: 'restart', gap: 30, speed: 2.6, minPx: 4 });
  S.walker({ role: 'Boy', costume: CO.romanPleb(421, { child: true, build: 0.66 }), route: [[-61.3, 16.9], [-53.0, 10.6], [-46.8, 10.6], [-53.3, 5.1], [-54.6, 5.1], [-61, 0], [-70, 0]], mode: 'restart', gap: 30, speed: 2.7, offset: 1.2, minPx: 4 });
  S.person({ role: 'Old man', note: 'Getting his breath back on the landing: 5 m up, 30 to go', costume: C.cos.citizen(422), at: [-53.9, 5.1], facing: -1, pose: 'lean', minPx: 4 });
  /* the northern passage N1 and stair N3 (the plebs' way to the ima-top gangway), and the podium stair N2 */
  var NORTH = [[92, GP], [79.6, GP], [78.4, 0], [47.6, 0], [43.0, 0], [38.6, 5.6]];
  for (i = 0; i < 7; i++) S.walker({ role: 'Spectator going in', costume: crowdCos(430 + i), route: NORTH, mode: 'restart', gap: 3, speed: 1.15 + hash(i, 3) * 0.2, offset: i * 8.5, minPx: 6 });
  S.walker({ role: 'Spectator leaving early', costume: crowdCos(440), route: [[38.6, 5.6], [43.0, 0], [78.4, 0], [79.6, GP], [100, GP]], mode: 'restart', gap: 25, speed: 1.0, minPx: 6 });

  /* ---------------- Z29 / Z30 ground ambulacra ---------------- */
  S.person({ name: 'Felicio', role: 'Usher (dissignator)', note: 'Reads the bone token: entrance, wedge, row and seat', costume: C.cos.usher(450), at: [-73.0, 0], facing: 1, pose: function (t) { return XS.loop(t, 9) < 0.35 ? 'point' : 'inspect'; } });
  S.person({ role: 'Usher (dissignator)', note: 'Checking tokens at the stair foot', costume: C.cos.usher(451), at: [-62.6, 0], facing: 1, pose: function (t) { return XS.loop(t + 4, 11) < 0.3 ? 'pointUp' : 'read'; }, prop: 'tablet' });
  S.walker({ role: 'Cushion seller', note: 'A pole hung with cushions: the marble seats are hard', costume: C.cos.vendor(452), carry: 'laundry', carryColor: '#c96f5a', route: [[-76.5, 0], [-64, 0]], mode: 'pingpong', speed: 0.6, stops: [{ i: 0, dur: 6, pose: 'talk' }, { i: 1, dur: 8, pose: 'talk', note: 'One as for the day' }] });
  S.person({ role: 'Spectator', note: 'Drinking at the lion-head fountain', costume: C.cos.citizen(453), at: [-69.3, 0], facing: -1, pose: 'drink', minPx: 4 });
  /* north: a family arriving late, the wine seller, gamblers, the programme seller */
  S.walker({ role: 'Father, late', note: 'Late, with the whole family: the bout has started', costume: C.cos.citizen(460), route: [[100, GP], [79.6, GP], [78.4, 0], [47.6, 0], [43.0, 0], [38.6, 5.6]], mode: 'restart', gap: 20, speed: 1.4, offset: 0, minPx: 6 });
  S.walker({ role: 'Mother', costume: C.cos.woman(461), route: [[100, GP], [79.6, GP], [78.4, 0], [47.6, 0], [43.0, 0], [38.6, 5.6]], mode: 'restart', gap: 20, speed: 1.4, offset: -0.8, minPx: 6 });
  S.walker({ role: 'Child', costume: CO.romanPleb(462, { child: true, build: 0.62 }), route: [[100, GP], [79.6, GP], [78.4, 0], [47.6, 0], [43.0, 0], [38.6, 5.6]], mode: 'restart', gap: 20, speed: 1.4, offset: -1.5, minPx: 6 });
  S.person({ role: 'Wine seller', note: 'A small amphora and two cups: posca for one as, wine for more', costume: C.cos.vendor(463), at: [72.2, 0], facing: -1, carry: 'amphora', pose: function (t) { return XS.loop(t, 13) < 0.3 ? 'talk' : 'stand'; } });
  [[66.4, 1], [67.2, -1]].forEach(function (p, j) { S.person({ role: 'Gambler', note: 'Dice in the corridor: the guards look the other way', costume: CO.romanPleb(464 + j), at: [p[0], 0], facing: p[1], pose: function (t) { return XS.loop(t + j * 2, 6) < 0.25 ? 'crouch+point' : 'crouch'; } }); });
  S.back({ z: -6, name: 'dice', bbox: [66.6, 0, 67, 0.1], minPx: 30 }, function (g) { g.rect(66.72, 0, 0.05, 0.05, { fill: '#efe8d8', stroke: INK, lw: 'hair' }); g.rect(66.86, 0, 0.05, 0.05, { fill: '#efe8d8', stroke: INK, lw: 'hair' }); });
  S.person({ role: 'Programme seller', note: 'Selling the hand-copied list of pairs, the libellus munerarius', costume: C.cos.vendor(466), at: [74.4, 0], facing: -1, prop: 'scroll', pose: function (t) { return XS.loop(t, 10) < 0.4 ? 'point' : 'read'; } });
  S.person({ role: 'Soldier, urban cohort', note: 'Keeping order in the corridor, leaning on a pier', costume: C.cos.soldier(467), at: [69.0, 0], facing: -1, pose: 'lean' });

  /* ---------------- Z32 latrine (north, recess 50..58 beyond the cut; conj.) ---------------- */
  for (i = 0; i < 4; i++) S.person({ role: 'Spectator', note: 'Public latrine: a stone bench of keyhole seats over a flushed channel (reconstruction)', costume: crowdCos(470 + i), at: [50.9 + i * 1.8, 0], facing: -1, pose: i === 2 ? 'sit+read' : i === 1 ? 'sit+talk' : 'sit', z: 30, scale: 0.94, minPx: 4 });
  S.person({ role: 'Spectator', note: 'Waiting for a seat', costume: crowdCos(474), at: [58.6, 0], facing: -1, pose: 'stand', z: 31, minPx: 4 });
  S.person({ role: 'Latrine attendant', note: 'Rinsing the sponge sticks in the gutter', costume: C.cos.slave(475), at: [49.4, 0], facing: 1, carry: 'bucket', pose: 'stand', z: 31, minPx: 4 });

  /* ---------------- Z33 / Z34 inner corridors ---------------- */
  S.walker({ role: 'Senator, late', note: 'Two senators arriving late, slaves behind with cushions and a folding stool', costume: C.cos.senator(480), route: [[-54.0, 0], [-33, 0]], mode: 'pingpong', speed: 0.8, stops: [{ i: 1, dur: 10, pose: 'talk' }] });
  S.walker({ role: 'Senator, late', costume: C.cos.senator(481), route: [[-52.8, 0], [-31.8, 0]], mode: 'pingpong', speed: 0.8, stops: [{ i: 1, dur: 10, pose: 'listen' }] });
  S.walker({ role: 'Slave with cushions', costume: C.cos.slave(482), carry: 'laundry', carryColor: '#7a2a3a', route: [[-55.2, 0], [-34.2, 0]], mode: 'pingpong', speed: 0.8, stops: [{ i: 1, dur: 10, pose: 'carryStand' }] });
  S.walker({ role: 'Slave with a stool', costume: C.cos.slave(483), carry: 'box', route: [[-56.2, 0], [-35.2, 0]], mode: 'pingpong', speed: 0.8, stops: [{ i: 1, dur: 10, pose: 'carryStand' }] });
  S.person({ role: 'Guard', note: 'Watching the senators’ corridor', costume: C.cos.praetorian(484), at: [-30.3, 0], facing: 1, pose: 'guard' });
  S.person({ role: 'Lictor of the Vestals', note: 'Waiting below the box for his Vestal', costume: C.cos.lictor(485), at: [29.6, 0], facing: -1, prop: 'staff', propColor: '#8a3a2a', pose: function (t) { return XS.loop(t, 110) * 110 > 104 ? 'bow' : 'attention'; } });
  S.walker({ role: 'Attendant', note: 'A covered tray of refreshments for the magistrates’ box', costume: CO.romanSlave(486, { garmentColor: '#efe6d0' }), carry: 'tray', route: [[60, 0], [31.4, 0]], mode: 'pingpong', speed: 0.9, stops: [{ i: 1, dur: 6, pose: 'carryStand' }], minPx: 6 });
  S.walker({ role: 'Messenger', note: 'Running to corridor 4 with a message for the consul', costume: C.cos.slave(487), route: [[76, 0], [31.6, 0]], mode: 'restart', gap: 18, speed: 3.0, minPx: 6 });
  S.person({ role: 'Stair-foot guard', costume: C.cos.soldier(488), at: [31.6, 0], facing: 1, pose: 'guard', minPx: 6 });

  /* ---------------- Z35 / Z36 level II strollers, mezzanines, level III ---------------- */
  [-1, 1].forEach(function (s) {
    for (var j = 0; j < 4; j++) S.walker({ role: 'Stroller', note: 'In the shade of the level II arcade, looking out over the piazza', costume: crowdCos(500 + j + (s > 0 ? 10 : 0)), route: [[s * (63.5 + j * 0.7), 10.6], [s * (74.8 - j * 0.4), 10.6]], mode: 'pingpong', speed: 0.55 + j * 0.08, offset: j * 5, stops: [{ i: 1, dur: 7, pose: j % 2 ? 'lean' : 'point', facing: s }], minPx: 6 });
    S.walker({ role: 'Spectator', costume: crowdCos(520 + (s > 0 ? 5 : 0)), route: [[s * 64.2, 16.9], [s * 69.8, 16.9]], mode: 'pingpong', speed: 0.6, minPx: 4 });
    S.walker({ role: 'Spectator', costume: crowdCos(522 + (s > 0 ? 5 : 0)), route: [[s * 61.6, 22.35], [s * 74.8, 22.35]], mode: 'pingpong', speed: 0.7, offset: 6, stops: [{ i: 1, dur: 6, pose: 'lean', facing: s }], minPx: 6 });
    S.walker({ role: 'Spectator going up', costume: crowdCos(524 + (s > 0 ? 5 : 0)), route: [[s * 67.8, 16.9], [s * 64.2, 19.6], [s * 67.8, 22.35], [s * 64.2, 25.5], [s * 67.8, 28.6], [s * 64.2, 31.3], [s * 67.8, 33.95], [s * 64.4, 33.95], [s * 63.9, 34.6]], mode: 'restart', gap: 6, speed: 1.0, z: 30, minPx: 6 });
  });
  S.person({ role: 'Lovers', note: 'Holding hands at the arch, 11 m above the piazza', costume: C.cos.woman(530), at: [-74.6, 10.6], facing: -1, pose: 'lean', minPx: 4 });
  S.person({ role: 'Lovers', costume: C.cos.citizen(531), at: [-74.0, 10.6], facing: -1, pose: 'talk', minPx: 4 });
  S.walker({ role: 'Fig seller', note: 'Dried figs from a basket, two for a quadrans', costume: C.cos.vendor(532), carry: 'basket', route: [[-64.5, 10.6], [-72, 10.6]], mode: 'pingpong', speed: 0.7, stops: [{ i: 1, dur: 5, pose: 'talk' }], minPx: 6 });
  S.person({ role: 'Boy', note: 'Peeing against a pier, and about to be shouted at', costume: CO.romanPleb(533, { child: true, build: 0.66 }), at: [-70.2, 10.6], facing: -1, pose: 'stand', minPx: 5 });
  S.person({ role: 'Custodian', note: 'Shouting at a boy for using the pier as a latrine', costume: C.cos.soldier(534), at: [-68.4, 10.6], facing: -1, pose: function (t) { return XS.loop(t, 6) < 0.5 ? 'point' : 'talk'; }, minPx: 4 });
  S.walker({ role: 'Water carrier', note: 'A yoke and two buckets of fountain water', costume: C.cos.slave(535), carry: 'pail', route: [[64.2, 10.6], [75, 10.6]], mode: 'pingpong', speed: 0.6, minPx: 6 });

  /* r4: level III ambulacrum (south, floor 22.35) and the north passage bay on level II were nearly empty at close zoom:
     a sign-painter on a ladder brushing the next games' notice on the wall, a queue at the stair head, a water seller,
     a lamp boy, a man mending a cushion; north: a cake seller, two friends, a mother and child, a painted notice */
  var GH = S.C.col;
  S.back({ z: 32, name: 'level III notices', bbox: [-76, 22.3, 56, 31], minPx: 6 }, function (g) {
    var INK = XS.INK;
    /* painted programme of the games (an edictum munerum) on whitewash, south level III; the frieze at the springing */
    g.rect(-74.9, 25.4, 3.0, 1.6, { fill: '#f4efe2', stroke: INK, lw: 'fine' });
    if (g.px > 10) { var c = g.ctx; c.beginPath(); for (var i = 0; i < 5; i++) { var y = 26.75 - i * 0.28, w = i === 0 ? 2.4 : 2.6 - (i % 2) * 0.5; c.moveTo(-74.75, y); c.lineTo(-74.75 + w, y); } g.paint({ stroke: '#a8402e', lwWorld: i ? 0.07 : 0.12, minLw: 1 }); }
    g.rect(-75.5, 29.2, 4.9, 0.26, { fill: '#6f8fb0', alpha: 0.75 }); g.rect(-75.5, 29.5, 4.9, 0.06, { fill: '#c9a24a', alpha: 0.8 });
    g.rect(-70.4, 29.2, 2.2, 0.26, { fill: '#a8432f', alpha: 0.75 });
    /* ladder against the wall for the painter, a pot of red paint */
    g.line(-72.0, 22.35, -71.7, 26.0, { stroke: GH.timber, lw: 1.4 }); g.line(-71.6, 22.35, -71.3, 26.0, { stroke: GH.timber, lw: 1.4 });
    if (g.px > 8) for (var r = 1; r < 12; r++) { var yy = 22.35 + r * 0.3, d = r * 0.3 / 3.65 * 0.3; g.line(-72.0 + d, yy, -71.6 + d, yy, { stroke: GH.timber, lw: 'fine' }); }
    g.rect(-72.6, 22.35, 0.22, 0.2, { fill: '#a8402e', stroke: INK, lw: 'hair' });
    /* north level II passage bay: a painted notice on the brick and a lamp on a bracket */
    g.rect(58.2, 11.9, 2.2, 1.2, { fill: '#f4efe2', stroke: INK, lw: 'fine' });
    if (g.px > 10) { var c2 = g.ctx; c2.beginPath(); for (var q = 0; q < 4; q++) { c2.moveTo(58.35, 12.85 - q * 0.24); c2.lineTo(58.35 + (q ? 1.6 + (q % 2) * 0.3 : 1.9), 12.85 - q * 0.24); } g.paint({ stroke: '#a8402e', lwWorld: 0.06, minLw: 1 }); }
    g.line(61.8, 12.6, 62.2, 12.6, { stroke: '#1d1a1c', lw: 1.5 }); g.ellipse(62.1, 12.66, 0.12, 0.05, { fill: GH.bronze, stroke: INK, lw: 'hair' }); g.circle(62.18, 12.76, 0.05, '#ffcf5a');
  });
  S.person({ role: 'Sign painter (scriptor)', note: 'Brushing up the notice of the next games: the giver, the number of pairs, "awnings and sprinkling"', costume: CO.romanPleb(640, { garmentColor: '#d9cdb0' }), at: [-71.55, 25.1], facing: -1, pose: function (t) { return XS.loop(t, 4) < 0.6 ? 'reach' : 'inspect'; }, prop: 'wand', propColor: '#a8402e', minPx: 5 });
  S.person({ role: 'Water seller', note: 'Cold water from the fountain, a copper a cup', costume: C.cos.slave(641), at: [-73.6, 22.35], facing: 1, carry: 'pail', pose: function (t) { return XS.loop(t, 10) < 0.3 ? 'talk' : 'stand'; }, minPx: 5 });
  [0, 1, 2].forEach(function (j) { S.person({ role: 'Spectator in the queue', note: 'Waiting at the stair head: the summa fills last and the stairs are narrow', costume: crowdCos(642 + j), at: [-69.4 + j * 0.75, 22.35], facing: 1, pose: ['stand', 'talk', 'lean'][j], scale: [1, 0.96, 1.02][j], minPx: 5 }); });
  S.person({ role: 'Lamp boy', note: 'Trimming the wicks before the afternoon', costume: CO.romanSlave(645, { child: true, build: 0.7 }), at: [-75.0, 22.35], facing: 1, pose: 'pointUp', minPx: 5 });
  S.person({ role: 'Cushion mender', note: 'Restuffing hired cushions with straw on the floor', costume: CO.romanPleb(646, { garmentColor: '#8a7558' }), at: [-70.9, 22.35], facing: -1, pose: 'sitGround', minPx: 6 });
  S.person({ role: 'Cake seller', note: 'Honey cakes on a tray: the north stair gets the late crowd', costume: C.cos.vendor(650), at: [57.4, 10.6], facing: 1, carry: 'tray', pose: function (t) { return XS.loop(t, 8) < 0.35 ? 'talk' : 'stand'; }, minPx: 5 });
  S.person({ role: 'Spectator', note: 'Reading the notice of the next games', costume: crowdCos(651), at: [59.0, 10.6], facing: -1, pose: 'read', minPx: 5 });
  S.person({ role: 'Spectator', costume: crowdCos(652), at: [60.0, 10.6], facing: -1, pose: 'talk', minPx: 5 });
  S.person({ role: 'Mother', note: 'Taking her son up to the women’s tier', costume: C.cos.woman(653), at: [61.4, 10.6], facing: 1, pose: 'stand', minPx: 5 });
  S.person({ role: 'Child', costume: CO.romanPleb(654, { child: true, build: 0.66 }), at: [61.9, 10.6], facing: -1, pose: 'point', minPx: 5 });

  /* ---------------- ST1 Gaius finds his seat (150 s) ---------------- */
  var g12 = rowSeat('media', 12, -1, 0.6);
  S.story({ name: 'Gaius finds his seat', loop: 150, actors: { g: { name: 'Gaius Valerius', role: 'Citizen with a bone token', costume: C.cos.citizen(601), z: 45 } }, script: function (a) {
    a.g.at(-140, GP, 1).note('Off to the games with his token: entrance I, wedge 3, row 12').walkTo(-100.4, GP, { speed: 1.05 })
      .pose('eat', 6, { note: 'A sausage from the stall on the way in', facing: -1 })
      .walkTo([[-95.5, GP], [-80.5, GP]], { speed: 1.2 }).pose('stand', 3, { note: 'In the queue at the numbered arch' })
      .walkTo([[-79.6, GP], [-78.4, 0], [-73.6, 0]], { speed: 1.2 }).pose('read', 3, { note: 'The usher reads his token and points to the stair' })
      .walkTo([[-61, 0], [-54.6, 5.1]], { speed: 1.2 }).pose('lean', 2, { note: 'A breather on the landing' })
      .walkTo([[-53.3, 5.1], [-46.8, 10.6], [-53, 10.6], [-61, 16.9], [-61.3, 16.9], [-53.5, 18.92], [-51.4, 18.92]], { speed: 1.2 })
      .pose('drink', 3, { note: 'Water at the fountain on the gangway', facing: 1 })
      .walkTo([[-50.4, 18.92], [g12[0], g12[1] + 0.44]], { speed: 1.0, note: 'Down the steps of the wedge to row 12' })
      .teleport(g12[0], g12[1]).pose('sit', 40, { note: 'Row 12, 16 m above the sand. Seat found.', facing: 1 }).hide(1);
  } });

  /* ---------------- ST4 Sausages! (100 s) ---------------- */
  S.story({ name: 'Sausages', loop: 100, actors: { v: { name: 'Lupus', role: 'Sausage seller', costume: C.cos.vendor(611), carry: 'tray', z: 55 } }, script: function (a) {
    var v = a.v.at(-50, 10.6, -1).note('Hot sausages from a tray with a little charcoal box').walkTo([[-53, 10.6], [-61, 16.9], [-61.3, 16.9], [-53.5, 18.92], [-50.6, 18.92]], { speed: 1.0 });
    [15, 10, 5].forEach(function (k) { var r = C.rowXY('media', k); v.walkTo(-(r[0] + 0.35), r[1] + 0.02, { speed: 0.7, note: 'Down the steps of the wedge, calling out' }).pose('reach', 4, { note: 'A coin in, a sausage out', facing: 1 }); });
    var r0 = C.rowXY('media', 0); v.walkTo(-(r0[0] + 0.3), r0[1], { speed: 0.7 }).hide(6).teleport(-50, 10.6);
  } });

  /* ---------------- ST5 water for the top tier (north, 140 s) ---------------- */
  S.story({ name: 'Water for the top tier', loop: 140, actors: { w: { name: 'Eutychus', role: 'Water carrier', costume: C.cos.slave(621), carry: 'pail' } }, script: function (a) {
    a.w.at(69.6, 22.35, 1).note('Filling the buckets at the level III fountain').pose('reach', 6)
      .walkTo([[67.8, 22.35], [64.2, 25.5], [67.8, 28.6], [64.2, 28.6], [67.8, 31.3], [64.2, 33.95], [63.9, 34.6], [64.6, 34.6], [71.2, 39.2], [72.2, 39.2]], { speed: 1.0, note: 'Up four flights to the women’s tier' })
      .pose('reach', 3, { note: 'A ladle of water for each', facing: -1 }).walkTo(72.9, 39.2).pose('reach', 3, { facing: -1 }).walkTo(73.6, 39.2).pose('reach', 3, { facing: -1 })
      .walkTo([[71.2, 39.2], [64.6, 34.6], [63.9, 34.6], [64.2, 33.95], [67.8, 31.3], [64.2, 28.6], [67.8, 28.6], [64.2, 25.5], [67.8, 22.35], [69.6, 22.35]], { speed: 1.1, note: 'Back down for more' });
  } });

  /* ---------------- ST6 awning strip to the roof (north, 160 s) ---------------- */
  var ST6 = {}; for (i = 0; i < 4; i++) ST6['s' + i] = { role: 'Sailor carrying an awning roll', costume: C.cos.sailor(630 + i), carry: 'plank', carryColor: col.linen };
  ST6.s0.name = 'Tertius';
  S.story({ name: 'Awning strip to the roof', actors: ST6, script: function (a) {
    for (var j = 0; j < 4; j++) {
      var d = j * 1.1, s = a['s' + j];
      s.at(108 + d, GP, -1).wait(j * 0.9).note('Four men to a 6 m roll of sailcloth').walkTo([[79.6 + d * 0.3, GP], [78.4, 0], [66 + d, 0]], { speed: 1.0 })
        .hide(10).teleport(64.2 + d * 0.15, 10.6).walkTo([[67.8, 13.75], [64.2, 16.9], [67.8, 16.9], [64.2, 19.6], [67.8, 22.35], [64.2, 25.5], [67.8, 28.6], [64.2, 28.6], [67.8, 31.3], [64.2, 33.95], [63.9, 34.6], [64.6, 34.6], [71.2, 39.2], [72.6 - d * 0.5, 39.2]], { speed: 0.9, note: 'Up the switchback stairs to level IV' })
        .carry(null).pose(j < 2 ? 'haul' : 'pointUp', 12, { note: 'Hoisting the roll through the roof hatch on a gin block', facing: 1 })
        .walkTo([[74.6, 39.2]], { speed: 0.8 }).walkTo([[73.4, 42.6]], { speed: 0.5 }).walkTo(70.5 - d, 42.6, { speed: 0.9 }).pose('crouch', 6, { note: 'Laying the roll ready on the terrace' })
        .walkTo([[73.4, 42.6]], { speed: 0.8 }).walkTo([[74.6, 39.2]], { speed: 0.5 }).walkTo([[71.2, 39.2], [64.6, 34.6]], { speed: 1.0 }).hide(4).teleport(108 + d, GP).carry('plank', undefined, col.linen);
    }
  } });
  /* the roll itself rides the gin-block rope while the four men haul (read from Tertius's current step) */
  var tert = null, hoist0 = -1;
  S.mid({ z: 47, name: 'gin block', bbox: [72.4, 39, 74.4, 45.8], minPx: 5 }, function (g, t) {
    if (!tert) S.people.forEach(function (p) { if (p.name === 'Tertius') tert = p; });
    var hoisting = tert && tert.st && tert.st.note === 'Hoisting the roll through the roof hatch on a gin block' && !tert.st.hidden;
    if (hoisting) { if (hoist0 < 0 || t < hoist0 || t - hoist0 > 13) hoist0 = t; } else hoist0 = -1;
    var f = hoist0 >= 0 ? XS.clamp((t - hoist0) / 12, 0, 1) : -1;
    g.line(73.4, 39.2, 73.4, 43.1, { stroke: col.rope, lw: 'hair' });
    g.poly([72.9, 42.6, 73.4, 43.25, 73.9, 42.6], { stroke: col.timberDk, lw: 'fine' });   // the sheer legs over the hatch
    g.circle(73.4, 43.1, 0.1, { fill: col.timberDk, stroke: INK, lw: 'hair' });
    if (f >= 0) { var y0 = 39.25 + 2.0 * XS.ease(f, 'inOut'); g.line(73.4, y0 + 1.5, 73.4, 43.1, { stroke: col.rope, lw: 'fine' });
      g.rrect(73.22, y0, 0.36, 1.5, 0.12, { fill: col.linen, stroke: INK, lw: 'fine' }); g.line(73.22, y0 + 0.5, 73.58, y0 + 0.5, { stroke: col.awnRed, lw: 'fine' }); g.line(73.22, y0 + 1.0, 73.58, y0 + 1.0, { stroke: col.rope, lw: 'hair' }); }
  });

  /* ---------------- ST7 the signal chain (south, 60 s, in step with the herald) ---------------- */
  S.story({ name: 'The signal chain', loop: 60, actors: { r: { name: 'Celer', role: 'Runner', costume: C.cos.slave(641) } }, script: function (a) {
    a.r.at(-29.8, 0, 1).note('Watching the herald’s staff from the senators’ corridor').pose('lookout', 2.5)
      .runTo(-28.7, 0, { note: 'The staff is down: run!' }).hide(1.2).teleport(-25.6, 0).runTo(-25.9, 0).hide(3.5, { note: 'Down the service stair in the wall' }).teleport(-22.2, -6)
      .runTo(-21.4, -6).pose('point', 3, { note: 'Shouting the order to the overseer of lift XIV', facing: 1 }).wait(3, 'stand', { note: 'Catching his breath' })
      .walkTo(-22.4, -6).hide(4).teleport(-29.8, 0).wait(1, 'stand').note('Back at his post');
  } });

  /* ---------------- ST8 the late senator (north, 110 s) ---------------- */
  S.story({ name: 'The late senator', loop: 110, actors: {
      sen: { name: 'Titus Pomponius', role: 'Senator, late', costume: C.cos.senator(651) },
      sl: { name: 'Davus', role: 'His slave', costume: C.cos.slave(652), carry: 'box' } },
    script: function (a) {
      a.sen.at(87.2, GP, -1).note('Out of his litter').pose('stand', 2).walkTo([[79.6, GP], [78.4, 0], [31.2, 0], [30.9, 0], [27.4, 3.95], [26.15, 3.95]], { speed: 1.1, note: 'Straight along the passage to the senators’ stair' })
        .wait(3, 'stand').pose('sit', 40, { note: 'On his own stool on the podium, 4 m above the sand', facing: -1 }).walkTo([[27.4, 3.95], [30.9, 0], [32, 0]], { speed: 1.0 }).hide(8).teleport(87.2, GP);
      a.sl.at(88.2, GP, -1).pose('stand', 2).walkTo([[79.6, GP], [78.4, 0], [31.2, 0], [30.9, 0], [27.4, 3.95], [25.8, 3.95]], { speed: 1.1, note: 'Carrying the cushion and the folding stool' })
        .carry(null).pose('crouch', 2.5, { note: 'Unfolding the stool on the second platform', facing: 1 }).walkTo([[27.4, 3.95], [30.9, 0], [30.2, 0]], { speed: 1.0 }).pose('stand', 36, { note: 'Waiting in the corridor', facing: 1 })
        .carry('box').walkTo([[30.9, 0], [32, 0]]).until(a.sen.time() - 0.5, 'stand').teleport(88.2, GP);
    } });
  S.mid({ z: 44, name: 'senator stool', bbox: [25.6, 3.9, 26.6, 4.5], minPx: 5 }, function (g) {
    var u = XS.loop(S.t, 110) * 110; if (u < 49 || u > 92) return;
    g.line(25.95, 3.95, 26.35, 4.37, { stroke: col.bronze, lw: 'fine' }); g.line(26.35, 3.95, 25.95, 4.37, { stroke: col.bronze, lw: 'fine' }); g.rect(25.9, 4.37, 0.5, 0.06, { fill: '#7a2a3a', stroke: INK, lw: 'hair' });
  });

  /* ---------------- ST9 cutpurse (south ambulacrum, 45 s) ---------------- */
  S.story({ name: 'Cutpurse', loop: 45, actors: {
      fat: { name: 'Gnaeus Scaurus', role: 'Prosperous citizen', costume: CO.romanCitizen(661, { bulk: 1.3 }) },
      boy: { role: 'Cutpurse', costume: CO.romanPleb(662, { build: 0.82, garmentColor: '#6b5d50' }) },
      sol: { name: 'Rufus', role: 'Soldier, urban cohort', costume: C.cos.soldier(663) } },
    script: function (a) {
      a.fat.at(-76, 0, 1).note('Pushing through the crowd at the fountain').walkTo(-69.6, 0, { speed: 0.7 }).pose('drink', 6).pose('point', 4, { note: 'His purse! Thief!', facing: -1 }).walkTo(-62, 0, { speed: 0.7 }).hide(20).teleport(-76, 0);
      a.boy.at(-77, 0, 1).note('Trailing a fat purse').walkTo(-70.3, 0, { speed: 0.7 }).pose('reach', 1.5, { note: 'A quick hand in the crush at the fountain' })
        .runTo([[-78.4, 0], [-79.6, GP], [-112, GP]], { note: 'Away through the arch and into the crowd' }).hide(30);
      a.sol.at(-70.8, 0, 1).note('Leaning on the pier, half asleep').pose('lean', 14).runTo([[-78.4, 0], [-79.6, GP], [-95, GP]], { note: 'After him!' })
        .pose('lean', 3, { note: 'Lost him at the bollards' }).walkTo([[-79.6, GP], [-78.4, 0], [-70.8, 0]], { speed: 1.0, note: 'Walking back' }).face(1).wait(8, 'lean');
    } });

  /* ---------------- ST13 jugs at the Meta Sudans (south piazza, 75 s) ---------------- */
  S.story({ name: 'Jugs at the Meta Sudans', loop: 75, actors: {
      w: { name: 'Prima', role: 'Woman fetching water', costume: CO.romanWoman(671, { garmentColor: '#9a8a6a' }), carry: 'jug' },
      c: { role: 'Her son', costume: CO.romanPleb(672, { child: true, build: 0.6 }) } },
    script: function (a) {
      a.w.at(-142, GP, 1).walkTo(-127.0, GP, { speed: 1.0, note: 'To the fountain with a jug on her hip' }).pose('reach', 6, { note: 'Filling the jug at the basin rim' }).pose('point', 2.5, { note: 'Swatting her son for splashing', facing: -1 })
        .walkTo(-142, GP, { speed: 1.0 }).wait(10, 'talk');
      a.c.at(-141, GP, 1).walkTo(-128.2, GP, { speed: 1.0 }).pose('reach', 5, { note: 'Splashing the water' }).pose('crouch', 3.5).walkTo(-141.5, GP, { speed: 1.4 }).wait(10, 'stand');
    } });
  S.walker({ critter: 'dog', role: 'Stray dog', note: 'Lapping at the basin overflow', route: [[-110.4, GP], [-108.6, GP]], mode: 'pingpong', speed: 0.5, stops: [{ i: 0, dur: 9, pose: 'stand' }], minPx: 4 });

  /* ---------------- ZX1 south piazza: stall keepers, customers, the queue ---------------- */
  (C.STALLS || []).forEach(function (st, j) {
    S.person({ role: 'Stall keeper (' + st[1] + ')', note: st[1] === 'souvenirs' ? 'Glass cups moulded with gladiators’ names, clay lamps with fighting pairs' : st[1] === 'fortunes' ? 'Telling fortunes: who will win this afternoon?' : 'Selling ' + st[1] + ' to the crowd going in',
      costume: C.cos.vendor(680 + j), at: [st[0] + 0.3, GP], facing: 1, z: 30, pose: function (t) { return XS.loop(t + j * 3, 8) < 0.3 ? 'reach' : st[1] === 'sausages' ? 'stir' : 'talk'; }, minPx: 6 });
    if (j % 2 === 0) S.person({ role: 'Customer', costume: crowdCos(690 + j), at: [st[0] + 1.6, GP], facing: -1, pose: j % 4 ? 'talk' : 'eat', minPx: 6 });
  });
  S.person({ role: 'Barber', note: 'A shave on the piazza before the games', costume: C.cos.vendor(699), at: [-85.2, GP], facing: -1, pose: 'reach', prop: 'tool', minPx: 4 });
  S.person({ role: 'Customer', costume: C.cos.citizen(700), at: [-85.9, GP], facing: 1, pose: 'sit', minPx: 4 });
  for (i = 0; i < 9; i++) S.person({ role: 'Spectator in the queue', costume: crowdCos(710 + i), at: [-81.0 - i * 0.62, GP], facing: 1, pose: function (t) { return XS.loop(t + i, 14) < 0.2 ? 'talk' : 'stand'; }, z: 40 + (i % 3), minPx: 6 });
  for (i = 0; i < 8; i++) S.walker({ role: 'Spectator', costume: crowdCos(720 + i), route: [[-146 + i * 3, GP], [-96, GP]], mode: 'pingpong', speed: 0.8 + hash(i, 7) * 0.5, offset: i * 6, z: 30 + i, minPx: 6,
    stops: [{ i: 1, dur: 4 + i, pose: i % 2 ? 'talk' : 'stand' }] });

  /* ---------------- ZX2 north piazza: litter bearers, sailors at the store, wreath seller, mule man, idlers ---------------- */
  for (i = 0; i < 6; i++) S.person({ role: 'Litter bearer', note: 'Waiting for their master, who is inside watching', costume: CO.romanSlave(730 + i, { garmentColor: '#b8402f' }), at: [124.5 + i * 1.15 + (i > 2 ? 1.4 : 0), GP], facing: i % 2 ? 1 : -1, pose: i % 3 ? 'sitGround' : 'talk', z: 30, minPx: 6 });
  for (i = 0; i < 4; i++) S.person({ role: 'Sailor, ground store', note: i === 0 ? 'Splicing a new hauling line' : 'Coiling rope for the roof crews', costume: C.cos.sailor(740 + i), at: [101 + i * 2.3, GP], facing: i % 2 ? 1 : -1, pose: ['crouch+inspect', 'haul', 'stir', 'carryStand'][i], carry: i === 3 ? 'barrel' : undefined, minPx: 6 });
  S.person({ role: 'Wreath seller', note: 'Wreaths and palm branches for the winners’ fans', costume: C.cos.vendor(750), at: [118.6, GP], facing: -1, pose: function (t) { return XS.loop(t, 9) < 0.3 ? 'reach' : 'talk'; }, minPx: 6 });
  S.person({ role: 'Customer', costume: crowdCos(751), at: [117.2, GP], facing: 1, pose: 'point', minPx: 6 });
  S.person({ role: 'Mule man', note: 'Watering a mule at the trough', costume: CO.romanPleb(752), at: [91.6, GP], facing: -1, pose: 'stand', minPx: 6 });
  S.person({ critter: 'horse', critterOpts: { h: 1.35, color: '#7a6a58' }, role: 'Mule', note: 'Drinking at the stone trough', at: [89.9, GP], facing: -1, pose: 'stand', minPx: 6 });
  for (i = 0; i < 6; i++) S.walker({ role: 'Passer-by', costume: crowdCos(760 + i), route: [[96 + i * 2, GP], [146 - i * 3, GP]], mode: 'pingpong', speed: 0.7 + hash(i, 9) * 0.5, offset: i * 7, z: 30 + i, minPx: 6 });
});
