/* TOWER part: z-keep.js — the White Tower's contents, mechanisms and people: sub-crypt cellar, the well and its windlass,
   Ordnance stores, the Armoury in the crypt, St John's Chapel as the Chancery record store, the tent store, the leads,
   the great vice (stair) traffic, flag and vanes. Stories S3 (water), S4 (arrow chest), S10 (lead), S12 (rolls), S13 (watch). */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, CO = T.cos, clamp = XS.clamp, W = T.WT;
  var VL = W.vx0 + 0.25;

  /* ---- nav (wanderers stay on their own floors; the stair is used by the stories) ---- */
  S.floor('kB', 116.0, 127.6, W.fB, { label: 'the basement' });
  S.floor('k1', 116.0, 128.2, W.f1, { label: 'the Ordnance store' });
  S.floor('k2', 116.0, 128.8, W.f2, { label: 'the upper chamber' });
  S.floor('chap', 106.5, 110.4, W.f2, { label: "St John's Chapel", wander: false });

  /* ================= SUB-CRYPT: the cellar ================= */
  S.back({ z: -30, name: 'sub-crypt casks', bbox: [104.6, 5.2, 113.2, 9.6] }, function (g) {
    var f = W.fB, i;
    g.rect(105.0, f, 7.8, 0.22, { fill: P.oakDk, stroke: P.ink, lw: 'hair' });                         // stillage
    for (i = 0; i < 9; i++) K.barrel(g, 105.1 + i * 0.84, f + 0.22, 0.95, { lying: true, color: '#7a5a3c' });
    for (i = 0; i < 8; i++) K.barrel(g, 105.5 + i * 0.84, f + 1.0, 0.95, { lying: true, color: '#6b4e34' });
    if (g.px > 12) for (i = 0; i < 9; i++) { g.circle(105.55 + i * 0.84, f + 0.62, 0.04, '#2a2018'); if (g.px > 30) g.text(['MALM', 'RHEN', 'BERE', 'GASC', 'SALT', 'PICH', 'BERE', 'RHEN', 'GASC'][i], 105.55 + i * 0.84, f + 0.42, { size: 0.07, align: 'center', fill: '#f0ede0', minPx: 4 }); }
    // bundles of iron bar, salt-fish barrels upright
    for (i = 0; i < 6; i++) g.rect(110.6 + i * 0.05, f + 1.9 + (i % 2) * 0.04, 2.0, 0.04, P.iron);
    K.barrel(g, 111.6, f, 0.8, { color: '#5a4630' }); K.barrel(g, 112.3, f, 0.8, { color: '#5a4630' });
    K.lamp(g, 108.9, 8.9, { type: 'lantern', on: true, size: 0.26, drop: 0.5 });
    if (g.px > 25) K.rat(g, 104.9, f, { facing: 1, color: '#6d6a60' });
  });
  S.walker({ route: [[105.2, W.fB], [109.8, W.fB]], mode: 'pingpong', speed: 0.5, gait: 'push', costume: CO.labourer(600), role: 'Porter', note: 'Rolling a cask of Rhenish to the stair', carry: 'barrel', stops: [{ i: 0, dur: 6, pose: 'stand' }, { i: 1, dur: 6, pose: 'haul' }] });
  S.person({ at: [110.6, W.fB], pose: 'inspect', facing: -1, prop: 'lantern', costume: CO.servant(601), role: 'Cellarman', note: 'Checking the bungs: wine for the Lieutenant\'s table and beer for the garrison' });

  /* ================= EAST BASEMENT: the well, Ordnance arms, the shrouded rack ================= */
  S.back({ z: -30, name: 'basement stores', bbox: [115.6, 5.2, 128, 10] }, function (g) {
    var f = W.fB, i;
    // well kerb (0.6 m) and lead-lined trough
    g.rect(120.0, f, 2.0, 0.6, { fill: P.caen, stroke: P.ink, lw: 'fine' }); if (g.px > 10) K.ashlar(g, 120.0, f, 2.0, 0.6, { color: P.caen, course: 0.3, len: 0.5 });
    g.rect(122.4, f, 1.3, 0.55, { fill: P.lead, stroke: P.ink, lw: 'fine' }); g.rect(122.5, f + 0.42, 1.1, 0.08, P.moatHi);
    // racks of bills and pikes along the wall, sheaves of arrows in barrels, yew bow-staves, arrow chests
    for (i = 0; i < 14; i++) g.line(116.2 + i * 0.2, f + 0.05, 116.3 + i * 0.2, f + 3.6, { stroke: '#b89a6a', lw: 'fine' });
    g.rect(116.0, f + 2.6, 3.0, 0.1, { fill: P.oak, stroke: P.ink, lw: 'hair' }); for (i = 0; i < 14; i++) g.poly([116.25 + i * 0.2, f + 3.6, 116.35 + i * 0.2, f + 3.6, 116.31 + i * 0.2, f + 3.95], P.iron);
    for (i = 0; i < 3; i++) { K.barrel(g, 123.9 + i * 0.75, f, 0.8, { color: P.oak }); if (g.px > 10) for (var k = 0; k < 7; k++) g.line(124.1 + i * 0.75 + k * 0.06, f + 0.8, 124.1 + i * 0.75 + k * 0.06 + (k - 3) * 0.02, f + 1.5, { stroke: '#d9cfb2', lw: 'hair' }); }
    for (i = 0; i < 4; i++) g.rect(118.5 + i * 0.05, f + 0.8 + i * 0.1, 0.06, 0.06, '#a8743a');
    g.rect(118.0, f + 0.74, 1.8, 0.24, { fill: '#a8743a', stroke: P.ink, lw: 'hair' });
    K.crate(g, 124.0, f + 0.8, 1.0, 0.45, { color: '#5a3a24' });
    // the rack, shrouded under canvas and unused (tradition puts it in this basement; position unverified)
    // round 3: a long low frame (about 2 m) with a roller at each end and a lever-spoke windlass poking out of the dust sheet
    g.rect(126.05, f, 0.12, 0.75, { fill: P.oakDk, stroke: P.ink, lw: 'hair' }); g.rect(127.85, f, 0.12, 0.75, { fill: P.oakDk, stroke: P.ink, lw: 'hair' });
    g.path(function (c) { c.moveTo(125.9, f + 0.2); c.lineTo(125.95, f + 0.82); c.quadraticCurveTo(126.55, f + 1.02, 127.25, f + 0.9); c.quadraticCurveTo(127.4, f + 1.0, 128.0, f + 0.84); c.lineTo(128.1, f + 0.15); c.quadraticCurveTo(127.6, f + 0.3, 127.2, f + 0.12); c.quadraticCurveTo(126.95, f + 0.32, 125.9, f + 0.2); c.closePath(); }, { fill: '#cfc4a4', stroke: P.ink, lw: 'fine' });
    g.circle(126.17, f + 0.78, 0.13, { fill: '#7a5a3a', stroke: P.ink, lw: 'hair' }); g.circle(127.95, f + 0.76, 0.13, { fill: '#7a5a3a', stroke: P.ink, lw: 'hair' });   // roller ends
    for (var sp = 0; sp < 4; sp++) { var an = sp * Math.PI / 2 + 0.4; g.line(127.95, f + 0.76, 127.95 + Math.cos(an) * 0.42, f + 0.76 + Math.sin(an) * 0.42, { stroke: P.oak, lwWorld: 0.05, minLw: 1 }); }   // windlass spokes
    if (g.px > 14) { g.line(126.45, f + 0.85, 127.45, f + 0.3, { stroke: '#a89c7c', lw: 'hair' }); g.line(127.45, f + 0.9, 127.5, f + 0.2, { stroke: '#a89c7c', lw: 'hair' }); g.line(126.35, f + 0.45, 127.8, f + 0.5, { stroke: '#a89c7c', lw: 'hair', dash: [2, 2] }); }
  });
  /* the well windlass and bucket (S3): roller 0.25 m, crank 0.4 m throw; bucket up 12 s, tip 6 s, down 6 s */
  T.wellC = function (t) { return XS.loop(t, 90) * 90; };
  T.bucketY = function (t) { var c = T.wellC(t), lo = W.wellW - 0.25, hi = 6.3; if (c < 12) return XS.lerp(lo, hi, c / 12); if (c < 18) return hi; if (c < 24) return XS.lerp(hi, lo, (c - 18) / 6); return lo; };
  S.mid({ z: 30, name: 'well windlass', bbox: [119.4, -7.2, 122.6, 8.0] }, function (g, t) {
    var f = W.fB, rx = 121.0, ry = 7.0, by = T.bucketY(t), c = T.wellC(t), ang = -(by - (W.wellW - 0.25)) / 0.125;
    g.rect(120.1, f + 0.6, 0.18, 1.7, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(121.72, f + 0.6, 0.18, 1.7, { fill: P.oak, stroke: P.ink, lw: 'fine' });
    // round 3: the water in the shaft (level about 9.7 m down), with rings when the bucket lands or fills
    g.rect(120.28, W.wellBot, 1.44, W.wellW - W.wellBot, { fill: '#4f6a78', alpha: 0.9 }); g.line(120.28, W.wellW, 121.72, W.wellW, { stroke: '#a9c4d0', lw: 'fine' });
    if (c >= 24 || c < 1.5) { var rk = XS.loop(t, 1.6); g.ellipse(rx, W.wellW, 0.2 + rk * 0.5, 0.04, { stroke: '#cfe0e8', lw: 'hair', alpha: 1 - rk }); }
    if (c >= 24 && c < 25.2) { for (var sp2 = 0; sp2 < 5; sp2++) { var su = (c - 24) / 1.2; g.circle(rx - 0.3 + sp2 * 0.15, W.wellW + Math.sin(su * PI) * (0.2 + (sp2 % 2) * 0.15), 0.03, '#cfe0e8'); } }
    // head-frame: cross-beam on the two posts, the drum on iron gudgeons, a coil of rope on it
    g.rect(120.0, f + 2.3, 2.0, 0.16, { fill: P.oak, stroke: P.ink, lw: 'fine' });
    var rr = 0.18 + 0.06 * clamp((by - W.wellW) / 10.8, 0, 1);
    g.rect(120.28, ry - 0.06, 1.44, 0.12, { fill: '#9a7a4a', stroke: P.ink, lw: 'hair' });
    K.winch(g, rx, ry, rr, ang, { color: '#c9ab78' });
    if (g.px > 20) for (var cl = 0; cl < 5; cl++) g.line(rx - 0.35 + cl * 0.14, ry - rr, rx - 0.3 + cl * 0.14, ry + rr, { stroke: '#8a6e44', lw: 'hair' });
    var ca = ang * 1, cx = 121.95 + Math.cos(ca) * 0.4, cy = ry + Math.sin(ca) * 0.4; g.line(121.72, ry, 121.98, ry, { stroke: P.iron, lwWorld: 0.07, minLw: 1 }); g.line(121.95, ry, cx, cy, { stroke: P.iron, lwWorld: 0.07, minLw: 1.2 }); g.line(cx, cy, cx + 0.22, cy, { stroke: '#6a5236', lwWorld: 0.08, minLw: 1.5 });
    g.line(rx, ry - rr, rx, by + 0.5, { stroke: '#b89a6a', lw: 'fine' });
    var tip = c >= 12 && c < 18; g.push(); g.translate(tip ? 121.7 : rx, by); if (tip) g.rotate(-0.9 * Math.sin((c - 12) / 6 * PI)); K.bucket(g, 0, 0, { color: P.oak }); g.pop();
    if (c > 12 && c < 18 && g.px > 10) g.poly([122.0, by + 0.2, 122.5, f + 0.5, 122.7, f + 0.5], { fill: '#8fb0c0', alpha: 0.6 });
    if (c < 12 && g.px > 12) for (var i = 0; i < 3; i++) { var dy = XS.loop(t + i * 0.3, 0.9) * 3; g.circle(rx + 0.1 - i * 0.08, by - dy, 0.03, '#8fb0c0'); }
  });
  S.story({ name: 'S3 water for the keep', loop: 90,
    actors: { a: { name: 'Will Shepherd', role: 'Servant of the Lieutenant', costume: CO.servant(610) }, b: { name: 'Davy Lloyd', role: 'Water-bearer', costume: CO.servant(611, { hat: 'coif' }) } },
    script: function (a) {
      a.a.at(122.4, W.fB, -1).note('Cranking the well windlass: 12 m of rope, a 40-litre bucket').pose('turn', 12).note('Tipping the bucket into the yoke tubs').pose('reach', 6).note('Letting the bucket down under the hand-brake').pose('lever', 6).note('Waiting for the yoke to come back').wait(66, 'lean');
      var up = [[128.4, W.fB], [VL, W.fB]].concat(T.viceRoute(W.fB, W.f1)).concat([[128.9, W.f1], [121.7, W.f1]]);
      var dn = up.slice().reverse();
      a.b.at(123.1, W.fB, -1).wait(18, 'stand').carry('pail').note('Carrying two tubs of water up the great stair').walkTo(up, { speed: 0.9 }).note('Gone through to the great west room').hide(20).carry(null).note('Coming back down for the next load').walkTo(dn, { speed: 1.2 }).walkTo(123.1, W.fB);
    } });
  S.person({ at: [124.6, W.fB], pose: 'write', facing: -1, costume: CO.clerk(612, { garmentColor: '#27324f' }), role: 'Storekeeper of the Ordnance', note: 'Counting sheaves of arrows against his tally: 24 arrows to a sheaf' });
  S.person({ at: [125.2, W.fB], pose: 'crouch+inspect', facing: 1, costume: CO.craft(613), name: 'Nicholas Fletcher', role: 'Fletcher', note: 'Sorting out arrows whose fletchings the moth has eaten' });

  /* ================= CRYPT: the Armoury store ================= */
  S.back({ z: -30, name: 'crypt armoury', bbox: [104, 11, 113.2, 15] }, function (g) {
    var f = W.f1, i;
    // racks of almain rivets (blackened half-armours), sallets and steel skulls on a shelf, targets, hagbuts, holy-water sprinklers
    g.rect(104.4, f + 1.9, 3.2, 0.08, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(104.4, f + 0.9, 3.2, 0.08, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    for (i = 0; i < 5; i++) { var x = 104.6 + i * 0.62, xm = x + 0.21, yb = f + 0.98;
      // an almain rivet on the shelf: breastplate with a central ridge, waist lame and short tassets; a sallet above
      g.poly([xm - 0.2, yb + 0.62, xm - 0.24, yb + 0.5, xm - 0.17, yb + 0.22, xm - 0.15, yb + 0.12, xm + 0.15, yb + 0.12, xm + 0.17, yb + 0.22, xm + 0.24, yb + 0.5, xm + 0.2, yb + 0.62, xm + 0.08, yb + 0.56, xm, yb + 0.6, xm - 0.08, yb + 0.56], { fill: '#3a3f47', stroke: P.ink, lw: 'hair' });
      g.poly([xm - 0.16, yb + 0.12, xm + 0.16, yb + 0.12, xm + 0.18, yb, xm - 0.18, yb], { fill: '#30353c', stroke: P.ink, lw: 'hair' });
      if (g.px > 30) { g.line(xm, yb + 0.15, xm, yb + 0.58, { stroke: '#8d96a1', lw: 'hair' }); g.line(xm - 0.15, yb + 0.12, xm + 0.15, yb + 0.12, { stroke: '#8d96a1', lw: 'hair' }); g.dots([xm - 0.17, yb + 0.06, xm + 0.17, yb + 0.06, xm - 0.19, yb + 0.5, xm + 0.19, yb + 0.5], 0.012, '#c9a24a'); g.lightPoly([xm - 0.2, yb + 0.6, xm - 0.22, yb + 0.5, xm - 0.15, yb + 0.25, xm - 0.08, yb + 0.25, xm - 0.08, yb + 0.55], 0.25); }
      var hx = x + 0.2, hy = f + 1.99; g.path(function (c) { c.moveTo(hx - 0.2, hy); c.quadraticCurveTo(hx - 0.18, hy + 0.24, hx, hy + 0.25); c.quadraticCurveTo(hx + 0.14, hy + 0.24, hx + 0.15, hy + 0.08); c.lineTo(hx + 0.24, hy); c.closePath(); }, { fill: '#9aa3ad', stroke: P.ink, lw: 'hair' });
      if (g.px > 30) g.rect(hx - 0.02, hy + 0.08, 0.17, 0.03, '#2a2e35'); }   // sallet with its sight slot
    for (i = 0; i < 20; i++) g.line(108.0 + i * 0.12, f + 0.05, 108.1 + i * 0.12, f + 1.5, { stroke: i % 2 ? '#6a4a30' : '#5a4026', lw: 'fine' });
    g.rect(107.9, f + 1.1, 2.5, 0.08, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    [110.9, 111.6].forEach(function (x, k) { g.circle(x, f + 0.5, 0.42, { fill: k ? '#7a5a3c' : '#5f646c', stroke: P.ink, lw: 'fine' }); g.circle(x, f + 0.5, 0.08, P.iron);   // targets: leather and steel
      if (g.px > 28) { g.circle(x, f + 0.5, 0.34, { stroke: k ? '#5a4026' : '#8d96a1', lw: 'hair' }); for (var q = 0; q < 12; q++) g.circle(x + 0.38 * Math.cos(q * PI / 6), f + 0.5 + 0.38 * Math.sin(q * PI / 6), 0.015, '#c9a24a'); } });
    if (g.px > 26) { g.text('ALMAIN RIVETS', 106.0, f + 2.42, { size: 0.09, fill: '#5a4026', minPx: 6 }); g.rect(105.4, f + 2.34, 1.2, 0.16, { stroke: '#5a4026', lw: 'hair' }); }
    for (i = 0; i < 6; i++) { var sx = 112.2 + i * 0.13; g.line(sx, f, sx + 0.05, f + 1.4, { stroke: P.oak, lw: 'fine' }); g.circle(sx + 0.05, f + 1.45, 0.07, { fill: P.iron, stroke: P.ink, lw: 'hair' }); }
    if (g.px > 14) g.rect(113.2, f + 0.05, 0.3, 0.4, { fill: P.oak, stroke: P.ink, lw: 'hair' });   // bucket in the mural cell
  });
  S.person({ at: [106.3, W.f1], pose: 'scrub', facing: 1, costume: CO.craft(620), name: 'Erasmus Kyrkener', role: 'Armourer (a real Greenwich armourer of the 1540s; his presence here is invented)', note: 'Oiling the plates of an almain rivet against rust' });
  S.person({ at: [109.6, W.f1], pose: 'carryStand', facing: -1, carry: 'box', costume: CO.child(621, { hat: 'coif' }), role: 'Armourer\'s apprentice', note: 'Bringing a box of rivets and leathers' });

  /* ================= FIRST-FLOOR EAST CHAMBER: the Ordnance store ================= */
  S.back({ z: -30, name: 'ordnance store', bbox: [115.6, 11, 128.6, 14.5] }, function (g) {
    var f = W.f1, i;
    K.table(g, 116.2, f, 3.6, {}); for (i = 0; i < 9; i++) g.path(function (c) { var x = 116.4 + i * 0.37; c.moveTo(x, f + 0.82); c.quadraticCurveTo(x + 0.14, f + 1.5, x, f + 2.6); }, { stroke: '#c9963a', lw: 'fine' });
    g.rect(120.3, f, 0.3, 1.6, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(120.0, f + 1.0, 1.0, 0.15, { fill: P.oak, stroke: P.ink, lw: 'hair' });   // bow-press
    for (i = 0; i < 3; i++) K.barrel(g, 123.0 + i * 0.75, f, 0.85, { color: P.oak });
    K.crate(g, 125.4, f, 1.1, 0.55, { color: '#6b4a30', label: g.px > 30 ? 'STRINGS' : undefined });
    K.table(g, 118.4, f + 0.0, 0.01, {}); g.rect(117.9, f, 0.1, 0.9, P.oakDk);
    K.table(g, 126.6, f, 1.4, { items: 'papers' }); if (g.px > 16) { g.rect(127.6, f + 0.8, 0.1, 0.15, '#2a2018'); g.rect(127.0, f + 0.8, 0.12, 0.1, '#b89a6a'); }
  });
  S.person({ at: [117.4, W.f1], pose: 'haul', facing: 1, costume: CO.craft(630), role: 'Bowyer', note: 'Stringing a yew bow: a war bow pulls about 45 kg (approx)' });
  S.person({ at: [120.9, W.f1], pose: 'lever', facing: -1, costume: CO.craft(631), role: 'Bowyer', note: 'Testing a bow in the press' });
  S.person({ at: [127.2, W.f1], pose: 'sit+write', facing: -1, costume: CO.clerk(632), name: 'Thomas Gonson', role: 'Clerk of the Ordnance', note: 'Writing up the indented inventory, one copy for the Office and one for the Exchequer' });
  S.person({ at: [122.4, W.f1], pose: 'stand', facing: 1, costume: CO.child(633), role: 'Boy', note: 'Sent to fetch ink' });
  /* S4 — Sheaves for the fleet: fletcher fills a chest in the basement, two porters carry it up the vice to the clerk, then out through the spine door */
  S.story({ name: 'S4 arrow chest', loop: 120,
    actors: { p1: { role: 'Ordnance porter', costume: CO.labourer(634) }, p2: { role: 'Ordnance porter', costume: CO.labourer(635) } },
    script: function (a) {
      var up = [[128.4, W.fB], [VL, W.fB]].concat(T.viceRoute(W.fB, W.f1)).concat([[128.9, W.f1], [123.6, W.f1]]);
      var up2 = up.map(function (p) { return [p[0] + 0.0, p[1]]; });
      a.p1.at(126.4, W.fB, 1).note('Waiting while the fletcher fills the chest').wait(14, 'stand').carry('crate').note('Carrying the arrow chest up the stair: it has to be tilted to get round the newel').walkTo(up, { speed: 0.7 }).note('Setting it down for the clerk to check and chalk').carry(null).pose('stand', 10).carry('crate').note('Out through the spine wall to the west door: these arrows go to the fleet at Portsmouth').walkTo(121.7, W.f1).hide(36).carry(null).walkTo([[128.9, W.f1], [VL, W.f1]].concat(T.viceRoute(W.f1, W.fB)).concat([[128.4, W.fB], [126.4, W.fB]]), { speed: 1.1 });
      a.p2.at(127.2, W.fB, 1).wait(18, 'stand').carry('crate').walkTo(up2, { speed: 0.7 }).carry(null).pose('lean', 6.4).carry('crate').walkTo(122.3, W.f1).hide(35).carry(null).walkTo([[128.9, W.f1], [VL, W.f1]].concat(T.viceRoute(W.f1, W.fB)).concat([[128.4, W.fB], [127.2, W.fB]]), { speed: 1.1 });
    } });

  /* ================= ST JOHN'S CHAPEL: Chancery records ================= */
  S.back({ z: -30, name: 'chapel records', bbox: [103.7, 17.5, 113.2, 25.6] }, function (g) {
    var f = W.f2, i;
    // iron-bound record chests in both aisles, oak presses with pigeon-holes, regnal-year labels
    [[103.8, 1.6], [111.5, 1.6]].forEach(function (a) { K.crate(g, a[0], f, a[1], 0.55, { color: '#5a3a24' }); K.crate(g, a[0] + 0.1, f + 0.55, a[1] - 0.2, 0.5, { color: '#6b4a30' }); if (g.px > 12) { g.rect(a[0], f + 0.25, a[1], 0.05, P.iron); g.rect(a[0] + 0.1, f + 0.8, a[1] - 0.2, 0.05, P.iron); } });
    [[103.85, 1.5], [111.55, 1.5]].forEach(function (a) { g.rect(a[0], f + 1.05, a[1], 1.9, { fill: P.oakDk, stroke: P.ink, lw: 'fine' }); if (g.px > 9) for (var r = 0; r < 4; r++) for (var k = 0; k < 4; k++) { g.rect(a[0] + 0.07 + k * 0.36, f + 1.12 + r * 0.46, 0.3, 0.38, '#3a2a1c'); g.circle(a[0] + 0.22 + k * 0.36, f + 1.3 + r * 0.46, 0.1, '#e6dcc0'); } });
    if (g.px > 28) ['E I', 'E III', 'R II', 'H VII'].forEach(function (s, k) { g.text(s, 104.2 + k * 0.4, f + 0.12, { size: 0.08, fill: '#f0ede0', align: 'center', minPx: 4 }); });
    // reading desk in the nave; a prie-dieu; latten candlesticks on a side altar against the north arcade
    g.poly([107.9, f, 108.1, f, 108.1, f + 0.9, 108.9, f + 1.15, 108.9, f + 1.2, 107.7, f + 0.95, 107.9, f + 0.9], { fill: P.oak, stroke: P.ink, lw: 'fine' });
    g.rect(109.7, f, 0.5, 0.3, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(110.05, f, 0.12, 0.95, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    g.rect(110.6, f, 0.8, 0.95, { fill: P.caen, stroke: P.ink, lw: 'hair' }); g.rect(110.55, f + 0.95, 0.9, 0.08, '#f4f1e8'); [110.75, 111.25].forEach(function (x) { g.line(x, f + 1.03, x, f + 1.35, { stroke: '#c9a24a', lw: 'fine' }); g.rect(x - 0.02, f + 1.35, 0.04, 0.14, '#f4f1e8'); });
    // ladder against the south-aisle press; more chests and dust up in the gallery
    K.ladder(g, 105.25, f, f + 3.0, { x1: 105.0, color: P.oak });
    K.crate(g, 103.9, W.fG, 1.4, 0.5, { color: '#5a3a24' }); K.crate(g, 111.6, W.fG, 1.4, 0.5, { color: '#5a3a24' });
  });
  /* the sanctuary lamp on its chain in the nave and the two altar candles: the chapel is still consecrated */
  S.mid({ z: 20, name: 'chapel lamp + candles', bbox: [108, 18.2, 111.6, 27.3], minPx: 18 }, function (g, t) {
    var sw = 0.025 * Math.sin(t * 0.8), lx = 108.45 + sw * 4, ly = 24.2;
    g.line(108.45, 27.2, lx, ly + 0.25, { stroke: P.iron, lw: 'hair' });
    g.poly([lx - 0.16, ly + 0.25, lx + 0.16, ly + 0.25, lx + 0.07, ly, lx - 0.07, ly], { fill: '#c9a24a', stroke: P.ink, lw: 'hair' });
    var k = 0.8 + 0.2 * Math.sin(t * 7.3) * Math.sin(t * 3.1); g.circle(lx, ly + 0.3, 0.045 * k, '#ffd77a'); g.circle(lx, ly + 0.3, 0.3, { fill: '#ffe9a8', alpha: 0.12 * k });
    [110.75, 111.25].forEach(function (x, i) { var f = 0.85 + 0.15 * Math.sin(t * 9 + i * 2); g.ellipse(x, W.f2 + 1.53, 0.018, 0.05 * f, '#ffcf5a'); });
  });
  S.flock({ kind: 'bird', n: 1, area: [104, 24, 113, 26.6], speed: 1.2, size: 0.35, color: '#8a8e96', seed: 21, minPx: 10, band: 'mid', z: 45, name: 'chapel pigeon' });
  S.story({ name: 'S12 searching the rolls', loop: 80,
    actors: { clerk: { name: 'John Hales', role: "Clerk to the Keeper of the Rolls", costume: CO.clerk(640) }, boy: { role: "The clerk's boy", costume: CO.child(641, { garmentColor: '#2c2a36' }) } },
    script: function (a) {
      var f = W.f2;
      a.boy.at(106.0, f, -1).note('Climbing the ladder to the press').walkTo([[105.4, f], [105.2, f + 2.2]], { speed: 0.6 }).note('Hunting for the roll of 21 Henry VII').pose('reach', 5).note('Handing the roll down').pose('reach', 2).walkTo([[105.4, f], [106.0, f]], { speed: 0.6 }).until(60, 'stand', { note: 'Waiting to put it back' }).walkTo([[105.4, f], [105.2, f + 2.2]], { speed: 0.6 }).pose('reach', 4).walkTo([[105.4, f], [106.0, f]], { speed: 0.6 });
      a.clerk.at(106.6, f, -1).wait(9, 'pointUp', { note: 'Directing the boy to the right pigeon-hole' }).pose('reach', 2).carry('books', 'hands').walkTo(108.4, f).carry(null).note('Unrolling 1.2 m of parchment, running a finger down the entries').pose('read', 22, { facing: 1 }).note('Making a note of the grant').pose('write', 10, { facing: 1 }).carry('books', 'hands').walkTo(106.6, f).carry(null).wait(20, 'stand');
    } });
  S.person({ at: [110.1, W.f2], pose: 'kneel+pray', facing: 1, costume: CO.priest(642), name: 'Sir John Fox', role: 'Chaplain', note: 'At the prie-dieu: the chapel is still a chapel, among the record chests' });
  S.person({ at: [111.0, W.f2 + 0.0], pose: 'inspect', facing: 1, scale: 0.96, z: 5, costume: CO.craft(643), role: 'Carpenter', note: 'Measuring for a new press for the rolls' });

  /* ================= UPPER EAST CHAMBER: the tent store; the mural gallery ================= */
  S.back({ z: -30, name: 'tent store', bbox: [115.6, 17.5, 129.2, 21] }, function (g) {
    var f = W.f2, i;
    // painted canvas rolled on poles, coffers, a heap of gilt pavilion finials (lions, dragons, greyhounds holding vanes)
    for (i = 0; i < 5; i++) { g.rect(116.0, f + i * 0.42, 5.5, 0.4, { fill: ['#e6dcc0', '#d9c8a0', '#c9d6c4', '#e6dcc0', '#dcc8b4'][i], stroke: P.ink, lw: 'hair' }); if (g.px > 10) { g.rect(116.0, f + i * 0.42 + 0.12, 5.5, 0.08, i % 2 ? '#3f5a8a' : '#b3262a'); } }
    K.crate(g, 124.2, f, 1.3, 0.7, { color: '#5a3a24' }); K.crate(g, 125.6, f, 1.1, 0.6, { color: '#6b4a30' }); K.crate(g, 124.4, f + 0.7, 1.0, 0.5, { color: '#6b4a30' });
    if (g.px > 8) for (i = 0; i < 6; i++) { var x = 127.0 + (i % 3) * 0.5, y = f + ((i / 3) | 0) * 0.35; g.poly([x, y, x + 0.4, y, x + 0.3, y + 0.35, x + 0.1, y + 0.35], { fill: '#d8b24a', stroke: P.ink, lw: 'hair' }); g.line(x + 0.2, y + 0.35, x + 0.2, y + 0.7, { stroke: '#d8b24a', lw: 'fine' }); g.rect(x + 0.2, y + 0.55, 0.2, 0.13, '#d8b24a'); }
  });
  S.person({ at: [122.4, W.f2], pose: 'haul', facing: -1, costume: CO.craft(650, { garment: 'none' }), role: 'Yeoman of the Tents', note: 'Folding a painted pavilion wall' });
  S.person({ at: [123.4, W.f2], pose: 'haul', facing: -1, costume: CO.craft(651, { garment: 'none' }), role: 'Groom of the Tents', note: 'Holding the other end of the canvas' });
  S.person({ at: [118.6, W.f2 + 2.1], pose: 'sit+write', facing: 1, costume: CO.woman(652, { garmentColor: '#6a4a6a' }), role: 'Seamstress', note: 'Mending a painted valance, sitting up on the rolled canvas' });
  S.walker({ route: [[128.4, W.f2], [119.5, W.f2]], mode: 'pingpong', speed: 0.6, costume: CO.warder(653), role: 'Tower warder', note: 'Showing a visitor round the great chamber', stops: [{ i: 1, dur: 10, pose: 'point' }] });
  S.walker({ route: [[128.9, W.f2], [120.3, W.f2]], mode: 'pingpong', speed: 0.6, offset: 1.4, costume: CO.courtier(654, { garmentColor: '#3a4a2a' }), nameSet: 'international', role: "Secretary to the imperial ambassador", note: 'Seeing the sights; he will write home tonight about Cromwell', stops: [{ i: 1, dur: 10, pose: 'listen' }] });
  S.walker({ route: [[117.0, W.f2], [121.0, W.f2]], mode: 'pingpong', speed: 2.4, costume: CO.child(655), role: 'Boy', note: 'Chasing a pigeon that has come in under the roof' });
  S.walker({ route: [[116.4, W.fG], [128.6, W.fG]], mode: 'pingpong', speed: 0.7, z: 52, scale: 0.94, costume: CO.warder(656), role: 'Watchman', note: 'Walking the mural gallery inside the thickness of the wall' });

  /* ================= THE LEADS: watch, plumber, falcon, flag, vanes ================= */
  var Lw = W.walk;
  S.mid({ z: 20, name: 'plumber brazier', bbox: [117, 30.4, 119.4, 31.9], minPx: 4 }, function (g, t) { g.rect(117.7, 30.4, 0.6, 0.45, { fill: P.iron, stroke: P.ink, lw: 'fine' }); K.fire(g, 117.75, 30.85, 0.5, 0.35, { intensity: 0.6, seed: 9 }); g.rrect(118.5, 30.4, 0.9, 0.18, 0.08, { fill: P.lead, stroke: P.ink, lw: 'hair' }); });
  // round 4: engine wisp emitters (r3) replace the local T.wisp drawing
  S.emitter({ kind: 'wisp', name: 'solder wisp', x: 118.0, y: 31.2, size: 0.05, life: 1.8, vel: [0, 0.9], wind: 0.55, strands: 2, color: '#dfe3e8', alpha: 0.7, minPx: 6, bbox: [117.5, 31, 120.5, 34] });
  S.person({ at: [119.0, 30.4], pose: 'kneel+hammer', facing: -1, prop: 'hammer', costume: CO.craft(660), name: 'Robert Lee', role: 'Plumber', note: 'Dressing a new roll of lead with a bossing mallet, 3 taps a second' });
  /* round 3: the casting bed (H49): a long trough of damp sand on trestles; every 40 s a ladle of molten lead is run
     down it with a strickle, a bright sheet that dulls to grey */
  S.mid({ z: 20, name: 'lead casting bed', bbox: [120.2, 30.3, 126.4, 32.4], minPx: 4 }, function (g, t) {
    var y = 30.4, c = XS.loop(t, 40) * 40, x0 = 121.0, x1 = 125.8;
    g.rect(x0 - 0.1, y, 0.12, 0.62, P.oakDk); g.rect(x1 - 0.02, y, 0.12, 0.62, P.oakDk);
    g.rect(x0 - 0.15, y + 0.62, x1 - x0 + 0.3, 0.16, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(x0, y + 0.78, x1 - x0, 0.07, '#d9c896');
    var run = c < 6 ? c / 6 : 1, heat = c < 6 ? 1 : Math.max(0, 1 - (c - 6) / 14);
    if (c < 30) g.rect(x0, y + 0.85, (x1 - x0) * run, 0.035, heat > 0.2 ? mix('#9aa3ad', '#fff2c0', heat) : P.lead);
    if (c < 6) { var lx = x0 + (x1 - x0) * run; g.line(lx, y + 0.86, lx - 0.1, y + 1.4, { stroke: P.oakDk, lwWorld: 0.05, minLw: 1 }); g.circle(lx, y + 0.9, 0.06, { fill: '#fff2c0', alpha: 0.8 }); }
    if (c >= 30 && c < 40) { var k = (c - 30) / 10; g.rect(x0 + 0.3, y + 0.85 + k * 0.4, 1.6, 0.03, P.lead); }   // the cooled sheet lifted off and rolled
  });
  S.person({ at: function (t) { var c = XS.loop(t, 40) * 40; return [c < 6 ? 121.0 + 4.8 * c / 6 - 0.35 : 120.6, 30.4]; }, pose: function (t) { var c = XS.loop(t, 40) * 40; return { pose: c < 6 ? 'sweep' : c < 30 ? 'stand' : 'haul', facing: 1, prop: c < 6 ? 'paddle' : undefined }; }, costume: CO.craft(662, { garment: 'apron' }), role: 'Plumber casting sheet lead', note: 'Running molten lead down the sand bed with a strickle: one sheet every few minutes (sped up here)' });
  S.story({ name: 'S10 lead for the roof', loop: 110,
    actors: { m: { role: "Plumber's mate", costume: CO.labourer(661) } },
    script: function (a) {
      var up = [[VL, W.f2]].concat(T.viceRoute(W.f2, Lw)).concat([[129.6, Lw], [118.6, Lw]]);
      a.m.at(128.8, W.f2, 1).carry('sack', 'back').note('Taking a sack of charcoal up to the plumber on the leads').walkTo([[VL, W.f2]].concat(up.slice(1)), { speed: 0.8 }).carry(null).note('Feeding the brazier').pose('reach', 5, { facing: -1 }).note('Holding the lead roll while the seam is soldered').pose('crouch', 20).note('Going down for more charcoal').walkTo(up.slice().reverse().concat([[128.8, W.f2]]), { speed: 1.1 }).wait(10, 'stand');
    } });
  S.story({ name: 'S13 keep watch', loop: 160,
    actors: { w1: { role: 'Watchman on the White Tower', costume: CO.soldier(662) }, w2: { role: 'Watchman on the White Tower', costume: CO.soldier(663) } },
    script: function (a) {
      a.w1.at(104.0, Lw, 1).note('Walking the leads behind the parapet').walkTo(128.8, Lw, { speed: 0.7 }).note('Looking out toward Tower Hill: a crowd is gathering').pose('lookout', 20, { facing: 1 }).walkTo(104.0, Lw, { speed: 0.7 }).pose('lookout', 16, { facing: -1, note: 'Looking up-river toward Westminster' });
      a.w2.at(126.0, Lw, -1).walkTo(104.6, Lw, { speed: 0.6 }).pose('lean', 25, { facing: -1, note: 'Watching the river' }).walkTo(126.0, Lw, { speed: 0.6 }).pose('talk', 30, { facing: -1 });
    } });
  // the falcon on a light timber platform at the north-west corner, beyond
  S.back({ z: -36, name: 'falcon platform', bbox: [125.6, 30.9, 129.4, 33.6] }, function (g) { g.rect(125.8, 31.0, 3.3, 0.22, { fill: P.oak, stroke: P.ink, lw: 'fine' }); T.fieldGun(g, 127.2, 31.22, { len: 1.9, r: 0.38, cal: 0.04, wood: '#6a4430' }); });
  S.person({ at: [128.4, 31.22], pose: 'inspect', facing: -1, scale: 0.95, costume: CO.gunner(664), role: 'Gunner', note: 'Checking the falcon on the north-west corner' });
  // the flag of St George on the north-east turret and the four gilt vanes
  S.mid({ z: 10, name: 'flag + vanes', bbox: [96, 39, 140, 50] }, function (g, t) {
    var x = 132.05, y0 = 44.5; g.line(x, 44.3, x, y0 + 4.2, { stroke: P.oak, lwWorld: 0.12, minLw: 1 });
    var w = 2.7, h = 1.8, c = g.ctx, i, pts = [], n = 10, wv = function (u) { return 0.18 * u * Math.sin(u * 4 - t * 3.2); };
    for (i = 0; i <= n; i++) pts.push([x + w * i / n, y0 + 4.2 - h + wv(i / n)]); for (i = n; i >= 0; i--) pts.push([x + w * i / n, y0 + 4.2 + wv(i / n)]);
    g.path(function (c2) { c2.moveTo(pts[0][0], pts[0][1]); for (var k = 1; k < pts.length; k++) c2.lineTo(pts[k][0], pts[k][1]); c2.closePath(); }, { fill: '#f4f1e8', stroke: P.ink, lw: 'hair' });
    g.path(function (c2) { var k; for (k = 0; k <= n; k++) { var u = k / n, X = x + w * u; if (k === 0) c2.moveTo(X, y0 + 4.2 - h * 0.62 + wv(u)); else c2.lineTo(X, y0 + 4.2 - h * 0.62 + wv(u)); } for (k = n; k >= 0; k--) { var u2 = k / n; c2.lineTo(x + w * u2, y0 + 4.2 - h * 0.38 + wv(u2)); } c2.closePath(); }, { fill: '#c0282c' });
    g.path(function (c2) { var u0 = 0.36, u1 = 0.5; c2.moveTo(x + w * u0, y0 + 4.2 - h + wv(u0)); c2.lineTo(x + w * u1, y0 + 4.2 - h + wv(u1)); c2.lineTo(x + w * u1, y0 + 4.2 + wv(u1)); c2.lineTo(x + w * u0, y0 + 4.2 + wv(u0)); c2.closePath(); }, { fill: '#c0282c' });
    T.vane(g, 99.5, 44.7, 0, false); T.vane(g, 133.4, 44.7, 2, true);
  });
  S.flock({ kind: 'bird', n: 6, area: [96, 34, 140, 50], speed: 2.2, size: 0.45, color: '#2a2a33', seed: 31, minPx: 4, name: 'jackdaws' });
  S.flock({ kind: 'bird', n: 3, area: [60, 36, 200, 58], speed: 4, size: 1.6, color: '#8a3a22', seed: 37, minPx: 2, name: 'red kites' });

  /* a man in the first-floor garderobe: the door half shut, only his feet show */
  S.back({ z: -29, name: 'garderobe feet', bbox: [127.4, 11, 128.4, 11.5], minPx: 14 }, function (g) { g.rect(127.6, W.f1, 0.14, 0.08, '#2e241e'); g.rect(127.8, W.f1, 0.14, 0.08, '#2e241e'); g.rect(127.6, W.f1 + 0.08, 0.32, 0.2, '#8a8d94'); });
});
