/* TOWER part: st-keep.js — THE WHITE TOWER (c. 1075/78–1100), cut on leg A2 about 8 m inside its east face, looking west
   at the spine wall: chapel block (sub-crypt, crypt, St John's Chapel) on the left/south, the east chambers on the right,
   the north-east stair turret (leg S3) on its centre line. 1540: no inserted top floor, small Norman lights, lead roof of c. 1490.
   Also defines T.viceRoute(yA, yB): the zig-zag a walker follows on the great spiral stair. */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, W = T.WT;
  var CAEN = '#e9dfc4', LIMEW = '#f1ecd9', fink = mix(P.ink, '#cfd6d6', 0.4);

  /* ---- the great vice: legs alternate far side (left→right, rising) and near side (right→left) ---- */
  var RW = 1.15, VL = W.vn - RW, VR = W.vn + RW, KOB = T.KOB = 0.13;   // walk line radius; oblique factor (depth -> height)
  T.VICE = [[W.fB, W.f1, 4], [W.f1, W.f2, 4], [W.f2, W.fG, 4], [W.fG, W.walk, 6], [W.walk, W.vtop, 2]];
  /* the great vice is drawn as a true helix (one half-turn per route leg, turning the same way all the way up: far half
     left->right, near half right->left). The walk line follows it, with a mid point at the newel so feet keep to the treads. */
  T.viceRoute = function (yA, yB) {
    var up = yB > yA, lo = Math.min(yA, yB), hi = Math.max(yA, yB), pts = [], k;
    T.VICE.forEach(function (s) { if (s[0] >= lo - 0.01 && s[1] <= hi + 0.01) { var d = (s[1] - s[0]) / s[2]; for (k = 0; k < s[2]; k++) { pts.push([k % 2 ? VR : VL, s[0] + k * d]); pts.push([W.vn, s[0] + (k + 0.5) * d + (k % 2 ? -1 : 1) * KOB * RW]); } } });
    pts.push([VL, hi]); if (!up) pts.reverse(); return pts;
  };
  /* landings at the outer (north) wall: where the stair passes x = vx1; the garderobes open off two of them */
  T.viceRight = function (seg, k) { var s = T.VICE[seg], d = (s[1] - s[0]) / s[2]; return s[0] + (k + 1) * d; };
  T.GARD = [T.viceRight(1, 0), T.viceRight(2, 0)];   // garderobe floors (y), first floor and upper floor
  /* rubble core drawn into a cut polygon at close zoom (deterministic per world cell, so tiles agree) */
  T.rubble = function (g, pts, seed) {
    if (g.px < 38 || g.measuring) return;
    var i, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1]); }
    var v = g.view; x0 = Math.max(x0, v.x0 - 1); x1 = Math.min(x1, v.x1 + 1); y0 = Math.max(y0, v.y0 - 1); y1 = Math.min(y1, v.y1 + 1); if (x1 <= x0 || y1 <= y0) return;
    var c = g.ctx; g.push(); g.clip(function (cc) { cc.moveTo(pts[0], pts[1]); for (var j = 2; j < pts.length; j += 2) cc.lineTo(pts[j], pts[j + 1]); cc.closePath(); });
    var RH = 0.3, CW = 0.46, r0 = Math.floor(y0 / RH), r1 = Math.ceil(y1 / RH), a, b, H = XS.hash;
    c.beginPath();
    for (a = r0; a <= r1; a++) { var off = (a % 2) * CW * 0.5, c0 = Math.floor((x0 - off) / CW), c1 = Math.ceil((x1 - off) / CW);
      for (b = c0; b <= c1; b++) { var bx = b * CW + off, by = a * RH, h1 = H(a * 7.1 + seed, b), h2 = H(b * 3.3, a + seed), h3 = H(a + b * 0.7, seed + 2);
        var l = bx + 0.03 + h1 * 0.05, r = bx + CW - 0.03 - h2 * 0.06, bt = by + 0.03 + h3 * 0.03, tp = by + RH - 0.03 - h1 * 0.04;
        c.moveTo(l + 0.05, bt); c.lineTo(r - 0.04 * h2, bt + 0.02 * h3); c.lineTo(r, (bt + tp) / 2 + 0.03 * (h1 - 0.5)); c.lineTo(r - 0.05, tp); c.lineTo(l + 0.06 * h3, tp - 0.02); c.lineTo(l, (bt + tp) / 2); c.closePath(); } }
    g.paint({ fill: 'rgba(160,152,124,0.22)', stroke: 'rgba(160,152,124,0.55)', lw: 'hair' });
    g.pop();
  };
  function cp(g, pts, m) { T.cutP(g, pts, m); T.rubble(g, pts, 3); }
  function cr(g, x, y, w, h, m) { cp(g, [x, y, x + w, y, x + w, y + h, x, y + h], m); }
  /* ---- the great vice as a helix: far half behind the newel, near half in front of it (kept for the people on it) ---- */
  T.drawVice = function (g) {
    var R = (W.vx1 - W.vx0) / 2, rn = 0.2, cx = W.vn, i, k, j, c = g.ctx, top = W.tur + 1;
    function X(r, th) { return cx + r * Math.cos(th); } function Y(r, th, y) { return y + KOB * r * Math.sin(th); }
    // far wall: the inside of the drum, darker towards its edges (one shadow tone in three steps), ashlar courses curving
    g.rect(W.vx0, W.fB, 2 * R, top - W.fB, '#bdb6a1'); g.shade(W.vx0, W.fB, 0.55, top - W.fB, 0.14); g.shade(W.vx1 - 0.55, W.fB, 0.55, top - W.fB, 0.14); g.shade(W.vx0, W.fB, 0.2, top - W.fB, 0.12); g.shade(W.vx1 - 0.2, W.fB, 0.2, top - W.fB, 0.12);
    if (g.px > 16) { c.beginPath(); var v0 = Math.max(W.fB, g.view.y0 - 1), v1 = Math.min(top, g.view.y1 + 1);
      for (var y = Math.ceil(v0 / 0.34) * 0.34; y < v1; y += 0.34) { for (i = 0; i <= 12; i++) { var th = PI * i / 12; c[i ? 'lineTo' : 'moveTo'](X(R, th), Y(R, th, y)); } }
      g.paint({ stroke: '#a39c86', lw: 'hair' }); }
    // light from each slit falling on the far wall
    T.SLITS.forEach(function (y) { g.poly([W.vx1, y + 0.4, W.vx1, y + 0.9, W.vx1 - 1.6, y + 0.2, W.vx1 - 1.4, y - 0.4], { fill: '#fff6d0', alpha: 0.22 }); });
    function legs(near) {
      T.VICE.forEach(function (s) { var d = (s[1] - s[0]) / s[2], ns = Math.max(4, Math.round(d / 0.19)), h = d / ns, dth = PI / ns;
        for (k = 0; k < s[2]; k++) { if ((k % 2 === 1) !== near) continue;
          var y0 = s[0] + k * d, th0 = near ? 2 * PI : PI;
          if (!g.vis(W.vx0 - 0.5, y0 - 0.6, W.vx1 + 0.5, y0 + d + 0.6)) continue;
          for (j = 0; j < ns; j++) {
            var a0 = th0 - j * dth, a1 = a0 - dth, yt = y0 + (j + 1) * h, yb = yt - h;
            var tread = [X(rn, a0), Y(rn, a0, yt), X(R, a0), Y(R, a0, yt), X(R, a1), Y(R, a1, yt), X(rn, a1), Y(rn, a1, yt)];
            var riser = [X(rn, a0), Y(rn, a0, yb), X(R, a0), Y(R, a0, yb), X(R, a0), Y(R, a0, yt), X(rn, a0), Y(rn, a0, yt)];
            if (near) {   // the outer ends of the step blocks, exposed where the turret wall is cut away, and the soffit
              g.poly([X(R, a0), Y(R, a0, yb - 0.32), X(R, a1), Y(R, a1, yt - 0.32), X(R, a1), Y(R, a1, yt), X(R, a0), Y(R, a0, yt)], { fill: '#8f8874', stroke: P.ink, lw: 'hair' });
            }
            g.poly(riser, { fill: near ? '#a69f89' : '#b8b09a', stroke: P.ink, lw: 'hair' });
            g.poly(tread, { fill: near ? '#d6cfb8' : '#e0d9c2', stroke: P.ink, lw: 'hair' });
            if (g.px > 60 && j % 3 === 1) g.line(X(R * 0.55, (a0 + a1) / 2) - 0.06, Y(R * 0.55, (a0 + a1) / 2, yt) + 0.005, X(R * 0.55, (a0 + a1) / 2) + 0.05, Y(R * 0.55, (a0 + a1) / 2, yt) + 0.005, { stroke: '#9a937c', lw: 'hair' });   // worn hollow
          }
        } });
    }
    legs(false);
    // the newel: cut on the centre line, Caen drums 0.3 m high, each the inner end of one step block
    g.rect(cx - rn, W.fB, 2 * rn, W.vtop + 1.8 - W.fB, { cut: 'twCaen', lw: 'fine' });
    if (g.px > 22) { c.beginPath(); for (var yy = W.fB + 0.19; yy < W.vtop + 1.8; yy += 0.19) { c.moveTo(cx - rn, yy); c.lineTo(cx + rn, yy); } g.paint({ stroke: '#6f6650', lw: 'hair' }); }
    legs(true);
    // a hand-rope stapled to the outer wall of the far half (rope rails were common; this one is assumed)
    if (g.px > 26) { c.beginPath(); T.VICE.forEach(function (s) { var d = (s[1] - s[0]) / s[2]; for (k = 0; k < s[2]; k += 2) { var y0 = s[0] + k * d; for (i = 0; i <= 10; i++) { var th = PI - PI * i / 10; c[i ? 'lineTo' : 'moveTo'](X(R - 0.06, th), Y(R - 0.06, th, y0 + d * i / 10 + 0.95)); } } }); g.paint({ stroke: '#a8865a', lw: 'fine' }); }
  };
  function vaultCut(g, x0, x1, ys, rise, yTop, type, m) {   // masonry above an arch soffit up to yTop
    var p = K.archPts((x0 + x1) / 2, ys, x1 - x0, rise, type || 'segmental', 18);
    var pts = [x0, ys]; for (var i = 0; i < p.length; i++) pts.push(p[i][0], p[i][1]); pts.push(x1, ys, x1, yTop, x0, yTop);
    T.cutP(g, pts, m || 'twRag'); if (!m) T.rubble(g, pts, 5);
  }
  function limeStreaks(g, x0, y0, x1, y1, seed, far) { if (g.px < 6) return; var r = XS.rand(seed), i, c = g.ctx; c.beginPath(); for (i = 0; i < (x1 - x0) * 1.6; i++) { var x = x0 + r() * (x1 - x0), y = y1 - r() * (y1 - y0) * 0.5; c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 0.1, y - 1 - r() * 5); } g.paint({ stroke: far ? T.fade(P.limeStreak, far) : P.limeStreak, lw: 'fine', alpha: 0.8 }); }

  /* ================= beyond the plane: SW and NW turrets, the far parapet, cupolas ================= */
  S.back({ z: -56, name: 'keep far turrets', bbox: [96, 6, 137, 46] }, function (g) {
    var lime = T.fade(P.lime, 0.12), sh = T.fade(P.limeSh, 0.12);
    // SW turret (oversails the corner), square, 5 m; patchy greying limewash over ragstone with Caen quoins
    g.rect(97, 6, 5, 33.5, lime); g.shade(100.4, 6, 1.6, 33.5, 0.1); limeStreaks(g, 97, 6, 102, 39.5, 3);
    if (g.px > 8) { for (var y = 6.3; y < 39.3; y += 0.9) { g.rect(97, y, 0.5 + ((y * 10 | 0) % 2) * 0.25, 0.42, { fill: P.caenSh, stroke: fink, lw: 'hair' }); } }
    [14, 21, 27.5, 34.5].forEach(function (y) { g.rect(98.3, y, 0.5, 1.4, P.dark); g.sector(98.55, y + 1.4, 0.25, 0, PI, P.dark); });
    g.rect(97, 6, 5, 33.5, { stroke: P.ink, lw: 'fine' }); T.crenel(g, 96.85, 102.15, 39.5, 1.0, { color: lime, m: 1.1, c: 0.65 });
    T.cupola(g, 99.5, 39.6, 4.4, { h: 3.9 });
    // pilaster buttress strip of the west part of the south face is hidden by the forebuilding; the far (west) parapet runs behind the leads
    g.rect(102, 31, 27.2, 1.1, sh); T.crenel(g, 102, 129.2, 32.1, 1.3, { color: sh, m: 2.0, c: 1.0 }); limeStreaks(g, 102, 31, 129, 32.6, 9);
    // NW turret: almost wholly hidden behind the round NE turret; a sliver and its cupola show
    g.rect(134.9, 8.5, 0.7, 31, sh); g.rect(134.9, 8.5, 0.7, 31, { stroke: fink, lw: 'hair' }); T.cupola(g, 133.4, 39.6, 4.4, { h: 3.9, far: 0.3 });
    // garderobe chute mouths and their brown stains on the north face (the latrines are in the wall thickness beside the stair)
    [[T.GARD[0] - 1.6, 2.4], [T.GARD[1] - 1.6, 6]].forEach(function (s) { g.poly([134.9, s[0], 135.5, s[0] - 0.1, 135.3, s[0] - s[1], 134.9, s[0] - s[1] - 0.6], { fill: '#6b5236', alpha: 0.45 }); g.rect(134.9, s[0], 0.45, 0.4, { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); });
  });

  /* ================= room shells (BACK) ================= */
  S.back({ z: -40, name: 'keep chapel block shells', bbox: [103.5, 5, 113.4, 30] }, function (g) {
    // sub-crypt: bare ragstone barrel vault, the darkest room in the drawing
    K.vault(g, W.sB, W.fB, W.cw0 - W.sB, 4.8, { rise: 2.4, wall: '#8f8a7a', floor: '#6f6a5c', courses: 0.42, outline: false });
    g.rect(W.sB, W.fB, W.cw0 - W.sB, 4.8, { fill: '#1c2536', alpha: 0.22 });
    g.path(function (c) { K.archPath(c, 108.9, 7.3, 3.0, 1.5, 2.1, 'round'); }, { stroke: P.ragDk, lw: 'fine' });       // blocked arch in the west wall
    // crypt of St John: limewashed barrel vault
    K.vault(g, W.s1, W.f1, W.cw0 - W.s1, 5.6, { rise: 3.0, wall: LIMEW, floor: '#b9b29c', outline: false, courses: g.px > 20 ? 0.4 : 0 });
    g.path(function (c) { K.archPath(c, 108.6, 13.2, 2.6, 1.3, 2.2, 'round'); }, { fill: '#d9d2bc', stroke: P.ragDk, lw: 'fine' });
    // little mural cell on the north side (later nicknamed "Little Ease": tradition only), door ajar
    g.rect(113.2, 11, 1.2, 2.0, '#4a463e'); g.rect(113.2, 11, 0.1, 1.9, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    /* St John's Chapel in cross-section: nave with tunnel vault, groin-vaulted aisles, gallery over them */
    g.rect(W.s2, W.f2, W.cw0 - W.s2, 10.9, CAEN);
    // Caen ashlar of the west wall, 0.33 m courses, joints broken (close zoom)
    if (g.px > 22) { var cc = g.ctx, yq, xq, row = 0; cc.beginPath();
      for (yq = W.f2 + 0.33; yq < 28.3; yq += 0.33, row++) { cc.moveTo(W.s2, yq); cc.lineTo(W.cw0, yq); for (xq = W.s2 + (row % 2) * 0.32 + 0.1; xq < W.cw0; xq += 0.64 + ((row * 7 + (xq * 3 | 0)) % 3) * 0.08) { cc.moveTo(xq, yq - 0.33); cc.lineTo(xq, yq); } }
      g.paint({ stroke: '#cdbf9c', lw: 'hair' }); }
    // nave: west wall with its two-tier arch; tunnel vault plastered and limewashed
    g.path(function (c) { K.archPath(c, 108.45, 25.4, 4.2, 1.85, 7.9, 'segmental'); }, { fill: LIMEW });
    g.path(function (c) { K.archPath(c, 108.45, 20.6, 3.0, 1.5, 3.1, 'round'); }, { fill: '#d9cfb2', stroke: P.caenSh, lw: 'fine' });
    g.path(function (c) { K.archPath(c, 108.45, 24.6, 3.0, 1.3, 1.6, 'round'); }, { fill: '#d9cfb2', stroke: P.caenSh, lw: 'fine' });
    g.rect(106.35, 22.6, 4.2, 0.4, { fill: CAEN, stroke: P.caenSh, lw: 'hair' });
    // Henry III's glass of 1240 glowing at the west end: Virgin and Child, the Trinity, St John
    [[108.05, 23.2, 0.8, 1.9], [104.2, 19.3, 0.7, 1.6], [112.0, 19.3, 0.7, 1.6]].forEach(function (w, i) { g.rect(w[0], w[1], w[2], w[3], '#2f4f9a'); g.sector(w[0] + w[2] / 2, w[1] + w[3], w[2] / 2, 0, PI, '#2f4f9a'); g.rect(w[0] + w[2] * 0.25, w[1] + 0.25, w[2] * 0.5, w[3] * 0.6, ['#b3262a', '#d8b24a', '#3f8a5a'][i]); g.circle(w[0] + w[2] / 2, w[1] + w[3] * 0.82, w[2] * 0.2, '#f0d9a0'); g.rect(w[0], w[1], w[2], w[3], { stroke: P.ink, lw: 'hair' });
      if (g.px > 30) { var gx0 = w[0], gx1 = w[0] + w[2], gy0 = w[1], gy1 = w[1] + w[3] + w[2] / 2; g.push(); g.clip(function (c) { c.rect(gx0, gy0, w[2], w[3]); c.moveTo(gx1, gy0 + w[3]); c.arc(gx0 + w[2] / 2, gy0 + w[3], w[2] / 2, 0, PI); });
        var cc = g.ctx; cc.beginPath(); for (var q = -3; q < 8; q++) { cc.moveTo(gx0 + q * 0.16, gy0); cc.lineTo(gx0 + q * 0.16 + (gy1 - gy0) * 0.5, gy1); cc.moveTo(gx1 - q * 0.16, gy0); cc.lineTo(gx1 - q * 0.16 - (gy1 - gy0) * 0.5, gy1); }
        g.paint({ stroke: '#1c2536', lw: 'hair', alpha: 0.55 });
        g.rect(gx0 + w[2] * 0.4, gy0 + 0.2, w[2] * 0.2, w[3] * 0.55, { fill: '#f0e6c8', alpha: 0.8 }); g.circle(gx0 + w[2] / 2, gy0 + w[3] * 0.82, w[2] * 0.12, '#f6efd8');   // figure: robe and head
        g.pop(); g.rect(gx0, gy0 + w[3] * 0.25, w[2], 0.03, '#1c2536'); g.rect(gx0, gy0 + w[3] * 0.6, w[2], 0.03, '#1c2536'); }
    });
    // painted rood beam across the nave
    g.rect(106.35, 21.75, 4.2, 0.18, { fill: '#9a2f2a', stroke: P.ink, lw: 'hair' }); if (g.px > 14) { g.line(108.45, 21.93, 108.45, 22.7, { stroke: '#d8b24a', lw: 1.5 }); g.line(108.15, 22.45, 108.75, 22.45, { stroke: '#d8b24a', lw: 1.5 }); }
    // aisles and gallery: darker recesses, groin-vault shadows
    g.rect(W.s2, W.f2, 1.75, 4.9, '#dcd1b3'); g.rect(111.45, W.f2, 1.75, 4.9, '#dcd1b3'); g.rect(W.s2, W.fG, 1.75, 2.6, '#d5c9aa'); g.rect(111.45, W.fG, 1.75, 2.6, '#d5c9aa');
    // piers: round, 0.9 m, cushion capitals with the T (tau) cross; five more recede behind each
    [105.9, 111.0].forEach(function (x) {
      g.rect(x - 0.45, W.f2 + 0.3, 0.9, 2.3, { fill: CAEN, stroke: P.ink, lw: 'fine' }); g.shade(x + 0.12, W.f2 + 0.3, 0.33, 2.3, 0.13); g.light(x - 0.4, W.f2 + 0.3, 0.14, 2.3, 0.3);
      g.rect(x - 0.58, W.f2, 1.16, 0.3, { fill: CAEN, stroke: P.ink, lw: 'fine' });
      g.poly([x - 0.45, 20.1 - 0.3, x + 0.45, 20.1 - 0.3, x + 0.62, 20.3 - 0.1, x - 0.62, 20.3 - 0.1], { fill: CAEN, stroke: P.ink, lw: 'fine' }); g.rect(x - 0.66, 20.2, 1.32, 0.16, { fill: CAEN, stroke: P.ink, lw: 'fine' });
      if (g.px > 26) { g.line(x, 19.86, x, 20.14, { stroke: P.ragDk, lw: 1.2 }); g.line(x - 0.12, 20.14, x + 0.12, 20.14, { stroke: P.ragDk, lw: 1.2 }); }
      if (g.px > 30) {   // drum courses of the shaft, the cushion's lunette shields, the base torus and spurs
        for (var dy = W.f2 + 0.62; dy < 19.75; dy += 0.31) g.path(function (c) { c.moveTo(x - 0.45, dy); c.quadraticCurveTo(x, dy - 0.06, x + 0.45, dy); }, { stroke: '#cdbf9c', lw: 'hair' });
        g.path(function (c) { c.moveTo(x - 0.5, 20.2); c.quadraticCurveTo(x - 0.5, 19.86, x - 0.2, 19.84); }, { stroke: P.ragDk, lw: 'hair' }); g.path(function (c) { c.moveTo(x + 0.5, 20.2); c.quadraticCurveTo(x + 0.5, 19.86, x + 0.2, 19.84); }, { stroke: P.ragDk, lw: 'hair' });
        g.ellipse(x, W.f2 + 0.36, 0.5, 0.07, { fill: CAEN, stroke: P.ink, lw: 'hair' });
        g.poly([x - 0.58, W.f2 + 0.3, x - 0.42, W.f2 + 0.3, x - 0.58, W.f2 + 0.18], P.caenSh); g.poly([x + 0.58, W.f2 + 0.3, x + 0.42, W.f2 + 0.3, x + 0.58, W.f2 + 0.18], P.caenSh);
      }
      g.rect(x - 0.45, 20.36, 0.9, 1.64, { fill: '#e2d7b8', stroke: P.ink, lw: 'hair' });                         // arcade wall above the capital, receding
      g.rect(x - 0.45, W.fG, 0.9, 1.6, { fill: CAEN, stroke: P.ink, lw: 'fine' }); g.rect(x - 0.5, 24.5, 1.0, 0.14, { fill: CAEN, stroke: P.ink, lw: 'hair' }); g.rect(x - 0.45, 24.64, 0.9, 0.76, { fill: '#e2d7b8', stroke: P.ink, lw: 'hair' });
    });
    // plain stone flags
    g.rect(W.s2, W.f2, 9.5, 0.07, '#b9b29c'); if (g.px > 16) for (var x = 104; x < 113.2; x += 0.6) g.line(x, W.f2, x, W.f2 + 0.07, { stroke: P.ragDk, lw: 'hair' });
    // three slanting sunbeams from the south windows; coloured patches on the floor
    g.poly([103.7, 21.4, 103.7, 19.7, 107.2, 17.5, 109.4, 17.5], { fill: '#fff6d0', alpha: 0.28 }); g.poly([102.4, 25.4, 102.4, 24.1, 105.3, 23.0, 105.4, 23.9], { fill: '#fff6d0', alpha: 0.25 });
    g.rect(107.3, 17.5, 0.5, 0.05, '#b3262a'); g.rect(107.9, 17.5, 0.5, 0.05, '#2f4f9a'); g.rect(108.5, 17.5, 0.4, 0.05, '#d8b24a');
    // roof space over the chapel vault
    g.rect(W.s2, 28.3, 9.5, 1.9, '#4f4538');
    // mural gallery in the south wall (1.1 × 2.2 m), opening to the chapel gallery
    g.rect(101.3, 23, 2.4, 2.2, '#cfc4a4'); g.shade(101.3, 24.9, 2.4, 0.3, 0.2);
    // window reveals through the south wall (so no sky shows): pale splayed stone
    [[100, 7.4, 4.6, 1.6], [100, 12.6, 4.0, 1.8], [100, 19.5, 3.7, 2.0], [100, 23.9, 1.3, 1.8]].forEach(function (r) { g.rect(r[0], r[1], r[2], r[3], '#b9b29c'); g.rect(r[0], r[1], 0.12, r[3], '#8fb0c0'); });
  });
  S.back({ z: -40, name: 'keep east chamber shells', bbox: [113, 5, 129.4, 30.2] }, function (g) {
    var i;
    // basement: ragstone, beaten earth with patches of tile; five oak posts on two low Tudor brick sleeper walls
    K.room(g, W.cw1, W.fB, W.nB - W.cw1, 5.2, { wall: '#9c9684', ceil: 0.5, floor: '#8a7a5c', floorH: 0.06 });
    if (g.px > 7) K.ashlar(g, W.cw1, W.fB + 0.06, W.nB - W.cw1, 4.6, { color: '#9c9684', course: 0.45, len: 1.0, seed: 13 });
    g.rect(W.cw1, W.fB, W.nB - W.cw1, 5.2, { fill: '#1c2536', alpha: 0.12 });
    g.path(function (c) { K.archPath(c, 121.7, W.fB + 1.9, 1.4, 0.7, 1.9, 'round'); }, { fill: '#4a463e', stroke: P.ink, lw: 'fine' });
    [[116.6, 120.2], [121.9, 127.2]].forEach(function (s) { K.bricks(g, s[0], W.fB, s[1] - s[0], 0.74, { color: P.brick, outline: true, course: 0.075 * 2, len: 0.46 }); });
    W.posts.forEach(function (x) { g.rect(x - 0.175, W.fB + 0.74, 0.35, 10.4 - W.fB - 0.74 - 0.3, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.shade(x + 0.05, W.fB + 0.74, 0.125, 4.2, 0.15); g.poly([x - 0.6, 10.1, x + 0.6, 10.1, x + 0.3, 9.8, x - 0.3, 9.8], { fill: P.oak, stroke: P.ink, lw: 'hair' }); });
    g.rect(W.cw1, 10.1, W.nB - W.cw1, 0.3, { fill: P.oakDk, stroke: P.ink, lw: 'fine' });
    // first floor: limewash with ghost traces of Henry III's red masonry-pattern lining; heavy joisted ceiling; door through the spine wall
    K.room(g, W.cw1, W.f1, W.n1 - W.cw1, 5.9, { wall: P.lime, ceil: 0.4, floor: P.oak, floorH: 0.06 });
    if (g.px > 9) { var c = g.ctx; c.beginPath(); for (var y = W.f1 + 0.7; y < 16.4; y += 0.55) { c.moveTo(W.cw1, y); c.lineTo(W.n1, y); } for (i = 0; i < 40; i++) { var xx = W.cw1 + 0.3 + i * 0.66 % 12.6, yy = W.f1 + 0.7 + (i % 9) * 0.55; c.moveTo(xx, yy); c.lineTo(xx, yy + 0.55); } g.paint({ stroke: '#b3262a', lw: 'hair', alpha: 0.22 }); }
    g.path(function (c) { K.archPath(c, 121.7, W.f1 + 1.9, 1.4, 0.7, 1.9, 'round'); }, { fill: '#6b4a34', stroke: P.ink, lw: 'fine' }); g.rect(121.3, W.f1 + 0.1, 0.8, 0.9, { fill: P.fire, alpha: 0.35 });
    for (i = 0; i < 10; i++) g.rect(116.2 + i * 1.3, 16.5, 0.28, 0.4, { fill: P.oakDk, stroke: P.ink, lw: 'hair' });
    K.door(g, 127.5, W.f1, 0.8, 1.9, { type: 'plank', color: P.oak, arch: true });                               // door to a mural chamber (the garderobes are in the turret wall)
    // upper chamber: 11.7 m clear to the roof beams, mural-gallery arches looking down, roof of c. 1490
    K.room(g, W.cw1, W.f2, W.n2 - W.cw1, 11.7, { wall: P.lime, ceil: 0.6, floor: P.oak, floorH: 0.06 });
    limeStreaks(g, W.cw1, 19, W.n2, 29, 21);
    g.rect(W.cw1, W.fG - 0.15, W.n2 - W.cw1, 0.15, { fill: P.caenSh, stroke: P.ragDk, lw: 'hair' });
    T.GALX.forEach(function (x) { g.rect(x - 0.6, W.fG, 1.2, 1.6, '#6f6a5c'); g.sector(x, W.fG + 1.6, 0.6, 0, PI, '#6f6a5c'); g.rect(x - 0.6, W.fG, 1.2, 0.5, '#8a8472'); });
    g.path(function (c) { K.archPath(c, 121.7, W.f2 + 1.9, 1.4, 0.7, 1.9, 'round'); }, { fill: '#5d574c', stroke: P.ink, lw: 'fine' });
    for (i = 0; i < 5; i++) { var bx = 117.2 + i * 2.6; g.rect(bx - 0.15, 26.2, 0.3, 3.0, { fill: P.oakNew, stroke: P.ink, lw: 'hair' }); g.poly([bx - 0.3, 26.2, bx + 0.3, 26.2, bx + 0.2, 25.8, bx - 0.2, 25.8], { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); g.path(function (c) { c.moveTo(bx + 0.15, 27.0); c.quadraticCurveTo(bx + 0.35, 28.6, bx + 1.2, 29.2); }, { stroke: P.oakNew, lwWorld: 0.16, minLw: 0.8 }); g.path(function (c) { c.moveTo(bx - 0.15, 27.0); c.quadraticCurveTo(bx - 0.35, 28.6, bx - 1.2, 29.2); }, { stroke: P.oakNew, lwWorld: 0.16, minLw: 0.8 }); }
    g.poly([W.cw1, 29.2, W.n2, 29.2, W.n2, 30.0, 116, 30.5, W.cw1, 30.4], '#6b5a44');
    // doorways through the cross wall and into the stair: paint the reveals
    g.rect(W.cw0, W.f2, 2.4, 2.1, '#8a8472'); g.rect(W.cw0, W.fB, 2.4, 2.0, '#5d574c');
    g.rect(W.nB, W.fB, 2, 2.0, '#6f6a5c'); g.rect(W.n1, W.f1, 1.4, 2.0, '#8a8472'); g.rect(W.n2, W.f2, 0.8, 2.0, '#8a8472'); g.rect(W.n2, W.fG, 0.8, 2.0, '#8a8472'); g.rect(W.n2, W.walk, 0.8, 2.0, '#8a8472');
  });
  T.GALX = [117.6, 120.4, 123.6, 126.6];
  T.SLITS = [7.0, 9.1, 15.9, 22.4, 25.5, 28.6, 32.4];
  /* piers between the gallery openings, redrawn over the watchman who walks behind them */
  S.mid({ z: 56, name: 'gallery piers', bbox: [115.6, 22.8, 129.2, 25.4], minPx: 5 }, function (g) {
    var xs = [W.cw1].concat(T.GALX.map(function (x) { return x + 0.6; })), i; for (i = 0; i < xs.length; i++) { var x1 = i < T.GALX.length ? T.GALX[i] - 0.6 : W.n2; g.rect(xs[i], W.fG, x1 - xs[i], 2.3, P.lime); }
    g.rect(W.cw1, W.fG, W.n2 - W.cw1, 0.5, '#e0d9c6'); g.line(W.cw1, W.fG + 0.5, W.n2, W.fG + 0.5, { stroke: P.ragDk, lw: 'hair' });
  });
  S.back({ z: -40, name: 'keep stair + well shells', bbox: [119.8, -7.2, 135, 46] }, function (g) {
    var i, k;
    // the well: ashlar-lined to y -1, timber-lined below; water standing to about -4.5 (depth and position approximate)
    g.rect(120.25, W.wellBot, 1.5, W.fB - W.wellBot, '#3b3a45'); g.rect(120.25, W.wellBot, 1.5, W.wellW - W.wellBot, '#3f5a6a'); g.line(120.25, W.wellW, 121.75, W.wellW, { stroke: '#8fb0c0', lw: 'fine' });
    if (g.px > 9) { for (var y = -0.6; y < 5.2; y += 0.5) g.line(120.25, y, 121.75, y, { stroke: '#5d5a66', lw: 'hair' }); for (y = -6.6; y < -1; y += 0.9) g.line(120.25, y, 121.75, y, { stroke: '#6b5236', lw: 'fine' }); }
    // the stair well: far half of the drum (lit by the slits), courses curving round it
    T.drawVice(g);
    // turret room above the stair head; door out to the leads
    g.rect(W.vx0, 36.3, W.vx1 - W.vx0, 0.2, { fill: P.oak, stroke: P.ink, lw: 'hair' });
  });

  /* ================= THE CUT (FRONT) ================= */
  S.front({ name: 'cut:keep south wall', bbox: [99, 1.4, 105.7, 33.6] }, function (g) {
    // footing (to about +1.5, spread 1 m), battered plinth dying into the wall 2 m up
    cp(g, [99.2, 1.5, 105.6, 1.5, 105.6, 5.2, 104.6, 5.2, 104.6, 6.0, 99.5, 6.0, 99.2, 5.2]);
    cp(g, [99.5, 6.0, 104.6, 6.0, 104.6, 5.2, 104.6, 7.5, 100, 7.9, 100, 8.0]);
    cp(g, [100, 8.3, 104.6, 8.9, 104.6, 11.0, 104.0, 11.0, 104.0, 12.7, 100, 13.0]);                        // basement slit below, crypt light above
    cp(g, [100, 14.0, 104.0, 14.3, 104.0, 17.5, 103.7, 17.5, 103.7, 19.6, 100, 19.6]);
    cp(g, [100, 21.4, 103.7, 21.4, 103.7, 23.0, 100, 23.0]);
    cp(g, [100, 23.0, 101.3, 23.0, 101.3, 24.0, 100, 24.0]);                                                 // outer leaf under the gallery window
    cp(g, [100, 25.6, 101.3, 25.6, 101.3, 25.2, 103.7, 25.2, 103.7, 31.0, 100.7, 31.0, 100.7, 33.4, 100, 33.4]);
    // Caen ashlar dressings where the windows are cut
    [[100, 7.9], [100, 12.9], [100, 19.5], [100, 21.4], [100, 23.9], [100, 25.6]].forEach(function (p) { g.rect(p[0], p[1], 0.5, 0.1, P.caen); });
  });
  S.front({ name: 'cut:keep chapel block', bbox: [103.5, 1.4, 116, 31] }, function (g) {
    vaultCut(g, W.sB, W.cw0, 7.6, 2.4, W.f1);                                    // sub-crypt vault and fill
    vaultCut(g, W.s1, W.cw0, 13.6, 3.0, W.f2);                                   // crypt vault and fill
    // chapel: gallery floors on the aisle groin vaults, arcade walls cut through the arch crowns
    vaultCut(g, W.s2, 105.45, 21.5, 0.9, W.fG, 'segmental', 'twCaen'); vaultCut(g, 111.45, W.cw0, 21.5, 0.9, W.fG, 'segmental', 'twCaen');
    g.rect(105.45, 22.0, 0.9, 1.0, { cut: 'twCaen' }); g.rect(110.55, 22.0, 0.9, 1.0, { cut: 'twCaen' });
    // tunnel vault of the nave with the half-barrels of the gallery meeting its haunches
    var nv = K.archPts(108.45, 25.4, 4.2, 1.85, 'segmental', 18);
    g.path(function (c) { var i; c.moveTo(W.s2, 28.3); c.lineTo(W.s2, 25.2); c.quadraticCurveTo(104.3, 26.4, 105.45, 26.6); c.lineTo(105.45, 25.4); c.lineTo(106.35, 25.4); for (i = 0; i < nv.length; i++) c.lineTo(nv[i][0], nv[i][1]); c.lineTo(111.45, 25.4); c.lineTo(111.45, 26.6); c.quadraticCurveTo(112.6, 26.4, W.cw0, 25.2); c.lineTo(W.cw0, 28.3); c.closePath(); }, { cut: 'twCaen' });
    // cross wall between the chapel block and the east chambers, with the mural cell and two doorways
    cp(g, [112.7, 1.5, 116.1, 1.5, 116.1, 5.2, 112.7, 5.2]);
    cr(g, W.cw0, W.fB + 2.0, 2.4, 3.8);
    g.path(function (c) { c.moveTo(W.cw0, W.f1); c.lineTo(W.cw1, W.f1); c.lineTo(W.cw1, W.f2); c.lineTo(W.cw0, W.f2); c.lineTo(W.cw0, 13.0); c.lineTo(114.4, 13.0); c.lineTo(114.4, 11.0); c.closePath(); }, { cut: 'twRag' });
    cr(g, W.cw0, W.f2 + 2.1, 2.4, 10.9);
  });
  /* close zoom: voussoirs and extrados of every vault and arch on the cut; dimension lines for the walls (drafting) */
  function vous(g, x0, x1, ys, rise, th, step) {
    g.push(); g.clipRect(x0, ys, x1 - x0, rise + th + 0.5);
    var sp = x1 - x0, r = (sp * sp / 4 + rise * rise) / (2 * rise), cx = (x0 + x1) / 2, cy = ys + rise - r, a0 = Math.atan2(ys - cy, x1 - cx), a1 = PI - a0, n = Math.max(3, Math.round((a1 - a0) * r / step)), i, c = g.ctx;
    c.beginPath(); for (i = 1; i < n; i++) { var a = a0 + (a1 - a0) * i / n; c.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); c.lineTo(cx + (r + th) * Math.cos(a), cy + (r + th) * Math.sin(a)); }
    g.paint({ stroke: 'rgba(230,220,190,0.75)', lw: 'hair' });
    g.path(function (cc) { cc.arc(cx, cy, r + th, a0, a1); }, { stroke: P.ink, lw: 'fine', alpha: 0.7 });
    g.pop();
  }
  function dim(g, x0, x1, y, label) {
    var o = { stroke: '#7a1f2e', lw: 'fine' }; g.line(x0, y, x1, y, o); g.line(x0, y - 0.18, x0, y + 0.18, o); g.line(x1, y - 0.18, x1, y + 0.18, o);
    g.poly([x0, y, x0 + 0.22, y + 0.07, x0 + 0.22, y - 0.07], '#7a1f2e'); g.poly([x1, y, x1 - 0.22, y + 0.07, x1 - 0.22, y - 0.07], '#7a1f2e');
    g.text(label, (x0 + x1) / 2, y + 0.24, { size: 0.24, fill: '#7a1f2e', weight: 600, halo: 'rgba(93,88,72,0.9)', minPx: 7 });
  }
  S.front({ z: 20, name: 'keep vault joints + dims', bbox: [99, 4, 136, 31], minPx: 24 }, function (g) {
    vous(g, W.sB, W.cw0, 7.6, 2.4, 0.6, 0.42); vous(g, W.s1, W.cw0, 13.6, 3.0, 0.7, 0.42);
    vous(g, W.s2, 105.45, 21.5, 0.9, 0.3, 0.26); vous(g, 111.45, W.cw0, 21.5, 0.9, 0.3, 0.26); vous(g, 106.35, 110.55, 25.4, 1.85, 0.55, 0.3);
    if (g.px > 34) {
      dim(g, 100, 104.6, 9.9, '4.6 m (15 ft)'); dim(g, 100, 104.0, 15.6, '4.0 m'); dim(g, 100, 103.7, 28.2, '3.7 m');
      dim(g, 128.0, W.vx0, 9.9, '1.9 m'); dim(g, W.vx1, 134.9, 36.0, '1.7 m');
      g.text('ragstone rubble core, Caen dressings', 102.3, 26.9, { size: 0.17, fill: '#e9dfc4', minPx: 7, alpha: 0.85 });
    }
  });
  S.front({ name: 'cut:keep floors+roof', bbox: [100, 10, 130, 31.2] }, function (g) {
    g.rect(W.cw1, 10.4, W.nB - W.cw1, 0.6, { cut: 'twOak' }); g.rect(W.cw1, 16.9, W.n1 - W.cw1, 0.6, { cut: 'twOak' });
    // tie-beams of the c. 1490 roof seen end-on at 2.6 m centres; boarding and lead above, falling gently each way
    for (var i = 0; i < 5; i++) g.rect(117.2 + i * 2.6 - 0.18, 29.2, 0.36, 0.42, { cut: 'twOak', lw: 'obj' });
    g.poly([W.s2, 30.0, 116, 30.6, W.n2, 30.0, W.n2, 29.72, 116, 30.32, W.s2, 29.72], { cut: 'twLead' });
    g.poly([W.s2, 29.72, 116, 30.32, W.n2, 29.72, W.n2, 29.62, 116, 30.22, W.s2, 29.62], { cut: 'twOak', lw: 'fine' });
    if (g.px > 12) for (var x = 104.3; x < 129; x += 0.6) { var y = 30.0 + (x < 116 ? (x - W.s2) / (116 - W.s2) : (W.n2 - x) / (W.n2 - 116)) * 0.6; g.circle(x, y + 0.03, 0.05, { fill: P.lead, stroke: P.ink, lw: 'hair' }); }   // standing-seam rolls every 0.6 m
  });
  S.front({ name: 'cut:keep north wall + turret', bbox: [127, 1.4, 135.5, 41.6] }, function (g) {
    cp(g, [127.4, 1.5, 135.4, 1.5, 135.4, 8.5, 134.9, 8.5, 134.9, 5.2, 133.2, 5.2, 133.2, 4.9, 129.9, 4.9, 129.9, 5.2, 127.4, 5.2]);    // footing
    // inner wall between the chambers and the stair, with a door to the stair at every level
    cr(g, W.nB, W.fB + 2.0, W.vx0 - W.nB, W.f1 - W.fB - 2.0);
    cp(g, [W.nB, W.f1 - 0.6, W.n1, W.f1 - 0.6, W.n1, W.f1, W.nB, W.f1]);
    cr(g, W.n1, W.f1 + 2.0, W.vx0 - W.n1, W.f2 - W.f1 - 2.0);
    cr(g, W.n2, W.f2 + 2.0, W.vx0 - W.n2, W.fG - W.f2 - 2.0);
    cr(g, W.n2, W.fG + 2.0, W.vx0 - W.n2, W.walk - W.fG - 2.0);
    cr(g, W.n2, W.walk + 2.0, W.vx0 - W.n2, 40.5 - W.walk - 2.0);
    // outer wall of the round turret, bulging north of the wall face to x 134.9: solid, with splayed arrow slits and,
    // opening off two landings of the stair, the garderobes (latrines) in the wall thickness, chutes to the outer face
    cp(g, [W.vx1, 5.2, 134.9, 5.2, 134.9, 40.5, W.vx1, 40.5]);
    T.SLITS.forEach(function (y) {
      g.poly([W.vx1, y, 134.55, y + 0.42, 134.55, y + 0.88, W.vx1, y + 1.3], { fill: '#c9c2aa', stroke: P.ink, lw: 'fine' });
      g.rect(134.55, y + 0.42, 0.35, 0.46, { fill: '#cfe0e6', stroke: P.ink, lw: 'hair' }); g.rect(W.vx1, y, 0.12, 1.3, { fill: P.caen, stroke: P.ink, lw: 'hair' });
      if (g.px > 30) { g.line(W.vx1, y + 1.3, 134.55, y + 0.88, { stroke: P.ragDk, lw: 'hair' }); g.shadePoly([W.vx1, y + 1.3, 134.55, y + 0.88, 134.55, y + 0.78, W.vx1, y + 1.12], 0.18); }
    });
    T.GARD.forEach(function (gy, i) {
      var x0 = W.vx1, x1 = 134.5, h = 2.05;
      // the cell: plastered, a round head, the door rebate at the stair side
      g.path(function (c) { c.moveTo(x0, gy); c.lineTo(x1, gy); c.lineTo(x1, gy + h - 0.3); c.quadraticCurveTo((x0 + x1) / 2, gy + h + 0.2, x0, gy + h - 0.3); c.closePath(); }, { fill: '#d8d0b8', stroke: P.ink, lw: 'obj' });
      g.shade(x0, gy + h - 0.5, x1 - x0, 0.5, 0.12); g.rect(x0, gy, 0.1, h - 0.3, { fill: P.caen, stroke: P.ink, lw: 'hair' });
      // stone seat with its hole, a wooden lid leaning beside, the chute dropping through the wall to a corbelled mouth
      g.rect(133.75, gy, 0.75, 0.46, { cut: 'twCaen', lw: 'fine' });
      g.rect(134.0, gy + 0.36, 0.32, 0.1, { fill: '#2a2520' });
      g.poly([134.0, gy + 0.36, 134.32, gy + 0.36, 134.9, gy - 1.25, 134.9, gy - 1.6, 134.5, gy - 1.2], { fill: '#3a3128', stroke: P.ink, lw: 'fine' });
      g.poly([134.9, gy - 1.25, 135.35, gy - 1.35, 135.35, gy - 1.55, 134.9, gy - 1.6], { fill: P.caenSh, stroke: P.ink, lw: 'fine' });   // corbelled mouth
      if (g.px > 20) {
        g.rect(133.35, gy, 0.08, 0.9, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.poly([133.33, gy + 0.9, 133.6, gy + 0.98, 133.6, gy + 0.9], { fill: P.oak, stroke: P.ink, lw: 'hair' });   // lid
        g.rect(134.3, gy + 1.35, 0.2, 0.32, '#9a8f70'); g.rect(134.32, gy + 1.4, 0.16, 0.22, '#cfe0e6');                   // tiny vent light
        g.line(133.3, gy + 1.5, 133.6, gy + 1.5, { stroke: P.iron, lw: 'fine' }); g.circle(133.6, gy + 1.5, 0.03, P.iron); // hook for the hay
        if (g.px > 45) { for (var k = 0; k < 5; k++) g.line(133.32 + k * 0.03, gy + 1.48, 133.3 + k * 0.035, gy + 1.15 - k * 0.03, { stroke: '#c9b46a', lw: 'hair' });
          g.text(i ? 'upper-floor garderobe' : 'first-floor garderobe', 133.95, gy + 1.62, { size: 0.09, fill: P.ink, minPx: 6, alpha: 0.75 }); }
      }
    });
    g.rect(W.vx0, W.vtop - 0.25, W.vn - W.vx0 + 0.2, 0.25, { cut: 'twRag', lw: 'fine' });
  });
  /* NE turret cap (in plane): lead ogee cupola of the 1530s; the flagstaff carries the St George flag (dynamic, z-keep) */
  S.back({ z: -30, name: 'NE cupola', bbox: [128.5, 40, 136, 47] }, function (g) { T.crenel(g, 129.0, 135.1, 40.5, 0.9, { color: P.lime, m: 1.0, c: 0.6 }); T.cupola(g, 132.05, 40.6, 4.6, { h: 3.9 }); });
  /* far wall-walk / gutter boards the roof party stands on */
  S.back({ z: -42, name: 'keep leads beyond', bbox: [100, 30, 130, 31.2] }, function (g) { g.rect(100.7, 30.0, 28.5, 1.0, P.lead); g.line(100.7, 31, 129.2, 31, { stroke: P.leadHi, lw: 'fine' }); if (g.px > 9) for (var x = 101.3; x < 129; x += 0.6) g.line(x, 30.05, x, 31, { stroke: '#7a858f', lw: 'hair' }); });
});
