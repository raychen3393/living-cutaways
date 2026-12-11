/* TYPHOON part — command module (Z4 GKP, Z5 navigation + sonar, Z6 lower deck), Z7 sail with periscopes and masts (M7),
   Z8 escape chamber; their people (12 + 7 + 1) and the surfaced bridge party (S13). Dossier §3 Z4–Z8, §4 M7. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, clamp = XS.clamp, sin = Math.sin, cos = Math.cos, TAU = XS.TAU, cs = T.cos, CU = T.CU, CL = T.CL;
  var CON = '#3c5a50', CRM = '#e6dcb6';

  /* ============================ Z4–Z6 fittings (static) ============================ */
  S.back({ z: -30, name: 'GKP fittings', bbox: [76.4, 13.8, 93.6, 16.3] }, function (g) {
    var i;
    /* cable looms down the curved shell, blank frame */
    if (g.px > 12) { for (i = 0; i < 4; i++) g.quad(76.4 + i * 0.05, 16.1, 76.2 + i * 0.07, 15, 76.7 + i * 0.06, 13.95, { stroke: '#59616e', lw: 'fine' }); g.rect(76.75, 15.3, 0.4, 0.5, F('#2c3038', 'fine')); g.rect(76.8, 15.35, 0.3, 0.4, '#4a4f5a'); }
    /* helm and planes station */
    K.panel(g, 77.2, 14.9, 1.5, 1.0, { color: CON, meters: 3, seed: 4 }); g.rect(77.2, 13.9, 1.5, 0.95, F(CON, 'fine')); g.rect(77.25, 14.6, 1.4, 0.25, F(CRM, 'hair'));
    K.chair(g, 77.75, CU, { type: 'office', facing: -1, color: '#3a3f4a' }); K.chair(g, 78.45, CU, { type: 'office', facing: -1, color: '#3a3f4a' });
    /* ballast and trim panel: mimic of the tanks (lamps are live, below) */
    g.rect(79.0, 14.5, 1.7, 1.45, F(CON, 'fine')); g.rect(79.08, 14.95, 1.54, 0.9, F(CRM, 'hair')); g.rect(79.0, 13.9, 1.7, 0.6, F(CON, 'fine')); K.chair(g, 79.85, CU, { type: 'office', facing: -1, color: '#3a3f4a' });
    if (g.px > 24) { g.path(function (c) { c.moveTo(79.15, 15.38); c.quadraticCurveTo(79.2, 15.55, 79.5, 15.56); c.lineTo(80.25, 15.56); c.lineTo(80.55, 15.4); c.lineTo(80.25, 15.24); c.lineTo(79.4, 15.24); c.quadraticCurveTo(79.2, 15.25, 79.15, 15.38); c.closePath(); }, { stroke: INK, lw: 'hair' }); g.rect(79.72, 15.56, 0.2, 0.1, { stroke: INK, lw: 'hair' }); T.stencil(g, 'ЦГБ', 79.85, 15.05, 0.09, INK); }
    /* hatch to the lower deck, commander's chair, sail access trunk foot */
    K.ladder(g, 81.1, CL, CU + 0.95, { w: 0.42, color: 'steel' }); g.rect(81.75, CU, 0.5, 0.12, F('#3a3f4a', 'hair')); g.rect(81.96, CU, 0.08, 0.5, '#3a3f4a'); K.chair(g, 82.0, CU + 0.12, { type: 'arm', facing: -1, color: '#6a2f2a' });
    K.ladder(g, 82.6, CU, 16.95, { w: 0.4, color: 'steel' }); g.rect(82.2, 16.1, 0.8, 0.12, F(C.titan, 'fine'));
    /* periscope dais, hoist rams, chart table, clocks */
    g.rect(83, CU, 3.2, 0.2, F('#59616e', 'fine')); g.rect(83.85, CU + 0.2, 0.1, 2.1, F('#c9c6b4', 'hair')); g.rect(85.95, CU + 0.2, 0.1, 2.1, F('#c9c6b4', 'hair'));
    g.rect(84.1, CU + 0.95, 1.0, 0.06, F('#b9a57e', 'fine')); g.line(84.2, CU + 0.95, 84.5, CU + 0.2, { stroke: INK, lw: 'fine' }); g.line(85.0, CU + 0.95, 84.7, CU + 0.2, { stroke: INK, lw: 'fine' });
    K.clock(g, 84.3, 15.9, 0.14); K.clock(g, 84.7, 15.9, 0.14, { rate: 30 }); g.circle(85.1, 15.9, 0.07, F(C.fire, 'hair'));
    if (g.px > 40) { g.rect(84.55, CU + 1.01, 0.06, 0.1, F('#b98a2e', 'hair')); g.rect(84.2, CU + 1.01, 0.25, 0.02, '#f4f1e8'); T.stencil(g, 'ГЛУБИНА', 77.45, 15.98, 0.07, CRM); T.stencil(g, 'КУРС', 78.3, 15.98, 0.07, CRM); T.stencil(g, 'ДИФФЕРЕНТ', 79.85, 15.9, 0.06, INK); }
    /* combat-information consoles */
    K.console(g, 86.3, CU, 1.3, 1.1, { color: CON }); K.screen(g, 86.4, 15.1, 0.42, 0.42, { kind: 'radar', seed: 3 }); K.screen(g, 87.0, 15.1, 0.42, 0.42, { kind: 'radar', seed: 8 }); K.chair(g, 86.75, CU, { type: 'office', facing: -1, color: '#3a3f4a' }); K.chair(g, 87.2, CU, { type: 'stool', facing: -1 });
    /* navigator's room */
    K.table(g, 88.0, CU, 1.8, { h: 0.95, items: 'maps', color: 'oak' }); K.rack(g, 89.9, CU, 0.6, 1.9, { color: 'grey' }); K.shelf(g, 87.7, 15.4, 0.9, 0.6, { goods: 'files', rows: 1 }); g.rect(89.0, 15.45, 0.5, 0.35, F('#6a4a2c', 'hair'));
    if (g.px > 20) { g.line(88.2, CU + 1.25, 89.5, CU + 1.25, { stroke: '#8c96a0', lw: 'fine' }); g.circle(88.6, 15.75, 0.13, F(C.brass, 'hair')); }
    /* sonar room: three operator consoles */
    [90.8, 91.7, 92.6].forEach(function (x, k) { K.console(g, x, CU, 0.75, 1.05, { color: '#2f3a52', seed: k + 2 }); K.chair(g, x + 0.55, CU, { type: 'stool', facing: -1 }); });
    if (g.px > 18) { g.rect(92.9, 15.35, 0.4, 0.5, F('#2c3038', 'hair')); g.circle(93.0, 15.7, 0.08, { stroke: '#c9c6b4', lw: 'fine' }); g.circle(93.2, 15.7, 0.08, { stroke: '#c9c6b4', lw: 'fine' }); g.rect(90.75, 15.45, 0.5, 0.35, F('#2a3a34', 'hair')); }
    T.kit(g, 92.3, CL);
  });
  S.back({ z: -30, name: 'command lower deck', bbox: [76.4, 11.4, 93.6, 13.8] }, function (g) {
    var i;
    /* computer room */
    for (i = 0; i < 5; i++) K.rack(g, 77.0 + i * 0.86, CL + 0.08, 0.76, 1.85, { color: '#8c96a0', seed: i + 5, rate: 2 }); g.rect(76.8, CL, 4.6, 0.08, F('#8a94a0', 'hair'));
    if (g.px > 16) for (i = 0; i < 2; i++) { g.circle(77.25 + i * 1.72, 13.0, 0.14, F('#3a3f4a', 'hair')); g.circle(77.5 + i * 1.72, 13.0, 0.14, F('#3a3f4a', 'hair')); }
    /* commander's cabin: berth, desk, safe, basin, shelf, model ship */
    K.room(g, 81.55, CL, 3.9, 2.13, { wall: C.wood, floor: '#7a2f2a', panel: 0.5 }); K.bed(g, 81.7, CL, 1.9, { blanket: '#7a3a5a', color: 'mahogany' }); K.table(g, 84.15, CL, 0.9, { h: 0.76, items: 'papers', color: 'mahogany' }); K.chair(g, 84.0, CL, { type: 'wood', facing: 1, color: 'mahogany' });
    g.rect(85.05, CL, 0.35, 0.6, F('#59616e', 'fine')); K.shelf(g, 81.8, 12.75, 1.2, 0.36, { goods: 'books', rows: 1 }); if (g.px > 18) { g.circle(84.9, 12.25, 0.08, F('#3f9a5a', 'hair')); g.line(84.9, 12.16, 84.9, CL + 0.8, { stroke: INK, lw: 'hair' }); g.poly([83.3, 12.78, 83.9, 12.78, 83.8, 12.7, 83.4, 12.7], F('#6a4a2c', 'hair')); g.line(83.6, 12.78, 83.6, 13.1, { stroke: INK, lw: 'hair' }); g.poly([83.6, 13.08, 83.82, 12.84, 83.6, 12.84], F('#f4f1e8', 'hair')); }
    /* radio room: transmitter racks, teleprinter, safe */
    K.rack(g, 85.7, CL, 0.7, 1.9, { color: '#59616e', seed: 21 }); K.rack(g, 88.6, CL, 0.7, 1.9, { color: '#59616e', seed: 22 }); K.table(g, 86.6, CL, 1.4, { h: 0.76, color: 'steel' }); g.rect(86.7, CL + 0.78, 0.6, 0.3, F('#7d8a86', 'fine')); g.rect(86.8, CL + 1.08, 0.4, 0.22, F('#f4f1e8', 'hair')); K.chair(g, 86.5, CL, { type: 'stool', facing: 1 }); g.rect(87.5, CL + 0.78, 0.4, 0.4, F('#3a3f4a', 'fine'));
    /* junction space */
    K.locker(g, 90.2, CL, 1.2, 1.8, { color: C.green }); g.rect(91.9, CL, 1.2, 0.9, F('#8c96a0', 'fine'));
  });
  /* periscope wells boxed through the lower deck (FRONT, so they hide the barrels passing through) */
  S.front({ z: 13, name: 'periscope wells', bbox: [83, 11.4, 86, 13.9] }, function (g) { [83.5, 85.5].forEach(function (x) { g.rect(x - 0.2, CL, 0.4, 2.38, F('#8a6a44', 'fine')); }); });

  /* ============================ Z7 — sail (static) ============================ */
  S.back({ z: -30, name: 'sail interior', bbox: [76, 17, 102, 26.2] }, function (g) {
    var i;
    /* access trunk T-F, conning cabin, bridge cockpit */
    g.rect(82.2, 16.9, 0.8, 6.9, '#cfd3c4'); g.shade(82.75, 16.9, 0.25, 6.9, 0.15); K.ladder(g, 82.6, 16.9, 23.8, { w: 0.4, color: 'steel' });
    /* r3: trunk T-F fittings: lower and upper hatch rims, a caged lamp, a hatch-seal gauge, cable clips */
    g.rect(82.2, 17.05, 0.8, 0.09, F('#5a6a74', 'hair')); g.rect(82.2, 23.62, 0.8, 0.09, F('#5a6a74', 'hair')); g.circle(82.3, 20.4, 0.08, { fill: '#fff6c8', stroke: INK, lw: 'hair' });
    if (g.px > 22) { g.rect(82.22, 20.25, 0.16, 0.3, { stroke: INK, lw: 'hair' }); K.gauge(g, 82.85, 22.9, 0.08, 0.55); for (var q = 0; q < 6; q++) g.rect(82.93, 17.6 + q * 1.0, 0.07, 0.07, '#20242e'); T.stencil(g, 'Т-Ф', 82.6, 18.6, 0.1, '#2a2d33'); }
    g.rect(77.35, 21.5, 2.85, 2.2, '#9fb0b0'); g.rect(77.3, 21.42, 2.9, 0.08, F('#5a6a74', 'fine')); g.rect(77.6, 23.7, 2.6, 0.08, F('#5a6a74', 'fine'));
    for (i = 0; i < 5; i++) g.rect(77.55 + i * 0.5, 22.45 + i * 0.03, 0.34, 0.34, F('#bfe0e8', 'hair'));
    /* r3: no ship's wheel — a small helm/steering column with rudder-angle repeater, a gyro-compass repeater, voice pipes, hand-rail */
    g.rect(78.55, 21.5, 0.22, 0.95, F('#5a6a74', 'hair')); g.rrect(78.35, 22.42, 0.62, 0.3, 0.06, F('#3a424e', 'fine')); g.circle(78.66, 22.57, 0.1, F('#e9eef0', 'hair'));
    g.rect(79.3, 21.5, 0.3, 0.75, F('#5a6a74', 'hair')); g.circle(79.45, 22.42, 0.17, F('#d9c48a', 'fine')); g.circle(79.45, 22.42, 0.11, { fill: '#f4f1e6' });
    if (g.px > 20) { g.line(79.45, 22.42, 79.52, 22.5, { stroke: C.fire, lw: 'fine' }); g.line(78.66, 22.57, 78.6, 22.65, { stroke: INK, lw: 'hair' }); }
    K.pipe(g, [[77.6, 21.5], [77.6, 23.2], [77.85, 23.45]], 0.07, { color: C.brass }); K.pipe(g, [[77.85, 21.5], [77.85, 22.9]], 0.07, { color: C.brass }); g.circle(77.85, 22.98, 0.09, F(C.brass, 'hair'));
    g.line(77.45, 22.5, 80.15, 22.5, { stroke: '#c9c6b4', lw: 'fine' });
    g.rect(80.4, 23.8, 3.0, 2.2, '#4f6672'); g.rect(80.4, 23.72, 3.0, 0.08, F('#5a6a74', 'fine')); g.rect(81.0, 23.8, 0.25, 0.9, F(C.brass, 'hair')); g.rect(80.6, 22.6, 0.8, 0.5, F('#5a6a74', 'hair'));
    if (g.px > 14) { g.rect(82.95, 24.7, 0.2, 0.25, F('#8c96a0', 'hair')); g.circle(81.9, 25.2, 0.12, F('#d9dcd6', 'hair')); K.railing(g, 80.5, 23.8, 83.3, 23.8, { h: 1.0, posts: 0.9, color: 'steel' }); }
    /* guide tubes and hoist rams for every mast */
    T.MASTS.forEach(function (m) { g.rect(m.x - m.d / 2 - 0.08, 18.2, m.d + 0.16, m.y0 - 18.5, F('#5d7480', 'hair')); if (g.px > 10) g.rect(m.x + m.d / 2 + 0.14, 18.2, 0.08, 3.2, F('#c9c6b4', 'hair')); });
    /* ice sounder, upward TV camera */
    g.rect(78.8, 25.3, 0.4, 0.12, F(C.brass, 'hair')); g.rect(88.3, 25.7, 0.4, 0.3, F('#3a424e', 'hair'));
    if (g.px > 14) { for (i = 0; i < 12; i++) g.rect(79.4, 18.4 + i * 0.42, 0.25, 0.05, { fill: '#9fb0b0' }); for (i = 0; i < 9; i++) g.rect(78 + i * 2.6, 18.02, 0.6, 0.1, { fill: '#0e131c' }); }
  });
  S.front({ z: 22, name: 'sail openings', bbox: [80, 16.5, 100, 26.3] }, function (g) {
    g.rect(80.55, 25.86, 2.75, 0.3, '#4f6672');                                     // the open cockpit well in the sail top
    g.rect(82.12, 16.95, 0.08, 6.85, F(C.titan, 'fine')); g.rect(83.0, 16.95, 0.08, 6.85, F(C.titan, 'fine'));    // trunk T-F walls
    g.rect(40 - 0.2, 17.0, 0.4, 0.1, F(C.brass, 'hair')); g.rect(129.8, 16.0, 0.4, 0.1, F(C.brass, 'hair'));
  });

  /* ============================ M7 — periscopes and masts (dynamic) ============================ */
  function head(g, m, top, st, e) {
    var d = m.d, x = m.x;
    if (m.k === 'search') { var a = S.t * TAU / 12, w = 0.2 + 0.2 * Math.abs(cos(a)); g.rect(x - w / 2 + 0.06 * sin(a), top - 0.45, w, 0.45, F('#3a424e', 'fine')); g.rect(x - 0.05 + 0.1 * sin(a), top - 0.32, 0.12, 0.15, { fill: '#bfe0e8' }); }
    else if (m.k === 'attack') g.rect(x - 0.08, top - 0.3, 0.16, 0.3, F('#3a424e', 'fine'));
    else if (m.k === 'astro') g.path(function (c) { c.moveTo(x - 0.45, top - 0.5); c.quadraticCurveTo(x, top + 0.35, x + 0.45, top - 0.5); c.closePath(); }, F('#d9dcd6', 'fine'));
    else if (m.k === 'radar') { var w2 = 0.12 + 0.7 * Math.abs(cos(st.radar)); g.path(function (c) { c.moveTo(x - w2, top - 0.1); c.quadraticCurveTo(x, top + 0.12, x + w2, top - 0.1); c.lineTo(x + w2, top - 0.42); c.quadraticCurveTo(x, top - 0.22, x - w2, top - 0.42); c.closePath(); }, F('#8c96a0', 'fine')); g.circle(x, top + 0.2, 0.07, { fill: '#fff6c8' }); }
    else if (m.k === 'df') g.ellipse(x, top - 0.35, 0.35, 0.35, { stroke: '#3a424e', lw: 'obj' });
    else if (m.k === 'esm') g.rrect(x - 0.4, top - 0.6, 0.8, 0.6, 0.12, F('#59616e', 'fine'));
    else if (m.k === 'comms') { g.line(x, top, x, top + 0.15 + 1.45 * (e || 0), { stroke: '#3a424e', lw: 'fine' }); g.rect(x - 0.2, top - 0.3, 0.4, 0.3, F('#59616e', 'hair')); }
    else if (m.k === 'sat') g.ellipse(x, top - 0.45, 0.5, 0.45, F('#e9eef0', 'fine'));
    else if (m.k === 'snork') { g.rrect(x - 0.4, top - 0.7, 0.8, 0.7, 0.15, F('#59616e', 'fine')); g.circle(x, top - 0.35 + 0.08 * sin(S.t * 2.3), 0.16, F('#e07a2a', 'hair')); if (g.px > 20) for (var i = 0; i < 4; i++) g.line(x - 0.3 + i * 0.2, top - 0.65, x - 0.3 + i * 0.2, top - 0.05, { stroke: INK, lw: 'hair' }); }
  }
  S.mid({ z: 30, name: 'masts', bbox: [82, 8, 100, 34.5] }, function (g) {
    var st = S.state;
    g.push(); g.clipRect(80, 11.46, 22, 24);
    T.MASTS.forEach(function (m, i) {
      var e = XS.ease(st.mast[i], 'inOut'), top = m.y0 + (m.y1 - m.y0) * e;
      if (i < 2) { var L = i ? 17.0 : 16.6, bot = top - L; g.rect(m.x - m.d / 2, bot, m.d, L, F('#aab4b8', 'fine')); g.light(m.x - m.d / 2 + 0.03, bot, 0.05, L, 0.3);
        g.rect(m.x - 0.22, bot - 0.1, 0.44, 0.42, F('#3a424e', 'fine')); g.rect(m.x - 0.34, bot + 0.02, 0.12, 0.08, F('#c9c6b4', 'hair')); g.rect(m.x + 0.22, bot + 0.02, 0.4 * e, 0.05, { fill: INK }); g.rect(m.x - 0.22 - 0.4 * e, bot + 0.02, 0.4 * e, 0.05, { fill: INK }); }
      else { var base = 18.6 + (top - m.y0) * 0.55; g.rect(m.x - m.d / 2, base, m.d, top - base, F('#aab4b8', 'fine')); g.light(m.x - m.d / 2 + 0.02, base, 0.04, top - base, 0.3); if (e > 0.01) g.rect(m.x - m.d * 0.32, top - (top - m.y0) * 0.45, m.d * 0.64, (top - m.y0) * 0.45, F('#c3ccd0', 'hair')); }
      head(g, m, top, st, e); if (e < 0.01 && i >= 2) g.rect(m.x - m.d / 2 - 0.1, (m.y0 > 25 ? 25.92 : 24.52), m.d + 0.2, 0.06, F('#2a2e36', 'hair'));
    });
    g.pop();
    /* ensign and windscreen, surfaced only */
    if (st.bridge > 0.9) { K.flag(g, 90.2, 28.0, 1.0, 0.67, { colors: ['#ffffff', '#ffffff', '#ffffff', '#3f6fd0'], pole: 2.0 }); g.circle(90.45, 27.75, 0.09, { fill: C.fire }); g.rect(80.42, 26.0, 0.05, 0.9, F('#bfe0e8', 'hair')); g.line(80.44, 26.9, 80.9, 26.6, { stroke: INK, lw: 'hair' }); }
    if (T.surfaced(S)) { g.circle(84, 24.2, 0.08, { fill: '#5fe07a' }); }
  });
  /* live instruments in the GKP: depth gauge, bubble inclinometer, ballast mimic lamps */
  S.mid({ z: 40, name: 'GKP instruments', bbox: [77, 14.4, 81, 16.2], minPx: 9 }, function (g) {
    var st = S.state, i;
    K.gauge(g, 77.45, 15.6, 0.2, clamp(-st.Yk / 600 * 2.2, 0, 1), { face: '#f6f1e2' }); K.gauge(g, 77.95, 15.6, 0.13, 0.5 + st.sternTilt / 60); K.gauge(g, 78.35, 15.6, 0.13, 0.5 + st.rud / 70);
    g.arc(77.95, 15.42, 0.3, Math.PI * 1.3, Math.PI * 1.7, { stroke: '#f6f1e2', lw: 2.5 }); g.circle(77.95 - st.th * 0.02, 15.125 + Math.abs(st.th) * 0.002, 0.03, { fill: '#3f9a5a' });
    if (g.px > 20) for (i = 0; i < 9; i++) { var grp = i < 2 ? 0 : i < 6 ? 1 : 2, open = st.vent || st.blow; g.circle(79.25 + i * 0.15, 15.72, 0.03, { fill: open ? '#ff5a3c' : '#5fe07a' }); g.rect(79.22 + i * 0.15, 15.3, 0.06, 0.2 * st.bal[grp] + 0.01, { fill: C.balW }); }
    if (g.px > 20) for (i = 0; i < 6; i++) K.gauge(g, 79.2 + i * 0.26, 14.72, 0.09, st.flask * 0.85);
  });

  /* ============================ Z8 — escape chamber ============================ */
  S.back({ z: -30, name: 'escape chamber', bbox: [95.7, 11.9, 100.3, 18.1] }, function (g) {
    var e = T.EC, i; g.push(); g.clip(function (c) { T.capsuleV(c, e.x0, e.x1, e.y0, e.y1, 0.06); });
    [12.7, 15.1].forEach(function (y) { g.rect(e.x0, y - 0.06, 4.4, 0.06, F(C.grating, 'hair')); g.rect(96.0, y + 0.42, 1.3, 0.1, F('#7a4a3a', 'hair')); g.rect(98.7, y + 0.42, 1.3, 0.1, F('#7a4a3a', 'hair')); if (g.px > 16) for (i = 0; i < 3; i++) { g.line(96.15 + i * 0.4, y + 0.52, 96.15 + i * 0.4, y + 1.2, { stroke: '#3a3f4a', lw: 'hair' }); g.line(98.85 + i * 0.4, y + 0.52, 98.85 + i * 0.4, y + 1.2, { stroke: '#3a3f4a', lw: 'hair' }); } });
    K.ladder(g, 98, 12.0, 17.3, { w: 0.4, color: 'steel' }); g.rect(96.0, 16.5, 0.6, 0.4, F('#8c96a0', 'hair')); g.rect(99.4, 16.5, 0.5, 0.35, F('#e07a2a', 'hair')); g.circle(99.2, 13.9, 0.14, { stroke: C.fire, lw: 'obj' }); K.gauge(g, 96.5, 14.1, 0.12, 0.2);
    g.pop(); g.rect(97.55, 17.5, 0.9, 0.1, F(C.titan, 'fine')); g.rect(95.7, 17.92, 4.6, 0.1, F('#3a424e', 'hair'));
  });
  S.walker({ name: 'Michman Belov', role: 'Escape-chamber inspection', note: 'Weekly check of rations, beacon and seals in the starboard rescue chamber.', costume: cs.mich(31), route: [[99.0, 12.7], [98.0, 12.7], [98.0, 15.1], [99.1, 15.1]], mode: 'pingpong', speed: 0.6, prop: 'clipboard', stops: [{ i: 0, dur: 9, pose: 'write', note: 'Ticking off the ration lockers' }, { i: 3, dur: 10, pose: 'inspect', prop: 'torch', note: 'Testing the battery lamp and the release wheel seal' }] });

  /* ============================ people of the command module ============================ */
  var up = function (S) { return S.state.bridge > 0.04; };
  S.person({ name: 'Kapitan 1 ranga A. Volkov', role: 'Commander', costume: cs.off(41, { hat: 'peaked', hatColor: '#12161f', moustache: true }), hidden: function (t, S) { return up(S); },
    at: function (t, S) { var st = S.state; return [st.mast[1] > 0.5 || st.man === 'surface' ? 85.05 : 84.95 + 0.1 * sin(t * 0.05), CU + 0.2]; }, facing: 1,
    pose: function (t, S) { var st = S.state; return st.mast[1] > 0.9 ? { pose: 'inspect', note: 'At the search periscope, walking it round the horizon' } : st.man === 'surface' ? { pose: 'point', note: 'Watching the ice on the television monitor' } : st.quiet > 0.5 ? { pose: 'listen', note: 'Silent running: listening' } : { pose: XS.loop(t, 40) < 0.2 ? 'drink' : 'stand', note: 'Commanding officer. On patrol he rarely leaves the command post.' }; } });
  S.person({ name: 'Kapitan 3 ranga Dyomin', role: 'Watch officer', costume: cs.off(42), at: [82.75, CU], facing: -1, hidden: function (t, S) { return up(S); },
    pose: function (t, S) { var st = S.state; return st.man === 'dive' && st.mt < 58 ? { pose: 'pointUp', note: 'Dive, dive: arm raised until the boat is level again' } : st.quiet > 0.3 && st.quiet < 1 ? { pose: 'phone', note: 'Passing the word: silence in the boat' } : { pose: XS.loop(t, 23) < 0.3 ? 'point' : 'stand', note: 'Officer of the watch' }; } });
/* (moved to stories2.js) */
  S.person({ name: 'Kapitan 2 ranga Gusev', role: 'Engineer officer', costume: cs.off(45), at: [79.85, CU], facing: -1, pose: function (t, S) { var st = S.state; return { pose: st.blow || st.vent ? 'sit+lever' : 'sit+type', note: st.blow ? 'Blowing main ballast' : st.vent ? 'Opening the vents' : 'At the ballast and trim panel' }; } });
  S.person({ role: 'Trim michman', costume: cs.mich(46), at: [80.45, CU], facing: -1, pose: function (t) { return XS.loop(t, 17) < 0.4 ? 'reach' : 'inspect'; }, note: 'Reading the high-pressure air gauges' });
  S.back({ z: -29, name: 'GKP stool', bbox: [82.9, CU, 83.7, CU + 0.8] }, function (g) { K.chair(g, 83.3, CU + 0.2, { type: 'stool', color: '#3a3f4a' }); });
  S.person({ role: 'Political officer', costume: cs.off(48), at: [83.3, CU + 0.2], facing: 1, pose: 'sit+read', note: 'The deputy commander for political affairs, on a stool reading the watch log.' });
  S.person({ role: "Navigator's assistant", costume: cs.mich(49), at: [84.25, CU + 0.2], facing: 1, pose: 'write', note: 'Keeping the dead-reckoning plot on the folding chart table' });
  S.person({ role: 'Periscope michman', costume: cs.mich(50), at: [86.3, CU + 0.2], facing: -1, pose: function (t, S) { var m = S.state.mast[1]; return m > 0.1 && m < 0.95 ? { pose: 'lever', note: 'Works the periscope hoist' } : { pose: 'inspect', note: 'Wiping the periscope well and checking the hoist gland for oil' }; } });
  [[86.75, 51], [87.2, 52]].forEach(function (p) { S.person({ role: 'Combat-information operator', costume: cs.off(p[1]), at: [p[0], CU], facing: -1, pose: 'sit+type', note: 'Plotting contacts on a round green screen' }); });
  S.person({ name: 'Kapitan-leitenant Sizov', role: 'Navigator', costume: cs.off(53), at: [89.1, CU], facing: -1, pose: 'write', note: 'Under the ice there are no stars: position comes from gyroscopes and accelerometers.' });
  [[91.35, 54, 'sit+listen'], [92.25, 55, 'sit+type'], [93.1, 56, 'sit+listen']].forEach(function (p, k) { S.person({ role: 'Sonar operator', costume: cs.mich(p[1], { hat: 'headset' }), at: [p[0], CU], facing: -1, pose: p[2], note: k === 0 ? 'Eyes shut, concentrating: belugas to port, ice cracking ahead.' : 'Watching the bearing trace' }); });
  S.person({ role: 'Radio operator', costume: cs.mich(57, { hat: 'headset' }), at: [86.5, CL], facing: 1, pose: 'sit+type', note: function (t, S) { return S.state.buoy > 0.8 ? 'The buoy is up: the teleprinter is chattering' : 'Waiting for the next radio schedule'; } });
  S.person({ role: 'Radio operator', costume: cs.sail(58), at: [88.2, CL], facing: 1, pose: 'inspect', note: 'Tuning a receiver' });
  S.person({ role: 'Computer technician', costume: cs.off(59), at: [78.3, CL + 0.08], facing: -1, pose: 'crouch+inspect', prop: 'tool', note: 'Cabinet door open, test meter in hand' });

  /* r3: the sonar-room 'transmit' lamp blinks while an active ping is in the water */
  S.mid({ z: 40, name: 'sonar transmit lamp', bbox: [91.6, 15.7, 92.4, 16.3] }, function (g, t) { var pt = t - (S.state.pingT == null ? -99 : S.state.pingT), on = pt >= 0 && pt < 9 && XS.loop(t, 0.6) < 0.5; g.rect(91.8, 15.85, 0.4, 0.3, F('#3a424e', 'hair')); g.circle(92.0, 16.0, 0.1, { fill: on ? '#ff5a3c' : '#5a2a22' }); if (on) g.circle(92.0, 16.0, 0.35, { fill: '#ff5a3c', alpha: 0.3 }); });
  /* r3: a sailor in the upper conning cabin even submerged: checking the hatch seals and the bridge loudspeaker */
  S.person({ role: 'Conning-cabin sailor', costume: cs.sail(66, { hat: 'beret' }), at: [79.0, 21.5], facing: -1, scale: 0.96,
    pose: function (t, S) { if (S.state.bridge > 0.5) return { pose: 'steer', note: 'Steering from the upper conning cabin while surfaced, on orders from the bridge' }; var u = t % 36; return u < 14 ? { pose: 'inspect', note: 'Checking the upper hatch seal for weeping water: the sea is 50 m above' } : u < 24 ? { pose: 'reach', note: 'Testing the bridge loudspeaker circuit' } : { pose: 'write', prop: 'clipboard', note: 'Signing the cabin check sheet' }; } });
  /* ---- S13 bridge party (only while surfaced): up the trunk from the command post to the cockpit ---- */
  var BP = [['Commander', 80.9, 'lookout', 61, 'binoculars'], ['Watch officer', 81.6, 'stand', 62], ['Signalman', 82.9, 'reach', 63], ['Lookout', 82.3, 'lookout', 64, 'binoculars'], ['Lookout', 83.15, 'crouch+inspect', 65]];   // r3: one of the bridge party leans over the side to look at the broken ice
  BP.forEach(function (b, i) {
    function prog(S) { return clamp(S.state.bridge * 1.7 - i * 0.14, 0, 1); }
    S.person({ role: b[0] + ' (bridge party)', costume: cs.coat(b[3], i === 0 ? { hat: 'peaked', hatColor: '#f4f1e8' } : {}), hidden: function (t, S) { return prog(S) <= 0.001; }, z: 52,
      at: function (t, S) { var p = prog(S); return p < 0.75 ? [82.6, CU + (23.8 - CU) * p / 0.75] : [XS.lerp(82.6, b[1], (p - 0.75) / 0.25), 23.8]; },
      facing: i % 2 ? 1 : -1, note: 'On the bridge in fur-collared coats at −25 °C. Warm boat air steams from the hatch.',
      pose: function (t, S) { var p = prog(S); return p < 0.75 ? { pose: 'ladder', u: p * 14, prop: undefined } : p < 1 ? { pose: 'walk', u: p * 8, prop: undefined } : { pose: b[2], u: 0, prop: b[4] }; } });
  });
  S.emitter({ kind: 'steam', x: 82.6, y: 25.6, rate: 3, life: 2.2, size: 0.18, grow: 2.2, vel: [0.8, 1.2], on: function (t, S) { return S.state.bridge > 0.3; }, name: 'bridge hatch steam' });
  /* two sailors go down to the casing to shovel ice */
  /* r3: during the hatch drill the deck party stands round lid 7: one at the hydraulic control box, one leaning over with a lamp */
  var hatchOn = function (S) { var st = S.state; return st.man === 'hatch' || st.lid > 0.01; };
  [[62, 66, 56.6, 'press', undefined, 1], [67.5, 67, 51.3, 'crouch+inspect', 'lantern', 1]].forEach(function (d, i) {
    var tx = function (S) { return hatchOn(S) ? d[2] : d[0]; };
    S.person({ role: 'Deck sailor', costume: cs.coat(d[1]), hidden: function (t, S) { return S.state.deck < 0.02; }, z: 52,
      at: function (t, S) { var p = S.state.deck, x = XS.lerp(76.2, tx(S), clamp((p - 0.3) / 0.7, 0, 1)); return p < 0.3 ? [79.4, 23.8 - (23.8 - 18.05) * p / 0.3] : [x, p < 0.42 ? 18.05 : T.topY(x) + 0.02]; },
      facing: function (t, S) { return hatchOn(S) && i === 0 ? -1 : hatchOn(S) ? 1 : -1; },
      note: function (t, S) { return hatchOn(S) ? (i === 0 ? 'At the hydraulic control box: lid 7 is raised for inspection, an exercise only' : 'Leaning over the open tube with a lamp, checking the lid seal and the membrane') : 'Shovelling ice blocks off the missile deck'; },
      pose: function (t, S) { var p = S.state.deck; return p < 0.3 ? { pose: 'ladder', u: p * 20, prop: undefined } : p < 1 ? { pose: 'walk', u: p * 14, prop: undefined } : hatchOn(S) ? { pose: d[3], u: 0, prop: d[4] } : { pose: 'shovel', u: 0, prop: undefined }; } });
  });
  S.mid({ z: 51, name: 'hatch control box', bbox: [54.5, 16.9, 57.5, 18.5] }, function (g) {
    if (!hatchOn(S) || S.state.deck < 0.5) return; g.rect(55.85, 17.0, 0.42, 1.32, F('#59616e', 'fine')); g.rect(55.9, 18.0, 0.32, 0.22, '#20242e'); g.circle(56.0, 18.1, 0.04, { fill: S.state.lid > 0.05 && S.state.lid < 0.95 ? '#ffb030' : '#5fe07a' });
    K.cable(g, [56.0, 17.0], [54.8, 16.98], 0.1, { color: '#1a1c22' });
  });
});
