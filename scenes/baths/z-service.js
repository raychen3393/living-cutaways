/* BATHS part — Z18 service court: two furnaces, three ranks of tanks, testudines, plumbing; Z27 lane through the gate.
   Men's set A is defined; the women's set B is its mirror about x = 113 (B.mir). Reads S.state: fire, boil, tep, cold, k1..k4. */
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, sin = Math.sin, PI = Math.PI;
  function mx(m, x, w) { return m ? 226 - x - (w || 0) : x; }                         /* mirror an x (or the left edge of a w-wide rect) */
  function mp(m, pts) { return m ? pts.map(function (p) { return [226 - p[0], p[1]]; }) : pts; }
  /* plumbing polylines (dossier 4.5) */
  var PIPE = B.PIPE = { C1: [[111.6, 3.5], [108.3, 3.5], [108.2, 3.1]], C2: [[108.15, 1.6], [108.65, 1.6]], HA: [[108.65, 1.30], [105.9, 1.30]], TA: [[107.05, 1.55], [105.9, 1.55]],
    P1: [[111.2, -1.7], [111.2, 4.9], [111.65, 4.9]], OV: [[114.4, 4.8], [114.62, 4.8], [114.62, -1.7]], PW: [[114.4, 3.5], [119.6, 3.5]] };
  var KEY = B.KEY = { k1: [110.8, 3.5], k2: [108.33, 1.6], k3: [108.33, 1.30], k4: [106.92, 1.55] };

  /* ---------------- static: back wall of the court, gate and lane, stair, wood, blocks ---------------- */
  S.back({ z: -20, name: 'svc:yard', bbox: [106.8, -1.7, 119.2, 6.6] }, function (g) {
    var i, j, c = g.ctx;
    /* gate BD8 with the rear lane beyond (Z27), drawn at reduced contrast */
    g.push(); g.clip(function (c) { c.moveTo(111.6, 0); c.lineTo(111.6, 1.7); c.quadraticCurveTo(112.9, 3.1, 114.2, 1.7); c.lineTo(114.2, 0); c.closePath(); });
    g.rect(111.6, 0, 2.6, 2.7, '#cfe3ea'); g.rect(111.6, 0, 2.6, 0.12, C.lava); g.rect(111.6, 0.12, 2.6, 1.5, '#d9c9a6');
    for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) g.circle(113.3 + i * 0.17 + (j % 2) * 0.08, 0.2 + j * 0.16, 0.08, { fill: '#d9b98a', stroke: '#8b6a48', lw: 'hair' });
    K.cart(g, 112.5, 0.12, { w: 1.3, h: 0.4, r: 0.3, color: 'timber' }); for (i = 0; i < 5; i++) g.circle(112.1 + i * 0.2, 0.92, 0.09, { fill: '#d9b98a', stroke: '#8b6a48', lw: 'hair' });
    g.rect(111.6, 0, 2.6, 2.7, { fill: '#e9e2d0', alpha: 0.22 }); g.pop();
    g.path(function (c) { c.moveTo(111.6, 0); c.lineTo(111.6, 1.7); c.quadraticCurveTo(112.9, 3.1, 114.2, 1.7); c.lineTo(114.2, 0); }, { stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(111.4, 0); c.lineTo(111.4, 1.75); c.quadraticCurveTo(112.9, 3.4, 114.4, 1.75); c.lineTo(114.4, 0); c.lineTo(114.2, 0); c.lineTo(114.2, 1.7); c.quadraticCurveTo(112.9, 3.1, 111.6, 1.7); c.lineTo(111.6, 0); c.closePath(); }, { fill: C.terra, stroke: INK, lw: 'fine' });
    g.rect(110.4, -0.06, 5.2, 0.12, { fill: '#9d927f', stroke: INK, lw: 'fine' });                                         /* yard edge behind the pit */
    K.stairs(g, 110.62, -1.7, 112.3, 0, { solid: true, color: '#a89a84', steps: 8 });
    /* split-log stacks against the pit wall, brushwood, ash heap and baskets */
    function logs(x0, x1, top) { for (var y = -1.62; y < top; y += 0.17) for (var x = x0 + ((y * 100 | 0) % 2) * 0.08; x < x1; x += 0.17) g.circle(x, y, 0.085, { fill: XS.hash(x, y) > 0.5 ? '#d9b98a' : '#c9a574', stroke: '#7d5a3a', lw: 'hair' }); }
    logs(112.55, 113.3, -0.75); logs(113.6, 115.25, -0.3);
    if (g.px > 14) { c.beginPath(); for (i = 0; i < 14; i++) { c.moveTo(115.0 + XS.hash(i, 1) * 0.5, -1.7); c.lineTo(115.1 + XS.hash(i, 2) * 0.5, -1.2 - XS.hash(i, 3) * 0.3); } g.paint({ stroke: '#7d5a3a', lw: 'fine' }); }
    g.path(function (c) { c.moveTo(112.6, -1.7); c.quadraticCurveTo(113.2, -1.2, 113.8, -1.7); c.closePath(); }, { fill: '#a8a39a', stroke: INK, lw: 'fine' });
    K.bucket(g, 112.4, -1.7, { size: 0.34, color: 'straw' }); K.bucket(g, 114.2, -1.7, { size: 0.3, color: 'timber' });
    /* corbels for the cold tank, rafters of the two lean-tos, tally marks, jug and bread on a ledge */
    g.rect(111.9, 3.1, 0.3, 0.3, { fill: M.travertine.base, stroke: INK, lw: 'fine' }); g.rect(113.8, 3.1, 0.3, 0.3, { fill: M.travertine.base, stroke: INK, lw: 'fine' });
    g.shade(106.8, 5.0, 3.8, 0.6, 0.2); g.shade(115.4, 5.0, 3.8, 0.6, 0.2);
    if (g.px > 30) { c.beginPath(); for (i = 0; i < 13; i++) { c.moveTo(114.75 + i * 0.05, 1.3); c.lineTo(114.75 + i * 0.05, 1.45); } g.paint({ stroke: '#efe9da', lw: 'hair' }); g.rect(110.9, 1.0, 0.5, 0.04, '#9d927f'); K.amphora(g, 111.0, 1.04, { h: 0.3 }); g.ellipse(111.25, 1.08, 0.09, 0.04, '#c9a574'); }
    /* fire channels through the blocks: sooty voids (flames are dynamic) */
    [0, 1].forEach(function (m) { g.rect(mx(m, 106.8, 3.6), -0.8, 3.6, 1.1, '#241d1a'); g.rect(mx(m, 108.6, 1.5), -0.8, 1.5, 1.15, '#2e211c'); g.rect(mx(m, 106.8, 3.6), 0.3, 3.6, 0.9, '#8a6a58'); });
    /* static pipes: lead, with a soldered sleeve every 10 Roman feet; bronze stopcocks */
    K.pipe(g, PIPE.P1, 0.1, { color: C.lead, every: 2.96, flanges: true }); K.pipe(g, PIPE.OV, 0.06, { color: C.lead });
    [0, 1].forEach(function (m) { K.pipe(g, mp(m, PIPE.C1), 0.07, { color: C.lead }); K.pipe(g, mp(m, PIPE.C2), 0.07, { color: C.lead }); K.pipe(g, mp(m, PIPE.HA), 0.06, { color: C.lead }); K.pipe(g, mp(m, PIPE.TA), 0.05, { color: C.lead }); });
    K.pipe(g, PIPE.PW, 0.05, { color: C.lead });
    /* tools: long rake and poker, wooden shovel */
    g.line(110.62, -1.7, 110.5, 0.7, { stroke: '#3a3d44', lw: 2 }); g.line(115.38, -1.7, 115.5, 0.7, { stroke: '#3a3d44', lw: 2 });
  });
  /* masonry cut by the section: plinths under the tepid tanks, boiler jackets, stoke arches */
  S.front({ name: 'svc:blocks', bbox: [106.8, -0.9, 119.2, 1.5] }, function (g) {
    [0, 1].forEach(function (m) {
      K.wall(g, mx(m, 106.8, 1.4), 0.85, 1.4, 0.55, 'brick'); K.wall(g, mx(m, 107.6, 0.6), 0.30, 0.6, 0.55, 'brick'); K.wall(g, mx(m, 107.6, 1.0), 0.1, 1.0, 0.2, 'brick'); K.wall(g, mx(m, 108.45, 0.15), 0.3, 0.15, 0.9, 'brick');
      K.wall(g, mx(m, 110.1, 0.3), 0.3, 0.3, 0.9, 'brick');
      var ax = m ? 115.6 : 110.4; g.path(function (c) { c.moveTo(ax - 0.06, -0.8); c.lineTo(ax - 0.06, -0.05); c.lineTo(ax + 0.06, -0.05); c.lineTo(ax + 0.06, -0.8); }, { stroke: C.terra, lw: 'obj' });
      g.line(ax + (m ? -0.02 : 0.02), -0.02, ax + (m ? -0.5 : 0.5), 0.25, { stroke: '#3a3d44', lw: 2.5 });                              /* iron door-plate, propped open */
    });
  });

  /* ---------------- dynamic: boilers, tanks, testudo, fire ---------------- */
  function vessel(g, x, y, w, h, lvl, T, o) {                      /* cut-away tank: lead (or bronze below) walls, water coloured by temperature */
    var wt = o && o.bronze ? 0.09 : 0.05, hk = XS.clamp((T - 15) / 65, 0, 1); g.rect(x, y, w, h, '#e3ddcc'); g.rect(x + wt, y + wt, w - 2 * wt, Math.max(0, lvl - y - wt), XS.col.mix('#7fb9d0', '#b98f7c', hk));   /* r3: hot water a muted rust, not flesh */
    if (hk > 0.4 && g.px > 20) { var c0 = g.ctx, bi; c0.beginPath(); for (bi = 0; bi < 7; bi++) { var bx = x + wt + 0.1 + XS.hash(bi, x) * (w - 2 * wt - 0.2), by = y + wt + ((g.t * 0.35 + XS.hash(bi, 7)) % 1) * Math.max(0.1, lvl - y - wt - 0.05); c0.moveTo(bx + 0.03, by); c0.arc(bx, by, 0.03, 0, 6.3); } g.paint({ stroke: '#f2e6dc', lw: 'hair' }); }
    g.line(x + wt, lvl, x + w - wt, lvl, { stroke: '#f4fbfc', lw: 'fine' });
    g.rect(x, y, wt, h, C.lead); g.rect(x + w - wt, y, wt, h, C.lead); g.rect(x, y, w, wt, C.lead);
    if (o && o.bronze) { g.rect(x, y, wt, o.bronze, '#8a5a2c'); g.rect(x + w - wt, y, wt, o.bronze, '#8a5a2c'); g.rect(x, y, w, wt + 0.02, '#4a3f2a'); g.rect(x, y, wt, 0.25, '#2e2925'); g.rect(x + w - wt, y, wt, 0.25, '#2e2925');   /* bronze lower course, soot at the base */ if (g.px > 30) g.dots([x + 0.025, y + o.bronze - 0.05, x + w - 0.025, y + o.bronze - 0.05, x + 0.025, y + 0.2, x + w - 0.025, y + 0.2], 0.018, { fill: C.bronze }); }
    if (o && o.dome) g.path(function (c) { c.moveTo(x - 0.03, y + h); c.quadraticCurveTo(x + w / 2, y + h + 0.38, x + w + 0.03, y + h); c.closePath(); }, { fill: C.lead, stroke: INK, lw: 'obj' }); else g.rect(x - 0.04, y + h, w + 0.08, 0.06, { fill: o && o.lid || C.lead, stroke: INK, lw: 'fine' });
    g.rect(x, y, w, h, { stroke: INK, lw: 'obj' }); g.light(x + wt, y + h * 0.1, 0.04, h * 0.8, 0.25);
  }
  function flames(g, x0, x1, y, k, dir, seed) {                    /* flat tongues leaning with the draught; 7 Hz flicker by swapping shapes */
    var n = 6, i, f = Math.floor(g.t * 7), L = 0.25 + 0.75 * k;
    g.rect(x0, y, x1 - x0, 0.1 + 0.03 * sin(g.t * 3), XS.col.mix('#7a1f14', '#ee7a2b', 0.3 + 0.5 * k));
    if (g.px > 12) for (i = 0; i < 4; i++) g.rrect(x0 + 0.15 + i * (x1 - x0 - 0.3) / 4, y + 0.08, (x1 - x0) / 5, 0.12, 0.05, { fill: '#4a2f22', stroke: INK, lw: 'hair' });           /* logs lying lengthways */
    for (i = 0; i < n; i++) { var h1 = XS.hash(i + seed, f), bx = x0 + (i + 0.5) * (x1 - x0) / n, hh = L * (0.5 + 0.7 * h1), ln = dir * hh * (0.5 + 0.5 * XS.hash(i, f + 3));
      g.poly([bx - 0.13, y + 0.12, bx + 0.13, y + 0.12, bx + ln, y + 0.12 + hh], k > 0.7 ? '#f6c445' : '#ee7a2b'); g.poly([bx - 0.06, y + 0.12, bx + 0.07, y + 0.12, bx + ln * 0.6, y + 0.12 + hh * 0.55], k > 0.7 ? '#fbe9a0' : '#f6c445'); }
  }
  [0, 1].forEach(function (m) {
    S.mid({ z: 12, name: 'svc:boilers ' + (m ? 'B' : 'A'), bbox: m ? [115.5, -0.9, 120.1, 3.4] : [105.9, -0.9, 110.5, 3.4] }, function (g) {
      var st = S.state, k = st.fire, d = m ? 1 : -1, Tb = m ? 80 : 55 + 25 * B.heatW(12, 30);
      flames(g, mx(m, 108.7, 1.6), mx(m, 108.7, 1.6) + 1.6, -0.8, k, d, m * 9);
      if (k > 0.3) { g.poly(m ? [117.4, -0.7, 119.9, -0.7, 119.9, -0.3] : [108.6, -0.7, 106.1, -0.7, 106.1, -0.3], { fill: '#ee7a2b', alpha: 0.35 * k }); g.poly(m ? [117.4, -0.6, 119.3, -0.6, 119.3, -0.2] : [108.6, -0.6, 106.7, -0.6, 106.7, -0.2], { fill: '#f6c445', alpha: 0.4 * k }); }
      /* testudo: bronze trough open to the pool, over the flame */
      var tx = mx(m, 106.0, 1.6); g.rect(tx, 0.30, 1.6, 0.55, m ? XS.col.mix('#7fb9d0', '#e59a7a', 0.45) : XS.col.mix('#7fb9d0', '#e59a7a', 0.45));
      g.path(function (c) { if (m) { c.moveTo(tx, 0.30); c.lineTo(tx + 1.6, 0.30); c.lineTo(tx + 1.6, 0.7); c.quadraticCurveTo(tx + 1.55, 0.86, tx + 1.3, 0.86); c.lineTo(tx, 0.86); } else { c.moveTo(tx + 1.6, 0.30); c.lineTo(tx, 0.30); c.lineTo(tx, 0.7); c.quadraticCurveTo(tx + 0.05, 0.86, tx + 0.3, 0.86); c.lineTo(tx + 1.6, 0.86); } }, { stroke: '#4a3f2a', lw: Math.max(2, 0.05 * g.px) });
      vessel(g, mx(m, 108.6, 1.5), 0.35, 1.5, 2.2, m ? 2.40 : st.boil, Tb, { bronze: 0.6, dome: true });
      vessel(g, mx(m, 107.0, 1.2), 1.40, 1.2, 1.8, m ? 3.00 : st.tep, 45);
      if (g.px > 18) { var fx = m ? 115.9 : 110.1; g.ellipse(fx + (m ? -0.06 : 0.06), 2.30, 0.07, 0.045, { fill: C.bronze, stroke: INK, lw: 'hair' }); }                     /* the frog level-mark */
      /* stopcocks: bronze body, iron key that turns 90 degrees */
      if (g.px > 14) [['k2', 0], ['k3', 0], ['k4', 0], ['k1', 0]].forEach(function (e) { var p = KEY[e[0]], x = mx(m, p[0]), on = m ? 0 : (st[e[0]] || 0); g.rect(x - 0.07, p[1] - 0.09, 0.14, 0.18, { fill: C.bronze, stroke: INK, lw: 'fine' });
        g.push().translate(x, p[1] + 0.09).rotate(on * PI / 2); g.line(0, 0, 0, 0.16, { stroke: '#3a3d44', lw: 2 }); g.line(-0.07, 0.16, 0.07, 0.16, { stroke: '#3a3d44', lw: 2 }); g.pop(); });
      /* flow dashes: hot red, tepid amber, cold blue */
      if (!m && g.px > 10) { if (st.k3 > 0.5) K.pipeFlow(g, PIPE.HA, { speed: 0.9, color: '#e5483a', size: 0.05 }); if (st.k2 > 0.5) K.pipeFlow(g, PIPE.C2, { speed: 0.6, color: '#e6a23a', size: 0.05 });
        if (st.k1 > 0.5) K.pipeFlow(g, PIPE.C1, { speed: 0.6, color: '#4f9fd0', size: 0.05 }); if (st.k4 > 0.5) K.pipeFlow(g, PIPE.TA, { speed: 0.6, color: '#e6a23a', size: 0.04 }); }
    });
  });
  S.mid({ z: 11, name: 'svc:cold tank', bbox: [111, -1.8, 114.8, 5.3] }, function (g) {
    var st = S.state; vessel(g, 111.6, 3.40, 2.8, 1.6, st.cold, 15, { lid: C.terra });
    if (g.px > 8) { K.pipeFlow(g, B.PIPE.P1, { speed: st.k1 > 0.5 ? 1.4 : 0.6, color: '#4f9fd0', size: 0.06 }); K.pipeFlow(g, B.PIPE.PW, { speed: 0.5, color: '#4f9fd0', size: 0.04 }); }
    if (st.cold > 4.78) { B.spout(g, 111.66, 4.9, 111.9, st.cold, 0.05, '#bfe6f2', g.t, 1); if (g.px > 8) K.pipeFlow(g, B.PIPE.OV, { speed: 1.2, color: '#bfe6f2', size: 0.04 }); g.rect(114.5, -1.72, 0.3, 0.04, '#9fc9d6'); }
  });
  /* rake in the stoker's hands; ember glow on the pit floor (flat wedge) */
  S.mid({ z: 52, name: 'svc:rakes', bbox: [107.5, -1.7, 118.5, 0.2], minPx: 6 }, function (g) {
    var k = S.state.fire; [0, 1].forEach(function (m) { var c = (g.t + (m ? 11 : 0)) % 22, d = m ? -1 : 1, mouth = m ? 115.6 : 110.4;
      if (c > 7 && c < 12) { var tip = 0.2 + 1.6 * XS.pingpong(c - 7, 2.5); g.line(mouth + d * 0.75, -0.62, mouth - d * tip, -0.62, { stroke: '#3a3d44', lw: 2.2 }); g.line(mouth - d * tip, -0.72, mouth - d * tip, -0.52, { stroke: '#3a3d44', lw: 2.2 }); }
      g.poly([mouth, -0.8, mouth + d * 2.2, -1.7, mouth + d * 0.3, -1.7, mouth, -1.2], { fill: '#f6a445', alpha: 0.13 + 0.12 * k + 0.03 * sin(g.t * 5 + m) }); });
  });
  /* r4: smoke. Indoors only a thin wisp curls out of each stoke-hole (the flues are the chimney); when the fires are pushed
     (Stoke) the extra smoke shows outdoors, rolling up out of the open service court above the roofs. */
  [110.55, 115.45].forEach(function (x, i) { S.emitter({ kind: 'wisp', band: 'mid', z: 2, x: x, y: -0.55, size: 0.05, life: 2.2, vel: [i ? 0.08 : -0.08, 0.38], wind: 0.05, spread: 0.18, strands: 2, color: '#9a958d', alpha: 0.55, minPx: 10, name: 'stoke-hole wisp', bbox: [x - 1, -0.7, x + 1, 0.6] }); });
  S.emitter({ kind: 'smoke', x: 113.4, y: 7.6, box: [3.5, 0.2], rate: 2.2, life: 7, size: 0.35, grow: 2.4, vel: [0.15, 0.7], wind: 0.4, color: '#5d5954', alpha: 0.3, name: 'stoke smoke over the court', on: function (t, S) { return S.state.fire > 0.8; }, bbox: [108, 7, 126, 16] });
  S.emitter({ kind: 'smoke', x: 113.4, y: 7.6, box: [3.0, 0.2], rate: 0.6, life: 6, size: 0.25, grow: 2.0, vel: [0.1, 0.6], wind: 0.4, color: '#8c8780', alpha: 0.25, name: 'court smoke', minPx: 4, bbox: [108, 7, 124, 14] });
  S.emitter({ kind: 'spark', x: 110.0, y: -0.5, rate: 6, life: 0.7, vel: [-0.8, 0.3], minPx: 16 }); S.emitter({ kind: 'spark', x: 116.0, y: -0.5, rate: 6, life: 0.7, vel: [0.8, 0.3], minPx: 16 });
  S.emitter({ kind: 'wisp', x: 109.35, y: 2.95, size: 0.04, life: 1.6, vel: [0.05, 0.3], strands: 1, color: '#e8e4dc', alpha: 0.6, minPx: 10, on: function (t, S) { return S.state.fire > 0.85; } });

  /* ---------------- people of the court ---------------- */
  S.floor('yard', 112.3, 114.0, 0, { label: 'the back gate', wander: false });
  function stoker(key, name, m, off) {
    var d = m ? -1 : 1, mo = m ? 115.6 : 110.4, y = B.PIT;
    S.story({ name: 'stoker ' + key, offset: off, actors: { s: { name: name, role: 'Stoker (fornacator)', costume: cos.stoker(m + 3) } }, script: function (a) {
      a.s.at(mo + d * 1.9, y, -d).note('Picking a split log from the stack').pose('reach', 1.2, { facing: d }).carry('plank', 'shoulder').walkTo(mo + d * 0.75, y, { speed: 0.9 })
        .note('Swinging it into the furnace mouth').pose('reach', 1.6, { facing: -d }).carry(null).wait(1, 'stand')
        .note('Raking the embers inward: the draught pulls the flame under the floor').pose('push', 5, { facing: -d })
        .note('It is 38 degrees by the furnace mouths').pose('drink', 3, { facing: d, prop: 'mug' })
        .note('Shovelling ash into a basket. Ash is sold to the fullers.').walkTo(mo + d * 1.5, y, { speed: 0.8 }).pose('shovel', 5.5, { facing: d }).walkTo(mo + d * 1.9, y);
    } });
  }
  stoker('A', 'Felix', 0, 0); stoker('B', 'Syrus', 1, 11);
  P(S, 109.9, 1.25, function (t, S) { var a = B.seq(S, 'cocks');
    if (a < 3) return { pose: 'inspect', prop: undefined, note: 'Checking the water against the bronze frog that marks the level.' };
    if (a < 4.5 || (a > 8 && a < 9) || (a > 26.5 && a < 27.5) || (a > 29.5 && a < 30.5) || (a > 33.5 && a < 34.5)) return { pose: 'turn', prop: 'spanner', note: 'Turning a stopcock a quarter turn with the iron key' };
    if (a < 9) return { pose: 'point', prop: undefined, note: 'The boiler is falling: the bronze frog is high and dry' };
    if (a > 11.5 && a < 13) return { pose: 'pointUp', prop: 'staff', note: 'Reaching the cold-tank cock with a hooked pole' };
    return { pose: 'inspect', prop: undefined, note: 'Watching the levels in the three vessels' }; }, cos.tunic(31, { garmentColor: '#c9a85a' }), -1, 'Foreman of the furnaces', null, { name: 'Hermeros', z: 20 });
  P(S, 112.6, 5.0, 'kneel+hammer', cos.worker(33), -1, "Plumber's mate", 'Tightening an iron clamp on the cold main where it enters the tank.', { z: 20 });
  P(S, 114.95, B.PIT, 'reach', cos.slave(34), -1, 'Water-carrier', 'Filling a bucket from the overflow: it never stops running.', { prop: 'bucket' });
  P(S, 114.15, 0.12, B.cyc([['write', 6, 'tablet'], ['point', 3]]), cos.hood(35), -1, 'Woodman', 'Tallying cart-loads on a wax tablet.', { z: 6, scale: 0.9 });
  P(S, 111.45, 0.12, B.cyc([['stand', 5], ['reach', 2]]), cos.hood(36, { hat: 'straw' }), 1, 'Carter', 'Holding the mule\'s head while the split oak and olive prunings come off the cart.', { z: 6, scale: 0.9 });   /* r3: clear of the mule */
  S.person({ critter: 'horse', at: [112.95, 0.12], facing: -1, role: 'Mule', note: 'Waiting in the lane with the wood cart.', z: 4, scale: 0.62, critterOpts: { moving: false, color: '#7d6a58' } });
  S.person({ critter: 'cat', at: [107.5, 3.26], facing: 1, name: 'Fuligo', role: 'Cat', note: 'Asleep on the warm lid of the tepid tank.', critterOpts: { moving: false }, minPx: 10 });
  /* S3 firewood to ash: two wood-carriers and the ash-boy use the stair */
  [0, 45].forEach(function (off, i) {
    S.story({ name: 'wood carrier ' + i, loop: 90, offset: off, actors: { w: { role: 'Wood-carrier', costume: cos.slave(41 + i), z: 3 } }, script: function (a) {
      a.w.at(113.4, 0, -1).hide(2).carry('plank', 'shoulder').note('Split logs from the lane to the stoke pit').walkTo([[112.3, 0], [110.62, -1.7], [112.2, -1.7]], { speed: 1.0 }).pose('crouch', 3, { note: 'Stacking it: about a tonne of wood is burnt every day' }).carry(null)
        .wait(4, 'stand').walkTo([[110.62, -1.7], [112.3, 0], [113.4, 0]], { speed: 1.2 }).hide(50);
    } });
  });
  S.story({ name: 'ash boy', loop: 90, offset: 20, actors: { b: { role: 'Ash-boy', costume: cos.boy(44, { garmentColor: '#8d8a84' }), z: 3 } }, script: function (a) {
    a.b.at(113.2, B.PIT, -1).note('Filling a basket with ash').pose('shovel', 6).carry('basket', 'hands').note('Up the stair and out by the back gate').walkTo([[110.62, -1.7], [112.3, 0], [113.4, 0]], { speed: 1.0 }).hide(30)
      .teleport(146.0, 0).note('Handing the ash to the fuller\'s boy in the back street').pose('reach', 3, { facing: 1 }).carry(null).wait(2, 'stand').hide(26).teleport(113.4, 0).walkTo([[112.3, 0], [110.62, -1.7], [113.2, -1.7]]);
  } });

  S.zone({ x: 113, y: 6.3, w: 10, title: 'Service court', minPx: 12, maxPx: 60 });
});
