/* TOWER part: z-lower.js — fittings, mechanisms and people of the lower register.
   Detail W: the king's beasts in the Lion Tower (S7), three drawbridges, the Byward portcullis with its (reconstructed)
   counterweights, gate leaves, the bullion waggon. Section B–B: Wakefield Tower, the great hall, the kitchen (spit, crane,
   oven; S8). Detail C: the Beauchamp Tower prisoners. Drawing is in panel-local coordinates via T.pd; people use T.Wp/T.Bp/T.Cp. */
XS.part('tower', function (S) {
  var T = S.T, P = T.P, K = XS.kit, mix = XS.col.mix, PI = Math.PI, TAU = XS.TAU, CO = T.cos, clamp = XS.clamp;
  var PW = T.PW, PB = T.PB, PC = T.PC, Wp = T.Wp, Bp = T.Bp, Cp = T.Cp, wy = PW.y;
  function wr(pts) { return pts.map(function (p) { return Wp(p[0], p[1]); }); }
  function br(pts) { return pts.map(function (p) { return Bp(p[0], p[1]); }); }

  /* ================= a lion (and leopard) of our own: side view, feet at (0,0), facing +x ================= */
  T.lion = function (g, x, y, o) {
    /* round 4: a real silhouette. Body ~2.0 m nose to rump at s 1, shoulder 0.95 m: haunch, dipped back, withers, deep
       chest, tucked belly; legs with elbow / hock and broad paws; tail with a dark tuft; the male's mane as a lobed mass
       over head, neck and chest. o.leopard: slimmer, longer tail, rosettes. Poses: stand, walk, lie, rear. */
    o = o || {}; var s = o.s || 1, d = o.facing || 1, male = o.male, leo = o.leopard, col = o.color || '#c9a05a', sh = XS.col.shade(col, -0.22), dk = XS.col.shade(col, -0.45),
      t = g.t + (o.ph || 0), pose = o.pose || 'stand', jaw = o.jaw || 0, i, ink = P.ink, lie = pose === 'lie';
    g.push(); g.translate(x, y); g.scale(d * s, s * (leo ? 0.86 : 1));
    if (pose === 'rear') { g.translate(-0.6, 0); g.rotate(0.5); g.translate(0.6, 0); }
    var wk = pose === 'walk', ph = wk ? t * 1.5 : 0, dy = lie ? -0.4 : 0;
    function leg(hx, front, k, far) {   // hx: hip/shoulder x; k: phase offset
      var a = wk ? Math.sin(TAU * (ph + k)) * 0.32 : 0, lift = wk ? Math.max(0, Math.cos(TAU * (ph + k))) * 0.07 : 0, c = far ? sh : col;
      if (lie) { if (front) { g.poly([hx - 0.08, 0.3, hx + 0.1, 0.3, hx + 0.55, 0.1, hx + 0.55, 0.0, hx - 0.05, 0.02], { fill: c, stroke: ink, lw: 'hair' }); g.ellipse(hx + 0.58, 0.05, 0.1, 0.06, { fill: c, stroke: ink, lw: 'hair' }); } return; }
      var top = front ? 0.62 : 0.6, kx, ky, fx = hx + a * 0.55, fy = lift;
      if (front) { kx = hx + 0.04 + a * 0.3; ky = 0.28; } else { kx = hx - 0.14 + a * 0.25; ky = 0.3 + lift * 0.5; }
      g.poly([hx - 0.12, top, hx + 0.12, top, kx + 0.07, ky, fx + 0.06, fy + 0.07, fx - 0.05, fy + 0.07, kx - 0.07, ky], { fill: c, stroke: ink, lw: 'hair' });
      g.ellipse(fx + 0.04 * (front ? 1 : 0.5), fy + 0.045, 0.1, 0.05, { fill: c, stroke: ink, lw: 'hair' });
    }
    function tail() { var k = Math.sin(t * 1.4) * (lie ? 0.1 : 0.18), L = leo ? 1.3 : 1;
      g.path(function (c) { c.moveTo(-0.86, 0.74 + dy); c.quadraticCurveTo(-1.2 * L, 0.2 + dy * 0.2 + k, -1.38 * L, (lie ? 0.12 : 0.42) + k); }, { stroke: ink, lwWorld: 0.075, minLw: 1.4, cap: 'round' });
      g.path(function (c) { c.moveTo(-0.86, 0.74 + dy); c.quadraticCurveTo(-1.2 * L, 0.2 + dy * 0.2 + k, -1.38 * L, (lie ? 0.12 : 0.42) + k); }, { stroke: col, lwWorld: 0.05, minLw: 1, cap: 'round' });
      g.ellipse(-1.4 * L, (lie ? 0.12 : 0.43) + k, leo ? 0.04 : 0.07, leo ? 0.04 : 0.09, { fill: leo ? dk : '#4a2e14', stroke: ink, lw: 'hair' }); }
    tail();
    leg(-0.48, false, 0.5, true); leg(0.6, true, 0.0, true);
    // body
    g.path(function (c) { c.moveTo(-0.86, 0.5 + dy); c.quadraticCurveTo(-0.98, 0.84 + dy, -0.72, 0.88 + dy); c.quadraticCurveTo(-0.2, 0.76 + dy, 0.38, 0.9 + dy);
      c.quadraticCurveTo(0.72, 0.98 + dy, 0.8, 0.74 + dy); c.quadraticCurveTo(0.84, 0.44 + dy, 0.52, 0.36 + dy); c.quadraticCurveTo(0.05, 0.4 + dy, -0.42, 0.46 + dy); c.quadraticCurveTo(-0.8, 0.34 + dy, -0.86, 0.5 + dy); c.closePath(); },
      { fill: col, stroke: ink, lw: 'fine' });
    if (g.px * s > 30) { g.path(function (c) { c.moveTo(-0.7, 0.56 + dy); c.quadraticCurveTo(-0.62, 0.8 + dy, -0.4, 0.74 + dy); }, { stroke: sh, lw: 'hair' });   // haunch line
      g.path(function (c) { c.moveTo(0.3, 0.42 + dy); c.quadraticCurveTo(0.0, 0.46 + dy, -0.3, 0.5 + dy); }, { stroke: sh, lw: 'hair' }); }
    if (lie) g.ellipse(-0.55, 0.3, 0.32, 0.22, { fill: col, stroke: ink, lw: 'hair' });   // folded haunch
    if (leo && g.px * s > 10) { var rs = [[-0.6, 0.7], [-0.4, 0.62], [-0.15, 0.72], [0.05, 0.6], [0.25, 0.74], [0.45, 0.66], [-0.3, 0.52], [0.15, 0.48], [-0.65, 0.55], [0.55, 0.8]];
      rs.forEach(function (q) { g.circle(q[0], q[1] + dy, 0.045, { stroke: dk, lwWorld: 0.02, minLw: 0.7 }); }); }
    leg(-0.62, false, 0.0, false); leg(0.46, true, 0.5, false);
    // head (and the male's mane behind it)
    var hx = 0.86, hy = (lie ? 0.62 : 0.96) + (pose === 'rear' ? 0.02 : 0);
    if (male) { g.path(function (c) { var n = 18, k; for (k = 0; k < n; k++) { var an = k * TAU / n, r = (k % 2 ? 0.34 : 0.43) * (an > 3.6 && an < 5.6 ? 1.25 : 1); var px = hx - 0.1 + Math.cos(an) * r, py = hy - 0.1 + Math.sin(an) * r; if (!k) c.moveTo(px, py); else c.lineTo(px, py); } c.closePath(); }, { fill: '#7a4a1e', stroke: ink, lw: 'hair' });
      if (g.px * s > 30) for (var mk = 0; mk < 7; mk++) { var ma = 1.2 + mk * 0.62; g.line(hx - 0.1 + Math.cos(ma) * 0.2, hy - 0.1 + Math.sin(ma) * 0.2, hx - 0.1 + Math.cos(ma) * 0.38, hy - 0.1 + Math.sin(ma) * 0.38, { stroke: '#4a2e14', lw: 'hair' }); } }
    g.ellipse(hx + 0.02, hy, leo ? 0.13 : 0.17, leo ? 0.12 : 0.15, { fill: col, stroke: ink, lw: 'hair' });
    g.poly([hx + 0.08, hy + 0.05, hx + 0.3, hy - 0.01, hx + 0.31, hy - 0.08, hx + 0.08, hy - 0.12], { fill: col, stroke: ink, lw: 'hair' });   // muzzle
    g.circle(hx + 0.3, hy - 0.03, 0.03, dk);
    if (jaw > 0) g.poly([hx + 0.08, hy - 0.12, hx + 0.28, hy - 0.1, hx + 0.26, hy - 0.12 - jaw * 0.2, hx + 0.06, hy - 0.16 - jaw * 0.08], { fill: '#8a2a2a', stroke: ink, lw: 'hair' });
    g.sector(hx - 0.07, hy + 0.13, 0.05, 0, Math.PI, { fill: male ? '#7a4a1e' : col, stroke: ink, lw: 'hair' });   // ear
    g.circle(hx + 0.12, hy + 0.04, 0.022, T.lit() ? '#e8f060' : ink);
    g.pop();
  };

  /* ================= DETAIL W: the Lion Tower ================= */
  T.s7 = function (t) { return XS.loop(t, 100) * 100; };
  T.hatchA = function (t) { var c = T.s7(t); return c > 20 && c < 23 ? (c - 20) / 3 : c >= 23 && c < 40 ? 1 : c >= 40 && c < 43 ? 1 - (c - 40) / 3 : 0; };   // den A floor trap shut 0..1
  T.pd('mid', 'W', { z: 20, name: 'W beasts', bbox: [15, 2.4, 39, 7.6] }, function (g, t) {
    var c = T.s7(t), roar = S.actionRunning('salute') && (function () { var a = S.actionTime('salute'); return [12, 20, 28].some(function (q) { return a > q && a < q + 2; }); })();
    // den A: the male below; lioness 1 in the loft, shut in during feeding; den B: lioness 2 below, leopard in the loft
    var mx, mp = 'walk', md = 1; if (c > 28 && c < 34) { mx = 19.0; mp = 'rear'; } else if (c > 24 && c < 40) { mx = 18.8; mp = 'stand'; } else { var u = XS.pingpong(t, 14); mx = 17.7 + u * 1.4; md = XS.loop(t, 14) < 0.5 ? 1 : -1; if (XS.loop(t, 40) > 0.6) mp = 'lie'; }
    T.lion(g, mx, wy + 0.05, { male: true, facing: mp === 'rear' ? 1 : md, pose: mp, jaw: roar || (c > 29 && c < 31) ? 0.9 : (XS.loop(t, 23) < 0.06 ? 0.6 : 0), s: 0.95 });
    T.lion(g, c > 43 && c < 52 ? 18.6 : 18.0, wy + 2.3 + 0.12, { facing: -1, pose: c > 43 && c < 52 ? 'stand' : 'lie', s: 0.85, color: '#c9a868' });
    if (c > 46 && c < 60) { g.ellipse(17.0, wy + 0.1, 0.3, 0.1, '#8a2a2a'); }
    T.lion(g, 34.9 + XS.pingpong(t + 30, 18) * 1.7, wy + 0.05, { facing: XS.loop(t + 30, 18) < 0.5 ? 1 : -1, pose: XS.loop(t, 50) > 0.7 ? 'lie' : 'walk', jaw: roar ? 0.9 : 0, s: 0.85, color: '#c9a868', ph: 3 });
    T.lion(g, 35.4 + XS.pingpong(t + 11, 16) * 0.9, wy + 2.42, { facing: XS.loop(t + 11, 16) < 0.5 ? 1 : -1, pose: XS.loop(t + 5, 45) > 0.55 ? 'lie' : 'walk', leopard: true, s: 0.62, color: '#d8b05a', ph: 7 });   // the leopard pacing its loft
    // the eagle on its perch in the court (eagles are recorded here by 1598; its presence in 1540 is a guess)
    g.line(30.6, wy + 0.3, 30.6, wy + 1.4, { stroke: P.oak, lw: 'fine' }); g.line(30.3, wy + 1.4, 30.9, wy + 1.4, { stroke: P.oak, lw: 'fine' }); g.ellipse(30.6, wy + 1.7, 0.18, 0.28, { fill: '#5a3a24', stroke: P.ink, lw: 'hair' }); g.circle(30.68, wy + 2.02, 0.09, '#e6dcc0'); g.poly([30.76, wy + 2.02, 30.86, wy + 1.98, 30.76, wy + 1.96], '#d8b24a');
    if (g.px > 20) { g.line(16.8, wy + 0.04, 17.1, wy + 0.06, { stroke: '#f0ede0', lw: 1.5 }); g.circle(16.8, wy + 0.04, 0.03, '#f0ede0'); }
  });
  T.pd('mid', 'W', { z: 26, name: 'W den bars + hatches', bbox: [15.5, 2.4, 38.6, 7.6] }, function (g, t) {
    PW.dens.forEach(function (d, k) { var c = g.ctx, x; c.beginPath(); for (x = d[0] + 0.15; x < d[1]; x += 0.26) { c.moveTo(x, wy); c.lineTo(x, wy + 2.3); c.moveTo(x, wy + 2.44); c.lineTo(x, wy + 4.7); } c.moveTo(d[0], wy + 1.2); c.lineTo(d[1], wy + 1.2); c.moveTo(d[0], wy + 3.6); c.lineTo(d[1], wy + 3.6); g.paint({ stroke: '#1c1e22', lwWorld: 0.045, minLw: 1 });   // round 4: heavy iron bars in front of both storeys
      if (g.px > 30) { c.beginPath(); for (x = d[0] + 0.165; x < d[1]; x += 0.26) { c.moveTo(x, wy); c.lineTo(x, wy + 2.3); c.moveTo(x, wy + 2.44); c.lineTo(x, wy + 4.7); } g.paint({ stroke: '#6a6e76', lw: 'hair' }); } g.rect(d[0], wy + 2.2, d[1] - d[0], 0.14, { fill: P.oak, stroke: P.ink, lw: 'hair' });
      var hv = k === 0 ? T.hatchA(t) : 0; g.rect(d[0] + 0.4, wy + 2.3 - 0.06, 1.1 * hv + 0.02, 0.1, { fill: P.oakDk, stroke: P.ink, lw: 'hair' });
      g.line(d[0] + 0.4 + 1.1 * hv, wy + 2.3, d[0] + 1.2, wy + 4.85, { stroke: '#b89a6a', lw: 'hair' }); g.circle(d[0] + 1.2, wy + 4.95, 0.1, { fill: P.oak, stroke: P.ink, lw: 'hair' });
      g.rect(d[1] - 0.5, wy + 0.5, 0.4, 0.3, '#1c1814'); });   // feeding slot
    // the drinking trough and butcher's block with sheep quarters
    g.rect(21.0, wy, 1.0, 0.35, { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); g.rect(27.0, wy, 0.5, 0.7, { fill: '#7a5a3c', stroke: P.ink, lw: 'hair' }); if (T.s7(t) < 30) { g.ellipse(27.25, wy + 0.8, 0.22, 0.1, { fill: '#b84a3a', stroke: P.ink, lw: 'hair' }); }
  });
  /* S7 — Feeding the king's lions */
  S.story({ name: 'S7 feeding the lions', loop: 100,
    actors: { bb: { role: "Butcher's boy", costume: CO.labourer(900, { child: true, build: 0.8 }) }, k1: { name: 'John Bradley', role: 'Under-keeper of the lions', costume: CO.labourer(901, { garment: 'tunic', garmentColor: '#6b4a30', hat: 'cap' }) }, k2: { role: 'Under-keeper of the lions', costume: CO.labourer(902, { garment: 'tunic', garmentColor: '#5a4026' }) },
              gent: { role: 'A gentleman visitor', costume: CO.courtier(903) }, kp: { name: 'Master Robert Wyatt', role: "Deputy to the Keeper of the King's Lions and Leopards", costume: CO.officer(904) } },
    script: function (a) {
      a.bb.at.apply(a.bb, Wp(3, wy).concat([1])).note('Barrowing two sheep quarters in through the Lion Gate: the lions are fed meat by the day').carry('box').walkTo(Wp(26.6, wy), { speed: 0.9, gait: 'push' }).carry(null).pose('reach', 3).wait(60, 'stand', { note: 'Watching the feeding from a safe distance' }).walkTo(Wp(3, wy), { speed: 1.2, gait: 'push' });
      a.k1.at.apply(a.k1, Wp(17.6, wy + 4.92).concat([1])).wait(20, 'lean').note('Hauling the hatch rope: the lioness is shut up in the loft').pose('haul', 3).wait(17, 'lean', { note: 'Holding the hatch shut' }).note('Letting the hatch up again').pose('haul', 3).wait(57, 'lean');
      a.k2.at.apply(a.k2, Wp(24.0, wy).concat([-1])).wait(23, 'stand').carry('box').walkTo(Wp(20.9, wy), { speed: 0.9 }).note('Forking the meat through the feeding slot').carry(null).pose('reach', 5, { facing: -1, prop: 'trident' }).note('Stepping back from the bars as the old lion rears').walkTo(Wp(22.4, wy)).wait(66, 'stand', { prop: 'trident' });
      a.gent.at.apply(a.gent, Wp(28.2, wy + 0.3).concat([-1])).wait(30, 'point').note('Giving the keeper a coin for the sight (admission fees are recorded later; this is a tip)').walkTo(Wp(26.0, wy)).pose('reach', 3).walkTo(Wp(28.2, wy + 0.3)).wait(63, 'stand');
      a.kp.at.apply(a.kp, Wp(25.2, wy).concat([1])).wait(34, 'talk').pose('reach', 3, { note: 'Pocketing the gentleman\'s coin' }).wait(63, 'talk');
    } });
  [[29.0, 'stand', 'His wife', CO.lady(905)], [29.8, 'cheer', 'Child', CO.child(906)], [30.2, 'stand', 'Child', CO.child(907)], [31.4, 'listen', 'Servant', CO.servant(908)]].forEach(function (v, i) {
    S.person({ hidden: function () { return T.nightOff(); }, at: Wp(v[0], wy + 0.3), pose: function (t) { var c = T.s7(t); return i && i < 3 && c > 28 && c < 32 ? { pose: 'run', u: t, facing: 1 } : { pose: v[1], facing: -1 }; }, costume: v[3], role: v[2], note: i && i < 3 ? 'On the viewing step: they jump back when the lion rears' : 'Visiting the king\'s beasts' });
  });
  S.person({ at: Wp(36.0, wy + 4.92), pose: 'lean', facing: -1, costume: CO.labourer(909), role: 'Keeper\'s man', note: 'Watching the leopard from the gallery' });
  S.person({ at: Wp(4.6, wy), pose: 'guard', facing: 1, costume: CO.warder(910), role: 'Porter of the Lion Gate' });
  S.person({ at: Wp(10.0, wy), pose: 'stand', facing: -1, costume: CO.warder(911), role: 'Porter of the Lion Gate', note: 'Collecting the toll from carts' });
  S.person({ at: Wp(1.2, wy), critter: 'dog', facing: 1, pose: 'stand', role: 'Dog', note: 'Kept well away from the lions' });

  S.eachPerson(function (p) { if (p.role === 'A gentleman visitor') p.hidden = function () { return T.nightOff(); }; });   // round 4: no sightseers at the dens after dark
  /* round 4: the Lion Tower court takes the dusk tint during "Lock up for the night" (it stayed daylit before) */
  T.pd('fx', 'W', { z: 4, name: 'W lion court dusk', bbox: [12.8, 2.4, 41.2, 10.6] }, function (g) { var d = S.state.dusk; if (d < 0.05) return; g.rect(13, wy, 28, PW.ltTop - wy + 1.0, { fill: '#1c2448', alpha: 0.5 * d }); });
  /* ================= DETAIL W: drawbridges, portcullises, gate leaves ================= */
  T.dbAng = function (i) { return Math.max(S.state.db, S.state.dbN[i || 0]) * 78 * PI / 180; };
  T.pd('mid', 'W', { z: 30, name: 'W drawbridges', bbox: [1, -4.6, 104, 9] }, function (g, t) {
    var lv = S.state.B, i;
    // water in the pits and under the bridge (the moat follows the river through the sluices)
    [[7.5, 13], [45, 50], [61, 92]].forEach(function (p) { g.rect(p[0], -3.8, p[1] - p[0], lv + 3.8, { fill: P.moat, alpha: 0.9 }); g.line(p[0], lv, p[1], lv, { stroke: P.moatHi, lw: 'fine' }); });
    PW.db.forEach(function (d, di) {
      var th = T.dbAng(di), hx = d.h, dir = d.dir, L = PW.dbL, tx = hx + dir * L * Math.cos(th), ty = wy + L * Math.sin(th);
      K.bar(g, [[hx, wy - 0.12], [tx, ty - 0.12]], 0.25, P.oak, { hi: false });
      if (g.px > 10) for (i = 1; i < 6; i++) { var u = i / 6; g.line(hx + (tx - hx) * u, wy - 0.12 + (ty - wy) * u - 0.12, hx + (tx - hx) * u, wy - 0.12 + (ty - wy) * u + 0.12, { stroke: P.oakDk, lw: 'hair' }); }
      var sx = hx - dir * 0.4, sy = 7.4; g.line(sx, sy, tx, ty, { stroke: P.iron, lw: g.px > 14 ? 'fine' : 'hair', dash: g.px > 25 ? [3, 1.5] : null });
      if (th > 0.1 && th < 1.3 && g.px > 8) for (i = 0; i < 3; i++) { var dy = XS.loop(t * 1.3 + i * 0.33, 1) * 3; g.circle(hx + dir * (1.5 + i * 1.4) * Math.cos(th), wy + (1.5 + i * 1.4) * Math.sin(th) - 0.2 - dy, 0.03, '#8fb0c0'); }
    });
    // the bullion waggon's horses are drawn as people; the waggon itself
    var wx = T.wagW(t); if (wx > -1) K.cart(g, wx - 3.0, wy, { load: 'crates', w: 2.8, h: 0.8, r: 0.62, facing: 1, roll: wx / 0.62 });
  });
  /* portcullis grilles edge-on in their grooves (Middle and Byward) and the Byward gate leaves */
  T.pd('mid', 'W', { z: 32, name: 'W grilles + leaves', bbox: [50, 2.4, 104, 12] }, function (g, t) {
    var st = S.state, drop = 4.4 * (1 - st.pcW);
    [[PW.mtPc, 0], [PW.bwPc, 1]].forEach(function (p) { var x0 = p[0] + 0.1, y0 = wy + 4.4 - drop, h = 4.7, i; g.rect(x0, y0, 0.14, h, { fill: '#5a4026', stroke: P.ink, lw: 'fine' }); if (g.px > 10) { for (i = 0; i < 8; i++) g.line(x0 - 0.02, y0 + 0.3 + i * 0.6, x0 + 0.16, y0 + 0.3 + i * 0.6, { stroke: P.iron, lw: 'fine' }); g.poly([x0, y0, x0 + 0.07, y0 - 0.22, x0 + 0.14, y0], { fill: P.iron, stroke: P.ink, lw: 'hair' }); }
      if (p[1] && st.pcWV < -2 && y0 < wy + 0.8) { for (i = 0; i < 5; i++) g.circle(x0 - 0.8 + i * 0.4, wy + 0.2 + (i % 2) * 0.2, 0.3, { fill: '#d9d2bc', alpha: 0.5 }); } });
    // gate leaves: folded against the far (north) passage wall when open (face-on), edge-on when shut
    [[55.0, 1.7, 1], [95.0, 1.7, 2], [4.0, 1.5, 0]].forEach(function (lf) { var w = Math.max(0.12, lf[1] * (1 - Math.max(st.gl, st.glN[lf[2]]))); g.rect(lf[0], wy, w, 3.2, { fill: '#6b4a30', stroke: P.ink, lw: 'fine' }); if (w > 0.6 && g.px > 10) for (var r = 0; r < 4; r++) for (var q = 0; q < 3; q++) g.circle(lf[0] + 0.25 + q * (w - 0.5) / 2, wy + 0.4 + r * 0.8, 0.03, P.iron); });
    // Byward windlasses in the first-floor room: portcullis barrel and the drawbridge drum
    var a1 = st.pcW * 4.7 * TAU, a2 = Math.max(st.db, st.dbN[2]) * 3 * TAU;
    g.rect(PW.wlX - 0.7, PW.bwF, 0.15, 1.3, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(PW.wlX + 0.55, PW.bwF, 0.15, 1.3, { fill: P.oak, stroke: P.ink, lw: 'hair' });
    K.winch(g, PW.wlX, PW.wlY, 0.16, a1, { color: '#c9ab78' }); for (var i = 0; i < 4; i++) { var q = a1 + i * PI / 2; g.line(PW.wlX, PW.wlY, PW.wlX + Math.cos(q) * 0.85, PW.wlY + Math.sin(q) * 0.85, { stroke: '#a88a5a', lwWorld: 0.05, minLw: 1 }); }
    K.winch(g, PW.dbX, PW.wlY, 0.22, a2, { color: '#c9ab78' }); g.line(PW.dbX - 0.2, PW.wlY, 92.6, 7.4, { stroke: P.iron, lw: 'hair' });
    var top = wy + 4.4 - drop + 4.7; g.line(PW.bwPc + 0.17, top, PW.bwPc + 0.5, 11.2, { stroke: '#b89a6a', lw: 'fine' }); g.line(PW.bwPc + 0.5, 11.2, PW.wlX, PW.wlY + 0.16, { stroke: '#b89a6a', lw: 'fine' }); K.pulley(g, PW.bwPc + 0.5, 11.2, 0.2, a1, { color: P.oak });
  });
  /* the Byward counterweights (reconstruction): two lead-filled boxes in a slot in the wall of the north drum, moving opposite to the grille */
  T.pd('fx', 'W', { z: 1, name: 'W counterweights', bbox: [92, 2.4, 93.4, 12.4] }, function (g) {
    var st = S.state, yb = 3.6 + 4.4 * (1 - st.pcW);
    g.rect(92.3, 3.4, 0.7, 8.4, { fill: '#2f2c33', stroke: P.ink, lw: 'hair' });
    g.rect(92.38, yb + 0.06, 0.5, 0.95, { fill: '#6a6e78', stroke: P.ink, lw: 'hair' }); g.rect(92.45, yb, 0.5, 0.95, { fill: P.lead, stroke: P.ink, lw: 'fine' });
    g.line(92.7, yb + 0.95, 92.7, 11.3, { stroke: '#b89a6a', lw: 'fine' }); g.line(92.7, 11.3, PW.bwPc + 0.3, 11.4, { stroke: '#b89a6a', lw: 'fine' });
  });
  /* the bullion waggon: Middle Tower → bridge → Byward, questioned at the gate, on into the outer ward. 140 s, hurries during the alarm */
  T.wagW = function (t) { var c = XS.loop(t, 140) * 140; if (c < 50) return 2 + c * 1.6; if (c < 70) return 82; if (c < 90) return 82 + (c - 70) * 1.5; return -1; };
  [[0.6, 'Waggon horse', '#6b4a30'], [-0.6, 'Waggon horse', '#3a2a22']].forEach(function (h, i) {
    S.person({ at: function (t) { var x = T.wagW(t); return Wp(x + h[0] * 0.0 - i * 0.0, wy); }, hidden: function (t) { return T.wagW(t) < 0; }, critter: 'horse', critterOpts: { harness: true, color: h[2] }, pose: function (t) { var x = T.wagW(t), v = T.wagW(t + 0.3) - x; return { pose: Math.abs(v) > 0.05 ? 'walk' : 'stand', u: x * 0.6, facing: 1 }; }, z: 48 + i, role: h[1], note: 'Hauling chests of silver bullion for the Mint' });
  });
  [[-1.2, 'Waggoner', CO.labourer(920, { hat: 'tudor' }), 'Bringing bullion chests from the City for the Mint'], [-2.0, 'Guard', CO.soldier(921), 'Escorting the bullion'], [-4.6, 'Guard', CO.soldier(922), 'Escorting the bullion'], [-5.4, 'Guard', CO.soldier(923), 'Escorting the bullion'], [1.6, 'Guard', CO.soldier(924), 'Escorting the bullion']].forEach(function (p) {
    S.person({ at: function (t) { var x = T.wagW(t); return Wp(x + p[0], wy); }, hidden: function (t) { return T.wagW(t) < 0; }, pose: function (t) { var x = T.wagW(t), v = T.wagW(t + 0.3) - x; return Math.abs(v) > 0.05 ? { pose: 'walk', u: x, facing: 1 } : { pose: p[0] === -1.2 ? 'talk' : 'stand', facing: 1 }; }, costume: p[2], role: p[1], note: p[3] });
  });
  /* round 3: the Middle Tower's upper chamber: the windlass that lifts the outer drawbridge (chains out through the west
     wall), the porter's truckle bed, a brazier, a stool and a lantern */
  T.pd('back', 'W', { z: -30, name: 'W middle tower chamber', bbox: [51, 7.6, 60.2, 11.2] }, function (g) {
    var f = 7.7, i;
    g.rect(52.0, f, 0.18, 1.6, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(54.6, f, 0.18, 1.6, { fill: P.oak, stroke: P.ink, lw: 'fine' });   // windlass frame
    g.rect(52.1, f + 1.05, 2.6, 0.36, { fill: '#9a7a4a', stroke: P.ink, lw: 'fine' }); for (i = 0; i < 6; i++) g.line(52.3 + i * 0.4, f + 1.05, 52.4 + i * 0.4, f + 1.41, { stroke: '#4a4a52', lw: 'hair' });   // drum with the chain wound on it
    for (i = 0; i < 4; i++) { var an = i * Math.PI / 2 + 0.3; g.line(54.9, f + 1.23, 54.9 + Math.cos(an) * 0.55, f + 1.23 + Math.sin(an) * 0.55, { stroke: P.oak, lwWorld: 0.06, minLw: 1 }); }   // capstan bars
    g.path(function (c) { c.moveTo(52.1, f + 1.3); c.lineTo(51.3, f + 2.2); }, { stroke: '#4a4a52', lwWorld: 0.05, minLw: 1, dash: [2, 1] }); g.circle(51.3, f + 2.2, 0.09, '#2a2a30');   // chain to the wall slot
    g.rect(56.6, f, 2.0, 0.38, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.rect(56.65, f + 0.38, 1.9, 0.14, { fill: '#7a4a3a', stroke: P.ink, lw: 'hair' }); g.rect(56.65, f + 0.38, 0.4, 0.2, '#efe7d2');   // truckle bed
    g.rect(59.2, f, 0.08, 0.5, P.iron); g.rect(59.7, f, 0.08, 0.5, P.iron); g.rect(59.1, f + 0.5, 0.78, 0.2, { fill: P.iron, stroke: P.ink, lw: 'hair' }); g.rect(59.2, f + 0.62, 0.58, 0.08, '#f08a2c');   // brazier
    g.line(57.4, 11.0, 57.4, 10.4, { stroke: P.iron, lw: 'hair' }); K.lamp(g, 57.4, 10.2, { type: 'lantern', on: true, size: 0.22 });
  });
  S.person({ at: Wp(58.3, 7.75), pose: 'sit', facing: 1, scale: 0.95, costume: CO.warder(935, { prop: undefined }), role: 'Porter of the Middle Tower', note: 'Warming his hands at the brazier between the gate and the drawbridge windlass' });
  /* Middle Tower, bridge and Byward people */
  S.person({ at: Wp(52.6, wy), pose: 'guard', facing: -1, costume: CO.warder(930), role: 'Warder at the Middle Tower' });
  S.person({ at: Wp(58.6, wy), pose: 'guard', facing: 1, costume: CO.warder(931), role: 'Warder at the Middle Tower' });
  S.walker({ hidden: function () { return T.nightOff(); }, route: wr([[63, wy], [84, wy]]), mode: 'pingpong', speed: 0.8, carry: 'jug', costume: CO.woman(932, { garmentColor: '#4f7a4f' }), role: 'Water-seller', note: 'Selling cups of water on the bridge: a hot, dry June' });
  S.walker({ hidden: function () { return T.nightOff(); }, route: wr([[45.5, wy], [100, wy]]), mode: 'restart', gap: 60, speed: 2.2, offset: 40, critter: 'horse', critterOpts: { saddle: true, color: '#cfc4a8' }, role: 'Messenger\'s horse' });
  S.walker({ hidden: function () { return T.nightOff(); }, route: wr([[45.8, wy + 0.85], [100.3, wy + 0.85]]), mode: 'restart', gap: 60, speed: 2.2, offset: 40, pose: 'ride', z: 52, costume: CO.servant(933, { garmentColor: '#7a1f2e', hat: 'tudor' }), role: 'Messenger on horseback', note: 'Riding in with letters from the council at Westminster' });
  [[66, 1], [69, 1], [71.5, -1]].forEach(function (m, i) { S.person({ hidden: function () { return T.nightOff(); }, at: Wp(m[0], wy), pose: i === 2 ? 'talk' : 'listen', facing: m[1], costume: CO.mint(934 + i), role: 'Mint workman', note: 'Waiting to unload the bullion at the Mint' }); });
  S.person({ at: Wp(98.4, PW.bwF), pose: 'sit+write', facing: -1, costume: CO.officer(940, { garmentColor: '#22242e' }), name: 'Edmund Pygott', role: "Deputy to the Gentleman Porter", note: 'Writing every cart and stranger into the gate book' });
  K.table && S.back({ z: -30, name: 'W byward table', bbox: [17, -51, 19.4, -49.4] }, function (g) { K.table(g, 97.6 - 80, PW.bwF - 58, 1.6, { items: 'papers' }); });
  S.person({ at: Wp(94.0, PW.bwF), pose: function () { var st = S.state; return { pose: (st.pcW > 0.02 && st.pcW < 0.98) || (st.db > 0.02 && st.db < 0.98) ? 'turn' : 'stand', facing: 1 }; }, costume: CO.warder(941), role: 'Warder at the windlass' });
  S.person({ at: Wp(96.0, PW.bwF), pose: function () { var st = S.state; var b = Math.max(st.db, st.dbN[2]); return { pose: b > 0.02 && b < 0.98 ? 'turn' : 'lean', facing: -1 }; }, costume: CO.warder(942), role: 'Warder at the drawbridge drum' });
  S.person({ at: function (t) { var p = Wp(96.6 + T.pace(t, 43, -1.8, 28).dx, wy); return p; }, pose: function (t) { var q = T.pace(t, 43, -1.8, 28); if (q.walk) return { pose: 'walk', u: t * 1.8, facing: q.dir, prop: 'halberd' }; return T.fidget(t, 43, [{ pose: 'guard', facing: -1 }, { pose: 'talk', facing: -1 }, { pose: 'point', facing: -1 }, { pose: 'guard', facing: 1 }], 6); }, costume: CO.warder(943), role: 'Warder at the Byward gate', note: 'Questioning a carter' });   // round 4: paces, questions, points the way
  S.person({ at: function (t) { return Wp(100.2 + T.pace(t, 44, 1.5, 34).dx, wy); }, pose: function (t) { var q = T.pace(t, 44, 1.5, 34); if (q.walk) return { pose: 'walk', u: t * 1.8, facing: q.dir, prop: 'halberd' }; return T.fidget(t, 44, [{ pose: 'guard', facing: -1 }, { pose: 'lookout', facing: -1 }, { pose: 'listen', facing: 1 }], 7); }, costume: CO.warder(944), role: 'Warder at the Byward gate' });
  S.person({ at: Wp(99.2, wy), pose: function (t) { return T.fidget(t, 45, [{ pose: 'stand', facing: 1 }, { pose: 'sitGround', facing: 1 }, { pose: 'wave', facing: -1 }, { pose: 'stand', facing: -1 }], 6); }, facing: 1, prop: 'lantern', costume: CO.child(945), role: 'Boy', note: 'Carrying the ring of gate keys' });
  S.person({ at: Wp(94.6, PW.bwTop - 1.3), pose: function (t) { return T.fidget(t, 46, [{ pose: 'lookout', facing: -1 }, { pose: 'guard', facing: -1 }, { pose: 'lookout', facing: 1 }], 8); }, facing: -1, costume: CO.soldier(946), role: 'Soldier on the leads of the Byward Tower' });
  S.person({ at: Wp(101.2, PW.bwTop - 1.3), pose: 'lean', facing: 1, costume: CO.soldier(947), role: 'Soldier on the leads of the Byward Tower' });
  S.wander && S.floor('wJ', Wp(104.5, wy)[0], Wp(124, wy)[0], Wp(0, wy)[1], { label: 'the junction of Water Lane and Mint Street', wander: false });
  S.wander({ n: 4, floors: ['wJ'], costume: function (i) { return CO.towns(950 + i); }, role: 'Going about the outer ward', seed: 95 });

  /* ================= SECTION B–B: Wakefield Tower ================= */
  T.pd('back', 'B', { z: -30, name: 'B wakefield fittings', bbox: [12.7, 3, 21.8, 16] }, function (g) {
    // guardroom: pallets, weapons rack, dice on a barrel; record office: presses with pigeon-holes, great table, hanaper baskets, brazier
    g.rect(13.0, PB.wkF0, 2.0, 0.25, { fill: '#c9b48a', stroke: P.ink, lw: 'hair' }); g.rect(15.2, PB.wkF0, 2.0, 0.25, { fill: '#c9b48a', stroke: P.ink, lw: 'hair' });
    for (var i = 0; i < 6; i++) g.line(20.8 + i * 0.15, PB.wkF0, 20.85 + i * 0.15, PB.wkF0 + 2.2, { stroke: '#b89a6a', lw: 'fine' }); g.rect(20.6, PB.wkF0 + 1.6, 1.1, 0.08, P.oak);
    K.barrel(g, 18.2, PB.wkF0, 0.75, { color: P.oak });
    [[12.8, 0.9], [20.9, 0.9]].forEach(function (p) { g.rect(p[0], PB.wkF1, p[1], 2.6, { fill: P.oakDk, stroke: P.ink, lw: 'fine' }); if (g.px > 9) for (var r = 0; r < 5; r++) for (var k = 0; k < 2; k++) { g.rect(p[0] + 0.07 + k * 0.42, PB.wkF1 + 0.1 + r * 0.5, 0.36, 0.42, '#3a2a1c'); g.circle(p[0] + 0.25 + k * 0.42, PB.wkF1 + 0.3 + r * 0.5, 0.11, '#e6dcc0'); } });
    K.table(g, 15.2, PB.wkF1, 3.2, { items: 'papers' }); g.rect(18.8, PB.wkF1, 0.6, 0.5, { fill: '#a88a5a', stroke: P.ink, lw: 'hair' }); g.rect(14.0, PB.wkF1, 0.4, 0.3, { fill: P.iron, stroke: P.ink, lw: 'hair' });
  });
  /* round 4: the oratory niche gets its candle and crucifix (H84); the two-storey link to the hall is furnished as the
     overflow of the record office above (presses of rolls, a clerk's sloped desk with a lamp) and an usher's lobby below */
  T.pd('back', 'B', { z: -28, name: 'B oratory + link rooms', bbox: [21.6, 5.9, 28.8, 14.8] }, function (g) {
    var i, k, r;
    g.rect(21.85, 9.07, 0.6, 0.5, { fill: P.caenSh, stroke: P.ink, lw: 'hair' }); g.rect(22.1, 9.57, 0.1, 0.32, '#f0ead8'); g.ellipse(22.15, 9.98, 0.05, 0.1, { fill: '#ffd27a', stroke: '#b07a2a', lw: 'hair' });
    g.rect(22.11, 11.2, 0.08, 0.9, P.oakDk); g.rect(21.9, 11.75, 0.5, 0.08, P.oakDk);
    // upper link room: presses of rolls on both walls, a sloped desk, a hanging lamp
    [[25.5, 0.8], [27.7, 0.8]].forEach(function (p) { g.rect(p[0], 10.6, p[1], 2.8, { fill: P.oakDk, stroke: P.ink, lw: 'fine' });
      if (g.px > 9) for (r = 0; r < 5; r++) for (k = 0; k < 2; k++) { g.rect(p[0] + 0.06 + k * 0.36, 10.7 + r * 0.54, 0.32, 0.46, '#3a2a1c'); g.circle(p[0] + 0.22 + k * 0.36, 10.88 + r * 0.54, 0.09, '#e6dcc0'); g.circle(p[0] + 0.22 + k * 0.36, 11.05 + r * 0.54, 0.08, '#d9cdb0'); } });
    g.poly([26.5, 10.6, 26.6, 10.6, 26.6, 11.4, 27.4, 11.65, 27.4, 11.75, 26.4, 11.5], { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(27.25, 10.6, 0.08, 1.1, P.oak);
    if (g.px > 14) { g.rect(26.75, 11.58, 0.4, 0.04, '#f0ead8'); g.line(27.0, 14.6, 27.0, 13.7, { stroke: P.iron, lw: 'hair' }); }
    K.lamp(g, 27.0, 13.5, { type: 'lantern', on: true, size: 0.22 });
    // lower lobby: a bench, a chest of muniments, a cloak on a peg
    g.rect(25.6, 6.0, 1.4, 0.45, { fill: P.oak, stroke: P.ink, lw: 'hair' }); g.rect(25.7, 6.0, 0.08, 0.45, P.oakDk); g.rect(26.9, 6.0, 0.08, 0.45, P.oakDk);
    K.crate(g, 27.3, 6.0, 1.1, 0.6, { color: '#5a3a24' }); if (g.px > 12) g.rect(27.3, 6.3, 1.1, 0.05, P.iron);
    g.circle(25.7, 8.6, 0.04, P.iron); g.poly([25.66, 8.6, 25.5, 7.4, 25.95, 7.4, 25.76, 8.6], { fill: '#3a4a2a', stroke: P.ink, lw: 'hair' });
  });
  S.person({ at: Bp(26.2, 10.6), pose: 'write', facing: 1, scale: 0.95, costume: CO.clerk(975, { garmentColor: '#2c2a36', beard: true }), name: 'Walter Alleyn', role: 'Clerk of the records (the name is invented)', note: 'Copying an entry from a Chancery roll for a petitioner, by lamplight' });
  S.person({ at: Bp(26.0, 6.45), pose: 'sit', facing: 1, scale: 0.95, costume: CO.servant(976, { hat: 'tudor' }), role: 'Usher', note: 'Waiting on the bench to be called into the hall' });
  var bf0 = PB.wkF0, bf1 = PB.wkF1;
  S.person({ at: Bp(15.1, bf0 + 0.25), pose: 'sleep', facing: 1, costume: CO.soldier(960, { hat: 'none' }), role: 'Soldier, asleep', note: 'Off watch, asleep on a pallet' });
  S.person({ at: Bp(17.3, bf0 + 0.25), pose: 'sleep', facing: 1, costume: CO.soldier(961, { hat: 'none' }), role: 'Soldier, asleep' });
  S.person({ at: Bp(17.7, bf0), pose: 'crouch', facing: 1, costume: CO.soldier(962), role: 'Soldier', note: 'Dicing on a barrel head' });
  S.person({ at: Bp(19.2, bf0), pose: 'crouch', facing: -1, costume: CO.soldier(963), role: 'Soldier', note: 'Losing at dice' });
  S.person({ at: Bp(20.2, bf0), pose: 'sit+write', facing: -1, costume: CO.soldier(964), role: 'Soldier', note: 'Mending a strap with an awl' });
  S.person({ at: Bp(15.8, bf1), pose: 'read', facing: 1, costume: CO.clerk(965), role: 'Record clerk', note: 'Searching the Chancery rolls kept in this tower since the 14th century' });
  S.person({ at: Bp(17.6, bf1), pose: 'write', facing: -1, costume: CO.clerk(966, { garmentColor: '#27324f' }), role: 'Record clerk' });
  S.person({ at: Bp(19.6, bf1), pose: 'inspect', facing: -1, costume: CO.courtier(967, { garmentColor: '#22242e', cape: null }), role: 'A lawyer searching a title', note: 'Paying a fee to see the roll that proves his client\'s manor' });
  S.walker({ route: br([[13.4, bf1], [21.2, bf1]]), mode: 'pingpong', speed: 0.7, carry: 'books', costume: CO.child(968), role: 'Boy', note: 'Fetching rolls from the presses' });
  S.person({ at: Bp(22.9, 9.0), pose: 'stand', facing: -1, scale: 0.95, costume: CO.warder(969), role: 'Warder', note: 'In the oratory recess, where tradition says Henry VI died in 1471' });
  /* Garden Tower across its passage: the windlass end-on */
  T.pd('mid', 'B', { z: 20, name: 'B garden windlass', bbox: [1.4, 9.8, 8.1, 12] }, function (g) { var a = S.state.pc * 4.7 * TAU; K.winch(g, 4.7, 10.9, 0.16, a, { color: '#c9ab78' }); for (var i = 0; i < 4; i++) { var q = a + i * PI / 2; g.line(4.7, 10.9, 4.7 + Math.cos(q) * 0.85, 10.9 + Math.sin(q) * 0.85, { stroke: '#a88a5a', lwWorld: 0.05, minLw: 1 }); } g.rect(3.6, 9.8, 0.15, 1.3, P.oak); g.rect(5.7, 9.8, 0.15, 1.3, P.oak); });

  /* ================= SECTION B–B: the great hall ================= */
  /* round 3: the great hall's roof seen from inside (the far slope face-on): principal rafters at each bay, two tiers of
     purlins with curved wind-braces, the ridge, and the louvre over the hearth with a soot stain round it */
  T.pd('back', 'B', { z: -28, name: 'B hall roof timbers', bbox: [29.6, 12.2, 52.4, 19.8], minPx: 6 }, function (g) {
    var y0 = PB.hPl, y1 = PB.hR - 0.25, xs = [30.2].concat(PB.posts).concat([52.0]), i, k, pu = [y0 + 2.4, y0 + 4.8], dark = '#5a4026', lite = '#a3804e';
    g.ellipse(41, y1 - 0.9, 3.2, 1.6, { fill: '#2a2018', alpha: 0.35 }); g.ellipse(41, y1 - 0.5, 1.8, 0.9, { fill: '#1a1410', alpha: 0.35 });   // soot round the louvre
    for (k = 0; k < 2; k++) g.rect(30.2, pu[k] - 0.14, 21.8, 0.28, { fill: lite, stroke: P.ink, lw: 'hair' });                                // purlins
    g.rect(30.2, y1 - 0.3, 21.8, 0.3, { fill: lite, stroke: P.ink, lw: 'hair' });                                                            // ridge
    g.rect(30.2, y0, 21.8, 0.35, { fill: lite, stroke: P.ink, lw: 'hair' });                                                                 // wall plate
    for (i = 0; i < xs.length - 1; i++) { var a = xs[i] + 0.2, b = xs[i + 1] - 0.2, m = (a + b) / 2;
      for (k = 0; k < 2; k++) { var ya = k ? pu[0] + 0.14 : y0 + 0.35, yb = k ? pu[1] - 0.14 : pu[0] - 0.14;
        g.path(function (c) { c.moveTo(a, ya); c.quadraticCurveTo(a + 0.4, yb, a + 1.8, yb); c.moveTo(b, ya); c.quadraticCurveTo(b - 0.4, yb, b - 1.8, yb); }, { stroke: dark, lwWorld: 0.16, minLw: 1 }); }
      if (g.px > 14) for (k = 1; k < 8; k++) g.line(a + k * (b - a) / 8, y0 + 0.35, a + k * (b - a) / 8, y1 - 0.3, { stroke: '#6e5232', lw: 'hair', alpha: 0.6 }); }   // common rafters
    for (i = 1; i < xs.length - 1; i++) { var x = xs[i];   // the trusses edge-on: principal rafter, collar, arch-brace springing from the wall post
      g.rect(x - 0.18, y0, 0.36, y1 - y0, { fill: '#7a5a34', stroke: P.ink, lw: 'hair' }); g.rect(x - 0.35, pu[1] + 0.3, 0.7, 0.22, { fill: '#7a5a34', stroke: P.ink, lw: 'hair' }); }
    g.rect(40.2, y1 - 0.3, 1.6, 0.3, '#1a1410'); for (k = 0; k < 3; k++) g.line(40.3 + k * 0.6, y1 - 0.3, 40.5 + k * 0.6, y1, { stroke: lite, lw: 'fine' });   // louvre throat
  });
  T.pd('back', 'B', { z: -30, name: 'B hall fittings', bbox: [29.8, 6.2, 52.2, 11] }, function (g) {
    var f = PB.hF, i;
    // dismantled stands of 1536 stacked as timber along the north wall; the broken cloth-of-estate frame on the dais
    for (i = 0; i < 5; i++) g.rect(44.0, f + i * 0.18, 6.0, 0.16, { fill: '#9a7a52', stroke: P.ink, lw: 'hair' });
    g.rect(30.2, f + 0.3, 0.12, 2.8, P.oakDk); g.rect(32.4, f + 0.3, 0.12, 2.2, P.oakDk); g.poly([30.2, f + 3.1, 32.5, f + 2.5, 32.5, f + 2.6, 30.2, f + 3.2], { fill: '#7a1f2e', stroke: P.ink, lw: 'hair' });
    // the garrison's trestle table and benches; carpenters' trestles; the bargemaster's spare oars
    K.table(g, 36.0, f, 6.0, { items: 'food' }); K.bench(g, 36.0, f, 6.0, {});
    g.rect(46.0, f + 1.2, 0.01, 0.01, P.oak); for (i = 0; i < 2; i++) { g.line(45.6 + i * 2.2, f, 45.8 + i * 2.2, f + 0.8, { stroke: P.oak, lw: 'fine' }); g.line(46.0 + i * 2.2, f, 45.8 + i * 2.2, f + 0.8, { stroke: P.oak, lw: 'fine' }); } g.rect(45.4, f + 0.8, 3.0, 0.14, { fill: P.oakNew, stroke: P.ink, lw: 'hair' });
    for (i = 0; i < 6; i++) g.line(33.6 + i * 0.12, f, 33.4 + i * 0.12, f + 4.2, { stroke: '#c9a46a', lw: 'fine' });
    // central hearth with its smoke going up to the louvre
    g.rect(40.4, f, 1.2, 0.12, { fill: '#8a8472', stroke: P.ink, lw: 'hair' });
    // the timber arcade posts (conjectural aisled hall)
    PB.posts.forEach(function (x) { g.rect(x - 0.15, f, 0.3, PB.hPl - f, { fill: P.oak, stroke: P.ink, lw: 'fine' }); g.path(function (c) { c.moveTo(x - 1.4, PB.hPl); c.quadraticCurveTo(x - 0.2, PB.hPl - 0.2, x - 0.15, PB.hPl - 1.4); c.moveTo(x + 1.4, PB.hPl); c.quadraticCurveTo(x + 0.2, PB.hPl - 0.2, x + 0.15, PB.hPl - 1.4); }, { stroke: P.oak, lwWorld: 0.14, minLw: 1 }); });
  });
  T.pd('mid', 'B', { z: 10, name: 'B hall hearth', bbox: [40, 6.2, 42, 7.4] }, function (g) { K.fire(g, 40.5, PB.hF + 0.12, 1.0, 0.5, { intensity: 0.5, seed: 12 }); });
  S.emitter({ kind: 'wisp', name: 'hall louvre smoke', x: Bp(41, 21.2)[0], y: Bp(41, 21.2)[1], size: 0.12, life: 3.9, vel: [0, 0.9], wind: 0.55, strands: 3, color: '#b9b4aa', alpha: 0.6, minPx: 4, bbox: [Bp(40, 21)[0], Bp(40, 21)[1], Bp(45, 26)[0], Bp(45, 26)[1]] });
  var hf = PB.hF;
  [36.6, 37.6, 38.6, 39.6, 40.6, 41.4].forEach(function (x, i) { S.person({ at: Bp(x, hf), pose: i % 3 === 1 ? 'sit+drink' : i % 3 === 2 ? 'sit+talk' : 'sit+eat', facing: i % 2 ? -1 : 1, costume: CO.soldier(970 + i, { hat: i % 2 ? 'none' : 'kettle', prop: undefined }), role: 'Soldier of the garrison', note: ['A late dinner of beef and pease', 'Beer from the cellar under the chapel', 'Arguing about Cromwell', 'He built half these walls new, they say', 'Wiping his trencher with bread', 'Keeping one eye on the serving man'][i] }); });
  S.person({ at: Bp(35.4, hf), pose: 'eat', facing: 1, costume: CO.soldier(976), role: 'Soldier', note: 'Standing to eat: no room on the bench' });
  S.person({ at: Bp(42.4, hf), pose: 'stand', facing: -1, costume: CO.soldier(977, { prop: 'halberd' }), role: 'Soldier', note: 'Waiting for his turn at the table' });
  S.person({ at: Bp(46.4, hf), pose: 'hammer', facing: -1, prop: 'hammer', costume: CO.craft(978), role: 'Carpenter', note: 'Re-using the timber of the 1536 stands' });
  S.person({ at: Bp(47.6, hf), pose: 'pump', facing: 1, costume: CO.craft(979), role: 'Carpenter', note: 'Sawing a plank on the trestles' });
  S.person({ at: Bp(49.3, hf), pose: 'inspect', facing: -1, costume: CO.craft(980), role: 'Carpenter', note: 'Marking out with a chalk line' });
  S.person({ at: Bp(31.6, hf + 0.3), pose: 'write', facing: 1, costume: CO.clerk(981), role: "Steward's clerk", note: 'Listing the hall\'s decayed fittings for the surveyor' });
  S.walker({ route: br([[30.8, hf + 0.3], [33.0, hf + 0.3], [34.4, hf], [44.0, hf]]), mode: 'pingpong', speed: 0.35, gait: 'push', prop: 'broom', costume: CO.servant(982, { beard: true, garmentColor: '#2c3a5a' }), role: 'Old usher of the hall', note: 'Sweeping the floor where Anne Boleyn stood her trial in 1536' });
  /* S8 — From spit to table */
  S.story({ name: 'S8 spit to table', loop: 90,
    actors: { cook: { name: 'William Gyles', role: 'Cook', costume: CO.cook(985) }, sm: { role: 'Serving man', costume: CO.servant(986) }, scul: { role: 'Scullion', costume: CO.child(987, { garment: 'apron', garmentColor: '#d9d2bc' }) } },
    script: function (a) {
      a.cook.at.apply(a.cook, Bp(58.6, PB.kF).concat([1])).note('Basting the roast').pose('stir', 12).note('Lifting a capon off the spit onto a pewter charger').pose('reach', 4).carry('tray').walkTo(Bp(56.6, PB.kF)).note('Passing it through the dresser hatch').pose('reach', 3).carry(null).walkTo(Bp(58.6, PB.kF)).wait(68, 'stir', { note: 'Basting the roast' });
      a.sm.at.apply(a.sm, Bp(54.8, hf).concat([1])).wait(20, 'stand', { note: 'Waiting at the hatch in the screens passage' }).carry('tray').note('Carrying the capon up the hall to the soldiers\' table').walkTo(Bp(41.8, hf), { speed: 1.0 }).pose('reach', 4).carry(null).wait(6, 'talk').carry('drinks').note('Bringing back the empty trenchers').walkTo(Bp(54.8, hf), { speed: 1.0 }).carry(null).wait(37, 'stand');
      a.scul.at.apply(a.scul, Bp(56.85, PB.kF).concat([-1])).note('Scouring trenchers at the stone sink').pose('scrub', 60).note('Fetching water').walkTo(Bp(56.6, PB.kF)).wait(4, 'stand').walkTo(Bp(56.85, PB.kF)).pose('scrub', 22);
    } });

  /* ================= SECTION B–B: the kitchen ================= */
  T.pd('back', 'B', { z: -30, name: 'B kitchen fittings', bbox: [56.3, 6, 61.6, 12.2] }, function (g) {
    var f = PB.kF, i;
    // the great hearth on the far wall: brick arch 3.2 m wide and 2.2 high; beehive bread oven; stone sink with a lead waste; chopping block
    g.rect(57.4, f, 3.6, 2.6, { fill: P.brickSh, stroke: P.ink, lw: 'fine' }); if (g.px > 9) K.bricks(g, 57.4, f, 3.6, 2.6, { color: P.brickSh });
    g.path(function (c) { K.archPath(c, 59.2, f + 1.6, 3.0, 0.6, 1.6, 'segmental'); }, { fill: '#2a2018', stroke: P.ink, lw: 'fine' });
    g.path(function (c) { c.moveTo(60.6, f); c.lineTo(60.6, f + 0.6); c.quadraticCurveTo(61.0, f + 1.6, 61.55, f + 0.9); c.lineTo(61.55, f); c.closePath(); }, { fill: P.brick, stroke: P.ink, lw: 'fine' }); g.rect(60.8, f + 0.25, 0.45, 0.35, '#2a2018');
    g.rect(56.5, f, 0.8, 0.8, { fill: P.caenSh, stroke: P.ink, lw: 'fine' }); g.rect(56.55, f + 0.7, 0.7, 0.06, '#7a8a8a');
    // hanging herbs, a flitch of bacon, capons, the salt box; a ballad pinned to the wall
    for (i = 0; i < 5; i++) g.line(56.8 + i * 0.25, 11.0, 56.8 + i * 0.25, 10.6 - (i % 2) * 0.15, { stroke: i % 2 ? '#7a8a4a' : '#a88a5a', lwWorld: 0.07, minLw: 1 });
    g.rect(57.0, 10.0, 0.5, 0.5, { fill: '#c98a6a', stroke: P.ink, lw: 'hair' }); g.rect(60.9, 9.0, 0.35, 0.3, { fill: P.oak, stroke: P.ink, lw: 'hair' }); if (g.px > 20) g.rect(56.6, 9.2, 0.3, 0.4, { fill: '#efe7d2', stroke: P.ink, lw: 'hair' });
  });
  T.pd('mid', 'B', { z: 25, name: 'B kitchen spit, crane, oven', bbox: [56.3, 6, 61.6, 10] }, function (g, t) {
    var f = PB.kF, ang = t * 4 / 60 * TAU, i;
    K.fire(g, 57.9, f + 0.05, 2.6, 1.0, { intensity: 0.9, seed: 21 });
    g.rect(58.02, f, 0.4, 0.72, { fill: '#7a5a3c', stroke: P.ink, lw: 'fine' }); g.ellipse(58.22, f + 0.72, 0.2, 0.04, '#a88a62'); g.ellipse(58.24, f + 0.8, 0.13, 0.07, { fill: '#e8c8a0', stroke: P.ink, lw: 'hair' });   // chopping block with a capon
    // spit on notched cob-irons beside the fire, with a dripping pan beneath: a haunch and four capons turning at 4 rpm
    g.line(57.6, f, 57.6, f + 1.1, { stroke: P.iron, lw: 'fine' }); g.line(60.6, f, 60.6, f + 1.1, { stroke: P.iron, lw: 'fine' });
    g.rect(57.9, f, 2.5, 0.12, { fill: '#8a8e96', stroke: P.ink, lw: 'hair' });
    g.line(57.4, f + 1.0, 60.8, f + 1.0, { stroke: P.iron, lwWorld: 0.04, minLw: 1 });
    var sq = Math.cos(ang); g.ellipse(58.4, f + 1.0, 0.36, 0.22 + 0.06 * sq, { fill: '#8a4a2a', stroke: P.ink, lw: 'hair' });
    for (i = 0; i < 4; i++) g.ellipse(59.1 + i * 0.36, f + 1.0, 0.16, 0.12 + 0.03 * Math.cos(ang + i), { fill: '#c08a4a', stroke: P.ink, lw: 'hair' });
    var cx = 60.85 + Math.cos(ang) * 0.25, cy = f + 1.0 + Math.sin(ang) * 0.25; g.line(60.8, f + 1.0, cx, cy, { stroke: P.iron, lwWorld: 0.04, minLw: 1 });
    if (XS.loop(t, 3) < 0.15) g.poly([58.5, f + 0.12, 58.6, f + 0.4, 58.7, f + 0.12], { fill: P.fire });
    // chimney crane swinging out every 20 s with a brass cauldron on a ratchet hanger
    var sw = XS.loop(t, 20) < 0.25 ? Math.sin(XS.loop(t, 20) / 0.25 * PI) : 0, arm = 0.2 + 1.3 * sw;
    g.line(57.5, f + 2.2, 57.5 + arm, f + 2.2, { stroke: P.iron, lw: 'fine' }); g.line(57.5 + arm, f + 2.2, 57.5 + arm, f + 1.7, { stroke: P.iron, lw: 'fine' }); g.path(function (c) { c.moveTo(57.15 + arm, f + 1.7); c.quadraticCurveTo(57.5 + arm, f + 1.25, 57.85 + arm, f + 1.7); c.closePath(); }, { fill: P.brass || '#c9a24a', stroke: P.ink, lw: 'fine' });
    // the baker draws a loaf with his peel every 30 s; twelve on the rack
    var b = XS.loop(t, 30) * 30, n = Math.floor(t / 30) % 12;
    g.rect(59.4, f + 3.0, 1.3, 0.06, P.oak); for (i = 0; i < Math.min(12, n + 1); i++) g.ellipse(59.5 + (i % 6) * 0.2, f + 3.1 + ((i / 6) | 0) * 0.14, 0.09, 0.06, '#c99a5a');
    if (b < 3) g.ellipse(61.0 - b * 0.15, f + 0.45, 0.12, 0.07, '#c99a5a');
  });
  S.emitter({ kind: 'wisp', name: 'kitchen stack smoke', x: Bp(61.8, 19.2)[0], y: Bp(61.8, 19.2)[1], size: 0.14, life: 5.0, vel: [0, 0.9], wind: 0.55, strands: 3, color: '#b9b4aa', alpha: 0.65, minPx: 4, bbox: [Bp(61, 19)[0], Bp(61, 19)[1], Bp(66, 24.5)[0], Bp(66, 24.5)[1]] });
  /* round 4: the kitchen's upper walls (pewter on a dresser, copper pans on a rack, ladles, a high window) and painted
     cloths hung along the hall's north wall below the windows */
  T.pd('back', 'B', { z: -29, name: 'B kitchen upper + hall cloths', bbox: [30, 6, 61.6, 13] }, function (g) {
    var f = PB.kF, h = PB.hF, i;
    g.rect(59.9, f + 3.5, 1.6, 1.9, { fill: P.oak, stroke: P.ink, lw: 'fine' }); for (i = 0; i < 3; i++) g.rect(59.9, f + 3.5 + i * 0.62, 1.6, 0.07, P.oakDk);
    if (g.px > 8) for (i = 0; i < 9; i++) { var px = 60.12 + (i % 3) * 0.5, py = f + 3.88 + Math.floor(i / 3) * 0.62; g.ellipse(px, py, 0.2, 0.2, { fill: '#b9bcc2', stroke: P.ink, lw: 'hair' }); g.ellipse(px, py, 0.12, 0.12, { stroke: '#8a8e96', lw: 'hair' }); }
    g.line(56.6, f + 5.9, 59.4, f + 5.9, { stroke: P.iron, lw: 'fine' });
    [[56.9, 0.26], [57.5, 0.32], [58.2, 0.22], [58.85, 0.3]].forEach(function (q) { g.line(q[0], f + 5.9, q[0], f + 5.6, { stroke: P.iron, lw: 'hair' }); g.path(function (c) { c.moveTo(q[0] - q[1], f + 5.6); c.lineTo(q[0] + q[1], f + 5.6); c.quadraticCurveTo(q[0] + q[1], f + 5.6 - q[1] * 1.2, q[0], f + 5.6 - q[1] * 1.2); c.quadraticCurveTo(q[0] - q[1], f + 5.6 - q[1] * 1.2, q[0] - q[1], f + 5.6); }, { fill: '#b8683a', stroke: P.ink, lw: 'hair' }); });
    for (i = 0; i < 4; i++) { var lx = 57.2 + i * 0.3; g.line(lx, f + 4.4, lx, f + 3.6, { stroke: '#6a6e76', lw: 'fine' }); g.ellipse(lx, f + 3.55, 0.07, 0.05, '#6a6e76'); }
    T.win(g, 58.0, f + 6.6, 0.8, 1.1, {});
    // the hall: painted cloths (stained hangings) on the north wall behind the garrison's table, and over the dais
    [[33.2, 4.2, '#7a3a2a'], [37.6, 4.6, '#3a5a4a'], [42.4, 1.4, '#7a3a2a']].forEach(function (c) { g.rect(c[0], h + 0.9, c[1], 1.5, { fill: c[2], stroke: P.ink, lw: 'hair' });
      if (g.px > 10) { for (var k = 0; k < c[1] / 0.6; k++) { g.circle(c[0] + 0.3 + k * 0.6, h + 1.65, 0.14, { stroke: '#d8b24a', lw: 'hair' }); g.line(c[0] + 0.3 + k * 0.6, h + 1.45, c[0] + 0.3 + k * 0.6, h + 1.85, { stroke: '#d8b24a', lw: 'hair' }); }
        g.rect(c[0], h + 2.25, c[1], 0.15, '#d8b24a'); } });
  });
  var kf = PB.kF;
  S.person({ at: Bp(61.2, kf), pose: 'turn', facing: -1, costume: CO.child(990, { garment: 'none', top: '#6a5a4a', sleeves: 'none', legs: 'short' }), name: 'Tom', role: 'Turnspit boy', note: 'Turning the spit at four turns a minute behind a wet straw screen; a dog-wheel is not used in England for another 30 years' });
  /* round 3: the cauldron cook is gone (the S8 cook tends the pot) so no more than two stand at the fire */
  S.person({ at: Bp(60.3, kf), pose: function (t) { return XS.loop(t, 30) < 0.1 ? 'reach' : 'stand'; }, facing: 1, prop: 'paddle', costume: CO.cook(992, { hat: 'none' }), role: 'Baker', note: 'Drawing loaves from the beehive oven with his peel' });
  S.person({ at: Bp(55.4, hf), pose: 'carryStand', facing: -1, carry: 'tray', costume: CO.servant(993), role: 'Pantler', note: 'Carrying a stack of trenchers from the pantry' });
  S.person({ at: Bp(57.75, kf), pose: 'hammer', facing: 1, prop: 'tool', costume: CO.cook(994), name: 'Master Hugh', role: 'Master cook', note: 'Jointing a capon on the chopping block' });

  /* ================= DETAIL C: the Beauchamp Tower ================= */
  T.pd('back', 'C', { z: -30, name: 'C chamber furniture', bbox: [3.4, 9, 10.6, 20.6] }, function (g) {
    var f = PC.f;
    // ground: Lord Lisle's chamber, better furnished: bed with curtains, a chest, wine
    K.bed(g, 3.6, f[0], 2.2, { blanket: '#7a1f2e' }); g.rect(3.55, f[0], 0.1, 2.5, P.oakDk); g.rect(5.75, f[0], 0.1, 2.5, P.oakDk); g.rect(3.5, f[0] + 2.45, 2.4, 0.2, { fill: '#7a1f2e', stroke: P.ink, lw: 'hair' });
    K.crate(g, 6.4, f[0], 1.0, 0.55, { color: '#5a3a24' }); g.rect(6.7, f[0] + 0.55, 0.12, 0.3, '#3a4a2a'); g.rect(6.9, f[0] + 0.55, 0.1, 0.18, '#c9a24a');
    // first floor: Dr Abell's straw mattress, stool, book, jug; his rebus by the window
    g.rect(7.2, f[1], 2.0, 0.2, { fill: '#c9b48a', stroke: P.ink, lw: 'hair' }); K.chair(g, 6.8, f[1], { type: 'stool' }); g.rect(9.4, f[1], 0.25, 0.3, { fill: '#a88a5a', stroke: P.ink, lw: 'hair' });
    // round 4: the rebus cut into the stone of the wall beside the embrasure (it was lettered on the glass before)
    var rx = 4.25, ry = f[1] + 1.55; g.rect(rx - 0.4, ry - 0.05, 0.8, 0.75, { fill: '#d9d0b6', stroke: P.ink, lw: 'hair' });
    if (g.px > 18) { g.text('THOMAS', rx, ry + 0.55, { size: 0.12, align: 'center', fill: '#6a5f4c', weight: 700, minPx: 4, halo: '#f0e8d2' }); g.path(function (c) { c.moveTo(rx - 0.17, ry + 0.12); c.quadraticCurveTo(rx, ry + 0.44, rx + 0.17, ry + 0.12); c.closePath(); }, { stroke: '#6a5f4c', lw: 'fine' }); g.text('A', rx, ry + 0.2, { size: 0.1, align: 'center', fill: '#6a5f4c', weight: 700, minPx: 4 });
      g.line(rx - 0.04, ry + 0.06, rx + 0.04, ry + 0.06, { stroke: '#6a5f4c', lw: 'hair' }); }
    // top floor: two warders' beds
    K.bed(g, 3.7, f[2], 1.9, { blanket: '#6a5a3a' }); K.bed(g, 7.5, f[2], 1.9, { blanket: '#5a4a3a' });
  });
  var cf = PC.f;
  S.person({ at: Cp(6.6, cf[0]), pose: 'sit+drink', facing: -1, costume: CO.courtier(1000, { garmentColor: '#8a3a3a', beard: true, cape: null }), name: 'Arthur Plantagenet, Viscount Lisle', role: 'Prisoner (the king\'s uncle, arrested 19 May 1540)', note: 'Which chamber he was given is not recorded: placing him here is a reconstruction' });
  S.person({ at: Cp(8.0, cf[0]), pose: 'listen', facing: -1, costume: CO.servant(1001), role: "Lord Lisle's servant" });
  S.person({ at: Cp(4.95, cf[1]), pose: 'hammer', facing: -1, prop: 'tool', costume: CO.priest(1002, { garmentColor: '#2a2a30', beard: true, top: '#2a2a30' }), name: 'Dr Thomas Abell', role: 'Prisoner since 1534 (chaplain to Katherine of Aragon)', note: 'Carving his rebus, THOMAS over a bell lettered A, into the stone by the window: it is still there. He will die at Smithfield on 30 July 1540' });
  S.person({ at: Cp(8.6, cf[2]), pose: 'sit', facing: -1, costume: CO.gaoler(1003), role: 'Gaoler', note: 'Keys on a ring, a cudgel by the bed' });
  S.person({ at: Cp(5.6, cf[2] + 0.5), pose: 'sleep', facing: 1, costume: CO.warder(1004, { prop: undefined }), role: 'Tower warder, off watch' });
  S.person({ at: Cp(15.5, PC.walk), pose: 'guard', facing: -1, costume: CO.warder(1005), role: 'Warder on the wall-walk' });
  S.walker({ route: [Cp(18.5, PC.gIn), Cp(12.2, PC.gIn), Cp(8.6, cf[0])], mode: 'pingpong', speed: 0.7, carry: 'pot', costume: CO.woman(1006, { garmentColor: '#3f5f8a' }), role: 'Woman with a covered dish', note: 'Bringing Lord Lisle his supper from the palace kitchen', stops: [{ i: 2, dur: 8, pose: 'reach' }, { i: 0, dur: 30, pose: 'stand' }] });
});
