/* ============================================================================================
   BANK–MONUMENT — an unfolded, staggered section (see dossiers/bank.md §1.2).
   main.js       : registration, the shared namespace XS.sc_bank (ALL master geometry + helpers),
                   sky, strata, tunnel and room shells (the poché), creases, nav graph, lifts
   z-street.js   : everything above ground (buildings behind the cut, the Monument, traffic, street people)
   mech-trains.js: rolling stock, timetable, track, far-layer strips
   mech-move.js  : escalators, travolators, walkways, machine rooms, fans, sumps
   z-leg1.js / z-leg2.js / z-leg3.js : fittings and people per leg
   stories.js, actions.js, labels.js
   World: metres, y up, y = 0 road surface at Bank junction. x -345..0 leg 1, 0..335 leg 2, 335..520 leg 3.
   ============================================================================================ */
(function () {
  var B = XS.sc_bank = {};
  var K = XS.kit, M = XS.mat, INK = XS.INK;

  /* ---------- extra cut hatches for this scene (names prefixed bk) ---------- */
  var CD = XS.cutDefs;
  CD.bkClay = { base: '#5d6c79', mark: '#7d8d9a', kind: 'dash' };
  CD.bkClayTop = { base: '#6f6558', mark: '#94897a', kind: 'dash' };
  CD.bkLambeth = { base: '#6a5668', mark: '#9a8a80', kind: 'broken' };
  CD.bkGravel = { base: '#b29752', mark: '#e0cb8e', kind: 'pebble' };
  CD.bkBrickearth = { base: '#c08f55', mark: '#e2b983', kind: 'dots' };
  CD.bkRoman = { base: '#8a5138', mark: '#bb8460', kind: 'stipple' };
  CD.bkDark = { base: '#3d3229', mark: '#6e5c49', kind: 'stipple' };
  CD.bkMade = { base: '#65564a', mark: '#93816f', kind: 'stipple' };
  CD.bkIron = { base: '#2f3746', mark: '#4c586c', kind: 'fine' };
  CD.bkSCL = { base: '#8e9298', mark: '#c2c5c9', kind: 'speckle' };
  CD.bkFoam = { base: '#a9a79c', mark: '#d6d4c8', kind: 'zig' };

  /* ---------- colours ---------- */
  var C = B.C = {
    ink: '#18223a', tile: '#efe7d2', cream: '#e6dcc0', panel: '#dcdfe2', panelUp: '#eceef0', terrazzo: '#a9a9a2', floorNew: '#cfc8b4',
    pit: '#34363f', pitFar: '#4a4d58', dlr: '#eef1ee', rubber: '#6f747a', brick: '#8a5a45', brickSoot: '#4a3a36', dark: '#23252e',
    yellow: '#f2c230', paper: '#f3ecd9', stone: '#e6e0d0', stoneSh: '#bdb6a4', hivis: '#f07a1a', blue: '#1d2f6f', train: '#dfe2e4',
    central: '#DC241F', northern: '#1C1C1C', wc: '#76D0BD', dlrL: '#00AFAD', district: '#007D32', circle: '#FFD329',
    ghost: '#7f8a94', ghostWall: '#98a2aa', back: '#5a606c'
  };

  /* ---------- ground profile and strata ---------- */
  B.GP = [[-345, -1.6], [-290, -1.5], [-215, -0.8], [-150, -0.3], [-40, 0], [40, 0], [150, -0.8], [260, -1.8], [335, -2.5], [420, -3.0], [520, -3.8]];
  function interp(tab, x) { var i; if (x <= tab[0][0]) return tab[0][1]; for (i = 1; i < tab.length; i++) if (x <= tab[i][0]) { var a = tab[i - 1], b = tab[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return tab[tab.length - 1][1]; }
  B.interp = interp;
  B.ground = function (x) { return interp(B.GP, x); };
  var LX = [-345, -300, 0, 200, 480, 520];
  function lay(v) { return v.map(function (y, i) { return [LX[i], y]; }); }
  B.LAY = {
    dark: lay([-3.1, -3.0, -1.6, -2.9, -5.0, -5.3]), roman: lay([-6.1, -6.0, -3.6, -4.6, -6.6, -6.9]), brickearth: lay([-8.6, -8.5, -5.6, -6.4, -8.0, -8.3]),
    gravel: lay([-8.6, -8.5, -6.4, -7.2, -8.8, -9.1]), clayTop: lay([-10.6, -10.5, -10.0, -10.5, -11.5, -11.7]), clay: lay([-12.6, -12.5, -12.0, -12.5, -13.5, -13.7]),
    lambeth: lay([-47, -47, -47, -47.5, -48, -48.1]), base: lay([-50, -50, -50, -50, -50, -50])
  };
  B.layerY = function (k, x) { return k === 'ground' ? B.ground(x) : interp(B.LAY[k], x); };
  B.X0 = -345; B.X1 = 520; B.F1 = 0; B.F2 = 335; B.J1 = -162; B.J2 = 190; B.TB0 = -76; B.TB1 = -50;

  /* ---------- LEG 1 geometry ---------- */
  B.WB = { pav: [-312, -284, -1.5, 3.5], hall: [-292, -279, -9.5, -6.3], w1: [-289, -286.5], w2: [-284, -281.5], mith: [-342, -318, -8.5, -3.6] };
  B.WC = { x0: -264, x1: -184, buf: -181, plat: -17.4, rail: -18.0, crown: -12.8, inv: -19.26, run: { x0: -345, x1: -264, crown: -14.65, inv: -18.35 }, xp: [-250, -225, -200], stop: -185 };
  B.TRAV = { bot: [-180, -17.4], top: [-88.8, -5.1], head: 3.3, below: 1.0, mach: [-96, -86, -9, -6.2] };
  B.PASS = { x0: -88.8, x1: -60, fl: -5.1, ceil: -2.4 };
  B.HALL = { x0: -60, x1: 12, fl: -5.1, ceil: -2.1, roof: -0.9, gates: [-35, -5], office: [-18, -12], stairs: [[-52, -57], [-24, -19], [9, 4]] };
  B.CEN = { x0: -145, x1: -15, plat: -20.0, rail: -20.6, crown: -15.4, inv: -21.86, run: { x0: -162, x1: -145, crown: -17.34, inv: -20.90 }, xp: [-130, -95, -68, -30], stop: -143,
    chamber: [-75, -60.5, -20.0, -10.5] };
  B.WALK = { x0: -39, x1: 56, fl: -29.5, ceil: -25.3, inv: -30.4, land: -44 };
  B.MID = { x0: -15, x1: 50, fl: -20.0, ceil: -17.0 };
  B.SPIRAL = [14, 18, -20.0, -5.1]; B.OLDLIFT = [27, 34.6, -22.0, -5.1]; B.CRYPT = [22, 48, -5.1, -1.2];
  /* ---------- LEG 2 ---------- */
  B.LOBBY = { x0: 56, x1: 78, fl: -29.5, ceil: -26.3 };
  B.NOR = { x0: 78, x1: 193, plat: -29.5, rail: -30.1, crown: -22.3, inv: -31.9, adits: [100, 135, 172], stop: 189, win: [[106, 129], [141, 166]], run: { crown: -26.84, inv: -30.40 } };
  B.DLR = { x0: 95, x1: 185, c0: 92, c1: 190, plat: -41.4, rail: -42.4, crown: -36.6, inv: -43.6, xp: [105, 128, 152, 176], stop: 97, hs: { x0: 0, x1: 95, crown: -37.9, inv: -42.9, front: 6 } };
  B.SLOB = { x0: 193, x1: 201.8, fl: -29.5, ceil: -26.3 };
  B.LOWP = { x0: 193, x1: 290, fl: -29.5, ceil: -26.9 };
  B.M2 = [214, 217, -43, -26.5]; B.M1 = [287, 290, -31.2, 1.6]; B.P1 = [304, 307, -9.8, 0.6];
  B.CAN = { mid: [226, 233.8, -15.5], hall: [258, 292, -1.8, 3.4], top: 36, mach: [226, 234, -19, -15.8], plant: [266, 278, -13.2, -9.3] };
  B.LINK = { mid: [243.7, 250, -17.0], x0: 264.6, x1: 352, fl: -8.55, ceil: -5.9 };
  /* ---------- LEG 3 ---------- */
  B.MON = { hall: [338, 356, -2.7, 1.3], x0: 352, x1: 482, plat: -8.55, rail: -9.5, soffit: -4.2, inv: -10.1, stopW: 358, stopE: 475.5, exit: [468, 480], grille: 420 };
  B.ARTHUR = [436, 445.5, -36.2, -3.2];
  B.KWS = { x0: 394, x1: 432, inv: -21.0, crown: -15.0, plat: -19.9, stair: [396, 400, -7] };
  B.COL = { cx: 498, base: -3.7, ped: 8.5, gal: 45, top: 57.9, cellar: [495, 501, -7.2, -3.9] };

  /* ---------- escalators: bot/top comb points; n machines; up = how many run up at 08:42 ---------- */
  B.ESC = {
    wu: { bot: [-292.1, -9.5], top: [-306, -1.5], n: 2, up: 1, kind: 'new', head: 3.6 },
    wl: { bot: [-265.3, -17.4], top: [-279, -9.5], n: 2, up: 1, kind: 'new', head: 3.6 },
    A: { bot: [-4.2, -20], top: [-30, -5.1], n: 3, up: 2, kind: 'old', head: 3.4 },
    CL: { bot: [-44, -29.5], top: [-60.5, -20], n: 3, up: 2, kind: 'new', head: 4.6, clipY: [-34, -22.05] },
    Bk: { bot: [66.5, -29.5], top: [50, -20], n: 2, up: 1, kind: 'old', head: 3.2 },
    Ck: { bot: [92.6, -41.4], top: [72, -29.5], n: 2, up: 1, kind: 'old', head: 3.2 },
    ND: { bot: [131.4, -41.4], top: [152, -29.5], n: 3, up: 2, kind: 'new', head: 4.4, far: true, clipY: [-36.35, -32.35] },
    Dk: { bot: [192, -41.4], top: [212.6, -29.5], n: 2, up: 1, kind: 'old', head: 3.2 },
    CaL: { bot: [201.8, -29.5], top: [226, -15.5], n: 3, up: 2, kind: 'new', head: 4.6 },
    CaU: { bot: [233.8, -15.5], top: [257.53, -1.8], n: 3, up: 2, kind: 'new', head: 4.6 },
    Ek: { bot: [222, -29.5], top: [243.7, -17], n: 2, up: 1, kind: 'old', head: 3.2 },
    Fk: { bot: [250, -17], top: [264.6, -8.55], n: 2, up: 1, kind: 'old', head: 3.2 }
  };
  B.SPEED = 0.75;

  /* ---------- shell helper: draws all outer linings (cut) first, then all interiors, so abutting spaces join ---------- */
  /* shape: { b:[x0,x1,y0,y1] } box, or { p:[bx,by,tx,ty], head, below } incline (vertical ends).
     cut (hatch), th (lining thickness), wall, up (upper wall colour from frac `spring`), plat (platform y: pit below), fl (floor finish colour), nofloor, shade */
  function outer(g, s) {
    var th = s.th == null ? 0.15 : s.th, cut = s.cut || 'bkIron';
    if (s.b) g.rect(s.b[0] - th, s.b[2] - th, s.b[1] - s.b[0] + 2 * th, s.b[3] - s.b[2] + 2 * th, { cut: cut, lw: s.lw || 'cut', alpha: s.alpha });
    else { var p = s.p, h = s.head || 3.3, d = s.below == null ? 1.3 : s.below, sx = p[2] > p[0] ? 1 : -1; g.poly([p[0] - sx * th, p[1] - d - th, p[2] + sx * th, p[3] - d - th, p[2] + sx * th, p[3] + h + th, p[0] - sx * th, p[1] + h + th], { cut: cut, lw: s.lw || 'cut', alpha: s.alpha }); }
  }
  function inner(g, s) {
    var wall = s.wall || C.tile;
    if (s.b) {
      var x0 = s.b[0], w = s.b[1] - s.b[0], y0 = s.b[2], h = s.b[3] - s.b[2], fy = s.plat == null ? y0 : s.plat;
      g.rect(x0, y0, w, h, wall);
      if (s.up) { var sp = s.spring == null ? 0.6 : s.spring; g.rect(x0, y0 + h * sp, w, h * (1 - sp), s.up); }
      if (s.band) g.rect(x0, fy + 1.5, w, 0.3, s.band);
      if (s.plat != null) g.rect(x0, y0, w, s.plat - y0, s.pit || C.pit);
      if (s.shade !== false) g.shade(x0, y0 + h - Math.min(0.5, h * 0.14), w, Math.min(0.5, h * 0.14), 0.13);
      if (!s.nofloor) g.rect(x0, fy - 0.001, w, 0.1, s.fl || C.terrazzo);
      if (s.dim) g.shade(x0, y0, w, h, s.dim);
    } else {
      var p = s.p, hh = s.head || 3.3, d = s.below == null ? 1.3 : s.below;
      g.poly([p[0], p[1] - d, p[2], p[3] - d, p[2], p[3] + hh, p[0], p[1] + hh], wall);
      if (s.up) g.poly([p[0], p[1] + hh * 0.55, p[2], p[3] + hh * 0.55, p[2], p[3] + hh, p[0], p[1] + hh], s.up);
      g.shadePoly([p[0], p[1] + hh - 0.45, p[2], p[3] + hh - 0.45, p[2], p[3] + hh, p[0], p[1] + hh], 0.13);
      g.poly([p[0], p[1] - d, p[2], p[3] - d, p[2], p[3], p[0], p[1]], s.pit || '#4b4e59');
      if (s.dim) g.shadePoly([p[0], p[1] - d, p[2], p[3] - d, p[2], p[3] + hh, p[0], p[1] + hh], s.dim);
    }
  }
  B.shell = function (g, list) { var i; for (i = 0; i < list.length; i++) if (!list[i].noOuter) outer(g, list[i]); for (i = 0; i < list.length; i++) inner(g, list[i]); };
  B.outer = outer; B.inner = inner;
  B.escShape = function (id, o) { var e = B.ESC[id]; return Object.assign({ p: [e.bot[0], e.bot[1], e.top[0], e.top[1]], head: e.head, below: 1.4, cut: e.kind === 'new' ? 'bkSCL' : 'bkIron', th: e.kind === 'new' ? 0.4 : 0.18, wall: e.kind === 'new' ? C.panel : C.tile, up: e.kind === 'new' ? C.panelUp : C.cream }, o || {}); };
  /* vertical ring joints of an iron-lined tunnel, only when close */
  B.rings = function (g, x0, x1, y0, y1, pitch, col) { if (g.px < 14) return; var a = g.visX0(x0), b = g.visX1(x1), c = g.ctx, x; if (b <= a) return; pitch = pitch || 0.51; c.beginPath(); for (x = x0 + Math.ceil((a - x0) / pitch) * pitch; x < b; x += pitch) { c.moveTo(x, y0); c.lineTo(x, y1); } g.paint({ stroke: col || 'rgba(60,66,84,0.35)', lw: 'hair' }); };
  /* plain enamel sign: dark blue, white capitals, optional line-colour bar. NO roundels anywhere. */
  B.sign = function (g, x, y, w, h, text, bar) { g.rect(x, y, w, h, { fill: C.blue, stroke: INK, lw: 'hair' }); if (bar) g.rect(x, y, w, h * 0.22, bar); g.text(text, x + w / 2, y + h * (bar ? 0.6 : 0.5), { fit: w * 0.88, size: h * 0.5, fill: '#fff', font: 'display', weight: 700, minPx: 4 }); };
  B.far = function (c, k) { return XS.col.mix(c, '#aeb9c2', k == null ? 0.3 : k); };

  XS.registerScene({
    id: 'bank', title: 'Bank–Monument Station', subtitle: 'City of London, 08:42 on a spring weekday — an unfolded section',
    bounds: { x0: B.X0, y0: B.TB0, x1: B.X1, y1: 62 }, home: { x: 52, y: -16, w: 205, h: 64 }, nameSet: 'modern-uk', maxPx: 150, paper: C.paper,
    parts: ['mech-trains.js', 'mech-move.js', 'z-street.js', 'z-leg1.js', 'z-leg2.js', 'z-leg3.js', 'z-ground.js', 'z-r3.js', 'stories.js', 'stories2.js', 'actions.js', 'labels.js'],
    background: function (g, view, t, S) {
      var n = S.state.night, dw = S.state.dawn || 0;
      K.sky(g, view, { y0: -4, y1: 62, top: XS.col.mix(XS.col.mix('#9fc3de', '#10162e', n), '#3a4a7a', dw * 0.8), bottom: XS.col.mix(XS.col.mix('#e9e6d6', '#2a3050', n), '#f0a67a', dw * 0.85), bands: 7 });
      if (n > 0.4) { g.alpha(n); K.stars(g, view, { n: 120, cell: 220 }); g.alpha(1); }
      for (var i = 0; i < 5; i++) K.cloud(g, -420 + XS.loop(t, 660, i / 5) * 990, 40 + (i * 37 % 15), 26 + (i * 53 % 17), { color: XS.col.mix('#f6f6f1', '#333c5c', n) });
      // far skyline of plain stepped towers
      var c = g.ctx, x; c.beginPath(); c.moveTo(view.x0 - 1, -4);
      for (x = Math.floor(view.x0 / 14) * 14; x < view.x1 + 14; x += 14) { var h = 26 + XS.hash(x, 5) * 14 + (XS.hash(x, 9) > 0.8 ? 22 * XS.hash(x, 3) : 0); c.lineTo(x, h); c.lineTo(x + 8, h); c.lineTo(x + 8, h - 5); c.lineTo(x + 14, h - 5); }
      c.lineTo(view.x1 + 1, -4); c.closePath(); g.paint({ fill: XS.col.mix('#c3d2dc', '#1b2140', n) });
    },
    tour: [
      { x: 75, y: -8, w: 330, title: 'A knot, untied', text: 'Five lines and the DLR, drawn as one strip folded at Bank and at Monument. Depths are true.' },
      { x: -20, y: 2, w: 130, title: 'Bank junction', text: 'A ticket hall hung under a crossroads, between the Bank of England and the Royal Exchange.' },
      { x: -215, y: -12, w: 150, title: 'The Drain', text: 'The 1898 Waterloo & City line and the 92 m moving ramps of 1960 that empty it.' },
      { x: -80, y: -18, w: 150, title: 'The curve you cannot see', text: 'Central line platforms of 1900, bent to follow the streets above.' },
      { x: 5, y: -26, w: 130, title: 'The 2022 link', text: 'Three escalators and a 95 m walkway: Central to Northern without the maze.' },
      { x: 135, y: -27, w: 140, title: 'A platform becomes a hall', text: 'The huge new southbound tunnel beside the old one, now a concourse.' },
      { x: 140, y: -37, w: 100, title: 'Deepest of all', text: 'DLR trains without drivers, 41.4 m down, and the escalators that reach them.' },
      { x: 245, y: -14, w: 130, title: 'Cannon Street', text: 'Six escalators, new lifts and a new front door, opened 2023.' },
      { x: 415, y: -12, w: 170, title: 'Monument and a ghost', text: 'Sub-surface trains of 1884 above the abandoned tube terminus of 1890.' },
      { x: 498, y: 27, w: 112, title: '311 steps', text: 'The Monument, as tall as the DLR is deep — and half as tall again.' }
    ],
    reset: function (S) { if (B.nightDrawn) S.redrawStatic(); },

    build: function (S) {
      S.B = B;
      S.state = { dawn: 0, night: 0, air: 0, surge: 0, escS: 0, escV: 1, clock: 0, toff: 0 };
      var E = B.ESC, WC = B.WC, CEN = B.CEN, NOR = B.NOR, DLR = B.DLR, MON = B.MON, KWS = B.KWS;

      /* ============ STRATA (back, lowest) — split in chunks so they cull and time-slice ============ */
      var LAYERS = [['ground', 'bkMade'], ['dark', 'bkDark'], ['roman', 'bkRoman'], ['brickearth', 'bkBrickearth'], ['gravel', 'bkGravel'], ['clayTop', 'bkClayTop'], ['clay', 'bkClay'], ['lambeth', 'bkLambeth'], ['base', null]];
      function strataChunk(xa, xb) {
        S.back({ z: -90, name: 'strata ' + xa, bbox: [xa, -50, xb, 0.2] }, function (g) {
          for (var k = 0; k < LAYERS.length - 1; k++) {
            var pts = [], x;
            for (x = xa; x <= xb + 0.01; x += 5) pts.push(x, B.layerY(LAYERS[k][0], x));
            for (x = xb; x >= xa - 0.01; x -= 5) pts.push(x, B.layerY(LAYERS[k + 1][0], x));
            g.poly(pts, { cut: LAYERS[k][1], stroke: null });
          }
          // road surface: asphalt on concrete
          var top = [], xx; for (xx = xa; xx <= xb + 0.01; xx += 5) top.push(xx, B.ground(xx)); for (xx = xb; xx >= xa - 0.01; xx -= 5) top.push(xx, B.ground(xx) - 0.42);
          g.poly(top, { fill: '#8b8d90' }); var t2 = []; for (xx = xa; xx <= xb + 0.01; xx += 5) t2.push(xx, B.ground(xx)); for (xx = xb; xx >= xa - 0.01; xx -= 5) t2.push(xx, B.ground(xx) - 0.12); g.poly(t2, { fill: '#3b3e48' });
          // Great Fire charcoal line and Boudican burnt band
          var f = [], bo = []; for (xx = xa; xx <= xb + 0.01; xx += 5) { var d = B.layerY('dark', xx), r = B.layerY('roman', xx), be = B.layerY('brickearth', xx); f.push([xx, d - (d - r) * 0.3]); bo.push([xx, be + 0.18]); }
          g.polyline(f, { stroke: '#14110f', lw: 1.2, alpha: 0.8 }); g.polyline(bo, { stroke: '#b23a2a', lwWorld: 0.14, minLw: 0.8 });
        });
      }
      for (var cx = B.X0; cx < B.X1; cx += 85) strataChunk(cx, Math.min(B.X1, cx + 85) + (cx + 85 < B.X1 ? 5 : 0));

      /* ============ LEG 1 shells ============ */
      S.back({ z: -40, name: 'shell:walbrook' }, function (g) {
        var W = B.WB;
        B.shell(g, [
          { b: [WC.run.x0 - 2, WC.run.x1, WC.run.inv, WC.run.crown], wall: '#5b6370', up: '#666e7b', fl: '#444852', th: 0.12 },                       // W&C running tunnel (ghost, passes behind)
          { b: [W.mith[0], W.mith[1], W.mith[2], W.mith[3]], cut: 'concrete', th: 0.4, wall: '#2a2a35', fl: '#3b3a42', shade: false },
          { b: [W.w2[1], -264, -17.4, -14.9], cut: 'concrete', th: 0.25, wall: C.panel, fl: C.floorNew },                                              // W2 passage (behind escalator foot)
          { b: [W.w1[0], W.w1[1], -11, -1.5], cut: 'concrete', th: 0.25, wall: '#c9d3d6', nofloor: true }, { b: [W.w2[0], W.w2[1], -19, -6.3], cut: 'concrete', th: 0.25, wall: '#c9d3d6', nofloor: true },
          B.escShape('wu'), B.escShape('wl'),
          { b: [W.hall[0], W.hall[1], W.hall[2], W.hall[3]], cut: 'concrete', th: 0.3, wall: C.panel, up: C.panelUp, fl: C.floorNew },
          { b: [W.pav[0], W.pav[1], W.pav[2], W.pav[3]], cut: 'concrete', th: 0.3, wall: '#e3ded0', up: '#ece8dc', fl: C.floorNew }
        ]);
        B.rings(g, WC.run.x0, WC.run.x1, WC.run.inv, WC.run.crown, 0.51, 'rgba(20,24,36,0.4)');
      });
      S.back({ z: -40, name: 'shell:w&c' }, function (g) {
        B.shell(g, [
          { b: [WC.x0, WC.buf, WC.inv, WC.crown], wall: C.tile, up: C.cream, plat: WC.plat, band: C.wc },
          { p: [B.TRAV.bot[0], B.TRAV.bot[1], B.TRAV.top[0], B.TRAV.top[1]], head: B.TRAV.head, below: B.TRAV.below, wall: C.tile, up: C.cream, pit: '#3d404b' },
          { b: [B.TRAV.mach[0], B.TRAV.mach[1], B.TRAV.mach[2], B.TRAV.mach[3]], cut: 'concrete', th: 0.25, wall: '#b9b7ae', fl: '#77777a' },
          { b: [B.PASS.x0 - 0.5, B.PASS.x1, B.PASS.fl, B.PASS.ceil], cut: 'concrete', th: 0.3, wall: C.tile, up: C.cream }
        ]);
        B.rings(g, WC.x0, WC.buf, WC.plat + 2.6, WC.crown);
        // far platform 8 through the three cross-passages
        WC.xp.forEach(function (x) { g.rect(x - 1.25, WC.plat, 2.5, 2.4, { fill: B.far(C.tile, 0.25), stroke: INK, lw: 'fine' }); g.rect(x - 1.05, WC.plat + 0.5, 2.1, 1.9, B.far(C.cream, 0.4)); g.rect(x - 1.05, WC.plat + 0.5, 2.1, 0.08, C.terrazzo); });
      });
      S.back({ z: -42, name: 'shell:central far' }, function (g) {
        var ch = CEN.chamber;
        B.shell(g, [
          { b: [CEN.run.x0, CEN.run.x1 + 0.3, CEN.run.inv, CEN.run.crown], wall: '#5b6370', up: '#666e7b', fl: '#444852', th: 0.12 },
          B.escShape('CL', { head: 4.4 }),
          { b: [ch[0], ch[1], ch[2], ch[3]], cut: 'bkSCL', th: 0.45, wall: B.far(C.panel, 0.15), up: B.far(C.panelUp, 0.1), fl: C.floorNew },
          { b: [B.WALK.land - 0.5, B.WALK.x1, B.WALK.inv, B.WALK.ceil], cut: 'bkSCL', th: 0.45, wall: C.panel, up: C.panelUp, plat: B.WALK.fl, pit: '#4b4e59', fl: C.floorNew }
        ]);
      });
      S.back({ z: -38, name: 'shell:central' }, function (g) {
        B.shell(g, [{ b: [CEN.x0, CEN.x1, CEN.inv, CEN.crown], wall: C.tile, up: C.cream, plat: CEN.plat, band: C.central }]);
        B.rings(g, CEN.x0, CEN.x1, CEN.plat + 2.7, CEN.crown);
        CEN.xp.forEach(function (x) { var w = x === -68 ? 4 : 2.5; g.rect(x - w / 2, CEN.plat, w, 2.4, { fill: B.far(C.tile, 0.25), stroke: INK, lw: 'fine' }); if (x !== -68) { g.rect(x - w / 2 + 0.2, CEN.plat + 0.5, w - 0.4, 1.9, B.far(C.cream, 0.4)); g.rect(x - w / 2 + 0.2, CEN.plat + 0.5, w - 0.4, 0.08, C.terrazzo); } });
        // wall broken away to show the 2022 chamber and the head of the triple escalator (far layer)
        var c = g.ctx; g.path(function (c) { c.moveTo(-74.5, CEN.plat); c.lineTo(-74.8, -17.6); c.lineTo(-73.9, -16.4); c.lineTo(-72.6, -15.9); c.lineTo(-70, -15.6); c.lineTo(-62, -15.6); c.lineTo(-59.4, -16.2); c.lineTo(-58.6, -17.9); c.lineTo(-58.9, CEN.plat); c.closePath(); }, { fill: B.far(C.panel, 0.12), stroke: INK, lw: 'obj' });
        g.rect(-74.5, CEN.plat, 15.6, 0.1, C.floorNew);
      });
      S.back({ z: -40, name: 'shell:bank hall' }, function (g) {
        var H = B.HALL, sp = B.SPIRAL, ol = B.OLDLIFT, cr = B.CRYPT;
        // road slab on girders, then the hall
        g.rect(H.x0 - 0.4, H.ceil, H.x1 - H.x0 + 0.8, H.roof - H.ceil, { cut: 'concrete', lw: 'cut' });
        B.shell(g, [
          { b: [sp[0], sp[1], sp[2], sp[3]], th: 0.18, wall: '#b9b3a2', nofloor: true }, { b: [ol[0], ol[1], ol[2], ol[3]], th: 0.2, wall: '#6d7482', nofloor: true, dim: 0.1 },
          B.escShape('A'),
          { b: [-58, -50, -9, -5.5], cut: 'concrete', th: 0.25, wall: '#c3c6c4', fl: '#77777a' }, { b: [-38, -30, -8.5, -5.5], cut: 'concrete', th: 0.25, wall: '#b9b7ae', fl: '#77777a' }, { b: [2, 10, -9, -5.5], cut: 'concrete', th: 0.25, wall: '#d8cfae', fl: '#8d7a5f' },
          { b: [B.MID.x0, B.MID.x1 + 4, B.MID.fl, B.MID.ceil], cut: 'bkIron', th: 0.2, wall: C.tile, up: C.cream },
          { b: [cr[0], cr[1], cr[2], cr[3]], cut: 'brick', th: 0.5, wall: '#e9e1c9', fl: C.terrazzo },
          { b: [H.x1 - 0.2, cr[0] + 0.2, H.fl, -2.6], cut: 'concrete', th: 0.3, wall: C.tile },
          { b: [H.x0, H.x1, H.fl, H.ceil], cut: 'concrete', th: 0.35, wall: C.tile, up: C.cream, spring: 0.55 }
        ]);
        // street stair wells cut through the roof slab
        H.stairs.forEach(function (s) { var x0 = Math.min(s[0], s[1]), up = s[1] > s[0] ? 1 : -1; g.poly([s[0], H.fl, s[1], 0, s[1] + up * 1.6, 0, s[1] + up * 1.6, H.ceil, s[0] + up * 1.6, H.ceil - 0.1, s[0] + up * 1.6, H.fl], '#cfc6ae'); K.stairs(g, s[0], H.fl, s[1], B.ground(s[1]), { color: 'stoneGrey', steps: 28, rail: { color: 'steel', h: 0.95, rails: 1, posts: 1.2 } }); });
        B.rings(g, sp[0], sp[1], sp[2], sp[3], 0.51); B.rings(g, ol[0], ol[1], ol[2], ol[3], 0.51, 'rgba(20,24,36,0.5)');
        if (g.px > 5) for (var x = H.x0 + 2; x < H.x1; x += 4) g.rect(x - 0.15, H.ceil - 0.02, 0.3, 0.5, { fill: '#4b5568', stroke: INK, lw: 'hair' });   // road girder ends
      });

      /* ============ LEG 2 shells ============ */
      S.back({ z: -44, name: 'shell:leg2 ghost' }, function (g) {
        var hs = DLR.hs;
        B.shell(g, [
          { b: [hs.x0 + 2, hs.x1, hs.inv, hs.crown], cut: 'concrete', th: 0.25, wall: '#70767f', up: '#7b828b', fl: '#565a63' },
          { b: [4, 8, -46.5, hs.inv + 0.1], cut: 'concrete', th: 0.25, wall: '#3f444e', nofloor: true },
          { b: [86, 90, hs.crown - 0.1, -31.0], cut: 'concrete', th: 0.2, wall: '#59606b', nofloor: true, lw: 'fine' },
          { b: [B.J2, B.F2 + 4, hs.inv, hs.crown], cut: 'concrete', th: 0.15, wall: C.ghostWall, fl: '#7b838c', lw: 'fine', alpha: 0.7, shade: false },   // DLR running tunnels, ghost
          { b: [290, B.F2 + 2, NOR.run.inv, NOR.run.crown], th: 0.12, wall: C.ghostWall, fl: '#7b838c', lw: 'fine', alpha: 0.7, shade: false },
          B.escShape('ND', { wall: B.far(C.panel, 0.1), up: B.far(C.panelUp, 0.1) }), B.escShape('Ck'),
          { b: [B.LOWP.x0, B.LOWP.x1 + 0.2, B.LOWP.fl, B.LOWP.ceil], cut: 'concrete', th: 0.3, wall: C.panel, fl: C.floorNew },
          { b: [KWS.x1, B.ARTHUR[0], -22.8, -19.8], th: 0.12, wall: '#4a4f5b', nofloor: true }, { b: [B.F2, KWS.x1 + 0.2, -23.2, -20.2], th: 0.1, wall: C.ghostWall, nofloor: true, lw: 'fine', alpha: 0.6, shade: false }
        ]);
      });
      /* r4: the ghost running tunnels get segment rings, rails and a cable run so they read as tunnels, not blank bands */
      S.back({ z: -43, name: 'r4:ghost tunnel detail', minPx: 6 }, function (g) {
        var hs = DLR.hs, c = g.ctx;
        [[B.J2, B.F2 + 4, hs.inv, hs.crown, 1], [290, B.F2 + 2, NOR.run.inv, NOR.run.crown, 1], [B.F2, KWS.x1 + 0.2, -23.2, -20.2, 0]].forEach(function (T) {
          var a = Math.max(T[0], g.view.x0), b = Math.min(T[1], g.view.x1), x, y0 = T[2], y1 = T[3]; if (b <= a || !g.vis(T[0], y0, T[1], y1)) return;
          c.beginPath(); for (x = T[0] + Math.ceil((a - T[0]) / 1.5) * 1.5; x < b; x += 1.5) { c.moveTo(x, y0 + 0.1); c.lineTo(x, y1 - 0.1); } g.paint({ stroke: 'rgba(70,78,90,0.45)', lw: 'hair' });
          g.line(a, y1 - 0.5, b, y1 - 0.5, { stroke: 'rgba(60,64,74,0.6)', lw: 'fine' });                          // cable run under the crown
          g.line(a, y0 + 1.3, b, y0 + 1.3, { stroke: 'rgba(60,64,74,0.45)', lw: 'fine' });                         // cable brackets on the wall
          if (T[4]) { g.line(a, y0 + 0.35, b, y0 + 0.35, { stroke: '#6a6f78', lw: 1.3 }); g.line(a, y0 + 0.28, b, y0 + 0.28, { stroke: '#4c5058', lw: 0.8 }); }
        });
      });
      S.back({ z: -40, name: 'shell:north' }, function (g) {
        var L = B.LOBBY;
        B.shell(g, [
          B.escShape('Bk'),
          { b: [68, 77, -25.9, -23], cut: 'concrete', th: 0.25, wall: '#c9ccd0', fl: '#6b6f78' },
          { b: [L.x0, L.x1 + 0.3, L.fl, L.ceil], cut: 'concrete', th: 0.35, wall: C.panel, up: C.panelUp }
        ]);
      });
      S.back({ z: -38, name: 'shell:northern' }, function (g) {
        B.shell(g, [{ b: [NOR.x0, NOR.x1, NOR.inv, NOR.crown], cut: 'bkSCL', th: 0.45, wall: C.panel, up: C.panelUp, spring: 0.62, plat: NOR.plat, band: C.northern, fl: C.floorNew }]);
        var fy = NOR.plat + 0.5;
        // broken-away wall: the old southbound platform tunnel, now the concourse (far layer 1)
        NOR.win.forEach(function (w, i) {
          g.path(function (c) { c.moveTo(w[0], NOR.plat + 0.1); c.lineTo(w[0] - 0.5, NOR.plat + 2.2); c.lineTo(w[0] + 0.6, NOR.plat + 4.2); c.lineTo(w[0] + 2.5, NOR.plat + 5.0); c.lineTo(w[1] - 2.2, NOR.plat + 5.0); c.lineTo(w[1] - 0.4, NOR.plat + 4.0); c.lineTo(w[1] + 0.5, NOR.plat + 1.9); c.lineTo(w[1], NOR.plat + 0.1); c.closePath(); }, { fill: B.far(C.tile, 0.22), stroke: INK, lw: 'obj' });
          g.rect(w[0] + 0.6, NOR.plat + 3.9, w[1] - w[0] - 1.2, 1.1, B.far(C.cream, 0.3)); g.rect(w[0], fy, w[1] - w[0], 0.08, B.far(C.terrazzo, 0.2));
          g.rect(w[0] + 1, fy + 1.6, w[1] - w[0] - 2, 0.25, B.far(C.northern, 0.45));
        });
        NOR.adits.forEach(function (x) { g.rect(x - 2, NOR.plat, 4, 3.0, { fill: B.far(C.tile, 0.2), stroke: INK, lw: 'obj' }); g.rect(x - 1.5, fy + 0.5, 3, 2.3, { fill: B.far(C.cream, 0.45), stroke: INK, lw: 'hair' }); g.rect(x - 2, fy, 4, 0.08, B.far(C.terrazzo, 0.2)); g.rect(x - 1.5, fy + 0.5, 3, 0.08, B.far(C.terrazzo, 0.4)); });
      });
      S.back({ z: -38, name: 'shell:dlr' }, function (g) {
        B.shell(g, [
          { b: [DLR.c0, DLR.c1, DLR.plat, DLR.plat + 4.3], cut: 'concrete', th: 0.25, wall: B.far(C.dlr, 0.2), fl: C.rubber },
          { b: [DLR.x0, DLR.x1, DLR.inv, DLR.crown], cut: 'concrete', th: 0.3, wall: C.dlr, up: '#f7f8f6', plat: DLR.plat, band: C.dlrL, fl: C.rubber }
        ]);
        DLR.xp.forEach(function (x) { g.rect(x - 1.5, DLR.plat, 3, 2.5, { fill: B.far(C.dlr, 0.25), stroke: INK, lw: 'fine' }); g.rect(x - 1.5, DLR.plat + 0.5, 3, 0.08, C.rubber); g.rect(x - 1.2, DLR.plat + 1.0, 2.4, 1.5, B.far(C.dlr, 0.45)); });
      });
      S.back({ z: -40, name: 'shell:south' }, function (g) {
        var CA = B.CAN, LK = B.LINK;
        B.shell(g, [
          { b: [196, 201, -26, -23.5], cut: 'concrete', th: 0.2, wall: '#c9c4b0', fl: '#77777a' },
          B.escShape('Dk'),
          { b: [192, B.M2[0] + 0.2, -41.4, -38.6], cut: 'concrete', th: 0.3, wall: C.panel, fl: C.floorNew },
          { b: [B.M2[0], B.M2[1], B.M2[2], B.M2[3]], cut: 'concrete', th: 0.3, wall: '#c9d3d6', nofloor: true },
          B.escShape('Ek'), B.escShape('Fk'),
          { b: [LK.mid[0] - 0.3, LK.mid[1] + 0.3, LK.mid[2], LK.mid[2] + 3.2], th: 0.18, wall: C.tile, up: C.cream },
          B.escShape('CaL'), B.escShape('CaU'),
          { b: [CA.mach[0], CA.mach[1], CA.mach[2], CA.mach[3]], cut: 'concrete', th: 0.25, wall: '#b9b7ae', fl: '#77777a' },
          { b: [CA.mid[0] - 0.3, CA.mid[1] + 0.3, CA.mid[2], CA.mid[2] + 4.6], cut: 'bkSCL', th: 0.4, wall: C.panel, up: C.panelUp, fl: C.floorNew },
          { b: [CA.plant[0], CA.plant[1], CA.plant[2], CA.plant[3]], cut: 'concrete', th: 0.25, wall: '#b6bcc0', fl: '#77777a' },
          { b: [LK.x0 - 0.3, LK.x1, LK.fl, LK.ceil], cut: 'concrete', th: 0.3, wall: '#f1e9cf', up: '#efe6c6', fl: C.terrazzo },
          { b: [B.SLOB.x0 - 0.3, B.SLOB.x1 + 0.4, B.SLOB.fl, B.SLOB.ceil], cut: 'bkSCL', th: 0.4, wall: C.panel, up: C.panelUp, fl: C.floorNew },
          { b: [CA.hall[0], CA.hall[1], CA.hall[2], CA.hall[3]], cut: 'concrete', th: 0.35, wall: C.panel, up: C.panelUp, fl: C.floorNew },
          { b: [B.M1[0], B.M1[1], B.M1[2], -1.8], cut: 'concrete', th: 0.3, wall: '#c9d3d6', nofloor: true },
          { b: [B.P1[0], B.P1[1], B.P1[2], -2.3], cut: 'concrete', th: 0.25, wall: '#c9d3d6', nofloor: true }
        ]);
      });
      /* ============ LEG 3 shells ============ */
      S.back({ z: -40, name: 'shell:monument' }, function (g) {
        var A = B.ARTHUR, cl = B.COL.cellar;
        g.rect(A[0], A[2], A[1] - A[0], A[3] - A[2], { cut: 'bkFoam', lw: 'cut' }); g.rect(A[0] - 0.25, A[3] - 12, 0.25, 12, { fill: '#39404f' }); g.rect(A[1], A[3] - 12, 0.25, 12, { fill: '#39404f' });
        B.shell(g, [
          { b: [KWS.stair[0], KWS.stair[1], KWS.crown - 0.2, KWS.stair[2]], th: 0.15, wall: '#3a3d49', nofloor: true },
          { b: [KWS.x0, KWS.x1, KWS.inv, KWS.crown], cut: 'brick', th: 0.45, wall: '#3f3836', up: '#352f2f', plat: KWS.plat, pit: '#26262d', fl: '#57504a', shade: false },
          { b: [B.F2 + 2, MON.x0 + 0.3, MON.inv + 0.1, -4.9], cut: 'brick', th: 0.5, wall: C.brickSoot, fl: '#4b4a4f' },
          { b: [MON.x1 - 0.3, B.X1 + 2, MON.inv + 0.1, -4.6], cut: 'brick', th: 0.5, wall: C.brickSoot, fl: '#4b4a4f' },
          { b: [MON.x0, MON.x1, MON.inv, MON.soffit], cut: 'brick', th: 0.6, wall: C.brick, up: '#9a6a52', spring: 0.7, plat: MON.plat, pit: '#3b3534' },
          { b: [MON.hall[0], MON.hall[1], MON.hall[2], MON.hall[3]], cut: 'brick', th: 0.4, wall: '#e9e1c9', fl: C.terrazzo },
          { b: [cl[0], cl[1], cl[2], cl[3]], cut: 'brick', th: 0.4, wall: '#5a4a40', fl: '#3f3833' }
        ]);
        // stair from the ticket hall down to the platforms; Fish Street Hill exit
        g.poly([352, MON.plat, 362, MON.plat, 362, MON.plat + 0.1, 352, -2.7], '#b9ad92'); K.stairs(g, 362, MON.plat, 352, -2.7, { color: 'stoneGrey', steps: 30, rail: { color: 'olive', h: 0.95, rails: 1, posts: 1.2 } });
        g.rect(MON.exit[0], MON.plat, 12.2, 5.0, '#b9ad92'); K.stairs(g, MON.exit[0], MON.plat, MON.exit[1], -3.6, { color: 'stoneGrey', steps: 26, rail: { color: 'olive', h: 0.95, rails: 1, posts: 1.2 } });
      });

      /* ============ title-block band, creases, depth ruler ============ */
      S.back({ z: -30, name: 'title band', bbox: [B.X0, B.TB0, B.X1, B.TB1] }, function (g) {
        g.rect(B.X0, B.TB0, B.X1 - B.X0, B.TB1 - B.TB0, C.paper); g.line(B.X0, B.TB1, B.X1, B.TB1, { stroke: INK, lw: 'cut' }); g.rect(B.X0 + 1, B.TB0 + 1, B.X1 - B.X0 - 2, B.TB1 - B.TB0 - 2, { stroke: INK, lw: 'fine' });
      });
      S.front({ z: 5, name: 'creases', bbox: [B.X0, B.TB0, B.X1, 62] }, function (g) {
        [[B.F1, 'FOLD F1 · strip turns 90° south'], [B.F2, 'FOLD F2 · strip turns 90° east'], [B.J1, 'jog J1'], [B.J2, 'jog J2']].forEach(function (f, i) {
          g.line(f[0], B.TB1, f[0], 61, { stroke: i < 2 ? '#b23a2a' : '#5a6480', lw: i < 2 ? 1.2 : 0.8, dash: i < 2 ? [9, 5] : [3, 5], alpha: 0.7 });
          g.text(f[1], f[0] + 1, 58 - i * 0, { size: 1.6, minPx: 7, align: 'left', fill: i < 2 ? '#8f2a20' : '#4a5470', font: 'display' });
        });
        // depth ruler on the left edge
        for (var d = 0; d <= 45; d += 5) { g.line(B.X0, -d, B.X0 + (d % 10 ? 2 : 3.5), -d, { stroke: '#f3ecd9', lw: 1.2 }); g.text(d + ' m', B.X0 + 4.2, -d, { size: 1.0, minPx: 6, align: 'left', fill: '#f3ecd9', font: 'mono', halo: '#2a3040' }); }
      });

      /* ============ NAV GRAPH ============ */
      var W = B.WB, H = B.HALL;
      S.floor('wbSt', -311, -285, -1.5, { label: 'the Walbrook entrance' });
      S.floor('wbHall', -291.5, -279.5, -9.5, { label: 'the Walbrook gateline' });
      S.floor('wcP', -281, -182, WC.plat, { label: 'the Waterloo & City platform' });
      S.floor('hall', -88.5, 47, H.fl, { label: 'the Bank ticket hall' });
      S.floor('junction', -40, 40, 0, { label: 'Bank junction' });
      S.floor('cenP', -144, -16, CEN.plat, { label: 'the Central line platform' });
      S.floor('mid', -15, 53, B.MID.fl, { label: 'the interchange concourse' });
      S.floor('walk', -44, 77, -29.5, { label: 'the moving walkways' });
      S.floor('norP', 78, 192, -29.5, { label: 'the Northern line platform' });
      S.floor('lowP', 193, 289.5, -29.5, { label: 'the low passage' });
      S.floor('dlrP', 93, 214.5, DLR.plat, { label: 'the DLR platform' });
      S.floor('canMid', 226, 233.8, -15.5, { label: 'the Cannon Street landing' });
      S.floor('canHall', 258, 291.5, -1.8, { label: 'the Cannon Street ticket hall' });
      S.floor('lmid', 243.7, 250, -17, { label: 'the link landing' });
      S.floor('link', 264.6, 352, B.LINK.fl, { label: 'the Bank–Monument link' });
      S.floor('monP', 352, 481, MON.plat, { label: 'the Monument platform' });
      S.floor('monHall', 339, 355.5, -2.7, { label: 'the Monument ticket hall' });
      S.link('cenP', -16, 'mid', -15, 'door'); S.link('walk', 77, 'norP', 78, 'door'); S.link('norP', 192, 'lowP', 193, 'door'); S.link('link', 352, 'monP', 352, 'door');
      S.link('monHall', 352, 'monP', 362, 'stairs');
      H.stairs.forEach(function (s, i) { if (Math.abs(s[1]) < 40) S.link('hall', s[0], 'junction', s[1], 'stairs'); });
      function esc(id, lo, hi) { var e = E[id]; S.link(lo, e.bot[0], hi, e.top[0], 'escalator', { speed: B.SPEED }); S.link(hi, e.top[0], lo, e.bot[0], 'escalator', { speed: B.SPEED }); }
      esc('wu', 'wbHall', 'wbSt'); esc('wl', 'wcP', 'wbHall'); esc('A', 'mid', 'hall'); esc('CL', 'walk', 'cenP'); esc('Bk', 'walk', 'mid'); esc('Ck', 'dlrP', 'walk'); esc('ND', 'dlrP', 'norP');
      esc('Dk', 'dlrP', 'lowP'); esc('CaL', 'lowP', 'canMid'); esc('CaU', 'canMid', 'canHall'); esc('Ek', 'lowP', 'lmid'); esc('Fk', 'lmid', 'link');
      S.link('wcP', B.TRAV.bot[0], 'hall', B.TRAV.top[0], 'escalator', { speed: B.SPEED });     // 1960 travolators: both UP in the morning peak
      // lifts (machine-room-less traction lifts, glass cars)
      function lift(id, sh, floors, sp, top, side) { return S.lift({ id: id, x: (sh[0] + sh[1]) / 2, w: 1.7, h: 2.25, floors: floors, speed: sp, side: side, top: top, color: 'steel', capacity: 4, patrolWait: 12, doorTime: 3, z: 30 }); }
      B.lifts = { W1: lift('W1', W.w1, ['wbSt', 'wbHall'], 1.0, 1.4, -1), W2: lift('W2', W.w2, ['wbHall', 'wcP'], 1.0, -6.6, 1), M1: lift('M1', B.M1, ['canHall', 'lowP'], 1.6, 1.4, -1), M2: lift('M2', B.M2, ['lowP', 'dlrP'], 1.0, -26.7, -1) };
      S.floor('p1St', 301, 310, -2.3, { label: 'the street lift at Monument', wander: false });
      B.lifts.P1 = S.lift({ id: 'P1', x: (B.P1[0] + B.P1[1]) / 2, w: 1.7, h: 2.25, floors: ['link', 'p1St'], speed: 1.0, side: -1, top: 0.4, color: 'steel', capacity: 4, patrol: true, patrolWait: 14, doorTime: 3, z: 30 });
    }
  });
})();
