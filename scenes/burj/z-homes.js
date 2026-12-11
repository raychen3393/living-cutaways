/* BURJ part — homes: hotel rooms L4–8, Armani Residences L9–16, residences L19–37 / 44–72 / 77–108, hotel suites
   L38–39. Each bay between cross walls is one room/unit, furnished from a seeded pool of vignettes, with named
   "different lives" specials from the dossier laid over the top. Layout is computed once at build so that the
   static furniture and the people agree. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, F = G.F, CO = G.CO, C = XS.costume, hash = XS.hash;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  var blankets = ['navy', '#8c2f2a', '#3f8f5a', '#d6a94a', '#6c5fb5', '#f4f1e8', '#59616d'], sofas = ['#7d6b5d', '#3d5a80', '#8c2f2a', '#59616d', '#b08d60', '#4b6b57'];
  /* vignettes: draw(g, a, y, w, r) furnishes a slot starting at x = a; people(a, y, r) → [[dx, pose, note, opts], …] */
  var V = {
    bed: { w: 3.3, draw: function (g, a, y, w, k) { F.bed(g, a + 0.3, y, 2.0, blankets[k % 7], { head: ['#b9a58c', '#59616d', '#8c2f2a', '#e7dfcf'][k % 4] }); g.rect(a + 2.45, y, 0.45, 0.5, st('#8a6f52', 'hair')); F.lamp(g, a + 2.68, y + 0.5); if (k % 2) F.art(g, a + 0.7, y + 1.5, 1.1, 0.7, k); },
      who: [[1.3, 'sleep', 'Asleep at twenty past five: jet lag, or a night shift.', { dy: 0.5 }], [2.9, 'read', 'Reading by the lamp.'], null, [1.3, 'sit', 'Just woken up.', { dy: 0.0, dx2: 2.4 }]] },
    living: { w: 3.7, draw: function (g, a, y, w, k) { F.rug(g, a + 0.3, y, 3.2, ['#8c2f2a', '#3d5a80', '#b08d60', '#4b6b57'][k % 4]); F.sofa(g, a + 0.3, y, 2.1, sofas[k % 6], 1); F.tv(g, a + 2.6, y, 1.0); if (k % 3 === 0) F.plant(g, a + 0.1, y, 1.0); },
      who: [[1.0, 'sit', 'Watching the news with the sound off.'], [1.5, 'sit+read', 'Half reading, half looking at the view.'], [1.2, 'sit+drink', 'Tea on the sofa.'], [1.0, 'sit', 'Homework can wait.', { kid: 1 }]] },
    dine: { w: 3.9, draw: function (g, a, y, w, k) { F.kitchen(g, a + 0.2, y, 1.9, k % 2 ? '#d9d2c4' : '#b9a58c'); F.diningSet(g, a + 3.1, y, 0.9, k % 2 ? '#f4f1e8' : '#b08d60'); },
      who: [[1.0, 'stir', 'Cooking dinner: the extractor sends the smell 30 floors up a riser.', { f: -1 }], [2.5, 'sit+eat', 'An early supper.'], [3.7, 'sit+drink', 'Coffee at the kitchen table.', { f: -1 }], [1.3, 'scrub', 'Wiping down the worktop.', { f: -1, maid: 1 }]] },
    study: { w: 3.4, draw: function (g, a, y, w, k) { F.desk(g, a + 0.3, y, 1.6, 1 + k % 3); K.chair(g, a + 1.1, y, { type: 'office', facing: -1 }); K.shelf(g, a + 2.2, y, 1.1, 2.0, { goods: 'books', rows: 4 }); },
      who: [[1.1, 'sit+type', 'Working from home, 300 m above the office.', { f: -1 }], [1.1, 'sit+phone', 'On a video call.', { f: -1 }], [2.0, 'reach', 'Looking for a book.', {}], null] },
    yoga: { w: 3.1, draw: function (g, a, y, w, k) { g.rect(a + 0.5, y + 0.09, 1.9, 0.04, k % 2 ? '#6c5fb5' : '#3f8f5a'); F.plant(g, a + 2.8, y, 1.2); if (k % 2) F.art(g, a + 0.8, y + 1.4, 1.2, 0.8, k + 5); },
      who: [[1.4, 'kneel', 'Home yoga, facing the window.'], [1.4, 'dance', 'Dancing while nobody can see. (You can.)'], [1.4, 'pray', 'Evening prayer, facing west-south-west toward Mecca.', { f: -1 }], [1.4, 'sitGround', 'Stretching after a run.']] },
    music: { w: 2.6, draw: function (g, a, y, w, k) { F.piano(g, a + 0.8, y, false); K.chair(g, a + 0.3, y, { type: 'stool', facing: 1 }); F.art(g, a + 1.0, y + 1.6, 1.0, 0.6, k + 9); },
      who: [[0.3, 'sit+type', 'Practising scales; the neighbours are a concrete wall away.'], null, null, null] },
    /* an empty second home: sofa and armchair under dust sheets (their shapes show through), a rolled rug, boxes */
    dust: { w: 4.0, draw: function (g, a, y, w, k) {
      g.path(function (c) { c.moveTo(a + 0.3, y); c.lineTo(a + 0.36, y + 0.82); c.quadraticCurveTo(a + 0.45, y + 0.95, a + 0.62, y + 0.88); c.lineTo(a + 0.7, y + 0.52); c.lineTo(a + 2.2, y + 0.52); c.quadraticCurveTo(a + 2.45, y + 0.6, a + 2.5, y + 0.4); c.lineTo(a + 2.58, y); c.closePath(); }, st('#ece8dc', 'hair'));
      if (g.px > 10) { g.line(a + 0.9, y + 0.5, a + 1.0, y, { stroke: '#c9c3b2', lw: 'hair' }); g.line(a + 1.7, y + 0.52, a + 1.5, y, { stroke: '#c9c3b2', lw: 'hair' }); g.line(a + 2.2, y + 0.5, a + 2.35, y + 0.05, { stroke: '#c9c3b2', lw: 'hair' }); }
      g.path(function (c) { c.moveTo(a + 2.85, y); c.lineTo(a + 2.9, y + 0.95); c.quadraticCurveTo(a + 3.15, y + 1.05, a + 3.35, y + 0.6); c.lineTo(a + 3.5, y); c.closePath(); }, st('#e4dfd0', 'hair'));
      if (G.levelAt(y + 0.5) === 57) g.rrect(a + 3.6, y, 0.3, 0.3, 0.14, st('#8c2f2a', 'hair'));     // one forgotten ball, in one flat only if (k % 2) F.boxes(g, a + 0.5, y + 0, 0, k);
      if (g.px > 14) g.text('dust sheets', a + 1.5, y + 1.25, { size: 0.16, fill: '#5e584c', font: 'mono' });
    }, who: [null, null, null, null] },
    /* new archetypes (round 3) */
    island: { w: 3.9, draw: function (g, a, y, w, k) { F.kitchen(g, a + 0.1, y, 1.5, ['#f4f1e8', '#3d5a80', '#4b6b57', '#b9a58c'][k % 4]); g.rect(a + 2.1, y, 1.5, 0.92, st('#e7dfcf')); g.rect(a + 2.0, y + 0.92, 1.7, 0.06, st('#59616d', 'hair')); K.chair(g, a + 3.55, y, { type: 'stool', color: '#3b2a22' }); if (g.px > 10) { g.circle(a + 2.5, y + 1.05, 0.07, '#e8742a'); g.circle(a + 2.62, y + 1.04, 0.06, '#e3c62f'); g.rect(a + 2.9, y + 0.98, 0.12, 0.25, st('#f4f1e8', 'hair')); g.line(a + 2.85, G.top(G.levelAt(y)) - 0.05, a + 2.85, y + 1.9, { stroke: INK, lw: 'hair' }); g.poly([a + 2.65, y + 1.9, a + 3.05, y + 1.9, a + 2.95, y + 2.05, a + 2.75, y + 2.05], st('#d6a94a', 'hair')); } },
      who: [[1.0, 'stir', 'Chopping onions at the island; the extractor hood earns its keep.', { f: -1 }], [3.5, 'sit+eat', 'Breakfast at the island, laptop open.', { f: -1 }], [2.4, 'reach', 'Unpacking the grocery delivery.', {}], [1.1, 'scrub', 'Washing up. The dishwasher is "for guests".', { f: -1, maid: 1 }]] },
    bunk: { w: 3.2, draw: function (g, a, y, w, k) { K.bunk(g, a + 0.2, y, 1.9, { tiers: 2, gap: 0.9, color: ['#c8372d', '#2f6fb2', '#f4f1e8'][k % 3], blanket: ['#e3c62f', '#3f8f5a', '#6c5fb5'][k % 3] }); g.line(a + 2.0, y, a + 2.2, y + 1.9, { stroke: '#b9a58c', lw: 'fine' }); g.rrect(a + 2.4, y, 0.5, 0.42, 0.06, st('#e8742a', 'hair')); if (g.px > 10) { g.circle(a + 2.6, y + 0.55, 0.13, st('#f4f1e8', 'hair')); g.rect(a + 2.3, y + 1.4, 0.7, 0.5, st('#1b2238', 'hair')); g.circle(a + 2.5, y + 1.7, 0.04, '#f4f1e8'); g.circle(a + 2.8, y + 1.55, 0.03, '#e3c62f'); } },
      who: [[1.2, 'sleep', 'Top bunk: asleep with a torch still on.', { dy: 1.2, kid: 1 }], [2.6, 'sitGround', 'Lego all over the floor.', { kid: 1 }], [1.2, 'sit+read', 'Bottom bunk, comic under the covers.', { dy: 0.3, kid: 1 }], [2.7, 'kneel', 'Tidying the toy box, under protest.', { kid: 1 }]] },
    gym: { w: 3.2, draw: function (g, a, y, w, k) { F.treadmill(g, a + 0.3, y, 1); g.rect(a + 2.3, y, 0.6, 0.9, st('#3d424c', 'hair')); for (var i = 0; i < 3; i++) g.rect(a + 2.35, y + 0.15 + i * 0.25, 0.5, 0.08, '#8d969c'); g.rect(a + 0.2, y + 0.09, 1.9, 0.04, '#3f8f5a'); if (g.px > 10) F.art(g, a + 0.5, y + 1.6, 1.0, 0.5, k + 30); },
      who: [[1.0, function (t) { return { pose: 'run', u: t * 2.6 }; }, 'Ten kilometres on the treadmill, facing the Gulf.', { f: 1 }], [2.6, 'haul', 'Kettlebells before work.'], [1.4, 'sitGround', 'Cooling down.'], null] },
    move: { w: 3.6, draw: function (g, a, y, w, k) { F.boxes(g, a + 0.2, y, 6, k + 4); g.rrect(a + 2.3, y, 1.1, 0.25, 0.12, st('#3d5a80', 'hair')); g.line(a + 2.9, y, a + 3.2, y + 1.8, { stroke: '#8d969c', lw: 'obj' }); g.line(a + 3.3, y, a + 3.45, y + 1.8, { stroke: '#8d969c', lw: 'obj' }); if (g.px > 10) for (var i = 1; i < 6; i++) g.line(a + 2.9 + i * 0.05, y + i * 0.3, a + 3.3 + i * 0.03, y + i * 0.3, { stroke: '#8d969c', lw: 'hair' }); },
      who: [[1.2, 'carryStand', 'Moving in today: forty boxes, all labelled KITCHEN.', { carry: 'box' }], [3.1, 'reach', 'Hanging the first picture: is it straight?'], [1.8, 'inspect', 'Checking the inventory against the boxes.', {}], [0.8, 'sitGround', 'Taking a break on a box of books.']] },
    party: { w: 4.2, all: true, draw: function (g, a, y, w, k) { K.table(g, a + 2.6, y, 1.3, { items: 'food', cloth: '#f4f1e8' }); var c = g.ctx, i; if (g.px > 8) { c.beginPath(); c.moveTo(a + 0.1, y + 2.3); c.quadraticCurveTo(a + 2.1, y + 1.9, a + 4.1, y + 2.3); g.paint({ stroke: INK, lw: 'hair' }); var d = []; for (i = 0; i < 10; i++) { var u = i / 9; d.push(a + 0.1 + 4 * u, y + 2.3 - 0.4 * 4 * u * (1 - u) * 0.5); } g.dots(d, 0.05, '#ffe6a0'); } },
      who: [[0.5, 'drink', 'A housewarming: everyone ends up by the window.'], [1.1, 'talk', '"…and you can see Abu Dhabi on a clear day." You cannot.'], [1.7, 'dance', 'Somebody has to start the dancing.'], [2.3, 'eat', 'Guarding the samosas.', { f: 1 }]] },      // round 4: nobody stands inside the food table (2.6–3.9)
    prayer: { w: 2.8, draw: function (g, a, y, w, k) { g.rect(a + 0.3, y + 0.09, 1.3, 0.04, ['#8c2f2a', '#3f6f3a', '#1f3a8a'][k % 3]); g.rect(a + 1.9, y, 0.5, 0.55, st('#8a6f52', 'hair')); g.poly([a + 1.95, y + 0.55, a + 2.35, y + 0.55, a + 2.15, y + 0.75], st('#3f6f3a', 'hair')); if (g.px > 10) { F.art(g, a + 0.6, y + 1.5, 0.8, 0.45, 3); } },
      who: [[0.9, 'pray', 'Maghrib prayer on a rug turned towards Mecca.', { f: -1 }], [0.9, 'kneel', 'Quiet recitation before dinner.', { f: -1 }], [2.1, 'read', 'Reading at the stand by the window.'], null] },
    dress: { w: 3.0, draw: function (g, a, y, w, k) { F.wardrobe(g, a + 0.2, y, 1.3); g.rect(a + 1.7, y, 0.06, 1.8, '#c9cfd3'); g.rect(a + 1.6, y + 0.9, 0.3, 1.0, st('#d9e8ee', 'hair')); g.line(a + 2.1, y, a + 2.7, y + 0.9, { stroke: '#8d969c', lw: 'fine' }); g.line(a + 2.7, y, a + 2.1, y + 0.9, { stroke: '#8d969c', lw: 'fine' }); g.rect(a + 1.95, y + 0.88, 0.95, 0.06, st('#6c5fb5', 'hair')); },
      who: [[2.4, 'scrub', 'Ironing a kandura for Friday: the crease has to be perfect.', { maid: 1 }], [1.8, 'inspect', 'Which abaya for the wedding?', { f: -1 }], [0.9, 'reach', 'The suitcase is on top of the wardrobe. Of course.'], null] },
    /* hotel room (round 4): bed, bedside lamp, and one of five furnishings by k — suitcase on a rack, a room-service
       trolley, a writing desk, a wardrobe, a minibar + armchair — with varied duvets, curtains and a do-not-disturb tag */
    hotel: { w: 4.4, draw: function (g, a, y, w, k) {
      var duv = ['#f4f1e8', '#e9e2d0', '#dfe6ea'][k % 3], m = k % 5, px = g.px;
      F.bed(g, a + 0.3, y, 2.1, duv, { head: ['#b9a58c', '#59616d', '#8a6f52'][k % 3] }); g.rect(a + 2.5, y, 0.4, 0.5, st('#3b2a22', 'hair')); if (k % 3 !== 1) F.lamp(g, a + 2.7, y + 0.5); else if (px > 8) g.rect(a + 2.55, y + 0.5, 0.3, 0.05, '#f4f1e8');
      if (m === 0) { g.rect(a + 3.1, y, 0.06, 0.45, '#59616d'); g.rect(a + 3.9, y, 0.06, 0.45, '#59616d'); g.rect(a + 3.05, y + 0.42, 0.95, 0.05, '#59616d'); g.rrect(a + 3.1, y + 0.47, 0.85, 0.55, 0.06, st(['#c8372d', '#2f6fb2', '#22252c'][k % 3], 'hair')); if (px > 10) g.rect(a + 3.4, y + 1.02, 0.25, 0.05, '#22252c'); }   // suitcase on a luggage rack
      else if (m === 1) { g.rect(a + 3.1, y + 0.1, 0.9, 0.62, st('#f4f1e8', 'hair')); g.circle(a + 3.2, y + 0.06, 0.06, '#22252c'); g.circle(a + 3.9, y + 0.06, 0.06, '#22252c'); if (px > 9) { g.ellipse(a + 3.55, y + 0.8, 0.28, 0.1, st('#d7dcde', 'hair')); g.rect(a + 3.2, y + 0.72, 0.12, 0.14, '#c8372d'); } }   // room-service trolley under a cloche
      else if (m === 2) { F.desk(g, a + 3.0, y, 1.1); K.chair(g, a + 3.9, y, { facing: -1, color: '#3b2a22' }); }
      else if (m === 3) F.wardrobe(g, a + 3.1, y, 1.0);
      else { g.rect(a + 3.0, y, 0.55, 0.8, st('#3b2a22', 'hair')); if (px > 10) g.rect(a + 3.05, y + 0.5, 0.45, 0.22, '#1d2230'); K.chair(g, a + 3.85, y, { type: 'arm', facing: -1, color: '#8c6a4a' }); }   // minibar, armchair
      if (k % 2) { g.rect(a + 4.2, y + 0.1, 0.12, 2.4, st(['#c9b28a', '#8c2f2a', '#6f8a7a'][k % 3], 'hair')); if (px > 12) g.line(a + 4.26, y + 0.1, a + 4.26, y + 2.5, { stroke: '#5a4a38', lw: 'hair' }); }   // curtain drawn at the window side
      if (k === 7 && px > 9) { g.rect(a - 0.95, y + 1.0, 0.14, 0.32, st('#c8372d', 'hair')); if (px > 30) g.text('DND', a - 0.88, y + 1.16, { size: 0.06, fill: '#ffffff' }); }
    },
      who: [[1.3, 'sleep', 'Asleep under a hotel robe after a fourteen-hour flight.', { dy: 0.5, robe: 1 }], [3.4, 'reach', 'Unpacking.', {}], [3.3, 'phone', 'Telling someone at home how high up this is.'], [1.0, 'reach', 'Turn-down service: a chocolate on the pillow.', { maid: 1 }]] },
    bath: { w: 2.6, draw: function (g, a, y, w, k) { g.rect(a + 0.2, y, 2.2, 2.3, st('#d7e3e6', 'hair')); g.rrect(a + 0.4, y, 1.6, 0.55, 0.15, st('#f4f1e8', 'hair')); g.rect(a + 2.05, y + 0.6, 0.3, 0.12, st('#f4f1e8', 'hair')); }, who: [null, null, [1.2, 'sitGround', 'In the bath, behind frosted glass.', { robe: 1 }], null] }
  };
  var poolRes = ['living', 'dine', 'bed', 'study', 'island', 'bunk', 'gym', 'move', 'party', 'prayer', 'dress', 'living', 'bed', 'yoga', 'music', 'island'];
  G.TROLLEY = { 23: 1, 61: 1, 95: 1 };                // the housekeeping trolley is out on three floors, not all of them
  /* specials: [level, wall x where the bay starts, note-bearing people + tiny draw] */
  var SPEC = {};
  function spec(n, a, obj) { SPEC[n + ':' + a] = obj; }
  spec(45, 25, { draw: function (g, a, y) { g.rect(a + 0.6, y + 0.5, 4.2, 1.6, st('#2f7f8c')); }, who: [[5.4, 'reach', 'Feeding the fish in a wall-sized aquarium: the only fish in this drawing.', { f: -1 }]], fish: true });
  spec(52, 25, { draw: function (g, a, y) { g.line(a + 2.6, y, a + 2.9, y + 1.7, { stroke: '#8a6f52', lw: 'obj' }); g.line(a + 3.3, y, a + 3.0, y + 1.7, { stroke: '#8a6f52', lw: 'obj' }); g.rect(a + 2.55, y + 0.8, 0.85, 1.1, st('#f4f1e8', 'hair')); g.poly([a + 2.9, y + 0.9, a + 3.05, y + 0.9, a + 2.98, y + 1.8], '#8fb6c9'); }, who: [[2.0, 'write', 'Painting the tower, from inside the tower.', { prop: 'tool' }]] });
  spec(54, 16, { draw: function (g, a, y) { F.diningSet(g, a + 3, y, 1.3, '#f4f1e8'); ['#c8372d', '#2f6fb2', '#e3c62f', '#3f8f5a'].forEach(function (c, i) { g.line(a + 1 + i * 1.4, y + 2.0, a + 1.2 + i * 1.4, y + 1.2, { stroke: INK, lw: 'hair' }); g.ellipse(a + 1 + i * 1.4, y + 2.2, 0.2, 0.26, st(c, 'hair')); }); }, who: [[2.0, 'cheer', 'Six today.', { kid: 1 }], [4.3, 'clap', 'Birthday party: balloons, a cake and a clown who is running late.'], [5.4, 'wave', 'The clown, arriving.', { cos: C.tourist(77, { top: '#e8742a', bottom: '#6c5fb5', hat: 'bowler', hatColor: '#c8372d' }) }]] });
  spec(78, 16, { draw: function (g, a, y) { g.rect(a + 0.4, y + 0.09, 3.6, 0.25, st('#8c2f2a', 'hair')); g.line(a + 5, y, a + 5, y + 1.2, { stroke: '#8a6f52', lw: 'obj' }); g.ellipse(a + 5, y + 1.42, 0.13, 0.22, st('#7a6a58', 'hair')); }, who: [[2.2, 'sitGround', 'A majlis of floor cushions, and a hooded falcon on its perch.', { cos: C.gulfMan(78) }]] });
  spec(98, 16, { draw: function (g, a, y) { F.sofa(g, a + 0.5, y, 3.0, '#3d5a80', 1); F.tv(g, a + 5.2, y, 1.5); }, who: [[1.2, 'sit', 'Watching the football.'], [2.0, function (t) { return XS.loop(t, 40) < 0.1 ? 'cheer' : 'sit'; }, 'Leaps up every time they nearly score.'], [2.8, 'sit+drink', 'Has seen this before.']] });
  spec(100, 16, { draw: function (g, a, y) { K.table(g, a + 1.5, y, 3.0, { items: 'food', cloth: '#f4f1e8' }); for (var i = 0; i < 4; i++) K.chair(g, a + 1.3 + i * 1.1, y, { facing: i % 2 ? -1 : 1 }); }, who: [[5.3, 'lookout', 'The iftar table is laid. Up here the sun sets about two minutes later than on the ground.', { cos: C.gulfWoman(100) }]] });
  spec(90, 16, { draw: function (g, a, y) { }, who: [], vacuum: true });
  spec(39, 16, { draw: function (g, a, y) { K.table(g, a + 0.6, y, 3.2, { h: 0.74, color: '#3b2a22', cloth: '#f4f1e8', items: 'plates' }); for (var i = 0; i < 4; i++) K.chair(g, a + 0.5 + i * 1.05, y, { facing: i % 2 ? -1 : 1, color: '#5a4638' }); g.rect(a + 5.2, y, 0.3, 0.75, st('#c9cfd3', 'hair')); g.rect(a + 5.15, y + 0.75, 0.4, 0.3, st('#c9cfd3', 'hair')); g.rect(a + 5.25, y + 1.0, 0.07, 0.35, '#3f6f3a'); },
    who: [[1.6, 'sit+eat', 'Dinner for eight in the suite; six have arrived.', { cos: C.gulfMan(391) }], [2.7, 'sit+drink', 'Champagne from the bucket by the window.', { cos: C.office(392) }], [5.9, 'carryStand', 'The butler, with a silver tray and perfect timing.', { cos: C.waiter(393) }]] });
  spec(38, 25, { draw: function (g, a, y) { F.wardrobe(g, a + 0.4, y, 1.2); g.path(function (c) { c.moveTo(a + 1.75, y + 1.85); c.lineTo(a + 1.45, y + 0.15); c.lineTo(a + 2.45, y + 0.15); c.lineTo(a + 2.15, y + 1.85); c.closePath(); }, st('#fbf8f2', 'hair')); g.line(a + 1.95, y + 1.85, a + 1.95, y + 2.05, { stroke: INK, lw: 'hair' }); F.telescope(g, a + 6.4, y); },
    who: [[3.0, 'inspect', 'Tonight\'s wedding dress hangs on the wardrobe door. The banquet is on level 3.', { cos: C.gulfWoman(381), f: -1 }], [6.0, 'lookout', 'Looking through the brass telescope at the fountain, 140 m below.', { cos: C.office(382) }]] });
  var plans = {};
  G.homePlan = function (n) {
    if (plans[n]) return plans[n];
    var bays = G.bays(n), tp = G.type(n), out = [], i, j;
    for (i = 1; i < bays.length; i++) {
      var a = bays[i][0], b = bays[i][1], nose = i === bays.length - 1, r = XS.rand(n * 31 + i * 7), sp = SPEC[n + ':' + Math.round(a - 0.3)], dark = G.unitDark(n, a), slots = [];
      if (sp) { out.push({ a: a, b: b, spec: sp, slots: [] }); continue; }
      var x0 = a + (nose ? 0.2 : 1.35), lim = nose ? b - 2.2 : b - 0.1;
      if (dark) slots.push({ v: 'dust', x: x0, k: r.int(0, 9) });
      else if (tp === 'hroom' || tp === 'suite') { slots.push({ v: 'hotel', x: x0, k: r.int(0, 9) }); if (x0 + 4.5 + 2.6 <= lim) slots.push({ v: 'bath', x: x0 + 4.5, k: r.int(0, 9) }); }
      else {
        /* no two adjacent floors share a layout: avoid the vignettes the same bay used one floor down */
        var below = n > 4 && G.isHome(n - 1) ? G.homePlan(n - 1)[i - 1] : null, used = {}; if (below && below.slots) below.slots.forEach(function (q) { used[q.v] = 1; });
        var NP = poolRes.length, v1 = poolRes[r.int(0, NP - 1)], tries = 0; while (used[v1] && tries++ < 12) v1 = poolRes[r.int(0, NP - 1)];
        var v2 = poolRes[r.int(0, NP - 1)]; tries = 0; while ((v2 === v1 || used[v2]) && tries++ < 12) v2 = poolRes[r.int(0, NP - 1)];
        slots.push({ v: v1, x: x0, k: r.int(0, 9) }); var x2 = x0 + V[v1].w + 0.1, cand = [v2, 'study', 'bed', 'yoga', 'music', 'prayer', 'dress']; for (j = 0; j < cand.length; j++) if (cand[j] !== v1 && !(used[cand[j]] && j) && x2 + V[cand[j]].w <= lim) { slots.push({ v: cand[j], x: x2, k: r.int(0, 9) }); break; } }
      slots.forEach(function (s) { s.who = r.int(0, 3); s.pp = r(); });
      out.push({ a: a, b: b, slots: slots, nose: nose });
    }
    return (plans[n] = out);
  };
  function furnish(g, n) {
    var y = Y[n] + 0.09, plan = G.homePlan(n), px = g.px, tip = G.tip(n);
    if (px > 7) { g.rect(12.4, y, 1.2, 0.9, st('#b9bcc0', 'hair')); if (G.TROLLEY[n]) { g.rect(14.3, y + 0.15, 0.9, 0.9, st('#e7dfcf', 'hair')); g.rect(14.3, y + 0.15, 0.9, 0.08, '#8d969c'); g.rect(14.3, y + 0.62, 0.9, 0.06, '#8d969c'); g.circle(14.4, y + 0.07, 0.07, '#22252c'); g.circle(15.1, y + 0.07, 0.07, '#22252c'); if (px > 14) { g.rect(14.4, y + 0.7, 0.3, 0.25, '#f4f1e8'); g.rect(14.75, y + 0.7, 0.35, 0.2, '#bcd6e0'); } } if (px > 14) g.rect(15.4, y + 1.2, 0.25, 0.5, st('#c9cfd3', 'hair')); }       // lift lobby: console, linen cart, distribution board
    plan.forEach(function (u) {
      if (u.spec) u.spec.draw(g, u.a + 1.2, y); else u.slots.forEach(function (s) { V[s.v].draw(g, s.x, y, V[s.v].w, s.k); });
    });
    /* fan-coil units in the ceiling void */
    if (px > 12) for (var x = 18; x < tip - 3; x += 9) { g.rect(x, G.top(n) - 0.3, 0.9, 0.25, st('#c9cfd3', 'hair')); g.line(x + 0.9, G.top(n) - 0.12, x + 2.2, G.top(n) - 0.12, { stroke: P.chs, lw: 'hair' }); }
  }
  var count = 0;
  for (var n = 4; n < 109; n++) if (G.isHome(n)) (function (n) {
    var y = Y[n] + 0.09, tp = G.type(n), plan = G.homePlan(n), dens = tp === 'res' ? 0.46 : tp === 'suite' ? 0.9 : 0.62;
    S.back({ z: -30, name: 'home' + n, bbox: [11.5, Y[n], G.tip(n), Y[n + 1]], minPx: 4.5 }, function (g) { furnish(g, n); });
    plan.forEach(function (u, ui) {
      var who = [];
      if (u.spec) who = u.spec.who.map(function (w) { return [u.a + 1.2 + w[0], w[1], w[2], w[3] || {}]; });
      else u.slots.forEach(function (s) { if (V[s.v].all) { V[s.v].who.forEach(function (w) { who.push([s.x + w[0], w[1], w[2], w[3] || {}]); }); return; } var w = V[s.v].who[s.who]; if (w && s.pp < dens) who.push([s.x + w[0], w[1], w[2], w[3] || {}]); });
      who.forEach(function (w, wi) {
        var o = w[3], seed = n * 97 + ui * 13 + wi, cos = o.cos || (o.kid ? CO.kid(seed) : o.maid ? CO.keeper(seed) : o.robe ? CO.robe(seed) : (tp === 'hroom' || tp === 'suite') ? C.mix(['tourist', 'office', 'gulfMan', 'gulfWoman'], seed) : CO.resident(seed));
        var role = (tp === 'hroom' || tp === 'suite') ? 'Hotel guest, level ' + n : o.maid ? 'Housekeeper' : 'Resident, level ' + n;
        /* round 4: about 1 in 5 standing room people potter about (kitchen ↔ sofa ↔ window) instead of holding one pose */
        if (!u.spec && /^(stand|talk|phone|drink|reach|inspect|point|photo)$/.test(w[1]) && hash(seed, 7) < 0.22 && !o.dy) {
          var lo = u.a + 1.5, hi = u.b - 0.6, x2 = XS.clamp(w[0] + (hash(seed, 8) > 0.5 ? 1.4 : -1.4), lo, hi), x3 = XS.clamp(w[0] + (x2 > w[0] ? -0.8 : 0.8), lo, hi);
          S.walker({ role: role, note: w[2], costume: cos, route: [[w[0], y], [x2, y], [x3, y]], mode: 'pingpong', speed: 0.45, minPx: 3.5, offset: hash(seed, 9) * 40, stops: [{ i: 0, dur: 14, pose: w[1] }, { i: 1, dur: 9, pose: 'stand' }, { i: 2, dur: 7, pose: 'phone' }] });
        } else S.person({ role: role, note: w[2], costume: cos, at: [w[0], y + (o.dy || 0)], facing: o.f || (hash(seed, 2) > 0.5 ? 1 : -1), pose: w[1], prop: o.prop, carry: o.carry, minPx: 3.5 });
        count++;
      });
      if (u.spec && u.spec.fish) S.flock({ kind: 'fish', n: 7, area: [u.a + 2.0, y + 0.6, u.a + 5.8, y + 1.9], speed: 0.3, size: 0.22, color: '#e8742a', seed: 3, minPx: 9 });
      if (u.spec && u.spec.vacuum) S.mid({ z: 20, name: 'robot vacuum', bbox: [u.a, y, u.b, y + 0.3], minPx: 9 }, function (g, t) { var x = u.a + 0.6 + XS.pingpong(t, 34) * (u.b - u.a - 1.4); g.rrect(x - 0.18, y, 0.36, 0.09, 0.04, st('#22252c', 'hair')); g.circle(x, y + 0.1, 0.02, '#5fd08a'); });
    });
    /* housekeeping on hotel floors; a nose-window couple */
    if (tp === 'hroom' && n % 2 === 0) S.walker({ role: 'Housekeeper', note: 'Turn-down service: 160 rooms before eight o\'clock.', costume: CO.keeper(n), route: [[12.6, y], [15.3, y]], mode: 'pingpong', speed: 0.7, gait: 'push', stops: [{ i: 1, dur: 8, pose: 'reach' }], minPx: 3.5 });
  })(n);
  /* terraces on the setbacks: loungers, olive trees, a resident */
  G.T1.forEach(function (tr, i) {
    if (tr[0] > 400) return; var x0 = tr[1], y = tr[0] + 0.1;
    S.back({ z: -29, name: 'terrace' + i, bbox: [x0, y, x0 + 4.5, y + 3], minPx: 4 }, function (g) { g.rrect(x0 + 0.6, y + 0.25, 1.7, 0.12, 0.05, st('#f4f1e8', 'hair')); g.line(x0 + 0.7, y, x0 + 0.9, y + 0.25, { stroke: INK, lw: 'hair' }); g.line(x0 + 2.2, y, x0 + 2.0, y + 0.25, { stroke: INK, lw: 'hair' }); F.plant(g, x0 + 3.2, y, 1.5); });
    if (i % 2 === 0) S.person({ role: 'Resident on the terrace', note: 'Every setback is somebody\'s balcony, ' + Math.round(tr[0]) + ' m up.', costume: CO.resident(500 + i), at: [x0 + 1.4, y + 0.36], facing: 1, pose: 'lounge', minPx: 3.5 });
    else S.person({ role: 'Resident', note: 'Watering the olive tree. It gets a lot of sun.', costume: CO.resident(500 + i), at: [x0 + 2.6, y], facing: 1, pose: 'reach', prop: 'bucket', minPx: 3.5 });
  });
  /* stairs: the few who take them */
  var sx = (G.SH.stB[0] + G.SH.stB[1]) / 2;
  S.walker({ name: 'Dmitri Volkov', role: 'Stair runner', note: 'Runs from the ground to level 43 before work. 2,909 steps reach level 160; he has not tried that yet.', costume: C.tourist(601, { legs: 'short', sleeves: 'short', hat: 'none', top: '#c8372d' }), route: G.stairRoute('stB', 20, 30), mode: 'restart', speed: 2.0, z: 30 });
  S.walker({ role: 'Fire warden', note: 'Checking every stair door closes by itself. There are a lot of doors.', costume: CO.sec(602), route: G.stairRoute('stA', 60, 64), mode: 'pingpong', speed: 0.9, z: 30, stops: [{ i: 0, dur: 5, pose: 'inspect' }, { i: G.stairRoute('stA', 60, 62).length - 1, dur: 5, pose: 'inspect' }] });
  G.homeCount = count;
});
