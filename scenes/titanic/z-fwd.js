/* TITANIC part — forward of bulkhead D (Z1–Z7): fore peak, chain locker, crew quarters, holds 1–3, the motor car,
   firemen's spiral stair and tunnel, mail room, Sea Post Office, squash court, third class forward, forecastle and well deck. */
XS.part('titanic', function (S) {
  /* a hung coil of manila rope (filled, with turns), replaces bare outline rings */
  function coil(g, x, y, r) { g.circle(x, y, r, { fill: '#c9b27a', stroke: '#6a5430', lw: 'fine' }); if (g.px > 14) { g.circle(x, y, r * 0.72, { stroke: '#8a7040', lw: 'hair' }); g.circle(x, y, r * 0.5, { stroke: '#8a7040', lw: 'hair' }); }
    g.circle(x, y, r * 0.3, { fill: '#5a4630', stroke: '#6a5430', lw: 'hair' }); g.rect(x - 0.03, y + r - 0.02, 0.06, 0.12, { fill: '#5a5a60' }); }
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, Cs = XS.costume, sin = Math.sin;

  /* ---- people helpers shared by every part ---- */
  T.P = function (deck, x, costume, pose, o) { o = o || {}; o.costume = costume; o.pose = pose; o.at = [x, Y(deck, x) + (o.dy || 0)]; if (o.facing == null) o.facing = XS.hash(x, 7) > 0.5 ? 1 : -1; return S.person(o); };
  T.W = function (deck, xs, costume, o) { o = o || {}; o.costume = costume; o.route = xs.map(function (x) { return [x, Y(deck, x)]; }); if (!o.mode) o.mode = 'pingpong'; if (!o.speed) o.speed = 1.0; return S.walker(o); };
  var navy = '#1f2a44', HAIRS = ['#3a2a20', '#1a1410', '#6a4a30', '#a07a4a', '#8a3a20', '#5a5048', '#c8a060'];
  T.CO = {
    seaman: function (s, o) { return Object.assign({ top: navy, bottom: navy, hat: 'cap', hatColor: navy, shoes: '#15171c', skin: ['#e0b090', '#d8a480', '#c99a78', '#eac0a0'][s % 4], hair: HAIRS[(s * 5 + 1) % 7], moustache: s % 5 === 1, beard: s % 7 === 3, hairStyle: s % 6 === 4 ? 'curly' : 'short', bulk: 0.95 + (s % 4) * 0.08 }, o || {}); },
    greaser: function (s, o) { return Object.assign({ top: '#3f5f8a', bottom: '#3a5578', hat: 'flatcap', hatColor: '#3a3a40', shoes: '#15171c', skin: ['#d8a480', '#e0b090', '#c99a78', '#eac0a0'][s % 4], hair: HAIRS[(s * 3 + 2) % 7], moustache: s % 4 === 1, hairStyle: s % 5 === 2 ? 'bald' : 'short', bulk: 0.95 + (s % 3) * 0.1 }, o || {}); },
    bellboy: function (s) { return { top: navy, bottom: navy, hat: 'fez', hatColor: navy, buttons: true, shoes: '#15171c', build: 0.86, skin: '#e0b090', hair: '#5a3a20' }; },
    clerk: function (s) { return { top: '#e9e4d6', bottom: '#3a3a44', garment: 'none', hat: 'none', shoes: '#15171c', skin: '#e0b090', hair: s % 2 ? '#5a3a20' : '#2a2018', moustache: s % 2 === 0 }; },
    evGent: function (s) { return Cs.edwGent(s, { top: '#15171c', bottom: '#15171c', hat: 'none', collar: '#fff', garment: 'none' }); },
    evLady: function (s) { return Cs.edwLady(s, { hat: 'none', garmentColor: ['#7a2f4a', '#2f5a7a', '#3f6a4a', '#8a6a2a', '#5a3a7a', '#a23a3a'][s % 6], hairStyle: 'bun' }); },
    kid: function (s) { return Cs.victBoy(s, { top: ['#e9e4d6', '#2f4c7a', '#8a3a3a'][s % 3] }); },
    bather: function (s) { var r = XS.rand(s * 7 + 3), sk = r.pick(['#e8c0a0', '#f0cfb4', '#d9a884', '#e2b896', '#c99a78', '#f3d6c0']);
      return Cs.bather(s, { skin: sk, top: sk, bottom: sk, hair: r.pick(['#2a2420', '#6a4a30', '#b0a090', '#d8d0c0', '#8a3a20', '#4a3a2a']), hairStyle: r.pick(['short', 'short', 'bald', 'curly', 'short']),
        moustache: r.chance(0.5), beard: r.chance(0.15), bulk: r.range(0.95, 1.25), garmentColor: r.pick(['#f4f1e8', '#efe6d0', '#e8eef0', '#f0e0d0', '#dfe8e0']) }); }
  };
  var P = T.P, W = T.W, CO = T.CO;

  var LBL = ['TEA', 'WALNUTS', 'LINEN', 'CHAMPAGNE', 'RUBBER', 'SARDINES', 'FEATHERS', 'CHEESE', 'TABLEWARE', 'OSTRICH PLUMES', 'WINE', 'BOOKS'];
  function cargo(g, x0, x1, y, h, seed) {           /* a packed stow: dunnage, crates of many sizes (stencilled), casks, bales, sacks, with a second tier */
    var r = XS.rand(seed), x = x0 + 0.1, w, hh, k;
    g.rect(x0, y, x1 - x0, 0.08, { fill: '#9a7a52', stroke: INK, lw: 'hair' });                               /* dunnage boards */
    while (x < x1 - 0.5) { k = r.int(0, 7); w = r.range(0.6, 1.6); hh = r.range(0.5, Math.min(1.4, h - 0.3)); var yb = y + 0.08;
      if (w > x1 - x - 0.05) w = x1 - x - 0.05; if (w < 0.4) break;
      if (k < 3) { K.crate(g, x, yb, w, hh, { label: w > 0.95 && g.px > 14 ? LBL[r.int(0, LBL.length - 1)] : undefined });
        var top = yb + hh; while (top < y + h - 0.6 && r.chance(0.75)) { var w2 = w * r.range(0.6, 0.95), h2 = r.range(0.35, Math.min(0.9, y + h - 0.2 - top)); K.crate(g, x + (w - w2) * r(), top, w2, h2, { brace: false }); top += h2; } }
      else if (k === 3) { K.barrel(g, x + 0.4, yb, 0.9, {}); if (h > 2 && r.chance(0.6)) K.barrel(g, x + 0.4, yb + 0.9, 0.85, {}); w = 0.82; }
      else if (k === 4) { K.sack(g, x, yb, 0.75, { n: r.int(3, 7), per: 2 }); w = 1.6; }
      else if (k === 5) { var nb = r.int(1, 3); for (var b = 0; b < nb; b++) { g.rrect(x, yb + b * 0.62, w, 0.6, 0.1, { fill: ['#c9b48a', '#b9a27a', '#d8c8a8'][b % 3], stroke: INK, lw: 'fine' }); if (g.px > 10) { g.line(x + w * 0.3, yb + b * 0.62, x + w * 0.3, yb + b * 0.62 + 0.6, { stroke: '#5a4a3a', lw: 'hair' }); g.line(x + w * 0.7, yb + b * 0.62, x + w * 0.7, yb + b * 0.62 + 0.6, { stroke: '#5a4a3a', lw: 'hair' }); } } }   /* bales of cotton and wool */
      else { g.rrect(x, yb, w, hh * 0.8, 0.15, { fill: k === 6 ? '#8a7a5a' : '#6a5a4a', stroke: INK, lw: 'fine' }); g.line(x + w * 0.33, yb, x + w * 0.33, yb + hh * 0.8, { stroke: INK, lw: 'hair' }); g.line(x + w * 0.66, yb, x + w * 0.66, yb + hh * 0.8, { stroke: INK, lw: 'hair' }); }
      x += w + r.range(0.03, 0.18); }
  }
  function frames(g, x0, x1, y0, y1, sp) { if (g.px < 9) return; var c = g.ctx, x; c.beginPath(); for (x = x0 + sp; x < x1; x += sp) { c.moveTo(x, y0); c.lineTo(x, y1); } g.paint({ stroke: 'rgba(40,20,20,0.3)', lw: 'hair' }); }

  /* ================= Z1 fore peak, chain locker, stores ================= */
  S.back({ z: -60, name: 'fore peak', bbox: [6, -10.5, 14.1, 0.2] }, function (g) {
    g.rect(6.07, -10.2, 7.88, 10.3, { fill: C.redlead }); g.rect(6.07, -10.2, 7.88, 6.15, { fill: '#5f8a6a' }); g.line(6.07, -4.05, 13.95, -4.05, { stroke: '#cfe6d6', lw: 'fine' });
    if (g.px > 5) { for (var st = -8.4; st < -0.5; st += 2.6) g.rect(6.07, st, 7.88, 0.12, { fill: 'rgba(40,20,20,0.35)' }); g.rect(12.9, -10.1, 0.12, 10.15, { fill: '#8a8f98', stroke: INK, lw: 'hair' }); K.ladder(g, 7.0, -10.1, -0.1, { color: 'iron', w: 0.36 });
      // web frames and stringer brackets in a darker red, air pipe, manhole, a ripple on the ballast
      for (var fx2 = 7.9; fx2 < 13.6; fx2 += 1.83) g.rect(fx2 - 0.07, -10.1, 0.14, 10.1, { fill: '#7a3a2c', stroke: INK, lw: 'hair' });
      for (st = -8.4; st < -0.5; st += 2.6) for (fx2 = 7.9; fx2 < 13.6; fx2 += 1.83) g.poly([fx2 - 0.07, st + 0.12, fx2 - 0.4, st + 0.12, fx2 - 0.07, st + 0.45], { fill: '#7a3a2c' });
      g.rect(8.6, -6.0, 0.1, 6.0, { fill: '#8a8f98', stroke: INK, lw: 'hair' }); g.text('air pipe', 8.85, -1.6, { size: 0.16, fill: '#f0d8c8', rot: Math.PI / 2, align: 'center', minPx: 7 });
      g.ellipse(11.4, -0.75, 0.32, 0.22, { fill: '#5a2a22', stroke: INK, lw: 'fine' }); if (g.px > 14) for (var mb = 0; mb < 8; mb++) g.circle(11.4 + 0.38 * Math.cos(mb * 0.785), -0.75 + 0.28 * Math.sin(mb * 0.785), 0.025, { fill: '#c9a080' });
      if (g.px > 8) { var cr = g.ctx, rx2; cr.beginPath(); cr.moveTo(6.1, -4.05); for (rx2 = 6.1; rx2 < 13.95; rx2 += 0.2) cr.lineTo(rx2, -4.05 + 0.035 * Math.sin(rx2 * 9)); g.paint({ stroke: '#e4f4ea', lw: 'fine' }); } g.text('sounding pipe', 12.6, -2.2, { size: 0.2, fill: '#f0d8c8', align: 'center', rot: Math.PI / 2, minPx: 6 }); } frames(g, 6, 14, -10.2, 0, 0.61);
    g.text('60 % full of sea water: trim ballast', 10.5, -6.4, { size: 0.24, fill: '#e6f2e8', align: 'center', minPx: 6, fit: 5.6, halo: '#4f7a5a' });
    g.text('FORE PEAK TANK', 10.5, -7.2, { halo: '#4f7a5a', size: 0.4, fill: '#e6f2e8', align: 'center', minPx: 6 });
  });
  /* shell plating on the bow forward of the cut: strakes and staggered butts (clear of the raked stem) */
  S.front({ z: 90, name: 'bow plating', minPx: 8, bbox: [1.4, -10, 6.1, 0] }, function (g) { var c = g.ctx, y, x, k = 0; c.beginPath();
    for (y = -9.4; y < -0.3; y += 1.1, k++) { var xa = 1.6 + Math.max(0, (y + 10) * -0.05) + (y < -6 ? 0.6 : 0.2); c.moveTo(xa, y); c.lineTo(6.0, y); for (x = 2.4 + (k % 2) * 1.2; x < 6; x += 2.4) { c.moveTo(x, y); c.lineTo(x, y + 1.1); } }
    g.paint({ stroke: 'rgba(60,20,16,0.45)', lw: 'fine' }); });
  T.item(S, { x0: 6, x1: 14.02, y0: -1.85, y1: 9.0, name: 'chain locker+stores' }, function (g) {
    g.rect(6.07, -1.85, 7.88, 4.8, { fill: '#8a4636' }); frames(g, 6, 14, -1.85, 2.9, 0.61);
    g.rect(9, -1.85, 4.5, 4.8, { fill: '#5a3a34', stroke: INK, lw: 'fine' });
    [[10.1, 1.5], [12.3, 1.2]].forEach(function (h) { g.path(function (c) { c.moveTo(h[0] - 1.0, -1.85); c.quadraticCurveTo(h[0], -1.85 + h[1] * 2, h[0] + 1.0, -1.85); c.closePath(); }, { fill: '#3a3438', stroke: INK, lw: 'fine' });
      if (g.px > 14) for (var i = 0; i < 9; i++) g.ellipse(h[0] - 0.7 + (i % 5) * 0.34, -1.6 + Math.floor(i / 5) * 0.4 + (i % 2) * 0.1, 0.2, 0.1, { stroke: '#8a8f98', lw: 'fine' }, i);
      K.chain(g, [h[0], -1.85 + h[1]], [h[0] + 0.2, 8.9], { link: 0.3, sag: 0 }); });
    T.rm(g, 6.07, 13.95, 'E', 'D', '#8a4636', '#5a4a40'); T.rm(g, 6.07, 13.95, 'D', 'C', '#8a4636', '#5a4a40');
    if (g.px > 7) { K.shelf(g, 6.3, 3.17, 2.4, 2.2, { goods: 'tins', rows: 4 }); K.shelf(g, 6.3, 5.92, 2.6, 2.4, { goods: 'jars', rows: 4 }); K.barrel(g, 9.6, 5.92, 0.8, {}); K.barrel(g, 10.5, 5.92, 0.8, {}); coil(g, 12.3, 6.2, 0.3); coil(g, 12.9, 6.2, 0.3); K.bucket(g, 11.4, 3.17, {});
      if (g.px > 30) { for (var i = 0; i < 6; i++) g.line(13.2 + i * 0.07, 4.6, 13.2 + i * 0.07, 4.85, { stroke: '#fff', lw: 'hair' }); } }
    T.lampRow(g, 6.5, 13.5, 5.5, 3.5); T.lampRow(g, 6.5, 13.5, 8.6, 3.5);
  });
  P('E', 10.6, CO.seaman(3, { hat: 'none' }), 'crouch+inspect', { name: 'Samuel Hemming', role: 'Lamp trimmer', note: 'Filling and trimming the oil lamps: the ship still carries them in case the dynamos fail.', prop: 'lantern' });
  S.walker({ critter: 'rat', role: 'Rat', route: [[9.4, Y('G', 10) + 0.9], [11.4, Y('G', 11) + 1.2]], mode: 'pingpong', speed: 0.6, minPx: 14 });

  /* ================= Z2 crew spaces in the bow: C, D, E decks ================= */
  T.item(S, { x0: 6, x1: 37, y0: 9.12, y1: 11.7, name: 'forecastle C deck' }, function (g) {
    T.rm(g, 6.07, 12, 'C', 'B', '#b9b4a6', '#5a4a40'); T.rm(g, 12, 14, 'C', 'B', C.mach, '#4a4a56'); T.rm(g, 14.1, 21, 'C', 'B', '#e9e2c6', '#6f5a48', { dado: '#3f5a48' }); T.rm(g, 25, 31, 'C', 'B', C.third, '#7a3a2e'); T.rm(g, 31, 36.9, 'C', 'B', '#e9e2c6', '#6f5a48', { dado: '#3f5a48' });
    T.rm(g, 14.1, 18, 'C', 'B', C.mach, '#4a4a56');
    // windlass engines (idle), spurling pipes
    [14.6, 16.2].forEach(function (x) { g.rect(x, 9.12, 1.3, 0.3, { fill: '#55685c', stroke: INK, lw: 'fine' }); g.rrect(x + 0.1, 9.42, 0.9, 0.6, 0.15, { fill: C.enamel, stroke: INK, lw: 'fine' }); K.flywheel(g, x + 0.9, 10.0, 0.42, 0.4, { spokes: 5 }); g.rect(x + 0.55, 10.1, 0.16, 1.55, { fill: '#8a8f98', stroke: INK, lw: 'hair' }); });
    if (g.px > 7) { K.shelf(g, 6.4, 9.12, 2.2, 2.2, { goods: 'mixed', rows: 3 }); coil(g, 9.6, 10.4, 0.4); coil(g, 10.6, 10.4, 0.4);
      K.bench(g, 18.3, 9.12, 2.4); K.table(g, 18.4, 9.12, 2.2, { items: 'food', color: 'pine' }); K.bench(g, 18.3, 9.12, 2.4);
      K.stove(g, 26.2, 9.12, 1.6, 0.95, { flue: 1.6, fire: true }); g.circle(26.6, 10.2, 0.2, { fill: C.copper, stroke: INK, lw: 'fine' }); K.table(g, 28.4, 9.12, 1.5, { items: 'food', h: 0.9 }); K.shelf(g, 29.3, 10.3, 1.5, 1.0, { goods: 'tins', rows: 2 });
      K.bench(g, 31.6, 9.12, 2.0); K.table(g, 31.7, 9.12, 1.8, { items: 'plates', color: 'pine' }); K.locker(g, 34.4, 9.12, 1.6, 1.9, { color: '#3f5a48' }); }
    T.lampRow(g, 6.5, 36.5, 11.4, 4.2);
  });
  T.item(S, { x0: 14, x1: 28, y0: 5.92, y1: 9.0, name: 'firemen quarters D' }, function (g) { T.cabins(g, 14.1, 21, 'D', 'crew', 31, { noDoor: 1 }); T.cabins(g, 25, 28, 'D', 'crew', 32, { noDoor: 1 }); T.rm(g, 28, 30, 'D', 'C', '#b9b4a6', '#4a4a56'); if (g.px > 8) { K.stove(g, 25.2, 5.92, 0.7, 0.9, { flue: 2 }); } T.lampRow(g, 14.5, 28, 8.5, 3.5); });
  T.item(S, { x0: 14, x1: 43.3, y0: 3.17, y1: 5.8, name: 'seamen quarters E' }, function (g) { T.cabins(g, 14.1, 21, 'E', 'crew', 33, { noDoor: 1 }); T.cabins(g, 25, 28, 'E', 'crew', 34, { noDoor: 1 }); T.cabins(g, 30, 38.5, 'E', 'crew', 35, { noDoor: 1 }); T.rm(g, 42.8, 43.2, 'E', 'D', '#e9e2c6'); T.lampRow(g, 14.5, 43, 5.4, 3.5);
    if (g.px > 8) { K.table(g, 26.0, 3.17, 1.2, { items: 'plates', color: 'pine' }); g.rect(36.6, 3.17, 1.6, 0.9, { fill: '#e8eef0', stroke: INK, lw: 'fine' }); } });
  /* ================= Z3–Z5 holds (flat coordinates below G deck) ================= */
  S.back({ z: -60, name: 'holds', bbox: [14, -9, 58.9, -1.6] }, function (g) {
    [[14.1, 27.66], [27.82, 43.2], [43.36, 58.75]].forEach(function (h, i) {
      g.rect(h[0], DK.tank, h[1] - h[0], 7.2, { fill: C.redlead }); g.shade(h[0], DK.tank, h[1] - h[0], 7.2, 0.12); frames(g, h[0], h[1], DK.tank, -1.9, 0.76);
      if (g.px > 9) { var c = g.ctx, y; c.beginPath(); for (y = DK.tank + 0.5; y < -2; y += 0.45) { if (y > -4.6 && y < -4.2) continue; c.moveTo(h[0], y); c.lineTo(h[1], y); } g.paint({ stroke: 'rgba(200,170,120,0.25)', lw: 'fine' }); }   // cargo battens
    });
    cargo(g, 14.3, 20.9, DK.tank, 3.6, 11); cargo(g, 25.1, 27.6, DK.tank, 3.6, 12); cargo(g, 14.3, 20.9, DK.orlop, 2.2, 13); cargo(g, 25.1, 27.5, DK.orlop, 2.2, 14);
    cargo(g, 30.2, 38.4, -6.55, 2.0, 15); cargo(g, 43.5, 58.6, -6.55, 2.0, 16); cargo(g, 36.6, 38.4, DK.orlop, 2.2, 17); cargo(g, 42.9, 43.2, DK.orlop, 2, 18);
    // rolls of linoleum, hampers
    if (g.px > 8) { for (var i = 0; i < 4; i++) g.circle(22.2 + i * 0.5, DK.tank + 0.28, 0.25, { fill: '#8a6a52', stroke: INK, lw: 'fine' }); K.crate(g, 22.0, DK.tank + 0.55, 2.2, 0.9, { label: 'WALNUTS' }); }
    T.lampRow(g, 15, 58, -4.75, 7.5); T.lampRow(g, 15, 43, -2.3, 7.5);
  });
  /* hatch trunks (cut): 1 to the forecastle, 2 and 3 to the well deck */
  S.back({ z: -50, name: 'hatch trunk voids', bbox: [20, -9, 52, 14] }, function (g) {
    g.poly([21, DK.orlop, 25, DK.orlop, 25, Y('B', 25) - 0.2, 21, Y('B', 21) - 0.2], { fill: '#5a3a34' }); g.poly([38.5, DK.orlop, 42.8, DK.orlop, 42.8, Y('C', 42.8) - 0.2, 38.5, Y('C', 38.5) - 0.2], { fill: '#5a3a34' });
    g.poly([46, Y('E', 46), 51, Y('E', 51), 51, Y('C', 51) - 0.2, 46, Y('C', 46) - 0.2], { fill: '#5a3a34' });
    if (g.px > 6) { K.hook(g, 23, Y('B', 23) - 0.3, 2.0, { load: 'net', size: 1.3 }); K.ladder(g, 21.3, DK.tank, Y('B', 21) - 0.3, { color: 'iron' }); K.ladder(g, 38.8, DK.orlop, Y('C', 39) - 0.3, { color: 'iron' }); K.ladder(g, 50.6, Y('E', 50.6), Y('C', 50.6) - 0.3, { color: 'iron' }); }
    /* each trunk: hatch beams across at every deck, hatch boards stacked at the foot, a cargo cluster lamp on its flex */
    [[21, 25, ['G', 'F', 'E', 'D', 'C'], DK.orlop], [38.5, 42.8, ['G', 'F', 'E', 'D'], DK.orlop], [46, 51, ['D'], Y('E', 48.5)]].forEach(function (tr, n) {
      tr[2].forEach(function (d) { var yy = Y(d, (tr[0] + tr[1]) / 2); g.rect(tr[0], yy - 0.32, tr[1] - tr[0], 0.3, { fill: '#6a6e78', stroke: INK, lw: 'hair' }); });
      if (g.px > 7) { for (var k = 0; k < 7; k++) g.rect(tr[0] + 0.5 + (k % 2) * 0.15, tr[3] + k * 0.11, tr[1] - tr[0] - 1.6, 0.1, { fill: k % 2 ? '#b9945a' : '#a8834a', stroke: INK, lw: 'hair' });
        var lx = tr[0] + (tr[1] - tr[0]) * 0.62, ly = tr[3] + 3.2 + n * 0.6; g.line(lx, ly + 2.6, lx, ly + 0.4, { stroke: INK, lw: 'hair' }); g.rrect(lx - 0.28, ly, 0.56, 0.4, 0.08, { fill: '#e8e2c0', stroke: INK, lw: 'fine' }); for (var q = 0; q < 3; q++) g.circle(lx - 0.16 + q * 0.16, ly + 0.12, 0.05, { fill: '#fff3c0' }); g.circle(lx, ly + 0.1, 0.6, { fill: C.lamp, alpha: 0.22 }); } });
  });
  S.front({ z: 13, name: 'hatch trunk walls', bbox: [20, -5, 52, 14] }, function (g) {
    var w = function (x, y0, y1) { g.rect(x - 0.05, y0, 0.1, y1 - y0, { fill: C.steel }); };
    w(21, DK.orlop, Y('B', 21) + 0.5); w(25, DK.orlop, Y('B', 25) + 0.5); w(38.5, DK.orlop, Y('C', 38.5) + 0.6); w(42.8, DK.orlop, Y('C', 42.8) + 0.6); w(46, Y('E', 46), Y('C', 46) + 0.6); w(51, Y('E', 51), Y('C', 51) + 0.6);
    [[21, 25, 'B', 0.5], [38.5, 42.8, 'C', 0.6], [46, 51, 'C', 0.6]].forEach(function (h) { g.poly(T.bandPts(h[0] - 0.1, h[1] + 0.1, h[2], h[2], h[3], h[3] + 0.16), { fill: '#b9b09a', stroke: INK, lw: 'fine' });
      // tarpaulin over the hatch boards, held by steel battens and wedges round the coaming
      g.poly(T.bandPts(h[0] - 0.14, h[1] + 0.14, h[2], h[2], h[3] + 0.16, h[3] + 0.3), { fill: '#4f5e52', stroke: INK, lw: 'fine' });
      if (g.px > 8) for (var bx = h[0] + 0.2; bx < h[1]; bx += 0.6) { var by = Y(h[2], bx) + h[3]; g.rect(bx, by - 0.05, 0.06, 0.32, { fill: '#2a2d36' }); } });
    w(28, DK.tank, Y('D', 28) - 0.2); w(30, -6.6, Y('D', 30) - 0.2);                                         // spiral stair trunk
  });
  /* ================= Z4 the motor car on the Orlop flat ================= */
  S.back({ z: -40, name: 'Carter car', bbox: [30.5, -4.4, 36.5, -1.9] }, function (g) {
    var x = 31.2, y = DK.orlop;
    [x - 0.2, x + 4.58].forEach(function (px) { g.rect(px, y, 0.12, 2.1, { fill: '#b8955a', stroke: INK, lw: 'hair' }); }); g.rect(x - 0.2, y + 1.98, 4.9, 0.12, { fill: '#b8955a', stroke: INK, lw: 'hair' });   // the open shipping crate's frame (side boards removed for the drawing) g.rect(x - 0.2, y, 4.9, 0.14, { fill: '#a8834a', stroke: INK, lw: 'fine' });
    // Renault type CB coupe de ville: bonnet sloping (radiator behind the engine), open driver's seat, closed passenger body
    g.rrect(x + 1.9, y + 0.62, 2.3, 1.25, 0.12, { fill: '#7a1f24', stroke: INK, lw: 'obj' }); g.rect(x + 2.9, y + 1.15, 1.05, 0.55, { fill: '#cfe0e6', stroke: INK, lw: 'fine' }); g.rect(x + 1.85, y + 1.85, 2.4, 0.09, { fill: '#15171c' });
    g.poly([x + 0.35, y + 0.62, x + 1.35, y + 0.62, x + 1.35, y + 1.22, x + 0.45, y + 0.95], { fill: '#7a1f24', stroke: INK, lw: 'obj' }); g.rect(x + 1.35, y + 0.62, 0.5, 0.5, { fill: '#3a2a24', stroke: INK, lw: 'fine' }); g.rect(x + 1.32, y + 0.62, 0.1, 0.85, { fill: C.brass, stroke: INK, lw: 'hair' });
    g.rect(x + 0.3, y + 0.52, 3.95, 0.12, { fill: '#2a2428', stroke: INK, lw: 'fine' }); K.wheel(g, x + 0.95, y + 0.52, 0.4, 0.2, { spokes: 10, color: '#c9a66a', tyre: true }); K.wheel(g, x + 3.5, y + 0.52, 0.4, 0.5, { spokes: 10, color: '#c9a66a', tyre: true });
    g.circle(x + 0.42, y + 1.0, 0.11, { fill: C.brass, stroke: INK, lw: 'hair' }); g.circle(x + 1.6, y + 1.5, 0.1, { fill: C.brass, stroke: INK, lw: 'hair' });
    g.path(function (c) { c.moveTo(x + 0.4, y + 0.62); c.quadraticCurveTo(x + 0.95, y + 1.12, x + 1.5, y + 0.62); }, { stroke: '#15171c', lw: 'obj' }); g.path(function (c) { c.moveTo(x + 2.95, y + 0.62); c.quadraticCurveTo(x + 3.5, y + 1.12, x + 4.05, y + 0.62); }, { stroke: '#15171c', lw: 'obj' });   /* mudguards */
    g.path(function (c) { c.moveTo(x + 1.85, y + 1.94); c.quadraticCurveTo(x + 3.05, y + 2.08, x + 4.25, y + 1.94); c.lineTo(x + 4.25, y + 1.86); c.lineTo(x + 1.85, y + 1.86); c.closePath(); }, { fill: '#15171c' });    /* domed roof of the closed rear */
    if (g.px > 10) { g.rect(x + 1.95, y + 1.1, 0.8, 0.6, { fill: '#cfe0e6', stroke: INK, lw: 'hair' }); g.line(x + 1.9, y + 1.02, x + 4.2, y + 1.02, { stroke: '#d8a93b', lw: 'fine' }); g.rect(x + 2.7, y + 0.85, 0.12, 0.04, C.brass);
      g.rect(x + 1.38, y + 1.12, 0.42, 0.12, { fill: '#3a2a24', stroke: INK, lw: 'hair' }); g.rect(x + 0.35, y + 0.62, 1.0, 0.06, '#15171c'); g.circle(x + 0.32, y + 0.85, 0.09, { fill: '#f4e0a0', stroke: C.brass, lw: 'fine' }); g.text('Renault 1912', x + 2.2, y + 2.3, { size: 0.16, halo: '#f4ecd8', fill: '#4a2a1a', align: 'center', minPx: 6 }); }
    if (g.px > 12) { g.poly([x + 0.55, y + 0.14, x + 0.8, y + 0.14, x + 0.7, y + 0.3], { fill: '#6a4a2a' }); g.poly([x + 3.7, y + 0.14, x + 3.95, y + 0.14, x + 3.8, y + 0.3], { fill: '#6a4a2a' }); K.rope(g, [[x, y + 0.14], [x + 0.9, y + 0.9], [x + 3.5, y + 0.9], [x + 4.5, y + 0.14]], { dia: 0.04 }); }
  });
  P('orlop', 36.9, CO.seaman(11), 'inspect', { role: 'Able seaman', note: 'Checking the lashings on Mr Carter\'s crated motor car by lantern.', prop: 'lantern', facing: -1 });
  P('orlop', 30.6, CO.seaman(12), 'crouch+inspect', { role: 'Able seaman', note: 'Tightening a wheel chock.', facing: 1 });
  S.person({ critter: 'cat', name: 'Ship\'s cat', role: 'Mouser (artistic licence)', at: [37.6, DK.orlop + 1.05], facing: -1, critterOpts: { moving: false }, minPx: 8 });
  /* ================= Z7 firemen's tunnel + spiral stair ================= */
  S.back({ z: -30, name: 'firemen tunnel', bbox: [27.8, -9, 58.9, 6.2] }, function (g) {
    g.rect(30, DK.tank, 28.75, 2.3, { fill: '#b9b4a6' }); g.shade(30, -6.9, 28.75, 0.25, 0.2); g.rect(30, DK.tank, 28.75, 0.08, { fill: '#5a5a66' });
    if (g.px > 7) { g.line(30.2, -7.9, 58.6, -7.9, { stroke: C.brass, lw: 'fine' }); for (var x = 32; x < 58; x += 6) K.lamp(g, x, -6.85, { type: 'bulkhead', on: true, pool: 1.2, size: 0.12 }); }
    g.poly([28.05, DK.tank, 29.95, DK.tank, 29.95, Y('D', 30) - 0.2, 28.05, Y('D', 28) - 0.2], { fill: '#4e4a46' });
    /* a real helix: wedge treads round a central column (2 turns per deck), far treads dark, near treads lit, with an outer handrail */
    var yTop = Y('D', 29) - 0.3, y, k, a, xx, pass;
    for (pass = 0; pass < 2; pass++) {
      if (pass === 1) g.rect(28.93, DK.tank, 0.14, yTop - DK.tank + 0.3, { fill: '#6a6e78', stroke: INK, lw: 'hair' });     // newel column
      for (y = DK.tank + 0.2, k = 0; y < yTop; y += 0.21, k++) { a = k * 0.42; var near = Math.cos(a) > 0; if (near !== (pass === 1)) continue;
        xx = 29 + 0.86 * sin(a); var x2 = 29 + 0.86 * sin(a + 0.42);
        if (g.px > 5) g.poly([29, y, xx, y, x2, y + 0.09, 29, y + 0.09], { fill: near ? '#d8cfb8' : '#6a645c', stroke: near && g.px > 14 ? INK : null, lw: 'hair' }); }
      if (g.px > 9) { var c = g.ctx, first = true; c.beginPath(); for (y = DK.tank + 0.2, k = 0; y < yTop; y += 0.07, k += 1 / 3) { a = k * 0.42; if ((Math.cos(a) > 0) !== (pass === 1)) { first = true; continue; } xx = 29 + 0.9 * sin(a); if (first) c.moveTo(xx, y + 0.9); else c.lineTo(xx, y + 0.9); first = false; } g.paint({ stroke: pass ? C.brass : '#5a5048', lw: 'fine' }); }
    }
    if (g.px > 12) for (y = DK.tank + 1.6; y < yTop; y += 3.0) K.lamp(g, 28.3, y, { type: 'bulkhead', on: true, pool: 0.6, size: 0.08 });
  });
  [[-2.6, 1, 1730], [2.3, -1, 1731]].forEach(function (d) { S.person({ costume: CO.greaser(d[2], { top: '#e9e4d6', bottom: '#3a3a40', hat: 'none' }), at: [29.15 + 0.3 * d[1], d[0]], z: 30, facing: d[1],
    pose: function (t) { return { pose: 'stairs', u: XS.loop(t, 9, d[2] * 0.1) * 3 }; }, hidden: function () { return S.actionRunning('watch'); },
    role: 'Fireman', note: d[1] > 0 ? 'Climbing the spiral stair to the forecastle for a mug of tea between watches.' : 'Going down the spiral stair to the tunnel with a sweat rag round his neck.' }); });
  S.front({ z: 13, name: 'tunnel roof', bbox: [30, -6.7, 58.9, -6.4] }, function (g) { g.rect(30, -6.64, 28.83, 0.1, { fill: C.steel }); });
  /* ================= Z5 mail room, post office, baggage, squash court ================= */
  S.back({ z: -40, name: 'mail+baggage (orlop)', bbox: [43.3, -4.4, 58.9, -1.9] }, function (g) {
    g.rect(43.36, DK.orlop, 6.14, 2.24, { fill: '#b9a88a' }); g.rect(49.5, DK.orlop, 9.25, 2.24, { fill: '#a89a84' }); g.rect(49.46, DK.orlop, 0.08, 2.24, { fill: '#6a5a48' });
    for (var i = 0; i < 14; i++) { var x = 43.6 + (i % 7) * 0.62, y = DK.orlop + Math.floor(i / 7) * 0.5; g.rrect(x, y, 0.58, 0.48, 0.14, { fill: i % 3 ? '#c9b48a' : '#b8a27a', stroke: INK, lw: 'fine' }); if (g.px > 30) g.text('MAIL', x + 0.29, y + 0.24, { size: 0.12, fill: INK, align: 'center', baseline: 'middle' }); }
    g.rect(48.0, DK.orlop, 1.3, 1.9, { stroke: INK, lw: 'fine', fill: 'rgba(60,60,70,0.25)' }); if (g.px > 12) for (i = 1; i < 6; i++) { g.line(48 + i * 0.22, DK.orlop, 48 + i * 0.22, DK.orlop + 1.9, { stroke: INK, lw: 'hair' }); g.line(48, DK.orlop + i * 0.32, 49.3, DK.orlop + i * 0.32, { stroke: INK, lw: 'hair' }); }
    var r = XS.rand(5); for (x = 49.9; x < 58.2; ) { var w = r.range(0.6, 1.1), h = r.range(0.5, 1.4); g.rrect(x, DK.orlop, w, h, 0.05, { fill: r.pick(['#6a4a32', '#3a4a5a', '#7a5a3a', '#4a3a2a', '#5a2f2a']), stroke: INK, lw: 'fine' }); if (g.px > 14) { g.rect(x, DK.orlop + h * 0.45, w, 0.05, C.brass); g.rect(x + w * 0.3, DK.orlop + h * 0.6, w * 0.4, 0.14, '#e8dcc0'); } if (r.chance(0.4)) g.ellipse(x + w / 2, DK.orlop + h + 0.18, 0.25, 0.18, { fill: '#8a6a4a', stroke: INK, lw: 'fine' }); x += w + 0.08; }
    K.stairs(g, 48.7, -4.29, 49.4, T.Y('G', 49.4), { color: 'iron', steps: 10, rail: { h: 0.9, color: '#8a8f98' } });     /* iron stair up through a hatch to the sorting room */
    T.lampRow(g, 44, 58, -2.35, 3.6);
  });
  T.item(S, { x0: 43.3, x1: 58.83, y0: -1.85, y1: 3.0, name: 'post office+squash' }, function (g) {
    T.rm(g, 43.36, 49.5, 'G', 'F', '#d9d2ba', '#7a6a52');
    // sorting racks of pigeon-holes, tables, hanging bag frames, stair to the mail room
    [43.6, 45.4].forEach(function (x) { g.rect(x, -1.0, 1.6, 1.25, { fill: '#8a6a42', stroke: INK, lw: 'fine' }); if (g.px > 12) { var c = g.ctx, i; c.beginPath(); for (i = 1; i < 12; i++) { c.moveTo(x + i * 0.133, -1.0); c.lineTo(x + i * 0.133, 0.25); } for (i = 1; i < 9; i++) { c.moveTo(x, -1 + i * 0.139); c.lineTo(x + 1.6, -1 + i * 0.139); } g.paint({ stroke: '#3a2a20', lw: 'hair' }); if (g.px > 30) { var pts = [], r = XS.rand(x); for (i = 0; i < 40; i++) pts.push(x + 0.066 + r.int(0, 11) * 0.133, -0.95 + r.int(0, 8) * 0.139); g.dots(pts, 0.03, '#f4f1e4'); } } g.rect(x, -1.85, 1.6, 0.85, { fill: '#7a5a3a', stroke: INK, lw: 'fine' }); });
    K.table(g, 47.2, -1.85, 1.4, { items: 'papers', h: 0.9 }); g.line(47.2, 0.15, 48.6, 0.15, { stroke: INK, lw: 'fine' }); [47.3, 47.75, 48.2].forEach(function (x) { g.path(function (c) { c.moveTo(x, 0.15); c.quadraticCurveTo(x + 0.2, -0.8, x + 0.4, 0.15); }, { fill: '#c9b48a', stroke: INK, lw: 'fine' }); });
    // squash racquet court: 30 x 20 ft, two decks high
    g.rect(49.5, -1.85, 9.2, 4.85, { fill: '#f1eee4' }); g.rect(49.5, -1.85, 9.2, 0.07, { fill: '#d9c08a' }); g.shade(49.5, 2.7, 9.2, 0.3, 0.12);
    g.rect(49.5, -1.85, 0.12, 0.48, { fill: '#c9cdd2', stroke: INK, lw: 'hair' }); g.line(49.5, -0.02, 58.7, -0.02, { stroke: '#c2332b', lw: 'fine' }); g.line(49.5, 2.3, 58.7, 1.2, { stroke: '#c2332b', lw: 'fine' }); g.line(49.5, -1.37, 49.9, -1.37, { stroke: '#c2332b', lw: 'obj' });
    g.rect(57.4, 0.58, 1.3, 2.4, { fill: '#e2dccb' }); K.railing(g, 57.4, 0.58, 58.7, 0.58, { h: 1.0, posts: 0.6, rails: 2, color: 'oak' });
    T.lampRow(g, 44, 49.4, 0.1, 2.6); T.lampRow(g, 50, 58.5, 2.75, 2.9);
  });
  S.front({ z: 13, name: 'court walls', bbox: [49.3, -1.2, 49.7, 4.4] }, function (g) { g.rect(49.44, Y('G', 49.5), 0.12, 2.6, { fill: C.steel }); });
  /* squash ball: a simple closed-form rally (6 strokes in 9 s, then the ball is picked up) */
  S.mid({ z: 55, name: 'squash ball', minPx: 10, bbox: [49.5, -1.2, 58.9, 4] }, function (g, t) {
    var c = XS.loop(t, 12) * 12, s0 = T.s(54), x, y; if (c > 9) { x = 53.2; y = -1.82; } else { var u = (c % 1.5) / 1.5, out = u < 0.5, v = out ? u * 2 : (u - 0.5) * 2; x = out ? XS.lerp(54.5, 49.65, v) : XS.lerp(49.65, 55, v); y = -1.0 + (out ? 1.6 * v - 0.2 * v * v : 1.4 - 4.6 * v * v + 2.4 * v) ; if (!out && v > 0.72) y = -1.85 + Math.abs(sin((v - 0.72) * 11)) * 0.5 * (1 - v) * 3; y = Math.max(-1.82, y); }
    g.circle(x, y + s0, 0.035, { fill: '#15171c' });
  });
  P('G', 54.6, { top: '#f4f1e4', bottom: '#f4f1e4', hat: 'none', shoes: '#f4f1e4', skin: '#e0b090', hair: '#5a3a20' }, function (t) { var c = XS.loop(t, 12) * 12; return c > 9 ? { pose: 'walk', prop: 'cane' } : (c % 3) < 0.5 ? { pose: 'reach', prop: 'cane' } : { pose: 'stand', prop: 'cane' }; }, { role: 'First-class passenger', note: 'A half-hour on the court costs two shillings. He plays the forehand side.', facing: -1, phase: 0 });
  P('G', 56.0, { top: '#f4f1e4', bottom: '#e9e4d6', hat: 'none', shoes: '#f4f1e4', skin: '#d8a480', hair: '#2a2018' }, function (t) { var c = XS.loop(t, 12) * 12; return c > 9 ? { pose: 'stand', prop: 'cane', facing: -1 } : ((c + 1.5) % 3) < 0.5 ? { pose: 'reach', prop: 'cane', facing: -1 } : { pose: 'crouch', prop: 'cane', facing: 1 }; }, { role: 'First-class passenger', note: 'Losing, narrowly: he turns to watch the ball come off the back wall.', facing: -1 });
  P('F', 58.1, { top: '#f4f1e4', bottom: '#f4f1e4', hat: 'none', shoes: '#f4f1e4', skin: '#e0b090', hair: '#8a6a3a' }, 'lean', { name: 'Frederick Wright', role: 'Squash professional', note: 'Watching from the gallery; he gives lessons and keeps the bookings.', facing: -1 });
  P('F', 57.7, Cs.edwGent(77, { hat: 'none' }), 'stand', { role: 'Spectator', facing: -1, z: 48 });
  [[45.1, 'inspect', 'American sea-post clerk'], [46.75, 'talk', 'American sea-post clerk'], [47.6, 'read', 'British sea-post clerk'], [48.3, 'write', 'British sea-post clerk']].forEach(function (d, i) {
    P('G', d[0], CO.clerk(i), d[1], { role: d[2], note: 'Sorting letters into pigeon-holes by town: about 60,000 a day between the five of them.', facing: i === 2 || i === 1 ? 1 : -1, prop: d[1] === 'read' ? 'scroll' : undefined }); });
  /* ================= Z6 third class forward: G open berths, F cabins, D open space ================= */
  T.item(S, { x0: 14, x1: 43.3, y0: -1.85, y1: 3.0, name: 'third class fwd G+F' }, function (g) {
    T.cabins(g, 14.1, 21, 'G', 3, 41, { noDoor: 1 }); T.cabins(g, 25, 27.7, 'G', 3, 42, { noDoor: 1 }); T.rm(g, 30, 38.5, 'G', 'F', C.third, C.thirdFloor); T.rm(g, 42.8, 43.2, 'G', 'F', C.third, C.thirdFloor);
    if (g.px > 6) for (var x = 30.3; x < 38; x += 2.05) { K.bunk(g, x, -1.85, 1.9, { tiers: 2, color: 'white', gap: 0.95 }); if (g.px > 14) { g.rect(x + 0.05, -1.35, 1.8, 0.14, { fill: '#c2332b', alpha: 0.7 }); g.rect(x + 0.05, -0.4, 1.8, 0.14, { fill: '#c2332b', alpha: 0.7 }); } }
    T.cabins(g, 14.1, 21, 'F', 3, 43); T.cabins(g, 25, 27.7, 'F', 3, 44); T.cabins(g, 30, 38.5, 'F', 3, 45); T.rm(g, 42.8, 49.5, 'F', 'E', C.third, C.thirdFloor); T.cabins(g, 43.4, 49.5, 'F', 3, 46);
    T.lampRow(g, 14.5, 43, 0.2, 3.5); T.lampRow(g, 14.5, 49, 2.75, 3.5);
  });
  T.item(S, { x0: 43.3, x1: 58.83, y0: 3.17, y1: 5.8, name: 'third class E fwd' }, function (g) { T.cabins(g, 43.4, 58.7, 'E', 3, 47); T.lampRow(g, 44, 58, 5.4, 3.5); });
  T.item(S, { x0: 30, x1: 52.5, y0: 5.92, y1: 9.0, name: 'third class open space D' }, function (g) {
    T.rm(g, 30, 38.5, 'D', 'C', C.third, '#8a6a52'); T.rm(g, 42.8, 46, 'D', 'C', C.third, '#8a6a52'); T.rm(g, 51, 58, 'D', 'C', C.third, '#8a6a52');
    if (g.px > 6) { K.bench(g, 30.6, 5.92, 2.2, { back: true }); K.bench(g, 35.6, 5.92, 2.2, { back: true }); K.bench(g, 43.2, 5.92, 2.2, { back: true }); K.bench(g, 51.6, 5.92, 2.0, { back: true }); [32.5, 34.5, 44.5, 53, 55].forEach(function (x) { K.window(g, x, 7.2, 0.45, 0.45, { type: 'porthole', frame: 'brass', lit: false }); }); }
    T.lampRow(g, 30.5, 57.5, 8.6, 3.8);
  });
  // third-class men forward and the dance in the open space
  [[31.3, 'G', 'sit', 'Smoking a pipe on the edge of his bunk'], [33.3, 'G', 'sit+read', 'Reading a letter from a brother in Minnesota'], [35.4, 'G', 'sit', 'Playing a concertina'], [36.8, 'G', 'stand', 'Watching the card game'], [37.6, 'G', 'sitGround', 'Cards on an upturned suitcase'], [38.2, 'G', 'sitGround', 'Losing at cards'],
    [15.5, 'F', 'sleep', ''], [26.2, 'F', 'stand', ''], [32, 'F', 'sit', ''], [36.5, 'F', 'read', ''], [45, 'F', 'stand', ''], [47.5, 'F', 'sit', ''], [45.5, 'E', 'stand', ''], [52, 'E', 'talk', ''], [53, 'E', 'listen', ''], [56.5, 'E', 'sit', '']].forEach(function (d, i) {
    var sl = d[2] === 'sleep';
    P(d[1], sl ? T.bunkC(14.1, 21, 3, d[0]) : d[0], Cs.edw3rd(300 + i, i % 5 === 4 ? {} : { garment: 'none' }), d[2], { role: 'Third-class passenger', note: d[3] || (sl ? 'Asleep in a lower bunk after a big tea.' : undefined), dy: sl ? T.bunkDy(3, 0) : 0, facing: i % 2 ? 1 : -1 }); });
  T.W('G', [30.4, 38.2], Cs.steward(320, { top: '#f4f1e4' }), { role: 'Third-class steward', prop: 'broom', speed: 0.5, stops: [{ i: 0, dur: 5, pose: 'sweep' }, { i: 1, dur: 5, pose: 'sweep' }] });
  P('D', 33.0, Cs.edw3rd(330), 'stand', { role: 'Fiddler', note: 'Playing a reel for the dancers.', prop: 'rod', facing: 1 }); P('D', 33.9, Cs.edw3rd(331), 'stand', { name: 'Eugene Daly', role: 'Third-class passenger, piper', note: 'Playing the uilleann pipes.', facing: 1, prop: 'pipe' });
  [35.2, 36.3, 37.2, 43.6].forEach(function (x, i) { P('D', x, i % 2 ? Cs.edw3rd(340 + i) : Cs.edwLady(340 + i, { garmentColor: '#7a4a3a', hat: 'headscarf' }), 'dance', { role: 'Third-class passenger', note: 'An impromptu dance in the open space.', facing: i % 2 ? -1 : 1 }); });
  W('D', [44.2, 50.6], CO.kid(350), { speed: 1.9, role: 'Child', note: 'Racing the length of the open space and back, then skipping.', stops: [{ i: 0, dur: 6, pose: 'cheer', note: 'Skipping: counting out loud in Swedish' }, { i: 1, dur: 3, pose: 'talk', facing: 1, note: 'Showing his mother how many he can do' }] }); P('D', 52.0, Cs.edwLady(351, { hat: 'headscarf', garmentColor: '#5a4a5a' }), 'sit', { role: 'Third-class passenger', note: 'Knitting and keeping an eye on the children.' }); P('D', 54.5, Cs.edw3rd(352), 'clap', { role: 'Third-class passenger' }); P('D', 31.2, Cs.edw3rd(353), 'sit', { role: 'Third-class passenger' });
  // crew in the bow
  [[18.8, 'C', 'sit+eat'], [19.6, 'C', 'sit+drink'], [20.3, 'C', 'sit+eat'], [32.4, 'C', 'sit+eat']].forEach(function (d, i) { P(d[1], d[0], CO.seaman(60 + i, { hat: 'none' }), d[2], { role: 'Able seaman, off watch', note: 'Tea in the mess: bread, jam and a mug of strong tea.', facing: i % 2 ? -1 : 1 }); });
  P('C', 27.4, Cs.cook(64), 'stir', { role: 'Crew cook', note: 'A stock-pot for 60 hungry firemen.', facing: -1 });
  [[16.0, 'D', 'sleep'], [19.0, 'D', 'sleep'], [26.0, 'D', 'sit'], [15.2, 'E', 'sleep'], [27.0, 'E', 'sit+eat'], [33, 'E', 'sitGround'], [34, 'E', 'sitGround'], [36.9, 'E', 'scrub']].forEach(function (d, i) {
    var sl = d[2] === 'sleep';
    P(d[1], sl ? T.bunkC(14.1, 21, 'crew', d[0]) : d[0], Cs.stoker(70 + i), d[2], { role: d[1] === 'D' ? 'Fireman, off watch' : 'Trimmer, off watch', note: sl ? 'Asleep: his watch goes below again at eight.' : d[2] === 'sitGround' ? 'A hand of cards on the deck' : undefined, dy: sl ? T.bunkDy('crew', i % 2) : 0, facing: i % 2 ? 1 : -1 }); });

  /* ================= forecastle deck and forward well deck fittings ================= */
  T.item(S, { x0: 6, x1: 37, y0: 11.86, y1: 15.5, name: 'forecastle fittings' }, function (g) {
    var y = 11.86;
    K.bar(g, [[7, y], [7, y + 2.4], [8.6, y + 3.0]], 0.2, 'white'); g.line(8.6, y + 3.0, 8.6, y + 1.2, { stroke: INK, lw: 'hair' });                        // anchor crane
    [14.2, 15.9].forEach(function (x) {        /* cable-holders: low drums on vertical spindles (driven from the engines on C deck below), whelps round the barrel */
      g.rect(x - 0.75, y, 1.5, 0.18, { fill: '#3a3d48', stroke: INK, lw: 'fine' }); g.rrect(x - 0.6, y + 0.18, 1.2, 0.42, 0.06, { fill: '#4a4d58', stroke: INK, lw: 'fine' }); g.rect(x - 0.7, y + 0.6, 1.4, 0.1, { fill: '#3a3d48', stroke: INK, lw: 'fine' }); g.rect(x - 0.3, y + 0.7, 0.6, 0.12, { fill: C.brass, stroke: INK, lw: 'hair' });
      if (g.px > 12) for (var q = 0; q < 6; q++) g.rect(x - 0.52 + q * 0.2, y + 0.22, 0.06, 0.34, { fill: '#2a2c34' });
      K.chain(g, [x - 0.6, y + 0.42], [x - 3.2, y + 0.12], { link: 0.3, sag: 0.1 }); g.circle(x + 0.9, y + 0.4, 0.22, { stroke: C.brass, lw: 2 }); });
    if (g.px > 8) { g.ellipse(11.0, y + 0.1, 0.55, 0.1, { fill: '#c9b27a', stroke: '#8a7040', lw: 'fine' }); g.ellipse(11.0, y + 0.22, 0.48, 0.09, { fill: '#d9c28a', stroke: '#8a7040', lw: 'fine' }); g.ellipse(11.0, y + 0.32, 0.4, 0.08, { fill: '#c9b27a', stroke: '#8a7040', lw: 'fine' }); }   /* hawser flaked down in a coil */
    K.capstan(g, 10.2, y, 0.45, 0, { bars: 0 }); K.capstan(g, 18.6, y, 0.45, 0, { bars: 0 });
    [8.4, 12.2, 19.8, 30.5].forEach(function (x) { g.rrect(x, y, 0.3, 0.5, 0.1, { fill: '#2a2d38', stroke: INK, lw: 'fine' }); g.rrect(x + 0.5, y, 0.3, 0.5, 0.1, { fill: '#2a2d38', stroke: INK, lw: 'fine' }); });
    g.rect(26.9, y, 0.12, 0.8, { fill: C.white, stroke: INK, lw: 'fine' });                                                                                    // breakwater
    [28.8, 32.4, 34].forEach(function (x, i) { var h = 1.6 + i * 0.3; g.rect(x - 0.22, y, 0.44, h, { fill: C.white, stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(x - 0.22, y + h); c.quadraticCurveTo(x - 0.25, y + h + 0.7, x - 0.9, y + h + 0.75); c.lineTo(x - 0.9, y + h - 0.1); c.quadraticCurveTo(x - 0.3, y + h - 0.1, x + 0.22, y + h - 0.5); c.closePath(); }, { fill: C.white, stroke: INK, lw: 'fine' }); g.ellipse(x - 0.9, y + h + 0.32, 0.12, 0.42, { fill: '#B33A2E', stroke: INK, lw: 'hair' }); });
    if (g.px > 10) { coil(g, 20.6, y + 0.25, 0.5); }
  });
  T.item(S, { x0: 37, x1: 52.5, y0: 9.12, y1: 13.5, name: 'well deck fittings' }, function (g) {
    var y = 9.12;
    /* electric cargo crane (one of four in the well decks): pedestal, slewing motor house, lattice jib, wire and hook */
    g.poly([44.55, y, 45.55, y, 45.4, y + 1.3, 44.7, y + 1.3], { fill: C.white, stroke: INK, lw: 'obj' });
    g.rrect(44.25, y + 1.3, 1.6, 1.1, 0.12, { fill: C.white, stroke: INK, lw: 'obj' }); g.rect(44.25, y + 2.3, 1.6, 0.1, { fill: '#8a8f98' });
    if (g.px > 10) { g.rect(44.45, y + 1.4, 0.4, 0.75, { fill: '#e6e2d6', stroke: INK, lw: 'hair' }); g.circle(45.4, y + 1.9, 0.16, { fill: '#3a3d48', stroke: INK, lw: 'hair' }); for (var vq = 0; vq < 3; vq++) g.line(45.15, y + 1.55 + vq * 0.12, 45.7, y + 1.55 + vq * 0.12, { stroke: INK, lw: 'hair' }); }
    var jx0 = 45.6, jy0 = y + 1.7, jx1 = 49.0, jy1 = y + 4.3;
    g.line(jx0, jy0 + 0.25, jx1, jy1, { stroke: INK, lwWorld: 0.12 }); g.line(jx0, jy0 - 0.15, jx1, jy1, { stroke: INK, lwWorld: 0.12 });
    g.line(jx0, jy0 + 0.25, jx1, jy1, { stroke: C.white, lwWorld: 0.07 }); g.line(jx0, jy0 - 0.15, jx1, jy1, { stroke: C.white, lwWorld: 0.07 });
    if (g.px > 8) { var cj = g.ctx, q; cj.beginPath(); for (q = 0; q < 6; q++) { var u0 = q / 6, u1 = (q + 0.5) / 6, w0 = 0.4 * (1 - u0), w1 = 0.4 * (1 - u1);
        cj.moveTo(jx0 + (jx1 - jx0) * u0, jy0 - 0.15 + (jy1 - jy0 + 0.15) * u0); cj.lineTo(jx0 + (jx1 - jx0) * u1, jy0 - 0.15 + (jy1 - jy0 + 0.15) * u1 + w1); } g.paint({ stroke: '#8a8f98', lw: 'hair' }); }
    g.line(45.8, y + 2.4, jx1, jy1, { stroke: '#3a3d48', lw: 'hair' });                                      // topping lift
    g.circle(jx1, jy1, 0.1, { fill: '#3a3d48' }); g.line(jx1, jy1, jx1, y + 1.4, { stroke: '#2a2d36', lw: 'fine' });
    g.path(function (c) { c.moveTo(jx1, y + 1.4); c.lineTo(jx1, y + 1.25); c.arc(jx1 - 0.1, y + 1.25, 0.1, 0, Math.PI, true); }, { stroke: '#2a2d36', lw: 'fine' });
    K.stairs(g, 37.6, y, 36.2, 11.86 + 0.0, { color: 'iron', rail: { h: 0.9, color: '#d9d6cc' } }); K.stairs(g, 51.3, y, 52.6, 11.86, { color: 'iron', rail: { h: 0.9, color: '#d9d6cc' } });
    K.bench(g, 43.2, y, 1.4, { back: true, color: 'teak' });
  });
  [[10.3, 'crouch', 'Flaking down a mooring hawser so it runs clear when they dock at New York'], [17.3, 'kneel+hammer', 'Chipping rust off a deck fitting with a scaling hammer, ready for red lead'], [30.0, 'sweep', 'Sweeping the forecastle head']].forEach(function (d, i) { P('B', d[0], CO.seaman(90 + i), d[1], { role: 'Able seaman', note: d[2], facing: i === 1 ? -1 : 1 }); });
  [[38.2, 'lean'], [44.0, 'sit'], [47.2, 'stand'], [49.6, 'talk'], [50.3, 'listen']].forEach(function (d, i) { P('C', d[0], i % 2 ? Cs.edw3rd(360 + i) : Cs.edwLady(360 + i, { hat: 'headscarf', garmentColor: '#6a5a4a' }), d[1], { role: 'Third-class passenger', note: 'Taking the air on the well deck. It is turning cold.', dy: d[0] > 38.5 && d[0] < 42.8 ? 0 : 0 }); });
  P(28.5, 38.2, CO.seaman(97, { garment: 'longcoat', garmentColor: navy, hat: 'beret', hair: '#7a4a2a', moustache: true }), function (t) { return XS.loop(t, 23) < 0.35 ? 'salute' : 'stand'; }, { hidden: function () { return S.actionRunning('watch'); }, name: 'Archie Jewell', role: 'Lookout', note: 'Two-hour watches in the crow\'s nest, about 29 m above the sea, shading his eyes against the low sun. No glasses: the binoculars were locked in a locker at Southampton and the key left the ship with Second Officer David Blair.', facing: -1, dy: -T.s(38.2) });
  P(28.5, 37.45, CO.seaman(98, { garment: 'longcoat', garmentColor: navy, hat: 'cap', hair: '#2a2420' }), function (t) { var a = T.aT('watch'); return a > 5 && a < 12 ? 'reach' : XS.loop(t, 60) > 0.47 && XS.loop(t, 60) < 0.55 ? 'wave' : XS.loop(t, 17, 0.4) < 0.4 ? 'salute' : 'stand'; }, { hidden: function () { return S.actionRunning('watch'); }, name: 'George Symons', role: 'Lookout', note: 'Scanning ahead. A bell and a telephone connect him to the bridge.', facing: -1, z: 48, dy: -T.s(37.45) });
  S.floor('fcsl', 7, 36, Y('B', 20), { wander: false }); S.floor('well', 37.5, 52, Y('C', 45), { label: 'the forward well deck', wander: false });
});
