/* TOWER BRIDGE part: z-horse.js — a close-zoom draught horse (round 3). The kit horse is a box on sticks at
   130 px/m and this scene has dozens of horses, so above ~28 px/m T.horse draws a proper animal: tapered neck and
   head, jointed legs with knees, hocks, fetlocks and hooves, mane and tail strands, and in harness a collar with
   brass hames, saddle pad, belly band, breeching, traces and a blinkered bridle. Walk cycle: lateral four-beat. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, INK = XS.INK, T = S.T, PI = Math.PI, sin = Math.sin, cos = Math.cos, TAU = PI * 2;
  var shade = XS.col.shade;
  function seg(g, pts, w, col, ink) { g.polyline(pts, { stroke: INK, lwWorld: w + ink, cap: 'round', join: 'round' }); g.polyline(pts, { stroke: col, lwWorld: w, cap: 'round', join: 'round' }); }
  /* o: facing, phase (cycles), moving, harness, h (withers height, m), color, mane, blinkers */
  T.horse = function (g, x, y, o) {
    var H = o.h || 1.6;
    if (H * g.px < 45) { K.horse(g, x, y, o); return; }
    var col = typeof o.color === 'string' && o.color.charAt(0) === '#' ? o.color : (XS.mat[o.color] ? XS.mat[o.color].base : '#6b4a32');
    var sh = shade(col, -0.28), dk = shade(col, -0.5), mane = o.mane && o.mane.charAt && o.mane.charAt(0) === '#' ? o.mane : shade(col, -0.62);
    var L = H * 1.02, ph = o.phase || 0, mv = o.moving !== false, ink = 1.3 / g.px, k;
    var bob = mv ? sin(ph * TAU * 2) * H * 0.012 : 0, nod = mv ? sin(ph * TAU * 2 + 0.8) * 0.05 : 0;
    g.push().translate(x, y); if ((o.facing || 1) < 0) g.scale(-1, 1);
    // legs: [top x, top y, phase offset, fore?, near?]  lateral walk: LH 0, LF .25, RH .5, RF .75
    var LEGS = [[-0.36 * L, 0.62 * H, 0.5, 0, 0], [0.3 * L, 0.6 * H, 0.75, 1, 0], [-0.33 * L, 0.62 * H, 0.0, 0, 1], [0.34 * L, 0.6 * H, 0.25, 1, 1]];
    function leg(l) {
      var u = XS.loop(ph + l[2], 1), st = u < 0.62, A = 0.3, th, bend = 0, s;
      if (!mv) { th = (l[4] ? 0.05 : -0.05) * (l[3] ? 1 : -1); }
      else if (st) th = A - 2 * A * (u / 0.62);
      else { s = (u - 0.62) / 0.38; th = -A + 2 * A * s; bend = sin(PI * s) * 1.15; }
      var c = l[4] ? col : sh, hx = l[0], hy = l[1] + bob, a1, a2, p1, p2, p3, p4;
      if (l[3]) {     // fore: forearm, knee, cannon, fetlock, pastern, hoof
        a1 = th; p1 = [hx + 0.31 * H * sin(a1), hy - 0.31 * H * cos(a1)];
        a2 = a1 - bend; p2 = [p1[0] + 0.17 * H * sin(a2), p1[1] - 0.17 * H * cos(a2)];
        var a3 = a2 + 0.5 - bend * 0.3; p3 = [p2[0] + 0.07 * H * sin(a3), p2[1] - 0.07 * H * cos(a3)];
        seg(g, [[hx, hy + 0.06 * H], [hx + 0.02 * H, hy], p1], 0.1 * H, c, ink); seg(g, [p1, p2], 0.055 * H, c, ink); seg(g, [p2, p3], 0.048 * H, c, ink);
        p4 = p3; a2 = a3;
      } else {        // hind: gaskin back to the hock, cannon, fetlock, pastern
        a1 = th - 0.28; p1 = [hx + 0.34 * H * sin(a1), hy - 0.34 * H * cos(a1)];
        a2 = th + 0.12 + bend * 0.9; p2 = [p1[0] + 0.18 * H * sin(a2), p1[1] - 0.18 * H * cos(a2)];
        g.circle(p1[0] - 0.035 * H, p1[1] + 0.01 * H, 0.032 * H, { fill: l[4] ? col : sh, stroke: INK, lw: 'hair' });      // point of the hock
        var b3 = a2 + 0.5; p3 = [p2[0] + 0.07 * H * sin(b3), p2[1] - 0.07 * H * cos(b3)];
        seg(g, [[hx - 0.03 * H, hy + 0.08 * H], [hx, hy], p1], 0.12 * H, c, ink); seg(g, [p1, p2], 0.056 * H, c, ink); seg(g, [p2, p3], 0.048 * H, c, ink);
        p4 = p3; a2 = b3;
      }
      // hoof: a dark trapezoid, toe forward, sole level with the stride
      var tw = 0.03 * H, bw = 0.045 * H, hh = 0.06 * H, q = bend * 0.6;
      g.push().translate(p4[0], p4[1]).rotate(q);
      g.poly([-tw, 0, tw, 0, bw + 0.012 * H, -hh, -bw * 0.85, -hh], { fill: '#2e2826', stroke: INK, lw: 'hair' }); g.rect(-bw * 0.85, -hh, bw * 1.85 + 0.012 * H, 0.012 * H, '#4a4542');
      g.pop();
      if (g.px * H > 90 && l[4]) g.circle(p2[0], p2[1], 0.03 * H, { fill: shade(c, 0.12) });          // fetlock joint
      if (o.feather) { g.poly([p2[0] - 0.04 * H, p2[1] + 0.02 * H, p2[0] + 0.05 * H, p2[1], p4[0] + 0.06 * H, p4[1] - 0.05 * H, p4[0] - 0.05 * H, p4[1] - 0.05 * H], { fill: '#e8e0cc', stroke: INK, lw: 'hair' }); }
    }
    leg(LEGS[0]); leg(LEGS[1]);
    // tail: a dock and a fall of strands, swishing
    var sw = sin(ph * TAU * 0.7 + (o.seed || 0)) * 0.06 + (mv ? 0 : sin(g.t * 0.9 + x) * 0.03), tx = -0.5 * L, ty = 0.92 * H + bob;
    for (k = 0; k < 5; k++) { var e = (k - 2) * 0.025 * H; g.bezier(tx, ty, tx - 0.12 * H, ty - 0.02 * H, tx - 0.12 * H + e + sw * H, ty - 0.35 * H, tx - 0.06 * H + e * 1.6 + sw * H * 1.6, ty - 0.6 * H + Math.abs(e), { stroke: k % 2 ? mane : shade(mane, 0.15), lwWorld: 0.035 * H, cap: 'round' }); }
    // body: chest, withers, back, croup, buttock, belly
    var b = bob;
    g.path(function (c) {
      c.moveTo(0.47 * L, 0.8 * H + b); c.quadraticCurveTo(0.5 * L, 0.95 * H + b, 0.36 * L, 1.02 * H + b);
      c.quadraticCurveTo(0.26 * L, 1.06 * H + b, 0.15 * L, 0.98 * H + b); c.quadraticCurveTo(-0.05 * L, 0.93 * H + b, -0.25 * L, 0.99 * H + b);
      c.quadraticCurveTo(-0.45 * L, 1.03 * H + b, -0.52 * L, 0.9 * H + b); c.quadraticCurveTo(-0.56 * L, 0.72 * H + b, -0.42 * L, 0.6 * H + b);
      c.quadraticCurveTo(-0.3 * L, 0.52 * H + b, -0.1 * L, 0.55 * H + b); c.quadraticCurveTo(0.15 * L, 0.52 * H + b, 0.3 * L, 0.56 * H + b);
      c.quadraticCurveTo(0.45 * L, 0.6 * H + b, 0.47 * L, 0.8 * H + b); c.closePath();
    }, { fill: col, stroke: INK, lw: 'fine' });
    g.shadePoly([-0.42 * L, 0.6 * H + b, -0.1 * L, 0.55 * H + b, 0.3 * L, 0.56 * H + b, 0.3 * L, 0.64 * H + b, -0.1 * L, 0.62 * H + b, -0.4 * L, 0.68 * H + b], 0.18);
    g.lightPoly([0.12 * L, 0.96 * H + b, -0.25 * L, 0.97 * H + b, -0.42 * L, 0.99 * H + b, -0.25 * L, 0.93 * H + b, 0.1 * L, 0.92 * H + b], 0.14);
    // neck and head
    g.push().translate(0.36 * L, 0.9 * H + b).rotate(-nod - (o.graze ? 0.8 : 0) - (o.nosebag ? 0.3 : 0) + (o.toss || 0) * 0.4);    // r4: graze / nosebag (head lowered) / toss
    var nk = [-0.12 * L, 0.12 * H, 0.06 * L, 0.36 * H, 0.2 * L, 0.42 * H, 0.27 * L, 0.33 * H, 0.16 * L, 0.06 * H, 0.12 * L, -0.12 * H];
    g.poly(nk, { fill: col, stroke: INK, lw: 'fine' });
    // head: poll, forehead, face to the muzzle, jaw
    g.path(function (c) {
      c.moveTo(0.18 * L, 0.44 * H); c.lineTo(0.25 * L, 0.43 * H); c.quadraticCurveTo(0.36 * L, 0.3 * H, 0.42 * L, 0.17 * H);
      c.quadraticCurveTo(0.44 * L, 0.12 * H, 0.4 * L, 0.11 * H); c.lineTo(0.34 * L, 0.12 * H);
      c.quadraticCurveTo(0.27 * L, 0.22 * H, 0.21 * L, 0.27 * H); c.quadraticCurveTo(0.15 * L, 0.32 * H, 0.18 * L, 0.44 * H); c.closePath();
    }, { fill: col, stroke: INK, lw: 'fine' });
    g.poly([0.19 * L, 0.43 * H, 0.2 * L, 0.52 * H, 0.235 * L, 0.44 * H], { fill: col, stroke: INK, lw: 'hair' });      // ear
    g.circle(0.395 * L, 0.135 * H, 0.012 * H, dk);                                                               // nostril
    g.circle(0.255 * L, 0.36 * H, 0.016 * H, INK);                                                               // eye
    if (o.blaze) g.poly([0.27 * L, 0.38 * H, 0.3 * L, 0.37 * H, 0.41 * L, 0.15 * H, 0.39 * L, 0.14 * H], '#efe8d8');
    // mane: strands along the crest
    for (k = 0; k < 9; k++) { var u = k / 8, mx = -0.1 * L + u * 0.3 * L, my = 0.14 * H + u * 0.3 * H; g.line(mx, my, mx - 0.05 * L, my - 0.07 * H - (k % 2) * 0.02 * H, { stroke: mane, lwWorld: 0.03 * H, cap: 'round' }); }
    g.poly([0.18 * L, 0.44 * H, 0.24 * L, 0.42 * H, 0.27 * L, 0.36 * H], { fill: mane });                         // forelock
    if (o.harness) {
      // bridle: crown piece, browband, noseband, cheek strap with the blinker, bit and rein
      var lea = '#2a201c';
      g.line(0.2 * L, 0.43 * H, 0.31 * L, 0.18 * H, { stroke: lea, lwWorld: 0.018 * H }); g.line(0.33 * L, 0.2 * H, 0.42 * L, 0.18 * H, { stroke: lea, lwWorld: 0.018 * H });
      g.line(0.21 * L, 0.39 * H, 0.29 * L, 0.39 * H, { stroke: lea, lwWorld: 0.014 * H });
      g.rrect(0.22 * L, 0.32 * H, 0.07 * H, 0.08 * H, 0.012 * H, { fill: lea, stroke: INK, lw: 'hair' });                 // blinker
      if (g.px * H > 90) g.circle(0.255 * L, 0.36 * H, 0.012 * H, '#c9a03c');
      g.circle(0.385 * L, 0.115 * H, 0.014 * H, { fill: '#c9ced1', stroke: INK, lw: 'hair' });                           // bit ring
    }
    if (o.nosebag) { g.poly([0.33 * L, 0.2 * H, 0.45 * L, 0.17 * H, 0.45 * L, 0.04 * H, 0.32 * L, 0.06 * H], { fill: '#c9b27e', stroke: INK, lw: 'hair' }); g.line(0.33 * L, 0.2 * H, 0.22 * L, 0.42 * H, { stroke: '#6b5435', lwWorld: 0.012 * H }); }
    g.pop();
    if (o.harness) {
      var lea2 = '#2a201c', brass = '#c9a03c', cx0 = 0.33 * L, cy0 = 0.9 * H + b;
      // collar round the base of the neck (stuffed leather), brass-tipped hames on it
      seg(g, [[0.3 * L, 1.1 * H + b], [0.4 * L, 0.95 * H + b], [0.47 * L, 0.74 * H + b]], 0.1 * H, '#3b2a22', ink);
      g.polyline([[0.36 * L, 1.15 * H + b], [0.45 * L, 0.97 * H + b], [0.51 * L, 0.76 * H + b]], { stroke: brass, lwWorld: 0.022 * H, cap: 'round' }); g.circle(0.36 * L, 1.16 * H + b, 0.02 * H, brass);
      // saddle pad and belly band, breeching round the quarters, trace back to the vehicle, rein to the driver
      g.rrect(-0.02 * L, 0.88 * H + b, 0.2 * L, 0.09 * H, 0.03 * H, { fill: lea2, stroke: INK, lw: 'hair' });
      g.line(0.06 * L, 0.9 * H + b, 0.06 * L, 0.56 * H + b, { stroke: lea2, lwWorld: 0.03 * H });
      g.polyline([[-0.25 * L, 0.96 * H + b], [-0.49 * L, 0.78 * H + b], [-0.42 * L, 0.66 * H + b]], { stroke: lea2, lwWorld: 0.028 * H });
      g.line(-0.22 * L, 0.98 * H + b, -0.24 * L, 0.7 * H + b, { stroke: lea2, lwWorld: 0.02 * H });
      g.line(0.32 * L, 0.76 * H + b, -0.62 * L, 0.74 * H + b, { stroke: '#3b2a22', lwWorld: 0.028 * H });            // trace
      if (o.rein !== false && mv) g.line(0.62 * L, 1.06 * H + b, -0.6 * L, 1.15 * H, { stroke: '#3b2a22', lwWorld: 0.012 * H });
    }
    leg(LEGS[2]); leg(LEGS[3]);
    g.pop();
  };
});
