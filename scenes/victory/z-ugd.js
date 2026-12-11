/* HMS VICTORY part: z-ugd.js — upper gun deck (12-pounders).
   Z08 Nelson's day cabin · Z09 dining cabin · Z10 bed place and lobby · Z11 UGD aft (school, scuttlebutt, arms) ·
   Z12 waist and fore part (wash-deck party, cooper, forge) · Z13 sick berth. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, p = V.p, D = 'UGD';
  function B(name, fn, z, o) { return S.back(Object.assign({ z: z == null ? -20 : z, name: name }, o), fn); }
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); }
  function f(x) { return dy(D, x); }
  /* a boxed hanging cot: canvas in a wooden frame slung from the beams */
  V.cot = function (g, d, x, len, o) { o = o || {}; var y = dy(d, x + len / 2) + (o.h || 1.0), by = V.beamY(d, x + len / 2); g.alpha(o.alpha || 1); g.line(x + 0.1, y + 0.26, x + 0.3, by, { stroke: P.HEMP, lw: 'fine' }); g.line(x + len - 0.1, y + 0.26, x + len - 0.3, by, { stroke: P.HEMP, lw: 'fine' });
    g.path(function (c) { c.moveTo(x, y + 0.26); c.lineTo(x + len, y + 0.26); c.lineTo(x + len - 0.05, y + 0.02); c.quadraticCurveTo(x + len / 2, y - 0.06, x + 0.05, y + 0.02); c.closePath(); }, { fill: o.col || '#e6dfc8', stroke: INK, lw: 'fine' }); if (o.blanket && g.px > 10) g.rect(x + len * 0.3, y + 0.2, len * 0.66, 0.1, { fill: o.blanket, stroke: INK, lw: 'hair' }); g.alpha(1); };

  /* ============================== Z08–Z10 NELSON'S QUARTERS ============================== */
  B("nelson's quarters", function (g) {
    var i;
    if (g.px > 10) for (i = 0; i < 53; i++) { var x = -2.95 + i * 0.3; if (x > 12.5) break; g.rect(x, f(x), 0.3, 0.05, i % 2 ? '#22262e' : '#e9e6de'); }
    /* stern locker bench with blue cushions under the lights */
    g.poly([-2.9, f(-2.9), -2.3, f(-2.3), -2.3, f(-2.3) + 0.45, -3.02, f(-2.9) + 0.45], { fill: '#6b7f8d', stroke: INK, lw: 'fine' }); g.rect(-3.0, f(-2.6) + 0.45, 0.7, 0.1, { fill: '#2f4d86', stroke: INK, lw: 'hair' });
    /* quarter-gallery door (the admiral's private lavatory), barometer, bookshelf with fiddles */
    K.door(g, -2.15, f(-1.8), 0.62, 1.6, { type: 'panel', color: '#6f8595' });
    if (g.px > 14) { g.rect(-1.18, f(-1.1) + 0.9, 0.07, 0.7, { fill: '#6a3d27', stroke: INK, lw: 'hair' }); g.circle(-1.145, f(-1.1) + 1.0, 0.07, { fill: '#e6dcc0', stroke: INK, lw: 'hair' }); }
    K.shelf(g, 1.5, f(1.6) + 0.95, 1.1, 0.6, { goods: 'books', rows: 2 });
    /* round pedestal breakfast table with papers, folding armchair, sofa, washstand */
    box(g, -0.6, f(0) + 0.72, 1.2, 0.05, '#6a3d27'); g.rect(-0.06, f(0) + 0.08, 0.12, 0.64, { fill: '#6a3d27', stroke: INK, lw: 'hair' }); g.poly([-0.35, f(0), 0.35, f(0), 0.08, f(0) + 0.1, -0.08, f(0) + 0.1], { fill: '#6a3d27', stroke: INK, lw: 'hair' });
    if (g.px > 22) { g.rect(-0.45, f(0) + 0.77, 0.3, 0.02, '#f1efe6'); g.rect(-0.1, f(0) + 0.77, 0.26, 0.03, '#e9e2d0'); g.rect(0.25, f(0) + 0.77, 0.2, 0.1, { fill: '#5a3e2a', stroke: INK, lw: 'hair' }); g.rect(0.02, f(0) + 0.8, 0.02, 0.12, P.INK); if (g.px > 70) { g.ellipse(0.5, f(0) + 0.84, 0.035, 0.05, { fill: '#e9c9a8', stroke: P.GILT, lw: 1 }); for (i = 0; i < 4; i++) g.line(-0.43, f(0) + 0.785 + i * 0.0, -0.2 + i * 0.01, f(0) + 0.785, { stroke: '#4a4a52', lw: 'hair' }); } }
    K.chair(g, 0.95, f(0.9), { type: 'arm', color: 'leather', facing: -1 });
    g.rrect(1.55, f(2), 1.5, 0.5, 0.1, { fill: '#8c2f2a', stroke: INK, lw: 'fine' }); g.rrect(1.5, f(2) + 0.3, 0.2, 0.5, 0.06, { fill: '#8c2f2a', stroke: INK, lw: 'fine' }); g.rrect(2.9, f(2) + 0.3, 0.2, 0.5, 0.06, { fill: '#8c2f2a', stroke: INK, lw: 'fine' });
    /* dining cabin: mahogany table for twelve, sideboard with plate, wine cooler, candlesticks */
    box(g, 4.2, f(6.3) + 0.71, 4.2, 0.06, '#6a3d27'); [4.5, 5.6, 7.0, 8.1].forEach(function (x) { g.rect(x - 0.04, f(x), 0.08, 0.71, { fill: '#5a3222', stroke: INK, lw: 'hair' }); });
    for (i = 0; i < 6; i++) K.chair(g, 4.55 + i * 0.7, f(4.6 + i * 0.7), { type: 'wood', facing: i % 2 ? -1 : 1, color: 'mahogany' });
    if (g.px > 16) { [5.2, 6.3, 7.4].forEach(function (x) { g.rect(x - 0.02, f(x) + 0.77, 0.04, 0.22, P.LEAD); g.rect(x - 0.06, f(x) + 0.77, 0.12, 0.03, P.LEAD); g.rect(x - 0.012, f(x) + 0.99, 0.024, 0.1, '#f1efe6'); }); for (i = 0; i < 10; i++) g.ellipse(4.5 + i * 0.4, f(6) + 0.785, 0.1, 0.015, { fill: '#f1efe6', stroke: INK, lw: 'hair' }); if (g.px > 40) for (i = 0; i < 4; i++) { g.line([4.5, 5.6, 7.0, 8.1][i], f(6) + 0.1, [4.5, 5.6, 7.0, 8.1][i] + 0.14, f(6), { stroke: P.HEMP, lw: 'hair' }); g.circle([4.5, 5.6, 7.0, 8.1][i] + 0.16, f(6) + 0.02, 0.025, { stroke: P.IRON, lw: 'hair' }); } }
    box(g, 3.35, f(3.5), 0.7, 0.9, '#6a3d27'); if (g.px > 20) { g.dots([3.5, f(3.5) + 0.98, 3.7, f(3.5) + 0.98, 3.9, f(3.5) + 0.98], 0.07, P.LEAD); g.rect(3.42, f(3.5) + 0.3, 0.56, 0.02, P.GILT); }
    g.poly([8.5, f(8.7), 9.05, f(8.7), 8.98, f(8.7) + 0.45, 8.57, f(8.7) + 0.45], { fill: P.COPPER, stroke: INK, lw: 'fine' });
    /* bed place: the admiral's cot with embroidered curtains, washstand, sea chest; clerk's slope desk in the lobby */
    V.cot(g, D, 9.7, 1.83, { h: 0.85, col: '#efe9d6', blanket: '#3d6a4f' }); g.poly([9.55, V.ceil(D, 9.6) - 0.05, 9.95, V.ceil(D, 9.6) - 0.05, 9.8, f(9.7) + 0.5, 9.5, f(9.7) + 0.45], { fill: '#3d6a4f', stroke: INK, lw: 'hair', alpha: 0.9 });
    box(g, 9.3, f(9.4), 0.4, 0.8, '#6a3d27'); if (g.px > 20) g.ellipse(9.5, f(9.4) + 0.84, 0.16, 0.05, { fill: '#f1efe6', stroke: INK, lw: 'hair' });
    box(g, 10.3, f(10.5), 0.95, 0.42, '#5a3e2a'); if (g.px > 24) { g.rect(10.72, f(10.5) + 0.2, 0.1, 0.08, P.GILT); g.rect(10.4, f(10.5) + 0.42, 0.4, 0.07, { fill: '#3a2a22', stroke: INK, lw: 'hair' }); }
    g.poly([11.75, f(11.9), 12.35, f(11.9), 12.35, f(11.9) + 0.95, 11.75, f(11.9) + 1.12], { fill: '#8f6d43', stroke: INK, lw: 'fine' });
    V.lantern(g, D, 1.0, { pool: 1.6 }); V.lantern(g, D, 6.3, { pool: 1.8 });
  });
  p(D, 0.95, 'sit+read', XS.costume.georgianOfficer(V.seed(), { garmentColor: '#1d1d22', top: '#1d1d22', epaulettes: false, trim: null, hat: 'none', hair: '#8a8a8a' }), { name: 'Rev. Alexander Scott', role: 'Chaplain and foreign secretary', note: 'Translating captured Spanish newspapers for the admiral. He reads eight languages.', facing: -1, prop: 'scroll' });
  p(D, -1.1, 'stand', C.steward(), { name: 'Henry Chevalier', role: "Nelson's steward", note: 'Brushing the admiral\'s second-best coat, the one with four stars sewn on the left breast.', facing: 1, carry: 'towel' });
  p(D, 5.0, 'carryStand', C.steward(), { role: "Admiral's servant", note: 'Bringing the silver for ten places for dinner at three. The table legs are lashed to ringbolts in the deck.', facing: 1, carry: 'tray' });
  p(D, 7.6, 'crouch+inspect', C.steward(), { role: "Admiral's servant", note: 'Fitting the fiddle rails to the table in case the swell gets up.', facing: -1, minPx: 9 });
  p(D, 3.9, 'scrub', C.boy(), { role: "Admiral's boy", note: 'Polishing a silver cover until he can see his face in it.', facing: -1, minPx: 10 });
  p(D, 12.05, 'write', XS.costume.georgianOfficer(V.seed(), { garmentColor: '#4a4a52', top: '#4a4a52', epaulettes: false, trim: null, hat: 'none' }), { role: "Secretary's clerk", note: 'Copying the same order twenty-seven times, one for each captain in the fleet.', facing: 1 });
  p(D, 12.95, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: "Nobody passes the admiral's door unannounced.", facing: 1 });

  /* ============================== Z11 UPPER GUN DECK AFT ============================== */
  B('UGD aft', function (g) {
    var i, mxm = 25.0;
    /* circular rack of boarding pikes and cutlasses round the mainmast */
    box(g, mxm - 0.85, f(25) + 0.2, 1.7, 0.07, P.OAK); box(g, mxm - 0.8, f(25) + 1.5, 1.6, 0.07, P.OAK);
    if (g.px > 8) for (i = 0; i < 9; i++) { var px = mxm - 0.74 + i * 0.185; g.line(px, f(25) + 0.2, px, V.beamY(D, 25) - 0.02, { stroke: '#b99a66', lw: 1.2 }); if (g.px > 24) g.poly([px - 0.03, V.beamY(D, 25) - 0.28, px + 0.03, V.beamY(D, 25) - 0.28, px, V.beamY(D, 25) - 0.02], { fill: P.LEAD }); }
    /* arms chests, scuttlebutt with its dipper, shot rack, fire buckets */
    box(g, 18.6, f(18.8), 1.2, 0.5, '#5c6b4f'); box(g, 26.2, f(26.4), 1.0, 0.45, '#5c6b4f');
    V.cask(g, 22.0, f(22.5) + 0.12, 1.25, 0.9, { color: '#9a7448' }); g.poly([22.1, f(22.5), 22.4, f(22.5), 22.3, f(22.5) + 0.2], { fill: P.OAKS }); g.poly([22.85, f(22.5), 23.15, f(22.5), 22.95, f(22.5) + 0.2], { fill: P.OAKS });
    if (g.px > 18) { g.rect(22.45, f(22.5) + 0.98, 0.3, 0.1, { fill: '#2a2c33', stroke: INK, lw: 'hair' }); g.line(22.9, f(22.5) + 1.02, 23.2, f(22.5) + 0.6, { stroke: P.IRONL, lw: 'hair' }); g.rect(23.14, f(22.5) + 0.45, 0.12, 0.15, { fill: P.LEAD, stroke: INK, lw: 'hair' }); }
    [15.6, 15.95, 16.3, 21.3, 21.65].forEach(function (x) { if (g.px > 9) V.bucket(g, x, V.beamY(D, x) - 0.4); });
    /* school: a bench and a hanging slate */
    K.bench(g, 16.4, f(17), 2.3, { color: 'oak' }); if (g.px > 14) { box(g, 15.55, f(15.7) + 0.95, 0.6, 0.45, '#3a3f4a'); g.line(15.62, f(15.7) + 1.25, 16.0, f(15.7) + 1.1, { stroke: '#e9e6de', lw: 'hair' }); g.circle(15.9, f(15.7) + 1.2, 0.1, { stroke: '#e9e6de', lw: 'hair' }); }
    /* the topsail spread over the deck for the sailmaker */
    g.path(function (c) { c.moveTo(25.9, f(26) + 0.02); c.quadraticCurveTo(26.6, f(26) + 0.26, 27.4, f(27) + 0.1); c.quadraticCurveTo(28.2, f(28) + 0.22, 29.3, f(29) + 0.03); c.closePath(); }, { fill: P.CANVAS, stroke: INK, lw: 'fine' });
    V.lantern(g, D, 17.8); V.lantern(g, D, 23.3, { pool: 1.8 });
    K.door(g, 12.58, f(12.6), 0.05, 1.62, { type: 'panel', color: P.PRUS });
  });
  p(D, 15.6, 'point', XS.costume.georgianOfficer(V.seed(), { garmentColor: '#3a3a44', top: '#3a3a44', epaulettes: false, trim: null, hat: 'none', glasses: true }), { role: 'Schoolmaster', note: 'Teaching the young gentlemen to work a noon latitude. He is paid a bounty of £20 a year.', facing: 1 });
  /* R4: five pupils, five attitudes (not a row of clones): reading, writing, a hand up with a question, turned to his
     neighbour, and the one carving the bench */
  [[16.6, 'sit+read', -1], [17.1, 'sit+write', -1], [17.55, 'sit+pointUp', -1], [18.15, 'sit+talk', 1], [18.65, 'sit+inspect', -1]].forEach(function (a, i) { p(D, a[0], a[1], C.mid({ hat: 'none', build: 0.72 + i * 0.03 }), { role: 'Midshipman', note: i === 4 ? 'Not listening: carving his initials in the bench.' : i === 2 ? 'A question about the sine of the sun\'s altitude.' : i === 3 ? 'Whispering the answer to his neighbour.' : 'Trigonometry before dinner.', facing: a[2], prop: i === 0 ? 'book' : undefined, minPx: i > 2 ? 9 : 0 }); });
  p(D, 23.5, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: 'Guarding the scuttlebutt so that nobody takes more than a drink.', facing: -1 });
  p(D, 21.6, 'drink', C.sailor(), { role: 'Seaman', note: 'A dipper of water and the latest rumour: that is scuttlebutt.', facing: 1, prop: 'mug' });
  [[26.3, 'kneel', 1, "Sailmaker"], [27.2, 'sitGround', -1, "Sailmaker's mate"], [28.2, 'kneel', -1, "Sailmaker's crew"]].forEach(function (a) { p(D, a[0], a[1], C.idler(), { role: a[3], note: 'Patching a chafed cloth in the spare main topsail. A seam takes about 110 stitches to the yard.', facing: a[2] }); });
  [[19.3, 'haul', 1], [19.75, 'reach', 1], [20.9, 'haul', -1], [21.2, 'crouch', -1], [20.0, 'point', 1], [18.7, 'stand', 1]].forEach(function (a, i) { p(D, a[0], a[1], i === 4 ? C.petty() : C.sailor(), { role: i === 4 ? 'Gun captain' : '12-pounder crew', note: 'Dumb-show drill at number 6 gun: every motion of loading, without powder or shot.', facing: a[2], z: i < 4 ? 48 : 50, minPx: i > 3 ? 9 : 0 }); });
  [[13.9, 'stand', 1], [24.1, 'talk', 1], [14.9, 'listen', -1], [27.4, 'carryStand', 1]].forEach(function (a, i) { p(D, a[0], a[1], C.sailor(), { role: 'Seaman', facing: a[2], minPx: 10, carry: i === 3 ? 'sack' : undefined }); });

  /* ============================== Z12 WAIST AND FORE PART ============================== */
  B('UGD waist', function (g) {
    var i;
    /* wash-deck gear: holystones, bucket, wet sheen */
    if (g.px > 14) { for (i = 0; i < 10; i++) g.rect(31.25 + i * 0.52, f(33), 0.3, 0.1, { fill: '#d8d2c0', stroke: INK, lw: 'hair' }); g.rect(31.0, f(33), 5.4, 0.02, { fill: '#9fc4cf', alpha: 0.7 }); V.bucket(g, 36.6, f(36.6)); }
    /* elm-pump canvas hose coming up the main hatch */
    g.path(function (c) { c.moveTo(29.3, f(29) - 0.3); c.quadraticCurveTo(29.6, f(29) + 0.5, 30.6, f(30.6) + 0.08); c.quadraticCurveTo(31.2, f(31) + 0.02, 31.6, f(31.6) + 0.06); }, { stroke: P.CANVASS, lwWorld: 0.1, minLw: 1.2 });
    /* cooper: a cask being set up with a truss hoop, loose staves and hoops */
    V.cask(g, 38.2, f(38.5), 0.6, 0.6, { color: '#b08a55' }); if (g.px > 14) { g.ellipse(39.2, f(39.2) + 0.03, 0.34, 0.04, { stroke: P.IRON, lw: 1.2 }); g.ellipse(39.3, f(39.2) + 0.08, 0.3, 0.035, { stroke: P.IRON, lw: 1.2 }); g.line(39.8, f(39.8), 39.95, f(39.8) + 0.85, { stroke: '#b08a55', lw: 2 }); g.line(39.9, f(39.8), 40.1, f(39.8) + 0.85, { stroke: '#a57f4b', lw: 2 }); }
    /* stowed grating (the one rigged upright for punishment), under the far gangway */
    box(g, 32.4, f(33) + 1.9, 1.6, 0.08, P.OAK);
    /* armourer's forge under the forecastle: iron hearth, hood, bellows, anvil */
    box(g, 44.0, f(44.5), 1.0, 0.75, '#3a3d44'); g.poly([43.95, f(44.5) + 0.75, 45.05, f(44.5) + 0.75, 44.8, f(44.5) + 1.45, 44.2, f(44.5) + 1.45], { fill: '#2a2c33', stroke: INK, lw: 'fine' }); g.rect(44.2, f(44.5) + 0.75, 0.6, 0.1, P.FIRE);
    g.poly([43.25, f(43.5) + 0.55, 43.95, f(43.5) + 0.7, 43.95, f(43.5) + 0.9, 43.25, f(43.5) + 1.05], { fill: '#6a4a30', stroke: INK, lw: 'fine' });
    g.poly([45.35, f(45.5), 45.75, f(45.5), 45.7, f(45.5) + 0.42, 45.95, f(45.5) + 0.5, 45.95, f(45.5) + 0.6, 45.25, f(45.5) + 0.6, 45.4, f(45.5) + 0.42], { fill: P.IRON, stroke: INK, lw: 'fine' });
    /* galley flue (copper) and laundry near its warmth */
    if (g.px > 16) { g.line(45.0, V.beamY(D, 45) - 0.15, 46.4, V.beamY(D, 46) - 0.15, { stroke: P.HEMP, lw: 'hair' }); [45.15, 45.55, 45.95].forEach(function (x, j) { g.rect(x, V.beamY(D, 45) - 0.6, 0.3, 0.45, { fill: ['#e9e2d0', '#9fb2c4', '#e4dcc6'][j], stroke: INK, lw: 'hair' }); }); }
    V.lantern(g, D, 43.2, { pool: 1.6 });
    /* stay tackle pendant hanging down the main hatch is drawn by mech.js */
  });
  S.emitter({ kind: 'spark', x: 44.5, y: f(44.5) + 0.9, rate: 8, life: 0.5, minPx: 14, on: function (t) { return XS.loop(t, 1.3) < 0.2 && !S.actionRunning('quarters'); } });
  /* R3: the wash-deck party in three small groups with different jobs (not one row of clones); they are sent below
     when the ship clears for action and at night */
  /* R4: also sent below for Pipe to dinner (the painted LOD copies follow through the redrawStatic below) */
  var washHide = V.washHide = function () { return V.cleared || S.state.night > 0.5 || V.dinnerOn; }; washHide._flag = true;
  V.dinnerOn = false; S.onUpdate(function () { var on = S.actionRunning('dinner'); if (on !== V.dinnerOn) { V.dinnerOn = on; S.redrawStatic(); } });
  [[30.9, 'scrub', 1, 'S'], [31.65, 'kneel+push', -1, 'L'], [32.5, 'crouch', 1, 'S', 'sand'],
   [34.2, 'kneel+push', 1, 'L'], [34.85, 'kneel', -1, 'S', 'sand'], [35.75, 'scrub', -1, 'S'],
   [38.4, 'kneel+push', 1, 'S'], [39.3, 'scrub', 1, 'L']].forEach(function (a, hi) {
    p(D, a[0], a[1], a[3] === 'L' ? C.lands({ legs: 'short' }) : C.sailor({ legs: 'short', hat: hi % 3 ? 'none' : 'bandana' }), { role: 'Wash-deck party', note: a[4] ? 'Scattering wet sand ahead of the holystones from a bucket.' : hi % 2 ? 'Holystoning with a "prayer book", the small stone for the corners.' : 'Holystoning: on his knees with a block of soft sandstone they call a "bible".', facing: a[2], phase: hi * 0.17, carry: a[4] ? 'bucket' : undefined, hidden: washHide, minPx: hi % 2 ? 9 : 0 });
  });
  p(D, 36.9, 'carryStand', C.sailor(), { role: 'Wash-deck party', note: 'Sluicing sand and sea water ahead of the holystones.', facing: -1, carry: 'bucket', hidden: washHide });
  p(D, 30.7, 'mop', C.sailor(), { role: 'Swabber', note: 'Drying the planks behind the scrubbers.', facing: 1 });
  p(D, 38.9, 'kneel+hammer', C.idler(), { role: 'Cooper', note: 'Driving a hoop onto a shaken cask. Casks come aboard as bundles of staves to save space.', facing: -1 });
  p(D, 45.25, 'hammer', C.idler({ garmentColor: '#4a3a2c' }), { role: 'Armourer', note: 'Forging a new hook for a gun tackle.', facing: 1 });
  p(D, 43.05, 'pump', C.idler({ garmentColor: '#4a3a2c' }), { role: "Armourer's mate", note: 'On the bellows.', facing: 1, minPx: 8 });
  [[40.0, 'talk', 1], [33.4, 'stand', 1, 1], [41.6, 'lean', -1], [46.7, 'stand', -1], [29.2, 'stand', 1]].forEach(function (a) { p(D, a[0], a[1], a[3] ? C.petty() : C.sailor(), { role: a[3] ? "Boatswain's mate" : 'Seaman', note: a[3] ? 'Overseeing the wash-deck party.' : undefined, facing: a[2], minPx: 10, prop: a[3] ? 'cane' : undefined }); });

  /* ============================== Z13 SICK BERTH ============================== */
  B('sick berth', function (g) {
    /* canvas screens on frames, laced; one rolled up so we can see in */
    g.rect(47.84, f(47.8), 0.06, 1.62, { fill: P.CANVAS, stroke: INK, lw: 'hair' });
    [48.9, 51.6, 53.5].forEach(function (x) { V.cot(g, D, x, 1.9, { h: 1.3, blanket: '#9aa7b0', col: '#d9d2ba' }); });
    [48.2, 50.75, 53.0].forEach(function (x) { V.cot(g, D, x, 1.9, { h: 0.85, blanket: '#8c9aa5' }); });
    /* dispensary cupboard with labelled bottles, table with basin and lint, close-stool */
    box(g, 55.0, f(55.2), 0.6, 1.55, '#b99a66'); if (g.px > 14) { K.shelf(g, 55.04, f(55.2) + 0.5, 0.52, 1.0, { goods: 'bottles', rows: 3 }); }
    K.table(g, 52.6, f(53), 0.9, { h: 0.72, color: 'oak' }); if (g.px > 20) { g.ellipse(52.9, f(53) + 0.78, 0.16, 0.05, { fill: P.LEAD, stroke: INK, lw: 'hair' }); g.rect(53.15, f(53) + 0.74, 0.22, 0.07, '#f1efe6'); g.rect(53.2, f(53) + 0.81, 0.14, 0.05, { fill: '#3a2a22' }); }
    box(g, 54.3, f(54.4), 0.45, 0.45, '#8f6d43'); V.lantern(g, D, 52.3, { pool: 1.8 }); K.door(g, 55.66, f(55.7), 0.05, 1.5, { type: 'panel', color: P.OCHRES });
  });
  [[49.15, 0.85, 'Fever. He has been bled twice and dosed with bark.'], [51.7, 0.85, 'A splinted leg: he fell from the fore rigging.'], [53.95, 0.85, 'Rheumatism, from twenty winters at sea.'], [49.85, 1.3, 'Convalescent.'], [52.55, 1.3, 'An ulcer that will not close.'], [54.45, 1.3, 'Asleep.'], [50.0, 0.85, '']].slice(0, 6).forEach(function (a, i) {
    S.person({ role: 'Patient', note: a[2], costume: C.sailor({ hat: 'none', top: '#e9e2d0' }), at: [a[0], f(a[0]) + a[1] + 0.06], facing: 1, pose: 'sleep', z: i > 2 ? 30 : 46, minPx: i > 2 ? 12 : 8 });
  });
  /* R3: the near side of each box cot, drawn in front of its patient so he lies IN the cot, not on top of it */
  [[48.9, 1.3, 31], [51.6, 1.3, 31], [53.5, 1.3, 31], [48.2, 0.85, 47], [50.75, 0.85, 47], [53.0, 0.85, 47]].forEach(function (q) {
    var x = q[0], len = 1.9, y = f(x + len / 2) + q[1];
    S.mid({ z: q[2], name: 'cot side ' + x, minPx: 6, bbox: [x - 0.1, y - 0.1, x + len + 0.1, y + 0.4] }, function (g) {
      g.path(function (c) { c.moveTo(x, y + 0.2); c.lineTo(x + len, y + 0.2); c.lineTo(x + len - 0.05, y + 0.02); c.quadraticCurveTo(x + len / 2, y - 0.06, x + 0.05, y + 0.02); c.closePath(); }, { fill: q[1] > 1 ? '#d9d2ba' : '#e6dfc8', stroke: INK, lw: 'fine' });
      g.rect(x - 0.02, y + 0.17, len + 0.04, 0.05, { fill: P.OAK, stroke: INK, lw: 'hair' });
      if (g.px > 24) { g.line(x + 0.25, y + 0.03, x + 0.25, y + 0.17, { stroke: P.CANVASS, lw: 'hair' }); g.line(x + len - 0.25, y + 0.03, x + len - 0.25, y + 0.17, { stroke: P.CANVASS, lw: 'hair' }); }
    });
  });
  p(D, 51.0, 'crouch+inspect', XS.costume.surgeon(V.seed(), {}), { role: "Surgeon's mate", note: 'Letting blood from a fevered arm into a pewter bowl. It will not help, but it is the best medicine of the day.', facing: 1 });
  p(D, 48.55, 'reach', C.lands({ garment: 'apron', garmentColor: '#d9d2bf' }), { role: 'Loblolly boy', note: 'Spooning gruel into a patient. "Loblolly" is the old word for the gruel itself.', facing: 1, prop: 'ladle' });
  p(D, 54.0, 'stand', C.lands({ garment: 'apron', garmentColor: '#d9d2bf' }), { role: 'Loblolly boy', note: 'Rolling lint.', facing: -1, minPx: 9 });
  p(D, 52.2, 'sit+read', C.sailor({ hat: 'none' }), { role: 'Convalescent', note: 'Playing draughts against himself.', facing: 1, minPx: 10 });
});
