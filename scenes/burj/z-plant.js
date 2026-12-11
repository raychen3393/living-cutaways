/* BURJ part — the seven plant bands: staged water (tanks + pump sets, levels animated from S.state.tank),
   plate heat exchangers, air-handling units with turning fans, substations, refuge floors; riser flows in the core;
   the technicians. Roles per level: water / air / power (3-storey bands), hx + air (L17–18), water (L155). */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, F = G.F, CO = G.CO, C = XS.costume, hash = XS.hash;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  var W = { tank: 6.4, vpump: 0.9, valve: 1.2, ahu: 5.4, hx: 1.6, pump: 1.8, trafo: 2.6, sw: 4.2, bench: 2.4, cal: 1.9, garage: 8.2, mess: 3.4, pool: 5 };
  var ROLE = { 17: 'hx', 18: 'airpow', 40: 'water', 41: 'air', 42: 'power', 73: 'water', 74: 'air', 75: 'power', 109: 'water', 110: 'air', 111: 'power', 136: 'water', 137: 'air', 138: 'power', 155: 'top' };
  var SEQ = { hx: ['hx', 'hx', 'hx', 'hx', 'pump', 'pump', 'pump', 'pump', 'cal', 'cal', 'cal', 'pump', 'pump'], airpow: ['ahu', 'ahu', 'ahu', 'trafo', 'trafo', 'sw'],
    water: ['mess', 'tank', 'tank', 'vpump', 'vpump', 'vpump', 'vpump', 'valve'], air: ['ahu', 'hx', 'hx', 'pump', 'pump', 'ahu', 'hx', 'ahu'], power: ['bench', 'bench', 'bench', 'trafo', 'trafo', 'sw', 'trafo'], top: ['tank'] };
  var TANKIDX = { 40: 0, 73: 1, 109: 2, 136: 3, 155: 4 };
  G.plantPlan = {};
  function plan(n) {
    var tip = G.tip(n), role = ROLE[n], seq = SEQ[role].slice(), out = [], x = 12.5, lim = tip - 2.6, i, garage = (n === 40 || n === 73 || n === 109);
    if (garage) lim = tip - 9.2;
    if (n !== 109 && seq[0] === 'mess') seq.shift();
    if (n === 42 || n === 75) seq.splice(2, 0, 'pool');                 // the sky-lobby pool above hangs its plant here
    for (i = 0; i < seq.length; i++) {
      var k = seq[i], w = W[k]; if (k === 'tank') w = n === 155 ? 3.0 : Math.min(6.4, (lim - 13) / 2 - 2.8);
      G.WALLS.forEach(function (wx) { if (x < wx + 0.6 && x + w > wx - 0.6) x = wx + 0.7; });      // do not straddle a cross wall
      if (x + w > lim) continue; if (k === 'tank' && w < 2.4) continue;
      out.push({ k: k, x: x, w: w }); x += w + 0.35;
    }
    return (G.plantPlan[n] = out);
  }
  function drawPlant(g, n) {
    var y = Y[n] + 0.09, top = G.top(n), tip = G.tip(n), px = g.px, pl = G.plantPlan[n], i;
    if (px > 6) { g.line(12, y + 0.02, tip - 1, y + 0.02, { stroke: '#e3c62f', lw: 'fine', dash: [8, 5] }); K.duct(g, [[12.3, top - 0.7], [tip - 1.2, top - 0.7]], 0.55, { color: '#c3c8cb' }); g.line(12, top - 1.25, tip - 1, top - 1.25, { stroke: P.hv, lwWorld: 0.12, minLw: 0.6 }); g.line(12, top - 1.45, tip - 1, top - 1.45, { stroke: P.fire, lwWorld: 0.08, minLw: 0.5 }); }
    for (i = 0; i < pl.length; i++) {
      var m = pl[i], x = m.x;
      if (m.k === 'tank') { g.rect(x, y, m.w, 0.3, st('#59616d', 'hair')); g.rect(x, y + 0.3, m.w, 3.2, st('#b7d3c2')); if (px > 7) { var c = g.ctx, a; c.beginPath(); for (a = x + 1; a < x + m.w; a += 1) { c.moveTo(a, y + 0.3); c.lineTo(a, y + 3.5); } c.moveTo(x, y + 1.3); c.lineTo(x + m.w, y + 1.3); c.moveTo(x, y + 2.4); c.lineTo(x + m.w, y + 2.4); g.paint({ stroke: '#7fa08d', lw: 'hair' }); g.rect(x + m.w - 0.9, y + 0.3, 0.9, 3.2, { fill: '#c8372d', alpha: 0.35 }); K.ladder(g, x + 0.4, y, y + 3.6, { color: '#59616d', w: 0.35 }); } }
      else if (m.k === 'vpump') F.vpump(g, x + 0.45, y, n === 155 ? P.fire : P.cold);
      else if (m.k === 'valve') { K.pipe(g, [[x, y + 1.2], [x + 1.2, y + 1.2]], 0.2, { color: '#6ea6dc' }); K.valve(g, x + 0.6, y + 1.2, 0.5, { type: 'wheel' }); if (px > 22) g.text('PRV  9 → 3 bar (illustrative)', x + 0.6, y + 2.0, { size: 0.2, fill: INK }); }
      else if (m.k === 'ahu') F.ahu(g, x, y, m.w);
      else if (m.k === 'hx') { F.hx(g, x + 0.2, y); }
      else if (m.k === 'pump') F.pump(g, x + 0.15, y, n === 17 ? '#3f8f5a' : '#3d5a80');
      else if (m.k === 'cal') { g.rrect(x + 0.2, y + 0.2, 1.5, 3.0, 0.5, st('#d7dcde')); g.rect(x + 0.4, y, 0.15, 0.2, '#59616d'); g.rect(x + 1.35, y, 0.15, 0.2, '#59616d'); if (px > 8) { g.line(x + 0.2, y + 1.2, x + 1.7, y + 1.2, { stroke: '#8d969c', lw: 'hair' }); g.line(x + 0.2, y + 2.2, x + 1.7, y + 2.2, { stroke: '#8d969c', lw: 'hair' }); } }
      else if (m.k === 'pool') {                                  // pool plant: balance tank, two sand filters, circulation pump, UV unit, pipes up to the basin
        g.rect(x, y, 1.6, 1.5, st('#c9d6d8')); g.rect(x + 0.08, y + 0.08, 1.44, 0.9, '#2a97a3'); g.line(x + 0.08, y + 0.98, x + 1.52, y + 0.98, { stroke: '#bff2f4', lw: 'fine' });
        for (var fi = 0; fi < 2; fi++) { g.rrect(x + 1.9 + fi * 0.85, y + 0.12, 0.7, 1.7, 0.3, st('#3d5a80')); if (px > 10) g.rect(x + 2.05 + fi * 0.85, y + 1.2, 0.4, 0.06, '#d9c08a'); }
        F.pump(g, x + 3.6, y, '#2a97a3'); if (px > 6) { K.pipe(g, [[x + 0.8, y + 1.5], [x + 0.8, top - 0.1]], 0.14, { color: '#2a97a3' }); K.pipe(g, [[x + 4.4, y + 0.6], [x + 4.4, top - 0.1]], 0.14, { color: '#6ea6dc' }); }
        if (px > 16) g.text('POOL ' + (n + 1) + ' · BALANCE TANK', x + 0.8, y + 1.75, { size: 0.13, fill: INK, font: 'mono' });
      }
      else if (m.k === 'trafo') F.trafo(g, x + 0.2, y);
      else if (m.k === 'sw') F.switchgear(g, x, y, 4);
      else if (m.k === 'bench') { K.bench(g, x + 0.2, y, 2.0, { back: true, color: '#c9cfd3' });
        /* refuge kit (round 3): stacked drinking-water crates, a first-aid box, and the stair-pressurisation fan in the soffit */
        for (var wq = 0; wq < 5; wq++) { var wx = x + 2.4 + (wq % 3) * 0.42 + (wq > 2 ? 0.21 : 0), wy = y + (wq > 2 ? 0.34 : 0); g.rect(wx, wy, 0.4, 0.34, st('#8fd0e8', 'hair')); if (px > 12) for (var bq = 0; bq < 3; bq++) g.rect(wx + 0.05 + bq * 0.12, wy + 0.05, 0.08, 0.26, '#d9f0f8'); }
        var fy = (n === 42 || n === 75) ? y + 0.05 : top - 0.75;     // under a sky-lobby pool the fan stands on the plant floor, not in the (wet) soffit
        g.rrect(x + 3.9, fy, 1.9, 0.6, 0.12, st('#b9c0c4', 'hair')); g.circle(x + 4.4, fy + 0.3, 0.25, st('#59616d', 'hair')); if (px > 10) { g.line(x + 4.4, fy + 0.05, x + 4.4, fy + 0.55, { stroke: '#22252c', lw: 'hair' }); g.text('STAIR PRESSURISATION', x + 5.0, fy > y + 1 ? top - 0.95 : fy + 0.8, { size: 0.12, fill: INK, font: 'mono', minPx: 5 }); }
        if (i === 0 && px > 8) { g.rect(12.0, y + 1.75, 1.9, 0.38, st('#c8372d', 'hair')); g.text('FIREFIGHTING LIFT', 12.95, y + 1.94, { size: 0.15, fit: 1.8, fill: '#ffffff', minPx: 5 }); } if (i === 0 && px > 6) { g.rect(x + 0.3, y + 2.6, 2.9, 0.6, st('#3f8f5a', 'hair')); g.text('REFUGE FLOOR ' + n, x + 1.75, y + 2.9, { size: 0.3, fit: 2.7, fill: '#f4f1e8', minPx: 5 }); g.rect(x + 6.2, y + 1.1, 0.5, 0.8, st('#c8372d', 'hair')); g.rect(x + 7.2, y + 1.0, 0.6, 0.6, st('#f4f1e8', 'hair')); g.rect(x + 7.42, y + 1.12, 0.16, 0.36, '#3f8f5a'); g.rect(x + 7.32, y + 1.22, 0.36, 0.16, '#3f8f5a'); } }
      else if (m.k === 'mess') { K.locker(g, x, y, 1.6, 1.9, { color: '#e8742a' }); g.rect(x + 1.9, y + 1.7, 1.2, 0.6, st('#11141c', 'hair')); if (px > 12) { g.text('WIND', x + 2.5, y + 2.15, { size: 0.16, fill: '#8fd0e8' }); g.text('STOP > 15 m/s (approx)', x + 2.5, y + 1.5, { size: 0.16, fill: INK }); } }
    }
    if (n === 40 || n === 73 || n === 109) {                      // BMU garage at the nose: shunt rail, spare cradle, rope drums, wash-water tank
      var gx = tip - 9;
      g.rect(gx, y, 8.2, 0.12, st('#59616d', 'hair')); g.line(gx, y + 0.2, tip - 0.5, y + 0.2, { stroke: '#30363f', lw: 'obj' });
      if (px > 6) { g.rect(gx + 0.3, y + 0.2, 1.1, 1.2, st('#8fd0e8', 'hair')); K.winch(g, gx + 2.2, y + 0.6, 0.35, 0, {}); g.rect(gx + 0.2, y + 2.6, 2.4, 0.08, '#f0c419'); g.rect(gx + 0.2, y + 2.0, 0.08, 0.6, '#f0c419'); g.rect(gx + 2.52, y + 2.0, 0.08, 0.6, '#f0c419'); g.rect(gx + 0.2, y + 2.0, 2.4, 0.08, '#f0c419'); }
    }
  }
  [17, 18, 40, 41, 42, 73, 74, 75, 109, 110, 111, 136, 137, 138, 155].forEach(function (n) {
    plan(n); var y = Y[n] + 0.09, pl = G.plantPlan[n], tip = G.tip(n);
    S.back({ z: -29, name: 'plant' + n, bbox: [11.5, Y[n], tip, Y[n + 1]], minPx: 3 }, function (g) { drawPlant(g, n); });
    S.mid({ z: 18, name: 'plant dyn' + n, bbox: [11.5, Y[n], tip, Y[n + 1]], minPx: 5 }, function (g, t) {
      for (var i = 0; i < pl.length; i++) { var m = pl[i];
        if (m.k === 'tank') { var lv = S.state.tank[TANKIDX[n] !== undefined ? TANKIDX[n] : 0] * (0.92 + 0.08 * hash(i, n)); g.rect(m.x + 0.12, y + 0.42, 0.22, 2.96, { fill: '#e9eef0', stroke: INK, lw: 'hair' }); g.rect(m.x + 0.14, y + 0.44, 0.18, 2.92 * lv, P.cold); }
        else if (m.k === 'ahu' && g.px > 8) K.fan(g, m.x + m.w * 0.165, y + 1.45, 0.85, t * 12.5, { blades: 8 });
        else if (m.k === 'vpump') { var on = S.state.pumpOn[TANKIDX[n] !== undefined ? TANKIDX[n] + 1 : 0]; if (g.px > 10) { g.rect(m.x + 0.3, y + 1.0, 0.3, 0.1, '#e3c62f'); if (on) g.line(m.x + 0.45 + 0.12 * Math.sin(t * 25), y + 1.0, m.x + 0.45 + 0.12 * Math.sin(t * 25), y + 1.1, { stroke: INK, lw: 'fine' }); g.circle(m.x + 0.45, y + 1.9, 0.07, on ? '#5fd08a' : '#59616d'); } }
        else if (m.k === 'hx' && g.px > 9) { K.pipeFlow(g, [[m.x + 0.27, y + 0.3], [m.x + 0.27, y + 2.3]], { speed: 0.8, color: P.chs, size: 0.07 }); K.pipeFlow(g, [[m.x + 1.2, y + 2.3], [m.x + 1.2, y + 0.3]], { speed: 0.8, color: P.chr, size: 0.07 }); }
        else if (m.k === 'ahu' && g.px > 12) { var d = (t * 0.5 + i * 0.3) % 1; g.circle(m.x + m.w * 0.48, y + 0.2 - d * 0.18, 0.035, { fill: P.cold, alpha: 1 - d }); }          // condensate drip from the coil tray
      }
    });
    /* technicians: one for every second or third machine */
    var poses = ['inspect', 'turn', 'write', 'crouch+inspect', 'kneel+hammer', 'point'], notes = { tank: 'Dipping the tank: water waits here before the next pump set lifts it another hundred metres.', vpump: 'Listening to a booster pump bearing with a screwdriver against his ear.', ahu: 'Swapping a bag filter: Dubai dust turns them from white to tan in weeks.', hx: 'Logging temperatures either side of the plate heat exchanger: about 1.5 degrees are lost at each hand-over.', trafo: 'Scanning the transformer with a thermal camera: 11,000 volts in, 400 out.', pump: 'Checking a chilled-water pump seal.', cal: 'Hot water for the hotel is made here.', sw: 'Racking a breaker in the switchboard.', bench: 'Testing the refuge-floor emergency phone.', valve: 'Setting a pressure-reducing valve.', mess: 'Checking harnesses in the window-cleaners\' mess room.' };
    pl.forEach(function (m, i) {
      if ((i + n) % 3 !== 0 && !(m.k === 'mess')) return; var seed = n * 50 + i;
      S.person({ role: m.k === 'trafo' || m.k === 'sw' ? 'Electrician' : m.k === 'tank' || m.k === 'vpump' || m.k === 'valve' ? 'Plumber' : m.k === 'bench' ? 'Safety inspector' : m.k === 'mess' ? 'Rope-access technician' : 'HVAC technician', note: notes[m.k],
        costume: m.k === 'mess' ? C.construction(seed, { top: P.orange, bottom: P.orange, hat: 'hardhat', hatColor: '#c8372d' }) : m.k === 'bench' ? C.engineerHiVis(seed) : CO.tech(seed), at: [m.x + m.w + 0.1, y], facing: -1, pose: m.k === 'bench' ? 'phone' : poses[seed % 6], minPx: 3.5 });
    });
    if (ROLE[n] === 'power') { S.floor('ref' + n, 12.6, tip - 3, y, { label: 'the level-' + n + ' refuge floor' }); }
  });
  /* a pigeon that got in through the louvres on L42; kettle and radio on the L17 workbench */
  S.person({ critter: 'rat', name: 'Pigeon', role: 'Got in through the louvres', at: [G.tip(42) - 3.5, Y[42] + 0.09], facing: -1, scale: 0.7, minPx: 9 });
  S.back({ z: -28, name: 'L17 bench', bbox: [12.5, Y[17], 15.6, Y[17] + 2.5], minPx: 8 }, function (g) { var y = Y[17] + 0.09; });
  /* ---------- water stages: tanks drain, pump sets below refill them (S.state.tank / pumpOn) ---------- */
  S.onUpdate(function (t, dt, S) {
    var T = S.state.tank, On = S.state.pumpOn, i;
    for (i = 0; i < 5; i++) { T[i] -= dt * (0.006 + 0.0012 * i); if (T[i] < 0.35) On[i] = 1; if (On[i]) { T[i] += dt * 0.03; if (T[i] > 0.85) On[i] = 0; } }
    S.state.cond = (S.state.cond + dt * 0.004) % 1;
  });
  var STAGE = [[G.B2 + 1, Y[40] + 3], [Y[40] + 1, Y[73] + 3], [Y[73] + 1, Y[109] + 3], [Y[109] + 1, Y[136] + 3], [Y[136] + 1, Y[155] + 3]];
  S.mid({ z: 6, name: 'riser flows', bbox: [6.4, G.B2, 8.2, 595], minPx: 4 }, function (g, t) {
    var a = Math.max(g.visY0(G.B2), G.B2), b = Math.min(g.visY1(594), 594), i; if (b - a < 1) return;
    for (i = 0; i < 5; i++) if (S.state.pumpOn[i]) { var s0 = Math.max(a, STAGE[i][0]), s1 = Math.min(b, STAGE[i][1]); if (s1 > s0) K.pipeFlow(g, [[6.6, s0], [6.6, s1]], { speed: 2, color: '#ffffff', size: 0.07, dash: 0.5, gap: 1.2 }); }
    K.pipeFlow(g, [[6.82, b], [6.82, a]], { speed: 1.2, color: '#d9ecff', size: 0.05, dash: 0.3, gap: 2.2 });
    K.pipeFlow(g, [[7.05, a], [7.05, b]], { speed: 1.5, color: '#ffffff', size: 0.05, dash: 0.4, gap: 1.8 }); K.pipeFlow(g, [[7.27, b], [7.27, a]], { speed: 1.5, color: '#cfe6f2', size: 0.05, dash: 0.4, gap: 1.8 });
    K.pipeFlow(g, [[7.72, b], [7.72, a]], { speed: 3, color: '#bfe6c8', size: 0.05, dash: 0.3, gap: 3.1 }); K.pipeFlow(g, [[7.9, b], [7.9, a]], { speed: 0.8, color: '#ffffff', size: 0.04, dash: 0.2, gap: 2.6 });
  });
  /* B2 break tanks + condensate holding tank (dynamic levels) */
  S.mid({ z: 6, name: 'B2 tanks', bbox: [-39, G.B2, 26.5, G.B1 - 0.4], minPx: 3 }, function (g, t) {
    var y = G.B2 + 0.06; K.tank(g, -38.8, y + 0.2, 8, 2.2, { level: 0.72 + 0.05 * Math.sin(t * 0.05), liquid: 'water', bands: 3 }); K.tank(g, -29.8, y + 0.2, 8, 2.2, { level: 0.66 + 0.05 * Math.sin(t * 0.05 + 2), liquid: 'water', bands: 3 });
    K.tank(g, 15.2, y + 0.2, 10, 2.2, { level: 0.25 + 0.6 * S.state.cond, liquid: 'waterShallow', bands: 4 });
    if (S.state.cond > 0.86 && g.px > 6) K.pipeFlow(g, [[27.6, y + 0.5], [29, y + 0.5], [29, G.B1 - 1.9], [-110, G.B1 - 1.9]], { speed: 1.5, color: '#bfe6c8', size: 0.06 });
  });
  /* irrigation sprinklers on the podium lawn when the condensate pump runs */
  S.mid({ z: 22, name: 'sprinklers', bbox: [83, 7, 101, 10], minPx: 3 }, function (g, t) { if (S.state.cond < 0.86) return; for (var i = 0; i < 4; i++) { var x = 86 + i * 4, a = Math.sin(t * 0.8 + i) * 2.2; g.quad(x, 7.25, x + a * 0.5, 9, x + a, 7.3, { stroke: '#e9f6fa', lw: 'fine' }); } });
});
