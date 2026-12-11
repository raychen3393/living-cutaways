/* BURJ part — the Dubai Fountain: oarsmen (swinging thin jets), shooters, super shooters and extreme shooters with
   real ballistics (h = v0²/2g). The show is driven by S.actionTime('fountain'); when idle the rings shimmer low. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, P = G.P, sin = Math.sin, cos = Math.cos, GR = 9.81, Y0 = G.LAKE;
  var oars = []; G.RINGS.forEach(function (r, ri) { for (var x = r[0] - r[1] / 2; x <= r[0] + r[1] / 2 + 0.01; x += 2) oars.push({ x: x, ring: ri, i: oars.length, outer: ri === 0 || ri === 4, side: r[0] < -207 ? -1 : r[0] > -207 ? 1 : (x < -207 ? -1 : 1) }); });
  /* shot events: [t0, x, v0] */
  var EV = [], V40 = 28, V73 = 37.8, V152 = 54.6, shooters = [], x, i, k;
  for (x = -345; x <= -70; x += 6) shooters.push(x);
  var supers = [-207, -268, -146, -318, -96, -293, -237, -176, -121], extremes = [-268, -207, -146];
  function chase(t0, dur, rev, v) { for (var i = 0; i < shooters.length; i++) EV.push([t0 + dur * (rev ? shooters.length - 1 - i : i) / shooters.length, shooters[i], v]); }
  chase(25, 9.5, false, V40); chase(35, 9.5, true, V40);
  for (k = 0; k < 3; k++) { var b = 45 + k * 8; EV.push([b, -207, V73], [b + 2, -268, V73], [b + 2, -146, V73], [b + 4, -318, V73], [b + 4, -96, V73]); for (i = 0; i < shooters.length; i += 3) EV.push([b + 5.5 + (i % 2) * 0.4, shooters[i], V40 * 0.8]); }
  extremes.forEach(function (x, i) { EV.push([85 + i * 0.6, x, V152], [112 + i * 0.6, x, V152]); }); supers.forEach(function (x) { EV.push([85.3, x, V73]); });
  chase(96, 6, false, V40); chase(96, 6, true, V40); chase(104, 6, false, V40); chase(104, 6, true, V40); chase(116, 5, true, V40);
  for (k = 0; k < 7; k++) supers.forEach(function (x, i) { if ((i + k) % 3 === 0) EV.push([97 + k * 4, x, V73]); });
  shooters.forEach(function (x) { EV.push([126, x, V40]); }); supers.forEach(function (x) { EV.push([126, x, V73]); }); EV.push([133, -207, V40]);
  G.fountainEvents = EV;
  /* oarsman envelope: height H and lean angle a for nozzle o at show time ts (ts < 0: idle) */
  function oar(o, ts, t, out) {
    var H, a;
    if (ts < 0) { H = o.outer ? 1.4 + 0.8 * sin(t * 0.7 + o.i * 0.5) : 0; a = 0.2 * sin(t * 0.5 + o.i * 0.35); }
    else if (ts < 5) { H = 0.3; a = 0; }
    else if (ts < 25) { H = o.outer ? 8 * XS.clamp((ts - 5) / 3, 0, 1) : 14 * XS.clamp((ts - 12) / 3, 0, 1); a = 0.61 * sin(XS.TAU * ts / 4 - o.i * 0.35); }
    else if (ts < 45) { H = 20; a = ts < 35 ? 0.6 * o.side * sin(XS.TAU * ts / 4) : 0.87 * (o.i % 2 ? 1 : -1) * (Math.floor(ts / 2) % 2 ? 1 : -1) * XS.smooth(XS.clamp((ts % 2) * 2, 0, 1)); }
    else if (ts < 70) { H = 6; a = 0.7 * o.side; }
    else if (ts < 85) { H = 2 + 0.4 * sin(ts * 5 + o.i); a = 0.1 * sin(ts * 2 + o.i); }
    else if (ts < 96) { H = 4 + 10 * XS.clamp((ts - 90) / 6, 0, 1); a = 0.3 * sin(ts * 1.2 - o.i * 0.2); }
    else if (ts < 125) { H = 20; a = 0.75 * sin(XS.TAU * ts / 3); }
    else if (ts < 135) { H = 20 * XS.clamp(1 - (ts - 125) / 2, 0, 1); a = 0; }
    else { H = 0; a = 0; }
    out.H = H; out.a = a;
  }
  var tmp = { H: 0, a: 0 };
  S.mid({ z: 35, name: 'fountain jets', bbox: [-365, -6, -40, 165] }, function (g, t) {
    var ts = S.actionRunning('fountain') ? S.actionTime('fountain') : -1, mini = 1, um = t % 180; if (ts < 0 && um < 40) { ts = 5 + um; mini = XS.clamp((40 - um) / 3, 0, 1); }   // idle: a 40 s taster every 3 minutes
    var c = g.ctx, i, night = S.state.night > 0.5, wind = 1 + 2 * S.state.wind, px = g.px;
    if (S.state.dust > 0.5) return;
    var jc = night ? '#fff0c4' : P.jet;
    /* oarsmen: one path */
    c.beginPath();
    for (i = 0; i < oars.length; i++) { var o = oars[i]; oar(o, ts, t, tmp); tmp.H *= mini; if (tmp.H < 0.2) continue; var tx = o.x + tmp.H * sin(tmp.a) + wind * 0.3, ty = Y0 + tmp.H * cos(tmp.a); c.moveTo(o.x, Y0); c.quadraticCurveTo(o.x + tmp.H * 0.55 * sin(tmp.a), Y0 + tmp.H * 0.75, tx, ty); if (px > 2.5) { c.moveTo(tx, ty); c.quadraticCurveTo(tx + wind * 0.5, ty - tmp.H * 0.1, tx + wind * 0.9, ty - tmp.H * 0.35); } }
    g.paint({ stroke: '#2f5f78', lwWorld: 0.5, minLw: 2.4, cap: 'round' }); g.paint({ stroke: jc, lwWorld: 0.3, minLw: 1.0, cap: 'round' });
    if (ts < 0) return;
    /* shooters: one water column per shot under real gravity (head h = v0·t − g t²/2), tapering upward to a lobed white
       crown; after the apex the crown spreads into falling spray curtains and a mist skirt boils up at the base.
       Shapes are queued, then all outlines are stroked before all fills, so each jet reads as one inked silhouette. */
    var Q = [], ink = night ? '#7a5a2a' : '#2f5f78', wf = night ? '#fff6d8' : '#ffffff', ws = night ? '#efd49a' : '#cfe6f0';
    function blob(x, y, r, a, sh) { Q.push([0, x, y, r, a, sh]); }
    function col(x0, y0, x1, y1, hb, ht, a) { Q.push([1, x0, y0, x1, y1, hb, ht, a]); }
    function strand(x0, y0, cx, cy, x1, y1, lw, a) { Q.push([2, x0, y0, cx, cy, x1, y1, lw, a]); }
    for (i = 0; i < EV.length; i++) {
      var e = EV[i], u = ts - e[0]; if (u < 0) continue; if (mini < 1 || um < 40 && !S.actionRunning('fountain')) { if (e[0] > 42) continue; } var v0 = e[2], T = 2 * v0 / GR; if (u > T + 3) continue;
      var big = v0 > 50, sup = v0 > 35, wb = big ? 1.7 : sup ? 1.1 : 0.55, len = big ? 1.8 : sup ? 1.2 : 0.8, apex = v0 * v0 / (2 * GR), x0 = e[1], dr = wind * 0.25;
      var uh = Math.min(u, T / 2), yh = v0 * uh - 0.5 * GR * uh * uh, ut = Math.max(0, u - T / 2 - len), yt = 0, k = Math.max(0, u - T / 2);
      var top = u < T / 2 ? yh : Math.max(0, apex - 0.5 * GR * 0.55 * k * k), xt = x0 + dr * u, fade = XS.clamp(1 - k / (T / 2 + 3), 0, 1);
      if (top > yt + 0.3) col(x0, Y0 + yt, xt, Y0 + top, wb * (yt > 0 ? 0.6 : 1), wb * 0.5, u < T / 2 ? 1 : 0.95 * fade);
      if (u < T / 2) {                                     // rising: a compact lobed head
        var r = wb * 1.25; blob(xt, Y0 + yh, r, 1, 1); blob(xt - r * 0.65, Y0 + yh - r * 0.55, r * 0.7, 1, 0); blob(xt + r * 0.65, Y0 + yh - r * 0.45, r * 0.72, 1, 1);
      } else {                                             // falling: the crown mushrooms out and drops slower than the core, spray curtains hang from it
        var cy = Math.max(apex * 0.15, apex - 0.5 * GR * 0.3 * k * k), rr = wb * (0.95 + k * (big ? 0.7 : 0.55)), cx = xt + dr * k * 2, fl = Math.max(rr, cy * XS.clamp(k / (T * 0.3), 0, 1));
        if (fade > 0.03) {
          var fb = Y0 + cy - fl, bw = rr * (1.0 + 0.8 * fl / Math.max(cy, 1));
          Q.push([3, [cx - rr * 0.8, Y0 + cy, cx - bw + dr * 4, fb, cx + bw + dr * 6, fb, cx + rr * 0.8, Y0 + cy], 0.42 * fade]);
          for (var q = -2; q <= 2; q++) { var sx = cx + q * rr * 0.4; strand(sx, Y0 + cy, sx + q * rr * 0.3 + dr * 3, Y0 + cy - fl * 0.4, cx + q * bw * 0.42 + dr * 5, fb + fl * 0.04, wb * 0.18, 0.8 * fade); }
          blob(cx, Y0 + cy + rr * 0.2, rr, fade, 1); blob(cx - rr * 0.8, Y0 + cy - rr * 0.15, rr * 0.75, fade, 0); blob(cx + rr * 0.85, Y0 + cy - rr * 0.1, rr * 0.78, fade, 1); blob(cx - rr * 0.3, Y0 + cy + rr * 0.75, rr * 0.6, fade, 0); blob(cx + rr * 0.45, Y0 + cy + rr * 0.65, rr * 0.55, fade, 1);
        }
      }
      var ma = XS.clamp(1 - u / (T + 3), 0, 1) * XS.clamp(u * 3, 0, 1), mr = wb * (1.1 + u * (big ? 0.35 : 0.25));       // mist skirt boiling up round the nozzle
      if (ma > 0.03) { blob(x0, Y0 + mr * 0.25, mr, ma, 1); blob(x0 - mr * 0.9, Y0 + mr * 0.05, mr * 0.7, ma, 0); blob(x0 + mr * 1.0 + dr * u, Y0 + mr * 0.1, mr * 0.75, ma, 1); }
    }
    function pathOf(sh) {
      c.beginPath();
      if (sh[0] === 0) c.arc(sh[1], sh[2], sh[3], 0, XS.TAU);
      else if (sh[0] === 1) { c.moveTo(sh[1] - sh[5], sh[2]); c.lineTo(sh[3] - sh[6], sh[4]); c.lineTo(sh[3] + sh[6], sh[4]); c.lineTo(sh[1] + sh[5], sh[2]); c.closePath(); }
      else if (sh[0] === 3) { var pp = sh[1]; c.moveTo(pp[0], pp[1]); for (var m = 2; m < pp.length; m += 2) c.lineTo(pp[m], pp[m + 1]); c.closePath(); }
      else { c.moveTo(sh[1], sh[2]); c.quadraticCurveTo(sh[3], sh[4], sh[5], sh[6]); }
    }
    if (Q.length) {
      g.push(); g.clip(function (c) { c.rect(-400, Y0, 400, 200); });     // nothing below the water line
      var j, sh, al = function (sh) { return sh[0] === 0 ? sh[4] : sh[0] === 1 ? sh[7] : sh[0] === 3 ? sh[2] : sh[8]; };
      for (j = 0; j < Q.length; j++) { sh = Q[j]; pathOf(sh); if (sh[0] === 2) continue; if (sh[0] === 3) g.paint({ stroke: ink, lw: 'hair', alpha: al(sh) * 0.6 }); else g.paint({ stroke: ink, lwWorld: 0.5, minLw: 2, join: 'round', alpha: al(sh) }); }
      for (j = 0; j < Q.length; j++) { sh = Q[j]; pathOf(sh); if (sh[0] === 2) g.paint({ stroke: wf, lwWorld: sh[7], minLw: 1, cap: 'round', alpha: al(sh) }); else g.paint({ fill: wf, alpha: al(sh) }); }
      for (j = 0; j < Q.length; j++) { sh = Q[j]; if (sh[0] === 0 && sh[5]) { c.beginPath(); c.arc(sh[1] + sh[3] * 0.25, sh[2] - sh[3] * 0.25, sh[3] * 0.62, 0, XS.TAU); g.paint({ fill: ws, alpha: sh[4] * 0.8 }); } else if (sh[0] === 1) { c.beginPath(); c.moveTo(sh[1] + sh[5] * 0.15, sh[2]); c.lineTo(sh[3] + sh[6] * 0.1, sh[4]); c.lineTo(sh[3] + sh[6] * 0.85, sh[4]); c.lineTo(sh[1] + sh[5] * 0.85, sh[2]); c.closePath(); g.paint({ fill: ws, alpha: sh[7] * 0.8 }); } }
      g.pop();
    }
    if (ts > 70 && ts < 96) for (i = 0; i < 9; i++) g.ellipse(-330 + i * 32 + (ts - 70) * 0.9, Y0 + 2.5 + (i % 3), 9, 1.6, { fill: '#eef7f8', alpha: 0.25 });        // mist drifting right in the hush
  });
  /* round 4, close zoom: the nozzle heads just under the surface (oarsmen on swivels, shooters as fat barrels) and ripples */
  S.mid({ z: 34, name: 'fountain nozzles', bbox: [-350, Y0 - 1.2, -66, Y0 + 0.3], minPx: 7 }, function (g, t) {
    var i, c = g.ctx;
    for (i = 0; i < oars.length; i++) { var x = oars[i].x; if (!g.vis(x - 0.3, Y0 - 1, x + 0.3, Y0 + 0.2)) continue; g.rect(x - 0.04, Y0 - 0.9, 0.08, 0.8, '#3f4a52'); g.rrect(x - 0.16, Y0 - 0.16, 0.32, 0.12, 0.05, { fill: '#8d969c', stroke: XS.INK, lw: 'hair' }); g.rect(x - 0.05, Y0 - 0.04, 0.1, 0.05, '#22252c'); }
    for (i = 0; i < shooters.length; i++) { var sx = shooters[i]; if (!g.vis(sx - 0.4, Y0 - 1, sx + 0.4, Y0 + 0.2)) continue; g.rrect(sx - 0.22, Y0 - 0.95, 0.44, 0.85, 0.08, { fill: '#59616d', stroke: XS.INK, lw: 'hair' }); g.rect(sx - 0.1, Y0 - 0.1, 0.2, 0.07, '#22252c'); }
    c.beginPath(); for (i = 0; i < 40; i++) { var rx = -345 + ((i * 7.3 + t * 0.4 * (1 + (i % 3))) % 275); if (!g.vis(rx - 1, Y0 - 0.2, rx + 1, Y0 + 0.2)) continue; c.moveTo(rx, Y0 - 0.05); c.quadraticCurveTo(rx + 0.3, Y0 + 0.03, rx + 0.6, Y0 - 0.05); } g.paint({ stroke: '#d8eef2', lw: 'hair', alpha: 0.8 });
  });
  /* under-water lights at night */
  S.fx({ z: 2, name: 'fountain lights', bbox: [-346, -6.5, -70, -5], minPx: 0.9 }, function (g) { if (S.state.night < 0.5) return; var d = []; for (var i = 0; i < oars.length; i += 2) d.push(oars[i].x, Y0 - 0.2); g.dots(d, 0.5, { fill: '#ffe6a0', alpha: 0.9 }); });
  /* the true-scale marker: 152.4 m against the tower */
  S.back({ z: -20, name: 'jet height marker', bbox: [-60, 151, -34, 154], minPx: 2.5 }, function (g) { g.line(-52, 152.4, -35.5, 152.4, { stroke: P.cold, lw: 'fine', dash: [4, 3] }); g.text('152 m: top of the tallest fountain jets', -52.5, 152.4, { size: 0.9, fill: P.cold, align: 'right', minPx: 6 }); });
  /* maintenance pontoon (story S12 lives in stories.js; the pontoon itself is here) */
  S.mid({ z: 44, name: 'pontoon', bbox: [-246, -6, -234, -3], minPx: 2 }, function (g, t) { var y = Y0 + 0.03 * sin(t * 1.1); g.rect(-244, y - 0.15, 8, 0.45, { fill: '#e8742a', stroke: XS.INK, lw: 'fine' }); g.rect(-243, y + 0.3, 1.2, 0.8, { fill: '#59616d', stroke: XS.INK, lw: 'hair' }); });
  G.PONT = [-240, Y0 + 0.3];
});
