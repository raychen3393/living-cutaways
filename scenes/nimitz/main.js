/* ============================================================================================
   USS NIMITZ (CVN-68) — centreline section seen from port, BOW ON THE LEFT.  x = 0 at the bow edge of the
   flight deck, y = 0 at the waterline, metres.  See dossiers/nimitz.md.
   main.js      : shared namespace XS.sc_nimitz (ALL geometry + helpers), clocks/state, sky, sea, hull poché, room shells
   craft.js     : aircraft / vehicle / weapon drawing helpers (N.hornet, N.e2, N.helo, N.tractor ...)
   z-deck.js    : flight deck fixtures, parked aircraft, island + masts, deck crowd
   mech-cat.js  : Catapult 1 (trough, pistons, JBD, launch aircraft, accumulator, launch team) + action "launch"
   mech-trap.js : recovery (trap aircraft, wires, arresting engines, LSOs, lens) + action "trap"
   mech-elev.js : aircraft elevators (El 2 animated) + weapons elevators + action "elevator"
   z-hangar.js  : hangar bays, fo'c'sle, forward block, jet shop, fantail
   z-gallery.js : gallery deck rooms (ready rooms, CDC, wardroom, aft gallery)
   z-decks.js   : 2nd and 3rd decks (berthing, galleys, medical, services)
   z-below.js   : magazines, JP-5, reactor schematics, machinery rooms, shafts, propellers, steering
   stories.js   : nav graph, wanderers, stories, action "gq"
   labels.js    : hotspots and zone captions
   ============================================================================================ */
(function () {
  var N = XS.sc_nimitz = {};
  /* ---------------- deck levels (y of top of plating) ---------------- */
  N.FD = 19.0; N.GAL = 16.2; N.L02 = 13.5; N.L01 = 10.8; N.HD = 8.0; N.D2 = 5.2; N.D3 = 2.4; N.D4 = -0.4; N.D5 = -3.2; N.D6 = -6.0; N.IB = -9.5; N.KEEL = -11.3;
  N.GALTOP = 18.75; N.HANGTOP = 15.7; N.LEN = 332.8; N.RAMP = 328.0; N.HX0 = 62; N.HX1 = 270;
  N.T = 0.12;                                   // ordinary deck / bulkhead plate
  N.BH = [13, 22, 34, 46, 58, 70, 82, 96, 110, 124, 138, 152, 166, 180, 194, 208, 222, 236, 250, 264, 278, 292, 306, 318];
  /* ---------------- hull profile ---------------- */
  N.STEM = [[0, 19], [0.6, 18], [1.9, 15], [3.6, 12], [5.8, 9], [8.2, 6], [10.6, 3], [13, 0], [14.4, -2.5], [14.2, -4.5], [12, -6.2], [11.4, -7.4], [12.6, -8.8], [15.5, -10.4], [20, -11.3]];
  // aft of x 240 the cut is jogged to the shaft plane: the section bottom is the starboard buttock line (see STATUS.md)
  N.RUN = [[240, -11.3], [262, -9.5], [280, -6.0], [296, -3.0], [312, -1.5], [330, 0]];
  N.STERN = [[330, 0], [330.5, 8], [330.5, 13.5], [331.4, 16.2], [332.8, 17.6], [330.5, 18.7], [328, 19]];
  function interp(pts, v, ki, vi) { var i; if (v <= Math.min(pts[0][ki], pts[pts.length - 1][ki])) return pts[pts[0][ki] < pts[pts.length - 1][ki] ? 0 : pts.length - 1][vi];
    for (i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1]; if ((v >= a[ki] && v <= b[ki]) || (v <= a[ki] && v >= b[ki])) { if (a[ki] === b[ki]) return a[vi]; return a[vi] + (b[vi] - a[vi]) * (v - a[ki]) / (b[ki] - a[ki]); } }
    return pts[pts[0][ki] > pts[pts.length - 1][ki] ? 0 : pts.length - 1][vi]; }
  N.bowX = function (y) { return y >= 19 ? 0 : y <= -11.3 ? 20 : interp(N.STEM, y, 1, 0); };          // x of the stem at height y
  N.bottomY = function (x) { if (x < 11.4) return 19; if (x < 20) return interp(N.STEM.slice(11), x, 0, 1); if (x <= 240) return N.KEEL; if (x <= 330) return interp(N.RUN, x, 0, 1); return 19; };
  N.sternX = function (y) { if (y <= -11.3) return 240; if (y <= 0) return interp(N.RUN, y, 1, 0); if (y <= 8) return 330 + 0.5 * y / 8; if (y <= 13.5) return 330.5; if (y <= 16.2) return 330.5 + 0.9 * (y - 13.5) / 2.7; return 331.4 + 1.4 * Math.min(1, (y - 16.2) / 1.4); };
  N.hullPath = function (c) { var i, p; c.moveTo(0, 19); for (i = 1; i < N.STEM.length; i++) c.lineTo(N.STEM[i][0], N.STEM[i][1]); for (i = 0; i < N.RUN.length; i++) c.lineTo(N.RUN[i][0], N.RUN[i][1]); for (i = 1; i < N.STERN.length; i++) c.lineTo(N.STERN[i][0], N.STERN[i][1]); c.closePath(); };
  N.hullClip = function (g) { g.clip(function (c) { N.hullPath(c); }); };
  /* ---------------- flight deck features (x along deck) ---------------- */
  N.CAT = { x0: 6.0, x1: 105.0, bat: 103.0, end: 8.6, cy: 18.30, floor: 17.70, jbd: 120.0, jbdLen: 4.3, bubble: 74.0, edge: 84 };
  N.EL = [{ x0: 96.0, x1: 121.9 }, { x0: 146.0, x1: 171.9 }, { x0: 240.0, x1: 265.9 }];   // El 1..3 (starboard, far side)
  N.EL4 = { x0: 262, x1: 287.9 };
  N.ISL = { x0: 199, x1: 225, levels: [19.0, 21.9, 24.8, 27.7, 30.6, 33.5, 36.4, 39.3],
    out: [199, 19, 199, 27.7, 198, 27.7, 198, 30.6, 196.8, 30.6, 196.8, 36.2, 198.2, 39.3, 221, 39.3, 223.5, 36.4, 226.5, 36.4, 226.5, 33.5, 225, 33.5, 225, 19] };
  N.WIRES = [279.0, 266.8, 254.6, 242.4];                     // No.1 (aftmost) .. No.4
  N.LENS = 200; N.LSO = { x0: 284, x1: 288.5 }; N.HOOKX = 260.7; N.GS = 0.0612;
  N.DIV = [131, 201];                                         // hangar divisional doors
  N.WEL = { fl: [82.5, 86], fu: [88.5, 91.5], al: [242.5, 246], au: [230.5, 233.5], mu: [184.5, 187.5] };   // weapons elevator trunks
  N.SHAFT = [{ gx: 173, gy: -6.2, px: 296.5, py: -7.0 }, { gx: 229, gy: -6.5, px: 304.5, py: -7.2 }];       // gear centre → propeller centre
  N.shaftY = function (i, x) { var s = N.SHAFT[i]; return s.gy + (s.py - s.gy) * (x - s.gx) / (s.px - s.gx); };
  N.PROPR = 3.8; N.RUD = { x0: 309.0, x1: 315.7, stock: 311.2, bot: -10.4 };
  /* ---------------- palette ---------------- */
  var C = N.C = { poche: '#2a3440', hull: '#8e979c', hullSh: '#6f787e', deck: '#3b3f45', hang: '#d5d9d6', deckRed: '#7b3a32', anti: '#7a2f2a', soft: '#dfe4dc', mach: '#cdd3d2', cream: '#ece4cc', berth: '#cdd8cc',
    med: '#eef2ee', dark: '#141c28', voidc: '#aab2b3', tile: '#3f5f88', tileG: '#8db59d', nonskid: '#555a61', ac: '#9aa3a8', acLo: '#b4bcbf', acSh: '#7b848a', gse: '#e2b21c',
    jy: '#f2c81e', jg: '#2e8b4a', jb: '#2a5fb0', jp: '#7a3e9d', jr: '#cf2f27', jbr: '#7a5230', jw: '#f1f1ea', silver: '#c9ced2', olive: '#6b7044', khaki: '#b9a878', cover: '#2a3555',
    steam: '#f4f6f5', jp5: '#d9c36a', hot: '#e06a3a', cold: '#6a5fb8', stm: '#f0d8dc', feed: '#3f7fc4', sw: '#3d9a6a', fire: '#c92a2a', chill: '#7fc4e0', oil: '#d9b13a',
    sea: ['#1f4e79', '#173e63', '#102f4f', '#0b2238'], sky: ['#5d9fd0', '#8dbfe0', '#b9d9ea', '#dcebf0'], far: '#a9b4ba', glass: '#9cc7d6' };
  N.farTone = function (c, k) { return XS.col.mix(c, '#cfe0ea', k == null ? 0.14 : k); };
  /* ---------------- small drawing helpers shared by every part ---------------- */
  N.plate = function (g, x0, y0, x1, y1, th) { g.line(x0, y0, x1, y1, { stroke: C.poche, lwWorld: th || N.T, minLw: 1, cap: 'butt' }); };
  N.deckLine = function (g, y, x0, x1, th) { th = th || N.T; N.plate(g, x0, y - th / 2, x1, y - th / 2, th); };
  // interior shell of one compartment: wall, floor finish, ceiling shadow, overhead services at close zoom
  N.shell = function (g, x0, x1, y0, y1, o) { o = o || {}; var w = x1 - x0, h = y1 - y0, i, x, wall = o.wall || C.soft;
    g.rect(x0, y0, w, h, wall); if (o.dado) g.rect(x0, y0, w, o.dadoH || 1.0, o.dado);
    g.rect(x0, y0, w, 0.07, o.floor || C.deckRed);
    if (!o.dark) g.shade(x0, y1 - 0.4, w, 0.4, 0.13);
    if (g.px > 9 && !o.bare) { var cols = [C.fire, C.chill, '#b9bfc0', C.sw, C.oil], n = g.px > 22 ? 4 : 2;
      for (i = 0; i < n; i++) g.line(x0, y1 - 0.08 - i * 0.07, x1, y1 - 0.08 - i * 0.07, { stroke: o.dark ? '#2c3a50' : cols[(i + ((x0 * 7) | 0)) % 5], lw: g.px > 40 ? 1.6 : 1 });
      if (!o.dark && !o.nolight) for (x = x0 + 1.5; x < x1 - 0.8; x += 3.2) { g.rect(x, y1 - 0.43, 1.1, 0.07, '#fbfbe6'); if (g.px > 30) g.rect(x, y1 - 0.43, 1.1, 0.07, { stroke: XS.INK, lw: 'hair' }); } }
  };
  N.wtDoor = function (g, x, y, o) { o = o || {}; g.rrect(x - 0.33, y + 0.25, 0.66, 1.68, 0.2, { fill: o.color || '#b9c2c2', stroke: XS.INK, lw: 'fine' }); if (g.px > 18) { g.circle(x, y + 1.1, 0.12, { stroke: XS.INK, lw: 'hair' }); g.dots([x - 0.27, y + 0.6, x + 0.27, y + 0.6, x - 0.27, y + 1.6, x + 0.27, y + 1.6, x - 0.27, y + 1.1, x + 0.27, y + 1.1], 0.03, XS.INK); g.rect(x - 0.08, y + 1.98, 0.16, 0.08, '#e8cf3a'); } };
  N.ladderWell = function (g, x, y0, y1, dir) { dir = dir || 1; var run = (y1 - y0) / Math.tan(68 * Math.PI / 180); XS.kit.ladder(g, x, y0, y1, { x1: x + run * dir, w: 0.5, color: '#8a9499' }); if (g.px > 14) g.line(x + dir * 0.35, y0 + 0.9, x + run * dir + dir * 0.35, y1 + 0.9, { stroke: '#d8d8d0', lw: 'fine' }); };
  N.ladderTop = function (x, y0, y1, dir) { return x + (dir || 1) * (y1 - y0) / Math.tan(68 * Math.PI / 180); };
  N.fireStn = function (g, x, y) { if (g.px < 8) return; g.rect(x - 0.3, y + 0.9, 0.6, 0.6, { fill: C.fire, stroke: XS.INK, lw: 'hair' }); g.circle(x, y + 1.2, 0.2, { fill: '#d8c9a8', stroke: XS.INK, lw: 'hair' }); g.rrect(x + 0.4, y + 0.1, 0.18, 0.6, 0.07, { fill: C.fire, stroke: XS.INK, lw: 'hair' }); };
  N.gaugeRow = function (g, x, y, n, r, seed) { for (var i = 0; i < n; i++) { g.circle(x + i * r * 2.4, y, r, { fill: '#f3f1e4', stroke: XS.INK, lw: 'hair' }); if (g.px > 30) { var a = 2.4 - XS.hash(i, seed || 1) * 1.7; g.line(x + i * r * 2.4, y, x + i * r * 2.4 + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, { stroke: '#b02a20', lw: 'hair' }); } } };
  // berthing racks seen broadside: stacks of 3 (1.98 x 0.66 m), tiers 0.7 m apart, curtains; o.red = night lighting
  N.RACK = [0.32, 1.02, 1.72];
  N.racks = function (g, x0, x1, y, o) { o = o || {}; var x, k = 0, cur = o.curtain || '#2f4f86', fr = '#9aa4a8';
    for (x = x0; x + 1.98 <= x1; x += (k % 3 === 2 ? 2.75 : 2.05), k++) { var sd = XS.hash(x, 7);
      g.rect(x, y, 0.06, 2.3, fr); g.rect(x + 1.92, y, 0.06, 2.3, fr); g.rect(x, y + 2.24, 1.98, 0.06, fr);
      for (var i = 0; i < 3; i++) { var ty = y + N.RACK[i]; g.rect(x, ty - 0.12, 1.98, 0.12, { fill: '#7d878c', stroke: XS.INK, lw: 'hair' }); g.rect(x + 0.05, ty, 1.88, 0.1, '#d9dde0');
        var shut = XS.hash(x * 3 + i, 11); if (shut > 0.35) { var cw = shut > 0.7 ? 1.88 : 1.88 * (shut - 0.2); g.rect(x + 0.05, ty + 0.1, cw, 0.5, { fill: cur, alpha: 0.92 }); if (g.px > 20) for (var c = x + 0.25; c < x + cw; c += 0.3) g.line(c, ty + 0.12, c, ty + 0.58, { stroke: '#22365e', lw: 'hair' }); }
        if (g.px > 26) { g.rect(x + 1.75, ty + 0.45, 0.12, 0.06, o.red ? '#ff6a5a' : '#fff6c8'); } }
      if (g.px > 22) { g.rect(x + 0.2, y, 0.25, 0.14, '#2a2a2a'); g.rect(x + 0.55, y, 0.25, 0.14, '#4a3a2a'); if (sd > 0.6) g.rect(x + 1.3, y + 1.3, 0.4, 0.4, { fill: '#e9e2cc', stroke: XS.INK, lw: 'hair' }); if (sd < 0.25) g.line(x + 0.6, y + 2.25, x + 0.6, y + 1.7, { stroke: '#c84', lw: 1 }); } }
    if (o.red) g.rect(x0, y, x1 - x0, 2.6, { fill: '#c81e1e', alpha: 0.18 }); };
  // console row: n desks with screens
  N.consoles = function (g, x0, n, pitch, y, o) { o = o || {}; for (var i = 0; i < n; i++) { var x = x0 + i * pitch, w = o.w || 1.1;
    g.rect(x, y, w, 0.78, { fill: o.color || '#3a4656', stroke: XS.INK, lw: 'fine' }); g.poly([x, y + 0.78, x + w, y + 0.78, x + w - 0.05, y + 1.45, x + 0.05, y + 1.45], { fill: '#2a3442', stroke: XS.INK, lw: 'fine' });
    if (g.px > 6) XS.kit.screen(g, x + 0.12, y + 0.86, w - 0.24, 0.5, { kind: o.kinds ? o.kinds[i % o.kinds.length] : 'radar', seed: i + (o.seed || 0) }); } };
  // mess tables with swing-arm seats (table 1.2 x 0.75 m)
  N.messTables = function (g, x0, x1, y, pitch, o) { o = o || {}; for (var x = x0; x + 1.2 <= x1; x += pitch) { g.rect(x + 0.55, y, 0.1, 0.72, '#8a9296'); g.rect(x, y + 0.72, 1.2, 0.06, { fill: o.top || '#c8ccc4', stroke: XS.INK, lw: 'hair' });
      [-0.25, 1.45].forEach(function (s) { g.line(x + 0.6, y + 0.2, x + s, y + 0.2, { stroke: '#8a9296', lw: 1 }); g.rect(x + s - 0.18, y + 0.42, 0.36, 0.06, '#3f5f88'); g.rect(x + s - 0.03, y + 0.2, 0.06, 0.22, '#8a9296'); });
      if (g.px > 14 && !o.bare) { var hs = XS.hash(x, 3);   // compartment trays with food, cups, the odd cranial or ketchup bottle
        [0.08, 0.68].forEach(function (tx, j) { if (XS.hash(x * 2 + j, 9) < 0.15) return; g.rect(x + tx, y + 0.78, 0.44, 0.035, { fill: j ? '#c9b28a' : '#9aa7b0', stroke: XS.INK, lw: 'hair' });
          if (g.px > 30) { g.ellipse(x + tx + 0.12, y + 0.83, 0.07, 0.03, ['#c98a3a', '#e9e2cc', '#7a9a3a'][(XS.hash(x, j + 4) * 3) | 0]); g.ellipse(x + tx + 0.3, y + 0.83, 0.08, 0.035, ['#b8452a', '#d9b15a', '#f1e6c8'][(XS.hash(x, j + 7) * 3) | 0]); }
          g.rect(x + tx + (j ? -0.08 : 0.46), y + 0.78, 0.07, 0.11, j ? '#3f76b8' : '#f1f1ea'); });
        if (hs > 0.75) { g.rect(x + 0.57, y + 0.78, 0.06, 0.16, '#b02a20'); g.rect(x + 0.585, y + 0.94, 0.03, 0.03, '#f1f1ea'); }
        if (hs < 0.12) { g.path(function (c) { c.moveTo(x + 0.45, y + 0.78); c.quadraticCurveTo(x + 0.6, y + 1.0, x + 0.75, y + 0.78); c.closePath(); }, { fill: C.jg, stroke: XS.INK, lw: 'hair' }); } } } };
  N.lockers = function (g, x, y, n, o) { o = o || {}; for (var i = 0; i < n; i++) { g.rect(x + i * 0.42, y, 0.4, o.h || 1.9, { fill: o.color || '#8f9a9e', stroke: XS.INK, lw: 'hair' }); if (g.px > 16) { g.rect(x + i * 0.42 + 0.08, y + (o.h || 1.9) - 0.3, 0.24, 0.04, '#3a424c'); g.circle(x + i * 0.42 + 0.32, y + 1.0, 0.025, '#3a424c'); } } };
  N.pipeH = function (g, x0, x1, y, d, col) { XS.kit.pipe(g, [[x0, y], [x1, y]], d, { color: col }); };

  /* ---------------- compartment table: [x0, x1, y0(deck), y1(next deck), key, title]. Shell look by key ---------------- */
  var LOOK = N.LOOK = {
    soft: { wall: C.soft, floor: C.deckRed }, mach: { wall: C.mach, floor: C.deckRed, dado: '#8f999c', dadoH: 0.9 }, cream: { wall: C.cream, floor: C.tile },
    berth: { wall: C.berth, floor: C.tile }, med: { wall: C.med, floor: C.tileG }, dark: { wall: C.dark, floor: '#0c121c', dark: true }, mess: { wall: C.cream, floor: '#4d8f93', dado: '#b9c2c4', dadoH: 0.9 },
    galley: { wall: '#e9ebe6', floor: '#a5463a', dado: '#b9c2c4', dadoH: 1.0 }, wood: { wall: '#b98d5c', floor: '#6b3f2a', dado: '#8a5f3a', dadoH: 1.1 }, voidc: { wall: C.voidc, floor: '#7d878a', bare: true },
    mag: { wall: '#eef0ec', floor: '#8a9296' }, tank: { wall: '#6f7c84', floor: '#59646b', bare: true, dark: true }, store: { wall: '#d6d3c4', floor: C.deckRed }, shop: { wall: '#d3dad8', floor: '#6a7076', dado: '#96a1a3', dadoH: 0.9 },
    white: { wall: '#eef0ea', floor: '#4a4f56' }, rust: { wall: '#7d5b47', floor: '#5a3f33', bare: true, dark: true }, rc: { wall: '#d9dcd6', floor: '#9aa0a0', bare: true }, cold: { wall: '#e9f2f5', floor: '#b9c9cf' }, red: { wall: '#5a2f33', floor: '#2f1c22', dark: true }
  };
  var G = N.GAL, HD = N.HD, D2 = N.D2, D3 = N.D3, D4 = N.D4, D5 = N.D5, D6 = N.D6, IB = N.IB;
  N.ROOMS = [
    // gallery deck
    [1.2, 5, G, 18.75, 'voidc'], [5, 105, G, 18.75, 'rust', 'Catapult 1 trough'], [105, 125, G, 18.75, 'mach', 'Launch valve room'], [125, 137, G, 18.75, 'cream', 'Ready room 1'], [137, 149, G, 18.75, 'cream', 'Ready room 2'], [149, 160, G, 18.75, 'cream', 'Ready room 3'],
    [160, 174, G, 18.75, 'dark', 'CATCC'], [174, 190, G, 18.75, 'dark', 'Combat Direction Center'], [190, 199, G, 18.75, 'dark', 'Flag plot'], [199, 226, G, 18.75, 'cream', 'Wardroom'], [226, 286, G, 18.75, 'mach', 'Arresting engines'],
    [286, 298, G, 18.75, 'soft', 'Air wing office'], [298, 304, G, 18.75, 'berth'], [304, 310, G, 18.75, 'berth'], [310, 318, G, 18.75, 'soft', 'LSO shack'], [318, 331, G, 18.75, 'soft'],
    // forward block
    [8, 46, 10.8, 16.08, 'white', "Fo'c'sle"], [3, 8, 10.8, 16.08, 'voidc'], [1.5, 46, 16.08, G - 0.12, 'voidc'], [5, 22, HD, 10.68, 'store', "Bosun's locker"], [22, 46, HD, 10.68, 'berth', 'Deck berthing'], [46, 62, HD, 10.68, 'soft'],
    [46, 54, 10.8, 13.38, 'store', 'Sail loft'], [54, 62, 10.8, 13.38, 'store', 'Paint locker'], [46, 62, 13.5, G - 0.12, 'cream', 'Staterooms'],
    // aft block
    [270, 318, HD, 13.38, 'shop', 'Jet shop'], [270, 318, 13.5, G - 0.12, 'shop', 'Avionics shops'], [318, 330.5, HD, 13.38, 'white', 'Fantail'], [318, 331.4, 13.5, G - 0.12, 'store'],
    // 2nd deck
    [9, 22, D2, HD - 0.18, 'voidc'], [22, 62, D2, HD - 0.18, 'berth', 'Berthing'], [62, 70, D2, HD - 0.18, 'med', 'Head'], [70, 88, D2, HD - 0.18, 'galley', 'Forward galley'], [88, 118, D2, HD - 0.18, 'mess', 'Mess deck'], [118, 124, D2, HD - 0.18, 'galley', 'Scullery'],
    [124, 134, D2, HD - 0.18, 'med', 'Sick call'], [134, 142, D2, HD - 0.18, 'med', 'Operating room'], [142, 154, D2, HD - 0.18, 'med', 'Ward'], [154, 160, D2, HD - 0.18, 'med', 'X-ray / lab'], [160, 166, D2, HD - 0.18, 'med', 'Dental'],
    [166, 178, D2, HD - 0.18, 'soft', 'DC Central'], [178, 188, D2, HD - 0.18, 'cream', "Ship's store"], [188, 196, D2, HD - 0.18, 'cream', 'Barber'], [196, 208, D2, HD - 0.18, 'soft', 'Post office'],
    [208, 228, D2, HD - 0.18, 'galley', 'Aft galley'], [228, 264, D2, HD - 0.18, 'mess', 'Aft mess deck'], [264, 280, D2, HD - 0.18, 'wood', 'CPO mess'], [280, 306, D2, HD - 0.18, 'berth', 'Berthing'], [306, 331, D2, HD - 0.18, 'store', 'Line store'],
    // 3rd deck
    [11, 23, D3, D2 - 0.12, 'voidc'], [23, 31, D4, D2 - 0.12, 'rust', 'Chain locker'], [31, 62, D3, D2 - 0.12, 'berth', 'Berthing'], [62, 96, D3, D2 - 0.12, 'berth', 'Air wing berthing'], [96, 110, D3, D2 - 0.12, 'shop', 'Gym'],
    [110, 124, D4, D2 - 0.12, 'mach', 'Steam accumulators'], [124, 138, D3, D2 - 0.12, 'berth', 'Berthing'], [138, 152, D3, D2 - 0.12, 'soft', 'Engineering offices'], [152, 180, D3, D2 - 0.12, 'shop', 'Machine shop'], [180, 194, D3, D2 - 0.12, 'shop', 'Electrical shop'],
    [194, 208, D3, D2 - 0.12, 'soft', 'TV studio / print shop'], [208, 222, D3, D2 - 0.12, 'cream', 'Chapel / library'], [222, 240, D3, D2 - 0.12, 'berth', 'Berthing'], [240, 244, D3, D2 - 0.12, 'soft', 'Brig'], [244, 250, D3, D2 - 0.12, 'berth'],
    [250, 264, D3, D2 - 0.12, 'galley', 'Laundry'], [264, 292, D3, D2 - 0.12, 'berth', 'Berthing'], [292, 331, D3, D2 - 0.12, 'store', 'Aft stores'],
    // 4th deck
    [12, 23, D4, D3 - 0.12, 'tank'], [31, 58, D4, D3 - 0.12, 'store', 'Dry provisions'], [58, 110, D4, D3 - 0.12, 'mag', 'Weapons shops'], [124, 138, D4, D3 - 0.12, 'store', 'Stores'], [138, 152, D4, D3 - 0.12, 'soft'], [152, 180, D4, D3 - 0.12, 'soft', 'Switchgear'],
    [180, 194, D4, D3 - 0.12, 'soft'], [194, 208, D4, D3 - 0.12, 'soft'], [208, 236, D4, D3 - 0.12, 'soft', 'Switchgear'], [236, 264, D4, D3 - 0.12, 'mag', 'Weapons shops'], [264, 292, D4, D3 - 0.12, 'mach', 'Aft JP-5 pump room'], [292, 306, D4, D3 - 0.12, 'store', 'Stores'], [306, 326, D4, D3 - 0.12, 'mach', 'Steering gear'],
    // 5th deck
    [13, 34, D5, D4 - 0.12, 'tank'], [34, 46, D5, D4 - 0.12, 'store', 'Stores'], [46, 58, D5, D4 - 0.12, 'cold', 'Reefers'], [58, 110, D5, D4 - 0.12, 'mag', 'Bomb magazine'], [110, 138, D5, D4 - 0.12, 'mach', 'JP-5 pump room'],
    [236, 264, D5, D4 - 0.12, 'mag', 'Aft bomb magazine'], [264, 296, D5, D4 - 0.12, 'tank'],
    // 6th deck
    [12, 34, D6, D5 - 0.12, 'tank'], [34, 46, D6, D5 - 0.12, 'store', 'Stores'], [46, 58, D6, D5 - 0.12, 'mach', 'Emergency diesel'], [58, 110, D6, D5 - 0.12, 'mag', 'Missile magazine'], [110, 138, D6, D5 - 0.12, 'tank'], [236, 264, D6, D5 - 0.12, 'mag', 'Aft magazine'], [264, 281, D6, D5 - 0.12, 'mach', 'Shaft alley'],
    // hold
    [14, 34, IB, D6 - 0.12, 'tank'], [34, 46, IB, D6 - 0.12, 'mach', 'Fire-pump room'], [46, 58, IB, D6 - 0.12, 'tank'], [58, 110, IB, D6 - 0.12, 'mag', 'Magazine hold'], [110, 138, IB, D6 - 0.12, 'tank'], [236, 264, IB, D6 - 0.12, 'mach', 'Shaft alley'],
    // machinery boxes (full height below the 4th deck)
    [138, 152, IB, D4 - 0.12, 'rc', 'No.1 reactor compartment'], [152, 180, IB, D4 - 0.12, 'mach', 'No.1 main machinery room'], [180, 194, IB, D4 - 0.12, 'mach', 'Auxiliary machinery'], [194, 208, IB, D4 - 0.12, 'rc', 'No.2 reactor compartment'], [208, 236, IB, D4 - 0.12, 'mach', 'No.2 main machinery room']
  ];
  N.TANKS = { jp5: [[110, 138, D6, D5 - 0.12, 0.72], [110, 138, IB, D6 - 0.12, 0.85], [264, 296, D5, D4 - 0.12, 0.6], [46, 58, IB, D6 - 0.12, 0.5]], water: [[13, 34, D5, D4 - 0.12, 0.55], [12, 34, D6, D5 - 0.12, 0.7], [14, 34, IB, D6 - 0.12, 0.8], [12, 23, D4, D3 - 0.12, 0.3]] };

  /* ---------------- trapezoid motion profile helper: distance 0..1 over dur with ramps ---------------- */
  N.trap = function (t, dur, ramp) { if (t <= 0) return 0; if (t >= dur) return 1; var v = 1 / (dur - ramp); if (t < ramp) return 0.5 * v * t * t / ramp; if (t > dur - ramp) { var r = dur - t; return 1 - 0.5 * v * r * r / ramp; } return v * (t - ramp / 2); };

  XS.registerScene({
    id: 'nimitz', title: 'USS Nimitz (CVN-68)', subtitle: 'Nimitz-class aircraft carrier at flight quarters, early 2010s. Centreline section seen from port; the bow is on the left.',
    bounds: { x0: -40, y0: -40, x1: 372, y1: 82 }, home: { x: 166, y: 29, w: 350 }, nameSet: 'modern-us', maxPx: 150, paper: '#dcebf0',
    parts: ['craft.js', 'z-deck.js', 'mech-cat.js', 'mech-trap.js', 'mech-elev.js', 'z-hangar.js', 'z-gallery.js', 'z-decks.js', 'z-below.js', 'stories.js', 'stories2.js', 'labels.js'],
    background: function (g, view, t, S) {
      // sky: seven soft bands (deep blue overhead to haze at the horizon)
      var s = C.sky, ys = [1e4, 64, 46, 32, 20, 11, 5, 0], i, cols = [s[0], XS.col.mix(s[0], s[1], 0.5), s[1], XS.col.mix(s[1], s[2], 0.5), s[2], XS.col.mix(s[2], s[3], 0.5), s[3]];
      for (i = 0; i < 7; i++) { var a = Math.max(view.y0, ys[i + 1]), b = Math.min(view.y1 + 1, ys[i]); if (b > a) g.rect(view.x0 - 1, a, view.x1 - view.x0 + 2, b - a, cols[i]); }
      if (view.y0 < 0.5) g.rect(view.x0 - 1, view.y0 - 1, view.x1 - view.x0 + 2, 0.5 - view.y0 + 1, view.y0 < -40 ? C.sea[3] : C.sea[0]);
      if (g.px < 40) {
        // far cumulus, well clear of the sea (25-58 m), drifting slowly
        if (view.y1 > 24) for (i = 0; i < 8; i++) { var cx = -260 + ((i * 113 + t * 1.2) % 900), w = 16 + (i * 29 % 20), cy = 26 + (i * 17 % 31); if (cx + w > view.x0 && cx < view.x1) XS.kit.cloud(g, cx, cy, w, { color: i % 3 ? '#f4f8f8' : '#eaf1f4', seed: i + 3 }); }
        // a low, far cloud bank on the horizon: under 3 m tall, pale, no white walls beside the stem
        if (view.y1 > 0) for (i = 0; i < 10; i++) { var bx = -240 + ((i * 89 + t * 0.6) % 880), bw = 22 + (i * 31 % 26); if (bx + bw > view.x0 && bx < view.x1) { g.push().translate(0, 0.2).scale(1, 0.2); XS.kit.cloud(g, bx, 0, bw, { color: '#e4eef2', seed: i + 11 }); g.pop(); } }
        if (view.y1 > 66) { g.line(-30, 74, 150, 79, { stroke: '#eaf3f8', lw: 2.2, alpha: 0.7 }); g.line(200, 70, 360, 77, { stroke: '#eaf3f8', lw: 1.6, alpha: 0.55 }); } }
    },
    tour: [
      { x: 166, y: 29, w: 350, title: 'A city at sea', text: 'USS Nimitz, cut along her centreline and seen from port: 332.8 m long, about 100,000 tons, around 5,000 people, two reactors, and an airfield on the roof.' },
      { x: 66, y: 16, w: 120, onEnter: function (S) { var st = S.state; if (st.catT < 12 || st.catT > 27) st.catT = 14; }, title: 'The cat shot', text: 'On Catapult 1 a Super Hornet is hooked to the shuttle. Follow the colours: yellow directs, green hooks up, white checks, and the shooter points to the bow.' },
      { x: 17, y: 16.4, w: 34, onEnter: function (S) { var st = S.state; if (st.catT < 31.5 || st.catT > 36) st.catT = 32; }, title: 'Steam under the deck', text: 'Beneath the track lie the slotted cylinders, the pistons and, at the bow, the water brakes that stop them. The steam waits in an accumulator eight decks down.' },
      { x: 255, y: 20, w: 150, onEnter: function (S) { var st = S.state; if (st.trapT < -2 || st.trapT > 9) st.trapT = 1; }, title: 'The trap', text: 'Four wires, one tailhook, two seconds. Watch the wire run out on deck and the arresting engine below swallow the energy.' },
      { x: 212, y: 34, w: 60, title: 'The island', text: 'Navigation bridge, flag bridge and Pri-Fly stacked above Flight Deck Control and its "Ouija board", under a mast full of radars. No funnel.' },
      { x: 159, y: 13, w: 80, title: 'Elevator and hangar', text: 'A deck-edge elevator of 360 m², bigger than a tennis court, lifts two jets at once. Behind it the hangar\'s three bays stretch about 208 m.' },
      { x: 90, y: 2, w: 70, title: "A bomb's journey", text: 'From the magazine and assembly table up two elevators, across a corner of the mess deck, to the red-shirts on the flight deck.' },
      { x: 236, y: 6, w: 80, title: 'Eighteen thousand meals', text: 'Galleys and mess decks feed the crew around the clock; just forward are the hospital, the shop, the barber and Damage Control Central.' },
      { x: 188, y: 8.5, w: 104, title: 'Steam plant', text: 'Two reactors (shown as a simplified, generic diagram inside their shielded compartments) make steam for four sets of turbines, eight generators, the fresh-water plant and the catapults.' },
      { x: 300, y: 4.5, w: 80, title: 'Shafts, screws and rudders', text: 'Four shafts, each ending in a 7.6 m bronze propeller, and two rudders, each about 8.8 by 6.7 m, steered from the room above.' },
      { x: 26, y: 9, w: 60, title: "Fo'c'sle", text: 'The anchor gear: 27-tonne anchors, 166 kg links, and the boatswain\'s mates who keep it gleaming.' },
      { x: 324, y: 12, w: 50, title: 'Fantail', text: 'Under the ramp, a rebuilt engine roars in afterburner on the test stand while the wake streams away at 25 knots.' }
    ],

    build: function (S) {
      var K = XS.kit, M = XS.mat, INK = XS.INK, sin = Math.sin, cos = Math.cos;
      N.S = S;
      /* ---- simulation state. Three operating clocks (cat cycle 75 s, trap cycle 60 s, elevator cycle 180 s) are
         integrated here; actions simply jump a clock to the start of its set piece. ---- */
      S.state = { catT: 24, trapT: 0, elT: 30, seaX: 0, speed: 12.9, prop: 0, gq: 0, zebra: 0, trapN: 0, catN: 0, testT: 0 };
      S.onUpdate(function (t, dt) { var st = S.state;
        var urp = (S.actionRunning('unrep') && S.actionTime('unrep') < 84) || S.actionRunning('anchor');      // flight ops pause while the oiler is alongside
        if (!(urp && st.catT >= 49.5 && st.catT < 50)) { st.catT += dt; if (st.catT >= 75) { st.catT -= 75; st.catN++; } }
        if (!(urp && st.trapT < -15)) { st.trapT += dt; if (st.trapT >= 40) { st.trapT -= 60; st.trapN++; } }
        st.elT += dt; if (st.elT >= 180) st.elT -= 180;
        st.seaX += st.speed * dt; st.prop += dt * 0.6 * XS.TAU * (st.speed / 12.9);       // 36 rpm drawn
        st.testT = (st.testT + dt) % 120;
        var gq = S.actionRunning('gq') ? S.actionTime('gq') : -1;
        st.gq = gq < 0 ? 0 : gq < 65 ? 1 : 0; st.zebra = gq < 0 ? Math.max(0, st.zebra - dt / 12) : gq < 65 ? XS.clamp((gq - 3) / 25, 0, 1) : Math.max(0, st.zebra - dt / 12);
      });
      N.catT = function () { return S.state.catT; }; N.trapT = function () { return S.state.trapT; }; N.elT = function () { return S.state.elT; };

      /* =========================== SEA (UNDER band, dynamic) =========================== */
      S.under({ z: -50, name: 'sea', bbox: false }, function (g) {
        var v = g.view; if (v.y0 > 4) return; var sx = S.state.seaX, t = S.t, x, x0 = v.x0 - 2, x1 = v.x1 + 2, step = Math.max(1.2, 5 / g.px), c = g.ctx, i;
        var ys = [0, -4, -9, -15, -22, -30, -38, Math.min(-46, v.y0 - 2)], sc = C.sea, mx = XS.col.mix, cols = [sc[0], mx(sc[0], sc[1], 0.5), sc[1], mx(sc[1], sc[2], 0.5), sc[2], mx(sc[2], sc[3], 0.5), sc[3]];
        for (i = 0; i < 7; i++) if (ys[i] > v.y0 - 1) g.rect(x0, ys[i + 1], x1 - x0, ys[i] - ys[i + 1] + 0.7, cols[i]);
        g.rect(x0, -19.2, x1 - x0, 1.6, { fill: '#2f6f8f', alpha: 0.12 });                // thermocline shimmer
        // light shafts
        if (g.px < 30) for (i = 0; i < 9; i++) { var lx = -150 + i * 88 + 20 * sin(t * 0.05 + i); if (lx + 40 > x0 && lx - 10 < x1) g.poly([lx, 0, lx + 7, 0, lx + 30, -40, lx + 16, -40], { fill: '#3a78a8', alpha: 0.13 }); }
        // swell surface
        c.beginPath(); c.moveTo(x0, -1.5); for (x = Math.floor(x0 / step) * step; x <= x1 + step; x += step) c.lineTo(x, N.seaY(x, t, sx)); c.lineTo(x1, -1.5); c.closePath(); g.paint({ fill: '#2b6496' });
        c.beginPath(); for (x = Math.floor(x0 / step) * step; x <= x1 + step; x += step) { var y = N.seaY(x, t, sx); if (x === Math.floor(x0 / step) * step) c.moveTo(x, y); else c.lineTo(x, y); } g.paint({ stroke: '#cfe6f2', lw: 1 });
        // whitecaps scrolling aft at ship speed
        if (g.px > 2.5) { var cell = 23, k0 = Math.floor((x0 - sx) / cell), k1 = Math.ceil((x1 - sx) / cell), k; for (k = k0; k <= k1; k++) { var wx = k * cell + sx + XS.hash(k, 3) * 14, ww = 1.5 + XS.hash(k, 4) * 4; if (XS.hash(k, 7) > 0.45) g.ellipse(wx, N.seaY(wx, t, sx) - 0.1, ww, 0.16, { fill: '#e8f3f7', alpha: 0.8 }); } }
        // wake: foam band and prop wash cones
        var wk = XS.clamp(S.state.speed / 12.9, 0, 1); if (x1 > 296 && wk > 0.02) { g.poly([300, -0.2, 330, 0.5, 600, 0.9, 600, -3.2, 420, -2.2, 330, -1.4], { fill: '#8fd0d6', alpha: 0.55 * wk }); g.poly([328, 0.6, 600, 1.0, 600, -0.6, 330, -0.5], { fill: '#eaf6f6', alpha: 0.75 * wk });
          // prop wash: a tapered, fading race from each propeller disc (no hard ends) with rope-like helical streaks
          var spd = S.state.speed / 12.9;
          if (spd > 0.05) for (i = 0; i < 2; i++) { var s = N.SHAFT[i], j, x0w = s.px + 0.6, rr = N.PROPR * 0.85;
            for (j = 0; j < 8; j++) { var xa = x0w + j * 9, xb = xa + 9, ra = rr + j * 0.35, rb = ra + 0.35, ya = s.py + j * 0.55, yb = ya + 0.55; ra = Math.min(ra, -0.4 - ya); rb = Math.min(rb, -0.4 - yb);
              g.poly([xa, ya + ra, xb, yb + rb, xb, yb - rb, xa, ya - ra], { fill: '#bfe6ea', alpha: 0.13 * spd * (j ? 1 - j / 8 : 0.5) }); }
            if (g.px > 3) for (j = 0; j < 2; j++) { var pts = [], u; for (u = 0; u <= 50; u += Math.max(0.6, 3 / g.px)) { var r2 = rr * (0.45 + 0.2 * j) + u * 0.03; pts.push([x0w + u, s.py + u * 0.06 + r2 * sin(u * 0.32 - t * 4 * spd + j * Math.PI)]); }
              g.polyline(pts, { stroke: '#e6f6f8', lw: g.px > 20 ? 1.4 : 0.8, alpha: 0.28 * spd }); } }
          if (g.px > 2.5) for (k = 0; k < 46; k++) { var u = XS.loop(t + k * 1.37, 9), bx = 330 + u * 270, by = 0.5 - XS.hash(k, 11) * 2.2 * (0.6 + u); g.ellipse(bx, by, 1.2 + 3 * XS.hash(k, 5), 0.2, { fill: '#ffffff', alpha: 0.6 * (1 - u) * wk }); } }
        // bow wave seen ahead of / at the stem (gone at anchor)
        if (S.state.speed > 1) g.path(function (c) { c.moveTo(5, 0); c.quadraticCurveTo(10.5, 0.4 + 0.3 * sin(t * 2.1), 12.2, 2.6 + 0.25 * sin(t * 3)); c.quadraticCurveTo(14.4, 3.1, 16.5, 1.4); c.lineTo(19, 0.2); c.lineTo(13.5, -0.6); c.closePath(); }, { fill: '#f1f8f8', stroke: '#b9d6e2', lw: 'fine' });
      });
      N.seaY = function (x, t, sx) { return 0.42 * sin((x - sx) * 0.105) + 0.16 * sin((x - sx * 0.8) * 0.37 + 1.3) + 0.06 * sin(x * 1.3 + t * 2.2); };
      // plane-guard destroyer on the horizon astern (far, small) and wildlife
      S.under({ z: -40, name: 'destroyer', bbox: [325, -1, 380, 10] }, function (g) { var x = 348, f = '#a9bac3'; g.push().translate(x, 0).scale(0.55, 0.55).translate(-x, 0);
        g.poly([x - 19, 0, x - 20, 1.6, x + 18, 1.6, x + 17, 0], f); g.rect(x - 9, 1.6, 9, 1.6, f); g.rect(x - 7, 3.2, 3.5, 1.2, f); g.poly([x - 5.6, 4.4, x - 5.2, 8, x - 4.9, 4.4], f); g.rect(x + 2, 1.6, 4, 1.1, f); g.rect(x + 9, 1.6, 5, 0.7, f);
        g.ellipse(x + 26, 0.1, 9, 0.25, { fill: '#eef6f7', alpha: 0.8 }); g.pop(); });
      // deep sea life for the wide views: a friendly submarine shadow far below, a manta ray, jellyfish near the surface
      S.under({ z: -45, name: 'deep life', bbox: [-200, -100, 600, -4], minPx: 2.5 }, function (g, t) {
        // r4: the deep water under the keel fills a third of the opening view, so give it things to find: a submarine (lit enough to see),
        // a bait ball, a sperm whale, and a depth note
        var u = XS.loop(t + 290, 900), sx = 380 - u * 440, sy = -50, SUB = { fill: '#36607e', stroke: '#6f97b2', lw: 'fine', alpha: 0.85 }; g.push().translate(sx, sy);
        g.path(function (c) { c.moveTo(-34, 0); c.quadraticCurveTo(-34, 2.6, -26, 2.6); c.lineTo(28, 2.4); c.quadraticCurveTo(40, 1.6, 46, 0.2); c.lineTo(48, 0); c.lineTo(46, -0.2); c.quadraticCurveTo(40, -1.8, 28, -2.4); c.lineTo(-26, -2.6); c.quadraticCurveTo(-34, -2.6, -34, 0); c.closePath(); }, SUB);
        g.poly([-16, 2.4, -14.5, 7.2, -6, 7.2, -5, 2.4], SUB); g.poly([44, 0, 47.5, 3.4, 48.6, 3.4, 47.6, 0, 48.6, -3.4, 47.5, -3.4], SUB); g.pop();
        if (g.view.y0 < -40) { var wx = 60 + 100 * sin(t * 0.004), wy = -66 + 2 * sin(t * 0.05), wf = sin(t * 0.8) * 0.6;   // sperm whale, ~15 m
          g.path(function (c) { c.moveTo(wx - 7.5, wy + 1.4); c.lineTo(wx - 7.5, wy - 1.0); c.quadraticCurveTo(wx - 4, wy - 2.2, wx + 2, wy - 1.0); c.quadraticCurveTo(wx + 5, wy - 0.5, wx + 7, wy + wf); c.lineTo(wx + 8.4, wy + 1.0 + wf); c.lineTo(wx + 7.6, wy + wf - 0.2); c.lineTo(wx + 8.4, wy - 1.0 + wf); c.lineTo(wx + 6.6, wy + wf - 0.1); c.quadraticCurveTo(wx + 2, wy + 1.0, wx - 1, wy + 1.5); c.lineTo(wx - 7.5, wy + 1.4); c.closePath(); }, { fill: '#4d6a80', stroke: '#86a3b8', lw: 'fine' });
          for (i = 0; i < 60; i++) { var a = i * 2.4 + t * 0.4, r = 3.5 * Math.sqrt((i + 1) / 60); g.ellipse(250 + r * cos(a) * 1.6, -58 + r * sin(a), 0.5, 0.18, { fill: '#a9c2cf', alpha: 0.75 }); }
          g.text('The sea floor here is about 4,000 m further down: over 350 times as deep as the ship\'s 11.3 m draft.', 166, -73, { size: 2.4, fill: '#9fb9c9', minPx: 8, maxPx: 20 }); }
        var rx = 120 + 60 * sin(t * 0.02), ry = -21 + 1.2 * sin(t * 0.3), fl = 0.5 * sin(t * 1.4);
        g.path(function (c) { c.moveTo(rx - 2.4, ry); c.quadraticCurveTo(rx, ry + 3.2 + fl, rx + 1.4, ry + 0.4); c.lineTo(rx + 1.8, ry); c.lineTo(rx + 1.4, ry - 0.4); c.quadraticCurveTo(rx, ry - 3.2 - fl, rx - 2.4, ry); c.closePath(); }, { fill: '#2a4a64', alpha: 0.8 }); g.line(rx - 2.4, ry, rx - 6, ry + 0.3 * sin(t * 2), { stroke: '#2a4a64', lw: 1 });
        if (g.px > 5) for (i = 0; i < 9; i++) { var jx = -30 + XS.hash(i, 41) * 380 + 3 * sin(t * 0.1 + i), jy = -7 - XS.hash(i, 43) * 9 + 0.6 * sin(t * 0.5 + i * 2), pu = 0.85 + 0.15 * sin(t * 2 + i);
          g.path(function (c) { c.moveTo(jx - 0.45 * pu, jy); c.quadraticCurveTo(jx, jy + 0.75, jx + 0.45 * pu, jy); c.closePath(); }, { fill: '#e7c9e6', alpha: 0.55 }); for (var k = -1; k <= 1; k++) g.line(jx + k * 0.2, jy, jx + k * 0.25 + 0.1 * sin(t * 2 + k), jy - 0.9, { stroke: '#e7c9e6', lw: 'hair', alpha: 0.5 }); }
        var i; });
      S.flock({ kind: 'bird', n: 7, area: [336, 6, 370, 34], size: 1.1, color: 'white', minPx: 3 });
      S.flock({ kind: 'fish', n: 16, area: [60, -26, 260, -14], size: 1.3, band: 'under', minPx: 6, speed: 5, color: '#c9b24a' });
      S.flock({ kind: 'fish', n: 14, area: [-150, -34, 20, -18], size: 0.9, band: 'under', minPx: 5, color: '#9fb6c2' });
      S.under({ z: -30, name: 'dolphins', bbox: [-30, -4, 16, 4], minPx: 3 }, function (g, t) { if (S.state.speed < 3) return; for (var i = 0; i < 7; i++) { var ph = XS.loop(t + i * 1.9, 7 + (i % 3)), x = -18 + i * 4 + 2 * sin(t * 0.4 + i), y, a;
          if (ph < 0.22) { var u = ph / 0.22; y = -0.3 + 4 * 1.6 * u * (1 - u); a = (0.5 - u) * 1.5; } else { y = -0.9 - 0.4 * sin(t * 2 + i); a = 0.1 * sin(t * 3 + i); }
          g.push().translate(x, y).rotate(a); g.path(function (c) { c.moveTo(-1.3, 0.05); c.quadraticCurveTo(-0.6, 0.45, 0.6, 0.2); c.lineTo(1.2, 0.5); c.lineTo(1.05, 0.05); c.lineTo(1.25, -0.3); c.lineTo(0.6, -0.05); c.quadraticCurveTo(-0.5, -0.4, -1.3, 0.05); c.closePath(); }, { fill: '#6f8794', stroke: INK, lw: 'hair' }); g.poly([-0.2, 0.36, 0.25, 0.75, 0.3, 0.3], { fill: '#6f8794', stroke: INK, lw: 'hair' }); g.pop(); } });
      S.under({ z: -30, name: 'shark+turtle', bbox: [-90, -38, 250, -4], minPx: 3 }, function (g, t) { var x = 240 + 6 * sin(t * 0.1), y = -35;
        g.path(function (c) { c.moveTo(x - 2.6, y); c.quadraticCurveTo(x - 1, y + 0.7, x + 1.6, y + 0.15); c.lineTo(x + 2.6, y + 0.9); c.lineTo(x + 2.2, y); c.lineTo(x + 2.5, y - 0.6); c.lineTo(x + 1.6, y - 0.1); c.quadraticCurveTo(x - 1, y - 0.6, x - 2.6, y); c.closePath(); }, { fill: '#243f5a' }); g.poly([x - 0.5, y + 0.45, x + 0.1, y + 1.2, x + 0.4, y + 0.4], '#243f5a');
        var tx = -80 + 3 * sin(t * 0.2), ty = -6 + 0.3 * sin(t * 0.7); g.ellipse(tx, ty, 0.6, 0.35, { fill: '#5d7a4a', stroke: INK, lw: 'hair' }); g.circle(tx - 0.72, ty + 0.05, 0.16, { fill: '#8aa06a', stroke: INK, lw: 'hair' }); g.poly([tx - 0.2, ty - 0.2, tx - 0.7, ty - 0.6 + 0.15 * sin(t * 2), tx + 0.1, ty - 0.3], '#8aa06a'); });
      S.emitter({ kind: 'spray', x: 12.5, y: 1.8, rate: 14, on: function (t, S) { return S.state.speed > 2; }, life: 0.9, vel: [1.5, 2.2], spread: 0.9, size: 0.12, minPx: 5, band: 'under', name: 'bow spray' });

      /* =========================== HULL BASE + ROOM SHELLS (BACK, static) =========================== */
      S.back({ z: -100, name: 'hull base fwd', bbox: [0, -11.4, 131, 19] }, function (g) { g.push(); g.clipRect(-1, -12, 132, 31.1); g.path(N.hullPath, { fill: C.voidc }); g.pop(); });
      S.back({ z: -100, name: 'hull base aft', bbox: [131, -11.4, 333, 19] }, function (g) { g.push(); g.clipRect(131, -12, 203, 31.1); g.path(N.hullPath, { fill: C.voidc }); g.pop(); });
      N.ROOMS.forEach(function (r) {
        if (r[2] >= N.HD && r[0] >= 62 && r[1] <= 270 && r[2] < N.GAL) return;
        var clip = r[0] < 24 || (r[1] > 262 && r[2] < 0.5) || r[1] > 326;
        S.back({ z: -90, name: 'shell ' + (r[5] || r[4]) + ' ' + r[0], bbox: [r[0], r[2], r[1], r[3]] }, function (g) { if (clip) { g.push(); N.hullClip(g); } N.shell(g, r[0], r[1], r[2], r[3], LOOK[r[4]]); if (clip) g.pop(); });
      });
      // liquid in tanks (static levels; the double bottom has a slow slosh drawn in z-below)
      S.back({ z: -88, name: 'tank liquids' }, function (g) { g.push(); N.hullClip(g);
        N.TANKS.jp5.forEach(function (r) { g.rect(r[0], r[2], r[1] - r[0], (r[3] - r[2]) * r[4], C.jp5); g.line(r[0], r[2] + (r[3] - r[2]) * r[4], r[1], r[2] + (r[3] - r[2]) * r[4], { stroke: '#f1e6ad', lw: 'fine' }); });
        N.TANKS.water.forEach(function (r) { g.rect(r[0], r[2], r[1] - r[0], (r[3] - r[2]) * r[4], '#4f8fb4'); g.line(r[0], r[2] + (r[3] - r[2]) * r[4], r[1], r[2] + (r[3] - r[2]) * r[4], { stroke: '#bfe1ee', lw: 'fine' }); });
        g.pop(); });
      // double bottom: tanks between floors every 3 m
      S.back({ z: -88, name: 'double bottom', bbox: [14, -11.4, 264, -9.5] }, function (g) { g.push(); N.hullClip(g); var x, i = 0;
        for (x = 14; x < 264; x += 3, i++) { var lv = 0.35 + 0.5 * XS.hash(i, 21), col = [C.jp5, '#4f8fb4', '#7fb3c9', '#3d5a6a'][(XS.hash(i, 5) * 4) | 0]; g.rect(x, N.KEEL, 3, 1.7, '#5c676e'); g.rect(x, N.KEEL, 3, 1.7 * lv, col); }
        if (g.px > 5) for (x = 14; x < 264; x += 3) g.line(x, N.KEEL, x, N.IB - 0.1, { stroke: C.poche, lw: g.px > 20 ? 2 : 1 });
        if (g.px > 30) for (x = 15.5; x < 264; x += 3) g.ellipse(x, -10.4, 0.3, 0.42, { stroke: C.poche, lw: 'fine' }); g.pop(); });

      /* =========================== CUT STRUCTURE (FRONT, static): shell plating, decks, bulkheads =========================== */
      var DECKS = [   // y, thickness, spans [x0,x1]...
        [N.GAL, N.T, [[1.5, 331.4]]], [N.L02, N.T, [[46, 62], [270, 330.5]]], [N.L01, N.T, [[4.5, 62]]], [N.HD, 0.18, [[6.6, 330.5]]],
        [N.D2, N.T, [[9.1, 330.3]]], [N.D3, N.T, [[11.2, 23], [31, 82.5], [86, 110], [124, 242.5], [246, 326]]], [N.D4, N.T, [[13.2, 82.5], [86, 242.5], [246, 325.7]]],
        [N.D5, N.T, [[14.3, 82.5], [86, 138], [236, 242.5], [246, 294.9]]], [N.D6, N.T, [[12.3, 82.5], [86, 138], [236, 280]]], [N.IB, N.T, [[14, 262]]]
      ];
      function solidDoor(x, y) {   // no door gap in this bulkhead at this deck
        if (y < N.D4 - 0.1) return true; if (y === N.D4 && (x === 110 || x === 124)) return true; if (y === N.D3 && (x === 22 || x === 110 || x === 124)) return true; if (x === 22 && y === N.D3) return true; return false; }
      function structure(g, xa, xb) { var i, j;
        DECKS.forEach(function (d) { d[2].forEach(function (s) { var a = Math.max(s[0], xa), b = Math.min(s[1], xb); if (b > a) N.deckLine(g, d[0], a, b, d[1]); }); });
        // hangar overhead girder band (gallery deck structure over the hangar)
        if (xb > 62 && xa < 270) { var a = Math.max(62, xa), b = Math.min(270, xb); N.plate(g, a, 15.76, b, 15.76, 0.1); }
        for (i = 0; i < N.BH.length; i++) { var x = N.BH[i]; if (x < xa || x >= xb) continue;
          var bot = Math.max(N.bottomY(x), N.KEEL), inH = x > 62 && x < 270, segs = [], lv = [N.KEEL, N.IB, N.D6, N.D5, N.D4, N.D3, N.D2, N.HD, N.L01, N.L02, N.GAL];
          for (j = 0; j < lv.length - 1; j++) { var y0 = lv[j], y1 = lv[j + 1]; if (y1 <= bot) continue; if (inH && y0 >= N.HD) continue;
            if ((x === 166 || x === 222) && y0 < N.D4) continue;                       // inside the main machinery rooms
            if (x < 46 && y0 >= N.L01) continue;                                        // fo'c'sle is one space
            if (x > 270 && x < 318 && y0 >= N.HD && y0 < N.L02) continue;               // jet shop
            if (x > 13 && x < 34 && x !== 22 && y0 >= N.D4 && y0 < N.D2) { }            // (chain locker walls drawn separately)
            var door = y0 >= N.D4 && !solidDoor(x, y0) && !(x === 62 || x === 270) || ((x === 62 || x === 270) && y0 >= N.D3 && y0 < N.HD);
            if (y0 >= N.L02 && (x === 62 || x === 270)) door = true;
            if (x === 180 && y0 === N.D5) { N.plate(g, x, y0, x, -2.4); continue; }
            if (x === 270 && y0 === N.HD) { N.plate(g, x, N.HD + 5.0, x, y1 - 0.06); continue; }
            N.plate(g, x, Math.max(y0, bot) + (door ? 2.0 : 0), x, y1 - 0.06); if (door && g.px > 6) N.plate(g, x, y0, x, y0 + 0.25); }
        }
        // gallery-deck joiner bulkheads with door gaps
        [5, 105, 125, 137, 149, 160, 174, 190, 199, 226, 250, 286, 298, 304, 310, 318].forEach(function (x) { if (x < xa || x >= xb) return; var solid = x === 5 || x === 105 || x === 160 || x === 174; N.plate(g, x, N.GAL + (solid ? 0 : 2.0), x, N.GALTOP, 0.1); if (!solid && g.px > 6) N.plate(g, x, N.GAL, x, N.GAL + 0.25, 0.1); });
      }
      [[-1, 62], [62, 131], [131, 201], [201, 270], [270, 334]].forEach(function (ch, ci) {
        S.front({ z: 0, name: 'cut structure ' + ci, bbox: [ch[0], -11.5, ch[1], 19.1] }, function (g) { g.push(); if (ci === 0 || ci === 4) N.hullClip(g); structure(g, ch[0], ch[1]); g.pop(); });
      });
      // chain locker, accumulator room, magazine armour, reactor shields: special boundaries
      S.front({ z: 1, name: 'special boundaries' }, function (g) {
        N.plate(g, 23, N.D4, 23, N.D2 - 0.1); N.plate(g, 31, N.D4, 31, N.D2 - 0.1); N.plate(g, 110, N.D4, 110, N.D2 - 0.1); N.plate(g, 124, N.D4, 124, N.D2 - 0.1);
        [[58, 110], [236, 264]].forEach(function (m) { var bot = m[0] === 58 ? N.IB : N.D6 - 3.5; N.plate(g, m[0], bot, m[0], N.D4, 0.3); N.plate(g, m[1], bot, m[1], N.D4, 0.3); N.plate(g, m[0], N.D4 - 0.15, m[1], N.D4 - 0.15, 0.3); });
        [[138, 152], [194, 208]].forEach(function (m) { var h = N.D4 - N.IB - 0.1, f = { cut: 'lead' };   // shielded compartment boundary (steel + lead) in poché
          g.rect(m[0], N.IB, 0.5, h, f); g.rect(m[0] + 13.5, N.IB, 0.5, h, f); g.rect(m[0], N.D4 - 0.6, 14, 0.5, f); g.rect(m[0], N.IB, 14, 0.5, f); });
      });
      S.front({ z: 2, name: 'shell plating + flight deck', bbox: [-1, -11.6, 334, 19.2] }, function (g) {
        var pts = N.STEM.concat(N.RUN).concat(N.STERN.slice(0, 2));
        g.polyline(pts, { stroke: C.poche, lwWorld: 0.24, minLw: 1.6, join: 'round' });
        if (g.px > 5) { var under = [[13, 0]].concat(N.STEM.slice(8)).concat(N.RUN); g.polyline(under.map(function (p) { return [p[0], p[1] - 0.16]; }), { stroke: C.anti, lwWorld: 0.12, minLw: 1 }); }
        g.polyline([[330.5, 13.5], [331.4, 16.2], [332.8, 17.6]], { stroke: C.poche, lwWorld: 0.2, minLw: 1.4 });
        // flight deck slab with round-down
        g.poly([0, 19, 328, 19, 330.5, 18.7, 332.8, 17.6, 332.6, 17.4, 330.4, 18.45, 328, 18.75, 0.2, 18.75], { fill: C.poche });
        g.line(0, 19, 328, 19, { stroke: C.deck, lwWorld: 0.07, minLw: 1 });
        if (g.px > 12) { var x; for (x = g.visX0(2.4); x < g.visX1(327); x += 2.4) g.rect(Math.round(x / 2.4) * 2.4 - 0.06, 18.96, 0.12, 0.04, '#1a1f26'); }
        // draft marks and boot-topping hints
        // r4: draft marks in feet above the keel (every 2 ft), painted on the stem plating just aft of the stem line, not in the sea
        if (g.px > 14) { for (var n = 20; n <= 40; n += 2) { var dy = N.KEEL + n * 0.3048; g.text(String(n), N.bowX(dy) + 0.55, dy, { size: 0.26, fill: '#f1f1ea', halo: C.poche, minPx: 4, align: 'left' }); } }
      });
    }
  });
})();
