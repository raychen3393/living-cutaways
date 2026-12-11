/* BATHS part — women's suite: Z19 caldarium, Z20 tepidarium, Z21 apodyterium + cold basin, Z22 entrance corridor and
   back street (with the garden beyond W17). Fittings (static back), water (dynamic), people, story S11.
   Reads S.state: walv, wcold, k1..k4 (set B is never shut), front (heat). MODESTY: every woman wears a long wrap. */
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, cyc = B.cyc, sin = Math.sin, PI = Math.PI, F = B.FFL;
  var WCL = ['#efe9da', '#cfe0e6', '#e6c070', '#e6bfc0', '#b5483a', '#7a4f8a', '#5f9f8a', '#e9dfc8'];
  var BX = B.WB = { alv: [120.2, 122.0], steps: [122.2, 122.8], bench: [123.2, 125.3], lab: 126.55, tbench: [128.8, 131.4], couch: [131.6, 133.0],
    niche0: 134.4, abench: [134.0, 137.7], basin: [138.6, 141.1], spout: [140.9, 1.5], keeper: 143.0, pave: [144.9, 146.7], road: [146.7, 150.9], pave2: [150.9, 152.4] };

  /* ======================= Z19 women's caldarium ======================= */
  S.back({ z: -15, name: 'women:caldarium', bbox: [120, 0.4, 127.8, 5.7] }, function (g) {
    var c = g.ctx, x, i;
    /* fluted white vault, window high in the back wall */
    c.beginPath(); for (x = 120.2; x < 127.7; x += 0.22) { c.moveTo(x, 3.52); c.lineTo(x, 5.55); } g.paint({ stroke: C.stuccoSh, lw: 'hair' });
    K.window(g, 123.7, 3.6, 0.6, 1.0, { type: 'grid', cols: 2, rows: 3, glass: '#bfe3df', frame: C.bronzeOld, sill: false });
    for (x = 123.0; x < 127.6; x += 1.5) g.rect(x - 0.1, 1.65, 0.2, 1.85, { fill: '#8a3a5a', stroke: INK, lw: 'hair' });                       /* pilasters */
    g.rect(120, 3.38, 7.8, 0.12, { fill: C.stucco, stroke: INK, lw: 'fine' });
    /* alveus back face: marble, sloped back-rest at the furnace end, bronze spout */
    g.rect(120.2, 0.5, 1.8, 0.85, C.marble); g.rect(120.2, 0.5, 1.8, 0.3, { fill: '#dcd6cc', stroke: C.vein, lw: 'hair' }); g.poly([120.2, 0.8, 120.2, 1.65, 120.55, 0.8], '#d6d0c6');
    g.circle(120.3, 1.42, 0.1, { fill: C.bronze, stroke: INK, lw: 'fine' }); g.circle(120.32, 1.55, 0.035, C.bronzeOld);
    /* marble bench along the back wall; masonry pedestal of the labrum is dynamic (water) */
    B.mbench(g, BX.bench[0], BX.bench[1], C.marble);
    B.doorBack(g, 127.1, F, 0.8, 1.9, '#a2675a');
    /* mosaic floor strip: white with a black meander border */
    g.rect(120, F, 7.8, 0.05, '#f4f1ea');
    if (g.px > 30) { c.beginPath(); for (x = 120.1; x < 127.7; x += 0.16) { c.moveTo(x, F + 0.01); c.lineTo(x, F + 0.04); c.lineTo(x + 0.08, F + 0.04); c.lineTo(x + 0.08, F + 0.02); } g.paint({ stroke: '#26242a', lw: 'hair' }); }
    /* tegulae mammatae showing where plaster has fallen at the right-hand end */
    B.plasterHole(g, 122.25, 2.0, 123.1, 2.85, 'mammatae', 0.45, 3);
    if (g.px > 40) { g.rrect(124.1, F + 0.45, 0.16, 0.08, 0.03, { fill: '#9fc9c2', stroke: INK, lw: 'hair' }); g.rrect(124.5, F + 0.45, 0.1, 0.12, 0.03, { fill: C.bronze, stroke: INK, lw: 'hair' });   /* oil flask, comb box */
      [[123.1, 0.47], [125.9, 0.47]].forEach(function (p) { g.path(function (c) { c.moveTo(p[0] - 0.18, p[1]); c.quadraticCurveTo(p[0], p[1] + 0.09, p[0] + 0.18, p[1]); }, { stroke: '#8b6a48', lw: 'fine' }); }); }   /* clogs */
  });
  S.mid({ z: 40, name: 'w labrum', bbox: [125.4, 0.45, 127.7, 1.9] }, function (g) {
    var t = g.t, x = BX.lab; g.rect(x - 0.35, F, 0.7, 0.55, { fill: '#d9d2c2', stroke: INK, lw: 'obj' }); g.rect(x - 0.35, F + 0.5, 0.7, 0.05, C.stucco);       /* masonry pedestal */
    g.path(function (c) { c.moveTo(x - 0.95, 1.38); c.quadraticCurveTo(x - 0.4, 1.0, x, 1.0); c.quadraticCurveTo(x + 0.4, 1.0, x + 0.95, 1.38); c.closePath(); }, { fill: C.marble, stroke: INK, lw: 'obj' });
    g.rect(x - 0.9, 1.33, 1.8, 0.04, C.wCold);
    g.path(function (c) { c.moveTo(x - 0.1, 1.38); c.quadraticCurveTo(x, 1.62 + 0.03 * sin(t * 8), x + 0.1, 1.38); }, { fill: '#d9f0f4', stroke: '#f4fbfc', lw: 'fine', alpha: 0.9 });
    if (g.px > 14) B.spout(g, x + 0.94, 1.36, x + 0.97, F, 0.012, '#d9f0f4', t, 7);
  });
  S.mid({ z: 60, name: 'w alveus water', bbox: [120.2, 0.5, 122.1, 1.7] }, function (g) {
    var L = S.state.walv; K.water(g, 120.2, 122.0, L, { bottom: 0.5, amp: 0.012, len: 0.8, color: XS.col.mix(C.wHot, '#b9d6c4', 0.3), alpha: 0.7 });
    B.spout(g, 120.36, 1.38, 120.75, L, 0.05, '#eaf6f4', g.t, 8);
  });

  /* ======================= Z20 women's tepidarium ======================= */
  S.back({ z: -15, name: 'women:tepidarium', bbox: [128.5, 0.4, 133.3, 5.7] }, function (g) {
    var c = g.ctx, i, x;
    for (i = 0; i < 3; i++) g.rect(128.7 + i * 1.55, 1.85, 1.2, 1.1, { fill: i === 1 ? C.ochre : '#c9a84a', stroke: '#7a241e', lw: 'hair' });        /* yellow panels over the red dado */
    if (g.px > 14) { var pts = []; for (i = 0; i < 6; i++) for (var j = 0; j < 3; j++) { var a = PI * (0.12 + 0.76 * (i + 0.5) / 6); pts.push(130.9 + (1.6 + j * 0.3) * Math.cos(a), 3.2 + (1.6 + j * 0.3) * Math.sin(a)); } for (i = 0; i < pts.length; i += 2) g.rect(pts[i] - 0.07, pts[i + 1] - 0.07, 0.14, 0.14, { fill: C.stuccoSh, stroke: INK, lw: 'hair' }); }   /* coffers */
    B.mbench(g, BX.tbench[0], BX.tbench[1], '#d9d2c2');
    /* massage couch, clothes shelf with folded wraps, an unlit brazier */
    g.rect(BX.couch[0], F + 0.55, 1.4, 0.1, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(BX.couch[0] + 0.05, F, 0.08, 0.55, M.timber.shade); g.rect(BX.couch[1] - 0.13, F, 0.08, 0.55, M.timber.shade);
    g.rrect(BX.couch[0] + 0.02, F + 0.65, 1.36, 0.06, 0.03, { fill: '#e9dfc8', stroke: INK, lw: 'hair' });
    g.rect(131.7, 2.25, 1.3, 0.06, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(131.7, 2.75, 1.3, 0.06, { fill: M.timber.base, stroke: INK, lw: 'fine' });
    if (g.px > 10) for (i = 0; i < 4; i++) { g.rrect(131.75 + i * 0.32, 2.31, 0.28, 0.1 + XS.hash(i, 3) * 0.08, 0.03, { fill: WCL[i], stroke: INK, lw: 'hair' }); if (i % 2) g.rrect(131.8 + i * 0.32, 2.81, 0.22, 0.09, 0.03, { fill: WCL[i + 3], stroke: INK, lw: 'hair' }); }
    g.rect(128.75, F, 0.03, 0.01, INK);
    g.path(function (c) { c.moveTo(132.9, F); c.lineTo(133.0, F + 0.3); c.lineTo(132.6, F + 0.3); c.lineTo(132.7, F); c.closePath(); }, { fill: C.bronzeOld, stroke: INK, lw: 'fine' }); g.rect(132.55, F + 0.3, 0.5, 0.06, { fill: C.bronze, stroke: INK, lw: 'hair' });
    if (g.px > 30) g.ellipse(132.8, F + 0.38, 0.18, 0.03, '#5a5650');
    if (g.px > 36) { for (i = 0; i < 4; i++) g.rrect(129.1 + i * 0.09, F + 0.45, 0.05, 0.1, 0.02, { fill: ['#9fc9c2', '#b5d9a0', '#d9c0e0', '#9fc9c2'][i], stroke: INK, lw: 'hair' }); }   /* glass unguent bottles */
  });

  /* ======================= Z21 women's apodyterium + cold basin ======================= */
  S.back({ z: -15, name: 'women:apodyterium', bbox: [133.9, -0.4, 141.3, 5.5] }, function (g) {
    var c = g.ctx, i, x;
    if (g.px > 10) { c.beginPath(); [1.6, 3.0].forEach(function (y) { c.moveTo(133.9, y); c.lineTo(141.3, y); }); for (x = 135.0; x < 141; x += 1.5) { c.moveTo(x, 1.6); c.lineTo(x, 3.0); } g.paint({ stroke: '#26242a', lw: 'hair' }); }   /* fine black lines on white */
    B.mbench(g, BX.abench[0], BX.abench[1], '#e6dfcf'); B.niches(g, BX.niche0, 6, 2.05, WCL);
    /* lozenge floor */
    g.rect(133.9, F, 4.5, 0.05, '#c9a58c'); if (g.px > 30) { c.beginPath(); for (x = 134.0; x < 138.3; x += 0.2) { c.moveTo(x, F + 0.025); c.lineTo(x + 0.1, F + 0.05); c.lineTo(x + 0.2, F + 0.025); c.lineTo(x + 0.1, F); c.closePath(); } g.paint({ stroke: '#8a5a4a', lw: 'hair' }); }
    /* the cold basin: white plaster back, steps over the parapet, bronze spout */
    g.rect(138.6, 0.65, 2.5, 1.2, '#f6f2e6'); g.rect(138.4, 0.6, 0.2, 0.15, '#e6dfcf');
    g.circle(BX.spout[0], BX.spout[1], 0.09, { fill: C.bronze, stroke: INK, lw: 'fine' }); g.rect(BX.spout[0] - 0.02, BX.spout[1] - 0.03, 0.2, 0.06, { fill: C.bronze, stroke: INK, lw: 'hair' });
    B.doorBack(g, 134.6, F, 0.8, 1.9);
    if (g.px > 26) { g.rect(141.0, 2.0, 0.06, 0.4, INK); g.rrect(140.8, 1.55, 0.4, 0.55, 0.05, { fill: '#d9c0a0', stroke: INK, lw: 'hair' }); }    /* towel on a peg */
    if (g.px > 45) {
      g.path(function (c) { c.moveTo(BX.niche0 + 2.1 - 0.2, 2.1); c.lineTo(BX.niche0 + 2.1 - 0.15, 2.32); c.lineTo(BX.niche0 + 2.1 - 0.05, 2.32); c.lineTo(BX.niche0 + 2.1, 2.1); c.closePath(); }, { fill: '#e6bfc0', stroke: INK, lw: 'hair' });
      g.circle(BX.niche0 + 2.1 - 0.1, 2.38, 0.05, { fill: '#e9c9a0', stroke: INK, lw: 'hair' });                                      /* a bone doll left in niche IV */
      g.circle(135.3, F + 0.5, 0.06, { fill: '#c9c3ba', stroke: C.bronze, lw: 'fine' }); g.line(135.3, F + 0.44, 135.3, F + 0.36, { stroke: C.bronze, lw: 'fine' });   /* hand mirror */
      c.beginPath(); for (i = 0; i < 5; i++) { c.moveTo(136.2 + i * 0.05, F + 0.455); c.lineTo(136.25 + i * 0.05, F + 0.47); } g.paint({ stroke: '#e9e0c0', lw: 'fine' });   /* bone hairpins */
    }
  });
  S.mid({ z: 60, name: 'w cold basin', bbox: [138.5, -0.4, 141.2, 1.7] }, function (g) {
    var L = S.state.wcold; K.water(g, 138.6, 141.1, L, { bottom: -0.35, amp: 0.02, len: 0.7, color: C.wCold, alpha: 0.66 });
    if (L > -0.3) { B.spout(g, BX.spout[0] + 0.15, BX.spout[1], BX.spout[0] - 0.12, L, 0.04, '#e6f6fa', g.t, 9); if (g.px > 20) g.ellipse(BX.spout[0] - 0.12, L, 0.14, 0.025, { stroke: '#f4fbfc', lw: 'fine' }); }
  });
  S.emitter({ kind: 'spray', x: 140.78, y: 0.65, rate: 10, life: 0.35, vel: [0, 0.6], spread: 0.6, size: 0.025, grow: 0, minPx: 16, on: function (t, S) { return S.state.wcold > 0.3; } });

  /* ======================= Z22 corridor, back street, garden ======================= */
  S.back({ z: -15, name: 'women:corridor', bbox: [141.9, 0.1, 144.3, 3.3] }, function (g) {
    g.rect(142.1, 0.15, 1.2, 0.42, { fill: M.timber.base, stroke: INK, lw: 'fine' }); g.rect(142.1, 0.5, 1.2, 0.07, M.timber.light);
    K.lamp(g, 143.6, 2.3, { type: 'oil', on: false, size: 0.13 }); g.rect(143.5, 2.15, 0.2, 0.04, INK);
    g.ellipse(142.55, 0.6, 0.14, 0.04, { fill: C.bronze, stroke: INK, lw: 'hair' }); if (g.px > 40) g.dots([142.5, 0.62, 142.6, 0.61, 142.55, 0.63], 0.018, { fill: '#c9a64a' });
  });
  S.back({ z: -40, name: 'back street + garden', bbox: [144.9, -0.4, 156, 6] }, function (g) {
    var c = g.ctx, i;
    /* the far side of the back street: a plain house wall, a door, a painted notice MVLIER by the women's door */
    g.rect(144.9, 0, 7.5, 3.6, '#e2d2b2'); g.rect(144.9, 0, 7.5, 0.6, '#c9b591'); g.shade(144.9, 3.0, 7.5, 0.6, 0.14);
    K.door(g, 149.2, 0, 0.9, 1.9, { type: 'plank', color: 'timberDark' }); K.window(g, 146.4, 2.2, 0.5, 0.6, { type: 'grid', cols: 2, rows: 2, glass: '#5a5048', sill: false });
    g.rect(145.05, 2.62, 1.3, 0.34, { fill: '#f1ebdd', stroke: INK, lw: 'fine' }); g.text('MVLIER', 145.7, 2.79, { size: 0.2, minPx: 5, align: 'center', baseline: 'middle', fill: C.red, font: 'display', spacing: 0.04 });
    if (g.px > 30) { g.text('AED·L·CVSPIVM', 148.4, 3.15, { size: 0.12, minPx: 5, align: 'center', baseline: 'middle', fill: C.red, font: 'display', alpha: 0.7 }); }     /* an election slogan */
    /* the garden beyond W17: fig tree, vine on a pergola, beds */
    g.rect(153.0, -0.3, 3.0, 0.3, '#6e5a42'); g.rect(153, 0, 3, 0.06, '#7d9a5a');
    K.tree(g, 154.3, 0, { h: 4.6, type: 'round', seed: 7 });
    g.rect(155.3, 0, 0.08, 2.6, M.timberDark.base); g.rect(152.6, 2.55, 3.4, 0.08, M.timberDark.base);
    for (i = 0; i < 14; i++) g.circle(152.5 + i * 0.26, 2.7 + XS.hash(i, 3) * 0.25, 0.16, XS.hash(i, 4) > 0.5 ? '#5f8f55' : '#6fa062');
    if (g.px > 18) for (i = 0; i < 5; i++) g.dots([152.7 + i * 0.6, 2.42, 152.75 + i * 0.6, 2.36, 152.65 + i * 0.6, 2.36], 0.04, { fill: '#6a3f6a' });   /* grapes */
    K.shrub(g, 155.2, 0.06, { w: 0.8 }); K.bench(g, 151.3, 0, 0.9, {});
  });
  S.front({ name: 'W17 garden wall', bbox: [152.3, -0.7, 153.1, 3.4] }, function (g) { K.wall(g, 152.4, -0.6, 0.6, 3.8, 'stone'); g.rect(152.35, 3.2, 0.7, 0.1, { cut: 'tile', lw: 'obj' }); });
  /* pack donkeys with panniers of split logs, standing along the kerb */
  [147.2, 148.6, 150.0].forEach(function (x, i) {
    S.person({ critter: 'horse', at: [x, -0.3], facing: -1, name: ['Asellus', 'Niger', 'Pulla'][i], role: 'Pack-donkey', note: 'Carrying split logs for the furnaces, two panniers a side.', critterOpts: { moving: false, h: 1.05, color: ['#8a7a6a', '#5d5048', '#9a8a78'][i], mane: '#3a3028' }, z: 30 });
  });
  S.mid({ z: 31, name: 'panniers', bbox: [146, -0.3, 151.2, 1.4], minPx: 5 }, function (g) {
    [147.2, 148.6, 150.0].forEach(function (x, i) { var y = [0.58, 0.54, 0.64][i], bob = 0.01 * sin(g.t * (1.1 + 0.3 * i) + i * 2), k;   /* r4: three different loads */
      if (i === 0) { g.rrect(x - 0.32, y - 0.2 + bob, 0.5, 0.36, 0.06, { fill: '#b59a5a', stroke: INK, lw: 'fine' }); if (g.px > 16) g.line(x - 0.3, y - 0.05 + bob, x + 0.16, y - 0.05 + bob, { stroke: '#7d6a3a', lw: 'hair' });
        for (k = 0; k < 4; k++) g.circle(x - 0.22 + k * 0.11, y + 0.2 + bob, 0.055, { fill: '#d9b98a', stroke: '#7d5a3a', lw: 'hair' }); }
      else if (i === 1) { g.rrect(x - 0.36, y - 0.16 + bob, 0.6, 0.28, 0.04, { fill: '#7a5a3a', stroke: INK, lw: 'fine' });   /* sacks of charcoal */
        for (k = 0; k < 2; k++) g.path(function (c) { var sx = x - 0.24 + k * 0.3, sy = y + 0.12 + bob; c.moveTo(sx - 0.13, sy); c.quadraticCurveTo(sx - 0.15, sy + 0.22, sx, sy + 0.25); c.quadraticCurveTo(sx + 0.15, sy + 0.22, sx + 0.13, sy); c.closePath(); }, { fill: '#3a3632', stroke: INK, lw: 'hair' }); }
      else { g.path(function (c) { c.moveTo(x - 0.45, y - 0.05 + bob); c.lineTo(x + 0.35, y + 0.0 + bob); c.lineTo(x + 0.4, y + 0.42 + bob); c.lineTo(x - 0.5, y + 0.36 + bob); c.closePath(); }, { fill: '#8f7a4a', stroke: INK, lw: 'fine' });   /* a bundle of olive prunings */
        if (g.px > 14) { var cc = g.ctx; cc.beginPath(); for (k = 0; k < 7; k++) { cc.moveTo(x - 0.52, y + 0.02 + k * 0.05 + bob); cc.lineTo(x + 0.45, y + 0.05 + k * 0.055 + bob); } g.paint({ stroke: '#5d4a2a', lw: 'hair' }); }
        g.line(x - 0.05, y - 0.06 + bob, x - 0.05, y + 0.43 + bob, { stroke: '#c9b28a', lw: 'fine' }); } });
  });

  /* ======================= PEOPLE ======================= */
  var n = 0; function wb(o) { return cos.womanB(500 + (n++), o); } function mdc(o) { return cos.maid(560 + (n++), o); }
  var chatS = function (o) { return cyc([['sit+talk', 4], ['sit', 5]], o); };
  /* Z19 caldarium (16) */
  [120.55, 121.0, 121.45, 121.85].forEach(function (x, i) { var back = 0;   /* r3: four on the step, above the water, tinted below */
    P(S, x, 0.36, i === 2 ? chatS(1) : 'sit', wb(), i < 3 ? 1 : -1, 'Bather', ['Up to the shoulders in water at about 39 degrees.', 'Leaning on the sloped marble back-rest.', 'Swapping news across the pool.', 'Fanning her face with a wet hand.', 'Says the men\'s pool is twice the size. She is right.'][i], { z: 61 + i * 0.1 }); });
  S.mid({ z: 64, name: 'w alveus tint', bbox: [120.2, 0.5, 122.0, 1.2] }, function (g) { var L = S.state.walv; if (L > 0.52) { g.rect(120.22, 0.5, 1.76, L - 0.5, { fill: C.wHot, alpha: 0.55 }); g.line(120.22, L, 121.98, L, { stroke: '#e6f4f0', lw: 'fine' }); } });
  [[125.7, 1], [126.0, 1], [127.1, -1], [127.4, -1]].forEach(function (e, i) { P(S, e[0], F, cyc([['inspect', 2.5], ['stand', 2], ['drink', 1.5, 'sponge']], i * 1.3), wb(), e[1], 'Bather', 'Splashing cool water from the labrum on her face and arms.', { z: i === 0 || i === 3 ? 52 : 38 }); });
  [[123.4, 'sit+talk'], [124.1, 'sit'], [124.8, 'sit+talk']].forEach(function (e, i) { P(S, e[0], F, i === 1 ? chatS(3) : e[1], wb(), i === 2 ? -1 : 1, 'Bather', ['Talking about a wedding.', 'Listening, and sweating.', 'Talking about the price of oil.'][i], { z: 46 }); });
  P(S, 123.1, F, cyc([['reach', 2, 'bottle'], ['stand', 3]]), mdc(), 1, 'Slave-girl', 'Pouring oil into her mistress\'s palm.', { z: 48 });
  P(S, 125.25, F, cyc([['carryStand', 3], ['reach', 2]]), mdc(), -1, 'Slave-girl', 'Holding a warm towel ready.', { carry: 'towel', z: 52 });
  P(S, 126.95, F, cyc([['crouch+inspect', 3], ['reach', 2, 'sponge']]), wb({ garmentColor: '#e6c070' }), -1, 'Mother', 'Washing her little boy\'s hair at the labrum.', { z: 54 });
  P(S, 126.6, F, cyc([['cheer', 1.2], ['stand', 2], ['cheer', 0.8]]), cos.boyB(571), 1, 'Small boy', 'Protesting loudly. Boys this young still come to the women\'s side with their mothers.', { z: 55 });
  P(S, 122.9, F, cyc([['reach', 2.5, 'pail'], ['stand', 3, 'pail']]), cos.maid(572, { garmentColor: '#c9a85a', build: 0.9 }), 1, 'Balneatrix', 'The women\'s bath-attendant, with a jug of hot water for the alveus steps.', { name: 'Fortunata', z: 56 });
  /* Z20 tepidarium (11) */
  [[128.95, 'sit'], [129.5, 'sit+talk'], [130.05, 'sit'], [130.6, 'sit+drink'], [131.15, 'sit']].forEach(function (e, i) { P(S, e[0], F, i === 2 ? chatS(4) : e[1], wb(), i % 2 ? -1 : 1, 'Bather', ['Warming up slowly: 25 degrees in here.', 'Telling a long story.', 'Dozing against the wall.', 'Sipping warm water and wine.', 'Waiting for her maid.'][i], { z: 44 }); });
  P(S, 131.7, F + 0.82, 'sleep', wb({ garmentColor: '#cfe0e6' }), -1, 'Client', 'Face down on the couch, being rubbed with scented oil.', { z: 44 });
  P(S, 132.55, F, cyc([['reach', 2], ['hammer', 2.5]]), cos.maid(573, { garmentColor: '#e9dfc8', sleeves: 'none' }), -1, 'Unctrix', 'A woman masseuse: oil from the flask at her belt, then long strokes.', { name: 'Phoebe', z: 52 });
  P(S, 129.8, F, 'sitGround', cos.girl(574), 1, 'Girl', 'Playing knucklebones on the warm floor.', { z: 54, scale: 0.95 }); P(S, 130.3, F, cyc([['sitGround', 3], ['cheer', 1]]), cos.girl(575), -1, 'Girl', 'Winning at knucklebones.', { z: 54 });
  P(S, 131.6, F, cyc([['reach', 2.5, 'bottle'], ['talk', 3, 'bottle'], ['point', 2, 'bottle']]), cos.woman(576, { garmentColor: '#7a4f8a', hat: 'headscarf', hatColor: '#e2a93b' }), -1, 'Perfume-seller', 'Showing little glass bottles of rose and myrrh oil.', { z: 56 });
  /* Z21 apodyterium (16) */
  P(S, 134.2, F, 'sit', cos.maid(577, { garmentColor: '#8d8676' }), 1, 'Capsaria', 'A woman clothes-minder. She remembers every niche.', { name: 'Ianuaria', z: 46 });
  P(S, 137.3, F, cyc([['sit', 5], ['point', 2]]), cos.maid(578, { garmentColor: '#8b6a48' }), -1, 'Capsaria', 'Keeping an eye on the niches and on the door.', { z: 46 });
  [[134.8, 'strap'], [135.25, 'reach'], [135.7, 'strap'], [136.15, 'stand'], [136.6, 'reach'], [135.45, 'sit'], [136.85, 'sit+talk']].forEach(function (e, i) {
    var sit = e[1].indexOf('sit') === 0; P(S, e[0], F, sit ? e[1] : cyc([[e[1], 4], ['stand', 2], ['reach', 2]], i), i < 3 ? cos.woman(580 + i) : wb(), i % 2 ? -1 : 1, 'Bather', ['Unpinning her palla.', 'Folding her tunic into a niche.', 'Changing into a bathing wrap.', 'Waiting for a friend.', 'Reaching her sandals down from the niche.', 'Plaiting her hair up out of the water.', 'Comparing hairpins.'][i], { z: sit ? 44 : 36 + i }); });
  [[139.2, 1], [139.9, -1], [140.5, -1]].forEach(function (e, i) { P(S, e[0], -0.35, cyc([[['cheer', 'reach', 'wave'][i], 1.5], ['stand', 2.5 + i * 0.6], ['crouch', 1.6], ['reach', 2], ['stand', 1.5 + i], ['cheer', 1]], i * 2.3), wb(), e[1], 'Bather', ['Shrieking: the water is about 15 degrees.', 'Under the spout, gasping.', 'Daring her friend to duck right under.'][i], { z: 50 }); });
  P(S, 137.85, 0.6, cyc([['wave', 2], ['stand', 3]]), cos.girl(584), 1, 'Little girl', 'Not going in. Absolutely not.', { z: 52 }); P(S, 136.4, F, cyc([['dance', 3], ['stand', 2]]), cos.girl(585), -1, 'Little girl', 'Dancing about with a doll.', { z: 54 });
  P(S, 135.0, F, cyc([['carryStand', 4], ['talk', 3]]), cos.woman(586, { garmentColor: '#8b6a48', hair: '#d8d5cc', build: 0.85 }), 1, 'Cake-seller', 'An old woman selling honey-cakes from a tray: a quadrans each.', { carry: 'food', z: 56 });
  P(S, 136.95, F, 'talk', cos.woman(587, { garmentColor: '#7a4f8a', cape: '#e2a93b' }), 1, 'Lady', 'Arriving with her own toilet box, as rich women did.', { name: 'Vibia', z: 50 }); P(S, 137.45, F, 'carryStand', mdc(), -1, 'Lady\'s maid', 'Carrying a silver-and-bronze toilet box: mirror, combs, pins and scent.', { carry: 'box', carryColor: '#c9c3ba', z: 52 });
  /* Z22 corridor + back street (12) */
  P(S, BX.keeper - 0.4, 0.15, cyc([['sit', 6], ['sit+talk', 3]]), cos.woman(588, { garmentColor: '#6f6a5a', hair: '#d8d5cc', hat: 'headscarf', hatColor: '#8d8a84', build: 0.84 }), 1, 'Doorkeeper', 'Takes the entrance money in a bronze bowl. Women seem often to have paid more than men.', { name: 'Hedone', z: 46 });
  P(S, 151.55, 0, 'sit', cos.old(590, { garment: 'tunic', garmentColor: '#8b6a48' }), 1, 'Old man', 'Sits on the garden-wall bench every afternoon and watches the street.', { z: 46 });
  P(S, 150.75, -0.3, cyc([['talk', 3, 'staff'], ['point', 2, 'staff'], ['stand', 4, 'staff']]), cos.hood(591), 1, 'Donkey driver', 'Waiting to unload: the furnaces take his whole train of logs every day.', { z: 32 });
  P(S, 145.2, 0, function (t) { var c = t % 3.2; return { pose: c < 0.5 || (c > 1.6 && c < 2.1) ? 'reach' : 'stand' }; }, cos.girl(592), 1, 'Girl', 'Playing catch with a ball of rags.', { z: 34, phase: 0 });
  P(S, 146.35, 0, function (t) { var c = (t + 1.6) % 3.2; return { pose: c < 0.5 || (c > 1.6 && c < 2.1) ? 'reach' : 'stand' }; }, cos.girl(593), -1, 'Girl', 'Throwing the ball back.', { z: 34, phase: 0 });
  S.mid({ z: 35, name: 'rag ball', bbox: [145, 0.6, 146.6, 2.2], minPx: 8 }, function (g) { var c = (g.t % 3.2) / 1.6, k = c % 1, dir = c < 1 ? 1 : -1, x0 = dir > 0 ? 145.4 : 146.15, x1 = dir > 0 ? 146.15 : 145.4;
    g.circle(x0 + (x1 - x0) * k, 1.0 + 0.9 * 4 * k * (1 - k), 0.06, { fill: '#c9b28a', stroke: INK, lw: 'hair' }); });
  P(S, 155.0, 0.06, cyc([['dig', 5], ['stand', 2], ['dig', 3]]), cos.tunic(594, { garmentColor: '#6f8f5a', hat: 'straw' }), -1, 'Gardener', 'Digging round the fig tree in the garden next door.', { z: 20 });
  S.person({ critter: 'dog', at: [152.05, 0], facing: -1, role: 'Dog', note: 'Waiting for its mistress outside the women\'s door.', critterOpts: { moving: false } });
  S.walker({ costume: cos.worker(595, { child: true, build: 0.7 }), role: "Plumber's boy", note: 'Shouldering a ten-foot length of lead pipe, the shortest length Vitruvius allows (8.6.4), round to the service gate.', carry: 'pipe', route: [[152.2, 0], [145.0, 0]], mode: 'pingpong', speed: 1.1, offset: 5, stops: [{ i: 1, dur: 6, pose: 'carryStand', note: 'Asking the doorkeeper the way. He is not allowed in.' }] });
  /* the fuller's boy takes the ash basket handed out by the ash-boy (S3, same 90 s loop and offset) */
  S.story({ name: 'fuller boy', loop: 90, offset: 20, actors: { f: { role: "Fuller's boy", costume: cos.boy(596, { garmentColor: '#a89272' }), note: 'Ash and lye are used in fulling cloth.' } }, script: function (a) {
    a.f.at(147.0, 0, -1).note('Waiting for the ash basket').until(44, 'stand').pose('reach', 2.5).carry('basket', 'head').note('Taking the furnace ash to the fullery: lye for washing cloth').walkTo(152.2, 0, { speed: 0.9 }).hide(18)
      .teleport(152.2, 0).carry(null).walkTo(147.0, 0, { speed: 1.0 });
  } });
  /* women arriving in pairs with their maids */
  [0, 1].forEach(function (k) { S.story({ name: 'arrivals ' + k, loop: 70, offset: k * 35, actors: { w: { role: 'Lady', costume: cos.woman(597 + k) }, m: { role: 'Maid', costume: cos.maid(599 + k), carry: 'basket' } }, script: function (a) {
    a.w.at(152.2, 0, -1).note('Arriving for her bath').walkTo([[144.6, 0.15], [143.4, 0.15]], { speed: 1.0 }).pose('reach', 3, { note: 'Paying the doorkeeper for herself and her maid' }).walkTo([[141.9, 0.3], [141.5, 0.45]], { speed: 1.0 }).hide(40);
    a.m.at(152.9, 0, -1).note('Following with a basket of towels and oil').carry('basket', 'hands').walkTo([[144.6, 0.15], [143.9, 0.15]], { speed: 1.0 }).wait(3, 'carryStand').walkTo([[141.9, 0.3], [141.5, 0.45]], { speed: 1.0 }).hide(40);
  } }); });

  /* S11 — mother, daughter and maid take the women's bath (loop ~220 s). The mother is two actors: street dress / wrap. */
  S.story({ name: 'S11 mother child maid', offset: 30, actors: {
    m1: { name: 'Calpurnia Rufa', role: 'Matron', costume: cos.woman(610, { garmentColor: '#a8322a', cape: '#e2a93b' }) },
    m2: { name: 'Calpurnia Rufa', role: 'Matron (bathing)', costume: cos.womanB(610, { garmentColor: '#cfe0e6' }) },
    c: { name: 'Tertia', role: 'Her daughter, 6', costume: cos.girl(611) },
    s: { name: 'Lalage', role: 'Her maid', costume: cos.maid(612), carry: 'towel' } }, script: function (a) {
    var IN = [[144.6, 0.15], [143.4, 0.15]], CORR = [[141.9, 0.3], [141.3, 0.45]];
    a.m1.at(151.5, 0, -1).note('Crossing the back street to the women\'s door').walkTo(IN, { speed: 1.0 }).pose('reach', 3, { note: 'Paying the doorkeeper. At the Vipasca mines women paid twice what men paid.' })
      .walkTo(CORR.concat([[136.0, 0.45]]), { speed: 1.0 }).pose('strap', 10, { note: 'Undressing; the maid folds her things into a niche' });
    var tU = a.m1.time();
    a.s.at(152.6, 0, -1).note('Following her mistress').walkTo([[144.6, 0.15], [144.0, 0.15]], { speed: 1.0 }).wait(3, 'carryStand').walkTo(CORR.concat([[136.7, 0.45]]), { speed: 1.0 })
      .pose('reach', 5, { note: 'Putting the clothes in niche III' }).until(tU, 'carryStand');
    a.c.at(152.1, 0, -1).note('Holding her mother\'s hand').walkTo([[144.6, 0.15], [143.8, 0.15]], { speed: 1.0 }).wait(3, 'stand').walkTo(CORR.concat([[136.5, 0.45]]), { speed: 1.0 }).until(tU, 'stand')
      .note('Being sent into the cold basin first').walkTo([[137.8, 0.6], [138.4, 0.75], [138.8, 0.75], [139.4, -0.1]], { speed: 0.6 }).pose('cheer', 5, { note: 'Shrieking: about 15 degrees' })
      .walkTo([[138.8, 0.75], [138.4, 0.75], [137.8, 0.6], [137.3, 0.45]], { speed: 0.9 });
    var tC = a.c.time();
    a.m2.at(136.0, 0.45, -1).hide(tU).note('In her bathing wrap, making Tertia go in').walkTo(137.4, 0.45, { speed: 0.8 }).until(tC, 'point')
      .note('To the warm room').walkTo([[133.6, 0.45], [130.4, 0.45]], { speed: 0.9 }).pose('sit', 20, { note: 'On the warm bench while her maid pins up her hair' });
    var tT = a.m2.time();
    a.c.walkTo(131.2, 0.45, { speed: 0.9 }).until(tT, 'sitGround', { note: 'Fidgeting on the warm floor' });
    a.s.walkTo([[133.6, 0.45], [130.85, 0.45]], { speed: 0.9 }).until(tT - 20, 'carryStand').pose('reach', 20, { facing: -1, note: 'Pinning her mistress\'s hair up in a plaited coil' });
    a.m2.note('To the hot room').walkTo([[128.1, 0.45], [126.0, 0.45]], { speed: 0.9 }).pose('inspect', 6, { note: 'Splashing water from the labrum' })
      .walkTo([[122.8, 0.45], [122.5, 0.75], [122.1, 1.05], [121.7, 0.36]], { speed: 0.6 }).pose('sit', 20, { facing: -1, note: 'In the hot pool, about 39 degrees' })
      .walkTo([[122.1, 1.05], [122.5, 0.75], [122.8, 0.45]], { speed: 0.6 });
    var tA = a.m2.time();
    a.c.walkTo(123.0, 0.45, { speed: 1.0 }).until(tA, 'stand', { note: 'Not allowed in the hot pool' });
    a.s.walkTo(123.4, 0.45, { speed: 0.9 }).until(tA, 'carryStand', { note: 'Waiting with a warm towel' });
    a.m2.note('Back to dress').walkTo([[128.1, 0.45], [133.6, 0.45], [136.0, 0.45]], { speed: 1.0 }).pose('strap', 9, { note: 'Drying and dressing' });
    var tD = a.m2.time(); a.m2.hide(1);
    a.c.walkTo([[128.1, 0.45], [133.6, 0.45], [136.5, 0.45]], { speed: 1.0 }).until(tD, 'stand');
    a.s.walkTo([[128.1, 0.45], [133.6, 0.45], [136.8, 0.45]], { speed: 1.0 }).until(tD - 6, 'carryStand').pose('reach', 6, { note: 'Fetching the clothes from the niche' });
    a.m1.hide(tD - a.m1.time()).note('Dressed again').walkTo(135.3, 0.45, { speed: 0.8 }).pose('reach', 4, { note: 'Buying Tertia a honey-cake' })
      .walkTo([[141.3, 0.45], [141.9, 0.3]].concat([[143.4, 0.15], [144.6, 0.15], [151.5, 0]]), { speed: 1.0 }).hide(10);
    a.c.walkTo(135.6, 0.45, { speed: 0.8 }).wait(4, 'stand', { note: 'Getting a honey-cake' }).walkTo([[141.3, 0.45], [141.9, 0.3], [143.4, 0.15], [144.6, 0.15], [152.1, 0]], { speed: 1.0 }).hide(10);
    a.s.walkTo([[141.3, 0.45], [141.9, 0.3], [143.4, 0.15], [144.6, 0.15], [152.6, 0]], { speed: 1.0 }).hide(10);
  } });

  /* wanderers drifting between the three women's rooms */
  S.poi('wapod', 135.6, { pose: 'reach', dur: [3, 6], note: 'Looking for her niche' }); S.poi('wcald', 125.6, { pose: 'inspect', dur: [3, 5], note: 'A splash at the labrum', facing: 1 }); S.poi('wtepid', 131.8, { pose: 'talk', dur: [4, 8], note: 'Looking at the perfume-seller\'s bottles' });
  S.wander({ n: 6, floors: ['wapod', 'wtepid', 'wcald'], costume: function (i) { return cos.womanB(640 + i); }, role: 'Bather', seed: 31, speed: [0.5, 0.9], notes: ['Going round the women\'s rooms', 'Looking for her sister'] });

  S.zone({ x: 123.9, y: 4.75, w: 6, title: 'Women\'s caldarium', minPx: 12, maxPx: 70 }); S.zone({ x: 130.9, y: 4.4, w: 3.6, title: 'Tepidarium', minPx: 16, maxPx: 70 });
  S.zone({ x: 137.6, y: 4.3, w: 6, title: 'Women\'s apodyterium', minPx: 12, maxPx: 70 }); S.zone({ x: 148.6, y: 4.6, w: 6, title: 'Back street', minPx: 12, maxPx: 60 });
});
