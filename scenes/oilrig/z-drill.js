/* OILRIG part: the drilling column, x -16 .. +13 (dossier Z14 mud pumps, Z15 mud pits, Z16 shakers + logging unit,
   Z17 wellbay, Z18 BOP deck, Z19 drill floor + driller's cabin, Z20 derrickman). The travelling equipment, rotary,
   iron roughneck, drum and mud lines are in mech-drill.js; R.drill(S) gives the drilling phase that the crew follow. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, TAU = Math.PI * 2, sin = Math.sin, cos = Math.cos, WX = R.WELLX;
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); if (g.px * w > 6) g.shade(x + w * 0.72, y, w * 0.28, h, 0.14); }
  function label(g, s, x, y, sz, col) { if (g.px * sz > 4) g.text(s, x, y, { size: sz, fill: col || INK, font: 'mono' }); }
  function grating(g, x0, x1, y) { g.rect(x0, y - 0.08, x1 - x0, 0.08, { fill: '#8a949a', stroke: INK, lw: 'hair' }); if (g.px > 18) { var c = g.ctx, x; c.beginPath(); for (x = x0; x < x1; x += 0.15) { c.moveTo(x, y - 0.08); c.lineTo(x + 0.08, y); } g.paint({ stroke: '#5a646a', lw: 'hair' }); } }
  function valveWheel(g, x, y, r) { if (g.px * r < 2) return; g.circle(x, y, r, { stroke: '#c8372b', lw: 'fine' }); g.line(x - r, y, x + r, y, { stroke: '#c8372b', lw: 'hair' }); g.line(x, y - r, x, y + r, { stroke: '#c8372b', lw: 'hair' }); }
  S.state.mpAng = 0;
  S.onUpdate(function (t, dt, S) { S.state.mpAng = (S.state.mpAng + dt * TAU * (98 / 60) * R.drill(S).pump) % (TAU * 1000); });

  /* =========================== Z14 MUD PUMPS (+24) =========================== */
  S.back({ z: -32, name: 'Z14 mud pump room', bbox: [-16, 24, -9, 31.8] }, function (g) {
    var i;
    g.rect(-16, 24, 7, 7.0, { fill: '#b2ab98', alpha: 0.6 }); g.rect(-16, 24, 7, 0.08, '#5e5244');
    // pumps 2 and 3 behind, lighter
    g.ctx.globalAlpha = 0.4; box(g, -15.3, 24, 5.6, 2.6, '#8a8f86'); box(g, -15.0, 24, 5.0, 3.0, '#9aa094'); g.ctx.globalAlpha = 1;
    // pump 1 skid: power end (west), crosshead guides, fluid end (east), dampener, suction manifold
    g.rect(-15.6, 24, 6.0, 0.25, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    box(g, -15.4, 24.25, 2.5, 1.9, '#3e6a8e');                                                  // crankcase
    g.rect(-14.9, 24.6, 1.1, 0.9, { fill: '#335a7a', stroke: INK, lw: 'hair' });                  // inspection cover
    box(g, -12.9, 24.55, 0.9, 1.0, '#4c6f8a');                                                  // crosshead guides
    box(g, -12.0, 24.4, 2.2, 1.75, '#7a7f84');                                                  // fluid end
    if (g.px > 10) for (i = 0; i < 3; i++) g.rect(-11.85 + i * 0.7, 24.55, 0.55, 1.45, { stroke: '#4c5155', lw: 'hair' });
    g.rect(-12.1, 24.25, 2.4, 0.18, { fill: '#5a5f66', stroke: INK, lw: 'hair' });              // suction manifold
    g.rect(-12.0, 26.15, 2.2, 0.3, { fill: '#2a2d33', stroke: INK, lw: 'fine' });               // discharge manifold
    g.circle(-10.4, 26.95, 0.45, { fill: '#c8372b', stroke: INK, lw: 'obj' }); g.light(-10.7, 27.0, 0.25, 0.25, 0.18);   // pulsation dampener
    g.rect(-10.5, 27.35, 0.2, 0.3, '#2a2d33');
    // two DC traction motors on top, guarded chain drive
    [-15.0, -13.9].forEach(function (x) { g.circle(x, 26.7, 0.5, { fill: '#2f5f9e', stroke: INK, lw: 'fine' }); g.rect(x - 0.25, 27.2, 0.5, 0.5, { fill: '#5d6b74', stroke: INK, lw: 'hair' }); });
    g.rrect(-15.3, 26.1, 2.2, 0.3, 0.12, { fill: C.yellow, stroke: INK, lw: 'hair' });
    K.duct(g, [[-15.0, 27.7], [-15.0, 31.5]], 0.35, { color: '#b9c0c1' }); K.duct(g, [[-13.9, 27.7], [-13.9, 31.5]], 0.35, { color: '#b9c0c1' });
    // charging pump under the pit outlets, relief valve vent back to the pit
    K.pump(g, -10.0, 28.6, 0.35, { angle: 0 }); K.pipe(g, [[-10.0, 28.95], [-10.0, 31.7]], 0.2, { color: C.mud });
    K.pipe(g, [[-11.6, 26.45], [-11.6, 31.7]], 0.08, { color: '#2a2d33' });
    if (g.px > 25) { label(g, 'P1 6in liners 98 spm', -14.1, 26.2, 0.09, INK); g.rect(-15.9, 28.6, 0.9, 0.04, INK); for (i = 0; i < 4; i++) g.rect(-15.85 + i * 0.22, 28.64, 0.17, 0.5, { fill: '#7a7f84', stroke: INK, lw: 'hair' }); }
  });
  S.mid({ z: 22, name: 'Z14 pump crank + rods', minPx: 5, bbox: [-15, 24, -11.5, 26.5] }, function (g) {
    var a = S.state.mpAng, cx = -14.35, cy = 25.05, r = 0.15, px = cx + r * cos(a), py = cy + r * sin(a), xh = cx + 1.25 + r * cos(a);
    g.circle(cx, cy, 0.24, { fill: '#2a4a68', stroke: INK, lw: 'hair' }); g.line(cx, cy, px, py, { stroke: '#d8dde0', lw: 'fine' });
    g.line(px, py, xh + 0.8, 25.05, { stroke: '#c9cfd2', lw: 'obj' });
    g.rect(xh + 0.75, 24.92, 0.3, 0.26, { fill: '#e2b521', stroke: INK, lw: 'hair' });
    g.line(xh + 1.05, 25.05, -12.0, 25.05, { stroke: '#e8ecee', lw: 'obj' });
  });

  /* =========================== Z15 MUD PITS (+32) =========================== */
  S.back({ z: -32, name: 'Z15 mud pits + solids control', bbox: [-16, 32, -9, 42] }, function (g) {
    var i, k;
    [[-15.7, -12.6], [-12.4, -9.3]].forEach(function (p, j) {
      g.rect(p[0], 32.3, p[1] - p[0], 4.6, { fill: '#8f989c', stroke: INK, lw: 'obj' });
      g.rect(p[0] + 0.08, 32.38, p[1] - p[0] - 0.16, 4.12, C.mud);                                // mud to within 0.4 m of the top
      g.shade(p[0] + 0.08, 32.38, p[1] - p[0] - 0.16, 1.4, 0.18);
      if (g.px > 14) for (k = 0; k < 14; k++) g.circle(p[0] + 0.3 + XS.hash(k, j) * (p[1] - p[0] - 0.6), 32.6 + XS.hash(k, j + 5) * 3.6, 0.03, '#6f6253');
      g.rect((p[0] + p[1]) / 2 - 0.9, 36.9, 1.8, 0.3, { fill: C.steel, stroke: INK, lw: 'hair' });  // agitator bridge
      box(g, (p[0] + p[1]) / 2 - 0.3, 37.2, 0.6, 0.55, '#2f6b4a');                                   // gear-motor
      g.rect(p[1] - 0.5, 32.3, 0.35, 0.5, { fill: '#5a5f66', stroke: INK, lw: 'hair' });            // suction outlet + butterfly valve
      if (g.px > 18) { g.line(p[0] + 0.35, 36.5, p[0] + 0.35, 37.4, { stroke: INK, lw: 'fine' }); g.circle(p[0] + 0.35, 36.5, 0.09, '#e2b521'); }   // float-arm level sensor
    });
    grating(g, -15.9, -9.1, 37.35); K.railing(g, -15.9, 37.35, -9.1, 37.35, { h: 1.0, color: C.yellow, posts: 1.4 });
    // sand trap (hopper-bottomed) under the shakers
    g.poly([-15.7, 41.8, -14.2, 41.8, -14.2, 39.2, -14.95, 38.4, -15.7, 39.2], { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); g.rect(-15.62, 39.3, 1.34, 2.3, C.mudRet);
    // vacuum degasser (horizontal, 1.2 x 3 m) on legs
    g.rect(-14.0, 37.35, 0.12, 0.35, C.steelSh); g.rect(-12.0, 37.35, 0.12, 0.35, C.steelSh);
    g.rrect(-14.2, 37.7, 2.4, 1.0, 0.45, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); label(g, 'DEGASSER', -13.0, 38.2, 0.12);
    // desander (3 x 10-in) and desilter (4-in) cones on a manifold
    g.rect(-11.8, 40.5, 2.0, 0.2, { fill: C.steel, stroke: INK, lw: 'hair' });
    for (i = 0; i < 3; i++) g.poly([-11.7 + i * 0.35, 40.5, -11.4 + i * 0.35, 40.5, -11.55 + i * 0.35, 39.3], { fill: '#c9cfd2', stroke: INK, lw: 'hair' });
    for (i = 0; i < 5; i++) g.poly([-10.6 + i * 0.16, 40.5, -10.48 + i * 0.16, 40.5, -10.54 + i * 0.16, 39.75], { fill: '#d9dcd8', stroke: INK, lw: 'hair' });
    g.rect(-11.8, 38.95, 2.0, 0.18, { fill: '#7a7f84', stroke: INK, lw: 'hair' });                 // underflow trough
    // mud bench with balance + Marsh funnel, mixing hopper with barite sacks
    g.rect(-12.7, 37.35, 1.1, 0.85, { fill: '#9aa3a8', stroke: INK, lw: 'fine' });
    if (g.px > 22) { g.line(-12.6, 38.32, -12.0, 38.32, { stroke: INK, lw: 'fine' }); g.circle(-12.62, 38.3, 0.06, '#5a5f66'); g.poly([-11.95, 38.6, -11.7, 38.6, -11.83, 38.25], { fill: '#e8e6df', stroke: INK, lw: 'hair' }); }
    g.poly([-9.95, 39.3, -9.3, 39.3, -9.5, 38.6, -9.75, 38.6], { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); g.rect(-9.7, 37.35, 0.15, 1.25, C.steelSh);
    for (i = 0; i < 6; i++) g.rect(-11.3 + (i % 3) * 0.4, 37.35 + Math.floor(i / 3) * 0.24, 0.38, 0.22, { fill: '#e8e2cc', stroke: INK, lw: 'hair' });
    if (g.px > 30) label(g, 'BARITE', -10.9, 37.47, 0.06);
    // caustic barrel + eyewash
    if (g.px > 14) { K.barrel(g, -15.6, 37.35, 0.8); g.rect(-15.15, 37.35, 0.08, 1.6, C.yellow); g.circle(-15.11, 39.0, 0.12, { fill: '#36b35a', stroke: INK, lw: 'hair' }); }
    // mud-check sheet
    if (g.px > 40) { g.rect(-12.6, 39.2, 0.7, 0.5, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); label(g, 'MW 1.45 SG', -12.25, 39.58, 0.055); label(g, 'FV 52 s', -12.25, 39.45, 0.055); label(g, 'PV 24 YP 18', -12.25, 39.32, 0.055); }
  });
  S.mid({ z: 22, name: 'Z15 agitators', minPx: 6, bbox: [-15.7, 32.3, -9.3, 37.2] }, function (g, t) {
    [-14.15, -10.85].forEach(function (x, j) {
      g.line(x, 37.0, x, 33.2, { stroke: '#3a3d43', lw: 'obj' });
      var a = t * TAU + j; for (var k = 0; k < 2; k++) { var w = 0.6 * cos(a + k * Math.PI / 2); g.poly([x, 33.3, x + w, 33.35, x + w, 33.05, x, 33.1], { fill: '#5a5f66', stroke: INK, lw: 'hair' }); }
      if (g.px > 14) for (k = 0; k < 4; k++) { var ph = (t * 0.25 + k / 4 + j * 0.3) % 1; g.circle(x + 1.0 * cos(ph * TAU), 33.3 + ph * 3.0, 0.05, '#a3988a'); }
    });
  });

  /* =========================== Z16 SHAKER HOUSE + MUD-LOGGING UNIT =========================== */
  S.back({ z: -28, name: 'Z16 shakers + header box', bbox: [-16, 42, -9, 47.4] }, function (g) {
    var i;
    // header box and gas trap at the east end, cuttings ditch at the west end
    box(g, -10.2, 45.0, 1.0, 1.6, '#7a7f84'); g.rect(-10.1, 45.2, 0.8, 1.2, C.mudRet);
    g.rect(-10.05, 46.65, 0.25, 0.5, { fill: '#c9cfd2', stroke: INK, lw: 'hair' }); g.line(-9.92, 47.15, -9.92, 47.55, { stroke: INK, lw: 'hair' });     // gas trap + sample tube
    g.rect(-16.0, 42.0, 0.55, 1.3, { fill: '#5a5f66', stroke: INK, lw: 'fine' }); g.rect(-15.95, 42.0, 0.45, 1.0, C.mudRet);
    [[-15.4, -12.8], [-12.6, -10.2]].forEach(function (b) {
      g.rect(b[0] + 0.2, 42, 0.18, 2.3, C.steelSh); g.rect(b[1] - 0.38, 42, 0.18, 2.3, C.steelSh);         // legs
      g.poly([b[0], 44.25, b[1], 44.25, b[1], 44.0, b[0], 44.0], { fill: '#7a7f84', stroke: INK, lw: 'hair' });   // collecting pan
      g.rect(b[0] + 0.6, 46.2, b[1] - b[0] - 1.2, 0.22, { fill: C.steel, stroke: INK, lw: 'hair' });                // vibrator cross-beam
    });
    K.duct(g, [[-14.0, 47.3], [-14.0, 46.6]], 0.6, { color: '#b9c0c1' }); K.duct(g, [[-11.4, 47.3], [-11.4, 46.6]], 0.6, { color: '#b9c0c1' });
    if (g.px > 14) { g.rect(-14.8, 42, 0.6, 0.65, { fill: '#c9cfd2', stroke: INK, lw: 'hair' }); for (i = 0; i < 3; i++) g.circle(-15.3, 44.9 + i * 0.25, 0.04, '#5a5f66'); }    // sample sink
    if (g.px > 40) { g.rect(-13.0, 42, 0.32, 0.4, { fill: '#e8e6df', stroke: INK, lw: 'hair' }); label(g, '2,290 m', -12.84, 42.2, 0.05); }
  });
  S.mid({ z: 24, name: 'Z16 shaker baskets', minPx: 4, bbox: [-16, 43.5, -9.5, 47] }, function (g, t) {
    var d = R.drill(S), on = d.pump > 0.2, j = on ? 0.012 * sin(t * 120) : 0;
    [[-15.4, -12.8], [-12.6, -10.2]].forEach(function (b, n) {
      var L = b[1] - b[0], y0 = 44.55 + j, y1 = 44.55 + L * 0.035 + j;                     // screen rises 2 degrees to the west
      g.poly([b[0], y1 + 0.55, b[1], y0 + 0.55, b[1], y0 - 0.15, b[0], y1 - 0.15], { fill: '#9aa3a8', stroke: INK, lw: 'fine' });
      g.line(b[0], y1 + 0.1, b[1], y0 + 0.1, { stroke: on ? '#6b5f4d' : '#8a949a', lw: 2 });
      g.circle(b[0] + L * 0.33, 46.0 + j, 0.2, { fill: '#2f6b4a', stroke: INK, lw: 'hair' }); g.circle(b[0] + L * 0.66, 46.0 + j, 0.2, { fill: '#2f6b4a', stroke: INK, lw: 'hair' });
      if (on && g.px > 10) { for (var k = 0; k < 8; k++) { var u = (t * 0.12 + k / 8 + n * 0.37) % 1, xx = b[1] - u * L; g.rect(xx, y0 + 0.12 + (b[1] - xx) * 0.035, 0.08, 0.06, '#8d7a5a'); }
        for (k = 0; k < 5; k++) { var f = (t * 1.6 + k * 0.2 + n * 0.1) % 1; g.rect(b[0] + 0.4 + k * L / 5.5, y0 - 0.2 - f * 0.25, 0.03, 0.08, C.mud); } }
    });
    if (on && g.px > 10) for (var q = 0; q < 4; q++) { var ff = (t * 1.3 + q / 4) % 1; g.rect(-15.82 + 0.1 * q, 44.6 - ff * 1.4, 0.06, 0.06, '#8d7a5a'); }   // cuttings falling into the ditch
  });
  S.back({ z: -27, name: 'Z16 mud-logging unit interior', bbox: [-15.6, 47.5, -9.4, 50.4] }, function (g) {
    var i;
    g.rect(-15.5, 47.6, 6.0, 2.75, '#eef0ea'); g.rect(-15.5, 47.6, 6.0, 0.06, '#7f8a8f');
    K.table(g, -15.4, 47.6, 2.0, { h: 0.8, items: 'instruments' });                      // microscope bench
    if (g.px > 16) { g.rect(-14.8, 48.4, 0.12, 0.45, '#2a2d33'); g.circle(-14.74, 48.88, 0.08, '#2a2d33'); g.rect(-14.2, 48.4, 0.45, 0.35, { fill: '#2a2d33', stroke: INK, lw: 'hair' }); g.rect(-14.15, 48.45, 0.35, 0.25, '#5a2a9a'); }   // microscope, UV box
    for (i = 0; i < 8; i++) if (g.px > 22) g.rect(-15.35 + i * 0.16, 49.4, 0.12, 0.16, { fill: '#e8e2cc', stroke: INK, lw: 'hair' });                   // sample bags by depth
    K.rack(g, -13.1, 47.6, 0.8, 2.1); K.screen(g, -12.2, 48.6, 0.9, 0.6, { kind: 'graph', seed: 21 }); K.console(g, -12.2, 47.6, 1.0, 0.75);
    g.rect(-11.0, 48.5, 0.8, 0.9, { fill: '#f1ead6', stroke: INK, lw: 'hair' });                                                                        // total-gas chart recorder
    if (g.px > 18) g.polyline([[-10.95, 48.7], [-10.75, 48.8], [-10.6, 48.65], [-10.45, 49.1], [-10.25, 48.75]], { stroke: '#c8372b', lw: 'hair' });
    K.console(g, -10.9, 47.6, 1.4, 0.75); K.screen(g, -10.8, 49.55, 1.1, 0.6, { kind: 'lines', seed: 22 });
    K.chair(g, -14.4, 47.6, { type: 'office', facing: -1 }); K.chair(g, -11.7, 47.6, { type: 'office', facing: 1 }); K.chair(g, -10.2, 47.6, { type: 'office', facing: 1 });
  });

  /* =========================== Z17 WELLBAY (+24 .. +42) =========================== */
  var TREE = ['inj', 'inj', 'prod', 'prod', 'drill', 'prod', 'prod', 'gas'];
  var TCOL = { inj: '#2c5fa8', prod: '#2f6b4a', gas: C.yellow };
  S.back({ z: -30, name: 'Z17 wellbay trees', bbox: [-9, 24, 12, 42] }, function (g) {
    var i;
    // flowline rack at +30.5, hatch deck girders at +41
    g.rect(-8.8, 30.4, 20.6, 0.12, C.steelSh);
    R.COND.forEach(function (x, k) {
      var ty = TREE[k], col = TCOL[ty];
      g.rect(x - 0.38, 24, 0.76, 0.4, { fill: '#8a4a2a', stroke: INK, lw: 'fine' });                      // 30-in conductor stub
      // wellhead spools: casing head, casing spool, tubing-head spool, each with annulus valves + gauges
      [[24.4, 25.1], [25.1, 25.8], [25.8, 26.5]].forEach(function (s, j) {
        g.rect(x - 0.36 + j * 0.03, s[0], 0.72 - j * 0.06, s[1] - s[0], { fill: '#6f7a80', stroke: INK, lw: 'hair' });
        g.rect(x - 0.42, s[1] - 0.06, 0.84, 0.06, '#4c5763');
        if (g.px > 16) { g.rect(x + 0.36, (s[0] + s[1]) / 2 - 0.08, 0.3, 0.16, { fill: '#5a5f66', stroke: INK, lw: 'hair' }); g.circle(x + 0.72, (s[0] + s[1]) / 2 + 0.12, 0.08, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); }
      });
      if (ty === 'drill') return;
      // Christmas tree: LMV (handwheel), UMV (hydraulic actuator), flow cross + wing valve + choke, swab, cap
      box(g, x - 0.2, 26.5, 0.4, 3.0, col, 'fine');
      g.rect(x - 0.3, 26.75, 0.6, 0.35, { fill: XS.col.shade(col, -0.2), stroke: INK, lw: 'hair' }); valveWheel(g, x - 0.48, 26.92, 0.15);           // lower master
      g.rect(x - 0.3, 27.35, 0.6, 0.35, { fill: XS.col.shade(col, -0.2), stroke: INK, lw: 'hair' }); g.rect(x - 0.62, 27.38, 0.32, 0.3, { fill: C.yellow, stroke: INK, lw: 'hair' });   // upper master + actuator
      g.rect(x - 0.36, 27.95, 0.72, 0.42, { fill: XS.col.shade(col, -0.25), stroke: INK, lw: 'hair' });                                                   // flow cross
      g.rect(x + 0.36, 28.02, 0.3, 0.28, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.rect(x - 0.62, 28.04, 0.26, 0.24, { fill: XS.col.shade(col, -0.2), stroke: INK, lw: 'hair' });   // wing + kill wing
      g.rect(x - 0.3, 28.6, 0.6, 0.3, { fill: XS.col.shade(col, -0.2), stroke: INK, lw: 'hair' }); valveWheel(g, x + 0.46, 28.75, 0.13);               // swab
      g.rect(x - 0.14, 29.5, 0.28, 0.12, '#3a3d43'); if (g.px > 20) g.circle(x, 29.75, 0.1, { fill: '#f3f1ea', stroke: INK, lw: 'hair' });
      // flowline / injection line to the rack at +30.5
      var lc = ty === 'prod' ? C.well : ty === 'inj' ? C.inj : C.gas;
      K.pipe(g, [[x + 0.66, 28.16], [x + 0.85, 28.16], [x + 0.85, 30.4]], 0.15, { color: lc });
      if (ty === 'prod' && g.px > 10) K.pipe(g, [[x - 0.55, 25.45], [x - 0.75, 25.45], [x - 0.75, 30.8]], 0.05, { color: C.gas });      // gas-lift into the annulus
      if (g.px > 30) g.line(x - 0.36, 26.6, x - 0.5, 24.5, { stroke: '#2a2d33', lw: 'hair' });                                          // SSSV control line
    });
    // the header bundle running east through the firewall
    K.pipe(g, [[-8.8, 30.62], [11.9, 30.62]], 0.2, { color: C.well, flanges: g.px > 12, every: 2.3 });
    K.pipe(g, [[-8.8, 30.92], [-1.0, 30.92]], 0.18, { color: C.inj });
    K.pipe(g, [[-8.8, 31.2], [11.9, 31.2]], 0.1, { color: C.gas });
    // slot 5: wellhead housing + 16-in high-pressure drilling riser up through the open hatch to the BOP
    K.pipe(g, [[WX, 26.5], [WX, 43.4]], 0.41, { color: '#7f8a8f', flanges: true, every: 4.2 });
    g.rect(WX - 0.55, 29.9, 1.1, 0.25, { fill: C.yellow, stroke: INK, lw: 'hair' });                                                   // riser clamp
    // tree-access grating at +28.2, wellhead control panel, wireline lubricator rack, deluge nozzles
    grating(g, -8.8, 11.8, 28.2); K.railing(g, -8.8, 28.2, 11.8, 28.2, { h: 1.0, color: C.yellow, posts: 2.3, rails: 1 });
    K.ladder(g, -8.0, 24, 28.2, { color: C.yellow });
    box(g, -8.85, 28.2, 0.8, 1.6, '#c9cfd2'); if (g.px > 18) for (i = 0; i < 8; i++) g.circle(-8.7 + (i % 4) * 0.17, 29.0 + Math.floor(i / 4) * 0.35, 0.05, '#2a2d33');
    if (g.px > 10) { g.rect(9.8, 32.2, 0.25, 6.5, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); for (i = 0; i < 10; i++) { var dx = -8 + i * 2.1; g.line(dx, 40.9, dx, 40.6, { stroke: C.fire, lw: 'fine' }); g.circle(dx, 40.55, 0.06, C.fire); } }
    // hatch deck at +41 .. +42 with the slot-5 hatch off
    R.COND.forEach(function (x, k) { if (k !== 4) g.rect(x - 1.1, 41.0, 2.2, 0.12, { fill: '#6f7a80', stroke: INK, lw: 'hair' }); });
    g.rect(WX - 1.15, 41.0, 2.3, 0.12, { fill: 'rgba(0,0,0,0)', stroke: C.yellow, lw: 'fine', dash: [4, 3] });
    g.rect(-8.8, 41.12, 20.6, 0.1, C.steelSh);
    // module-level catwalk along the back of the wellbay (the escape route continues through)
    grating(g, -9, 12, 32); K.railing(g, -9, 32, 12, 32, { h: 1.05, color: C.yellow, posts: 2.1 });
    if (g.px > 6) [-6, -1, 4, 9].forEach(function (x) { g.line(x, 32, x, 41.0, { stroke: '#7f8a8f', lw: 'fine' }); });
  });

  /* =========================== Z18 BOP DECK (+42 .. +52) =========================== */
  S.back({ z: -26, name: 'Z18 BOP stack + choke manifold', bbox: [-9, 42, 13, 52] }, function (g) {
    var i, x = WX;
    function ram(y0, h, nm) { box(g, x - 0.8, y0, 1.6, h, C.bop); g.rect(x - 1.7, y0 + 0.12, 0.9, h - 0.24, { fill: '#9c2219', stroke: INK, lw: 'hair' }); g.rect(x + 0.8, y0 + 0.12, 0.9, h - 0.24, { fill: '#9c2219', stroke: INK, lw: 'hair' });
      g.rect(x - 1.9, y0 + 0.25, 0.2, h - 0.5, '#5a5f66'); g.rect(x + 1.7, y0 + 0.25, 0.2, h - 0.5, '#5a5f66'); if (nm) label(g, nm, x, y0 + h / 2, 0.11, '#f3f1ea'); }
    g.rect(x - 0.45, 43.4, 0.9, 0.25, { fill: '#5a5f66', stroke: INK, lw: 'fine' });                             // riser top connector
    ram(43.65, 0.75, 'PIPE');
    box(g, x - 0.7, 44.4, 1.4, 0.8, '#b0392c');                                                                   // drilling spool, kill (W) + choke (E) outlets
    K.pipe(g, [[x - 0.7, 44.8], [x - 2.4, 44.8], [x - 2.4, 42.6], [-4.0, 42.6]], 0.12, { color: '#2a2d33' });
    K.pipe(g, [[x + 0.7, 44.8], [9.6, 44.8]], 0.12, { color: '#2a2d33' });
    if (g.px > 14) { valveWheel(g, x - 1.3, 44.8, 0.12); valveWheel(g, x - 1.75, 44.8, 0.12); valveWheel(g, x + 1.3, 44.8, 0.12); valveWheel(g, x + 1.75, 44.8, 0.12); }
    ram(45.2, 0.8, 'BLIND/SHEAR'); ram(46.0, 0.8, 'PIPE');
    g.rect(x - 0.6, 46.8, 1.2, 0.8, { fill: '#b0392c', stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(x - 0.95, 47.6); c.lineTo(x - 0.95, 48.6); c.quadraticCurveTo(x - 0.9, 49.4, x, 49.4); c.quadraticCurveTo(x + 0.9, 49.4, x + 0.95, 48.6); c.lineTo(x + 0.95, 47.6); c.closePath(); }, { fill: C.bop, stroke: INK, lw: 'obj' });
    g.shade(x + 0.3, 47.6, 0.65, 1.5, 0.18); label(g, 'ANNULAR', x, 48.4, 0.12, '#f3f1ea');
    if (g.px > 30) label(g, 'TESTED 02 SEP', x, 46.95, 0.07, '#f3f1ea');
    g.rect(x - 0.4, 49.4, 0.8, 2.2, { fill: '#9aa3a8', stroke: INK, lw: 'fine' });                              // bell nipple
    // BOP handling beam and trolleys, test stump with a spare annular element crate
    g.rect(-6, 50.9, 16, 0.25, { fill: C.yellowSh, stroke: INK, lw: 'hair' }); [0.0, 4.6].forEach(function (tx) { g.rect(tx - 0.3, 50.55, 0.6, 0.35, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.line(tx, 50.55, tx, 49.7, { stroke: INK, lw: 'hair' }); g.rect(tx - 0.08, 49.55, 0.16, 0.15, '#5a5f66'); });
    g.rect(8.6, 42, 0.8, 1.0, { fill: '#5a5f66', stroke: INK, lw: 'fine' }); K.crate(g, 7.3, 42, 1.1, 0.8, { label: 'SPARE' });
    // choke manifold: a wall of valves and two adjustable chokes, then the mud-gas separator
    g.rect(9.5, 42.4, 2.4, 2.6, { fill: XS.col.alpha('#9aa3a8', 0.3), stroke: '#7f8a8f', lw: 'fine' });
    for (i = 0; i < 3; i++) { K.pipe(g, [[9.5, 42.8 + i * 0.8], [11.9, 42.8 + i * 0.8]], 0.12, { color: '#2a2d33' }); if (g.px > 10) { valveWheel(g, 10.1, 42.8 + i * 0.8, 0.14); valveWheel(g, 11.2, 42.8 + i * 0.8, 0.14); } }
    g.rrect(11.6, 42.5, 1.2, 6.0, 0.5, { fill: '#c9cfd2', stroke: INK, lw: 'obj' }); g.shade(12.4, 42.6, 0.4, 5.8, 0.15); label(g, 'MGS', 12.2, 46, 0.18);
    K.pipe(g, [[12.2, 48.5], [12.2, 51.6]], 0.15, { color: '#7f8a8f' });
    // BOP accumulator unit at the west side: 24 bottles, valve handles
    box(g, -8.0, 42, 4.0, 2.9, '#c8372b');
    for (i = 0; i < 12; i++) g.rrect(-7.85 + i * 0.32, 42.15, 0.26, 1.7, 0.12, { fill: '#e8e6df', stroke: INK, lw: 'hair' });
    g.rect(-7.9, 44.0, 3.8, 0.8, { fill: '#9c2219', stroke: INK, lw: 'hair' });
    if (g.px > 18) ['ANN', 'UPR', 'B/S', 'LWR', 'CHK', 'KILL'].forEach(function (s, k) { g.line(-7.6 + k * 0.62, 44.4, -7.6 + k * 0.62, 44.75, { stroke: '#f3f1ea', lw: 'fine' }); label(g, s, -7.6 + k * 0.62, 44.2, 0.08, '#f3f1ea'); });
    // round 3: west bay furniture: BOP test stump (a dummy wellhead the rams are pressure-tested on), hydraulic hose reel,
    // handling-trolley rails on the deck, notice board
    g.rect(-3.4, 42, 1.3, 0.25, { fill: C.steelSh, stroke: INK, lw: 'fine' }); g.rect(-3.05, 42.25, 0.6, 0.9, { fill: '#7f8a8f', stroke: INK, lw: 'fine' }); g.rect(-3.25, 43.1, 1.0, 0.18, { fill: '#5a5f66', stroke: INK, lw: 'hair' });
    if (g.px > 16) { label(g, 'TEST STUMP', -2.75, 42.12, 0.07, '#f3f1ea'); g.dots([-3.15, 43.19, -2.95, 43.19, -2.55, 43.19, -2.35, 43.19], 0.025, '#2a2d33'); }
    g.circle(-6.4, 46.6, 0.75, { fill: '#c8372b', stroke: INK, lw: 'fine' }); g.circle(-6.4, 46.6, 0.45, { fill: '#2a2d33', stroke: INK, lw: 'hair' }); g.circle(-6.4, 46.6, 0.12, '#9aa3a8'); g.rect(-6.55, 45.0, 0.3, 0.9, C.steelSh);
    K.pipe(g, [[-6.4, 45.85], [-5.0, 45.0], [-4.0, 45.0]], 0.06, { color: '#2a2d33' });
    g.rect(-9, 42.0, 18, 0.05, '#5a5f66'); g.rect(-9, 42.12, 18, 0.04, '#5a5f66');
    g.rect(-8.7, 47.6, 1.4, 1.0, { fill: '#e8e6df', stroke: INK, lw: 'hair' });
    if (g.px > 30) ['BOP TEST DUE', '16 SEP', 'rams 345 bar', 'ann 207 bar'].forEach(function (t, k) { g.text(t, -8.0, 48.4 - k * 0.2, { size: 0.08, fill: k ? INK : '#c8372b', font: 'mono' }); });
    // BOP-deck grating at +46 east of the stack with its ladder
    grating(g, 3.95, 8.2, 46); K.railing(g, 3.95, 46, 8.2, 46, { h: 1.0, color: C.yellow, posts: 1.4 }); K.ladder(g, 6.0, 42, 46, { color: C.yellow });
  });

  /* =========================== Z19 DRILL FLOOR + DRILLER'S CABIN =========================== */
  S.back({ z: -18, name: 'Z19 drawworks + cabin', bbox: [-9.2, 52, -4.2, 58] }, function (g) {
    var i;
    // drawworks skid, band-brake rims, aux brake, DC motors with blower hoods, chain case
    g.rect(-8.6, 52, 4.0, 0.35, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    box(g, -8.55, 52.35, 0.9, 1.5, '#2f5f9e'); box(g, -8.45, 53.85, 0.7, 0.55, '#2a5490');           // DC motor + blower hood
    box(g, -7.55, 52.35, 0.45, 1.8, '#5d6b74');                                                    // chain case
    g.rect(-7.25, 52.6, 0.18, 1.95, { fill: '#3a3d43', stroke: INK, lw: 'hair' }); g.rect(-6.1, 52.6, 0.18, 1.95, { fill: '#3a3d43', stroke: INK, lw: 'hair' });   // brake rims
    box(g, -5.8, 52.35, 1.1, 1.3, '#6a7a52');                                                      // electromagnetic auxiliary brake
    if (g.px > 14) { g.rect(-5.25, 53.65, 0.25, 0.25, C.yellow); g.circle(-4.75, 53.0, 0.15, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); }   // cathead
    // raised cabin x -9 .. -4.4, floor +54.9, windows facing east and up the derrick
    g.rect(-8.9, 54.75, 4.4, 0.15, { fill: C.steel, stroke: INK, lw: 'fine' });
    g.rect(-8.9, 54.9, 4.35, 2.8, '#d9dcd2'); g.shade(-8.9, 57.4, 4.35, 0.3, 0.15);
    g.rect(-4.75, 55.8, 0.2, 1.7, { fill: '#cfe3ee', stroke: INK, lw: 'hair' });
    g.rect(-8.0, 57.2, 3.3, 0.45, { fill: '#cfe3ee', stroke: INK, lw: 'hair' });                   // roof window to watch the block
    K.console(g, -6.6, 54.9, 1.7, 0.85); K.chair(g, -6.0, 54.9, { type: 'office', facing: 1 });
    // weight indicator (the big twin-needle dial), standpipe pressure, pit volume, BOP remote panel
    K.gauge(g, -5.5, 56.6, 0.32, 0.62, { redline: 0.85 }); K.gauge(g, -6.2, 56.6, 0.22, 0.5); K.gauge(g, -6.75, 56.6, 0.18, 0.45);
    g.rect(-8.75, 55.7, 0.9, 1.0, { fill: '#c8372b', stroke: INK, lw: 'hair' });
    if (g.px > 22) { for (i = 0; i < 6; i++) g.circle(-8.6 + (i % 3) * 0.3, 56.0 + Math.floor(i / 3) * 0.35, 0.06, i === 2 ? '#36d35a' : '#f3f1ea'); g.rect(-7.6, 55.7, 0.6, 0.45, { fill: '#2a2d33', stroke: INK, lw: 'hair' }); }
    K.table(g, -8.8, 54.9, 0.9, { h: 0.75, items: 'papers' }); K.chair(g, -8.4, 54.9, { type: 'office', facing: -1 });
    g.rect(-8.75, 55.65, 0.5, 0.35, { fill: '#2a2d33', stroke: INK, lw: 'hair' });
    // steps down to the floor at (-4.4, 52)
    K.ladder(g, -4.45, 52, 54.9, { w: 0.5, color: C.yellow });
  });
  S.back({ z: -16, name: 'Z19 floor tools', bbox: [-3.5, 52, 13, 56] }, function (g) {
    var i;
    // tugger winches, manual tongs on counterweighted lines, mousehole, bit and subs by the V-door
    [-2.8, 7.2].forEach(function (x) { g.rect(x - 0.45, 52, 0.9, 0.35, { fill: C.steelSh, stroke: INK, lw: 'hair' }); g.circle(x, 52.6, 0.35, { fill: C.yellow, stroke: INK, lw: 'fine' }); g.circle(x, 52.6, 0.12, '#5a5f66'); });
    [0.9, 3.9].forEach(function (x) { g.line(x, 53.2, x, 60.5, { stroke: INK, lw: 'hair' }); g.rect(x - 0.45, 52.9, 0.9, 0.22, { fill: '#5a5f66', stroke: INK, lw: 'fine' }); g.rect(x - 0.08, 52.6, 0.16, 0.3, '#5a5f66'); });
    g.rect(4.1 - 0.3, 51.8, 0.6, 0.2, '#2a2d33');                                                                                   // mousehole
    g.rect(9.4, 52, 1.3, 0.55, { fill: '#8a6a3c', stroke: INK, lw: 'hair' }); g.circle(10.05, 52.75, 0.16, { fill: '#2d6fb5', stroke: INK, lw: 'hair' });   // new PDC bit in its box
    if (g.px > 20) { for (i = 0; i < 6; i++) g.circle(10.05 + 0.12 * cos(i), 52.75 + 0.12 * sin(i), 0.03, '#1c1c1c'); [10.95, 11.25, 11.55].forEach(function (x, k) { g.circle(x, 52.18 + k * 0.02, 0.13, { fill: '#7a5a3a', stroke: INK, lw: 'hair' }); }); }   // worn tricone
    for (i = 0; i < 4; i++) g.rect(11.9 + i * 0.25, 52, 0.18, 1.0 + (i % 2) * 0.3, { fill: '#6f7a80', stroke: INK, lw: 'hair' });                           // rack of subs + stabilisers
    g.rect(6.4, 52, 0.4, 0.45, { fill: C.yellow, stroke: INK, lw: 'hair' });                                                                              // dope bucket
    g.rect(-1.4, 52.02, 0.8, 0.06, '#5a4a3a');
    if (g.px > 10) for (i = 0; i < 9; i++) g.ellipse(-0.5 + i * 1.3, 52.03, 0.35, 0.03, { fill: C.mud, alpha: 0.5 });                                     // mud puddles
  });

  /* =========================== PEOPLE =========================== */
  var cs = R.cos, DRH = function (s, o) { return cs('DR', s, o); };
  function crew(base) { return function (t, S) { var p = R.drill(S).ph; return base[p] || base.def; }; }
  S.person({ name: 'Rab Duthie', role: 'Driller', costume: DRH(301, { hatColor: '#f3f1ea', stripe: '#c8372b' }), at: [-6.0, 54.9], facing: 1,
    pose: function (t, S) { var p = R.drill(S).ph; return { pose: p === 'drill' ? 'sit+type' : 'sit+type', note: p === 'drill' ? 'Drilling ahead: watching weight on bit and torque, hand near the brake' : p === 'trip' || p === 'hoistwet' ? 'Hoisting the stand out, eyes on the block and the derrickman' : 'Running the connection: hoisting, pumps off, slips set' }; } });
  S.person({ role: 'Toolpusher', costume: DRH(302, { hatColor: '#f3f1ea', stripe: '#c8372b', top: '#d8483a' }), at: [-7.3, 54.9], pose: 'lean', facing: 1, note: 'The rig boss: standing behind the driller, watching the hook-load needle' });
  S.person({ name: 'Bill Hargreaves', role: 'Drilling supervisor ("company man")', costume: cs('OF', 303, { top: '#a9c8e0', bottom: '#a9c8e0', garment: 'overalls', garmentColor: '#a9c8e0', hat: 'hardhat', hatColor: '#f3f1ea' }), at: [-4.9, 54.9], pose: 'read', facing: -1, note: 'At the cabin door with the drilling programme: next casing point 2,600 m' });
  S.person({ role: 'Directional driller', costume: cs('CN', 304, { hat: 'none' }), at: [-8.4, 54.9], pose: 'sit+type', facing: -1, note: 'Checking the well path against the plan after the last survey' });
  var rk = [[0.9, 'Floorman'], [1.6, 'Floorman'], [3.1, 'Floorman'], [3.9, 'Floorman (newcomer, green hat)']];
  rk.forEach(function (r, k) {
    S.person({ role: r[1], costume: DRH(310 + k, { hatColor: k === 3 ? '#2f8a4a' : '#f3f1ea' }), at: [k < 2 ? r[0] - 1.6 : r[0] + 0.3, 52], facing: k < 2 ? 1 : -1, z: 56, muster: k !== 0, hidden: k === 3 ? function (t, S) { return !!(R.s9Away && R.s9Away(t, S)); } : undefined,
      pose: function (t, S) { var p = R.drill(S).ph;
        if (p === 'slips') return { pose: 'haul', note: 'Setting the slips: three wedges that grip the pipe in the rotary' };
        if (p === 'break' || p === 'breakout' || p === 'makeup' || p === 'screw') return { pose: k % 2 ? 'turn' : 'inspect', note: 'Watching the iron roughneck spin and torque the joint' };
        if (p === 'latch' || p === 'tail') return { pose: 'push', note: 'Guiding the bottom of the 28.5 m stand over to the well centre' };
        if (p === 'hoist' || p === 'hoistwet' || p === 'pickup') return { pose: 'lookout', note: 'Standing clear while the stand is hoisted' };
        return { pose: k === 3 ? 'listen' : k === 0 ? 'lean' : 'stand', note: k === 3 ? 'In his first months offshore: the green hat tells everyone to look out for him' : 'Drilling ahead: waiting for the next connection' }; } });
  });
  S.person({ role: 'Floor roustabout', costume: DRH(315), at: [7.6, 52], pose: 'aim', prop: 'hose', facing: 1, note: 'Hosing mud towards the drain by the V-door' });
  S.person({ name: 'Kenny Bain', role: 'Derrickman', costume: DRH(316, { pack: 'pack', packColor: '#2a2d33' }), at: [0.6, R.MONKEY], z: 58,
    pose: function (t, S) { var p = R.drill(S).ph; return (p === 'latch' || p === 'tail' || p === 'rackback' || p === 'drop') ? { pose: 'haul', facing: 1, note: 'Leaning out on his belt to latch the elevators round the top of the stand' } : { pose: 'lean', facing: 1, note: 'Waiting on the monkeyboard 26 m up, tied to the derrick by his tail rope' }; } });
  // Z18 / Z17
  S.person({ role: 'Assistant driller', costume: DRH(317), at: [4.6, 46], pose: 'write', facing: -1, note: 'Function-checking the BOP ram position indicators against the checklist' });
  S.person({ role: 'Production technician', costume: cs('PR', 318), at: [-8.0, 28.2], pose: 'inspect', facing: -1, note: 'At the wellhead control panel: each well\'s safety valves are held open by hydraulic pressure' });
  S.person({ role: 'Rig mechanic', costume: DRH(319), at: [3.0, 24], pose: 'turn', facing: -1, note: 'Checking a riser clamp at the foot of the drilling riser' });
  // Z14 / Z15 / Z16
  S.person({ role: 'Pumpman', costume: DRH(320, { hat: 'hardhat', hatColor: '#f3f1ea' }), at: [-12.6, 24], pose: 'crouch+inspect', facing: 1, note: 'Feeling a pump rod for heat; the pumps push mud at 3,000 litres a minute' });
  S.person({ role: 'Roustabout', costume: DRH(322), at: [-10.6, 37.35], pose: 'shovel', prop: 'none', facing: 1, note: 'Slitting 25 kg barite sacks into the mixing hopper, dust mask on' });
  S.person({ role: 'Rig mechanic', costume: DRH(331), at: [10.7, 42], pose: function (t) { var k = t % 30; return k < 18 ? { pose: 'pump', facing: -1, note: 'Greasing the gate valves on the choke manifold: every valve gets a few strokes of the gun each week' } : { pose: 'write', facing: 1, note: 'Ticking the valve off on the greasing sheet' }; }, prop: 'tool', note: 'Greasing the choke-manifold valves' });
  S.person({ role: 'Shaker hand', costume: DRH(323), at: [-11.2, 42], pose: 'aim', prop: 'hose', facing: -1, z: 30, note: 'Hosing a blinded screen on shaker 2' });
  S.person({ role: 'Mud logger', costume: cs('OF', 325, { top: '#3a6fb5' }), at: [-14.4, 47.6], pose: 'sit+write', facing: -1, note: 'Looking at washed cuttings under the microscope: grey shale, no oil show yet' });
  S.person({ role: 'Data engineer', costume: cs('OF', 326, { top: '#3a6fb5' }), at: [-11.7, 47.6], pose: 'sit+type', facing: 1, note: 'Watching the total-gas trace and the pit volume' });
  S.person({ role: 'MWD engineer', costume: cs('OF', 327, { top: '#27365a' }), at: [-10.2, 47.6], pose: 'sit+type', facing: 1, note: 'Decoding mud-pulse survey data: the tool sends it up as pressure pulses in the mud' });
});
