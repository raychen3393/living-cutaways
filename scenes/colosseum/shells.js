/* COLOSSEUM part — room shells: what is seen through the voids of the cut (BACK band).
   The poché in FRONT covers everything except the voids, so these fills are generous rectangles. */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, PI = Math.PI;
  var PL = '#eadfc6', PLD = '#d6c9ac', TUF = '#a89b85', TUFD = '#8b7f6c', TRV = '#dccfb1', TRVD = '#c2b594', DARK = '#4a4038';

  [-1, 1].forEach(function (s) {
    var N = s > 0;
    function R(g, x0, y0, x1, y1, st) { g.rect(Math.min(x0 * s, x1 * s), y0, Math.abs(x1 - x0), y1 - y0, st); }
    function L(g, x0, y0, x1, y1, st) { g.line(x0 * s, y0, x1 * s, y1, st || g.ink('fine')); }
    function bb(x0, y0, x1, y1) { return s < 0 ? [-x1, y0, -x0, y1] : [x0, y0, x1, y1]; }
    /* an annular corridor seen end-on: wall colour, receding rings to read as a tunnel, travertine dado courses */
    function tunnel(g, x0, x1, y0, ys, yc, wall, o) {
      o = o || {}; var cx = (x0 + x1) / 2 * s, w = x1 - x0, i;
      R(g, x0 - 0.1, y0, x1 + 0.1, yc + 0.1, wall);
      for (i = 1; i <= 3; i++) { var k = 1 - i * 0.17; g.path(function (c) { K.archPath(c, cx + s * w * 0.06 * i, y0, w * k, (yc - ys) * k, (ys - y0) * k, 'round'); }, { fill: XS.col.shade(wall, -0.07 * i), stroke: i === 1 && g.px > 8 ? XS.col.shade(wall, -0.3) : undefined, lw: 'hair' }); }
      if (o.dado) R(g, x0 - 0.1, y0, x1 + 0.1, y0 + (o.dadoH || 1.2), { fill: o.dado, alpha: 0.9 });
      R(g, x0 - 0.1, y0, x1 + 0.1, y0 + 0.07, XS.col.shade(TRV, -0.15));
    }
    function pier(g, x0, x1, y0, y1) {    // a travertine pier of the next bay seen through the arch on the cut
      R(g, x0 - 0.05, y0, x1 + 0.05, y1, TRV);
      if (g.px > 7) { for (var y = y0 + 0.75; y < y1 - 0.2; y += 0.75) L(g, x0, y, x1, y, { stroke: TRVD, lw: 'hair' }); }
      R(g, x0, y0, x1, y0 + 0.5, { fill: TRVD }); R(g, x0 + (x1 - x0) * 0.62, y0, x1, y1, { fill: '#000', alpha: 0.07 });
    }
    function statue(g, x, y) {   // marble figure 2.4 m on a 0.8 m plinth
      R(g, x - 0.45, y, x + 0.45, y + 0.8, { fill: col.marbleSh, stroke: INK, lw: 'fine' });
      K.person(g, x * s, y + 0.8, { costume: { skin: '#eee9dd', hair: '#e2ddd0', garment: 'toga', garmentColor: '#eee9dd', top: '#eee9dd', bottom: '#eee9dd', shoes: '#e2ddd0' }, pose: 'point', facing: s, scale: 1.37, t: 0 });
    }

    /* ------------------------------ ground storey ------------------------------ */
    S.back({ z: -20, name: 'shell ground ' + s, bbox: bb(24, 0, 78.2, 10.7) }, function (g) {
      /* podium service gallery */
      R(g, 24.9, 0, 26.4, 2.5, '#b3a58b'); g.shade(Math.min(24.9 * s, 26.4 * s), 1.7, 1.5, 0.8, 0.2);
      /* corridor 4: the senators' corridor, stucco vault and marble dado */
      R(g, 26.3, 0, 31.0, 4.4, col.stucco);
      R(g, 28.5, 0, 31.1, 1.3, { fill: col.marble }); R(g, 28.5, 1.3, 31.1, 1.42, { fill: col.vein });
      if (g.px > 10) { for (var i = 0; i < 4; i++) L(g, 28.7 + i * 0.6, 0.1, 28.7 + i * 0.6, 1.3, { stroke: col.marbleSh, lw: 'hair' }); for (i = 0; i < 5; i++) g.circle((29.0 + i * 0.4) * s, 2.6 + 0.28 * Math.sin(i / 4 * PI), 0.12, { stroke: PLD, lw: 'hair' }); }
      if (!N) {   // mouth of the emperor's private passage: stucco reliefs round a dark vault
        g.path(function (c) { K.archPath(c, -29.8, 0, 1.9, 0.95, 1.5, 'round'); }, { fill: '#5b4b40', stroke: INK, lw: 'fine' });
        g.path(function (c) { K.archPath(c, -29.8, 0, 1.2, 0.6, 1.2, 'round'); }, { fill: '#3a3230' });
        if (g.px > 14) for (i = 0; i < 7; i++) { var a = PI * (i + 0.5) / 7; g.rect(-29.8 + 1.12 * Math.cos(a) - 0.09, 1.5 + 1.12 * Math.sin(a) - 0.09, 0.18, 0.18, { fill: '#fff8ea', stroke: PLD, lw: 'hair' }); }
      }
      /* ring-wall doorways (jambs of tufa) */
      [[31.0, 31.9, 2.6], [42.4, 43.3, 3.0], [47.3, 48.2, 3.4]].forEach(function (d) { R(g, d[0] - 0.05, 0, d[1] + 0.05, d[2] + 0.1, TUFD); R(g, d[0] + 0.25, 0, d[1] - 0.25, d[2] - 0.3, '#6b6052'); });
      /* zone B: radial wall beyond, tufa blocks below, brick-faced concrete above, plastered */
      R(g, 31.9, 0, 42.4, 7.7, PL); K.ashlar(g, Math.min(31.9 * s, 42.4 * s), 0, 10.5, 2.4, { color: TUF, course: 0.6, len: 1.2, seed: 5 + s });
      R(g, 31.9, 2.4, 42.4, 2.5, { fill: col.dado });
      g.shadePoly(C.flat([[31.9, 4.9], [42.4, 7.6], [42.4, 6.9], [31.9, 4.2]], s), 0.14);
      /* corridor 3: white plaster, red dado */
      tunnel(g, 43.3, 47.3, 0, 5.0, 7.4, PL, { dado: col.dado, dadoH: 1.3 });
      /* zone A */
      if (N) {
        R(g, 48.2, 0, 61.3, 9.1, PL); K.ashlar(g, 48.2, 0, 13.1, 3.0, { color: TUF, course: 0.6, len: 1.2, seed: 9 });
        g.shade(48.2, 8.0, 13.1, 1.1, 0.14);
        K.bricks(g, 48.2, 3.0, 13.1, 5.0, { color: '#d1936c', course: 0.12, plain: g.px < 26, seed: 3 });
        /* the latrine recess beyond the cut (reconstruction) */
        g.rect(50, 0, 8, 2.8, { fill: '#8f8473', stroke: INK, lw: 'fine' }); g.shade(50, 2.2, 8, 0.6, 0.22);
        g.rect(50.3, 0, 7.4, 0.5, { fill: col.marbleSh, stroke: INK, lw: 'fine' }); g.rect(50.3, 0.5, 7.4, 0.08, { fill: col.marble, stroke: INK, lw: 'hair' });
        if (g.px > 12) for (var q = 0; q < 8; q++) { g.rect(50.62 + q * 0.9, 0.12, 0.16, 0.3, '#3a3230'); g.circle(50.7 + q * 0.9, 0.44, 0.09, '#3a3230'); }
        g.rect(50.3, -0.02, 7.4, 0.06, col.water);
      } else {
        R(g, 48.2, 0, 61.3, 10.7, PL); K.ashlar(g, -61.3, 0, 13.1, 3.0, { color: TUF, course: 0.6, len: 1.2, seed: 8 });
        K.bricks(g, -61.3, 3.0, 13.1, 6.9, { color: '#d1936c', course: 0.12, plain: g.px < 26, seed: 4 });
        /* locked store under the stair: door and brooms */
        R(g, 48.2, 0, 54.6, 8.6, '#7d6f5e'); K.door(g, -53.4, 0, 1.0, 1.9, { type: 'plank', color: 'timberDark' });
        if (g.px > 9) { K.amphora(g, -50.4, 0, { h: 0.9 }); K.amphora(g, -49.8, 0, { h: 0.9 }); K.amphora(g, -49.2, 0, { h: 0.8 }); g.line(-51.6, 0, -51.3, 1.6, { stroke: col.timberDk, lw: 1.5 }); g.line(-51.9, 0, -51.5, 1.5, { stroke: col.timberDk, lw: 1.5 }); }
      }
      /* pier rings 3, 2 and the façade: next pier seen through the arch */
      pier(g, 61.3, 63.7, 0, 7.2); pier(g, 68.2, 70.6, 0, 7.2); pier(g, 75.4, 78.0, 0, 7.2);
      L(g, 61.3, 4.95, 63.7, 4.95, g.ink('hair')); L(g, 68.2, 4.95, 70.6, 4.95, g.ink('hair')); L(g, 75.4, 4.95, 78, 4.95, g.ink('hair'));
      /* the two outer ambulacra */
      tunnel(g, 63.7, 68.2, 0, 6.3, 9.2, '#e6dcc3'); tunnel(g, 70.6, 75.4, 0, 6.6, 9.3, '#efe6d2');
      if (g.px > 9) {   // stucco coffers of ambulacrum 1 with red and blue paint
        for (var j = 0; j < 7; j++) { var aa = PI * (j + 0.5) / 7, cx = (73.0 - 2.25 * Math.cos(aa)) * s, cy = 6.6 + 2.55 * Math.sin(aa); g.rect(cx - 0.2, cy - 0.2, 0.4, 0.4, { fill: j % 2 ? '#b85a4a' : '#6f8fb0', stroke: '#fff8ea', lw: 'fine' }); }
      }
      /* drinking fountain against pier ring 2, lion-head spout */
      R(g, 67.7, 0, 68.25, 0.9, { fill: col.marble, stroke: INK, lw: 'fine' }); R(g, 67.2, 0.75, 68.2, 0.95, { fill: col.marbleSh, stroke: INK, lw: 'fine' }); g.circle(68.05 * s, 1.35, 0.14, { fill: col.bronze, stroke: INK, lw: 'hair' });
      /* painted notice in red letters; entrance numeral over the arch (inside face) */
      if (g.px > 16) { R(g, 71.2, 1.6, 73.0, 2.6, { fill: '#f6efdc', stroke: INK, lw: 'hair' }); for (var r = 0; r < 4; r++) L(g, 71.35, 2.42 - r * 0.2, 72.85 - (r === 3 ? 0.6 : 0), 2.42 - r * 0.2, { stroke: col.dado, lw: 'fine' }); }
      /* bronze lamp chains */
      if (g.px > 8) { [65.95, 73.0].forEach(function (x) { L(g, x, 9.1, x, 6.0, { stroke: col.bronze, lw: 'hair' }); g.rect(x * s - 0.18, 5.85, 0.36, 0.16, { fill: col.bronze, stroke: INK, lw: 'hair' }); }); }
      /* stair N3 beyond the cut in zone B (north): corridor 3 up towards the ima cavea */
      if (N) { K.stairs(g, 43.0, 0, 38.6, 5.6, { solid: true, color: TUF, steps: 24 }); g.rect(37.4, 5.6, 1.2, 0.12, { fill: TUF, stroke: INK, lw: 'fine' }); K.door(g, 37.25, 5.72, 1.1, 1.75, { type: 'open', color: 'timberDark' }); }
      /* stair foot railings (south) */
      if (!N) K.railing(g, -62.6, 0, -61.2, 0, { color: 'iron', h: 1.0, posts: 0.7 });
    });

    /* ------------------------------ level II ------------------------------ */
    S.back({ z: -20, name: 'shell level II ' + s, bbox: bb(37, 8.9, 78, 22.4) }, function (g) {
      R(g, 37.0, 8.98, 43.4, 12.8, PLD); R(g, 37.0, 8.98, 43.4, 9.9, { fill: col.dado, alpha: 0.8 });
      tunnel(g, 43.3, 47.3, 10.6, 11.8, 13.6, PL, { dado: col.dado, dadoH: 0.9 });
      R(g, 47.2, 10.6, 48.3, 13.0, TUFD);
      /* zone A hall under the media cavea */
      R(g, 48.2, 10.6, 61.3, 21.2, PL); K.bricks(g, Math.min(48.2 * s, 61.3 * s), 10.6, 13.1, 10.5, { color: '#d9a27c', course: 0.12, plain: g.px < 26, seed: 6 });
      g.shadePoly(C.flat([[48.2, 16.3], [51.6, 18.0], [53.5, 18.2], [61.3, 16.2], [61.3, 15.2], [53.5, 17.2], [48.2, 15.3]], s), 0.15);
      R(g, 51.5, 18.92, 52.5, 21.2, '#d9d0bb');                               // the door in the high wall
      if (!N) { R(g, 46.5, 10.52, 50.1, 10.6, { fill: TRVD, stroke: INK, lw: 'fine' }); K.railing(g, -50.0, 10.6, -47.4, 10.6, { color: 'iron', h: 1.0, posts: 0.9 }); }   // floor beyond the stairwell
      if (g.px > 7) { R(g, 56, 12.6, 57.2, 14.4, { fill: '#cfe1ea', stroke: INK, lw: 'fine' }); }
      /* pier rings and ambulacra */
      pier(g, 61.3, 63.7, 10.6, 19.1); pier(g, 68.2, 70.6, 10.6, 18.9); pier(g, 75.5, 77.9, 10.6, 18.9);
      tunnel(g, 63.7, 68.2, 10.6, 13.9, 16.2, '#e2d7bd'); tunnel(g, 63.7, 68.2, 16.9, 19.2, 21.0, '#d9cdb2');
      tunnel(g, 70.6, 75.5, 10.6, 18.2, 20.9, '#efe6d2');
      /* daylight in the façade arch, statue on its plinth */
      R(g, 75.5, 12.3, 77.9, 18.8, '#e9e2cf'); statue(g, 76.7, 12.3);
      /* switchback stairs in ambulacrum 2 (seen in elevation beyond the cut) */
      if (N) { K.stairs(g, 64.2, 10.6, 67.8, 13.75, { color: TRV, steps: 13 }); K.stairs(g, 67.8, 13.75, 64.2, 16.9, { color: TRV, steps: 13 }); }
      K.stairs(g, 67.8 * s, 16.9, 64.2 * s, 19.6, { color: TRV, steps: 11 }); K.stairs(g, 64.2 * s, 19.6, 67.8 * s, 22.35, { color: TRV, steps: 11 });
      /* level II fountain on pier ring 2 */
      R(g, 69.6, 10.6, 70.5, 11.4, { fill: col.marble, stroke: INK, lw: 'fine' }); g.circle(69.75 * s, 11.75, 0.12, { fill: col.bronze, stroke: INK, lw: 'hair' });
    });

    /* ------------------------------ level III and IV ------------------------------ */
    S.back({ z: -20, name: 'shell level III ' + s, bbox: bb(51.6, 22.3, 78, 42.7) }, function (g) {
      R(g, 54.5, 22.35, 61.4, 29.0, PLD); K.bricks(g, Math.min(55 * s, 61.4 * s), 22.35, 6.4, 6.5, { color: '#cf9a78', course: 0.12, plain: g.px < 26, seed: 7 });
      pier(g, 61.3, 63.7, 22.35, 30.6); pier(g, 68.2, 70.6, 22.35, 30.6); pier(g, 75.6, 77.8, 22.35, 30.6);
      tunnel(g, 63.7, 68.2, 22.35, 25.6, 27.9, '#ddd2b8'); tunnel(g, 63.7, 68.2, 28.6, 30.9, 32.8, '#d5c9ae');
      tunnel(g, 70.6, 75.6, 22.35, 30.0, 32.6, '#e9dfc9');
      if (g.px > 14) K.bricks(g, Math.min(70.6 * s, 75.6 * s), 22.3, 5, 0.1, { color: col.brick, plain: true });
      R(g, 75.6, 24.1, 77.8, 30.6, '#e9e2cf'); statue(g, 76.7, 24.1);
      K.stairs(g, 67.8 * s, 22.35, 64.2 * s, 25.5, { color: TRV, steps: 13 }); K.stairs(g, 64.2 * s, 25.5, 67.8 * s, 28.6, { color: TRV, steps: 13 });
      K.stairs(g, 64.2 * s, 28.6, 67.8 * s, 31.3, { color: TRV, steps: 11 }); K.stairs(g, 67.8 * s, 31.3, 64.2 * s, 33.95, { color: TRV, steps: 11 });
      R(g, 69.6, 22.35, 70.5, 23.15, { fill: col.marble, stroke: INK, lw: 'fine' }); g.circle(69.75 * s, 23.5, 0.12, { fill: col.bronze, stroke: INK, lw: 'hair' });
      /* level IV: the void under the timber rake, awning rolls stored end-on, fire buckets, framing */
      g.poly(C.flat([[62.7, 33.95], [75.75, 33.95], [75.75, 39.2], [71.2, 39.2], [64.6, 34.6], [62.7, 34.6]], s), { fill: '#7a654b' });
      g.poly(C.flat([[64.6, 33.95], [75.7, 33.95], [75.7, 35.4], [64.6, 34.3]], s), { fill: '#000', alpha: 0.12 });
      var b = C.R.wood, i;
      K.bar(g, [[64.5 * s, 34.42], [71.25 * s, 39.0]], 0.28, col.timber);                                   // raking beam
      for (i = 0; i < 4; i++) { var x = 66.2 + i * 1.8, yt = 34.5 + (x - 64.6) * 0.697 - 0.1; K.bar(g, [[x * s, 33.95], [x * s, yt]], 0.2, col.timberDk); if (i < 3) K.bar(g, [[x * s, 33.95 + 0.2], [(x + 1.8) * s, yt + 0.9]], 0.1, col.timberDk); }
      K.bar(g, [[71.4 * s, 33.95], [71.4 * s, 39.0]], 0.22, col.timberDk); K.bar(g, [[75.5 * s, 33.95], [75.5 * s, 39.0]], 0.2, col.timberDk);
      if (g.px > 5) { [[72.2, 34.2], [72.75, 34.2], [73.3, 34.2], [72.47, 34.68], [73.03, 34.68], [72.75, 35.16]].forEach(function (p) { g.circle(p[0] * s, p[1], 0.26, { fill: col.linen, stroke: INK, lw: 'fine' }); if (g.px > 20) g.circle(p[0] * s, p[1], 0.07, { fill: col.timberDk }); });
        K.bucket(g, 74.2 * s, 33.95); K.bucket(g, 74.7 * s, 33.95); K.bucket(g, 69.4 * s, 33.95); }
      /* gallery above the gangway: back wall, window reveal light (south has the window on the cut) */
      R(g, 71.2, 39.2, 75.75, 42.1, '#8c7659'); R(g, 75.6, 35.6, 77.8, 36.4, '#f3f1e2'); if (!N) { R(g, 75.6, 40.2, 77.8, 42.1, '#f3f1e2'); g.poly([-75.7, 40.2, -75.7, 42.1, -71.5, 39.25, -73.4, 39.25], { fill: '#fff6d8', alpha: 0.35 }); }
      else if (g.px > 6) g.circle(77.0, 41.2, 0.01, {});
      /* roof terrace beams over the gangway, ladder to the roof hatch */
      if (g.px > 6) for (i = 0; i < 5; i++) R(g, 71.6 + i * 0.9, 41.7, 71.85 + i * 0.9, 42.05, { fill: col.timberDk });
      K.ladder(g, 74.8 * s, 39.2, 42.6, { x1: 73.4 * s, color: 'timber' });
      K.ladder(g, 75.3 * s, 42.6, 46.3, { color: 'timber' });
      /* front aisle column on the stylobate (the nearest column of the colonnade, just beyond the cut) */
      K.column(g, 63.1 * s, 34.6, 6.4, { order: 'corinthian', d: 0.8, color: N ? col.granite : col.cipollino });
    });
  });

  /* ------------------------------ hypogeum shell ------------------------------ */
  S.back({ z: -25, name: 'hypogeum shell', bbox: [-22.9, -6.1, 22.9, -0.4] }, function (g) {
    var i, c = g.ctx;
    g.rect(-22.8, -6, 45.6, 5.5, col.hypo);
    /* far walls of each corridor: tufa blocks below, brick above, dim */
    var names = ['H', 'G', 'F', 'E', 'D', 'C', 'B', 'A'];
    [-1, 1].forEach(function (s) { names.forEach(function (n, j) {
      if (n === 'H' && s < 0) return; var e = C.HC[n], x0 = n === 'H' ? -2.3 : Math.min(e[0] * s, e[1] * s), w = e[1] - e[0];
      g.rect(x0, -6, w, 2.4, '#4a423b'); g.rect(x0, -3.6, w, 3.1, '#51382e');
      if (g.px > 14) { c.beginPath(); for (i = 1; i < 4; i++) { c.moveTo(x0, -6 + i * 0.6); c.lineTo(x0 + w, -6 + i * 0.6); } for (i = 0; i < w / 1.1; i++) { c.moveTo(x0 + 0.4 + i * 1.1, -6); c.lineTo(x0 + 0.4 + i * 1.1, -5.4); c.moveTo(x0 + 0.9 + i * 1.1, -5.4); c.lineTo(x0 + 0.9 + i * 1.1, -4.8); } g.paint({ stroke: '#342d29', lw: 'hair' }); }
      if (g.px > 45) { c.beginPath(); for (i = 1; i < 38; i++) { c.moveTo(x0, -3.6 + i * 0.08); c.lineTo(x0 + w, -3.6 + i * 0.08); } g.paint({ stroke: '#43302a', lw: 'hair' }); }
      g.rect(x0, -6, w, 0.06, '#6a5140');     // herringbone brick floor edge, wet sheen
    }); });
    /* looking along gallery H: a diminishing row of platforms and lamps, ending in a dark arch */
    for (i = 3; i >= 1; i--) g.rect(-2.3 + i * 0.28, -6 + i * 0.12, 4.6 - i * 0.56, 5.3 - i * 0.5, XS.col.shade('#51382e', -0.12 * i));
    g.path(function (cc) { K.archPath(cc, 0, -5.5, 1.5, 0.75, 1.9, 'round'); }, { fill: '#1d1a1c' });
    if (g.px > 9) { /* r4: the far lamps' loose flame dots are gone (they read as floating sparks) */ g.rect(-1.3, -5.55, 2.6, 0.12, '#6d5236'); g.rect(-1.0, -5.3, 2.0, 0.1, '#5b452e'); }
    /* lamp-lit patches on the walls (flat warm tone, no blur) and soot streaks above each lamp */
    C.LAMPS.forEach(function (p) { g.ellipse(p[0], p[1] + 0.02, 0.5, 0.42, { fill: '#a07a52', alpha: 0.35 });   /* r4: one small warm patch (two rings read as targets) */ g.poly([p[0] - 0.08, p[1] + 0.2, p[0] + 0.08, p[1] + 0.2, p[0] + 0.03, p[1] + 1.0, p[0] - 0.03, p[1] + 1.0], { fill: '#1d1a1c', alpha: 0.5 }); });
    /* niches in the outer wall of corridor A for spare cages and lamps */
    [-1, 1].forEach(function (s) { g.rect(Math.min(21.6 * s, 22.6 * s), -5.9, 1.0, 1.6, { fill: '#2a2424', stroke: '#1d1a1c', lw: 'fine' }); });
  });
  /* lamps: every ~5 m at y -2.4 (lower level) and -1.1 (mezzanine) */
  C.LAMPS = [[-20.6, -2.4], [-13.8, -2.4], [-7.5, -2.4], [0, -2.4], [7.5, -2.4], [13.8, -2.4], [20.6, -2.4], [-20.5, -1.1], [-5.1, -1.1], [5.1, -1.1], [20.5, -1.1], [-10.7, -2.4], [10.7, -2.4], [-22.2, -3.4], [22.2, -3.4]];
  /* r3: the entrance numeral I, painted red over the next arch inside the south façade bay (Gaius's gate) */
  S.back({ z: 30, name: 'numeral I', bbox: [-74, 7.1, -72.2, 8.3], minPx: 5 }, function (g) {
    g.rect(-73.6, 7.25, 1.0, 0.9, { fill: '#f3ead6', stroke: INK, lw: 'hair' });
    g.text('I', -73.1, 7.7, { size: 0.72, fill: '#a8402e', align: 'center', font: 'display', weight: 700, minPx: 4 });
  });
  /* r3: the upper half of the ambulacra: painted stucco frieze at the springing, lamp chains on level II, scratched graffiti
     of gladiators on the piers, and a hawker on the level II landing */
  S.back({ z: 31, name: 'ambulacra dressing', bbox: [-76, 0, 76, 21.5], minPx: 6 }, function (g) {
    [-1, 1].forEach(function (s) {
      function X(x) { return x * s; }
      [[63.7, 68.2, 0, 6.3, 9.2], [70.6, 75.4, 0, 6.6, 9.3], [63.7, 68.2, 10.6, 13.9, 16.2], [70.6, 75.5, 10.6, 18.2, 20.9]].forEach(function (A, n) {
        var x0 = Math.min(X(A[0]), X(A[1])), w = A[1] - A[0];
        g.rect(x0, A[3] - 0.42, w, 0.26, { fill: n % 2 ? '#a8432f' : '#6f8fb0', alpha: 0.75 });
        g.rect(x0, A[3] - 0.12, w, 0.06, { fill: '#c9a24a', alpha: 0.8 });
        if (g.px > 12) { var c = g.ctx; c.beginPath(); for (var k = 0; k < w / 0.6; k++) { var xx = x0 + 0.3 + k * 0.6; c.moveTo(xx + 0.08, A[3] - 0.29); c.arc(xx, A[3] - 0.29, 0.08, 0, 6.3); } g.paint({ fill: '#f3ead6', alpha: 0.85 }); }
        if (A[2] > 0) { var lx = X((A[0] + A[1]) / 2); g.line(lx, A[4] - 0.2, lx, A[2] + 3.0, { stroke: col.bronze, lw: 'hair' }); g.rect(lx - 0.2, A[2] + 2.85, 0.4, 0.16, { fill: col.bronze, stroke: INK, lw: 'hair' }); g.circle(lx + 0.16, A[2] + 3.06, 0.05, '#ffcf5a'); }
      });
      if (g.px > 18) {   /* graffiti: a murmillo and a retiarius scratched on the pier face, with a tally of wins */
        var gx = X(65.0), gy = 2.2, st = { stroke: '#5a4a3a', lw: 'hair' }, f = s;
        g.circle(gx, gy + 0.62, 0.08, st); g.line(gx, gy + 0.54, gx, gy + 0.2, st); g.line(gx, gy + 0.2, gx - 0.12, gy, st); g.line(gx, gy + 0.2, gx + 0.12, gy, st);
        g.rect(gx + f * 0.06, gy + 0.18, f * 0.16, 0.36, st); g.line(gx, gy + 0.42, gx - f * 0.26, gy + 0.5, st);
        var hx = gx - f * 0.6; g.circle(hx, gy + 0.62, 0.08, st); g.line(hx, gy + 0.54, hx, gy + 0.2, st); g.line(hx, gy + 0.2, hx - 0.12, gy, st); g.line(hx, gy + 0.2, hx + 0.12, gy, st); g.line(hx, gy + 0.45, hx + f * 0.25, gy + 0.85, st); g.line(hx + f * 0.2, gy + 0.85, hx + f * 0.3, gy + 0.85, st);
        for (var q = 0; q < 5; q++) g.line(gx - f * 0.3 + f * q * 0.05, gy + 0.95, gx - f * 0.3 + f * q * 0.05, gy + 1.1, st);
      }
    });
  });
  S.person({ role: 'Hawker', note: 'Cushions for hire on the stairs: the marble is hard and the day is long', costume: XS.costume.romanPleb(611, { garmentColor: '#8a7558' }), at: [-66.6, 10.6], facing: 1, carry: 'basket', pose: function (t) { return XS.loop(t, 9) < 0.3 ? 'talk' : 'stand'; } });
});
