/* HMS VICTORY part: mech.js — moving machinery (dossier 4.2-4.7):
   wheel, tiller ropes and tiller · main capstan (LGD/MGD) and jeer capstan (MGD/UGD) with bars, messenger, cable (A2) ·
   chain pump 1 (sprocket, chain and saucers, bilge in the well; men at the cranks in A3) · elm-tree pump (always working) ·
   Brodie stove fire, spit, smoke jack and chimney smoke. State: S.state.cap/capSpd (rad, rad/s), pump/pumpSpd (chain m, m/s),
   well (bilge level, m; the keelson top is at -5.55), helm (deg). */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, TAU = Math.PI * 2;
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); }
  var st = S.state;
  st.cap = 0; st.capSpd = 0; st.helmOff = 0; st.pump = 0; st.pumpSpd = 0; st.well = -5.3; st.elm = 0; st.cable = 0;

  /* ---- simulation: spin-up/spin-down towards targets set by actions ---- */
  V.capTarget = function () { return S.actionRunning('anchor') && S.actionTime('anchor') > 8 && S.actionTime('anchor') < 74 ? 0.26 : 0; };
  V.pumpTarget = function () { return S.actionRunning('pump') && S.actionTime('pump') > 4 && S.actionTime('pump') < 41 ? 1.18 : 0; };
  S.onUpdate(function (t, dt) {
    var ct = V.capTarget(), pt = V.pumpTarget();
    st.capSpd += XS.clamp(ct - st.capSpd, -0.12 * dt, 0.12 * dt); st.cap += st.capSpd * dt;
    st.cable += st.capSpd * 0.45 * 4 * dt;                                       /* barrel radius 0.45; cable drawn at x4 the true rate */
    st.pumpSpd += XS.clamp(pt - st.pumpSpd, -0.6 * dt, 0.6 * dt); st.pump += st.pumpSpd * dt;
    st.well += (0.0006 - st.pumpSpd * 0.0075) * dt; st.well = XS.clamp(st.well, -5.5, -5.05);
    st.elm += dt * TAU * 25 / 60;
    /* heaving to (A2): "Helm's a-lee!" the wheel is put over, then righted when she gathers way again */
    var ta = S.actionRunning('anchor') ? S.actionTime('anchor') : -1, ho = ta >= 1 && ta < 10 ? -22 : ta >= 10 && ta < 80 ? -10 : 0;
    st.helmOff += XS.clamp(ho - st.helmOff, -7 * dt, 7 * dt);
    st.helm = st.helmOff + (3 + 4 * Math.sin(t * TAU / 8.3) * (0.6 + 0.4 * Math.sin(t * 0.37))) * (ho ? 0.3 : 1);
  });

  /* ============================== STEERING (4.5) ============================== */
  var WY = dy('QD', 10) + 1.12, BX0 = 9.62, BX1 = 10.38;
  V.wheelAng = function () { return st.helm / 30 * 2.3 * TAU; };
  S.mid({ z: 20, name: 'wheel', bbox: [9.0, WY - 1.2, 11.0, WY + 1.2] }, function (g) {
    var a = V.wheelAng(), k, c = g.ctx;
    /* barrel with the tiller rope wound on it (turns slide with the angle) */
    box(g, BX0, WY - 0.27, BX1 - BX0, 0.54, '#8a6a45');
    if (g.px > 14) { c.beginPath(); var off = ((a / TAU) * 0.12) % 0.06; for (k = 0; k < 13; k++) { var x = BX0 + 0.03 + k * 0.06 + off; if (x > BX1 - 0.02) continue; c.moveTo(x, WY - 0.27); c.lineTo(x + 0.03, WY + 0.27); } g.paint({ stroke: P.HEMP, lw: 'fine' }); }
    [BX0, BX1].forEach(function (cx, wi) {
      g.rect(cx - 0.04, dy('QD', cx), 0.08, WY - dy('QD', cx) - 0.1, { fill: P.OAKS, stroke: INK, lw: 'hair' });   /* stanchions */
      for (k = 0; k < 10; k++) { var b = a + k * TAU / 10, sn = Math.sin(b), cs = Math.cos(b); if (sn < 0) continue; g.line(cx, WY, cx + 0.11 * sn, WY + 0.75 * cs, { stroke: '#6d4a2e', lw: 'fine' }); }
      g.ellipse(cx, WY, 0.11, 0.75, { stroke: '#6d4a2e', lw: 2.2 }); g.ellipse(cx, WY, 0.11, 0.75, { stroke: INK, lw: 'hair' });
      for (k = 0; k < 10; k++) { var b2 = a + k * TAU / 10, s2 = Math.sin(b2), c2 = Math.cos(b2); if (s2 < -0.2) continue; g.line(cx + 0.11 * s2, WY + 0.75 * c2, cx + 0.15 * s2, WY + 0.95 * c2, { stroke: '#8a6a45', lw: 2.4, cap: 'round' }); if (g.px > 26 && Math.abs(c2) > 0.98 && k === 0) g.circle(cx + 0.15 * s2, WY + 0.95 * c2, 0.035, P.GILT); }
      g.circle(cx, WY, 0.07, { fill: P.GILT, stroke: INK, lw: 'hair' });
    });
  });
  /* helmsmen: two at each wheel, leaning into the spokes as the quartermaster cons */
  [[9.15, 1, 'Helmsman (lee wheel)'], [9.35, 1, 'Helmsman'], [10.68, -1, 'Helmsman'], [10.88, -1, 'Helmsman (weather wheel)']].forEach(function (h, i) {
    V.p('QD', h[0], function (t) { return { pose: 'steer', facing: h[1] }; }, i === 3 ? C.old() : C.sailor(), { role: h[2], note: i === 3 ? 'An old quartermaster, eyes on the luff of the main topsail: "Full and by."' : 'Two turns of the wheel moves the rudder about 25 degrees. Four men in fair weather, eight in a gale.', facing: h[1], z: i % 2 ? 22 : 18, minPx: i % 2 ? 0 : 8 });
  });
  /* tiller ropes: down the trunk from the barrel to the tiller in the gunroom; marker threads run in opposite directions */
  var TY = V.beamY('LGD', 3) - 0.18, SWX = 7.0;
  S.mid({ z: 8, name: 'tiller ropes', bbox: [6.5, TY - 0.6, 10.6, WY + 0.4] }, function (g) {
    var a = V.wheelAng(), d = a * 0.275, yb = V.beamY('MGD', 10) - 0.1, tx = V.tillerX(), x0 = 9.92, x1 = 10.08;
    g.line(x0, WY - 0.27, x0, yb, { stroke: P.HEMP, lw: 'fine' }); g.line(x1, WY - 0.27, x1, yb, { stroke: P.HEMP, lw: 'fine' });
    g.polyline([[x0, yb], [x0 - 0.5, TY + 0.2], [tx, TY + 0.05]], { stroke: P.HEMP, lw: 'fine' });
    if (g.px > 12) { var y, c = g.ctx; c.beginPath(); for (y = yb + (((d % 0.5) + 0.5) % 0.5); y < WY - 0.3; y += 0.5) { c.moveTo(x0 - 0.04, y); c.lineTo(x0 + 0.04, y); } for (y = yb + ((((-d) % 0.5) + 0.5) % 0.5); y < WY - 0.3; y += 0.5) { c.moveTo(x1 - 0.04, y); c.lineTo(x1 + 0.04, y); } g.paint({ stroke: P.MRED, lw: 1.4 }); }
  });
  /* the tiller: 7.6 m of oak from the rudder head; seen from the side its swing shows as foreshortening */
  V.tillerX = function () { return -0.5 + 7.6 * Math.cos(st.helm / 30 * 0.52); };
  S.mid({ z: 6, name: 'tiller', bbox: [-1.2, TY - 0.4, 8, TY + 0.4] }, function (g) {
    var tx = V.tillerX(), dep = Math.sin(st.helm / 30 * 0.52);
    g.poly([-0.75, TY - 0.17, -0.75, TY + 0.17, tx, TY + 0.07 + dep * 0.08, tx, TY - 0.07 + dep * 0.08], { fill: P.OAK, stroke: INK, lw: 'fine' });
    if (g.px > 12) { g.rect(-0.95, TY - 0.24, 0.45, 0.48, { fill: P.IRON, stroke: INK, lw: 'hair' }); g.circle(tx - 0.08, TY + dep * 0.08, 0.05, { fill: P.IRON }); }
  });

  /* ============================== CAPSTANS (4.2) ============================== */
  function capstan(g, cx, d, h, r, a, bars, head) {
    var y = dy(d, cx), top = y + h, k, c = g.ctx;
    /* whelps (ribs) slide round the barrel */
    box(g, cx - r, y, 2 * r, h - 0.14, '#9a7a4f');
    c.beginPath(); for (k = 0; k < 8; k++) { var b = a + k * TAU / 8, sn = Math.sin(b); if (sn < 0) continue; var x = cx + r * Math.cos(b); c.moveTo(x, y + 0.05); c.lineTo(x, top - 0.2); } g.paint({ stroke: '#6d5236', lw: 2.2 });
    g.shade(cx + r * 0.3, y, r * 0.7, h - 0.14, 0.18);
    g.rect(cx - r * 1.35, y, 2.7 * r, 0.12, { fill: P.IRON, stroke: INK, lw: 'fine' });   /* pawl ring */
    if (g.px > 22) { var pk = Math.floor(a / (TAU / 8)), pa = a - pk * TAU / 8; g.poly([cx + r * 1.35, y + 0.12, cx + r * 1.35 + 0.18, y + 0.14 + 0.05 * Math.min(1, pa * 8), cx + r * 1.35, y + 0.2], { fill: P.IRON, stroke: INK, lw: 'hair' }); }
    if (head) {   /* drumhead with bar holes */
      g.rect(cx - r * 1.45, top - 0.24, 2.9 * r, 0.24, { fill: '#8a6a45', stroke: INK, lw: 'fine' }); g.rect(cx - r * 1.3, top, 2.6 * r, 0.06, { fill: '#7a5a38', stroke: INK, lw: 'hair' });
      if (!bars && g.px > 14) for (k = 0; k < 12; k++) { var b3 = a + k * TAU / 12; if (Math.sin(b3) < 0.15) continue; g.rect(cx + r * 1.35 * Math.cos(b3) - 0.04, top - 0.17, 0.08, 0.1, P.HOLDS); }
      if (bars) {   /* twelve bars, 3.4 m from the centre, foreshortened; near half drawn heavier; the swifter joins their ends */
        var ends = [];
        for (k = 0; k < 12; k++) { var b4 = a + k * TAU / 12, cs = Math.cos(b4), sn4 = Math.sin(b4), ex = cx + 3.4 * cs, ey = top - 0.12 + sn4 * -0.18; ends.push([ex, ey]);
          if (sn4 > 0) { g.line(cx + r * 1.2 * cs, top - 0.12, ex, ey, { stroke: INK, lwWorld: 0.1, minLw: 2.4, cap: 'butt' }); g.line(cx + r * 1.2 * cs, top - 0.12, ex, ey, { stroke: '#a07a48', lwWorld: 0.07, minLw: 1.6, cap: 'butt' }); g.rect(cx + r * 1.25 * cs - 0.05, top - 0.2, 0.1, 0.16, P.HOLDS); }
          else g.line(cx + r * 1.3 * cs, top - 0.12, ex, ey, { stroke: '#8f7650', lwWorld: 0.06, minLw: 1.2 }); }
        if (g.px > 8) { ends.push(ends[0]); g.polyline(ends, { stroke: P.HEMP, lw: 'hair', alpha: 0.8 }); }
      }
    }
  }
  var CAPX = 17.6, JEERX = 34.6;
  S.mid({ z: 40, name: 'main capstan', bbox: [CAPX - 3.8, dy('LGD', CAPX), CAPX + 3.8, dy('UGD', CAPX)] }, function (g) {
    var a = st.cap, bars = S.actionRunning('anchor');
    capstan(g, CAPX, 'LGD', V.beamY('LGD', CAPX) - dy('LGD', CAPX) + 0.05, 0.45, a, false, false);
    capstan(g, CAPX, 'LGD', 1.0, 0.45, a, bars, true);
    capstan(g, CAPX, 'MGD', 1.02, 0.42, a, bars, true);
  });
  S.mid({ z: 40, name: 'jeer capstan', bbox: [JEERX - 1, dy('MGD', JEERX), JEERX + 1, dy('UGD', JEERX) + 1.3] }, function (g) {
    capstan(g, JEERX, 'MGD', 0.98, 0.36, 0, false, true); capstan(g, JEERX, 'UGD', 0.98, 0.34, 0, false, true);
  });
  /* men on the bars during A2: 12 bars x 2 men x 2 decks */
  ['LGD', 'MGD'].forEach(function (d) {
    var k, j;
    for (k = 0; k < 12; k++) for (j = 0; j < 2; j++) (function (k, j) {
      /* R3: one figure per bar, in the routine crew's varied dress; j = 0 is drawn while the bar is on the near side
         (in front of the barrel), j = 1 while it is on the far side (behind it), so nobody faces a twin across a bar */
      var rr = 2.6, far = j === 1, cos = k % 4 === 0 ? C.marine({ hat: 'none' }) : k % 4 === 1 ? C.lands() : C.sailor({ hat: k % 3 ? 'none' : 'bandana', sleeves: k % 2 ? 'short' : undefined });
      S.person({ role: k % 4 ? 'Seaman at the capstan bars' : 'Marine at the capstan bars', costume: cos, scale: (d === 'LGD' ? 1 : 0.98) * (far ? 0.95 : 1), minPx: 5, z: far ? 38 : 52, seed: k * 7 + (d === 'LGD' ? 0 : 100),
        note: '"Heave and rally!" Ten men to a bar, stamping round to the fifer\'s tune: two turns a minute.',
        at: function () { var b = st.cap + k * TAU / 12 + 0.12; return [CAPX + rr * Math.cos(b), dy(d, CAPX) + (far ? 0.06 : 0)]; },
        hidden: function () { if (!S.actionRunning('anchor')) return true; var sn = Math.sin(st.cap + k * TAU / 12 + 0.12); return far ? sn > 0 : sn <= 0; },
        pose: function () { var b = st.cap + k * TAU / 12 + 0.12; return { pose: 'push', u: st.cap * rr * 1.0 + k, facing: Math.sin(b) >= 0 ? -1 : 1 }; } });
    })(k, j);
  });
  /* messenger (near run aft, far run forward) and the cable, A2 only */
  var MY = dy('LGD', 35) + 0.45;
  S.mid({ z: 47, name: 'messenger + cable', bbox: [CAPX, -1.5, 58, MY + 0.6] }, function (g) {
    if (!S.actionRunning('anchor') && st.capSpd < 0.01) return;
    var sp = st.capSpd * 0.45, ofs = st.cable, far = [[CAPX + 0.4, MY + 0.12], [53.0, dy('LGD', 53) + 0.57]], near = [[53.0, dy('LGD', 53) + 0.45], [CAPX + 0.4, MY]];
    g.polyline(far, { stroke: '#b39a68', lw: 2, alpha: 0.7 }); g.polyline(near, { stroke: P.HEMP, lw: 2.6 });
    g.circle(53.0, dy('LGD', 53) + 0.5, 0.12, { fill: P.OAKS, stroke: INK, lw: 'hair' });
    var cab = [[57.0, 1.8], [54.2, dy('LGD', 54.2) + 0.55], [53.0, dy('LGD', 53) + 0.42], [31.4, dy('LGD', 31.4) + 0.42], [30.5, dy('LGD', 30.5) + 0.1], [30.3, -0.6], [31.0, dy('ORL', 31) + 0.4]];
    K.bar(g, cab, 0.19, '#8a6e44', { hi: false });
    if (g.px > 10) { var i, c = g.ctx; c.beginPath(); for (i = 0; i < 70; i++) { var pp = XS.along(cab, ((i * 0.6 + ofs) % 42 + 42) % 42); if (!pp) continue; c.moveTo(pp[0] - 0.05, pp[1] - 0.08); c.lineTo(pp[0] + 0.05, pp[1] + 0.08); } g.paint({ stroke: '#5a4628', lw: 'fine' }); }
    /* nippers binding cable to messenger every 1.8 m, moving aft with them */
    if (g.px > 8) { var n; for (n = 0; n < 12; n++) { var nx = 52.5 - (((n * 1.8 + ofs) % 21.6) + 21.6) % 21.6; if (nx < 31.6) continue; var ny = dy('LGD', nx) + 0.43; g.rect(nx - 0.12, ny - 0.11, 0.24, 0.24, { fill: '#c9b98a', stroke: INK, lw: 'hair' }); } }
  });

  /* ============================== CHAIN PUMP (4.3) ============================== */
  var PB = -5.38, SR = 0.375;
  /* Victory has four chain pumps round the mainmast; two stand on this side of the centreline (23.6 aft, 27.2 forward) */
  function chainPump(PX, nm) { var PUP = PX + 0.3, PDN = PX - 0.3, PY = dy('LGD', PX) + 1.05;
  S.back({ z: -13, name: 'chain pump tubes ' + nm }, function (g) {
    var yl = dy('LGD', PX);
    /* up tube (round back case) and square return case, cutaway windows in the up tube */
    box(g, PUP - 0.13, PB - 0.05, 0.26, yl + 0.65 - PB, '#8c6b45'); box(g, PDN - 0.11, PB - 0.05, 0.22, yl + 0.65 - PB, '#7a5a38');
    [[-4.5, -2.0], [-0.9, 0.4]].forEach(function (w) { g.rect(PUP - 0.09, w[0], 0.18, w[1] - w[0], { fill: '#2a3640', stroke: INK, lw: 'hair' }); g.rect(PDN - 0.07, w[0], 0.14, w[1] - w[0], { fill: '#2b2620', stroke: INK, lw: 'hair' }); });
    if (g.px > 16) { var y; for (y = PB + 0.6; y < yl; y += 1.1) { g.rect(PUP - 0.15, y, 0.3, 0.05, { fill: P.IRON }); g.rect(PDN - 0.13, y, 0.26, 0.05, { fill: P.IRON }); } }
    /* hooded cistern on the LGD with its dale to the ship's side */
    box(g, PX - 0.55, yl + 0.55, 1.1, 0.95, '#8a6a45'); g.rect(PX - 0.42, yl + 0.68, 0.84, 0.76, { fill: '#2a2620', stroke: INK, lw: 'hair' });
    g.path(function (c) { c.moveTo(PX - 0.6, yl + 1.5); c.quadraticCurveTo(PX, yl + 1.9, PX + 0.6, yl + 1.5); c.closePath(); }, { fill: '#7a5a38', stroke: INK, lw: 'fine' });
    box(g, PX - 1.25, yl + 0.62, 0.7, 0.16, P.OAKS, 'hair');
  });
  S.mid({ z: 14, name: 'chain pump chain ' + nm, bbox: [PDN - 0.5, PB - 0.5, PUP + 0.6, PY + 0.6] }, function (g) {
    var s = st.pump, k, y, ph = ((s % 0.75) + 0.75) % 0.75, moving = st.pumpSpd > 0.05, c = g.ctx;
    /* bottom roller and sprocket */
    K.gear(g, PX, PB, 0.15, 6, -s / 0.15, { color: P.LEAD });
    K.gear(g, PX, PY, SR, 8, -s / SR, { color: P.IRONL, spokes: 4 });
    /* saucers going up in the windows, water slugs above each when pumping */
    [[-4.5, -2.0], [-0.9, 0.4]].forEach(function (w) {
      g.push(); g.clipRect(PUP - 0.09, w[0], 0.18, w[1] - w[0]);
      if (moving || w[0] < st.well) { var wl = moving ? w[1] : Math.min(w[1], st.well); g.rect(PUP - 0.09, w[0], 0.18, wl - w[0], { fill: '#3d7fa0', alpha: 0.85 }); }
      for (y = w[0] - 0.75 + ph; y < w[1] + 0.1; y += 0.75) { g.rect(PUP - 0.09, y, 0.18, 0.05, { fill: '#5a3e2a' }); if (g.px > 18) g.line(PUP, y, PUP, y - 0.75, { stroke: P.IRON, lw: 'fine' }); }
      g.pop();
      g.push(); g.clipRect(PDN - 0.07, w[0], 0.14, w[1] - w[0]);
      for (y = w[1] + 0.75 - ph; y > w[0] - 0.1; y -= 0.75) g.rect(PDN - 0.07, y, 0.14, 0.05, { fill: '#5a3e2a' });
      if (g.px > 18) g.line(PDN, w[0], PDN, w[1], { stroke: P.IRON, lw: 'fine' });
      g.pop();
    });
    /* spill in the cistern and the stream along the dale */
    if (moving) { g.rect(PX - 0.4, PY - 0.95 + 0.6, 0.8, 0.12, { fill: '#4d8fb0', alpha: 0.85 }); K.pipeFlow(g, [[PX - 0.5, PY - 0.35], [PX - 1.25, PY - 0.35]], { speed: -1.2, color: '#9fd0e4', size: 0.06 }); }
  });
  }
  chainPump(23.6, 1); chainPump(27.2, 2); var PX = 23.6;
  /* bilge water in the well */
  S.mid({ z: 3, name: 'bilge', bbox: [22.5, -5.6, 27.5, -4.9] }, function (g, t) {
    var lv = st.well; g.rect(22.6, -5.56, 4.8, lv + 5.56, { fill: '#2f5560', alpha: 0.9 });
    g.line(22.6, lv + 0.015 * Math.sin(t * 1.7), 27.4, lv - 0.015 * Math.sin(t * 1.7), { stroke: '#8fbfc8', lw: 1 });
    if (st.pumpSpd > 0.3 && g.px > 16) { var k; for (k = 0; k < 4; k++) g.arc(PX, lv, 0.1 + XS.loop(t + k * 0.25, 1) * 0.4, 0, Math.PI, { stroke: '#8fbfc8', lw: 'hair', alpha: 1 - XS.loop(t + k * 0.25, 1) }); }
  });
  /* the crank: throws 90 degrees apart, grips rising and falling */
  var CRY = dy('LGD', 23.6) + 1.05, SECT = [[19.3, 20.9], [21.1, 22.5], [26.1, 27.1], [27.2, 28.1]];
  S.mid({ z: 44, name: 'pump cranks', bbox: [19, CRY - 0.5, 28.4, CRY + 0.5] }, function (g) {
    var phi = st.pump * Math.PI / 1.18;
    g.line(19.2, CRY, 28.2, CRY, { stroke: P.IRON, lw: 2 });
    SECT.forEach(function (s, k) { var a = phi + k * Math.PI / 2, gy = CRY + 0.3 * Math.sin(a), near = Math.cos(a) > 0; g.line(s[0], CRY, s[0], gy, { stroke: P.IRON, lw: 1.6 }); g.line(s[1], CRY, s[1], gy, { stroke: P.IRON, lw: 1.6 }); g.line(s[0], gy, s[1], gy, { stroke: near ? '#6a6f78' : '#4a4e56', lw: near ? 3 : 2.2, cap: 'round' }); });
  });
  SECT.forEach(function (s, k) {
    [0.3, 0.7].forEach(function (u, j) {
      var x = s[0] + (s[1] - s[0]) * u;
      S.person({ role: 'Seaman at the chain pump', costume: j ? C.sailor({ top: '#e9e2d0', sleeves: 'short' }) : C.sailor(), at: [x, dy('LGD', x)], facing: j ? -1 : 1, minPx: 5, z: 46,
        note: 'Heaving the crank round: thirty turns a minute lifts half a ton of bilge water. Hard work, relieved every few minutes.',
        hidden: function () { return st.pumpSpd < 0.08 && !S.actionRunning('pump'); },
        pose: function () { return st.pumpSpd > 0.08 ? 'pump' : 'stand'; } });
    });
  });

  /* ============================== ELM-TREE PUMP (4.4) ============================== */
  var EX = 26.3, EY = dy('MGD', EX), EPV = [EX + 0.3, EY + 1.1];
  S.back({ z: -13, name: 'elm pump head' }, function (g) {
    box(g, EX - 0.2, EY, 0.4, 0.9, '#8c6b45'); box(g, EX - 0.42, EY + 0.45, 0.25, 0.08, P.OAKS, 'hair');   /* head and spout */
    box(g, EPV[0] - 0.05, EY, 0.1, 1.1, P.OAKS, 'hair');                                                       /* standard */
    g.rect(EX - 0.15, 0.95, 0.3, 1.6, { fill: '#2a3640', stroke: INK, lw: 'hair' });                           /* cutaway window in the trunk (LGD) */
    box(g, EX - 0.75, EY, 0.4, 0.32, '#9a7448', 'hair'); g.rect(EX - 0.72, EY + 0.25, 0.34, 0.05, '#6fa5b8');  /* tub */
  });
  S.mid({ z: 30, name: 'elm pump', bbox: [EX - 0.8, 0.9, EX + 1.8, EY + 2.2] }, function (g, t) {
    var a = 0.55 * Math.sin(st.elm), sx = EPV[0] - 0.3 * Math.cos(a), sy = EPV[1] - 0.3 * Math.sin(a), hx = EPV[0] + 1.3 * Math.cos(a), hy = EPV[1] + 1.3 * Math.sin(a);
    g.line(sx, sy, hx, hy, { stroke: P.OAK, lw: 3.4, cap: 'round' }); g.line(sx, sy, hx, hy, { stroke: INK, lw: 'hair' }); g.circle(EPV[0], EPV[1], 0.04, P.IRON);
    /* piston box in the trunk window: rises when the handle goes down */
    var py = 1.75 + (sy - EPV[1]) * 1.1; g.rect(EX - 0.12, py - 0.08, 0.24, 0.16, { fill: '#5a3e2a', stroke: INK, lw: 'hair' }); g.rect(EX - 0.12, 0.95, 0.24, py - 0.95 - 0.08, { fill: '#3d7fa0', alpha: 0.8 });
    if (g.px > 20) { var op = Math.cos(st.elm) < 0; g.line(EX - 0.08, py + 0.08, EX + (op ? 0.0 : 0.08), py + (op ? 0.16 : 0.08), { stroke: P.LEAD, lw: 'fine' }); }
    if (Math.cos(st.elm) > 0.3) { g.path(function (c) { c.moveTo(EX - 0.42, EY + 0.49); c.quadraticCurveTo(EX - 0.55, EY + 0.5, EX - 0.56, EY + 0.3); }, { stroke: '#8fd0e4', lw: 2.6 }); }
  });
  [[EPV[0] + 1.25, -1], [EPV[0] + 1.55, -1]].forEach(function (m, i) {
    S.person({ role: 'Seaman at the elm-tree pump', costume: C.sailor(), at: [m[0], dy('MGD', m[0])], facing: m[1], minPx: 6, z: 48,
      note: i ? 'Second hand on the brake. This pump draws clean sea water straight through the bottom for washing the decks.' : 'Working the brake, 25 strokes a minute, three litres a stroke into the tub.',
      pose: function () { return { pose: 'pump', u: st.elm }; } });
  });

  /* ============================== BRODIE STOVE (4.7) ============================== */
  var SY = dy('MGD', 46.6), SX0 = V.STOVE ? V.STOVE.x0 : 45.6, SYB = SY + 0.22, UJ = dy('UGD', 46.8) + 1.0;
  S.mid({ z: 10, name: 'stove fire', minPx: 4, bbox: [SX0, SYB + 0.2, SX0 + 0.7, SYB + 1.1] }, function (g, t) {
    if (V.cleared) return; var stoke = XS.loop(t, 20) < 0.12 ? 1.4 : 1;
    K.fire(g, SX0 + 0.08, SYB + 0.27, 0.54, 0.5 * stoke, { intensity: 0.9 * stoke, seed: 7 });
  });
  /* spit with two fowls before the grate, turned by the smoke jack via a chain */
  S.mid({ z: 12, name: 'spit + smoke jack', minPx: 8, bbox: [44.5, SYB, 47.2, UJ + 0.4] }, function (g, t) {
    var sa = t * TAU * 3 / 60, ja = t * TAU * 2, k, sy = SYB + 0.58;
    g.line(44.7, sy, SX0 + 0.02, sy, { stroke: P.IRON, lw: 1.6 }); g.rect(44.62, SY, 0.06, sy - SY + 0.05, { fill: P.IRON });
    [45.0, 45.35].forEach(function (fx, i) { var w = 0.14 + 0.03 * Math.cos(sa * 2 + i); g.ellipse(fx, sy + 0.01 * Math.sin(sa), w, 0.1, { fill: '#c98a4a', stroke: INK, lw: 'hair' }); });
    g.circle(44.7, sy, 0.1, { stroke: P.IRON, lw: 'fine' }); g.line(44.7, sy, 44.7 + 0.1 * Math.cos(sa * 20), sy + 0.1 * Math.sin(sa * 20), { stroke: P.IRON, lw: 'hair' });
    /* smoke jack: vaned wheel in a window of the flue */
    g.rect(46.62, UJ - 0.22, 0.36, 0.44, { fill: '#17181c', stroke: INK, lw: 'hair' });
    for (k = 0; k < 6; k++) { var b = ja + k * TAU / 6; g.line(46.8, UJ, 46.8 + 0.15 * Math.cos(b), UJ + 0.05 * Math.sin(b), { stroke: '#9a9ea6', lw: 1.4 }); }
    if (g.px > 18) { var ch = [[46.7, UJ - 0.2], [46.7, SYB + 1.45], [44.75, sy + 0.12]], i, c = g.ctx; c.beginPath(); for (i = 0; i < 40; i++) { var pp = XS.along(ch, (i * 0.15 + t * 0.2) % 6); if (pp) { c.moveTo(pp[0] + 0.02, pp[1]); c.arc(pp[0], pp[1], 0.02, 0, TAU); } } g.paint({ fill: P.IRONL }); }
  });
  /* R3: galley smoke as flat outlined puffs, drifting aft and to leeward (no translucent discs) */
  var SMY = dy('FC', 46.8) + 1.85;
  S.fx({ z: 0, name: 'galley smoke', minPx: 3, bbox: [30, SMY - 1, 48.5, SMY + 9] }, function (g, t) {
    if (V.cleared) return; var k, N = 7, life = 9;
    for (k = 0; k < N; k++) { var a = XS.loop(t + k * life / N, life), r = (0.16 + 0.09 * a) * (a > life - 1.6 ? (life - a) / 1.6 : 1) * (a < 0.4 ? 0.4 + a * 1.5 : 1);
      V.puff(g, 47.1 - 0.85 * a - 0.04 * a * a, SMY + 0.1 + 0.55 * a - 0.012 * a * a, r, k * 1.7, k % 3 ? '#d8d5ce' : '#cbc7bf', '#aeaaa2'); }
  });
  S.fx({ z: 0, name: 'copper steam', minPx: 10, bbox: [SX0, SYB + 1.2, SX0 + 2.2, SYB + 3.2] }, function (g, t) { var u = XS.loop(t, 11) * 11; if (u > 5) return; for (var k = 0; k < 3; k++) { var a = u - k * 0.8; if (a < 0 || a > 2.4) continue; V.puff(g, SX0 + 1.0 - a * 0.15, SYB + 1.5 + a * 0.45, 0.07 + a * 0.05, k, '#f2f0ea', '#d6d3cb'); } });
  /* the still's drip into a jug, once a second */
  S.mid({ z: 13, name: 'still drip', minPx: 30, bbox: [SX0 - 0.3, SYB + 0.8, SX0 - 0.05, SYB + 1.2] }, function (g, t) { var u = XS.loop(t, 1); g.circle(SX0 - 0.19, SYB + 1.08 - u * 0.2, 0.012, '#bfe3ee'); });
});
