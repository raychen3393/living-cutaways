/* BURJ part — the five actions and their scene-wide effects (sky state, night overlay, lit windows, LED façade,
   strobes, fog deck, dust wall, sway ghost, ride HUD). Local choreography lives with each mechanism:
   'ride' → mech-lifts.js, 'fountain' → ctx-fountain.js, 'wash' → mech-bmu.js. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, sin = Math.sin, hash = XS.hash, clamp = XS.clamp;
  var rideCam = { y: 0, door: 0, v: 0 };

  S.action({ id: 'ride', label: 'Ride to 124', desc: 'Board the double-deck express: 452 m in under a minute, with an ear-pop meter.', duration: 75, cooldown: 3,
    camera: function (p, time) { var s = G.rideState(time, rideCam), e = XS.clamp((time - 8) / 6, 0, 1) * XS.clamp((66 - time) / 5, 0, 1), k = e * e * (3 - 2 * e);
      return { x: -3.4 + 4 * k, y: s.y + 3 + 6 * k, w: 22 + 38 * k }; } });     // board at 22 m wide, widen to 60 m in the shaft so the floors stream past, close in again for the doors
  S.action({ id: 'fountain', label: 'Fountain show', desc: 'Oarsmen, shooters and three 152 m extreme shooters: two and a half minutes of water music.', duration: 150, cooldown: 5,
    camera: function (p, time) { return { x: -200, y: 62, w: 300 }; } });
  S.action({ id: 'wash', label: 'Window-cleaning cycle', desc: 'The level-109 machine rolls out of its garage and lowers a cradle down the glass.', duration: 120, cooldown: 3,
    camera: function (p, time) { return G.washCam ? G.washCam(time) : null; } });     // tracks the cradle (mech-bmu.js loads first)
  S.action({ id: 'night', label: 'Sunset, night and LED show', desc: 'The shadow climbs the tower, windows light up, then the lake face becomes a screen. Press again for dawn.', toggle: true });
  S.action({ id: 'storm', label: 'Fog below, then a shamal', desc: 'A sea of fog with the tower standing clear of it, then a sandstorm and the tower\'s slow sway.', duration: 100, cooldown: 5,
    camera: function (p, time) { if (time < 68) return { x: 60, y: 380, w: 1100 }; var e = XS.smooth(clamp((time - 68) / 5, 0, 1)); return { x: 60 - 60 * e, y: 380 + 320 * e, w: 1100 - 850 * e }; } });   // last 30 s: close on the upper tower to see the sway ghost

  var st = S.state; st.nightT = 0;
  S.onUpdate(function (t, dt, S) {
    var s = S.state, on = S.actionRunning('night');
    s.nightT = clamp(s.nightT + (on ? dt : -dt * 4.5), 0, 95);
    s.night = clamp(s.nightT / 30, 0, 1); s.lit = clamp((s.nightT - 18) / 28, 0, 1);
    var a = S.actionRunning('storm') ? S.actionTime('storm') : -1;
    s.fog = a < 0 ? 0 : a < 35 ? clamp(a / 10, 0, 1) : clamp(1 - (a - 35) / 10, 0, 1);
    s.dust = a < 45 ? 0 : a < 90 ? clamp((a - 52) / 14, 0, 1) : clamp(1 - (a - 90) / 10, 0, 1);
    s.wind = a < 45 ? 0 : a < 90 ? clamp((a - 45) / 8, 0, 1) : clamp(1 - (a - 90) / 8, 0, 1);
  });

  /* ---------- fog deck and dust wall: behind the building (under band), plus a thin veil in front ---------- */
  S.under({ z: 6, name: 'fog deck', bbox: false }, function (g, t) {
    var s = S.state, v = g.view, x, c = g.ctx;
    if (s.fog > 0.01) {
      var a = S.actionTime('storm'), top = a < 35 ? 220 : 220 - 160 * clamp((a - 35) / 10, 0, 1), xr = a < 12 ? -440 + (a / 12) * 1400 : 4000;
      c.beginPath(); c.moveTo(v.x0, -8); for (x = Math.floor(v.x0 / 40) * 40; x < Math.min(v.x1, xr) + 40; x += 40) c.lineTo(Math.min(x, xr), top + 15 * sin(x * 0.011 + t * 0.12) + 6 * sin(x * 0.043 - t * 0.2)); c.lineTo(Math.min(v.x1, xr), -8); c.closePath();
      g.paint({ fill: '#f2f4f2', alpha: 0.93 * s.fog });
      if (a < 35) g.poly([12, top + 6, 60, top + 4, 560, top - 6, 520, top + 14], { fill: '#9aa6b0', alpha: 0.35 * s.fog });      // the tower's shadow on the fog top
    }
    if (s.wind > 0.01) G.dustWall(g, t, v, S.actionTime('storm'), s);
  });
  /* the shamal front (round 4): a billowing, outlined wall in three tones — a pale high plume behind, the main lobed
     head, a dark churning foot — with sand streaks blowing ahead of it. Outlines are stroked before fills so each tone
     reads as one silhouette. xf = the front's foot, moving right at 46 m/s of scene time. */
  G.dustFront = function (a2) { return -520 + (a2 - 45) * 46; };
  G.dustWall = function (g, t, v, a2, s) {
    var c = g.ctx, xf = G.dustFront(a2), al = clamp(s.wind * 2, 0, 1) * (a2 > 90 ? s.wind : 1), x, i;
    if (xf + 120 < v.x0) return;
    function prof(x, H, L) { var u = clamp((xf - x) / L, 0, 1); return H * Math.pow(u, 0.42); }
    function layer(H, L, lead, rr, fill, edge, ph) {
      var pts = [], x, x1 = Math.min(v.x1 + 60, xf + lead);
      c.beginPath(); c.moveTo(Math.max(v.x0 - 60, xf - 3000), -8);
      for (x = Math.max(v.x0 - 60, xf - 3000); x <= x1; x += 18) { var h = prof(x - lead, H, L); c.lineTo(x, h); pts.push(x, h); }
      c.lineTo(x1, -8); c.closePath();
      var blobs = []; for (i = 0; i < pts.length; i += 4) { var bx = pts[i], by = pts[i + 1], r = rr * (0.7 + 0.6 * hash(Math.floor((bx - xf) / 36) + 500, ph)) * (0.5 + 0.5 * clamp(by / H, 0, 1)); if (by > 6) blobs.push([bx + 6 * sin(t * 0.7 + bx * 0.03 + ph), by - r * 0.35, r]); }
      g.paint({ stroke: edge, lw: 'fine', alpha: al }); blobs.forEach(function (b) { c.beginPath(); c.arc(b[0], b[1], b[2], 0, XS.TAU); g.paint({ stroke: edge, lw: 'fine', alpha: al }); });
      c.beginPath(); c.moveTo(Math.max(v.x0 - 60, xf - 3000), -8); for (i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.lineTo(x1, -8); c.closePath(); g.paint({ fill: fill, alpha: al });
      blobs.forEach(function (b) { c.beginPath(); c.arc(b[0], b[1], b[2], 0, XS.TAU); g.paint({ fill: fill, alpha: al }); });
      blobs.forEach(function (b) { c.beginPath(); c.arc(b[0] + b[2] * 0.28, b[1] - b[2] * 0.3, b[2] * 0.55, 0, XS.TAU); g.paint({ fill: XS.col.shade(fill, -0.06), alpha: al * 0.9 }); });
    }
    layer(560, 520, -140, 46, '#dcc08c', '#a88850', 1);     // high plume, behind
    layer(400, 300, 0, 34, '#c9a56a', '#8a6a3a', 2);        // main head
    layer(70, 120, 40, 16, '#a07c48', '#6e5430', 3);        // churning foot, ahead of the head
    if (g.px > 0.4) { c.beginPath(); for (i = 0; i < 60; i++) { var sx = xf + 40 + hash(i, 4) * 260 + ((t * 30 + hash(i, 5) * 200) % 120), sy = 4 + hash(i, 6) * hash(i, 7) * 160; if (sx > v.x0 && sx < v.x1) { c.moveTo(sx, sy); c.lineTo(sx + 14 + 20 * hash(i, 8), sy - 1.5); } } g.paint({ stroke: '#b08a50', lwWorld: 0.8, minLw: 0.8, alpha: al * 0.8 }); }
  };
  S.fx({ z: 30, name: 'weather veil', bbox: false }, function (g, t) {
    var s = S.state, v = g.view;
    if (s.fog > 0.01) { var top = Math.min(v.y1, 200); if (top > v.y0) g.rect(v.x0, v.y0, v.x1 - v.x0, top - v.y0, { fill: '#f2f4f2', alpha: 0.28 * s.fog }); }
    if (s.dust > 0.01) { var xfv = G.dustFront(S.actionTime('storm')), xr = Math.min(v.x1, xfv - 60), k;      // the veil sweeps over the tower with the front (soft 4-step edge), not all at once
      for (k = 0; k < 10; k++) { var xe = Math.min(v.x1, xfv - 60 - k * 22); if (xe > v.x0) g.rect(v.x0, v.y0, xe - v.x0, v.y1 - v.y0, { fill: '#c9a56a', alpha: 0.042 * s.dust }); }
      if (g.px > 1.5) { var c = g.ctx, i, w = v.x1 - v.x0, h = v.y1 - v.y0; c.beginPath(); for (i = 0; i < 70; i++) { var x = v.x0 + ((hash(i, 1) + t * (0.5 + hash(i, 3)) * 17 / w) % 1) * w, y = v.y0 + hash(i, 2) * h; c.moveTo(x, y); c.lineTo(x + 14 / g.px, y - 1 / g.px); } g.paint({ stroke: '#f1dcae', lw: 'fine', alpha: 0.7 * s.dust }); } }
    /* sway: the mode shape exaggerated ×30 as a dashed ghost, and a readout at the tip */
    if (s.wind > 0.2) {
      var pts = [], y; for (y = 0; y <= 828; y += 36) pts.push([G.sway(y, t, S) * 30 + (y < 600 ? -11.5 : -G.hw(y)), y]); pts.push([G.sway(828, t, S) * 30, 828]); for (y = 828; y >= 0; y -= 36) pts.push([G.sway(y, t, S) * 30 + Math.max(G.hw(y), y < 595 ? G.tipY(y) : 0), y]);
      g.polyline(pts, { stroke: P.fire, lw: 'fine', dash: [6, 5], alpha: s.wind });
      g.text('tip ±0.6 m in this gale (drawn ×30) · design figure about 1.5 m', 14, 760, { px: 12, fill: P.fire, align: 'left', halo: true, alpha: s.wind });
    }
  });

  /* ---------- night: the shadow climbs the tower; windows; LED show on the lake face; strobes ---------- */
  function ledColor(n, T, tt) {                           // one pixel row per floor on the W2 face. T = seconds into the LED show
    var y = Y[n], k = Math.floor(T / 7), u = (T % 7) / 7;
    if (T < 0) return null;
    if (T >= 35) return XS.col.alpha('#eaf6ff', 0.3 + 0.2 * sin(XS.TAU * tt / 11));
    if (k === 0) return hash(n, Math.floor(T * 6)) > 0.72 - 0.4 * clamp(1 - Math.abs(y / 620 - u) * 3, 0, 1) ? '#eaf6ff' : null;
    if (k === 1) { var w = (y / 620 - u * 1.6 + 2) % 1; return XS.col.mix(XS.col.mix('#39c0c8', '#6c5fb5', clamp(w * 2, 0, 1)), '#d6a94a', clamp(w * 2 - 1, 0, 1)); }
    if (k === 2) return ((n + Math.floor(T * 8)) % 8 < 2) ? '#d6a94a' : ((n + Math.floor(T * 8)) % 8 === 4 ? '#eaf6ff' : '#2b3a7a');
    if (k === 3) { var b = Math.pow(Math.max(0, sin(u * XS.TAU * 3)), 6); return u > 0.86 ? (y / 620 < (u - 0.86) * 8 ? '#ffffff' : '#7a1f2a') : XS.col.mix('#3a0f1a', '#ff5a6a', b); }
    return hash(n * 7, Math.floor(T * 9 + n * 0.5)) > 0.6 ? '#bfe6ff' : '#1c2a5a';
  }
  S.fx({ z: 10, name: 'night', bbox: false }, function (g, t) {
    var s = S.state, v = g.view, nT = s.nightT; if (nT <= 0.01) return;
    var term = nT * 22 - 60, a = 0.5 * clamp(nT / 12, 0, 1), yT = Math.min(v.y1, term);
    /* the earth's shadow climbs the TOWER only (the sky darkens by itself in the background): a soft 3-step edge,
       then a warm sunset band on the still-lit glass just above it */
    function L(y) { return y < 595 ? Math.min(G.w2x(y + 0.1), -11.5) - 0.5 : -G.hw(y) - 0.4; }
    function R(y) { return y < 595 ? Math.max(11.5, G.tipY(y)) + 0.6 : G.hw(y) + 0.4; }
    function towerBand(ya, yb, st) { ya = Math.max(ya, v.y0, -12); yb = Math.min(yb, v.y1, 830); if (yb <= ya) return; var pts = [], y, step = 3;
      for (y = ya; y < yb; y += step) pts.push(L(y), y, L(Math.min(yb, y + step) - 0.01), Math.min(yb, y + step));
      for (y = yb; y > ya; y -= step) pts.push(R(y - 0.01), y, R(Math.max(ya, y - step)), Math.max(ya, y - step));
      g.poly(pts, st); }
    if (term > v.y0) { towerBand(-12, term - 20, { fill: '#0c1238', alpha: a }); towerBand(term - 20, term - 10, { fill: '#0c1238', alpha: a * 0.66 }); towerBand(term - 10, term, { fill: '#0c1238', alpha: a * 0.33 }); }
    if (term < v.y1 && term > -60) towerBand(term, term + 40, { fill: '#b0502a', alpha: 0.16 * clamp(nT / 6, 0, 1) });
    if (s.lit <= 0) return;
    var c = g.ctx, n0 = G.levelAt(Math.max(0, v.y0)), n1 = Math.min(155, G.levelAt(Math.min(v.y1, 594))), n, i;
    /* W1 interiors glow, unit by unit */
    c.beginPath();
    for (n = n0; n <= n1; n++) { if (hash(n, 91) > s.lit * 1.3) continue; var tp = G.type(n), tip = G.tip(n); if (G.isHome(n)) { var bays = G.bays(n); for (i = 0; i < bays.length; i++) if (!G.unitDark(n, bays[i][0]) && hash(n * 5 + i, 92) < 0.25 + s.lit) c.rect(bays[i][0], Y[n], bays[i][1] - bays[i][0], G.top(n) - Y[n]); } else c.rect(11.5, Y[n], tip - 11.5, G.top(n) - Y[n]); }
    c.save(); c.globalCompositeOperation = 'screen'; g.paint({ fill: '#a06e22', alpha: 0.8 * Math.min(1, s.lit * 1.4) }); c.restore();      // round 4: warm windows in the cut (screen keeps the rooms' detail), unlit units stay dark
    if (g.px > 0.9) { c.beginPath(); for (n = n0; n <= n1; n++) { var tp2 = G.type(n); if (tp2 === 'sky' && n < 100) c.rect(20, Y[n], G.tip(n) - 20.5, 1.3); } g.paint({ fill: '#39c0c8', alpha: 0.5 * s.lit }); }
    /* W2 façade: lit windows, or the LED show (rows = floors) */
    var T = nT - 50;
    if (T >= 0 && S.actionRunning('night')) { for (n = n0; n <= n1; n++) { var col = ledColor(n, T, t); if (col) { var wx = G.w2x(Y[n] + 0.1); g.rect(wx, Y[n] + 0.4, -11.5 - wx, Y[n + 1] - Y[n] - 0.6, { fill: col, alpha: T >= 35 ? 1 : 0.85 }); } } }
    else if (g.px > 0.9) { c.beginPath(); for (n = n0; n <= n1; n++) { if (G.type(n) === 'mech') continue; var wx2 = G.w2x(Y[n] + 0.1), ww = -11.5 - wx2; for (i = 0; i < 5; i++) if (hash(n * 9 + i, 93) < 0.55 * s.lit) c.rect(wx2 + 0.6 + hash(n, i + 20) * (ww - 3), Y[n] + 0.8, 1.6, Y[n + 1] - Y[n] - 1.3); } g.paint({ fill: '#ffd98a', alpha: 0.85 }); }
    if (T > 0 && T < 40 && hash(Math.floor(t * 8), 5) > 0.3) { var d = []; for (i = 0; i < 24; i++) { var yy = hash(i, Math.floor(t * 8)) * 800; d.push((hash(i, 7 + Math.floor(t * 8)) - 0.5) * 2 * Math.max(G.hw(yy), 3), yy); } g.dots(d, Math.max(0.5, 1.2 / g.px), '#ffffff'); }   // façade sparkle strobes
  });
  S.fx({ z: 12, name: 'strobes', bbox: [-3, 618, 3, 831] }, function (g, t) {
    var on = (t % 1.5) < 0.08, n = S.state.night; if (!on) return;
    [[0, 828.6], [1.1, 750.3], [G.hw(705), 705], [G.hw(660), 660], [7.5, 619.8]].forEach(function (p, i) { if (i === 2 && G.strobeDark && G.strobeDark(t)) return; var sx = G.sway(p[1], t, S); [p[0], i ? -p[0] : null].forEach(function (x) { if (x === null) return; g.circle(x + sx, p[1], Math.min(3 / g.px, Math.max(0.35, 1.6 / g.px)), { fill: '#ffffff', alpha: 0.95 }); g.circle(x + sx, p[1], Math.min(7 / g.px, 2.5), { fill: '#ffffff', alpha: 0.18 + 0.2 * n }); }); });     // capped at 3 px, with one soft flash halo
  });

  /* ---------- A1 HUD: screen-fixed strip (drawn in world units from the view rect) ---------- */
  var tmp = { y: 0, door: 0, v: 0 };
  S.fx({ z: 60, name: 'ride HUD', bbox: false }, function (g, t) {
    if (!S.actionRunning('ride')) return; var at = S.actionTime('ride'), s = G.rideState(at, tmp), v = g.view, u = 1 / g.px, alt = Math.max(0, s.y + 5.05), el = clamp(at - 8, 0, 55.2), hpa = 1013 - 0.115 * alt;
    var fade = clamp((75 - at) / 4, 0, 1), x0 = v.x0 + 24 * u, y0 = v.y1 - 96 * u, w = 520 * u, h = 68 * u;
    g.rrect(x0, y0, w, h, 8 * u, { fill: '#141a33', alpha: 0.86 * fade, stroke: P.gold, lw: 1 });
    var cells = [['ALTITUDE', alt.toFixed(0) + ' m'], ['SPEED', s.v.toFixed(1) + ' m/s'], ['TIME', el.toFixed(1) + ' s'], ['AIR PRESSURE', hpa.toFixed(0) + ' hPa']];
    cells.forEach(function (cc, i) { g.text(cc[0], x0 + (20 + i * 112) * u, y0 + 48 * u, { px: 10, fill: '#9fb0d0', align: 'left', font: 'mono', alpha: fade, minPx: 0 }); g.text(cc[1], x0 + (20 + i * 112) * u, y0 + 24 * u, { px: 19, fill: '#fff3c4', align: 'left', weight: 700, alpha: fade, minPx: 0 }); });
    /* the ear: pops each time the pressure has fallen another ~12 hPa (about every 105 m) */
    var pops = Math.floor(alt / 105), since = (alt % 105) / 105, ex = x0 + 486 * u, ey = y0 + 34 * u;
    g.ellipse(ex, ey, 9 * u, 14 * u, { stroke: '#fff3c4', lw: 1.6, alpha: fade }); g.arc(ex - 1 * u, ey, 5 * u, -1.2, 1.6, { stroke: '#fff3c4', lw: 1.2, alpha: fade });
    if (pops > 0 && since < 0.12 && s.v > 0) g.circle(ex, ey, (14 + since * 160) * u, { stroke: P.gold, lw: 2, alpha: (1 - since / 0.12) * fade });
    g.text(pops + ' pop' + (pops === 1 ? '' : 's'), ex, y0 + 8 * u, { px: 9, fill: '#9fb0d0', alpha: fade, minPx: 0 });
    if (at > 63.2) { g.rrect(x0, y0 - 30 * u, w, 26 * u, 6 * u, { fill: '#141a33', alpha: 0.86 * fade, stroke: P.gold, lw: 1 });
      g.text('Arrived: 452 m · 55.2 s · peak 10 m/s (36 km/h) · −52 hPa', x0 + 20 * u, y0 - 17 * u, { px: 13, fill: '#fff3c4', align: 'left', alpha: fade, minPx: 0 }); }
  });
});
