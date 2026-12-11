/* HMS VICTORY part: z-weather.js — weather decks and the cabins under the poop.
   Z01 poop · Z02 Hardy's quarters · Z03 wheel space (static fittings; the wheel itself moves, see mech.js) · Z04 quarterdeck ·
   Z05 waist, skids and boats · Z06 forecastle · Z07 beakhead, heads and figurehead. Fittings in BACK, people in MID. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, p = V.p;
  function B(name, fn, z, o) { return S.back(Object.assign({ z: z == null ? -20 : z, name: name }, o), fn); }
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); }
  /* bitts: two posts with a crosspiece and belayed coils */
  V.bitts = function (g, d, x, h, o) { var y = dy(d, x); o = o || {}; box(g, x - 0.15, y, 0.3, h, o.col || P.BLACK); box(g, x - 0.6, y + h * 0.62, 1.2, 0.2, o.col || P.BLACK); if (g.px > 12) { V.hangCoil(g, x - 0.42, y + h * 0.62, 0.16); V.hangCoil(g, x + 0.42, y + h * 0.62, 0.16); } };
  V.bucket = function (g, x, y) { g.poly([x - 0.1, y, x + 0.1, y, x + 0.14, y + 0.26, x - 0.14, y + 0.26], { fill: '#5a3e2a', stroke: INK, lw: 'hair' }); if (g.px > 40) { g.rect(x - 0.05, y + 0.1, 0.1, 0.08, P.GILT); g.arc(x, y + 0.26, 0.13, 0, Math.PI, { stroke: P.HEMP, lw: 'hair' }); } };
  /* a ship's boat in profile, bow to the right */
  function boat(g, x0, x1, y, dep, col, o) {
    o = o || {}; var L = x1 - x0;
    g.path(function (c) { c.moveTo(x0, y + dep * 0.98); c.lineTo(x0 + 0.18, y + 0.12); c.quadraticCurveTo(x0 + L * 0.3, y - 0.02, x0 + L * 0.78, y); c.quadraticCurveTo(x1 - 0.1, y + dep * 0.1, x1, y + dep * 1.1); c.quadraticCurveTo(x0 + L * 0.55, y + dep * 0.7, x0, y + dep * 0.98); c.closePath(); }, { fill: col, stroke: INK, lw: 'obj', alpha: o.alpha });
    if (g.px > 9 && !o.plain) { g.path(function (c) { for (var i = 1; i < 5; i++) { var k = i / 5; c.moveTo(x0 + 0.1, y + dep * k * 0.95); c.quadraticCurveTo(x0 + L * 0.5, y + dep * k * 0.62, x1 - 0.12 * (5 - i), y + dep * (0.2 + k * 0.8)); } }, { stroke: XS.col.shade(col, -0.25), lw: 'hair' }); g.path(function (c) { c.moveTo(x0, y + dep * 0.9); c.quadraticCurveTo(x0 + L * 0.55, y + dep * 0.6, x1, y + dep); }, { stroke: o.band || P.BLACK, lw: 1.6 }); }
  }

  /* ============================== Z01 POOP ============================== */
  B('poop fittings', function (g) {
    var f = function (x) { return dy('POOP', x); };
    /* flag lockers with pigeon-holes */
    [-3.6, -2.75].forEach(function (x) { box(g, x, f(x), 0.8, 0.6, '#3d5a6a'); if (g.px > 22) { var i, j; for (i = 0; i < 5; i++) for (j = 0; j < 3; j++) g.rect(x + 0.05 + i * 0.15, f(x) + 0.05 + j * 0.18, 0.11, 0.14, ['#c8402f', '#f1efe6', '#27407a', '#e2b93b'][(i * 3 + j * 5 + (x < -3 ? 0 : 1)) % 4]); } });
    /* skylights over Hardy's cabin */
    [0.5, 4.0].forEach(function (x) { g.poly([x - 0.6, f(x), x + 0.6, f(x), x + 0.45, f(x) + 0.38, x - 0.45, f(x) + 0.38], { fill: '#cfe6ee', stroke: INK, lw: 'fine' }); if (g.px > 14) { g.line(x, f(x), x, f(x) + 0.38, { stroke: INK, lw: 'fine' }); g.line(x - 0.3, f(x), x - 0.25, f(x) + 0.38, { stroke: INK, lw: 'hair' }); g.line(x + 0.3, f(x), x + 0.25, f(x) + 0.38, { stroke: INK, lw: 'hair' }); } });
    /* hen coop */
    box(g, 5.0, f(5.4), 1.2, 0.6, '#b99a66'); if (g.px > 16) { for (var i = 1; i < 10; i++) g.line(5.0 + i * 0.12, f(5.4) + 0.04, 5.0 + i * 0.12, f(5.4) + 0.56, { stroke: INK, lw: 'hair' }); g.dots([5.25, f(5.4) + 0.2, 5.6, f(5.4) + 0.24, 5.95, f(5.4) + 0.19], 0.09, '#d8c7a0'); g.dots([5.33, f(5.4) + 0.3, 5.68, f(5.4) + 0.34, 5.87, f(5.4) + 0.29], 0.04, '#b5322c'); }
    /* mizzen pin rail and boom crutch, ensign staff stump, binnacle list slate */
    box(g, 7.6, f(8) + 0.95, 2.0, 0.08, P.BLACK); if (g.px > 12) [7.8, 8.15, 9.05, 9.4].forEach(function (x) { V.hangCoil(g, x, f(8) + 0.95, 0.13); g.line(x, f(8) + 1.03, x, f(8) + 1.2, { stroke: P.OAK, lw: 1.5 }); });
    g.line(7.6, f(8), 7.6, f(8) + 0.95, { stroke: P.BLACK, lw: 'obj' }); g.line(9.6, f(8), 9.6, f(8) + 0.95, { stroke: P.BLACK, lw: 'obj' });
    V.coil(g, 3.2, f(3.2), 0.4); V.coil(g, 4.4, f(4.4), 0.3); V.coil(g, -1.0, f(-1), 0.28);
    if (g.px > 30) { box(g, -4.18, f(-4) + 0.0, 0.3, 0.42, '#3a3f4a', 'hair'); g.text('253', -4.03, f(-4) + 0.26, { size: 0.09, fill: '#e9e6de', align: 'center' }); g.text('269', -4.03, f(-4) + 0.13, { size: 0.09, fill: '#e9e6de', align: 'center' }); }
    /* R4: the driver sheet, rove through a deck block, through the haulers' hands and its tail down to the coil */
    if (g.px > 6) g.polyline([[5.55, f(5.55) + 0.1], [4.55, f(4.55) + 1.0], [2.35, f(2.35) + 1.0], [1.95, f(1.95) + 0.12]], { stroke: '#8a6a3a', lwWorld: 0.035, minLw: 1 });
    if (g.px > 14) box(g, 5.45, f(5.5), 0.2, 0.16, P.OAKS, 'hair');
  });
  /* R4: the signal lieutenant is the story actor (stories.js); this static duplicate stood on top of him. The signal party
     is spread out: log party at -3.5/-2.75/-2.0, lieutenant -1.0, yeoman 0.2, midshipmen 0.95 and 1.9 */
  p('POOP', 0.95, 'write', C.mid(), { role: 'Signal midshipman', note: 'Chalking flag numbers on the signal slate.', facing: -1, prop: 'clipboard' });
  p('POOP', 0.2, 'crouch+inspect', C.sailor(), { role: 'Yeoman of signals', note: 'Rolling a flag so it will break out cleanly.', facing: -1 });
  p('POOP', 9.9, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: 'Lookout at the break of the poop.', facing: 1 });
  p('POOP', 1.9, 'lookout', C.mid(), { role: 'Signal midshipman', note: 'Glass on the repeating frigate, ready to call out her flags to the signal lieutenant. (The marines keep sentry, not lookout.)', facing: -1 });
  [2.6, 3.4, 4.1, 4.7, 6.3, 6.9].forEach(function (x, i) { p('POOP', x, ['haul', 'crouch', 'haul', 'reach', 'stand', 'talk'][i], i > 3 ? C.lands() : C.sailor(), { role: 'Afterguard', note: 'Coiling down the driver sheet.', facing: i % 2 ? -1 : 1, minPx: i > 3 ? 11 : 0 }); });
  S.person({ critter: 'victoryBeast', critterOpts: { kind: 'cat', color: '#2b2b30' }, name: 'Tib', role: "Ship's cat", note: 'Watching the hen coop with professional interest.', at: V.at('POOP', 4.55), facing: 1, minPx: 14 });

  /* ============================== Z02 HARDY'S QUARTERS ============================== */
  B("hardy's cabin", function (g) {
    var f = function (x) { return dy('QD', x); }, i;
    /* painted chequer floor cloth, seen at the far edge */
    if (g.px > 10) for (i = 0; i < 36; i++) { var x = -3.5 + i * 0.3; if (x > 7.2) break; g.rect(x, f(x), 0.3, 0.05, i % 2 ? '#22262e' : '#e9e6de'); }
    /* stern locker under the lights */
    g.poly([-3.62, f(-3.5), -2.95, f(-3), -2.95, f(-3) + 0.45, -3.72, f(-3.5) + 0.45], { fill: '#6b7f8d', stroke: INK, lw: 'fine' }); g.rect(-3.7, f(-3.3) + 0.45, 0.75, 0.09, { fill: '#8c2f2a', stroke: INK, lw: 'hair' });
    /* desk with chart, sideboard, cot behind its curtain, dining table and chairs */
    K.table(g, -2.1, f(-1.6), 1.1, { color: 'mahogany', items: 'maps', h: 0.78 }); K.chair(g, -1.5, f(-1.5), { type: 'wood', facing: -1, color: 'mahogany' });
    /* (R3: Hardy's cot, curtains and coat are drawn in z-stern.js) */
    box(g, 1.3, f(1.6), 0.9, 0.95, '#6a3d27'); if (g.px > 20) { K.bottles(g, 1.38, f(1.6) + 0.95, 0.7); g.rect(1.33, f(1.6) + 1.0, 0.84, 0.03, P.GILT); }
    K.table(g, 3.6, f(4.8), 2.4, { color: 'mahogany', items: 'plates', h: 0.76 }); [3.3, 4.2, 4.8, 5.4, 6.3].forEach(function (x, j) { K.chair(g, x, f(x), { type: 'wood', facing: j < 1 ? 1 : j > 3 ? -1 : (j % 2 ? 1 : -1), color: 'mahogany' }); });
    if (g.px > 16) { g.rect(6.85, f(7) + 1.0, 0.1, 0.6, { fill: '#6a3d27', stroke: INK, lw: 'hair' }); g.circle(6.9, f(7) + 1.5, 0.07, P.GILT); g.line(2.75, f(2.7) + 1.2, 3.1, f(2.7) + 1.35, { stroke: '#9aa3ad', lw: 1.5 }); g.line(2.75, f(2.7) + 1.3, 3.1, f(2.7) + 1.45, { stroke: '#9aa3ad', lw: 1.5 }); }
    K.lamp(g, 4.8, V.beamY('QD', 4.8) - 0.3, { type: 'candle', on: true, pool: 0, size: 0.1 });
    /* panelled doors in the removable bulkheads */
    K.door(g, 2.4 - 0.02, f(2.4), 0.04, 1.62, { type: 'panel', color: P.PRUS }); K.door(g, 7.36, f(7.4), 0.06, 1.62, { type: 'panel', color: P.PRUS });
  });
  p('QD', 4.3, 'carryStand', C.steward(), { role: "Captain's steward", note: "Bringing Captain Hardy his coffee. Everything on the table has a fiddle rail so it cannot slide.", facing: 1, carry: 'tray' });
  p('QD', -1.5, 'sit+write', XS.costume.georgianOfficer(V.seed(), { garmentColor: '#4a4a52', top: '#4a4a52', epaulettes: false, trim: null, hat: 'none' }), { role: "Captain's clerk", note: 'Fair-copying the muster book: 821 names.', facing: -1 });
  p('QD', 7.75, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: "On the captain's door. He will be relieved every two hours.", facing: 1 });
  S.person({ critter: 'victoryBeast', critterOpts: { kind: 'cat', curled: 1, color: '#5a5a62' }, name: 'Purser', role: "Ship's cat", note: 'Asleep on the stern locker.', at: [-3.3, dy('QD', -3.3) + 0.54], facing: 1, minPx: 14 });

  /* ============================== Z03 WHEEL SPACE (static fittings) ============================== */
  B('wheel space', function (g) {
    var f = function (x) { return dy('QD', x); };
    /* master's and secretary's hutches on the far side */
    box(g, 7.5, f(8), 0.95, 1.7, '#cdbf94'); box(g, 9.05, f(9), 0.4, 1.7, '#cdbf94'); if (g.px > 14) { g.rect(7.7, f(8) + 0.9, 0.5, 0.5, { stroke: P.OAKS, lw: 'hair' }); g.circle(8.33, f(8) + 0.85, 0.03, P.GILT); }
    /* binnacle: cupboard with two compasses and a lamp between */
    box(g, 10.85, f(11.5), 1.3, 1.1, '#7a5332'); if (g.px > 14) { g.rect(10.95, f(11.5) + 0.55, 0.32, 0.4, { fill: '#e6dcc0', stroke: INK, lw: 'hair' }); g.rect(11.73, f(11.5) + 0.55, 0.32, 0.4, { fill: '#e6dcc0', stroke: INK, lw: 'hair' }); g.rect(11.37, f(11.5) + 0.55, 0.26, 0.4, { fill: P.FIREL, stroke: INK, lw: 'hair' }); g.circle(11.11, f(11.5) + 0.75, 0.11, { stroke: INK, lw: 'hair' }); g.circle(11.89, f(11.5) + 0.75, 0.11, { stroke: INK, lw: 'hair' }); g.rect(11.2, f(11.5) + 1.1, 0.6, 0.12, { fill: P.COPPER, stroke: INK, lw: 'hair' }); }
    if (g.px > 26) { g.poly([12.22, f(12.2) + 1.0, 12.34, f(12.2) + 1.0, 12.28, f(12.2) + 1.12], { fill: '#e6dcc0', stroke: INK, lw: 'hair' }); g.poly([12.22, f(12.2) + 1.24, 12.34, f(12.2) + 1.24, 12.28, f(12.2) + 1.12], { fill: '#d6c9a0', stroke: INK, lw: 'hair' }); box(g, 12.45, f(12.4) + 0.2, 0.34, 0.5, '#3a3f4a', 'hair'); }
    /* fire buckets hanging under the break of the poop */
    [10.9, 11.25, 11.6, 11.95].forEach(function (x) { if (g.px > 9) V.bucket(g, x, V.beamY('QD', 10) - 0.42 + 0.0); });
    /* tiller-rope trunk casing down through the deck */
    g.rect(9.7, f(10) - 0.5, 0.6, 0.5, { fill: P.OAKS, alpha: 0.0 });
  });
  p('QD', 11.95, 'stand', C.warrant(), { name: 'Thomas Atkinson', role: 'Master', note: "The ship's navigator, watching the compass and the set of the sails.", facing: -1 });
  p('QD', 11.0, function (t) { return XS.loop(t, 17) < 0.3 ? 'point' : 'stand'; }, C.petty(), { role: 'Quartermaster', note: 'Conning the helmsmen: "Steady... keep her full and by."', facing: -1 });
  p('QD', 8.0, 'stand', C.mid(), { role: 'Midshipman of the watch', note: 'Ready to run messages.', facing: 1 });
  p('QD', 12.5, 'scrub', C.boy(), { role: "Ship's boy", note: 'Polishing the binnacle brass with brick dust.', facing: -1, minPx: 10 });

  /* ============================== Z04 QUARTERDECK ============================== */
  B('quarterdeck fittings', function (g) {
    var f = function (x) { return dy('QD', x); };
    V.bitts(g, 'QD', 23.6, 1.3); V.bitts(g, 'QD', 26.3, 1.3);
    box(g, 13.0, f(13), 0.3, 0.0, P.OAK); box(g, 15.9, f(16), 1.2, 0.5, '#5c6b4f'); if (g.px > 20) { g.rect(16.4, f(16) + 0.2, 0.2, 0.12, P.GILT); g.line(15.9, f(16) + 0.38, 17.1, f(16) + 0.38, { stroke: INK, lw: 'hair' }); }
    V.coil(g, 21.0, f(21), 0.45); V.coil(g, 21.9, f(21.9), 0.3); V.coil(g, 27.3, f(27.3), 0.3);
    K.railing(g, 28.42, f(28.4), 28.42, f(28.4) + 0.001, { h: 1.0 }); g.rect(28.36, f(28.4), 0.1, 1.05, { fill: P.BLACK, stroke: INK, lw: 'fine' }); g.rect(10.75, dy('POOP', 10.8), 0.08, 1.0, { fill: P.BLACK, stroke: INK, lw: 'fine' });
    /* fife rail round the mainmast */
    box(g, 24.0, f(24) + 0.95, 2.0, 0.09, P.BLACK); g.line(24.05, f(24), 24.05, f(24) + 0.95, { stroke: P.BLACK, lw: 'obj' }); g.line(25.95, f(26), 25.95, f(26) + 0.95, { stroke: P.BLACK, lw: 'obj' });
    if (g.px > 12) [24.2, 24.38, 25.65, 25.82].forEach(function (x) { V.hangCoil(g, x, f(x) + 0.95, 0.12); });
  });
  p('QD', 16.0, function (t) { return XS.loop(t, 26) < 0.2 ? 'point' : 'stand'; }, C.lieut(), { name: 'John Quilliam', role: 'First lieutenant, officer of the watch', note: 'In charge of the deck for this four-hour watch. The speaking trumpet is his badge of office.', prop: 'baton', facing: 1 });
  p('QD', 14.6, 'stand', C.mid(), { role: 'Midshipman', facing: 1 }); p('QD', 27.6, 'lookout', C.mid(), { role: 'Midshipman', note: 'Counting the sail in sight to leeward.', facing: 1 });
  p('QD', 12.9, 'read', XS.costume.georgianOfficer(V.seed(), { garmentColor: '#2a2a30', top: '#2a2a30', epaulettes: false, trim: null, hat: 'tophat' }), { name: 'John Scott', role: "Admiral's public secretary", note: 'Sorting despatches for the next ship that parts company.', prop: 'scroll', facing: 1 });
  /* marines at drill, two ranks on the far side */
  p('QD', 16.9, 'point', C.marine({ epaulettes: true, hat: 'bicorne', sash: '#8c2f2a' }), { name: 'Charles Adair', role: 'Captain of marines', note: 'Putting the guard through the manual exercise.', facing: 1, prop: 'sword' });
  p('QD', 22.6, 'attention', C.marine({ sash: '#8c2f2a' }), { role: 'Sergeant of marines', prop: 'halberd', facing: -1 });
  /* R4: not a metronome: uneven spacing, the motions ripple down the rank (each man a beat behind), one recruit lags */
  for (var mi = 0; mi < 12; mi++) (function (mi) { var lag = (mi % 6) * 0.18 + (mi === 8 ? 1.1 : 0) + XS.hash(mi, 31) * 0.25;
    p('QD', 17.45 + (mi % 6) * 0.82 + (mi > 5 ? 0.41 : 0) + (XS.hash(mi, 17) - 0.5) * 0.22, function (t) { var c = XS.loop(t - lag, 12); return mi === 3 && c > 0.8 ? 'talk' : c < 0.33 ? 'attention' : c < 0.66 ? 'guard' : 'aim'; }, C.marine({ prop: 'musket' }), { role: 'Private, Royal Marines', note: 'Shoulder, port, present: the manual exercise, by numbers.', facing: 1, z: mi > 5 ? 44 : 46, dy: mi > 5 ? 0.08 : 0, scale: mi > 5 ? 0.95 : 1, minPx: mi > 5 ? 9 : 0, phase: 0 }); })(mi);
  [[25.6, 'haul', 1], [26.3, 'haul', 1], [27.0, 'haul', 1], [23.2, 'crouch', -1], [20.6, 'reach', 1], [21.6, 'stand', -1], [13.4, 'sweep', 1], [24.2, 'talk', 1], [15.2, 'stand', -1], [19.4, 'lean', 1], [22.4, 'haul', -1], [27.9, 'listen', -1]].forEach(function (a, i) {
    p('QD', a[0], a[1], i % 3 ? C.sailor() : C.lands(), { role: i % 3 ? 'Afterguard' : 'Waister', note: a[1] === 'haul' ? 'Tailing on to the main brace.' : a[1] === 'reach' ? 'Flaking down the topsail halliard so it will run clear.' : 'Standing by the braces.', facing: a[2], minPx: i > 6 ? 10 : 0 });
  });

  /* ============================== Z05 WAIST: SKIDS, BOATS, BOOMS ============================== */
  B('boats on the skids', function (g) {
    /* behind: barge (green and white) and pinnace, drawn lighter; spare topmast and yards */
    boat(g, 29.6, 39.35, 7.5, 1.05, '#9fb39a', { band: '#3f6a4c' }); boat(g, 31.0, 39.5, 7.42, 0.95, '#d9d4c2', { plain: 1, alpha: 0.0 });
    K.bar(g, [[29.0, 7.42], [43.2, 7.5]], 0.42, P.MAST); K.bar(g, [[29.6, 7.85], [41.8, 7.9]], 0.24, P.BLACK, { hi: false });
    /* the launch on chocks, the 18-ft cutter nested inside */
    boat(g, 30.2, 40.6, 7.15, 1.3, '#e6e2d4', { band: P.BLACK });
    [31.9, 34.3, 36.7, 39.1].forEach(function (x) { g.poly([x - 0.35, 7.1, x + 0.35, 7.1, x + 0.2, 7.32, x - 0.2, 7.32], { fill: P.OAKS, stroke: INK, lw: 'hair' }); });
    if (g.px > 8) { g.path(function (c) { c.moveTo(33.2, 8.12); c.quadraticCurveTo(36, 8.02, 38.9, 8.4); c.lineTo(38.4, 8.62); c.quadraticCurveTo(36, 8.3, 33.4, 8.45); c.closePath(); }, { fill: '#cfc6a6', stroke: INK, lw: 'fine' });
      g.poly([30.3, 8.42, 33.3, 8.2, 33.4, 8.5, 31.8, 8.86, 30.3, 8.6], { fill: P.CANVAS, stroke: INK, lw: 'fine' }); if (g.px > 16) { g.line(30.9, 8.42, 31.0, 8.7, { stroke: P.CANVASS, lw: 'hair' }); g.line(31.9, 8.34, 32.0, 8.78, { stroke: P.CANVASS, lw: 'hair' }); for (var i = 0; i < 5; i++) g.line(34 + i * 1.0, 8.06 + i * 0.05, 34.4 + i * 1.0, 8.5 + i * 0.03, { stroke: P.OAK, lw: 1.2 }); } }
  }, -15);
  S.person({ critter: 'victoryBeast', name: 'Nan', role: 'Goat', note: 'Kept in the launch with the sheep. She gives milk for the admiral\'s table.', at: [36.2, 8.02], facing: -1, scale: 0.5, critterOpts: { kind: 'goat', seed: 1 }, z: 30, minPx: 9 });
  S.person({ critter: 'victoryBeast', role: 'Sheep', note: 'Fresh mutton on the hoof.', at: [37.5, 8.08], facing: 1, scale: 0.45, critterOpts: { kind: 'sheep', seed: 1 }, z: 30, minPx: 9 });
  [[32.4, 'sit', 1], [33.3, 'sit', -1], [34.6, 'sit', -1]].forEach(function (a, i) { S.person({ role: i ? "Sailmaker's mate" : 'Boat-keeper', note: 'Sitting in the launch stitching a seam with palm and needle: about 100 stitches to the yard.', costume: C.idler(), at: [a[0], 8.0], facing: a[2], pose: 'sit', z: 31, minPx: 8 }); });
  /* R4: he patrols the forecastle, not along the gangway in front of the launch (he read as walking through the boat) */
  S.person({ role: "Boatswain's mate", note: 'Walking the forecastle with a rattan cane, looking for slack work.', costume: C.petty(), at: function (t) { var x = 42.6 + XS.pingpong(t, 40) * 4.6; return [x, dy('FC', x)]; }, facing: function (t) { return XS.loop(t, 40) < 0.5 ? 1 : -1; }, pose: function (t) { return { pose: 'walk', u: XS.pingpong(t, 40) * 4.6 }; }, prop: 'cane', z: 20, minPx: 7 });
  /* R4: two gangway scrubbers (one on all fours, one kneeling upright with the stone in both hands), sent below at
     quarters, night and dinner like the rest of the wash-deck party */
  var gwHide = function () { return V.washHide ? V.washHide() : false; }; gwHide._flag = true;
  [[29.6, 'scrub'], [41.0, 'kneel+push']].forEach(function (a, i) { S.person({ role: 'Waister', note: i ? 'Holystoning the gangway on his knees.' : 'Scrubbing the gangway.', costume: C.lands(), at: [a[0], 7.1], facing: i % 2 ? 1 : -1, pose: a[1], z: 20, minPx: 11, hidden: gwHide }); });
  S.person({ role: "Ship's boy", note: 'Feeding the goat cabbage stalks from the galley.', costume: C.boy(), at: [35.4, 8.0], facing: 1, pose: 'reach', z: 31, minPx: 9 });
  /* R4: the painter on his stage over the side read as a man standing on another man's head (removed) */

  /* ============================== Z06 FORECASTLE ============================== */
  B('forecastle fittings', function (g) {
    var f = function (x) { return dy('FC', x); };
    /* belfry */
    box(g, 42.12, f(42.4), 0.12, 1.9, P.BLACK); box(g, 42.62, f(42.4), 0.12, 1.9, P.BLACK); g.path(function (c) { c.moveTo(41.98, f(42.4) + 1.9); c.quadraticCurveTo(42.43, f(42.4) + 2.35, 42.88, f(42.4) + 1.9); c.closePath(); }, { fill: P.RED, stroke: INK, lw: 'fine' });
    V.bitts(g, 'FC', 48.7, 1.25); V.bitts(g, 'FC', 51.2, 1.25);
    /* catheads: the far one behind the bulwark, the near one end-on */
    box(g, 54.45, 8.05, 0.9, 0.42, P.BLACK); box(g, 54.58, 8.0, 0.45, 0.45, '#2b2d34', 'obj'); if (g.px > 16) { g.circle(54.8, 8.22, 0.14, { fill: P.GILT, stroke: INK, lw: 'hair' }); g.dots([54.68, 8.07, 54.8, 8.07, 54.92, 8.07], 0.035, '#8a8f98'); }
    /* stowed anchors outside the far bulwark: stocks show above the rail */
    g.poly([53.3, f(53.9) + 1.2, 54.5, f(53.9) + 1.25, 54.4, f(53.9) + 1.75, 53.4, f(53.9) + 1.7], { fill: P.OAKS, stroke: INK, lw: 'fine' }); g.poly([48.4, f(49) + 1.2, 49.6, f(49) + 1.22, 49.5, f(49) + 1.72, 48.5, f(49) + 1.7], { fill: P.OAKS, stroke: INK, lw: 'fine' });
    if (g.px > 14) [53.6, 54.2, 48.7, 49.3].forEach(function (x) { g.line(x, f(x) + 1.2, x, f(x) + 1.74, { stroke: P.IRON, lw: 1.5 }); });
    /* knightheads, fore-stay collar, buoy and buoy rope */
    box(g, 55.25, f(55.3), 0.3, 1.7, P.BLACK); g.ellipse(53.4, f(53.4) + 0.26, 0.5, 0.26, { fill: '#3a3f4a', stroke: INK, lw: 'fine' }); V.coil(g, 52.2, f(52.2), 0.36); V.coil(g, 44.0, f(44), 0.3); V.coil(g, 47.6, f(47.6), 0.28);
    /* the far-side 68-pdr carronade on its slide, with grape and a keg of musket balls */
    var cx = 52.8, cy = f(52.8); box(g, cx - 0.42, cy, 0.84, 0.22, P.OCHRES); box(g, cx - 0.32, cy + 0.22, 0.64, 0.26, P.OCHRE); g.circle(cx, cy + 0.85, 0.33, { fill: P.IRON, stroke: INK, lw: 'obj' }); if (g.px > 18) { g.circle(cx, cy + 0.85, 0.2, { stroke: P.IRONL, lw: 'hair' }); g.circle(cx, cy + 0.85, 0.07, P.IRONL); g.line(cx, cy + 0.52, cx, cy + 0.25, { stroke: '#8a8f98', lw: 1.4 }); box(g, cx + 0.7, cy, 0.3, 0.4, '#8f6d43', 'hair'); g.dots([cx - 0.72, cy + 0.1, cx - 0.82, cy + 0.1, cx - 0.77, cy + 0.2, cx - 0.72, cy + 0.3, cx - 0.82, cy + 0.3], 0.055, P.IRON); }
    g.rect(41.95, f(42), 0.1, 1.05, { fill: P.BLACK, stroke: INK, lw: 'fine' });
  });
  S.mid({ z: 20, name: 'bell', minPx: 5, bbox: [42, 8.4, 42.9, 9.3] }, function (g, t) { var st = S.state, sw = S.actionRunning('dinner') && S.actionTime('dinner') < 7 ? 0.5 * Math.sin(t * 9) : XS.loop(t, 30) < 0.04 ? 0.4 * Math.sin(t * 9) : 0; K.bell(g, 42.43, dy('FC', 42.4) + 1.62, 0.22, { swing: sw }); });
  p('FC', 47.0, function (t) { return XS.loop(t, 40) < 0.12 ? 'drink' : 'stand'; }, C.warrant(), { name: 'William Willmet', role: 'Boatswain', note: 'Responsible for every rope, block, sail, anchor and boat in the ship. The silver call on his lanyard pipes the orders.', prop: 'cane', facing: 1 });
  [[43.6, 'sit', 1, 'Splicing a cable-laid rope: three strands tucked under three.'], [44.5, 'sit', -1, 'Holding the strands open with a fid.'], [50.6, 'haul', -1, 'Tending the fore sheet.'], [49.3, 'haul', -1, 'Tending the fore sheet.'], [54.2, 'lookout', 1, 'Lookout at the cathead.'], [45.9, 'kneel+hammer', 1, 'Driving a wedge at the bitts.'], [52.0, 'talk', -1, 'Forty years at sea, most of them on forecastles.'], [51.6, 'listen', 1, 'Sheet-anchor man.'], [53.3, 'lean', 1, 'Watching the dolphins under the bow.'], [46.3, 'stand', -1, 'Forecastle man.']].forEach(function (a, i) {
    p('FC', a[0], a[1], C.old(), { role: 'Forecastle man', note: a[3], facing: a[2], minPx: i > 5 ? 10 : 0 });
  });
  p('FC', 48.1, 'reach', C.cook(), { role: "Cook's mate", note: 'Tipping a bucket of slush over the lee side. The sharks know the routine.', facing: 1, carry: 'bucket', minPx: 8 });
  [42.9, 43.5, 44.1, 44.7].forEach(function (x, i) { p('FC', x + 4.2 - 4.2, function (t) { return XS.loop(t, 10) < 0.5 ? 'aim' : 'guard'; }, C.marine({ prop: 'musket' }), { role: 'Private, Royal Marines', note: 'Small-arms drill: fifteen motions to load and fire a Sea Service musket.', facing: 1, dy: 0.05, z: 44, minPx: 9, phase: 0 }); });

  /* ============================== Z07 BEAKHEAD, HEADS, FIGUREHEAD ============================== */
  B('beakhead', function (g) {
    var y0 = 5.5, i;
    /* far-side head timbers and rails sweeping from the cathead to the figurehead */
    /* R4: head rails ~0.15 m, two tones (dark oak with an ochre moulding), not black bars */
    function rail(fn, w) { g.path(fn, { stroke: '#5a3f2a', lwWorld: w, minLw: 1 }); g.path(fn, { stroke: P.OCHRES, lwWorld: w * 0.35, minLw: 0.6 }); }
    rail(function (c) { c.moveTo(55.8, 8.3); c.quadraticCurveTo(58.8, 6.1, 61.0, 6.3); c.quadraticCurveTo(62.4, 6.6, 63.4, 8.0); }, 0.15);
    rail(function (c) { c.moveTo(55.8, 7.3); c.quadraticCurveTo(58.6, 5.6, 62.2, 6.6); }, 0.12); rail(function (c) { c.moveTo(55.8, 6.4); c.quadraticCurveTo(58.6, 5.3, 61.6, 6.0); }, 0.11);
    if (g.px > 8) for (i = 0; i < 5; i++) g.line(56.6 + i * 1.1, y0, 56.4 + i * 1.15, 7.75 - i * 0.36 + (i > 3 ? 0.2 : 0), { stroke: '#5a3f2a', lw: 'fine' });
    /* gratings: you can see the sea through them */
    g.rect(55.8, y0 - 0.1, 4.8, 0.1, { fill: P.OAK, stroke: INK, lw: 'fine' }); if (g.px > 14) { var c = g.ctx; c.beginPath(); for (i = 0; i < 32; i++) { c.moveTo(55.9 + i * 0.15, y0 - 0.1); c.lineTo(55.9 + i * 0.15, y0); } g.paint({ stroke: INK, lw: 'hair' }); }
    /* seats of ease (two-hole boxes), the pissdale, round-house on the bulkhead */
    [57.0, 58.2, 59.4].forEach(function (x) { box(g, x, y0, 0.85, 0.45, '#b99a66'); if (g.px > 30) { g.ellipse(x + 0.22, y0 + 0.45, 0.12, 0.03, P.INK); g.ellipse(x + 0.62, y0 + 0.45, 0.12, 0.03, P.INK); } });
    g.poly([55.88, dy('UGD', 55.8), 56.5, dy('UGD', 55.8), 56.5, 7.2, 55.88, 7.2], { fill: P.WALL, stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(55.88, 7.2); c.quadraticCurveTo(56.2, 7.6, 56.5, 7.2); }, { fill: P.LEAD, stroke: INK, lw: 'fine' }); if (g.px > 16) K.door(g, 55.98, dy('UGD', 55.8), 0.42, 1.5, { type: 'panel', color: P.OCHRES });
    if (g.px > 20) { g.line(57.2, 7.25, 60.2, 6.45, { stroke: P.HEMP, lw: 'hair' }); [57.6, 58.3, 59.1].forEach(function (x, j) { g.rect(x, 7.15 - (x - 57.2) * 0.267 - 0.42, 0.3, 0.42, { fill: ['#e9e2d0', '#9fb2c4', '#b9523f'][j], stroke: INK, lw: 'hair' }); }); }
  });
  /* figurehead of 1803: two cupids supporting the royal arms under a crown (on the centreline: FRONT) */
  S.front({ z: 5, name: 'figurehead' }, function (g) {
    /* R3: gilt figurehead of the 1801-03 refit: the royal arms within the Garter under a crown, a winged cupid either side, scrolls */
    var G = P.GILT, GS = '#9a7a2a', GH = '#ecd27a', F = function (col, lw) { return { fill: col, stroke: INK, lw: lw || 'fine' }; };
    g.push().translate(63.9, 6.62).rotate(-0.32);
    /* scroll bracket on the knee */
    g.path(function (c) { c.moveTo(-0.6, 0.02); c.quadraticCurveTo(0, -0.12, 0.62, 0.06); c.quadraticCurveTo(0.8, 0.22, 0.62, 0.3); c.quadraticCurveTo(0.5, 0.2, 0.55, 0.14); c.quadraticCurveTo(0, 0.12, -0.55, 0.22); c.closePath(); }, F(G));
    if (g.px > 18) { g.arc(0.64, 0.18, 0.07, 0, 5.5, { stroke: GS, lw: 'fine' }); g.arc(-0.5, 0.12, 0.06, 2, 7.5, { stroke: GS, lw: 'fine' }); }
    /* far cupid, behind the shield */
    g.path(function (c) { c.moveTo(-0.55, 0.9); c.quadraticCurveTo(-1.05, 1.25, -0.95, 1.6); c.quadraticCurveTo(-0.75, 1.4, -0.62, 1.42); c.quadraticCurveTo(-0.7, 1.2, -0.45, 1.1); c.closePath(); }, F(GS, 'hair'));
    g.ellipse(-0.5, 0.62, 0.13, 0.25, F(GS)); g.circle(-0.5, 1.0, 0.13, F(GS));
    /* the shield in the Garter */
    g.ellipse(0, 0.85, 0.44, 0.62, F('#27407a', 'obj'));
    if (g.px > 10) g.ellipse(0, 0.85, 0.44, 0.62, { stroke: G, lwWorld: 0.04, minLw: 1 });
    g.push(); g.clip(function (c) { c.ellipse(0, 0.85, 0.33, 0.5, 0, 0, Math.PI * 2); });
    g.rect(-0.34, 0.85, 0.34, 0.52, '#b5322c'); g.rect(0, 0.85, 0.34, 0.52, G); g.rect(-0.34, 0.34, 0.34, 0.51, '#27407a'); g.rect(0, 0.34, 0.34, 0.51, '#b5322c');
    if (g.px > 22) { g.dots([-0.2, 1.22, -0.15, 1.08, -0.2, 0.94], 0.03, G); g.rect(0.12, 0.95, 0.1, 0.25, { fill: '#b5322c' }); g.poly([-0.22, 0.45, -0.1, 0.72, -0.1, 0.45], { fill: G }); g.dots([0.17, 0.55, 0.17, 0.7], 0.035, G); }
    g.pop(); g.ellipse(0, 0.85, 0.33, 0.5, { stroke: INK, lw: 'fine' });
    if (g.px > 26) { g.text('HONI SOIT', 0, 1.39, { size: 0.06, fill: GH, align: 'center', rot: -0.0 }); }
    /* the crown */
    g.rect(-0.3, 1.46, 0.6, 0.12, F(G)); g.path(function (c) { c.moveTo(-0.3, 1.58); c.quadraticCurveTo(-0.28, 1.92, 0, 1.95); c.quadraticCurveTo(0.28, 1.92, 0.3, 1.58); c.closePath(); }, F('#9c2a2a'));
    g.path(function (c) { c.moveTo(-0.28, 1.58); c.quadraticCurveTo(-0.22, 1.95, 0, 1.96); c.quadraticCurveTo(0.22, 1.95, 0.28, 1.58); }, { stroke: G, lwWorld: 0.05, minLw: 1 }); g.line(0, 1.58, 0, 1.96, { stroke: G, lwWorld: 0.05, minLw: 1 });
    g.circle(0, 2.02, 0.06, F(G, 'hair')); g.line(0, 2.06, 0, 2.16, { stroke: G, lwWorld: 0.04, minLw: 1 }); g.line(-0.05, 2.12, 0.05, 2.12, { stroke: G, lwWorld: 0.03, minLw: 1 });
    if (g.px > 20) g.dots([-0.2, 1.52, -0.07, 1.52, 0.07, 1.52, 0.2, 1.52], 0.025, '#b5322c');
    /* near cupid: winged, kneeling on the scroll, one hand on the Garter */
    g.path(function (c) { c.moveTo(0.62, 0.95); c.quadraticCurveTo(1.15, 1.2, 1.12, 1.72); c.quadraticCurveTo(0.98, 1.5, 0.92, 1.55); c.quadraticCurveTo(0.9, 1.3, 0.78, 1.34); c.quadraticCurveTo(0.78, 1.15, 0.6, 1.12); c.closePath(); }, F(GH));
    if (g.px > 18) { g.line(0.7, 1.08, 1.05, 1.55, { stroke: GS, lw: 'hair' }); g.line(0.7, 1.0, 0.95, 1.38, { stroke: GS, lw: 'hair' }); }
    g.path(function (c) { c.moveTo(0.42, 0.24); c.quadraticCurveTo(0.75, 0.2, 0.78, 0.42); c.lineTo(0.64, 0.5); c.quadraticCurveTo(0.55, 0.38, 0.45, 0.4); c.closePath(); }, F(G));   /* thigh + shin */
    g.ellipse(0.56, 0.72, 0.15, 0.27, F(G), 0.15); g.circle(0.6, 1.08, 0.15, F(G));
    g.path(function (c) { c.moveTo(0.5, 0.86); c.quadraticCurveTo(0.36, 0.95, 0.3, 1.12); }, { stroke: INK, lwWorld: 0.1, minLw: 1.4, cap: 'round' }); g.path(function (c) { c.moveTo(0.5, 0.86); c.quadraticCurveTo(0.36, 0.95, 0.3, 1.12); }, { stroke: G, lwWorld: 0.07, minLw: 1, cap: 'round' });
    if (g.px > 22) { g.arc(0.6, 1.1, 0.15, 0.4, 2.6, { stroke: GS, lwWorld: 0.05, minLw: 1 }); g.circle(0.68, 1.1, 0.018, INK); g.line(0.45, 0.55, 0.66, 0.58, { stroke: GS, lw: 'hair' }); }
    g.pop();
  });
  S.emitter({ kind: 'spray', x: 58.6, y: 5.3, rate: 12, life: 0.7, vel: [0.3, 1.6], spread: 1.2, size: 0.05, box: [3.6, 0.1], on: function (t) { return Math.sin(t * Math.PI * 2 / 7 - 0.4) > 0.86 && S.state.seaSpd > 1; }, minPx: 12, name: 'spray through the gratings' });
  [[57.3, 1], [58.5, -1], [59.7, 1]].forEach(function (a, i) { S.person({ role: 'Seaman', note: i ? 'On the seat of ease. Six seats, approximately, for more than 800 men.' : 'In no hurry: this is the only place to sit alone.', costume: C.sailor(), at: [a[0] + 0.2, 5.5], facing: a[1], pose: 'sit', minPx: 9 }); });
  S.person({ role: 'Seaman', note: 'Washing a shirt in sea water. It never quite dries: salt draws the damp.', costume: C.sailor({ sleeves: 'short' }), at: [56.9, 5.5], facing: -1, pose: 'scrub', minPx: 9 });
  S.person({ role: 'Captain of the head', note: 'Keeps the heads swabbed. Not a sought-after rating.', costume: C.lands(), at: [60.3, 5.5], facing: -1, pose: 'mop' });
  S.person({ role: 'Able seaman', note: 'Out on the bowsprit, clearing the jib downhaul.', costume: C.sailor(), at: [68.0, 12.75], facing: 1, pose: 'crouch+inspect', z: 62, minPx: 7 });
  S.person({ role: 'Able seaman', note: 'Astride the jib-boom, 14 m beyond the stem, with the sea straight below.', costume: C.sailor(), at: [72.2, 15.1], facing: -1, pose: 'ride', z: 62, minPx: 7 });
});
