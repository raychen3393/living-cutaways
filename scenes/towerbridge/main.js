/* ============================================================================================
   TOWER BRIDGE, LONDON, about 1900 — longitudinal section on the centre line, looking east (downstream).
   North is LEFT (x < 0), south is RIGHT. x = 0 where the leaves meet, y = 0 at Trinity High Water.
   main.js        : registration, shared namespace XS.sc_towerbridge (= S.T), simulation, sky, strata, river,
                    the cut structure (piers, towers, abutments, viaducts, decks) and room shells
   struct.js      : chains, rods, walkway, tower steel, roofs, parapets, lamps (beyond the cut)
   mech-bascule.js: leaves, quadrants, pier engines and gearing, pier accumulators, bolts, cabins, signals, barriers
   z-engines.js   : south approach arches: valve house, accumulator tower, chimney, pumping engines, boilers
   z-south.js     : workshop, stables, mess, lamp room, Bridge Master's tower, south foreshore
   z-north.js     : north vaults, abutment, towers' interiors (stairs, lifts, upper floors), walkway life
   traffic.js     : road vehicles, deck pedestrians, river craft, the barque
   stories.js     : actions and scripted stories
   labels.js      : hotspots and zone captions
   Geometry convention: most things are written once in "a-coordinates" (a = |x|, south positive) and drawn for
   both sides with s = -1 (north) / +1 (south): world x = s * a.
   ============================================================================================ */
XS.registerScene({
  id: 'towerbridge',
  title: 'Tower Bridge',
  subtitle: 'London, about 1900: steam, water and counterweights',
  bounds: { x0: -275, y0: -45, x1: 295, y1: 82 },
  home: { x: 10, y: 34, w: 250 },
  fit: { anchor: 'bottom' },            // r4: whole-drawing Fit sits on the clay, extra height goes to sky (no beige strip under the bounds)
  nameSet: 'victorian',
  maxPx: 150,
  parts: ['z-farbank.js', 'struct.js', 'z-horse.js', 'mech-bascule.js', 'z-engines.js', 'z-south.js', 'z-north.js', 'traffic.js', 'stories.js', 'z-life.js', 'z-ground.js', 'labels.js'],

  background: function (g, view, t, S) {
    var K = XS.kit, n = S.state.night, mix = XS.col.mix;
    var f = S.state.fog, fc = mix('#d8d1b4', '#3a3d52', n);     // fog flattens the sky to one dull yellow-grey
    K.sky(g, view, { y0: 1, y1: 82, top: mix(mix('#b3c3cd', '#151a33', n), fc, 0.8 * f), bottom: mix(mix('#e6dbc2', '#4a4658', n), fc, 0.9 * f), bands: 5 });
    if (n > 0.4) { g.alpha(n); K.stars(g, view, { n: 120, cell: 220 }); g.alpha(1); }
    for (var i = 0; i < 6; i++) K.cloud(g, -330 + XS.loop(t, 1500, i / 6) * 700, 50 + (i * 37 % 23), 34 + (i * 53 % 22), { color: mix('#f1ece0', '#343a56', n), alpha: 0.8 * (1 - 0.8 * f) });
  },

  tour: [
    { x: 0, y: 35, w: 300, title: 'The whole bridge, about 1900', text: 'A suspension bridge, a pair of see-saws and a steam power station, dressed as a Gothic castle. North is to the left; we are looking downstream.' },
    { x: 0, y: 14, w: 95, title: 'The opening span', text: 'Two balanced leaves close a 200 ft gap; four bolts lock their noses. Shut, there is about 29 ft (8.8 m) beneath them at high water.' },
    { x: -41, y: 0, w: 46, title: 'Inside a pier', text: 'Pivot shaft, counterweight, chamber and rack quadrant: the leaf is a see-saw whose short end swings down into the pier.' },
    { x: -44, y: 5, w: 18, title: 'The water engines', text: 'Three-cylinder hydraulic engines and their gearing turn the pinions. Two sets per pier, each able to do the job alone.' },
    { x: -41, y: -10, w: 60, title: 'Foundations', text: 'Twelve iron caissons per pier, sunk into London Clay and filled with concrete, carry the towers.' },
    { x: -41, y: 36, w: 50, title: 'A steel tower in a stone coat', text: 'Columns, bracing, stairs and two hydraulic lifts hide behind granite and Portland stone.' },
    { x: 0, y: 45, w: 100, title: 'The high-level walkways', text: 'Cantilevers, a suspended span, and the great ties that balance the pull of the chains. The pressure pipes cross here too.' },
    { x: -92, y: 24, w: 110, title: 'The side span', text: 'Stiffened chains, hanging rods and a deck of 22-ton cross girders; horse traffic above.' },
    { x: 170, y: 5, w: 34, title: 'The pumping engines', text: 'Two 360 hp tandem-compound steam engines force water to 750 lb per square inch.' },
    { x: 195, y: 4, w: 30, title: 'Boilers and coal', text: "Hand-fired Lancashire boilers: all the bridge's power starts on a stoker's shovel." },
    { x: 150, y: 14, w: 40, title: 'The accumulators', text: 'Hundred-ton weights riding on water store the work of the pumps until a ship whistles. Press "Raise the bridge" to spend it.' }
  ],

  build: function (S) {
    var K = XS.kit, M = XS.mat, INK = XS.INK, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, mixc = XS.col.mix;

    /* ======================================= SHARED NAMESPACE ======================================= */
    var T = XS.sc_towerbridge = S.T = {
      PX: 34.52, PY: 7.30,                      // pivot (a, y)
      PIER0: 30.48, PIER1: 51.82,               // pier river face / landward face
      TW0: 32.7, TW1: 49.6,                     // tower outer faces
      REC: 36.4,                                // back of the tall river-face recess the raised leaf stands in
      WALL: 1.2,                                // tower wall thickness in section
      COLR: 35.05, COLL: 47.25,                 // tower column centres
      F1: 27.3, F2: 35.8, F3: 43.6, F4: 49.5, EAVES: 52, RIDGE: 60, FLECHE: 65,
      ARCH: 18.3,                               // crown of road archway
      ROAD: 9.0,
      ABUT0: 134.11, ABUT1: 143.26,
      CHA: [138.7, 21.0], CHB: [108.0, 10.3], CHC: [45.9, 46.0],     // chain pins
      WK0: 43.2, WKD: 43.6, WK1: 49.2, WKC: 18.29,                   // walkway chords, cantilever tip
      STA0: 45.2, STA1: 47.9,                   // stair well (a range of the flights)
      LIFTA: 43.5, LIFTW: 1.83, LIFTH: 2.74,    // lift car centre, size
      RACKR: 12.8, PINR: 0.5,
      MR: [37.5, 2.5, 50.0, 8.3],               // pier machinery room window
      ACC: [40.5, -8.0, 46.5, 2.3],             // pier accumulator shaft window
      VA: { n: 10, x0: 144.9, mod: 12.6, span: 11.0, pier: 1.6 },   // viaduct arches
      FLOOR_S: 1.6, FLOOR_N: 2.0, QUAY: 2.0,
      OPEN: 86 * PI / 180,
      C: { ink: '#1b2333', granite: '#b9b3aa', graniteSh: '#8f8a84', portland: '#e6dfcf', portlandSh: '#c3bba8', soot: '#9a958a',
           stock: '#c9a86a', stockSh: '#a3854f', engBrick: '#6b5a52', redBrick: '#a8563c', glazed: '#efece2',
           choc: '#5a3a2e', chocHi: '#7a5242', chocSh: '#3d2720', mgreen: '#2f5d45', bright: '#c9ced1', brass: '#c9a03c', copper: '#b56a3c',
           press: '#8e3b2c', ret: '#5d646b', lag: '#e9e4d6', concrete: '#9c9588', clay: '#6f6a5f', gravel: '#c9a45e', mud: '#4a483d',
           water: '#7d7a55', waterCut: '#5f6247', slate: '#4a5560', lead: '#7c858c', timber: '#a37b4f', paving: '#4c4038', setts: '#77736c',
           fire: '#f29a2e', fire2: '#ffd36b', gas: '#ffd98a', sigRed: '#c2281f', sigGreen: '#2e8f5e', navy: '#232c45', overall: '#3e5a82', coal: '#26262b', cream: '#eadfc4' }
    };
    var C = T.C;
    T.ROADPTS = [[-275, 6.40], [-143.26, 8.60], [-134.11, 8.60], [-92, 8.80], [-51.82, 9.00], [-34.0, 9.00], [-20, 9.45], [-10, 9.75], [0, 9.90], [10, 9.75], [20, 9.45], [34.0, 9.00], [51.82, 9.00], [92, 8.80], [134.11, 8.60], [143.26, 8.60], [295, 4.80]];
    T.roadY = function (x) { var p = T.ROADPTS, i; if (x <= p[0][0]) return p[0][1]; for (i = 1; i < p.length; i++) if (x <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return p[p.length - 1][1]; };
    T.BED = [[-134.11, -1.0], [-118, -6.5], [-100, -8.6], [-60, -9.4], [-52.4, -9.6], [-29.9, -9.6], [-15, -10.3], [0, -10.5], [15, -10.3], [29.9, -9.6], [52.4, -9.6], [60, -9.4], [100, -8.6], [120, -6.5], [134.11, -1.0]];
    T.bedY = function (x) { var p = T.BED, i; if (x <= p[0][0]) return p[0][1]; for (i = 1; i < p.length; i++) if (x <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (x - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return p[p.length - 1][1]; };
    T.mx = function (s, pts) { var o = [], i; for (i = 0; i < pts.length; i += 2) o.push(s * pts[i], pts[i + 1]); return o; };
    T.mp = function (s, pts) { var o = [], i; for (i = 0; i < pts.length; i++) o.push([s * pts[i][0], pts[i][1]]); return o; };
    T.xl = function (s, a, w) { return s > 0 ? a : -(a + w); };                       // left edge in world x of a rect given in a-coords
    T.rect = function (g, s, a, y, w, h, st) { g.rect(s > 0 ? a : -(a + w), y, w, h, st); };
    /* leaf outline in pivot-local coords (u towards mid-river, v up) */
    T.LEAF = [0.52, 1.70, 14.52, 2.15, 24.52, 2.45, 34.52, 2.60, 34.52, 1.70, 29.52, 1.40, 24.52, 0.90, 19.52, 0.20, 14.52, -0.80, 9.52, -2.10, 4.04, -3.80, 1.52, -4.00, -1.98, -2.30, -15.0, -2.30, -15.0, 1.0, -0.98, 1.0];
    T.leafTop = function (u) { return u < 14.52 ? 1.70 + (u - 0.52) * 0.45 / 14 : u < 24.52 ? 2.15 + (u - 14.52) * 0.03 : 2.45 + (u - 24.52) * 0.015; };
    T.leafBot = function (u) { var p = T.LEAF, i; for (i = 8; i < 22; i += 2) if (u <= p[i] && u >= p[i + 2]) return p[i + 3] + (p[i + 1] - p[i + 3]) * (u - p[i + 2]) / (p[i] - p[i + 2]); return -2.3; };
    T.th = function (s) { return s < 0 ? S.state.thN : S.state.thS; };                // leaf angle, radians, 0 = shut
    T.tau = function () { return S.actionRunning('raise') ? S.actionTime('raise') : -1; };
    T.viaY = function (s, a) { return 8.6 - (a - 143.26) / (s > 0 ? 40 : 60); };      // approach road level
    T.arch = function (s, n) {                                                        // arch n = 1..10 → {a0, a1, floor, spring, crown}
      var a0 = T.VA.x0 + T.VA.mod * (n - 1), fl = s > 0 ? T.FLOOR_S : T.FLOOR_N, cr = s > 0 ? 6.2 - Math.max(0, n - 5) * 0.3 : 6.4 - Math.max(0, n - 4) * 0.12;
      return { a0: a0, a1: a0 + T.VA.span, floor: fl, crown: cr, spring: cr - (s > 0 ? 2.6 : 2.4), x0: s > 0 ? a0 : -(a0 + T.VA.span), x1: s > 0 ? a0 + T.VA.span : -a0, xc: s * (a0 + 5.5) };
    };
    T.stairRoute = function (s, down) {                                                // dog-leg stair, road to walkway
      var pts = [[s * (T.STA0 - 0.9), T.ROAD], [s * T.STA0, T.ROAD]], n = 14, r = (T.F3 - T.ROAD) / n, i;
      for (i = 1; i <= n; i++) pts.push([s * (i % 2 ? T.STA1 : T.STA0), T.ROAD + r * i]);
      pts.push([s * (T.STA0 - 0.9), T.F3]);
      return down ? pts.slice().reverse() : pts;
    };
    T.lit = function () { return (T.litDrawn = S.state.night > 0.5); };
    /* smooth trapezoid: accelerate 0-15 %, constant, decelerate 82-100 % */
    T.trap = function (u) { var v = 1 / 0.835; return u <= 0 ? 0 : u >= 1 ? 1 : u < 0.15 ? v * u * u / 0.3 : u < 0.82 ? v * (0.075 + u - 0.15) : 1 - v * (1 - u) * (1 - u) / 0.36; };
    T.leafAt = function (tau, s) {                                                     // closed-form leaf angle for raise-action time
      if (tau < 0) return 0;
      var tr = s > 0 ? 55 : 56.5, tl = s > 0 ? 209.5 : 208, th;
      if (tau < tl) th = T.trap((tau - tr) / 60); else { th = 1 - T.trap((tau - tl) / 60); var x = tau - tl - 60; if (x > 0 && x < 1) th = 0.0012 * Math.abs(sin(x * PI * 2)) * (1 - x); }
      return th * T.OPEN;
    };
    T.wind = function (t) { return 1.6 + 0.5 * sin(t * 0.09); };

    /* ======================================= STATE AND SIMULATION ======================================= */
    S.state = {
      thN: 0, thS: 0, wN: 0, wS: 0,            // leaf angles and angular speeds (rad, rad/s)
      bolt: 1, chain: 0, closed: 0, sem: 0,    // nose bolts home 0..1, barrier chains up 0..1, road closed flag, river semaphore 0..1 (1 = open)
      tide: -0.8, night: 0, fog: 0,
      hE1: 0.93, hE2: 0.9, hPS: 0.94, hPN: 0.94,   // accumulator charge fractions
      a1: 0.4, a2: 2.1, rpm1: 11, rpm2: 0,     // pumping engines
      psi: 750, steam: 78, fire: 0.5, demand: 0,
      vx: [], vw: [], px: [], pdir: [], pwait: []   // traffic (filled by traffic.js)
    };
    T.ST = S.state;      // parts cache this object as `st`; reset() refills it in place (see reset below)
    var accKeys = { pier: [[0, 0.95], [55, 0.95], [115, 0.30], [205, 0.86], [208, 0.86], [268, 0.45], [300, 0.8]], eng: [[0, 0.95], [56.5, 0.95], [116.5, 0.55], [205, 0.85], [209.5, 0.85], [269.5, 0.6], [300, 0.9]] };
    S.onUpdate(function (t, dt) {
      var st = S.state, tau = T.tau(), k, a, ts = S.actionRunning('stoke') ? S.actionTime('stoke') : -1;
      a = T.leafAt(tau, 1); st.wS = dt > 0 ? (a - st.thS) / dt : 0; st.thS = a;
      a = T.leafAt(tau, -1); st.wN = dt > 0 ? (a - st.thN) / dt : 0; st.thN = a;
      st.demand = clamp((Math.abs(st.wS) + Math.abs(st.wN)) / 0.06, 0, 1);
      st.bolt = tau < 0 ? 1 : tau < 52 ? 1 : tau < 55 ? 1 - (tau - 52) / 3 : tau < 270 ? 0 : clamp((tau - 270) / 3, 0, 1);
      st.chain = tau < 0 ? 0 : clamp((tau - 40) / 8, 0, 1) * (1 - clamp((tau - 274) / 5, 0, 1));
      st.closed = tau >= 10 && tau < 279 ? 1 : 0;
      st.sem = tau < 0 ? 0 : clamp((tau - 115) / 2.5, 0, 1) * (1 - clamp((tau - 205) / 2.5, 0, 1));
      // tide: the "tide" action runs one full cycle; otherwise late flood, an hour before high water
      var tt = S.actionRunning('tide') ? S.actionTime('tide') : -1, tgt = tt >= 0 ? XS.seq(tt, [[0, -0.8], [6, 0, 'inOut'], [50, -6.4, 'inOut'], [90, -0.8, 'inOut']]) : -0.8;
      if (tau >= 0 && tgt < -1.5) tgt = -1.0;
      st.tide += clamp(tgt - st.tide, -dt * 1.2, dt * 1.2);
      st.night += ((S.actionRunning('night') ? 1 : 0) - st.night) * Math.min(1, dt * 0.5);
      st.fog += ((S.actionRunning('fog') ? 1 : 0) - st.fog) * Math.min(1, dt * 0.35);
      if ((st.night > 0.5) !== !!T.litDrawn) { T.litDrawn = st.night > 0.5; S.redrawStatic(); }
      // accumulators: targets from the action scripts, eased; a slow sawtooth "breathing" when idle
      var br = 0.035 * XS.pingpong(t, 46), tp = 0.955 - br * 0.5, te = 0.95 - br;
      if (tau >= 0) { tp = XS.seq(tau, accKeys.pier); te = XS.seq(tau, accKeys.eng); }
      if (ts >= 0) { te = Math.min(te, ts < 30 ? 0.2 : XS.map(clamp(ts, 30, 70), 30, 70, 0.2, 0.97)); tp = Math.min(tp, ts < 45 ? 0.2 : XS.map(clamp(ts, 45, 66), 45, 66, 0.2, 0.96)); }
      k = Math.min(1, dt * 1.6);
      st.hPS += (tp - st.hPS) * k; st.hPN += (tp - 0.01 - st.hPN) * Math.min(1, dt * 1.1);
      st.hE1 += (te - st.hE1) * Math.min(1, dt * 0.9); st.hE2 += (te - 0.035 - st.hE2) * Math.min(1, dt * 0.7);
      // pumping engines: throttled by the accumulator tell-tale chain; No. 2 runs only for a lift or when raising pressure
      var h = (st.hE1 + st.hE2) / 2, want = 36 * clamp((0.97 - h) / 0.25, 0.3, 1), r1 = want, r2 = (tau >= 0 && tau < 296) || (ts >= 25 && ts < 70) ? want : 0;
      if (ts >= 0 && ts < 20) r1 = 0; if (tau >= 0 && tau < 290) { r1 = Math.max(r1, tau < 10 ? 12 + tau * 2.4 : 36); r2 = tau < 2 ? 0 : Math.max(r2, tau < 10 ? (tau - 2) * 4.5 : 36); }
      st.rpm1 += (r1 - st.rpm1) * Math.min(1, dt * 0.45); st.rpm2 += (r2 - st.rpm2) * Math.min(1, dt * 0.4);
      st.a1 += st.rpm1 * PI / 30 * dt; st.a2 += st.rpm2 * 1.07 * PI / 30 * dt;
      st.psi = 750 - 62 * st.demand - (ts >= 0 && ts < 35 ? 750 * (1 - clamp((ts - 25) / 10, 0, 1)) : 0);
      // boilers
      var hard = (tau >= 55 && tau < 290) || (ts >= 0 && ts < 70);
      st.fire += ((hard ? 1 : 0.5) - st.fire) * Math.min(1, dt * 0.3);
      var sTgt = ts >= 0 ? XS.map(clamp(ts, 0, 20), 0, 20, 55, 82) : 78 + 3 * sin(t * 0.13) - 6 * st.demand;
      st.steam += (sTgt - st.steam) * Math.min(1, dt * (ts >= 0 && ts < 1 ? 30 : 0.5));
    });

    /* ======================================= FAR SCENERY AND RIVER (UNDER) ======================================= */
    T.horizon = function () { var td = S.state.tide; return td + (6 - td) * 0.35; };
    /* far banks: see z-farbank.js */
    S.under({ z: -80, name: 'river surface', bbox: [-136, -8, 136, 6] }, function (g) {
      var td = S.state.tide, hz = T.horizon(), n = S.state.night, c = g.ctx, i;
      g.rect(-134.2, td, 268.4, hz - td, mixc(C.water, '#23283a', n * 0.8));
      // r4: as the tide falls the far foreshores beyond the abutments uncover: mud flats sloping out to the water, no pale void
      if (hz < 2.2) [-1, 1].forEach(function (s) { g.poly([s * 134.4, 2.3, s * 134.4, hz - 0.02, s * 121, hz - 0.02, s * 127, hz + (2.3 - hz) * 0.35], { fill: mixc('#6f6a54', '#23283a', n * 0.8), stroke: INK, lw: 'hair' }); });
      if (g.px > 4) { c.beginPath(); for (i = 0; i < 70; i++) { var x = -130 + XS.hash(i, 31) * 260, y = td + (0.12 + XS.hash(i, 32) * 0.85) * (hz - td), w = 1.5 + XS.hash(i, 33) * 4; x += sin(g.t * 0.3 + i) * 0.6; c.moveTo(x, y); c.lineTo(x + w, y); } g.paint({ stroke: mixc('#a5a37c', '#3c4258', n), lw: 0.7 }); }
    });
    S.under({ z: 40, name: 'river section', bbox: [-136, -12, 136, 1] }, function (g) {
      var td = S.state.tide, n = S.state.night;
      var a = g.visX0(-134.2), b = g.visX1(134.2), wc = mixc(C.waterCut, '#1f2534', n * 0.7); if (b <= a) return;
      g.rect(a, -11.2, b - a, td + 11.2, wc);
      if (g.px > 5) { var c = g.ctx, x, st = Math.max(0.5, 4 / g.px); c.beginPath(); c.moveTo(a, td); for (x = a; x <= b + st; x += st) c.lineTo(x, td + 0.07 * Math.sin(x * 1.3 + g.t * 1.1) + 0.04 * Math.sin(x * 3.1 - g.t * 1.7)); g.paint({ stroke: mixc('#c9c6a2', '#56607a', n), lw: 1.3 }); } else g.line(a, td, b, td, { stroke: mixc('#c9c6a2', '#56607a', n), lw: 1 });
      g.rect(g.visX0(-134.2), -11.2, Math.max(0, g.visX1(134.2) - g.visX0(-134.2)), Math.min(2.4, td + 11.2), { fill: '#3f4433', alpha: 0.35 });
    });
    S.flock({ kind: 'fish', n: 12, area: [-28, -9, 28, -3.5], size: 0.35, band: 'under', z: 45, minPx: 7, color: '#b9bca0', seed: 4 });
    S.flock({ kind: 'fish', n: 5, area: [-128, -7.5, -56, -5], size: 0.5, band: 'under', z: 45, minPx: 7, color: '#6f6a4a', seed: 5 });
    S.flock({ kind: 'fish', n: 5, area: [56, -7.5, 126, -5], size: 0.45, band: 'under', z: 45, minPx: 7, color: '#8a8660', seed: 6 });
    S.flock({ kind: 'fish', n: 9, area: [56, -3.6, 128, -0.8], size: 0.22, band: 'under', z: 45, minPx: 9, color: '#a9a888', seed: 7 });      // r4: sprats near the surface
    S.flock({ kind: 'fish', n: 9, area: [-128, -3.6, -56, -0.8], size: 0.22, band: 'under', z: 45, minPx: 9, color: '#a9a888', seed: 8 });

    /* ======================================= STRATA (BACK) ======================================= */
    function flecks(g, x0, y0, x1, y1, seed, col, len, dens) {
      if (g.px < 5) return; var c = g.ctx, a = Math.max(x0, g.view.x0), b = Math.min(x1, g.view.x1), step = Math.max(1.2, 14 / g.px) * dens, x, y, k = 0;
      c.beginPath(); for (x = Math.floor(a / step) * step; x < b; x += step) for (y = y0 + step * 0.4; y < y1; y += step * 0.8) { var h1 = XS.hash(x * 7.1 + seed, y * 3.3), h2 = XS.hash(x * 1.3, y * 9.1 + seed); if (h1 > 0.55) continue; var px = x + h2 * step, py = y + h1 * step * 0.6; c.moveTo(px, py); c.lineTo(px + len * (0.5 + h2), py + len * (h1 - 0.25)); if (++k > 2500) break; }
      g.paint({ stroke: col, lw: 'hair' });
    }
    S.back({ z: -70, name: 'london clay', bbox: [-276, -62, 296, -6] }, function (g) {
      g.poly([-275, -60, -275, -7, -140, -7, -118, -13, 118, -13, 140, -7, 295, -7, 295, -60], { fill: C.clay });
      g.poly([-275, -7, -140, -7, -118, -13, 118, -13, 140, -7, 295, -7, 295, -8, 140, -8, 118, -14, -118, -14, -140, -8, -275, -8], { fill: '#77705f' });   // weathered brown top metre
      // round 4: a dull brown-grey clay, mottled (oxidised brown patches, darker blue-grey "blue clay" below), not a second river
      for (var i = 0; i < 150; i++) { var mx = -272 + XS.hash(i, 51) * 565, my = -44 + XS.hash(i, 52) * 30, mr = 2 + XS.hash(i, 53) * 9;
        if (my + mr * 0.35 > (Math.abs(mx) < 118 ? -13.2 : -7.5)) continue;
        g.ellipse(mx, my, mr * 1.6, mr * 0.3, { fill: XS.hash(i, 54) > 0.5 ? '#79725f' : '#656055', alpha: 0.3 }); }
      g.rect(-275, -60, 570, 21, { fill: '#59554d', alpha: 0.4 });
      flecks(g, -275, -44, 295, -14, 1, '#56514a', 0.6, 1.2);
      if (g.px > 5) { var dts = [], a = g.visX0(-275), b = g.visX1(295), sp = Math.max(0.35, 5 / g.px), xx, yy; for (xx = Math.floor(a / sp) * sp; xx < b; xx += sp) for (yy = -44.5; yy < -13.5; yy += sp) { var hh = XS.hash(xx * 2.3 + yy * 0.37, yy * 1.7 - xx * 0.13); if (hh < 0.6) continue; dts.push(xx + XS.hash(yy * 3.1 + xx, xx * 0.7) * sp * 2, yy + XS.hash(xx * 5.3, yy * 2.9 + 1) * sp * 2); if (dts.length > 5000) break; } g.dots(dts, Math.max(0.025, 0.7 / g.px), '#5a554c'); }
      if (g.px > 9) for (i = 0; i < 60; i++) { var x = -270 + XS.hash(i, 41) * 560, y = -42 + XS.hash(i, 42) * 27; g.ellipse(x, y, 0.35 + XS.hash(i, 43) * 0.4, 0.2, { fill: '#8b8270', stroke: '#4f4a42', lw: 'hair' }); }
      g.polyline([[-275, -7], [-140, -7], [-118, -13], [118, -13], [140, -7], [295, -7]], { stroke: INK, lw: 'fine' });
    });
    S.back({ z: -68, name: 'gravel+alluvium', bbox: [-276, -14, 296, 2.1] }, function (g) {
      var bedm = T.BED.map(function (p) { return [p[0], p[1] - 0.5]; }), gr = [-275, -7, -140, -7, -118, -13, 118, -13, 140, -7, 295, -7, 295, -4.5, 134.11, -4.5, 134.11, -1.5], i;
      for (i = bedm.length - 2; i >= 1; i--) gr.push(bedm[i][0], bedm[i][1]);
      gr.push(-134.11, -1.5, -134.11, -4.5, -275, -4.5);
      g.poly(gr, { fill: C.gravel, stroke: INK, lw: 'fine' });
      if (g.px > 6) { var pts = [], a = g.visX0(-275), b = g.visX1(295), x, y, st = Math.max(0.9, 9 / g.px); for (x = Math.floor(a / st) * st; x < b; x += st) for (y = -12.8; y < -4.7; y += st) { if (y < (Math.abs(x) > 140 ? -7 : Math.abs(x) < 118 ? -13 : -7 - (140 - Math.abs(x)) * 6 / 22) + 0.2) continue; if (y > (Math.abs(x) > 134 ? -4.6 : T.bedY(x) - 0.7)) continue; if (XS.hash(x * 3.7, y * 5.1) > 0.5) pts.push(x + XS.hash(x, y) * st, y + XS.hash(y, x) * st * 0.7); if (pts.length > 4000) break; } g.dots(pts, 0.07, '#8e7340'); }
      // alluvium and made ground under both banks
      [-1, 1].forEach(function (s) {
        g.poly(T.mx(s, [275 + (s > 0 ? 20 : 0), -1.5, 134.11, -1.5, 134.11, -4.5, 275 + (s > 0 ? 20 : 0), -4.5]), { fill: '#7f8468', stroke: INK, lw: 'fine' });
        T.rect(g, s, 134.11, -1.5, 141 + (s > 0 ? 20 : 0), 3.5, { cut: 'earth', lw: 'fine' });
      });
      flecks(g, -275, -4.3, -134, -1.7, 3, '#5d6449', 1.4, 1.2); flecks(g, 134, -4.3, 295, -1.7, 4, '#5d6449', 1.4, 1.2);
      // river mud on the bed
      var mud = []; T.BED.forEach(function (p) { mud.push(p[0], p[1]); }); for (i = bedm.length - 1; i >= 0; i--) mud.push(bedm[i][0], bedm[i][1] - (i === 0 || i === bedm.length - 1 ? 0.6 : 0));
      g.poly(mud, { fill: C.mud, stroke: INK, lw: 'fine' });
    });
    S.back({ z: -66, name: 'buried things', minPx: 5 }, function (g) {
      // old brick sewer, gas and water mains under the approaches, a medieval wall footing, relics in the made ground
      g.ellipse(-190, -0.5, 0.95, 1.1, { cut: 'brick', lw: 'obj' }); g.ellipse(-190, -0.5, 0.62, 0.78, '#2b2a33'); g.ellipse(-190, -1.05, 0.4, 0.14, '#6c6f45');
      [[-205, 0.9, 0.22], [-170, 1.0, 0.16], [215, 0.6, 0.22], [240, 0.9, 0.16]].forEach(function (p) { g.circle(p[0], p[1], p[2], { cut: 'iron', lw: 'obj' }); g.circle(p[0], p[1], p[2] * 0.62, '#2b2a33'); });
      K.ashlar(g, -203, -1.4, 5.2, 1.5, { color: 'stoneGrey', outline: true, seed: 5 });
      if (g.px > 12) { for (var i = 0; i < 46; i++) { var s = i % 2 ? 1 : -1, x = s * (146 + XS.hash(i, 51) * 125), y = -1.2 + XS.hash(i, 52) * 2.6, k = XS.hash(i, 53); if (k < 0.4) g.rect(x, y, 0.22, 0.1, { fill: C.redBrick, stroke: INK, lw: 'hair' }); else if (k < 0.7) g.arc(x, y, 0.09, 0, PI, { stroke: '#e8e2cf', lw: 1 }); else g.line(x, y, x + 0.25, y + 0.03, { stroke: '#e8e2cf', lw: 1 }); } }
      // things on the river bed
      K.anchor(g, 72, -9.3, 1.1); g.arc(-70, -9.3, 0.5, 0, PI, { stroke: '#5b4a3a', lw: 2 }); g.line(-70.5, -9.3, -69.5, -9.3, { stroke: '#5b4a3a', lw: 1 });
      [[-16, -10.15], [9, -10.3], [20, -10.0], [-80, -9.0], [95, -8.6]].forEach(function (p, i) { g.rrect(p[0], p[1], 0.3, 0.1, 0.04, { fill: i % 2 ? '#5f7d5a' : '#7b6a4a', stroke: INK, lw: 'hair' }); });
    });

    /* ======================================= PIERS ======================================= */
    T.chamberPts = function () {      // void outline in a-coords, from river wall top round to the ceiling
      var p = [32.6, 3.3, 32.6, -9, 36, -9], n = 14, a0 = Math.atan2(-16.3, 1.48), i, pa = 36, py = -9;
      for (i = 1; i <= n; i++) { var an = a0 * (1 - i / n), na = T.PX + 16.3 * cos(an), ny = T.PY + 16.3 * sin(an); if (i === n) { na = 50.8; ny = 7.3; } p.push(na, py, na, ny); pa = na; py = ny; }
      p.push(50.8, 8.3); return p;
    };
    var CH = T.chamberPts();
    /* brick poche, toned down to the engineering brick's own deep red-brown, with English bond picked out close up */
    /* brick poche, toned down to the engineering brick's own deep red-brown; the English bond coursing is drawn close up
       by an fx item over the static front band (the static cache renders below 45 px/m, so it cannot carry 75 mm courses) */
    T.brickPolys = []; var brickKeys = {};
    T.brickPoche = function (g, pts) {
      g.poly(pts, { cut: 'brick' }); g.poly(pts, { fill: '#2a1812', alpha: 0.42 });
      var key = pts.join(','); if (brickKeys[key]) return; brickKeys[key] = 1;
      var k, bb = [1e9, 1e9, -1e9, -1e9];
      for (k = 0; k < pts.length; k += 2) { bb[0] = Math.min(bb[0], pts[k]); bb[2] = Math.max(bb[2], pts[k]); bb[1] = Math.min(bb[1], pts[k + 1]); bb[3] = Math.max(bb[3], pts[k + 1]); }
      T.brickPolys.push({ pts: pts.slice(), bb: bb });
    };
    S.fx({ z: -1, name: 'brick coursing', bbox: false, minPx: 45 }, function (g) {
      var c = g.ctx, w = g.view, P = T.brickPolys, i, k, x, y;
      for (i = 0; i < P.length; i++) {
        var pts = P[i].pts, bb = P[i].bb, v = { x0: Math.max(w.x0, bb[0]), x1: Math.min(w.x1, bb[2]), y0: Math.max(w.y0, bb[1]), y1: Math.min(w.y1, bb[3]) };
        if (v.x1 <= v.x0 || v.y1 <= v.y0) continue;
        var y0 = Math.floor(v.y0 / 0.075) * 0.075;
        g.push(); g.clip(function (c2) { c2.moveTo(pts[0], pts[1]); for (k = 2; k < pts.length; k += 2) c2.lineTo(pts[k], pts[k + 1]); c2.closePath(); });
        c.beginPath(); for (y = y0; y < v.y1; y += 0.075) { c.moveTo(v.x0, y); c.lineTo(v.x1, y); } g.paint({ stroke: '#c9b8a4', lw: 'hair', alpha: 0.28 });
        if (g.px > 105) { c.beginPath(); for (y = y0, k = Math.round(y0 / 0.075); y < v.y1; y += 0.075, k++) { var st = k % 2 ? 0.115 : 0.23, off = k % 2 ? 0 : 0.0575; for (x = Math.floor(v.x0 / st) * st + off; x < v.x1; x += st) { c.moveTo(x, y); c.lineTo(x, y + 0.075); } } g.paint({ stroke: '#c9b8a4', lw: 'hair', alpha: 0.22 }); }
        g.pop();
      }
    });

    [-1, 1].forEach(function (s) {
      var nm = s < 0 ? 'N' : 'S';
      /* chamber interior and the windows broken through its east wall (BACK) */
      S.back({ z: -30, name: 'chamber ' + nm }, function (g) {
        var void_ = CH.concat([32.6, 8.3]), c = g.ctx, i, y;
        g.poly(T.mx(s, void_), { fill: C.engBrick });
        g.push(); g.clip(function (c2) { var p = T.mx(s, void_); c2.moveTo(p[0], p[1]); for (i = 2; i < p.length; i += 2) c2.lineTo(p[i], p[i + 1]); c2.closePath(); });
        if (g.px > 6) { c.beginPath(); for (y = -9; y < 8.3; y += 0.6) { c.moveTo(s * 32.6, y); c.lineTo(s * 51, y); } g.paint({ stroke: '#55463f', lw: 'hair' }); }
        T.rect(g, s, 32.6, -9, 18.4, 3.2, { fill: '#000', alpha: 0.22 }); T.rect(g, s, 32.6, 6.6, 18.4, 1.7, { fill: '#000', alpha: 0.18 });
        // damp tide stain by the river wall, lime streaks
        T.rect(g, s, 32.6, -8.6, 0.9, 9.4, { fill: '#5d7350', alpha: 0.45 });
        if (g.px > 8) for (i = 0; i < 16; i++) { var a = 34 + XS.hash(i, 61 + s) * 15, yy = -6 + XS.hash(i, 62) * 13; { var dl = 0.25 + XS.hash(i, 63) * 0.5; g.line(s * a, yy, s * a, yy - dl, { stroke: '#d9d4c6', lw: 1, alpha: 0.45 }); g.ellipse(s * a, yy - dl - 0.03, 0.025, 0.04, { fill: '#cfd8d6', alpha: 0.8 }); } }
        // accumulator shaft window (second window, z about +20)
        var A = T.ACC; T.rect(g, s, A[0], A[1], A[2] - A[0], A[3] - A[1], { fill: '#8b7a66', stroke: INK, lw: 'obj' }); T.rect(g, s, A[0], A[1], A[2] - A[0], A[3] - A[1], { fill: '#000', alpha: 0.2 });
        if (g.px > 8) { K.bricks(g, T.xl(s, A[0], 6), A[1], 6, 1.2, { color: '#7a6957' }); for (i = 0; i < 3; i++) g.line(s * (A[0] + i * 3), A[1], s * (A[0] + i * 3), A[3], { stroke: C.timber, lw: 2 }); }
        // machinery room window (z about +8)
        var R = T.MR; T.rect(g, s, R[0], R[1], R[2] - R[0], R[3] - R[1], { fill: '#d9c9a2', stroke: INK, lw: 'obj' });
        T.rect(g, s, R[0], R[1], R[2] - R[0], 1.5, C.glazed); T.rect(g, s, R[0], R[1] + 1.5, R[2] - R[0], 0.12, C.choc);
        T.rect(g, s, R[0], R[3] - 0.7, R[2] - R[0], 0.7, { fill: '#000', alpha: 0.14 });
        T.rect(g, s, R[0] - 0.15, R[1] - 0.22, R[2] - R[0] + 0.3, 0.22, { fill: '#55595e', stroke: INK, lw: 'fine' });
        if (g.px > 10) { c.beginPath(); for (i = 0; i < 26; i++) { c.moveTo(s * (R[0] + i * 0.5), R[1] - 0.22); c.lineTo(s * (R[0] + i * 0.5 + 0.25), R[1]); } g.paint({ stroke: '#2f3338', lw: 'hair' }); c.beginPath(); for (y = R[1] + 0.25; y < R[1] + 1.5; y += 0.25) { c.moveTo(s * R[0], y); c.lineTo(s * R[2], y); } g.paint({ stroke: '#cfcabb', lw: 'hair' }); }
        g.pop();
        // ragged edge of the broken-out wall round the machinery window
        if (g.px > 7) { var rp = []; for (i = 0; i <= 24; i++) rp.push([s * (R[0] + (R[2] - R[0]) * i / 24), R[1] - 0.22 - 0.1 - XS.hash(i, 66) * 0.22]); g.polyline(rp, { stroke: '#3c302b', lw: 1.6 }); }
      });
      /* pier poché (FRONT) */
      S.front({ z: 0, name: 'pier ' + nm }, function (g) {
        var out = [51.82, 8.3, 51.82, 1.2, 52.4, 1.2, 52.4, -9.6, 53.9, -9.6, 53.9, -16, 56.4, -16, 56.4, -18.3, 25.9, -18.3, 25.9, -16, 28.4, -16, 28.4, -9.6, 29.9, -9.6, 29.9, 1.2, 30.48, 1.2, 30.48, 3.3].concat(CH), i, y;
        T.brickPoche(g, T.mx(s, out));
        // concrete-filled caissons, undercut footing
        T.rect(g, s, 28.4, -16, 25.5, 6.4, { cut: 'concrete' });
        T.rect(g, s, 25.9, -18.3, 30.5, 2.32, { cut: 'concrete' });
        T.rect(g, s, 25.9, -18.3, 30.5, 2.3, { fill: '#3a3530', alpha: 0.22 });
        // wrought-iron caisson skins left in the work, walings, timber packing between the boxes
        [28.4, 36.9, 45.4, 53.9].forEach(function (a) { T.rect(g, s, a - 0.06, -16, 0.12, 6.4, { fill: '#2b2f3a' }); });
        if (g.px > 6) { for (y = -15; y < -9.8; y += 1.3) { g.line(s * 28.5, y, s * 36.8, y, { stroke: '#2b2f3a', lw: 'fine' }); g.line(s * 45.5, y, s * 53.8, y, { stroke: '#2b2f3a', lw: 'fine' }); } T.rect(g, s, 45.2, -15.8, 0.2, 6, { fill: C.timber }); }
        if (g.px > 14) { var pts = []; for (y = -15.8; y < -9.7; y += 0.3) [28.4, 36.9, 45.4, 53.9].forEach(function (a) { pts.push(s * a, y); }); g.dots(pts, 0.035, '#8a8f99'); }
        // granite ashlar facing over the brick
        [[29.9, -9.6, 0.7, 10.8], [30.48, 1.2, 0.7, 2.1], [51.7, -9.6, 0.7, 10.8], [51.12, 1.2, 0.7, 7.1]].forEach(function (r) { T.rect(g, s, r[0], r[1], r[2], r[3], { cut: 'stoneGrey' }); });
        T.rect(g, s, 29.75, 0.9, 0.9, 0.3, { fill: C.granite, stroke: INK, lw: 'obj' }); T.rect(g, s, 51.6, 0.9, 0.95, 0.3, { fill: C.granite, stroke: INK, lw: 'obj' });
        // relics cast into the concrete (close zoom)
        if (g.px > 30) { g.line(s * 50.2, -15.1, s * 50.6, -15.0, { stroke: '#efe9d8', lw: 1.6 }); g.circle(s * 50.63, -14.97, 0.05, '#efe9d8'); g.poly(T.mx(s, [49.2, -14.6, 49.7, -14.5, 49.65, -14.7]), { fill: '#3a3f4b', stroke: INK, lw: 'hair' }); }
        // sump in the chamber floor
        T.rect(g, s, 33.0, -9.9, 1.0, 0.9, { fill: '#39423a', stroke: INK, lw: 'obj' });
      });
      /* fixed road deck over the pier and tail (FRONT) */
      S.front({ z: 2, name: 'pier deck ' + nm }, function (g) {
        T.rect(g, s, 34.6, 8.3, 17.22, 0.55, { cut: 'steel' }); T.rect(g, s, 34.6, 8.85, 17.22, 0.15, { fill: C.paving, stroke: INK, lw: 'fine' });
        if (g.px > 10) for (var a = 35.5; a < 51.5; a += 1.8) T.rect(g, s, a, 7.75, 0.3, 0.55, { fill: C.chocSh, stroke: INK, lw: 'fine' });
      });
    });
    /* scour protection rubble against the piers (BACK, over the bed) */
    S.back({ z: -60, name: 'scour rubble', minPx: 3 }, function (g) {
      [-1, 1].forEach(function (s) { [[52.4, 1], [29.9, -1]].forEach(function (e) { for (var i = 0; i < 9; i++) { var a = e[0] + e[1] * (0.3 + i * 0.5 + XS.hash(i, 71) * 0.3); g.ellipse(s * a, -9.5 - i * 0.02 + XS.hash(i, 72) * 0.25, 0.3 + XS.hash(i, 73) * 0.3, 0.2, { fill: '#77736c', stroke: INK, lw: 'hair' }); } }); });
    });

    /* ======================================= SIDE-SPAN DECKS, ABUTMENTS, VIADUCTS (FRONT) ======================================= */
    [-1, 1].forEach(function (s) {
      var nm = s < 0 ? 'N' : 'S';
      S.front({ z: 1, name: 'side deck ' + nm }, function (g) {
        var a, i, top = [], n = 16;
        for (i = 0; i <= n; i++) { a = 51.82 + (134.11 - 51.82) * i / n; top.push(s * a, T.roadY(s * a)); }
        for (i = n; i >= 0; i--) { a = 51.82 + (134.11 - 51.82) * i / n; top.push(s * a, T.roadY(s * a) - 0.4); }
        g.poly(top, { cut: 'concrete' });
        for (i = 0; i < n; i++) { a = 51.82 + (134.11 - 51.82) * i / n; }
        g.polyline([[s * 51.82, 9.0], [s * 92, 8.8], [s * 134.11, 8.6]], { stroke: C.paving, lwWorld: 0.14, minLw: 1 });
        // cross girders cut by the plane: I-sections at 18 ft centres
        for (a = 57.3; a < 133; a += 5.49) { var y = T.roadY(s * a) - 0.4; g.rect(s * a - 0.23, y - 1.15, 0.46, 0.1, { cut: 'steel', lw: 'obj' }); g.rect(s * a - 0.05, y - 1.1, 0.1, 1.0, { cut: 'steel', lw: 'obj' }); g.rect(s * a - 0.23, y - 0.1, 0.46, 0.1, { cut: 'steel', lw: 'obj' }); }
        // expansion roller joints at each end
        if (g.px > 14) { [52.2, 133.7].forEach(function (aa) { g.circle(s * aa, T.roadY(s * aa) - 0.5, 0.09, { fill: C.bright, stroke: INK, lw: 'hair' }); g.circle(s * (aa + 0.22), T.roadY(s * aa) - 0.5, 0.09, { fill: C.bright, stroke: INK, lw: 'hair' }); }); }
      });
      S.front({ z: 1, name: 'abutment ' + nm }, function (g) {
        // granite-faced abutment block; the river stairs run down inside it (beyond), so its upper part is drawn open in BACK
        T.brickPoche(g, T.mx(s, [134.11, 8.2, 134.11, -1.0, 133.2, -1.0, 133.2, -11, 144.4, -11, 144.4, 1.0, 143.26, 1.0, 143.26, 2.0, 142.3, 2.0, 142.3, -0.2, 135.2, -0.2, 135.2, 8.2]));
        T.rect(g, s, 133.2, -11, 0.9, 10, { cut: 'stoneGrey' }); T.rect(g, s, 134.11, -1.0, 0.75, 9.2, { cut: 'stoneGrey' });
        T.brickPoche(g, T.mx(s, [142.3, 2.0, 143.26, 2.0, 143.26, 8.2, 142.3, 8.2]));
        T.rect(g, s, 134.11, 8.2, 9.15, 0.4, { cut: 'concrete' }); T.rect(g, s, 134.11, 8.48, 9.15, 0.12, { fill: C.paving });
        // abutment tower over the road arch: walls, floors, roof
        T.rect(g, s, 134.11, 15.5, 1.1, 8.5, { cut: 'stone' }); T.rect(g, s, 142.16, 15.5, 1.1, 8.5, { cut: 'stone' });
        T.rect(g, s, 134.11, 15.5, 9.15, 0.7, { cut: 'stone' }); T.rect(g, s, 135.21, 20.5, 6.95, 0.3, { cut: 'timber' });
        g.poly(T.mx(s, [133.9, 24.0, 138.68, 26.6, 143.5, 24.0, 143.5, 24.35, 138.68, 26.95, 133.9, 24.35]), { cut: 'lead' });
        T.rect(g, s, 133.8, 24.0, 0.5, 1.1, { cut: 'stone' }); T.rect(g, s, 142.96, 24.0, 0.5, 1.1, { cut: 'stone' });
      });
      S.front({ z: 1, name: 'anchorage ' + nm }, function (g) {
        var a0 = s > 0 ? 156 : 155;
        T.rect(g, s, a0, -7, s > 0 ? 12 : 10, 6, { cut: 'concrete' });
        T.rect(g, s, a0 + 3.5, -3.1, 1.25, 1.25, { cut: 'steel' });
        if (g.px > 6) g.rect(T.xl(s, a0 + 3.75, 0.75), -2.85, 0.75, 0.75, '#2a2630');
      });
      /* approach viaduct: brick piers, arch rings, spandrels, road. One item per pair of arches so they cull well */
      for (var n0 = 1; n0 <= 10; n0 += 2) (function (n0) {
        S.front({ z: 1, name: 'viaduct ' + nm + n0 }, function (g) {
          // south arches 2+3 and 4+5 are single rooms: the brick pier between them is replaced by a riveted girder on
          // cast-iron columns, so the haunches stop on the girder (clip them out below it) instead of hanging in the air
          var holes = s > 0 ? [[167.3, 171.3], [192.5, 196.5]] : [];
          if (holes.length) { g.push(); g.clip(function (c) { c.rect(-300, -60, 620, 160); holes.forEach(function (h) { c.moveTo(h[0], 0.9); c.lineTo(h[0], 4.75); c.lineTo(h[1], 4.75); c.lineTo(h[1], 0.9); c.closePath(); }); }); }
          for (var n = n0; n < n0 + 2; n++) {
            var A = T.arch(s, n), ap = A.a0 - T.VA.pier, ae = A.a1 + (n === 10 ? T.VA.pier : 0), base = A.floor - 1.0;
            var joined = s > 0 && (n === 5 || n === 3);          // arches 4+5 are one room: the pier between them is replaced by iron columns
            g.path(function (c) {
              c.moveTo(s * (joined ? A.a0 : ap), joined ? A.spring + 1.3 : base); if (joined) c.lineTo(s * ap, A.spring + 1.3);
              c.lineTo(s * ap, T.viaY(s, ap) - 0.3); c.lineTo(s * ae, T.viaY(s, ae) - 0.3);
              if (n === 10) { c.lineTo(s * ae, base); c.lineTo(s * A.a1, base); }
              c.lineTo(s * A.a1, A.spring); c.quadraticCurveTo(s * (A.a0 + 5.5), 2 * A.crown - A.spring, s * A.a0, A.spring);
              if (!joined) c.lineTo(s * A.a0, base); c.closePath();
            }, { cut: s > 0 ? 'brickYellow' : 'brickYellow' });
            // arch ring: three courses on edge
            if (g.px > 5) { g.path(function (c) { c.moveTo(s * A.a1, A.spring); c.quadraticCurveTo(s * (A.a0 + 5.5), 2 * A.crown - A.spring, s * A.a0, A.spring); }, { stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(s * (A.a1 + 0.5), A.spring); c.quadraticCurveTo(s * (A.a0 + 5.5), 2 * A.crown - A.spring + 1.35, s * (A.a0 - 0.5), A.spring); }, { stroke: '#7a5f33', lw: 'fine' }); }
            // road: granite setts on the approaches
            g.poly(T.mx(s, [ap, T.viaY(s, ap) - 0.3, ae, T.viaY(s, ae) - 0.3, ae, T.viaY(s, ae), ap, T.viaY(s, ap)]), { fill: C.setts, stroke: INK, lw: 'obj' });
            // floor slab
            if (!(s > 0 && n >= 2 && n <= 3)) T.rect(g, s, ap, base, ae - ap, 0.25, { cut: 'concrete', lw: 'fine' });
          }
          if (holes.length) { g.pop(); holes.forEach(function (h) { if (h[1] < g.view.x0 || h[0] > g.view.x1) return; g.rect(h[0] - 0.1, 4.7, h[1] - h[0] + 0.2, 0.62, { cut: "steel", lw: "obj" }); if (g.px > 14) { var pts = []; for (var rx = h[0] + 0.1; rx < h[1]; rx += 0.18) pts.push(rx, 4.8, rx, 5.22); g.dots(pts, 0.025, '#8a8f99'); } }); }
        });
      })(n0);
      S.front({ z: 1, name: 'approach end ' + nm }, function (g) {
        var a0 = 270.9, a1 = s > 0 ? 295 : 275;
        if (a1 > a0) { g.poly(T.mx(s, [a0, T.FLOOR_S - 1, a0, T.viaY(s, a0) - 0.3, a1, T.viaY(s, a1) - 0.3, a1, T.FLOOR_S - 1]), { cut: 'earth' }); T.rect(g, s, a0, 0.6, 1.2, T.viaY(s, a0) - 0.9, { cut: 'brickYellow' }); g.poly(T.mx(s, [a0, T.viaY(s, a0) - 0.3, a1, T.viaY(s, a1) - 0.3, a1, T.viaY(s, a1), a0, T.viaY(s, a0)]), { fill: C.setts, stroke: INK, lw: 'obj' }); }
        // link between abutment and first arch
        T.rect(g, s, 143.26, 7.9, 0.1, 0.7, { cut: 'brickYellow' });
      });
    });

    /* ======================================= TOWERS ======================================= */
    [-1, 1].forEach(function (s) {
      var nm = s < 0 ? 'N' : 'S', W = T.WALL;
      /* room shells and the east bay beyond (BACK) */
      S.back({ z: -40, name: 'tower shell ' + nm }, function (g) {
        var lit = T.lit(), i, y, c = g.ctx;
        // recess in the river face (the raised leaf stands in it): granite reveal beyond
        K.ashlar(g, T.xl(s, T.TW0, T.REC - T.TW0 + W), T.ROAD, T.REC - T.TW0 + W, 42.5 - T.ROAD, { color: C.granite, course: 0.6, len: 1.3, seed: 11 });
        T.rect(g, s, T.TW0, T.ROAD, T.REC - T.TW0, 42.5 - T.ROAD, { fill: '#000', alpha: 0.1 });
        // east bay (stairs and lift) seen through the broken-out portal wall: cream over chocolate glazed dado
        T.rect(g, s, T.REC + W, T.ROAD, T.TW1 - W - T.REC - W, T.F3 - T.ROAD, '#e2d6b8');
        // portal east wall in Portland stone up to the string course
        K.ashlar(g, T.xl(s, T.REC + W, T.TW1 - T.REC - W), T.ROAD, T.TW1 - T.REC - W, 3.0, { color: C.portland, course: 0.5, len: 1.1, seed: 12 });
        T.rect(g, s, T.REC + W, T.ROAD + 3.0, T.TW1 - T.REC - W, 0.22, { fill: C.portlandSh, stroke: INK, lw: 'fine' });
        if (g.px > 6) { var rp = []; for (i = 0; i <= 22; i++) rp.push([s * (T.REC + W + (T.TW1 - T.REC - W) * i / 22), T.ROAD + 3.3 + XS.hash(i, 81) * 0.3]); g.polyline(rp, { stroke: C.soot, lw: 1.4 }); }
        // upper storeys: plaster above a dado on each floor; floor levels
        [[T.F1, T.F2], [T.F2, T.F3]].forEach(function (f, k) {
          T.rect(g, s, T.REC + W, f[0], T.TW1 - W - T.REC - W, f[1] - f[0] - 0.35, k ? '#ddd6c3' : '#e5dcc2');
          T.rect(g, s, T.REC + W, f[0], T.TW1 - W - T.REC - W, 1.3, k ? '#8a7a66' : '#6d7a5d'); T.rect(g, s, T.REC + W, f[1] - 1.3, T.TW1 - W - T.REC - W, 0.95, { fill: '#000', alpha: 0.1 });
        });
        T.rect(g, s, T.TW0 + W, T.F3, T.TW1 - T.TW0 - 2 * W, T.F4 - T.F3 - 0.3, '#e9e0c9'); T.rect(g, s, T.TW0 + W, T.F3, T.TW1 - T.TW0 - 2 * W, 1.2, '#7b5a48');
        T.rect(g, s, T.TW0 + W, T.F4, T.TW1 - T.TW0 - 2 * W, T.EAVES - T.F4, '#cfc4a8');
        // attic under the hipped roof
        g.poly(T.mx(s, [T.TW0 + 0.2, T.EAVES, 37.8, T.RIDGE - 0.3, 44.5, T.RIDGE - 0.3, T.TW1 - 0.2, T.EAVES]), { fill: '#bdb196' });
        g.shadePoly(T.mx(s, [T.TW0 + 0.2, T.EAVES, 37.8, T.RIDGE - 0.3, 44.5, T.RIDGE - 0.3, T.TW1 - 0.2, T.EAVES, T.TW1 - 2, T.EAVES, 44, T.RIDGE - 1.6, 38.3, T.RIDGE - 1.6, T.TW0 + 2, T.EAVES]), 0.16);
        // big traceried window to the river and landward windows at walkway level; small windows below
        K.window(g, T.xl(s, 39.5, 3.4), 45.0, 3.4, 4.0, { type: 'arch', cols: 3, rows: 4, lit: lit, frame: C.portlandSh });
        [[39.2, T.F1 + 2.6], [39.2, T.F2 + 2.6]].forEach(function (w) { K.window(g, T.xl(s, w[0], 1.3), w[1], 1.3, 2.6, { type: 'lancet', lit: lit, frame: C.portlandSh }); });
      });
      /* cut walls, floors and roof (FRONT) */
      S.front({ z: 3, name: 'tower cut ' + nm }, function (g) {
        var la = T.LIFTA - T.LIFTW / 2 - 0.25, lb = T.LIFTA + T.LIFTW / 2 + 0.7;
        // landward wall above the arch, river-side recess wall, recess head and upper river wall
        T.rect(g, s, T.TW1 - 1.5, T.ARCH, 1.5, T.F1 - T.ARCH, { cut: 'stone' }); T.rect(g, s, T.TW1 - W, T.F1, W, T.EAVES - T.F1, { cut: 'stone' });
        T.rect(g, s, T.REC, T.ARCH, W, 42.5 - T.ARCH, { cut: 'stone' });
        g.poly(T.mx(s, [T.TW0, 42.9, T.TW0 + 1.2, 42.2, T.REC, 41.6, T.REC, T.F3, T.TW0, T.F3]), { cut: 'stone' });
        T.rect(g, s, T.TW0, T.F3, W, T.EAVES - T.F3, { cut: 'stone' });
        // crown of the road arch: the vault over the carriageway
        T.rect(g, s, T.REC, T.ARCH, T.TW1 - T.REC, 0.8, { cut: 'stone' });
        // floors: timber on rolled joists, with holes for the lift shaft and the stair well
        [T.F1, T.F2, T.F3].forEach(function (y) {
          var a0 = y === T.F3 ? T.TW0 + W : T.REC + W, a1 = T.TW1 - W;
          T.rect(g, s, a0, y - 0.35, la - a0, 0.35, { cut: 'timber' }); T.rect(g, s, lb, y - 0.35, T.STA0 - 0.3 - lb, 0.35, { cut: 'timber' }); T.rect(g, s, T.STA1 + 0.1, y - 0.35, a1 - T.STA1 - 0.1, 0.35, { cut: 'timber' });
        });
        T.rect(g, s, T.TW0 + W, T.F4 - 0.3, la - T.TW0 - W, 0.3, { cut: 'timber' }); T.rect(g, s, lb, T.F4 - 0.3, T.TW1 - W - lb, 0.3, { cut: 'timber' });
        // balconies on the river face
        T.rect(g, s, T.TW0 - 0.8, T.F3 - 0.35, 0.8, 0.35, { cut: 'stone' }); T.rect(g, s, T.TW0 - 0.8, T.F3, 0.22, 1.05, { cut: 'stone' });
        // eaves cornice and the cut roof: slates on boarding
        T.rect(g, s, T.TW0 - 0.45, T.EAVES, W + 0.45, 0.5, { cut: 'stone' }); T.rect(g, s, T.TW1 - W, T.EAVES, W + 0.45, 0.5, { cut: 'stone' });
        g.poly(T.mx(s, [T.TW0 - 0.3, T.EAVES + 0.5, 37.8, T.RIDGE, 44.5, T.RIDGE, T.TW1 + 0.3, T.EAVES + 0.5, T.TW1 - 0.35, T.EAVES + 0.5, 44.25, T.RIDGE - 0.4, 38.05, T.RIDGE - 0.4, T.TW0 + 0.35, T.EAVES + 0.5]), { fill: C.slate, stroke: INK, lw: 'cut' });
      });
      /* abutment tower rooms (BACK) */
      S.back({ z: -40, name: 'abut tower shell ' + nm }, function (g) {
        K.ashlar(g, T.xl(s, 134.11, 9.15), 8.6, 9.15, 6.9, { color: C.portland, course: 0.5, len: 1.1, seed: 14 });
        T.rect(g, s, 134.11, 8.6, 9.15, 6.9, { fill: '#000', alpha: 0.12 });
        T.rect(g, s, 135.21, 16.2, 6.95, 4.3, s < 0 ? '#e7dcbd' : '#d7c7a6'); T.rect(g, s, 135.21, 16.2, 6.95, 1.1, s < 0 ? '#3f5a48' : '#6b3b34');
        T.rect(g, s, 135.21, 20.8, 6.95, 3.2, s < 0 ? '#b9ad94' : '#dfd3b5'); if (s > 0) T.rect(g, s, 135.21, 20.8, 6.95, 0.9, '#7b5a48');
        g.poly(T.mx(s, [135.21, 24, 138.68, 26.3, 142.16, 24]), { fill: '#a89c84' });
        K.window(g, T.xl(s, 137.9, 1.5), 17.6, 1.5, 2.2, { type: 'arch', cols: 2, rows: 3, lit: T.lit(), frame: C.portlandSh });
      });
    });

    /* ======================================= NAV GRAPH: towers and walkway ======================================= */
    S.floor('walk', -47.4, 47.4, T.F3, { label: 'the high-level footway' });
    [-1, 1].forEach(function (s) {
      var id = s < 0 ? 'nPortal' : 'sPortal';
      S.floor(id, s < 0 ? -49.4 : 37.0, s < 0 ? -37.0 : 49.4, T.ROAD, { label: s < 0 ? 'the north tower archway' : 'the south tower archway' });
      var via = T.stairRoute(s).slice(2, -2);
      S.link(id, s * T.STA0, 'walk', s * T.STA0, 'stairs', { via: via });
      T['lift' + (s < 0 ? 'N' : 'S')] = S.lift({ id: s < 0 ? 'liftN' : 'liftS', x: s * T.LIFTA, w: T.LIFTW, h: T.LIFTH, floors: [id, 'walk'], side: -s, speed: 0.63, doorTime: 7, capacity: 9, patrol: true, patrolWait: 8, top: T.F4 - 1.0, z: 30, zFront: 31, doors: false,
        draw: function (g, L) { T.drawLift(g, L, s); } });
    });
    T.drawLift = function (g, L, s) { K.liftCar(g, L.x, L.y, T.LIFTW, T.LIFTH, { color: 'teak', door: L.door, style: 'cage' }); };   // replaced in z-north.js
  },

  reset: function (S) {
    // engine r2: reset refills S.state in place, so the parts' cached `st` stays live; only the lit cache needs a redraw
    var T = S.T; if (T && T.litDrawn) { T.litDrawn = false; S.redrawStatic(); } }
});
