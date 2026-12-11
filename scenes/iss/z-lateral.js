/* ISS part — the lateral modules.  D–D: Z22 Columbus, Z18 Harmony (transverse), Z23 Kibo, Z24 logistics module,
   Z25 Kibo airlock + exposed facility.  B–B: Z29 Quest, Z13 Unity (transverse), Z30 Tranquility, Z31 Cupola, Z32 Bishop.
   C–C: Z33 Leonardo, Z34 BEAM, Tranquility end-on, Cupola.  Static (BACK). */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, PI = Math.PI, C = XS.costume, AIS = G.AIS, RD = G.RD;
  function R(g, x, y, w, h, f, lw) { g.rect(x, y, w, h, { fill: f, stroke: INK, lw: lw || 'fine' }); }
  /* transverse section furniture: square aisle, four rack profiles, stand-offs in the corners */
  function ringIn(g, cx, cy, fills) {
    var f = fills || [];
    [[cx - 1.0, cy + AIS, 2.0, RD], [cx + AIS, cy - 1.0, RD, 2.0], [cx - 1.0, cy - AIS - RD, 2.0, RD], [cx - AIS - RD, cy - 1.0, RD, 2.0]].forEach(function (q, i) { if (f[i] !== 0) R(g, q[0], q[1], q[2], q[3], f[i] || '#d6d8dc'); });
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) { g.rect(cx + s[0] * 1.02 - 0.12, cy + s[1] * 1.02 - 0.12, 0.24, 0.24, { fill: '#aeb4c0', stroke: INK, lw: 'hair' }); if (g.px > 22) { g.circle(cx + s[0] * 1.0, cy + s[1] * 1.04, 0.03, { fill: P.water }); g.circle(cx + s[0] * 1.06, cy + s[1] * 0.98, 0.03, { fill: '#5f9a5a' }); } });
    g.rect(cx - AIS, cy - AIS, 2.1, 2.1, { stroke: INK, lw: 'fine' });
  }
  /* an EMU / stored suit figure */
  function suit(g, x, y, stripe, rot) { K.person(g, x, y, { costume: C.astronautEVA(5, { stripe: stripe }), pose: 'stand', facing: 1, rot: rot || 0, seed: 2 }); }

  /* ================= D–D ================= */
  /* ---------------- Z22 Columbus ---------------- */
  S.back({ z: -30, name: 'Z22 columbus', bbox: [119, -3.6, 127.8, 2.3] }, function (g) {
    G.usAisle(g, 121.6, 127.35, 0); var k, x, i;
    for (k = 0; k < 4; k++) {
      x = 126.0 - 1.12 * k;
      G.rackFront(g, x, -1.0, 1.05, 2.0, 'COL1A' + (k + 1));
      G.rackSec(g, x, AIS + 0.1, 1.05, RD, 200 + k, k === 0 || k === 2 ? 'stow' : 'av');
      if (k < 3) G.rackSec(g, x, -AIS - RD - 0.1, 1.05, RD, 210 + k, k === 0 ? 'av' : 'stow'); else G.crewQ(g, x, -AIS - RD - 0.1, 1.05, RD, 3);
      if (k === 0) { R(g, x + 0.12, 0.1, 0.4, 0.5, '#c9cdd6', 'hair'); g.rrect(x + 0.1, -0.7, 0.85, 0.5, 0.05, { fill: '#bfe0f0', stroke: INK, lw: 'hair' }); g.circle(x + 0.32, -0.58, 0.07, { fill: '#2c3040' }); g.circle(x + 0.72, -0.58, 0.07, { fill: '#2c3040' }); }
      else if (k === 1) { R(g, x + 0.15, -0.3, 0.75, 0.9, '#c9cdd6', 'hair'); g.circle(x + 0.52, 0.15, 0.22, { fill: '#55607a', stroke: INK, lw: 'hair' }); }
      else if (k === 2) { for (i = 0; i < 6; i++) g.rect(x + 0.08, -0.9 + i * 0.3, 0.9, 0.26, { fill: '#dcdad2', stroke: INK, lw: 'hair' }); if (g.px > 20) g.quad(x + 0.3, -0.2, x + 0.5, -0.5, x + 0.8, -0.3, { stroke: '#c8332b', lw: 'hair' }); }
      else { g.rect(x + 0.02, -0.25, 0.5, 0.4, { fill: '#3a2440', stroke: INK, lw: 'hair' }); g.rect(x + 0.53, -0.25, 0.5, 0.4, { fill: '#3a2440', stroke: INK, lw: 'hair' }); }   // Veggie units (glow + plants dynamic)
    }
    // end cone: amateur radio
    g.rect(121.65, -1.0, 0.95, 2.0, { fill: '#d0d4d8' }); R(g, 121.75, 0.1, 0.4, 0.2, '#2c3040', 'hair'); if (g.px > 20) { g.quad(122.15, 0.2, 122.3, -0.1, 122.2, -0.3, { stroke: INK, lw: 'hair' }); g.rect(122.16, -0.4, 0.07, 0.1, { fill: '#2c3040' }); for (i = 0; i < 6; i++) g.rect(121.75 + (i % 3) * 0.18, 0.6 - Math.floor(i / 3) * 0.14, 0.14, 0.09, { fill: ['#3d6fb0', '#fff', '#c8332b', '#f0c64a', '#5f9a5a', '#e9e7df'][i], stroke: INK, lw: 'hair' }); }
    G.lum(g, 122.8, 0.98, 0.9); G.lum(g, 125.2, 0.98, 0.9); G.leaf(g, 127.74, 0.635, 1.27, PI / 2 + 0.3);
    // external payload arms on the end cone
    K.bar(g, [[121.2, -1.7], [120.3, -1.6]], 0.08, P.truss); K.bar(g, [[121.3, -1.9], [120.3, -2.9]], 0.08, P.truss); K.bar(g, [[121.1, 1.4], [120.2, 1.1]], 0.08, P.truss);
    R(g, 119.8, -2.0, 1.0, 0.8, P.foil); R(g, 119.8, -3.3, 1.0, 0.8, '#e9e7df'); g.circle(120.0, -3.45, 0.12, { fill: '#2c3040', stroke: INK, lw: 'hair' });
    g.rect(119.2, 0.1, 2.0, 1.0, { stroke: P.truss, lw: 'obj' }); [0, 1, 2].forEach(function (n) { R(g, 119.3 + n * 0.62, 0.2, 0.5, 0.5, ['#e9e7df', P.foil, '#c9cdd6'][n], 'hair'); });
    g.line(120.93, -1.0, 120.5, -0.6, { stroke: P.truss, lw: 'fine' });   // ham antenna
    G.extRails(g, [[121.7, 2.24], [127.3, 2.24]], 0.07); G.extRails(g, [[121.7, -2.24], [127.3, -2.24]], -0.07);
  });
  /* ---------------- Harmony in D–D: the four crew quarters round the aisle (stepped cut through bay A) ---------------- */
  S.back({ z: -30, name: 'Z18 harmony D', bbox: [127.8, -2.5, 132.2, 2.3] }, function (g) {
    ringIn(g, 130, 0, [0, 0, 0, 0]);
    G.crewQ(g, 129.0, AIS, 2.0, RD, 1); G.crewQ(g, 129.0, -AIS - RD, 2.0, RD, 2); G.crewQ(g, 130 + AIS, -1.0, RD, 2.0, 0); G.crewQ(g, 130 - AIS - RD, -1.0, RD, 2.0, 3);
    g.rrect(130 - 0.635, -0.635, 1.27, 1.27, 0.25, { fill: '#eef0f2', stroke: '#aeb4c0', lw: 'fine' });   // the aft hatch to Destiny far beyond
    if (g.px > 16) g.text('to Destiny', 130, -0.05, { size: 0.12, fill: '#8d93a0', align: 'center' });
    g.rect(129.2, -2.45, 1.6, 0.2, { fill: '#aeb4c0', stroke: P.usSkin, lw: 'fine' });
  });
  /* ---------------- Z23 Kibo pressurised module ---------------- */
  S.back({ z: -30, name: 'Z23 kibo', bbox: [132.2, -2.3, 143.5, 2.3] }, function (g) {
    G.usAisle(g, 132.7, 142.89, 0); var k, x, i;
    g.rect(132.3, -1.1, 0.5, 2.2, { fill: '#d0d4d8' });
    for (k = 0; k < 6; k++) {
      x = 133.1 + 1.12 * k;
      G.rackFront(g, x, -1.0, 1.05, 2.0, 'JPM1A' + (k + 1));
      if (k !== 1) G.rackSec(g, x, AIS + 0.1, 1.05, RD - 0.05, 220 + k, 'stow');
      G.rackSec(g, x, -AIS - RD, 1.05, RD - 0.05, 230 + k, k < 2 ? 'av' : k === 2 ? 'av' : 'stow');
      if (k === 0) { g.rrect(x + 0.1, 0.0, 0.85, 0.5, 0.05, { fill: '#bfe0f0', stroke: INK, lw: 'hair' }); R(g, x + 0.2, -0.75, 0.6, 0.5, '#c9cdd6', 'hair'); }   // clean bench + incubator (rotor dynamic)
      else if (k === 1) { R(g, x + 0.15, -0.4, 0.75, 1.0, '#c9cdd6', 'hair'); g.circle(x + 0.52, 0.1, 0.2, { fill: '#7fb0e0', stroke: INK, lw: 'hair' }); }
      else if (k === 2) { R(g, x + 0.15, -0.5, 0.75, 1.1, '#b7bcc6', 'hair'); g.rect(x + 0.25, 0.1, 0.55, 0.12, { fill: '#f08a2e', stroke: INK, lw: 'hair' }); }
      else if (k === 3) { g.rect(x + 0.27, -0.2, 0.5, 0.5, { fill: '#3a2440', stroke: INK, lw: 'hair' }); }
      else if (k === 4) { g.rrect(x + 0.03, -0.3, 1.0, 0.5, 0.05, { fill: '#bfe0f0', stroke: INK, lw: 'hair' }); [0.2, 0.4, 0.62, 0.82].forEach(function (d) { g.circle(x + d, -0.2, 0.06, { fill: '#2c3040' }); }); }
      else { g.rect(x + 0.05, -0.95, 0.95, 1.9, { fill: '#c5c9d2', stroke: INK, lw: 'hair' }); K.screen(g, x + 0.12, 0.2, 0.38, 0.3, { kind: 'lines', seed: 41 }); K.screen(g, x + 0.55, 0.2, 0.38, 0.3, { kind: 'graph', seed: 42 }); g.rect(x + 0.2, -0.4, 0.12, 0.12, { fill: '#2c3040' }); g.rect(x + 0.7, -0.45, 0.07, 0.2, { fill: '#2c3040' }); if (g.px > 20) for (i = 0; i < 9; i++) g.rect(x + 0.4 + (i % 3) * 0.06, -0.42 + Math.floor(i / 3) * 0.06, 0.04, 0.04, { fill: '#8d93a0' }); }
    }
    // airlock end: two windows onto the porch, inner hatch with hand-wheel
    g.rect(139.9, -1.0, 3.0, 2.0, { fill: '#e2e4e6' }); [140.6, 141.8].forEach(function (wx) { g.circle(wx, 0.4, 0.3, { fill: '#aeb4c0', stroke: INK, lw: 'fine' }); g.circle(wx, 0.4, 0.25, { fill: '#16224a', stroke: INK, lw: 'hair' }); });
    g.circle(142.6, -0.55, 0.42, { fill: '#aeb4c0', stroke: INK, lw: 'fine' }); g.circle(142.6, -0.55, 0.35, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); if (g.px > 14) K.valve(g, 142.6, -0.55, 0.18, { type: 'wheel' });
    if (g.px > 22) { for (i = 0; i < 6; i++) { g.poly([140.2 + i * 0.16, -0.5 - i * 0.03, 140.28 + i * 0.16, -0.46 - i * 0.03, 140.24 + i * 0.16, -0.56 - i * 0.03], { fill: ['#c8332b', '#f0c64a', '#3d6fb0', '#5f9a5a', '#e8802e', '#fff'][i], stroke: INK, lw: 'hair' }); } g.line(140.15, -0.42, 141.2, -0.62, { stroke: INK, lw: 'hair' }); g.rect(141.5, -0.3, 0.12, 0.18, { fill: '#e8c060', stroke: INK, lw: 'hair' }); }
    G.lum(g, 133.5, 0.98, 0.9); G.lum(g, 136.9, 0.98, 0.9); G.lum(g, 140.3, 0.98, 0.9); G.leaf(g, 132.26, -0.635, 1.27, PI / 2 - 0.3); G.leaf(g, 134.22, 2.14, 1.05, 2.5, '#cfd3da');
    G.laptop(g, 137.2, 0.5, 0.2, 2); G.laptop(g, 139.5, 0.4, -0.2, 5);
    G.extRails(g, [[132.8, -2.2], [142.8, -2.2]], -0.07); G.extRails(g, [[137.2, 2.2], [142.8, 2.2]], 0.07);
  });
  /* ---------------- Z24 logistics module ---------------- */
  S.back({ z: -30, name: 'Z24 elm', bbox: [132.5, 2.2, 137, 6.5] }, function (g) {
    R(g, 132.66, 2.7, RD, 3.3, '#d9d2bc'); R(g, 136.0, 2.7, RD - 0.02, 3.3, '#d9d2bc');
    if (g.px > 9) { G.bags(g, 132.7, 2.75, 0.78, 3.2, 241, { bw: 0.4, bh: 0.4 }); G.bags(g, 136.04, 2.75, 0.76, 3.2, 242, { bw: 0.4, bh: 0.4 }); }
    g.rect(133.52, 2.7, 2.48, 3.3, { fill: '#e6e2d6' }); for (var i = 0; i < 3; i++) R(g, 133.7 + i * 0.75, 4.9, 0.7, 0.95, '#f1ead8', 'hair');
    G.bag(g, 134.1, 3.6, 0.5, 0.36, 0.3); G.bag(g, 135.4, 4.2, 0.45, 0.34, -0.5); G.bag(g, 135.2, 3.1, 0.5, 0.36, 0.1, '#cfd6e2'); g.rrect(134.2, 4.3, 0.9, 0.3, 0.1, { fill: '#8a8f7a', stroke: INK, lw: 'hair' }); G.lum(g, 134.3, 5.95, 0.9);
    if (g.px > 14) { g.line(134.1, 3.6, 133.6, 3.2, { stroke: P.strap, lw: 'hair' }); g.line(135.4, 4.2, 135.95, 4.6, { stroke: P.strap, lw: 'hair' }); }
  });
  /* ---------------- Z25 Kibo airlock tunnel + exposed facility (the porch); arm and slide table are dynamic ---------------- */
  S.back({ z: -32, name: 'Z25 airlock+EF', bbox: [142.5, -2.2, 150, 2.3] }, function (g) {
    g.rect(142.9, -1.1, 1.4, 1.1, { fill: '#c9cdd6', stroke: P.usSkin, lw: 'obj' }); g.rect(142.95, -1.04, 1.3, 0.98, { fill: '#8d93a0' }); g.line(142.95, -0.82, 144.25, -0.82, { stroke: '#555b6e', lw: 'fine' });
    // porch deck
    g.rect(144.3, -1.9, 5.3, 3.8, { fill: '#4a5068', stroke: P.truss, lw: 'obj' }); K.truss(g, [144.3, 1.9], [149.6, 1.9], 3.8, { type: 'x', bays: 4, color: P.trussSh, member: 0.07 });
    var bx = [[144.5, 0.75, P.foil], [146.45, 0.75, '#e9e7df'], [144.5, -1.75, '#e9e7df'], [146.45, -1.75, P.foil], [148.4, -0.5, '#c9cdd6']];
    bx.forEach(function (b, i) {
      var w = i === 4 ? 1.0 : 1.85, x = b[0], y = b[1]; R(g, x, y, w, 1.0, b[2]);
      if (g.px > 10) { g.rect(x + w / 2 - 0.12, y + (y > 0 ? 1.0 : -0.06), 0.24, 0.06, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.circle(x + w / 2, y + (y > 0 ? 1.1 : -0.1), 0.04, { fill: '#2c3040' }); }   // grapple fixture for the Kibo arm
      if (g.px > 14) g.rect(x + 0.05, y + 0.4, 0.12, 0.22, { fill: '#55607a', stroke: INK, lw: 'hair' });   // payload interface plug
      if (i === 0) { g.rect(x + 0.95, y + 0.55, 0.55, 0.6, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.rect(x + 1.0, y + 1.15, 0.45, 0.12, { fill: '#2c3040' }); if (g.px > 20) g.text('X-ray sky monitor', x + 0.92, y + 0.2, { size: 0.11, fill: '#5a4a2a', align: 'center' }); }
      if (i === 1) { if (g.px > 14) for (var k = 0; k < 12; k++) g.rect(x + 0.3 + (k % 6) * 0.22, y + 0.25 + Math.floor(k / 6) * 0.3, 0.17, 0.22, { fill: ['#c98a3a', '#7a8aa0', '#3a3f52', '#d9d2bc', '#8a5a2b', '#5f9a5a'][(k * 5) % 6], stroke: INK, lw: 'hair' }); if (g.px > 20) g.text('materials left out in space', x + 0.92, y + 0.85, { size: 0.09, fill: '#55604f', align: 'center' }); }
      if (i === 2) { g.rect(x + 1.0, y + 0.15, 0.7, 0.7, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); if (g.px > 14) for (var d = 0; d < 3; d++) g.rect(x + 1.05 + d * 0.22, y + 0.2, 0.18, 0.6, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); if (g.px > 20) g.text('small-sat deployer', x + 0.55, y + 0.85, { size: 0.09, fill: '#55604f', align: 'center' }); }
      if (i === 3) { g.rect(x + 0.7, y - 0.25, 0.45, 0.25, { fill: '#3a3f52', stroke: INK, lw: 'hair' }); g.circle(x + 0.92, y - 0.3, 0.14, { fill: '#2c3040', stroke: INK, lw: 'hair' }); if (g.px > 26) g.arc(x + 0.92, y - 0.3, 0.09, 3.6, 4.6, { stroke: '#9fd0ee', lw: 'hair' }); if (g.px > 20) g.text('Earth camera (looks down)', x + 0.92, y + 0.75, { size: 0.09, fill: '#5a4a2a', align: 'center' }); }
      if (i === 4) { g.rect(x + 0.2, y + 0.2, 0.6, 0.6, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.line(x + 0.2, y + 0.5, x + 0.8, y + 0.5, { stroke: '#8d93a0', lw: 'hair' }); }
    });
    g.poly([144.7, 1.75, 145.0, 2.15, 145.3, 1.75], { fill: '#3a3f52', stroke: INK, lw: 'hair' }); g.poly([145.5, 1.75, 145.8, 2.15, 146.1, 1.75], { fill: '#3a3f52', stroke: INK, lw: 'hair' });   // X-ray monitor slit hoods
    g.rect(147.0, 1.75, 0.7, 0.5, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.circle(145.4, -1.9, 0.2, { fill: '#2c3040', stroke: INK, lw: 'hair' });
    if (g.px > 14) { for (var i = 0; i < 4; i++) g.circle(146.4, -1.4 + i * 0.9, 0.05, { fill: '#5ad0e0', stroke: INK, lw: 'hair' }); g.dots([144.6, 0.85, 146.2, 0.85, 144.6, 1.65, 146.2, 1.65, 146.55, -1.65, 148.2, -1.65], 0.025, { fill: '#fff' }); }
    R(g, 142.85, 1.85, 0.3, 0.3, '#e9e7df');   // JEMRMS shoulder mount
  });

  /* ================= B–B (axis y = -30) ================= */
  var by = -30;
  /* ---------------- Z29 Quest ---------------- */
  S.back({ z: -45, name: 'Z29 quest ext', bbox: [122, -33, 127.8, -26.6] }, function (g) {
    [[125.4, 1], [126.8, 1], [125.4, -1], [126.8, -1]].forEach(function (q, i) { g.path(function (c) { c.arc(q[0], by + q[1] * 2.0, 0.5, q[1] > 0 ? 0 : PI, q[1] > 0 ? PI : 0, false); c.closePath(); }, { fill: '#f2f1ea', stroke: INK, lw: 'fine' }); if (g.px > 12) g.circle(q[0], by + q[1] * 2.12, 0.3, { fill: i < 2 ? '#bfe0f0' : '#d9d9c6', stroke: INK, lw: 'hair', alpha: 0.6 }); });
    g.rect(122.0, by + 2.3 - 1.0, 4.0 - 1.4, 0.2, { fill: P.truss, stroke: INK, lw: 'fine' }); R(g, 122.1, by + 1.45, 2.6, 0.06, '#7f8794'); [122.2, 123.1, 123.9].forEach(function (x, i) { R(g, x, by + 1.51, 0.7, 0.6, ['#e9e7df', P.foil, '#c9cdd6'][i]); if (g.px > 20) g.rect(x + 0.3, by + 2.11, 0.1, 0.05, { fill: '#8d93a0' }); }); if (g.px > 26) g.text('spares carrier (pump, valve, battery)', 123.4, by + 1.38, { size: 0.09, fill: '#2c3040', align: 'center' });
    K.bar(g, [[123.4, by + 0.98], [123.4, by + 1.3]], 0.08, P.truss);
    R(g, 122.3, by - 1.5, 0.5, 0.4, '#c9cdd6'); G.extRails(g, [[122.3, by - 0.98], [124.6, by - 0.98]], -0.07); G.extRails(g, [[124.9, by - 2.0], [127.2, by - 2.0]], -0.07);
  });
  /* the two EMUs hang on their donning frames unless someone is wearing them (dynamic, behind the crew) */
  S.mid({ z: 40, name: 'Z29 stored suits', bbox: [124.7, -31.2, 127, -28.9], minPx: 5 }, function (g) {
    [[125.3, null, 'C5'], [126.35, '#c8332b', 'C4']].forEach(function (q) { var c = G.crewByCode && G.crewByCode[q[2]], worn = false;
      if (c) { var b = G.crewState(c, S), o = G.crewOverride ? (G.crewOverride(q[2], S, b, true) || b) : b; worn = !!o.eva && !o.hidden; }
      if (!worn) suit(g, q[0], by - 0.95, q[1]); });
  });
  S.back({ z: -30, name: 'Z29 quest', bbox: [122.2, -32, 127.8, -28] }, function (g) {
    g.rect(124.76, by + AIS, 2.5, 0.84, { fill: '#c5c9d2' }); g.rect(124.76, by - AIS - 0.84, 2.5, 0.84, { fill: '#c5c9d2' });
    G.rackSec(g, 124.8, by + AIS, 1.2, 0.8, 301, 'av'); G.rackSec(g, 126.05, by + AIS, 1.2, 0.8, 302, 'stow'); G.rackSec(g, 124.8, by - AIS - 0.8, 1.2, 0.8, 303, 'stow'); G.rackSec(g, 126.05, by - AIS - 0.8, 1.2, 0.8, 304, 'av');
    g.line(124.76, by + AIS, 127.3, by + AIS, { stroke: INK, lw: 'fine' }); g.line(124.76, by - AIS, 127.3, by - AIS, { stroke: INK, lw: 'fine' }); g.shade(124.76, by + AIS - 0.15, 2.5, 0.15, 0.1);
    // two EMUs on their donning frames against the aft wall
    [[125.3, null], [126.35, '#c8332b']].forEach(function (q) { g.rect(q[0] - 0.4, by - 0.95, 0.8, 1.85, { fill: '#b7bcc6', stroke: INK, lw: 'hair' }); g.rect(q[0] - 0.4, by + 0.05, 0.8, 0.6, { fill: '#e2e0d8', stroke: INK, lw: 'hair' }); });
    R(g, 126.85, by + 0.2, 0.4, 0.55, '#c9cdd6', 'hair'); if (g.px > 18) for (var i = 0; i < 6; i++) { g.rect(126.9 + (i % 2) * 0.16, by + 0.25 + Math.floor(i / 2) * 0.16, 0.12, 0.12, { fill: '#2c3040' }); g.circle(126.96 + (i % 2) * 0.16, by + 0.31 + Math.floor(i / 2) * 0.16, 0.02, { fill: '#5ad07a' }); }
    R(g, 126.85, by - 0.9, 0.4, 0.7, '#e9e7df', 'hair'); G.bag(g, 124.95, by + 0.75, 0.3, 0.25, 0.2, '#e9e7df'); G.laptop(g, 125.85, by + 0.6, 0.1, 4);
    if (g.px > 22) { g.quad(126.9, by + 0.9, 126.4, by + 0.95, 126.0, by + 0.8, { stroke: '#5f9a5a', lw: 'hair' }); g.rrect(125.75, by - 0.95, 0.22, 0.3, 0.05, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.rrect(126.7, by - 0.3, 0.16, 0.16, 0.08, { fill: '#f0c64a', stroke: INK, lw: 'hair' }); }
    // crew lock: bare tube, umbilical panel, gauge (dynamic needle in mech-int), hatch thermal cover
    g.rect(122.3, by - 0.9, 2.36, 1.8, { fill: '#eef0f2' }); R(g, 123.9, by + 0.3, 0.5, 0.4, '#b7bcc6', 'hair'); g.quad(124.0, by + 0.3, 123.7, by - 0.2, 123.9, by - 0.6, { stroke: '#8d93a0', lw: 1.6 }); g.quad(124.25, by + 0.3, 124.3, by - 0.3, 124.1, by - 0.7, { stroke: '#8d93a0', lw: 1.6 });
    R(g, 122.4, by + 0.2, 0.4, 0.3, '#8d93a0', 'hair'); G.rail(g, 123.0, by + 0.8, false); G.rail(g, 123.6, by - 0.8, false); G.lum(g, 122.9, by + 0.86, 0.5); G.lum(g, 125.5, by + 0.98, 0.9);
    G.leaf(g, 124.76, by + 0.5, 1.0, 0.35, '#cfd3da'); G.leaf(g, 127.65, by - 0.635, 1.27, PI / 2 + 0.3);
    if (g.px > 16) {   // crew-lock fittings: EVA hatch handle and pressure-equalisation valve, suit-water tank, tool caddies on hooks, depress pump
      g.rect(122.32, by - 0.25, 0.08, 0.5, { fill: '#5a606c', stroke: INK, lw: 'hair' }); g.line(122.4, by - 0.12, 122.55, by - 0.12, { stroke: '#2c3040', lw: 'fine' }); g.line(122.4, by + 0.12, 122.55, by + 0.12, { stroke: '#2c3040', lw: 'fine' }); g.line(122.55, by - 0.12, 122.55, by + 0.12, { stroke: '#2c3040', lw: 'fine' });
      g.circle(122.5, by + 0.55, 0.07, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.line(122.5, by + 0.55, 122.58, by + 0.6, { stroke: '#c8332b', lw: 'fine' });
      g.rrect(122.85, by - 0.85, 0.22, 0.45, 0.08, { fill: '#9fc6ee', stroke: INK, lw: 'hair' });
      [123.2, 123.5].forEach(function (x, k) { g.arc(x, by + 0.62, 0.04, 0, PI, { stroke: '#5a606c', lw: 'hair' }); g.rect(x - 0.1, by + 0.25, 0.2, 0.35, { fill: k ? '#e9e7df' : '#d9d2bc', stroke: INK, lw: 'hair' }); if (g.px > 40) g.rect(x - 0.06, by + 0.48, 0.03, 0.1, { fill: '#5a606c' }); });
      R(g, 123.2, by - 0.9, 0.5, 0.3, '#8d93a0', 'hair'); if (g.px > 30) g.text('depress pump', 123.45, by - 0.74, { size: 0.05, fill: '#fff', align: 'center' });
    }
  });
  /* ---------------- Unity in B–B ---------------- */
  S.back({ z: -30, name: 'Z13 unity B', bbox: [127.7, -32.3, 132.3, -27.7] }, function (g) {
    ringIn(g, 130, by, ['#d9d2bc', 0, '#d9d2bc', 0]);
    g.circle(130, by, 0.48, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); g.circle(130, by, 0.4, { fill: '#2a2e40', stroke: INK, lw: 'fine' });   // aft hatch to PMA-1 beyond
    g.rect(129.3, by - 0.38, 0.9, 0.06, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.rect(129.7, by - 1.0, 0.1, 0.62, { fill: '#8d93a0', stroke: INK, lw: 'hair' });   // table end-on
    R(g, 130.6, by + 0.2, 0.4, 0.5, '#d6d8dc', 'hair'); R(g, 129.0, by + 0.2, 0.42, 0.34, '#9aa0ac', 'hair');
    g.rect(129.36, by + 2.2, 1.28, 0.08, { fill: '#cfd3da', stroke: INK, lw: 'fine' });
    G.leaf(g, 131.02, by - 0.6, 1.2, PI / 2 + 0.2, '#cfd3da'); G.leaf(g, 128.98, by + 0.6, 1.2, -PI / 2 + 0.2, '#cfd3da');
  });
  /* ---------------- Z30 Tranquility ---------------- */
  S.back({ z: -30, name: 'Z30 tranquility', bbox: [132.29, -32.4, 139.1, -27.4] }, function (g) {
    G.usAisle(g, 132.75, 138.55, by); var i;
    g.rect(132.35, by - 1.1, 0.5, 2.2, { fill: '#d0d4d8' });
    // bay 1 far wall: toilet compartment with concertina door; overhead: oxygen generator; deck: urine processor
    R(g, 132.95, by - 1.0, 1.05, 2.0, '#f1efe6'); g.rect(132.99, by - 0.96, 0.45, 1.92, { fill: '#d9d6c2' }); if (g.px > 10) for (i = 0; i < 5; i++) g.line(133.0 + i * 0.09, by - 0.96, 133.0 + i * 0.09, by + 0.96, { stroke: '#9aa0ac', lw: 'hair' });
    if (g.px > 14) { g.poly([133.55, by - 0.5, 133.85, by - 0.5, 133.8, by - 0.2, 133.6, by - 0.2], { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.quad(133.85, by - 0.1, 133.95, by + 0.3, 133.7, by + 0.45, { stroke: '#9aa0ac', lw: 'fine' }); g.circle(133.7, by + 0.45, 0.05, { fill: P.urine, stroke: INK, lw: 'hair' }); g.rect(133.55, by + 0.6, 0.3, 0.2, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }
    R(g, 132.95, by + AIS + 0.1, 1.05, RD, '#d6d8dc'); g.rect(133.1, by + 1.3, 0.4, 0.5, { fill: '#7f93b0', stroke: INK, lw: 'hair' }); if (g.px > 12) for (i = 0; i < 6; i++) g.line(133.12, by + 1.34 + i * 0.08, 133.48, by + 1.34 + i * 0.08, { stroke: INK, lw: 'hair' }); g.circle(133.78, by + 1.5, 0.12, { fill: '#b7bcc6', stroke: INK, lw: 'hair' }); g.line(133.5, by + 1.8, 133.5, by + 2.2, { stroke: '#8d93a0', lw: 'fine' });
    R(g, 132.95, by - AIS - RD - 0.1, 1.05, RD, '#d6d8dc'); g.rect(133.6, by - 1.85, 0.3, 0.5, { fill: '#c9b98a', stroke: INK, lw: 'hair' }); g.circle(133.72, by - 1.25, 0.07, { fill: '#7f93b0', stroke: INK, lw: 'hair' });
    // bay 2 far wall: air revitalisation; overhead: T2 treadmill (belt dynamic); deck: water processor
    G.rackFront(g, 134.07, by - 1.0, 1.05, 2.0, 'NOD3A4'); R(g, 134.2, by - 0.4, 0.3, 0.7, '#c9b98a', 'hair'); R(g, 134.6, by - 0.4, 0.3, 0.7, '#c9b98a', 'hair'); g.circle(134.6, by + 0.6, 0.14, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    R(g, 134.07, by + AIS + 0.1, 1.05, RD, '#aeb4c0'); R(g, 134.07, by - AIS - RD - 0.1, 1.05, RD, '#d6d8dc');
    [0, 1, 2, 3].forEach(function (n) { g.rrect(134.14 + n * 0.14, by - 1.95, 0.1, 0.7, 0.04, { fill: '#9fd0ee', stroke: INK, lw: 'hair' }); }); g.rrect(134.72, by - 1.9, 0.14, 0.4, 0.05, { fill: '#d0703a', stroke: INK, lw: 'hair' }); g.rect(134.9, by - 1.95, 0.18, 0.5, { fill: '#7fb0e0', stroke: INK, lw: 'hair' });
    // compact toilet stall (2020) with double door, brine processor on the deck
    R(g, 135.2, by - 1.0, 0.75, 2.0, '#e9e7df'); g.line(135.57, by - 1.0, 135.57, by + 1.0, { stroke: INK, lw: 'hair' }); R(g, 135.3, by - AIS - 0.6, 0.6, 0.5, '#8a5a2b', 'hair'); if (g.px > 12) K.fan(g, 135.6, by - 1.4, 0.12, 0, { blades: 4 });
    G.rackSec(g, 135.2, by + AIS + 0.1, 0.85, RD, 311, 'stow');
    // port ring: ARED frame against the overhead (moving bar dynamic), Cupola opening, far-wall hatch to BEAM, heat exchanger
    g.rect(136.1, by - 1.0, 2.4, 2.0, { fill: '#e2e4e6' }); G.hatchCBM(g, 137.6, by, null, true);
    g.rect(136.6, by + 0.95, 1.5, 0.1, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); g.rect(136.6, by - 0.25, 0.08, 1.2, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.rect(138.02, by - 0.25, 0.08, 1.2, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    g.rect(134.05, by + 2.26, 0.9, 0.36, { fill: '#b7bcc6', stroke: INK, lw: 'fine' });
    if (g.px > 16) { g.line(135.0, by + 0.9, 136.4, by + 0.85, { stroke: INK, lw: 'hair' }); [135.2, 135.5, 135.9].forEach(function (x, n) { g.rect(x, by + 0.6, 0.2, 0.28, { fill: ['#7fb0e0', '#e8c060', '#e9e7df'][n], stroke: INK, lw: 'hair' }); }); g.rect(138.2, by - 0.6, 0.12, 0.12, { fill: '#f6e27a', stroke: INK, lw: 'hair' }); }
    G.lum(g, 133.2, by + 0.98, 0.9); G.lum(g, 135.3, by + 0.98, 0.9); G.leaf(g, 132.35, by + 0.635, 1.27, PI / 2 - 0.3); G.laptop(g, 136.3, by - 0.5, 0.2, 3);
    G.extRails(g, [[132.8, by + 2.24], [138.5, by + 2.24]], 0.07); G.extRails(g, [[132.8, by - 2.24], [136.8, by - 2.24]], -0.07);
  });
  /* ---------------- Z31 Cupola (B–B and C–C) ---------------- */
  [[137.6, 'B'], [112, 'C']].forEach(function (q) {
    var cx = q[0];
    S.back({ z: -29, name: 'Z31 cupola ' + q[1], bbox: [cx - 2.3, -34.9, cx + 2.3, -32.2] }, function (g) {
      // Earth light flooding up, robotics station round the rim, cameras on Velcro
      g.poly([cx - 0.7, -32.24, cx + 0.7, -32.24, cx + 0.4, -31.0, cx - 0.4, -31.0], { fill: '#cfeafa', alpha: 0.45 });
      R(g, cx - 1.2, -32.9, 0.3, 0.26, '#2c3040', 'hair'); g.rect(cx - 1.17, -32.87, 0.24, 0.2, { fill: '#9fd0ee' }); R(g, cx + 0.9, -32.9, 0.3, 0.26, '#2c3040', 'hair'); g.rect(cx + 0.93, -32.87, 0.24, 0.2, { fill: '#bfe6c8' });
      if (g.px > 16) { g.rect(cx - 0.8, -33.3, 0.08, 0.16, { fill: '#2c3040' }); g.rect(cx + 0.7, -33.3, 0.08, 0.16, { fill: '#2c3040' }); g.rect(cx + 0.35, -33.5, 0.34, 0.12, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(cx - 0.6, -33.55, 0.2, 0.12, { fill: '#3a3f52', stroke: INK, lw: 'hair' }); g.arc(cx, -32.7, 0.12, 0, PI, { stroke: P.blue, lw: 'fine' }); }
      if (g.px > 18) {   // robotics workstation: translation and rotation hand controllers on a bar, a third monitor, a camera with a long lens
        g.line(cx - 0.6, -32.55, cx + 0.6, -32.55, { stroke: '#8d93a0', lw: 'fine' });
        [[-0.45, '#2c3040'], [0.45, '#2c3040']].forEach(function (h) { g.rect(cx + h[0] - 0.07, -32.62, 0.14, 0.07, { fill: '#5a606c', stroke: INK, lw: 'hair' }); g.line(cx + h[0], -32.62, cx + h[0] + 0.03, -32.78, { stroke: h[1], lw: 'fine' }); g.circle(cx + h[0] + 0.03, -32.8, 0.035, { fill: '#c8332b', stroke: INK, lw: 'hair' }); });
        R(g, cx - 0.17, -32.5, 0.34, 0.22, '#2c3040', 'hair'); g.rect(cx - 0.14, -32.47, 0.28, 0.16, { fill: '#9fd0ee' }); if (g.px > 40) g.line(cx - 0.1, -32.38, cx + 0.1, -32.42, { stroke: P.armRed, lw: 'hair' });
        g.push().translate(cx + 1.05, -33.2).rotate(-1.2); g.rect(-0.07, -0.06, 0.14, 0.12, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(0.07, -0.035, 0.32, 0.07, { fill: '#3a3f52', stroke: INK, lw: 'hair' }); g.pop();
        if (g.px > 40) g.text('hand controllers', cx, -32.7, { size: 0.05, fill: '#55604f', align: 'center', minPx: 6 });
      }
      // round floor window + shutters hinged open like petals
      g.rect(cx - 0.4, -33.8, 0.8, 0.1, { fill: '#9fd8f4', stroke: INK, lw: 'fine' });
      [1, -1].forEach(function (s) { g.push().translate(cx + s * 0.95, -33.74).rotate(s * -0.9); g.rect(s > 0 ? 0 : -0.9, -0.03, 0.9, 0.06, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.pop(); g.push().translate(cx + s * 1.5, -32.3).rotate(s * -1.9); g.rect(s > 0 ? 0 : -1.4, -0.03, 1.4, 0.06, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.pop(); });
      g.push().translate(cx - 0.4, -33.84).rotate(-2.2); g.rect(0, -0.03, 0.8, 0.06, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.pop();
    });
    S.front({ z: 2, name: 'Z31 cupola glass ' + q[1], bbox: [cx - 1.6, -33.8, cx + 1.6, -32.2] }, function (g) {
      [1, -1].forEach(function (s) { g.poly([cx + s * 0.95, -33.62, cx + s * 1.42, -32.4, cx + s * 1.32, -32.38, cx + s * 0.86, -33.6], { fill: '#9fd8f4', stroke: INK, lw: 'fine' }); });
      if (g.px > 60) { g.circle(cx + 1.2, -33.0, 0.012, { fill: '#fff' }); g.line(cx + 1.21, -33.0, cx + 1.45, -32.9, { stroke: '#c9cdd6', lw: 'hair' }); g.text('debris pit, 7 mm', cx + 1.48, -32.9, { size: 0.06, fill: '#c9cdd6', align: 'left' }); }
    });
  });
  S.back({ z: -20, name: 'Z29 hatch placard', bbox: [122.3, -30.7, 122.8, -30.4], minPx: 40 }, function (g) {
    { g.rect(122.36, by - 0.62, 0.42, 0.12, { fill: '#f4f1e8', stroke: '#c8332b', lw: 'hair' }); g.text('DO NOT OPEN', 122.57, by - 0.535, { size: 0.045, fill: '#c8332b', align: 'center', baseline: 'middle', weight: 700 }); g.text('VACUUM OUTSIDE', 122.57, by - 0.59, { size: 0.035, fill: '#c8332b', align: 'center', baseline: 'middle' }); }   // r4: placard on the inside of the EVA hatch
  });
  /* ---------------- Z32 Bishop ---------------- */
  S.back({ z: -30, name: 'Z32 bishop', bbox: [139, -31.2, 144, -28.8] }, function (g) {
    for (var i = 0; i < 4; i++) { R(g, 139.5 + (i % 2) * 0.5, by + (i < 2 ? 0.4 : -0.8), 0.4, 0.4, '#8d93a0', 'hair'); }
    R(g, 139.9, by - 0.2, 0.5, 0.4, P.foil, 'hair'); g.rect(140.8, by - 0.1, 0.3, 0.2, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.circle(141.15, by, 0.08, { fill: '#fff', stroke: INK, lw: 'fine' });
    [0.9, 0.3, -0.3].forEach(function (y) { g.rect(139.9, by + 1.0, 0.25, 0.12, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); });
    g.poly([142.0, by - 1.0, 142.5, by - 1.0, 143.5, by - 0.9, 143.8, by - 0.55, 143.8, by + 0.55, 143.5, by + 0.9, 142.5, by + 1.0, 142.0, by + 1.0], { stroke: P.sheet, lw: 'fine', dash: [3, 4], alpha: 0.6 });
    if (g.px > 14) { g.line(141.15, by, 142.0, by, { stroke: P.sheet, lw: 'hair', dash: [2, 3], alpha: 0.7 }); g.text('Bishop when "open": swung out here by the arm', 142.9, by - 1.3, { size: 0.15, fill: P.sheet, align: 'center' }); }
  });

  /* ================= C–C (axis y = -30) ================= */
  /* ---------------- Z33 Leonardo ---------------- */
  S.back({ z: -30, name: 'Z33 pmm', bbox: [114.2, -32.3, 120.9, -27.7] }, function (g) {
    G.usAisle(g, 114.7, 120.4, by); var k, x;
    g.rect(114.3, by - 1.1, 0.5, 2.2, { fill: '#d0d4d8' });
    for (k = 0; k < 4; k++) {
      x = 114.9 + 1.12 * k;
      for (var j = 0; j < 4; j++) { g.rect(x + (j % 2) * 0.53, by - 1.0 + Math.floor(j / 2) * 1.0, 0.52, 0.98, { fill: '#efece2', stroke: INK, lw: 'hair' }); if (g.px > 16) { g.rect(x + (j % 2) * 0.53 + 0.14, by - 0.35 + Math.floor(j / 2) * 1.0, 0.24, 0.12, { fill: '#fff', stroke: '#9aa0ac', lw: 'hair' }); g.line(x + (j % 2) * 0.53 + 0.26, by - 1.0 + Math.floor(j / 2) * 1.0, x + (j % 2) * 0.53 + 0.26, by - 0.4 + Math.floor(j / 2) * 1.0, { stroke: '#9aa0ac', lw: 'hair', dash: [2, 2] }); } }
      G.rackSec(g, x, by + AIS + 0.1, 1.05, RD + 0.05, 320 + k, 'stow'); if (k === 1) { R(g, x, by - AIS - RD - 0.15, 1.05, RD + 0.05, '#c9cdd6'); for (j = 0; j < 4; j++) { g.rect(x + 0.05, by - 1.95 + j * 0.2, 0.95, 0.16, { fill: '#9aa0ac', stroke: INK, lw: 'hair' }); if (g.px > 26) [0, 1, 2, 3].forEach(function (d) { g.circle(x + 0.15 + d * 0.2, by - 1.87 + j * 0.2, 0.025, { fill: ['#c8332b', '#3d6fb0', '#5f9a5a', '#f0c64a'][d] }); }); } } else G.rackSec(g, x, by - AIS - RD - 0.15, 1.05, RD + 0.05, 330 + k, 'stow');
    }
    // hygiene corner with curtain and mirror at the far end; floating bags on tethers
    R(g, 119.45, by - 1.0, 0.9, 2.0, '#d9d2bc'); g.rect(119.5, by - 0.95, 0.4, 1.9, { fill: '#8aa0b8' }); g.rect(120.0, by + 0.2, 0.25, 0.35, { fill: '#cfeafa', stroke: INK, lw: 'hair' }); g.rect(120.0, by - 0.4, 0.2, 0.4, { fill: '#e8b0a0', stroke: INK, lw: 'hair' });
    [[115.6, 0.5, 0.3], [116.4, 0.62, -0.2], [117.3, 0.45, 0.1], [118.4, 0.6, 0.4], [116.0, -0.7, 0.2], [117.0, -0.6, -0.4], [118.0, -0.72, 0.1], [118.9, -0.5, -0.2], [117.7, 0.05, 0.6]].forEach(function (b, i) { G.bag(g, b[0], by + b[1], 0.5, 0.36, b[2], i % 4 === 3 ? '#cfd6e2' : null); if (g.px > 14) g.line(b[0], by + b[1], b[0] + 0.3, by + (b[1] > 0 ? 1.0 : -1.0), { stroke: P.strap, lw: 'hair' }); });
    if (g.px > 50) g.text('TRASH — FOR CYGNUS', 118.9, by - 0.5, { size: 0.045, fill: '#55607a', align: 'center' });
    G.lum(g, 115.4, by + 0.98, 0.9); G.lum(g, 117.9, by + 0.98, 0.9); G.leaf(g, 114.3, by - 0.635, 1.27, PI / 2 - 0.35);
  });
  /* ---------------- Z34 BEAM ---------------- */
  S.back({ z: -30, name: 'Z34 beam', bbox: [105.4, -31.9, 109.8, -28.1] }, function (g) {
    // lobed soft wall outside the nominal line
    var x; for (x = 106.3; x < 109.3; x += 0.4) { g.ellipse(x, by + 1.6, 0.21, 0.09, { fill: '#e9e4d2', stroke: '#b8ad8c', lw: 'hair' }); g.ellipse(x, by - 1.6, 0.21, 0.09, { fill: '#e9e4d2', stroke: '#b8ad8c', lw: 'hair' }); }
    g.rect(106.0, by - 1.3, 3.5, 2.6, { fill: '#efe9d6' });
    [0.55, -0.55].forEach(function (y) { K.bar(g, [[106.0, by + y], [109.5, by + y]], 0.06, P.truss); });
    G.bags(g, 106.5, by + 0.62, 2.8, 0.66, 341, { bw: 0.4, bh: 0.32, skip: 0.12 }); G.bags(g, 106.5, by - 1.28, 2.8, 0.66, 342, { bw: 0.4, bh: 0.32, skip: 0.12 }); G.bags(g, 106.9, by - 0.4, 2.0, 0.8, 343, { bw: 0.4, bh: 0.38, skip: 0.3 });
    g.circle(106.25, by + 0.2, 0.18, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.circle(106.25, by - 0.25, 0.18, { fill: '#c9cdd6', stroke: INK, lw: 'hair' });
    if (g.px > 14) [[107.0, 1.2], [108.3, 1.2], [107.6, -1.25], [109.0, -1.2]].forEach(function (q) { g.rect(q[0], by + q[1], 0.12, 0.08, { fill: '#3a3f52', stroke: INK, lw: 'hair' }); g.circle(q[0] + 0.09, by + q[1] + 0.04, 0.015, { fill: '#5ad07a' }); });
    g.circle(109.3, by + 0.9, 0.05, { fill: '#fffbe0', stroke: INK, lw: 'hair' });
    g.rect(109.68, by - 0.64, 0.5, 1.28, { fill: '#aeb4c0' }); g.rect(109.72, by - 0.635, 0.08, 1.27, { fill: '#cfd3da', stroke: INK, lw: 'fine' });   // closed hatch
  });
  /* ---------------- Tranquility end-on (C–C centre) ---------------- */
  S.back({ z: -30, name: 'tranq end C', bbox: [109.7, -32.3, 114.3, -27.7] }, function (g) {
    ringIn(g, 112, by, [0, '#d6d8dc', 0, '#d6d8dc']);
    g.rect(111.0, by + AIS, 2.0, 0.5, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); g.rect(111.2, by + 0.4, 0.08, 0.65, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.rect(112.72, by + 0.4, 0.08, 0.65, { fill: '#8d93a0', stroke: INK, lw: 'hair' });   // ARED side-on
    g.rrect(112 - 0.76, by - 0.76, 1.52, 1.52, 0.3, { fill: '#c9cdd6', stroke: INK, lw: 'hair', alpha: 0.5 }); g.rrect(112 - 0.5, by - 0.5, 1.0, 1.0, 0.25, { fill: '#d6d2c2', stroke: INK, lw: 'fine' });   // Bishop's bell beyond
    G.leaf(g, 110.9, by + 0.6, 1.2, -PI / 2 - 0.2, '#cfd3da');
  });
});
