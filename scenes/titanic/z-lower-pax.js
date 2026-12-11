/* TITANIC part — passenger and service spaces amidships on F, E and D decks (Z27–Z32, part of Z28/Z29):
   swimming bath, Turkish baths, third-class dining saloon and galley, E-deck staterooms, the long working corridor and
   crew dormitories, reception room, first-class dining saloon, pantry, galley, hospital, emergency dynamos.
   Rooms are drawn in NOMINAL y inside T.item (which applies the sheer); people use T.P / T.W (sheer applied). */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, Cs = XS.costume, P = T.P, W = T.W, CO = T.CO, sin = Math.sin;
  var F = DK.F, E = DK.E, D = DK.D, CC = DK.C, st = S.state;
  var navy = '#1f2a44';
  /* extra looks shared with the other passenger parts */
  CO.officer = function (s, o) { return Object.assign({ top: navy, bottom: navy, hat: 'peaked', hatColor: navy, buttons: true, cuffs: '#d8a93b', shoes: '#15171c', skin: '#e0b090', hair: ['#3a2a20', '#7a5a3a', '#bbb'][s % 3], moustache: s % 2 === 0 }, o || {}); };
  CO.cook = function (s, o) { return Cs.cook(s, Object.assign({ top: '#f4f1ea', bottom: '#d9d6cc', hat: 'chef', hatColor: '#fff', garment: 'apron', garmentColor: '#fff' }, o || {})); };
  CO.stew = function (s, o) { return Cs.steward(s, Object.assign({ top: '#f4f1ea', bottom: '#1c1f2a' }, o || {})); };
  CO.saloon = function (s, o) { return Cs.steward(s, Object.assign({ top: navy, bottom: '#1c1f2a', buttons: true, collar: '#fff' }, o || {})); };
  CO.gent = function (s, o) { return Cs.edwGent(s, Object.assign({ hat: ['bowler', 'none', 'none', 'tophat'][s % 4] }, o || {})); };
  CO.lady = function (s, o) { return Cs.edwLady(s, Object.assign({ garmentColor: ['#7a2f4a', '#2f5a7a', '#3f6a4a', '#8a6a2a', '#5a3a7a', '#e2d6c0', '#a23a3a'][s % 7], hat: s % 3 ? 'none' : 'bonnet', hairStyle: 'bun' }, o || {})); };
  CO.third = function (s, o) { var k = s % 4; return k === 0 ? Cs.edwLady(s, Object.assign({ hat: 'headscarf', garmentColor: ['#6a5a4a', '#4a5a6a', '#5a4a5a', '#7a6a4a'][s % 4] }, o || {})) : k === 3 ? CO.kid(s) : Cs.edw3rd(s, o); };
  T.din = function () { return S.state.dinner > 0 && S.state.dinner < 400 ? S.state.dinner : -1; };       // dinner clock (s since the bugle), -1 = idle

  function tiles(g, x, y, w, h, col, sz) { g.rect(x, y, w, h, { fill: col }); if (g.px < 10) return; var c = g.ctx, i; c.beginPath(); for (i = x + sz; i < x + w; i += sz) { c.moveTo(i, y); c.lineTo(i, y + h); } for (i = y + sz; i < y + h; i += sz) { c.moveTo(x, i); c.lineTo(x + w, i); } g.paint({ stroke: 'rgba(30,40,60,0.18)', lw: 'hair' }); }
  function portholes(g, x0, x1, y, step) { if (g.px < 7) return; for (var x = x0; x < x1; x += step) K.window(g, x, y, 0.42, 0.42, { type: 'porthole', frame: 'brass', lit: S.state.dusk > 0.5 }); }
  function beams(g, x0, x1, top) { if (g.px < 9) return; var c = g.ctx, x; c.beginPath(); for (x = Math.ceil(x0 / 0.914) * 0.914; x < x1; x += 0.914) { c.rect(x - 0.05, top - 0.25, 0.1, 0.25); } g.paint({ fill: '#e9e6dc', stroke: INK, lw: 'hair' }); }

  /* ======================= F DECK ======================= */
  /* Z30 swimming bath: tank sunk below F deck into the top of Boiler Room 6 */
  var PO = T.POOL;
  T.item(S, { x0: 58.83, x1: 73, y0: 0.58, y1: 3.0, name: 'swimming bath' }, function (g) {
    var top = E - 0.2;
    T.rm(g, 58.9, 73, F, top, '#f4f4ee', '#b88a5a', { ceil: 0.18 });
    tiles(g, 58.9, F, 14.1, 1.0, '#eef2f0', 0.3); g.rect(58.9, F + 1.0, 14.1, 0.12, { fill: '#2f6d9a' });
    beams(g, 59, 73, top);
    // dressing cubicles with curtains along the far wall, 2 showers at the forward end
    for (var i = 0; i < 6; i++) { var x = 61.6 + i * 1.5; g.rect(x, F + 0.35, 1.3, 1.65, { fill: '#e7e2d6', stroke: INK, lw: 'fine' }); g.rect(x + 0.1, F + 0.4, 1.1, 1.5, { fill: ['#c9d9e6', '#e6d2c9', '#d6e6c9'][i % 3] }); if (g.px > 14) for (var k = 1; k < 6; k++) g.line(x + 0.1 + k * 0.18, F + 0.4, x + 0.1 + k * 0.18, F + 1.9, { stroke: 'rgba(30,40,60,0.25)', lw: 'hair' }); }
    [59.3, 60.3].forEach(function (x) { g.rect(x, F, 0.8, 2.1, { fill: '#dfe8ea', stroke: INK, lw: 'fine' }); g.circle(x + 0.4, F + 2.0, 0.09, { fill: C.brass, stroke: INK, lw: 'hair' }); });
    portholes(g, 62, 72, F + 2.05, 1.5);
    // teak gratings round the tank
    g.rect(58.9, F - 0.04, 2.5, 0.06, { fill: C.teak }); g.rect(70.5, F - 0.04, 2.5, 0.06, { fill: C.teak });
    if (g.px > 6) { K.shelf(g, 71.2, F, 1.2, 1.5, { goods: 'mixed', rows: 3 }); g.text('SWIMMING BATH', 66, top - 0.42, { size: 0.2, fill: '#2f6d9a', align: 'center', minPx: 7, spacing: 0.1 }); }
    T.lampRow(g, 59, 73, top - 0.1, 2.4);
  });
  S.back({ z: -55, name: 'pool tank', bbox: [PO.x0 - 0.3, PO.floor - 0.3, PO.x1 + 0.3, 0.9] }, function (g) {
    var s = T.s(66); g.push().translate(0, s);
    tiles(g, PO.x0, PO.floor, PO.x1 - PO.x0, 0.58 - PO.floor, '#dfeceb', 0.3);
    g.rect(PO.x0, PO.floor, PO.x1 - PO.x0, 0.05, { fill: '#2f6d9a' });
    // marble steps and a ladder at the after end
    K.stairs(g, 69.2, PO.floor, 70.45, 0.55, { steps: 5, solid: true, color: 'marble', base: PO.floor });
    K.ladder(g, 61.7, PO.floor + 0.2, 0.9, { color: 'brass', w: 0.35 });
    g.rect(PO.x0 - 0.12, PO.floor - 0.12, PO.x1 - PO.x0 + 0.24, 0.12, { cut: 'steel' }); g.rect(PO.x0 - 0.12, PO.floor, 0.12, 0.58 - PO.floor, { cut: 'steel' }); g.rect(PO.x1, PO.floor, 0.12, 0.58 - PO.floor, { cut: 'steel' });
    g.pop();
  });
  S.mid({ z: 30, name: 'pool water', bbox: [PO.x0, PO.floor, PO.x1, 0.9] }, function (g, t) {
    var s = T.s(66);
    K.water(g, PO.x0 + 0.02, PO.x1 - 0.02, PO.water + s, { bottom: PO.floor + s + 0.05, amp: 0.02, len: 0.8, speed: 1.5, color: '#9fd8c8', alpha: 0.62, bands: 2 });
  });
  // swimmers (10 s a length), one on the edge, attendant, one in a cubicle
  [0, 1].forEach(function (i) { S.walker({ costume: CO.bather(600 + i), route: [[61.9, PO.water + T.s(66) - 0.25], [70.0, PO.water + T.s(66) - 0.25]], mode: 'pingpong', gait: 'swim', speed: 0.85, offset: i * 6, z: 32,
    name: i ? 'Mr Algernon Barkworth' : undefined, role: 'First-class passenger', note: 'Swimming lengths: the water is sea water, warmed, and only filled at sea.' }); });
  P(F, 70.9, CO.bather(602), 'sit', { role: 'First-class passenger', note: 'Sitting on the marble steps, getting his breath.', facing: -1 });
  P(F, 60.0, CO.stew(603), 'stand', { carry: 'towel', role: 'Bath steward', note: 'Holding warm towels. Tickets for the bath cost a shilling.' });
  S.person({ costume: CO.bather(604), at: [63.85, Y(F, 63.85) + 0.35], pose: 'stand', scale: 0.98, z: 4, role: 'First-class passenger', note: 'Changing in a cubicle: only his feet show under the curtain.' });

  /* Z31 Turkish baths: steam, hot, temperate, cooling (Moorish), shampooing, electric bath */
  T.item(S, { x0: 79, x1: 92.66, y0: 0.58, y1: 3.0, name: 'turkish baths' }, function (g) {
    var top = E - 0.2, h = top - F;
    T.rm(g, 79.05, 81.3, F, top, '#f1f1ec', '#d9d6cc'); T.rm(g, 81.3, 83.4, F, top, '#e9dcc4', '#c9b08a'); T.rm(g, 83.4, 85.6, F, top, '#efe2cc', '#c9b08a');
    T.rm(g, 85.6, 90.6, F, top, '#2f7f86', '#b9a27a'); T.rm(g, 90.6, 92.0, F, top, '#f1f1ec', '#d9d6cc'); T.rm(g, 92.0, 92.58, F, top, '#e2d6b0', '#8a6a52');
    [81.3, 83.4, 85.6, 90.6, 92.0].forEach(function (x) { g.rect(x - 0.04, F, 0.08, h, { fill: '#d8d2c2', stroke: INK, lw: 'hair' }); });
    // steam room bench; hot and temperate rooms: marble benches and heat grilles
    g.rect(79.2, F, 1.9, 0.45, { fill: '#c9b68a', stroke: INK, lw: 'fine' });
    [[81.5, 1.7], [83.6, 1.8]].forEach(function (b) { g.rect(b[0], F, b[1], 0.42, { fill: '#e8e4dc', stroke: INK, lw: 'fine' }); if (g.px > 10) for (var k = 0; k < 5; k++) g.rect(b[0] + 0.1 + k * 0.34, F + 1.4, 0.22, 0.12, { fill: '#5a4a3a', stroke: INK, lw: 'hair' }); });
    // cooling room: large blue-green tiles, carved gilt teak beams, lattice over the ports, couches, fountain, lamps
    tiles(g, 85.65, F + 0.05, 4.9, h - 0.6, '#2f8e8a', 0.45);
    if (g.px > 9) { var c = g.ctx, x; c.beginPath(); for (x = 85.9; x < 90.4; x += 0.45) { c.moveTo(x, F + 0.05); c.lineTo(x + 0.22, F + 0.5); c.lineTo(x + 0.45, F + 0.05); } g.paint({ stroke: '#1f5e5a', lw: 'hair' }); }
    g.rect(85.6, top - 0.38, 5.0, 0.2, { fill: '#8a5a32', stroke: INK, lw: 'fine' }); g.rect(85.6, top - 0.18, 5.0, 0.18, { fill: C.gold });
    [87.1, 89.1].forEach(function (x) { g.rect(x - 0.6, F + 1.15, 1.2, 0.8, { fill: '#6a4a2a', stroke: INK, lw: 'fine' }); if (g.px > 12) { var c2 = g.ctx, k; c2.beginPath(); for (k = 0; k < 6; k++) { c2.moveTo(x - 0.6 + k * 0.24, F + 1.15); c2.lineTo(x - 0.6 + k * 0.24 + 0.24, F + 1.95); c2.moveTo(x - 0.6 + k * 0.24 + 0.24, F + 1.15); c2.lineTo(x - 0.6 + k * 0.24, F + 1.95); } g.paint({ stroke: C.gold, lw: 'hair' }); } });
    [[85.8, 1.5], [88.0, 1.6]].forEach(function (b, i) { g.rrect(b[0], F, b[1], 0.42, 0.06, { fill: i ? '#c2332b' : '#e8b43a', stroke: INK, lw: 'fine' }); if (g.px > 10) for (var k = 0; k < 4; k++) g.rect(b[0] + k * b[1] / 4, F + 0.3, b[1] / 8, 0.12, { fill: '#f4f1e4' }); });
    g.rect(90.0, F, 0.45, 0.95, { fill: '#e8e4dc', stroke: INK, lw: 'fine' }); g.ellipse(90.22, F + 0.98, 0.25, 0.06, { fill: '#e8e4dc', stroke: INK, lw: 'hair' });
    K.table(g, 87.5, F, 0.45, { h: 0.45, color: 'teak' });
    [86.6, 88.4, 89.8].forEach(function (x) { g.line(x, top - 0.38, x, top - 0.75, { stroke: INK, lw: 'hair' }); g.poly([x - 0.12, top - 0.75, x + 0.12, top - 0.75, x, top - 1.0], { fill: '#b8713e', stroke: INK, lw: 'hair' }); if (g.px > 8) g.circle(x, top - 0.82, 0.25, { fill: C.lamp, alpha: 0.25 }); });
    // shampooing slab; electric bath cabinet
    g.rect(91.05, F, 0.85, 0.45, { fill: '#e8e4dc', stroke: INK, lw: 'fine' }); g.rect(90.75, F + 0.95, 0.12, 0.5, { fill: C.brass, stroke: INK, lw: 'hair' }); g.line(90.81, F + 1.45, 90.81, F + 1.9, { stroke: '#8a8f98', lw: 'fine' });   // marble seat, shampoo spray
    g.rect(92.04, F, 0.5, 1.15, { fill: '#7a5a3a', stroke: INK, lw: 'fine' }); if (g.px > 12) for (var k = 0; k < 4; k++) g.circle(92.29, F + 0.2 + k * 0.24, 0.06, { fill: C.lamp });
    if (g.px > 7) { g.text('TURKISH BATHS', 88.1, top - 0.28, { size: 0.13, fill: '#e8c36a', align: 'center', minPx: 7, spacing: 0.1 }); }
  });
  S.emitter({ kind: 'steam', style: 'disc', x: 80.6, y: Y(F, 80) + 1.75, box: [1.2, 0.2], rate: 4, life: 2.4, size: 0.14, grow: 2.0, vel: [0, 0.12], color: '#ffffff', alpha: 0.16, minPx: 8, bbox: [79, 0.6, 81.5, 3.6] });
  P(F, 79.6, CO.bather(610), 'sit', { role: 'First-class passenger', note: 'In the steam room, lost in the cloud.', facing: 1 });
  P(F, 82.0, CO.bather(611), 'sit+read', { role: 'First-class passenger', note: 'Reading in the hot room: the paper curls in 70 °C dry air.', facing: 1 });
  P(F, 84.4, CO.bather(612), 'stand', { role: 'First-class passenger', note: 'Cooling down in the temperate room, towel over his shoulder.' });
  P(F, 86.3, CO.bather(613), 'sit+drink', { role: 'First-class passenger', note: 'Reclining in the cooling room with Turkish coffee.', facing: 1 });
  P(F, 88.6, CO.bather(614), 'sit', { role: 'First-class passenger', note: 'Dozing on a striped couch.', facing: -1 });
  P(F, 89.3, CO.bather(615), 'sit+drink', { role: 'First-class passenger', note: 'Coffee and a cigarette in the cooling room.', facing: -1 });
  P(F, 91.5, CO.bather(616), 'sit', { role: 'First-class passenger', note: 'On the marble seat in the shampooing room, having his head lathered.', facing: -1 });
  P(F, 90.95, CO.stew(617, { top: '#fff', bottom: '#fff' }), 'press', { role: 'Shampooer', note: 'Lathering a bather\'s head; the massage follows on the slab.', facing: 1 });
  P(F, 85.0, CO.stew(618, { top: '#fff' }), 'stand', { carry: 'towel', role: 'Turkish-bath attendant', note: 'Bringing fresh towels. Ladies have the baths in the mornings, gentlemen in the afternoons.' });

  /* crew quarters F deck, x 92.7-108 */
  T.item(S, { x0: 92.66, x1: 108, y0: 0.58, y1: 3.0, name: 'F deck crew fwd' }, function (g) { T.cabins(g, 92.8, 108, 'F', 'crew', 61); T.lampRow(g, 93, 108, 2.75, 3.2); });
  P(F, T.bunkC(92.8, 108, 'crew', 96.95), CO.stew(620), 'sleep', { dy: T.bunkDy('crew', 0), role: 'Bedroom steward, off duty', note: 'Snatching an hour of sleep before the dinner rush.' });
  P(F, 102.5, CO.stew(621), 'sit+write', { role: 'Steward, off duty', note: 'Writing home to Southampton.' });

  /* Z32 third-class dining saloon (two rooms either side of bulkhead H) and third-class galley */
  T.item(S, { x0: 114, x1: 143, y0: 0.58, y1: 3.0, name: 'third-class saloon' }, function (g) {
    var top = E - 0.2; T.rm(g, 114.05, 143, F, top, '#f4f2ea', '#8a6a52', { ceil: 0.15 }); beams(g, 114, 143, top);
    g.rect(114.05, top - 0.42, 28.9, 0.08, { fill: '#e9e6dc', stroke: INK, lw: 'hair' });                 // white pipes along the beams
    for (var x = 115.0; x < 141.5; x += 4.5) { if (Math.abs(x + 1.9 - 127.41) < 2.2) continue; K.table(g, x, F, 3.8, { cloth: false, items: 'plates', color: '#b98a52' });
      if (g.px > 9) for (var k = 0; k < 5; k++) { var cx = x + 0.3 + k * 0.8; g.rect(cx - 0.18, F + 0.45, 0.36, 0.05, { fill: '#7a5a3a' }); } }
    if (g.px > 7) { [116, 121, 131.5, 137.5].forEach(function (x, i) { g.rect(x, F + 1.35, 0.7, 0.9, { fill: ['#e7c9a0', '#c9d9e6', '#e6d2c9', '#d6e6c9'][i], stroke: INK, lw: 'fine' }); g.rect(x + 0.1, F + 1.45, 0.5, 0.4, { fill: '#2f4c7a', alpha: 0.6 }); }); portholes(g, 118.5, 142, F + 1.6, 4.5);
      for (var j = 0; j < 8; j++) g.rect(114.3 + j * 0.2, F + 1.6, 0.04, 0.12, { fill: INK }); }
    T.lampRow(g, 115, 143, top - 0.32, 3.0);
  });
  S.front({ z: 13, name: 'bulkhead H wt door F', bbox: [126.9, 0.6, 128, 3.2] }, function (g) { var y = Y(F, 127.41); g.rect(127.25, y + 2.0, 0.32, 0.22, { fill: C.steel }); g.rect(126.95, y, 0.3, 2.0, { fill: '#55607a', stroke: INK, lw: 'fine' }); });
  T.item(S, { x0: 149, x1: 156.67, y0: 0.58, y1: 3.0, name: 'third-class galley' }, function (g) {
    var top = E - 0.2; T.rm(g, 149.05, 156.6, F, top, '#f4f4ee', '#b04a3a'); tiles(g, 149.05, F + 0.9, 7.5, 1.2, '#eef0ea', 0.25);
    [149.4, 150.7].forEach(function (x) { g.rect(x, F, 1.0, 0.85, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.ellipse(x + 0.5, F + 0.95, 0.5, 0.16, { fill: C.copper, stroke: INK, lw: 'fine' }); g.line(x + 0.5, F + 1.1, x + 0.5, top, { stroke: '#8a8f98', lw: 'fine' }); });
    K.stove(g, 152.0, F, 1.7, 1.0, { fire: true }); K.shelf(g, 154.0, F, 1.3, 2.0, { goods: 'jars', rows: 4 }); g.rect(155.5, F, 0.9, 0.9, { fill: '#c9cfd6', stroke: INK, lw: 'fine' });
    if (g.px > 9) [149.8, 150.2, 155.7, 156.1].forEach(function (x) { g.rrect(x, F + 0.92, 0.3, 0.4, 0.08, { fill: '#cfd3cc', stroke: INK, lw: 'hair' }); });
    T.lampRow(g, 150, 156.5, top - 0.1, 2.5);
  });
  // diners at tea: mixed families, two sittings; stewards with plates and enamel teapots
  (function () {
    var n = 0, x, k;
    for (x = 115.0; x < 141.5; x += 4.5) { if (Math.abs(x + 1.9 - 127.41) < 2.2) continue;
      for (k = 0; k < 5; k++) { if ((n * 7 + k) % 6 === 5) continue; var xx = x + 0.3 + k * 0.8, s = 630 + n * 5 + k;
        (function (xx, s, k) {      /* each diner's tea runs in turn: waiting for the teapot, served, eating, a cup of tea, turning to talk */
          var ph = function (t) { return XS.loop(t + (xx - 115) * 1.35, 46); };
          P(F, xx, CO.third(s), function (t) { var u = ph(t); return u < 0.18 ? { pose: 'sit', facing: k < 2 ? 1 : -1 } : u < 0.55 ? { pose: 'sit+eat', facing: k < 2 ? 1 : -1 } : u < 0.75 ? { pose: 'sit+drink', facing: k < 2 ? 1 : -1 } : { pose: 'sit', facing: k < 2 ? -1 : 1 }; },
            { facing: k < 2 ? 1 : -1, role: 'Third-class passenger', note: function () { var u = ph(S.t); return u < 0.18 ? 'Waiting for the steward with the plates and the enamel teapot.' : u < 0.55 ? ['Tea: ling fish, cold meat, cheese, pickles, fresh bread and currant buns.', 'Cutting bread for the children.'][s % 2] : u < 0.75 ? 'A mug of strong tea, sugared from the bowl.' : ['Talking in Swedish across the table.', 'Most of the 709 third-class passengers are emigrants: comparing addresses in America.'][s % 2]; } }); })(xx, s, k); }
      n++; }
  })();
  W(F, [114.6, 126.5], CO.stew(680), { speed: 0.9, carry: 'tray', role: 'Third-class steward', stops: [{ i: 1, dur: 4, pose: 'stir', note: 'Setting down a stack of plates.' }] });
  W(F, [128.5, 142.2], CO.stew(681), { speed: 0.85, carry: 'jug', role: 'Third-class steward', note: 'Pouring from an enamel teapot.', stops: [{ i: 0, dur: 3, pose: 'stir' }] });
  W(F, [120, 125], CO.stew(682), { speed: 0.7, carry: 'tray', role: 'Third-class steward' });
  W(F, [131, 140], CO.stew(683), { speed: 0.7, carry: 'drinks', role: 'Third-class steward' });
  P(F, 149.8, CO.cook(684), 'stir', { role: 'Third-class cook', note: 'Stirring a steam copper of soup.', facing: 1 });
  P(F, 152.6, CO.cook(685), 'stand', { role: 'Baker', note: 'Watching the bread oven.' });
  P(F, 154.4, CO.cook(686, { hat: 'none' }), 'stir', { role: 'Scullion', note: 'Stacking clean plates.' });

  /* ======================= E DECK ======================= */
  T.item(S, { x0: 58.83, x1: 73, y0: 3.17, y1: 5.75, name: 'E staterooms fwd' }, function (g) { T.cabins(g, 58.9, 73, 'E', 1, 71); T.lampRow(g, 59, 73, 5.6, 3.6); });
  T.item(S, { x0: 79, x1: 85.6, y0: 3.17, y1: 5.75, name: 'E staterooms 79' }, function (g) { T.cabins(g, 79.05, 85.6, 'E', 1, 72); });
  T.item(S, { x0: 97, x1: 108, y0: 3.17, y1: 5.75, name: 'E staterooms 97' }, function (g) { T.cabins(g, 97, 108, 'E', 1, 73); });
  T.item(S, { x0: 114, x1: 130, y0: 3.17, y1: 5.75, name: 'E staterooms 114' }, function (g) { T.cabins(g, 114, 130, 'E', 2, 74); });
  T.item(S, { x0: 130, x1: 143, y0: 3.17, y1: 5.75, name: 'E stewards dormitory' }, function (g) {
    var top = D - 0.2; T.rm(g, 130, 143, E, top, '#e9e2c6', '#6f5a48', { dado: '#3f5a48', dadoH: 0.9 });
    for (var x = 130.3; x < 142.5; x += 2.2) K.bunk(g, x, E, 1.9, { tiers: 3, gap: 0.72, color: 'iron' });
    if (g.px > 9) for (var j = 0; j < 6; j++) K.locker(g, 130.4 + j * 2.2 + 1.95, E, 0.22, 1.7, { color: '#55685c' });
    T.lampRow(g, 131, 143, top - 0.1, 3.2);
  });
  T.item(S, { x0: 149, x1: 160, y0: 3.17, y1: 5.75, name: 'E cooks quarters' }, function (g) { T.cabins(g, 149, 160, 'E', 'crew', 75); });
  T.item(S, { x0: 171, x1: 178, y0: 3.17, y1: 5.75, name: 'E 2nd cabins 171' }, function (g) { T.cabins(g, 171, 177.7, 'E', 2, 76); });
  // the lift-and-stair foot on E deck (Grand Staircase starts here)
  T.item(S, { x0: 85.6, x1: 97, y0: 3.17, y1: 5.75, name: 'E stair foot' }, function (g) {
    var top = D - 0.2; T.rm(g, 85.6, 97, E, top, '#d9b98a', '#8d2f37', { panel: 0.6, dado: '#a07040', dadoH: 1.0 });
    if (g.px > 8) { tiles(g, 88.2, E, 8.6, 0.04, '#f1ead8', 0.3); g.rect(95.6, E, 1.2, 2.2, { fill: '#6b4a2a', stroke: INK, lw: 'fine' }); }
  });
  // horizontal sliding watertight doors where the working corridor pierces bulkheads F and H
  [92.66, 127.41].forEach(function (x) {
    S.back({ z: 2, name: 'E sliding WT door ' + x, minPx: 6, bbox: [x - 1.2, 3, x + 1.2, 6.4] }, function (g) {
      var y = Y(E, x); g.rect(x - 0.95, y, 0.14, 2.15, { fill: '#55607a', stroke: INK, lw: 'fine' }); g.rect(x - 0.81, y + 2.0, 0.8, 0.14, { fill: '#55607a', stroke: INK, lw: 'fine' });
      g.rect(x - 0.81, y, 0.7, 2.0, { fill: '#7a8398', stroke: INK, lw: 'fine' }); if (g.px > 14) { var c = g.ctx, k; c.beginPath(); for (k = 0; k < 12; k++) { c.moveTo(x - 0.81 + k * 0.06, y + 2.05); c.lineTo(x - 0.81 + k * 0.06, y + 2.1); } g.paint({ stroke: INK, lw: 'hair' }); }
      g.circle(x + 0.35, y + 0.02, 0.15, { fill: C.brass, stroke: INK, lw: 'hair' });
    });
  });
  // E-deck people: bedroom stewards with hot water, stewardess with linen, off-duty sleepers, master-at-arms, plumber
  W(E, [59.5, 72.5], CO.stew(700), { speed: 1.0, prop: 'pail', role: 'Bedroom steward', note: 'Taking hot water to a stateroom: guests dress for dinner from half past six.', stops: [{ i: 1, dur: 4, pose: 'reach' }] });
  W(E, [97.5, 107.5], Cs.stewardess(701), { speed: 0.9, carry: 'laundry', role: 'Stewardess', note: 'Carrying folded linen. There are 18 stewardesses aboard.' });
  W(E, [114.5, 129.5], CO.stew(702), { speed: 1.1, prop: 'pail', role: 'Bedroom steward' });
  [[131.25, 'sleep', 0.42], [135.65, 'sleep', 1.14], [134.2, 'sit', 0], [137.85, 'sleep', 0.42], [140.0, 'sit+read', 0], [142.25, 'sleep', 1.86]].forEach(function (d, i) {
    P(E, d[0], CO.stew(710 + i, { top: '#e9e4d6' }), d[1], { dy: d[2], facing: 1, role: 'Steward, off duty', note: d[1] === 'sleep' ? 'Asleep in a three-tier bunk between shifts.' : 'Mending a sock in the stewards\' dormitory.' }); });
  W(E, [150, 159.5], CO.seaman(720, { hat: 'peaked' }), { speed: 0.8, role: 'Master-at-arms', note: 'On his rounds of the crew quarters.' });
  P(E, 172.5, Cs.edw2nd(721), 'stand', { role: 'Second-class passenger', note: 'Fixing his collar stud before dinner.' });
  P(E, 175.6, CO.lady(722, { garmentColor: '#4a5a6a' }), 'sit', { role: 'Second-class passenger', note: 'Waiting for her husband.' });
  P(E, 66.5, CO.gent(723, { hat: 'none' }), 'stand', { role: 'First-class passenger', note: 'Winding his watch: clocks went back 47 minutes at midnight.' });
  P(E, 84.0, Cs.victWorker(724, { top: '#5a4a3a' }), 'turn', { role: 'Plumber', note: 'Tightening a gland on a cold-water main.' });
  P(E, 90.2, CO.bellboy(725), 'stand', { role: 'Bell boy', note: 'Waiting at the foot of the stairs for a lift call.' });

  /* ======================= D DECK ======================= */
  T.item(S, { x0: 51, x1: 73, y0: 5.92, y1: 9.0, name: 'D staterooms fwd' }, function (g) { T.cabins(g, 52.6, 73, 'D', 1, 81); T.rm(g, 51, 52.6, D, CC - 0.2, '#e9e2c6', '#6f5a48'); T.lampRow(g, 53, 73, 8.8, 3.6); });
  T.item(S, { x0: 79, x1: 85.6, y0: 5.92, y1: 9.0, name: 'D staterooms 79' }, function (g) { T.cabins(g, 79.05, 85.6, 'D', 1, 82); });
  /* Z27 reception room round the foot of the Grand Staircase */
  T.item(S, { x0: 85.6, x1: 108, y0: 5.92, y1: 9.0, name: 'reception room' }, function (g) {
    var top = CC - 0.2, h = top - D;
    T.rm(g, 85.6, 108, D, top, '#f3efe2', '#7a2f3a', { panel: 0.9, dado: '#efe9da', dadoH: 1.0, ceil: 0.25 });
    if (g.px > 9) { var c = g.ctx, x; c.beginPath(); for (x = 86.2; x < 108; x += 1.8) c.rect(x, D + 1.2, 1.4, h - 1.7); g.paint({ stroke: '#d7cfba', lw: 'fine' }); }
    // Jacobean ceiling ribs
    if (g.px > 10) { var c2 = g.ctx, xx; c2.beginPath(); for (xx = 86; xx < 108; xx += 0.9) { c2.moveTo(xx, top - 0.25); c2.lineTo(xx + 0.45, top - 0.05); c2.lineTo(xx + 0.9, top - 0.25); } g.paint({ stroke: '#cfc6ae', lw: 'hair' }); }
    // tapestry facing the stair, grand piano, cane chairs, palms
    g.rect(99.0, D + 1.0, 3.4, 1.9, { fill: '#7a6a4a', stroke: INK, lw: 'fine' }); g.rect(99.15, D + 1.15, 3.1, 1.6, { fill: '#8a7a52' });
    if (g.px > 10) { g.ellipse(100.0, D + 1.9, 0.5, 0.45, { fill: '#5a6a3a' }); g.ellipse(101.5, D + 2.1, 0.45, 0.4, { fill: '#5a6a3a' }); g.rect(100.4, D + 1.3, 0.6, 0.9, { fill: '#a07a5a' }); }
    g.path(function (c) { c.moveTo(103.0, D + 0.75); c.lineTo(105.3, D + 0.75); c.quadraticCurveTo(105.4, D + 1.05, 104.6, D + 1.05); c.lineTo(103.0, D + 1.05); c.closePath(); }, { fill: '#1c1a20', stroke: INK, lw: 'fine' });
    [103.2, 104.2, 105.0].forEach(function (x) { g.rect(x, D, 0.07, 0.75, { fill: '#1c1a20' }); }); g.line(103.1, D + 1.05, 104.1, D + 1.6, { stroke: '#1c1a20', lw: 'fine' });
    [97.6, 106.9].forEach(function (x) { g.rect(x - 0.25, D, 0.5, 0.45, { fill: '#8a5a32', stroke: INK, lw: 'fine' }); K.tree(g, x, D + 0.45, 1.5, { type: 'palm', seed: x | 0 }); });
    [88.6, 98.6, 102.2, 106.0].forEach(function (x, i) { K.chair(g, x, D, { type: 'arm', facing: i % 2 ? -1 : 1, color: '#c9a66a' }); });
    K.table(g, 89.2, D, 0.6, { h: 0.6, color: 'oak' });
    T.lampRow(g, 87, 107.5, top - 0.15, 2.6);
    if (g.px > 6) g.text('RECEPTION ROOM', 107, top - 0.3, { size: 0.18, halo: '#f0e4c8', fill: '#8a6a3a', align: 'center', minPx: 7, spacing: 0.12 });
  });
  /* Z27 first-class dining saloon: Jacobean, white, leaded windows, red-blue-cream lino, oak chairs in green leather */
  T.SALOON = [];
  for (var sx = 114.6; sx < 142; sx += 3.45) T.SALOON.push(sx);
  T.item(S, { x0: 114, x1: 143, y0: 5.92, y1: 9.0, name: 'dining saloon' }, function (g) {
    var top = CC - 0.2, h = top - D;
    T.rm(g, 114.05, 143, D, top, '#f6f3ea', '#9a3a3a', { panel: 0.95, ceil: 0.25 });
    if (g.px > 8) { var c = g.ctx, x; c.beginPath(); for (x = 114.05; x < 143; x += 0.6) { c.rect(x, D, 0.3, 0.05); } g.paint({ fill: '#2f4c7a' }); c.beginPath(); for (x = 114.35; x < 143; x += 0.6) c.rect(x, D, 0.3, 0.05); g.paint({ fill: '#efe6cc' }); }
    // leaded windows lit from behind, ceiling coffers
    for (var w = 115.6; w < 142.5; w += 3.45) { g.rect(w, D + 1.25, 1.1, 1.4, { fill: '#f3e2a8', stroke: INK, lw: 'fine' }); if (g.px > 12) { var c2 = g.ctx, k; c2.beginPath(); for (k = 1; k < 4; k++) { c2.moveTo(w + k * 0.275, D + 1.25); c2.lineTo(w + k * 0.275, D + 2.65); } for (k = 1; k < 5; k++) { c2.moveTo(w, D + 1.25 + k * 0.28); c2.lineTo(w + 1.1, D + 1.25 + k * 0.28); } g.paint({ stroke: '#8a7a52', lw: 'hair' }); } }
    if (g.px > 10) { var c3 = g.ctx, xx; c3.beginPath(); for (xx = 114.4; xx < 143; xx += 1.15) c3.rect(xx, top - 0.24, 0.95, 0.18); g.paint({ stroke: '#d9d2bf', lw: 'hair' }); }
    // oak sideboards at the ends
    [114.15, 140.6].forEach(function (x) { g.rect(x, D, 2.3, 0.95, { fill: C.oak, stroke: INK, lw: 'fine' }); g.rect(x - 0.05, D + 0.95, 2.4, 0.06, { fill: '#e8e4dc' }); if (g.px > 10) K.bottles(g, x + 0.3, D + 1.01, 1.4); });
    T.SALOON.forEach(function (x, i) { if (i === 0 || i === T.SALOON.length - 1) return;
      K.table(g, x + 0.6, D, 1.8, { cloth: true, items: 'plates' });
      K.chair(g, x + 0.25, D, { type: 'wood', facing: 1, color: C.oak }); K.chair(g, x + 2.75, D, { type: 'wood', facing: -1, color: C.oak });
      if (g.px > 10) { g.rect(x + 1.45, D + 0.77, 0.06, 0.25, { fill: C.brass }); g.poly([x + 1.32, D + 1.02, x + 1.64, D + 1.02, x + 1.56, D + 1.2, x + 1.4, D + 1.2], { fill: S.state.dusk > 0.4 ? '#ffd9a0' : '#e8c9a0', stroke: INK, lw: 'hair' }); } });
    T.lampRow(g, 115, 143, top - 0.12, 2.3);
    if (g.px > 6) g.text('FIRST-CLASS DINING SALOON', 128.5, top - 0.55, { size: 0.22, fill: '#8a6a3a', align: 'center', minPx: 7, spacing: 0.12 });
  });
  // stewards laying covers now; diners fill the saloon after the bugle
  T.SALOON.forEach(function (x, i) {
    if (i === 0 || i === T.SALOON.length - 1) return;
    [[x + 0.25, 1], [x + 2.75, -1]].forEach(function (sd, k) {
      var s = 740 + i * 2 + k, seatT = 40 + ((i * 7 + k * 3) % 12) * 3;
      P(D, sd[0], k ? CO.lady(s) : CO.evGent(s), function (t) { var d = T.din(); if (d < seatT) return { pose: 'sit', hidden: true }; var ph = (t + s) % 8; return { pose: ph < 3 ? 'sit+eat' : ph < 5 ? 'sit+drink' : 'sit', hidden: false }; },
        { facing: sd[1], role: 'First-class passenger', note: function () { var d = T.din(); return d < 60 ? 'Consomme Olga, then poached salmon with mousseline sauce.' : 'Ten courses tonight, from oysters to eclairs.'; } });
    });
  });
  [[116.4, 'stir', 'Laying covers: each place gets eleven pieces of silver.'], [121.0, 'inspect', 'Polishing a wine glass against the light.'], [125.3, 'stir', 'Folding napkins into bishop\'s mitres.'], [131.5, 'reach', 'Setting out menu holders.'], [136.0, 'stand', 'Waiting with a cloth over his arm.']].forEach(function (d, i) {
    P(D, d[0], CO.saloon(760 + i), function () { var a = T.din(); return a > 40 && i < 3 ? { pose: 'carryStand', carry: 'tray' } : { pose: d[1], carry: undefined }; }, { role: 'Saloon steward', note: d[2] }); });
  W(D, [115, 141.8], CO.saloon(766), { speed: 0.8, carry: 'tray', role: 'Saloon steward', note: 'Wheeling plates out to the sideboards.', stops: [{ i: 1, dur: 5, pose: 'stir' }] });
  P(D, 118.6, CO.saloon(767, { hat: 'none', garment: 'longcoat', garmentColor: navy }), 'read', { prop: 'clipboard', role: 'Second Steward', note: 'Checking the table plan: who sits with whom matters a great deal in first class.' });
  // reception room: cellist tuning, guests gathering early
  P(D, 97.0, Cs.bandsman(770), 'sit', { role: 'Cellist', note: 'Tuning before the quintet plays here after dinner.', facing: 1 });
  [[99.6, 'talk', 0], [100.4, 'listen', 1], [101.6, 'stand', 0], [104.0, 'talk', 1], [105.6, 'listen', 0], [106.4, 'sit', 1], [88.6, 'sit', 1]].forEach(function (d, i) {
    P(D, d[0], d[2] ? CO.lady(780 + i) : CO.evGent(780 + i), function () { return T.din() > 20 ? 'talk' : d[1]; }, { role: 'First-class passenger', note: 'Gathering in the reception room before dinner.' }); });
  W(D, [96.8, 107.4], CO.saloon(790), { speed: 0.8, carry: 'drinks', role: 'Reception steward', note: 'Carrying sherry to early guests.' });

  /* Z28 pantry and galley (x 149-160), hospital (171.5-177.5), emergency dynamos in the funnel-4 trunk (178-184) */
  T.item(S, { x0: 149, x1: 160, y0: 5.92, y1: 9.0, name: 'pantry+galley' }, function (g) {
    var top = CC - 0.2;
    T.rm(g, 149.05, 153, D, top, '#efede4', '#8a6a52'); T.rm(g, 153, 160, D, top, '#f4f4ee', '#b04a3a');
    tiles(g, 153.05, D + 0.95, 6.9, 1.6, '#f2f2ec', 0.22); g.rect(152.96, D, 0.08, top - D, { fill: '#d8d2c2', stroke: INK, lw: 'hair' });
    // pantry: hot press (bain-marie), plate warmer, silver urns, plate racks
    g.rect(149.3, D, 2.6, 0.9, { fill: '#c9cfd6', stroke: INK, lw: 'fine' }); g.rect(149.25, D + 0.9, 2.7, 0.07, { fill: '#9aa3ad' });
    if (g.px > 9) { [149.7, 150.5, 151.3].forEach(function (x) { g.rrect(x, D + 0.97, 0.36, 0.5, 0.12, { fill: '#d9dce0', stroke: INK, lw: 'hair' }); }); K.shelf(g, 149.3, D + 1.65, 2.6, 1.0, { goods: 'jars', rows: 2 }); }
    // galley: island range with copper hood and flue, stock pots, roasters, hanging pans
    K.stove(g, 153.5, D, 3.2, 0.95, { fire: true }); g.poly([153.3, D + 2.0, 156.9, D + 2.0, 156.4, D + 2.5, 153.8, D + 2.5], { fill: C.copper, stroke: INK, lw: 'fine' }); g.rect(154.9, D + 2.5, 0.4, top - D - 2.5, { fill: '#6d737c', stroke: INK, lw: 'hair' });
    [157.3, 158.4].forEach(function (x) { g.rect(x, D, 0.9, 0.85, { fill: '#8a8f98', stroke: INK, lw: 'fine' }); g.ellipse(x + 0.45, D + 0.88, 0.45, 0.1, { fill: '#b9bec4', stroke: INK, lw: 'hair' }); });
    g.rect(159.4, D, 0.55, 1.6, { fill: '#55685c', stroke: INK, lw: 'fine' });
    if (g.px > 10) { g.line(153.4, D + 2.7, 159.8, D + 2.7, { stroke: INK, lw: 'fine' }); for (var x = 153.6; x < 159.6; x += 0.42) { g.line(x, D + 2.7, x, D + 2.5, { stroke: INK, lw: 'hair' }); g.circle(x, D + 2.38, 0.12 + (x * 7 % 3) * 0.02, { fill: C.copper, stroke: INK, lw: 'hair' }); } }
    T.lampRow(g, 150, 160, top - 0.1, 2.2);
    if (g.px > 6) g.text('GALLEY', 156.5, top - 0.45, { size: 0.2, fill: '#b04a3a', align: 'center', minPx: 7, spacing: 0.12 });
  });
  S.emitter({ kind: 'wisp', x: 157.75, y: Y(D, 157.7) + 0.95, box: [1.6, 0.05], rate: 3, life: 2, size: 0.07, vel: [0, 0.35], wind: 0.15, strands: 2, color: '#e8e8e4', minPx: 8, bbox: [156.5, 6.5, 159.6, 9.2] });
  S.mid({ z: 20, name: 'galley fire glow', minPx: 8, bbox: [153.4, 6, 156.8, 7.2] }, function (g, t) { var y = Y(D, 155), on = T.din() > 50 ? 0.7 + 0.3 * sin(t * 13) : 0.35 + 0.1 * sin(t * 3); g.rect(153.8, y + 0.15, 2.6, 0.25, { fill: C.fire, alpha: on * 0.6 }); });
  P(D, 153.6, CO.cook(800, { moustache: true, build: 1.05 }), 'stir', { name: 'Charles Proctor', role: 'Chef', note: 'The chef: 13 courses of sauce and stock depend on him tonight.', facing: 1 });
  P(D, 155.0, CO.cook(801), 'stir', { role: 'Sauce cook', facing: 1 }); P(D, 156.6, CO.cook(802), 'stir', { role: 'Roast cook', facing: -1 });
  P(D, 157.8, CO.cook(803), function () { return T.din() > 50 ? 'stir' : 'inspect'; }, { role: 'Soup cook', note: 'Minding the stock pots.', facing: -1 });
  P(D, 159.2, CO.cook(804, { hat: 'none' }), 'carryStand', { carry: 'coalbag', role: 'Kitchen porter', note: 'Bringing coal for the ranges: the galley burns it like a small stokehold.' });
  P(D, 150.4, CO.saloon(805), 'stand', { carry: 'tray', role: 'Saloon steward', note: 'Queuing at the hot press.' }); P(D, 151.4, CO.saloon(806), 'stand', { role: 'Saloon steward', facing: 1 });
  S.story({ name: 'plate run', actors: { s: { role: 'Saloon steward', costume: CO.saloon(807) } }, script: function (a) {
    a.s.at(150.2, Y(D, 150.2), -1).note('Collecting a cloched dish at the hot press').pose('press', 3).carry('tray')
      .walkTo([[149.2, Y(D, 149.2)], [142.6, Y(D, 142.6)], [134.2, Y(D, 134.2)]], { speed: 1.2, note: 'Carrying the dish through to the saloon' })
      .pose('press', 2.5, { note: 'Serving' }).carry(null).walkTo([[142.6, Y(D, 142.6)], [150.2, Y(D, 150.2)]], { speed: 1.2, note: 'Back to the pantry for the next course' }).wait(2);
  } });
  T.item(S, { x0: 171, x1: 178, y0: 5.92, y1: 9.0, name: 'hospital' }, function (g) {
    var top = CC - 0.2; T.rm(g, 171.05, 177.65, D, top, '#f4f4ee', '#8a8f98');
    [171.4, 173.5].forEach(function (x) { K.bed(g, x, D, 1.9, { blanket: '#ffffff', head: true, color: 'iron' }); });
    g.rect(175.6, D, 0.8, 0.85, { fill: '#e9ecee', stroke: INK, lw: 'fine' }); g.rect(176.5, D, 1.0, 2.1, { fill: '#cfd9dc', stroke: INK, lw: 'fine' }); if (g.px > 9) K.shelf(g, 176.55, D + 0.6, 0.9, 1.4, { goods: 'bottles', rows: 3 });
    if (g.px > 10) g.text('+', 174.2, D + 2.3, { size: 0.4, fill: '#c2332b', align: 'center' });
  });
  P(D, 175.3, CO.officer(810, { hair: '#e8e8e8', moustache: true }), 'inspect', { name: 'Dr William O\'Loughlin', role: 'Ship\'s surgeon', note: 'Dressing a stoker\'s burnt hand. He has been at sea for forty years.', facing: -1 });
  P(D, 174.6, CO.greaser(811, { hat: 'none', top: '#e9e4d6' }), 'sit', { role: 'Fireman', note: 'Burnt his hand on a furnace door rake.', facing: 1 });
  S.person({ costume: CO.kid(812), at: [172.35, Y(D, 172.3) + 0.5], pose: 'sleep', facing: -1, role: 'Child patient', note: 'A girl with a cough, tucked up in an iron cot.' });
  P(D, 176.9, CO.stew(813), 'stand', { role: 'Hospital steward', note: 'Measuring out a dose of linctus.' });
  S.mid({ z: 20, name: 'emergency dynamos', minPx: 6, bbox: [178, 5.8, 184, 8.4] }, function (g, t) {
    var y = Y(D, 181), run = XS.loop(t, 60) < 0.33, a = run ? t * 30 : 0;
    [178.6, 181.3].forEach(function (x, i) { g.rect(x, y, 1.8, 0.3, { fill: '#55685c', stroke: INK, lw: 'fine' }); K.generator(g, x + 0.9, y + 0.3, 0.9, 0.75, {}); K.flywheel(g, x + 0.45, y + 0.72, 0.38, i ? 0 : a, { color: 'iron' }); });
    if (g.px > 10) { g.rect(183.4, y, 0.5, 1.9, { fill: '#2a3036', stroke: INK, lw: 'fine' }); K.gauge(g, 183.65, y + 1.5, 0.15, run ? 0.6 : 0, {}); }
  });
  P(D, 180.2, CO.greaser(814), function (t) { return XS.loop(t, 60) < 0.33 ? 'inspect' : 'stand'; }, { role: 'Electrician', note: 'Test-running an emergency 30 kW dynamo, high above the waterline.', facing: 1 });
});
