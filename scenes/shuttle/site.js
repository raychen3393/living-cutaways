/* SHUTTLE part — the far field and the buried rooms: sound-suppression water tower, LOX and LH2 spheres, flare stack,
   slidewire landing zone with bunker and armoured carrier, pad gate and fence, crawler-transporter (licence), scrub and palms,
   the Pad Terminal Connection Room and the abandoned Apollo "rubber room" behind the trench wall, and the wildlife. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C, INK = XS.INK, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, lerp = XS.lerp;
  var GY = -12.8;
  function far(col, k) { return XS.col.mix(col, '#b8cfe2', k == null ? 0.22 : k); }      // tone for things well beyond the cut

  /* =========================== VEGETATION (static, beyond the cut) =========================== */
  [[-300, -64], [96, 200], [200, 330], [330, 430]].forEach(function (r, ri) {
    S.back({ z: -56, name: 'scrub ' + r[0], bbox: [r[0], GY - 0.2, r[1], 14] }, function (g) {
      var rr = XS.rand(500 + ri), i, x, n = Math.round((r[1] - r[0]) / 7);
      for (i = 0; i < n; i++) { x = rr.range(r[0], r[1]); var y = X.groundY(x), k = rr();
        if (k < 0.18) K.tree(g, x, y, rr.range(7, 11), { type: 'palm', seed: i + ri * 50 });
        else if (k < 0.3) K.tree(g, x, y, rr.range(10, 16), { type: 'conifer', seed: i + ri * 50 });
        else K.shrub(g, x, y, rr.range(2, 4.5)); }
      if (g.px > 3) K.grass(g, r[0], r[1], r[0] < 0 ? -12.8 : GY);
    });
  });
  // saw palmetto fans close up (blue-green), on the right-hand flats
  S.back({ z: -55, name: 'palmetto', bbox: [96, GY, 400, GY + 2], minPx: 6 }, function (g) {
    var rr = XS.rand(77), i, j; for (i = 0; i < 70; i++) { var x = rr.range(96, 398); if (!g.vis(x - 2, GY, x + 2, GY + 2)) { rr(); continue; }
      for (j = -3; j <= 3; j++) { var a = PI / 2 + j * 0.32; g.line(x, GY, x + 1.1 * cos(a), GY + 1.1 * sin(a), { stroke: C.palm, lw: 'obj' }); } }
  });

  /* =========================== SOUND-SUPPRESSION WATER TOWER (Z32; mirrored licence) =========================== */
  S.back({ z: -54, name: 'water tower', bbox: [118, GY, 142, 77] }, function (g) {
    var i, y, c = g.ctx;
    // four lattice legs, braced in panels
    var L = [[121.5, GY], [125, 60]], R = [[138.5, GY], [135, 60]];
    K.bar(g, L, 0.5, far('#b9bec3')); K.bar(g, R, 0.5, far('#b9bec3')); K.bar(g, [[127.5, GY], [128.4, 60]], 0.35, far('#9aa3ad', 0.4)); K.bar(g, [[132.5, GY], [131.6, 60]], 0.35, far('#9aa3ad', 0.4));
    c.beginPath(); for (i = 0; i < 9; i++) { var y0 = GY + i * 8.1, y1 = y0 + 8.1, xa = lerp(121.5, 125, (y0 - GY) / 72.8), xb = lerp(138.5, 135, (y0 - GY) / 72.8), xa1 = lerp(121.5, 125, (y1 - GY) / 72.8), xb1 = lerp(138.5, 135, (y1 - GY) / 72.8);
      c.moveTo(xa, y0); c.lineTo(xb1, y1); c.moveTo(xb, y0); c.lineTo(xa1, y1); c.moveTo(xa1, y1); c.lineTo(xb1, y1); }
    g.paint({ stroke: far('#8d949b'), lw: 'fine' });
    // riser pipe and ladder
    K.pipe(g, [[130, 60], [130, GY + 1.05]], 2.1, { color: far('#3f7f66', 0.15), flanges: true, every: 9 }); if (g.px > 5) K.ladder(g, 133.5, GY, 60, { w: 0.4, color: far('#8d949b') });
    // the tank: rust-red and white checks (aviation marking), 1,135 m3
    g.rrect(124, 60, 12, 15.6, 1.2, { fill: far('#f1efe8'), stroke: INK, lw: 'obj' });
    for (i = 0; i < 4; i++) for (var j = 0; j < 3; j++) if ((i + j) % 2 === 0) g.rect(124.3 + i * 2.85, 64 + j * 3.2, 2.85, 3.2, far('#c4533a', 0.15));
    g.shade(131.5, 60, 4.5, 15.6, 0.14); g.poly([123.6, 75.6, 130, 77.0, 136.4, 75.6], { fill: far('#d9d6c8'), stroke: INK, lw: 'fine' }); g.rect(123, 59.4, 14, 0.6, { fill: far('#8d949b'), stroke: INK, lw: 'fine' });
    if (g.px > 4) K.railing(g, 123, 60, 137, 60, { h: 1.0, color: far('#c4533a') });
    // valve house and the two 2.1 m mains to the pad
    g.rect(137, GY, 5, 4, { fill: far('#d6d1c4'), stroke: INK, lw: 'obj' }); g.rect(138.3, GY, 1.2, 2.2, { fill: far('#59606c'), stroke: INK, lw: 'fine' });
    K.pipe(g, [[130, GY + 1.05], [82, GY + 1.05]], 2.1, { color: far('#3f7f66', 0.1), flanges: true, every: 8 });
    for (i = 84; i < 128; i += 8) g.rect(i, GY, 0.6, 0.1, '#59606c');
    if (g.px > 3) g.text('290 FT', 130, 67.6, { size: 1.0, fill: far('#1c2233'), font: 'display', minPx: 6 });
  });

  /* =========================== LOX SPHERE + pump house (Z33) =========================== */
  function sphere(g, cx, cy, r, legs) {
    var i; for (i = 0; i < legs; i++) { var a = PI + (i + 0.5) / legs * PI, x = cx + r * 0.92 * cos(a); if (i % 2) continue; K.bar(g, [[x, cy - r * 0.25], [x + (x < cx ? -0.8 : 0.8), GY]], 0.55, far('#b9bec3')); }
    g.circle(cx, cy, r, { fill: far('#f4f3ee'), stroke: INK, lw: 'obj' }); g.shadePoly([cx + r * 0.2, cy + r * 0.97, cx + r, cy, cx + r * 0.2, cy - r * 0.97, cx + r * 0.65, cy], 0.1);
    g.ellipse(cx - r * 0.45, cy + r * 0.45, r * 0.25, r * 0.15, { fill: '#ffffff', alpha: 0.5 }, -0.6);
    g.line(cx - r, cy, cx + r, cy, { stroke: far('#cfccc0'), lw: 'fine' });
    if (g.px > 4) K.railing(g, cx - 2, cy + r, cx + 2, cy + r, { h: 1.0, color: far('#c4533a') });
    g.rect(cx - 0.25, cy + r, 0.5, 3.5, { fill: far('#b9bec3'), stroke: INK, lw: 'hair' });
  }
  S.back({ z: -54, name: 'LOX sphere', bbox: [186, GY, 224, 14] }, function (g) {
    sphere(g, 210, -0.5, 10.5, 8);
    g.rect(192, GY, 6, 4, { fill: far('#d6d1c4'), stroke: INK, lw: 'obj' }); g.rect(193, GY + 0.4, 1.2, 1.2, { fill: far('#3f7fc4') }); g.rect(195.8, GY + 0.4, 1.2, 1.2, { fill: far('#3f7fc4') });
    g.rect(192, GY + 4, 6, 0.3, { fill: far('#8d949b'), stroke: INK, lw: 'hair' });
    K.pipe(g, [[198, GY + 1.3], [140, GY + 1.3], [140, GY + 2.5], [82, GY + 2.5]], 0.35, { color: far('#e8e4d6', 0.05), flanges: true, every: 6 });
    g.text('LIQUID OXYGEN  3,400 m³', 210, 4.5, { size: 0.9, fill: far('#59606c'), minPx: 7, maxPx: 20 });
  });
  /* =========================== LH2 SPHERE, vaporiser, flare stack (Z34) =========================== */
  S.back({ z: -54, name: 'LH2 sphere + flare', bbox: [250, GY, 325, 20] }, function (g) {
    var i; sphere(g, 275, -0.5, 10.75, 8);
    // vaporiser: a rack of finned tubes that boils a little hydrogen to push the rest out (no pumps)
    g.rect(254, GY, 6, 3, { fill: far('#d7dbe0'), stroke: INK, lw: 'obj' }); if (g.px > 5) for (i = 0; i < 12; i++) g.line(254.25 + i * 0.5, GY + 0.2, 254.25 + i * 0.5, GY + 2.8, { stroke: far('#8d949b'), lw: 'fine' });
    K.pipe(g, [[260, GY + 1.6], [264.5, GY + 1.6], [264.5, -6]], 0.3, { color: far('#d7dbe0') });
    K.pipe(g, [[254, GY + 0.7], [210, GY + 0.7], [140, GY + 0.7]], 0.45, { color: far('#eef0fa', 0.05), flanges: true, every: 6 });
    // flare stack: a 30 m lattice pole burning the gas that boils off
    K.bar(g, [[320, GY], [320, 17]], 0.45, far('#8d949b')); X.lat(g, 319.2, GY, 319.2, 17, 1.6, 0, 9, { stroke: far('#9aa3ad'), lw: 'fine' });
    K.pipe(g, [[286, GY + 0.4], [319.5, GY + 0.4], [319.5, 17]], 0.25, { color: far('#eef0fa') });
    g.rect(318.9, 16.8, 2.2, 0.5, { fill: far('#59606c'), stroke: INK, lw: 'fine' });
    g.text('LIQUID HYDROGEN  3,200 m³', 275, 4.5, { size: 0.9, fill: far('#59606c'), minPx: 7, maxPx: 20 });
  });
  S.mid({ z: 3, name: 'flare flame', bbox: [317, 16.5, 323, 22], minPx: 1.5 }, function (g, t) {
    var p = X.ph(S), big = p.run && p.T != null && p.T > -12 && p.T < 60 ? 2.2 : 1;           // the flare roars as the tank vents during loading and launch
    K.fire(g, 319.4, 17.3, 1.2 * big, 1.8 * big + 0.3 * sin(t * 5), { seed: 3, intensity: 0.7 });
  });
  S.emitter({ kind: 'steam', x: 210, y: 13.5, rate: 2.5, life: 6, size: 0.8, grow: 0.8, vel: [-0.4, 1.0], wind: -1.6, alpha: 0.5, minPx: 2, name: 'LOX sphere vent' });
  S.emitter({ kind: 'steam', x: 320, y: 20, rate: 2, life: 4, size: 0.6, grow: 0.6, vel: [-0.3, 1.2], wind: -1.4, alpha: 0.18, color: '#e8e2d0', minPx: 3, name: 'flare shimmer' });

  /* =========================== SLIDEWIRE LANDING ZONE, BUNKER, M113 (Z35) =========================== */
  S.back({ z: -53, name: 'landing zone + bunker', bbox: [370, GY - 0.1, 412, -3] }, function (g) {
    var i;
    g.rect(392, GY - 0.05, 14, 0.12, { fill: C.sand });                                                     // sand-floored landing area
    for (i = 0; i < 3; i++) { var x = 402 - i * 1.5; K.bar(g, [[x - 1.2, GY], [x, -9.0], [x + 1.2, GY]], 0.15, '#8d949b'); }
    g.rect(393, GY, 0.12, 3.4, '#59606c'); g.rect(399.5, GY, 0.12, 3.4, '#59606c');                                       // catch net
    if (g.px > 6) { var c = g.ctx; c.beginPath(); for (i = 0; i <= 13; i++) { c.moveTo(393 + i * 0.5, GY); c.lineTo(393 + i * 0.5, GY + 3.2); } for (i = 0; i < 7; i++) { c.moveTo(393, GY + i * 0.5); c.lineTo(399.6, GY + i * 0.5); } g.paint({ stroke: '#6d7582', lw: 'hair' }); }
    else g.rect(393, GY, 6.6, 3.2, { fill: '#6d7582', alpha: 0.3 });
    K.chain(g, [402, -9.1], [404.5, GY + 0.1], { link: 0.12, sag: 0.5 });
    // earth-covered bunker with a steel door
    g.path(function (c) { c.moveTo(403.4, GY); c.quadraticCurveTo(404.0, GY + 5.4, 407.5, GY + 4.9); c.quadraticCurveTo(411.0, GY + 5.3, 411.6, GY); c.closePath(); }, { fill: '#93a66a', stroke: INK, lw: 'obj' });
    g.rect(404.6, GY, 5.8, 3.5, { fill: C.pad, stroke: INK, lw: 'obj' }); g.rect(406.4, GY, 1.3, 2.1, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.shade(404.6, GY + 3.1, 5.8, 0.4, 0.2);
    if (g.px > 8) { K.sign(g, 408.0, GY + 2.4, 2.2, 0.5, 'SHELTER', { color: '#2f7f4f', text: '#fff' }); K.grass(g, 404.4, 410.8, GY + 4.5); }
    // helipad marker and wind sock
    g.rect(372.5, GY, 6.5, 0.08, { fill: '#59606c' }); if (g.px > 8) g.text('H', 375.7, GY + 0.4, { size: 0.5, fill: '#f4f3ee', font: 'display' });
    K.flag(g, 380.2, GY, 1.0, 0.4, { colors: ['#f07a20', '#f4f3ee'], pole: 5, wind: -1 });
  });
  // M113 armoured personnel carrier, nose out, ramp down; idling exhaust
  S.back({ z: -52, name: 'armoured carrier', bbox: [382, GY, 390, GY + 3] }, function (g) {
    var x0 = 384.6, y = GY + 0.35;
    g.poly([x0, y + 0.25, x0 + 0.6, y + 1.9, x0 + 4.2, y + 1.9, x0 + 4.9, y + 1.0, x0 + 4.9, y + 0.25], { fill: '#5f6b45', stroke: INK, lw: 'obj' }); g.shade(x0, y + 0.25, 4.9, 0.5, 0.2);
    g.poly([x0, y + 0.25, x0 - 1.5, GY, x0 - 1.4, GY - 0.02, x0, y + 0.1], { fill: '#4f5a38', stroke: INK, lw: 'fine' });
    g.rrect(x0 + 0.15, y - 0.35, 4.6, 0.75, 0.35, { fill: '#2b2d33', stroke: INK, lw: 'fine' }); for (var i = 0; i < 5; i++) g.circle(x0 + 0.65 + i * 0.9, y + 0.02, 0.28, { fill: '#59606c', stroke: INK, lw: 'hair' });
    g.rect(x0 + 2.2, y + 1.9, 0.9, 0.3, { fill: '#4f5a38', stroke: INK, lw: 'hair' }); g.rect(x0 + 0.6, y + 1.9, 0.15, 0.5, '#2b2d33');
  });
  S.emitter({ kind: 'exhaust', x: 389.2, y: GY + 2.3, rate: 3, life: 2, size: 0.25, grow: 0.5, vel: [0.3, 0.8], wind: -0.8, alpha: 0.35, minPx: 6, name: 'carrier idle' });

  /* =========================== PAD GATE, FENCE, CAMERA STANDS, CRAWLER-TRANSPORTER =========================== */
  S.back({ z: -51, name: 'pad gate + fence', bbox: [-340, GY, -296, GY + 4] }, function (g) {
    g.rect(-317.2, GY, 2.6, 2.6, { fill: '#e9e6dc', stroke: INK, lw: 'obj' }); g.rect(-316.8, GY + 1.3, 1.8, 0.9, { fill: '#8fb2cc', stroke: INK, lw: 'hair' }); g.rect(-317.5, GY + 2.6, 3.2, 0.25, { fill: '#9aa3ad', stroke: INK, lw: 'fine' });
    // swing gate (open in P1; the last van out shuts it), 2.4 m fence with barbed top
    g.rect(-314.0, GY, 0.25, 1.6, { fill: '#59606c', stroke: INK, lw: 'hair' });          // hinge post (the gate itself is live, below)
    K.railing(g, -340, GY, -320, GY, { h: 2.4, style: 'mesh', color: '#8d949b', posts: 3 });
    if (g.px > 6) { var x; for (x = -340; x < -320; x += 3) g.line(x, GY + 2.4, x + 0.25, GY + 2.75, { stroke: '#59606c', lw: 'hair' }); }
    K.sign(g, -312.5, GY + 1.6, 2.4, 0.7, 'PAD A', { color: '#2b4fa0', text: '#fff' });
    // camera stand / tracker pad near the gate
    g.rect(-303.2, X.groundY(-303), 0.1, 3, '#59606c'); g.rect(-303.6, X.groundY(-303) + 3, 0.9, 0.6, { fill: '#3a3f4f', stroke: INK, lw: 'hair' });
  });
  /* the swing gate: shut behind the last van (A1 a 10.5-13), opened again for the safing convoy (a 104-106) */
  X.gateShut = function (S) { if (!S.actionRunning('launch')) return 0; var a = S.actionTime('launch'); return a < 10.5 ? 0 : a < 13 ? XS.smooth((a - 10.5) / 2.5) : a < 104 ? 1 : a < 106 ? 1 - XS.smooth((a - 104) / 2) : 0; };
  S.mid({ z: 4, name: 'pad gate leaf', bbox: [-314, GY, -305, GY + 1.6], minPx: 1.5 }, function (g) {
    var k = X.gateShut(S), w = 0.35 + 7.6 * Math.sin(k * PI / 2), x1 = -313.8 + w;
    K.railing(g, -313.8, GY, x1, lerp(GY, X.groundY(x1), 1), { h: 1.2, style: 'mesh', color: '#8d949b', posts: Math.max(0.3, w / 3) });
  });
  S.back({ z: -50, name: 'north fence + cameras', bbox: [95, GY, 104, GY + 4] }, function (g) {
    K.railing(g, 95.5, GY, 104, GY, { h: 2.4, style: 'mesh', color: '#8d949b', posts: 3 });
    [97, 99.5, 102].forEach(function (x, i) { g.line(x - 0.35, GY, x, GY + 1.1, g.ink('fine')); g.line(x + 0.35, GY, x, GY + 1.1, g.ink('fine')); g.rect(x - 0.18, GY + 1.1, 0.36, 0.24, { fill: '#2b2d33' }); g.rect(x + 0.18, GY + 1.16, 0.25, 0.12, { fill: '#2b2d33' }); if (i === 1) g.rect(x - 0.3, GY + 0.4, 0.3, 0.25, { fill: '#cfe6f2', alpha: 0.7, stroke: INK, lw: 'hair' }); });
    g.rect(100.0, GY, 0.12, 1.6, '#6b5d4a');                                                                                     // anhinga post
  });
  S.back({ z: -59, name: 'crawler-transporter', bbox: [-340, GY, -298, GY + 7] }, function (g) {
    var x0 = -339, x1 = -300, y = GY, i;
    for (i = 0; i < 2; i++) { var tx = i ? x1 - 10 : x0 + 1; g.rrect(tx, y, 9, 1.6, 0.6, { fill: far('#3a3f4f', 0.35), stroke: INK, lw: 'obj' }); if (g.px > 5) for (var k = 0; k < 14; k++) g.line(tx + 0.4 + k * 0.6, y + 0.1, tx + 0.4 + k * 0.6, y + 1.5, { stroke: far('#59606c', 0.35), lw: 'hair' }); g.rect(tx + 2, y + 1.6, 5, 1.4, { fill: far('#8d949b', 0.35), stroke: INK, lw: 'fine' }); }
    g.rect(x0, y + 3, x1 - x0, 3.1, { fill: far('#b9bec3', 0.35), stroke: INK, lw: 'obj' }); g.shade(x0, y + 3, x1 - x0, 0.8, 0.2); g.light(x0, y + 5.6, x1 - x0, 0.3, 0.3);
    g.rect(x1 - 3.2, y + 6.1, 2.6, 1.0, { fill: far('#e9e6dc', 0.35), stroke: INK, lw: 'fine' }); g.rect(x1 - 3.0, y + 6.4, 2.2, 0.5, { fill: far('#5c7d9c', 0.35) });
    if (g.px > 4) { for (i = 0; i < 6; i++) g.rect(x0 + 3 + i * 5.6, y + 3.6, 3.4, 1.6, { fill: far('#9aa3ad', 0.35), stroke: INK, lw: 'hair' }); }
  });
  // closeout and ice-team vans parked under the platform (only while they are at the pad)
  S.back({ z: -48, name: 'parked vans', bbox: [-25, -0.1, -7, 3.5] }, function (g) { if (S.state.hatch) return; X.drawVan(g, -20.2, 0, 0, '#f4f3ee'); X.drawVan(g, -11.6, 0, 0, '#f4f3ee'); });

  /* =========================== PTCR (Z25) AND THE APOLLO RUBBER ROOM (Z26) behind the trench far wall =========================== */
  S.back({ z: -49.5, name: 'PTCR', bbox: [17.5, -11.2, 48.5, -1.8] }, function (g) {
    var i, j, fy, x;
    K.wall(g, 17.5, -11.2, 31, 9.4, 'concrete');
    [-10.6, -6.6].forEach(function (y0, k) {
      K.room(g, 18, y0, 30, 3.6, { wall: '#c9dccb', floor: '#9aa3ad', ceil: 0.25 });
      var PAL = ['#a9bccb', '#b9c4b0', '#c9c2a8', '#9fb0c4', '#d0d4d8', '#a9bccb'];
      for (j = 1; j >= 0; j--) for (i = 0; i < 18; i++) { x = 21.4 + i * 1.18 + j * 0.3; var hh = XS.hash(i + k * 31, 5), hc = 1.7 + 0.6 * XS.hash(i + k * 31, 7), wc = hh > 0.75 ? 0.9 : 0.6;
        if ((i === 6 || i === 13) && j === 0) { g.rect(x - 0.2, y0 + 0.95, 1.3, 0.08, { fill: '#8d949b', stroke: INK, lw: 'hair' }); g.rect(x - 0.15, y0 + 0.15, 0.06, 0.8, '#59606c'); g.rect(x + 0.98, y0 + 0.15, 0.06, 0.8, '#59606c');   // workbench with a scope and a laptop
          if (g.px > 12) { g.rect(x + 0.05, y0 + 1.03, 0.45, 0.3, { fill: '#3a3f4f', stroke: INK, lw: 'hair' }); g.rect(x + 0.1, y0 + 1.1, 0.3, 0.17, { fill: '#5fc0a0' }); g.poly([x + 0.6, y0 + 1.03, x + 0.95, y0 + 1.03, x + 0.9, y0 + 1.27, x + 0.65, y0 + 1.27], { fill: '#59606c', stroke: INK, lw: 'hair' }); } continue; }
        if (j === 0) g.rect(x, y0 + 0.15, wc, hc, { fill: PAL[Math.floor(hh * 6)], stroke: INK, lw: 'fine' }); else g.rect(x, y0 + 0.15, 0.6, 2.1, { fill: '#c4d2dd', stroke: INK, lw: 'hair', alpha: 0.65 });
        if (g.px > 12 && j === 0) { var kind = Math.floor(XS.hash(i + k * 31, 9) * 4);
          if (kind === 0) { g.rect(x + 0.1, y0 + hc - 0.6, wc - 0.2, 0.5, { fill: '#3a3f4f' }); g.dots([x + 0.15, y0 + hc - 0.2, x + 0.3, y0 + hc - 0.2, x + 0.45, y0 + hc - 0.2], 0.03, { fill: (i + k) % 3 ? '#7fd060' : '#ffb030' }); }
          else if (kind === 1) { for (var r = 0; r < 4; r++) g.rect(x + 0.08, y0 + 0.4 + r * 0.35, wc - 0.16, 0.22, { fill: '#59606c', stroke: INK, lw: 'hair' }); }          // patch panels
          else if (kind === 2) { g.rect(x + 0.08, y0 + 0.3, wc - 0.16, hc - 0.5, { fill: '#2f3644' }); g.line(x + wc - 0.12, y0 + 0.9, x + wc - 0.12, y0 + 1.2, { stroke: '#d7dbe0', lw: 'fine' }); }   // glass door, dark inside
          else { g.circle(x + wc / 2, y0 + hc - 0.4, 0.16, { fill: '#f4f3ee', stroke: INK, lw: 'hair' }); g.line(x + wc / 2, y0 + hc - 0.4, x + wc / 2 + 0.1, y0 + hc - 0.33, { stroke: C.red, lw: 'hair' }); }   // pressure gauge
          if (XS.hash(i + k * 31, 11) > 0.7) g.rect(x + 0.05, y0 + 0.5, 0.3, 0.2, { fill: '#f4f3ee', stroke: INK, lw: 'hair' }); } }   // a taped-on test tag
      g.rect(18, y0 + 3.1, 30, 0.15, { fill: '#59606c' });                                  // cable trays
      for (x = 21; x < 47; x += 4.2) K.lamp(g, x, y0 + 3.35, { type: 'strip', w: 1.2 });
      g.rect(44.6, y0 + 0.15, 3.1, 2.6, { fill: '#b9bec3', stroke: INK, lw: 'fine' }); if (g.px > 10) K.fan(g, 46.1, y0 + 1.5, 0.8, 0, { blades: 5, guard: true });     // air-handling unit
      K.door(g, 18.3, y0 + 0.1, 1.1, 2.1, { type: 'watertight', color: '#8d949b' });                                                                    // blast door
    });
    g.rect(17.6, -3.2, 2.0, 1.0, { fill: '#59606c', stroke: INK, lw: 'fine' });             // cable tunnel toward the MLP
  });
  S.back({ z: -49.5, name: 'rubber room', bbox: [-44.5, -11.8, -21.5, -3.6] }, function (g) {
    var i;
    K.wall(g, -44.5, -11.8, 23, 8.2, 'concrete');
    // left: rubber-lined landing room, the bottom of the escape chute
    g.rect(-44, -11.2, 7.5, 6.8, '#3f3a36'); g.rect(-44, -11.2, 7.5, 0.6, '#2c2826'); if (g.px > 10) for (i = 0; i < 8; i++) g.line(-44 + i, -11.2, -44 + i, -4.4, { stroke: '#2c2826', lw: 'fine' });
    g.poly([-44, -4.4, -42.4, -4.4, -39.5, -9.4, -41.1, -9.4], { fill: '#59606c', stroke: INK, lw: 'fine' });        // the chute mouth
    // right: domed blast room on coil springs, ring of contoured chairs
    g.rect(-36, -11.2, 14, 6.8, '#4a4238'); g.rect(-35.4, -10.0, 12.8, 0.35, { fill: '#6b5d4a', stroke: INK, lw: 'fine' });
    for (i = 0; i < 7; i++) { var sx = -34.8 + i * 1.95; g.path(function (c) { var y; c.moveTo(sx - 0.2, -11.2); for (y = -11.2; y < -10.0; y += 0.15) c.lineTo(sx + (Math.round((y + 11.2) / 0.15) % 2 ? 0.2 : -0.2), y); c.lineTo(sx, -10.0); }, { stroke: '#8d7a56', lw: 'fine' }); }
    g.path(function (c) { c.moveTo(-35.4, -9.65); c.lineTo(-35.4, -6.4); c.quadraticCurveTo(-29, -3.9, -22.6, -6.4); c.lineTo(-22.6, -9.65); c.closePath(); }, { fill: '#5a5148', stroke: INK, lw: 'obj' });
    for (i = 0; i < 9; i++) { var cx = -34.4 + i * 1.3; g.poly([cx, -9.65, cx + 0.5, -9.65, cx + 0.55, -9.2, cx + 0.1, -8.5, cx - 0.1, -8.5], { fill: '#6b5d4a', stroke: INK, lw: 'hair' }); }
    g.rect(-24.1, -9.65, 0.6, 1.4, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.rect(-23.4, -9.65, 0.15, 2.4, { fill: '#8d949b', stroke: INK, lw: 'fine' });     // provisions cabinet, steel door
    // one shaft of light from a grating, a forgotten hard hat
    g.lightPoly([-30.4, -4.4, -29.6, -4.4, -28.2, -9.65, -29.4, -9.65], 0.16); g.ellipse(-28.7, -9.55, 0.2, 0.12, { fill: '#ecc53a', stroke: INK, lw: 'hair' });
    if (g.px > 14) {
      for (i = 0; i < 9; i++) { var hx = -34.4 + i * 1.3; g.line(hx + 0.05, -8.6, hx + 0.45, -9.3, { stroke: '#2c2826', lw: 'fine' }); g.line(hx + 0.45, -8.6, hx + 0.05, -9.3, { stroke: '#2c2826', lw: 'fine' }); g.rect(hx + 0.18, -9.0, 0.14, 0.1, { fill: '#b9bec3' }); }   // crossed harness straps, buckle
      for (i = 0; i < 6; i++) { var bx = -43.5 + i * 1.15; g.ellipse(bx, -10.5, 0.45, 0.12, { fill: '#2c2826' }); }                                                                                  // rubber floor pads
      g.rect(-31.6, -6.7, 4.2, 0.55, { fill: '#e8dfc4', stroke: INK, lw: 'hair' }); g.text('BLAST ROOM · 20 PERSONS · 1966', -29.5, -6.42, { size: 0.2, fill: '#6b3020', align: 'center', baseline: 'middle', fit: 4, minPx: 5 });
      g.rect(-24.9, -8.0, 0.35, 0.5, { fill: '#2a2e36', stroke: INK, lw: 'hair' }); g.line(-24.72, -8.0, -24.72, -8.6, { stroke: '#2a2e36', lw: 'hair' });                                              // wall phone, dead
      g.path(function (c) { var ox = -36.5, oy = -4.5, k; for (k = 0; k <= 4; k++) { var b = Math.PI / 2 + k * Math.PI / 8; c.moveTo(ox, oy); c.lineTo(ox + 1.1 * Math.cos(b), oy - 1.1 * Math.sin(b) + 0.0 * k); } for (k = 1; k < 4; k++) { var rr = 0.3 * k; c.moveTo(ox, oy - rr); c.quadraticCurveTo(ox - rr * 0.55, oy - rr * 0.55, ox - rr, oy); } }, { stroke: '#d8d2c4', lw: 'hair' });   // cobweb in the corner
      g.circle(-29, -4.6, 0.12, { fill: '#c9b98a', stroke: INK, lw: 'hair' });                                                                                                                       // bare bulb
    }
    g.rect(-44.5, -4.4, 23, 0.1, { fill: '#2c2826' }); g.rect(-44, -11.2, 22, 6.8, { fill: '#5a4a30', alpha: 0.18 });                                             // dim sepia
  });

  /* =========================== WILDLIFE (S7) =========================== */
  // alligator: lies in the left ditch with its eyes above water; every 2 min hauls out to bask
  X.gator = function (g, x, y, len, f, open) {
    g.push().translate(x, y).scale(f, 1);
    g.poly([-len * 0.5, 0.05, -len * 0.15, 0.22, len * 0.25, 0.25, len * 0.42, 0.16, len * 0.5, 0.1, len * 0.42, 0.0, -len * 0.1, -0.05], { fill: '#3f4a32', stroke: INK, lw: 'fine' });
    g.line(-len * 0.5, 0.05, -len * 0.95, 0.07, { stroke: '#3f4a32', lw: 3 }); g.circle(len * 0.3, 0.26, 0.04, '#d8c040');
    if (g.px > 20) { var i; for (i = 0; i < 8; i++) g.line(-len * 0.4 + i * len * 0.08, 0.2, -len * 0.38 + i * len * 0.08, 0.26, { stroke: '#2b3322', lw: 'hair' }); }
    g.pop();
  };
  S.mid({ z: 5, name: 'alligator', bbox: [-336, -15, -320, -12], minPx: 5 }, function (g, t) {
    var u = XS.loop(t, 120), out = u > 0.35 && u < 0.8, k = u < 0.35 ? 0 : u < 0.42 ? (u - 0.35) / 0.07 : u < 0.8 ? 1 : u < 0.87 ? 1 - (u - 0.8) / 0.07 : 0;
    var x = lerp(-331, -326.6, k), y = lerp(-14.62, -13.0, k);
    X.gator(g, x, y, 2.5, 1, out);
  });
  S.mid({ z: 5, name: 'small alligator + heron + egrets', bbox: [100, -15, 430, -11], minPx: 5 }, function (g, t) {
    X.gator(g, 108 + 0.4 * sin(t * 0.05), -14.62, 1.2, -1);
    // great blue heron, standing in the shallows; great egrets and roseate spoonbills wading at the right-hand ditch
    function wader(x, h, col, beak, ph) { var bob = XS.loop(t + ph, 9) < 0.15 ? 0.15 : 0; g.line(x, -14.6, x, -14.6 + h * 0.5, { stroke: '#3a3f4f', lw: 'fine' }); g.ellipse(x, -14.6 + h * 0.6, h * 0.2, h * 0.1, { fill: col, stroke: INK, lw: 'hair' }); g.line(x + h * 0.15, -14.6 + h * 0.62, x + h * 0.2, -14.6 + h * (0.95 - bob), { stroke: col, lw: 2 }); g.line(x + h * 0.2, -14.6 + h * (0.95 - bob), x + h * 0.38, -14.6 + h * (0.9 - bob), { stroke: beak, lw: 1.2 }); }
    wader(112, 1.1, '#7f93a8', '#c9a03a', 0); wader(415.5, 0.95, '#f6f6f2', '#d8b030', 2); wader(418.2, 0.95, '#f6f6f2', '#d8b030', 5);
    wader(421, 0.75, '#e89aa8', '#8a7a62', 1); wader(423.3, 0.75, '#e89aa8', '#8a7a62', 4); wader(426, 0.75, '#e89aa8', '#8a7a62', 7);
    // a mullet jumps in the ditch every 20 s
    var m = XS.loop(t, 20); if (m < 0.06) { var q = m / 0.06; g.ellipse(106 + q * 1.2, -14.4 + sin(q * PI) * 0.6, 0.16, 0.05, { fill: '#9aa3ad', stroke: INK, lw: 'hair' }, sin(q * PI * 2) * -0.6); }
    // anhinga drying its wings on a post
    g.line(100.06, -11.2, 100.06, -10.7, { stroke: '#2b2d33', lw: 2 }); var w = 0.3 + 0.03 * sin(t * 2); g.poly([100.06, -10.8, 100.06 - w * 1.4, -10.6, 100.06 - w, -10.95], { fill: '#2b2d33' }); g.poly([100.06, -10.8, 100.06 + w * 1.4, -10.6, 100.06 + w, -10.95], { fill: '#2b2d33' });
  });
  // armadillo, gopher tortoise, two feral pigs, a bobcat crossing every 5 min
  X.lump = function (g, x, y, l, h, col, f, legsPh) {
    g.push().translate(x, y).scale(f, 1); var s = legsPh == null ? 0 : 0.05 * sin(legsPh);
    g.line(-l * 0.3, 0, -l * 0.3 + s, h * 0.35, { stroke: INK, lw: 'fine' }); g.line(l * 0.3, 0, l * 0.3 - s, h * 0.35, { stroke: INK, lw: 'fine' });
    g.ellipse(0, h * 0.6, l * 0.5, h * 0.4, { fill: col, stroke: INK, lw: 'fine' }); g.circle(l * 0.52, h * 0.55, h * 0.22, { fill: col, stroke: INK, lw: 'hair' });
    g.pop();
  };
  S.mid({ z: 6, name: 'ground animals', bbox: [-305, -13, 390, -10], minPx: 6 }, function (g, t) {
    var u = XS.pingpong(t, 100), ax = lerp(-300, -250, u), f = XS.loop(t, 100) < 0.5 ? 1 : -1;
    X.lump(g, ax, X.groundY(ax), 0.75, 0.32, '#8a7a62', f, t * 9);                                   // armadillo
    X.lump(g, 105, GY, 0.32, 0.16, '#6b5d4a', -1); g.ellipse(105.6, GY + 0.02, 0.3, 0.06, '#3a2a22');  // gopher tortoise at its burrow
    X.lump(g, 150 + 0.6 * sin(t * 0.3), GY, 1.2, 0.75, '#3a3530', 1, t * 2); X.lump(g, 152.2 + 0.5 * sin(t * 0.25 + 1), GY, 1.0, 0.65, '#4a4238', -1, t * 2.3);   // feral hogs rooting
    var b = XS.loop(t, 300); if (b < 0.05) { var bx = lerp(340, 382, b / 0.05); X.lump(g, bx, GY, 0.85, 0.55, '#a08060', 1, t * 14); }                                  // bobcat
  });
  // turkey vultures in a thermal over the pad; brown pelicans gliding in line; osprey with a fish; bald eagle very high
  S.mid({ z: 31, name: 'soaring birds', bbox: [-200, 25, 430, 130], minPx: 1.5 }, function (g, t) {
    var p = X.ph(S), scare = p.T != null && p.T > -6.6 ? clamp((p.T + 6.6) * 0.15, 0, 3) : 0, i;
    for (i = 0; i < 5; i++) { var a = t * 0.12 + i * 1.26, r = 22 + 9 * (i % 3); K.bird(g, r * cos(a) + scare * (i - 2) * 30, 116 + 5 * sin(a * 2 + i) + scare * 10, 1.8, { facing: -sin(a) > 0 ? 1 : -1, phase: t * 1.5 + i }); }
    var px = 150 + XS.loop(t, 26) * 280; for (i = 0; i < 5; i++) K.bird(g, px - i * 4.5, 30 + i * 0.6 + scare * 8, 2.0, { facing: 1, phase: t * 0.8 + i * 0.4 });
    var ox = -180 - XS.loop(t, 40) * 140; K.bird(g, ox, 40 - XS.loop(t, 40) * 30, 1.6, { facing: -1, phase: t * 3 }); g.ellipse(ox + 0.3, 39.6 - XS.loop(t, 40) * 30, 0.25, 0.07, '#9aa3ad');
    g.circle(60 + 40 * sin(t * 0.03), 128, 0.4, '#3a3f4f');
  });
  // black vultures perched on the lightning wire
  var cat = K.catenary([30, 105.8], [365, -12.8], 7, 40);
  function wireY(x) { for (var i = 1; i < cat.length; i++) if (cat[i][0] >= x) { var a = cat[i - 1], b = cat[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 0; }
  S.mid({ z: 4, name: 'vultures on the wire', bbox: [116, 70, 126, 80], minPx: 4 }, function (g, t) {
    [118.6, 120.0, 121.7].forEach(function (x, i) { var y = wireY(x); g.ellipse(x, y + 0.32, 0.17, 0.3, { fill: '#2b2d33', stroke: INK, lw: 'hair' }, -0.15); g.circle(x + 0.08, y + 0.68, 0.08, '#59606c'); g.line(x, y, x, y + 0.08, { stroke: '#59606c', lw: 'hair' }); });
  });
  X.wireY = wireY;
  S.flock({ kind: 'bird', n: 4, area: [96, -14, 135, -11], speed: 2, size: 0.12, color: '#3f7fc4', seed: 8, minPx: 10 });      // dragonflies over the ditch
});
