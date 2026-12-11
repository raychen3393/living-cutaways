/* BURJ part — round 2 extras: (1) the far wing W2's own L40 BMU, working the W2 glass in the background (seen beyond
   the cut, so drawn pale); (2) action 'jack': a ghost replay of the pinnacle being strand-jacked up through the spire. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, C = XS.costume, clamp = XS.clamp, sm = XS.smooth;
  function st(fill, lw) { return { fill: fill, stroke: '#7d8790', lw: lw || 'hair' }; }

  /* ===================== (1) W2 BMU at L40 (beyond the cut) ===================== */
  var yT = Y[40] + 4.1, wx40 = G.w2x(Y[40] + 0.1), PER = 600, top = Y[39] + 0.4, bot = Y[21] + 0.3, FH = Y[30] - Y[29];
  function cy(t) { var u = ((t % PER) + PER) % PER / PER; if (u < 0.8) { var d = (top - bot) * u / 0.8, k = Math.floor(d / FH), f = d / FH - k; return top - k * FH - FH * sm(clamp((f - 0.7) / 0.3, 0, 1)); } return bot + (top - bot) * sm((u - 0.8) / 0.2); }
  var CX = wx40 + 3.2;                                           // the cradle works the visible W2 face, 3 m in from its nose
  S.mid({ z: 6, name: 'W2 BMU', bbox: [wx40 - 1, bot - 1, wx40 + 7, yT + 5], minPx: 1.5 }, function (g, t) {
    var y = cy(t), px = g.px;
    g.rect(wx40 + 0.4, yT - 0.3, 2.0, 2.2, st('#dfe3e5')); g.rect(wx40 + 2.4, yT + 1.4, 2.4, 0.3, st('#dfe3e5'));                   // carriage on its track, jib slewed over the face
    g.line(CX + 0.4, yT + 1.4, CX + 0.4, y + 1.0, { stroke: '#7d8790', lw: 'hair' }); g.line(CX + 1.4, yT + 1.4, CX + 1.4, y + 1.0, { stroke: '#7d8790', lw: 'hair' });
    g.rect(CX, y, 1.8, 0.3, st('#e8d58a')); g.rect(CX, y + 0.95, 1.8, 0.07, '#e8d58a');
    if (px > 3) { var u = ((t % PER) + PER) % PER / PER; if (u < 0.8) g.rect(CX - 0.2, y + 1.1, 2.2, Math.min(top - y, FH * 2), { fill: '#e9f4f7', alpha: 0.35 }); }     // the band of glass just washed
  });

  /* the two cleaners in the W2 cradle are real (followable) people riding the cradle's frame */
  var w2fr = S.frame(function (t) { return [CX, cy(t)]; }, { bbox: [CX - 1, bot - 1, CX + 3, top + 3] });
  [[0.5, 'Window cleaner (W2 face)', 'Squeegee in one hand, the other on the cradle rail. The far wing gets washed too.', 'sponge'], [1.25, 'Window cleaner (W2 face)', 'Working the panel below his partner\'s. They talk by radio, though they are a metre apart: the wind is loud.', 'radio']].forEach(function (q, i) {
    S.person({ frame: w2fr, at: [q[0], 0.3], role: q[1], note: q[2], costume: C.construction(990 + i, { top: P.orange, hat: 'hardhat', hatColor: '#f4f1e8' }), pose: function (t) { return XS.loop(t, 6, i * 0.5) < 0.6 ? 'reach' : 'inspect'; }, facing: -1, prop: q[3], minPx: 4, z: 7 });
  });

  /* ===================== (2) action 'jack': the pinnacle strand-jacked up 89 m, ghost replay ===================== */
  var STEPS = 8, RISE = 89, MOVE = 4.5, PAUSE = 2.2, T0 = 4, DUR = T0 + STEPS * (MOVE + PAUSE) + 8, LEN = 143, JY = 640.9;
  S.action({ id: 'jack', label: 'Replay: jacking the pinnacle', desc: 'A ghost replay: the 143 m pinnacle pipe, built inside the spire, pushed up 89 m in 8 lifts by three strand jacks.', duration: DUR, cooldown: 3,
    camera: function (p, time) { return { x: 0, y: 828 - RISE * (1 - lift(time)) - 20, w: 130 }; } });   // track the rising pipe tip (tip 20 m above centre: stays in frame)
  function lift(s) { if (s < T0) return 0; var k = Math.floor((s - T0) / (MOVE + PAUSE)), f = (s - T0) - k * (MOVE + PAUSE); if (k >= STEPS) return 1; return (k + sm(clamp(f / MOVE, 0, 1))) / STEPS; }
  G.jackStep = function (s) { return Math.min(STEPS, Math.floor(Math.max(0, s - T0) / (MOVE + PAUSE)) + (s > T0 ? 1 : 0)); };
  S.fx({ z: 40, name: 'pinnacle jacking ghost', bbox: [-14, 600, 14, 835], minPx: 0.6 }, function (g, t) {
    if (!S.actionRunning('jack')) return; var s = S.actionTime('jack'), f = lift(s), tipY = 828 - RISE * (1 - f), baseY = tipY - LEN, px = g.px;
    var fade = clamp(s / 2, 0, 1) * clamp((DUR - s) / 3, 0, 1);
    /* veil the finished pinnacle above the ghost's tip so the replay reads as "not there yet" */
    var sky = (G.BGK && G.BGK[4]) || '#5a98c2'; g.rect(-1.7, tipY + 0.3, 3.4, 830.5 - tipY, { fill: sky, alpha: 0.8 * fade });
    /* the pipe, tapering 2.1 → 1.2 m */
    g.poly([-1.05, baseY, 1.05, baseY, 0.6, tipY, -0.6, tipY], { fill: '#f6c48a', stroke: '#c8372d', lw: 'obj', alpha: 0.75 * fade, dash: [6, 3] });
    /* three strand jacks on the top of the steel, strands running down to the pipe's base beam */
    for (var i = -1; i <= 1; i++) { var jx = i * 1.9; g.rect(jx - 0.35, JY, 0.7, 1.2, { fill: '#c8372d', stroke: INK, lw: 'fine', alpha: fade }); g.line(jx, JY, i * 0.9, baseY, { stroke: '#c8372d', lw: 'fine', alpha: 0.8 * fade }); }
    g.rect(-1.5, baseY - 0.4, 3, 0.4, { fill: '#59616d', stroke: INK, lw: 'fine', alpha: fade });
    var step = G.jackStep(s), label = s < T0 ? 'Pinnacle pipe assembled inside the spire' : step >= STEPS && lift(s) >= 1 ? 'Topped out: 828 m' : 'Lift ' + step + ' of 8 · +' + Math.round(RISE * f) + ' m · really ~10 m/h';
    g.text(label, 4, tipY, { px: 12, fill: '#8a1f16', align: 'left', halo: true, minPx: 0, alpha: fade });
    if (px > 3) g.text('strand jacks', 3.2, JY + 0.6, { px: 10, fill: '#8a1f16', align: 'left', halo: true, minPx: 0, alpha: fade });
    /* inset (screen-fixed, lower left): the three jacks on the L157 platform gripping the pipe, which the main camera
       cannot hold in frame while it follows the tip 100–190 m higher */
    var v = g.view, u = 1 / g.px, IW = 250, IH = 210, ix = v.x0 + 18 * u, iy = v.y0 + 18 * u, k = Math.floor(Math.max(0, s - T0) / (MOVE + PAUSE)), ph = (s - T0) - k * (MOVE + PAUSE), moving = s > T0 && k < STEPS && ph < MOVE;
    g.rrect(ix, iy, IW * u, IH * u, 6 * u, { fill: '#f6f1e6', alpha: 0.94 * fade, stroke: '#8d969c', lw: 1 });
    g.text('L157 PLATFORM · 641 m · seen close', ix + 10 * u, iy + (IH - 14) * u, { px: 10, fill: '#3d4a60', align: 'left', font: 'mono', minPx: 0, alpha: fade });
    var cx = ix + IW / 2 * u, plY = iy + 104 * u, sc = 26 * u, off = (RISE * f * 8) % 1;   // pipe marks scroll up as it rises
    g.push(); g.clip(function (c) { c.rect(ix + 2 * u, iy + 22 * u, (IW - 4) * u, (IH - 44) * u); });
    g.rect(cx - 1.05 * sc, iy, 2.1 * sc, IH * u, { fill: '#f6c48a', stroke: '#c8372d', lw: 1.2, alpha: fade });
    for (var m = -4; m < 8; m++) { var my = iy + (m + off) * 24 * u; g.line(cx - 1.05 * sc, my, cx + 1.05 * sc, my, { stroke: '#c8372d', lw: 0.6, alpha: 0.6 * fade }); }
    g.rect(ix + 8 * u, plY - 6 * u, (IW - 16) * u, 6 * u, { fill: '#59616d', stroke: INK, lw: 1, alpha: fade });            // the platform deck
    for (i = -1; i <= 1; i++) { var jx = cx + i * 72 * u, grip = moving ? '#ffd23a' : '#c8372d';
      g.rect(jx - 16 * u, plY, 32 * u, 44 * u, { fill: '#c8372d', stroke: INK, lw: 1, alpha: fade }); g.rect(jx - 10 * u, plY + 30 * u, 20 * u, 10 * u, { fill: grip, stroke: INK, lw: 0.8, alpha: fade });
      g.line(jx, plY, jx + (i === 0 ? 0 : -i * 20 * u), iy + 22 * u, { stroke: '#30363f', lw: 1.4, alpha: fade });
      for (var q = 0; q < 3; q++) g.line(jx - 6 * u + q * 6 * u, plY, jx - 6 * u + q * 6 * u + (i === 0 ? 0 : -i * 20 * u), iy + 22 * u, { stroke: '#30363f', lw: 0.6, alpha: fade }); }
    g.pop();
    g.text(s < T0 ? 'jacks ready, strands tensioned' : k >= STEPS ? 'jacks released: pinnacle bolted in place' : moving ? 'wedges GRIP · strands pull · pipe rises' : 'wedges re-grip lower down the strands', cx, iy + (IH - 34) * u, { px: 11, fill: '#8a1f16', weight: 700, halo: '#f6f1e6', minPx: 0, alpha: fade });
  });
});
