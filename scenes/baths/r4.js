/* BATHS part — round 4 fixes that touch several zones (critic r4): the cistern inlet, the court clearing in the rain with
   cloaks over heads, the upper walls of both changing rooms, a second depth in the friezes, the back-street donkeys.
   Loaded after r3.js and before fx-fade.js (so the people hidden here still fade). */
XS.part('baths', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, B = S.B, C = B.col, F = B.FFL, PF = B.PF, cos = B.cos;

  /* ---- A6 / tour 11: the court gutter pipe feeds the cistern through its vault (it used to spout beside the tank) ---- */
  S.front({ z: 20, name: 'cistern inlet pipe', bbox: [19, -1.7, 22.7, -0.6] }, function (g) {
    g.poly([22.22, -1.0, 22.5, -1.0, 22.5, -1.53, 22.22, -1.53], '#3d3835');                                     /* hole cut through the vault */
    K.pipe(g, [[19.29, -0.85], [21.4, -0.9], [22.36, -0.95], [22.36, -1.5]], 0.11, { color: C.lead, every: 1.2, flanges: true });
    if (g.px > 20) g.text('from the court gutters', 20.9, -0.72, { size: 0.12, fill: '#cfc8bb', align: 'center' });
  });
  S.mid({ z: 47, name: 'cistern inlet flow', bbox: [19, -1.7, 22.7, -0.6], minPx: 8 }, function (g) { var a = B.seq(S, 'rain'); if (a < 4 || a > 33) return;
    K.pipeFlow(g, [[19.29, -0.85], [21.4, -0.9], [22.36, -0.95], [22.36, -1.5]], { speed: 2.5, color: '#dff1f6', size: 0.04 }); });

  /* ---- A6: the court really empties: every court poser and court walker slips off (fades) while it rains; the six shelter runners hold cloaks over their heads ---- */
  S.people.forEach(function (p, i) {
    if (p.story || p.critter) return; var c = p.ctrl, x0, x1, y;
    if (c.type === 0 && Array.isArray(c.at)) { x0 = x1 = c.at[0]; y = c.at[1]; }
    else if (c.type === 1 && p.o && p.o.route) { x0 = Math.min.apply(null, p.o.route.map(function (q) { return q[0]; })); x1 = Math.max.apply(null, p.o.route.map(function (q) { return q[0]; })); y = p.o.route[0][1]; }
    else return;
    if (x0 < 18.9 || x1 > 35.9 || Math.abs(y) > 0.2) return;
    var orig = p.hiddenFn, d = 3 + XS.hash(i, 41) * 4;
    p.hiddenFn = function (t, S) { var a = B.seq(S, 'rain'); if (a > d && a < 35 - XS.hash(i, 43) * 3) return true; return orig ? orig(t, S) : false; };
  });
  var shelter = S.people.filter(function (p) { return p.story && /^shelter /.test(p.story.name); }), CLOAK = ['#8b4a3a', '#6f7a4a', '#4f6f96', '#a89272', '#7a4f6a', '#5d5048'];
  S.mid({ z: 58, name: 'cloaks over heads', bbox: [15, 0, 56, 3], minPx: 8 }, function (g) { var a = B.seq(S, 'rain'); if (a < 3.2 || a > 35) return;
    shelter.forEach(function (p, k) { var s = p.st; if (s.hidden || p._fv === 0) return; var h = p.Hm * (s.scale || 1), x = s.x, y = s.y, top = y + h * (s.pose === 'cheer' ? 1.07 : 0.99), w = 0.36;
      g.path(function (cc) { cc.moveTo(x - w, top - 0.32); cc.quadraticCurveTo(x - w * 0.9, top + 0.06, x, top + 0.08); cc.quadraticCurveTo(x + w * 0.9, top + 0.06, x + w, top - 0.32); cc.lineTo(x + w * 0.75, top - 0.28); cc.quadraticCurveTo(x, top - 0.02, x - w * 0.75, top - 0.28); cc.closePath(); }, { fill: CLOAK[k % 6], stroke: INK, lw: 'fine' }); });
  });

  /* ---- the upper half of the men's changing room (critic r4 #9): a painted figure frieze, shelves of oil flasks and bundles, scratched tallies ---- */
  function painted(g, x, y, k) {        /* a small painted figure in red ochre on a cream panel: athlete, strigil-user, ball-player, boxer */
    var c = g.ctx, col = '#9a3a2a'; g.circle(x, y + 0.36, 0.035, col); g.line(x, y + 0.33, x, y + 0.18, { stroke: col, lw: Math.max(1, 0.025 * g.px) });
    c.beginPath(); c.moveTo(x, y + 0.18); c.lineTo(x - 0.06, y); c.moveTo(x, y + 0.18); c.lineTo(x + 0.06 * (k % 2 ? 1 : 0.4), y);
    var ax = [[-0.09, 0.36, 0.09, 0.22], [-0.1, 0.22, 0.1, 0.38], [0.11, 0.4, -0.07, 0.2], [-0.1, 0.28, 0.1, 0.3]][k % 4];
    c.moveTo(x, y + 0.29); c.lineTo(x + ax[0], y + ax[1]); c.moveTo(x, y + 0.29); c.lineTo(x + ax[2], y + ax[3]); g.paint({ stroke: col, lw: Math.max(1, 0.02 * g.px), cap: 'round' });
    if (k % 4 === 2) g.circle(x + 0.13, y + 0.44, 0.03, '#2f5f8a');
  }
  S.back({ z: -7, name: 'apod upper r4', bbox: [59.8, 3.5, 71, 6.6], minPx: 9 }, function (g) {
    var i, x, c = g.ctx;
    /* the frieze: cream panels framed in red and black, a figure in each, along the springing of the vault */
    g.rect(59.9, 5.45, 11.0, 0.62, '#a8322a'); g.rect(59.9, 5.45, 11.0, 0.04, '#26242a'); g.rect(59.9, 6.03, 11.0, 0.04, '#26242a');
    for (i = 0, x = 60.1; x < 70.6; x += 0.88, i++) { g.rect(x, 5.52, 0.74, 0.48, { fill: i % 3 === 1 ? '#e8d6a8' : '#efe6d0', stroke: '#26242a', lw: 'hair' }); if (g.px > 22) painted(g, x + 0.37, 5.56, i); }
    /* shelves high on the wall, left and right of the lunette: oil flasks, bundles, a basket */
    [[60.2, 63.7, 4.95], [67.3, 70.7, 4.45]].forEach(function (sh, j) { g.rect(sh[0], sh[2], sh[1] - sh[0], 0.06, { fill: M.timber.base, stroke: INK, lw: 'hair' });
      for (x = sh[0] + 0.2, i = 0; x < sh[1] - 0.15; i++) { var k = (i + j) % 4, y = sh[2] + 0.06;
        if (k === 0) { g.path(function (cc) { cc.moveTo(x - 0.06, y); cc.quadraticCurveTo(x - 0.1, y + 0.12, x - 0.02, y + 0.17); cc.lineTo(x - 0.02, y + 0.26); cc.lineTo(x + 0.02, y + 0.26); cc.lineTo(x + 0.02, y + 0.17); cc.quadraticCurveTo(x + 0.1, y + 0.12, x + 0.06, y); cc.closePath(); }, { fill: '#c99a4a', stroke: INK, lw: 'hair' }); x += 0.24; }
        else if (k === 1) { g.rrect(x - 0.18, y, 0.42, 0.2, 0.06, { fill: ['#e9dfc8', '#6f8f5a', '#b5483a', '#4f6f96'][i % 4], stroke: INK, lw: 'hair' }); x += 0.52; }
        else if (k === 2) { g.circle(x, y + 0.08, 0.08, { fill: '#a9cbd0', stroke: INK, lw: 'hair' }); g.rect(x - 0.02, y + 0.15, 0.04, 0.06, { fill: '#a9cbd0', stroke: INK, lw: 'hair' }); x += 0.24; }
        else { g.rrect(x - 0.16, y, 0.34, 0.16, 0.03, { fill: '#b59a5a', stroke: INK, lw: 'hair' }); if (g.px > 30) g.line(x - 0.14, y + 0.08, x + 0.16, y + 0.08, { stroke: '#7d6a3a', lw: 'hair' }); x += 0.44; } } });
    /* scratched tallies and a graffito by the door */
    if (g.px > 26) { c.beginPath(); for (i = 0; i < 4; i++) { var bx = 60.3 + i * 0.32; for (var k = 0; k < 4; k++) { c.moveTo(bx + k * 0.05, 3.72); c.lineTo(bx + k * 0.05, 3.9); } c.moveTo(bx - 0.03, 3.76); c.lineTo(bx + 0.19, 3.86); } g.paint({ stroke: '#7a6a5a', lw: 'hair' });
      g.text('EPAPHRA PILICREPVS NON ES', 68.6, 3.75, { size: 0.09, fill: '#7a6a5a', align: 'center' }); }
  });
  /* the high shelf has a regular's slave fetching a bundle down: reuse the ladder against it */
  S.back({ z: -6, name: 'apod high ladder', bbox: [63.6, 0.45, 64.6, 5.0], minPx: 9 }, function (g) {
    g.line(63.65, F, 64.05, 4.95, { stroke: M.timber.base, lw: Math.max(1, 0.05 * g.px) }); g.line(63.9, F, 64.3, 4.95, { stroke: M.timber.base, lw: Math.max(1, 0.05 * g.px) });
    if (g.px > 10) { var c = g.ctx; c.beginPath(); for (var i = 1; i < 15; i++) { var u = i / 15; c.moveTo(63.65 + 0.4 * u, F + (4.95 - F) * u); c.lineTo(63.9 + 0.4 * u, F + (4.95 - F) * u); } g.paint({ stroke: M.timber.base, lw: Math.max(1, 0.03 * g.px) }); }
  });
  B.P(S, 63.97, 3.0, B.cyc([['reach', 3], ['stand', 2], ['pointUp', 2]], 1), cos.slave(997, { garmentColor: '#8d6a48' }), 1, 'Slave on the high ladder', 'Fetching his master\'s good cloak down from the top shelf, where thieves cannot reach it.', { z: 47 });
  /* a lamp being trimmed: an attendant with a wick-pick at the middle lamp bracket */
  B.P(S, 65.15, F, B.cyc([['reach', 4], ['inspect', 3]]), cos.att(998), 1, 'Lamp-boy', 'Trimming the wick of the wall lamp: lamps burn all day in a windowless room.', { z: 30, scale: 0.88, prop: 'tool' });

  /* ---- the women's changing room upper wall: a painted garland band, a shelf of toilet boxes and scent flasks, a lamp on a bracket ---- */
  S.back({ z: -7, name: 'wapod upper r4', bbox: [133.9, 2.4, 141.3, 5.4], minPx: 9 }, function (g) {
    var i, x, c = g.ctx;
    g.rect(134.0, 4.35, 7.25, 0.4, '#3a5a4a'); g.rect(134.0, 4.35, 7.25, 0.03, '#26242a'); g.rect(134.0, 4.72, 7.25, 0.03, '#26242a');
    if (g.px > 18) { c.beginPath(); for (x = 134.1; x < 140.8; x += 0.5) { c.moveTo(x, 4.68); c.quadraticCurveTo(x + 0.25, 4.42, x + 0.5, 4.68); } g.paint({ stroke: '#8fae68', lw: Math.max(1, 0.03 * g.px) }); for (x = 134.35; x < 141.0; x += 0.5) { g.circle(x, 4.5, 0.035, '#c9504a'); g.circle(x + 0.06, 4.53, 0.025, '#e6c070'); } }
    g.rect(134.3, 3.55, 3.6, 0.06, { fill: M.timber.base, stroke: INK, lw: 'hair' });
    for (x = 134.5, i = 0; x < 137.8; i++) { var y = 3.61, k = i % 3;
      if (k === 0) { g.rrect(x - 0.15, y, 0.3, 0.17, 0.02, { fill: ['#c9c3ba', '#8b5a3a', '#b5a27a'][i % 3], stroke: INK, lw: 'hair' }); if (g.px > 30) g.line(x - 0.13, y + 0.12, x + 0.13, y + 0.12, { stroke: C.bronze, lw: 'hair' }); x += 0.42; }
      else if (k === 1) { g.path(function (cc) { cc.moveTo(x - 0.04, y); cc.quadraticCurveTo(x - 0.07, y + 0.08, x - 0.012, y + 0.11); cc.lineTo(x - 0.01, y + 0.24); cc.lineTo(x + 0.01, y + 0.24); cc.lineTo(x + 0.012, y + 0.11); cc.quadraticCurveTo(x + 0.07, y + 0.08, x + 0.04, y); cc.closePath(); }, { fill: i % 2 ? '#9fc3b8' : '#c9a0b8', stroke: INK, lw: 'hair' }); x += 0.18; }
      else { g.circle(x, y + 0.07, 0.07, { fill: '#e6d7b8', stroke: INK, lw: 'hair' }); x += 0.2; } }
    g.line(137.0, 2.6, 137.0, 2.85, { stroke: C.bronzeOld, lw: 'fine' }); g.line(136.88, 2.6, 137.12, 2.6, { stroke: C.bronzeOld, lw: 'fine' }); g.ellipse(137.0, 2.9, 0.12, 0.045, { fill: C.terra, stroke: INK, lw: 'hair' });
  });

  /* ---- friezes (critic r4 #10): a second depth. In the busiest rooms every third anonymous standing poser steps back:
         a little smaller and drawn behind the others; the women's changing room loses three of its fourteen ---- */
  var ROOMS = [[-16, 0, 0, 0.05], [0.6, 5.4, PF, 0.05], [59.8, 71, F, 0.05], [78.6, 84.2, F, 0.05], [133.9, 138.6, F, 0.05]], cnt = {}, wgone = 0;
  S.people.forEach(function (p, idx) { if (p.story || p.critter || p.o.name) return; var c = p.ctrl; if (c.type !== 0 || !Array.isArray(c.at)) return;
    var x = c.at[0], y = c.at[1], r = -1; ROOMS.forEach(function (R, j) { if (x > R[0] && x < R[1] && Math.abs(y - R[2]) < R[3]) r = j; }); if (r < 0) return;
    if (typeof c.pose === 'string' && /sit|crouch|sleep/.test(c.pose)) return;
    cnt[r] = (cnt[r] || 0) + 1;
    if (r === 4 && /Bather/.test(p.role) && cnt[r] % 3 === 2 && wgone < 4) { var o0 = p.hiddenFn; p.hiddenFn = function () { return true; }; wgone++; return; }
    if (cnt[r] % 3 === 0) { p.scale0 = 0.88 * (p.scale0 || 1); p.st.scale = p.scale0; p.Hm *= 0.88; p.item.z = Math.min(p.item.z, 38) - 2; c.at = [x + (XS.hash(idx, 7) - 0.5) * 0.3, y]; }
  });
  S._sort && S._sort();
  /* the two crouching bathers in the middle of the tepidarium merged into one blob: move the second 0.7 m along */
  var crouch = S.people.filter(function (p) { var c = p.ctrl; return c.type === 0 && Array.isArray(c.at) && c.at[0] > 82.2 && c.at[0] < 83.8 && !p.story && (c.pose === 'crouch' || (typeof c.pose === 'string' && c.pose.indexOf('crouch') === 0)); });
  if (crouch.length > 1) crouch.slice(1).forEach(function (p, k) { p.ctrl.at = [p.ctrl.at[0] + 0.7 * (k + 1) * (k % 2 ? -1 : 1), p.ctrl.at[1]]; });

  /* ---- back street donkeys: three different animals with different loads, drawn in front of the people walking past behind them ---- */
  var donk = S.people.filter(function (p) { return p.critter && p.role === 'Pack-donkey'; });
  var DC = [['#9a9088', 1.0, false], ['#5a4638', 0.95, true], ['#b39a78', 1.1, false]];
  donk.forEach(function (p, i) { p.item.z = 60; if (p.critterOpts) { p.critterOpts.color = DC[i][0]; p.critterOpts.h = DC[i][1]; p.critterOpts.graze = DC[i][2]; } if (p.o.critterOpts) { p.o.critterOpts.color = DC[i][0]; p.o.critterOpts.h = DC[i][1]; p.o.critterOpts.graze = DC[i][2]; } });
  S.items.mid.forEach(function (it) { if (it.name === 'panniers') it.z = 61; });
  S.people.forEach(function (p) { if (p.role === 'Donkey driver') p.item.z = 62; });
  S._sort && S._sort();
});
