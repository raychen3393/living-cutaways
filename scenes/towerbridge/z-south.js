/* TOWER BRIDGE part: z-south.js — the south approach arches 6-10 (workshop and smithy, stables, mess room, lamp room,
   let warehouse), the Bridge Master's rooms in the south abutment tower, the coal wharf in the south abutment recess
   with its lighter and hand crane, and the mudlarks on both foreshores at low water. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, CO = XS.costume, st = S.state;
  var FL = T.FLOOR_S, A = function (n) { return T.arch(1, n); };
  function archBack(n, nm, o, fn) {
    var a = A(n);
    S.back({ z: -30, name: nm, bbox: [a.x0 - 0.5, FL - 0.5, a.x1 + 0.5, a.crown + 0.5] }, function (g) { T.archRoom(g, a.x0, a.x1, a.crown, o); fn(g, a.x0, a.x1, a.crown); });
  }

  /* ---- arch 6: workshop and smithy ---- */
  archBack(6, 'workshop', { wall: '#b9a77e', dado: '#6b5a4a', dadoH: 1.2, soot: 0.3, floor: '#77736c' }, function (g, x0, x1, cr) {
    // forge hearth, hood and hand bellows
    g.rect(x0 + 0.3, FL, 1.5, 0.85, { fill: '#7a5f4a', stroke: INK, lw: 'fine' }); K.ashlar(g, x0 + 0.3, FL, 1.5, 0.85, { color: '#7a5f4a', course: 0.2, len: 0.35, seed: 3 });
    g.poly([x0 + 0.2, FL + 2.0, x0 + 1.9, FL + 2.0, x0 + 1.5, FL + 2.7, x0 + 1.4, cr - 0.4, x0 + 0.7, cr - 0.4, x0 + 0.6, FL + 2.7], { fill: '#3b3e46', stroke: INK, lw: 'fine' });
    g.poly([x0 + 1.9, FL + 1.1, x0 + 2.7, FL + 1.3, x0 + 2.7, FL + 0.8], { fill: '#6b4a2e', stroke: INK, lw: 'fine' });
    // anvil on its elm block, quench tub, leg vice
    g.rect(x0 + 3.0, FL, 0.45, 0.5, { fill: '#7b5a35', stroke: INK, lw: 'fine' }); g.poly([x0 + 2.75, FL + 0.5, x0 + 3.7, FL + 0.5, x0 + 3.85, FL + 0.75, x0 + 2.6, FL + 0.75, x0 + 2.75, FL + 0.6], { fill: '#2b2e36', stroke: INK, lw: 'fine' });
    K.barrel(g, x0 + 4.2, FL, 0.6, { color: 'oak' });
    // belt-driven lathe worked by treadle, pillar drill, pipe-screwing bench
    g.rect(x0 + 5.0, FL + 0.9, 2.0, 0.18, { fill: '#3b3e46', stroke: INK, lw: 'fine' }); g.rect(x0 + 5.1, FL, 0.15, 0.9, { fill: '#3b3e46' }); g.rect(x0 + 6.75, FL, 0.15, 0.9, { fill: '#3b3e46' });
    K.wheel(g, x0 + 5.4, FL + 0.45, 0.4, 0, { spokes: 6, color: 'castIron' }); g.rect(x0 + 5.2, FL + 1.08, 0.5, 0.35, { fill: C.mgreen, stroke: INK, lw: 'hair' });
    g.rect(x0 + 7.5, FL, 0.2, 1.9, { fill: C.mgreen, stroke: INK, lw: 'fine' }); g.rect(x0 + 7.3, FL + 1.8, 0.7, 0.25, { fill: C.mgreen, stroke: INK, lw: 'fine' });
    K.table(g, x0 + 8.3, FL, 2.2, { h: 0.85, items: 'tools' });
    // racks: 6 in flanged pipes and leather cup-packings on pegs
    for (var k = 0; k < 4; k++) g.rect(x0 + 3.0, FL + 2.0 + k * 0.32, 5.5, 0.24, { fill: '#5d646b', stroke: INK, lw: 'hair' });
    if (g.px > 8) for (k = 0; k < 7; k++) { g.line(x0 + 8.6 + k * 0.28, FL + 2.6, x0 + 8.6 + k * 0.28, FL + 2.45, { stroke: INK, lw: 'hair' }); g.arc(x0 + 8.6 + k * 0.28, FL + 2.3, 0.12, 0, PI * 2, { stroke: '#6b4a2e', lw: 1.5 }); }
  });
  S.mid({ z: 40, name: 'forge fire', bbox: [A(6).x0, FL, A(6).x0 + 2, FL + 1.6], minPx: 4 }, function (g, t) {
    var x0 = A(6).x0, b = 0.5 + 0.5 * Math.max(0, sin(t * 2.6)); K.fire(g, x0 + 0.5, FL + 0.85, 1.1, 0.3 + 0.25 * b, { intensity: 0.5 + 0.5 * b, seed: 6 });
  });
  S.emitter({ kind: 'spark', at: function (t) { return [A(6).x0 + 3.2, FL + 0.8]; }, rate: 6, life: 0.6, minPx: 10, on: function (t) { return XS.loop(t, 1.2) < 0.25; }, bbox: [A(6).x0 + 2, FL, A(6).x0 + 5, FL + 2.5] });
  var w6 = A(6).x0;
  S.person({ name: 'Ezra Monk', role: 'Blacksmith', costume: CO.victWorker(1001, { garment: 'apron', garmentColor: '#5a3a22', sleeves: 'short' }), at: [w6 + 2.55, FL], facing: 1, pose: 'hammer', note: 'Drawing out a new tie-bar for a chain barrier post.' });
  S.person({ role: 'Striker', costume: CO.victWorker(1002, { garment: 'apron', garmentColor: '#5a3a22' }), at: [w6 + 4.1, FL], facing: -1, pose: 'hammer', note: 'Swinging the sledge when the smith taps the spot.' });
  S.person({ role: 'Apprentice', costume: CO.victBoy(1003), at: [w6 + 1.95, FL], facing: -1, pose: 'pump', z: 48, note: 'Working the bellows: steady, not in fits.' });
  S.person({ role: 'Plumber', costume: CO.victWorker(1004, { garment: 'overalls', garmentColor: C.overall }), at: [w6 + 9.3, FL], facing: -1, pose: 'turn', note: 'Screwing a thread on a 6 in pipe with the stocks and dies.' });

  /* ---- arch 7: stables ---- */
  archBack(7, 'stables', { wall: '#c4ad7a', dado: '#8a6f4a', dadoH: 1.3, soot: 0.14, floor: '#8a5a44' }, function (g, x0, x1, cr) {
    for (var k = 0; k < 5; k++) { g.rect(x0 + 0.4 + k * 2.4, FL, 0.14, 1.7, { fill: '#6b4a2e', stroke: INK, lw: 'hair' }); }
    for (k = 0; k < 4; k++) { g.rect(x0 + 0.7 + k * 2.4, FL + 1.6, 1.0, 0.6, { fill: 'none', stroke: '#3b3e46', lw: 'fine' }); if (g.px > 6) g.rrect(x0 + 0.75 + k * 2.4, FL + 1.65, 0.9, 0.45, 0.1, { fill: '#d8bd6a' }); }
    g.rect(x0 + 9.9, FL, 1.0, 0.55, { fill: '#5d646b', stroke: INK, lw: 'fine' });                         // trough
    if (g.px > 6) for (k = 0; k < 4; k++) { g.circle(x0 + 10.0 + k * 0.25, FL + 2.6, 0.18, { stroke: '#3b2a1e', lw: 2 }); g.circle(x0 + 10.0 + k * 0.25, FL + 2.4, 0.04, C.brass); }  // collars and brasses
    K.crate(g, x0 + 9.9, FL + 0.6, 0.9, 0.6, { color: 'oak', label: 'CORN' });
  });
  var w7 = A(7).x0;
  [['#5a3b26', 1.3], ['#a7a39b', 3.7], ['#2d2622', 6.1]].forEach(function (h, k) { S.person({ critter: 'horse', critterOpts: { color: h[0], moving: false, h: 1.75 }, role: 'Standby horse', name: ['Captain', 'Duchess', 'Major'][k], at: [w7 + h[1], FL], facing: -1, minPx: 3, note: 'A heavy horse kept to help a loaded wagon up the 1 in 40 or drag away a broken-down cart.' }); });
  S.person({ critter: 'horse', critterOpts: { color: '#8a6f55', moving: false, harness: true, h: 1.75 }, role: 'Standby horse', name: 'Prince', at: [w7 + 8.4, FL], facing: 1, minPx: 3, note: 'Being harnessed: a dray has stuck on the approach.' });
  S.person({ role: 'Horsekeeper', name: 'Walter Bunce', costume: CO.victWorker(1010, { hat: 'cap' }), at: [w7 + 10.05, FL], facing: -1, pose: 'strap', note: 'Buckling the collar on Prince.' });
  S.person({ role: 'Horsekeeper', costume: CO.victWorker(1011, { hat: 'cap' }), at: [w7 + 5.0, FL], facing: 1, pose: 'sweep', note: 'Sweeping the brick floor towards the drain.' });
  S.person({ role: 'Stable boy', costume: CO.victBoy(1012), at: [w7 + 2.6, FL], facing: -1, carry: 'bucket', pose: 'carryStand', note: 'A bucket of water for Duchess.' });
  S.person({ critter: 'cat', role: 'Stable cat', at: [w7 + 10.3, FL + 1.2], facing: -1, minPx: 12 });

  /* ---- arch 8: staff mess and kitchen ---- */
  archBack(8, 'mess', { wall: '#e3d6b2', dado: '#3f5a48', dadoH: 1.2, soot: 0.12, floor: '#a0805f' }, function (g, x0, x1, cr) {
    K.stove(g, x0 + 0.4, FL, 1.4, 1.0, { flue: true, fire: true });
    K.shelf(g, x0 + 2.1, FL + 1.3, 1.6, 1.4, { rows: 3, goods: 'jars' });
    K.table(g, x0 + 3.9, FL, 4.2, { h: 0.76, items: 'food', cloth: false }); K.bench(g, x0 + 3.9, FL, 4.2);
    var k; T.cupboard(g, x0 + 8.4, FL, 2.4, 1.6, { n: 5 }); T.pegs(g, x0 + 8.4, FL + 2.3, 2.4, ['#3e5a82', null, '#5b5246', '#2b3550', null, '#9a9a8e', null]);
    K.bench(g, x0 + 8.5, FL, 2.0);
    K.clock(g, x0 + 6.0, FL + 2.8, 0.25);
    if (g.px > 6) { g.rect(x0 + 4.0, FL + 2.1, 1.4, 0.9, { fill: '#2b3330', stroke: INK, lw: 'fine' }); for (k = 0; k < 3; k++) g.line(x0 + 4.15, FL + 2.8 - k * 0.25, x0 + 5.1, FL + 2.8 - k * 0.25, { stroke: '#e8e4d8', lw: 'hair' });   // duty board
      g.rect(x0 + 7.0, FL + 2.0, 0.9, 0.7, { fill: '#e9e2cc', stroke: '#7b5a35', lw: 1.5 }); g.line(x0 + 7.1, FL + 2.2, x0 + 7.8, FL + 2.5, { stroke: '#5a3a2e', lw: 'hair' });   // print of the opening
      g.ellipse(x0 + 2.9, FL + 3.0, 0.7, 0.25, { fill: '#a4a7aa', stroke: INK, lw: 'hair' }); }    // tin bath on the wall
  });
  var w8 = A(8).x0;
  S.person({ name: 'Mrs Ada Peck', role: 'Mess cook', costume: CO.cook(1020), at: [w8 + 1.9, FL], facing: -1, pose: 'stir', note: 'A stockpot that is never allowed to go off the boil: three shifts eat here.' });
  [[4.4, 1], [5.6, 1], [6.8, -1], [7.6, -1]].forEach(function (p, k) { S.person({ role: 'Off-shift man', costume: k % 2 ? T.cos.greaser(1021 + k) : T.cos.stoker(1021 + k), at: [w8 + p[0], FL], facing: p[1], pose: k === 2 ? 'sit+drink' : 'sit+eat', note: ['Bread, cheese and an onion after a night on the firing floor.', 'Tea, stewed black.', 'Arguing about Millwall.', 'Reading out the shipping news.'][k] }); });
  S.person({ role: 'Off-shift man', costume: T.cos.stoker(1026), at: [w8 + 10.3, FL + 0.5], facing: 1, pose: 'sleep', note: 'Asleep with a newspaper over his face until the next shift.' });

  /* ---- arch 9: lamp room, oil and paint store ---- */
  archBack(9, 'lamp room', { wall: '#cdbd93', dado: '#7a5a3a', dadoH: 1.0, soot: 0.15, floor: '#b8a476' }, function (g, x0, x1, cr) {
    K.shelf(g, x0 + 0.4, FL, 3.0, 2.6, { rows: 4, goods: 'tins' });
    if (g.px > 6) for (var k = 0; k < 6; k++) K.lamp(g, x0 + 0.7 + k * 0.48, FL + 2.75, { type: 'lantern', on: false, size: 0.16 });
    K.table(g, x0 + 3.8, FL, 2.0, { h: 0.85, items: 'bottles' });
    for (k = 0; k < 3; k++) K.barrel(g, x0 + 6.3 + k * 0.78, FL, 0.72, { color: 'oak' });        // paraffin and colza oil in casks, on a drip tray
    g.rect(x0 + 6.2, FL, 2.5, 0.05, { fill: '#55595e', stroke: INK, lw: 'hair' });
    for (k = 0; k < 4; k++) { var tx = x0 + 8.7 + (k % 2) * 0.36, ty = FL + (k > 1 ? 0.42 : 0); g.rect(tx, ty, 0.34, 0.42, { fill: '#a9a28f', stroke: INK, lw: 'hair' }); if (g.px > 16) { g.rect(tx + 0.13, ty + 0.42, 0.08, 0.04, '#55595e'); g.line(tx + 0.05, ty + 0.3, tx + 0.29, ty + 0.3, { stroke: '#7a2f28', lw: 'fine' }); } }   // square oil tins
    for (k = 0; k < 3; k++) K.barrel(g, x0 + 9.55 + k * 0.47, FL, 0.45, { color: k ? '#5a3a2e' : C.redBrick });
    if (g.px > 6) { T.lifebuoy(g, x0 + 7.2, FL + 2.4, 0.34); T.lifebuoy(g, x0 + 8.2, FL + 2.4, 0.34); g.line(x0 + 9.4, FL + 1.0, x0 + 10.2, FL + 3.4, { stroke: C.timber, lw: 2 }); }
    if (g.px > 9) K.sign(g, x0 + 4.0, FL + 2.3, 1.7, 0.35, 'NO NAKED LIGHTS', { color: '#e9e4d6', text: '#9c2b22' });
  });
  S.person({ name: 'Ned Larkin', role: 'Lamp trimmer', costume: CO.victWorker(1030, { garment: 'apron', garmentColor: '#c9b27e' }), at: [A(9).x0 + 4.6, FL], facing: -1, pose: 'inspect', note: 'Trimming wicks and polishing the red and green glasses of the river signals.' });
  S.walker({ role: 'Lamplighter', costume: CO.victWorker(1031, { hat: 'cap' }), route: [[A(9).x0 + 1.0, FL], [A(9).x0 + 3.6, FL]], mode: 'pingpong', speed: 0.8, prop: 'staff', note: 'Collecting his pole and a can of oil for the evening round.' });

  /* ---- arch 10: let to the brewery for hops and beer ---- */
  archBack(10, 'let warehouse', { wall: '#b9a77e', soot: 0.1, floor: '#8d8a84' }, function (g, x0, x1, cr) {
    for (var k = 0; k < 6; k++) g.rrect(x0 + 0.5 + k * 0.85, FL, 0.75, 2.1, 0.2, { fill: k % 2 ? '#cbb98a' : '#d7c69a', stroke: INK, lw: 'fine' });
    if (g.px > 10) for (k = 0; k < 6; k++) g.line(x0 + 0.6 + k * 0.85, FL + 1.6, x0 + 1.15 + k * 0.85, FL + 1.6, { stroke: '#7a5a35', lw: 'hair' });
    for (k = 0; k < 4; k++) K.barrel(g, x0 + 6.4 + k * 0.95, FL, 0.95, { color: 'oak' });
    for (k = 0; k < 3; k++) K.barrel(g, x0 + 6.9 + k * 0.95, FL + 0.95, 0.9, { color: 'oak' });
  });
  S.person({ role: 'Drayman', costume: CO.victWorker(1040, { hat: 'cap', hatColor: '#9c2b22', garment: 'apron', garmentColor: '#6b4a2e' }), at: [A(10).x0 + 5.7, FL], facing: 1, pose: 'push', note: 'Rolling a full barrel to the door for the dray.' });
  S.mid({ z: 49, name: 'rolling barrel', bbox: [A(10).x0 + 5, FL, A(10).x0 + 7, FL + 1], minPx: 6 }, function (g) { K.barrel(g, A(10).x0 + 6.3, FL, 0.6, { lying: true, color: 'oak' }); });
  S.person({ role: 'Cellarman', costume: CO.victWorker(1041, { garment: 'apron', garmentColor: '#3b3328' }), at: [A(10).x0 + 4.9, FL], facing: 1, pose: 'write', note: 'Chalking the barrel count on the door.' });

  /* ======================================= BRIDGE MASTER'S ROOMS (south abutment tower) ======================================= */
  S.back({ z: -37, name: "Bridge Master's rooms", bbox: [135, 16, 142.3, 24.2] }, function (g) {
    g.rect(135.21, 16.2, 6.95, 0.1, '#8c2a24');                                              // turkey-red carpet
    K.table(g, 139.7, 16.2, 1.6, { h: 0.78, items: 'papers' }); K.chair(g, 140.5, 16.2, { type: 'arm', facing: -1 });
    K.shelf(g, 140.9, 17.0, 1.2, 2.4, { rows: 4, goods: 'books' }); K.clock(g, 136.6, 19.4, 0.2);
    g.rect(135.6, 18.2, 1.5, 1.3, { fill: '#e7dcbd', stroke: '#7b5a35', lw: 1.5 }); if (g.px > 8) { g.line(135.7, 18.85, 137.0, 18.85, { stroke: '#4d6b8c', lw: 1 }); g.circle(136.3, 18.6, 0.08, '#c2281f'); }  // chart of the Pool
    g.line(137.5, 16.2, 137.7, 17.4, { stroke: C.brass, lw: 'fine' }); g.line(137.9, 16.2, 137.7, 17.4, { stroke: C.brass, lw: 'fine' }); g.rect(137.3, 17.4, 0.9, 0.12, { fill: C.brass, stroke: INK, lw: 'hair' });   // telescope stand
    // dining room above
    K.table(g, 137.2, 20.8, 2.2, { h: 0.75, items: 'plates', cloth: true }); K.chair(g, 136.8, 20.8, { type: 'wood', facing: 1 }); K.chair(g, 139.8, 20.8, { type: 'wood', facing: -1 });
    K.shelf(g, 140.6, 20.8, 1.2, 1.5, { rows: 3, goods: 'jars' });
  });
  S.person({ name: 'The Bridge Master', role: 'Bridge Master (a naval officer)', costume: CO.shipOfficer(1050, { hat: 'peaked' }), at: [140.5, 16.2], facing: -1, pose: 'sit+write', hidden: function (t) { return T.bmAtLunch && T.bmAtLunch(t); },
    note: function () { return S.actionRunning('raise') ? 'Logging the lift in the day book: time, vessel, minutes the road was shut.' : 'Commands the traffic of road and river from this desk.'; } });
  S.person({ role: "Bridge Master's clerk", costume: CO.victGent(1051, { hat: 'none', garment: 'none' }), at: [138.6, 16.2], facing: 1, pose: function (t) { return XS.loop(t, 30) < 0.5 ? 'read' : 'talk'; }, note: 'Copying the tide tables for the week into the cabins\' books.' });
  S.person({ role: 'Messenger boy', costume: CO.victBoy(1052, { hat: 'cap', top: C.navy }), at: [136.2, 16.2], facing: 1, pose: 'attention', note: 'Waiting to run a note to the engine house.' });

  /* ======================================= SOUTH COAL WHARF: LIGHTER, CRANE, HEAVERS ======================================= */
  T.lighterY = function () { return Math.max(st.tide - 1.35, -3.4); };
  T.lighterHeel = function () { return st.tide - 1.35 < -3.4 ? 0.035 : 0; };
  S.under({ z: -46, name: 'coal lighter', bbox: [106, -6, 134, 4] }, function (g) {
    var y = T.lighterY(), a = T.lighterHeel();
    g.push().translate(120, y).rotate(a);
    g.poly([-12, 0, 12, 0, 12, 1.9, 10.8, 2.0, -10.6, 2.0, -12.2, 1.6], { fill: '#26262b', stroke: INK, lw: 'obj' });     // swim-headed, tarred
    g.rect(-12, 1.6, 24, 0.4, { fill: '#3b3e46', stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(-10, 2.0); c.quadraticCurveTo(-5, 3.3, 0, 2.7); c.quadraticCurveTo(5, 3.4, 10, 2.0); c.closePath(); }, { fill: C.coal, stroke: INK, lw: 'fine' });
    if (g.px > 6) { g.line(-11.5, 2.0, -11.5, 2.4, { stroke: INK, lw: 'fine' }); g.line(11.5, 2.0, 11.5, 2.4, { stroke: INK, lw: 'fine' }); }
    g.pop();
    // mooring chain to the wharf, slack at low water
    var yy = y + 1.8; g.path(function (c) { c.moveTo(131.8, yy); c.quadraticCurveTo(133, Math.min(yy, 0.4) - 0.6, 134.2, 0.6); }, { stroke: '#3a3d45', lw: 'fine' });
  });
  // hand crane on the staging inside the south abutment recess; basket rises and falls (story S1, 24 s)
  S.back({ z: -32, name: 'south coal staging', bbox: [134.5, -0.5, 143.5, 8.6] }, function (g) {
    g.rect(135.2, -0.2, 7.1, 8.4, '#8f8a84'); if (g.px > 6) K.ashlar(g, 135.2, -0.2, 7.1, 8.4, { color: '#8f8a84', course: 0.6, len: 1.2, seed: 24 });
    g.rect(135.2, -0.2, 7.1, 8.4, { fill: '#000', alpha: 0.18 });
    g.rect(135.2, 1.8, 7.1, 0.2, { fill: C.timber, stroke: INK, lw: 'fine' });       // staging at quay level
    K.stairs(g, 141.9, 2.0, 137.8, 8.2, { steps: 14, color: '#77736c', rail: true });
    K.track(g, 137, 142, 2.0, { sleeper: 0.5 });
  });
  T.basketY = function (t) { var u = XS.loop(t, 24); return u < 0.4 ? XS.lerp(T.lighterY() + 2.6, 6.2, XS.smooth(u / 0.4)) : u < 0.55 ? 6.2 : u < 0.9 ? XS.lerp(6.2, T.lighterY() + 2.6, XS.smooth((u - 0.55) / 0.35)) : T.lighterY() + 2.6; };
  S.mid({ z: 20, name: 'hand crane', bbox: [128, -4, 138.5, 9] }, function (g, t) {
    var by = T.basketY(t), u = XS.loop(t, 24), ang = u < 0.4 ? u / 0.4 * 30 : u < 0.55 ? 30 : u < 0.9 ? 30 - (u - 0.55) / 0.35 * 30 : 0;
    K.bar(g, [[136.0, 2.0], [131.0, 7.4]], 0.22, C.timber);                                    // wooden jib, 6 m
    g.rect(135.8, 2.0, 0.4, 1.4, { fill: '#3b3e46', stroke: INK, lw: 'fine' }); K.winch(g, 136.0, 2.9, 0.3, ang, {});
    g.line(131.0, 7.4, 131.0, by + 0.5, { stroke: '#7a5a35', lw: 'fine' }); g.line(131.0, 7.4, 136.0, 3.0, { stroke: '#7a5a35', lw: 'hair' });
    g.poly([130.65, by, 131.35, by, 131.45, by + 0.5, 130.55, by + 0.5], { fill: '#7b5a35', stroke: INK, lw: 'fine' }); if (u < 0.55) g.ellipse(131.0, by + 0.5, 0.42, 0.14, C.coal);
  });
  S.person({ name: 'Joe Pratt', role: 'Winchman', costume: CO.victWorker(1060, { hat: 'cap' }), at: [136.6, 2.0], facing: -1, pose: function (t) { var u = XS.loop(t, 24); return u < 0.4 ? 'turn' : 'stand'; }, note: 'Winding baskets of coal up out of the lighter: one hundredweight at a time.' });
  S.person({ role: 'Tallyman', costume: CO.victGent(1061, { hat: 'bowler', garment: 'none' }), at: [139.5, 2.0], facing: -1, pose: 'write', note: 'One stroke in the book for every basket: the coal merchant is paid by the ton.' });
  S.walker({ role: 'Truck pusher', costume: T.cos.stoker(1062), route: [[137.6, 2.0], [141.6, 2.0]], mode: 'pingpong', speed: 0.8, gait: 'push', stops: [{ i: 0, dur: 9, pose: 'stand', note: 'Waiting for the basket to tip into the truck.' }], note: 'Running the tip truck along the yard tramway towards the coal store.' });
  [[116.5, 1], [123.5, -1]].forEach(function (p, k) {
    S.person({ role: 'Coal heaver', name: k ? 'Big Dan Cotter' : undefined, costume: CO.victStoker(1063 + k, { hat: 'souwester', hatColor: '#3a3a3e', top: '#3a3a3e' }), at: function () { return [p[0], T.lighterY() + 2.15 + (k ? 0.35 : 0.3)]; }, facing: p[1], pose: 'shovel', z: 47, minPx: 3, note: 'Filling the baskets in the lighter\'s hold with a broad shovel.' });
  });


  /* ======================================= SOUTH APPROACH STREET FURNITURE (Z34) ======================================= */
  S.back({ z: -47, name: 'south street furniture', bbox: [155, 4, 262, 12], minPx: 3 }, function (g) {
    var y;
    y = T.roadY(250); g.rrect(249.7, y, 0.6, 1.4, 0.25, { fill: '#b8281f', stroke: INK, lw: 'fine' }); g.rect(249.65, y + 1.3, 0.7, 0.12, { fill: '#8c1f18', stroke: INK, lw: 'hair' }); if (g.px > 10) g.rect(249.85, y + 1.0, 0.3, 0.05, INK);   // pillar box
    y = T.roadY(160); g.line(160, y, 160, y + 2.6, { stroke: INK, lw: 'fine' }); g.rect(159.6, y + 2.3, 0.8, 0.45, { fill: '#e9e4d6', stroke: INK, lw: 'hair' });                     // bus stop
    y = T.roadY(213); g.rect(212.4, y, 1.4, 0.55, { fill: '#77736c', stroke: INK, lw: 'fine' }); if (g.px > 8) g.rect(212.5, y + 0.4, 1.2, 0.1, '#7d9aa0');                   // cabmen's trough
    [178, 228, 240].forEach(function (x) { var yy = T.roadY(x); g.rect(x - 0.9, yy + 0.6, 1.8, 1.1, { fill: ['#3d6a8c', '#b7473a', '#c9a338'][x % 3], stroke: INK, lw: 'fine' }); g.rect(x - 0.05, yy, 0.1, 0.6, INK); });   // blank poster boards
  });
  // round 4: two hansoms on the rank, just beyond the running carriageway (a kerb's height up, drawn behind the traffic)
  [[216.5, '#5a3b26', '#2b3040'], [221.5, '#2d2622', '#3a2a2a']].forEach(function (c, k) {
    var x = c[0], y = T.roadY(x) + 0.1;
    S.mid({ z: 43, name: 'cab on the rank ' + k, bbox: [x - 1.5, y - 0.2, x + 4, y + 3.4], minPx: 3 }, function (g, t) {
      var y = T.roadY(x) + 0.1;
      if (k === 0) T.horse(g, x, y, { facing: -1, phase: 0, moving: false, harness: true, h: 1.6, color: c[1], nosebag: true });
      else { var u = XS.loop(t, 7.3), stamp = u > 0.82 && u < 0.97;                    // the other one stamps a fore hoof now and then and tosses his head
        T.horse(g, x, y, { facing: -1, phase: stamp ? 0.2 + (u - 0.82) * 3 : 0, moving: stamp, harness: true, h: 1.6, color: c[1], toss: u > 0.45 && u < 0.6 ? Math.sin((u - 0.45) / 0.15 * Math.PI) : 0 }); }
      T.hansomBody(g, x - 1.15, y, c[2], 0, { night: st.night > 0.5 });
    });
    S.person({ role: 'Cabman', costume: CO.victGent(1080 + k, { hat: 'tophat', garment: 'longcoat', garmentColor: '#2c2a26' }), at: [x - 1.15 + 3.85, y + 2.12], facing: -1, z: 44, pose: k ? 'sit' : 'sit+read', note: k ? 'Up on his perch, waiting for a fare to come off the bridge.' : 'Up on the dickey reading the racing results while the horse has its nosebag.' });
  });
});
