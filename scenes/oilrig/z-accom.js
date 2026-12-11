/* OILRIG part: the accommodation block fittings and people, levels A1..A8 (dossier Z03..Z10).
   Rooms run x -53.7 .. -37.5; the stair core is -37.5 .. -34.45 (main.js). Each floor's clear height is 2.5 m.
   Static fittings go in BACK (z -36..-30), people in MID. Partitions are drawn in back (we look along the corridor). */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, A = R.A, sin = Math.sin, cos = Math.cos;
  var X0 = -53.7, X1 = -37.5, H = 2.5;

  /* ---------------- shared little drawers ---------------- */
  function wallTint(g, x0, x1, y, col, floor) { g.rect(x0, y, x1 - x0, H, col); g.shade(x0, y + H - 0.22, x1 - x0, 0.22, 0.16); if (floor) g.rect(x0, y, x1 - x0, 0.07, floor); }
  function partition(g, x, y, door) {                      // a cabin partition seen end-on: laminate edge + door frame
    g.rect(x - 0.07, y, 0.14, H, { fill: '#a99f88', stroke: INK, lw: 'hair' });
    if (door && g.px > 6) { g.rect(x + (door > 0 ? 0.07 : -0.87), y, 0.8, 2.05, { fill: XS.col.alpha('#7a6d58', 0.25), stroke: INK, lw: 'hair' }); }
  }
  function strips(g, x0, x1, y, every, cool) {             // caged fluorescent fittings in a row under the ceiling
    if (g.px < 5) return;
    for (var x = x0 + every / 2; x < x1; x += every) { g.rect(x - 0.6, y + H - 0.1, 1.2, 0.08, { fill: cool ? '#f4f7f2' : '#fff6dc', stroke: INK, lw: 'hair' });
      if (g.px > 30) { g.line(x - 0.6, y + H - 0.12, x + 0.6, y + H - 0.12, { stroke: '#8c9396', lw: 'hair' }); } }
  }
  function speaker(g, x, y) { if (g.px < 20) return; g.rect(x - 0.12, y + H - 0.35, 0.24, 0.18, { fill: '#e8e6df', stroke: INK, lw: 'hair' }); g.circle(x, y + H - 0.26, 0.06, '#5a5f66'); }
  function poster(g, x, y, w, h, col, txt) { g.rect(x, y, w, h, { fill: col || '#f3f1ea', stroke: INK, lw: 'hair' }); if (txt && g.px > 40) g.text(txt, x + w / 2, y + h / 2, { size: Math.min(h * 0.28, 0.09), fit: w * 0.9, fill: INK, font: 'mono' }); }
  function bunks(g, x, y, len, sleepers, dark) {           // two stacked berths along the floor, curtains, reading lights
    [0.45, 1.45].forEach(function (h, k) {
      g.rect(x, y + h - 0.12, len, 0.12, { fill: '#7b6a50', stroke: INK, lw: 'hair' });
      g.rect(x + 0.03, y + h, len - 0.06, 0.14, { fill: '#e9edf1', stroke: INK, lw: 'hair' });
      g.rect(x + 0.05, y + h + 0.1, 0.42, 0.12, { fill: '#ffffff', stroke: INK, lw: 'hair' });                         // pillow at the west end
      if (sleepers && sleepers[k]) g.rect(x + 0.4, y + h + 0.1, len - 0.5, 0.16, { fill: k ? '#4d6f9a' : '#3f6a8a', stroke: INK, lw: 'hair' });  // duvet lump
      if (g.px > 18) { g.rect(x + len - 0.08, y + h + 0.15, 0.06, 0.6, { fill: '#b9a27a', alpha: 0.7 }); g.circle(x + 0.25, y + h + 0.62, 0.05, dark ? '#ffe08a' : '#d8d2c0'); }
    });
    g.rect(x, y, 0.06, 2.1, { fill: '#6a5b45' }); g.rect(x + len - 0.06, y, 0.06, 2.1, { fill: '#6a5b45' });
    if (g.px > 25) K.ladder(g, x + len - 0.3, y, y + 1.45, { w: 0.3, color: '#9aa3a8' });
  }
  function cabin(g, x0, y, o) {                            // a two-berth cabin 3.24 m wide
    var x1 = x0 + 3.24, dark = o.dark;
    wallTint(g, x0, x1, y, dark ? '#2f3d5c' : '#efe7d2', dark ? '#28345a' : '#3f5f93');
    if (!dark) { g.rect(x0, y + 0.07, 3.24, 0.9, { fill: '#c9a57a', alpha: 0.5 }); g.line(x0, y + 0.97, x1, y + 0.97, { stroke: INK, lw: 'hair' }); }
    // far-wall window with blackout blind
    g.rect(x0 + 1.25, y + 1.1, 0.9, 0.85, { fill: dark ? '#1f2a44' : '#cfe3ee', stroke: INK, lw: 'hair' });
    if (!dark) { g.rect(x0 + 1.25, y + 1.75, 0.9, 0.2, { fill: '#38507a' }); g.line(x0 + 1.25, y + 1.4, x0 + 2.15, y + 1.35, { stroke: '#a9c3cf', lw: 'hair' }); }
    else g.rect(x0 + 1.25, y + 1.1, 0.9, 0.03, '#e8d9a0');
    bunks(g, x0 + 0.1, y, 2.0, o.sleep, dark);
    K.locker(g, x0 + 2.2, y, 0.5, 1.9); if (o.photos && g.px > 30) { g.rect(x0 + 2.25, y + 1.2, 0.12, 0.09, '#d97a56'); g.rect(x0 + 2.38, y + 1.25, 0.09, 0.12, '#6a9bc9'); }
    if (o.desk) { K.table(g, x0 + 2.25, y, 0.9, { h: 0.74, items: o.desk }); K.chair(g, x0 + 2.75, y, { type: 'wood', facing: 1 }); }
    else K.locker(g, x0 + 2.72, y, 0.5, 1.9);
    if (g.px > 20) { g.rect(x0 + 2.85, y + 0.0, 0.32, 0.36, { fill: C.orange, stroke: INK, lw: 'hair' });      // lifejacket bag
      g.rect(x0 + 2.7, y + 1.95, 0.18, 0.22, { fill: '#f1ead6', stroke: INK, lw: 'hair' });                    // muster card
      if (o.boots) { g.rect(x0 + 2.4, y, 0.26, 0.14, '#8a6a3c'); g.rect(x0 + 2.68, y, 0.26, 0.14, '#8a6a3c'); }
      if (o.coverall) g.poly([x0 + 3.05, y + 1.9, x0 + 3.2, y + 1.9, x0 + 3.22, y + 1.0, x0 + 3.0, y + 1.0], { fill: o.coverall, stroke: INK, lw: 'hair' });
      if (o.scarf) { g.rect(x0 + 1.3, y + 2.0, 0.8, 0.1, '#1d6a3a'); g.rect(x0 + 1.5, y + 2.0, 0.15, 0.1, '#f3f1ea'); }
      if (o.clock && g.px > 45) { g.rect(x0 + 2.4, y + 0.74, 0.16, 0.1, { fill: '#222', stroke: INK, lw: 'hair' }); g.text('12:20', x0 + 2.48, y + 0.79, { size: 0.05, fill: '#ff6a4a', font: 'mono' }); }
      if (o.tv && g.px > 30) g.rect(x0 + 2.45, y + 0.74, 0.3, 0.24, { fill: '#2a2d33', stroke: INK, lw: 'hair' }); }
    if (dark && g.px > 6) g.rect(x0 + 2.6, y + 0.07, 0.6, 0.03, '#ffe9a6');      // strip of light under the door
    speaker(g, x0 + 1.7, y);
    if (!dark) strips(g, x0, x1, y, 3.24);
  }

  /* =========================== A8 (+48.5): cabins, heli lounge, emergency generator =========================== */
  var y8 = A[8];
  S.back({ z: -34, name: 'A8 cabins', bbox: [X0, y8, -47.2, y8 + H] }, function (g) {
    cabin(g, X0, y8, { dark: true, sleep: [1, 0] });
    cabin(g, -50.45, y8, { sleep: [0, 0], desk: 'papers' });
    g.rect(-49.9, y8 + 0.45, 1.2, 0.14, '#ffffff');                         // the stripped mattress
    partition(g, -50.45, y8, 1); partition(g, -47.2, y8, -1);
  });
  S.back({ z: -34, name: 'A8 heli lounge', bbox: [-47.2, y8, -41.5, y8 + H] }, function (g) {
    var x0 = -47.2, x1 = -41.5, i;
    wallTint(g, x0, x1, y8, '#cfd9de', '#8e9497');
    // N6: open steel stair along the north wall, rising west from the lounge to the roof doghouse (passengers' route)
    R.behind(g, function () { g.rect(-46.5, y8 + 2.5, 1.5, 0.75, '#cfd9de');
      K.stairs(g, -42.3, y8, -45.8, y8 + 3.5, { color: '#7f8a8f', steps: 14, rail: { color: C.yellow, h: 0.9, rails: 2, posts: 1.0 } }); });
    // back row of moulded seats (beyond the front row)
    for (i = 0; i < 6; i++) { var bx = x0 + 1.31 + i * 0.42; g.rect(bx - 0.18, y8 + 0.42, 0.36, 0.05, { fill: '#6f8fb0', stroke: INK, lw: 'hair', alpha: 0.7 }); g.rect(bx - 0.2, y8 + 0.42, 0.05, 0.42, { fill: '#6f8fb0', alpha: 0.7 }); }
    g.rect(x0 + 0.1, y8 + 0.07, 5.5, 0.025, C.yellow);                        // "wait here" line
    // survival-suit rail on the west wall
    g.line(x0 + 0.1, y8 + 2.15, x0 + 1.1, y8 + 2.15, { stroke: '#8c9396', lw: 'fine' });
    for (i = 0; i < 6; i++) g.poly([x0 + 0.15 + i * 0.16, y8 + 2.12, x0 + 0.29 + i * 0.16, y8 + 2.12, x0 + 0.3 + i * 0.16, y8 + 1.05, x0 + 0.14 + i * 0.16, y8 + 1.05], { fill: i % 2 ? C.suit : '#e8901a', stroke: INK, lw: 'hair' });
    g.rect(x0 + 0.1, y8, 0.9, 0.55, { fill: C.yellow, stroke: INK, lw: 'hair' });         // lifejacket bin
    // seat rows (moulded seats) - front row; the back row is behind (lighter)
    for (i = 0; i < 6; i++) { var sx = x0 + 1.1 + i * 0.42; g.rect(sx - 0.2, y8 + 0.42, 0.4, 0.06, { fill: '#3f6b9a', stroke: INK, lw: 'hair' }); g.rect(sx - 0.22, y8 + 0.42, 0.06, 0.45, '#3f6b9a'); g.line(sx, y8, sx, y8 + 0.42, { stroke: '#555c63', lw: 'hair' }); }
    // platform scales and check-in desk
    g.rect(x0 + 3.9, y8, 0.8, 0.08, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); g.rect(x0 + 4.65, y8, 0.06, 1.1, '#5a5f66'); g.rect(x0 + 4.55, y8 + 1.05, 0.3, 0.22, { fill: '#e8e6df', stroke: INK, lw: 'hair' });
    if (g.px > 30) g.text('84.5', x0 + 4.7, y8 + 1.16, { size: 0.08, fill: '#c8281e', font: 'mono' });
    K.table(g, x0 + 2.95, y8, 0.8, { h: 1.0, items: 'papers' });
    // T-card rack, wall TV playing the safety video, departure board
    g.rect(x0 + 3.55, y8 + 1.3, 0.8, 0.7, { fill: '#e8e2cc', stroke: INK, lw: 'hair' });
    if (g.px > 25) for (i = 0; i < 24; i++) g.rect(x0 + 3.6 + (i % 8) * 0.095, y8 + 1.36 + Math.floor(i / 8) * 0.2, 0.07, 0.14, i % 5 ? '#f3f1ea' : '#e2b521');
    g.rect(x0 + 2.0, y8 + 1.6, 0.7, 0.45, { fill: '#2a2d33', stroke: INK, lw: 'fine' }); g.rect(x0 + 2.05, y8 + 1.65, 0.6, 0.35, '#5f8fb5');
    poster(g, x0 + 1.15, y8 + 1.55, 0.6, 0.5, '#2a3a2e', 'FLT 21A ETA 12:31');
    if (g.px > 40) { poster(g, x0 + 2.85, y8 + 1.4, 0.45, 0.6, '#f3f1ea', 'NO ALCOHOL NO LIGHTERS'); g.rect(x0 + 2.0, y8, 0.5, 0.35, { fill: '#2f4a7a', stroke: INK, lw: 'hair' }); g.rect(x0 + 2.6, y8, 0.45, 0.3, { fill: '#7a2f2a', stroke: INK, lw: 'hair' }); g.rect(x0 + 2.05, y8 + 0.2, 0.08, 0.06, C.white); }
    strips(g, x0, x1, y8, 2.0, true); speaker(g, x0 + 4.6, y8);
    partition(g, x1, y8, -1);
  });
  // the stair head on the roof: a small doghouse with a weathertight door facing east, chain barrier on the walkway
  S.back({ z: -18, name: 'N6 roof doghouse', bbox: [-47.2, 51.9, -38, 55] }, function (g) {
    g.rect(-46.9, 52, 2.3, 2.45, { fill: '#c5cbd0', stroke: INK, lw: 'obj' }); g.shade(-45.2, 52, 0.6, 2.45, 0.16); g.rect(-47.0, 54.45, 2.5, 0.12, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    g.rect(-44.8, 52, 0.2, 2.1, { fill: '#5a646a', stroke: INK, lw: 'hair' });
    if (g.px > 10) { g.rect(-46.6, 53.5, 0.6, 0.35, { fill: '#2f8a4a', stroke: INK, lw: 'hair' }); g.text('HELIDECK', -46.3, 53.68, { size: 0.09, fill: '#fff', font: 'mono', minPx: 4 }); }
    // chain barrier on the walkway, between the roof door and the helideck stair
    g.line(-40.75, 52, -40.75, 52.95, { stroke: C.yellow, lw: 'fine' }); g.line(-39.75, 52, -39.75, 52.95, { stroke: C.yellow, lw: 'fine' });
    if (g.px > 8) { g.path(function (c) { c.moveTo(-40.75, 52.9); c.quadraticCurveTo(-40.25, 52.65, -39.75, 52.9); }, { stroke: '#c8372b', lw: 'fine' }); }
    if (g.px > 30) { g.rect(-40.5, 52.45, 0.5, 0.22, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); g.text("NO ACCESS DURING HELI OPS", -40.25, 52.56, { size: 0.03, fit: 0.46, fill: '#c8372b', font: 'mono' }); }
  });
  S.back({ z: -34, name: 'A8 emergency generator', bbox: [-41.5, y8, -37.5, y8 + H] }, function (g) {
    var x0 = -41.5, i;
    wallTint(g, x0, -37.5, y8, '#b7bdc0', '#7f8a8f');
    // diesel generator skid: dark green engine, yellow guards, alternator
    g.rect(x0 + 0.2, y8, 3.4, 0.18, { fill: C.steelSh, stroke: INK, lw: 'fine' });
    g.rect(x0 + 0.3, y8 + 0.18, 1.9, 1.3, { fill: '#2f5a3e', stroke: INK, lw: 'fine' }); g.shade(x0 + 0.3, y8 + 0.18, 1.9, 0.4, 0.2);
    for (i = 0; i < 6; i++) g.rect(x0 + 0.4 + i * 0.3, y8 + 1.48, 0.22, 0.18, { fill: '#3d6b4c', stroke: INK, lw: 'hair' });
    g.rect(x0 + 2.2, y8 + 0.3, 0.25, 0.9, { fill: C.yellow, stroke: INK, lw: 'hair' });
    g.rect(x0 + 2.45, y8 + 0.18, 1.1, 1.15, { fill: '#5d6b74', stroke: INK, lw: 'fine' }); g.circle(x0 + 3.0, y8 + 0.75, 0.35, { fill: '#6f7d86', stroke: INK, lw: 'hair' });
    g.rect(x0 + 0.1, y8 + 1.8, 0.9, 0.55, { fill: '#8a6a3c', stroke: INK, lw: 'hair' });        // day tank
    if (g.px > 20) { g.text('DAY TANK', x0 + 0.55, y8 + 2.07, { size: 0.09, fill: '#f3f1ea', font: 'mono' }); for (i = 0; i < 3; i++) g.rrect(x0 + 1.15 + i * 0.25, y8 + 1.65, 0.2, 0.7, 0.08, { fill: '#7f9fb5', stroke: INK, lw: 'hair' }); }
    // UPS battery racks + emergency switchboard
    for (i = 0; i < 4; i++) g.rect(x0 + 2.2, y8 + 1.45 + i * 0.22, 1.2, 0.16, { fill: '#2d6fb5', stroke: INK, lw: 'hair' });
    strips(g, x0, -37.5, y8, 2, true);
  });

  /* =========================== A7 + A6: cabins =========================== */
  var CAB = [-53.7, -50.46, -47.22, -43.98, -40.74];
  [7, 6].forEach(function (lv) {
    var y = A[lv];
    S.back({ z: -34, name: 'A' + lv + ' cabins', bbox: [X0, y, X1, y + H] }, function (g) {
      CAB.forEach(function (x, k) {
        var awake = (lv === 7 && k === 2), empty = (lv === 6 && k === 1);
        cabin(g, x, y, { dark: !awake && !empty, sleep: awake || empty ? [0, 0] : [1, 0], desk: awake ? 'papers' : empty ? null : 'papers',
          boots: !empty, coverall: !empty ? [C.DR, C.PR, C.MT, C.DK, C.CN][(k + lv) % 5] : null, photos: k === 2, scarf: lv === 7 && k === 0, clock: k === 2, tv: k === 4 });
        if (k > 0) partition(g, x, y, k % 2 ? 1 : -1);
      });
      if (g.px > 12) { // shower/WC pods between pairs (seen as a narrow door in the far wall)
        [-47.22, -40.74].forEach(function (x) { g.rect(x - 0.35, y + 2.12, 0.7, 0.1, { fill: '#e9edf1', stroke: INK, lw: 'hair' }); });
      }
    });
  });

  /* =========================== A5 (+38): sick bay, OIM, radio, CCR =========================== */
  var y5 = A[5];
  S.back({ z: -34, name: 'A5 sick bay + OIM + radio', bbox: [X0, y5, -43, y5 + H] }, function (g) {
    var i;
    // sick bay
    wallTint(g, X0, -49, y5, '#f4f5f2', '#a9cbb4');
    K.bed(g, X0 + 0.15, y5, 2.0, { blanket: '#cfe0ea' });
    g.rect(X0 + 2.3, y5, 0.06, 0.9, '#9aa3a8'); g.rect(X0 + 2.3, y5 + 0.7, 1.1, 0.12, { fill: '#b9d6c6', stroke: INK, lw: 'hair' });   // examination couch end
    K.chair(g, -51.5, y5, { type: 'stool' });
    K.shelf(g, X0 + 3.6, y5 + 1.1, 0.9, 1.1, { goods: 'jars', rows: 3 });                                                           // drugs cabinet
    g.rect(X0 + 3.6, y5 + 1.1, 0.9, 1.1, { stroke: INK, lw: 'fine' });
    for (i = 0; i < 2; i++) g.rrect(X0 + 3.65 + i * 0.25, y5, 0.2, 1.0, 0.08, { fill: i ? '#3a7fc0' : '#f3f1ea', stroke: INK, lw: 'hair' });         // O2 / Entonox
    g.rect(X0 + 4.15, y5, 0.4, 0.8, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); g.rect(X0 + 4.18, y5 + 0.8, 0.34, 0.26, { fill: '#2a2d33', stroke: INK, lw: 'hair' });  // defib trolley
    if (g.px > 20) { K.screen(g, X0 + 4.2, y5 + 0.83, 0.28, 0.2, { kind: 'graph', seed: 2 }); g.rect(X0 + 0.3, y5 + 1.5, 1.9, 0.3, { fill: C.orange, stroke: INK, lw: 'hair' }); // basket stretcher
      g.rect(X0 + 2.4, y5 + 1.3, 0.3, 0.45, { fill: '#ffffff', stroke: INK, lw: 'hair' }); g.text('E', X0 + 2.55, y5 + 1.66, { size: 0.08, fill: INK });                 // eye chart
      g.circle(X0 + 1.2, y5 + 2.1, 0.09, { fill: '#ffffff', stroke: '#2f8a4a', lw: 'fine' }); g.rect(X0 + 1.16, y5 + 2.05, 0.08, 0.1, '#2f8a4a'); }
    partition(g, -49, y5, 1);
    // OIM office
    wallTint(g, -49, -45.5, y5, '#e7e1cf', '#5e6f8c');
    K.table(g, -48.6, y5, 1.6, { h: 0.75, items: 'papers', cloth: false }); K.chair(g, -47.2, y5, { type: 'office', facing: -1 });
    g.rect(-48.8, y5 + 1.2, 1.5, 0.9, { fill: '#f1ead6', stroke: INK, lw: 'fine' });                          // framed GA drawing
    if (g.px > 18) { g.rect(-48.7, y5 + 1.3, 1.3, 0.7, { stroke: '#6a86b5', lw: 'hair' }); g.line(-48.6, y5 + 1.5, -47.5, y5 + 1.5, { stroke: '#6a86b5', lw: 'hair' }); g.rect(-48.2, y5 + 1.5, 0.3, 0.4, { stroke: '#6a86b5', lw: 'hair' }); }
    g.rect(-47.1, y5 + 1.1, 1.4, 0.95, { fill: '#fbfbf7', stroke: INK, lw: 'fine' });                         // POB whiteboard
    if (g.px > 30) { g.text('POB 180', -46.4, y5 + 1.92, { size: 0.09, fill: '#c8281e', font: 'mono' }); for (i = 0; i < 6; i++) g.line(-47.0, y5 + 1.8 - i * 0.11, -46.0 + XS.hash(i, 3) * 0.3, y5 + 1.8 - i * 0.11, { stroke: '#2d6fb5', lw: 'hair' }); }
    K.shelf(g, -46.2, y5, 0.6, 0.9, { goods: 'files', rows: 2 }); K.clock(g, -45.9, y5 + 2.25, 0.12);
    partition(g, -45.5, y5, -1);
    // radio room
    wallTint(g, -45.5, -43, y5, '#d9ddd6', '#59626b');
    K.console(g, -45.4, y5, 2.2, 0.85); K.rack(g, -45.3, y5 + 0.85, 0.7, 1.4); K.rack(g, -44.55, y5 + 0.85, 0.7, 1.4);
    K.chair(g, -44.6, y5, { type: 'office', facing: -1 });
    if (g.px > 20) { g.rect(-43.75, y5 + 1.3, 0.6, 0.55, { fill: '#f1ead6', stroke: INK, lw: 'hair' }); g.polyline([[-43.7, y5 + 1.5], [-43.5, y5 + 1.6], [-43.3, y5 + 1.45], [-43.2, y5 + 1.55]], { stroke: '#3a6fb5', lw: 'hair' }); }  // barograph
    partition(g, -43, y5, 1);
  });
  S.back({ z: -34, name: 'A5 central control room', bbox: [-43, y5, X1, y5 + H] }, function (g) {
    var x0 = -43, i, j;
    wallTint(g, x0, X1, y5, '#a7aea8', '#3f4c5f');
    // mimic panel along the blast wall (seen on the far wall here as a long dark-green board)
    g.rect(x0 + 0.2, y5 + 1.15, 5.1, 1.15, { fill: '#2b4f3d', stroke: INK, lw: 'fine' });
    if (g.px > 8) { var pl = [[0.4, 1.6, 2.4, 1.6, C.well], [2.4, 1.6, 3.3, 1.9, C.oil], [2.4, 1.6, 3.9, 1.4, C.gas], [3.3, 1.9, 4.9, 1.9, C.oil], [3.9, 1.4, 4.9, 1.4, C.gas], [1.0, 1.3, 2.4, 1.3, C.pw]];
      pl.forEach(function (p) { g.line(x0 + p[0], y5 + p[1], x0 + p[2], y5 + p[3], { stroke: p[4], lw: 1.4 }); });
      for (i = 0; i < 3; i++) g.rect(x0 + 0.9 + i * 1.3, y5 + 1.45, 0.5, 0.3, { fill: '#3d6b55', stroke: '#9fc0aa', lw: 'hair' }); }
    if (g.px > 14) for (i = 0; i < 24; i++) g.rect(x0 + 0.3 + i * 0.205, y5 + 2.12, 0.16, 0.1, (i % 7 === 3) ? '#e0402b' : (i % 5 === 1) ? '#f0b02a' : '#55604f');
    // fire & gas matrix and ESD panel at the east end
    g.rect(x0 + 4.4, y5 + 0.1, 0.9, 1.0, { fill: '#c8cbc4', stroke: INK, lw: 'fine' });
    if (g.px > 14) for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) g.rect(x0 + 4.47 + i * 0.13, y5 + 0.2 + j * 0.17, 0.09, 0.1, (i + j * 3) % 11 === 0 ? '#e0402b' : (i * j) % 7 === 3 ? '#f0c02a' : '#8a8f86');
    // DCS consoles with CRT screens on a curved desk
    for (i = 0; i < 3; i++) { K.console(g, x0 + 0.4 + i * 1.2, y5, 1.1, 0.78); g.rect(x0 + 0.5 + i * 1.2, y5 + 0.78, 0.9, 0.55, { fill: '#5d6268', stroke: INK, lw: 'fine' }); K.screen(g, x0 + 0.57 + i * 1.2, y5 + 0.84, 0.76, 0.43, { kind: i === 1 ? 'graph' : 'lines', seed: 11 + i }); }
    // ESD push buttons under flip covers (on the console end), permit desk with key rack
    if (g.px > 25) { for (i = 0; i < 4; i++) g.circle(x0 + 4.0, y5 + 0.3 + i * 0.13, 0.045, '#d22b20'); }
    // operators' swivel chairs (round 3: the operators used to sit on nothing)
    [-41.15, -38.75].forEach(function (cx) { K.chair(g, cx, y5, { type: 'office', color: '#2f3f5a', facing: -1 }); });
    strips(g, x0, X1, y5, 2.7, true);
  });

  /* =========================== A4 (+34.5): cinema, rec room, library =========================== */
  var y4 = A[4];
  S.back({ z: -34, name: 'A4 cinema + recreation + library', bbox: [X0, y4, X1, y4 + H] }, function (g) {
    var i, x0;
    // cinema: burgundy, three raked tiers, screen on the west wall
    wallTint(g, X0, -47.5, y4, '#5a2830', '#3a1c22');
    for (i = 0; i < 3; i++) g.rect(-51.6 + i * 1.35, y4, 3.9 - i * 1.35 + 0.2, 0.18 * (i + 1), { fill: '#4a2329', stroke: INK, lw: 'hair' });
    g.rect(X0 + 0.1, y4 + 0.55, 0.12, 1.6, { fill: '#e8e6df', stroke: INK, lw: 'hair' });                 // screen edge-on on the west wall
    // one tip-up seat per tier, sitting ON its tier: pedestal, cushion, back (viewers face the screen, west)
    [[-51.0, 1], [-49.6, 2], [-48.25, 3]].forEach(function (q) { var tx = q[0], ty = y4 + 0.18 * q[1];
      g.rect(tx - 0.04, ty, 0.08, 0.4, '#3a1c22'); g.rrect(tx - 0.24, ty + 0.36, 0.48, 0.09, 0.03, { fill: '#2f5d9a', stroke: INK, lw: 'hair' }); g.rrect(tx + 0.17, ty + 0.36, 0.09, 0.56, 0.03, { fill: '#2f5d9a', stroke: INK, lw: 'hair' }); });
    g.rect(-49.3, y4 + 2.15, 0.6, 0.22, { fill: '#2a2d33', stroke: INK, lw: 'hair' });                   // ceiling projector, three lenses
    if (g.px > 20) { for (i = 0; i < 3; i++) g.circle(-49.25, y4 + 2.2 + i * 0.05, 0.02, ['#d33', '#3c3', '#36d'][i]); K.shelf(g, -48.6, y4 + 0.6, 1.0, 1.2, { goods: 'books', rows: 4 }); }
    g.circle(-52.5, y4 + 2.1, 0.06, '#e8b86a'); g.circle(-49.0, y4 + 2.1, 0.06, '#e8b86a');
    partition(g, -47.5, y4, 1);
    // recreation room: snooker table, dartboard, armchairs
    wallTint(g, -47.5, -42, y4, '#e4d6b8', '#3f7a4a');
    g.rect(-46.75, y4 + 0.78, 3.7, 0.12, { fill: '#2f7a3f', stroke: INK, lw: 'fine' }); g.rect(-46.85, y4 + 0.68, 3.9, 0.12, { fill: '#6a3b22', stroke: INK, lw: 'fine' });
    [-46.6, -45.0, -43.4].forEach(function (x) { g.rect(x - 0.08, y4, 0.16, 0.68, { fill: '#5a321c', stroke: INK, lw: 'hair' }); });
    g.rect(-45.6, y4 + 2.2, 1.0, 0.18, { fill: '#2a2d33', stroke: INK, lw: 'hair' });                      // lamp over the table
    if (g.px > 22) { g.circle(-44.6, y4 + 0.93, 0.03, '#d22b20'); g.circle(-45.9, y4 + 0.93, 0.03, '#f3f1ea'); g.circle(-44.2, y4 + 0.93, 0.03, '#d22b20');
      g.circle(-42.6, y4 + 1.6, 0.22, { fill: '#2a2a2a', stroke: INK, lw: 'hair' }); g.circle(-42.6, y4 + 1.6, 0.12, '#c8372b'); g.circle(-42.6, y4 + 1.6, 0.04, '#2f8a4a');
      for (i = 0; i < 5; i++) g.line(-47.3 + i * 0.07, y4 + 0.3, -47.28 + i * 0.07, y4 + 1.7, { stroke: '#a3753f', lw: 'fine' }); }
    K.chair(g, -42.6, y4, { type: 'arm', color: '#7a5a3a', facing: -1 });
    // the snooker cue (drawn here so it points at the cue ball, not at the dartboard)
    g.line(-43.15, y4 + 1.48, -45.8, y4 + 0.95, { stroke: '#a3753f', lwWorld: 0.025, minLw: 1 }); if (g.px > 30) g.line(-43.15, y4 + 1.48, -43.5, y4 + 1.41, { stroke: '#2a1a10', lwWorld: 0.03, minLw: 1 });
    partition(g, -42, y4, -1);
    // library / phones / bond
    wallTint(g, -42, X1, y4, '#dfe0d3', '#6f7d70');
    K.shelf(g, -41.9, y4, 1.2, 2.0, { goods: 'books', rows: 5 });
    for (i = 0; i < 2; i++) { x0 = -40.5 + i * 0.95; g.rect(x0, y4, 0.85, 2.15, { fill: XS.col.alpha('#cfe3ee', 0.55), stroke: INK, lw: 'fine' }); g.rect(x0 + 0.55, y4 + 1.25, 0.18, 0.28, { fill: '#2a2d33', stroke: INK, lw: 'hair' }); }
    K.table(g, -38.5, y4, 0.9, { h: 0.72, items: 'papers' });
    if (g.px > 30) { for (i = 0; i < 10; i++) g.rect(-38.45 + (i % 5) * 0.16, y4 + 0.72, 0.15, 0.02, ['#3b6f8f', '#5f8f6a', '#8fa7b5', '#4a6b3a', '#cbd5d8'][i % 5]);
      poster(g, -38.8, y4 + 1.5, 1.1, 0.35, '#f3f1ea', 'QUIET - NIGHT SHIFT SLEEPING'); g.rect(-37.95, y4 + 0.9, 0.38, 0.45, { fill: '#7a5a3a', stroke: INK, lw: 'hair' }); g.text('BOND', -37.76, y4 + 1.25, { size: 0.08, fill: '#f3f1ea' }); }
    strips(g, -47.5, X1, y4, 2.5);
  });

  /* =========================== A3 (+31): mess, galley, provisions =========================== */
  var y3 = A[3];
  S.back({ z: -34, name: 'A3 mess hall', bbox: [X0, y3, -44, y3 + H] }, function (g) {
    var i, j, x;
    wallTint(g, X0, -44, y3, '#f1e6b5', '#b5583a');
    if (g.px > 10) { var c = g.ctx; c.beginPath(); for (x = X0 + 0.3; x < -44; x += 0.3) { c.moveTo(x, y3); c.lineTo(x, y3 + 0.07); } g.paint({ stroke: '#8a3f2a', lw: 'hair' }); }
    // far-wall windows onto the sea horizon
    for (i = 0; i < 3; i++) { x = X0 + 0.6 + i * 3.0; g.rect(x, y3 + 1.1, 1.6, 0.9, { fill: '#bcd6e2', stroke: INK, lw: 'fine' }); g.rect(x, y3 + 1.1, 1.6, 0.42, '#5d8fa0'); g.line(x, y3 + 1.52, x + 1.6, y3 + 1.52, { stroke: '#e9f2f1', lw: 'hair' }); }
    // fixed tables with swivel stools, back row lighter
    [-52.5, -50.4, -48.3, -46.2].forEach(function (tx) {
      g.rect(tx - 0.9, y3 + 0.72, 1.8, 0.06, { fill: '#c7b79a', stroke: INK, lw: 'hair', alpha: 0.6 });
      g.rect(tx - 0.9, y3 + 0.72, 1.8, 0.05, { fill: '#d9cdb2', stroke: INK, lw: 'hair' }); g.rect(tx - 0.05, y3, 0.1, 0.72, '#7f8a8f');
      for (j = -1; j <= 1; j += 2) { g.rect(tx + j * 0.65 - 0.17, y3 + 0.45, 0.34, 0.05, { fill: '#c8372b', stroke: INK, lw: 'hair' }); g.line(tx + j * 0.65, y3, tx + j * 0.65, y3 + 0.45, { stroke: '#7f8a8f', lw: 'fine' }); }
      if (g.px > 45) { var tt = y3 + 0.77;   // round 3: plates, mugs and a tray at each place
        for (var q = -1; q <= 1; q += 2) { g.ellipse(tx + q * 0.45, tt + 0.012, 0.16, 0.025, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); g.ellipse(tx + q * 0.45, tt + 0.04, 0.08, 0.03, q < 0 ? '#9a5a2a' : '#c9a24a');
          g.rect(tx + q * 0.25 - 0.04, tt, 0.08, 0.1, { fill: q < 0 ? '#2f5d9a' : '#f3f1ea', stroke: INK, lw: 'hair' }); }
        g.rect(tx + 0.12, tt, 0.3, 0.015, '#7a8a8f'); }
      if (g.px > 35) { g.rect(tx - 0.12, y3 + 0.77, 0.05, 0.15, '#8a2a1e'); g.rect(tx - 0.05, y3 + 0.77, 0.05, 0.13, '#3a2a1a'); g.rect(tx + 0.02, y3 + 0.77, 0.04, 0.12, '#e8d9a0'); }
    });
    // menu board, milk + juice dispensers, toaster near the servery
    g.rect(-45.8, y3 + 1.3, 0.9, 0.75, { fill: '#2a3a2e', stroke: '#7a5a3a', lw: 'fine' });
    if (g.px > 40) ['TUE', 'Scotch broth', 'steak pie', 'haddock', 'curry', 'sponge & custard'].forEach(function (s, k) { g.text(s, -45.35, y3 + 1.95 - k * 0.11, { size: 0.065, fill: '#f3f1ea', font: 'display' }); });
    strips(g, X0, -44, y3, 2.4);
    partition(g, -44, y3, -1);
  });
  S.back({ z: -33, name: 'A3 servery + galley', bbox: [-46.2, y3, -39.5, y3 + H] }, function (g) {
    var i, x0 = -44;
    // servery counter x -46..-44: bain-marie wells under a sneeze guard
    g.rect(-46.0, y3, 2.0, 0.9, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); g.rect(-46.0, y3 + 0.9, 2.0, 0.06, '#e8ecee');
    g.line(-46.0, y3 + 1.35, -44.0, y3 + 1.35, { stroke: '#9fc6d6', lw: 1.5 }); g.line(-45.95, y3 + 0.96, -45.95, y3 + 1.35, { stroke: '#9aa3a8', lw: 'hair' }); g.line(-44.05, y3 + 0.96, -44.05, y3 + 1.35, { stroke: '#9aa3a8', lw: 'hair' });
    if (g.px > 20) { for (i = 0; i < 4; i++) g.rect(-45.9 + i * 0.48, y3 + 0.92, 0.42, 0.07, ['#8a5a2a', '#e8d9a0', '#c8a040', '#7a3a20'][i]); for (i = 0; i < 6; i++) g.rect(-44.35, y3 + 0.96 + i * 0.025, 0.24, 0.02, '#ffffff'); }
    // galley: stainless, red quarry floor, extraction canopy
    wallTint(g, x0, -39.5, y3, '#dfe3e3', '#a33a2a');
    g.poly([x0 + 0.6, y3 + 2.45, x0 + 3.6, y3 + 2.45, x0 + 3.4, y3 + 1.95, x0 + 0.8, y3 + 1.95], { fill: '#b8c0c4', stroke: INK, lw: 'fine' });
    if (g.px > 18) for (i = 0; i < 8; i++) g.line(x0 + 0.9 + i * 0.32, y3 + 2.0, x0 + 0.9 + i * 0.32, y3 + 2.38, { stroke: '#7f8a8f', lw: 'hair' });
    K.stove(g, x0 + 0.7, y3, 1.3, 0.9, { fire: 0 });                                                         // 6-ring electric range
    g.rect(x0 + 2.05, y3, 0.6, 0.9, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); g.rect(x0 + 2.1, y3 + 0.78, 0.5, 0.1, '#c8a040');   // fryer
    g.rect(x0 + 2.7, y3, 0.8, 1.7, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); g.rect(x0 + 2.78, y3 + 0.2, 0.64, 0.6, { fill: '#5d6268', stroke: INK, lw: 'hair' }); g.rect(x0 + 2.78, y3 + 0.95, 0.64, 0.6, { fill: '#5d6268', stroke: INK, lw: 'hair' });  // combi ovens
    g.rect(x0 + 3.6, y3, 0.85, 0.88, { fill: '#b9a27a', stroke: INK, lw: 'fine' }); g.rect(x0 + 3.65, y3 + 0.88, 0.75, 0.05, '#e9e0c8');          // bakery bench
    if (g.px > 22) { g.ellipse(x0 + 3.9, y3 + 0.97, 0.16, 0.06, '#f0dfb0'); g.ellipse(x0 + 4.15, y3 + 0.96, 0.12, 0.05, '#e9d29a'); g.rect(x0 + 1.0, y3 + 0.9, 0.25, 0.22, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); g.rect(x0 + 1.45, y3 + 0.9, 0.3, 0.16, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); }
    g.rect(x0 + 0.05, y3 + 0.9, 0.5, 0.06, '#e8ecee');                                                // the pass
    strips(g, x0, -39.5, y3, 1.8, true);
    partition(g, -39.5, y3, 1);
  });
  S.back({ z: -34, name: 'A3 provisions', bbox: [-39.5, y3, X1, y3 + H] }, function (g) {
    wallTint(g, -39.5, X1, y3, '#dcdcd2', '#7f8a8f');
    g.rect(-39.35, y3, 0.85, 2.1, { fill: '#f1f2ee', stroke: INK, lw: 'fine' }); g.rect(-38.4, y3, 0.85, 2.1, { fill: '#e6ecf0', stroke: INK, lw: 'fine' });
    if (g.px > 20) { g.rect(-38.65, y3 + 1.0, 0.1, 0.25, '#5a5f66'); g.rect(-37.7, y3 + 1.0, 0.1, 0.25, '#5a5f66'); g.text('+3', -38.9, y3 + 1.7, { size: 0.12, fill: '#2d6fb5' }); g.text('-20', -37.95, y3 + 1.7, { size: 0.12, fill: '#2d6fb5' }); }
  });

  /* =========================== A2 (+27.5): locker room, tea shack, gym =========================== */
  var y2 = A[2];
  S.back({ z: -34, name: 'A2 locker room + tea shack + gym', bbox: [X0, y2, X1, y2 + H] }, function (g) {
    var i, x;
    wallTint(g, X0, -46, y2, '#c9cdc8', '#6c767b');
    for (i = 0; i < 12; i++) { K.locker(g, X0 + 0.15 + i * 0.5, y2, 0.48, 1.85); }
    K.bench(g, X0 + 1.0, y2, 4.0, {});
    // coverall hooks and hard hats on a rack over the lockers
    for (i = 0; i < 10; i++) { x = X0 + 0.4 + i * 0.6; g.rect(x - 0.12, y2 + 1.88, 0.24, 0.14, { fill: i % 4 === 0 ? '#2d6fb5' : i === 7 ? '#2f8a4a' : '#f3f1ea', stroke: INK, lw: 'hair' }); }
    g.rect(X0 + 6.2, y2, 1.3, 0.4, { fill: '#8a949a', stroke: INK, lw: 'fine' });                  // boot-wash trough
    if (g.px > 22) { for (i = 0; i < 6; i++) g.rect(X0 + 6.25 + i * 0.2, y2 + 0.4, 0.14, 0.12, '#8a6a3c'); g.rect(X0 + 6.3, y2 + 1.2, 0.6, 0.7, { fill: '#cfe3ee', stroke: INK, lw: 'hair' });
      poster(g, X0 + 6.25, y2 + 1.92, 0.7, 0.18, '#f3f1ea', 'THE PERSON RESPONSIBLE');
      poster(g, X0 + 7.0, y2 + 1.2, 0.55, 0.75, '#e8d9a0', 'DAYS SINCE LTI: 212'); }
    partition(g, -46, y2, -1);
    // tea shack
    wallTint(g, -46, -42, y2, '#d8c27a', '#7a6b4a');
    K.table(g, -45.4, y2, 1.4, { h: 0.74, items: 'papers' }); K.chair(g, -43.6, y2, { type: 'stool' });
    g.rect(-42.8, y2 + 0.9, 0.4, 0.55, { fill: '#c9cfd2', stroke: INK, lw: 'fine' });             // hot-water urn
    if (g.px > 18) { for (i = 0; i < 5; i++) g.rect(-44.0 + i * 0.18, y2 + 1.75, 0.1, 0.11, ['#f3f1ea', '#c8372b', '#2d6fb5', '#e2b521', '#2f6b4a'][i]); K.fan(g, -45.0, y2 + 2.1, 0.22, 0, { guard: true }); g.rect(-42.4, y2 + 1.3, 0.12, 0.2, { fill: '#c8372b', stroke: INK, lw: 'hair' }); }
    partition(g, -42, y2, 1);
    // gym
    wallTint(g, -42, X1, y2, '#d7dcdc', '#2f3438');
    g.rect(-41.9, y2 + 0.2, 0.06, 2.0, '#cfe3ee'); g.rect(-41.85, y2 + 0.2, 0.9, 2.0, { fill: XS.col.alpha('#cfe3ee', 0.4) });      // mirror wall
    g.rect(-40.6, y2, 0.15, 2.2, { fill: '#4c5763', stroke: INK, lw: 'hair' }); for (i = 0; i < 8; i++) g.rect(-40.42, y2 + 0.15 + i * 0.09, 0.3, 0.07, { fill: '#2a2d33', stroke: INK, lw: 'hair' });    // weight stack
    g.rect(-39.9, y2, 1.8, 0.12, { fill: '#2a2d33', stroke: INK, lw: 'hair' }); g.rect(-38.3, y2 + 0.12, 0.22, 0.45, '#3a3d43');    // rowing machine rail
    g.line(-37.9, y2 + 2.5, -37.9, y2 + 2.0, { stroke: '#555', lw: 'fine' }); g.rrect(-38.08, y2 + 1.0, 0.36, 1.0, 0.15, { fill: '#a33a2a', stroke: INK, lw: 'fine' });   // punch bag
    strips(g, X0, X1, y2, 2.7);
  });

  /* =========================== A1 (+24): muster lobby, laundry, HVAC/water =========================== */
  var y1 = A[1];
  S.back({ z: -34, name: 'A1 muster lobby + laundry + HVAC', bbox: [X0, y1, X1, y1 + H] }, function (g) {
    var i, x;
    // muster lobby (temporary refuge)
    wallTint(g, X0, -49, y1, '#eef0ea', '#9aa3a8');
    for (i = 0; i < 2; i++) { g.rect(X0 + 0.3, y1 + 0.2 + i * 0.85, 1.4, 0.7, { fill: '#cfd3d0', stroke: INK, lw: 'hair' }); for (var k = 0; k < 4; k++) g.rect(X0 + 0.35 + k * 0.34, y1 + 0.25 + i * 0.85, 0.3, 0.55, { fill: C.orange, stroke: INK, lw: 'hair' }); }
    g.rect(X0 + 2.0, y1 + 1.1, 1.3, 1.0, { fill: '#f1ead6', stroke: INK, lw: 'fine' });            // muster board with T-cards
    if (g.px > 22) { for (i = 0; i < 30; i++) g.rect(X0 + 2.06 + (i % 10) * 0.12, y1 + 1.2 + Math.floor(i / 10) * 0.28, 0.09, 0.22, i % 6 ? '#f3f1ea' : '#e2b521'); g.text('LB1', X0 + 2.4, y1 + 2.03, { size: 0.08, fill: INK }); g.text('LB2', X0 + 3.0, y1 + 2.03, { size: 0.08, fill: INK }); }
    g.rect(X0 + 3.4, y1, 1.0, 2.0, { fill: '#c8372b', stroke: INK, lw: 'fine' });                 // fire-team locker: BA sets
    if (g.px > 20) for (i = 0; i < 4; i++) { g.rrect(X0 + 3.47 + i * 0.23, y1 + 0.9, 0.18, 0.6, 0.08, { fill: '#e2b521', stroke: INK, lw: 'hair' }); }
    partition(g, -49, y1, 1);
    // laundry: stacked washers and dryers
    wallTint(g, -49, -43, y1, '#e6eaea', '#8e9497');
    for (i = 0; i < 3; i++) for (var r2 = 0; r2 < 2; r2++) { x = -48.8 + i * 1.0; g.rect(x, y1 + r2 * 1.05, 0.9, 1.0, { fill: '#c9cfd2', stroke: INK, lw: 'fine' }); g.circle(x + 0.45, y1 + r2 * 1.05 + 0.48, 0.3, { fill: '#8fb1c2', stroke: INK, lw: 'fine' }); }
    K.table(g, -45.6, y1, 1.3, { h: 0.85, items: 'papers' });
    g.rect(-44.1, y1, 0.9, 1.2, { fill: XS.col.alpha('#9aa3a8', 0.3), stroke: '#7f8a8f', lw: 'fine' });   // wheeled cage of net bags
    for (i = 0; i < 5; i++) g.circle(-43.9 + (i % 3) * 0.25, y1 + 0.3 + Math.floor(i / 3) * 0.35, 0.16, { fill: ['#c8372b', '#2d6fb5', '#2f6b4a', '#e07a1f', '#d1a531'][i], stroke: INK, lw: 'hair' });
    partition(g, -43, y1, -1);
    // HVAC + water plant
    wallTint(g, -43, X1, y1, '#bcc4c8', '#7f8a8f');
    g.rect(-42.8, y1, 2.0, 1.6, { fill: '#9aa3a8', stroke: INK, lw: 'fine' }); g.shade(-42.8, y1, 2.0, 0.5, 0.15);   // air-handling unit
    g.rect(-42.8, y1 + 1.6, 0.8, 0.9, { fill: '#c3c9cc', stroke: INK, lw: 'fine' });                                    // duct riser
    K.tank(g, -40.6, y1, 1.0, 2.1, { round: 'v', level: 0.7, liquid: 'water', bands: 2 }); K.tank(g, -39.5, y1, 1.0, 2.1, { round: 'v', level: 0.55, liquid: 'water', bands: 2 });
    g.rect(-38.4, y1 + 0.3, 0.8, 0.35, { fill: '#e8ecee', stroke: INK, lw: 'hair' });                                   // UV steriliser
    if (g.px > 20) g.text('POTABLE', -40.1, y1 + 1.6, { size: 0.1, fill: '#2d6fb5' });
    strips(g, X0, X1, y1, 2.4, true);
  });
  // AHU fans and laundry drums turn (dynamic, LOD-gated)
  S.mid({ z: 30, name: 'A1 fans + drums', minPx: 14, bbox: [-49, y1, -40.8, y1 + 2.2] }, function (g, t) {
    K.fan(g, -41.8, y1 + 0.8, 0.5, t * 9, { guard: true, blades: 5 });
    for (var i = 0; i < 3; i++) { var a = t * (i === 1 ? 0 : 4.5) + i; for (var r2 = 0; r2 < 2; r2++) { var cx = -48.35 + i * 1.0, cy = y1 + r2 * 1.05 + 0.48; g.line(cx - 0.2 * cos(a + r2), cy - 0.2 * sin(a + r2), cx + 0.2 * cos(a + r2), cy + 0.2 * sin(a + r2), { stroke: '#5f7f90', lw: 'fine' }); g.circle(cx + 0.12 * cos(a * 1.3 + r2), cy + 0.12 * sin(a * 1.3 + r2), 0.08, ['#c8372b', '#2d6fb5'][r2]); } }
  });
  // cinema screen flicker, CCR screens, TV in the lounge
  S.fx({ z: 2, name: 'A4 cinema beam', minPx: 8, bbox: [X0, y4, -47.5, y4 + H] }, function (g, t) {
    var f = 0.07 + 0.04 * XS.noise(t * 3, 4);
    g.poly([-49.3, y4 + 2.22, X0 + 0.22, y4 + 2.1, X0 + 0.22, y4 + 0.6], { fill: '#fff7d8', alpha: f });
    g.rect(X0 + 0.12, y4 + 0.55, 0.1, 1.6, { fill: XS.col.mix('#8fb5d6', '#e8a060', 0.5 + 0.5 * XS.noise(t, 7)), alpha: 0.9 });
  });

  /* =========================== PEOPLE =========================== */
  var P = function (o) { return S.person(o); }, cos_ = R.cos;
  function hx(seed, over) { return cos_('HX', seed, over); }
  // A8 lounge: departing crew in survival suits
  var lx = -47.2;
  var i;
  if (0) (function (i) {
    var poses = ['sit', 'sit+read', 'sleep', 'sit', 'sit+drink', 'sit'];
    P({ costume: hx(30 + i), at: [lx + 1.15 + i * 0.5, y8], pose: poses[i] === 'sleep' ? 'sit' : poses[i], facing: i % 2 ? -1 : 1, role: 'Departing, end of a 14-day trip',
        note: i === 2 ? 'Asleep before the flight is even called' : i === 1 ? 'Reading a paperback he started on the flight out' : 'Waiting for flight 21A home' });
  })(i);
  P({ name: 'Moira Tennant', role: 'Helicopter administrator', costume: cos_('OF', 3, { top: '#ffffff', bottom: '#27365a' }), at: [-41.95, y8], z: 44, pose: 'write', facing: -1, note: 'Moving T-cards from ON BOARD to DEPARTED as people are weighed' });
  P({ role: 'Steward', costume: cos_('ST', 5), at: [-49.3, y8], pose: 'reach', facing: -1, note: 'Stripping the bunk in cabin 802 for the incoming man' });
  P({ role: 'Night-shift sleeper', costume: cos_('OF', 9, { top: '#3f6a8a' }), at: [-52.6, y8 + 0.62], pose: 'sleep', facing: 1, note: 'Asleep: he is on nights' });
  // A7 / A6 sleepers and the letter writer
  [7, 6].forEach(function (lv) {
    CAB.forEach(function (x, k) {
      if ((lv === 7 && k === 2) || (lv === 6 && k === 1)) return;
      P({ role: 'Night-shift sleeper', costume: cos_('OF', lv * 10 + k), at: [x + 1.15, A[lv] + 0.62], pose: 'sleep', facing: 1, note: 'Asleep: on the 19:00 to 07:00 shift, so this is his night', minPx: 3 });
    });
  });
  P({ name: 'Gary Fullerton', role: 'Night-shift production technician (off duty)', costume: cos_('OF', 71, { top: '#5a6b7a' }), at: [-44.1, A[7]], pose: 'sit+write', facing: 1, note: 'Writing a letter home at the desk in cabin 703' });
  P({ role: 'Steward', costume: cos_('ST', 61), at: [-49.6, A[6]], pose: 'push', facing: 1, note: 'Vacuuming the corridor outside cabin 602', prop: undefined });
  // A5
  P({ name: 'Ruth Kerr', role: 'Platform medic', costume: XS.costume.doctor(4, { top: '#ffffff', bottom: '#27365a' }), at: [-50.85, y5], pose: 'inspect', facing: -1, note: 'Cleaning and dressing a rigger\'s cut hand' });
  P({ name: 'Alasdair Munro', role: 'Offshore installation manager (OIM)', costume: cos_('OF', 12, { top: '#a9c8e0', bottom: '#4a4f5a', glasses: true }), at: [-47.8, y5], pose: 'inspect', facing: 1, note: 'Going over the week\'s work plan on the general-arrangement drawing' });
  P({ role: 'Safety officer', costume: cos_('OF', 14, { top: '#f3f1ea', bottom: '#f3f1ea', garment: 'overalls', garmentColor: '#f3f1ea' }), at: [-46.8, y5], pose: 'point', facing: -1, note: 'Discussing the muster drill planned for this afternoon' });
  P({ name: 'Colin Baird', role: 'Radio operator', costume: cos_('OF', 15, { top: '#d8dde2', hat: 'headset' }), at: [-44.6, y5], pose: 'sit+type', facing: -1, note: 'Talking to the inbound helicopter: "21A, deck is green, winds 240 at 15"' });
  P({ role: 'Control-room operator', costume: cos_('OF', 16, { top: '#27365a', bottom: '#3a3f4a' }), at: [-41.15, y5], pose: 'sit+type', facing: -1, note: 'Watching separator levels on the DCS screens' });
  P({ role: 'Control-room operator', costume: cos_('OF', 17, { top: '#27365a', bottom: '#3a3f4a' }), at: [-38.75, y5], pose: 'sit+type', facing: -1, note: 'Acknowledging a high-level alarm on the test separator' });
  P({ name: 'Ian Strachan', role: 'Operations supervisor', costume: cos_('OF', 18, { top: '#c9d6e0', bottom: '#3a3f4a' }), at: [-40.05, y5], pose: 'drink', facing: -1, z: 49, note: 'Standing behind the operators with a mug of tea' });
  // A4
  P({ role: 'Night-shift man, can\'t sleep', costume: cos_('OF', 21, { top: '#2f3f6a', bottom: '#2f3f6a' }), at: [-51.0, y4 + 0.18], pose: 'sit', facing: -1, note: 'Watching an action film in the cinema' });
  P({ role: 'Night-shift man, can\'t sleep', costume: cos_('OF', 22, { top: '#5a2a2a', bottom: '#2a2a3a' }), at: [-48.25, y4 + 0.54], pose: 'sit+drink', facing: -1, note: 'Watching an action film with a can of juice' });
  P({ role: 'Off-shift roustabout', costume: cos_('OF', 23, { top: '#e8e6df', bottom: '#3a4f7a' }), at: [-43.6, y4], pose: 'aim', facing: -1, prop: 'none', note: 'Potting a red on the snooker table: a fixed platform does not roll' });
  P({ role: 'Off-shift mechanic', costume: cos_('OF', 24, { top: '#6a8a5a', bottom: '#3a4f7a' }), at: [-40.1, y4], pose: 'phone', facing: 1, note: 'Phoning home from the booth, forehead against the glass' });
  // A3 mess + galley
  var diners = ['DR', 'PR', 'MT', 'DK', 'PR', 'CN', 'DR', 'MT', 'OF', 'DK'];
  [-52.5, -50.4, -48.3, -46.2].forEach(function (tx, k) {
    for (var j = -1; j <= 1; j += 2) { var n = k * 2 + (j > 0 ? 1 : 0); if (n >= diners.length || (k === 1 && j < 0) || (k === 3 && j > 0)) continue;
      var cd = diners[n], cst = cd === 'OF' ? cos_('OF', 80 + n) : cos_(cd, 80 + n, { hat: 'none' });
      P({ costume: cst, at: [tx + j * 0.65, y3], pose: n === 5 ? 'sit+read' : n === 2 ? 'sit+listen' : n === 7 ? 'sit+point' : n % 3 === 0 ? 'sit+drink' : n % 3 === 1 ? 'sit+eat' : 'sit+talk', facing: n === 4 ? j : -j, role: 'Lunch: ' + ({ DR: 'drill crew', PR: 'production', MT: 'maintenance', DK: 'deck crew', CN: 'contractor', OF: 'office' })[cd],
         note: n === 5 ? 'Reading Tuesday\'s Press and Journal: the papers arrive on the helicopter, a day late' : ['Steak pie and chips, then the sponge', 'Talking about the football', 'Twenty minutes before going back out', 'Arguing about the fantasy league'][n % 4] });
    }
  });
  P({ role: 'Steward', costume: cos_('ST', 91), at: [-44.55, y3], pose: 'carryStand', carry: 'tray', facing: -1, z: 45, note: 'Bringing a tray of clean mugs out from the servery' });
  P({ role: 'Lunch: deck crew', costume: cos_('DK', 99, { hat: 'none' }), at: [-49.35, y3], pose: 'carryStand', carry: 'tray', facing: -1, note: 'Looking for a seat with a tray of steak pie' });
  P({ name: 'Davie Cruickshank', role: 'Chef', costume: XS.costume.chef(3, {}), at: [-43.7, y3], pose: 'stir', facing: -1, note: 'Plating steak pie at the pass' });
  P({ role: 'Cook', costume: XS.costume.chef(5, { hat: 'cap', hatColor: '#ffffff', bottom: '#5a6f9a' }), at: [-42.7, y3], pose: 'stir', facing: 1, note: 'Stirring curry on the electric range: no naked flames offshore' });
  P({ role: 'Cook', costume: XS.costume.chef(6, { hat: 'cap', hatColor: '#ffffff', bottom: '#5a6f9a' }), at: [-41.6, y3], pose: 'inspect', facing: -1, note: 'Lifting the fryer basket of haddock' });
  P({ role: 'Baker', costume: XS.costume.chef(7, {}), at: [-40.0, y3], pose: 'hammer', prop: 'none', facing: 1, note: 'Kneading tomorrow\'s bread at the bakery bench' });
  P({ role: 'Camp boss (catering manager)', costume: cos_('OF', 92, { top: '#ffffff', bottom: '#27365a' }), at: [-38.0, y3], pose: 'write', facing: 1, note: 'Checking the freezer temperature log: -20 degrees C' });
  // A2
  P({ role: 'Roughneck, starting his shift', costume: cos_('DR', 101, { hat: 'none' }), at: [-52.4, y2], pose: 'strap', facing: 1, note: 'Hopping into a red coverall' });
  P({ role: 'Rigger', costume: cos_('CN', 102, { hat: 'none' }), at: [-50.6, y2], pose: 'sit', facing: 1, note: 'Lacing his rigger boots on the bench' });
  P({ role: 'Deck crew', costume: cos_('DK', 103, { hat: 'none' }), at: [-48.6, y2], pose: 'inspect', facing: -1, note: 'Looking in his locker for a dry pair of gloves' });
  P({ role: 'Roustabout on a break', costume: cos_('DK', 104, { hat: 'none' }), at: [-44.3, y2], pose: 'sit+drink', facing: -1, note: 'Feet up in the tea shack with a three-day-old paper' });
  P({ role: 'Off-shift electrician', costume: cos_('OF', 105, { top: '#c8372b', bottom: '#2a2a3a' }), at: [-38.9, y2], pose: function (t) { return { pose: 'row', u: t, prop: 'none' }; }, facing: 1, note: 'On the rowing machine' });
  // A1
  P({ role: 'Steward', costume: cos_('ST', 111), at: [-47.8, y1], pose: 'reach', facing: -1, note: 'Loading coveralls into a washer-extractor' });
  P({ role: 'Steward', costume: cos_('ST', 112), at: [-45.0, y1], pose: 'write', facing: 1, note: 'Folding clean coveralls into numbered net bags' });
  P({ role: 'HVAC technician', costume: cos_('CN', 113), at: [-41.1, y1], pose: 'reach', facing: -1, note: 'Changing a filter panel on the air-handling unit' });
  // stair core: one up, one down (walkers on the stairs)
  function coreRoute(lv0, lv1) { var r = [[-37.0, A[lv0]]], l; for (l = lv0; l < lv1; l++) { r.push([-37.2, A[l]]); r.push([-35.0, A[l] + 1.75]); r.push([-37.2, A[l] + 3.5]); } return r; }
  S.walker({ role: 'Mechanic', costume: cos_('MT', 121, { hat: 'none' }), carry: 'toolbox', route: coreRoute(1, 5), mode: 'pingpong', speed: 1.1, stops: [{ i: 0, dur: 6, pose: 'stand', note: 'Holding the airlock door' }], note: 'Going up the stair core with his hard hat in hand' });
  S.walker({ role: 'Production technician', costume: cos_('PR', 122), route: coreRoute(3, 8).reverse(), mode: 'pingpong', speed: 1.0, offset: 20, note: 'Coming down the stairs pulling on his gloves' });
});
