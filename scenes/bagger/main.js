/* ============================================================================================
   BAGGER 293 — bucket-wheel excavator, Hambach opencast mine.  Scene id `bagger`.
   main.js     : registration, shared namespace XS.sc_bagger (ALL master geometry + helpers), sky, horizon,
                 far end-slope, strata/ground poché, wells, nav-free (people on the machine use G.walker)
   sim.js      : S.state integration (wheel, slew, luff, travel, feed history), the five actions
   m-under.js  : face block, crawlers, substructure, bridge, loading car, bench conveyor
   m-super.js  : turntable house, tower, masts, ropes, counterweight boom, houses and rooms
   m-boom.js   : wheel boom, bucket wheel, belt 1, wheel drive, operator's cab, material flow
   z-bench.js  : reel car, cable, kiosk, service area, vehicles, bench 1, rim, lower benches, spreader
   people.js   : everybody + stories
   labels.js   : hotspots and zone captions
   night.js    : night tint and all lamps
   Coordinates: world metres, y up; y = 0 planum of the excavator's bench; x = 0 slewing axis at A = 0.
   m: = machine frame (world x = m:x - A); superstructure x is multiplied by cos(phi) about m:x = 0.
   b: = boom-local (s along the boom from pivot P toward the wheel, n perpendicular).
   ============================================================================================ */
(function () {
  var G = XS.sc_bagger = {};
  var sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min;
  G.DEG = PI / 180;
  /* ---------------- palette (dossier 8.6) ---------------- */
  G.C = {
    ink: '#1c2633', steel: '#b9b6a6', steelS: '#8f8d80', steelL: '#d6d4c6', yel: '#e2b21c', clad: '#c9ccc8', plinth: '#8d9390',
    mwall: '#a9b8a8', mfloor: '#8a4a3a', motor: '#56708a', gear: '#6b6f73', wear: '#6e4a33', wearL: '#c9c2b4', pad: '#4a4a4e', belt: '#2b2d33',
    soil: '#c9ad6c', soilS: '#a88c52', hivis: '#f07a1a', cable: '#e6c319', water: '#3f7fb5', lignite: '#3a2a22', loess: '#c9a868', gravel: '#b89a6a',
    sand: '#d7c48f', sand2: '#e2d6ad', clay: '#7d8a86', clay2: '#6f7f80', dump: '#b7a47c', field: '#8aa35a', beet: '#5f8a4a', forest: '#3f6a45',
    night: '#0f1a2b', lamp: '#ffe9a8', sodium: '#ffb24d', red: '#e23b2e', far: '#d6d2bf', far2: '#c4c1ae', num: '#2a3a5c'
  };
  /* ---------------- master geometry (dossier section 2) ---------------- */
  G.P = [-8, 23];                 // boom pivot (m:)
  G.M1 = [-28, 96];               // mast 1 head
  G.M2 = [27, 80];                // mast 2 head
  G.F1 = [-5, 47]; G.F2 = [5, 47];   // mast feet
  G.WS = 64.2; G.WN = 1.5; G.WR = 10.8; G.RIM = 8.9; G.RIMI = 6.6;   // wheel centre in b:, radii
  G.NB = 18;                      // buckets
  G.BA = [52, 4.0];               // hoist attachment (b:)
  G.LP = 28;                      // pendant length
  G.TH = [14.7, 5.6, -3.3, -12.3];   // luff angle of slices 1..4, degrees
  G.PHIMAX = 32 * PI / 180;
  G.RPM = 3.4; G.WOM = 3.4 * 2 * PI / 60;      // wheel speed rad/s
  G.DECK = 20; G.HOUSE0 = 15; G.RACE = 14.2; G.GAL = 7.8; G.RINGGAL = 14.4;
  G.CB = { y0: 30.0, y1: 36.5, x0: 9, x1: 68, fl: 30.3, ceil: 36.2 };          // counterweight boom chords, room floor/ceiling
  G.EH = { x0: 11, x1: 33, y0: 36.5, y1: 40.3, y2: 44.1 };                      // electrical house (two floors)
  G.WH = { x0: 36, x1: 53, y0: 36.5, y1: 43.0, dx: 44, dy: 39.5 };              // winch house, drum centre
  G.BAL = { x0: 56, x1: 68, y0: 24, y1: 36.5 };                                 // ballast box
  G.ROOMS = { ws: [12, 24], crew: [24, 33], wc: [33, 36], store: [36, 44] };
  G.CAB = { x0: -15, x1: -9, y0: 30.0, y1: 33.4 };                              // main control cabin
  G.CRAWL = [[-38.5, 0], [-22.5, 0], [-4, 17], [12, 17]];                        // crawler left end m:x, z
  G.CL = 15; G.CH = 3.2;
  G.BELT2 = { x0: -3, y0: 10.0, x1: 76, y1: 10.6 };                             // m:
  G.BELT3 = { x0: 62, y0: 8.2, x1: 138.75, y1: 12.4 };                          // world
  G.HOP = { x: 138.75 };
  G.BRI = { x0: -3, x1: 78, lo: 8.3, hi1: 13.2, hi2: 16.3 };                    // inner bridge (m:)
  G.BRO = { x0: 60, x1: 146, lo: 6.8, hi: 17.5 };                               // outer bridge (world)
  G.CAR = { xl: 133.25, xr: 144.25, deck: 6.5 };
  G.REEL = { x: 54, y: 5.4, r: 3.25 };
  /* belt transport delays (s) along the material path, measured from the moment a bucket discharges */
  G.TAU = { chute: 1.2, b1: 14, drop: 1.6, b2: 16, xfer: 0.6, b3: 14, hop: 1.0 };
  /* active face at Af = 0 (dossier 2.9); shifts by -Af */
  G.FACE = [[-104, 44], [-101, 37], [-97, 30], [-93, 30], [-91, 25], [-88.5, 20], [-85.5, 20]];
  G.FACE2 = [[-76.5, 10], [-68, 10], [-65, 5], [-62, 0]];
  G.FX0 = -122;                  // static ground is cut back to here; the block between is drawn live (m-under.js)
  /* ground / pit profile, left to right (static; the active face block is separate) */
  G.PROFILE = [[-520, 92], [-388, 92], [-360, 44], [G.FX0, 44], [G.FX0, 0], [330, 0], [358, -42], [520, -42], [550, -88], [700, -88], [730, -136], [860, -136],
    [894, -190], [1010, -190], [1046, -250], [1150, -250], [1182, -300], [1300, -300], [1400, -255], [1450, -255], [1560, -200], [1610, -200], [1720, -145], [1790, -145], [1900, -90]];
  G.BENCHCONV = [[-290, 44], [138.75, 0], [470, -42], [655, -88], [820, -136], [975, -190], [1115, -250], [1765, -145]];   // end-on conveyors: x, bench y
  G.WELLS = [[-500, 92, -330], [-470, 92, -300], [-250, 44, -330], [310, 0, -240], [500, -42, -330], [800, -136, -335]];
  G.WTABLE = [[-520, 70], [-480, 20], [-300, -80], [0, -170], [500, -260], [1000, -315], [1300, -325], [1900, -250]];
  /* strata: y0 top, y0 bottom at x = 0; dip 0.02 for boundaries flagged d; colours and hatch kinds */
  G.STRATA = [
    { n: 'Topsoil', a: 92, b: 91, da: 0, db: 0, c: '#4a3b2a', h: null },
    { n: 'Loess', a: 91, b: 86, da: 0, db: 0, c: G.C.loess, h: 'tick', hc: '#a88a4e' },
    { n: 'Main-terrace gravels', a: 86, b: 54, da: 0, db: 1, c: G.C.gravel, h: 'pebble', hc: '#7d6540' },
    { n: 'Reuver clay', a: 54, b: 42, da: 1, db: 1, c: G.C.clay, h: 'dash', hc: '#55615e' },
    { n: 'Sands and fine gravels', a: 42, b: -30, da: 1, db: 1, c: G.C.sand, h: 'stipple', hc: '#a08c58' },
    { n: 'Rotton clay', a: -30, b: -52, da: 1, db: 1, c: G.C.clay2, h: 'dash', hc: '#4c5a5c' },
    { n: 'Inden beds', a: -52, b: -120, da: 1, db: 1, c: '#cdb98a', h: 'stipple', hc: '#9a8658' },
    { n: 'Neurath sands', a: -120, b: -205, da: 1, db: 1, c: G.C.sand2, h: 'fine', hc: '#b0a276' },
    { n: 'Main seam', a: -205, b: -275, da: 1, db: 1, c: G.C.lignite, h: 'coal', hc: '#6a5444' },
    { n: 'Footwall', a: -275, b: -420, da: 1, db: 1, c: '#a99e86', h: 'dash', hc: '#7e745e' },
    { n: 'Oligocene marine sands', a: -420, b: -540, da: 1, db: 1, c: '#c9c39a', h: 'fine', hc: '#9c9670' },
    { n: 'Ratingen marine clay', a: -540, b: -620, da: 1, db: 1, c: '#6f7a78', h: 'dash', hc: '#4f5856' },
    { n: 'Devonian slate basement', a: -620, b: -1000, da: 1, db: 1, c: '#948a7c', h: 'tip', hc: '#73695c' }
  ];
  G.faultX = function (y) { return -262 + (54 - y) * (57 / 394); };
  /* how far a bench conveyor recedes before it meets the far end-slope (its bench line there sits 16 m + 6 % higher) */
  G.convZ = function (k) { var b = G.BENCHCONV[k], y = b[1] + 1.7, yf = b[1] + 16 + (92 - b[1]) * 0.06; return k === 7 ? 260 : Math.max(60, (yf - y) / 0.14); };
  G.oblique = function (x, y, z) { z = Math.abs(z); return [x + 0.30 * z, y + 0.14 * z]; };
  /* ---------------- state accessors and kinematics ---------------- */
  G.A = function () { return G.S.state.A; };
  G.cphi = function () { return cos(G.S.state.phi); };
  G.th = function () { return G.S.state.th; };
  /* boom-local -> m: (not foreshortened) */
  G.bm = function (s, n, th) { if (th == null) th = G.S.state.th; var c = cos(th), si = sin(th); return [G.P[0] - s * c + n * si, G.P[1] + s * si + n * c]; };
  /* m: superstructure point -> world */
  G.sw = function (x, y) { var st = G.S.state; return [x * cos(st.phi) - st.A, y]; };
  /* boom-local -> world */
  G.bw = function (s, n) { var p = G.bm(s, n), st = G.S.state; return [p[0] * cos(st.phi) - st.A, p[1]]; };
  /* substructure m: -> world */
  G.uw = function (x, y) { return [x - G.S.state.A, y]; };
  G.wheelC = function () { return G.bm(G.WS, G.WN); };
  /* travelling block T and tackle length for the current luff angle */
  G.tackle = function () { var b = G.bm(G.BA[0], G.BA[1]), dx = G.M1[0] - b[0], dy = G.M1[1] - b[1], L = Math.hypot(dx, dy); return { b: b, t: [b[0] + dx / L * G.LP, b[1] + dy / L * G.LP], len: L - G.LP }; };
  G.tackleLen = function (th) { var b = G.bm(G.BA[0], G.BA[1], th); return Math.hypot(G.M1[0] - b[0], G.M1[1] - b[1]) - G.LP; };
  /* feed (0..1) that left the buckets `tau` seconds ago (history ring in S.state, written by sim.js) */
  G.feedAt = function (tau) {
    var st = G.S.state, n = st.feed.length, k = tau / 0.25; if (k < 0) k = 0; if (k > n - 2) k = n - 2;
    var i = Math.floor(k), f = k - i, a = st.feed[(st.fi - i + n * 4) % n], b = st.feed[(st.fi - i - 1 + n * 4) % n]; return a + (b - a) * f;
  };
  /* ---------------- drawing helpers shared by all parts ---------------- */
  /* run fn in the superstructure frame (m: coordinates, x foreshortened by cos phi) */
  G.inSuper = function (g, fn, t) { var st = G.S.state; g.push().translate(-st.A, 0).scale(cos(st.phi), 1); fn(g, t); g.pop(); };
  G.inSub = function (g, fn, t) { g.push().translate(-G.S.state.A, 0); fn(g, t); g.pop(); };
  /* register a dynamic superstructure item. bb = m: bbox [x0,y0,x1,y1]; padded for travel */
  G.sup = function (o, bb, fn) { var S = G.S; o.bbox = [bb[0] - 15, bb[1] - 1, bb[2] + 15, bb[3] + 1]; return S.mid(o, function (g, t) { G.inSuper(g, fn, t); }); };
  G.sub = function (o, bb, fn) { var S = G.S; o.bbox = [bb[0] - 15, bb[1] - 1, bb[2] + 15, bb[3] + 1]; return S.mid(o, function (g, t) { G.inSub(g, fn, t); }); };
  /* world-anchored drafting hatch inside a rect (caller clips). kinds: stipple fine pebble dash tick coal tip */
  G.hatch = function (g, kind, x0, y0, x1, y1, col, seed) {
    var px = g.px; if (px < 1.3 || !kind) return; var v = g.view;
    if (!g._xf) { x0 = max(x0, v.x0); x1 = min(x1, v.x1); y0 = max(y0, v.y0); y1 = min(y1, v.y1); } if (x1 <= x0 || y1 <= y0) return;
    var lev = Math.ceil(Math.log(30 / px) / Math.LN2), cell = Math.pow(2, lev), c = g.ctx, ix, iy, H = XS.hash, sd = (seed || 0) + lev * 17, u = 1 / px, fill = false;
    if (kind === 'coal') cell *= 0.5; if (kind === 'fine') cell *= 0.5;
    var ix0 = Math.floor(x0 / cell), ix1 = Math.ceil(x1 / cell), iy0 = Math.floor(y0 / cell), iy1 = Math.ceil(y1 / cell);
    if ((ix1 - ix0) * (iy1 - iy0) > 9000) return;
    c.beginPath();
    for (ix = ix0; ix < ix1; ix++) for (iy = iy0; iy < iy1; iy++) {
      var h1 = H(ix * 3.1 + sd, iy * 7.7), h2 = H(ix * 5.3, iy * 2.9 + sd), x = (ix + h1) * cell, y = (iy + h2) * cell;
      if (kind === 'stipple' || kind === 'fine') { fill = true; c.rect(x, y, 1.5 * u, 1.5 * u); if (h1 > 0.5) c.rect(x + cell * 0.4, y - cell * 0.37, 1.3 * u, 1.3 * u); if (kind === 'stipple' && h2 > 0.8) { c.moveTo(x - cell * 0.3, y + cell * 0.2); c.lineTo(x + cell * 0.3, y + cell * 0.08); } }
      else if (kind === 'pebble') { var r = cell * (0.07 + 0.12 * h2); c.moveTo(x + r, y); c.ellipse(x, y, r, r * 0.7, 0, 0, 6.3); if (h1 > 0.4) { c.moveTo(x + cell * 0.45, y + cell * 0.4); c.lineTo(x + cell * 0.45 + 1.5 * u, y + cell * 0.4); } }
      else if (kind === 'dash') { y = (iy + 0.25 + 0.5 * (ix & 1)) * cell; c.moveTo(x, y); c.lineTo(x + cell * 0.55, y); }
      else if (kind === 'tick') { c.moveTo(x, y); c.lineTo(x, y + cell * 0.3); }
      else if (kind === 'coal') { c.moveTo(x, y); c.lineTo(x + cell * 0.6, y); c.moveTo(x + cell * 0.2, y + cell * 0.45); c.lineTo(x + cell * 0.5, y + cell * 0.45); }
      else if (kind === 'tip') { c.moveTo(ix * cell, (iy + h2 * 0.3) * cell); c.lineTo(ix * cell + cell * 0.9, (iy + h2 * 0.3) * cell + cell * 0.6); }
    }
    if (fill) { c.fillStyle = col; c.fill(); } c.strokeStyle = col; c.lineWidth = (kind === 'coal' ? 1.1 : 0.8) * u * g.inkScale; c.stroke();
  };
  /* generic steel lattice between two chord polylines sampled at node positions: nodesTop/Bot arrays of [x,y] (same length) */
  G.lattice = function (g, top, bot, o) {
    o = o || {}; var c = g.ctx, i, n = top.length, w = o.w || 0.6, col = o.color || G.C.steel, px = g.px, type = o.type || 'x';
    if (px * w > 1.2 && o.web !== false) {
      c.beginPath();
      for (i = 0; i < n; i++) { c.moveTo(top[i][0], top[i][1]); c.lineTo(bot[i][0], bot[i][1]); }
      for (i = 0; i < n - 1; i++) {
        if (type === 'x' || (i % 2 === 0)) { c.moveTo(top[i][0], top[i][1]); c.lineTo(bot[i + 1][0], bot[i + 1][1]); }
        if (type === 'x' || (i % 2 === 1)) { c.moveTo(bot[i][0], bot[i][1]); c.lineTo(top[i + 1][0], top[i + 1][1]); }
      }
      c.lineWidth = w * 0.62; c.strokeStyle = G.C.ink; c.stroke(); c.lineWidth = max(w * 0.62 - 2.2 / px, w * 0.2); c.strokeStyle = o.webColor || G.C.steelS; c.stroke();
    } else if (o.web !== false) { c.beginPath(); for (i = 0; i < n - 1; i += 1) { c.moveTo(top[i][0], top[i][1]); c.lineTo(bot[i + 1][0], bot[i + 1][1]); c.lineTo(top[i + 1][0], top[i + 1][1]); } c.lineWidth = 0.8 / px; c.strokeStyle = G.C.steelS; c.stroke(); }
    G.beam(g, top, w, col); G.beam(g, bot, w, col);
    if (px > 9 && o.gusset !== false) { c.beginPath(); for (i = 0; i < n; i++) { c.rect(top[i][0] - w * 0.8, top[i][1] - w * 0.8, w * 1.6, w * 1.6); c.rect(bot[i][0] - w * 0.8, bot[i][1] - w * 0.8, w * 1.6, w * 1.6); } c.fillStyle = col; c.fill(); c.lineWidth = 0.7 / px; c.strokeStyle = G.C.ink; c.stroke(); }
  };
  /* thick member with ink outline (cheap K.bar) */
  G.beam = function (g, pts, w, col, capRound) {
    var c = g.ctx, i, px = g.px; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
    c.lineCap = capRound ? 'round' : 'butt'; c.lineJoin = 'round';
    if (w * px < 1.6) { c.lineWidth = max(w, 1.1 / px); c.strokeStyle = G.C.steelS === col ? G.C.ink : XS.col.shade(col, -0.35); c.stroke(); return; }
    c.lineWidth = w; c.strokeStyle = G.C.ink; c.stroke(); c.lineWidth = max(w - 2 * min(1.3 * g.inkScale, w * px * 0.3) / px, w * 0.3); c.strokeStyle = col; c.stroke();
  };
  G.rope = function (g, x0, y0, x1, y1, wpx, col) { var c = g.ctx; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = max(wpx || 1, 0.09 * g.px) / g.px; c.strokeStyle = col || '#2b3240'; c.lineCap = 'butt'; c.stroke(); };
  /* box with fill, ink, right-side shade */
  G.box = function (g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: G.C.ink, lw: lw || 'obj' }); if (w * g.px > 10) g.shade(x + w * 0.72, y, w * 0.28, h, 0.12); };
  /* handrail in yellow along a floor line */
  G.rail = function (g, x0, y0, x1, y1, h) {
    var c = g.ctx, px = g.px; h = h || 1.1; if (px < 3.2) return; c.beginPath(); c.moveTo(x0, y0 + h); c.lineTo(x1, y1 + h);
    if (px > 7) { c.moveTo(x0, y0 + h * 0.5); c.lineTo(x1, y1 + h * 0.5); var L = Math.hypot(x1 - x0, y1 - y0), n = max(1, Math.round(L / 1.5)), i; for (i = 0; i <= n; i++) { var u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; c.moveTo(x, y); c.lineTo(x, y + h); } }
    c.lineWidth = max(1 / px, 0.05); c.strokeStyle = G.C.yel; c.stroke();
  };
  /* walkway: grating line + rail */
  G.walk = function (g, x0, y0, x1, y1, o) { var c = g.ctx; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = max(0.12, 1.2 / g.px); c.strokeStyle = '#5d6168'; c.stroke(); if (!o || o.rail !== false) G.rail(g, x0, y0, x1, y1); };
  /* stair flight with yellow stringer */
  G.stair = function (g, x0, y0, x1, y1) {
    var c = g.ctx, px = g.px; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = max(0.22, 1.2 / px); c.strokeStyle = G.C.yel; c.stroke();
    if (px > 12) { var n = Math.round(Math.abs(y1 - y0) / 0.2), i; c.beginPath(); for (i = 0; i < n; i++) { var u = (i + 0.5) / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; c.moveTo(x - 0.14, y + 0.1); c.lineTo(x + 0.14, y + 0.1); } c.lineWidth = 1 / px; c.strokeStyle = G.C.ink; c.stroke(); }
    G.rail(g, x0, y0, x1, y1, 1.0);
  };
  /* room interior: wall colour, floor band, ceiling shadow, heavy cut outline (= cutaway window) */
  G.room = function (g, x0, y0, x1, y1, wall, floor) {
    g.rect(x0, y0, x1 - x0, y1 - y0, { fill: wall }); g.rect(x0, y0, x1 - x0, 0.12, { fill: floor || '#6d6f70' });
    if (g.px > 5) { g.shade(x0, y1 - 0.45, x1 - x0, 0.45, 0.13); g.shade(x1 - 0.5, y0, 0.5, y1 - y0, 0.07); }
  };
  G.cutFrame = function (g, x0, y0, x1, y1) { g.rect(x0, y0, x1 - x0, y1 - y0, { stroke: G.C.ink, lw: 'cut' }); };
  /* a tiny pale bucket-wheel excavator / spreader silhouette for the distance */
  G.farBWE = function (g, x, y, col, sc) {
    sc = sc || 1; g.push().translate(x, y).scale(sc, sc); var st = { stroke: col, lw: max(1, 0.5 * g.px), cap: 'round' }, th = { stroke: col, lw: max(0.7, 0.2 * g.px) };
    g.rect(-30, 0, 55, 4, { fill: col }); g.poly([-14, 4, -8, 20, 8, 20, 14, 4], { fill: col }); g.poly([-9, 20, -5, 46, 5, 46, 9, 20], { fill: col });
    g.line(-8, 23, -70, 21, st); g.circle(-72, 21, 10.5, { stroke: col, lw: max(1, 0.8 * g.px) }); g.circle(-72, 21, 6, { fill: col, alpha: 0.6 });
    g.line(-5, 47, -28, 96, st); g.line(5, 47, 27, 80, st); g.line(-28, 96, 27, 80, th); g.line(27, 80, 64, 36, th); g.line(-28, 96, -60, 24, th);
    g.rect(9, 30, 59, 6.5, { fill: col, alpha: 0.75 }); g.rect(56, 24, 12, 12.5, { fill: col }); g.rect(11, 36.5, 22, 7.5, { fill: col }); g.rect(0, 8, 140, 6, { fill: col, alpha: 0.8 }); g.rect(132, 0, 12, 8, { fill: col });
    g.pop();
  };

  XS.registerScene({
    id: 'bagger', title: 'Bagger 293', subtitle: 'Bucket-wheel excavator at work in the Hambach opencast mine',
    bounds: { x0: -520, y0: -440, x1: 1900, y1: 230 }, home: { x: 30, y: 40, w: 330 }, nameSet: 'german', maxPx: 160,
    parts: ['sim.js', 'm-under.js', 'm-super.js', 'm-boom.js', 'z-bench.js', 'people.js', 'labels.js', 'night.js', 'm-flows.js'],
    background: function (g, view, t, S) {
      var K = XS.kit, n = S.state.night, mix = XS.col.mix;
      K.sky(g, view, { y0: 96, y1: 236, top: mix('#9cc0da', '#3b4f86', n), bottom: mix('#d3e2ea', '#6f80a8', n), bands: 3 });
      // high cirrus streaks and a far airliner's contrail in the upper sky (drift slowly; hidden at night)
      if (n < 0.6 && view.y1 > 240) { var c0 = g.ctx, j; for (j = 0; j < 9; j++) { var hx = -700 + ((j * 397 + t * 1.5) % 2900), hy = 300 + (j * 71 % 260), hw = 120 + (j * 53 % 140); g.ellipse(hx, hy, hw, 3 + (j % 3) * 2, { fill: '#f4f6f2', alpha: 0.35 * (1 - n) }, -0.03); g.ellipse(hx + hw * 0.4, hy + 6, hw * 0.5, 2, { fill: '#f4f6f2', alpha: 0.25 * (1 - n) }, -0.03); }
        var px0 = -400 + XS.loop(t, 600) * 2600, py0 = 470; g.line(px0 - 420, py0 - 18, px0 - 4, py0, { stroke: '#f6f6f2', lw: Math.max(1, 1.6 * g.px), alpha: 0.55, cap: 'round' }); g.line(px0 - 900, py0 - 39, px0 - 420, py0 - 18, { stroke: '#f6f6f2', lw: Math.max(1, 3.5 * g.px), alpha: 0.22, cap: 'round' }); g.poly([px0, py0, px0 - 5, py0 + 1.2, px0 - 5, py0 - 1.0], { fill: '#d8dcdc' }); }
      for (var i = 0; i < 7; i++) { var cx = -620 + XS.loop(t, 880, i / 7) * 2640, cy = 150 + (i * 37 % 60); K.cloud(g, cx, cy, 60 + (i * 53 % 50), { color: mix('#f6f6f0', '#263550', n), seed: i + 3 }); }
    },
    tour: [
      { x: 30, y: 38, w: 330, title: 'Bagger 293', text: '225 m long, 96 m tall, 14 200 tonnes, and a crew of five. It has been digging at Hambach since July 1995.' },
      { x: -74, y: 22, w: 46, onEnter: function (S, s) { var w = G.bw(G.WS, G.WN), rt = XS.rt; if (rt && rt.flyTo) rt.flyTo(w[0] + 2, w[1] + 1, Math.min(rt.W / s.w, rt.H / (s.w * 0.6))); }, title: 'The wheel', text: 'Eighteen buckets on a 21.6 m wheel. Watch one fill at the bottom, ride over the top and empty onto the belt about a second after its neighbour.' },
      { x: -50, y: 26, w: 40, title: 'One driver', text: 'The operator beside the wheel swings 72 m of boom from side to side with a joystick. The cab hangs level whatever the boom does.' },
      { x: -20, y: 40, w: 160, title: 'Follow the soil', text: 'From bucket to chute, along the boom belt, down through the middle of the turntable, out along the bridge and onto the bench conveyor: under a minute from the face to leaving the machine.' },
      { x: 0, y: 15, w: 60, title: 'Turntable and crawlers', text: 'The upper machine turns on a ring of steel balls. Below it, twelve crawlers spread the weight so thinly that the machine can stand on sand.' },
      { x: 0, y: 66, w: 130, title: 'Masts and ropes', text: 'The wheel boom hangs from the front mast; the back mast and its stays pass the load to the ballast box. Winches in the house on the rear boom do the lifting.' },
      { x: 30, y: 37, w: 60, title: 'The rear boom', text: 'Transformers, switchgear and drive converters upstairs; workshop and crew room downstairs; ballast at the far end.' },
      { x: 110, y: 16, w: 110, title: 'Bridge, loading car and cable', text: 'A telescopic conveyor bridge feeds the bench conveyor through a rail-mounted loading car. The cable drum on crawlers keeps the machine plugged in.' },
      { x: -240, y: 46, w: 420, title: 'The face and the ground', text: 'Loess, Ice Age gravels, clay and sand: 44 m of it in this face alone, and wells everywhere to keep it dry.' },
      { x: 690, y: -60, w: 2420, title: 'The whole pit', text: 'Seven benches down to the coal, nearly 400 m below the fields; the spoil goes round by belt to refill the far side. The excavator you started with is the speck at upper left. (Depths are true to scale; the benches are drawn much narrower than in reality so the whole staircase fits.)' }
    ],
    build: function (S) {
      var K = XS.kit, C = G.C; G.S = S;
      /* S.state: everything the simulation integrates (sim.js) */
      var feed = []; for (var i = 0; i < 280; i++) feed.push(1);
      S.state = { wa: 0, wspd: 1, phi: -0.2, pdir: 1, pdwell: 0, pmode: 'sweep', th: G.TH[2] * G.DEG, A: 0, Af: 0, backed: 0, trav: 0, drum: 0, slewp: 0,
        feed: feed, fi: 0, facc: 0, cut: 1, night: 0, lights: 0, b1: 1, b2: 1, b3: 1, lock: 0, idx: 0, boulder: -1, a1n: 0, horn: 0, stairUp: 0, mode: 'idle', tgtA: 0, card: -1, adv: 0, cA0: 0 };

      /* ======================= far scenery (static, behind the ground) ======================= */
      S.back({ z: -200, name: 'far end-slope', bbox: [-400, -340, 1900, 130] }, function (g) {
        var pts = [], i, P = G.PROFILE, c = g.ctx, far = function (p) { return [p[0] + 230, p[1] + 16 + (92 - p[1]) * 0.06]; };
        var prof = [[-388, 92], [-360, 44], [330, 0], [358, -42], [520, -42], [550, -88], [700, -88], [730, -136], [860, -136], [894, -190], [1010, -190], [1046, -250], [1150, -250], [1182, -300], [1700, -300]];
        pts.push(-400, 108); for (i = 0; i < prof.length; i++) { var q = far(prof[i]); pts.push(q[0], q[1]); } pts.push(1900, -340, -400, -340);
        g.poly([-400, 108, 1900, 108, 1900, -340, -400, -340], { fill: C.far2 }); g.poly(pts, { fill: C.far });
        // bench lines across the end wall, slope shading bands
        c.beginPath(); [92, 44, 0, -42, -88, -136, -190, -250].forEach(function (y, k) { var q = far([0, y]); c.moveTo(-400, q[1]); c.lineTo(1900, q[1]); });
        g.paint({ stroke: '#b3b09c', lw: 'fine' });
        if (g.px > 0.5) { // collecting conveyors climbing the end slope to the junction
          c.beginPath(); [[330, 0], [520, -42], [700, -88], [860, -136], [1010, -190], [1150, -250]].forEach(function (b) { var q = far(b); c.moveTo(q[0] + 60, q[1]); c.lineTo(q[0] + 60 + (108 - q[1]) * 3.2, 108); });
          g.paint({ stroke: '#8f8c7c', lw: 'fine' });
          g.rect(690, 108, 26, 6, { fill: '#a8a593' }); g.rect(722, 108, 10, 11, { fill: '#a8a593' }); g.rect(740, 108, 30, 4, { fill: '#a8a593' });
        }
        G.farBWE(g, 550, -24, '#b5b29f', 1); G.farBWE(g, 1010, -112, '#bdbaa7', 0.9);
      });
      S.back({ z: -190, name: 'horizon', bbox: [-520, 92, 1900, 180] }, function (g) {
        var col = '#b9c3c0', c = g.ctx, hy = 108;
        // power station: three hyperboloid cooling towers, boiler house, two stacks
        [[-330, 26, 11], [-300, 30, 13], [-268, 22, 9]].forEach(function (tw) { var x = tw[0], h = tw[1], r = tw[2]; g.path(function (c) { c.moveTo(x - r, hy); c.quadraticCurveTo(x - r * 0.35, hy + h * 0.6, x - r * 0.62, hy + h); c.lineTo(x + r * 0.62, hy + h); c.quadraticCurveTo(x + r * 0.35, hy + h * 0.6, x + r, hy); c.closePath(); }, { fill: col }); g.shadePoly([x + r * 0.2, hy, x + r, hy, x + r * 0.5, hy + h * 0.6, x + r * 0.62, hy + h, x + r * 0.2, hy + h], 0.08); });
        g.rect(-250, hy, 26, 15, { fill: col }); g.rect(-222, hy, 2, 34, { fill: col }); g.rect(-216, hy, 2, 30, { fill: col });
        // pylon line
        [-200, -150, -100, -50, 0].forEach(function (x, i) { g.poly([x - 2, hy, x, hy + 12, x + 2, hy], { fill: col }); g.line(x - 4, hy + 10, x + 4, hy + 10, { stroke: col, lw: 1 }); g.line(x - 3, hy + 7.5, x + 3, hy + 7.5, { stroke: col, lw: 1 }); if (i) K.cable(g, [x - 50, hy + 10], [x, hy + 10], 2.5, { color: col, lw: 0.6 }); });
        // Sophienhoehe
        g.path(function (c) { c.moveTo(1230, hy); c.quadraticCurveTo(1330, hy + 30, 1420, hy + 52); c.quadraticCurveTo(1520, hy + 68, 1640, hy + 56); c.quadraticCurveTo(1760, hy + 40, 1900, hy + 20); c.lineTo(1900, hy); c.closePath(); }, { fill: '#7d9a80' });
        g.path(function (c) { c.moveTo(1460, hy + 40); c.quadraticCurveTo(1520, hy + 52, 1590, hy + 42); c.quadraticCurveTo(1520, hy + 34, 1460, hy + 40); }, { fill: '#a5bd8a' });
        g.rect(1548, hy + 60, 1.2, 8, { fill: '#6d8a72' }); g.rect(1546.5, hy + 67, 4.2, 1.6, { fill: '#6d8a72' });
        // village beyond the wood (left edge)
        g.poly([-500, 92, -500, 99, -497, 101, -494, 99, -494, 92], { fill: '#b9a999' }); g.poly([-490, 92, -490, 100, -488.5, 112, -487, 100, -487, 92], { fill: '#a9a39b' });
        g.poly([-484, 92, -484, 97, -480, 100, -476, 97, -476, 92], { fill: '#c2a48f' });
      });

      /* ======================= strata and ground (static) ======================= */
      function profPath(c) { var P = G.PROFILE, i; c.moveTo(P[0][0] - 2, P[0][1]); for (i = 0; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.lineTo(1902, -90); c.lineTo(1902, -1000); c.lineTo(-522, -1000); c.closePath(); }
      G.profPath = profPath;
      G.strataY = function (y0, dip, x, left) { return y0 - (dip ? 0.02 * x : 0) + (left && dip ? 14 : 0); };
      /* fill strata inside whatever clip is active; used by the static ground and by the live face block */
      G.drawStrata = function (g, xa, xb) {
        var c = g.ctx, side, k, SY = G.strataY;
        for (side = 0; side < 2; side++) {
          var left = side === 0, x0 = left ? -522 : G.faultX(240), x1 = left ? G.faultX(-1000) : 1902; if (xb < (left ? -522 : -280) || xa > (left ? -200 : 1902)) continue;
          g.push(); g.clip(function (c) { if (left) { c.moveTo(-522, 240); c.lineTo(G.faultX(240), 240); c.lineTo(G.faultX(-1000), -1000); c.lineTo(-522, -1000); } else { c.moveTo(G.faultX(240), 240); c.lineTo(1902, 240); c.lineTo(1902, -1000); c.lineTo(G.faultX(-1000), -1000); } c.closePath(); });
          for (k = 0; k < G.STRATA.length; k++) {
            var s = G.STRATA[k], ya0 = SY(s.a, s.da, x0, left), ya1 = SY(s.a, s.da, x1, left), yb0 = SY(s.b, s.db, x0, left), yb1 = SY(s.b, s.db, x1, left);
            g.poly([x0, ya0 + 0.05, x1, ya1 + 0.05, x1, yb1, x0, yb0], { fill: s.c });
            if (s.h && g.px > 1.3) { g.push(); g.clip(function (c) { c.moveTo(x0, ya0); c.lineTo(x1, ya1); c.lineTo(x1, yb1); c.lineTo(x0, yb0); c.closePath(); }); G.hatch(g, s.h, max(xa, x0), min(yb0, yb1), min(xb, x1), max(ya0, ya1), s.hc, k * 13); g.pop(); }
            if (g.px > 0.5 && k > 0) g.line(x0, ya0, x1, ya1, { stroke: XS.col.shade(s.c, -0.3), lw: 'hair' });
          }
          // thin lignite bands in the Inden beds, lignite streaks in the Rotton clay, sand partings in the seam
          [[-70, 2], [-88, 3], [-104, 2], [-38, 0.7], [-46, 0.6]].forEach(function (b) { g.poly([x0, SY(b[0], 1, x0, left), x1, SY(b[0], 1, x1, left), x1, SY(b[0] - b[1], 1, x1, left), x0, SY(b[0] - b[1], 1, x0, left)], { fill: C.lignite }); });
          [-228, -252].forEach(function (y) { g.poly([x0, SY(y, 1, x0, left), x1, SY(y, 1, x1, left), x1, SY(y - 1, 1, x1, left), x0, SY(y - 1, 1, x0, left)], { fill: '#c8b888' }); });
          g.pop();
        }
      };
      S.back({ z: -100, name: 'strata', bbox: [-522, -1000, 1902, 93] }, function (g) {
        var c = g.ctx, v = g.view, i;
        g.push(); g.clip(profPath);
        G.drawStrata(g, v.x0, v.x1);
        // xylite logs in the seam at close zoom
        if (g.px > 3) { var r = XS.rand(77); for (i = 0; i < 140; i++) { var x = r.range(400, 1320), y = G.strataY(r.range(-272, -208), 1, x, false), L = r.range(2, 6); if (g.vis(x, y - 1, x + L, y + 1)) g.rrect(x, y, L, 0.5 + r() * 0.5, 0.25, { fill: '#8a6a4a', stroke: '#2a1c14', lw: 'hair' }); } }
        // dump: tipped overburden in 34 degree layers
        g.push(); g.clip(function (c) { c.moveTo(1300, -300); [[1400, -255], [1450, -255], [1560, -200], [1610, -200], [1720, -145], [1790, -145], [1902, -89]].forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(1902, -300); c.closePath(); });
        g.rect(1300, -300, 602, 215, { fill: C.dump });
        if (g.px > 0.45) { c.beginPath(); for (i = 0; i < 70; i++) { var bx = 1250 + i * 14; c.moveTo(bx, -300); c.lineTo(bx + 330, -78); } g.paint({ stroke: i % 2 ? '#a08d66' : '#9a8a6a', lw: 'hair' }); c.beginPath(); for (i = 0; i < 24; i++) { var b2 = 1256 + i * 42; c.moveTo(b2, -300); c.lineTo(b2 + 330, -78); } g.paint({ stroke: '#8d9288', lw: 'fine', alpha: 0.6 }); }
        G.hatch(g, 'stipple', 1300, -300, 1902, -85, '#8f7d58', 91);
        g.pop();
        // fault
        g.line(G.faultX(54), 54, G.faultX(-1000), -1000, { stroke: '#8a4a36', lw: 'obj' });
        if (g.px > 2) g.line(G.faultX(54) + 0.8, 54, G.faultX(-1000) + 0.8, -1000, { stroke: '#8a4a36', lw: 'hair', dash: [5, 4] });
        // water table: dashed blue line with inverted triangles
        g.polyline(G.WTABLE, { stroke: C.water, lw: 'obj', dash: [9, 5] });
        if (g.px > 0.5) for (i = 0; i < G.WTABLE.length - 1; i++) { var a = G.WTABLE[i], b = G.WTABLE[i + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, sz = max(2.5, 7 / g.px); g.poly([mx - sz, my + sz * 1.6, mx + sz, my + sz * 1.6, mx, my + 0.2], { fill: C.water }); }
        g.pop();
      });
      S.back({ z: -90, name: 'ground line + surfaces', bbox: [-522, -302, 1902, 96] }, function (g) {
        var P = G.PROFILE, i, c = g.ctx;
        // surface dressings (seen, not cut): field, bench gravel, coal floor
        g.rect(-520, 92, 132, 0.5, { fill: C.field }); g.rect(-520, 92, 14, 0.9, { fill: C.forest });
        g.polyline(P, { stroke: C.ink, lw: 'cut', join: 'round' });
        // talus wedges at the heel of every working face
        [[-360, 44, 1], [358, -42, 1], [550, -88, 1], [730, -136, 1], [894, -190, 1], [1046, -250, 1], [1182, -300, 1]].forEach(function (h) { g.poly([h[0] - 0.5, h[1], h[0] + 9, h[1], h[0] - 1.5, h[1] + 2.2], { fill: h[1] < -240 ? '#4a362c' : '#cbb680', stroke: C.ink, lw: 'fine' }); });
        // loose coal on bench 7 and the pit floor
        g.rect(1046, -250, 104, 0.5, { fill: '#33251e' }); g.rect(1182, -300, 118, 0.5, { fill: '#33251e' });
        // sump pond on the pit floor with pump barge
        g.poly([1222, -300, 1228, -302, 1256, -302, 1262, -300], { fill: C.water, stroke: C.ink, lw: 'fine' }); g.rect(1236, -300.3, 7, 1.1, { fill: '#c8c4b4', stroke: C.ink, lw: 'fine' }); g.rect(1238, -299.2, 2.5, 1.6, { fill: '#e0b030', stroke: C.ink, lw: 'hair' });
        K.pipe(g, [[1241, -299.6], [1262, -299.6], [1300, -299.4]], 0.5, { color: '#3f6f9a' });
        // small reedy pond on bench 3
        g.poly([398, -42, 402, -43.2, 418, -43.2, 423, -42], { fill: C.water, stroke: C.ink, lw: 'fine' });
        if (g.px > 4) for (i = 0; i < 14; i++) g.line(399 + i * 0.4, -42, 399 + i * 0.4 + 0.1, -40.6 - XS.hash(i, 4) * 0.8, { stroke: '#5c7a3a', lw: 'fine' });
      });
      /* wells: bore, casing, gravel pack, screen in sands, pump; rising flow is dynamic (z-bench.js) */
      S.back({ z: -85, name: 'wells', bbox: [-505, -340, 805, 96] }, function (g) {
        G.WELLS.forEach(function (w) {
          var x = w[0], top = w[1], bot = w[2]; if (!g.vis(x - 3, bot, x + 3, top + 4)) return;
          g.rect(x - 0.6, bot, 1.2, top - bot, { fill: '#cfd3d2', stroke: C.ink, lw: 'fine' }); g.rect(x - 0.22, bot + 6, 0.44, top - bot - 6, { fill: '#3f6f9a' });
          if (g.px > 2) { var y; for (y = bot + 10; y < top - 12; y += 3) { var cl = false; if (!cl) g.line(x - 0.6, y, x + 0.6, y, { stroke: '#7a8286', lw: 'hair' }); } }
          g.rect(x - 0.42, bot + 2, 0.84, 4.2, { fill: '#2f5f8f', stroke: C.ink, lw: 'fine' });
          g.rect(x - 1.1, top, 2.2, 1.7, { fill: '#9aa3a6', stroke: C.ink, lw: 'fine' }); g.rect(x - 0.3, top + 1.7, 0.6, 0.5, { fill: C.water, stroke: C.ink, lw: 'hair' });
        });
      });
      /* bench conveyors receding obliquely into the page (pale), with lamp masts */
      S.back({ z: -80, name: 'bench conveyors receding' }, function (g) {
        G.BENCHCONV.forEach(function (b, k) {
          var x = b[0], y = b[1] + 1.7, z = G.convZ(k), e = G.oblique(x, y, z), i, f0 = G.oblique(x - 9, b[1], 0), f1 = G.oblique(x + 11, b[1], 0), f2 = G.oblique(x + 11, b[1], z + 4), f3 = G.oblique(x - 9, b[1], z + 4);
          // the graded conveyor corridor on the bench floor, receding to the end slope: the belt and the shifting crawler sit on it
          g.poly([f0[0], f0[1], f1[0], f1[1], f2[0], f2[1], f3[0], f3[1]], { fill: '#cdbf98', alpha: 0.8 });
          g.line(f1[0], f1[1], f2[0], f2[1], { stroke: '#b3a57c', lw: 'fine' }); g.line(f0[0], f0[1], f3[0], f3[1], { stroke: '#b3a57c', lw: 'hair' });
          g.line(x, y, e[0], e[1], { stroke: '#77766c', lw: max(1, 1.2 * min(g.px, 3)), alpha: 0.75 }); g.line(x, y - 1.2, e[0], e[1] - 0.6, { stroke: '#9a988a', lw: 'fine', alpha: 0.7 });
          if (g.px > 0.9) for (i = 1; i <= 20; i++) { var q = G.oblique(x, b[1], i * 25); if (i * 25 > z) break; g.line(q[0] + 2, q[1], q[0] + 2, q[1] + 6 * (1 - i * 0.05), { stroke: '#8d8b80', lw: 'hair' }); }
          if (k < 7 && g.px > 0.7) { // drive / transfer station where the belt meets the end slope: low house with a pitched roof
            var hx = e[0] + 0.5, hy = e[1] - 1.7 + 0.14 * 4; g.rect(hx - 3, hy, 6, 3.2, { fill: '#bdb9a8', stroke: '#8d8b80', lw: 'hair' }); g.poly([hx - 3.4, hy + 3.2, hx, hy + 4.6, hx + 3.4, hy + 3.2], { fill: '#a9a595', stroke: '#8d8b80', lw: 'hair' });
            if (g.px > 4) { g.rect(hx - 2.2, hy, 1.0, 2.0, { fill: '#9d998a' }); g.rect(hx + 0.6, hy + 1.6, 1.6, 0.8, { fill: '#c9d3d2' }); } }
        });
      });
    }
  });
})();
