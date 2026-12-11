/* ============================================================================================
   HMS VICTORY, October 1805 — inboard profile (Figure A) + midship section inset (Figure B).
   main.js : registration, the shared namespace XS.sc_victory (ALL master geometry + helpers),
             sky, sea, distant ships, hull interior shells (BACK), cut structure / poche (FRONT), nav graph.
   Other parts read geometry from V = XS.sc_victory. Ship frame: x = 0 aft perpendicular, bow to the RIGHT,
   y = 0 load waterline. See dossiers/victory.md section 2.
   ============================================================================================ */
(function () {
  var V = XS.sc_victory = {};
  var K = XS.kit, M = XS.mat, TAU = Math.PI * 2;

  /* ---------------- palette (dossier 8.6) ---------------- */
  var P = V.P = {
    INK: XS.INK, OAK: '#8a6a45', OAKS: '#6d5236', POCHE: '#4a3524', DECK: '#d8c9a3', DECKS: '#b9a985',
    OCHRE: '#d9b25a', OCHRES: '#b8913f', WALL: '#dcc27c', WALLS: '#c2a35c', BLACK: '#1d1f24', RED: '#9c3b2e',
    WHITE: '#e7e2d3', WHITES: '#c6c1b3', PRUS: '#7d93a3', PRUSS: '#5f7484', GILT: '#c9a23c', CANVAS: '#d9cfb4', CANVASS: '#b9ae90',
    TAR: '#2b2320', HEMP: '#b89b62', IRON: '#23252b', IRONL: '#5b6470', COPPER: '#b87a4b', VERD: '#6fa58d', SHEATH: '#a8644a',
    LEAD: '#8d949a', BRICK: '#a8563c', FIRE: '#f08a2c', FIREL: '#ffd36b', POOL: '#f6dfa0', SMOKE: '#e9e6de', SMOKES: '#b9b6ae',
    MRED: '#b5322c', NAVY: '#1c2a4a', JACKET: '#2f4368', SEA1: '#2f7c95', SEA2: '#205f7c', SEA3: '#153f5c', FOAM: '#eef4f1',
    HOLD: '#5d4630', HOLDS: '#44321f', MAST: '#d2a94e', MASTS: '#a98636', PAPER: '#efe6cf', PORTSKY: '#bfdcea', PORTSEA: '#4d97ad'
  };

  /* ---------------- sheer and deck levels (2.2, 2.3) ---------------- */
  var SH = [[-4.5, 0.66], [-3, 0.62], [0, 0.55], [5, 0.38], [10, 0.24], [15, 0.12], [20, 0.04], [25, 0], [30, 0], [35, 0.03], [40, 0.08], [45, 0.16], [50, 0.26], [55, 0.38], [57, 0.43]];
  V.s = function (x) {
    if (x <= SH[0][0]) return SH[0][1]; var i;
    for (i = 1; i < SH.length; i++) if (x <= SH[i][0]) { var a = SH[i - 1], b = SH[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
    return 0.43 + (x - 57) * 0.025;
  };
  V.L = { POOP: 9.15, QD: 7.10, FC: 7.10, UGD: 5.00, MGD: 2.85, LGD: 0.70, ORL: -1.35, AFT: -3.60, MAG: -4.40, HOLD: -6.00 };
  var SK = { POOP: 1, QD: 1, FC: 1, UGD: 1, MGD: 1, LGD: 1, ORL: 0.5, AFT: 0.5, MAG: 0, HOLD: 0 };
  /* deckY: top of plank of deck d at x */
  V.dy = function (d, x) { return V.L[d] + SK[d] * V.s(x); };
  V.DK = {
    POOP: { x0: -4.3, x1: 10.8, pl: 0.06, bd: 0.20, bw: 0.20, pitch: 1.0 },
    QD: { x0: -3.7, x1: 28.5, pl: 0.08, bd: 0.25, bw: 0.25, pitch: 1.1 },
    FC: { x0: 42.0, x1: 55.8, pl: 0.08, bd: 0.25, bw: 0.25, pitch: 1.1 },
    UGD: { x0: -3.1, x1: 55.8, pl: 0.08, bd: 0.30, bw: 0.30, pitch: 1.2 },
    MGD: { x0: -2.4, x1: 57.4, pl: 0.10, bd: 0.35, bw: 0.33, pitch: 1.25 },
    LGD: { x0: -0.4, x1: 56.9, pl: 0.10, bd: 0.40, bw: 0.38, pitch: 1.25 },
    ORL: { x0: 0.8, x1: 55.0, pl: 0.07, bd: 0.33, bw: 0.30, pitch: 1.25 },
    AFT: { x0: 1.0, x1: 11.5, pl: 0.06, bd: 0.20, bw: 0.20, pitch: 1.25 },
    MAG: { x0: 40.5, x1: 51.2, pl: 0.06, bd: 0, bw: 0, pitch: 0 }
  };
  /* centreline openings per deck: hatches, ladderways, mast partners (2.11) */
  var MZ = [8.27, 8.93], MM = [24.45, 25.55], FM = [49.5, 50.5];
  V.GAPS = {
    POOP: [MZ], QD: [MZ, [13.4, 15.2], MM], FC: [[46.55, 47.05], FM],
    UGD: [MZ, [13.4, 15.2], [19.8, 21.0], MM, [28.2, 31.4], [37.0, 38.2], [40.6, 42.6], [46.55, 47.05], FM],
    MGD: [MZ, [13.4, 15.2], [19.8, 21.0], MM, [28.2, 31.4], [37.0, 38.2], [40.6, 42.6], FM],
    LGD: [MZ, [11.6, 12.8], [13.4, 15.2], MM, [28.2, 31.4], [37.0, 38.2], [40.6, 42.6], FM],
    ORL: [[8.3, 8.9], [13.4, 15.2], [22.6, 27.4], [28.2, 31.4], [40.6, 42.6], FM], AFT: [[8.0, 9.2]], MAG: []
  };
  /* which deck is overhead of deck d at x (null = open sky) */
  V.over = function (d, x) {
    if (d === 'HOLD' || d === 'AFT' || d === 'MAG') return 'ORL'; if (d === 'ORL') return 'LGD'; if (d === 'LGD') return 'MGD'; if (d === 'MGD') return 'UGD';
    if (d === 'UGD') return x < 28.5 ? 'QD' : x >= 42 ? 'FC' : null; if (d === 'QD') return x < 10.8 ? 'POOP' : null; return null;
  };
  /* underside of the planking overhead / underside of the beams overhead */
  V.ceil = function (d, x) { var u = V.over(d, x); return u ? V.dy(u, x) - V.DK[u].pl : V.dy(d, x) + 2.6; };
  V.beamY = function (d, x) { var u = V.over(d, x); return u ? V.dy(u, x) - V.DK[u].pl - V.DK[u].bd : V.dy(d, x) + 2.6; };

  /* ---------------- hull outline polylines (2.4) ---------------- */
  V.STERN = [[1.10, -7.45], [0.75, -5.0], [0.35, -2.5], [0.0, -0.4], [-0.25, 1.2], [-0.4, 2.2], [-1.2, 2.6], [-1.9, 3.05], [-2.4, 3.45], [-2.95, 5.25], [-3.1, 5.6], [-3.1, 5.95], [-3.6, 7.35], [-3.75, 7.7], [-3.75, 8.05], [-4.2, 9.35], [-4.3, 9.8], [-4.5, 10.6], [-4.6, 11.2]];
  V.STEM = [[49.5, -6.9], [52.0, -6.6], [53.8, -5.8], [55.2, -4.4], [56.1, -2.6], [56.55, -1.0], [56.7, 0.0], [56.9, 1.1], [57.2, 3.3], [57.6, 5.4], [58.2, 7.0], [58.6, 7.7]];
  V.CUTWATER = [[49.5, -7.6], [52.6, -7.5], [54.6, -6.8], [56.2, -5.4], [57.3, -3.6], [58.0, -1.6], [58.7, 0.0], [59.5, 1.6], [60.8, 3.4], [62.4, 4.9], [63.6, 5.9], [64.3, 6.5]];
  V.HAIR = [[62.8, 7.3], [62.0, 7.0], [60.3, 6.2], [58.9, 5.9], [57.7, 5.6]];
  V.RUDDER = [1.08, -7.45, -0.80, -7.50, -0.95, -6.0, -1.30, -2.4, -1.45, -0.9, -1.05, -0.5, -0.95, 1.0, -0.85, 2.2, -0.80, 3.05, -0.35, 3.05, -0.4, 2.2, -0.25, 1.2, 0.0, -0.4, 0.35, -2.5, 0.75, -5.0];
  V.stemX = function (y) { var s = V.STEM, i; for (i = 1; i < s.length; i++) if (y <= s[i][1]) return s[i - 1][0] + (s[i][0] - s[i - 1][0]) * (y - s[i - 1][1]) / (s[i][1] - s[i - 1][1]); return 58.6; };
  V.sternX = function (y) { var s = V.STERN, i; for (i = 1; i < s.length; i++) if (y <= s[i][1]) return s[i - 1][0] + (s[i][0] - s[i - 1][0]) * (y - s[i - 1][1]) / (s[i][1] - s[i - 1][1]); return -4.6; };
  /* clip to the inside of the hull profile (use inside push/pop) */
  V.clipHull = function (g) {
    g.clip(function (c) {
      var i, s = V.STERN; c.moveTo(1.1, -6.9); for (i = 0; i < s.length; i++) c.lineTo(s[i][0], s[i][1]);
      c.lineTo(-4.6, 14); c.lineTo(55.8, 14); c.lineTo(55.8, V.dy('UGD', 55.8)); c.lineTo(57.6, 5.42);
      for (i = V.STEM.length - 3; i >= 0; i--) c.lineTo(V.STEM[i][0], V.STEM[i][1]); c.closePath();
    });
  };

  /* ---------------- masts (2.6) ---------------- */
  V.MAST = {
    fore: { x: 50.0, heel: -4.9, d: 0.90, top: 22.6, cap: 27.4, xt: 39.2, th: 42.0, truck: 56.0, rake: 0, topL: 5.0, dT: 0.50, dG: 0.28 },
    main: { x: 25.0, heel: -5.15, d: 0.99, top: 25.2, cap: 30.4, xt: 43.6, th: 46.6, truck: 62.5, rake: 0.010, topL: 5.5, dT: 0.53, dG: 0.30 },
    mizzen: { x: 8.6, heel: -4.95, d: 0.62, top: 19.8, cap: 23.5, xt: 33.3, th: 35.5, truck: 46.5, rake: 0.025, topL: 3.8, dT: 0.36, dG: 0.20 }
  };
  V.mastX = function (m, y) { return m.x - m.rake * (y - 0.7); };

  /* ---------------- gun ports (2.9) ---------------- */
  function seq(a, n) { var r = [], i; for (i = 0; i < n; i++) r.push(+(a + 3.35 * i).toFixed(2)); return r; }
  V.PORTS = { LGD: seq(4.0, 15), MGD: seq(6.2, 14), UGD: seq(3.5, 15), QD: [12.8, 15.5, 18.2, 20.9, 23.6, 26.3], FC: [45.2, 52.8] };
  V.PORT = { LGD: { w: 1.02, h: 0.86, sill: 0.62 }, MGD: { w: 0.97, h: 0.81, sill: 0.60 }, UGD: { w: 0.86, h: 0.76, sill: 0.55 }, QD: { w: 0.80, h: 0.70, sill: 0.45 }, FC: { w: 0.80, h: 0.70, sill: 0.45 } };
  /* gun rear-view dimensions: truck dia, track, breech dia, bore axis height, cheek height */
  V.GUN = { LGD: { tr: 0.41, tk: 1.0, br: 0.55, ax: 1.05, ch: 0.75 }, MGD: { tr: 0.40, tk: 0.94, br: 0.50, ax: 1.00, ch: 0.70 }, UGD: { tr: 0.35, tk: 0.82, br: 0.42, ax: 0.93, ch: 0.62 }, QD: { tr: 0.33, tk: 0.78, br: 0.40, ax: 0.80, ch: 0.58 }, FC: { tr: 0.33, tk: 0.78, br: 0.40, ax: 0.80, ch: 0.58 } };

  /* ---------------- drawing helpers ---------------- */
  /* polygon between y = f0(x) and y = f1(x) */
  V.band = function (g, x0, x1, f0, f1, st, step) {
    var pts = [], n = Math.max(1, Math.ceil((x1 - x0) / (step || 2.5))), i, x;
    for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; pts.push(x, f0(x)); }
    for (i = n; i >= 0; i--) { x = x0 + (x1 - x0) * i / n; pts.push(x, f1(x)); }
    g.poly(pts, st);
  };
  V.fTop = function (d, off) { off = off || 0; return function (x) { return V.dy(d, x) + off; }; };
  V.fCeil = function (d, off) { off = off || 0; return function (x) { return V.ceil(d, x) + off; }; };
  /* a line following the sheer at height `off` above deck d */
  V.sheerLine = function (g, d, x0, x1, off, st) { var pts = [], n = Math.max(1, Math.ceil((x1 - x0) / 2.5)), i, x; for (i = 0; i <= n; i++) { x = x0 + (x1 - x0) * i / n; pts.push([x, V.dy(d, x) + off]); } g.polyline(pts, st); };
  /* interior far wall of deck d from xa to xb */
  V.wall = function (g, d, xa, xb, col, o) {
    o = o || {}; var sh = o.shade || XS.col.shade(col, -0.18);
    V.band(g, xa, xb, V.fTop(d), o.top ? V.fTop(d, o.top) : V.fCeil(d), { fill: col });
    if (!o.top) V.band(g, xa, xb, V.fCeil(d, -0.32), V.fCeil(d), { fill: sh, alpha: 0.55 });
    if (o.dado) V.band(g, xa, xb, V.fTop(d), V.fTop(d, o.dadoH || 0.9), { fill: o.dado });
    V.band(g, xa, xb, V.fTop(d), V.fTop(d, 0.12), { fill: sh });
    if (g.px > 22 && o.planks !== false) { var h = (o.top || 2) , yy; for (yy = 0.36; yy < h; yy += 0.3) V.sheerLine(g, d, xa, xb, yy, { stroke: sh, lw: 'hair', alpha: 0.6 }); }
    if (o.panel && g.px > 9) { var x, c = g.ctx; c.beginPath(); for (x = Math.ceil(xa / o.panel) * o.panel; x < xb; x += o.panel) { c.moveTo(x, V.dy(d, x) + 0.1); c.lineTo(x, V.ceil(d, x) - 0.1); } g.paint({ stroke: sh, lw: 'fine' }); }
  };
  /* one gun port in the far wall (with lid sliver above); `dark` = closed at night */
  V.port = function (g, d, x, dark) {
    var p = V.PORT[d], y = V.dy(d, x) + p.sill, sky = d === 'LGD' ? 0.35 : d === 'MGD' ? 0.5 : 0.68;
    if (dark || V.hamOn) {  /* R4: every port is closed (lid down, dark) at night, wherever it is drawn */ g.rect(x - p.w / 2, y, p.w, p.h, { fill: P.BLACK, stroke: P.INK, lw: 'fine' }); g.line(x - p.w / 2, y + 0.02, x + p.w / 2, y + 0.02, { stroke: '#8d9bb0', lw: 'hair' }); return; }
    g.rect(x - p.w / 2 - 0.07, y - 0.07, p.w + 0.14, p.h + 0.14, { fill: P.OCHRES });
    g.rect(x - p.w / 2, y, p.w, p.h * (1 - sky), P.PORTSEA); g.rect(x - p.w / 2, y + p.h * (1 - sky), p.w, p.h * sky, P.PORTSKY);
    if (g.px > 26) { g.line(x - p.w / 2, y + p.h * (1 - sky), x + p.w / 2, y + p.h * (1 - sky), { stroke: '#e9f3f3', lw: 'hair' }); g.line(x - p.w * 0.3, y + p.h * 0.18, x - p.w * 0.05, y + p.h * 0.18, { stroke: '#cfe6ea', lw: 'hair' }); g.line(x + p.w * 0.1, y + p.h * 0.1, x + p.w * 0.35, y + p.h * 0.1, { stroke: '#cfe6ea', lw: 'hair' }); }
    g.rect(x - p.w / 2, y, p.w, p.h, { stroke: P.INK, lw: 'fine' });
    if (d === 'LGD' || d === 'MGD' || d === 'UGD') g.rect(x - p.w / 2, y + p.h, p.w, 0.09, { fill: P.RED, stroke: P.INK, lw: 'hair' });
  };
  /* far-wall dressing of a gun deck between xa and xb: ports, knees, ringbolts, shot garlands */
  V.ports = function (g, d, xa, xb, dark) {
    var xs = V.PORTS[d], i, x, k = V.DK[V.over(d, (xa + xb) / 2) || 'QD'];
    for (i = 0; i < xs.length; i++) {
      x = xs[i]; if (x < xa - 0.6 || x > xb + 0.6) continue; V.port(g, d, x, dark);
      if (g.px > 16) {
        var fy = V.dy(d, x), p = V.PORT[d];
        g.circle(x - p.w / 2 - 0.3, fy + 0.9, 0.05, { stroke: P.IRON, lw: 'fine' }); g.circle(x + p.w / 2 + 0.3, fy + 0.9, 0.05, { stroke: P.IRON, lw: 'fine' });
        if (g.px > 30) { var j, gx = x + 1.2, pts = []; for (j = 0; j < 7; j++) pts.push(gx + j * 0.15, fy + 0.2); g.rect(gx - 0.1, fy + 0.12, 1.1, 0.05, { fill: P.OAKS, stroke: P.INK, lw: 'hair' }); g.dots(pts, 0.065, P.IRON); }
      }
    }
    /* hanging knees at beam ends, between ports */
    if (g.px > 13 && V.over(d, (xa + xb) / 2)) for (x = Math.ceil((xa - 1.67) / 3.35) * 3.35 + 1.67 + (d === 'MGD' ? 2.2 : d === 'UGD' ? -0.5 : 0); x < xb; x += 3.35) {
      if (x < xa) continue; var cy = V.beamY(d, x);
      g.poly([x - 0.11, cy - 1.15, x + 0.11, cy - 1.15, x + 0.11, cy - 0.34, x + 0.8, cy - 0.16, x + 0.8, cy, x - 0.11, cy], { fill: '#b08d55', stroke: P.OAKS, lw: 'hair' });
      if (g.px > 40) g.dots([x, cy - 1.0, x, cy - 0.6, x + 0.3, cy - 0.12, x + 0.7, cy - 0.08], 0.03, P.IRON);
    }
  };
  /* a gun seen from the breech against the far wall. inK = 0 run out … 1 run in (depth cue 2.13) */
  V.gunRear = function (g, d, x, inK, o) {
    o = o || {}; var G = V.GUN[d], y = V.dy(d, x), col = o.col || P.OCHRE, sh = o.shade || P.OCHRES;
    g.push().translate(x - 0.22 * inK, y - 0.16 * inK); var sc = 1 + 0.07 * inK; if (inK) g.scale(sc, sc);
    if (G.tk * g.px < 7) { g.rect(-G.tk / 2, 0, G.tk, G.ch, col); g.circle(0, G.ax, G.br / 2, P.IRON); g.pop(); return; }
    var hw = G.tk / 2, c = g.ctx;
    if (g.px > 24 && !o.noRope) {   /* breeching: slack bights when out, taut when in */
      var sag = 0.35 * (1 - inK), bx = hw + 0.45;
      g.quad(-bx, 0.9 - y * 0, -hw * 0.9, G.ax - 0.25 - sag, -G.br * 0.3, G.ax - G.br * 0.42, { stroke: P.HEMP, lw: 1.6 }); g.quad(bx, 0.9, hw * 0.9, G.ax - 0.25 - sag, G.br * 0.3, G.ax - G.br * 0.42, { stroke: P.HEMP, lw: 1.6 });
    }
    g.rect(-hw - 0.07, 0, 0.14, G.tr, { fill: P.OAKS, stroke: P.INK, lw: 'fine' }); g.rect(hw - 0.07, 0, 0.14, G.tr, { fill: P.OAKS, stroke: P.INK, lw: 'fine' });   /* rear trucks, edge-on */
    g.rect(-hw + 0.07, G.tr * 0.32, G.tk - 0.14, G.tr * 0.36, { fill: sh, stroke: P.INK, lw: 'hair' });                                                          /* axletree */
    g.poly([-hw + 0.02, G.tr * 0.55, -hw + 0.24, G.tr * 0.55, -hw + 0.24, G.ch, -hw + 0.02, G.ch * 0.8], { fill: col, stroke: P.INK, lw: 'fine' });
    g.poly([hw - 0.02, G.tr * 0.55, hw - 0.24, G.tr * 0.55, hw - 0.24, G.ch, hw - 0.02, G.ch * 0.8], { fill: col, stroke: P.INK, lw: 'fine' });
    g.rect(-hw + 0.24, G.tr * 0.68, G.tk - 0.48, 0.16, { fill: sh, stroke: P.INK, lw: 'hair' });                                                                  /* bed + quoin */
    if (g.px > 34) g.poly([-0.12, G.tr * 0.68 + 0.16, 0.12, G.tr * 0.68 + 0.16, 0.08, G.ax - G.br * 0.48, -0.08, G.ax - G.br * 0.48], { fill: P.OAK, stroke: P.INK, lw: 'hair' });
    g.circle(0, G.ax, G.br / 2, { fill: P.IRON, stroke: P.INK, lw: 'obj' });
    if (g.px > 18) { g.circle(0, G.ax, G.br * 0.36, { stroke: P.IRONL, lw: 'hair' }); g.circle(0, G.ax - G.br * 0.02, G.br * 0.14, { fill: P.IRON, stroke: P.IRONL, lw: 'fine' }); g.arc(-G.br * 0.05, G.ax + G.br * 0.05, G.br * 0.42, 1.9, 2.9, { stroke: P.IRONL, lw: 'fine' }); }
    if (g.px > 44) { g.rect(-0.05, G.ax + G.br * 0.42, 0.1, 0.08, { fill: '#8a7a50', stroke: P.INK, lw: 'hair' }); c.beginPath(); for (var k = 0; k < 3; k++) { c.moveTo(-hw + 0.02, G.ch * (0.8 - k * 0.12)); c.lineTo(-hw + 0.24, G.ch * (0.86 - k * 0.1)); c.moveTo(hw - 0.02, G.ch * (0.8 - k * 0.12)); c.lineTo(hw - 0.24, G.ch * (0.86 - k * 0.1)); } g.paint({ stroke: sh, lw: 'hair' }); }
    g.pop();
  };
  /* a hanging mess table seen end-on (4.11): board 0.7 wide at 0.75, two ropes up to the beams, chests either side */
  V.messTable = function (g, d, x, up) {
    var y = V.dy(d, x), by = V.beamY(d, x);
    if (up) { g.rect(x - 0.35, by - 0.12, 0.7, 0.05, { fill: P.OAK, stroke: P.INK, lw: 'hair' }); return; }
    if (g.px > 9) { g.line(x - 0.3, y + 0.75, x - 0.22, by, { stroke: P.HEMP, lw: 'fine' }); g.line(x + 0.3, y + 0.75, x + 0.22, by, { stroke: P.HEMP, lw: 'fine' }); }
    g.rect(x - 0.36, y + 0.71, 0.72, 0.05, { fill: P.DECKS, stroke: P.INK, lw: 'fine' });
    g.rect(x - 1.02, y, 0.42, 0.4, { fill: P.OAK, stroke: P.INK, lw: 'fine' }); g.rect(x + 0.6, y, 0.42, 0.4, { fill: P.OAK, stroke: P.INK, lw: 'fine' });
    if (g.px > 34) { g.rect(x - 0.2, y + 0.76, 0.22, 0.12, { fill: P.OAKS, stroke: P.INK, lw: 'hair' }); g.rect(x + 0.08, y + 0.76, 0.1, 0.09, { fill: '#c9b98a', stroke: P.INK, lw: 'hair' }); g.rect(x - 0.3, y + 0.76, 0.12, 0.02, { fill: '#b79a6a' }); g.line(x - 1.02, y + 0.28, x - 0.6, y + 0.28, { stroke: P.OAKS, lw: 'hair' }); g.line(x + 0.6, y + 0.28, x + 1.02, y + 0.28, { stroke: P.OAKS, lw: 'hair' }); }
  };
  /* companion ladder between two decks, drawn as a stair flight with rope rail */
  V.ladder = function (g, x0, y0, x1, y1) {
    K.stairs(g, x0, y0, x1, y1, { color: P.OAK, thick: 0.1, steps: Math.round(Math.abs(y1 - y0) / 0.23) });
    if (g.px > 14) g.line(x0, y0 + 0.9, x1, y1 + 0.9, { stroke: P.HEMP, lw: 'fine' });
  };
  /* a horn lantern hanging from the deckhead */
  /* R3: horn lantern drawn flat (no glow discs): bail, conical cap, horn panes, base; `warm` adds one flat warm band
     below it (deep orlop and hold only) */
  V.horn = function (g, x, y, o) {
    o = o || {}; var s = o.size || 1, w = 0.15 * s, h = 0.24 * s, INK = P.INK;
    if (g.px * h < 4) { g.rect(x - w / 2, y - h, w, h, '#e9c66a'); return; }
    g.line(x, y, x, y + (o.drop || 0.14), { stroke: P.IRON, lw: 'hair' });
    g.poly([x - w * 0.55, y - h * 0.18, x + w * 0.55, y - h * 0.18, x + w * 0.15, y + 0.01, x - w * 0.15, y + 0.01], { fill: P.IRON, stroke: INK, lw: 'hair' });
    g.rect(x - w / 2, y - h * 0.9, w, h * 0.72, { fill: o.off ? '#a89a74' : '#f0d387', stroke: INK, lw: 'hair' });
    if (g.px > 26) { if (!o.off) g.rect(x - w * 0.18, y - h * 0.72, w * 0.36, h * 0.4, '#ffe9a8'); g.line(x, y - h * 0.9, x, y - h * 0.18, { stroke: '#8a6a3a', lw: 'hair' }); g.line(x - w / 2, y - h * 0.55, x + w / 2, y - h * 0.55, { stroke: '#b8944a', lw: 'hair' }); }
    g.rect(x - w * 0.6, y - h, w * 1.2, h * 0.1, { fill: P.IRON, stroke: INK, lw: 'hair' });
  };
  /* R3: flat smoke puff (house style): 3-4 opaque lobes in one tone, one shadow tone low on the lee side, an ink rim.
     k = seed for the lobe layout, tone = base colour */
  V.puff = function (g, x, y, r, k, tone, shade) {
    if (r * g.px < 1.5) return; tone = tone || '#e6e3dc'; shade = shade || '#c4c0b7'; k = k || 0;
    var L = [[0, 0, 1], [0.72, -0.18, 0.72], [-0.66, -0.2, 0.66], [0.2 + 0.2 * Math.sin(k), 0.55, 0.62]], i, c = g.ctx;
    if (r * g.px > 4) { c.beginPath(); for (i = 0; i < 4; i++) { c.moveTo(x + L[i][0] * r + L[i][2] * r, y + L[i][1] * r); c.arc(x + L[i][0] * r, y + L[i][1] * r, L[i][2] * r, 0, Math.PI * 2); } g.paint({ stroke: P.INK, lw: 'fine', alpha: 0.55 }); }
    c.beginPath(); for (i = 0; i < 4; i++) { c.moveTo(x + L[i][0] * r + L[i][2] * r, y + L[i][1] * r); c.arc(x + L[i][0] * r, y + L[i][1] * r, L[i][2] * r, 0, Math.PI * 2); } g.paint({ fill: tone });
    if (r * g.px > 5) { c.beginPath(); c.moveTo(x - 0.7 * r, y - 0.45 * r); c.quadraticCurveTo(x + 0.2 * r, y - 0.62 * r, x + 1.15 * r, y - 0.3 * r); c.quadraticCurveTo(x + 0.3 * r, y - 0.98 * r, x - 0.7 * r, y - 0.45 * r); g.paint({ fill: shade }); }
  };
  /* R4: a ditty/mess bag hung on a hook at the beam: small (0.12 x 0.22 m), dull canvas, a clear lanyard, snapped to the
     space between two guns and tucked up against the beam so it never floats behind a head as a pale oval */
  V.bag = function (g, d, x, j) {
    if (g.px < 40) return; var ps = V.PORTS[d] || [], i, best = x, bd = 9;
    for (i = 1; i < ps.length; i++) { var a = Math.min(ps[i - 1], ps[i]), b = Math.max(ps[i - 1], ps[i]); if (x >= a - 0.6 && x <= b + 0.6) { var m = (a + b) / 2 + ((j % 2) ? 0.18 : -0.18); if (Math.abs(m - x) < bd) { bd = Math.abs(m - x); best = m; } } }
    x = best; var by = V.beamY(d, x), cy = by - 0.1;
    g.line(x, cy + 0.1, x, by + 0.03, { stroke: P.HEMP, lw: 'fine' });
    g.ellipse(x, cy, 0.06, 0.11, { fill: ['#a8986e', '#8c7a56', '#77705e'][j % 3], stroke: P.INK, lw: 'hair' });
    g.line(x - 0.045, cy + 0.07, x + 0.045, cy + 0.07, { stroke: '#5b4a33', lw: 'hair' });
  };
  V.lantern = function (g, d, x, o) { o = o || {}; var y = V.beamY(d, x) - 0.14;
    if (o.warm || d === 'ORL' || d === 'AFT' || d === 'HOLD') { var fy = d === 'HOLD' ? y - 2.0 : V.dy(d, x); g.poly([x - 0.25, y - 0.2, x + 0.25, y - 0.2, x + 1.1, fy, x - 1.1, fy], { fill: '#f2d68e', alpha: 0.13 }); }
    V.horn(g, x, y, o); };
  /* tier(s) of casks seen side-on lying fore-and-aft is wrong for a profile: casks stowed fore-and-aft show their SIDES (bilge), so draw side views */
  V.cask = function (g, x, y, len, dia, o) {
    o = o || {}; var col = o.color || '#9a7448', b = dia * 0.1;
    if (len * g.px < 5) { g.rect(x, y, len, dia, col); return; }
    g.path(function (c) { c.moveTo(x, y + b); c.quadraticCurveTo(x + len / 2, y - b, x + len, y + b); c.lineTo(x + len, y + dia - b); c.quadraticCurveTo(x + len / 2, y + dia + b, x, y + dia - b); c.closePath(); }, { fill: col, stroke: P.INK, lw: 'fine' });
    if (len * g.px > 14) { var hp = o.hoop || P.IRON, c = g.ctx; c.beginPath(); [0.06, 0.2, 0.8, 0.94].forEach(function (u) { c.moveTo(x + len * u, y + b * (1 - Math.sin(u * Math.PI)) * 1.0); c.lineTo(x + len * u, y + dia - b * (1 - Math.sin(u * Math.PI))); }); g.paint({ stroke: hp, lwWorld: len * 0.035, minLw: 0.6, cap: 'butt' }); g.shade(x + len * 0.06, y + b * 0.5, len * 0.88, dia * 0.28, 0.14); }
    if (o.bung !== false && len * g.px > 40) g.rect(x + len * 0.48, y + dia - 0.01, len * 0.05, 0.04, { fill: P.OAKS, stroke: P.INK, lw: 'hair' });
  };
  /* stacked casks in tiers ("bilge and cuntline") from x0 to x1 standing on yBase */
  V.caskTiers = function (g, x0, x1, yBase, len, dia, tiers, o) {
    var t, x, n = 0; o = o || {};
    for (t = 0; t < tiers; t++) { var off = (t % 2) * len * 0.5, yy = yBase + t * dia * 0.87; for (x = x0 + off; x + len <= x1 + 0.01 - (t % 2 ? 0 : 0); x += len + 0.04) { if (o.skip && o.skip(x, t)) continue; V.cask(g, x, yy, len, dia, { color: XS.col.shade(o.color || '#9a7448', (XS.hash(n++, 7 + (o.seed || 0)) - 0.5) * 0.22), hoop: o.hoop }); } }
  };
  /* coil of rope hung on a pin / lying on deck */
  /* ---- livestock at true size (R3): pig 1.1 x 0.6 m, goat 1.0 x 0.75 m, sheep, hen. Registered as a kit critter
     (XS.kit.victoryBeast) so the animals stay clickable people: S.person({critter:'victoryBeast', critterOpts:{kind}}) ---- */
  V.beast = function (g, x, y, o) {
    o = o || {}; var kind = o.kind || 'pig', d = o.facing || 1, INK = P.INK, ph = (o.phase || 0) + (o.seed || 0), tt = g.t || 0;
    var col = o.color || (kind === 'pig' ? '#e7b2a4' : kind === 'goat' ? '#e6dfcc' : kind === 'sheep' ? '#e9e4d4' : '#d9c39a'), sh = XS.col.shade(col, -0.18);
    g.push().translate(x, y); if (d < 0) g.scale(-1, 1);
    var nod = Math.sin(tt * 1.3 + ph * 5) * 0.03;
    if (kind === 'cat') {
      var cc = o.color || '#4a4a52', cs = XS.col.shade(cc, -0.2);
      if (g.px < 14) { g.ellipse(0, 0.1, 0.2, 0.1, cc); g.pop(); return; }
      if (o.curled) { g.ellipse(0, 0.1, 0.24, 0.11, { fill: cc, stroke: INK, lw: 'hair' }); g.path(function (c) { c.moveTo(-0.22, 0.06); c.quadraticCurveTo(-0.1, -0.03, 0.18, 0.02); }, { stroke: cs, lwWorld: 0.05, minLw: 1, cap: 'round' }); g.circle(0.18, 0.12, 0.08, { fill: cc, stroke: INK, lw: 'hair' }); g.poly([0.13, 0.17, 0.15, 0.25, 0.19, 0.18], { fill: cc, stroke: INK, lw: 'hair' }); g.poly([0.2, 0.18, 0.24, 0.25, 0.25, 0.15], { fill: cc, stroke: INK, lw: 'hair' }); g.line(0.17, 0.11, 0.22, 0.11, { stroke: INK, lw: 'hair' }); g.pop(); return; }
      var sw = o.moving ? Math.sin((o.phase || 0) * Math.PI * 6) * 0.05 : 0;
      [[-0.16, -sw], [-0.1, sw], [0.12, sw], [0.18, -sw]].forEach(function (l, j) { g.line(l[0], 0.13, l[0] + l[1], 0, { stroke: j % 2 ? cc : cs, lwWorld: 0.035, minLw: 1, cap: 'round' }); });
      g.path(function (c) { c.moveTo(-0.22, 0.2); c.quadraticCurveTo(-0.34, 0.24, -0.33, 0.42); }, { stroke: cc, lwWorld: 0.04, minLw: 1, cap: 'round' });
      g.ellipse(0, 0.18, 0.23, 0.075, { fill: cc, stroke: INK, lw: 'hair' });
      g.circle(0.24, 0.24, 0.065, { fill: cc, stroke: INK, lw: 'hair' }); g.poly([0.2, 0.28, 0.21, 0.35, 0.25, 0.29], { fill: cc, stroke: INK, lw: 'hair' }); g.poly([0.26, 0.29, 0.29, 0.35, 0.3, 0.26], { fill: cc, stroke: INK, lw: 'hair' });
      if (g.px > 30) { g.circle(0.27, 0.25, 0.012, '#c9b03a'); g.line(0.3, 0.23, 0.36, 0.24, { stroke: INK, lw: 'hair' }); }
      g.pop(); return;
    }
    if (kind === 'hen') {
      if (g.px < 12) { g.circle(0, 0.14, 0.12, col); g.pop(); return; }
      g.line(-0.03, 0, -0.02, 0.1, { stroke: '#c98a2a', lw: 'fine' }); g.line(0.04, 0, 0.03, 0.1, { stroke: '#c98a2a', lw: 'fine' });
      g.path(function (c) { c.moveTo(-0.2, 0.3); c.quadraticCurveTo(-0.22, 0.08, 0.02, 0.08); c.quadraticCurveTo(0.17, 0.1, 0.16, 0.24); c.lineTo(0.12, 0.3); c.closePath(); }, { fill: col, stroke: INK, lw: 'hair' });
      g.circle(0.15, 0.32 + nod, 0.055, { fill: col, stroke: INK, lw: 'hair' }); g.poly([0.2, 0.33 + nod, 0.25, 0.32 + nod, 0.2, 0.3 + nod], '#c98a2a'); g.poly([0.12, 0.37 + nod, 0.15, 0.4 + nod, 0.18, 0.37 + nod], '#b5322c');
      g.pop(); return;
    }
    var L = kind === 'pig' ? { bl: 1.05, bh: 0.42, leg: 0.17, legW: 0.07 } : kind === 'goat' ? { bl: 0.78, bh: 0.32, leg: 0.42, legW: 0.045 } : { bl: 0.85, bh: 0.42, leg: 0.3, legW: 0.05 };
    var bx = -L.bl / 2, by = L.leg;
    if (g.px * L.bl < 8) { g.rrect(bx, by * 0.6, L.bl, L.bh, L.bh * 0.4, col); g.pop(); return; }
    var c = g.ctx, i;
    /* legs (far pair darker) */
    [[bx + 0.16, 1], [bx + 0.24, 0], [-bx - 0.18, 1], [-bx - 0.1, 0]].forEach(function (l) { g.rect(l[0] - L.legW / 2, 0, L.legW, by + 0.06, { fill: l[1] ? sh : col, stroke: INK, lw: 'hair' }); if (kind !== 'pig') g.rect(l[0] - L.legW / 2, 0, L.legW, 0.05, INK); });
    if (kind === 'pig') {
      /* barrel body, curly tail, snout */
      g.path(function (c) { c.moveTo(bx + 0.1, by); c.quadraticCurveTo(bx - 0.06, by + L.bh * 0.5, bx + 0.12, by + L.bh); c.quadraticCurveTo(0, by + L.bh * 1.12, -bx - 0.16, by + L.bh * 0.92); c.quadraticCurveTo(-bx + 0.04, by + L.bh * 0.5, -bx - 0.12, by - 0.02); c.closePath(); }, { fill: col, stroke: INK, lw: 'fine' });
      g.path(function (c) { c.moveTo(bx + 0.2, by + 0.04); c.quadraticCurveTo(0, by - 0.04, -bx - 0.2, by + 0.02); c.lineTo(-bx - 0.25, by + 0.12); c.quadraticCurveTo(0, by + 0.06, bx + 0.22, by + 0.12); c.closePath(); }, sh);
      var hx = -bx - 0.06, hy = by + L.bh * 0.55 + nod;
      g.poly([hx - 0.12, hy + 0.17, hx + 0.16, hy + 0.06, hx + 0.2, hy - 0.08, hx + 0.02, hy - 0.16, hx - 0.14, hy - 0.08], { fill: col, stroke: INK, lw: 'fine' });
      g.rrect(hx + 0.17, hy - 0.1, 0.06, 0.14, 0.02, { fill: '#d89585', stroke: INK, lw: 'hair' });
      g.poly([hx - 0.06, hy + 0.12, hx + 0.06, hy + 0.2, hx + 0.04, hy + 0.06], { fill: sh, stroke: INK, lw: 'hair' });
      if (g.px > 20) { g.circle(hx + 0.06, hy + 0.04, 0.016, INK); c.beginPath(); c.moveTo(bx + 0.04, by + L.bh * 0.75); c.bezierCurveTo(bx - 0.12, by + L.bh * 0.9, bx - 0.12, by + L.bh * 0.55, bx - 0.04, by + L.bh * 0.65); c.bezierCurveTo(bx + 0.02, by + L.bh * 0.72, bx - 0.08, by + L.bh * 0.85, bx - 0.1, by + L.bh * 0.7); g.paint({ stroke: '#c98a7a', lw: 'fine' }); }
      if (o.spots && g.px > 14) { g.ellipse(-0.1, by + L.bh * 0.6, 0.14, 0.09, '#6a4a3c'); g.ellipse(0.25, by + L.bh * 0.35, 0.09, 0.07, '#6a4a3c'); }
    } else {
      /* goat: lean body, upright neck, horns + beard; sheep: woolly lumps, dark face */
      if (kind === 'sheep') { g.rrect(bx, by, L.bl, L.bh, L.bh * 0.45, { fill: col, stroke: INK, lw: 'fine' }); if (g.px > 16) for (i = 0; i < 7; i++) g.circle(bx + 0.1 + i * 0.11, by + L.bh - 0.03 + (i % 2) * 0.03, 0.07, { fill: col, stroke: INK, lw: 'hair' }); }
      else { g.path(function (c) { c.moveTo(bx + 0.02, by + 0.04); c.quadraticCurveTo(bx - 0.04, by + L.bh, bx + 0.12, by + L.bh); c.lineTo(-bx - 0.08, by + L.bh * 1.02); c.quadraticCurveTo(-bx + 0.03, by + L.bh * 0.5, -bx - 0.06, by); c.quadraticCurveTo(0, by - 0.06, bx + 0.02, by + 0.04); c.closePath(); }, { fill: col, stroke: INK, lw: 'fine' });
        g.poly([bx + 0.04, by + L.bh * 0.9, bx - 0.04, by + L.bh * 1.15, bx + 0.08, by + L.bh * 1.0], { fill: col, stroke: INK, lw: 'hair' }); }
      var nx = -bx - 0.1, ny = by + L.bh * 0.7, hx2 = nx + 0.14, hy2 = ny + (kind === 'goat' ? 0.3 : 0.12) + nod, face = kind === 'sheep' ? '#3a3330' : col;
      g.poly([nx - 0.08, ny - 0.12, nx + 0.08, ny + 0.02, hx2 + 0.05, hy2, hx2 - 0.07, hy2 + 0.05], { fill: kind === 'sheep' ? col : col, stroke: INK, lw: 'fine' });
      g.poly([hx2 - 0.07, hy2 + 0.07, hx2 + 0.08, hy2 + 0.03, hx2 + 0.2, hy2 - 0.1, hx2 + 0.15, hy2 - 0.15, hx2 - 0.04, hy2 - 0.06], { fill: face, stroke: INK, lw: 'fine' });
      g.poly([hx2 - 0.05, hy2 + 0.04, hx2 - 0.16, hy2 + 0.0, hx2 - 0.05, hy2 - 0.02], { fill: face, stroke: INK, lw: 'hair' });
      if (kind === 'goat') { c.beginPath(); c.moveTo(hx2 - 0.02, hy2 + 0.06); c.quadraticCurveTo(hx2 - 0.06, hy2 + 0.22, hx2 - 0.2, hy2 + 0.18); g.paint({ stroke: '#8a7a5a', lw: 2 }); g.poly([hx2 + 0.12, hy2 - 0.13, hx2 + 0.1, hy2 - 0.26, hx2 + 0.16, hy2 - 0.15], { fill: '#a89c80', stroke: INK, lw: 'hair' }); }
      if (g.px > 20) g.circle(hx2 + 0.05, hy2 - 0.03, 0.015, INK);
    }
    g.pop();
  };
  XS.kit.victoryBeast = function (g, x, y, o) { V.beast(g, x, y, o); };
  V.coil = function (g, x, y, r, col) { g.ellipse(x, y + r * 0.35, r, r * 0.35, { fill: col || P.HEMP, stroke: P.INK, lw: 'hair' }); if (r * g.px > 5) g.ellipse(x, y + r * 0.42, r * 0.55, r * 0.18, { stroke: P.INK, lw: 'hair' }); };
  V.hangCoil = function (g, x, y, r, col) { g.ellipse(x, y - r * 1.3, r * 0.55, r * 1.3, { stroke: col || P.HEMP, lw: Math.max(1, r * 0.5 * g.px) }); if (r * g.px > 4) g.ellipse(x, y - r * 1.3, r * 0.55, r * 1.3, { stroke: P.INK, lw: 'hair' }); };
  /* hammock netting "sausage" along a rail: lumpy canvas-covered trough */
  V.netting = function (g, x0, x1, fy, h) {
    var pts = [], x, i = 0; for (x = x0; x <= x1 + 0.01; x += 0.55) pts.push(x, fy(x));
    for (x = x1; x >= x0 - 0.01; x -= 0.275) { pts.push(x, fy(x) + h * (0.82 + 0.18 * ((i++) % 2))); }
    g.poly(pts, { fill: '#e2ddd0', stroke: P.INK, lw: 'fine' });
    if (g.px > 14) { var c = g.ctx; c.beginPath(); for (x = x0 + 0.275; x < x1; x += 0.275) { c.moveTo(x, fy(x) + 0.04); c.lineTo(x, fy(x) + h * 0.8); } g.paint({ stroke: '#b8b3a6', lw: 'hair' }); }
    if (g.px > 8) { var c2 = g.ctx; c2.beginPath(); for (x = x0; x <= x1 + 0.01; x += 1.1) { c2.moveTo(x, fy(x) - 0.25); c2.lineTo(x, fy(x) + h * 0.5); } g.paint({ stroke: P.IRON, lw: 'fine' }); }
  };
  /* small distant ship silhouette on the horizon: len = hull length on screen in metres */
  V.farShip = function (g, x, y, len, decks, tone) {
    var h = len * 0.16, i, mx, c = g.ctx; tone = tone || '#8fa9b8';
    g.poly([x, y, x - len * 0.02, y + h, x + len * 0.92, y + h * 0.8, x + len * 1.06, y + h * 1.25, x + len, y + h * 0.3, x + len * 0.94, y], { fill: XS.col.shade(tone, -0.25) });
    if (decks > 1) g.line(x, y + h * 0.5, x + len * 0.98, y + h * 0.45, { stroke: '#d9c98a', lw: 1, alpha: 0.7 });
    for (i = 0; i < 3; i++) { mx = x + len * [0.16, 0.48, 0.8][i]; var mh = len * [0.62, 0.86, 0.78][i]; g.line(mx, y + h, mx, y + h + mh, { stroke: XS.col.shade(tone, -0.3), lw: 1 }); var w0 = len * 0.26, j; for (j = 0; j < (i === 0 ? 2 : 3); j++) { var y0 = y + h + mh * (0.22 + j * 0.25), hh = mh * 0.23, w1 = w0 * (1 - j * 0.24); c.beginPath(); c.moveTo(mx - w1 * 0.5, y0); c.lineTo(mx + w1 * 0.62, y0); c.lineTo(mx + w1 * 0.5, y0 + hh); c.lineTo(mx - w1 * 0.4, y0 + hh); c.closePath(); g.paint({ fill: '#e4e3d6', alpha: 0.9 }); } }
    g.poly([x + len * 1.0, y + h * 1.1, x + len * 1.34, y + h * 1.9, x + len * 0.82, y + h + len * 0.6], { fill: '#e4e3d6', alpha: 0.85 });
  };

  /* ---------------- people helpers ---------------- */
  var seedN = 100; V.seed = function () { return ++seedN; };
  V.C = {
    sailor: function (o) { var r = XS.rand(V.seed()), base = { barefoot: true, shoes: 'none', build: 0.9 + r() * 0.07, hat: r.pick(['none', 'none', 'none', 'straw', 'bandana', 'cap', 'flatcap']), hatColor: r.pick(['#20222c', '#8c3a2c', '#6a4a30', '#2f4368', '#c9b77a']), top: r.pick(['#e9e2d0', '#e9e2d0', '#2f4368', '#2f4368', '#d9cdb8', '#b9523f', '#9fb2c4']), bottom: r.pick(['#e9e2d0', '#e4dcc6', '#d9cdb8', '#3a4a6a', '#cfc6a8']), stripe: r.chance(0.25) ? '#3f5f8f' : null, hairStyle: r.pick(['queue', 'queue', 'short']), sleeves: r.chance(0.45) ? 'short' : 'long', legs: 'long' }; return XS.costume.georgianSailor(seedN, Object.assign(base, o)); },
    old: function (o) { return V.C.sailor(Object.assign({ hair: '#a8a49b', hairStyle: 'short', hat: 'flatcap', hatColor: '#20222c', top: '#2f4368' }, o)); },
    lands: function (o) { var r = XS.rand(V.seed()); return V.C.sailor(Object.assign({ top: r.pick(['#7a6a55', '#6f6f66', '#8a7a62']), bottom: r.pick(['#8a7f6a', '#6b6658']), hairStyle: 'short' }, o)); },
    boy: function (o) { return XS.costume.powderMonkey(V.seed(), Object.assign({ build: 0.72 + XS.hash(seedN, 3) * 0.1 }, o)); },
    petty: function (o) { return V.C.sailor(Object.assign({ top: '#2f4368', buttons: true, hat: 'tophat', hatColor: '#20222c', bottom: '#e9e2d0', sleeves: 'long' }, o)); },
    marine: function (o) { return XS.costume.marine(V.seed(), Object.assign({ top: P.MRED, build: 0.96, prop: undefined }, o)); },
    marineOff: function (o) { return XS.costume.marine(V.seed(), Object.assign({ top: '#f1ece0', crossbelts: null, hat: 'none', prop: undefined, build: 0.96 }, o)); },
    lieut: function (o) { return XS.costume.georgianOfficer(V.seed(), Object.assign({ garmentColor: P.NAVY, top: P.NAVY, epaulettes: false, build: 0.97 }, o)); },
    warrant: function (o) { return XS.costume.georgianOfficer(V.seed(), Object.assign({ garmentColor: '#27375f', top: '#27375f', epaulettes: false, trim: null, cuffs: '#27375f', collar: '#27375f', hat: 'tophat', build: 0.97 }, o)); },
    mid: function (o) { return XS.costume.midshipman(V.seed(), o); },
    steward: function (o) { return XS.costume.steward(V.seed(), Object.assign({ garment: 'apron', garmentColor: '#efe9da', top: '#c9b98a', stripe: '#8a5a3a', bottom: '#e9e2d0', build: 0.94 }, o)); },
    idler: function (o) { return V.C.sailor(Object.assign({ garment: 'apron', garmentColor: '#8a6f4e', hat: 'none' }, o)); },
    cook: function (o) { return V.C.sailor(Object.assign({ garment: 'apron', garmentColor: '#cfc9b8', hat: 'cap', hatColor: '#cfc9b8', top: '#e4dcc6' }, o)); }
  };

  /* ============================================================================================ */
  XS.registerScene({
    id: 'victory', title: 'HMS Victory', subtitle: '104-gun first rate on blockade off Cádiz, October 1805',
    bounds: { x0: -40, y0: -38, x1: 115, y1: 72 }, home: { x0: -13, y0: -10, x1: 88, y1: 65 }, nameSet: 'british1805', maxPx: 170,
    parts: ['rig.js', 'rig-detail.js', 'z-weather.js', 'z-ugd.js', 'z-mgd.js', 'z-lgd.js', 'z-below.js', 'mech.js', 'figb.js', 'stories.js', 'actions.js', 'z-guns.js', 'stories2.js', 'z-stern.js', 'labels.js', 'lod.js'],

    background: function (g, view, t, S) {
      var n = S.state.night, sq = S.state.squall, mix = XS.col.mix;
      var top = mix('#5f93c4', '#0f1a2e', n), bot = mix(mix('#cfe0e6', '#e8a868', Math.sin(Math.min(1, n) * Math.PI) * 0.8), '#26364d', n);
      /* R4: local sky bands that overlap by ~1.5 px (K.sky's 0.02 m overlap leaves hairline seams at wide zoom) */
      (function () { var x = view.x0 - 1, w = view.x1 - view.x0 + 2, nb = 7, ov = 1.5 / g.px, i;
        g.rect(x, 72, w, Math.max(0, view.y1 - 72) + 1, top); if (view.y0 < 0) g.rect(x, view.y0 - 1, w, -view.y0 + 1 + ov, bot);
        for (i = 0; i < nb; i++) { var ya = 72 * i / nb, yb = 72 * (i + 1) / nb; if (yb < view.y0 || ya > view.y1) continue; g.rect(x, ya - (i ? 0 : 0), w, yb - ya + ov, mix(bot, top, (i + 0.5) / nb)); } })();
      if (n > 0.3) { g.alpha(n); K.stars(g, view, { n: 60, cell: 160 });
        /* the moon as a crescent path (no dark "bite" disc that shows against a cloud) */
        (function () { var pts = [], k, a, X = -22, Y = 60, R = 2.2, x2 = -21.0, y2 = 60.35, R2 = 1.95;
          for (k = 0; k <= 48; k++) { a = Math.PI * 0.3 + Math.PI * 1.4 * k / 48; var px = X + R * Math.cos(a), py = Y + R * Math.sin(a); if (Math.hypot(px - x2, py - y2) >= R2) pts.push(px, py); }
          for (k = 48; k >= 0; k--) { a = Math.PI * 0.3 + Math.PI * 1.4 * k / 48; var qx = x2 + R2 * Math.cos(a), qy = y2 + R2 * Math.sin(a); if (Math.hypot(qx - X, qy - Y) <= R) pts.push(qx, qy); }
          g.poly(pts, '#e9e6d2'); })();
        g.alpha(1); }
      if (sq > 0.01) { g.rect(view.x0 - 1, 48 - 6 * sq, (view.x1 - view.x0 + 2), 30, { fill: '#6d7f8f', alpha: 0.75 * sq }); }
      var cc = mix('#f4f0e2', '#33405c', n), i;
      for (i = 0; i < 7; i++) K.cloud(g, -90 + XS.loop(t * 1.5 + i * 37, 260) * 260, 36 + (i * 37 % 23), 22 + (i * 53 % 21), { color: cc, seed: i + 3 });
    },

    tour: [
      { x: 35, y: 18.6, w: 170, title: 'A first-rate under sail', text: 'HMS Victory, 104 guns, off Cádiz in October 1805: 69 m of oak hull under a rig that rises 62.5 m above the sea, home to 821 people.' },
      { x: 14, y: 8.6, w: 26, title: 'Quarterdeck and wheel', text: 'The command centre. The officer of the watch, the helmsmen at the double wheel, and Nelson and Hardy pacing the weather side.' },
      { x: 3, y: 6.6, w: 20, title: "The admiral's quarters", text: "Nelson's day cabin, dining cabin and cot on the upper gun deck; Hardy above him, the wardroom below. All of it can be cleared away in minutes." },
      { x: 45, y: 4.0, w: 16, title: 'The galley', text: 'One iron stove feeds more than 800: salt meat and pease in the coppers for the hands, a roast on the spit for the admiral.' },
      { x: 33, y: 1.7, w: 24, title: 'The lower gun deck', text: 'Home to most of the crew, who eat at tables between the 32-pounders and sleep in hammocks slung above them, 14 inches apiece.' },
      { x: 25, y: -23.5, w: 24, title: 'Exercise at the great guns', text: 'The midship section shows the drill that won battles: sponge, load, ram, run out, prime, point, fire, about once every 90 seconds.' },
      { x: 20, y: 1.8, w: 16, title: 'Capstan and pumps', text: 'Muscle power: the main capstan for the anchors, and chain pumps lifting the bilge from the well 7 m below.' },
      { x: 10, y: -0.6, w: 16, title: 'The cockpit', text: "Below the waterline, lit by lanterns: the midshipmen's berth, the surgeon's dispensary, and the place where Nelson died." },
      { x: 34, y: -3.0, w: 22, title: 'Hold and cable tier', text: 'Iron and shingle ballast, tiers of water casks, six months of provisions, and the great cables coiled on the orlop above.' },
      { x: 46, y: -3.0, w: 14, title: 'The grand magazine', text: 'Thirty-five tons of powder behind copper walls, lit only through glass from the light room.' },
      { x: 58, y: 6.5, w: 18, title: 'Head of the ship', text: "The figurehead, the bowsprit and the crew's draughty lavatories over the bow wave." }
    ],

    build: function (S) {
      V.S = S; var dy = V.dy, INK = P.INK;
      S.state = { night: 0, squall: 0, helm: 0, cap: 0, capSpd: 0, pump: 0, pumpSpd: 0, well: -5.3, anchor: 0, seaSpd: 2.6, seaX: 0, quarters: 0, dinner: 0, guns: 0 };
      S.onUpdate(function (t, dt) { var st = S.state; st.seaX += st.seaSpd * dt; });

      /* person at deck d, position x (feet on the plank) */
      V.at = function (d, x, off) { return [x, dy(d, x) + (off || 0)]; };
      V.p = function (d, x, pose, costume, o) { o = o || {}; o.at = [x, dy(d, x) + (o.dy || 0)]; o.pose = pose; o.costume = costume; if (o.facing == null) o.facing = XS.hash(x * 7.3, 5) > 0.5 ? 1 : -1; return S.person(o); };
      /* route along a deck following the sheer */
      V.path = function (d, x0, x1) { var pts = [[x0, dy(d, x0)]], k, dir = x1 > x0 ? 1 : -1, a = Math.min(x0, x1), b = Math.max(x0, x1), ks = []; for (k = Math.ceil(a / 5) * 5; k < b; k += 5) if (k > a + 0.3 && k < b - 0.3) ks.push(k); if (dir < 0) ks.reverse(); ks.forEach(function (kk) { pts.push([kk, dy(d, kk)]); }); pts.push([x1, dy(d, x1)]); return pts; };
      /* join route pieces: R('LGD',3,14, 'L', [15.1,'LGD'],[13.5,'MGD'], ...) kept simple: V.route([[d,x],[d,x],…]) walks along decks, changing deck = straight leg */
      V.route = function (wp) { var pts = [], i; for (i = 0; i < wp.length; i++) { var w = wp[i], pv = wp[i - 1]; if (pv && pv[0] === w[0] && typeof w[0] === 'string') { var seg = V.path(w[0], pv[1], w[1]); seg.shift(); pts = pts.concat(seg); } else pts.push(typeof w[0] === 'string' ? [w[1], dy(w[0], w[1])] : w); } return pts; };

      /* ======================= SEA (UNDER band) ======================= */
      V.seaY = function (x, t) { return 0.5 * Math.sin((x - 7.1 * t) / 60 * TAU) + 0.1 * Math.sin((x + S.state.seaX) / 6 * TAU) ; };
      S.under({ name: 'sea', z: 0, bbox: false }, function (g, t) {
        var v = g.view, c = g.ctx, x, x0 = v.x0 - 1, x1 = v.x1 + 1, st = Math.max(0.8, (x1 - x0) / 110), n = S.state.night, mix = XS.col.mix;
        if (v.y0 > 2) return;
        c.beginPath(); c.moveTo(x0, -3.2); for (x = x0; x <= x1 + st; x += st) c.lineTo(x, V.seaY(x, t)); c.lineTo(x1 + st, -3.2); c.closePath(); g.paint({ fill: mix(P.SEA1, '#102a3c', n * 0.8) });
        g.rect(x0, -12, x1 - x0 + st, 8.9, mix(P.SEA2, '#0c2233', n * 0.8)); g.rect(x0, Math.min(-39, v.y0 - 1), x1 - x0 + st, -12.05 - Math.min(-39, v.y0 - 1), mix(P.SEA3, '#081a28', n * 0.8));
        c.beginPath(); for (x = x0; x <= x1 + st; x += st) c[x === x0 ? 'moveTo' : 'lineTo'](x, V.seaY(x, t)); g.paint({ stroke: P.FOAM, lw: 1.3, alpha: 0.9 });
        if (g.px > 5) {   /* wavelets and foam flecks streaming left with the ship's way; light shafts */
          var k0 = Math.floor((x0 + S.state.seaX) / 4), k1 = Math.ceil((x1 + S.state.seaX) / 4), k; c.beginPath();
          for (k = k0; k <= k1; k++) { var fx = k * 4 - S.state.seaX + XS.hash(k, 1) * 3, fy = -0.35 - XS.hash(k, 2) * 2.2, fl = 0.5 + XS.hash(k, 3) * 1.2; c.moveTo(fx, fy + V.seaY(fx, t) * 0.6); c.lineTo(fx + fl, fy + V.seaY(fx, t) * 0.6); }
          g.paint({ stroke: '#bfe0e2', lw: 1, alpha: 0.55 });
          for (k = 0; k < 7; k++) { var sx = -30 + k * 23 + 6 * Math.sin(t * 0.1 + k); g.poly([sx, -0.6, sx + 2.6, -0.6, sx + 11.6, -15, sx + 7.5, -15], { fill: '#ffffff', alpha: 0.055 * (1 - n) }); }
        }
      });
      /* wake astern and the bow wave at the cutwater */
      S.under({ name: 'wake+bow wave', z: 2, bbox: [-41, -3, 68, 3.5] }, function (g, t) {
        var c = g.ctx, i, sp = S.state.seaSpd / 2.6; if (sp < 0.15) return;
        c.beginPath(); c.moveTo(-0.9, V.seaY(-1, t) + 0.1); for (i = 1; i <= 20; i++) { var wx = -0.9 - i * 2; c.lineTo(wx, V.seaY(wx, t) + 0.12 + 0.1 * Math.sin(i * 1.3 + t * 2)); } for (i = 20; i >= 0; i--) { var wx2 = -0.9 - i * 2; c.lineTo(wx2, V.seaY(wx2, t) - 0.25 - Math.min(1.1, i * 0.12) - 0.1 * Math.sin(i * 0.9 - t * 1.4)); } c.closePath(); g.paint({ fill: '#cfe9e4', alpha: 0.5 * sp });
        if (g.px > 7) for (i = 0; i < 14; i++) { var u = XS.loop(t * 0.2 * sp + i / 14, 1), ex = -1.5 - u * 38; g.arc(ex, V.seaY(ex, t) - 0.3 - XS.hash(i, 4) * 0.7, 0.25 + u * 0.5, 0.4 + i, 3.6 + i, { stroke: P.FOAM, lw: 1, alpha: 0.7 * (1 - u) }); }
        var dip = 0.5 + 0.5 * Math.sin(t * TAU / 7), by = V.seaY(58.7, t), hh = (0.55 + 0.45 * dip) * sp;
        g.path(function (c) { c.moveTo(57.6, by - 0.3); c.quadraticCurveTo(59.0, by + hh * 1.5, 61.2, by + hh * 0.5); c.quadraticCurveTo(63.5, by - 0.1, 66.5, by - 0.2); c.lineTo(66.5, by - 0.6); c.lineTo(57.6, by - 0.8); c.closePath(); }, { fill: P.FOAM, alpha: 0.85 });
        g.path(function (c) { c.moveTo(58.6, by); c.quadraticCurveTo(59.6, by + hh * 0.9, 60.9, by + hh * 0.2); }, { stroke: '#9cc9cf', lw: 1 });
      });
      S.emitter({ kind: 'spray', x: 59.3, y: 0.6, rate: 26, life: 0.9, vel: [1.6, 2.6], spread: 0.9, size: 0.07, on: function (t) { return Math.sin(t * TAU / 7) > 0.72 && S.state.seaSpd > 1; }, band: 'under', z: 3, minPx: 6, name: 'bow spray' });
      S.flock({ kind: 'fish', n: 26, area: [6, -13, 28, -8.5], size: 0.38, band: 'under', z: 1, minPx: 6, seed: 4 });
      S.flock({ kind: 'fish', n: 3, area: [-10, -6, -3, -3.5], size: 0.5, band: 'under', z: 1, minPx: 7, seed: 9, color: '#d9d2b0' });
      S.flock({ kind: 'bird', n: 6, area: [-36, 5, -8, 26], size: 1.25, color: 'white', seed: 2 });
      /* blue shark under the stern, dolphins at the bow */
      S.under({ name: 'shark', z: 1, minPx: 5, bbox: [-16, -7.5, -2, -3] }, function (g, t) { var x = -8 + 2.6 * Math.sin(t * 0.21), y = -5 + 0.4 * Math.sin(t * 0.5), f = Math.cos(t * 0.21) > 0 ? 1 : -1; g.push().translate(x, y).scale(f, 1); g.path(function (c) { c.moveTo(1.6, 0); c.quadraticCurveTo(0.3, 0.42, -1.2, 0.08); c.lineTo(-1.75, 0.5 + 0.1 * Math.sin(t * 3)); c.lineTo(-1.5, 0); c.lineTo(-1.7, -0.3); c.lineTo(-1.2, -0.06); c.quadraticCurveTo(0.2, -0.36, 1.6, 0); c.closePath(); }, { fill: '#3f6f8f', stroke: INK, lw: 'hair' }); g.poly([0.1, 0.3, -0.25, 0.75, -0.45, 0.25], { fill: '#3f6f8f', stroke: INK, lw: 'hair' }); g.poly([0.5, -0.2, 0.1, -0.6, 0.0, -0.2], { fill: '#35607c' }); g.pop(); });
      S.under({ name: 'dolphins', z: 3, minPx: 4, bbox: [59, -2.5, 78, 3.5] }, function (g, t) {
        for (var i = 0; i < 5; i++) { var u = XS.loop(t / 4 + i * 0.23, 1), x = 62 + i * 3 + 1.5 * Math.sin(i * 2.1), h = Math.sin(u * Math.PI); if (u > 0.5) { u = (u - 0.5) * 2; h = Math.sin(u * Math.PI); } else h = -0.4; var y = V.seaY(x, t) - 0.5 + 1.7 * h, rot = h < 0 ? 0 : (0.5 - u) * 1.6;
          g.push().translate(x + u * 1.6, y).rotate(rot); g.path(function (c) { c.moveTo(0.95, 0.05); c.quadraticCurveTo(0.2, 0.42, -0.7, 0.05); c.lineTo(-1.05, 0.3); c.lineTo(-0.95, -0.05); c.lineTo(-1.05, -0.28); c.lineTo(-0.7, -0.08); c.quadraticCurveTo(0.2, -0.3, 0.95, 0.05); c.closePath(); }, { fill: '#566a7c', stroke: INK, lw: 'hair' }); g.poly([0.05, 0.28, -0.2, 0.58, -0.3, 0.24], { fill: '#566a7c', stroke: INK, lw: 'hair' }); g.pop(); }
      });
      /* distant vessels (8.3) */
      S.under({ name: 'far ships', z: -5, bbox: [-40, -1, 115, 8] }, function (g, t) {
        g.push().translate(-34, 0.25 * Math.sin(t * 0.9 + 2)).rotate(0.012 * Math.sin(t * 0.9)); V.farShip(g, 0, -0.2, 6, 3); g.pop();
        V.farShip(g, 99, -0.1, 3.5, 2, '#9fb6c2'); V.farShip(g, 105.5, -0.1, 3.5, 2, '#a7bcc7'); V.farShip(g, 110.5, -0.1, 2.5, 1, '#afc3cd');
        var cx = 88 - XS.loop(t, 400) * 8; g.poly([cx, 0, cx + 1.2, 0, cx + 1.3, 0.2, cx - 0.1, 0.2], { fill: '#5d6f7a' }); g.poly([cx + 0.3, 0.25, cx + 0.95, 0.25, cx + 0.85, 1.2, cx + 0.35, 0.95], { fill: '#e4e3d6' });
      });

      /* ======================= HULL INTERIOR SHELLS (BACK band, z -40) ======================= */
      function shell(name, x0, x1, fn) { S.back({ z: -40, name: 'shell:' + name }, function (g) { g.push(); if (x0 < 3 || x1 > 49) V.clipHull(g); fn(g); g.pop(); }); }
      function dk() { return S.state.night > 0.5; }
      V.nightDrawn = false;
      /* hold: dark oak ceiling planking, rising to the orlop */
      shell('hold aft', 0, 28.7, function (g) { V.band(g, 0, 28.7, function () { return -6.9; }, V.fTop('ORL', -0.07), { fill: P.HOLD }); holdPlanks(g, 0, 28.7); });
      shell('hold fore', 28.7, 57, function (g) { V.band(g, 28.7, 57, function () { return -6.9; }, V.fTop('ORL', -0.07), { fill: P.HOLD }); holdPlanks(g, 28.7, 57); });
      function holdPlanks(g, a, b) { if (g.px < 12) return; var y; for (y = -5.6; y < -1.6; y += 0.42) g.line(a, y, b, y + (b > 45 ? 0.5 : 0) + (a < 12 ? 0 : 0), { stroke: P.HOLDS, lw: 'hair' }); var x, c = g.ctx; c.beginPath(); for (x = Math.ceil(a / 0.7) * 0.7; x < b; x += 0.7) { if (XS.hash(x * 10, 3) > 0.5) continue; var yy = -5.6 + Math.floor(XS.hash(x * 10, 4) * 9) * 0.42; c.moveTo(x, yy); c.lineTo(x, yy + 0.42); } g.paint({ stroke: P.HOLDS, lw: 'hair' }); }
      /* orlop: whitewash */
      [[0.5, 17.2], [17.2, 40], [40, 56]].forEach(function (r, i) { shell('orlop ' + i, r[0], r[1], function (g) { V.wall(g, 'ORL', r[0], r[1], P.WHITE, { shade: P.WHITES }); }); });
      /* gun decks: ochre far wall with the port battery */
      [['LGD', -1, 9.2], ['LGD', 9.2, 25], ['LGD', 25, 42], ['LGD', 42, 57.2], ['MGD', 9.6, 25], ['MGD', 25, 40], ['MGD', 40, 57.6], ['UGD', 12.6, 28.5], ['UGD', 42, 47.8]].forEach(function (r) {
        shell(r[0] + ' ' + r[1], r[1], r[2], function (g) { var night = dk(); V.nightDrawn = dk(); V.wall(g, r[0], r[1], r[2], P.WALL, { shade: P.WALLS }); V.ports(g, r[0], r[1], r[2], night); });
      });
      /* wardroom (MGD aft): cream panelling; Nelson's quarters (UGD aft) and Hardy's (QD aft): Prussian blue-grey panels */
      shell('wardroom', -3, 9.6, function (g) { V.wall(g, 'MGD', -3, 9.6, '#e3dcc2', { shade: '#c4bc9f', panel: 0.95, planks: false }); V.ports(g, 'MGD', 5, 9.6); });
      shell('nelson', -3.5, 12.6, function (g) { V.wall(g, 'UGD', -3.5, 12.6, P.PRUS, { shade: P.PRUSS, panel: 0.9, planks: false, dado: '#6f8595', dadoH: 0.85 }); if (g.px > 12) { V.sheerLine(g, 'UGD', -3.2, 12.6, 0.85, { stroke: P.GILT, lw: 'fine' }); V.sheerLine(g, 'UGD', -3.2, 12.6, 1.62, { stroke: P.GILT, lw: 'hair' }); } });
      shell('sick berth', 47.8, 56, function (g) { V.wall(g, 'UGD', 47.8, 55.8, '#e6e0cc', { shade: '#c9c2aa' }); V.ports(g, 'UGD', 47.8, 55.8); });
      shell('hardy', -4.2, 7.4, function (g) { V.wall(g, 'QD', -4.2, 7.4, P.PRUS, { shade: P.PRUSS, panel: 0.9, planks: false, dado: '#6f8595', dadoH: 0.85 }); if (g.px > 12) V.sheerLine(g, 'QD', -3.8, 7.4, 0.85, { stroke: P.GILT, lw: 'fine' }); });
      shell('wheel space', 7.4, 10.8, function (g) { V.wall(g, 'QD', 7.4, 10.8, P.WALL, { shade: P.WALLS }); });
      /* weather decks: far bulwarks, rails and hammock nettings */
      S.back({ z: -40, name: 'shell:poop rail' }, function (g) {
        V.band(g, -4.3, 10.8, V.fTop('POOP'), V.fTop('POOP', 0.55), { fill: P.WALL }); V.band(g, -4.3, 10.8, V.fTop('POOP', 0.55), V.fTop('POOP', 0.62), { fill: P.BLACK });
        if (g.px > 7) { var x, c = g.ctx; c.beginPath(); for (x = -4; x < 10.8; x += 0.5) { c.moveTo(x, dy('POOP', x) + 0.62); c.lineTo(x, dy('POOP', x) + 1.0); } g.paint({ stroke: P.BLACK, lw: 'fine' }); }
        V.netting(g, -3.8, 10.5, V.fTop('POOP', 1.0), 0.45);
        g.poly([-4.3, 9.8, -4.5, 10.6, -4.6, 11.2, -4.25, 11.2, -3.9, 10.2, -3.9, 9.75], { fill: P.BLACK, stroke: INK, lw: 'obj' }); if (g.px > 12) { g.path(function (c) { c.moveTo(-4.45, 10.55); c.quadraticCurveTo(-4.1, 10.9, -4.05, 10.2); }, { stroke: P.GILT, lw: 'fine' }); g.circle(-4.3, 10.95, 0.09, P.GILT); }
      });
      S.back({ z: -40, name: 'shell:QD bulwark' }, function (g) {
        V.band(g, 10.8, 28.5, V.fTop('QD'), V.fTop('QD', 1.5), { fill: P.WALL }); V.band(g, 10.8, 28.5, V.fTop('QD'), V.fTop('QD', 0.12), { fill: P.WALLS }); V.band(g, 10.8, 28.5, V.fTop('QD', 1.42), V.fTop('QD', 1.5), { fill: P.BLACK });
        if (g.px > 22) for (var yy = 0.4; yy < 1.4; yy += 0.3) V.sheerLine(g, 'QD', 10.8, 28.5, yy, { stroke: P.WALLS, lw: 'hair' });
        V.ports(g, 'QD', 10.8, 28.5); V.netting(g, 12.5, 28.5, V.fTop('QD', 1.5), 0.45);
      });
      S.back({ z: -40, name: 'shell:waist' }, function (g) {
        V.band(g, 28.5, 42, V.fTop('UGD'), function () { return 7.1; }, { fill: P.WALL }); V.band(g, 28.5, 42, V.fTop('UGD'), V.fTop('UGD', 0.12), { fill: P.WALLS });
        if (g.px > 22) for (var yy = 0.4; yy < 2; yy += 0.3) V.sheerLine(g, 'UGD', 28.5, 42, yy, { stroke: P.WALLS, lw: 'hair' });
        V.ports(g, 'UGD', 28.5, 42); g.rect(28.5, 6.98, 13.5, 0.12, { fill: P.DECK, stroke: INK, lw: 'fine' }); g.rect(28.5, 7.1, 13.5, 0.1, { fill: P.BLACK }); V.netting(g, 28.5, 42, function () { return 7.2; }, 0.45);
      });
      S.back({ z: -40, name: 'shell:FC bulwark' }, function (g) {
        V.band(g, 42, 55.8, V.fTop('FC'), V.fTop('FC', 1.3), { fill: P.WALL }); V.band(g, 42, 55.8, V.fTop('FC'), V.fTop('FC', 0.12), { fill: P.WALLS }); V.band(g, 42, 55.8, V.fTop('FC', 1.22), V.fTop('FC', 1.3), { fill: P.BLACK });
        V.ports(g, 'FC', 42, 55.8); V.netting(g, 42.5, 55.5, V.fTop('FC', 1.3), 0.45);
      });
      /* the deck beyond each hatchway (seen, not cut), gratings on the weather decks, and the companion ladders */
      V.LADDERS = [   /* [deckLow, xFoot, deckHigh, xHead, type] */
        ['UGD', 15.1, 'QD', 13.5, 'stairs'], ['MGD', 13.5, 'UGD', 15.1, 'stairs'], ['LGD', 15.1, 'MGD', 13.5, 'stairs'], ['ORL', 13.5, 'LGD', 15.1, 'stairs'],
        ['MGD', 20.9, 'UGD', 19.9, 'ladder'], ['LGD', 19.9, 'MGD', 20.9, 'ladder'], ['ORL', 12.7, 'LGD', 11.7, 'ladder'],
        ['MGD', 29.9, 'UGD', 28.3, 'stairs'], ['LGD', 28.3, 'MGD', 29.9, 'stairs'], ['ORL', 29.9, 'LGD', 28.3, 'stairs'],
        ['MGD', 38.1, 'UGD', 37.1, 'ladder'], ['LGD', 37.1, 'MGD', 38.1, 'ladder'],
        ['MGD', 40.7, 'UGD', 42.3, 'stairs'], ['LGD', 42.3, 'MGD', 40.7, 'stairs'], ['ORL', 40.7, 'LGD', 42.3, 'stairs'],
        ['UGD', 30.1, 'QD', 28.45, 'stairs'], ['UGD', 40.4, 'FC', 42.05, 'stairs'], ['QD', 12.4, 'POOP', 10.75, 'stairs']
      ];
      S.back({ z: -30, name: 'hatches+ladders' }, function (g) {
        ['QD', 'UGD', 'MGD', 'LGD', 'ORL'].forEach(function (d) { V.GAPS[d].forEach(function (gp) { if (gp[1] - gp[0] < 1.1) return; var y = dy(d, (gp[0] + gp[1]) / 2), grat = (d === 'QD' || d === 'UGD') && gp[0] !== 19.8 && gp[0] !== 37.0;
          g.rect(gp[0], y - V.DK[d].pl, gp[1] - gp[0], V.DK[d].pl, { fill: P.DECKS, stroke: INK, lw: 'hair' }); g.rect(gp[0], y, 0.1, 0.16, { fill: P.OAK, stroke: INK, lw: 'hair' }); g.rect(gp[1] - 0.1, y, 0.1, 0.16, { fill: P.OAK, stroke: INK, lw: 'hair' });
          if (grat && g.px > 12) { var x, c = g.ctx; c.beginPath(); for (x = gp[0] + 0.15; x < gp[1]; x += 0.15) { c.moveTo(x, y - V.DK[d].pl); c.lineTo(x, y); } g.paint({ stroke: P.OAKS, lw: 'hair' }); } }); });
        V.LADDERS.forEach(function (l) { var y0 = dy(l[0], l[1]), y1 = dy(l[2], l[3]); g.push(); g.clipRect(Math.min(l[1], l[3]) - 1.5, Math.min(y0, y1), Math.abs(l[3] - l[1]) + 3, Math.abs(y1 - y0) + 1.6); V.ladder(g, l[1], y0, l[3], y1); g.pop(); });   /* R3: clipped to the lower deck (no stringer tips poking through) */
        K.ladder(g, 41.2, -4.4, dy('ORL', 41.2) - 0.07, { color: P.OAK, w: 0.4 }); K.ladder(g, 50.8, -4.4, dy('ORL', 50.8) - 0.07, { color: P.OAK, w: 0.4 }); K.ladder(g, 31.2, -4.9, dy('ORL', 31.2) - 0.07, { color: P.OAK, w: 0.4 }); K.ladder(g, 5.3, dy('AFT', 5.3), dy('ORL', 5.3) - 0.07, { color: P.OAK, w: 0.36 }); K.ladder(g, 14.9, -4.6, dy('ORL', 14.9) - 0.07, { color: P.OAK, w: 0.4 });
      });
      /* rudder (drawn whole), with pintles and copper */
      /* the rudder turns about its pintles (the sternpost face): in profile its blade foreshortens by cos(angle) and
         shows its near or far face (dossier 4.5). Rudder angle follows the helm. */
      var RUD = V.RUDDER.slice(), RAX = function (y) { return V.sternX(y) + 0.02; };
      S.mid({ z: -5, name: 'rudder', bbox: [-1.8, -7.7, 1.8, 3.2] }, function (g) {
        var a = (S.state.helm || 0) * Math.PI / 180, k = Math.cos(a), i;
        for (i = 0; i < RUD.length; i += 2) { var y = V.RUDDER[i + 1], ax = RAX(y); RUD[i] = ax + (V.RUDDER[i] - ax) * k; }
        drawRudder(g, RUD, a);
      });
      function drawRudder(g, R, a) {
        g.poly(R, { fill: P.OAK, stroke: INK, lw: 'obj' }); g.shadePoly(R, 0.08 + 0.5 * Math.abs(Math.sin(a))); g.push(); g.clipRect(-3, -8, 5, 8); g.poly(R, { fill: P.SHEATH }); if (g.px > 10) { var y; for (y = -7.1; y < 0; y += 0.36) g.line(-1.5, y, 1.1, y, { stroke: '#8a4f3a', lw: 'hair' }); for (y = -7; y < 0; y += 1.7) g.line(-1.3, y, -1.2, y - 0.9, { stroke: P.VERD, lw: 1.2, alpha: 0.7 }); } g.pop(); g.poly(R, { stroke: INK, lw: 'obj' });
        if (g.px > 8) [-6.9, -5.6, -4.3, -3.0, -1.7, -0.4, 0.9].forEach(function (y) { var sx = V.sternX(y); g.rect(sx - 0.75, y - 0.06, 1.0, 0.12, { fill: P.IRON, stroke: INK, lw: 'hair' }); });
        if (g.px > 12) g.poly([-0.95, 2.2, -0.2, 2.2, -0.3, 2.75, -0.85, 2.75], { fill: P.TAR, stroke: INK, lw: 'fine' });   /* tarred canvas rudder coat at the helm port */
      }

      /* ======================= CUT STRUCTURE / POCHE (FRONT band) ======================= */
      /* decks: pale plank band cut on the centreline + beam end-grain below; left out at hatches and mast partners */
      function cutDeck(g, d, xa, xb) {
        var D = V.DK[d], gaps = V.GAPS[d], a = Math.max(xa, D.x0), b = Math.min(xb, D.x1), segs = [], i, x = a;
        for (i = 0; i < gaps.length; i++) { if (gaps[i][1] <= a || gaps[i][0] >= b) continue; if (gaps[i][0] > x) segs.push([x, gaps[i][0]]); x = Math.max(x, gaps[i][1]); }
        if (x < b) segs.push([x, b]);
        segs.forEach(function (s) {
          if (D.bd && g.px > 3.2) { var n0 = Math.ceil((s[0] + D.bw / 2 - 0.6) / D.pitch), bx; for (bx = 0.6 + n0 * D.pitch; bx < s[1] - D.bw / 2; bx += D.pitch) { var by = V.dy(d, bx) - D.pl - D.bd; g.rect(bx - D.bw / 2, by, D.bw, D.bd, { fill: P.POCHE, stroke: INK, lw: 'fine' }); if (g.px > 36) { g.arc(bx, by, D.bw * 0.3, 0.3, 2.84, { stroke: '#2f2118', lw: 'hair' }); g.arc(bx, by, D.bw * 0.52, 0.5, 2.64, { stroke: '#2f2118', lw: 'hair' }); } } }
          V.band(g, s[0], s[1], V.fTop(d, -D.pl), V.fTop(d), { fill: d === 'ORL' || d === 'AFT' || d === 'MAG' ? '#b8a67c' : P.DECK, stroke: INK, lw: 'obj' });
        });
        /* mast partners: wedge collars */
        if (g.px > 8) gaps.forEach(function (gp) { if (gp[1] - gp[0] > 1.15 || gp[1] - gp[0] < 0.55 || gp[0] < a || gp[1] > b) return; var y = V.dy(d, gp[0]); g.rect(gp[0] - 0.22, y - D.pl - D.bd * 0.8, 0.22, D.pl + D.bd * 0.8, { fill: P.POCHE, stroke: INK, lw: 'fine' }); g.rect(gp[1], y - D.pl - D.bd * 0.8, 0.22, D.pl + D.bd * 0.8, { fill: P.POCHE, stroke: INK, lw: 'fine' }); });
      }
      [['POOP', -5, 11], ['QD', -4, 12], ['QD', 12, 29], ['FC', 42, 56], ['UGD', -4, 14], ['UGD', 14, 30], ['UGD', 30, 44], ['UGD', 44, 56], ['MGD', -3, 14], ['MGD', 14, 30], ['MGD', 30, 44], ['MGD', 44, 58], ['LGD', -1, 14], ['LGD', 14, 30], ['LGD', 30, 44], ['LGD', 44, 57], ['ORL', 0, 14], ['ORL', 14, 30], ['ORL', 30, 44], ['ORL', 44, 56], ['AFT', 0, 12], ['MAG', 40, 52]].forEach(function (r) {
        S.front({ z: 0, name: 'cut:' + r[0] + ' ' + r[1] }, function (g) { cutDeck(g, r[0], r[1], r[2]); });
      });
      /* waist skid beams */
      S.front({ z: 0, name: 'cut:skid beams' }, function (g) { [29.5, 31.9, 34.3, 36.7, 39.1, 41.5].forEach(function (x) { g.rect(x - 0.125, 6.85, 0.25, 0.25, { fill: P.POCHE, stroke: INK, lw: 'fine' }); }); });
      /* keel, false keel, floors, keelson, deadwood, sternpost, stemson, stem and knee of the head */
      S.front({ z: 1, name: 'cut:keel' }, function (g) {
        var x, c = g.ctx;
        for (x = 8; x <= 47; x += 0.7) g.rect(x - 0.165, -6.9, 0.33, 0.4, { fill: P.POCHE, stroke: INK, lw: 'hair' });
        g.poly([6, -6.05, 49, -6.05, 52, -5.4, 54, -4.1, 55.3, -2.3, 56.0, 0.4, 56.45, 0.4, 55.75, -2.5, 54.4, -4.5, 52.3, -5.9, 49.2, -6.5, 8, -6.5, 8, -5.55, 6, -5.55], { fill: P.POCHE }); g.poly([6, -6.05, 49, -6.05, 52, -5.4, 54, -4.1, 55.3, -2.3, 56.0, 0.4, 55.55, 0.4, 54.9, -2.0, 53.6, -3.7, 51.8, -4.9, 49, -5.55, 6, -5.55], { cut: 'oak' });   /* keelson + stemson */
        g.poly([6, -5.55, 3.2, -4.2, 1.6, -2.2, 1.15, -2.2, 2.7, -4.5, 5.2, -6.05, 6, -6.05], { cut: 'oak' });                                                                 /* sternson */
        g.poly([1.1, -6.9, 8.0, -6.9, 8.0, -5.55, 5.0, -5.0, 2.6, -3.9, 1.4, -2.0, 0.6, -2.0], { cut: 'oak' });                                                              /* deadwood */
        g.rect(1.2, -7.45, 48.3, 0.55, { cut: 'oak' }); g.rect(1.2, -7.6, 48.3, 0.15, { fill: '#7a6347', stroke: INK, lw: 'fine' });                                          /* keel + false keel */
        if (g.px > 14) { c.beginPath(); for (x = 7; x < 49; x += 7.3) { c.moveTo(x, -7.45); c.lineTo(x + 1.3, -6.9); } g.paint({ stroke: '#2f2118', lw: 'fine' }); }          /* keel scarfs */
        /* R4: the backbone is a stack of timbers, not one 2 m keel: label each at close zoom */
        if (g.px > 34) [14.5, 36.5].forEach(function (lx) { var o = { size: 0.13, fill: '#efe6cf', font: 'text', weight: 600, align: 'center' };
          g.text('keelson', lx, -5.8, o); g.text('floor timbers', lx + 0.35, -6.27, Object.assign({}, o, { size: 0.11 })); g.text('keel (elm, 0.55 m)', lx, -7.18, o); g.text('false keel', lx, -7.53, Object.assign({}, o, { size: 0.09 })); });
        g.rect(24.2, -5.55, 1.6, 0.4, { cut: 'oak' }); g.rect(49.3, -5.3, 1.4, 0.4, { cut: 'oak' }); g.rect(8.0, -5.3, 1.2, 0.35, { cut: 'oak' });                             /* mast steps */
        /* sternpost */
        g.poly([1.10, -7.45, 0.75, -5.0, 0.35, -2.5, 0.0, -0.4, -0.25, 1.2, -0.4, 2.2, 0.05, 2.2, 0.22, 1.2, 0.5, -0.4, 0.9, -2.5, 1.32, -5.0, 1.7, -7.45], { cut: 'oak' });
        /* copper on keel and sternpost below the waterline */
        /* R3: keel, false keel and keelson are cut oak; copper only as a thin skin under the false keel and on the sternpost face */
        g.rect(1.2, -7.66, 48.3, 0.07, { fill: P.SHEATH, stroke: INK, lw: 'hair' }); g.polyline([[1.10, -7.6], [0.75, -5.0], [0.35, -2.5], [0.05, -0.1]], { stroke: P.SHEATH, lwWorld: 0.07, minLw: 1.2 });
        if (g.px > 16) { c.beginPath(); for (x = 1.8; x < 49.5; x += 1.22) { c.moveTo(x, -7.66); c.lineTo(x, -7.59); } g.paint({ stroke: '#7d4532', lw: 'hair' }); }
      });
      /* R3: stem, apron and fore-peak deadwood as one cut timber mass; the knee of the head is a curved timber about
         1.3 m deep sweeping up to the figurehead, with cheeks and trail boards; the space above it is open (head rails). */
      V.KNEE = (function () {
        var cw = V.CUTWATER, out = [], i;
        for (i = 6; i < cw.length; i++) { var a = cw[Math.max(0, i - 1)], b = cw[Math.min(cw.length - 1, i + 1)], dx = b[0] - a[0], dyy = b[1] - a[1], L = Math.hypot(dx, dyy), k = 1.35 - 0.35 * (i - 6) / (cw.length - 7); out.push([cw[i][0] - dyy / L * k, cw[i][1] + dx / L * k]); }
        return out; })();
      V.kneeX = function (y) { var k = V.KNEE, i; for (i = 1; i < k.length; i++) if (y <= k[i][1]) return k[i - 1][0] + (k[i][0] - k[i - 1][0]) * (y - k[i - 1][1]) / (k[i][1] - k[i - 1][1]); return k[k.length - 1][0]; };
      S.front({ z: 1, name: 'cut:stem+head' }, function (g) {
        var i, cw = V.CUTWATER, st = V.STEM, kn = V.KNEE, c = g.ctx;
        var stemO = function (y) { return V.stemX(y) + 0.7; };
        /* apron / deadwood filling the fore peak from the stemson to the stem (no daylight inside the hull) */
        var ap = [49, -5.55, 51.8, -4.9, 53.6, -3.7, 54.9, -2.0, 55.55, 0.4, 55.75, 1.15];
        /* R4 fix: the stem-head corner was unshifted to the START of the list, which drew a diagonal slab from the stem at the
           LGD down to the stemson right across the fore hold (it hid the legs of people there) */
        ap.push(V.stemX(1.15), 1.15); for (i = st.length - 1; i >= 0; i--) if (st[i][1] < 1.15) ap.push(st[i][0], st[i][1]);
        g.poly(ap, { cut: 'oak' });
        /* stem + gripe + knee in one outline */
        var pts = [];
        for (i = 0; i < cw.length; i++) pts.push(cw[i][0], cw[i][1]);
        /* R4: the knee of the head is solid timber from the cutwater back to the stem: its upper edge is one concave sweep
           from the figurehead down and back into the stem head, no sky slot between stem and knee */
        pts.push(63.6, 6.75); for (i = kn.length - 1; i >= 0; i--) if (kn[i][1] >= 5.7) pts.push(kn[i][0], kn[i][1]);
        (function () { var a = kn[kn.length - 3], q, u; for (q = 1; q <= 10; q++) { u = q / 10; pts.push((1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * 60.1 + u * u * 58.45, (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * 4.95 + u * u * 5.8); } })();
        pts.push(58.85, 7.0); pts.push(59.15, 7.7); pts.push(58.6, 7.7);
        for (i = st.length - 1; i >= 0; i--) pts.push(st[i][0], st[i][1]);
        g.poly(pts, { cut: 'oak' });
        var cwo = cw.filter(function (q) { return q[1] <= 0.05; }).map(function (q) { return [q[0] + 0.02, q[1] - 0.02]; }); g.polyline(cwo, { stroke: P.SHEATH, lwWorld: 0.08, minLw: 1.4 });
        g.poly(pts, { stroke: INK, lw: 'cut' }); g.poly(ap, { stroke: INK, lw: 'obj' });
        if (g.px > 10) {
          /* scarfs: stem / apron / knee pieces, bolts */
          var inner = []; for (i = 0; i < st.length; i++) inner.push([st[i][0] + 0.7, st[i][1]]); g.polyline(inner.filter(function (q) { return q[1] < 5.4; }), { stroke: '#2f2118', lw: 'fine' });
          g.line(56.4, -4.9, 58.5, -0.5, { stroke: '#2f2118', lw: 'hair' }); g.line(stemO(1.0), 1.0, 59.4, 1.2, { stroke: '#2f2118', lw: 'hair' });
          if (g.px > 24) g.dots([57.6, -2.4, 58.2, 0.6, 58.4, 2.4, 60.2, 3.6, 61.7, 4.9, 55.9, -5.0, 53.6, -6.7, 55.2, -1.6, 53.2, -4.4], 0.05, P.IRON);
          /* breast hooks across the apron */
          if (g.px > 18) [-3.2, -1.6, 0.0].forEach(function (y) { var x1 = V.stemX(y); g.path(function (cc) { cc.moveTo(x1 - 1.6, y - 0.25); cc.quadraticCurveTo(x1 - 0.6, y + 0.15, x1, y); }, { stroke: '#2f2118', lw: 'fine' }); });
        }
        /* cheeks: two curved knees bolted along the bow and the knee of the head */
        [[2.9, 0], [4.3, 1]].forEach(function (q) {
          var y = q[0] + 0.25, x0 = stemO(y) - 0.05, y1 = y + 0.5 + q[1] * 0.2, x1 = V.kneeX(y1) + 0.05;
          g.path(function (cc) { cc.moveTo(x0, y + 0.14); cc.quadraticCurveTo((x0 + x1) / 2, y + 0.16, x1, y1 + 0.07); cc.lineTo(x1, y1 - 0.07); cc.quadraticCurveTo((x0 + x1) / 2, y + 0.0, x0, y); cc.closePath(); }, { fill: '#3a2a1e', stroke: INK, lw: 'hair' });
          g.path(function (cc) { cc.moveTo(x0, y + 0.12); cc.quadraticCurveTo((x0 + x1) / 2, y + 0.14, x1, y1 + 0.05); }, { stroke: P.OCHRES, lwWorld: 0.035, minLw: 0.8 });
        });
        /* trail board: gilt scrollwork along the knee, under the figurehead */
        if (g.px > 6) { var tb = []; for (i = 1; i < kn.length; i++) tb.push([(kn[i][0] + cw[i + 6][0]) / 2, (kn[i][1] + cw[i + 6][1]) / 2]);
          tb = tb.filter(function (q) { return q[1] > 2.4; }); g.polyline(tb, { stroke: P.GILT, lwWorld: 0.17, minLw: 1.2, cap: 'round' });
          if (g.px > 20) for (i = 0; i < tb.length - 1; i++) { var mx = (tb[i][0] + tb[i + 1][0]) / 2, my = (tb[i][1] + tb[i + 1][1]) / 2; g.arc(mx, my, 0.11, i * 1.3, i * 1.3 + 4.2, { stroke: '#8a6a1c', lw: 'fine' }); g.circle(mx + 0.09, my - 0.04, 0.03, '#8a6a1c'); }
          g.polyline(tb, { stroke: '#8a6a1c', lw: 'hair' }); }
      });
      /* stern timbers cut on the centreline, with the three tiers of lights */
      S.front({ z: 1, name: 'cut:stern' }, function (g) {
        function seg(a, b) { g.poly([a[0], a[1], b[0], b[1], b[0] + 0.25, b[1], a[0] + 0.25, a[1]], { cut: 'oak' }); }
        function light(a, b) { g.poly([a[0] + 0.06, a[1], b[0] + 0.06, b[1], b[0] + 0.16, b[1], a[0] + 0.16, a[1]], { fill: '#cfe6ee', stroke: INK, lw: 'fine' }); if (g.px > 20) for (var k = 1; k < 5; k++) { var u = k / 5; g.line(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[0] + (b[0] - a[0]) * u + 0.22, a[1] + (b[1] - a[1]) * u, { stroke: INK, lw: 'fine' }); } }
        var s = V.STERN; seg(s[5], s[6]); seg(s[6], s[7]); seg(s[7], s[8]); light(s[8], s[9]); seg(s[9], s[10]); seg(s[10], s[11]); light(s[11], s[12]); seg(s[12], s[13]); seg(s[13], s[14]); light(s[14], s[15]); seg(s[15], s[16]);
        if (g.px > 9) { [s[8], s[10], s[13]].forEach(function (p) { g.rect(p[0] - 0.12, p[1] - 0.08, 0.5, 0.14, { fill: P.GILT, stroke: INK, lw: 'hair' }); }); }
      });
      /* transverse bulkheads and partitions cut by the section: thin poche with a doorway left clear */
      V.BULK = [  /* [x, deck, material colour, door?, heightLimit] */
        [2.4, 'QD', P.PRUSS, 1], [7.4, 'QD', P.PRUSS, 1], [3.2, 'UGD', P.PRUSS, 1], [9.2, 'UGD', P.PRUSS, 1], [12.6, 'UGD', P.PRUSS, 1], [47.8, 'UGD', P.CANVASS, 1],
        [9.6, 'MGD', '#c4bc9f', 1], [9.2, 'LGD', P.CANVASS, 1], [5.2, 'ORL', P.WHITES, 1], [14.5, 'ORL', P.COPPER, 1], [17.2, 'ORL', P.COPPER, 1], [40.0, 'ORL', P.COPPER, 1], [42.0, 'ORL', P.COPPER, 1], [45.5, 'ORL', P.WHITES, 1], [50.0, 'ORL', P.WHITES, 1]
      ];
      S.front({ z: 2, name: 'cut:bulkheads' }, function (g) {
        V.BULK.forEach(function (b) { var x = b[0], d = b[1], y = dy(d, x), top = V.ceil(d, x); g.rect(x - 0.05, y + 1.62, 0.1, top - y - 1.62, { fill: b[2], stroke: INK, lw: 'obj' }); if (g.px > 16) g.rect(x - 0.07, y, 0.14, 0.07, { fill: P.OAKS, stroke: INK, lw: 'hair' }); });
        /* beakhead bulkhead, manger board */
        var yb = dy('UGD', 55.8); g.rect(55.72, yb + 1.75, 0.16, dy('FC', 55.8) + 1.3 - yb - 1.75, { cut: 'oak' }); g.rect(53.65, dy('LGD', 53.7), 0.1, 1.1, { cut: 'oak' });
        /* hold bulkheads, shot lockers, well, magazine walls: full height (no walking through) */
        [[11.5, -5.5], [21.3, -6.0], [28.7, -6.0], [40.5, -6.0], [51.2, -4.4]].forEach(function (b) { g.rect(b[0] - 0.06, b[1], 0.12, dy('ORL', b[0]) - 0.4 - b[1], { cut: 'oak' }); });
        g.rect(46.45, -4.4, 0.1, 0.9, { fill: P.COPPER, stroke: INK, lw: 'obj' }); g.rect(46.45, -2.3, 0.1, dy('ORL', 46.5) - 0.4 + 2.3, { fill: P.COPPER, stroke: INK, lw: 'obj' }); g.rect(49.2, -4.4, 0.12, dy('ORL', 49.2) - 0.4 + 4.4, { fill: P.COPPER, stroke: INK, lw: 'obj' });
        g.rect(5.15, dy('AFT', 5.2), 0.1, dy('ORL', 5.2) - 0.4 - dy('AFT', 5.2), { fill: '#b8b9b4', stroke: INK, lw: 'obj' }); g.rect(7.75, dy('AFT', 7.8), 0.1, 1.0, { cut: 'oak' });
      });

      /* ======================= NAV GRAPH ======================= */
      var BR = [-4.3, -2, 0, 2.5, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 35, 40, 42.5, 45, 47.5, 50, 52.5, 55, 57.4];
      V.FL = {};
      function mkFloors(d, x0, x1, label, wander) {
        var ids = [], i, prev = null, prevB = 0;
        for (i = 0; i < BR.length - 1; i++) { var a = Math.max(BR[i], x0), b = Math.min(BR[i + 1], x1); if (b - a < 0.4) continue; var id = d + '_' + i; var fl = S.floor(id, a + 0.02, b - 0.02, dy(d, (a + b) / 2), { label: label, wander: wander !== false }); Object.defineProperty(fl, 'links', { value: fl.links, enumerable: false, writable: true, configurable: true });   /* keeps the long floor chain out of the dev tools' JSON serialiser (see ENGINE-REQUESTS.md) */ if (prev) S.link(prev, prevB - 0.02, id, a + 0.02, 'door'); prev = id; prevB = b; ids.push({ id: id, a: a, b: b }); }
        V.FL[d] = (V.FL[d] || []).concat(ids);
      }
      mkFloors('POOP', -3.6, 10.8, 'the poop'); mkFloors('QD', 7.8, 28.5, 'the quarterdeck'); mkFloors('FC', 42.0, 55.4, 'the forecastle');
      mkFloors('UGD', 12.9, 47.5, 'the upper gun deck'); mkFloors('MGD', 9.9, 56.5, 'the middle gun deck'); mkFloors('LGD', 9.5, 53.3, 'the lower gun deck'); mkFloors('ORL', 5.5, 54.5, 'the orlop');
      V.floorAt = function (d, x) { var f = V.FL[d], i; for (i = 0; i < f.length; i++) if (x >= f[i].a && x <= f[i].b) return f[i].id; return f[x < f[0].a ? 0 : f.length - 1].id; };
      V.floorIds = function (d, x0, x1) { return V.FL[d].filter(function (f) { return f.b > (x0 == null ? -99 : x0) && f.a < (x1 == null ? 99 : x1); }).map(function (f) { return f.id; }); };
      V.LADDERS.forEach(function (l) { S.link(V.floorAt(l[0], l[1]), l[1], V.floorAt(l[2], l[3]), l[3], l[4]); });
    },
    reset: function (S) { if (V.nightDrawn || V.dirty) { V.dirty = false; S.redrawStatic(); } }
  });
})();
