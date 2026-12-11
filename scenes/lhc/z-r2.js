/* LHC part — round 2 additions (reviews/lhc-r2.md):
   the drawing sheet (title block, legend, scale in the overview margins), sky traffic, the HS top gangway,
   BEAM/ACCESS door signs + "why is it empty" captions, tram passengers, tractor crew,
   S1 the last token, A4 chamber crew (S3), S8 interconnect team, S14 gas round,
   close-zoom detail in the arc, USA15 and the data centre. */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, cap = L.cap, clamp = XS.clamp, lerp = XS.lerp, CO = L.costume;
  var TF = L.TF, BY = L.BY, TC = L.TC, CF = L.CF, BB = L.BBF;
  function st(f, lw) { return { fill: f, stroke: INK, lw: lw || 'fine' }; }

  /* =========================== the sheet: margins outside the bounds, seen only when zoomed right out =========================== */
  S.front({ z: 40, name: 'sheet trim', maxPx: 6, bbox: [-410, -141, 330, -124] }, function (g) { g.rect(-410, -141, 740, 15.9, { fill: '#efe9da' }); });
  S.front({ z: 41, name: 'sheet border', maxPx: 6 }, function (g) {
    g.rect(-400, -125, 720, 195, { stroke: INK, lw: 'cut' }); g.rect(-404, -129, 728, 203, { stroke: INK, lw: 'fine' });
  });
  S.back({ z: 40, name: 'sheet title', maxPx: 6, bbox: [-404, 72, 324, 150] }, function (g) {
    g.text('LARGE HADRON COLLIDER', -400, 96, { align: 'left', size: 17, fill: INK, font: 'display', weight: 800, spacing: 0.04, minPx: 3 });
    g.text('Point 1 and the ATLAS detector  ·  CERN, under the French–Swiss border at Geneva  ·  Run 3', -399, 82, { align: 'left', size: 5, fill: '#3a4660', minPx: 3 });
    g.text('A composite working drawing: true scale between the zig-zag breaks, magnified plates set into the rock.', -399, 75.5, { align: 'left', size: 3.6, fill: '#5a6478', minPx: 3 });
    // facts block, top right
    var fx = 160, fy = 76, f = [['27 km', 'ring circumference'], ['92 m', 'cavern floor below SX1'], ['1,232', 'dipoles at 1.9 K'], ['13.6 TeV', 'collision energy'], ['40 MHz', 'bunch crossings']];
    g.rect(fx, fy, 160, 26, { fill: '#f6f0e0', stroke: INK, lw: 'obj' });
    f.forEach(function (r, k) { var x = fx + 16 + k * 32; g.text(r[0], x, fy + 15, { size: 6.2, fill: INK, align: 'center', font: 'display', weight: 700, minPx: 3 }); g.text(r[1], x, fy + 6.5, { size: 3, fill: '#5a6478', align: 'center', minPx: 3 }); if (k) g.line(fx + k * 32, fy + 3, fx + k * 32, fy + 23, { stroke: '#b9b09a', lw: 'fine' }); });
  });
  S.back({ z: 40, name: 'sheet legend', maxPx: 6, bbox: [-404, -215, 324, -141] }, function (g) {
    var y = -160, x = -395;
    g.text('WHO IS WHO UNDERGROUND — the helmet and vest say the team', x, y + 14, { align: 'left', size: 5, fill: INK, font: 'display', weight: 700, minPx: 3 });
    var who = [['MAG', 'magnets'], ['CRY', 'cryogenics'], ['VAC', 'vacuum'], ['ELE', 'electrical'], ['RIG', 'riggers'], ['SUR', 'surveyors'], ['RP', 'radiation protection'], ['MUO', 'physicists'], ['FB', 'fire & rescue'], ['VIS', 'visitors']];
    who.forEach(function (w, k) { var px = x + 8 + k * 30; K.person(g, px, y - 12, { costume: CO(w[0], 4000 + k), pose: 'stand', facing: 1, scale: 6, seed: 4000 + k }); g.text(w[1], px, y - 15.5, { size: 3.4, fill: '#3a4660', align: 'center', minPx: 3 }); });
    // scale bar and key
    var sx = 0, sy = -152; g.text('SCALE', sx, sy + 6, { align: 'left', size: 3.4, fill: INK, weight: 700, minPx: 3 });
    for (var k = 0; k < 5; k++) g.rect(sx + k * 20, sy, 20, 2.2, { fill: k % 2 ? '#f6f0e0' : INK, stroke: INK, lw: 'fine' });
    [0, 50, 100].forEach(function (m) { g.text(m + ' m', sx + m, sy - 4, { size: 2.8, fill: INK, align: 'center', minPx: 3 }); });
    g.text('a person is 1.75 m: zoom in to find them', sx, sy - 10, { align: 'left', size: 2.8, fill: '#5a6478', minPx: 3 });
    var kx = 130; g.text('KEY', kx, sy + 6, { align: 'left', size: 3.4, fill: INK, weight: 700, minPx: 3 });
    g.polyline([[kx + 2, sy + 2], [kx + 2, sy - 1], [kx, sy - 2], [kx + 4, sy - 3.5], [kx + 2, sy - 4.5], [kx + 2, sy - 7]], { stroke: INK, lw: 'obj' });
    g.text('break: a stretch of the ring left out', kx + 8, sy - 3, { align: 'left', size: 2.8, fill: INK, minPx: 3 });
    g.rect(kx, sy - 16, 6, 5, { fill: C.paper, stroke: INK, lw: 'obj' }); g.text('plate: a magnified diagram', kx + 8, sy - 14, { align: 'left', size: 2.8, fill: INK, minPx: 3 });
    g.rect(kx + 80, sy - 3.5, 6, 3, { cut: 'concrete' }); g.text('cut concrete', kx + 88, sy - 3, { align: 'left', size: 2.8, fill: INK, minPx: 3 });
    g.rect(kx + 80, sy - 15.5, 6, 3, { fill: C.dip, stroke: INK, lw: 'obj' }); g.text('superconducting magnet', kx + 88, sy - 15, { align: 'left', size: 2.8, fill: INK, minPx: 3 });
  });

  /* =========================== sky: an airliner on the Geneva approach and high cirrus (fills the band above y 30) =========================== */
  S.under({ z: 2, name: 'airliner', bbox: [-420, 50, 340, 66] }, function (g, t) {
    var u = XS.loop(t, 110), x = -420 + u * 760, y = 60 - u * 4;
    g.line(x - 70, y + 3.4, x - 6, y + 0.4, { stroke: '#ffffff', lwWorld: 0.9, alpha: 0.55, cap: 'round' });
    g.line(x - 40, y + 2.4, x - 6, y + 0.8, { stroke: '#ffffff', lwWorld: 0.5, alpha: 0.6 });
    g.push().translate(x, y).rotate(-0.06);
    g.rrect(-4.5, -0.45, 9, 0.9, 0.45, st('#eef1f4', 'hair')); g.poly([-3.8, 0.3, -4.6, 1.9, -3.3, 1.9, -2.6, 0.3], st('#d9dee3', 'hair'));
    g.poly([-0.6, 0, 1.4, 0, -1.6, -1.4, -2.4, -1.4], st('#cfd5db', 'hair')); g.pop();
  });
  S.under({ z: 1, name: 'cirrus', bbox: [-420, 30, 340, 69], maxPx: 30 }, function (g, t) {
    for (var i = 0; i < 6; i++) { var x = -400 + ((i * 131 + t * 0.8) % 660), y = 34 + (i * 23) % 26; g.line(x, y, x + 40 + i * 6, y + 1.2, { stroke: '#ffffff', lwWorld: 0.8, alpha: 0.45, cap: 'round' }); g.line(x + 12, y - 1.4, x + 34 + i * 4, y - 0.6, { stroke: '#ffffff', lwWorld: 0.5, alpha: 0.4, cap: 'round' }); }
  });

  /* =========================== UX15: the top gangway of the HS structure (people and the A4 chamber land here) =========================== */
  S.back({ z: -11.5, name: 'HS top gangway', bbox: [-14, -67, 14, -64.6] }, function (g) {
    [[-13.3, -6.2], [0.2, 13.3]].forEach(function (s) {
      g.rect(s[0], -66.22, s[1] - s[0], 0.22, st('#7d8791', 'obj'));
      if (g.px > 10) { var c = g.ctx, x; c.beginPath(); for (x = s[0] + 0.15; x < s[1]; x += 0.15) { c.moveTo(x, -66.2); c.lineTo(x, -66.02); } g.paint({ stroke: '#59616e', lw: 'hair' }); }
      K.railing(g, s[0], -66, s[1], -66, { h: 1.05, posts: 1.3, color: C.hvY });
      for (var x2 = s[0] + 0.3; x2 < s[1]; x2 += 2.6) g.rect(x2, -67.6, 0.14, 1.4, st('#8fae9a', 'hair'));
    });
    if (g.px > 6) cap(g, 'HS top gangway: new chambers are set in from here', -9.7, -67.3, 0.22, { minPx: 6, fill: '#3a4660' });
  });

  /* =========================== BEAM / ACCESS door signs and the "why is it empty?" captions =========================== */
  var doors = [-69.2, -63.5, 27.8, 97, -201, -263, -319, 151.5];
  S.mid({ z: 13, name: 'access signs', bbox: [-330, TF, 155, TC], minPx: 5 }, function (g) {
    var on = S.state.mode === 0; doors.forEach(function (x) {
      if (x < g.view.x0 - 2 || x > g.view.x1 + 2) return;
      g.rect(x - 0.45, TF + 2.15, 0.9, 0.32, { fill: on ? C.red : C.okG, stroke: INK, lw: 'hair' });
      if (g.px > 18) cap(g, on ? 'BEAM ON' : 'ACCESS', x, TF + 2.31, 0.15, { fill: '#fff', weight: 700, minPx: 5 });
    });
  });
  var bores = [[-62, -26.5], [-200, -68], [-262, -206], [-318, -268], [26.5, 90], [96, 150]];
  S.fx({ z: 3, name: 'empty-tunnel captions', bbox: [-330, TF, 155, TC], minPx: 4, maxPx: 45 }, function (g) {
    var s = S.state; if (s.mode !== 0 || s.seq === 'back') return;
    bores.forEach(function (b) {
      var vx0 = Math.max(b[0] + 3, g.view.x0 + 4), vx1 = Math.min(b[1] - 3, g.view.x1 - 4); if (vx1 - vx0 < 14) return; var x = (vx0 + vx1) / 2;
      g.rect(x - 7, TF + 2.6, 14, 0.6, { fill: '#10203a', alpha: 0.82 });
      cap(g, 'Beam on: nobody may enter.  Press "Technical stop" to let the crews in.', x, TF + 2.9, 0.26, { fill: '#fff6d8', fit: 13.4, minPx: 5 });
    });
  });

  /* =========================== tram passengers (S9) and the tunnel tractor crew =========================== */
  S.mid({ z: 45.5, name: 'tram passengers', frame: L.tram, bbox: [-164, 0, -124, 5], minPx: 6 }, function (g) {
    var x = L.tramX(); if (x < -182) return; g.push(); g.clipRect(-164 - x, -1, 60, 8); if (L.tramRiders) L.tramRiders(g, x); g.pop();
  });
  S.person({ frame: L.tractor, at: [0.15, 0.64], pose: 'sit', costume: CO('VAC', 4100), role: 'Tractor driver', name: 'Rui Almeida', note: 'Driving the electric tractor: 3 km between shafts at walking pace', facing: function () { return L.trDir(); }, hidden: function (t, S) { return S.state.ppl < 0.5; }, z: 47 });
  S.person({ frame: L.tractor, at: function () { return [-L.trDir() * 2.9, 0.14]; }, pose: 'sit', costume: CO('MAG', 4101), role: 'Magnet technician', note: 'Riding on the parts trailer to the next interconnect', facing: function () { return L.trDir(); }, hidden: function (t, S) { return S.state.ppl < 0.5; }, z: 47 });

  /* =========================== S1: the last token (A2b "back", T 0–24) =========================== */
  S.story({ name: 'S1 last token', loop: false, idleHidden: true, clock: function (t, S) { var T0 = L.seqT('back'); return T0 >= 0 ? T0 : null; },
    actors: { m7: { name: 'Jakub Nowak', role: 'Magnet technician, blue helmet no. 7', costume: CO('MAG', 4200, { prop: 'wrench' }) } },
    script: function (a) {
      a.m7.at(-110, TF, 1).note('Torque-wrenching a busbar clamp: he has not heard the siren').pose('kneel+hammer', 2.2)
        .note('The siren! Packing the torque wrench').pose('crouch+inspect', 1.2).note('Running for the sector door: he still has token no. 7')
        .runTo(-71, TF).note('Through the sector door: a 6-minute ride to the PX15 lift (compressed)').hide(3.2)
        .teleport(274, 0).note('Out of the PX15 lift, everyone waiting for him').walkTo(271.3, 0, { speed: 1.4 })
        .note('Hanging the LAST token in the cabinet: the beam permit can go green').pose('reach', 1.6, { facing: -1 })
        .note('Sheepish wave to the access guard').pose('wave', 3, { facing: -1 }).pose('stand', 4, { facing: -1 });
    } });

  /* =========================== A4 / S3: the muon chamber crew =========================== */
  function low() { return S.state.seq !== 'lower'; }
  function chP(tt) { return L.chPos(clamp(tt, 0, 60)); }
  // banksman on the SX1 floor: signals the crane, then talks the descent down on the radio
  S.person({ at: [-24.5, 0], costume: CO('RIG', 4300), role: 'Banksman (crane signaller)', name: 'Sven Larsen', hidden: low,
    pose: function () { var tt = L.chT(); if (tt < 6) return { pose: 'pointUp', facing: -1, prop: undefined, note: 'Signalling: hook down to the spreader' }; if (tt < 16) return { pose: 'wave', facing: 1, prop: undefined, note: 'Signalling: travel to the shaft, slowly' }; if (tt < 47) return { pose: 'phone', facing: 1, prop: 'radio', note: '"Forty metres... thirty... slow down"' }; return { pose: 'stand', facing: 1, prop: 'radio', note: 'Load landed; waiting for the hook to come up' }; } });
  // two riggers on tag lines: one walks beside the load to the shaft edge, one waits on the far side; both pay the lines out
  function tagX(tt) { return tt < 6 ? -34.3 : tt < 16 ? Math.min(chP(tt).x - 3.3, -19.6) : -19.6; }
  S.person({ at: function () { return [tagX(L.chT()), 0]; }, costume: CO('RIG', 4310), role: 'Rigger on a tag line', hidden: low,
    pose: function () { var tt = L.chT(); if (tt < 6) return { pose: 'strap', facing: 1, prop: undefined, note: 'Shackling a sling to the chamber frame' }; if (tt < 16 && tagX(tt) > -19.65 === false) return { pose: 'walk', u: tagX(tt), facing: 1, prop: undefined, note: 'Walking beside the load, tag line in hand' }; if (tt < 32) return { pose: 'haul', facing: 1, prop: undefined, note: 'Paying out the tag line: no spinning in the shaft' }; return { pose: 'lookout', facing: 1, prop: undefined, note: 'Watching the chamber vanish down the shaft' }; } });
  S.person({ at: [1.0, 0], costume: CO('RIG', 4311), role: 'Rigger on a tag line', hidden: low,
    pose: function () { var tt = L.chT(); if (tt < 12) return { pose: 'pointUp', facing: -1, prop: undefined, note: 'Waiting at the far edge of the shaft for the line' }; if (tt < 32) return { pose: 'haul', facing: -1, prop: undefined, note: 'Holding the second tag line taut' }; return { pose: 'lookout', facing: -1, prop: undefined, note: 'Shaft gate closed again behind the load' }; } });
  S.mid({ z: 45, name: 'tag lines', bbox: [-42, -14, 4, 8], minPx: 4 }, function (g) {
    if (low()) return; var tt = L.chT(); if (tt < 6 || tt > 32) return; var p = chP(tt); if (p.y < -14) return;
    g.line(tagX(tt) + 0.3, 1.05, p.x - p.w / 2, p.y + 0.3, { stroke: C.hvO, lw: 'fine' });
    if (tt > 12) g.line(0.7, 1.05, p.x + p.w / 2, p.y + 0.3, { stroke: C.hvO, lw: 'fine' });
  });
  // reception team on the HS top gangway
  [[-12.6, 'RIG'], [-12.0, 'RIG'], [-5.6, 'RIG'], [-4.0, 'MUO'], [-3.0, 'MUO']].forEach(function (r, k) {
    S.person({ at: function () { var tt = L.chT(); if (tt < 50 || k > 2) return [r[0], -66]; var q = XS.smooth(clamp((tt - 50) / 8, 0, 1)); return [Math.min(r[0] + q * 6.4, k === 2 ? -5.6 : -6.6), -66]; }, costume: CO(r[1], 4320 + k), role: k < 3 ? 'Rigger (receiving the load)' : 'Muon-system physicist', hidden: function () { return low() || L.chT() < 30; },
      pose: function () { var tt = L.chT(); if (tt < 46) return { pose: k === 2 ? 'phone' : 'pointUp', facing: k < 2 ? 1 : -1, prop: k === 2 ? 'radio' : undefined, note: 'Watching the chamber come down out of the shaft' }; if (tt < 50) return { pose: 'reach', facing: k < 2 ? 1 : -1, prop: undefined, note: 'Guiding the frame onto the gangway' }; if (tt < 58) return { pose: k < 2 ? 'push' : 'point', u: tt, facing: k < 2 ? 1 : -1, prop: undefined, note: 'Sliding the chamber into its slot on the rails' }; return { pose: k < 3 ? 'stand' : 'crouch+inspect', facing: -1, prop: undefined, note: k < 3 ? 'Load set: unhooking the slings' : 'Connecting gas, HV and readout to the new chamber' }; } });
  });

  /* =========================== S8: opening an interconnect at MB3/MB2 (x −107.8), loop 60 s, access only =========================== */
  var IC = [-109.3, -107.8, -106.3];
  [0, 1, 2].forEach(function (i) {
    function slot(t) { t = t - i * 0.7 + 60; var k = Math.floor(t / 20), f = (((t % 20) + 20) % 20) / 2, a = IC[(i + k) % 3], b = IC[(i + k + 2) % 3]; return { x: f < 1 ? lerp(b, a, XS.smooth(f)) : a, walk: f < 1, s: (i + k) % 3 }; }
    S.person({ at: function (t) { return [slot(t).x, TF]; }, costume: CO(['MAG', 'VAC', 'ELE'][i], 4400 + i), role: ['Magnet technician (interconnect team)', 'Vacuum technician (interconnect team)', 'Electrician (interconnect team: busbar splices)'][i], hidden: function (t, S) { return S.state.ppl < 0.25; },
      pose: function (t) { var p = slot(t); if (p.walk) return { pose: 'walk', u: p.x * 3, facing: 1, prop: undefined, note: 'Swapping places: the kneeling job is hard on the back' };
        if (p.s === 1) return { pose: 'kneel+inspect', facing: -1, prop: 'torch', note: 'Borescope in the beam-line bellows: checking the RF fingers' };
        return { pose: 'push', facing: p.s === 0 ? 1 : -1, prop: undefined, note: 'Holding the bellows sleeve slid open' }; } });
  });
  S.person({ at: [-104.6, TF], pose: 'write', prop: 'tablet', facing: -1, costume: CO('MAG', 4403), name: 'Aiko Sato', role: 'Interconnect team leader', note: 'Logging the RF-finger check for interconnect 12L1', hidden: function (t, S) { return S.state.ppl < 0.25; } });
  S.mid({ z: 44, name: 'interconnect trolley', bbox: [-104.2, TF, -102.2, TF + 1.4], minPx: 6 }, function (g) {
    if (S.state.ppl < 0.25) return; var x = -104.1;
    g.rect(x, TF + 0.2, 1.7, 0.08, st('#59616e')); g.rect(x + 0.1, TF + 0.28, 0.7, 0.5, st('#dfe3e6')); g.rect(x + 0.18, TF + 0.5, 0.4, 0.2, st('#203a5c', 'hair'));
    g.rect(x + 0.95, TF + 0.28, 0.65, 0.42, st('#e9b92b')); g.circle(x + 1.27, TF + 0.85, 0.14, st('#8a9199', 'hair'));
    K.wheel(g, x + 0.25, TF + 0.1, 0.1, 0, { solid: true, color: '#2a2d33' }); K.wheel(g, x + 1.45, TF + 0.1, 0.1, 0, { solid: true, color: '#2a2d33' });
    if (g.px > 30) { cap(g, 'He leak detector', x + 0.45, TF + 0.9, 0.08, { minPx: 6 }); cap(g, 'orbital welder', x + 1.27, TF + 1.1, 0.08, { minPx: 6 }); var r = 2e-10 * (1 + 0.3 * Math.sin(g.t)); cap(g, r.toExponential(1), x + 0.38, TF + 0.6, 0.07, { fill: '#7FD3E6', font: 'mono', minPx: 6 }); }
  });

  /* =========================== S14: gas round in USA15 (loop 110 s, always) =========================== */
  S.story({ name: 'S14 gas round', loop: 110, actors: { g: { name: 'Olga Petrova', role: 'Gas technician', costume: CO('TDAQ', 4500, { prop: 'clipboard' }) } }, script: function (a) {
    a.g.at(230, BB.F2, 1).note('Gas round: reading the bubblers on every rack').walkTo(240, BB.F2).pose('inspect', 6, { note: 'Rack 3: flow on the muon gas mixture is in band' })
      .walkTo(246, BB.F2).pose('inspect', 6, { note: 'Rack 5: one bubbler is slow, noting it' }).walkTo(252, BB.F2).pose('write', 6, { note: 'Rack 8: logging the flows' })
      .carry('box').walkTo(272.4, BB.F2).note('Down one level in the personnel lift, a spare board in an anti-static bag').hide(5).teleport(272.4, BB.F1)
      .walkTo(251.2, BB.F1).note('Handing the board to the readout expert').pose('reach', 3, { facing: -1 }).carry(null).pose('talk', 4, { facing: -1, note: '"Slot 14, the one with the red LED"' })
      .walkTo(272.4, BB.F1).hide(5).teleport(272.4, BB.F2).walkTo(230, BB.F2);
  } });

  /* =========================== close-zoom detail: the arc =========================== */
  S.back({ z: -17, name: 'arc close detail', bbox: [-200, L.TI, -68, TC], minPx: 40 }, function (g) {
    var x, vx0 = Math.max(-200, g.visX0(-200)), vx1 = Math.min(-68, g.visX1(-68)), RC = 0.457;
    // vacuum-vessel stiffening rings and pump-out ports on every dipole, stencils, cable from crate to the magnet
    L.MB.forEach(function (mx, k) {
      var v0 = mx + 0.25; if (v0 > vx1 || v0 + 15.1 < vx0) return;
      [2.6, 5.2, 9.9, 12.5].forEach(function (d) { g.rect(v0 + d, BY - RC - 0.02, 0.06, 2 * RC + 0.04, st('#1a4f8f', 'hair')); });
      g.rect(v0 + 9.2, BY + RC, 0.22, 0.12, st('#c9ced3', 'hair')); g.rect(v0 + 9.18, BY + RC + 0.12, 0.26, 0.04, st('#59616e', 'hair'));
      cap(g, 'CRYOSTAT ' + (3100 + k * 37) + ' · DO NOT CLIMB', v0 + 11.6, BY - 0.24, 0.07, { fill: '#cfe0f5', font: 'mono', minPx: 6 });
      cap(g, '1.9 K', v0 + 1.3, BY - 0.24, 0.08, { fill: '#7FD3E6', font: 'mono', minPx: 6 });
      K.cable(g, [v0 + 4.9, TF + 0.4], [v0 + 5.6, BY - RC], 0.12, { color: '#2b3346' });
      g.rect(v0 + 4.65, TF + 0.12, 0.5, 0.18, st('#3d4654', 'hair')); g.circle(v0 + 4.75, TF + 0.21, 0.025, { fill: XS.hash(k, 9) > 0.15 ? C.okG : C.hvO });
    });
    // tunnel wall services: water main, compressed air, a distance marker every 50 m, fire extinguishers
    g.rect(vx0, TF + 2.55, vx1 - vx0, 0.08, st('#4d86b3', 'hair')); g.rect(vx0, TF + 2.7, vx1 - vx0, 0.05, st('#3f9a4a', 'hair'));
    for (x = Math.ceil(vx0 / 50) * 50; x < vx1; x += 50) { g.rect(x - 0.25, TF + 1.25, 0.5, 0.28, st('#f4f2e8', 'hair')); cap(g, 'PM15 ' + (Math.round(-x * 10 + 3300)) + ' m', x, TF + 1.39, 0.08, { font: 'mono', minPx: 6 }); }
    for (x = Math.ceil(vx0 / 33) * 33 + 11; x < vx1; x += 33) { g.rrect(x, TF + 0.05, 0.16, 0.5, 0.05, st(C.red, 'hair')); g.rect(x + 0.03, TF + 0.55, 0.1, 0.05, st('#2b2b2b', 'hair')); }
    // a dropped glove and a zip tie near MB3
    g.ellipse(-116.3, TF + 0.03, 0.07, 0.025, { fill: '#e9b92b', stroke: INK, lw: 'hair' }); g.line(-118.2, TF + 0.01, -118.05, TF + 0.02, { stroke: '#f4f2e8', lw: 'hair' });
  });

  /* =========================== close-zoom detail: USA15 counting rooms =========================== */
  S.back({ z: -10, name: 'USA15 close detail', bbox: [222, -90, 272, -70], minPx: 35 }, function (g) {
    var F1 = BB.F1, x, k;
    // overhead cable trays with fibre bundles (orange OM fibre, black power, yellow single-mode)
    [F1 + 3.0, F1 + 3.35].forEach(function (y, j) { g.rect(223, y, 48, 0.08, st('#8a9199', 'hair')); for (k = 0; k < 3; k++) g.rect(223, y + 0.08 + k * 0.05, 48, 0.04, { fill: ['#f08a2a', '#2b2b2b', '#f2d21d'][(k + j) % 3] }); });
    // crates in the racks: VME/ATCA crates with boards and fan trays; fibres dropping from the trays
    for (var i = 0; i < 26; i++) {
      x = 223.4 + i * 0.66 + Math.floor(i / 4) * 0.62 + Math.floor(i / 13) * 1.2 - 0.06; if (x > 270.5) break;
      for (k = 0; k < 3; k++) { var y0 = F1 + 0.25 + k * 0.62; g.rect(x + 0.06, y0, 0.58, 0.04, st('#59616e', 'hair')); for (var b = 0; b < 9; b++) g.rect(x + 0.1 + b * 0.055, y0 + 0.06, 0.035, 0.42, { fill: XS.hash(x + b, k) > 0.85 ? '#c9a04a' : '#8a9199' }); }
      g.rect(x + 0.06, F1 + 2.0, 0.58, 0.1, st('#3d4654', 'hair'));
      if (i % 2 === 0) K.cable(g, [x + 0.35, F1 + 3.0], [x + 0.4, F1 + 2.1], 0.08, { color: '#f08a2a' });
    }
    cap(g, 'each orange fibre carries one slice of the detector at 40 MHz', 248, F1 + 2.75, 0.12, { minPx: 6, fill: '#3a4660' });
  });

  /* =========================== data centre: fill the empty upper half of the hall =========================== */
  S.back({ z: -19, name: 'data centre services', bbox: [-336, 0, -282, 10], minPx: 4 }, function (g) {
    var x;
    // hot-aisle containment roofs above the rack rows, cable trays, cooling ducts and in-row coolers
    [[-334.2, -324.5], [-322.6, -312.9], [-311, -301.3]].forEach(function (r) { g.rect(r[0], 3.15, r[1] - r[0], 0.12, st('#c9ced3', 'hair')); g.rect(r[0], 3.27, r[1] - r[0], 0.06, { fill: '#f08a2a' }); g.rect(r[0], 3.45, r[1] - r[0], 0.06, { fill: '#2b3346' }); });
    K.duct(g, [[-336, 6.4], [-284, 6.4]], 1.1, { color: '#cfd6dc' });
    for (x = -332; x < -296; x += 6) { g.rect(x, 5.85, 0.5, 0.55, st('#aab4bc', 'hair')); g.line(x + 0.25, 5.85, x + 0.25, 3.45, { stroke: '#aab4bc', lw: 'hair', dash: [3, 3] }); }
    if (g.px > 10) { cap(g, 'cold air in at 24 °C · hot aisle out at 35 °C', -315, 7.4, 0.5, { minPx: 5, fill: '#3a4660' }); cap(g, 'about 100,000 processor cores in this hall', -315, 4.6, 0.45, { minPx: 5, fill: '#3a4660' }); }
  });
});
