/* ============================================================================================
   ROMAN BATH HOUSE — a composite Campanian town bath, c. AD 150 (see dossiers/baths.md)
   main.js : shared namespace XS.sc_baths (ALL geometry), sky/distance, geology, drains, cut walls,
             floors + hypocausts + suspensura, vaults and roofs (poché), room shells, nav floors.
   Parts   : z-street (Z1-Z6) · z-palaestra (Z7-Z10, cistern) · z-men (Z11-Z16) · z-service (Z18, Z27, plumbing)
             z-women (Z19-Z22) · mech-heat (gas, overlay) · stories · actions · labels (generated)
   Units metres, y up. y=0 palaestra court / pavements. x=0 outer face of the main street facade.
   ============================================================================================ */
(function () {
  var K = XS.kit, M = XS.mat, INK = XS.INK;
  var B = XS.sc_baths = {
    CARR: -0.30, GL: 0, PF: 0.15, FFL: 0.45, SUSP: 0.15, PIT: -1.70, FOOT: 0.296,
    /* cross-walls: [x0, x1, base, top, [[doorY0, doorY1]...]]  (dossier 2.1; tops trimmed to meet the roofs) */
    W: {
      rear: [-16.0, -15.4, -0.8, 6.2, []], 0: [-9.6, -9.0, -0.8, 6.3, [[0, 2.7], [4.2, 5.3]]], 1: [0, 0.6, -0.8, 6.9, [[0.15, 3.05], [4.6, 5.6]]],
      2: [5.4, 6.0, -0.8, 7.0, []], 3: [9.6, 10.2, -0.8, 7.0, [[5.12, 5.45]]], 4: [14.6, 15.2, -0.8, 4.9, [[0.15, 2.25]]],
      5: [54.8, 55.4, -0.8, 5.6, [[0.15, 2.65]]], 6: [59.2, 59.8, -0.8, 7.9, [[0.45, 2.55]]], 7: [71.0, 71.8, -0.8, 7.9, [[0.45, 2.45]]],
      8: [77.8, 78.6, -1.4, 5.6, []], 9: [84.2, 84.9, -1.4, 5.6, [[-0.55, -0.10], [0.45, 2.35]]], 10: [89.3, 90.0, -1.4, 6.0, []],
      11: [106.0, 106.8, -1.7, 8.2, [[-0.80, 0.85]]], 12: [119.2, 120.0, -1.7, 6.8, [[-0.80, 0.85]]],
      13: [127.8, 128.5, -1.4, 6.4, [[-0.60, -0.10], [0.45, 2.35]]], 14: [133.3, 133.9, -1.4, 6.2, [[0.45, 2.35]]],
      15: [141.3, 141.9, -0.8, 6.0, [[0.45, 2.45]]], 16: [144.3, 144.9, -0.8, 4.3, [[0.15, 2.45]]], 17: [152.4, 153.0, -0.6, 3.2, []]
    },
    /* rooms: x0, x1, floor, spr (springing / wall top), crown (dossier 2.2) */
    R: {
      shop: [-15.4, -9.6, 0, 3.3, 6.0], vest: [0.6, 5.4, 0.15, 2.6, 3.4], apt: [0.6, 5.4, 3.9, 6.4, 6.4], wheel: [6.0, 9.6, 0, 7.0, 7.6],
      latr: [10.2, 14.6, 0.15, 3.2, 3.6], sport: [15.2, 18.8, 0.15, 3.75, 4.5], court: [18.8, 51.2, 0, 0, 0], nat: [36, 48, -1.5, 0, 0],
      nport: [51.2, 54.8, 0.15, 3.75, 4.5], destr: [55.4, 59.2, 0.45, 4.2, 4.2], apod: [59.8, 71.0, 0.45, 3.5, 6.9], frig: [71.8, 77.8, 0.45, 3.9, 6.9],
      tepid: [78.6, 84.2, 0.45, 3.9, 6.7], lacon: [84.9, 89.3, 0.45, 4.85, 7.05], cald: [90.0, 106.0, 0.45, 4.3, 7.0], court2: [106.8, 119.2, -1.7, 5.6, 5.6],
      wcald: [120.0, 127.8, 0.45, 3.5, 5.6], wtepid: [128.5, 133.3, 0.45, 3.2, 5.6], wapod: [133.9, 141.3, 0.45, 3.2, 5.4], wcorr: [141.9, 144.3, 0.15, 2.6, 3.2]
    },
    /* hypocausts: x0, x1, base at x0, base at x1 (floor slopes DOWN toward each furnace) */
    H: { H1: [90.0, 106.0, -0.60, -0.75], H2: [84.9, 89.3, -0.75, -0.75], H3: [78.6, 84.2, -0.60, -0.65], H4: [120.0, 127.8, -0.75, -0.60], H5: [128.5, 133.3, -0.60, -0.60] },
    /* pools: x0, x1, bottom, rim, normal level */
    POOL: { nat: [36, 48, -1.5, 0, -0.08], frig: [72.6, 77.0, -0.85, 0.45, 0.35], alv: [103.4, 105.8, 0.50, 1.10, 1.02], walv: [120.2, 122.0, 0.50, 1.05, 0.97], wcold: [138.6, 141.1, -0.35, 0.75, 0.65], cist: [21, 27, -4.1, -1.0, -2.9] },
    /* tanks (men's set A; women's B mirrored about x=113: x' = 226 - x) */
    TANK: { cold: [111.6, 114.4, 3.40, 5.00], tepA: [107.0, 108.2, 1.40, 3.20], hotA: [108.6, 110.1, 0.35, 2.55], tower: [-2.75, -1.45, 5.6, 6.4], wheel: [10.2, 11.5, 4.4, 5.3] },
    WHEEL: { cx: 7.9, cy: 4.9, r: 1.5, drum: 0.5, stage: 3.2, shaft: [7.3, 8.5] },
    FURN: { A: 110.4, B: 115.6, C: 88.8 },
    col: { ink: '#1b2433', soot: '#2e2925', terra: '#c8683c', terraSh: '#9a4a2a', sig: '#d79a86', stucco: '#f1ebdd', stuccoSh: '#d6cdb8', red: '#a8322a', ochre: '#e0b04a', black: '#26242a', blue: '#3f6fb0', green: '#5f8f55',
      marble: '#ece8e2', vein: '#c9c3ba', basalt: '#3b3f46', bronze: '#b98a3e', bronzeOld: '#6f6a45', lead: '#8b9096', leadHi: '#b5babf', wCold: '#6fb7c9', wNat: '#63b1a8', wHot: '#8fc3b4', wDrain: '#7a8f86',
      lava: '#565c66', tuffWall: '#cbb892', reveal: '#4c4038', sky1: '#a9d3e8', sky2: '#cfe8f0', signinumFloor: '#cf8f7a' },
    d1: function (x) { return -1.90 - (104 - x) / 200; },       /* main drain invert, falls left */
    d2: function (x) { return -1.90 - (x - 120.5) / 200; },     /* women's/service drain, falls right */
    hypBase: function (h, x) { var H = B.H[h]; return H[2] + (H[3] - H[2]) * (x - H[0]) / (H[1] - H[0]); },
    mir: function (x) { return 226 - x; },
    /* --- drawing helpers shared by all parts --- */
    wall: function (g, w, mat) {                                 /* a cut cross-wall with its door gaps and brick lintels */
      var y = w[2], ops = w[4], i, ww = w[1] - w[0];
      for (i = 0; i < ops.length; i++) { K.wall(g, w[0], y, ww, ops[i][0] - y, mat || 'stone'); y = ops[i][1]; }
      K.wall(g, w[0], y, ww, w[3] - y, mat || 'stone');
      for (i = 0; i < ops.length; i++) if (ops[i][1] - ops[i][0] > 1.2) K.wall(g, w[0], ops[i][1], ww, 0.25, 'brick');
    },
    ridgeRoof: function (g, x0, x1, crown, ridge) {              /* barrel vault cut ALONG its crown: concrete, light fill, tiles */
      g.rect(x0, crown + 0.45, x1 - x0, ridge - crown - 0.55, { fill: '#b9b09c', stroke: INK, lw: 'fine' });
      if (g.px > 14) { var c = g.ctx, x; c.beginPath(); for (x = Math.ceil(g.visX0(x0) / 0.5) * 0.5; x < g.visX1(x1); x += 0.5) { c.moveTo(x + 0.1, crown + 0.6 + XS.hash(x, 3) * (ridge - crown - 0.9)); c.arc(x, crown + 0.6 + XS.hash(x, 3) * (ridge - crown - 0.9), 0.07, 0, 6.3); } g.paint({ stroke: '#8f887c', lw: 'hair' }); }
      K.wall(g, x0, crown, x1 - x0, 0.45, 'concrete');
      g.rect(x0, ridge - 0.1, x1 - x0, 0.1, { cut: 'tile', lw: 'cut' });
      if (g.px > 18) { var c2 = g.ctx, xx; c2.beginPath(); for (xx = Math.ceil(g.visX0(x0) / 0.45) * 0.45; xx < g.visX1(x1); xx += 0.45) { c2.moveTo(xx + 0.09, ridge); c2.arc(xx, ridge, 0.09, 0, Math.PI); } g.paint({ fill: B.col.terra, stroke: INK, lw: 'hair' }); }
    },
    slopeRoof: function (g, x0, y0, x1, y1, th) {                /* a pitched roof cut across its slope: rafter + tile course */
      th = th || 0.16; g.poly([x0, y0, x1, y1, x1, y1 - 0.14, x0, y0 - 0.14], { fill: M.timber.base, stroke: INK, lw: 'fine' });
      g.poly([x0, y0, x1, y1, x1, y1 + th, x0, y0 + th], { cut: 'tile', lw: 'cut' });
      if (g.px > 18) { var n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.45), i; for (i = 0; i <= n; i++) g.circle(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n + th, 0.07, { fill: B.col.terra, stroke: INK, lw: 'hair' }); }
    },
    vaultBack: function (g, x0, x1, spr, crown, col) {           /* far half of a long barrel vault, seen from inside */
      g.rect(x0, spr, x1 - x0, crown - spr, col); var i, n = 7, c = g.ctx;
      for (i = 1; i <= 3; i++) g.rect(x0, spr + (crown - spr) * Math.sin(i * 0.39), x1 - x0, (crown - spr) * (1 - Math.sin(i * 0.39)), { fill: '#1b2433', alpha: 0.045 });
      if (g.px > 7) { c.beginPath(); for (i = 0; i < n; i++) { var y = spr + (crown - spr) * Math.sin(i / n * Math.PI / 2); c.moveTo(x0, y); c.lineTo(x1, y); } g.paint({ stroke: XS.col.shade(col, -0.22), lw: 'hair' }); }
    },
    tubuli: function (g, x, y0, y1) {                            /* 0.2 m heated-wall lining in section: box tiles + plaster */
      g.rect(x, y0, 0.2, y1 - y0, { fill: '#5a3a2c', stroke: INK, lw: 'fine' }); g.rect(x, y0, 0.03, y1 - y0, B.col.terra); g.rect(x + 0.13, y0, 0.03, y1 - y0, B.col.terra); g.rect(x + 0.16, y0, 0.04, y1 - y0, B.col.stucco);
      if (g.px > 26) { var c = g.ctx, y; c.beginPath(); for (y = y0 + 0.3; y < y1; y += 0.3) { c.moveTo(x, y); c.lineTo(x + 0.16, y); } g.paint({ stroke: B.col.terra, lw: 'fine' }); }
    },
    doorBack: function (g, x, y, w, h, curtain) {                /* a door in a back wall: dark arched opening */
      w = w || 1.0; h = h || 2.0; g.path(function (c) { c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y + h - w / 2); c.arc(x, y + h - w / 2, w / 2, Math.PI, 0, true); c.lineTo(x + w / 2, y); c.closePath(); }, { fill: '#3a302c', stroke: INK, lw: 'obj' });
      if (curtain) g.path(function (c) { c.moveTo(x - w / 2, y + h - w / 2); c.lineTo(x - w / 2, y + 0.1); c.quadraticCurveTo(x - w * 0.2, y + 0.5, x - w * 0.1, y + h - 0.1); c.closePath(); }, { fill: curtain, stroke: INK, lw: 'hair' });
    },
    spout: function (g, x0, y0, x1, y1, w, col, t, seed) {       /* a falling jet of water: parabola from a spout to a pool */
      var c = g.ctx, i, n = 10, wob = 0.03 * Math.sin((t || 0) * 9 + (seed || 0)); c.beginPath();
      for (i = 0; i <= n; i++) { var u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u * u; if (i) c.lineTo(x + wob * u, y); else c.moveTo(x, y); }
      g.paint({ stroke: col || '#d9f0f4', lw: Math.max(1, (w || 0.05) * g.px), cap: 'round' });
    },
    seq: function (S, id) { return S.actionRunning(id) ? S.actionTime(id) : -1; }
  };
  /* a patch where the wall plaster has fallen (round 2): jagged torn edge with plaster thickness, then the heating lining behind.
     kind 'tubuli' = box-flue faces with combed keying; 'mammatae' = flat tiles held off the wall by nipple spacers. floorY: chips below */
  B.plasterHole = function (g, x0, y0, x1, y1, kind, floorY, seed) {
    var n = 22, i, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2, ry = (y1 - y0) / 2, out = [], inn = [], c = g.ctx, x, y;
    for (i = 0; i < n; i++) { var a = i / n * XS.TAU, j = 0.78 + 0.3 * XS.hash(i, seed), k = Math.pow(Math.abs(Math.cos(a)), 0.6) * (Math.cos(a) < 0 ? -1 : 1), m = Math.pow(Math.abs(Math.sin(a)), 0.6) * (Math.sin(a) < 0 ? -1 : 1);
      out.push(cx + rx * k * j * 1.08, cy + ry * m * j * 1.08); inn.push(cx + rx * k * j * 0.9, cy + ry * m * j * 0.9); }
    g.poly(out, { fill: '#cbbd9c', stroke: '#8f8165', lw: 'hair' });                       /* the torn plaster: rough brown coat showing at the edge */
    g.push(); g.clip(function (c) { c.moveTo(inn[0], inn[1]); for (i = 2; i < inn.length; i += 2) c.lineTo(inn[i], inn[i + 1]); c.closePath(); });
    g.rect(x0 - 0.2, y0 - 0.2, x1 - x0 + 0.4, y1 - y0 + 0.4, '#3a2a24');                    /* the dark cavity / wall core */
    if (kind === 'tubuli') { for (x = x0 - 0.1; x < x1 + 0.1; x += 0.2) for (y = y0 - 0.1 + ((x * 5 | 0) % 2) * 0.15; y < y1 + 0.2; y += 0.3) { g.rect(x + 0.012, y + 0.012, 0.176, 0.276, { fill: B.col.terra, stroke: INK, lw: 'hair' });
        if (g.px > 24) { c.beginPath(); for (var q = 0.03; q < 0.18; q += 0.035) { c.moveTo(x + q, y + 0.04); c.lineTo(x + q + 0.02, y + 0.26); } g.paint({ stroke: B.col.terraSh, lw: 'hair' }); } } }
    else { for (x = x0 - 0.1; x < x1 + 0.1; x += 0.3) for (y = y0 - 0.1; y < y1 + 0.2; y += 0.3) { g.rect(x + 0.015, y + 0.015, 0.27, 0.27, { fill: B.col.terra, stroke: INK, lw: 'hair' }); g.shade(x + 0.2, y + 0.015, 0.085, 0.27, 0.12);
        if (g.px > 18) g.dots([x + 0.05, y + 0.05, x + 0.25, y + 0.05, x + 0.05, y + 0.25, x + 0.25, y + 0.25], 0.025, { fill: '#e4a07c', stroke: INK, lw: 'hair' }); } }
    g.shade(x0 - 0.2, y1 - 0.12, x1 - x0 + 0.4, 0.4, 0.3); g.pop();                         /* the plaster lip shades the top of the hole */
    g.polyline(inn.reduce(function (a, v, i) { if (i % 2 === 0) a.push([v, inn[i + 1]]); return a; }, []).concat([[inn[0], inn[1]]]), { stroke: INK, lw: 'fine' });
    if (g.px > 16) { c.beginPath(); c.moveTo(x1 - rx * 0.1, y0 + ry * 0.2); c.lineTo(x1 + 0.25, y0 - 0.1); c.lineTo(x1 + 0.4, y0 - 0.32); c.moveTo(x0 + 0.05, y1 - ry * 0.3); c.lineTo(x0 - 0.22, y1 + 0.12); g.paint({ stroke: '#8f8165', lw: 'hair' }); }
    if (floorY != null && g.px > 12) for (i = 0; i < 5; i++) g.poly([cx - 0.3 + XS.hash(i, seed + 4) * 0.6, floorY, cx - 0.22 + XS.hash(i, seed + 4) * 0.6, floorY + 0.03 + 0.03 * XS.hash(i, 9), cx - 0.13 + XS.hash(i, seed + 4) * 0.6, floorY], { fill: '#e8dfca', stroke: INK, lw: 'hair' });
  };
  /* ---- people helpers. MODESTY RULE (dossier 5): nobody is nude; bathers wear a towel wrap / loincloth, women a long wrap ---- */
  var Cc = XS.costume, WRAP = ['#efe9da', '#cfe0e6', '#e6c070', '#e6bfc0', '#e9dfc8'], TUN = ['#e9dfc8', '#e9dfc8', '#8b6a48', '#8d8a84', '#4f6f96', '#6f8f5a', '#b5483a'], PAL = ['#b5483a', '#e2a93b', '#5f9f8a', '#7a4f8a', '#8b6a48'];
  function pk(a, s) { return a[Math.floor(XS.hash(s, 77) * a.length)]; }
  B.cos = {
    bather: function (s, o) { return Cc.bather(s, Object.assign({ garmentColor: pk(['#efe9da', '#e9dfc8', '#f4f1e8'], s), hairStyle: pk(['short', 'short', 'bald', 'curly', 'short'], s), beard: XS.hash(s, 5) > 0.72, hair: XS.hash(s, 6) > 0.85 ? '#b9b4aa' : undefined }, o)); },
    old: function (s, o) { return B.cos.bather(s, Object.assign({ hair: '#d8d5cc', hairStyle: XS.hash(s, 3) > 0.5 ? 'bald' : 'short', beard: true }, o)); },
    tunic: function (s, o) { return Cc.romanPleb(s, Object.assign({ garmentColor: pk(TUN, s) }, o)); },
    rich: function (s, o) { return Cc.romanPleb(s, Object.assign({ garmentColor: '#f1ebdd', stripe: '#6a2f5a', cape: XS.hash(s, 2) > 0.5 ? '#8b6a48' : undefined }, o)); },
    toga: function (s, o) { return Cc.romanCitizen(s, o); },
    slave: function (s, o) { return Cc.romanSlave(s, Object.assign({ garmentColor: pk(['#8d8a84', '#8b6a48', '#6f7f96', '#a89272'], s) }, o)); },
    att: function (s, o) { return Cc.romanSlave(s, Object.assign({ garmentColor: '#f1ebdd', belt: '#8b6a48' }, o)); },
    woman: function (s, o) { return Cc.romanWoman(s, Object.assign({ garmentColor: pk(PAL, s), hairStyle: 'bun', build: 0.88 + XS.hash(s, 9) * 0.05 }, o)); },
    womanB: function (s, o) { return Cc.romanWoman(s, Object.assign({ garmentColor: pk(WRAP, s), sleeves: 'none', shoes: 'none', barefoot: true, sash: null, hairStyle: 'bun', build: 0.88 + XS.hash(s, 9) * 0.05 }, o)); },
    maid: function (s, o) { return Cc.romanWoman(s, Object.assign({ garmentColor: pk(['#8d8a84', '#a89272', '#8b6a48'], s), hairStyle: 'ponytail', sash: null, shoes: 'none', barefoot: true, build: 0.86 }, o)); },
    boy: function (s, o) { return Cc.romanPleb(s, Object.assign({ garmentColor: pk(TUN, s), child: true, build: 0.56 + XS.hash(s, 4) * 0.12 }, o)); },
    boyB: function (s, o) { return Cc.bather(s, Object.assign({ child: true, build: 0.56 + XS.hash(s, 4) * 0.12, hairStyle: 'short' }, o)); },
    girl: function (s, o) { return Cc.romanWoman(s, Object.assign({ garmentColor: pk(WRAP, s), child: true, build: 0.55 + XS.hash(s, 4) * 0.1, hairStyle: 'ponytail', sash: null }, o)); },
    stoker: function (s, o) { return Cc.bather(s, Object.assign({ garmentColor: '#6b4a30', hat: 'bandana', hatColor: '#c9b28a', skin: pk(['#a86f47', '#8a5636', '#c68a5c'], s), bulk: 1.1 }, o)); },
    worker: function (s, o) { return Cc.romanSlave(s, Object.assign({ garmentColor: '#8b6a48', belt: '#3d2c22', shoes: '#6b4a2a', barefoot: false }, o)); },
    seller: function (s, o) { return Cc.romanPleb(s, Object.assign({ garmentColor: pk(['#c9a85a', '#8a9a62', '#b56a4a'], s), hat: 'bandana', hatColor: pk(['#b5483a', '#e2a93b', '#4f6f96'], s) }, o)); },
    sage: function (s, o) { return Cc.romanCitizen(s, Object.assign({ garmentColor: '#e6dcc6', beard: true, hair: '#9a968c' }, o)); },
    hood: function (s, o) { return Cc.romanPleb(s, Object.assign({ garmentColor: '#7d6a50', hat: 'hood', hatColor: '#6b5a44', cape: '#6b5a44' }, o)); }
  };
  /* P(S, x, y, pose, costume, facing, role, note, extra): one fixed person */
  B.P = function (S, x, y, pose, cos, f, role, note, ex) { var o = { at: [x, y], pose: pose, costume: cos, facing: f || (XS.hash(x, y) > 0.5 ? 1 : -1), role: role, note: note }; if (/Bather|Client|Bowls|player|Swimmer|Wrestler|Runner|Lady|Matron/.test(role || '')) o.hidden = B.closedHide(x); if (ex) for (var k in ex) o[k] = ex[k]; return S.person(o); };
  /* closing time (action A5): S.state.closed ramps 0 -> 1; each bather leaves when it passes his own threshold */
  B.closedHide = function (x) { var h = 0.05 + 0.9 * XS.hash(x * 7.3, 11); return function (t, S) { return S.state.closed > h; }; };
  /* cyc([[pose, seconds, prop?], ...], offset): a pose function that loops through a list */
  B.cyc = function (list, off) { var tot = 0, i; for (i = 0; i < list.length; i++) tot += list[i][1]; off = off || 0;
    return function (t) { var c = (t + off) % tot, i; for (i = 0; i < list.length; i++) { if (c < list[i][1]) break; c -= list[i][1]; } var e = list[Math.min(i, list.length - 1)]; return { pose: e[0], prop: e[2], facing: e[3] }; }; };
  /* heat colour ramp (dossier 4.11) */
  var RAMP = [[15, '#2f5fb5'], [20, '#2f9aa0'], [25, '#4fae5a'], [30, '#e6d23a'], [40, '#f08c2a'], [55, '#e8552a'], [100, '#d92a2a'], [200, '#b0183a'], [400, '#c0309a'], [800, '#ffd9e8']];
  B.RAMP = RAMP;
  B.heatCol = function (T) { if (T <= 15) return RAMP[0][1]; for (var i = 1; i < RAMP.length; i++) if (T <= RAMP[i][0]) return XS.col.mix(RAMP[i - 1][1], RAMP[i][1], (T - RAMP[i - 1][0]) / (RAMP[i][0] - RAMP[i - 1][0])); return RAMP[9][1]; };

  XS.registerScene({
    id: 'baths', title: 'Roman Bath House', subtitle: 'A town bath in Campania at the eighth hour, about AD 150',
    bounds: { x0: -18, y0: -8, x1: 156, y1: 18 }, nameSet: 'roman', maxPx: 160,
    home: { x: 76, y: 3, w: 46 },
    fit: { x: 69, y: 16 },         /* r4: whole-strip Fit: the building a third up the screen under the sky and Vesuvius, not centred on 60 m of bedrock */  /* r3: open on palaestra -> caldarium at readable zoom; Fit again shows the whole strip */
    parts: ['z-street.js', 'z-palaestra.js', 'z-men.js', 'z-service.js', 'z-women.js', 'mech-heat.js', 'stories.js', 'actions.js', 'labels.js', 'stories2.js', 'r3.js', 'r4.js', 'fx-fade.js'],
    background: function (g, view, t, S) {
      var d = S.state.dusk, r = S.state.rain, mix = XS.col.mix;
      K.sky(g, view, { y0: 0, y1: 24, top: mix(mix('#8fc3e0', '#8d9aa8', r * 0.7), '#1d2248', d), bottom: mix(mix('#d3ebf1', '#b5bcc0', r * 0.7), '#6a4f7a', d), bands: 3 });
      if (d > 0.4) { g.alpha(d); K.stars(g, view, { n: 90, cell: 160 }); g.alpha(1); }
      /* round 2: Vesuvius far off (after AD 79: the broken rim of Somma with a young cone inside), and the cut ground carried
         on to the edges of the screen so the overview is not a thin strip on empty paper */
      var vc = mix(mix('#9fb3c6', '#9aa2ac', r * 0.7), '#3a3860', d);
      g.path(function (c) { c.moveTo(48, 6); c.quadraticCurveTo(72, 9, 84, 17.5); c.lineTo(87, 18.6); c.lineTo(89.5, 17.2); c.lineTo(91.5, 18.9); c.lineTo(93.5, 19.6); c.lineTo(96, 18.8); c.lineTo(99, 19.8); c.lineTo(102, 18.1); c.quadraticCurveTo(116, 10.5, 140, 6); c.closePath(); }, { fill: vc });
      g.path(function (c) { c.moveTo(89.5, 17.2); c.lineTo(91.5, 18.9); c.lineTo(93.5, 19.6); c.lineTo(96, 18.8); c.lineTo(94.5, 17.6); c.lineTo(92.3, 17.0); c.closePath(); }, { fill: XS.col.shade(vc, -0.08) });
      var v = view;
      for (var i = 0; i < 6; i++) K.cloud(g, -30 + XS.loop(t, 520, i / 6) * 210, 15.5 + (i * 37 % 7), 7 + (i * 53 % 5), { seed: i + 2, color: mix(mix('#f6f7f2', '#8e949c', r), '#474a72', d) });
    },
    tour: /*TOUR*/[{"x": 76.0, "y": 5.0, "w": 46.0, "title": "A town bath, about AD 150", "text": "Not one real building but an honest composite: the plan and fittings of the two best-preserved baths at Pompeii, shown as they might have been seventy years on. Men enter on the left, women on the right, and the fires are in the middle."}, {"x": -2.0, "y": 2.5, "w": 22.0, "title": "The street", "text": "Water tower, fountain, stepping stones and a shop that sells everything a bather forgot. The fee at the door is a quadrans, the smallest coin there is."}, {"x": 10.5, "y": 1.5, "w": 13.0, "title": "Well, wheel and latrine", "text": "The old treadwheel that raised well-water before the aqueduct, and the many-seat latrine flushed by the baths' own waste water."}, {"x": 34.0, "y": 2.0, "w": 40.0, "title": "The palaestra", "text": "Exercise first: wrestling, ball games, weights and a swim in the open-air pool, until the bell says the water is hot."}, {"x": 65.0, "y": 3.2, "w": 22.0, "title": "Undress, scrape, plunge", "text": "The scraping room, the changing room with its open niches and watchful attendants, and the cold plunge under its painted dome."}, {"x": 83.5, "y": 3.0, "w": 14.0, "title": "Warm and dry heat", "text": "The tepidarium with its bronze cow-brazier and little giants, and the round laconicum whose heat is trimmed with a bronze disc on chains."}, {"x": 98.0, "y": 3.0, "w": 20.0, "title": "The hot room", "text": "Forty degrees and dripping. Cool water in the marble labrum at one end, the hot pool at the other, a floor you cannot stand on barefoot."}, {"x": 97.0, "y": 0.35, "w": 7.0, "title": "Under the floor", "text": "The hypocaust: fire gases wandering between hundreds of brick piers, then up through hollow tiles in the walls and out at the roof. Press \"Stoke the furnaces\" to watch the heat spread."}, {"x": 112.0, "y": 1.5, "w": 16.0, "title": "The engine room", "text": "Two furnaces, two stokers, three ranks of tanks. Cold feeds tepid, tepid feeds hot, and a bronze \"tortoise\" keeps the pool hot between fillings."}, {"x": 132.0, "y": 2.5, "w": 28.0, "title": "The women's baths", "text": "The same sequence in miniature, heated by the same furnace room, entered from the back street under a painted sign."}, {"x": -2.0, "y": 1.0, "w": 14.0, "title": "Where the water comes from", "text": "Aqueduct water rises in a lead pipe to the tank on top of the street tower, drops again under pressure to the street fountain and the baths' main, and runs on through the night. The old well and treadwheel are the reserve."}, {"x": 24.0, "y": -1.6, "w": 14.0, "title": "Rain into the cistern", "text": "Roof water runs down lead pipes into a vaulted cistern under the court. The main drain skirts it, behind the cut, carrying used bathwater towards the street, falling about one in two hundred."}, {"x": 12.3, "y": -0.4, "w": 10.0, "title": "Down the drain to the latrine", "text": "Every litre is used at least twice: the bathwater that leaves the pools runs on through the channel under the latrine seats, flushing it, and then out to the street sewer."}],
    build: function (S) {
      var C = B.col, W = B.W, R = B.R; S.B = B;
      S.state = { fire: 0.55, heat: 0, dusk: 0, rain: 0, wheelA: 0, wheelV: 0, alv: 1.02, boil: 2.40, tep: 3.00, cold: 4.80, frig: 0.35, nat: -0.08, walv: 0.97, wcold: 0.65, cist: -2.9, clip: 0.15, surge: 0, rush: 0, k1: 0, k2: 0, k3: 0, k4: 0, front: 999, ov: 0, lamps: 0, doorShut: 0, plugF: 0, wet: 0, closed: 0 };

      /* ============ DISTANCE (static, behind everything) ============ */
      S.back({ z: -95, name: 'distance', bbox: [-18, 0, 156, 15] }, function (g) {
        var c = g.ctx, x, i;
        g.path(function (c) { c.moveTo(14, 8); c.quadraticCurveTo(40, 12.6, 62, 13.6); c.quadraticCurveTo(74, 14.6, 84, 13.2); c.quadraticCurveTo(96, 14.9, 112, 13.4); c.quadraticCurveTo(140, 11.6, 157, 11.8); c.lineTo(157, 6); c.lineTo(14, 6); c.closePath(); }, { fill: '#a9bfd2' });
        g.rect(-19, 6.6, 24, 2.2, '#8fc0d2'); g.rect(-19, 8.75, 24, 0.06, '#d6ecf0');                         /* a strip of sea: the town is near a bay */
        [[-13, 7.6], [-6.5, 8.0]].forEach(function (s) { g.poly([s[0], s[1], s[0] + 0.9, s[1], s[0] + 0.1, s[1] + 1.1], '#f3efe2'); g.rect(s[0] - 0.3, s[1] - 0.14, 1.4, 0.14, '#7d6a58'); });
        g.path(function (c) { c.moveTo(-19, 6.9); c.quadraticCurveTo(-4, 6.6, 6, 8.2); c.quadraticCurveTo(30, 10.6, 62, 10.2); c.quadraticCurveTo(100, 9.4, 120, 10.6); c.quadraticCurveTo(140, 11.4, 157, 10.9); c.lineTo(157, 3); c.lineTo(-19, 3); c.closePath(); }, { fill: '#b9c9a2' });
        c.beginPath(); for (i = 0; i < 46; i++) { x = 8 + i * 3.1; var y0 = 7.2 + XS.hash(i, 4) * 1.6; if (XS.hash(i, 8) > 0.45) { c.moveTo(x, y0); c.lineTo(x + 2.4, y0 + 0.5); c.moveTo(x, y0 + 0.28); c.lineTo(x + 2.4, y0 + 0.78); } } g.paint({ stroke: '#93aa7c', lw: 'fine' });   /* vine rows */
        for (i = 0; i < 70; i++) g.circle(10 + XS.hash(i, 21) * 146, 6.4 + XS.hash(i, 22) * 2.6, 0.28 + XS.hash(i, 23) * 0.2, '#9fb28f');                 /* olives */
        g.rect(62, 9.2, 5.5, 1.3, '#e3d6b5'); g.rect(66, 9.2, 1.6, 2.3, '#e3d6b5'); g.poly([61.7, 10.5, 64.7, 11.2, 67.8, 10.5], '#c98f6c'); g.poly([65.8, 11.5, 66.8, 12, 67.8, 11.5], '#c98f6c');   /* villa with a tower */
        /* aqueduct arcade descending to the castellum by the town gate */
        for (i = 0; i < 31; i++) { x = 118.6 + i * 1.25; var ty = 10.3 + (x - 118) * 0.0237; g.rect(x, 8.4, 1.25, ty - 8.4, '#dcc9a0'); g.path(function (c) { c.moveTo(x + 0.2, 8.4); c.lineTo(x + 0.2, ty - 0.75); c.arc(x + 0.625, ty - 0.75, 0.425, Math.PI, 0, true); c.lineTo(x + 1.05, 8.4); c.closePath(); }, { fill: '#b9c9a2' }); }
        g.rect(115.6, 8.6, 3, 1.6, '#d9b991'); g.poly([115.3, 10.2, 117.1, 10.95, 118.9, 10.2], '#c98f6c'); g.rect(112.6, 8.4, 2.2, 3.2, '#d6c3a0'); g.rect(112.4, 11.6, 2.6, 0.3, '#c9b48e');
        /* the town behind: tiled roofs, shuttered windows, a small temple, cypresses */
        for (i = 0; i < 44; i++) { x = -18 + i * 4.05 + XS.hash(i, 31) * 1.5; var h = 5.2 + XS.hash(i, 32) * 3.4, w = 3.2 + XS.hash(i, 33) * 2.6; g.rect(x, 0, w, h, XS.col.mix('#e6d7b8', '#d9bfa0', XS.hash(i, 34))); g.poly([x - 0.3, h, x + w / 2, h + 0.7 + XS.hash(i, 35) * 0.5, x + w + 0.3, h], '#cf9a78');
          if (XS.hash(i, 36) > 0.3) g.rect(x + w * 0.3, h - 1.5, 0.6, 0.8, '#9c8870'); if (XS.hash(i, 37) > 0.6) g.rect(x + w * 0.65, h - 1.5, 0.6, 0.8, '#9c8870'); }
        g.rect(29.6, 5, 6.8, 3.6, '#eadfc6'); g.poly([29.3, 8.6, 33, 10.4, 36.7, 8.6], '#e2d3b4'); [30.3, 32.1, 33.9, 35.7].forEach(function (x) { g.rect(x - 0.22, 5, 0.44, 3.4, '#f3ecda'); });
        [[52.5, 9.6], [137, 9], [22, 8.6], [-17, 9.2]].forEach(function (p) { g.path(function (c) { c.moveTo(p[0] - 0.7, 3); c.quadraticCurveTo(p[0] - 0.9, p[1] - 2, p[0], p[1]); c.quadraticCurveTo(p[0] + 0.9, p[1] - 2, p[0] + 0.7, 3); c.closePath(); }, { fill: '#7d9a7a' }); });
      });

      /* ============ GEOLOGY, STREETS, VOIDS (back) ============ */
      S.back({ z: -80, name: 'strata', bbox: [-70, -60, 230, 0.1] }, function (g) {
        K.ground(g, g.view, 0, [{ to: -0.5, cut: 'topsoil' }, { to: -2.5, cut: 'clay' }, { to: -5, cut: 'sand' }, { to: -7.5, cut: 'rock' }, { to: -60, cut: 'bedrock' }], { x0: -70, x1: 230 });
        if (g.px < 30) { g.text('THE CUT GROUND: VOLCANIC SANDS, CLAY AND LAVA ROCK OF THE SARNO PLAIN', 69, -10.5, { px: 12, fill: '#cfcadc', align: 'center', font: 'display', spacing: 3 }); g.text('The bath stands on the ash of older eruptions: pumice lenses in the clay, lava rock below 5 m.', 69, -12.2, { px: 10, fill: '#a9a4b8', align: 'center' }); }
        var i, x;
        if (g.px > 9) for (i = 0; i < 90; i++) { x = -17 + XS.hash(i, 51) * 172; var y = -0.5 - XS.hash(i, 52) * 2; g.ellipse(x, y, 0.3 + XS.hash(i, 53) * 0.5, 0.07, { fill: '#e2d6b6', alpha: 0.7 }); }   /* pumice lenses */
        if (g.px > 14) for (i = 0; i < 60; i++) { x = -17 + XS.hash(i, 61) * 172; g.poly([x, -0.12 - XS.hash(i, 62) * 0.3, x + 0.16, -0.1 - XS.hash(i, 62) * 0.3, x + 0.1, -0.2 - XS.hash(i, 62) * 0.3], C.terra); }  /* sherds */
        /* older bath beneath the changing room: a robbed-out round base */
        g.path(function (c) { c.moveTo(61, -0.9); c.lineTo(61, -1.5); c.quadraticCurveTo(65, -1.75, 69, -1.5); c.lineTo(69, -0.9); c.lineTo(68.4, -0.9); c.lineTo(68.4, -1.3); c.quadraticCurveTo(65, -1.5, 61.6, -1.3); c.lineTo(61.6, -0.9); c.closePath(); }, { cut: 'stoneGrey', lw: 'fine' });
        if (g.px > 20) { K.amphora(g, 30, -1.1, { h: 0.5 }); g.dots([29.9, -0.62, 30.05, -0.6, 30.0, -0.66], 0.03, { fill: C.bronze }); }
      });
      S.back({ z: -70, name: 'drains', bbox: [-8, -3.9, 150.5, -1.2] }, function (g) {
        var d1 = B.d1, d2 = B.d2;
        g.poly([-4.9, d1(-4.9) - 0.12, 104.9, d1(104.9) - 0.12, 104.9, d1(104.9) + 0.58, -4.9, d1(-4.9) + 0.58], { fill: '#8d867a', stroke: INK, lw: 'fine' });
        g.poly([-4.9, d1(-4.9), 104.9, d1(104.9), 104.9, d1(104.9) + 0.5, -4.9, d1(-4.9) + 0.5], '#3d3835');
        g.poly([120.2, d2(120.2) - 0.12, 148.4, d2(148.4) - 0.12, 148.4, d2(148.4) + 0.58, 120.2, d2(120.2) + 0.58], { fill: '#8d867a', stroke: INK, lw: 'fine' });
        g.poly([120.2, d2(120.2), 148.4, d2(148.4), 148.4, d2(148.4) + 0.5, 120.2, d2(120.2) + 0.5], '#3d3835');
        g.rect(112.7, -2.3, 0.6, 0.6, { fill: '#3d3835', stroke: INK, lw: 'fine' }); g.poly([113.3, -2.2, 120.2, d2(120.2), 120.2, d2(120.2) + 0.3, 113.3, -1.95], '#3d3835');   /* boiler-room sump to D2 */
        /* branch drops: gullies, plugs, sluice */
        [[104.6, 0.45], [97.0, -1.05], [81.4, -1.05], [74.8, -0.85], [57.3, 0.3], [47.7, -1.8], [50.8, -0.1], [19.2, -0.1], [27.0, -1.6]].forEach(function (p) { g.rect(p[0] - 0.09, d1(p[0]) + 0.5, 0.18, p[1] - d1(p[0]) - 0.5, { fill: C.terraSh, stroke: INK, lw: 'hair' }); });
        [[121.0, 0.45], [124.5, -1.05], [130.9, -1.05], [139.8, -0.35]].forEach(function (p) { g.rect(p[0] - 0.09, d2(p[0]) + 0.5, 0.18, p[1] - d2(p[0]) - 0.5, { fill: C.terraSh, stroke: INK, lw: 'hair' }); });
        /* street sewers, end-on */
        [[-5.4, -2.60], [148.8, -2.40]].forEach(function (s) { g.path(function (c) { c.moveTo(s[0] - 0.6, s[1] - 0.25); c.lineTo(s[0] - 0.6, s[1] + 0.75); c.arc(s[0], s[1] + 0.75, 0.6, Math.PI, 0, true); c.lineTo(s[0] + 0.6, s[1] - 0.25); c.closePath(); }, { cut: 'rock', lw: 'cut' });
          g.path(function (c) { c.moveTo(s[0] - 0.35, s[1]); c.lineTo(s[0] - 0.35, s[1] + 0.75); c.arc(s[0], s[1] + 0.75, 0.35, Math.PI, 0, true); c.lineTo(s[0] + 0.35, s[1]); c.closePath(); }, { fill: '#2b2826' }); g.rect(s[0] - 0.35, s[1], 0.7, 0.22, '#5d6b5c'); });
        g.rect(148.4, -2.2, 0.3, 0.7, '#3d3835');
        if (g.px > 22) { K.rat(g, 30, d1(30) + 0.05, {}); K.rat(g, 30.6, d1(30.6) + 0.05, { size: 0.6 }); K.rat(g, -5.4, -2.36, {}); }
      });
      S.back({ z: -68, name: 'cold main', bbox: [-3, -1.4, 112, 0] }, function (g) {
        K.pipe(g, [[-1.6, 0], [-1.6, -0.6], [55.1, -0.6], [55.1, -1.18], [106.6, -1.18]], 0.1, { color: C.lead, every: 2.96, flanges: true });
        K.pipe(g, [[14.9, -0.1], [14.9, -0.45], [42, -0.45], [42, 0]], 0.08, { color: C.lead, every: 2.96, flanges: true });
        K.pipe(g, [[-2.1, -0.9], [-2.1, 0]], 0.15, { color: C.lead }); g.circle(-2.1, -0.9, 0.11, { fill: '#30333a', stroke: INK, lw: 'fine' });
        /* r3: the tower's down-pipe also feeds the street fountain (branch west at -0.6); the round stub is the town main seen end-on, running along the street */
        K.pipe(g, [[-1.6, -0.6], [-2.75, -0.6], [-2.75, 0]], 0.07, { color: C.lead }); g.circle(-1.6, -0.6, 0.06, { fill: C.lead, stroke: INK, lw: 'hair' });
        g.text('town main (end-on)', -2.1, -1.12, { size: 0.11, minPx: 60, align: 'center', fill: '#cfd6d9' });
        K.pipe(g, [[71.4, -1.18], [71.4, -0.8]], 0.06, { color: C.lead }); K.pipe(g, [[91.5, -1.18], [91.5, -0.95]], 0.05, { color: C.lead }); K.pipe(g, [[8.9, -0.6], [9.9, -0.6], [9.9, -0.1]], 0.06, { color: C.lead });
      });
      S.back({ z: -66, name: 'streets', bbox: [-9.2, -0.4, 153, 0.4] }, function (g) {
        g.rect(-7.5, -0.3, 4.2, 0.3, C.lava); g.rect(146.7, -0.3, 4.2, 0.3, C.lava); g.shade(-7.5, -0.08, 4.2, 0.08, 0.2); g.shade(146.7, -0.08, 4.2, 0.08, 0.2);
        g.rect(-7.5, -0.36, 4.2, 0.06, { fill: '#3f444d', stroke: INK, lw: 'fine' }); g.rect(146.7, -0.36, 4.2, 0.06, { fill: '#3f444d', stroke: INK, lw: 'fine' });
        if (g.px > 12) { var c = g.ctx; c.beginPath(); [-7.5, 146.7].forEach(function (x0) { for (var i = 0; i < 7; i++) { c.moveTo(x0 + 0.3 + i * 0.6, -0.3); c.lineTo(x0 + 0.5 + i * 0.6 + XS.hash(i, 7) * 0.2, 0); } }); g.paint({ stroke: '#3f444d', lw: 'hair' }); }
        [-6.2, -4.8, 148.6, 150.0].forEach(function (x) { g.rect(x - 0.07, -0.4, 0.14, 0.1, '#30343b'); });                   /* wheel ruts */
        [-6.9, -5.5, -4.1, 148.0, 149.6].forEach(function (x) { g.rrect(x - 0.4, -0.3, 0.8, 0.3, 0.06, { fill: '#6a707a', stroke: INK, lw: 'obj' }); g.light(x - 0.36, -0.06, 0.72, 0.04, 0.3); });
      });
      S.back({ z: -64, name: 'voids', bbox: [6, -7.1, 142, 0.5] }, function (g) {
        var c = g.ctx, i, P = B.POOL;
        /* well shaft through all the strata */
        g.rect(7.3, -7.2, 1.2, 7.2, '#26282d'); g.rect(7.3, -7.2, 0.12, 7.2, '#3a3d44'); g.rect(8.38, -7.2, 0.12, 7.2, '#3a3d44');
        if (g.px > 10) { c.beginPath(); for (i = 0; i < 24; i++) { c.moveTo(7.3, -0.3 * i - 0.2); c.lineTo(7.42, -0.3 * i - 0.2); c.moveTo(8.38, -0.3 * i - 0.35); c.lineTo(8.5, -0.3 * i - 0.35); } g.paint({ stroke: INK, lw: 'hair' }); }
        g.text('to water, c. 25 m ↓', 7.9, -6.6, { size: 0.16, minPx: 7, fill: '#cfd6d9', align: 'center' });
        /* latrine: void under the bench dropping to the channel */
        g.rect(10.2, -0.15, 0.55, 0.75, '#3d3835'); g.rect(10.45, B.d1(10.4), 0.3, -0.7 - B.d1(10.4), '#3d3835');   /* r4: seat cavity, then a narrow drop to D1 */
        /* natatio shell lining (pink signinum) and frigidarium basin (marble) */
        g.rect(P.nat[0], -1.5, 12, 1.5, C.sig); g.shade(P.nat[0], -1.5, 12, 1.5, 0.12);
        g.poly([72.6, 0.45, 72.6, 0.05, 72.95, 0.05, 72.95, -0.35, 73.3, -0.35, 73.3, -0.85, 76.3, -0.85, 76.3, -0.35, 76.65, -0.35, 76.65, 0.05, 77.0, 0.05, 77.0, 0.45], { fill: C.marble });
        g.shade(72.6, -0.85, 4.4, 1.3, 0.1); if (g.px > 14) { g.line(72.95, 0.05, 76.65, 0.05, { stroke: C.vein, lw: 'fine' }); g.line(73.3, -0.35, 76.3, -0.35, { stroke: C.vein, lw: 'fine' }); g.circle(74.8, -0.83, 0.07, { fill: C.bronze, stroke: INK, lw: 'hair' }); }
        g.rect(138.6, -0.35, 2.5, 1.1, C.stucco); g.shade(138.6, -0.35, 2.5, 1.1, 0.1);
        /* rain cistern: vaulted tank lined in pink mortar */
        /* r3: overflow channel O1 from the natatio rim to the latrine (behind the cistern shaft), then the latrine's own sewer channel */
        g.poly([35.6, -0.12, 14.45, -0.26, 14.45, -0.46, 35.6, -0.32], { fill: '#3d3835' }); g.line(14.45, -0.47, 35.6, -0.33, { stroke: '#77706a', lw: 'fine' });
        g.rect(10.75, -0.75, 3.7, 0.6, '#3d3835'); g.rect(10.75, -0.75, 3.7, 0.05, '#77706a');   /* r4: channel 0.6 m deep, not a 1 m void */
        /* rain cistern (r3: lowered 0.3 m, the air under the vault is dark; pink signinum shows only as the lining) */
        g.path(function (c) { c.moveTo(21, -4.1); c.lineTo(21, -1.9); c.quadraticCurveTo(24, -0.55, 27, -1.9); c.lineTo(27, -4.1); c.closePath(); }, { fill: C.sig });
        g.path(function (c) { c.moveTo(21.08, -4.02); c.lineTo(21.08, -1.93); c.quadraticCurveTo(24, -0.65, 26.92, -1.93); c.lineTo(26.92, -4.02); c.closePath(); }, { fill: '#2b2a2e' }); g.shade(21, -4.1, 6, 2.2, 0.14);
        /* the main drain D1 passes BEHIND the cistern here (in plan it skirts the tank): hidden lines */
        if (g.px > 10) { c.save(); c.setLineDash([0.18, 0.12]); c.beginPath(); c.moveTo(21.08, B.d1(21.08)); c.lineTo(26.92, B.d1(26.92)); c.moveTo(21.08, B.d1(21.08) + 0.5); c.lineTo(26.92, B.d1(26.92) + 0.5); g.paint({ stroke: '#55525a', lw: 'hair' }); c.restore();
          g.text('main drain passes behind', 24, B.d1(24) + 0.18, { size: 0.13, minPx: 40, fill: '#6a666c', align: 'center' }); }
        g.rect(23.7, -1.2, 0.6, 1.2, '#3d3835');
        /* service pit */
        g.rect(110.4, -1.7, 5.2, 1.7, '#6e6257'); K.bricks(g, 110.4, -1.7, 5.2, 1.7, { color: '#7d6a5a' }); g.shade(110.4, -1.7, 5.2, 1.7, 0.18); g.rect(110.4, -1.7, 5.2, 0.06, '#8a8172');
        /* hypocaust voids, sooty: blackest by the furnaces */
        ['H1', 'H2', 'H3', 'H4', 'H5'].forEach(function (h) { var H = B.H[h]; g.poly([H[0], H[2], H[1], H[3], H[1], 0.15, H[0], 0.15], C.soot); g.poly([H[0], H[2], H[1], H[3], H[1], H[3] - 0.08, H[0], H[2] - 0.08], C.terraSh); });
        g.rect(102, -0.75, 4, 0.9, { fill: '#000', alpha: 0.35 }); g.rect(120, -0.75, 4, 0.9, { fill: '#000', alpha: 0.35 }); g.rect(90, -0.6, 5, 0.75, { fill: '#8a8580', alpha: 0.12 });
        g.rect(84.2, -0.55, 0.7, 0.45, C.soot); g.rect(127.8, -0.6, 0.7, 0.5, C.soot);
        /* furnace C stoke-hole in the back wall under the laconicum (the fire itself is dynamic) */
        /* r3: the furnace mouth is at the east end of the laconicum hypocaust, in the back wall; the praefurnium behind it (dashed) is stoked from the service passage */
        g.path(function (c) { c.moveTo(88.5, -0.75); c.lineTo(88.5, -0.38); c.arc(88.8, -0.38, 0.3, Math.PI, 0, true); c.lineTo(89.1, -0.75); c.closePath(); }, { fill: '#3a1410', stroke: C.terra, lw: 'obj' });
        if (g.px > 14) { var hc = g.ctx; hc.save(); hc.setLineDash([0.08, 0.06]); hc.beginPath(); hc.rect(88.3, -0.75, 0.95, 0.75); g.paint({ stroke: '#c9a38a', lw: 'hair' }); hc.restore(); }
      });
      S.back({ z: -62, name: 'pilae', bbox: [78.6, -0.8, 133.3, 0.16], minPx: 5 }, function (g) {
        ['H1', 'H2', 'H3', 'H4', 'H5'].forEach(function (h) {
          var H = B.H[h], x, r, c = g.ctx, x0 = g.visX0(H[0]), x1 = g.visX1(H[1]); if (x1 <= x0) return;
          for (r = 2; r >= 0; r--) { var col = XS.col.mix(C.terra, C.soot, 0.25 + r * 0.22);
            for (x = H[0] + 0.3 + r * 0.2; x < H[1] - 0.25; x += 0.592) { if (x < x0 - 1 || x > x1 + 1) continue; var by = B.hypBase(h, x), dbl = (x > 103.2 && h === 'H1') || (x < 122.2 && h === 'H4');
              g.rect(x - 0.1, by, 0.2, 0.15 - by, r ? col : { fill: col, stroke: INK, lw: 'hair' }); if (!r) { g.rect(x - 0.15, 0.11, 0.3, 0.04, { fill: C.terra, stroke: INK, lw: 'hair' });
                if (g.px > 45) { c.beginPath(); for (var y = by + 0.05; y < 0.1; y += 0.05) { c.moveTo(x - 0.1, y); c.lineTo(x + 0.1, y); } g.paint({ stroke: C.terraSh, lw: 'hair' }); }
                if (dbl) g.rrect(x + 0.2, by, 0.16, 0.15 - by, 0.03, { fill: '#3d2c26', stroke: INK, lw: 'hair' }); } } }
          if (g.px > 30) for (x = H[0] + 0.5; x < H[1]; x += 1.7) g.ellipse(x, B.hypBase(h, x) + 0.02, 0.25, 0.03, { fill: '#9a958c', alpha: 0.6 });   /* ash drifts */
        });
        if (g.px > 50) { g.rect(95.3, B.hypBase('H1', 95.3) - 0.07, 0.3, 0.05, { fill: C.terra, stroke: INK, lw: 'hair' }); g.text('L·VIB', 95.45, B.hypBase('H1', 95.3) - 0.045, { size: 0.035, minPx: 4, align: 'center', baseline: 'middle', fill: C.terraSh }); K.rat(g, 99.6, B.hypBase('H1', 99.6), { size: 0.5 }); }
      });

      /* ============ ROOM SHELLS (back). Decoration and fittings are added by the zone parts ============ */
      function reveal(g, k) { var w = W[k]; w[4].forEach(function (o) { g.rect(w[0], o[0], w[1] - w[0], o[1] - o[0], C.reveal); g.rect(w[0], o[0], w[1] - w[0], 0.05, '#8d8273'); }); }
      S.back({ z: -30, name: 'shell:street side' }, function (g) {
        K.room(g, -15.4, 0, 5.8, 3.3, { wall: '#e9dfc4', dado: '#9c4a3a', dadoH: 1.2, floor: '#b3a28c' }); K.room(g, -15.4, 3.5, 5.8, 2.5, { wall: '#cfc3a6', floor: 'timber', ceil: 0.5 });
        g.poly([-15.4, 6.0, -12.5, 7.1, -9.6, 6.0], '#b7a98c'); ['0', '1', '3', '4'].forEach(function (k) { reveal(g, k); });
        K.room(g, 0.6, 0.15, 4.8, 3.25, { wall: '#c9dbe2', dado: C.red, dadoH: 1.1, floor: '#e8e4da' }); g.shade(0.6, 2.6, 4.8, 0.8, 0.12);
        K.room(g, 0.6, 3.9, 4.8, 2.5, { wall: '#eadfc6', floor: 'timber' }); g.line(0.6, 5.5, 5.4, 5.5, { stroke: C.red, lw: 'fine' }); g.poly([0.6, 6.4, 3.0, 7.55, 5.4, 6.4], '#b7a98c');
        g.rect(6.0, 0, 3.6, 7.0, '#cdbf9f'); g.poly([6.0, 7.0, 7.8, 7.45, 9.6, 7.0], '#b7a98c'); g.shade(6.0, 0, 3.6, 3.2, 0.1); g.rect(6.0, 0, 3.6, 0.06, '#9d927f');
        g.poly([10.2, 0.15, 14.6, 0.15, 14.6, 3.55, 10.2, 4.15], '#efe8d6'); g.rect(10.2, 0.15, 4.4, 1.0, C.red); g.rect(10.2, 0.15, 4.4, 0.06, '#b9b2a2'); g.shadePoly([10.2, 3.6, 14.6, 3.0, 14.6, 3.55, 10.2, 4.15], 0.14);
      });
      S.back({ z: -30, name: 'shell:palaestra', bbox: [15.2, 0, 54.8, 5] }, function (g) {
        var x, i, c = g.ctx;
        g.rect(15.2, 0.15, 39.6, 3.75, C.stucco); g.rect(15.2, 0.15, 39.6, 0.8, C.black); g.rect(15.2, 0.95, 39.6, 1.75, C.red);            /* NE portico rear wall */
        for (x = 16.9; x < 54; x += 2.5) { if (x > 35.5 && x < 48.5) continue; g.rect(x, 1.15, 1.5, 1.35, { fill: C.ochre, stroke: '#7a241e', lw: 'hair' }); if (g.px > 16) g.rect(x + 0.55, 1.6, 0.4, 0.4, { fill: '#7a241e', alpha: 0.5 }); }
        if (g.px > 9) for (x = 16.4; x < 54.5; x += 2.5) g.rect(x - 0.08, 2.7, 0.16, 1.0, '#e2dac6');
        g.shade(15.2, 3.0, 39.6, 0.9, 0.18); g.rect(18.8, 0, 32.4, 0.15, { fill: '#d9d2c2', stroke: INK, lw: 'fine' });                        /* stylobate step */
        g.rect(15.2, 3.9, 39.6, 1.0, '#cf8259'); g.shade(15.2, 3.9, 39.6, 0.25, 0.2);                                                          /* NE portico roof in elevation */
        if (g.px > 7) { c.beginPath(); for (x = Math.max(15.4, Math.ceil(g.visX0(15.2) / 0.45) * 0.45); x < g.visX1(54.8); x += 0.45) { c.moveTo(x, 3.95); c.lineTo(x, 4.9); } g.paint({ stroke: C.terraSh, lw: 'fine' }); }
        g.rect(15.2, 3.45, 39.6, 0.45, { fill: '#e9e2d0', stroke: INK, lw: 'fine' }); g.line(15.2, 3.6, 54.8, 3.6, { stroke: C.stuccoSh, lw: 'hair' });  /* entablature */
        for (i = 0; i < 13; i++) { x = 20 + 2.5 * i; if (x > 35.9 && x < 48.1) continue; K.column(g, x, 0.15, 3.3, { order: 'doric', d: 0.48, color: C.stucco }); g.rect(x - 0.24, 0.15, 0.48, 1.1, { fill: C.red, stroke: INK, lw: 'fine' }); g.shade(x + 0.08, 0.15, 0.16, 1.1, 0.2); }
        B.doorBack(g, 16.0, 0.15, 0.9, 2.0); reveal(g, '5');
      });
      S.back({ z: -30, name: 'shell:men cold', bbox: [55.4, 0.4, 78, 7.5] }, function (g) {
        K.room(g, 55.4, 0.45, 3.8, 3.75, { wall: '#ece3cb', dado: C.red, dadoH: 1.1, floor: C.signinumFloor }); reveal(g, '6'); reveal(g, '7');
        K.room(g, 59.8, 0.45, 11.2, 3.05, { wall: C.ochre, dado: '#8f2a24', dadoH: 1.25, floor: '#b9bcc0', ceil: 0 }); g.rect(59.8, 3.2, 11.2, 0.3, C.stucco);
        B.vaultBack(g, 59.8, 71.0, 3.5, 6.9, C.stucco);
        g.rect(71.8, 0.45, 6, 3.45, '#8fb7c4'); g.rect(71.8, 0.45, 6, 1.5, '#7ea06c'); g.poly([71.8, 3.9, 74.35, 6.9, 75.25, 6.9, 77.8, 3.9], '#2f4f93'); g.shadePoly([74.8, 3.9, 75.25, 6.9, 77.8, 3.9], 0.14);
        g.rect(71.8, 0.45, 6, 0.06, C.marble);
      });
      S.back({ z: -30, name: 'shell:men hot', bbox: [78.6, 0.4, 106, 7.1] }, function (g) {
        g.rect(78.6, 0.45, 5.6, 3.45, C.stucco); g.rect(78.6, 0.45, 5.6, 1.8, '#8f2a24'); g.path(function (c) { c.moveTo(78.6, 3.9); c.arc(81.4, 3.9, 2.8, Math.PI, 0, true); c.closePath(); }, { fill: C.stucco });
        g.rect(78.6, 0.45, 5.6, 0.05, '#f4f1ea'); reveal(g, '9');
        g.rect(84.9, 0.45, 4.4, 4.4, '#e6dfcf'); g.path(function (c) { c.moveTo(84.9, 4.85); c.arc(87.1, 4.85, 2.2, Math.PI, 0, true); c.closePath(); }, { fill: '#e2dbcb' }); g.shade(84.9, 0.45, 4.4, 4.4, 0.08);
        g.path(function (c) { c.arc(87.1, 4.85, 2.2, 0.35, 1.2); c.arc(87.1, 5.3, 2.0, 1.2, 0.35, true); c.closePath(); }, { fill: INK, alpha: 0.1 }); g.ellipse(87.1, 6.9, 0.55, 0.16, { fill: '#8d867a', alpha: 0.5 });
        g.rect(90, 0.45, 16, 3.85, C.ochre); g.rect(90, 0.45, 16, 1.5, C.marble); g.line(90, 1.95, 106, 1.95, { stroke: C.vein, lw: 'fine' });
        g.path(function (c) { c.moveTo(90, 3.6); c.arc(92.6, 3.6, 2.6, Math.PI, Math.PI / 2, true); c.lineTo(92.6, 3.6); c.closePath(); }, { fill: '#f0e2b8' });
        B.vaultBack(g, 92.6, 106, 4.3, 7.0, '#e6c36a'); g.rect(92.5, 4.3, 0.14, 2.7, { fill: C.stuccoSh }); g.rect(90, 0.45, 16, 0.05, '#f4f1ea');
      });
      S.back({ z: -30, name: 'shell:service court', bbox: [106.8, -1.7, 119.2, 6.6] }, function (g) {
        g.rect(106.8, 0, 12.4, 5.6, '#b8a68a'); K.bricks(g, 106.8, 0, 12.4, 5.6, { color: '#b8a68a', course: 0.3, len: 0.6 }); g.rect(106.8, 5.5, 12.4, 0.16, { fill: C.terra, stroke: INK, lw: 'fine' });
        g.poly([109.2, 0, 109.6, 4.4, 111.2, 5.5, 110.4, 0], { fill: C.soot, alpha: 0.35 }); g.poly([116.8, 0, 116.4, 4.4, 114.8, 5.5, 115.6, 0], { fill: C.soot, alpha: 0.35 }); reveal(g, '11'); reveal(g, '12');
      });
      S.back({ z: -30, name: 'shell:women', bbox: [120, 0, 153, 6] }, function (g) {
        g.rect(120, 0.45, 7.8, 3.05, C.ochre); g.rect(120, 0.45, 7.8, 1.2, C.red); B.vaultBack(g, 120, 127.8, 3.5, 5.6, C.stucco); g.rect(120, 0.45, 7.8, 0.05, '#f4f1ea'); reveal(g, '13'); reveal(g, '14'); reveal(g, '15'); reveal(g, '16');
        g.rect(128.5, 0.45, 4.8, 2.75, C.ochre); g.rect(128.5, 0.45, 4.8, 1.3, C.red); g.path(function (c) { c.moveTo(128.5, 3.2); c.arc(130.9, 3.2, 2.4, Math.PI, 0, true); c.closePath(); }, { fill: C.stucco }); g.rect(128.5, 0.45, 4.8, 0.05, '#f4f1ea');
        g.rect(133.9, 0.45, 7.4, 2.75, '#f6f2e6'); g.rect(133.9, 0.45, 7.4, 1.1, C.red); B.vaultBack(g, 133.9, 141.3, 3.2, 5.4, '#f6f2e6'); g.rect(133.9, 0.45, 7.4, 0.06, '#c9a58c');
        K.room(g, 141.9, 0.15, 2.4, 3.05, { wall: '#e6dcc6', dado: '#a2675a', dadoH: 1.0, floor: '#b9b2a2' });
      });

      /* ============ THE CUT: walls, floors, suspensurae, vaults, roofs (front) ============ */
      S.front({ name: 'cut:street side', bbox: [-16.5, -1, 15.3, 8.2] }, function (g) {
        B.wall(g, W.rear); B.wall(g, W[0]); B.wall(g, W[1]); B.wall(g, W[2]); B.wall(g, W[3]); B.wall(g, W[4]);
        K.wall(g, -15.4, -0.25, 5.8, 0.25, 'concrete'); K.wall(g, -15.4, 3.3, 5.8, 0.2, 'timber'); K.wall(g, -9.0, -0.3, 1.5, 0.3, 'stoneGrey'); K.wall(g, -3.3, -0.3, 3.3, 0.3, 'stoneGrey');
        B.slopeRoof(g, -16.4, 6.2, -12.5, 7.4); B.slopeRoof(g, -12.5, 7.4, -8.6, 6.15);
        K.wall(g, 0.6, -0.15, 4.8, 0.3, 'concrete'); K.wall(g, 0.6, 3.4, 4.8, 0.5, 'concrete'); K.wall(g, 0.6, 6.4, 4.8, 0.14, 'timber');
        g.path(function (c) { c.moveTo(0, 3.05); c.lineTo(0.6, 3.05); c.lineTo(0.6, 3.3); c.lineTo(0, 3.3); c.closePath(); }, { cut: 'stone', lw: 'cut' });
        B.slopeRoof(g, -0.4, 6.9, 3.0, 7.9); B.slopeRoof(g, 3.0, 7.9, 6.0, 7.0); B.slopeRoof(g, 6.0, 7.0, 7.8, 7.6); B.slopeRoof(g, 7.8, 7.6, 9.9, 6.9);
        K.wall(g, 6.0, -0.2, 1.3, 0.2, 'stoneGrey'); K.wall(g, 8.5, -0.2, 1.1, 0.2, 'stoneGrey'); K.wall(g, 7.05, 0, 0.25, 0.6, 'rock'); K.wall(g, 8.5, 0, 0.25, 0.6, 'rock');   /* well kerb */
        K.wall(g, 10.75, -0.95, 3.85, 0.2, 'concrete'); K.wall(g, 14.45, -0.75, 0.15, 0.29, 'concrete'); K.wall(g, 10.75, -0.15, 3.85, 0.3, 'concrete');   /* r4: solid paving under the feet; the openings are in the seat (the seat cavity at the cut end shows the channel below) */ K.wall(g, 10.2, 0.5, 0.55, 0.1, 'marble');   /* r3: latrine floor slab pierced under each seat over the open channel */
        g.poly([14.6, -0.268, 15.2, -0.264, 15.2, -0.464, 14.6, -0.468], '#3d3835'); g.poly([35.5, -0.12, 36.0, -0.1, 36.0, -0.3, 35.5, -0.32], '#3d3835');   /* O1 through wall W4 and the natatio rim */ g.rect(10.7, 0.15, 0.06, 0.4, { cut: 'marble', lw: 'obj' });              /* latrine floor + left bench in section */
        B.slopeRoof(g, 10.2, 4.3, 14.9, 3.66);
      });
      S.front({ name: 'cut:palaestra', bbox: [15, -4.2, 55, 5.2] }, function (g) {
        K.wall(g, 15.2, -0.15, 3.6, 0.3, 'concrete'); K.wall(g, 51.2, -0.15, 3.6, 0.3, 'concrete'); g.line(18.8, 0, 36, 0, g.ink('cut')); g.line(48, 0, 51.2, 0, g.ink('cut'));
        B.slopeRoof(g, 15.2, 4.9, 19.2, 3.95); B.slopeRoof(g, 54.8, 4.9, 50.8, 3.95);
        g.rect(18.15, 3.45, 0.7, 0.45, { cut: 'stone', lw: 'obj' }); g.rect(51.15, 3.45, 0.7, 0.45, { cut: 'stone', lw: 'obj' });
        g.rect(19.05, -0.12, 0.3, 0.12, { fill: '#77706a', stroke: INK, lw: 'fine' }); g.rect(50.65, -0.12, 0.3, 0.12, { fill: '#77706a', stroke: INK, lw: 'fine' });       /* ground gutters */
        /* natatio shell with steps; kerb */
        g.poly([35.5, 0, 36, 0, 36, -0.35, 36.4, -0.35, 36.4, -0.7, 36.8, -0.7, 36.8, -1.05, 37.2, -1.05, 37.2, -1.42, 47.9, -1.5, 48, -1.5, 48, 0, 48.5, 0, 48.5, -1.9, 35.5, -1.9], { cut: 'concrete', lw: 'cut' });
        g.rect(35.6, 0, 0.4, 0.1, { cut: 'marble', lw: 'obj' }); g.rect(48, 0, 0.4, 0.1, { cut: 'marble', lw: 'obj' }); g.rect(47.92, -1.5, 0.08, 0.45, { fill: C.bronze, stroke: INK, lw: 'fine' });
        /* cistern walls */
        g.path(function (c) { c.moveTo(20.5, -4.5); c.lineTo(20.5, -1.8); c.quadraticCurveTo(24, 0.05, 27.5, -1.8); c.lineTo(27.5, -4.5); c.closePath(); c.moveTo(21, -4.1); c.lineTo(27, -4.1); c.lineTo(27, -1.9); c.quadraticCurveTo(24, -0.55, 21, -1.9); c.closePath(); }, { cut: 'concrete', lw: 'cut' });
        g.rect(23.7, -1.2, 0.6, 1.2, '#3d3835'); g.rect(23.6, -0.4, 0.1, 0.4, { cut: 'stone', lw: 'fine' }); g.rect(24.3, -0.4, 0.1, 0.4, { cut: 'stone', lw: 'fine' });
      });
      S.front({ name: 'cut:men cold', bbox: [54.8, -1.5, 78.7, 8.3] }, function (g) {
        B.wall(g, W[5]); B.wall(g, W[6]); B.wall(g, W[7]); B.wall(g, W[8]);
        K.wall(g, 55.4, 0, 3.8, 0.45, 'concrete'); K.wall(g, 59.8, 0, 11.2, 0.45, 'concrete'); g.poly([54.8, 0.15, 55.1, 0.15, 55.1, 0.3, 55.4, 0.3, 55.4, 0.15], { cut: 'stone', lw: 'obj' });
        K.wall(g, 55.4, 4.2, 3.8, 0.35, 'timber'); g.rect(54.8, 5.5, 4.4, 0.12, { cut: 'concrete', lw: 'cut' }); K.wall(g, 54.8, 5.6, 0.25, 0.5, 'stone');   /* destrictarium ceiling, terrace + parapet */
        B.ridgeRoof(g, 59.8, 71.0, 6.9, 8.1); K.wall(g, 59.2, 7.9, 0.6, 0.2, 'stone'); K.wall(g, 71.0, 7.9, 0.8, 0.2, 'stone');
        /* frigidarium: floor ring + basin structure, conical dome with open oculus */
        g.poly([71.8, 0, 71.8, 0.45, 72.6, 0.45, 72.6, 0.05, 72.95, 0.05, 72.95, -0.35, 73.3, -0.35, 73.3, -0.85, 76.3, -0.85, 76.3, -0.35, 76.65, -0.35, 76.65, 0.05, 77.0, 0.05, 77.0, 0.45, 77.8, 0.45, 77.8, -1.15, 71.8, -1.15], { cut: 'concrete', lw: 'cut' });
        g.poly([71.8, 3.9, 74.35, 6.9, 74.35, 7.45, 74.1, 7.45, 72.2, 4.6, 71.8, 4.6], { cut: 'concrete', lw: 'cut' }); g.poly([77.8, 3.9, 75.25, 6.9, 75.25, 7.45, 75.5, 7.45, 77.4, 4.6, 77.8, 4.6], { cut: 'concrete', lw: 'cut' });
      });
      function susp(g, x0, x1) {                                  /* suspensura: 2 layers of bipedales, pink mortar, mosaic */
        g.rect(x0, 0.15, x1 - x0, 0.12, { fill: C.terra, stroke: INK, lw: 'fine' }); g.rect(x0, 0.27, x1 - x0, 0.14, { fill: C.sig, stroke: INK, lw: 'hair' }); g.rect(x0, 0.41, x1 - x0, 0.04, { fill: '#f4f1ea', stroke: INK, lw: 'fine' });
        g.line(x0, 0.15, x1, 0.15, g.ink('obj'));
        if (g.px > 24) { var c = g.ctx, x; c.beginPath(); for (x = Math.ceil(g.visX0(x0) / 0.592) * 0.592; x < g.visX1(x1); x += 0.592) { c.moveTo(x, 0.15); c.lineTo(x, 0.21); c.moveTo(x + 0.296, 0.21); c.lineTo(x + 0.296, 0.27); } c.moveTo(x0, 0.21); c.lineTo(x1, 0.21); g.paint({ stroke: C.terraSh, lw: 'hair' }); }
      }
      function hypSlab(g, h) { var H = B.H[h]; g.poly([H[0], H[2] - 0.08, H[1], H[3] - 0.08, H[1], H[3] - 0.38, H[0], H[2] - 0.38], { cut: 'concrete', lw: 'obj' }); }
      S.front({ name: 'cut:men hot', bbox: [78.6, -1.5, 106.9, 8.9] }, function (g) {
        B.wall(g, W[9]); B.wall(g, W[10]); B.wall(g, W[11]); ['H1', 'H2', 'H3'].forEach(function (h) { hypSlab(g, h); });
        susp(g, 78.72, 84.08); susp(g, 85.02, 89.18); susp(g, 90.12, 105.88);
        B.tubuli(g, 78.6, 0.15, 2.85); B.tubuli(g, 84.0, 0.15, 2.85); B.tubuli(g, 84.9, 0.15, 4.85); B.tubuli(g, 89.1, 0.15, 4.85); B.tubuli(g, 90.0, 0.15, 3.6); B.tubuli(g, 105.8, 1.5, 4.3);
        /* tepidarium: vault in true cross-section under a gable */
        g.path(function (c) { c.moveTo(77.8, 5.6); c.lineTo(81.4, 8.0); c.lineTo(84.9, 5.67); c.lineTo(84.9, 5.6); c.lineTo(84.2, 5.6); c.lineTo(84.2, 3.9); c.arc(81.4, 3.9, 2.8, 0, Math.PI, false); c.lineTo(78.6, 5.6); c.closePath(); }, { cut: 'concrete', lw: 'cut' });
        g.poly([77.7, 5.55, 81.4, 8.02, 85.0, 5.6, 85.0, 5.76, 81.4, 8.18, 77.7, 5.71], { cut: 'tile', lw: 'cut' });
        /* laconicum: hemisphere with a 0.6 m opening */
        g.path(function (c) { c.moveTo(84.9, 4.85); c.arc(87.1, 4.85, 2.2, Math.PI, Math.PI / 2 + 0.137, true); c.lineTo(86.8, 7.5); c.quadraticCurveTo(85.4, 7.2, 84.9, 5.4); c.closePath(); }, { cut: 'concrete', lw: 'cut' });
        g.path(function (c) { c.moveTo(89.3, 4.85); c.arc(87.1, 4.85, 2.2, 0, Math.PI / 2 - 0.137, false); c.lineTo(87.4, 7.5); c.quadraticCurveTo(88.8, 7.2, 89.3, 5.4); c.closePath(); }, { cut: 'concrete', lw: 'cut' });
        /* caldarium: apse semi-dome, long vault cut along its crown, tiled ridge */
        g.path(function (c) { c.moveTo(90, 3.6); c.arc(92.6, 3.6, 2.6, Math.PI, Math.PI / 2, true); c.lineTo(92.6, 7.0); c.lineTo(92.6, 8.1); c.lineTo(89.3, 6.0); c.lineTo(90, 6.0); c.closePath(); }, { cut: 'concrete', lw: 'cut' });
        g.poly([89.2, 5.95, 92.6, 8.1, 92.6, 8.26, 89.2, 6.11], { cut: 'tile', lw: 'cut' });
        B.ridgeRoof(g, 92.6, 106.0, 7.0, 8.2);
        g.push().translate(91.02, 5.66).rotate(0.9); g.rect(-0.38, -0.3, 0.76, 0.6, { fill: '#bfe3df', stroke: C.bronzeOld, lw: 'obj' }); g.line(0, -0.3, 0, 0.3, { stroke: C.bronzeOld, lw: 'fine' }); g.pop();   /* glazed round window cut through the shell */
        /* alveus: masonry tub with outer steps, marble-lined */
        g.poly([102.6, 0.45, 102.6, 0.75, 103.2, 0.75, 103.2, 1.10, 103.4, 1.10, 103.4, 0.50, 105.8, 0.50, 105.8, 0.45], { cut: 'marble', lw: 'cut' });
      });
      S.front({ name: 'cut:service', bbox: [106.8, -2.1, 119.2, 6.9] }, function (g) {
        /* furnace blocks: solid masonry around the fire channels; pit floor */
        g.poly([106.8, -1.7, 106.8, -0.8, 110.4, -0.8, 110.4, -1.7], { cut: 'brick', lw: 'cut' }); g.poly([115.6, -1.7, 115.6, -0.8, 119.2, -0.8, 119.2, -1.7], { cut: 'brick', lw: 'cut' });
        K.wall(g, 110.1, -0.05, 0.3, 0.35, 'brick'); K.wall(g, 115.6, -0.05, 0.3, 0.35, 'brick'); K.wall(g, 106.8, -2.0, 12.4, 0.3, 'concrete');
        B.slopeRoof(g, 106.8, 6.6, 110.6, 5.6); B.slopeRoof(g, 119.2, 6.6, 115.4, 5.6);
      });
      S.front({ name: 'cut:women', bbox: [119.2, -1.5, 153.2, 7] }, function (g) {
        B.wall(g, W[12]); B.wall(g, W[13]); B.wall(g, W[14]); B.wall(g, W[15]); B.wall(g, W[16]); B.wall(g, W[17]); hypSlab(g, 'H4'); hypSlab(g, 'H5');
        susp(g, 120.12, 127.68); susp(g, 128.62, 133.18); B.tubuli(g, 120.0, 1.5, 3.5); B.tubuli(g, 127.6, 0.15, 3.5); B.tubuli(g, 128.5, 0.15, 3.0); B.tubuli(g, 133.1, 0.15, 3.0);
        B.ridgeRoof(g, 120.0, 127.8, 5.6, 6.8); K.wall(g, 127.8, 6.4, 0.7, 0.4, 'stone');
        g.path(function (c) { c.moveTo(127.8, 4.9); c.lineTo(130.9, 6.75); c.lineTo(133.9, 4.95); c.lineTo(133.9, 4.9); c.lineTo(133.3, 4.9); c.lineTo(133.3, 3.2); c.arc(130.9, 3.2, 2.4, 0, Math.PI, false); c.lineTo(128.5, 4.9); c.closePath(); }, { cut: 'concrete', lw: 'cut' });
        g.poly([128.3, 4.75, 130.9, 6.78, 133.5, 4.75, 133.5, 4.91, 130.9, 6.94, 128.3, 4.91], { cut: 'tile', lw: 'cut' });
        B.ridgeRoof(g, 133.9, 141.3, 5.4, 6.5); K.wall(g, 133.3, 6.2, 0.6, 0.3, 'stone'); K.wall(g, 141.3, 6.0, 0.6, 0.5, 'stone');
        K.wall(g, 133.9, 0, 4.7, 0.45, 'concrete'); g.poly([138.4, 0.45, 138.4, 0.75, 138.6, 0.75, 138.6, -0.35, 141.1, -0.35, 141.1, 0.75, 141.3, 0.75, 141.3, -0.6, 138.4, -0.6], { cut: 'concrete', lw: 'cut' });
        g.poly([137.8, 0.45, 137.8, 0.6, 138.1, 0.6, 138.1, 0.75, 138.4, 0.75, 138.4, 0.45], { cut: 'stone', lw: 'obj' });
        K.wall(g, 141.9, -0.15, 2.4, 0.3, 'concrete'); K.wall(g, 141.9, 3.2, 2.4, 0.4, 'concrete'); g.poly([141.3, 0.15, 141.6, 0.15, 141.6, 0.3, 141.9, 0.3, 141.9, 0.15], { cut: 'stone', lw: 'obj' });
        B.slopeRoof(g, 141.6, 4.45, 145.2, 3.95); K.wall(g, 144.9, -0.3, 1.8, 0.3, 'stoneGrey'); K.wall(g, 150.9, -0.3, 1.5, 0.3, 'stoneGrey');
        g.rect(152.3, 3.2, 0.8, 0.12, { cut: 'tile', lw: 'obj' });
        /* women's alveus tub */
        g.poly([122.8, 0.45, 122.8, 0.75, 122.2, 0.75, 122.2, 1.05, 122.0, 1.05, 122.0, 0.50, 120.2, 0.50, 120.2, 0.45], { cut: 'marble', lw: 'cut' });
      });

      /* ============ NAV FLOORS ============ */
      S.floor('shop', -15.2, -9.7, 0, { label: 'the bath-goods shop' }); S.floor('street', -8.9, -0.1, 0, { label: 'the street' }); S.floor('vest', 0.7, 5.3, 0.15, { label: 'the vestibule' });
      S.floor('sport', 15.3, 18.8, 0.15, { label: 'the south portico' }); S.floor('court', 18.9, 35.7, 0, { label: 'the palaestra' }); S.floor('courtN', 48.3, 51.1, 0, { label: 'the pool kerb' });   /* split: nobody may walk over the natatio */ S.floor('nport', 51.2, 54.7, 0.15, { label: 'the north portico' });
      S.floor('destr', 55.5, 59.1, 0.45, { label: 'the scraping room' }); S.floor('apod', 59.9, 70.9, 0.45, { label: 'the changing room' });
      S.floor('tepid', 78.9, 83.9, 0.45, { label: 'the warm room' }); S.floor('cald', 92.8, 102.5, 0.45, { label: 'the hot room' });
      S.floor('pit', 110.6, 115.4, -1.7, { label: 'the stoke pit', wander: false }); S.floor('wcald', 122.9, 127.4, 0.45, { label: "the women's hot room" }); S.floor('wtepid', 128.8, 133.0, 0.45, { label: "the women's warm room" });
      S.floor('wapod', 134.0, 137.7, 0.45, { label: "the women's changing room" }); S.floor('wcorr', 142.0, 144.2, 0.15, { label: "the women's entrance" }); S.floor('bstreet', 145.0, 152.3, 0, { label: 'the back street' });
      S.link('shop', -9.7, 'street', -8.9, 'door'); S.link('street', -0.1, 'vest', 0.7, 'door'); S.link('sport', 18.8, 'court', 18.9, 'door'); S.link('courtN', 51.1, 'nport', 51.2, 'door');
      S.link('nport', 54.7, 'destr', 55.5, 'stairs'); S.link('destr', 59.1, 'apod', 59.9, 'door'); S.link('wcald', 127.4, 'wtepid', 128.8, 'door'); S.link('wtepid', 133.0, 'wapod', 134.0, 'door');
      S.link('wapod', 137.7, 'wcorr', 142.0, 'door'); S.link('wcorr', 144.2, 'bstreet', 145.0, 'door');
    },
    reset: function (S) { S.redrawStatic(); }
  });
})();
