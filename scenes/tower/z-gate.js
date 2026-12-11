/* TOWER part: z-gate.js — Water Lane, the Garden (Bloody) Tower passage, its portcullis and windlass chamber, the ramp,
   the Lieutenant's lodging and garden (backdrop), the inmost-ward court and the Jewel House. Nav floors: lane, court, jhG, jhU. */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, CO = T.cos, clamp = XS.clamp;
  var GT = T.GT, IW = T.IW, WL = T.WL;

  /* ---- nav ---- */
  S.floor('lane', 46.7, 55.8, WL.y, { label: 'Water Lane' });
  S.floor('court', 80.4, 91.8, IW.y, { label: 'the inmost ward' });
  S.floor('jhG', 92.6, 99.4, 6.2, { label: 'the Jewel House strong-room', wander: false });
  S.floor('jhU', 92.6, 96.4, 9.9, { label: 'the Jewel House office', wander: false });
  S.link('lane', 55.6, 'court', 80.6, 'stairs', { via: [[56.0, 2.4], [67.0, 4.6]] });
  S.link('court', 91.6, 'jhG', 92.8, 'door');
  S.link('jhG', 96.6, 'jhU', 96.2, 'stairs', { via: [[99.6, 9.9]] });
  T.rampY = function (x) { return x < 56 ? 2.4 : x < 67 ? 2.4 + (x - 56) * 0.2 : x < 80 ? 4.6 + (x - 67) * (1.4 / 13) : 6.0; };

  /* ================= WATER LANE ================= */
  S.back({ z: -26, name: 'water lane fittings', bbox: [46.5, 2.3, 56, 5.2] }, function (g) {
    var y = WL.y;
    // mounting block, dung heap by the wall, a handcart of charcoal for the Mint, the water-carrier's tubs
    g.rect(47.0, y, 0.9, 0.4, { fill: P.caenSh, stroke: P.ink, lw: 'fine' }); g.rect(47.0, y + 0.4, 0.45, 0.4, { fill: P.caenSh, stroke: P.ink, lw: 'fine' });
    g.path(function (c) { c.moveTo(48.2, y); c.quadraticCurveTo(48.9, y + 0.75, 49.7, y); c.closePath(); }, { fill: '#6b5a3a', stroke: P.ink, lw: 'hair' }); if (g.px > 14) g.line(48.6, y + 0.3, 49.0, y + 0.42, { stroke: '#c9b48a', lw: 'hair' });
    K.cart(g, 53.0, y, { load: 'coal', w: 1.6, h: 0.5, r: 0.42, facing: -1 });
    K.bucket(g, 54.6, y, { color: P.oak }); K.bucket(g, 55.0, y, { color: P.oak });
  });
  /* wild ravens and a red kite picking at the dung heap; they flap up when the prisoner passes (A1) or a gun fires */
  S.mid({ z: 40, name: 'lane birds', bbox: [46, 2.3, 58, 12], minPx: 6 }, function (g, t) {
    var a1 = S.actionRunning('prisoner') ? S.actionTime('prisoner') : -1, sa = S.actionRunning('salute') ? S.actionTime('salute') : -1, up = (a1 > 62 && a1 < 80) || (sa > 6 && sa < 34);
    [[48.5, 0], [49.3, 1.7], [49.9, 3.1]].forEach(function (b, i) {
      var x = b[0], y = WL.y + 0.62 - Math.abs(x - 48.95) * 0.6, k = i === 2;
      if (up) { var f = XS.loop(t + b[1], 7); K.bird(g, x + Math.sin(f * TAU) * 2, y + 2 + f * 5, k ? 1.4 : 0.9, { facing: i ? 1 : -1, phase: t * 3 + i, color: k ? '#8a3a22' : '#1f1f28' }); return; }
      var peck = Math.sin(t * 2.2 + b[1] * 3) > 0.6 ? 0.08 : 0, s = k ? 1.25 : 1, d = i % 2 ? 1 : -1;
      g.ellipse(x, y + 0.2 * s, 0.22 * s, 0.11 * s, { fill: k ? '#8a3a22' : '#1f1f28', stroke: P.ink, lw: 'hair' }, d * 0.3);
      g.circle(x + d * 0.2 * s, y + 0.3 * s - peck, 0.07 * s, k ? '#b8a080' : '#1f1f28'); g.poly([x + d * 0.26 * s, y + 0.3 * s - peck, x + d * 0.36 * s, y + 0.26 * s - peck, x + d * 0.26 * s, y + 0.27 * s - peck], k ? '#d8b24a' : '#3a3a40');
      g.poly([x - d * 0.2 * s, y + 0.2 * s, x - d * 0.42 * s, y + 0.12 * s, x - d * (k ? 0.42 : 0.38) * s, y + 0.22 * s], k ? '#8a3a22' : '#1f1f28');
      g.line(x, y + 0.1, x + 0.03, y, { stroke: P.ink, lw: 'hair' });
    });
  });
  /* round 3: in the cut-away bay of the Lieutenant's lodging (first floor, y 9.3) */
  S.person({ at: [72.85, 9.3], pose: 'sit+write', facing: 1, scale: 0.92, z: 4, costume: CO.courtier(565, { garmentColor: '#2a2a34', hat: 'tudor', hatColor: '#1e1e26' }), role: 'A gentleman prisoner (unnamed)', note: 'Lodged under the Lieutenant\'s eye rather than in a tower: writing to the council' });
  S.person({ at: [71.95, 9.3], pose: 'guard', facing: 1, scale: 0.92, z: 4, costume: CO.warder(566), role: 'Warder at the chamber door' });
  S.person({ at: [74.05, 9.3], pose: 'reach', facing: 1, scale: 0.9, z: 4, costume: CO.woman(567, { garmentColor: '#5a1f2a' }), role: "The Lieutenant's wife", note: 'Seeing that the prisoner\'s fire is made up: the Lieutenant\'s household fed and housed his charges' });
  var ly = WL.y;
  T.nightOff = function () { return S.state.dusk > 0.55; };   // day trades go home while the gates are locked
  S.person({ hidden: function () { return T.nightOff(); }, at: [49.4, ly], critter: 'horse', critterOpts: { color: '#6b4a30', saddle: true }, facing: -1, pose: 'stand', role: 'Saddle horse', note: 'Tethered by the wall while its rider is inside' });
  /* round 3: the second saddle horse is gone: the charcoal handcart's shafts rested through it */
  var frozen = function (t) { var a = S.actionRunning('prisoner') ? S.actionTime('prisoner') : -1; return a > 60 && a < 82; };
  S.person({ hidden: function () { return T.nightOff(); }, at: [53.9, ly], pose: function (t) { return frozen(t) ? { pose: 'stand', facing: -1 } : { pose: 'shovel', facing: 1 }; }, prop: 'shovel', costume: CO.labourer(500), name: 'Jenkin Colyer', role: 'Charcoal carter', note: function (t) { return frozen(t) ? 'Stopped dead, watching the prisoner go by' : 'Shovelling charcoal into sacks for the Mint furnaces'; } });
  S.walker({ hidden: function () { return T.nightOff(); }, route: [[46.8, ly], [55.4, ly]], mode: 'pingpong', speed: 0.8, carry: 'pail', costume: CO.labourer(501, { hat: 'coif' }), role: 'Water-carrier', note: 'Two tubs on a yoke, from the conduit to the Lieutenant\'s kitchen', stops: [{ i: 1, dur: 8, pose: 'stand', note: 'Resting the yoke' }] });
  S.person({ hidden: function () { return T.nightOff(); }, at: [54.75, ly], pose: function (t) { return frozen(t) ? 'stand' : 'talk'; }, facing: 1, carry: 'jug', costume: CO.woman(502, { garmentColor: '#a8483a' }), name: 'Joan Tapster', role: 'Ale-wife', note: 'Selling a pot of ale to the gate guard: a halfpenny (approx)' });
  [[55.6, 1, 'Tower warder', 'On guard at the Garden Tower gate'], [56.9, -1, 'Tower warder', 'On guard at the Garden Tower gate'], [52.4, 1, 'Tower warder', 'Walking the lane'], [47.0, 1, 'Tower warder', 'Watching who comes in from the Byward Tower']].forEach(function (w, i) {
    S.person({ at: [w[0], T.rampY(w[0])], pose: i === 0 ? function () { var n = S.actionRunning('night') ? S.actionTime('night') : -1; return n >= T.N.chal[0] - 0.8 && n < T.N.chal[1] ? { pose: 'fight', facing: -1, note: 'Halberd levelled: challenging the lantern party before the keys may pass' } : { pose: 'guard', facing: w[1] }; } : i === 1 ? 'drink' : 'guard', facing: w[1], costume: CO.warder(510 + i), role: w[2], note: w[3] });
  });
  S.wander({ n: 3, floors: ['lane', 'court'], costume: function (i) { return i < 3 ? CO.servant(520 + i) : CO.mint(523 + i); }, role: function (i) { return i < 3 ? 'Servant' : 'Mint labourer'; }, seed: 52, notes: ['Taking a message to the Lieutenant', 'On the way to the Mint', 'Carrying bread up from the bakehouse'], roam: 0.7 });

  /* ================= GARDEN TOWER: portcullis, ropes, sheaves, windlass ================= */
  S.mid({ z: 35, name: 'garden portcullis', bbox: [56.8, 2.0, 59.8, 16.4] }, function (g, t) {
    var y0 = T.pcY(), h = GT.pcH, x0 = 57.1, w = 0.14, i, st = S.state;
    // the grille spans the passage across our line of sight, so on the cut it is edge-on; its west half, beyond the plane,
    // is shown with a shallow oblique depth cue (x +0.5, y +0.3 per metre of depth) so the lattice reads
    var KX = 0.5, KY = 0.3, D = 1.6, nb = 6, nr = 7, c = g.ctx;
    if (g.px > 4) {
      g.poly([x0 + w, y0, x0 + w + D * KX, y0 + D * KY, x0 + w + D * KX, y0 + h + D * KY, x0 + w, y0 + h], { fill: '#2b2420', alpha: 0.1 });
      c.beginPath(); for (i = 1; i <= nb; i++) { var d = D * i / nb, xx = x0 + w + d * KX, yy = y0 + d * KY; c.moveTo(xx, yy - 0.18); c.lineTo(xx, yy + h); }
      g.paint({ stroke: '#5a4026', lwWorld: 0.1, minLw: 1.2 });
      c.beginPath(); for (i = 0; i < nr; i++) { var ry = y0 + 0.25 + i * (h - 0.45) / (nr - 1); c.moveTo(x0 + w, ry); c.lineTo(x0 + w + D * KX, ry + D * KY); }
      g.paint({ stroke: '#6b4a30', lwWorld: 0.09, minLw: 1.1 });
      if (g.px > 12) { for (i = 1; i <= nb; i++) { var d2 = D * i / nb, x2 = x0 + w + d2 * KX, y2 = y0 + d2 * KY; g.poly([x2 - 0.05, y2, x2 + 0.05, y2, x2, y2 - 0.22], { fill: P.iron, stroke: P.ink, lw: 'hair' }); }
        c.beginPath(); for (i = 1; i <= nb; i++) for (var j = 0; j < nr; j++) { var d3 = D * i / nb; c.moveTo(x0 + w + d3 * KX + 0.03, y0 + 0.25 + j * (h - 0.45) / (nr - 1) + d3 * KY); c.arc(x0 + w + d3 * KX, y0 + 0.25 + j * (h - 0.45) / (nr - 1) + d3 * KY, 0.03, 0, TAU); }
        g.paint({ fill: '#2a2e35' }); }   // iron nails at every crossing
    }
    // the near stile in the groove (cut): oak with iron ticks, iron-shod foot
    g.rect(x0, y0, w, h, { fill: '#5a4026', stroke: P.ink, lw: 'fine' });
    if (g.px > 10) { for (i = 0; i < 8; i++) g.line(x0 - 0.02, y0 + 0.3 + i * (h - 0.4) / 7, x0 + w + 0.02, y0 + 0.3 + i * (h - 0.4) / 7, { stroke: P.iron, lw: 'fine' }); g.poly([x0, y0, x0 + w / 2, y0 - 0.22, x0 + w, y0], { fill: P.iron, stroke: P.ink, lw: 'hair' }); }
    // ropes from the top rail over two oak sheaves (0.4 m) on a beam at 15.6, then down to the windlass barrel at (58.6, 10.9)
    var top = y0 + h, sx = 57.45, sy = GT.sheaveY, bx = GT.wx, by = GT.wy, ang = st.pc * 4.7 * TAU;
    g.rect(57.0, sy + 0.2, 2.4, 0.3, { fill: P.oak, stroke: P.ink, lw: 'fine' });
    K.pulley(g, sx, sy, 0.2, -ang * 0.75, { color: P.oak }); K.pulley(g, 58.45, sy, 0.2, ang * 0.75, { color: P.oak });
    g.line(x0 + w / 2, top, sx - 0.2, sy, { stroke: '#b89a6a', lw: 'fine' }); g.line(sx, sy + 0.2, 58.45, sy + 0.2, { stroke: '#b89a6a', lw: 'fine' }); g.line(58.65, sy, bx + 0.15, by + 0.1, { stroke: '#b89a6a', lw: 'fine' });
    // windlass frame and barrel; the wraps of rope build up as the grille rises
    g.rect(57.8, 9.8, 0.2, 1.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(59.2, 9.8, 0.2, 1.5, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(57.7, 11.2, 1.8, 0.16, { fill: P.oak, stroke: P.ink, lw: 'fine' });
    var rr = 0.15 + 0.02 * st.pc * 4.7; K.winch(g, bx, by, rr, ang, { color: '#c9ab78' });
    for (i = 0; i < 4; i++) { var q = ang + i * PI / 2; g.line(bx + Math.cos(q) * rr, by + Math.sin(q) * rr, bx + Math.cos(q) * 0.9, by + Math.sin(q) * 0.9, { stroke: '#a88a5a', lwWorld: 0.05, minLw: 1 }); }
    // lantern on its hook in the passage: swings in the draught of a passing party or a dropped grille
    var sw = 0.08 * Math.sin(t * 1.3) + (st.pc < 0.98 && st.pc > 0.02 ? 0.15 * Math.sin(t * 4) : 0); g.push(); g.translate(60.2, 6.6); g.rotate(sw); g.line(0, 0, 0, -0.45, { stroke: P.iron, lw: 'fine' }); K.lamp(g, 0, -0.6, { type: 'lantern', on: true, size: 0.28, pool: T.lit() ? 2.5 : 0 }); g.pop();
    if (g.px > 20) g.poly([59.6, 7.2, 60.8, 7.2, 60.4, 6.75, 60.0, 6.75], { fill: '#1c2536', alpha: 0.2 });   // soot fan above the lantern
  });
  /* portcullis room: bed with curtains, table with books, chamber pot, brazier */
  S.back({ z: -30, name: 'garden tower chamber furniture', bbox: [57.2, 9.7, 65.7, 13.4] }, function (g) {
    var f = GT.chY;
    K.bed(g, 63.0, f, 2.2, { blanket: '#4f6a3a' }); g.rect(62.95, f, 0.1, 2.6, P.oakDk); g.rect(65.1, f, 0.1, 2.6, P.oakDk); g.rect(62.9, f + 2.5, 2.35, 0.25, { fill: '#4f6a3a', stroke: P.ink, lw: 'hair' }); g.rect(63.05, f + 0.6, 0.5, 1.9, { fill: '#5f7a4a', alpha: 0.9 });
    K.table(g, 59.6, f, 1.6, { items: 'papers' }); if (g.px > 14) { g.rect(60.6, f + 0.78, 0.3, 0.12, '#7a1f2e'); g.rect(60.65, f + 0.9, 0.25, 0.1, '#2f4f6a'); }
    K.chair(g, 60.0, f, { type: 'wood', facing: 1 });
    if (g.px > 12) { g.ellipse(62.6, f + 0.1, 0.14, 0.1, { fill: '#a88a5a', stroke: P.ink, lw: 'hair' }); }
    g.rect(61.85, f, 0.6, 0.35, { fill: P.iron, stroke: P.ink, lw: 'fine' }); g.rect(61.9, f + 0.35, 0.5, 0.12, { fill: '#c0502a', stroke: P.ink, lw: 'hair' });   // brazier on the hearth
  });
  var cf = GT.chY;
  S.person({ at: [60.0, cf], pose: 'sit+write', facing: 1, costume: CO.courtier(530, { garmentColor: '#2c2a36', cape: null }), role: 'Gentleman prisoner (unnamed)', note: 'Writing a letter he hopes will reach the king. Who was held in this room on 10 June 1540 is not recorded' });
  S.person({ at: [61.4, cf], pose: 'listen', facing: -1, costume: CO.servant(531), role: "The prisoner's servant", note: 'Allowed to wait on his master, at his master\'s cost' });
  S.person({ at: [58.9, cf], pose: function () { var st = S.state; return { pose: st.pc > 0.02 && st.pc < 0.98 ? 'turn' : 'stand', facing: -1 }; }, costume: CO.warder(532), role: 'Warder at the windlass', note: function () { var st = S.state; return st.pc < 0.98 && st.pc > 0.02 ? 'Working the portcullis windlass: six turns of the handspikes to a metre' : 'Standing by the windlass; the grille is up'; } });
  S.person({ at: [63.6, cf], pose: 'stand', facing: -1, prop: 'lantern', costume: CO.gaoler(533), name: 'Hamond the gaoler', role: 'Gaoler', note: 'A ring of keys at his belt: he locks the door at the evening bell' });
  /* the watch on the stone bench, a messenger boy running up the ramp */
  S.person({ at: [59.6, T.rampY(59.6) + 0.05], pose: 'sit', facing: 1, costume: CO.warder(534), role: 'Tower warder', note: 'On the watch bench in the gate passage' });
  S.person({ at: [60.6, T.rampY(60.6) + 0.07], pose: 'sit+talk', facing: -1, costume: CO.warder(535), role: 'Tower warder', note: 'Telling his mate what he heard at the wharf' });
  S.walker({ route: [[50, ly], [56, 2.4], [67, 4.6], [79, 5.9]], mode: 'restart', gap: 30, speed: 2.8, costume: CO.child(536, { hat: 'tudor' }), role: 'Messenger boy', note: 'Running up to the Lieutenant with word from the wharf' });

  /* ================= THE RAMP, the Lieutenant's garden and the new lodging ================= */
  S.back({ z: -50, name: 'lodging shavings + ladder', bbox: [76, 5.8, 80.2, 7] }, function (g) { g.path(function (c) { c.moveTo(76.4, 6.0); c.quadraticCurveTo(77.4, 6.5, 78.6, 6.0); c.closePath(); }, { fill: '#e6cf9a', stroke: P.ink, lw: 'hair' }); });
  [[77.0, 12.3, 'hammer', 1, 'Carpenter', 'Pinning a gable brace with oak trenails'], [79.2, 12.3, 'reach', -1, 'Carpenter', 'Fitting a window mullion'], [78.0, 15.0, 'hammer', 1, 'Tiler', 'Hanging peg-tiles on the north gable']].forEach(function (w, i) {
    S.person({ hidden: function () { return T.nightOff(); }, at: [w[0], w[1]], z: 4, scale: 0.92, pose: w[2], facing: w[3], costume: CO.craft(540 + i), role: w[4], note: w[5] });
  });
  S.walker({ hidden: function () { return T.nightOff(); }, route: [[77.25, 6.0], [77.25, 12.3]], mode: 'pingpong', speed: 0.5, z: 4, scale: 0.92, costume: CO.craft(543), carry: 'plank', role: 'Carpenter', note: 'Carrying a stud up the ladder', stops: [{ i: 0, dur: 10, pose: 'stand' }, { i: 1, dur: 8, pose: 'reach' }] });
  S.person({ at: [72.2, T.rampY(72.2)], pose: 'talk', facing: 1, costume: CO.lady(544, { garmentColor: '#3a2a4a' }), name: 'Lady Walsingham', role: "The Lieutenant's wife", note: 'Come out of the garden door to see what the stir is' });
  S.person({ at: [73.5, T.rampY(73.5)], pose: 'listen', facing: -1, costume: CO.woman(545, { garmentColor: '#3f5f8a' }), role: 'Her maid', carry: 'basket', note: 'Basket of strawberries from the garden' });
  S.person({ at: [70.2, T.rampY(70.2)], pose: 'dig', facing: 1, costume: CO.labourer(546), role: 'Gardener', note: 'Weeding the cobbles by the garden wall' });
  S.walker({ route: [[68.5, T.rampY(68.5)], [75.5, T.rampY(75.5)]], mode: 'pingpong', speed: 2.6, costume: CO.child(547), role: 'Child', note: 'Chasing the spaniel' });
  S.walker({ route: [[69.2, T.rampY(69.2)], [76.5, T.rampY(76.5)]], mode: 'pingpong', speed: 2.6, offset: 1.5, critter: 'dog', critterOpts: { color: '#8a5a3a' }, name: 'Flete', role: "The Lieutenant's spaniel", note: 'Being chased' });
  S.person({ at: [74.8, T.rampY(74.8)], pose: 'wave', facing: -1, costume: CO.child(548), role: 'Child', note: 'Calling the dog back' });

  /* ================= INMOST WARD COURT ================= */
  S.back({ z: -30, name: 'court fittings', bbox: [80, 5.9, 92, 8.4] }, function (g) {
    var y = IW.y;
    g.rect(83.6, y, 0.4, 1.2, { fill: P.caen, stroke: P.ink, lw: 'fine' }); g.rect(83.4, y + 1.2, 0.8, 0.1, { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); g.poly([83.8, y + 1.3, 84.1, y + 1.55, 84.1, y + 1.3], { fill: P.bronze, stroke: P.ink, lw: 'hair' });   // sundial pillar
    g.rect(89.0, y, 1.8, 0.6, { fill: P.caenSh, stroke: P.ink, lw: 'fine' }); g.rect(89.1, y + 0.45, 1.6, 0.1, P.moatHi);   // horse trough
  });
  var cy = IW.y;
  S.person({ at: [85.4, cy], critter: 'horse', critterOpts: { color: '#3a2a22', saddle: true }, facing: 1, pose: 'stand', role: "A courtier's horse" });
  S.person({ at: [87.6, cy], critter: 'horse', critterOpts: { color: '#8a6a44', saddle: true }, facing: 1, pose: 'stand', role: "A courtier's horse" });
  S.person({ at: [84.3, cy], pose: 'stand', facing: 1, costume: CO.servant(550), role: 'Groom', note: 'Holding the horses' });
  S.person({ at: [88.7, cy], pose: 'lean', facing: -1, costume: CO.servant(551), role: 'Groom', note: 'Letting the horse drink' });
  [[81.2, 1, 'talk'], [82.2, -1, 'listen'], [82.9, -1, 'point']].forEach(function (c, i) { S.person({ at: [c[0], cy], pose: c[2], facing: c[1], costume: CO.courtier(552 + i), role: 'Courtier', note: ['They say Norfolk tore the Garter from his neck with his own hands', 'Lord Cromwell? At the council table? Impossible', 'Look: the barge is in under St Thomas\'s'][i] }); });
  S.person({ at: [80.6, cy], pose: 'stand', facing: 1, costume: CO.servant(555, { child: true, build: 0.72, hat: 'tudor', garmentColor: '#7a1f2e' }), role: 'Page', note: 'Waiting on his master the courtier' });
  S.person({ at: [90.4, cy + 0.0], pose: 'guard', facing: -1, scale: 0.9, z: 4, costume: CO.warder(556), role: 'Warder at Coldharbour', note: 'On the gate into the old palace' });
  S.person({ at: [91.3, cy], pose: 'guard', facing: -1, scale: 0.9, z: 4, costume: CO.warder(557), role: 'Warder at Coldharbour' });
  S.walker({ route: [[89.5, 16.5], [90.6, 16.5]], mode: 'pingpong', speed: 0.3, scale: 0.85, z: 3, prop: 'halberd', costume: CO.soldier(558), role: 'Sentry on the Coldharbour Gate', note: 'Pacing the leads over the gate passage', stops: [{ i: 0, dur: 9, pose: 'lookout', facing: -1 }, { i: 1, dur: 9, pose: 'guard', facing: 1 }] });
  S.person({ at: [92.3, cy], pose: 'lean', facing: -1, carry: 'sack', scale: 0.92, z: 4, costume: CO.labourer(559, { hat: 'tudor', hatColor: '#5a4a32' }), role: 'Carter', note: 'Waiting to be let through with faggots for the palace kitchen fires' });

  /* ================= THE JEWEL HOUSE ================= */
  S.back({ z: -30, name: 'jewel house contents', bbox: [92.4, 6.1, 100, 13.6] }, function (g) {
    var f0 = 6.2, f1 = 9.9, i;
    // strong-room: iron-plated door with three locks, iron-bound chests ("standards") on trestles, a balance, the ledger desk
    g.rect(92.0, f0, 0.45, 2.0, { fill: '#4a4e56', stroke: P.ink, lw: 'fine' }); if (g.px > 12) { for (i = 0; i < 4; i++) g.line(92.0, f0 + 0.3 + i * 0.45, 92.45, f0 + 0.3 + i * 0.45, { stroke: '#2c3036', lw: 'hair' }); [0.7, 1.0, 1.3].forEach(function (y) { g.rect(92.3, f0 + y, 0.1, 0.12, '#d8b24a'); }); }
    [[93.0, 1.3], [94.5, 1.1]].forEach(function (c) { g.rect(c[0], f0, 0.1, 0.35, P.oakDk); g.rect(c[0] + c[1] - 0.1, f0, 0.1, 0.35, P.oakDk); K.crate(g, c[0], f0 + 0.35, c[1], 0.62, { color: '#5a3a24' }); if (g.px > 12) { g.rect(c[0], f0 + 0.5, c[1], 0.06, P.iron); g.rect(c[0], f0 + 0.8, c[1], 0.06, P.iron); } });
    g.line(97.4, f0, 97.4, f0 + 1.5, { stroke: P.oak, lw: 'fine' }); g.line(96.9, f0 + 1.45, 97.9, f0 + 1.45, { stroke: P.bronze, lw: 'fine' }); g.arc(96.9, f0 + 1.1, 0.18, PI, TAU, { stroke: P.bronze, lw: 'fine' }); g.arc(97.9, f0 + 1.1, 0.18, PI, TAU, { stroke: P.bronze, lw: 'fine' });
    g.line(96.9, f0 + 1.45, 96.9, f0 + 1.1, { stroke: P.bronze, lw: 'hair' }); g.line(97.9, f0 + 1.45, 97.9, f0 + 1.1, { stroke: P.bronze, lw: 'hair' }); g.rect(97.0, f0, 0.8, 0.5, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    // office above: press cupboards, the table laid with plate being checked against the inventory
    K.shelf(g, 92.6, f1, 1.1, 2.4, { rows: 4, goods: 'files', color: P.oakDk });
    K.table(g, 93.9, f1, 2.2, { cloth: '#2c4a3a' });
    if (g.px > 8) { var gold = '#d8b24a', st = { stroke: P.ink, lw: 'hair' };
      g.poly([94.1, f1 + 0.78, 94.4, f1 + 0.78, 94.33, f1 + 1.0, 94.2, f1 + 1.0], Object.assign({ fill: gold }, st)); g.ellipse(94.26, f1 + 1.12, 0.14, 0.14, Object.assign({ fill: gold }, st)); g.rect(94.2, f1 + 1.24, 0.12, 0.1, gold);            // standing cup
      g.poly([94.7, f1 + 0.78, 95.15, f1 + 0.78, 95.05, f1 + 1.25, 94.8, f1 + 1.25], Object.assign({ fill: gold }, st)); g.circle(94.93, f1 + 1.32, 0.09, Object.assign({ fill: gold }, st));   // great salt
      g.ellipse(95.6, f1 + 0.8, 0.3, 0.04, Object.assign({ fill: '#e8e4dc' }, st)); g.poly([95.5, f1 + 0.82, 95.7, f1 + 0.82, 95.75, f1 + 1.2, 95.45, f1 + 1.2], Object.assign({ fill: '#e8e4dc' }, st));   // ewer and basin
      if (g.px > 20) g.polyline([[95.9, f1 + 0.8], [96.0, f1 + 0.76], [96.05, f1 + 0.8]], { stroke: gold, lw: 'fine' }); }
  });
  S.person({ at: [96.2, 9.9], pose: 'write', facing: -1, costume: CO.clerk(560), name: 'Richard Roke', role: 'Jewel House clerk', note: 'Checking the plate against the indented inventory. The Master of the Jewel House since 1532 has been Cromwell himself' });
  S.person({ at: [93.6, 9.9], pose: 'inspect', facing: 1, costume: CO.servant(561, { garmentColor: '#22242e' }), role: 'Yeoman of the Jewel House', note: 'Lifting each piece so the clerk can read its weight mark' });
  S.person({ at: [96.4, 6.2], pose: 'inspect', facing: 1, costume: CO.craft(562, { garment: 'robe', garmentColor: '#4a3a2a' }), role: 'Goldsmith', note: 'Rubbing a chain on his touchstone to test the gold' });
  S.person({ at: [91.6, IW.y], pose: 'guard', facing: -1, costume: CO.soldier(563), role: 'Guard at the Jewel House door' });
});
