/* TOWER BRIDGE part: traffic.js — horse traffic on the east (northbound) carriageway, pedestrians on the east
   footway, and river craft passing through the picture plane (barque, tugs, a sailing barge, rowing boats).
   Road: vehicles run right -> left (south to north, keep left). Simulated in S.state (vx front x, vv speed, vd odometer)
   with a follow-the-leader rule, and stopped at the chains during a lift.
   River: craft moving in depth use the dossier rule s = 250 / (250 + z), waterline rising toward the horizon. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, CO = XS.costume, mixc = XS.col.mix;
  var st = S.state;

  /* ======================================= ROAD VEHICLES ======================================= */
  // type, length (nose to tail), cruising speed m/s, body colour, hide at night
  var VT = [
    ['bus', 7.0, 1.6, C.choc], ['hansom', 4.3, 3.0, '#22252c'], ['dray', 7.4, 1.4, '#5b6e43'], ['hansom', 4.3, 3.2, '#22252c', 1],
    ['growler', 5.0, 2.2, '#3a3f4a'], ['coster', 3.5, 1.5, '#7b5a35', 1], ['bus', 7.0, 1.6, C.mgreen], ['bicycle', 1.8, 3.4, '#1e2230', 1],
    ['hay', 7.6, 1.3, '#8a6a3c'], ['hansom', 4.3, 3.1, '#22252c'], ['van', 5.6, 2.0, '#6d2f28', 1], ['milk', 3.9, 2.4, '#e2dccb'],
    ['bus', 7.0, 1.6, '#c9a338', 1], ['hansom', 4.3, 3.0, '#22252c', 1], ['coal', 4.4, 1.4, '#2e2f35'], ['bicycle', 1.8, 3.6, '#1e2230', 1],
    ['growler', 5.0, 2.0, '#41352c', 1], ['bicycle', 1.8, 3.2, '#1e2230', 1]
  ];
  var NV = VT.length, LOOP0 = -282, LOOP = 584, i;
  var V = T.veh = []; st.vv = []; st.vd = [];
  for (i = 0; i < NV; i++) {
    var r = XS.rand(500 + i);
    V.push({ type: VT[i][0], len: VT[i][1], v0: VT[i][2] * (0.92 + r() * 0.16), col: VT[i][3], night: !!VT[i][4], i: i, seed: 500 + i, hcol: r.pick(['brown', '#5a3b26', '#2d2622', '#8a6f55', '#3b2c22']) });
    st.vx.push(-262 + i * (LOOP / NV) + r() * 8); st.vv.push(0); st.vd.push(r() * 10);
  }
  T.vRoadY = function (k) { var v = V[k]; return T.roadY(st.vx[k] + v.len * 0.5); };
  // vehicles sit on the road at both ends: tilt by the slope between nose and tail (1:40 south approach, 1:60 north, the leaf camber)
  T.vAng = function (k) { var x = st.vx[k], L = V[k].len; return Math.atan2(T.roadY(x + L) - T.roadY(x), L); };
  T.vPt = function (k, dx, dy) { var x = st.vx[k], a = T.vAng(k), ca = cos(a), sa = sin(a); return [x + dx * ca - dy * sa, T.roadY(x) + dx * sa + dy * ca]; };
  /* scene-local pose: a cyclist pedalling a safety bicycle (feet go round the crank, hands on the bars). at = crank axle */
  if (!XS.poses.tbPedal) XS.poses.tbPedal = function (P, t, u, sp) { var a = -u / 0.95; P.hy = 0.36; P.hx = -0.035; P.lean = 0.3; P.fnx = 0.0 + 0.095 * cos(a); P.fny = 0.095 * sin(a) + 0.01; P.ffx = 0.0 - 0.095 * cos(a); P.ffy = -0.095 * sin(a) + 0.01; P.hnx = 0.27; P.hny = 0.46; P.hfx = 0.26; P.hfy = 0.45; };
  T.vHidden = function (k) { var x = st.vx[k] + V[k].len * 0.5; return (V[k].night && st.night > 0.5) || (Math.abs(x) < 34.6 && st.thN + st.thS > 0.01); };

  S.onUpdate(function (t, dt) {
    if (!(dt > 0)) return;
    var tau = T.tau(), k, fog = 1 - 0.4 * st.fog;
    for (k = 0; k < NV; k++) {
      var v = V[k], x = st.vx[k], lead = (k + NV - 1) % NV;
      var avail = ((x - st.vx[lead] - V[lead].len) % LOOP + LOOP) % LOOP - 1.6, vmax = v.v0 * fog * (x > 143 ? 0.85 : 1);
      if (st.closed) {                                 // the chains: abutment from the start, portal chain from t 30
        if (x > 133.6) avail = Math.min(avail, x - 134.6);
        else if (tau >= 30 && x > 35.2) avail = Math.min(avail, x - 35.8);
        else if (x < 35.2 && x > -36) vmax = Math.max(vmax, 3.0);     // already on the leaves: hurry off
      }
      var vt = clamp(Math.min(vmax, avail * 0.7), 0, vmax), vv = st.vv[k];
      vv += clamp(vt - vv, -1.6 * dt, 0.55 * dt); if (avail <= 0) vv = 0;
      st.vv[k] = vv; x -= vv * dt; st.vd[k] += vv * dt;
      if (x + v.len < LOOP0) x += LOOP;
      st.vx[k] = x;
    }
  });

  /* ---- drawing helpers, local origin = vehicle nose on the road, body extends to +x (vehicle faces left) ---- */
  function wh(g, x, y, r, a, col, far) {
    if (far && g.px > 5) K.wheel(g, x + 0.14, y + r, r, a + 0.13, { spokes: r > 0.5 ? 14 : 10, color: XS.col.shade(col || C.choc, -0.35), rim: r * 0.13 });   // r4: the far-side wheel, seen through the spokes (no more walkers inside the wheel)
    K.wheel(g, x, y + r, r, a, { spokes: r > 0.5 ? 14 : 10, color: col || C.choc, rim: r * 0.13 }); }
  function horse(g, x, y, d, col, h, abreast) {
    var ph = d / 2.1;
    if (abreast) T.horse(g, x + 0.3, y, { facing: -1, phase: ph + 0.25, moving: true, harness: true, h: h || 1.62, color: XS.col.shade(col, -0.3), rein: false });
    T.horse(g, x, y, { facing: -1, phase: ph, moving: true, harness: true, h: h || 1.62, color: col });
  }
  /* round 4: a proper hansom (origin = vehicle nose on the road, cab extends to +x, horse at x 0.2-2.1):
     shafts to the horse's tugs, a curved varnished body with side window and folding apron doors, the big wheels
     under the seat, the cabman's dickey seat high behind the roof, reins over the roof rail, and two side lamps. */
  T.hansomBody = function (g, x0, y, col, a, o) {
    o = o || {}; var px = g.px, edge = XS.col.shade(col, 0.45), dk = XS.col.shade(col, -0.25), X = function (u) { return x0 + u; };
    g.polyline([[X(1.0), y + 1.12], [X(2.45), y + 0.98], [X(3.35), y + 0.86]], { stroke: INK, lwWorld: 0.08, cap: 'round' }); g.polyline([[X(1.0), y + 1.12], [X(2.45), y + 0.98], [X(3.35), y + 0.86]], { stroke: dk, lwWorld: 0.05, cap: 'round' });   // shafts
    // body: floor, curved back, roof, front pillar, the swept "elbow" panel
    g.path(function (c) { c.moveTo(X(2.5), y + 0.86); c.lineTo(X(3.5), y + 0.86); c.bezierCurveTo(X(3.78), y + 1.2, X(3.8), y + 1.9, X(3.7), y + 2.36); c.lineTo(X(2.55), y + 2.44);
      c.quadraticCurveTo(X(2.45), y + 2.0, X(2.6), y + 1.62); c.bezierCurveTo(X(2.3), y + 1.5, X(2.25), y + 1.0, X(2.5), y + 0.86); c.closePath(); }, { fill: col, stroke: INK, lw: 'fine' });
    if (px > 5) {
      g.path(function (c) { c.moveTo(X(3.45), y + 0.95); c.bezierCurveTo(X(3.68), y + 1.25, X(3.7), y + 1.85, X(3.62), y + 2.28); c.lineTo(X(2.65), y + 2.35); }, { stroke: edge, lw: 'fine' });      // varnish highlight
      g.path(function (c) { c.moveTo(X(2.62), y + 1.55); c.bezierCurveTo(X(2.38), y + 1.45, X(2.36), y + 1.05, X(2.55), y + 0.95); c.lineTo(X(3.4), y + 0.95); }, { stroke: '#c9a338', lw: 'hair' });   // yellow lining
      g.rrect(X(3.05), y + 1.72, 0.42, 0.42, 0.12, { fill: '#9fb0b4', stroke: INK, lw: 'hair' });                                                   // side window
      g.rect(X(2.62), y + 1.62, 0.4, 0.7, { fill: '#000', alpha: 0.35 });                                                                         // open front, the fare's knees
      g.poly([X(2.38), y + 1.0, X(2.72), y + 1.0, X(2.8), y + 1.55, X(2.42), y + 1.58], { fill: dk, stroke: edge, lw: 'hair' });                       // folding apron doors
      g.rect(X(2.4), y + 0.48, 0.22, 0.05, { fill: INK }); g.line(X(2.5), y + 0.53, X(2.55), y + 0.86, { stroke: INK, lw: 'hair' });              // step
      g.rect(X(2.5), y + 2.44, 1.25, 0.05, { fill: dk, stroke: INK, lw: 'hair' });                                                               // roof with its rein rail
      g.line(X(2.55), y + 2.56, X(3.4), y + 2.56, { stroke: '#8a7a50', lw: 'hair' }); g.line(X(2.6), y + 2.49, X(2.6), y + 2.56, { stroke: '#8a7a50', lw: 'hair' });
    }
    // dickey seat behind and above the roof, on iron stays
    g.line(X(3.72), y + 1.7, X(3.98), y + 2.48, { stroke: INK, lw: 'fine' }); g.rect(X(3.6), y + 2.47, 0.5, 0.09, { fill: '#3b2c22', stroke: INK, lw: 'hair' });
    if (px > 5) { g.rect(X(3.38), y + 2.35, 0.3, 0.04, { fill: dk, stroke: INK, lw: 'hair' });                                                     // footboard on the roof
      g.polyline([[X(3.48), y + 2.85], [X(2.6), y + 2.58], [X(0.35), y + 1.55]], { stroke: '#2a2018', lw: 'hair' });                               // reins over the roof rail to the bit
      [[2.5, 2.0], [3.72, 2.1]].forEach(function (l, i) { K.lamp(g, X(l[0]), y + l[1], { type: 'lantern', size: 0.15, on: !!o.night, pool: 0 }); }); }
    wh(g, X(3.05), y, 0.72, a, '#c9a338');
  };
  function bench(g, x0, x1, y) { g.rect(x0, y, x1 - x0, 0.06, { fill: C.timber, stroke: INK, lw: 'hair' }); }
  var D = {
    bus: function (g, v, y, a, d) {
      horse(g, 1.15, y, d, v.hcol, 1.6, true);
      g.line(1.6, y + 1.05, 2.6, y + 0.95, { stroke: INK, lwWorld: 0.06 });
      g.rect(2.4, y + 0.75, 4.3, 1.75, { fill: v.col, stroke: INK, lw: 'fine' });
      if (g.px > 5) { for (var k = 0; k < 4; k++) g.rect(2.65 + k * 1.0, y + 1.45, 0.8, 0.75, { fill: '#c9d2cf', stroke: INK, lw: 'hair' }); g.rect(2.4, y + 0.75, 4.3, 0.35, { fill: '#000', alpha: 0.15 }); }
      g.rect(2.3, y + 2.5, 4.5, 0.45, { fill: '#e8dfc6', stroke: INK, lw: 'fine' });                      // plain advertisement board
      if (g.px > 8) g.rect(2.5, y + 2.58, 4.1, 0.29, { fill: v.i % 2 ? '#b7473a' : '#3d6a8c' });
      g.line(2.3, y + 3.2, 6.8, y + 3.2, { stroke: INK, lw: 'fine' }); if (g.px > 6) for (var q = 2.4; q < 6.9; q += 0.5) g.line(q, y + 2.95, q, y + 3.2, { stroke: INK, lw: 'hair' });
      bench(g, 2.9, 6.6, y + 3.0);
      g.path(function (c) { c.moveTo(6.7, y + 0.6); c.quadraticCurveTo(7.4, y + 1.6, 6.8, y + 2.95); }, { stroke: INK, lw: 'fine' });   // curved rear stair
      g.rect(2.05, y + 2.0, 0.55, 0.5, { fill: C.chocSh, stroke: INK, lw: 'hair' });                       // driver's box
      wh(g, 3.1, y, 0.45, a * 1.6, '#c9a338'); wh(g, 5.9, y, 0.72, a, '#c9a338');
    },
    hansom: function (g, v, y, a, d) {
      horse(g, 1.15, y, d, v.hcol, 1.62);
      T.hansomBody(g, 0, y, v.col, a, { night: st.night > 0.5 });
    },
    growler: function (g, v, y, a, d) {
      horse(g, 1.15, y, d, v.hcol, 1.55);
      g.line(1.55, y + 1.1, 2.4, y + 0.95, { stroke: INK, lwWorld: 0.05 });
      g.rrect(2.3, y + 0.85, 2.5, 1.5, 0.15, { fill: v.col, stroke: INK, lw: 'fine' });
      if (g.px > 5) { g.rect(2.55, y + 1.45, 0.8, 0.7, { fill: '#b9c4c4', stroke: INK, lw: 'hair' }); g.rect(3.75, y + 1.45, 0.8, 0.7, { fill: '#b9c4c4', stroke: INK, lw: 'hair' }); }
      K.crate(g, 2.6, y + 2.35, 1.0, 0.45, { color: '#6b4a2e' }); K.crate(g, 3.7, y + 2.35, 0.7, 0.35, { color: '#3d3b44' });
      g.rect(2.0, y + 1.65, 0.45, 0.4, { fill: C.chocSh, stroke: INK, lw: 'hair' });
      wh(g, 2.75, y, 0.45, a * 1.3, '#2a2a30'); wh(g, 4.3, y, 0.58, a, '#2a2a30');
    },
    dray: function (g, v, y, a, d) {
      horse(g, 1.2, y, d, '#3b2a20', 1.75, true);
      g.line(1.7, y + 1.15, 2.6, y + 1.0, { stroke: INK, lwWorld: 0.07 });
      g.rect(2.4, y + 1.0, 4.9, 0.28, { fill: v.col, stroke: INK, lw: 'fine' });
      for (var k = 0; k < 4; k++) K.barrel(g, 2.9 + k * 1.15, y + 1.28, 0.8, { color: 'oak' });
      if (g.px > 4) { K.barrel(g, 3.5, y + 2.08, 0.75, { color: 'oak' }); K.barrel(g, 4.7, y + 2.08, 0.75, { color: 'oak' }); }
      wh(g, 3.0, y, 0.5, a * 1.3, '#a8563c', true); wh(g, 6.5, y, 0.62, a, '#a8563c', true);
    },
    hay: function (g, v, y, a, d) {
      horse(g, 1.2, y, d, v.hcol, 1.72, true);
      g.line(1.7, y + 1.15, 2.6, y + 1.0, { stroke: INK, lwWorld: 0.07 });
      g.rect(2.4, y + 1.0, 5.1, 0.28, { fill: v.col, stroke: INK, lw: 'fine' });
      g.rrect(2.2, y + 1.28, 5.5, 2.75, 0.6, { fill: '#d8bd6a', stroke: INK, lw: 'fine' });
      if (g.px > 6) { var c = g.ctx; c.beginPath(); for (var q = 0; q < 26; q++) { var hx = 2.4 + XS.hash(q, v.seed) * 5.1, hy = y + 1.5 + XS.hash(v.seed, q) * 2.3; c.moveTo(hx, hy); c.lineTo(hx + 0.35, hy + 0.08); } g.paint({ stroke: '#a88d42', lw: 'hair' }); g.line(2.3, y + 3.9, 7.6, y + 3.9, { stroke: '#7a5a35', lw: 'fine' }); }
      wh(g, 3.0, y, 0.5, a * 1.3, null, true); wh(g, 6.6, y, 0.65, a, null, true);
    },
    van: function (g, v, y, a, d) {
      horse(g, 1.15, y, d, v.hcol, 1.62);
      g.line(1.55, y + 1.1, 2.4, y + 0.95, { stroke: INK, lwWorld: 0.05 });
      g.rect(2.3, y + 0.9, 3.3, 2.0, { fill: v.col, stroke: INK, lw: 'fine' }); g.rect(2.2, y + 2.85, 3.5, 0.12, { fill: INK });
      if (g.px > 6) { g.rect(2.5, y + 1.2, 2.9, 1.4, { fill: '#000', alpha: 0.12 }); g.rect(2.6, y + 1.3, 2.7, 1.2, { stroke: '#e4d6b0', lw: 'hair' }); }
      g.rect(1.95, y + 1.75, 0.45, 0.4, { fill: C.chocSh, stroke: INK, lw: 'hair' });
      wh(g, 2.8, y, 0.45, a * 1.4); wh(g, 4.9, y, 0.6, a);
    },
    milk: function (g, v, y, a, d) {
      horse(g, 1.0, y, d, '#9a8a74', 1.45);
      g.line(1.4, y + 1.0, 2.2, y + 0.75, { stroke: INK, lwWorld: 0.05 });
      g.rect(2.1, y + 0.55, 1.8, 0.2, { fill: '#2f5d45', stroke: INK, lw: 'fine' }); g.line(2.1, y + 0.75, 2.1, y + 1.2, { stroke: INK, lw: 'fine' }); g.line(3.9, y + 0.75, 3.9, y + 1.2, { stroke: INK, lw: 'fine' }); g.line(2.1, y + 1.2, 3.9, y + 1.2, { stroke: '#c9a338', lw: 'fine' });
      g.rrect(2.95, y + 0.75, 0.55, 0.85, 0.1, { fill: '#cfd3d6', stroke: INK, lw: 'fine' }); if (g.px > 6) g.rect(3.0, y + 1.25, 0.45, 0.05, { fill: '#c9a338' });
      wh(g, 3.0, y, 0.55, a, '#c9a338');
    },
    coal: function (g, v, y, a, d) {
      horse(g, 1.15, y, d, '#2d2622', 1.66);
      g.line(1.55, y + 1.12, 2.4, y + 0.95, { stroke: INK, lwWorld: 0.06 });
      g.poly([2.3, y + 0.85, 4.4, y + 0.85, 4.5, y + 1.75, 2.2, y + 1.75], { fill: v.col, stroke: INK, lw: 'fine' });
      g.path(function (c) { c.moveTo(2.3, y + 1.75); c.quadraticCurveTo(3.35, y + 2.45, 4.4, y + 1.75); c.closePath(); }, { fill: C.coal, stroke: INK, lw: 'hair' });
      if (g.px > 7) for (var q = 0; q < 5; q++) K.sack(g, 2.5 + q * 0.38, y + 1.75, 0.34, { color: '#3a3a3e' });
      wh(g, 3.35, y, 0.62, a, '#55483c', true);
    },
    coster: function (g, v, y, a, d) {
      T.horse(g, 0.8, y, { facing: -1, phase: d / 1.6, moving: true, harness: true, h: 1.1, color: '#8d877c' });
      g.line(1.1, y + 0.75, 1.9, y + 0.7, { stroke: INK, lwWorld: 0.04 });
      g.rect(1.8, y + 0.55, 1.7, 0.4, { fill: v.col, stroke: INK, lw: 'fine' });
      if (g.px > 5) { var cols = ['#c23a2b', '#6e9b3a', '#e0a22c', '#7a3d6e']; for (var q = 0; q < 8; q++) g.circle(1.95 + q * 0.19, y + 1.0 + (q % 2) * 0.07, 0.09, { fill: cols[q % 4], stroke: INK, lw: 'hair' }); }
      wh(g, 2.6, y, 0.4, a, '#c9a338');
    },
    bicycle: function (g, v, y, a, d) {
      var wa = -d / 0.35, ca = -d / 0.95, cx = 0.97, cy = y + 0.4, rr = 0.166;
      K.wheel(g, 0.4, y + 0.35, 0.35, wa, { spokes: 12, color: '#1e2230', rim: 0.03 }); K.wheel(g, 1.45, y + 0.35, 0.35, wa, { spokes: 12, color: '#1e2230', rim: 0.03 });
      if (g.px > 8) { g.line(cx, cy, 1.45, y + 0.35, { stroke: '#555a66', lw: 'hair' }); g.line(cx - rr * cos(ca), cy + rr * sin(ca), cx + rr * cos(ca), cy - rr * sin(ca), { stroke: INK, lw: 'fine' }); g.circle(cx, cy, 0.07, { fill: '#3a3f4a', stroke: INK, lw: 'hair' }); g.rect(0.92, y + 0.98, 0.22, 0.06, { fill: '#3b2c22' }); }
      g.polyline([[0.4, y + 0.35], [0.62, y + 0.95], [1.05, y + 0.95], [1.45, y + 0.35], [0.95, y + 0.4], [0.62, y + 0.95]], { stroke: INK, lw: 'fine' });
      g.line(0.95, y + 0.4, 1.0, y + 1.0, { stroke: INK, lw: 'fine' }); g.line(0.62, y + 0.95, 0.55, y + 1.15, { stroke: INK, lw: 'fine' });
    }
  };
  S.mid({ z: 54, name: 'road traffic', bbox: [-285, 3, 300, 16] }, function (g) {
    for (var k = 0; k < NV; k++) {
      var v = V[k], x = st.vx[k]; if (T.vHidden(k)) continue;
      if (!g.vis(x - 0.5, 3, x + v.len + 0.5, 14)) continue;
      var y = T.vRoadY(k), d = st.vd[k];
      if (g.px < 2.2) { g.rect(x + 1.8, y + 0.6, v.len - 1.8, 1.6, v.col); continue; }
      g.push().translate(x, T.roadY(x)).rotate(T.vAng(k)); D[v.type](g, v, 0, -d / 0.6, d); g.pop();
    }
  });
  /* ---- the people on the vehicles (followable) ---- */
  function vp(k, dx, dy, o) {
    if (!o.at) o.at = function () { return T.vPt(k, dx, dy); };
    o.facing = -1; o.z = o.z || 56; o.minPx = o.minPx || 3;
    var h0 = o.hidden; o.hidden = function (t) { return T.vHidden(k) || (h0 ? h0(t) : false); };
    return S.person(o);
  }
  var NS = XS.rand(77);
  V.forEach(function (v, k) {
    var walk = function () { return { pose: st.vv[k] > 0.05 ? 'walk' : 'stand', u: st.vd[k] }; };
    if (v.type === 'bus') {
      vp(k, 2.3, 2.0, { role: 'Bus driver', costume: CO.victGent(600 + k, { garment: 'longcoat', garmentColor: '#3b3328', hat: 'bowler' }), pose: 'sit', note: 'Reins in one hand, whip in its socket; the horses know the route better than he does.' });
      vp(k, 6.9, 0.55, { role: 'Conductor', costume: CO.victWorker(610 + k, { hat: 'bowler' }), pose: 'stand', note: 'Riding the back step and calling the fares: a penny to the Borough.' });
      for (var q = 0; q < 5; q++) vp(k, 3.15 + q * 0.75, 2.55, { role: 'Outside passenger', costume: CO.mix(['victGent', 'victLady', 'victWorker', 'victGent', 'victBoy'], 620 + k * 7 + q), pose: q === 2 ? 'sit+read' : 'sit', minPx: 4, note: 'On the garden seats on the roof: cheaper than inside, and the best view of the river.' });
    } else if (v.type === 'hansom') {
      vp(k, 3.85, 2.12, { role: 'Cabman', costume: CO.victGent(640 + k, { hat: 'tophat', garment: 'longcoat', garmentColor: '#2c2a26' }), pose: 'sit', note: 'Perched up behind the cab, talking to his fare through the trap in the roof.' });
      // S13: the hansom fare. Queued at the chain he leans out and points; when the barque comes through he climbs down,
      // walks up to the chain to watch with the crowd, and hurries back as the leaves come down (late for his train).
      (function (k) {
        var fx = function () { return 36.25 + (k % 3) * 0.3; };
        var ph = function () { var tau = T.tau(), x = st.vx[k]; if (tau < 0 || x < 35 || x > 75 || st.vv[k] > 0.05) return 0; return tau < 118 ? 1 : tau < 262 ? 2 : 0; };
        var fp = vp(k, 2.85, 1.0, { role: 'Fare',
          at: function () {
            if (ph() !== 2) return T.vPt(k, 2.85, 1.0);
            var tau = T.tau(), seat = T.vPt(k, 2.4, 0), cx = fx(), u = clamp(tau < 126 ? (tau - 118) / 8 : tau > 252 ? 1 - (tau - 252) / 10 : 1, 0, 1), x = seat[0] + (cx - seat[0]) * u;
            return [x, T.roadY(x)];
          }, costume: CO.mix(['victGent', 'victLady'], 650 + k), z: 55,
          pose: function () { var p = ph(), tau = T.tau(); if (p === 1) return { pose: 'sit+point', facing: -1 }; if (p !== 2) return { pose: 'sit', facing: -1 };
            if (tau < 126) return { pose: 'walk', u: tau * 1.6, facing: -1 }; if (tau > 252) return { pose: 'walk', u: tau * 1.9, facing: 1 }; return { pose: ((tau / 9) | 0) % 3 === 0 ? 'talk' : 'pointUp', facing: -1 }; },
          note: function () { var p = ph(); return p === 2 ? 'Got down to watch the ship come through: he has told the cabman he will pay double if they still catch the 4.15.' : st.closed ? 'Leaning out to see the ship that is holding everybody up.' : 'Late for a train at London Bridge.'; } });
      })(k);
    } else if (v.type === 'growler') vp(k, 2.2, 1.8, { role: 'Growler driver', costume: CO.victWorker(660 + k, { hat: 'bowler', garment: 'longcoat', garmentColor: '#4a3d30' }), pose: 'sit', note: 'A four-wheeler: slower than a hansom but it takes the luggage.' });
    else if (v.type === 'dray' || v.type === 'van') vp(k, 2.2, v.type === 'van' ? 1.75 : 1.28, { role: v.type === 'dray' ? 'Drayman' : 'Van driver', costume: CO.victWorker(670 + k, { hat: 'cap', hatColor: '#9c2b22', garment: 'apron', garmentColor: '#6b4a2e' }), pose: 'sit', note: v.type === 'dray' ? 'Brewer\'s dray down from the Anchor Brewhouse with full barrels.' : 'Parcels for the railway goods depot.' });
    else if (v.type === 'hay') vp(k, -0.5, 0, { role: 'Carter', costume: CO.farmer(680 + k), pose: walk, z: 53, note: 'Walking at the leader\'s head with a load of Kentish hay for the City stables.' });
    else if (v.type === 'coal') vp(k, -0.4, 0, { role: 'Coal carman', costume: T.cos.stoker(690 + k), pose: walk, z: 53, carry: 'coalbag', carryHow: 'back', note: 'Leading his horse; he will drop a ton at a merchant\'s in the Minories.' });
    else if (v.type === 'milk') vp(k, 3.2, 0.75, { role: 'Milkman', costume: CO.victWorker(700 + k, { garment: 'apron', garmentColor: '#e8e4d8' }), pose: 'stand', note: 'Standing on the float, reins in hand, churns rattling.' });
    else if (v.type === 'coster') vp(k, 1.9, 0.95, { role: 'Costermonger', costume: CO.victWorker(710 + k, { hat: 'cap', sash: '#c23a2b' }), pose: 'sit', note: 'Apples and oranges for Petticoat Lane.' });
    else if (v.type === 'bicycle') vp(k, 0.97, 0.4, { role: 'Cyclist', costume: CO.mix(['victGent', 'victBoy', 'victLady'], 720 + k), pose: function () { return { pose: 'tbPedal', u: st.vd[k] }; }, note: 'A safety bicycle: the new craze of the 1890s.' });
  });

  /* ======================================= FOOTWAY PEDESTRIANS ======================================= */
  var FW = T.ROADPTS.map(function (p) { return [p[0], p[1] + 0.15]; });     // the footway stands a kerb (6 in) above the road, behind the traffic
  FW[0][0] = -268; FW[FW.length - 1][0] = 288; FW[FW.length - 1][1] = T.roadY(288) + 0.15;
  var fwRev = FW.slice().reverse();
  var pedCos = ['victGent', 'victGent', 'victLady', 'victLady', 'victWorker', 'victWorker', 'victWorker', 'victBoy', 'child', 'edwLady', 'victGent', 'bobby'];
  var pedNotes = ['Crossing to the docks on the north bank.', 'A clerk going home to Bermondsey.', 'Taking the air on the new bridge.', 'Off to the Tower to see the ravens.', 'A docker between ships.', 'Going to work at the brewery.'];
  T.onLeafClosed = function (x) { var tau = T.tau(); return tau >= 44 && tau < 279 && Math.abs(x) < 35.6; };
  var pr = XS.rand(808);
  for (i = 0; i < 46; i++) (function (i) {
    var cn = pedCos[i % pedCos.length], p, sp = 1.05 + pr() * 0.45;
    p = S.walker({ role: cn === 'bobby' ? 'City constable' : 'Pedestrian', costume: CO[cn](800 + i), route: i % 2 ? FW : fwRev, mode: 'pingpong', speed: sp, z: 44, minPx: 3,
      offset: pr() * 1000, carry: i % 9 === 3 ? 'basket' : i % 11 === 5 ? 'bag' : undefined, note: pedNotes[i % pedNotes.length],
      hidden: function () { return T.onLeafClosed(p.st.x) || (st.night > 0.5 && i % 3); } });
  })(i);
  // the crowd that collects at the chains while the bridge is up
  for (i = 0; i < 22; i++) (function (i) {
    var s = i % 2 ? 1 : -1, k = (i / 2) | 0, x = s * (37.0 + k * 0.85 + XS.hash(i, 3) * 0.4), y = T.roadY(x), t0 = 46 + k * 7;
    S.person({ role: 'Waiting for the bridge', costume: CO.mix(['victGent', 'victLady', 'victWorker', 'victBoy', 'victGent'], 880 + i), at: [x, y], facing: -s, z: 45, minPx: 3,
      pose: function (t) { return (k + (t | 0)) % 9 === 0 ? 'pointUp' : k % 3 === 1 ? 'talk' : k % 4 === 2 ? 'point' : 'stand'; },
      hidden: function () { var tau = T.tau(); return tau < t0 || tau > 279; }, note: 'Waiting at the chain while the leaves are up; most think the walk over the top is not worth 200 steps.' });
  })(i);

  /* ======================================= RIVER CRAFT ======================================= */
  T.depth = function (z) { var s = 250 / (250 + z), td = st.tide; return { s: s, wl: td + (6 - td) * (1 - s) * 0.35 }; };
  T.craftAlpha = function (z) { return z < 0 ? (0.35 + 0.65 * clamp((z + 48) / 22, 0, 1)) * clamp((z + 64) / 10, 0, 1) * (1 - 0.85 * st.fog * clamp(-z / 40, 0, 1)) : 1 - 0.85 * st.fog * clamp(z / 80, 0, 1); };
  var shipTint = function (c, s) { return mixc(c, '#b4b8b0', clamp((1 - s) * 0.9, 0, 0.75)); };
  T.barqueZ = function () { var tau = T.tau(); if (tau < 0 || tau > 215) return null; return XS.seq(tau, [[0, 600], [118, 262, 'out'], [205, -62, 'linear'], [215, -90]]); };
  function crew(g, x, y, sc, pose, seed, face) { if (sc * 1.75 * g.px < 2.2) return; K.person(g, x, y, { costume: T.crewCos[seed % T.crewCos.length], pose: pose, facing: face || 1, t: g.t + seed, scale: sc, seed: seed }); }
  T.crewCos = [0, 1, 2, 3, 4, 5].map(function (k) { return CO.victWorker(900 + k, { top: k % 2 ? '#2d3a5a' : '#3a4560', hat: k === 3 ? 'bowler' : 'cap', hatColor: '#262b3a' }); });
  /* bow view of the barque, drawn round (x, wl) at scale s */
  function barque(g, xs, z, sway) {
    var d = T.depth(z), s = d.s, x = xs * s, wl = d.wl, hw = 5.6 * s, k, n = st.night;
    g.push().translate(x, wl).rotate(sway).scale(s, s);
    var hull = shipTint('#1f2128', s), spar = shipTint('#c7b48a', s), rig = shipTint('#3b3328', s), sail = shipTint('#ece4cf', s);
    // shrouds and stays first (behind the masts)
    var masts = [[-0.9, 39.5], [0, 40.0], [0.9, 37.0]], yards = [[14.5, 12.5], [20.5, 10.8], [26.8, 8.6], [32.4, 6.4], [36.5, 4.6]];
    var c = g.ctx; c.beginPath();
    for (k = 0; k < 3; k++) { var mx = masts[k][0]; c.moveTo(-hw + 0.3, 4.4); c.lineTo(mx, 13.8); c.moveTo(hw - 0.3, 4.4); c.lineTo(mx, 13.8); c.moveTo(-3.8, 14.2); c.lineTo(mx, 26.3); c.moveTo(3.8, 14.2); c.lineTo(mx, 26.3); }
    for (k = 0; k < 4; k++) { c.moveTo(-yards[k][1], yards[k][0]); c.lineTo(0, yards[k + 1][0] + 0.8); c.moveTo(yards[k][1], yards[k][0]); c.lineTo(0, yards[k + 1][0] + 0.8); }
    c.moveTo(0, 39.5); c.lineTo(0, 5.5);                       // forestay, end on
    g.paint({ stroke: rig, lwWorld: 0.06, minLw: 0.4 });
    for (k = 0; k < 3; k++) K.bar(g, [[masts[k][0], 4], [masts[k][0] * 0.8, masts[k][1]]], 0.55 - k * 0.06, spar, { hi: false });
    for (k = 0; k < 5; k++) { var yy = yards[k][0], hwid = yards[k][1]; K.bar(g, [[-hwid, yy], [hwid, yy]], 0.32, spar, { hi: false });
      g.rrect(-hwid * 0.9, yy + 0.08, hwid * 1.8, 0.62 - k * 0.06, 0.28 - k * 0.03, { fill: sail, stroke: INK, lw: 'fine' });       // r4: furled sails as fat rolls on the yards
      if (g.px * s > 6) { c.beginPath(); for (var q = -hwid * 0.8; q < hwid * 0.85; q += 1.4) { c.moveTo(q, yy + 0.06); c.lineTo(q + 0.15, yy + 0.7 - k * 0.06); } g.paint({ stroke: rig, lw: 'hair' }); } }   // gaskets
    for (k = 0; k < 3; k++) g.rect(-1.2, 13.2 + k * 0.08 + (k ? 7 + k * 5 : 0), 2.4, 0.35, { fill: rig, stroke: INK, lw: 'hair' });    // tops and crosstrees
    // black ball at the fore-yardarm (asking for the bridge)
    var tau = T.tau(); if (tau < 205 && n < 0.5) { g.line(-12, 14.5, -12, 13.3, { stroke: rig, lwWorld: 0.05 }); g.circle(-12, 13.0, 0.3, { fill: '#111318', stroke: INK, lw: 'hair' }); }
    // hull: bow view, black with a white strake, figurehead and bowsprit end-on
    g.poly([-hw, 4.6, hw, 4.6, hw * 0.96, 1.0, hw * 0.78, -0.4, -hw * 0.78, -0.4, -hw * 0.96, 1.0], { fill: hull, stroke: INK, lw: 'obj' });
    g.rect(-hw * 0.97, 3.2, hw * 1.94, 0.35, shipTint('#e9e4d6', s)); if (g.px * s > 3) { for (k = -4; k <= 4; k++) g.rect(k * 1.1 - 0.25, 3.25, 0.5, 0.25, hull); }
    g.rect(-hw, 4.6, 2 * hw, 0.9, { fill: shipTint('#2b2d33', s), stroke: INK, lw: 'fine' });     // bulwark
    var rail = shipTint('#a07c4f', s);
    g.rect(-hw - 0.05, 5.45, 2 * hw + 0.1, 0.16, { fill: rail, stroke: INK, lw: 'hair' });            // r4: bulwark rail and stanchions
    if (g.px * s > 5) { c.beginPath(); for (k = -5; k <= 5; k++) { c.moveTo(k * hw / 5.5, 4.62); c.lineTo(k * hw / 5.5, 5.45); } g.paint({ stroke: shipTint('#1a1b20', s), lw: 'hair' }); }
    // hawse pipes with the cables running out of them, catheads with the anchors catted and fished
    [-1, 1].forEach(function (e) {
      g.ellipse(e * 1.35, 3.9, 0.28, 0.2, { fill: shipTint('#5a5c62', s), stroke: INK, lw: 'hair' }); g.ellipse(e * 1.35, 3.9, 0.16, 0.11, '#0c0d10');
      if (e < 0) g.polyline([[e * 1.35, 3.8], [e * 1.5, 2.6], [e * 1.7, 1.4]], { stroke: shipTint('#4a4c52', s), lwWorld: 0.12, minLw: 0.6 });
      K.bar(g, [[e * (hw - 0.7), 5.2], [e * (hw + 0.8), 5.5]], 0.32, shipTint('#3b3328', s), { hi: false });                   // cathead
      g.line(e * (hw + 0.6), 5.4, e * (hw + 0.6), 4.3, { stroke: rig, lwWorld: 0.05 });
      if (g.px * s > 3) K.anchor(g, e * (hw + 0.6), 2.6, 1.8, { color: shipTint('#2b2d33', s) });
    });
    // stem, scroll head and figurehead under the bowsprit
    g.poly([-0.35, 5.0, 0.35, 5.0, 0.18, 1.6, -0.18, 1.6], { fill: shipTint('#d6c08a', s), stroke: INK, lw: 'hair' });
    g.path(function (c2) { c2.moveTo(0, 5.6); c2.quadraticCurveTo(0.55, 5.1, 0.25, 4.5); c2.quadraticCurveTo(0, 4.0, -0.25, 4.5); c2.quadraticCurveTo(-0.55, 5.1, 0, 5.6); c2.closePath(); }, { fill: shipTint('#efe8d8', s), stroke: INK, lw: 'hair' });   // figurehead, a white lady
    if (g.px * s > 6) { g.circle(0, 5.75, 0.2, { fill: shipTint('#efe8d8', s), stroke: INK, lw: 'hair' }); g.arc(0.38, 4.2, 0.22, 0, Math.PI * 1.5, { stroke: shipTint('#c9a338', s), lw: 'fine' }); g.arc(-0.38, 4.2, 0.22, Math.PI, Math.PI * 2.5, { stroke: shipTint('#c9a338', s), lw: 'fine' }); }   // trailboard scrolls
    // bowsprit and jib-boom coming straight at us: tapering, foreshortened, the near end bigger; dolphin striker and martingale below
    g.poly([-0.36, 5.4, 0.36, 5.4, 0.5, 6.5, -0.5, 6.5], { fill: spar, stroke: INK, lw: 'fine' });                 // bowsprit, steeved up at us
    g.ellipse(0, 6.5, 0.5, 0.3, { fill: shipTint('#a8966c', s), stroke: INK, lw: 'fine' });                          // its cap
    g.poly([-0.2, 6.55, 0.2, 6.55, 0.3, 7.25, -0.3, 7.25], { fill: spar, stroke: INK, lw: 'hair' }); g.ellipse(0, 7.25, 0.3, 0.17, { fill: shipTint('#a8966c', s), stroke: INK, lw: 'hair' });   // jib-boom beyond it, nearer still
    g.line(0, 6.4, 0, 4.4, { stroke: rig, lwWorld: 0.08, minLw: 0.5 }); g.line(0, 4.4, -0.3, 7.2, { stroke: rig, lwWorld: 0.035, minLw: 0.4 }); g.line(0, 4.4, 0.3, 7.2, { stroke: rig, lwWorld: 0.035, minLw: 0.4 });   // dolphin striker, martingales
    c.beginPath(); for (k = 0; k < 3; k++) { c.moveTo(masts[k][0] * 0.8, masts[k][1] - 1 - k * 3); c.lineTo(0, 7.2); } c.moveTo(-3.8, 14.2); c.lineTo(-0.3, 7.2); c.moveTo(3.8, 14.2); c.lineTo(0.3, 7.2); g.paint({ stroke: rig, lwWorld: 0.05, minLw: 0.4 });   // fore stays and jib stays to the boom
    if (n > 0.4) { g.circle(-hw - 0.2, 6.0, 0.35, '#2fbf6a'); g.circle(hw + 0.2, 6.0, 0.35, '#e0392b'); if (tau < 205) { g.circle(-12, 14.0, 0.4, '#e0392b'); g.circle(-12, 12.9, 0.4, '#e0392b'); } }
    // crew: on the fore-yard footropes, at the catheads, the pilot and the captain
    if (g.px * s > 4) {
      for (k = 0; k < 4; k++) crew(g, -9 + k * 1.3 + (k > 1 ? 9.5 : 0), 13.6, 1, k === 1 && tau > 160 ? 'wave' : 'reach', k, k < 2 ? 1 : -1);
      crew(g, -3.2, 5.5, 1, 'haul', 4); crew(g, 3.0, 5.5, 1, 'lookout', 5, -1); crew(g, 1.6, 5.5, 1, tau > 150 ? 'pointUp' : 'stand', 3, -1);
      crew(g, -0.9, 5.6, 1, 'reach', 2, 1);                                                                             // r4: at the knightheads with a heaving line
      if (g.px * s > 8) { g.path(function (c2) { c2.moveTo(-0.55, 6.9); c2.quadraticCurveTo(-0.2, 7.6, 0.3, 6.4); }, { stroke: '#cdb88a', lwWorld: 0.04 }); g.ellipse(-1.15, 6.2, 0.18, 0.1, { stroke: '#cdb88a', lwWorld: 0.04 }); }
    }
    g.pop();
    // r4: the tow hawser from her bow to the tug ahead (nearer the viewer), sagging into the water
    if (tau < 200) { var tz = z - 70, d2 = T.depth(Math.max(tz, -60)), bx = x + 1.35 * s, by = wl + 3.9 * s, tx = 1.5 * d2.s, ty = d2.wl + 1.6 * d2.s;
      g.path(function (c2) { c2.moveTo(bx, by); c2.quadraticCurveTo((bx + tx) / 2, Math.min(by, ty) - 1.2 * s, tx, ty); }, { stroke: shipTint('#6a5a40', s), lwWorld: 0.12 * Math.max(s, d2.s), minLw: 0.5 }); }
  }
  function tugBow(g, xs, z, smokeOn) {
    var d = T.depth(z), s = d.s;
    g.push().translate(xs * s, d.wl).scale(s, s);
    g.poly([-2.4, 2.2, 2.4, 2.2, 2.2, 0.4, 1.6, -0.5, -1.6, -0.5, -2.2, 0.4], { fill: shipTint('#1f2128', s), stroke: INK, lw: 'obj' });
    g.rect(-1.6, 2.2, 3.2, 1.6, { fill: shipTint('#d9c9a2', s), stroke: INK, lw: 'fine' }); g.rect(-0.55, 3.8, 1.1, 4.2, { fill: shipTint('#d9c9a2', s), stroke: INK, lw: 'fine' }); g.rect(-0.55, 7.2, 1.1, 0.8, shipTint('#1f2128', s));
    g.line(1.5, 3.8, 1.3, 10.5, { stroke: INK, lw: 'fine' });
    if (st.night > 0.4) g.circle(1.3, 10.6, 0.3, '#fff3c0');
    g.pop();
  }
  /* beyond the cut: barque and her tow tug (under band, behind the piers) */
  S.under({ z: -50, name: 'barque', bbox: [-40, -2, 40, 52] }, function (g) {
    var z = T.barqueZ(); if (z == null || z < 0) return;
    var tz = z - 70; g.alpha(T.craftAlpha(z));
    if (tz > 0) tugBow(g, 1.5, tz);
    barque(g, 0, z, 0.007 * sin(g.t * 0.6)); g.alpha(1);
  });
  S.fx({ z: -3, name: 'barque near', bbox: [-40, -2, 40, 52] }, function (g) {
    var z = T.barqueZ(); if (z == null) return;
    var tz = z - 70; if (tz < 0 && tz > -60) { g.alpha(T.craftAlpha(tz)); tugBow(g, 1.5, tz); }
    if (z < 0) { g.alpha(T.craftAlpha(z)); barque(g, 0, z, 0.007 * sin(g.t * 0.6)); } g.alpha(1);
  });
  T.plume({ name: 'tow tug smoke', band: 'under', z: -49, at: function () { var z = T.barqueZ(), tz = z == null ? 600 : z - 70, d = T.depth(Math.max(tz, -59)); return [1.5 * d.s, d.wl + 8 * d.s]; }, rate: 0.9, life: 10, size: 0.5, grow: 0.16, wind: function (t) { return T.wind(t); }, color: '#5a585c', alpha: 0.8, bbox: [-30, 0, 40, 40], on: function () { var z = T.barqueZ(); return z != null && z - 70 > -50; } });

  /* ---- Thames sailing barge "shooting" the bridge with her gear lowered (story S12, 200 s loop) ---- */
  T.bargeZ = function (t) { return XS.seq(XS.loop(t, 200) * 200, [[0, 420], [70, 250], [110, 120], [160, -30], [175, -70], [200, -70]]); };
  function spritsail(g, xs, z, t) {
    var d = T.depth(z), s = d.s, k = XS.loop(t, 200) * 200, ang = XS.seq(k, [[0, 90], [70, 90], [100, 8, 'inOut'], [150, 8], [185, 60, 'inOut'], [200, 90]]) * PI / 180, h = 22 * sin(ang), rust = shipTint('#a5532f', s), tan = shipTint('#8d4a2c', s);
    g.push().translate(xs * s, d.wl).scale(s, s);
    if (h > 1.5) { g.poly([-0.2, 2.2, 0.2, 2.2, 0.2, 2.2 + h * 0.88, 3.6, 2.2 + h * 0.75, 4.2, 2.6], { fill: rust, stroke: INK, lw: 'fine' }); g.poly([-0.2, 2.6 + h * 0.45, -0.2, 2.4, -2.6, 2.4], { fill: tan, stroke: INK, lw: 'hair' });
      if (g.px * s > 2.5) {    // r4: cloths, brails gathered to the mast, the sprit, the mainsheet to the horse
        var c = g.ctx, q; c.beginPath(); for (q = 1; q < 6; q++) { var u = q / 6; c.moveTo(0.2 + u * 4.0, 2.2 + u * 0.4); c.lineTo(0.2 + u * 3.4, 2.2 + h * (0.88 - 0.13 * u)); } g.paint({ stroke: tan, lw: 'hair' });
        c.beginPath(); for (q = 1; q <= 4; q++) { var yb = 2.2 + h * q / 5.2; c.moveTo(0.2, yb + 0.6); c.quadraticCurveTo(1.6, yb - 0.2, 0.2 + 3.6 * (yb - 2.2) / (h * 0.75) * 0.95, yb - 0.1); } g.paint({ stroke: shipTint('#e2cfa8', s), lw: 'hair' });
        K.bar(g, [[0.15, 2.2 + h * 0.08], [3.7, 2.2 + h * 0.77]], 0.2, shipTint('#b39a6a', s), { hi: false });                                 // sprit
        g.line(0.1, 2.2 + h * 0.85, 3.6, 2.2 + h * 0.77, { stroke: shipTint('#3b3328', s), lw: 'hair' });                                        // stanliff
        g.polyline([[4.2, 2.6], [3.2, 2.35], [2.2, 2.25]], { stroke: shipTint('#3b3328', s), lw: 'hair' }); g.line(1.6, 2.25, 3.0, 2.25, { stroke: shipTint('#3b3328', s), lwWorld: 0.08, minLw: 0.6 });   // mainsheet block on the horse
        g.line(0, 2.2 + h, -0.2, 2.2 + h * 1.08, { stroke: shipTint('#3b3328', s), lwWorld: 0.1, minLw: 0.5 }); g.poly([-0.2, 2.2 + h * 1.08, -0.2, 2.2 + h * 1.0, -1.1, 2.2 + h * 1.04], { fill: shipTint('#c23a2b', s) });   // vane
      } }
    K.bar(g, [[0, 2.0], [0, 2.2 + h]], 0.28, shipTint('#c7b48a', s), { hi: false });
    g.poly([-3.2, 2.2, 3.2, 2.2, 3.0, 0.2, -3.0, 0.2], { fill: shipTint('#2b2622', s), stroke: INK, lw: 'obj' });
    g.rect(-3.5, 0.3, 0.3, 2.0, shipTint('#3b3328', s)); g.rect(3.2, 0.3, 0.3, 2.0, shipTint('#3b3328', s));         // leeboards
    if (g.px * s > 4) { crew(g, -1.2, 2.2, 1, ang < 1.4 && ang > 0.2 ? 'turn' : 'steer', 2, 1); crew(g, 1.6, 2.2, 1, ang < 1.4 && ang > 0.2 ? 'haul' : 'stand', 5, -1); K.dog(g, 2.6, 2.2, { facing: -1 }); }
    g.pop();
  }
  S.under({ z: -52, name: 'sailing barge', bbox: [-30, -3, 10, 30] }, function (g, t) { var z = T.bargeZ(t); if (z <= 0) return; g.alpha(T.craftAlpha(z)); spritsail(g, -16, z, t); g.alpha(1); });
  S.fx({ z: -4, name: 'sailing barge near', bbox: [-30, -3, 10, 30] }, function (g, t) { var z = T.bargeZ(t); if (z > 0 || z < -60) return; g.alpha(T.craftAlpha(z)); spritsail(g, -16, z, t); g.alpha(1); });

  /* ---- the standby tug: moored off the south foreshore in front of the cut, steams out to the opening for a lift ---- */
  T.tugX = function () { var tau = T.tau(); return tau < 0 ? 112 : XS.seq(tau, [[0, 112], [12, 112], [45, 22, 'inOut'], [280, 22], [300, 60, 'in']]); };
  S.fx({ z: -2, name: 'standby tug', bbox: [-10, -6, 130, 14] }, function (g) {
    var x = T.tugX(), y = st.tide + 0.08 * sin(g.t * 0.8), tau = T.tau(), dir = tau > 12 && tau < 45 ? -1 : 1;
    g.alpha(0.72);
    g.push().translate(x, y); if (dir < 0) g.scale(-1, 1);
    // r4: the hull below the waterline is not drawn as a dark wedge through the water and the foreshore: only a faint water-tinted ghost
    g.poly([10.6, 0.0, 9, -1.6, -9.5, -1.6, -11, 0.0], { fill: '#4d5240', alpha: 0.35 });
    g.push(); g.clipRect(-12, 0, 24.5, 14);
    g.poly([-11, 1.8, 9.5, 1.8, 11.2, 2.3, 10.6, 0.6, 9, -1.6, -9.5, -1.6, -11, 0.2], { fill: '#24262d', stroke: INK, lw: 'obj' });
    g.pop(); g.line(-11, 0, 10.6, 0, { stroke: '#e2dcc4', lw: 'fine' });
    g.rect(-10.5, 1.5, 20.5, 0.22, '#e9e4d6');
    g.rect(-3.5, 1.8, 7.5, 1.9, { fill: '#d9c9a2', stroke: INK, lw: 'fine' }); g.rect(1.6, 3.7, 2.6, 1.3, { fill: '#d9c9a2', stroke: INK, lw: 'fine' });
    if (g.px > 5) for (var k = 0; k < 4; k++) g.circle(-2.6 + k * 1.5, 2.8, 0.25, { fill: '#b8c4c6', stroke: INK, lw: 'hair' });
    g.rect(-1.4, 3.7, 1.0, 4.5, { fill: '#d9c9a2', stroke: INK, lw: 'fine' }); g.rect(-1.4, 7.4, 1.0, 0.8, '#1f2128');
    g.line(5.5, 1.8, 5.2, 9.5, { stroke: INK, lw: 'fine' }); g.line(-7.0, 1.8, -7.0, 2.6, { stroke: INK, lw: 'fine' }); g.arc(-7.0, 2.6, 0.4, 0, PI, { stroke: INK, lw: 'fine' });   // mast, towing hook
    if (g.px > 6) for (k = 0; k < 6; k++) g.circle(-9 + k * 3.4, 1.3, 0.28, { fill: '#a07c4f', stroke: INK, lw: 'hair' });   // rope fenders
    if (g.px > 4) { crew(g, 2.6, 5.0, 1, 'steer', 1, 1); crew(g, -6.2, 1.8, 1, tau > 40 && tau < 60 ? 'haul' : 'stand', 4, -1); }
    g.pop(); g.alpha(1);
  });
  T.plume({ name: 'standby tug smoke', band: 'under', z: -20, at: function () { var tau = T.tau(), dir = tau > 12 && tau < 45 ? -1 : 1; return [T.tugX() - 0.9 * dir, st.tide + 8.4]; }, rate: 0.9, life: 9, size: 0.4, grow: 0.14, wind: function (t) { return T.wind(t); }, color: '#7a787c', alpha: 0.6, bbox: [-10, 0, 140, 40], minPx: 2.5 });

  /* ---- watermen and the Thames Police galley crossing (side-on, beyond the cut) ---- */
  function rowboat(g, x, y, dir, len, col, n, seed, t) {
    g.push().translate(x, y); if (dir < 0) g.scale(-1, 1);
    g.path(function (c) { c.moveTo(-len / 2, 0.55); c.lineTo(len / 2, 0.65); c.quadraticCurveTo(len / 2 - 0.3, -0.25, len / 2 - 1.2, -0.25); c.lineTo(-len / 2 + 0.4, -0.25); c.closePath(); }, { fill: col, stroke: INK, lw: 'fine' });
    var ph = XS.loop(t, 2.4, seed * 0.1), oa = sin(ph * PI * 2) * 0.5;
    for (var k = 0; k < n; k++) { var px = -len / 2 + 1.6 + k * 1.2; if (g.px > 3) { g.line(px + 0.3, 0.75, px + 0.3 + cos(oa) * 2.2, 0.6 - 0.5 - sin(oa) * 0.3, { stroke: '#a07c4f', lw: 'fine' }); K.person(g, px, 0.2, { costume: T.crewCos[(seed + k) % 6], pose: 'row', facing: -1, t: t, seed: seed + k }); } }
    g.pop();
  }
  S.under({ z: -45, name: 'rowing boats', bbox: [-135, -8, 135, 4], minPx: 2.5 }, function (g, t) {
    var td = st.tide, x1 = -120 + XS.loop(t, 260) * 240, x2 = 110 - XS.loop(t, 190, 0.4) * 230;
    if (Math.abs(x1) < 125 && T.bedY(x1) < td - 0.4) rowboat(g, x1, td - 0.1, 1, 7.5, '#2c3a52', 3, 30, t);
    if (Math.abs(x2) < 125 && T.bedY(x2) < td - 0.4) rowboat(g, x2, td - 0.1, -1, 5.2, '#7a5a35', 1, 40, t);
  });
});
