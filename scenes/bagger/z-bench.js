/* BAGGER part: everything around the machine.
   Z29 cable reel car + trailing cable, Z30 kiosk, Z31 service area and vehicles, Z33 bench 1, Z34 rim, Z35 well flows,
   Z36 lower benches, coal excavator, spreader, horizon dynamics. Defines G.veh (bespoke vehicles) and vehicle frames. */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, K = XS.kit, INK = C.ink, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, TAU = XS.TAU;

  /* ---------------- vehicles: drawn facing right at (0,0) = ground under the centre ---------------- */
  function wheels(g, xs, r, roll) { xs.forEach(function (x) { g.circle(x, r, r, { fill: '#2b2d33', stroke: INK, lw: 'fine' }); g.circle(x, r, r * 0.45, { fill: '#9a9c98', stroke: INK, lw: 'hair' }); if (g.px > 14) g.line(x, r, x + r * 0.4 * cos(-roll / r), r + r * 0.4 * sin(-roll / r), { stroke: INK, lw: 'hair' }); }); }
  function tracks(g, x0, x1, h, roll) { var c = g.ctx; g.rrect(x0, 0, x1 - x0, h, h / 2, { fill: '#55585c', stroke: INK, lw: 'fine' }); if (g.px > 8) { c.beginPath(); c.moveTo(x0 + h / 2, 0.04); c.lineTo(x1 - h / 2, 0.04); c.arc(x1 - h / 2, h / 2, h / 2 - 0.04, -PI / 2, PI / 2); c.lineTo(x0 + h / 2, h - 0.04); c.arc(x0 + h / 2, h / 2, h / 2 - 0.04, PI / 2, PI * 1.5); c.setLineDash([0.05, 0.2]); c.lineDashOffset = -(roll || 0); c.lineWidth = 0.1; c.strokeStyle = '#1c2026'; c.stroke(); c.setLineDash([]); var x; for (x = x0 + h * 0.6; x < x1 - h * 0.4; x += h * 0.75) g.circle(x, h * 0.36, h * 0.2, { fill: '#8a8c8a', stroke: INK, lw: 'hair' }); } }
  function beacon(g, x, y, on) { var f = on && (g.t * 1.7 % 1) < 0.5; g.rect(x - 0.1, y, 0.2, 0.18, { fill: f ? '#ffb020' : '#b8862a', stroke: INK, lw: 'hair' }); if (f && g.px > 4) g.circle(x, y + 0.1, 0.5, { fill: '#ffb020', alpha: 0.3 }); }
  function head(g, x, y) { if (S.state.night > 0.5) { g.poly([x, y, x + 7, y - 0.9, x + 7, y + 0.4], { fill: C.lamp, alpha: 0.28 }); g.circle(x, y, 0.1, { fill: C.lamp }); } }
  G.veh = function (g, kind, x, y, f, o) {
    o = o || {}; var roll = o.roll || 0, px = g.px, i, WIN = S.state.lights > 0.5 ? '#ffe2a0' : '#a9d3e0';   // cab windows lit on the night shift
    g.push().translate(x, y); if (f < 0) g.scale(-1, 1);
    if (px < 2.5) { var L = { bus: 11, lorry: 9, crane: 11, pickup: 5, dozer: 4.5, grader: 9, bowser: 8, carrier: 5, tractor: 4, lift: 2.6, lube: 8 }[kind] || 5; g.rect(-L / 2, 0.2, L, 1.6, { fill: o.color || '#e8e6dc', stroke: INK, lw: 'hair' }); g.pop(); return; }
    switch (kind) {
      case 'pickup':
        g.poly([-2.6, 0.45, -2.6, 1.15, 0.2, 1.15, 0.45, 1.75, 1.5, 1.75, 1.9, 1.15, 2.6, 1.0, 2.6, 0.45], { fill: o.color || '#f1f0ea', stroke: INK, lw: 'obj' }); g.poly([0.55, 1.2, 0.7, 1.65, 1.42, 1.65, 1.7, 1.2], { fill: WIN, stroke: INK, lw: 'hair' });
        g.rect(-2.6, 0.72, 5.2, 0.12, { fill: C.hivis }); wheels(g, [-1.6, 1.7], 0.38, roll); beacon(g, 0.95, 1.75, o.beacon); g.line(-2.4, 1.15, -2.5, 4.2, { stroke: INK, lw: 'hair' }); g.poly([-2.5, 4.2, -1.9, 4.05, -2.48, 3.85], { fill: C.hivis }); head(g, 2.6, 0.8); break;
      case 'bus':
        g.rrect(-5.5, 0.45, 11, 2.6, 0.3, { fill: o.color || '#efe6c8', stroke: INK, lw: 'obj' }); g.rect(-5.5, 0.45, 11, 0.7, { fill: XS.col.shade(o.color || '#efe6c8', -0.18) }); for (i = 0; i < 7; i++) g.rect(-5.0 + i * 1.3, 1.6, 1.1, 0.95, { fill: WIN, stroke: INK, lw: 'hair' }); g.rect(4.3, 1.3, 0.95, 1.3, { fill: WIN, stroke: INK, lw: 'hair' });
        g.rect(3.2, 0.5, 0.9, 2.1, { fill: o.door ? '#2b2d33' : XS.col.shade(o.color || '#efe6c8', -0.08), stroke: INK, lw: 'hair' }); wheels(g, [-3.4, 3.0], 0.5, roll); beacon(g, 0, 3.05, o.beacon); head(g, 5.5, 0.9); break;
      case 'lorry': case 'bowser': case 'lube':
        g.rect(-4.5, 0.7, 9, 0.35, { fill: '#55585c', stroke: INK, lw: 'fine' }); g.poly([2.4, 1.05, 2.4, 2.9, 3.9, 2.9, 4.5, 2.0, 4.5, 1.05], { fill: o.color || (kind === 'lube' ? '#e8c21e' : kind === 'bowser' ? '#3f7fb5' : '#d9d6c8'), stroke: INK, lw: 'obj' }); g.poly([3.2, 2.0, 3.2, 2.7, 3.8, 2.7, 4.3, 2.0], { fill: WIN, stroke: INK, lw: 'hair' });
        if (kind === 'bowser') { g.rrect(-4.4, 1.05, 6.6, 1.9, 0.9, { fill: o.tank || '#c9ccc8', stroke: INK, lw: 'obj' }); g.shade(-4.4, 1.05, 6.6, 0.6, 0.12);
          if (px > 8) { [-2.7, -1.1, 0.5].forEach(function (bx) { g.line(bx, 1.15, bx, 2.85, { stroke: '#9fa3a0', lw: 'hair' }); }); g.rect(-1.5, 2.95, 0.8, 0.12, { fill: '#55585c', stroke: INK, lw: 'hair' }); g.rect(1.3, 1.05, 0.3, 1.0, { fill: '#55585c' }); }   // baffle seams, filler hatch, pump
          g.rect(-4.85, 0.45, 0.25, 0.35, { fill: '#3f6f9a', stroke: INK, lw: 'hair' }); g.rect(-4.75, 0.42, 0.06, 0.08, { fill: INK }); g.line(-4.4, 1.0, -4.75, 0.8, { stroke: '#3f6f9a', lw: 'fine' }); }   // rear spray bar
        else if (kind === 'lube') { g.rect(-4.4, 1.05, 6.6, 1.6, { fill: '#c9ccc8', stroke: INK, lw: 'obj' }); for (i = 0; i < 4; i++) g.rrect(-4.1 + i * 1.5, 1.2, 1.1, 1.2, 0.2, { fill: i % 2 ? '#e2a81c' : '#4f6a58', stroke: INK, lw: 'hair' }); g.circle(1.6, 2.2, 0.4, { fill: '#2b2d33', stroke: INK, lw: 'hair' }); }
        else { g.rect(-4.4, 1.05, 6.6, 0.16, { fill: '#8a6a4a', stroke: INK, lw: 'fine' }); if (o.load) { if (o.load !== 1) { K.pallet(g, -3.9, 1.21, 1.2); g.rect(-3.8, 1.36, 1.0, 0.5, { fill: '#c9c2b4', stroke: INK, lw: 'hair' }); } K.pallet(g, -2.3, 1.21, 1.2); g.rect(-2.2, 1.36, 1.0, 0.5, { fill: '#c9c2b4', stroke: INK, lw: 'hair' }); K.crate(g, -0.6, 1.21, 0.9, 0.6); } }
        wheels(g, [-3.2, -2.0, 3.2], 0.52, roll); beacon(g, 3.2, 2.9, o.beacon); head(g, 4.5, 1.3); break;
      case 'crane':
        g.rect(-5.5, 0.8, 11, 0.9, { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.poly([3.6, 1.7, 3.6, 2.9, 4.9, 2.9, 5.5, 2.1, 5.5, 1.7], { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.rect(4.2, 2.1, 0.9, 0.6, { fill: WIN, stroke: INK, lw: 'hair' });
        g.rect(-3.2, 1.7, 3.0, 1.6, { fill: '#d9b41a', stroke: INK, lw: 'obj' }); g.rect(-1.4, 2.2, 1.0, 0.9, { fill: WIN, stroke: INK, lw: 'hair' });
        var ba = o.boom == null ? 0.2 : o.boom, bl = o.len || 18, bx = -2.6 + bl * cos(ba), by = 3.0 + bl * sin(ba); if (!o.noBoom) G.beam(g, [[-2.6, 3.0], [bx, by]], 0.6, '#e8c21e'); if (!o.noBoom) g.line(bx, by, bx, by - (o.drop == null ? 2 : o.drop), { stroke: INK, lw: 'fine' }); if (!o.noBoom) g.rect(bx - 0.15, by - (o.drop == null ? 2 : o.drop) - 0.3, 0.3, 0.3, { fill: '#2b2d33' });
        wheels(g, [-3.9, -2.5, 1.9, 3.3], 0.55, roll);
        // outriggers set: beam boxes, jack cylinders and timber pads (the wheels just clear of the ground load)
        [-5.05, 4.75].forEach(function (jx) { g.rect(jx - 0.35, 0.95, 0.7, 0.45, { fill: '#c9ccc8', stroke: INK, lw: 'fine' }); g.rect(jx - 0.12, 0.12, 0.24, 0.85, { fill: '#55585c', stroke: INK, lw: 'hair' }); if (px > 6) g.rect(jx - 0.05, 0.3, 0.1, 0.55, { fill: '#c9ccc8' }); g.rect(jx - 0.45, 0, 0.9, 0.12, { fill: '#8a6a4a', stroke: INK, lw: 'hair' }); });
        if (px > 6) { g.rect(-2.9, 3.3, 2.4, 0.18, { fill: '#55585c' }); g.rect(-4.9, 1.7, 1.6, 1.0, { fill: '#8d9390', stroke: INK, lw: 'fine' }); for (i = 0; i < 4; i++) g.line(-4.8 + i * 0.4, 1.8, -4.8 + i * 0.4, 2.6, { stroke: INK, lw: 'hair' }); g.rect(-5.5, 1.1, 11, 0.12, { fill: C.hivis }); }
        break;
      case 'dozer':
        tracks(g, -1.9, 1.5, 0.9, roll); g.rect(-1.7, 0.9, 2.9, 0.75, { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.rect(-1.4, 1.65, 1.5, 1.2, { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.rect(-1.2, 1.85, 1.1, 0.75, { fill: WIN, stroke: INK, lw: 'hair' });
        g.poly([2.1, 0.05, 2.45, 0.05, 2.6, 1.2, 2.25, 1.35], { fill: '#8f8d80', stroke: INK, lw: 'obj' }); g.line(1.3, 0.75, 2.2, 0.6, { stroke: INK, lw: 'obj' }); beacon(g, -0.6, 2.85, true); head(g, 1.3, 1.5); break;
      case 'grader':
        g.poly([-4.5, 1.1, -4.5, 2.0, -1.0, 2.0, 4.3, 1.5, 4.3, 1.2, -1.0, 1.1], { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.rect(-2.6, 2.0, 1.8, 1.3, { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.rect(-2.4, 2.3, 1.4, 0.8, { fill: WIN, stroke: INK, lw: 'hair' }); g.poly([0.3, 0.1, 2.0, 0.1, 2.0, 0.7, 0.3, 0.7], { fill: '#8f8d80', stroke: INK, lw: 'fine' }); g.line(1.1, 0.7, 1.1, 1.4, { stroke: INK, lw: 'obj' });
        wheels(g, [-3.8, -2.5, 3.9], 0.6, roll); beacon(g, -1.7, 3.3, true); break;
      case 'carrier':
        tracks(g, -2.4, 2.4, 0.8, roll); g.rect(-2.5, 0.8, 5, 0.3, { fill: '#e2792b', stroke: INK, lw: 'obj' }); g.rect(1.5, 1.1, 0.9, 1.1, { fill: '#e2792b', stroke: INK, lw: 'fine' });
        if (o.load !== false) { K.pallet(g, -2.2, 1.1, 1.2); g.rect(-2.1, 1.25, 1.0, 0.45, { fill: '#c9c2b4', stroke: INK, lw: 'hair' }); K.pallet(g, -0.8, 1.1, 1.2); g.rect(-0.7, 1.25, 1.0, 0.45, { fill: '#c9c2b4', stroke: INK, lw: 'hair' }); if (px > 12) for (i = 0; i < 5; i++) { g.poly([-2.05 + i * 0.2, 1.7, -1.9 + i * 0.2, 1.7, -1.97 + i * 0.2, 1.9], { fill: '#f1f1ea', stroke: INK, lw: 'hair' }); } } break;
      case 'lift':   // scissor work platform, o.up = platform height
        var up = o.up == null ? 0.4 : o.up; g.rect(-1.3, 0.25, 2.6, 0.35, { fill: '#3f6f9a', stroke: INK, lw: 'fine' }); wheels(g, [-0.9, 0.9], 0.25, roll);
        g.line(-1.1, 0.6, 1.1, 0.6 + up, { stroke: INK, lw: 'obj' }); g.line(1.1, 0.6, -1.1, 0.6 + up, { stroke: INK, lw: 'obj' }); g.rect(-1.3, 0.6 + up, 2.6, 0.12, { fill: '#3f6f9a', stroke: INK, lw: 'fine' }); G.rail(g, -1.3, 0.72 + up, 1.3, 0.72 + up, 1.0); break;
      case 'tractor':
        g.poly([-1.6, 0.9, -1.6, 2.6, -0.2, 2.6, 0.1, 1.7, 1.9, 1.5, 1.9, 0.8], { fill: '#4f8a4a', stroke: INK, lw: 'obj' }); g.rect(-1.4, 1.8, 1.1, 0.7, { fill: WIN, stroke: INK, lw: 'hair' }); wheels(g, [-0.9], 0.85, roll); wheels(g, [1.4], 0.5, roll); g.rect(-3.6, 0.3, 2.0, 0.25, { fill: '#8a4a3a', stroke: INK, lw: 'fine' }); break;
    }
    g.pop();
  };

  /* ============================ Z29: cable reel car and trailing cable ============================ */
  S.mid({ z: 30, name: 'reel car', bbox: [0, 0, 64, 9.5] }, function (g, t) {
    var R = G.REEL, st = S.state, a = st.A / R.r, px = g.px, i, c = g.ctx;
    // catenary from the machine's termination box to the spooling guide arm
    var p0 = [18 - st.A, 6.0], p1 = [50, 4.2], pts = K.catenary(p0, p1, 2.2 + st.A * 0.05, 14);
    g.polyline(pts, { stroke: '#22252b', lw: max(1.4, 0.16 * px) }); g.polyline(pts, { stroke: C.cable, lw: max(0.8, 0.09 * px), dash: [5, 5] });
    tracks(g, 47, 53, 1.6, 0); tracks(g, 55, 61, 1.6, 0); g.rect(46.5, 1.6, 15, 0.4, { fill: C.steel, stroke: INK, lw: 'obj' });
    g.poly([50.5, 2, 53.2, 5.4, 54.8, 5.4, 57.5, 2], { fill: C.steelS, stroke: INK, lw: 'obj' });
    // drum with cable layers, spokes, slip-ring housing, drive motor + chain
    // the fixed end leaves the slip rings on the far end of the axle (behind the drum) and drops to the ground
    g.polyline([[R.x, R.y - 0.4], [R.x + 2.6, R.y - 2.9], [58.4, 2.0], [59.5, 1.0], [62, 0.15]], { stroke: C.cable, lw: max(1, 0.14 * px) });
    g.circle(R.x, R.y, R.r, { fill: '#3a3d42', stroke: INK, lw: 'obj' }); g.circle(R.x, R.y, R.r - 0.25, { fill: C.cable, stroke: INK, lw: 'fine' });
    if (px > 4) { c.beginPath(); for (i = 1; i < 7; i++) { c.moveTo(R.x + R.r - 0.25 - i * 0.16, R.y); c.arc(R.x, R.y, R.r - 0.25 - i * 0.16, 0, 6.3); } g.paint({ stroke: '#22252b', lw: 'hair' }); }
    g.circle(R.x, R.y, 2.0, { fill: C.steelS, stroke: INK, lw: 'fine' }); for (i = 0; i < 6; i++) g.line(R.x + 0.5 * cos(a + i * TAU / 6), R.y + 0.5 * sin(a + i * TAU / 6), R.x + 2.0 * cos(a + i * TAU / 6), R.y + 2.0 * sin(a + i * TAU / 6), { stroke: INK, lw: 'obj' });
    g.circle(R.x, R.y, 0.6, { fill: '#b87333', stroke: INK, lw: 'fine' });
    K.motor(g, 58.3, 2.0, 1.6, 0.9, { color: C.motor }); if (px > 5) { g.rect(57.0, 2.0, 1.3, 1.3, { fill: C.gear, stroke: INK, lw: 'fine' }); K.gear(g, 57.0, 3.05, 0.42, 12, -a * 7.7, { color: '#c9c2b4' }); }   // drive gearbox, its pinion meshing the drum's flange gear
    G.beam(g, [[51.5, 2], [50, 4.2]], 0.25, C.yel); g.circle(50, 4.2, 0.3, { fill: C.gear, stroke: INK, lw: 'fine' }); var ca = Math.atan2(4.2 - R.y, 50 - R.x) - Math.acos((R.r - 0.3) / Math.hypot(50 - R.x, 4.2 - R.y)); g.line(50 + 0.3 * cos(ca), 4.2 + 0.3 * sin(ca), R.x + R.r * cos(ca), R.y + R.r * sin(ca), { stroke: '#22252b', lw: max(1.4, 0.16 * px) }); g.line(50 + 0.3 * cos(ca), 4.2 + 0.3 * sin(ca), R.x + R.r * cos(ca), R.y + R.r * sin(ca), { stroke: C.cable, lw: max(1, 0.1 * px) });   // spools on at the tangent
    G.rail(g, 46.5, 2, 50, 2, 1.0); G.rail(g, 58, 2, 61.5, 2, 1.0);
    // cable off the drum bottom to the ground
    if (px > 5) g.rect(R.x + 0.4, R.y - 0.45, 0.9, 0.9, { fill: '#8d9390', stroke: INK, lw: 'fine' });   // slip-ring housing on the hub: the fixed end of the cable leaves here
  });
  S.back({ z: -20, name: 'trailing cable + kiosk' }, function (g) {
    var pts = [[62, 0.15]], i, px = g.px; for (i = 1; i <= 22; i++) pts.push([62 + i * 3, 0.15 + 0.1 * sin(i * 1.3)]); pts.push([128.5, 0.15]);
    g.polyline(pts, { stroke: '#22252b', lw: max(1.3, 0.16 * px) }); g.polyline(pts, { stroke: C.cable, lw: max(0.8, 0.1 * px), dash: [5, 5] });
    g.rect(128.5, 0, 22, 0.3, { fill: '#6b6f73', stroke: INK, lw: 'hair' });   // culvert pipe under the conveyor (seen through)
    g.polyline([[150.5, 0.15], [158, 0.2], [166, 0.6]], { stroke: C.cable, lw: max(1, 0.14 * px) });
    // warning tripods with red flags every 15 m
    for (i = 0; i < 5; i++) { var x = 68 + i * 15; g.line(x - 0.3, 0, x, 1.1, { stroke: INK, lw: 'fine' }); g.line(x + 0.3, 0, x, 1.1, { stroke: INK, lw: 'fine' }); g.poly([x, 1.1, x, 1.5, x + 0.45, 1.3], { fill: C.red, stroke: INK, lw: 'hair' }); }
    // Z30 kiosk: skid container on sledge runners
    g.poly([165.5, 0, 166.2, 0.35, 175.8, 0.35, 176.5, 0], { fill: '#55585c', stroke: INK, lw: 'fine' }); g.rect(166, 0.35, 10, 3.0, { fill: '#9fb0a6', stroke: INK, lw: 'obj' }); g.shade(173.5, 0.35, 2.5, 3.0, 0.1); g.rect(165.8, 3.35, 10.4, 0.25, { fill: C.plinth, stroke: INK, lw: 'fine' });
    if (px > 5) { [167, 169.2, 171.4, 173.6].forEach(function (x, k) { g.rect(x, 0.6, 1.8, 2.4, { stroke: INK, lw: 'hair', fill: k === 3 ? '#8fa096' : '#a9b8ae' }); g.circle(x + 1.5, 1.8, 0.06, { fill: INK }); }); g.poly([167.6, 1.8, 168.2, 1.8, 167.9, 2.4], { fill: '#e6c319', stroke: INK, lw: 'hair' }); g.rect(166, 0.5, 0.5, 0.5, { fill: '#2b2d33', stroke: INK, lw: 'hair' }); }
    g.line(176.2, 3.6, 176.2, 6.2, { stroke: INK, lw: 'fine' }); g.line(177.2, 0, 177.2, 0.8, { stroke: '#b87333', lw: 'fine' });
    g.polyline([[176, 0.6], [182, 0.15], [200, 0.15]], { stroke: '#22252b', lw: max(1, 0.12 * px) });
  });

  /* ============================ Z31: service area ============================ */
  S.back({ z: -22, name: 'service area' }, function (g) {
    var px = g.px, i;
    g.rect(200, -0.25, 12, 0.25, { fill: '#9a927e' }); if (px > 3) { g.line(200, 0, 212, 0, { stroke: '#7d7666', lw: 'obj' }); var q = G.oblique(206, 0, 420); g.poly([200, 0, 212, 0, q[0] + 3, q[1], q[0] - 3, q[1]], { fill: '#b9b29c', alpha: 0.55 }); }
    // bus stop sign, visitor pen with red-white tape and info board
    g.line(216, 0, 216, 2.6, { stroke: INK, lw: 'fine' }); g.circle(216, 2.8, 0.35, { fill: '#e8c21e', stroke: INK, lw: 'fine' }); if (px > 20) g.text('H', 216, 2.8, { size: 0.4, fill: '#2f6f3a', align: 'center', baseline: 'middle', weight: 700, minPx: 5 });
    for (i = 0; i <= 8; i++) { var x = 226 + i * 3; g.rect(x - 0.04, 0, 0.08, 1.1, { fill: '#f4f2ea', stroke: INK, lw: 'hair' }); }
    g.line(226, 1.0, 250, 1.0, { stroke: C.red, lw: max(1, 0.08 * px), dash: [4, 4] }); g.line(226, 1.0, 250, 1.0, { stroke: '#f4f2ea', lw: max(1, 0.08 * px), dash: [4, 4], dashOffset: 4 });
    g.rect(238.4, 0, 0.1, 2.2, { fill: INK }); g.rect(240.5, 0, 0.1, 2.2, { fill: INK }); g.rect(238.2, 1.0, 2.6, 1.5, { fill: '#f4f2ea', stroke: INK, lw: 'fine' }); if (px > 12) { g.rect(238.4, 1.9, 1.0, 0.45, { fill: C.sand, stroke: INK, lw: 'hair' }); g.line(239.6, 2.3, 240.6, 2.3, { stroke: INK, lw: 'hair' }); g.line(239.6, 2.1, 240.6, 2.1, { stroke: INK, lw: 'hair' }); g.line(238.4, 1.6, 240.6, 1.6, { stroke: INK, lw: 'hair' }); g.line(238.4, 1.35, 240.2, 1.35, { stroke: INK, lw: 'hair' }); }
    // parked: lube truck, visitor bus, tooth lorry, mobile crane, pickups, portable toilet, light tower
    G.veh(g, 'lube', 190, 0, 1); G.veh(g, 'lorry', 271, 0, -1, { load: 1 }); G.veh(g, 'crane', 284, 0, -1, { noBoom: true });
    G.veh(g, 'pickup', 180.5, 0, -1); G.veh(g, 'pickup', 296, 0, 1); G.veh(g, 'pickup', 302.5, 0, -1);
    g.rect(305.6, 0, 1.2, 2.3, { fill: '#3f8fb5', stroke: INK, lw: 'obj' }); g.poly([305.5, 2.3, 306.2, 2.6, 306.9, 2.3], { fill: '#f4f2ea', stroke: INK, lw: 'fine' });
    g.rect(196.2, 0, 1.6, 0.9, { fill: '#e8c21e', stroke: INK, lw: 'fine' }); g.line(197, 0.9, 197, 8, { stroke: INK, lw: 'obj' }); g.rect(196.2, 8, 1.6, 0.4, { fill: '#d6d4c6', stroke: INK, lw: 'fine' });
    // well W3: valve chamber, blue pipeline along the bench, pipe rack and crane truck for the pump swap
    K.pipe(g, [[311.2, 1.0], [313, 1.0], [313, 0.3], [329, 0.3]], 0.3, { color: '#3f7fb5' }); G.veh(g, 'crane', 319, 0, -1, { noBoom: true });
    g.rect(323.5, 0, 0.12, 1.0, { fill: INK }); g.rect(327, 0, 0.12, 1.0, { fill: INK }); for (i = 0; i < 4; i++) g.rect(323.2, 0.5 + i * 0.16, 4.2, 0.13, { fill: '#8f9399', stroke: INK, lw: 'hair' });
  });
  /* water bowser spraying the road strip and service area */
  G.bowserX = function (t) { return 262 + 58 * (XS.pingpong(t, 150) * 2 - 1) * 0 + XS.pingpong(t + 30, 170) * 0; };
  S.mid({ z: 28, name: 'bowser', bbox: [86, 0, 166, 5] }, function (g, t) {
    var u = XS.pingpong(t, 120), x = 94 + u * 62, dir = ((t % 120) < 60) ? 1 : -1; G.veh(g, 'bowser', x, 0, dir, { roll: x, beacon: true });
    if (g.px > 3) g.rect(94, -0.12, x - 94 - 4 * dir, 0.1, { fill: '#8a7a56', alpha: 0.6 });
  });
  S.emitter({ kind: 'spray', at: function (t) { var u = XS.pingpong(t, 120), dir = ((t % 120) < 60) ? 1 : -1; return [94 + u * 62 - 4.75 * dir, 0.55]; }, rate: 30, life: 0.4, vel: [0, -1], spread: 2.2, size: 0.05, grow: 0, bbox: [86, 0, 166, 3], minPx: 7 });

  /* ---- crew bus of action A3 (frame + drawing) ---- */
  G.busPos = function () {
    var tt = S.actionRunning('shift') ? S.actionTime('shift') : -1; if (tt < 0) return null;
    if (tt < 10) { var z = 200 * (1 - XS.ease(tt / 10, 'out')); return G.oblique(200, 0, z).concat([1 - z / 500, -1]); }
    if (tt < 22) return [200 - 120 * XS.ease((tt - 10) / 12, 'inOut'), 0, 1, -1];       // along the bench, under the bridge, to the stair foot
    if (tt < 168) return [80, 0, 1, -1];
    if (tt < 175) return [80 + 120 * XS.ease((tt - 168) / 7, 'inOut'), 0, 1, 1];
    var z2 = 160 * XS.ease(Math.min(1, (tt - 175) / 5), 'in'); return G.oblique(200, 0, z2).concat([1 - z2 / 500, 1]);
  };
  G.busFrame = S.frame(function () { var p = G.busPos(); return p ? [p[0], p[1], 0, 1] : [218, -50, 0, 1]; }, { bbox: [60, -1, 290, 40] });
  S.mid({ z: 29, name: 'crew bus', bbox: [60, -1, 290, 40] }, function (g) { var p = G.busPos(); if (!p) return; var tt = S.actionTime('shift'); G.veh(g, 'bus', p[0], p[1], p[3], { beacon: true, roll: p[0], door: tt > 22 && tt < 168 }); });

  /* ---- the visitors' coach (S6): arrives from the depth, parks at 257.5 for the tour, leaves with the group ---- */
  G.coachPos = function (t) { var q = G.tourQ ? G.tourQ(t) : 100; if (q < 12) { var z = 160 * (1 - XS.ease(q / 12, 'out')); return G.oblique(257.5, 0, z).concat([1 - z / 500]); } if (q < 560) return [257.5, 0, 1]; if (q < 575) { var z2 = 160 * XS.ease((q - 560) / 15, 'in'); return G.oblique(257.5, 0, z2).concat([1 - z2 / 500]); } return null; };
  S.mid({ z: 29, name: 'visitor coach', bbox: [240, -1, 320, 30] }, function (g, t) { var p = G.coachPos(t); if (!p) return; var q = G.tourQ(t); g.push().translate(p[0], p[1]).scale(p[2], p[2]); G.veh(g, 'bus', 0, 0, -1, { color: '#f4f4f0', roll: p[0], door: (q > 12 && q < 40) || (q > 526 && q < 556) }); g.pop(); });

  /* ---- dozer at the toe (S10), tracked carrier + scissor lift for the tooth change ---- */
  S.onUpdate(function (t, dt) {
    var st = S.state; if (st.doz == null) { st.doz = -40; st.dozd = 1; }
    var tgt = (st.mode === 'idle' && st.phi > 0.25 && st.cut > 0.5) ? -56.5 : (st.mode === 'idle' ? -40 : -30), d = tgt - st.doz, m = 1.3 * dt; if (Math.abs(d) > 0.05) st.dozd = d > 0 ? 1 : -1; st.doz += Math.abs(d) < m ? d : (d > 0 ? m : -m);
  });
  G.dozX = function () { var st = S.state; return (st.doz == null ? -40 : st.doz) - st.Af; };
  S.mid({ z: 28, name: 'dozer', bbox: [-75, 0, -20, 4] }, function (g) { var st = S.state, x = G.dozX(); G.veh(g, 'dozer', x, 0, -1, { roll: -x }); if (st.doz < -52 && g.px > 3) g.poly([x - 2.6, 0, x - 4.4, 0, x - 2.7, 1.0], { fill: '#cbb680', stroke: INK, lw: 'hair' }); });
  G.teethT = function () { return S.state.mode === 'teeth' && S.actionRunning('teeth') ? S.actionTime('teeth') : -1; };
  G.carrierX = function () { var tt = G.teethT(), Af = S.state.Af; return (tt < 0 ? -45 : XS.seq(tt, [[0, -45], [28, -45], [38, -40, 'inOut'], [82, -40], [90, -45, 'inOut']])) - Af; };
  G.liftX = function () { var tt = G.teethT(), Af = S.state.Af; return (tt < 0 ? -41 : XS.seq(tt, [[0, -41], [30, -41], [39, -44.3, 'inOut'], [82, -44.3], [91, -41, 'inOut']])) - Af; };
  G.liftUp = function () { var tt = G.teethT(); return tt < 0 ? 0.4 : XS.seq(tt, [[0, 0.4], [39, 0.4], [42, 1.9], [82, 1.9], [85, 0.4]]); };
  S.mid({ z: 28, name: 'carrier+lift', bbox: [-80, 0, -25, 5] }, function (g) {
    var x = G.carrierX(); G.veh(g, 'carrier', x, 0, -1, { roll: -x }); var lx = G.liftX(); G.veh(g, 'lift', lx, 0, 1, { up: G.liftUp(), roll: lx });
    // painted stand-back line and tool crate during the stop
    var tt = G.teethT(); if (tt > 36 && tt < 84) { var Af = S.state.Af; g.line(-37 - Af, 0.03, -35 - Af, 0.03, { stroke: C.yel, lw: 'obj' }); K.toolbox(g, -42.6 - Af, 0); }
  });

  /* ============================ Z33: bench 1 ============================ */
  function endOn(g, x, y, col) {
    g.rect(x - 3.75, y, 7.5, 0.25, { fill: '#6b6f73', stroke: INK, lw: 'hair' }); g.poly([x - 2.3, y + 0.25, x - 1.8, y + 1.35, x + 1.8, y + 1.35, x + 2.3, y + 0.25], { stroke: INK, lw: 'fine', fill: '#8f9399' });
    g.poly([x - 1.4, y + 1.9, x - 0.85, y + 1.5, x + 0.85, y + 1.5, x + 1.4, y + 1.9, x + 0.7, y + 2.3, x - 0.7, y + 2.3], { fill: col || C.soil, stroke: INK, lw: 'fine' }); g.poly([x - 1.4, y + 1.9, x - 0.85, y + 1.5, x + 0.85, y + 1.5, x + 1.4, y + 1.9, x + 1.4, y + 1.78, x + 0.85, y + 1.4, x - 0.85, y + 1.4, x - 1.4, y + 1.78], { fill: C.belt });
    g.line(x + 3.3, y + 0.25, x + 3.3, y + 6.2, { stroke: INK, lw: 'fine' }); g.rect(x + 2.7, y + 6.1, 0.7, 0.2, { fill: S.state.lights > 0.9 ? C.sodium : '#d6d4c6', stroke: INK, lw: 'hair' });
  }
  G.endOn = endOn;
  S.back({ z: -20, name: 'bench 1' }, function (g) {
    endOn(g, -290, 44);
    // fuel stop: the grader pulled up behind the bowser, fuel hose from the bowser's pump to the grader's tank
    G.veh(g, 'bowser', -238, 44, 1); G.veh(g, 'grader', -221.5, 44, 1); g.polyline([[-236.6, 45.1], [-233.2, 44.25], [-229.6, 44.9], [-226.2, 45.6]], { stroke: '#22252b', lw: 'fine' }); if (g.px > 6) g.rect(-226.4, 45.45, 0.35, 0.3, { fill: '#55585c', stroke: INK, lw: 'hair' });
    // track-shifting crawler (pipe-layer type with a roller head)
    g.push().translate(-312, 44); tracks(g, -2.6, 2.6, 1.0, 0); g.rect(-2.3, 1.0, 4.4, 1.0, { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.rect(-1.6, 2.0, 1.6, 1.3, { fill: '#e8c21e', stroke: INK, lw: 'obj' }); g.rect(-1.4, 2.3, 1.2, 0.8, { fill: '#a9d3e0', stroke: INK, lw: 'hair' }); G.beam(g, [[1.6, 1.8], [4.6, 4.2]], 0.3, '#e8c21e'); g.line(4.6, 4.2, 4.6, 1.0, { stroke: INK, lw: 'fine' }); g.circle(4.6, 0.8, 0.3, { fill: C.gear, stroke: INK, lw: 'fine' }); g.pop();
    // survey gear, drone case, fenced old face stub for the geologist
    // total station on its tripod: splayed legs with shoes, tribrach and levelling screws, instrument with telescope and display
    (function (x, y) { g.line(x - 0.55, y, x - 0.06, y + 1.28, { stroke: '#c9a24a', lw: 'obj' }); g.line(x + 0.55, y, x + 0.06, y + 1.28, { stroke: '#c9a24a', lw: 'obj' }); g.line(x + 0.12, y, x, y + 1.28, { stroke: '#b08a3a', lw: 'obj' });
      g.rect(x - 0.22, y + 1.28, 0.44, 0.06, { fill: '#55585c', stroke: INK, lw: 'hair' }); g.rect(x - 0.13, y + 1.34, 0.26, 0.07, { fill: '#2b2d33' });
      g.rrect(x - 0.14, y + 1.41, 0.28, 0.3, 0.04, { fill: '#e8c21e', stroke: INK, lw: 'hair' }); g.rect(x - 0.09, y + 1.47, 0.11, 0.08, { fill: '#a9d3e0', stroke: INK, lw: 'hair' });
      g.push().translate(x, y + 1.62).rotate(0.03); g.rrect(-0.06, -0.06, 0.24, 0.12, 0.03, { fill: '#3a3d42', stroke: INK, lw: 'hair' }); g.circle(0.18, 0, 0.05, { fill: '#a9d3e0', stroke: INK, lw: 'hair' }); g.pop();
      g.line(x - 0.18, y + 1.75, x + 0.06, y + 1.75, { stroke: INK, lw: 'hair' }); })(-130, 44);
    g.rect(-134, 44, 0.8, 0.3, { fill: '#55585c', stroke: INK, lw: 'hair' });
    // the prism mast on the berm crest that she is sighting, and a line of survey stakes with flagging tape
    g.line(-117.5, 44, -117.5, 46.2, { stroke: '#e8e6dc', lw: 'obj' }); if (g.px > 5) { for (var j = 0; j < 4; j++) g.rect(-117.56, 44.1 + j * 0.5, 0.12, 0.25, { fill: C.red }); } g.circle(-117.5, 46.3, 0.11, { fill: '#c9d7e0', stroke: INK, lw: 'hair' }); g.line(-117.9, 44, -117.5, 45.0, { stroke: INK, lw: 'hair' }); g.line(-117.1, 44, -117.5, 45.0, { stroke: INK, lw: 'hair' });
    if (g.px > 3) for (j = 0; j < 9; j++) { var sx = -200 + j * 8; g.line(sx, 44, sx, 44.55, { stroke: '#c9a24a', lw: 'fine' }); g.poly([sx, 44.55, sx + 0.25, 44.48, sx, 44.4], { fill: j % 2 ? C.hivis : '#3f7fb5' }); }
    // tyre tracks of the grader and pickups along the berm
    if (g.px > 4) { var c = g.ctx; c.beginPath(); for (j = 0; j < 3; j++) { c.moveTo(-330, 44.03 + j * 0.02); c.lineTo(-112, 44.03 + j * 0.02); } c.setLineDash([0.5, 0.35]); g.paint({ stroke: '#9e8a5a', lw: 'hair' }); c.setLineDash([]); }
    G.veh(g, 'pickup', -150, 44, -1, { color: '#f1f0ea' });
    // old face stub, fenced for the geologist: the strata of the old face left standing, loess over gravel over clay
    g.push(); g.clip(function (c) { c.moveTo(-346, 44); c.lineTo(-344.5, 47.2); c.lineTo(-338, 47.6); c.lineTo(-335, 44); c.closePath(); });
    g.rect(-347, 44, 13, 1.2, { fill: C.clay }); g.rect(-347, 45.2, 13, 1.4, { fill: C.gravel }); g.rect(-347, 46.6, 13, 1.1, { fill: C.loess });
    G.hatch(g, 'dash', -347, 44, -334, 45.2, '#55615e', 61); G.hatch(g, 'pebble', -347, 45.2, -334, 46.6, '#7d6540', 62); G.hatch(g, 'tick', -347, 46.6, -334, 47.7, '#a88a4e', 63);
    g.pop(); g.polyline([[-346, 44], [-344.5, 47.2], [-338, 47.6], [-335, 44]], { stroke: INK, lw: 'obj' });
    if (g.px > 4) { for (var i = 0; i < 5; i++) g.rect(-347 + i * 3.2, 44, 0.08, 1.1, { fill: INK }); g.line(-347, 45, -334, 45, { stroke: C.red, lw: 'hair' });
      // her sample tray: labelled bags in a crate, clipboard
      K.crate(g, -339.4, 44, 0.7, 0.32); for (i = 0; i < 4; i++) g.rect(-339.3 + i * 0.16, 44.32, 0.12, 0.16, { fill: '#e8e4d8', stroke: INK, lw: 'hair' }); }
    // dewatering main along the berm, ending in a blind flange and a gate valve with its handwheel
    K.pipe(g, [[-248.9, 45], [-246, 45], [-246, 44.3], [-125.4, 44.3]], 0.3, { color: '#3f7fb5' });
    g.rect(-125.4, 44.08, 0.18, 0.44, { fill: '#2f5f8f', stroke: INK, lw: 'hair' }); g.rect(-125.2, 44.15, 0.3, 0.3, { fill: '#3f7fb5', stroke: INK, lw: 'hair' }); g.rect(-124.9, 44.08, 0.14, 0.44, { fill: '#2f5f8f', stroke: INK, lw: 'hair' });
    if (g.px > 8) { g.line(-125.05, 44.45, -125.05, 44.8, { stroke: INK, lw: 'fine' }); g.ellipse(-125.05, 44.82, 0.2, 0.04, { stroke: C.red, lw: 'fine' }); }
  });

  /* ============================ Z34: the rim ============================ */
  S.back({ z: -20, name: 'rim' }, function (g) {
    var px = g.px, i;
    // remnant oak wood, beet field rows, bund with saplings, fence, edge road, viewpoint deck with telescopes and info board
    for (i = 0; i < 6; i++) K.tree(g, -519 + i * 2.6, 92, 9 + XS.hash(i, 3) * 4, { seed: i + 2 });
    if (px > 3) for (i = 0; i < 40; i++) g.ellipse(-503.5 + i * 1.2, 92.5, 0.35, 0.22, { fill: C.beet });
    g.poly([-452, 92, -445, 98, -439, 98, -432, 92], { fill: '#9aa868', stroke: INK, lw: 'obj' }); var TT = ['round', 'conifer', 'poplar', 'round', 'round', 'conifer', 'poplar']; for (i = 0; i < 7; i++) { var bx = -450 + i * 2.7, by = 92 + min(6, min((bx + 452) * 6 / 7, (-432 - bx) * 6 / 7)); K.tree(g, bx, by - 0.1, 1.8 + XS.hash(i, 7) * 1.4, { type: TT[i], seed: 40 + i }); if (px > 6) { g.line(bx - 0.35, by, bx - 0.15, by + 0.6, { stroke: '#8a6a4a', lw: 'fine' }); } }   // young oak, hornbeam, larch and poplar whips with their stakes
    if (px > 6) [[-448.6, 95.0], [-436.2, 95.4]].forEach(function (q) { g.line(q[0], q[1], q[0], q[1] + 0.9, { stroke: '#6b4a2a', lw: 'fine' }); g.ellipse(q[0], q[1] - 0.02, 0.34, 0.14, { fill: '#3e2c1e' }); g.ellipse(q[0], q[1] + 0.02, 0.22, 0.14, { fill: '#6a4a30', stroke: INK, lw: 'hair' }); g.circle(q[0] + 0.05, q[1] + 0.95, 0.18, { fill: '#6f9a4f', stroke: INK, lw: 'hair' }); });   // saplings with root balls waiting to go in
    g.rect(-430, 92, 26, 0.15, { fill: '#9a927e' });
    K.railing(g, -404, 92, -390, 92, { h: 1.6, posts: 2, style: 'mesh', color: '#6b6f73' });
    [-421, -414.8, -408.5].forEach(function (x) { g.rect(x, 92, 0.25, 1.0, { fill: '#7d6a4f', stroke: INK, lw: 'hair' }); }); g.line(-421, 92.1, -414.8, 92.95, { stroke: '#7d6a4f', lw: 'fine' }); g.line(-414.55, 92.95, -408.5, 92.1, { stroke: '#7d6a4f', lw: 'fine' });
    for (i = 0; i < 4; i++) g.rect(-423.3 + i * 0.45, 92 + i * 0.25, 0.5, 0.06, { fill: '#9a7a52', stroke: INK, lw: 'hair' }); g.line(-423.4, 92, -421.5, 93.1, { stroke: '#7d6a4f', lw: 'fine' });   // steps up to the deck g.rect(-421.5, 93, 14.5, 0.25, { fill: '#9a7a52', stroke: INK, lw: 'fine' }); K.railing(g, -421.5, 93.25, -407, 93.25, { h: 1.1, posts: 1.8, color: '#7d6a4f' });
    [-412, -409.5].forEach(function (x) { g.rect(x - 0.06, 93.25, 0.12, 1.2, { fill: '#55585c' }); g.rrect(x - 0.35, 94.4, 0.7, 0.3, 0.1, { fill: '#3f6f9a', stroke: INK, lw: 'hair' }); });
    g.rect(-419.6, 93.25, 0.1, 1.8, { fill: INK }); g.rect(-420.4, 94.1, 1.7, 1.1, { fill: '#f4f2ea', stroke: INK, lw: 'hair' });
    if (px > 5) { // a bicycle leaning on its stand: wheels with hubs, diamond frame, saddle, bars, chainring and chain
      var bk = -425.6, r = 0.34, yh = 92.36; g.circle(bk, yh, r, { stroke: INK, lw: 'fine' }); g.circle(bk + 1.05, yh, r, { stroke: INK, lw: 'fine' }); g.circle(bk, yh, 0.04, { fill: INK }); g.circle(bk + 1.05, yh, 0.04, { fill: INK });
      var bb = [bk + 0.45, yh], st = [bk + 0.36, yh + 0.5], hd = [bk + 0.92, yh + 0.52];
      g.polyline([[bk, yh], bb, st, [bk, yh]], { stroke: C.red, lw: 'fine' }); g.polyline([bb, hd, [bk + 1.05, yh]], { stroke: C.red, lw: 'fine' }); g.line(st[0], st[1], hd[0] - 0.02, hd[1] - 0.04, { stroke: C.red, lw: 'fine' });
      g.line(st[0], st[1], st[0] - 0.04, st[1] + 0.12, { stroke: INK, lw: 'fine' }); g.rrect(st[0] - 0.16, st[1] + 0.12, 0.24, 0.05, 0.02, { fill: '#2b2d33' });
      g.line(hd[0], hd[1], hd[0] - 0.03, hd[1] + 0.16, { stroke: INK, lw: 'fine' }); g.line(hd[0] - 0.1, hd[1] + 0.17, hd[0] + 0.06, hd[1] + 0.15, { stroke: INK, lw: 'fine' });
      g.circle(bb[0], bb[1], 0.09, { stroke: INK, lw: 'hair' }); g.line(bb[0], bb[1] + 0.09, bk, yh + 0.03, { stroke: '#55585c', lw: 'hair' }); g.line(bb[0], bb[1] - 0.09, bk, yh - 0.03, { stroke: '#55585c', lw: 'hair' }); g.line(bb[0] + 0.05, bb[1], bb[0] + 0.1, 92.0, { stroke: INK, lw: 'hair' }); }
    K.pipe(g, [[-498.9, 93], [-471, 93]], 0.3, { color: '#3f7fb5' }); K.pipe(g, [[-468.9, 93], [-455, 93], [-455, 92.2]], 0.3, { color: '#3f7fb5' });
    if (px > 8) { g.rect(-428.1, 92, 0.16, 1.8, { fill: '#8a8f92' }); g.rect(-428.5, 93.2, 0.96, 0.16, { fill: '#8a8f92' }); }   // relocated wayside cross
    G.veh(g, 'tractor', -486, 92.4, 1);
  });

  /* ============================ Z36: lower benches, coal excavator, spreader ============================ */
  S.back({ z: -20, name: 'lower benches' }, function (g) {
    [[470, -42], [655, -88], [820, -136], [975, -190]].forEach(function (b) { endOn(g, b[0], b[1]); }); endOn(g, 1115, -250, '#2a1c16'); endOn(g, 1765, -145);
    G.veh(g, 'pickup', 610, -88, 1); G.veh(g, 'pickup', 1070, -250, -1); G.veh(g, 'dozer', 1640, -145, 1); G.veh(g, 'pickup', 440, -42, 1);
    // compact coal excavator on bench 7 cutting the black face
    g.push().translate(1078, -250); var col = '#9a988a'; tracks(g, -8, 8, 2.2, 0); g.rect(-6, 2.2, 12, 3, { fill: col, stroke: INK, lw: 'obj' }); g.poly([-3, 5.2, -1, 16, 1, 16, 3, 5.2], { fill: col, stroke: INK, lw: 'obj' });
    G.beam(g, [[-2, 8], [-24, 12]], 1.6, col); g.circle(-25.5, 12.2, 5, { fill: '#6e4a33', stroke: INK, lw: 'obj' }); g.circle(-25.5, 12.2, 3.2, { fill: col, stroke: INK, lw: 'fine' }); g.line(0, 16, -22, 12.5, { stroke: INK, lw: 'fine' }); g.line(0, 16, 16, 7, { stroke: INK, lw: 'fine' }); G.beam(g, [[2, 7], [18, 6]], 1.4, col); g.rect(14, 3.5, 5, 3.5, { fill: C.steelS, stroke: INK, lw: 'obj' }); G.beam(g, [[4, 4], [34, 3]], 1.0, col); g.pop();
    // hydroseeded strip and saplings on the oldest slope
    g.poly([1840, -120, 1900, -90, 1900, -91.5, 1841, -121.4], { fill: '#9ab87a' }); for (var i = 0; i < 9; i++) { var x = 1848 + i * 6, y = -120 + (x - 1840) * 0.5; g.line(x, y, x, y + 1.6, { stroke: '#6b4a2a', lw: 'fine' }); g.circle(x, y + 1.9, 0.6, { fill: C.forest }); }
  });
  S.mid({ z: 5, name: 'spreader', bbox: [1680, -150, 1900, -85], minPx: 0.3 }, function (g, t) {
    // spreader on the dump tier -145
    var sc = '#a9a796';
    g.push().translate(0, -145); tracks(g, 1722, 1734, 2.4, 0); tracks(g, 1740, 1752, 2.4, 0); tracks(g, 1684, 1694, 2, 0); g.pop();
    g.poly([1726, -142.6, 1748, -142.6, 1744, -134, 1730, -134], { fill: sc, stroke: INK, lw: 'obj' }); g.poly([1732, -134, 1735, -95, 1741, -95, 1744, -134], { fill: sc, stroke: INK, lw: 'obj' });
    K.truss(g, [1745, -112], [1843, -91], 4.5, { type: 'warren', bays: 14, color: sc }); K.truss(g, [1690, -122], [1738, -116], 4, { type: 'warren', bays: 8, color: sc }); G.beam(g, [[1731, -118], [1705, -112]], 2.2, sc); g.rect(1700, -117, 8, 8, { fill: C.steelS, stroke: INK, lw: 'obj' });
    g.line(1738, -95, 1843, -91, { stroke: INK, lw: 'fine' }); g.line(1738, -95, 1800, -102.5, { stroke: INK, lw: 'fine' }); g.line(1738, -95, 1705, -110, { stroke: INK, lw: 'fine' }); g.line(1738, -95, 1692, -122, { stroke: INK, lw: 'fine' });
    g.rect(1686, -143, 6, 22, { stroke: INK, lw: 'obj', fill: sc }); g.rect(1728, -128, 6, 4, { fill: C.clad, stroke: INK, lw: 'fine' });
    G.ribbon(g, 1748, -114.6, 1843, -94.2, function () { return 0.9; }, 0.9); var c = g.ctx, i, px = g.px;
    // discharge: the belt throws over the head drum and the spoil falls as a curtain onto the new tier
    G.fall(g, [[1843.5, -93.4], [1852, -93.6], [1860, -97.5], [1866, -104], [1870, -112.5]], 2.6, 1);
    if (px > 2) { // head drum and its turning spokes, operator cab under the discharge boom, ladders and the counterweight
      g.circle(1843, -92.4, 1.6, { fill: '#8f8d80', stroke: INK, lw: 'fine' }); for (i = 0; i < 4; i++) { var a = -t * 2.2 + i * Math.PI / 2; g.line(1843, -92.4, 1843 + 1.4 * cos(a), -92.4 + 1.4 * sin(a), { stroke: INK, lw: 'hair' }); }
      g.line(1751.5, -114.2, 1751.5, -115.1, { stroke: INK, lw: 'fine' }); g.line(1755.5, -113.4, 1755.5, -115.1, { stroke: INK, lw: 'fine' }); g.rect(1750, -118.7, 5.5, 3.6, { fill: C.clad, stroke: INK, lw: 'fine' }); g.rect(1750.6, -117.4, 4.3, 1.8, { fill: S.state.lights > 0.5 ? '#ffe2a0' : '#a9d3e0', stroke: INK, lw: 'hair' });
      K.ladder(g, 1734.5, -142.6, -134, { color: C.yel }); K.ladder(g, 1744.5, -134, -116, { color: C.yel });
      // slewing ring between the crawler base and the tower, tower panel joints and stiffeners, machinery-house louvres
      g.rect(1729.5, -134.6, 15, 0.6, { fill: '#55585c', stroke: INK, lw: 'hair' }); if (px > 3.5) { c.beginPath(); for (i = 0; i < 9; i++) { var yy = -130 + i * 4.2, f0 = (yy + 134) / 39; c.moveTo(1732 + 3 * f0, yy); c.lineTo(1744 - 3 * f0, yy); } g.paint({ stroke: '#8d8b7c', lw: 'hair' }); g.line(1738, -134, 1738, -95, { stroke: '#8d8b7c', lw: 'hair' }); }
      if (px > 5) for (i = 0; i < 5; i++) g.line(1729 + i * 1.1, -127.4, 1729 + i * 1.1, -125, { stroke: '#8d9390', lw: 'hair' });
      g.rect(1700, -125.5, 7, 5, { fill: '#8d9390', stroke: INK, lw: 'fine' }); if (px > 6) G.hatch(g, 'stipple', 1700, -125.5, 1707, -120.5, '#55585c', 31);
    }
  });
  S.mid({ z: 4, name: 'lower-bench excavators', bbox: [380, -200, 1000, -10], minPx: 1.0 }, function (g, t) {
    // each lower bench has its own (smaller) bucket-wheel excavator at its face, wheel turning, boom slewing slowly
    [[470, -42, 0], [655, -88, 1], [820, -136, 2], [975, -190, 3]].forEach(function (b) {
      var x = b[0] - 58, y = b[1], k = b[2], sc = 0.42, col = '#a6a493', sw = 0.9 + 0.1 * cos(t * 0.11 + k * 1.7);
      g.push().translate(x, y).scale(sc, sc); g.push().scale(sw, 1); G.farBWE(g, 0, 0, col, 1); g.pop();
      var wx = -72 * sw, wy = 21, a = -t * 0.36 + k; if (g.px * sc > 1.2) { for (var i = 0; i < 6; i++) { var aa = a + i * Math.PI / 3; g.line(wx, wy, wx + 9.5 * cos(aa) * sw, wy + 9.5 * sin(aa), { stroke: '#7e7c6c', lw: max(0.8, 0.5 * g.px * sc) }); } }
      g.pop();
      if (g.px > 1.5) g.rect(x + 10, y + 0.2, 4.2, 1.6, { fill: '#d8d4c2', stroke: '#8d8b80', lw: 'hair' });   // a service van at each machine
    });
  });
  S.mid({ z: 5, name: 'spreader stream end', bbox: [1840, -125, 1900, -100], minPx: 0.5 }, function (g, t) {
    g.poly([1862, -116.5, 1872, -111.5, 1884, -116.5 + 12 * 0.5 * 0 + 5.5], { fill: C.dump, stroke: INK, lw: 'hair' });
  });
  // a dozer trimming the toe of the new tier: pushes spilt spoil into the slope foot and backs off again
  S.mid({ z: 6, name: 'dump dozer', bbox: [1770, -146, 1800, -140], minPx: 0.8 }, function (g, t) {
    var u = XS.pingpong(t, 26), x = 1777 + 9 * XS.smooth(u), fwd = ((t % 26) < 13), y = -145;
    g.poly([1789.5, y, 1793, y, 1791.6, y + 1.1 + 0.3 * u], { fill: C.dump, stroke: INK, lw: 'hair' });
    if (fwd) g.poly([x + 2.4, y, x + 3.4, y, x + 2.8, y + 0.8], { fill: C.dump, stroke: INK, lw: 'hair' });
    G.veh(g, 'dozer', x, y, 1, { roll: x });
  });
  S.emitter({ kind: 'dust', x: 1868, y: -108, rate: 2, life: 7, size: 2, grow: 6, vel: [3, 1], wind: 3, color: '#c9b078', alpha: 0.25, minPx: 0.6 });
  S.emitter({ kind: 'dust', x: 139.5, y: 11, box: [2, 1], rate: 14, life: 2.4, size: 0.05, grow: 0.5, vel: [0.8, 0.5], wind: 1.4, color: '#a88c52', alpha: 0.5, minPx: 6, on: function () { return G.load(46) > 0.5; } });

  /* ============================ dynamics: well flows, turbines, plumes, birds ============================ */
  S.mid({ z: 3, name: 'well flow', bbox: [-505, -340, 805, 96], minPx: 2.5 }, function (g) {
    G.WELLS.forEach(function (w) { if (g.vis(w[0] - 2, w[2], w[0] + 2, w[1] + 3)) K.pipeFlow(g, [[w[0], max(w[2] + 6, g.view.y0 - 2)], [w[0], min(w[1] + 1.5, g.view.y1 + 2)]], { speed: 2, color: '#cfe6f6', size: 0.14, dash: 0.6, gap: 0.9 }); });
  });
  var TURB = [[-80, 16], [60, 19], [150, 15], [330, 20], [470, 17], [880, 18], [1010, 15], [1120, 20], [1190, 16]];
  S.back({ z: -188, name: 'turbine towers' }, function (g) { TURB.forEach(function (tb) { g.poly([tb[0] - 0.5, 108, tb[0] - 0.25, 108 + tb[1], tb[0] + 0.25, 108 + tb[1], tb[0] + 0.5, 108], { fill: '#c3ccca' }); }); });
  S.mid({ z: 0, name: 'turbine rotors', bbox: [-100, 108, 1200, 140] }, function (g, t) {
    var c = g.ctx, n = S.state.night; c.beginPath(); TURB.forEach(function (tb, k) { var a = t * 1.047 + k * 1.3, i; for (i = 0; i < 3; i++) { c.moveTo(tb[0], 108 + tb[1]); c.lineTo(tb[0] + tb[1] * 0.42 * cos(a + i * TAU / 3), 108 + tb[1] + tb[1] * 0.42 * sin(a + i * TAU / 3)); } }); c.lineWidth = max(0.8 / g.px, 0.35); c.strokeStyle = '#c3ccca'; c.stroke();
    if (n > 0.5 && (t % 1.5) < 0.75) TURB.forEach(function (tb) { g.circle(tb[0], 108 + tb[1], max(0.5, 1.5 / g.px), { fill: C.red }); });
  });
  [[-330, 134], [-300, 138], [-268, 130]].forEach(function (p, k) { S.emitter({ kind: 'steam', x: p[0], y: p[1], rate: 0.8, life: 14, size: 3.0, grow: 3.0, vel: [1.4, 2.0], wind: 2.6, color: '#f4f6f6', alpha: 0.3, band: 'under', bbox: [-345, 125, -150, 232], minPx: 0.55, max: 40 }); });
  S.flock({ kind: 'bird', n: 6, area: [-500, 100, -390, 125], size: 0.8, minPx: 3 });
  S.flock({ kind: 'bird', n: 5, area: [-110, 50, -60, 75], size: 0.6, minPx: 4, color: '#3a3a3a' });
});
