/* COLOSSEUM part — Z1 the arena: the gladiator pair and referees (idle bout), the band and its water organ (M10),
   harenarii, stretcher bearers, net posts and roller on the cut (M4), the sparsio pump and sprays (M7), and the
   choreography of actions A1 "Release the beasts", A3 "The bout is decided", A4 "Sparsio!", A5 "Raise the
   mountain" (the hill itself is in mech-hypogeum.js) and A6 "Fanfare and parade". All arena motion is closed form. */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, PI = Math.PI, TAU = XS.TAU, sin = Math.sin, cos = Math.cos, CO = XS.costume, seq = XS.seq, hash = XS.hash;

  /* ---------------- state: how far the fighters have stepped aside (mountain, parade) ---------------- */
  S.state.aside = 0;
  S.onUpdate(function (t, dt) {
    var st = S.state, tg = (S.actionRunning('mountain') || st.peg > 0.01 || S.actionRunning('parade')) ? 1 : 0;
    st.aside += XS.clamp(tg - st.aside, -dt / 4, dt / 4);
  });

  /* a keyframed 1-D track [[t, x], ...] with distance walked (for the gait) and direction */
  function track(keys) {
    var D = [0], i; for (i = 1; i < keys.length; i++) D.push(D[i - 1] + Math.abs(keys[i][1] - keys[i - 1][1]));
    return {
      x: function (t) { return seq(t, keys); },
      d: function (t) { if (t <= keys[0][0]) return 0; for (i = 1; i < keys.length; i++) if (t < keys[i][0]) { var f = (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]); return D[i - 1] + Math.abs(keys[i][1] - keys[i - 1][1]) * f; } return D[D.length - 1]; },
      v: function (t) { for (i = 1; i < keys.length; i++) if (t < keys[i][0]) return (keys[i][1] - keys[i - 1][1]) / (keys[i][0] - keys[i - 1][0]); return 0; }
    };
  }
  function mover(x, v, d, still, face, extra) {
    var o = { at: [x, 0], hidden: false, facing: Math.abs(v) > 0.05 ? (v > 0 ? 1 : -1) : face };
    if (Math.abs(v) > 0.05) { o.pose = Math.abs(v) > 2.3 ? 'run' : 'walk'; o.u = d; } else o.pose = still;
    if (extra) for (var k in extra) o[k] = extra[k];
    return o;
  }

  /* ================= the gladiator pair and the two referees ================= */
  var IM = track([[0, -2.6], [4, -2.2], [5, -1.6], [6.6, -1.6], [7.6, -2.4], [8.4, -1.7], [9.6, -1.7], [10.5, -2.8], [12, -2.8], [14, -2.6]]);
  var IT = track([[0, 0.6], [4, 0.3], [5, -0.5], [6.6, -0.5], [7.6, 0.4], [8.4, -0.6], [9.6, -0.6], [10.5, 0.8], [12, 0.8], [14, 0.6]]);
  var IR = track([[0, -4.5], [9.6, -4.5], [10.5, -1.1], [12, -1.1], [13, -4.5], [14, -4.5]]);
  var BM = track([[0, -3], [2, -2], [3, -1.4], [4.5, -2.2], [6, -1.4], [7.5, -2.2], [9, -1.4], [10.5, -2], [12, -1.4], [13, -2.9], [16, -2.9], [16.8, 0.9], [40, 0.9], [47, -18], [49.5, -24], [55, -24]]);
  var BT = track([[0, 1], [2, 0.5], [3, -0.2], [4.5, 0.6], [6, -0.2], [7.5, 0.6], [9, -0.2], [10.5, 0.4], [12, -0.3], [13, 0], [16, 0.5], [16.8, 2.6], [41, 2.6], [48, 0.2], [55, 0.2]]);
  var BR = track([[0, -6], [17, -6], [18, -0.4], [40, -0.4], [42, -4.5], [55, -4.5]]);   /* r4: 1.3 m behind the victor, not inside him */
  var BJ = track([[0, 4], [38, 4], [40, 2.8], [48, 0.8], [50, 3.5], [55, 4]]);
  function fightU(u) { return (u > 5 && u < 6.6) || (u > 8.4 && u < 9.6); }
  function boutFight(a) { return (a > 2 && a < 3) || (a > 4.5 && a < 6) || (a > 7.5 && a < 9) || (a > 10.5 && a < 12) || (a > 13.5 && a < 16.8); }
  /* away: walk to the west gate and out during the beast hunt */
  function beastsAway(a, x0) { return { x: seq(a, [[0, x0], [7, 0], [72, 0], [75, x0]]), hide: a > 7.6 && a < 72 }; }

  /* two pairs take turns: the pair on the sand is actionCount('bout') % 2; during A3 the other pair walks in at t 49 */
  var PAIRN = [{ M: 'Murmillo: big shield, fish-crested helmet, short sword', T: 'Thraex: griffin crest, small square shield, curved sword', Mi: 'Murmillo, circling his opponent', Ti: 'Thraex, looking for an opening' },
    { M: 'Secutor: smooth egg-shaped helmet, so a net cannot catch on it', T: 'Retiarius: net, trident and dagger, no helmet', Mi: 'Secutor, chasing: he must close in before the net flies', Ti: 'Retiarius, keeping his distance with the trident' }];
  C.boutPair = function (S) { var n = S.actionCount('bout'); return S.actionRunning('bout') ? (n + 1) % 2 : n % 2; };
  function fighter(who, pair) {   // who: 'M' murmillo/secutor (the victor), 'T' thraex/retiarius
    pair = pair || 0; var NM = PAIRN[pair], WP = who === 'M' ? 'gladius' : pair ? 'trident' : 'cutlass', inner = fighter0(who, pair, NM);
    /* r3: the engine's 'guard' pose is a sentry with a spear: keep the fighter's own weapon in his hand */
    return function (t, S) { var o = inner(t, S); if (o && o.pose === 'guard' && o.prop === undefined) o.prop = WP; return o; };
  }
  function fighter0(who, pair, NM) {
    return function (t, S) {
      var b = C.aT(S, 'bout'), bt = C.aT(S, 'beasts'), u = XS.loop(t, 14) * 14, I = who === 'M' ? IM : IT, f0 = who === 'M' ? 1 : -1, o;
      if (C.boutPair(S) !== pair) {
        /* r4: the thraex/retiarius comes out first and swings wide, the secutor follows 1.5 s later: never inside each other */
        if (b >= 49) { var x1 = who === 'M' ? -2.6 : 0.6, te = who === 'M' ? 53.5 : 54, xe = who === 'M' ? seq(b, [[50.5, 0.2], [te, x1]]) : seq(b, [[49, 0.2], [51, 1.7], [54, 0.6]]);
          if (who === 'M' && b < 50.5) return { at: [0, 0], hidden: true, pose: 'stand' };
          return b < te ? { at: [xe, 0], facing: who === 'M' ? -1 : b < 51 ? 1 : -1, pose: 'walk', u: (b - 49) * 1.1, note: 'The next pair walks in through the gate', _in: true, hidden: false }
                        : { at: [x1, 0], facing: f0, pose: 'guard', note: who === 'M' ? NM.Mi : NM.Ti, _in: true, hidden: false }; }
        return { at: [0, 0], hidden: true, pose: 'stand' };
      }
      if (b >= 0) {
        if (who === 'M' && b >= 49.5) return { at: [-24, 0], hidden: true, pose: 'stand' };
        var Tr = who === 'M' ? BM : BT, x = Tr.x(b), v = Tr.v(b);
        if (who === 'M') {
          if (b > 12 && b < 13) return { at: [x, 0], facing: 1, pose: 'crouch', note: 'Hooked round his shield by the curved sica, he staggers back' };
          if (b >= 18 && b < 32) return { at: [x, 0], facing: -1, pose: 'attention', note: 'Waiting with the referee for the emperor’s decision' };
          if (b >= 32 && b < 40) return { at: [x, 0], facing: -1, pose: 'cheer', note: 'The victor: the senior referee lifts his arm' };
          if (b >= 40 && b < 47) return { at: [x, 0], facing: -1, pose: 'run', u: BM.d(b), prop: 'staff', propColor: '#5f8a3a', note: 'A lap of honour with the palm branch' };
          return mover(x, v, BM.d(b), boutFight(b) ? 'fight' : 'guard', 1, { note: b > 47 ? 'Off to the dressing rooms with his prize' : NM.M });
        }
        if (b >= 16 && b < 41) return { at: [x, 0], facing: -1, pose: b >= 18 && b < 30 ? 'kneel+pointUp' : 'kneel', note: b >= 18 && b < 30 ? 'Down on one knee, left index finger raised: the sign of submission' : 'He has asked for missio' };
        if (b >= 48) return { at: [0.2, 0], hidden: true, pose: 'stand' };
        return mover(x, v, BT.d(b), boutFight(b) ? 'fight' : 'guard', -1, { note: b > 41 ? 'Spared: walking out through the gate of life' : NM.T });
      }
      if (bt >= 0) { var aw = beastsAway(bt, I.x(14)); o = mover(aw.x, bt < 7 ? -Math.sign(I.x(14)) : bt > 72 ? Math.sign(I.x(14)) : 0, bt * 1.2, 'stand', f0); o.hidden = aw.hide; o.note = 'Off the sand: the morning belongs to the beast hunt'; return o; }
      var as = S.state.aside, xi = I.x(u), xa = who === 'M' ? -9 : 9.6;
      if (as > 0.001) { var x2 = XS.lerp(xi, xa, XS.smooth(as)); return { at: [x2, 0], facing: as < 0.999 ? (who === 'M' ? -1 : 1) : f0, pose: as < 0.999 ? 'walk' : 'guard', u: as * 8, note: 'Standing aside for the show' }; }
      return mover(xi, I.v(u), I.d(u), fightU(u) ? 'fight' : 'guard', f0, { note: who === 'M' ? NM.Mi : NM.Ti });
    };
  }
  /* the thraex has a shield until he loses it at t 16 of A3: two figures, one shown at a time */
  var TRAEX = 'Thraex (Thracian)';
  S.person({ name: 'Marcus Attilius', role: 'Murmillo', costume: C.cos.glad('murmillo', 11), at: [-2.6, 0], z: 52, pose: fighter('M', 0) });
  var fT = fighter('T', 0);
  S.person({ name: 'Hilarus', role: TRAEX, costume: C.cos.glad('thraex', 12), at: [0.6, 0], z: 51, pose: function (t, S) { var o = fT(t, S), b = C.aT(S, 'bout'); if (b >= 16 && !o._in) o.hidden = true; return o; } });
  var thNo = C.cos.glad('thraex', 12); thNo.shield = null;
  S.person({ name: 'Hilarus', role: TRAEX, costume: thNo, at: [0.6, 0], z: 51, prop: null, pose: function (t, S) { var o = fT(t, S), b = C.aT(S, 'bout'); if (!(b >= 16 && b < 48) || o._in) o.hidden = true; o.prop = b >= 18 ? null : undefined; return o; } });
  S.person({ name: 'Crescens', role: 'Secutor (chaser)', costume: C.cos.glad('secutor', 17), at: [-2.6, 0], z: 52, pose: fighter('M', 1) });
  S.person({ name: 'Felix', role: 'Retiarius (net-fighter)', costume: C.cos.glad('retiarius', 18), at: [0.6, 0], z: 51, pose: (function () { var f = fighter('T', 1); return function (t, S) { var o = f(t, S), b = C.aT(S, 'bout'); o.prop = b >= 18 && b < 49 ? null : 'trident'; return o; }; })() });
  S.mid({ z: 30, name: 'dropped shield', bbox: [3.5, -0.1, 5.5, 0.8], minPx: 4 }, function (g) {
    var b = C.aT(S, 'bout'); if (b < 16 || b > 48) return; var x = seq(b, [[16, 2.6], [17, 4.5]]);
    g.push().translate(x, 0.05).rotate(-0.2); g.rect(-0.3, 0, 0.6, 0.12, { fill: '#27375f', stroke: INK, lw: 'fine' }); g.pop();
    if (b > 18) g.line(2.1, 0.03, 2.8, 0.06, { stroke: '#c9c9cf', lw: 'fine' });   // the dropped sica
  });
  /* referees */
  S.person({ name: 'Aurelius', role: 'Senior referee (summa rudis)', costume: C.cos.referee(13), at: [-4.5, 0], z: 49, prop: 'staff',
    pose: function (t, S) { var b = C.aT(S, 'bout'), bt = C.aT(S, 'beasts'), u = XS.loop(t, 14) * 14, o;
      if (b >= 0) { var x = BR.x(b);
        if (b >= 18 && b < 32) return { at: [x, 0], facing: -1, pose: 'reach', prop: 'staff', note: 'Staff between them, gripping the victor’s sword arm: the fight is stopped' };
        if (b >= 32 && b < 40) return { at: [x, 0], facing: -1, pose: 'pointUp', prop: 'staff', note: 'Lifting the victor’s arm' };
        return mover(x, BR.v(b), BR.d(b), 'attention', 1, { prop: 'staff', note: 'Watching for a foul' }); }
      if (bt >= 0) { var aw = beastsAway(bt, -4.5); o = mover(aw.x, bt < 7 ? 1 : bt > 72 ? -1 : 0, bt, 'stand', 1, { prop: 'staff' }); o.hidden = aw.hide; return o; }
      var as = S.state.aside; if (as > 0.001) return { at: [XS.lerp(IR.x(u), -11, XS.smooth(as)), 0], facing: -1, pose: as < 0.999 ? 'walk' : 'attention', u: as * 9, prop: 'staff', note: 'Standing aside' };
      return mover(IR.x(u), IR.v(u), IR.d(u), u > 10.5 && u < 12 ? 'point' : 'attention', 1, { prop: 'staff', note: u > 10.5 && u < 12 ? 'Stepping in to part them' : 'Long white tunic with two purple stripes, the rudis in hand' }); } });
  S.person({ name: 'Glaucus', role: 'Second referee (secunda rudis)', costume: C.cos.referee(14), at: [3.2, 0], z: 48, prop: 'staff',
    pose: function (t, S) { var b = C.aT(S, 'bout'), bt = C.aT(S, 'beasts');
      if (b >= 0) { if (b >= 40 && b < 48) return { at: [BJ.x(b), 0], facing: -1, pose: 'walk', u: BJ.d(b), prop: 'staff', note: 'Helping the beaten thraex out' }; return mover(BJ.x(b), BJ.v(b), BJ.d(b), 'attention', -1, { prop: 'staff' }); }
      if (bt >= 0) { var aw = beastsAway(bt, 3.2), o = mover(aw.x, bt < 7 ? -1 : bt > 72 ? 1 : 0, bt, 'stand', -1, { prop: 'staff' }); o.hidden = aw.hide; return o; }
      var as = S.state.aside; if (as > 0.001) return { at: [XS.lerp(3.2, 11, XS.smooth(as)), 0], facing: 1, pose: as < 0.999 ? 'walk' : 'attention', u: as * 8, prop: 'staff' };
      return { at: [3.2 + 0.3 * sin(t * 0.4), 0], facing: -1, pose: 'attention', prop: 'staff', note: 'Second referee, ready to step in' }; } });
  /* A3: the attendant with the palm branch, purse and wreath */
  S.person({ role: 'Arena attendant', costume: CO.romanSlave(15, { garmentColor: '#efe6d0' }), at: [-24, 0], z: 47,
    pose: function (t, S) { var b = C.aT(S, 'bout'); if (b < 32 || b > 52) return { at: [-24, 0], hidden: true, pose: 'stand', prop: undefined };
      if (b < 40) return { at: [seq(b, [[32, -24], [40, 1.7]]), 0], facing: 1, pose: 'run', u: (b - 32) * 3.1, prop: 'staff', propColor: '#5f8a3a', note: 'Running out with the palm, a purse and a wreath for the victor' };
      if (b < 43) return { at: [1.7, 0], facing: -1, pose: 'reach', prop: undefined, note: 'The prizes: a palm branch, money and a wreath' };
      return { at: [seq(b, [[43, 1.7], [52, -24]]), 0], facing: -1, pose: 'walk', u: (b - 43) * 2.7, prop: undefined, note: 'Back to the service door' }; } });

  /* ================= the band (M10) ================= */
  C.bandOn = function (S, t) {
    var b = C.aT(S, 'bout'); if (b >= 0) return b < 18 ? 2 : b < 40 ? 0 : 1;
    var bt = C.aT(S, 'beasts'); if (bt >= 0) return (bt < 2.5) ? 1 : (bt > 40 && bt < 46) || bt > 72 ? 1 : 0;
    if (S.actionRunning('parade')) return 1;
    var m = C.aT(S, 'mountain'); if (m >= 24 && m < 32) return 3;   // organ alone
    return XS.loop(t, 10) < 0.6 ? 1 : 0;
  };
  var ORG = -19.0;
  S.mid({ z: 46, name: 'water organ', bbox: [-20.3, -0.05, -17.7, 2.3], minPx: 3 }, function (g, t) {
    var on = C.bandOn(S, t), rate = on === 2 ? 1 : 0.5, ph = on ? sin(t * TAU * rate) : 0, i;
    /* hexagonal base, water cistern (the pnigeus), wind chest, pipes */
    g.poly([ORG - 0.55, 0, ORG + 0.55, 0, ORG + 0.48, 0.55, ORG - 0.48, 0.55], { fill: col.marbleSh, stroke: INK, lw: 'obj' });
    g.rect(ORG - 0.4, 0.55, 0.8, 0.35, { fill: col.bronze, stroke: INK, lw: 'fine' });
    if (g.px > 10) g.rect(ORG - 0.35, 0.6, 0.7, 0.12, { fill: col.water, alpha: 0.7 });
    g.rect(ORG - 0.5, 0.9, 1.0, 0.14, { fill: col.timberDk, stroke: INK, lw: 'fine' });
    var c = g.ctx; c.beginPath();
    for (i = 0; i < 18; i++) { var x = ORG - 0.44 + i * 0.052, h = 0.4 + 0.7 * Math.abs(sin((i + 0.5) / 18 * PI)) * (1 - i * 0.012); c.rect(x, 1.04, 0.034, h); }
    g.paint({ fill: '#c79a4a', stroke: INK, lw: 'hair' });
    if (g.px > 14) g.rect(ORG - 0.5, 1.04, 1.0, 0.06, { fill: col.timber, stroke: INK, lw: 'hair' });
    /* side pump cylinders and their levers, alternating */
    [-1, 1].forEach(function (s, j) {
      var cx = ORG + s * 0.62, py = 0.25 + 0.12 * (j ? ph : -ph);
      g.rect(cx - 0.08, 0.05, 0.16, 0.6, { fill: col.bronze, stroke: INK, lw: 'fine' });
      g.line(cx, 0.65, cx, 0.65 + py * 0.3, { stroke: '#2b2a33', lw: 'fine' });
      g.line(cx, 0.75 + py * 0.3, cx + s * 0.5, 0.95 + (j ? ph : -ph) * 0.25, { stroke: col.timberDk, lw: 2 });
    });
  });
  S.back({ z: -6, name: 'organist step', bbox: [-19.4, 0, -18.6, 0.36], minPx: 5 }, function (g) { g.rect(-19.35, 0, 0.7, 0.35, { fill: col.timber, stroke: INK, lw: 'fine' }); });
  S.person({ name: 'Ctesiphon', role: 'Organist (hydraularius)', note: 'The water organ: pumped air, steadied by a water cistern, sounding bronze pipes', costume: C.cos.musician(21), at: [ORG, 0.35], facing: 1, z: 40, pose: function (t, S) { return C.bandOn(S, t) ? 'sit+type' : 'stand'; } });
  [[-1, 'Pump boy'], [1, 'Pump boy']].forEach(function (p, j) {
    S.person({ role: p[1], note: 'Works the organ’s air pump lever: thirty strokes a minute', costume: CO.romanSlave(22 + j, { child: true, build: 0.78 }), at: [ORG + p[0] * 1.05, 0], facing: -p[0], z: 47,
      pose: function (t, S) { return C.bandOn(S, t) ? { pose: 'pump', u: t * 0.5 + j * 0.5 } : 'stand'; } });
  });
  var HORNS = [[-17.2, 'cornu', 'Horn player (cornicen)'], [-16.2, 'cornu', 'Horn player (cornicen)'], [-15.2, 'tuba', 'Trumpeter (tubicen)'], [-20.7, 'lituus', 'Lituus player']];
  HORNS.forEach(function (h, j) {
    S.person({ role: h[2], note: h[1] === 'cornu' ? 'A G-shaped bronze horn 1.3 m across, braced on the shoulder' : h[1] === 'tuba' ? 'Straight bronze trumpet: it signals the start' : 'Hooked lituus', costume: C.cos.musician(25 + j), at: [h[0], 0], facing: 1, z: 48,
      pose: function (t, S) { var on = C.bandOn(S, t), bt = C.aT(S, 'beasts'); if (h[1] === 'tuba' && bt >= 0 && bt < 2.5) return 'pointUp'; return on === 1 || on === 2 ? 'aim' : 'stand'; } });
  });
  S.mid({ z: 53, name: 'horns', bbox: [-22.5, 0.5, -13.5, 2.6], minPx: 4 }, function (g, t) {
    var on = C.bandOn(S, t), bt = C.aT(S, 'beasts');
    HORNS.forEach(function (h) {
      var x = h[0], play = (on === 1 || on === 2) || (h[1] === 'tuba' && bt >= 0 && bt < 2.5), st = { stroke: col.bronze, lwWorld: 0.045, minLw: 1 };
      if (h[1] === 'cornu') {
        if (play) { g.arc(x - 0.1, 1.15, 0.55, -2.2, 2.6, st); g.line(x - 0.5, 1.35, x + 0.25, 1.62, { stroke: col.timberDk, lwWorld: 0.04, minLw: 1 }); g.ellipse(x - 0.1 + 0.55 * cos(-2.2), 1.15 + 0.55 * sin(-2.2), 0.06, 0.12, { fill: col.gilt }, 0.4); g.circle(x - 0.1 + 0.55 * cos(2.6), 1.15 + 0.55 * sin(2.6) + 0.02, 0.12, { fill: col.bronze, stroke: INK, lw: 'hair' }); }
        else g.arc(x + 0.28, 0.75, 0.42, -2.8, 2.8, st);
      } else if (h[1] === 'tuba') {
        if (play) { var a = bt >= 0 && bt < 2.5 ? 0.6 : 0.1; g.line(x + 0.15, 1.5, x + 0.15 + 1.3 * cos(a), 1.5 + 1.3 * sin(a), st); g.circle(x + 0.15 + 1.32 * cos(a), 1.5 + 1.32 * sin(a), 0.09, { fill: col.bronze, stroke: INK, lw: 'hair' }); }
        else g.line(x + 0.25, 0.3, x + 0.35, 1.5, st);
      } else { if (play) { g.line(x + 0.15, 1.5, x + 1.0, 1.55, st); g.arc(x + 1.0, 1.75, 0.2, -PI / 2, PI / 2, st); } else g.line(x + 0.25, 0.4, x + 0.3, 1.3, st); }
    });
  });

  /* ================= harenarii, stretcher bearers ================= */
  for (var hI = 0; hI < 4; hI++) (function (j) {
    var x0 = 14.5 + j * 1.6;
    S.person({ role: 'Harenarius (sand man)', costume: C.cos.haren(30 + j), at: [x0, 0], z: 44 + j,
      pose: function (t, S) { var bt = C.aT(S, 'beasts'), m = C.aT(S, 'mountain');
        if (bt > 1.5 && bt < 72.5) { var o = { at: [seq(bt, [[1.5, x0], [5, 24]]), 0], facing: 1, pose: 'walk', u: bt * 1.1, hidden: bt > 5 }; return o; }
        if (bt >= 72.5) return { at: [seq(bt, [[72.5, 24], [75, x0]]), 0], facing: -1, pose: 'run', u: bt * 3, note: 'Running out to rake over the blood and the claw marks' };
        if (m > 24 && m < 34 && j < 2) return { at: [3.2 + j * 0.6, 0], facing: -1, pose: 'shovel', note: 'Shovelling sand up to the edge of the platform' };
        if (j === 3) return { at: [x0 + 1.2 * XS.pingpong(t, 18), 0], facing: XS.loop(t, 18) < 0.5 ? 1 : -1, pose: 'walk', u: t * 0.13, carry: 'basket', note: 'Fresh sand in a basket for the dark patches' };
        return { at: [x0 + 0.4 * sin(t * 0.3 + j), 0], facing: j % 2 ? -1 : 1, pose: 'sweep', carry: undefined, note: 'Raking the sand smooth between bouts (harena is Latin for sand)' }; } });
  })(hI);
  [[3.6, 1], [5.0, -1]].forEach(function (p, j) {
    S.person({ role: 'Stretcher bearer', note: 'Waiting by the gate with a stretcher, as at every bout', costume: CO.romanSlave(36 + j, { garmentColor: '#8f8672' }), at: [p[0], 0], facing: p[1], z: 30 + j, scale: 0.92,
      pose: function (t, S) { var bt = C.aT(S, 'beasts'); return { pose: XS.loop(t + j * 3, 17) < 0.2 ? 'talk' : 'lean', hidden: bt > 8 && bt < 72 }; } });
  });
  S.back({ z: -6, name: 'stretcher', bbox: [3.6, 0, 5.1, 0.35], minPx: 5 }, function (g) { g.rect(3.75, 0.12, 1.3, 0.06, { fill: col.timber, stroke: INK, lw: 'hair' }); g.rect(3.85, 0.18, 1.1, 0.05, { fill: '#cfc3a8', stroke: INK, lw: 'hair' }); g.rect(3.85, 0, 0.06, 0.12, col.timberDk); g.rect(4.95, 0, 0.06, 0.12, col.timberDk); });
  /* little things on the sand at close zoom: a dropped sandal, a broken lead net weight, a dark damp patch */
  S.back({ z: -6, name: 'sand details', bbox: [-14, -0.02, 12, 0.1], minPx: 30 }, function (g) {
    g.ellipse(-8.2, 0.02, 0.13, 0.025, { fill: '#7a5a3a', stroke: INK, lw: 'hair' }); g.line(-8.28, 0.04, -8.1, 0.07, { stroke: '#5a3e26', lw: 'hair' });
    g.circle(10.4, 0.03, 0.03, { fill: col.lead, stroke: INK, lw: 'hair' }); g.rect(6.1, -0.02, 0.8, 0.03, { fill: col.damp });
  });

  /* ================= M4: net posts and the ivory roller on the parapet (on the cut) ================= */
  S.mid({ z: 58, name: 'net and roller', bbox: [-24.6, 4.5, 24.6, 7.3], minPx: 3 }, function (g, t) {
    var bt = C.aT(S, 'beasts'), spin = bt > 47.3 && bt < 50 ? Math.exp(-(bt - 47.3) * 1.5) : 0, ang = bt > 47.3 ? (1 - Math.exp(-(bt - 47.3) * 1.5)) / 1.5 * 12.6 : 0;
    [-1, 1].forEach(function (s) {
      var sway = s > 0 && bt > 47 && bt < 49 ? 0.05 * sin((bt - 47) * 20) * Math.exp(-(bt - 47) * 2) : 0, x = s * 24.25;
      g.line(x, 4.6, x + sway, 7.1, { stroke: col.bronze, lw: 2 });
      g.line(x + sway, 7.1, x - s * 0.5, 7.05, { stroke: col.rope, lw: 'fine' });
      if (g.px > 8) { g.line(x - s * 0.02, 7.1, x - s * 0.02, 4.85, { stroke: col.rope, lw: 'hair', dash: [2, 2] }); }
      g.circle(x, 4.73, 0.125, { fill: '#efe8d8', stroke: INK, lw: 'fine' });
      var a = s > 0 ? ang : 0; if (g.px > 14) g.line(x - 0.1 * cos(a), 4.73 - 0.1 * sin(a), x + 0.1 * cos(a), 4.73 + 0.1 * sin(a), { stroke: '#8a7a5a', lw: 'hair' });
      if (g.px > 14) g.circle(x, 4.73, 0.025, { fill: '#3b3a42' });
    });
  });

  /* ================= A1: venatores and the beasts ================= */
  /* r4: a real chase. 50.8 the lion charges Pugnax (sidestep), 55.2 it charges again, Draucus runs in with the
     fire-brand (54-57) and it backs off; 60-65 both animals are driven back up their ramps into the cages, which go down */
  var LION = [[38, [-15.7, -1.9]], [39.2, [-13.4, 0]], [40, [-9, 0]], [42, [-9.5, 0]], [46, [-10.5, 0]], [50, [-10, 0]], [50.8, [-4.3, 0]], [51.3, [-3.6, 0]],
    [53, [-7, 0]], [54.2, [-7.2, 0]], [55.2, [-3.2, 0]], [55.6, [-2.9, 0]], [57.5, [-6, 0]], [60, [-8.5, 0]], [62.5, [-11, 0]], [64, [-13.4, 0]], [65, [-15.7, -1.9]]];
  var LEO60 = 8 + 4 * cos(10 * 0.9);
  function leopardAt(a) {
    if (a < 40.5) return seq(a, [[38, [15.7, -1.9]], [39.4, [13.4, 0]], [39.8, [10, 0]], [40.5, [6, 0]]]);
    if (a < 42) return seq(a, [[40.5, [6, 0]], [42, [4, 0]]]);
    if (a < 46) return [8 - 4 * cos((a - 42) * 0.9), 0];
    if (a < 50) return seq(a, [[46, [8 - 4 * cos(3.6), 0]], [47, [22.4, 0]], [47.5, [23.0, 2.6]], [48, [22.3, 0]], [50, [12, 0]]]);
    if (a < 60) return [8 + 4 * cos((a - 50) * 0.9), 0];
    return seq(a, [[60, [LEO60, 0]], [61, [LEO60 - 0.6, 0]], [62.6, [10.5, 0]], [63.8, [13.4, 0]], [64.6, [15.7, -1.9]]]);
  }
  var lp = [0, 0], lq = [0, 0];
  S.mid({ z: 50, name: 'beasts on the sand', bbox: [-16.5, -2.2, 24, 4], minPx: 2.5 }, function (g, t) {
    var a = C.aT(S, 'beasts'); if (a < 38 || a > 65) return;
    var p = seq(a, LION), q = seq(a - 0.05, LION), mv = Math.abs(p[0] - q[0]) > 0.004;
    var roar = (a > 40 && a < 41) || (a > 56.6 && a < 57.6);
    var back = a > 55.8 && a < 60;   /* backing away from the flame: still facing the hunters */
    C.beast(g, 'lion', p[0], p[1], { facing: back ? 1 : mv ? (p[0] > q[0] ? 1 : -1) : (a > 51 && a < 56 ? -1 : 1), phase: a * (mv ? 2.2 : 0), moving: mv });
    if (roar && g.px > 8) { var fr = back ? 1 : -1; g.poly([p[0] + fr * 0.85, p[1] + 0.98, p[0] + fr * 1.05, p[1] + 1.05, p[0] + fr * 0.9, p[1] + 0.9], { fill: '#6a2a2a' }); }
    var sk = a > 50.8 && a < 51.6 ? 51.6 - a : a > 55.4 && a < 56.2 ? 56.2 - a : 0;
    if (sk > 0) { for (var i = 0; i < 6; i++) g.circle(p[0] + 0.4 + i * 0.12, 0.08 + 0.15 * hash(i, 3) * sk * 3, 0.04, { fill: col.sand, stroke: INK, lw: 'hair' }); }
    if (a < 64.6) { var L2 = leopardAt(a), L1 = leopardAt(a - 0.05), mv2 = Math.abs(L2[0] - L1[0]) > 0.003;
      C.beast(g, 'leopard', L2[0], L2[1], { facing: L2[0] >= L1[0] ? 1 : -1, phase: a * 2.6, moving: mv2 }); }
  });
  function draucusX(a) { return a < 54 ? 8 : seq(a, [[54, 8], [57, -1.8], [60, -2.6], [63.5, -9], [66, -9]]); }
  var VEN = [{ x: 4, n: 'Carpophorus', r: 'Venator (hunter), A', out: 7.5 }, { x: -4.6, n: 'Pugnax', r: 'Venator (hunter), B', out: -1.2 }, { x: 8, n: 'Draucus', r: 'Venator (hunter), C', out: -9 }];
  VEN.forEach(function (V, j) {
    /* r4: three different hunters: A with the spear and a red tunic, B with a whip as well, C with a shield and later the fire-brand;
       they walk in and out a step apart, not in lock-step */
    S.person({ name: V.n, role: V.r, costume: C.cos.hunter(40 + j), at: [24, 0], z: 54 + j, prop: 'spear',
      pose: function (t, S) {
        var a = C.aT(S, 'beasts'); if (a < 0 || a > 74.5) return { at: [24, 0], hidden: true, pose: 'stand', prop: 'spear' };
        var pr = j === 2 && a > 54 && a < 66 ? 'flame' : j === 1 && a > 57 && a < 66 ? 'whip' : 'spear';
        if (a < 7.5) { var x = seq(a, [[0, 24], [1 + j * 1.2, 24], [6 + j * 0.6, V.x]]); return { at: [x, 0], facing: -1, pose: 'walk', u: a * (1.3 + 0.12 * j) + j * 0.37, prop: pr, scale: [1, 0.96, 1.03][j], note: 'Into the arena: hunters wear no armour, only a short tunic and leg wraps' }; }
        if (a > 66) { var xb = seq(a, [[66 + j * 0.7, V.out], [73 + j * 0.7, 24]]); return { at: [xb, 0], facing: 1, pose: a < 66 + j * 0.7 ? 'stand' : 'walk', u: a * (1.25 + 0.1 * j) + j * 0.41, prop: pr, scale: [1, 0.96, 1.03][j], note: 'Back out through the service door' }; }
        if (j === 0) { var L2 = leopardAt(a), xa = a > 42 && a < 60 ? 8 + 2.4 * cos((a - 42) * 0.9 + PI) : a >= 60 ? seq(a, [[60, 8 + 2.4 * cos(18 * 0.9 + PI)], [61.5, 7.5]]) : V.x;
          return { at: [xa, 0], facing: a >= 60 ? -1 : L2[0] > xa ? 1 : -1, pose: a > 42 ? 'aim' : 'guard', prop: 'spear', note: a >= 60 ? 'Stepping back to give the leopard its way home' : 'Circling the leopard with the hunting spear (venabulum) levelled' }; }
        if (j === 1) { var xs = a < 50.3 ? V.x : a < 50.6 ? seq(a, [[50.3, V.x], [50.6, -2.6]]) : a < 54.9 ? -2.6 : seq(a, [[54.9, -2.6], [55.25, -1.2]]);
          var dodge = (a > 50.25 && a < 50.65) || (a > 54.85 && a < 55.3);
          return { at: [xs, 0], facing: -1, pose: dodge ? 'run' : a > 57 ? 'point' : 'aim', u: a * 2, prop: pr, note: a < 50.3 ? 'Spear levelled at the lion' : a < 54.8 ? 'A sidestep: the lion’s charge skids past' : a < 57 ? 'It charges again: another sidestep' : 'Cracking the whip to keep it moving' }; }
        var xc = draucusX(a), run = a > 54 && a < 57, wk = a > 60 && a < 63.5;
        return { at: [xc, 0], facing: -1, pose: run ? 'run' : wk ? 'walk' : a > 57 ? 'aim' : 'guard', u: a * (run ? 2.6 : 1.2), prop: pr, scale: 1.03, note: a > 54 ? 'Running in with a fire-brand: the lion backs off and is herded home. We do not stage a kill' : 'Waiting with the spare spear' };
      } });
  });
  /* the fire-brand is the 'flame' prop in Draucus's hand (no separate emitter, so the flame stays in his hand) */

  /* ================= A5 extras: fauns, ostriches and hares round the hill ================= */
  function hillShow(S) { var m = C.aT(S, 'mountain'); return m >= 23 && S.state.peg > 0.97 ? m + 17 : -1; }
  [[-1, 'Faun'], [1, 'Faun']].forEach(function (p, j) {
    S.person({ role: 'Boy dressed as a faun', note: 'Out of the hidden door in the hill: the cliffs crept and the wood ran', costume: CO.romanSlave(50 + j, { child: true, build: 0.72, garmentColor: '#6b4a30', top: '#6b4a30' }), at: [p[0] * 1.2, 0], z: 63,
      pose: function (t, S) { var m = hillShow(S); if (m < 0) return { hidden: true, pose: 'stand' }; if (m < 44) return { at: [p[0] * seq(m, [[40, 0.4], [44, 2.2]]), 0], facing: p[0], pose: 'crawl', u: m }; return { at: [p[0] * (2.6 + 0.6 * sin(t * 0.8 + j)), 0], facing: p[0], pose: XS.loop(t + j, 3) < 0.5 ? 'dance' : 'wave' }; } });
  });
  S.mid({ z: 62, name: 'show animals', bbox: [-10, -0.1, 10, 2.8], minPx: 3 }, function (g, t) {
    var m = hillShow(S); if (m < 0) return; var i;
    /* r3: two ostriches and three goats on separate lanes so nothing overlaps the stage hands at the hill foot */
    /* r4: each animal paces its own lane on one side of the hill, never crossing the hill's foot (-3.2..3.2) */
    var LN = [[-1, 3.6, 3.4, 0.45, 0], [1, 4.4, 3.0, 0.33, 2.2], [1, 3.4, 1.4, 0.22, 1.0], [-1, 7.6, 1.6, 0.18, 3.5], [1, 8.0, 1.8, 0.15, 5.0]];
    for (i = 0; i < 5; i++) { var L = LN[i], ang = (m - 40) * L[3] + L[4], x = L[0] * (L[1] + L[2] * (0.5 - 0.5 * cos(ang))), dx = L[0] * sin(ang);
      if (m < 40 + i * 0.5) continue; C.beast(g, i < 2 ? 'ostrich' : 'goat', x, 0, { facing: dx > 0 ? 1 : -1, phase: t * (i < 2 ? 1.4 : 1.8), moving: true }); }
  });

  /* ================= A4 sparsio: the force pump in the south podium gallery, nozzles and sprays ================= */
  C.pumpOn = function (S) { var a = C.aT(S, 'sparsio'); return a >= 0 && a < 20; };
  S.back({ z: -10, name: 'sparsio tank', bbox: [-26.4, 0, -24, 4.9], minPx: 4 }, function (g) {
    g.rect(-26.25, 0.3, 0.45, 0.8, { fill: col.lead, stroke: INK, lw: 'fine' }); g.rect(-26.2, 0.75, 0.35, 0.3, { fill: '#d9b04a', alpha: 0.6 });
    g.rect(-25.7, 0, 0.75, 0.2, { fill: col.timber, stroke: INK, lw: 'fine' });
    K.amphora(g, -25.2, 0.2, { color: col.terracotta });
    g.polyline([[-25.3, 0.6], [-24.3, 0.6], [-24.3, 4.75], [-24.05, 4.75]], { stroke: col.bronze, lw: 1.6 });     // riser inside the arena wall
    if (g.px > 10) g.text('saffron', -25.2, 0.95, { size: 0.08, fill: INK, align: 'center' });
  });
  S.mid({ z: 45, name: 'force pump', bbox: [-26.3, 0, -24.4, 1.8], minPx: 4 }, function (g, t) {
    var on = C.pumpOn(S), a = on ? 0.35 * sin(t * TAU * 40 / 60) : 0, px = -25.25, py = 1.25;
    [-1, 1].forEach(function (s, j) { var cx = px + s * 0.3, st = s * Math.sin(a) * 0.3; g.rect(cx - 0.06, 0.2, 0.12, 0.38, { fill: col.bronze, stroke: INK, lw: 'fine' }); g.line(cx, 0.58, cx, 0.58 + 0.25 - st, { stroke: '#2b2a33', lw: 'fine' }); });
    g.line(px - 0.8 * cos(a), py - 0.8 * sin(a), px + 0.8 * cos(a), py + 0.8 * sin(a), { stroke: col.timberDk, lw: 2.2 });
    g.rect(px - 0.04, 0.2, 0.08, 1.05, { fill: col.timberDk, stroke: INK, lw: 'hair' }); g.circle(px, py, 0.04, { fill: col.bronze });
  });
  [-1, 1].forEach(function (s, j) {
    S.person({ role: 'Pump slave', note: 'Two-cylinder bronze force pump of the Ctesibius type: forty strokes a minute', costume: C.cos.slave(60 + j), at: [-25.25 + s * 0.62, 0], facing: -s, z: 44, scale: 0.94,
      pose: function (t, S) { return C.pumpOn(S) ? { pose: 'pump', u: t * 0.67 + j * 0.5 } : { pose: j ? 'sitGround' : 'lean', note: 'Waiting for the order to spray' }; } });
  });
  var NOZ = [-24.05, -20.8, -16.9, -12, -6.2, 6.2, 12, 16.9, 20.8, 24.05];
  NOZ.forEach(function (x, j) {
    var s = x < 0 ? 1 : -1;
    S.emitter({ kind: 'spray', x: x, y: 4.75, rate: 30, life: 3.0, vel: [s * 2.6 + 0.7, 7.4], spread: 1.5, gravity: -4, size: 0.1, grow: 1.6, color: '#e9b82c', alpha: 0.38, wind: 0.9, minPx: 2.5, name: 'parapet rose ' + j,
      on: function (t, S) { var a = C.aT(S, 'sparsio'); return a > 2 && a < 14; } });
  });
  S.emitter({ kind: 'spray', x: -1.0, y: 0.1, rate: 40, life: 3.4, vel: [0.6, 12.5], spread: 1.6, gravity: -4.2, size: 0.1, grow: 1.8, color: '#e9b82c', alpha: 0.38, wind: 0.9, minPx: 2.5, name: 'central jet',
    on: function (t, S) { var a = C.aT(S, 'sparsio'); return a > 2 && a < 14; } });
  /* the scented mist drifting over the front rows: one translucent saffron veil, ramping up and fading */
  S.fx({ z: -6, name: 'sparsio mist', bbox: [-42, 0, 42, 20] }, function (g) {
    var a = C.aT(S, 'sparsio'); if (a < 2.5 || a > 20) return;
    var k = Math.min(1, (a - 2.5) / 3) * Math.min(1, (20 - a) / 6), c = g.ctx;
    g.push(); g.clip(function (cc) { C.bowlPath(cc, 30); cc.rect(-24, 0, 48, 14); });
    c.beginPath(); c.moveTo(-40, 15.5 + 1.2 * Math.sin(a * 0.7)); c.quadraticCurveTo(0, 19.5, 40, 15.5 + 1.2 * Math.cos(a * 0.6)); c.lineTo(40, 4); c.lineTo(-40, 4); c.closePath();
    g.paint({ fill: '#f0c34a', alpha: 0.16 * k });
    c.beginPath(); c.moveTo(-30, 10.5); c.quadraticCurveTo(0, 14 + Math.sin(a), 30, 10.5); c.lineTo(30, 3); c.lineTo(-30, 3); c.closePath();
    g.paint({ fill: '#f3cf62', alpha: 0.14 * k });
    g.pop();
  });
  S.mid({ z: 20, name: 'nozzle', bbox: [-1.3, -0.05, -0.7, 0.3], minPx: 8 }, function (g) { var a = C.aT(S, 'sparsio'); if (a >= 0 && a < 24) { g.rect(-1.06, 0, 0.12, 0.12, { fill: col.bronze, stroke: INK, lw: 'hair' }); g.rect(-0.75, 0, 0.35, 0.05, { fill: col.timber, stroke: INK, lw: 'hair' }); } });
  S.fx({ z: -20, name: 'saffron on the sand', bbox: [-24, -0.2, 24, 0.05] }, function (g) { if (S.state.tint > 0.01) g.rect(-24, -0.15, 48, 0.16, { fill: '#e8b830', alpha: 0.18 * S.state.tint }); });
  S.person({ role: 'Harenarius', note: 'Uncovering the hidden spray nozzle in the sand', costume: C.cos.haren(65), at: [-0.4, 0], z: 46, pose: function (t, S) { var a = C.aT(S, 'sparsio'); return { pose: a < 1.5 ? 'crouch' : 'stand', hidden: a < 0 || a > 16, at: [a < 1.5 ? -0.4 : seq(a, [[1.5, -0.4], [4, 3.5]]), 0], facing: a < 1.5 ? -1 : 1 }; } });

  /* ================= A6: fanfare and parade (pompa) ================= */
  var PAR = [['Lictor', 'lictor', 'staff'], ['Lictor', 'lictor', 'staff'], ['Trumpeter', 'musician', 'staff'], ['Trumpeter', 'musician', 'staff'], ['Trumpeter', 'musician', 'staff'],
    ['Bearer of the ferculum', 'slave', null, 'plank'], ['Bearer of the ferculum', 'slave', null, 'plank'], ['Bearer of the ferculum', 'slave', null, 'plank'], ['Bearer of the ferculum', 'slave', null, 'plank'],
    ['Placard bearer', 'slave', 'flag'], ['Placard bearer', 'slave', 'flag'], ['Helmet carrier', 'haren', null, 'pot'], ['Helmet carrier', 'haren', null, 'pot'], ['Palm bearer', 'haren', 'staff']];
  var PLEN = 56, PSP = 1.45;
  function parPos(a, j, out) { var d = (a - 2 - j * 0.85) * PSP; out.vis = d > 0 && d < PLEN; d = XS.clamp(d, 0, PLEN);
    if (d < 14) { out.x = -d; out.f = -1; } else if (d < 42) { out.x = -14 + (d - 14); out.f = 1; } else { out.x = 14 - (d - 42); out.f = -1; } out.d = d; return out; }
  var PP = {};
  PAR.forEach(function (p, j) {
    S.person({ role: p[0] + ' (pompa)', costume: C.cos[p[1]](70 + j), at: [0, 0], z: 34 + (j % 3), carry: p[3] || undefined, prop: p[2] || undefined, propColor: p[0] === 'Palm bearer' ? '#5f8a3a' : p[0] === 'Trumpeter' ? col.bronze : p[0] === 'Placard bearer' ? '#f1ece2' : undefined,
      pose: function (t, S) { var a = C.aT(S, 'parade'), o = parPos(a < 0 ? -1 : a, j, PP); return { at: [o.x, 0], facing: o.f, pose: 'march', u: o.d, hidden: a < 0 || !o.vis, note: 'The pompa: the procession that opens the games, presenting the pairs to the crowd' }; } });
  });
  S.mid({ z: 37, name: 'ferculum', bbox: [-16, 0, 16, 3.6], minPx: 3 }, function (g) {
    var a = C.aT(S, 'parade'); if (a < 0) return; var o = parPos(a, 6.5, PP); if (!o.vis) return;
    g.rect(o.x - 1.4, 1.55, 2.8, 0.12, { fill: col.timber, stroke: INK, lw: 'fine' });
    g.rect(o.x - 0.25, 1.67, 0.5, 0.25, { fill: col.marble, stroke: INK, lw: 'hair' });
    K.person(g, o.x, 1.92, { costume: { garment: 'robe', garmentColor: col.gilt, top: col.gilt, skin: col.gilt, hair: col.gilt, shoes: col.gilt }, pose: 'pointUp', facing: o.f, scale: 0.6, t: 0 });
  });

  /* ================= the actions ================= */
  S.action({ id: 'beasts', label: 'Release the beasts', duration: 75, cooldown: 3, desc: 'The morning venatio: capstans raise two cages, the trapdoors drop into ramps and a lion and a leopard bound onto the sand. Then the hunters drive them home.',
    camera: function (p, t) { return t < 29 ? { x: 17.5, y: -3, w: 16 } : t < 38 ? { x: 0, y: 1.5, w: 40 } : t < 63 ? { x: 1, y: 1.6, w: 32 } : t < 71 ? { x: 0, y: 1.5, w: 40 } : null; } });
  S.action({ id: 'bout', label: 'The bout is decided', duration: 55, cooldown: 3, desc: 'The loser goes down and raises a finger. The crowd shouts, the emperor decides: missio. Then the next pair walks in.',
    camera: function (p, t) { return t < 27 ? { x: -1, y: 2, w: 24 } : t < 38 ? { x: -13.5, y: 5, w: 36 } : { x: -6, y: 2.5, w: 40 }; } });
  S.action({ id: 'sparsio', label: 'Sparsio!', duration: 30, cooldown: 3, desc: 'Saffron-scented spray from the parapet and the sand, and a shower of gift tokens.',
    camera: function (p, t) { return t < 26 ? { x: 0, y: 13, w: 84 } : null; } });
  S.action({ id: 'mountain', label: 'Raise the mountain', toggle: true, desc: 'Hatches slide open and sixteen men at two capstans lift a scenery platform 5.2 m, so a 4 m hill stands on the sand. Press again to lower it.',
    camera: function (p, t) { return t < 6 ? { x: 0, y: -2.2, w: 22 } : t < 40 ? { x: 0, y: 1.2, w: 24 } : null; } });
  S.action({ id: 'parade', label: 'Fanfare and parade', duration: 50, cooldown: 3, desc: 'The pompa: lictors, trumpeters and a statue on a litter march round the arena.',
    camera: function (p, t) { if (t >= 48) return null; var o = parPos(t, 6.5, {}); return { x: XS.clamp(o.x * 0.8, -9, 9), y: 2.6, w: 30 }; } });   /* r4: follows the litter at 30 m across, not 54 */
});
