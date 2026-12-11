/* TOWER BRIDGE part: z-ground.js — close-zoom life below the waterline (round 3):
   caisson skins, cutting edges and concrete lifts; London Clay fossils; things lost in the river gravel; the spring
   line under the banks; river-bed scour; eels, flounder, flotsam, foam and mooring chains; the bascule chamber floor
   (slime, ladder, caged gas jet, sump pump, puddle, rat, clearer water buffers). */
XS.part('towerbridge', function (S) {
  var K = XS.kit, INK = XS.INK, T = S.T, C = T.C, st = S.state, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, mixc = XS.col.mix, H = XS.hash;
  var SKINS = [28.4, 36.9, 45.4, 53.9];

  /* ================= caissons: riveted iron skins, cutting-edge shoes, concrete placed in lifts (FRONT, over the poché) ================= */
  [-1, 1].forEach(function (s) {
    S.front({ z: 1.5, name: 'caisson detail ' + (s < 0 ? 'N' : 'S'), minPx: 26, bbox: s > 0 ? [25.5, -18.6, 56.8, -9.4] : [-56.8, -18.6, -25.5, -9.4] }, function (g) {
      var c = g.ctx, y, i, px = g.px, rv = [];
      // lift lines in the concrete hearting: each day's pour left a faint level line and a laitance skin
      c.beginPath(); for (i = 0; i < 3; i++) { var a0 = SKINS[i] + 0.12, a1 = SKINS[i + 1] - 0.12; for (y = -15.3; y < -9.8; y += 0.85) { c.moveTo(s * a0, y + H(i, y * 7) * 0.08); c.lineTo(s * a1, y + H(i + 4, y * 7) * 0.08); } } g.paint({ stroke: '#d8d2c2', lw: 'hair', alpha: 0.55, dash: [7, 3] });
      // skins: 3/8 in plates, lapped every 4 ft and riveted; outer and inner skin with the 28 ft caisson between
      SKINS.forEach(function (a, k) {
        T.rect(g, s, a - 0.09, -16, 0.18, 6.4, { fill: '#30343e', stroke: INK, lw: 'hair' });
        c.beginPath(); for (y = -16 + 1.22; y < -9.7; y += 1.22) { c.moveTo(s * (a - 0.2), y); c.lineTo(s * (a + 0.2), y); } g.paint({ stroke: '#14171f', lw: 'fine' });
        for (y = -15.9; y < -9.7; y += 0.14) rv.push(s * (a - 0.045), y, s * (a + 0.045), y);
        // cutting edge: a heavy angle-iron shoe that the caisson was sunk on, flared inward
        g.poly(T.mx(s, [a - 0.3, -15.82, a + 0.3, -15.82, a + 0.09, -16.0, a - 0.09, -16.0]), { fill: '#262a33', stroke: INK, lw: 'hair' });
        g.poly(T.mx(s, [a - 0.09, -16.0, a + 0.09, -16.0, a, -16.28]), { fill: '#262a33', stroke: INK, lw: 'hair' });
      });
      // r4: rivet rows along every horizontal plate seam (double-riveted laps), flats of the cover strips
      SKINS.forEach(function (a) { for (y = -16 + 1.22; y < -9.7; y += 1.22) { for (var q = -0.16; q <= 0.16; q += 0.08) rv.push(s * (a + q), y + 0.05, s * (a + q), y - 0.05); g.rect(s * a - 0.2, y - 0.08, 0.4, 0.16, { fill: '#2a2e37', alpha: 0.6 }); } });
      if (px > 40) g.dots(rv, 0.016, '#7d8590');
      // r4: brick hearting on top of the concrete, where the pier brickwork begins (English bond, blue engineering brick)
      for (i = 0; i < 3; i++) { var b0 = SKINS[i] + 0.12, b1 = SKINS[i + 1] - 0.12; T.rect(g, s, b0, -10.5, b1 - b0, 0.9, { fill: '#5b4a46', stroke: INK, lw: 'hair' });
        if (px > 30) { c.beginPath(); for (y = -10.5 + 0.075; y < -9.6; y += 0.075) { c.moveTo(s * b0, y); c.lineTo(s * b1, y); } for (var yy = -10.5, kk = 0; yy < -9.6; yy += 0.075, kk++) for (var xx = b0 + (kk % 2 ? 0.0575 : 0); xx < b1; xx += kk % 2 ? 0.115 : 0.23) { c.moveTo(s * xx, yy); c.lineTo(s * xx, yy + 0.075); } g.paint({ stroke: '#3a2e2b', lw: 'hair' }); } }
      // r4: aggregate in the concrete: Thames ballast pebbles
      if (px > 45) { var pb = []; for (i = 0; i < 3; i++) { var p0 = SKINS[i] + 0.2, p1 = SKINS[i + 1] - 0.2; for (var q2 = 0; q2 < 130; q2++) { var qx = p0 + H(q2, i + 30) * (p1 - p0), qy = -15.8 + H(i + 31, q2) * 5.2; if (g.vis(s * qx - 0.1, qy - 0.1, s * qx + 0.1, qy + 0.1)) pb.push(s * qx, qy); } } g.dots(pb, 0.024, '#b7ad98'); }
      // the undercut footing where the clay was dug out under the cutting edge
      g.polyline(T.mp(s, [[25.9, -16], [27.0, -16.6], [28.4, -16.28], [36.9, -16.28], [45.4, -16.28], [53.9, -16.28], [55.3, -16.6], [56.4, -16]]), { stroke: '#4b4639', lw: 'fine', dash: [4, 3] });
      // a chalked tally left by the concrete gang, and a mason's bench mark on the granite
      if (px > 60) { g.text('LIFT 6  ✓✓✓', s * 41.2, -12.6, { size: 0.18, fill: '#ecebe3', font: 'mono', alpha: 0.75, minPx: 6 }); g.text('28 FT SQ', s * 49.6, -14.4, { size: 0.16, fill: '#ecebe3', font: 'mono', alpha: 0.6, minPx: 6 }); }
    });
  });

  /* ================= London Clay: faint bedding, fossils (BACK) ================= */
  var FOS = [
    { k: 'tooth', x: 2.4, y: -14.6, t: 'Shark tooth', d: 'London Clay was laid down in a warm sea about 50 million years ago. Shark teeth, glossy and dark, are among the commonest fossils dug out of it.' },
    { k: 'naut', x: -3.6, y: -15.4, t: 'Fossil nautilus', d: 'A coiled nautiloid shell, its chambers often filled with iron pyrites. The clay sea had nautiluses, turtles, crocodiles and sea snakes.' },
    { k: 'fruit', x: 13.5, y: -14.3, t: 'Fossil fruits', d: 'Seeds and fruits of tropical plants (palms, figs, mangroves) washed out to sea and were turned to pyrites. The clay holds hundreds of plant species.' },
    { k: 'nodule', x: -19.5, y: -15.8, t: 'Septarian nodule', d: 'A hard lump of cemented clay cracked inside and the cracks filled with calcite. Cut open, it shows a pale web; the Victorians burned them for "Roman cement".' },
    { k: 'crab', x: 64, y: -15.2, t: 'Fossil crab', d: 'Small crabs are often found curled up inside nodules in the clay.' },
    { k: 'sel', x: -20.4, y: -20.3, t: 'Selenite crystals', d: 'Clear blades of gypsum that grew inside the clay as its pyrite weathered. Navvies digging the foundations called them "toadstones"; they are common all through the London Clay.' },
    { k: 'nodule', x: 205, y: -11.5 }, { k: 'naut', x: -226, y: -10.8 }, { k: 'tooth', x: -96, y: -14.9 }, { k: 'fruit', x: 101, y: -15.6 }, { k: 'tooth', x: 250, y: -9.6 }
  ];
  function fossil(g, f) {
    if (f.k === 'sel') { selenite(g, f.x, f.y, 5); selenite(g, f.x + 0.3, f.y - 0.15, 9); return; }
    var sc = f.sc || 2.4; g.push().translate(f.x, f.y).scale(sc, sc); fossil0(g, { k: f.k, x: 0, y: 0 }); g.pop();     // round 4: drawn 2-3.5x (0.25-0.4 m)
  }
  function fossil0(g, f) {
    var x = f.x, y = f.y, c = g.ctx, i;
    if (f.k === 'tooth') { g.poly([x - 0.05, y, x + 0.05, y, x + 0.008, y + 0.1], { fill: '#3a3a44', stroke: INK, lw: 'hair' }); g.rect(x - 0.06, y - 0.025, 0.12, 0.028, { fill: '#8a7a60', stroke: INK, lw: 'hair' }); g.line(x - 0.015, y + 0.01, x, y + 0.07, { stroke: '#9aa0b0', lw: 'hair' }); }
    else if (f.k === 'naut') { g.circle(x, y, 0.13, { fill: '#bfa77e', stroke: INK, lw: 'fine' }); c.beginPath(); for (i = 0; i <= 40; i++) { var a = i * 0.32, r = 0.12 * Math.exp(-a * 0.16); c.lineTo(x + r * cos(a), y + r * sin(a)); } g.paint({ stroke: '#6d5b3e', lw: 'hair' }); if (g.px > 60) { c.beginPath(); for (i = 0; i < 9; i++) { var b = i * 0.7; c.moveTo(x + 0.04 * cos(b), y + 0.04 * sin(b)); c.lineTo(x + 0.125 * cos(b + 0.25), y + 0.125 * sin(b + 0.25)); } g.paint({ stroke: '#d9c9a0', lw: 'hair' }); } }
    else if (f.k === 'fruit') { [[0, 0, 0.035], [0.07, 0.02, 0.028], [0.03, 0.06, 0.03], [-0.05, 0.04, 0.022]].forEach(function (p) { g.ellipse(x + p[0], y + p[1], p[2] * 1.4, p[2], { fill: '#a89650', stroke: INK, lw: 'hair' }); }); g.line(x - 0.12, y - 0.03, x + 0.14, y + 0.02, { stroke: '#7d6f40', lw: 'fine' }); }
    else if (f.k === 'nodule') { g.ellipse(x, y, 0.42, 0.22, { fill: '#8b8270', stroke: INK, lw: 'fine' }); c.beginPath(); for (i = 0; i < 9; i++) { var a2 = i * 0.7 + H(i, x) * 0.4; c.moveTo(x + 0.05 * cos(a2), y + 0.03 * sin(a2)); c.lineTo(x + 0.3 * cos(a2 + 0.2), y + 0.15 * sin(a2 + 0.2)); } g.paint({ stroke: '#efe6c8', lw: 1.1 }); }
    else if (f.k === 'crab') { g.ellipse(x, y, 0.09, 0.06, { fill: '#8d7a5c', stroke: INK, lw: 'hair' }); g.line(x - 0.08, y + 0.02, x - 0.15, y + 0.06, { stroke: INK, lw: 'hair' }); g.line(x + 0.08, y + 0.02, x + 0.15, y + 0.06, { stroke: INK, lw: 'hair' }); g.circle(x - 0.15, y + 0.06, 0.025, '#8d7a5c'); g.circle(x + 0.15, y + 0.06, 0.025, '#8d7a5c'); g.ellipse(x, y - 0.1, 0.32, 0.17, { stroke: '#6c6556', lw: 'hair' }); }
  }
  function selenite(g, x, y, seed) {
    var n = 4 + ((H(seed, 7) * 4) | 0), k;
    for (k = 0; k < n; k++) { var an = -0.4 + H(seed, k) * 3.9, L = 0.12 + H(k, seed) * 0.26, w = L * 0.16, ca = cos(an), sa = sin(an), ox = x + 0.03 * cos(an), oy = y + 0.03 * sin(an);
      g.poly([ox, oy, ox + L * 0.75 * ca - w * sa, oy + L * 0.75 * sa + w * ca, ox + L * ca, oy + L * sa, ox + L * 0.75 * ca + w * sa, oy + L * 0.75 * sa - w * ca], { fill: '#e9e6da', stroke: '#4a463f', lw: 'hair', alpha: 0.88 });
      if (g.px > 60) g.line(ox, oy, ox + L * ca, oy + L * sa, { stroke: '#ffffff', lw: 'hair', alpha: 0.7 }); }
  }
  S.back({ z: -64, name: 'clay fossils', minPx: 22, bbox: [-276, -46, 296, -7] }, function (g) {
    var c = g.ctx, a = g.visX0(-275), b = g.visX1(295), y, x, k, stp = 1.5;
    // bedding: faint silty laminae a metre or two apart
    function topAt(x) { return Math.abs(x) < 118 ? -13.3 : Math.abs(x) > 140 ? -8.2 : -13.3 + (Math.abs(x) - 118) / 22 * 5.1; }
    function free(x, y) { var ax = Math.abs(x); return y < topAt(x) - 0.6 && !(ax > 25 && ax < 57.5 && y > -19.2); }
    // pale silt partings: faint laminae a metre or two apart
    c.beginPath(); for (y = -44; y < -7.5; y += 1.7) { for (x = Math.floor(a / stp) * stp, k = 0; x <= b; x += stp, k++) { var yy = y + 0.12 * sin(x * 0.07 + y); if (yy > topAt(x)) { k = -1; continue; } if (k === 0) c.moveTo(x, yy); else c.lineTo(x, yy); } } g.paint({ stroke: '#9b9483', lw: 'fine', alpha: 0.55 });
    // fissures: London Clay is famously fissured, short polished cracks at all angles
    var cx0 = Math.floor(a / 1.6), cx1 = Math.ceil(b / 1.6), cy, i, j, fx, fy, an, ln;
    c.beginPath(); for (i = cx0; i <= cx1; i++) for (cy = -27; cy < -8; cy++) { var hh = H(i * 1.7, cy * 3.1); if (hh > 0.55) continue; fx = i * 1.6 + H(cy, i) * 1.6; fy = cy * 1.6 + H(i, cy + 9) * 1.6; if (!free(fx, fy)) continue; an = H(i + 3, cy) * PI; ln = 0.25 + hh * 0.9;
      c.moveTo(fx, fy); c.lineTo(fx + ln * 0.5 * cos(an), fy + ln * 0.5 * sin(an)); c.lineTo(fx + ln * 0.55 * cos(an) + 0.05, fy + ln * 0.55 * sin(an) - 0.04); c.lineTo(fx + ln * cos(an + 0.15), fy + ln * sin(an + 0.15)); }
    g.paint({ stroke: '#4a463f', lw: 'hair', alpha: 0.85 });
    // selenite (gypsum) crystal clusters, very common in the weathered clay: clear blades in rosettes
    for (i = Math.floor(a / 7); i <= Math.ceil(b / 7); i++) for (j = 0; j < 4; j++) { if (H(i * 2.1, j + 40) > 0.55) continue; fx = i * 7 + H(i, j + 41) * 7; fy = -15 - j * 7 - H(j, i + 42) * 6; if (!free(fx, fy)) continue; selenite(g, fx, fy, i * 7 + j); }
    // extra fossils scattered through the clay (procedural, 1 per ~40 m2)
    var KINDS = ['tooth', 'naut', 'fruit', 'nodule', 'crab', 'tooth', 'fruit'];
    for (i = Math.floor(a / 6); i <= Math.ceil(b / 6); i++) for (j = 0; j < 5; j++) { if (H(i * 1.3, j + 60) > 0.5) continue; fx = i * 6 + H(i, j + 61) * 6; fy = -14.5 - j * 6 - H(j, i + 62) * 5; if (!free(fx, fy)) continue; if (g.vis(fx - 1, fy - 1, fx + 1, fy + 1)) fossil(g, { k: KINDS[(H(i, j + 63) * 7) | 0], x: fx, y: fy, sc: 2 + H(j, i + 64) * 1.5 }); }
    FOS.forEach(function (f) { if (g.vis(f.x - 1, f.y - 0.7, f.x + 1, f.y + 0.7)) fossil(g, f); });
  });
  FOS.forEach(function (f) { if (f.t) S.hotspot({ x: f.x, y: f.y, title: f.t, text: f.d, minPx: 40, priority: 5 }); });

  /* ================= the river gravel: lost and buried things; the spring line (BACK) ================= */
  S.back({ z: -63, name: 'gravel finds', minPx: 16, bbox: [-276, -14, 296, -4] }, function (g) {
    var c = g.ctx, i, px = g.px;
    // an elm pile from an older jetty, rotted off at bed level, with its iron shoe still on
    var py = T.bedY(-88);
    g.poly([-88.16, py - 0.5, -87.84, py - 0.45, -87.84, -12.0, -88.0, -12.35, -88.16, -12.0], { fill: '#5b4632', stroke: INK, lw: 'fine' });
    g.poly([-88.16, py - 0.5, -88.05, py - 0.25, -87.95, py - 0.38, -87.84, py - 0.45], { fill: '#3a2c20', stroke: INK, lw: 'hair' });
    g.poly([-88.12, -12.0, -87.88, -12.0, -88.0, -12.4], { fill: '#33302e', stroke: INK, lw: 'hair' });
    if (px > 30) { c.beginPath(); for (i = 0; i < 6; i++) { c.moveTo(-88.1 + i * 0.04, py - 0.6); c.lineTo(-88.1 + i * 0.04, -11.9); } g.paint({ stroke: '#46362a', lw: 'hair' }); }
    // a small anchor lost a century before, half buried
    g.push().translate(-24.5, -11.7).rotate(0.5); K.anchor(g, 0, 0, 0.7); g.pop();
    // clay tobacco pipes, a cartwheel tyre, a Roman pot sherd, oyster shells
    if (px > 30) { g.line(16, -11.3, 16.22, -11.28, { stroke: '#ece4d2', lw: 1.6 }); g.rect(15.95, -11.3, 0.04, 0.05, '#ece4d2'); g.line(16.3, -11.8, 16.42, -11.85, { stroke: '#ece4d2', lw: 1.4 }); }
    g.circle(79, -10.7, 0.55, { stroke: '#4a3a32', lwWorld: 0.05, minLw: 1 }); g.circle(79, -10.7, 0.5, { stroke: '#7a4a34', lw: 'hair' });
    g.path(function (c2) { c2.arc(-6, -11.3, 0.14, 0.3, 2.2); c2.arc(-6, -11.3, 0.11, 2.2, 0.3, true); c2.closePath(); }, { fill: '#b4502e', stroke: INK, lw: 'hair' });
    if (px > 30) [[-40.5, -11.5], [6, -12.2], [33, -10.8], [-62, -11.9], [104, -10.2]].forEach(function (p) { g.ellipse(p[0], p[1], 0.07, 0.035, { fill: '#d9d2c0', stroke: INK, lw: 'hair' }); });
    // the spring line: ground water held up by the clay seeps out where the gravel meets it
    [-1, 1].forEach(function (s) {
      g.rect(s > 0 ? 140 : -275, -7.12, 135 + (s > 0 ? 20 : 0), 0.14, { fill: '#5d7f8a', alpha: 0.55 });
      if (px > 30) { var d = []; for (i = 0; i < 40; i++) d.push(s * (142 + i * 3.3 + H(i, 9) * 2), -7.05 - H(i, 10) * 0.12); g.dots(d, 0.028, '#a8c7cf'); }
    });
  });
  S.hotspot({ x: -88, y: -10.6, title: 'Old jetty pile', text: 'Elm piles from earlier wharves and jetties survive for centuries in the wet gravel; the bridge builders met several when dredging the foundations.', minPx: 30, priority: 5 });
  S.hotspot({ x: -6, y: -11.3, title: 'Roman sherd', text: 'A scrap of red Samian ware. The Thames gravels round the Pool yield Roman, medieval and Tudor pottery, pipes and coins.', minPx: 40, priority: 5 });
  S.hotspot({ x: -200, y: -7.1, title: 'The spring line', text: 'Rain soaks through the gravel until it meets the watertight London Clay, then creeps sideways. Every deep cellar near the river had to be pumped or tanked.', minPx: 22, priority: 5 });

  /* ================= scour hollows beyond the protecting rubble (BACK, over the bed) ================= */
  S.back({ z: -59, name: 'scour hollows', minPx: 8, bbox: [-60, -11.5, 60, -9] }, function (g) {
    [-1, 1].forEach(function (s) { [[24.4, 28.3], [55.6, 59.5]].forEach(function (e) {
      var a0 = e[0], a1 = e[1], ym = (a0 + a1) / 2, yb = T.bedY(s * ym);
      g.poly(T.mx(s, [a0, T.bedY(s * a0), (a0 * 2 + a1) / 3, yb - 0.55, (a0 + a1 * 2) / 3, yb - 0.6, a1, T.bedY(s * a1)]), { fill: mixc(C.waterCut, '#1f2534', st.night * 0.7), stroke: INK, lw: 'fine' });
      g.polyline(T.mp(s, [[(a0 * 2 + a1) / 3 + 0.2, yb - 0.5], [(a0 + a1 * 2) / 3 - 0.2, yb - 0.55]]), { stroke: '#6b6a55', lw: 'hair' });
    }); });
  });

  /* ================= river life: eels, flounder, flotsam, foam, a mooring buoy and its chain (UNDER) ================= */
  var BUOY = [[-78, 'red'], [96, 'black']];
  S.under({ z: 46, name: 'river life', bbox: [-134, -11, 134, 3], minPx: 9 }, function (g, t) {
    var td = st.tide, c = g.ctx, i, x, y, px = g.px;
    // mooring buoys: iron cans on a ground chain; the chain lies slack along the bed at low water
    BUOY.forEach(function (b, k) {
      var bx = b[0] + 0.6 * sin(t * 0.05 + k), by = td, gx = b[0] - 6, gy = T.bedY(gx), sag = clamp(2.5 - (td + 7) * 0.2, 0.2, 2.4);
      if (!g.vis(gx - 1, gy - 1, bx + 2, by + 2)) return;
      K.chain(g, [gx, gy + 0.25], [bx, by - 0.6], { sag: sag, link: 0.18, color: '#4a3a32' });
      g.rect(gx - 0.5, gy - 0.1, 1.0, 0.35, { fill: '#3a3a34', stroke: INK, lw: 'fine' });       // the sinker
      g.poly([bx - 0.75, by - 0.6, bx + 0.75, by - 0.6, bx + 0.9, by + 0.5, bx - 0.9, by + 0.5], { fill: b[1] === 'red' ? '#9a3a2c' : '#2b2c30', stroke: INK, lw: 'obj' });
      g.rect(bx - 0.9, by + 0.5, 1.8, 0.12, { fill: '#55595e', stroke: INK, lw: 'fine' }); g.circle(bx, by + 0.75, 0.16, { stroke: INK, lw: 'fine' });
      if (px > 25) g.text('POOL ' + (k + 4), bx, by + 0.05, { size: 0.2, fill: '#e8e0c8', font: 'mono', minPx: 6 });
    });
    // eels nosing along the bed
    for (i = 0; i < 20; i++) {     // r4: one every ~13 m (was five across the river)
      var span = 9, x0 = -124 + i * 13 + H(i, 81) * 4, ph = t * 0.12 + i * 1.7, ex = x0 + span * 0.5 * sin(ph), dir = cos(ph) > 0 ? 1 : -1, ey = T.bedY(ex) + 0.25 + 0.1 * sin(t * 0.3 + i);
      if (!g.vis(ex - 1, ey - 0.5, ex + 1, ey + 0.5) || (Math.abs(ex) > 28.8 && Math.abs(ex) < 53.4) || Math.abs(ex) > 133) continue;
      c.beginPath(); for (var k = 0; k <= 10; k++) { var u = k / 10; c.lineTo(ex - dir * u * 0.75, ey + 0.05 * sin(u * 9 - t * 5 + i)); } g.paint({ stroke: '#3d3a26', lwWorld: 0.05, minLw: 1.2, cap: 'round' });
      g.circle(ex + dir * 0.02, ey + 0.01, 0.028, '#3d3a26');
    }
    // flounder lying flat on the mud; now and then one flaps up a puff of silt
    [[-58, 0], [12, 1], [71, 2], [-106, 3], [-122, 4], [-88, 5], [-31, 6], [33, 7], [52, 8], [94, 9], [118, 10]].forEach(function (f) {
      var fx = f[0], fy = T.bedY(fx) + 0.04, up = XS.loop(t + f[1] * 37, 60) * 60, hop = up < 2 ? sin(up / 2 * PI) * 0.25 : 0;
      if (!g.vis(fx - 0.5, fy - 0.2, fx + 0.5, fy + 0.6)) return;
      g.ellipse(fx, fy + hop, 0.22, 0.045, { fill: '#6d6748', stroke: INK, lw: 'hair' }); g.poly([fx + 0.2, fy + hop, fx + 0.32, fy + hop + 0.05, fx + 0.32, fy + hop - 0.05], { fill: '#6d6748', stroke: INK, lw: 'hair' });
      if (px > 40) g.circle(fx - 0.13, fy + hop + 0.03, 0.012, INK);
      if (hop > 0.02) g.ellipse(fx, fy - 0.02, 0.4 * hop / 0.25 + 0.1, 0.06, { fill: '#5a5640', alpha: 0.4 });
    });
    // flotsam riding the surface: a barrel stave, a straw hat, a dead cabbage, a bottle; and a line of brown foam
    var FL = [['stave', -14, 0.0], ['hat', 47, 1.3], ['cabbage', -64, 2.2], ['bottle', 88, 3.1], ['stave', 112, 4.0]], KF = ['bottle', 'stave', 'cabbage', 'hat'];
    for (i = 0; i < 26; i++) FL.push([KF[i % 4], -127 + i * 10 + H(i, 91) * 4, 5 + i * 0.7]);     // r4: flotsam spread evenly, one per ~14 m
    // r4: mid-water: drifting weed strands and the silt that makes the Thames the colour of pea soup
    if (px > 12) { var sp = []; for (i = Math.floor(g.visX0(-134) / 1.3); i <= Math.ceil(g.visX1(134) / 1.3); i++) for (var j = 0; j < 6; j++) { var sx = i * 1.3 + H(i, j) * 1.3 + 0.3 * sin(t * 0.1 + j), sy = td - 0.6 - j * 1.4 - H(j, i) * 1.2; if (sy < T.bedY(sx) + 0.2 || Math.abs(sx) > 133 || (Math.abs(sx) > 29.5 && Math.abs(sx) < 52.8)) continue; sp.push(sx, sy); } g.dots(sp, 0.018, '#8f8a62'); }
    for (i = 0; i < 34; i++) { var wx = -128 + i * 7.6 + H(i, 95) * 4 + 2 * sin(t * 0.05 + i), wy = td - 0.7 - H(i, 96) * (i % 2 ? 2.6 : Math.max(0.5, td - T.bedY(wx) - 2)); if (Math.abs(wx) > 29 && Math.abs(wx) < 53) continue; if (!g.vis(wx - 0.6, wy - 0.4, wx + 0.6, wy + 0.4)) continue;
      g.path(function (c2) { c2.moveTo(wx - 0.4, wy); c2.bezierCurveTo(wx - 0.15, wy + 0.15 * sin(t + i), wx + 0.1, wy - 0.12, wx + 0.45, wy + 0.05 * sin(t * 1.3 + i)); }, { stroke: i % 3 ? '#4f5a34' : '#6d6a3e', lwWorld: 0.04, minLw: 0.8, cap: 'round' }); }
    FL.forEach(function (f) {
      var fx = f[1] + 3 * sin(t * 0.02 + f[2]), fy = td + 0.04 * sin(t * 1.3 + f[2] * 3);
      if ((Math.abs(fx) > 29.2 && Math.abs(fx) < 53) || Math.abs(fx) > 133.5) return;
      if (!g.vis(fx - 0.5, fy - 0.3, fx + 0.5, fy + 0.4)) return;
      g.push().translate(fx, fy).rotate(0.08 * sin(t * 0.9 + f[2]));
      if (f[0] === 'stave') { g.path(function (c2) { c2.moveTo(-0.4, 0.02); c2.quadraticCurveTo(0, -0.06, 0.4, 0.02); c2.lineTo(0.4, 0.07); c2.quadraticCurveTo(0, -0.01, -0.4, 0.07); c2.closePath(); }, { fill: '#8a6a44', stroke: INK, lw: 'hair' }); }
      else if (f[0] === 'hat') { g.ellipse(0, 0.02, 0.2, 0.035, { fill: '#d9bf74', stroke: INK, lw: 'hair' }); g.rect(-0.09, 0.03, 0.18, 0.08, { fill: '#d9bf74', stroke: INK, lw: 'hair' }); g.rect(-0.09, 0.05, 0.18, 0.025, '#3a3f5a'); }
      else if (f[0] === 'cabbage') { g.circle(0, 0.02, 0.13, { fill: '#7f9a4e', stroke: INK, lw: 'hair' }); g.arc(0, 0.02, 0.08, 0.4, 2.6, { stroke: '#5b7536', lw: 'hair' }); g.ellipse(0.1, 0.07, 0.07, 0.03, { fill: '#a3a65a', stroke: INK, lw: 'hair' }, 0.5); }
      else { g.rect(-0.12, -0.02, 0.2, 0.06, { fill: '#3f6b4a', stroke: INK, lw: 'hair' }); g.rect(0.08, 0, 0.07, 0.025, { fill: '#3f6b4a', stroke: INK, lw: 'hair' }); }
      g.pop();
    });
    var fo = []; for (i = 0; i < 30; i++) { x = 58 + i * 0.55 + 4 * sin(t * 0.015) + H(i, 3) * 0.3; fo.push(x, td + 0.03 + H(i, 4) * 0.04); } if (g.vis(56, td - 1, 80, td + 1)) g.dots(fo, 0.06, '#e2dcc4');
    // water heaping against the pier noses on the run of the tide: a small standing wave each side of each pier
    [-1, 1].forEach(function (s) { [29.6, 52.7].forEach(function (a, k) { var xx = s * a, d = k ? s : -s; if (!g.vis(xx - 2, td - 1, xx + 2, td + 1)) return; c.beginPath(); for (var j = 0; j < 3; j++) { var x1 = xx + d * (0.4 + j * 0.55), hh = 0.12 - j * 0.03 + 0.03 * sin(t * 2 + j); c.moveTo(x1 - 0.22, td); c.quadraticCurveTo(x1, td + hh, x1 + 0.22, td); } g.paint({ stroke: '#d6d2ae', lw: 'fine' }); }); });
  });
  S.hotspot({ x: -78, y: -0.4, title: 'Mooring buoy', text: 'Big iron can buoys on ground chains held ships waiting their turn in the Pool. As the tide falls the chain settles along the mud.', minPx: 14, priority: 4 });

  /* ================= bascule chamber floor (BACK, over the chamber shell) ================= */
  [-1, 1].forEach(function (s) {
    S.back({ z: -29, name: 'chamber floor ' + (s < 0 ? 'N' : 'S'), minPx: 14, bbox: s > 0 ? [32.5, -9.2, 41, 3] : [-41, -9.2, -32.5, 3] }, function (g) {
      var px = g.px, i;
      // seepage tide mark and green slime along the foot of the walls
      T.rect(g, s, 32.6, -9.0, 8.0, 0.55, { fill: '#4f6a45', alpha: 0.45 }); g.line(s * 32.6, -8.42, s * 40.6, -8.42, { stroke: '#3d3a2c', lw: 'fine', alpha: 0.6 });
      // wire guard round the gas jet
      if (px > 24) { g.circle(s * 33.2, 2.0, 0.16, { stroke: '#2b2f3a', lw: 'hair' }); g.line(s * 33.04, 2.0, s * 33.36, 2.0, { stroke: '#2b2f3a', lw: 'hair' }); g.line(s * 33.2, 1.84, s * 33.2, 2.16, { stroke: '#2b2f3a', lw: 'hair' }); }
      // sump hand pump (a deck-pump on a wooden frame) beside the sump
      T.rect(g, s, 34.55, -9.0, 0.24, 0.95, { fill: '#2f5d45', stroke: INK, lw: 'fine' }); T.rect(g, s, 34.48, -8.12, 0.38, 0.1, { fill: '#2f5d45', stroke: INK, lw: 'hair' });
      g.line(s * 34.67, -8.0, s * 35.35, -7.75, { stroke: '#2b2f3a', lw: 'obj' }); g.line(s * 34.86, -8.4, s * 35.1, -8.55, { stroke: '#2b2f3a', lw: 'fine' });
      g.line(s * 34.67, -9.0, s * 33.6, -9.75, { stroke: '#2b2f3a', lw: 'fine' });          // suction pipe into the sump
      if (s < 0) return;
      // a puddle on the floor, with the gas jet reflected in it
      g.ellipse(s * 35.3, -8.98, 0.55, 0.04, { fill: '#465458', stroke: '#2b2f3a', lw: 'hair' });
      if (px > 30) { g.line(s * 35.0, -8.97, s * 35.35, -8.97, { stroke: '#a9b8b8', lw: 'hair' }); g.rect(s * 35.6 - 0.03, -9.0, 0.06, 0.03, '#e8c779'); }
    });
  });
  // a rat working the chamber floor (dynamic)
  S.mid({ z: 13, name: 'chamber rat S', minPx: 18, bbox: [33, -9.2, 36.2, -8.6] }, function (g, t) {
    var u = XS.loop(t, 46) * 46, a = u < 14 ? 33.6 + u * 0.15 : u < 22 ? 35.7 : 35.7 - (u - 22) * 0.0875, f = u < 14 ? 1 : u < 22 ? (u < 18 ? 1 : -1) : -1;
    K.rat(g, a, -9.0, { facing: f, phase: u < 14 || u > 22 ? t * 2 : 0, size: 0.2 });
  });
  // seepage dripping from the chamber roof into the puddles
  [[-1, 39.2], [1, 35.3], [1, 33.9]].forEach(function (d) { S.emitter({ kind: 'drip', at: function () { return [d[0] * d[1], 2.2]; }, rate: 0.7, life: 1.6, minPx: 14, bbox: d[0] < 0 ? [-40, -9.5, -38, 2.4] : [d[1] - 1, -9.5, d[1] + 1, 2.4] }); });
  /* close-zoom horses: every horse that is a "person" (stables, vault, cab rank) is drawn by T.horse above 28 px/m */
  var HP = []; S.eachPerson(function (p) { if (p.critter === 'horse') { HP.push(p); p.maxPx = 28; } });
  S.mid({ z: 49, name: 'close horses', minPx: 28, bbox: false }, function (g) {
    for (var i = 0; i < HP.length; i++) { var p = HP[i]; if (S._evalPerson && !S._evalPerson(p)) continue; var q = p.st; if (!g.vis(q.x - 1.5, q.y, q.x + 1.5, q.y + 2.4)) continue;
      var o = p.critterOpts || {}; T.horse(g, q.x, q.y, { facing: q.facing, phase: q.u, moving: q.moving, harness: o.harness, h: o.h || 1.6, color: o.color || '#6b4a32', seed: i }); }
  });
});
