/* NIMITZ part — flight deck (elevation, five depth lanes), parked aircraft, island cutaway, masts and radars, deck crowd.
   Lane order far→near: S2 (z 10) · S1 (z 20) · C (z 30) · P1 (z 40) in BACK; P2 objects in FRONT. People are MID z 50.
   Also defines the crew helpers N.cos / N.crew used by every later part. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, M = XS.mat, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, FD = N.FD, CO = XS.costume;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  /* ---------------- crew helpers ---------------- */
  var JN = { Y: 'navyYellow', G: 'navyGreen', B: 'navyBlue', P: 'navyPurple', R: 'navyRed', N: 'navyBrown', W: 'navyWhite' }, seedC = 100;
  N.cos = function (k, seed, ov) { seed = seed || ++seedC; ov = ov || {};
    if (JN[k]) return CO[JN[k]](seed, ov);
    if (k === 'S') return CO.navySailor(seed, Object.assign({ hat: 'none', top: seed % 3 ? C.cover : '#34466e', bottom: C.cover }, ov));
    if (k === 'K') return CO.navyOfficer(seed, Object.assign({ hat: 'none' }, ov));
    if (k === 'F') return CO.navySailor(seed, Object.assign({ hat: 'none', top: C.olive, bottom: C.olive, belt: '#3a3f48' }, ov));
    if (k === 'A') return CO.navySailor(seed, Object.assign({ hat: 'flighthelmet', hatColor: '#e8e8e0', top: C.olive, bottom: C.olive, pack: 'life', packColor: '#59603a' }, ov));     // aircrew on deck
    if (k === 'C') return CO.navyCook(seed, ov);
    if (k === 'T') return CO.navySailor(seed, Object.assign({ hat: 'none', top: seed % 4 ? '#2c3a63' : '#9aa3ad', bottom: seed % 3 ? '#2c3a63' : '#59606a', legs: 'short', sleeves: 'short', shoes: '#e8e8e0' }, ov));   // off watch: navy PT kit or a grey T-shirt
    if (k === 'Q') return CO.navySailor(seed, Object.assign({ hat: 'none', top: '#a9c6dd', bottom: '#a9c6dd', sleeves: 'short', shoes: '#e8e8e0' }, ov));                         // patient's gown
    if (k === 'Z') return CO.navySailor(seed, Object.assign({ hat: 'none', top: ['#9aa3ad', '#2c3a63', '#59606a', '#7d8794'][seed % 4], bottom: '#2c3a63', sleeves: 'short' }, ov));   // asleep: T-shirt, under a blanket
    if (k === 'M') return CO.navySailor(seed, Object.assign({ hat: 'none', top: seed % 2 ? '#5fa8a0' : '#6f9fd0', bottom: seed % 2 ? '#5fa8a0' : '#6f9fd0' }, ov));
    if (k === 'H') return CO.navySailor(seed, Object.assign({ hat: 'hardhat', hatColor: seed % 2 ? '#f1f1ea' : '#3f76b8', top: C.cover, bottom: C.cover }, ov));                        // boatswain's mate
    if (k === 'E') return CO.navySailor(seed, Object.assign({ hat: 'headset', top: C.cover, bottom: C.cover }, ov));                                                                  // engineer with ear muffs / console operator
    if (k === 'V') return CO.firefighter(seed, Object.assign({ top: C.silver, bottom: C.silver, garmentColor: C.silver, stripe: null, hatColor: '#cf2f27' }, ov));
    if (k === 'X') return CO.navyWhite(seed, Object.assign({ tabard: '#30343c', stripe: '#30343c' }, ov));                                                                           // checker
    if (k === 'O') return CO.navySailor(seed, Object.assign({ hat: 'hardhat', hatColor: '#f2c81e', top: C.cover, bottom: C.cover, garment: 'hivis', garmentColor: '#e8762a' }, ov)); // kapok vest
    return CO.navySailor(seed, ov); };
  var ROLE = { Q: 'Patient', Z: 'Sailor', Y: 'Aircraft director', G: 'Catapult and arresting gear crew', B: 'Plane handler', P: 'Aviation fuels ("grape")', R: 'Aviation ordnanceman', N: 'Plane captain', W: 'Safety observer', S: 'Sailor', K: 'Officer', F: 'Aircrew', A: 'Aircrew', C: 'Culinary specialist', T: 'Off watch', M: 'Hospital corpsman', H: "Boatswain's mate", E: 'Watchstander', V: 'Crash rescueman', X: 'Final checker', O: "Boatswain's mate" };
  // rows: [key, x, y, pose, facing, role, note, extra]
  N.crew = function (rows, def) { def = def || {}; rows.forEach(function (r) { var key = r[0]; if (/^sleep/.test(r[3] || '') && /[TYGBPRNW]/.test(key) && XS.hash(r[1] * 3.7, r[2]) > 0.12) key = 'Z';   // sleepers wear T-shirts, not jerseys (one in eight still in the jersey they came off watch in)
    var ry = r[2]; if (/^sleep/.test(r[3] || '') && [N.FD, N.GAL, N.L02, N.L01, N.HD, N.D2, N.D3, N.D4].some(function (d) { return N.RACK.some(function (k) { return Math.abs(ry - 0.07 - d - k) < 0.02; }); })) ry += 0.1;   // r4: on the mattress, not the rail
    var o = Object.assign({ costume: N.cos(key), at: [r[1], ry], pose: r[3] || 'stand', facing: r[4] || 1, role: r[5] || ROLE[r[0]], note: r[6] }, def, r[7] || {}); if (o.minPx == null && typeof o.pose === 'string' && (/^(sleep|sit)/.test(o.pose) || (r[2] < 16 && /^(stand|lean|listen|read|write|drink)$/.test(o.pose)))) { o.minPx = 12; if (!o.hidden && !o.frame) var bl = key === 'Q' ? '#cfe0ea' : ['#3a4560', '#3a4560', '#2f3a52', '#5d6670', '#4f5a3e'][(XS.hash(r[1], r[2] * 5) * 5) | 0]; N.ghosts.push([o.at[0], o.at[1], o.pose, o.facing, o.costume, /^sleep/.test(o.pose) ? bl : null]); if (/^sleep/.test(o.pose) && !o.hidden && !o.frame && key !== 'K') N.sleepers.push([o.at[0], o.at[1], o.facing, bl]); }
    // idle life: plain standers gesture now and then (weight shift / a word with a neighbour) instead of freezing
    if (o.pose === 'stand') { var ph = XS.hash(r[1] * 7.1, r[2] * 3.3) * 40; o.pose = function (t) { var u = XS.loop(t + ph, 29 + (ph % 11)); return u < 0.16 ? 'talk' : u > 0.55 && u < 0.62 ? 'listen' : 'stand'; }; }
    S.person(o); }); };
  N.ghosts = []; N.sleepers = [];   // still interior people, drawn as cheap cached tick figures below 7 px/m (labels.js builds them)

  /* ================= island geometry (Pri-Fly box projects aft at the 010 level) ================= */
  var IS = N.ISL; IS.out = [199, 19, 199, 27.7, 198, 27.7, 198, 30.6, 196.8, 30.6, 196.8, 36.2, 198.2, 39.3, 226.5, 39.3, 227.1, 38.2, 226.5, 36.4, 225, 36.4, 225, 19];
  IS.left = function (y) { return y < 27.7 ? 199 : y < 30.6 ? 198 : 196.8; }; IS.right = function (y) { return y >= 36.4 ? 226.5 : 225; };
  var hz = N.farTone(C.hull, 0.1), LV = IS.levels;

  /* ================= S2 lane: far edge (BACK z 10) ================= */
  S.back({ z: 8, name: 'island shell', bbox: [196, 19, 228, 40] }, function (g) {
    g.poly(IS.out, { fill: hz, stroke: INK, lw: 'obj' });
    var i, y, wall = '#d5ddd0';
    for (i = 0; i < 7; i++) { y = LV[i]; var x0 = IS.left(y) + 0.25, x1 = IS.right(y) - 0.25, dark = i === 1; if (i === 6) x0 = 198.4;
      g.rect(x0, y + 0.1, x1 - x0, 2.72, i === 1 ? '#c9d0d0' : wall); g.rect(x0, y + 0.1, x1 - x0, 0.06, i >= 4 ? '#3f5f88' : C.deckRed); g.shade(x0, y + 2.5, x1 - x0, 0.32, 0.12);
      g.rect(220, y + 0.1, 3, 2.72, '#b9c2bd'); }
    // ladder trunk: zig-zag ladders through all levels
    for (i = 0; i < 6; i++) K.stairs(g, i % 2 ? 222.7 : 220.3, LV[i] + 0.1, i % 2 ? 220.3 : 222.7, LV[i + 1] + 0.1, { color: '#8a9499', steps: 9, thick: 0.08, rail: { h: 0.8, color: '#8a9499', posts: 1.2 } });
    // windows: bridge levels have continuous glazing (sky beyond), lower levels portlights
    [[196.9, 214.2, 30.6], [196.9, 215.2, 33.5], [213.6, 226.4, 36.4], [198.6, 206, 36.4]].forEach(function (w) { g.rect(w[0] + 0.3, w[2] + 1.25, w[1] - w[0] - 0.6, 1.0, F(C.glass, 'fine')); if (g.px > 7) for (var x = w[0] + 1.6; x < w[1] - 0.6; x += 1.3) g.line(x, w[2] + 1.25, x, w[2] + 2.25, { stroke: INK, lw: 'fine' }); });
    if (g.px > 9) { [21.9, 24.8, 27.7].forEach(function (y) { for (var x = 206.5; x < 219; x += 3.1) g.circle(x, y + 1.7, 0.22, F(C.glass, 'hair')); });
 }
    // floors and partitions (cut edges of the island's own decks)
    for (i = 1; i < 7; i++) { y = LV[i]; N.plate(g, IS.left(y - 0.2) , y + 0.04, IS.right(y - 0.2), y + 0.04, 0.1); }
    [[204, 0], [216, 0], [205.6, 1], [213, 2], [209, 3], [214, 4], [215, 5], [214, 6], [206, 6]].forEach(function (p) { N.plate(g, p[0], LV[p[1]] + 2.05, p[0], LV[p[1] + 1], 0.08); });
    // (the hull number is painted on the island's outer faces, which this centreline cut removes: not drawn)
  });
  S.back({ z: 9, name: 'island fittings', bbox: [196, 19, 228, 40], minPx: 5 }, function (g) {
    var y = LV[0] + 0.1;   // 04 level: crash shack, flight deck control, battle dressing
    K.bench(g, 199.6, y, 2.6, { color: 'red' }); [200.2, 201.2, 202.2, 203.2].forEach(function (x) { g.rrect(x, y + 1.2, 0.5, 1.2, 0.12, F(C.silver, 'hair')); });
    g.rect(207.6, y, 1.9, 0.92, F('#6a7f8f', 'fine')); g.rect(207.5, y + 0.92, 2.1, 0.08, F('#e9e6d4', 'fine')); g.rect(207.7, y + 0.42, 1.7, 0.05, '#c9c6b4');                // the Ouija board
    if (g.px > 22) { g.poly([207.6, y + 1.01, 209.5, y + 1.01, 209.4, y + 1.05, 207.75, y + 1.05], '#3b3f45'); for (var i = 0; i < 8; i++) g.rect(207.75 + i * 0.2, y + 1.04, 0.12, 0.035, [C.ac, C.jy, C.jr, C.jg][i % 4]); }
    // the "Ouija board": a scale plan of the flight deck with aircraft templates; nuts, bolts and wrenches on them code their status
    if (g.px > 20) { var ox = 207.0, oy = y + 1.2, ow = 3.2, oh = 1.15; g.rect(ox, oy, ow, oh, F('#2a3a4a', 'fine')); g.rect(ox + 0.06, oy + 0.06, ow - 0.12, oh - 0.12, { fill: '#cfe6ee', alpha: 0.5 });
      g.poly([ox + 0.15, oy + 0.45, ox + 2.95, oy + 0.42, ox + 3.05, oy + 0.6, ox + 2.95, oy + 0.75, ox + 0.15, oy + 0.75, ox + 0.1, oy + 0.6], { fill: '#59606a', stroke: '#e8e8e0', lw: 'hair' }); g.poly([ox + 1.5, oy + 0.75, ox + 3.0, oy + 1.0, ox + 2.95, oy + 0.75], { fill: '#59606a', stroke: '#e8e8e0', lw: 'hair' });
      g.rect(ox + 1.6, oy + 0.32, 0.4, 0.13, '#59606a'); g.rect(ox + 2.25, oy + 0.32, 0.4, 0.13, '#59606a'); g.rect(ox + 0.55, oy + 0.32, 0.4, 0.13, '#59606a');
      var tr = XS.rand(17); for (var q = 0; q < 16; q++) { var tx = ox + 0.25 + tr() * 2.7, ty = oy + 0.5 + tr() * 0.38; g.poly([tx - 0.07, ty, tx + 0.07, ty, tx, ty + 0.08], { fill: q % 5 ? '#f4f4ee' : '#f2c81e', stroke: INK, lw: 'hair' }); if (g.px > 60 && tr() > 0.6) g.circle(tx + 0.05, ty + 0.03, 0.018, tr() > 0.5 ? '#9aa3a8' : '#c0282d'); }
      if (g.px > 60) { g.line(ox + 2.6, oy + 0.95, ox + 2.85, oy + 1.02, { stroke: '#9aa3a8', lw: 2 }); g.text('FLIGHT DECK', ox + 0.6, oy + 1.0, { size: 0.07, fill: '#1c2340', weight: 700 }); } }
    K.panel(g, 204.5, y + 1.3, 2.2, 1.2, { seed: 3 }); K.screen(g, 212, y + 1.3, 1.8, 1.0, { kind: 'text', seed: 5 }); K.console(g, 213, y, 2.2, 1.1, { seed: 2 });
    K.bed(g, 216.6, y, 1.9, { blanket: 'white' }); g.rect(218.7, y + 1.5, 1.2, 0.25, F('#e8762a', 'hair')); g.rect(217, y + 1.6, 0.6, 0.6, F('#f1f1ea', 'hair')); g.rect(217.22, y + 1.68, 0.16, 0.44, C.jr); g.rect(217.08, y + 1.82, 0.44, 0.16, C.jr);
    y = LV[1] + 0.1; for (var x = 206.2; x < 219; x += 1.5) K.rack(g, x, y, 1.2, 2.2, { seed: x | 0, rate: 0.6 });
    y = LV[2] + 0.1; K.table(g, 199.8, y, 2.4, { items: 'maps' }); K.screen(g, 200, y + 1.4, 1.6, 0.9, { kind: 'map', seed: 8 }); 
    K.locker(g, 214, y, 2.6, 2.0, { color: 'steel' }); K.shelf(g, 217, y, 2.4, 2.0, { goods: 'mixed', rows: 4 }); K.console(g, 207, y, 2.4, 1.1, { seed: 14 });
    y = LV[3] + 0.1; K.bed(g, 199.5, y, 2.0, { blanket: 'navy' }); K.table(g, 202.2, y, 1.4, { items: 'papers', color: 'mahogany' }); K.clock(g, 204.6, y + 2.0, 0.22); K.table(g, 211, y, 3.2, { items: 'maps', h: 1.0 }); K.shelf(g, 215.2, y, 2.2, 2.0, { goods: 'books', rows: 4 });
    y = LV[4] + 0.1; K.chair(g, 201.5, y, { type: 'arm', color: 'blue', facing: -1 }); K.console(g, 203.5, y, 2.6, 1.1, { seed: 21 }); K.screen(g, 207, y + 0.2, 2.2, 1.0, { kind: 'radar', seed: 4 }); K.table(g, 210.5, y, 2.4, { items: 'maps' });
    y = LV[5] + 0.1; K.console(g, 200.6, y, 1.2, 1.15, { seed: 31 }); K.steeringWheel(g, 201.2, y + 1.3, 0.2, g.t); K.console(g, 202.6, y, 1.0, 1.2, { seed: 32 }); // lee helm: engine-order telegraph pedestal (two shaft-pair levers over a dial)
    g.rect(203.95, y, 0.3, 1.0, F('#59636e')); g.rrect(203.75, y + 1.0, 0.7, 0.4, 0.08, F('#3a424c', 'fine')); if (g.px > 18) { g.circle(204.1, y + 1.2, 0.14, F('#f3f1e4', 'hair')); g.line(203.95, y + 1.4, 203.85, y + 1.62, { stroke: '#c9ced2', lw: 1.5 }); g.line(204.25, y + 1.4, 204.3, y + 1.62, { stroke: '#c9ced2', lw: 1.5 }); } K.chair(g, 199.2, y + 0.3, { type: 'arm', color: 'leather', facing: -1 }); g.rect(198.9, y, 0.7, 0.3, F('#6a7f8f', 'hair'));
    K.table(g, 208, y, 3, { items: 'maps', h: 1.0 }); K.screen(g, 204.6, y + 0.1, 1.5, 1.05, { kind: 'radar', seed: 7 }); K.screen(g, 212, y + 0.1, 1.5, 1.05, { kind: 'radar', seed: 9 });
    y = LV[6] + 0.1; [217.4, 222.2].forEach(function (x) { g.rect(x - 0.08, y, 0.16, 0.75, '#4a4f58'); K.chair(g, x, y + 0.42, { type: 'arm', color: 'navy', facing: 1 }); }); K.console(g, 219, y, 2.2, 1.1, { seed: 41 }); K.screen(g, 214.4, y + 1.1, 1.8, 1.2, { kind: 'text', seed: 43 });
    K.console(g, 199.2, y, 2.2, 1.1, { seed: 45 }); g.circle(203.5, y + 1.5, 0.3, F('#f3f1e4', 'fine')); g.rect(203.4, y, 0.2, 1.2, '#6a7f8f');
  });
  S.back({ z: 7, name: 'masts', bbox: [196, 19, 240, 64] }, function (g) {
    var m = N.farTone('#7d868c', 0.08);
    g.poly([207.2, 39.3, 209.8, 39.3, 208.9, 62, 208.1, 62], F(m, 'obj')); if (g.px > 5) { for (var y = 40; y < 61; y += 1.6) { var w = 1.3 - (y - 39.3) / 22.7 * 0.9; g.line(208.5 - w, y, 208.5 + w, y + 1.6, { stroke: INK, lw: 'hair' }); g.line(208.5 + w, y, 208.5 - w, y + 1.6, { stroke: INK, lw: 'hair' }); } }
    [[44, 3.4], [48, 3.0], [52, 2.6]].forEach(function (p) { g.rect(208.5 - p[1] / 2, p[0], p[1], 0.14, F(m, 'fine')); if (g.px > 8) K.railing(g, 208.5 - p[1] / 2, p[0] + 0.14, 208.5 + p[1] / 2, p[0] + 0.14, { h: 0.9, color: '#6a7378', posts: 0.8 }); });
    [[50, 1.5], [55, 1.5]].forEach(function (p) { g.rect(208.5 - p[1], p[0], p[1] * 2, 0.16, F(m, 'fine')); });
    g.line(209.8, 55, 216.5, 39.6, { stroke: INK, lw: 'hair' }); g.line(207.2, 55, 201, 39.6, { stroke: INK, lw: 'hair' });                 // halyards
    g.rrect(208.05, 61.9, 0.9, 1.2, 0.2, F('#dfe3e0', 'fine'));                                                                             // TACAN
    g.circle(208.5, 48.9, 0.75, F('#e8ecea', 'fine'));                                                                                     // SPQ-9B radome
    g.circle(201, 41.0, 1.1, F('#f1f3f0', 'fine')); g.rect(200.7, 39.3, 0.6, 0.7, m); g.circle(226.0, 40.4, 1.1, F('#f1f3f0', 'fine'));     // SATCOM domes
    g.rect(216.9, 39.3, 1.2, 1.6, F(m, 'fine')); g.rect(222.2, 39.3, 1.6, 1.4, F(m, 'fine')); g.circle(222.6, 41.5, 0.6, F('#dfe3e0', 'fine')); g.circle(223.9, 41.5, 0.6, F('#dfe3e0', 'fine'));   // SPN-46 pair
    g.line(221, 40.7, 221, 43.6, { stroke: m, lw: Math.max(1, g.px * 0.2) });
    if (g.px > 6) [197.4, 199.5, 205, 213, 224.5].forEach(function (x, i) { g.line(x, 39.3, x + 0.2, 44 + i % 2 * 1.5, { stroke: INK, lw: 'hair' }); });   // whips
    // aft lattice mast
    K.lattice(g, 233.3, 19, 233.9, 44, 1.4, { bays: 12, color: m }); g.rect(233.2, 44, 2.6, 0.3, F(m, 'fine'));
    g.rect(199.8, 19, 1.0, 0.8, F(C.fire, 'hair')); g.rect(223.2, 19, 1.2, 0.9, F(C.jp, 'hair'));                                           // hose reels at the island base
  });
  /* rotating radars, ensign, deck-status beacon (MID, behind people) */
  S.mid({ z: 3, name: 'radars', bbox: [196, 29, 240, 60] }, function (g, t) {
    var m = '#8f999e', w = 0.4 + 4.8 * Math.abs(cos(t * XS.TAU / 4)); g.rect(217.5 - w / 2, 40.9, w, 5.2, F(cos(t * XS.TAU / 4) > 0 ? '#aab3b6' : '#7d878c', 'obj')); if (g.px > 8 && w > 2) for (var i = 1; i < 6; i++) g.line(217.5 - w / 2, 40.9 + i * 0.87, 217.5 + w / 2, 40.9 + i * 0.87, { stroke: INK, lw: 'hair' });
    var w2 = 0.5 + 6.8 * Math.abs(cos(t * XS.TAU / 10)); g.path(function (c) { c.ellipse(234.5, 46.5, w2 / 2, 2.15, 0, 0, XS.TAU); }, { fill: '#9aa3a8', stroke: INK, lw: 'obj', alpha: 0.85 }); if (g.px > 6 && w2 > 2) { for (i = -2; i <= 2; i++) g.line(234.5 + i * w2 / 6, 44.5, 234.5 + i * w2 / 6, 48.5, { stroke: INK, lw: 'hair' }); g.line(234.5 - w2 / 2, 46.5, 234.5 + w2 / 2, 46.5, { stroke: INK, lw: 'hair' }); }
    var aloft = N.aloft && N.aloft(), w3 = aloft ? 2.0 : 2.0 * Math.abs(cos(t * XS.TAU / 4.2)) + 0.15; g.rect(208.5 - w3 / 2, 52.5, w3, 0.3, F(m, 'fine'));
    var w4 = 1.4 * Math.abs(cos(t * XS.TAU / 2.5)) + 0.1; g.rect(203 - w4 / 2, 40.5, w4, 0.2, F(m, 'hair')); g.rect(208.5 - w4 / 2, 44.6, w4, 0.2, F(m, 'hair'));
    var w5 = 3.5 * Math.abs(cos(t * XS.TAU / 4 + 1)) + 0.2; g.rect(221 - w5 / 2, 43.6, w5, 0.9, { stroke: INK, lw: 'fine', fill: '#aab3b6', alpha: 0.7 });
    // ensign at the gaff, streaming aft; "Foxtrot" at the dip
    var fx = 210.2, fy = 56.6, k; g.line(208.9, 55.2, fx, fy + 1.3, { stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(fx, fy + 1.3); for (k = 1; k <= 6; k++) c.lineTo(fx + k * 0.42, fy + 1.3 + 0.1 * sin(t * 9 - k)); for (k = 6; k >= 0; k--) c.lineTo(fx + k * 0.42, fy + 0.1 * sin(t * 9 - k)); c.closePath(); }, F('#f4f1e8', 'hair'));
    if (g.px > 8) { for (k = 0; k < 4; k++) g.line(fx, fy + 0.1 + k * 0.33, fx + 2.5, fy + 0.1 + k * 0.33 + 0.1 * sin(t * 9 - 5), { stroke: '#b22234', lw: Math.max(1, g.px * 0.12) }); g.rect(fx, fy + 0.65, 1.0, 0.65, '#27375f'); }
    var unrep = S.actionRunning('unrep'); g.rect(213.4, 47.3, 0.9, 0.9, F(unrep ? '#cf2f27' : '#f4f1e8', 'hair')); if (unrep) { g.rect(213.4, 47.65, 0.9, 0.2, '#f2c81e'); g.rect(213.75, 47.3, 0.2, 0.9, '#f2c81e'); } else g.poly([213.4, 47.75, 213.85, 48.2, 214.3, 47.75, 213.85, 47.3], '#cf2f27');
    // deck-status beacon on the island
    var st = N.deckGreen ? N.deckGreen() : true; g.circle(224.6, 30, 0.34, F(st ? '#3fd06a' : '#e23a2a', 'fine')); if (g.px > 3) g.circle(224.6, 30, 0.9, { fill: st ? '#3fd06a' : '#e23a2a', alpha: 0.18 + 0.1 * sin(t * 6) });
  });

  /* far-edge fixtures and the S2 parked rows */
  // the starboard-aft park (E-2, C-2, helos, stern row) sits on the far side of the angled deck: drawn in a paler 'beyond' tone so the
  // landing area in front of it reads clear during every trap
  var AFT_FAR = 0.58; N.AFT_FAR = AFT_FAR;
  var S2F = 0.13, bowRow = [[24, 'E'], [34, 'E'], [44, 'C'], [54, 'E'], [64, 'C'], [74, 'E']], mid2 = [[126, 'F'], [134, 'F'], [142, 'EA'], [176, 'F']], aftRow = [[288, 'C'], [296, 'C'], [304, 'EA'], [312, 'EA']];
  // r4: the far parks are ghosted (alpha GH, so ink outlines go to hairline strength too) so launches and traps read clear in front
  var GH = 0.32; N.GHOST = GH;
  N.ghost = function (g, a, fn) { g.push(); g.alpha(a == null ? GH : a); fn(); g.pop(); };
  function row(name, arr, x0, x1, fr, gh) { S.back({ z: 10, name: name, bbox: [x0, 19, x1, 24.2] }, function (g) { g.push(); if (gh) g.alpha(gh); arr.forEach(function (a, i) { N.jetFront(g, a[0], FD, { type: a[1], far: fr || S2F, cover: i % 2 === 0 }); }); g.pop(); }); }
  row('S2 bow row', bowRow, 18, 80, 0.5, GH);   // bow park beyond the Cat 1 track: pale, so the launching jet reads in front row('S2 six-pack', mid2, 120, 182); row('S2 stern row', aftRow, 282, 318, AFT_FAR, GH);
  S.back({ z: 10, name: 'S2 fixtures', bbox: [-3, 17.5, 334, 26] }, function (g) {
    var far = S2F, i;
    // bow safety nets, jackstaff (lowered)
    g.poly([0, 18.9, -2.1, 18.3, -2.1, 18.15, 0, 18.6], { fill: '#8f999e', stroke: INK, lw: 'hair', alpha: 0.8 }); if (g.px > 10) for (i = 0; i < 6; i++) g.line(-i * 0.35, 18.9 - i * 0.1, -i * 0.35, 18.6 - i * 0.075, { stroke: INK, lw: 'hair' });
    // defensive launchers on far sponsons, tops just above the deck edge
    g.rect(57, 19, 2, 0.9, F(N.farTone('#9aa3a8', far), 'hair')); g.rect(308.8, 19, 2.5, 1.0, F(N.farTone('#9aa3a8', far), 'hair')); g.circle(315.6, 19.6, 0.45, F('#dfe3e0', 'hair')); g.circle(316.6, 19.6, 0.45, F('#dfe3e0', 'hair'));
    // deck-edge fuel stations (purple reels) and AFFF stations
    [60, 132, 228, 300].forEach(function (x) { g.rect(x - 0.5, 19, 1.0, 0.5, F(C.jp, 'hair')); g.circle(x, 19.55, 0.36, F(XS.col.shade(C.jp, -0.2), 'hair')); });
    [150, 190].forEach(function (x) { g.rect(x - 0.4, 19, 0.8, 0.6, F('#3d9a6a', 'hair')); g.rect(x - 0.4, 19.2, 0.8, 0.14, C.fire); });
    g.rect(83.4, 19, 1.3, 0.35, F('#6a7378', 'hair')); g.rect(117.4, 19, 1.2, 0.35, F('#6a7378', 'hair')); g.rect(267.3, 19, 1.4, 0.35, F('#6a7378', 'hair'));   // deck-edge control station coamings
    // crash crane, fire truck, tractors on El 3, C-2 with ramp down
    N.ghost(g, 0.45, function () { N.crashCrane(g, 231.5, FD); N.fireTruck(g, 261, FD); N.tractor(g, 244, FD, {}); N.tractor(g, 249, FD, { face: 1 }); });
    N.ghost(g, GH, function () { N.e2(g, 264.5, FD, { cod: true, ramp: true, far: AFT_FAR }); });
    if (g.px > 8) { K.sack(g, 280.4, FD, 0.6, { n: 5, per: 3, color: '#e8762a' }); }
  });
  /* ================= S1 lane (BACK z 20): bomb farm, folded helo, hatches ================= */
  S.back({ z: 20, name: 'S1 bomb farm', bbox: [170, 19, 198, 22] }, function (g) {
    for (var i = 0; i < 5; i++) { N.skid(g, 177.5 + i * 3.9, FD, { n: 4, len: i % 2 ? 3.0 : 2.2 }); }
    g.rect(184.5, 19, 3, 0.05, '#e8cf3a'); g.poly([184.5, 19, 184.7, 20.9, 185.0, 20.9, 184.8, 19], F('#4a4f56', 'fine'));     // weapons elevator hatch standing open
    N.tractor(g, 172, FD, { face: 1 }); if (g.px > 9) { g.rect(193.5, 19.42, 2.6, 0.07, F('#9aa3a8', 'hair')); g.rect(196.2, 19, 1.0, 0.5, F('#59606a', 'hair')); }
    for (i = 0; i < 3; i++) N.missile(g, 190.2, 19.75 + i * 0.22, 3.0);
  });
  S.back({ z: 20, name: 'S1 helo + huffer', bbox: [136, 19, 312, 25] }, function (g) { N.ghost(g, GH, function () { N.helo(g, 296.2, FD, { far: AFT_FAR }); }); N.tractor(g, 140, FD, { huffer: true }); if (g.px > 7) g.bezier(141.2, 20.2, 142, 19.3, 142.4, 19.1, 143.4, 19.6, { stroke: '#30343c', lw: Math.max(1.2, g.px * 0.14) }); N.stand(g, 299.5, FD, 1.6, 1.9); });
  /* ================= C lane (BACK z 30): the Street, ICCS bubble ================= */
  S.back({ z: 30, name: 'C street + bubble', bbox: [36, 19, 80, 24.2] }, function (g) {
    N.hornet(g, 54.55, FD, { face: 1, fold: 1, type: 'E', modex: 211, bombs: 2, aam: false, tank: true, canopy: 0, cover: true });
    N.skid(g, 44.5, FD, { n: 2 }); if (g.px > 8) { g.line(50.4, 19.42, 49.4, 19, { stroke: '#3a3f48', lw: 'hair' }); g.line(50.4, 19.42, 51.6, 19, { stroke: '#3a3f48', lw: 'hair' }); g.line(44.2, 19.42, 43, 19, { stroke: '#3a3f48', lw: 'hair' }); g.line(44.2, 19.42, 45.6, 19, { stroke: '#3a3f48', lw: 'hair' }); g.rect(43.6, 19, 0.3, 0.16, C.gse); g.rect(44.6, 19, 0.3, 0.16, C.gse); }
    g.path(function (c) { c.moveTo(74, 19); c.quadraticCurveTo(74.1, 19.9, 75.2, 19.9); c.quadraticCurveTo(76.3, 19.9, 76.4, 19); c.closePath(); }, F('#8fb9c9', 'obj')); g.rect(73.8, 19, 2.8, 0.14, F('#59606a', 'hair'));
    if (g.px > 14) { g.circle(74.8, 19.45, 0.16, F(C.jy, 'hair')); g.circle(75.6, 19.45, 0.16, F(C.jg, 'hair')); g.line(75.2, 19.14, 75.2, 19.9, { stroke: INK, lw: 'hair' }); }
    g.rect(69.7, 19, 0.6, 0.06, '#e23a2a'); if (g.px > 20) { g.circle(69.85, 19.04, 0.05, '#e23a2a'); g.circle(70.0, 19.04, 0.05, '#f2c81e'); g.circle(70.15, 19.04, 0.05, '#3fd06a'); }
  });
  /* ================= P1 lane (BACK z 40): bow port row ================= */
  S.back({ z: 40, name: 'P1 bow row', bbox: [12, 19, 46, 24.2] }, function (g) { N.ghost(g, 0.4, function () { N.jetFront(g, 19, FD, { type: 'E', far: 0.32 }); N.jetFront(g, 29.5, FD, { type: 'E', cover: true, far: 0.32 }); N.jetFront(g, 39, FD, { type: 'EA', far: 0.32 }); }); });
  /* deck marks seen edge-on: catapult slots, JBD hinge plates, wires' sheave covers, hatches, El 4 ghost */
  S.back({ z: 41, name: 'deck marks', bbox: [0, 18.9, 333, 20.2], minPx: 4 }, function (g) {
    g.line(10, 19.02, 109, 19.02, { stroke: '#1a1f26', lw: 'fine' }); g.line(146, 19.02, 262, 19.02, { stroke: '#1a1f26', lw: 'fine' });
    [[124, 4.3], [259, 4.3], [278, 4.3]].forEach(function (j) { g.rect(j[0], 19, j[1], 0.05, '#5a6068'); });
    [90, 232].forEach(function (x) { g.rect(x - 2.6, 19, 5.2, 0.04, '#e8cf3a'); });
    g.rect(235.2, 19, 1.6, 0.07, '#6a7076');
    g.rect(N.EL4.x0, 19.0, N.EL4.x1 - N.EL4.x0, 0.9, { stroke: '#f4f4ee', lw: 'fine', dash: [6, 5] });
    if (g.px > 7) for (var i = 0; i < 9; i++) g.rect(329.2 + (i % 3) * 0.9, 18.9 - i * 0.02 - (i % 3) * 0.4, 0.5, 0.12, i % 2 ? '#f1f1ea' : '#cf2f27');
  });
  /* ================= dynamic far traffic ================= */
  S.mid({ z: 12, name: 'E-2 hummer hole', bbox: [236, 19, 258, 25.6] }, function (g, t) { N.ghost(g, GH, function () { N.e2(g, 238.6, FD, { far: AFT_FAR, fold: 1, prop: 1, dome: t * XS.TAU / 10 }); }); });
  S.emitter({ kind: 'exhaust', x: 249, y: 22.2, rate: 6, life: 1.6, vel: [4, 0.2], size: 0.3, grow: 1.5, color: '#e9eef0', alpha: 0.25, minPx: 5, band: 'mid', z: 11 });
  N.guard = S.frame(function (t) { var a = t * XS.TAU / 90; var x = 338 + 24 * cos(a), y = 44 + 5 * sin(a), m = N.mobHelo && N.mobHelo(t); if (m) { x = XS.lerp(x, m[1], m[0]); y = XS.lerp(y, m[2], m[0]); } return [x, y, 0.03 * sin(t * 0.8)]; }, { bbox: [300, 8, 372, 56] });
  S.mid({ z: 2, name: 'plane guard helo', frame: N.guard }, function (g, t) { var d = sin(t * XS.TAU / 90) > 0 ? -1 : 1; N.helo(g, 0, 0, { face: d, rotor: 1, far: 0.3, scale: 0.8, pivot: [5, 2], door: true }); });
  S.mid({ z: 2, name: 'high E-2', bbox: false, minPx: 0, maxPx: 12 }, function (g, t) { var u = XS.loop(t, 90, 0.25); if (g.view.y1 < 62) return; N.e2(g, 380 - u * 430, 68, { far: 0.5, scale: 0.42, fold: 0, prop: 1, pivot: [8, 3] }); });

  /* ================= P2 lane (FRONT): port edge things above deck level ================= */
  S.front({ z: 10, name: 'P2 lens + LSO platform', bbox: [198, 17, 292, 22.5] }, function (g) {
    // IFLOLS
    g.rect(199.6, 19, 0.8, 0.3, F('#59606a', 'fine')); g.rect(199.75, 19.3, 0.5, 1.8, F('#30343c', 'fine')); g.rect(200.25, 20.1, 0.3, 0.08, '#30343c');
    if (g.px > 16) { for (var i = 0; i < 12; i++) g.rect(199.82, 19.36 + i * 0.14, 0.36, 0.1, i < 2 ? '#e23a2a' : '#5a5030'); g.circle(200, 20.25, 0.07, '#ffbf3a'); g.circle(200.4, 20.14, 0.045, '#3fd06a'); g.circle(199.6, 20.14, 0.045, '#3fd06a'); }
    // LSO platform: windscreen, console, escape net
    g.rect(N.LSO.x0, 18.75, 4.5, 0.25, F('#4a4f56', 'fine')); g.rect(N.LSO.x0 - 0.05, 19, 0.12, 2.4, F('#59606a', 'fine')); g.rect(N.LSO.x0 + 0.07, 19.5, 0.05, 1.9, { fill: C.glass, alpha: 0.7 }); g.rect(N.LSO.x0 - 0.1, 21.35, 0.9, 0.08, F('#59606a', 'hair'));
    g.rect(284.6, 19, 0.9, 0.95, F('#59606a', 'fine')); if (g.px > 14) { K.screen(g, 284.68, 19.5, 0.74, 0.38, { kind: 'lines', seed: 3 }); g.circle(284.85, 19.3, 0.05, N.deckGreen && !N.deckGreen() ? '#e23a2a' : '#3fd06a'); }
    // LSO escape net: it projects OUTBOARD from the port deck edge (towards the viewer), so in elevation it is only a thin sagging band
    // hung just under the deck-edge lip, not a hammock inside the gallery room
    g.rect(284.0, 18.62, 7.4, 0.12, F('#59606a', 'hair'));
    g.path(function (c) { c.moveTo(284.2, 18.62); c.quadraticCurveTo(287.8, 18.5, 291.3, 18.62); c.lineTo(291.3, 18.56); c.quadraticCurveTo(287.8, 18.42, 284.2, 18.56); c.closePath(); }, F('#b98a4a', 'hair'));
    if (g.px > 14) for (i = 0; i < 12; i++) { var nx = 284.5 + i * 0.6; g.line(nx, 18.6, nx + 0.3, 18.56 - 0.06 * Math.sin(PI * (nx - 284.2) / 7.1), { stroke: INK, lw: 'hair' }); }
  });

  /* ================= DECK CROWD ================= */
  var Y = FD;
  // Z01 bow: fuelling A6, plane captains, ordies arming the Street jet, handlers
  N.crew([
    ['P', 56.3, Y, 'kneel', 1, 'Nozzleman', 'Holding the fuelling nozzle and its deadman switch under the nose of the jet.', { prop: 'hose' }], ['P', 58.4, Y, 'haul', -1, 'Fuels crew', 'Tending the hose from the catwalk station.'], ['P', 60.4, Y, 'inspect', 1, 'Fuels crew', 'Holding a sample jar to the light: "clear and bright".', { prop: 'bottle' }],
    ['N', 26, Y, 'reach', -1, 'Plane captain', 'Polishing the canopy of his jet.'], ['N', 36.6, Y, 'crouch', 1, 'Plane captain', 'Checking a tie-down chain.'], ['N', 68, Y, 'inspect', -1, 'Plane captain', 'Walking round his aircraft before the next event.', { prop: 'clipboard' }], ['N', 71.5, Y, 'reach', 1, 'Plane captain', 'Pulling a red intake cover.'],
    ['R', 45.8, Y, 'push', 1, 'Aviation ordnanceman', 'Bringing a skid of 500-pounders to the jet in the Street.'], ['R', 47.6, Y, 'reach', 1, 'Aviation ordnanceman', 'One of four shouldering a bomb up to the pylon on the count of three.'], ['R', 48.5, Y, 'reach', -1, 'Aviation ordnanceman', '"One, two, three, UP."'],
    ['R', 49.3, Y, 'crouch', -1, 'Ordnance team leader', 'Watching the rack hooks close on the bomb lugs.'], ['R', 51.2, Y, 'pointUp', -1, 'Ordnance QA', 'Inspecting the sway braces and the arming wire.', { costume: N.cos('R', 77, { tabard: '#30343c' }) }], ['R', 43.2, Y, 'stand', 1, 'Aviation ordnanceman', 'Minding the skid.'],
    ['B', 16.5, Y, 'kneel', 1, 'Plane handler', 'Putting on a ninth chain: the bow is the windiest place on the ship.'], ['B', 31.8, Y, 'carryStand', -1, 'Plane handler', 'Carrying chocks to the next spot.', { carry: 'box', carryColor: C.gse }], ['G', 41.4, Y, 'crouch+inspect', 1, 'Squadron troubleshooter', 'Head inside an open panel on the Prowler.'],
    ['W', 22.5, Y, 'write', 1, 'Safety observer', 'Pacing the bow with a whistle and a clipboard.', { prop: 'clipboard' }], ['A', 62.6, Y, 'inspect', -1, 'Pilot', 'Pre-flight walk-round: tugging on a missile to see that it is locked.']
  ], { z: 52 });
  // Z02 midships: directors, handlers, bomb farm, FOD line waiting at the foul line
  N.crew([
    ['R', 178.6, Y, 'kneel', 1, 'Aviation ordnanceman', 'Fitting a fuze to a bomb in the bomb farm.'], ['R', 182.4, Y, 'push', 1, 'Aviation ordnanceman', 'Rolling a skid off the weapons elevator.'], ['R', 187.8, Y, 'talk', -1, 'Ordnance chief', 'Reading out the load plan for the next event.', { prop: 'clipboard' }], ['R', 191.2, Y, 'carryStand', -1, 'Aviation ordnanceman', 'Two carry a missile at waist height.', { carry: 'pipe', carryHow: 'hands', carryColor: '#eef0ec' }], ['R', 193.9, Y, 'carryStand', -1, 'Aviation ordnanceman', 'The other end of the missile.', { carry: 'pipe', carryHow: 'hands', carryColor: '#eef0ec' }],
    ['P', 131.2, Y, 'haul', 1, 'Fuels crew', 'Dragging a hose out of the catwalk at station 2.'], ['P', 133.6, Y, 'stand', -1, 'Fuels crew', 'Waiting for the director to wave the hose across.'],
    ['G', 143.6, Y, 'crouch+inspect', -1, 'Squadron troubleshooter', "Engine door open on the Prowler: checking a start-air connection."], ['G', 145.2, Y, 'reach', -1, 'Squadron troubleshooter', 'Passing up a torch.', { prop: 'torch' }], ['N', 138.5, Y, 'wave', 1, 'Plane captain', 'Whirling two fingers: start number two.'],
    ['B', 170.2, Y, 'sit', 1, 'Tractor driver', 'Cannot leave the tractor while aircraft are moving.', { at: [171.6, Y + 0.48] }], ['N', 174.4, Y, 'scrub', 1, 'Plane captain', 'Wiping hydraulic fluid off the deck under her jet.'], ['W', 168.5, Y, 'inspect', -1, 'Safety observer', 'Watching the elevator edge.', { prop: 'clipboard' }]
  ], { z: 52 });
  for (var i = 0; i < 8; i++) S.person({ costume: N.cos('YGBPRNWG'[i], 300 + i), at: (function (i) { return function (t) { var w = XS.loop(t + i * 7, 41); return [150.5 + i * 0.75 + (w > 0.6 && w < 0.8 ? 1.6 * Math.sin(PI * (w - 0.6) / 0.2) * (i % 2 ? 1 : -1) : 0.12 * Math.sin(t * 0.4 + i)), Y]; }; })(i), facing: i % 3 ? -1 : 1, z: 54, role: 'FOD walker', note: 'Waiting behind the foul line. Between events everyone walks the deck shoulder to shoulder looking for anything an engine could swallow.', pose: (function (i) { return function (t) { var w = XS.loop(t + i * 7, 41), c = XS.loop(t + i * 3, 17); if (w > 0.6 && w < 0.8) return { pose: 'walk', u: t * 1.3 }; return c < 0.15 ? 'crouch' : c > 0.45 && c < 0.62 ? (i % 2 ? 'talk' : 'listen') : i % 4 === 0 ? 'talk' : 'stand'; }; })(i) });
  // Z04 / Z05: crash crew, gear crew, patio, COD passengers
  N.crew([
    ['V', 257.2, Y, 'stand', 1, 'Crash rescueman', 'In an aluminised proximity suit, ready to walk into a fire and pull the pilot out.'], ['V', 258.0, Y, 'attention', -1, 'Crash rescueman', 'The second "hot-suit man".'], ['R', 263.6, Y, 'lean', -1, 'Crash and salvage crew', 'Standing by the P-25 fire truck.'], ['R', 228.2, Y, 'sit', -1, 'Crane operator', 'Tilly\'s driver.', { at: [228, Y + 2.2] }],
    ['G', 244.2, Y, 'kneel', 1, 'Hook runner', 'Kneeling behind the foul line, ready to sprint out and free the wire.'], ['G', 262.2, Y, 'kneel', 1, 'Arresting gear crew', 'Watching wire No.2 for broken strands.'], ['G', 268.9, Y, 'lever', -1, 'Deck-edge operator', 'Works the retract lever that pulls the wire back after every trap.'], ['B', 269.9, Y, 'phone', -1, 'Phone talker', '"Gear set, two-seven-zero, Hornet. Clear deck."'],
    ['N', 240.6, Y, 'reach', 1, 'Plane captain', 'Checking the Hawkeye\'s nose-gear pin.'], ['N', 252.5, Y, 'stand', -1, 'Plane captain', 'Keeping clear of the propeller arc.'], ['G', 254.4, Y, 'pointUp', -1, 'Squadron troubleshooter', 'Listening to the port engine.'], ['W', 246.5, Y, 'stand', 1, 'Safety observer', 'Nobody walks through a propeller arc on her watch.'],
    ['W', 277.2, Y, 'wave', 1, 'Air transfer officer', 'Leading the COD passengers to the island.'], ['S', 278.4, Y, 'walk', -1, 'Passenger', 'First time on a carrier. White cranial, float coat, wide eyes.', { costume: N.cos('W', 61, { top: '#59606a' }) }], ['S', 279.4, Y, 'stand', -1, 'Passenger', 'Waiting to be led across the deck.', { costume: N.cos('W', 62, { top: '#7a5a48' }) }], ['S', 280.3, Y, 'photo', 1, 'Passenger', 'Sneaking a photograph.', { costume: N.cos('W', 63, { top: '#3f5f88' }) }],
    ['B', 281.4, Y, 'carryStand', -1, 'Plane handler', 'Unloading orange mail sacks from the Greyhound.', { carry: 'sack', carryColor: '#e8762a' }], ['B', 282.5, Y, 'reach', -1, 'Plane handler', 'Mail call tonight.'], ['N', 266.5, Y, 'inspect', 1, 'Plane captain', 'Checking the COD\'s tyres.'],
    ['G', 300.3, Y + 1.9, 'reach', -1, 'Helicopter mechanic', 'On a work stand at the folded rotor head.'], ['G', 303.5, Y, 'crouch', -1, 'Helicopter mechanic', 'Tool check: every spanner back in its foam cut-out.', { prop: 'toolbox' }], ['P', 300.8, Y, 'stand', 1, 'Fuels crew', 'At fuel station 4.'],
    ['B', 310.5, Y, 'kneel', -1, 'Plane handler', 'Chaining down the stern row.'], ['N', 316.2, Y, 'scrub', -1, 'Plane captain', 'Salt spray reaches even here.']
  ], { z: 52 });
  S.person({ name: 'Lt Cdr Dana Ruiz', role: 'Arresting gear officer ("Hook")', note: function (t) { return N.deckGreen && N.deckGreen() ? 'Squeezing the deadman switch: while she holds it the deck status is green.' : 'Foul deck: thumb off the deadman until the landing area is clear.'; }, costume: N.cos('Y', 41), at: [268, Y], facing: 1, z: 53, pose: function () { return N.deckGreen && N.deckGreen() ? 'pointUp' : 'lookout'; } });
  S.person({ role: 'Aircraft director', note: 'Waiting behind the foul line to take the next trapped jet.', costume: N.cos('Y', 42), at: [232.5, Y], facing: 1, z: 53, pose: function (t) { var tt = N.trapT ? N.trapT() : 0; return tt > 7.6 && tt < 13 ? 'wave' : 'stand'; } });
  /* island watch */
  var L = LV.map(function (y) { return y + 0.16; });
  N.crew([
    ['R', 200.3, L[0], 'sit', 1, 'Crash and salvage crew', 'In the crash shack between events, proximity suits on the hooks behind.', { at: [200.4, L[0]] }], ['R', 201.6, L[0], 'sit+drink', 1, 'Crash and salvage crew', 'Coffee, boots on.'], ['R', 202.8, L[0], 'sit+read', -1, 'Crash and salvage crew', 'Studying the aircraft rescue diagrams.'],
    ['Y', 208.1, L[0], 'point', 1, 'Aircraft Handling Officer ("the Handler")', 'Moving a template on the Ouija board: every aircraft on the deck and in the hangar is on this table.', { name: 'Cdr Marcus Bell' }], ['Y', 210.1, L[0], 'reach', -1, 'Handler\'s assistant', 'Putting a wing-nut on a template: that jet needs fuel.'],
    ['B', 206.2, L[0], 'phone', 1, 'Phone talker', 'On the line to the elevator operators.'], ['B', 211.4, L[0], 'phone', -1, 'Phone talker', 'On the line to the hangar deck.'], ['B', 214.2, L[0], 'write', -1, 'Phone talker', 'Chalking up the next spot.'],
    ['W', 217.9, L[0], 'stand', -1, 'Hospital corpsman', 'Flight-deck battle dressing station.', { costume: N.cos('W', 71, { tabard: '#f1f1ea', stripe: '#cf2f27' }) }], ['W', 219.3, L[0], 'inspect', -1, 'Hospital corpsman', 'Checking the trauma bag.', { costume: N.cos('W', 72, { stripe: '#cf2f27' }) }],
    ['S', 210.5, L[1], 'crouch+inspect', 1, 'Electronics technician', 'Test set clipped to a radar cabinet.', { prop: 'tool' }],
    ['S', 201.2, L[2], 'write', -1, 'Aerographer\'s mate', 'Plotting the afternoon weather chart.'], ['S', 204.8, L[2], 'reach', -1, 'Aerographer\'s mate', 'Filling a weather balloon.'], ['S', 215.5, L[2], 'reach', 1, 'Signalman', 'Bending a flag onto the halyard from the flag bag.'],
    ['K', 201.4, L[3], 'sit+write', 1, 'Captain\'s yeoman', 'Night orders for the captain\'s signature.'], ['S', 212.4, L[3], 'write', -1, 'Quartermaster', 'Laying off the next course on the chart.'],
    ['K', 201.5, L[4], 'sit', -1, 'Rear admiral', 'The strike group commander in the blue chair.', { name: 'RAdm Helen Okafor' }], ['K', 204.6, L[4], 'point', 1, 'Staff officer', 'Briefing the next launch.'], ['K', 208.4, L[4], 'listen', -1, 'Staff officer', 'Flag operations.'], ['S', 197.6, L[4], 'lookout', -1, 'Lookout', 'Port bridge wing.', { prop: 'binoculars' }],
    ['S', 201.2, L[5], 'steer', -1, 'Helmsman', 'Steering 100,000 tons with a wheel the size of a dinner plate.'], ['S', 202.9, L[5], 'lever', -1, 'Lee helm', 'Engine order telegraph: rings the speed down to the throttlemen.'], ['K', 199.3, L[5] + 0.3, 'sit', -1, 'Commanding officer', 'In the captain\'s chair on the port side of the bridge.', { name: 'Capt James Whitlock' }],
    ['K', 204.2, L[5], 'lookout', -1, 'Officer of the deck', 'Responsible for the ship; binoculars on the bow.', { prop: 'binoculars' }], ['K', 206.3, L[5], 'point', -1, 'Conning officer', '"Steady as she goes."'], ['S', 209.2, L[5], 'write', 1, 'Quartermaster of the watch', 'Dividers on the chart; a fix every few minutes.'],
    ['S', 212.4, L[5], 'phone', -1, 'Boatswain\'s mate of the watch', 'Bosun\'s pipe and the 1MC microphone.'], ['S', 198, L[5], 'lookout', -1, 'Lookout', 'On sound-powered phones.', { prop: 'binoculars' }],
    ['Y', 217.4, L[6] + 0.42, 'sit', 1, 'Air Boss', 'Runs everything that flies within sight of the ship, from the left-hand chair in Pri-Fly.', { name: 'Cdr Aaron Stokes' }], ['Y', 222.2, L[6] + 0.42, 'sit+phone', 1, 'Mini Boss', 'The assistant air officer, on the radio to the pattern.'],
    ['S', 215.2, L[6], 'write', 1, 'Status board keeper', 'Writes backwards on the glass so the Boss can read it from the other side.'], ['S', 220.2, L[6], 'phone', 1, 'Phone talker', 'Repeats the deck status to the LSOs.'], ['S', 224.4, L[6], 'lookout', 1, 'Spotter', 'Counts gear, flaps and hook on every aircraft in the groove.', { prop: 'binoculars' }], ['S', 213.2, L[6], 'listen', 1, 'Phone talker', 'On the line to Flight Deck Control.'],
    ['S', 200.4, L[6], 'reach', -1, 'Signalman', 'At the signal lamp on the auxiliary conn.'], ['S', 204.4, L[6], 'lookout', -1, 'Signalman', 'On the "big eyes" binoculars.']
  ], { z: 50 });
});
