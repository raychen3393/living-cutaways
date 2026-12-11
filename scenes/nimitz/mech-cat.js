/* NIMITZ part — Catapult 1 (C-13 Mod 1): trough, slotted cylinders, pistons, water brakes, retraction engine, launch valve,
   steam accumulator, JBD 1, the launch aircraft queue, the launch team, and the action "launch".
   Everything is a pure function of the catapult clock ct = S.state.catT (0..75 s, dossier §4.1):
   0-10 taxi on · 10-14 hook up, JBD up · 14-18 weight board · 18-21 tension · 21-29 power/checks/salute ·
   29-31.36 STROKE (real time, x = 103 - 16.95 t²) · 31.36 water brake · 31.6-36 exhaust, JBD down · 36-50 retract · 50-75 next jet */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, FD = N.FD, CAT = N.CAT, sm = XS.smooth, cl = XS.clamp;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var T0 = 29, TS = 2.36, Q2 = 131.5, Q3 = 155, NGS = 4.6;      // stroke start, stroke time, queue slots (nose-wheel x)
  var ct = N.catT;
  N.cat = {
    shuttleX: function (t) { if (t < 18) return 103; if (t < 21) return 103 - 0.15 * sm((t - 18) / 3); if (t < T0) return 102.85; if (t < T0 + TS) return Math.max(8.6, 102.85 - 16.95 * (t - T0) * (t - T0)); if (t < 43) return 8.6; if (t < 50) return 8.6 + 94.4 * N.trap(t - 43, 7, 1.2); return 103; },
    grabX: function (t) { if (t < 36 || t >= 50) return 105.4; if (t < 43) return 105.4 - 95.6 * N.trap(t - 36, 7, 1); return this.shuttleX(t) + 1.2; },
    jbd: function (t) { return t < 10 ? 0 : t < 14 ? sm((t - 10) / 4) : t < 31.6 ? 1 : t < 35.6 ? 1 - sm((t - 31.6) / 4) : 0; },
    power: function (t) { return t < 21 ? 0 : t < 23 ? 0.4 * (t - 21) / 2 : 1; },               // 0..1 (afterburner from 23 s)
    ab: function (t) { return t < 23 ? 0 : t < 23.6 ? (t - 23) / 0.6 : 1; },
    press: function (t) { return t < T0 ? 1 : t < T0 + TS ? 1 - 0.16 * (t - T0) / TS : Math.min(1, 0.84 + 0.16 * (t - T0 - TS) / 38); },
    // launch aircraft: nose-wheel x, y, pitch, gear
    jet: function (t, o) { o = o || {}; var x, y = FD, p = 0, gear = 1;
      if (t < 10) x = 112 - 9 * sm(t / 10); else if (t < T0 + TS) x = this.shuttleX(t);
      else { var u = t - T0 - TS; x = 8.6 - 80 * u - 6 * u * u; var a = u - 0.11; if (a > 0) { y = FD - 0.8 * sin(PI * Math.min(a, 0.9) / 0.9) + (a > 0.6 ? 80 * 0.07 * (a - 0.6) * (1 + 0.3 * (a - 0.6)) : 0); p = 0.17 * sm(a / 0.7); gear = 1 - cl((a - 0.3) / 2, 0, 1); } }
      o.x = x; o.y = y; o.pitch = p; o.gear = gear; return o; }
  };
  var CA = N.cat, jo = {};

  /* ================= actions ================= */
  S.action({ id: 'launch', label: 'Launch from Cat 1', desc: 'Jet blast deflector up, tension, full afterburner, the shooter points to the bow: 0 to 150 knots in 2.4 seconds.', duration: 40, cooldown: 3, onStart: function (S) { S.state.catT = 10; },
    // r4 camera: mid zoom on the jet at the shuttle, widen as the stroke starts, then chase the jet off the bow and let go
    camera: function (p, e, S) { var c = S.state.catT; if (e > 30 || c < 9.5 || c > 35) return null;
      if (c < 26) return { x: 94, y: 20, w: 56 }; if (c < T0 + TS) return { x: 58, y: 19, w: 104 };
      var o = CA.jet(c, {}); return { x: Math.max(o.x + 6, -420), y: Math.max(21, o.y + 2), w: 90 }; } });

  /* ================= static: trough, cylinders, water brakes, valve room, accumulator room ================= */
  S.back({ z: -50, name: 'cat trough', bbox: [5, 16.2, 106, 18.76] }, function (g) {
    var x, i;
    g.rect(5.9, 17.58, 99.3, 0.12, C.poche); g.rect(5.9, 17.7, 99.3, 1.05, '#6b4f40'); g.shade(5.9, 17.7, 99.3, 0.25, 0.2);                     // trough floor and rusty wet interior
    g.rect(5, 16.2, 100, 1.38, '#59616b'); g.rect(5, 16.2, 100, 0.06, C.deckRed);                                                           // pipe void under the trough
    if (g.px > 5) { g.line(8.6, 17.55, 104.8, 17.55, { stroke: '#c9ced2', lw: 'fine' }); g.line(8.6, 17.45, 104.8, 17.45, { stroke: '#c9ced2', lw: 'fine' }); K.pipe(g, [[9, 17.82], [104.5, 17.82]], 0.12, { color: 'white', lagging: true }); K.pipe(g, [[9, 16.9], [104.5, 16.9]], 0.14, { color: C.oil }); K.pipe(g, [[9, 16.62], [104.5, 16.62]], 0.1, { color: C.fire }); }
    for (x = 12; x < 105; x += 12) { g.rect(x - 0.06, 16.2, 0.12, 1.38, '#3f4852'); if (g.px > 8) { g.rect(x + 0.6, 16.26, 0.9, 1.25, { fill: '#454e58', stroke: INK, lw: 'hair' }); K.lamp(g, x + 3, 17.45, { type: 'bulkhead', on: true, pool: 1.2, size: 0.1 }); } }
    // cylinder row: bolted flanged sections 3.66 m long, cut lengthwise (bore 457 mm)
    g.rect(8.4, 17.99, 96.6, 0.62, '#3a424c'); g.rect(8.4, 18.07, 96.6, 0.46, '#d9d6cc');
    if (g.px > 3.5) for (x = 8.4; x < 105.1; x += 3.66) g.rect(x - 0.07, 17.9, 0.14, 0.8, F('#4a535e', 'hair'));
    if (g.px > 10) { g.line(8.4, 18.72, 105, 18.72, { stroke: '#8a939a', lw: 'hair' }); for (x = 9; x < 105; x += 0.9) g.line(x, 18.75, x, 18.69, { stroke: '#1a1f26', lw: 'hair' }); }
    // water brakes and their tank
    g.rect(6.0, 17.99, 2.4, 0.62, '#3a424c'); g.rect(6.08, 18.07, 2.32, 0.46, '#5fa6c9'); g.rect(5.2, 16.3, 2.2, 1.25, F('#6f8fa0', 'fine')); g.rect(5.25, 16.35, 2.1, 0.8, '#4f8fb4');
    K.pump(g, 8.2, 16.7, 0.32, {}); K.pipe(g, [[7.4, 16.6], [7.9, 16.6]], 0.14, { color: C.sw }); K.pipe(g, [[8.3, 17.0], [8.3, 17.99]], 0.12, { color: C.sw });
    if (g.px > 16) { g.rect(5.5, 17.2, 0.08, 0.3, '#bfe1ee'); K.gauge(g, 6.9, 17.3, 0.12, 0.6); g.rect(104.3, 18.0, 0.5, 0.2, F('#e8cf3a', 'hair')); }
  });
  S.back({ z: -50, name: 'Z07 launch valve room', bbox: [105, 16.2, 125, 18.76] }, function (g) { var y = N.GAL + 0.07, i;
    K.pipe(g, [[123, 16.2], [123, 17.9], [109.4, 17.9]], 0.4, { color: 'white', lagging: true });                                              // steam riser → header
    g.rrect(106.2, 17.45, 2.9, 1.1, 0.25, F('#8f9aa0', 'obj')); g.circle(107.6, 18.0, 0.42, F('#59636e', 'fine')); g.rect(107.2, 16.9, 0.8, 0.55, F('#3f76b8', 'fine'));        // launch valve + actuator
    K.pipe(g, [[106.2, 18.3], [105, 18.3]], 0.42, { color: 'steel' }); g.rect(109.3, 17.0, 0.5, 0.9, F('#8f9aa0', 'fine')); K.pipe(g, [[109.55, 17.0], [109.55, 16.2]], 0.3, { color: 'steel' });   // inlet manifold, exhaust valve
    g.rect(112, y, 7, 0.25, F('#59636e', 'hair')); K.motor(g, 112.2, y + 0.25, 1.6, 0.9, { color: 'blue' }); g.rect(116.4, y + 0.25, 2.4, 0.5, F('#6a7480', 'hair'));               // retraction engine bed
    [120.2, 120.9, 121.6, 122.3].forEach(function (x) { g.rrect(x, y + 0.1, 0.5, 2.0, 0.22, F('#3f76b8', 'fine')); });                                                        // hydraulic accumulators
    g.rect(120.2, y + 2.15, 1.3, 0.3, F('#d8d4c2', 'hair'));
    g.rect(115.9, y, 0.1, 1.6, '#59636e'); K.panel(g, 115.6, y + 0.85, 1.9, 0.95, { seed: 17 });                                                                               // central charging panel
    if (g.px > 12) { N.gaugeRow(g, 115.75, y + 0.72, 9, 0.07, 3); g.rect(123.6, y + 1.0, 0.9, 0.9, F('#d8d4c2', 'hair')); }
    N.fireStn(g, 110.5, y);
  });
  S.back({ z: -50, name: 'Z30 accumulator room', bbox: [110, -0.4, 124, 5.2] }, function (g) { var y = N.D4 + 0.07;
    g.rect(111.2, y, 0.5, 0.8, '#59636e'); g.rect(122.3, y, 0.5, 0.8, '#59636e'); g.rect(112, 1.75, 10, 0.35, { fill: '#b9bfc0', alpha: 0.6 });   // the second accumulator behind
    // opaque, lagged pressure vessel (hot water under steam pressure): canvas-clad insulation with bands, saddles, level gauge glass, relief valve
    [113.6, 120.4].forEach(function (sx) { g.poly([sx - 0.7, y, sx + 0.7, y, sx + 0.5, 1.6, sx - 0.5, 1.6], F('#59636e')); });
    g.rrect(112, 1.3, 10, 2.6, 1.3, F('#e4e0d2', 'obj')); g.shade(112.4, 1.3, 9.2, 0.7, 0.14); g.light(112.6, 3.2, 8.8, 0.45, 0.18);
    if (g.px > 5) for (var x = 113.1; x < 121.5; x += 1.2) g.rect(x, 1.31, 0.09, 2.58, '#a9a698');
    if (g.px > 14) { g.text('STEAM ACCUMULATOR', 116.6, 2.6, { size: 0.2, fill: '#6f6b5e', weight: 700, font: 'mono' }); }
    g.rect(112.55, 1.55, 0.26, 2.1, F('#c9ced2', 'hair')); g.rect(112.6, 1.6, 0.16, 2.0, '#f6eef0'); g.rect(112.6, 1.6, 0.16, 1.05, '#6fa9cf');   // gauge glass (the only water you see)
    K.pipe(g, [[118.0, 3.9], [118.0, 4.25]], 0.16, { color: 'steel' }); K.valve(g, 118.0, 4.3, 0.22, { type: 'lever' }); K.pipe(g, [[118.0, 4.4], [118.0, 4.8], [121.2, 4.8], [121.2, 5.1]], 0.12, { color: 'steel' });   // relief valve + vent
    K.pipe(g, [[124, 1.9], [119, 1.9], [119, 1.35]], 0.3, { color: 'white', lagging: true });                                                   // fill from the main steam branch
    K.pipe(g, [[117, 3.9], [117, 4.5], [123, 4.5], [123, 5.1]], 0.4, { color: 'white', lagging: true });                                        // launch steam line → riser
    K.valve(g, 120.6, 1.9, 0.3, {}); K.valve(g, 119.5, 4.5, 0.36, {}); K.pipe(g, [[113.5, 3.9], [113.5, 4.7], [112.4, 4.7]], 0.14, { color: 'steel' }); if (g.px > 8) { g.rect(113.3, 4.7, 0.4, 0.3, F(C.fire, 'hair')); }
    K.pump(g, 112.2, y + 0.4, 0.34, {}); N.fireStn(g, 122.6, y);
  });
  S.back({ z: -40, name: 'steam branch + riser', bbox: [122, -1.2, 156, 16.3], minPx: 3 }, function (g) {
    K.pipe(g, [[154, -0.5], [154, 1.9], [124, 1.9]], 0.3, { color: 'white', lagging: true }); K.pipe(g, [[123, 5.2], [123, 16.2]], 0.4, { color: 'white', lagging: true });
    K.pipe(g, [[128, -0.4], [128, 16.9]], 0.2, { color: C.jp }); if (g.px > 8) for (var y = 0.5; y < 16; y += 2.7) g.rect(127.88, y, 0.24, 0.12, '#e8cf3a');     // JP-5 riser with banding
  });

  /* ================= dynamic: under-deck works ================= */
  S.mid({ z: 6, name: 'cat underdeck', bbox: [5, 16.2, 125, 19.3] }, function (g, t) { var c = ct(), sx = CA.shuttleX(c), gx = CA.grabX(c), stroke = c >= T0 && c < T0 + TS, i;
    // steam behind the pistons, exhaust after
    if (c >= T0 && c < 36) g.rect(sx + 0.9, 18.07, 105 - sx - 0.9, 0.46, { fill: '#ffffff', alpha: c < T0 + TS ? 0.9 : 0.9 * (1 - (c - T0 - TS) / 4.7) });
    // spear + barrel + piston (the second row hinted above)
    g.poly([sx - 1.9, 18.3, sx - 0.3, 18.5, sx - 0.3, 18.1], F('#c9ced2', 'hair')); g.rect(sx - 0.3, 18.12, 0.5, 0.36, F('#8a939a', 'hair')); g.rect(sx + 0.2, 18.08, 0.9, 0.44, F('#b98a3a', 'fine'));
    if (g.px > 14) { g.line(sx + 0.45, 18.08, sx + 0.45, 18.52, { stroke: INK, lw: 'hair' }); g.line(sx + 0.85, 18.08, sx + 0.85, 18.52, { stroke: INK, lw: 'hair' }); }
    g.rect(sx + 0.42, 18.5, 0.36, 0.5, F('#59636e', 'hair'));                                                                               // connector through the slot
    g.rect(sx - 0.55, 19.0, 1.5, 0.1, F('#30343c', 'hair')); g.poly([sx - 0.35, 19.1, sx + 0.1, 19.1, sx - 0.05, 19.17, sx - 0.3, 19.17], '#30343c');  // shuttle and spreader on deck
    if (g.px > 12) g.path(function (k) { k.moveTo(sx - 1.2, 18.63); k.quadraticCurveTo(sx + 0.6, 18.74, sx + 2.2, 18.63); }, { stroke: '#e8e8e0', lw: 'fine' });   // sealing strip lifting over the connector
    // grab
    g.rect(gx, 18.78, 1.2, 0.2, F(C.gse, 'hair'));
    // water brake burst inside
    if (c >= T0 + TS - 0.05 && c < T0 + TS + 1.2) g.rect(6.08, 18.07, 2.32, 0.46, { fill: '#ffffff', alpha: 0.8 });
    // launch valve dial, CSV indicator, retraction drum, cables
    if (g.px > 7) { var open = stroke ? cl((c - T0) / 0.5, 0, 1) : c < T0 + TS + 2 && c > T0 ? 1 : 0, a = PI * 0.75 - open * PI * 1.2; g.circle(107.6, 18.0, 0.3, F('#f3f1e4', 'hair')); g.line(107.6, 18.0, 107.6 + 0.26 * cos(a), 18.0 + 0.26 * sin(a), { stroke: '#b02a20', lw: 'fine' });
      var csv = c > 14 && c < 50 ? cl((c - 14) / 3, 0, 1) : 0; g.rect(120.6, 18.38, 0.9, 0.2, '#1c2430'); g.text(csv > 0.99 ? '263' : String(100 + Math.floor(csv * 163)), 121.05, 18.48, { size: 0.16, fill: '#ffbf3a', font: 'mono', minPx: 4 });
      var da = (c > 36 && c < 50 ? (gx - 105) : 0) / 0.7; K.winch(g, 115.2, N.GAL + 1.05, 0.7, da); g.circle(111.2, 17.5, 0.25, F('#8a939a', 'hair')); g.line(111.2, 17.75, 104.8, 17.55, { stroke: '#c9ced2', lw: 'fine' }); g.line(115.2, 17.95, 111.2, 17.75, { stroke: '#c9ced2', lw: 'fine' });
      if (c > 36 && c < 50 && g.px > 10) K.pipeFlow(g, [[104.8, 17.55], [9, 17.55]], { speed: c < 43 ? 12 : -13, color: '#f4f6f5', size: 0.05, dash: 0.5, gap: 2 }); }
    if (stroke && g.px > 6) { K.pipeFlow(g, [[123, 5.2], [123, 17.9], [109.4, 17.9]], { speed: 14, color: '#ffffff', size: 0.12 }); }
  });
  S.mid({ z: 6, name: 'accumulator gauge', bbox: [110, -0.4, 124, 5.2], minPx: 5 }, function (g, t) { var c = ct(), p = CA.press(c);
    g.rect(122.75, 2.2, 0.06, 0.6, '#59636e'); K.gauge(g, 122.78, 3.1, 0.42, 0.25 + p * 0.5, { label: 'PSI', redline: 0.9 });
    if (g.px > 12) { var boil = c >= T0 && c < T0 + 6 ? 1 : 0.15, lv = 2.65 - 0.12 * (1 - p) * 6; g.rect(112.6, 1.6, 0.16, Math.max(0.3, lv - 1.6), '#6fa9cf'); for (var i = 0; i < 4; i++) { var u = XS.loop(t * (0.5 + boil * 2) + i * 0.37, 1); g.circle(112.68, 1.7 + u * (lv - 1.75), 0.025 + 0.02 * boil, { fill: '#e6f4fb', alpha: 0.8 }); } }   // level drops a little as a shot flashes water to steam
    if (c >= T0 + TS && c < 70 && g.px > 9) K.pipeFlow(g, [[124, 1.9], [119, 1.9]], { speed: 3, color: '#ffffff', size: 0.07 });
  });

  /* ================= dynamic: on deck — JBD, aircraft queue ================= */
  S.mid({ z: 22, name: 'JBD 1', bbox: [119, 18.9, 126, 23] }, function (g, t) { var c = ct(), a = CA.jbd(c) * 50 * PI / 180, ex = 120 + 4.3 * cos(a), ey = 19.02 + 4.3 * sin(a);
    if (a > 0.02) { g.line(123.3, 19.02, 120 + 2.6 * cos(a), 19.02 + 2.6 * sin(a), { stroke: '#c9ced2', lw: Math.max(1.2, g.px * 0.1) }); g.line(123.3, 19.02, 120 + 2.6 * cos(a), 19.02 + 2.6 * sin(a), { stroke: INK, lw: 'hair' }); }
    g.line(120, 19.04, ex, ey, { stroke: '#4a5058', lwWorld: 0.16, minLw: 1.6, cap: 'butt' }); g.line(120, 19.04, ex, ey, { stroke: '#8a939a', lw: 'hair' });
    var pw = CA.power(c); if (c >= 21 && c < T0 + 1 && a > 0.5) { var fl = 0.8 + 0.2 * sin(t * 31); g.poly([120.3, 19.4, 121.6, 21.0, 122.6, 22.4, 124.5, 25.5 + fl, 121.2, 24.2 + fl, 120.6, 21.8], { fill: CA.ab(c) > 0.5 ? '#f6b45a' : '#e9eef0', alpha: 0.28 * pw }); }
  });
  S.mid({ z: 24, name: 'cat aircraft', bbox: [-175, 17, 178, 40] }, function (g, t) { var c = ct(), o;
    // jet 4 fades in at the back of the queue, jet 3 taxis C lane → slot 2, jet 2 → the cat, jet 1 launches
    if (c >= 50) { var u = sm((c - 50) / 25); g.alpha(cl((c - 50) / 5, 0, 1)); N.hornet(g, 172 - (172 - Q3) * u, FD, { type: 'C', fold: 1, modex: 312, pilot: true, tank: false }); g.alpha(1); }
    var x3 = c < 50 ? Q3 : Q3 - (Q3 - Q2) * sm((c - 50) / 25); N.hornet(g, x3, FD, { type: c < 50 ? 'C' : 'C', fold: c < 58 ? 1 : 1 - sm((c - 58) / 6), modex: 304, pilot: true, tank: false });
    var x2 = c < 50 ? Q2 : Q2 - (Q2 - 112) * sm((c - 50) / 25); N.hornet(g, x2, FD, { type: 'F', modex: 105, pilot: true, bombs: 1, aam: true });
    if (c < T0 + TS + 3.2) { o = CA.jet(c, jo); var pw = CA.power(c), ab = CA.ab(c), wipe = c > 23.5 && c < 25.5 ? 0.35 * sin((c - 23.5) * PI * 2) : 0, air = c > T0 + TS;
      N.hornet(g, o.x, o.y, { type: 'E', modex: 207, pilot: true, bombs: 1, pitch: o.pitch, gear: o.gear, bar: c > 10 && !air ? cl((c - 10) / 1, 0, 1) : 0, squat: c > 18 && !air ? 0.18 * cl((c - 18) / 2, 0, 1) : 0, ab: ab, mil: pw > 0.1, abLen: air ? 7 : c < T0 ? 3.3 : 6, stab: wipe, pivot: air ? [10.4, 0] : null });
      if (air) { } else if (c > 11.5 && c < T0 + 0.05 && g.px > 6) { g.line(o.x + 0.25, FD + 0.45, 104.6 + (o.x - 103), FD + 0.04, { stroke: '#e8e8e0', lw: Math.max(1.2, g.px * 0.07) }); } }
    // weight board
    if (c > 14 && c < 18 && g.px > 6) { g.rect(98.55, 20.75, 0.9, 0.42, F('#1c2430', 'hair')); g.text('63000', 99, 20.96, { size: 0.24, fill: '#f4f4ee', font: 'mono', minPx: 4 }); }
  });
  /* holdback bar: tensioned between the nose gear and the deck buffer until the release element snaps at the shot; then it lies
     in the buffer behind the shuttle until the holdback operator carries it back for the next jet */
  S.mid({ z: 57, name: 'holdback bar', bbox: [100, 18.9, 112, 20.5], minPx: 4 }, function (g) { var c = ct(), x, y = FD + 0.06, a = 0.12, carried = false;
    if (c > 11.5 && c < T0 + 0.05) return;                                    // drawn as the tensioned bar with the jet
    if (c >= T0 && c < 38) { x = 104.7; a = 0.08; } else if (c >= 38 && c < 40) { x = 104.9 + 3.6 * (c - 38) / 2; y = FD + 0.55; carried = true; } else if (c >= 10 && c <= 11.5) { x = c < 10.8 ? 108.5 - 3.6 * (c - 10) / 0.8 : 104.9; y = c < 10.8 ? FD + 0.55 : FD + 0.1; carried = c < 10.8; } else { x = 109.3; }
    g.push().translate(x, y).rotate(carried ? 0 : a); g.rect(-0.7, -0.05, 1.4, 0.1, F('#c9ced2', 'hair')); g.rect(-0.75, -0.08, 0.18, 0.16, F('#59636e', 'hair')); g.rect(0.55, -0.07, 0.2, 0.14, F('#e8cf3a', 'hair')); g.pop();
    if (c >= T0 && c < 38 && g.px > 12) { g.rect(105.6, FD + 0.02, 0.12, 0.06, '#8a939a'); g.rect(105.85, FD + 0.02, 0.1, 0.05, '#8a939a'); }   // the snapped release element
  });
  /* steam: slot wisps, the wall behind the shuttle, the water-brake burst, overboard exhaust, JBD cooling */
  S.emitter({ kind: 'wisp', x: 8, y: 19.05, box: [96, 0.05], rate: 4, life: 1.4, vel: [0, 0.5], strands: 1, size: 0.07, wind: 1.2, color: '#eef2f2', alpha: 0.6, minPx: 5, name: 'slot wisps', bbox: [6, 19, 112, 21.5] });
  S.emitter({ kind: 'steam', at: function () { return [CA.shuttleX(ct()) + 2, 19.1]; }, rate: 90, life: 3.4, vel: [2, 0.9], spread: 0.9, size: 0.5, grow: 2.2, wind: 5, alpha: 0.7, max: 320, on: function () { var c = ct(); return c >= T0 && c < T0 + TS; }, bbox: [5, 19, 135, 26], name: 'steam wall' });
  S.emitter({ kind: 'steam', x: 7.4, y: 19.1, rate: 80, life: 2.2, vel: [-1, 3.5], spread: 1.6, size: 0.4, grow: 2.5, wind: 4, alpha: 0.8, on: function () { var c = ct(); return c >= T0 + TS && c < T0 + TS + 0.5; }, bbox: [0, 19, 30, 27], name: 'water brake burst' });
  S.emitter({ kind: 'spray', x: 7.2, y: 19.1, rate: 70, life: 0.8, vel: [-2, 5], spread: 1.2, size: 0.07, on: function () { var c = ct(); return c >= T0 + TS && c < T0 + TS + 0.3; }, bbox: [0, 19, 16, 25], minPx: 4 });
  S.emitter({ kind: 'steam', x: 112, y: 12.6, rate: 30, life: 2.4, vel: [1, -0.4], spread: 0.5, size: 0.4, grow: 2.2, wind: 4, alpha: 0.8, band: 'under', on: function () { var c = ct(); return c >= T0 + TS + 0.2 && c < T0 + TS + 4.2; }, bbox: [108, 8, 124, 16], name: 'cat exhaust overboard' });
  S.emitter({ kind: 'steam', x: 121.4, y: 21, rate: 8, life: 1.2, vel: [1, 2.5], size: 0.2, grow: 2, alpha: 0.5, on: function () { var c = ct(); return c >= 23 && c < 33; }, minPx: 5, bbox: [119, 19, 128, 26] });
  S.emitter({ kind: 'steam', at: function () { var o = CA.jet(ct(), jo); return [o.x + 4, o.y + 2.6]; }, rate: 26, life: 0.7, vel: [8, 0.5], size: 0.3, grow: 2, alpha: 0.45, on: function () { var c = ct(); return c >= T0 + TS + 0.1 && c < T0 + TS + 1.4; }, bbox: [-120, 17, 12, 30], name: 'wing vapour' });
  S.emitter({ kind: 'drip', x: 30.5, y: 17.75, rate: 1.2, life: 0.4, minPx: 16 }); S.emitter({ kind: 'drip', x: 76.2, y: 17.75, rate: 1, life: 0.4, minPx: 16 });

  /* ================= the launch team (poses keyed to the clock) ================= */
  function low(c) { return c >= 21 && c < T0 + TS + 0.4; }
  var Yc = N.cos;
  S.person({ name: 'Lt Kim Navarro', role: 'Catapult officer ("the shooter")', costume: Yc('Y', 11), at: [96, FD], z: 56,
    pose: function (t) { var c = ct(); if (c < 14 || c > 36.5) return { pose: c > 36.5 && c < 42 ? 'wave' : 'stand', facing: 1, note: 'Waving the next aircraft up to the catapult.' }; if (c < 21) return { pose: 'stand', facing: 1, note: 'Checking the weight board against the wind and the catapult setting.' };
      if (c < 27) return { pose: 'kneel', facing: 1, note: 'Low on one knee abeam the nose, watching the checkers.' }; if (c < 27.9) return { pose: 'salute', facing: 1, note: 'Returning the pilot\'s salute.' }; if (c < 28.5) return { pose: 'lookout', facing: (c * 3 | 0) % 2 ? 1 : -1, note: 'A last look forward and aft.' };
      if (c < 28.8) return { pose: 'crouch', facing: -1, note: 'Touches the deck...' }; if (c < 31.6) return { pose: 'point', facing: -1, note: '...and points to the bow. Fire.' }; return { pose: 'stand', facing: -1, note: 'Watching the jet off the bow.' }; } });
  S.person({ role: 'Topside safety petty officer', note: 'Yellow shirt backing up the shooter: checks the JBD, the shuttle and the area abeam the cat.', costume: Yc('Y', 12), at: [110.3, FD], z: 56, facing: -1, pose: function () { var c = ct(); return low(c) ? 'kneel' : c > 10 && c < 21 ? 'point' : 'stand'; } });
  S.person({ name: 'ABH2 Luis Ortega', role: 'Plane director', costume: Yc('Y', 13), z: 55,
    at: function () { var c = ct(); if (c < 10) return [CA.jet(c, jo).x - 6.2, FD]; if (c < 21) return [96.8, FD + 0]; if (c < 23) return [96.8 - 4.8 * (c - 21) / 2, FD]; if (c < 36) return [92, FD]; if (c < 50) return [92 + 33.3 * (c - 36) / 14, FD]; return [Q2 - (Q2 - 112) * sm((c - 50) / 25) - 6.2, FD]; },
    pose: function (t) { var c = ct(); if (c < 10 || c >= 50) return { pose: 'wave', facing: 1, u: 0, note: 'Walking backwards ahead of the jet: "come ahead", arms beckoning. Only a yellow shirt may move an aircraft.' }; if (c < 18) return { pose: 'cheer', facing: 1, note: 'Fists crossed overhead: brakes on, hold.' };
      if (c < 21) return { pose: 'point', facing: -1, note: '"Take tension", then hands the jet to the shooter.' }; if (c < 23) return { pose: 'walk', facing: -1, u: (c - 21) * 2.4, note: 'Stepping clear forward.' }; if (c < 36) return { pose: 'kneel', facing: 1, note: 'Clear of the jet, low to the deck.' }; return { pose: 'walk', facing: 1, u: (c - 36) * 2.4, note: 'Walking aft to fetch the next aircraft.' }; } });
  S.person({ role: 'Weight-board operator', costume: Yc('G', 14), at: [99, FD], z: 56, pose: function () { var c = ct(); if (c > 14 && c < 18) return { pose: 'cheer', facing: 1, note: 'Holding up the gross weight, 63,000 lb, for the pilot to confirm with a thumbs-up.' }; return { pose: low(c) ? 'kneel' : 'stand', facing: 1, note: 'Carries the weight board from jet to jet.' }; } });
  S.person({ role: 'Holdback operator', costume: Yc('G', 15), z: 56,
    at: function () { var c = ct(); if (c < 10) return [108.5, FD]; if (c < 10.8) return [108.5 - 3.6 * (c - 10) / 0.8, FD]; if (c < 14) return [104.9, FD]; if (c < 16) return [104.9 + 3.6 * (c - 14) / 2, FD]; if (c < 33) return [108.5, FD]; if (c < 35) return [108.5 - 3.6 * (c - 33) / 2, FD]; if (c < 38) return [104.9, FD]; if (c < 40) return [104.9 + 3.6 * (c - 38) / 2, FD]; return [108.5, FD]; },
    pose: function () { var c = ct(); if (c >= 10.8 && c < 14) return { pose: 'kneel+hammer', facing: -1, note: 'Fitting the holdback bar between the nose gear and the deck cleat.' }; if (c >= 35 && c < 38) return { pose: 'crouch', facing: -1, note: 'Picking up the holdback bar for the next shot.' };
      if ((c >= 10 && c < 10.8) || (c >= 14 && c < 16) || (c >= 33 && c < 35) || (c >= 38 && c < 40)) return { pose: 'crawl', facing: (c < 11 || (c >= 33 && c < 35)) ? -1 : 1, u: c * 1.8, note: 'Scuttling low under the jet.' }; return { pose: low(c) ? 'kneel' : 'crouch', facing: -1, note: 'Clear, crouched abeam the nose gear.' }; } });
  [[100.6, 'Centre-deck operator', 'Watches the shuttle and the launch bar seat into the spreader.'], [90.4, 'Centre-deck operator', 'Watches the track ahead of the shuttle for anything loose.']].forEach(function (p, i) { S.person({ role: p[1], note: p[2], costume: Yc('G', 16 + i), at: [p[0], FD], z: 56, facing: 1, pose: function () { var c = ct(); return c > 36 && c < 50 ? 'stand' : 'kneel'; } }); });
  [107.6, 112.2].forEach(function (x, i) { S.person({ role: 'Final checker', costume: Yc('X', 20 + i), at: [x, FD], z: 57, facing: i ? -1 : 1, pose: function () { var c = ct(); if (c >= 25.5 && c < 27.3) return { pose: 'pointUp', note: 'Thumb held high: this jet is good to go.' }; if (c >= 21 && c < 25.5) return { pose: 'crouch+inspect', note: 'Looking the jet over at full power for leaks, loose panels and control movement.' }; return { pose: low(c) ? 'crouch' : 'stand', note: 'Squadron final checker, in the checkerboard vest.' }; } }); });
  [113.6, 115.4].forEach(function (x, i) { S.person({ role: 'Squadron troubleshooter', note: 'Crouched abeam the jet, never behind it. Ready with a speed-handle if a panel pops.', costume: Yc('G', 24 + i, { hatColor: '#cf2f27' }), at: [x, FD], z: 56, facing: -1, pose: function () { return low(ct()) ? 'crouch' : 'kneel'; } }); });
  S.person({ role: 'Deck-edge operator', costume: Yc('G', 27), at: [84, FD], z: 21, facing: 1, pose: function () { var c = ct(); if (c >= 16 && c < 28.9) return { pose: 'cheer', note: 'Both hands in the air: off the controls until the shooter signals.' }; if (c >= 28.9 && c < 29.6) return { pose: 'reach', note: 'Presses the fire button.' }; return { pose: 'stand', note: 'At the deck-edge catapult control station in the catwalk.' }; } });
  S.person({ role: 'Phone talker', note: 'Relays "first ready", "final ready" from the launch valve room.', costume: Yc('G', 28), at: [85.3, FD], z: 21, facing: -1, pose: 'phone' });
  S.person({ role: 'JBD operator', note: 'Raises the jet blast deflector once the tail is clear, and lowers it after the shot.', costume: Yc('G', 29), at: [118, FD], z: 21, facing: 1, pose: function () { var c = ct(); return (c > 10 && c < 14) || (c > 31.6 && c < 36) ? 'lever' : 'stand'; } });
  [129.6, 133.2].forEach(function (x, i) { S.person({ role: 'Arm / de-arm crew', costume: Yc('R', 30 + i), z: 56, at: function () { var c = ct(); return [c < 50 ? x : x - (Q2 - 112) * sm((c - 50) / 25) * 0, FD]; }, facing: i ? -1 : 1, pose: function () { var c = ct(); if (c < 8) return { pose: 'cheer', note: 'Hands high holding the safing pins so the pilot can count them: the weapons are armed.' }; if (c >= 50) return { pose: 'kneel', note: 'Staying low while the jet rolls past.' }; return { pose: c < 20 ? 'reach' : 'stand', note: 'Pulling the last pins from the next jet\'s missiles behind the JBD.' }; } }); });
  S.person({ role: 'Plane handler', note: 'Runs alongside with chocks until the jet is on the cat.', costume: Yc('B', 33), at: [127.2, FD], z: 56, facing: 1, pose: 'kneel', carry: 'box', carryColor: C.gse });
  S.person({ role: 'Plane handler', note: 'Chains over the shoulder, ready to tie down anything that stops.', costume: Yc('B', 34), at: [136.4, FD], z: 56, facing: -1, pose: 'stand' });
  /* director for the C-lane taxi, walking backwards ahead of jet 3 */
  S.person({ role: 'Plane director', costume: Yc('Y', 35), z: 55, at: function () { var c = ct(); return [(c < 50 ? Q3 : Q3 - (Q3 - Q2) * sm((c - 50) / 25)) - 6.4, FD]; }, pose: function () { var c = ct(); return c < 50 ? { pose: 'cheer', facing: 1, note: 'Holding the next jet with crossed fists until the catapult is clear.' } : { pose: 'wave', facing: 1, note: 'Bringing the jet forward to the JBD, passing it director to director.' }; } });
  /* below decks: trough crawlers and the launch valve room watch */
  N.crew([
    ['G', 30, N.GAL + 0.07, 'crouch+inspect', 1, 'Trough crawler', 'Checking steam drain traps under the catapult with a torch. It is 50 degrees in here.', { prop: 'torch' }], ['G', 58, N.GAL + 0.07, 'crawl', -1, 'Trough crawler', 'Working along the lube-oil lines.', { pose: function (t) { return { pose: 'crawl', u: t * 0.3 }; } }], ['G', 88, N.GAL + 0.07, 'crouch', 1, 'Trough crawler', 'Feeling a cable fairlead for heat.'],
    ['G', 116.2, N.GAL + 0.07, 'lever', 1, 'Charging panel operator', 'Central charging panel: sets the capacity selector valve to the number the shooter calls.'], ['G', 117.6, N.GAL + 0.07, 'phone', -1, 'Charging panel operator', '"Cat one, CSV two-six-three, set."'],
    ['G', 108.6, N.GAL + 0.07, 'inspect', -1, 'Launch valve watch', 'Watching the launch valve stroke timer: the valves must open in exactly the set time.'], ['G', 113.4, N.GAL + 0.07, 'scrub', 1, 'Retraction engine operator', 'Wiping hydraulic fluid from the retraction engine.'],
    ['Y', 119.4, N.GAL + 0.07, 'write', -1, 'Catapult maintenance officer', 'Logging shot number and steam pressure. Every launch is recorded.', { prop: 'clipboard', costume: N.cos('Y', 44, { hat: 'none' }) }], ['S', 124.2, N.GAL + 0.07, 'stand', -1, 'Messenger', 'Waiting with the maintenance log.'],
    ['E', 121.4, N.D4 + 0.07, 'inspect', 1, 'Accumulator watch', 'Watching the accumulator pressure fall at each shot and climb back as the fill valve hisses.']
  ]);
});
