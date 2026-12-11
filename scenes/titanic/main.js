/* ============================================================================================
   RMS TITANIC — centreline section, bow LEFT, Sunday 14 April 1912, about 5:50 pm ship's time.
   x = metres aft of the forward perpendicular; y = metres above the load waterline.
   main.js : shared namespace XS.sc_titanic (ALL geometry + helpers), sky, sea, hull poché, decks,
             bulkheads, casings, funnels, masts, generic cabin rows.
   Part files read geometry from T = XS.sc_titanic. Rooms are drawn in NOMINAL (midship) y and the
   helper T.item()/T.shIn() applies the deck sheer; people use T.Y(deck, x).
   ============================================================================================ */
(function () {
  var T = XS.sc_titanic = {};
  /* ---- deck levels at amidships (y above WL) ---- */
  T.DK = { keel: -10.54, tank: -8.94, plate: -8.34, orlop: -4.29, G: -1.85, F: 0.58, E: 3.17, D: 5.92, C: 9.12, B: 11.86, A: 14.6, boat: 17.5, roof: 20.4 };
  T.UP = { tank: 'orlop', orlop: 'G', G: 'F', F: 'E', E: 'D', D: 'C', C: 'B', B: 'A', A: 'boat', boat: 'roof' };
  T.s = function (x) { var d = (129.5 - x) / 129.5; return (x < 129.5 ? 2.3 : 1.1) * d * d; };          // sheer
  T.ds = function (x) { return 2 * (x < 129.5 ? 2.3 : 1.1) * (x - 129.5) / (129.5 * 129.5); };          // its slope
  T.Y = function (deck, x) { var y = typeof deck === 'number' ? deck : T.DK[deck]; return y >= -1.86 ? y + T.s(x) : y; };
  /* ---- watertight bulkheads: [letter, x, top deck, door gaps as deck names, tank-top door?] ---- */
  T.BH = [['A', 14.02, 'C', ['E', 'D'], 0], ['B', 27.74, 'D', ['G', 'F', 'E'], 0], ['C', 43.28, 'E', ['F'], 0], ['D', 58.83, 'E', ['F'], 1],
    ['E', 75.29, 'E', [], 1], ['F', 92.66, 'E', ['F'], 1], ['G', 110.03, 'E', [], 1], ['H', 127.41, 'E', ['F'], 1], ['J', 145.69, 'E', [], 1],
    ['K', 156.67, 'D', ['E'], 1], ['L', 177.70, 'D', ['F', 'E'], 1], ['M', 195.07, 'D', ['F', 'E'], 1], ['N', 214.27, 'D', ['orlop', 'G', 'F', 'E'], 1],
    ['O', 230.73, 'D', ['orlop', 'G', 'F', 'E'], 1], ['P', 248.11, 'D', ['F', 'E'], 0]];
  T.BX = {}; T.BH.forEach(function (b) { T.BX[b[0]] = b[1]; });
  T.WTD = [58.83, 61.5, 75.29, 92.66, 110.03, 127.41, 145.69, 156.67, 177.70, 195.07, 214.27, 230.73];   // 12 vertical drop doors
  /* ---- boiler rooms: n = number (from aft), x0,x1 bulkheads, b0,b1 cut boiler, lit, funnel casing index ---- */
  T.BR = [{ n: 6, x0: 58.83, x1: 75.29, b0: 64.0, b1: 70.1, lit: 1, side: 1 }, { n: 5, x0: 75.29, x1: 92.66, b0: 80.9, b1: 87.0, lit: 1 },
    { n: 4, x0: 92.66, x1: 110.03, b0: 98.3, b1: 104.4, lit: 1 }, { n: 3, x0: 110.03, x1: 127.41, b0: 115.7, b1: 121.8, lit: 1 },
    { n: 2, x0: 127.41, x1: 145.69, b0: 133.5, b1: 139.6, lit: 1 }, { n: 1, x0: 145.69, x1: 156.67, b0: 151.4, b1: 155.0, lit: 0, single: 1 }];
  T.BOILER = { axis: -5.85, r: 2.4, bot: -8.25, top: -3.45 };
  T.CAS = [[73, 79], [108, 114], [143, 149], [160, 171], [178, 184]];
  T.CASFL = [[73.7, 75.1, 76.9, 78.3], [108.7, 110.1, 111.9, 113.3], [143.7, 145.1, 147.4]];   // flue ducts rising in casings 0..2 (from z-boilers CASX)        // uptake / engine / funnel-4 casings
  T.FUN = [76, 111, 146, 181]; T.FTOP = 42.8; T.FW = 7.47;
  T.funX = function (i, y) { return T.FUN[i] + (y - 17.5) / 6; };            // funnel centre at height y (rake 1:6)
  T.MAST = [{ x: 36.0, y: 13.05, tx: 44.2, ty: 62.5 }, { x: 216.0, y: 14.66, tx: 224.0, ty: 62.5 }];
  T.mastX = function (i, y) { var m = T.MAST[i]; return m.x + (y - m.y) * (m.tx - m.x) / (m.ty - m.y); };
  T.NEST = { x: 37.85, y: 28.5 };
  /* ---- engines ---- */
  T.ENG = { axis: -6.90, r: 0.9525, L: 3.66, cyl: [{ n: 'LP', x: 160.2, w: 3.10, ph: 206 }, { n: 'HP', x: 163.6, w: 1.95, ph: 0 }, { n: 'IP', x: 167.0, w: 2.75, ph: 106 }, { n: 'LP', x: 171.2, w: 3.10, ph: 260 }],
    plat: [-8.0, -4.6, -1.6], bed: -8.63 };
  T.TURB = { x0: 182.6, x1: 190.4, axis: -5.90, rx0: 184.6, rx1: 188.5, r: 1.83 };
  T.SHAFT = { wingY: -6.75, wingProp: [249.5, -6.6], ctrProp: [256.6, -7.3] };
  T.ctrShaftY = function (x) { return -5.90 + (x - 186.5) * (-7.30 + 5.90) / (256.6 - 186.5); };
  /* ---- solid deck segments in the cut plane (x ranges) ---- */
  T.DECKS = {
    orlop: [[14, 21], [25, 28], [30, 38.5], [42.8, 58.83], [214.27, 248.11]],
    G: [[6, 21], [25, 28], [30, 38.5], [42.8, 48.55], [49.55, 58.83], [190.6, 258.9]],
    F: [[6, 21], [25, 28], [30, 38.5], [42.8, 49.5], [57.4, 61.4], [70.5, 73], [79, 108], [114, 143], [149, 156.67], [177.7, 178], [184, 259.08]],
    E: [[6, 21], [25, 28], [30, 38.5], [42.8, 73], [79, 108], [114, 143], [149, 160], [171, 178], [184, 201.6], [203.6, 204], [205.8, 259.08]],
    D: [[6, 21], [25, 38.5], [42.8, 46], [51, 73], [79, 85.6], [88, 91], [96, 108], [114, 143], [149, 160], [171, 201.6], [203.6, 204], [205.8, 259.08]],
    C: [[6, 21], [25, 73], [79, 85.6], [88, 91], [96, 108], [114, 143], [149, 160], [171, 178], [184, 201.6], [203.6, 204], [205.8, 267.4]],
    B: [[6, 37], [52.5, 73], [79, 85.6], [88, 91], [96, 108], [114, 143], [149, 151], [156, 160], [171, 178], [184, 201.6], [203.6, 204], [205.8, 220], [234.5, 267.3]],
    A: [[54.5, 73], [79, 85.6], [88, 91], [96, 108], [114, 143], [149, 151], [156, 160], [171, 178], [184, 201.6], [203.6, 204], [205.8, 219]],
    boat: [[58, 73], [79, 90], [96.5, 108], [114, 117], [135, 143], [149, 150.5], [156.5, 160], [171, 172], [190, 201.6], [203.6, 204], [205.8, 208]]
  };
  T.WEATHER = { B: [[6, 37], [234.5, 267.3]], C: [[37, 52.5], [220, 234.5]], A: [[198.5, 201.6], [203.6, 219]], boat: [[58, 208]] };   // wood-sheathed open decks
  T.ROOF = [[58, 73, 20.4], [79, 90, 20.4], [96.5, 108, 20.4], [117, 135, 18.6], [172, 178, 18.45], [184, 190, 18.45], [150, 150.5, 20.4], [156.5, 157, 20.4], [200, 201.6, 20.2], [203.6, 205.5, 20.2]];
  /* ---- stairs & lifts ---- */
  T.GS = { x0: 91.0, x1: 94.4, xl: 96.0, decks: ['E', 'D', 'C', 'B', 'A', 'boat'] };       // forward Grand Staircase: foot x, half-landing x
  T.AS = { x0: 151.6, x1: 154.6, decks: ['C', 'B', 'A'] };                                    // aft staircase
  T.S2 = { x0: 204.1, x1: 205.7, decks: ['F', 'E', 'D', 'C', 'B', 'A', 'boat'] };            // second-class stair
  T.LIFT1 = { x: 86.8, w: 1.8 }; T.LIFT2 = { x: 202.6, w: 1.6 };
  T.SPIRAL = { x0: 28.0, x1: 30.0 }; T.TUNNEL = { x0: 30.0, x1: 58.83, y0: -8.94, y1: -6.6 };
  T.POOL = { x0: 61.4, x1: 70.5, floor: -1.25, water: 0.33 };
  /* ---- palette ---- */
  T.COL = { hull: '#1B1D24', anti: '#8E3B2E', gold: '#D8A93B', white: '#F1EEE4', whiteSh: '#C9C9C4', buff: '#D9A566', mast: '#B8834A', pine: '#E3C99A', teak: '#8A5A32',
    steel: '#27324A', redlead: '#A9503C', mach: '#E8E6DC', enamel: '#6F8576', bright: '#C9D2D6', brass: '#C8A24A', copper: '#B8713E', coal: '#1A1C22', coalHi: '#3A4252',
    fire: '#FF8A2B', fireHi: '#FFD27A', fireLo: '#C23A12', oak: '#B98A52', mahog: '#6B2F23', walnut: '#9C6B43', panel: '#EFE9DA', third: '#EDEDE6', thirdFloor: '#7C4A3A',
    turk: '#2F8E8A', pool: '#7FC8B8', lamp: '#FFE2A6', umber: '#6a5448', void: '#2b2d3a', base: '#4a4d5e', lino: '#8a6a52' };
  /* ---- sheer helpers. T.shIn(g, xc) ... g.pop(): draw in nominal y around x = xc ---- */
  T.shIn = function (g, xc) { var b = T.ds(xc); g.push(); g.translate(0, 0); g.ctx.transform(1, b, 0, 1, 0, T.s(xc) - b * xc); return g; };
  /* T.item(S, {x0,x1,y0,y1 (nominal), band, name, z, minPx, maxPx, flat}, fn): culled item, sheared when y0 >= G deck */
  T.item = function (S, o, fn) {
    var xc = (o.x0 + o.x1) / 2, sh = o.y0 >= -1.86 && !o.flat, s0 = sh ? T.s(xc) : 0, pad = sh ? Math.abs(T.ds(xc)) * (o.x1 - o.x0) / 2 + 0.05 : 0;
    var opt = { name: o.name, z: o.z || 0, bbox: [o.x0 - 0.4, o.y0 + s0 - pad - 0.4, o.x1 + 0.4, o.y1 + s0 + pad + 0.4] };
    if (o.minPx) opt.minPx = o.minPx; if (o.maxPx) opt.maxPx = o.maxPx;
    return S.draw(o.band || 'back', opt, sh ? function (g, t, dt) { T.shIn(g, xc); fn(g, t, dt); g.pop(); } : fn);
  };
  /* polygon (flat pts) of the band between two levels following the sheer */
  T.bandPts = function (x0, x1, lo, hi, dlo, dhi) {
    var pts = [], n = Math.max(1, Math.ceil((x1 - x0) / 6)), i, x;
    for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; pts.push(x, T.Y(lo, x) + (dlo || 0)); }
    for (i = n; i >= 0; i--) { x = x0 + (x1 - x0) * i / n; pts.push(x, T.Y(hi, x) + (dhi || 0)); }
    return pts;
  };
  T.rm = function (g, x0, x1, d0, d1, wall, floor, o) {      // room shell between two decks (nominal coords, call inside shear)
    var y0 = typeof d0 === 'number' ? d0 : T.DK[d0], y1 = (typeof d1 === 'number' ? d1 : T.DK[d1] - 0.2);
    o = o || {}; var ro = { wall: wall, floor: floor || T.COL.lino, ceil: o.ceil == null ? 0.22 : o.ceil, floorH: 0.05 };
    if (o.dado) { ro.dado = o.dado; ro.dadoH = o.dadoH || 0.95; } if (o.panel) ro.panel = o.panel;
    XS.kit.room(g, x0, y0, x1 - x0, y1 - y0, ro);
  };
  T.lampRow = function (g, x0, x1, y, step) { for (var x = x0 + step / 2; x < x1; x += step) { g.circle(x, y, 0.09, { fill: T.COL.lamp, stroke: XS.INK, lw: 'hair' }); if (g.px > 5) g.circle(x, y, 0.3, { fill: T.COL.lamp, alpha: 0.22 }); } };
  /* generic stateroom / cabin row (nominal coords). cls: 1,2,3,'crew' */
  /* small cabin furnishings (nominal coords, y = floor) used to make neighbouring cabins differ */
  T.furn = {
    trunk: function (g, x, y, c) { g.rrect(x, y, 0.75, 0.45, 0.05, { fill: c || '#6a4a30', stroke: XS.INK, lw: 'fine' }); if (g.px > 18) { g.rect(x + 0.15, y, 0.05, 0.45, '#2a2420'); g.rect(x + 0.55, y, 0.05, 0.45, '#2a2420'); g.rect(x, y + 0.36, 0.75, 0.04, '#c8a24a'); } },
    hatbox: function (g, x, y, c) { g.rrect(x, y, 0.38, 0.3, 0.08, { fill: c || '#e7d6c0', stroke: XS.INK, lw: 'hair' }); g.rect(x, y + 0.2, 0.38, 0.04, '#8d2f37'); },
    dress: function (g, x, y, c) { g.line(x, y + 1.95, x, y + 1.85, { stroke: XS.INK, lw: 'hair' }); g.poly([x - 0.12, y + 1.82, x + 0.12, y + 1.82, x + 0.32, y + 0.55, x - 0.32, y + 0.55], { fill: c || '#5a6a9a', stroke: XS.INK, lw: 'hair' }); },
    coat: function (g, x, y, c) { g.line(x, y + 1.92, x, y + 1.84, { stroke: '#c8a24a', lw: 'fine' }); g.poly([x - 0.05, y + 1.84, x + 0.05, y + 1.84, x + 0.22, y + 1.72, x + 0.25, y + 0.85, x - 0.25, y + 0.85, x - 0.22, y + 1.72], { fill: c || '#2a2d38', stroke: XS.INK, lw: 'hair' }); g.poly([x - 0.05, y + 1.84, x, y + 1.55, x + 0.05, y + 1.84], { fill: '#f4f1ea' }); g.line(x, y + 1.55, x, y + 0.85, { stroke: 'rgba(0,0,0,0.35)', lw: 'hair' }); },   /* a coat on its hook */
    wash: function (g, x, y) { g.rect(x, y, 0.55, 0.78, { fill: '#e9e2d0', stroke: XS.INK, lw: 'fine' }); g.rect(x - 0.04, y + 0.78, 0.63, 0.06, { fill: '#d9d0c0', stroke: XS.INK, lw: 'hair' }); if (g.px > 14) { g.rrect(x + 0.16, y + 0.84, 0.16, 0.26, 0.05, { fill: '#f4f1ea', stroke: XS.INK, lw: 'hair' }); g.ellipse(x + 0.42, y + 0.87, 0.1, 0.04, { fill: '#cfe0e6' }); g.rect(x + 0.1, y + 1.2, 0.36, 0.44, { fill: '#cfe0e6', stroke: '#c8a24a', lw: 'fine' }); } },
    desk: function (g, x, y, c) { g.rect(x, y + 0.72, 0.9, 0.05, { fill: c || '#6B2F23', stroke: XS.INK, lw: 'hair' }); g.rect(x + 0.04, y, 0.05, 0.72, c || '#6B2F23'); g.rect(x + 0.6, y, 0.26, 0.72, { fill: c || '#6B2F23', stroke: XS.INK, lw: 'hair' }); if (g.px > 16) { g.rect(x + 0.2, y + 0.77, 0.22, 0.04, '#f4f1ea'); g.rect(x + 0.5, y + 0.77, 0.06, 0.16, '#2a3550'); } XS.kit.chair(g, x + 0.35, y, { facing: 1, color: c || 'mahogany' }); },
    pic: function (g, x, y, c) { g.rect(x, y, 0.5, 0.38, { fill: '#c8a24a', stroke: XS.INK, lw: 'hair' }); g.rect(x + 0.05, y + 0.05, 0.4, 0.28, c || '#7a9a8a'); },
    curtain: function (g, x, y, w, h, c) { g.poly([x - 0.08, y + h + 0.1, x + 0.12, y + h + 0.1, x + 0.05, y - 0.05, x - 0.1, y - 0.05], { fill: c || '#8d2f37', stroke: XS.INK, lw: 'hair' }); g.poly([x + w - 0.12, y + h + 0.1, x + w + 0.08, y + h + 0.1, x + w + 0.1, y - 0.05, x + w - 0.05, y - 0.05], { fill: c || '#8d2f37', stroke: XS.INK, lw: 'hair' }); g.line(x - 0.12, y + h + 0.1, x + w + 0.12, y + h + 0.1, { stroke: '#c8a24a', lw: 'fine' }); },
    case: function (g, x, y, c) { g.rrect(x, y, 0.55, 0.38, 0.04, { fill: c || '#5a3a24', stroke: XS.INK, lw: 'hair' }); g.rect(x + 0.22, y + 0.38, 0.12, 0.05, '#2a2420'); }
  };
  /* generic stateroom / cabin row (nominal coords). cls: 1,2,3,'crew'. Every cabin draws its own mix of furniture so no two neighbours look alike. */
  T.cabins = function (g, x0, x1, deck, cls, seed, o) {
    var K = XS.kit, C = T.COL, INK = XS.INK, F = T.furn, y = T.DK[deck], top = T.DK[T.UP[deck]] - 0.2, h = top - y, r = XS.rand(seed || 7), o2 = o || {};
    var mod = cls === 1 ? 4.1 : cls === 2 ? 3.3 : cls === 3 ? 2.6 : 3.0, n = Math.max(1, Math.round((x1 - x0) / mod)), w = (x1 - x0) / n, i, x;
    var walls1 = ['#EFE9DA', '#dfe6d2', '#ead9cf', '#d9dfe8', '#e9e2c6', '#B98A52'], carp = ['#8d2f37', '#2F4C7A', '#4F7A5A', '#7a4a6a', '#9a6a3a'], dresses = ['#5a6a9a', '#7a3a4a', '#3a5a4a', '#c9b8d8', '#e0d0b0'], walls2 = ['#F1EEE4', '#ece6d4', '#e6ebe4'];
    var big = deck === 'A' || deck === 'B', prevK = -1;
    for (i = 0; i < n; i++) {
      x = x0 + i * w; var k = r.int(0, 5), far = g.px > 7, v = r.int(0, 5), close = g.px > 14, xr = x + w;
      if (k === prevK) k = (k + 2) % 6; prevK = k;
      if (cls === 1) {
        T.rm(g, x, x + w, y, top, walls1[k], carp[k % 5], { panel: 0.8, dado: k === 5 ? C.mahog : undefined });
        if (far) { var flip = v % 2 === 1, bx = flip ? xr - 2.25 : x + 0.25, lx = flip ? x + 0.2 : xr - 1.15, mx = flip ? x + 1.35 : x + 2.45;
          K.bed(g, bx, y, 2.0, { blanket: ['#e7dcc0', '#c9d6e2', '#d8c9e2', '#e2cfc0'][v % 4], head: flip ? 'right' : true, color: k % 3 ? 'brass' : 'mahogany' });
          if (v === 2 || v === 5) { g.rect(lx, y, 0.95, 1.9, { fill: C.mahog, stroke: INK, lw: 'fine' }); g.rect(lx + 0.05, y + 0.05, 0.85, 1.8, { fill: '#3a2420' }); F.dress(g, lx + 0.5, y - 0.02, dresses[k % 5]); g.poly([lx + 0.95, y + 1.9, lx + 1.3, y + 1.75, lx + 1.3, y + 0.15, lx + 0.95, y], { fill: '#7a3a2a', stroke: INK, lw: 'hair' }); }   /* wardrobe standing open */
          else K.locker(g, lx, y, 0.95, 1.9, { color: 'mahogany' });
          if (v < 3) F.wash(g, mx, y); else F.desk(g, mx - 0.1, y, k === 5 ? '#4a2418' : undefined);
          if (close) { if (big) { g.rect(x + w / 2 - 0.45, y + 1.05, 0.9, 0.75, { fill: '#cfe0e6', stroke: C.brass, lw: 'fine' }); g.line(x + w / 2, y + 1.05, x + w / 2, y + 1.8, { stroke: C.brass, lw: 'hair' }); F.curtain(g, x + w / 2 - 0.45, y + 1.05, 0.9, 0.75, carp[(k + 2) % 5]); }
            else K.window(g, x + w / 2 - 0.25, y + 1.3, 0.5, 0.5, { type: 'porthole', frame: 'brass' });
            g.circle(x + w / 2, top - 0.12, 0.08, { fill: C.lamp, stroke: INK, lw: 'hair' });
            if (v !== 1) F.trunk(g, flip ? xr - 2.05 : x + 1.4, y + 0.02, ['#6a4a30', '#3a4a5a', '#7a2f2a'][v % 3]); else F.hatbox(g, bx + 1.5, y + 0.55, '#e7d6c0');
            if (v === 0 || v === 4) F.hatbox(g, lx + 0.25, y + 1.9, ['#e7d6c0', '#cfd8e0'][v % 2]); if (v === 3) F.coat(g, flip ? xr - 0.3 : x + 0.3, y, '#2a2d38'); if (k % 2) F.pic(g, flip ? xr - 1.6 : x + 0.8, y + 1.45, ['#7a9a8a', '#9a7a6a', '#6a7a9a'][k % 3]); } }
      } else if (cls === 2) {
        T.rm(g, x, x + w, y, top, walls2[k % 3], ['#8a6a52', '#7a5a4a', '#6a5a4a'][v % 3], {});
        if (far) { var f2 = v % 2 === 1, kx = f2 ? xr - 2.1 : x + 0.2;
          K.bunk(g, kx, y, 1.9, { tiers: 2, color: 'mahogany' }); g.rect(f2 ? x + 0.25 : xr - 0.8, y, 0.55, 1.05, { fill: C.mahog, stroke: INK, lw: 'fine' });
          if (close) { K.window(g, f2 ? x + 0.3 : xr - 0.75, y + 1.4, 0.45, 0.45, { type: 'porthole', frame: 'brass' });
            var cy = y + 1.05 + 0.75, cc = ['#7a2f35', '#2F4C7A', '#4F6A4A'][k % 3];                                           /* berth curtain on its rail, drawn back */
            g.line(kx, cy + 0.12, kx + 1.9, cy + 0.12, { stroke: C.brass, lw: 'fine' }); g.poly([kx + (f2 ? 1.6 : 0.05), cy + 0.12, kx + (f2 ? 1.85 : 0.3), cy + 0.12, kx + (f2 ? 1.8 : 0.25), y + 0.95, kx + (f2 ? 1.65 : 0.1), y + 0.95], { fill: cc, stroke: INK, lw: 'hair' });
            if (v === 0 || v === 3) F.case(g, f2 ? xr - 1.6 : x + 1.0, y + 0.02); if (v === 2) F.coat(g, f2 ? x + 1.1 : xr - 1.1, y + 0.05, '#4a3a2a'); if (v === 4) { F.hatbox(g, f2 ? x + 0.3 : xr - 0.72, y + 1.05); } if (k % 2) F.pic(g, f2 ? xr - 1.3 : x + 1.0, y + 1.9, '#9a8a6a'); } }
      } else if (cls === 3) {
        T.rm(g, x, x + w, y, top, C.third, C.thirdFloor, {});
        if (far) { var f3 = false;     /* bunks stay at the left: sleepers elsewhere are placed with T.bunkC */ K.bunk(g, f3 ? xr - 2.1 : x + 0.2, y, 1.9, { tiers: 2, color: 'white', gap: 0.95 });
          if (close) { g.rect(f3 ? x + 0.15 : xr - 0.45, y + 0.7, 0.3, 0.25, { fill: '#f4f1ea', stroke: INK, lw: 'hair' }); g.rect(f3 ? xr - 1.7 : x + 0.3, top - 0.35, 1.4, 0.16, { fill: '#e8dcc0', stroke: INK, lw: 'hair' });
            if (v < 2) F.case(g, f3 ? x + 0.1 : xr - 0.65, y + 0.02, ['#5a4a3a', '#3a3a3a'][v]); if (v === 2 || v === 5) F.coat(g, f3 ? x + 0.3 : xr - 0.3, y + 0.05, ['#4a3a2a', '#3a4a5a'][v % 2]); if (v === 3) g.rrect(f3 ? xr - 1.2 : x + 0.9, y + 1.25, 0.5, 0.2, 0.06, { fill: '#c9b89a', stroke: INK, lw: 'hair' }); } }
      } else {
        T.rm(g, x, x + w, y, top, '#e9e2c6', '#6f5a48', { dado: '#3f5a48', dadoH: 0.9 });
        if (far) { K.bunk(g, x + 0.15, y, 1.9, { tiers: 2, color: 'iron', gap: 0.9 }); if (close) { g.rect(x + w - 0.6, y + 1.2, 0.08, 0.7, '#c9a646'); g.rect(x + w - 0.45, y + 1.1, 0.1, 0.8, '#2a3550'); if (v % 2) K.sack(g, x + w - 0.75, y, 0.5, { n: 1, color: 'canvas' }); else F.coat(g, x + w - 0.35, y, '#2a2a30'); } }
      }
      if (i > 0) g.rect(x - 0.035, y, 0.07, h, { fill: '#d8d2c2', stroke: INK, lw: 'hair' });
      if (far && !o2.noDoor) { var dx = cls === 1 ? (v % 2 === 1 ? 1.28 : w - 2.0) : cls === 2 ? (v % 2 === 1 ? 0.48 : w - 1.2) : w - 1.2; K.door(g, x + dx, y, 0.72, 1.95, { type: 'panel', color: cls === 1 ? 'mahogany' : cls === 2 ? 'oak' : 'white', open: r.chance(0.2) ? 0.6 : 0 }); }
    }
  };
  /* where T.cabins puts its bunks: centre x of the bunk nearest x, and the dy (above the floor) of a sleeper on tier k */
  T.bunkC = function (x0, x1, cls, x) { var mod = cls === 1 ? 4.1 : cls === 2 ? 3.3 : cls === 3 ? 2.6 : 3.0, n = Math.max(1, Math.round((x1 - x0) / mod)), w = (x1 - x0) / n, i = Math.max(0, Math.min(n - 1, Math.floor((x - x0) / w)));
    return x0 + i * w + (cls === 'crew' ? 0.15 : 0.2) + 0.95; };
  T.bunkDy = function (cls, k) { return 0.36 + k * (cls === 'crew' ? 0.9 : cls === 3 ? 0.95 : 0.8); };
  /* crank kinematics of the reciprocating engine (side elevation: everything moves vertically) */
  T.eng = function (S, i, out) {
    var E = T.ENG, th = S.state.ang - E.cyl[i].ph * Math.PI / 180, c = Math.cos(th), sn = Math.sin(th);
    out.pin = E.axis + E.r * c; out.xh = E.axis + E.r * c + Math.sqrt(E.L * E.L - E.r * E.r * sn * sn); out.pist = out.xh + 2.59; out.sn = sn; out.c = c; out.th = th; return out;
  };
  T.fireOn = function (S) { var a = S.actionRunning('watch') ? S.actionTime('watch') : -1; return !(a > 40 && a < 72); };
})();

XS.registerScene({
  id: 'titanic',
  title: 'RMS Titanic',
  subtitle: 'Centreline section at sea · Sunday 14 April 1912, about 5:50 pm',
  bounds: { x0: -8, y0: -18, x1: 278, y1: 68 },
  nameSet: 'edwardian', maxPx: 170,
  home: { x: 133, y: 16, w: 306 },        // whole hull stem to rudder (the engine trims ~5 % off each end of a long subject)
  parts: ['z-context.js', 'z-fwd.js', 'z-boilers.js', 'z-engines.js', 'z-aft.js', 'z-lower-pax.js', 'z-upper-pax.js', 'z-topside.js', 'people.js', 'stories.js', 'actions.js', 'mech-flows.js', 'labels.js'],

  background: function (g, view, t, S) {
    var K = XS.kit, d = S.state.dusk, mix = XS.col.mix;
    /* three flat sky zones (horizon, middle, high) whose joins are hidden under two cloud banks; dusk steps day -> gold -> rose -> violet */
    var key = function (a) { var u = d * 3, k = Math.min(2, Math.floor(u)); return mix(a[k], a[k + 1], u - k); };
    var zLow = key(['#EAD3AA', '#F0BE6A', '#E39A86', '#6e5a8a']), zMid = key(['#9DB2C8', '#D2A57E', '#B97E92', '#463d6c']), zTop = key(['#6382A8', '#5E6C9C', '#4C4A80', '#24284d']);
    var bLow = key(['#e4dcd0', '#f2cf8e', '#eab0a2', '#7d6c98']), bLowSh = key(['#c9c4bf', '#d89a5e', '#c98a8a', '#5a4c7a']), bHi = key(['#c2cfdc', '#c7a2a8', '#a07c9c', '#3a3864']), bHiSh = key(['#a4b4c6', '#a8848e', '#86637e', '#2e2c52']);
    var vx0 = view.x0 - 2, vw = view.x1 - view.x0 + 4, yA = 26, yB = 54;
    if (view.y1 > yB) g.rect(vx0, yB, vw, view.y1 - yB + 2, zTop);
    if (view.y1 > yA && view.y0 < yB) g.rect(vx0, yA, vw, yB - yA, zMid);
    if (view.y0 < yA) g.rect(vx0, Math.min(0, view.y0) - 1, vw, yA - Math.min(0, view.y0) + 1, zLow);
    var bank = function (yc, h, cf, cs, seed) {                 // a flat cloud bank: a band with lumpy tops and a shaded base
      if (view.y0 > yc + h * 2.2 || view.y1 < yc - h * 1.6) return;
      var c = g.ctx, step = 9, x, i0 = Math.floor(view.x0 / step) - 2, i1 = Math.ceil(view.x1 / step) + 2, i;
      c.beginPath(); c.rect(vx0, yc - h * 0.55, vw, h * 1.1);
      for (i = i0; i <= i1; i++) { x = i * step + XS.hash(i, seed) * 4; var r = h * (0.7 + 0.9 * XS.hash(i, seed + 1)); c.moveTo(x + r * 1.6, yc + h * 0.3); c.ellipse(x, yc + h * 0.3, r * 1.6, r, 0, 0, 6.2832); }
      g.paint({ fill: cf });
      c.beginPath(); for (i = i0; i <= i1; i++) { x = i * step + 4.5 + XS.hash(i, seed + 2) * 4; var r2 = h * (0.5 + 0.5 * XS.hash(i, seed + 3)); c.moveTo(x + r2 * 2, yc - h * 0.45); c.ellipse(x, yc - h * 0.45, r2 * 2, r2 * 0.6, 0, 0, 6.2832); }
      g.paint({ fill: cs });
    };
    bank(yA, 2.4, bLow, bLowSh, 3); bank(yB, 3.2, bHi, bHiSh, 7);
    if (d > 0.3) { g.alpha(d); K.stars(g, view, { n: 70, cell: 200 }); g.alpha(1); }
    // low sun glow to the west (left), flat discs
    g.circle(-34, 18 - 10 * d, 26, { fill: mix('#F8E3B0', '#D9824A', d), alpha: 0.35 }); g.circle(-34, 18 - 10 * d, 9, { fill: mix('#FFF3CF', '#E89A5A', d), alpha: 0.8 * (1 - d) });
    // high cirrus streaks catching pink
    // a higher, broken deck of fair-weather cloud (fills the overview sky; flat discs, no gradients)
    for (var j = 0; j < 9; j++) { var qx = -60 + j * 47 + (j * 53 % 31), qy = 82 + (j * 41 % 26), qw = 14 + (j * 17 % 13);
      g.ellipse(qx, qy, qw, 2.2 + (j % 3) * 0.6, { fill: mix('#9fb3c9', '#3a3f5e', d), alpha: 0.55 }); g.ellipse(qx - qw * 0.3, qy + 1.6, qw * 0.55, 1.8, { fill: mix('#c8d3df', '#4a4a6a', d), alpha: 0.55 }); g.ellipse(qx + qw * 0.35, qy + 1.1, qw * 0.45, 1.5, { fill: mix('#b4c3d4', '#45456a', d), alpha: 0.5 }); }
    for (var i = 0; i < 6; i++) { var cx = -20 + i * 62 + (i * 37 % 23), cy = 52 + (i * 29 % 15); g.ellipse(cx, cy, 22 + (i * 13 % 9), 0.7 + (i % 3) * 0.3, { fill: mix('#F3D5C8', '#8a5a6a', d), alpha: 0.55 }); g.ellipse(cx + 9, cy + 1.4, 12, 0.4, { fill: mix('#F8E6DA', '#6a4a6a', d), alpha: 0.5 }); }
  },

  tour: [
    { x: 134, y: 18, w: 300, title: 'RMS Titanic, 5:50 pm, 14 April 1912', text: 'Four days out, flat calm, 22 knots. A centreline slice from stem to rudder: eleven levels, sixteen watertight compartments, some 2,200 people.' },
    { x: 61, y: 18.4, w: 18, title: 'The bridge', text: 'An officer of the watch, a quartermaster at the wheel, brass telegraphs to the engines and one switch for the watertight doors. Everything else is 190 m behind them.' },
    { x: 83.3, y: 19.5, w: 10, title: 'The Marconi room', text: 'Two young operators and a 5 kW spark set. Its signals leap from the aerial between the masts; replies come back as ticks in the headphones.' },
    { x: 92, y: 13.5, w: 26, title: 'The Grand Staircase', text: 'Seven levels of English oak under a glass dome, with three electric lifts beside it.' },
    { x: 135, y: 7.6, w: 50, title: 'Dining saloon and galley', text: 'The largest room afloat is being laid for 7 o\'clock. Next door, one coal-fired kitchen cooks for a thousand.' },
    { x: 78, y: 2.2, w: 36, title: 'Pool and Turkish baths', text: 'Directly above the boilers: a heated sea-water pool and a Moorish cooling room.' },
    { x: 84, y: -1.5, w: 30, title: 'Boiler Room 5', text: 'Five boilers abreast, thirty furnaces, firemen working to a gong. A trimmer\'s barrow keeps each heap fed.' },
    { x: 108, y: 8.3, w: 62, title: 'Six boiler rooms', text: '29 boilers and 159 furnaces burn about 630 tons of coal a day. Steam flows aft; coal dust goes everywhere.' },
    { x: 166, y: -3.2, w: 28, title: 'The reciprocating engines', text: 'Low, high, intermediate, low: four cylinders, 75 turns a minute, 15,000 horsepower a side.' },
    { x: 186.5, y: -5.3, w: 20, title: 'The turbine', text: 'Exhaust steam, already used three times, spins a 12 ft rotor for a third propeller.' },
    { x: 254, y: -1.5, w: 30, title: 'Three propellers and the rudder', text: 'Two 38-ton wing screws, a centre screw, and a 101-ton rudder in their wash.' },
    { x: 246, y: 9, w: 42, title: 'Third class and the poop', text: 'Under the stern: the general room, the promenade on the poop, and the wake stretching to the horizon.' }
  ],

  build: function (S) {
    var T = XS.sc_titanic, K = XS.kit, M = XS.mat, INK = XS.INK, C = T.COL, DK = T.DK, Y = T.Y;
    S.T = T;
    /* state: everything that moves. N = recip rpm, Nt = turbine rpm, turb = change-over 0..1 (1 = turbine), wt = doors 0 open..1 shut */
    S.state = { ang: 0, angT: 0, angD: 0, N: 75, Nt: 165, turb: 1, speed: 22, way: 0, wt: 0, dusk: 0, blow: 0, rud: 0, wheel: 0, key: 0, spark: 0, dinner: 0 };

    /* ================= hull interior base + exterior ends ================= */
    S.back({ z: -100, name: 'hull base', bbox: [5, -10.6, 268, 22] }, function (g) {
      g.poly([6, -10.45, 254.4, -10.45, 254.4, -4.3, 258.9, -4.3, 259.08, -1.2, 259.08, Y('C', 259), 6, Y('C', 6)].concat([]), { fill: C.base });
      g.poly(T.bandPts(6, 259.08, 'G', 'C'), { fill: C.base });
      g.poly(T.bandPts(6, 37, 'C', 'B'), { fill: C.base }); g.poly(T.bandPts(52.5, 220, 'C', 'B'), { fill: C.base }); g.poly(T.bandPts(54.5, 198.5, 'B', 'A'), { fill: C.base });
      g.poly(T.bandPts(234.5, 263, 'C', 'B'), { fill: C.base });
    });
    S.front({ z: 30, name: 'bow exterior', bbox: [-2, -10.7, 6.3, 15.6] }, function (g) {
      var stem = [-1.6, 15.3, -1.45, 14.16, -0.95, 9, -0.5, 4.5, 0, 0, 0.2, -4, 0.55, -7.2, 1.3, -9.2, 2.6, -10.15, 4.5, -10.54];
      g.poly(stem.concat([6, -10.54, 6, 15.05]), { fill: C.hull, stroke: INK, lw: 'cut' });
      g.poly([0, 0, 0.2, -4, 0.55, -7.2, 1.3, -9.2, 2.6, -10.15, 4.5, -10.54, 6, -10.54, 6, 0.25, -0.02, 0.25], { fill: C.anti });
      g.poly([-1.6, 15.3, -1.45, 14.16, -1.2, 11.6, 6, 11.3, 6, 15.05], { fill: C.white, stroke: INK, lw: 'fine' });
      g.poly([-1.2, 11.6, 6, 11.3, 6, 11.08, -1.17, 11.38], { fill: C.gold });
      g.line(6, -10.54, 6, 15.05, { stroke: INK, lw: 'cut' });
      if (g.px > 6) { K.plating(g, 0.4, 0.4, 5.6, 10.6, { color: C.hull, strake: 1.8, plate: 9, rivets: g.px > 30 }); g.text('TITANIC', 2.9, 10.2, { size: 0.62, fill: C.gold, align: 'center', weight: 700, spacing: 0.08 });
        [[2.2, 12.6], [4.2, 12.55], [1.2, 6.5], [3.4, 6.4], [5.2, 6.3], [2.2, 3.4], [4.4, 3.3]].forEach(function (p) { g.circle(p[0], p[1], 0.17, { fill: '#e9c98a', stroke: C.brass, lw: 'fine' }); });
        g.ellipse(2.4, 9.0, 0.5, 0.62, { fill: '#0d0e13', stroke: INK, lw: 'fine' });
        /* stockless bower anchor housed in its hawse pipe: shank drawn up into the pipe, crown and flukes against the shell */
        g.rect(2.28, 7.2, 0.24, 1.8, { fill: '#2a2c34', stroke: '#6a6e78', lw: 'fine' });
        g.poly([1.75, 7.35, 3.05, 7.35, 3.2, 6.95, 1.6, 6.95], { fill: '#2a2c34', stroke: '#6a6e78', lw: 'fine' });
        g.poly([1.6, 6.95, 1.95, 7.35, 1.85, 8.25, 1.5, 7.75], { fill: '#2a2c34', stroke: '#6a6e78', lw: 'fine' }); g.poly([3.2, 6.95, 2.85, 7.35, 2.95, 8.25, 3.3, 7.75], { fill: '#2a2c34', stroke: '#6a6e78', lw: 'fine' });
        for (var i = 0; i < 6; i++) g.text(['XXXV', 'XXXIV', 'XXXIII', 'XXXII', 'XXXI', 'XXX'][i], 1.0 + i * 0.05, 0.05 - i * 0.3048 * 1.0 - 0.3, { size: 0.2, fill: '#fff', minPx: 4 }); }
    });
    S.front({ z: 30, name: 'stern exterior', bbox: [258.5, -1.5, 268, 15] }, function (g) {
      var kn = Y('C', 267);
      g.poly([259.08, -1.2, 261.5, 0.6, 264.3, 3.4, 266.4, 6.6, 267.3, 9.6, 267.46, 10.2, 259.08, Y('C', 259) - 0.2], { fill: C.hull, stroke: INK, lw: 'cut' });
      g.poly([259.08, -1.2, 261.5, 0.6, 261.0, 0.25, 259.08, 0.25], { fill: C.anti });
      g.poly([259.08, Y('C', 259) - 0.2, 267.46, 10.2, 267.44, 10.0, 259.08, Y('C', 259) - 0.42], { fill: C.gold });
      if (g.px > 6) { g.text('TITANIC', 263.0, 8.1, { size: 0.5, fill: C.gold, align: 'center', weight: 700, spacing: 0.06, rot: 0.06 }); g.text('LIVERPOOL', 262.6, 7.35, { size: 0.36, fill: C.gold, align: 'center', weight: 700, spacing: 0.06, rot: 0.06 });
        [[260.4, 5.2], [262.3, 5.3], [264.4, 5.5], [260.6, 2.4], [262.2, 2.9]].forEach(function (p) { g.circle(p[0], p[1], 0.17, { fill: '#e9c98a', stroke: C.brass, lw: 'fine' }); }); }
      g.poly([267.46, 10.2, 267.35, 14.1, 267.2, 14.1, 267.26, kn], { fill: C.white, stroke: INK, lw: 'cut' });       // poop bulwark (cut at the taffrail)
    });

    /* ================= double bottom, keel, stern frame ================= */
    S.back({ z: -90, name: 'double bottom', bbox: [13.5, -10.6, 248.6, -8.5] }, function (g) {
      var tanks = [[14.02, 58.83, '#7a4a40', 0], [58.83, 127.41, '#5f8f8f', 0.8], [127.41, 195.07, '#7fb0c9', 0.85], [195.07, 248.11, '#5f8f8f', 0.7]];
      tanks.forEach(function (tk) { g.rect(tk[0], -10.4, tk[1] - tk[0], 1.46, { fill: '#55414a' }); if (tk[3]) g.rect(tk[0], -10.4, tk[1] - tk[0], 1.46 * tk[3], { fill: tk[2] }); });
      g.rect(156.67, -8.94, 21.03, 0.31, { fill: '#7fb0c9' });
      if (g.px > 7) { var c = g.ctx, x, x0 = Math.max(14.02, Math.floor(g.visX0(14) / 0.914) * 0.914), x1 = g.visX1(248.1);
        c.beginPath(); for (x = x0; x < x1; x += 0.914) { c.moveTo(x, -10.4); c.lineTo(x, -8.94); } g.paint({ stroke: '#2b3148', lw: 'fine' });
        if (g.px > 16) { c.beginPath(); for (x = x0 + 0.457; x < x1; x += 0.914) { c.moveTo(x + 0.28, -9.67); c.ellipse(x, -9.67, 0.28, 0.42, 0, 0, 6.3); } g.paint({ fill: 'rgba(20,24,40,0.45)', stroke: '#2b3148', lw: 'hair' }); }
        [-10.05, -9.7, -9.3].forEach(function (y) { g.line(14.02, y, 248.1, y, { stroke: '#2b3148', lw: 'hair' }); }); }
    });
    S.front({ z: 5, name: 'keel+tank top', bbox: [4, -10.7, 260, -8.5] }, function (g) {
      g.rect(6, -10.54, 248.4, 0.14, { fill: C.steel }); g.rect(254.4, -10.54, 5.2, 0.45, { fill: C.steel, stroke: INK, lw: 'fine' });
      g.rect(14.02, -9.0, 142.65, 0.07, { fill: C.steel }); g.rect(156.67, -8.69, 21.03, 0.07, { fill: C.steel }); g.rect(177.7, -9.0, 70.4, 0.07, { fill: C.steel });
      g.rect(6, -10.54, 8.02, 0.34, { fill: C.steel });
    });
    /* the propeller aperture between sternpost and rudder post: open water, drawn lighter so it does not read as a tank */
    S.back({ z: -95, name: 'prop aperture', bbox: [254, -10.5, 259, -4] }, function (g) {
      g.poly([254.4, -10.4, 258.75, -10.4, 258.75, -4.3, 257.6, -3.6, 255.6, -3.6, 254.4, -4.3], { fill: '#3f8a96' });
      g.rect(254.4, -10.4, 4.35, 1.6, { fill: '#367c88' });
      if (g.px > 8) { var c = g.ctx, yy; c.beginPath(); for (yy = -9.9; yy < -4.4; yy += 0.7) { c.moveTo(254.6, yy); c.quadraticCurveTo(256.5, yy + 0.12, 258.5, yy); } g.paint({ stroke: '#7cc0c4', lw: 'hair' });
        g.text('open water', 254.6, -10.0, { size: 0.22, fill: '#d8f0ee', align: 'left', minPx: 7 }); }
    });
    S.front({ z: 6, name: 'stern frame', bbox: [248, -10.7, 259.4, -1] }, function (g) {
      g.poly([248.11, -10.4, 254.4, -10.4, 254.4, -4.3, 255.6, -3.6, 257.6, -3.6, 258.75, -4.3, 259.08, -1.2, 258.7, -1.2, 258.5, -3.3, 257.5, -3.25, 255.7, -3.25, 254.05, -4.1, 254.05, -6.2, 251, -7.6, 248.11, -8.2], { cut: 'steel' });
      g.rect(258.75, -10.09, 0.33, 5.8, { cut: 'steel', lw: 'obj' });
    });

    /* ================= decks (cut plane) ================= */
    Object.keys(T.DECKS).forEach(function (dk) {
      S.front({ z: 10, name: 'deck ' + dk, bbox: [5, DK[dk] - 0.4, 268, DK[dk] + 2.6] }, function (g) {
        T.DECKS[dk].forEach(function (sg) { if (g.vis(sg[0], DK[dk] - 0.4, sg[1], DK[dk] + 2.6)) g.poly(T.bandPts(sg[0], sg[1], dk, dk, -0.2, 0), { fill: C.steel }); });
        (T.WEATHER[dk] || []).forEach(function (sg) { g.poly(T.bandPts(sg[0], sg[1], dk, dk, -0.07, 0), { fill: C.pine }); });
      });
      S.back({ z: -5, name: 'beams ' + dk, minPx: 16, bbox: [5, DK[dk] - 0.5, 268, DK[dk] + 2.6] }, function (g) {
        var c = g.ctx; c.beginPath();
        T.DECKS[dk].forEach(function (sg) { var x0 = Math.max(sg[0], g.visX0(sg[0])), x1 = Math.min(sg[1], g.visX1(sg[1])), x; for (x = Math.ceil(x0 / 0.914) * 0.914; x < x1; x += 0.914) { var y = Y(dk, x); c.moveTo(x, y - 0.2); c.lineTo(x, y - 0.42); c.lineTo(x + 0.1, y - 0.42); } });
        g.paint({ stroke: '#39405a', lw: 'fine' });
      });
    });
    S.front({ z: 10, name: 'roofs', bbox: [57, 18, 208, 21] }, function (g) {
      T.ROOF.forEach(function (r) { var s = T.s((r[0] + r[1]) / 2); g.rect(r[0], r[2] + s - 0.14, r[1] - r[0], 0.14, { fill: C.steel }); });
    });

    /* ================= bulkheads ================= */
    S.front({ z: 12, name: 'bulkheads', bbox: [13, -10.5, 249, 12] }, function (g) {
      T.BH.forEach(function (b) {
        var x = b[1], top = Y(b[2], x) - 0.2, gaps = [], y = b[0] === 'A' ? -10.4 : (x > 156.6 && x < 177.8 ? -8.63 : -8.94), i;
        if (!g.vis(x - 1, -10.5, x + 1, 12)) return;
        if (b[4]) gaps.push([DK.plate, DK.plate + 1.72]);
        b[3].forEach(function (d) { gaps.push([Y(d, x), Y(d, x) + 2.0]); });
        gaps.sort(function (a, c) { return a[0] - c[0]; });
        for (i = 0; i < gaps.length; i++) { if (gaps[i][0] > y) g.rect(x - 0.08, y, 0.16, gaps[i][0] - y, { fill: C.steel, stroke: INK, lw: 'hair' }); y = gaps[i][1]; }
        g.rect(x - 0.08, y, 0.16, top - y, { fill: C.steel, stroke: INK, lw: 'hair' });
        if (g.px > 22) for (y = -8.6; y < top - 0.4; y += 0.75) g.line(x + 0.08, y, x + 0.2, y, { stroke: C.steel, lw: 'fine' });
        if (g.px > 9 && g.px < 40) g.text(b[0], x, top + 0.34, { size: 0.42, fill: '#fff', align: 'center', minPx: 5, halo: C.steel, weight: 700 });
      });
    });

    /* ================= casings (uptakes, engine light-and-air well, funnel 4 trunk) ================= */
    T.CAS.forEach(function (cs, i) {
      var x0 = cs[0], x1 = cs[1], lo = i === 3 ? 'E' : 'F';
      S.back({ z: -40, name: 'casing void ' + i, bbox: [x0 - 0.5, 0.5, x1 + 0.5, 22] }, function (g) {
        var yb = Y(lo, x0), yt = Y('roof', x0), H = yt - yb, c = g.ctx, k, y;
        g.poly([x0, Y(lo, x0), x1, Y(lo, x1), x1, Y('roof', x1), x0, Y('roof', x0)], { fill: i === 3 ? '#d5d8d0' : i === 4 ? '#c4c6c4' : '#3b3236' });
        g.shade(x0, yb, 0.5, H, 0.14); g.shade(x1 - 0.7, yb, 0.7, H, 0.12);
        var decks = ['E', 'D', 'C', 'B', 'A', 'boat'].filter(function (d) { return Y(d, x0) > yb + 0.5 && Y(d, x0) < yt - 0.3; });
        if (i < 3) {                     /* boiler uptakes: the flue of each boiler end rises as a duct and leans into the funnel */
          T.CASFL[i].forEach(function (fx, n) {
            var fc = T.FUN[i], top = yt + 0.15, lean = (fc + (fx - (x0 + x1) / 2) * 0.55) - fx, w = 0.95;
            g.poly([fx - w / 2, yb, fx + w / 2, yb, fx + w / 2, yt - 5, fx + w / 2 + lean, top, fx - w / 2 + lean, top, fx - w / 2, yt - 5], { fill: '#9a8274', stroke: XS.INK, lw: 'fine' });
            g.light(fx - w / 2 + 0.06, yb, 0.16, yt - 5 - yb, 0.22); g.shade(fx + w / 2 - 0.3, yb, 0.26, yt - 5 - yb, 0.2);
            if (g.px > 5) for (y = yb + 1.4; y < yt - 5; y += 1.4) g.rect(fx - w / 2 - 0.05, y, w + 0.1, 0.08, { fill: '#5e4a42' });
            if (g.px > 14) { g.rect(fx - 0.25, yb + 1.9 + (n % 2) * 2.7, 0.5, 0.42, { fill: '#6e5a50', stroke: XS.INK, lw: 'hair' }); g.circle(fx + 0.15, yb + 2.1 + (n % 2) * 2.7, 0.03, C.brass); }
          });
          if (g.px > 4) g.text('uptakes to funnel ' + (i + 1), (x0 + x1) / 2, yb + 6.2, { size: 0.36, fill: '#f0e6d8', align: 'center', minPx: 6, maxPx: 60, halo: '#3b3236' });
        } else if (i === 3) {           /* engine-room light-and-air casing: gratings, ladders, vent trunks, lamps, skylight above */
          [161.0, 169.6].forEach(function (vx, n) { g.rect(vx - 0.45, yb, 0.9, H, { fill: '#e6e8e2', stroke: XS.INK, lw: 'fine' }); g.shade(vx + 0.15, yb, 0.3, H, 0.14);
            if (g.px > 8) for (y = yb + 2; y < yt; y += 2.6) g.rect(vx - 0.5, y, 1.0, 0.08, { fill: '#9aa0a4' }); });
          // the skylight light-well: a pale shaft of daylight falling from the engine-room skylight to the cylinder tops
          g.rect(163.0, yb, 4.85, H, { fill: '#f4efd8' });
          if (g.px > 5) { g.alpha(0.35); for (k = 0; k < 4; k++) g.poly([163.4 + k * 1.1, yt, 164.0 + k * 1.1, yt, 163.7 + k * 1.1 - 0.5, yb, 163.2 + k * 1.1 - 0.5, yb], { fill: '#fffbe6' }); g.alpha(1); }
          g.rect(162.6, yb, 0.35, H, { fill: '#b8713e', stroke: XS.INK, lw: 'hair' }); g.rect(167.9, yb, 0.25, H, { fill: '#e9e6dc', stroke: XS.INK, lw: 'hair' });
          // vent trunk fans and hanging chain blocks for lifting cylinder covers
          if (g.px > 8) { [Y('D', 161), Y('B', 161)].forEach(function (fy) { XS.kit.fan(g, 161.0, fy + 1.2, 0.34, 0.4, {}); });
            [162.1, 168.8].forEach(function (hx) { g.line(hx, yt - 1.0, hx, Y('C', hx) + 0.6, { stroke: '#4a4d5e', lw: 'fine', dash: [1.5, 1] }); g.rect(hx - 0.14, Y('C', hx) + 0.35, 0.28, 0.25, { fill: '#5a6270', stroke: XS.INK, lw: 'hair' });
              g.arc(hx, Y('C', hx) + 0.22, 0.12, Math.PI, 2 * Math.PI, { stroke: '#4a4d5e', lw: 'fine' }); }); }
          var bays = [Y('E', 165), Y('D', 165), Y('C', 165), Y('B', 165), Y('A', 165), yt].filter(function (v, n, A) { return n === 0 || v - A[n - 1] > 0.5; });
          for (k = 0; k + 1 < bays.length; k++) { var ya = bays[k] + 0.1, yz = bays[k + 1] - 0.3; if (k === 3) continue;      /* B..A is the restaurant, drawn across */
            g.line(163.2, ya, 167.7, yz, { stroke: '#c8c4b4', lw: 'hair' }); g.line(163.2, yz, 167.7, ya, { stroke: '#c8c4b4', lw: 'hair' }); }
          var yg = yt - 1.0; g.rect(160.2, yg, 10.6, 0.32, { fill: '#5a6270', stroke: XS.INK, lw: 'fine' });                         /* overhead crane girder for lifting cylinder covers */
          if (g.px > 6) { g.rect(164.6, yg - 0.35, 0.9, 0.35, { fill: '#3a4050', stroke: XS.INK, lw: 'hair' }); g.line(165.05, yg - 0.35, 165.05, Y('C', 165) + 0.9, { stroke: '#4a4d5e', lw: 'fine', dash: [2, 1.5] }); g.poly([164.85, Y('C', 165) + 0.9, 165.25, Y('C', 165) + 0.9, 165.05, Y('C', 165) + 0.6], { fill: '#4a4d5e' });
            g.text('ENGINE-ROOM CASING', 165.4, Y('D', 165) + 1.4, { size: 0.32, fill: '#6a6e78', align: 'center', minPx: 5, maxPx: 70, spacing: 0.1 }); }
        } else {                        /* funnel-4 trunk: engine-room ventilation, galley and smoke-room flues */
          g.rect(178.4, yb, 2.2, H, { fill: '#dfe2de', stroke: XS.INK, lw: 'fine' }); g.shade(179.9, yb, 0.7, H, 0.12);
          g.rect(181.1, yb, 0.7, H, { fill: '#4a4246', stroke: XS.INK, lw: 'fine' }); g.rect(182.4, Y('A', x0), 0.45, yt - Y('A', x0), { fill: '#4a4246', stroke: XS.INK, lw: 'fine' });
          if (g.px > 8) { g.text('vent trunk', 179.5, yb + 1.2, { size: 0.26, fill: '#4a4d5e', align: 'center', rot: 1.5708, minPx: 6 }); g.text('galley flue', 181.45, yb + 1.2, { size: 0.24, fill: '#e8e0d0', align: 'center', rot: 1.5708, minPx: 6 }); }
          if (g.px > 7) XS.kit.ladder(g, 183.4, yb, yt, { color: 'iron', w: 0.4 });
        }
        if (i === 3 || i < 3) {          /* gratings at every deck and a ladder up one side */
          decks.forEach(function (d) { var yy = Y(d, x0) - 0.1; g.rect(x0, yy, x1 - x0, 0.08, { fill: '#8a8f98' }); if (g.px > 10) { c.beginPath(); for (var xx = x0 + 0.2; xx < x1; xx += 0.25) { c.moveTo(xx, yy); c.lineTo(xx, yy + 0.08); } g.paint({ stroke: '#2a2e3a', lw: 'hair' }); } });
          if (g.px > 7) { XS.kit.ladder(g, x1 - 0.45, yb, yt - 0.2, { color: 'iron', w: 0.4 }); if (i === 3) XS.kit.ladder(g, x0 + 0.5, yb, yt - 0.2, { color: 'iron', w: 0.4 }); }
          if (g.px > 6) decks.forEach(function (d, n) { if (n % 2 === 0) { var lx = i === 3 ? 165.4 : x0 + 0.9; g.line(lx, Y(d, x0) + 2.2, lx, Y(d, x0) + 1.75, { stroke: XS.INK, lw: 'hair' }); g.circle(lx, Y(d, x0) + 1.68, 0.09, { fill: C.lamp, stroke: XS.INK, lw: 'hair' }); g.circle(lx, Y(d, x0) + 1.68, 0.32, { fill: C.lamp, alpha: 0.25 }); } });
        }
        if (i === 4) g.rect(x0, Y('D', x0), x1 - x0, 3.0, { fill: C.mach });
      });
      if (i === 3) S.back({ z: -39, name: 'engine skylight', bbox: [159, 19, 172, 23.5] }, function (g) {
        var y0 = Y(21.4, 165), s = T.s(165);
        g.poly([160.2, y0, 170.8, y0, 169.8, y0 + 1.2, 161.2, y0 + 1.2], { fill: '#bcd3da', stroke: XS.INK, lw: 'obj' });
        if (g.px > 6) for (var x = 161.0; x < 170.2; x += 0.6) g.line(x, y0, x + (x < 165.5 ? 0.25 : -0.25), y0 + 1.2, { stroke: '#6a7a80', lw: 'hair' });
        g.light(161.2, y0 + 0.6, 4.0, 0.5, 0.35);
      });
      S.front({ z: 14, name: 'casing walls ' + i, bbox: [x0 - 0.5, 0.5, x1 + 0.5, 22] }, function (g) {
        var top = i === 3 ? Y(21.4, x0) : Y('roof', x0) + 0.6, wins = i === 3 ? [[Y('B', 165) + 0.02, Y('A', 165) - 0.22]] : [];
        [x0, x1].forEach(function (x, k) {
          var y = Y(lo, x); if (i === 4 && k < 2) { g.rect(x - 0.06, y, 0.12, Y('D', x) - 0.2 - y, { fill: C.steel }); y = Y('D', x) + 2.05; }
          if (i === 3 && k === 1) { wins.forEach(function (w) { g.rect(x - 0.06, y, 0.12, w[0] - y, { fill: C.steel }); y = w[1]; }); }
          g.rect(x - 0.06, y, 0.12, top - y, { fill: C.steel });
        });
      });
    });

    S.person({ role: 'Greaser', note: 'Climbing the casing ladder to top up the oil boxes of the skylight gear and the ventilator fans.', costume: XS.costume.stoker(511, { hat: 'flatcap', top: '#3a4a5a' }), z: 20,
      at: function (t) { var y0 = Y('D', 160.5) + 0.1, u = 0.5 - 0.5 * Math.cos(t * 0.22); return [160.5, y0 + 2.6 * u]; }, facing: 1,
      pose: function (t) { return { pose: 'ladder', u: (0.5 - 0.5 * Math.cos(t * 0.22)) * 2.6 / 0.3 }; } });
    /* ================= funnels ================= */
    T.funPoly = function (i, y0, y1, half) { var a = T.funX(i, y0), b = T.funX(i, y1); return [a - half, y0, a + half, y0, b + half, y1, b - half, y1]; };
    [0, 1, 2, 3].forEach(function (i) {
      var cut = i === 0 || i === 3, s = T.s(T.FUN[i]), base = 20.4 + s, hw = T.FW / 2, top = T.FTOP;
      S.back({ z: cut ? -30 : 40, name: 'funnel ' + (i + 1), bbox: [T.FUN[i] - 6, base - 0.5, T.FUN[i] + 11, top + 0.6] }, function (g) {
        var c0 = T.funX(i, base);
        g.poly([c0 - hw - 0.5, base, c0 + hw + 0.5, base, c0 + hw + 0.25, base + 1.0, c0 - hw + 0.1, base + 1.0], { fill: C.buff, stroke: INK, lw: 'obj' });
        if (cut) {
          g.poly(T.funPoly(i, base + 1, top, hw), { fill: i === 0 ? '#c99a62' : '#8f959c' });
          if (i === 0) {                 /* outer casing (buff, inside face) round the inner oval funnel; a 0.3 m air gap between; the uptakes join at its foot */
            g.shadePoly(T.funPoly(i, base + 1, top, hw).map(function (v, n) { return n % 2 ? v : v + (n === 0 || n === 6 ? hw * 1.4 : 0); }), 0.12);
            var ih = hw - 0.42, cIn = T.funPoly(i, base - 0.2, top - 0.15, ih);
            g.poly(cIn, { fill: '#7d6c64', stroke: XS.INK, lw: 'fine' });
            g.lightPoly(T.funPoly(i, base - 0.2, top - 0.15, ih).map(function (v, n) { return n % 2 ? v : (n === 2 || n === 4 ? v - ih * 1.6 : v); }), 0.12);
            if (g.px > 4) { for (var k = 0; k < 9; k++) { var yy = base + 1.2 + k * 2.4; if (yy > top - 0.6) break; g.line(T.funX(i, yy) - ih, yy, T.funX(i, yy) + ih, yy, { stroke: '#6a5448', lw: 'hair' }); }
              [-1, 1].forEach(function (sd) { for (var yy = base + 2; yy < top - 1; yy += 3.2) { var xa = T.funX(i, yy) + sd * (ih + 0.21); g.line(xa - 0.2, yy, xa + 0.2, yy, { stroke: '#7a5a3a', lw: 'fine' }); } }); }
            for (var q = 0; q < 4; q++) { var fx = T.CASFL[0][q], tx = T.funX(i, base - 0.2) + (q - 1.5) * 1.2;
              g.poly([fx - 0.55, base - 1.2, fx + 0.55, base - 1.2, tx + 0.55, base + 0.1, tx - 0.55, base + 0.1], { fill: '#9a8274', stroke: XS.INK, lw: 'hair' }); }
            if (g.px > 6) { g.text('inner funnel', T.funX(i, 28), 28, { size: 0.5, fill: '#e8d8c0', align: 'center', rot: Math.PI / 2 - 0.165, minPx: 6, maxPx: 40 }); g.text('air gap', T.funX(i, 31) + ih + 0.21, 31, { size: 0.22, fill: '#5a3a22', align: 'center', rot: Math.PI / 2 - 0.165, minPx: 6, maxPx: 60 }); }
          }
          else { g.poly(T.funPoly(i, base - 2, top - 0.5, 1.25).map(function (v, n) { return n % 2 ? v : v - 1.2; }), { fill: '#6d737c', stroke: INK, lw: 'fine' }); g.poly(T.funPoly(i, base - 2, top - 0.2, 0.25).map(function (v, n) { return n % 2 ? v : v + 1.3; }), { fill: '#3a3438', stroke: INK, lw: 'hair' });
            g.poly(T.funPoly(i, base - 2, top - 0.2, 0.15).map(function (v, n) { return n % 2 ? v : v + 2.2; }), { fill: '#3a3438', stroke: INK, lw: 'hair' });
            if (g.px > 6) { var c = g.ctx, y; c.beginPath(); for (y = base; y < top - 1; y += 0.45) { var xx = T.funX(i, y) + 2.9; c.moveTo(xx - 0.22, y); c.lineTo(xx + 0.22, y); } g.paint({ stroke: INK, lw: 'hair' }); g.line(T.funX(i, base) + 2.68, base, T.funX(i, top - 1) + 2.68, top - 1, { stroke: INK, lw: 'hair' }); g.line(T.funX(i, base) + 3.12, base, T.funX(i, top - 1) + 3.12, top - 1, { stroke: INK, lw: 'hair' }); } }
          // the cut shell walls in the White Star colours (buff, black top), so the cut funnels still read as funnels from afar
          [-1, 1].forEach(function (sd) { var wall = function (y0, y1, col) { var a0 = T.funX(i, y0), a1 = T.funX(i, y1), o = sd * (hw - 0.17);
            g.poly([a0 + o - 0.17, y0, a0 + o + 0.17, y0, a1 + o + 0.17, y1, a1 + o - 0.17, y1], { fill: col, stroke: INK, lw: 'fine' }); };
            wall(base + 1, 37.3, C.buff); wall(37.3, top, C.hull); });
          g.poly(T.funPoly(i, top - 0.35, top, hw), { fill: C.hull, stroke: INK, lw: 'fine' });
          if (g.px < 7) { g.poly(T.funPoly(i, base + 1, 37.3, hw), { fill: C.buff, stroke: INK, lw: 'obj', alpha: 0.88 }); g.poly(T.funPoly(i, 37.3, top, hw), { fill: C.hull, stroke: INK, lw: 'obj' });
            g.poly(T.funPoly(i, base + 1, 37.3, hw * 0.45).map(function (v, n) { return n % 2 ? v : v + hw * 0.2; }), { fill: i ? '#8f959c' : '#9a7a5a', alpha: 0.5 }); }   // a hint of the cut at overview zoom
        } else {
          g.poly(T.funPoly(i, base + 1, 37.3, hw), { fill: C.buff, stroke: INK, lw: 'obj' }); g.poly(T.funPoly(i, 37.3, top, hw), { fill: C.hull, stroke: INK, lw: 'obj' });
          g.shadePoly([T.funX(i, base + 1) + hw * 0.35, base + 1, T.funX(i, base + 1) + hw, base + 1, T.funX(i, top) + hw, top, T.funX(i, top) + hw * 0.35, top], 0.16);
          g.lightPoly([T.funX(i, base + 1) - hw * 0.8, base + 1, T.funX(i, base + 1) - hw * 0.55, base + 1, T.funX(i, 37.3) - hw * 0.55, 37.3, T.funX(i, 37.3) - hw * 0.8, 37.3], 0.2);
          [26, 31.5, 37.3].forEach(function (y) { g.line(T.funX(i, y) - hw, y, T.funX(i, y) + hw, y, { stroke: INK, lw: 'fine' }); });
          if (g.px > 8) { var c2 = g.ctx, yy; c2.beginPath(); for (yy = base + 1.3; yy < top - 0.3; yy += 0.45) { var xr = T.funX(i, yy) + hw - 0.7; c2.moveTo(xr - 0.2, yy); c2.lineTo(xr + 0.2, yy); } g.paint({ stroke: INK, lw: 'hair' }); }
        }
      });
      /* funnel guys run out to the deck edge beyond the cut: drawn behind the deckhouses */
      S.back({ z: -80, name: 'funnel guys ' + (i + 1), bbox: [T.FUN[i] - 10, 17, T.FUN[i] + 14, 35] }, function (g) {
        var bd = Y('boat', T.FUN[i]);
        [-9, -6, 6.5, 9.5].forEach(function (dx, k) { var yy = k % 2 ? 34 : 30; g.line(T.funX(i, yy) + (dx < 0 ? -hw : hw), yy, T.FUN[i] + dx + (k > 1 ? 2 : 0), bd + (Math.abs(dx) < 7 ? 2.9 : 0), { stroke: INK, lw: 'hair' }); });
      });
      S.front({ z: 20, name: 'funnel rig ' + (i + 1), bbox: [T.FUN[i] - 10, 17, T.FUN[i] + 14, top + 0.6] }, function (g) {
        if (cut) { [-1, 1].forEach(function (sd) { var a = T.funX(i, base + 1) + sd * hw, b = T.funX(i, top) + sd * hw; g.poly([a - 0.08, base + 1, a + 0.08, base + 1, b + 0.08, top, b - 0.08, top], { fill: C.steel }); });
          g.poly([T.funX(i, 37.3) - hw - 0.22, 37.3, T.funX(i, 37.3) - hw - 0.08, 37.3, T.funX(i, top) - hw - 0.08, top, T.funX(i, top) - hw - 0.22, top], { fill: C.hull }); g.poly([T.funX(i, 37.3) + hw + 0.22, 37.3, T.funX(i, 37.3) + hw + 0.08, 37.3, T.funX(i, top) + hw + 0.08, top, T.funX(i, top) + hw + 0.22, top], { fill: C.hull });
          g.poly([T.funX(i, base + 1) - hw - 0.2, base + 1, T.funX(i, base + 1) - hw - 0.08, base + 1, T.funX(i, 37.3) - hw - 0.08, 37.3, T.funX(i, 37.3) - hw - 0.2, 37.3], { fill: C.buff }); g.poly([T.funX(i, base + 1) + hw + 0.2, base + 1, T.funX(i, base + 1) + hw + 0.08, base + 1, T.funX(i, 37.3) + hw + 0.08, 37.3, T.funX(i, 37.3) + hw + 0.2, 37.3], { fill: C.buff }); }
        // shrouds, steam pipe, whistle platform
        var bd = Y('boat', T.FUN[i]);
        var px = function (y) { return T.funX(i, y) - hw - 0.25; };
        g.line(px(base + 1), base + 1, px(top - 0.6), top - 0.6, { stroke: '#8a6a3a', lw: 'obj' });
        if (i < 3) g.line(px(base + 1) - 0.3, base + 1, px(top - 2) - 0.3, top - 2, { stroke: '#8a6a3a', lw: 'fine' });
        if (g.px > 5) { g.rect(px(33) - 1.1, 33, 1.3, 0.1, { fill: C.steel }); g.rect(px(33) - 0.8, 33.1, 0.14, 0.75, { fill: C.brass, stroke: INK, lw: 'hair' }); g.rect(px(33) - 0.55, 33.1, 0.12, 0.6, { fill: C.brass, stroke: INK, lw: 'hair' }); g.rect(px(33) - 0.32, 33.1, 0.1, 0.48, { fill: C.brass, stroke: INK, lw: 'hair' }); }
      });
    });

    /* ================= masts, rigging, aerial ================= */
    S.back({ z: -80, name: 'masts', bbox: [-2, 9, 268, 64] }, function (g) {
      T.MAST.forEach(function (m, i) {
        g.poly([m.x - 0.45, m.y, m.x + 0.45, m.y, m.tx + 0.22, m.ty, m.tx - 0.22, m.ty], { fill: C.mast, stroke: INK, lw: 'obj' });
        g.lightPoly([m.x - 0.45, m.y, m.x - 0.15, m.y, m.tx - 0.05, m.ty, m.tx - 0.22, m.ty], 0.2);
        g.circle(m.tx, m.ty + 0.15, 0.2, { fill: C.gold, stroke: INK, lw: 'fine' });
        var stays = i === 0 ? [[-1.4, 15.2, 52], [20, 15.0, 30], [48, 11.4, 44], [51.5, 11.4, 50], [50, 11.4, 30]] : [[196, 17.6, 52], [205, 17.6, 40], [232, 11.3, 44], [236, 13.7, 52], [258, 14.2, 56]];
        stays.forEach(function (st) { g.line(T.mastX(i, st[2]), st[2], st[0], st[1], { stroke: INK, lw: 'hair' }); });
        g.circle(T.mastX(i, 40) - 0.6, 40, 0.22, { fill: '#fff6d8', stroke: INK, lw: 'fine' });
      });
      // cargo derricks stowed
      K.bar(g, [[36.3, 16.2], [24.5, 15.6]], 0.3, C.mast); K.bar(g, [[36.9, 16.2], [47.5, 12.6]], 0.3, C.mast); K.bar(g, [[215.7, 17.2], [227, 12.2]], 0.3, C.mast);
      // crow's nest
      var n = T.NEST; g.rect(n.x - 0.65, n.y - 0.05, 1.3, 1.25, { fill: '#e9e4d6', stroke: INK, lw: 'obj' }); g.rect(n.x - 0.7, n.y + 1.15, 1.4, 0.1, { fill: C.steel });
      g.line(n.x - 0.2, n.y + 2.9, n.x + 0.9, n.y + 2.9, { stroke: INK, lw: 'fine' });
      if (g.px > 10) { g.rect(n.x + 0.7, n.y + 0.55, 0.2, 0.34, { fill: C.teak, stroke: INK, lw: 'hair' }); g.circle(n.x + 0.8, n.y + 0.8, 0.045, { fill: C.brass }); g.line(n.x + 0.8, n.y + 0.55, n.x + 0.8, n.y - 0.05, { stroke: INK, lw: 'hair' }); }   /* telephone to the bridge */
      // Marconi aerial: four wires (drawn as two pairs), spreaders, down-lead
      var cat = K.catenary([45.5, 60.5], [223, 60.5], 1.5, 40);
      g.polyline(cat, { stroke: INK, lw: 'hair' }); g.polyline(cat.map(function (p) { return [p[0], p[1] + 0.35]; }), { stroke: INK, lw: 'hair' });
      g.line(44.0, 61.3, 45.5, 60.5, { stroke: INK, lw: 'hair' }); g.line(223.8, 61.3, 223, 60.5, { stroke: INK, lw: 'hair' });
      g.line(96, 59.35, 84.0, Y(20.5, 84), { stroke: INK, lw: 'hair' }); g.line(96.4, 59.7, 84.15, Y(20.5, 84), { stroke: INK, lw: 'hair' });
      g.rect(83.9, Y(20.4, 84), 0.25, 0.5, { fill: '#e8e2d0', stroke: INK, lw: 'hair' });
    });
    S.fx({ z: 3, name: 'nest bell', minPx: 8, bbox: [37, 30, 40, 32.5] }, function (g) { var n = T.NEST, a = S.actionRunning('watch') ? S.actionTime('watch') : -1; K.bell(g, n.x + 0.75, n.y + 2.9, 0.2, { color: 'brass', swing: a > 5 && a < 12 ? 0.5 : 0 }); });

    /* ================= weather walls: forecastle break, bridge front, poop front ================= */
    S.front({ z: 16, name: 'weather walls', bbox: [-2, 9, 268, 21] }, function (g) {
      var w = function (x, d0, d1, dy) { g.rect(x - 0.07, Y(d0, x), 0.14, Y(d1, x) - Y(d0, x) + (dy || 0), { fill: C.steel }); };
      w(37, 'C', 'B'); w(52.5, 'C', 'B'); w(54.5, 'B', 'A'); w(58, 'A', 'boat'); w(220, 'C', 'B'); w(234.5, 'C', 'B'); w(219, 'B', 'A', -1.6); w(198.5, 'A', 'boat', -0.9);
      g.rect(57.93, Y('boat', 58), 0.14, 1.0, { fill: C.steel }); g.rect(57.93, Y('boat', 58) + 2.3, 0.14, 0.85, { fill: C.steel });      // bridge front with window band
      g.rect(107.93, Y('boat', 108), 0.14, 2.9, { fill: C.steel });
      g.rect(6, Y('B', 6), 0.14, 1.1, { fill: C.steel });
      // forecastle bulwark stem to x 12 (near side, cut away: show the far one), poop rails beyond
    });
    S.back({ z: -70, name: 'open deck far side', bbox: [5, 9, 268, 21] }, function (g) {
      // inside of the far (starboard) bulwarks and rails on the open decks
      g.poly(T.bandPts(6, 12, 'B', 'B', 0, 1.1), { fill: C.white, stroke: INK, lw: 'fine' });
      g.poly(T.bandPts(37, 52.5, 'C', 'C', 0, 1.3), { fill: C.white, stroke: INK, lw: 'fine' }); g.poly(T.bandPts(220, 234.5, 'C', 'C', 0, 1.3), { fill: C.white, stroke: INK, lw: 'fine' });
      [[12, 37, 'B'], [234.5, 267, 'B'], [198.5, 219, 'A'], [100, 167, 'boat'], [190, 208, 'boat'], [54.5, 58, 'A'], [52.5, 54.5, 'B']].forEach(function (r) {
        for (var x = r[0]; x < r[1] - 0.1; x += 6) { var x2 = Math.min(r[1], x + 6); K.railing(g, x, Y(r[2], x), x2, Y(r[2], x2), { h: 1.05, posts: 2, rails: 3, color: '#d9d6cc' }); } });
    });

    /* ================= sheer name plate for scale sanity (dev aid, tiny) ================= */

  },
  reset: function (S) { S.redrawStatic(); }
});
