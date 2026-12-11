/* ============================================================================================
   OILRIG — "North Sea Oil Platform", a generic eight-leg steel-jacket PDQ platform, c. 1998.
   Sectional elevation looking NORTH. x = 0 platform centre line, y = 0 mean sea level, metres.
   True scale down to y -232; torn break band -246..-232; below it a 1:20 rock inset.
   main.js : registration, shared namespace XS.sc_oilrig (ALL master geometry), sky, sea, seabed,
             jacket, topsides cut structure (poche), room shells, nav graph.
   Parts   : see `parts` below; each reads geometry from XS.sc_oilrig (alias R).
   ============================================================================================ */
(function () {
  var TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos;
  var R = XS.sc_oilrig = {
    /* ---- elevation datums ---- */
    SEA: 0, BED: -140, SPIDER: 11, UNDER: 22.5, CELLAR: 24, MODULE: 32, UPPER: 42, DRILL: 52, HELI: 57,
    MONKEY: 78.5, WATER_TABLE: 101, CROWN: 103, BREAK0: -246, BREAK1: -232, BOTTOM: -410,
    /* ---- topsides x ---- */
    XW: -54, XE: 50, XBLAST: -34, XMUD: -16, XWB0: -9, XWB1: 12, XMAN: 19, XSEP: 35, XSUB1: 13,
    A: [0, 24, 27.5, 31, 34.5, 38, 41.5, 45, 48.5, 52],        // accommodation finished-floor levels A1..A8, roof
    CORE0: -37.5, CORE1: -34.45,
    COND: [-6.9, -4.6, -2.3, 0, 2.3, 4.6, 6.9, 9.2],           // conductor x, slots 1..8; slot 5 (index 4) is drilling
    WELLX: 2.3,                                                // well centre being drilled = rotary = derrick centre line
    LEV: [11, -12, -40, -70, -104, -136],                      // jacket horizontal framing levels
    DERRICK: { x0: -3.8, x1: 8.4, y0: 52, tx0: 1.0, tx1: 3.6, y1: 101 },
    WCRANE: { x: -31.5, y: 64, len: 60 }, ECRANE: { x: 33, y: 64, len: 50 },
    FLARE: { x0: 50, y0: 42, y0u: 46.5, tx: 105.2, ty: 97.2 },
    PSV: { stern: -76, bow: -152 }, ERRV: { bow: -300, stern: -245 }, DSV: { bow: 150, stern: 245, moon: 190 },
    TEMPLATE: { x0: 196, x1: 214 }, BELL: { x: 190, y: -131 },
    /* ---- palette (dossier 8.4) ---- */
    C: {
      ink: '#16233a', cut: '#27313f', steel: '#4c5763', steelSh: '#3a434d', clad: '#c5cbd0', cladSh: '#a3abb3',
      accom: '#efe9d8', accomSh: '#d3ccb8', yellow: '#e2b521', yellowSh: '#b98f12', galv: '#9aa3a8', red: '#c8372b', white: '#f3f1ea',
      boom: '#d5552b', boomSh: '#9c3d2a', heli: '#2f5d4a', orange: '#f07a1a', suit: '#f0a020', fire: '#c8281e', bop: '#b5261e',
      treeP: '#2f6b4a', treeW: '#2c5fa8', treeG: '#e3bd2e', flame1: '#ffd84a', flame2: '#f08a1c', smoke: '#6e6a66',
      mud: '#8a7d6c', mudRet: '#6f6253', oil: '#4a3220', gas: '#e3bd2e', pw: '#2f9aa0', inj: '#3f8f6a', well: '#9a6a2c', glycol: '#7a5aa6',
      floor: '#7f8a8f', escape: '#3f7f5b', redox: '#a4472f',
      silt: '#8d8c74', gclay: '#70766f', sand: '#b5a57a', sclay: '#5d6460',
      quat: '#8f8a77', tert: '#7f8c99', tuff: '#a9c9a4', pal: '#d8c58f', cret: '#a8c4bc', kimm: '#3b3029', dunlin: '#5c6168',
      brentW: '#b9bd9a', brentO: '#6b6a2a', brentG: '#f2e89a', statfjord: '#d7a05c', trias: '#a8503c', paper: '#f1ead6',
      sea: ['#3f7f8f', '#2c6375', '#1b4658', '#0f2c3d'],
      DR: '#c43b2e', PR: '#2c5fa8', MT: '#2f6b4a', DK: '#e07a1f', CN: '#d1a531'
    },
    /* ---- functions ---- */
    // round 4: "behind" tone for things beyond the section plane: opaque, drawn at reduced contrast (no translucent ghosts)
    behind: function (g, fn) { g.push(); if ('filter' in g.ctx) g.ctx.filter = 'saturate(0.6) contrast(0.55) brightness(1.16)'; fn(); g.pop(); },
    legX: function (row, y) {                                   // row 1..4, centre line x at height y
      var d = 22 - y;
      return row === 1 ? -42 - d * 0.06173 : row === 2 ? -14 - d * 0.02037 : row === 3 ? 14 + d * 0.02037 : 42 + d * 0.06173;
    },
    legOD: function (row, y) { var k = XS.clamp((22 - y) / 162, 0, 1); return (row === 1 || row === 4) ? 2.2 + 1.2 * k : 1.8 + 0.6 * k; },
    wave: function (x, t) { return 1.25 * sin(TAU * (x / 100 - t / 8)) + 0.3 * sin(TAU * (x / 23 - t / 3.8)); },
    waveSlope: function (x, t) { return 1.25 * TAU / 100 * cos(TAU * (x / 100 - t / 8)); },
    dx: function (h) { return 1.15 + h / 20; },                 // deep inset: h m east of wellbay centre -> world x
    dy: function (D) { return -246 - (D - 240) / 20; },         // deep inset: D m below sea level -> world y
    /* underwater steel tone by depth */
    jcol: function (y) {
      if (y > 9) return '#e2b521'; if (y > -5) return '#8a4a2a';
      return XS.col.mix('#6b6f5a', '#3f4f50', XS.clamp(-y / 140, 0, 1));
    },
    /* a tapered tube in elevation with ink outline and a shade stripe on the right/under side */
    tube: function (g, x0, y0, x1, y1, w0, w1, col, o) {
      var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, a = w0 / 2, b = (w1 == null ? w0 : w1) / 2;
      g.poly([x0 + nx * a, y0 + ny * a, x1 + nx * b, y1 + ny * b, x1 - nx * b, y1 - ny * b, x0 - nx * a, y0 - ny * a], { fill: col, stroke: (o && o.ink) || R.C.ink, lw: (o && o.lw) || 'fine' });
      if (g.px * w0 > 3 && !(o && o.flat)) { var s = (nx - ny * 0.2 > 0 || (nx === 0 && ny < 0)) ? 1 : -1;      // shade the side away from the upper left
        if (ny > 0.5) s = -1; else if (ny < -0.5) s = 1;
        g.shadePoly([x0 + s * nx * a, y0 + s * ny * a, x1 + s * nx * b, y1 + s * ny * b, x1 + s * nx * b * 0.35, y1 + s * ny * b * 0.35, x0 + s * nx * a * 0.35, y0 + s * ny * a * 0.35], 0.2); }
    },
    /* costume shortcuts (dossier 5.1). k = group code */
    cos: function (k, seed, over) {
      var C = R.C, o;
      seed = seed || 1;
      if (k === 'DR') o = XS.costume.roughneck(seed, { top: C.DR, bottom: C.DR, garmentColor: C.DR, hat: 'hardhat', hatColor: '#f3f1ea' });
      else if (k === 'PR') o = XS.costume.offshore(seed, { top: C.PR, bottom: C.PR, garmentColor: C.PR, hat: 'hardhat', hatColor: '#f3f1ea' });
      else if (k === 'MT') o = XS.costume.offshore(seed, { top: C.MT, bottom: C.MT, garmentColor: C.MT, hat: 'hardhat', hatColor: '#2d6fb5' });
      else if (k === 'DK') o = XS.costume.offshore(seed, { top: C.DK, bottom: C.DK, garmentColor: C.DK, hat: 'hardhat', hatColor: '#f0c419' });
      else if (k === 'CN') o = XS.costume.offshore(seed, { top: C.CN, bottom: C.CN, garmentColor: C.CN, hat: 'hardhat', hatColor: '#d5552b' });
      else if (k === 'CT') o = XS.costume.chef(seed, {});
      else if (k === 'ST') o = XS.costume.steward(seed, { top: '#a9c8e0', bottom: '#27365a', hat: 'none' });
      else if (k === 'HX') o = XS.costume.offshore(seed, { top: C.suit, bottom: C.suit, garmentColor: C.suit, hat: 'none', pack: 'life', packColor: '#f0c419' });
      else if (k === 'VS') o = XS.costume.offshore(seed, { top: '#27365a', bottom: '#27365a', garmentColor: '#27365a', hat: 'hardhat', hatColor: '#f3f1ea' });
      else o = XS.costume.office(seed, { hat: 'none' });
      if (over) for (var q in over) o[q] = over[q];
      return o;
    }
  };

  XS.registerScene({
    id: 'oilrig',
    title: 'North Sea Oil Platform',
    subtitle: 'Drilling, production and quarters on an eight-leg steel jacket in 140 m of water, c. 1998',
    bounds: { x0: -320, y0: -410, x1: 300, y1: 135 },
    nameSet: 'modern-uk',
    maxPx: 160,
    home: { x: -10, y: -40, w: 560 },
    paper: '#e9e4d2',
    parts: ['muster.js', 'struct-top.js', 'deep.js', 'subsea.js', 'vessels.js', 'z-accom.js', 'z-util.js', 'z-drill.js', 'mech-drill.js', 'mud-loop.js', 'z-process.js', 'mech-top.js', 'people.js', 'r2-detail.js', 'stories.js', 'stories2.js', 'muster-end.js', 'actions.js', 'labels.js'],

    background: function (g, view, t, S) {
      var K = XS.kit, i;
      // local cumulus (round 3/4): lobes on a rounded base of the same tone; round 4 dropped the grey underside lens (read as a disc)
      function cloud(g, x, y, w, col, seed) {
        if (w * g.px < 4) return; var c = g.ctx, h = w * 0.22, n = 5, k;
        c.beginPath();
        for (k = 0; k < n; k++) { var cx = x + w * (k + 0.5) / n, r = h * (0.55 + XS.hash(k, seed + 11) * 0.6) * (1 - Math.abs(k - 2) * 0.15); c.moveTo(cx + r, y + r * 0.3); c.arc(cx, y + r * 0.3, r, 0, TAU); }
        c.moveTo(x + w - h * 0.2, y); c.ellipse(x + w / 2, y, w / 2 - h * 0.2, h * 0.28, 0, 0, TAU);
        g.paint({ fill: col, alpha: 0.93 });
      }
      K.sky(g, view, { y0: 0, y1: 135, top: '#9fbfd9', bottom: '#e6e8de', bands: 5 });
      // two layers of fair-weather cumulus drifting east
      for (i = 0; i < 7; i++) { var far = i % 2, x = -420 + XS.loop(t, far ? 560 : 280, i / 7) * 840, y = (far ? 62 : 92) + (i * 37 % 29); if (x > view.x0 - 60 && x < view.x1 + 60) cloud(g, x, y, far ? 34 + i * 3 : 52 + i * 5, far ? '#eef1f1' : '#f8f9f6', i); }
      // horizon furniture: a neighbouring platform far west, a tanker far east
      if (view.y0 < 12 && view.y1 > 0) {
        var c = '#a9b9c4'; g.rect(-217, 0, 4, 1.6, c); g.rect(-216, 1.6, 0.5, 2.2, c); g.rect(-214.4, 1.6, 0.3, 1.2, c); g.line(-213.3, 1.6, -211.5, 3.2, { stroke: c, lw: 1 });
        g.circle(-211.4, 3.3, 0.22 + 0.06 * sin(t * 5), '#f0a44a');
        g.rect(272, 0, 16, 0.9, c); g.rect(284.5, 0.9, 2.2, 1.3, c); g.rect(-160, 0, 3.4, 0.6, c); g.rect(-158.6, 0.6, 0.8, 0.7, c);
      }
    },

    tour: [
      { x: -10, y: -40, w: 560, title: 'A steel island', text: 'A fixed platform is a small factory town on stilts: 180 people live, drill wells and process oil and gas on a steel tower standing in 140 m of water. The tower is taller than the part you see above the waves by a factor of four.' },
      { x: 2, y: 79, w: 90, title: 'The derrick', text: 'The 49 m derrick is a crane for pipe. It lifts and lowers the drill string in 28.5 m "stands" of three joints while the top drive, hanging from the travelling block, spins it clockwise.' },
      { x: 2, y: 54, w: 34, title: 'The drill floor', text: 'The driller runs the hoist, the rotation and the mud pumps from a cabin beside the rotary table. Roughnecks make and break the threaded connections every 28.5 m stand of new hole.' },
      { x: -12, y: 38, w: 30, title: 'Mud, the working fluid', text: 'Drilling mud is pumped down the inside of the pipe at about 3,000 litres a minute and returns up the outside carrying rock cuttings, which the shale shakers sieve out before the mud is used again.' },
      { x: 1.5, y: 33, w: 30, title: 'The wellbay', text: 'Every well ends in a "Christmas tree" of valves. Oil, gas and water arrive here from nearly three kilometres down at about 90 degrees C and flow on through the manifolds to the separators.' },
      { x: 30, y: 33, w: 44, title: 'Separation and compression', text: 'In long pressure vessels the stream settles into gas on top, oil in the middle and water at the bottom. The oil is pumped ashore, the gas is squeezed by turbine-driven compressors and the water is cleaned and discharged.' },
      { x: 90, y: 86, w: 76, title: 'The flare', text: 'A pilot-lit flare burns off any gas the plant cannot handle. It sits on a boom about 75 m long, downwind, so that its heat stays away from people. In an emergency all the gas in the plant can be sent here within minutes.' },
      { x: -45, y: 40, w: 40, title: 'The quarters', text: 'Eight floors of cabins, mess, control room, sick bay and cinema sit behind a blast wall at the upwind end, as far from the wells and the gas as the platform allows.' },
      { x: -54, y: 40, w: 62, onEnter: function (S) { if (!S.actionRunning('heli')) { S.fire('heli'); S.state.heliQuiet = S.actionCount('heli'); if (XS.rt && XS.rt.jumpTo) XS.rt.jumpTo(S.t + 45); } }, title: 'Helideck and lifeboats', text: 'Everybody arrives and leaves by helicopter. If the platform must be abandoned, four enclosed orange lifeboats (two at this end, two at the far east end) hold 264 people: half as many again as live on board.' },
      { x: 0, y: -92, w: 220, title: 'The jacket', text: 'The four-legged frame you see is one face of an eight-leg tower of welded steel tube, 162 m tall and weighing about 25,000 tonnes, pinned to the seabed by 24 piles driven 85 m into the clay. Sacrificial anodes and a coat of sea life cover it.' },
      { x: 200, y: -128, w: 60, title: 'Divers at the template', text: 'Two hundred metres away a satellite cluster of subsea wells feeds the platform through a flowline. Saturation divers working from a bell live under pressure for weeks at a time.' },
      { x: 20, y: -350, w: 150, title: 'The reservoir (drawn 20 times smaller)', text: 'Below the torn band the rock is drawn at 1:20. The oil sits in the pores of tilted Jurassic sandstone 2.6 km down, trapped under shale against a fault. Wells fan out from the platform like roots.' }
    ],

    build: function (S) {
      var K = XS.kit, M = XS.mat, C = R.C, INK = C.ink, i;
      S.R = R;
      S.state = { flare: 0 };

      /* =========================== SEA (UNDER band: behind jacket) =========================== */
      function surfacePath(c, x0, x1, t, step, yb) {
        c.moveTo(x0, yb); for (var x = x0; x <= x1 + step; x += step) c.lineTo(x, R.wave(x, t)); c.lineTo(x1 + step, yb); c.closePath();
      }
      R.surfacePath = surfacePath;
      S.under({ z: -50, name: 'sea column', bbox: [-322, -141, 302, 3] }, function (g, t) {
        var v = g.view, x0 = Math.max(-322, v.x0 - 2), x1 = Math.min(302, v.x1 + 2), step = Math.max(1.2, 5 / g.px);
        x0 = Math.floor(x0 / step) * step;
        if (v.y1 > -11) g.path(function (c) { surfacePath(c, x0, x1, t, step, -10); }, { fill: C.sea[0] });
        var b = [[-10, -40, XS.col.mix(C.sea[0], C.sea[1], 0.5)], [-40, -65, C.sea[1]], [-65, -90, XS.col.mix(C.sea[1], C.sea[2], 0.5)], [-90, -115, C.sea[2]], [-115, -140.5, XS.col.mix(C.sea[2], C.sea[3], 0.6)]];
        for (var i = 0; i < b.length; i++) if (v.y1 > b[i][1] && v.y0 < b[i][0]) g.rect(x0, b[i][1], x1 - x0, b[i][0] - b[i][1] + 0.05, b[i][2]);
        // (round 3: the hard-edged light shafts were removed; they fought the flat-colour house style)
      });
      /* surface band + whitecaps in front of the legs (FX) */
      S.fx({ z: -5, name: 'sea surface', bbox: [-322, -3, 302, 3] }, function (g, t) {
        var v = g.view, x0 = Math.max(-322, v.x0 - 2), x1 = Math.min(302, v.x1 + 2), step = Math.max(1.2, 5 / g.px), x; x0 = Math.floor(x0 / step) * step;
        var c = g.ctx, segs = [[x0, Math.min(x1, 176)], [Math.max(x0, 206), x1]], si, a, b;      // the band is left out across the DSV's window cut
        for (si = 0; si < 2; si++) { a = segs[si][0]; b = segs[si][1]; if (b - a < step) continue; c.beginPath(); for (x = a; x <= b; x += step) c.lineTo(x, R.wave(x, t)); for (x -= step; x >= a; x -= step) c.lineTo(x, R.wave(x, t) - 0.45 - 0.5 / g.px);
          c.closePath(); g.paint({ fill: '#2d6a7c', alpha: 0.85 }); }
        c.beginPath(); for (x = x0; x <= x1 + step; x += step) c.lineTo(x, R.wave(x, t)); g.paint({ stroke: '#e9f4f1', lw: 1.1 });
        if (g.px > 1.6) { c.beginPath(); for (var k = Math.floor(x0 / 100); k * 100 < x1 + 100; k++) { if (XS.hash(k, 3) > 0.45) continue; var cx = (k + 0.25 + t / 8) * 100; cx = ((cx + 322) % 700) - 322; var cy = R.wave(cx, t); c.moveTo(cx - 3, cy + 0.1); c.quadraticCurveTo(cx, cy + 0.7, cx + 4, cy - 0.2); } g.paint({ stroke: '#ffffff', lw: 1.6 }); }
      });

      /* =========================== SEABED + SHALLOW GEOLOGY (true scale) =========================== */
      S.back({ z: -80, name: 'shallow strata', bbox: [-322, -233, 302, -139] }, function (g) {
        var c = g.ctx, x;
        K.ground(g, g.view, -140, [{ to: -146, cut: 'sand' }, { to: -176, cut: 'clay' }, { to: -190, cut: 'sand' }, { to: -233, cut: 'londonClay' }], { x0: -322, x1: 302 });
        // tint the layers to the dossier palette (the hatch stays visible)
        g.rect(-322, -146, 624, 6, { fill: C.silt, alpha: 0.7 }); g.rect(-322, -176, 624, 30, { fill: C.gclay, alpha: 0.62 }); g.rect(-322, -190, 624, 14, { fill: C.sand, alpha: 0.55 }); g.rect(-322, -233, 624, 43, { fill: C.sclay, alpha: 0.66 });
        [-146, -176, -190].forEach(function (y) { g.line(-322, y, 302, y, { stroke: INK, lw: 'fine' }); });
        // boulders (glacial erratics) in the clay, a sand lens, a shallow gas pocket
        for (i = 0; i < 90; i++) { var bx = -318 + XS.hash(i, 11) * 616, by = -147 - XS.hash(i, 12) * 28, br = 0.3 + XS.hash(i, 13) * 0.9; if (g.px * br > 0.8) g.ellipse(bx, by, br, br * 0.7, { fill: '#8b8f88', stroke: INK, lw: 'hair' }, XS.hash(i, 14)); }
        g.ellipse(130, -182, 20, 2.2, { fill: '#d9d3b4', stroke: INK, lw: 'hair', alpha: 0.9 }); for (i = 0; i < 40; i++) g.circle(112 + XS.hash(i, 31) * 36, -183.4 + XS.hash(i, 32) * 2.8, 0.18 + XS.hash(i, 33) * 0.2, { stroke: '#7f7a5e', lw: 'hair' });
        // rippled mudline
        c.beginPath(); c.moveTo(-322, -140.6); for (x = -322; x <= 302; x += 2) c.lineTo(x, -140 + 0.3 * sin(x * 0.37) * sin(x * 0.05)); c.lineTo(302, -140.6); c.closePath(); g.paint({ fill: C.silt, stroke: INK, lw: 'fine' });
      });

      /* =========================== JACKET (BACK; not sectioned) =========================== */
      var LEV = R.LEV, rows = [1, 2, 3, 4];
      function node(row, li) { return [R.legX(row, LEV[li]), LEV[li]]; }
      // one item per storey so they cull and slice
      for (i = 0; i < 5; i++) (function (i) {
        var yT = LEV[i], yB = LEV[i + 1];
        S.back({ z: -30, name: 'jacket storey ' + i, bbox: [-56, yB - 2, 56, yT + 2] }, function (g) {
          var col = R.jcol((yT + yB) / 2), colB = XS.col.shade(col, -0.12), b, a, bb;
          // far (north-batter) frame hint, lighter
          if (g.px > 1.5) { g.ctx.globalAlpha = 0.35; [1, 4].forEach(function (r) { var off = (r === 1 ? 1 : -1) * 0; R.tube(g, R.legX(r, yT) + (r === 1 ? 3.2 : -3.2) * (22 - yT) / 162, yT, R.legX(r, yB) + (r === 1 ? 3.2 : -3.2) * (22 - yB) / 162, yB, 2, 2, colB, { flat: 1 }); }); g.ctx.globalAlpha = 1; }
          // diagonals
          for (b = 0; b < 3; b++) {
            var r0 = b + 1, r1 = b + 2, od = b === 1 ? 0.9 : 1.0;
            if (i === 0) { a = node(b === 2 ? r1 : r0, 0); bb = node(b === 2 ? r0 : r1, 1); if (b === 1) { R.tube(g, (a[0] + node(r1, 0)[0]) / 2, yT, node(r0, 1)[0], yB, od, od, colB); R.tube(g, (a[0] + node(r1, 0)[0]) / 2, yT, node(r1, 1)[0], yB, od, od, colB); } else R.tube(g, a[0], a[1], bb[0], bb[1], od, od, colB); }
            else if (b === 1) { var mx = (node(r0, i)[0] + node(r1, i)[0]) / 2; R.tube(g, mx, yT, node(r0, i + 1)[0], yB, od, od, colB); R.tube(g, mx, yT, node(r1, i + 1)[0], yB, od, od, colB); }
            else { R.tube(g, node(r0, i)[0], yT, node(r1, i + 1)[0], yB, od, od, colB); R.tube(g, node(r1, i)[0], yT, node(r0, i + 1)[0], yB, od, od, col); }
          }
          // legs (tapered) and node cans
          rows.forEach(function (r) {
            var top = i === 0 ? 22 : yT, bot = i === 4 ? -140 : yB, k;
            if (i === 0) { // colour changes through the splash zone
              R.tube(g, R.legX(r, 22), 22, R.legX(r, 9), 9, R.legOD(r, 22), R.legOD(r, 9), C.yellow);
              R.tube(g, R.legX(r, 9), 9, R.legX(r, -5), -5, R.legOD(r, 9) + 0.12, R.legOD(r, -5) + 0.12, '#7a3f28');
              R.tube(g, R.legX(r, -5), -5, R.legX(r, bot), bot, R.legOD(r, -5), R.legOD(r, bot), col);
              if (g.px > 5) for (k = 0; k < 7; k++) g.line(R.legX(r, 8 - k * 2) - R.legOD(r, 0) / 2, 8 - k * 2 - 0.4, R.legX(r, 8 - k * 2) + R.legOD(r, 0) / 2, 8 - k * 2 + 0.5 - XS.hash(k, r), { stroke: '#2a2622', lw: 'fine', alpha: 0.6 });
            } else R.tube(g, R.legX(r, top), top, R.legX(r, bot), bot, R.legOD(r, top), R.legOD(r, bot), col);
          });
        });
      })(i);
      // horizontals, node cans, conductor guide frames
      S.back({ z: -29, name: 'jacket levels', bbox: [-56, -138, 56, 13] }, function (g) {
        LEV.forEach(function (y, li) {
          if (!g.vis(-56, y - 2, 56, y + 2)) return;
          var col = R.jcol(y);
          R.tube(g, R.legX(1, y), y, R.legX(4, y), y, 1.2, 1.2, col);
          [1, 2, 3, 4].forEach(function (r) { var od = R.legOD(r, y) + 0.3, x = R.legX(r, y), s = (r === 1 ? -0.06173 : r === 2 ? -0.02037 : r === 3 ? 0.02037 : 0.06173);
            R.tube(g, x - s * 1.5, y + 1.5, x + s * 1.5, y - 1.5, od, od, XS.col.shade(col, 0.06)); });
          // conductor guide funnels
          if (g.px > 2.5) R.COND.forEach(function (cx) { g.poly([cx - 0.55, y + 1.0, cx + 0.55, y + 1.0, cx + 0.42, y + 0.2, cx - 0.42, y + 0.2], { fill: XS.col.shade(col, -0.15), stroke: INK, lw: 'hair' }); });
        });
      });
      // deck-leg stubs up into the cellar-deck truss
      S.back({ z: -29, name: 'deck legs' }, function (g) { rows.forEach(function (r) { var x = R.legX(r, 22); R.tube(g, x, 24, x, 21.4, 1.6, 1.6, C.yellow); g.rect(x - R.legOD(r, 22) / 2 - 0.15, 21.2, R.legOD(r, 22) + 0.3, 0.5, { fill: C.yellowSh, stroke: INK, lw: 'fine' }); }); });

      /* =========================== TOPSIDES: ROOM SHELLS (BACK) =========================== */
      var A = R.A;
      R.girder = function (g, x0, x1, yTop, d, col) {       // seen (not cut) girder zone under a deck plate
        g.rect(x0, yTop - d, x1 - x0, d, { fill: col || C.steel }); g.shade(x0, yTop - d, x1 - x0, d * 0.45, 0.22);
        if (g.px > 7) { var c = g.ctx, x; c.beginPath(); for (x = Math.ceil(g.visX0(x0) / 4) * 4; x < g.visX1(x1); x += 4) { c.rect(x - 0.15, yTop - d, 0.3, d); } g.paint({ fill: C.cut }); }
        g.line(x0, yTop - d, x1, yTop - d, { stroke: INK, lw: 'fine' });
      };
      R.escape = function (g, x0, x1, y) {                  // the green escape route painted on a plated deck
        g.rect(x0, y, x1 - x0, 0.09, C.floor); g.rect(x0, y, x1 - x0, 0.05, C.escape);
        if (g.px > 12) { g.line(x0, y + 0.085, x1, y + 0.085, { stroke: C.yellow, lw: 'fine' }); }
      };
      // module shells: [x0, x1, y0, y1, wall colour, name]
      R.MODS = [
        [-34, -16, 24, 31, '#bcc5cb', 'utilities cellar'], [-34, -16, 32, 41, '#c2c9cc', 'power generation'],
        [-16, -9, 24, 31, '#b9b6a8', 'mud pumps'], [-16, -9, 32, 41, '#bdb9a9', 'mud pits'],
        [-9, 12, 24, 41, '#b4bcc2', 'wellbay'],
        [12, 19, 24, 31, '#bcc5cb', 'manifolds'], [12, 19, 32, 41, '#c9c6b8', 'cement room'],
        [19, 35, 24, 31, '#b9c3c9', 'separation cellar'], [19, 35, 32, 41, '#c2c9cf', 'separation'],
        [35, 50, 24, 31, '#b9c3c9', 'compression cellar'], [35, 50, 32, 41, '#c5cbd0', 'gas compression']
      ];
      R.MODS.forEach(function (m) {
        S.back({ z: -40, name: 'shell ' + m[5], bbox: [m[0], m[2] - 1.6, m[1], m[3] + 1] }, function (g) {
          K.room(g, m[0], m[2], m[1] - m[0], m[3] - m[2], { wall: m[4], ceil: 0.7, skirt: false });
          if (g.px > 5) { // cladding ribs + far-side structure
            var c = g.ctx, x; c.beginPath(); for (x = m[0] + 1; x < m[1]; x += 1) { c.moveTo(x, m[2]); c.lineTo(x, m[3]); } g.paint({ stroke: XS.col.shade(m[4], -0.1), lw: 'hair', alpha: 0.7 });
          }
          for (var x2 = Math.ceil((m[0] + 0.5) / 8) * 8; x2 < m[1] - 0.5; x2 += 8) g.rect(x2 - 0.2, m[2], 0.4, m[3] - m[2], { fill: XS.col.shade(m[4], -0.22) });
          R.girder(g, m[0], m[1], m[3] + 1, 1, C.steel);                    // girders of the deck above
          R.escape(g, m[0], m[1], m[2]);
        });
      });
      // cellar-deck truss zone (seen between the legs)
      S.back({ z: -41, name: 'cellar truss' }, function (g) {
        g.rect(-54, 22.5, 104, 1.3, C.steelSh); K.truss(g, [-54, 23.7], [50, 23.7], 1.15, { type: 'warren', bays: 52, color: C.steel, member: 0.14 });
      });
      // accommodation floors
      for (i = 1; i <= 8; i++) (function (i) {
        S.back({ z: -40, name: 'accom shell A' + i, bbox: [-54, A[i] - 0.1, -34, A[i + 1]] }, function (g) {
          var y = A[i], dark = (i === 6 || i === 7);
          K.room(g, -53.7, y, 19.25, 2.5, { wall: i === 3 ? '#e9e2cc' : i === 5 ? '#dfe5e2' : '#e8e1cf', floor: i === 3 ? '#b9c4c0' : i >= 6 ? '#7d8fa3' : '#9aa79f', ceil: 0.25, floorH: 0.07 });
          // service void above the ceiling: ducts, trays
          g.rect(-53.7, y + 2.5, 19.25, 0.75, '#59626b'); g.rect(-53.2, y + 2.72, 15.2, 0.36, { fill: '#aeb6ba', stroke: INK, lw: 'hair' }); g.line(-53.7, y + 2.5, -34.45, y + 2.5, { stroke: INK, lw: 'fine' });
          if (g.px > 14) { var c = g.ctx, x; c.beginPath(); for (x = -52.6; x < -38.2; x += 1.2) { c.moveTo(x, y + 2.72); c.lineTo(x, y + 3.08); } g.paint({ stroke: INK, lw: 'hair', alpha: 0.5 }); g.line(-53.6, y + 2.6, -34.6, y + 2.6, { stroke: '#22262c', lw: 1.2 }); }
          // stair core: darker shaft with the two flights of this storey
          g.rect(R.CORE0, y, R.CORE1 - R.CORE0, 2.5, '#c9c4b4'); g.shade(R.CORE0, y, 0.25, 2.5, 0.15);
        });
      })(i);
      S.back({ z: -38, name: 'accom stairs', bbox: [-37.6, 24, -34.4, 52.2] }, function (g) {
        for (var i = 1; i <= 7; i++) { var y = A[i];
          g.rect(R.CORE0 + 0.1, y + 2.5, R.CORE1 - R.CORE0 - 0.1, 1.0, '#c9c4b4');
          K.stairs(g, -37.2, y, -35.0, y + 1.75, { color: C.steel, rail: { color: C.yellow, h: 0.9, rails: 1, posts: 1.1 } });
          g.rect(-35.05, y + 1.65, 0.55, 0.1, { fill: C.steel, stroke: INK, lw: 'hair' });
          K.stairs(g, -35.0, y + 1.75, -37.2, y + 3.5, { color: C.steelSh, rail: { color: C.yellow, h: 0.9, rails: 1, posts: 1.1 } });
        }
      });

      /* =========================== TOPSIDES: THE CUT (FRONT) =========================== */
      var CUT = { cut: 'steel' };
      function col(g, x, w, segs) { for (var i = 0; i < segs.length; i += 2) g.rect(x, segs[i], w, segs[i + 1] - segs[i], CUT); }
      S.front({ z: 0, name: 'cut: decks' }, function (g) {
        // cellar deck, module deck, upper deck plates (0.25 m). Stair wells left open in the plates.
        g.rect(-34, 23.75, 84, 0.25, CUT);
        [[-34, -22.2], [-16.8, -9], [12, 36], [41.2, 50]].forEach(function (s) { g.rect(s[0], 31.75, s[1] - s[0], 0.25, CUT); });
        [[-34, -22.2], [-16.8, -9.9], [13, 36], [41.2, 50]].forEach(function (s) { g.rect(s[0], 41.75, s[1] - s[0], 0.25, CUT); });
        g.rect(-9.9, 41.75, 0.9, 0.25, CUT);
        // drill floor (0.3 m) with the rotary opening at the well centre
        g.rect(-9, 51.7, R.WELLX - 0.55 + 9, 0.3, CUT); g.rect(R.WELLX + 0.55, 51.7, 13 - R.WELLX - 0.55, 0.3, CUT);
        // shaker house roof / logging unit floor
        g.rect(-16, 47.3, 7, 0.2, CUT);
      });
      S.front({ z: 0, name: 'cut: bulkheads' }, function (g) {
        // doors on the escape route at +24 and +32 (2.1 m), none at +42 (weather deck)
        [-16, -9, 12, 19, 35].forEach(function (x) { var w = (x === 12 || x === 35) ? 0.4 : 0.3; col(g, x - w / 2, w, x === -9 || x === 12 ? [26.1, 31.75, 34.1, 41.75] : [26.1, 31.75, 34.1, 41.75]); });
        col(g, 49.7, 0.3, [26.1, 41.75]);                              // east end wall (door to LB4 at +24)
        col(g, 49.75, 0.2, [42, 54]);                                  // radiant heat shield
        col(g, -16.1, 0.2, [44.4, 47.5]); col(g, -9.1, 0.2, [44.2, 47.5]);    // shaker house walls
        // accommodation: west wall with doors at A1 and A2, east blast wall with airlock doors at +24, +32, +42
        col(g, -54, 0.3, [22.5, 24, 26.1, 27.5, 29.6, 52]);
        col(g, -34.45, 0.45, [22.5, 24, 26.1, 32, 34.1, 42, 44.1, 52]);
        g.rect(-54, 22.5, 20, 0.3, CUT);
      });
      S.front({ z: 0, name: 'cut: accom floors' }, function (g) {
        for (var i = 1; i <= 8; i++) { g.rect(-53.7, A[i] - 0.25, 16.2, 0.25, CUT); g.rect(-35.0, A[i] - 0.25, 0.55, 0.25, CUT); }
        g.rect(-54, 51.75, 7.5, 0.25, CUT); g.rect(-45.0, 51.75, 11, 0.25, CUT);     // roof plate, open over the lounge stair
      });
      // door reveals behind the bulkhead openings
      S.back({ z: -35, name: 'door reveals' }, function (g) {
        [-16, -9, 12, 19, 35].forEach(function (x) { [24, 32].forEach(function (y) { g.rect(x - 0.2, y, 0.4, 2.1, '#56606a'); g.rect(x - 0.2, y, 0.4, 0.05, C.escape); }); });
        g.rect(49.7, 24, 0.3, 2.1, '#56606a'); [24, 32, 42].forEach(function (y) { g.rect(-34.45, y, 0.45, 2.1, '#6b6f6a'); });
        g.rect(-54, 24, 0.3, 2.1, '#6b6f6a'); g.rect(-54, 27.5, 0.3, 2.1, '#6b6f6a');
      });

      /* =========================== NAV GRAPH =========================== */
      var F = function () { return S.floor.apply(S, arguments); }, L = function () { return S.link.apply(S, arguments); };
      for (i = 1; i <= 8; i++) { F('A' + i, -53.5, -37.6, A[i], { label: 'accommodation level A' + i }); F('core' + i, -37.4, -34.7, A[i], { label: 'the stair core', wander: false }); L('A' + i, -37.6, 'core' + i, -37.4, 'door'); }
      for (i = 1; i <= 7; i++) L('core' + i, -37.2, 'core' + (i + 1), -37.2, 'stairs', { via: [[-35.0, A[i] + 1.75]] });
      F('roof', -53.5, -34.6, 52, { label: 'the accommodation roof', wander: false });
      F('cellarW', -33.8, -9.2, 24, { label: 'the cellar deck' }); F('cellarWB', -8.8, 11.8, 24, { label: 'the wellbay' }); F('cellarE', 12.2, 49.6, 24, { label: 'the cellar deck' });
      F('modW', -33.8, -9.2, 32, { label: 'the module deck' }); F('modWB', -8.8, 11.8, 32, { label: 'the wellbay mezzanine', wander: false }); F('modE', 12.2, 49.6, 32, { label: 'the module deck' });
      F('upperW', -33.8, -9.3, 42, { label: 'the upper deck' }); F('upperE', 13.2, 49.6, 42, { label: 'the pipe deck' });
      F('sub', -8.8, 12.8, 42, { label: 'the BOP deck', wander: false });
      F('drill', -8.6, 12.6, 52, { label: 'the drill floor', wander: false });
      F('heli', -69.5, -46.5, 57, { label: 'the helideck', wander: false });
      F('spider', -45, 45, 11, { label: 'the spider deck', wander: false });
      L('cellarW', -9.2, 'cellarWB', -8.8, 'door'); L('cellarWB', 11.8, 'cellarE', 12.2, 'door');
      L('modW', -9.2, 'modWB', -8.8, 'door'); L('modWB', 11.8, 'modE', 12.2, 'door');
      L('upperW', -9.3, 'sub', -8.8, 'door'); L('sub', 12.8, 'upperE', 13.2, 'door');
      L('core1', -34.7, 'cellarW', -33.8, 'door'); L('core3', -36.6, 'modW', -33.8, 'stairs', { via: [[-34.9, 32]] }); L('core6', -36.0, 'upperW', -33.8, 'stairs', { via: [[-34.9, 42]] });
      // N2 west stair tower (behind) and N4 east stair tower
      L('cellarW', -22, 'modW', -22, 'stairs', { via: [[-17, 28]] }); L('modW', -22, 'upperW', -22, 'stairs', { via: [[-17, 37]] });
      L('cellarE', 36.2, 'modE', 36.2, 'stairs', { via: [[41, 28]] }); L('modE', 36.2, 'upperE', 36.2, 'stairs', { via: [[41, 37]] });
      // N3 drill-floor stair
      L('upperW', -19.2, 'drill', -8.6, 'stairs', { via: [[-16.2, 44.8], [-19.2, 47.6], [-16.2, 47.6], [-19.2, 50.6], [-10.6, 50.6], [-9.0, 52]] });
      // N5 spider-deck stairs
      L('cellarW', -13, 'spider', -13, 'stairs', { via: [[-19.5, 17.5]] }); L('cellarE', 30, 'spider', 30, 'stairs', { via: [[23.5, 17.5]] });
      // N6 helideck access
      L('A8', -42.3, 'roof', -44.6, 'stairs', { via: [[-45.8, 52]] }); L('roof', -40.2, 'heli', -46.5, 'stairs', { via: [[-45.2, 57]] });
    }
  });
})();
