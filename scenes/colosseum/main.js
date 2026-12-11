/* ============================================================================================
   COLOSSEUM — Amphitheatrum Flavium, a games day c. AD 108.   Section one bay east of the short axis, looking west.
   x = 0 arena centre, y = 0 arena sand / ground-floor paving. -x = SOUTH (stair bay), +x = NORTH (passage bay).
   main.js        : namespace XS.sc_colosseum (ALL geometry + helpers), sky, geology, the cut structure (poché)
   far-bowl.js    : everything beyond the cut inside the bowl (seat bands, crowd texture, colonnade, boxes)
   shells.js      : interiors seen behind the voids (corridors, piers, stairs beyond), hypogeum shell
   exterior.js    : piazza, Meta Sudans, stalls, hills and background buildings
   mech-hypogeum.js : lifts, capstans, pegma, trapdoors, lamps, hypogeum fittings and crews
   mech-velarium.js : masts, ropes, cloth, shade, windlasses, sailors, water/drain flows
   z-arena.js     : arena: gladiators, referees, band, beasts, and the action choreography
   people-cavea.js: spectators on the cut, boxes, reactions
   people-circ.js : corridors, stairs, piazza people, stories
   labels.js      : hotspots and zone captions
   ============================================================================================ */
(function () {
  var C = XS.sc_colosseum = {};
  var CD = XS.cutDefs;
  CD.cxTrav = { base: '#8f8468', mark: '#c4b694', kind: 'diag', gap: 8 };
  CD.cxTufa = { base: '#5f574b', mark: '#8d8472', kind: 'diag', gap: 6 };
  CD.cxBrick = { base: '#7a3f28', mark: '#c0683f', kind: 'diag2', gap: 8 };
  CD.cxConc = { base: '#6f6a63', mark: '#a39d92', kind: 'speckle' };
  CD.cxMarble = { base: '#a59f95', mark: '#e6e0d4', kind: 'diag', gap: 10 };
  CD.cxFill = { base: '#686450', mark: '#8f8a70', kind: 'pebble' };
  CD.cxSands = { base: '#b3955c', mark: '#dcc48c', kind: 'dots' };
  CD.cxClay = { base: '#7a6c5c', mark: '#9a8a74', kind: 'stipple' };   /* r3: warm grey-brown clay (the blue-grey dashes read as a lake) */
  CD.cxRubble = { base: '#7b7466', mark: '#aaa291', kind: 'pebble' };

  /* ---------------- palette (dossier 8.4) ---------------- */
  C.col = {
    ink: '#1c2436', trav: '#e8dcc0', travSh: '#c9bb9b', travDk: '#a99c7e', tufa: '#9c8f7a', brick: '#c0683f', mortar: '#e2c9a8',
    marble: '#f1ece2', marbleSh: '#d5cfc2', vein: '#b55a4a', stucco: '#f3ead6', dado: '#a8432f', timber: '#b98a52', timberDk: '#8a6238',
    sand: '#e7cf93', rake: '#d2b877', damp: '#c9ad72', hypo: '#3a3230', lampWall: '#7b5d45', flame: '#ffcf5a',
    linen: '#efe6d0', awnRed: '#a8402e', awnUnder: '#cbbf9f', rope: '#b79f6b', lead: '#6f7781', bronze: '#b0823a', gilt: '#e2b93b',
    skyTop: '#9fc6e6', skyLow: '#d9e8ee', basalt: '#55565c', water: '#5fa3b8', drain: '#6b8a78', purple: '#5b2a6b', clavus: '#6a2f5e',
    toga: '#f4efe4', cream: '#e6dcc4', pull: ['#6b5d50', '#7c7a78', '#4f5665', '#8a7558', '#5d5348'],
    stola: ['#e0a52e', '#b8402f', '#4f9c8e', '#7a4f9a', '#6fa7d6'], sailor: '#7f93a6', granite: '#8a8d92', cipollino: '#a9b89a'
  };

  /* ---------------- datum levels and radial structure (dossier 2.1 - 2.5), +x side ---------------- */
  C.Y = { mast: 56.0, top: 48.1, cornice: 47.5, catwalk: 46.3, corbel: 44.2, roof: 42.6, entLo: 41.0, entHi: 42.2, gang: 39.2, styl: 34.6, L4: 33.95,
    summaTop: 30.8, mez3: 28.6, summa0: 23.9, L3: 22.35, mediaTop: 18.92, mez2: 16.9, media0: 11.0, L2: 10.6, imaTop: 8.98, ima0: 5.9, parapet: 4.6,
    pod1: 3.6, pod2: 3.95, pod3: 4.3, sand: 0, deck: -0.15, wallTop: -0.5, piazza: -0.4, mezz: -3.0, hyp: -6.0, drain: -7.6, concB: -10, found: -13 };
  C.X = { arena: 24.0, hyp: 22.8, gal0: 25.0, gal1: 26.3, c4a: 28.6, c4b: 31.0, zB0: 31.9, zB1: 42.4, c3a: 43.3, c3b: 47.3, zA0: 48.2, zA1: 61.3,
    a2a: 63.7, a2b: 68.2, a1a: 70.6, a1b: 75.4, face: 78.0, step: 79.4, boll: 95.5, mast: 78.1, attIn: 75.7, attOut: 77.7, col: 63.1, ring: 12.0 };
  C.R = {   // seat banks: first-row x, y, rows, tread, riser
    ima: { x: 30.0, y: 5.9, n: 8, tr: 0.74, ri: 0.44 }, media: { x: 37.1, y: 11.0, n: 19, tr: 0.70, ri: 0.44 },
    summa: { x: 51.6, y: 23.9, n: 16, tr: 0.62, ri: 0.46 }, wood: { x: 64.6, y: 35.0, n: 11, tr: 0.60, ri: 0.42 }
  };
  /* hypogeum corridors (+x): [name, x0, x1]; walls between them */
  C.HC = { H: [-2.3, 2.3], G: [3.1, 5.5], F: [6.3, 8.7], E: [9.5, 11.9], D: [12.7, 14.9], C: [15.6, 17.4], B: [18.1, 20.9], A: [21.5, 22.8] };
  C.HW = [[2.3, 3.1], [5.5, 6.3], [8.7, 9.5], [11.9, 12.7], [14.9, 15.6], [17.4, 18.1], [20.9, 21.5]];
  /* lifts and platform */
  C.LIFT = { cx: 16.5, x0: 15.7, x1: 17.3, h: 1.1, yLo: -6.0, yHi: -1.9, capX: 19.5, hinge: [13.4, -0.1], leaf: 2.9, leafA: 38.4 * Math.PI / 180, turns: 3.26 };
  C.PEG = { w: 1.85, yLo: -5.35, yHi: -0.15, capX: 4.3, turns: 3.68 };
  C.SUN = 0.53;   // metres sideways (+x) per metre of fall

  /* ---------------- small geometry helpers ---------------- */
  function PB() { this.p = []; }
  PB.prototype.to = function () { for (var i = 0; i < arguments.length; i += 2) this.p.push([arguments[i], arguments[i + 1]]); return this; };
  PB.prototype.arch = function (x0, x1, ys, yc, n) { n = n || 10; for (var i = 0; i <= n; i++) { var a = Math.PI * i / n; this.p.push([(x0 + x1) / 2 - (x1 - x0) / 2 * Math.cos(a), ys + (yc - ys) * Math.sin(a)]); } return this; };
  PB.prototype.rows = function (b, k0, k1) { for (var k = k0; k <= k1; k++) this.p.push([b.x + b.tr * k, b.y + b.ri * k], [b.x + b.tr * (k + 1), b.y + b.ri * k]); return this; };
  PB.prototype.rowsDown = function (b, k1, k0) { for (var k = k1; k >= k0; k--) this.p.push([b.x + b.tr * (k + 1), b.y + b.ri * k], [b.x + b.tr * k, b.y + b.ri * k]); return this; };
  /* stair from (x0,y0) to (x1,y1) with n risers. Ascending: riser first; descending: tread first. */
  PB.prototype.steps = function (x0, y0, x1, y1, n) { var dx = (x1 - x0) / n, dy = (y1 - y0) / n, i; for (i = 1; i <= n; i++) { if (dy > 0) this.p.push([x0 + dx * (i - 1), y0 + dy * i], [x0 + dx * i, y0 + dy * i]); else this.p.push([x0 + dx * i, y0 + dy * (i - 1)], [x0 + dx * i, y0 + dy * i]); } return this; };
  C.PB = function () { return new PB(); };
  C.flat = function (pts, s) { var o = [], i; for (i = 0; i < pts.length; i++) o.push(pts[i][0] * (s || 1), pts[i][1]); return o; };
  C.rowXY = function (bank, k) { var b = C.R[bank]; return [b.x + b.tr * k, b.y + b.ri * k]; };
  /* the cut edge of the cavea from the arena to the back gangway, +x */
  C.profile = function () {
    if (C._prof) return C._prof; var R = C.R;
    C._prof = new PB().to(24, 0, 24, 4.6, 24.5, 4.6, 24.5, 3.6, 25.9, 3.6, 25.9, 3.95, 27.3, 3.95, 27.3, 4.3, 30, 4.3).rows(R.ima, 0, 7).to(37.1, 8.98).rows(R.media, 0, 18)
      .to(51.6, 18.92).rows(R.summa, 0, 15).to(62.7, 30.8, 62.7, 34.6, 64.6, 34.6).rows(R.wood, 0, 10).to(75.7, 39.2).p;
    return C._prof;
  };
  /* raw canvas path of the bowl interior (air above the seats, between the two attic walls) for clipping */
  C.bowlPath = function (c, yTop) {
    var p = C.profile(), i; yTop = yTop || 48.1; c.moveTo(-75.7, yTop);
    for (i = p.length - 1; i >= 0; i--) c.lineTo(-p[i][0], p[i][1]);
    for (i = 0; i < p.length; i++) c.lineTo(p[i][0], p[i][1]);
    c.lineTo(75.7, yTop); c.closePath();
  };
  /* y of the seating surface at |x| (for shade and for dropping things on the seats) */
  C.seatY = function (ax) { var p = C.profile(), i, y = 0; if (ax < 24) return 0; for (i = 0; i < p.length; i++) { if (p[i][0] <= ax) y = p[i][1]; else break; } return y; };

  /* ---------------- state accessors (closed form where possible; S.state for toggles) ---------------- */
  C.aT = function (S, id) { return S.actionRunning(id) ? S.actionTime(id) : -1; };
  /* cage lift fraction 0..1. side: 1 north, -1 south */
  C.liftFrac = function (S, side) {
    var t = C.aT(S, 'beasts');
    if (t >= 0) return XS.seq(t, [[0, 0], [3, 0], [36, 1, 'linear'], [66.5, 1], [74, 0, 'linear'], [75, 0]]);   /* r4: stays up until the beasts are driven back in */
    if (side > 0) { var u = XS.loop(S.t, 120) * 120; return XS.seq(u, [[0, 0], [20, 0], [30, 0.307, 'linear'], [35, 0.307], [43, 0, 'linear'], [120, 0]]); }   // ST2: one test turn
    return 0;
  };
  C.leafFrac = function (S) { var t = C.aT(S, 'beasts'); return t < 0 ? 0 : XS.seq(t, [[0, 0], [30, 0], [33, 1, 'out'], [66, 1], [69, 0, 'inOut'], [75, 0]]); };
  C.gateFrac = function (S) { var t = C.aT(S, 'beasts'); return t < 0 ? 0 : XS.seq(t, [[0, 0], [36, 0], [36.5, 1], [65.6, 1], [66.2, 0], [75, 0]]); };
  C.capAngle = function (S, side) { return C.liftFrac(S, side) * C.LIFT.turns * XS.TAU * side; };          // north clockwise from above to raise
  C.cageY = function (S, side) { return XS.lerp(C.LIFT.yLo, C.LIFT.yHi, C.liftFrac(S, side)); };
  C.pegFrac = function (S) { return S.state.peg; };
  C.pegY = function (S) { return XS.lerp(C.PEG.yLo, C.PEG.yHi, S.state.peg); };
  C.hatchFrac = function (S) { return S.state.hatch; };
  C.awn = function (S) { return S.state.awn; };
  C.ringY = function (S) { return 34 + 3 * S.state.taut; };
  /* point on a radial rope at fraction f from the mast head (0) to the ring (1); k = sin(theta) projection factor */
  C.ropePt = function (S, f, k, out) { var sag = (2.0 - 1.2 * S.state.taut), ry = C.ringY(S); out = out || [0, 0]; out[0] = k * (78.1 + (12.0 - 78.1) * f); out[1] = 56 + (ry - 56) * f - 4 * sag * f * (1 - f); return out; };
  C.FEDGE = (78.1 - 20) / (78.1 - 12);      // rope fraction of the fully deployed leading edge (x = 20)
  /* shade lines: region x < xs(y) and x > xn(y) is shaded */
  C.shadeLines = function (S, out) {
    var s = C.awn(S), pS = C.ropePt(S, s * C.FEDGE, -1), pN, ws = -62.7 + C.SUN * 42.6;
    out.sx = pS[0]; out.sy = pS[1]; if (s < 0.04) { out.sx = -62.7; out.sy = 42.6; }
    var x0s = out.sx + C.SUN * out.sy; if (x0s < ws) { out.sx = -62.7; out.sy = 42.6; }
    pN = C.ropePt(S, s * C.FEDGE, 1); out.nx = pN[0]; out.ny = pN[1]; out.non = s > 0.04; return out;
  };
  C.inSun = function (S, x, y) { var L = C._sl || (C._sl = {}); C.shadeLines(S, L); if (x < L.sx + C.SUN * (L.sy - y)) return false; if (L.non && x > L.nx + C.SUN * (L.ny - y)) return false; return true; };

  /* ---------------- the cut pieces ---------------- */
  C.pieces = [];
  function add(group, side, mat, pts, strips) { C.pieces.push({ g: group, s: side, mat: mat, pts: C.flat(pts, side), strips: strips, raw: pts }); }
  function both(group, mat, pts, strips) { add(group, 1, mat, pts, strips); add(group, -1, mat, pts, strips); }
  C.TRAV = [[61.3, 63.7, 'cxTrav'], [68.2, 70.6, 'cxTrav'], [75.4, 78.1, 'cxTrav']];
  C.GSTRIP = C.TRAV.concat([[24, 24.5, 'cxMarble'], [31.0, 31.9, 'cxTufa'], [42.4, 43.3, 'cxTufa'], [47.3, 48.2, 'cxTufa']]);

  function buildPieces() {
    var R = C.R, b;
    /* ---- ground storey, NORTH (passage bay) ---- */
    add('ground', 1, 'cxConc', new PB().to(24, 0, 24, 4.6, 24.5, 4.6, 24.5, 3.6, 25.9, 3.6, 25.9, 3.95, 27.4, 3.95).steps(27.4, 3.95, 30.9, 0, 17)
      .to(26.3, 0, 26.3, 1.8).arch(26.3, 25.0, 1.8, 2.4, 6).to(25.0, 0).p, [[24, 24.5, 'cxMarble']]);
    b = new PB().to(29.0, 4.3, 29.0, 4.0, 29.9, 3.3, 30.5, 3.05, 31.0, 2.2, 31.0, 2.6, 31.9, 2.6, 31.9, 4.9, 42.4, 7.6, 42.4, 3.0, 43.3, 3.0, 43.3, 5.0).arch(43.3, 47.3, 5.0, 7.4)
      .to(47.3, 3.4, 48.2, 3.4, 48.2, 9.0, 61.3, 9.0, 61.3, 7.05, 63.7, 7.05, 63.7, 6.3).arch(63.7, 68.2, 6.3, 9.2).to(68.2, 7.05, 70.6, 7.05, 70.6, 6.6).arch(70.6, 75.4, 6.6, 9.3).to(75.4, 7.05, 78.0, 7.05)
      .to(78.0, 10.6, 41.6, 10.6).steps(41.6, 10.6, 39.5, 8.98, 7).to(35.92, 8.98).rowsDown(R.ima, 7, 0).to(30.0, 4.3);
    add('ground', 1, 'cxConc', b.p, C.GSTRIP);
    /* wall legs of the north ground storey that reach the floor are part of the polygon above only where solid: add the door jamb legs */
    [[31.0, 31.9, 2.6], [42.4, 43.3, 3.0], [47.3, 48.2, 3.4]].forEach(function () { });
    /* ---- ground storey, SOUTH (stair bay): podium + inner corridors + stair S1 in one piece ---- */
    b = new PB().to(24, 0, 25, 0, 25, 1.8).arch(25.0, 26.3, 1.8, 2.4, 6).to(26.3, 0, 28.6, 0, 28.6, 2.2).arch(28.6, 31.0, 2.2, 3.3, 8).to(31.0, 2.6, 31.9, 2.6, 31.9, 4.9, 42.4, 7.6, 42.4, 3.0, 43.3, 3.0, 43.3, 5.0)
      .arch(43.3, 47.3, 5.0, 7.4).to(47.3, 3.4, 48.2, 3.4, 48.2, 8.5, 54.6, 4.4, 54.6, 0, 61.0, 0).steps(61.0, 0, 54.6, 5.1, 21).to(53.3, 5.1).steps(53.3, 5.1, 46.6, 10.6, 23)
      .to(41.6, 10.6).steps(41.6, 10.6, 39.5, 8.98, 7).to(35.92, 8.98).rowsDown(R.ima, 7, 0).to(30.0, 4.3, 27.3, 4.3, 27.3, 3.95, 25.9, 3.95, 25.9, 3.6, 24.5, 3.6, 24.5, 4.6, 24, 4.6);
    add('ground', -1, 'cxConc', b.p, C.GSTRIP);
    add('ground', -1, 'cxConc', new PB().to(50.0, 9.9, 61.3, 9.9, 61.3, 7.05, 63.7, 7.05, 63.7, 6.3).arch(63.7, 68.2, 6.3, 9.2).to(68.2, 7.05, 70.6, 7.05, 70.6, 6.6).arch(70.6, 75.4, 6.6, 9.3)
      .to(75.4, 7.05, 78.0, 7.05, 78.0, 10.6, 50.0, 10.6).p, C.TRAV);
    /* south: the legs under the door heads are missing in the polygon bottom (it only dips to door-head level); jambs are seen beyond, in shells.js */

    /* ---- level II (both sides) ---- */
    both('lvl2', 'cxConc', new PB().to(37.1, 10.9, 37.1, 11.0).rows(R.media, 0, 18).to(53.5, 18.92).steps(53.5, 18.92, 61.3, 16.9, 9)
      .to(61.3, 16.2, 53.5, 18.2, 51.6, 18.0, 48.2, 16.3, 48.2, 12.9, 47.3, 12.9, 47.3, 11.8).arch(47.3, 43.3, 11.8, 13.6).to(43.3, 12.7, 41.6, 12.7, 39.5, 10.9).p, [[47.3, 48.2, 'cxTufa']]);
    both('lvl2', 'cxConc', new PB().to(61.3, 15.0, 63.7, 15.0, 63.7, 13.9).arch(63.7, 68.2, 13.9, 16.2).to(68.2, 15.0, 70.6, 15.0, 70.6, 16.9, 61.3, 16.9).p, C.TRAV);
    both('lvl2', 'cxConc', new PB().to(51.6, 21.1, 52.4, 21.1, 52.4, 21.0, 61.3, 21.0, 61.3, 19.0, 63.7, 19.0, 63.7, 19.2).arch(63.7, 68.2, 19.2, 21.0).to(68.2, 18.75, 70.6, 18.75, 70.6, 18.2)
      .arch(70.6, 75.5, 18.2, 20.9).to(75.5, 18.75, 77.9, 18.75, 77.9, 22.35, 51.6, 22.35).p, C.TRAV.concat([[51.6, 52.4, 'cxBrick']]));
    both('lvl2', 'cxTrav', [[75.5, 10.6], [77.9, 10.6], [77.9, 12.3], [75.5, 12.3]]);
    /* south only: stair S2 as a flight slab from the level II floor out to the mezzanine */
    add('lvl2', -1, 'cxTrav', new PB().to(53.0, 10.6).steps(53.0, 10.6, 61.0, 16.9, 26).to(61.3, 16.9, 61.3, 16.3, 53.9, 10.6).p);

    /* ---- level III (both sides) ---- */
    both('lvl3', 'cxConc', new PB().to(51.6, 22.35, 51.6, 23.9).rows(R.summa, 0, 4).to(55.5, 26.2).steps(55.5, 26.2, 59.0, 22.35, 16).p, [[51.6, 52.4, 'cxBrick']]);
    both('lvl3', 'cxConc', new PB().to(57.8, 28.5, 57.8, 26.06, 61.3, 28.9, 61.3, 30.5, 63.7, 30.5, 63.7, 30.9).arch(63.7, 68.2, 30.9, 32.8).to(68.2, 30.55, 70.6, 30.55, 70.6, 30.0).arch(70.6, 75.6, 30.0, 32.6)
      .to(75.6, 30.55, 77.8, 30.55, 77.8, 33.95, 63.5, 33.95, 63.5, 34.6, 62.7, 34.6, 62.7, 30.8).rowsDown(R.summa, 15, 10).p, C.TRAV.concat([[62.7, 63.5, 'cxTrav']]));
    both('lvl3', 'cxConc', new PB().to(61.3, 26.8, 63.7, 26.8, 63.7, 25.6).arch(63.7, 68.2, 25.6, 27.9).to(68.2, 26.8, 70.6, 26.8, 70.6, 28.6, 61.3, 28.6).p, C.TRAV);
    both('lvl3', 'cxTrav', [[75.6, 22.35], [77.8, 22.35], [77.8, 24.1], [75.6, 24.1]]);

    /* ---- attic wall, cornices, corbel ---- */
    add('top', -1, 'cxTrav', [[75.7, 33.95], [77.7, 33.95], [77.7, 35.6], [75.7, 35.6]]);
    add('top', -1, 'cxTrav', [[75.7, 36.4], [77.7, 36.4], [77.7, 40.2], [75.7, 40.2]]);
    add('top', -1, 'cxTrav', [[75.7, 42.1], [77.7, 42.1], [77.7, 43.55], [78.45, 43.85], [78.45, 44.2], [77.7, 44.2], [77.7, 47.5], [77.85, 47.5], [77.85, 48.1], [75.7, 48.1]]);
    add('top', 1, 'cxTrav', [[75.7, 33.95], [77.7, 33.95], [77.7, 35.6], [75.7, 35.6]]);
    add('top', 1, 'cxTrav', [[75.7, 36.4], [77.7, 36.4], [77.7, 43.55], [78.45, 43.85], [78.45, 44.2], [77.7, 44.2], [77.7, 47.5], [77.85, 47.5], [77.85, 48.1], [75.7, 48.1]]);
    both('top', 'cxTrav', [[78.35, 47.5], [78.6, 47.5], [78.6, 48.1], [78.35, 48.1]]);                 // cornice lip outside the mast socket
    both('top', 'cxTrav', [[78.0, 9.6], [78.6, 10.2], [78.6, 10.5], [78.0, 10.5]]);
    both('top', 'cxTrav', [[77.9, 21.45], [78.5, 22.05], [78.5, 22.35], [77.9, 22.35]]);
    both('top', 'cxTrav', [[77.8, 33.05], [78.4, 33.65], [78.4, 33.95], [77.8, 33.95]]);
  }
  buildPieces();

  C.drawPieces = function (g, group, side) {
    var i, j, p, c = g.ctx;
    for (i = 0; i < C.pieces.length; i++) {
      p = C.pieces[i]; if (p.g !== group || p.s !== side) continue;
      g.poly(p.pts, { cut: p.mat, lw: 'cut' });
      if (p.strips) for (j = 0; j < p.strips.length; j++) {
        var st = p.strips[j], x0 = Math.min(st[0] * side, st[1] * side), w = Math.abs(st[1] - st[0]);
        g.push(); g.clipRect(x0, -30, w, 110); g.poly(p.pts, { cut: st[2], lw: 'cut' }); g.pop();
      }
    }
  };

  /* ============================================================================================ */
  XS.registerScene({
    id: 'colosseum',
    title: 'The Colosseum',
    subtitle: 'Amphitheatrum Flavium on a games day under Trajan, about AD 108',
    bounds: { x0: -150, y0: -24, x1: 150, y1: 82 },
    home: { x: 0, y: 22, w: 168 },
    nameSet: 'roman',
    maxPx: 160,
    capsuleBelow: 45,   /* capsule figures below ~26 px/m */
    fit: { anchor: 'bottom' },
    paper: '#e9e2d0',
    parts: ['far-bowl.js', 'shells.js', 'exterior.js', 'mech-hypogeum.js', 'mech-velarium.js', 'z-arena.js', 'people-cavea.js', 'people-circ.js', 'labels.js', 'water-flow.js', 'stories-r2.js'],

    background: function (g, view, t, S) {
      var K = XS.kit, c = g.ctx, x;
      K.sky(g, view, { y0: 0, y1: 82, top: C.col.skyTop, bottom: C.col.skyLow, bands: 4 });
      /* the city far off: roofs of the Velia and Forum side, one flat hazy tone */
      c.beginPath(); c.moveTo(view.x0 - 1, -1);
      for (x = Math.floor(view.x0 / 4) * 4; x < view.x1 + 4; x += 4) { var h = 3 + XS.hash(x, 5) * 3.5 + (XS.hash(x, 9) > 0.9 ? 4 : 0); c.lineTo(x, h); c.lineTo(x + 2, h + (XS.hash(x, 2) > 0.5 ? 1.1 : 0.3)); c.lineTo(x + 4, h); }
      c.lineTo(view.x1 + 1, -1); c.closePath(); g.paint({ fill: '#c3d2d2' });
    },

    tour: [
      { x: 0, y: 47, w: 230, title: 'The Flavian Amphitheatre, AD 108', text: "Rome's great arena on a games day under Trajan, sliced open one bay east of its short axis. It is 156 m across here and 48.5 m high." },
      { x: -100, y: 8, w: 80, title: 'The piazza', text: 'Crowds, food stalls and the dripping cone of the Meta Sudans. Entry is free, but your token tells you which of 76 numbered arches is yours.' },
      { x: -62, y: 10, w: 44, title: 'Gates, corridors, stairs', text: 'Two ring corridors on each floor feed stairs that sort Romans by rank before they ever see the arena.' },
      { x: -28, y: 6, w: 22, title: "The emperor's box", text: 'Trajan on the short axis, senators on the marble podium around him, a private tunnel underneath.' },
      { x: 44, y: 20, w: 50, title: 'A seat for every rank', text: 'Knights below, togaed citizens above them, the poor higher still, and women under the colonnade at the top, nearly 40 m above the sand.' },
      { x: 0, y: 2, w: 34, title: 'The sand', text: 'One pair fights at a time under two referees, to the sound of a water organ and horns.' },
      { x: 17.5, y: -3, w: 13, title: 'The lift', text: 'Eight men at a two-storey capstan raise a caged leopard 4 m in about half a minute (our reconstruction); the hatch drops into a ramp. Try "Release the beasts".' },
      { x: 0, y: -3.2, w: 28, title: 'The central gallery', text: 'Scenery platforms wait under the middle of the arena. Try "Raise the mountain".' },
      { x: -45, y: -1.5, w: 60, title: 'Concrete and drains', text: 'A 13 m deep ring of concrete in a drained lake bed, and the drains that keep the basement workable.' },
      { x: 70, y: 46, w: 30, title: 'Masts and sailors', text: 'Fleet sailors work the awning from the roof of the colonnade. Try "Deploy the velarium".' },
      { x: 0, y: 40, w: 170, title: 'The velarium', text: '240 ropes, a floating ring and acres of sailcloth: the largest retractable roof of the ancient world, and still partly a mystery.' }
    ],

    build: function (S) {
      var K = XS.kit, M = XS.mat, INK = XS.INK, Y = C.Y, col = C.col;
      S.C = C;
      /* awn: awning deployment 0..1 (idle 0.5); taut: rope tension 0..1; peg: platform 0..1; hatch: arena hatch panels 0..1 */
      S.state = { awn: 0.5, taut: 1, peg: 0, hatch: 0, tint: 0, gust: 0, abort: 0 };
      S.onUpdate(function (t, dt) {
        var st = S.state, on = S.actionRunning('velarium'), tgt = on ? (st.abort ? 0 : 1) : (S.actionCount('velarium') > 0 ? 0 : 0.5), tv = C.aT(S, 'velarium');
        var rate = tgt > st.awn ? 1 / 40 : 1 / 30;
        if (!(on && tv < 8)) st.awn += XS.clamp(tgt - st.awn, -rate * dt, rate * dt);
        st.taut += XS.clamp(1 - st.taut, -dt / 8, dt / 8);
        var up = S.actionRunning('mountain');
        if (up) { st.hatch = Math.min(1, st.hatch + dt / 4); if (st.hatch >= 1) st.peg = Math.min(1, st.peg + dt / 18); }
        else { st.peg = Math.max(0, st.peg - dt / 20); if (st.peg <= 0) st.hatch = Math.max(0, st.hatch - dt / 5); }
        var ts = C.aT(S, 'sparsio'); st.tint = ts >= 2 ? Math.min(1, st.tint + dt / 6) : Math.max(0, st.tint - dt / 20);
        st.gust = XS.loop(t, 90) > 0.955 ? 1 : 0;
      });

      /* =========================== GEOLOGY (back, lowest) =========================== */
      [-1, 1].forEach(function (s) {
        S.back({ z: -60, name: 'strata ' + s, bbox: s < 0 ? [-151, -25, -20, 0.1] : [20, -25, 151, 0.1] }, function (g) {
          var x0 = s < 0 ? -151 : 22.8, w = 128.2;
          g.rect(x0, -1.2, w, 0.8, { cut: 'cxRubble', lw: 'fine' });
          g.rect(x0, -6.5, w, 5.3, { cut: 'cxFill', lw: 'fine' });
          g.rect(x0, -13, w, 6.5, { cut: 'cxSands', lw: 'fine' });
          g.rect(x0, -25, w, 12, { cut: 'cxClay', lw: 'fine' });
          /* r4: the deep clay is not one flat tone: silt laminae of the old valley floor, gravel lenses left by the stream,
             a waterlogged oak root, and the water table (blue, with the surveyor's triangle) that flooded the 1813 and 1874 digs */
          if (g.px > 6) { var cl = g.ctx, rr = XS.rand(s < 0 ? 41 : 42), q, xq;
            cl.beginPath(); for (q = 0; q < 7; q++) { var yq = -14.2 - q * 1.45; cl.moveTo(x0, yq); for (xq = x0; xq < x0 + w; xq += 3.2) cl.lineTo(xq + 3.2, yq + 0.18 * Math.sin(xq * 0.37 + q * 1.9)); }
            g.paint({ stroke: '#6e5a42', lw: 'hair', alpha: 0.8 });
            for (q = 0; q < 14; q++) { var gx = x0 + 4 + rr() * (w - 8), gy = -15 - rr() * 9, gw = 1.5 + rr() * 3; g.ellipse(gx, gy, gw, 0.22 + rr() * 0.2, { fill: '#9a8565', stroke: '#5e4c38', lw: 'hair' });
              if (g.px > 14) { cl.beginPath(); for (var d = 0; d < 9; d++) { var px2 = gx + (rr() - 0.5) * gw * 1.5, py2 = gy + (rr() - 0.5) * 0.25; cl.moveTo(px2 + 0.05, py2); cl.arc(px2, py2, 0.05, 0, 6.3); } g.paint({ fill: '#cbbd9e', stroke: INK, lw: 'hair' }); } }
            g.line(x0, -11.2, x0 + w, -11.2, { stroke: '#3f7fa8', lw: 'fine', dash: [8, 4] });
            for (q = 0; q < 6; q++) { var tx = x0 + 10 + q * 21; g.poly([tx - 0.3, -10.75, tx + 0.3, -10.75, tx, -11.2], { fill: '#3f7fa8' }); }
            var ox = s * 120; g.path(function (cc) { cc.moveTo(ox, -16); cc.quadraticCurveTo(ox + 1.2, -17.2, ox + 2.6, -17.4); cc.moveTo(ox, -16); cc.quadraticCurveTo(ox - 0.6, -17.8, ox - 1.8, -18.4); cc.moveTo(ox, -16); cc.lineTo(ox + 0.2, -19.2); }, { stroke: '#4a3826', lw: 'fine' });
          }
          /* debris of Nero's works in the lake-bed fill */
          var r = XS.rand(s < 0 ? 31 : 32), i;
          if (g.px > 5) for (i = 0; i < 46; i++) {
            var x = s * (88.5 + r() * 60), y = -6.2 + r() * 4.6, k = r();
            if (k < 0.3) g.rect(x, y, 0.5 + r() * 0.5, 0.22, { fill: col.brick, stroke: INK, lw: 'hair' });
            else if (k < 0.55) g.ellipse(x, y, 0.45, 0.3, { fill: col.marbleSh, stroke: INK, lw: 'hair' }, r() * 3);
            else if (k < 0.7) { g.rect(x, y, 0.9, 0.5, { fill: col.marble, stroke: INK, lw: 'hair' }); g.line(x + 0.3, y, x + 0.3, y + 0.5, g.ink('hair')); g.line(x + 0.6, y, x + 0.6, y + 0.5, g.ink('hair')); }
            else g.poly([x, y, x + 0.5, y + 0.1, x + 0.35, y + 0.4], { fill: '#7b6a55', stroke: INK, lw: 'hair' });
          }
          /* r3: named debris of Nero's lake park: a column drum, a stack of roof tiles, a broken statue head, a lead pipe,
             and the old lake-bed surface with its shells and mud line under the fill */
          if (g.px > 5) {
            g.line(s * 88, -5.9, s * 151, -5.9, { stroke: '#3e3a2e', lw: 'fine', dash: [3, 3] });
            if (g.px > 10) { var cs = g.ctx; cs.beginPath(); for (i = 0; i < 60; i++) { var xs = s * (89 + i * 1.03 + r() * 0.6); cs.moveTo(xs + 0.09, -5.86); cs.arc(xs, -5.86, 0.09, 0, Math.PI); } g.paint({ fill: '#efe7d6', stroke: INK, lw: 'hair' }); }
            var dx = s * 97; g.rect(dx - 0.55, -4.9, 1.1, 0.9, { fill: col.marbleSh, stroke: INK, lw: 'fine' }); if (g.px > 9) for (i = 1; i < 6; i++) g.line(dx - 0.55 + i * 0.183, -4.9, dx - 0.55 + i * 0.183, -4.0, g.ink('hair'));
            for (i = 0; i < 5; i++) g.poly([s * (131 + i * 0.3), -2.7 - i * 0.05, s * (132.2 + i * 0.3), -2.4 - i * 0.05, s * (132.2 + i * 0.3), -2.3 - i * 0.05, s * (131 + i * 0.3), -2.6 - i * 0.05], { fill: col.terracotta, stroke: INK, lw: 'hair' });
            var hx = s * 121; g.circle(hx, -4.6, 0.42, { fill: col.marble, stroke: INK, lw: 'fine' }); g.path(function (c) { c.arc(hx, -4.45, 0.43, 0.2, Math.PI - 0.2); }, { fill: '#cfc8b8', stroke: INK, lw: 'hair' });
            if (g.px > 12) { g.circle(hx - 0.14, -4.6, 0.035, INK); g.circle(hx + 0.14, -4.6, 0.035, INK); g.line(hx - 0.1, -4.85, hx + 0.1, -4.85, g.ink('hair')); g.line(hx + 0.25, -4.95, hx + 0.42, -4.6, g.ink('fine')); }
            g.rect(s > 0 ? s * 138 : s * 141.5, -3.65, 3.5, 0.13, { fill: col.lead, stroke: INK, lw: 'hair' });
          }
          if (s < 0) {   // stump of a demolished Neronian portico wall, and a patch of mosaic floor
            K.bricks(g, -104, -3, 3, 1.8, { color: col.brick, outline: true });
            g.rect(-114, -3.1, 5, 0.18, { fill: '#d9d2c0', stroke: INK, lw: 'fine' }); if (g.px > 14) for (i = 0; i < 24; i++) g.rect(-114 + i * 0.21, -3.06, 0.1, 0.1, (i % 3) ? '#3b3b44' : '#a8432f');
          } else {       // a buried pre-Neronian street drain (conjectural detail)
            g.ellipse(112, -4, 0.9, 1.1, { cut: 'cxTufa' }); g.ellipse(112, -4, 0.62, 0.82, '#2c2a2c'); g.ellipse(112, -4.6, 0.4, 0.14, col.drain);
          }
          /* water table */
          g.line(s < 0 ? -151 : 87.2, -9.5, s < 0 ? -87.2 : 151, -9.5, { stroke: '#2f6f9f', lw: 'obj', dash: [9, 6] });
          if (g.px > 6) g.text('water table', s * 140, -9.1, { size: 0.55, fill: '#2f5f8a', align: 'center', font: 'text', minPx: 6 });
        });
      });
      S.back({ z: -60, name: 'strata arena', bbox: [-23, -25, 23, -9.9] }, function (g) {
        g.rect(-22.8, -13, 45.6, 3, { cut: 'cxSands', lw: 'fine' }); g.rect(-22.8, -25, 45.6, 12, { cut: 'cxClay', lw: 'fine' });
        g.line(-22.8, -9.5 - 0.6, 22.8, -10.1, { stroke: '#3f6f8f', lw: 'fine', dash: [7, 5] });
      });
      /* piazza surface: travertine band then basalt polygons */
      [-1, 1].forEach(function (s) {
        S.back({ z: -58, name: 'paving ' + s, bbox: s < 0 ? [-151, -0.6, -78, 0] : [78, -0.6, 151, 0] }, function (g) {
          var a = s < 0 ? -95.5 : 79.4, i;
          g.rect(a, -0.62, 16.1, 0.22, { fill: col.travSh, stroke: INK, lw: 'fine' });
          g.rect(s < 0 ? -151 : 95.5, -0.62, 55.5, 0.22, { fill: col.basalt, stroke: INK, lw: 'fine' });
          if (g.px > 12) { for (i = 0; i < 16; i++) g.line(a + i, -0.62, a + i, -0.4, g.ink('hair')); for (i = 0; i < 80; i++) { var x = (s < 0 ? -151 : 95.5) + i * 0.69; g.line(x, -0.62, x + 0.1, -0.4, { stroke: '#2c2d33', lw: 'hair' }); } }
        });
      });

      /* =========================== THE CUT (front): foundations =========================== */
      [-1, 1].forEach(function (s) {
        S.front({ z: -5, name: 'foundation ' + s, bbox: s < 0 ? [-88, -13.2, -22, 0.1] : [22, -13.2, 88, 0.1] }, function (g) {
          g.poly(C.flat([[24, -0.9], [84, -0.9], [84, -13], [22.8, -13], [22.8, -6.3], [24, -6.3]], s), { cut: 'cxConc', lw: 'cut' });
          g.poly(C.flat([[84, -0.4], [87, -0.4], [87, -6.5], [84, -6.5]], s), { cut: 'cxBrick', lw: 'cut' });
          g.poly(C.flat([[23.4, 0], [78.7, 0], [78.7, -0.2], [79.4, -0.2], [79.4, -0.4], [84, -0.4], [84, -0.9], [24, -0.9], [24, -6.3], [22.8, -6.3], [22.8, -0.5], [23.4, -0.5]], s), { cut: 'cxTrav', lw: 'cut' });
          g.push(); g.clipRect(Math.min(22.7 * s, 24.05 * s), -6.4, 1.35, 5.5); g.poly(C.flat([[22.8, -6.3], [22.8, -0.5], [23.4, -0.5], [23.4, 0], [24.05, 0], [24.05, -6.3]], s), { cut: 'cxBrick', lw: 'cut' }); g.pop();
          /* drains in the concrete: outer ring (cappuccina roof), inner ring, with water */
          g.poly(C.flat([[80.2, -3.4], [81.6, -3.4], [81.6, -2.1], [80.9, -1.6], [80.2, -2.1]], s), { cut: 'cxBrick', lw: 'obj' });
          g.poly(C.flat([[80.4, -3.25], [81.4, -3.25], [81.4, -2.2], [80.9, -1.85], [80.4, -2.2]], s), '#2c2a2c'); g.rect(Math.min(80.4 * s, 81.4 * s), -3.25, 1.0, 0.35, col.drain);
          g.rect(Math.min(65.2 * s, 66.4 * s), -3.0, 1.2, 1.5, { cut: 'cxBrick', lw: 'obj' }); g.rect(Math.min(65.4 * s, 66.2 * s), -2.85, 0.8, 1.2, '#2c2a2c'); g.rect(Math.min(65.4 * s, 66.2 * s), -2.85, 0.8, 0.3, col.drain);
          /* radial link between the ring drains (beyond the cut): dashed */
          g.line(66.4 * s, -2.6, 80.2 * s, -2.9, { stroke: '#c9d6cf', lw: 'fine', dash: [6, 4] });
          /* rain downpipes in the piers (dashed, beyond) */
          g.line(62.5 * s, -0.9, 65.4 * s, -1.6, { stroke: '#c9d6cf', lw: 'fine', dash: [6, 4] }); g.line(47.8 * s, -0.9, 47.8 * s, -2.2, { stroke: '#c9d6cf', lw: 'fine', dash: [6, 4] }); g.line(47.8 * s, -2.2, 65.2 * s, -2.5, { stroke: '#c9d6cf', lw: 'fine', dash: [6, 4] });
          if (s < 0) {   // main axial drain, beyond the cut: a lighter dashed conduit falling south
            /* r3: an ink-outlined vaulted conduit seen along its length: tufa lining, dark void, crown band, water */
            g.poly([-22.8, -5.5, -87, -5.9, -87, -8.3, -22.8, -7.9], { cut: 'cxTufa', lw: 'obj' });
            g.poly([-22.8, -5.85, -87, -6.25, -87, -8.0, -22.8, -7.6], { fill: '#3e3936', stroke: INK, lw: 'fine' });
            g.poly([-22.8, -5.85, -87, -6.25, -87, -6.55, -22.8, -6.15], { fill: '#4a4542' });
            g.poly([-22.8, -7.25, -87, -7.65, -87, -8.0, -22.8, -7.6], { fill: col.drain });
            g.line(-22.8, -7.25, -87, -7.65, { stroke: '#cfe3da', lw: 'hair' });
            /* r4: the barrel vault read from inside: a lit crown curve between the walls and arch rings every 2.5 m */
            if (g.px > 5) { var cv = g.ctx; cv.beginPath(); for (var kk = 0; kk < 26; kk++) { var xa = -24 - kk * 2.5, dy = (xa + 22.8) * 0.0062; cv.moveTo(xa - 0.9, -7.6 - dy + 0.35); cv.quadraticCurveTo(xa, -5.3 - dy, xa + 0.9, -7.6 - dy + 0.35); } g.paint({ stroke: '#6a625a', lw: 'fine' }); }
            if (g.px > 6) for (var k = 0; k < 13; k++) { var xk = -26 - k * 5; g.line(xk, -5.5 - (xk + 22.8) * -0.0062, xk, -5.85 - (xk + 22.8) * -0.0062, g.ink('hair')); }
            if (g.px > 8) for (var i = 0; i < 9; i++) { var x = -30 - i * 6.5; g.poly([x, -9.4, x + 0.5, -9.4, x + 0.25, -8.9], { fill: '#3f6f8f' }); }   // seep arrows from the water table
          }
          if (g.px > 10) { var tsz = Math.min(0.9, 22 / g.px); g.text('opus caementicium', 52 * s, -9.6, { size: tsz, fill: '#d9d4c8', align: 'center', alpha: 0.7 }); }   /* r4: capped at ~22 px */
          if (g.px > 7) { var cj = g.ctx; cj.beginPath(); [-9.0, -10.4, -11.7].forEach(function (y) { cj.moveTo(24 * s, y); cj.lineTo(84 * s, y); }); g.paint({ stroke: '#4c4842', lw: 'fine', dash: [10, 3] }); }
        });
      });
      S.front({ z: -5, name: 'arena concrete', bbox: [-23, -10.1, 23, -5.9] }, function (g) {
        g.rect(-22.8, -10, 45.6, 3.7, { cut: 'cxConc', lw: 'cut' });
        g.rect(-22.8, -6.3, 45.6, 0.3, { cut: 'cxBrick', lw: 'obj' });
        /* r3: pour lifts (construction joints) in the 4 m slab, and a groundwater seep weeping in from below */
        if (g.px > 7) { var c = g.ctx, yj; c.beginPath(); [-7.2, -8.05, -9.1].forEach(function (y, n) { c.moveTo(-22.8, y); for (var x = -22.8; x < 22.8; x += 2.4) c.lineTo(x + 2.4, y + 0.05 * Math.sin(x * 1.7 + n)); }); g.paint({ stroke: '#4c4842', lw: 'fine', dash: [10, 3] });
          /* r4: the 'pour lifts' world text is gone; hotspot 78 explains the joints */
          g.path(function (c2) { c2.moveTo(-6.4, -10); c2.quadraticCurveTo(-6.0, -9.2, -6.3, -8.4); c2.quadraticCurveTo(-6.6, -7.7, -6.2, -7.1); }, { stroke: '#2f6f9f', lw: 'fine', alpha: 0.8 });
          g.ellipse(-6.2, -7.1, 0.35, 0.08, { fill: '#2f6f9f', alpha: 0.5 }); }
        /* perimeter drain channels and the central gallery gulley */
        [-1, 1].forEach(function (s) { g.rect(Math.min(21.9 * s, 22.4 * s), -6.6, 0.5, 0.6, { fill: '#2c2a2c', stroke: INK, lw: 'fine' }); g.rect(Math.min(21.9 * s, 22.4 * s), -6.6, 0.5, 0.2, col.drain); if (g.px > 20) g.rect(Math.min(21.85 * s, 22.45 * s), -6.06, 0.6, 0.06, { fill: col.travSh, stroke: INK, lw: 'hair' }); });
        g.rect(-0.25, -6.45, 0.5, 0.45, { fill: '#2c2a2c', stroke: INK, lw: 'fine' }); g.rect(-0.25, -6.45, 0.5, 0.15, col.drain);
      });
      /* hypogeum walls: tufa blocks below, brick-faced concrete above */
      [-1, 1].forEach(function (s) {
        S.front({ z: -4, name: 'hypogeum walls ' + s, bbox: s < 0 ? [-22, -6.1, -2, -0.4] : [2, -6.1, 22, -0.4] }, function (g) {
          function wall(x0, x1, y0, y1) { var a = Math.min(x0 * s, x1 * s), w = Math.abs(x1 - x0), ym = Math.min(y1, -3.6); if (y0 < ym) g.rect(a, y0, w, ym - y0, { cut: 'cxTufa', lw: 'cut' }); if (y1 > ym) g.rect(a, Math.max(y0, ym), w, y1 - Math.max(y0, ym), { cut: 'cxBrick', lw: 'cut' }); }
          wall(2.3, 3.1, -6, -4.05); wall(2.3, 3.1, -3.55, -0.95);                 // G/H wall: rope slot at -3.8, sheave gap under the deck
          wall(5.5, 6.3, -6, -0.5); wall(8.7, 9.5, -6, -0.5); wall(11.9, 12.7, -6, -0.5);
          wall(14.9, 15.6, -6, -1.95); g.poly(C.flat([[14.9, -1.95], [15.6, -1.95], [14.9, -1.35]], s), { cut: 'cxBrick', lw: 'cut' });   // diagonal ramp slot
          wall(17.4, 18.1, -6, -3.85); wall(17.4, 17.6, -3.85, -0.5); wall(17.9, 18.1, -3.55, -0.5);   // rope chase and slot
          wall(20.9, 21.5, -6, -0.5);
          /* travertine corbels carrying the mezzanine joists in G and B */
          [[3.1, 1], [5.5, -1], [18.1, 1], [20.9, -1]].forEach(function (c) { g.rect(Math.min(c[0] * s, (c[0] + 0.3 * c[1]) * s), -3.45, 0.3, 0.3, { fill: col.trav, stroke: INK, lw: 'fine' }); });
        });
      });

      /* =========================== THE CUT (front): superstructure =========================== */
      [-1, 1].forEach(function (s) {
        var sx = function (a, b) { return s < 0 ? [-b, -a] : [a, b]; }, e;
        e = sx(23.9, 79); S.front({ name: 'cut ground ' + s, bbox: [e[0], -0.1, e[1], 10.8] }, function (g) { C.drawPieces(g, 'ground', s); });
        e = sx(37, 78.2); S.front({ name: 'cut level II ' + s, bbox: [e[0], 10.5, e[1], 22.5] }, function (g) { C.drawPieces(g, 'lvl2', s); });
        e = sx(51.5, 78); S.front({ name: 'cut level III ' + s, bbox: [e[0], 22.2, e[1], 34.7] }, function (g) { C.drawPieces(g, 'lvl3', s); });
        e = sx(62.6, 78.7); S.front({ name: 'cut attic ' + s, bbox: [e[0], 9.5, e[1], 48.3] }, function (g) {
          C.drawPieces(g, 'top', s);
          /* timber on the cut: portico entablature, roof terrace, wooden tier, gangway, catwalk */
          function tr(x0, y0, x1, y1, cut) { g.rect(Math.min(x0 * s, x1 * s), y0, Math.abs(x1 - x0), y1 - y0, { cut: cut || 'timber', lw: 'obj' }); }
          tr(62.7, 41.0, 63.5, 42.2, 'oak'); tr(62.5, 42.05, 75.7, 42.4); tr(62.3, 42.4, 75.7, 42.6, 'oak');
          tr(71.2, 39.0, 75.7, 39.2); tr(63.5, 34.4, 64.6, 34.6);
          var b = C.R.wood, k;
          for (k = 0; k < b.n; k++) { var x = b.x + b.tr * k, y = b.y + b.ri * k; tr(x, y - 0.07, x + b.tr + 0.04, y); tr(x, y - b.ri + 0.0, x + 0.05, y - 0.07); }
          tr(74.8, 46.2, 75.7, 46.3); g.poly(C.flat([[75.7, 45.5], [75.7, 46.2], [74.9, 46.2]], s), { fill: col.timberDk, stroke: INK, lw: 'fine' });
        });
      });

      /* arena deck: sand on planks on joists on main beams; fixed parts only (the trap leaves and hatch panels are dynamic) */
      S.front({ z: 2, name: 'arena deck', bbox: [-23.5, -0.55, 23.5, 0.05] }, function (g) {
        [[-23.4, -16.3], [-13.4, -1.9], [1.9, 13.4], [16.3, 23.4]].forEach(function (d) {
          var w = d[1] - d[0], x;
          g.rect(d[0], -0.5, w, 0.28, { cut: 'oak', lw: 'obj' });
          g.rect(d[0], -0.22, w, 0.07, { cut: 'timber', lw: 'fine' });
          g.rect(d[0], -0.15, w, 0.15, { fill: col.sand, stroke: INK, lw: 'fine' });
          g.rect(d[0], -0.04, w, 0.04, '#fbf0cc');
          if (g.px > 40) { var cr = g.ctx; cr.beginPath(); for (x = d[0] + 0.2; x < d[1]; x += 0.35) { cr.moveTo(x, -0.02); cr.lineTo(x + 0.12, -0.02); } g.paint({ stroke: col.rake, lw: 'hair' }); }
          if (g.px > 30) { for (x = d[0] + 0.3; x < d[1]; x += 0.6) g.rect(x - 0.075, -0.42, 0.15, 0.2, { fill: '#8a6238', stroke: INK, lw: 'hair' }); }
        });
      });
    }
  });
})();
