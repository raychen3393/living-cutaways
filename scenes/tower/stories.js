/* TOWER part: stories.js — S1 "The fallen minister" (Cromwell's barge, run from S.state.s1, see main.js onUpdate for the
   two holds: the sluice and the tide) with S9 "The Lieutenant's round" folded into the same clock so that the meeting at
   (74, 5.4) always happens. Times below are S1 story seconds (T.S1: wait 43, land 108, back 228, out 268, end 312). */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, PI = Math.PI, TAU = XS.TAU, CO = T.cos, clamp = XS.clamp, E = T.S1;
  function sy(x) { return T.stepY(x); }
  function gy(x) { return T.surf(x); }

  /* ---------------- the barge: bow to the east (+x) until it turns at the end ---------------- */
  function landCx() { return T.stepsWaterX(S.state.B) - 6.0; }   // keel and forefoot clear the drowned treads
  function bx(s) {
    var L = landCx(), u;
    if (s < 40) return -96 + 84 * (s / 40);
    if (s < E.wait) return -12 + 3 * ((s - 40) / 3);
    if (s < 64) return -9 + 18 * ((s - E.wait) / (64 - E.wait));
    if (s < E.land) { u = (s - 64) / (E.land - 64); return 9 + (L - 9) * (1 - (1 - u) * (1 - u)); }
    if (s < E.back) return L;
    if (s < E.out) { u = (s - E.back) / (E.out - E.back); return L + (-9 - L) * XS.smooth(u); }
    // clear of the wharf she keeps backing water out into the stream, stern first, and the ebb takes her up towards Westminster
    u = (s - E.out) / (E.end - E.out); return -9 - 87 * u * (0.55 + 0.45 * u);
  }
  function sx(s) { return 1; }   // no turn: she backs out stern first (round 2; the old squash-flip read as cardboard)
  function underWharf(s) { var x = bx(s); return x > -7 && x < 27; }   // the wharf soffit is only 1.6 m above datum: heads down, halberds laid
  T.bargeUnderWharf = function () { return underWharf(S.state.s1); };
  function rowing(s) { return s < 40 || s > E.back; }
  var F = S.frame(function (t) { var s = S.state.s1, x = bx(s); return [x, T.wl(x) + 0.03 * Math.sin(t * 0.9 + 1.3), 0.008 * Math.sin(t * 0.7)]; }, { bbox: [-104, -4, 50, 6] });
  T.bargeF = F; T.bargeX = function () { return bx(S.state.s1); };

  S.mid({ frame: F, z: 22, name: 'prisoner barge' }, function (g, t) {
    var s = S.state.s1, k = sx(s), row = rowing(s), back = s > E.back, i;
    g.push(); g.scale(Math.abs(k) < 0.08 ? 0.08 * (k < 0 ? -1 : 1) : k, 1);
    // far-side oars first (darker), then hull, tilt, near oars
    var ph = TAU * t / 2.2, a = row ? (back ? -1 : 1) * Math.sin(ph) * 0.45 : 0;
    function oar(ox, far) { var col = far ? '#6e5a3e' : '#b49466', tipx, tipy;
      if (row) { tipx = ox - 3.0 * Math.cos(0.32) * Math.cos(a); tipy = 0.66 - 2.1 * Math.sin(0.32 + Math.max(0, -a) * 0.3); }
      else { tipx = ox - 3.1; tipy = 0.42; }
      g.line(ox + 0.5, 0.86, tipx, Math.max(-0.08, tipy), { stroke: col, lwWorld: 0.07, minLw: 1 }); g.ellipse(tipx, Math.max(-0.08, tipy), 0.3, 0.07, { fill: col }); }
    for (i = 0; i < 3; i++) oar(-0.6 + i * 1.1 + 0.25, true);
    T.wherry(g, 10, { hull: '#26231f', strake: '#9a2a24', f: 0.62, d: 0.42 });
    // tilt: green-and-white striped canvas on four hoops, aft
    var x0 = -4.35, x1 = -1.65, top = 1.95;
    g.path(function (c) { c.moveTo(x0, 0.74); c.lineTo(x0, top - 0.25); c.quadraticCurveTo((x0 + x1) / 2, top + 0.12, x1, top - 0.25); c.lineTo(x1, 0.74); }, { stroke: P.ink, lw: 'fine' });
    if (g.px > 6) for (i = 0; i < 6; i++) { var u0 = x0 + i * (x1 - x0) / 6; g.rect(u0, top - 0.32, (x1 - x0) / 6, 0.28, { fill: i % 2 ? P.greenW : P.green, alpha: 0.95 }); }
    else g.rect(x0, top - 0.32, x1 - x0, 0.28, P.green);
    g.rect(x0, top - 0.34, x1 - x0, 0.3, { stroke: P.ink, lw: 'hair' });
    for (i = 0; i < 4; i++) g.line(x0 + i * 0.9, 0.74, x0 + i * 0.9, top - 0.32, { stroke: '#6b5a3e', lw: 'hair' });
    if (g.px > 10) { g.rect(x0, 0.74, x1 - x0, 0.9, { fill: P.green, alpha: 0.16 }); }
    // tiller, stern staff with the furled royal standard
    g.line(-5.05, 0.85, -4.45, 1.05, { stroke: P.oakDk, lwWorld: 0.07, minLw: 1 });
    g.line(-4.95, 0.8, -4.95, 3.0, { stroke: P.oakDk, lw: 'fine' }); g.rect(-4.93, 2.25, 0.1, 0.7, { fill: '#b3262a', stroke: P.ink, lw: 'hair' }); g.rect(-4.93, 2.45, 0.1, 0.12, '#d8b24a');
    for (i = 0; i < 3; i++) oar(-0.6 + i * 1.1, false);
    // thole pins and the stroke oar's leather loom at close zoom
    if (g.px > 40) for (i = 0; i < 3; i++) { g.rect(-0.12 + i * 1.1, 0.8, 0.04, 0.12, P.iron); g.rect(-0.7 + i * 1.1, 0.8, 0.22, 0.07, '#5a3a22'); }
    // the four halberds laid fore-and-aft along the thwarts while the yeomen sit (the wharf soffit is 1.6 m above datum)
    if (g.px > 5 && (s < E.land + 1 || s > 224)) for (i = 0; i < 4; i++) { var hy = 0.98 + i * 0.05, hx0 = -3.6 + (i % 2) * 0.4;
      g.line(hx0, hy, hx0 + 2.3, hy + 0.04, { stroke: '#8a6a44', lwWorld: 0.04, minLw: 0.8 }); if (g.px > 14) g.poly([hx0 + 2.3, hy - 0.06, hx0 + 2.62, hy + 0.04, hx0 + 2.3, hy + 0.14], { fill: '#9aa3ad', stroke: P.ink, lw: 'hair' }); }
    // boat-hook while landing
    if (s > E.land - 8 && s < E.land + 10) g.line(4.3, 1.2, 6.0, 0.3, { stroke: P.oak, lw: 'fine' });
    // wake when moving
    if (g.px > 6 && (row || (s > E.wait && s < E.land))) { g.ellipse(-5.8, 0.02, 1.0, 0.05, { fill: '#9aa88a', alpha: 0.55 }); g.ellipse(5.6, 0.02, 0.5, 0.04, { fill: '#9aa88a', alpha: 0.5 }); }
    g.pop();
  });

  /* crew: in the east layout 6 oarsmen (3 thwarts x 2), steersman, bowman; after the turn a mirrored crew of 5 */
  function crewPose(kind) {
    return function (t) {
      var s = S.state.s1, east = true;
      if (kind === 'oar') return { pose: rowing(s) ? 'row' : 'sit', facing: east ? -1 : 1 };
      if (kind === 'steer') return { pose: 'steer', facing: east ? 1 : -1 };
      if (kind === 'bow') return { pose: s > E.land - 8 && s < E.land + 10 ? 'lever' : (s > 40 && s < E.land && !underWharf(s) ? 'stand' : 'sit'), facing: east ? 1 : -1 };
    };
  }
  function crew(lx, kind, seed, west, name, note) {
    S.person({ frame: F, at: [west ? -lx : lx, 0.34], pose: crewPose(kind), costume: CO.bargeman(seed), name: name, role: kind === 'steer' ? 'Steersman of the king\'s barge' : kind === 'bow' ? 'Bowman' : 'King\'s bargeman',
      note: note || (kind === 'oar' ? 'Pulling down from Westminster on the ebb and the last of the flood' : null), z: kind === 'oar' ? 49 : 51,
      hidden: function () { return !!west; } });
  }
  [-0.85, 0.25, 1.35].forEach(function (lx, i) { crew(lx, 'oar', 600 + i, false); crew(lx + 0.28, 'oar', 610 + i, false); });
  crew(-4.75, 'steer', 620, false, 'John Pratt', 'Keeps the barge in the channel with the tiller; knows the arches of the bridge by heart');
  crew(4.25, 'bow', 621, false, null, 'Ready with the boat-hook for the ring on the water stairs');

  /* ---------------- the people of the story ---------------- */
  var ST = 0.34, BOW = 4.4, OFF = [42.6, sy(42.6)];
  var lane = [[46.5, 2.4], [56.0, 2.4], [57.4, 2.42], [66.6, 4.55], [67.2, gy(67.2)]];
  function upTo(x) { return lane.concat([[x, gy(x)]]); }
  function downFrom() { return [[67.2, gy(67.2)], [66.6, 4.55], [57.4, 2.42], [56.0, 2.4], [46.5, 2.4], OFF]; }
  var yeo = function (k) { return { costume: CO.yeoman(640 + k), role: 'Yeoman of the King\'s Guard', name: ['Richard Hawes', 'William Strete', 'Hugh Ellis', 'Thomas Peers'][k] }; };

  S.story({
    name: 'The fallen minister',
    loop: E.end,
    clock: function () { return S.state.s1; },
    actors: {
      cr: { costume: C2(), name: 'Thomas Cromwell', role: 'Earl of Essex, Lord Privy Seal: arrested this afternoon' },
      y1: yeo(0), y2: yeo(1), y3: yeo(2), y4: yeo(3),
      cap: { costume: CO.officer(650, { garmentColor: '#3a2a4a', cape: '#22242e' }), role: 'Captain of the escort', name: 'Captain of the escort' },
      w1: { costume: CO.warder(460), role: 'Tower warder' }, w2: { costume: CO.warder(461), role: 'Tower warder' },
      lt: { costume: CO.officer(660, { garmentColor: '#2a2630', cape: '#5a1f2a', chain: '#d8b24a' }), name: 'Sir Edmund Walsingham', role: 'Lieutenant of the Tower' },
      lc: { costume: CO.clerk(661), name: 'Nicholas Wolf', role: 'The Lieutenant\'s clerk' },
      ls: { costume: CO.servant(662, { garmentColor: '#5a1f2a' }), role: 'The Lieutenant\'s servant' }
    },
    script: function (a) {
      /* Cromwell: under the tilt; looks up at the hall floor he paid to have rebuilt; up to the ramp; led away west */
      a.cr.at(-2.7, ST, 1).attach(F, -2.7, ST).note('Under guard, rowed down from Westminster. He will not leave the Tower alive').until(E.land + 4, 'sit')
        .pose('stand', 1).pose('pointUp', 3, { note: 'Looking up at the timber floor of St Thomas\'s Tower: he ordered that work in 1532' })
        .walkTo(BOW - 0.6, ST, { speed: 0.8 }).until(E.land + 13).attach(null, OFF[0], OFF[1]).walkTo(43.6, sy(43.6), { speed: 0.8 }).until(125, 'stand')
        .walkTo(upTo(72.0), { speed: 0.85, note: 'Walking up Water Lane under escort' }).until(165, 'stand', { facing: 1 }).pose('listen', 15, { note: 'The warrant is read: he is committed to the Lieutenant\'s keeping' })
        .walkTo(69.4, gy(69.4), { speed: 0.9, note: 'Led away to his lodging' }).hide(E.end);
      /* the four yeomen and the captain */
      var seats = [[3.1, -1], [2.3, -1], [-1.95, 1], [-3.45, 1]], out = [75.6, 71.0, 70.2, 69.4], order = [0, 2, 1, 3];
      ['y1', 'y2', 'y3', 'y4'].forEach(function (k, i) {
        var A = a[k], sd = seats[i], go = E.land + (i === 0 ? 1 : 10 + i * 2.2);
        A.at(sd[0], ST, sd[1]).attach(F, sd[0], ST).prop('none').note('Escorting the prisoner from Westminster: halberds laid along the thwarts for the low arch of the wharf').until(E.land + 1, 'sit')
          .prop(undefined).pose('stand', 0.5).until(go - 1.6, 'stand').walkTo(BOW - 0.3, ST, { speed: 0.9 }).attach(null, OFF[0], OFF[1]).walkTo(44.2 + 0.3 * i, sy(44.2 + 0.3 * i), { speed: 0.8 }).until(125 + order[i] * 1.4, 'guard')
          .walkTo(upTo(out[i]), { speed: 0.85 }).until(180, 'attention', { facing: i === 0 ? -1 : 1 })
          .until(198 + i * 1.1, 'attention', { note: 'Waiting for the grille to be raised again' })
          .walkTo(downFrom(), { speed: 1.45, note: 'Back to the barge' }).attach(F, BOW - 0.4, ST).walkTo(sd[0], ST, { speed: 0.9 }).prop('none').until(E.end, 'sit', { facing: sd[1] });
      });
      a.cap.at(-4.0, ST, 1).attach(F, -4.0, ST).note('Carries the council\'s warrant for the Lieutenant').until(E.land + 18, 'sit')
        .walkTo(BOW - 0.3, ST, { speed: 0.9 }).attach(null, OFF[0], OFF[1]).walkTo(44.0, sy(44.0), { speed: 0.8 }).until(126, 'stand')
        .walkTo(upTo(73.0), { speed: 0.85 }).until(165, 'stand', { facing: 1 }).pose('talk', 4, { note: 'Handing over the warrant' }).until(180, 'stand')
        .until(203, 'stand').walkTo(downFrom(), { speed: 1.45 }).attach(F, BOW - 0.4, ST).walkTo(-4.0, ST, { speed: 0.9 }).until(E.end, 'sit', { facing: 1 });
      /* two warders come down four steps to receive them (the z-river pair hides during this window) */
      [a.w1, a.w2].forEach(function (A, i) {
        var hx = 44.6 + 0.8 * i;
        A.at(hx, sy(hx), -1).hide(E.land - 6).wait(2, 'guard').walkTo(42.9 + 0.75 * i, sy(42.9 + 0.75 * i), { speed: 0.7 }).until(E.land + 12, 'guard', { note: 'Receiving the prisoner on the water stairs' })
          .until(128 + i, 'guard').walkTo(46.2 + 0.4 * i, 2.4, { speed: 0.85 }).wait(4, 'guard').walkTo(hx, sy(hx), { speed: 0.9 }).until(E.land + 40, 'guard').hide(E.end);
      });
      /* S9 folded in: the Lieutenant's round with clerk and servant */
      [[a.lt, 0], [a.lc, 1.0], [a.ls, 1.8]].forEach(function (p) {
        var A = p[0], d = p[1];
        A.at(92 + d, 6.0, -1).note('At the Jewel House door').until(40, d ? 'listen' : 'talk')
          .walkTo(86 + d, 6.0).until(70, d ? 'stand' : 'talk', { note: 'Crossing the inmost ward on his round' })
          .walkTo(80.6 + d, 6.0).until(140, d === 1 ? 'write' : d ? 'stand' : 'talk', { note: 'Speaking to the carpenters at the garden wall' })
          .walkTo(74 + d, gy(74 + d), { note: 'Down the ramp to meet the barge' }).until(165, 'stand', { facing: -1 })
          .pose(d ? 'stand' : 'read', 11, { facing: -1, note: d ? null : 'Reading the council\'s warrant' }).until(180, d ? 'stand' : 'talk')
          .walkTo(69.4 + d * 0.8, gy(69.4 + d * 0.8), { speed: 0.9, note: 'Taking the prisoner to his lodging' }).until(240, 'stand', { hidden: true })
          .walkTo(88 + d, 6.0, { note: 'Back to the Coldharbour gate' }).wait(3).until(290, 'stand', { hidden: true })
          .teleport(92 + d, 6.0).until(E.end, d ? 'listen' : 'talk');
      });
    }
  });
  function C2() { return CO.courtier(670, { garmentColor: '#1e1e26', cape: '#2a2630', capeColor: '#2a2630', hat: 'tudor', hatColor: '#1e1e26', chain: '#d8b24a', bulk: 1.15, beard: false }); }
});
