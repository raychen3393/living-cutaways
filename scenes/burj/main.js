/* ============================================================================================
   BURJ KHALIFA — stepped section through the core and wing W1 (cut), wing W2 seen beyond (left).
   main.js : shared namespace XS.sc_burj (ALL geometry), sky, ground, substructure, per-floor shells
             (back = rooms + far wing, front = cut slabs/walls/cladding), core shafts, spire, zone captions.
   Parts   : see `parts` below. Every part reads geometry from XS.sc_burj (alias G). Never copy numbers.
   World   : x = 0 core centre, +x along the cut wing W1; y = 0 Ground floor. Metres.
   ============================================================================================ */
(function () {
  var G = XS.sc_burj = {};
  /* ---------- levels: anchors [level, floor y]; floors between are interpolated (dossier 2.2) ---------- */
  var AN = [[0, 0], [1, 7], [4, 22], [9, 40.6], [17, 67.9], [19, 78.9], [40, 146.4], [43, 162.9], [44, 167.9], [73, 261.0], [76, 277.5], [77, 282.5],
    [109, 385.4], [112, 401.9], [122, 442.0], [123, 447.0], [124, 452.1], [125, 456.0], [136, 501.8], [139, 518.3], [148, 555.7], [152, 574.9], [154, 584.5],
    [155, 589.6], [156, 595.0], [157, 601.0], [158, 607.0], [159, 613.0], [160, 619.5], [161, 625.5], [162, 631.0], [163, 636.9], [164, 640.9]];
  var Y = G.Y = [];
  (function () { for (var i = 0; i < AN.length - 1; i++) { var a = AN[i], b = AN[i + 1]; for (var n = a[0]; n < b[0]; n++) Y[n] = Math.round((a[1] + (b[1] - a[1]) * (n - a[0]) / (b[0] - a[0])) * 100) / 100; } Y[164] = 640.9; })();
  G.NF = 164;                                         // Y[0..163] floors, Y[164] roof of L163
  G.B2 = -11.4; G.B1 = -8.2; G.CON = -5.0; G.RAFT = -15.1; G.PILE = -58.1; G.LAKE = -5.5; G.LAKEBED = -7.0;
  G.TOPC = 595.0; G.ROOF = 640.9; G.TIP = 828.0;
  G.levelAt = function (y) { for (var n = 163; n >= 0; n--) if (y >= Y[n]) return n; return 0; };
  /* ---------- floor types ---------- */
  var TY = [[0, 'lobby'], [1, 'hpub'], [4, 'hroom'], [9, 'ares'], [17, 'mech'], [19, 'res'], [38, 'suite'], [40, 'mech'], [43, 'sky'], [44, 'res'], [73, 'mech'], [76, 'sky'], [77, 'res'],
    [109, 'mech'], [112, 'office'], [122, 'atmos'], [123, 'sky'], [124, 'deck'], [125, 'deck'], [126, 'office'], [136, 'mech'], [139, 'office'], [148, 'deck'], [149, 'office'], [152, 'lounge'],
    [155, 'mech'], [156, 'comms'], [160, 'upmech']];
  G.type = function (n) { var r = 'lobby'; for (var i = 0; i < TY.length; i++) if (n >= TY[i][0]) r = TY[i][1]; return r; };
  G.isHome = function (n) { var t = G.type(n); return t === 'hroom' || t === 'ares' || t === 'res' || t === 'suite'; };
  G.MECH = [[17, 19], [40, 43], [73, 76], [109, 112], [136, 139], [155, 156], [160, 164]];   // [first level, level above]
  G.OUTRIG = [[40, 43], [73, 76], [109, 112], [136, 139], [155, 156]];
  G.hasOutrigger = function (n) { for (var i = 0; i < G.OUTRIG.length; i++) if (n >= G.OUTRIG[i][0] && n < G.OUTRIG[i][1]) return true; return false; };
  G.slab = function (n) { var t = G.type(n), b = G.type(Math.max(0, n - 1)); return (t === 'mech' || b === 'mech' || n >= 156) ? 0.4 : 0.25; };   // thickness of the slab whose top is floor n
  G.top = function (n) { return Y[n + 1] - G.slab(n + 1); };          // ceiling (slab soffit) of floor n
  /* ---------- wing W1 (cut): tip radius by height; W2 (beyond) projected silhouette ---------- */
  var T1 = [[54.2, 47.5], [117.4, 43], [183.9, 38.5], [241.8, 34], [308.2, 29.5], [366.1, 25], [452.1, 20.5], [530.8, 16], [595.0, 11.5]];
  G.T1 = T1;
  G.tipY = function (y) { var r = 52; for (var i = 0; i < T1.length; i++) if (y >= T1[i][0] - 0.05) r = T1[i][1]; return r; };
  G.tip = function (n) { return n >= 156 ? G.hw(Y[n] + 0.1) : G.tipY(Y[n] + 0.1); };
  var T2 = [[78.9, -32.75], [136.7, -30.5], [203.2, -28.25], [261.0, -26.0], [327.5, -23.75], [385.4, -21.5], [476.8, -19.25], [555.7, -17.0], [619.5, -14.75]];
  G.T2 = T2;
  G.w2x = function (y) { var r = -35; for (var i = 0; i < T2.length; i++) if (y >= T2[i][0] - 0.05) r = T2[i][1]; return r; };
  var T3 = [[36.9, -32.75], [98.2, -30.5], [162.9, -28.25], [222.5, -26.0], [289.0, -23.75], [346.8, -21.5], [413.9, -19.25], [501.8, -17.0], [574.9, -14.75]];
  G.T3 = T3;
  /* ---------- core ---------- */
  G.CORE = 11.5;
  G.hw = function (y) {                                 // half width of the core / upper core / spire / pinnacle at height y
    if (y < 595) return 11.5; if (y < 619.5) return 9.5; if (y < 640.9) return 7.5;
    if (y < 700) return 6 - 1.8 * (y - 640.9) / 59.1; if (y < 750) return 4.2 - 2.0 * (y - 700) / 50; return 1.05 - 0.45 * XS.clamp((y - 750) / 78, 0, 1);
  };
  G.cw = function (y) { return y < 146.4 ? 1.3 : y < 261 ? 1.0 : y < 385.4 ? 0.8 : y < 501.8 ? 0.65 : 0.5; };   // core wall thickness
  G.SH = { stA: [-10.2, -7.6], svc: [-7.6, -4.8], obs: [-4.8, -2.0], shu: [-2.0, 0.8], loc: [0.8, 3.6], loc2: [3.6, 6.4], riser: [6.4, 8.2], stB: [8.2, 10.2] };
  G.WALLS = [16, 25, 34, 43];                           // W1 cross walls (9 m module)
  G.bays = function (n) { var tip = G.tip(n), xs = [11.5], out = [], i; for (i = 0; i < 4; i++) if (G.WALLS[i] < tip - 1) xs.push(G.WALLS[i]); xs.push(tip); for (i = 0; i < xs.length - 1; i++) out.push([xs[i] + (i ? 0.3 : 0), xs[i + 1] - (i < xs.length - 2 ? 0.3 : 0.35)]); return out; };
  /* which cross walls have a doorway on floor n (public and plant floors are open; homes are separate units) */
  G.wallOpen = function (n, wx) { if (!G.isHome(n)) return true; if (G.type(n) === 'suite') return wx === 25 || wx === 43; if (n >= 104 && n <= 108) return true; return (wx === 16 && XS.hash(n, 7) > 0.6) || XS.hash(n * 3 + wx, 11) > 0.72; };
  G.unitDark = function (n, bx) { var b = Math.round(bx); return G.type(n) === 'res' && XS.hash(n * 13 + b, 21) < 0.17 && !(XS.hash((n - 1) * 13 + b, 21) < 0.17); };    // unlit second homes: ~1 in 6, never two stacked in one bay
  /* ---------- lift zoning: which shaft has a landing door on level n ---------- */
  G.served = function (sh, n) {
    if (sh === 'svc') return n <= 138 || (n >= 138 && n <= 160);
    if (sh === 'obs') return n === 0 || n === 123 || n === 124;
    if (sh === 'shu') return n === 0 || n === 43 || n === 76;
    if (sh === 'loc') return n <= 8 || n === 38 || n === 39 || (n >= 43 && n <= 72) || (n >= 76 && n <= 108) || (n >= 112 && n <= 123);
    if (sh === 'loc2') return n === 0 || (n >= 9 && n <= 37) || (n >= 43 && n <= 72) || (n >= 76 && n <= 108) || (n >= 123 && n <= 154);
    return false;
  };
  G.shaftTop = { svc: 523.5, obs: 468.5, shu: 292.2, loc: 456, loc2: 595 };

  /* ---------- core stairs: switchback flights inside the 2–2.6 m shafts at a walkable pitch (≤ ~42°).
     The floor landing is on the side that opens to a floor (stair A: left/W2 side; stair B: right, next to the W1 door).
     G.stairFlights(id, n) → [{x0,y0,x1,y1}] for storey n; G.stairRoute(id, n0, n1) → walker route; G.drawStair. ---------- */
  G.stairGeom = function (id) { var s = G.SH[id], a = s[0] + 0.18, b = s[1] - 0.18, land = 0.42; return { a: a, b: b, xa: a + land, xb: b - land, fs: id === 'stB' ? 1 : -1 }; };
  G.stairFlights = function (id, n) {
    var gm = G.stairGeom(id), y = Y[n], h = Y[n + 1] - y, run = gm.xb - gm.xa, nf = 2 * Math.max(1, Math.ceil(h / (2 * run * 0.88))), r = h / nf, out = [], k;
    for (k = 0; k < nf; k++) { var fromFloorSide = k % 2 === 0, xs = gm.fs > 0 ? (fromFloorSide ? gm.xb : gm.xa) : (fromFloorSide ? gm.xa : gm.xb), xe = xs === gm.xa ? gm.xb : gm.xa; out.push({ x0: xs, y0: y + k * r, x1: xe, y1: y + (k + 1) * r }); }
    return out;
  };
  G.stairRoute = function (id, n0, n1) {
    var p = [], n, k, gm = G.stairGeom(id), fx = gm.fs > 0 ? gm.b - 0.15 : gm.a + 0.15;
    if (n1 >= n0) { p.push([fx, Y[n0]]); for (n = n0; n < n1; n++) { var f = G.stairFlights(id, n); for (k = 0; k < f.length; k++) { p.push([f[k].x0, f[k].y0]); p.push([f[k].x1, f[k].y1]); } } p.push([fx, Y[n1]]); }
    else { var q = G.stairRoute(id, n1, n0); for (k = q.length - 1; k >= 0; k--) p.push(q[k]); }
    return p;
  };
  G.drawStair = function (g, id, n) {
    var gm = G.stairGeom(id), F = G.stairFlights(id, n), px = g.px, k, c = g.ctx;
    for (k = 0; k < F.length; k++) {
      var f = F[k], dir = f.x1 > f.x0 ? 1 : -1, far = k % 2 === 1, col = far ? '#a7afb4' : '#7f888f', th = 0.16;
      /* waist slab under the flight */
      g.poly([f.x0, f.y0 - th, f.x1, f.y1 - th, f.x1, f.y1, f.x0, f.y0], { fill: col, stroke: px > 8 ? XS.INK : undefined, lw: 'hair' });
      if (px > 10) {                                         // treads and risers
        var ns = Math.max(3, Math.round((f.y1 - f.y0) / 0.175)), dx = (f.x1 - f.x0) / ns, dy = (f.y1 - f.y0) / ns, i, pts = [f.x0, f.y0];
        for (i = 0; i < ns; i++) pts.push(f.x0 + dx * i, f.y0 + dy * (i + 1), f.x0 + dx * (i + 1), f.y0 + dy * (i + 1));
        pts.push(f.x1, f.y1 - th, f.x0, f.y0 - th); g.poly(pts, { fill: far ? '#b9c0c4' : '#9aa3a9', stroke: XS.INK, lw: 'hair' });
        if (px > 24) { c.beginPath(); for (i = 0; i < ns; i++) { var sx = f.x0 + dx * (i + 1); c.moveTo(sx - dx * 0.25, f.y0 + dy * (i + 1)); c.lineTo(sx, f.y0 + dy * (i + 1)); } g.paint({ stroke: '#e3c62f', lw: 'fine' }); }
      }
      if (px > 14 && !far) { g.line(f.x0, f.y0 + 0.9, f.x1, f.y1 + 0.9, { stroke: '#4a525a', lw: 'fine' }); if (px > 30) for (var j = 0; j <= 3; j++) { var u = j / 3; g.line(f.x0 + (f.x1 - f.x0) * u, f.y0 + (f.y1 - f.y0) * u, f.x0 + (f.x1 - f.x0) * u, f.y0 + (f.y1 - f.y0) * u + 0.9, { stroke: '#4a525a', lw: 'hair' }); } }
      /* landing at the head of the flight */
      var lx0 = dir > 0 ? f.x1 : gm.a, lx1 = dir > 0 ? gm.b : f.x1; g.rect(lx0, f.y1 - 0.14, lx1 - lx0, 0.14, { fill: '#8d969c', stroke: px > 8 ? XS.INK : undefined, lw: 'hair' });
    }
    var y = Y[n]; g.rect(gm.a, y - 0.14, gm.b - gm.a, 0.14, '#8d969c');
    if (px > 9) { var dxr = gm.fs > 0 ? gm.b + 0.02 : gm.a - 0.12; g.rect(dxr, y, 0.1, 2.1, { fill: '#a33a30', stroke: XS.INK, lw: 'hair' }); if (px > 20) g.rect(gm.fs > 0 ? gm.b - 0.42 : gm.a + 0.1, y + 2.25, 0.32, 0.14, '#2f9e5a'); if (px > 30) g.text(n === 0 ? 'G' : '' + n, gm.fs > 0 ? gm.b - 0.26 : gm.a + 0.26, y + 2.55, { size: 0.22, fill: '#2c333d', font: 'mono' }); }
  };
  /* ---------- palette (dossier 8.6) ---------- */
  var P = G.P = { ink: '#1b2238', conc: '#6f7780', concFar: '#aab0b3', steel: '#2b3140', glass: '#a9c3cf', glassHi: '#d9e8ee', glassSh: '#7d9aa9', fin: '#c9cfd3', spandrel: '#8d9aa3',
    louvre: '#5d6b6a', blade: '#3f4a4a', shaft: '#77828a', shaftDark: '#59636c', stair: '#b9c0c4', cold: '#2f6fb2', chs: '#8fd0e8', chr: '#4f9fc6', fire: '#c8372d', drain: '#3f8f5a', cond: '#b8c0c4', hv: '#e08a2c',
    lake: '#2f7f8c', lakeHi: '#58a6b0', jet: '#f4fbff', bmu: '#e9ecec', cradle: '#f0c419', orange: '#e8742a', gold: '#d6a94a', bronze: '#7a5c3a',
    strata: ['#d9c08a', '#c9a973', '#b89a78', '#a58a6c', '#8d7d6f'] };
  G.slabGap = { 43: [25.3, 40.9], 76: [20.3, 32.9] };          // sunk pool basins replace the slab here (z-sky)
  G.CHAP = { lobby: '#9a7b5c', hpub: '#a07f5e', hroom: '#a98a68', ares: '#c2a47e', suite: '#b6926c', res: '#f2e2c4', sky: '#f1d89a', office: '#d3e2ec', atmos: '#6e3f2c', deck: '#e2b453', lounge: '#a5809a', comms: '#c25b4e', upmech: '#8a9690' };
  G.STY = {
    lobby: { wall: '#8a7b6b', floor: '#cfc6b8' }, hpub: { wall: '#93846f', floor: '#cfc6b8' }, hroom: { wall: '#9b8c7c', floor: '#5a4638' }, ares: { wall: '#b3a594', floor: '#6a5444' },
    suite: { wall: '#a39382', floor: '#5a4638' }, res: { wall: '#efe6d6', floor: '#c9a877' }, mech: { wall: '#aab0b3', floor: '#8fa39a' }, sky: { wall: '#e2dccd', floor: '#d9d2c4' },
    office: { wall: '#eef1f2', floor: '#7c8794' }, atmos: { wall: '#4a2f24', floor: '#e7dfcf' }, deck: { wall: '#4d5261', floor: '#3b3f47' }, lounge: { wall: '#5d4b55', floor: '#d9d2c4' },
    comms: { wall: '#c2c8cc', floor: '#8a9096' }, upmech: { wall: '#b3b8ba', floor: '#7d8a88' }
  };
  /* ---------- small shared helpers ---------- */
  G.box = function (g, x0, y0, x1, y1, st) { g.rect(x0, y0, x1 - x0, y1 - y0, st); };
  G.sway = function (y, t, S) { var A = 0.1 + 0.5 * (S.state.wind || 0); return y <= 0 ? 0 : A * (y / 828) * (y / 828) * Math.sin(XS.TAU * t / 11); };
  G.night = function (S) { return S.state.night; };
  /* trapezoid lift kinematics: distance travelled after time u on a leg of length D (v max, a accel); legTime gives the duration */
  G.legTime = function (D, v, a) { return D >= v * v / a ? D / v + v / a : 2 * Math.sqrt(D / a); };
  G.legPos = function (D, v, a, u) { var T = G.legTime(D, v, a); if (u <= 0) return 0; if (u >= T) return D; if (D >= v * v / a) { var ta = v / a; if (u < ta) return 0.5 * a * u * u; if (u > T - ta) return D - 0.5 * a * (T - u) * (T - u); return 0.5 * a * ta * ta + v * (u - ta); } var h = T / 2; return u < h ? 0.5 * a * u * u : D - 0.5 * a * (T - u) * (T - u); };
  /* a cyclic lift timetable: stops = [y,…] visited in order then back to stops[0]. → fn(t) = {y, door 0..1, v, leg} */
  G.timetable = function (stops, v, a, dwell, offset) {
    var legs = [], T = 0, i, n = stops.length;
    for (i = 0; i < n; i++) { var y0 = stops[i], y1 = stops[(i + 1) % n], D = Math.abs(y1 - y0), lt = G.legTime(D, v, a); legs.push({ y0: y0, y1: y1, D: D, t0: T, lt: lt }); T += dwell + lt; }
    var out = { y: 0, door: 0, v: 0, leg: 0 };
    var fn = function (t) {
      var u = ((t + (offset || 0)) % T + T) % T, L = legs[0], k;
      for (k = 0; k < n; k++) if (u >= legs[k].t0) L = legs[k];
      var w = u - L.t0; out.leg = legs.indexOf(L);
      if (w < dwell) { out.y = L.y0; out.v = 0; out.door = XS.clamp(Math.min(w, dwell - w) / 2.5, 0, 1); }
      else { var s = G.legPos(L.D, v, a, w - dwell), s2 = G.legPos(L.D, v, a, w - dwell + 0.05); out.y = L.y0 + (L.y1 > L.y0 ? s : -s); out.v = (s2 - s) / 0.05 * (L.y1 > L.y0 ? 1 : -1); out.door = 0; }
      return out;
    };
    fn.period = T; return fn;
  };
  G.px = function (g, a, b) { return XS.clamp((g.px - a) / (b - a), 0, 1); };
})();

XS.registerScene({
  id: 'burj',
  title: 'Burj Khalifa',
  subtitle: 'Dubai, 828 m: a slice through the core and one wing on a winter afternoon',
  bounds: { x0: -600, y0: -75, x1: 860, y1: 885 },
  nameSet: 'gulf', maxPx: 150,
  home: { x: 130, y: 395, w: 1000, h: 920 },             // whole tower, pile toes to pinnacle (the automatic crop cut the spire off)
  parts: ['ctx-city.js', 'ctx-fountain.js', 'ctx-plan.js', 'z-base.js', 'ctx-podium.js', 'z-homes.js', 'z-plant.js', 'z-sky.js', 'z-upcore.js', 'mech-lifts.js', 'mech-bmu.js', 'mech-extra.js', 'actions.js', 'stories.js', 'stories2.js', 'z-spire.js', 'labels.js', 'z-life.js'],

  background: function (g, view, t, S) {
    var st = S.state, n = st.night, d = st.dust, mix = XS.col.mix, i;
    var day = ['#e6cfa8', '#efd9b8', '#bcd6e0', '#7fb3d1', '#5a98c2'], dusk = ['#f2b47c', '#ea9a80', '#c9839f', '#7d6fae', '#4b5c9c'], ngt = ['#5a3b3a', '#3a3350', '#232a52', '#1b2142', '#141a33'];
    /* 5 key colours as stops of one smooth vertical gradient (round 4: the 40 flat bands showed steps at tour zooms) */
    var ky = [20, 190, 390, 640, 830], key = XS.sc_burj.BGK || (XS.sc_burj.BGK = []), c = g.ctx;
    for (i = 0; i < 5; i++) { key[i] = n < 0.5 ? mix(day[i], dusk[i], n * 2) : mix(dusk[i], ngt[i], n * 2 - 1); if (d > 0) key[i] = mix(key[i], '#c9a56a', d * 0.75); }
    var gr = c.createLinearGradient(0, -80, 0, 900); for (i = 0; i < 5; i++) gr.addColorStop((ky[i] + 80) / 980, key[i]);
    gr.addColorStop(0, key[0]); gr.addColorStop(1, key[4]);
    c.fillStyle = gr; c.fillRect(view.x0, view.y0, view.x1 - view.x0, view.y1 - view.y0);
    if (n > 0.6) { g.alpha((n - 0.6) * 2.5 * (1 - d)); XS.kit.stars(g, view, { n: 120, cell: 400 }); g.alpha(1); }
    var sy = 140 - n * 175; if (sy > -20) g.circle(-400, sy, 12, { fill: mix('#fff3cf', '#ff9a4a', Math.min(1, n * 2)), alpha: 1 - d * 0.5 });
    /* skyline beyond: 14 pale towers, two tones, never taller than 45 % of the tower */
    var SK = XS.sc_burj.SKY, hz = n < 0.5 ? mix('#dccfb0', '#c29a8e', n * 2) : mix('#b98f86', '#2a2c4c', n * 2 - 1); if (d > 0) hz = mix(hz, '#c9a56a', d);
    var fsh = S.actionRunning('fountain') ? XS.clamp(S.actionTime('fountain') / 4, 0, 1) * XS.clamp((150 - S.actionTime('fountain')) / 4, 0, 1) : 0, hz0 = hz;   // during the show the towers behind the lake drop to ~30 % contrast so white water reads
    for (i = 0; i < SK.length; i++) { var s = SK[i]; if (s[0] + s[1] < view.x0 || s[0] > view.x1) continue; hz = s[0] < -60 && fsh > 0 ? mix(hz0, key[1], 0.7 * fsh) : hz0; g.rect(s[0], 0, s[1], s[2], hz); g.rect(s[0] + s[1] * 0.62, 0, s[1] * 0.38, s[2], XS.col.shade(hz, -0.04)); if (s[3]) g.poly([s[0] + s[1] * 0.2, s[2], s[0] + s[1] * 0.5, s[2] + s[3], s[0] + s[1] * 0.8, s[2]], hz); }
  },

  tour: [
    { x: 120, y: 400, w: 1300, h: 960, title: 'The tallest thing we have built', text: '828 m of concrete, steel and glass: a slice through one wing and the core of the Burj Khalifa, from pile toes to pinnacle.' },
    { x: 8, y: -30, w: 150, title: 'Feet in soft rock', text: 'A 3.7 m raft on 192 piles, each 43 m long, spreads the load into weak sandstone soaked with salty groundwater.' },
    { x: 25, y: 8, w: 110, title: 'Three front doors', text: 'Hotel lobby, restaurants and the visitors\' gallery share the base; lorries, laundry and security work out of sight below.' },
    { x: 15, y: 155, w: 75, title: 'A floor of machines', text: 'Every thirty floors or so: tanks, pumps, air handlers, transformers, a refuge floor, and walls that lash the wing to the core.' },
    { x: 20, y: 225, w: 90, title: 'Nine hundred homes', text: 'Apartments stack between the structure\'s cross walls. Zoom in: no two lives are the same.' },
    { x: 0, y: 277, w: 60, title: 'Change here', text: 'Sky lobbies at 43, 76 and 123 work like railway junctions between express and local lifts.' },
    { x: 27, y: 378, w: 55, title: 'The endless wash', text: 'Cradles hang from machines that run on rails hidden in the façade\'s trim. One wash takes months; then it starts again.' },
    { x: 8, y: 450, w: 60, title: 'Lunch at 442 m, a view at 452 m', text: 'A restaurant, a sky lobby and the famous deck, one above the other, with a terrace on the setback.' },
    { x: 0, y: 566, w: 45, title: 'Rooms where the lifts ran out', text: 'Above level 130 most lift shafts have ended, so the middle of the core fills with boardrooms, the SKY lounge at 555 m and The Lounge\'s bar and spiral stair.' },
    { x: 0, y: 600, w: 90, title: 'Where concrete gives way to steel', text: 'The top suites, the broadcast floors, and the platform from which the pinnacle was pushed skyward.' },
    { x: 0, y: 720, w: 120, title: 'The spire', text: 'Hollow steel around a 2.1 m pipe, flashing 40 times a minute and swaying, gently, to an 11-second beat.' },
    { x: -190, y: 50, w: 300, t: 388, title: 'Water music', text: 'Back at the bottom: 275 m of fountain that can throw water 152 m up, level with the 41st floor. Every few minutes it plays a short taster; press Fountain show for the full two and a half minutes.' }
  ],

  build: function (S) {
    var G = XS.sc_burj, K = XS.kit, M = XS.mat, P = G.P, Y = G.Y, INK = XS.INK, box = G.box, hash = XS.hash;
    S.G = G;
    S.state = { night: 0, dust: 0, fog: 0, wind: 0, lit: 0, cleaned: 0, tank: [0.6, 0.5, 0.7, 0.45, 0.65, 0.55], pumpOn: [0, 0, 0, 0, 0, 0], cond: 0.3 };
    G.SKY = [[-430, 26, 150, 12], [-392, 30, 232, 0], [-352, 22, 128, 20], [-306, 34, 300, 16], [-262, 24, 172, 0], [-214, 30, 122, 0], [-150, 26, 206, 26], [-104, 20, 138, 0], [128, 30, 160, 0], [236, 34, 356, 12], [318, 26, 216, 0], [432, 30, 262, 22], [604, 28, 150, 0], [704, 34, 306, 14]];

    /* =========================== GROUND AND GEOLOGY (back, lowest) =========================== */
    var ST = [[0, -4], [-4, -28], [-28, -36], [-36, -62], [-62, -92]];      // last stratum runs past the bounds so wide views never show sky under it
    [-2000, -1740, -1480, -1220, -960, -700, -440, -180, 80, 340, 600, 860, 1120, 1380, 1640, 1900].forEach(function (x0, j) { var k = j - 6;   // round 4: out to ±2000 m so wide views never see under the grade
      S.back({ z: -80, name: 'strata' + k, bbox: [x0 - 0.5, -92, x0 + 260.5, 0.5] }, function (g) {
        var i, c = g.ctx, x, y, r = XS.rand(40 + k), xl = -70.8, yl = G.LAKEBED - 0.4;
        /* the Burj Lake is dug into the strata: no earth over the water box (x -420…-70.8, above the bed slab) */
        g.push(); if (x0 < xl) g.clip(function (c) { var xe = Math.min(x0 + 260, xl); c.moveTo(x0 - 0.5, -93); c.lineTo(x0 + 260.5, -93); c.lineTo(x0 + 260.5, 0.6); if (x0 + 260 > xl) { c.lineTo(-70, 0.6); c.lineTo(-70, G.CON + 0.6); c.lineTo(xl, G.CON + 0.6); } c.lineTo(xe, yl); c.lineTo(Math.max(x0, -420), yl); if (x0 < -420) { c.lineTo(-420, 0.6); c.lineTo(x0 - 0.5, 0.6); } else c.lineTo(x0 - 0.5, yl); c.closePath(); });
        for (i = 0; i < 5; i++) g.rect(x0 - 0.5, ST[i][1], 261, ST[i][0] - ST[i][1], P.strata[i]);      // 0.5 m overdraw: no chunk seams
        for (i = 0; i < 4; i++) g.line(x0, ST[i][1], x0 + 260, ST[i][1], { stroke: XS.col.shade(P.strata[i + 1], -0.25), lw: 'fine' });
        if (g.px > 1.6) {
          c.beginPath(); for (i = 0; i < 260; i++) { x = x0 + r() * 260; y = -4 - r() * 24; c.moveTo(x, y); c.lineTo(x + 1.5 + r() * 3, y); } g.paint({ stroke: '#a88c5a', lw: 'hair' });
          c.beginPath(); for (i = 0; i < 150; i++) { x = x0 + r() * 260; y = -62 - r() * 13; c.moveTo(x, y); c.lineTo(x + 6 + r() * 6, y); } g.paint({ stroke: '#75675b', lw: 'hair' });
          for (i = 0; i < 170; i++) { x = x0 + r() * 260; y = -37 - r() * 24; g.ellipse(x, y, 0.5 + r() * 0.9, 0.3 + r() * 0.4, { fill: i % 3 ? '#b59a7a' : '#93795c' }); }
          for (i = 0; i < 80; i++) { x = x0 + r() * 260; y = -29 - r() * 6; g.poly([x, y, x + 0.2, y + 0.3, x + 0.4, y], '#d8c8b0'); }
        }
        if (g.px > 5) { var pts = []; for (i = 0; i < 500; i++) pts.push(x0 + r() * 260, -0.3 - r() * 3.6); g.dots(pts, 0.05, '#b09658'); }
        g.line(x0, -2.5, x0 + 260, -2.5, { stroke: P.cold, lw: 'fine', dash: [6, 4], alpha: 0.8 });       // groundwater table
        g.pop();
      });
    });
    S.back({ z: -79, name: 'fossil+gw mark', bbox: [-100, -30, 130, 0], minPx: 14 }, function (g) {
      g.poly([118, -2.5, 118.5, -1.8, 119, -2.5], { fill: P.cold }); g.text('▽ groundwater, salty', 119.4, -2.2, { size: 0.5, fill: P.cold, align: 'left' });
      g.arc(-92, -17, 0.5, 0, 4.4, { stroke: '#8a6f45', lw: 'fine' }); g.arc(-92, -17, 0.28, 0.5, 5, { stroke: '#8a6f45', lw: 'hair' });       // a fossil shell in the calcarenite
    });

    /* =========================== PILES (far row in back, cut row in front) and RAFT =========================== */
    var pilesX = []; for (var px0 = -38; px0 <= 56.1; px0 += 4.5) pilesX.push(px0);
    var podPiles = []; for (px0 = -106; px0 <= 110; px0 += 9) if (px0 < -44 || px0 > 60) podPiles.push(px0);
    S.back({ z: -70, name: 'piles far', bbox: [-112, -59, 114, -11] }, function (g) {
      pilesX.forEach(function (x) { g.rect(x + 1.45, G.PILE + 1.5, 1.5, G.RAFT - G.PILE - 1.5, { fill: '#b8b3a4', stroke: '#8f8a7d', lw: 'hair' }); });
      podPiles.forEach(function (x) { g.rect(x + 2.2, -40, 0.9, 27.6, { fill: '#bdb6a2', stroke: '#8f8a7d', lw: 'hair' }); });
    });
    S.front({ z: -5, name: 'piles cut', bbox: [-112, -59, 114, -11] }, function (g) {
      pilesX.forEach(function (x, i) {
        g.rrect(x - 0.75, G.PILE, 1.5, G.RAFT - G.PILE + 0.3, 0.6, { cut: 'concrete', lw: 'obj' });
        if (g.px > 7) { g.line(x - 0.5, G.PILE + 0.8, x - 0.5, G.RAFT, { stroke: '#3c424c', lw: 'hair' }); g.line(x + 0.5, G.PILE + 0.8, x + 0.5, G.RAFT, { stroke: '#3c424c', lw: 'hair' }); }
        if (g.px > 22 && i === 13) { g.rect(x - 0.45, -24, 0.9, 0.5, { fill: '#e9e2c8', stroke: INK, lw: 'hair' }); g.text('P-096', x, -23.75, { size: 0.26, fill: INK }); g.line(x + 0.2, G.PILE + 1, x + 0.2, G.RAFT, { stroke: P.hv, lw: 'hair' }); }
      });
      podPiles.forEach(function (x) { g.rrect(x - 0.45, -41, 0.9, 28.8, 0.4, { cut: 'concrete', lw: 'fine' }); });
    });
    S.front({ z: -4, name: 'raft', bbox: [-41, -15.6, 57, -11.3] }, function (g) {
      g.rect(-40, G.RAFT - 0.12, 96, 0.12, '#d9d4c4'); g.line(-40, G.RAFT - 0.14, 56, G.RAFT - 0.14, { stroke: '#11141c', lw: 'obj' });
      g.line(-40.3, G.RAFT - 0.3, 56.3, G.RAFT - 0.3, { stroke: P.fire, lw: 'fine', dash: [5, 3] });                // cathodic protection mesh
      g.rect(-40, G.RAFT, 96, 3.7, { cut: 'concrete' });
      g.line(-11.5, G.RAFT, -11.5, G.B2, { stroke: '#3c424c', lw: 'hair', dash: [3, 3] }); g.line(11.5, G.RAFT, 11.5, G.B2, { stroke: '#3c424c', lw: 'hair', dash: [3, 3] });
      if (g.px > 12) { var a = [], x; for (x = -39.6; x < 56; x += 0.3) a.push(x, G.RAFT + 0.25, x, G.RAFT + 0.5, x, G.B2 - 0.25, x, G.B2 - 0.5); g.dots(a, 0.035, '#262b36'); }
      /* pile heads: each pile's cage runs 1.5 m up into the raft; strain-gauge cable from pile P-096 up to a logger in B2 */
      if (g.px > 7) { var c = g.ctx; c.beginPath(); pilesX.forEach(function (x) { for (var k = -2; k <= 2; k++) { c.moveTo(x + k * 0.25, G.RAFT); c.lineTo(x + k * 0.25, G.RAFT + 1.5); } c.moveTo(x - 0.55, G.RAFT + 1.5); c.lineTo(x + 0.55, G.RAFT + 1.5); }); g.paint({ stroke: '#262b36', lw: 'hair' }); }
      if (g.px > 5) { var xp = pilesX[13] + 0.2; g.line(xp, G.RAFT, xp, G.B2 + 0.4, { stroke: P.hv, lw: 'fine' }); g.rect(xp - 0.1, G.B2 + 0.3, 0.5, 0.45, { fill: '#e3c62f', stroke: INK, lw: 'hair' }); }
      if (g.px > 18) { g.text('waterproofing membrane + blinding', -30, G.RAFT - 0.45, { size: 0.28, fill: '#3c424c', align: 'left' }); g.text('strain gauges · logger', pilesX[13] + 0.8, G.B2 + 0.55, { size: 0.24, fill: '#8a4a10', align: 'left', halo: true }); }
    });

    /* =========================== LAKE BED, PROMENADE, ROAD, PODIUM SHELL =========================== */
    S.back({ z: -60, name: 'lake basin', bbox: [-441, -8.5, -34, 0.5] }, function (g) {
      box(g, -440, G.LAKEBED - 0.4, -70, G.LAKEBED, { fill: '#8c9aa0', stroke: INK, lw: 'fine' });
      /* nozzle vaults: concrete troughs sunk under each fountain ring, holding the manifold, valves and lamp boxes */
      (G.RINGS || []).forEach(function (r) {
        var a = r[0] - r[1] / 2 - 1.2, b = r[0] + r[1] / 2 + 1.2;
        box(g, a, -8.15, b, G.LAKEBED - 0.4, { fill: '#6f7a80', stroke: INK, lw: 'fine' }); box(g, a + 0.3, -7.9, b - 0.3, G.LAKEBED - 0.4, '#3f4a52');
        if (g.px > 6) { g.line(a + 0.5, -7.65, b - 0.5, -7.65, { stroke: '#8fa4ad', lwWorld: 0.22, minLw: 0.8 }); for (var x = a + 1.2; x < b - 0.8; x += 2) { g.rect(x - 0.1, -7.65, 0.2, 0.25, '#c8372d'); g.rect(x + 0.4, -7.85, 0.35, 0.2, '#e0c060'); } }
      });
      box(g, -440, -5.0, -420, 0.0, '#d8ccb0'); box(g, -440, -5.3, -420, -5.0, { fill: '#cbbf9f', stroke: INK, lw: 'fine' });  // far shore
    });
    S.back({ z: -58, name: 'right ground', bbox: [112, -5, 861, 1] }, function (g) {
      box(g, 112, -0.9, 860, -0.3, { fill: '#55595f' }); g.line(112, -0.3, 860, -0.3, { stroke: INK, lw: 'obj' });
      if (g.px > 3) for (var x = 114; x < 560; x += 6) g.rect(x, -0.62, 3, 0.1, '#d9d4c4');
    });

    /* basement box: rooms (back). B2 parking -110…112, B1 -70…112, Concourse -35…52, service level 52…112 */
    S.back({ z: -40, name: 'basement shells', bbox: [-111, -11.5, 113, 0.1] }, function (g) {
      box(g, -110, G.B2, 112, G.B1 - 0.4, '#b9bcc0'); box(g, -110, G.B2, 112, G.B2 + 0.06, '#9da1a6'); g.shade(-110, G.B1 - 0.9, 222, 0.5, 0.2);
      box(g, -70, G.B1, 112, G.CON - 0.4, '#c5c2b8'); g.shade(-70, G.CON - 0.8, 182, 0.4, 0.18);
      box(g, -40, G.B2, -14, G.B1 - 0.4, '#c4cdc8'); box(g, 14, G.B2, 40, G.B1 - 0.4, '#c4cbd0');                     // water rooms
      box(g, -56, G.B1, -14, G.CON - 0.4, '#3d4656'); box(g, 14, G.B1, 56, G.CON - 0.4, '#d8d9d2'); box(g, 60, G.B1, 112, G.CON - 0.4, '#b3b1a8');   // control, laundry, dock
      box(g, -35, G.CON, 52, -0.4, '#5b4a3a'); box(g, -35, G.CON, 52, G.CON + 0.08, '#d8cfc0'); g.shade(-35, -0.9, 87, 0.5, 0.25);
      box(g, -35, G.CON, -11.5, -0.4, '#cfc8ba'); box(g, 52, G.CON, 112, -0.7, '#a9a79d'); g.shade(52, -1.2, 60, 0.5, 0.2);
      if (g.px > 2.5) { for (var x = -106; x < 112; x += 9) if (Math.abs(x) > 13 && (x < -41 || x > 41)) { g.rect(x - 0.3, G.B2, 0.6, 2.8, { fill: '#a6aaae', stroke: INK, lw: 'hair' }); if (x > -70) g.rect(x - 0.3, G.B1, 0.6, 2.8, { fill: '#b0aea5', stroke: INK, lw: 'hair' }); } }
    });
    /* basement cut structure (front) */
    S.front({ z: -3, name: 'basement cut L', bbox: [-111, -12.6, -11, 0.2] }, function (g) {
      K.wall(g, -110.8, -12.4, 0.8, 4.2, 'concrete'); K.wall(g, -110, -12.4, 70, 1.0, 'concrete');                 // perimeter wall, slab on grade
      K.wall(g, -110, G.B1 - 0.4, 98.5, 0.4, 'concrete');                                                          // B1 slab / lake-bed slab
      K.wall(g, -70.8, G.B1, 0.8, 3.7, 'concrete');                                                                // lake retaining wall
      K.wall(g, -70, G.CON - 0.4, 58.5, 0.4, 'concrete');                                                          // concourse / promenade slab
      K.wall(g, -35, -0.4, 23.5, 0.4, 'concrete');                                                                 // ground slab over the corporate lobby
      if (g.px > 3) { g.line(-110, G.B1 - 0.02, -70.8, G.B1 - 0.02, { stroke: '#11141c', lw: 'fine' }); }
    });
    S.front({ z: -3, name: 'basement cut R', bbox: [11, -12.6, 113.2, 0.2] }, function (g) {
      K.wall(g, 56, -12.4, 56, 1.0, 'concrete'); K.wall(g, 112, -12.4, 0.8, 12.1, 'concrete');
      K.wall(g, 11.5, G.B1 - 0.4, 100.5, 0.4, 'concrete'); K.wall(g, 11.5, G.CON - 0.4, 100.5, 0.4, 'concrete');
      K.wall(g, 11.5, -0.4, 58.5, 0.4, 'concrete'); K.wall(g, 70, -0.7, 42, 0.4, 'concrete');                       // ground slab; lay-by + road deck
      [16, 25, 34, 43, 52].forEach(function (x) { K.wall(g, x - 0.3, G.B2, 0.6, 0.5, 'concrete'); K.wall(g, x - 0.3, G.B1 - 1.1, 0.6, 0.7, 'concrete'); K.wall(g, x - 0.3, G.CON - 1.0, 0.6, 0.6, 'concrete'); K.wall(g, x - 0.3, -1.0, 0.6, 0.6, 'concrete'); });
      K.wall(g, 52 - 0.3, G.B1, 0.6, 0.5, 'concrete');
    });
    /* core walls below ground + pits */
    S.front({ z: -2, name: 'core cut base', bbox: [-12, -11.5, 12, 0.1] }, function (g) {
      K.wall(g, -11.5, G.B2, 1.3, 11.4, 'concrete');
      [[G.B2 + 2.3, G.B1 - 0.4], [G.B1 + 2.3, G.CON - 0.4], [G.CON + 2.4, 0]].forEach(function (s) { K.wall(g, 10.2, s[0], 1.3, s[1] - s[0], 'concrete'); });
      K.wall(g, 10.2, G.B2 - 0.01, 1.3, 0.02, 'concrete');
    });

    /* =========================== CORE SHAFTS (back), in 10-floor segments =========================== */
    function coreBack(g, n0, n1) {
      var ya = n0 === 0 ? G.B2 : Y[n0], yb = Math.min(Y[n1], 595), SH = G.SH, px = g.px, k, n, x, sh;
      g.rect(-11.5, ya, 23, yb - ya, P.shaft);
      box(g, SH.stA[0], ya, SH.stA[1], yb, P.stair); box(g, SH.stB[0], ya, SH.stB[1], yb, P.stair); box(g, SH.riser[0], ya, SH.riser[1], yb, '#8b949a');
      ['svc', 'obs', 'shu', 'loc', 'loc2'].forEach(function (id) {
        var top = G.shaftTop[id], bot = id === 'svc' ? G.B1 - 1.6 : id === 'obs' ? G.CON - 1.6 : (id === 'loc') ? G.CON - 1.6 : -1.6;
        if (bot < yb && top > ya) box(g, SH[id][0], Math.max(ya, bot), SH[id][1], Math.min(yb, top), P.shaftDark);
        if (top < yb) box(g, SH[id][0], Math.max(ya, top), SH[id][1], yb, '#c3c8cb');            // core rooms above the shaft's head
        if (id === 'svc' && yb > 523.5) box(g, SH.svc[0], Math.max(ya, 523.5), SH.svc[1], yb, P.shaftDark);      // the upper service lift carries on in the same shaft
      });
      if (px > 1.2) for (k in SH) { x = SH[k][0]; g.line(x, ya, x, yb, { stroke: INK, lw: px > 6 ? 'fine' : 'hair', alpha: 0.7 }); }
      g.line(SH.stB[1], ya, SH.stB[1], yb, { stroke: INK, lw: 'hair', alpha: 0.7 });
      if (px > 3.2) {
        for (n = n0; n < n1 && n < 156; n++) {
          var y = Y[n], y1 = Y[n + 1], m = (y + y1) / 2;
          // stairs: switchback flights at a walkable pitch (G.stairFlights), treads, stringer, handrail, landings
          ['stA', 'stB'].forEach(function (id) { G.drawStair(g, id, n); });
          // landing doors only where the shaft is served: that is how the zones read
          if (px > 4.5) ['svc', 'obs', 'shu', 'loc', 'loc2'].forEach(function (id) {
            var a = SH[id][0], w = SH[id][1] - a; if (y > G.shaftTop[id] && !(id === 'svc' && n <= 160)) { if (px > 7) g.line(a, y, a + w, y, { stroke: '#8d969c', lw: 'fine' }); return; }
            if (G.served(id, n)) { g.rect(a + w / 2 - 0.6, y, 1.2, 2.15, { fill: '#cfd5d8', stroke: INK, lw: 'hair' }); if (px > 10) g.line(a + w / 2, y, a + w / 2, y + 2.15, { stroke: INK, lw: 'hair' }); if (px > 22) g.text(n === 0 ? 'G' : '' + n, a + w / 2, y + 2.45, { size: 0.32, fill: '#f1e9c9' }); }
            if (px > 9) { g.line(a + 0.12, y + 1.5, a + 0.3, y + 1.5, { stroke: '#343b45', lw: 'fine' }); g.line(a + w - 0.3, y + 1.5, a + w - 0.12, y + 1.5, { stroke: '#343b45', lw: 'fine' }); }
          });
          if (px > 9) { g.line(SH.riser[0], y, SH.riser[1], y, { stroke: '#5c656c', lw: 'fine' }); }
        }
      }
      // riser pipes: cold up, down-feed, chilled supply/return, fire, drain, condensate, HV ladder
      if (px > 2.4) { var rp = [[6.6, P.cold], [6.82, '#6ea6dc'], [7.05, P.chs], [7.27, P.chr], [7.5, P.fire], [7.72, P.drain], [7.9, P.cond], [8.08, P.hv]]; for (k = 0; k < rp.length; k++) g.line(rp[k][0], ya, rp[k][0], yb, { stroke: rp[k][1], lwWorld: 0.11, minLw: 0.5 }); }
      if (px > 8) for (k = 0; k < 5; k++) { sh = ['svc', 'obs', 'shu', 'loc', 'loc2'][k]; if (ya < G.shaftTop[sh]) { g.line(G.SH[sh][0] + 0.22, ya, G.SH[sh][0] + 0.22, Math.min(yb, G.shaftTop[sh]), { stroke: '#3a424c', lw: 'hair' }); g.line(G.SH[sh][1] - 0.62, ya, G.SH[sh][1] - 0.62, Math.min(yb, G.shaftTop[sh]), { stroke: '#3a424c', lw: 'hair' }); } }
    }
    /* hoistway fit-out (round 3): what you see on the back wall of each lift shaft — car T-rails on brackets every
       2.5 m, counterweight rails, a shadow tone, shaft lights, shaft stencils, the pit buffers. Static, so it is free. */
    G.shaftBot = function (id) { return id === 'svc' ? G.B1 - 1.6 : (id === 'obs' || id === 'loc') ? G.CON - 1.6 : -1.6; };
    G.SHNAME = { svc: 'SVC · SERVICE / FIRE', obs: 'OBS 1+2 · DOUBLE-DECK', shu: 'SHUTTLE 43 / 76', loc: 'LOCAL A', loc2: 'LOCAL B' };
    function hoistway(g, ya, yb) {
      var px = g.px, c = g.ctx;
      ['svc', 'obs', 'shu', 'loc', 'loc2'].forEach(function (id) {
        var a = G.SH[id][0], b = G.SH[id][1], lo = Math.max(ya, G.shaftBot(id)), hi = Math.min(yb, G.shaftTop[id]);
        if (id === 'svc' && yb > 523.5) hi = yb;
        if (hi <= lo) return;
        lo = Math.max(lo, g.visY0(lo)); hi = Math.min(hi, g.visY1(hi)); if (hi <= lo) return;
        g.rect(b - 0.55, lo, 0.45, hi - lo, { fill: '#000', alpha: 0.12 });                       // the one shadow tone (right)
        g.rect(a + 0.1, lo, 0.18, hi - lo, { fill: '#fff', alpha: 0.06 });
        var r1 = a + 0.32, r2 = b - 0.72, cr = b - 0.22, y;
        [r1, r2].forEach(function (x) { g.rect(x - 0.05, lo, 0.1, hi - lo, '#9aa4ab'); g.line(x + 0.05, lo, x + 0.05, hi, { stroke: '#2a3038', lw: 'hair' }); });
        g.line(cr - 0.03, lo, cr - 0.03, hi, { stroke: '#2a3038', lw: 'fine' });
        c.beginPath();
        for (y = Math.ceil(lo / 2.5) * 2.5; y < hi; y += 2.5) { c.moveTo(a + 0.1, y); c.lineTo(r1 + 0.08, y); c.moveTo(r2 - 0.08, y); c.lineTo(b - 0.1, y); }
        g.paint({ stroke: '#c9b23a', lwWorld: 0.07, minLw: 0.6 });
        if (px > 30) { c.beginPath(); for (y = Math.ceil(lo / 2.5) * 2.5; y < hi; y += 2.5) { c.moveTo(r1, y - 0.12); c.lineTo(r1, y + 0.12); c.moveTo(r2, y - 0.12); c.lineTo(r2, y + 0.12); } g.paint({ stroke: '#1d2128', lwWorld: 0.05, minLw: 0.6 }); }
        for (y = Math.ceil((lo - 1.2) / 12.5) * 12.5 + 1.2; y < hi; y += 12.5) { g.rect(a + 0.55, y, 0.22, 0.12, '#fff1b8'); }        // shaft lights
        if (px > 34) for (y = Math.ceil((lo - 6) / 50) * 50 + 6; y < hi - 2; y += 50) g.text(G.SHNAME[id], (a + b) / 2 - 0.2, y, { size: 0.16, fill: '#e3c62f', font: 'mono', rot: Math.PI / 2, minPx: 5 });
        var bot = G.shaftBot(id);
        if (bot >= lo - 0.1 && bot < hi) {                                                          // pit: car buffers + counterweight buffer
          g.rect(a, bot, b - a, 0.12, '#3a424c');
          [a + 0.7, b - 1.0].forEach(function (x) { g.rect(x - 0.18, bot, 0.36, 0.9, { fill: '#c8372d', stroke: INK, lw: 'hair' }); g.rect(x - 0.08, bot + 0.9, 0.16, 0.35, { fill: '#9aa4ab', stroke: INK, lw: 'hair' }); });
          g.rect(cr - 0.18, bot, 0.32, 0.6, { fill: '#e3c62f', stroke: INK, lw: 'hair' });
          if (px > 30) g.text('PIT', a + 0.4, bot + 1.6, { size: 0.2, fill: '#e3c62f', font: 'mono', minPx: 5 });
        }
      });
    }
    for (var h0 = 0; h0 < 156; h0 += 8) (function (n0) { var n1 = Math.min(156, n0 + 8), ya = n0 === 0 ? G.B2 : Y[n0], yb = Math.min(Y[n1], 595); S.back({ z: -29, name: 'hoistway ' + n0, minPx: 14, bbox: [-8, ya - 0.1, 6.5, yb] }, function (g) { hoistway(g, ya, yb); }); })(h0);
    for (var c0 = 0; c0 < 156; c0 += 8) (function (n0) { var n1 = Math.min(156, n0 + 8); S.back({ z: -30, name: 'core ' + n0, bbox: [-11.6, n0 === 0 ? G.B2 : Y[n0], 11.6, Y[n1]] }, function (g) { coreBack(g, n0, n1); }); })(c0);

    /* shaft dividing walls: the cut runs through them, so they are poché (from px 4). Above L130 the obs/shu/loc
       heads are passed and that band becomes upper-core rooms (z-upcore.js), so its two inner walls stop there. */
    G.UPCORE = { n0: 130, x0: G.SH.obs[0], x1: G.SH.loc[1] };
    for (var cw0 = 0; cw0 < 156; cw0 += 8) (function (n0) {
      var n1 = Math.min(156, n0 + 8), ya = n0 === 0 ? G.CON : Y[n0], yb = Math.min(Y[n1], 595);
      S.front({ z: -1, name: 'shaft walls ' + n0, minPx: 4, bbox: [-8, ya, 8.4, yb] }, function (g) {
        [-7.6, -4.8, -2.0, 0.8, 3.6, 6.4, 8.2].forEach(function (x) {
          var top = (x === -2.0 || x === 0.8) ? Math.min(yb, Y[G.UPCORE.n0]) : yb; if (top <= ya) return;
          g.rect(x - 0.1, ya, 0.2, top - ya, { cut: 'concrete', lw: 'fine' });
        });
      });
    })(cw0);

    /* =========================== PER-FLOOR SHELLS =========================== */
    function floorBack(g, n) {
      var y = Y[n], y1 = Y[n + 1], tp = G.type(n), st = G.STY[tp], tip = G.tip(n), px = g.px, top = G.top(n), mech = tp === 'mech', i;
      /* far wing W2 in elevation (lake face). Foreshortened: 1.4 m mullion bays read 0.7 m */
      var wx = G.w2x(y + 0.1), wxa = G.w2x(y1 + 0.1), ww = -11.5 - wx;
      var far = px < 3.2;
      g.rect(wx, y, ww, y1 - y, mech ? P.louvre : far ? '#8fb0c2' : P.glass);
      if (far && !mech) { var gp = ((y * 0.0071) % 1 + 1) % 1, gx = wx + ww * gp; g.rect(gx, y, Math.min(ww * 0.22, -11.5 - gx), y1 - y, '#c9dde6'); }   // sun glint sliding across the far wing
      if (!mech) {
        g.rect(wx, y, 1.6, y1 - y, P.glassHi); g.rect(-11.5 - ww * 0.3, y, ww * 0.3, y1 - y, P.glassSh);
        if (px > 1.5) g.rect(wx, y - 0.3, ww, 0.9, P.spandrel);
        if (px > 7) { var c = g.ctx, x; c.beginPath(); for (x = wx + 0.7; x < -11.6; x += 0.7) { c.moveTo(x, y + 0.6); c.lineTo(x, y1 - 0.3); } g.paint({ stroke: P.fin, lw: 'hair' }); }
        if (px > 3 && hash(n, 3) > 0.45) g.rect(wx + 2 + hash(n, 4) * (ww - 6), y + 0.7, 2.1, y1 - y - 1.1, { fill: '#c3d6de', alpha: 0.7 });       // a blind half drawn
      } else if (px > 2) { var cc = g.ctx, yy; cc.beginPath(); for (yy = y + 0.3; yy < y1; yy += px > 8 ? 0.3 : 0.9) { cc.moveTo(wx, yy); cc.lineTo(-11.5, yy); } g.paint({ stroke: P.blade, lw: 'hair' }); }
      if (wxa > wx) { g.rect(wx, y1 - 0.25, wxa - wx, 0.25, '#e6e9ea'); if (px > 4) K.railing(g, wx + 0.1, y1, wxa, y1, { h: 1.1, color: '#cfe0e6', posts: 1.1 }); }   // W2 terrace above this floor
      g.line(wx, y, wx, y1, { stroke: INK, lw: 'fine' });
      if (n === 40 || n === 73 || n === 109) { g.line(wx - 0.35, y + 4.1, -11.5, y + 4.1, { stroke: '#eef2f3', lwWorld: 0.3, minLw: 0.7 }); g.line(wx - 0.35, y + 6.1, -11.5, y + 6.1, { stroke: '#eef2f3', lwWorld: 0.3, minLw: 0.7 }); }  // BMU track tubes
      /* W1 room shell (the cut wing) */
      g.rect(11.5, y, tip - 11.5, y1 - y, st.wall);
      if (px < 3.5 && !mech) {                                   // overview: bold altitude-chapter colour + a patchwork of lit and dim homes/offices
        var cc = G.CHAP[tp] || st.wall, bx; g.rect(11.5, y, tip - 11.5, y1 - y, cc);
        for (bx = 11.5; bx < tip - 0.5; bx += 4.5) { var hh = hash(n * 31 + bx, 9), w4 = Math.min(4.5, tip - bx); if (hh < 0.16) g.rect(bx, y, w4, y1 - y, '#ffe1a0'); else if (hh > 0.8) g.rect(bx, y, w4, y1 - y, XS.col.shade(cc, -0.18)); }
      }
      if (G.hasOutrigger(n)) {                                   // storey-deep outrigger wall just behind the cut plane
        g.rect(12.2, y, tip - 2.4 - 12.2, top - y, { fill: '#8e969b', stroke: INK, lw: px > 3 ? 'obj' : 'hair' });
        if (px > 2) { var bw = tip - 14.6, ox = [12.2 + bw * 0.27, 12.2 + bw * 0.7]; ox.forEach(function (x) { g.rect(x - 1.1, y, 2.2, 2.5, { fill: '#646c73', stroke: INK, lw: 'fine' }); if (px > 12) g.rect(x - 1.25, y, 2.5, 2.65, { stroke: '#4a525a', lw: 'obj' }); }); }
        if (px > 14) g.text('OUTRIGGER', (12.2 + tip - 2.4) / 2, top - 0.75, { size: 0.5, fill: '#5c646b', font: 'mono', spacing: 0.2 });
      }
      if (px > 2.2) { g.rect(11.5, y, tip - 11.5, 0.09, st.floor); g.shade(11.5, top - 0.32, tip - 11.5, 0.32, 0.16); }
      if (px > 2.2 && tp !== 'mech') {
        g.rect(tip - 0.5, y, 0.5, top - y, n >= 124 || tp === 'deck' ? '#cfe6f2' : P.glassHi);                                 // daylight at the nose glass
        if (n < 126) g.rect(tip - 2.1, y, 1.5, top - y, { fill: P.concFar, stroke: INK, lw: 'hair' });                           // nose column, beyond the cut
        else g.rect(tip - 0.95, y, 0.3, top - y, { fill: P.concFar, stroke: INK, lw: 'hair' });                                   // up here the wing is the nose: only a mullion
      }
      if (px > 3.5 && G.isHome(n)) {
        var bays = G.bays(n);
        for (i = 0; i < bays.length; i++) {
          var a = bays[i][0], b = bays[i][1], dark = G.unitDark(n, a);
          if (i === 0) { g.rect(a, y, 3.9, top - y, XS.col.shade(st.wall, -0.1)); continue; }                                 // floor lift lobby / linen room
          if (dark) g.shade(a, y, b - a, top - y, 0.3);
          else if (px > 5) g.lightPoly([a + 2.6, y + 0.09, a + 5.4, y + 0.09, a + 4.6, y + 0.02, a + 1.8, y + 0.02], 0.5);     // window light from the removed side
          if (px > 6 && i < bays.length - 1) K.door(g, a + 0.25, y + 0.09, 0.9, 2.1, { type: 'panel', color: tp === 'res' ? '#b08d60' : '#5b4636', knob: true });
        }
      }
    }
    function floorFront(g, n) {
      var y = Y[n], y1 = Y[n + 1], th = G.slab(n), top = G.top(n), tip = G.tip(n), tipB = n > 0 ? G.tip(n - 1) : 52, px = g.px, cw = G.cw(y), tp = G.type(n), mech = tp === 'mech', i, lo = px < 2.6;
      if (lo) {
        g.rect(-11.5, y, cw, y1 - y, '#4d545f'); g.rect(11.5 - cw, y, cw, y1 - y, '#4d545f');
        if (n > 0) g.rect(11.5, y - Math.max(th, 0.5 / px), Math.max(tip, tipB) - 11.5, Math.max(th, 0.5 / px), { fill: '#3f4651', alpha: px < 1 ? 0.55 : 0.85 });
        if (mech) g.rect(tip - 0.9, y, 0.9, y1 - y, P.blade);
        return;
      }
      K.wall(g, -11.5, y, cw, y1 - y, 'concrete');
      K.wall(g, 11.5 - cw, y + 2.25, cw, y1 - y - 2.25, 'concrete'); g.rect(11.5 - cw, y - 0.01, cw, 0.1, '#5b626b');
      if (n > 0) { var sx1 = Math.max(tip, tipB) - 0.1, gp = G.slabGap[n]; if (gp) { K.wall(g, 11.5, y - th, gp[0] - 11.5, th, 'concrete'); K.wall(g, gp[1], y - th, sx1 - gp[1], th, 'concrete'); } else K.wall(g, 11.5, y - th, sx1 - 11.5, th, 'concrete'); }
      var gpU = G.slabGap[n + 1]; for (i = 0; i < 4; i++) { var wx = G.WALLS[i], wt = (gpU && wx > gpU[0] && wx < gpU[1]) ? Y[n + 1] - 1.75 : top; if (wx > tip - 1) break; if (G.wallOpen(n, wx)) K.wall(g, wx - 0.3, y + 2.3, 0.6, wt - y - 2.3, 'concrete'); else K.wall(g, wx - 0.3, y, 0.6, wt - y, 'concrete'); }
      /* cladding at the nose: spandrel + double glazing, or louvres on plant floors */
      if (mech) { g.rect(tip - 0.45, y, 0.45, top - y, { fill: P.louvre, stroke: INK, lw: 'fine' }); if (px > 5) { var c = g.ctx, yy; c.beginPath(); for (yy = y + 0.25; yy < top; yy += 0.3) { c.moveTo(tip - 0.45, yy + 0.12); c.lineTo(tip, yy); } g.paint({ stroke: P.blade, lw: 'fine' }); } }
      else { g.rect(tip - 0.16, y + 0.05, 0.16, top - y - 0.05, { fill: '#cfe3ea', stroke: INK, lw: 'fine' }); if (px > 12) g.line(tip - 0.08, y + 0.05, tip - 0.08, top, { stroke: '#7d9aa9', lw: 'hair' }); }
      g.rect(tip - 0.3, y - th - 0.35, 0.42, th + 0.6, { fill: P.spandrel, stroke: INK, lw: 'fine' });
      if (px > 9) g.rect(tip + 0.12, y - th - 0.1, 0.2, 0.2, { fill: P.fin, stroke: INK, lw: 'hair' });                           // fin / LED strip carrier
      if (tipB > tip + 1) {                                         // a setback: terrace on the roof of the tier below
        g.rect(tip, y, tipB - tip - 0.3, 0.1, '#d9c9a8'); g.rrect(tipB - 0.7, y - th - 0.5, 0.75, th + 0.6, 0.3, { fill: P.fin, stroke: INK, lw: 'fine' });
        g.rect(tipB - 0.42, y + 0.1, 0.07, 1.1, { fill: '#cfe3ea', stroke: INK, lw: 'hair' });                                    // glass balustrade
        if (px > 10) for (i = 0; i < 3; i++) g.rect(tip + 1 + i * 1.2, y + 0.1, 0.25, 0.12, { fill: '#8d9aa3', stroke: INK, lw: 'hair' });   // davit sockets
      }
    }
    for (var n = 0; n < 156; n++) (function (n) {
      S.back({ z: -35, name: 'floorB' + n, bbox: [G.w2x(Y[n] + 0.1) - 0.5, Y[n] - 0.4, G.tip(n) + 0.1, Y[n + 1] + 1.3] }, function (g) { floorBack(g, n); });
      S.front({ z: 0, name: 'floorF' + n, bbox: [-11.6, Y[n] - 1, Math.max(G.tip(n), n ? G.tip(n - 1) : 52) + 0.5, Y[n + 1]] }, function (g) { floorFront(g, n); });
    })(n);
    /* bold silhouette lines for the far zooms */
    S.front({ z: 2, name: 'outline far', maxPx: 2.6, bbox: [-36, 0, 53, 600] }, function (g) {
      var pts = [[52, 0]], i; for (i = 0; i < G.T1.length; i++) { pts.push([pts[pts.length - 1][0], G.T1[i][0]]); pts.push([G.T1[i][1], G.T1[i][0]]); }
      g.polyline(pts, { stroke: INK, lw: 'obj' });
      G.WALLS.forEach(function (wx) { var yt = 0; for (i = 0; i < G.T1.length; i++) if (G.T1[i][1] < wx + 1) { yt = G.T1[i][0]; break; } g.line(wx, 0, wx, yt, { stroke: '#3f4651', lwWorld: 0.6, minLw: 0.6, alpha: 0.8 }); });
      pts = [[-35, 0]]; for (i = 0; i < G.T2.length; i++) { pts.push([pts[pts.length - 1][0], G.T2[i][0]]); pts.push([G.T2[i][1], G.T2[i][0]]); } g.polyline(pts, { stroke: INK, lw: 'fine' });
    });

    /* =========================== TOP: L156–163 (steel above ~600 m), SPIRE, PINNACLE =========================== */
    for (n = 156; n < 164; n++) (function (n) {
      var y = Y[n], y1 = Y[n + 1], hw = G.hw(y + 0.1), st = G.STY[G.type(n)];
      S.back({ z: -35, name: 'topB' + n, bbox: [-15.5, y - 0.5, 16.5, y1 + 0.2] }, function (g) {
        if (n < 160) { var wx = G.w2x(y + 0.1); g.rect(wx, y, -hw - wx, y1 - y, P.glass); g.rect(wx, y, 1.2, y1 - y, P.glassHi); g.rect(wx, y - 0.3, -hw - wx, 0.9, P.spandrel); g.line(wx, y, wx, y1, { stroke: INK, lw: 'fine' }); }
        g.rect(-hw, y, 2 * hw, y1 - y, st.wall); if (g.px > 2.2) { g.rect(-hw, y, 2 * hw, 0.09, st.floor); g.shade(-hw, y1 - 0.7, 2 * hw, 0.3, 0.16); }
        if (g.px > 3) { var x, k = n < 160 ? 4 : 3; for (x = -hw + 0.5; x < hw - 1; x += (2 * hw - 1) / k) { K.bar(g, [[x, y], [x + (2 * hw - 1) / k, y1 - 0.4]], 0.22, '#7c858c'); K.bar(g, [[x + (2 * hw - 1) / k, y], [x, y1 - 0.4]], 0.22, '#8a939a'); } }   // braced bays beyond
      });
      S.front({ z: 0, name: 'topF' + n, bbox: [-12, y - 0.5, 16.5, y1 + 0.5] }, function (g) {
        var cut = n === 156 ? 'concrete' : 'steel', w = n === 156 ? 0.5 : 0.32, hb = G.hw(y - 0.2);
        K.wall(g, -hw, y, w, y1 - y, cut); K.wall(g, hw - w, y, w, y1 - y, cut);
        if (n === 156) { K.wall(g, -11.5, y - 0.4, 23, 0.4, 'concrete'); K.wall(g, 11.5, y - 0.4, 4.4, 0.4, 'concrete'); g.rect(15.5, y + 0.02, 0.07, 1.1, { fill: '#cfe3ea', stroke: INK, lw: 'hair' }); g.rect(11.5, y, 4.2, 0.1, '#d9c9a8'); }
        else K.wall(g, -hb, y - 0.35, 2 * hb, 0.35, cut);
        if (n === 163) K.wall(g, -hw, y1 - 0.35, 2 * hw, 0.35, 'steel');
      });
    })(n);
    [[640.9, 700], [700, 752]].forEach(function (seg, k) {
      S.back({ z: -35, name: 'spire back' + k, bbox: [-6.5, seg[0], 6.5, seg[1]] }, function (g) {
        var a = G.hw(seg[0] + 0.01), b = G.hw(seg[1] - 0.01), y, px = g.px;
        g.poly([-a, seg[0], a, seg[0], b, seg[1], -b, seg[1]], '#d2d8db'); g.poly([a * 0.35, seg[0], a, seg[0], b, seg[1], b * 0.35, seg[1]], '#bcc4c9');
        if (px > 1.6) for (y = seg[0] + 3; y < seg[1]; y += 3) { var h = G.hw(y); g.line(-h, y, h, y, { stroke: '#8d979d', lw: px > 6 ? 'fine' : 'hair' }); if (px > 9) { K.railing(g, -h + 0.3, y, -1.3, y, { h: 0.9, posts: 1, color: '#6d767d' }); } }
        g.rect(-1.05, seg[0], 2.1, seg[1] - seg[0], { fill: '#e3e7e9', stroke: INK, lw: 'fine' }); g.rect(0.45, seg[0], 0.6, seg[1] - seg[0], '#c3cace');             // the pinnacle pipe inside
        if (px > 5) K.ladder(g, -1.6, seg[0], seg[1], { color: '#5d666e', w: 0.4 });
        [660, 705, 750].forEach(function (yc) { if (yc > seg[0] && yc <= seg[1] + 0.1) { var h = G.hw(yc - 0.2); K.bar(g, [[-h, yc - 0.3], [h, yc - 0.3]], 0.4, '#5d666e'); } });
      });
      S.front({ z: 0, name: 'spire cut' + k, bbox: [-6.6, seg[0], 6.6, seg[1]] }, function (g) {
        var y, st = { cut: 'steel', lw: 'obj' };
        for (y = seg[0]; y < seg[1] - 0.1; y += 6) { var y2 = Math.min(seg[1], y + 6), a = G.hw(y + 0.01), b = G.hw(y2 - 0.01); g.poly([-a, y, -a + 0.3, y, -b + 0.3, y2, -b, y2], st); g.poly([a, y, a - 0.3, y, b - 0.3, y2, b, y2], st);
          if (g.px > 2) { g.line(-a + 0.3, y, -1.05, y2, { stroke: P.steel, lwWorld: 0.16, minLw: 0.5 }); g.line(a - 0.3, y, 1.05, y2, { stroke: P.steel, lwWorld: 0.16, minLw: 0.5 }); g.line(-a + 0.3, y, a - 0.3, y, { stroke: P.steel, lwWorld: 0.2, minLw: 0.6 }); } }
      });
    });
    S.front({ z: 0, name: 'pinnacle', bbox: [-1.5, 750, 1.5, 831] }, function (g) {
      var y; g.poly([-1.05, 750, 1.05, 750, 0.6, 828, -0.6, 828], { fill: '#dfe4e6', stroke: INK, lw: 'obj' }); g.poly([0.45, 750, 1.05, 750, 0.6, 828, 0.25, 828], '#bcc4c9');
      g.rect(-1.5, 749.6, 3, 0.4, { fill: '#5d666e', stroke: INK, lw: 'fine' });
      if (g.px > 4) for (y = 755; y < 828; y += 5) { var h = G.hw(y); g.line(-h, y, h, y, { stroke: '#8d979d', lw: 'hair' }); }
      g.line(0, 828, 0, 829.8, { stroke: INK, lw: 'obj' }); g.line(0, 826, 0.9, 826.3, { stroke: INK, lw: 'fine' }); g.circle(0.9, 826.3, 0.12, { fill: '#5d666e' });
    });

    /* =========================== ZONE CAPTIONS =========================== */
    var Z = function (x, y, w, title, a, b) { S.zone({ x: x, y: y, w: w, title: title, minPx: a, maxPx: b }); };
    Z(95, 30, 90, 'ARMANI HOTEL', 1.6, 9); Z(92, 56, 90, 'ARMANI RESIDENCES', 2.4, 9); Z(86, 110, 80, 'RESIDENCES 19–37', 1.6, 8); Z(82, 154, 80, 'PLANT 40–42', 2.2, 9);
    Z(80, 215, 80, 'RESIDENCES 44–72', 1.6, 8); Z(74, 269, 70, 'PLANT 73–75', 2.2, 9); Z(72, 335, 80, 'RESIDENCES 77–108', 1.6, 8); Z(62, 393, 70, 'PLANT 109–111', 2.2, 9);
    Z(62, 422, 70, 'CORPORATE SUITES', 1.6, 8); Z(64, 452, 70, 'AT THE TOP · L124', 1.2, 9); Z(56, 480, 60, 'OFFICES 126–135', 2.4, 8); Z(54, 510, 60, 'PLANT 136–138', 2.4, 9);
    Z(52, 557, 60, 'SKY DECK · L148', 1.6, 9); Z(48, 581, 50, 'THE LOUNGE', 2.4, 9); Z(44, 607, 50, 'BROADCAST', 2.2, 9); Z(40, 700, 50, 'SPIRE', 1.0, 6); Z(30, 790, 40, 'PINNACLE', 1.4, 6);
    Z(-240, 40, 160, 'DUBAI FOUNTAIN', 0, 4); Z(8, -36, 90, 'PILES IN WEAK ROCK', 1.6, 8); Z(-70, -9.8, 50, 'B2 PARKING', 5, 18); Z(84, -6.6, 40, 'LOADING DOCK', 5, 18);
    Z(-46, 300, 60, 'FAR WING (beyond)', 1.6, 6); Z(0, 300, 20, 'CORE', 2.5, 7);
    /* overview chapter captions, to the right of the tower, only at whole-tower zoom */
    [[25, 'HOTEL'], [230, 'HOMES · 900 APARTMENTS'], [385, 'OFFICES'], [462, 'AT THE TOP · 452 m'], [592, 'THE LOUNGE · 585 m'], [700, 'STEEL SPIRE'], [815, 'PINNACLE · 828 m']].forEach(function (z) { var w = Math.max(150, 12 * z[1].length), x0 = z[0] < 100 ? 58 : 62; Z(x0 + w / 2, z[0], w, z[1], 0, 1.6); });
  },
  reset: function (S) { }
});
