/* BAGGER part: wheel boom and bucket wheel.
   Z1 wheel, Z2 wheel drive (W1), Z3 loading point (W2), Z4 operator's cab (W3), Z5 boom + belt 1, Z6 pivot.
   Boom items are drawn in the "boom frame": inside the superstructure frame, translate(P) rotate(-theta);
   local X = -s (so the wheel is at negative X), local Y = n. The wheel itself is drawn about its centre W unrotated. */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, K = XS.kit, INK = C.ink, sin = Math.sin, cos = Math.cos, PI = Math.PI, max = Math.max, min = Math.min, TAU = XS.TAU, DEG = G.DEG;
  var sup = G.supItem, T = G.TAU, WS = G.WS, WN = G.WN, R = G.WR;
  function inBoom(g, fn) { g.push().translate(G.P[0], G.P[1]).rotate(-S.state.th); fn(g); g.pop(); }
  function atW(g, rot, fn) { var w = G.wheelC(); g.push().translate(w[0], w[1]); if (rot) g.rotate(-S.state.th); fn(g); g.pop(); }
  var BB = [-86, 4, 4, 46];

  /* ============================ Z1: the bucket wheel (far side of the boom) ============================ */
  /* bucket side-plate profile in (radius, arc-length ahead of the heel along the rim, m); the wheel turns clockwise,
     so "ahead" = decreasing angle. Heel bolted to the rim, curved back rising to the cutting lip, open mouth in front. */
  var BK = [[8.85, 0.12], [9.55, 0.2], [10.15, 0.5], [10.6, 1.05], [10.86, 1.7], [10.97, 2.3], [10.3, 2.5], [9.5, 2.62], [8.85, 2.62]];
  var BKLIP = [[10.97, 2.3], [10.86, 1.7], [10.62, 1.62], [10.72, 2.24], [10.1, 2.43], [10.16, 2.52]];   // polished lip wear band
  var BKRIB = [[9.0, 0.5], [9.6, 0.55], [10.1, 0.85], [10.42, 1.35], [10.6, 1.95]];
  var TEETH = [[10.97, 2.3], [10.72, 2.37], [10.47, 2.44], [10.22, 2.5]];
  var WBOLT = [], WBOLT2 = []; (function () { var i; for (i = 0; i < 72; i++) { var a = i * XS.TAU / 72; WBOLT.push(8.55 * Math.cos(a), 8.55 * Math.sin(a)); WBOLT2.push(6.95 * Math.cos(a + 0.04), 6.95 * Math.sin(a + 0.04)); } })();
  var _bq = [], _tq = [];
  sup({ z: 20, name: 'bucket wheel' }, BB, function (g, t) {
    atW(g, false, function (g) {
      var c = g.ctx, px = g.px, st = S.state, wa = st.wa, i, k, j, RIM = G.RIM, RI = G.RIMI, a;
      var newTeeth = st.mode === 'teeth' && S.actionTime('teeth') > 52;
      // wheel body: rim box ring (6.6 .. 8.9) over the web disc
      g.circle(0, 0, RIM, { fill: '#9a9a8c', stroke: INK, lw: 'obj' });
      g.circle(0, 0, RI, { fill: C.steel, stroke: INK, lw: 'fine' });
      if (px > 2.2) {
        // nine lightening openings between box spokes (dark: we look through the wheel into the ring space)
        c.beginPath(); for (i = 0; i < 9; i++) { a = wa + i * TAU / 9; var d = 0.25; c.moveTo(2.5 * cos(a - d), 2.5 * sin(a - d)); c.lineTo(6.1 * cos(a - d * 1.05), 6.1 * sin(a - d * 1.05)); c.arc(0, 0, 6.1, a - d * 1.05, a + d * 1.05); c.lineTo(2.5 * cos(a + d), 2.5 * sin(a + d)); c.closePath(); }
        c.fillStyle = '#585e5c'; c.fill(); c.lineWidth = 0.9 / px; c.strokeStyle = INK; c.stroke();
        if (px > 7) { // spoke box beams: light edge (upper left light) + shade edge, centre web line
          c.beginPath(); for (i = 0; i < 9; i++) { a = wa + (i + 0.5) * TAU / 9; var ca = cos(a), sa = sin(a), nx = -sa * 0.42, ny = ca * 0.42; c.moveTo(2.6 * ca + nx, 2.6 * sa + ny); c.lineTo(6.2 * ca + nx * 1.6, 6.2 * sa + ny * 1.6); c.moveTo(2.6 * ca - nx, 2.6 * sa - ny); c.lineTo(6.2 * ca - nx * 1.6, 6.2 * sa - ny * 1.6); }
          c.lineWidth = 0.7 / px; c.strokeStyle = '#7d7d72'; c.stroke();
          c.beginPath(); c.arc(0, 0, 6.35, 0, TAU); c.moveTo(8.72, 0); c.arc(0, 0, 8.72, 0, TAU); c.lineWidth = 0.7 / px; c.strokeStyle = '#6a685c'; c.stroke();
        }
      }
      if (px > 6) { // rim stiffener plates at the bucket mounts
        c.beginPath(); for (i = 0; i < 18; i++) { a = wa + i * TAU / 18 - 0.02; c.moveTo(RI * cos(a), RI * sin(a)); c.lineTo(RIM * cos(a), RIM * sin(a)); a -= 2.72 / RIM; c.moveTo(7.6 * cos(a), 7.6 * sin(a)); c.lineTo(RIM * cos(a), RIM * sin(a)); }
        c.lineWidth = 0.8 / px; c.strokeStyle = '#5f5d52'; c.stroke();
      }
      if (px > 22) { // flange bolt circles (rotate with the wheel)
        g.push().rotate(wa); g.dots(WBOLT, 0.045, { fill: '#4a4a44' }); g.dots(WBOLT2, 0.045, { fill: '#4a4a44' }); g.pop();
      }
      // hub: flange, bolt ring, axle cap
      g.circle(0, 0, 2.5, { fill: C.steelL, stroke: INK, lw: 'obj' });
      if (px > 10) { c.beginPath(); for (i = 0; i < 16; i++) { a = wa + i * TAU / 16; c.moveTo(1.95 * cos(a) + 0.07, 1.95 * sin(a)); c.arc(1.95 * cos(a), 1.95 * sin(a), 0.07, 0, 6.3); } c.fillStyle = '#4a4a44'; c.fill(); }
      g.circle(0, 0, 1.3, { fill: C.gear, stroke: INK, lw: 'obj' });
      if (px > 14) { g.circle(0, 0, 0.55, { fill: '#8a8d90', stroke: INK, lw: 'fine' }); g.shade(-1.3, -1.3, 2.6, 0.9, 0.12); }

      // 18 buckets
      for (k = 0; k < G.NB; k++) {
        var b = wa + k * TAU / G.NB, bd = ((b / DEG) % 360 + 360) % 360, f = G.bucketFill(bd);
        // corner points
        for (j = 0; j < BK.length; j++) { var an = b - BK[j][1] / RIM; _bq[2 * j] = BK[j][0] * cos(an); _bq[2 * j + 1] = BK[j][0] * sin(an); }
        var la = b - 2.5 / RIM, fx = sin(la), fy = -cos(la);         // forward (direction of travel) at the mouth
        // soil heaped in the mouth, bulging ahead of the lip
        if (f > 0.04 && px > 1.5 && bd >= 85 && bd <= 215) {   // only the full buckets between 7 and 12 o'clock show soil heaped in the mouth
          var r0 = 9.0, r1 = 9.0 + 1.6 * min(1, f), am = b - 2.55 / RIM, bul = 0.1 + 0.25 * f;
          g.poly([r0 * cos(am), r0 * sin(am), r1 * cos(am), r1 * sin(am), (r1 - 0.1) * cos(am) + fx * bul * 0.7, (r1 - 0.1) * sin(am) + fy * bul * 0.7, (r0 + r1) / 2 * cos(am) + fx * bul, (r0 + r1) / 2 * sin(am) + fy * bul, (r0 + 0.2) * cos(am) + fx * bul * 0.6, (r0 + 0.2) * sin(am) + fy * bul * 0.6], { fill: C.soil, stroke: px > 12 ? C.soilS : null, lw: 'hair' });
        }
        // side plate
        g.poly(_bq, { fill: C.wear, stroke: INK, lw: px > 5 ? 'obj' : 'fine' });
        if (px > 5) {
          // shade on the trailing back (away from the light), polished lip band
          for (j = 0; j < BKLIP.length; j++) { var an2 = b - BKLIP[j][1] / RIM; _tq[2 * j] = BKLIP[j][0] * cos(an2); _tq[2 * j + 1] = BKLIP[j][0] * sin(an2); } _tq.length = BKLIP.length * 2;
          g.poly(_tq, { fill: C.wearL, stroke: INK, lw: 'hair' });
          if (px > 12) {
            var rib = []; for (j = 0; j < BKRIB.length; j++) { var an3 = b - BKRIB[j][1] / RIM; rib.push([BKRIB[j][0] * cos(an3), BKRIB[j][0] * sin(an3)]); }
            g.polyline(rib, { stroke: '#4a3122', lw: 'fine' });
            // heel bolts to the rim and a lifting eye
            c.beginPath(); for (j = 0; j < 4; j++) { var ab = b - (0.35 + j * 0.6) / RIM; c.moveTo(9.15 * cos(ab) + 0.06, 9.15 * sin(ab)); c.arc(9.15 * cos(ab), 9.15 * sin(ab), 0.06, 0, 6.3); } c.fillStyle = '#2e2018'; c.fill();
            var ae = b - 1.3 / RIM; g.circle(9.9 * cos(ae), 9.9 * sin(ae), 0.13, { stroke: '#2e2018', lw: 'fine' });
            g.line(_bq[14], _bq[15], _bq[12], _bq[13], { stroke: '#8a6448', lw: 'fine' });   // mouth inner edge highlight
          }
        }
        if (px > 6) { // teeth in their adapters on the lip, pointing ahead and a little outward
          for (j = 0; j < TEETH.length; j++) {
            var at = b - TEETH[j][1] / RIM, rr = TEETH[j][0], tx = rr * cos(at), ty = rr * sin(at), ox = cos(at), oy = sin(at), dx = sin(at) * 0.94 + ox * 0.34, dy = -cos(at) * 0.94 + oy * 0.34, ex = -dy, ey = dx;
            var L = 0.5, w = 0.1;
            if (j > 0) { if (px < 14) continue; L = 0.4; }   // side view: one tooth in profile at the lip corner; the others across the lip are seen faintly beyond it
            g.poly([tx - ex * w, ty - ey * w, tx + dx * 0.2 - ex * w * 1.1, ty + dy * 0.2 - ey * w * 1.1, tx + dx * L, ty + dy * L, tx + dx * 0.2 + ex * w * 1.1, ty + dy * 0.2 + ey * w * 1.1, tx + ex * w, ty + ey * w],
              j > 0 ? { fill: '#c4c1b6', alpha: 0.45 } : { fill: newTeeth && bd > 200 && bd < 340 ? '#eeeee6' : '#a9a69a', stroke: INK, lw: 'hair' });
            if (px > 20 && j === 0) { g.rect(tx - 0.07, ty - 0.07, 0.14, 0.14, { fill: '#3b3a36' }); g.circle(tx + dx * 0.12, ty + dy * 0.12, 0.03, { fill: '#e8c020' }); }
          }
        }
      }
    });
  });
  /* stationary ring chute + discharge chute and the stream sliding onto the belt (boom-fixed, drawn about W) */
  sup({ z: 21, name: 'chutes' }, BB, function (g, t) {
    atW(g, true, function (g) {
      var px = g.px, c = g.ctx, i, ld = G.feedAt(8.5);
      c.beginPath(); c.arc(0, 0, 6.75, 78 * DEG, 215 * DEG); c.lineWidth = 0.3; c.strokeStyle = INK; c.stroke(); c.lineWidth = max(0.3 - 2 / px, 0.1); c.strokeStyle = C.wear; c.stroke();
      g.poly([1.4, 6.5, 1.7, 6.6, 4.0, 1.3, 5.3, 0.75, 12.2, 0.05, 12.2, -0.15, 5.2, 0.5, 3.6, 1.0], { fill: C.wear, stroke: INK, lw: 'obj' });
      if (px > 9) { for (i = 0; i < 6; i++) { var u = i / 6; g.line(1.55 + 2.3 * u, 6.2 - 5.0 * u, 1.85 + 2.3 * u, 6.3 - 5.0 * u, { stroke: C.wearL, lw: 'hair' }); } // water-spray bar, 8 nozzles
        g.line(4.4, 5.4, 7.6, 4.6, { stroke: '#3f6f9a', lw: 'fine' }); for (i = 0; i < 8; i++) g.circle(4.5 + i * 0.42, 5.36 - i * 0.105, 0.05, { fill: '#3f6f9a' }); }
      if (ld > 0.04) G.fall(g, [[2.6, 5.4], [3.2, 3.6], [4.3, 1.5], [6.0, 0.9], [8.5, 0.2]], 1.0, ld);
    });
  });

  /* ============================ Z5: boom truss, belt 1, walkway (boom frame) ============================ */
  function topN(s) { return s < 0 ? 3 + (s + 9.5) / 9.5 * 1.5 : 4.5 - s / 66; } function botN(s) { return s < 0 ? -3 : -3 + s / 66; }
  G.boomTopN = topN;
  sup({ z: 22, name: 'boom truss' }, BB, function (g, t) {
    // pivot bracket on the deck (not rotating)
    g.poly([-11.5, 20, -8.6, 23.6, -7.4, 23.6, -4.5, 20, -6, 20, -8, 22.2, -10, 20], { fill: C.steel, stroke: INK, lw: 'obj' });
    inBoom(g, function (g) {
      var top = [], bot = [], i, s, px = g.px, c = g.ctx, st = S.state;
      [-9.5, -4.75].forEach(function (s) { top.push([-s, topN(s)]); bot.push([-s, botN(s)]); });
      for (i = 0; i <= 15; i++) { s = i * 4.4; top.push([-s, topN(s)]); bot.push([-s, botN(s)]); }
      G.lattice(g, top, bot, { type: 'x', w: 0.6 });
      // belt 1: tail pulley at s 60.5, driven head pulley at s -9 inside the hood
      G.belt(g, -60.5, 0.6, 9, 0.9, { ret: 1.6, run: st.b1, nocull: true, pitch: 1.25 });
      var ph0 = st.wa * 18, wsp = G.WOM * 18;
      G.ribbon(g, -59.5, 0.66, 9, 0.96, function (u) { var tau = T.chute + u * T.b1, base = G.load(tau); if (base < 0.02) return 0; return base * min(1, u * 30) * (0.72 + 0.5 * Math.exp(-2.6 * u) * cos(ph0 + wsp * tau)); }, 0.8);
      // boulder of action A1 riding the belt
      // skirts and impact zone (W2), metal-detector hoop, scraper
      if (px > 5) { g.rect(-60, 0.9, 10, 0.7, { fill: C.wear, stroke: INK, lw: 'fine', alpha: 0.85 }); g.rect(-60, 0.62, 10, 0.3, { fill: '#2b2d33' }); g.rect(-48.6, 0.2, 0.25, 2.4, { fill: '#e2a81c', stroke: INK, lw: 'hair' }); g.rect(-48.6, 2.4, 0.25, 0.25, { fill: C.red }); }
      if (px > 9) { c.beginPath(); for (i = 0; i < 16; i++) { c.moveTo(-59.6 + i * 0.6 + 0.11, 0.42); c.arc(-59.6 + i * 0.6, 0.42, 0.11, 0, 6.3); } g.paint({ fill: '#2b2d33', stroke: INK, lw: 'hair' }); for (i = 0; i < 9; i++) g.circle(-59.5 + i * 1.1, 1.25, 0.05, { fill: C.wearL }); }
      // walkway on the near side with handrail, cable trays, pull cord with red stop boxes, bulkhead lights
      G.walk(g, -66, 0.3, 9, 0.3);
      if (px > 6) { g.line(-62, 2.6, 8, 2.9, { stroke: '#22252b', lw: max(1.2, 0.16 * px) }); g.line(-62, 2.68, 8, 2.98, { stroke: C.hivis, lw: 'hair' }); g.line(-66, 1.25, 9, 1.25, { stroke: C.red, lw: 'hair' });
        for (s = 4; s < 64; s += 20) g.rect(-s - 0.12, 1.1, 0.24, 0.3, { fill: C.red, stroke: INK, lw: 'hair' });
        for (s = 4.4; s < 66; s += 8.8) g.rect(-s - 0.15, 2.3, 0.3, 0.2, { fill: st.lights > 0.15 + 0.2 * (1 - s / 66) ? C.lamp : '#e8e2c4', stroke: INK, lw: 'hair' }); }
      if (px > 14) { g.ellipse(-30, -2.5, 0.45, 0.22, { fill: '#5c4630', stroke: INK, lw: 'hair' }); g.line(-30.5, -2.4, -29.4, -2.3, { stroke: '#3a2a22', lw: 'hair' }); if (px > 30) K.bird(g, -30, -2.2, 0.35, { facing: 1, phase: 1 }); }
      // belt 1 drive on the tail extension: motor + gearbox at the head pulley
      if (px > 4) { K.motor(g, 3.4, 2.0, 2.2, 1.1, { color: C.motor }); g.rect(5.8, 1.7, 1.5, 1.5, { fill: C.gear, stroke: INK, lw: 'fine' }); g.rect(2.8, 1.82, 5, 0.18, { fill: C.steelS, stroke: INK, lw: 'hair' }); }
      // hoist attachment bracket
      g.poly([-53, topN(53), -52, 4.3, -51, topN(51)], { fill: C.steel, stroke: INK, lw: 'obj' }); g.circle(-52, 4.0, 0.3, { fill: C.gear, stroke: INK, lw: 'fine' });
      // hinge pin
      g.circle(0, 0, 0.75, { fill: C.steelL, stroke: INK, lw: 'obj' }); g.circle(0, 0, 0.3, { fill: C.gear, stroke: INK, lw: 'fine' });
    });
  });
  /* the A1 boulder and the survey stake of story S1 ride the whole material path */
  S.mid({ z: 27, name: 'boulder+stake', bbox: false, minPx: 2 }, function (g, t) {
    var st = S.state, p;
    if (st.boulder >= 0) { p = G.pathPos(st.boulder - 1.5); if (p) { g.ellipse(p[0], p[1] + 0.45, 0.5, 0.42, { fill: '#b8b3a8', stroke: INK, lw: 'fine' }, 0.4 + st.boulder); if (g.px > 20) g.line(p[0] - 0.2, p[1] + 0.5, p[0] + 0.15, p[1] + 0.3, { stroke: '#7d786e', lw: 'hair' }); } }
    var ts = (t % 75) - 11; if (ts > 0 && st.cut > 0.5) { p = G.pathPos(ts); if (p) { g.push().translate(p[0], p[1] + 0.35).rotate(0.3 + (G.pathLeg(ts).leg % 2 ? 0 : ts * 5)); g.rect(-0.6, -0.04, 1.2, 0.08, { fill: '#f4f2ea', stroke: INK, lw: 'hair' }); g.rect(-0.6, -0.04, 0.3, 0.08, { fill: C.red }); g.rect(0, -0.04, 0.3, 0.08, { fill: C.red }); g.pop(); } }
  });
  S.emitter({ kind: 'spark', at: function () { var p = G.pathPos(1.0); return p || [0, 0]; }, rate: 40, life: 0.5, on: function () { var b = S.state.boulder; return b > 1.6 && b < 2.6; }, bbox: [-90, 5, -50, 40], minPx: 5 });

  /* ============================ Z2: wheel drive: gearbox cut open (W1), motors, couplings, brakes, monorail ============================ */
  sup({ z: 24, name: 'wheel drive' }, BB, function (g, t) {
    atW(g, true, function (g) {
      var px = g.px, c = g.ctx, st = S.state, wa = st.wa, i;
      // platform s 53..62 at n +3.8  ->  local x 2.2..11.2, y 2.3
      g.rect(2.2, 2.12, 9.2, 0.18, { fill: C.steelS, stroke: INK, lw: 'fine' }); G.rail(g, 4.4, 2.3, 11.4, 2.3);
      // main housing centred on the axle, upper housing of the spur collecting stage, torque arm
      g.rrect(-2.6, -2.4, 5.2, 4.8, 0.5, { fill: C.steel, stroke: INK, lw: 'obj' }); g.rrect(0.6, 2.1, 3.4, 3.7, 0.3, { fill: C.steel, stroke: INK, lw: 'obj' });
      g.poly([2.4, -1.6, 7.4, 1.5, 7.4, 2.1, 2.4, -0.6], { fill: C.steelS, stroke: INK, lw: 'fine' });
      // W1 planetary stage: ring 3.6, sun 0.9, three planets 1.3 on a carrier that turns with the wheel
      g.circle(0, 0, 2.2, { fill: '#3a3d42', stroke: INK, lw: 'obj' }); g.circle(0, 0, 2.05, { fill: '#5d5a4e', stroke: INK, lw: 'fine' });   // housing wall cut (solid steel poche), oil-dark inside
      if (px > 4.5) {
        K.gear(g, 0, 0, 0.45, 12, wa * 5, { color: '#c9c2b4' });
        for (i = 0; i < 3; i++) { var a = wa + i * TAU / 3; K.gear(g, 1.1 * cos(a), 1.1 * sin(a), 0.65, 17, -wa * 1.77 + i, { color: C.gear }); }
        c.beginPath(); for (i = 0; i < 46; i++) { var ar = i * TAU / 46; c.moveTo(1.8 * cos(ar), 1.8 * sin(ar)); c.lineTo(1.98 * cos(ar), 1.98 * sin(ar)); } c.lineWidth = 0.09; c.strokeStyle = '#55595e'; c.stroke();
        g.poly([1.1 * cos(wa), 1.1 * sin(wa), 1.1 * cos(wa + TAU / 3), 1.1 * sin(wa + TAU / 3), 1.1 * cos(wa + 2 * TAU / 3), 1.1 * sin(wa + 2 * TAU / 3)], { stroke: '#8a4a3a', lw: 'obj' });
        // collecting stage (slowed to 1/20 of true speed): one bull gear, three input pinions
        g.rrect(0.75, 2.25, 3.1, 3.4, 0.25, { fill: '#3a3d42', stroke: INK, lw: 'fine' }); g.rrect(0.9, 2.4, 2.8, 3.1, 0.2, { fill: '#5d5a4e', stroke: INK, lw: 'hair' });
        var ca = -t * 3.2 * st.wspd; K.gear(g, 2.3, 3.5, 0.9, 30, ca, { color: C.gear, spokes: 5 });
        [0.35, PI / 2, PI - 0.35].forEach(function (d, k) { var m = K.meshPos(2.3, 3.5, 0.9, 30, 9, d); if (k === 1 && px < 9) return; K.gear(g, m.x, m.y, m.r, 9, K.meshAngle(ca, 30, 9, d), { color: '#c9c2b4' }); });
        g.line(0, 2.05, 2.3, 2.6, { stroke: INK, lw: 'fine' });
      }
      // three motors (two visible), each with fluid coupling and disc brake; shaft fans blurred
      [3.1, 4.8].forEach(function (y, k) {
        g.rrect(6.2, y - 0.65, 2.9, 1.3, 0.25, { fill: C.motor, stroke: INK, lw: 'obj' }); g.shade(6.2, y - 0.65, 2.9, 0.4, 0.14);
        g.rect(4.0, y - 0.09, 2.2, 0.18, { fill: '#c9c2b4', stroke: INK, lw: 'hair' }); g.rrect(4.9, y - 0.6, 0.7, 1.2, 0.2, { fill: '#8a4a3a', stroke: INK, lw: 'fine' }); g.rect(4.25, y - 0.5, 0.14, 1.0, { fill: '#d6d4c6', stroke: INK, lw: 'hair' });
        g.rect(4.15, y + 0.3, 0.34, 0.3, { fill: st.lock ? '#ff5a4a' : C.red, stroke: INK, lw: 'hair' });
        if (px > 9) { g.rect(9.1, y - 0.55, 0.5, 1.1, { fill: '#6d7f92', stroke: INK, lw: 'hair' }); for (i = 0; i < 6; i++) g.line(6.5 + i * 0.42, y - 0.6, 6.5 + i * 0.42, y + 0.6, { stroke: '#3d5068', lw: 'hair' }); if (st.wspd > 0.1) g.ellipse(9.35, y, 0.12, 0.45, { fill: '#c8d2dc', alpha: 0.5 + 0.2 * sin(t * 40 + k) }); }
      });
      if (px > 6) { // oil cooler with fan, orange oil pipes, monorail with hoist, extinguisher, ear-defender sign
        g.rect(9.4, 2.3, 1.3, 1.3, { fill: '#8d9390', stroke: INK, lw: 'fine' }); K.fan(g, 10.05, 2.95, 0.5, t * 9 * st.wspd, { blades: 5 }); g.polyline([[9.4, 2.6], [5.0, 2.6], [2.6, 1.6]], { stroke: '#e07a1a', lw: 'obj' }); g.polyline([[9.4, 3.3], [8.6, 3.9]], { stroke: '#e07a1a', lw: 'obj' });
        g.rect(-3, 6.9, 15, 0.22, { fill: C.yel, stroke: INK, lw: 'fine' }); g.rect(5.0, 6.5, 0.7, 0.4, { fill: '#55595e', stroke: INK, lw: 'hair' }); g.line(5.35, 6.5, 5.35, 5.9, { stroke: INK, lw: 'hair' });
        g.line(-3, 6.9, -2.6, 2.4, { stroke: C.steelS, lw: 'obj' }); g.line(11.8, 6.9, 11.3, 2.3, { stroke: C.steelS, lw: 'obj' });
        if (px > 14) { g.rrect(10.9, 2.3, 0.16, 0.5, 0.05, { fill: '#c8322c', stroke: INK, lw: 'hair' }); g.circle(8.0, 6.3, 0.22, { fill: '#2f6fb5', stroke: INK, lw: 'hair' }); K.gauge(g, 1.6, 1.3, 0.2, 0.6); K.gauge(g, 3.3, 5.2, 0.16, 0.45); g.polyline([[-1.2, 2.4], [-1.2, 3.0], [6, 5.9]], { stroke: '#b87333', lw: 'hair' }); }
      }
      // boom-head floodlights: 6 lamps on a bar on posts off the top chord, behind the wheel, aimed at the face
      [12.9, 16.7].forEach(function (x) { g.line(x, 2.6, x, 4.1, { stroke: C.steelS, lw: 'obj' }); }); g.rect(12.4, 4.1, 4.8, 0.14, { fill: C.steelS, stroke: INK, lw: 'hair' }); if (px > 4) for (i = 0; i < 6; i++) g.poly([12.6 + i * 0.8, 4.1, 13.0 + i * 0.8, 4.1, 12.9 + i * 0.8, 3.8, 12.5 + i * 0.8, 3.7], { fill: st.lights > 0.05 ? C.lamp : '#d6d4c6', stroke: INK, lw: 'hair' });
      g.rect(-2.0, 6.24, 0.3, 0.35, { fill: st.lock ? '#ff3020' : '#7a2a22', stroke: INK, lw: 'hair' });
    });
  });

  /* ============================ Z4: operator's cab on its levelling linkage (W3) ============================ */
  G.cabPos = function () { var p = G.bm(46, topN(46) + 0.1); return [p[0], p[1] + 1.0]; };
  sup({ z: 25, name: 'wheel cab' }, BB, function (g, t) {
    var p = G.cabPos(), a1 = G.bm(44.7, topN(44.7)), a2 = G.bm(47.3, topN(47.3)), px = g.px, st = S.state, x = p[0], y = p[1], i;
    // parallelogram links and levelling strut
    G.beam(g, [a1, [a1[0], y]], 0.22, C.steel); G.beam(g, [a2, [a2[0], y]], 0.22, C.steel); g.line(a1[0], a1[1], a2[0], y, { stroke: INK, lw: 'fine' });
    g.rect(x - 1.9, y - 0.16, 3.8, 0.16, { fill: C.steelS, stroke: INK, lw: 'fine' });
    G.room(g, x - 1.7, y, x + 1.7, y + 2.6, '#dfe3da', '#3d4244');
    g.poly([x - 1.7, y + 0.8, x - 2.05, y + 1.1, x - 2.05, y + 2.6, x - 1.7, y + 2.6], { fill: '#a9d3e0', stroke: INK, lw: 'fine', alpha: 0.9 });
    if (px > 6) {
      // suspension seat facing the wheel, console with three screens, joysticks, pedals
      g.rect(x - 0.1, y + 0.12, 0.5, 0.4, { fill: '#2b2d33', stroke: INK, lw: 'hair' }); g.rrect(x - 0.15, y + 0.5, 0.6, 0.14, 0.05, { fill: '#39424c', stroke: INK, lw: 'hair' }); g.rrect(x + 0.35, y + 0.5, 0.14, 0.9, 0.05, { fill: '#39424c', stroke: INK, lw: 'hair' });
      g.poly([x - 1.5, y + 0.12, x - 1.5, y + 1.0, x - 0.8, y + 0.85, x - 0.8, y + 0.12], { fill: '#8d9390', stroke: INK, lw: 'fine' });
      for (i = 0; i < 3; i++) K.screen(g, x - 1.55 + i * 0.36, y + 1.08 + i * 0.05, 0.32, 0.28, { kind: i === 1 ? 'radar' : 'graph', seed: i + 11 });
      g.line(x - 0.55, y + 0.78, x - 0.5 + 0.06 * sin(t * 0.9), y + 1.0, { stroke: INK, lw: 'obj' }); g.circle(x - 0.5 + 0.06 * sin(t * 0.9), y + 1.02, 0.05, { fill: C.red });
      if (px > 20) { // belt-load bar follows the feed, thermos, lunch box, newspaper, fan, mascot, blind
        g.rect(x - 1.52, y + 1.5, 0.08, 0.5, { fill: '#243240', stroke: INK, lw: 'hair' }); g.rect(x - 1.52, y + 1.5, 0.08, 0.5 * (0.15 + 0.7 * st.cut), { fill: '#5fd36a' });
        g.rect(x + 0.9, y + 1.0, 0.7, 0.05, { fill: '#6e5a48' }); g.rrect(x + 1.0, y + 1.05, 0.1, 0.3, 0.03, { fill: '#3f6f9a', stroke: INK, lw: 'hair' }); g.rect(x + 1.2, y + 1.05, 0.3, 0.14, { fill: '#e8c21e', stroke: INK, lw: 'hair' }); g.rect(x + 1.15, y + 0.12, 0.3, 0.04, { fill: '#f4f2ea', stroke: INK, lw: 'hair' });
        g.circle(x - 1.05, y + 1.5, 0.07, { fill: '#c98a5a', stroke: INK, lw: 'hair' }); g.circle(x - 1.05, y + 1.6, 0.05, { fill: '#c98a5a', stroke: INK, lw: 'hair' }); g.rect(x - 1.7, y + 2.3, 1.2, 0.2, { fill: '#b8b0a0', stroke: INK, lw: 'hair' }); K.fan(g, x + 1.4, y + 2.1, 0.14, t * 14, { blades: 4 });
      }
    }
    G.cutFrame(g, x - 1.7, y, x + 1.7, y + 2.6);
    // air-conditioning unit and rotating beacon on the roof
    g.rect(x - 0.2, y + 2.6, 1.5, 0.45, { fill: '#b8bcc0', stroke: INK, lw: 'fine' }); var fl = (t * 1.4 % 1) < 0.5; g.rect(x - 1.2, y + 2.6, 0.26, 0.34, { fill: fl ? '#ffb020' : '#a87820', stroke: INK, lw: 'hair' }); if (fl && px > 3) g.circle(x - 1.07, y + 2.8, 0.7, { fill: '#ffb020', alpha: 0.25 });
  });

  /* dust and crumbs at the wheel */
  S.emitter({ kind: 'dust', at: function () { var w = G.wheelC(), st = S.state; return [(w[0] - 9) * cos(st.phi) - st.A, w[1] - 4]; }, box: [3, 9], rate: 3, life: 5, size: 0.8, grow: 3, vel: [1.0, 0.7], wind: 2.4, color: '#c9b078', alpha: 0.08, on: function () { return S.state.cut > 0.5; }, bbox: [-100, 0, -30, 50], minPx: 1, maxPx: 9 });
  S.emitter({ kind: 'dust', at: function () { var w = G.wheelC(), st = S.state; return [(w[0] - 10) * cos(st.phi) - st.A, w[1] - 3]; }, box: [2.5, 10], rate: 22, life: 2.6, size: 0.06, grow: 0.5, vel: [0.9, 0.5], wind: 1.6, gravity: -0.6, color: '#a88c52', alpha: 0.55, on: function () { return S.state.cut > 0.5; }, bbox: [-100, 0, -30, 50], minPx: 9 });
  S.emitter({ kind: 'drip', at: function () { var w = G.wheelC(), st = S.state; return [(w[0] - 9.5) * cos(st.phi) - st.A, w[1] + 2]; }, box: [2, 6], rate: 9, life: 1.1, size: 0.09, color: C.soilS, vel: [0.4, 0.5], on: function () { return S.state.cut > 0.5; }, bbox: [-100, 0, -50, 40], minPx: 5 });
  S.emitter({ kind: 'spray', at: function () { return G.bw(WS - 6, WN + 5); }, rate: 14, life: 0.5, vel: [-0.6, -1.2], spread: 0.5, size: 0.04, grow: 0, on: function () { return S.state.cut > 0.5; }, bbox: [-90, 10, -50, 45], minPx: 12 });
});
