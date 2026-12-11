/* SHUTTLE part — External Tank and (port) Solid Rocket Booster, both cut on their axes. Static art hides itself while the
   vehicle is flying (S.state.veh): launch.js then draws the moving stack. */
XS.part('shuttle', function (S) {
  var K = XS.kit, M = XS.mat, X = XS.sc_shuttle, C = X.C, INK = XS.INK, lerp = XS.lerp, sin = Math.sin, cos = Math.cos, PI = Math.PI;
  X.sback = function (o, fn) { return S.back(o, function (g) { if (S.state.veh && !g.measuring) return; fn(g); }); };
  X.sfront = function (o, fn) { return S.front(o, function (g) { if (S.state.veh && !g.measuring) return; fn(g); }); };
  var LOXB = [56.9, 57.75, 58.6, 59.45, 60.3, 61.15, 62.0, 62.85], LH2F = [25.8, 27.8, 29.8, 31.8, 33.8, 35.8, 37.8, 39.8, 41.8, 43.8, 45.8, 47.8, 49.33], ITF = [50.4, 51.6, 53.0, 54.3, 55.5];
  X.LOXB = LOXB; X.LH2F = LH2F;

  /* =========================== EXTERNAL TANK: interior beyond the cut =========================== */
  X.sback({ z: -22, name: 'ET intertank', bbox: [-4.3, 49.3, 4.3, 56.5] }, function (g) {
    g.rect(-4.15, 49.33, 8.3, 7.06, '#7f8a6c'); g.shade(-4.15, 49.33, 1.2, 7.06, 0.18); g.light(1.5, 49.33, 1.6, 7.06, 0.08);
    var x, i; if (g.px > 14) for (x = -4.0; x < 4.1; x += 0.25) g.line(x, 49.4, x, 56.3, { stroke: C.primerS, lw: 'hair' });                 // skin-stringer panels
    for (i = 0; i < ITF.length; i++) g.rect(-4.15, ITF[i] - 0.06, 8.3, 0.12, { fill: C.primer, stroke: INK, lw: 'hair' });
    // SRB thrust beam: box girder right across the diameter
    g.rect(-4.15, 52.62, 8.3, 0.76, { fill: '#9aa3ad', stroke: INK, lw: 'obj' }); g.shade(-4.15, 52.62, 8.3, 0.2, 0.2);
    if (g.px > 12) for (x = -3.6; x < 4; x += 0.9) { g.line(x, 52.62, x, 53.38, { stroke: INK, lw: 'hair' }); if (g.px > 40) g.dots([x + 0.1, 52.72, x + 0.1, 53.28, x + 0.8, 52.72, x + 0.8, 53.28], 0.03, { fill: INK }); }
    g.rect(-1.95, 50.35, 0.9, 1.1, { fill: '#6d775c', stroke: INK, lw: 'fine' }); if (g.px > 30) { g.circle(-1.2, 50.9, 0.05, INK); g.text('ACCESS', -1.5, 51.2, { size: 0.12, fill: INK, align: 'center' }); }   // access door on the far wall
    // electronics shelf, small lines
    g.rect(1.9, 50.0, 1.5, 0.08, { fill: C.mlpS, stroke: INK, lw: 'hair' }); g.rect(2.0, 50.08, 0.5, 0.36, { fill: '#3c4250', stroke: INK, lw: 'fine' }); g.rect(2.6, 50.08, 0.6, 0.28, { fill: '#59606c', stroke: INK, lw: 'fine' });
    K.pipe(g, [[3.0, 49.4], [3.0, 56.3]], 0.06, { color: C.pHe }); K.pipe(g, [[3.3, 49.4], [3.3, 56.3]], 0.05, { color: '#d98fa0' });
    // GH2 ground umbilical carrier plate (far side) and the vent valve
    g.rect(3.3, 51.0, 0.6, 0.6, { fill: '#d7dbe0', stroke: INK, lw: 'fine' }); g.circle(3.6, 51.3, 0.12, { fill: '#59606c', stroke: INK, lw: 'hair' });
    // LOX feedline: out of the dome sump, bends left through the intertank to the fairing
    K.pipe(g, [[0, 53.75], [0, 53.1], [-1.2, 52.1], [-4.1, 51.6]], 0.43, { color: '#b9c9a8', flanges: true, every: 1.6 });
  });
  X.sback({ z: -21, name: 'ET tanks interior', bbox: [-4.3, 22.8, 4.3, 69.9] }, function (g) {
    var i, y, r, c = g.ctx;
    g.path(function (c) { X.loxPath(c); }, { fill: C.tankIn }); g.path(function (c) { X.lh2Path(c); }, { fill: C.tankIn });
    g.push(); g.clip(function (c) { X.loxPath(c); }); g.shade(-4.2, 53, 1.3, 17, 0.14); g.light(1.6, 53, 1.2, 17, 0.1); g.pop();
    g.push(); g.clip(function (c) { X.lh2Path(c); }); g.shade(-4.2, 22, 1.3, 31, 0.14); g.light(1.6, 22, 1.2, 31, 0.1);
    if (g.px > 22) { c.beginPath(); for (r = -4.0; r < 4.1; r += 0.2) { c.moveTo(r, 25.8); c.lineTo(r, 49.3); } g.paint({ stroke: '#98a391', lw: 'hair' }); }      // integral stringers
    g.pop();
    // LH2 ring frames (far half seen as shallow ellipses)
    for (i = 0; i < LH2F.length; i++) { y = LH2F[i]; var maj = i === 0 || i === LH2F.length - 1; g.ellipse(0, y, 4.15, 0.22, { stroke: maj ? '#5d6a55' : '#78846f', lw: maj ? 'obj' : 'fine' }); }
    // LOX slosh baffles: perforated rings (far half)
    for (i = 0; i < LOXB.length; i++) { y = LOXB[i]; r = X.etR(y) - 0.05; g.ellipse(0, y, r, 0.2, { stroke: '#6d7a66', lw: 'fine' }); g.ellipse(0, y, r - 0.6, 0.15, { stroke: '#6d7a66', lw: 'hair' }); }
    // anti-vortex baffles: four fins round the LOX outlet; cruciform at the LH2 siphon
    g.poly([-1.6, 55.2, -0.1, 55.2, -0.1, 53.65, -0.5, 53.8, -1.6, 54.6], { fill: '#bcc6b6', stroke: INK, lw: 'fine' }); g.poly([1.6, 55.2, 0.1, 55.2, 0.1, 53.65, 0.5, 53.8, 1.6, 54.6], { fill: '#bcc6b6', stroke: INK, lw: 'fine' });
    g.rect(-0.06, 53.62, 0.12, 1.6, { fill: '#9aa594', stroke: INK, lw: 'hair' });
    if (g.px > 25) { var pts = [], x; for (x = 0.3; x < 1.5; x += 0.25) for (y = 54.0 + (x > 1 ? 0.5 : 0.1); y < 55.1; y += 0.25) pts.push(x, y, -x, y); g.dots(pts, 0.05, { fill: '#7f8a78' }); }
    g.poly([-3.3, 23.9, -1.9, 23.9, -1.9, 25.0, -3.3, 25.0], { fill: '#bcc6b6', stroke: INK, lw: 'fine' }); g.line(-2.6, 23.9, -2.6, 25.0, g.ink('fine')); g.ellipse(-2.6, 24.2, 0.5, 0.18, { fill: '#8d98a0', stroke: INK, lw: 'fine' });   // siphon screen
    // level-sensor masts
    g.line(0.6, 66.5, 0.6, 68.6, { stroke: '#59606c', lw: 'fine' }); g.dots([0.6, 67.9, 0.6, 68.2, 0.6, 68.3, 0.6, 68.55], 0.06, { fill: '#e0c040', stroke: INK, lw: 'hair' });
    g.line(-0.8, 23.5, -0.8, 51.2, { stroke: '#59606c', lw: 'fine' }); g.dots([-0.8, 23.6, -0.7, 23.6, -0.9, 23.6, -0.8, 23.75, -0.8, 50.3, -0.8, 50.9, -0.8, 51.0], 0.06, { fill: '#e0c040', stroke: INK, lw: 'hair' });
    // GOX diffuser under the nose cap
    g.rect(-0.25, 68.6, 0.5, 0.5, { fill: '#9aa3ad', stroke: INK, lw: 'hair' });
  });
  /* liquids: dynamic so that the tank can fill (A3), drain (launch) and bubble */
  S.mid({ z: 1, name: 'ET liquids', bbox: [-4.3, 22.8, 4.3, 69.4], minPx: 1.5 }, function (g, t) {
    if (S.state.veh) return; X.drawLiquids(g, t, S.state.lox, S.state.lh2);
  });
  X.drawLiquids = function (g, t, lox, lh2) {
    var c = g.ctx, i, y;
    if (lox > 0.002) { y = lerp(53.6, X.Y.loxFull, Math.pow(lox, 0.8)); g.push(); g.clip(function (c) { X.loxPath(c, 0.02); });
      g.rect(-4.3, 53.5, 8.6, y - 53.5, { fill: C.lox, alpha: 0.86 }); g.rect(-4.3, 53.5, 1.1, y - 53.5, { fill: '#9cc4dc', alpha: 0.35 });
      c.beginPath(); c.moveTo(-4.3, y); for (i = -4.2; i <= 4.3; i += 0.3) c.lineTo(i, y + 0.035 * sin(i * 3 + t * 2.1)); g.paint({ stroke: '#5f9fc4', lw: 'obj' });
      if (g.px > 5) { for (i = 0; i < 7; i++) { var bx = [-3.9, -3.2, -1.4, 0.3, 1.9, 3.3, 3.95][i], bh = y - 54.5 - Math.abs(bx) * 0.3; if (bh > 1) K.bubbles(g, bx, 54.5 + Math.abs(bx) * 0.3, bh, { n: 5, spread: 0.2, size: 0.07, speed: 0.9 }); }
        // slow convection cells
        if (g.px > 9 && y > 60) for (i = 0; i < 4; i++) { var ph = XS.loop(t, 26, i / 4), cx = -2.6 + i * 1.75; g.arc(cx, 57 + ph * (y - 58.5), 0.7, 0.3, 2.8, { stroke: '#ffffff', lw: 'fine', alpha: 0.55 * sin(ph * PI) }); } }
      g.pop(); }
    if (lh2 > 0.002) { y = lerp(22.9, X.Y.lh2Full, lh2); g.push(); g.clip(function (c) { X.lh2Path(c, 0.02); });
      g.rect(-4.3, 22.8, 8.6, y - 22.8, { fill: C.lh2, alpha: 0.8 }); g.rect(-4.3, 22.8, 1.1, y - 22.8, { fill: '#cfd3ea', alpha: 0.3 });
      c.beginPath(); c.moveTo(-4.3, y); for (i = -4.2; i <= 4.3; i += 0.3) c.lineTo(i, y + 0.03 * sin(i * 2.6 - t * 1.7)); g.paint({ stroke: '#a9afd2', lw: 'obj' });
      if (g.px > 6) for (i = 0; i < 9; i++) { var p2 = XS.loop(t, 34, i / 9), yy = 24 + p2 * (y - 25), xx = -3.4 + (i * 2.3) % 6.8; if (yy < y - 0.4) g.line(xx, yy, xx + 1.1, yy + 0.05 * sin(t + i), { stroke: '#b8bcdc', lw: 'fine', alpha: 0.7 * sin(p2 * PI) }); }   // shimmer
      if (g.px > 8) { K.bubbles(g, -3.9, 26, Math.max(0.1, y - 26.5), { n: 4, spread: 0.15, size: 0.05, speed: 1.3 }); K.bubbles(g, 3.9, 26, Math.max(0.1, y - 26.5), { n: 4, spread: 0.15, size: 0.05, speed: 1.3 }); }
      g.pop(); }
    // ullage vapour above the LOX
    if (lox > 0.6 && g.px > 8) for (i = 0; i < 3; i++) { var u = XS.loop(t, 7, i / 3); g.circle(-0.5 + i * 0.5 + 0.2 * sin(t + i), 68.25 + u * 0.5, 0.12 + u * 0.1, { fill: '#ffffff', alpha: 0.5 * (1 - u) }); }
  };

  /* =========================== EXTERNAL TANK: the cut (foam, skin, domes, frames) =========================== */
  X.sfront({ z: 6, name: 'cut:ET', bbox: [-4.5, 22.6, 4.5, 70.0] }, function (g) {
    var i, y, r, k, s, sgn, c = g.ctx, pts;
    // spray-on foam (drawn 2.5x true thickness so it reads) then the aluminium skin
    g.polyline(X.etOutline(0.02), { stroke: C.foam, lwWorld: 0.13, minLw: 1.6, join: 'round' });
    for (sgn = -1; sgn <= 1; sgn += 2) g.polyline(X.etSide(0.02, 49.33, 56.39, sgn), { stroke: C.foamD, lwWorld: 0.15, minLw: 1.6 });
    g.polyline(X.etOutline(-0.06), { stroke: '#2c3340', lwWorld: 0.07, minLw: 1.1, join: 'round' });
    g.polyline(X.etOutline(0.085), { stroke: INK, lw: 'fine', join: 'round' });
    // domes: LOX aft dome, LH2 forward dome (cut lines)
    pts = []; for (k = 0; k <= 20; k++) { var a = PI * k / 20; pts.push([4.15 * cos(a), 56.39 - 2.79 * sin(a)]); } g.polyline(pts, { stroke: '#2c3340', lwWorld: 0.07, minLw: 1.2 });
    pts = []; for (k = 0; k <= 20; k++) { a = PI * k / 20; pts.push([4.15 * cos(a), 49.33 + 2.57 * sin(a)]); } g.polyline(pts, { stroke: '#2c3340', lwWorld: 0.07, minLw: 1.2 });
    // flanges at the tank/intertank joints, ring frames in section (small tees), baffle webs in section
    for (sgn = -1; sgn <= 1; sgn += 2) {
      g.rect(sgn > 0 ? 3.85 : -4.15, 49.2, 0.3, 0.26, { fill: '#2c3340' }); g.rect(sgn > 0 ? 3.85 : -4.15, 56.26, 0.3, 0.26, { fill: '#2c3340' });
      for (i = 0; i < X.LH2F.length; i++) { y = X.LH2F[i]; g.rect(sgn > 0 ? 3.88 : -4.13, y - 0.035, 0.25, 0.07, { fill: '#2c3340' }); if (g.px > 20) g.rect(sgn > 0 ? 3.86 : -3.9, y - 0.1, 0.04, 0.2, { fill: '#2c3340' }); }
      for (i = 0; i < ITF.length; i++) g.rect(sgn > 0 ? 3.9 : -4.13, ITF[i] - 0.05, 0.23, 0.1, { fill: '#2c3340' });
      for (i = 0; i < X.LOXB.length; i++) { y = X.LOXB[i]; r = X.etR(y) - 0.06; g.rect(sgn > 0 ? r - 0.6 : -r, y - 0.025, 0.6, 0.05, { fill: '#3a4250' }); g.rect(sgn > 0 ? r - 0.63 : -r + 0.57, y - 0.09, 0.06, 0.18, { fill: '#3a4250' });
        if (g.px > 45) g.dots([sgn * (r - 0.15), y, sgn * (r - 0.3), y, sgn * (r - 0.45), y], 0.02, { fill: C.tankIn }); }
      // SRB beam ends in section
      g.rect(sgn > 0 ? 3.9 : -4.15, 52.62, 0.25, 0.76, { fill: '#2c3340' });
    }
    // intertank external ribbing (hat stringers under darker foam) shows as teeth along the outside
    if (g.px > 16) { c.beginPath(); for (y = 49.5; y < 56.3; y += 0.25) { c.moveTo(4.2, y); c.lineTo(4.36, y); c.moveTo(-4.2, y); c.lineTo(-4.36, y); } g.paint({ stroke: C.foamD, lw: 'fine' }); }
    // nose cap, louvres and the lightning-rod spike
    g.poly([-0.28, 69.25, 0.28, 69.25, 0.05, 69.62, 0.05, 69.85, -0.05, 69.85, -0.05, 69.62], { fill: '#8d949b', stroke: INK, lw: 'fine' });
    if (g.px > 20) { g.rect(0.45, 68.95, 0.28, 0.1, '#2c3340'); g.rect(-0.73, 68.95, 0.28, 0.1, '#2c3340'); }
    // woodpecker repair plugs in the intertank foam, close zoom
    if (g.px > 60) g.dots([-4.27, 55.0, -4.27, 54.6, -4.27, 55.35, -4.28, 54.2], 0.035, { fill: C.foamF, stroke: C.foamD, lw: 'hair' });
  });
  /* attach hardware and lines between tank and orbiter (just in front of the cut: drawn solid) */
  X.sfront({ z: 8, name: 'ET feedline + struts', bbox: [-5.6, 22.8, -4.0, 66.2] }, function (g) {
    var i, BR = [46, 41, 36, 31, 27.6];
    g.line(-4.34, 26, -4.34, 66, { stroke: '#e8e4d6', lw: 'obj' }); g.line(-4.3, 26, -4.3, 66, { stroke: C.pHe, lw: 'fine' });       // cable tray and pressurisation lines
    K.pipe(g, X.LOXLINE, 0.43, { color: '#b9c9a8' });
    for (i = 0; i < BR.length; i++) { g.rect(-4.72, BR[i] - 0.15, 0.54, 0.3, { fill: '#8d949b', stroke: INK, lw: 'fine' }); g.rect(-4.28, BR[i] - 0.06, 0.12, 0.12, { fill: '#59606c' }); if (g.px > 30) { g.line(-4.7, BR[i] - 0.05, -4.2, BR[i] - 0.05, g.ink('hair')); g.line(-4.7, BR[i] + 0.05, -4.2, BR[i] + 0.05, g.ink('hair')); g.rect(-4.75, BR[i] + 0.15, 0.6, 0.05, { fill: '#f4f6f7', alpha: 0.8 }); } }
    g.rect(-4.3, 51.3, 0.3, 0.6, { fill: C.foamD, stroke: INK, lw: 'fine' });                                                         // feedline fairing
    // bipod: two struts from the tank to the orbiter's nose attach
    K.bar(g, [[-4.25, 49.33], [-5.5, 49.0]], 0.12, '#d2b98a'); K.bar(g, [[-4.25, 48.4], [-5.5, 49.0]], 0.1, '#d2b98a'); g.circle(-5.5, 49.0, 0.1, { fill: '#59606c', stroke: INK, lw: 'fine' });
    g.rect(-4.5, 49.2, 0.3, 0.22, { fill: C.foamF, stroke: INK, lw: 'hair' });                                                         // bipod foam ramp
    // aft attach: struts, cross-beam, the two 17-inch umbilicals
    K.bar(g, [[-4.25, 26.6], [-5.42, 25.76]], 0.14, C.foam); K.bar(g, [[-4.25, 25.0], [-5.42, 25.76]], 0.14, C.foam); g.rect(-5.5, 25.5, 0.25, 0.55, { fill: '#8d949b', stroke: INK, lw: 'fine' });
    K.pipe(g, [[-2.6, 24.2], [-4.6, 25.2], [-5.5, 25.6]], 0.43, { color: '#c9ced6' });
    if (g.px > 25) { g.line(-3.4, 24.42, -3.25, 24.8, { stroke: C.pLh2b, lw: 2 }); g.line(-4.2, 24.82, -4.05, 25.2, { stroke: C.pLh2b, lw: 2 }); }
  });
  // faint vapour at the umbilicals and off the intertank (P1 only): falls in the 1 m gap between tank and orbiter, never over the cutaway
  S.emitter({ kind: 'steam', style: 'disc', x: -4.85, y: 25.1, rate: 2.2, life: 2.2, size: 0.16, grow: 0.3, vel: [0, -0.45], spread: 0.1, wind: 0, alpha: 0.3, minPx: 6, name: 'aft umbilical vapour', on: function (t, S) { return !S.state.veh && S.state.lh2 > 0.5; } });
  S.emitter({ kind: 'steam', style: 'disc', x: -4.85, y: 51.2, rate: 1.5, life: 2.4, size: 0.16, grow: 0.3, vel: [0, -0.4], spread: 0.1, wind: 0, alpha: 0.28, minPx: 6, name: 'intertank vapour', on: function (t, S) { return !S.state.veh && S.state.lox > 0.5; } });

  /* =========================== SOLID ROCKET BOOSTER (port; swung into view; cut on its axis) =========================== */
  var SX = X.SRBX, SR = X.SRBR;
  X.srbInside = function (g, burn, lit) {     // everything inside the case; burn = metres of propellant consumed; lit = bore glows
    var i, y, k, c = g.ctx, pts, ri = SR - 0.05;
    // unpressurised compartments: nose cap, frustum, forward skirt, aft skirt
    g.poly(X.flat(X.srbOutline(-0.03)), { fill: '#dcd9cf' });
    g.shade(SX - SR, 15.2, 0.5, 40, 0.1);
    // --- motor case interior: insulation (dark) then propellant ---
    function motor(c, d) { var r = ri - d; c.moveTo(SX + 1.15, 18.35 + d); c.lineTo(SX + r, 19.2 + d); c.lineTo(SX + r, 51.4); for (k = 1; k < 12; k++) { var a = PI * k / 12; c.lineTo(SX + r * cos(a), 51.4 + (1.1 - d) * sin(a)); } c.lineTo(SX - r, 51.4); c.lineTo(SX - r, 19.2 + d); c.lineTo(SX - 1.15, 18.35 + d); c.closePath(); }
    g.path(function (c) { motor(c, 0); }, { fill: C.insul });
    g.path(function (c) { motor(c, 0.07); }, { fill: C.prop });
    g.rect(SX - ri, 20.6, 0.5, 30.8, { fill: '#000', alpha: 0.08 });
    if (g.px > 26 && !lit) { var r = XS.rand(51); pts = []; for (i = 0; i < 900; i++) pts.push(SX + r.range(-1.7, 1.7), r.range(20.7, 51.9)); g.dots(pts, 0.022, { fill: '#a39b8e' }); pts = []; for (i = 0; i < 500; i++) pts.push(SX + r.range(-1.7, 1.7), r.range(20.7, 51.9)); g.dots(pts, 0.02, { fill: '#6f675c' }); }
    // aft end: propellant stops round the submerged nozzle nose
    g.poly([SX - ri + 0.07, 19.3, SX - 1.15, 18.42, SX + 1.15, 18.42, SX + ri - 0.07, 19.3, SX + ri - 0.07, 20.9, SX + 1.25, 20.9, SX + 1.05, 20.5, SX - 1.05, 20.5, SX - 1.25, 20.9, SX - ri + 0.07, 20.9], { fill: C.insul });
    // bore (empty core), widening downward; glowing once lit
    var boreC = lit ? C.flame : C.bore;
    g.poly([SX - X.boreR(51, burn), 51.25 + burn * 0.5, SX + X.boreR(51, burn), 51.25 + burn * 0.5, SX + X.boreR(21, burn), 20.5, SX - X.boreR(21, burn), 20.5], { fill: boreC });
    if (lit) { g.poly([SX - X.boreR(51, burn), 51.25, SX - X.boreR(51, burn) * 0.55, 51.25, SX - X.boreR(21, burn) * 0.5, 20.5, SX - X.boreR(21, burn), 20.5], { fill: C.flameE, alpha: 0.8 }); g.poly([SX + X.boreR(51, burn), 51.25, SX + X.boreR(51, burn) * 0.55, 51.25, SX + X.boreR(21, burn) * 0.5, 20.5, SX + X.boreR(21, burn), 20.5], { fill: C.flameE, alpha: 0.8 }); }
    // 11-point star in the forward segment: five slots visible
    var sl = [-1.35, -0.95, 0.95, 1.35]; for (i = 0; i < 4; i++) g.rect(SX + sl[i] - 0.06 - burn * 0.5, 48.3, 0.12 + burn, 2.9 - Math.abs(sl[i]) * 0.25, { fill: boreC });
    g.rect(SX - 1.35, 48.3, 2.7, 0.14 + burn, { fill: boreC, alpha: 0.5 });
    // field joints: grain faces relieved with inhibitor; factory joints as a thin line
    for (i = 0; i < 3; i++) { y = X.SRBJ[i]; g.rect(SX - ri + 0.07, y - 0.125 - burn * 0.3, 2 * ri - 0.14, 0.25 + burn * 0.6, { fill: boreC }); if (!lit) { g.rect(SX - ri + 0.07, y + 0.125, 2 * ri - 0.14, 0.05, { fill: '#c9b98f' }); g.rect(SX - ri + 0.07, y - 0.175, 2 * ri - 0.14, 0.05, { fill: '#c9b98f' }); } }
    if (g.px > 8 && !lit) [22.2, 31.1, 39.3, 47.8].forEach(function (y) { g.line(SX - ri, y, SX - X.boreR(y) , y, { stroke: '#6f675c', lw: 'hair' }); g.line(SX + X.boreR(y), y, SX + ri, y, { stroke: '#6f675c', lw: 'hair' }); });
    // igniter: a small rocket hanging from the forward dome, safe-and-arm device on top
    g.rect(SX - 0.225, 50.9, 0.45, 1.25, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.rect(SX - 0.12, 50.9, 0.24, 1.0, { fill: lit ? C.flame : '#8d8478' });
    if (g.px > 40) { g.line(SX, 50.95, SX, 51.85, { stroke: C.bore, lw: 'fine' }); g.line(SX - 0.1, 51.4, SX + 0.1, 51.4, { stroke: C.bore, lw: 'fine' }); }
    g.rect(SX - 0.3, 52.15, 0.6, 0.38, { fill: S.state.srbArm ? C.red : '#5f9a55', stroke: INK, lw: 'fine' });
    // --- nozzle: exit cone, throat, submerged nose; flex bearing ---
    for (k = -1; k <= 1; k += 2) g.poly([SX + k * 1.90, 15.45, SX + k * 0.69, 19.3, SX + k * 0.98, 20.42, SX + k * 1.22, 20.3, SX + k * 1.02, 19.3, SX + k * 1.35, 17.9, SX + k * 2.03, 15.45], { fill: '#6b5a48', stroke: INK, lw: 'fine' });
    g.poly([SX - 1.88, 15.47, SX - 0.69, 19.3, SX - 0.98, 20.4, SX + 0.98, 20.4, SX + 0.69, 19.3, SX + 1.88, 15.47], { fill: lit ? C.flame : '#3d3836' });
    for (k = -1; k <= 1; k += 2) { g.poly([SX + k * 1.02, 19.35, SX + k * 1.3, 19.1, SX + k * 1.62, 19.75, SX + k * 1.3, 20.1], { fill: '#8d949b', stroke: INK, lw: 'hair' }); if (g.px > 30) for (i = 1; i < 5; i++) g.line(SX + k * (1.02 + i * 0.06), 19.35 + i * 0.04, SX + k * (1.3 + i * 0.065), 20.1 - i * 0.07, { stroke: INK, lw: 'hair' }); }
    // --- aft skirt: thrust-vector actuators, hydraulic power units, thermal curtain ---
    for (k = -1; k <= 1; k += 2) { K.bar(g, [[SX + k * 2.25, 17.2], [SX + k * 1.72, 16.6]], 0.14, C.pHyd); g.circle(SX + k * 2.25, 17.2, 0.09, { fill: '#59606c', stroke: INK, lw: 'hair' });
      g.poly([SX + k * 2.0, 15.6, SX + k * 2.55, 15.75, SX + k * 2.5, 15.95, SX + k * 2.05, 15.85], { fill: '#23252b' }); }
    g.circle(SX + 1.9, 16.95, 0.15, { fill: '#e0a030', stroke: INK, lw: 'fine' }); g.rect(SX + 1.45, 16.3, 0.4, 0.3, { fill: '#8d949b', stroke: INK, lw: 'hair' }); g.circle(SX - 1.9, 16.95, 0.15, { fill: '#e0a030', stroke: INK, lw: 'fine' });
    // --- forward skirt: electronics, rate gyros, thrust-post fitting; dome intrudes from below ---
    g.rect(SX - 1.6, 53.6, 0.8, 0.55, { fill: '#3c4250', stroke: INK, lw: 'fine' }); g.rect(SX + 0.7, 53.5, 0.9, 0.5, { fill: '#3c4250', stroke: INK, lw: 'fine' }); g.rect(SX + 0.9, 54.2, 0.5, 0.4, { fill: '#8d949b', stroke: INK, lw: 'hair' });
    g.rect(SX - 1.8, 52.8, 0.5, 0.4, { fill: '#8d949b', stroke: INK, lw: 'fine' }); g.circle(SX - 1.8, 53.0, 0.14, { fill: '#59606c', stroke: INK, lw: 'fine' });       // thrust-post ball fitting
    g.line(SX - ri, 55.4, SX + ri, 55.4, g.ink('fine')); g.line(SX - ri, 52.2, SX + ri, 52.2, { stroke: INK, lw: 'hair' });
    // --- frustum: three main parachute packs; nose cap: drogue and pilot chutes ---
    for (i = -1; i <= 1; i++) { g.rrect(SX + i * 0.62 - 0.27 * (1 - Math.abs(i) * 0.15), 55.6, 0.54 * (1 - Math.abs(i) * 0.15), 2.7 - Math.abs(i) * 0.7, 0.15, { fill: i ? '#e8e0c8' : '#f1e9d2', stroke: INK, lw: 'fine' }); if (g.px > 20) for (y = 56; y < 57.6; y += 0.45) g.line(SX + i * 0.62 - 0.2, y, SX + i * 0.62 + 0.2, y, { stroke: C.red, lw: 'fine' }); }
    g.line(SX - 0.85, 58.8, SX + 0.85, 58.8, g.ink('fine')); g.rrect(SX - 0.5, 58.9, 1.0, 0.75, 0.2, { fill: '#e2c9a0', stroke: INK, lw: 'fine' }); g.rrect(SX - 0.2, 59.75, 0.4, 0.45, 0.12, { fill: C.red, stroke: INK, lw: 'hair' });
    // separation motors on the outboard side of the frustum and the aft skirt
    g.poly([SX + 0.95, 57.9, SX + 1.2, 57.75, SX + 1.05, 58.65, SX + 0.88, 58.6], { fill: '#8d949b', stroke: INK, lw: 'hair' });
  };
  X.sback({ z: -20, name: 'SRB interior', bbox: [3.5, 15.1, 9.2, 60.8] }, function (g) { X.srbInside(g, 0, false); });
  X.sfront({ z: 6, name: 'cut:SRB case', bbox: [3.4, 15.0, 9.3, 60.8] }, function (g) {
    var i, y, k, ri = SR - 0.05;
    g.polyline(X.srbOutline(0), { stroke: '#2c3340', lwWorld: 0.07, minLw: 1.5, join: 'round' });
    g.polyline(X.srbOutline(0.05).slice(0, 7), { stroke: C.srbW, lwWorld: 0.05, minLw: 0.8 }); g.polyline(X.srbOutline(0.05).slice(6), { stroke: C.srbW, lwWorld: 0.05, minLw: 0.8 });
    // motor domes in section
    var pts = []; for (k = 0; k <= 12; k++) { var a = PI * k / 12; pts.push([SX + ri * cos(a), 51.4 + 1.1 * sin(a)]); } g.polyline(pts, { stroke: '#2c3340', lwWorld: 0.06, minLw: 1.1 });
    g.polyline([[SX - ri, 19.2], [SX - 1.15, 18.35]], { stroke: '#2c3340', lwWorld: 0.06, minLw: 1.1 }); g.polyline([[SX + ri, 19.2], [SX + 1.15, 18.35]], { stroke: '#2c3340', lwWorld: 0.06, minLw: 1.1 });
    for (k = -1; k <= 1; k += 2) {
      // field joints: tang and clevis, pins, O-rings, heater and cork band
      for (i = 0; i < 3; i++) { y = X.SRBJ[i]; g.rect(SX + k * SR - 0.09, y - 0.16, 0.18, 0.32, { fill: '#2c3340' });
        if (g.px > 55) { g.rect(SX + k * SR - 0.03, y - 0.1, 0.06, 0.22, { fill: '#8d949b' }); g.dots([SX + k * SR - k * 0.05, y - 0.05, SX + k * SR - k * 0.05, y + 0.0, SX + k * SR - k * 0.05, y + 0.08], 0.014, { fill: '#e8731a' }); g.circle(SX + k * SR, y + 0.03, 0.02, { fill: '#d7dbe0' }); g.rect(SX + k * (SR + 0.09) - 0.03, y - 0.2, 0.06, 0.4, { fill: '#b08a5a' }); } }
      // stiffener rings and ET attach ring on the aft segment
      [18.6, 20.0, 21.4].forEach(function (y) { g.rect(SX + k * (SR + 0.09) - 0.09, y - 0.05, 0.18, 0.1, { fill: '#2c3340' }); });
      g.rect(SX + k * (SR + 0.12) - 0.12, 25.76, 0.24, 0.2, { fill: '#2c3340' });
      // hold-down posts under the skirt (cut), frangible-nut blast containers
      g.rect(SX + k * 2.06 - 0.4, 14.33, 0.8, 0.87, { cut: 'steel' }); if (g.px > 20) { g.rect(SX + k * 2.06 - 0.045, 14.5, 0.09, 0.71, { fill: '#c9ced6' }); g.rect(SX + k * 2.06 - 0.15, 15.2, 0.3, 0.4, { fill: '#59606c', stroke: INK, lw: 'hair' }); g.line(SX + k * 2.06, 15.6, SX + k * 2.3, 15.9, { stroke: C.red, lw: 'fine' }); }
    }
    // thrust post into the tank's beam; aft struts to the tank
    g.rect(4.2, 52.85, 0.32, 0.3, { fill: '#59606c', stroke: INK, lw: 'fine' });
    K.bar(g, [[4.2, 26.6], [4.5, 25.86]], 0.1, '#8d949b'); K.bar(g, [[4.2, 25.0], [4.5, 25.86]], 0.1, '#8d949b');
    // systems tunnel up the outboard side, aft separation motors
    g.rect(8.22, 17.6, 0.1, 37, { fill: '#d7dbe0', stroke: INK, lw: 'hair' }); g.poly([9.0, 16.0, 9.25, 16.1, 9.05, 16.85, 8.85, 16.75], { fill: '#8d949b', stroke: INK, lw: 'hair' });
  });
  /* water bags under the SRB nozzle (inside the MLP hole) */
  S.back({ z: -8, name: 'SRB water bags', minPx: 6 }, function (g) {
    if (S.state.veh && !g.measuring) return; var x; for (x = 3.5; x < 9.2; x += 0.95) g.path(function (c) { c.moveTo(x, 14.2); c.quadraticCurveTo(x + 0.45, 13.5, x + 0.9, 14.2); c.closePath(); }, { fill: '#cfe3ee', stroke: INK, lw: 'hair' });
  });
});
