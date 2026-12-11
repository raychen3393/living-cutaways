/* ISS part — view A–A, US segment: Z13 Unity, Z14 Z1 truss, Z15–16 Destiny, Z17 S0 + mobile base (static parts),
   Z18 Harmony, Z19 PMA-2/IDA-2, Z20 PMA-3/IDA-3/Dragon A; shared Dragon and Cygnus interiors (G.dragonDraw, G.cygnusDraw).
   Static (BACK) unless noted. World = (X, H). */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, TAU = XS.TAU, PI = Math.PI;
  function R(g, x, y, w, h, f, lw) { g.rect(x, y, w, h, { fill: f, stroke: INK, lw: lw || 'fine' }); }
  var AIS = 1.05, RD = 0.86;
  G.AIS = AIS; G.RD = RD;
  /* stand-off bands + aisle lines for a US module laid along x from x0..x1 around axis y=cy */
  G.usAisle = function (g, x0, x1, cy) {
    [1, -1].forEach(function (s) { g.rect(x0, cy + s * AIS - (s > 0 ? 0 : 0.1), x1 - x0, 0.1, { fill: '#c5c9d2' }); if (g.px > 22) { g.line(x0, cy + s * (AIS + 0.03), x1, cy + s * (AIS + 0.03), { stroke: P.water, lw: 'hair' }); g.line(x0, cy + s * (AIS + 0.06), x1, cy + s * (AIS + 0.06), { stroke: '#5f9a5a', lw: 'hair' }); } g.line(x0, cy + s * AIS, x1, cy + s * AIS, { stroke: INK, lw: 'fine' }); });
    g.shade(x0, cy + AIS - 0.15, x1 - x0, 0.15, 0.1);
  };
  /* ---------- shared vehicle drawings (local frame: docking end at origin, body along +x) ---------- */
  var dragM = { c: 0, v: false, p: G.dragonProf(0, 1), th: 0.07, skin: '#f4f4ef', fill: '#eceae2', bh: [[0, G.HR, 0.6], [4.4, 0, 1.85]] };
  G.dragM = dragM;
  G.dragonDraw = function (g, o) {
    o = o || {};
    // trunk (hollow, unpressurised): cells on one half, radiator on the other, fins
    g.rect(4.4, -1.85, 3.7, 3.7, { fill: '#555b6e' }); g.rect(4.45, 1.6, 3.6, 0.25, { fill: P.cell }); g.rect(4.45, -1.85, 3.6, 0.25, { fill: '#f2f1ea' }); g.poly([7.2, 1.85, 8.1, 1.85, 8.1, 2.3], { fill: '#f4f4ef', stroke: INK, lw: 'fine' }); g.poly([7.2, -1.85, 8.1, -1.85, 8.1, -2.3], { fill: '#f4f4ef', stroke: INK, lw: 'fine' });
    G.shellBack(g, dragM);
    g.poly([3.9, -1.9, 4.4, -1.85, 4.4, 1.85, 3.9, 1.9, 4.15, 0], { fill: '#3a3f52' });   // heat shield
    // cabin: seats (two in profile) facing the touchscreens, cargo pallets, windows
    g.rect(2.9, -1.5, 1.0, 3.0, { fill: '#d6d8dc' }); G.bags(g, 3.25, -1.3, 0.6, 2.6, 91, { bw: 0.6, bh: 0.42, skip: 0.1 });
    [[0.55, 1], [-0.35, 1]].forEach(function (q) { g.push().translate(2.55, q[0]); g.poly([0, 0, 0.3, 0.12, 0.3, -0.5, -0.45, -0.62, -0.5, -0.5, 0.1, -0.4], { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.pop(); });
    g.rect(1.6, -0.5, 0.06, 1.4, { fill: '#2c3040', stroke: INK, lw: 'hair' }); if (g.px > 12) { [0.5, 0.05, -0.4].forEach(function (y, i) { g.rect(1.66, y, 0.03, 0.36, { fill: ['#9fd0ee', '#bfe6c8', '#9fd0ee'][i] }); }); }
    g.rrect(2.0, -1.2, 0.3, 0.5, 0.08, { fill: '#7fc0ea', stroke: INK, lw: 'hair' }); g.rrect(2.9, 0.9, 0.3, 0.5, 0.08, { fill: '#7fc0ea', stroke: INK, lw: 'hair' });
    if (g.px > 14) { g.rect(0.9, 0.5, 0.5, 0.45, { fill: '#cfd3da', stroke: INK, lw: 'hair' }); g.line(0.9, 0.5, 0.9, 0.95, { stroke: '#7d8fb3', lw: 'fine' }); G.bag(g, 1.2, -0.75, 0.4, 0.3, 0.3, '#f0a04a'); }
    G.shellFront(g, dragM);
    // nose cone lid hinged open, abort-engine pods, thruster ports
    g.push().translate(0.2, 0.75).rotate(o.lid == null ? 1.9 : o.lid); g.path(function (c) { c.moveTo(0, 0); c.quadraticCurveTo(-0.9, -0.75, 0, -1.5); c.closePath(); }, { fill: '#f4f4ef', stroke: INK, lw: 'fine' }); g.pop();
    [1, -1].forEach(function (s) { g.ellipse(3.2, s * 1.95, 0.55, 0.14, { fill: '#e2e0d8', stroke: INK, lw: 'fine' }); if (g.px > 14) { g.circle(3.5, s * 2.0, 0.05, { fill: '#3a3f52' }); g.circle(0.7, s * 0.85, 0.03, { fill: '#3a3f52' }); } });
    if (o.ring) { g.rect(-o.ring, -0.62, o.ring + 0.02, 0.1, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.rect(-o.ring, 0.52, o.ring + 0.02, 0.1, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.rect(-o.ring - 0.06, -0.66, 0.06, 1.32, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); }
  };
  var cygM = { c: 0, v: false, p: [[0, 1.0], [0.31, 1.535], [5.11, 1.535], [5.11, 1.2], [6.39, 1.2]], th: 0.08, skin: '#d9dbe0', fill: '#e9e7df', bh: [[0, G.HC, 1.0], [5.11, 0, 1.535], [6.39, 0, 1.2]] };
  G.cygM = cygM;
  G.cygnusDraw = function (g, o) {
    o = o || {};
    if (o.solid) { g.poly(G.shellGeom(cygM).fill, { fill: '#c9ccd4', stroke: INK, lw: 'obj' }); if (g.px > 8) for (var i = 1; i < 5; i++) g.line(0.31 + i, -1.5, 0.31 + i, 1.5, { stroke: '#9aa0ac', lw: 'hair' }); g.rect(5.11, -1.2, 1.28, 2.4, { fill: P.foil, stroke: INK, lw: 'fine' }); }
    else {
      G.shellBack(g, cygM); g.rect(5.15, -1.15, 1.2, 2.3, { fill: '#6b7288' });
      G.bags(g, 0.45, 0.5, 4.5, 0.96, 95, { bw: 0.5, bh: 0.32, skip: 0.06 }); G.bags(g, 0.45, -1.46, 4.5, 0.96, 96, { bw: 0.5, bh: 0.32, skip: 0.06 });
      if (g.px > 10) { g.line(0.4, 0.45, 5.0, 0.45, { stroke: '#7d8fb3', lw: 'fine' }); g.line(0.4, -0.45, 5.0, -0.45, { stroke: '#7d8fb3', lw: 'fine' }); G.lum(g, 2.0, 0.38, 0.9); g.rect(4.3, -0.3, 0.45, 0.4, { fill: '#7fb0e0', stroke: INK, lw: 'hair' }); }
      g.circle(5.5, 0.6, 0.25, { fill: '#c9a23f', stroke: INK, lw: 'fine' }); g.circle(5.5, -0.6, 0.25, { fill: '#5f9a5a', stroke: INK, lw: 'fine' }); g.circle(6.0, 0, 0.18, { fill: '#c9cdd6', stroke: INK, lw: 'hair' });
      G.shellFront(g, cygM);
    }
    g.poly([6.39, -0.2, 6.39, 0.2, 6.7, 0.32, 6.7, -0.32], { fill: '#3a3f52', stroke: INK, lw: 'fine' });
    g.rect(2.5, 1.535, 0.2, 0.3, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.circle(2.6, 1.9, 0.09, { fill: '#fff', stroke: INK, lw: 'fine' });   // grapple pin (forward side)
  };

  /* ---------------- Z13 Unity ---------------- */
  S.back({ z: -30, name: 'Z13 unity', bbox: [-2.74, -2.3, 2.74, 2.3] }, function (g) {
    G.usAisle(g, -2.3, 2.3, 0);
    // forward half: deck/overhead stowage racks in section, port rack in elevation
    G.rackSec(g, 0.7, AIS, 1.05, RD, 11, 'stow'); G.rackSec(g, 0.7, -AIS - RD, 1.05, RD, 12, 'stow'); G.rackFront(g, 0.72, -1.0, 1.05, 2.0, 'NOD1P4', '#e2ddd0');
    g.rect(1.8, -1.0, 0.45, 2.0, { fill: '#d0d4d8' });
    // aft half: galley. pantry bins behind fabric doors above and below
    R(g, -2.25, AIS, 1.5, RD - 0.1, '#d9d2bc'); R(g, -2.25, -AIS - RD + 0.1, 1.5, RD - 0.1, '#d9d2bc'); if (g.px > 14) { G.bags(g, -2.2, AIS + 0.05, 1.4, 0.65, 13, { bw: 0.35, bh: 0.3 }); G.bags(g, -2.2, -AIS - RD + 0.15, 1.4, 0.65, 14, { bw: 0.35, bh: 0.3 }); }
    g.rect(-2.28, -1.0, 1.55, 2.0, { fill: '#e2ddd0', stroke: INK, lw: 'hair' });
    R(g, -1.72, 0.18, 0.4, 0.5, '#d6d8dc'); if (g.px > 16) { g.circle(-1.52, 0.52, 0.06, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.rect(-1.56, 0.26, 0.08, 0.1, { fill: P.water }); }
    R(g, -2.2, 0.2, 0.42, 0.34, '#9aa0ac'); if (g.px > 16) { g.rect(-2.17, 0.23, 0.36, 0.14, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.rect(-2.14, 0.4, 0.1, 0.1, { fill: '#d3a53a' }); g.rect(-2.0, 0.4, 0.1, 0.1, { fill: '#d3a53a' }); }
    R(g, -1.2, 0.2, 0.42, 0.42, '#e9e7df');
    // table
    g.rect(-2.2, -0.42, 1.6, 0.07, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.rect(-1.45, -1.0, 0.1, 0.58, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    if (g.px > 14) { g.line(-2.6, -0.97, 0.4, -0.97, { stroke: '#8d93a0', lw: 'obj' }); for (var fl = 0; fl < 6; fl++) g.arc(-2.45 + fl * 0.55, -0.97, 0.09, 0, PI, { stroke: '#5a606c', lw: 'fine' }); }   // foot-loop bar
    if (g.px > 24) { [[-2.05, '#c8332b'], [-1.15, '#3d6fb0']].forEach(function (q) { g.rect(q[0], -0.35, 0.5, 0.05, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.rect(q[0] + 0.06, -0.3, 0.14, 0.09, { fill: q[1], stroke: INK, lw: 'hair' }); g.rect(q[0] + 0.26, -0.3, 0.16, 0.06, { fill: '#d9b46a', stroke: INK, lw: 'hair' }); }); }
    if (g.px > 20 && g.px < 24) { g.line(-2.1, -0.28, -1.0, -0.28, { stroke: '#c8332b', lw: 'hair' }); [[-1.95, '#c8332b'], [-1.82, '#f0c64a'], [-1.7, '#5f9a5a']].forEach(function (q) { g.rect(q[0], -0.32, 0.05, 0.12, { fill: q[1], stroke: INK, lw: 'hair' }); }); g.rect(-1.45, -0.32, 0.14, 0.03, { fill: '#d3a53a' }); g.rect(-1.25, -0.32, 0.12, 0.02, { fill: '#e8d9b0', stroke: INK, lw: 'hair' }); }
    // far wall: port hatch into Tranquility (lit), emblem discs and flags, tool crib
    G.hatchCBM(g, 0, 0, '#f6f2dc');
    if (g.px > 12) { ['#c8332b', '#3d6fb0', '#5f9a5a', '#d3a53a', '#7d5fb0', '#e8802e'].forEach(function (c, i) { g.circle(1.95 + (i % 2) * 0.18, 0.75 - Math.floor(i / 2) * 0.2, 0.07, { fill: c, stroke: INK, lw: 'hair' }); }); for (var i = 0; i < 5; i++) g.rect(1.86 + (i % 2) * 0.2, -0.2 - Math.floor(i / 2) * 0.16, 0.15, 0.1, { fill: ['#fff', '#c8332b', '#3d6fb0', '#f0c64a', '#e9e7df'][i], stroke: INK, lw: 'hair' }); }
    if (g.px > 30) { g.rect(1.85, -0.9, 0.36, 0.3, { fill: '#3a3f52', stroke: INK, lw: 'hair' }); for (i = 0; i < 4; i++) g.line(1.9 + i * 0.08, -0.85, 1.9 + i * 0.08, -0.65, { stroke: '#c9cdd6', lw: 1 }); }
    // zenith hatch closed (stowage in the Z1 dome), nadir hatch leaf
    g.rect(-0.64, 2.2, 1.28, 0.08, { fill: '#cfd3da', stroke: INK, lw: 'fine' }); g.rect(-0.64, 2.29, 1.28, 0.55, { fill: '#d6d8dc' }); G.bags(g, -0.6, 2.32, 1.2, 0.5, 15, { bw: 0.4, bh: 0.25 });
    G.lum(g, -1.9, 0.98, 0.9); G.lum(g, 0.9, 0.98, 0.9); G.rail(g, -0.75, 0.3, true); G.rail(g, 0.72, -0.3, true); G.laptop(g, 0.4, 0.55, 0.2, 5);
    G.leaf(g, 2.68, -0.635, 1.27, PI / 2 + 1.35); G.leaf(g, -0.64, -2.2, 1.27, 0.5, '#cfd3da');
  });
  /* ---------------- Z14 Z1 truss (frame + housings; wheels and dishes are dynamic in mech-ext) ---------------- */
  S.back({ z: -44, name: 'Z14 Z1', bbox: [-2.6, 2.2, 2.6, 10.6] }, function (g) {
    g.rect(-2.1, 2.9, 4.2, 4.0, { fill: '#39405a' });
    K.truss(g, [-2.1, 6.9], [2.1, 6.9], 4.0, { type: 'x', bays: 2, color: P.truss, member: 0.12 }); g.rect(-2.1, 2.9, 4.2, 4.0, { stroke: P.truss, lw: 'obj' });
    g.path(function (c) { c.moveTo(-1.2, 2.29); c.quadraticCurveTo(0, 3.4, 1.2, 2.29); c.closePath(); }, { fill: '#c9cdd6', stroke: INK, lw: 'fine' });
    R(g, -0.4, 6.2, 0.8, 0.5, '#b7bcc6'); R(g, -1.9, 4.2, 0.35, 0.5, '#9aa0ac', 'hair'); R(g, 1.55, 4.2, 0.35, 0.5, '#9aa0ac', 'hair');
    [-1.9, 1.9].forEach(function (x) { g.rect(x - 0.15, 6.35, 0.3, 0.3, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); });
    K.bar(g, [[0.3, 6.9], [1.2, 9.4]], 0.08, P.truss); K.bar(g, [[-0.3, 6.9], [-1.2, 8.6]], 0.08, P.truss); g.line(0, 6.9, 0, 8.2, { stroke: P.truss, lw: 'fine' });
    G.extRails(g, [[-2.1, 6.9], [2.1, 6.9]], 0.08);
    if (g.px > 40) { g.circle(1.7, 3.2, 0.03, { fill: '#3a3f52' }); g.line(1.72, 3.18, 1.95, 3.0, { stroke: '#c9cdd6', lw: 'hair' }); g.text('debris pit', 1.98, 2.98, { size: 0.07, fill: '#c9cdd6', align: 'left' }); }
  });
  /* ---------------- Z15 / Z16 Destiny ---------------- */
  function bayX(i) { return 3.55 + 1.12 * (i - 1); }
  G.labBayX = bayX;
  S.back({ z: -30, name: 'Z15 destiny aft', bbox: [2.74, -2.2, 6.95, 2.2] }, function (g) { destiny(g, 1, 3); });
  S.back({ z: -30, name: 'Z16 destiny fwd', bbox: [6.85, -2.2, 11.27, 2.2] }, function (g) { destiny(g, 4, 6); });
  function destiny(g, b0, b1) {
    var i, x;
    if (b0 === 1) G.usAisle(g, 3.3, 6.9, 0); else G.usAisle(g, 6.9, 10.7, 0);
    for (i = b0; i <= b1; i++) {
      x = bayX(i);
      G.rackFront(g, x, -1.0, 1.05, 2.0, 'LAB1P' + i);
      // overhead + deck in section
      G.rackSec(g, x, AIS + 0.1, 1.05, RD - 0.1, 100 + i, i === 4 || i === 5 ? 'stow' : 'av'); G.rackSec(g, x, -AIS - RD, 1.05, RD - 0.1, 110 + i, i === 5 ? 'stow' : 'av');
      if (i === 1) {   // -80 freezer + deck pump package
        [[0.28, 0.5], [0.77, 0.5], [0.28, -0.1], [0.77, -0.1]].forEach(function (q) { g.circle(x + q[0], q[1], 0.2, { fill: '#cfd3da', stroke: INK, lw: 'fine' }); if (g.px > 20) g.rect(x + q[0] - 0.03, q[1] - 0.14, 0.06, 0.1, { fill: '#8d93a0' }); });
        g.circle(x + 0.5, -1.5, 0.1, { fill: '#7f93b0', stroke: INK, lw: 'hair' }); g.rect(x + 0.7, -1.7, 0.25, 0.3, { fill: '#b7bcc6', stroke: INK, lw: 'hair' });
      } else if (i === 2) {
        for (var k = 0; k < 8; k++) g.rect(x + 0.06 + (k % 2) * 0.48, -0.9 + Math.floor(k / 2) * 0.42, 0.44, 0.38, { fill: k === 5 ? '#d6d0b8' : '#dcdad2', stroke: INK, lw: 'hair' }); if (g.px > 24) g.poly([x + 0.66, -0.02, x + 0.78, -0.02, x + 0.72, 0.09], { fill: '#f0c64a', stroke: INK, lw: 'hair' });
        g.rect(x + 0.1, -1.75, 0.3, 0.6, { fill: '#c9b98a', stroke: INK, lw: 'hair' }); g.rect(x + 0.5, -1.75, 0.3, 0.6, { fill: '#c9b98a', stroke: INK, lw: 'hair' }); if (g.px > 12) K.fan(g, x + 0.88, -1.3, 0.1, 0, { blades: 4 });
        if (g.px > 14) { g.rect(x + 0.3, 1.4, 0.4, 0.3, { fill: P.magenta, stroke: INK, lw: 'hair' }); g.line(x + 0.4, 1.42, x + 0.4, 1.6, { stroke: '#5f9a5a', lw: 'fine' }); g.line(x + 0.55, 1.42, x + 0.55, 1.62, { stroke: '#5f9a5a', lw: 'fine' }); }
      } else if (i === 3) {   // glovebox
        g.rrect(x + 0.08, -0.25, 0.9, 0.6, 0.06, { fill: '#bfe0f0', stroke: INK, lw: 'fine' }); g.circle(x + 0.3, -0.12, 0.09, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.circle(x + 0.72, -0.12, 0.09, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.ellipse(x + 1.0, 0.1, 0.07, 0.2, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
        if (g.px > 22) { g.rect(x + 0.08, 0.35, 0.9, 0.05, { fill: '#f0c64a' }); for (k = 0; k < 9; k++) g.rect(x + 0.08 + k * 0.1, 0.35, 0.05, 0.05, { fill: '#1c2340' }); g.rect(x + 0.46, -0.05, 0.1, 0.06, { fill: '#8d93a0' }); }
      } else if (i === 4) {   // combustion rack; window rack in the deck
        g.circle(x + 0.52, 0.2, 0.3, { fill: '#b7bcc6', stroke: INK, lw: 'fine' }); g.circle(x + 0.52, 0.2, 0.2, { fill: '#55607a', stroke: INK, lw: 'hair' }); g.rrect(x + 0.15, -0.9, 0.2, 0.6, 0.1, { fill: '#5f9a5a', stroke: INK, lw: 'hair' }); g.rrect(x + 0.45, -0.9, 0.2, 0.6, 0.1, { fill: '#c9cdd6', stroke: INK, lw: 'hair' });
      } else if (i === 5) {   // fluids rack: microscope + fold-down shelf
        g.rect(x + 0.2, 0.0, 0.6, 0.6, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); g.rect(x + 0.42, 0.2, 0.12, 0.3, { fill: '#2c3040' }); g.rect(x + 0.1, -0.3, 0.85, 0.05, { fill: '#b7bcc6', stroke: INK, lw: 'hair' });
      } else {   // robotics workstation
        g.rect(x + 0.05, -0.95, 0.95, 1.9, { fill: '#c5c9d2', stroke: INK, lw: 'hair' });
        [0.55, 0.2, -0.15].forEach(function (y, n) { K.screen(g, x + 0.33, y, 0.4, 0.3, { kind: n === 1 ? 'graph' : 'lines', seed: 20 + n }); });
        g.rect(x + 0.12, -0.5, 0.14, 0.14, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(x + 0.78, -0.55, 0.07, 0.22, { fill: '#2c3040', stroke: INK, lw: 'hair' });
      }
    }
    if (b0 === 1) {
      // CEVIS bike frame (pedals dynamic), cone end fittings, hatch leaf
      K.bar(g, [[4.05, -1.0], [4.3, -0.55], [4.85, -0.55]], 0.06, 'steel'); g.rect(4.75, -0.55, 0.1, 0.75, { fill: '#3a3f52', stroke: INK, lw: 'hair' }); g.rect(4.0, -0.1, 0.1, 0.3, { fill: '#2c3040', stroke: INK, lw: 'hair' });
      G.laptop(g, 3.75, 0.1, -0.2, 3); G.leaf(g, 2.8, 0.635, 1.27, PI / 2 - 0.25); g.rect(2.8, -1.1, 0.5, 2.2, { fill: '#d0d4d8' });
      // heat exchanger on the zenith skin
      g.rect(3.55, 2.16, 0.9, 0.36, { fill: '#b7bcc6', stroke: INK, lw: 'fine' }); if (g.px > 14) for (i = 0; i < 8; i++) g.line(3.6 + i * 0.11, 2.2, 3.6 + i * 0.11, 2.48, { stroke: INK, lw: 'hair' });
      G.lum(g, 3.6, 0.98, 0.9); G.lum(g, 5.8, 0.98, 0.9);
    } else {
      // window rack: the 51 cm window, camera on a bracket, shutter outside
      g.rect(7.0, -2.1, 0.86, 1.05, { fill: '#aeb4c0' }); g.rect(7.17, -2.08, 0.52, 0.08, { fill: '#9fd8f4', stroke: INK, lw: 'fine' }); g.poly([7.2, -1.95, 7.66, -1.95, 7.9, -1.1, 6.96, -1.1], { fill: '#cfeafa', alpha: 0.5 });
      g.rect(7.33, -1.7, 0.2, 0.25, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(7.38, -1.9, 0.1, 0.2, { fill: '#555b6e', stroke: INK, lw: 'hair' }); G.leaf(g, 7.7, -2.2, 0.55, -0.9, '#8d93a0');
      G.bags(g, 6.3, 0.72, 2.6, 0.3, 121, { bw: 0.44, bh: 0.28, skip: 0.1 });
      g.rect(9.45, 2.16, 0.9, 0.36, { fill: '#b7bcc6', stroke: INK, lw: 'fine' }); if (g.px > 14) for (i = 0; i < 8; i++) g.line(9.5 + i * 0.11, 2.2, 9.5 + i * 0.11, 2.48, { stroke: INK, lw: 'hair' });
      G.laptop(g, 8.3, 0.4, 0.15, 4); G.laptop(g, 10.35, 0.5, -0.2, 7); g.rect(10.72, -1.1, 0.5, 2.2, { fill: '#d0d4d8' }); G.leaf(g, 11.2, -0.635, 1.27, PI / 2 + 0.3);
      G.lum(g, 7.4, 0.98, 0.9); G.lum(g, 9.6, 0.98, 0.9);
      if (g.px > 26) { g.rect(7.95, -0.6, 0.3, 0.12, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(8.25, -0.58, 0.25, 0.08, { fill: '#555b6e' }); g.rect(6.95, 0.1, 0.08, 0.08, { fill: '#f6e27a', stroke: INK, lw: 'hair' }); }
    }
    G.extRails(g, [[b0 === 1 ? 3.4 : 7.0, 2.14], [b0 === 1 ? 6.9 : 10.6, 2.14]], 0.07); G.extRails(g, [[b0 === 1 ? 3.4 : 7.9, -2.14], [b0 === 1 ? 6.9 : 10.6, -2.14]], -0.07);
  }
  /* ---------------- Z17 S0 truss in section + struts + mobile base and Dextre (tier 1 beyond) ---------------- */
  S.back({ z: -44, name: 'Z17 S0', bbox: [4.4, 2.1, 15.6, 9.0] }, function (g) {
    var T = G.T, hex = [T.x0, 5.3, 5.5, T.h0, 8.5, T.h0, T.x1, 5.3, T.x1, 7.5, 8.5, T.h1, 5.5, T.h1, T.x0, 7.5];
    g.poly(hex, { fill: '#39405a' });
    [5.2, 6.4, 7.6, 8.8].forEach(function (x, i) { K.bar(g, [[x, 2.14], [i < 2 ? 5.6 : 8.4, T.h0]], 0.1, P.truss); });
    K.bar(g, [[T.x0, 5.3], [8.5, T.h1]], 0.09, P.trussSh); K.bar(g, [[T.x1, 5.3], [5.5, T.h1]], 0.09, P.trussSh); K.bar(g, [[5.5, T.h0], [5.5, T.h1]], 0.09, P.trussSh); K.bar(g, [[8.5, T.h0], [8.5, T.h1]], 0.09, P.trussSh);
    var pts = []; for (var i = 0; i < hex.length; i += 2) pts.push([hex[i], hex[i + 1]]); K.bar(g, pts, 0.15, P.truss, { close: true });
    [[5.75, 4.5], [7.5, 4.5], [5.75, 7.2], [7.5, 7.2]].forEach(function (q, k) { R(g, q[0], q[1], 0.7, 1.0, '#9aa0ac'); if (g.px > 14) { g.rect(q[0] + 0.05, q[1] + 0.05, 0.6, 0.12, { fill: '#c9cdd6' }); g.circle(q[0] + 0.55, q[1] + 0.8, 0.03, { fill: '#5ad07a' }); } });
    if (g.px > 12) { [[6.8, 5.9], [7.0, 6.1], [7.2, 5.9], [6.9, 6.6], [7.15, 6.5]].forEach(function (q) { g.circle(q[0], q[1], 0.06, { fill: '#55607a', stroke: INK, lw: 'hair' }); }); g.circle(6.6, 5.2, 0.03, { fill: P.nh3 }); g.circle(6.75, 5.2, 0.03, { fill: P.nh3 }); R(g, 8.4, 6.1, 0.4, 0.3, '#d3a53a', 'hair'); }
    // rails on the forward face, MT cart + MBS (they stand at P +8, beyond the cut)
    g.rect(9.3, 4.95, 0.12, 0.12, { fill: P.rail, stroke: INK, lw: 'hair' }); g.rect(9.3, 7.75, 0.12, 0.12, { fill: P.rail, stroke: INK, lw: 'hair' });
    R(g, 9.42, 4.8, 0.78, 3.2, '#aeb4c0'); if (g.px > 14) { g.circle(9.5, 5.0, 0.1, { fill: '#55607a', stroke: INK, lw: 'hair' }); g.circle(9.5, 7.8, 0.1, { fill: '#55607a', stroke: INK, lw: 'hair' }); g.circle(9.85, 6.9, 0.22, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }
    R(g, 10.2, 4.4, 1.4, 4.0, '#c9cdd6'); g.rect(10.3, 4.5, 1.2, 0.5, { fill: P.foil, stroke: INK, lw: 'hair' }); g.rect(10.75, 6.2, 0.3, 0.4, { fill: '#e9e7df', stroke: INK, lw: 'hair' });
    // Dextre standing on the MBS pointing forward
    K.bar(g, [[11.6, 6.4], [15.3, 6.4]], 0.4, P.arm); g.rect(12.3, 6.1, 0.5, 0.6, { fill: '#e2e0d8', stroke: INK, lw: 'hair' }); g.rect(14.9, 5.2, 0.3, 2.4, { fill: P.arm, stroke: INK, lw: 'fine' });
    g.circle(15.05, 7.6, 0.2, { fill: P.armRed, stroke: INK, lw: 'hair' }); g.circle(15.05, 5.2, 0.2, { fill: P.armRed, stroke: INK, lw: 'hair' });
    if (g.px > 14) { g.rect(13.0, 6.62, 0.12, 0.3, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.rect(13.25, 6.62, 0.12, 0.3, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }
    G.extRails(g, [[5.6, T.h1], [8.4, T.h1]], 0.1); [[5.8, 8.68], [7.9, 8.68]].forEach(function (q) { g.rect(q[0], q[1], 0.3, 0.08, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); });
  });
  /* ---------------- Z18 Harmony ---------------- */
  /* a crew-quarter booth in section. (x,y) bottom-left of the 1.05 x 0.86 box; up = +1 if the aisle is below it */
  G.crewQ = function (g, x, y, w, h, seed) {
    g.rect(x, y, w, h, { fill: '#e6dfcf', stroke: INK, lw: 'fine' }); g.rect(x + 0.04, y + 0.04, w - 0.08, h - 0.08, { fill: '#f1ead8' });
    if (g.px < 14) return; g.rrect(x + w * 0.12, y + h * 0.2, w * 0.3, h * 0.6, 0.08, { fill: ['#5f7fae', '#7a9a6a', '#b06a5a', '#8a7ab0'][seed % 4], stroke: INK, lw: 'hair' });
    g.rect(x + w * 0.6, y + h * 0.5, w * 0.3, h * 0.25, { fill: '#2c3040', stroke: INK, lw: 'hair' }); g.rect(x + w * 0.62, y + h * 0.53, w * 0.26, h * 0.19, { fill: '#9fd0ee' });
    if (g.px > 30) { g.rect(x + w * 0.6, y + h * 0.15, 0.1, 0.08, { fill: '#f4e9c8', stroke: INK, lw: 'hair' }); g.rect(x + w * 0.74, y + h * 0.15, 0.1, 0.08, { fill: '#cfe3f2', stroke: INK, lw: 'hair' }); g.circle(x + w * 0.52, y + h * 0.85, 0.03, { fill: '#fffbe0', stroke: INK, lw: 'hair' }); }
    /* r4: reads as a bedroom: sleeping-bag zip and pillow strap, a fan grille, a name tag on the folding door edge */
    g.line(x + w * 0.27, y + h * 0.24, x + w * 0.27, y + h * 0.76, { stroke: INK, lw: 'hair' }); g.rect(x + w * 0.14, y + h * 0.66, w * 0.26, h * 0.1, { fill: '#e9e4d2', stroke: INK, lw: 'hair' });
    g.circle(x + w * 0.87, y + h * 0.33, 0.06, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); if (g.px > 30) { g.line(x + w * 0.87 - 0.05, y + h * 0.33, x + w * 0.87 + 0.05, y + h * 0.33, { stroke: INK, lw: 'hair' }); g.line(x + w * 0.87, y + h * 0.33 - 0.05, x + w * 0.87, y + h * 0.33 + 0.05, { stroke: INK, lw: 'hair' }); }
    g.rect(x + 0.02, y + 0.04, 0.035, h - 0.08, { fill: '#cfc8b4', stroke: INK, lw: 'hair' });
    if (g.px > 40) { g.rect(x + w * 0.44, y + h * 0.04, 0.34, 0.09, { fill: '#fff', stroke: INK, lw: 'hair' }); g.text('CREW CABIN ' + seed, x + w * 0.61, y + h * 0.04 + 0.045, { size: 0.045, fill: INK, align: 'center', baseline: 'middle' }); }
  };
  S.back({ z: -30, name: 'Z18 harmony', bbox: [11.27, -2.3, 18.47, 2.3] }, function (g) {
    G.usAisle(g, 11.8, 17.95, 0); var i;
    g.rect(11.33, -1.1, 0.5, 2.2, { fill: '#d0d4d8' });
    // bay A: crew quarters (deck + overhead in section, port door in elevation)
    G.crewQ(g, 12.07, AIS + 0.1, 1.05, RD, 1); G.crewQ(g, 12.07, -AIS - RD - 0.1, 1.05, RD, 2);
    g.rect(12.07, -1.0, 1.05, 2.0, { fill: '#e6dfcf', stroke: INK, lw: 'fine' }); g.rect(12.15, -0.95, 0.9, 1.9, { fill: '#d9d2bc', stroke: INK, lw: 'hair' }); g.line(12.6, -0.95, 12.6, 0.95, { stroke: INK, lw: 'hair' }); if (g.px > 20) { g.rect(12.2, 0.6, 0.3, 0.1, { fill: '#fff', stroke: INK, lw: 'hair' }); g.rect(12.7, -0.8, 0.25, 0.12, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); }
    // bay B: power conversion and computers
    G.rackSec(g, 13.19, AIS + 0.1, 1.05, RD, 31, 'av'); G.rackSec(g, 13.19, -AIS - RD - 0.1, 1.05, RD, 32, 'av'); G.rackFront(g, 13.19, -1.0, 1.05, 2.0, 'NOD2P4', '#c5c9d2'); if (g.px > 12) for (i = 0; i < 9; i++) g.line(13.3, -0.8 + i * 0.18, 14.1, -0.8 + i * 0.18, { stroke: '#8d93a0', lw: 'hair' });
    g.rect(13.05, 2.22, 0.9, 0.36, { fill: '#b7bcc6', stroke: INK, lw: 'fine' });
    // work area: fold-out table, vacuum cleaner, spares
    G.rackSec(g, 14.3, AIS + 0.1, 1.1, RD, 33, 'stow'); G.rackSec(g, 14.3, -AIS - RD - 0.1, 1.1, RD, 34, 'stow'); g.rect(14.3, -1.0, 1.15, 2.0, { fill: '#e2ddd0', stroke: INK, lw: 'hair' });
    g.rect(14.45, -0.25, 0.8, 0.05, { fill: '#b7bcc6', stroke: INK, lw: 'fine' }); g.line(14.5, -0.25, 14.8, -0.7, { stroke: '#8d93a0', lw: 'fine' });
    g.rrect(14.45, -0.98, 0.32, 0.22, 0.08, { fill: '#c8332b', stroke: INK, lw: 'hair' }); g.quad(14.77, -0.85, 15.1, -0.6, 15.0, -0.3, { stroke: '#555b6e', lw: 1.2 });
    if (g.px > 20) { ['#c8332b', '#3d6fb0', '#5f9a5a', '#f0c64a', '#e8802e', '#7d5fb0'].forEach(function (c, k) { g.poly([14.4 + k * 0.17, 0.9, 14.5 + k * 0.17, 0.9, 14.45 + k * 0.17, 0.76], { fill: c, stroke: INK, lw: 'hair' }); }); g.line(14.35, 0.9, 15.45, 0.9, { stroke: INK, lw: 'hair' }); }
    // hatch ring: far wall = Kibo hatch, brightly lit; nadir hatch closed with a small window
    G.hatchCBM(g, 16.3, 0, '#fff7d6'); g.rect(15.66, -2.2, 1.28, 0.08, { fill: '#cfd3da', stroke: INK, lw: 'fine' }); g.circle(16.3, -2.16, 0.1, { fill: '#7fc0ea', stroke: INK, lw: 'hair' }); g.rect(15.5, -2.45, 1.6, 0.2, { fill: '#aeb4c0', stroke: P.usSkin, lw: 'fine' });
    g.rect(15.5, -1.0, 0.16, 2.0, { fill: '#d0d4d8' }); g.rect(16.94, -1.0, 0.1, 2.0, { fill: '#d0d4d8' });
    K.bar(g, [[16.6, 0.9], [16.55, 2.0], [16.45, 3.4]], 0.15, '#aab0ba');
    // forward racks
    G.rackSec(g, 17.0, AIS + 0.05, 0.9, RD - 0.05, 35, 'stow'); G.rackSec(g, 17.0, -AIS - RD, 0.9, RD - 0.05, 36, 'stow'); G.rackFront(g, 17.0, -1.0, 0.95, 2.0, 'NOD2P1', '#e2ddd0');
    G.lum(g, 12.2, 0.98, 0.9); G.lum(g, 14.4, 0.98, 0.9); G.lum(g, 17.0, 0.98, 0.9); G.leaf(g, 18.4, 0.635, 1.27, PI / 2 - 0.3); G.rail(g, 15.55, 0.3, true); G.rail(g, 16.98, -0.3, true); G.laptop(g, 15.3, 0.45, 0.2, 9);
    G.extRails(g, [[11.9, 2.2], [15.5, 2.2]], 0.07); G.extRails(g, [[11.9, -2.2], [15.4, -2.2]], -0.07);
    g.rect(13.85, 2.2, 0.3, 0.14, { fill: '#e9e7df', stroke: INK, lw: 'hair' });   // Node 2 grapple fixture
  });
  /* ---------------- Z19 PMA-2 + IDA-2 ---------------- */
  S.back({ z: -30, name: 'Z19 pma2', bbox: [18.47, -1.3, 21.8, 1.3] }, function (g) {
    if (g.px > 10) for (var x = 18.7; x < 20.3; x += 0.3) { var r = 1.2 - (x - 18.47) * 0.269; g.line(x, -r + 0.06, x, r - 0.06, { stroke: '#2a2e40', lw: 'fine' }); }
    G.bag(g, 19.0, -0.8, 0.45, 0.3, 0.2); K.bar(g, [[18.5, 0.75], [19.6, 0.55], [21.3, 0.5]], 0.12, '#aab0ba');
    g.circle(19.4, 0.9, 0.09, { fill: '#e9e7df', stroke: INK, lw: 'hair' });
    [1, -1].forEach(function (s) { g.poly([21.4, s * 0.8, 21.7, s * 0.72, 21.7, s * 0.5, 21.4, s * 0.62], { fill: '#8d93a0', stroke: INK, lw: 'fine' }); if (g.px > 16) for (var i = 0; i < 3; i++) g.rect(20.5 + i * 0.3, s > 0 ? 0.8 : -0.88, 0.1, 0.08, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); });
  });
  /* ---------------- Z20 PMA-3 + IDA-3 + Dragon A (zenith), in A–A and again in D–D ---------------- */
  [[16.3, 'A'], [130, 'D']].forEach(function (q) {
    var cx = q[0];
    S.back({ z: -38, name: 'Z20 dragonA trunk ' + q[1], bbox: [cx - 2.4, 9.4, cx + 2.4, 13.4] }, function (g) {
      g.rect(cx - 1.85, 9.53, 3.7, 3.7, { fill: '#555b6e' }); g.rect(cx - 1.85, 9.58, 0.25, 3.6, { fill: P.cell }); g.rect(cx + 1.6, 9.58, 0.25, 3.6, { fill: '#f2f1ea' });
      g.poly([cx - 1.85, 12.3, cx - 1.85, 13.23, cx - 2.3, 13.23], { fill: '#f4f4ef', stroke: INK, lw: 'fine' }); g.poly([cx + 1.85, 12.3, cx + 1.85, 13.23, cx + 2.3, 13.23], { fill: '#f4f4ef', stroke: INK, lw: 'fine' });
    });
    S.back({ z: -30, name: 'Z20 dragonA ' + q[1], bbox: [cx - 2.3, 2.2, cx + 2.3, 9.6] }, function (g) {
      // PMA-3 ribs + vent hose
      if (g.px > 10) for (var y = 2.5; y < 4.0; y += 0.3) { var r = 1.2 - (y - 2.2) * 0.269; g.line(cx - r + 0.06, y, cx + r - 0.06, y, { stroke: '#2a2e40', lw: 'fine' }); }
      /* soft ribbed air duct from Harmony up through the PMA into the capsule, sagging a little between clips */
      var dpts = [[cx + 0.3, 2.0], [cx + 0.48, 3.0], [cx + 0.36, 4.2], [cx + 0.55, 5.3], [cx + 0.42, 6.2]];
      g.spline(dpts, { stroke: INK, lwWorld: 0.16, minLw: 1.4, cap: 'round' }); g.spline(dpts, { stroke: '#e3e6ec', lwWorld: 0.13, minLw: 1.1, cap: 'round' });
      if (g.px > 20) { var dl = XS.pathLen(dpts), dn = Math.round(dl / 0.07); for (var dj = 1; dj < dn; dj++) { var dq = XS.along(dpts, dj / dn * dl); if (dq) g.circle(dq[0], dq[1], 0.055, { stroke: '#9aa0ac', lw: 'hair' }); } }
      g.poly([cx - 1.9, 9.03, cx - 1.85, 9.53, cx + 1.85, 9.53, cx + 1.9, 9.03, cx, 9.28], { fill: '#3a3f52' });
      g.rect(cx - 1.5, 8.03, 3.0, 1.0, { fill: '#d6d8dc' }); G.bags(g, cx - 1.3, 8.4, 2.6, 0.55, 92, { bw: 0.42, bh: 0.5, skip: 0.1 });
      // four seats in two rows (backs to the heat shield, facing the nose), the three-screen panel swung down in front, bags behind the seats
      var dseat = function (x, y, sc, col, f) { g.push().translate(cx + x, y).scale(sc * f, sc);
        K.bar(g, [[-0.42, 0.08], [0.15, 0.02], [0.35, -0.42], [0.6, -0.45]], 0.17, col, { join: 'round' }); g.rrect(-0.62, -0.02, 0.24, 0.2, 0.08, { fill: col, stroke: INK, lw: 'hair' });
        g.rect(-0.1, 0.1, 0.06, 0.25, { fill: '#5a606c' }); g.pop(); };
      dseat(-0.45, 7.95, 0.8, '#4a5068', 1); dseat(0.75, 7.95, 0.8, '#4a5068', 1); dseat(-0.85, 7.75, 1, '#2c3040', 1); dseat(0.35, 7.75, 1, '#2c3040', 1);
      g.line(cx - 0.6, 6.95, cx + 0.95, 6.55, { stroke: '#5a606c', lw: 'fine' }); g.push().translate(cx - 0.35, 6.7).rotate(-0.25); g.rect(0, 0, 1.5, 0.3, { fill: '#2c3040', stroke: INK, lw: 'hair' });
      if (g.px > 12) [0.06, 0.53, 1.0].forEach(function (x, i) { g.rect(x, 0.05, 0.44, 0.2, { fill: ['#9fd0ee', '#bfe6c8', '#9fd0ee'][i] }); if (g.px > 40) { g.line(x + 0.05, 0.1, x + 0.38, 0.18, { stroke: '#3d6fb0', lw: 'hair' }); g.circle(x + 0.22, 0.15, 0.025, { fill: '#c8332b' }); } }); g.pop();
      if (g.px > 20) { g.rect(cx - 0.42, 5.2, 0.84, 0.07, { fill: '#8d93a0', stroke: INK, lw: 'fine' }); g.text('forward hatch', cx, 5.42, { size: 0.07, fill: '#5a606c', align: 'center', minPx: 6 }); }
      g.rrect(cx - 1.2, 6.95, 0.2, 0.4, 0.08, { fill: '#7fc0ea', stroke: INK, lw: 'hair' }); g.rrect(cx + 1.0, 6.95, 0.2, 0.4, 0.08, { fill: '#7fc0ea', stroke: INK, lw: 'hair' });
      G.bags(g, cx - 1.55, 7.55, 0.5, 0.45, 93, { bw: 0.25, bh: 0.22 }); G.bags(g, cx + 1.15, 7.4, 0.45, 0.5, 94, { bw: 0.22, bh: 0.25 });
      G.bag(g, cx + 1.1, 6.2, 0.4, 0.3, 0.3, '#f0a04a'); G.bag(g, cx - 0.95, 6.1, 0.4, 0.3, -0.2, '#f0a04a');
      // nose-cone lid, abort pods
      g.push().translate(cx - 0.75, 5.33).rotate(PI / 2 + 1.9); g.path(function (c) { c.moveTo(0, 0); c.quadraticCurveTo(-0.9, -0.75, 0, -1.5); c.closePath(); }, { fill: '#f4f4ef', stroke: INK, lw: 'fine' }); g.pop();
      [1, -1].forEach(function (s) { g.ellipse(cx + s * 1.95, 8.33, 0.14, 0.55, { fill: '#e2e0d8', stroke: INK, lw: 'fine' }); });
      G.leaf(g, cx - 0.42, 5.2, 0.8, 0.6); G.leaf(g, cx - 0.635, 2.26, 1.27, 2.6, '#cfd3da');
    });
  });
  /* ---------------- phantoms (parts in front of the cut) + tier-2 bodies behind ---------------- */
  S.front({ z: 5, name: 'phantoms A', bbox: [-2.3, -3, 19, 3], minPx: 7, maxPx: 40 }, function (g) {
    var d = { stroke: '#3d6fb0', lw: 'fine', dash: [7, 5], alpha: 0.75 };
    g.circle(0, 0, 2.0, d); g.circle(16.3, 0, 2.24, d);
    if (g.px > 18) { g.text('Quest — see B–B', 0, 1.82, { size: 0.16, fill: '#3d6fb0', align: 'center', halo: '#dfe3e6' }); g.text('Columbus — see D–D', 16.3, 2.06, { size: 0.16, fill: '#3d6fb0', align: 'center', halo: '#dfe3e6' }); }
  });
  S.back({ z: -60, name: 'tier2 A', bbox: [-6.4, -3.9, 9, 2.3] }, function (g) {
    var c = '#5d6788', st = { fill: c, stroke: '#7d88aa', lw: 'fine' };
    g.poly([-1.475, -2.24, 1.475, -2.24, 0.9, -3.74, -0.9, -3.74], st); g.rect(-6.25, -1.615, 4.0, 3.23, st); g.rect(2.24, -2.285, 6.6, 4.57, st);
  });
});
