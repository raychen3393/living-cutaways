/* ISS part — space context: the Earth (limb, scrolling surface, terminator, night lights), Sun-dial border,
   sunrise bands, eclipse tint.  Everything here is driven by the orbit clock G.phi(S). */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, TAU = XS.TAU, RAD = Math.PI / 180, sin = Math.sin, cos = Math.cos;
  var LAP = 1206, i;
  /* ---- Earth geography (round 2): simplified real coastlines in (lon, lat) degrees, projected onto the looping
     strip.  u along track = longitude (1,206 m = 360°); depth below the limb from latitude relative to the ground
     track (51.6° sine), foreshortened toward the limb.  Looking to port = north, so the limb is the far north. ---- */
  var LAND = [
    { c: 'g', p: [-168,66,-162,70,-140,70,-125,70,-95,72,-80,73,-62,66,-64,60,-56,52,-66,45,-70,42,-76,38,-76,35,-81,31,-80,25,-82,27,-84,30,-90,29,-97,27,-97,22,-92,18,-87,21,-88,16,-83,10,-79,9,-80,7,-85,10,-92,14,-105,20,-110,24,-112,30,-117,32,-122,37,-124,42,-124,48,-131,54,-140,60,-150,61,-158,58,-165,60] },
    { c: 'i', p: [-55,60,-43,60,-35,66,-22,70,-20,77,-30,83,-55,82,-68,77,-58,72,-53,66] },
    { c: 'g', p: [-80,9,-75,11,-62,10,-52,5,-50,0,-35,-5,-39,-15,-41,-22,-48,-26,-53,-34,-58,-38,-65,-42,-66,-48,-69,-52,-74,-52,-73,-42,-71,-30,-70,-18,-76,-14,-81,-5,-80,0,-78,7] },
    { c: 'g', p: [-9,37,-9,43,-2,43.5,-1,46,-5,48,0,49.5,4,51,8,54,9,57,11,55,13,54,20,55,22,58,29,60,23,61,22,65,25,66,19,63,17,61,18,59,16,56,13,56,11,59,5,58,5,62,13,68,20,70,28,71,40,67,44,68,55,69,60,70,68,72,75,72,80,73,90,76,105,78,113,74,128,72,140,72,160,70,170,70,180,67,180,65,177,62,163,60,156,51,160,61,150,59,140,54,137,50,140,48,133,43,129,41,127,39,129,35,126,34,125,38,121,40,118,38,122,37,120,33,122,30,120,26,115,22,110,21,109,18,106,20,106,17,109,12,105,9,103,10,100,13,100,8,103,4,104,1,101,3,98,8,98,16,94,17,92,22,89,22,86,20,80,15,80,10,77,8,73,16,73,21,69,22,67,25,62,25,57,26,56,27,50,30,48,29.5,51,24,56,24,59,22,55,17,52,16,45,13,43,13,39,21,35,28,34.5,29.5,33,30,35,33,36,36,30,36.3,27,37,26,40,23,40,22,37,21,39,19,42,16,42,18,40,16,38,15.6,40,12,42,10,44,7,43.6,3,43,3,42,0,39,-2,37,-5,36] },
    { c: 'g', p: [-17,21,-16,28,-10,30,-6,35.8,3,37,10,37,11,35,10,33,15,32,20,31,25,32,32,31,33,30,35,28,37,22,39,16,43,12,51,12,48,5,42,-1,40,-10,40,-15,35,-22,33,-26,30,-31,27,-34,20,-35,18,-32,15,-27,12,-18,13,-12,12,-5,9,-1,10,3,5,5,-2,5,-8,4.5,-13,8,-16,12,-17,15] },
    { c: 'g', p: [44,-25,47,-25,50,-15,49,-12,44,-16] },
    { c: 'r', p: [114,-22,114,-34,118,-35,124,-33,131,-31,138,-35,141,-38,146,-39,150,-37,153,-28,153,-25,146,-19,145,-15,142,-11,141,-17,136,-12,132,-11,129,-15,125,-14,122,-18] },
    { c: 'g', p: [172,-34,175,-37,178,-38,175,-41,174,-41.5,172,-44,171,-46,167,-46,170,-43,172,-41,174,-39] },
    { c: 'g', p: [130,31,131,34,135,34,140,35,141,38,142,41,140,41,139,38,136,37,133,35.5,130,33.5] },
    { c: 'g', p: [140,42,143,42,145,43.5,142,45.5,140,43] },
    { c: 'g', p: [-5,50,1,51,1.7,52.8,0,53.5,-1.5,55,-2,57,-3,58.6,-5,58.5,-6,56,-5,55,-3,54.5,-4.5,53.3,-5,52,-4,51.5,-5.7,50] },
    { c: 'g', p: [-6,52,-6,54,-8,55,-10,54,-10,51.6] },
    { c: 'i', p: [-24,64,-22,66,-15,66.5,-13,65,-18,63.4] },
    { c: 'g', p: [95,5.5,98,4,104,-2,106,-6,102,-4,96,2] },
    { c: 'g', p: [105,-6,114,-7,114,-8.5,106,-7.5] },
    { c: 'g', p: [109,1,111,-3,116,-4,119,1,117,7,115,5,110,2] },
    { c: 'g', p: [131,-1,138,-2,146,-6,150,-10,143,-9,138,-8,132,-4] },
    { c: 'g', p: [120,18,122,18,124,13,126,7,122,7,121,14] },
    { c: 'g', p: [80,10,82,7,81,6,80,7] },
    { c: 'g', p: [120,22,122,25,121,25,120,23] },
    { c: 'g', p: [145,-41,148,-41,147,-43.5] },
    { c: 'g', p: [-85,22,-80,23,-74,20,-78,20] }
  ];
  var OVER = [   // deserts, steppe, ice and inland seas drawn over the land
    { c: 'd', p: [-15,18,-10,28,0,31,10,31,20,30,30,30,33,24,35,18,25,15,15,15,0,16,-12,15] },
    { c: 'd', p: [38,22,45,28,50,25,55,20,50,17,44,17] },
    { c: 'd', p: [52,30,62,32,68,27,60,26] },
    { c: 'd', p: [88,38,100,44,112,44,105,38,95,37] },
    { c: 'd', p: [122,-20,131,-21,138,-28,132,-30,122,-30,118,-25] },
    { c: 'd', p: [-117,32,-104,31,-103,40,-114,41] },
    { c: 'd', p: [14,-20,20,-22,22,-28,16,-28] },
    { c: 'd', p: [-71,-20,-69,-22,-70,-30,-71,-27] },
    { c: 's', p: [50,48,70,52,85,50,80,44,60,42] },
    { c: 'm', p: [72,36,85,30,95,29,90,34,78,36] },
    { c: 'm', p: [6,46,10,47,14,47,10,45.6] },
    { c: 'm', p: [-122,49,-114,52,-106,37,-110,36,-118,42] },
    { c: 'm', p: [-78,0,-70,-15,-68,-25,-70,-34,-72,-33,-75,-12] },
    { c: 'f', p: [-75,-3,-60,2,-50,-2,-55,-12,-70,-10] },
    { c: 'f', p: [12,3,28,4,30,-5,18,-6,12,-2] },
    { c: 'f', p: [30,60,60,62,100,62,130,60,130,56,90,54,40,55] },
    { c: 'f', p: [-125,58,-100,60,-75,52,-90,49,-120,52] },
    { c: 'f', p: [97,20,106,22,108,12,100,10] },
    { c: 'w', p: [47,37,50,37,54,38,53,41,51,45,49,47,47,45,49,42] },
    { c: 'w', p: [28,42,28,45,31,46.5,34,44.5,38,47,41,42,36,41.5,32,41,29,41] },
    { c: 'w', p: [-95,60,-88,56,-80,52,-78,58,-85,63,-94,63] },
    { c: 'w', p: [-88,47,-84,46.5,-80,43,-83,42,-87,42] }
  ];
  /* break the straight desert edges: subdivide each edge twice with deterministic wobble (degrees) */
  (function () { var wr = XS.rand(911); OVER.forEach(function (f) { if (f.c !== 'd' && f.c !== 's') return; for (var pass = 0; pass < 2; pass++) { var q = f.p, o = [], n = q.length / 2; for (var k = 0; k < n; k++) { var ax = q[2 * k], ay = q[2 * k + 1], bx = q[(2 * k + 2) % q.length], by = q[(2 * k + 3) % q.length], L = Math.hypot(bx - ax, by - ay); o.push(ax, ay, (ax + bx) / 2 + (wr() - 0.5) * L * 0.35, (ay + by) / 2 + (wr() - 0.5) * L * 0.35); } f.p = o; } }); })();
  var LCOL = { f: '#56703a', g: '#71864a', i: '#eef1ee', r: '#b8743f', d: '#d2b070', s: '#a7a65e', m: '#f2f1ea', w: P.ocean };
  G.landPolys = LAND;   // reused at screen scale by the control-room maps (ground.js)
  [LAND, OVER].forEach(function (L) { L.forEach(function (f) { var a = 1e9, b = -1e9; for (var k = 0; k < f.p.length; k += 2) { a = Math.min(a, f.p[k]); b = Math.max(b, f.p[k]); } f.l0 = a; f.l1 = b; f.n = f.p.length / 2; }); });
  var CITY = [-74,40.7,3, -71,42.3,2, -77,38.9,2, -75.2,40,2, -87.6,41.9,2, -79.4,43.7,1, -84.4,33.7,1, -95.4,29.8,1, -96.8,32.8,1, -118.2,34,3, -122.4,37.8,1, -122.3,47.6,1, -80.2,25.8,1, -99.1,19.4,3, -46.6,-23.5,3, -43.2,-22.9,2, -58.4,-34.6,2, -70.6,-33.4,1, -74,4.7,1, -77,-12,1, -0.1,51.5,3, 2.35,48.85,2, -3.7,40.4,1, 13.4,52.5,1, 12.5,41.9,1, 37.6,55.75,2, 29,41,2, 31.2,30,3, 3.4,6.5,2, 28,-26.2,1, 36.8,-1.3,1, 46.7,24.7,1, 55.3,25.2,1, 51.4,35.7,2, 67,24.9,2, 77.2,28.6,3, 72.9,19,2, 88.4,22.6,2, 80.3,13,1, 77.6,13,1, 90.4,23.8,2, 100.5,13.8,2, 116.4,39.9,3, 121.5,31.2,3, 113.3,23.1,3, 127,37.6,2, 139.7,35.7,3, 135.5,34.7,2, 106.8,-6.2,2, 121,14.6,2, 151.2,-33.9,1, 145,-37.8,1, 115.9,-32,1, 103.8,1.35,1, 30.5,50.4,1, 21,52.2,1, 9.2,45.5,2, 4.5,51.5,2, 7,51.4,2, 18,59.3,1, 105.8,21,1, 121.5,25,1, 74.3,31.5,2, 15.3,-4.3,1, -7.6,33.6,1, -123,49.3,1, -105,39.7,1, -112,33.5,1, -73.6,45.5,1, 32.9,26,1, 32.6,24,1, 31.5,28,1, 104,30.6,2, 108.9,34.3,1, 114.3,30.6,2, 117,36.7,1, 126.6,45.7,1, 60.6,56.8,1, 82.9,55,1, 30.3,59.9,1, 44.5,48.7,1, -66.9,10.5,1, -90.5,14.6,1, 3,36.7,1, 10.2,36.8,1, 39.2,21.5,1, 35.2,31.8,1, 44.4,33.3,1];
  var RIVER = [[-73,-4,-65,-3,-55,-2.5,-50,-1], [-95,47,-91,40,-90,35,-90,30], [79,30,82,26,88,24,90,22.5], [100,32,106,30,112,30,118,31,121.5,31.5], [25,1,18,2,16,-2,13,-6], [9,48,16,48,19,46,23,44,29,45], [36,57,44,56,48,52,47,46], [-58,-20,-58,-30,-58.5,-34]];
  var RIDGE = [[-122,58,-115,50,-110,44,-107,38,-106,33], [-75,8,-78,-2,-76,-12,-70,-18,-70,-30,-71,-40,-73,-50], [72,36,80,31,88,28,95,28], [6,45,10,46.5,14,47], [60,68,59,60,58,52], [-8,31,0,34,9,36], [40,42,46,42,49,40]];
  var NAMES = [[-100,56,'CANADA'], [-100,38,'UNITED STATES'], [-86,60,'Hudson Bay'], [-60,-8,'AMAZON'], [-66,-36,'ARGENTINA'], [-42,74,'GREENLAND'], [10,22,'SAHARA'], [24,2,'CONGO'], [24,-24,'SOUTHERN AFRICA'], [15,50,'EUROPE'], [18,36,'Mediterranean'], [45,22,'ARABIA'], [78,22,'INDIA'], [86,31,'HIMALAYA'], [100,60,'SIBERIA'], [104,35,'CHINA'], [138,37,'JAPAN'], [133,-25,'AUSTRALIA'], [-150,30,'PACIFIC OCEAN'], [-35,30,'ATLANTIC OCEAN'], [75,-10,'INDIAN OCEAN'], [172,-40,'NEW ZEALAND'], [114,0,'BORNEO'], [-2,54,'BRITAIN'], [60,45,'KAZAKH STEPPE']];
  var FLEET = [130, 38, 132, 35, -60, -45, -58, -43, 102, 10, 104, 8, 125, 30, -78, -14];
  /* cloud systems: ITCZ cumulus belt, three cyclones, mid-latitude fronts, stratocumulus decks off west coasts */
  var CLD = [], cr = XS.rand(4107);
  /* ITCZ: clumps of towers and scraps scattered across 10° of latitude, gaps between clumps (not a ruled row) */
  for (i = 0; i < 26; i++) { var clon = -180 + cr() * 360, clat = -4 + cr() * 16, nc = 1 + Math.floor(cr() * 6); for (var ci = 0; ci < nc; ci++) CLD.push({ k: 'cu', lon: clon + (cr() - 0.5) * 9, lat: clat + (cr() - 0.5) * 6, w: 0.5 + cr() * cr() * 3.6, s: i * 10 + ci, tall: cr() < 0.3 }); }
  for (i = 0; i < 110; i++) { var la0 = (cr() < 0.5 ? -1 : 1) * (12 + cr() * 48); CLD.push({ k: cr() < 0.5 ? 'cu' : 'sc', lon: -180 + cr() * 360, lat: la0, w: 0.8 + cr() * 2.2, s: 200 + i, tall: false }); }
  for (i = 0; i < 26; i++) CLD.push({ k: 'ci', lon: -180 + cr() * 360, lat: (cr() < 0.5 ? -1 : 1) * (25 + cr() * 35), w: 4 + cr() * 7, s: 400 + i });
  [[-68, 24, 9], [134, 18, 10], [64, 14, 7], [-150, -18, 7]].forEach(function (q, j) { CLD.push({ k: 'cy', lon: q[0], lat: q[1], w: q[2], s: j, south: q[1] < 0 }); });
  for (i = 0; i < 9; i++) { var lo = -170 + i * 40 + cr() * 15, la = (i % 2 ? -1 : 1) * (38 + cr() * 14); CLD.push({ k: 'fr', lon: lo, lat: la, len: 25 + cr() * 25, s: i }); }
  [[-122, 30], [-80, -18], [10, -18], [-18, 25]].forEach(function (q, j) { for (var m = 0; m < 14; m++) CLD.push({ k: 'sc', lon: q[0] - 2 - cr() * 12, lat: q[1] + (cr() - 0.5) * 10, w: 0.8 + cr() * 0.8, s: j * 20 + m }); });
  var cloudsByLon = CLD.sort(function (a, b) { return a.lon - b.lon; });
  var GEO = LAP / 2;   // liberty: geography drawn at half scale so whole continents fit the sheet (Earth passes twice per orbit)
  function uOf(lon) { return (lon + 180) * GEO / 360; }
  function scrollX(u, S) { var x = (u - 6.7 * S.state.orb) % GEO; if (x < 0) x += GEO; return x - 72 - 60; }      // world x, wraps every lap
  var TH = 0;   // track phase (radians) this frame
  function latT(x) { return 51.6 * sin(TH + (x - 62) / LAP * TAU); }
  function depth(x, lat) { var rel = 20 - (lat - latT(x)); return rel <= 0 ? -1 : 40 * Math.pow(rel / 46, 1.3); }
  function sqAt(d) { return 0.3 + 0.7 * Math.min(1, Math.max(0, d) / 22); }
  /* project polygon f at x-offset o (x = u + o); returns false if wholly behind the limb */
  var PX = new Float32Array(400), PY = new Float32Array(400);
  function projPoly(f, o) { var vis = false; for (var k = 0; k < f.n; k++) { var x = uOf(f.p[2 * k]) + o, d = depth(x, f.p[2 * k + 1]); if (d > 0) vis = true; PX[k] = x; PY[k] = G.limb(x) - Math.max(0, d); } return vis; }
  function offsets(l0, l1, S, x0, x1, out) { out.length = 0; var o = scrollX(uOf(l0), S) - uOf(l0); for (var k = 0; k < 2; k++) { var oo = o - k * GEO; if (uOf(l1) + oo >= x0 - 5 && uOf(l0) + oo <= x1 + 5) out.push(oo); } return out; }
  var OFS = [];
  function polyPath(c, n) { c.moveTo(PX[0], PY[0]); for (var k = 1; k < n; k++) c.lineTo(PX[k], PY[k]); c.closePath(); }
  /* x of the dawn terminator; night lies between xDawn-603 and xDawn (mod LAP) */
  function xDawn(S) { return 62 - LAP * (G.phi(S) - 0.056); }
  function nightAt(x, S) { var s = ((xDawn(S) - x) / LAP) % 1; if (s < 0) s += 1; return s < 0.5; }
  G.groundNightAt = nightAt;
  function limbPath(c, x0, x1, bottom) { var x, n = 24; c.moveTo(x0, bottom); for (var j = 0; j <= n; j++) { x = x0 + (x1 - x0) * j / n; c.lineTo(x, G.limb(x)); } c.lineTo(x1, bottom); c.closePath(); }
  S.under({ z: -100, name: 'earth', bbox: [-72, -84, 196, -42] }, function (g) {
    var c = g.ctx, x0 = g.visX0(-72), x1 = g.visX1(196), j, f, x, y, k, d, o;
    TH = TAU * (S.state.orb / 180) + 0.9;
    g.path(function (c) { limbPath(c, -72, 196, -84); }, { fill: P.ocean });
    g.push(); g.clip(function (c) { limbPath(c, -72, 196, -84); });
    /* continental shelves, land, then deserts / ice / inland seas */
    for (j = 0; j < LAND.length; j++) { f = LAND[j]; offsets(f.l0, f.l1, S, x0, x1, OFS); for (k = 0; k < OFS.length; k++) if (projPoly(f, OFS[k])) g.path(function (c) { polyPath(c, f.n); }, { stroke: '#2f6aa2', lwWorld: 1.1, minLw: 1, join: 'round' }); }
    for (j = 0; j < LAND.length; j++) { f = LAND[j]; offsets(f.l0, f.l1, S, x0, x1, OFS); for (k = 0; k < OFS.length; k++) if (projPoly(f, OFS[k])) g.path(function (c) { polyPath(c, f.n); }, { fill: LCOL[f.c], stroke: INK, lw: 'hair', alpha: 1 }); }
    for (j = 0; j < OVER.length; j++) { f = OVER[j]; offsets(f.l0, f.l1, S, x0, x1, OFS); for (k = 0; k < OFS.length; k++) if (projPoly(f, OFS[k])) g.path(function (c) { polyPath(c, f.n); }, f.c === 'w' ? { fill: LCOL.w, stroke: INK, lw: 'hair' } : { fill: LCOL[f.c] }); }
    /* rivers, mountain ridges (ink chevrons with snow caps) */
    if (g.px > 3) {
      RIVER.concat([[31.2, 30.5, 31, 28, 32.8, 25.5, 32.9, 22, 31.5, 19, 32.5, 15.5]]).forEach(function (rv, ri) { var l0 = 1e9, l1 = -1e9, m; for (m = 0; m < rv.length; m += 2) { l0 = Math.min(l0, rv[m]); l1 = Math.max(l1, rv[m]); } offsets(l0, l1, S, x0, x1, OFS); for (var kk = 0; kk < OFS.length; kk++) { var pl = []; for (m = 0; m < rv.length; m += 2) { var xx = uOf(rv[m]) + OFS[kk], dd = depth(xx, rv[m + 1]); pl.push([xx, G.limb(xx) - Math.max(0, dd)]); } g.polyline(pl, { stroke: ri === RIVER.length ? '#4f7a3a' : '#3f7fb4', lwWorld: ri === RIVER.length ? 0.45 : 0.22, minLw: 0.7, join: 'round' }); } });
      RIDGE.forEach(function (rv) { var l0 = 1e9, l1 = -1e9, m; for (m = 0; m < rv.length; m += 2) { l0 = Math.min(l0, rv[m]); l1 = Math.max(l1, rv[m]); } offsets(l0, l1, S, x0, x1, OFS); for (var kk = 0; kk < OFS.length; kk++) { for (m = 0; m < rv.length - 2; m += 2) { var nseg = Math.max(1, Math.round(Math.hypot(rv[m + 2] - rv[m], rv[m + 3] - rv[m + 1]) / 1.6)); for (var q2 = 0; q2 < nseg; q2++) { var lon2 = XS.lerp(rv[m], rv[m + 2], (q2 + 0.5) / nseg), la2 = XS.lerp(rv[m + 1], rv[m + 3], (q2 + 0.5) / nseg), xx = uOf(lon2) + OFS[kk], dd = depth(xx, la2); if (dd <= 0.3 || xx < x0 - 2 || xx > x1 + 2) continue; var yy = G.limb(xx) - dd, hh = 1.2 * sqAt(dd); g.poly([xx - 1.1, yy - hh * 0.4, xx, yy + hh, xx + 1.1, yy - hh * 0.4], { fill: '#8a7a5a', stroke: INK, lw: 'hair' }); g.poly([xx - 0.4, yy + hh * 0.35, xx, yy + hh, xx + 0.4, yy + hh * 0.35], { fill: '#f4f4ef' }); } } } });
    }
    /* clouds */
    for (j = 0; j < CLD.length; j++) {
      f = CLD[j]; o = scrollX(uOf(f.lon), S); x = o; if (x + 25 < x0 || x - 25 > x1) { x = o - GEO; if (x + 25 < x0 || x - 25 > x1) continue; }
      d = depth(x, f.lat); if (d <= 0.3) continue; y = G.limb(x) - d; var sq = sqAt(d), rr = XS.rand(f.s * 13 + 1), q;
      if (f.k === 'cu') { for (q = 0; q < 5; q++) { var ox = (rr() - 0.5) * f.w * 2.2, ew = f.w * (0.3 + rr() * 0.35); if (g.px > 8 && f.tall && q === 0) g.ellipse(x + ox - ew * 1.6, y - 0.4 * sq, ew * 1.6, ew * 0.35 * sq, { fill: '#173d6b', alpha: 0.45 }); if (g.px > 8) g.ellipse(x + ox + 0.15, y - 0.2 * sq, ew, ew * 0.55 * sq, { fill: P.cloudSh }); g.ellipse(x + ox, y + (f.tall ? 0.25 : 0), ew, ew * (f.tall ? 0.8 : 0.5) * sq, { fill: P.cloud }); } }
      else if (f.k === 'ci') { g.line(x - f.w, y + 0.2, x + f.w, y - 0.3 * sq, { stroke: '#f4f4ef', lwWorld: 0.35 * sq, alpha: 0.55, cap: 'round' }); g.line(x - f.w * 0.6, y - 0.5 * sq, x + f.w * 0.8, y - 0.8 * sq, { stroke: '#f4f4ef', lwWorld: 0.25 * sq, alpha: 0.45, cap: 'round' }); }
      else if (f.k === 'sc') { if (g.px < 7) continue; g.ellipse(x, y, f.w, f.w * 0.4 * sq, { fill: '#dfe4ec', alpha: 0.85 }); }
      else if (f.k === 'cy') { var dir = f.south ? -1 : 1; for (q = 0; q < 5; q++) { var rad = f.w * (0.18 + q * 0.2); g.push().translate(x, y).scale(1, sq * 0.75); g.arc(0.25, -0.25, rad, q * 1.2, q * 1.2 + 3.4 * dir, { stroke: P.cloudSh, lwWorld: f.w * 0.1, cap: 'round' }); g.arc(0, 0, rad, q * 1.2, q * 1.2 + 3.4 * dir, { stroke: P.cloud, lwWorld: f.w * 0.08, cap: 'round' }); g.pop(); } g.ellipse(x, y, f.w * 0.07, f.w * 0.07 * sq, { fill: P.ocean }); }
      else if (f.k === 'fr') { for (q = 0; q <= 14; q++) { var rj = rr(), rk = rr(); if (q > 0 && rj < 0.22) continue; var lon = f.lon + (q + (rk - 0.5) * 0.8) * f.len / 14, la = f.lat - (f.lat > 0 ? 1 : -1) * (q * q * 0.06) + (rr() - 0.5) * 4, xx = x + (uOf(lon) - uOf(f.lon)), dd = depth(xx, la); if (dd <= 0.3) continue; var yy = G.limb(xx) - dd, s2 = sqAt(dd), ew2 = (q === 0 ? 3.2 : 1.6 - q * 0.06) * (0.45 + rr() * 1.1); g.ellipse(xx + 0.3, yy - 0.25 * s2, ew2, ew2 * 0.45 * s2, { fill: P.cloudSh }); g.ellipse(xx, yy, ew2, ew2 * 0.45 * s2, { fill: P.cloud }); if (rk > 0.5) g.ellipse(xx + ew2 * (rj - 0.3), yy + ew2 * 0.2 * s2, ew2 * 0.55, ew2 * 0.3 * s2, { fill: P.cloud }); } }
    }
    /* quiet place names, like a map pinned under the drawing */
    if (g.px > 3.5) for (j = 0; j < NAMES.length; j++) { o = scrollX(uOf(NAMES[j][0]), S); x = o; if (x < x0 - 12 || x > x1 + 12) { x = o - GEO; if (x < x0 - 12 || x > x1 + 12) continue; } d = depth(x, NAMES[j][1]); if (d <= 1.2) continue; var nm = NAMES[j][2], sea = nm.indexOf('OCEAN') > 0 || nm === 'Mediterranean' || nm === 'Hudson Bay';
      g.text(nm, x, G.limb(x) - d, { size: 1.25 * (0.55 + 0.45 * sqAt(d)), fill: sea ? '#9fc6ee' : '#2a3350', font: 'display', spacing: 0.25, align: 'center', baseline: 'middle', alpha: nightAt(x, S) ? 0.35 : 0.6, weight: sea ? 400 : 600, minPx: 6 }); }
    /* sun-glint near local noon */
    var sd = G.sigDeg(S); if (sd > 60 && sd < 120) g.ellipse(62 + (90 - sd) * 3.2, -58, 14, 3, { fill: '#cfe6f5', alpha: 0.35 });
    /* night: three flat steps at each terminator, then the dark side */
    var xd = xDawn(S), kk, edges = [];
    for (kk = -1; kk <= 1; kk++) edges.push(xd + kk * LAP);
    edges.forEach(function (e) {
      var a = e - 603, b = e;   // night spans a..b
      if (b < x0 - 20 || a > x1 + 20) return;
      [[0, 0.32, '#5a4a6a'], [5, 0.5, '#23305c'], [10, 0.86, '#070c1e']].forEach(function (st) { var xa = Math.max(a + st[0], -80), xb = Math.min(b - st[0], 200); if (xb > xa) g.rect(xa, -84, xb - xa, 44, { fill: st[2], alpha: st[1] }); });
    });
    /* city lights (real cities, amber stipple round each) + fishing fleets, night side only */
    if (g.px > 2.5) { var pts2 = [], gr = [];
      for (j = 0; j < CITY.length; j += 3) { o = scrollX(uOf(CITY[j]), S); x = o; if (x < x0 - 3 || x > x1 + 3) { x = o - GEO; if (x < x0 - 3 || x > x1 + 3) continue; } if (!nightAt(x, S)) continue; d = depth(x, CITY[j + 1]); if (d <= 0.2) continue; y = G.limb(x) - d;
        var wgt = CITY[j + 2], rc = XS.rand(j * 7 + 3), sq3 = sqAt(d); pts2.push(x, y); for (k = 0; k < wgt * 7; k++) pts2.push(x + (rc() - 0.5) * wgt * 1.6, y + (rc() - 0.5) * wgt * 0.9 * sq3); }
      for (j = 0; j < FLEET.length; j += 2) { o = scrollX(uOf(FLEET[j]), S); x = o; if (x < x0 || x > x1) { x = o - GEO; if (x < x0 || x > x1) continue; } if (!nightAt(x, S)) continue; d = depth(x, FLEET[j + 1]); if (d <= 0.2) continue; y = G.limb(x) - d; var rf = XS.rand(j + 99); for (k = 0; k < 6; k++) gr.push(x + (rf() - 0.5) * 3, y + (rf() - 0.5) * 0.8); }
      if (pts2.length) { g.dots(pts2, Math.max(0.17, 1.1 / g.px), { fill: '#f6b54a' }); g.dots(pts2.filter(function (v, m) { return m % 16 < 2; }), Math.max(0.3, 2 / g.px), { fill: '#ffe2a0', alpha: 0.7 }); }
      if (gr.length) g.dots(gr, 0.12, { fill: '#7fe08a' });
    }
    /* lightning on the night side */
    var lt = S.t * 0.37; for (j = 0; j < 3; j++) { var ph = (lt + j * 0.37) % 1, lx = -60 + XS.hash(Math.floor(lt + j * 0.37), j) * 240; if (ph < 0.04 && nightAt(lx, S)) g.ellipse(lx, G.limb(lx) - 6 - j * 5, 2.2, 0.7, { fill: '#f4f6ff', alpha: 0.8 }); }
    g.pop();
    /* atmosphere on the limb: three day bands or the night airglow line */
    var seg = 7, xa2;
    for (xa2 = Math.floor(x0 / seg) * seg; xa2 < x1; xa2 += seg) {
      var xb2 = xa2 + seg, ya = G.limb(xa2), yb = G.limb(xb2), nt = nightAt(xa2 + seg / 2, S);
      if (nt) { g.line(xa2, ya + 1.2, xb2, yb + 1.2, { stroke: '#6fe08c', lwWorld: 0.15, minLw: 0.6, alpha: 0.8 }); g.line(xa2, ya, xb2, yb, { stroke: '#0e1a3c', lwWorld: 0.5, minLw: 1 }); }
      else { g.line(xa2, ya + 1.35, xb2, yb + 1.35, { stroke: '#2b57b8', lwWorld: 0.6, minLw: 0.7, alpha: 0.55 }); g.line(xa2, ya + 0.78, xb2, yb + 0.78, { stroke: '#5a9be0', lwWorld: 0.55, minLw: 0.7 }); g.line(xa2, ya + 0.25, xb2, yb + 0.25, { stroke: '#a9dcf2', lwWorld: 0.5, minLw: 1 }); }
    }
    /* aurora curtain for 20 s of each orbit, on the night limb */
    var p = G.phi(S); if (p > 0.74 && p < 0.85) { var au = Math.min(1, (p - 0.74) * 60, (0.85 - p) * 60); for (j = 0; j < 26; j++) { var axx = -40 + j * 2.1, hh = 1.6 + 1.4 * sin(j * 0.9 + S.t * 0.8); g.rect(axx, G.limb(axx) + 1.3, 1.5, hh, { fill: '#58e08a', alpha: 0.28 * au }); g.rect(axx, G.limb(axx) + 1.3 + hh, 1.5, 0.5, { fill: '#e0587a', alpha: 0.2 * au }); } }
    /* sunrise: flat colour arcs hugging the forward limb */
    var rise = p > 0.955 ? (p - 0.955) / 0.045 : p < 0.022 ? 1 - p / 0.022 : 0;
    if (rise > 0) { var cols = ['#2b57b8', '#9fd0ee', '#f4d35e', '#ef8a2e', '#c73a2a'], nb = Math.min(5, Math.ceil(rise * 5.01)); for (j = 0; j < nb; j++) { var pts2 = [], xx; for (xx = 30; xx <= 64; xx += 2) pts2.push([xx, G.limb(xx) + 0.3 + (4 - j) * 0.5 - (j > 1 ? 0 : 0)]); g.polyline(pts2, { stroke: cols[j], lwWorld: 0.5, minLw: 1, alpha: Math.min(1, rise * 5 - j + 0.3) * (p < 0.022 ? rise : 1) }); } }
    /* meteor below the station, once per ~4 orbits */
    var mt = S.t % 700; if (mt > 333 && mt < 333.4 && nightAt(-20, S)) g.line(-30 + (mt - 333) * 30, -52, -22 + (mt - 333) * 30, -53.5, { stroke: '#fff', lw: 1 });
  });
  /* ---------------- Sun-dial border and the Sun / Moon symbols (dossier 8.4) ---------------- */
  var DL = { x0: -70, y0: -44, x1: 64, y1: 48, cx: 7, cy: 0 };
  function dialPt(aDeg) { var a = aDeg * RAD, dx = cos(a), dy = sin(a), tx = dx > 0 ? (DL.x1 - DL.cx) / dx : dx < 0 ? (DL.x0 - DL.cx) / dx : 1e9, ty = dy > 0 ? (DL.y1 - DL.cy) / dy : dy < 0 ? (DL.y0 - DL.cy) / dy : 1e9, tt = Math.min(tx, ty); return [DL.cx + dx * tt, DL.cy + dy * tt]; }
  function remap(sd) { return sd <= 90 ? XS.map(sd, -20, 90, -37.7, 90) : XS.map(sd, 90, 200, 90, 217.7); }
  S.back({ z: -96, name: 'sun dial track', bbox: [-71, -45, 65, 49] }, function (g) {
    g.rrect(DL.x0, DL.y0, DL.x1 - DL.x0, DL.y1 - DL.y0, 3, { stroke: P.sheet, lw: 'hair', alpha: 0.35 });
    [[-37.7, 'SUNRISE'], [90, 'NOON'], [217.7, 'SUNSET'], [26, ''], [154, '']].forEach(function (q) { var p = dialPt(q[0]); g.circle(p[0], p[1], 0.25, { fill: P.sheet, alpha: 0.6 }); if (q[1]) g.text(q[1], p[0] + (q[0] === 90 ? 3 : q[0] < 0 ? -9.5 : 1.2), p[1] + (q[0] < 0 ? 1.9 : 0.9), { size: 0.7, fill: P.sheet, font: 'display', spacing: 0.1, minPx: 5, alpha: 0.75 }); });
  });
  S.under({ z: -90, name: 'sun', bbox: [-74, -48, 68, 52] }, function (g) {
    var sd = G.sigDeg(S), p, i2;
    if (sd <= 200) { p = dialPt(remap(sd)); var low = sd < -12 || sd > 192; g.circle(p[0], p[1], 2.2, { fill: low ? '#f6c26a' : '#f7e9a0', stroke: '#c9a23f', lw: 'fine' }); if (g.px > 5) for (i2 = 0; i2 < 12; i2++) { var a = i2 * TAU / 12 + S.t * 0.05; g.line(p[0] + cos(a) * 2.6, p[1] + sin(a) * 2.6, p[0] + cos(a) * (i2 % 2 ? 3.1 : 3.5), p[1] + sin(a) * (i2 % 2 ? 3.1 : 3.5), { stroke: '#f7e9a0', lw: 'fine', alpha: 0.7 }); }
      if (sd < -17) { for (i2 = 0; i2 < 6; i2++) { var b = i2 * TAU / 6; g.line(p[0], p[1], p[0] + cos(b) * 5, p[1] + sin(b) * 5, { stroke: '#fff', lw: 'fine', alpha: 0.8 }); } } }
    /* the Moon: rises every third orbit, half an orbit after the Sun */
    var mo = ((S.state.orb / 180 - 0.42) / 3) % 1; if (mo < 0) mo += 1; var ms = -20 + mo * 3 * 360;
    if (ms <= 200) { p = dialPt(remap(ms)); var sqz = ms > 195 ? 0.65 : 1; p[0] += p[0] > 60 ? -3.5 : p[0] < -66 ? 3.5 : 0; p[1] += p[1] > 44 ? -3.5 : 0; g.ellipse(p[0], p[1], 1.4, 1.4 * sqz, { fill: '#e8e6dc', stroke: '#9aa0ac', lw: 'hair' }); g.ellipse(p[0] + 0.5, p[1], 1.1, 1.35 * sqz, { fill: P.space, alpha: 0.75 }); }
    /* far satellite glint */
    var gl = (S.t % 180) / 6; if (gl < 1) g.circle(-40 + gl * 3, 30 + gl, 0.12 + 0.25 * sin(gl * Math.PI), { fill: '#fff' });
  });
  /* ---------------- eclipse tint over the whole sheet above the ground strip (fx) ---------------- */
  S.fx({ z: 90, name: 'eclipse tint', bbox: false }, function (g) {
    var n = G.night(S); if (n < 0.02) return; var p = G.phi(S), warm = (p > 0.6 && p < 0.625) || p > 0.985 || p < 0.012;
    var v = g.view, y0 = Math.max(v.y0, -62); if (v.y1 <= y0) return;
    /* r4: only the outside goes dark; cabin lights stay on, so every pressurised interior is clipped out of the tint */
    g.push(); G.clipOutInteriors(g);
    g.rect(v.x0, y0, v.x1 - v.x0, v.y1 - y0, { fill: warm ? '#5a2c3c' : '#0a1436', alpha: (warm ? 0.16 : 0.3) * n });
    g.pop();
  });
});
