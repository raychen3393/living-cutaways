/* SHUTTLE part — the framed plates in the sky (dossier Z37–Z40, 8.6): A Firing Room 1 (true scale), B the Press Site
   (true scale), C on orbit in plan view (true scale), D the ascent profile (schematic), the key plan and the clock card.
   Each inset draws in local coordinates (u, v) = (x - x0, y - y0) of its panel. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C, CO = XS.costume, INK = XS.INK, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, lerp = XS.lerp, IN = X.INSET;
  var PAPER = '#f3efe4';

  function panel(g, r, title, bg) {
    g.rect(r[0] - 0.5, r[1] - 0.5, r[2] - r[0] + 1, r[3] - r[1] + 1.9, { fill: PAPER, stroke: INK, lw: 'cut' });
    if (bg) g.rect(r[0], r[1], r[2] - r[0], r[3] - r[1], bg);
    g.rect(r[0] - 0.5, r[3], r[2] - r[0] + 1, 1.4, { fill: '#26304a' });
    g.text(title, r[0] + 0.4, r[3] + 0.7, { size: 0.8, fill: '#f3efe4', align: 'left', font: 'display', minPx: 4, fit: r[2] - r[0] - 1 });
  }
  function L(r) { return function (u, v) { return [r[0] + u, r[1] + v]; }; }
  function ph() { return X.ph(S); }

  /* ======================================================================================================
     INSET A — FIRING ROOM 1, Launch Control Center (u = x + 170, v = y - 72)
     ====================================================================================================== */
  var NAMES_FR = ['Comm', 'Range safety', 'Main propulsion', 'Hydraulics', 'Electrical power', 'Orbiter test conductor', 'LOX loading', 'Hydrogen loading'];
  var A = IN.A, ax = A[0], ay = A[1], ROWS = [7, 10, 13, 16, 19, 22, 25, 28];
  S.back({ z: -10, name: 'inset A: firing room', bbox: [A[0] - 0.6, A[1] - 0.6, A[2] + 0.6, A[3] + 1.5] }, function (g) {
    panel(g, A, 'A   FIRING ROOM 1, LAUNCH CONTROL CENTER  ·  5.6 km from the pad  ·  true scale', '#cfe3f1');
    g.push().translate(ax, ay);
    var i, j;
    // building shell (cut): ground slab, firing-room slab, roof; computer room below
    K.wall(g, 0, 0, 41.6, 1.5, 'concrete'); K.wall(g, 0, 6.5, 41.6, 0.5, 'concrete'); K.wall(g, 0, 13.5, 42, 1.5, 'concrete'); K.wall(g, 0, 1.5, 0.6, 12, 'concrete');
    K.room(g, 0.6, 1.5, 40.4, 5.0, { wall: '#d9dfe3', floor: '#9aa3ad', ceil: 0.3 });
    K.room(g, 0.6, 7.0, 39.4, 6.5, { wall: '#c9ced0', floor: '#5a6a80', ceil: 0.4 });
    // canted windows toward the pad, external louvres open
    g.poly([40, 7.0, 41.5, 7.0, 41.9, 13.5, 40.4, 13.5], { fill: '#8fbde6', stroke: INK, lw: 'obj' }); g.line(40.2, 10.2, 41.7, 10.2, g.ink('fine'));
    for (i = 0; i < 6; i++) g.line(41.9, 7.6 + i * 1.0, 42.6, 7.9 + i * 1.0, { stroke: '#59606c', lw: 'obj' });
    K.wall(g, 40.0, 1.5, 1.6, 5.0, 'concrete');
    // wall: projection screens of the pad, hold/count lamps, clock housing (digits are live)
    [[12, 'pad'], [21, 'pad']].forEach(function (q) { g.rect(q[0], 10.6, 6.4, 2.6, { fill: '#2b3a4a', stroke: INK, lw: 'fine' }); g.rect(q[0] + 0.2, 10.8, 6.0, 2.2, '#7fa8c8'); g.rect(q[0] + 3.1, 10.8, 0.3, 1.6, '#c2703a'); g.rect(q[0] + 2.85, 11.0, 0.18, 1.1, '#f1efe8'); g.rect(q[0] + 4.4, 10.8, 0.2, 1.9, '#b9bec3'); g.rect(q[0] + 0.2, 10.8, 6.0, 0.25, '#6f8f4e'); });
    g.rect(28.5, 11.6, 6.2, 1.3, { fill: '#1a1a1a', stroke: INK, lw: 'fine' });
    // bubble room for managers and guests (back left), glass walls
    g.rect(4, 10.2, 6, 3.3, { fill: '#e8eef2', stroke: INK, lw: 'fine' }); g.rect(4, 10.2, 6, 0.25, '#8d949b'); g.rect(9.8, 10.45, 0.2, 3.05, { fill: '#8fbde6', alpha: 0.7 });
    g.rect(1.0, 7.0, 3.0, 3.2, { fill: '#e3e6e8', stroke: INK, lw: 'hair' });
    // beans on a hot plate (the post-launch tradition)
    K.table(g, 4.6, 7.0, 1.8, { h: 0.85 }); g.rect(5.15, 7.85, 0.5, 0.35, { fill: '#59606c', stroke: INK, lw: 'hair' }); g.rect(5.1, 8.2, 0.6, 0.06, '#2b2d33');
    // console rows: rear two operators painted, then the console, (front operator is a live person)
    ROWS.forEach(function (u, r) {
      for (j = 2; j >= 1; j--) { K.person(g, u - 0.75 + j * 0.28, 7.0 + j * 0.28, { costume: CO.flightController(400 + r * 3 + j), pose: 'sit+type', facing: 1, t: 0, seed: r * 3 + j }); }
      g.rect(u - 0.75, 7.0, 3, 1.3, { fill: '#b9c4cf', alpha: 0.35 });
      K.chair(g, u - 0.85, 7.0, { type: 'office', facing: 1 });
      // console bay: steel desk, sloping keyboard shelf, a tall bezel with two stacked CRTs, switch panel, nameplate
      g.rect(u - 0.3, 7.0, 0.95, 0.72, { fill: '#8d949b', stroke: INK, lw: 'obj' }); g.shade(u + 0.35, 7.0, 0.3, 0.72, 0.2);
      g.poly([u - 0.42, 7.72, u + 0.1, 7.72, u + 0.1, 7.82, u - 0.42, 7.8], { fill: '#b9c0c7', stroke: INK, lw: 'fine' });           // writing shelf
      g.poly([u - 0.05, 7.82, u + 0.65, 7.82, u + 0.65, 9.25, u + 0.25, 9.25, u - 0.05, 8.7], { fill: '#6f7884', stroke: INK, lw: 'obj' });   // bezel
      g.poly([u + 0.0, 7.95, u + 0.22, 7.95, u + 0.32, 8.5, u + 0.1, 8.5], { fill: '#1e2a22', stroke: INK, lw: 'hair' });             // lower CRT (tilted)
      g.poly([u + 0.14, 8.6, u + 0.36, 8.6, u + 0.4, 9.12, u + 0.2, 9.12], { fill: '#1e2a22', stroke: INK, lw: 'hair' });             // upper CRT
      if (g.px > 14) { for (j = 0; j < 4; j++) { g.line(u + 0.04 + j * 0.02, 8.05 + j * 0.11, u + 0.2 + j * 0.02, 8.05 + j * 0.11, { stroke: '#7fe0a0', lw: 'hair' }); g.line(u + 0.17 + j * 0.01, 8.7 + j * 0.1, u + 0.33 + j * 0.01, 8.7 + j * 0.1, { stroke: '#ffcf6a', lw: 'hair' }); } }
      g.rect(u + 0.42, 7.95, 0.18, 1.15, { fill: '#59606c', stroke: INK, lw: 'hair' });                                              // switch and lamp column
      if (g.px > 20) { g.dots([u + 0.47, 8.1, u + 0.55, 8.1, u + 0.47, 8.3, u + 0.55, 8.3, u + 0.47, 8.5, u + 0.55, 8.5, u + 0.47, 8.7, u + 0.55, 8.7], 0.022, { fill: '#ffb030' });
        g.rect(u - 0.38, 7.82, 0.28, 0.03, { fill: '#2b2d33' }); g.rect(u - 0.15, 7.84, 0.09, 0.1, { fill: '#f1efe8', stroke: INK, lw: 'hair' });    // keyboard, coffee mug
        g.rect(u - 0.36, 7.85, 0.18, 0.02, '#f7f7f2'); g.rect(u + 0.0, 7.2, 0.5, 0.12, { fill: '#e9e6dc', stroke: INK, lw: 'hair' }); }       // checklist, nameplate on the desk front
      if (g.px > 30) { g.arc(u + 0.6, 9.0, 0.06, 0, PI, { stroke: '#2b2d33', lw: 'fine' }); g.text(NAMES_FR[r].toUpperCase(), u + 0.25, 7.26, { size: 0.05, fill: INK, align: 'center', fit: 0.48 }); }
      // the console rows behind: a band of more bezels receding
      g.rect(u + 0.65, 7.0, 0.12, 2.1, { fill: '#59606c' });
    });
    // management tiers (three steps), desks facing into the room
    [[31, 7.6], [33.3, 8.2], [35.6, 8.8]].forEach(function (q) { g.rect(q[0], 7.0, 40 - q[0], q[1] - 7.0, { fill: '#7a8698', stroke: INK, lw: 'fine' }); g.rect(q[0] + 0.1, q[1], 0.5, 0.8, { fill: '#8d949b', stroke: INK, lw: 'fine' }); });
    // computer room below: tall cabinets, tape drives, a line printer
    for (i = 0; i < 16; i++) { var cxr = 2 + i * 1.3, chh = 1.6 + 0.5 * XS.hash(i, 21), cw = XS.hash(i, 23) > 0.8 ? 1.15 : 0.9; if (i === 9) continue;   // a gap where a cabinet is out for repair
      g.rect(cxr, 1.5, cw, chh, { fill: ['#a9b3c0', '#c9b98a', '#8fa0b4', '#d0cdc2', '#a9b3c0', '#7f8fa3'][Math.floor(XS.hash(i, 25) * 6)], stroke: INK, lw: 'fine' });
      if (g.px > 6) { if (i % 3 === 0) g.dots([cxr + 0.2, 1.5 + chh - 0.25, cxr + 0.4, 1.5 + chh - 0.25], 0.05, { fill: i % 2 ? '#7fd060' : '#ffb030' }); else if (i % 3 === 1) g.rect(cxr + 0.15, 1.8, cw - 0.3, 0.6, { fill: '#59606c' }); else g.line(cxr + cw / 2, 1.6, cxr + cw / 2, 1.5 + chh - 0.1, { stroke: INK, lw: 'hair' }); } }
    for (i = 0; i < 4; i++) { var tx = 24 + i * 1.6; g.rect(tx, 1.5, 1.1, 1.9, { fill: '#e3e6e8', stroke: INK, lw: 'fine' }); g.circle(tx + 0.3, 2.9, 0.18, { fill: '#3a3f4f' }); g.circle(tx + 0.8, 2.9, 0.18, { fill: '#3a3f4f' }); }
    g.rect(32, 1.5, 1.6, 1.1, { fill: '#d9d6c8', stroke: INK, lw: 'fine' }); g.poly([32.2, 2.6, 33.4, 2.6, 33.6, 3.2, 32.0, 3.2], { fill: '#f7f7f2', stroke: INK, lw: 'hair' });
    for (i = 4; i < 40; i += 6) K.lamp(g, i, 13.4, { type: 'strip', w: 2 }); for (i = 4; i < 38; i += 8) K.lamp(g, i, 6.4, { type: 'strip', w: 2 });
    g.pop();
  });
  // live: GO lamps rolling from the back row to the front (S5), the wall clock
  X.s5 = function (t) { return t % 60; };
  S.mid({ z: 20, name: 'inset A lamps + clock', bbox: [A[0], A[1], A[2], A[3]], minPx: 2 }, function (g, t) {
    var s = X.s5(t), p = ph(), go = p.run ? (p.a > 10 ? 99 : -1) : s; g.push().translate(ax, ay);
    ROWS.forEach(function (u, r) { var on = go >= 5 + r * 0.6 && go < 45; g.circle(u + 0.51, 9.05, 0.055, { fill: on ? '#40e070' : '#3a4a3a', stroke: INK, lw: 'hair' }); });
    g.text(X.clockText(S), 31.6, 12.25, { size: 0.75, fill: '#ff4a3a', font: 'mono', minPx: 3 });
    var hold = !p.run; g.circle(29.0, 11.25, 0.18, { fill: hold ? '#ffb030' : '#40404a' }); g.circle(29.6, 11.25, 0.18, { fill: hold ? '#40404a' : '#40e070' });
    // the pad on the screens: after liftoff a rising plume
    if (p.T != null && p.T > 0 || p.gone) { [12, 21].forEach(function (q) { var h = Math.min(2.0, 0.2 + (p.gone ? 2 : p.T * 0.1)); g.rect(q + 3.0, 10.8 + h * 0.3, 0.5, h * 0.7, { fill: '#fff6c8' }); g.rect(q + 1.5, 10.8, 3.6, 0.5, { fill: '#e8e2d0', alpha: 0.9 }); }); }
    g.pop();
  });
  // people: 8 front operators, tiers, bubble room, lower floor, an aisle walker, the beans queue
  ROWS.forEach(function (u, r) {
    S.person({ role: NAMES_FR[r] + ' engineer', costume: CO.flightController(430 + r), at: [ax + u - 0.85, ay + 7.0], facing: 1, z: 49,
      pose: function (t, S) { var p = ph(), s = X.s5(t); if (p.run && p.a > 103 && p.a < 108) return 'sit+clap'; if (!p.run && s >= 5 + r * 0.6 && s < 6.4 + r * 0.6) return 'sit+pointUp'; return (r + Math.floor(t / 9)) % 4 === 0 ? 'sit+talk' : 'sit+type'; },
      note: function (t, S) { var s = X.s5(t); return !ph().run && s >= 4 && s < 12 ? 'Poll: answering "go" for ' + NAMES_FR[r].toLowerCase() : 'Watching ' + NAMES_FR[r].toLowerCase() + ' data: thousands of measurements, every few seconds'; } });
  });
  [[31.6, 7.6, 'Engineering director', 'stand'], [32.6, 7.6, 'Shuttle project engineer', 'write'], [33.8, 8.2, 'NASA test director', 'talk'], [34.9, 8.2, 'Test director', 'listen'],
   [36.1, 8.8, 'Launch director', 'stand'], [37.3, 8.8, 'Mission management team', 'listen'], [38.4, 8.8, 'Mission management team', 'write'], [39.3, 8.8, 'Safety', 'stand']].forEach(function (q, i) {
    S.person({ name: i === 4 ? 'Bob Merrin' : i === 2 ? 'Al Cutter' : undefined, role: q[2], costume: CO.office(450 + i, { top: '#3a5f9a', bottom: '#3a3f4f', hat: i === 2 ? 'headset' : 'none' }), at: [ax + q[0], ay + q[1]], facing: -1, z: 51,
      pose: function (t, S) { var p = ph(), s = X.s5(t); if (p.run && p.T != null && p.T > -1 && p.T < 30) return { pose: 'stand', facing: 1 }; if (p.run && p.a > 103) return { pose: 'clap', facing: -1 }; if (i === 2 && s < 12) return { pose: 'talk', facing: -1 }; if (i === 4 && s > 11 && s < 16) return { pose: 'phone', facing: -1 }; return { pose: q[3], facing: -1 }; },
      note: i === 4 ? 'The launch director: when every row is go, he gives the "go for launch" and picks up the red-handled phone.' : i === 2 ? 'Runs the poll: "Main propulsion?" "Go." "Range?" "Go."...' : 'Management tier: watching the whole room and the pad screens.' });
  });
  [[4.8, 'lookout'], [5.9, 'talk'], [7.0, 'listen'], [8.2, 'stand'], [9.2, 'photo']].forEach(function (q, i) { S.person({ role: 'Guest in the bubble room', costume: CO.office(470 + i), at: [ax + q[0], ay + 10.45], facing: 1, pose: q[1], prop: q[1] === 'lookout' ? 'binoculars' : undefined, z: 48, note: 'Senior managers and guests watch through the glass; one presses binoculars to it.' }); });
  [[3.2, 'inspect'], [22.4, 'sit+type'], [33.2, 'reach']].forEach(function (q, i) { S.person({ role: 'Computer operator', costume: CO.office(480 + i), at: [ax + q[0], ay + 1.5], facing: i === 1 ? 1 : -1, pose: q[1], note: 'The Launch Processing System: the room upstairs talks to the vehicle through these machines and the PTCR under the pad.' }); });
  S.walker({ role: 'Engineer with a printout', costume: CO.office(490), route: [[ax + 6.5, ay + 7.0], [ax + 30.5, ay + 7.0]], mode: 'pingpong', speed: 0.9, prop: 'clipboard', stops: [{ i: 1, dur: 6, pose: 'talk', note: 'Taking a printout of a sensor plot up to the tiers' }], z: 52 });
  [5.0, 6.0, 7.0].forEach(function (u, i) { S.person({ role: 'Launch team', costume: CO.flightController(495 + i), at: [ax + u + 0.3, ay + 7.0], facing: -1, pose: i ? 'eat' : 'reach', z: 53, note: 'Beans and cornbread: the launch team’s meal once the orbiter is safely up.', hidden: function (t, S) { var p = ph(); return !(p.run && p.a > 104); } }); });

  /* ======================================================================================================
     INSET B — THE PRESS SITE (u = x + 250, v = y - 72)
     ====================================================================================================== */
  var PHX = [0, 1.25, 3.1, 4.3, 5.9, 6.8, 8.6], PHH = [0, -0.25, 0.15, -0.1, 0.25, -0.3, 0.05], PHL = [0.55, 0.9, 0.4, 1.1, 0.6, 0.35, 0.8];   // irregular tripod row (r4: no clones)
  var B = IN.B, bx = B[0], by = B[1];
  S.back({ z: -10, name: 'inset B: press site', bbox: [B[0] - 0.6, B[1] - 0.6, B[2] + 0.6, B[3] + 1.5] }, function (g) {
    panel(g, B, 'B   THE PRESS SITE  ·  5.6 km west of the pad  ·  true scale', '#cfe3f1');
    g.push().translate(bx, by); var i, k;
    g.rect(0, 2.0, 64, 0.8, '#9fbd7a'); g.rect(0, 2.7, 64, 1.0, { fill: '#8fae9a', alpha: 0.6 }); g.line(0, 2.0, 64, 2.0, g.ink('fine'));
    // pad silhouette on the horizon (stack 0.5 m tall at this distance)
    g.rect(61.2, 2.0, 0.08, 0.5, '#59606c'); g.rect(61.35, 2.0, 0.12, 0.45, '#c2703a'); g.rect(61.5, 2.0, 0.06, 0.38, '#f1efe8'); g.rect(61.7, 2.0, 0.2, 0.55, '#8d949b');
    // grandstand: six tiers stepping up to the left, a roof on columns
    for (k = 0; k < 6; k++) g.rect(24 - 3 * (k + 1), 2.0, 3, 0.45 + 0.75 * k, { fill: '#b9bec3', stroke: INK, lw: 'fine' });
    g.rect(5.6, 9.0, 18.8, 0.35, { fill: '#8d949b', stroke: INK, lw: 'obj' }); [6.2, 12, 18, 23.8].forEach(function (x) { g.rect(x, 2.0, 0.2, 7.0, { fill: '#8d949b', stroke: INK, lw: 'hair' }); });
    // spectators painted on the back benches (paler, one row deeper)
    for (k = 0; k < 6; k++) for (i = 0; i < 4; i++) K.person(g, 24 - 3 * (k + 1) + 0.55 + i * 0.72 + 0.25, 2.0 + 0.45 + 0.75 * k + 0.2, { costume: CO.tourist(500 + k * 4 + i), pose: 'sit', facing: 1, t: 0, seed: k * 4 + i });
    g.rect(6, 2.4, 18, 6.6, { fill: '#cfe3f1', alpha: 0.35 });
    for (k = 0; k < 6; k++) g.rect(24 - 3 * (k + 1), 2.0 + 0.45 + 0.75 * k - 0.06, 3, 0.06, '#59606c');
    // tripods with long lenses
    for (i = 0; i < 7; i++) { var tx = 26.5 + PHX[i], th = 3.4 + PHH[i], ln = PHL[i]; g.line(tx - 0.3, 2.0, tx, th, g.ink('fine')); g.line(tx + 0.3, 2.0, tx, th, g.ink('fine')); g.rect(tx - 0.15, th, 0.4, 0.28, '#2b2d33'); g.rect(tx + 0.25, th + 0.05, ln, 0.16 + 0.04 * (ln > 0.7), i % 3 ? '#f1efe8' : '#2b2d33'); }
    // flagpole, the countdown clock board on legs, TV huts
    g.rect(36.95, 2.0, 0.1, 12, '#8d949b');
    g.rect(41.0, 2.0, 0.2, 3.0, '#59606c'); g.rect(46.8, 2.0, 0.2, 3.0, '#59606c'); g.rect(40.05, 4.9, 7.9, 2.1, { fill: '#1a1a1a', stroke: INK, lw: 'obj' });
    for (i = 0; i < 3; i++) { var hx = 50 + i * 4.2; g.rect(hx, 2.0, 3.4, 2.8, { fill: ['#e9e6dc', '#d9d6c8', '#cfd6da'][i], stroke: INK, lw: 'fine' }); g.rect(hx + 0.4, 3.2, 1.0, 0.8, { fill: '#5c7d9c' }); g.rect(hx - 0.1, 4.8, 3.6, 0.15, '#59606c'); K.railing(g, hx, 4.95, hx + 3.4, 4.95, { h: 0.9, color: '#8d949b' }); if (i === 1) K.dish(g, hx + 2.6, 4.95, 0.5); }
    // turn-basin water in the foreground, a log with two turtles, a heron
    g.rect(0, 0, 64, 2.0, '#5f7f73'); g.rect(30, 1.2, 4, 0.3, { fill: '#6b5d4a', stroke: INK, lw: 'hair' }); g.ellipse(31.0, 1.56, 0.2, 0.08, '#3f4a32'); g.ellipse(32.4, 1.56, 0.18, 0.07, '#3f4a32');
    g.line(12, 0.9, 12, 1.55, { stroke: '#3a3f4f', lw: 'fine' }); g.ellipse(12, 1.65, 0.28, 0.13, { fill: '#7f93a8', stroke: INK, lw: 'hair' }); g.line(12.22, 1.7, 12.3, 2.15, { stroke: '#7f93a8', lw: 2 }); g.line(12.3, 2.15, 12.55, 2.1, { stroke: '#c9a03a', lw: 1 });
    g.pop();
  });
  S.mid({ z: 20, name: 'inset B live', bbox: [B[0], B[1], B[2], B[3]], minPx: 1.5 }, function (g, t) {
    var p = ph(); g.push().translate(bx, by);
    // flag streams left (wind from the right); the clock board shows the count; smoke column after liftoff
    K.flag(g, 37.0, 13.2, 1.9, 1.0, { colors: ['#b03030', '#f4f3ee'], wind: -1 });
    g.text(X.clockText(S), 44.0, 5.95, { size: 1.25, fill: '#ff4a3a', font: 'mono', minPx: 3, fit: 7.4 });
    if (p.T != null && p.T > 0 || p.gone || p.after > 0) { var h = p.gone ? 12 : Math.min(12, p.T * 0.6); g.poly([61.4, 2.0, 61.9, 2.0, 61.6 - h * 0.15, 2 + h, 61.4 - h * 0.2, 2 + h * 0.9], { fill: '#e8e2d0', stroke: INK, lw: 'hair' }); if (!p.gone) g.circle(61.65, 2.3 + h, 0.2, '#fff6c8'); }
    // manatee's back breaks the surface now and then
    var m = XS.loop(t, 37); if (m < 0.2) g.ellipse(20 + m * 10, 2.0, 1.1, 0.25 * sin(m / 0.2 * PI), { fill: '#6f7479', stroke: INK, lw: 'hair' });
    g.pop();
  });
  function bstand(S) { var p = ph(); return p.run && p.T != null && p.T > -12 && p.T < 40; }
  function bears(S) { var p = ph(); return p.run && p.T != null && p.T > 15 && p.T < 24; }
  var tier = 0;
  for (var k = 0; k < 6; k++) for (var i = 0; i < 4; i++) (function (k, i) {
    var x = bx + 24 - 3 * (k + 1) + 0.55 + i * 0.72, y = by + 2.0 + 0.45 + 0.75 * k;
    S.person({ role: 'Spectator', costume: CO.mix(['tourist', 'tourist', 'child', 'commuter'], 520 + k * 4 + i), at: [x, y], facing: 1, z: 49,
      pose: function (t, S) { if (bears(S)) return 'stand+point'.replace('point', (i + k) % 2 ? 'cheer' : 'wave'); if (bstand(S)) return (i + k) % 3 ? 'cheer' : 'photo'; return ['sit', 'sit+drink', 'sit+talk', 'sit+eat', 'sit+photo'][(i * 3 + k) % 5]; },
      note: function (t, S) { return bears(S) ? 'The sound has just arrived: 15 seconds to cross 5.6 km, a crackle you feel in the chest.' : bstand(S) ? 'On their feet for the last seconds' : 'Waiting in the grandstand with a cooler and a lot of sunscreen'; } });
    tier++;
  })(k, i);
  for (i = 0; i < 7; i++) (function (i) {
    S.person({ role: i === 3 ? 'Photographer (still)' : 'Photographer', costume: CO.tourist(560 + i, { pack: 'pack', hat: i % 2 ? 'cap' : 'none' }), at: [bx + 26.15 + PHX[i], by + 2.0], facing: 1, z: 51, prop: 'camera', scale: [1, 0.94, 1.04, 0.97, 1.02, 0.92, 1][i],
      pose: function (t, S) { return bstand(S) ? ['photo', 'photo', 'pointUp', 'photo', 'lookout', 'photo', 'cheer'][i] : ['inspect', 'stand', 'talk', 'drink', 'write', 'stand', 'lookout'][(i * 3 + Math.floor(t / (9 + i))) % 7]; }, note: 'Long lens on a tripod, focused on a pad 5.6 km away.' });
  })(i);
  S.walker({ role: 'Photographer checking his remote cameras', costume: CO.tourist(570, { pack: 'pack' }), route: [[bx + 25.5, by + 2.0], [bx + 35.5, by + 2.0]], mode: 'pingpong', speed: 0.8, stops: [{ i: 1, dur: 5, pose: 'crouch+inspect' }], z: 52 });
  S.person({ name: 'Dana Rourke', role: 'Television reporter', costume: CO.office(571, { top: '#a8243a' }), at: [bx + 41.8, by + 2.0], facing: 1, pose: function (t) { return XS.loop(t, 20) < 0.7 ? 'talk' : 'listen'; }, prop: 'phone', note: 'A stand-up in front of the countdown clock: "...and the weather looks good."' });
  S.person({ role: 'TV camera operator', costume: CO.tourist(572, { hat: 'cap' }), at: [bx + 44.6, by + 2.0], facing: -1, pose: 'photo', prop: 'camera', note: 'Shoulder camera on the reporter, clock in the shot.' });
  [[51, 4.95], [52.4, 4.95], [55.4, 4.95], [59.5, 4.95]].forEach(function (q, j) { S.person({ role: 'TV crew on a hut roof', costume: CO.tourist(575 + j), at: [bx + q[0], by + q[1]], facing: 1, pose: j % 2 ? 'photo' : 'lookout', prop: j % 2 ? 'camera' : 'binoculars', note: 'Roof platforms give a clear line over the grass to the pad.' }); });
  S.person({ role: 'Spectator under an umbrella', costume: CO.tourist(580, { hat: 'sunhat' }), at: [bx + 3.0, by + 2.0], facing: 1, pose: 'sit+read', prop: 'umbrella', note: 'Folding chair, umbrella, and the insect repellent within reach.' });
  S.story({ name: 'Family with a cooler', actors: { d: { role: 'Visiting family', costume: CO.tourist(581), carry: 'crate', carryColor: '#3f76b8' }, m: { role: 'Visiting family', costume: CO.tourist(582) }, c: { role: 'Visiting family, aged 8', costume: CO.child(583) } }, loop: 80,
    script: function (a) {
      a.d.at(bx + 0.5, by + 2.0, 1).walkTo(bx + 5.0, by + 2.0, { speed: 0.9 }).walkTo(bx + 6.5, by + 2.45, { speed: 0.6 }).pose('carryStand', 5).carry(null).pose('sit+drink', 40, { note: 'Sitting on the cooler' }).hide(20);
      a.m.at(bx - 0.5, by + 2.0, 1).walkTo(bx + 4.2, by + 2.0, { speed: 0.9 }).pose('reach', 4, { note: 'Spraying insect repellent: the mosquitoes here are legendary' }).pose('point', 40).hide(30);
      a.c.at(bx - 1.2, by + 2.0, 1).walkTo(bx + 5.6, by + 2.0, { speed: 1.2 }).pose('wave', 6).pose('pointUp', 6).pose('cheer', 30).hide(30);
    } });
  [[3.8, 'stand'], [4.6, 'talk'], [64 - 4.5, 'lookout']].forEach(function (q, j) { S.person({ role: 'Spectator', costume: CO.tourist(590 + j), at: [bx + q[0], by + 2.0], facing: 1, pose: q[1], prop: q[1] === 'lookout' ? 'binoculars' : undefined }); });

  /* ======================================================================================================
     INSET C — ON ORBIT, plan view from above the bay (u = x - 86, v = y - 82; nose to the LEFT)
     ====================================================================================================== */
  var Cc = IN.C, cx = Cc[0], cy = Cc[1];
  var WING = [[13.7, 2.6], [26.7, 4.6], [34.6, 11.9], [37.3, 11.9], [39.1, 2.9]];
  var FUS = [[7.0, 0], [7.6, 1.2], [9.0, 2.1], [11.5, 2.6], [33.8, 2.6], [34.3, 3.35], [41.6, 3.35], [42.6, 2.3], [42.6, -2.3], [41.6, -3.35], [34.3, -3.35], [33.8, -2.6], [11.5, -2.6], [9.0, -2.1], [7.6, -1.2]];
  function orbitT() { return S.actionRunning('orbit') ? S.actionTime('orbit') : -1; }
  X.orbitState = function () {
    var a = orbitT(), o = { stbd: 1, port: 1, rad: 1, ku: 1, j: [0, 0, 0], latch: 0 };
    if (a < 0) return o;
    o.latch = a < 3 ? 1 - a / 3 : 0; o.stbd = clamp((a - 3) / 6, 0, 1); o.port = clamp((a - 9) / 6, 0, 1); o.rad = clamp((a - 15) / 4, 0, 1); o.ku = clamp((a - 19) / 2, 0, 1);
    var KF = [[21, [0, 0, 0]], [23, [0, 0, 0]], [29, [-55, 70, 20]], [35, [-20, 95, -40]], [40, [35, -75, 30]], [45, [0, 0, 0]]], i;
    for (i = 1; i < KF.length; i++) if (a <= KF[i][0] || i === KF.length - 1) { var A0 = KF[i - 1], B0 = KF[i], u = XS.smooth(clamp((a - A0[0]) / (B0[0] - A0[0]), 0, 1)); o.j = [lerp(A0[1][0], B0[1][0], u), lerp(A0[1][1], B0[1][1], u), lerp(A0[1][2], B0[1][2], u)]; break; }
    if (a < 21) o.j = [0, 0, 0]; return o;
  };
  /* Earth 280 km below: a 160 m repeating strip of coast, reef shelf, river, farm patches and cloud streets, scrolling right to left */
  var EW = 210, ER = XS.rand(4401), COAST = [], SHELF = [], CLOUDS = [], FARMS = [], ei;
  for (ei = 0; ei <= 40; ei++) { var ev = ei / 40 * 34 - 1, ex = 58 + 9 * Math.sin(ev * 0.23) + 4 * Math.sin(ev * 0.71 + 1) + 1.6 * XS.noise(ev * 0.9, 3); COAST.push(ex, ev); SHELF.push(ex - 2.2 - 1.2 * XS.noise(ev * 0.5, 9), ev); }
  for (ei = 0; ei < 26; ei++) { var cx0 = ER.range(0, EW), cy0 = ER.range(1, 31), nn = ER.int(4, 8), pu = []; for (var ej = 0; ej < nn; ej++) pu.push(cx0 + ER.range(-2.6, 2.6) + ej * 0.9, cy0 + ER.range(-0.9, 0.9), ER.range(0.6, 1.5)); CLOUDS.push(pu); }
  for (ei = 0; ei < 22; ei++) FARMS.push(ER.range(68, 118), ER.range(1, 30), ER.range(1.5, 4), ER.range(1, 2.6), ER.pick(['#7f8f4e', '#9a9a5c', '#6f8a4a', '#b0a46a']));
  function earthStrip(g, ox, oy) {
    var c = g.ctx, i;
    g.rect(ox, oy, EW, 32, '#1f4f86');                                                                                          // open ocean
    function shore(A, d, st) { c.beginPath(); c.moveTo(ox + A[0] - d, oy + A[1]); for (i = 2; i < A.length; i += 2) c.lineTo(ox + A[i] - d, oy + A[i + 1]);
      for (i = A.length - 2; i >= 0; i -= 2) c.lineTo(ox + 140 - (A[i] - 58) * 0.6 + d + 3 * XS.noise(A[i + 1] * 0.4, 5), oy + A[i + 1]); c.closePath(); g.paint(st); }
    shore(SHELF, 0, { fill: '#3f86a8' }); shore(SHELF, -1.2, { fill: '#3f86a8' });                                              // shallow shelf, both coasts
    shore(COAST, 0, { fill: '#8a8a5a', stroke: '#e6d7a6', lw: 'fine' });                                                        // land, with a sand beach
    for (i = 0; i < FARMS.length; i += 5) g.rect(ox + FARMS[i], oy + FARMS[i + 1], FARMS[i + 2], FARMS[i + 3], FARMS[i + 4]);
    g.spline([[ox + 62, oy + 14], [ox + 74, oy + 12], [ox + 88, oy + 17], [ox + 104, oy + 15], [ox + 118, oy + 22], [ox + 128, oy + 21]], { stroke: '#3f86a8', lw: 'obj' });   // a river winding inland
    g.rect(ox + 66, oy + 9.5, 2.2, 1.6, { fill: '#c9c2b0' }); g.rect(ox + 67, oy + 10, 0.3, 0.3, '#ffffff');                         // a town at the river mouth
    // cumulus streets: shadow on the ground first (offset down-right), then the cloud with its sunny side up-left
    c.beginPath(); for (i = 0; i < CLOUDS.length; i++) { var P = CLOUDS[i]; for (var j = 0; j < P.length; j += 3) { var x = ox + P[j] + 0.7, y = oy + P[j + 1] - 0.7; c.moveTo(x + P[j + 2], y); c.arc(x, y, P[j + 2], 0, TAU); } } g.paint({ fill: '#0f2a4a', alpha: 0.35 });
    c.beginPath(); for (i = 0; i < CLOUDS.length; i++) { P = CLOUDS[i]; for (j = 0; j < P.length; j += 3) { x = ox + P[j]; y = oy + P[j + 1]; c.moveTo(x + P[j + 2], y); c.arc(x, y, P[j + 2], 0, TAU); } } g.paint({ fill: '#e9eef2' });
    c.beginPath(); for (i = 0; i < CLOUDS.length; i++) { P = CLOUDS[i]; for (j = 0; j < P.length; j += 3) { x = ox + P[j] - 0.25 * P[j + 2]; y = oy + P[j + 1] + 0.25 * P[j + 2]; c.moveTo(x + P[j + 2] * 0.6, y); c.arc(x, y, P[j + 2] * 0.6, 0, TAU); } } g.paint({ fill: '#ffffff' });
  }
  var TAU = PI * 2;
  S.mid({ z: 10, name: 'inset C: Earth below', bbox: [Cc[0], Cc[1], Cc[2], Cc[3]], minPx: 1 }, function (g, t) {
    g.push(); g.clipRect(Cc[0], Cc[1], Cc[2] - Cc[0], Cc[3] - Cc[1]);
    var off = (t * 2) % EW, x0 = Cc[0] - off; earthStrip(g, x0, Cc[1]); if (x0 + EW < Cc[2]) earthStrip(g, x0 + EW, Cc[1]);
    g.pop();
  });
  S.mid({ z: 12, name: 'inset C: orbiter plan', bbox: [Cc[0], Cc[1], Cc[2], Cc[3]], minPx: 1 }, function (g, t) {
    var o = X.orbitState(), i, P = []; g.push().translate(cx, cy + 16);
    // wings (port below, starboard above with its skin peeled), fuselage
    [-1, 1].forEach(function (s) {
      var w = [11.5, 2.6 * s]; WING.forEach(function (q) { w.push(q[0], q[1] * s); }); w.push(39.1, 2.6 * s);
      g.poly(w, { fill: s > 0 && g.px > 6 ? '#d9d6c8' : '#f1efe8', stroke: INK, lw: 'obj' });
      g.polyline([[13.7, 2.6 * s], [26.7, 4.6 * s], [34.6, 11.9 * s]], { stroke: '#6f7479', lwWorld: 0.35, minLw: 1.5 });
      g.poly([36.6, 2.9 * s, 39.1, 2.9 * s, 37.3, 11.9 * s, 36.6, 11.9 * s], { fill: '#cfccc0', stroke: INK, lw: 'fine' });
      g.line(36.6, 2.9 * s, 36.6, 11.9 * s, { stroke: INK, lw: 'fine' }); g.line(36.6, 7.4 * s, 38.2, 7.4 * s, { stroke: INK, lw: 'hair' });
      if (s > 0 && g.px > 6) {     // skin removed: corrugated spars, ribs, main gear well with the wheels
        [26.9, 29.6, 32.4, 35.4, 36.4].forEach(function (u) { var top = u < 34.6 ? lerp(4.6, 11.9, (u - 26.7) / 7.9) : 11.9; g.line(u, 2.7, u, top, { stroke: '#8d7a56', lw: 'obj' }); });
        for (i = 4; i < 12; i += 1.15) g.line(Math.max(13.7, 26.7 + (i - 4.6) * 1.08), i, 36.4, i, { stroke: '#a89a76', lw: 'hair' });
        g.rect(27.4, 2.9, 3.9, 2.7, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.rect(27.7, 3.3, 1.13, 0.55, '#2b2d33'); g.rect(27.7, 4.3, 1.13, 0.55, '#2b2d33'); g.rect(28.9, 3.6, 2.2, 0.25, '#c9ced6');
        g.circle(37.6, 5.0, 0.12, C.pHyd); g.circle(37.6, 8.0, 0.12, C.pHyd); g.circle(37.6, 10.5, 0.12, C.pHyd);
      }
    });
    for (i = 0; i < FUS.length; i++) P.push(FUS[i][0], FUS[i][1]);
    g.poly(P, { fill: '#f1efe8', stroke: INK, lw: 'obj' });
    g.poly([7.0, 0, 7.6, 1.2, 8.3, 1.6, 8.3, -1.6, 7.6, -1.2], { fill: C.rcc });
    g.rect(11.0, -1.4, 0.9, 2.8, { fill: '#2b3a4a', stroke: INK, lw: 'fine' }); g.rect(13.0, -1.0, 0.4, 2.0, { fill: '#2b3a4a', stroke: INK, lw: 'hair' });                 // cabin windows: overhead and aft
    // OMS pods, fin edge-on, three engine bells
    [-1, 1].forEach(function (s) { g.rrect(34.3, s > 0 ? 1.2 : -3.4, 6.7, 2.2, 1.0, { fill: '#f1efe8', stroke: INK, lw: 'fine' }); g.circle(41.4, 2.3 * s, 0.4, { fill: '#59606c', stroke: INK, lw: 'hair' }); });
    g.rect(33.8, -0.35, 10.4, 0.7, { fill: '#f1efe8', stroke: INK, lw: 'fine' });
    [[43.1, 0.0], [42.8, 1.3], [42.8, -1.3]].forEach(function (q) { g.poly([q[0], q[1] - 0.4, q[0] + 1.6, q[1] - 1.1, q[0] + 1.6, q[1] + 1.1, q[0], q[1] + 0.4], { fill: '#8d949b', stroke: INK, lw: 'fine' }); });
    // the bay: opening, tunnel, Spacelab module with its roof cut away
    g.rect(15.8, -2.29, 18.3, 4.58, { fill: '#5d584c', stroke: INK, lw: 'obj' });
    g.rect(16.0, -0.55, 0.9, 1.1, { fill: '#e8e4d6', stroke: INK, lw: 'fine' }); g.rect(16.9, -0.5, 6.9, 1.0, { fill: '#f4f1e8', stroke: INK, lw: 'fine' });
    g.rrect(23.8, -2.03, 7.0, 4.06, 0.8, { fill: '#e8e4d6', stroke: INK, lw: 'obj' }); g.rect(24.3, -1.7, 6.0, 0.8, '#a9b3c0'); g.rect(24.3, 0.9, 6.0, 0.8, '#a9b3c0'); g.rect(24.3, -0.9, 6.0, 1.8, '#d9d6c8');
    if (g.px > 8) for (i = 0; i < 6; i++) { g.line(24.3 + i, -1.7, 24.3 + i, -0.9, { stroke: INK, lw: 'hair' }); g.line(24.3 + i, 0.9, 24.3 + i, 1.7, { stroke: INK, lw: 'hair' }); }
    if (o.latch > 0 && (t % 0.5) < 0.25) for (i = 0; i < 16; i++) g.circle(16.3 + i * 1.12, 0, 0.12, '#ffb030');
    // doors: free edge travels out to the sill, then the panel lies outboard showing its radiators (M17)
    [[1, o.stbd], [-1, o.port]].forEach(function (q) {
      var s = q[0], f = q[1];
      if (f < 0.5) { var e = lerp(0, 2.29, f * 2); g.rect(15.8, s > 0 ? e : -2.29, 18.3, 2.29 - e, { fill: '#f1efe8', stroke: INK, lw: 'fine' }); }
      else { var wdt = lerp(0, 2.9, (f - 0.5) * 2); g.rect(15.8, s > 0 ? 2.6 : -2.6 - wdt, 18.3, wdt, { fill: '#c9ced6', stroke: INK, lw: 'fine' }); if (g.px > 6) for (i = 1; i < 4; i++) g.line(15.8 + i * 4.6, s > 0 ? 2.6 : -2.6, 15.8 + i * 4.6, s > 0 ? 2.6 + wdt : -2.6 - wdt, { stroke: '#8d949b', lw: 'hair' });
        if (o.rad > 0) g.rect(15.8, s > 0 ? 2.6 + wdt : -2.6 - wdt - 0.6 * o.rad, 9.2, 0.6 * o.rad, { fill: '#eef3f7', stroke: INK, lw: 'hair' }); }
    });
    if (o.ku > 0) { g.line(17.0, 2.6, 17.0 + 0.9 * o.ku, 2.6 + 0.9 * o.ku, { stroke: INK, lw: 'fine' }); g.circle(17.0 + 0.9 * o.ku, 2.6 + 0.9 * o.ku, 0.45, { fill: '#e8e4d6', stroke: INK, lw: 'fine' }); }
    // robot arm (RMS): shoulder at (18.3, -2.4), booms 6.4 + 7.1 m, wrist 1.7 m
    var j = o.j, a1 = j[0] * PI / 180, a2 = a1 + j[1] * PI / 180, a3 = a2 + j[2] * PI / 180, sx = 18.3, sy = -2.4;
    var ex = sx + 6.4 * cos(a1), ey = sy + 6.4 * sin(a1), wx = ex + 7.1 * cos(a2), wy = ey + 7.1 * sin(a2), tx = wx + 1.7 * cos(a3), ty = wy + 1.7 * sin(a3);
    if (orbitT() > 21) g.poly([tx, ty, tx + 6 * cos(a3 + 0.35), ty + 6 * sin(a3 + 0.35), tx + 6 * cos(a3 - 0.35), ty + 6 * sin(a3 - 0.35)], { fill: '#fff6c8', alpha: 0.25 });
    K.bar(g, [[sx, sy], [ex, ey], [wx, wy]], 0.33, '#f1efe8'); K.bar(g, [[wx, wy], [tx, ty]], 0.25, '#c9ced6');
    g.circle(sx, sy, 0.3, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.circle(ex, ey, 0.22, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.circle(wx, wy, 0.2, { fill: '#59606c', stroke: INK, lw: 'fine' });
    g.pop();
  });
  S.back({ z: -11, name: 'inset C frame', bbox: [Cc[0] - 0.6, Cc[1] - 0.6, Cc[2] + 0.6, Cc[3] + 1.5] }, function (g) {
    panel(g, Cc, 'C   ON ORBIT, 280 km up  ·  seen from above the bay, nose left  ·  true scale');
  });
  // the crew again, weightless: three in Spacelab, one in the tunnel, one at the aft windows, two asleep in the middeck
  [[27.6, 15.3, 'floatWork', 0, 'CDR', 'At the glovebox, sealed so a spilled sample cannot float into someone’s eye'], [25.2, 16.6, 'floatWork', 0.4, 'MS3', 'At the workbench'],
   [29.6, 16.4, 'float', 1.5, 'PS1', 'On the exercise bicycle, with heart and lung monitors'], [19.5, 15.6, 'float', 1.57, 'PS2', 'Floating through the tunnel to the lab'],
   [13.0, 15.4, 'floatWork', -0.3, 'PLT', 'At the aft flight-deck window with the two hand controllers that fly the arm'], [9.6, 17.2, 'sleep', 0, 'MS1', 'Off shift: asleep in a bunk. The crew works two 12-hour shifts.'],
   [9.6, 14.4, 'sleep', 0, 'MS2', 'Off shift: asleep in a bunk, strapped in so as not to drift']].forEach(function (q) {
    var cdat = { CDR: 'Col. Ray Dalton', PLT: 'Lt Cdr Ana Whitfield', MS1: 'Dr Lena Park', MS2: 'Dr Sam Okafor', MS3: 'Dr Elena Ruiz', PS1: 'Dr Hiro Tanaka', PS2: 'Dr Marie Lefèvre' };
    S.person({ name: cdat[q[4]] + ' (on orbit)', role: 'Crew, day 3', costume: CO.astronautIVA(600 + q[0] * 10), at: [cx + q[0], cy + q[1]], facing: 1, pose: q[2], z: 55, scale: 0.85, note: q[5],
      seed: Math.round(q[0] * 7) });
  });

  /* ======================================================================================================
     INSET D — ASCENT PROFILE (schematic; u = x - 214, v = y - 72)
     ====================================================================================================== */
  var D = IN.D, dx = D[0], dy = D[1];
  var UP = [[4, 2], [9, 5.5], [18, 16.2], [30, 25], [45, 31.5], [60, 35.2], [63, 35.5]], BOO = [[18, 16.2], [22, 20.5], [26, 23.2], [31, 20], [36, 10], [40, 2]];
  S.back({ z: -10, name: 'inset D: ascent chart', bbox: [D[0] - 0.6, D[1] - 0.6, D[2] + 0.6, D[3] + 1.5] }, function (g) {
    panel(g, D, 'D   THE CLIMB TO ORBIT  ·  schematic, not to scale', '#f6f2e6');
    g.push().translate(dx, dy); var i;
    g.rect(0, 0, 70, 2, '#3f6f9c'); g.line(0, 2, 70, 2, g.ink('fine'));
    for (i = 0; i <= 12; i++) { var v = 2 + i * 3.16; g.line(0, v, 70, v, { stroke: '#d8cfb8', lw: 'hair' }); g.line(0, v, 1.2, v, g.ink('fine')); if (i % 2 === 0 && i > 0) g.text(i * 10 + ' km', 2.4, v + 0.5, { size: 0.7, fill: '#59606c', align: 'left', minPx: 4 }); }
    g.spline(UP, { stroke: '#59606c', lw: 'fine', dash: [6, 4] }); g.spline(BOO, { stroke: '#9a8a6a', lw: 'fine', dash: [3, 4] });
    [[9, 5.5, 'max-Q  11 km'], [18, 16.2, 'booster separation  45 km'], [60, 35.2, 'engine cut-off  105 km, 7.8 km/s'], [40, 2, 'splashdown']].forEach(function (q) { g.circle(q[0], q[1], 0.35, { fill: PAPER, stroke: INK, lw: 'fine' }); g.text(q[2], q[0] > 50 ? q[0] - 0.8 : q[0] + 0.8, q[1] + 1.0, { size: 0.75, fill: INK, align: q[0] > 50 ? 'right' : 'left', minPx: 4 }); });
    g.pop();
  });
  function along(pts, f) { var n = pts.length - 1, s = clamp(f, 0, 1) * n, i = Math.min(n - 1, Math.floor(s)), u = s - i; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; }
  X.s13Boat = function (a) { if (a < 98 || a > 105.5) return null; return a < 100.5 ? lerp(shipX(0, a) + 2.6, 40.0, (a - 98) / 2.5) : a < 103.5 ? 40.0 : lerp(40.0, shipX(0, a) + 2.6, (a - 103.5) / 2); };
  function shipX(k, a) { var base = k ? 47 : 33.5; return base + (a > 97 ? Math.min(1, (a - 97) / 8) * (k ? -2.2 : 1.6) : 0); }
  S.mid({ z: 20, name: 'inset D icons', bbox: [D[0], D[1], D[2], D[3]], minPx: 1.2 }, function (g, t) {
    var p = ph(), a = p.run ? p.a : -1, f = a < 87 ? 0 : clamp((a - 87) / 18, 0, 1), sep = a >= 91, q, k;
    g.push().translate(dx, dy);
    q = along(UP, f); var ang = f < 0.02 ? PI / 2 : Math.atan2(along(UP, f + 0.02)[1] - q[1], along(UP, f + 0.02)[0] - q[0]);
    g.push().translate(q[0], q[1]).rotate(ang - PI / 2).scale(2, 2);
    if (a > 87 && a < 103) g.poly([-0.25, -0.2, 0.25, -0.2, 0, -2.2 - 0.3 * sin(t * 30)], { fill: '#bcd8f5' });
    g.rect(-0.25, -0.2, 0.5, 2.0, { fill: '#c2703a', stroke: INK, lw: 'hair' }); g.poly([0.25, 0.1, 0.75, 0.1, 0.65, 1.7, 0.25, 1.5], { fill: '#f1efe8', stroke: INK, lw: 'hair' });
    if (!sep) { g.rect(-0.55, -0.3, 0.25, 1.6, { fill: '#ecebe6', stroke: INK, lw: 'hair' }); if (a > 87) g.poly([-0.55, -0.3, -0.3, -0.3, -0.42, -2.0], { fill: '#ffb347' }); }
    g.pop();
    if (a >= 105 && a < 120) { var e = along(UP, 1), d = (a - 105); g.rect(e[0] - 0.3 - d * 0.5, e[1] - d * 0.2, 0.45, 1.6, { fill: '#c2703a', stroke: INK, lw: 'hair', alpha: clamp(1 - d / 8, 0, 1) }); }
    if (sep && a < 97.3) { var bf = clamp((a - 91) / 6, 0, 1), b = along(BOO, bf); for (k = 0; k < 2; k++) { g.push().translate(b[0] + k * 1.2, b[1]).rotate(t * 2 + k).scale(2, 2); g.rect(-0.12, -0.8, 0.25, 1.6, { fill: '#ecebe6', stroke: INK, lw: 'hair' }); g.pop(); if (a > 95 && a < 98) { g.arc(b[0] + k * 1.2, b[1] + 2.4, 1.2, 0, PI, { stroke: '#c4533a', lw: 'obj' }); } } if (a < 93) g.circle(18, 16.2, 1.2 * (1 - (a - 91) / 2), { fill: '#fff6c8' }); }
    // two recovery ships
    for (k = 0; k < 2; k++) { var sx = shipX(k, a); g.poly([sx - 2.5, 2.0, sx + 2.5, 2.0, sx + 2.0, 1.4, sx - 2.2, 1.4], { fill: '#e9e6dc', stroke: INK, lw: 'fine' }); g.rect(sx - 1.0, 2.0, 1.4, 0.8, { fill: '#e9e6dc', stroke: INK, lw: 'hair' }); g.rect(sx + 0.9, 2.0, 0.15, 1.4, '#59606c'); }
    if (a > 97 && a < 120) {   // S13: the booster floats nozzle-up; divers plug the nozzle, air pumped in tips it flat, then the tow
      var tip = clamp((a - 102.5) / 1.5, 0, 1), bob = 0.06 * sin(t * 2.2);
      g.push().translate(40.9, 1.9 + bob).rotate(-tip * PI / 2); g.rect(-0.15, -0.6, 0.3, 1.9, { fill: '#ecebe6', stroke: INK, lw: 'hair' }); g.poly([-0.15, 1.3, 0.15, 1.3, 0.22, 1.5, -0.22, 1.5], { fill: '#59606c' });
      if (a > 101 && a < 102.6) g.circle(0, 1.55, 0.07, '#2b2d33'); g.pop();                                                       // the plug going into the nozzle
      g.ellipse(40.9, 2.0, 0.9, 0.12, { fill: '#f4f6f7', alpha: 0.7 });
      var bx = X.s13Boat(a); if (bx != null) { g.poly([bx - 0.6, 2.05, bx + 0.6, 2.05, bx + 0.45, 1.85, bx - 0.5, 1.85], { fill: '#e07a2a', stroke: INK, lw: 'hair' }); }
      if (a > 104) { var sx1 = shipX(1, a) - 2.5; g.line(41.6, 1.95, sx1, 2.0, { stroke: INK, lw: 'hair' }); } }
    g.pop();
  });
  // recovery crews (G9), tiny on the ship icons: deck crew and divers
  for (i = 0; i < 12; i++) (function (i) {
    var k = i < 6 ? 0 : 1, j = i % 6;
    S.person({ role: j < 4 ? 'Recovery-ship deck crew' : 'Diver', costume: j < 4 ? CO.navySailor(700 + i, { pack: 'life', packColor: '#f07a20' }) : CO.diver(700 + i), scale: 0.3, z: 56,
      at: function (t, S) { var p = ph(), a = p.run ? p.a : -1, b = k === 0 && j >= 4 ? X.s13Boat(a) : null; if (b != null) return [dx + b - 0.25 + (j - 4) * 0.45, dy + 2.05 - (a > 100.7 && a < 102.8 && j === 5 ? 0.45 : 0)]; return [dx + shipX(k, a) - 2.0 + j * 0.55, dy + 2.0]; }, facing: k ? -1 : 1,
      pose: j < 4 ? (j % 2 ? 'lookout' : 'haul') : function (t, S) { var p = ph(), a = p.run ? p.a : -1; return k === 0 && a > 100.7 && a < 102.8 && j === 5 ? 'swim' : 'stand'; },
      note: 'Waiting 260 km off the coast for two empty boosters to come down under parachutes. They will be towed home and flown again.' });
  })(i);

  /* ======================================================================================================
     KEY PLAN (8.6) and CLOCK CARD
     ====================================================================================================== */
  var KP = IN.key;
  S.back({ z: -10, name: 'key plan', bbox: [KP[0] - 0.6, KP[1] - 0.6, KP[2] + 0.6, KP[3] + 1.5] }, function (g) {
    panel(g, KP, 'KEY PLAN: where the cut is');
    var ox = (KP[0] + KP[2]) / 2 + 2, oy = KP[1] + 11, s = 0.18;      // 1:5.5 plan, north up
    function P(e, n) { return [ox + e * s, oy + n * s]; }
    var a, b;
    a = P(-8, -40); g.rect(a[0], a[1], 16 * s, 80 * s, { fill: '#b5694a', stroke: INK, lw: 'fine' });                                          // flame trench, N-S
    a = P(-12, -26); g.rect(a[0], a[1], 24 * s, 47 * s, { fill: '#b9bec3', alpha: 0.8, stroke: INK, lw: 'fine' });                                   // MLP
    a = P(0, 0); g.circle(a[0], a[1], 4.2 * s, { fill: '#c2703a', stroke: INK, lw: 'fine' });                                                    // tank
    b = P(-6.36, 0); g.circle(b[0], b[1], 1.86 * s, { fill: '#ecebe6', stroke: INK, lw: 'hair' }); b = P(6.36, 0); g.circle(b[0], b[1], 1.86 * s, { fill: '#ecebe6', stroke: INK, lw: 'hair' });
    a = P(-2.6, -21); g.poly([a[0], a[1], a[0] + 5.2 * s, a[1], a[0] + 5.2 * s, a[1] + 16 * s, a[0] + 2.6 * s, a[1] + 17 * s, a[0], a[1] + 16 * s], { fill: '#f1efe8', stroke: INK, lw: 'fine' });  // orbiter, south
    a = P(-36, -6); g.rect(a[0], a[1], 12.2 * s, 12.2 * s, { fill: '#c4533a', alpha: 0.7, stroke: INK, lw: 'fine' });                             // FSS to the west
    g.arc(ox - 12 * s, oy + 0 * s, 36 * s, -2.0, -0.6, { stroke: '#59606c', lw: 'fine' });
    // the cut line (dash-dot) through the tank, and the eye on the east side looking west
    g.line(ox, oy - 44 * s, ox, oy + 44 * s, { stroke: '#c4533a', lw: 'obj', dash: [6, 2, 1, 2] });
    a = P(30, 0); g.ellipse(a[0], a[1], 0.9, 0.5, { fill: PAPER, stroke: INK, lw: 'fine' }); g.circle(a[0] - 0.2, a[1], 0.2, INK); g.line(a[0] - 1.1, a[1], a[0] - 2.6, a[1], g.ink('fine'));
    // swing arrow: tower and west booster turned 90 degrees into the picture
    g.arc(ox, oy, 30 * s, PI * 0.98, PI * 0.55, { stroke: INK, lw: 'fine' }); b = [ox + 30 * s * cos(PI * 0.55), oy + 30 * s * sin(PI * 0.55)]; g.poly([b[0], b[1], b[0] + 0.7, b[1] + 0.1, b[0] + 0.2, b[1] - 0.6], { fill: INK });
    g.text('N', KP[0] + 1.2, KP[3] - 1.4, { size: 0.9, fill: INK, font: 'display', minPx: 4 }); g.line(KP[0] + 1.2, KP[3] - 4.2, KP[0] + 1.2, KP[3] - 2.2, g.ink('fine'));
    g.text('Section on the centreline, looking west.', (KP[0] + KP[2]) / 2, KP[1] + 2.0, { size: 0.65, fill: INK, minPx: 4, fit: 28 });
    g.text('Tower and west booster turned into view.', (KP[0] + KP[2]) / 2, KP[1] + 1.0, { size: 0.65, fill: INK, minPx: 4, fit: 28 });
  });
  var CK = IN.clock;
  S.back({ z: -10, name: 'clock card', bbox: [CK[0] - 0.6, CK[1] - 0.6, CK[2] + 0.6, CK[3] + 1.5] }, function (g) { panel(g, CK, 'THE COUNT', '#1a1d24'); });
  S.mid({ z: 20, name: 'clock card live', bbox: [CK[0], CK[1], CK[2], CK[3]], minPx: 1 }, function (g) {
    g.text(X.clockText(S), (CK[0] + CK[2]) / 2, CK[1] + 5.6, { size: 3.0, fill: '#ff4a3a', font: 'mono', minPx: 3, fit: 24 });
    g.text(X.phaseText(S), (CK[0] + CK[2]) / 2, CK[1] + 2.0, { size: 0.95, fill: '#f3efe4', minPx: 3, fit: 24 });
  });
});
