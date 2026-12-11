/* HMS VICTORY part: z-mgd.js — middle gun deck (24-pounders).
   Z14 wardroom · Z15 marines' berth · Z16 midships (entry port, make-and-mend) · Z17 galley and Brodie stove (static body;
   fire, spit and smoke jack are in mech.js) · Z18 bow: bowsprit step, warrant officers' cabins, pigs. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, p = V.p, D = 'MGD';
  function B(name, fn, z, o) { return S.back(Object.assign({ z: z == null ? -20 : z, name: name }, o), fn); }
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); }
  function f(x) { return dy(D, x); }
  /* a canvas-and-deal cabin hutch against the far side */
  V.hutch = function (g, d, x0, x1, o) { o = o || {}; var y = dy(d, x0), h = Math.min(1.9, V.beamY(d, x0) - y - 0.02), col = o.col || '#d9d2b8'; g.rect(x0, y, x1 - x0, h, { fill: col, stroke: INK, lw: 'fine' }); if (g.px > 9) { g.rect(x0, y + h - 0.08, x1 - x0, 0.08, { fill: P.OAK, stroke: INK, lw: 'hair' }); var dx = o.door == null ? x0 + (x1 - x0) * 0.55 : o.door; g.rect(dx, y, 0.6, 1.6, { fill: XS.col.shade(col, -0.12), stroke: INK, lw: 'hair' }); if (g.px > 20) { for (var i = 0; i < 7; i++) g.line(dx + 0.05, y + 0.3 + i * 0.16, dx + 0.55, y + 0.3 + i * 0.16, { stroke: P.OAKS, lw: 'hair' }); g.line(x0 + 0.12, y + 0.05, x0 + 0.12, y + h - 0.1, { stroke: P.CANVASS, lw: 'hair' }); } } };
  /* seat `n` people round a mess table at x on deck d */
  V.mess = function (d, x, o) {
    o = o || {}; var seats = [[-0.82, 1, 48], [0.82, -1, 48], [-1.0, 1, 44], [1.0, -1, 44], [-0.66, 1, 52], [0.66, -1, 52]], n = o.n || 6, i, poses = o.poses || ['sit+eat', 'sit', 'sit+drink', 'sit', 'sit+read', 'sit'];
    for (i = 0; i < n; i++) { var s = seats[i]; V.p(d, x + s[0], poses[(i + (o.shift || 0)) % poses.length], (o.costume || C.sailor)(), { role: o.role || 'Seaman, watch below', note: o.notes ? o.notes[i % o.notes.length] : undefined, facing: s[1], z: s[2], dy: i > 1 && i < 4 ? 0.05 : 0, minPx: i < 2 ? 0 : i < 4 ? 10 : 12, prop: o.props ? o.props[i % o.props.length] : undefined }); }
  };

  /* ============================== Z14 WARDROOM ============================== */
  B('wardroom', function (g) {
    var i;
    /* stern locker under the wardroom lights */
    g.poly([-2.25, f(-2.2), -1.65, f(-1.7), -1.65, f(-1.7) + 0.45, -2.38, f(-2.2) + 0.45], { fill: '#9a8a6a', stroke: INK, lw: 'fine' });
    /* four canvas-screen cabins on the far side */
    [[0.5, 2.5], [2.5, 4.5], [4.5, 6.5], [6.5, 8.4]].forEach(function (c, j) { V.hutch(g, D, c[0], c[1], { col: j % 2 ? '#dcd5bd' : '#d3ccb2' }); });
    if (g.px > 20) { g.rect(1.0, f(1) + 1.2, 0.3, 0.5, { fill: P.NAVY, stroke: INK, lw: 'hair' }); g.rect(5.0, f(5) + 1.2, 0.3, 0.5, { fill: P.MRED, stroke: INK, lw: 'hair' }); }
    /* the long table down the centreline with twelve chairs, swinging tray of glasses overhead */
    box(g, 0.2, f(3.2) + 0.71, 6.0, 0.06, '#6a3d27'); [0.5, 2.2, 4.2, 5.9].forEach(function (x) { g.rect(x - 0.04, f(x), 0.08, 0.71, { fill: '#5a3222', stroke: INK, lw: 'hair' }); });
    for (i = 0; i < 6; i++) K.chair(g, 0.75 + i * 1.0, f(0.75 + i), { type: 'wood', facing: i % 2 ? -1 : 1, color: 'oak' });
    if (g.px > 16) { var ty = V.beamY(D, 3) - 0.35; g.line(2.6, ty + 0.35, 2.75, ty, { stroke: P.HEMP, lw: 'hair' }); g.line(3.6, ty + 0.35, 3.45, ty, { stroke: P.HEMP, lw: 'hair' }); box(g, 2.7, ty - 0.03, 0.8, 0.04, P.OAK, 'hair'); g.dots([2.85, ty + 0.06, 3.0, ty + 0.06, 3.15, ty + 0.06, 3.3, ty + 0.06], 0.04, '#cfe6ee');
      g.rect(1.4, f(1.4) + 0.77, 0.36, 0.03, { fill: '#7a4a2a', stroke: INK, lw: 'hair' }); g.rect(4.4, f(4.4) + 0.77, 0.3, 0.02, '#f1efe6'); K.bottles(g, 3.0, f(3) + 0.77, 0.5);
      /* parrot in a cage */
      g.rrect(7.0, V.beamY(D, 7) - 0.75, 0.42, 0.55, 0.15, { fill: '#e9e2c8', stroke: P.GILT, lw: 'fine', alpha: 0.9 }); g.ellipse(7.21, V.beamY(D, 7) - 0.5, 0.07, 0.13, { fill: '#3f8f4f', stroke: INK, lw: 'hair' }); g.line(7.21, V.beamY(D, 7) - 0.2, 7.21, V.beamY(D, 7), { stroke: P.GILT, lw: 'hair' }); }
    V.lantern(g, D, 1.9, { pool: 1.8 }); V.lantern(g, D, 5.2, { pool: 1.8 });
    K.door(g, 9.56, f(9.6), 0.06, 1.62, { type: 'panel', color: '#c4bc9f' });
    /* tiller-rope sheaves under the upper deck beams */
    if (g.px > 14) { g.circle(9.75, V.beamY(D, 9.8) - 0.14, 0.12, { fill: P.OAKS, stroke: INK, lw: 'hair' }); g.circle(10.25, V.beamY(D, 10.2) - 0.14, 0.12, { fill: P.OAKS, stroke: INK, lw: 'hair' }); }
  });
  p(D, 1.75, 'sit+write', C.lieut({ hat: 'none' }), { role: 'Lieutenant, off watch', note: 'Writing home. The letter will wait weeks for a ship bound for England.', facing: -1 });
  p(D, 3.75, 'sit+read', C.lieut({ hat: 'none' }), { role: 'Lieutenant, off watch', note: 'Reading a three-month-old newspaper for the fourth time.', facing: 1, prop: 'book' });
  p(D, 5.75, 'sit+inspect', C.marineOff({ top: '#f1ece0' }), { role: 'Lieutenant of marines', note: 'Cleaning the lock of his fusil, coat off; the lock is off the stock and in his hands.', facing: -1 });
  p(D, 7.3, 'write', C.warrant({ hat: 'none', glasses: true }), { name: 'Walter Burke', role: 'Purser', note: "Sixty-seven years old and the ship's businessman: he accounts for every biscuit and candle.", facing: 1, prop: 'clipboard' });
  p(D, -0.6, 'read', XS.costume.georgianOfficer(V.seed(), { garmentColor: '#27375f', top: '#27375f', epaulettes: false, trim: null, hat: 'none' }), { role: 'Assistant surgeon', note: 'Studying an anatomy text by the stern lights.', facing: -1, prop: 'book' });
  p(D, 2.75, 'carryStand', C.boy({ top: '#e9e2d0' }), { role: 'Wardroom servant', note: 'Clearing the breakfast things.', facing: 1, minPx: 9, carry: 'tray' });
  p(D, 8.9, 'stand', C.steward(), { role: 'Wardroom servant', note: 'Waiting for the tureen from the galley.', facing: 1, minPx: 9 });
  p(D, 9.95, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: 'On the wardroom door.', facing: 1 });

  /* ============================== Z15 MARINES' BERTH ============================== */
  B("marines' berth", function (g) {
    var i;
    /* arms racks on the far wall: thirty Sea Service muskets upright, crossbelts and cartridge boxes */
    [[13.9, 15.5], [17.9, 19.0]].forEach(function (r) { box(g, r[0], f(r[0]) + 0.25, r[1] - r[0], 0.06, P.OAK, 'hair'); box(g, r[0], f(r[0]) + 1.25, r[1] - r[0], 0.06, P.OAK, 'hair'); if (g.px > 9) for (i = 0; i < (r[1] - r[0]) / 0.105; i++) { var x = r[0] + 0.06 + i * 0.105; g.line(x, f(x) + 0.27, x, f(x) + 1.62, { stroke: '#4a3524', lw: 1.3 }); if (g.px > 30) g.line(x, f(x) + 1.3, x, f(x) + 1.66, { stroke: P.LEAD, lw: 0.8 }); } });
    if (g.px > 14) [10.4, 10.75, 11.9, 12.25, 20.6, 21.9].forEach(function (x, j) { g.rect(x, V.beamY(D, x) - 0.75, 0.3, 0.6, { fill: P.MRED, stroke: INK, lw: 'hair' }); g.line(x + 0.05, V.beamY(D, x) - 0.2, x + 0.25, V.beamY(D, x) - 0.7, { stroke: '#f4f1e8', lw: 1.2 }); });
    V.messTable(g, D, 11.23); V.messTable(g, D, 21.28);
    if (g.px > 30) { g.rect(11.1, f(11.2) + 0.76, 0.12, 0.1, { fill: '#f4f1e8', stroke: INK, lw: 'hair' }); g.rect(21.2, f(21.3) + 0.76, 0.1, 0.06, { fill: '#b9523f', stroke: INK, lw: 'hair' }); }
    V.lantern(g, D, 12.4); V.lantern(g, D, 19.3);
  });
  V.mess(D, 11.23, { n: 6, costume: C.marineOff, role: 'Private, Royal Marines', notes: ['Pipe-claying his crossbelts white. It flakes off on everything.', 'Polishing buttons with brick dust.', 'Blacking his cartridge box.'], poses: ['sit+write', 'sit', 'sit+eat', 'sit'], props: [undefined] });
  V.mess(D, 21.28, { n: 6, costume: C.marineOff, role: 'Private, Royal Marines', notes: ['Mending a gaiter strap.', 'Off duty until the next sentry relief.'], poses: ['sit', 'sit+read', 'sit', 'sit+drink'], shift: 1 });
  p(D, 16.2, 'inspect', C.marine({}), { role: 'Corporal of marines', note: 'Looking down a musket barrel for rust.', facing: -1 });
  p(D, 12.6, 'kneel+hammer', C.marine({ build: 0.72, top: '#e2b93b', cuffs: P.MRED, hat: 'none' }), { role: 'Drummer boy', note: 'Practising the long roll on a pad, so as not to send 800 men to quarters by mistake.', facing: 1, minPx: 8 });
  p(D, 19.4, 'attention', C.marine({ sash: '#8c2f2a' }), { role: 'Sergeant of marines', note: 'Twenty years a soldier, eleven of them at sea.', prop: 'halberd', facing: -1 });
  p(D, 15.6, 'crouch', C.marineOff(), { role: 'Private, Royal Marines', note: 'Dicing behind the capstan, which is against the Articles of War.', facing: 1, minPx: 12 }); p(D, 16.0 + 0.6, 'crouch', C.marineOff(), { role: 'Private, Royal Marines', note: 'Losing.', facing: -1, minPx: 12, dy: 0.04, z: 45 });

  /* ============================== Z16 MIDSHIPS ============================== */
  B('MGD midships', function (g) {
    /* entry port: decorated doorway in the far side with a gilded canopy edge */
    var ex = 27.9, ey = f(27.9), nt = V.hamOn; g.rect(ex - 0.5, ey, 1.0, 1.75, { fill: nt ? '#1a2336' : P.PORTSKY, stroke: INK, lw: 'obj' }); g.rect(ex - 0.5, ey, 1.0, 0.55, nt ? '#121a29' : P.PORTSEA); g.rect(ex - 0.6, ey + 1.75, 1.2, 0.1, { fill: P.GILT, stroke: INK, lw: 'hair' }); g.rect(ex - 0.6, ey, 0.1, 1.75, { fill: P.OCHRES, stroke: INK, lw: 'hair' }); g.rect(ex + 0.5, ey, 0.1, 1.75, { fill: P.OCHRES, stroke: INK, lw: 'hair' });
    if (g.px > 14) { g.line(ex - 0.5, ey + 0.95, ex + 0.5, ey + 0.95, { stroke: P.HEMP, lw: 'fine' }); g.path(function (c) { c.moveTo(ex - 0.6, ey + 1.85); c.quadraticCurveTo(ex, ey + 2.05, ex + 0.6, ey + 1.85); }, { stroke: P.GILT, lw: 1.4 }); }
    V.messTable(g, D, 31.33); V.messTable(g, D, 38.03);
    /* purser's slop chest, barber's bucket, ditty bags and hats on pegs */
    box(g, 23.2, f(23.4), 1.1, 0.55, '#6a4a30'); if (g.px > 20) { g.rect(23.3, f(23.4) + 0.55, 0.4, 0.1, { fill: '#2f4368', stroke: INK, lw: 'hair' }); g.rect(23.75, f(23.4) + 0.55, 0.4, 0.07, { fill: '#e9e2d0', stroke: INK, lw: 'hair' }); }
    if (g.px > 9) V.bucket(g, 33.3, f(33.3));
    [30.4, 32.2, 35.3, 39.0].forEach(function (x, j) { V.bag(g, D, x, j); });
    /* rope rail round the main hatch */
    if (g.px > 10) { g.line(28.2, f(28.2), 28.2, f(28.2) + 0.9, { stroke: P.IRON, lw: 'fine' }); g.line(31.4, f(31.4), 31.4, f(31.4) + 0.9, { stroke: P.IRON, lw: 'fine' }); g.line(29.95, f(30) + 0.9, 31.4, f(31.4) + 0.9, { stroke: P.HEMP, lw: 'fine' }); }
    V.lantern(g, D, 25.9, { pool: 1.6 }); V.lantern(g, D, 33.0); V.lantern(g, D, 39.6);
  });
  V.mess(D, 31.33, { n: 6, notes: ['Make and mend: sewing a new duck frock from purser\'s slops.', 'Tattooing an anchor on his messmate\'s forearm with gunpowder and a needle.', 'Holding very still.', 'Darning.'], poses: ['sit+write', 'sit', 'sit', 'sit+read'] });
  V.mess(D, 38.03, { n: 6, notes: ['Teaching the boys a carrick bend.', 'Plaiting a sennit hat from straw.', 'Mending a shoe he wears only ashore.'], poses: ['sit', 'sit+write', 'sit+eat', 'sit'], shift: 2 });
  p(D, 36.4, 'sitGround', C.boy(), { role: "Ship's boy", note: 'Learning knots. He must know thirty before he is rated ordinary seaman.', facing: 1, minPx: 9 }); p(D, 39.6, 'crouch', C.boy(), { role: "Ship's boy", facing: -1, minPx: 10 });
  p(D, 27.4, 'lean', C.petty(), { role: "Boatswain's mate, side party", note: 'Idle at the entry port, watching the swell go by. No boats today.', facing: 1 });
  p(D, 26.6, 'stand', C.boy({ top: '#f1efe6' }), { role: 'Side boy', note: 'White gloves ready in case a captain comes aboard.', facing: 1, minPx: 9 }); p(D, 28.9 - 0.3, 'stand', C.boy({ top: '#f1efe6' }), { role: 'Side boy', facing: -1, minPx: 9, dy: 0.04, z: 45 });
  p(D, 33.3, 'sit', C.sailor({ hat: 'none' }), { role: 'Seaman', note: 'Being shaved, on an upturned bucket. Once a week whether he needs it or not.', facing: 1 });
  p(D, 33.85, 'reach', C.idler({ garmentColor: '#d9d2bf' }), { role: "Ship's barber", note: 'A penny a shave, paid in tobacco.', facing: -1 });
  p(D, 34.9, 'stand', C.sailor(), { role: 'Seaman', note: 'Next in the queue.', facing: -1, minPx: 9 }); p(D, 35.5, 'talk', C.sailor(), { role: 'Seaman', facing: -1, minPx: 10 });
  p(D, 24.3, 'carryStand', C.steward({ garmentColor: '#8a7a62' }), { role: "Purser's steward", note: 'Issuing slops: a jacket costs 10 shillings off a man\'s pay.', facing: -1, carry: 'laundry' });
  p(D, 22.6, 'stand', C.lands(), { role: 'Landsman', note: 'Buying his first proper sea jacket.', facing: 1, minPx: 9 });
  [[30.2, 'sitGround', 1], [32.6, 'stand', -1], [36.9, 'talk', 1], [25.9, 'listen', -1], [40.2, 'stand', 1], [29.3, 'sit', -1]].forEach(function (a) { p(D, a[0], a[1], C.sailor(), { role: 'Seaman, watch below', facing: a[2], minPx: 11 }); });
  S.walker({ name: 'William Elliott', role: 'Master-at-arms', note: "The ship's policeman, doing his rounds with two corporals. Looking for lights, drink and gambling.", costume: C.petty({ top: '#27375f' }), route: V.path(D, 11.5, 39.5), mode: 'pingpong', speed: 0.75, prop: 'cane', stops: [{ i: 0, dur: 4, pose: 'inspect' }, { i: 6, dur: 5, pose: 'inspect' }] });
  S.walker({ role: "Ship's corporal", costume: C.petty(), route: V.path(D, 10.6, 38.6), mode: 'pingpong', speed: 0.75, offset: 0, minPx: 8, stops: [{ i: 0, dur: 4, pose: 'stand' }, { i: 6, dur: 5, pose: 'stand' }] });

  /* ============================== Z17 GALLEY ============================== */
  V.STOVE = { x0: 45.6, x1: 47.6, h: 1.5, flue: 46.8 };
  B('galley', function (g) {
    var y = f(46.6), i;
    /* brick-tiled hearth pad on sheet lead with a raised coaming */
    g.rect(44.9, y, 3.0, 0.07, { fill: P.BRICK, stroke: INK, lw: 'fine' }); if (g.px > 18) for (i = 1; i < 20; i++) g.line(44.9 + i * 0.15, y, 44.9 + i * 0.15, y + 0.07, { stroke: '#7d3c28', lw: 'hair' });
    /* dresser and chopping block, harness cask (padlocked), steep tub, coal box, billets, cook's hutch */
    V.hutch(g, D, 47.95, 48.95, { col: '#cfc6a6', door: 48.15 });
    K.table(g, 43.0, f(43.6), 1.3, { h: 0.85, color: 'oak', items: 'food' }); if (g.px > 16) K.shelf(g, 43.05, f(43.6) + 1.15, 1.2, 0.45, { goods: 'jars', rows: 1 });
    V.cask(g, 42.48, f(42.9), 0.0, 0.0); g.poly([42.5, f(42.9), 43.3, f(42.9), 43.38, f(42.9) + 0.85, 42.42, f(42.9) + 0.85], { fill: '#8f6d43', stroke: INK, lw: 'fine' }); if (g.px > 14) { g.line(42.46, f(42.9) + 0.25, 43.34, f(42.9) + 0.25, { stroke: P.IRON, lw: 1.4 }); g.line(42.44, f(42.9) + 0.65, 43.36, f(42.9) + 0.65, { stroke: P.IRON, lw: 1.4 }); g.rect(42.86, f(42.9) + 0.72, 0.09, 0.12, { fill: P.GILT, stroke: INK, lw: 'hair' }); }
    g.poly([44.05, f(44.4), 44.75, f(44.4), 44.8, f(44.4) + 0.5, 44.0, f(44.4) + 0.5], { fill: '#3a3d44', stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(44.03, f(44.4) + 0.5); c.quadraticCurveTo(44.4, f(44.4) + 0.75, 44.78, f(44.4) + 0.5); }, { fill: '#17181c', stroke: INK, lw: 'hair' });
    for (i = 0; i < 7; i++) g.rect(48.0 + (i % 3) * 0.02, f(48.3) + 1.95 - 1.95 + i * 0.0, 0, 0, P.OAK);
    if (g.px > 10) { g.poly([41.0, f(41.2), 41.7, f(41.2), 41.76, f(41.2) + 0.4, 40.94, f(41.2) + 0.4], { fill: '#9a7448', stroke: INK, lw: 'fine' }); g.rect(40.97, f(41.2) + 0.33, 0.76, 0.05, '#8fb3bd'); }
    /* rail with nets of meat and numbered brass tallies; mess kids in a row */
    if (g.px > 12) { g.line(44.95, y + 1.72, 45.55, y + 1.72, { stroke: P.IRON, lw: 'fine' }); for (i = 0; i < 4; i++) { g.line(45.02 + i * 0.16, y + 1.72, 45.02 + i * 0.16, y + 1.55, { stroke: P.HEMP, lw: 'hair' }); g.ellipse(45.02 + i * 0.16, y + 1.45, 0.07, 0.1, { fill: '#8c5a4a', stroke: INK, lw: 'hair' }); if (g.px > 60) g.circle(45.02 + i * 0.16, y + 1.6, 0.02, P.GILT); } for (i = 0; i < 5; i++) g.poly([43.4 + i * 0.3 - 0.11, y - 0.0, 43.4 + i * 0.3 + 0.11, y, 43.4 + i * 0.3 + 0.13, y + 0.2, 43.4 + i * 0.3 - 0.13, y + 0.2], { fill: '#b08a55', stroke: INK, lw: 'hair' }); }
    /* ---- the Brodie stove: wrought-iron range on short legs ---- */
    var x0 = V.STOVE.x0, yb = y + 0.07 + 0.15;
    [x0 + 0.1, x0 + 1.0, x0 + 1.9].forEach(function (x) { g.rect(x - 0.05, y + 0.07, 0.1, 0.15, P.IRON); });
    g.rect(x0, yb, 2.0, 1.35, { fill: '#30333b', stroke: INK, lw: 'obj' }); g.rect(x0, yb + 1.25, 2.0, 0.1, { fill: '#3d414b', stroke: INK, lw: 'fine' });
    g.rect(x0 + 0.06, yb + 0.25, 0.58, 0.8, { fill: '#17181c', stroke: INK, lw: 'fine' });                                  /* after end: the open grate (fire drawn in mech.js) */
    g.rect(x0 + 0.72, yb + 0.12, 0.6, 1.0, { fill: '#3a3e47', stroke: INK, lw: 'hair' }); if (g.px > 16) { g.circle(x0 + 0.86, yb + 0.22, 0.04, { fill: P.GILT, stroke: INK, lw: 'hair' }); g.circle(x0 + 1.18, yb + 0.22, 0.04, { fill: P.GILT, stroke: INK, lw: 'hair' }); g.line(x0 + 1.02, yb + 0.12, x0 + 1.02, yb + 1.12, { stroke: INK, lw: 'hair' }); }
    g.rect(x0 + 1.4, yb + 0.72, 0.52, 0.42, { fill: '#23252b', stroke: INK, lw: 'fine' }); g.rect(x0 + 1.4, yb + 0.2, 0.52, 0.42, { fill: '#23252b', stroke: INK, lw: 'fine' }); if (g.px > 16) { g.rect(x0 + 1.6, yb + 0.9, 0.12, 0.03, P.IRONL); g.rect(x0 + 1.6, yb + 0.38, 0.12, 0.03, P.IRONL); }   /* forward end: two ovens */
    g.path(function (c) { c.moveTo(x0 + 0.74, yb + 1.35); c.quadraticCurveTo(x0 + 0.88, yb + 1.5, x0 + 1.02, yb + 1.35); c.moveTo(x0 + 1.04, yb + 1.35); c.quadraticCurveTo(x0 + 1.18, yb + 1.5, x0 + 1.32, yb + 1.35); }, { fill: P.COPPER, stroke: INK, lw: 'fine' });   /* copper lids */
    g.circle(x0 + 0.45, yb + 1.5, 0.17, { fill: P.COPPER, stroke: INK, lw: 'fine' }); if (g.px > 14) { g.path(function (c) { c.moveTo(x0 + 0.3, yb + 1.55); c.quadraticCurveTo(x0 - 0.1, yb + 1.6, x0 - 0.18, yb + 1.1); }, { stroke: P.COPPER, lw: 1.6 }); g.rect(x0 - 0.3, yb + 0.85, 0.22, 0.25, { fill: '#9a7448', stroke: INK, lw: 'hair' }); }   /* the still and its worm */
    if (g.px > 44) g.dots([x0 + 0.1, yb + 1.3, x0 + 0.4, yb + 1.3, x0 + 0.7, yb + 1.3, x0 + 1.0, yb + 1.3, x0 + 1.3, yb + 1.3, x0 + 1.6, yb + 1.3, x0 + 1.9, yb + 1.3, x0 + 0.03, yb + 0.6, x0 + 1.97, yb + 0.6], 0.018, P.IRONL);
    /* flue: iron then copper, up through the UGD and FC to the cowl */
    g.rect(46.62, yb + 1.35, 0.36, dy('UGD', 46.8) - yb - 1.35 + 0.6, { fill: '#30333b', stroke: INK, lw: 'fine' }); g.rect(46.6, dy('UGD', 46.8) + 0.6, 0.4, dy('FC', 46.8) + 1.4 - dy('UGD', 46.8) - 0.6, { fill: P.COPPER, stroke: INK, lw: 'fine' });
    g.poly([46.55, dy('FC', 46.8) + 1.4, 47.05, dy('FC', 46.8) + 1.4, 47.3, dy('FC', 46.8) + 1.7, 46.95, dy('FC', 46.8) + 1.85, 46.55, dy('FC', 46.8) + 1.65], { fill: P.COPPER, stroke: INK, lw: 'fine' });
    if (g.px > 12) { g.line(46.6, dy('UGD', 46.8) + 1.3, 47.0, dy('UGD', 46.8) + 1.3, { stroke: '#8a5a36', lw: 'fine' }); g.line(46.6, dy('FC', 46.8) + 0.5, 47.0, dy('FC', 46.8) + 0.5, { stroke: P.VERD, lw: 'fine' }); }
    V.lantern(g, D, 42.3, { pool: 1.6 });
  }, -12);
  p(D, 46.75, 'stir', C.cook({ legs: 'long' }), { name: 'Charles Carroll', role: "Ship's cook", note: 'A Greenwich pensioner with a wooden leg, stirring 800 portions of pease in the copper with a paddle.', facing: -1, prop: 'paddle', z: 52 });
  p(D, 45.25, 'shovel', C.cook(), { role: "Cook's mate", note: 'Feeding the grate. The fire has been alight since four this morning.', facing: 1 });
  p(D, 47.9, 'reach', C.cook(), { role: "Cook's mate", note: 'Skimming slush, the fat off the boiled meat. Half is his perquisite, to sell for candles.', facing: -1, prop: 'ladle', minPx: 8 });
  p(D, 44.6, 'crouch+inspect', XS.costume.cook(V.seed(), { hat: 'cap' }), { role: "Admiral's cook", note: 'Basting a pair of fowls on the spit. Nobody turns it: a fan in the chimney does.', facing: 1, prop: 'ladle' });
  p(D, 43.6, 'hammer', XS.costume.cook(V.seed(), { hat: 'cap' }), { role: "Captain's cook", note: 'Chopping onions bought in Gibraltar.', facing: -1, prop: 'tool', minPx: 8 });
  S.person({ critter: 'victoryBeast', critterOpts: { kind: 'cat', color: '#c9a070' }, name: 'Slush', role: "Galley cat", note: 'Under the dresser, where the scraps fall.', at: [43.4, f(43.4)], facing: 1, minPx: 16, z: 40 });

  /* ============================== Z18 BOW ============================== */
  B('MGD bow', function (g) {
    V.hutch(g, D, 50.6, 52.5, { col: '#d3ccb2' }); V.hutch(g, D, 52.6, 54.5, { col: '#dcd5bd' });
    /* pig sty of hurdles */
    g.rect(55.0, f(55.5), 1.6, 0.6, { fill: '#b99a66', alpha: 0.5 }); if (g.px > 9) { for (var i = 0; i <= 8; i++) g.line(55.0 + i * 0.2, f(55.5), 55.0 + i * 0.2, f(55.5) + 0.62, { stroke: P.OAKS, lw: 'fine' }); g.line(55.0, f(55.5) + 0.6, 56.6, f(56.5) + 0.6, { stroke: P.OAKS, lw: 'obj' }); g.line(55.0, f(55.5) + 0.3, 56.6, f(56.5) + 0.3, { stroke: P.OAKS, lw: 'fine' }); }
  });
  /* bowsprit heel and step: massive oak bitts with a cross-chock (on the centreline) */
  B('bowsprit step', function (g) { var y = f(51.8), top = V.ceil(D, 51.8); g.rect(51.25, y, 0.38, top - y, { fill: P.OAK, stroke: INK, lw: 'obj' }); g.rect(52.0, y, 0.38, top - y - 0.1, { fill: P.OAK, stroke: INK, lw: 'obj' }); g.rect(51.15, y + 1.1, 1.3, 0.34, { fill: P.OAKS, stroke: INK, lw: 'fine' }); if (g.px > 20) g.dots([51.44, y + 1.27, 52.19, y + 1.27, 51.44, y + 0.4, 52.19, y + 0.4], 0.04, P.IRON); }, -8);
  p(D, 53.3, 'read', C.warrant({ build: 1.1 }), { name: 'William Bunce', role: 'Carpenter', note: 'By ship\'s tradition the tallest man aboard. Checking a list of the draught marks fore and aft.', facing: -1, prop: 'clipboard' });
  p(D, 54.8, 'reach', C.boy(), { role: "Ship's boy", note: 'Feeding the pigs on pease and biscuit dust.', facing: 1, carry: 'bucket' }); p(D, 56.9, 'crouch', C.boy(), { role: "Ship's boy", note: 'Scratching a pig behind the ear.', facing: -1, minPx: 9 });
  S.person({ critter: 'victoryBeast', role: 'Pig', note: 'Fattening for the wardroom.', at: [55.5, f(55.5)], facing: 1, scale: 0.4, critterOpts: { kind: 'pig', seed: 5 }, z: 30, minPx: 10 }); S.person({ critter: 'victoryBeast', role: 'Pig', at: [56.2, f(56.2)], facing: -1, scale: 0.4, critterOpts: { kind: 'pig', seed: 4, spots: 1 }, z: 30, minPx: 10 });
  S.walker({ role: "Boatswain's yeoman", note: 'Carrying a new coil of inch rope aft from the storeroom.', costume: C.petty(), route: V.path(D, 52.5, 23), mode: 'pingpong', speed: 1.0, carry: 'sack', carryHow: 'shoulder', stops: [{ i: 6, dur: 6, pose: 'talk' }, { i: 0, dur: 8, pose: 'reach' }], minPx: 6 });
});
