/* TOWER part: st-lower.js — the LOWER REGISTER (paper band y -20 … -68): four framed true-scale panels and a title block.
     Detail W  (local w = world x + 80): the western entrance "developed" (unrolled along the visitor's path), looking north
     Section B–B (local u = world x - 60): Garden Tower, Wakefield Tower, great hall, kitchen, looking north
     Detail C  (local v = world x - 138): Beauchamp Tower, looking north
     Key plan (1:7, NOT true scale) and title block.
   For every panel: world y = local y - 58. T.pd(band, panel, opts, fn) draws in LOCAL coordinates (opts.bbox local too). */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, LR = T.LR;
  var DX = { W: -80, B: 60, C: 138 }, DY = -58;
  T.pd = function (band, pk, o, fn) {
    var dx = DX[pk], b = o.bbox; o = Object.assign({}, o); if (b) o.bbox = [b[0] + dx, b[1] + DY, b[2] + dx, b[3] + DY];
    return S[band](o, function (g, t, dt) { g.push(); g.translate(dx, DY); fn(g, t, dt); g.pop(); });
  };
  /* ---- shared W geometry (local) ---- */
  var PW = T.PW = { y: 2.5, bed: -3.8, lg0: 3.5, lg1: 7.5, db: [{ h: 7.5, dir: 1 }, { h: 50, dir: -1 }, { h: 92, dir: -1 }], dbL: 5.5,
    lt0: 13, lt1: 41, ltTop: 9.4, dens: [[16.4, 20.4], [33.6, 37.6]], mt0: 50, mt1: 61, mtTop: 15.5, mtPc: 51.2,
    br0: 61, br1: 87, bw0: 92, bw1: 104, bwTop: 16, bwPc: 93.3, bwF: 7.6, bwC: 11.6, wlX: 94.6, wlY: 8.5, dbX: 97.2, cwX: 92.65 };
  var PB = T.PB = { gt0: 0, gt1: 9.5, gtF: 3.4, wk0: 9.5, wk1: 25, wkF0: 3.0, wkC0: 8.4, wkF1: 9.0, wkC1: 16.6, wkTop: 20, wi0: 12.7, wi1: 21.8,
    lk0: 25, lk1: 29, h0: 29, h1: 53, hF: 6.2, hPl: 12.4, hR: 19.6, posts: [33.8, 38.6, 43.4, 48.2], sv1: 56, k1: 62, kF: 6.0, kTop: 14.5 };
  var PC = T.PC = { x0: 1, x1: 13, in0: 3.4, in1: 10.6, f: [9.0, 13.0, 17.4], c: [12.6, 17.0, 20.6], par: 22.4, walk: 16.6, gIn: 9.0, gOut: 6.5 };

  /* ================= sheet: ruled line, panel frames, title strips ================= */
  var panels = [[LR.W.x0, LR.W.x1, 'DETAIL W · THE WESTERN ENTRANCE', 'developed section looking north: unrolled along the path a visitor walks (the real route turns a corner in the Lion Tower)'],
    [LR.B.x0, LR.B.x1, 'SECTION B–B · GARDEN TOWER, WAKEFIELD TOWER, GREAT HALL, KITCHEN', 'looking north. The great hall was pulled down in the 1770s and no drawing of its interior survives; arrangement conjectural'],
    [LR.Cc.x0, LR.Cc.x1, 'DETAIL C · BEAUCHAMP TOWER', 'looking north'],
    [LR.KP.x0, LR.KP.x1, 'KEY PLAN', 'not to the scale of the sections; outlines approximate'],
    [LR.TB.x0, LR.TB.x1, '', '']];
  S.back({ z: -95, name: 'sheet + panel grounds', bbox: [-90, -68, 330, -19] }, function (g) {
    g.rect(-90, -68, 420, 48.5, P.paper);
    var nite = T.lit(); panels.forEach(function (p, i) { g.rect(p[0], LR.pBot, p[1] - p[0], LR.pTop - LR.pBot, i < 3 ? (nite ? '#41456a' : '#dfe7e2') : P.panel); });
    g.line(-90, -20, 330, -20, { stroke: P.ink, lw: 'fine' }); g.line(-90, -20.6, 330, -20.6, { stroke: P.ink, lw: 'hair' });
  });
  S.front({ z: 30, name: 'panel frames', bbox: [-90, -68, 330, -19] }, function (g) {
    panels.forEach(function (p, i) {
      g.rect(p[0], LR.pBot, p[1] - p[0], LR.pTop - LR.pBot + 3, { stroke: P.ink, lwWorld: 0.3, minLw: 1.2 });
      if (i < 4) { g.rect(p[0], LR.pTop, p[1] - p[0], 3, { fill: P.panel, stroke: P.ink, lwWorld: 0.3, minLw: 1.2 });
        g.text(p[2], p[0] + 1.2, LR.pTop + 1.85, { align: 'left', size: 1.15, fill: P.ink, baseline: 'middle', weight: 600, spacing: 0.08, fit: p[1] - p[0] - 2.4, minPx: 4 });
        g.text(p[3], p[0] + 1.2, LR.pTop + 0.7, { align: 'left', size: 0.62, fill: P.ink, baseline: 'middle', fit: p[1] - p[0] - 2.4, minPx: 5, alpha: 0.85 }); }
    });
  });

  /* =====================================================================================
     DETAIL W — approach, Lion Gate, Lion Tower, causeway, Middle Tower, bridge, Byward Tower, Water Lane junction
     ===================================================================================== */
  T.pd('back', 'W', { z: -60, name: 'W ground+backdrop', bbox: [-2, -8, 125, 24] }, function (g) {
    var y = PW.y, i;
    // ground and moat bed (simple poché: this detail is about the gates, not the geology)
    g.poly([-2, -8, 125, -8, 125, 2.4, 104, 2.4, 104, -5, 92, -5, 92, -3.8, 61, -4.6, 61, -5, 50, -5, 50, -3.8, 45, -3.8, 45, -5, 41, -5, 13, -5, 13, -3.8, 7.5, -3.8, 7.5, y, -2, y], { cut: 'twMade', stroke: false });
    g.polyline([[-2, y], [7.5, y], [7.5, -3.8], [13, -3.8]], { stroke: P.ink, lw: 'obj' }); g.polyline([[45, -3.8], [50, -3.8]], { stroke: P.ink, lw: 'obj' }); g.polyline([[61, -4.6], [92, -3.8]], { stroke: P.ink, lw: 'obj' }); g.line(104, 2.4, 125, 2.4, { stroke: P.ink, lw: 'obj' });
    T.paving(g, 104, 2.4, 125, 2.4, P.cobble); g.rect(-2, y - 0.14, 5.5, 0.14, '#c7b88e');
    // beyond the junction: Bell Tower (w 108…118, to y 21), the west inner curtain, the gate into the west leg of Mint Street
    T.farTower(g, 108, 118, 2.4, 21, { far: 0.4, slits: 3, seed: 31 }); g.rect(112.2, 22.2, 1.7, 1.5, { fill: T.fade(P.oak, 0.4), stroke: '#7c7f86', lw: 'hair' }); g.poly([111.9, 23.7, 113.05, 24.9, 114.2, 23.7], { fill: T.fade(P.lead, 0.3), stroke: '#7c7f86', lw: 'hair' });
    T.elev(g, 118, 2.4, 125, 13.5, { far: 0.5 }); T.crenel(g, 118, 125, 13.5, 0.9, { far: 0.5, m: 1.4, c: 0.8 });
    T.elev(g, 104, 2.4, 108, 9.5, { far: 0.45 }); g.path(function (c) { K.archPath(c, 106, 4.4, 1.9, 1.0, 2.0, 'pointed'); }, { fill: '#8d8a80', stroke: '#7c7f86', lw: 'hair' });
    // outer curtain running north from the Byward and the Lion Tower's far side wall are implied by the far moat bank
    g.rect(61, 1.2, 31, 1.3, { fill: T.fade(P.grass, 0.5) }); g.rect(13, -0.2, 0.01, 0.01, P.rag);
    // Byward postern beyond (the "court gate"), with its own little bridge to the wharf
    g.rect(96, 2.45, 4, 0.01, P.rag);
    // Lion Tower: far (north) half of the D-shaped wall in elevation, timber dens and the keeper's house against it
    T.elev(g, 15.6, y, 38.4, PW.ltTop, { color: P.ragSh, course: 0.45, len: 0.95, seed: 33 }); T.crenel(g, 15.6, 38.4, PW.ltTop, 1.0, { color: P.ragSh, m: 1.5, c: 0.8 });
    T.frame(g, 21.4, y, 5.6, 4.2, { stud: 0.45 }); T.tileRoof(g, [21.1, y + 4.2, 24.2, y + 6.2, 27.3, y + 4.2], {}); K.door(g, 22.0, y, 0.9, 1.9, { type: 'plank', color: P.oak }); T.win(g, 24.6, y + 1.2, 1.2, 1.0, {}); T.win(g, 23.6, y + 4.5, 0.8, 0.7, {});
    PW.dens.forEach(function (d) {   // two-storey dens: lower den 2.6…5.0, sleeping loft 5.0…7.2 (arrangement reconstructed)
      g.rect(d[0], y, d[1] - d[0], 4.7, '#3f3a36'); g.rect(d[0], y, d[1] - d[0], 0.25, P.grass);
      g.rect(d[0], y + 2.3, d[1] - d[0], 0.14, P.oak); });
    // keeper's gallery over the dens, from which the hatch ropes are worked
    g.rect(15.6, y + 4.8, 22.8, 0.12, { fill: P.oak, stroke: P.ink, lw: 'hair' }); K.railing(g, 15.8, y + 4.92, 38.2, y + 4.92, { color: P.oak, h: 0.9, posts: 1.9, rails: 1 });
    // viewing step, drinking trough, butcher's block
    g.rect(27.6, y, 5.6, 0.3, { fill: P.caenSh, stroke: P.ink, lw: 'fine' });
  });
  T.pd('back', 'W', { z: -40, name: 'W gate shells', bbox: [2, 2, 105, 17] }, function (g) {
    var y = PW.y, i;
    // gate passages: far walls in shadow; chambers over the gates
    g.rect(3.5, y, 4, 3.6, mix(P.ragSh, '#1c2536', 0.25));
    g.rect(13, y, 2.6, 3.4, mix(P.ragSh, '#1c2536', 0.25)); g.rect(38.4, y, 2.6, 3.4, mix(P.ragSh, '#1c2536', 0.25));
    [[PW.mt0, PW.mt1, 7.4, 11.0, PW.mtTop], [PW.bw0, PW.bw1, PW.bwF, PW.bwC, PW.bwTop]].forEach(function (t, k) {
      g.rect(t[0], y, t[1] - t[0], t[2] - 0.5 - y, mix(P.ragSh, '#1c2536', 0.22)); if (g.px > 8) K.ashlar(g, t[0] + 1, y, t[1] - t[0] - 2, t[2] - 1.2 - y, { color: mix(P.ragSh, '#1c2536', 0.22), course: 0.42 });
      K.room(g, t[0] + 1.3, t[2], t[1] - t[0] - 2.2, t[3] - t[2], { wall: P.plaster, ceil: 0.3 }); K.planks(g, t[0] + 1.3, t[2] - 0.04, t[1] - t[0] - 2.2, 0.08, { color: P.oak });
      g.rect(t[0] + 0.8, t[4] - 1.0, t[1] - t[0] - 1.6, 0.9, { fill: P.ragSh, stroke: P.ink, lw: 'hair' });
      // stone bench in the passage, murder holes in the vault
      g.rect(t[0] + 5, y, 2.2, 0.46, { fill: P.caenSh, stroke: P.ink, lw: 'fine' }); if (g.px > 10) for (i = 0; i < 3; i++) g.rect(t[0] + 3 + i * 1.6, t[2] - 0.75, 0.3, 0.25, '#2f2c33');
    });
    // Byward first-floor hall: the wall painting of the 1390s on a green ground powdered with gold lions, fleurs-de-lis and popinjays
    var x0 = 97.4, w = 4.6, yb = PW.bwF + 0.7;
    g.rect(x0, yb, w, 2.6, '#3f6a4a'); g.rect(x0, yb, w, 2.6, { fill: '#1c2536', alpha: 0.12 });
    if (g.px > 9) { var r = XS.rand(77); for (i = 0; i < 46; i++) g.rect(x0 + 0.15 + (i % 12) * 0.38, yb + 0.15 + ((i / 12) | 0) * 0.62 + (i % 2) * 0.2, 0.09, 0.12, '#d8b24a'); }
    g.rect(x0 + 2.1, yb + 0.5, 0.12, 1.6, '#e8dcc0'); g.rect(x0 + 1.8, yb + 1.6, 0.72, 0.1, '#e8dcc0');                       // the Crucifixion, intact but soot-dimmed
    [[0.7, '#b3262a'], [1.35, '#2f4f9a'], [2.95, '#b3262a'], [3.7, '#d9d2bc']].forEach(function (f) { g.rrect(x0 + f[0], yb + 0.3, 0.34, 1.25, 0.12, f[1]); g.circle(x0 + f[0] + 0.17, yb + 1.72, 0.14, '#e8c9a8'); if (g.px > 20) g.circle(x0 + f[0] + 0.17, yb + 1.74, 0.2, { stroke: '#d8b24a', lw: 'hair' }); });
    g.rect(x0, yb, w, 2.6, { stroke: P.ink, lw: 'hair' });
    for (i = 0; i < 8; i++) g.rect(93.8 + i * 1.25, PW.bwC - 0.3, 0.22, 0.3, { fill: i % 2 ? '#9a2f2a' : '#3f6a4a', stroke: P.ink, lw: 'hair' });   // painted ceiling beams
    g.rect(96.5, PW.bwF, 0.14, 2.4, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(96.5, PW.bwF + 2.3, 0.14, 1.7, { fill: P.oak, alpha: 0.5 });        // timber screen dividing the room
    K.room(g, 51.3, 7.4, 8.8, 3.6, { wall: P.plaster, ceil: 0.3 }); T.win(g, 55, 8.4, 0.5, 1.3, { arch: true });
  });
  T.pd('front', 'W', { name: 'cut:W gates', bbox: [2, -5.2, 105, 17.2] }, function (g) {
    var y = PW.y, i;
    // Lion Gate: small gate tower 4 m deep, 9 m high, gate arch cut at the crown
    g.path(function (c) { c.moveTo(3.5, y + 3.6); c.lineTo(7.5, y + 3.6); c.lineTo(7.5, y + 8.2); c.lineTo(7.0, y + 8.2); c.lineTo(7.0, y + 7.2); c.lineTo(4.0, y + 7.2); c.lineTo(4.0, y + 8.2); c.lineTo(3.5, y + 8.2); c.closePath(); }, { cut: 'twRag' });
    g.rect(6.5, -5, 1.0, 5 + y - 0.0, { cut: 'twRag', lw: 'obj' });
    // Lion Tower barbican walls (2.6 m thick), each cut through its gate arch
    [[13, 15.6], [38.4, 41]].forEach(function (w) { g.rect(w[0], y + 3.4, 2.6, PW.ltTop - y - 3.4, { cut: 'twRag' }); g.rect(w[0] === 13 ? 13 : 40.4, PW.ltTop, 0.6, 1.3, { cut: 'twRag' }); g.rect(w[0], -5, 2.6, 5 + y, { cut: 'twRag' }); g.rect(w[0], y + 3.4, 2.6, 0.35, { cut: 'twCaen', lw: 'fine' }); });
    g.rect(15.6, -5, 22.8, 5 + y - 0.2, { cut: 'twFill', lw: 'fine' }); g.rect(15.6, y - 0.2, 22.8, 0.2, { fill: '#8a7a5c', stroke: P.ink, lw: 'fine' });   // court: beaten earth on fill
    // causeway on arches to the inner drawbridge pit
    g.path(function (c) { c.moveTo(41, -5); c.lineTo(41, y); c.lineTo(45, y); c.lineTo(45, -5); c.lineTo(44.2, -5); c.lineTo(44.2, 0.3); c.quadraticCurveTo(43, 1.9, 41.8, 0.3); c.lineTo(41.8, -5); c.closePath(); }, { cut: 'twRag' });
    // Middle Tower and Byward Tower (c. 1280): twin drums seen as one in section; passage, portcullis groove, chamber over the gate, leads
    [[PW.mt0, PW.mt1, 7.4, 11.0, PW.mtTop, PW.mtPc], [PW.bw0, PW.bw1, PW.bwF, PW.bwC, PW.bwTop, PW.bwPc]].forEach(function (t, k) {
      var a = t[0], b = t[1], f = t[2], cl = t[3], top = t[4], pc = t[5];
      g.rect(a, -5, b - a, 5 + y - 0.18, { cut: 'twRag' }); g.rect(a, y - 0.18, b - a, 0.18, { fill: P.cobble, stroke: P.ink, lw: 'fine' });
      // front (west) wall above the arch with the groove; the vault and floor; the rear wall
      g.path(function (c) { c.moveTo(a, y + 3.6); c.lineTo(pc, y + 3.6); c.lineTo(pc, f + 2.6); c.lineTo(a + 1.3, f + 2.6); c.lineTo(a + 1.3, top - 1.3); c.lineTo(a + 0.6, top - 1.3); c.lineTo(a + 0.6, top); c.lineTo(a, top); c.closePath(); }, { cut: 'twRag' });
      g.path(function (c) { c.moveTo(pc + 0.35, y + 3.6); c.quadraticCurveTo((pc + b) / 2, y + 4.6, b, y + 3.7); c.lineTo(b, f); c.lineTo(pc + 0.35, f); c.closePath(); }, { cut: 'twRag' });
      g.rect(a + 1.3, cl, b - a - (k ? 1.7 : 2.2), 0.3, { cut: 'twOak' });
      g.rect(a + 1.3, top - 1.6, b - a - 2.6, 0.3, { cut: 'twLead' });
      if (k) { g.rect(b - 0.4, f, 0.4, top - 1.6 - f, { cut: 'twOak' }); g.rect(b - 0.9, top - 1.3, 0.9, 0.3, { cut: 'twRag', lw: 'fine' }); }     // Byward: timber-framed rear wall (Tudor)
      else { g.rect(b - 0.9, f, 0.9, top - f, { cut: 'twRag' }); }
      g.rect(a, y + 3.6, pc - a, 0.35, { cut: 'twCaen', lw: 'fine' });
    });
    // stone bridge over the west moat: three pointed arches of 7 m on 2.4 m piers
    g.path(function (c) {
      var x = 61, k; c.moveTo(61, -5); c.lineTo(61, y); c.lineTo(87, y); c.lineTo(87, -5);
      for (k = 2; k >= 0; k--) { var x1 = 86.9 - k * 0 - (2 - k) * 9.4, x0 = x1 - 7; c.lineTo(x1, -5); c.lineTo(x1, -1.2); c.quadraticCurveTo(x1 - 0.6, 1.2, x1 - 3.5, 1.9); c.quadraticCurveTo(x0 + 0.6, 1.2, x0, -1.2); c.lineTo(x0, -5); }
      c.closePath(); }, { cut: 'twRag' });
    g.rect(61, y - 0.16, 26, 0.16, { fill: P.cobble, stroke: P.ink, lw: 'fine' });
    g.rect(104, -5, 0.01, 0.01, P.rag);
  });
  T.pd('back', 'W', { z: -30, name: 'W bridge parapet beyond', bbox: [40, 2.4, 92, 3.8] }, function (g) {
    g.rect(41, PW.y, 4, 1.0, { fill: P.ragSh, stroke: P.ink, lw: 'hair' }); g.rect(61, PW.y, 26, 1.0, { fill: P.ragSh, stroke: P.ink, lw: 'hair' }); if (g.px > 8) K.ashlar(g, 61, PW.y, 26, 1.0, { color: P.ragSh, course: 0.33 });
  });

  /* =====================================================================================
     SECTION B–B
     ===================================================================================== */
  T.pd('back', 'B', { z: -60, name: 'B ground + shells', bbox: [-2, -8, 64, 24] }, function (g) {
    var i, x;
    g.poly([-2, -8, 64, -8, 64, 6.0, 25, 6.0, 25, 2.6, -2, 2.6], { cut: 'twMade', stroke: false }); g.polyline([[-2, 2.6], [0, 2.6]], { stroke: P.ink, lw: 'obj' }); g.line(62, 6, 64, 6, { stroke: P.ink, lw: 'obj' });
    // Garden Tower cut ACROSS its passage: vault, chamber over, the windlass seen end-on (drawn in z-lower)
    g.path(function (c) { K.archPath(c, 4.7, 6.4, 3.6, 1.8, 3.0, 'pointed'); }, { fill: mix(P.ragSh, '#1c2536', 0.3) }); g.rect(2.9, PB.gtF, 3.6, 0.12, P.cobble);
    K.room(g, 1.4, 9.8, 6.7, 7.2, { wall: P.plaster, ceil: 0.35 }); g.rect(1.4, 9.8, 6.7, 0.07, '#a8553c');
    T.win(g, 4.4, 12.6, 0.7, 1.6, { arch: true });
    // Wakefield Tower: lower guardroom with a ring of posts carrying the floor; upper octagonal chamber with deep embrasures; timber ceiling (not the 19th-c. vault)
    K.room(g, PB.wi0, PB.wkF0, PB.wi1 - PB.wi0, PB.wkC0 - PB.wkF0, { wall: '#a39d8a', ceil: 0.4, floor: '#8a8472' }); if (g.px > 8) K.ashlar(g, PB.wi0, PB.wkF0 + 0.08, 9.1, 5.0, { color: '#a39d8a', course: 0.45 });
    [13.9, 16.2, 18.4, 20.6].forEach(function (px) { g.rect(px - 0.13, PB.wkF0, 0.26, 5.1, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.poly([px - 0.5, 8.1, px + 0.5, 8.1, px + 0.25, 7.8, px - 0.25, 7.8], { fill: P.oak, stroke: P.ink, lw: 'hair' }); });
    g.rect(PB.wi0, 8.1, 9.1, 0.3, { fill: P.oakDk, stroke: P.ink, lw: 'fine' });
    K.room(g, PB.wi0, PB.wkF1, 9.1, PB.wkC1 - PB.wkF1, { wall: P.plaster, ceil: 0.5, floor: P.oak });
    [[13.6, 1.5], [16.5, 1.6], [19.4, 1.5]].forEach(function (e) { g.rect(e[0], 9.9, e[1], 4.0, '#d9d0b6'); g.sector(e[0] + e[1] / 2, 13.9, e[1] / 2, 0, PI, '#d9d0b6'); T.win(g, e[0] + e[1] / 2 - 0.25, 10.9, 0.5, 1.9, { arch: true, fill: '#9fc0cc' }); g.rect(e[0], 9.9, e[1], 0.5, { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); });
    for (i = 0; i < 7; i++) g.rect(13.1 + i * 1.35, 16.2, 0.24, 0.4, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    g.rect(21.8, 9.0, 1.4, 4.0, '#d9d0b6'); g.rect(22.9, 10.2, 0.3, 1.6, '#9fc0cc'); g.rect(21.8, 9.0, 1.4, 0.07, '#a8553c');           // the oratory recess with its tiled floor
    // privy chamber link (two storeys, reconstruction)
    K.room(g, 25.4, 6.0, 3.2, 4.2, { wall: P.plaster }); K.room(g, 25.4, 10.6, 3.2, 4.0, { wall: P.plaster }); T.win(g, 26.6, 11.8, 0.7, 1.4, {});
    // GREAT HALL: far (north) wall with tall two-light windows, some panes boarded; rain-stained plaster; the far roof slope up to the ridge
    g.rect(29.8, PB.hF, 22.4, PB.hPl - PB.hF, '#e2d8bf');
    if (g.px > 6) { var r = XS.rand(55), c = g.ctx; c.beginPath(); for (i = 0; i < 40; i++) { x = 30 + r() * 22; var yy = PB.hPl - r() * 1.5; c.moveTo(x, yy); c.lineTo(x + (r() - 0.5) * 0.2, yy - 1 - r() * 3); } g.paint({ stroke: '#b9ab8c', lw: 'fine', alpha: 0.8 }); }
    g.poly([29.8, PB.hPl, 52.2, PB.hPl, 52.2, PB.hR, 29.8, PB.hR], '#7a6548'); if (g.px > 5) { for (x = 30.4; x < 52.2; x += 0.8) g.line(x, PB.hPl, x, PB.hR, { stroke: '#5a4a34', lw: 'fine' }); for (i = 1; i < 4; i++) g.line(29.8, PB.hPl + i * 1.8, 52.2, PB.hPl + i * 1.8, { stroke: '#8f7a58', lw: 'fine' }); }
    [[31.6, 0], [36.2, 1], [41.0, 0], [45.8, 2], [49.0, 0]].forEach(function (w) { [0, 0.75].forEach(function (o, k) { T.win(g, w[0] + o, 8.2, 0.62, 3.0, { arch: true, fill: (w[1] === 1 && k) || w[1] === 2 ? '#8a7350' : '#a9c4cc' }); }); });
    g.rect(29.8, PB.hF, 22.4, 0.08, '#9a927c');
    g.rect(29.8, PB.hF, 3.2, 0.3, { fill: '#b9a67c', stroke: P.ink, lw: 'fine' });                                                     // dais
    g.rect(50.4, PB.hF, 0.14, 3.2, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(50.4, PB.hF + 2.2, 1.8, 1.0, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(50.4, PB.hF, 1.8, 2.2, '#5d4f3c');   // screens
    // services: buttery and pantry doors; kitchen: open to the roof, the great hearth on the east wall
    K.room(g, 53.2, PB.hF, 2.6, 5.6, { wall: P.plaster }); K.door(g, 53.5, PB.hF, 0.85, 1.9, { type: 'plank', color: P.oak, arch: true }); K.door(g, 54.7, PB.hF, 0.85, 1.9, { type: 'plank', color: P.oak, arch: true });
    g.rect(56.3, PB.kF, 5.3, 8.4, '#cdbfa4'); g.rect(56.3, PB.kF, 5.3, 8.4, { fill: '#1c2536', alpha: 0.1 }); g.rect(56.3, PB.kF, 5.3, 0.08, '#8a8472');
    g.poly([56.3, 12.0, 61.6, 12.0, 61.6, 14.4, 59, 14.4, 56.3, 12.4], '#6b5a44');
    g.rect(56, PB.kF + 0.9, 0.3, 0.9, '#8a7a5c');                                                                                       // dresser hatch to the screens passage
  });
  T.pd('front', 'B', { name: 'cut:B', bbox: [-0.5, -1, 62.5, 24] }, function (g) {
    var i;
    // Garden Tower across the passage
    g.path(function (c) { c.moveTo(0, 0); c.lineTo(2.9, 0); c.lineTo(2.9, 6.4); c.quadraticCurveTo(3.6, 8.0, 4.7, 8.2); c.quadraticCurveTo(5.8, 8.0, 6.5, 6.4); c.lineTo(6.5, 0); c.lineTo(9.5, 0); c.lineTo(9.5, 9.8); c.lineTo(0, 9.8); c.closePath(); }, { cut: 'twRag' });
    g.rect(0, 9.8, 1.4, 7.5, { cut: 'twRag' }); g.rect(8.1, 9.8, 1.4, 7.5, { cut: 'twRag' }); g.rect(0, 17.3, 0.6, 1.1, { cut: 'twRag' }); g.rect(8.9, 17.3, 0.6, 1.1, { cut: 'twRag' }); g.rect(1.4, 17.0, 6.7, 0.3, { cut: 'twLead' });
    // Wakefield Tower (c. 1220–40): round, 15.5 m, walls 3.2 m at the base
    g.path(function (c) { c.moveTo(9.5, 0); c.lineTo(25, 0); c.lineTo(25, 20); c.lineTo(24.4, 20); c.lineTo(24.4, 18.6); c.lineTo(23.2, 18.6); c.lineTo(23.2, 9.0); c.lineTo(21.8, 9.0); c.lineTo(21.8, 13); c.lineTo(23.2, 13); c.lineTo(23.2, 18.6); c.lineTo(21.8, 16.9); c.lineTo(21.8, 8.4); c.lineTo(21.8, 3.0); c.lineTo(12.7, 3.0); c.lineTo(12.7, 5.0); c.lineTo(9.5, 5.0); c.closePath(); }, { cut: 'twRag' });
    g.path(function (c) { c.moveTo(9.5, 7.2); c.lineTo(12.7, 7.2); c.lineTo(12.7, 16.9); c.lineTo(11.3, 18.6); c.lineTo(10.1, 18.6); c.lineTo(10.1, 20); c.lineTo(9.5, 20); c.closePath(); }, { cut: 'twRag' });
    g.rect(21.8, 13, 1.4, 5.6, { cut: 'twRag' });
    g.rect(12.7, 8.4, 9.1, 0.6, { cut: 'twOak' }); g.rect(11.3, 16.6, 11.9, 0.3, { cut: 'twOak' }); g.rect(11.3, 18.3, 11.9, 0.3, { cut: 'twLead' });
    // link and great hall: gable walls cut, the ridge seen as a line with its smoke louvre
    g.rect(25, 2.6, 0.5, 12.4, { cut: 'twRag' }); g.rect(25.4, 10.2, 3.2, 0.4, { cut: 'twOak' }); g.poly([25, 15, 29, 15, 29, 14.6, 25.5, 14.6], { cut: 'twTile' }); g.rect(25, 5.6, 4, 0.4, { cut: 'twRag', lw: 'fine' });
    g.path(function (c) { c.moveTo(29, 5.2); c.lineTo(29.8, 5.2); c.lineTo(29.8, 19.2); c.lineTo(29, 19.9); c.closePath(); }, { cut: 'twRag' });
    g.path(function (c) { c.moveTo(52.2, 5.2); c.lineTo(53.2, 5.2); c.lineTo(53.2, 19.9); c.lineTo(52.2, 19.2); c.lineTo(52.2, 9.0); c.lineTo(53.2, 9.0); c.lineTo(53.2, 6.2); c.lineTo(52.2, 6.2); c.closePath(); }, { cut: 'twRag' });
    g.poly([29, 19.9, 53.2, 19.9, 53.2, 19.55, 29, 19.55], { cut: 'twTile' }); g.rect(29.8, 5.8, 22.4, 0.4, { cut: 'tile', lw: 'fine' });
    g.rect(40.2, 19.9, 1.6, 1.0, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.poly([39.9, 20.9, 41, 21.7, 42.1, 20.9], { fill: P.lead, stroke: P.ink, lw: 'fine' }); if (g.px > 8) for (i = 0; i < 4; i++) g.line(40.3, 20.05 + i * 0.22, 41.7, 20.05 + i * 0.22, { stroke: P.ink, lw: 'hair' });
    // services and kitchen
    g.rect(53.2, 11.8, 2.8, 0.3, { cut: 'twOak' }); g.poly([53.2, 12.5, 56.3, 12.5, 56.3, 12.1, 53.2, 12.1], { cut: 'twTile' });
    g.rect(56, 5.2, 0.3, 1.7, { cut: 'twBrick' }); g.rect(56, 7.8, 0.3, 4.4, { cut: 'twBrick' }); g.rect(56.3, 5.6, 5.3, 0.4, { cut: 'tile', lw: 'fine' });
    g.path(function (c) { c.moveTo(61.6, 5.2); c.lineTo(62.4, 5.2); c.lineTo(62.4, 19); c.lineTo(61.2, 19); c.lineTo(61.2, 14.4); c.lineTo(61.6, 12.2); c.lineTo(61.6, 8.3); c.lineTo(61.9, 8.3); c.lineTo(61.9, 6.0); c.lineTo(61.6, 6.0); c.closePath(); }, { cut: 'twBrick' });
    g.poly([56, 12.2, 61.2, 14.5, 61.2, 14.15, 56, 11.85], { cut: 'twTile' });
  });

  /* =====================================================================================
     DETAIL C — Beauchamp Tower (c. 1281), brick-lined
     ===================================================================================== */
  T.pd('back', 'C', { z: -60, name: 'C ground + shells', bbox: [-2, -8, 20, 24] }, function (g) {
    g.poly([-2, -8, 20, -8, 20, PC.gIn, 13, PC.gIn, 1, PC.gOut, -2, PC.gOut], { cut: 'twMade', stroke: false }); g.line(-2, PC.gOut, 1, PC.gOut, { stroke: P.ink, lw: 'obj' }); g.line(13, PC.gIn, 20, PC.gIn, { stroke: P.ink, lw: 'obj' });
    g.rect(13, PC.gIn - 0.12, 7, 0.12, P.grass);
    // curtain wall running north beyond, with its wall-walk
    T.elev(g, 13, PC.gIn, 20, PC.walk, { far: 0.35 }); T.crenel(g, 13, 20, PC.walk + 0.0, 1.5, { far: 0.35, m: 1.5, c: 0.8 });
    for (var k = 0; k < 3; k++) { var f = PC.f[k], c = PC.c[k];
      g.rect(PC.in0, f, 7.2, c - f, mix(P.brick, '#e0d0b8', 0.45)); if (g.px > 8) K.bricks(g, PC.in0, f, 7.2, c - f, { color: mix(P.brick, '#e0d0b8', 0.45) });
      g.shade(PC.in0, c - 0.3, 7.2, 0.3, 0.16); g.rect(PC.in0, f, 7.2, 0.07, k ? P.oak : '#9a927c');
      // deep window recess on the far wall, fireplace, garderobe door
      g.rect(5.0, f + 0.8, 1.3, 2.0, '#d9d0b6'); g.sector(5.65, f + 2.8, 0.65, 0, PI, '#d9d0b6'); g.rect(5.5, f + 1.3, 0.3, 1.3, '#9fc0cc');
      g.rect(8.0, f, 1.4, 1.5, { fill: P.caen, stroke: P.ink, lw: 'fine' }); g.rect(8.2, f, 1.0, 1.1, '#3a3028');
      g.rect(10.6, f, 0.5, 2.0, '#6f6a5c'); }
    g.rect(11.0, PC.gIn, 1.6, 12.2, '#b3ad9a'); g.rect(11.72, PC.gIn, 0.2, 12.4, { fill: P.caen, stroke: P.ink, lw: 'hair' });
    for (var s = 0; s < 8; s++) { var y0 = PC.gIn + s * 1.45, far = s % 2 === 0; g.poly(far ? [11, y0, 12.6, y0 + 1.45, 12.6, y0 + 1.15, 11, y0 - 0.3] : [12.6, y0, 11, y0 + 1.45, 11, y0 + 1.15, 12.6, y0 - 0.3], { fill: far ? '#d9d2bc' : '#7d7868', stroke: P.ink, lw: 'hair' }); }
    g.rect(13, PC.gIn, 0.01, 0.01, P.rag);
  });
  T.pd('front', 'C', { name: 'cut:C', bbox: [-0.5, 3, 13.5, 23] }, function (g) {
    // D-shaped shell: the curved west wall projects 5.5 m beyond the curtain; brick lining shown as an inner leaf
    g.path(function (c) { c.moveTo(0.6, 4.0); c.lineTo(3.4, 4.0); c.lineTo(3.4, 9.0); c.lineTo(3.4, 20.9); c.lineTo(1.7, 20.9); c.lineTo(1.7, 22.4); c.lineTo(1.0, 22.4); c.lineTo(1.0, 6.5); c.lineTo(0.6, 6.5); c.closePath(); }, { cut: 'twRag' });
    g.rect(3.1, 9.0, 0.3, 11.6, { cut: 'twBrick', lw: 'fine' });
    [[12.6, 13.0], [17.0, 17.4]].forEach(function (f) { g.rect(3.4, f[0], 7.6, f[1] - f[0], { cut: 'twOak' }); });
    g.rect(3.4, 20.6, 9.2, 0.3, { cut: 'twLead' }); g.rect(3.4, 8.6, 7.6, 0.4, { cut: 'twRag', lw: 'fine' });
    // east side: vice (stair turret) 10.6…13.0 with a door at every floor
    [[11.0, 13.0], [15.0, 17.4], [19.4, 20.9]].forEach(function (s, k) { g.rect(10.6, s[0], 0.4, s[1] - s[0], { cut: 'twRag' }); });
    g.path(function (c) { c.moveTo(12.6, 11.2); c.lineTo(13, 11.2); c.lineTo(13, 22.4); c.lineTo(12.3, 22.4); c.lineTo(12.3, 20.9); c.lineTo(12.6, 20.9); c.closePath(); }, { cut: 'twRag' });
    g.rect(10.6, 6.0, 2.4, 3.0, { cut: 'twRag', lw: 'obj' }); g.rect(13, 16.3, 0.01, 0.01, P.rag);
  });

  /* =====================================================================================
     KEY PLAN (1:7; north to the right; west up) and TITLE BLOCK
     ===================================================================================== */
  S.back({ z: -50, name: 'key plan', bbox: [170, -66, 226, -26] }, function (g) {
    var X = function (n) { return 173.5 + (n + 18) / 7; }, Y = function (e) { return -47.5 - e / 7; }, ink = { stroke: P.ink, lw: 'fine' };
    function box(e0, e1, n0, n1, st) { g.rect(X(n0), Y(e1), (n1 - n0) / 7, (e1 - e0) / 7, st); }
    g.push(); g.clipRect(170.3, -65.7, 55.4, 39.4);
    g.rect(170, -66, X(0) - 170, 40, '#b9c9bd');                                                           // Thames
    g.rrect(X(24), Y(160), (249 - 24) / 7, (160 + 125) / 7, 4, { fill: '#a9bcae', stroke: P.ink, lw: 'hair' });       // moat
    box(-170, 130, 0, 24, { fill: '#d9d2bc', stroke: P.ink, lw: 'hair' });                                 // wharf
    g.rrect(X(46), Y(118), (209 - 46) / 7, (118 + 75) / 7, 2.2, { fill: '#d6cba8', stroke: P.ink, lw: 'obj' });       // outer curtain / outer ward (Mint shaded)
    g.rrect(X(56), Y(105), (193 - 56) / 7, (105 + 60) / 7, 1.6, { fill: '#e9e2c6', stroke: P.ink, lw: 'obj' });       // inner curtain
    box(-18, 19, 31, 46, { fill: '#b9a67c', stroke: P.ink, lw: 'fine' }); box(-5, 5, 56, 67, { fill: '#b9a67c', stroke: P.ink, lw: 'fine' });
    g.circle(X(62), Y(14), 15.5 / 14, { fill: '#b9a67c', stroke: P.ink, lw: 'fine' }); box(26, 50, 58, 75, { fill: '#c9b78e', stroke: P.ink, lw: 'hair' }); box(53, 59, 58, 75, { fill: '#c9b78e', stroke: P.ink, lw: 'hair' });
    box(-65, -55, 54, 64, { fill: '#b9a67c', stroke: P.ink, lw: 'hair' }); box(-58, -35, 60, 68, { fill: '#c9b78e', stroke: P.ink, lw: 'hair' }); box(-58, -50, 68, 82, { fill: '#c9b78e', stroke: P.ink, lw: 'hair' });
    box(-66, -53, 122, 134, { fill: '#b9a67c', stroke: P.ink, lw: 'hair' }); box(17, 53, 100, 132.6, { fill: '#f1ecd9', stroke: P.ink, lw: 'obj' });
    box(-45, -22, 172, 188.5, { fill: '#c9b78e', stroke: P.ink, lw: 'hair' }); box(-66, -54, 186, 198, { fill: '#b9a67c', stroke: P.ink, lw: 'hair' });
    box(-82, -70, 46, 56, { fill: '#b9a67c', stroke: P.ink, lw: 'hair' }); box(-137, -126, 46, 56, { fill: '#b9a67c', stroke: P.ink, lw: 'hair' }); g.circle(X(52), Y(-160), 2, { fill: '#b9a67c', stroke: P.ink, lw: 'hair' });
    box(-93, -87, 296, 302, { fill: '#8a6a44', stroke: P.ink, lw: 'hair' });
    // cut lines: A–A stepped (arrowheads pointing WEST = up), B–B, detail W path
    var cl = { stroke: '#9a2f2a', lw: 'obj', dash: [9, 3, 2, 3] };
    g.polyline([[X(-14), Y(0)], [X(80), Y(0)], [X(80), Y(45)], [X(150), Y(45)], [X(150), Y(-25)], [X(255), Y(-25)]], cl);
    [[-10, 0], [252, -25], [115, 45]].forEach(function (a) { g.poly([X(a[0]) - 0.5, Y(a[1]) + 0.2, X(a[0]) + 0.5, Y(a[1]) + 0.2, X(a[0]), Y(a[1]) + 1.5], '#9a2f2a'); });
    g.polyline([[X(62), Y(-5)], [X(62), Y(59)]], { stroke: '#2f4f9a', lw: 'obj', dash: [9, 3, 2, 3] }); g.polyline([[X(60), Y(-185)], [X(52), Y(-160)], [X(51), Y(-131)], [X(51), Y(-70)]], { stroke: '#3f7a4f', lw: 'obj', dash: [5, 3] });
    var tx = { size: 0.85, fill: P.ink, minPx: 5, baseline: 'middle' };
    g.text('A', X(-12), Y(0) + 2.2, Object.assign({}, tx, { fill: '#9a2f2a', weight: 700, size: 1.2, align: 'center' })); g.text('A', X(254), Y(-25) + 2.2, Object.assign({}, tx, { fill: '#9a2f2a', weight: 700, size: 1.2, align: 'center' }));
    g.text('B', X(62) + 0.8, Y(59), Object.assign({}, tx, { fill: '#2f4f9a', weight: 700 })); g.text('W', X(60), Y(-185) + 1.2, Object.assign({}, tx, { fill: '#3f7a4f', weight: 700 })); g.text('C', X(128), Y(-72), Object.assign({}, tx, { weight: 700 }));
    g.text('THAMES', 171.7, -46, Object.assign({}, tx, { rot: PI / 2, align: 'center', size: 0.9, spacing: 0.2 })); g.text('White Tower', X(116), Y(35), Object.assign({}, tx, { align: 'center', size: 0.7 })); g.text('TOWER HILL', X(262), -46, Object.assign({}, tx, { rot: PI / 2, align: 'center', size: 0.8 }));
    g.text('moat', X(228), Y(60), Object.assign({}, tx, { align: 'center', size: 0.7 })); g.text('wharf', X(12), Y(100), Object.assign({}, tx, { align: 'center', size: 0.6, rot: PI / 2 }));
    g.pop();
    // north arrow
    g.line(219, -62.5, 224, -62.5, { stroke: P.ink, lw: 'obj' }); g.poly([224, -62.0, 225.2, -62.5, 224, -63.0], P.ink); g.text('N', 221.5, -61.3, { size: 1.0, align: 'center', fill: P.ink, weight: 700, minPx: 5 });
  });
  S.back({ z: -50, name: 'title block', bbox: [238, -66, 322, -23] }, function (g) {
    var x0 = 241, i;
    g.rect(238, LR.pBot, 84, LR.pTop - LR.pBot + 3, P.panel);
    g.text('THE TOWER OF LONDON', x0, -30.5, { size: 4.2, fill: P.ink, font: 'display', weight: 700, fit: 78, minPx: 3, align: 'left' });
    g.text('the tenth of June 1540', x0, -36.3, { size: 2.4, fill: '#7a1f2e', font: 'display', fit: 78, minPx: 4, align: 'left' });
    g.text('Section A–A looking west  ·  1 : 1 in metres', x0, -40.4, { size: 1.5, fill: P.ink, fit: 78, minPx: 4, align: 'left' });
    g.line(x0, -42.4, 319, -42.4, { stroke: P.ink, lw: 'fine' });
    // 0–50 m scale bar with 5 m ticks, and a man 1.7 m tall
    for (i = 0; i < 10; i++) g.rect(x0 + i * 5, -47.6, 5, 0.9, { fill: i % 2 ? P.panel : P.ink, stroke: P.ink, lw: 'fine' });
    for (i = 0; i <= 50; i += 10) g.text(String(i), x0 + i, -49.3, { size: 1.0, align: 'center', fill: P.ink, minPx: 4 }); g.text('metres', x0 + 52, -47.2, { size: 1.0, fill: P.ink, minPx: 4, align: 'left' });
    K.person(g, x0 + 64, -47.6, { costume: T.cos.warder(3), pose: 'stand', facing: -1 }); g.text('a man, 1.7 m', x0 + 65.2, -46.8, { size: 0.8, fill: P.ink, minPx: 5, align: 'left' });
    g.line(x0, -51.4, 319, -51.4, { stroke: P.ink, lw: 'hair' });
    // legend
    g.rect(x0, -54.6, 3.2, 1.6, { cut: 'twRag', lw: 'fine' }); g.text('cut by the section plane: stone, brick, oak, lead', x0 + 4.4, -53.8, { size: 0.95, fill: P.ink, baseline: 'middle', minPx: 4, align: 'left' });
    g.rect(x0, -57.4, 3.2, 1.6, { fill: T.fade(P.rag, 0.45), stroke: '#7c7f86', lw: 'hair' }); g.text('paler = beyond the plane (everything to the west)', x0 + 4.4, -56.6, { size: 0.95, fill: P.ink, baseline: 'middle', minPx: 4, align: 'left' });
    g.text('solid = certain or standing fabric  ·  (recon) items are reasoned reconstructions', x0, -59.8, { size: 0.95, fill: P.ink, baseline: 'middle', fit: 78, minPx: 4, align: 'left' });
    g.text('see the notes on each label; levels and most lengths are estimates fitted to a few secure dimensions', x0, -61.8, { size: 0.8, fill: P.ink, baseline: 'middle', fit: 78, minPx: 5, alpha: 0.85, align: 'left' });
    g.text('Datum y = 0: Tudor mean high water of spring tides (approx).', x0, -63.4, { size: 0.8, fill: P.ink, baseline: 'middle', fit: 78, minPx: 5, alpha: 0.85, align: 'left' });
    g.text('On section A–A, x to the right = NORTH.', x0, -64.8, { size: 0.8, fill: P.ink, baseline: 'middle', fit: 78, minPx: 5, alpha: 0.85, align: 'left' });
  });
});
