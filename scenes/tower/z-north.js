/* TOWER part: z-north.js — the forge on the green north of the keep, Tower Green, St Peter ad Vincula (bell, evensong S11),
   the curtain-wall sentries, the Mint (melting house and coining house: S2 / A4), the north moat and Tower Hill.
   Helpers: T.forgeC, T.mintPour, T.strike(k), T.peterBellOn. */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, CO = T.cos, clamp = XS.clamp, N = T.NG;
  var gy = function (x) { return T.surf(x); };

  S.floor('green', 135.2, 169.6, 8.8, { label: 'the green', wander: true });
  S.floor('hill', 262, 328, 11.5, { label: 'Tower Hill', wander: false });

  /* ================= THE FORGE (reconstruction) ================= */
  /* S6 hot iron, 40 s: heat 10 s (boy pumps) / 8 blows with the striker 12 s / under the oliver 6 quick blows 6 s / quench 2 s / rack 10 s */
  T.forgeC = function (t) { return XS.loop(t, 40) * 40; };
  function barHeat(c) { if (c < 10) return clamp(c / 6, 0.2, 1); if (c < 28) return clamp(1 - (c - 10) / 18, 0.25, 1); if (c < 30) return 0.1; return 0; }
  function heatCol(h) { return h > 0.75 ? '#fff2b0' : h > 0.5 ? '#ffc04a' : h > 0.3 ? '#e0702a' : h > 0.12 ? '#9a3a22' : P.iron; }
  var BELL = 60 / 18;   // bellows period, s
  S.back({ z: -40, name: 'forge fittings', bbox: [135.5, 8.5, 150.2, 13] }, function (g) {
    var f = 8.62, i;
    // brick hearth with its hood, tuyère; quench trough; racks of tongs and swages; skids of bronze barrels; stone shot
    g.rect(139.0, f, 2.0, 0.95, { fill: P.brick, stroke: P.ink, lw: 'fine' }); if (g.px > 9) K.bricks(g, 139.0, f, 2.0, 0.95, { color: P.brick });
    g.poly([138.8, 11.0, 141.2, 11.0, 140.6, 12.0, 139.4, 12.0], { fill: P.brickSh, stroke: P.ink, lw: 'fine' }); g.rect(139.6, 12.0, 0.8, 1.6, { fill: P.brickSh, stroke: P.ink, lw: 'fine' });
    g.rect(145.9, f, 0.9, 0.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(146.0, f + 0.38, 0.7, 0.08, P.moatHi);
    for (i = 0; i < 6; i++) g.line(137.4 + i * 0.12, 10.0, 137.45 + i * 0.12, 11.2, { stroke: P.iron, lw: 'fine' }); g.rect(137.2, 11.2, 0.9, 0.06, P.oak);
    g.rect(145.6, f, 3.6, 0.14, { fill: P.oakDk, stroke: P.ink, lw: 'hair' }); T.gunBarrel(g, 145.9, f + 0.32, 3.0, 0, { cal: 0.07, green: true }); T.gunBarrel(g, 146.1, f + 0.66, 2.6, 0, { cal: 0.065, green: true });
    for (var j = 0; j < 3; j++) for (i = 0; i < 3 - j; i++) g.circle(149.4 + i * 0.3 + j * 0.15, f + 0.15 + j * 0.26, 0.15, { fill: '#c9c0a8', stroke: P.ink, lw: 'hair' });
    // anvil on its elm block; the oliver's anvil
    g.rect(142.0, f, 0.45, 0.55, { fill: '#7a5a3c', stroke: P.ink, lw: 'fine' }); g.poly([141.8, f + 0.55, 142.65, f + 0.55, 142.5, f + 0.8, 142.85, f + 0.92, 141.85, f + 0.92, 141.95, f + 0.8], { fill: P.iron, stroke: P.ink, lw: 'fine' });
    g.rect(144.75, f, 0.4, 0.62, { fill: '#7a5a3c', stroke: P.ink, lw: 'fine' }); g.rect(144.7, f + 0.62, 0.5, 0.18, { fill: P.iron, stroke: P.ink, lw: 'fine' });
    // where the scaffold of 19 May 1536 stood: a flat, stone-kerbed patch by the path; nothing marks it in 1540
    g.rect(138.0, f - 0.06, 5.0, 0.08, '#b9b29c');
    // cart of sea-coal and charcoal at the north end of the green
    K.cart(g, 135.9, f, { load: 'coal', w: 1.7, h: 0.5, r: 0.45, facing: 1 });
  });
  S.mid({ z: 30, name: 'forge machines', bbox: [136.5, 8.5, 148.5, 13] }, function (g, t) {
    var f = 8.62, c = T.forgeC(t), i;
    // bellows: two wedge bellows under a rocking beam pivoted at (138.4, 11.6), working in antiphase
    var ph = Math.sin(TAU * t / BELL), a = 0.18 * ph;
    [[-1, 0.32], [1, 0.0]].forEach(function (b) { var open = 0.5 + 0.5 * b[0] * ph, yb = 10.0 + b[1] * 0.4, hb = 0.12 + 0.32 * open; g.poly([137.0, yb, 138.8, yb + 0.06, 138.8, yb + 0.14, 137.0, yb + hb], { fill: '#7a5236', stroke: P.ink, lw: 'fine' }); g.rect(138.8, yb + 0.02, 0.25, 0.1, P.iron); g.line(137.1, yb + hb, 137.1, 11.6 - b[0] * 0.5 * Math.sin(a), { stroke: '#b89a6a', lw: 'hair' }); });
    g.push(); g.translate(138.4, 11.6); g.rotate(a); g.rect(-1.5, -0.06, 3.0, 0.12, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.pop(); g.rect(138.3, 10.2, 0.2, 1.4, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    g.line(139.85, 11.6 + 1.5 * Math.sin(a), 139.9, 10.1, { stroke: '#b89a6a', lw: 'hair' });
    // the fire pulses with each closing stroke
    var fire = 0.6 + 0.4 * Math.abs(ph); K.fire(g, 139.25, f + 0.95, 1.5, 0.45 + 0.25 * fire, { intensity: fire, seed: 4 });
    // the bar: in the fire, then on the anvil, then under the oliver, then quenched and racked
    var h = barHeat(c), col = heatCol(h); if (c < 10) g.rect(139.6, f + 1.0, 1.2, 0.05, col); else if (c < 22) { g.rect(141.9, f + 0.93, 0.9, 0.05, col); g.line(141.2, f + 1.1, 141.95, f + 0.96, { stroke: P.iron, lw: 'fine' }); } else if (c < 28) g.rect(144.6, f + 0.8, 0.6, 0.05, col); else if (c < 30) { g.rect(146.1, f + 0.42, 0.5, 0.05, col); } else g.rect(137.4, 10.6, 0.04, 0.6, P.iron);
    // sparks at each sledge blow (impact at t = 0.855 mod 1.9, the striker's pose clock)
    var sb = XS.loop(t - 0.855, 1.9) * 1.9; if (c >= 10 && c < 22 && sb < 0.25 && g.px > 6) for (i = 0; i < 7; i++) { var q = 0.6 + i * 0.3, r = sb * 3 * (0.6 + (i % 3) * 0.3); g.circle(142.35 + Math.cos(q) * r, f + 0.98 + Math.sin(q) * r - sb * sb * 4, 0.025, '#ffd060'); }
    // the oliver: 6 kg hammer on a 1.6 m ash helve pivoted at (143.4, 10.3), spring pole overhead, treadle and chain
    var ob = XS.loop(t, 1.0) * 1.0, fall = c >= 22 && c < 28 && ob < 0.47, ang = !fall ? 0.25 : ob < 0.12 ? 0.25 - (0.74 * ob / 0.12) : -0.49 + 0.74 * (ob - 0.12) / 0.35;
    var hx = 143.4 + 1.6 * Math.cos(ang), hy = 10.3 + 1.6 * Math.sin(ang);
    g.rect(143.3, f, 0.2, 1.7, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.line(143.4, 10.3, hx, hy, { stroke: '#c9a46a', lwWorld: 0.07, minLw: 1 }); g.rect(hx - 0.1, hy - 0.18, 0.2, 0.26, { fill: P.iron, stroke: P.ink, lw: 'hair' });
    var bend = 0.4 * (ang - 0.25); g.quad(146.0, 12.4, 144.6, 12.45 + bend * 0.4, 143.2, 12.4 + bend, { stroke: '#c9a46a', lwWorld: 0.06, minLw: 1 }); g.line(144.6, 12.42 + bend * 0.5, 144.6, 10.3 + 1.2 * Math.sin(ang), { stroke: '#b89a6a', lw: 'hair' });
    var tr = fall && ang < 0 ? 0.0 : 0.25; g.line(145.0, f + 0.06 + tr, 146.0, f + 0.06, { stroke: P.oak, lwWorld: 0.06, minLw: 1 }); g.line(145.0, f + 0.06 + tr, 144.0, 10.3 + 0.6 * Math.sin(ang), { stroke: P.iron, lw: 'hair' });
    // quench: a puff of steam
    // (round 4: the quench steam is a thin wisp emitter below, not a disc in front of the smith's face)
    // grindstone in its trough, cranked at 50 rpm; spark fan from the blade
    var ga = -t * 50 / 60 * TAU; g.rect(146.95, f, 0.9, 0.35, { fill: P.oak, stroke: P.ink, lw: 'hair' }); K.wheel(g, 147.4, f + 0.75, 0.45, ga, { solid: true, color: '#b9a27a', spokes: 0 });
    g.line(147.4, f + 0.75, 147.4 + Math.cos(-ga) * 0.25, f + 0.75 + Math.sin(-ga) * 0.25, { stroke: P.iron, lw: 'fine' });
    if (g.px > 8) for (i = 0; i < 5; i++) { var u = XS.loop(t * 3 + i * 0.2, 1); g.circle(147.0 - u * 0.8, f + 1.05 + u * 0.3 - u * u * 0.4, 0.02, '#ffd060'); }
  });
  var fy = 8.62;
  S.person({ at: [137.7, fy], pose: 'haul', facing: 1, costume: CO.child(700, { legs: 'bare' }), name: 'Ned', role: 'Bellows boy', note: 'Pulling the rocking beam: 18 strokes a minute, one bellows filling while the other blows' });
  S.person({ at: [141.4, fy], pose: function (t) { var c = T.forgeC(t); return c < 10 ? { pose: 'inspect', facing: -1, prop: 'tool' } : { pose: 'reach', facing: 1, prop: 'tool' }; }, costume: CO.craft(701, { beard: true }), name: 'Henry Cooke', role: 'Master smith', note: function (t) { var c = T.forgeC(t); return c < 10 ? 'Watching the colour of the iron in the fire' : c < 22 ? 'Holding the bar with tongs while his striker beats it' : c < 28 ? 'Feeding the bar under the treadle hammer' : 'Quenching and racking the work'; } });
  S.person({ at: [143.0, fy], seed: 0, phase: 0, pose: function (t) { var c = T.forgeC(t); return c >= 10 && c < 22 ? { pose: 'pickaxe', facing: -1, prop: 'hammer' } : { pose: 'lean', facing: -1, prop: undefined }; }, costume: CO.craft(702, { garment: 'apron', sleeves: 'none' }), role: 'Striker', note: 'Swinging a 4 kg sledge, eight blows to a heat' });
  S.person({ at: [145.55, fy], pose: function (t) { var c = T.forgeC(t); return { pose: c >= 22 && c < 28 ? 'inspect' : 'stand', facing: -1 }; }, costume: CO.craft(703), role: 'Smith at the oliver', note: 'Treading the oliver: press the treadle, the hammer falls, the spring pole lifts it' });
  S.person({ at: [147.95, fy], pose: 'turn', facing: -1, costume: CO.labourer(704), role: 'Grinder', note: 'Cranking the grindstone for a bill-head' });
  S.person({ at: [149.25, fy], pose: 'hammer', facing: -1, prop: 'hammer', costume: CO.craft(705, { garmentColor: '#4a3a2a' }), role: 'Armourer', note: 'Planishing a helmet skull on a stake, three taps a second' });
  S.person({ at: [136.6, fy], pose: 'shovel', facing: -1, costume: CO.labourer(706), role: 'Labourer', note: 'Unloading sea-coal from the cart' });
  S.walker({ route: [[137.6, fy], [135.4, fy]], mode: 'pingpong', speed: 0.8, carry: 'coalbag', costume: CO.labourer(707), role: 'Labourer', note: 'Carrying charcoal to the hearth' });
  S.person({ at: [150.0, 8.8], pose: 'write', facing: -1, costume: CO.clerk(708), role: 'Clerk of the Ordnance', note: 'Booking out iron to the smiths by weight' });
  /* garrison drill on the green */
  /* round 3: the file stands closer (151–155.4) so levelled pikes stop short of the serjeant, and the whole file orders
     its pikes (upright, no charge) while anyone crossing the green is within 1.5 m of the drill ground */
  var DR = [151.2, 152.05, 152.9, 153.75, 154.6, 155.45], GREENW = [];
  T.drillHalt = function () { if (!GREENW.length) S.eachPerson(function (p) { if (p.role === 'Resident of the Tower') GREENW.push(p); }); for (var i = 0; i < GREENW.length; i++) { var p = GREENW[i]; if (p.wx != null && p.wx > 149.5 && p.wx < 160.8 && p.wy < 10) return true; } return false; };
  DR.forEach(function (x, i) { S.person({ at: [x, 8.82], pose: function (t) { var c = XS.loop(t, 12) * 12; if (T.drillHalt()) return { pose: 'guard', facing: 1, prop: 'pike', note: 'Ordered pikes: someone is crossing the drill ground' }; return { pose: c < 6 ? 'guard' : c < 9 ? 'aim' : 'march', u: t * 0.8, facing: 1, prop: 'pike', note: 'Pike drill: port, charge, and recover' }; }, costume: CO.soldier(710 + i), role: 'Soldier of the garrison', note: 'Pike drill: port, charge, and recover' }); });
  S.person({ at: [159.7, 8.85], pose: function (t) { var c = XS.loop(t, 12) * 12; return { pose: c < 6 ? 'point' : 'talk', facing: -1 }; }, costume: CO.soldier(716, { hat: 'tudor', hatColor: '#22242e', garmentColor: '#8d9096', prop: 'halberd' }), name: 'Serjeant Ap Rhys', role: 'Serjeant of the garrison', note: 'Calling the drill' });

  /* ================= TOWER GREEN ================= */
  S.back({ z: -30, name: 'green laundry + hens', bbox: [160, 8.8, 170.6, 10.6] }, function (g) {
    [[162.0, 1.4], [163.8, 1.1], [165.4, 1.6], [167.4, 0.9]].forEach(function (l) { g.rect(l[0], 8.92, l[1], 0.08, { fill: '#f4f1e8', stroke: P.ink, lw: 'hair' }); });
    g.rect(166.2, 8.92, 0.6, 0.06, '#b3c4d8');
  });
  S.mid({ z: 40, name: 'hens + churchyard ravens', bbox: [158, 8.8, 171, 10.9], minPx: 8 }, function (g, t) {
    for (var i = 0; i < 4; i++) { var x = 159.4 + i * 0.35 + 0.15 * Math.sin(t * 0.3 + i), y = 8.88, pk = Math.sin(t * 3 + i * 2) > 0.5 ? 0.06 : 0, d = i % 2 ? 1 : -1;
      g.ellipse(x, y + 0.16, 0.14, 0.1, { fill: i === 2 ? '#d9c8a0' : '#8a5a3a', stroke: P.ink, lw: 'hair' }); g.circle(x + d * 0.12, y + 0.24 - pk, 0.05, i === 2 ? '#d9c8a0' : '#8a5a3a'); g.rect(x + d * 0.12 - 0.02, y + 0.28 - pk, 0.04, 0.03, '#c0282c'); }
    [[170.05, 0], [170.35, 1]].forEach(function (b) { var x = b[0], y = 10.3, d = b[1] ? -1 : 1, hp = Math.sin(t * 0.9 + b[1] * 2) > 0.8 ? 0.05 : 0; g.ellipse(x, y + 0.14, 0.17, 0.09, { fill: '#1f1f28', stroke: P.ink, lw: 'hair' }, d * 0.3); g.circle(x + d * 0.15, y + 0.22 + hp, 0.06, '#1f1f28'); g.poly([x + d * 0.2, y + 0.22 + hp, x + d * 0.3, y + 0.19 + hp, x + d * 0.2, y + 0.19 + hp], '#3a3a40'); g.poly([x - d * 0.15, y + 0.14, x - d * 0.33, y + 0.08, x - d * 0.3, y + 0.17], '#1f1f28'); });
  });
  [[162.6, 'scrub', 1, 'Spreading shirts on the grass to bleach in the sun'], [164.6, 'reach', -1, 'Turning the linen'], [166.8, 'carryStand', 1, 'Bringing another basket from the washhouse']].forEach(function (w, i) {
    // round 4: each laundress works through a loop of tasks
    var fl = [[{ pose: 'scrub', facing: 1 }, { pose: 'reach', facing: 1 }, { pose: 'stand', facing: -1 }, { pose: 'scrub', facing: -1 }], [{ pose: 'reach', facing: -1 }, { pose: 'talk', facing: 1 }, { pose: 'crouch', facing: -1 }, { pose: 'reach', facing: 1 }], [{ pose: 'carryStand', facing: 1 }, { pose: 'talk', facing: -1 }, { pose: 'carryStand', facing: -1 }]][i];
    S.person({ at: i === 2 ? function (t) { return [w[0] + T.pace(t, 9, -2.2, 22).dx, 8.9]; } : [w[0], 8.9], pose: function (t) { if (i === 2) { var q = T.pace(t, 9, -2.2, 22); if (q.walk) return { pose: 'walk', u: t * 1.8, facing: q.dir }; } return T.fidget(t, 20 + i * 3, fl, 5 + i); }, carry: i === 2 ? 'laundry' : undefined, costume: CO.woman(720 + i, { garmentColor: ['#a8483a', '#b8a98a', '#4f7a4f'][i] }), role: 'Laundress', note: w[3] });
  });
  S.person({ at: [160.4, 8.86], pose: function (t) { return T.fidget(t, 31, [{ pose: 'reach', facing: -1 }, { pose: 'stand', facing: -1 }, { pose: 'reach', facing: 1 }, { pose: 'crouch', facing: -1 }], 4); }, costume: CO.woman(723, { garmentColor: '#6a4a6a' }), role: "A warder's wife", note: 'Throwing grain to her hens' });
  [[160.9, 165.0, 0], [161.4, 166.0, 3]].forEach(function (k, i) { S.walker({ route: [[k[0], 8.86], [k[1], 8.88]], mode: 'pingpong', speed: 2.2, offset: k[2], costume: CO.child(724 + i), role: 'Child', note: 'Bowling a hoop across the green' }); });
  S.person({ at: [167.9, 8.86], pose: 'cheer', facing: -1, costume: CO.child(726), role: 'Child', note: 'Shouting at the hoop-racers' });
  S.person({ at: [157.8, 8.86], pose: 'sitGround', facing: 1, costume: CO.child(727), role: 'Child', note: 'Watching the soldiers' });
  S.person({ at: [168.6, 8.95], pose: 'sitGround', facing: 1, costume: CO.warder(728, { prop: undefined }), role: 'Tower warder, off duty', note: 'Sharing a jug in the sun' });
  S.person({ at: [169.4, 8.97], pose: 'drink', facing: -1, costume: CO.warder(729, { prop: undefined }), role: 'Tower warder, off duty', note: 'Sharing a jug in the sun' });
  S.walker({ route: [[152, 8.84], [168, 8.96]], mode: 'pingpong', speed: 1.1, offset: 20, costume: CO.child(730, { hat: 'tudor' }), role: 'Boy', note: 'Walking his dog' });
  S.walker({ route: [[152.8, 8.84], [168.8, 8.96]], mode: 'pingpong', speed: 1.1, offset: 20, critter: 'dog', critterOpts: { color: '#d9c8a0' }, role: 'Dog' });
  S.wander({ n: 4, floors: ['green'], costume: function (i) { return CO.towns(740 + i); }, role: 'Resident of the Tower', seed: 74, notes: ['Crossing the green to the chapel', 'Going to the Mint with a message', 'Carrying a jug from the buttery'] });

  /* ================= ST PETER AD VINCULA: evensong (S11) and the bell ================= */
  T.s11 = function (t) { return XS.loop(t, 180) * 180; };
  T.peterBellOn = function (t) { var c = T.s11(t); return (c > 20 && c < 35) || S.state.alarm > 0.5; };
  S.back({ z: -30, name: 'st peter furniture', bbox: [172.8, 9, 188, 12.6] }, function (g) {
    var f = N.fl;
    // font near the west door (beyond), benches, a side altar in the north aisle, the parish chest, the hanging pyx
    g.rect(177.9, f, 0.3, 0.6, { fill: P.caen, stroke: P.ink, lw: 'hair' }); g.poly([177.7, f + 0.6, 178.4, f + 0.6, 178.3, f + 0.95, 177.8, f + 0.95], { fill: P.caen, stroke: P.ink, lw: 'fine' });
    K.bench(g, 179.2, f, 1.4, {}); K.bench(g, 173.6, f, 1.4, {});
    g.rect(186.4, f, 1.2, 0.95, { fill: P.caen, stroke: P.ink, lw: 'fine' }); g.rect(186.35, f + 0.95, 1.3, 0.08, '#f4f1e8'); g.rect(186.7, f + 1.03, 0.6, 0.7, { fill: '#9a2f2a', stroke: P.ink, lw: 'hair' }); [186.55, 187.45].forEach(function (x) { g.line(x, f + 1.03, x, f + 1.4, { stroke: '#c9a24a', lw: 'fine' }); });
    K.crate(g, 182.4, f, 1.2, 0.55, { color: '#5a3a24' }); if (g.px > 12) { g.rect(182.4, f + 0.3, 1.2, 0.05, P.iron); [182.6, 183.0, 183.4].forEach(function (x) { g.rect(x, f + 0.18, 0.08, 0.1, P.iron); }); }
    g.line(175.6, 14.72, 175.6, 12.9, { stroke: '#c9a24a', lw: 'hair' }); g.rect(175.5, 12.7, 0.2, 0.22, { fill: '#d8b24a', stroke: P.ink, lw: 'hair' });
    // rushes strewn on the floor
    if (g.px > 12) { var r = XS.rand(17); for (var i = 0; i < 40; i++) { var x = 173 + r() * 14.5; g.line(x, f + 0.075, x + 0.25, f + 0.1, { stroke: '#b9a65a', lw: 'hair' }); } }
  });
  S.mid({ z: 8, name: 'st peter bell + rope', bbox: [173.8, 9, 177.2, 19.8] }, function (g, t) {
    var on = T.peterBellOn(t), a = on ? 1.22 * Math.sin(TAU * t / 1.9) : 0, cl = on ? 1.22 * Math.sin(TAU * (t - 0.15) / 1.9) : 0;
    g.push(); g.translate(175.5, 18.6); g.rotate(a); g.path(function (c) { c.moveTo(-0.15, 0); c.quadraticCurveTo(-0.22, -0.4, -0.32, -0.55); c.lineTo(0.32, -0.55); c.quadraticCurveTo(0.22, -0.4, 0.15, 0); c.closePath(); }, { fill: T.fade(P.bronze, 0.15), stroke: P.ink, lw: 'hair' }); g.circle(0, 0.08, 0.22, { stroke: T.fade(P.oak, 0.2), lw: 'fine' }); g.pop();
    g.push(); g.translate(175.5, 18.6); g.rotate(cl); g.circle(0, -0.55, 0.05, P.ink); g.pop();
    g.line(174.5, 14.6, 174.5, 10.4 + (on ? 0.3 * Math.sin(TAU * t / 1.9) : 0), { stroke: '#b89a6a', lw: 'fine' }); g.rect(174.47, 10.2 + (on ? 0.3 * Math.sin(TAU * t / 1.9) : 0), 0.06, 0.25, '#c0282c');
  });
  S.story({ name: 'S11 evensong', loop: 180,
    actors: { pr: { name: 'Sir William Rame', role: 'Chaplain of St Peter ad Vincula', costume: CO.priest(750) }, ck: { role: 'Parish clerk', costume: CO.clerk(751) }, bb: { role: 'Bell boy', costume: CO.child(752) },
              w1: { role: "A warder's widow", costume: CO.woman(753, { garmentColor: '#2c2a36' }) }, w2: { role: "Wife of a Mint officer", costume: CO.lady(754, { garmentColor: '#3f5f8a' }) }, sx: { name: 'Old Gilbert', role: 'Sexton', costume: CO.labourer(755) } },
    script: function (a) {
      var f = N.fl;
      a.pr.at(152.5, 8.84, 1).note('Walking across the green to say evensong').wait(4, 'stand').walkTo([[170.2, 9.0], [172.4, 9.0], [176.4, f]], { speed: 1.0 }).note('Saying evensong at the chancel step').pose('read', 70, { facing: -1, prop: 'book' }).note('Going home across the green').walkTo([[172.4, 9.0], [170.2, 9.0], [152.5, 8.84]], { speed: 1.0 }).wait(40, 'stand');
      a.ck.at(175.4, f, 1).note('Making ready the books').pose('inspect', 30).note('Making the responses').pose('read', 70, { facing: -1 }).note('Putting out the candles').pose('reach', 8).wait(72, 'stand');
      a.bb.at(174.75, f, -1).wait(20, 'stand', { note: 'Waiting for the chaplain' }).note('Ringing the bell for evensong').pose('haul', 15).note('Listening to the service').wait(145, 'stand');
      a.w1.at(163.0, 8.9, 1).wait(26, 'stand').walkTo([[170.2, 9.0], [172.4, 9.0], [178.6, f]], { speed: 0.8 }).note('Kneeling for evensong').pose('kneel+pray', 52, { facing: -1 }).walkTo([[172.4, 9.0], [170.2, 9.0], [163.0, 8.9]], { speed: 0.8 });
      a.w2.at(164.0, 8.92, 1).wait(28, 'stand').walkTo([[170.2, 9.0], [172.4, 9.0], [179.6, f]], { speed: 0.8 }).pose('kneel+pray', 50, { facing: -1 }).walkTo([[172.4, 9.0], [170.2, 9.0], [164.0, 8.92]], { speed: 0.8 });
      a.sx.at(171.2, 9.0, -1).note('Digging a grave in the churchyard').pose('dig', 20).note('Leaning on his spade with his cap off while the bell rings').pose('bow', 15).note('Back to the grave').pose('dig', 145);
    } });

  /* ================= THE CURTAINS: sentries ================= */
  S.walker({ route: [[190.8, N.icWalk], [192.6, N.icWalk]], mode: 'pingpong', speed: 0.35, costume: CO.soldier(760), role: 'Sentry on the inner curtain', note: 'Pacing the wall-walk: he walks along the wall, into and out of the picture', stops: [{ i: 0, dur: 8, pose: 'lookout', facing: -1 }, { i: 1, dur: 8, pose: 'lookout', facing: 1 }] });
  S.person({ at: [192.9, N.icWalk], pose: 'lean', facing: 1, prop: 'musket', costume: CO.soldier(761, { prop: 'musket' }), role: 'Sentry with a hagbut', note: 'Leaning on the parapet to watch the Mint; his slow-match smoulders' });
  S.walker({ route: [[207.3, N.ocWalk], [208.9, N.ocWalk]], mode: 'pingpong', speed: 0.35, costume: CO.soldier(762), role: 'Sentry on the outer curtain', note: 'Watching the moat and the hill', stops: [{ i: 1, dur: 12, pose: 'lookout', facing: 1 }] });
  S.fx({ z: 5, name: 'slow-match', bbox: [193, 16.6, 194.4, 18.6], minPx: 12 }, function (g, t) { g.circle(193.75, 17.55, 0.03, '#ff5a2a'); g.circle(193.78 + 0.05 * Math.sin(t), 17.7 + XS.loop(t, 2) * 0.5, 0.05 + XS.loop(t, 2) * 0.08, { fill: '#cfcfd4', alpha: 0.5 * (1 - XS.loop(t, 2)) }); });

  /* ================= THE MINT ================= */
  /* melting: crucible heats 30 s, two melters lift it with basket tongs, pour 6 moulds at 4 s each, the bars cool */
  T.mintC = function (t) { return XS.loop(t, 60) * 60; };
  S.back({ z: -30, name: 'melting house fittings', bbox: [193.3, 7, 198.6, 11] }, function (g) {
    var f = 7.0, i;
    // two wind furnaces against the curtain (brick cylinders, iron-banded), flues into the shared stack
    [194.85, 196.0].forEach(function (x) { g.rect(x - 0.45, f, 0.9, 1.1, { fill: P.brickSh, stroke: P.ink, lw: 'fine' }); if (g.px > 10) K.bricks(g, x - 0.45, f, 0.9, 1.1, { color: P.brickSh }); g.rect(x - 0.48, f + 1.0, 0.96, 0.1, P.iron); g.rect(x - 0.48, f + 0.5, 0.96, 0.06, P.iron); g.rect(x - 0.12, f + 1.1, 0.24, 1.2, { fill: P.brickSh, stroke: P.ink, lw: 'hair' }); });
    g.line(194.85, f + 2.3, 194.4, f + 3.2, { stroke: P.brickSh, lwWorld: 0.24, minLw: 1 }); g.line(196.0, f + 2.3, 194.6, f + 4.0, { stroke: P.brickSh, lwWorld: 0.24, minLw: 1 });
    // sanded bench with six open iron ingot moulds; charcoal heap; tub of water; strong chest with three padlocks; assay balance in a glazed case
    g.rect(196.6, f, 1.3, 0.72, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(196.6, f + 0.72, 1.3, 0.06, '#d9c896'); for (i = 0; i < 6; i++) g.rect(196.67 + i * 0.205, f + 0.78, 0.16, 0.05, { fill: P.iron, stroke: P.ink, lw: 'hair' });
    g.path(function (c) { c.moveTo(193.4, f); c.quadraticCurveTo(193.9, f + 0.8, 194.35, f); c.closePath(); }, '#2a2622');
    K.barrel(g, 198.0, f, 0.5, { color: P.oak });
    K.crate(g, 197.0, f + 2.0, 1.0, 0.1, { color: P.oak }); g.rect(197.2, f + 2.1, 0.6, 0.5, { fill: '#cfe0e6', stroke: P.ink, lw: 'hair', alpha: 0.8 }); g.line(197.5, f + 2.15, 197.5, f + 2.5, { stroke: P.bronze, lw: 'hair' }); g.line(197.3, f + 2.45, 197.7, f + 2.45, { stroke: P.bronze, lw: 'hair' });
    g.rect(197.3, f + 1.4, 0.7, 0.3, { fill: P.caen, stroke: P.ink, lw: 'hair' }); g.rect(197.45, f + 1.45, 0.3, 0.18, '#3a3028');   // assay muffle
  });
  S.mid({ z: 30, name: 'mint melting', bbox: [193.3, 6.9, 198.6, 10.5] }, function (g, t) {
    var f = 7.0, c = T.mintC(t), i, ar = S.actionRunning('coin') ? S.actionTime('coin') : -1;
    [194.85, 196.0].forEach(function (x, k) { var fl = 0.6 + 0.4 * Math.abs(Math.sin(t * 3 + k)); g.rect(x - 0.18, f + 0.15, 0.36, 0.3, mix('#f08a2c', '#ffe9a8', fl * 0.5)); if (g.px > 14) for (i = 0; i < 3; i++) g.line(x - 0.18 + i * 0.12 + 0.06, f + 0.15, x - 0.18 + i * 0.12 + 0.06, f + 0.45, { stroke: P.iron, lw: 'hair' }); K.fire(g, x - 0.35, f + 1.1, 0.7, 0.25, { intensity: 0.5, seed: 7 + k }); });
    // the crucible: in the furnace, lifted out, carried to the moulds, tipped over each in turn
    var cx, cy, tilt = 0, pour = -1;
    if (c < 30) { cx = 196.0; cy = f + 1.1; } else if (c < 34) { var u = (c - 30) / 4; cx = XS.lerp(196.0, 196.75, u); cy = f + 1.1 + Math.sin(u * PI) * 0.4 + u * 0.1; } else if (c < 58) { pour = Math.floor((c - 34) / 4); var w = (c - 34) % 4; cx = 196.75 + pour * 0.205; cy = f + 1.2; tilt = w < 3 ? Math.sin(w / 3 * PI) * 1.1 : 0; } else { cx = 196.0; cy = f + 1.1; }
    if (c >= 30 && c < 58) { g.push(); g.translate(cx, cy); g.rotate(-tilt); g.poly([-0.14, 0, 0.14, 0, 0.18, 0.35, -0.18, 0.35], { fill: c < 30 ? '#ffc04a' : '#5a4e46', stroke: P.ink, lw: 'hair' }); g.rect(-0.16, 0.3, 0.32, 0.05, '#ffe9a8'); g.pop(); g.line(cx - 0.2, cy + 0.2, cx - 1.1, cy + 0.6, { stroke: P.iron, lw: 'fine' }); g.line(cx + 0.2, cy + 0.2, cx + 1.1, cy + 0.55, { stroke: P.iron, lw: 'fine' }); }
    if (pour >= 0 && tilt > 0.6) g.line(cx - 0.1, cy + 0.1, cx - 0.05, f + 0.83, { stroke: '#ffe9a8', lwWorld: 0.035, minLw: 1 });
    // bars cooling in the moulds: white, orange, grey
    for (i = 0; i < 6; i++) { var tp = 34 + i * 4 + 2.5, age = c - tp; if (c < 30) age = 60 - tp + c; if (age < 0 || age > 40) continue; g.rect(196.68 + i * 0.205, f + 0.8, 0.14, 0.025, age < 3 ? '#fff2b0' : age < 7 ? '#ffb04a' : age < 10 ? '#c0602a' : '#c9ccd2'); }
    // furnace glow on the faces (flat orange shapes, no bloom)
    g.poly([194.4, f + 0.15, 195.3, f + 0.15, 196.4, f + 1.8, 195.4, f + 2.0], { fill: '#f08a2c', alpha: 0.08 });
  });
  // round 4: engine wisp emitters (r3) replace the local T.wisp drawing
  S.emitter({ kind: 'wisp', name: 'quench steam', x: 146.35, y: 9.1, size: 0.04, life: 1.4, vel: [0, 0.6], wind: 0.2, strands: 2, color: '#eef0ee', alpha: 0.8, minPx: 10, bbox: [145.8, 8.9, 147.2, 10.4], on: function (t) { var c = T.forgeC(t); return c >= 28 && c < 29.5; } });
  S.emitter({ kind: 'wisp', name: 'mint stack smoke', x: 194.15, y: 15.4, size: 0.16, life: 5.6, vel: [0, 0.9], wind: 0.55, strands: 3, color: '#c9c4ba', alpha: 0.65, minPx: 3, bbox: [193.5, 15.2, 199.5, 21.5] });
  S.emitter({ kind: 'wisp', name: 'forge smoke', x: 140.0, y: 13.7, size: 0.14, life: 5.0, vel: [0, 0.9], wind: 0.55, strands: 3, color: '#b9b4aa', alpha: 0.65, minPx: 3, bbox: [139.5, 13.5, 145.5, 19.5] });
  var mf = 7.0;
  S.person({ at: [195.55, mf], pose: function (t) { var c = T.mintC(t); return { pose: c >= 30 && c < 58 ? 'haul' : 'inspect', facing: 1 }; }, costume: CO.mint(770, { beard: true }), name: 'Martin Bowes', role: 'Master melter (named for the real under-treasurer of the Mint; his work here is invented)', note: function (t) { var c = T.mintC(t); return c < 30 ? 'Judging the melt: pure silver runs at 962 degrees, sterling a little lower' : 'Pouring sterling silver into the ingot moulds'; } });
  S.person({ at: [197.95, mf], pose: function (t) { var c = T.mintC(t); return { pose: c >= 30 && c < 58 ? 'haul' : 'stand', facing: -1 }; }, costume: CO.mint(771), role: 'Melter', note: 'Holding the other side of the basket tongs' });
  S.person({ at: [194.0, mf], pose: 'shovel', facing: 1, costume: CO.child(772, { garment: 'apron', garmentColor: '#6a4a30' }), role: 'Charcoal boy', note: 'Feeding charcoal into the wind furnace' });
  S.person({ at: [197.15, mf], pose: 'inspect', facing: -1, scale: 0.96, z: 45, costume: CO.clerk(773, { garmentColor: '#27324f' }), role: 'Assay master', note: 'Cupelling a clipped sample in the muffle to prove the fineness: 925 parts in 1000' });
  /* coining house: two striking stations (pile in the block, trussel held by the seated moneyer, one blow from the striker) */
  var STN = [202.55, 204.75], SEEDS = [0, 9], PHI = [0, 0.5];   // round 2: two stations, so the pairs no longer overlap
  /* strike clock: an integrated phase so that the A4 speed-up (38–46 s, two blows where there was one) changes the pace
     without jumping the strikers' poses */
  S.onUpdate(function (t, dt) { var a = S.actionRunning('coin') ? S.actionTime('coin') : -1; S.state.sph += dt * (a > 38 && a < 46 ? 2 : 1); });
  T.strikeC = function (k, t) { return XS.loop(S.state.sph + PHI[k] * 1.15, 2.3) * 2.3; };
  S.back({ z: -30, name: 'coining house fittings', bbox: [201.8, 7.2, 207, 12.4] }, function (g) {
    var f = 7.2, u = 10.2, i;
    STN.forEach(function (x) { g.rect(x - 0.35, f, 0.7, 0.7, { fill: '#7a5a3c', stroke: P.ink, lw: 'fine' }); if (g.px > 14) { g.ellipse(x, f + 0.7, 0.35, 0.05, '#8a6a4a'); g.rect(x - 0.05, f + 0.7, 0.1, 0.06, P.iron); } g.rect(x - 1.0, f, 0.5, 0.42, { fill: P.oak, stroke: P.ink, lw: 'hair' }); });
    g.rect(201.95, f + 0.7, 0.35, 0.06, '#c9a46a'); g.rect(206.0, f, 0.9, 0.8, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(206.0, f + 0.8, 0.9, 0.04, '#3f5a3a');
    K.crate(g, 206.2, f + 0.84, 0.3, 0.2, { color: '#5a3a24' });   // the pyx
    // upstairs: anvil for the fillets, bench shears, balances, blanching copper over a brazier
    g.rect(204.4, u, 0.4, 0.5, { fill: '#7a5a3c', stroke: P.ink, lw: 'hair' }); g.rect(204.35, u + 0.5, 0.5, 0.14, { fill: P.iron, stroke: P.ink, lw: 'hair' });
    g.rect(203.3, u, 0.6, 0.7, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.line(203.6, u + 0.75, 204.2, u + 1.1, { stroke: P.iron, lwWorld: 0.05, minLw: 1 });
    g.rect(202.2, u, 1.0, 0.75, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.line(202.7, u + 0.75, 202.7, u + 1.05, { stroke: P.bronze, lw: 'hair' }); g.line(202.5, u + 1.05, 202.9, u + 1.05, { stroke: P.bronze, lw: 'hair' });
    g.rect(205.5, u, 0.6, 0.35, { fill: P.iron, stroke: P.ink, lw: 'hair' }); g.rect(205.6, u + 0.35, 0.4, 0.06, '#c0502a'); g.path(function (c) { c.moveTo(205.45, u + 0.4); c.quadraticCurveTo(205.8, u + 0.05, 206.15, u + 0.4); c.closePath(); }, { fill: P.copper || '#b8653a', stroke: P.ink, lw: 'hair' });
  });
  S.mid({ z: 55, name: 'coin strikes', bbox: [201.8, 7.2, 207, 12.4], minPx: 5 }, function (g, t) {
    var f = 7.2; STN.forEach(function (x, k) { var c = T.strikeC(k, t); g.rect(x - 0.04, f + 0.76, 0.08, 0.12, P.iron); if (c > 0.5 && c < 0.65) { g.circle(x, f + 0.78, 0.08, '#fff6c0'); } var hop = c > 0.52 && c < 0.75 ? Math.sin((c - 0.52) / 0.23 * PI) * 0.12 : 0; if (c > 0.52 && c < 1.4) g.circle(x - 0.1 - (c > 0.75 ? (c - 0.75) * 0.5 : 0), f + 0.78 + hop, 0.012 * 2, '#e8e8ee'); });
  });
  /* the finished groat, shown large over the coining house at the end of "Strike the coinage" (schematic) */
  T.groat = function (g, x, y, r, a) {
    g.alpha(a); g.circle(x - r * 1.1, y, r, { fill: '#e4e4ea', stroke: P.ink, lw: 'fine' }); g.circle(x + r * 1.1, y, r, { fill: '#e4e4ea', stroke: P.ink, lw: 'fine' });
    g.circle(x - r * 1.1, y, r * 0.82, { stroke: '#9a9aa4', lw: 'hair' }); g.circle(x + r * 1.1, y, r * 0.82, { stroke: '#9a9aa4', lw: 'hair' });
    g.path(function (c) { var X = x - r * 1.1; c.moveTo(X - 0.35 * r, y - 0.5 * r); c.lineTo(X - 0.3 * r, y + 0.05 * r); c.quadraticCurveTo(X - 0.1 * r, y + 0.55 * r, X + 0.2 * r, y + 0.35 * r); c.lineTo(X + 0.32 * r, y + 0.05 * r); c.lineTo(X + 0.2 * r, y - 0.1 * r); c.lineTo(X + 0.3 * r, y - 0.5 * r); c.closePath(); }, { fill: '#c9c9d2', stroke: '#6a6a74', lw: 'hair' });
    g.poly([x - r * 1.4, y + 0.42 * r, x - r * 1.3, y + 0.62 * r, x - r * 1.1, y + 0.5 * r, x - r * 0.9, y + 0.62 * r, x - r * 0.8, y + 0.42 * r], { fill: '#c9c9d2', stroke: '#6a6a74', lw: 'hair' });
    g.text('HENRIC VIII D G R AGL Z FRANC', x - r * 1.1, y - r * 0.9, { size: r * 0.12, align: 'center', fill: '#4a4a54', fit: r * 1.7, minPx: 4 });
    var X2 = x + r * 1.1; g.rect(X2 - r * 0.06, y - r * 0.8, r * 0.12, r * 1.6, '#c9c9d2'); g.rect(X2 - r * 0.8, y - r * 0.06, r * 1.6, r * 0.12, '#c9c9d2'); g.rrect(X2 - r * 0.32, y - r * 0.36, r * 0.64, r * 0.66, r * 0.12, { fill: '#c9c9d2', stroke: '#6a6a74', lw: 'hair' });
    g.text('POSUI DEU ADIUTORE MEU', X2, y - r * 0.9, { size: r * 0.12, align: 'center', fill: '#4a4a54', fit: r * 1.7, minPx: 4 }); g.alpha(1);
  };

  /* ---- A4 "Strike the coinage": one bar followed through the whole chain, drawn as sprites a little larger than life
     so that each step reads at the action camera's zoom (~20 m across). Times are action seconds.
       0–9 pour into the mould · 9–15 the hot bar carried over the lane and up · 15–23 beaten into a fillet ·
       23–31 sheared into blanks (the pile grows) · 31–38 weighed, blanched, carried down · 38–46 struck at double pace ·
       the groat itself is shown from 30 s. */
  var A4 = [[0, 'Pour'], [9, 'Carry'], [15, 'Beat'], [23, 'Shear'], [31, 'Blanch'], [38, 'Strike']];
  function glow(g, x, y, w, h, heat) { var col = heat > 0.66 ? '#fff2b0' : heat > 0.33 ? '#ffb04a' : heat > 0.1 ? '#d0602a' : '#c9ccd2';
    if (heat > 0.1) g.rect(x - w / 2 - 0.06, y - 0.05, w + 0.12, h + 0.1, { fill: '#ff8a2a', alpha: 0.3 * heat }); g.rect(x - w / 2, y, w, h, { fill: col, stroke: P.ink, lw: 'hair' }); }
  S.mid({ z: 60, name: 'A4 coinage chain', bbox: [193, 6.8, 208, 14.6] }, function (g, t) {
    if (!S.actionRunning('coin')) return; var a = S.actionTime('coin'), f = 7.0, u = 10.2, i, x, y, n;
    // 1 pour: crucible tipped over the first mould, a thick bright stream, the bar filling
    if (a < 9) { var tl = Math.min(1, a / 2) * 1.1, cx = 196.85, cy = f + 1.35;
      g.push(); g.translate(cx, cy); g.rotate(-tl); g.poly([-0.2, 0, 0.2, 0, 0.26, 0.5, -0.26, 0.5], { fill: '#5a4e46', stroke: P.ink, lw: 'fine' }); g.rect(-0.22, 0.42, 0.44, 0.08, '#ffe9a8'); g.pop();
      g.line(cx - 0.7, cy + 0.15, cx - 1.6, cy + 0.6, { stroke: P.iron, lw: 'obj' });
      if (a > 1.5 && a < 7) { var sw = 0.07 + 0.02 * Math.sin(t * 20); g.line(cx - 0.35, cy + 0.15, cx - 0.12, f + 0.82, { stroke: '#ffe9a8', lwWorld: sw, minLw: 2 }); g.circle(cx - 0.12, f + 0.84, 0.12, { fill: '#fff2b0', alpha: 0.7 }); }
      glow(g, 196.75, f + 0.78, 0.5 * clamp((a - 1.5) / 5, 0.1, 1), 0.07, 1); }
    // 2 carry: tongs with the glowing bar, over the lane and up the stair to the upper floor
    if (a >= 9 && a < 15) { var v = (a - 9) / 6; x = v < 0.6 ? XS.lerp(197.2, 203.0, v / 0.6) : XS.lerp(203.0, 204.3, (v - 0.6) / 0.4); y = v < 0.6 ? f + 1.0 : XS.lerp(f + 1.0, u + 0.75, (v - 0.6) / 0.4);
      glow(g, x, y, 0.5, 0.07, 0.75 - v * 0.3); g.line(x - 0.25, y + 0.03, x - 0.8, y + 0.25, { stroke: P.iron, lw: 'obj' }); }
    // 3 beat: on the anvil the bar spreads into a long thin fillet, cooling
    var anv = 204.6, ay = u + 0.64;
    if (a >= 15 && a < 23) { var b = (a - 15) / 8; glow(g, anv, ay, 0.5 + 0.5 * b, 0.07 - 0.04 * b, 0.6 - 0.5 * b);
      if (XS.loop(t, 0.5) < 0.12) { g.circle(anv, ay + 0.05, 0.09, { fill: '#ffe08a', alpha: 0.8 }); for (i = 0; i < 4; i++) g.line(anv, ay + 0.05, anv + 0.25 * Math.cos(i * 1.3 + 0.4), ay + 0.05 + 0.25 * Math.sin(i * 1.3 + 0.4), { stroke: '#ffc04a', lw: 'hair' }); } }
    // 4 shear: the fillet shortens on the shear bench while the heap of square blanks grows beside it
    var pile = a < 23 ? 0 : a < 31 ? Math.floor((a - 23) / 8 * 14) : a < 35 ? 14 : 0;
    if (a >= 23 && a < 31) { var r = 1 - (a - 23) / 8; g.rect(203.6 - 0.5 * r, u + 0.72, 0.5 * r + 0.05, 0.035, { fill: '#c9ccd2', stroke: P.ink, lw: 'hair' });
      if (XS.loop(t, 0.6) < 0.2) g.line(203.62, u + 0.7, 203.62, u + 0.95, { stroke: P.ink, lw: 'fine' }); }
    for (i = 0; i < pile; i++) g.rect(202.65 + (i % 5) * 0.1 - 0.25, u + 0.76 + Math.floor(i / 5) * 0.045, 0.08, 0.04, { fill: '#dcdde2', stroke: '#6a6a74', lw: 'hair' });
    // 5 blanch and carry down: blanks whiten in the copper, then a tray of them goes down to the strikers
    if (a >= 31 && a < 38) { var q = (a - 31) / 7; if (q < 0.45) { for (i = 0; i < 3; i++) g.circle(205.8 + i * 0.1, u + 0.45 + 0.08 * Math.sin(t * 6 + i), 0.04, { fill: '#f4f4f0', alpha: 0.9 }); }
      else { x = XS.lerp(206.3, 203.7, (q - 0.45) / 0.55); y = XS.lerp(u + 0.9, f + 0.95, clamp((q - 0.45) / 0.3, 0, 1)); g.rect(x - 0.3, y, 0.6, 0.06, { fill: P.oak, stroke: P.ink, lw: 'hair' }); for (i = 0; i < 9; i++) g.rect(x - 0.27 + i * 0.06, y + 0.06, 0.05, 0.03, '#f0f0f4'); } }
    // 6 strike: the bag of struck groats grows at the pyx table (each blow at double pace adds one)
    if (a >= 38) { n = Math.min(24, Math.floor((a - 38) * 2.6)); for (i = 0; i < n; i++) g.circle(206.1 + (i % 6) * 0.075, f + 0.88 + Math.floor(i / 6) * 0.05, 0.035, { fill: '#e4e4ea', stroke: '#6a6a74', lw: 'hair' }); }
    // the step strip over the Mint: six numbered steps, the current one bold
    // round 4: the step strip and the groat moved to a screen card (S.overlay below): legible, never over the chimney
  });
  T.A4 = A4;
  /* round 4: A4 card in the lower-left corner: the six steps as pills (current one red), and from 30 s the groat, both faces */
  S.overlay({ labels: false }, function (c, W, H, S) {
    if (!S.actionRunning('coin')) return; var a = S.actionTime('coin'), cur = 0, i, x0 = 16, w = Math.min(W - 32, 470), gh = a > 30 ? 128 : 0, h = 54 + gh, y0 = H - h - 16;
    for (i = 0; i < A4.length; i++) if (a >= A4[i][0]) cur = i;
    c.fillStyle = 'rgba(243,236,216,0.95)'; c.fillRect(x0, y0, w, h); c.strokeStyle = '#1c2536'; c.lineWidth = 1; c.strokeRect(x0 + 0.5, y0 + 0.5, w - 1, h - 1);
    c.font = '600 12px sans-serif'; c.fillStyle = '#1c2536'; c.fillText('Strike the coinage: one bar of silver, step by step', x0 + 10, y0 + 18);
    var pw = (w - 20) / A4.length;
    for (i = 0; i < A4.length; i++) { var px = x0 + 10 + i * pw; c.fillStyle = i === cur ? '#b03a1e' : i < cur ? '#cfc6ac' : '#ebe3cc'; c.fillRect(px, y0 + 26, pw - 6, 20);
      c.fillStyle = i === cur ? '#fff8e8' : '#1c2536'; c.font = (i === cur ? '700 ' : '500 ') + '12px sans-serif'; c.fillText((i + 1) + ' ' + A4[i][1], px + 6, y0 + 40); }
    if (gh) { var al = Math.min(1, (a - 30) * 0.8), r = 40, cy = y0 + 54 + 58, k; c.globalAlpha = al;
      [[x0 + 20 + r, 'obverse: the king', 'HENRIC VIII D G R AGL Z FRANC'], [x0 + 40 + 3 * r, 'reverse: cross and shield', 'POSUI DEU ADIUTORE MEU']].forEach(function (q, j) {
        var cx = q[0]; c.beginPath(); c.arc(cx, cy, r, 0, 6.2832); c.fillStyle = '#e4e4ea'; c.fill(); c.strokeStyle = '#1c2536'; c.stroke(); c.beginPath(); c.arc(cx, cy, r * 0.8, 0, 6.2832); c.strokeStyle = '#9a9aa4'; c.stroke();
        c.fillStyle = '#b9b9c4'; c.strokeStyle = '#6a6a74';
        if (!j) { c.beginPath(); c.moveTo(cx - 14, cy + 22); c.lineTo(cx - 12, cy - 2); c.quadraticCurveTo(cx - 6, cy - 22, cx + 8, cy - 14); c.lineTo(cx + 13, cy - 2); c.lineTo(cx + 8, cy + 4); c.lineTo(cx + 12, cy + 22); c.closePath(); c.fill(); c.stroke();
          c.beginPath(); c.moveTo(cx - 14, cy - 17); c.lineTo(cx - 10, cy - 26); c.lineTo(cx - 3, cy - 20); c.lineTo(cx + 4, cy - 27); c.lineTo(cx + 9, cy - 17); c.closePath(); c.fill(); c.stroke(); }
        else { c.fillRect(cx - 2, cy - r * 0.8, 4, r * 1.6); c.fillRect(cx - r * 0.8, cy - 2, r * 1.6, 4); c.fillRect(cx - 13, cy - 14, 26, 26); c.strokeRect(cx - 13, cy - 14, 26, 26); }
        c.fillStyle = '#1c2536'; c.font = '600 11px sans-serif'; c.fillText(q[1], cx - r, cy + r + 13);
      });
      c.fillStyle = '#1c2536'; c.font = '11px sans-serif'; var tx = x0 + 60 + 4 * r;
      ['The groat: four pence in silver,', 'about 25 mm across, under 3 g.', 'Obverse: HENRIC VIII D G R AGL Z FRANC', 'Reverse: POSUI DEU ADIUTORE MEU', '("I have made God my helper")'].forEach(function (l, k2) { c.fillText(l, tx, y0 + 70 + k2 * 16); });
      c.globalAlpha = 1; }
  });
  STN.forEach(function (x, k) {
    S.person({ at: [x - 0.45, 7.2], pose: function (t) { var c = T.strikeC(k, t); return { pose: c > 1.15 && c < 1.9 ? 'sit+reach' : 'sit', facing: 1 }; }, costume: CO.mint(780 + k, { hat: 'coif' }), role: 'Moneyer', note: 'Holding the trussel on the blank; one flick sends the struck groat into the tray' });
    S.person({ at: [x + 0.5, 7.2], seed: SEEDS[k], phase: 0, pose: function (t) { var c = T.strikeC(k, t); return { pose: c < 1.15 ? 'hammer' : 'stand', facing: -1, prop: 'hammer' }; }, costume: CO.mint(783 + k, { garment: 'apron', sleeves: 'none' }), role: 'Striker', note: 'One blow of a 1.5 kg hammer for each coin: a groat every two or three seconds' });
  });
  S.person({ at: [206.5, 7.2], pose: function (t) { return XS.loop(t, 60) < 0.1 ? 'reach' : 'write'; }, facing: -1, costume: CO.clerk(786, { garmentColor: '#27324f' }), name: 'Ralph Rowlet', role: "The Warden's deputy", note: function (t) { return XS.loop(t, 60) < 0.1 ? 'Dropping one coin into the pyx, for the Trial of the Pyx' : 'Telling the groats into bags of £5: 300 groats to a bag'; } });
  S.person({ at: [204.6, 10.2], pose: 'hammer', facing: -1, prop: 'hammer', scale: 0.95, costume: CO.mint(787), role: 'Hammerman', note: 'Beating a cast bar out to coin thickness, under a millimetre' });
  S.person({ at: [203.4, 10.2], pose: 'lever', facing: 1, scale: 0.95, costume: CO.mint(788), role: 'Shearer', note: 'Cutting the fillet into squares with the bench shears' });
  S.person({ at: [202.3, 10.2], pose: 'sit+inspect', facing: 1, scale: 0.95, costume: CO.mint(789), role: 'Sizer', note: 'Weighing each blank against the standard: heavy ones clipped, light ones remelted' });
  S.person({ at: [206.0, 10.2], pose: 'stir', facing: -1, scale: 0.95, costume: CO.mint(790), role: 'Blancher', note: 'Boiling the blanks in argol and salt to whiten them' });
  S.walker({ route: [[206.45, 10.2], [206.45, 7.2], [205.6, 7.2]], mode: 'pingpong', speed: 0.6, carry: 'tray', costume: CO.child(791, { hat: 'coif' }), role: 'Boy', note: 'Bringing a tray of blanched blanks down to the strikers', stops: [{ i: 0, dur: 20, pose: 'stand' }, { i: 2, dur: 6, pose: 'reach' }] });
  S.walker({ route: [[197.8, 7.0], [202.4, 7.2]], mode: 'pingpong', speed: 0.9, carry: 'box', costume: CO.labourer(792), role: 'Mint labourer', note: 'Carrying three bars across the lane to the coining house', stops: [{ i: 0, dur: 14, pose: 'stand' }, { i: 1, dur: 4, pose: 'reach' }] });
  S.person({ at: [201.2, 7.0], pose: 'guard', facing: 1, costume: CO.soldier(793), role: 'Guard at the coining-house door' });

  /* ================= NORTH MOAT ================= */
  var puntF = S.frame(function (t) { var x = 222 + 6 * Math.sin(t * 0.02); return [x, S.state.N + 0.02 * Math.sin(t), 0]; }, { bbox: [212, -2, 236, 2] });
  S.mid({ frame: puntF, z: 12, name: 'moat punt' }, function (g) { g.poly([-2.6, 0.35, -2.2, -0.2, 2.2, -0.2, 2.6, 0.35], { fill: '#5d4632', stroke: P.ink, lw: 'fine' }); if (g.px > 8) { g.ellipse(1.2, 0.4, 0.5, 0.12, { fill: P.weed, stroke: P.ink, lw: 'hair' }); } });
  S.person({ frame: puntF, at: [-1.4, 0.35], pose: 'sweep', facing: -1, prop: 'pike', costume: CO.labourer(800), role: 'Moat cleaner', note: 'Cutting weed with a scythe-blade on a pole: the moat silts and stinks' });
  S.person({ frame: puntF, at: [0.6, 0.35], pose: 'sweep', facing: 1, costume: CO.labourer(801), role: 'Moat cleaner', note: 'Raking rubbish out of the water' });
  S.mid({ z: 6, name: 'moat life', bbox: [209.6, -4.8, 256, 0.8] }, function (g, t) {
    var Nl = S.state.N, i;
    // wicker fish trap staked at x 240; pike stocked by Edward I in 1292
    if (g.px > 5) {   // round 3: a wicker cone (withies on hoops), its mouth to the current, roped to two stakes
      var tx0 = 238.6, tx1 = 241.6, ty = Nl - 2.25, R0 = 0.55, k, j;
      g.path(function (c) { c.moveTo(tx0, ty + R0); c.lineTo(tx1, ty + 0.08); c.lineTo(tx1, ty - 0.08); c.lineTo(tx0, ty - R0); c.closePath(); }, { fill: '#a88a5a', alpha: 0.35 });
      g.path(function (c) { for (k = -3; k <= 3; k++) { c.moveTo(tx0, ty + R0 * k / 3); c.lineTo(tx1, ty + 0.08 * k / 3); } }, { stroke: '#8a6a3a', lw: 'hair' });
      for (j = 0; j < 5; j++) { var hx = tx0 + j * (tx1 - tx0) / 5, hr = R0 + (0.08 - R0) * j / 5; g.ellipse(hx, ty, 0.07 + 0.05 * (1 - j / 5), hr, { stroke: '#6a4e2a', lw: 'fine' }); }
      if (g.px > 14) { g.path(function (c) { c.moveTo(tx0 + 0.15, ty + R0 * 0.8); c.lineTo(tx0 + 0.9, ty + 0.1); c.moveTo(tx0 + 0.15, ty - R0 * 0.8); c.lineTo(tx0 + 0.9, ty - 0.1); }, { stroke: '#6a4e2a', lw: 'hair' });   // the inner funnel
        K.fish(g, 240.6, ty + 0.05 + 0.03 * Math.sin(t * 2), 0.28, { facing: 1, phase: t, color: '#5a6a4a' }); K.fish(g, 241.0, ty - 0.12, 0.2, { facing: -1, phase: t * 1.4 }); }
      g.line(238.4, Nl + 0.3, 238.4, -4.4, { stroke: P.oakDk, lw: 'fine' }); g.line(241.9, Nl + 0.3, 241.9, -4.5, { stroke: P.oakDk, lw: 'fine' });
      g.line(238.4, ty + 0.4, tx0, ty + 0.3, { stroke: '#b89a6a', lw: 'hair' }); g.line(241.9, ty + 0.3, tx1, ty, { stroke: '#b89a6a', lw: 'hair' }); }
    if (g.px > 10) { K.fish(g, 230 + 6 * Math.sin(t * 0.05), -2.8, 0.7, { facing: Math.cos(t * 0.05) > 0 ? 1 : -1, phase: t, color: '#4a5a3a' }); K.fish(g, 236 + 3 * Math.sin(t * 0.08 + 1), -1.9, 0.3, { facing: Math.cos(t * 0.08 + 1) > 0 ? 1 : -1, phase: t * 1.3 }); }
    // two swans (royal birds) and eight ducks
    for (i = 0; i < 2; i++) { var sx = 215 + i * 1.6 + 10 * XS.pingpong(t + i * 3, 160), d = XS.loop(t + i * 3, 160) < 0.5 ? 1 : -1; g.ellipse(sx, Nl + 0.18, 0.5, 0.18, { fill: '#f6f4ee', stroke: P.ink, lw: 'hair' }); g.path(function (c) { c.moveTo(sx + d * 0.35, Nl + 0.25); c.quadraticCurveTo(sx + d * 0.55, Nl + 0.9, sx + d * 0.45, Nl + 0.95); }, { stroke: '#f6f4ee', lwWorld: 0.08, minLw: 1 }); g.poly([sx + d * 0.45, Nl + 0.95, sx + d * 0.62, Nl + 0.9, sx + d * 0.45, Nl + 0.88], '#d86a2a'); }
    for (i = 0; i < 8; i++) { var dx = 231.6 + (i * 1.35) + 0.5 * Math.sin(t * 0.07 + i), dd = Math.cos(t * 0.07 + i) > 0 ? 1 : -1, drake = i % 3 === 0, bc = drake ? '#8a8a84' : '#8a6a44', hc = drake ? '#2f5a3a' : '#7a5a3a', dip = Math.sin(t * 0.9 + i * 2.3) > 0.93;
      if (g.px < 30) { g.ellipse(dx, Nl + 0.08, 0.17, 0.08, { fill: bc, stroke: P.ink, lw: 'hair' }); g.circle(dx + dd * 0.13, Nl + 0.16, 0.05, hc); continue; }
      // round 4: a real duck silhouette above 30 px/m: boat-shaped body, raised tail, wing line, neck, head, flat bill (dabbling now and then)
      g.push(); g.translate(dx, Nl); g.scale(dd, 1); if (dip) g.rotate(-0.9);
      g.path(function (c) { c.moveTo(-0.2, 0.1); c.lineTo(-0.27, 0.2); c.quadraticCurveTo(-0.1, 0.17, 0.05, 0.16); c.quadraticCurveTo(0.14, 0.15, 0.17, 0.08); c.quadraticCurveTo(0.12, -0.01, 0.0, -0.01); c.quadraticCurveTo(-0.16, -0.01, -0.2, 0.1); c.closePath(); }, { fill: bc, stroke: P.ink, lw: 'hair' });
      g.path(function (c) { c.moveTo(-0.14, 0.12); c.quadraticCurveTo(-0.02, 0.15, 0.08, 0.1); }, { stroke: XS.col.shade(bc, -0.3), lw: 'hair' });
      if (drake) g.rect(-0.12, 0.1, 0.06, 0.03, '#3d5a9a');   // speculum
      g.path(function (c) { c.moveTo(0.11, 0.13); c.quadraticCurveTo(0.14, 0.24, 0.13, 0.28); c.lineTo(0.19, 0.28); c.quadraticCurveTo(0.18, 0.2, 0.16, 0.12); c.closePath(); }, { fill: hc, stroke: P.ink, lw: 'hair' });
      g.ellipse(0.16, 0.3, 0.055, 0.045, { fill: hc, stroke: P.ink, lw: 'hair' }); g.poly([0.2, 0.31, 0.29, 0.29, 0.29, 0.27, 0.2, 0.28], { fill: '#d8a83a', stroke: P.ink, lw: 'hair' });
      if (drake) g.line(0.12, 0.23, 0.18, 0.23, { stroke: '#f0ede0', lw: 'hair' }); g.circle(0.175, 0.31, 0.009, P.ink);
      g.pop(); }
    // heron on the counterscarp
    var hx = 252.6, hy = T.surf(hx); g.line(hx, hy, hx, hy + 0.5, { stroke: '#6a6a74', lw: 'fine' }); g.ellipse(hx, hy + 0.65, 0.25, 0.14, { fill: '#9aa0aa', stroke: P.ink, lw: 'hair' }); g.line(hx - 0.15, hy + 0.7, hx - 0.25, hy + 1.05, { stroke: '#9aa0aa', lwWorld: 0.05, minLw: 1 }); g.poly([hx - 0.25, hy + 1.05, hx - 0.5, hy + 1.0, hx - 0.25, hy + 1.0], '#d8b24a');
  });
  S.person({ at: [253.6, T.surf(253.6)], pose: 'sitGround', facing: -1, prop: 'rod', costume: CO.child(802, { legs: 'bare' }), role: 'Boy fishing (against the rules)', note: 'Fishing for the king\'s pike from the bank' });
  S.person({ at: [250.4, T.surf(250.4)], pose: 'scrub', facing: -1, costume: CO.woman(803, { garmentColor: '#b8a98a' }), role: 'Washerwoman', note: 'Beating linen at the water\'s edge' });
  S.person({ at: [251.2, T.surf(251.2)], pose: 'kneel', facing: -1, costume: CO.woman(804, { garmentColor: '#8a5a3a' }), role: 'Washerwoman', note: 'Rinsing shirts in the moat' });

  /* ================= TOWER HILL ================= */
  /* knots of gossiping Londoners on the hill (round 2: groups facing each other instead of one queue), plus comers and goers */
  var notes = ['They took him at the council table, at three o\'clock', 'My cousin is a waterman: he saw the barge', 'He will go the way of More, mark me', 'Is it true? Cromwell?', 'Look, the flag is still flying on the White Tower', 'Earl of Essex since April, and now this', 'They say the king would not see him'];
  [[265.4, [[-0.9, 'point', -1], [0, 'talk', -1], [0.8, 'listen', -1]]],
   [268.9, [[-0.7, 'talk', 1], [0.2, 'listen', -1], [0.9, 'stand', -1], [0.35, 'sitGround', 1]]],
   [272.8, [[-0.6, 'pointUp', -1], [0.3, 'listen', -1], [1.6, 'stand', -1, 1]]],
   [279.4, [[-0.8, 'talk', 1], [0.1, 'drink', -1], [0.9, 'listen', -1]]]].forEach(function (gp, k) {
    gp[1].forEach(function (m, j) { var x = gp[0] + m[0], i = k * 4 + j; S.person({ at: [x, T.surf(x)], pose: m[1], facing: m[2], costume: m[3] ? CO.child(810 + i) : CO.towns(810 + i), role: m[3] ? 'Apprentice boy' : 'Londoner', note: notes[i % notes.length] }); });
  });
  /* round 4: a second and third rank further up the hill (beyond the plane: smaller, a little higher, drawn behind) */
  [[266.2, 1], [267.4, -1], [270.3, -1], [271.0, 1], [274.0, -1], [278.2, 1], [280.6, -1], [282.4, -1], [287.2, -1], [289.0, 1]].forEach(function (b, i) {
    var x = b[0], far = i % 3 === 2 ? 2 : 1;
    S.person({ at: [x, T.surf(x) + 0.32 * far], z: 44 - far, scale: 1 - 0.12 * far, pose: function (t) { return T.fidget(t, 850 + i, [{ pose: ['listen', 'talk', 'stand', 'pointUp'][i % 4], facing: b[1] }, { pose: 'stand', facing: b[1] }, { pose: 'talk', facing: -b[1] }], 6 + (i % 3)); },
      costume: CO.towns(850 + i), role: 'Londoner', note: notes[(i + 3) % notes.length] });
  });
  S.walker({ route: [[264, T.surf(264)], [268, T.surf(268)], [272, T.surf(272)], [282, T.surf(282)], [291, T.surf(291)]], mode: 'pingpong', speed: 1.1, costume: CO.towns(828), role: 'Pedlar', carry: 'basket', note: 'Crying hot pies to the crowd', stops: [{ i: 0, dur: 6, pose: 'talk' }, { i: 1, dur: 8, pose: 'talk' }] });
  S.walker({ route: [[318, T.surf(318)], [283, T.surf(283)]], mode: 'pingpong', speed: 1.3, offset: 12, costume: CO.towns(829), role: 'Londoner', note: 'Hurrying up from Thames Street to see what the fuss is' });
  S.person({ at: [276.8, T.surf(276.8)], pose: 'write', facing: -1, costume: CO.clerk(830, { garmentColor: '#4a2a2a' }), nameSet: 'international', role: "An Italian merchant's servant", note: 'Taking notes: the news will cross Europe within days' });
  [[275.2, 'guard', 1], [276.4, 'guard', -1], [277.2, 'talk', 1]].forEach(function (s, i) { S.person({ at: [s[0], T.surf(s[0])], pose: s[1], facing: s[2], costume: CO.soldier(831 + i), role: 'Soldier at the liberty post', note: 'Keeping the crowd back from the Tower liberty' }); });
  S.person({ at: [284.0, T.surf(284)], pose: 'read', facing: -1, carry: 'bag', costume: CO.labourer(834, { garmentColor: '#6a4a6a', hat: 'tudor' }), role: 'Ballad-seller', note: 'Singing a new ballad, a penny a sheet (the words are his own invention)' });
  S.person({ at: [285.4, T.surf(285.4)], pose: 'listen', facing: -1, costume: CO.servant(835, { garmentColor: '#3d5a8a' }), role: 'Apprentice', note: 'Ought to be at his master\'s shop' });
  S.person({ at: [286.2, T.surf(286.2)], pose: 'cheer', facing: -1, costume: CO.servant(836, { garmentColor: '#3d5a8a' }), role: 'Apprentice' });
  S.person({ at: [288.4, T.surf(288.4)], pose: 'stand', facing: -1, carry: 'basket', costume: CO.woman(837, { garmentColor: '#a8483a' }), role: 'Pie-woman', note: 'Hot mutton pies' });
  /* round 4: tag stops short of the scaffold stair (294-296) */ [[289.4, 293.6, 0], [289.9, 293.2, 4], [290.5, 293.6, 9]].forEach(function (k, i) { S.walker({ route: [[k[0], T.surf(k[0])], [k[1], T.surf(k[1])]], mode: 'pingpong', speed: 2.4, offset: k[2], costume: CO.child(840 + i), role: 'Child', note: 'Playing at tag round the scaffold steps' }); });
  S.person({ at: [292.8, T.surf(292.8)], critter: 'dog', facing: 1, pose: 'stand', role: 'Dog' });
  S.walker({ route: [[270.0, T.surf(270)], [262.6, T.surf(262.6)]], mode: 'pingpong', speed: 1.6, critter: 'dog', critterOpts: { color: '#3a3028' }, role: 'Stray dog' });
  // the scaffold: a carpenter and his mate replacing a board (they will need it on 28 July)
  var sy = T.surf(299) + 1.66;
  S.person({ at: [298.4, sy], pose: 'kneel+hammer', facing: 1, prop: 'hammer', costume: CO.craft(845), name: 'Thomas Smyth', role: "The City's carpenter", note: 'Replacing a rotten board on the Tower Hill scaffold' });
  S.person({ at: [300.2, sy], pose: 'carryStand', facing: -1, carry: 'plank', costume: CO.craft(846), role: "Carpenter's mate", note: 'Holding the new board' });
  // a waggoner with two horses on the rutted road from the Bulwark Gate
  T.wagX = function (t) { return 303 + 22 * XS.smooth(XS.pingpong(t, 70)); };
  var wagF = S.frame(function (t) { var x = T.wagX(t), d = T.wagX(t + 0.3) >= x ? 1 : -1; return [x, T.surf(x), 0, 1]; }, { bbox: [298, 10, 330, 16] });
  S.mid({ z: 40, name: 'waggon', bbox: [298, 10, 330, 16] }, function (g, t) { var x = T.wagX(t), d = T.wagX(t + 0.3) >= x ? 1 : -1; K.cart(g, x - d * 2.6, T.surf(x - d * 2.6), { load: 'barrels', w: 2.6, h: 0.9, r: 0.6, facing: d, roll: x / 0.6 }); });
  S.person({ at: function (t) { var x = T.wagX(t), d = T.wagX(t + 0.3) >= x ? 1 : -1; return [x - d * 0.2, T.surf(x)]; }, critter: 'horse', critterOpts: { harness: true, color: '#6b4a30', moving: true }, pose: function (t) { var x = T.wagX(t), d = T.wagX(t + 0.3) >= x ? 1 : -1; return { pose: 'walk', u: x * 0.6, facing: d }; }, role: 'Waggon horse' });
  S.person({ at: function (t) { var x = T.wagX(t), d = T.wagX(t + 0.3) >= x ? 1 : -1; return [x + d * 0.6, T.surf(x)]; }, pose: function (t) { var x = T.wagX(t), d = T.wagX(t + 0.3) >= x ? 1 : -1, v = Math.abs(T.wagX(t + 0.3) - x); return v < 0.03 ? { pose: 'stand', facing: d } : { pose: 'walk', u: x, facing: d }; }, costume: CO.labourer(847, { hat: 'tudor' }), role: 'Waggoner', note: 'Bringing beer from the City for the garrison' });
});
