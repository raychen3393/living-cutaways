/* OILRIG part: the hoisting system and drilling loop (dossier 4.1, 4.2) and the "Trip pipe" action timeline (A1).
   R.drill(S) -> the complete state of the travelling equipment at scene time S.t, closed-form (rewindable):
     T        y of the top-drive saver sub            pipeTop  y of the top of the string standing in the hole
     conn     top drive screwed into the string       rot      0..1 string rotating     pump  0..1 mud pumps
     slips    slips set in the rotary                 rough    0..1 iron roughneck at well centre
     stand    null | {xb, yb, xt, yt} a free 28.5 m stand being handled      rack  number of stands in the setback
     tilt     0..1 link-tilt towards the monkeyboard  ph       short phase name (people react to it)   */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, M = XS.mat, C = R.C, INK = C.ink, lerp = XS.lerp, clamp = XS.clamp, sm = XS.smooth;
  var WX = R.WELLX, STAND = 28.5, FLOORJ = 53.0, SETX = -1.2, MAT = 52.4;
  var IDLE_T = [[0, 81.5], [96, 53.0], [100, 53.5, 'inOut'], [104, 53.0, 'inOut'], [110, 53.0], [122, 82.7, 'inOut'], [126, 82.7], [128, 83.3, 'inOut'], [132, 83.3], [134, 82.7, 'inOut'], [138, 82.7], [143, 81.5, 'inOut'], [146, 81.8, 'inOut'], [150, 81.5, 'inOut']];
  function seg(t, a, b) { return clamp((t - a) / (b - a), 0, 1); }
  function bump(t, a, b) { return sm(seg(t, a, a + 0.8)) * (1 - sm(seg(t, b - 0.8, b))); }
  function idleT(tt) { return XS.seq(tt, IDLE_T); }

  function idle(tt, o, loops) {
    o.T = idleT(tt); o.rack = 27 - (loops % 6) - (tt >= 126 ? 1 : 0);
    o.conn = tt < 104 || tt >= 143; o.pipeTop = o.conn ? o.T : tt >= 132 ? 81.5 : FLOORJ;
    o.rot = tt < 96 ? Math.min(1, tt / 2 + 0.3) : tt >= 148 ? (tt - 148) / 2 : 0; if (tt < 2) o.rot = Math.max(o.rot, 0.3);
    o.pump = tt < 96 ? 1 : tt < 100 ? 1 - (tt - 96) / 4 : tt >= 143 ? seg(tt, 143, 147) : 0;
    o.slips = tt >= 100.5 && tt < 146.5; o.rough = bump(tt, 132.5, 137.8); o.tilt = bump(tt, 111, 131);
    o.ph = tt < 96 ? 'drill' : tt < 104 ? 'slips' : tt < 110 ? 'break' : tt < 122 ? 'hoist' : tt < 126 ? 'latch' : tt < 132 ? 'tail' : tt < 138 ? 'makeup' : tt < 143 ? 'screw' : 'pumpup';
    if (tt >= 122 && tt < 126) o.stand = { xb: SETX, yb: MAT, xt: lerp(SETX, 0.4, sm(seg(tt, 122, 125))), yt: MAT + STAND };
    else if (tt >= 126 && tt < 132) { var k = sm(seg(tt, 127, 131.5)); o.stand = { xb: lerp(SETX, WX, k), yb: MAT + (o.T - 82.7), xt: lerp(0.4, WX, sm(seg(tt, 126, 128))), yt: MAT + (o.T - 82.7) + STAND }; if (tt > 131.5) o.stand.yb = lerp(o.stand.yb, FLOORJ, (tt - 131.5) * 2); }
  }
  function trip(tt, o, T0) {
    var c, k, s; o.rot = 0; o.pump = clamp(1 - tt / 3, 0, 1); o.slips = true; o.pipeTop = FLOORJ; o.rack = 27; o.ph = 'trip';
    if (tt < 10) {                                           // pull up to the next tool joint, flow check, rack the stand off the top drive
      o.T = tt < 4 ? lerp(T0, 81.5, sm(tt / 4)) : tt < 8 ? 81.5 : tt < 9 ? 81.5 - 0.6 * (tt - 8) : 80.9 + 0.8 * (tt - 9);
      o.slips = tt > 4.4; o.rough = bump(tt, 5.6, 7.8); o.ph = tt < 4 ? 'pickup' : tt < 6 ? 'flowcheck' : 'breakout';
      if (tt < 6.8) { o.conn = true; o.pipeTop = o.T; }
      else if (tt < 9.8) o.stand = { xb: lerp(WX, SETX, sm(seg(tt, 7.6, 8.6))), yb: o.T < 81.5 ? o.T - STAND : FLOORJ, xt: lerp(WX, SETX, sm(seg(tt, 9, 9.8))), yt: Math.min(o.T, 81.5 - 0.6) + (tt < 8 ? 0.6 * (8 - Math.max(tt, 7)) : 0) };
      if (o.stand) { o.stand.yb = Math.max(MAT, o.stand.yt - STAND); }
      o.rack = 27 + (tt >= 9.8 ? 1 : 0); o.tilt = bump(tt, 8.6, 10.5);
    } else if (tt < 88) {                                    // three stands out, 26 s each
      k = Math.floor((tt - 10) / 26); c = tt - 10 - 26 * k; o.rack = 28 + k + (c >= 25.5 ? 1 : 0);
      if (c < 4) o.T = lerp(k ? 81.7 : 81.7, 53.8, sm(c / 4));
      else if (c < 5) o.T = 53.8;
      else if (c < 14) { o.T = lerp(53.8, 82.3, sm((c - 5) / 9)); o.pipeTop = o.T - 0.8; o.slips = false; }
      else if (c < 20) { o.T = 82.3; o.pipeTop = c < 18.5 ? o.T - 0.8 : FLOORJ; if (c >= 18.5) o.stand = { xb: WX, yb: FLOORJ, xt: WX, yt: 81.5 }; }
      else { o.T = 82.3 - 0.6 * sm(seg(c, 21.5, 23)); s = { xb: lerp(WX, SETX, sm(seg(c, 20, 22.4))), xt: lerp(WX, SETX, sm(seg(c, 23.2, 25.2))) }; s.yt = o.T - 0.8; s.yb = s.yt - STAND; if (c < 25.5) o.stand = s; }
      o.rough = bump(c, 16, 20); o.tilt = bump(c, 23, 26.5) + bump(c, -1, 1.5);
      o.ph = c < 4 ? 'drop' : c < 5 ? 'latch' : c < 14 ? 'hoistwet' : c < 16 ? 'slips' : c < 20 ? 'breakout' : c < 23 ? 'tail' : 'rackback';
    } else if (tt < 94) { o.T = 81.7; o.rack = 31; o.ph = 'tripsheet'; }
    else if (tt < 146) {                                     // three stands back in
      k = tt < 112 ? 0 : tt < 130 ? 1 : 2; c = tt - [94, 112, 130][k]; o.rack = 31 - k - (c >= 2 ? 1 : 0);
      if (c < 2) { o.T = 81.7; o.stand = { xb: SETX, yb: MAT, xt: lerp(SETX, WX, sm(c / 1.8)), yt: MAT + STAND }; }
      else if (c < 5) { o.T = 81.7 + 0.6 * sm(seg(c, 2, 3)); s = { xb: lerp(SETX, WX, sm(seg(c, 2.6, 4.4))), xt: WX }; s.yt = o.T - 0.8; s.yb = s.yt - STAND; if (c > 4.5) { o.T = 82.3; s.yb = FLOORJ; s.yt = 81.5; } o.stand = s; }
      else if (c < 8) { o.T = 82.3; o.pipeTop = 81.5; }
      else if (c < 9) { o.T = 82.3 + 0.3 * sm(c - 8); o.pipeTop = o.T - 0.8; o.slips = c < 8.6; }
      else if (c < 13) { o.T = lerp(82.6, 53.8, sm((c - 9) / 4)); o.pipeTop = o.T - 0.8; o.slips = false; }
      else if (c < 14 || k === 2) o.T = 53.8;
      else o.T = lerp(53.8, 81.7, sm((c - 14) / 4));
      o.rough = bump(c, 5, 8); o.tilt = bump(c, -1, 2.2) + (k < 2 ? bump(c, 15, 19) : 0);
      o.ph = c < 2 ? 'latch' : c < 5 ? 'tail' : c < 8 ? 'makeup' : c < 13 ? 'runin' : c < 14 ? 'slips' : 'hoist';
    } else { o.T = lerp(53.8, 53.0, sm((tt - 146) / 3)); o.rack = 28; o.pump = seg(tt, 147, 150) * 0.5; o.ph = 'screw'; }
  }
  var cache = { t: NaN };
  R.drill = function (S) {
    var o = cache, t = S.t; if (o.t === t) return o;
    o.t = t; o.stand = null; o.conn = false; o.rough = 0; o.tilt = 0;
    var n = S.actionCount('trip'), at = S.actionTime('trip');
    if (S.actionRunning('trip') && at < 150) trip(at, o, S.state.tripT0 || 60);
    else { var it = n > 0 ? at - 150 + 110 : t + 12; idle(it % 150, o, Math.floor(it / 150) + (n > 0 ? 1 : 0)); if (n > 0 && it < 150) o.rack = 28 - (it % 150 >= 126 ? 1 : 0); }
    o.vT = (o.T - (o.lastT == null ? o.T : o.lastT)); o.lastT = o.T;
    return o;
  };
  R.drillIdleT = function (t) { return idleT((t + 12) % 150); };

  /* ---------------- drawing ---------------- */
  var DRUM = [-6.6, 53.6], FAST = [1.4, 102.2];
  // static lines: fast line and dead line (they do not move in elevation), crown sheaves' housing
  S.back({ z: -20, name: 'drill lines static', minPx: 1.2 }, function (g) {
    g.line(DRUM[0] + 0.1, DRUM[1] + 0.45, FAST[0] - 0.4, FAST[1], { stroke: INK, lw: 'fine' });
    g.polyline([[3.25, 102.3], [7.95, 53.7]], { stroke: INK, lw: 'fine' });
    g.circle(7.9, 53.2, 0.5, { fill: C.steelSh, stroke: INK, lw: 'fine' }); g.line(7.9, 53.2, 11.5, 52.8, { stroke: INK, lw: 'hair' });
    K.winch(g, 11.5, 52.8, 0.7, 0.3, { color: 'steel' });
  });
  // Round 3: the setback reads as countable stands: back row pale, front row dark, a gap of light behind them where they
  // pass the windwall, the newest stand flagged with a yellow thread protector, the fingerboard fingers and a tally.
  S.mid({ z: 12, name: 'racked stands', bbox: [-3.6, 52, 1.4, 82], minPx: 2 }, function (g) {
    var d = R.drill(S), c = g.ctx, i, x, n = d.rack, X = function (i) { return R.RACK.x0 + (i % 14) * 0.26 + (i >= 14 ? 0.13 : 0); };
    g.rect(-3.3, 52.1, 3.9, 0.3, { fill: M.timber.base, stroke: INK, lw: 'hair' });
    if (g.px > 6) g.rect(-3.25, 52.4, 3.8, 5.4, { fill: '#e4e8e4', alpha: 0.75 });
    for (var row = 1; row >= 0; row--) {
      c.beginPath(); for (i = 0; i < n; i++) { if ((i >= 14) !== (row === 1)) continue; x = X(i); c.moveTo(x, MAT); c.lineTo(x - 0.12, 80.7); }
      g.paint({ stroke: row ? '#9aa3a9' : '#3f474f', lwWorld: 0.127, minLw: 0.6, alpha: row ? 0.8 : 0.95 });
    }
    if (g.px > 12) { c.beginPath(); for (i = 0; i < n; i++) { x = X(i); for (var j = 0; j < 4; j++) { var yy = MAT + j * 9.5; c.rect(x - 0.09 - 0.12 * j / 3, yy, 0.18, 0.5); } } g.paint({ fill: '#6b747b' }); }
    // fingerboard fingers (one slot per stand), newest stand's yellow thread protector, tally board
    if (g.px > 5) { c.beginPath(); for (i = 0; i <= 14; i++) { x = R.RACK.x0 - 0.13 + i * 0.26 - 0.12; c.moveTo(x, 80.45); c.lineTo(x, 80.95); } g.paint({ stroke: C.steelSh, lw: 'fine' }); }
    if (n > 0) { x = X(n - 1); g.rect(x - 0.2, 80.7, 0.16, 0.22, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.rect(x - 0.1, MAT, 0.2, 0.12, C.yellow); }
    if (g.px > 14) { g.rect(-3.25, 55.3, 1.05, 0.55, { fill: '#2a3a2e', stroke: INK, lw: 'hair' }); g.text('STANDS', -2.72, 55.7, { size: 0.12, fill: '#f3f1ea', font: 'mono' }); g.text(String(n), -2.72, 55.47, { size: 0.2, fill: '#f0c419', font: 'mono' }); }
  });
  S.mid({ z: 20, name: 'travelling equipment', bbox: [-9, 49, 9, 104] }, function (g, t) {
    var d = R.drill(S), T = d.T, c = g.ctx, px = g.px, i;
    // crown sheaves
    K.pulley(g, FAST[0], 102.2, 0.45, -T * 6, { color: C.steel });
    // drawworks drum (spoke pattern), grooved, line winding on over the top when hoisting
    g.circle(DRUM[0], DRUM[1], 0.62, { fill: '#3b4046', stroke: INK, lw: 'fine' }); K.wheel(g, DRUM[0], DRUM[1], 0.5, T * 5, { spokes: 6, color: C.steel, rim: 0.12 });
    // round 3: the crown cluster seen edge-on, seven sheaves side by side on one shaft (12 lines need n/2 + 1 = 7 at the
    // crown, 6 in the travelling block), and all twelve parts of line down to the block
    g.rect(WX - 1.15, 101.2, 2.3, 0.35, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    for (i = 0; i < 7; i++) g.rrect(WX - 1.05 + i * 0.3, 101.55, 0.22, 1.3, 0.1, { fill: i === 0 ? '#9aa3a8' : C.steel, stroke: INK, lw: 'hair' });
    c.beginPath(); for (i = 0; i < 12; i++) { var lx = WX - 0.99 + i * 0.18; c.moveTo(lx, 101.2); c.lineTo(WX - 0.5 + i * 0.09, T + 9.0); } g.paint({ stroke: INK, lw: 'hair' });
    // rotary hose: 23 m, from the gooseneck on the standpipe to the swivel
    var hx = 1.45, hy = T + 5.2, low = Math.min((69 + hy - 18.5) / 2, Math.min(69, hy) - 0.8), th = 1 + 0.06 * Math.sin(t * 10) * d.pump;
    g.bezier(-2.3, 69, -2.5, low - 1.5 * th, hx - 0.3, low - 1.5, hx, hy, { stroke: INK, lwWorld: 0.24, minLw: 1.6 }); g.bezier(-2.3, 69, -2.5, low - 1.5 * th, hx - 0.3, low - 1.5, hx, hy, { stroke: '#3c3a3a', lwWorld: 0.17, minLw: 0.8 });
    // the string above the floor
    var top = d.pipeTop, spin = d.rot * t * 2;
    if (top > 52.0) {
      g.line(WX, 51.5, WX, top, { stroke: INK, lwWorld: 0.19, minLw: 1.5 }); g.line(WX, 51.5, WX, top, { stroke: '#8a9299', lwWorld: 0.127, minLw: 0.8 });
      if (px > 5) { for (var y = top; y > 52; y -= 9.5) g.rect(WX - 0.085, y - 0.45, 0.17, 0.45, { fill: '#6b747b', stroke: INK, lw: 'hair' });       // tool joints
        if (px > 18 && d.rot > 0) { c.beginPath(); for (y = Math.max(52.1, g.view.y0); y < Math.min(top - 0.5, g.view.y1); y += 0.5) { var ph = ((spin + y * 0.7) % 1 + 1) % 1; c.moveTo(WX - 0.06 + ph * 0.12, y); c.lineTo(WX - 0.06 + ph * 0.12, y + 0.22); } g.paint({ stroke: '#e9edf0', lw: 'fine' }); } }
    }
    if (d.stand) { var s = d.stand; g.line(s.xb, s.yb, s.xt, s.yt, { stroke: INK, lwWorld: 0.19, minLw: 1.5 }); g.line(s.xb, s.yb, s.xt, s.yt, { stroke: '#8a9299', lwWorld: 0.127, minLw: 0.8 });
      if (px > 5) for (i = 0; i <= 3; i++) g.circle(lerp(s.xb, s.xt, i / 3), lerp(s.yb, s.yt, i / 3) - (i ? 0.2 : -0.2), 0.1, '#6b747b'); }
    // travelling block + hook (yellow)
    g.rrect(WX - 0.7, T + 6.5, 1.4, 2.6, 0.25, { fill: C.yellow, stroke: INK, lw: 'obj' }); g.shade(WX + 0.2, T + 6.5, 0.5, 2.6, 0.18);
    if (px > 6) { g.circle(WX, T + 8.2, 0.5, { fill: C.yellowSh, stroke: INK, lw: 'fine' }); g.circle(WX, T + 8.2, 0.12, INK); g.rect(WX - 0.5, T + 7.0, 1.0, 0.25, { fill: C.cut }); }
    g.path(function (c) { c.moveTo(WX - 0.18, T + 6.5); c.lineTo(WX - 0.18, T + 6.2); c.arc(WX, T + 6.15, 0.26, Math.PI, 0.3, false); }, { stroke: INK, lw: 'obj' });
    // top drive: swivel + gooseneck, motor with blower box, gearbox, main shaft / IBOP, pipe handler, links + elevators
    g.rect(WX + 0.75, T + 0.6, 0.25, 5.2, { fill: C.steelSh, stroke: INK, lw: 'hair' });                                    // dolly on the guide rail
    g.rrect(WX - 0.45, T + 5.0, 0.9, 1.1, 0.15, { fill: '#c9ced1', stroke: INK, lw: 'obj' });                                // swivel
    g.path(function (c) { c.moveTo(WX - 0.2, T + 5.9); c.quadraticCurveTo(WX - 0.5, T + 6.3, hx - 0.05, hy + 0.3); c.lineTo(hx, hy); }, { stroke: INK, lwWorld: 0.2, minLw: 1.2 });
    g.rrect(WX - 0.75, T + 2.8, 1.5, 2.2, 0.12, { fill: C.boom, stroke: INK, lw: 'obj' }); g.shade(WX + 0.3, T + 2.8, 0.45, 2.2, 0.2);     // DC motor
    g.rect(WX - 1.2, T + 3.6, 0.5, 1.2, { fill: '#d8dcda', stroke: INK, lw: 'fine' });                                       // cooling blower
    g.rect(WX - 0.65, T + 1.9, 1.3, 0.9, { fill: C.steel, stroke: INK, lw: 'obj' });                                         // gearbox
    g.rect(WX - 0.13, T, 0.26, 1.9, { fill: '#aab1b3', stroke: INK, lw: 'fine' });                                           // main shaft + IBOP valves + saver sub
    if (px > 9) { g.rect(WX - 0.2, T + 1.1, 0.4, 0.3, { fill: C.fire, stroke: INK, lw: 'hair' }); g.rect(WX - 0.2, T + 0.55, 0.4, 0.3, { fill: C.yellow, stroke: INK, lw: 'hair' });
      if (d.rot > 0) { var ph2 = ((spin * 1) % 1 + 1) % 1; g.line(WX - 0.12 + ph2 * 0.24, T + 0.05, WX - 0.12 + ph2 * 0.24, T + 0.5, { stroke: '#f3f1ea', lw: 'fine' }); }
      g.rect(WX - 0.55, T + 0.9, 0.3, 1.0, { fill: C.yellowSh, stroke: INK, lw: 'hair' }); }                                    // pipe handler / back-up clamp
    var la = -0.21 * clamp(d.tilt, 0, 1), lx = WX + Math.sin(la) * 3.4, ly = T + 2.2 - Math.cos(la) * 3.4;
    g.line(WX - 0.4, T + 2.2, lx - 0.4, ly, { stroke: INK, lwWorld: 0.1, minLw: 1 }); g.line(WX + 0.4, T + 2.2, lx + 0.4, ly, { stroke: INK, lwWorld: 0.1, minLw: 1 });
    g.rrect(lx - 0.5, ly - 0.25, 1.0, 0.4, 0.1, { fill: C.yellow, stroke: INK, lw: 'fine' });                                 // elevators
    // rotary table, slips, iron roughneck
    g.rect(WX - 0.9, 52, 1.8, 0.16, { fill: '#55595c', stroke: INK, lw: 'fine' });
    if (d.slips) { g.poly([WX - 0.32, 52.5, WX - 0.1, 52.5, WX - 0.1, 52.05, WX - 0.2, 52.05], { fill: C.yellowSh, stroke: INK, lw: 'hair' }); g.poly([WX + 0.32, 52.5, WX + 0.1, 52.5, WX + 0.1, 52.05, WX + 0.2, 52.05], { fill: C.yellowSh, stroke: INK, lw: 'hair' }); }
    else if (px > 8) g.rect(WX + 1.0, 52.02, 0.5, 0.3, { fill: C.yellowSh, stroke: INK, lw: 'hair' });
    var rx = lerp(-0.6, WX - 0.75, d.rough);
    g.rect(-1.6, 52, 3.4, 0.07, C.steelSh);                                                                                  // its floor track
    g.rrect(rx - 0.55, 52.07, 1.1, 1.9, 0.12, { fill: '#2c5fa8', stroke: INK, lw: 'obj' }); g.shade(rx + 0.15, 52.07, 0.4, 1.9, 0.2);
    if (px > 7) { g.rect(rx + 0.3, 52.55, 0.5, 0.35, { fill: C.yellow, stroke: INK, lw: 'hair' }); g.rect(rx + 0.3, 53.15, 0.5, 0.3, { fill: C.yellow, stroke: INK, lw: 'hair' });
      if (d.rough > 0.9) { g.circle(rx + 0.68, 53.3, 0.13, { fill: '#22262c' }); g.line(rx + 0.68, 53.3, rx + 0.68 + 0.13 * Math.cos(t * 30), 53.3 + 0.13 * Math.sin(t * 30), { stroke: '#e9edf0', lw: 'fine' }); } }
    // drip of mud off wet pipe when tripping out
    if (d.ph === 'hoistwet' && px > 6) for (i = 0; i < 5; i++) { var dy = ((t * 1.7 + i * 0.37) % 1); g.rect(WX - 0.12 + 0.24 * XS.hash(i, 7), 55.5 - dy * 3.2, 0.05, 0.3, C.mud); }
  });

  /* mud flow: high-pressure line up to the standpipe, and the return flowline to the shaker house */
  R.MUD_HP = [[-10.4, 27.6], [-9.45, 27.6], [-9.45, 51.3], [-3.6, 51.3], [-3.6, 53.5], [-3.5, 55], [-2.25, 68.6]];
  R.MUD_RET = [[1.9, 50.6], [-9.0, 46.6], [-9.7, 45.8]];
  S.back({ z: -12, name: 'mud HP + flowline pipes', bbox: [-11, 24, 3, 52] }, function (g) {
    K.pipe(g, [[-10.4, 27.6], [-9.45, 27.6], [-9.45, 51.3], [-3.6, 51.3], [-3.6, 52]], 0.2, { color: C.mud, flanges: true, every: 4 });
    K.pipe(g, R.MUD_RET, 0.36, { color: C.mudRet });
  });
  S.mid({ z: 8, name: 'mud flow markers', bbox: [-11, 24, 3, 70], minPx: 6 }, function (g) {
    var d = R.drill(S); if (d.pump < 0.05) return;
    K.pipeFlow(g, R.MUD_HP, { speed: 6 * d.pump, color: '#d9d2c2', size: 0.1, dash: 0.5, gap: 1.6 });
    K.pipeFlow(g, R.MUD_RET, { speed: 1.5 * d.pump, color: '#3d342b', size: 0.14, dash: 0.3, gap: 0.8 });
  });
});
