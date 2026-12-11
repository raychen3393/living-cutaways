/* SHUTTLE part — the launch set piece at the pad (dossier M7, M13, A1 stage 2):
   the sound-suppression water (pipes, deflector jets, hole curtains, rainbirds, the tower tank draining), the booster flame,
   fire and steam in the flame trench, and the clouds: SSME steam out of the south mouth, booster smoke out of the north
   mouth, the cloud welling round the platform, and the exhaust column the vehicle leaves behind.
   Clouds are closed-form puffs (any time can be evaluated) drawn flat in three tones: one shadow, one body, one highlight. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C, INK = XS.INK, lerp = XS.lerp, clamp = XS.clamp, sin = Math.sin, cos = Math.cos, exp = Math.exp, PI = Math.PI, TAU = PI * 2, H = XS.hash;
  var D = X.DEFL, TR = X.TRENCH;

  /* ---------------- time base: seconds about booster ignition, for the launch and for the slow-motion engine start ---------------- */
  var ct = { T: 0, srb: true, fade: 1, on: false, k: -1 };
  X.cloudT = function () {
    if (ct.k === S.t) return ct; ct.k = S.t; ct.on = false;
    if (S.actionRunning('launch')) { var a = S.actionTime('launch'); if (a >= 36 && a < 116) { ct.on = true; ct.T = a - 67; ct.srb = true; ct.fade = clamp((116 - a) / 7, 0, 1); } }
    else if (S.actionRunning('slowmo')) { var s = S.actionTime('slowmo'); ct.on = true; ct.T = s / 5 - 6.6; ct.srb = false; ct.fade = clamp((30 - s) / 4, 0, 1); }
    return ct;
  };
  function lift(T) { return T > 0 ? X.interp(X.LIFT, T) : 0; }
  function faceL(x) { return -12.8 + (x - D.l[0]) * (D.apex[1] - D.l[1]) / (D.apex[0] - D.l[0]); }      // orbiter-side face of the deflector
  function faceR(x) { return D.apex[1] - (x - D.apex[0]) * (D.apex[1] - D.r[1]) / (D.r[0] - D.apex[0]); } // booster-side face

  /* =========================== CLOUD SOURCES =========================== */
  var PAL = {
    steam: ['#bcc8ce', '#eef1f1', '#ffffff'],
    smoke: ['#a39478', '#d8ccb4', '#efe8d8'],
    pad:   ['#b8b2a4', '#e9e3d6', '#faf7f0']
  };
  // kind 'trench': runs along the trench at vT, leaves by the mouth (or rises out of the open top at an escape point), then rolls and climbs
  var SRC = [
    { pal: 'steam', kind: 'trench', t0: -6.0, t1: 7, rate: 15, life: 34, seed: 11, srb: false, xa: -11, xb: -5, ya: -11.6, yb: -8.5, dir: -1, vT: 42, mouth: -68, escP: 0.3, ea: -64, eb: -30,
      rT0: 2.2, rT1: 4.6, v2: 46, tau2: 2.6, Hr: 34, tauY: 6, rMax: 17, tauR: 5, wind: -4 },
    { pal: 'smoke', kind: 'trench', t0: 0.25, t1: 7.5, rate: 17, life: 36, seed: 23, srb: true, xa: 8, xb: 13, ya: -11.8, yb: -6.5, dir: 1, vT: 140, mouth: 81, escP: 0.35, ea: 24, eb: 78,
      rT0: 3.0, rT1: 5.2, v2: 70, tau2: 1.25, Hr: 30, tauY: 3.2, rMax: 18, tauR: 3.5, wind: -1.6 },
    { pal: 'pad', kind: 'pad', t0: 0.8, t1: 10, rate: 12, life: 30, seed: 37, srb: true },
    { pal: 'smoke', kind: 'column', t0: 1.6, t1: 22, rate: 15, life: 70, seed: 41, srb: true },
    { pal: 'steam', kind: 'after', t0: 6, t1: 49, rate: 3.5, life: 13, seed: 53, srb: true }
  ];
  var BUF = { steam: new Float64Array(3 * 1400), smoke: new Float64Array(3 * 1400), pad: new Float64Array(3 * 600) }, NB = { steam: 0, smoke: 0, pad: 0 };
  var INSETS = [[-256, -120, 70], [60, 124, 80], [208, 290, 70]];       // x0, x1, max cloud top below the framed plates

  function emit(pal, x, y, r) {
    // keep the plates in the sky clear; no cloud below the ground
    var j, gy = X.groundY(x); if (x > -68 && x < 81 && y < 0) gy = -12.8;
    if (y < gy + 0.72 * r) y = gy + 0.72 * r;
    for (j = 0; j < 3; j++) { var q = INSETS[j]; if (x > q[0] - r && x < q[1] + r && y + r > q[2]) y = q[2] - r; }
    var b = BUF[pal], n = NB[pal]; if (n * 3 + 3 > b.length) return; b[n * 3] = x; b[n * 3 + 1] = y; b[n * 3 + 2] = r; NB[pal] = n + 1;
  }
  function runSource(src, T) {
    if (T < src.t0) return;
    var i0 = Math.max(0, Math.floor((T - src.life - src.t0) * src.rate) - 1), i1 = Math.floor((Math.min(T, src.t1) - src.t0) * src.rate), i;
    for (i = i0; i <= i1; i++) {
      var h1 = H(i, src.seed), tb = src.t0 + (i + 0.7 * h1) / src.rate, age = T - tb; if (age < 0 || age > src.life) continue;
      var h2 = H(i, src.seed + 1), h3 = H(i, src.seed + 2), h4 = H(i, src.seed + 3), h5 = H(i, src.seed + 4), h6 = H(i, src.seed + 5);
      var x, y, r, k, fade = clamp((src.life - age) / 7, 0, 1);
      if (src.kind === 'trench') {
        var xs = lerp(src.xa, src.xb, h2), ys = lerp(src.ya, src.yb, h3), esc = h4 < src.escP, xe = esc ? lerp(src.ea, src.eb, h5) : src.mouth, tE = Math.abs(xe - xs) / src.vT;
        if (age < tE) {                                     // racing along the trench floor
          x = xs + src.dir * src.vT * age; r = lerp(src.rT0, src.rT1, age / tE) * (0.8 + 0.4 * h6); y = ys + 0.9 * sin(age * 4 + i);
          if (y > -0.8 - r * 0.85) y = -0.8 - r * 0.85; if (y < -12.8 + r * 0.7) y = -12.8 + r * 0.7;
        } else {
          var a2 = age - tE, rx = src.rT1 * (0.8 + 0.4 * h6), vx, vy, tau, Hr = src.Hr * (0.55 + 0.9 * h6), y0;
          if (esc) { vx = src.dir * src.vT * 0.12; vy = 16 + 10 * h5; tau = 1.1; y0 = -1.5; Hr *= 0.7; }
          else { vx = src.dir * src.v2 * (0.7 + 0.6 * h5); vy = 3 + 5 * h3; tau = src.tau2; y0 = -8.5; }
          k = 1 - exp(-a2 / tau);
          x = xe + vx * tau * k + src.wind * a2; y = y0 + vy * tau * k + Hr * (1 - exp(-a2 / src.tauY));
          r = rx + (src.rMax * (0.55 + 0.7 * h2) - rx) * (1 - exp(-a2 / src.tauR));
          x += src.wind * 0.6 * a2 * clamp(y / 60, 0, 1);    // shear: tops lean away downwind
          if (esc && src.pal === 'steam') { var cap = -1.5 + r * 0.85 + 1.6 * Math.max(0, a2 - 2.5); if (y > cap) y = cap; }   // wells up from the trench rim, never a lone balloon
        }
      } else if (src.kind === 'pad') {                      // boiling up round the platform and the foot of the tower
        var px = lerp(-27, 23, h2), py = lerp(0.5, 13, h3), dx = px - 2;
        k = 1 - exp(-age / 1.8); x = px + (dx * 0.5 + (h4 - 0.5) * 10) * k - 3 * age; y = py + (5 + 9 * h5) * k + 14 * (1 - exp(-age / 7)) * h6;
        r = 2.5 + (6 + 8 * h4) * (1 - exp(-age / 3.5));
      } else if (src.kind === 'column') {                   // the trail of booster smoke the vehicle leaves in the sky
        var hb = lift(tb), yb = Math.max(17, 15.45 + hb - Math.min(150, 15.45 + hb + 5.5) * (0.55 + 0.4 * h3));
        r = 4.2 + 8 * (1 - exp(-age / 9)) * (0.7 + 0.5 * h4);
        x = X.SRBX + (h2 - 0.5) * 4 + (-0.6 - 2.4 * clamp(yb / 120, 0, 1.2)) * age; y = yb + 0.35 * age + (h5 - 0.5) * 3;
      } else {                                             // 'after': wisps out of the wet trench for a minute
        x = h2 < 0.5 ? lerp(-64, -28, h3) : lerp(24, 78, h3); y = -3 + 1.6 * age; r = 1.8 + 3.5 * (age / src.life); x += -2.5 * age; fade = clamp(age / 2, 0, 1) * clamp((src.life - age) / 5, 0, 1);
      }
      emit(src.pal, x, y, r * fade);
    }
  }
  function passFill(g, b, n, ox, oy, rk, minR, col) {
    var c = g.ctx, v = g.view, j, any = false; c.beginPath();
    for (j = 0; j < n; j++) { var r = b[j * 3 + 2]; if (r < minR) continue; var x = b[j * 3] + ox * r, y = b[j * 3 + 1] + oy * r, rr = r * rk;
      if (x + rr < v.x0 || x - rr > v.x1 || y + rr < v.y0 || y - rr > v.y1) continue; c.moveTo(x + rr, y); c.arc(x, y, rr, 0, TAU); any = true; }
    if (any) g.paint({ fill: col });
  }
  function drawGroup(g, pal) {
    var b = BUF[pal], n = NB[pal], P = PAL[pal]; if (!n) return;
    passFill(g, b, n, 0.13, -0.15, 1.0, 0, P[0]);           // shadow rim (light from the upper left)
    passFill(g, b, n, -0.02, 0.03, 0.9, 0, P[1]);           // body
    if (g.px * 3 > 2) passFill(g, b, n, -0.32, 0.3, 0.46, 2.2, P[2]);   // highlights on the sunny side of each bulge
  }
  S.fx({ z: 2, name: 'launch clouds', bbox: false }, function (g) {
    var c = X.cloudT(); if (!c.on) return; var i;
    NB.steam = NB.smoke = NB.pad = 0;
    for (i = 0; i < SRC.length; i++) { var s = SRC[i]; if (s.srb && !c.srb) continue; runSource(s, c.T); }
    if (c.fade < 1) g.alpha(c.fade);
    var n0 = NB.smoke; drawGroup(g, 'smoke'); drawGroup(g, 'steam'); drawGroup(g, 'pad');
    if (c.fade < 1) g.alpha(1);
    X.cloudCount = n0 + NB.steam + NB.pad;
  });

  /* =========================== BOOSTER FLAME (vehicle frame; nozzle exit at y 15.45) =========================== */
  var FL = new Float64Array(2 * 64);
  function flamePoly(g, x, y, len, wf, t, ph, st) {
    var n = 22, i, c = g.ctx; c.beginPath();
    for (i = 0; i <= n; i++) { var u = i / n, d = len * u, w = wf(d, u) * (1 + 0.09 * sin(d * 0.21 - t * 47 + ph) + 0.05 * sin(d * 0.6 + t * 31 + ph * 2)); FL[i * 2] = x - w; FL[i * 2 + 1] = y - d; if (i) c.lineTo(x - w, y - d); else c.moveTo(x - w, y - d); }
    for (i = n; i >= 0; i--) { var u2 = i / n, d2 = len * u2, w2 = wf(d2, u2) * (1 + 0.09 * sin(d2 * 0.19 - t * 43 + ph + 1.7) + 0.05 * sin(d2 * 0.7 - t * 29)); c.lineTo(x + w2, y - d2); }
    c.closePath(); g.paint(st);
  }
  X.srbPlume = function (g, len, t, cx) {
    var x = cx == null ? X.SRBX : cx, y = 15.45, T = X.ph(S).T; if (T == null) return;
    var grow = clamp((T - 0.12) / 0.3, 0, 1); if (grow <= 0) { if (T >= 0) g.circle(x, y - 0.4, 1.4 + 6 * T, { fill: '#ffffff' }); return; }
    var L = len * grow;
    flamePoly(g, x, y, L, function (d, u) { return 1.95 + 3.4 * (1 - exp(-d / 7)) + d * 0.03 - (u > 0.86 ? (u - 0.86) * 30 : 0); }, t, 0, { fill: '#ffb340', stroke: INK, lw: 'hair', alpha: 1 });
    flamePoly(g, x, y, L * 0.93, function (d, u) { return 1.8 + 2.6 * (1 - exp(-d / 7)) + d * 0.022 - (u > 0.8 ? (u - 0.8) * 18 : 0); }, t, 2, { fill: '#ffe680' });
    flamePoly(g, x, y, L * 0.72, function (d, u) { return 1.45 + 1.4 * (1 - exp(-d / 6)) + d * 0.008 - (u > 0.7 ? (u - 0.7) * 9 : 0); }, t, 4, { fill: '#fffbe6' });
    if (T < 0.45) g.circle(x, y - 1, 3.5 * (1 - T / 0.45) + 1, { fill: '#ffffff' });             // ignition burst at the nozzle
  };

  /* =========================== FIRE, STEAM AND WATER IN THE TRENCH (world, mid band, behind the clouds) =========================== */
  function water(g) { return { fill: '#e2f3ee', stroke: '#7fb5aa', lw: 'hair' }; }
  var JETS = [[D.apex[0], D.apex[1], -1], [D.apex[0], D.apex[1], 1], [-2.0, -2, -1], [-7.27, -5, -1], [2.74, -2, 1], [5.81, -5, 1], [-12.5, -8, -1], [9.0, -8.2, 1]];
  var CURT = [[-14.0, 1], [-4.6, -1], [3.3, 1], [9.4, -1]];
  X.deluge = function (S) {        // 0..1 flow at the pad, and the front position in the pipes
    var c = X.cloudT(); if (!c.on) return 0; var T = c.T; if (!c.srb) return clamp((S.actionTime('slowmo') - 1) / 3, 0, 0.8);
    return clamp((T + 8.2) / 1.6, 0, 1) * clamp((44 - T) / 14, 0, 1);
  };
  S.mid({ z: 29, name: 'deluge water', bbox: [-30, -13, 24, 22] }, function (g, t) {
    var c = X.cloudT(); if (!c.on) return; var w = X.deluge(S), T = c.T, i, j; if (w <= 0) return;
    // jets fanning both ways from the deflector crest and faces: ballistic arcs, 6 m throw
    for (i = 0; i < JETS.length; i++) { var q = JETS[i], vx = q[2] * (4.6 + 0.6 * sin(t * 7 + i)) * w, vy = 3.2 * w, pts = []; for (j = 0; j <= 8; j++) { var s = j * 0.13; pts.push([q[0] + vx * s, q[1] + vy * s - 4.9 * s * s]); }
      g.polyline(pts, { stroke: '#7fb5aa', lwWorld: 0.42, minLw: 1.5, cap: 'round' }); g.polyline(pts, { stroke: '#eaf7f3', lwWorld: 0.26, minLw: 1, cap: 'round' }); }
    // curtains of water falling from the nozzle rings round the two holes onto the deflector
    for (i = 0; i < CURT.length; i++) { var cx = CURT[i][0], s2 = CURT[i][1], yb = cx < 1 ? faceL(cx) : faceR(cx), wd = 0.55 * w, wob = 0.12 * sin(t * 13 + i * 2);
      g.poly([cx, 6.71, cx + s2 * wd, 6.71, cx + s2 * (wd + 0.5) + wob, yb + 0.4, cx - s2 * 0.2 + wob, yb], water(g));
      if (g.px > 8) g.line(cx + s2 * wd * 0.5, 6.5, cx + s2 * wd * 0.7 + wob, yb + 1, { stroke: '#ffffff', lw: 'fine' }); }
    // water pooling and running along the trench floor (it drains to the pond, x -321)
    g.rect(-21, -12.8, 35, 0.3 + 0.35 * w, { fill: '#9fcfc4', stroke: '#6f9f96', lw: 'hair' }); g.rect(-68, -12.8, 47, 0.18 * w, { fill: '#9fcfc4' }); g.rect(14, -12.8, 67, 0.18 * w, { fill: '#9fcfc4' });
    // rainbirds (from T-0): mushroom fountains 10 m across that flood the deck, and sheets pouring off its edges
    var rb = c.srb ? clamp(T / 1.4, 0, 1) * clamp((40 - T) / 12, 0, 1) : 0;
    if (rb > 0) {
      [-20, -1.5, 13].forEach(function (x, k) { var R = 5 * rb, top = 17.9 + 1.9 * rb, f = 1 + 0.04 * sin(t * 11 + k);
        [-1, 1].forEach(function (sg) { g.path(function (cc) { cc.moveTo(x + sg * 0.5, 17.7); cc.quadraticCurveTo(x + sg * R * 0.35 * f, top + 0.6 * rb, x + sg * R * f, 14.45); cc.lineTo(x + sg * (R * f - 0.6 * rb), 14.45); cc.quadraticCurveTo(x + sg * R * 0.3, top - 0.9 * rb, x + sg * 0.2, 17.95); cc.closePath(); }, water(g)); });
        if (g.px > 6) for (var m = 0; m < 5; m++) { var u = (m + 0.5) / 5, sgn = m % 2 ? 1 : -1; g.circle(x + sgn * R * u * 0.9, 14.6 + 1.6 * sin(u * PI) * rb + 0.2 * sin(t * 17 + m), 0.12, '#ffffff'); }
      });
      g.rect(-26.4, 14.33, 47, 0.16 * rb, { fill: '#cfe9e2' });
      [[-26.4, -1], [20.6, 1]].forEach(function (q, k) { var wb = 0.1 * sin(t * 9 + k); g.poly([q[0], 14.45, q[0] + q[1] * 0.25, 14.45, q[0] + q[1] * (0.9 + wb), 0, q[0] + q[1] * 0.2, 0], water(g)); });
    }
  });
  // the water front in the pipes: tower -> two 2.1 m mains -> riser -> the 1.2 m mains along the trench wall -> the deflector (15 m/s)
  var PIPE = [[130, -11.75], [82, -11.75], [80.6, -11.75], [80.6, -3.2], [8, -3.2]];
  var PLEN = XS.pathLen(PIPE), PBUF = [];
  S.mid({ z: 3, name: 'deluge front in the pipes', bbox: [6, -13, 132, -2], minPx: 1.5 }, function (g, t) {
    var c = X.cloudT(); if (!c.on || !c.srb) return; var d = (c.T + 16) * 15; if (d <= 0 || c.T > 40) return; d = Math.min(d, PLEN);
    PBUF.length = 0; var acc = 0, i; PBUF.push(PIPE[0]);
    for (i = 1; i < PIPE.length; i++) { var sl = XS.dist(PIPE[i - 1], PIPE[i]); if (acc + sl >= d) { var u = (d - acc) / sl; PBUF.push([lerp(PIPE[i - 1][0], PIPE[i][0], u), lerp(PIPE[i - 1][1], PIPE[i][1], u)]); break; } acc += sl; PBUF.push(PIPE[i]); }
    K.pipeFlow(g, PBUF, { speed: 15, color: '#d8f2ff', size: 0.5, alpha: 0.9 });
    if (PBUF.length > 1 && d < PLEN) { var e = PBUF[PBUF.length - 1]; g.circle(e[0], e[1], 0.5, { fill: '#ffffff', stroke: '#3f7fc4', lw: 'fine' }); }
  });
  // the tank on the water tower drains in about 40 s: sight-glass strip on its side
  S.mid({ z: 3, name: 'water tower sight glass', bbox: [134.8, 60, 136.2, 75.6], minPx: 1.5 }, function (g) {
    var c = X.cloudT(), lv = 1; if (c.on && c.srb) lv = clamp(1 - (c.T + 16) / 41, 0, 1);
    g.rect(135.0, 60.6, 0.7, 14.4, { fill: '#2b3440', stroke: INK, lw: 'hair' }); g.rect(135.1, 60.7, 0.5, 14.2 * lv, { fill: '#5fa8d8' });
    if (lv < 1 && lv > 0) g.line(134.7, 60.7 + 14.2 * lv, 136, 60.7 + 14.2 * lv, { stroke: '#ffffff', lw: 'fine' });
  });

  /* fire in the trench (booster side) and the main-engine jets striking the deflector */
  var FB = [];
  S.mid({ z: 30, name: 'trench fire', bbox: [-22, -13, 83, 8] }, function (g, t) {
    var c = X.cloudT(); if (!c.on) return; var T = c.T, i;
    // SSME exhaust hitting the orbiter-side face: pale blue-white jets turning left along the floor
    var pw = c.srb ? X.ph(S).ssme : X.slowPw(), hold = c.srb ? clamp((4 - T) / 2, 0, 1) : 1;
    if (pw > 0.3 && hold > 0) { var k1 = clamp((pw - 0.3) / 0.5, 0, 1) * hold;
      g.poly([-12.6, 6.7, -5.2, 6.7, -6.0, faceL(-6.0), -11.5, faceL(-11.5)], { fill: '#d6e8fa', alpha: 0.55 * k1 });
      g.poly([-11.5, faceL(-11.5), -6.0, faceL(-6.0), -14, -12.4, -24, -12.6, -22, -9.5], { fill: '#eef6ff', alpha: 0.75 * k1 }); }
    if (!c.srb || T < 0.15) return;
    // booster flame strikes the right-hand face at (6.4, -5.5) and turns north along the trench: white-yellow for 30 m, then smoke
    var fade = clamp((6.5 - T) / 2.5, 0, 1); if (fade <= 0) return;
    var L = Math.min(68, 160 * (T - 0.15)) * (0.6 + 0.4 * fade), n = 14, x0 = 7.5;
    FB.length = 0; FB.push(3.6, faceR(3.6) - 0.3);
    for (i = 0; i <= n; i++) { var u = i / n, x = x0 + L * u, top = -12.8 + (10.5 - 5 * u) * (0.75 + 0.25 * sin(x * 0.35 - t * 30)) * (0.5 + 0.5 * fade); FB.push(x, Math.min(top, -1)); }
    FB.push(x0 + L + 4, -12.8, x0, -12.8, faceR(10.5) < -12.8 ? 9 : 10.5, faceR(10.5));
    g.poly(FB, { fill: '#ffc24a', stroke: INK, lw: 'hair' });
    FB.length = 0; FB.push(4.4, faceR(4.4)); for (i = 0; i <= n; i++) { var u2 = i / n, x2 = x0 + L * 0.7 * u2; FB.push(x2, -12.8 + (7 - 4 * u2) * (0.7 + 0.3 * sin(x2 * 0.5 - t * 37)) * (0.5 + 0.5 * fade)); } FB.push(x0 + L * 0.7, -12.6, x0, -12.6);
    g.poly(FB, { fill: '#fff4b8' });
    // the splash on the deflector face, and the firelight under the platform
    g.poly([3.3, 6.7, 9.4, 6.7, 10.2, faceR(10.2), 3.6, faceR(3.6)], { fill: '#fff8d0', alpha: 0.9 * fade });
    g.rect(X.MLP.x0, 0, 47, 6.7, { fill: '#ffb347', alpha: 0.12 * fade * clamp((4 - T) / 2, 0, 1) });
  });
  // ignition flash and firelight on the tower
  S.fx({ z: 1, name: 'firelight', bbox: [-70, -13, 82, 110] }, function (g) {
    var c = X.cloudT(); if (!c.on || !c.srb) return; var T = c.T;
    if (T >= 0 && T < 0.4) g.rect(-70, -13, 152, 120, { fill: '#fff1b8', alpha: 0.3 * (1 - T / 0.4) });
    var k = T > 0 ? clamp(T / 0.3, 0, 1) * clamp((9 - T) / 4, 0, 1) : 0; if (k > 0) g.rect(23.9, 0, 12.2, 75.3, { fill: '#ffb347', alpha: 0.13 * k });
  });
});
