/* TOWER BRIDGE part: z-north.js — inside both towers (lift cars, jiggers, counterweights, the rooms on each floor),
   the high-level walkway crowd, the north approach vaults (bonded warehouses), the north abutment river stairs with
   "Dead Man's Hole" and the watch room in the north abutment tower. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, CO = XS.costume, st = S.state;
  var W = T.WALL, R0 = T.REC + W, LA = T.LIFTA - T.LIFTW / 2 - 0.25;      // room interior from a = R0 to LA on floors 1-2
  var pubCos = ['victGent', 'victLady', 'victGent', 'victWorker', 'victBoy', 'edwLady', 'child', 'victWorker'];

  /* ======================================= LIFTS ======================================= */
  T.drawLift = function (g, L, s) {
    var w = T.LIFTW, h = T.LIFTH, x0 = L.x - w / 2, y = L.y, k;
    // suspension chains to the head sheave and the attendant's hand-rope
    g.line(L.x - 0.25, y + h, L.x - 0.25, T.F4 - 1.0, { stroke: '#3a3d45', lw: 'fine' }); g.line(L.x + 0.25, y + h, L.x + 0.25, T.F4 - 1.0, { stroke: '#3a3d45', lw: 'fine' });
    g.line(x0 + 0.12, T.ROAD + 0.2, x0 + 0.12, T.F3 + 2.2, { stroke: '#b59a6a', lw: 'hair' });
    g.rect(x0, y, w, h, { fill: '#8a5a36', stroke: INK, lw: 'obj' });
    if (g.px > 6) { for (k = 0; k < 3; k++) g.rect(x0 + 0.12 + k * 0.54, y + 1.0, 0.46, 1.5, { fill: '#9c6a42', stroke: '#5a3a22', lw: 'hair' }); g.rect(x0 + 0.1, y + 0.42, w - 0.2, 0.08, { fill: '#5a3a22' }); }
    g.rect(x0 - 0.06, y + h, w + 0.12, 0.16, { fill: '#5a3a22', stroke: INK, lw: 'fine' }); g.rect(x0, y, w, 0.12, { fill: '#3b2a1e' });
    if (g.px > 8) { K.lamp(g, L.x, y + h - 0.18, { type: 'bulb', size: 0.1, on: true, pool: 0 }); }
    // collapsible lattice gate, drawn across the car mouth when shut
    var gw = w * (1 - 0.8 * L.door);
    if (g.px > 5) { var c = g.ctx; c.beginPath(); for (var q = 0; q <= 8; q++) { var gx = x0 + gw * q / 8; c.moveTo(gx, y + 0.1); c.lineTo(gx + gw / 16, y + 2.0); c.moveTo(gx + gw / 16, y + 0.1); c.lineTo(gx, y + 2.0); } g.paint({ stroke: '#2c2f36', lw: 'hair' }); g.line(x0, y + 2.0, x0 + gw, y + 2.0, { stroke: '#2c2f36', lw: 'fine' }); }
  };
  [-1, 1].forEach(function (s) {
    var L = s < 0 ? T.liftN : T.liftS, ja = 39.7;
    S.person({ name: s < 0 ? 'Fred Ansell' : 'William Coe', role: 'Lift attendant', frame: L.frame, at: [-s * 0.55, 0.12], facing: s, z: 51, costume: T.cos.attendant(301 + s),
      pose: function () { return L.state === 'moving' ? 'haul' : 'stand'; }, note: function () { return L.state === 'moving' ? 'Pulling the hand-rope: it works the valve that lets pressure water into the jigger.' : 'Twenty-five at most, ladies first; the walkway is free.'; } });
    // floor indicator needles over each landing gate, and the second lift of the pair glimpsed in its own shaft beyond
    S.mid({ z: 3, name: 'lift dials ' + s, minPx: 9, bbox: s < 0 ? [-46, T.ROAD, -41, T.F4] : [41, T.ROAD, 46, T.F4] }, function (g, t) {
      var la = T.LIFTA - T.LIFTW / 2 - 0.2, lw = T.LIFTW + 0.4, xc = s * (la + lw / 2), f = clamp((L.y - T.ROAD) / (T.F3 - T.ROAD), 0, 1), an = PI * (1 - f);
      [T.ROAD, T.F1, T.F2, T.F3].forEach(function (yy) { var y = yy + 2.2 + 0.38; g.line(xc, y, xc + 0.18 * cos(an), y + 0.18 * sin(an), { stroke: C.sigRed, lw: 'fine' }); g.circle(xc, y, 0.03, INK); });
      var u = XS.loop(t + (s > 0 ? 70 : 0), 140) * 140, y2 = T.ROAD + (T.F3 - T.ROAD) * (u < 40 ? 0 : u < 95 ? XS.ease((u - 40) / 55, 'inOut') : u < 110 ? 1 : 1 - XS.ease((u - 110) / 30, 'inOut'));
      g.alpha(0.28); g.rect(xc - T.LIFTW * 0.42, y2, T.LIFTW * 0.84, T.LIFTH * 0.92, { fill: '#5a3a22', stroke: INK, lw: 'hair' }); g.line(xc - 0.2, y2 + T.LIFTH * 0.92, xc - 0.2, T.F4 - 1.0, { stroke: INK, lw: 'hair' }); g.line(xc + 0.2, y2 + T.LIFTH * 0.92, xc + 0.2, T.F4 - 1.0, { stroke: INK, lw: 'hair' }); g.alpha(1);
    });
    // the jigger: a short hydraulic ram with sheaves at each end, 10:1, and the counterweight in its slot
    S.mid({ z: 4, name: 'jigger ' + s, bbox: [s * ja - 1.5, T.ROAD, s * ja + 1.5, 21] }, function (g) {
      var ext = (L.y - T.ROAD) / 10, x = s * ja, y0 = T.ROAD + 0.5, top = y0 + 4.0 + ext, i;
      g.rect(x - 0.6, T.ROAD, 1.2, 0.5, { fill: '#77736c', stroke: INK, lw: 'fine' });
      g.rect(x - 0.23, y0, 0.46, 4.0, { fill: C.mgreen, stroke: INK, lw: 'obj' }); g.rect(x - 0.3, y0 + 3.85, 0.6, 0.2, { fill: C.choc, stroke: INK, lw: 'fine' });
      g.rect(x - 0.15, y0 + 4.0, 0.3, ext + 0.1, { fill: C.bright, stroke: INK, lw: 'fine' });
      if (g.px > 7) g.line(x - 0.08, y0 + 4.05, x - 0.08, top, { stroke: '#f2f2ee', lw: 'hair' });
      g.rect(x - 0.45, 19.0, 0.9, 0.35, { fill: C.choc, stroke: INK, lw: 'fine' });
      var c = g.ctx; c.beginPath(); for (i = 0; i < 5; i++) { var dx = -0.32 + i * 0.16; c.moveTo(x + dx, top + 0.2); c.lineTo(x + dx, 19.0); } g.paint({ stroke: '#3a3d45', lw: 'hair' });
      g.circle(x, top + 0.2, 0.38, { fill: '#6b6f78', stroke: INK, lw: 'fine' }); g.circle(x, 18.85, 0.38, { fill: '#6b6f78', stroke: INK, lw: 'fine' });
      if (g.px > 10) { g.circle(x, top + 0.2, 0.06, INK); g.circle(x, 18.85, 0.06, INK); }
      g.line(x + s * 0.4, 18.85, s * (T.LIFTA - 0.25), T.F4 - 1.0, { stroke: '#3a3d45', lw: 'hair' });
      // counterweight: cast-iron slabs moving opposite to the car
      var cy = T.ROAD + (T.F3 - L.y) * 0.95; g.rect(s * 44.75 - 0.15, cy, 0.3, 2.4, { fill: '#3b3e46', stroke: INK, lw: 'fine' });
      if (g.px > 10) for (i = 1; i < 6; i++) g.line(s * 44.75 - 0.15, cy + i * 0.4, s * 44.75 + 0.15, cy + i * 0.4, { stroke: '#6b6f78', lw: 'hair' });
      g.circle(s * 43.5, T.F4 - 1.0, 0.75, { fill: '#5d646b', stroke: INK, lw: 'fine' }); if (g.px > 8) K.wheel(g, s * 43.5, T.F4 - 1.0, 0.7, L.y * 1.4 * s, { spokes: 6, color: '#5d646b' });
    });
  });

  /* ======================================= TOWER ROOMS ======================================= */
  function room(s, f, fn, nm) { S.back({ z: -37, name: nm, bbox: s < 0 ? [-T.TW1, f - 0.4, -T.TW0, f + 7.8] : [T.TW0, f - 0.4, T.TW1, f + 7.8] }, function (g) { fn(g, s, f); }); }
  var X = function (s, a, w) { return T.xl(s, a, w); };
  [-1, 1].forEach(function (s) {
    var F1 = T.F1, F2 = T.F2, F3 = T.F3;
    // floor 1: north = low-pressure tank room and carpenter's bench; south = the resident engineer's drawing office
    room(s, F1, function (g, s, f) {
      if (s < 0) {
        K.tank(g, X(s, 37.8, 2.6), f, 2.6, 1.5, { level: 0.62, liquid: 'water', bands: 3, color: C.choc });
        K.table(g, X(s, 40.6, 1.6), f, 1.6, { h: 0.85, items: 'tools' }); if (g.px > 10) { g.rect(X(s, 40.7, 1.4), f + 0.85, 1.4, 0.06, { fill: '#d8b98a', stroke: INK, lw: 'hair' }); }
        K.shelf(g, X(s, 38.0, 1.8), f + 2.6, 1.8, 0.9, { rows: 2, goods: 'jars' });
        K.rope && g.px > 6 && K.rope(g, [[s * 41.6, f + 3.2], [s * 41.6, f + 1.6]], { dia: 0.05 });
      } else {
        K.table(g, X(s, 38.9, 1.5), f, 1.5, { h: 0.95, items: 'maps' }); K.chair(g, s * 39.5, f, { type: 'stool', facing: -1 });
        K.table(g, X(s, 40.6, 1.4), f, 1.4, { h: 0.76, items: 'papers' }); K.chair(g, s * 41.2, f, { type: 'office', facing: 1 });
        K.shelf(g, X(s, 40.6, 1.6), f + 1.6, 1.6, 0.5, { rows: 1, goods: 'files' }); K.clock(g, s * 41.2, f + 3.4, 0.22);
        if (g.px > 9) { g.rect(X(s, 40.3, 1.7), f + 2.2, 1.7, 1.1, { fill: '#e9e2cc', stroke: INK, lw: 'fine' }); g.line(s * 40.4, f + 2.5, s * 41.9, f + 2.9, { stroke: '#4d6b8c', lw: 'hair' }); g.arc(s * 41.15, f + 2.4, 0.5, 0.3, 2.8, { stroke: '#4d6b8c', lw: 'hair' }); }   // framed bridge elevation
      }
    }, 'floor1 ' + s);
    // floor 2: stores (paint and tackle north; flags, signal lamps and spare packings south)
    room(s, F2, function (g, s, f) {
      if (s < 0) {
        for (var k = 0; k < 4; k++) K.barrel(g, s * (38.2 + k * 0.62), f, 0.55, { color: k % 2 ? '#5a3a2e' : C.redBrick });
        T.cupboard(g, X(s, 41.0, 0.8), f, 0.8, 1.9, { n: 1 }); K.crate(g, X(s, 38.0, 1.1), f + 0.55, 1.1, 0.5, { color: 'pine' });
        for (k = 0; k < 4; k++) K.bucket(g, s * (38.3 + k * 0.45), f + 2.1, { color: '#c0392b' });
        if (g.px > 6) { g.rect(X(s, 38.0, 2.0), f + 2.0, 2.0, 0.05, { fill: C.timber }); g.circle(s * 40.5, f + 3.2, 0.42, { stroke: '#a07c4f', lw: 2 }); g.circle(s * 40.5, f + 3.2, 0.3, { stroke: '#a07c4f', lw: 2 }); }
      } else {
        K.shelf(g, X(s, 38.9, 1.6), f, 1.6, 2.2, { rows: 4, goods: 'mixed' }); K.crate(g, X(s, 40.8, 0.9), f, 0.9, 0.7, { color: 'pine', label: 'GLASSES' });
        if (g.px > 7) { var fc = ['#c2281f', '#e8e2cf', '#2e8f5e', '#232c45', '#d8b23a']; for (var q = 0; q < 5; q++) g.rect(X(s, 40.6 + q * 0.3, 0.24), f + 2.2, 0.24, 0.6, { fill: fc[q], stroke: INK, lw: 'hair' }); }
      }
    }, 'floor2 ' + s);
    // walkway landing and the attic
    room(s, F3, function (g, s, f) {
      K.bench(g, X(s, 34.3, 1.8), f, 1.8, { back: true }); K.sign(g, X(s, 37.6, 2.0), f + 2.4, 2.0, 0.55, s < 0 ? 'TO THE SOUTH SIDE' : 'TO THE NORTH SIDE', { color: '#e9e4d6', text: C.navy });
      K.lamp(g, s * 38.6, f + 3.4, { type: 'gas', on: st.night > 0.5, pool: 0 });
      K.tank(g, X(s, 38.6, 2.2), T.F4, 2.2, 1.6, { level: 0.75, liquid: 'water', round: 'h', color: 'castIron' });
      if (g.px > 6) { g.rect(X(s, 34.0, 0.25), T.F4, 0.25, 2.5, { fill: C.timber, stroke: INK, lw: 'hair' }); for (var k = 0; k < 7; k++) g.line(s * 34.0, T.F4 + 0.35 * k, s * 34.25, T.F4 + 0.35 * k, { stroke: INK, lw: 'hair' }); }
    }, 'landing ' + s);
  });
  [-1, 1].forEach(function (s) {
    S.person({ role: s < 0 ? 'Carpenter' : 'Draughtsman', name: s < 0 ? 'Tom Willett' : 'Mr Arthur Pell', costume: s < 0 ? CO.victWorker(320, { garment: 'apron', garmentColor: '#c9b27e' }) : CO.victGent(321, { hat: 'none', garment: 'none' }), at: [s * (s < 0 ? 41.2 : 39.5), T.F1], facing: s < 0 ? 1 : -1, pose: s < 0 ? 'hammer' : 'sit+write', note: s < 0 ? 'Fitting a new length of mahogany handrail for the stair.' : 'Tracing the drawing of a new valve spindle for the cabins.' });
    S.person({ role: s < 0 ? 'Painter' : 'Store-keeper', costume: s < 0 ? CO.victWorker(322, { garment: 'overalls', garmentColor: '#d9d2c0' }) : CO.victWorker(323, { hat: 'cap' }), at: [s * 40.2, T.F2], facing: 1, pose: s < 0 ? 'stir' : 'inspect', note: s < 0 ? 'Mixing chocolate-brown paint for the chains.' : 'Counting signal-lamp glasses, red and green.' });
    S.person({ role: 'Walkway constable', costume: 'bobby', at: [s * 35.2, T.F3], facing: -s, pose: 'guard', note: 'The walkways are policed: pickpockets like a crowd looking up at a ship.' });
  });
  S.person({ name: 'Mr J. E. Tull', role: 'Resident engineer', costume: CO.victGent(324, { hat: 'tophat', garment: 'longcoat', garmentColor: '#2a2a2e' }), at: [41.7, T.F1], facing: -1, pose: function (t) { return XS.loop(t, 22) < 0.5 ? 'point' : 'talk'; }, note: 'Going over the cabin valve drawing with the draughtsman.' });
  S.person({ role: 'Match-seller', costume: CO.victWorker(325, { top: '#6d5a4a' }), at: [-36.5, T.F3], facing: 1, pose: 'stand', carry: 'basket', note: 'Matches, a ha\'penny a box, to the people who come up to see the view.' });

  /* ======================================= WALKWAY AND TOWERS: WANDERERS ======================================= */
  [-9, -5, -1, 3, 7, 11].forEach(function (x, i) { S.poi('walk', x, { pose: i % 3 === 0 ? 'point' : i % 3 === 1 ? 'lookout' : 'lean', dur: [5, 12], facing: i % 2 ? 1 : -1, note: 'Looking down at the Pool through the lattice.' }); });
  [-24, 22].forEach(function (x) { S.poi('walk', x, { pose: 'talk', dur: [4, 9], note: 'Stopping for a chat 43 m above the river.' }); });
  S.wander({ n: 36, floors: ['nPortal', 'walk', 'sPortal'], costume: function (i) { return CO[pubCos[i % pubCos.length]](340 + i); }, role: 'Visitor', roam: 0.7, speed: [0.9, 1.3], seed: 33,
    notes: ['Waiting for the lift: the stairs are 200 steps.', 'Getting a breath at the top.', 'Showing a country cousin the view.', 'Crossing by the top while the leaves are up.'] });
  S.person({ role: 'Photographer', name: 'Mr Silas Penrose', costume: CO.victGent(380, { hat: 'bowler' }), at: [0.6, T.F3], facing: -1, pose: 'photo', note: 'A tripod plate camera aimed down the Pool: two seconds of exposure, so nobody must move.' });
  S.mid({ z: 49, name: 'tripod', bbox: [-1.4, 43.5, 0.4, 45.3], minPx: 8 }, function (g) {
    g.line(-0.5, T.F3, -0.2, T.F3 + 1.25, { stroke: C.timber, lw: 'fine' }); g.line(0.0, T.F3, -0.2, T.F3 + 1.25, { stroke: C.timber, lw: 'fine' }); g.line(-0.9, T.F3, -0.2, T.F3 + 1.25, { stroke: C.timber, lw: 'fine' });
    g.rect(-0.5, T.F3 + 1.25, 0.5, 0.35, { fill: '#5a3a22', stroke: INK, lw: 'fine' }); g.rect(-0.75, T.F3 + 1.3, 0.25, 0.25, { fill: '#2a2a30' });
  });
  S.walker({ role: 'Sandwich-board man', costume: CO.victWorker(381, { top: '#5d5345' }), route: [[-30, T.F3], [30, T.F3]], mode: 'pingpong', speed: 0.6, z: 50, note: 'Boards fore and aft: a plain notice for a steamer trip to Margate.' });
  S.walker({ role: 'Child with a hoop', costume: CO.child(382), route: [[-20, T.F3], [16, T.F3]], mode: 'pingpong', speed: 2.4, z: 50, note: 'Bowling a hoop along the boards; the constable has had a word once already.' });

  /* ======================================= NORTH APPROACH VAULTS (Z1) ======================================= */
  var NF = T.FLOOR_N;
  for (var n = 1; n <= 10; n++) (function (n) {
    var A = T.arch(-1, n), x0 = A.x0, x1 = A.x1, xc = (x0 + x1) / 2, cr = A.crown;
    S.back({ z: -30, name: 'north vault ' + n, bbox: [x0 - 1, NF - 1, x1 + 1, cr + 1.5] }, function (g) {
      var lit = st.night > 0.5, soot = 0.1 + n * 0.012;
      g.rect(x0 - 0.1, NF, x1 - x0 + 0.2, cr - NF + 0.2, n <= 5 ? C.stock : '#a88f5c');
      if (g.px > 6) K.bricks(g, x0, NF, x1 - x0, cr - NF, { color: n <= 5 ? C.stock : '#a88f5c', course: 0.3, len: 0.6, seed: n });
      g.rect(x0 - 0.1, cr - 1.6, x1 - x0 + 0.2, 1.8, { fill: '#000', alpha: soot });
      g.rect(x0 - 0.1, NF - 0.14, x1 - x0 + 0.2, 0.14, { fill: C.setts, stroke: INK, lw: 'fine' });
      function cobweb(cx, cy, d) { if (g.px < 30) return; var c = g.ctx, k, r, an = []; for (k = 0; k <= 4; k++) an.push(-PI / 2 + d * k * PI / 8); c.beginPath(); an.forEach(function (a) { c.moveTo(cx, cy); c.lineTo(cx + 0.55 * cos(a), cy + 0.55 * sin(a)); }); for (r = 0.15; r < 0.55; r += 0.13) { c.moveTo(cx + r * cos(an[0]), cy + r * sin(an[0])); for (k = 1; k <= 4; k++) c.lineTo(cx + r * cos(an[k]) * 0.97, cy + r * sin(an[k]) * 0.97); } g.paint({ stroke: '#ece8dc', lw: 'hair', alpha: 0.7 }); }
      if (n === 7 || n === 10) {   // let but shut: a brick end wall; No. 9 with its door ajar and a chalked tally, No. 12 bricked up
        g.rect(x0, NF, x1 - x0, cr - NF, { fill: '#000', alpha: 0.08 });
        if (n === 7) {
          K.door(g, xc - 1.1, NF, 2.2, 2.7, { type: 'plank', color: '#2f5d45', arch: true });
          g.rect(xc + 0.55, NF + 0.05, 0.5, 2.3, { fill: '#1f1b1a' }); g.poly([xc + 0.55, NF + 0.05, xc + 1.1, NF - 0.05, xc + 1.1, NF + 2.55, xc + 0.55, NF + 2.35], { fill: '#2a4d3a', stroke: INK, lw: 'fine' });
          if (g.px > 14) { var c7 = g.ctx; c7.beginPath(); for (var q = 0; q < 3; q++) for (var r = 0; r < 4; r++) { c7.moveTo(xc - 0.9 + q * 0.45 + r * 0.07, NF + 1.2); c7.lineTo(xc - 0.9 + q * 0.45 + r * 0.07, NF + 1.6); } for (q = 0; q < 3; q++) { c7.moveTo(xc - 0.95 + q * 0.45, NF + 1.25); c7.lineTo(xc - 0.62 + q * 0.45, NF + 1.55); } g.paint({ stroke: '#f2efe6', lw: 'fine' }); }
          if (g.px > 10) K.sign(g, xc - 0.8, NF + 3.0, 1.6, 0.4, 'No. 9', { color: '#e9e4d6', text: INK });
          cobweb(x0 + 0.1, cr - 0.4, 1);
        } else {
          K.bricks(g, xc - 1.1, NF, 2.2, 2.9, { color: '#9a5a3e', course: 0.15, len: 0.3, seed: 77 }); g.rect(xc - 1.1, NF, 2.2, 2.9, { stroke: INK, lw: 'fine' });
          if (g.px > 10) K.sign(g, xc - 0.9, NF + 3.1, 1.8, 0.45, 'TO BE LET', { color: '#efe4c8', text: '#7a2b22' });
          cobweb(x1 - 0.1, cr - 0.4, -1);
        }
        return;
      }
      if (n >= 6) {             // open let vaults: 6 the excise gauging, 8 a cooper's shop, 9 the rat-catcher's call
        g.rect(x0, NF, x1 - x0, cr - NF, { fill: '#2a2018', alpha: 0.18 });
        K.lamp(g, x0 + 1.0, NF + 2.6, { type: 'gas', on: true, pool: 0 });
        if (n === 6) {
          g.rect(x0 + 0.5, NF, 9.8, 0.25, { fill: C.timber, stroke: INK, lw: 'hair' });
          for (var k6 = 0; k6 < 6; k6++) K.barrel(g, x0 + 3.2 + k6 * 1.25, NF + 0.25, 0.95, { lying: true, color: 'oak' });
          for (k6 = 0; k6 < 4; k6++) K.barrel(g, x0 + 3.8 + k6 * 1.25, NF + 1.2, 0.9, { lying: true, color: 'oak' });
          // a candle on the cask head and the brass dip-rod down the bunghole
          K.lamp(g, x0 + 2.55, NF + 1.25, { type: 'candle', size: 0.18, on: true, pool: 0 }); g.rect(x0 + 2.35, NF + 0.25, 0.5, 0.95, { fill: '#6e4a2c', stroke: INK, lw: 'hair' });
          g.line(x0 + 3.7, NF + 2.15, x0 + 3.55, NF + 0.6, { stroke: C.brass, lw: 1.6 }); if (g.px > 30) for (var m6 = 0; m6 < 8; m6++) g.line(x0 + 3.68 - m6 * 0.018, NF + 2.0 - m6 * 0.18, x0 + 3.74 - m6 * 0.018, NF + 2.0 - m6 * 0.18, { stroke: INK, lw: 'hair' });
          if (g.px > 10) K.sign(g, x0 + 6.6, NF + 3.0, 2.4, 0.4, 'H.M. CUSTOMS · BONDED', { color: '#e9e4d6', text: INK });
        } else if (n === 8) {
          g.rect(x0 + 0.4, NF, 2.6, 0.9, { fill: '#5a4030', stroke: INK, lw: 'fine' });                        // block
          K.barrel(g, x0 + 4.0, NF, 1.0, { color: 'oak' }); K.barrel(g, x0 + 6.6, NF, 0.95, { color: 'oak' }); K.barrel(g, x0 + 7.8, NF, 0.95, { color: 'oak' });
          for (var h8 = 0; h8 < 5; h8++) g.circle(x0 + 9.4, NF + 1.4 + h8 * 0.12, 0.42, { stroke: '#3a3a40', lw: 1.2 });   // spare hoops on a peg
          if (g.px > 14) { g.rect(x0 + 0.7, NF + 2.3, 2.2, 0.08, { fill: C.timber, stroke: INK, lw: 'hair' }); [0.9, 1.3, 1.7, 2.1, 2.5].forEach(function (u) { g.line(x0 + u, NF + 2.3, x0 + u, NF + 1.9, { stroke: '#3a3a40', lw: 1.2 }); }); }
          g.ellipse(x0 + 5.2, NF + 0.04, 0.9, 0.06, { fill: '#c9a86a' });                                       // shavings
          if (g.px > 10) K.sign(g, xc - 0.9, NF + 3.0, 1.8, 0.4, 'J. RUDD COOPER', { color: '#e9e4d6', text: INK });
        } else {
          for (var k9 = 0; k9 < 8; k9++) for (var j9 = 0; j9 < 3 - (k9 % 3 === 1 ? 1 : 0); j9++) K.sack(g, x0 + 4.2 + k9 * 0.72, NF + j9 * 0.5, 0.7, { color: j9 % 2 ? '#c9b48a' : '#b8a276' });
          g.rect(x0 + 1.5, NF, 0.7, 0.45, { fill: '#5a4030', stroke: INK, lw: 'fine' }); if (g.px > 16) { var c9 = g.ctx; c9.beginPath(); for (var w9 = 0; w9 < 6; w9++) { c9.moveTo(x0 + 1.55 + w9 * 0.12, NF + 0.45); c9.lineTo(x0 + 1.55 + w9 * 0.12, NF + 0.85); } c9.moveTo(x0 + 1.5, NF + 0.85); c9.lineTo(x0 + 2.2, NF + 0.85); g.paint({ stroke: '#3a3a40', lw: 'fine' }); }   // wire rat cage
          K.rat(g, x0 + 1.75, NF + 0.45, { size: 0.16, facing: 1 }); K.rat(g, x0 + 2.0, NF + 0.45, { size: 0.15, facing: -1 });
          if (g.px > 10) K.sign(g, xc - 0.9, NF + 3.0, 1.8, 0.4, 'CORN & SEED', { color: '#e9e4d6', text: INK });
          cobweb(x0 + 0.1, cr - 0.4, 1);
        }
        return;
      }
      K.lamp(g, x0 + 1.0, NF + 2.6, { type: 'gas', on: true, pool: 0 });
      if (n === 1) {          // wine: pipes and hogsheads on stillage
        g.rect(x0 + 0.6, NF, 9.6, 0.25, { fill: C.timber, stroke: INK, lw: 'hair' });
        for (var k = 0; k < 7; k++) K.barrel(g, x0 + 1.4 + k * 1.3, NF + 0.25, 0.9, { lying: true, color: 'oak' });
        for (k = 0; k < 5; k++) K.barrel(g, x0 + 2.0 + k * 1.3, NF + 1.15, 0.85, { lying: true, color: 'oak' });
        if (g.px > 8) K.sign(g, x0 + 7.2, NF + 2.9, 1.5, 0.35, 'NO SMOKING', { color: '#e9e4d6', text: '#9c2b22' });
      } else if (n === 2) {   // tea chests, five high
        for (k = 0; k < 9; k++) for (var j = 0; j < 5 - (k % 3 === 2 ? 1 : 0); j++) K.crate(g, x0 + 0.7 + k * 0.62, NF + j * 0.6, 0.6, 0.6, { color: '#d9c49a' });
        if (g.px > 14) for (k = 0; k < 9; k++) g.rect(x0 + 0.85 + k * 0.62, NF + 0.2, 0.3, 0.2, { fill: '#efe9d8', stroke: INK, lw: 'hair' });
        g.line(x0 + 7.4, NF + 1.3, x0 + 7.0, NF, { stroke: INK, lw: 'fine' }); K.wheel(g, x0 + 7.0, NF + 0.15, 0.15, 0, { spokes: 4 });
      } else if (n === 3) {   // wool bales and the tally clerk's sloping desk
        for (k = 0; k < 6; k++) for (j = 0; j < 3; j++) g.rrect(x0 + 0.6 + k * 1.25, NF + j * 0.72, 1.2, 0.7, 0.12, { fill: j % 2 ? '#c9b58a' : '#bda77a', stroke: INK, lw: 'fine' });
        g.poly([x0 + 8.4, NF, x0 + 8.4, NF + 1.0, x0 + 9.6, NF + 1.15, x0 + 9.6, NF], { fill: C.timber, stroke: INK, lw: 'fine' });
        if (g.px > 10) for (k = 0; k < 8; k++) g.line(x0 + 1.0 + k * 0.12, NF + 2.4, x0 + 1.0 + k * 0.12, NF + 2.7, { stroke: '#f2efe6', lw: 'fine' });   // chalk tally
      } else if (n === 4) {   // carman's stable with hay loft
        g.rect(x0 + 0.2, NF + 2.6, x1 - x0 - 0.4, 0.2, { fill: C.timber, stroke: INK, lw: 'fine' });
        for (k = 0; k < 5; k++) g.rect(x0 + 0.5 + k * 2.2, NF, 0.14, 2.6, { fill: C.timberDark || '#6b4a2e', stroke: INK, lw: 'hair' });
        g.rrect(x0 + 1.0, NF + 2.8, 4.4, 1.1, 0.3, { fill: '#d8bd6a', stroke: INK, lw: 'fine' });
        g.rect(x0 + 0.8, NF + 1.5, 1.2, 0.5, { fill: '#5a3a22', stroke: INK, lw: 'fine' }); g.rect(x0 + 5.2, NF + 1.5, 1.2, 0.5, { fill: '#5a3a22', stroke: INK, lw: 'fine' });
      } else {                // costermongers' barrows
        for (k = 0; k < 3; k++) K.cart(g, x0 + 2.2 + k * 2.7, NF, { color: k % 2 ? '#2f5d45' : '#7b5a35', w: 1.7, h: 0.35, r: 0.4, wheels: 2, facing: 1 });
      }
    });
  })(n);
  var vx = function (n, f) { var A = T.arch(-1, n); return A.x0 + f * (A.x1 - A.x0); };
  S.person({ name: 'Jim Lusty', role: 'Cooper', costume: CO.victWorker(390, { garment: 'apron', garmentColor: '#6b4a2e' }), at: [vx(1, 0.86), NF], facing: -1, pose: 'hammer', note: 'Tapping a bung home in a pipe of port under bond.' });
  S.person({ role: 'Warehouseman', costume: CO.victWorker(391), at: [vx(1, 0.08), NF], facing: 1, pose: 'inspect', note: 'Gauging how much the cask has lost to the angels.' });
  S.walker({ role: 'Porter', costume: CO.victWorker(392, { hat: 'cap' }), route: [[vx(2, 0.15), NF], [vx(2, 0.7), NF]], mode: 'pingpong', speed: 0.9, carry: 'crate', carryColor: '#d9c49a', note: 'Shifting tea chests for the sampling room.' });
  S.person({ critter: 'cat', role: 'Warehouse cat', at: [vx(2, 0.35), NF + 3.0], facing: 1, minPx: 12 });
  S.person({ role: 'Tally clerk', costume: CO.victGent(393, { hat: 'bowler', garment: 'none' }), at: [vx(3, 0.8), NF], facing: 1, pose: 'write', note: 'Ticking off bales as they come in from the docks.' });
  S.person({ role: 'Porter', costume: CO.navvy(394), at: [vx(3, 0.55), NF], facing: -1, carry: 'bale', pose: 'carryStand', note: 'A bale of Australian wool on his back.' });
  S.person({ critter: 'horse', critterOpts: { color: '#5a3b26', moving: false }, role: 'Carman\'s horse', at: [vx(4, 0.2), NF], facing: 1, minPx: 4 });
  S.person({ critter: 'horse', critterOpts: { color: '#8a6f55', moving: false }, role: 'Carman\'s horse', at: [vx(4, 0.6), NF], facing: 1, minPx: 4 });
  S.person({ role: 'Stable lad', costume: CO.victBoy(395), at: [vx(4, 0.88), NF], facing: -1, pose: 'sweep', note: 'Mucking out before the horses go back on the road.' });
  S.person({ role: 'Costermonger', costume: CO.victWorker(396, { sash: '#c23a2b' }), at: [vx(5, 0.88), NF], facing: -1, pose: 'push', note: 'Fetching his barrow for the morning market.' });
  S.person({ role: 'Plumber', name: 'Ned Turvey', costume: CO.victWorker(405, { garment: 'apron', garmentColor: '#8a8478', hat: 'flatcap' }), at: [-38.8, 52.49], facing: -1, pose: 'kneel+hammer', minPx: 6, note: 'Bossing new milled lead for the valley gutter between the roof and the turret: the old one let the rain into the attic tank room.' });
  S.person({ role: 'Exciseman', name: 'Mr Quill', costume: CO.victGent(398, { hat: 'tophat', top: '#2b2f3d' }), at: [vx(6, 0.22), NF], facing: 1, pose: 'reach', note: 'Gauging the wine pipes with his dip-rod by candlelight before the duty is paid.' });
  S.person({ role: 'Cooper', costume: CO.victWorker(399, { garment: 'apron', garmentColor: '#6b4a2e' }), at: [vx(8, 0.47), NF], facing: -1, pose: 'hammer', note: 'Driving a new iron hoop down over a cask with hammer and driver.' });
  S.person({ role: 'Rat-catcher', costume: CO.victWorker(400, { garment: 'longcoat', garmentColor: '#5d5345', hat: 'bowler' }), at: [vx(9, 0.28), NF], facing: 1, pose: 'crouch+inspect', note: 'Called in for the corn store. His terrier does the work; he does the bag.' });
  S.person({ critter: 'dog', critterOpts: { color: '#ece4d2', h: 0.38 }, role: 'Terrier', at: function (t) { return [vx(9, 0.36 + 0.07 * Math.sin(t * 0.7)), NF]; }, facing: function (t) { return Math.cos(t * 0.7) > 0 ? 1 : -1; }, minPx: 8, note: 'Nose down at the foot of the sacks.' });
  S.person({ role: 'Night watchman', costume: T.cos.watchman(397), at: [vx(7, 0.62), NF], facing: -1, pose: function () { return st.night > 0.5 ? 'sit' : 'tbDoze'; }, note: function () { return st.night > 0.5 ? 'Awake now: on watch over the let arches all night.' : 'Watching the let arches; by day he dozes on a crate by the brazier, chin on chest.'; } });
  if (!XS.poses.tbDoze) XS.poses.tbDoze = function (P, t, u, ps) { XS.poses.sit(P, t, u, ps); P.lean = 0.12; P.head = 0.42; P.blink = 1; P.hnx = 0.12; P.hny = 0.3; P.hfx = 0.1; P.hfy = 0.3; P.hy = 0.275 + 0.004 * Math.sin(t * 1.1); };
  S.back({ z: 40, name: 'watchman crate', bbox: [vx(7, 0.62) - 0.5, NF, vx(7, 0.62) + 0.5, NF + 0.6], minPx: 4 }, function (g) { K.crate(g, vx(7, 0.62) - 0.42, NF, 0.55, 0.44, { color: 'pine' }); });
  S.fx({ z: 6, name: 'watchman zzz', bbox: [vx(7, 0.62) - 1, NF + 1, vx(7, 0.62) + 1, NF + 3], minPx: 18 }, function (g, t) {
    if (st.night > 0.5) return; var x = vx(7, 0.62) - 0.25, y = NF + 1.55;
    for (var k = 0; k < 3; k++) { var u = XS.loop(t, 4.5, k / 3); g.text('z', x - 0.1 - u * 0.35, y + u * 0.8, { size: 0.12 + u * 0.1, fill: INK, alpha: Math.sin(u * Math.PI) * 0.8, font: 'serif' }); }
  });
  S.mid({ z: 48, name: 'brazier', bbox: [vx(7, 0.3), NF, vx(7, 0.55), NF + 2], minPx: 4 }, function (g) {
    var x = vx(7, 0.45); g.rect(x - 0.25, NF, 0.5, 0.6, { fill: '#2b2a30', stroke: INK, lw: 'fine' }); K.fire(g, x - 0.22, NF + 0.6, 0.44, 0.35, { intensity: 0.6, seed: 7 });
  });
  S.emitter({ kind: 'wisp', x: vx(7, 0.45), y: NF + 0.95, rate: 2, life: 2, size: 0.08, vel: [0, 0.7], wind: 0.15, strands: 2, color: '#a9a49c', alpha: 0.5, minPx: 6 });   // wisp tops out ~1.4 m above the coals, well under the arch

  /* ======================================= NORTH ABUTMENT: RIVER STAIRS, DEAD MAN'S HOLE, WATCH ROOM ======================================= */
  S.back({ z: -32, name: 'north river stairs', bbox: [-143.5, -1.5, -133.5, 8.8] }, function (g) {
    g.rect(-142.3, -0.2, 7.1, 8.4, C.granite); if (g.px > 6) K.ashlar(g, -142.3, -0.2, 7.1, 8.4, { color: C.granite, course: 0.6, len: 1.2, seed: 21 });
    g.rect(-142.3, -0.2, 7.1, 8.4, { fill: '#000', alpha: 0.18 });
    K.stairs(g, -141.9, 3.9, -136.4, 8.2, { steps: 16, solid: true, cut: false, color: '#8f8a84', rail: true });
    K.stairs(g, -136.4, 3.9, -135.4, 3.9, { steps: 1, color: '#8f8a84' });
    K.stairs(g, -136.0, -0.2, -141.6, 3.9, { steps: 16, color: '#8f8a84', rail: true });
    g.rect(-141.9, 3.75, 6.5, 0.15, { fill: '#8f8a84', stroke: INK, lw: 'fine' });
    // the mortuary recess under the lower flight
    g.rect(-141.9, -0.2, 2.6, 2.4, { fill: C.glazed, stroke: INK, lw: 'fine' }); if (g.px > 10) K.tiles(g, -141.9, -0.2, 2.6, 2.4, { color: C.glazed, size: 0.15 });
    g.rect(-141.7, -0.2, 2.2, 0.55, { fill: '#a19a90', stroke: INK, lw: 'fine' });
    K.lamp(g, -138.6, 2.7, { type: 'lantern', on: true, pool: 0 });
    if (g.px > 8) { g.circle(-135.7, 0.6, 0.12, { stroke: '#2b2f3a', lw: 1.5 }); g.line(-137.4, 2.8, -137.4, 6.6, { stroke: C.timber, lw: 2 }); g.circle(-136.8, 5.5, 0.3, { stroke: '#a07c4f', lw: 1.5 }); }
  });
  S.back({ z: -61, name: 'tide gauge north', bbox: [-134.2, -7, -133.0, 2], minPx: 4 }, function (g) {
    g.rect(-133.95, -6.5, 0.5, 7.7, { fill: '#e9e4d6', stroke: INK, lw: 'fine' });
    for (var ft = 0; ft <= 25; ft++) { var y = 0.0 - (25 - ft) * 0.3048 + 1.2; if (y < -6.5) continue; g.line(-133.95, y, ft % 5 ? -133.75 : -133.6, y, { stroke: INK, lw: 'hair' }); if (ft % 5 === 0 && g.px > 18) g.text(String(ft), -133.55, y, { size: 0.16, align: 'left', fill: INK }); }
  });
  S.person({ role: 'Thames Police constable', costume: CO.victWorker(398, { top: '#1f2740', bottom: '#1f2740', hat: 'peaked', hatColor: '#1f2740', garment: 'longcoat', garmentColor: '#1f2740' }), at: [-139.0, -0.2], facing: -1, pose: 'write', note: 'Entering a find in the occurrence book: the river gives up two or three a week.' });
  S.person({ role: 'Waterman', costume: CO.victWorker(399, { hat: 'cap', top: '#5a4a3a' }), at: [-134.6, -0.2], facing: 1, pose: 'lean', prop: 'staff', note: 'Waiting with his skiff for a fare across to Horselydown.' });
  // watch room over the road arch of the north abutment tower, and the chain saddle chamber above
  S.back({ z: -37, name: 'north watch room', bbox: [-142.3, 16, -135, 24.2] }, function (g) {
    K.table(g, -141.6, 16.2, 1.3, { h: 0.75, items: 'papers' }); K.chair(g, -140.9, 16.2, { type: 'wood', facing: 1 });
    K.clock(g, -136.0, 18.7, 0.25); g.rect(-136.2, 16.2, 0.4, 2.2, { fill: '#5a3a22', stroke: INK, lw: 'fine' });
    K.stove(g, -142.1, 16.2, 0.6, 0.7, { flue: true, fire: true });
    if (g.px > 8) { g.rect(-139.3, 17.0, 0.35, 0.5, { fill: '#5a3a22', stroke: INK, lw: 'hair' }); g.circle(-139.13, 17.3, 0.1, { fill: '#e9e4d6', stroke: INK, lw: 'hair' }); g.line(-142.0, 18.5, -142.0, 20.5, { stroke: C.brass, lw: 1.4 }); for (var k = 0; k < 3; k++) g.rect(-141.6 + k * 0.4, 18.6, 0.25, 0.9, { fill: '#2b3050', stroke: INK, lw: 'hair' }); }
  });
  /* chain saddle chamber: the chain's link plates come in from the river side, the backstay plates leave landward
     and down; both hang on one pin carried by a saddle casting on a nest of rollers, so it can creep with the heat */
  S.back({ z: -36, name: 'chain saddle', bbox: [-142.3, 20.7, -135.2, 24.1], minPx: 5 }, function (g) {
    var px = g.px, k, P = [-138.7, 22.15], ch = 19.2 * PI / 180, bs = -58.7 * PI / 180;
    // bedplate on the stone, roller nest and its cage, upper plate
    g.rect(-140.6, 20.8, 3.8, 0.28, { fill: '#3b3f48', stroke: INK, lw: 'fine' });
    g.rect(-140.35, 21.08, 3.3, 0.06, { fill: '#55595e' }); g.rect(-140.35, 21.36, 3.3, 0.06, { fill: '#55595e' });
    for (k = 0; k < 11; k++) { var rx = -140.2 + k * 0.3; g.circle(rx, 21.25, 0.115, { fill: C.bright, stroke: INK, lw: 'hair' }); if (px > 40) g.circle(rx, 21.25, 0.03, '#55595e'); }
    g.rect(-140.45, 21.42, 3.5, 0.16, { fill: '#4b5059', stroke: INK, lw: 'fine' });
    // saddle casting: a ribbed trestle up to the pin
    g.poly([-140.2, 21.58, -137.2, 21.58, -137.85, 21.95, -139.55, 21.95], { fill: '#5d646b', stroke: INK, lw: 'fine' });
    if (px > 18) { g.line(-139.6, 21.6, -139.1, 21.93, { stroke: INK, lw: 'hair' }); g.line(-137.8, 21.6, -138.3, 21.93, { stroke: INK, lw: 'hair' }); }
    // link plates: chain (4 eyebars, from the river side) and backstay (4, landward and down), alternating, over the pin
    function plates(an, len, n) { for (var i = 0; i < n; i++) { var o = (i - (n - 1) / 2) * 0.16, ex = P[0] - Math.sin(an) * o, ey = P[1] + Math.cos(an) * o, tx = ex + Math.cos(an) * len, ty = ey + Math.sin(an) * len; K.bar(g, [[ex, ey], [tx, ty]], 0.62 - Math.abs(o) * 0.8, i % 2 ? C.choc : C.chocHi, { hi: false }); } }
    plates(-ch, 3.7, 4); plates(PI - bs, 1.5, 4);
    if (px > 22) { var rv = []; for (k = 0; k < 8; k++) { var d = 0.8 + k * 0.33; rv.push(P[0] + Math.cos(ch) * d, P[1] - Math.sin(ch) * d + 0.16, P[0] + Math.cos(ch) * d, P[1] - Math.sin(ch) * d - 0.16); } g.dots(rv, 0.025, '#a8a29a'); }
    // the pin: about 30 in thick, with its nut and split cotter; oil cups on the bearing cheeks
    g.circle(P[0], P[1], 0.46, { fill: '#39424e', stroke: INK, lw: 'obj' });
    g.poly([P[0] + 0.3, P[1], P[0] + 0.15, P[1] + 0.26, P[0] - 0.15, P[1] + 0.26, P[0] - 0.3, P[1], P[0] - 0.15, P[1] - 0.26, P[0] + 0.15, P[1] - 0.26], { fill: C.bright, stroke: INK, lw: 'fine' });
    g.circle(P[0], P[1], 0.1, INK); if (px > 30) g.line(P[0] - 0.05, P[1] + 0.12, P[0] + 0.06, P[1] + 0.2, { stroke: C.brass, lw: 1.2 });
    [-139.9, -137.5].forEach(function (x) { g.rect(x - 0.06, 21.58, 0.12, 0.16, { fill: C.brass, stroke: INK, lw: 'hair' }); });
    // the oiler's things: the log on a shelf, rag on a nail, the window over the chains
    g.rect(-136.0, 22.4, 0.8, 0.06, { fill: C.timber, stroke: INK, lw: 'hair' }); g.rect(-135.9, 22.46, 0.38, 0.06, { fill: '#7a2b22', stroke: INK, lw: 'hair' });
    g.rect(-141.9, 21.9, 0.9, 1.3, { fill: T.lit() ? '#3a3f5a' : '#cfdde0', stroke: INK, lw: 'fine' }); g.line(-141.45, 21.9, -141.45, 23.2, { stroke: INK, lw: 'hair' });
    if (px > 20) g.poly([-136.3, 22.9, -136.1, 22.9, -136.15, 22.6, -136.28, 22.62], '#d9d2c0');
  });
  /* the oiler's round in the saddle chamber: oil the cups, wipe the rollers, look out at the chain, write up the log */
  S.person({ role: 'Oiler', name: 'Tom Wakeling', costume: T.cos.greaser(401), z: 52,
    at: function (t) { var u = XS.loop(t, 64) * 64, F = 20.8, A = -140.95, B = -136.5, Cw = -141.6, D = -136.3; return [u < 16 ? A : u < 20 ? A + (B - A) * (u - 16) / 4 : u < 32 ? B : u < 36 ? B + (Cw - B) * (u - 32) / 4 : u < 48 ? Cw : u < 53 ? Cw + (D - Cw) * (u - 48) / 5 : D, F]; },
    pose: function (t) { var u = XS.loop(t, 64) * 64;
      if (u < 16) return { pose: 'crouch+inspect', facing: 1, prop: 'bottle', note: 'Topping up the oil cups on the saddle bearings.' };
      if (u < 20 || (u >= 32 && u < 36) || (u >= 48 && u < 53)) return { pose: 'walk', facing: u < 20 || u >= 48 ? 1 : -1, prop: undefined, note: 'On his round of the saddle chamber.', u: t * 1.2 };
      if (u < 32) return { pose: 'crouch+inspect', facing: -1, prop: 'sponge', note: 'Wiping the grit out of the roller nest: the saddle must be free to creep as the chain warms.' };
      if (u < 48) return { pose: 'lookout', facing: -1, prop: undefined, note: 'Looking down the chain from the window, for loose rivets and pigeons.' };
      return { pose: 'write', facing: 1, prop: undefined, note: 'Entering the temperature and the saddle creep in the log.' }; } });
  S.person({ role: 'Watchman', name: 'Harry Doggett', costume: T.cos.watchman(400), at: [-138.2, 16.2], facing: 1, prop: 'telescope', pose: 'lookout', note: 'Watching the road and the river from the north abutment; he rings through to the cabins.' });
});
