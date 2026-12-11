/* ============================================================================================
   SPACE SHUTTLE on Launch Complex 39A — terminal countdown.   Sectional elevation looking WEST.
   x = metres north of the External Tank axis (south/orbiter to the LEFT), y = metres above the pad hardstand.
   main.js     : registration, shared namespace XS.sc_shuttle (ALL geometry + state accessors), sky, ground, pad, trench
   stack.js    : External Tank + Solid Rocket Booster (cut), liquids
   orbiter.js  : orbiter shell, crew module, payload bay, Spacelab, aft compartment, engines, tail
   pad.js      : Mobile Launcher Platform, pedestals, Fixed Service Structure, arms, RSS, lifts
   site.js     : far field (ramp, water tower, spheres, flare, bunker), trench rooms, wildlife, vehicles
   insets.js   : firing room, press site, on-orbit plan, ascent chart, key plan, clock card
   launch.js   : actions, simulation state, the flying vehicle, plumes, water, clouds
   people.js   : crew, closeout crew, ice team, stories
   labels.js   : hotspots and zone captions
   ============================================================================================ */
(function () {
  var X = XS.sc_shuttle = {};
  var clamp = XS.clamp, lerp = XS.lerp;

  /* ---------------- palette (dossier 8.2) ---------------- */
  X.C = {
    ink: '#1c2233', foam: '#c2703a', foamD: '#a85a2c', foamF: '#d9a05a', orbW: '#f1efe8', orbS: '#cfccc0', tile: '#23252b', rcc: '#6f7479',
    srbW: '#ecebe6', prop: '#8d8478', insul: '#3a3a3d', bore: '#4a4440', primer: '#8f9a5b', primerS: '#74804a', mlp: '#b9bec3', mlpS: '#8d949b',
    red: '#c4533a', pad: '#d6d1c4', padS: '#b3ad9e', brick: '#b5694a', scorch: '#6e4a3c', fill: '#c9b98f', sand: '#d8cba6', coq: '#b9aa86',
    marsh: '#5f7f73', scrub: '#6f8f4e', palm: '#4f7f6a', lox: '#cfe6f2', lh2: '#eef0fa', tankIn: '#a9b3a2', cabin: '#d9d6c8', cabinS: '#b9b5a6',
    nomex: '#f0eee6', aft: '#39424f', astro: '#e8731a', pLox: '#3f7fc4', pLh2: '#c9ced6', pLh2b: '#c0392b', pHe: '#c9a86a', pWater: '#2f8f6f',
    pHyd: '#7a4fa3', steam: '#f4f6f7', steamS: '#cfd6da', smoke: '#d9cdb8', smokeS: '#b3a58c', flame: '#fff6c8', flameE: '#ffb347', plume: '#bcd8f5', steel: '#4b5160'
  };

  /* ---------------- datums ---------------- */
  X.Y = { sea: -14.6, water: -14.4, trench: -12.8, mlpB: 6.71, mlpMid: 10.5, deck: 14.33, skirt: 15.2, etBot: 22.84, aftAtt: 25.76, cmA: 44.56, cmF: 49.59,
          fwdAtt: 49.33, itTop: 56.39, nose: 53.2, srbTip: 60.66, etTip: 69.85, fssTop: 75.29, mast: 105.8, loxFull: 68.2, lh2Full: 50.9 };
  X.FSS = { x0: 23.9, x1: 36.1, floors: [8.23, 14.33, 20.42, 26.52, 32.61, 38.71, 44.81, 50.90, 57.00, 63.09, 69.19, 75.29], liftA: 31.75, liftB: 33.25 };
  X.MLP = { x0: -26.4, x1: 20.6, y0: 6.71, y1: 14.33, mid: 10.5, holeA: [-14.0, -4.6], holeB: [3.3, 9.4], girders: [-26.4, -14.6, -4.0, 2.7, 10.0, 20.6] };
  X.SRBX = 6.36; X.SRBR = 1.855;
  X.TRENCH = { x0: -68, x1: 81, y: -12.8 };
  X.DEFL = { apex: [1.0, -0.3], l: [-21.0, -12.8], r: [13.8, -12.8] };
  X.INSET = { A: [-170, 72, -126, 90], B: [-250, 72, -186, 88], C: [86, 82, 138, 114], D: [214, 72, 284, 114], key: [-110, 96, -80, 116], clock: [-66, 80, -40, 89] };

  /* ---------------- small geometry helpers ---------------- */
  X.flat = function (pairs) { var o = [], i; for (i = 0; i < pairs.length; i++) o.push(pairs[i][0], pairs[i][1]); return o; };
  X.interp = function (tab, v) {   // tab = [[v0, r0], ...] ascending in v
    var i; if (v <= tab[0][0]) return tab[0][1]; for (i = 1; i < tab.length; i++) if (v <= tab[i][0]) { var a = tab[i - 1], b = tab[i]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); } return tab[tab.length - 1][1];
  };
  X.inset = function (p, d) {       // inset a closed polygon given CLOCKWISE (y up) by d metres
    var n = p.length, o = [], i;
    for (i = 0; i < n; i++) {
      var a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n];
      var ux = b[0] - a[0], uy = b[1] - a[1], ul = Math.hypot(ux, uy) || 1, vx = c[0] - b[0], vy = c[1] - b[1], vl = Math.hypot(vx, vy) || 1;
      var n1x = uy / ul, n1y = -ux / ul, n2x = vy / vl, n2y = -vx / vl, mx = n1x + n2x, my = n1y + n2y, ml = Math.hypot(mx, my) || 1, k = d / Math.max(0.35, (mx * n1x + my * n1y) / ml);
      o.push([b[0] + mx / ml * k, b[1] + my / ml * k]);
    }
    return o;
  };
  X.trace = function (c, p, rev) { var i, n = p.length; if (rev) { c.moveTo(p[n - 1][0], p[n - 1][1]); for (i = n - 2; i >= 0; i--) c.lineTo(p[i][0], p[i][1]); } else { c.moveTo(p[0][0], p[0][1]); for (i = 1; i < n; i++) c.lineTo(p[i][0], p[i][1]); } c.closePath(); };
  X.ring = function (g, outer, inner, st) { g.path(function (c) { X.trace(c, outer, false); X.trace(c, inner, true); }, st); };

  /* ---------------- ORBITER (dossier 2.2-2.5) ---------------- */
  X.stn = function (Xo, Zo) { return [-8.55 - (Zo - 400) * 0.0254, 53.20 - (Xo - 236) * 0.0254]; };
  // cut profile, clockwise from the nose: belly (right) down, base heat shield, dorsal (left) up
  X.ORB = [[-6.98, 53.20], [-6.39, 52.59], [-5.96, 51.57], [-5.71, 50.05], [-5.55, 48.02], [-5.45, 44.41], [-5.45, 26.17], [-5.55, 20.59], [-5.9, 20.60], [-11.1, 21.6],
           [-11.14, 21.6], [-11.14, 26.00], [-11.22, 44.56], [-11.29, 46.49], [-11.09, 47.26], [-10.33, 48.22], [-9.19, 49.29], [-8.68, 50.56], [-8.17, 51.83], [-7.53, 52.84]];
  X.ORBIN = X.inset(X.ORB, 0.2);
  X.BELLY = X.ORB.slice(0, 8); X.DORSAL = X.ORB.slice(10).concat([X.ORB[0]]);
  X.CM = [[-6.01, 44.56], [-6.01, 49.59], [-9.06, 49.59], [-10.20, 48.20], [-10.96, 47.20], [-11.04, 46.50], [-11.04, 44.56]];     // crew module pressure shell (counter-clockwise from aft-right)
  X.FD = { x0: -11.04, x1: -8.68, y0: 44.56, y1: 48.9 }; X.MD = { x0: -8.68, x1: -6.65, y0: 44.56, y1: 48.0 }; X.LEB = { x0: -6.65, x1: -6.01 };
  X.HATCH = [-7.75, 46.3]; X.AIRLOCK = [-8.70, 44.56, -6.65, 46.16];
  X.BAY = { x0: -10.84, x1: -6.26, y0: 26.12, y1: 44.41, cx: -8.55 };
  X.SL = { x0: -10.58, x1: -6.52, y0: 29.4, y1: 36.4, cy0: 30.2, cy1: 35.6, floor: -7.30 };
  X.TAIL = [[-11.14, 26.4], [-19.2, 18.8], [-19.2, 15.96], [-11.6, 19.6], [-11.14, 21.6]];
  X.OMS = [[-9.1, 25.9], [-10.6, 25.6], [-12.1, 24.0], [-12.6, 22.0], [-12.6, 20.0], [-11.0, 19.6], [-9.1, 20.4]];
  X.ENG = [{ o: [-9.64, 22.52], a: [-0.276, -0.961], p: [0.961, -0.276], ang: 16 }, { o: [-7.08, 21.93], a: [-0.174, -0.985], p: [0.985, -0.174], ang: 10 }];
  X.NOZ = [[1.17, 0.13], [1.35, 0.29], [1.8, 0.55], [2.4, 0.80], [3.0, 0.97], [3.6, 1.08], [4.27, 1.15]];
  X.ep = function (e, s, r) { return [e.o[0] + s * e.a[0] + r * e.p[0], e.o[1] + s * e.a[1] + r * e.p[1]]; };
  // seat hip points (dossier Z01/Z02); [x, y, depth offset: -1 nearer the viewer, +1 farther]
  X.SEATS = { CDR: [-9.05, 47.0, 1], PLT: [-9.05, 47.0, -1], MS1: [-9.05, 45.75, -1], MS2: [-9.05, 45.75, 1], MS3: [-6.95, 46.33, 1], PS1: [-6.95, 46.33, 0], PS2: [-6.95, 46.33, -1] };

  /* ---------------- EXTERNAL TANK (2.6) ---------------- */
  X.ETP = [[22.84, 0], [23.0, 1.8], [23.5, 3.0], [24.4, 3.8], [25.76, 4.2], [57.6, 4.2], [58.9, 4.1], [61.6, 3.7], [64.4, 3.0], [66.9, 2.0], [68.5, 1.0], [69.3, 0.25], [69.85, 0]];
  X.etR = function (y) { return X.interp(X.ETP, y); };
  X.etSide = function (d, y0, y1, sgn) {     // one flank of the tank between y0..y1 at radius r+d, bottom to top
    var o = [], i, P = X.ETP; o.push([sgn * Math.max(0, X.etR(y0) + d), y0]);
    for (i = 0; i < P.length; i++) if (P[i][0] > y0 && P[i][0] < y1) o.push([sgn * Math.max(0, P[i][1] + d), P[i][0]]);
    o.push([sgn * Math.max(0, X.etR(y1) + d), y1]); return o;
  };
  X.etOutline = function (d) { var r = X.etSide(d, 22.84, 69.85, 1), l = X.etSide(d, 22.84, 69.85, -1).reverse(); return r.concat(l); };
  X.loxPath = function (c, d) {             // closed path of the LOX tank interior (d = inset)
    d = d || 0; var s = X.etSide(-0.05 - d, 56.39, 69.3, 1), i, k; c.moveTo(s[0][0], s[0][1]); for (i = 1; i < s.length; i++) c.lineTo(s[i][0], s[i][1]);
    for (i = s.length - 1; i >= 0; i--) c.lineTo(-s[i][0], s[i][1]);
    for (k = 1; k <= 16; k++) { var a = Math.PI * k / 16; c.lineTo(-(4.15 - d) * Math.cos(a), 56.39 - (2.79 - d) * Math.sin(a)); } c.closePath();
  };
  X.lh2Path = function (c, d) {
    d = d || 0; var s = X.etSide(-0.05 - d, 22.84 + d, 49.33, 1), i, k; c.moveTo(s[0][0], s[0][1]); for (i = 1; i < s.length; i++) c.lineTo(s[i][0], s[i][1]);
    for (k = 1; k <= 16; k++) { var a = Math.PI * k / 16; c.lineTo((4.15 - d) * Math.cos(a), 49.33 + (2.57 - d) * Math.sin(a)); }
    for (i = s.length - 1; i >= 0; i--) c.lineTo(-s[i][0], s[i][1]); c.closePath();
  };
  X.LOXLINE = [[-4.1, 51.6], [-4.45, 51.6], [-4.45, 27.2], [-5.0, 25.9], [-5.5, 25.76]];

  /* ---------------- SOLID ROCKET BOOSTER (2.7) ---------------- */
  X.SRBP = [[15.2, 2.7], [17.5, 1.855], [55.4, 1.855], [58.8, 0.85], [59.5, 0.7], [60.2, 0.42], [60.66, 0]];
  X.srbR = function (y) { return X.interp(X.SRBP, y); };
  X.srbOutline = function (d, cx) { var o = [], i, P = X.SRBP; cx = cx == null ? X.SRBX : cx; for (i = 0; i < P.length; i++) o.push([cx + Math.max(0, P[i][1] + d), P[i][0]]); for (i = P.length - 2; i >= 0; i--) o.push([cx - Math.max(0, P[i][1] + d), P[i][0]]); return o; };
  X.boreR = function (y, burn) { return lerp(0.95, 0.75, clamp((y - 21) / 30, 0, 1)) + (burn || 0); };
  X.SRBJ = [27.0, 35.2, 43.4];

  /* ---------------- time, phases, kinematics ---------------- */
  X.LIFT = [[0, 0], [1, 2.6], [2, 10.5], [3, 24], [4, 43], [5, 68], [6, 99], [7, 136], [8, 180], [10, 287], [12, 424], [15, 680], [18, 1010], [20, 1260]];
  X.COUNT = [[0, -540], [10, -540], [14, -450], [18, -446], [18.01, -300], [20, -298], [20.01, -235], [22, -212], [25, -175], [32, -121], [33, -117], [34, -50], [36, -31], [87, 20]];
  var phc = { t: NaN };
  /* X.ph(S): everything time-dependent about the launch, cached per simulation time */
  X.ph = function (S) {
    if (phc.t === S.t && phc.S === S) return phc; phc.t = S.t; phc.S = S;
    var run = S.actionRunning('launch'), a = run ? S.actionTime('launch') : -1, st = S.state;
    phc.a = a; phc.run = run;
    phc.T = (run && a >= 36 && a <= 87) ? a - 67 : null;                 // real-time seconds about SRB ignition, or null
    var T = phc.T;
    phc.count = run ? (a <= 87 ? X.interp(X.COUNT, a) : 20 + (a - 87) * 25) : null;
    phc.fly = run && a >= 60.4 && a < 116;                                // static stack hidden, dynamic vehicle drawn
    phc.gone = run && a > 87 && a < 116;
    phc.h = T != null && T > 0 ? X.interp(X.LIFT, T) : 0;
    phc.tw = T != null && T > -6.4 && T < 0 ? (0.65 / 54.65) * Math.sin(Math.PI * (T + 6.4) / 6.4) : 0;
    phc.heal = T != null ? clamp((T - 3) / 2, 0, 1) : 0;
    phc.ssme = T == null ? (phc.gone ? 0 : 0) : clamp((T + 6.6) / 4.2, 0, 1);    // main engine power 0..1 (lower engines)
    phc.ssme1 = T == null ? 0 : clamp((T + 6.36) / 4.2, 0, 1);
    phc.srb = T != null && T >= 0 ? 1 : 0;
    phc.water = T != null ? clamp((T + 8) / 1.4, 0, 1) * clamp((34 - T) / 10, 0, 1) : 0;   // deluge at the pad 0..1
    phc.after = run && a > 87 ? clamp((116 - a) / 20, 0, 1) : 0;         // lingering steam after the vehicle has gone
    // who is at the pad: P1 people only in the plain default phase
    var slow = S.actionRunning('slowmo'), fill = S.actionRunning('fill'), rss = S.actionRunning('rss');
    phc.armOut = S.actionRunning('arm') || (!run && st.armPhi > 0.5);           // crew bridge swung away: boarding is over
    phc.p1 = !(run && a > 9 && a < 116) && !slow && !(fill && S.actionTime('fill') < 25) && !rss && !phc.armOut;
    phc.leaving = run && a <= 9;
    phc.p0 = rss && S.actionTime('rss') > 3 && S.actionTime('rss') < 53;
    phc.slow = slow ? S.actionTime('slowmo') : -1;
    return phc;
  };
  /* count clock text */
  X.clockText = function (S) {
    var p = X.ph(S), s, sign;
    if (S.actionRunning('rss')) return 'L-1 DAY';
    if (S.actionRunning('fill')) { s = 21600 - S.actionTime('fill') * 360; sign = 'T-'; }
    else if (p.count != null) { s = Math.abs(p.count); sign = p.count < 0 ? 'T-' : 'T+'; }
    else { s = 10500 - (S.t % 6300); sign = 'T-'; }
    s = Math.floor(s); var hh = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60, ss = s % 60;
    return sign + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
  };
  X.phaseText = function (S) {
    var p = X.ph(S), a = p.a;
    if (S.actionRunning('rss')) return S.actionTime('rss') < 52 ? 'Pad open: service structure rolling back' : 'Eleven hours later…';
    if (S.actionRunning('fill')) return 'Tanking: 2 million litres in 3 hours';
    if (S.actionRunning('slowmo')) return 'Main engine start, slowed 5 times';
    if (!p.run) return 'Tanked and holding: crew going aboard';
    if (a < 10) return 'T-9 minutes and counting: pad cleared';
    if (a < 14) return 'Ground launch sequencer has control';
    if (a < 18) return 'T-7:30  access arm retracts';
    if (a < 20) return 'T-5:00  auxiliary power units start';
    if (a < 25) return 'T-3:55  flight controls and engine gimbal checks';
    if (a < 32) return 'T-2:55  oxygen tank pressurised, cap lifts';
    if (a < 34) return 'T-2:00  visors down; hydrogen tank pressurised';
    if (a < 36) return 'T-0:50  orbiter on internal power';
    if (p.T < -16) return 'T-31 s  go for auto-sequence start';
    if (p.T < -10) return 'T-16 s  sound-suppression water released';
    if (p.T < -6.6) return 'T-10 s  go for main engine start';
    if (p.T < 0) return 'Main engines running: 3 at 100 %';
    if (p.T < 7) return 'Booster ignition and LIFTOFF';
    if (p.T <= 20) return 'Tower clear: roll programme';
    if (a < 91) return 'Throttle down for maximum pressure';
    if (a < 97) return 'T+2:04  booster separation at 45 km';
    if (a < 103) return 'Boosters parachute to the Atlantic';
    if (a < 107) return 'T+8:30  main engine cut-off: in orbit';
    if (a < 116) return 'Pad safing team moves in';
    return '…some months later, another vehicle stands on the pad';
  };
  /* local wind for vapour: sea breeze from the right */
  X.WIND = -4;
})();

XS.registerScene({
  id: 'shuttle',
  title: 'Space Shuttle',
  subtitle: 'Launch Complex 39A, three hours before liftoff',
  bounds: { x0: -340, y0: -62, x1: 430, y1: 300 },          // tall sky so the launch camera can follow the vehicle up
  home: { x: 6, y: 46, w: 150 },                             // dossier 1.3: open framed on the stack, pad and tower
  nameSet: 'modern-us',
  maxPx: 150,
  parts: ['stack.js', 'orbiter.js', 'pad.js', 'site.js', 'insets.js', 'launch.js', 'launchfx.js', 'flows.js', 'trench.js', 'people.js', 'farm.js', 'labels.js'],

  background: function (g, view, t, S) {
    var K = XS.kit, i, c = g.ctx, x;
    // smooth sky (K.sky's bands leave hairline seams at low zoom; r4): one world-space gradient, flat colour above and below
    var sg = c.createLinearGradient(0, -13, 0, 300); sg.addColorStop(0, '#cfe3f1'); sg.addColorStop(0.45, '#8fb8e0'); sg.addColorStop(1, '#3f7fc4');
    c.fillStyle = sg; c.fillRect(view.x0 - 1, view.y0 - 1, view.x1 - view.x0 + 2, view.y1 - view.y0 + 2);
    // far cumulus low on the horizon (drift left with the sea breeze)
    for (i = 0; i < 7; i++) K.cloud(g, 440 - XS.loop(t, 1900, i / 7) * 800, -7 + (i * 37 % 9), 22 + (i * 53 % 16), { color: '#f7f9fa', seed: i + 3 });
    for (i = 0; i < 4; i++) K.cloud(g, 440 - XS.loop(t, 2900, i / 4 + 0.13) * 800, 108 + (i * 29 % 14), 30 + (i * 31 % 14), { color: '#eef3f7', seed: i + 11 });
    // high cirrus: mares' tails drifting with the upper wind (only seen when the camera follows the climb or at full zoom-out)
    if (view.y1 > 150) for (i = 0; i < 9; i++) { var cx = -360 + ((i * 97 + t * 0.4) % 820), cy = 170 + (i * 41 % 120), cl = 26 + (i * 13 % 30);
      g.path(function (c) { c.moveTo(cx - cl, cy); c.quadraticCurveTo(cx, cy + 2.2, cx + cl, cy + 5); c.quadraticCurveTo(cx, cy + 0.9, cx - cl, cy); }, { fill: '#f2f6fa', alpha: 0.55 }); }
    // Atlantic strip and far tree line (slash pines and cabbage palms on the horizon)
    if (view.x1 > 370) g.rect(370, -12.9, 62, 1.1, '#3f6f9c');
    c.beginPath(); c.moveTo(view.x0 - 1, -13); var step = Math.max(4, (view.x1 - view.x0) / 260);
    for (x = Math.floor(view.x0 / step) * step; x < view.x1 + step; x += step) c.lineTo(x, -11.6 + 2.2 * XS.hash(Math.round(x / 4), 7) + (XS.hash(Math.round(x / 4), 3) > 0.9 ? 2.5 : 0));
    c.lineTo(view.x1 + 1, -13); c.closePath(); g.paint({ fill: '#8fae9a' });
  },

  tour: [
    { x: 4, y: 44, w: 150, title: 'Pad 39A, three hours to go', text: 'A Space Shuttle stands fuelled on its launch platform. We have sliced it down the middle; the tower on the right has been swung into view.' },
    { x: -9, y: 47, w: 9, title: 'Strapping in', text: 'Seven astronauts lie on their backs in two tiny rooms, feet toward the sky, helped in one at a time by the closeout crew.' },
    { x: -8.5, y: 36, w: 24, title: 'The cargo', text: 'Behind the cabin, an 18 m bay carries a laboratory reached by a tunnel. Fuel cells under the floor make the electricity and the drinking water.' },
    { x: -9, y: 21.5, w: 12, title: 'Three engines', text: 'Each main engine burns half a tonne of propellant a second. Their pumps alone are as powerful as a small power station.' },
    { x: 0, y: 55, w: 36, title: 'The big orange tank', text: 'Oxygen on top, hydrogen below, two million litres in all, at temperatures down to −253 °C.' },
    { x: 6.4, y: 35, w: 44, title: 'A solid rocket', text: '500 tonnes of rubbery propellant with a hole down the middle. Once lit it burns for two minutes and nothing can stop it.' },
    { x: -2, y: 9, w: 60, title: 'The platform and the trench', text: 'The vehicle is bolted to a steel platform over a brick canyon. A wedge-shaped deflector will turn the fire sideways; a flood of water will soak up the noise.' },
    { x: 22, y: 52, w: 60, title: 'The tower', text: 'Arms reach out to the hatch, the hydrogen vent and the tip of the tank. Baskets on wires wait in case everyone has to leave in a hurry.' },
    { x: 200, y: 20, w: 260, title: 'The tank farm', text: 'Spheres of liquid oxygen and hydrogen, a water tower, a flare stack, and beyond them the marsh.' },
    { x: -148, y: 81, w: 46, title: 'The firing room', text: 'Five and a half kilometres away, about 225 people watch every valve and voltage. Press LAUNCH and watch them.' },
    { x: 112, y: 98.8, w: 58, title: 'Where it is going', text: 'Eight and a half minutes after liftoff it is in orbit; an hour and a half later the doors open and the work begins.' }
  ],

  build: function (S) {
    var K = XS.kit, M = XS.mat, X = XS.sc_shuttle, C = X.C, INK = XS.INK, Y = X.Y, TR = X.TRENCH, lerp = XS.lerp;
    S.X = X;
    /* simulation state (integrated in launch.js; S.reset() restores it) */
    S.state = { veh: 0, armPhi: 0, hood: 0, gox: 0, vent: 0, rss: 120, lox: 1, lh2: 1, scorch: 0, p0: 0, tower: 1, gimb1: 0, gimb2: 0, rud: 0, srbG: 0 };

    /* ground profile beyond the cut: ramp, hardstand, north slope */
    X.groundY = function (x) { if (x < -316) return -12.8; if (x < -60) return -12.8 + 0.05 * (x + 316); if (x <= 60) return 0; if (x < 95) return -12.8 * (x - 60) / 35; return -12.8; };

    /* =========================== NATURAL GROUND (cut): strata in four culled pieces =========================== */
    [[-340, -150], [-150, 40], [40, 230], [230, 430]].forEach(function (r) {
      S.back({ z: -60, name: 'strata ' + r[0], bbox: [r[0], -62, r[1], -12.7] }, function (g) {
        K.ground(g, g.view, -12.8, [{ to: -13.8, cut: 'topsoil' }, { to: -20.2, cut: 'sand' }, { to: -30, cut: 'chalk' }, { to: -47, cut: 'earth' }, { to: -62, cut: 'stone' }], { x0: r[0], x1: r[1] });   // lenses stay inside their own piece, so no lens is cut at a piece edge (r4)
        g.rect(r[0], -62, r[1] - r[0], 47.8, { fill: '#3f7fc4', alpha: 0.07 });                              // below the water table
        g.line(r[0], -14.2, r[1], -14.2, { stroke: '#3f7fc4', lw: 'fine', dash: [7, 5] });
        var rr = XS.rand(r[0] + 900), i;
        if (g.px > 6) for (i = 0; i < 46; i++) { var w = rr.range(1.5, 6), x = rr.range(r[0] + w, r[1] - w), y = rr.range(-29.5, -20.6); g.ellipse(x, y, w, w * 0.12, { fill: C.coq, stroke: INK, lw: 'hair', alpha: 0.8 }); }   // coquina lenses
        if (g.px > 20) for (i = 0; i < 160; i++) { var sx = rr.range(r[0], r[1]), sy = rr.range(-20, -14.3); g.arc(sx, sy, 0.09, 0.3, 2.6, { stroke: '#f3ead2', lw: 'fine' }); }   // shells
      });
    });
    S.back({ z: -59, name: 'ground details', minPx: 5 }, function (g) {
      // shell midden lens: the island was lived on for thousands of years
      g.ellipse(-150, -16, 7, 0.6, { fill: '#e9dfc6', stroke: INK, lw: 'hair' }); if (g.px > 30) { var r = XS.rand(4), i; for (i = 0; i < 40; i++) g.arc(-150 + r.range(-6, 6), -16 + r.range(-0.4, 0.4), 0.1, 0, 3.1, { stroke: '#8a7a5c', lw: 'fine' }); }
      // drain from the trench floor to the holding pond; cable duct bank toward the firing room
      K.pipe(g, [[-70, -13.6], [-120, -14.0], [-321, -14.9]], 0.5, { color: 'concrete' });
      K.pipe(g, [[84, -13.5], [100, -14.4]], 0.5, { color: 'concrete' });
    });
    /* ditches / lagoon edges (cut): water in the hollows */
    [[-340, -322], [100, 118], [412, 430]].forEach(function (d) {
      S.back({ z: -58, name: 'ditch ' + d[0] }, function (g) {
        g.path(function (c) { c.moveTo(d[0] - 0.01, -12.75); c.lineTo(d[0] + (d[0] < -300 ? 0 : 2), d[0] < -300 ? -16.4 : -12.75); if (d[0] >= -300) c.quadraticCurveTo(d[0] + 3, -16.6, d[0] + 6, -16.4); c.lineTo(d[1] - 5, -16.5); c.quadraticCurveTo(d[1] - 2, -16, d[1] - (d[1] > 420 ? 0 : 0.2), d[1] > 420 ? -16.4 : -12.75); c.lineTo(d[1], -12.75); c.closePath(); }, { fill: '#6f8a7c' });
        g.rect(d[0], -16.6, d[1] - d[0], 0.5, { fill: '#59685a' });
      });
      S.mid({ z: 2, name: 'ditch water ' + d[0], bbox: [d[0], -16.5, d[1], -14.2], minPx: 1.2 }, function (g) { K.water(g, d[0] + 0.6, d[1] - 0.6, Y.water, { bottom: -16.2, amp: 0.03, len: 3, bands: 2, color: C.marsh }); });
    });

    /* =========================== PAD MOUND (beyond the cut): ramp embankment and north slope =========================== */
    S.back({ z: -52, name: 'ramp embankment', bbox: [-320, -13, -59, 1] }, function (g) {
      g.poly([-316, -12.8, -60, 0, -60, -12.8], { fill: '#93a66a' });
      g.shadePoly([-316, -12.8, -60, 0, -60, -0.5, -306, -12.8], 0.0);
      // gravel crawlerway surface (river rock) and the far lane edge
      g.poly([-316, -12.8, -60, 0, -60, -0.45, -307, -12.8], { fill: '#c8b48c', stroke: INK, lw: 'fine' });
      g.line(-316, -12.8, -60, 0, { stroke: INK, lw: 'obj' });
      var x; if (g.px > 5) for (x = -300; x < -70; x += 12) { var y = -12.8 + 0.05 * (x + 316); g.line(x, y - 0.5, x - 2.5, -12.8 + Math.min(0, (y + 12.8) * 0.2), { stroke: '#7d9058', lw: 'hair' }); }
      if (g.px > 14) { var r = XS.rand(31), i; for (i = 0; i < 500; i++) { x = r.range(-314, -61); g.circle(x, -12.8 + 0.05 * (x + 316) - r.range(0.05, 0.4), 0.05, '#a39068'); } }
      // retaining wall at the top of the ramp, trench-mouth wing wall
      g.rect(-68.6, -12.8, 0.6, 12.4, { fill: C.pad, stroke: INK, lw: 'obj' }); g.shade(-68.3, -12.8, 0.3, 12.4, 0.2);
    });
    S.back({ z: -52, name: 'north slope', bbox: [60, -13, 96, 0.2] }, function (g) {
      g.poly([81, -12.8, 81, 0, 60, 0, 60, -0.01, 95, -12.8], { fill: '#93a66a' }); g.poly([60, 0, 95, -12.8, 81, -12.8, 81, 0], { fill: '#93a66a', stroke: INK, lw: 'obj' });
      g.rect(80.4, -12.8, 0.6, 12.8, { fill: C.pad, stroke: INK, lw: 'obj' });
      if (g.px > 5) for (var x = 82; x < 94; x += 2.2) g.line(x, -12.8 * (x - 60) / 35 - 0.3, x + 0.8, -12.8 * (x - 60) / 35 - 1.6, { stroke: '#7d9058', lw: 'hair' });
    });
    /* =========================== FLAME TRENCH far wall (elevation), in 3 culled pieces =========================== */
    [[-68, -20], [-20, 30], [30, 81]].forEach(function (r) {
      S.back({ z: -50, name: 'trench wall ' + r[0], bbox: [r[0], -12.8, r[1], 0.1] }, function (g) {
        var w = r[1] - r[0], x, y;
        g.rect(r[0], -12.8, w, 12.2, C.brick);
        // scorch fan to the right of the deflector (booster side), cleaner left
        if (r[1] > 6 && r[0] < 81) { var a = Math.max(r[0], 6), b = r[1]; g.poly([a, -12.8, b, -12.8, b, -0.6 - (b > 60 ? 0 : 0), a, a < 14 ? -9 : -0.6], { fill: C.scorch, alpha: 0.55 }); g.rect(Math.max(r[0], 14), -12.8, r[1] - Math.max(r[0], 14), 3.2, { fill: '#3d2c28', alpha: 0.35 }); }
        if (r[0] < -20) g.rect(r[0], -12.8, w, 2.0, { fill: '#8f5a44', alpha: 0.5 });
        g.shade(r[0], -1.9, w, 1.3, 0.2);                                                                    // shadow under the pad edge
        // expansion joints / pilasters every 10 m
        for (x = Math.ceil(r[0] / 10) * 10; x < r[1]; x += 10) g.line(x, -12.8, x, -0.6, { stroke: '#7d4632', lw: 'fine' });
        // fire-brick courses, close zoom only, visible part only
        if (g.px > 28) { var c = g.ctx, x0 = Math.max(r[0], g.visX0(r[0])), x1 = Math.min(r[1], g.visX1(r[1])), y0 = Math.max(-12.8, g.visY0(-12.8)), y1 = Math.min(-0.6, g.visY1(-0.6)), cs = 0.152, row;
          c.beginPath(); for (y = Math.floor(y0 / cs) * cs; y < y1; y += cs) { c.moveTo(x0, y); c.lineTo(x1, y); if (g.px > 55) { row = Math.round(y / cs); for (x = Math.floor(x0 / 0.46) * 0.46 + (row % 2) * 0.23; x < x1; x += 0.46) { c.moveTo(x, y); c.lineTo(x, y + cs); } } }
          g.paint({ stroke: '#8a4c36', lw: 'hair' }); }
        // hardstand slab edge above the wall (pale concrete coping) and the surface beyond
        g.rect(r[0], -0.6, w, 0.6, { fill: C.pad, stroke: INK, lw: 'fine' }); g.shade(r[0], -0.6, w, 0.2, 0.18);
        // the two 1.2 m sound-suppression mains along the wall (coming from the right as far as the deflector)
        if (r[1] > 8) { var px0 = Math.max(r[0], 8); K.pipe(g, [[px0, -3.2], [r[1], -3.2]], 1.2, { color: '#3f7f66', flanges: true, every: 6 }); K.pipe(g, [[px0, -4.7], [r[1], -4.7]], 1.2, { color: '#3f7f66', flanges: true, every: 6 }); }
        // floor beyond: damp concrete with a drain channel and puddles
        g.rect(r[0], -12.8, w, 0.25, { fill: '#9aa0a0' }); if (g.px > 8) { var rr = XS.rand(r[0] + 77), i; for (i = 0; i < 6; i++) g.ellipse(rr.range(r[0] + 2, r[1] - 2), -12.72, rr.range(0.8, 2.4), 0.07, { fill: '#6f8f9c' }); }
        // wildlife on the wall: green anoles, swallow droppings
        if (g.px > 45) { var q = XS.rand(r[0] + 5), k; for (k = 0; k < 5; k++) { var ax = q.range(r[0] + 2, r[1] - 2), ay = q.range(-11, -2); g.line(ax, ay, ax + 0.18, ay + 0.05, { stroke: '#4f9a3a', lw: 2 }); g.line(ax + 0.18, ay + 0.05, ax + 0.3, ay + 0.02, { stroke: '#4f9a3a', lw: 1 }); g.rect(q.range(r[0], r[1]), q.range(-6, -1.5), 0.04, 0.3, { fill: '#f1efe8', alpha: 0.7 }); } }
      });
    });
    /* hardstand surface beyond the trench (people and vehicles drive on it "behind" the pedestals) */
    S.back({ z: -49, name: 'hardstand', bbox: [-60, -0.9, 60, 0.4] }, function (g) {
      g.rect(-60, -0.7, 120, 0.75, { fill: C.padS }); g.rect(-60, -0.82, 120, 0.12, { fill: '#4a4038' }); g.line(-60, -0.7, 60, -0.7, { stroke: INK, lw: 'fine' }); g.line(-60, 0, 60, 0, { stroke: INK, lw: 'obj' });   // far lip of the open trench: vehicles park on the hardstand beyond it (r4)
      if (g.px > 12) { var x; for (x = -58; x < 60; x += 6.1) g.line(x, -0.6, x, 0, { stroke: C.padS, lw: 'fine' }); }
      // RSS rail (curved track seen edge-on) and firebrick area
      g.rect(-40, 0, 26, 0.12, { fill: '#6b7078', stroke: INK, lw: 'hair' });
    });
    /* =========================== TRENCH FLOOR SLAB + FLAME DEFLECTOR (cut) =========================== */
    S.front({ z: 2, name: 'cut:trench floor', bbox: [TR.x0, -13.9, TR.x1, -12.7] }, function (g) {
      K.wall(g, TR.x0, -13.8, TR.x1 - TR.x0, 1.0, 'concrete');
      if (g.px > 10) { g.rect(-40, -12.95, 3, 0.15, '#39424f'); g.rect(40, -12.95, 3, 0.15, '#39424f'); }          // drain gratings
    });
    S.back({ z: -30, name: 'deflector beyond + side deflector', bbox: [-22, -12.8, 15, 0] }, function (g) {
      var D = X.DEFL;
      g.poly([2, -12.8, 13, -12.8, 13, -9.5, 2, -7], { fill: '#c9b9a0', stroke: INK, lw: 'fine' });                  // movable side deflector at the far wall
      g.poly([D.l[0], D.l[1], D.apex[0], D.apex[1], D.r[0], D.r[1]], { fill: '#59606c' });                           // inside of the wedge: steel A-frames
      var i, n = 9; for (i = 1; i < n; i++) { var u = i / n, xl = lerp(D.l[0], D.apex[0], u), yl = lerp(D.l[1], D.apex[1], u), xr = lerp(D.r[0], D.apex[0], u), yr = lerp(D.r[1], D.apex[1], u);
        K.bar(g, [[xl + 0.5, yl - 0.2], [xl + 0.5, -12.8]], 0.3, '#7a828f'); K.bar(g, [[xr - 0.4, yr - 0.2], [xr - 0.4, -12.8]], 0.3, '#7a828f');
        if (i % 2) { K.bar(g, [[xl + 0.5, yl - 0.4], [lerp(D.l[0], D.apex[0], Math.min(1, u + 0.11)) + 0.5, -12.6]], 0.18, '#6d7582', { hi: false }); } }
      K.bar(g, [[-14, -8.6], [9.6, -8.6]], 0.35, '#7a828f'); K.bar(g, [[-7, -4.6], [6.0, -4.6]], 0.35, '#7a828f');
    });
    S.front({ z: 3, name: 'cut:deflector faces', bbox: [-22, -13, 15, 0.2] }, function (g) {
      var D = X.DEFL, t = 0.55;
      g.poly([D.l[0], D.l[1], D.apex[0], D.apex[1], D.apex[0] + 0.25, D.apex[1] - 0.75, D.l[0] + 1.4, D.l[1]], { cut: 'concrete' });
      g.poly([D.r[0], D.r[1], D.apex[0], D.apex[1], D.apex[0] - 0.25, D.apex[1] - 0.75, D.r[0] - 1.1, D.r[1]], { cut: 'concrete' });
      // pocked, streaked refractory; water nozzles on the crest and both faces
      var i, u, pts = []; for (i = 0; i < 4; i++) { u = [0.985, 0.82, 0.6, 0.4][i]; pts.push(lerp(D.l[0], D.apex[0], u), lerp(D.l[1], D.apex[1], u) + 0.12, lerp(D.r[0], D.apex[0], u), lerp(D.r[1], D.apex[1], u) + 0.12); }
      g.dots(pts, 0.14, { fill: '#39424f', stroke: INK, lw: 'hair' });
      if (g.px > 18) { var r = XS.rand(8); for (i = 0; i < 30; i++) { u = r(); g.circle(lerp(D.l[0], D.apex[0], u) + 0.35, lerp(D.l[1], D.apex[1], u) - 0.25, r.range(0.03, 0.09), '#6f6a60'); u = r(); g.circle(lerp(D.r[0], D.apex[0], u) - 0.3, lerp(D.r[1], D.apex[1], u) - 0.25, r.range(0.03, 0.09), '#5a4a40'); } }
    });

    /* nav floors that belong to the ground */
    S.floor('pad', 10.5, 60, 0, { label: 'the pad surface' });
    S.floor('padS', -60, -27.5, 0, { label: 'the south apron' });
    S.floor('trenchS', -66, -22, -12.8, { label: 'the flame trench' });

  },

  reset: function (S) { if (S.X && S.X.drawnVeh) { S.X.drawnVeh = 0; S.redrawStatic(); } }
});
