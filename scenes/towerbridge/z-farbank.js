/* TOWER BRIDGE part: z-farbank.js — the far scene beyond the bridge, looking EAST down the Pool of London about 1900.
   (The Tower of London and St Paul's are upstream, behind the viewer, so they are deliberately NOT drawn.)
   North (left): Irongate Wharf, the six-storey St Katharine Docks warehouses with loophole doors and wall cranes,
   the dock entrance with a ship's masts inside, Wapping beyond and Hawksmoor's St George in the East.
   South (right): the Anchor Brewhouse with its cupola and brewery chimney, the cliff of Butler's Wharf with the iron
   gangways bridging Shad Thames (seen end-on through the lane), Bermondsey wharves with derrick cranes.
   Middle: the Lower Pool converging to the horizon: tiers of moored ships, funnels and masts.
   Everything is pale flat colour in three depth tiers (haze), one shadow tone on the right-hand faces.
   Geometry is precomputed at build into flat arrays; the per-frame item only loops over what is visible. */
XS.part('towerbridge', function (S) {
  var T = S.T, C = T.C, mixc = XS.col.mix, clamp = XS.clamp, H = XS.hash, sin = Math.sin;
  var Q = 2.0;                                   // quay level on both banks

  /* ---------------- building blocks ---------------- */
  // tier 0 = waterfront warehouses, tier 1 = the row behind; kind: 'ware' | 'brew' | 'low'
  var B = [];
  function blk(x0, x1, h, tier, o) { o = o || {}; B.push({ x0: x0, x1: x1, h: h, tier: tier, kind: o.kind || 'ware', roof: o.roof || 'hip', loops: o.loops || [], name: o.name, crane: o.crane !== false, seed: B.length * 7 + 3 }); }
  // north rear tier (Wapping streets, further warehouses)
  [[-276, -262, 17], [-262, -246, 24], [-246, -233, 19], [-221, -205, 26], [-205, -190, 18], [-190, -172, 23], [-172, -158, 16], [-158, -147, 21]].forEach(function (b) { blk(b[0], b[1], b[2], 1, { roof: H(b[0], 2) > 0.5 ? 'gable' : 'hip' }); });
  // north waterfront: Irongate Wharf and St Katharine Docks (the dock entrance between -212 and -204)
  blk(-160, -147, 14, 0, { roof: 'gable', loops: [-153.5], name: 'IRONGATE WHARF' });
  blk(-186, -162, 21, 0, { loops: [-178, -170], name: 'ST KATHARINE DOCK' });
  blk(-204, -188, 22, 0, { loops: [-196] });
  blk(-236, -212, 21, 0, { loops: [-228, -220] });
  blk(-258, -238, 22, 0, { loops: [-251, -244] });
  blk(-276, -260, 20, 0, { loops: [-268] });
  // south rear tier (Shad Thames inland blocks, taller, and Dockhead)
  [[157, 178, 22], [180, 200, 30], [202, 222, 31], [222, 240, 28], [240, 256, 24], [256, 274, 20], [274, 296, 22]].forEach(function (b) { blk(b[0], b[1], b[2], 1, { roof: H(b[0], 5) > 0.4 ? 'hip' : 'gable' }); });
  // south waterfront
  blk(157, 176, 22, 0, { kind: 'brew', roof: 'hip', loops: [166.5], name: 'ANCHOR BREWHOUSE' });
  blk(178, 198, 25, 0, { loops: [184, 192], name: "BUTLER'S WHARF" });
  blk(204, 236, 25, 0, { loops: [210, 220, 230] });
  blk(237, 252, 23, 0, { loops: [244.5] });
  blk(254, 270, 16, 0, { kind: 'low', roof: 'gable', loops: [262] });
  blk(272, 296, 14, 0, { kind: 'low', roof: 'gable', loops: [280, 290] });

  /* precompute windows, loophole doors, catheads, wall cranes for each block (flat arrays: x, y, w, h) */
  var WIN = [[], []], DOOR = [], DOOROPEN = [], LIT = [[], []];
  B.forEach(function (b, bi) {
    var st = b.kind === 'brew' ? 3.4 : 2.9, y, x, k = 0, w = b.x1 - b.x0;
    b.win0 = WIN[b.tier].length;
    for (y = Q + 1.6; y < Q + b.h - 1.8; y += st) {
      for (x = b.x0 + 1.0; x < b.x1 - 1.0; x += b.tier ? 2.6 : 2.2) {
        var nearLoop = b.loops.some(function (lx) { return Math.abs(x + 0.4 - lx) < 1.3; }); if (nearLoop) continue;
        var ww = b.tier ? 0.8 : 0.85, wh = b.kind === 'brew' ? 2.0 : 1.35;
        WIN[b.tier].push(x, y, ww, wh); if (H(x * 3.1, y * 1.7) > 0.72) LIT[b.tier].push(x, y, ww, wh);
      }
    }
    b.win1 = WIN[b.tier].length;
    if (b.tier === 0) b.loops.forEach(function (lx) {
      for (y = Q + 3.0; y < Q + b.h - 2.2; y += st) { var open = H(lx * 1.3, y) > 0.62; (open ? DOOROPEN : DOOR).push(lx - 0.6, y, 1.2, 2.0); }
    });
  });

  /* ---------------- landmarks ---------------- */
  function stGeorge(c, x) {       // Hawksmoor tower: square shaft, octagonal lantern, pepper-pot turrets
    c.rect(x - 3.2, Q, 6.4, 30); c.rect(x - 2.4, Q + 30, 4.8, 5); c.rect(x - 1.7, Q + 35, 3.4, 5.5);
    c.moveTo(x - 1.7, Q + 40.5); c.lineTo(x, Q + 43); c.lineTo(x + 1.7, Q + 40.5);
    c.rect(x - 3.2, Q + 30, 0.9, 3.6); c.rect(x + 2.3, Q + 30, 0.9, 3.6);
    c.rect(x - 8, Q, 4.8, 16); c.rect(x + 3.2, Q, 9, 18);              // nave roofs either side
  }
  function spire(c, x, h) { c.rect(x - 1.4, Q, 2.8, h * 0.62); c.moveTo(x - 1.4, Q + h * 0.62); c.lineTo(x, Q + h); c.lineTo(x + 1.4, Q + h * 0.62); }

  /* Lower Pool silhouette between the abutments: banks close in toward the horizon; tiers of ships */
  var POOL = [], MASTS = [], FUNNELS = [];
  (function () {
    var x, r = XS.rand(4321);
    for (x = -128; x <= 128; x += 3) { var e = Math.abs(x) / 128, h = 0.6 + e * e * 9 + H(x, 3) * (1.2 + e * 3) + (H(x, 7) > 0.93 ? 4 + e * 6 : 0); if (Math.abs(x) < 14) h = 0.15 + H(x, 3) * 0.4; POOL.push(x, h); }
    for (var k = 0; k < 34; k++) { x = r.range(-112, 112); if (Math.abs(x) < 9) continue; var e2 = Math.abs(x) / 128; MASTS.push(x, 4 + r() * 7 + e2 * 6, r() > 0.5 ? 1 : 0); }
    for (k = 0; k < 7; k++) { x = r.range(-90, 90); if (Math.abs(x) < 12) continue; FUNNELS.push(x, 2.2 + r() * 2.5); }
  })();

  /* ---------------- drawing ---------------- */
  function rects(c, arr, i0, i1, xa, xb) { for (var i = i0; i < i1; i += 4) { var x = arr[i]; if (x > xb || x + arr[i + 2] < xa) continue; c.rect(x, arr[i + 1], arr[i + 2], arr[i + 3]); } }
  function body(c, b) {
    c.rect(b.x0, Q, b.x1 - b.x0, b.h);
    var top = Q + b.h, w = b.x1 - b.x0;
    if (b.roof === 'hip') { c.moveTo(b.x0 - 0.3, top); c.lineTo(b.x0 + 3.0, top + 2.6); c.lineTo(b.x1 - 3.0, top + 2.6); c.lineTo(b.x1 + 0.3, top); }
    else if (b.roof === 'gable') { var n = Math.max(1, Math.round(w / 9)), gw = w / n; for (var k = 0; k < n; k++) { c.moveTo(b.x0 + k * gw, top); c.lineTo(b.x0 + (k + 0.5) * gw, top + gw * 0.32); c.lineTo(b.x0 + (k + 1) * gw, top); } }
    // hoist housings (catheads) over each loophole column, tall chimney stacks
    if (b.tier === 0) b.loops.forEach(function (lx) { c.moveTo(lx - 1.0, top); c.lineTo(lx - 1.0, top + 1.6); c.lineTo(lx, top + 2.5); c.lineTo(lx + 1.0, top + 1.6); c.lineTo(lx + 1.0, top); });
    if (H(b.seed, 9) > 0.35) { var cx = b.x0 + w * (0.2 + 0.6 * H(b.seed, 10)); c.rect(cx, top + 1.5, 0.9, 3.0 + H(b.seed, 11) * 2.5); }
  }

  S.under({ z: -90, name: 'far banks', bbox: [-277, -2, 297, 46] }, function (g) {
    var n = S.state.night, fog = S.state.fog, c = g.ctx, px = g.px, i, b, xa = g.visX0(-276), xb = g.visX1(296), hz = T.horizon();
    var NIGHT = '#232741', haze = '#dcd5c2';
    var t2 = mixc('#bfbeb0', '#2a2e48', n), t1 = mixc('#b3aa94', '#272a44', n), t1s = mixc('#a49b86', '#22253d', n), t0 = mixc('#a8987a', '#25283f', n), t0s = mixc('#958768', '#1f2238', n);
    var brew = mixc('#a8856c', '#28283f', n), roof = mixc('#8f9290', '#1e2135', n), win0 = mixc('#857862', '#1c1f31', n), win1 = mixc('#988f7b', '#1f2236', n), door = mixc('#6e5b45', '#1a1c2c', n), dark = mixc('#5b5244', '#15172a', n);
    g.alpha(1 - 0.96 * fog);

    /* the Lower Pool beyond the opening: palest tier */
    if (xa < 130 && xb > -130) {
      c.beginPath(); c.moveTo(-128, hz);
      for (i = 0; i < POOL.length; i += 2) { var px0 = POOL[i]; c.lineTo(px0, hz + POOL[i + 1]); c.lineTo(px0 + 3, hz + POOL[i + 1]); }
      c.lineTo(128, hz); c.closePath(); g.paint({ fill: t2 });
      if (px > 2.5) {
        c.beginPath();
        for (i = 0; i < MASTS.length; i += 3) { var mx = MASTS[i], mh = MASTS[i + 1]; c.moveTo(mx, hz + 0.5); c.lineTo(mx, hz + mh); if (MASTS[i + 2]) { c.moveTo(mx + 1.6, hz + 0.5); c.lineTo(mx + 1.6, hz + mh * 0.85); } if (px > 4) { c.moveTo(mx - 1.4, hz + mh * 0.78); c.lineTo(mx + 1.4, hz + mh * 0.78); c.moveTo(mx - 1.0, hz + mh * 0.6); c.lineTo(mx + 1.0, hz + mh * 0.6); } }
        g.paint({ stroke: mixc('#a7a798', '#30344e', n), lw: 0.8 });
        c.beginPath(); for (i = 0; i < FUNNELS.length; i += 2) c.rect(FUNNELS[i] - 0.4, hz + 0.6, 0.8, FUNNELS[i + 1]); g.paint({ fill: mixc('#9c958a', '#2c3048', n) });
        if (px > 5) { c.beginPath(); for (i = 0; i < FUNNELS.length; i += 2) { var fx = FUNNELS[i], fy = hz + 0.6 + FUNNELS[i + 1]; for (var k = 0; k < 4; k++) { var dr = XS.loop(g.t + i * 3.1, 9, k / 4); c.moveTo(fx + dr * 6 + 0.5 + dr * 1.2, fy + dr * 2.2); c.arc(fx + dr * 6, fy + dr * 2.2, 0.5 + dr * 1.2, 0, 6.283); } } g.paint({ fill: mixc('#cfcabd', '#3a3e58', n), alpha: 0.55 }); }
      }
    }

    /* tier 1: the row behind the waterfront, with the church towers */
    c.beginPath();
    for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier !== 1 || b.x0 > xb || b.x1 < xa) continue; body(c, b); }
    if (xa < -215 && xb > -245) stGeorge(c, -228);
    if (xa < -165 && xb > -175) spire(c, -168, 34);
    if (xb > 244 && xa < 252) spire(c, 248, 38);
    g.paint({ fill: t1 });
    if (px > 2.5) {
      c.beginPath(); for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier !== 1 || b.x0 > xb || b.x1 < xa) continue; c.rect(b.x1 - (b.x1 - b.x0) * 0.12, Q, (b.x1 - b.x0) * 0.12, b.h); } g.paint({ fill: t1s });
    }
    if (px > 4.5) { c.beginPath(); for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier === 1 && b.x0 < xb && b.x1 > xa) rects(c, WIN[1], b.win0, b.win1, xa, xb); } g.paint({ fill: win1 }); }

    /* the lane of Shad Thames between two Butler's Wharf blocks: iron gangways seen end-on, one above another */
    if (xa < 205 && xb > 197) {
      g.rect(198, Q, 6, 28, mixc('#9d947e', '#1e2136', n));
      if (px > 3) { c.beginPath(); for (var gy = Q + 6.5; gy < Q + 24; gy += 4.3) { c.rect(198, gy, 6, 0.35); c.rect(198, gy + 1.15, 6, 0.12); } g.paint({ fill: mixc('#5f5a52', '#16182a', n) }); }
      if (px > 7) { c.beginPath(); for (gy = Q + 6.5; gy < Q + 24; gy += 4.3) for (var gx = 198.5; gx < 204; gx += 0.75) { c.moveTo(gx, gy + 0.35); c.lineTo(gx + 0.37, gy + 1.15); c.lineTo(gx + 0.75, gy + 0.35); } g.paint({ stroke: mixc('#5f5a52', '#16182a', n), lw: 'hair' }); }
    }

    /* tier 0: the waterfront warehouses */
    c.beginPath(); for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier !== 0 || b.kind === 'brew' || b.x0 > xb || b.x1 < xa) continue; body(c, b); } g.paint({ fill: t0 });
    // Anchor Brewhouse: redder brick, cupola and louvred ventilator, the tall brewery chimney
    if (xa < 180 && xb > 155) {
      c.beginPath(); body(c, B.filter(function (q) { return q.kind === 'brew'; })[0]);
      c.rect(164.6, Q + 24.6, 3.8, 3.4); c.moveTo(164.2, Q + 28); c.lineTo(166.5, Q + 31.5); c.lineTo(168.8, Q + 28); c.rect(166.2, Q + 31.5, 0.6, 2.4);
      c.rect(171.6, Q, 2.4, 38.5); c.rect(171.2, Q + 37.8, 3.2, 0.9);
      g.paint({ fill: brew });
      if (px > 4) { c.beginPath(); for (var ly = Q + 25.2; ly < Q + 27.6; ly += 0.55) c.rect(165.0, ly, 3.0, 0.22); g.paint({ fill: dark }); }
    }
    if (px > 2.5) {       // the one shadow tone: right-hand faces, under roofs
      c.beginPath(); for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier !== 0 || b.x0 > xb || b.x1 < xa) continue; c.rect(b.x1 - 1.3, Q, 1.3, b.h); c.rect(b.x0, Q + b.h - 0.8, b.x1 - b.x0, 0.8); } g.paint({ fill: t0s });
      c.beginPath(); for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier !== 0 || b.x0 > xb || b.x1 < xa) continue; var top = Q + b.h; if (b.roof === 'hip') { c.moveTo(b.x0 - 0.3, top); c.lineTo(b.x0 + 3.0, top + 2.6); c.lineTo(b.x1 - 3.0, top + 2.6); c.lineTo(b.x1 + 0.3, top); c.closePath(); } } g.paint({ fill: roof });
    }
    if (px > 4) {
      c.beginPath(); for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier === 0 && b.x0 < xb && b.x1 > xa) rects(c, WIN[0], b.win0, b.win1, xa, xb); } g.paint({ fill: win0 });
      c.beginPath(); rects(c, DOOR, 0, DOOR.length, xa, xb); g.paint({ fill: door });
      c.beginPath(); rects(c, DOOROPEN, 0, DOOROPEN.length, xa, xb); g.paint({ fill: dark });
      if (n > 0.3) { var ga = c.globalAlpha; c.globalAlpha = ga * n; c.beginPath(); for (i = 0; i < B.length; i++) { b = B[i]; if (b.x0 < xb && b.x1 > xa) rects(c, LIT[b.tier], 0, LIT[b.tier].length, b.x0, b.x1); } g.paint({ fill: '#c9a55a' }); c.globalAlpha = ga; }
    }
    if (px > 5) {
      // wall cranes (static; at close zoom the 'far bank close' item draws them turning): a jib and a hanging fall beside each loophole column; derrick cranes on the Bermondsey quay
      c.beginPath();
      for (i = 0; i < B.length; i++) { b = B[i]; if (b.tier !== 0 || b.x0 > xb || b.x1 < xa) continue;
        if (px < 30) b.loops.forEach(function (lx, k) { var cy = Q + b.h - 3.2 - (k % 2) * 5.8, s = k % 2 ? -1 : 1; c.moveTo(lx + s * 0.7, cy); c.lineTo(lx + s * 2.6, cy + 1.6); c.lineTo(lx + s * 0.7, cy + 2.2); c.moveTo(lx + s * 2.6, cy + 1.6); c.lineTo(lx + s * 2.6, cy - 2.5 - H(lx, k) * 3); });
      }
      [[262, 21], [284, 19], [-207, 9]].forEach(function (d) { if (d[0] < xa - 10 || d[0] > xb + 10) return; c.moveTo(d[0], Q); c.lineTo(d[0], Q + d[1] * 0.45); c.lineTo(d[0] - 7, Q + d[1]); c.moveTo(d[0], Q + d[1] * 0.45 + 1); c.lineTo(d[0] - 7, Q + d[1]); c.lineTo(d[0] - 7, Q + d[1] - 6); });
      g.paint({ stroke: mixc('#5d564a', '#17192b', n), lw: 'fine' });
      // St Katharine Dock entrance: a ship lying in the lock, her masts and yards rising over the dock bridge
      if (xa < -200 && xb > -216) {
        c.beginPath(); [-210.2, -207.6, -205.2].forEach(function (mx, k) { c.moveTo(mx, Q + 3); c.lineTo(mx, Q + 27 - k * 2); for (var yy = Q + 11; yy < Q + 25 - k * 2; yy += 4.2) { c.moveTo(mx - 2.4 + (yy - Q) * 0.05, yy); c.lineTo(mx + 2.4 - (yy - Q) * 0.05, yy); } });
        g.paint({ stroke: mixc('#6d6556', '#1c1e30', n), lw: 'fine' });
        g.rect(-212, Q + 2.0, 8, 0.5, mixc('#6d6556', '#1c1e30', n));
      }
    }
    if (px > 6.5) {       // the wharf names painted in big letters under the eaves
      for (i = 0; i < B.length; i++) { b = B[i]; if (!b.name || b.x0 > xb || b.x1 < xa) continue; g.text(b.name, (b.x0 + b.x1) / 2, Q + b.h - 1.35, { size: b.kind === 'ware' ? 0.95 : 0.8, fill: mixc('#e7e0cc', '#3a3d55', n), weight: 600, spacing: 0.08, fit: (b.x1 - b.x0) - 2 }); }
    }
    g.alpha(1);
  });
  /* ---------------- close zoom (>= 30 px/m): the far bank comes alive ----------------
     drainpipes with hopper heads, stencilled wharf and floor numbers, wall cranes slowly swinging out over the quay,
     a jigger hoist on each block lifting a sack to an open loophole where a warehouseman reaches for it,
     and an office window or two with a lamp lit inside. */
  function man(c, x, y, h, lean, arm) {      // flat silhouette, feet at y
    var u = h / 1.7; c.moveTo(x + 0.13 * u + lean * u, y + 1.55 * u); c.arc(x + lean * u, y + 1.55 * u, 0.13 * u, 0, 6.283);
    c.moveTo(x - 0.17 * u, y); c.lineTo(x - 0.05 * u, y + 0.8 * u); c.lineTo(x - 0.2 * u + lean * u, y + 1.4 * u); c.lineTo(x + 0.2 * u + lean * u, y + 1.4 * u); c.lineTo(x + 0.05 * u, y + 0.8 * u); c.lineTo(x + 0.17 * u, y); c.closePath();
    if (arm) { c.moveTo(x + 0.15 * u + lean * u, y + 1.36 * u); c.lineTo(x + arm[0] * u, y + arm[1] * u); c.lineTo(x + arm[0] * u, y + arm[1] * u - 0.1 * u); c.lineTo(x + 0.15 * u + lean * u, y + 1.2 * u); c.closePath(); }
  }
  S.under({ z: -89, name: 'far bank close', bbox: [-277, 1, 297, 30], minPx: 30 }, function (g, t) {
    var n = S.state.night, fog = S.state.fog, c = g.ctx, xa = g.visX0(-276), xb = g.visX1(296), i, j, b;
    var ink = mixc('#5d564a', '#17192b', n), pipe = mixc('#6f6656', '#1c1e31', n), sten = mixc('#e2dac4', '#3a3d55', n), sack = mixc('#b9a57c', '#2e2f44', n), fig = mixc('#4c443a', '#121424', n);
    g.alpha(1 - 0.96 * fog);
    for (i = 0; i < B.length; i++) {
      b = B[i]; if (b.tier !== 0 || b.x0 > xb || b.x1 < xa) continue;
      var top = Q + b.h, st = b.kind === 'brew' ? 3.4 : 2.9, nl = 0, y, k;
      for (y = Q + 3.0; y < top - 2.2; y += st) nl++;
      /* drainpipes: one at each end and one between loophole columns, with hopper heads and shoes */
      var dp = [b.x0 + 0.45, b.x1 - 1.7]; if (b.loops.length > 1) dp.push((b.loops[0] + b.loops[1]) / 2);
      c.beginPath(); for (j = 0; j < dp.length; j++) { c.rect(dp[j] - 0.06, Q + 0.2, 0.12, b.h - 0.9); c.moveTo(dp[j] - 0.22, top - 0.55); c.lineTo(dp[j] + 0.22, top - 0.55); c.lineTo(dp[j] + 0.1, top - 0.85); c.lineTo(dp[j] - 0.1, top - 0.85); c.closePath(); c.rect(dp[j] - 0.06, Q + 0.2, 0.32, 0.12); }
      g.paint({ fill: pipe });
      c.beginPath(); for (j = 0; j < dp.length; j++) for (y = Q + 2.4; y < top - 1; y += 1.8) c.rect(dp[j] - 0.09, y, 0.18, 0.06); g.paint({ fill: ink });
      /* stencilled numbers: the wharf number at the quay, floor numbers beside each loophole */
      g.text('No ' + (3 + (b.seed % 17)), b.loops[0] - 2.6, Q + 1.1, { size: 0.42, fill: sten, weight: 700, spacing: 0.06 });
      if (g.px > 45) b.loops.forEach(function (lx) { for (var f = 0; f < nl; f++) g.text(String(f + 1), lx + 0.95, Q + 3.0 + f * st + 1.55, { size: 0.3, fill: sten, weight: 700 }); });
      /* wall cranes: each jib swings slowly between flat against the wall and straight out at us (foreshortened) */
      c.beginPath();
      b.loops.forEach(function (lx, k) {
        var cy = top - 3.2 - (k % 2) * 5.8, s = k % 2 ? -1 : 1, ang = 0.785 * (1 + Math.sin(t * 6.283 / (48 + 7 * k) + H(lx, 3) * 6)), L = 1.9 * Math.cos(ang), px0 = lx + s * 0.7, ex = px0 + s * Math.max(0.12, L);
        c.moveTo(px0, cy - 0.4); c.lineTo(px0, cy + 2.4); c.moveTo(px0, cy + 2.2); c.lineTo(ex, cy + 1.6); c.lineTo(px0, cy); c.moveTo(ex, cy + 1.6); c.lineTo(ex, cy - 2.5 - H(lx, k) * 3);
      });
      g.paint({ stroke: ink, lw: 'fine' });
      b.loops.forEach(function (lx, k) { var cy = top - 3.2 - (k % 2) * 5.8, s = k % 2 ? -1 : 1, ang = 0.785 * (1 + Math.sin(t * 6.283 / (48 + 7 * k) + H(lx, 3) * 6)), ex = lx + s * 0.7 + s * Math.max(0.12, 1.9 * Math.cos(ang)); g.rect(ex - 0.12, cy - 2.6 - H(lx, k) * 3, 0.24, 0.16, ink); });
      /* jigger hoist on the first loophole column: a sack rises from the quay to an open door, is swung in, the fall goes down */
      var lx0 = b.loops[0], lev = Math.min(nl - 1, 1 + Math.floor(H(lx0, 4) * (nl - 1))), dy = Q + 3.0 + lev * st, P = 26 + (b.seed % 7), u = XS.loop(t + b.seed * 3.7, P), sy, sx = lx0 + 0.1, ry0 = top + 1.5;
      g.rect(lx0 - 0.6, dy, 1.2, 2.0, mixc('#4a4034', '#101220', n));                     // the hoist door stands open
      if (u < 0.12) sy = Q + 0.05; else if (u < 0.62) sy = Q + 0.05 + (dy + 0.25 - Q - 0.05) * XS.ease((u - 0.12) / 0.5); else if (u < 0.78) { sy = dy + 0.25; sx = lx0 + 0.1 - 0.5 * clamp((u - 0.66) / 0.1, 0, 1); } else sy = -99;
      c.beginPath();
      c.moveTo(lx0 + 0.1, ry0); c.lineTo(lx0 + 0.1, ry0 + 0.3);
      if (sy > -50) { c.moveTo(lx0 + 0.1, ry0); c.lineTo(sx, sy + 0.85); } else { var fy = ry0 - (ry0 - Q - 0.5) * clamp((u - 0.78) / 0.2, 0, 1); c.moveTo(lx0 + 0.1, ry0); c.lineTo(lx0 + 0.1, fy); }
      g.paint({ stroke: ink, lw: 'hair' });
      if (sy > -50) { c.beginPath(); c.moveTo(sx - 0.3, sy); c.lineTo(sx + 0.3, sy); c.lineTo(sx + 0.24, sy + 0.62); c.lineTo(sx + 0.05, sy + 0.8); c.lineTo(sx - 0.05, sy + 0.8); c.lineTo(sx - 0.24, sy + 0.62); c.closePath(); g.paint({ fill: sack, stroke: ink, lw: 'hair' }); }
      // the warehouseman in the doorway leans out and reaches when the sack arrives; the hooker-on at the quay
      c.beginPath();
      var reach = u > 0.58 && u < 0.78;
      man(c, lx0 - 0.15, dy, 1.55, reach ? 0.18 : 0.02, reach ? [0.6, 1.25] : null);
      g.paint({ fill: mixc('#9a8668', '#2a2b3e', n) });                      // lit from the street against the dark doorway
      c.beginPath();
      var hk = u < 0.14 || u > 0.92;
      man(c, lx0 + 0.85, Q, 1.6, hk ? 0.22 : 0, hk ? [-0.2, 0.7] : [0.35, 0.9]);
      g.paint({ fill: fig });
      if (u > 0.9 || u < 0.12) g.poly([[lx0 - 0.25, Q], [lx0 + 0.45, Q], [lx0 + 0.38, Q + 0.55], [lx0 - 0.18, Q + 0.55]], { fill: sack, stroke: ink, lw: 'hair' });   // the next sack waiting
      /* an office window or two with a lamp lit, a clerk at his desk in one */
      var lit = 0;
      for (j = b.win0; j < b.win1 && lit < 2; j += 4) {
        var wx = WIN[0][j], wy = WIN[0][j + 1]; if (H(wx * 1.7, wy * 2.3 + b.seed) < 0.9 || wy > Q + 9) continue;
        g.rect(wx, wy, WIN[0][j + 2], WIN[0][j + 3], { fill: '#e2bc6a', alpha: 0.55 + 0.45 * n });
        if (lit === 0) { c.beginPath(); c.moveTo(wx + 0.6, wy + 0.85); c.arc(wx + 0.45, wy + 0.85, 0.12, 0, 6.283); c.rect(wx + 0.28, wy, 0.34, 0.72); g.paint({ fill: fig, alpha: 0.8 }); g.rect(wx, wy, WIN[0][j + 2], 0.3, { fill: fig, alpha: 0.6 }); }
        c.beginPath(); c.rect(wx + WIN[0][j + 2] / 2 - 0.02, wy, 0.04, WIN[0][j + 3]); c.rect(wx, wy + WIN[0][j + 3] / 2 - 0.02, WIN[0][j + 2], 0.04); g.paint({ fill: ink });
        lit++;
      }
    }
    g.alpha(1);
  });
});
