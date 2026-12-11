/* ISS part — the lived-in layer (round 2).  Real ISS modules are crammed: cable bundles looping free across rack
   fronts, bags and kit bungeed to every handrail, laptops on arms, Velcro patches, checklists, photos, patches,
   foot restraints and flexible air ducts snaking through every hatch.  One static BACK item per module aisle,
   drawn over the zone fittings (z -20) and behind the people.  LOD: cables and bags from 11 px/m, bungee kit from
   20, Velcro/stickers from 40, writing from 70.  Also the dynamic air-movement motes and the lost sock (§4.6). */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, INK = XS.INK, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  var CAB = ['#f2f1ea', '#2a2e3a', '#e0b84a', '#8d93a0', '#f2f1ea', '#3d6fb0', '#c8332b', '#f2f1ea'];
  var SMALL = ['#f2f1ea', '#d3a53a', '#9fd0ee', '#c9cdd6', '#e8803a', '#5ab06a', '#e85a4a', '#f4e27a', '#7a8aa8'];
  function inSkip(u, w, sk) { for (var i = 0; i < sk.length; i++) if (u + w > sk[i][0] && u < sk[i][1]) return true; return false; }
  /* one aisle in local coords: u along the module 0..L, v across 0..H (v = 0 deck side) */
  function cram(g, L, H, seed, o) {
    var r = XS.rand(seed), sk = o.skip || [], i, j, n, u, v, w, c;
    if (g.px < 11) return;
    /* stand-off harnesses along both rack-line edges: parallel lines + tie-wraps */
    [0.03, H - 0.03].forEach(function (vv, k) {
      var cols = k ? ['#3d6fb0', '#5ab06a', '#c9cdd6'] : ['#8d93a0', '#2a2e3a', '#e0b84a'];
      cols.forEach(function (cl, m) { g.line(0.05, vv + (m - 1) * 0.025 * (k ? -1 : 1), L - 0.05, vv + (m - 1) * 0.025 * (k ? -1 : 1), { stroke: cl, lwWorld: 0.018, minLw: 0.5 }); });
      if (g.px > 30) for (u = 0.2; u < L - 0.1; u += 0.32) g.line(u, vv - 0.05, u, vv + 0.05, { stroke: '#f2f1ea', lw: 'hair' });
    });
    /* loose cable loops floating across the racks */
    n = Math.max(2, Math.round(L / (o.ru ? 1.8 : 1.3)));
    for (i = 0; i < n; i++) {
      var a = r() * (L - 0.6), b = Math.min(L - 0.05, a + 0.5 + r() * 1.9), top = r() < 0.55, va = top ? H - 0.04 : 0.04, vb = r() < 0.85 ? va : H - va, sag = (top ? -1 : 1) * (0.15 + r() * 0.5);
      c = CAB[(r() * CAB.length) | 0];
      g.bezier(a, va, a + (b - a) * 0.2, va + sag * 1.4, a + (b - a) * 0.75, vb + sag * 1.2 * (vb === va ? 1 : -1), b, vb, { stroke: INK, lwWorld: 0.034, minLw: 0.9, alpha: 0.85 });
      g.bezier(a, va, a + (b - a) * 0.2, va + sag * 1.4, a + (b - a) * 0.75, vb + sag * 1.2 * (vb === va ? 1 : -1), b, vb, { stroke: c, lwWorld: 0.022, minLw: 0.6 });
    }
    /* flexible air ducts through the end hatches */
    (o.ducts || []).forEach(function (d) {
      var u0 = d[0], u1 = d[1], vv = d[2] != null ? d[2] : H - 0.25, pts = [[u0, vv], [u0 + (u1 - u0) * 0.35, vv - 0.18], [u0 + (u1 - u0) * 0.7, vv + 0.08], [u1, vv - 0.1]];
      g.spline(pts, { stroke: INK, lwWorld: 0.12, minLw: 1.2, cap: 'round' }); g.spline(pts, { stroke: '#b9bec8', lwWorld: 0.095, minLw: 1, cap: 'round' });
      if (g.px > 26) { var nn = Math.round(Math.abs(u1 - u0) / 0.06); for (j = 1; j < nn; j++) { var q = XS.along(pts, j / nn * XS.pathLen(pts)); if (q) g.circle(q[0], q[1], 0.04, { stroke: '#8d93a0', lw: 'hair' }); } }
    });
    /* cargo bags strapped to the racks */
    n = Math.max(1, Math.round(L / 2.6));
    for (i = 0; i < n; i++) { w = 0.4 + r() * 0.25; u = 0.3 + r() * (L - 0.9); if (inSkip(u, w, sk)) continue; v = r() < 0.5 ? 0.2 + r() * 0.2 : H - 0.55 - r() * 0.2;
      G.bag(g, u + w / 2, v + 0.15, w, 0.3, (r() - 0.5) * 0.3, r() < 0.3 ? '#cfd6e2' : r() < 0.3 ? '#e2d8b8' : null);
      if (g.px > 18) { g.line(u - 0.05, v + 0.15, u - 0.2, v + 0.3, { stroke: '#3a3f52', lw: 'fine' }); g.line(u + w + 0.05, v + 0.15, u + w + 0.18, v + 0.05, { stroke: '#3a3f52', lw: 'fine' }); } }
    /* laptops on swing arms */
    n = Math.max(1, Math.round(L / (o.ru ? 3.5 : 2.6)));
    for (i = 0; i < n; i++) { u = 0.4 + (i + 0.3 + r() * 0.4) * (L - 0.8) / n; if (inSkip(u - 0.2, 0.4, sk)) continue; v = H * (0.55 + r() * 0.25); G.laptop(g, u, v, (r() - 0.5) * 0.5, i + seed); }
    if (g.px < 18) return;
    /* bungee cords across the rack faces, each with whatever got tucked behind it */
    n = Math.max(1, Math.round(L / 1.9));
    for (i = 0; i < n; i++) {
      w = 0.7 + r() * 0.9; u = r() * (L - w); v = H * (0.3 + r() * 0.45); if (inSkip(u, w, sk)) continue;
      var items = 2 + ((r() * 3) | 0);
      for (j = 0; j < items; j++) {
        var x = u + 0.1 + (j + 0.5) * (w - 0.2) / items + (r() - 0.5) * 0.08, kind = (r() * 7) | 0;
        if (kind === 0) { g.rect(x - 0.07, v - 0.12, 0.14, 0.2, { fill: '#f8f6ee', stroke: INK, lw: 'hair' }); if (g.px > 55) for (var l = 0; l < 4; l++) g.line(x - 0.05, v + 0.04 - l * 0.035, x + 0.05, v + 0.04 - l * 0.035, { stroke: '#8d93a0', lw: 'hair' }); }
        else if (kind === 1) g.rrect(x - 0.06, v - 0.1, 0.12, 0.17, 0.03, { fill: '#cfe7f6', stroke: INK, lw: 'hair', alpha: 0.95 });
        else if (kind === 2) g.rrect(x - 0.07, v - 0.09, 0.14, 0.15, 0.02, { fill: '#c9cdd6', stroke: INK, lw: 'hair' });
        else if (kind === 3) { g.rect(x - 0.012, v - 0.1, 0.024, 0.18, { fill: SMALL[(r() * SMALL.length) | 0], stroke: INK, lw: 'hair' }); g.rect(x + 0.03, v - 0.08, 0.024, 0.16, { fill: SMALL[(r() * SMALL.length) | 0], stroke: INK, lw: 'hair' }); }
        else if (kind === 4) { g.circle(x - 0.03, v - 0.08, 0.025, { stroke: INK, lw: 'hair' }); g.circle(x + 0.03, v - 0.08, 0.025, { stroke: INK, lw: 'hair' }); g.line(x - 0.02, v - 0.06, x + 0.03, v + 0.1, { stroke: '#8d93a0', lw: 'fine' }); g.line(x + 0.02, v - 0.06, x - 0.03, v + 0.1, { stroke: '#8d93a0', lw: 'fine' }); }
        else if (kind === 5) g.rrect(x - 0.03, v - 0.11, 0.06, 0.2, 0.02, { fill: '#2a2e3a', stroke: INK, lw: 'hair' });
        else g.rrect(x - 0.08, v - 0.06, 0.16, 0.11, 0.02, { fill: SMALL[(r() * SMALL.length) | 0], stroke: INK, lw: 'hair' });
      }
      g.line(u, v + 0.02, u + w, v - 0.01, { stroke: '#2a2e3a', lwWorld: 0.012, minLw: 0.6 }); g.line(u, v - 0.06, u + w, v - 0.07, { stroke: '#2a2e3a', lwWorld: 0.012, minLw: 0.6 });
      g.circle(u, v - 0.02, 0.018, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.circle(u + w, v - 0.04, 0.018, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    }
    /* extra handrails and foot restraints on the deck line */
    for (u = 0.6 + r() * 0.5; u < L - 0.4; u += 1.3 + r() * 0.8) { if (!inSkip(u, 0.4, sk)) { g.path(function (cx) { cx.moveTo(u - 0.14, 0.05); cx.quadraticCurveTo(u, 0.2, u + 0.14, 0.05); }, { stroke: '#7f8794', lwWorld: 0.04, minLw: 0.8 }); } }
    for (i = 0; i < Math.round(L / 2); i++) { u = 0.3 + r() * (L - 0.6); if (!inSkip(u, 0.6, sk)) G.rail(g, u, H * (0.2 + r() * 0.6), r() < 0.5, r() < 0.3 ? '#9aa0ac' : null); }
    /* Russian segment: icons and portraits, a wall clock, food tins in a net */
    if (o.ru) { for (i = 0; i < 3; i++) { u = 0.5 + r() * (L - 1); if (inSkip(u, 0.3, sk)) continue; v = H * (0.65 + r() * 0.2); g.rect(u, v, 0.16, 0.2, { fill: '#c9a23f', stroke: INK, lw: 'hair' }); g.rect(u + 0.025, v + 0.025, 0.11, 0.15, { fill: i % 2 ? '#7a5a3a' : '#e8e0c8' }); if (g.px > 45) g.circle(u + 0.08, v + 0.12, 0.03, { fill: '#e0b08a' }); } }
    if (g.px < 38) return;
    /* Velcro squares, stickers, barcode labels, mission patches and family photos */
    n = Math.round(L * H * 4);
    for (i = 0; i < n; i++) { u = 0.1 + r() * (L - 0.2); v = 0.12 + r() * (H - 0.24); c = r(); if (inSkip(u, 0.08, sk)) continue;
      if (c < 0.5) g.rect(u, v, 0.05, 0.05, { fill: '#5d6478' });
      else if (c < 0.75) { g.rect(u, v, 0.1, 0.04, { fill: '#f8f6ee', stroke: '#8d93a0', lw: 'hair' }); if (g.px > 90) for (j = 0; j < 6; j++) g.line(u + 0.015 + j * 0.013, v + 0.008, u + 0.015 + j * 0.013, v + 0.032, { stroke: INK, lw: 'hair' }); }
      else if (c < 0.85) { g.circle(u, v, 0.05, { fill: SMALL[(r() * SMALL.length) | 0], stroke: INK, lw: 'hair' }); g.circle(u, v, 0.03, { stroke: '#f4e27a', lw: 'hair' }); }
      else if (c < 0.93) { g.rect(u, v, 0.12, 0.09, { fill: '#fff', stroke: INK, lw: 'hair' }); g.rect(u + 0.01, v + 0.01, 0.1, 0.07, { fill: r() < 0.5 ? '#9fc6e6' : '#b9d08a' }); g.circle(u + 0.06, v + 0.045, 0.015, { fill: '#b07a5a' }); }
      else g.rect(u, v, 0.14, 0.035, { fill: '#f4e27a', stroke: INK, lw: 'hair' });
    }
  }
  /* aisles: [name, view-transform, L, H, seed, opts].  h: horizontal box x0,y0;  v: vertical box (u runs up) */
  var BOX = [
    ['unity', 'h', -2.25, -1.0, 4.5, 2.0, 11, { skip: [[1.4, 3.1]], ducts: [[0.05, 1.3], [4.45, 3.3, 0.3]] }],
    ['destiny', 'h', 3.4, -1.0, 7.2, 2.0, 12, { ducts: [[0.0, 1.1], [7.2, 6.0]] }],
    ['harmony', 'h', 11.85, -1.0, 6.05, 2.0, 13, { skip: [[3.75, 5.15]], ducts: [[0.0, 1.4]] }],
    ['zvezda', 'h', -28.25, -0.98, 4.2, 1.98, 14, { ru: 1 }],
    ['zvezda2', 'h', -22.9, -0.95, 3.25, 1.9, 15, { ru: 1, ducts: [[3.25, 2.2]] }],
    ['zarya', 'h', -15.5, -0.85, 6.8, 1.7, 16, { ru: 1, ducts: [[0.0, 1.8, 1.3], [6.8, 5.2, 1.3]] }],
    ['columbus', 'h', 121.65, -1.0, 5.65, 2.0, 21, { ducts: [[5.65, 4.4]] }],
    ['kibo', 'h', 132.75, -1.0, 7.6, 2.0, 22, { ducts: [[0.0, 1.5]] }],
    ['tranq', 'h', 132.8, -31.0, 5.7, 2.0, 23, { skip: [[2.4, 5.0]], ducts: [[0.0, 1.2]] }],
    ['pmm', 'h', 114.75, -31.0, 5.6, 2.0, 24, { ducts: [[5.6, 4.3]] }],
    ['questE', 'h', 124.8, -30.85, 2.4, 1.7, 25, { skip: [[0.0, 2.4]] }],
    ['nauka', 'v', -18.4, -10.0, 7.2, 1.3, 31, { ru: 1 }],
    ['rassvet', 'v', -5.9, -6.4, 4.6, 1.0, 33, { ru: 1 }],
    ['elm', 'v', 134.75, 2.65, 3.3, 1.6, 34, {}]
  ];
  BOX.forEach(function (b) {
    var o = b[7], bb = b[1] === 'h' ? [b[2] - 0.3, b[3] - 0.3, b[2] + b[4] + 0.3, b[3] + b[5] + 0.3] : [b[2] - b[5] / 2 - 0.3, b[3] - 0.3, b[2] + b[5] / 2 + 0.3, b[3] + b[4] + 0.3];
    S.back({ z: -20, name: 'clutter ' + b[0], bbox: bb, minPx: 11 }, function (g) {
      if (b[1] === 'h') { g.push().translate(b[2], b[3]); cram(g, b[4], b[5], b[6], o); g.pop(); }
      else { g.push().translate(b[2] + b[5] / 2, b[3]).rotate(PI / 2); cram(g, b[4], b[5], b[6], o); g.pop(); }
    });
  });
  G.cram = cram;

  /* ---------------- §4.6 air movement: motes forward in the upper aisle, aft in the lower; the lost sock ------- */
  var AIR = [[-2.2, 10.7, 'A', 0], [11.8, 17.9, 'A', 0], [-28.2, -19.7, 'A', 0], [-15.4, -8.7, 'A', 0], [121.7, 127.3, 'A', 0], [132.8, 142.5, 'A', 0], [132.8, 138.5, 'A', -30], [114.8, 120.4, 'A', -30]];
  S.mid({ z: 32, name: 'air motes', bbox: false, minPx: 24 }, function (g) {
    var i, k, a, x, y, L, s;
    for (i = 0; i < AIR.length; i++) {
      a = AIR[i]; if (!g.vis(a[0], a[3] - 1, a[1], a[3] + 1)) continue; L = a[1] - a[0];
      for (k = 0; k < Math.round(L * 1.2); k++) {
        var up = k % 2 === 0, sp = 0.15, ph = XS.hash(k, i) * L; s = ((ph + (up ? 1 : -1) * S.t * sp) % L + L) % L;
        x = a[0] + s; y = a[3] + (up ? 0.25 + 0.55 * XS.hash(i, k + 7) : -0.25 - 0.55 * XS.hash(i, k + 9)) + 0.04 * sin(S.t * 0.6 + k);
        g.circle(x, y, 0.012, { fill: '#ffffff', alpha: 0.55 });
        if (k % 5 === 0 && g.px > 45) { var d = up ? 1 : -1; g.line(x, y, x + 0.09 * d, y, { stroke: '#9fd0ee', lw: 'hair', alpha: 0.8 }); g.poly([x + 0.11 * d, y, x + 0.08 * d, y + 0.02, x + 0.08 * d, y - 0.02], { fill: '#9fd0ee', alpha: 0.8 }); }
      }
    }
    /* the lost sock: drifts aft along Unity's lower aisle to the return-air grille at (-2.2, -0.9) over 6 min */
    if (g.vis(-3, -1.3, 3, 0)) {
      var u = (S.t % 360) / 360, sx = XS.lerp(2.0, -2.15, Math.min(1, u * 1.15)), sy = -0.6 - 0.28 * Math.min(1, u * 1.15) + 0.04 * sin(S.t * 0.5);
      g.push().translate(sx, sy).rotate(Math.min(1, u * 1.15) < 1 ? sin(S.t * 0.3) * 0.6 : 0.3);
      g.path(function (c) { c.moveTo(-0.05, 0.06); c.lineTo(-0.05, -0.03); c.quadraticCurveTo(-0.05, -0.07, 0.0, -0.07); c.lineTo(0.08, -0.07); c.lineTo(0.08, -0.02); c.lineTo(0.02, -0.02); c.lineTo(0.02, 0.06); c.closePath(); }, { fill: '#c8332b', stroke: INK, lw: 'hair' });
      g.rect(-0.05, 0.03, 0.07, 0.03, { fill: '#f2f1ea' }); g.pop();
      if (g.px > 40) { g.rect(-2.3, -1.0, 0.2, 0.25, { fill: '#9aa0ac', stroke: INK, lw: 'hair' }); for (var q = 0; q < 4; q++) g.line(-2.28, -0.97 + q * 0.06, -2.12, -0.97 + q * 0.06, { stroke: INK, lw: 'hair' }); }
    }
  });
});
