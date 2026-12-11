/* ============================================================================================
   ISS — International Space Station, assembly complete, 2023 configuration (composite day).
   A drawing sheet of four true-scale sections + key plan.  Station coords: X fwd, P port, H zenith.
     A–A  world (X, H)            longitudinal section on the centreline, forward to the right
     D–D  world (130+P, H)        transverse section at Harmony with the whole truss, port to the right
     B–B  world (130+P, -30+H)    transverse section through Unity (Quest | Unity | Tranquility)
     C–C  world (112+X, -30+H)    longitudinal section through the port end of Tranquility
   main.js : registration, the shared namespace XS.sc_iss (ALL geometry + helpers), space/Earth,
             sheet furniture, module shells (interior fill in BACK, cut pressure shell in FRONT).
   Other parts read geometry from XS.sc_iss (alias G) — never duplicate numbers.
   ============================================================================================ */
(function () {
  var TAU = Math.PI * 2, RAD = Math.PI / 180, sin = Math.sin, cos = Math.cos, sqrt = Math.sqrt;
  var G = XS.sc_iss = {};
  /* ---------- palette (dossier 8.6) ---------- */
  var P = G.pal = {
    space: '#0b1020', ink: XS.INK, usSkin: '#e8e6dc', usSh: '#b9bccb', ruSkin: '#dcdccb', ruSh: '#a9ae9f', pgSkin: '#8a977d', pg: '#55604f',
    poche: '#2a3350', quilt: '#55608a', truss: '#b8bcc2', trussSh: '#7f8794', rail: '#d9c36a', hand: '#d8b53c',
    cell: '#1c2b5c', cellGrid: '#c9a23f', cellBack: '#c98a3a', rosa: '#2b3d7c', rosaBack: '#55555e', rad: '#f2f1ea', radSh: '#c5c9d6',
    foil: '#d3a53a', foilSh: '#99712a', arm: '#f0efe9', armRed: '#c8332b', rack: '#e9e7df', rackSh: '#cfcdc4', blue: '#3d6fb0',
    ruWall: '#c9cdb0', ruFloor: '#b98a6a', ruCeil: '#e6dcc0', bag: '#efeee6', strap: '#7d8fb3', magenta: '#d94fb5',
    power: '#f0c64a', water: '#4aa3e8', urine: '#e6d04a', brine: '#8a5a2b', nh3: '#b9f0c9', o2: '#ffffff', co2: '#8b8f99',
    ocean: '#1f4f86', land: ['#b79b68', '#6f7f45', '#a5562f'], cloud: '#f4f4ef', cloudSh: '#c3c9d6', usWall: '#dfe3e6', dark: '#3a3f52', sheet: '#8fa0c8'
  };
  /* ---------- view mappings ---------- */
  G.DX = 130; G.BY = -30; G.CX = 112;
  G.A = function (X, H) { return [X, H]; };
  G.D = function (Pp, H) { return [130 + Pp, H]; };
  G.B = function (Pp, H) { return [130 + Pp, -30 + H]; };
  G.C = function (X, H) { return [112 + X, -30 + H]; };
  G.bounds = { x0: -72, y0: -90, x1: 196, y1: 50 };
  /* ---------- clocks ---------- */
  G.TORB = 180; G.TDAY = 720;
  G.phi = function (S) { var p = (S.state.orb / 180) % 1; return p < 0 ? p + 1 : p; };
  G.sigDeg = function (S) { return -20 + 360 * G.phi(S); };
  G.sig = function (S) { return G.sigDeg(S) * RAD; };
  G.isDay = function (S) { return G.phi(S) < 0.611; };
  /* 0 = full day, 1 = eclipse; 4 s (drawn) blends at each end */
  G.night = function (S) { var p = G.phi(S), e = 2 / 180; if (p > 1 - e) return 1 - 0.5 * (p - 1 + e) / e; if (p < e) return 0.5 - 0.5 * p / e; if (p < 0.611 - e) return 0; if (p < 0.611 + e) return (p - 0.611 + e) / (2 * e); return 1; };
  G.tday = function (S) { var d = (S.t + (S.state.dayOff || 0)) % 720; return d < 0 ? d + 720 : d; };
  G.block = function (S) { return Math.floor(G.tday(S) / 90); };
  /* wing/radiator angles (radians), dossier 2.5.  side: -1 starboard, +1 port */
  G.alpha = function (S, side) { var a = G.sig(S) + Math.PI / 2; if (side < 0 && S.state.sarjLock > 0) { var k = S.state.sarjLock; a = a + XS.smooth(k) * G.angDiff(Math.PI / 2, a); } return a; };
  G.angDiff = function (to, from) { var d = (to - from) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
  G.rho = function (S) { return (180 + 40 * sin(TAU * (G.phi(S) - 0.15))) * RAD; };
  /* ---------- truss geometry (dossier 2.4) ---------- */
  G.T = { X: 7.0, H: 6.4, x0: 4.7, x1: 9.3, h0: 4.2, h1: 8.6, sarj: 27.8, mast4: 31.5, mast6: 48.5, hrs: [9.9, 13.5, 17.1], pvr: [29.5, 45.5], end: 49.5,
    seg: [6.7, 20.4, 27.2, 28.5, 34.1, 37.5, 44.5, 49.5], ws: [-22, -14, -7, 0, 8, 14, 20, 22], wingL: 35, wingR0: 1.5, wingW: 11.6, beta: 20 * RAD };
  /* MT position along P (idle loop 120 s; dossier 4.9) */
  G.mtP = function (S) { return XS.seq(S.t % 120, [[0, 8], [40, 14, 'inOut'], [60, 14], [100, 8, 'inOut'], [120, 8]]); };
  /* ---------- limb of the Earth ---------- */
  G.limb = function (x) { var d = x - 62; return -1444 + sqrt(1960000 - d * d); };
  G.groundY = -80; G.groundTop = -63;
  /* ---------- profiles ---------- */
  function sph(c, r, s0, s1, n) { var o = [], i, s; for (i = 0; i <= n; i++) { s = s0 + (s1 - s0) * i / n; o.push([s, sqrt(Math.max(0.01, r * r - (s - c) * (s - c)))]); } return o; }
  G.sph = sph;
  /* Crew Dragon profile, nose at s0, body extends in direction dir (+1/-1) for 8.1 m; returned with s increasing */
  G.dragonProf = function (s0, dir) { var q = [[0, 0.6], [0.5, 0.75], [1.2, 1.05], [2.4, 1.55], [4.0, 2.0], [4.4, 1.85], [8.1, 1.85]], o = q.map(function (a) { return [s0 + dir * a[0], a[1]]; }); if (dir < 0) o.reverse(); return o; };
  var US = { th: 0.11, skin: P.usSkin, fill: P.usWall }, RU = { th: 0.08, skin: P.ruSkin, fill: P.ruWall }, DK = { th: 0.09, skin: '#6b7288', fill: '#3b4055' }, PG = { th: 0.06, skin: P.pgSkin, fill: '#e4e2d6' };
  function mod(id, base, c, v, p, o) { var m = { id: id, c: c, v: !!v, p: p, th: base.th, skin: base.skin, fill: base.fill }; if (o) for (var k in o) m[k] = o[k]; G.M[id] = m; G.mods.push(m); return m; }
  G.M = {}; G.mods = [];
  var HR = 0.4, HC = 0.635;   // clear half-openings: Russian/docking round hatch ø0.8, CBM square 1.27
  G.HR = HR; G.HC = HC;
  /* --- A–A main axis (horizontal, axis y = 0) --- */
  mod('progress', PG, 0, 0, [[-37.46, 1.10], [-37.2, 1.36], [-35.4, 1.36], [-34.9, 1.10], [-30.9, 1.10], [-30.5, 0.65], [-30.26, 0.65]], { bh: [[-37.46, 0, 1.10], [-35.2, 0, 1.3], [-33.2, 0, 1.1]], view: 'A' });
  mod('zvezda', RU, 0, 0, [[-30.26, 0.65], [-30.05, 1.0], [-28.40, 1.0], [-28.40, 2.075], [-24.0, 2.075], [-22.9, 1.45], [-19.5, 1.45], [-19.5, 0.65], [-19.31, 0.65]].concat(sph(-18.4, 1.1, -19.3, -17.5, 10)).concat([[-17.49, 0.65], [-17.16, 0.65]]),
    { bh: [[-30.26, HR, 0.65], [-28.40, 1.0, 2.075], [-28.40, HR, 1.0], [-19.5, HR, 1.45]], hi: [[-18.8, -18.0]], lo: [[-18.8, -18.0], [-25.62, -25.18]], view: 'A' });
  mod('zarya', RU, 0, 0, [[-17.16, 0.65], [-16.9, 1.45], [-16.6, 1.45], [-15.6, 2.055], [-8.6, 2.055], [-7.6, 1.45], [-6.75, 0.70]].concat(sph(-5.9, 1.1, -6.74, -5.02, 10)).concat([[-5.01, 0.65], [-4.6, 0.65]]),
    { bh: [[-17.16, HR, 0.65], [-4.6, HR, 0.70]], lo: [[-6.3, -5.5]], view: 'A' });
  mod('pma1', DK, 0, 0, [[-4.6, 0.70], [-2.74, 1.20]], { view: 'A' });
  mod('unity', US, 0, 0, [[-2.74, 1.2], [-2.3, 2.285], [2.3, 2.285], [2.74, 1.2]], { bh: [[-2.74, HC, 1.2], [2.74, HC, 1.2]], hi: [[-0.64, 0.64]], lo: [[-0.64, 0.64]], view: 'A' });
  mod('destiny', US, 0, 0, [[2.74, 1.2], [3.3, 2.135], [10.7, 2.135], [11.27, 1.2]], { bh: [[11.27, HC, 1.2]], lo: [[7.17, 7.69]], view: 'A' });
  mod('harmony', US, 0, 0, [[11.27, 1.2], [11.8, 2.2], [17.95, 2.2], [18.47, 1.2]], { bh: [[18.47, HC, 1.2]], hi: [[15.66, 16.94]], lo: [[15.66, 16.94]], view: 'A' });
  mod('pma2', DK, 0, 0, [[18.47, 1.2], [20.33, 0.70]], { view: 'A' });
  mod('ida2', DK, 0, 0, [[20.33, 0.8], [21.40, 0.8]], { bh: [[20.33, 0.7, 0.8], [21.40, HR, 0.8]], view: 'A', fill: '#4a5068' });
  /* --- A–A zenith / nadir stack (vertical, axis x = c) --- */
  mod('poisk', RU, -18.4, 1, [[1.10, 0.65], [1.5, 1.275], [4.7, 1.275], [5.15, 0.65]], { bh: [[5.15, 0, 0.65]], view: 'A' });
  mod('progress2', PG, -18.4, 1, [[5.15, 0.65], [5.39, 0.65], [5.79, 1.10], [9.79, 1.10], [10.29, 1.36], [12.09, 1.36], [12.35, 1.10]], { bh: [[12.35, 0, 1.10], [8.1, 0, 1.1], [10.1, 0, 1.3]], view: 'A' });
  mod('nauka', RU, -18.4, 1, [[-14.2, 0.65], [-13.8, 0.65]].concat(sph(-12.9, 1.1, -13.79, -12.05, 10)).concat([[-11.2, 1.45], [-10.2, 2.05], [-2.5, 2.05], [-1.5, 1.45], [-1.1, 0.65]]),
    { bh: [[-14.2, HR, 0.65]], hi: [[-13.3, -12.5]], view: 'A' });
  mod('prichal', RU, -18.4, 1, [[-19.1, 0.65], [-18.18, 0.65]].concat(sph(-16.65, 1.65, -18.17, -15.13, 14)).concat([[-15.12, 0.65], [-14.2, 0.65]]), { bh: [[-19.1, 0, 0.65]], view: 'A', fill: '#e6e6da' });
  mod('rassvet', RU, -5.9, 1, [[-7.1, 0.65], [-6.5, 1.175], [-1.6, 1.175], [-1.1, 0.65]], { bh: [[-7.1, HR, 0.65]], view: 'A' });
  mod('soyuz', PG, -5.9, 1, [[-14.58, 1.36], [-14.2, 1.1], [-11.9, 1.1], [-11.9, 1.09], [-11.2, 1.08], [-10.3, 0.85], [-9.8, 0.55], [-9.5, 0.9], [-8.9, 1.1], [-8.2, 1.1], [-7.6, 0.85], [-7.3, 0.65], [-7.1, 0.65]],
    { bh: [[-14.58, 0, 1.36], [-11.9, 0, 1.1], [-9.8, 0.35, 0.55]], view: 'A' });
  mod('pma3', DK, 16.3, 1, [[2.2, 1.2], [4.06, 0.70]], { view: 'A' });
  mod('ida3', DK, 16.3, 1, [[4.06, 0.8], [5.13, 0.8]], { bh: [[4.06, 0.7, 0.8], [5.13, HR, 0.8]], view: 'A', fill: '#4a5068' });
  mod('dragonA', US, 16.3, 1, G.dragonProf(5.13, 1), { th: 0.07, bh: [[5.13, HR, 0.6], [9.53, 0, 1.85]], view: 'A', fill: '#eceae2' });
  /* --- D–D (horizontal, axis y = 0) --- */
  mod('columbus', US, 0, 0, [[120.93, 1.2], [121.6, 2.24], [127.35, 2.24], [127.8, 1.2]], { bh: [[120.93, 0, 1.2], [127.8, HC, 1.2]], view: 'D' });
  mod('kibo', US, 0, 0, [[132.2, 1.2], [132.7, 2.195], [142.89, 2.195], [143.39, 1.2]], { bh: [[132.2, HC, 1.2], [143.39, 0, 1.2, 1], [143.39, 0, 0.0, -1], [143.39, 1.1, 1.2, -1]], hi: [[134.22, 135.27]], view: 'D' });
  mod('elm', US, 134.75, 1, [[2.195, 1.2], [2.6, 2.195], [6.0, 2.195], [6.41, 1.5]], { bh: [[6.41, 0, 1.5], [2.195, HC, 1.2]], view: 'D' });
  mod('pma3d', DK, 130, 1, [[2.2, 1.2], [4.06, 0.70]], { view: 'D' });
  mod('ida3d', DK, 130, 1, [[4.06, 0.8], [5.13, 0.8]], { bh: [[4.06, 0.7, 0.8], [5.13, HR, 0.8]], view: 'D', fill: '#4a5068' });
  mod('dragonAd', US, 130, 1, G.dragonProf(5.13, 1), { th: 0.07, bh: [[5.13, HR, 0.6], [9.53, 0, 1.85]], view: 'D', fill: '#eceae2' });
  /* --- B–B (horizontal, axis y = -30) --- */
  mod('questE', US, -30, 0, [[124.7, 2.0], [127.3, 2.0], [127.71, 1.2]], { bh: [[124.7, 0.5, 2.0], [127.71, HC, 1.2]], view: 'B' });
  mod('questC', US, -30, 0, [[122.21, 0.975], [124.7, 0.975]], { bh: [[122.21, 0, 0.975]], lo: [[122.9, 123.9]], view: 'B' });
  mod('tranq', US, -30, 0, [[132.29, 1.2], [132.75, 2.24], [138.55, 2.24], [139.0, 1.2]], { bh: [[132.29, HC, 1.2], [139.0, HC, 1.0]], lo: [[136.9, 138.3]], view: 'B' });
  mod('bishop', US, -30, 0, [[139.0, 1.0], [139.5, 1.0], [140.5, 0.9], [140.8, 0.55]], { bh: [[140.8, 0, 0.55]], view: 'B', fill: '#d3d6dc' });
  mod('cupolaB', US, 137.6, 1, [[-33.74, 0.9], [-32.24, 1.475]], { view: 'B', th: 0.1, fill: '#cfe3f2' });
  /* --- C–C (horizontal, axis y = -30) --- */
  mod('pmm', US, -30, 0, [[114.24, 1.2], [114.7, 2.285], [120.4, 2.285], [120.84, 1.6]], { bh: [[114.24, HC, 1.2], [120.84, 0, 1.6]], view: 'C' });
  mod('beam', US, -30, 0, [[105.75, 1.25], [106.1, 1.615], [109.4, 1.615], [109.76, 1.2]], { th: 0.3, bh: [[105.75, 0, 1.25], [109.76, 0, 1.2]], view: 'C', fill: '#e9e4d2', soft: 1 });
  mod('cupolaC', US, 112, 1, [[-33.74, 0.9], [-32.24, 1.475]], { view: 'C', th: 0.1, fill: '#cfe3f2' });
  /* circular (transverse) sections: [cx, cy, r, gaps (centre angles deg), fill] */
  G.rings = [
    { id: 'harmonyD', cx: 130, cy: 0, r: 2.2, gaps: [0, 90, 180], view: 'D' },
    { id: 'unityB', cx: 130, cy: -30, r: 2.285, gaps: [0, 180, 270], view: 'B' },
    { id: 'tranqC', cx: 112, cy: -30, r: 2.24, gaps: [0, 270], view: 'C' }
  ];

  /* ---------- shell drawing ---------- */
  function mp(m, s, r) { return m.v ? [m.c + r, s] : [s, m.c + r]; }
  G.mp = mp;
  function runs(m, sg) {
    var p = m.p, gaps = (sg > 0 ? m.hi : m.lo) || [], bs = [], out = [], run = null, i, k;
    p.forEach(function (q) { bs.push(q[0]); }); gaps.forEach(function (q) { bs.push(q[0], q[1]); }); bs.sort(function (a, b) { return a - b; });
    for (i = 0; i < bs.length - 1; i++) {
      var a = bs[i], b = bs[i + 1]; if (b - a < 1e-6) continue; var mid = (a + b) / 2, inGap = false;
      for (k = 0; k < gaps.length; k++) if (mid > gaps[k][0] && mid < gaps[k][1]) inGap = true;
      if (inGap) { run = null; continue; }
      for (k = 0; k < p.length - 1; k++) if (p[k + 1][0] > p[k][0] && mid >= p[k][0] && mid <= p[k + 1][0]) break;
      if (k >= p.length - 1) { run = null; continue; }
      var f = function (s) { return p[k][1] + (p[k + 1][1] - p[k][1]) * (s - p[k][0]) / (p[k + 1][0] - p[k][0]); }, r0 = f(a), r1 = f(b);
      if (!run || Math.abs(run[run.length - 1][1] - r0) > 1e-4 || Math.abs(run[run.length - 1][0] - a) > 1e-6) { run = [[a, r0]]; out.push(run); }
      run.push([b, r1]);
    }
    return out;
  }
  function shellGeom(m) {
    if (m._g) return m._g; var g = m._g = { bands: [], fill: [] }, i;
    [1, -1].forEach(function (sg) {
      runs(m, sg).forEach(function (run) {
        var outer = run.map(function (q) { return mp(m, q[0], sg * q[1]); }), inner = run.map(function (q) { return mp(m, q[0], sg * Math.max(0, q[1] - m.th)); });
        var poly = []; outer.forEach(function (q) { poly.push(q[0], q[1]); }); for (i = inner.length - 1; i >= 0; i--) poly.push(inner[i][0], inner[i][1]);
        g.bands.push({ outer: outer, inner: inner, poly: poly });
      });
    });
    var p = m.p; for (i = 0; i < p.length; i++) { var q = mp(m, p[i][0], Math.max(0, p[i][1] - m.th * 0.5)); g.fill.push(q[0], q[1]); }
    for (i = p.length - 1; i >= 0; i--) { q = mp(m, p[i][0], -Math.max(0, p[i][1] - m.th * 0.5)); g.fill.push(q[0], q[1]); }
    var xs = [], ys = []; for (i = 0; i < g.fill.length; i += 2) { xs.push(g.fill[i]); ys.push(g.fill[i + 1]); }
    m.bbox = [Math.min.apply(0, xs) - 0.3, Math.min.apply(0, ys) - 0.3, Math.max.apply(0, xs) + 0.3, Math.max.apply(0, ys) + 0.3];
    return g;
  }
  G.shellGeom = shellGeom;
  /* r4: clip away every pressurised interior in view (intersection of 'view minus module' clips = view minus the union) */
  G.clipOutInteriors = function (g) {
    var c = g.ctx, v = g.view, X0 = v.x0 - 1, Y0 = v.y0 - 1, Wd = v.x1 - v.x0 + 2, Hd = v.y1 - v.y0 + 2;
    G.mods.forEach(function (m) { var b = m.bbox; if (!b || !g.vis(b[0], b[1], b[2], b[3])) return; var f = shellGeom(m).fill, i; c.beginPath(); c.rect(X0, Y0, Wd, Hd); c.moveTo(f[0], f[1]); for (i = 2; i < f.length; i += 2) c.lineTo(f[i], f[i + 1]); c.closePath(); c.clip('evenodd'); });
    (G.rings || []).forEach(function (R) { if (!g.vis(R.cx - R.r, R.cy - R.r, R.cx + R.r, R.cy + R.r)) return; c.beginPath(); c.rect(X0, Y0, Wd, Hd); c.moveTo(R.cx + R.r, R.cy); c.arc(R.cx, R.cy, R.r, 0, Math.PI * 2); c.closePath(); c.clip('evenodd'); });
  };
  /* interior fill (BACK). ox/oy offset lets dynamic vehicles reuse it. */
  G.shellBack = function (g, m, fill) { var sg = shellGeom(m); g.poly(sg.fill, { fill: fill || m.fill }); };
  /* cut shell (FRONT) */
  G.shellFront = function (g, m) {
    var sg = shellGeom(m), th = m.th, i, j;
    sg.bands.forEach(function (b) {
      g.poly(b.poly, { fill: m.soft ? '#b8ad8c' : P.poche });
      if (g.px > 26) {   // quilting of the bumper/blanket layer
        var c = g.ctx; c.beginPath();
        for (i = 0; i < b.outer.length - 1; i++) { var a = b.outer[i], bb = b.outer[i + 1], ia = b.inner[i], ib = b.inner[i + 1], L = Math.hypot(bb[0] - a[0], bb[1] - a[1]), n = Math.max(1, Math.round(L / 0.22)); for (j = 0; j < n; j++) { var u = (j + 0.5) / n; c.moveTo(a[0] + (bb[0] - a[0]) * u, a[1] + (bb[1] - a[1]) * u); c.lineTo(ia[0] + (ib[0] - ia[0]) * (u + 0.3 / n), ia[1] + (ib[1] - ia[1]) * (u + 0.3 / n)); } }
        g.paint({ stroke: m.soft ? '#7d7458' : P.quilt, lw: 'hair' });
      }
      g.polyline(b.inner, { stroke: P.ink, lw: 'fine' }); g.polyline(b.outer, { stroke: m.skin, lw: 'cut' });
    });
    (m.bh || []).forEach(function (h) {
      [1, -1].forEach(function (s) {
        if (h[3] && h[3] !== s) return; if (h[2] - h[1] < 0.01) return;
        var a = mp(m, h[0] - th / 2, s * h[1]), b = mp(m, h[0] + th / 2, s * h[2]);
        g.rect(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]), { fill: P.poche, stroke: P.ink, lw: 'fine' });
      });
    });
  };
  G.ringBack = function (g, R) { g.circle(R.cx, R.cy, R.r - 0.05, { fill: P.usWall }); };
  G.ringFront = function (g, R) {
    var th = 0.11, hw = Math.asin(HC / R.r), a0, i, list = R.gaps.map(function (d) { return d * RAD; }).sort(function (a, b) { return a - b; });
    for (i = 0; i < list.length; i++) {
      var s = list[i] + hw, e = (i + 1 < list.length ? list[i + 1] : list[0] + TAU) - hw;
      g.arc(R.cx, R.cy, R.r - th / 2, s, e, { stroke: P.poche, lwWorld: th, minLw: 1, cap: 'butt' });
      g.arc(R.cx, R.cy, R.r, s, e, { stroke: P.usSkin, lw: 'cut' }); g.arc(R.cx, R.cy, R.r - th, s, e, { stroke: P.ink, lw: 'fine' });
    }
  };

  /* ---------- small shared drawing helpers (used by every part) ---------- */
  var INK = XS.INK;
  /* soft cargo transfer bag */
  G.bag = function (g, x, y, w, h, rot, col) { g.push().translate(x, y); if (rot) g.rotate(rot); g.rrect(-w / 2, -h / 2, w, h, Math.min(w, h) * 0.22, { fill: col || P.bag, stroke: INK, lw: 'fine' }); if (w * g.px > 9) { g.line(-w * 0.2, -h / 2, -w * 0.2, h / 2, { stroke: P.strap, lw: 'fine' }); g.line(w * 0.2, -h / 2, w * 0.2, h / 2, { stroke: P.strap, lw: 'fine' }); } if (w * g.px > 26) g.rect(-w * 0.12, -h * 0.18, w * 0.24, h * 0.3, { fill: '#fff', stroke: INK, lw: 'hair' }); g.pop(); };
  /* a wall of bags in a box, deterministic */
  G.bags = function (g, x, y, w, h, seed, o) { o = o || {}; var r = XS.rand(seed), bw = o.bw || 0.5, bh = o.bh || 0.38, nx = Math.max(1, Math.floor(w / bw)), ny = Math.max(1, Math.floor(h / bh)), i, j; if (bw * g.px < 3) { g.rect(x, y, w, h, { fill: P.bag, stroke: INK, lw: 'hair' }); return; } for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { if (r() < (o.skip || 0.08)) continue; G.bag(g, x + (i + 0.5) * w / nx, y + (j + 0.5) * h / ny, w / nx * 0.94, h / ny * 0.9, (r() - 0.5) * 0.12, r() < 0.12 ? '#cfd6e2' : r() < 0.1 ? '#e2d8b8' : null); } };
  /* laptop on a bracket arm: screen rect at x,y (centre), facing angle */
  G.laptop = function (g, x, y, rot, seed) { if (g.px < 14) return; g.push().translate(x, y).rotate(rot || 0); g.line(0, 0, -0.12, -0.3, { stroke: '#555b6e', lw: 'fine' }); g.rect(-0.17, 0, 0.34, 0.03, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(-0.17, 0.03, 0.34, 0.22, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(-0.15, 0.05, 0.3, 0.18, { fill: (seed | 0) % 2 ? '#9fd0ee' : '#bfe6c8' }); if (g.px > 60) { g.line(-0.12, 0.18, 0.08, 0.18, { stroke: '#2c3040', lw: 'hair' }); g.line(-0.12, 0.13, 0.11, 0.13, { stroke: '#2c3040', lw: 'hair' }); } g.pop(); };
  /* blue handrail 0.56 m */
  G.rail = function (g, x, y, vert, col) { if (g.px < 16) return; var w = vert ? 0.05 : 0.56, h = vert ? 0.56 : 0.05; g.rrect(x - w / 2, y - h / 2, w, h, 0.02, { fill: col || P.blue, stroke: INK, lw: 'hair' }); };
  /* exterior handrails along a polyline side */
  G.extRails = function (g, pts, off) { if (g.px < 18) return; for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.floor(L / 1.2), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = -uy * off, ny = ux * off, j; for (j = 0; j < n; j++) { var s = (j + 0.5) * L / n - 0.28, x = a[0] + ux * s + nx, y = a[1] + uy * s + ny; g.line(x, y, x + ux * 0.56, y + uy * 0.56, { stroke: P.hand, lw: 1.6 }); } } };
  /* a rack front in elevation (1.05 x 2.0) with a label code */
  G.rackFront = function (g, x, y, w, h, code, col) { g.rect(x, y, w, h, { fill: col || P.rack, stroke: INK, lw: 'fine' }); if (g.px > 20) { g.rect(x + 0.04, y + h - 0.12, w - 0.08, 0.08, { fill: P.blue }); G.rail(g, x + w - 0.07, y + h * 0.5, true); } if (code && g.px > 70) g.text(code, x + w / 2, y + h - 0.08, { size: 0.05, fill: '#fff', align: 'center', baseline: 'middle', font: 'mono' }); };
  /* rack cut in section (deck/overhead): box with innards */
  G.rackSec = function (g, x, y, w, h, seed, kind) {
    g.rect(x, y, w, h, { fill: '#d6d8dc', stroke: INK, lw: 'fine' }); if (g.px < 14) return; var r = XS.rand(seed), i;
    if (kind === 'stow') { G.bags(g, x + 0.04, y + 0.04, w - 0.08, h - 0.08, seed, { bw: 0.34, bh: 0.26 }); return; }
    for (i = 0; i < 3; i++) g.line(x + 0.05, y + h * (i + 1) / 4, x + w - 0.05, y + h * (i + 1) / 4, { stroke: '#9aa0ac', lw: 'hair' });
    for (i = 0; i < 4; i++) { var bx = x + 0.08 + r() * (w - 0.4), by = y + 0.06 + r() * (h - 0.3); g.rect(bx, by, 0.2 + r() * 0.15, 0.12 + r() * 0.1, { fill: r.pick(['#8d93a0', '#b7bcc6', '#6f7890', '#c9b98a']), stroke: INK, lw: 'hair' }); }
    if (g.px > 40) for (i = 0; i < 5; i++) g.circle(x + 0.1 + r() * (w - 0.2), y + 0.08 + r() * (h - 0.16), 0.015, { fill: r.pick(['#5ad07a', '#f0c64a', '#e85a4a']) });
  };
  /* round Russian hatch seen face-on on a far wall */
  G.hatchRound = function (g, x, y, r, open) { g.circle(x, y, r + 0.08, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); g.circle(x, y, r, { fill: open ? '#f4f0d8' : '#5d6478', stroke: INK, lw: 'fine' }); if (!open && g.px > 20) { g.line(x - r * 0.7, y, x + r * 0.7, y, { stroke: INK, lw: 'fine' }); g.circle(x, y, r * 0.18, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); } };
  /* CBM square hatch opening seen face-on on a far wall (1.27 rounded square) */
  G.hatchCBM = function (g, x, y, lit, closed) { g.rrect(x - 0.76, y - 0.76, 1.52, 1.52, 0.3, { fill: '#aeb4c0', stroke: INK, lw: 'fine' }); g.rrect(x - HC, y - HC, 1.27, 1.27, 0.25, { fill: closed ? '#cfd3da' : (lit || '#fbf7e2'), stroke: INK, lw: 'fine' }); if (closed && g.px > 18) { g.circle(x, y, 0.11, { fill: '#9fd0ee', stroke: INK, lw: 'hair' }); g.line(x - 0.4, y - 0.4, x + 0.4, y - 0.4, { stroke: INK, lw: 'hair' }); } };
  /* hatch leaf in section, swung aside. (x,y) hinge, len, angle */
  G.leaf = function (g, x, y, len, ang, col) { g.push().translate(x, y).rotate(ang); g.rrect(0, -0.04, len, 0.08, 0.03, { fill: col || '#c9cdd6', stroke: INK, lw: 'fine' }); g.pop(); };
  /* strip luminaire */
  G.lum = function (g, x, y, w) { if (g.px < 9) return; g.rect(x, y, w, 0.05, { fill: '#fffbe0', stroke: INK, lw: 'hair' }); };
  /* thruster puff: faint pale cone from (x,y) along angle a, length L */
  G.puff = function (g, x, y, a, L, alpha) { var w = L * 0.28, fl = (Math.floor(g.t * 8) % 2) ? 1 : 0.82; g.push().translate(x, y).rotate(a); g.poly([0, -0.04, L * fl, -w * fl, L * fl * 1.05, 0, L * fl, w * fl, 0, 0.04], { fill: '#cfe3ff', alpha: alpha == null ? 0.3 : alpha }); g.pop(); };
  /* flow dots along a polyline (dynamic bands only) */
  G.flow = function (g, pts, col, size, speed, o) { if (g.px < (o && o.minPx || 7)) return; XS.kit.pipeFlow(g, pts, { color: col, size: size, speed: speed, dash: size, gap: (o && o.gap) || size * 5, alpha: (o && o.alpha) || 0.95 }); };
  /* lattice mast between two points (ladder) */
  G.mast = function (g, x0, y0, x1, y1, w, col) { var L = Math.hypot(x1 - x0, y1 - y0); if (L < 0.2) return; var ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy * w / 2, ny = ux * w / 2, c = g.ctx, n = Math.max(1, Math.round(L / 1.0)), i; c.beginPath(); c.moveTo(x0 + nx, y0 + ny); c.lineTo(x1 + nx, y1 + ny); c.moveTo(x0 - nx, y0 - ny); c.lineTo(x1 - nx, y1 - ny); if (w * g.px > 3) for (i = 0; i <= n; i++) { var u = i / n * L, s = i % 2 ? 1 : -1; c.moveTo(x0 + ux * u + nx, y0 + uy * u + ny); c.lineTo(x0 + ux * u - nx, y0 + uy * u - ny); if (i < n) { c.moveTo(x0 + ux * u + nx * s, y0 + uy * u + ny * s); c.lineTo(x0 + ux * (u + L / n) - nx * s, y0 + uy * (u + L / n) - ny * s); } } g.paint({ stroke: col || P.truss, lw: 'fine' }); };
  /* two-link arm solve in 2-D: base b, tip t, link length L, bias sign -> elbow */
  G.elbow = function (bx, by, tx, ty, L, sgn) { var dx = tx - bx, dy = ty - by, d = Math.hypot(dx, dy), h; if (d > 2 * L - 1e-3) { h = 0; } else h = sqrt(L * L - d * d / 4); if (d < 1e-6) return [bx, by + L]; return [(bx + tx) / 2 - dy / d * h * sgn, (by + ty) / 2 + dx / d * h * sgn]; };
  /* white robot arm drawn through points with red joint bands */
  G.armDraw = function (g, pts, w, o) {
    o = o || {}; var n = pts.length, i, close = g.px * w > 4;
    XS.kit.bar(g, pts, w, P.arm, { join: 'round' });
    if (close) for (i = 0; i < n - 1; i++) {   // boom: a seam line and a dark band near each end (composite tube in metal collars)
      var a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < w * 3) continue; var ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, nx = -uy * w / 2, ny = ux * w / 2;
      g.line(a[0] + ux * w * 1.5 + nx * 0.3, a[1] + uy * w * 1.5 + ny * 0.3, b[0] - ux * w * 1.5 + nx * 0.3, b[1] - uy * w * 1.5 + ny * 0.3, { stroke: '#c9c7bd', lw: 'hair' });
      [w * 1.3, L - w * 1.3].forEach(function (d) { var cx = a[0] + ux * d, cy = a[1] + uy * d; g.poly([cx + nx * 1.1 - ux * w * 0.15, cy + ny * 1.1 - uy * w * 0.15, cx + nx * 1.1 + ux * w * 0.15, cy + ny * 1.1 + uy * w * 0.15, cx - nx * 1.1 + ux * w * 0.15, cy - ny * 1.1 + uy * w * 0.15, cx - nx * 1.1 - ux * w * 0.15, cy - ny * 1.1 - uy * w * 0.15], { fill: '#b9bcc2', stroke: INK, lw: 'hair' }); });
    }
    for (i = 0; i < n; i++) {
      var p = pts[i], end = i === 0 || i === n - 1, q = pts[end ? (i === 0 ? 1 : n - 2) : i + 1], d2 = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, vx = (p[0] - q[0]) / d2, vy = (p[1] - q[1]) / d2;
      if (!close) { g.circle(p[0], p[1], w * 0.75, { fill: end ? '#d8d6cc' : P.armRed, stroke: INK, lw: 'fine' }); continue; }
      if (end) {   // wrist roll joint + end effector: a short fat cylinder with the dark snare opening
        g.circle(p[0] - vx * w * 0.6, p[1] - vy * w * 0.6, w * 0.7, { fill: P.armRed, stroke: INK, lw: 'fine' });
        g.push().translate(p[0], p[1]).rotate(Math.atan2(vy, vx)); g.rrect(-w * 0.2, -w * 0.85, w * 1.3, w * 1.7, w * 0.15, { fill: '#d8d6cc', stroke: INK, lw: 'fine' }); g.rect(w * 1.05, -w * 0.55, w * 0.12, w * 1.1, { fill: '#2c3040' });
        if (g.px * w > 6 && o.cam !== false) { g.rect(w * 0.1, w * 0.85, w * 0.6, w * 0.42, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.circle(w * 0.75, w * 1.06, w * 0.14, { fill: '#2c3040', stroke: INK, lw: 'hair' }); }
        g.pop();
      } else {   // elbow: pitch joint housing with the red band
        g.circle(p[0], p[1], w * 0.95, { fill: '#e2e0d8', stroke: INK, lw: 'fine' }); g.circle(p[0], p[1], w * 0.62, { fill: P.armRed, stroke: INK, lw: 'hair' }); g.circle(p[0], p[1], w * 0.2, { fill: '#e2e0d8', stroke: INK, lw: 'hair' });
        if (g.px * w > 6 && o.cam !== false) { g.rect(p[0] - w * 0.3, p[1] + w * 0.95, w * 0.6, w * 0.4, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.circle(p[0] + w * 0.32, p[1] + w * 1.15, w * 0.12, { fill: '#2c3040' }); }
      }
    }
  };

  /* =============================================================================================== */
  XS.registerScene({
    id: 'iss', title: 'International Space Station', subtitle: 'Composite day · 2023 configuration · four sections at one scale',
    bounds: G.bounds, home: { x: 62, y: -17, w: 268 }, nameSet: 'international', maxPx: 170, paper: '#0b1020',
    parts: ['sky.js', 'z-russian.js', 'z-usos.js', 'z-lateral.js', 'z-truss.js', 'z-clutter.js', 'mech-ext.js', 'mech-int.js', 'ground.js', 'crew.js', 'actions.js', 'labels.js'],
    background: function (g, view, t, S) {
      g.rect(view.x0, view.y0, view.x1 - view.x0, view.y1 - view.y0, P.space);
      var n = G.night(S); g.push(); g.alpha(0.35 + 0.65 * n); XS.kit.stars(g, view, { n: 260, cell: 300, seed: 7 }); g.pop();
    },
    /* r4: a tour stop never opens in orbital night (the orbit clock is independent of the composite crew day) */
    onTour: function (i, stop, S) { if (S.G.night(S) > 0) { var o = S.state.orb; S.state.orb = Math.floor(o / 180) * 180 + 54 + (o % 180 > 54 ? 180 : 0); } },
    tour: [
      { x: 62, y: -15, w: 268, title: 'A village in orbit', text: 'Four cut-open drawings of one machine: 420 tonnes, 109 m wide, circling Earth every 93 minutes at 7.66 km/s.' },
      { x: -24, y: 0, w: 16, title: 'The Russian home', text: 'Zvezda: a table, a treadmill, two cabins and the engines that keep the station up.' },
      { x: -14, y: -8.5, w: 24, h: 19, t: 400, title: 'The newest wing', text: 'Nauka, Prichal and the European arm hang toward Earth, beside a Soyuz lifeboat.' },
      { x: -1, y: 0, w: 9, t: 585, title: 'Dinner at the crossroads', text: 'Unity joins the two halves of the station; its table is where the day begins and ends.' },
      { x: 7, y: 1, w: 14, title: 'The laboratory', text: 'Destiny\'s racks, glovebox and window — and the truss riding on its back.' },
      { x: 20, y: 2, w: 26, t: 70, title: 'Front door', text: 'Harmony, the hallway of the US half: four small bedrooms open off it (two cut open here, all four in section D–D), and the port where crews arrive.' },
      { x: 134, y: -31, w: 22, t: 495, title: 'Engine room and gym', text: 'Tranquility turns urine into drinking water and oxygen; the Cupola looks home.' },
      { x: 125, y: -30, w: 9, t: 150, title: 'The way out', text: 'Quest: suits, a pump-down, and a hatch that opens onto 408 km of nothing.' },
      { x: 137, y: 1, w: 30, title: 'Europe and Japan', text: 'Columbus and Kibo either side of Harmony, with gardens, a porch and a third robot arm.' },
      { x: 130, y: 7, w: 118, title: 'Power and cold', text: 'Eight wings chase the Sun, radiators dump the heat, and a cart carries the arms along the truss.' },
      { x: -36, y: -68.5, w: 62, title: 'The other crew', text: 'Hundreds of people on the ground fly the station with the crew: Houston runs the US half, California watches the Dragons, Alabama the experiments.' },
      { x: 126, y: -68.5, w: 62, title: 'Moscow and Tsukuba', text: 'Russian mission control flies the Russian half; Japan flies Kibo; further right, a desert dish in New Mexico relays it all through satellites.' }
    ],
    build: function (S) {
      S.G = G;
      /* simulation state (everything that must rewind). orb = orbit clock seconds (phi = orb/180). */
      S.state = { orb: 21.6, sarjLock: 0, rosa1A: 0, cyg: 0, dragonB: 1, drift: 0, driftV: 0, alt: 408.0, ov: {}, dayOff: 0 };
      S.onUpdate(function (t, dt) { var st = S.state, rate = 1; if (S.actionRunning('sunrise') && S.actionTime('sunrise') < 28) rate = 0.5; st.orb += dt * rate; });

      /* ---------------- sheet furniture (BACK, lowest) ---------------- */
      S.back({ z: -95, name: 'sheet lines', bbox: [-72, -62, 196, 50] }, function (g) {
        var dash = { stroke: P.sheet, lw: 'hair', dash: [6, 5], alpha: 0.55 }, cap = function (s, x, y) { g.text(s, x, y, { size: 1.15, fill: P.sheet, font: 'display', spacing: 0.12, minPx: 5, alpha: 0.9 }); };
        g.line(66, -44, 66, 49, dash); g.rect(104.6, -41, 38.4, 15, { stroke: P.sheet, lw: 'hair', dash: [6, 5], alpha: 0.55 });
        cap('A–A   LONGITUDINAL SECTION ON CENTRELINE, LOOKING TO PORT   ·   VELOCITY →', -47, -27.5);
        cap('D–D   SECTION AT HARMONY, LOOKING AFT — THE TRUSS FACE-ON   ·   PORT →', 104, 47);
        cap('B–B   SECTION THROUGH UNITY, LOOKING AFT', 123.2, -40.4); cap('C–C   TRANQUILITY END', 105, -42.9);
        if (g.px > 5) { g.text('1 : 1 with the other views — every person is 1.7 m', 123.2, -41.6 + 0.4, { size: 0.5, fill: P.sheet, minPx: 6, alpha: 0.7 }); }
        // title block
        g.rect(150, 44, 42, 5, { stroke: P.sheet, lw: 'hair', alpha: 0.7 }); g.text('INTERNATIONAL SPACE STATION', 151, 47.4, { size: 1.3, fill: '#dfe6f5', font: 'display', weight: 700, minPx: 5 });
        g.text('COMPOSITE DAY — 2023 CONFIGURATION · Earth and relay satellite not to scale', 151, 45.5, { size: 0.8, fill: P.sheet, minPx: 3, fit: 40 }); g.text('drawn at one true scale: every person is 1.7 m', 151, 44.6, { size: 0.55, fill: P.sheet, minPx: 4, fit: 40 });
        // section flags on the views
        var flag = function (x, y, s, up) { if (g.px > 30) return; g.line(x, y, x, y + (up ? 2.4 : -2.4), { stroke: P.sheet, lw: 'fine' }); g.poly([x - 0.5, y, x + 0.5, y, x, y + (up ? -0.9 : 0.9)], { fill: P.sheet }); g.text(s, x + 0.8, y + (up ? 1.4 : -1.9), { size: 1.1, fill: P.sheet, font: 'display', minPx: 5 }); };
        flag(16.3, 16.5, 'D', true); flag(16.3, -5.5, 'D', false); flag(0, 13.5, 'B', true); flag(0, -11.5, 'B', false); flag(137.6, -25.8, 'C', true); flag(130, 16.5, 'A', true);
      });
      /* ---------------- key plan (1:4, from zenith) ---------------- */
      S.back({ z: -94, name: 'key plan', bbox: [-65, 19, -42, 49] }, function (g) {
        var kx = function (X) { return -54 + X / 4; }, ky = function (Pp) { return 34 + Pp / 4; }, T = G.T, i;
        var box = function (X0, X1, P0, P1, f, st) { g.rect(kx(X0), ky(P0), (X1 - X0) / 4, (P1 - P0) / 4, { fill: f, stroke: st || '#0b1020', lw: 'hair' }); };
        g.text('KEY PLAN — from zenith — scale 1 : 4 — not a cutaway', -64, 48.2, { size: 0.6, fill: P.sheet, minPx: 5 });
        // arrays (drawn as if lying fore-and-aft) and radiators
        [-1, 1].forEach(function (s) { [T.mast4, T.mast6].forEach(function (m) { box(T.X - 36.5, T.X - 1.5, s * m - 5.8, s * m + 5.8, P.cell, P.cellGrid); box(T.X + 1.5, T.X + 36.5, s * m - 5.8, s * m + 5.8, P.cell, P.cellGrid); }); T.hrs.forEach(function (h) { box(T.X - 26, T.X - 3, s * h - 1.7, s * h + 1.7, P.rad); }); });
        box(T.x0, T.x1, -T.end, T.end, P.truss);
        box(-26 - 1.5, -26 + 1.5, -14.85, 14.85, P.cell, P.cellGrid); box(-18.4 - 1, -18.4 + 1, -12, 12, P.cell, P.cellGrid);   // Zvezda and Nauka wings
        // modules
        var m = function (X0, X1, P0, P1, f) { box(X0, X1, P0, P1, f || P.usSkin); };
        m(-37.5, -30.3, -1.3, 1.3, P.pgSkin); m(-30.3, -17.2, -2, 2, P.ruSkin); m(-17.2, -4.6, -2, 2, P.ruSkin); m(-19.7, -17.1, -2.1, 2.1, P.ruSkin); m(-7.1, -4.7, -1.2, 1.2, P.ruSkin);
        m(-4.6, -2.7, -1, 1, '#6b7288'); m(-2.7, 2.7, -2.3, 2.3); m(2.7, 11.3, -2.1, 2.1); m(11.3, 18.5, -2.2, 2.2); m(18.5, 21.4, -0.9, 0.9, '#6b7288'); m(21.4, 29.5, -1.9, 1.9, '#f4f4ef'); m(14.4, 18.2, -1.9, 1.9, '#f4f4ef');
        m(-2, 2, -7.8, -2.3); m(-2.2, 2.2, 2.3, 9); m(-1, 1, 9, 10.8); m(2.2, 8.8, 5.3, 9.9); m(-6.2, -2.2, 6, 9.2, '#e9e4d2');
        m(14.1, 18.5, -9.1, -2.2); m(14.1, 18.5, 2.2, 13.4); m(13.8, 18.8, 14, 19.6, P.truss);
        // section lines
        var sl = function (x0, y0, x1, y1, s) { g.line(x0, y0, x1, y1, { stroke: '#ffd36a', lw: 'fine', dash: [5, 3] }); g.text(s, x0 - 0.2, y0 - 0.9, { size: 0.8, fill: '#ffd36a', font: 'display', minPx: 5 }); };
        sl(kx(-40), ky(0), kx(32), ky(0), 'A'); sl(kx(16.3), ky(-52), kx(16.3), ky(52), 'D'); sl(kx(0), ky(-9), kx(0), ky(12), 'B'); sl(kx(-7), ky(7.6), kx(10), ky(7.6), 'C');
        g.text('FWD →', -46.4, 34.6, { size: 0.55, fill: P.sheet, minPx: 5 }); g.text('PORT ↑', -63.8, 46.6, { size: 0.55, fill: P.sheet, minPx: 5 });
      });
      /* orbit inset (top-left void): Earth, the 408 km orbit to scale with Earth, day and night halves; the dot is dynamic */
      G.ORB = { x: -27, y: 37, r: 7.0 };
      S.back({ z: -94, name: 'orbit inset', bbox: [-37, 26, -14, 48] }, function (g) {
        var O = G.ORB, re = O.r / (1 + 408 / 6371);
        g.circle(O.x, O.y, re, { fill: P.ocean, stroke: P.sheet, lw: 'hair' }); g.sector(O.x, O.y, re, Math.PI / 2, Math.PI * 1.5, { fill: '#070c1e', alpha: 0.6 });
        g.circle(O.x, O.y, O.r, { stroke: '#ffd36a', lw: 'fine', dash: [4, 3] });
        g.text('ORBIT — to scale with Earth: 408 km up, 92.9 min, 51.6°', O.x, O.y + O.r + 1.6, { size: 0.6, fill: P.sheet, align: 'center', minPx: 4 });
        g.text('Sun →', O.x + O.r + 1.0, O.y, { size: 0.6, fill: P.sheet, minPx: 4, baseline: 'middle' }); g.text('night', O.x - re * 0.55, O.y, { size: 0.5, fill: P.sheet, align: 'center', minPx: 4, baseline: 'middle' });
      });
      S.mid({ z: 5, name: 'orbit inset dot', bbox: [-37, 26, -14, 48] }, function (g) { var O = G.ORB, a = G.sig(S) - Math.PI / 2; g.circle(O.x + O.r * Math.cos(a), O.y + O.r * Math.sin(a), 0.45, { fill: G.night(S) > 0.5 ? '#8fa0c8' : '#ffd36a', stroke: INK, lw: 'hair' }); });
      /* scale bar under A–A */
      S.back({ z: -94, name: 'scale bar', bbox: [-48, -33, -15, -29] }, function (g) {
        for (var k = 0; k < 5; k++) g.rect(-47 + k * 5, -31.2, 5, 0.5, { fill: k % 2 ? P.sheet : '#0b1020', stroke: P.sheet, lw: 'hair' });
        [0, 5, 10, 15, 20, 25].forEach(function (m) { g.text(m + (m === 25 ? ' m' : ''), -47 + m, -32.1, { size: 0.6, fill: P.sheet, align: 'center', minPx: 4 }); });
        g.text('one scale for all four sections', -47, -30.1, { size: 0.55, fill: P.sheet, minPx: 4 });
      });
      /* the crew's day as a band under A–A: eight blocks of the 12-minute drawn day, with a moving "now" marker */
      G.DAYB = { x0: -14, x1: 58, y: -35 };
      S.back({ z: -94, name: 'day band', bbox: [-15, -37.5, 59, -32] }, function (g) {
        var B = G.DAYB, w = (B.x1 - B.x0) / 8, names = ['Breakfast · planning call', 'Work · suit-up', 'Work · spacewalk', 'Lunch · exercise', 'Work · robotics', 'Exercise · chores', 'Dinner', 'Sleep'];
        g.text('THE CREW\'S DAY — compressed to 12 minutes, every block 1.5 min', B.x0, B.y + 1.6, { size: 0.6, fill: P.sheet, minPx: 4 });
        for (var k = 0; k < 8; k++) { g.rect(B.x0 + k * w, B.y - 0.6, w, 1.2, { fill: k === 7 ? '#141c3a' : k === 0 || k === 3 || k === 6 ? '#2a3858' : '#1c2848', stroke: P.sheet, lw: 'hair' }); g.text(names[k], B.x0 + k * w + w / 2, B.y, { size: 0.5, fill: '#c9d4ee', align: 'center', baseline: 'middle', fit: w - 0.4, minPx: 4 }); }
      });
      S.mid({ z: 5, name: 'day band now', bbox: [-15, -37.5, 59, -32] }, function (g) { var B = G.DAYB, x = B.x0 + (B.x1 - B.x0) * G.tday(S) / 720; g.line(x, B.y - 1.0, x, B.y + 0.9, { stroke: '#ffd36a', lw: 'obj' }); g.poly([x - 0.4, B.y - 1.3, x + 0.4, B.y - 1.3, x, B.y - 0.8], { fill: '#ffd36a' }); });
      /* relay satellite symbol */
      S.back({ z: -94, name: 'relay sat', bbox: [-70, 41, -58, 48] }, function (g) {
        g.rect(-66.5, 43.6, 1, 0.8, { fill: P.foil, stroke: INK, lw: 'fine' }); g.rect(-69, 43.8, 2.4, 0.4, { fill: P.cell, stroke: P.cellGrid, lw: 'hair' }); g.rect(-65.4, 43.8, 2.4, 0.4, { fill: P.cell, stroke: P.cellGrid, lw: 'hair' }); XS.kit.dish(g, -66, 43.4, 0.6, { angle: -1.2 });
        g.text('relay satellite — not to scale, 35,786 km up', -69, 42.2, { size: 0.5, fill: P.sheet, minPx: 5 });
      });

      /* ---------------- module shells: interior fill in BACK, cut in FRONT ---------------- */
      G.mods.forEach(function (m) {
        shellGeom(m);
        S.back({ z: -40, name: 'fill:' + m.id, bbox: m.bbox }, function (g) { G.shellBack(g, m); });
        S.front({ z: 0, name: 'cut:' + m.id, bbox: m.bbox }, function (g) { G.shellFront(g, m); });
      });
      G.rings.forEach(function (R) {
        var bb = [R.cx - R.r - 0.2, R.cy - R.r - 0.2, R.cx + R.r + 0.2, R.cy + R.r + 0.2];
        S.back({ z: -40, name: 'fill:' + R.id, bbox: bb }, function (g) { G.ringBack(g, R); });
        S.front({ z: 0, name: 'cut:' + R.id, bbox: bb }, function (g) { G.ringFront(g, R); });
      });
    },
    reset: function (S) { S.redrawStatic && S.G && S.G.staticDirty && S.redrawStatic(); }
  });
})();
