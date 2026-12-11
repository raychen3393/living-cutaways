/* OILRIG part: everything in the rock — piles and conductors seen through the shallow soil (true scale), the torn
   scale-break band, and the 1:20 deep inset: tilted fault block, fluid contacts, well paths (dossier 2.8, Z35, Z36). */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, lerp = XS.lerp, dx = R.dx, dy = R.dy, sin = Math.sin;
  var H0 = -6430, H1 = 5980, DB = 3520;

  /* ---- horizons: D (m) as a function of h (m). West (footwall) block and east (hangingwall) block ---- */
  function faultH(D) { return 1500 + (D - 2560) * 670 / 960; }
  function topBrentRaw(h) { return 2600 + (1200 - h) * 0.105; }
  function bcu(h) { return 2600 + Math.max(0, 1200 - h) * 0.012 + 4 * sin(h / 310); }
  function minor(h, D) { return (h < -650 - (D - 2640) * 350 / 610) ? 35 : 0; }      // antithetic fault: west side down 35 m
  var W = {
    quat: function (h) { var k = Math.abs(h + 2400) / 300; return 400 + 12 * sin(h / 800) + (k < 1 ? 80 * (1 - k * k) : 0); },
    tuff: function (h) { return 1650; }, pal: function (h) { return 1680; }, cret: function (h) { return 1900; },
    bcu: bcu,
    brent: function (h) { return Math.max(bcu(h), topBrentRaw(h) + minor(h, topBrentRaw(h))); },
    dunlin: function (h) { return topBrentRaw(h) + 240 + minor(h, topBrentRaw(h) + 240); },
    stat: function (h) { return topBrentRaw(h) + 440 + minor(h, topBrentRaw(h) + 440); },
    trias: function (h) { return topBrentRaw(h) + 600 + minor(h, topBrentRaw(h) + 600); }
  };
  function eb(h) { return 3300 + (h - 1500) * 0.03; }
  var E = {
    quat: W.quat, tuff: function (h) { return 1690; }, pal: function (h) { return 1720; }, cret: function (h) { return 1940; },
    bcu: function (h) { return 2790 + 6 * sin(h / 400); }, brent: eb, dunlin: function (h) { return eb(h) + 240; }, stat: function (h) { return eb(h) + 440; }, trias: function (h) { return eb(h) + 600; }
  };
  R.deepW = W; R.faultH = faultH;
  var ORDER = [['quat', C.tert], ['tuff', C.tuff], ['pal', C.pal], ['cret', C.cret], ['bcu', C.kimm], ['brent', C.brentW], ['dunlin', C.dunlin], ['stat', C.statfjord], ['trias', C.trias]];
  function below(c, f, h0, h1, step) {       // path: everything below horizon f between h0 and h1
    c.moveTo(dx(h0), dy(DB)); for (var h = h0; h <= h1 + 1; h += step) c.lineTo(dx(h), dy(Math.min(DB, f(h)))); c.lineTo(dx(h1), dy(DB)); c.closePath();
  }
  function horizonLine(g, f, h0, h1, step, st) { var c = g.ctx, h; c.beginPath(); for (h = h0; h <= h1 + 1; h += step) { var D = Math.min(DB, f(h)); if (h === h0) c.moveTo(dx(h), dy(D)); else c.lineTo(dx(h), dy(D)); } g.paint(st); }
  function eastClip(c) { c.moveTo(dx(faultH(1600)), dy(1600)); c.lineTo(dx(faultH(DB)), dy(DB)); c.lineTo(dx(H1), dy(DB)); c.lineTo(dx(H1), dy(1600)); c.closePath(); }
  function westClip(c) { c.moveTo(dx(H0), dy(240)); c.lineTo(dx(H1), dy(240)); c.lineTo(dx(H1), dy(1600)); c.lineTo(dx(faultH(1600)), dy(1600)); c.lineTo(dx(faultH(DB)), dy(DB)); c.lineTo(dx(H0), dy(DB)); c.closePath(); }
  function tb(h) { return topBrentRaw(h); }

  S.back({ z: -78, name: 'deep inset layers', bbox: [-322, -411, 302, -245] }, function (g) {
    var step = g.px > 6 ? 40 : 100, c = g.ctx, i, h;
    g.rect(-322, -410, 624, 164.5, C.quat);
    // west block
    g.push(); g.clip(westClip);
    ORDER.forEach(function (o) { g.path(function (c) { below(c, W[o[0]], H0, H1, step); }, { fill: o[1] }); });
    // fluids inside the Brent of the main block: contacts are dead level, the beds are tilted
    g.push(); g.clip(function (c) { c.moveTo(dx(H0), dy(Math.min(DB, W.brent(H0)))); for (h = H0; h <= 1500; h += step) c.lineTo(dx(h), dy(Math.min(DB, W.brent(h)))); for (h = 1500; h >= H0; h -= step) c.lineTo(dx(h), dy(Math.min(DB, W.dunlin(h)))); c.closePath(); });
    // round 3: oil and gas fill the whole sand above the level contacts; the sand clip alone shapes them, so the oil
    // body ends where the flat oil-water contact meets the tilted top of the sand (no vertical edge)
    g.rect(dx(H0), dy(2780), dx(1600) - dx(H0), dy(2660) - dy(2780), C.brentO); g.rect(dx(H0), dy(2660), dx(1600) - dx(H0), 8, C.brentG);
    // transition zone: a thin pale band along the oil-water contact where water saturation climbs
    g.rect(dx(H0), dy(2780), dx(1600) - dx(H0), 0.35, { fill: '#9fc9b8', alpha: 0.7 });
    // Brent sub-layers: Tarbert / Ness (coals) / Etive / Rannoch / Broom
    if (g.px > 5) [30, 130, 160, 220].forEach(function (off, k) { horizonLine(g, function (h) { return W.brent(h) > bcu(h) + 1 || topBrentRaw(h) + off > bcu(h) ? topBrentRaw(h) + off + minor(h, topBrentRaw(h)) : 1e5; }, H0, 1500, step, { stroke: INK, lw: 'hair', alpha: 0.55 }); });
    if (g.px > 9) [55, 80, 105].forEach(function (off) { horizonLine(g, function (h) { return topBrentRaw(h) + off + minor(h, topBrentRaw(h)); }, H0, 1500, step, { stroke: '#1d1a18', lw: 'fine', dash: [7, 5] }); });
    g.line(dx(-700), dy(2660), dx(1600), dy(2660), { stroke: INK, lw: 'fine' }); g.line(dx(-700), dy(2780), dx(1600), dy(2780), { stroke: INK, lw: 'fine' });
    g.pop();
    ['quat', 'tuff', 'pal', 'cret', 'brent', 'dunlin', 'stat', 'trias'].forEach(function (k) { horizonLine(g, W[k], H0, H1, step, { stroke: INK, lw: 'hair' }); });
    horizonLine(g, W.bcu, H0, H1, step, { stroke: INK, lw: 'obj' });
    g.pop();
    // east (down-thrown) block: the same package 700 m deeper under thick Kimmeridge Clay, the "kitchen"
    g.push(); g.clip(eastClip);
    ORDER.forEach(function (o) { g.path(function (c) { below(c, E[o[0]], 600, H1, step); }, { fill: o[1] }); });
    ['quat', 'tuff', 'pal', 'cret', 'brent', 'dunlin', 'stat'].forEach(function (k) { horizonLine(g, E[k], 600, H1, step, { stroke: INK, lw: 'hair' }); });
    horizonLine(g, E.bcu, 600, H1, step, { stroke: INK, lw: 'obj' });
    g.pop();
    // drafting patterns (close zoom)
    if (g.px > 3.5) {
      var v = g.view, x, y, n = 0;
      c.beginPath(); for (y = Math.max(-316, Math.ceil(v.y0)); y < Math.min(-254.5, v.y1); y += 1.3) for (x = Math.max(-320, Math.floor(v.x0 / 3) * 3) + (Math.round(y * 10) % 3); x < Math.min(300, v.x1); x += 3) { if (++n > 9000) break; c.moveTo(x, y); c.lineTo(x + 1.2, y); }
      g.paint({ stroke: '#5f6c79', lw: 'hair', alpha: 0.7 });
      c.beginPath(); n = 0; for (y = Math.max(-328.5, Math.ceil(v.y0)); y < Math.min(-318.3, v.y1); y += 0.9) for (x = Math.max(-320, Math.floor(v.x0)) + (Math.round(y * 10) % 2) * 0.5; x < Math.min(300, v.x1); x += 1.1) { if (++n > 9000) break; c.rect(x, y, 0.09, 0.09); }
      g.paint({ fill: '#8a7a4a' });
    }
    // faults: bold ink with half-arrows showing the downthrow
    g.line(dx(faultH(1650)), dy(1650), dx(faultH(DB)), dy(DB), { stroke: INK, lw: 'cut' }); g.line(dx(faultH(700)), dy(700), dx(faultH(1650)), dy(1650), { stroke: INK, lw: 'obj', dash: [6, 4] });
    g.line(dx(-650), dy(2640), dx(-1000), dy(3250), { stroke: INK, lw: 'obj' });
    g.polyline([[dx(1950), dy(2900)], [dx(2010), dy(2990)], [dx(1975), dy(2985)]], { stroke: INK, lw: 'obj' }); g.polyline([[dx(1560), dy(2900)], [dx(1500), dy(2810)], [dx(1535), dy(2815)]], { stroke: INK, lw: 'obj' });
  });

  /* ---- labels drawn on the rock (quiet, LOD-gated) ---- */
  // round 4: the pore caption is a label (dynamic, so the Labels toggle reaches it), on its own paper tag clear of the well lines
  S.fx({ z: 30, name: 'pore magnifier + gas cap tag', bbox: [-54, -370, 70, -326], minPx: 2.5 }, function (g) {
    if (g.px > 7) { var gx = dx(1300), gy = dy(2636); g.rect(gx - 2.4, gy - 0.65, 4.8, 1.3, { fill: '#f2e89a', stroke: INK, lw: 'hair' }); g.text('GAS CAP', gx, gy, { size: 0.8, fill: INK, align: 'center', baseline: 'middle' }); }
    // pore-scale magnifier: 1 mm of Brent sandstone (water-wet: water films on the grains, oil in the pore centres)
    {
      var mx = -38, my = -336, mr = 8, h0 = 300, D0 = 2740;
      g.line(dx(h0), dy(D0), mx + mr * 0.7, my - mr * 0.7, { stroke: INK, lw: 'fine' }); g.circle(dx(h0), dy(D0), 0.6, { stroke: INK, lw: 'fine' });
      g.push(); g.clip(function (c) { c.arc(mx, my, mr, 0, Math.PI * 2); });
      g.circle(mx, my, mr, '#6b6a2a');                                                       // oil fills the pore centres
      var gr = [], i; for (i = 0; i < 34; i++) { var a = XS.hash(i, 5) * 6.283, r = Math.sqrt(XS.hash(i, 6)) * (mr + 1); gr.push([mx + r * Math.cos(a), my + r * Math.sin(a), 1.3 + XS.hash(i, 7) * 0.9, XS.hash(i, 8) * 3]); }
      // round 4: Brent sand is water-wet: a thin water film coats every grain, oil sits in the middle of the pores
      gr.forEach(function (q) { g.ellipse(q[0], q[1], q[2] + 0.42, q[2] * 0.85 + 0.42, { fill: '#7fb0c0', stroke: '#2a2a10', lw: 'hair' }, q[3]); });
      gr.forEach(function (q) { g.ellipse(q[0], q[1], q[2], q[2] * 0.85, { fill: '#d9c48a', stroke: INK, lw: 'hair' }, q[3]); });
      g.pop();
      g.circle(mx, my, mr, { stroke: INK, lw: 'obj' });
      g.line(mx - 3, my - mr - 1.2, mx + 3, my - mr - 1.2, { stroke: INK, lw: 'fine' }); g.text('1 mm', mx, my - mr - 2.3, { size: 1.0, minPx: 5, fill: INK, align: 'center' });
    }
    if (!S.labelsOn() || g.px < 6) return;
    g.rect(mx - 15.5, my - mr - 4.9, 31, 1.7, { fill: C.paper, stroke: INK, lw: 'hair' });
    g.text('sand grains (tan), water films on the grains (blue), oil filling the pores (olive)', mx, my - mr - 4.05, { size: 0.8, fill: INK, align: 'center', baseline: 'middle' });
  });
  S.back({ z: -76, name: 'deep inset lettering', bbox: [-322, -411, 302, -245], minPx: 2.2 }, function (g) {
    function T(s, h, D, size, o) { g.text(s, dx(h), dy(D), Object.assign({ size: size, minPx: 5, fill: INK, align: 'center', baseline: 'middle', alpha: 0.75, spacing: 0.1 }, o)); }
    T('QUATERNARY: glacial clays and sands', -3600, 320, 2.2); T('TERTIARY MUDSTONES', -3300, 1000, 4, { alpha: 0.5 }); T('Balder tuff', -4600, 1665, 1.3, { minPx: 7 }); T('PALEOCENE SANDS', -3300, 1790, 2.4);
    T('UPPER CRETACEOUS: the caprock', -3000, 2250, 3.2); T('KIMMERIDGE CLAY: source rock and seal', -3900, 2900, 2.2, { fill: '#e9e2cf', rot: 0.09 });
    T('BRENT GROUP SANDSTONE: the reservoir', -3100, tb(-3100) + 120, 2.6, { rot: 0.105 }); T('DUNLIN SHALE', -2600, tb(-2600) + 340, 2.2, { fill: '#e9e2cf', rot: 0.105 }); T('STATFJORD SANDSTONE', -1700, tb(-1700) + 520, 2.2, { rot: 0.105 }); T('TRIASSIC RED BEDS', 500, 3420, 2.6, { fill: '#f3e3d3' });
    T('the "kitchen": Kimmeridge Clay hot and deep enough to make oil', 3900, 3080, 2.0, { fill: '#e9e2cf' }); T('MAIN BOUNDING FAULT (throw about 700 m)', faultH(2300) - 260, 2300, 1.3, { rot: -0.96, minPx: 6, halo: true });
    T('OIL', 150, 2740, 1.6, { fill: '#f1ead6', minPx: 7 }); T('WATER', -1500, 2990, 1.4, { minPx: 7, rot: 0.105 });
    T('gas-oil contact 2,660 m', 1900, 2660, 0.8, { minPx: 7, align: 'left' }); T('oil-water contact 2,780 m', -1250, 2765, 0.8, { minPx: 7, align: 'right' });
    T('base Cretaceous unconformity', -5300, 2640, 1.0, { minPx: 7 }); T('tunnel valley cut by ice-age meltwater', -2400, 520, 1.1, { minPx: 7 });
    T('wells not to scale: the real hole is 31 cm across', 2600, 1300, 1.3, { minPx: 7 });
    // round 3: migration from the kitchen, up the carrier beds and the fault into the crest of the trap
    [[4300, 3200, 2600, 3120, 1500, 2690], [3600, 3300, 2400, 3260, 1450, 2760]].forEach(function (m, k) {
      var x0 = dx(m[0]), y0 = dy(m[1]), x1 = dx(m[4]), y1 = dy(m[5]), cx = dx(m[2]), cy = dy(m[3]);
      g.quad(x0, y0, cx, cy, x1, y1, { stroke: '#e9d27a', lw: 'obj', dash: [6, 4], alpha: 0.9 });
      var ax = x1 - cx, ay = y1 - cy, L = Math.hypot(ax, ay); ax /= L; ay /= L;
      g.poly([x1, y1, x1 - ax * 1.4 - ay * 0.6, y1 - ay * 1.4 + ax * 0.6, x1 - ax * 1.4 + ay * 0.6, y1 - ay * 1.4 - ax * 0.6], '#e9d27a');
    });
    T('oil migrating up-dip from the kitchen, for 60 million years', 3000, 3330, 1.1, { minPx: 6, fill: '#f3e9b5', rot: 0.05 });
    // depth ruler down the left margin: every 250 m, with rock temperature
    g.rect(-320, -410, 7.5, 164, { fill: C.paper, alpha: 0.85 }); g.line(-312.5, -410, -312.5, -246, { stroke: INK, lw: 'fine' });
    for (var D = 250; D <= 3500; D += 250) { g.line(-314.5, dy(D), -312.5, dy(D), { stroke: INK, lw: 'fine' }); g.text(D + ' m', -315, dy(D), { size: 1.25, minPx: 5, fill: INK, align: 'right', baseline: 'middle' }); if (D % 500 === 0) g.text(Math.round(6 + D * 0.035) + ' °C', -311.5, dy(D), { size: 1.0, minPx: 6, fill: '#8a3b2a', align: 'left', baseline: 'middle' }); }
  });

  /* ---- break band: torn paper, legend ---- */
  S.front({ z: 5, name: 'break band', bbox: [-322, -248, 302, -230] }, function (g) {
    g.path(function (c) { var x, k = 0; c.moveTo(-322, -233.5); for (x = -322; x <= 302; x += 3, k++) c.lineTo(x, -233.5 + (k % 2 ? 1.5 : -1.5) + 0.8 * XS.hash(k, 4)); for (x = 302, k = 0; x >= -322; x -= 3, k++) c.lineTo(x, -244.5 + (k % 2 ? 1.5 : -1.5) + 0.8 * XS.hash(k, 9)); c.closePath(); }, { fill: C.paper, stroke: INK, lw: 'obj' });
    g.text('SCALE CHANGE: below this line 1 m on the drawing = 20 m of rock', 0, -239, { size: 3.0, minPx: 4, fill: INK, align: 'center', baseline: 'middle', spacing: 0.12, weight: 600 });
    g.text('true scale above  ·  1:20 below  ·  240 m to 3,520 m beneath the sea', 0, -242.6, { size: 1.5, minPx: 6, fill: INK, align: 'center', baseline: 'middle', alpha: 0.7 });
  });

  /* ---- well paths in the inset ---- */
  var WELLS = [
    { n: 'WI-1', x: -6.9, p: [[0, 240], [0, 500], [-120, 900], [-1200, 2900], [-1290, 3060]], col: C.treeW, kind: 'wi' },
    { n: 'WI-2', x: -4.6, p: [[0, 240], [0, 450], [-90, 850], [-900, 2860], [-950, 2980]], col: C.treeW, kind: 'wi' },
    { n: 'P-3H', x: -2.3, p: [[0, 240], [0, 600], [-10, 1900], [-100, 2700], [-40, 2748], [60, 2750], [500, 2750]], col: C.treeP, kind: 'p' },
    { n: 'P-1', x: 0, p: [[0, 240], [0, 2000], [15, 2726], [25, 2990]], col: C.treeP, kind: 'p' },
    { n: 'P-9', x: 2.3, p: [[0, 240], [0, 450], [54, 692], [734, 2150]], col: C.fire, kind: 'd', plan: [[734, 2150], [1000, 2700], [1034, 2772]] },
    { n: 'P-4', x: 4.6, p: [[0, 240], [0, 500], [60, 800], [600, 2740], [640, 2860]], col: C.treeP, kind: 'p' },
    { n: 'P-2', x: 6.9, p: [[0, 240], [0, 400], [100, 800], [900, 2720], [960, 2850]], col: C.treeP, kind: 'p' },
    { n: 'GI-1', x: 9.2, p: [[0, 240], [0, 400], [130, 820], [1050, 2625], [1080, 2665]], col: C.treeG, kind: 'gi' }
  ];
  var FAINT = [[[0, 240], [0, 420], [-200, 900], [-1900, 2900], [-1960, 3000]], [[0, 240], [0, 480], [-160, 900], [-1500, 2880]], [[0, 240], [0, 520], [-60, 1000], [-560, 2800]], [[0, 240], [0, 430], [150, 800], [1400, 2640]], [[0, 240], [0, 460], [90, 900], [330, 2760]], [[0, 240], [0, 380], [300, 800], [2500, 3150], [2900, 3350]]];
  function wp(p) { return p.map(function (q) { return [dx(q[0]), dy(q[1])]; }); }
  R.WELLS = WELLS; R.wellPath = function (i) { return wp(WELLS[i].p); };
  R.BIT = [dx(734), dy(2150)];
  function atD(p, D) { for (var i = 1; i < p.length; i++) if (p[i][1] >= D && p[i - 1][1] < D) { var k = (D - p[i - 1][1]) / (p[i][1] - p[i - 1][1]); return [lerp(p[i - 1][0], p[i][0], k), D]; } return null; }
  S.back({ z: -74, name: 'deep wells', bbox: [-100, -411, 160, -245] }, function (g) {
    var lw = { lwWorld: 0.3, minLw: 1.1 };
    g.push(); g.ctx.globalAlpha = 0.4; FAINT.forEach(function (p) { g.spline(wp(p), { stroke: '#22303f', lwWorld: 0.2, minLw: 0.8 }); }); g.pop();
    WELLS.forEach(function (w) {
      var pts = wp(w.p);
      g.spline(pts, { stroke: INK, lwWorld: 0.42, minLw: 1.8 }); g.spline(pts, { stroke: w.col, lwWorld: 0.26, minLw: 0.9 });
      if (w.plan) g.polyline(wp(w.plan), { stroke: w.col, lwWorld: 0.2, minLw: 1, dash: [4, 4] });
      // casing shoes: 20-in at 520 m, 13 3/8-in at 1,750 m, 9 5/8-in at top reservoir
      if (g.px > 3) [520, 1750].concat(w.kind === 'd' ? [] : [w.p[w.p.length - 2][1] - 40]).forEach(function (D) { var q = atD(w.p, D); if (!q) return; var x = dx(q[0]), y = dy(q[1]); g.poly([x - 0.55, y, x - 0.15, y + 0.5, x - 0.15, y], INK); g.poly([x + 0.55, y, x + 0.15, y + 0.5, x + 0.15, y], INK); });
      // perforations: ticks along the liner in the pay
      if (g.px > 5 && w.kind !== 'd') { var a = pts[pts.length - 2], b = pts[pts.length - 1], k, nx = -(b[1] - a[1]), ny = b[0] - a[0], L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L; for (k = 0.15; k < 1; k += 0.12) { var x0 = lerp(a[0], b[0], k), y0 = lerp(a[1], b[1], k); g.line(x0 - nx * 0.45, y0 - ny * 0.45, x0 + nx * 0.45, y0 + ny * 0.45, { stroke: INK, lw: 'fine' }); } }
      var e = pts[pts.length - 1]; g.text(w.n, e[0] + (w.kind === 'wi' ? -0.8 : 0.8), e[1] - 1.0, { size: 0.9, minPx: 6, fill: INK, align: w.kind === 'wi' ? 'right' : 'left', halo: true });
    });
  });
  // moving things in the inset: the bit, mud markers along P-9, fluid arrows
  S.mid({ z: 5, name: 'deep animation', bbox: [-70, -411, 110, -245], minPx: 2.5 }, function (g, t) {
    var d = R.drill(S), p9 = wp(WELLS[4].p), flare = S.actionRunning('flare') && S.actionTime('flare') < 50;
    if (d.pump > 0.05) { K.pipeFlow(g, p9, { speed: 2 * d.pump, color: '#e7dfcf', size: 0.13, dash: 0.5, gap: 2.2 }); K.pipeFlow(g, p9.slice().reverse(), { speed: 1.1 * d.pump, color: '#2f2823', size: 0.16, dash: 0.3, gap: 1.7 }); }
    g.circle(R.BIT[0], R.BIT[1], 0.42 + 0.2 * (d.rot > 0 ? Math.abs(sin(t * 4)) : 0), { fill: C.fire, stroke: INK, lw: 'fine' });
    if (g.px > 4 && !flare) {
      var k = (t * 0.25) % 1, i;
      function arrow(x, y, ax, ay, col) { g.line(x, y, x + ax, y + ay, { stroke: col, lw: 1.4 }); g.poly([x + ax * 1.35, y + ay * 1.35, x + ax - ay * 0.35, y + ay + ax * 0.35, x + ax + ay * 0.35, y + ay - ax * 0.35], col); }
      for (i = 0; i < 3; i++) { arrow(dx(-930 + i * 150) + k * 1.6, dy(2890 - i * 16) + k * 0.17, 1.6, 0.17, '#2c6fd0'); arrow(dx(-1260 + i * 140) + k * 1.6, dy(3030 - i * 15) + k * 0.17, 1.6, 0.17, '#2c6fd0'); }
      [[600, 2740], [900, 2720], [25, 2760], [250, 2750]].forEach(function (q, j) { arrow(dx(q[0]) - 2.6 + k * 1.2, dy(q[1]) - 0.5, 0.9, 0.1, '#1f3b22'); arrow(dx(q[0]) + 2.8 - k * 1.2, dy(q[1]) + 0.1, -0.9, 0, '#1f3b22'); });
      arrow(dx(1065), dy(2590) - k * 0.8, 0.12, -0.9, '#a8780a');
      // lift-gas beads rising in the producers' tubing above 2,000 m
      [3, 5, 6].forEach(function (wi) { K.pipeFlow(g, wp(WELLS[wi].p).slice(0, 3).reverse(), { speed: 2.4, color: C.gas, size: 0.14, dash: 0.2, gap: 2.6 }); });
    }
  });

  /* ---- true-scale foundations in the soil: piles, pile sleeves, conductors below the mudline, cuttings pile ---- */
  S.back({ z: -70, name: 'piles + conductors in soil', bbox: [-62, -246, 62, -117] }, function (g) {
    var c = g.ctx;
    // piles (84-in) from the sleeve tops to tip -225, paler tubes with a disturbed halo
    [-58.5, -55.2, -48.6, 48.6, 55.2, 58.5].forEach(function (x) { g.rect(x - 1.5, -225.5, 3.0, 85.5, { fill: '#ffffff', alpha: 0.07 }); g.rect(x - 1.065, -225, 2.13, 85, { fill: '#8c949a', stroke: INK, lw: 'fine', alpha: 0.8 }); g.poly([x - 1.065, -225, x + 1.065, -225, x, -226.2], { fill: '#8c949a', stroke: INK, lw: 'hair' }); });
    // conductors (30-in) to the shoe at -215, then the next casing as a thinner line to the break
    R.COND.forEach(function (x, i) { if (i === 4) return; g.rect(x - 0.38, -215, 0.76, 75, { fill: '#9a8f86', stroke: INK, lw: 'hair', alpha: 0.85 }); g.poly([x - 0.6, -215, x - 0.38, -215, x - 0.38, -214.2], INK); g.poly([x + 0.6, -215, x + 0.38, -215, x + 0.38, -214.2], INK);
      c.beginPath(); c.moveTo(x, -215); c.bezierCurveTo(x, -224, 1.15 + (i - 3.5) * 0.12, -226, 1.15 + (i - 3.5) * 0.1, -233); g.paint({ stroke: '#3b4046', lwWorld: 0.3, minLw: 0.8 }); });
    // slot 5, sectioned: conductor wall, cement, 20-in, cement, 13 3/8-in, mud annulus, drill pipe
    var x = R.WELLX;
    g.rect(x - 0.38, -215, 0.76, 75, { fill: '#cfcfc6', stroke: INK, lw: 'fine' }); g.rect(x - 0.254, -233, 0.508, 93, { fill: '#cfcfc6', stroke: INK, lw: 'hair' }); g.rect(x - 0.17, -233, 0.34, 93, { fill: C.mudRet, stroke: INK, lw: 'hair' });
    g.rect(x - 0.38, -215, 0.05, 75, C.cut); g.rect(x + 0.33, -215, 0.05, 75, C.cut); g.poly([x - 0.6, -215, x - 0.38, -215, x - 0.38, -214.2], INK); g.poly([x + 0.6, -215, x + 0.38, -215, x + 0.38, -214.2], INK);
    g.line(x, -233, x, -140, { stroke: '#8a9299', lwWorld: 0.127, minLw: 0.8 });
  });
  S.back({ z: -28, name: 'cuttings pile + mudmats', bbox: [-60, -141, 60, -133] }, function (g) {
    g.path(function (c) { c.moveTo(-24, -140); c.quadraticCurveTo(-12, -137.6, -4, -135.4); c.quadraticCurveTo(1, -134.2, 6, -135.3); c.quadraticCurveTo(15, -137.8, 26, -140); c.closePath(); }, { fill: '#33363a', stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(-8, -136.6); c.quadraticCurveTo(0, -134.6, 6, -135.6); c.quadraticCurveTo(0, -135.3, -8, -136.6); }, { fill: '#5a5e63' });
    if (g.px > 6) { [-23.5, -21, 24, 25.6].forEach(function (x) { g.ellipse(x, -139.9, 0.9, 0.12, '#e9ecea'); }); }
    [[-58, -46], [46, 58]].forEach(function (m) { g.rect(m[0], -140, 12, 0.4, { fill: '#4d5a58', stroke: INK, lw: 'fine' }); }); [-17.3, 17.3].forEach(function (x) { g.rect(x - 3, -140, 6, 0.4, { fill: '#4d5a58', stroke: INK, lw: 'fine' }); });
  });
});
