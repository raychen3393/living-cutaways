/* OILRIG part: the west utilities end, x -34 .. -16 (dossier Z11 utilities cellar, Z12 power generation,
   Z13 upper-deck laydown and ROV spread), plus the N2 west stair tower and the N3 drill-floor stair.
   Fittings in BACK (z -36 .. -10), rotating parts in MID (minPx-gated), people in MID. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, sin = Math.sin, cos = Math.cos;
  var IN = function (w) { return { stroke: INK, lw: w || 'fine' }; };
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); g.shade(x + w * 0.72, y, w * 0.28, h, 0.14); }
  function label(g, s, x, y, sz, col) { if (g.px * sz > 4) g.text(s, x, y, { size: sz, fill: col || INK, font: 'mono' }); }
  function pipeV(g, x, y0, y1, d, col) { K.pipe(g, [[x, y0], [x, y1]], d, { color: col, flanges: g.px > 10, every: 3 }); }
  function grating(g, x0, x1, y) { g.rect(x0, y - 0.08, x1 - x0, 0.08, { fill: '#8a949a', stroke: INK, lw: 'hair' }); if (g.px > 18) { var c = g.ctx, x; c.beginPath(); for (x = x0; x < x1; x += 0.15) { c.moveTo(x, y - 0.08); c.lineTo(x + 0.08, y); } g.paint({ stroke: '#5a646a', lw: 'hair' }); } }
  function fireCab(g, x, y) { if (g.px < 8) return; g.rect(x, y + 0.9, 0.5, 0.7, { fill: C.fire, stroke: INK, lw: 'hair' }); g.circle(x + 0.25, y + 1.25, 0.18, { fill: '#e8e6df', stroke: INK, lw: 'hair' }); g.rrect(x + 0.55, y + 0.5, 0.16, 0.5, 0.06, { fill: C.fire, stroke: INK, lw: 'hair' }); }
  function sign(g, x, y, w, h, txt, bg, fg) { if (g.px < 14) return; g.rect(x, y, w, h, { fill: bg, stroke: INK, lw: 'hair' }); if (g.px > 30) g.text(txt, x + w / 2, y + h / 2, { size: h * 0.42, fit: w * 0.9, fill: fg || '#ffffff', font: 'display', weight: 700 }); }

  /* =========================== Z11 UTILITIES CELLAR (+24 .. +32) =========================== */
  var y = 24;
  S.back({ z: -36, name: 'Z11 mezzanine + ring main', bbox: [-34, 24, -16, 32] }, function (g) {
    grating(g, -27.5, -18.9, 28);                                                          // grating mezzanine along the back
    if (g.px > 6) for (var x = -27; x < -19; x += 2) g.line(x, 24, x, 27.92, { stroke: '#7f8a8f', lw: 'fine' });
    K.railing(g, -27.5, 28, -18.9, 28, { h: 1.0, color: C.yellow, posts: 1.5 });
    K.pipe(g, [[-33.8, 30.9], [-16.2, 30.9]], 0.36, { color: C.fire, flanges: true, every: 6 });   // 14-in fire-water ring main
    K.pipe(g, [[-33.8, 30.3], [-16.2, 30.3]], 0.22, { color: C.inj, flanges: true, every: 6 });    // sea-water header
    K.duct(g, [[-33.8, 31.45], [-16.2, 31.45]], 0.28, { color: '#c3c9cc' });
    fireCab(g, -27.9, 24); sign(g, -24.9, 29.6, 0.9, 0.35, 'EAR PROTECTION', '#2d6fb5');
  });
  S.back({ z: -32, name: 'Z11 fire pump A', bbox: [-33.6, 24, -28.4, 30] }, function (g) {
    // H-60 box: insulated walls (pale) with a red door
    g.rect(-33.5, 24, 5.0, 4.0, { fill: '#d9d4c6', stroke: INK, lw: 'fine' }); g.rect(-33.35, 24, 4.7, 3.85, '#c4bfb2');
    g.rect(-29.4, 24, 0.85, 2.05, { fill: C.fire, stroke: INK, lw: 'fine' });
    // 12-cylinder diesel, right-angle gearbox, line shaft down caisson A (x -31)
    box(g, -33.25, 24.25, 2.0, 1.7, '#b8372b'); g.rect(-33.3, 24, 2.15, 0.25, { fill: C.steelSh, stroke: INK, lw: 'hair' });
    for (var i = 0; i < 6; i++) g.rect(-33.15 + i * 0.32, 25.95, 0.26, 0.28, { fill: '#9c2f25', stroke: INK, lw: 'hair' });
    box(g, -31.25, 24.6, 0.8, 1.1, '#5d6b74'); pipeV(g, -31, 24, 24.6, 0.35, '#5d6b74');
    g.rect(-30.35, 24.25, 0.75, 1.3, { fill: '#c3c9cc', stroke: INK, lw: 'hair' });                                  // radiator
    g.rect(-33.2, 26.5, 1.3, 0.75, { fill: '#8a6a3c', stroke: INK, lw: 'hair' }); label(g, 'DAY TANK 8 h', -32.55, 26.87, 0.12, '#f3f1ea');
    g.rect(-30.3, 26.3, 0.6, 0.9, { fill: '#c9cfd2', stroke: INK, lw: 'hair' }); if (g.px > 20) g.circle(-30.0, 27.0, 0.06, '#36d35a');          // control panel, AUTO lamp
    K.pipe(g, [[-31, 25.7], [-31, 27.6], [-29.8, 27.6], [-29.8, 30.9]], 0.36, { color: C.fire });                    // discharge to the ring main
    K.pipe(g, [[-33.3, 25.9], [-33.7, 25.9], [-33.7, 32]], 0.22, { color: '#5a5f66' });                                // exhaust out to the wall
    if (g.px > 30) { g.rect(-31.9, 25.5, 0.25, 0.35, { fill: '#e2b521', stroke: INK, lw: 'hair' }); label(g, 'TESTED', -31.78, 25.68, 0.05); g.rect(-33.3, 24, 2.2, 0.06, '#3a2a1a'); }
  });
  S.back({ z: -32, name: 'Z11 sea-water lift + chlorinator', bbox: [-28.7, 24, -25.4, 28] }, function (g) {
    [-28, -26.6].forEach(function (x) {
      g.rect(x - 0.5, 24, 1.0, 0.35, { fill: C.inj, stroke: INK, lw: 'hair' });
      box(g, x - 0.55, 24.35, 1.1, 1.3, '#2d6fb5'); g.rect(x - 0.4, 25.65, 0.8, 0.4, { fill: '#2a5a9a', stroke: INK, lw: 'hair' });
      if (g.px > 14) for (var k = 0; k < 5; k++) g.line(x - 0.5, 24.5 + k * 0.24, x + 0.5, 24.5 + k * 0.24, { stroke: '#1f4a80', lw: 'hair' });
      K.pipe(g, [[x + 0.55, 24.6], [x + 0.75, 24.6], [x + 0.75, 30.3]], 0.2, { color: C.inj });
    });
    g.rect(-26.0, 26.3, 0.5, 1.4, { fill: '#e8e6df', stroke: INK, lw: 'hair' }); label(g, 'NaOCl', -25.75, 27.4, 0.08);
  });
  S.back({ z: -31, name: 'Z11 water-injection pumps', bbox: [-25.6, 24, -19.4, 29.5] }, function (g) {
    // skid: ~5 MW motor (blue, finned) -> gearbox -> barrel pump (green); lube console; discharge 190 bar
    g.rect(-25.4, 24, 5.6, 0.3, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    box(g, -25.2, 24.3, 2.1, 1.5, '#2f5f9e'); if (g.px > 10) for (var k = 0; k < 7; k++) g.line(-25.1 + k * 0.3, 24.35, -25.1 + k * 0.3, 25.75, { stroke: '#244a7c', lw: 'hair' });
    g.rect(-25.0, 25.8, 1.6, 0.35, { fill: '#2a5490', stroke: INK, lw: 'hair' });                                       // terminal box / cooler
    box(g, -22.7, 24.4, 0.8, 1.1, '#5d6b74');                                                                              // gearbox
    box(g, -21.6, 24.45, 1.8, 1.0, '#3f8f6a'); if (g.px > 12) for (k = 0; k < 6; k++) g.line(-21.5 + k * 0.3, 24.45, -21.5 + k * 0.3, 25.45, { stroke: '#2f6f52', lw: 'hair' });
    K.pipe(g, [[-20.2, 25.45], [-20.2, 26.6], [-19.0, 26.6], [-19.0, 27.4], [-16.2, 27.4]], 0.26, { color: C.inj, flanges: true, every: 1.2 });   // 10-in heavy-wall to the wellbay
    K.pipe(g, [[-21.3, 25.45], [-21.3, 30.3]], 0.3, { color: C.inj });                                                   // suction from the header
    g.rect(-23.2, 26.0, 0.7, 0.9, { fill: '#c9b27a', stroke: INK, lw: 'hair' });                                         // lube console
    if (g.px > 25) { K.gauge(g, -20.2, 26.15, 0.13, 0.78, { redline: 0.9 }); label(g, '190 bar', -20.2, 25.9, 0.07); g.circle(-19.5, 27.65, 0.12, { fill: '#e8e6df', stroke: INK, lw: 'hair' }); }
    // chemical-injection skid on the mezzanine: three tote tanks and plunger pumps
    for (k = 0; k < 3; k++) { g.rect(-21.0 + k * 0.62, 28, 0.55, 0.8, { fill: ['#f3f1ea', '#e8d070', '#a9c9e0'][k], stroke: INK, lw: 'hair' }); g.rect(-20.95 + k * 0.62, 28.8, 0.45, 0.06, '#5a5f66'); }
  });
  // Round 3: the deaerator stands in the cellar only (it used to poke up through the module deck) and sits beyond the N2
  // stair tower, so walkers on the stair pass in front of it instead of standing on its dome.
  S.back({ z: -36, name: 'Z11 deaerator tower', bbox: [-19.2, 24, -16, 31.9] }, function (g) {
    var x0 = -18.8, x1 = -16.2, yt = 31.5;
    g.rrect(x0, 24.6, x1 - x0, yt - 24.6, 1.1, { fill: '#9fb3a6', stroke: INK, lw: 'obj' }); g.shade(x1 - 0.7, 24.6, 0.7, yt - 24.6, 0.16); g.light(x0 + 0.15, 25, 0.35, yt - 25.4, 0.12);
    g.rect(x0 + 0.2, 24, 0.3, 0.6, C.steelSh); g.rect(x1 - 0.5, 24, 0.3, 0.6, C.steelSh);
    if (g.px > 6) [27, 29.5].forEach(function (yy) { g.line(x0, yy, x1, yy, { stroke: '#6f8577', lw: 'hair' }); });
    g.rect(x0 + 0.4, 25.4, 0.12, 3.6, { fill: '#e8f2f0', stroke: INK, lw: 'hair' });                                      // sight-glass column
    box(g, -19.0, 24.0, 0.55, 0.55, '#5d6b74');                                                                           // vacuum pump at the foot
    K.pipe(g, [[-17.5, yt], [-17.5, 31.85]], 0.16, { color: '#5d6b74' });                                                  // vent to the vacuum header
    label(g, 'DEAERATOR', -17.5, 29.0, 0.2, '#2f4a3e');
  });

  /* =========================== Z12 POWER GENERATION (+32 .. +42) =========================== */
  S.back({ z: -32, name: 'Z12 switchgear room', bbox: [-33.6, 32, -29.4, 36.5] }, function (g) {
    g.rect(-33.5, 32, 4.0, 3.6, { fill: '#e6e8e4', stroke: INK, lw: 'fine' }); g.rect(-33.5, 32, 4.0, 0.06, '#5a5f66');
    for (var i = 0; i < 5; i++) { var x = -33.4 + i * 0.62; box(g, x, 32.06, 0.6, 2.3, '#c9cfd2', 'hair'); g.line(x + 0.05, 33.6, x + 0.55, 33.6, { stroke: '#c8372b', lw: 'fine' });
      if (g.px > 22) { g.rect(x + 0.15, 33.85, 0.3, 0.2, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); g.circle(x + 0.3, 33.3, 0.05, i === 2 ? '#e0402b' : '#36d35a'); g.rect(x + 0.1, 32.3, 0.4, 0.6, { stroke: INK, lw: 'hair' }); } }
    g.rect(-30.25, 32.06, 0.7, 1.8, { fill: XS.col.alpha('#9aa3a8', 0.35), stroke: '#7f8a8f', lw: 'fine' });                 // transformer cage
    if (g.px > 12) { g.rect(-30.15, 32.1, 0.5, 1.3, '#8a7d6c'); }
    sign(g, -33.0, 34.9, 1.4, 0.35, 'DANGER HIGH VOLTAGE', '#e2b521', INK);
  });
  S.back({ z: -32, name: 'Z12 gas-turbine generator G1', bbox: [-29.4, 32, -18.6, 42] }, function (g) {
    var x0 = -29.2, x1 = -18.8, yT = 36.2, i;
    // G3 behind (open enclosure doors, lighter)
    g.ctx.globalAlpha = 0.45; g.rect(-29.8, 32, 3.0, 3.6, '#a7b0b5'); g.rect(-29.9, 33.2, 0.6, 2.0, '#d9dcd8'); g.ctx.globalAlpha = 1;
    // acoustic enclosure, drawn sectioned (cut walls dark)
    g.rect(x0, 32, x1 - x0, 4.2, '#d8dcd6'); g.shade(x0, yT - 0.4, x1 - x0, 0.4, 0.15);
    g.rect(x0, 32, 0.15, 4.2, { cut: 'steel' }); g.rect(x1 - 0.15, 32, 0.15, 4.2, { cut: 'steel' }); g.rect(x0, yT, x1 - x0, 0.15, { cut: 'steel' });
    g.rect(x0 + 0.15, 32, x1 - x0 - 0.3, 0.3, C.steelSh);                                                                  // baseplate
    // generator: blue frame, exciter at the west end
    box(g, -29.0, 32.3, 0.5, 1.6, '#284f86'); box(g, -28.5, 32.3, 3.2, 3.0, '#2f5f9e');
    if (g.px > 10) for (i = 0; i < 9; i++) g.line(-28.35 + i * 0.35, 32.4, -28.35 + i * 0.35, 35.2, { stroke: '#244a7c', lw: 'hair' });
    box(g, -25.3, 32.5, 0.9, 1.7, '#5d6b74');                                                                              // gearbox / coupling
    g.rect(-24.4, 32.5, 1.2, 3.55, { fill: '#b9c1c5', stroke: INK, lw: 'fine' });                                          // air-inlet plenum
    if (g.px > 14) for (i = 0; i < 6; i++) g.line(-24.3, 33.0 + i * 0.5, -23.3, 33.0 + i * 0.5, { stroke: '#7f8a8f', lw: 'hair' });
    K.duct(g, [[-23.8, 36.35], [-23.8, 41.7]], 0.9, { color: '#c3c9cc' });                                                // from the filter house above
    // gas generator: axial compressor -> combustor -> HP turbine; then power turbine + exhaust collector
    // round 3: bell-mouth inlet, compressor casing with horizontal joint flange and bolts, six combustor cans,
    // HP turbine, power turbine, exhaust collector box under the duct; support legs
    g.path(function (c) { c.moveTo(-23.2, 33.3); c.quadraticCurveTo(-23.35, 33.0, -23.75, 32.85); c.lineTo(-23.75, 35.15); c.quadraticCurveTo(-23.35, 35.0, -23.2, 34.7); c.closePath(); }, { fill: '#d4d9db', stroke: INK, lw: 'fine' });
    g.poly([-23.2, 33.3, -21.95, 33.42, -21.95, 34.58, -23.2, 34.7], { fill: '#c9cfd2', stroke: INK, lw: 'obj' });
    g.rect(-23.2, 33.97, 1.25, 0.06, '#7f8a8f');
    if (g.px > 20) { var bolts = []; for (i = 0; i < 9; i++) bolts.push(-23.1 + i * 0.14, 34.0); g.dots(bolts, 0.022, '#3a3f46'); for (i = 0; i < 4; i++) g.line(-22.95 + i * 0.3, 33.45, -22.95 + i * 0.3, 34.55, { stroke: '#9aa3a8', lw: 'hair' }); }
    g.rect(-21.95, 33.2, 0.75, 1.6, { fill: '#b9a27a', stroke: INK, lw: 'fine' });                                       // combustor casing
    for (i = 0; i < 3; i++) g.rrect(-21.88 + i * 0.23, 34.8, 0.18, 0.32, 0.06, { fill: '#c08a3a', stroke: INK, lw: 'hair' });   // can tops / fuel nozzles
    if (g.px > 16) for (i = 0; i < 3; i++) g.rrect(-21.88 + i * 0.23, 33.35, 0.18, 1.3, 0.07, { stroke: '#7a5a2a', lw: 'hair' });
    g.poly([-21.2, 33.25, -20.6, 33.1, -20.6, 34.9, -21.2, 34.75], { fill: '#a9b0b3', stroke: INK, lw: 'fine' });          // HP turbine
    g.poly([-20.6, 33.05, -19.9, 32.85, -19.9, 35.15, -20.6, 34.95], { fill: '#9aa3a8', stroke: INK, lw: 'fine' });       // power turbine
    box(g, -19.9, 32.75, 0.95, 2.5, '#8e969a');                                                                            // exhaust collector
    if (g.px > 14) { label(g, 'PT', -20.25, 34.0, 0.1); label(g, 'HP', -20.9, 34.0, 0.1); g.rect(-22.7, 32.3, 0.12, 1.1, '#5a5f66'); g.rect(-20.4, 32.3, 0.12, 0.8, '#5a5f66'); }
    K.pipe(g, [[-25.3, 33.95], [-23.75, 33.95]], 0.12, { color: '#5d6b74' });                                              // output shaft through the plenum
    K.duct(g, [[-19.9, 35.2], [-19.9, 41.7]], 1.1, { color: '#8e969a' });                                                 // exhaust to the stack at x -20
    K.pipe(g, [[-27.0, 35.8], [-21.6, 35.8], [-21.6, 34.75]], 0.1, { color: C.gas });                                     // fuel gas
    if (g.px > 18) { g.rrect(-28.9, 35.4, 0.25, 0.7, 0.08, { fill: '#c8372b', stroke: INK, lw: 'hair' }); g.rrect(-28.6, 35.4, 0.25, 0.7, 0.08, { fill: '#c8372b', stroke: INK, lw: 'hair' }); label(g, 'G1', -27.0, 34.6, 0.35, '#e8eef6'); }
    // walls: G2 enclosure (running) is behind; vent fan housing on the roof
    g.rect(-22.0, 36.35, 1.2, 0.9, { fill: '#9aa3a8', stroke: INK, lw: 'fine' });
    g.rect(-29.2, 36.35, 10.4, 0.06, INK);
    K.pipe(g, [[-29.3, 40.9], [-16.2, 40.9]], 0.36, { color: C.fire, flanges: true, every: 6 });                         // ring main, module level
    K.duct(g, [[-33.8, 41.3], [-25, 41.3]], 0.3, { color: '#c3c9cc' });
  });
  // the switchgear room lights + extinguishant bottles; deck furniture at module level west of G1
  // Round 3: a grating mezzanine over the switchgear room and the G1 enclosure roof (+36.35) carries the lube-oil
  // store, the CO2 bottle bank and the lube-oil cooler, so the mechanic has a deck under his feet; plus the overhead
  // monorail used to pull the gas generator, a cable tray and detectors in the once-bare upper half of the hall.
  var MZ = 36.35;
  S.back({ z: -31, name: 'Z12 mezzanine, lube oil, CO2, monorail', bbox: [-33.8, 35.5, -18.6, 41.2] }, function (g) {
    var i;
    grating(g, -33.6, -24.6, MZ); K.railing(g, -33.6, MZ, -24.6, MZ, { h: 1.0, color: C.yellow, posts: 1.5 });
    K.ladder(g, -29.55, 32, MZ, { color: C.yellow });
    for (i = 0; i < 6; i++) { g.rrect(-33.3 + i * 0.32, MZ, 0.26, 1.25, 0.1, { fill: '#c8372b', stroke: INK, lw: 'hair' }); if (g.px > 30) g.rect(-33.25 + i * 0.32, MZ + 1.1, 0.16, 0.08, '#5a5f66'); }
    g.rect(-33.4, MZ + 1.0, 2.0, 0.05, '#5a5f66');                                                                         // bottle restraint
    if (g.px > 20) { g.text('CO2 G1/G2', -32.5, MZ + 1.55, { size: 0.12, fill: INK, font: 'mono' }); g.line(-31.4, MZ + 0.9, -24.8, MZ + 0.9, { stroke: '#c8372b', lw: 'fine' }); }
    g.rect(-31.3, MZ, 1.6, 1.0, { fill: '#c9b27a', stroke: INK, lw: 'fine' }); g.shade(-30.1, MZ, 0.4, 1.0, 0.14); label(g, 'LUBE OIL', -30.5, MZ + 0.6, 0.12);
    if (g.px > 18) { g.rect(-31.25, MZ, 0.3, 0.15, '#5a5f66'); K.gauge(g, -30.0, MZ + 0.85, 0.09, 0.6, {}); }
    // lube-oil console + cooler fins on the enclosure roof
    box(g, -27.2, MZ, 1.2, 1.1, '#c9b27a'); box(g, -25.9, MZ, 1.1, 1.5, '#9aa3a8');
    if (g.px > 14) for (i = 0; i < 7; i++) g.line(-25.82 + i * 0.15, MZ + 0.2, -25.82 + i * 0.15, MZ + 1.48, { stroke: '#6f777c', lw: 'hair' });
    K.pipe(g, [[-26.0, MZ + 0.7], [-26.3, MZ + 0.7]], 0.08, { color: '#a07a2a' }); K.pipe(g, [[-26.6, MZ], [-26.6, MZ - 0.1]], 0.08, { color: '#a07a2a' });
    if (g.px > 25) { label(g, 'LO 55 C', -26.6, MZ + 0.75, 0.08); g.circle(-26.85, MZ + 0.95, 0.06, '#36d35a'); }
    fireCab(g, -29.0, MZ + 0.9);
    // overhead monorail + chain hoist (gas-generator change-out), cable tray, flame and gas detectors
    K.ibeam(g, -29.0, 40.25, -19.2, 40.25, 0.26, { color: C.yellow }); if (g.px > 12) label(g, 'SWL 12 t', -27.6, 40.1, 0.12);
    g.rect(-22.4, 39.75, 0.5, 0.4, { fill: '#c8372b', stroke: INK, lw: 'hair' }); if (g.px > 10) K.chain(g, [-22.15, 39.75], [-22.15, 38.2], { link: 0.06, sag: 0 }); g.rect(-22.3, 38.05, 0.3, 0.16, { fill: '#e2b521', stroke: INK, lw: 'hair' });
    g.rect(-33.6, 39.3, 9.0, 0.14, { fill: '#9aa3a8', stroke: INK, lw: 'hair' });
    if (g.px > 14) { var c = g.ctx; c.beginPath(); for (var x = -33.5; x < -24.7; x += 0.4) { c.moveTo(x, 39.32); c.lineTo(x, 39.42); } g.paint({ stroke: '#2a2d33', lw: 'hair' }); }
    [-31.5, -26.0, -21.0].forEach(function (x) { g.rect(x - 0.1, 40.6, 0.2, 0.25, { fill: C.yellow, stroke: INK, lw: 'hair' }); });
    sign(g, -28.8, 37.9, 1.4, 0.4, 'CO2 FLOODED AREA', '#c8372b');
  });

  /* =========================== Z13 UPPER DECK WEST (+42) =========================== */
  S.back({ z: -9, name: 'Z13 ROV van + A-frame', bbox: [-34.8, 42, -30.2, 47] }, function (g) {
    // ROV control van, end-on, door open: two pilot chairs and monitors
    g.rect(-33.4, 42.1, 2.44, 2.5, { fill: '#eceae2', stroke: INK, lw: 'fine' }); g.rect(-33.4, 44.5, 2.44, 0.12, '#c9c6bb');
    g.rect(-33.2, 42.25, 2.0, 2.0, '#3a4150');
    for (var i = 0; i < 3; i++) K.screen(g, -33.1 + i * 0.64, 43.4, 0.55, 0.42, { kind: i === 1 ? 'radar' : 'lines', seed: 40 + i });
    g.rect(-33.15, 42.25, 1.9, 0.55, '#4a5260');
    // tether winch and the small A-frame at the deck edge
    g.circle(-30.75, 42.75, 0.55, { fill: C.yellow, stroke: INK, lw: 'fine' }); g.circle(-30.75, 42.75, 0.2, '#5a5f66');
    g.polyline([[-34.0, 42], [-34.9, 46.2], [-34.0, 42.0]], { stroke: C.yellow, lw: 3 }); g.line(-34.9, 46.2, -33.6, 42, { stroke: C.yellow, lw: 3 });
    g.circle(-34.9, 46.1, 0.18, { fill: '#5a5f66', stroke: INK, lw: 'hair' });
    g.polyline([[-30.75, 43.3], [-34.9, 46.3], [-35.1, 45.5]], { stroke: '#e8c020', lw: 'fine' });
  });
  S.back({ z: -35, name: 'Z13 scaffold container (behind)', bbox: [-27.2, 42, -23.6, 44] }, function (g) {
    R.behind(g, function () {
      g.rect(-27.0, 42.1, 2.99, 1.3, { fill: '#5f7f9a', stroke: INK, lw: 'fine' });
      for (var i = 0; i < 9; i++) g.rect(-27.3 + XS.hash(i, 3) * 0.3, 43.2 + i * 0.05, 3.6, 0.05, { fill: '#b9bdbf', stroke: INK, lw: 'hair' });
    });
  });
  // round 4: two 10-ft cargo containers on the laydown (beyond the landing square), each with its four-leg sling and tag line
  function cont10(g, c) {
        var x = c[0], y = 42.1; R.container(g, x, y, c[1], c[2]);
        if (g.px > 12) g.text(c[3], x + 1.5, y + 1.95, { size: 0.2, fill: c[2] ? INK : '#f3f1ea', font: 'mono', align: 'center' });
        // sling legs from the corner castings to a master link resting on the roof, tag line hanging down the end
        g.line(x + 0.1, y + 2.64, x + 1.5, y + 3.6, { stroke: '#3a3f46', lw: 'fine' }); g.line(x + 2.9, y + 2.64, x + 1.5, y + 3.6, { stroke: '#3a3f46', lw: 'fine' });
        g.circle(x + 1.5, y + 3.68, 0.1, { fill: C.yellow, stroke: INK, lw: 'hair' });
        g.line(x + 2.95, y + 2.5, x + 3.15, y + 0.4, { stroke: '#d8c070', lw: 'fine' });
  }
  S.back({ z: -36, name: 'Z13 10-ft container (beyond)', bbox: [-30.6, 42, -27, 46] }, function (g) { R.behind(g, function () { cont10(g, [-30.4, '#2f5f9e', '#f3f1ea', 'GALLEY STORES']); }); });
  S.back({ z: -11, name: 'Z13 10-ft container (near)', bbox: [-27.3, 42, -23.8, 46] }, function (g) { cont10(g, [-27.1, '#c8372b', null, 'MUD CHEMS']); });
  S.back({ z: -10, name: 'Z13 laydown kit', bbox: [-34, 42, -21.8, 45] }, function (g) {
    var i;
    // painted landing square (kept clear) and bumper rails
    g.rect(-30.2, 42.08, 3.4, 0.06, '#f3f1ea'); g.rect(-30.2, 42.08, 0.25, 0.06, C.yellow); g.rect(-27.05, 42.08, 0.25, 0.06, C.yellow);
    // gas-bottle rack (16 cylinders, 4 visible deep), round 3: moved off the waste skip to sit under the WHRU legs
    g.rect(-20.95, 42.1, 1.5, 1.35, { fill: XS.col.alpha('#9aa3a8', 0.2), stroke: '#5a5f66', lw: 'fine' });
    for (i = 0; i < 6; i++) g.rrect(-20.88 + i * 0.24, 42.15, 0.2, 1.15, 0.08, { fill: ['#2f6b4a', '#c8372b', '#2f6b4a', '#2a2a2a', '#c8372b', '#2f6b4a'][i], stroke: INK, lw: 'hair' });
    g.line(-20.95, 42.9, -19.45, 42.9, { stroke: C.yellow, lw: 'fine' });
    if (g.px > 20) for (i = 0; i < 6; i++) g.rect(-33.0 + i * 0.13, 42.1, 0.1, 0.02, INK);
    // four-leg chain slings and a coiled tag line where the riggers work
    if (g.px > 14) { K.chain(g, [-26.4, 42.15], [-25.2, 42.15], { link: 0.06, sag: 0.0 }); g.ellipse(-24.6, 42.15, 0.3, 0.07, { stroke: '#d8c070', lw: 'fine' }); g.ellipse(-24.6, 42.2, 0.25, 0.06, { stroke: '#d8c070', lw: 'fine' }); }
  });

  /* =========================== stairs: N2 west tower (behind) and N3 drill-floor stair =========================== */
  S.back({ z: -37, name: 'N2 west stair tower', bbox: [-22.4, 24, -16.6, 42.2] }, function (g) {
    K.stairs(g, -22, 24, -17, 28, { color: C.steelSh, rail: { color: C.yellow, h: 0.9, rails: 1, posts: 1.2 } });
    K.stairs(g, -17, 28, -22, 32, { color: C.steelSh, rail: { color: C.yellow, h: 0.9, rails: 1, posts: 1.2 } });
    K.stairs(g, -22, 32, -17, 37, { color: C.steelSh, rail: { color: C.yellow, h: 0.9, rails: 1, posts: 1.2 } });
    K.stairs(g, -17, 37, -22, 42, { color: C.steelSh, rail: { color: C.yellow, h: 0.9, rails: 1, posts: 1.2 } });
    g.rect(-17.6, 27.85, 1.2, 0.15, C.steelSh); g.rect(-17.6, 36.85, 1.2, 0.15, C.steelSh);
  });
  // Round 3: N3 now climbs OUTSIDE the shaker house and the logging cabin, as a three-flight stair tower west of them
  // (landing at +47.6 = the logging-cabin door), then a walkway over the cabin roof at +50.6 and a short flight to the floor.
  R.N3 = [[-19.2, 42], [-16.2, 44.8], [-19.2, 47.6], [-16.2, 47.6], [-19.2, 50.6], [-10.6, 50.6], [-9.0, 52]];
  S.back({ z: -12, name: 'N3 drill-floor stair', bbox: [-19.6, 42, -8.4, 52.2] }, function (g) {
    var st = { color: C.steel, rail: { color: C.yellow, h: 1.0, rails: 2, posts: 1.2 } };
    K.stairs(g, -19.2, 42, -16.2, 44.8, st); g.rect(-16.4, 44.65, 0.5, 0.15, { fill: C.steel, stroke: INK, lw: 'hair' });
    K.stairs(g, -16.2, 44.8, -19.2, 47.6, st);
    g.rect(-19.6, 47.45, 4.1, 0.15, { fill: C.steel, stroke: INK, lw: 'hair' }); K.railing(g, -19.6, 47.6, -16.0, 47.6, { h: 1.0, color: C.yellow, posts: 1.2 });
    K.stairs(g, -16.2, 47.6, -19.2, 50.6, st);
    g.rect(-19.6, 50.45, 9.2, 0.15, { fill: C.steel, stroke: INK, lw: 'hair' }); K.railing(g, -19.6, 50.6, -10.6, 50.6, { h: 1.0, color: C.yellow, posts: 1.5 });
    K.stairs(g, -10.6, 50.6, -9.0, 52, st);
    [-19.5, -16.1].forEach(function (x) { g.line(x, 42, x, 50.45, { stroke: C.steelSh, lw: 'fine' }); });
  });

  /* =========================== moving parts =========================== */
  S.mid({ z: 20, name: 'Z11/12 rotating', minPx: 6, bbox: [-29, 24, -18.8, 36] }, function (g, t) {
    var i, a;
    // sea-water lift pump motor fans (running), water-injection coupling, GT spool stripes
    [-28, -26.6].forEach(function (x, k) { a = t * 30 + k; if (g.px > 12) g.line(x - 0.3 * cos(a), 25.85, x + 0.3 * cos(a), 25.85, { stroke: '#9fc0e0', lw: 'fine' }); });
    a = t * 12;
    g.rect(-23.05, 24.75, 0.35, 0.45, { fill: '#e2b521', stroke: INK, lw: 'hair' });
    if (g.px > 10) for (i = 0; i < 3; i++) { var yy = 24.98 + 0.2 * sin(a + i * 2.09); g.line(-23.05, yy, -22.7, yy, { stroke: '#7a5a10', lw: 'fine' }); }
    // GT: compressor stages flicker as the spool turns, flame band glows in the combustor
    if (g.px > 10) { for (i = 0; i < 7; i++) { var xx = -23.1 + i * 0.3, ph = sin(t * 40 + i); g.line(xx, 33.4 + 0.05 * ph, xx, 34.6 - 0.05 * ph, { stroke: '#7f8a8f', lw: 'hair' }); }
      g.rect(-21.85, 33.4, 0.4, 1.2, { fill: '#f0a040', alpha: 0.35 + 0.15 * sin(t * 9) }); }
  });

  /* =========================== PEOPLE =========================== */
  var cs = R.cos;
  S.person({ name: 'Euan Mathieson', role: 'Mechanic', costume: cs('MT', 201), at: [-32.6, 24], pose: 'crouch+inspect', facing: 1, note: 'Checking the oil on fire pump A: it is tested every week and must start in seconds' });
  S.person({ role: 'Mechanic', costume: cs('MT', 202), at: [-21.4, 28], pose: 'inspect', facing: -1, prop: 'tool', note: 'Holding a vibration probe on water-injection pump 2\'s bearing' });
  S.person({ role: 'Instrument technician', costume: cs('MT', 203), at: [-25.75, 28], pose: 'write', facing: 1, note: 'Logging the chlorinator dose rate' });
  // Z12
  S.person({ role: 'Electrician', costume: cs('MT', 211, { hat: 'welding' }), at: [-31.7, 32], pose: 'haul', facing: -1, note: 'Racking out a breaker for maintenance, visor down in case of an arc flash' });
  S.person({ role: 'Turbine vendor engineer', costume: cs('VS', 212, { hat: 'hardhat', hatColor: '#d5552b' }), at: [-29.95, 32], pose: 'crouch+inspect', facing: 1, z: 30, note: 'Looking into G3 with a borescope: checking the turbine blades for cracks' });
  S.person({ role: 'Turbine vendor engineer', costume: cs('VS', 213, { hat: 'hardhat', hatColor: '#d5552b' }), at: [-29.45, 32], pose: 'write', facing: -1, z: 29, note: 'Recording blade-by-blade borescope notes for G3' });
  S.story({ name: 'S15 lube-oil round', actors: { m: { role: 'Mechanic', costume: cs('MT', 214), prop: 'tool' } }, loop: 96,
    script: function (a) {
      a.m.at(-30.2, MZ, 1).pose('pump', 18, { note: 'Hand-pumping turbine oil from the drum into a clean can: lube oil must be kept spotless' })
        .carry('pail', 'hang', '#c9b27a').walkTo(-27.4, MZ, { note: 'Carrying the can to the G1 lube-oil console' })
        .pose('pump', 14, { facing: 1, note: 'Topping up the G1 lube-oil tank to the sight-glass mark' }).carry(null)
        .pose('inspect', 10, { facing: 1, note: 'Reading the oil temperature after the cooler: 55 C is normal' })
        .walkTo(-32.0, MZ, { note: 'Off to check the CO2 bottle bank' })
        .pose('inspect', 12, { facing: -1, note: 'Checking the CO2 bottle weights: a bottle that has lost 10 % is replaced' })
        .pose('write', 8, { facing: -1, note: 'Signing the weekly check sheet' })
        .walkTo(-30.2, MZ, {}).pose('stand', 4, { facing: 1 });
    } });
  // Z13
  S.person({ name: 'Shona Ritchie', role: 'Banksman', costume: cs('DK', 221, { garment: 'hivis', garmentColor: '#e8e020' }), at: [-33.9, 42], pose: 'lookout', facing: -1, prop: 'radio', note: 'Watching the supply boat, talking the crane driver through every move' });
  S.person({ role: 'Rigger', costume: cs('CN', 222), at: [-26.1, 42], pose: 'crouch+inspect', facing: 1, z: 40, note: 'Checking the tags on a four-leg chain sling' });
  S.person({ role: 'Rigger', costume: cs('CN', 223), at: [-24.9, 42], pose: 'haul', facing: -1, z: 41, note: 'Coiling a tag line for the mud-chemicals container going out on the boat' });
  S.person({ role: 'ROV pilot', costume: cs('VS', 224, { hat: 'none' }), at: [-32.7, 42.25], pose: 'sit+type', facing: 1, z: 20, note: 'Flying the inspection ROV along the jacket from the van' });
  S.person({ role: 'ROV co-pilot', costume: cs('VS', 225, { hat: 'none' }), at: [-31.9, 42.25], pose: 'sit+write', facing: 1, z: 20, note: 'Logging the weld inspection on video' });
  S.person({ role: 'ROV winchman', costume: cs('VS', 226), at: [-30.0, 42], pose: 'lever', facing: -1, note: 'Paying out yellow tether as the ROV goes deeper' });

  /* =========================== POIs for wanderers on the west decks =========================== */
  S.poi('cellarW', -22.3, { pose: 'write', dur: [6, 12], facing: -1, note: 'Reading the water-injection flow meter' });
  S.poi('cellarW', -27.0, { pose: 'inspect', dur: [4, 9], facing: -1, note: 'Checking the sea-water lift pump strainer' });
  S.poi('modW', -24.0, { pose: 'inspect', dur: [4, 9], facing: 1, note: 'Listening to G1 through the enclosure wall' });
  S.poi('upperW', -21.4, { pose: 'inspect', dur: [4, 8], facing: 1, note: 'Checking the gas-bottle rack is chained' });
});
