/* TYPHOON part — round-2 close-zoom detail for areas that read as empty slabs:
   the free-flooding sail (frames, stringers, a grating flat, hydraulic hoist rams and pipe runs to every mast,
   cable bundles, the ice-strengthened crown); compartment 8 (thrust-block pads in a cutaway window, evaporator
   tube nest and piping, the aft trim tank, damage-control locker, stencils); a damage-control kit per compartment. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, D1 = T.D1, D2 = T.D2, D3 = T.D3, AX = T.AX;
  var hair = function (c) { return { fill: c, stroke: INK, lw: 'hair' }; };

  /* ---------------- sail: structure and mast machinery (free-flooding, seen in section) ---------------- */
  S.back({ z: -29, name: 'sail structure detail', bbox: [76.5, 18, 101.6, 26], minPx: 10 }, function (g) {
    var c = g.ctx, x, i;
    g.push(); g.clip(T.sailPath);
    /* longitudinal stringers and a grating flat at 21.5 aft of the conning cabin */
    c.beginPath(); [19.6, 21.0, 22.6].forEach(function (y) { c.moveTo(76, y); c.lineTo(102, y); }); g.paint({ stroke: '#2c3f4a', lw: 'fine' });
    g.rect(84.0, 21.45, 15.5, 0.08, F('#5d7480', 'hair')); if (g.px > 22) { c.beginPath(); for (x = 84.1; x < 99.5; x += 0.2) { c.moveTo(x, 21.45); c.lineTo(x, 21.53); } g.paint({ stroke: '#2c3f4a', lw: 'hair' }); }
    /* deep web frames every 3 m with lightening holes */
    for (x = 79.5; x < 101; x += 3) { if (x < 83) continue; g.rect(x - 0.06, 18.1, 0.12, 6.3, '#33505c'); if (g.px > 16) for (i = 0; i < 3; i++) g.circle(x, 19.0 + i * 1.8, 0.22, '#3d5560'); }
    g.pop();
    /* hoist ram and hydraulic pipes under every mast */
    T.MASTS.forEach(function (m, k) {
      var y0 = 18.2, yr = m.y0 - 4.2; g.rect(m.x + m.d / 2 + 0.12, y0, 0.14, 2.6, F('#8c96a0', 'hair'));
      if (g.px > 18) { g.rect(m.x + m.d / 2 + 0.16, y0 + 2.6, 0.06, 0.9, '#cfd3d6'); K.pipe(g, [[m.x + m.d / 2 + 0.19, y0 + 0.2], [m.x + m.d / 2 + 0.45, y0 + 0.2], [m.x + m.d / 2 + 0.45, 18.05]], 0.035, { color: C.hyd }); }
      /* r3: guide rails either side of every mast, numbered hoist cylinder */
      g.rect(m.x - m.d / 2 - 0.12, 18.3, 0.05, m.y0 - 18.6, '#7f949c'); g.rect(m.x + m.d / 2 + 0.07, 20.9, 0.05, m.y0 - 21.2, '#7f949c');
      if (g.px > 20) { for (var yy = 19; yy < m.y0 - 0.4; yy += 1.4) { g.rect(m.x - m.d / 2 - 0.16, yy, 0.13, 0.08, '#2c3f4a'); } }
      if (g.px > 16) T.stencil(g, String(k + 1), m.x + m.d / 2 + 0.19, 19.6, 0.16, '#e3c23a');
    });
    /* cable bundles from the masts down into the command module */
    if (g.px > 14) { K.cable(g, [84.5, 24.0], [93.0, 22.8], 0.4, { color: '#1a1f2c' }); K.cable(g, [89.0, 23.6], [97.0, 22.4], 0.3, { color: '#1a1f2c' }); g.line(93.0, 22.8, 93.0, 18.1, { stroke: '#1a1f2c', lw: 'fine' }); g.line(97.0, 22.4, 97.0, 18.1, { stroke: '#1a1f2c', lw: 'fine' }); }
    /* r4: hydraulic plant of the masts: oil header tank, valve manifold at the base, supply header to every hoist cylinder,
       drip trays, lettered cylinders, a lamp in the escape trunk */
    var LET = { attack: 'ПК-1', search: 'ПК-2', astro: 'АС', radar: 'РЛС', df: 'РП', esm: 'РЭБ', comms: 'СВЯЗЬ', sat: 'КНС', snork: 'РДП' };
    g.rrect(98.6, 21.65, 1.15, 1.05, 0.22, F('#c9a24a', 'fine')); g.shade(99.45, 21.65, 0.3, 1.05, 0.18); g.light(98.7, 22.3, 0.7, 0.3, 0.2);
    g.rect(98.8, 21.45, 0.08, 0.2, '#59616e'); g.rect(99.5, 21.45, 0.08, 0.2, '#59616e');
    if (g.px > 18) { g.rect(99.55, 21.78, 0.08, 0.8, hair('#e9eef0')); g.rect(99.56, 21.8, 0.06, 0.45, '#b98a2e'); T.stencil(g, 'МАСЛО', 99.1, 22.2, 0.15, '#2a2d33'); }
    g.rect(99.0, 18.15, 1.7, 0.75, F('#59616e', 'fine')); g.rect(99.05, 18.85, 1.6, 0.08, '#3a424e');
    if (g.px > 14) { [99.3, 99.7, 100.1, 100.5].forEach(function (vx) { K.valve(g, vx, 18.55, 0.14, { type: 'wheel', color: 'red' }); }); }
    if (g.px > 22) T.stencil(g, 'ГИДРО', 99.85, 18.3, 0.12, '#e9eef0');
    K.pipe(g, [[99.2, 21.65], [99.2, 21.0], [99.6, 21.0], [99.6, 18.9]], 0.07, { color: C.hyd }); K.pipe(g, [[99.0, 18.7], [83.3, 18.7]], 0.06, { color: C.hyd }); K.pipe(g, [[99.0, 18.38], [84.0, 18.38]], 0.045, { color: '#3a4a6a' });
    T.MASTS.forEach(function (m) { var cx = m.x + m.d / 2 + 0.19; K.pipe(g, [[cx, 18.7], [cx, 19.0]], 0.04, { color: C.hyd });
      g.rect(cx - 0.22, 18.12, 0.44, 0.05, F('#59616e', 'hair')); g.rect(cx - 0.22, 18.12, 0.03, 0.1, '#59616e'); g.rect(cx + 0.19, 18.12, 0.03, 0.1, '#59616e');
      if (g.px > 26) T.stencil(g, LET[m.k] || '', cx + 0.1, 21.15, 0.11, '#e9eef0', { align: 'left' }); });
    K.lamp(g, 82.6, 23.3, { type: 'bulkhead', on: true, pool: 0.5 });
    /* crown: 0.5 m ribs under the reinforced ice cap, a doubler plate */
    if (g.px > 20) { g.rect(80.6, 25.55, 9.3, 0.12, F('#2f3a44', 'hair'));  }
    /* navigation lights and a bollard on the sail-base fairing */
    if (g.px > 26) { g.circle(77.2, 21.1, 0.07, '#d03030'); g.circle(100.9, 21.0, 0.07, '#30b040'); }
  });

  /* ---------------- compartment 8: thrust block, evaporator, aft trim tank, DC locker ---------------- */
  S.back({ z: -29, name: 'comp 8 detail', bbox: [131, 1.3, 152, 10], minPx: 12 }, function (g) {
    var i;
    /* evaporator: shell with a tube nest window, sea-water in/out, distillate to the fresh-water tank below */
    g.rrect(137.25, 5.45, 1.9, 1.3, 0.4, hair('#e9eef0')); if (g.px > 22) for (i = 0; i < 7; i++) g.line(137.45 + i * 0.25, 5.6, 137.45 + i * 0.25, 6.6, { stroke: '#9fb0b0', lw: 'hair' });
    K.pipe(g, [[137.4, 5.25], [137.4, 4.6], [133.0, 4.6]], 0.07, { color: C.seaPipe }); K.pipe(g, [[139.0, 5.25], [139.0, 3.6]], 0.06, { color: C.fresh }); K.pipe(g, [[138.2, 6.95], [138.2, 7.3], [135.0, 7.3]], 0.07, { color: C.steam });
    if (g.px > 24) { K.gauge(g, 138.85, 6.75, 0.1, 0.45); T.stencil(g, 'ИСПАРИТЕЛЬ', 138.2, 5.3, 0.1, '#2a2d33'); }
    /* damage-control locker: shores, wedges, patch clamps, hammer */
    g.rect(149.0, D2, 1.2, 1.9, hair('#c8402f')); if (g.px > 22) { for (i = 0; i < 4; i++) g.rect(149.1 + i * 0.25, D2 + 0.1, 0.12, 1.6, '#b07a3a'); g.rect(149.1, D2 + 1.75, 1.0, 0.1, '#f4f1e6'); T.stencil(g, 'АСИ', 149.6, D2 + 1.95, 0.14, '#f4f1e6'); }
    /* switchboard: ammeters strip and a mimic busbar */
    if (g.px > 20) { g.rect(131.4, D1 + 1.95, 5.75, 0.1, '#c9a24a'); for (i = 0; i < 5; i++) g.circle(131.95 + i * 1.15, D1 + 2.12, 0.05, i === 2 ? '#ff6a4a' : '#6aff6a'); }
    /* shaft-alley safety rail and deck lights */
    if (g.px > 18) K.railing(g, 131.3, D2, 136.6, D2, { h: 0.95, posts: 1.2, color: 'steel' });
    for (i = 0; i < 4; i++) T.strip(g, 133 + i * 4.5, 7.45, true);
    T.kit(g, 131.5, D2); T.kit(g, 113.6, D2); T.kit(g, 66.6, D3 + 0.0);
  });
  /* thrust block in a cutaway window: the collar on the shaft pushing on tilting pads; pads glint as oil films change */
  S.mid({ z: 13, name: 'thrust pads', bbox: [143.4, 5.0, 145.6, 7.6], minPx: 16 }, function (g, t) {
    var s = S.state, push = Math.min(1, s.rpm / 40), i;
    g.rect(143.85, 5.35, 1.3, 1.9, '#3a4440'); g.rect(144.35, 5.45, 0.3, 1.7, F('#cfd3d6', 'hair'));   // thrust collar
    for (i = 0; i < 4; i++) { var y = 5.5 + i * 0.42; g.rect(144.05 + 0.02 * push, y, 0.24, 0.34, F('#c9a24a', 'hair')); g.rect(144.71, y, 0.24, 0.34, F('#a08040', 'hair')); }
    g.rect(143.85, 5.35, 1.3, 1.9, { stroke: INK, lw: 'fine' });
    if (g.px > 30) { g.circle(145.35, 7.25, 0.08, hair('#e3c23a')); g.text('УПОР ↤', 144.5, 7.45, { size: 0.12, fill: '#e9eef0', font: 'mono', minPx: 4, alpha: push }); }
  });
});
