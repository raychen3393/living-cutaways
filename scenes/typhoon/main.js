/* ============================================================================================
   TYPHOON — Soviet Project 941 "Akula" heavy missile submarine, Barents Sea, March 1985.
   Museum-style historical cutaway. See dossiers/typhoon.md.

   COORDINATES.  The scene is drawn in the BOAT's own frame "S": x = metres aft of the bow tip (0..172.8),
   y = metres above the keel baseline (0..26).  The boat therefore never moves on the canvas (so all of its
   structure can be cached static art and people need no frames).  The WORLD (sky, ice, sea, seabed, animals)
   is drawn through the moving frame T.env: world W (X right, Y up, Y=0 = sea surface) -> S.  When the boat
   dives the world slides up; when she pitches the world tilts.  T.w2s(X,Y) converts for hotspots.
   The drawing-sheet with plates B-B, C, T1-T3 lies at fixed S coordinates below (y -50..-158, in the dark water band; r3).

   main.js   : namespace XS.sc_typhoon (ALL geometry constants + helpers), state, env frame, hull poché,
               pressure-hull shells, decks, bulkheads, room shells, nav floors.
   Parts     : see `parts` below; each reads geometry from XS.sc_typhoon (alias T).
   ============================================================================================ */
(function () {
  var T = XS.sc_typhoon = {};
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ------------------------------ master geometry (dossier §2) ------------------------------ */
  T.L = 172.8; T.AX = 6.3;                         // length; main-hull axis height
  T.D1 = 7.6; T.D2 = 5.1; T.D3 = 2.6;              // deck floor levels in the main hulls
  T.OH1 = 9.9;                                     // D1 false overhead
  T.CU = 13.9; T.CL = 11.4; T.CUO = 16.2;          // command module decks / overhead
  T.TOP = [[0, 9.5], [0.4, 11.2], [1.5, 13.2], [4, 15.3], [8, 16.2], [14, 16.6], [26, 17], [70, 17], [73, 18], [103, 18], [106, 16.6], [120, 16.5], [130, 16], [140, 14.6], [150, 12.6], [158, 10.9], [165, 9.6], [170, 8.6], [172.8, 8.0]];
  T.KEEL = [[0, 9.5], [0.3, 7.6], [0.9, 5.6], [2.5, 3.0], [5.5, 1.0], [10, 0.2], [14, 0], [128, 0], [138, 0.6], [148, 2.2], [156, 4.2], [164, 6.0], [170, 7.2], [172.8, 7.8]];
  T.SAIL = [[76.5, 18], [76.8, 20.5], [77.6, 23], [79, 25.2], [80.5, 26], [90, 26], [90.6, 24.6], [98, 24.6], [99.6, 23.4], [100.8, 21], [101.5, 18]];
  T.BH = [21, 33, 48, 66, 86, 100, 113, 131, 152]; // transverse bulkheads
  T.TUBES = []; for (var i = 0; i < 10; i++) T.TUBES.push(31 + 3.7 * i);
  T.TUBE_R = 1.45; T.TUBE_Y0 = 0.5; T.TUBE_Y1 = 16.75;
  T.LAD = { a: 71, b: 85.6, c: 99, d: 114, e: 130, f: 133, g: 147 };     // ladders (b moved 0.6 m aft of the dossier's 85 to clear the galley hoist)
  T.HOIST = [84.7, 85.3];                          // galley stores hoist shaft (D3 -> D2)
  T.POOL = { x0: 92, x1: 96, y0: 5.6, y1: 7.6, rim: 7.65, lvl: 7.45 };
  T.CM = { x0: 75, x1: 95, cy: 13.6, r: 3.3, dome: 1.6 };                // command module
  T.TM = { x0: 9.5, x1: 25.5, cy: 11, r: 3.2, dome: 1.5, floor: 8.9, oh: 13.6 };   // torpedo module
  T.AM = { x0: 152.3, x1: 159.6, cy: 8.5, r: 1.9, dome: 0.9, floor: 7.4 };          // aft steering module (drawn just aft of the hull end)
  T.EC = { x0: 95.8, x1: 100.2, y0: 12.0, y1: 17.6 };                    // escape chamber
  T.PROP = { x: 162.6, y: 6.3, r: 2.775, sx0: 161.3, sx1: 163.9, sr: 3.15 };
  T.SPLANE = { x: 166.2, y: 6.3, x0: 164.4, x1: 169.0 };
  T.BPLANE = { x: 22.0, y: 9.2 };
  T.MASTS = [   // x, lowered top, raised top, diameter, key
    { k: 'attack', x: 83.5, y0: 25.7, y1: 32.0, d: 0.20, name: 'Attack periscope' },
    { k: 'search', x: 85.5, y0: 25.7, y1: 32.4, d: 0.25, name: 'Search periscope' },
    { k: 'astro', x: 87.6, y0: 25.7, y1: 30.5, d: 0.45, name: 'Radio-sextant mast' },
    { k: 'radar', x: 89.4, y0: 25.7, y1: 31.0, d: 0.35, name: 'Radar mast' },
    { k: 'df', x: 91.2, y0: 24.3, y1: 28.6, d: 0.30, name: 'Direction-finder loop' },
    { k: 'esm', x: 92.8, y0: 24.3, y1: 29.4, d: 0.40, name: 'Electronic-warning mast' },
    { k: 'comms', x: 94.6, y0: 24.3, y1: 31.5, d: 0.30, name: 'Communications mast' },
    { k: 'sat', x: 96.2, y0: 24.3, y1: 29.8, d: 0.50, name: 'Satellite-navigation mast' },
    { k: 'snork', x: 97.8, y0: 24.3, y1: 28.4, d: 0.70, name: 'Air-induction mast' }];
  /* plates on the drawing sheet (fixed S coordinates) */
  T.SH0 = -50; T.SH1 = -158;                      // sheet top / bottom
  T.BBY = -95;                                     // B-B plate: y offset of the port hull's keel baseline
  T.CY = -135;                                     // plan plate centreline
  T.TXC = [205, 245, 285];                         // transverse plates centre x (baseline T.BBY)
  /* world constants (W frame, Y=0 sea surface) */
  T.SEABED = -255; T.LAYER = -125;
  T.YK = { surf: -11.2, pick: -26.7, pd: -31.5, patrol: -75, deep: -150 };

  /* palette (dossier §8.7) */
  var C = T.C = {
    ink: '#16233a', steel: '#1f2d44', titan: '#5d5f7e', tile: '#2a2e36', joint: '#454c5e', inner: '#6f7f88', innerD: '#5b6a74',
    balW: '#2f6f86', balA: '#cfe4e6', seaS: '#2f8f9f', seaM: '#1f5f86', seaD: '#152f55', ice: '#dff0f4', iceSh: '#a9cfe0', iceK: '#9fd0d6',
    cream: '#f0e4b8', green: '#bcd9c2', lino: '#9a4a38', grating: '#7a8690', wood: '#9a6a3c', oak: '#d39a4e', poolTile: '#7fd6d0', poolW: '#4fc0cf',
    rbOff: '#2c3f73', rbSail: '#35508f', rbFaded: '#51648f', pdu: '#d5322a', white: '#f4f1e6', air: '#2e6fd0', seaPipe: '#3f9a5a', hyd: '#b98a2e', oil: '#e3c23a',
    steam: '#cfd3d6', steamBand: '#c0392b', hot: '#e0662e', cold: '#6a5fb0', core: '#f2a23a', tube: '#55604f', missile: '#8d9488', mcap: '#b0b3a6',
    torp: '#3f5a45', brass: '#c9a24a', paper: '#f3ead2', grid: '#a9c4d6', ffDry: '#4c5a66', mach: '#b9cdb6', machD: '#8fae96', fresh: '#7f9aa8', fire: '#c8402f'
  };

  /* ------------------------------ outline helpers ------------------------------ */
  function interp(P, x) { if (x <= P[0][0]) return P[0][1]; for (var i = 1; i < P.length; i++) if (x <= P[i][0]) { var a = P[i - 1], b = P[i]; return b[0] === a[0] ? b[1] : lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return P[P.length - 1][1]; }
  T.interp = interp;
  T.topY = function (x) { return interp(T.TOP, x); };
  T.keelY = function (x) { return interp(T.KEEL, x); };
  /* main pressure hull (A-A: starboard from x=66; B-B: port, full length). f = forward 7.2 m part */
  T.hullTop = function (x) { return x < 21 ? 6.3 : x < 23 ? 6.3 + 3.6 * Math.sqrt(1 - Math.pow((23 - x) / 2, 2)) : x <= 66 ? 9.9 : x <= 72 ? lerp(9.9, 11.3, (x - 66) / 6) : x <= 138 ? 11.3 : lerp(11.3, 8.8, Math.min(1, (x - 138) / 14)); };
  T.hullBot = function (x) { return 12.6 - T.hullTop(x); };
  /* rounded polyline into a raw path (corner radius limited so long flats stay flat) */
  T.smooth = function (c, pts, move, cap) {
    var n = pts.length, i; cap = cap || 2.5; if (move !== false) c.moveTo(pts[0][0], pts[0][1]); else c.lineTo(pts[0][0], pts[0][1]);
    for (i = 1; i < n - 1; i++) {
      var a = pts[i - 1], b = pts[i], d = pts[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(d[0] - b[0], d[1] - b[1]);
      var cs = ((b[0] - a[0]) * (d[0] - b[0]) + (b[1] - a[1]) * (d[1] - b[1])) / (l1 * l2 || 1), turn = Math.acos(Math.max(-1, Math.min(1, cs)));
      var tl = Math.min(l1, l2) * 0.45, r = turn < 0.01 ? 0 : Math.min(cap, tl / Math.tan(turn / 2));
      if (r > 0.01) c.arcTo(b[0], b[1], d[0], d[1], r); else c.lineTo(b[0], b[1]);
    }
    c.lineTo(pts[n - 1][0], pts[n - 1][1]);
  };
  T.hullPath = function (c) { T.smooth(c, T.TOP, true); T.smooth(c, T.KEEL.slice().reverse(), false); c.closePath(); };
  T.sailPath = function (c) { T.smooth(c, T.SAIL, true, 1.2); c.closePath(); };
  /* capsule (cylinder with domed ends) lying fore-and-aft: pressure modules */
  T.capsule = function (c, m, inset) { var r = m.r - (inset || 0), d = m.dome - (inset || 0), x0 = m.x0 + (inset || 0), x1 = m.x1 - (inset || 0), k = 0.5523; c.moveTo(x0 + d, m.cy + r); c.lineTo(x1 - d, m.cy + r); c.bezierCurveTo(x1 - d + d * k, m.cy + r, x1, m.cy + r * k, x1, m.cy); c.bezierCurveTo(x1, m.cy - r * k, x1 - d + d * k, m.cy - r, x1 - d, m.cy - r); c.lineTo(x0 + d, m.cy - r); c.bezierCurveTo(x0 + d - d * k, m.cy - r, x0, m.cy - r * k, x0, m.cy); c.bezierCurveTo(x0, m.cy + r * k, x0 + d - d * k, m.cy + r, x0 + d, m.cy + r); c.closePath(); };
  /* upright capsule (escape chamber) */
  T.capsuleV = function (c, x0, x1, y0, y1, inset) { inset = inset || 0; x0 += inset; x1 -= inset; y0 += inset; y1 -= inset; var r = (x1 - x0) / 2, d = r * 0.6, k = 0.5523, cx = (x0 + x1) / 2; c.moveTo(x0, y0 + d); c.lineTo(x0, y1 - d); c.bezierCurveTo(x0, y1 - d + d * k, cx - r * k, y1, cx, y1); c.bezierCurveTo(cx + r * k, y1, x1, y1 - d + d * k, x1, y1 - d); c.lineTo(x1, y0 + d); c.bezierCurveTo(x1, y0 + d - d * k, cx + r * k, y0, cx, y0); c.bezierCurveTo(cx - r * k, y0, x0, y0 + d - d * k, x0, y0 + d); c.closePath(); };
  /* interior outline of a main pressure hull from x0 (66 for A-A, 21 for B-B) to 152 */
  T.mainHullPath = function (c, x0, inset) {
    var s = inset || 0, x, xs = [], i; if (x0 < 23) { for (x = 21 + s; x < 23; x += 0.25) xs.push(x); } [Math.max(23, x0 + s), 66, 72, 138, 152 - s].forEach(function (v) { if (v >= x0) xs.push(v); });
    c.moveTo(xs[0], T.hullTop(xs[0]) - (x0 < 23 ? 0 : s)); for (i = 1; i < xs.length; i++) c.lineTo(xs[i], T.hullTop(xs[i]) - s); for (i = xs.length - 1; i >= 0; i--) c.lineTo(xs[i], T.hullBot(xs[i]) + (x0 < 23 && i === 0 ? 0 : s)); c.closePath();
  };

  /* ------------------------------ ballast cells and free-flood regions (used by mech-ballast.js) ------------------------------ */
  T.cmTop = function (x) { var m = T.CM; if (x < m.x0 - 0.2 || x > m.x1 + 0.2) return 0; var e = x < m.x0 + m.dome ? (m.x0 + m.dome - x) / m.dome : x > m.x1 - m.dome ? (x - (m.x1 - m.dome)) / m.dome : 0; return m.cy + m.r * Math.sqrt(Math.max(0, 1 - e * e)) + 0.15; };
  T.upFloor = function (x) { var f = T.hullTop(x) + 0.2; f = Math.max(f, T.cmTop(x)); if (x > T.EC.x0 - 0.2 && x < T.EC.x1 + 0.2) f = 99; return f; };
  T.upRoof = function (x) { var r = T.topY(x) - 0.32; if (x > 107.7 && x < 119.3) r = Math.min(r, 13.45); if (x > 149.6 && x < 154.4) r = Math.min(r, 10.7); return r; };
  T.MBT = [];   // {grp 0 bow / 1 mid / 2 stern, pts flat, x0,x1,y0,y1}
  function cell(grp, pts) { var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (var i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1]); } if (y1 - y0 > 0.25) T.MBT.push({ grp: grp, pts: pts, x0: x0, x1: x1, y0: y0, y1: y1 }); }
  function strip(grp, xa, xb, fLo, fHi) { var lo = [], hi = [], x, n = Math.max(2, Math.round((xb - xa) / 0.5)), any = false; for (var i = 0; i <= n; i++) { x = xa + 0.06 + (xb - xa - 0.12) * i / n; var a = fLo(x), b = fHi(x); if (b - a < 0.2) { if (any) flush(); continue; } any = true; lo.push(x, a); hi.push(x, b); } flush(); function flush() { if (lo.length >= 4) { var p = lo.slice(); for (var j = hi.length - 2; j >= 0; j -= 2) p.push(hi[j], hi[j + 1]); cell(grp, p); } lo = []; hi = []; any = false; } }
  T.DIV = [66, 74, 86, 100, 106, 113, 122, 131, 140, 148, 158];
  (function () {
    cell(0, [11.2, 0.35, 21, 0.3, 21, 7.55, 11.2, 7.55]); cell(0, [14, 14.5, 27, 14.5, 27, 16.68, 14, 16.28]);
    for (var i = 0; i < T.DIV.length - 1; i++) { var a = T.DIV[i], b = T.DIV[i + 1], grp = a < 122 ? 1 : 2; strip(grp, a, b, T.upFloor, T.upRoof); if (a < 148) strip(grp, a, Math.min(b, 150), function (x) { return T.keelY(x) + 0.25; }, function (x) { return T.hullBot(x) - 0.2; }); }
  })();

  /* ------------------------------ state + world frame ------------------------------ */
  T.initState = function () {
    return { Yk: -75, th: 0, rpm: 20, sh: 0, bal: [1, 1, 1], mast: [0, 0, 0, 0, 0, 0, 0, 0, 0], bowExt: 1, bowTilt: 0, sternTilt: 0, rud: 0, lid: 0,
      quiet: 0, power: 0.25, turb: 1, clutch: 1, mode: 'patrol', man: '', mt: 0, queue: '', ice: 0, iceT: 0, bridge: 0, deck: 0, vent: 0, blow: 0, flask: 1, comp: 0.5,
      trimPump: 0, diesel: 0, buoy: 0, ping: -99, lamp: 0, tv: 0, rods: 0.25, sway: 0, radar: 0, wet: 0, caption: '' };
  };
  T.phi = function (S) { return -S.state.th * Math.PI / 180; };            // boat rotation, CCW positive (bow-down = positive)
  T.surfY = function (S) { return -S.state.Yk; };                          // sea surface height in S coords at the pivot (approx. everywhere)
  var PV = [86, 6.3];
  T.w2s = function (S, X, Y) { var st = S.state, a = -T.phi(S), c = Math.cos(a), s = Math.sin(a), dx = X - 86, dy = Y - (st.Yk + 6.3); return [PV[0] + dx * c - dy * s, PV[1] + dx * s + dy * c]; };
  T.s2w = function (S, x, y) { var st = S.state, a = T.phi(S), c = Math.cos(a), s = Math.sin(a), dx = x - PV[0], dy = y - PV[1]; return [86 + dx * c - dy * s, st.Yk + 6.3 + dx * s + dy * c]; };
  /* visible world rect (W coords) for culling inside env-frame items */
  T.viewW = function (S, g, out) { var v = g.view, a = T.s2w(S, v.x0, v.y0), b = T.s2w(S, v.x1, v.y1), c = T.s2w(S, v.x0, v.y1), d = T.s2w(S, v.x1, v.y0); out = out || {}; out.x0 = Math.min(a[0], b[0], c[0], d[0]) - 2; out.x1 = Math.max(a[0], b[0], c[0], d[0]) + 2; out.y0 = Math.min(a[1], b[1], c[1], d[1]) - 2; out.y1 = Math.max(a[1], b[1], c[1], d[1]) + 2; return out; };
  /* world-level line inside the boat: y at x of a level surface that passes through (x0,y0) */
  T.levelY = function (S, x0, y0, x) { return y0 - Math.tan(T.phi(S)) * (x - x0); };
  T.surfaced = function (S) { return S.state.Yk > -14; };

  /* small drawing helpers shared by the parts */
  T.F = function (fill, lw) { return { fill: fill, stroke: C.ink, lw: lw || 'fine' }; };
  T.stencil = function (g, s, x, y, size, col, o) { return g.text(s, x, y, Object.assign({ size: size, fill: col || '#e3c23a', font: 'mono', weight: 700, minPx: 6 }, o)); };
  T.deck = function (g, y, x0, x1, gaps, col) {       // cut deck plate with gaps [[a,b],...]
    var x = x0, i, gs = (gaps || []).slice().sort(function (a, b) { return a[0] - b[0]; });
    for (i = 0; i <= gs.length; i++) { var e = i < gs.length ? Math.min(gs[i][0], x1) : x1; if (e - x > 0.05) g.rect(x, y - 0.12, e - x, 0.12, { fill: col || C.steel, stroke: C.ink, lw: 'obj' }); if (i < gs.length) x = Math.max(x, gs[i][1]); }
  };
  T.bulkhead = function (g, x, y0, y1, w, doors, col) { // cut bulkhead with circular-door gaps at door centres
    var y = y0, i, ds = (doors || []).slice().sort(function (a, b) { return a - b; });
    for (i = 0; i <= ds.length; i++) { var e = i < ds.length ? ds[i] - 0.42 : y1; if (e - y > 0.02) g.rect(x - w / 2, y, w, e - y, { fill: col || C.steel, stroke: C.ink, lw: 'obj' }); if (i < ds.length) y = ds[i] + 0.42; }
  };
  T.wdoor = function (g, x, yc, n) {   // watertight round door seen edge-on in a cut bulkhead: sill, coaming ring, hand-wheel, number
    g.rect(x - 0.13, yc - 0.47, 0.26, 0.06, T.F(C.grating, 'hair')); g.rect(x - 0.13, yc + 0.41, 0.26, 0.06, T.F(C.grating, 'hair'));
    if (g.px > 26) { g.ellipse(x + 0.2, yc, 0.07, 0.4, T.F('#c9c6b4', 'hair')); g.circle(x + 0.27, yc, 0.11, { stroke: C.fire, lw: 'obj' }); if (n) T.stencil(g, String(n), x + 0.2, yc + 0.62, 0.16); }
  };
  T.services = function (g, x0, x1, y, seed) {       // hung services under a deck: cable trays, vent duct, pipes
    g.rect(x0, y, x1 - x0, 0.25, XS.col.shade(C.cream, -0.22)); if (g.px < 14) return;
    g.rect(x0, y + 0.03, x1 - x0, 0.09, { fill: C.green, stroke: C.ink, lw: 'hair' }); var cols = [C.seaPipe, C.air, C.fire, C.fresh, C.hyd];
    for (var i = 0; i < 3; i++) g.line(x0, y + 0.15 + i * 0.035, x1, y + 0.15 + i * 0.035, { stroke: cols[(i + seed) % 5], lw: 1.1 });
    if (g.px > 40) { var c = g.ctx, x; c.beginPath(); for (x = x0 + 0.3; x < x1; x += 0.6) { c.moveTo(x, y); c.lineTo(x, y + 0.25); } g.paint({ stroke: C.ink, lw: 'hair', alpha: 0.35 }); }
  };
  T.strip = function (g, x, y, on) { g.rect(x - 0.3, y - 0.05, 0.6, 0.05, { fill: on === false ? '#8c8a80' : '#fff8d8', stroke: C.ink, lw: 'hair' }); };   // fluorescent fitting
  T.kit = function (g, x, y) {          // the per-compartment set: breathing canisters, intercom, extinguishers (close zoom)
    if (g.px < 30) return; var i; g.rect(x, y + 1.25, 0.5, 0.3, T.F('#7d8894', 'hair')); for (i = 0; i < 3; i++) g.rrect(x + 0.05 + i * 0.15, y + 1.28, 0.1, 0.24, 0.04, T.F(C.pdu, 'hair'));
    g.rect(x + 0.6, y + 1.3, 0.24, 0.3, T.F('#8c96a0', 'hair')); g.circle(x + 0.72, y + 1.5, 0.06, { fill: '#39404f' }); g.line(x + 0.72, y + 1.3, x + 0.7, y + 1.05, { stroke: C.ink, lw: 'hair' });
    g.rrect(x + 0.95, y + 0.25, 0.13, 0.5, 0.05, T.F(C.fire, 'hair')); g.rrect(x + 1.12, y + 0.25, 0.13, 0.5, 0.05, T.F(C.fire, 'hair'));
  };

  /* sleepers tucked into bunk tiers. K.bunk mattress top = floor + 0.40 + tier * gap. The engine 'sleep' pose lies with
     the torso ~0.13 m above `at` and the head ~0.8 m to the left of it, so: head on the pillow, torso on the mattress,
     and a blanket (drawn in front of the figure, mid z 56) covers him from the shoulders to the feet. */
  T.BLK = [];
  T.sleepIn = function (S, bx, w, fy, tier, o, blanket, gap) {
    var top = fy + 0.40 + tier * (gap || 0.82); T.BLK.push([bx + 0.42, bx + w - 0.05, top, blanket || '#6c6f7c', fy < -100 ? 1 : 0]);
    return S.person(Object.assign({ role: 'Off watch, asleep', costume: T.cos.sleep(Math.round(bx * 10 + tier)), at: [bx + 0.95, top - 0.13], facing: -1, pose: 'sleep', note: 'Asleep. One third of the crew is always asleep.' }, o || {}));
  };
  T.drawBlankets = function (g, plate) {
    if (g.px < 7) return; var i, b, sh;
    for (i = 0; i < T.BLK.length; i++) { b = T.BLK[i]; if (b[4] !== plate || !g.vis(b[0], b[2] - 0.1, b[1], b[2] + 0.4)) continue;
      g.rrect(b[0], b[2] - 0.13, b[1] - b[0] + 0.03, 0.42, 0.1, { fill: b[3], stroke: C.ink, lw: 'hair' });
      g.rect(b[0], b[2] - 0.13, 0.12, 0.42, { fill: '#f1eee4', stroke: C.ink, lw: 'hair' });
      if (g.px > 30) { sh = XS.col.shade(b[3], -0.25); g.line(b[0] + 0.5, b[2] + 0.27, b[0] + 0.75, b[2] + 0.05, { stroke: sh, lw: 'hair' }); g.line(b[1] - 0.35, b[2] + 0.28, b[1] - 0.2, b[2] + 0.02, { stroke: sh, lw: 'hair' }); } }
  };

  /* ------------------------------ room tables (starboard hull, A-A) ------------------------------ */
  T.ROOMS = [   // id, x0, x1, floor y, wall, floor colour, name
    ['lib', 68, 72, 7.6, C.wood, '#6d3a2c', 'Library'], ['lounge', 72, 79, 7.6, '#bfe0e6', '#8e2a2a', 'Lounge'], ['gym', 79, 86, 7.6, C.green, '#2f5a45', 'Gymnasium'],
    ['tea', 86, 88.2, 7.6, C.cream, C.lino, 'Tea room'], ['wash', 88.2, 89.6, 7.6, '#d7e6e2', '#8fb3ad', 'Wash room'], ['steam', 89.6, 91.5, 7.6, C.oak, '#b47f3c', 'Steam room'],
    ['pool', 91.5, 96.5, 7.6, '#e6ece4', '#8fc8c0', 'Pool'], ['sol', 96.5, 98.4, 7.6, C.cream, C.lino, 'Solarium'], ['smoke', 98.4, 100, 7.6, '#d9d2b0', C.lino, 'Smoking room'],
    ['sick', 66, 72, 5.1, '#f2f1ea', '#a9c9a6', 'Sick bay'], ['ward', 72, 80, 5.1, '#8a5a34', '#7a2f2a', 'Wardroom'], ['galley', 80, 86, 5.1, '#eceae0', '#8a4636', 'Galley'],
    ['cabM1', 86, 88.75, 5.1, '#e6dcb6', C.lino, 'Cabin'], ['cabM2', 88.75, 91.5, 5.1, '#e6dcb6', C.lino, 'Cabin'], ['poolm', 91.5, 96.5, 5.1, C.green, C.grating, 'Pool machinery'], ['laundry', 96.5, 100, 5.1, '#e9eee6', '#8fb3ad', 'Laundry'],
    ['freezer', 69.5, 72, 2.6, '#cfe0ea', C.grating, 'Freezer'], ['chill', 72, 74, 2.6, '#dfe9e6', C.grating, 'Chiller'], ['dry', 74, 76, 2.6, '#d9cfa8', C.grating, 'Dry store'],
    ['cabO1', 76, 79.3, 2.6, '#e8dfbc', C.lino, 'Officers'], ['cabO2', 79.3, 82.6, 2.6, '#e8dfbc', C.lino, 'Officers'], ['cabO3', 82.6, 86, 2.6, '#e8dfbc', C.lino, 'Officers'],
    ['rat1', 86, 88.7, 2.6, '#55617f', '#4a3a40', 'Berthing'], ['rat2', 88.7, 91.3, 2.6, '#55617f', '#4a3a40', 'Berthing'], ['rat3', 91.3, 94, 2.6, '#55617f', '#4a3a40', 'Berthing'],
    ['air', 94, 100, 2.6, C.green, C.grating, 'Air plant']];
  T.PART = { 7.6: [72, 79, 88.2, 89.6, 91.5, 96.5, 98.4], 5.1: [72, 80, 88.75, 91.5, 96.5], 2.6: [72, 74, 76, 79.3, 82.6, 88.7, 91.3, 94] };
  T.CROOMS = [  // command module rooms
    ['gkp', 76.6, 87.5, 13.9, '#3f5f58', '#2c3038', 'Central post'], ['nav', 87.5, 90.6, 13.9, '#d8d2b2', '#2c3038', 'Navigator'], ['sonar', 90.6, 93.4, 13.9, '#2a3550', '#20242e', 'Sonar'],
    ['comp', 76.6, 81.5, 11.4, '#cdd6cf', '#8a94a0', 'Computers'], ['cabin', 81.5, 85.5, 11.4, C.wood, '#7a2f2a', "Commander's cabin"], ['radio', 85.5, 89.5, 11.4, '#d8d2b2', '#59616e', 'Radio room'], ['junc', 89.5, 93.4, 11.4, C.cream, C.grating, 'Junction']];

  XS.registerScene({
    id: 'typhoon',
    title: 'Typhoon-class Submarine',
    subtitle: 'Soviet Project 941 "Akula" under the Arctic ice, Barents Sea, March 1985',
    bounds: { x0: -150, y0: -215, x1: 330, y1: 125 },
    home: { x: 86.5, y: 25, w: 176 },
    nameSet: 'russian', maxPx: 150, paper: '#f3ead2',
    parts: ['sim.js', 'env.js', 'mech-ballast.js', 'z-bow.js', 'z-fwd3.js', 'z-command.js', 'z-living.js', 'z-power.js', 'z-detail.js', 'z-aft3.js', 'plates.js', 'plates-bb.js', 'stories.js', 'stories2.js', 'labels.js'],
    background: function (g, view) { g.rect(view.x0 - 1, view.y0 - 1, view.x1 - view.x0 + 2, view.y1 - view.y0 + 2, C.seaM); },
    tour: [
      { x: 86, y: 10, w: 185, title: 'Under the ice, 1985', text: 'A Soviet Project 941 submarine — the largest ever built — hangs silently beneath the Arctic pack with 160 men aboard.' },
      { x: 245, y: -82, w: 110, title: 'Not one hull but five', text: 'Three slices across the boat show two big main hulls side by side and smaller modules between them, all wrapped in a light outer skin.' },
      { x: 12, y: 9, w: 34, title: 'Ears and teeth', text: 'The sonar array listens from the flooded bow; above it, the torpedo room in its own pressure module.' },
      { x: 46, y: 9, w: 46, title: 'Twenty tubes ahead of the sail', text: 'Ten tubes a side stand in flooded space between the main hulls, each kept at a steady temperature from the valve rack inside the hull. Three are cut open to show a plain museum-model missile shape; the rest are drawn closed.' },
      { x: 86, y: 20, w: 36, title: 'Command post and sail', text: 'The control room sits in a pressure module under the reinforced sail, with periscopes, masts and two escape chambers alongside.' },
      { x: 86, y: 8.6, w: 30, title: 'The floating hotel', text: 'Aviary, gym, sauna and a tiny swimming pool: comforts meant to keep a crew sane through months without sky.' },
      { x: 84, y: 7.5, w: 38, title: 'Galley, wardroom, cabins', text: 'Follow a tureen of borscht from the range through the hatch to the wardroom, and find the sleepers on the deck below.' },
      { x: 106.5, y: 6, w: 22, title: 'The reactor', text: 'A generic pressurised-water reactor: hot primary water, steam generators, and a shielded passage overhead. The layout is a schematic, not the real arrangement.' },
      { x: 128, y: 6, w: 44, title: 'Steam to thrust', text: 'Turbine, gears, shaft, creep motor and thrust block: the propulsion train of one hull.' },
      { x: 162, y: 9, w: 30, title: 'Propellers, planes and rudder', text: 'Seven-bladed propellers in ring shrouds, with stern planes right behind them.' },
      { x: 86, y: 42, w: 120, title: 'Breaking through', text: 'The refrozen lead is overhead. The boat stops, rises straight up, touches the ice with its sail and blows ballast: 24,000 tonnes of buoyancy lift the ice aside.', onEnter: function (S) { var st = S.state; if (st.mode !== 'surfaced' && st.man !== 'surface' && !S.actionRunning('surface')) S.fire('surface'); } }
    ],

    build: function (S) {
      var K = XS.kit, INK = C.ink, D1 = T.D1, D2 = T.D2, D3 = T.D3, F = T.F;
      S.T = T; S.state = T.initState();
      T.env = S.frame(function (t, S) { var st = S.state, a = -T.phi(S), c = Math.cos(a), s = Math.sin(a), wx = 86, wy = st.Yk + 6.3; return [PV[0] - (wx * c - wy * s), PV[1] - (wx * s + wy * c), a]; });

      /* =========================== LIGHT HULL: far inner face (BACK) =========================== */
      S.back({ z: -60, name: 'hull inner face', bbox: [-0.5, -0.5, 173.5, 27] }, function (g) {
        var c = g.ctx, x;
        g.path(T.hullPath, { fill: C.inner }); g.path(T.sailPath, { fill: '#3d5560' });
        g.push(); g.clip(T.hullPath);
        g.rect(0, 0, 173, 3.2, C.innerD); g.shade(0, 12, 173, 6.2, 0.07);
        if (g.px > 5) { c.beginPath(); for (x = Math.ceil(g.view.x0 / 1.2) * 1.2; x < Math.min(173, g.view.x1); x += 1.2) { if (x < 0) continue; c.moveTo(x, T.keelY(x)); c.lineTo(x, T.topY(x)); } g.paint({ stroke: C.innerD, lw: 'hair' }); }
        /* ballast cells: 'air' tone; the water level is dynamic (mech-ballast.js) */
        T.MBT.forEach(function (m) { if (g.vis(m.x0, m.y0, m.x1, m.y1)) g.poly(m.pts, { fill: C.balA, stroke: INK, lw: 'fine' }); });
        g.pop();
        /* the tail aft of the pressure hulls is beyond the cut: thin outline only */
        g.path(function (c) { T.smooth(c, T.KEEL.slice(10), true); }, { stroke: INK, lw: 'obj' });
        /* sail framing: the reinforced ice-breaking crown has close ribs */
        g.push(); g.clip(T.sailPath);
        if (g.px > 7) { c.beginPath(); for (x = 77; x < 101.5; x += 0.5) { c.moveTo(x, 24.5); c.lineTo(x, 26); } for (x = 77; x < 101.5; x += 1.5) { c.moveTo(x, 18); c.lineTo(x, 24.5); } g.paint({ stroke: '#2c3f4a', lw: 'hair' }); }
        g.rect(76, 24.5, 26, 0.12, '#2c3f4a'); g.pop();
      });

      /* =========================== LIGHT HULL: cut plating + anechoic tiles (FRONT) =========================== */
      function skin(c) { var kf = T.KEEL.slice(0, 11).reverse(); T.smooth(c, kf, true); T.smooth(c, T.TOP.slice(1), false); }
      S.front({ z: 20, name: 'light hull cut', bbox: [-0.6, -0.6, 173.6, 26.6] }, function (g) {
        g.path(skin, { stroke: C.tile, lwWorld: 0.3, minLw: 2.6, join: 'round', cap: 'round' });
        g.path(T.sailPath, { stroke: C.tile, lwWorld: 0.26, minLw: 2.2, join: 'round' });
        if (g.px > 12) { g.path(skin, { stroke: C.joint, lwWorld: 0.3, dash: [0.03, 0.82], dashWorld: true, cap: 'butt' }); g.path(T.sailPath, { stroke: C.joint, lwWorld: 0.26, dash: [0.03, 0.82], dashWorld: true, cap: 'butt' }); }
        if (g.px > 12) { g.path(skin, { stroke: '#9aa6ae', lwWorld: 0.04, minLw: 0.6 }); }
        /* missing / odd tiles */
        if (g.px > 18) { var r = XS.rand(941), i; for (i = 0; i < 46; i++) { var x = r.range(12, 150), top = r.chance(0.6), y = top ? T.topY(x) : T.keelY(x); g.rect(x, y - 0.14 + (top ? 0.02 : 0), 0.82, 0.13, r.chance(0.5) ? '#596270' : '#3b4252'); } }
        /* surfaced waterline boot-line and draught marks */
        if (g.px > 5) g.line(10, 11.2, 14, 11.2, { stroke: '#e9eef0', lw: 'fine', dash: [4, 3] });
        /* casing free-flood slots */
        if (g.px > 14) { var xx; for (xx = 28; xx <= 68; xx += 2.5) g.rrect(xx, 16.86, 0.5, 0.1, 0.04, { fill: '#0e131c' }); for (xx = 106; xx <= 140; xx += 2.5) g.rrect(xx, T.topY(xx) - 0.14, 0.5, 0.1, 0.04, { fill: '#0e131c' }); }
        /* section markers for the transverse plates */
        if (g.px < 26) [[45, 'T1'], [84, 'T2'], [106.5, 'T3']].forEach(function (m) { var yt = (m[0] === 84 ? 27.2 : T.topY(m[0]) + 1.4); g.line(m[0], yt - 0.9, m[0], yt + 0.6, { stroke: INK, lw: 'obj' }); g.poly([m[0], yt - 0.9, m[0] - 0.35, yt - 0.2, m[0] + 0.35, yt - 0.2], { fill: INK }); g.text(m[1], m[0] + 0.5, yt + 0.3, { size: 1.0, fill: '#e9eef0', font: 'mono', weight: 700, align: 'left', minPx: 6 }); g.line(m[0], -1.6, m[0], -0.4, { stroke: INK, lw: 'obj' }); });
      });

      /* =========================== STARBOARD MAIN HULL (A-A, x 66..152) =========================== */
      /* interior base + room shells (BACK). The same routines draw the port hull on plate B-B (plates.js) with oy = T.BBY. */
      T.hullInterior = function (g, x0) {       // base tone, tank tops, overhead void; call inside translate for B-B
        g.push(); g.clip(function (c) { T.mainHullPath(c, x0, 0.05); });
        g.rect(x0, 1, 152 - x0, 10.6, C.cream);
        if (x0 < 66) { g.rect(21, 2.6, 45, 0.7, '#59616e'); g.rect(21, 9.6, 45, 0.4, '#c9c3a2'); }
        g.rect(Math.max(x0, 66), 1.2, 152 - Math.max(x0, 66), 1.3, '#59616e');            // tank tops / bilge
        g.rect(Math.max(x0, 66), 9.9, 152 - Math.max(x0, 66), 1.5, '#c9c3a2');            // service void above the false overhead
        if (g.px > 9) { var c = g.ctx, x; c.beginPath(); for (x = 67; x < 100; x += 1.1) { c.moveTo(x, 10.05); c.lineTo(x + 0.7, 10.05); } g.paint({ stroke: '#8c9aa2', lw: 2 });
          K.duct(g, [[68.5, 10.55], [99.6, 10.55]], 0.36, { color: C.green }); g.line(68, 10.95, 99.8, 10.95, { stroke: C.air, lw: 1.2 }); g.line(68, 11.05, 99.8, 11.05, { stroke: C.fire, lw: 1.2 }); }
        if (g.px > 9) { var tk = [[66.8, 73.6, C.fresh, 'FW'], [74, 84, C.balW, 'COMP'], [84.4, 90, C.fresh, 'FW'], [90.4, 95.4, '#7a6a50', 'SAN'], [96.6, 99.8, C.oil, 'LO']]; tk.forEach(function (k) { g.rect(k[0], 1.45, k[1] - k[0], 1.0, { fill: XS.col.mix(k[2], '#59616e', 0.45), stroke: INK, lw: 'hair' }); }); }
        g.pop();
      };
      T.roomShells = function (g, rooms) {
        rooms.forEach(function (r) {
          var x0 = r[1], x1 = r[2], y = r[3], h = 2.3; if (!g.vis(x0, y, x1, y + h)) return;
          g.rect(x0, y, x1 - x0, h, r[4]); g.rect(x0, y, x1 - x0, 0.07, r[5]); g.shade(x0, y + h - 0.3, x1 - x0, 0.3, 0.1);
          if (y < 7) T.services(g, x0, x1, y + 2.13, (x0 | 0)); else g.rect(x0, y + 2.24, x1 - x0, 0.06, '#f6f3e6');
          if (g.px > 16) for (var x = x0 + 1.2; x < x1 - 0.4; x += 2.5) T.strip(g, x, y + (y < 7 ? 2.12 : 2.24), !(r[0].indexOf('rat') === 0));
        });
      };
      S.back({ z: -40, name: 'stbd hull interior', bbox: [65.8, 1.2, 152.2, 11.4] }, function (g) {
        T.hullInterior(g, 66);
        g.push(); g.clip(function (c) { T.mainHullPath(c, 66, 0.05); });
        T.roomShells(g, T.ROOMS);
        /* reactor compartment: shielded passage above, dim enclosure below */
        g.rect(100, 7.6, 13, 2.3, C.cream); g.rect(100, 7.6, 13, 0.07, C.lino); g.shade(100, 9.6, 13, 0.3, 0.1); g.rect(100, 1.3, 13, 5.8, '#7f9a94'); g.shade(100, 1.3, 13, 5.8, 0.12);
        /* turbine compartment and compartment 8: machinery green-grey, grating galleries beyond */
        g.rect(113, 1.3, 39, 8.6, '#a9c2b4'); g.shade(113, 9.3, 39, 0.6, 0.1); g.rect(113, 1.3, 39, 1.25, '#59616e');
        [[D2, 113.1, 131], [D3, 113.1, 131], [D1, 118.5, 126]].forEach(function (d) { g.rect(d[1], d[0] - 0.07, d[2] - d[1], 0.07, { fill: C.grating, stroke: INK, lw: 'hair' }); if (g.px > 22) K.railing(g, d[1], d[0], d[2], d[0], { h: 0.95, posts: 1.6, color: 'steel' }); });
        g.pop();
        /* ladders */
        var L = T.LAD; [[L.a, D3, D1], [L.b, D3, D1], [L.c, D3, D1], [L.d, D2, D1], [L.e, D3, D1], [L.f, D3, D2], [L.g, D2, D1]].forEach(function (l) { K.ladder(g, l[0], l[1], l[2] + 0.9, { w: 0.46, color: 'steel' }); });
        g.rect(T.HOIST[0], D3, 0.6, D2 - D3 + 1.2, { fill: '#59616e', stroke: INK, lw: 'fine' });
      });
      /* cut shell, bulkheads, decks, partitions (FRONT) */
      T.hullCut = function (g, x0) {
        var Q = { stroke: C.steel, lwWorld: 0.2, minLw: 2.4, join: 'miter' };
        g.path(function (c) { T.mainHullPath(c, x0, 0); }, Q);
        if (g.px > 30) {   // ring frames as teeth inside the shell, lagging band
          var c = g.ctx, x, a = Math.max(x0 + 0.3, Math.floor(g.view.x0 / 0.6) * 0.6), b = Math.min(151.8, g.view.x1); c.beginPath();
          for (x = a; x < b; x += 0.6) { var yt = T.hullTop(x), yb = T.hullBot(x); c.rect(x - 0.03, yt - 0.33, 0.06, 0.25); c.rect(x - 0.03, yb + 0.08, 0.06, 0.25); } g.paint({ fill: C.steel });
        }
      };
      S.front({ z: 10, name: 'stbd hull cut', bbox: [65.7, 1.1, 152.3, 11.5] }, function (g) {
        T.hullCut(g, 66);
        var L = T.LAD, lg = function (x) { return [x - 0.36, x + 0.36]; };
        /* watertight bulkheads */
        T.bulkhead(g, 66, T.hullBot(66), T.hullTop(66), 0.15, []);
        T.bulkhead(g, 86, 1.3, 11.3, 0.15, [6.0, 8.5]); T.bulkhead(g, 100, 1.3, 11.3, 0.35, [8.5]); T.bulkhead(g, 113, 1.3, 11.3, 0.35, [8.5]); T.bulkhead(g, 131, 1.3, 11.3, 0.15, [6.0]);
        T.bulkhead(g, 152, 3.8, 8.8, 0.15, []);
        [[86, 6.0, 5], [86, 8.5, 5], [100, 8.5, 6], [113, 8.5, 7], [131, 6.0, 8]].forEach(function (d) { T.wdoor(g, d[0], d[1], d[2]); });
        /* decks */
        T.deck(g, D1, 68, 100, [lg(L.a), lg(L.b), lg(L.c), [80.5, 81.5], [T.POOL.x0, T.POOL.x1], [97.6, 98.4]]);
        T.deck(g, D2, 66.2, 100, [lg(L.a), lg(L.b), lg(L.c), T.HOIST, [T.POOL.x0, T.POOL.x1]]);
        T.deck(g, D3, 69.3, 100, []);
        T.deck(g, D1, 113.2, 118.5, [lg(L.d)]); T.deck(g, D1, 126, 131, [lg(L.e)]);
        T.deck(g, D1, 131, 150.2, [lg(L.g), [139.7, 140.3]]); T.deck(g, D2, 131, 151.4, [lg(L.f), lg(L.g)]); T.deck(g, D3, 131, 141.5, []);
        g.rect(100.17, 7.1, 12.66, 0.5, { cut: 'lead', lw: 'obj' });          // reactor shield deck
        /* pool tank (cut steel) */
        var P = T.POOL; g.rect(P.x0 - 0.06, P.y0 - 0.06, 0.06, P.y1 - P.y0 + 0.12, F(C.steel, 'obj')); g.rect(P.x1, P.y0 - 0.06, 0.06, P.y1 - P.y0 + 0.12, F(C.steel, 'obj')); g.rect(P.x0 - 0.06, P.y0 - 0.06, P.x1 - P.x0 + 0.12, 0.06, F(C.steel, 'obj'));
        /* joiner partitions */
        [D1, D2, D3].forEach(function (y) { T.PART[y].forEach(function (x) { g.rect(x - 0.035, y, 0.07, y < 7 ? 2.13 : 2.3, { fill: '#4a4640', stroke: INK, lw: 'hair' }); }); });
        /* trunks through the crown: T-B (to the command module) and T-D (to the escape chamber) */
        g.rect(80.38, 11.25, 0.1, 0.5, F(C.titan, 'obj')); g.rect(81.52, 11.25, 0.1, 0.5, F(C.titan, 'obj'));
        g.rect(97.42, 11.25, 0.1, 0.9, F(C.titan, 'obj')); g.rect(98.48, 11.25, 0.1, 0.9, F(C.titan, 'obj'));
      });
      S.back({ z: -39, name: 'trunks', bbox: [80, 9.8, 99, 12.2] }, function (g) {
        g.rect(80.48, 9.9, 1.04, 1.9, '#d9d6c4'); K.ladder(g, 81, 7.6, 12.3, { w: 0.44, color: 'steel' });
        g.rect(97.52, 9.9, 0.96, 2.3, '#d9d6c4'); K.ladder(g, 98, 7.6, 12.7, { w: 0.44, color: 'steel' });
      });

      /* =========================== COMMAND MODULE, TORPEDO MODULE, AFT MODULE, ESCAPE CHAMBER shells =========================== */
      S.back({ z: -38, name: 'module interiors', bbox: [9, 6.4, 160, 18] }, function (g) {
        var m = T.CM;
        if (g.vis(75, 10, 95, 17)) {
          g.push(); g.clip(function (c) { T.capsule(c, m, 0.05); }); g.clipRect(74, 11.42, 22, 6);
          g.rect(75, 11.4, 20, 5.6, '#c9c3a2'); T.roomShells(g, T.CROOMS); g.rect(75, 16.2, 20, 0.8, '#8f9a94');
          if (g.px > 10) { K.duct(g, [[76.5, 16.55], [93.5, 16.55]], 0.3, { color: C.green }); }
          g.pop();
        }
        var tm = T.TM; if (g.vis(9, 7, 26, 15)) { g.push(); g.clip(function (c) { T.capsule(c, tm, 0.05); }); g.rect(9.5, 7.8, 16, 6.4, C.cream); g.rect(9.5, 7.8, 16, 1.1, '#59616e'); g.rect(9.5, tm.floor - 0.06, 16, 0.06, C.grating); g.rect(9.5, tm.oh, 16, 0.7, '#c9c3a2'); g.shade(9.5, 13.3, 16, 0.3, 0.1); g.pop(); }
        var am = T.AM; if (g.vis(152, 6, 160, 11)) { g.push(); g.clip(function (c) { T.capsule(c, am, 0.04); }); g.rect(152, 6.6, 8, 3.8, C.green); g.rect(152, 6.6, 8, 0.8, '#59616e'); g.rect(152, am.floor - 0.05, 8, 0.05, C.grating); g.pop(); }
        var e = T.EC; if (g.vis(e.x0, e.y0, e.x1, e.y1)) { g.path(function (c) { T.capsuleV(c, e.x0, e.x1, e.y0, e.y1, 0.04); }, { fill: '#d9dcd6' }); }
      });
      S.front({ z: 12, name: 'module shells', bbox: [9, 6.4, 160, 18] }, function (g) {
        var TI = { stroke: C.titan, lwWorld: 0.2, minLw: 2.4 }, m = T.CM;
        g.push(); g.clipRect(74, 11.42, 22, 6); g.path(function (c) { T.capsule(c, m, 0); }, TI);
        T.deck(g, T.CU, 76.2, 93.8, [[80.8, 81.4]], C.titan); g.rect(76.0, T.CL - 0.12, 18, 0.12, F(C.titan, 'obj'));
        [[87.5, T.CU], [90.6, T.CU], [81.5, T.CL], [85.5, T.CL], [89.5, T.CL]].forEach(function (p) { g.rect(p[0] - 0.035, p[1], 0.07, 2.3, { fill: '#4a4640', stroke: INK, lw: 'hair' }); });
        g.pop();
        g.path(function (c) { T.capsule(c, T.TM, 0); }, TI); g.path(function (c) { T.capsule(c, T.AM, 0); }, { stroke: C.titan, lwWorld: 0.16, minLw: 2.2 });
        var e = T.EC; g.path(function (c) { T.capsuleV(c, e.x0, e.x1, e.y0, e.y1, 0); }, { stroke: C.titan, lwWorld: 0.14, minLw: 2 });
      });

      S.mid({ z: 56, name: 'blankets A-A', bbox: [66, 2.5, 100, 7.6], minPx: 7 }, function (g) { T.drawBlankets(g, 0); });
      S.mid({ z: 56, name: 'blankets B-B', bbox: [66, T.BBY + 2.5, 100, T.BBY + 7.6], minPx: 7 }, function (g) { T.drawBlankets(g, 1); });

      /* =========================== nav graph (starboard hull + command module) =========================== */
      var fl = function (id, a, b, y, label) { S.floor(id, a, b, y, { label: label }); };
      fl('s1a', 68.4, 85.85, D1, 'the lounge deck'); fl('s1b', 86.15, 99.8, D1, 'the sauna deck'); fl('s2a', 66.4, 85.85, D2, 'the wardroom deck'); fl('s2b', 86.15, 99.8, D2, 'the cabin deck');
      fl('s3a', 69.8, 85.85, D3, 'the stores deck'); fl('s3b', 86.15, 99.8, D3, 'the berthing deck'); fl('rx', 100.3, 112.7, D1, 'the shielded passage');
      fl('t1', 113.3, 131, D1, 'the turbine gallery'); fl('t2', 113.3, 130.9, D2, 'the turbine raft'); fl('t3', 113.3, 130.9, D3, 'the condenser flat');
      fl('e1', 131.1, 150, D1, 'the switchboard flat'); fl('e2', 131.1, 151, D2, 'the shaft alley'); fl('e3', 131.1, 141, D3, 'the generator flat');
      fl('cu', 76.8, 93.2, T.CU, 'the command post'); fl('cl', 76.8, 93.2, T.CL, 'the lower command deck');
      S.link('s1a', 85.85, 's1b', 86.15, 'door'); S.link('s2a', 85.85, 's2b', 86.15, 'door'); S.link('s1b', 99.8, 'rx', 100.3, 'door'); S.link('rx', 112.7, 't1', 113.3, 'door'); S.link('t2', 130.9, 'e2', 131.1, 'door'); S.link('t1', 131, 'e1', 131.1, 'door');
      var L = T.LAD; [['s1a', 's2a', L.a], ['s2a', 's3a', L.a], ['s1a', 's2a', L.b], ['s2a', 's3a', L.b], ['s1b', 's2b', L.c], ['s2b', 's3b', L.c], ['t1', 't2', L.d], ['t1', 't2', L.e], ['t2', 't3', L.e], ['e2', 'e3', L.f], ['e1', 'e2', L.g], ['s1a', 'cl', 81], ['cl', 'cu', 81.1]].forEach(function (k) { S.link(k[0], k[2], k[1], k[2], 'ladder'); });
    }
  });
})();
