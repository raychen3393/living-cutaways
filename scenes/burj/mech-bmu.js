/* BURJ part — building maintenance units (window cleaning).
   - L109 track BMU (action 'wash', dossier A3): garage door, carriage out onto the W1 track tubes, jib luffs and
     telescopes, cradle with 3 cleaners descends L108 → L103 terrace with 5 wash stops, lands, hoists back empty.
   - L73 track BMU: always working in the background, cradle crawling down the x = 34 face (L72 → L67).
   - davit cradle on the L124–L142 face, hung from removable arms on the L142 terrace.
   Cleaned glass shows a bright stripe that fades over 300 s (S.state.washed[level] = scene time cleaned). */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, C = XS.costume, clamp = XS.clamp, lerp = XS.lerp, sm = XS.smooth;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  S.state.washed = {};
  var N = 109, TIP = G.tip(N), FL = Y[N] + 0.09;                    // garage floor
  var TR0 = FL + 0.9, TR1 = FL + 2.9;                                // W1 track tubes at this nose (inside the L109 storey so the carriage rolls straight out)
  var STOPS = [382.1, 378.9, 375.7, 372.5, 369.3].map(function (y) { return y - 0.3; }), LAND = 366.2, HANG = FL - 1.8;
  /* ---- A3 choreography as a pure function of action time s ---- */
  var W = { door: 0, carX: 0, luff: 0, ext: 0, cy: HANG, stop: -1, su: 0, beacon: false, phase: 'idle' };
  function legs() {                                                   // descent timetable: [t0, t1, y0, y1, stopIndex]
    var out = [], t = 26, y = HANG, i;
    for (i = 0; i < STOPS.length; i++) { var d = (y - STOPS[i]) / 1.0; out.push([t, t + d, y, STOPS[i], -1]); t += d; out.push([t, t + 7, STOPS[i], STOPS[i], i]); t += 7; y = STOPS[i]; }
    out.push([t, t + (y - LAND), y, LAND, -1]); return out;
  }
  var LEGS = legs(), LANDT = LEGS[LEGS.length - 1][1];                  // ≈ 81 s
  G.washState = function (s) {
    var w = W; w.stop = -1; w.su = 0; w.beacon = false;
    if (s < 0 || s > 120) { w.door = 0; w.carX = 0; w.luff = 0; w.ext = 0; w.cy = HANG; w.phase = 'idle'; return w; }
    w.door = s < 4 ? s / 4 : s < 110 ? 1 : clamp(1 - (s - 110) / 5, 0, 1);
    w.carX = s < 4 ? 0 : s < 14 ? sm((s - 4) / 10) : s < 100 ? 1 : s < 110 ? 1 - sm((s - 100) / 10) : 0;
    w.luff = s < 14 ? 0 : s < 26 ? sm((s - 14) / 12) : s < 92 ? 1 : s < 100 ? 1 - sm((s - 92) / 8) : 0;
    w.ext = w.luff; w.beacon = (s > 4 && s < 26) || (s > 92 && s < 110);
    w.phase = s < 26 ? 'deploy' : s < LANDT ? 'descend' : s < 92 ? 'landed' : 'return';
    if (s < 26) w.cy = HANG;
    else if (s < LANDT) { for (var i = 0; i < LEGS.length; i++) { var L = LEGS[i]; if (s >= L[0] && s < L[1]) { w.cy = lerp(L[2], L[3], (s - L[0]) / (L[1] - L[0])); w.stop = L[4]; w.su = s - L[0]; break; } } }
    else if (s < 92) w.cy = LAND;
    else w.cy = Math.min(HANG, LAND + (s - 92) * 2);
    return w;
  };
  var tmpW = function () { return G.washState(S.actionRunning('wash') ? S.actionTime('wash') : -1); };
  var CAR_IN = TIP - 6.2, CAR_OUT = TIP + 0.15;                        // carriage left edge, parked / on the track
  function carLeft(w) { return lerp(CAR_IN, CAR_OUT, w.carX); }
  function cradleX(w) { return w.phase === 'idle' || w.phase === 'deploy' && w.carX < 1 ? carLeft(w) + 0.1 : TIP + 0.4; }
  G.washCam = function (s) { var w = G.washState(s), y = w.phase === 'idle' || w.phase === 'deploy' ? FL + 2 : w.cy + 3; return { x: TIP - 7, y: y, w: 40 }; };
  G.cradlePos = function (t, S) { var w = tmpW(); return [cradleX(w) + 1.0, w.cy + 1.4]; };
  G.falconPos = function (t) { var f = G.falcon ? G.falcon(t) : [0.5, 750]; return [f[0], f[1]]; };

  /* record cleaned floors (state, so it rewinds) */
  S.onUpdate(function (t, dt, S) {
    if (!S.actionRunning('wash')) return; var w = tmpW();
    if (w.stop >= 0 && w.su > 5.5) { var n = G.levelAt(w.cy + 0.6); for (var k = n; k <= n + 1; k++) if (!S.state.washed[k] || t - S.state.washed[k] > 10) S.state.washed[k] = t; }
  });

  /* ---- drawing helpers ---- */
  function carriage(g, x, y, beacon, t) {                             // x = left edge, y = underside; rides the two tubes
    g.rect(x, y, 2.2, 2.4, st('#e9ecec')); g.rect(x + 0.1, y + 0.35, 2.0, 0.2, '#c9cfd3');
    if (g.px > 6) { [TR0, TR1].forEach(function (ty) { g.circle(x + 0.35, ty, 0.17, st('#3d424c', 'hair')); g.circle(x + 1.85, ty, 0.17, st('#3d424c', 'hair')); }); g.rect(x + 0.7, y + 0.8, 0.8, 0.9, st('#59616d', 'hair')); g.circle(x + 1.1, y + 1.25, 0.28, st('#c9cfd3', 'hair')); }   // rollers, hoist drum
    g.rect(x + 0.8, y + 2.4, 0.6, 0.25, st('#59616d', 'hair'));                                                                // slewing ring
    if (beacon || g.px > 9) g.circle(x + 0.25, y + 2.55, 0.12, { fill: beacon && (t % 1) < 0.5 ? '#ffb020' : '#a8761a', stroke: INK, lw: 'hair' });
  }
  function jib(g, rx, ry, hx, hy) {                                   // 3 telescoping sections from root to head
    var dx = hx - rx, dy = hy - ry, L = Math.sqrt(dx * dx + dy * dy) || 1;
    K.bar(g, [[rx, ry], [rx + dx * 0.45, ry + dy * 0.45]], 0.42, '#e9ecec'); K.bar(g, [[rx + dx * 0.4, ry + dy * 0.4], [rx + dx * 0.78, ry + dy * 0.78]], 0.32, '#dfe3e5'); K.bar(g, [[rx + dx * 0.74, ry + dy * 0.74], [hx, hy]], 0.24, '#d4d9db');
    g.circle(hx, hy, 0.2, st('#59616d', 'hair'));
    var mx = rx + dx * 0.25, my = ry + dy * 0.25; g.line(rx + 0.9, ry - 0.1, mx, my, { stroke: '#8d969c', lwWorld: 0.14, minLw: 0.6 });             // luffing ram
  }
  function cradle(g, x, y, t, wet) {                                  // x = left (glass side), y = floor. Drawn obliquely, 2.0 m
    g.rect(x, y - 0.15, 2.0, 0.15, st('#59616d', 'hair')); g.rect(x, y, 2.0, 0.35, st(P.cradle, 'hair'));
    g.rect(x, y + 1.0, 2.0, 0.08, st(P.cradle, 'hair')); g.rect(x, y, 0.07, 1.08, P.cradle); g.rect(x + 1.93, y, 0.07, 1.08, P.cradle); if (g.px > 8) g.rect(x + 0.95, y, 0.05, 1.08, P.cradle);
    if (g.px > 10) { g.circle(x - 0.05, y + 0.2, 0.1, st('#22252c', 'hair')); g.circle(x - 0.05, y + 0.95, 0.1, st('#22252c', 'hair')); g.rect(x + 1.4, y + 0.35, 0.45, 0.4, st('#2f6fb2', 'hair')); g.rect(x + 0.3, y + 0.35, 0.25, 0.3, st('#e8742a', 'hair')); }   // façade rollers, 200 L water tank, bucket
  }
  function ropes(g, hx, hy, cx, cy) { g.line(hx - 0.1, hy, cx + 0.5, cy + 1.08, { stroke: '#30363f', lw: 'hair' }); g.line(hx + 0.1, hy, cx + 1.5, cy + 1.08, { stroke: '#30363f', lw: 'hair' }); if (g.px > 10) { g.line(hx - 0.05, hy, cx + 0.7, cy + 1.08, { stroke: '#c8372d', lw: 'hair' }); g.line(hx + 0.05, hy, cx + 1.3, cy + 1.08, { stroke: '#c8372d', lw: 'hair' }); } }   // 2 hoist + 2 safety

  /* ---- L109 garage (static): shunt rail, door frame, spare drums; W1 track tubes ---- */
  S.back({ z: -27, name: 'bmu109 garage', bbox: [TIP - 9.2, Y[N], TIP + 0.2, Y[N] + 5], minPx: 3 }, function (g) {
    g.line(TIP - 7, TR0, TIP, TR0, { stroke: '#8d969c', lwWorld: 0.22, minLw: 0.6 }); g.line(TIP - 7, TR1, TIP, TR1, { stroke: '#8d969c', lwWorld: 0.22, minLw: 0.6 });
    if (g.px > 6) { g.text('BMU GARAGE L109', TIP - 4.5, Y[N] + 4.3, { size: 0.32, fill: '#59616d', font: 'mono' }); }
  });
  S.front({ z: 4, name: 'W1 track tubes', bbox: [TIP - 0.1, TR0 - 0.3, TIP + 3.2, TR1 + 0.3], minPx: 1.5 }, function (g) {
    [TR0, TR1].forEach(function (ty) { g.rect(TIP + 0.05, ty - 0.15, 3.0, 0.3, { fill: '#eef2f3', stroke: INK, lw: 'hair' }); g.rect(TIP + 0.05, ty - 0.15, 0.25, 0.3, '#8d969c'); });
  });
  /* ---- the L109 machine (dynamic) ---- */
  S.mid({ z: 46, name: 'bmu109', bbox: [TIP - 9.5, LAND - 0.5, TIP + 6, Y[N] + 22] }, function (g, t) {
    var w = tmpW(), cx = carLeft(w), cy0 = FL + 0.75, px = g.px;
    /* garage door: a flush façade panel that slides up into the slab zone */
    var dh = 3.7 * (1 - w.door); if (dh > 0.05) g.rect(TIP - 0.35, FL + 3.75 - dh, 0.3, dh, { fill: P.louvre, stroke: INK, lw: 'fine' });
    var rx = cx + 1.1, ry = cy0 + 2.65, sx = rx - 4.8, sy = ry + 0.7;                 // jib root; stowed head (foreshortened, pointing back into the garage)
    var dx = TIP + 1.4, dyy = ry + 17;                                               // deployed head: luffed to ~55°, slewed so it hangs over the drop line
    var hx = lerp(sx, dx, w.luff), hy = lerp(sy, dyy, w.luff);
    carriage(g, cx, cy0, w.beacon, t);
    if (px > 1.2) jib(g, rx, ry, hx, hy);
    var crx = cradleX(w), cry = w.phase === 'idle' ? FL : w.cy;
    if (w.phase === 'idle') { cradle(g, cx - 2.3, FL, t, false); return; }               // spare-cradle bay: cradle parked on the garage floor
    ropes(g, hx, hy, crx, cry); cradle(g, crx, cry, t, w.stop >= 0);
  });
  /* the cleaned stripe: bright glass that fades over 300 s */
  S.fx({ z: 3, name: 'clean stripe', bbox: [TIP - 0.3, 360, TIP + 0.1, 392], minPx: 2 }, function (g, t) {
    var w = tmpW(); if (w.stop >= 0) { var a = w.su < 2 ? w.su / 2 : w.su < 6 ? 1 - (w.su - 2) / 4 : 0; if (a > 0) g.rect(TIP - 0.3, w.cy + 0.2, 0.3, 3.0, { fill: '#ffffff', alpha: 0.8 * a }); }   // soapy sheen, then the squeegee wipes it away
    var wd = S.state.washed, n; for (n = 102; n <= 109; n++) { var c = wd[n]; if (!c) continue; var a = clamp(1 - (t - c) / 300, 0, 1); if (a > 0) g.rect(TIP - 0.22, Y[n] + 0.1, 0.22, Y[n + 1] - Y[n] - 0.4, { fill: '#f4fbff', alpha: 0.9 * a }); g.rect(TIP - 0.05, Y[n] + 0.1, 0.05, Y[n + 1] - Y[n] - 0.4, { fill: '#ffffff', alpha: a }); }
  });
  /* the crew of three: in the garage when idle, in the cradle during the wash, out on the terrace after landing */
  var CREW = [{ name: 'Joseph Mensah', role: 'Cradle lead', seed: 1 }, { name: 'Arjun Nair', role: 'Window cleaner', seed: 2 }, { name: 'Bilal Haidari', role: 'Window cleaner', seed: 3 }];
  CREW.forEach(function (c, i) {
    var cos = C.construction(950 + i, { top: ['#e3c62f', P.orange, '#2f6fb2'][i], bottom: ['#3d424c', '#22252c', '#59616d'][i], hat: 'hardhat', hatColor: ['#c8372d', '#f4f1e8', '#e3c62f'][i], pack: 'pack', packColor: ['#e8742a', '#e3c62f', '#c8372d'][i] });
    S.person({ name: c.name, role: c.role, costume: cos, minPx: 3, z: 48,
      at: function (t, S) { var w = tmpW(); if (w.phase === 'idle') return [TIP - 3.4 + i * 0.85, FL]; if (w.phase === 'landed' && S.actionTime('wash') > LANDT + 2) return [TIP + 1.0 + i * 1.1, LAND]; return [cradleX(w) + 0.3 + i * 0.7, w.cy + 0.35]; },
      facing: function (t, S) { var w = tmpW(); return w.phase === 'idle' ? 1 : w.phase === 'landed' ? (i === 0 ? -1 : 1) : -1; },
      pose: function (t, S) {
        var w = tmpW(), s = S.actionTime('wash');
        if (w.phase === 'idle') return { pose: i === 0 ? 'strap' : i === 1 ? 'inspect' : 'talk', prop: undefined, note: i === 0 ? 'Checking harnesses: work only starts if the wind lamp in the mess room is green.' : 'Waiting for the next drop.' };
        if (w.phase === 'landed' && s > LANDT + 2) return { pose: i === 0 ? 'wave' : 'drink', prop: i === 0 ? undefined : 'bottle', note: i === 0 ? 'Waving at the resident on level 103, who waves back with a mug.' : 'Water on the terrace, 366 m up.' };
        if (w.stop >= 0) { var u = w.su; if (i === 0) return { pose: u < 2 ? 'reach' : 'stand', prop: u < 2 ? 'mop' : undefined, note: 'Wetting three panels with a T-bar applicator.' }; if (i === 1) return { pose: u > 2 && u < 6 ? 'reach' : 'stand', prop: u > 2 && u < 6 ? 'tool' : undefined, note: 'Squeegee in an S-pattern: no streaks.' }; return { pose: u > 6 ? 'crouch+inspect' : 'stand', prop: undefined, note: 'Wiping the sill and clipping the next restraint.' }; }
        if (s > 59 && s < 63 && i === 2) return { pose: 'pointUp', prop: undefined, note: 'A falcon just went past.' };
        return [{ pose: 'phone', prop: undefined, note: 'On the radio to the machine operator in the garage: "Down one more."' }, { pose: 'stand', prop: 'tool', note: 'Riding the cradle with the squeegee ready, clipped to the rail by a lanyard.' }, { pose: 'reach', prop: 'mop', note: 'Pre-wetting the next panel with the wash pole on the way down.' }][i];
      } });
  });
  /* lanyards from harness to the rail */
  S.mid({ z: 49, name: 'lanyards', bbox: [TIP - 9.5, LAND, TIP + 4, Y[N] + 4], minPx: 16 }, function (g, t) { var w = tmpW(); if (w.phase === 'idle' || (w.phase === 'landed' && S.actionTime('wash') > LANDT + 2)) return; var x = cradleX(w), y = w.cy; for (var i = 0; i < 3; i++) g.quad(x + 0.35 + i * 0.7, y + 1.4, x + 0.55 + i * 0.7, y + 0.9, x + 0.5 + i * 0.7, y + 1.08, { stroke: '#e3c62f', lw: 'hair' }); });
  /* the resident on L103 who waves back */
  S.person({ role: 'Resident, level 103', note: function (t, S) { return S.actionRunning('wash') ? 'Watching the cleaners land on the terrace, mug in hand.' : 'Morning coffee by the window.'; }, costume: C.gulfWoman(958), at: [TIP - 1.9, Y[103] + 0.09], facing: 1, minPx: 3,
    pose: function (t, S) { var s = S.actionRunning('wash') ? S.actionTime('wash') : -1; return { pose: s > LANDT + 3 && s < 92 ? 'wave' : 'drink', prop: 'mug' }; } });
  /* panel counter */
  S.fx({ z: 58, name: 'wash counter', bbox: false }, function (g, t) {
    var s = S.actionRunning('wash') ? S.actionTime('wash') : -1; if (s < 108) return; var a = clamp((s - 108) / 2, 0, 1) * clamp((120 - s) / 2, 0, 1), v = g.view, u = 1 / g.px;
    var mx = (v.x0 + v.x1) / 2; g.rrect(mx - 200 * u, v.y0 + 24 * u, 400 * u, 56 * u, 8 * u, { fill: '#141a33', alpha: 0.86 * a, stroke: P.gold, lw: 1 });
    g.text('panels cleaned today: 2,140 of ~26,000', mx, v.y0 + 60 * u, { px: 14, fill: '#fff3c4', weight: 700, alpha: a, minPx: 0 }); g.text('a full clean takes 3–4 months, then it starts again', mx, v.y0 + 40 * u, { px: 12, fill: '#9fb0d0', alpha: a, minPx: 0 });
  });

  /* ======================= L73 track BMU: working in the background, always ======================= */
  (function () {
    var n = 73, tip = G.tip(n), fl = Y[n] + 0.09, t0 = fl + 0.9, t1 = fl + 2.9, top = Y[72] - 0.4, bot = 242.0, PER = 300;
    function cy(t) { var u = (t % PER) / PER; if (u < 0.85) { var d = (top - bot) * u / 0.85, step = 3.2, k = Math.floor(d / step), f = (d - k * step) / step; return top - k * step - step * sm(clamp((f - 0.6) / 0.4, 0, 1)); } return bot + (top - bot) * (u - 0.85) / 0.15; }
    S.front({ z: 4, name: 'W1 tubes 73', bbox: [tip, t0 - 0.3, tip + 3.2, t1 + 0.3], minPx: 1.5 }, function (g) { [t0, t1].forEach(function (ty) { g.rect(tip + 0.05, ty - 0.15, 3.0, 0.3, { fill: '#eef2f3', stroke: INK, lw: 'hair' }); }); });
    S.mid({ z: 46, name: 'bmu73', bbox: [tip - 1, bot - 1, tip + 5, fl + 20], minPx: 1.2 }, function (g, t) {
      var cx = tip + 0.15, c0 = fl + 0.75, rx = cx + 1.1, ry = c0 + 2.65, hx = tip + 1.4, hy = ry + 15, y = cy(t);
      carriage(g, cx, c0, false, t); jib(g, rx, ry, hx, hy); ropes(g, hx, hy, tip + 0.4, y); cradle(g, tip + 0.4, y, t, false);
    });
    [0, 1].forEach(function (i) { S.person({ role: i ? 'Window cleaner' : 'Cradle lead', note: 'Working down the level-72 to level-67 face, one panel height per stop.', costume: C.construction(960 + i, { top: P.orange, hat: 'hardhat', hatColor: '#f4f1e8', pack: 'pack', packColor: '#e3c62f' }), minPx: 3, z: 48,
      at: function (t) { return [tip + 0.75 + i * 0.8, cy(t) + 0.35]; }, facing: -1, pose: function (t) { var u = (t % PER) / PER, d = (top - bot) * u / 0.85, f = (d % 3.2) / 3.2; return { pose: u < 0.85 && f < 0.6 ? (i ? 'reach' : 'reach') : 'stand', prop: u < 0.85 && f < 0.6 ? (i ? 'tool' : 'mop') : undefined }; } }); });
  })();

  /* ======================= davit cradle on the L124–L142 face (arms on the L142 terrace) ======================= */
  (function () {
    var ty = Y[142] + 0.1, face = G.tip(141), top = ty - 1.6, bot = Y[126] + 0.2, PER = 420;
    function cy(t) { var u = (t % PER) / PER; if (u < 0.88) { var d = (top - bot) * u / 0.88, k = Math.floor(d / 4.2), f = (d - k * 4.2) / 4.2; return top - k * 4.2 - 4.2 * sm(clamp((f - 0.65) / 0.35, 0, 1)); } return bot + (top - bot) * (u - 0.88) / 0.12; }
    S.back({ z: -27, name: 'davit arms', bbox: [face - 2, ty, face + 2.5, ty + 3], minPx: 2 }, function (g) {
      g.rect(face - 1.6, ty, 0.3, 0.25, st('#59616d', 'hair')); K.bar(g, [[face - 1.45, ty + 0.25], [face - 1.45, ty + 2.4], [face + 1.0, ty + 2.4]], 0.16, '#dfe3e5'); g.circle(face + 1.0, ty + 2.4, 0.12, st('#59616d', 'hair'));
    });
    S.mid({ z: 46, name: 'davit cradle', bbox: [face, bot - 1, face + 2.6, ty + 3], minPx: 1.5 }, function (g, t) { var y = cy(t); ropes(g, face + 1.0, ty + 2.4, face + 0.35, y); cradle(g, face + 0.35, y, t, false); });
    [0, 1].forEach(function (i) { S.person({ role: 'Window cleaner (davit cradle)', note: 'Above level 109 there are no track machines: this cradle hangs from arms plugged into the terrace.', costume: C.construction(970 + i, { top: P.orange, hat: 'hardhat', hatColor: '#f4f1e8', pack: 'pack', packColor: '#e3c62f' }), minPx: 3, z: 48,
      at: function (t) { return [face + 0.75 + i * 0.8, cy(t) + 0.35]; }, facing: -1, pose: function (t) { var u = (t % PER) / PER, f = (((top - bot) * u / 0.88) % 4.2) / 4.2; return { pose: u < 0.88 && f < 0.65 ? 'reach' : 'stand', prop: u < 0.88 && f < 0.65 ? (i ? 'tool' : 'mop') : undefined }; } }); });
  })();

  /* ======================= S5 continued: the second drop, lower face L103 → L85, and Luna the cat (loop 420 s) =======================
     After the L109 machine's drop ends on the L103 terrace, the crew re-rigs the cradle on davit arms there and works the
     lower W1 face (x = tip of tier 85–102) down to the L85 terrace: 18 floors, one wash stop per floor. At L87 the cat
     paws at the squeegee and cleaner 2 draws a smiley in the foam before wiping it off. Then water, and an empty hoist back. */
  (function () {
    var ty = Y[103] + 0.1, face = G.tip(95), top = ty - 1.6, bot = Y[85] + 0.12, PER = 420, FH = Y[96] - Y[95], NSTOP = Math.round((top - bot) / FH);
    var S1 = 0.74, S2 = 0.84;                                   // fraction of the loop: descend until S1, landed until S2, hoist back
    function st5(t) {
      var u = ((t % PER) + PER) % PER / PER, out = st5.o;
      if (u < S1) { var d = (top - bot) * u / S1, k = Math.floor(d / FH), f = d / FH - k; out.y = top - k * FH - FH * sm(clamp((f - 0.7) / 0.3, 0, 1)); out.wash = f < 0.7; out.ph = 'down'; out.f = f; }
      else if (u < S2) { out.y = bot; out.wash = false; out.ph = 'land'; out.f = (u - S1) / (S2 - S1); }
      else { out.y = bot + (top - bot) * sm((u - S2) / (1 - S2)); out.wash = false; out.ph = 'up'; out.f = 0; }
      out.lv = G.levelAt(out.y + 1.2); return out;
    }
    st5.o = { y: 0, wash: false, ph: '', f: 0, lv: 0 };
    G.lowerCradle = st5;
    S.back({ z: -27, name: 'davit arms L103', bbox: [face - 2, ty, face + 2.5, ty + 3], minPx: 2 }, function (g) {
      g.rect(face - 1.6, ty, 0.3, 0.25, st('#59616d', 'hair')); K.bar(g, [[face - 1.45, ty + 0.25], [face - 1.45, ty + 2.4], [face + 1.0, ty + 2.4]], 0.16, '#dfe3e5'); g.circle(face + 1.0, ty + 2.4, 0.12, st('#59616d', 'hair'));
      if (g.px > 10) { g.rect(face - 2.4, ty, 0.7, 0.5, st('#e3c62f', 'hair')); g.text('RE-RIG', face - 2.05, ty + 0.65, { size: 0.12, fill: INK, font: 'mono' }); }
    });
    S.mid({ z: 46, name: 'lower cradle', bbox: [face - 0.8, bot - 1, face + 2.6, ty + 3], minPx: 1.5 }, function (g, t) { var c = st5(t); ropes(g, face + 1.0, ty + 2.4, face + 0.35, c.y); cradle(g, face + 0.35, c.y, t, c.wash); });
    /* the smiley in the foam on the L87 glass: drawn during the L87 stop, wiped half way through it */
    var y87 = Y[87];
    S.fx({ z: 5, name: 'foam smiley', bbox: [face - 1, y87, face + 0.5, y87 + 3.2], minPx: 10 }, function (g, t) {
      var c = st5(t); if (c.ph !== 'down' || c.lv !== 87 || c.f > 0.7) return; var a = c.f < 0.45 ? 1 : 1 - (c.f - 0.45) / 0.25, cx = face - 0.25, cy = y87 + 1.55;
      g.ellipse(cx, cy, 0.42, 0.5, { fill: '#ffffff', alpha: 0.55 * a }); g.circle(cx, cy, 0.28, { stroke: '#2f6fb2', lw: 'obj', alpha: a }); g.circle(cx - 0.1, cy + 0.08, 0.035, { fill: '#2f6fb2', alpha: a }); g.circle(cx + 0.1, cy + 0.08, 0.035, { fill: '#2f6fb2', alpha: a }); g.arc(cx, cy, 0.16, Math.PI * 1.15, Math.PI * 1.85, { stroke: '#2f6fb2', lw: 'obj', alpha: a });
    });
    G.lunaAt = function (t) { var c = st5(t), x = G.tip(87); return (c.ph === 'down' && (c.lv === 87 || c.lv === 88)) ? [x - 0.75, Y[87] + 0.09] : [x - 2.6, Y[87] + 0.09]; };
    var names = ['Joseph Mensah', 'Arjun Pillai', 'Hamid Rezaei'];
    [0, 1, 2].forEach(function (i) {
      S.person({ name: names[i], role: 'Window cleaner ' + (i + 1) + ' (lower face)', costume: C.construction(980 + i, { top: [P.orange, '#2f6fb2', '#e3c62f'][i], bottom: ['#3d424c', '#22252c', '#59616d'][i], hat: 'hardhat', hatColor: ['#f4f1e8', '#e3c62f', '#c8372d'][i], pack: 'pack', packColor: ['#e3c62f', '#e8742a', '#2f6fb2'][i] }), minPx: 3, z: 48,
        note: function (t) { var c = st5(t); if (c.ph === 'land') return 'Down on the level-85 terrace: water, shade, and a look back up at 18 clean floors.'; if (c.ph === 'up') return 'Riding the empty cradle back up to the level-103 arms.'; if (c.lv === 87 && i === 1) return 'Drawing a smiley in the foam for the cat on the other side of the glass.'; if (c.lv === 87) return 'There is a cat pawing at the squeegee from inside.'; return 'Wash, squeegee, drop one floor: level ' + c.lv + '.'; },
        at: function (t) { var c = st5(t); return c.ph === 'land' ? [face + 0.7 + i * 1.2, bot - 0.03] : [face + 0.65 + i * 0.68, c.y + 0.35]; }, facing: -1,
        pose: function (t) { var c = st5(t); if (c.ph === 'land') return { pose: i === 1 ? 'sit' : 'drink', prop: i === 1 ? undefined : 'bottle' }; if (c.wash) return [{ pose: 'reach', prop: 'mop' }, { pose: 'reach', prop: 'tool' }, { pose: 'crouch+inspect' }][i]; return [{ pose: 'phone' }, { pose: 'stand', prop: 'tool' }, { pose: 'inspect' }][i]; } });
    });
  })();
});
