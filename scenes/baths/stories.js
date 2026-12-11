/* BATHS part — the long stories of dossier 5.3 that cross several zones: S1 Marcus's circuit, S8 old Gaius, S9 the
   cake-seller, S10 the diver boy; plus the roof-world (Z23) people and the birds.
   Conventions: "hide at a back door, reappear at its partner" (BD12 4.6 <-> BD13 16.0, BD4 60.6 <-> BD5 79.0,
   BD6 83.5 <-> BD7 93.4); nobody walks across the natatio: they hide for 3 s while going round behind it. */
XS.part('baths', function (S) {
  var K = XS.kit, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, cyc = B.cyc, sin = Math.sin, F = B.FFL;
  var TO_N = [[51.1, 0], [51.4, 0.15], [54.7, 0.15], [55.4, 0.45]], FROM_N = [[54.7, 0.15], [51.4, 0.15], [51.1, 0], [48.4, 0]];

  /* ---------------- S1 Marcus takes the whole bath (two actors: dressed / in a towel) ---------------- */
  S.story({ name: 'S1 Marcus', offset: 0, actors: {
    m1: { name: 'Marcus Vettius Celer', role: 'Bather (a wool merchant)', costume: cos.tunic(800, { garmentColor: '#e9dfc8', cape: '#8b6a48' }) },
    m2: { name: 'Marcus Vettius Celer', role: 'Bather (a wool merchant)', costume: cos.bather(800) },
    sl: { name: 'Pusio', role: 'His slave boy', costume: cos.boy(801, { garmentColor: '#8d8a84' }), carry: 'laundry' } }, script: function (a) {
    a.m1.at(-8.3, 0, 1).note('Crossing the street on the stepping stones').walkTo(-2.0, 0, { speed: 1.2 }).pose('inspect', 2, { note: 'A glance at the fountain' })
      .walkTo([[-0.1, 0], [0.3, 0.15], [2.6, 0.15]]).pose('reach', 3, { note: 'Paying the quadrans at the door' }).walkTo(4.6, 0.15).hide(6).teleport(16.0, 0.15).walkTo(17.2, 0.15);
    var tArr = a.m1.time();
    a.m1.pose('reach', 2, { note: 'Handing his cloak to his slave' }).walkTo([[18.9, 0], [28.3, 0]]).pose('cheer', 3, { note: 'Joining the follis game' }).pose('reach', 3).pose('cheer', 3).pose('reach', 3).pose('cheer', 3).pose('stand', 3).pose('reach', 3).pose('cheer', 3);
    var tF = a.m1.time();
    a.m1.walkTo(35.6, 0, { note: 'Off to the baths, wiping his face' }).hide(3).teleport(48.4, 0).walkTo(TO_N.concat([[57.0, 0.45]]));
    var tD = a.m1.time();
    a.m1.pose('stand', 12, { note: 'Being oiled and scraped by his slave' }).walkTo([[59.5, 0.45], [63.8, 0.45]]).pose('strap', 8, { note: 'Undressing: his tunic goes into niche VI' });
    var T1 = a.m1.time();
    a.m2.at(63.8, 0.45, -1).hide(T1).note('In his towel now').walkTo(60.6, 0.45).hide(3).teleport(79.0, 0.45).walkTo(80.6, 0.45).pose('sit', 18, { note: 'Warming up on a bronze bench in the tepidarium' })
      .walkTo(83.2, 0.45).pose('reach', 1.5, { note: 'Stepping into wooden clogs' }).walkTo(83.5, 0.45).hide(4).teleport(93.4, 0.45).walkTo(92.9, 0.45).pose('inspect', 5, { note: 'Splashing his face at the labrum' })
      .walkTo([[102.5, 0.45], [102.8, 0.75], [103.3, 1.10], [103.7, 0.36]], { note: 'Into the hot pool' }).pose('sit', 25, { note: 'Up to his shoulders at 40 degrees' })
      .walkTo([[103.3, 1.10], [102.8, 0.75], [102.5, 0.45], [100.5, 0.45]]);
    var tS = a.m2.time();
    a.m2.pose('stand', 8, { note: 'Scraped down once more' }).walkTo(93.4, 0.45).hide(4).teleport(83.5, 0.45).walkTo([[84.5, 0.45], [86.0, 0.45]], { note: 'Into the dry heat of the laconicum' }).pose('sit', 12, { note: 'Sweating in dry air at 55 degrees' })
      .walkTo([[84.5, 0.45], [79.0, 0.45]]).hide(3).teleport(60.6, 0.45).walkTo([[71.4, 0.45], [72.5, 0.45]], { note: 'To the cold plunge' }).pose('cheer', 1, { note: 'A deep breath...' })
      .teleport(74.2, 0.23).pose('tread', 8, { note: 'In! About 15 degrees' }).teleport(72.8, 0.05).walkTo([[72.4, 0.45], [71.4, 0.45], [64.5, 0.45]]).pose('strap', 9, { note: 'Drying off' });
    var T2 = a.m2.time(); a.m2.hide(1);
    a.m1.hide(T2 - a.m1.time()).teleport(64.5, 0.45).note('Dressed, and going home').walkTo([[59.5, 0.45], [55.4, 0.45]].concat(FROM_N)).hide(3).teleport(35.6, 0).walkTo([[18.9, 0], [18.6, 0.15], [16.0, 0.15]]).hide(6)
      .teleport(4.6, 0.15).walkTo(2.0, 0.15).pose('eat', 4, { note: 'A sausage from the hatch on the way out' }).walkTo([[0.3, 0.15], [-0.1, 0], [-9.5, 0]]).hide(10);
    /* the slave boy meets him at the portico and is there whenever he needs scraping */
    a.sl.at(17.9, 0.15, -1).hide(tArr).note('Waiting with the bath kit').until(tF, 'carryStand', { note: 'Minding his master\'s cloak while he plays' })
      .walkTo(35.6, 0, { speed: 1.4 }).hide(3).teleport(48.4, 0).walkTo(TO_N.concat([[57.5, 0.45]]), { speed: 1.4 }).until(tD, 'stand').pose('reach', 12, { facing: -1, prop: 'strigil', note: 'Oiling and scraping his master' })
      .walkTo(64.9, 0.45).until(T1, 'carryStand', { note: 'Putting the clothes into niche VI' }).hide(tS - 1.5 - T1).teleport(100.9, 0.45).until(tS, 'stand').pose('reach', 8, { facing: -1, prop: 'strigil', note: 'Strigil work: long strokes down the back' })
      .hide(T2 - a.sl.time()).teleport(64.9, 0.45).pose('carryStand', 9, { note: 'Holding the towel' }).walkTo([[59.5, 0.45], [55.4, 0.45]].concat(FROM_N)).hide(3).teleport(35.6, 0).walkTo([[18.9, 0], [18.6, 0.15], [16.0, 0.15]]).hide(6)
      .teleport(4.6, 0.15).walkTo(2.6, 0.15).wait(4, 'stand').walkTo([[0.3, 0.15], [-0.1, 0], [-9.3, 0]]).hide(10);
  } });

  /* ---------------- S8 old Gaius does it gently (master and elderly slave share one route) ---------------- */
  function gaius(x, slave) { var st = slave ? 'stand' : null, sp = { speed: 0.6 };
    x.at(16.0, 0.15, 1).wait(slave ? 1.6 : 0, 'stand').walkTo([[18.6, 0.15], [18.9, 0], [35.6, 0]], sp);
    if (slave) x.walkTo(35.2, 0, sp).pose('carryStand', 27.7, { note: 'Holding the towel at the pool edge' }).walkTo(35.6, 0, sp);
    else x.walkTo([[36.2, -0.35], [36.6, -0.7], [37.0, -1.05]], { speed: 0.4, note: 'Lowering himself in, one step at a time' }).pose('stand', 15, { note: 'Chest-deep and content' }).walkTo([[36.6, -0.7], [36.2, -0.35], [35.6, 0]], { speed: 0.4 });
    x.pose(slave ? 'reach' : 'strap', 5, { note: slave ? 'Towelling his master' : 'Being towelled' }).hide(3).teleport(48.4, 0).walkTo([[51.1, 0], [51.4, 0.15], [slave ? 52.0 : 52.6, 0.15]], sp)
      .pose(slave ? 'stand' : 'sit', 20, { note: slave ? 'Waiting' : 'Resting on the portico bench' }).pose(slave ? 'stand' : 'listen', 6, { note: slave ? 'Listening too' : 'The doctor says: warm room only, no hot room at his age' })
      .walkTo([[54.7, 0.15], [55.4, 0.45], [59.5, 0.45], [60.6, 0.45]], sp).hide(3).teleport(79.0, 0.45).walkTo(slave ? 81.6 : 81.0, 0.45, sp)
      .pose(slave ? 'stand' : 'sit', 30, { note: slave ? 'Fanning his master' : 'Thirty minutes in the tepidarium. Celsus advised the frail to go easy.' })
      .walkTo(79.0, 0.45, sp).hide(3).teleport(60.6, 0.45).walkTo([[59.5, 0.45], [55.4, 0.45]].concat(FROM_N), sp).hide(3).teleport(35.6, 0).walkTo([[18.9, 0], [18.6, 0.15], [16.0, 0.15]], sp).hide(slave ? 8.4 : 10);
  }
  S.story({ name: 'S8 Gaius', offset: 60, actors: { g: { name: 'Gaius Numisius', role: 'Old bather, 78', costume: cos.old(810, { garmentColor: '#efe9da' }), prop: 'cane' },
    s: { name: 'Eros', role: 'His elderly slave', costume: cos.slave(811, { hair: '#c9c5bb' }), carry: 'towel' } }, script: function (a) { gaius(a.g, false); gaius(a.s, true); } });

  /* ---------------- S9 the cake-seller's round ---------------- */
  S.story({ name: 'S9 cake-seller', offset: 25, actors: { c: { name: 'Sabina', role: 'Cake-seller (crustularia)', costume: cos.seller(820, { hatColor: '#b5483a' }), carry: 'tray' } }, script: function (a) {
    var sell = { note: 'Crying her wares: honey-cakes, sesame rings, warm from the oven' };
    a.c.at(4.0, 0.15, 1).walkTo(4.6, 0.15).hide(6).teleport(16.0, 0.15).walkTo([[18.6, 0.15], [18.9, 0], [22, 0]]).pose('carryStand', 5, sell).walkTo(29, 0).pose('carryStand', 5, sell).walkTo(34.5, 0).pose('carryStand', 5, sell)
      .walkTo(35.6, 0).hide(3).teleport(48.4, 0).walkTo(49.5, 0).pose('carryStand', 5, sell).walkTo(TO_N.concat([[59.5, 0.45], [65.0, 0.45]])).pose('talk', 6, { note: 'Seneca heard the sausage man, the pastry-cook and the hawkers each crying his wares with his own tune' })
      .walkTo([[59.5, 0.45], [55.4, 0.45]].concat(FROM_N)).hide(3).teleport(35.6, 0).walkTo([[18.9, 0], [18.6, 0.15], [16.0, 0.15]]).hide(6).teleport(4.6, 0.15).walkTo(4.0, 0.15).pose('stand', 10, { note: 'Fetching a fresh tray' });
  } });

  /* ---------------- S10 the diver boy and the ring ---------------- */
  S.story({ name: 'S10 diver', loop: 100, offset: 12, actors: { m: { name: 'Lucius Popidius', role: 'Bather who dropped his ring', costume: cos.bather(830) }, b: { name: 'Felicio', role: 'Diving boy', costume: cos.boyB(831) } }, script: function (a) {
    a.m.at(76.6, 0.45, -1).pose('point', 9, { note: 'His ring slipped off in the cold pool' }).pose('cheer', 2, { note: 'There it is!' }).pose('reach', 2, { note: 'Tipping the boy a coin' }).pose('stand', 87, { note: 'Ring back on. Tighter this time.' });
    a.b.at(75.6, 0.45, -1).pose('stand', 1.5, { note: 'Taking a deep breath' }).teleport(75.2, -0.6).pose('swim', 1.2, { note: 'Diving down' }).teleport(74.8, -0.75).pose('crawl', 2.5, { note: 'Feeling along the bottom' })
      .teleport(74.8, 0.23).pose('wave', 3.8, { note: 'Found it! Holding it up' }).teleport(76.3, 0.45).pose('reach', 2, { note: 'One coin earned' }).walkTo(71.4, 0.45, { speed: 2.4, note: 'Running off to show the other boys' }).hide(70).walkTo(75.6, 0.45, { speed: 1.2 });
  } });

  /* ---------------- Z23 the roof-world ---------------- */
  S.back({ z: -10, name: 'roof ladder + tiles', bbox: [58.6, 5.5, 67, 8.5], minPx: 4 }, function (g) {
    K.ladder(g, 59.05, 5.62, 8.1, { x1: 59.45, color: 'timber' }); K.crate(g, 65.9, 8.1, 0.5, 0.25, {}); K.bucket(g, 63.4, 8.1, { size: 0.26, color: 'timber' });
    if (g.px > 16) for (var i = 0; i < 5; i++) g.rect(65.95, 8.35 + i * 0.05, 0.4, 0.04, { fill: C.terra, stroke: INK, lw: 'hair' });
    g.line(55.3, 6.5, 58.7, 6.4, { stroke: '#8b6a48', lw: 'fine' }); g.rect(55.2, 5.62, 0.06, 0.95, '#6b4a2a'); g.rect(58.7, 5.62, 0.06, 0.85, '#6b4a2a');
  });
  S.mid({ z: 30, name: 'towels on the line', bbox: [55.2, 5.6, 58.9, 6.6], minPx: 6 }, function (g) { var t = g.t, i;
    for (i = 0; i < 5; i++) { var x = 55.6 + i * 0.62, w = 0.03 * sin(t * 2.2 + i), y0 = 6.48 - i * 0.02; g.poly([x, y0, x + 0.45, y0, x + 0.45 + w * 4, y0 - 0.5, x + w * 3, y0 - 0.55], { fill: ['#efe9da', '#e9dfc8', '#cfe0e6', '#f4f1e8', '#e6c070'][i], stroke: INK, lw: 'hair' }); } });
  P(S, 64.3, 8.1, 'kneel+hammer', cos.worker(840), 1, 'Roofer', 'Bedding a new tegula in mortar where a cracked one came off.', { z: 40 });
  P(S, 65.4, 8.1, cyc([['reach', 3], ['carryStand', 3]]), cos.worker(841), -1, 'Roofer', 'Passing tiles from the stack.', { z: 40 });
  P(S, 57.3, 5.62, cyc([['reach', 3], ['stand', 2], ['reach', 2]]), cos.boy(842, { garmentColor: '#e9dfc8' }), 1, 'Towel-boy', 'Pegging wet towels on the line on the terrace. They dry in an hour in this sun.', { z: 32 });
  P(S, 99.2, 8.2, 'scrub', cos.slave(843), 1, 'Slave', 'Scrubbing soot out of a vent pot: a blocked vent chokes the whole hypocaust.', { z: 40 });
  S.flock({ kind: 'bird', n: 12, area: [55, 8.2, 135, 12], speed: 1.2, size: 0.32, color: '#8d8a90', seed: 5, minPx: 4 });
  S.flock({ kind: 'bird', n: 6, area: [10, 9, 150, 16], speed: 5, size: 0.26, color: '#2a2e3a', seed: 9, minPx: 3 });
});
