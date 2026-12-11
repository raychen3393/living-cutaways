/* ISS part — view A–A, Russian segment interiors and fittings: Z01 Progress, Z02–Z05 Zvezda, Z06 Poisk + Progress 2,
   Z07–Z08 Nauka, Z09 Prichal, Z10 Zarya, Z11 Rassvet + Soyuz, Z12 PMA-1.  All static (BACK). World = (X, H). */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, TAU = XS.TAU, C = XS.costume;
  function R(g, x, y, w, h, f, lw) { g.rect(x, y, w, h, { fill: f, stroke: INK, lw: lw || 'fine' }); }
  function tank(g, x, y, r, col) { g.circle(x, y, r, { fill: col, stroke: INK, lw: 'fine' }); g.arc(x, y, r * 0.72, 1.9, 3.4, { stroke: '#fff', lw: 'fine', alpha: 0.6 }); if (g.px > 20) g.line(x - r, y, x + r, y, { stroke: INK, lw: 'hair' }); }
  function ptank(g, x, y, r, col, what) { g.circle(x, y, r, { fill: col, stroke: INK, lw: 'fine' }); g.line(x - r, y, x + r, y, { stroke: '#9aa0ac', lw: 'fine' }); g.ellipse(x, y, r * 0.25, r, { stroke: '#b7bcc6', lw: 'hair' }); g.arc(x, y, r * 0.72, 1.9, 3.0, { stroke: '#fff', lw: 'fine', alpha: 0.8 }); if (g.px > 50) g.text(what, x, y - r * 0.45, { size: 0.07, fill: '#5a606c', align: 'center', minPx: 6 }); }
  /* Progress transfer lines in local coords (tail 0 .. nose 7.2): fuel, oxidiser, water to the docking ring */
  G.progLines = [{ pts: [[2.85, 0.95], [3.0, 1.0], [6.0, 1.0], [6.95, 0.62]], col: '#b08a3a', k: 'f' }, { pts: [[3.75, 0.95], [4.0, 0.96], [6.0, 0.94], [6.95, 0.52]], col: '#7a9a6a', k: 'o' }, { pts: [[3.6, -0.9], [4.0, -0.98], [6.0, -0.98], [6.95, -0.55]], col: P.water, k: 'w' }];
  function port(g, x, y, r) { g.circle(x, y, r + 0.05, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); g.circle(x, y, r, { fill: '#7fc0ea', stroke: INK, lw: 'hair' }); if (g.px > 30) g.arc(x, y, r * 0.6, 0.6, 2.2, { stroke: '#fff', lw: 'hair' }); }
  function velcro(g, x, y, w, vert) { if (g.px > 24) g.rect(x, y, vert ? 0.04 : w, vert ? w : 0.04, { fill: '#7a5a3a' }); }
  function duct(g, pts) { K.bar(g, pts, 0.15, '#aab0ba', { join: 'round' }); if (g.px > 30) g.polyline(pts, { stroke: '#7f8794', lw: 'hair', dash: [2, 3] }); }
  function suit(g, x, y, col, stripe, rot) { K.person(g, x, y, { costume: C.astronautEVA(3, { garmentColor: col, top: col, bottom: col, hatColor: col, packColor: col, stripe: stripe }), pose: 'stand', facing: 1, rot: rot || 0, seed: 3 }); }
  function ruRoom(g, x0, x1, fl, ce, rIn) {   // floor/ceiling equipment zones in section
    g.rect(x0, -rIn, x1 - x0, rIn + fl, { fill: P.ruFloor }); g.rect(x0, ce, x1 - x0, rIn - ce, { fill: P.ruCeil });
    g.line(x0, fl, x1, fl, { stroke: INK, lw: 'obj' }); g.line(x0, ce, x1, ce, { stroke: INK, lw: 'obj' }); g.shade(x0, ce - 0.15, x1 - x0, 0.15, 0.14);
  }
  /* Progress interior, drawn in a local frame: nose toward +s. used twice (aft port, and nose-down on Poisk) */
  function progressIn(g, closed) {
    // local coords: s 0 (tail) .. 7.2 (nose); r +-.  cargo 4.26..6.96, tanks 2.26..4.26, service 0..2.26
    g.rect(2.3, -1.04, 1.96, 2.08, { fill: '#59607a' }); g.rect(0.06, -1.3, 2.2, 2.6, { fill: '#6b7288' });
    /* refuelling compartment (unpressurised): propellant spheres (fuel, oxidiser) and the water tanks, pale with weld bands;
       their lines run forward outside the cargo hold to the docking ring, where they couple to the station */
    ptank(g, 2.85, 0.5, 0.45, '#dfe1e4', 'fuel'); ptank(g, 3.75, 0.5, 0.45, '#cfd3d9', 'oxidiser'); ptank(g, 2.8, -0.55, 0.35, '#eef0f2', 'water'); ptank(g, 3.6, -0.55, 0.35, '#eef0f2', 'water');
    [0, 1, 2].forEach(function (i) { g.circle(2.55 + i * 0.3, -0.02, 0.08, { fill: '#9aa0ac', stroke: INK, lw: 'hair' }); });

    R(g, 0.5, 0.2, 0.8, 0.7, '#8d93a0'); R(g, 1.4, 0.3, 0.6, 0.5, '#b7bcc6'); R(g, 0.6, -1.0, 0.9, 0.6, '#9aa0ac'); R(g, 1.6, -0.9, 0.5, 0.8, '#7f8794');
    g.poly([0.06, -0.14, -0.34, -0.3, -0.34, 0.3, 0.06, 0.14], { fill: '#3a3f52', stroke: INK, lw: 'fine' });   // main engine bell
    if (g.px > 16) K.rack(g, 0.3, -0.25, 0.5, 0.4, { seed: 5 });
    // cargo hold: shelves of bags round the wall
    g.rect(4.3, -1.03, 2.6, 2.06, { fill: '#f1efe6' }); G.bags(g, 4.36, 0.42, 2.3, 0.6, 31, { bw: 0.46, bh: 0.3 }); G.bags(g, 4.36, -1.0, 2.3, 0.6, 32, { bw: 0.46, bh: 0.3 });
    if (g.px > 12) { for (var i = 0; i < 5; i++) g.ellipse(4.6 + i * 0.3, -0.32, 0.13, 0.08, { fill: '#9aa6b4', stroke: INK, lw: 'hair' }); g.circle(6.4, 0.2, 0.06, { fill: '#fffbe0', stroke: INK, lw: 'hair' }); }
    if (g.px > 40) { g.rect(6.0, -0.2, 0.3, 0.34, { fill: '#fff', stroke: INK, lw: 'hair', alpha: 0.7 }); [0, 1, 2, 3, 4].forEach(function (i) { g.circle(6.06 + (i % 3) * 0.09, -0.12 + (i > 2 ? 0.1 : 0), 0.04, { fill: i % 2 ? '#ef8a2e' : '#c8402f' }); }); }
    G.progLines.forEach(function (L) { g.polyline(L.pts, { stroke: L.col, lwWorld: 0.035, minLw: 0.8 }); });
    // docking probe folded back beside the hatch
    K.bar(g, [[6.75, 0.25], [7.1, 0.0]], 0.07, 'steel'); g.circle(7.12, 0, 0.07, { fill: '#c9cdd6', stroke: INK, lw: 'hair' });
    if (closed) g.rect(6.94, -0.4, 0.08, 0.8, { fill: '#3a3f52', stroke: INK, lw: 'fine' });
  }
  /* ---------------- Z01 Progress (aft) ---------------- */
  S.back({ z: -30, name: 'Z01 progress', bbox: [-38, -5.5, -30.2, 5.5] }, function (g) {
    // solar wings (stand vertical in this view)
    [1, -1].forEach(function (s) { g.rect(-36.65, s > 0 ? 1.4 : -5.3, 1.3, 3.9, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' }); if (g.px > 10) for (var i = 1; i < 6; i++) g.line(-36.65, s * (1.4 + i * 0.65), -35.35, s * (1.4 + i * 0.65), { stroke: P.cellGrid, lw: 'hair' }); });
    g.push().translate(-37.46, 0); progressIn(g, false); g.pop();
    if (g.px > 9) { [1.36, 0.9, -0.9, -1.36].forEach(function (y) { g.poly([-37.3, y - 0.06, -37.5, y - 0.1, -37.5, y + 0.1, -37.3, y + 0.06], { fill: '#3a3f52', stroke: INK, lw: 'hair' }); }); K.dish(g, -31.4, 1.5, 0.2, { angle: 1.2 }); g.line(-34.5, 1.15, -34.9, 2.2, { stroke: P.pgSkin, lw: 'fine' }); }
  });
  /* ---------------- Z02 Zvezda transfer chamber + engine bay ---------------- */
  S.back({ z: -45, name: 'Z02 engine bay', bbox: [-30.6, -2.3, -28.3, 3.8] }, function (g) {
    g.poly([-30.05, 1.0, -30.05, 1.55, -29.6, 2.05, -28.4, 2.05, -28.4, -2.05, -29.6, -2.05, -30.05, -1.55, -30.05, -1.0], { fill: '#4a5068', stroke: P.ruSkin, lw: 'obj' });
    [1, -1].forEach(function (s) {
      ptank(g, -29.2, s * 1.55, 0.375, '#dfe1e4', 'fuel'); ptank(g, -28.8, s * 1.5, 0.3, '#cfd3d9', 'ox.'); g.circle(-29.65, s * 1.3, 0.14, { fill: '#c9cdd6', stroke: INK, lw: 'hair' });
      g.poly([-30.0, s * 1.5 - 0.1, -30.42, s * 1.5 - 0.23, -30.42, s * 1.5 + 0.23, -30.0, s * 1.5 + 0.1], { fill: '#3a3f52', stroke: INK, lw: 'fine' });   // main engine bell 3,070 N
      if (g.px > 12) { for (var i = 0; i < 5; i++) g.rect(-29.95 + i * 0.09, s > 0 ? 2.05 : -2.13, 0.05, 0.08, { fill: '#3a3f52' }); K.pipe(g, [[-29.2, s * 1.2], [-29.9, s * 1.2], [-30.0, s * 1.45]], 0.04, { color: 'white' }); }
    });
    K.dish(g, -29.0, 3.4, 0.35, { angle: 1.9 }); g.line(-29.0, 2.05, -29.0, 3.3, { stroke: P.ruSkin, lw: 'obj' });   // Lira
    if (g.px > 10) { K.dish(g, -30.2, 1.75, 0.2, { angle: 2.6 }); K.dish(g, -30.2, -1.75, 0.2, { angle: -2.6 }); g.line(-30.1, 1.6, -30.6, 2.2, { stroke: P.ruSkin, lw: 'fine' }); }
  });
  S.back({ z: -30, name: 'Z02 tunnel', bbox: [-30.3, -1.0, -28.3, 1.0] }, function (g) {
    g.rect(-30.2, -0.95, 1.8, 1.9, { fill: '#aab89a' }); g.shade(-30.2, 0.75, 1.8, 0.2, 0.15);
    duct(g, [[-31.5, 0.3], [-30.4, 0.25], [-29.6, 0.5], [-28.6, 0.3], [-27.9, 0.45]]);
    G.bag(g, -29.5, -0.6, 0.5, 0.4, 0.2, '#b9bcc0'); G.bag(g, -29.0, -0.68, 0.5, 0.36, -0.1, '#b9bcc0'); G.bag(g, -29.75, 0.7, 0.4, 0.3, 0.3);
    G.leaf(g, -30.2, -0.42, 0.8, -1.2); G.leaf(g, -28.46, 0.42, 0.8, 2.0);
    if (g.px > 30) { g.rect(-29.3, 0.6, 0.4, 0.25, { fill: 'none', stroke: '#7f8794', lw: 'hair' }); g.rect(-29.25, 0.65, 0.1, 0.12, { fill: '#c8332b' }); g.rect(-29.1, 0.63, 0.1, 0.12, { fill: '#c8332b' }); }
  });
  /* ---------------- Z03 Zvezda living quarters ---------------- */
  S.back({ z: -30, name: 'Z03 living', bbox: [-28.4, -2.1, -24.0, 2.1] }, function (g) {
    var fl = -1.0, ce = 1.15; ruRoom(g, -28.36, -24.0, fl, ce, 2.0);
    // under floor: lockers, treadmill pit; above ceiling: fans, ducts
    for (var i = 0; i < 4; i++) R(g, -26.2 + i * 0.55, -1.75, 0.5, 0.7, '#9a7458', 'hair');
    R(g, -28.2, 1.3, 1.0, 0.5, '#b7bcc6'); R(g, -26.9, 1.3, 1.6, 0.4, '#c9cdd6'); if (g.px > 14) { K.fan(g, -27.7, 1.55, 0.2, g.t * 0, { blades: 4 }); K.pipe(g, [[-25.2, 1.5], [-24.1, 1.5]], 0.12, { color: 'white' }); }
    // toilet cabin (far wall)
    R(g, -28.35, fl, 0.85, 1.9, '#d9d6c2'); g.rect(-28.3, fl + 0.05, 0.4, 1.8, { fill: '#8a8f7a' });
    if (g.px > 16) { g.poly([-28.2, fl + 0.5, -27.98, fl + 0.5, -28.03, fl + 0.8, -28.15, fl + 0.8], { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.quad(-28.0, fl + 0.9, -27.8, fl + 1.3, -28.1, fl + 1.5, { stroke: '#9aa0ac', lw: 'fine' }); g.circle(-28.1, fl + 1.5, 0.05, { fill: P.urine, stroke: INK, lw: 'hair' }); g.rect(-27.8, fl + 1.6, 0.2, 0.12, { fill: '#7f8794', stroke: INK, lw: 'hair' }); }
    // sleep cabin (kayuta)
    R(g, -27.45, fl + 0.1, 0.9, 1.9, '#d9d6c2'); g.rect(-27.3, fl + 0.3, 0.6, 1.5, { fill: '#6b5d4a' });
    g.rrect(-27.22, fl + 0.4, 0.34, 1.2, 0.12, { fill: '#5f7fae', stroke: INK, lw: 'hair' }); port(g, -26.82, 0.6, 0.115);
    if (g.px > 30) { g.rect(-26.85, 0.1, 0.12, 0.1, { fill: '#f4e9c8', stroke: INK, lw: 'hair' }); g.rect(-26.85, -0.1, 0.12, 0.1, { fill: '#cfe3f2', stroke: INK, lw: 'hair' }); G.laptop(g, -26.9, -0.5, 0, 2); }
    // treadmill BD-2 let into the floor
    g.rect(-27.5, fl - 0.28, 1.1, 0.28, { fill: '#4a5068', stroke: INK, lw: 'fine' }); g.circle(-27.42, fl - 0.1, 0.09, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.circle(-26.48, fl - 0.1, 0.09, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    [-27.45, -27.1, -26.75, -26.45].forEach(function (x) { g.rect(x - 0.04, fl - 0.4, 0.08, 0.12, { fill: '#c8332b', stroke: INK, lw: 'hair' }); });
    // galley table
    g.rect(-26.2, -0.2, 0.95, 0.06, { fill: '#d8c9a0', stroke: INK, lw: 'fine' }); g.rect(-25.8, fl, 0.12, 0.8, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); R(g, -26.15, fl, 0.5, 0.55, '#e9e7df'); R(g, -25.55, fl, 0.3, 0.45, '#c9b98a');
    if (g.px > 22) { g.circle(-25.95, -0.17, 0.05, { fill: '#3a3f52' }); g.circle(-25.75, -0.17, 0.05, { fill: '#3a3f52' }); g.line(-26.2, -0.1, -25.25, -0.1, { stroke: '#c8332b', lw: 'hair' }); g.rect(-25.6, -0.14, 0.09, 0.06, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.rect(-25.45, -0.14, 0.05, 0.12, { fill: '#f0c64a', stroke: INK, lw: 'hair' }); }
    // water dispenser, VELO, guitar, portholes, icon board
    R(g, -25.15, 0.0, 0.3, 0.45, '#d6d8dc'); if (g.px > 20) { g.circle(-25.07, 0.2, 0.03, { fill: '#c8332b' }); g.circle(-24.95, 0.2, 0.03, { fill: '#f0a04a' }); }
    K.bar(g, [[-24.95, fl], [-24.75, fl + 0.5], [-24.3, fl + 0.5]], 0.05, 'steel'); g.rect(-24.35, fl + 0.5, 0.08, 0.5, { fill: '#3a3f52', stroke: INK, lw: 'hair' });
    [-27.6, -26.2, -25.0].forEach(function (x) { port(g, x, 0.6, 0.115); });
    R(g, -25.95, 0.8, 0.5, 0.3, '#f4e9c8', 'hair'); if (g.px > 30) { [0, 1, 2].forEach(function (i) { g.rect(-25.92 + i * 0.16, 0.84, 0.12, 0.2, { fill: ['#c9a23f', '#cfe3f2', '#e8c9a8'][i], stroke: INK, lw: 'hair' }); }); }
    if (g.px > 18) { g.ellipse(-24.5, 0.35, 0.13, 0.17, { fill: '#b9773a', stroke: INK, lw: 'hair' }); g.rect(-24.52, 0.5, 0.04, 0.4, { fill: '#5a3a22' }); g.circle(-24.5, 0.35, 0.04, { fill: '#3a2414' }); }
    G.lum(g, -27.0, ce - 0.06, 0.9); G.lum(g, -25.4, ce - 0.06, 0.9);
    velcro(g, -26.5, 0.3, 0.4); velcro(g, -24.9, -0.4, 0.3);
  });
  /* ---------------- Z04 central post and small-diameter section ---------------- */
  S.back({ z: -30, name: 'Z04 post', bbox: [-24.0, -2.1, -19.5, 2.1] }, function (g) {
    g.poly([-24, -2.0, -22.9, -1.38, -19.52, -1.38, -19.52, -1.0, -24, -1.0], { fill: P.ruFloor }); g.poly([-24, 2.0, -22.9, 1.38, -19.52, 1.38, -19.52, 1.0, -24, 1.0], { fill: P.ruCeil });
    g.line(-24, -1.0, -19.52, -1.0, { stroke: INK, lw: 'obj' }); g.line(-24, 1.0, -19.52, 1.0, { stroke: INK, lw: 'obj' }); g.shade(-24, 0.85, 4.48, 0.15, 0.14);
    // command post console
    g.poly([-23.85, -1.0, -22.75, -1.0, -22.75, -0.25, -23.3, 0.05, -23.85, 0.05], { fill: '#7f8c9a', stroke: INK, lw: 'fine' });
    K.screen(g, -23.75, -0.2, 0.4, 0.22, { kind: 'text', seed: 4 }); K.screen(g, -23.3, -0.5, 0.42, 0.24, { kind: 'graph', seed: 7 });
    if (g.px > 18) { g.rect(-23.6, 0.05, 0.06, 0.16, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(-23.05, -0.12, 0.06, 0.16, { fill: '#2c3040', stroke: INK, lw: 'hair' }); for (var i = 0; i < 8; i++) g.circle(-23.78 + i * 0.07, -0.34, 0.015, { fill: i % 3 ? '#5ad07a' : '#f0c64a' }); G.laptop(g, -22.95, 0.45, 0.3, 1); G.laptop(g, -23.6, 0.55, -0.2, 2); }
    g.rect(-23.5, -1.3, 0.2, 0.3, { fill: '#3a3f52', stroke: INK, lw: 'hair' });   // optical sight in the floor
    // Elektron, Vozdukh, SRV-K on the far wall
    g.rrect(-22.4, 0.1, 0.8, 0.45, 0.2, { fill: '#7f93b0', stroke: INK, lw: 'fine' }); R(g, -22.3, -0.25, 0.3, 0.25, '#c9cdd6', 'hair'); g.line(-22.0, 0.55, -22.0, 1.0, { stroke: '#7f8794', lw: 'fine' });
    R(g, -21.4, -0.05, 0.8, 0.6, '#b7bcc6'); [0, 1, 2].forEach(function (i) { g.circle(-21.22 + i * 0.22, 0.3, 0.09, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }); g.line(-21.0, 0.55, -21.0, 1.0, { stroke: '#7f8794', lw: 'fine' });
    R(g, -20.4, -0.5, 0.6, 1.0, '#d6d8dc'); [0, 1, 2, 3].forEach(function (i) { g.rect(-20.33 + i * 0.13, -0.4, 0.09, 0.7, { fill: '#9fd0ee', stroke: INK, lw: 'hair' }); });
    R(g, -21.9, 1.05, 0.9, 0.3, '#b7bcc6', 'hair'); for (var j = 0; j < 5; j++) R(g, -22.6 + j * 0.6, -1.36, 0.55, 0.34, '#9a7458', 'hair');
    port(g, -21.6, 0.75, 0.1); port(g, -20.4, 0.75, 0.1);
    G.hatchRound(g, -24.0 + 0.0, 0, 0, true);
    if (g.px > 26) { g.rect(-20.9, -0.5, 0.16, 0.22, { fill: '#fff', stroke: INK, lw: 'hair' }); g.line(-20.8, -0.28, -20.75, -0.1, { stroke: '#c8332b', lw: 'hair' }); g.rect(-19.9, 0.6, 0.1, 0.2, { fill: '#2c3040', stroke: INK, lw: 'hair' }); }
    G.lum(g, -22.2, 0.94, 0.9); G.lum(g, -20.6, 0.94, 0.9);
  });
  /* ---------------- Z05 transfer compartment ---------------- */
  S.back({ z: -30, name: 'Z05 node', bbox: [-19.5, -1.1, -17.2, 1.1] }, function (g) {
    G.bag(g, -19.05, 0.55, 0.4, 0.3, 0.5); G.bag(g, -17.75, 0.55, 0.4, 0.3, -0.5); G.bag(g, -19.05, -0.6, 0.4, 0.3, -0.5); G.bag(g, -17.75, -0.6, 0.4, 0.3, 0.4);
    duct(g, [[-19.9, 0.25], [-18.9, 0.2], [-18.6, 0.6], [-18.62, 1.6]]); duct(g, [[-18.2, -1.6], [-18.15, -0.4], [-17.6, -0.25], [-16.6, -0.3]]);
    if (g.px > 22) { g.rrect(-18.05, 0.15, 0.1, 0.4, 0.04, { fill: '#c8332b', stroke: INK, lw: 'hair' }); g.rect(-18.9, -0.25, 0.2, 0.16, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }
    G.leaf(g, -19.44, -0.42, 0.8, -1.9); G.leaf(g, -17.2, 0.42, 0.8, 1.9); G.leaf(g, -18.8, 1.02, 0.8, 0.5); G.leaf(g, -18.0, -1.02, 0.8, 3.6);
  });
  /* ---------------- Z06 Poisk + Progress 2 ---------------- */
  S.back({ z: -30, name: 'Z06 poisk', bbox: [-24, 1.0, -13, 13] }, function (g) {
    g.rect(-19.62, 1.5, 2.44, 3.2, { fill: P.ruWall }); g.rect(-19.62, 1.5, 0.3, 3.2, { fill: '#b7bca0' }); g.rect(-17.48, 1.5, 0.3, 3.2, { fill: '#b7bca0' });
    G.hatchRound(g, -18.4, 3.1, 0.5, false);
    suit(g, -19.0, 2.0, '#d9cba8', '#3d6fb0'); suit(g, -17.75, 2.0, '#d9cba8', '#c8332b');
    R(g, -18.75, 4.1, 0.7, 0.4, '#b7bcc6'); K.gauge(g, -18.2, 4.3, 0.08, 0.7, {}); if (g.px > 20) { g.quad(-18.7, 4.1, -19.0, 3.6, -19.0, 3.2, { stroke: '#3d6fb0', lw: 'fine' }); g.quad(-18.1, 4.1, -17.8, 3.7, -17.8, 3.3, { stroke: '#c8332b', lw: 'fine' }); }
    if (g.px > 14) for (var i = 0; i < 4; i++) g.rect(-17.08, 3.2 + i * 0.2, 0.08, 0.15, { fill: ['#d3a53a', '#8d93a0', '#e9e7df', '#7f93b0'][i], stroke: INK, lw: 'hair' });
    // Progress 2, nose down: local s axis mapped to world y
    g.rect(-23.7, 9.75, 4.0, 1.3, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' }); g.rect(-17.1, 9.75, 4.0, 1.3, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' });
    g.push().translate(-18.4, 12.35).rotate(-Math.PI / 2); progressIn(g, true); g.pop();
  });
  S.mid({ z: 12, name: 'progress flows', bbox: [-37.6, -1.2, -30, 1.2], minPx: 12 }, function (g) {
    var rb = S.actionRunning('reboost'); if (!rb && G.block(S) !== 2) return;
    g.push().translate(-37.46, 0);
    G.progLines.forEach(function (L) { if (rb && L.k === 'w') return; if (!rb && L.k !== 'w') return; var pts = rb ? L.pts.slice().reverse() : L.pts; G.flow(g, pts, rb ? '#f0c64a' : P.water, 0.05, rb ? 1.2 : 0.5, { minPx: 12 }); });
    if (rb) G.flow(g, [[2.85, 0.5], [1.4, 0.3], [0.3, 0.1], [0.05, 0]], '#f0c64a', 0.05, 1.2, { minPx: 12 });
    g.pop();
  });
  /* ---------------- Z07 + Z08 Nauka ---------------- */
  S.back({ z: -30, name: 'Z07 nauka lab', bbox: [-20.5, -7.0, -16.3, -1.4] }, function (g) {
    var xl = -19.05, xr = -17.75;
    g.rect(-20.38, -7.0, 1.33, 4.6, { fill: '#b7bca0', stroke: INK, lw: 'fine' }); g.rect(xr, -7.0, 1.33, 4.6, { fill: '#b7bca0', stroke: INK, lw: 'fine' });
    for (var i = 0; i < 5; i++) { R(g, -20.3, -6.9 + i * 0.9, 1.15, 0.82, '#dcdccb', 'hair'); if (g.px > 40) g.text('N-' + (i + 1), -19.7, -6.5 + i * 0.9, { size: 0.12, fill: '#55604f', align: 'center', font: 'mono' }); if (g.px > 16) g.circle(-19.25, -6.5 + i * 0.9, 0.04, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }
    K.tank(g, -17.5, -4.6, 0.5, 1.2, { round: 'v', level: 0.6, color: 'steel' }); if (g.px > 12) K.fan(g, -16.85, -5.6, 0.22, 0, { blades: 4 }); R(g, -17.65, -6.9, 1.1, 0.9, '#c9cdd6', 'hair'); R(g, -17.65, -3.2, 1.1, 0.7, '#c9cdd6', 'hair');
    // far wall
    R(g, -18.8, -3.1, 0.8, 0.6, '#d6d8dc'); g.rect(-18.72, -3.0, 0.64, 0.36, { fill: '#bfe0f0', stroke: INK, lw: 'hair' }); g.circle(-18.55, -2.95, 0.07, { fill: '#2c3040' }); g.circle(-18.25, -2.95, 0.07, { fill: '#2c3040' });
    R(g, -18.7, -4.1, 0.6, 0.5, '#e9e7df'); g.circle(-18.4, -3.85, 0.15, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    port(g, -18.4, -5.0, 0.213); if (g.px > 18) { g.rect(-18.5, -5.5, 0.2, 0.18, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(-18.46, -5.32, 0.12, 0.12, { fill: '#555b6e' }); }
    R(g, -18.8, -6.5, 0.8, 0.5, '#7f8c9a'); K.screen(g, -18.72, -6.3, 0.4, 0.24, { kind: 'lines', seed: 9 }); if (g.px > 20) { g.rect(-18.25, -6.4, 0.05, 0.14, { fill: '#2c3040' }); g.rect(-18.12, -6.4, 0.05, 0.14, { fill: '#2c3040' }); }
    g.rect(-19.0, -2.4, 1.25, 0.9, { fill: P.ruWall }); G.bags(g, -19.3, -2.3, 1.8, 0.7, 51, { bw: 0.45, bh: 0.34 });
    G.lum(g, xl + 0.02, -4.8, 0.05); G.rail(g, xl + 0.06, -4.2, true, '#e9e7df'); G.rail(g, xr - 0.06, -5.6, true, '#e9e7df');
  });
  S.back({ z: -30, name: 'Z08 nauka living', bbox: [-20.5, -14.2, -15.0, -7.0] }, function (g) {
    // sleep cabin (aft wall) and toilet (forward wall), in section
    R(g, -20.38, -8.9, 0.95, 1.9, '#d9d6c2'); g.rrect(-20.25, -8.7, 0.36, 1.4, 0.12, { fill: '#5f7fae', stroke: INK, lw: 'hair' }); port(g, -19.65, -7.5, 0.1); if (g.px > 16) K.fan(g, -19.7, -8.6, 0.1, 0, { blades: 4 });
    R(g, -17.32, -10.2, 0.9, 1.3, '#d9d6c2'); g.rect(-17.32, -10.2, 0.06, 1.3, { fill: '#8a8f7a' }); if (g.px > 16) { g.poly([-17.0, -9.9, -16.75, -9.9, -16.8, -9.6, -16.95, -9.6], { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.circle(-16.6, -9.3, 0.05, { fill: P.urine, stroke: INK, lw: 'hair' }); }
    g.rrect(-17.2, -11.0, 0.3, 0.7, 0.14, { fill: '#b7bcc6', stroke: INK, lw: 'hair' }); g.rrect(-16.85, -11.0, 0.3, 0.7, 0.14, { fill: '#b7bcc6', stroke: INK, lw: 'hair' });
    R(g, -17.3, -8.8, 0.9, 1.6, '#c9cdd6', 'hair'); R(g, -20.38, -10.1, 0.95, 1.1, '#c9cdd6', 'hair');
    G.bags(g, -19.4, -11.7, 2.0, 1.4, 52, { bw: 0.5, bh: 0.36, skip: 0.2 });
    // adapter sphere + experiment airlock on the forward port
    G.bag(g, -18.9, -13.4, 0.4, 0.3, 0.4); g.rect(-17.36, -13.5, 2.16, 1.2, { fill: '#c9cdd6', stroke: P.ruSkin, lw: 'obj' }); g.rect(-17.3, -13.42, 2.0, 1.04, { fill: '#8d93a0' }); g.rect(-16.9, -13.0, 1.5, 0.08, { fill: '#d3a53a', stroke: INK, lw: 'hair' }); R(g, -16.3, -12.92, 0.5, 0.35, '#e9e7df', 'hair'); g.rect(-15.22, -13.4, 0.08, 1.0, { fill: '#555b6e', stroke: INK, lw: 'fine' });
    G.leaf(g, -18.8, -14.14, 0.8, 0.9);
  });
  /* ---------------- Z09 Prichal ---------------- */
  S.back({ z: -30, name: 'Z09 prichal', bbox: [-20.7, -19.2, -16.1, -14.9] }, function (g) {
    g.rect(-20.45, -17.3, 0.42, 1.3, { fill: '#c9cdd6', stroke: P.ruSkin, lw: 'obj' }); g.rect(-16.77, -17.3, 0.42, 1.3, { fill: '#c9cdd6', stroke: P.ruSkin, lw: 'obj' });
    G.hatchRound(g, -18.4, -16.65, 0.42, false); G.bags(g, -19.5, -16.1, 0.9, 0.7, 53, { bw: 0.45, bh: 0.34 });
    if (g.px > 14) { [[-19.5, -17.4], [-17.4, -17.3], [-17.3, -16.0]].forEach(function (q) { g.arc(q[0], q[1], 0.12, 0, Math.PI, { stroke: '#3d6fb0', lw: 'fine' }); }); g.circle(-17.6, -15.6, 0.06, { fill: '#fffbe0', stroke: INK, lw: 'hair' }); }
    g.rect(-18.82, -19.04, 0.84, 0.08, { fill: '#5d6478', stroke: INK, lw: 'fine' }); if (g.px > 12) { g.circle(-18.4, -19.3, 0.25, { fill: '#fff', stroke: INK, lw: 'hair' }); g.line(-18.65, -19.3, -18.15, -19.3, { stroke: '#000', lw: 'fine' }); g.line(-18.4, -19.55, -18.4, -19.05, { stroke: '#000', lw: 'fine' }); }
    K.pipe(g, [[-19.9, -15.6], [-19.3, -15.0], [-19.1, -14.3]], 0.04, { color: 'copper' });
    if (g.px > 14) {   // side ports as hatch rims (two with docking targets), a strap net over the stowed bags, a leak-check port
      [[-20.05, -16.65], [-16.75, -16.65]].forEach(function (q, k) { g.rect(q[0] - 0.09, q[1] - 0.48, 0.18, 0.96, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); if (k) { g.circle(q[0] - 0.3, q[1], 0.12, { fill: '#fff', stroke: INK, lw: 'hair' }); g.line(q[0] - 0.42, q[1], q[0] - 0.18, q[1], { stroke: '#000', lw: 'hair' }); } });
      var c2 = g.ctx; c2.beginPath(); for (var nn = 0; nn < 5; nn++) { c2.moveTo(-19.55 + nn * 0.22, -16.1); c2.lineTo(-19.35 + nn * 0.22 - 0.4, -15.4); c2.moveTo(-19.55 + nn * 0.22, -15.4); c2.lineTo(-19.35 + nn * 0.22 - 0.4 + 0.4, -16.1); } g.paint({ stroke: '#d3a53a', lw: 'hair' });
      g.circle(-17.85, -17.5, 0.06, { fill: '#5ad07a', stroke: INK, lw: 'hair' }); if (g.px > 40) g.text('seal check port', -17.85, -17.66, { size: 0.05, fill: '#55604f', align: 'center' });
      g.circle(-18.4, -16.2, 0.07, { fill: '#fff', stroke: INK, lw: 'hair' }); g.line(-18.47, -16.2, -18.33, -16.2, { stroke: '#000', lw: 'hair' });
    }
  });
  /* ---------------- Z10 Zarya ---------------- */
  S.back({ z: -46, name: 'Z10 zarya ext', bbox: [-16, -2.8, -8, 2.9] }, function (g) {
    [1, -1].forEach(function (s) { [-14.5, -11.9].forEach(function (x) { g.rrect(x, s * 2.3 - 0.25, 2.4, 0.5, 0.25, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); if (g.px > 12) { g.rect(x + 0.5, s * 2.3 - 0.27, 0.06, 0.54, { fill: '#7f8794' }); g.rect(x + 1.8, s * 2.3 - 0.27, 0.06, 0.54, { fill: '#7f8794' }); } }); });
    g.poly([-12.6, 2.1, -12.5, 2.5, -12.3, 2.1, -12.1, 2.5, -11.9, 2.1, -11.7, 2.5, -11.5, 2.1], { fill: P.cell, stroke: P.cellGrid, lw: 'fine' });   // folded array stub
  });
  S.back({ z: -30, name: 'Z10 zarya', bbox: [-17.2, -2.1, -4.6, 2.1] }, function (g) {
    var x, i = 0;
    g.rect(-16.5, -0.75, 9.3, 1.5, { fill: P.ruWall });
    for (x = -15.55; x < -8.7; x += 0.75) { i++; [0.78, -1.85].forEach(function (y, k) { g.rect(x, y, 0.72, 1.07, { fill: '#b7bca0', stroke: INK, lw: 'hair' }); if (g.px <= 12) return;
      var kind = (i * 7 + k * 3) % 9;   // mixed stowage: big single bags, small ones, a cleared bay with its panel and rail, a spare strapped in
      if (kind === 2) { g.rect(x + 0.06, y + 0.08, 0.6, 0.9, { fill: '#c9cdb0', stroke: '#9aa08a', lw: 'hair' }); G.rail(g, x + 0.36, y + 0.55, true, '#e9e7df'); return; }
      if (kind === 5) { G.bag(g, x + 0.36, y + 0.54, 0.62, 0.92, 0, (i % 2) ? '#e2d8b8' : null); return; }
      if (kind === 7) { R(g, x + 0.08, y + 0.15, 0.56, 0.7, '#8d93a0', 'hair'); if (g.px > 20) { g.line(x + 0.04, y + 0.35, x + 0.68, y + 0.35, { stroke: '#d3a53a', lw: 'fine' }); g.line(x + 0.04, y + 0.7, x + 0.68, y + 0.7, { stroke: '#d3a53a', lw: 'fine' }); g.circle(x + 0.36, y + 0.5, 0.1, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); } if (g.px > 40) g.text('spare fan', x + 0.36, y + 0.22, { size: 0.06, fill: '#fff', align: 'center' }); return; }
      G.bags(g, x + 0.04, y + 0.06, 0.64, 0.95, 60 + i * 2 + k, { bw: kind % 2 ? 0.32 : 0.21, bh: kind % 2 ? 0.3 : 0.23, skip: 0.15 }); }); if (g.px > 9) { g.rect(x + 0.02, -0.08, 0.7, 0.55, { fill: '#d9d9c6', stroke: '#9aa08a', lw: 'hair' }); if (g.px > 50) g.text('' + (200 + i), x + 0.37, 0.62, { size: 0.07, fill: '#55604f', align: 'center', font: 'mono' }); } }
    g.line(-16.5, 0.76, -7.3, 0.76, { stroke: INK, lw: 'obj' }); g.line(-16.5, -0.76, -7.3, -0.76, { stroke: INK, lw: 'obj' }); g.shade(-16.5, 0.6, 9.2, 0.15, 0.14);
    // bags bungeed to floor and ceiling of the aisle, duct, handrail
    G.bags(g, -15.0, 0.42, 3.0, 0.32, 71, { bw: 0.5, bh: 0.3, skip: 0.25 }); G.bags(g, -13.5, -0.74, 2.2, 0.3, 72, { bw: 0.5, bh: 0.3, skip: 0.3 }); G.bags(g, -10.4, -0.74, 1.6, 0.3, 73, { bw: 0.4, bh: 0.3, skip: 0.2 });
    // a broken air-scrubber unit waiting to go home, strapped to the aisle floor; a drink bag on a tether
    R(g, -11.6, -0.72, 0.95, 0.42, '#9aa0ac'); if (g.px > 16) { g.line(-11.45, -0.74, -11.45, -0.28, { stroke: '#d3a53a', lw: 'fine' }); g.line(-10.8, -0.74, -10.8, -0.28, { stroke: '#d3a53a', lw: 'fine' }); g.rect(-11.3, -0.62, 0.3, 0.12, { fill: '#c8332b', stroke: INK, lw: 'hair' }); if (g.px > 40) g.text('FAULTY — RETURN', -11.13, -0.38, { size: 0.05, fill: '#fff', align: 'center' }); }
    if (g.px > 20) { g.line(-9.6, 0.76, -9.5, 0.3, { stroke: '#5a606c', lw: 'hair' }); g.rrect(-9.6, 0.1, 0.13, 0.2, 0.04, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.rect(-9.56, 0.3, 0.05, 0.05, { fill: '#c8332b' }); }
    duct(g, [[-17.0, -0.3], [-15.5, -0.55], [-9.0, -0.55], [-7.3, -0.3], [-6.6, -0.2]]); g.line(-15.2, 0.1, -8.2, 0.1, { stroke: '#e9e7df', lw: 1.4 });
    G.lum(g, -14.0, 0.68, 0.9); G.lum(g, -10.5, 0.68, 0.9);
    // forward adapter sphere
    G.bag(g, -6.5, 0.6, 0.4, 0.3, 0.4); G.bag(g, -5.4, 0.62, 0.4, 0.3, -0.4); G.leaf(g, -6.3, -1.02, 0.8, 2.6); G.leaf(g, -4.66, 0.42, 0.8, 1.9); G.leaf(g, -17.1, -0.42, 0.8, -1.1);
    if (g.px > 26) { g.rect(-9.4, -0.3, 0.14, 0.09, { fill: '#2c3040', stroke: INK, lw: 'hair' }); G.laptop(g, -8.4, 0.2, 0.2, 3); g.circle(-11.0, 0.5, 0.04, { fill: '#c8332b', stroke: INK, lw: 'hair' }); }
  });
  /* ---------------- Z11 Rassvet + Soyuz ---------------- */
  S.back({ z: -30, name: 'Z11 rassvet', bbox: [-7.3, -7.2, -4.4, -1.0] }, function (g) {
    g.rect(-7.0, -6.5, 0.45, 4.9, { fill: '#b7bca0' }); g.rect(-5.25, -6.5, 0.45, 4.9, { fill: '#b7bca0' });
    G.bags(g, -7.0, -6.4, 0.45, 4.7, 81, { bw: 0.45, bh: 0.4 }); G.bags(g, -5.25, -6.4, 0.45, 2.0, 82, { bw: 0.45, bh: 0.4 }); G.bags(g, -5.25, -3.3, 0.45, 1.6, 83, { bw: 0.45, bh: 0.4 });
    R(g, -6.3, -4.3, 0.8, 0.6, '#d6d8dc'); g.rect(-6.22, -4.2, 0.64, 0.36, { fill: '#bfe0f0', stroke: INK, lw: 'hair' }); g.circle(-6.05, -4.15, 0.07, { fill: '#2c3040' }); g.circle(-5.75, -4.15, 0.07, { fill: '#2c3040' });
    G.lum(g, -6.5, -2.2, 0.05); if (g.px > 10) { g.rect(-4.72, -5.2, 0.4, 0.12, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.rect(-4.72, -3.4, 0.4, 0.12, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }
    G.leaf(g, -5.5, -7.04, 0.8, 2.3);
  });
  S.back({ z: -30, name: 'Z11 soyuz', bbox: [-11.4, -14.8, -0.4, -7.1] }, function (g) {
    // solar wings along X
    g.rect(-11.2, -13.25, 4.2, 0.7, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' }); g.rect(-4.8, -13.25, 4.2, 0.7, { fill: P.cell, stroke: P.cellGrid, lw: 'fine' });
    if (g.px > 10) for (var i = 1; i < 4; i++) { g.line(-11.2 + i * 1.05, -13.25, -11.2 + i * 1.05, -12.55, { stroke: P.cellGrid, lw: 'hair' }); g.line(-4.8 + i * 1.05, -13.25, -4.8 + i * 1.05, -12.55, { stroke: P.cellGrid, lw: 'hair' }); }
    // orbital module: living room for the ride — stowed Sokol suit on its hanger, bags, the toilet cabinet, docking probe above, hatch below
    g.ellipse(-5.9, -8.55, 1.02, 1.2, { fill: '#e4e2d6' }); g.ellipse(-5.9, -8.55, 1.02, 1.2, { fill: '#000', alpha: 0.04 });
    R(g, -6.85, -9.45, 0.5, 0.85, '#c9cdd6', 'hair'); if (g.px > 16) { g.circle(-6.6, -8.85, 0.09, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.rect(-6.78, -9.35, 0.36, 0.25, { fill: '#b7bcc6', stroke: INK, lw: 'hair' }); g.text('toilet', -6.6, -8.66, { size: 0.07, fill: '#55604f', align: 'center', minPx: 6 }); }
    G.bag(g, -5.15, -9.0, 0.42, 0.34, 0.2, '#dcd6c0'); G.bag(g, -5.2, -8.55, 0.36, 0.28, -0.25); G.bag(g, -5.55, -7.85, 0.4, 0.26, 0.5, '#cfd6e2');
    if (g.px > 10) {   // Sokol launch-and-entry suit hung up limp (worn only for launch, landing and relocation)
      g.line(-6.0, -7.55, -6.0, -7.75, { stroke: '#5a606c', lw: 'fine' }); g.line(-6.25, -7.75, -5.75, -7.75, { stroke: '#5a606c', lw: 'fine' });
      g.rrect(-6.22, -8.55, 0.44, 0.8, 0.1, { fill: '#eeeae0', stroke: INK, lw: 'hair' });
      g.rrect(-6.33, -8.6, 0.12, 0.62, 0.05, { fill: '#e6e2d6', stroke: INK, lw: 'hair' }); g.rrect(-5.79, -8.6, 0.12, 0.62, 0.05, { fill: '#e6e2d6', stroke: INK, lw: 'hair' });
      g.rrect(-6.19, -9.35, 0.18, 0.82, 0.06, { fill: '#e6e2d6', stroke: INK, lw: 'hair' }); g.rrect(-5.99, -9.35, 0.18, 0.82, 0.06, { fill: '#e6e2d6', stroke: INK, lw: 'hair' });
      g.ellipse(-6.0, -7.73, 0.13, 0.05, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
      if (g.px > 26) { g.line(-6.0, -7.8, -6.0, -8.4, { stroke: '#3d6fb0', lw: 'fine' }); g.rect(-5.98, -8.15, 0.1, 0.06, { fill: '#c8332b' }); g.rect(-6.3, -8.62, 0.1, 0.04, { fill: '#3d6fb0' }); g.rect(-5.8, -8.62, 0.1, 0.04, { fill: '#3d6fb0' }); }
    }
    K.bar(g, [[-5.9, -7.3], [-5.9, -7.7]], 0.12, 'steel'); if (g.px > 16) g.circle(-5.9, -7.28, 0.05, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    g.rect(-6.3, -9.82, 0.8, 0.06, { fill: '#8d93a0', stroke: INK, lw: 'fine' });   // hatch rim to the descent module
    // descent module: three Kazbek seat liners side by side (centre one nearest us), knees up under the Neptun panel, periscope, parachute bay
    g.poly([-6.4, -9.85, -5.4, -9.85, -4.88, -11.2, -4.86, -11.85, -6.94, -11.85, -6.92, -11.2], { fill: '#d9d6c2' });
    g.rect(-6.95, -11.9, 2.1, 0.12, { fill: '#6b4a32', stroke: INK, lw: 'fine' });
    R(g, -6.85, -11.05, 0.32, 0.55, '#d3a53a', 'hair'); if (g.px > 30) g.text('chute', -6.69, -10.76, { size: 0.06, fill: '#5a4a2a', align: 'center', minPx: 6 });
    var seat = function (x, dx, col, sc) {   // reclined shell: back along the floor, knees up toward the panel
      g.push().translate(x, -11.7).scale(sc, sc);
      K.bar(g, [[-0.5, 0.14], [0.12, 0.16], [0.3, 0.55], [0.55, 0.5]], 0.2, col, { join: 'round' }); g.circle(-0.5, 0.2, 0.11, { fill: col, stroke: INK, lw: 'hair' });
      if (g.px * sc > 40) g.polyline([[-0.45, 0.2], [0.1, 0.22], [0.27, 0.56]], { stroke: '#e9e7df', lw: 'hair' });
      g.rect(-0.3, -0.05, 0.5, 0.1, { fill: '#5a606c', stroke: INK, lw: 'hair' }); g.pop();
    };
    seat(-5.45, 0, '#9aa0ac', 0.82); seat(-6.35, 0, '#9aa0ac', 0.82); seat(-5.95, 0, '#b7bcc6', 1);
    R(g, -6.2, -10.5, 0.75, 0.32, '#3a3f52', 'hair'); g.rect(-6.14, -10.45, 0.26, 0.2, { fill: '#9fd0ee' }); g.rect(-5.84, -10.45, 0.26, 0.2, { fill: '#bfe6c8' });
    if (g.px > 26) { for (var kb = 0; kb < 5; kb++) g.rect(-6.12 + kb * 0.12, -10.55, 0.07, 0.04, { fill: kb === 2 ? '#c8332b' : '#c9cdd6' }); g.text('Neptun', -5.82, -10.12, { size: 0.06, fill: '#55604f', align: 'center', minPx: 6 }); }
    // periscope (looks out through the side window; used to line up for docking by hand)
    g.rect(-5.25, -10.6, 0.14, 0.32, { fill: '#5a606c', stroke: INK, lw: 'hair' }); g.circle(-5.18, -10.62, 0.07, { fill: '#2c3040', stroke: INK, lw: 'hair' }); port(g, -5.02, -10.3, 0.07);
    if (g.px > 40) { g.line(-5.9, -10.5, -5.9, -10.7, { stroke: INK, lw: 'hair' }); g.circle(-5.9, -10.74, 0.04, { fill: '#c8a078', stroke: INK, lw: 'hair' }); }
    // service module (unpressurised, cut open): avionics truss, four propellant spheres, the main engine bell
    g.rect(-6.95, -14.5, 2.1, 2.55, { fill: '#3e4458' });
    if (g.px > 10) { var tx, ty, c = g.ctx; c.beginPath(); for (tx = -6.8; tx < -4.95; tx += 0.37) { c.moveTo(tx, -12.0); c.lineTo(tx + 0.18, -12.6); c.lineTo(tx + 0.37, -12.0); } c.moveTo(-6.8, -12.0); c.lineTo(-4.95, -12.0); c.moveTo(-6.8, -12.6); c.lineTo(-4.95, -12.6); g.paint({ stroke: '#9aa0ac', lw: 'hair' }); }
    [[-6.6, -12.3], [-6.1, -12.3], [-5.3, -12.3]].forEach(function (q, i) { R(g, q[0], q[1] - 0.12, 0.38, 0.24, ['#7f8794', '#9aa0ac', '#6f7890'][i], 'hair'); if (g.px > 24) g.circle(q[0] + 0.3, q[1], 0.025, { fill: '#5ad07a' }); });
    [[-6.5, -13.45], [-6.0, -13.6], [-5.55, -13.6], [-5.1, -13.45]].forEach(function (q, i) { g.circle(q[0], q[1], 0.23, { fill: i % 2 ? '#d6d8dc' : '#c3c8d0', stroke: INK, lw: 'fine' }); if (g.px > 18) { g.line(q[0] - 0.23, q[1], q[0] + 0.23, q[1], { stroke: '#8d93a0', lw: 'hair' }); g.arc(q[0], q[1], 0.16, 1.9, 3.0, { stroke: '#fff', lw: 'hair', alpha: 0.7 }); } });
    if (g.px > 14) { g.line(-6.0, -13.37, -6.0, -14.2, { stroke: '#d3a53a', lw: 'fine' }); g.line(-5.55, -13.37, -5.9, -14.2, { stroke: '#8d93a0', lw: 'fine' }); }
    g.poly([-6.12, -14.3, -5.68, -14.3, -5.55, -14.85, -6.25, -14.85], { fill: '#3a3f52', stroke: INK, lw: 'fine' }); g.rect(-6.2, -14.35, 0.6, 0.08, { fill: '#7f8794', stroke: INK, lw: 'hair' });
    if (g.px > 12) [[-6.85, -14.45], [-4.95, -14.45]].forEach(function (q) { g.rect(q[0] - 0.05, q[1], 0.1, 0.18, { fill: '#2c3040', stroke: INK, lw: 'hair' }); });
    if (g.px > 30) g.text('unpressurised', -5.9, -12.82, { size: 0.08, fill: '#c9cdd6', align: 'center', minPx: 6 });
  });
  /* ---------------- Z12 PMA-1 ---------------- */
  S.back({ z: -30, name: 'Z12 pma1', bbox: [-4.6, -1.2, -2.7, 1.2] }, function (g) {
    if (g.px > 10) for (var x = -4.4; x < -2.8; x += 0.3) { var r = 0.7 + (x + 4.6) * 0.269; g.line(x, -r + 0.06, x, r - 0.06, { stroke: '#2a2e40', lw: 'fine' }); }
    G.bag(g, -3.9, 0.55, 0.45, 0.3, 0.25); G.bag(g, -3.3, 0.72, 0.5, 0.34, 0.25); G.bag(g, -3.8, -0.58, 0.45, 0.3, -0.25); G.bag(g, -3.2, -0.74, 0.5, 0.34, -0.25);
    g.polyline([[-4.6, 0.32], [-3.6, 0.3], [-2.8, 0.42]], { stroke: '#d3a53a', lwWorld: 0.07, minLw: 1 }); g.polyline([[-4.6, -0.3], [-3.6, -0.28], [-2.8, -0.4]], { stroke: '#8d93a0', lwWorld: 0.07, minLw: 1 });
    if (g.px > 22) { R(g, -3.1, 0.05, 0.3, 0.2, '#7f8794', 'hair'); for (var i = 0; i < 5; i++) g.line(-3.07 + i * 0.06, 0.25, -3.07 + i * 0.06, 0.31, { stroke: INK, lw: 'hair' }); }
    G.leaf(g, -2.8, 0.635, 1.27, 1.75);
  });
});
