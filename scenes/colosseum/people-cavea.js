/* COLOSSEUM part — the spectators: one profile figure per seat row on both cut profiles (dossier 5.3), senators on
   the podium, Trajan's box and the magistrates' box beyond the cut, and the crowd reactions to arena events
   (a wave travelling from the podium outward at 15 m/s). */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, PI = Math.PI, hash = XS.hash, CO = XS.costume;

  /* ---------------- arena events the crowd reacts to. Returns a reaction name for a figure at distance d (m) from the podium ---------------- */
  C.crowdAt = function (S, d, i) {
    var r = hash(i, 77), tw, a;
    a = C.aT(S, 'bout');
    if (a >= 0) { tw = a - d / 15;
      if (tw > 12 && tw < 14.5 && r < 0.7) return 'half';
      if (tw > 19 && tw < 30) return r < 0.5 ? 'mercy' : r < 0.85 ? 'death' : 'look';
      if (tw > 30 && tw < 32) return 'look';
      if (tw > 32 && tw < 37 && r < 0.75) return 'cheer';
      if (tw > 40 && tw < 52 && r < 0.4) return 'clap';
    }
    a = C.aT(S, 'beasts');
    if (a >= 0) { tw = a - d / 15;
      if (tw > 1 && tw < 3) return 'look';
      if ((tw > 40 && tw < 44 && r < 0.7) || (tw > 46 && tw < 48 && r < 0.5) || (tw > 50 && tw < 53.5 && r < 0.75)) return 'cheer';
      if (tw > 38 && tw < 60 && r < 0.25) return 'point';
    }
    a = C.aT(S, 'mountain');
    if (a >= 0) { tw = a - d / 15; if (tw > 8 && tw < 11 && r < 0.4) return 'point'; if (tw > 24 && tw < 32 && r < 0.7) return 'clap'; }
    a = C.aT(S, 'parade');
    if (a >= 0) { tw = a - d / 15; if (tw > 2 && tw < 38 && r < 0.65) return 'clap'; }
    a = C.aT(S, 'sparsio');
    if (a >= 0) { tw = a - d / 15; if (tw > 2 && tw < 14 && r < 0.45) return 'spray'; if (tw > 7 && tw < 20 && r < 0.16 && d > 12) return 'grab'; if (tw > 20 && tw < 23 && r < 0.05) return 'token'; }
    /* idle bout: two hits in every 14 s exchange */
    if (!S.actionRunning('bout') && !S.actionRunning('beasts')) { var u = XS.loop(S.t - d / 15, 14) * 14; if (((u > 5.2 && u < 6.6) || (u > 8.4 && u < 9.6)) && r < 0.22) return 'cheer'; }
    return null;
  };
  var IDLE = ['sit+talk', 'sit+cheer', 'sit+drink', 'sit+point', 'sit+wave', 'sit+eat', 'sit+clap', 'sit+listen'];
  var REACT = {
    half: { pose: 'stand' }, cheer: { pose: 'cheer' }, clap: { pose: 'sit+clap' }, look: { pose: 'sit+listen' }, point: { pose: 'sit+point' },
    mercy: { pose: 'wave', prop: 'flag', propColor: '#f7f4ec', note: 'Waving a white cloth: let him go' }, death: { pose: 'sit+point', note: 'Jabbing with the thumb: the gesture for death (which way the thumb pointed is not known)' },
    spray: { pose: 'sit+reach', note: 'Face up to the cool saffron spray' }, grab: { pose: 'reach', note: 'Lunging for a gift token' }, token: { pose: 'pointUp', note: 'Holding up a token: a prize to collect' }
  };
  var PODS = { '-1': [[25.25, 3.6]], '1': [[25.25, 3.6]] };   /* r4: the -29.1 senator sat in front of the box balustrade: gone */
  function seated(i, d, idleNote, noWave) {
    var per = 5 + 4 * hash(i, 1), off = hash(i, 2) * 40, dur = 1.5 + hash(i, 3);
    return function (t, S) {
      var ev = C.crowdAt(S, d, i);
      if (ev) { var R = REACT[ev]; if (noWave && (ev === 'mercy' || ev === 'cheer')) R = REACT.clap; return { pose: R.pose, prop: R.prop || undefined, propColor: R.propColor, note: R.note || idleNote }; }
      var u = (t + off) % per;
      if (u < dur) { var k = IDLE[Math.floor(hash(i, Math.floor((t + off) / per)) * IDLE.length)]; if (noWave && (k === 'sit+wave' || k === 'sit+cheer' || k === 'stand')) k = 'sit+clap';
        return { pose: k, prop: k === 'sit+wave' ? 'flag' : k === 'sit+drink' ? 'cup' : k === 'sit+eat' ? undefined : undefined, propColor: '#f7f4ec', note: idleNote }; }
      return { pose: 'sit', prop: undefined, propColor: undefined, note: idleNote };
    };
  }

  /* ---------------- the cut-profile rows ---------------- */
  var BANKS = [
    { b: 'ima', cos: 'knight', role: 'Knight (eques)', note: 'Narrow purple stripes and a gold ring: the 14 rows behind the senators were reserved for knights' },
    { b: 'media', cos: 'citizen', role: 'Roman citizen', note: 'Augustus made the white toga compulsory in this tier' },
    { b: 'summa', cos: 'pullatus', role: 'Spectator (summa cavea)', note: 'Freedmen, foreigners and the poor in dark cloaks, high up on steeper rows' },
    { b: 'wood', cos: 'woman', role: 'Spectator (wooden tier)', note: 'Women watched from the top, under the colonnade, by a law of Augustus' }
  ];
  var n = 0;
  [-1, 1].forEach(function (s) {
    BANKS.forEach(function (B, bi) {
      var b = C.R[B.b], k;
      for (k = 1; k < b.n; k++) (function (k) {
        var i = n++ + (s > 0 ? 500 : 0) + bi * 40, x = b.x + b.tr * k + 0.22 + hash(i, 9) * 0.12, y = b.y + b.ri * (k - 1);
        var d = Math.hypot(x - 24, y - 4.6), cos = C.cos[B.cos](i);
        if (B.b === 'wood' && hash(i, 13) < 0.3) cos = CO.romanPleb(i, { garmentColor: col.pull[i % 5] });            // slaves and the very poor share the top tier
        if (B.b === 'summa' && s > 0 && k > 8 && hash(i, 15) < 0.5) cos.hat = 'straw';                                 // the sunny side: broad straw hats
        S.person({ role: B.role, costume: cos, at: [s * x, y], facing: -s, pose: seated(i, d, B.note), minPx: 2.5 });
      })(k);
    });
    /* podium: three senators per side on folding stools (subsellia); senators brought their own cushions */
    /* r3: only where no box occupant stands right behind them (the boxes are 6.6 m beyond but share the same x) */
    PODS[s].forEach(function (p, j) {
      var i = 700 + j + (s > 0 ? 10 : 0);
      S.person({ role: 'Senator', costume: C.cos.senator(i), at: [s * p[0], p[1]], facing: -s, pose: seated(i, 1, 'Broad purple stripe on the tunic: the podium is for senators, close to the sand', true), minPx: 2.5 });
    });
  });
  S.back({ z: -8, name: 'senators stools', bbox: [-30, 3.5, 30, 4.9], minPx: 5 }, function (g) {
    [-1, 1].forEach(function (s) { PODS[s].forEach(function (p) {
      var x = s * p[0] + s * 0.05; g.line(x - 0.22, p[1], x + 0.22, p[1] + 0.42, { stroke: col.bronze, lw: 'fine' }); g.line(x + 0.22, p[1], x - 0.22, p[1] + 0.42, { stroke: col.bronze, lw: 'fine' });
      g.rect(x - 0.26, p[1] + 0.42, 0.52, 0.06, { fill: '#7a2a3a', stroke: INK, lw: 'hair' }); }); });
    /* names of senatorial seats cut into the parapet coping (close zoom) */
    if (g.px > 40) [-1, 1].forEach(function (s) { g.text(s < 0 ? 'C·IVL·SEV' : 'L·NERAT·PR', s * 24.25, 4.35, { size: 0.08, fill: '#7a6a5a', align: 'center', rot: s * PI / 2 }); });
  });

  /* ---------------- details in the cut rows ---------------- */
  /* Z19: the usher (dissignator) sends a man without the gold ring up to the higher tiers */
  S.story({ name: 'usher', actors: {
      u: { name: 'Hilarus', role: 'Usher (dissignator)', costume: C.cos.usher(801) },
      m: { name: 'Pamphilus', role: 'Freedman in the wrong seat', costume: C.cos.citizen(802) } },
    script: function (a) {
      var r0 = C.rowXY('ima', 4), r1 = C.rowXY('ima', 7);
      a.m.at(-(r0[0] + 0.3), r0[1], 1).note('Sitting among the knights with no gold ring').pose('sit', 14).pose('sit+listen', 5, { note: 'The usher is asking to see his ring' })
        .note('Sent upstairs to the citizens’ tier').walkTo([[-(r0[0] + 0.3), r0[1]], [-(r1[0] + 0.6), r1[1]], [-37.3, 8.98]], { speed: 0.6 }).hide(16).teleport(-(r0[0] + 0.3), r0[1]);
      a.u.at(-37.4, 8.98, 1).note('Checking tokens along the gangway').pose('stand', 6).walkTo([[-(r1[0] + 0.6), r1[1]], [-(r0[0] + 0.9), r0[1]]], { speed: 0.6 }).face(1)
        .pose('point', 5, { note: 'Senators, knights, citizens, the rest: every man in his place by law (the Lex Iulia theatralis)' }).pose('pointUp', 3)
        .walkTo([[-(r1[0] + 0.6), r1[1]], [-37.4, 8.98]], { speed: 0.6 }).until(a.m.time(), 'stand');
    } });
  /* Z20: the cushion renter */
  S.walker({ name: 'Bassus', role: 'Cushion renter', note: 'Six red cushions for hire: marble is hard after four hours', costume: C.cos.vendor(811), carry: 'laundry', carryColor: '#b8402f',
    route: [[37.4, 8.98], [39.6, 8.98], [37.4, 8.98]], speed: 0.5, stops: [{ i: 1, dur: 8, pose: 'talk', note: 'Haggling over the price of a cushion' }] });
  /* Z22: two men betting with coins on the seat between them; a palm-leaf fan */
  (function () {
    var r = C.rowXY('media', 9);
    S.person({ role: 'Gambler', note: 'A bet on the thraex: two sestertii on the seat between them', costume: C.cos.citizen(821), at: [r[0] + 0.5, r[1] - 0.44], facing: 1, pose: function (t) { return XS.loop(t, 9) < 0.3 ? 'sit+point' : 'sit+talk'; }, minPx: 4 });
    var r2 = C.rowXY('media', 5);
    S.person({ role: 'Spectator with a fan', note: 'Fanning himself with a palm leaf in the afternoon sun', costume: C.cos.citizen(822), at: [r2[0] + 0.55, r2[1] - 0.44], facing: -1, pose: 'sit+wave', prop: 'flag', propColor: '#7a9a52', minPx: 4 });
  })();
  /* Z23: bread and olives from a cloth; a gaming board scratched in a seat */
  (function () {
    var r = C.rowXY('summa', 6);
    S.person({ role: 'Spectator', note: 'Sharing bread and olives from a cloth', costume: C.cos.pullatus(831), at: [-(r[0] + 0.5), r[1] - 0.46], facing: -1, pose: 'sit+eat', minPx: 4 });
    S.back({ z: -6, name: 'bread cloth', bbox: [-56, 25, -55, 28], minPx: 14 }, function (g) {
      g.rect(-(r[0] + 0.45), r[1], 0.42, 0.03, { fill: '#e8e0cc', stroke: INK, lw: 'hair' }); g.circle(-(r[0] + 0.3), r[1] + 0.07, 0.06, { fill: '#c89a52', stroke: INK, lw: 'hair' });
      g.dots([-(r[0] + 0.18), r[1] + 0.05, -(r[0] + 0.12), r[1] + 0.05], 0.02, '#3f4a2a');
      var q = C.rowXY('summa', 10); if (g.px > 40) { g.rect(-(q[0] + 0.45), q[1] - 0.005, 0.3, 0.01, '#8a8478'); g.text('#', -(q[0] + 0.3), q[1] + 0.03, { size: 0.05, fill: '#6a6458', align: 'center' }); }
    });
  })();
  /* Z25/26: a nurse with an infant, standing women at the back gangway, a dropped doll */
  S.person({ role: 'Nurse', note: 'Rocking a baby on the top tier', costume: CO.romanWoman(841, { garmentColor: '#8a7a5a' }), at: [-74.8, 39.2], facing: 1, pose: 'stand', carry: 'baby', minPx: 4 });
  S.person({ role: 'Spectator', note: 'Standing room at the very top, 39 m above the sand', costume: C.cos.woman(842), at: [74.4, 39.2], facing: -1, pose: function (t) { return XS.loop(t, 11) < 0.25 ? 'point' : 'lean'; }, minPx: 4 });
  S.person({ role: 'Spectator', costume: C.cos.woman(843), at: [-73.6, 39.2], facing: 1, pose: 'talk', minPx: 4 });
  S.back({ z: -6, name: 'doll', bbox: [69, 35, 70, 36], minPx: 30 }, function (g) { g.ellipse(69.4, 35.05, 0.09, 0.03, { fill: '#c9a87a', stroke: INK, lw: 'hair' }); g.circle(69.52, 35.06, 0.03, { fill: '#c9a87a', stroke: INK, lw: 'hair' }); });

  /* ---------------- Trajan's box (pulvinar) beyond the cut: floor 4.3, faces +x ---------------- */
  var BOX = 'In the pulvinar, 6.6 m beyond the cut, on the short axis';
  S.person({ name: 'Trajan', role: 'Emperor (Imp. Caesar Nerva Traianus Augustus)', costume: CO.romanSenator(901, { garmentColor: col.purple, trim: col.gilt, hat: 'wreath', hatColor: '#4f7a3a', hair: '#5b4632', hairStyle: 'short' }),
    at: [-27.0, 4.8], facing: 1, z: 10,
    pose: function (t, S) { var a = C.aT(S, 'bout');
      if (a > 30 && a < 32) return { pose: 'stand', prop: undefined, note: 'He stands. The whole amphitheatre waits' };
      if (a >= 32 && a < 36) return { pose: 'wave', prop: 'flag', propColor: '#f7f4ec', note: 'Missio: an open hand and a white cloth. The loser walks out alive' };
      var sp = C.aT(S, 'sparsio'); if (sp > 6 && sp < 12) return { pose: 'sit+wave', prop: undefined, note: 'Gifts for the people: the emperor’s generosity is part of the show' };
      return { pose: XS.loop(t, 23) < 0.12 ? 'sit+talk' : 'sit', prop: undefined, note: 'Giver of 123 days of games for the Dacian victory' }; } });
  S.person({ role: 'Herald (praeco)', costume: CO.romanCitizen(902, { garment: 'robe', garmentColor: '#e9dfc8' }), at: [-25.0, 4.8], facing: 1, z: 11, prop: 'staff',
    pose: function (t, S) { var b = C.aT(S, 'beasts'), sp = C.aT(S, 'sparsio'), m = C.aT(S, 'mountain'), st = XS.loop(t, 60) * 60;
      if ((b >= 0 && b < 2.5) || (sp > 5 && sp < 7) || (m >= 0 && m < 2) || (st > 0 && st < 2.5)) return { pose: 'point', prop: 'staff', note: 'Lowering his staff: the signal that runs down to the crews below' };
      return { pose: 'attention', prop: 'staff', note: 'Announces each pair and the emperor’s decisions' }; } });
  [[-28.0, 'sit+talk', 'Consul’s deputy'], [-25.75, 'sit', 'Friend of the emperor (amicus)']].forEach(function (p, j) {
    S.person({ role: p[2], costume: C.cos.senator(903 + j), at: [p[0], 4.8], facing: 1, z: 9, pose: p[1], note: BOX }); });
  [-29.95, -29.25].forEach(function (x, j) { S.person({ role: 'Lictor', note: 'Carries the fasces: inside the city, without the axe', costume: C.cos.lictor(910 + j), at: [x, 4.8], facing: 1, z: 8 - j, pose: 'attention', prop: 'staff', propColor: '#8a3a2a', scale: 0.97 }); });
  [-24.15].forEach(function (x, j) { S.person({ role: 'Praetorian guard', note: 'Inside Rome the Guard wore civilian dress with swords', costume: C.cos.praetorian(920 + j), at: [x, 4.8], facing: j ? 1 : -1, z: 12, pose: 'guard', scale: 0.98 }); });
  S.person({ role: 'Secretary (a libellis)', note: 'Petitions to the emperor are handed up even at the games', costume: CO.romanCitizen(925, { garment: 'tunic' }), at: [-28.6, 4.8], facing: 1, z: 7, pose: 'write', prop: 'tablet', scale: 0.95 });
  S.person({ role: 'Cup-bearer', costume: CO.romanSlave(926, { garmentColor: '#efe6d0' }), at: [-26.3, 4.8], facing: -1, z: 7, carry: 'jug', carryHow: 'hands', pose: 'stand', scale: 0.92 });
  /* attendants with tokens for the gift shower (A4) */
  [-24.95, -25.45].forEach(function (x, j) { S.person({ role: 'Attendant (gift shower)', costume: CO.romanSlave(930 + j, { garmentColor: '#e0a52e' }), at: [x, 4.8], facing: 1, z: 6, carry: 'basket', scale: 0.92,
    hidden: function (t, S) { var a = C.aT(S, 'sparsio'); return !(a > 3 && a < 24); },
    pose: function (t, S) { var a = C.aT(S, 'sparsio'); return { pose: a > 6 && a < 18 && XS.loop(t + j * 0.4, 1.1) < 0.5 ? 'pointUp' : 'reach', note: 'Throwing wooden tokens into the crowd: each one names a prize' }; } }); });

  /* ---------------- the magistrates' box (north), floor 4.3, faces -x ---------------- */
  [[25.25, 'Consul'], [25.95, 'Consul']].forEach(function (p, j) { S.person({ role: p[1], note: 'On an ivory curule stool, the seat of office', costume: C.cos.senator(940 + j), at: [p[0], 4.8], facing: -1, z: 10, pose: seated(940 + j, 1, 'On an ivory curule stool, the seat of office') }); });
  /* r4: six Vestals, no longer clones: the Virgo Maxima (first) with a fringed suffibulum and a gold band, one turned to talk to
     her neighbour, one leaning over to watch, slightly different sizes and sashes */
  for (var v = 0; v < 6; v++) (function (v) { var co = C.cos.vestal(950 + v);
    if (v === 0) { co.hatColor = '#efe4c6'; co.trim = '#c9953a'; co.sash = '#7a2a5a'; }
    if (v === 2) co.sash = '#a8432f'; if (v === 4) co.hatColor = '#f1ece2';
    var idle = seated(950 + v, 2, 'The Vestals sit at the front: the one exception to the law that sent women to the top', true);
    S.person({ role: v === 0 ? 'Virgo Maxima (senior Vestal)' : 'Vestal Virgin', note: 'The Vestals sit down here at the front: the one exception to the law that sent women to the top', costume: co, at: [26.7 + v * 0.5, 4.8], facing: v === 3 ? 1 : -1, z: 9 - v * 0.1, scale: [1.0, 0.95, 0.92, 0.96, 0.94, 0.9][v],
      pose: v === 3 ? function (t, S) { return { pose: XS.loop(t, 7) < 0.6 ? 'sit+talk' : 'sit', note: 'Turned to talk to the Vestal beside her' }; } : v === 1 ? function (t, S) { var o = idle(t, S); if (o.pose === 'sit') o.pose = 'sit+point'; return o; } : idle }); })(v);
  [24.6].forEach(function (x, j) { S.person({ role: 'Lictor', costume: C.cos.lictor(960 + j), at: [x, 4.8], facing: -1, z: 11, pose: 'attention', prop: 'staff', propColor: '#8a3a2a', note: 'Twelve lictors walk before a consul' }); });
  S.person({ name: 'Plotina', role: 'Empress', note: 'Trajan’s wife sits with the Vestals', costume: CO.romanWoman(970, { garmentColor: '#7a4f9a', hat: 'veil', hatColor: '#e9dfc8' }), at: [29.65, 4.8], facing: -1, z: 8, pose: 'sit', scale: 0.96 });

  /* ---------------- gift tokens (A4): 60 balls on ballistic arcs into the media and summa cavea ---------------- */
  var TOK = []; (function () { var r = XS.rand(907), i; for (i = 0; i < 60; i++) { var src = i < 20 ? [-25.2, 6.0] : i < 40 ? [-51.4 * (i % 2 ? 1 : -1), 20.4] : [51.4 * (i % 2 ? -1 : 1), 20.4];
    var ang = (30 + r() * 20) * PI / 180, sp = 7 + r() * 4, dir = i < 20 ? (i % 2 ? 1 : -1) : (src[0] < 0 ? -1 : 1); if (i >= 20) dir = r() < 0.5 ? -1 : 1;
    TOK.push({ x: src[0], y: src[1], vx: dir * sp * Math.cos(ang), vy: sp * Math.sin(ang), t0: 6 + r() * 9 }); } })();
  S.mid({ z: 62, name: 'gift tokens', bbox: [-64, 4, 64, 34], minPx: 4 }, function (g) {
    var a = C.aT(S, 'sparsio'); if (a < 6 || a > 22) return; var i, c = g.ctx; c.beginPath();
    for (i = 0; i < TOK.length; i++) { var T = TOK[i], u = a - T.t0; if (u < 0 || u > 2.4) continue; var x = T.x + T.vx * u, y = T.y + T.vy * u - 4.9 * u * u, ys = C.seatY(Math.abs(x)); if (y < ys) y = ys + Math.abs(Math.sin(u * 6)) * 0.3 * Math.max(0, 1 - (u - 1.5)); c.moveTo(x + 0.07, y); c.arc(x, y, 0.07, 0, 6.3); }
    g.paint({ fill: '#c89a52', stroke: INK, lw: 'hair' });
  });
});
