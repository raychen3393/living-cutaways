/* COLOSSEUM part — M3 the velarium: masts, radial ropes and their fan beyond the cut, the floating rope ring,
   the cloth (furled bundle + deployed strips with a travelling lag), the shade it casts, windlasses on the roof
   terrace, backstays (contested), the sailors of the Misenum fleet, and action A2 "Deploy the velarium".
   The rig is a conjectural reconstruction (radial ropes to a central ring), see dossier M3 / 9.1. */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, PI = Math.PI, TAU = XS.TAU, sin = Math.sin, cos = Math.cos, hash = XS.hash;
  var NS = 80, F0 = 0.025;                  // strips drawn (each stands for 3 real strips), cloth starts just inside the mast head
  var tmp = [0, 0], tmp2 = [0, 0];

  /* lead of the far strips while the awning moves: far strips (k ~ 0) lead, the cut strips (k ~ 1) lag */
  S.state.lead = 0;
  S.onUpdate(function (t, dt) {
    var st = S.state, on = S.actionRunning('velarium'), tv = C.aT(S, 'velarium'), tgt = 0;
    var moving = on ? (tv >= 8 && (st.abort ? st.awn > 0.001 : st.awn < 0.999)) : (S.actionCount('velarium') > 0 && st.awn > 0.001);
    if (moving) tgt = on && !st.abort ? 0.09 : -0.07;
    st.lead += XS.clamp(tgt - st.lead, -dt / 4, dt / 4);
  });
  C.velMoving = function (S) { var on = S.actionRunning('velarium'), tv = C.aT(S, 'velarium'), st = S.state; return on ? (tv >= 0 && tv < 8 ? 2 : st.abort ? (st.awn > 0.001 ? -1 : 0) : st.awn < 0.999 ? 1 : 0) : (S.actionCount('velarium') > 0 && st.awn > 0.001 ? -1 : 0); };
  /* deployment of the strip whose projection factor is k (|sin theta|) */
  C.stripS = function (S, k) { return XS.clamp(S.state.awn + S.state.lead * (1 - k), 0, 1); };
  /* mast head lean inward while the ropes take strain */
  C.mastLean = function (S) { return 0.15 * S.state.taut; };

  /* rope point with mast lean (the cut ropes start at the leaning head) */
  function rp(f, k, out) { C.ropePt(S, f, k, out); out[0] -= (k > 0 ? 1 : -1) * C.mastLean(S) * (1 - f) * Math.abs(k); return out; }

  /* ---------------- masts on the cut: dynamic (they lean) ---------------- */
  S.mid({ z: 56, name: 'masts on the cut', bbox: [-79, 43.5, 79, 56.6], minPx: 1.5 }, function (g) {
    var lean = C.mastLean(S);
    [-1, 1].forEach(function (s) {
      var xb = s * 78.1, xh = s * (78.1 - lean);
      g.poly([xb - 0.225, 44.2, xb + 0.225, 44.2, xh + 0.2, 56.0, xh - 0.2, 56.0], { cut: 'timber', lw: 'obj' });
      if (g.px > 6) {
        g.rect(xh - 0.24, 55.5, 0.48, 0.14, { fill: '#3b3a42', stroke: INK, lw: 'hair' });            // iron band at the head
        g.rect(xb - 0.25, 45.9, 0.5, 0.12, { fill: '#3b3a42', stroke: INK, lw: 'hair' });             // strap to the wall
        g.circle(xh - s * 0.32, 55.75, 0.16, { fill: col.timberDk, stroke: INK, lw: 'fine' });        // two sheave blocks
        g.circle(xh - s * 0.32, 55.3, 0.13, { fill: col.timberDk, stroke: INK, lw: 'fine' });
      }
    });
  });

  /* ---------------- the fan of radial ropes beyond the cut, the ring, hauling lines, backstays ---------------- */
  S.mid({ z: 6, name: 'rope fan', bbox: [-96, 0.5, 96, 57], minPx: 1 }, function (g, t) {
    var c = g.ctx, i, j, n = g.px >= 24 ? 120 : g.px >= 8 ? 60 : 40, step = 2 * PI / 2 / n, ry = C.ringY(S);
    c.beginPath();
    for (i = 0; i <= n; i++) {
      var th = -PI / 2 + i * PI / n, k = sin(th);
      for (j = 0; j <= 6; j++) { rp(j / 6, k, tmp); if (j === 0) c.moveTo(tmp[0], tmp[1]); else c.lineTo(tmp[0], tmp[1]); }
    }
    g.paint({ stroke: XS.col.mix(col.rope, '#dfe4de', 0.35), lw: 'hair', alpha: 0.8 });
    /* the ring: seen edge-on it is a straight rope between its two cut points */
    g.line(-12, ry, 12, ry, { stroke: col.rope, lw: g.px > 10 ? 2.2 : 1.4 });
    if (g.px > 10) for (i = -5; i <= 5; i++) g.circle(12 * sin(i * PI / 10), ry, 0.08, { fill: '#6b5a3a' });
    /* backstays from the mast heads to the bollards: dashed, half weight (contested) */
    [-1, 1].forEach(function (s) { g.line(s * (78.1 - C.mastLean(S)), 56, s * 95.5, 1.35, { stroke: col.rope, lw: 'fine', dash: [6, 5], alpha: 0.5 }); });
  });
  /* the two cut ropes, heavier, with their hauling lines down to the windlass */
  S.mid({ z: 57, name: 'cut ropes', bbox: [-79, 33, 79, 56.6], minPx: 1 }, function (g) {
    [-1, 1].forEach(function (s) {
      var pts = [], j; for (j = 0; j <= 16; j++) { rp(j / 16, s, tmp); pts.push([tmp[0], tmp[1]]); }
      g.polyline(pts, { stroke: '#8a6a3a', lw: g.px > 6 ? 1.8 : 1.1 });
      /* hauling line: leading edge -> ring block -> back along the rope (drawn as a second line just under it) -> mast head -> windlass */
      if (g.px > 4) {
        var se = C.stripS(S, 1) * C.FEDGE; rp(se, s, tmp);
        var p2 = [], f; for (f = se; f <= 1.0001; f += (1 - se) / 6) { rp(f, s, tmp2); p2.push([tmp2[0], tmp2[1] - 0.25]); }
        g.polyline(p2, { stroke: col.rope, lw: 'hair' });
        var p3 = []; for (f = 0; f <= 1.0001; f += 1 / 10) { rp(f, s, tmp2); p3.push([tmp2[0], tmp2[1] - 0.4]); }
        g.polyline(p3, { stroke: col.rope, lw: 'hair', alpha: 0.7 });
        g.line(s * (78.1 - C.mastLean(S) - 0.32), 55.3, s * 72.6, 43.9, { stroke: col.rope, lw: 'fine' });
      }
    });
  });

  /* ---------------- the cloth ---------------- */
  var stripK = []; for (var q = 0; q <= NS; q++) stripK.push(sin(-PI / 2 + q * PI / NS));
  S.mid({ z: 7, name: 'awning cloth', bbox: [-79, 33, 79, 57], minPx: 1 }, function (g, t) {
    var c = g.ctx, i, j, sMin = 1, sMax = 0;
    for (i = 0; i <= NS; i++) { var sv = C.stripS(S, Math.abs(stripK[i])); if (sv < sMin) sMin = sv; if (sv > sMax) sMax = sv; }
    var rip = function (f, i) { return 0.15 * sin(TAU * (t / 3 - f * 6) + i * 0.4) * f; };
    if (sMax > 0.01) {
      /* the whole deployed sheet in one polygon: top edge at F0, the leading edge strip by strip */
      c.beginPath(); rp(F0, -1, tmp); c.moveTo(tmp[0], tmp[1]);
      for (i = 0; i <= NS; i++) { rp(F0, stripK[i], tmp); c.lineTo(tmp[0], tmp[1]); }
      for (i = NS; i >= 0; i--) { var fe = Math.max(F0, C.stripS(S, Math.abs(stripK[i])) * C.FEDGE); rp(fe, stripK[i], tmp); c.lineTo(tmp[0], tmp[1] + rip(fe, i)); }
      c.closePath(); g.paint({ fill: col.linen, stroke: INK, lw: 'fine', alpha: 0.93 });
      /* madder-red strips: every sixth real strip = every other drawn strip pair */
      c.beginPath();
      for (i = 0; i < NS; i += 2) {
        if ((i / 2) % 3) continue;
        var f1 = Math.max(F0, C.stripS(S, Math.abs(stripK[i])) * C.FEDGE), f2 = Math.max(F0, C.stripS(S, Math.abs(stripK[i + 1])) * C.FEDGE);
        rp(F0, stripK[i], tmp); c.moveTo(tmp[0], tmp[1]);
        for (j = 1; j <= 4; j++) { rp(F0 + (f1 - F0) * j / 4, stripK[i], tmp); c.lineTo(tmp[0], tmp[1] + (j === 4 ? rip(f1, i) : 0)); }
        for (j = 4; j >= 0; j--) { rp(F0 + (f2 - F0) * j / 4, stripK[i + 1], tmp); c.lineTo(tmp[0], tmp[1] + (j === 4 ? rip(f2, i + 1) : 0)); }
        c.closePath();
      }
      g.paint({ fill: col.awnRed, alpha: 0.85 });
      /* seams between strips, and the underside shade on the far half of the sheet */
      if (g.px > 3.5) {
        c.beginPath();
        for (i = 1; i < NS; i += (g.px > 10 ? 1 : 2)) { var fs = Math.max(F0, C.stripS(S, Math.abs(stripK[i])) * C.FEDGE); rp(F0, stripK[i], tmp); c.moveTo(tmp[0], tmp[1]); rp(fs, stripK[i], tmp); c.lineTo(tmp[0], tmp[1] + rip(fs, i)); }
        g.paint({ stroke: XS.col.shade(col.linen, -0.3), lw: 'hair' });
      }
    }
    /* furled bundles: thick roll lying along each rope just inside the mast, as a band across the far ring */
    var bun = 1 - sMin;
    if (bun > 0.02) {
      var th = 0.8 * bun, fA = F0, fB = F0 + 0.1 * bun;
      c.beginPath(); rp(fA, -1, tmp); c.moveTo(tmp[0], tmp[1] + th * 0.5);
      for (i = 0; i <= NS; i += 4) { rp(fA, stripK[i], tmp); c.lineTo(tmp[0], tmp[1] + th * 0.5); }
      for (i = NS; i >= 0; i -= 4) { rp(fB, stripK[i], tmp); c.lineTo(tmp[0], tmp[1] - th * 0.5); }
      c.closePath(); g.paint({ fill: XS.col.shade(col.linen, -0.1), stroke: INK, lw: 'fine' });
      [-1, 1].forEach(function (s) { rp(fA, s, tmp); rp(fB, s, tmp2); K.bar(g, [[tmp[0], tmp[1]], [tmp2[0], tmp2[1]]], Math.max(0.25, th), XS.col.shade(col.linen, -0.06)); });
      if (g.px > 9) [-1, 1].forEach(function (s) { for (var b = 0; b < 4; b++) { rp(fA + (fB - fA) * (b + 0.5) / 4, s, tmp); g.line(tmp[0] - 0.1, tmp[1] - th * 0.5, tmp[0] + 0.1, tmp[1] + th * 0.5, { stroke: col.rope, lw: 'fine' }); } });
    }
  });

  /* ---------------- shade in the bowl: the single house shadow tone, clipped to the air of the bowl ---------------- */
  var SL = {};
  S.fx({ z: -10, name: 'awning shade', bbox: [-76, -0.2, 76, 37.8] }, function (g) {
    C.shadeLines(S, SL);
    g.push(); g.clip(function (c) { C.bowlPath(c, 48.1); });
    /* r3: stepped horizontal bands that follow the seat rows (no diagonal wedge across the cut); nothing below the
       balteus at 9 m so the podium, the boxes and the sand stay in full light */
    var c = g.ctx, y, xs, xn;
    c.beginPath();
    for (y = 9; y < 37.4; y += 1.4) {   /* r4: stop below the ring / colonnade top (~37.5 m): never on the cloth, attic or women's colonnade */
      var ym = y + 0.7, hb = Math.min(1.4, 37.6 - y); xs = SL.sx + C.SUN * (SL.sy - ym);
      if (xs > -80) c.rect(-80, y, xs + 80, hb);
      if (SL.non) { xn = SL.nx + C.SUN * (SL.ny - ym); if (xn < 80) c.rect(xn, y, 80 - xn, hb); }
    }
    g.paint({ fill: '#1c2436', alpha: 0.2 });
    g.pop();
  });

  /* ---------------- roof terrace fittings on the cut (static) ---------------- */
  [-1, 1].forEach(function (s) {
    S.back({ z: -12, name: 'terrace gear ' + s, bbox: s < 0 ? [-76, 42.5, -62.6, 47.3] : [62.6, 42.5, 76, 47.3], minPx: 3 }, function (g) {
      var X = function (x) { return x * s; };
      /* windlass A-frame (the barrel itself turns: mid band) */
      g.poly([X(72.0), 42.6, X(72.6), 43.75, X(73.2), 42.6], { stroke: col.timberDk, lw: 2.2 });
      g.poly([X(72.15), 42.6, X(72.6), 43.75, X(73.05), 42.6], { stroke: col.timber, lw: 1 });
      /* belaying rail with cleats, rope coils, a tar pot, spare blocks */
      g.rect(Math.min(X(74.9), X(75.5)), 43.45, 0.6, 0.08, { fill: col.timber, stroke: INK, lw: 'hair' });
      g.rect(X(75.2) - 0.04, 42.6, 0.08, 0.95, { fill: col.timberDk, stroke: INK, lw: 'hair' });
      if (g.px > 10) for (var i = 0; i < 3; i++) g.rect(Math.min(X(74.95 + i * 0.2), X(75.05 + i * 0.2)), 43.53, 0.1, 0.08, { fill: '#6b5a3a' });
      [[69.2, 0.55], [70.3, 0.45], [64.6, 0.5]].forEach(function (rc) { g.ellipse(X(rc[0]), 42.72, rc[1], 0.13, { fill: col.rope, stroke: INK, lw: 'fine' }); g.ellipse(X(rc[0]), 42.82, rc[1] * 0.75, 0.1, { fill: XS.col.shade(col.rope, 0.15), stroke: INK, lw: 'hair' }); });
      K.bucket(g, X(66.0), 42.6, { color: '#2b2a33' }); g.rect(X(66.0) - 0.02, 42.95, 0.04, 0.35, { fill: col.timberDk });
      [67.3, 67.7].forEach(function (x) { g.circle(X(x), 42.77, 0.17, { fill: col.timberDk, stroke: INK, lw: 'fine' }); });
      /* stored awning strips rolled on poles under the timber rake */
      for (i = 0; i < 3; i++) g.circle(X(67.4 + i * 0.55), 35.25 + (i === 1 ? 0.48 : 0), 0.25, { fill: col.linen, stroke: INK, lw: 'fine' });
      g.circle(X(68.0), 35.73, 0.25, { fill: col.awnRed, stroke: INK, lw: 'fine' });
      K.bucket(g, X(70.2), 35.0, { color: col.timber }); K.bucket(g, X(70.7), 35.0, { color: col.timber });
      /* ladder N10/S10 terrace -> catwalk, ladder-stair S9 through the hatch */
      K.ladder(g, X(76.05), 42.6, 46.3, { color: col.timberDk });
      K.ladder(g, X(74.8), 39.2, 42.6, { x1: X(73.4), color: col.timber });
      /* catwalk brackets and rail */
      g.line(X(74.85), 46.3, X(75.65), 45.5, { stroke: col.timberDk, lw: 1.2 });
      g.line(X(74.85), 46.3, X(74.85), 47.2, { stroke: col.timberDk, lw: 'fine' }); g.line(X(74.85), 47.2, X(75.7), 47.2, { stroke: col.timberDk, lw: 'fine' });
    });
  });
  /* windlass barrels: end-on, handspikes swapped every half turn; turn at 12 rpm while hauling */
  var wAng = 0;
  S.state.wang = 0;
  S.onUpdate(function (t, dt) { var m = C.velMoving(S); if (m) S.state.wang += (m < 0 ? -1 : 1) * 1.2566 * dt; });
  S.mid({ z: 47, name: 'windlasses', bbox: [-73.3, 43.0, 73.3, 44.5], minPx: 3 }, function (g) {
    [-1, 1].forEach(function (s) {
      var a = S.state.wang * s, cx = s * 72.6, cy = 43.75;
      g.circle(cx, cy, 0.2, { fill: col.timber, stroke: INK, lw: 'fine' });
      if (g.px > 8) { g.arc(cx, cy, 0.13, a, a + 4, { stroke: col.rope, lw: 'fine' });
        for (var i = 0; i < 2; i++) { var b = a + i * PI; g.line(cx + 0.16 * cos(b), cy + 0.16 * sin(b), cx + 0.75 * cos(b), cy + 0.75 * sin(b), { stroke: col.timberDk, lw: 2 }); } }
    });
  });

  /* ---------------- sailors (classiarii) on the cut: 5 per side + one gin-block hoist ---------------- */
  [-1, 1].forEach(function (s) {
    var X = function (x) { return x * s; }, base = s > 0 ? 300 : 320;
    function busy() { return C.velMoving(S) !== 0; }
    S.person({ name: s > 0 ? 'Sextus Ulpius' : 'Lucius Aemilius', role: 'Petty officer (Misenum fleet)', costume: C.cos.sailor(base), at: [X(70.4), 42.6], facing: s,
      pose: function () { var m = C.velMoving(S), tv = C.aT(S, 'velarium');
        if (m === 2 || (tv >= 0 && tv < 2)) return { pose: 'pointUp', prop: 'flag', note: 'Whistle and flag: every crew round the ring must haul at once' };
        if (m) return { pose: 'point', prop: 'flag', note: 'Calling the stroke to the windlass crew' };
        return { pose: 'lookout', prop: undefined, note: 'Watching the wind: the awning is not spread in a strong breeze' }; } });
    for (var w = 0; w < 2; w++) (function (w) {
      S.person({ role: 'Sailor at the windlass', costume: C.cos.sailor(base + 1 + w), at: [X(72.6 + (w ? 0.75 : -0.75)), 42.6], facing: w ? -s : s,
        pose: function () { var m = C.velMoving(S), tv = C.aT(S, 'velarium');
          if (m) return { pose: 'turn', note: 'Heaving on the handspikes: about 12 turns a minute' };
          if (tv > 48 && tv < 54) return { pose: 'haul', note: 'Belaying the hauling line on the cleats' };
          return { pose: w ? 'sitGround' : 'lean', note: 'Off watch until the next signal' }; } });
    })(w);
    S.person({ role: 'Sailor on the catwalk', costume: C.cos.sailor(base + 3), at: [X(75.25), 46.3], facing: s,
      pose: function () { return C.velMoving(S) ? { pose: 'haul', note: 'Feeding the hauling line over the cornice' } : { pose: 'lean', note: 'On the catwalk under the masts, 46 m up' }; } });
    S.person({ role: 'Sailor aloft', costume: C.cos.sailor(base + 4), at: [X(77.9), 48.1], facing: -s, z: 58,
      pose: function () { var m = C.velMoving(S); return m ? { pose: 'ride+reach', note: 'Astride the cornice, casting off the lashings of the bundle' } : { pose: 'ride', note: 'Sitting astride the cornice beside the mast, 48 m above the piazza' }; } });
  });
  /* sailors beyond the cut along the far terrace (small, static) */
  S.back({ z: -39, name: 'far sailors', bbox: [-70, 42.5, 70, 44.5], minPx: 7 }, function (g) {
    for (var i = 0; i < 16; i++) { var th = (-80 + i * 10.6) * PI / 180, x = 75.0 * sin(th); if (Math.abs(x) > 66) continue;
      K.person(g, x, 42.62, { costume: C.cos.sailor(340 + i), pose: i % 3 ? 'stand' : 'turn', facing: i % 2 ? 1 : -1, t: 0, scale: 0.9, seed: i }); }
  });

  /* ---------------- A2: the button ---------------- */
  S.action({ id: 'velarium', label: 'Deploy the velarium', toggle: true,
    desc: 'Sailors tighten 240 ropes and haul the awning out over the seats (sped up about ten times). Press again to furl it.',
    onStart: function (S) { S.state.taut = 0; S.state.abort = S.state.gust ? 1 : 0; }, onEnd: function (S) { S.state.abort = 0; },
    camera: function (p, t) { return t < 45 ? { x: 0, y: 36, w: 175 } : null; } });

  /* ---------------- wind gusts (every 90 s, 4 s): pennants stand out, a hat blows off in the north summa cavea ---------------- */
  C.gustK = function (t) { var g = ((t - 85.95) % 90 + 90) % 90; return g < 4 ? Math.min(1, g / 0.6, (4 - g) / 0.8) : 0; };
  var PEN = []; (function () { for (var i = -60; i <= 60; i += 10) PEN.push(78.1 * sin(i * 1.5 * PI / 180)); PEN.push(-78.1, 78.1); })();
  S.mid({ z: 57, name: 'mast pennants', bbox: [-79, 54, 81, 58], minPx: 2 }, function (g, t) {
    var k = C.gustK(t), c = g.ctx, i;
    c.beginPath();
    for (i = 0; i < PEN.length; i++) { var x = PEN[i], ph = t * (3 + 5 * k) + i, a = XS.lerp(-1.25, -0.05, k) + 0.12 * sin(ph), L = 1.1 + 0.3 * k, w = 0.16;
      var x2 = x + L * cos(a), y2 = 56 + L * sin(a), xm = x + L * 0.5 * cos(a) - 0.12 * sin(ph * 1.3) * sin(a), ym = 56 + L * 0.5 * sin(a) + 0.12 * sin(ph * 1.3) * cos(a);
      c.moveTo(x, 56); c.quadraticCurveTo(xm, ym + w, x2, y2); c.quadraticCurveTo(xm, ym - w, x, 56 - w * 1.4); c.closePath(); }
    g.paint({ fill: col.awnRed, stroke: INK, lw: 'hair' });
  });
  S.mid({ z: 63, name: 'blown hat', bbox: [56, 26, 80, 44], minPx: 4 }, function (g, t) {
    var u = ((t - 85.95) % 90 + 90) % 90; if (u > 7) return;
    var x = 58.6 + u * 2.6, y = 28.6 + 3.6 * u - 0.62 * u * u; if (u > 5.4) { x = 58.6 + 5.4 * 2.6; y = Math.max(C.seatY(x) + 0.05, 28.6 + 3.6 * 5.4 - 0.62 * 5.4 * 5.4); }
    var y0 = C.seatY(x); if (y < y0) y = y0 + 0.02;
    g.push().translate(x, y).rotate(u < 5.4 ? u * 2.2 : 0.3); g.ellipse(0, 0, 0.24, 0.05, { fill: '#d8c27a', stroke: INK, lw: 'hair' }); g.ellipse(0, 0.05, 0.11, 0.07, { fill: '#d8c27a', stroke: INK, lw: 'hair' }); g.pop();
  });
  /* the caption when a gust makes the crews furl instead of setting the awning */
  S.fx({ z: 80, name: 'gust caption', bbox: [-40, 56, 40, 62], minPx: 1 }, function (g) {
    if (!S.state.abort || !S.actionRunning('velarium')) return; var tv = C.aT(S, 'velarium'); if (tv > 30) return;
    g.text('Gust! The petty officers call it off: the sailors furl the awning instead of setting it', 0, 59, { px: 15, fill: '#7a2a2a', halo: true, align: 'center', weight: 600 });
  });
});
