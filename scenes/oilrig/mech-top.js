/* OILRIG part: topsides mechanisms outside the modules — both pedestal cranes (4.9), the flare flame (4.10),
   windsock, exhaust plumes, lifeboat 1 on its davit falls (4.12 / action A4). */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, M = XS.mat, C = R.C, INK = C.ink, lerp = XS.lerp, clamp = XS.clamp, sm = XS.smooth, sin = Math.sin, cos = Math.cos, RAD = Math.PI / 180;

  /* ---------------- crane state ---------------- */
  // lift (A3) runs on its own clock so that it can wait for the helicopter (the real interlock)
  R.liftT = function (S) { var t0 = S.state.liftT0; if (t0 == null) return -1; var tl = S.t - t0; return tl > 95 ? -1 : tl; };
  R.heliT = function (S) { return S.actionRunning('heli') ? S.actionTime('heli') : -1; };
  var LIFT_PATH = [[46, [-81.5, 49]], [55, [-70, 49]], [62, [-45, 49]], [68, [-28.5, 49]]];
  var wc = { t: NaN }, ec = { t: NaN };
  R.craneW = function (S) {
    var o = wc; if (o.t === S.t) return o; o.t = S.t;
    var h = R.heliT(S), l = R.liftT(S), k;
    o.psi = 0; o.th = 38; o.hookY = 30; o.load = 0; o.beacon = false; o.pend = 1;
    if (h >= 0) { k = sm(clamp(h / 13, 0, 1)) * (1 - sm(clamp((h - 106) / 17, 0, 1))); o.psi = 90 * k; o.th = lerp(38, 3, sm(clamp((k - 0.5) * 2, 0, 1))); o.hookY = lerp(30, 56, Math.min(1, k * 3)); o.beacon = k > 0.02 && k < 0.98; o.pend = 1 - k; }
    else if (l >= 0) {
      o.beacon = true;
      o.th = l < 46 ? lerp(38, 33.6, sm(clamp(l / 6, 0, 1))) : l < 68 ? lerp(33.6, 60, sm((l - 46) / 22)) : l < 86 ? 60 : lerp(60, 38, sm((l - 86) / 9));
      // slew chosen so the apparent tip follows the load path
      if (l >= 46 && l < 86) { var p = XS.seq(Math.min(l, 68), LIFT_PATH), cx = clamp((R.WCRANE.x - p[0]) / (60 * cos(o.th * RAD)), -1, 1); o.psi = -Math.acos(cx) / RAD; o.tipX = p[0]; }
      else if (l >= 86) o.psi = lerp(-95, 0, sm((l - 86) / 9)) * 0 + (-Math.acos(clamp((R.WCRANE.x - lerp(-28.5, -78.8, sm((l - 86) / 9))) / (60 * cos(o.th * RAD)), -1, 1)) / RAD);
      o.hookY = l < 6 ? 30 : l < 20 ? lerp(30, 9.5, (l - 6) / 14) : l < 28 ? 9.5 + R.psvHeave(S.t) : l < 31 ? lerp(9.5, 11, (l - 28) / 3) : l < 58 ? lerp(11, 55.5, (l - 31) / 27) : l < 68 ? 55.5 : l < 78 ? lerp(55.5, 48.6, sm((l - 68) / 10)) : l < 80 ? 48.6 : l < 86 ? lerp(48.6, 54.6, (l - 80) / 6) : lerp(54.6, 30, sm((l - 86) / 9));
      o.load = (l >= 28 && l < 79) ? 1 : 0; o.pend = l > 31 && l < 70 ? 2.2 : 0.6;
    }
    var L = R.WCRANE.len; o.tx = R.WCRANE.x - L * cos(o.th * RAD) * cos(o.psi * RAD); o.ty = R.WCRANE.y + L * sin(o.th * RAD);
    o.hx = o.tx + o.pend * 0.5 * sin(S.t * 0.42) * clamp((o.ty - o.hookY) / 55, 0.1, 1);
    return o;
  };
  R.psvHeave = function (t) { return 0.5 * R.wave(-114, t - 0.5); };
  R.craneE = function (S) {
    var o = ec; if (o.t === S.t) return o; o.t = S.t;
    var hold = R.heliT(S) >= 0 || S.actionRunning('muster'), c = hold ? 70 : S.t % 90, L = R.ECRANE.len;
    o.th = 50; var lx = XS.seq(c, [[0, 36], [22, 36], [32, 28, 'inOut'], [46, 28], [60, 36, 'inOut'], [90, 36]]);
    o.psi = Math.acos(clamp((R.ECRANE.x - lx) / (L * cos(50 * RAD)), -1, 1)) / RAD;
    o.hookY = XS.seq(c, [[0, 62], [10, 45.6, 'inOut'], [18, 45.6], [22, 49.4, 'inOut'], [32, 49.4], [38, 46.4, 'inOut'], [46, 46.4], [56, 62, 'inOut'], [90, 62]]);
    o.load = c >= 18 && c < 40 ? 1 : 0; o.c = c;
    o.tx = lx; o.ty = R.ECRANE.y + L * sin(50 * RAD); o.hx = lx + 0.25 * sin(S.t * 0.5);
    return o;
  };
  function boom(g, cr, st, col) {
    var px = cr.x, py = cr.y, tx = st.tx, ty = st.ty, n = Math.max(3, Math.round(Math.hypot(tx - px, ty - py) / 3.2)), i, dx = tx - px, dy = ty - py, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, w = 1.1, c = g.ctx;
    if (nx < 0) { nx = -nx; ny = -ny; }
    c.beginPath();
    for (i = 0; i < n; i++) { var a = i / n, b = (i + 1) / n, wa = w * (i === 0 ? 0.3 : 1), wb = w * (i === n - 1 ? 0.3 : 1);
      c.moveTo(px + dx * a - nx * wa, py + dy * a - ny * wa); c.lineTo(px + dx * b + nx * wb, py + dy * b + ny * wb); c.lineTo(px + dx * b - nx * wb, py + dy * b - ny * wb); }
    g.paint({ stroke: XS.col.shade(col, -0.3), lwWorld: 0.12, minLw: 0.7 });
    c.beginPath(); c.moveTo(px - nx * 0.3, py - ny * 0.3); c.lineTo(px + dx / n - nx * w, py + dy / n - ny * w); c.lineTo(tx - dx / n - nx * w, ty - dy / n - ny * w); c.lineTo(tx, ty);
    c.lineTo(tx - dx / n + nx * w, ty - dy / n + ny * w); c.lineTo(px + dx / n + nx * w, py + dy / n + ny * w); c.closePath();
    g.paint({ stroke: INK, lwWorld: 0.34, minLw: 1.6 }); g.paint({ stroke: col, lwWorld: 0.22, minLw: 0.9 });
    // boom-hoist ropes from the A-frame top to the tip (taut), sheaves at the tip
    g.line(cr.x + 1.2, 72, tx, ty, { stroke: INK, lw: 'hair' }); g.line(cr.x + 1.2, 71.7, tx + 0.2, ty - 0.2, { stroke: INK, lw: 'hair' });
    g.circle(tx, ty, 0.4, { fill: C.steelSh, stroke: INK, lw: 'fine' }); g.circle(px, py, 0.45, { fill: C.steelSh, stroke: INK, lw: 'fine' });
  }
  function hook(g, st) {
    g.line(st.tx, st.ty, st.hx, st.hookY + 0.9, { stroke: INK, lw: 'fine' });
    g.rrect(st.hx - 0.3, st.hookY + 0.2, 0.6, 0.9, 0.12, { fill: C.yellow, stroke: INK, lw: 'fine' });
    g.path(function (c) { c.arc(st.hx, st.hookY, 0.22, Math.PI * 0.5, Math.PI * 2.1); }, { stroke: INK, lw: 'obj' });
  }
  R.container = function (g, x, y, col, stripe) {   // 10-ft offshore container, x = left, y = base
    g.rect(x, y, 2.99, 2.59, { fill: col, stroke: INK, lw: 'obj' }); g.shade(x + 2.3, y, 0.69, 2.59, 0.14); if (stripe) g.rect(x, y + 1.0, 2.99, 0.5, stripe);
    if (g.px > 7) { for (var k = 1; k < 9; k++) g.line(x + k * 0.33, y + 0.1, x + k * 0.33, y + 2.5, { stroke: INK, lw: 'hair', alpha: 0.4 }); g.rect(x - 0.06, y - 0.08, 3.11, 0.16, { fill: C.steelSh, stroke: INK, lw: 'hair' }); g.rect(x - 0.06, y + 2.5, 3.11, 0.14, { fill: C.steelSh, stroke: INK, lw: 'hair' }); }
  };
  S.mid({ z: 30, name: 'west crane boom', bbox: [-96, 2, -24, 118] }, function (g, t) {
    var st = R.craneW(S); boom(g, R.WCRANE, st, C.boom);
    if (st.beacon && (t * 2 % 1) < 0.5) g.circle(R.WCRANE.x - 2.3, 64.8, 0.22, '#2f7fe0');
    hook(g, st);
    var l = R.liftT(S);
    if (l >= 6 && l < 80) { g.line(st.hx, st.hookY - 0.2, st.hx, st.hookY - 6, { stroke: INK, lw: 'fine' }); g.circle(st.hx, st.hookY - 6, 0.15, { fill: C.yellow, stroke: INK, lw: 'hair' }); }   // 6 m pennant
    if (st.load) { var bx = st.hx - 1.5, by = st.hookY - 6 - 1.6 - 2.59; g.line(st.hx, st.hookY - 6, bx, by + 2.59, { stroke: INK, lw: 'hair' }); g.line(st.hx, st.hookY - 6, bx + 2.99, by + 2.59, { stroke: INK, lw: 'hair' }); R.container(g, bx, by, '#f3f1ea', C.fire);
      if (l < 66) g.line(bx + 0.3, by, bx - 0.6 - 0.5 * sin(t), by - 4.5, { stroke: '#c9b888', lw: 'hair' }); }
  });
  // the food container at rest: on the boat before the lift, on the laydown after it
  S.mid({ z: 26, name: 'food container on laydown', bbox: [-31, 42, -26, 45] }, function (g) { var t0 = S.state.liftT0; if (t0 != null && S.t - t0 >= 79) R.container(g, -30, 42.17, '#f3f1ea', C.fire); });
  S.mid({ z: 6, name: 'east crane boom', bbox: [10, 42, 42, 106] }, function (g, t) {
    var st = R.craneE(S); g.push(); g.ctx.globalAlpha = 0.85; boom(g, R.ECRANE, st, '#c9623f'); g.pop(); hook(g, st);
    if (st.load) { var y = st.hookY - 2.4; g.line(st.hx, st.hookY, st.hx - 4, y + 0.15, { stroke: INK, lw: 'hair' }); g.line(st.hx, st.hookY, st.hx + 4, y + 0.15, { stroke: INK, lw: 'hair' }); K.pipe(g, [[st.hx - 6.1, y], [st.hx + 6.1, y]], 0.25, { color: '#7d8a92' }); }
  });

  /* ---------------- flare ---------------- */
  R.flareLen = function (S) {
    var a = S.actionRunning('flare') ? S.actionTime('flare') : -1, L = 9;
    if (a >= 2 && a < 5) L = lerp(9, 52, sm((a - 2) / 3)); else if (a >= 5 && a < 45) L = 9 + 43 * Math.exp(-Math.max(0, a - 8) / 16); else if (a >= 45) L = 9 + 43 * Math.exp(-37 / 16) * (1 - sm((a - 45) / 4));   // round 3: a sonic blowdown roars out 40+ m
    return L;
  };
  function flame(g, x, y, L, lean, t, seed) {
    var n = 6, i, w = L * 0.28, dx = sin(lean), dy = cos(lean);
    for (var pass = 0; pass < 2; pass++) for (i = n - 1; i >= 0; i--) {
      var k = i / (n - 1), fl = 1 + 0.12 * sin(t * (13 + i * 3.1) + i * 2 + seed) + 0.06 * sin(t * 23 + i), d = L * (0.12 + 0.6 * k) * fl, r = w * (0.62 - 0.36 * k) * (pass ? 0.55 : 1) * fl;
      var cx = x + dx * d + 0.05 * L * k * sin(t * 6 + i + seed), cy = y + dy * d * (pass ? 0.8 : 1);
      g.ellipse(cx, cy, r, r * (1.5 + k * 0.5) * (pass ? 0.9 : 1), pass ? C.flame1 : C.flame2, -lean);
    }
  }
  S.fx({ z: 5, name: 'flare flame', bbox: [98, 92, 150, 160] }, function (g, t) {
    var L = R.flareLen(S), big = clamp((L - 9) / 43, 0, 1);
    flame(g, R.FLARETIP[0], R.FLARETIP[1] + 0.6, L * (1 + 0.05 * sin(t * 15)), lerp(35, 30, big) * RAD, t, 0);
    flame(g, 102.9, 98.6, lerp(2, 12, big), 35 * RAD, t, 4);
    for (var i = 0; i < 3; i++) g.circle(104.4 + i * 0.8, 100.6, 0.12 + 0.04 * sin(t * 20 + i), C.flame1);
    if (big > 0.2) { var ln = lerp(35, 30, big) * RAD, d; for (i = 0; i < 4; i++) { d = L * (0.1 + i * 0.12); g.ellipse(R.FLARETIP[0] + sin(ln) * d, R.FLARETIP[1] + 0.6 + cos(ln) * d, L * 0.05 * (1 - i * 0.18), L * 0.09 * (1 - i * 0.18), { fill: '#fff6c8', alpha: 0.85 * big }, -ln); } }   // white-hot core
  });
  // round 4: a clean gas flare is smokeless, so the idle pilot has no smoke; blowdown gets pale heat strands only
  S.emitter({ kind: 'wisp', x: 120, y: 124, rate: 3, life: 4, vel: [3.5, 3], spread: 1.2, size: 1.0, strands: 3, wind: 0.8, color: '#d8d6cf', name: 'flare heat wisp', bbox: [105, 110, 175, 160],
    on: function (t, S) { var a = S.actionRunning('flare') ? S.actionTime('flare') : -1; return a >= 4 && a < 30; } });

  /* ---------------- windsock, exhaust shimmer ---------------- */
  S.mid({ z: 10, name: 'windsock', bbox: [-40.2, 56.5, -37, 58.5], minPx: 3 }, function (g, t) {
    var hd = R.heliT(S), whip = (hd > 18 && hd < 34) || (hd > 88 && hd < 96) ? 3 : 1, n = 5, i, pts = [], x = -40, y = 57.8;
    for (i = 0; i <= n; i++) pts.push([x + i * 0.48, y - i * 0.13 + 0.06 * whip * sin(t * 7 * whip - i * 1.1) * i / n]);
    for (i = 0; i < n; i++) g.poly([pts[i][0], pts[i][1] + 0.22 - i * 0.02, pts[i + 1][0], pts[i + 1][1] + 0.2 - i * 0.02, pts[i + 1][0], pts[i + 1][1] - 0.2 + i * 0.02, pts[i][0], pts[i][1] - 0.22 + i * 0.02], { fill: i % 2 ? C.white : C.red, stroke: INK, lw: 'hair' });
  });
  [[-19.6, 68.2], [48.6, 62.2]].forEach(function (p, i) {
    S.emitter({ kind: 'wisp', x: p[0], y: p[1], rate: 2, life: 3, vel: [0.6, 1.4], spread: 0.4, size: 0.45, strands: 2, wind: 0.7, color: '#c4c6c4', minPx: 2, name: 'stack shimmer ' + i, bbox: [p[0] - 2, p[1] - 1, p[0] + 10, p[1] + 8],
      on: i ? function (t, S) { var a = S.actionRunning('flare') ? S.actionTime('flare') : -1; return !(a >= 0 && a < 54); } : null });
  });
  // fire pump A diesel exhaust puff during drills and blowdown
  S.emitter({ kind: 'smoke', x: -33, y: 43, rate: 8, life: 3, vel: [2.5, 3], size: 0.5, grow: 0.5, color: '#2c2a2a', alpha: 0.5, gravity: 0, wind: 0, name: 'fire pump exhaust', minPx: 3, bbox: [-34, 42, -18, 56],
    on: function (t, S) { var a = S.actionRunning('muster') ? S.actionTime('muster') : -1, b = S.actionRunning('flare') ? S.actionTime('flare') : -1; return (a >= 6 && a < 11) || (b >= 3 && b < 8); } });

  /* ---------------- lifeboat 1: stowed on twin falls, launched in A4 ---------------- */
  R.lifeboatSide = function (g, x, y, dir) {   // side-on TEMPSC, 9 m long, x = midship, y = waterline (keel 0.9 below)
    g.push().translate(x, y).scale(dir, 1);
    g.path(function (c) { c.moveTo(-4.5, 0.9); c.quadraticCurveTo(-4.6, -0.7, -3.4, -0.9); c.lineTo(3.2, -0.9); c.quadraticCurveTo(4.5, -0.6, 4.6, 0.9); c.quadraticCurveTo(3.6, 1.9, 1.6, 1.95); c.lineTo(-2.0, 1.95); c.lineTo(-2.2, 2.4); c.lineTo(-3.4, 2.4); c.lineTo(-3.6, 1.8); c.quadraticCurveTo(-4.4, 1.6, -4.5, 0.9); c.closePath(); }, { fill: C.orange, stroke: INK, lw: 'obj' });
    g.line(-4.5, 0.9, 4.6, 0.9, { stroke: INK, lw: 'fine' }); g.rect(-3.3, 2.0, 0.9, 0.3, { fill: '#9fc3d6', stroke: INK, lw: 'hair' });
    if (g.px > 6) { for (var k = 0; k < 4; k++) g.rect(-1.2 + k * 1.1, 1.2, 0.5, 0.3, { fill: '#9fc3d6', stroke: INK, lw: 'hair' }); g.rect(-0.2, 0.95, 0.9, 0.8, { stroke: INK, lw: 'hair' }); g.line(-4.4, 0.3, 4.4, 0.3, { stroke: C.white, lw: 'fine' }); }
    g.pop();
  };
  R.lb1 = function (S) {
    var a = S.actionRunning('muster') ? S.actionTime('muster') : -1, o = { x: R.LB1.x, y: R.LB1.y, mode: 'hang', dir: -1, fall: 0, spray: false, eng: false };
    if (a < 96) { o.eng = a >= 82; return o; }
    o.eng = a < 172;
    if (a < 124) { var sea = R.wave(o.x, S.t) - 0.9; o.y = Math.max(sea + 0.0, lerp(25.2, 0, (a - 96) / 26)); o.x += 0.3 * sin(S.t * 1.3) * clamp((25.2 - o.y) / 20, 0, 1); o.spray = a >= 100 && a < 102; o.fall = 1; }
    else if (a < 128) { o.mode = a < 126 ? 'hang' : 'side'; o.y = R.wave(o.x, S.t) - 0.9; o.x -= (a - 124) * 0.6; if (o.mode === 'side') o.y += 0.9; }
    else if (a < 165) { o.mode = 'side'; var px = XS.seq(a, [[128, -60.4], [138, -78], [147, -94], [150, -97, 'out'], [153, -94, 'in'], [165, -58]]); o.x = px; o.dir = a < 150 ? -1 : 1; if (a > 148.6 && a < 151.4) o.mode = 'end'; o.y = R.wave(px, S.t) + (o.mode === 'end' ? -0.9 : 0); o.pitch = R.waveSlope(px, S.t) * 1.6; }
    else { o.fall = 1; o.y = lerp(R.wave(o.x, S.t) - 0.9, 25.2, sm((a - 167) / 12)); if (a < 167) o.y = R.wave(o.x, S.t) - 0.9; }
    return o;
  };
  S.mid({ z: 44, name: 'lifeboat 1', bbox: [-126, -3, -53, 33] }, function (g, t) {
    var o = R.lb1(S);
    if (o.mode === 'side') { g.push().translate(o.x, o.y).rotate(o.pitch || 0); R.lifeboatSide(g, 0, 0, o.dir); g.pop(); if (g.px > 3) for (var i = 0; i < 4; i++) g.ellipse(o.x - o.dir * (5 + i * 1.6), o.y + 0.1, 0.9 - i * 0.15, 0.25, { fill: '#ffffff', alpha: 0.7 - i * 0.15 }); }
    else R.lifeboatEnd(g, o.x, o.y);
    if (o.mode !== 'side' && (o.fall || o.y > 20)) { g.line(-58.9, 31.1, o.x - 0.5, o.y + 3.3, { stroke: INK, lw: 'fine' }); g.line(-58.5, 31.1, o.x + 0.5, o.y + 3.3, { stroke: INK, lw: 'fine' }); }
    else { var sw = 0.8 * sin(t * 1.4); g.line(-58.9, 31.1, -58.9 + sw, 27.5, { stroke: INK, lw: 'fine' }); g.line(-58.5, 31.1, -58.5 + sw, 27.5, { stroke: INK, lw: 'fine' }); }
    if (o.spray) { g.push(); g.ctx.globalAlpha = 0.5; g.poly([o.x - 3, o.y + 2.2, o.x + 3, o.y + 2.2, o.x + 1.2, o.y + 4.2, o.x - 1.2, o.y + 4.2], '#eaf4f6'); g.pop(); }
  });
  S.emitter({ kind: 'smoke', style: 'puff', at: function (t, S) { var o = R.lb1(S); return o.mode === 'side' ? [o.x - o.dir * 3.0, o.y + 2.5] : [o.x + 1.2, o.y + 2.6]; }, rate: 2, life: 0.9, vel: [0, 0.7], size: 0.18, grow: 0.25, color: '#8a8c8e', alpha: 0.25, name: 'lifeboat exhaust', minPx: 4, bbox: [-126, -3, -53, 33], on: function (t, S) { return R.lb1(S).eng; } });
});
