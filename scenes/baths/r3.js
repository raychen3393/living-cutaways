/* BATHS part — round 3 fixes that touch several zones: the foreman's staging by the hot boiler, wooden clogs for everyone
   standing on the heated floors (the "Bath clogs" hotspot), and small corrections. Loaded before fx-fade.js. */
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col;
  /* ---- the foreman stood on air beside the hot boiler: a timber staging bracketed off the furnace masonry, with a ladder from the landing ---- */
  S.mid({ z: 19.5, name: 'foreman staging', bbox: [109.1, -0.1, 111.0, 1.4], minPx: 6 }, function (g) {
    g.rect(109.25, 1.12, 1.25, 0.12, { fill: M.timber.base, stroke: INK, lw: 'fine' });                         /* deck */
    g.line(109.4, 1.12, 110.35, 0.5, { stroke: M.timberDark.base, lw: Math.max(1.2, 0.07 * g.px) }); g.rect(110.3, 0.42, 0.14, 0.7, { fill: M.timberDark.base, stroke: INK, lw: 'hair' });   /* brace + post on the furnace face */
    var c = g.ctx, i; g.line(110.62, 0.0, 110.62, 1.55, { stroke: M.timber.base, lw: Math.max(1.2, 0.05 * g.px) }); g.line(110.88, 0.0, 110.88, 1.55, { stroke: M.timber.base, lw: Math.max(1.2, 0.05 * g.px) });
    if (g.px > 10) { c.beginPath(); for (i = 0; i < 6; i++) { c.moveTo(110.62, 0.15 + i * 0.25); c.lineTo(110.88, 0.15 + i * 0.25); } g.paint({ stroke: M.timber.base, lw: Math.max(1, 0.035 * g.px) }); }
    if (g.px > 30) g.line(109.25, 1.24, 110.5, 1.24, { stroke: M.timber.light || '#d9b98a', lw: 'hair' });
  });
  /* ---- clogs: wooden-soled sandals for everyone on the hot floors (tepidarium, caldarium, both sexes); people in the pools stay barefoot ---- */
  var HOT = [[78.6, 84.2], [90.0, 103.35], [122.2, 127.8], [128.5, 133.3]];
  S.people.forEach(function (p) { var at = p.o && p.o.at, x, y; if (Array.isArray(at)) { x = at[0]; y = at[1]; } else return;
    var co = p.costume; if (!co || !co.barefoot || co.child) return; if (Math.abs(y - B.FFL) > 0.06) return;
    for (var i = 0; i < HOT.length; i++) if (x > HOT[i][0] && x < HOT[i][1]) { co.shoes = '#4a3424'; co.barefoot = false; break; } });
});
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, F = B.FFL, cos = B.cos;
  /* ---- break the changing-room and tepidarium friezes: retire every third anonymous fixed bather (critic r3 #11) ---- */
  var cnt = { apod: 0, tepid: 0 }, gone = 0;
  S.people.forEach(function (p) { if (p.story || p.ctrl && p.ctrl.type === 1 || p.critter) return; var at = p.o && p.o.at; if (!Array.isArray(at)) return;
    var x = at[0], k = x > 59.8 && x < 71 ? 'apod' : x > 78.6 && x < 84.2 ? 'tepid' : null; if (!k || p.o.name || !/^(Bather|Client)$/.test(p.role || '')) return;
    if ((cnt[k]++) % 3 === 1) { p.hidden = true; p.hiddenFn = function () { return true; }; gone++; } });
  B.r3gone = gone;
  /* ---- the empty upper half of the changing room: painted frieze, lamp brackets, a towel line, swallows' nests, a high shelf with a slave on a ladder ---- */
  S.back({ z: -8, name: 'apod upper', bbox: [59.8, 0.4, 71, 6.5] }, function (g) {
    var c = g.ctx, i;
    g.rect(59.8, 3.25, 11.2, 0.22, '#a8322a'); g.rect(59.8, 3.47, 11.2, 0.04, C.stuccoSh); if (g.px > 16) { c.beginPath(); for (i = 0; i < 28; i++) { var x = 60.0 + i * 0.4; c.moveTo(x, 3.36); c.quadraticCurveTo(x + 0.1, 3.44, x + 0.2, 3.36); c.quadraticCurveTo(x + 0.3, 3.28, x + 0.4, 3.36); } g.paint({ stroke: C.ochre, lw: 'fine' }); }
    [61.5, 65.4, 69.5].forEach(function (x) { g.line(x, 2.55, x, 2.82, { stroke: C.bronzeOld, lw: 'fine' }); g.line(x - 0.12, 2.55, x + 0.12, 2.55, { stroke: C.bronzeOld, lw: 'fine' }); g.ellipse(x, 2.88, 0.13, 0.05, { fill: C.terra, stroke: INK, lw: 'hair' }); });   /* lamp brackets (lit at closing time) */
    g.rect(68.7, 2.95, 2.25, 0.07, { fill: M.timber.base, stroke: INK, lw: 'fine' }); [[68.85, '#e9dfc8'], [69.3, '#6f8f5a'], [69.75, '#b5483a'], [70.6, '#4f6f96']].forEach(function (e) { g.rrect(e[0], 3.02, 0.38, 0.18, 0.05, { fill: e[1], stroke: INK, lw: 'hair' }); });
    g.line(70.3, F, 70.75, 3.0, { stroke: M.timber.base, lw: Math.max(1, 0.05 * g.px) }); g.line(70.55, F, 71.0, 3.0, { stroke: M.timber.base, lw: Math.max(1, 0.05 * g.px) });
    if (g.px > 10) { c.beginPath(); for (i = 1; i < 10; i++) { var u = i / 10; c.moveTo(70.3 + 0.45 * u, F + (3.0 - F) * u); c.lineTo(70.55 + 0.45 * u, F + (3.0 - F) * u); } g.paint({ stroke: M.timber.base, lw: Math.max(1, 0.03 * g.px) }); }
    c.beginPath(); c.moveTo(59.8, 4.6); c.quadraticCurveTo(61.8, 4.0, 63.8, 4.6); g.paint({ stroke: '#8b7a5a', lw: 'fine' });                              /* towel line strung high across the room */
    [61.95, 67.0].forEach(function (x) { g.line(x, 6.4, x, 4.35, { stroke: C.bronzeOld, lw: 'hair' }); g.rect(x - 0.35, 4.28, 0.7, 0.05, { fill: C.bronze, stroke: INK, lw: 'hair' }); [-0.3, 0, 0.3].forEach(function (d) { g.ellipse(x + d, 4.25, 0.08, 0.035, { fill: C.terra, stroke: INK, lw: 'hair' }); }); });   /* hanging lamp-frames */
    [[60.4, '#efe9da'], [61.0, '#cfe0e6'], [62.6, '#e6c070'], [63.2, '#efe9da']].forEach(function (e) { var y = 4.6 - 0.3 * (1 - Math.pow((e[0] - 61.8) / 2.0, 2)); g.poly([e[0] - 0.2, y + 0.01, e[0] + 0.2, y + 0.01, e[0] + 0.18, y - 0.55, e[0] - 0.18, y - 0.5], { fill: e[1], stroke: INK, lw: 'hair' }); });
    [66.3, 66.75, 68.0].forEach(function (x) { g.path(function (cc) { cc.moveTo(x - 0.13, 3.25); cc.quadraticCurveTo(x - 0.12, 3.07, x, 3.06); cc.quadraticCurveTo(x + 0.12, 3.07, x + 0.13, 3.25); cc.closePath(); }, { fill: '#8f7a5e', stroke: INK, lw: 'hair' }); });   /* swallows' nests under the frieze */
  });
  S.mid({ z: 30, name: 'apod swallows', bbox: [63, 2.4, 70, 3.9], minPx: 14 }, function (g, t) {
    for (var i = 0; i < 2; i++) { var u = XS.loop(t, 5 + i, i * 0.4), x = 66.3 + 2.6 * Math.sin(u * XS.TAU + i), y = 3.0 - 0.35 * Math.abs(Math.sin(u * XS.TAU * 2)); var f = Math.sin(t * 22 + i) > 0 ? 0.08 : -0.03, d = Math.cos(u * XS.TAU + i) > 0 ? 1 : -1;
      g.poly([x - 0.12 * d, y + f, x, y, x + 0.12 * d, y + f, x + 0.04 * d, y - 0.03, x + 0.14 * d, y - 0.06], { fill: '#26242a' }); }
  });
  B.P(S, 70.62, 1.55, B.cyc([['reach', 3], ['pointUp', 2], ['reach', 2]]), cos.slave(990), 1, 'Slave on a ladder', 'Putting a regular\'s bundle up on the top shelf, out of reach of the thieves.', { z: 48 });
});
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, F = B.FFL;
  /* ---- the palaestra court surface (critic r3 #12): raked sand, the sundial on its pillar, the bowling strip with its two stone balls,
         a plane tree, a water trough, discarded tunics, a rake; soft shadows under everyone in the court ---- */
  S.back({ z: -12, name: 'pal:court surface', bbox: [18.8, -0.1, 36, 5.6] }, function (g) {
    var c = g.ctx, i, x;
    /* plane tree behind the court, its crown under the portico roof line */
    g.path(function (cc) { cc.moveTo(29.7, 0); cc.quadraticCurveTo(29.85, 1.4, 29.55, 2.6); cc.lineTo(29.9, 2.6); cc.quadraticCurveTo(30.2, 1.6, 30.25, 0); cc.closePath(); }, { fill: '#9a8a70', stroke: INK, lw: 'fine' });
    if (g.px > 12) for (i = 0; i < 6; i++) g.ellipse(29.8 + XS.hash(i, 4) * 0.3, 0.4 + i * 0.35, 0.08, 0.05, '#c9bfa6');
    [[28.4, 3.3, 1.3], [30.0, 3.7, 1.5], [31.6, 3.25, 1.2], [29.1, 2.7, 0.9], [31.0, 2.6, 0.9]].forEach(function (e) { g.circle(e[0], e[1], e[2], { fill: '#6f9a5a', stroke: '#4f7a45', lw: 'fine' }); });
    if (g.px > 10) for (i = 0; i < 14; i++) g.circle(28.0 + XS.hash(i, 8) * 4, 2.5 + XS.hash(i, 9) * 1.9, 0.22, '#7fae68');
    /* raked sand on the wrestling ground (18.8-36) */
    g.rect(18.8, 0, 17.2, 0.13, '#e2cf9e'); if (g.px > 12) { c.beginPath(); for (x = 19.0; x < 35.9; x += 0.18) { c.moveTo(x, 0.01); c.lineTo(x + 0.09, 0.12); } g.paint({ stroke: '#c9b27e', lw: 'hair' }); }
    /* sundial: hemicyclium on a pillar (the Oscan-inscribed one) */
    g.rect(19.45, 0, 0.3, 1.05, { fill: C.tuffWall, stroke: INK, lw: 'fine' }); g.rect(19.38, 1.05, 0.44, 0.06, { fill: C.marble, stroke: INK, lw: 'hair' });
    g.path(function (cc) { cc.moveTo(19.36, 1.11); cc.lineTo(19.36, 1.42); cc.lineTo(19.84, 1.42); cc.lineTo(19.84, 1.11); cc.closePath(); }, { fill: C.marble, stroke: INK, lw: 'fine' });
    g.path(function (cc) { cc.moveTo(19.42, 1.42); cc.quadraticCurveTo(19.6, 1.12, 19.78, 1.42); cc.closePath(); }, { fill: '#cfc8bb', stroke: INK, lw: 'hair' }); g.line(19.6, 1.42, 19.6, 1.52, { stroke: C.bronzeOld, lw: 'fine' });
    if (g.px > 26) { c.beginPath(); for (i = 1; i < 6; i++) { var a = Math.PI * i / 6; c.moveTo(19.6, 1.42); c.lineTo(19.6 - 0.17 * Math.cos(a), 1.42 - 0.2 * Math.sin(a)); } g.paint({ stroke: '#8d867a', lw: 'hair' }); g.rect(19.48, 0.55, 0.24, 0.22, { stroke: '#8d867a', lw: 'hair' }); }
    /* bowling strip: paved lane with its two stone balls, bigger now */
    g.rect(20.2, 0.13, 9.0, 0.05, { fill: '#a8a195', stroke: INK, lw: 'hair' }); [[22.4, 0.17], [26.9, 0.2]].forEach(function (e) { g.circle(e[0], 0.18 + e[1], e[1], { fill: '#8d8a84', stroke: INK, lw: 'fine' }); g.shade(e[0] - e[1], 0.18, e[1] * 2, e[1], 0.15); });
    /* water trough, a rake against the post, tunics dropped on the sand */
    g.rect(31.2, 0, 1.3, 0.5, { fill: C.tuffWall, stroke: INK, lw: 'fine' }); g.rect(31.28, 0.38, 1.14, 0.08, C.wCold); g.rect(31.15, 0.5, 1.4, 0.05, { fill: C.marble, stroke: INK, lw: 'hair' });
    g.line(33.2, 0, 33.55, 1.45, { stroke: M.timber.base, lw: Math.max(1, 0.04 * g.px) }); g.rect(33.4, 1.4, 0.36, 0.05, { fill: M.timber.base, stroke: INK, lw: 'hair' });
    [[21.2, '#b5483a'], [27.6, '#4f6f96'], [34.6, '#e9dfc8']].forEach(function (e) { g.path(function (cc) { cc.moveTo(e[0] - 0.3, 0.13); cc.quadraticCurveTo(e[0] - 0.2, 0.3, e[0], 0.24); cc.quadraticCurveTo(e[0] + 0.2, 0.32, e[0] + 0.32, 0.13); cc.closePath(); }, { fill: e[1], stroke: INK, lw: 'hair' }); });
  });
  var courtPeople = null;
  S.mid({ z: 40, name: 'court shadows', bbox: [18.8, -0.1, 36, 0.2], minPx: 10 }, function (g) {
    if (!courtPeople) courtPeople = S.people.filter(function (p) { return !p.critter; });
    var c = g.ctx; c.beginPath(); courtPeople.forEach(function (p) { if (p.st.hidden || p._fv === 0) return; var x = p.wx || p.st.x, y = p.wy != null ? p.wy : p.st.y; if (x < 18.9 || x > 35.9 || Math.abs(y) > 0.08) return; c.moveTo(x + 0.62, 0.035); c.ellipse(x + 0.2, 0.035, 0.42, 0.05, 0, 0, 6.3); });
    g.paint({ fill: '#7a6a48', alpha: 0.22 });
  });
});
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col;
  /* ---- shop goods (critic r3 #18): aryballoi on carrying straps, tall-necked unguentaria, glass flasks with ring handles ---- */
  B.romanGoods = function (g, x, y, w, h, rows) {
    var rh = h / rows, j, cx, i; if (rh * g.px < 7) return;
    for (j = 0; j < rows; j++) { var by = y + j * rh + 0.04; for (cx = x + 0.12, i = 0; cx < x + w - 0.1; i++) { var k = (i + j) % 3, hs = XS.hash(i, j + 3);
      if (k === 0) { g.circle(cx, by + 0.075, 0.075, { fill: ['#c99a4a', '#d8c9a8', '#8a5a2c'][(hs * 3) | 0], stroke: INK, lw: 'hair' }); g.rect(cx - 0.025, by + 0.14, 0.05, 0.05, { fill: '#c99a4a', stroke: INK, lw: 'hair' });
        if (g.px > 24) g.path(function (c) { c.moveTo(cx - 0.06, by + 0.12); c.quadraticCurveTo(cx, by + 0.32, cx + 0.06, by + 0.12); }, { stroke: '#6b4a30', lw: 'fine' }); cx += 0.22; }          /* aryballos on its strap */
      else if (k === 1) { g.path(function (c) { c.moveTo(cx - 0.05, by); c.quadraticCurveTo(cx - 0.07, by + 0.08, cx - 0.015, by + 0.12); c.lineTo(cx - 0.012, by + 0.27); c.lineTo(cx + 0.012, by + 0.27); c.lineTo(cx + 0.015, by + 0.12); c.quadraticCurveTo(cx + 0.07, by + 0.08, cx + 0.05, by); c.closePath(); }, { fill: hs > 0.5 ? '#9fc3b8' : '#b9d0d6', stroke: INK, lw: 'hair', alpha: 0.95 }); cx += 0.15; }   /* unguentarium */
      else { g.rrect(cx - 0.07, by, 0.14, 0.15, 0.04, { fill: '#a9cbd0', stroke: INK, lw: 'hair' }); g.rect(cx - 0.02, by + 0.15, 0.04, 0.06, { fill: '#a9cbd0', stroke: INK, lw: 'hair' });
        if (g.px > 24) { g.arc(cx - 0.065, by + 0.17, 0.035, Math.PI * 0.5, Math.PI * 1.5, { stroke: '#6f9fa8', lw: 'fine' }); g.arc(cx + 0.065, by + 0.17, 0.035, -Math.PI * 0.5, Math.PI * 0.5, { stroke: '#6f9fa8', lw: 'fine' }); } cx += 0.22; } } }   /* glass flask with ring handles */
  };
  /* a set of strigils: two curved bronze blades and a small oil flask hung on one ring */
  B.strigilSet = function (g, x, y) {
    g.circle(x, y, 0.06, { stroke: C.bronzeOld, lw: 'fine' });
    [-0.06, 0.06].forEach(function (d, k) { g.path(function (c) { c.moveTo(x + d * 0.5, y - 0.05); c.lineTo(x + d, y - 0.2); c.quadraticCurveTo(x + d * 1.2 + (k ? 0.14 : -0.14), y - 0.32, x + d + (k ? 0.18 : -0.18), y - 0.46); }, { stroke: C.bronze, lw: Math.max(1.2, 0.03 * g.px), cap: 'round' }); });
    g.circle(x, y - 0.16, 0.055, { fill: '#c99a4a', stroke: INK, lw: 'hair' }); g.line(x, y - 0.06, x, y - 0.11, { stroke: '#6b4a30', lw: 'hair' });
  };
  /* upstairs in the shop: the husband doing the accounts at a high desk under the window */
  K = XS.kit;
  S.back({ z: -14, name: 'shop upstairs desk', bbox: [-10.9, 3.4, -9.6, 4.6] }, function (g) { g.rect(-10.75, 3.5, 0.05, 0.9, M.timberDark.base); g.rect(-10.2, 3.5, 0.05, 0.9, M.timberDark.base); g.poly([-10.85, 4.4, -10.05, 4.4, -10.05, 4.48, -10.85, 4.55], { fill: M.timber.base, stroke: INK, lw: 'hair' }); });
  B.P(S, -10.0, 3.5, B.cyc([['write', 6, 'tablet'], ['inspect', 3]]), B.cos.tunic(995, { garmentColor: '#8b6a48' }), -1, 'Shopkeeper\'s husband', 'Doing the day\'s accounts in asses and quadrantes, the smallest coins there are.', { name: 'Hermeros the elder', z: 46 });
});
XS.part('baths', function (S) {
  /* ---- S1 Marcus is two actors (dressed / in a towel). Following him used to stick to the dressed actor while it was hidden.
         Merge them: the first actor plays the second actor's track (and costume) whenever its own is hidden; the second never draws. ---- */
  var mm = S.people.filter(function (p) { return p.name === 'Marcus Vettius Celer' && p.story; });
  if (mm.length === 2 && mm[0].ctrl.track && mm[1].ctrl.track) {
    var p1 = mm[0], p2 = mm[1], tr1 = p1.ctrl.track, tr2 = p2.ctrl.track, c1 = p1.costume, c2 = p2.costume, ev = tr1.eval;
    tr1.eval = function (tt, st) { ev.call(tr1, tt, st); if (st.hidden) { tr2.eval(tt, st); st.costume = st.hidden ? c1 : c2; } else st.costume = c1; };
    p2.hiddenFn = function () { return true; };
  }
});
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, cos = B.cos, sin = Math.sin;
  /* ---- A3 women's bell (round-2 gap): a hand-bell on a bracket in the women's corridor rings with the men's, and four women hurry in ---- */
  S.mid({ z: 30, name: 'women bell', bbox: [142.6, 1.7, 143.9, 2.9], minPx: 8 }, function (g) {
    var a = B.seq(S, 'bell'), ring = a >= 0.6 && a < 4.2;
    g.line(142.9, 2.62, 143.35, 2.62, { stroke: '#3a3d44', lw: 2 }); g.push().translate(143.3, 2.62).rotate(ring ? 0.5 * sin(g.t * 13) : 0);
    g.line(0, 0, 0, -0.06, g.ink('hair')); g.poly([-0.05, -0.06, 0.05, -0.06, 0.1, -0.24, -0.1, -0.24], { fill: C.bronze, stroke: INK, lw: 'hair' }); g.circle(0, -0.26, 0.025, INK); g.pop();
    if (ring) for (var i = 0; i < 3; i++) { var r = ((a * 2 + i / 3) % 1) * 1.2 + 0.25; g.arc(143.3, 2.45, r, -0.7, 0.8, { stroke: C.bronze, lw: 'fine', alpha: 1 - r / 1.5 }); }
  });
  for (var w = 0; w < 4; w++) (function (w) {
    S.story({ name: 'women bell ' + w, loop: false, idleHidden: true, clock: function (t, S) { var a = B.seq(S, 'bell'); return a >= 0 && a < 60 ? a : null; },
      actors: { m: { role: 'Bather', costume: w % 2 ? cos.woman(940 + w) : cos.maid(940 + w), note: 'The bell! Hurrying in while the water is hot.' } }, script: function (a) {
        a.m.at(156.5 + w * 0.6, 0, -1).hide(2 + w * 2.2).walkTo([[144.6, 0.15], [143.6, 0.15]], { speed: 1.5 }).pose('reach', 1.5, { note: 'A coin into the doorkeeper\'s bowl' }).walkTo([[141.9, 0.3], [141.3, 0.45]], { speed: 1.3 }).hide(40);
      } });
  })(w);
  /* ---- A6 rain: the stoker's boy drags a leather hide over the wood stack in the stoke pit ---- */
  S.mid({ z: 9, name: 'wood stack cover', bbox: [112.4, -1.8, 115.4, 0.1], minPx: 6 }, function (g) {
    var a = B.seq(S, 'rain'), k = a < 0 ? 0 : XS.seq(a, [[0, 0], [5, 0], [10, 1], [36, 1], [40, 0]]); if (k <= 0) return;
    var x1 = 113.6 + 1.7 * k;
    g.path(function (c) { c.moveTo(113.5, -1.0); c.lineTo(113.52, -0.24); c.quadraticCurveTo((113.52 + x1) / 2, -0.12, x1, -0.24); c.lineTo(x1 + 0.03, -0.24 - 0.7 * k); c.quadraticCurveTo(x1 - 0.1, -0.5, x1 - 0.12, -0.3); c.quadraticCurveTo((113.6 + x1) / 2, -0.22, 113.62, -0.32); c.lineTo(113.6, -1.0); c.closePath(); }, { fill: '#7a5a3a', stroke: INK, lw: 'fine' });   /* leather hide over the stack */
    if (g.px > 20) { var cc = g.ctx; cc.beginPath(); for (var i = 1; i < 5; i++) { var xx = 113.55 + (x1 - 113.55) * i / 5; cc.moveTo(xx, -0.16); cc.lineTo(xx + 0.05, -0.3); } g.paint({ stroke: '#5a3f28', lw: 'hair' }); }
  });
  B.P(S, 115.3, -1.7, function (t, S) { var a = B.seq(S, 'rain'); return a > 4 && a < 12 ? { pose: 'haul', note: 'Dragging the leather hide over the wood stack: wet wood smokes and will not draw' } : { pose: 'stand' }; }, cos.boy(948, { garmentColor: '#6b4a30' }), -1, 'Stoker\'s boy', null, { z: 10, hidden: function (t, S) { var a = B.seq(S, 'rain'); return !(a > 4 && a < 14); } });
});
