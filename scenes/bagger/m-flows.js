/* BAGGER part (round 2): power path (M6), grease pulse (M7), bench-conveyor shifting crawler (M11), the
   "three weeks later" card of A1/A2 (dossier A2 note), and small animated details.
   All dynamic; reads geometry from XS.sc_bagger. */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, K = XS.kit, INK = C.ink, sin = Math.sin, cos = Math.cos, max = Math.max, min = Math.min;
  function labelsOn() { return S.labelsOn ? S.labelsOn() : !!(S.ui && S.ui.labels); }   // engine round-2 UI state (was a peek at XS.rt)

  /* ---- M6: the power path, a quiet yellow dash when labels are on.
     kiosk -> trailing cable -> reel slip rings -> catenary -> termination box -> slip-ring column -> tower riser -> E-house
     -> 6 kV down the tower, along the boom cable tray to the wheel motors ---- */
  var _pw = [];
  function P(i, p) { _pw[i] = _pw[i] || [0, 0]; _pw[i][0] = p[0]; _pw[i][1] = p[1]; return _pw[i]; }
  S.fx({ z: 2, name: 'power path', bbox: false, minPx: 1.2 }, function (g, t) {
    if (!labelsOn()) return;
    var st = S.state, A = st.A, n = 0, pts;
    P(n++, [176, 0.6]); P(n++, [150.5, 0.2]); P(n++, [128.5, 0.2]); P(n++, [62, 0.2]); P(n++, [59.5, 1.0]); P(n++, [G.REEL.x, G.REEL.y]);
    P(n++, [50, 4.2]); P(n++, [34, 3.6]); P(n++, [18 - A, 6.0]); P(n++, [4 - A, 9.5]); P(n++, [0.6 - A, 12]); P(n++, [0.6 - A, 15.2]);
    P(n++, G.sw(-3.2, 15.4)); P(n++, G.sw(-3.2, 19.6)); P(n++, G.sw(12.0, 20)); P(n++, G.sw(9.85, 30)); P(n++, G.sw(10.6, 36.5)); P(n++, G.sw(14, 38.2));
    _pw.length = n; pts = _pw.slice(0, n);
    K.pipeFlow(g, pts, { speed: -6, color: '#ffd21a', size: 0.22, dash: 1.2, gap: 1.6, alpha: 0.9 });
    // feeder to the wheel: E-house -> down the tower -> boom cable tray -> wheel motors
    var q = [G.sw(13, 38.2), G.sw(5.5, 36.5), G.sw(-4, 27), G.bw(0, 2.7), G.bw(30, 2.75), G.bw(54, 3.2), G.bw(56, 4.6)];
    K.pipeFlow(g, q, { speed: 6, color: '#ff9a1a', size: 0.18, dash: 1.0, gap: 1.8, alpha: 0.85 });
  });

  /* ---- M7: grease pulse every 20 s from the central lubrication station to the ball race (copper line) ---- */
  S.mid({ z: 19.5, name: 'grease pulse', bbox: [-40, 13, 30, 21], minPx: 10 }, function (g, t) {
    var u = (t % 20) / 20; if (u > 0.55) return; var a = G.sw(-7.8, 19.45), b = G.sw(-9.6, 19.45), c2 = G.sw(-9.6, 15.1), d = G.sw(-10, 14.95), p, k;
    g.polyline([a, b, c2, d], { stroke: '#b87333', lw: 'fine' });
    var L1 = Math.abs(a[0] - b[0]), L2 = Math.abs(b[1] - c2[1]), L3 = 0.5, s = u / 0.55 * (L1 + L2 + L3);
    if (s < L1) p = [a[0] + (b[0] - a[0]) * s / L1, a[1]]; else if (s < L1 + L2) p = [b[0], b[1] - (s - L1)]; else { k = (s - L1 - L2) / L3; p = [c2[0] + (d[0] - c2[0]) * k, c2[1] + (d[1] - c2[1]) * k]; }
    g.circle(p[0], p[1], 0.09, { fill: '#ffd28a', stroke: '#8a4a20', lw: 'hair' });
    if (u > 0.5) g.circle(d[0], d[1], 0.18 * (u - 0.5) / 0.05, { fill: '#e2a81c', alpha: 0.6 });   // a blob of grease squeezes out at the race
  });

  /* ---- M11: the bench-conveyor shifting crawler working its way along conveyor 2 (receding into the page) ---- */
  G.shiftZ = function (t) { var card = S.state.card; if (card >= 0) return 30 + card * 15; return 25 + (G.convZ(1) - 35) * XS.pingpong(t, 1400); };
  S.mid({ z: 3, name: 'shifting crawler', bbox: [130, -1, 300, 80], minPx: 1.5 }, function (g, t) {
    var z = G.shiftZ(t), e = G.oblique(138.75 + 4.8, 0, z), sc = max(0.25, 1 - z / 520), dir = ((t % 1400) < 700) ? 1 : -1, x = e[0], y = e[1], col = XS.col.mix('#d9a41c', '#c9c4b0', min(1, z / 400));
    g.push().translate(x, y).scale(sc, sc);
    // standing on the bench floor beside the receding conveyor: a strip of trodden bench and a ground shadow
    g.poly([-7, 0, 7, 0, 7.6, -0.35, -6.4, -0.35], { fill: XS.col.mix('#cbb88a', '#d6d2bf', min(1, z / 400)) }); g.ellipse(0, 0.02, 3.2, 0.18, { fill: '#000', alpha: 0.16 });
    var hi = g.px * sc > 6, i;
    g.rrect(-2.6, 0, 5.2, 1.0, 0.5, { fill: '#55585c', stroke: INK, lw: 'fine' });
    if (hi) { g.circle(-2.1, 0.5, 0.42, { fill: '#6e7276', stroke: INK, lw: 'hair' }); g.circle(2.1, 0.5, 0.42, { fill: '#6e7276', stroke: INK, lw: 'hair' }); g.circle(2.1, 0.5, 0.15, { fill: '#2b2d33' }); for (i = 0; i < 4; i++) g.circle(-1.1 + i * 0.75, 0.3, 0.2, { fill: '#8a8c8a', stroke: INK, lw: 'hair' }); for (i = 0; i < 12; i++) g.line(-2.3 + i * 0.42, 1.0, -2.3 + i * 0.42, 1.08, { stroke: INK, lw: 'hair' }); }
    // upper: engine hood with exhaust stack and grille at the back, cab forward, counterweight slab behind
    g.rect(-2.3, 1.0, 4.6, 0.22, { fill: '#3a3d42', stroke: INK, lw: 'hair' });
    g.rect(0.0, 1.22, 2.4, 1.1, { fill: col, stroke: INK, lw: 'fine' }); g.rect(2.4, 1.22, 0.3, 1.0, { fill: '#55585c', stroke: INK, lw: 'hair' });
    if (hi) { for (i = 0; i < 4; i++) g.line(0.4 + i * 0.5, 1.45, 0.4 + i * 0.5, 2.1, { stroke: XS.col.shade(col, -0.25), lw: 'hair' }); g.rect(1.7, 2.32, 0.14, 0.7, { fill: '#2b2d33' }); }
    g.rect(-2.0, 1.22, 2.0, 2.3, { fill: col, stroke: INK, lw: 'fine' }); g.rect(-2.1, 3.5, 2.2, 0.14, { fill: XS.col.shade(col, -0.2), stroke: INK, lw: 'hair' });
    if (hi) { g.rect(-1.8, 2.2, 1.6, 1.1, { fill: '#a9d3e0', stroke: INK, lw: 'hair' }); g.line(-1.0, 2.2, -1.0, 3.3, { stroke: INK, lw: 'hair' }); g.rect(-0.7, 3.64, 0.2, 0.14, { fill: '#e2a81c' }); }
    // side boom with the roller head gripping the conveyor rail
    G.beam(g, [[-2.0, 2.0], [-4.4, 1.3], [-4.6, 0.7]], 0.22, '#d9a41c'); if (hi) g.line(-2.0, 2.6, -4.2, 1.5, { stroke: '#8d9390', lw: 'fine' }); g.circle(-4.6, 0.5, 0.35, { fill: C.gear, stroke: INK, lw: 'hair' }); if (hi) { g.circle(-4.6, 0.5, 0.12, { fill: '#2b2d33' }); g.rect(-5.0, 0.0, 0.8, 0.12, { fill: '#2b2d33' }); }
    g.pop();
  });

  /* ---- "Three weeks later" card: when the cut has advanced the machine as far as the bridge allows (A1 at Af > 11),
     the scene fades through a card while the shifting crawler works; A and Af drop by 24 m (conveyor moved 24 m) ---- */
  S.onUpdate(function (t, dt) {
    var st = S.state;
    if (st.card == null) st.card = -1;
    if (st.card < 0 && st.mode === 'idle' && st.Af > 11.4 && S.actionCount('cut') > 0 && !S.actionRunning('cut')) st.card = 0;
    if (st.card >= 0) { var c0 = st.card; st.card += dt; if (c0 < 3 && st.card >= 3) { st.A -= 24; st.Af -= 24; st.tgtA -= 24; } if (st.card > 7) st.card = -1; }
  });
  S.fx({ z: 90, name: 'three weeks card', bbox: false }, function (g, t) {
    var cd = S.state.card; if (cd == null || cd < 0) return; var v = g.view, a = cd < 2 ? cd / 2 : cd > 5 ? (7 - cd) / 2 : 1; a = XS.clamp(a, 0, 1);
    g.rect(v.x0, v.y0, v.x1 - v.x0, v.y1 - v.y0, { fill: '#efe9d8', alpha: 0.86 * a });
    if (a > 0.4) { var cx = (v.x0 + v.x1) / 2, cy = (v.y0 + v.y1) / 2, w = v.x1 - v.x0;
      g.text('Three weeks later', cx, cy + w * 0.03, { size: w * 0.035, fill: INK, align: 'center', font: 'display', weight: 700, alpha: a, minPx: 4 });
      g.text('The bench conveyor has been shifted 24 m toward the face, so the machine can dig on.', cx, cy - w * 0.012, { size: w * 0.014, fill: '#3a4256', align: 'center', alpha: a, minPx: 4, fit: w * 0.8 });
    }
  });
});
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, K = XS.kit, INK = C.ink, sin = Math.sin, cos = Math.cos, max = Math.max, min = Math.min, CO = G.CO, PI = Math.PI;
  /* telescopic crane boom: three nested box sections, luffing ram from the turret, sheave head at the tip */
  function crBoom(g, bx, a, L, col) {
    col = col || '#e8c21e'; var ca = cos(a), sa = sin(a), P = function (d) { return [bx - d * ca, 3.0 + d * sa]; }, tx = bx - L * ca, ty = 3.0 + L * sa;
    G.beam(g, [P(-0.6), P(L * 0.46)], 0.7, col); G.beam(g, [P(L * 0.42), P(L * 0.78)], 0.56, XS.col.shade(col, -0.06)); G.beam(g, [P(L * 0.74), P(L - 0.2)], 0.44, XS.col.shade(col, -0.12));
    var r0 = [bx - 1.6, 2.0], r1 = P(L * 0.3); G.beam(g, [r0, [r0[0] + (r1[0] - r0[0]) * 0.55, r0[1] + (r1[1] - r0[1]) * 0.55]], 0.3, '#55585c'); G.beam(g, [[r0[0] + (r1[0] - r0[0]) * 0.5, r0[1] + (r1[1] - r0[1]) * 0.5], r1], 0.18, '#c9ccc8');
    if (g.px > 8) { g.circle(bx, 3.0, 0.24, { fill: C.gear, stroke: INK, lw: 'hair' }); g.circle(tx, ty, 0.3, { fill: C.gear, stroke: INK, lw: 'fine' }); g.circle(tx, ty, 0.08, { fill: INK });
      [0.46, 0.78].forEach(function (u) { var q = P(L * u - 0.15); g.rect(q[0] - 0.12, q[1] - 0.12, 0.24, 0.24, { fill: '#55585c', stroke: INK, lw: 'hair' }); }); }
    return [tx, ty];
  }
  /* hoist rope from the sheave head, a two-sheave hook block and a forged hook whose bowl is at y = hy (the sling ring sits in it) */
  function hookAt(g, tip, hy) {
    var x = tip[0], px = g.px; g.line(x - 0.06, tip[1], x - 0.06, hy + 0.95, { stroke: INK, lw: 'fine' }); g.line(x + 0.06, tip[1], x + 0.06, hy + 0.95, { stroke: INK, lw: 'fine' });
    g.rrect(x - 0.2, hy + 0.42, 0.4, 0.58, 0.08, { fill: '#e8c21e', stroke: INK, lw: 'fine' }); if (px > 20) { g.circle(x, hy + 0.8, 0.12, { fill: C.gear, stroke: INK, lw: 'hair' }); g.rect(x - 0.2, hy + 0.5, 0.4, 0.06, { fill: INK }); }
    g.rect(x - 0.04, hy + 0.3, 0.08, 0.12, { fill: '#55585c' });
    g.path(function (c) { c.moveTo(x - 0.03, hy + 0.32); c.lineTo(x - 0.03, hy + 0.12); c.arc(x + 0.07, hy + 0.1, 0.1, PI, 0, false); c.lineTo(x + 0.17, hy + 0.2); }, { stroke: INK, lw: max(1.2, 0.05 * px) > 3 ? 'obj' : 'obj' });
    if (px > 20) g.line(x + 0.17, hy + 0.2, x + 0.08, hy + 0.21, { stroke: '#c8322c', lw: 'hair' });   // safety latch
  }
  /* ---- S8: the tooth lorry's crane lifts a pallet of new teeth off the bed, sets it down for a count, and loads it back ---- */
  var SL = 64, LB = 274.3, GX = 277.1, CBX = 286.6, CL = 13;
  function sA(x) { return Math.acos((CBX - x) / CL); }
  G.s8 = function (t) {
    var u = ((t + 7) % SL + SL) % SL, a0 = sA(LB), a1 = sA(GX), x, y;
    if (u < 8) { x = LB; y = 1.21; } else if (u < 14) { x = LB; y = 1.21 + 2.3 * XS.smooth((u - 8) / 6); }
    else if (u < 24) { var k = XS.smooth((u - 14) / 10); x = CBX - CL * cos(a0 + (a1 - a0) * k); y = 3.51; }
    else if (u < 30) { x = GX; y = 3.51 - 3.51 * XS.smooth((u - 24) / 6); } else if (u < 44) { x = GX; y = 0; }
    else if (u < 50) { x = GX; y = 3.51 * XS.smooth((u - 44) / 6); }
    else if (u < 60) { var k2 = XS.smooth((u - 50) / 10); x = CBX - CL * cos(a1 + (a0 - a1) * k2); y = 3.51; }
    else { x = LB; y = 3.51 - 2.3 * XS.smooth((u - 60) / 4); }
    return { u: u, x: x, y: y, a: sA(x), moving: (u > 8 && u < 30) || (u > 44) };
  };
  S.mid({ z: 31, name: 'tooth crane + pallet', bbox: [268, -1, 290, 16] }, function (g, t) {
    var s = G.s8(t), tip = crBoom(g, CBX, s.a, CL), pw = 1.2, hy = s.y + 1.75;
    K.pallet(g, s.x - pw / 2, s.y, pw); g.rect(s.x - 0.5, s.y + 0.15, 1.0, 0.5, { fill: '#c9c2b4', stroke: INK, lw: 'hair' });
    if (g.px > 14) for (var i = 0; i < 5; i++) g.poly([s.x - 0.42 + i * 0.2, s.y + 0.65, s.x - 0.32 + i * 0.2, s.y + 0.65, s.x - 0.37 + i * 0.2, s.y + 0.85], { fill: '#a9a69a', stroke: INK, lw: 'hair' });
    if (s.u > 6 && s.u < 32 || s.u > 42) { g.line(s.x - 0.55, s.y + 0.15, s.x + 0.07, hy, { stroke: '#e2792b', lw: 'fine' }); g.line(s.x + 0.55, s.y + 0.15, s.x + 0.07, hy, { stroke: '#e2792b', lw: 'fine' }); hookAt(g, tip, hy); if (g.px > 14) g.circle(s.x + 0.07, hy, 0.06, { stroke: '#e2792b', lw: 'fine' }); }
    else hookAt(g, tip, hy + 1.2);
  });
  var s8note = function (u) { return u < 8 ? 'Slinging the pallet of new teeth' : u < 30 ? 'Guiding the load down with a tag line' : u < 44 ? 'Counting the teeth on the pallet: 54, three spare sets' : 'Guiding the pallet back onto the lorry bed'; };
  G.mp({ name: 'Olaf Hensen', role: 'Lorry driver', costume: CO.driver(100), loop: SL, offset: 7 })
    .at(275.6, 0, 'w', -1).pose('strap', 8, { note: 'Slinging the pallet of new teeth' }).pose('point', 14, { note: 'Signalling the crane: up, then over' })
    .go([[276.0, 0, 'w']], { dur: 3, note: 'Following the load with the tag line' }).pose('crouch+inspect', 19, { facing: 1, note: 'Counting the teeth on the pallet: three spare sets' }).pose('stand', 0.01)
    .pose('pointUp', 6, { note: 'Signalling the crane: lift' }).go([[275.6, 0, 'w']], { dur: 6, note: 'Walking the pallet back with the tag line' }).pose('strap', 8, { note: 'Strapping the pallet down again for the drive in' }).done();
  S.person({ name: 'Carsten Wolff', role: 'Mobile-crane operator', costume: CO.driver(101), at: [289.5, 0], facing: -1, pose: function (t) { var s = G.s8(t); return { pose: s.moving ? 'lever' : 'stand', note: s.moving ? 'Working the crane levers, watching the driver\'s hand signals' : 'Waiting for the next signal' }; } });

  /* ---- S11: the well W3 pump swap. The crane truck pulls the 6 m riser joints out one by one; the tongs crew breaks each
     joint; the loose joint is lowered and tailed out onto the pipe rack ---- */
  var WX = 310, WY = 2.2, PL = 6, WBX = 321.6, WL = 14, RL = 36;
  G.s11 = function (t) {
    var u = ((t + 3) % RL + RL) % RL, a = Math.acos((WBX - WX) / WL), tip = [WBX - WL * cos(a), 3 + WL * sin(a)], r = { u: u, tip: tip };
    if (u < 16) { r.lift = (u / 16) * PL; r.mode = 'pull'; }
    else if (u < 25) { r.lift = PL; r.mode = 'break'; }
    else if (u < 33) { r.lift = PL; r.mode = 'tail'; r.k = XS.smooth((u - 25) / 8); }
    else { r.lift = 0; r.mode = 'return'; r.k = (u - 33) / 3; }
    return r;
  };
  S.mid({ z: 31, name: 'well crane + riser', bbox: [300, -1, 330, 22] }, function (g, t) {
    var r = G.s11(t), tip = crBoom(g, WBX, Math.acos((WBX - WX) / WL), WL), hy, c = g.ctx;
    if (r.mode === 'pull' || r.mode === 'break') {
      hy = WY + r.lift; G.beam(g, [[WX, WY - 0.2], [WX, hy]], 0.24, '#8f9399'); if (g.px > 10) g.rect(WX - 0.18, WY + r.lift - PL + 0.0 < WY ? WY + 0.1 : WY, 0.36, 0.25, { fill: '#6b6f73', stroke: INK, lw: 'hair' });
      g.rect(WX - 0.2, hy - 0.1, 0.4, 0.3, { fill: '#55585c', stroke: INK, lw: 'hair' }); g.line(WX - 0.16, hy + 0.2, WX + 0.07, hy + 0.5, { stroke: INK, lw: 'fine' }); g.line(WX + 0.16, hy + 0.2, WX + 0.07, hy + 0.5, { stroke: INK, lw: 'fine' }); hookAt(g, tip, hy + 0.5);
      if (r.mode === 'break' && g.px > 8) { var sw = 0.4 * sin(t * 3); g.line(WX, WY + 0.9, WX + 0.9 * cos(sw), WY + 0.9 + 0.2 * sin(sw), { stroke: '#c8322c', lw: 'obj' }); g.line(WX, WY + 1.1, WX - 0.9, WY + 1.1, { stroke: '#c8322c', lw: 'obj' }); }
    } else if (r.mode === 'tail') {
      // the free joint swings out of plumb as its foot is tailed toward the rack
      var k = r.k, top = [WX, WY + PL - 3.2 * k], foot = [WX + 0.3 + 5.5 * k, 0.15 + (WY - 0.15) * (1 - k)];
      top = [WX, top[1]]; var dy = Math.sqrt(Math.max(0.01, PL * PL - (foot[0] - top[0]) * (foot[0] - top[0]))); top[1] = foot[1] + dy;
      G.beam(g, [foot, top], 0.24, '#8f9399'); g.line(top[0], top[1], tip[0] + 0.07, top[1] + 0.4, { stroke: INK, lw: 'fine' }); hookAt(g, tip, top[1] + 0.4);
    } else { hookAt(g, tip, WY + PL - (PL - 0.6) * r.k + 0.5); }
    // the joints already pulled, stacked on the rack
    if (g.px > 3) { var n = Math.floor(t / RL) % 5 + 3; for (var i = 0; i < n; i++) g.rect(316.2 + (i % 2) * 0.2, 0.05 + i * 0.13, 6, 0.12, { fill: '#8f9399', stroke: INK, lw: 'hair' }); }
  });
  var tn = function (t, a, b) { var r = G.s11(t); return r.mode === 'break' ? a : b; };
  S.person({ name: 'Sven Hoven', role: 'Well driller', costume: CO.driller(140), at: [310.8, 0], facing: -1, pose: function (t) { var r = G.s11(t); return { pose: r.mode === 'break' ? 'turn' : r.mode === 'pull' ? 'inspect' : 'stand', note: r.mode === 'break' ? 'Breaking the joint with the chain tongs' : r.mode === 'pull' ? 'Watching the riser come up: slowly' : 'Ready with the slips for the next joint' }; } });
  S.person({ name: 'Mike Pohl', role: 'Well driller', costume: CO.driller(141), at: [309.0, 0], facing: 1, pose: function (t) { var r = G.s11(t); return { pose: r.mode === 'break' ? 'haul' : 'lean', note: r.mode === 'break' ? 'Holding the string with the back-up tongs' : 'Leaning on the slips' }; } });
  S.person({ name: 'Udo Krämer', role: 'Well driller', costume: CO.driller(142), at: [313.6, 0], facing: -1, pose: function (t) { var r = G.s11(t); return { pose: r.mode === 'pull' ? 'pointUp' : r.mode === 'tail' ? 'point' : 'stand', note: r.mode === 'pull' ? 'Signalling the crane operator: slowly up' : 'Signalling: lower away' }; } });
  G.mp({ name: 'Kevin Wagner', role: 'Well driller', costume: CO.driller(143), loop: RL, offset: 3 }).at(316, 0, 'w', -1).go([[312.0, 0, 'w']], { dur: 6, note: 'Back to the well head for the next joint' }).pose('stand', 19, { note: 'Waiting to tail the joint out' })
    .go([[316, 0, 'w']], { dur: 8, note: 'Tailing the foot of the joint out to the rack', gait: 'push' }).pose('reach', 3, { note: 'Laying the joint on the rack' }).done();
  S.person({ name: 'Dieter Hüsgen', role: 'Crane-truck operator', costume: CO.driller(144), at: [324.4, 0], facing: -1, pose: function (t) { var r = G.s11(t); return { pose: r.mode === 'break' ? 'stand' : 'lever', note: 'Lifting the riser string out of the well, one 6 m joint at a time' }; } });

  /* ---- A2 legibility: a survey stake where the front crawler started, and a dimension line that grows with the travel ---- */
  S.mid({ z: 46, name: 'crawl dimension', bbox: [-75, -1, 0, 9] }, function (g) {
    var st = S.state; if (!S.actionRunning('crawl') || st.mode !== 'crawl') return;
    var x0 = -38.5 - st.cA0, x1 = -38.5 - st.A, d = Math.abs(x1 - x0), y = 5.2, px = g.px;
    g.line(x0, 0, x0, 2.2, { stroke: '#c9a24a', lw: 'obj' }); g.poly([x0, 2.2, x0 - 0.9, 1.95, x0, 1.7], { fill: C.red, stroke: INK, lw: 'hair' });
    g.line(x0, 2.4, x0, y + 0.6, { stroke: INK, lw: 'hair', dash: [3, 3] }); g.line(x1, 3.4, x1, y + 0.6, { stroke: INK, lw: 'hair', dash: [3, 3] });
    if (d > 0.05) { g.line(x0, y, x1, y, { stroke: INK, lw: 'fine' }); var s = x1 > x0 ? 1 : -1, a = Math.min(0.6, d / 3); g.poly([x0, y, x0 + s * a, y + a * 0.35, x0 + s * a, y - a * 0.35], { fill: INK }); g.poly([x1, y, x1 - s * a, y + a * 0.35, x1 - s * a, y - a * 0.35], { fill: INK }); }
    var sz = Math.max(0.9, 14 / px); g.text(d.toFixed(1) + ' m', (x0 + x1) / 2, y + 0.35 + sz * 0.1, { size: sz, fill: INK, align: 'center', baseline: 'bottom', weight: 700, minPx: 1 });
  });
});
