/* BATHS part (round 2) — the stories and set-piece pieces still missing after round 1:
   S2 the water tracer · S5 the towel run · S12 the plumber and the leak · A3 bell: arrivals walked in from the street ·
   A5 closing time: dressed bathers walking out of both entrances · A6 rain: downpipes, splashes, puddles ·
   roof antefixes · a marker over the thief during the chase. Loaded before fx-fade.js so its people fade too. */
XS.part('baths', function (S) {
  var K = XS.kit, INK = XS.INK, B = S.B, C = B.col, P = B.P, cos = B.cos, cyc = B.cyc, seq = XS.seq, F = B.FFL, PF = B.PF;

  /* ---------------- A3 bell: the rush now arrives from the street ----------------
     14 exercisers come in from the left end of the street, through the vestibule and its back door (the corridor to the
     palaestra is beyond the cut), come out of the latrine-side door of the south portico, cross the court and queue in the
     scraping room. Staggered every 1.6 s, so the building visibly fills up. */
  for (var w = 0; w < 14; w++) (function (w) {
    /* r4: in pairs, jostling two abreast (the far one smaller and behind), led by a named runner the bell camera follows */
    var lead = w === 0, t0 = lead ? 1.2 : 1.6 + Math.floor((w + 1) / 2) * 1.9 + (w % 2 ? 0 : 0.3), sp = lead ? 2.7 : 1.95 + (w % 3) * 0.14, dx = w % 2 ? 0 : 0.35, far = !lead && w % 2 === 0;
    S.story({ name: 'bell rush ' + w, loop: false, idleHidden: true, clock: function (t, S) { var a = B.seq(S, 'bell'); return a >= 0 && a < 60 ? a : null; },
      actors: { m: lead ? { name: 'Sextus Popidius', role: 'First to the bell', costume: cos.tunic(720, { garmentColor: '#b5483a' }), note: 'Always first in when the bell goes: the first into the hot pool gets the cleanest water.', z: 62 }
        : { role: 'Exerciser', costume: w % 3 === 2 ? cos.rich(720 + w) : cos.tunic(720 + w), note: 'The bell! Off to the baths before the water cools.', scale: far ? 0.9 : 1, z: far ? 44 : 58 } }, script: function (a) {
        a.m.at(-17.5 - dx, 0, 1).hide(t0).walkTo([[-0.1, 0], [0.7, PF], [4.6, PF]], { speed: sp, note: 'Hurrying in from the street at the sound of the bell' }).hide(2.4)
          .teleport(15.3, PF).walkTo([[18.8, PF], [18.9, 0], [51.0, 0], [51.4, PF], [54.7, PF], [55.4, F], [lead ? 55.7 : 56.1 + (w % 6) * 0.48, F]], { speed: sp, note: lead ? 'Running: first across the court to the scraping room' : 'Across the court to the scraping room' })
          .wait(30, w % 2 ? 'stand' : 'talk', { note: 'Queueing for a slave with a strigil' });
      } });
  })(w);

  /* ---------------- A5 closing time: people walk out ---------------- */
  for (var j = 0; j < 9; j++) (function (j) {
    S.story({ name: 'leaving ' + j, loop: false, idleHidden: true, clock: function (t, S) { var a = B.seq(S, 'drain'); return a >= 0 && a < 70 ? a : null; },
      actors: { m: { role: 'Bather going home', costume: j % 3 === 0 ? cos.toga(780 + j) : j % 3 === 1 ? cos.rich(780 + j) : cos.tunic(780 + j), note: 'Dressed again and off home for dinner' } }, script: function (a) {
        a.m.at(4.6, PF, -1).hide(7 + j * 3.2).walkTo([[0.7, PF], [-0.1, 0], [-17.8, 0]], { speed: 1.15 + (j % 3) * 0.1, note: 'Out into the street: the lamps are lit and the baths are closing' }).hide(30);
      } });
  })(j);
  for (j = 0; j < 5; j++) (function (j) {
    S.story({ name: 'women leaving ' + j, loop: false, idleHidden: true, clock: function (t, S) { var a = B.seq(S, 'drain'); return a >= 0 && a < 70 ? a : null; },
      actors: { m: { role: 'Bather going home', costume: j === 3 ? cos.maid(790 + j) : cos.woman(790 + j), note: 'Dressed and veiled again, going home' } }, script: function (a) {
        a.m.at(142.2, PF, 1).hide(9 + j * 4.5).walkTo([[144.2, PF], [145.0, 0], [156.5, 0]], { speed: 1.0 + (j % 2) * 0.15, note: 'Out by the women\'s door into the back street' }).hide(30);
      } });
  })(j);

  /* ---------------- S5 the towel run (loop 120 s) ---------------- */
  S.story({ name: 'S5 towel run', loop: 120, actors: { t: { name: 'Hilarus', role: 'Bath attendant (towels)', costume: cos.att(870) } }, script: function (a) {
    a.t.at(98.5, F, -1).carry('basket', 'hands', '#e9dfc8').note('Collecting wet towels from the hot room').pose('reach', 3).walkTo(92.9, F, { speed: 1.1 }).hide(3)
      .teleport(83.7, F).walkTo(79.0, F, { speed: 1.1, note: 'Through the warm room with a basket of wet linen' }).hide(2.5)
      .teleport(72.3, F).walkTo([[71.4, F], [70.8, F], [59.9, F], [58.2, F]], { speed: 1.1, note: 'Through the changing room to the terrace stair' }).hide(5)
      .teleport(55.9, 5.62).walkTo(56.6, 5.62, { speed: 0.8, note: 'Up on the terrace' }).carry(null).pose('reach', 8, { note: 'Pegging three wet towels on the line' })
      .carry('laundry', 'hands', '#f4f1e8').pose('reach', 3, { note: 'Taking the dry ones down: an hour in this sun' }).walkTo(55.9, 5.62, { speed: 0.8 }).hide(5)
      .teleport(58.2, F).walkTo(60.4, F, { speed: 1.0, note: 'Down with an armful of dry towels' }).carry(null).pose('crouch', 3, { note: 'Stacking dry towels on the shelf by the door' }).pose('stand', 2)
      .carry('basket', 'hands', '#e9dfc8').walkTo([[70.8, F], [71.4, F], [72.3, F]], { speed: 1.2, note: 'Back for the next load' }).hide(2.5).teleport(79.0, F).walkTo(83.7, F, { speed: 1.2 }).hide(3).teleport(92.9, F).walkTo(98.5, F, { speed: 1.2 });
  } });

  /* ---------------- S12 the plumber and the leak (loop 160 s) ---------------- */
  var LEAK = 160; function lk(t) { return t % LEAK; }
  S.people.forEach(function (p) { if (p.name === 'Stabilio' || (p.role === "Plumber's boy" && Math.abs(p.ctrl.at && p.ctrl.at[0] - 7.0) < 0.1)) { p.hiddenFn = function (t) { var k = lk(t); return k > 11 && k < 41; }; } });
  S.story({ name: 'S12 plumber and the leak', loop: LEAK, clock: function (t) { return lk(t); }, actors: {
      pl: { name: 'Stabilio', role: 'Plumber (plumbarius)', costume: cos.worker(31), z: 58 }, bo: { role: "Plumber's boy", costume: cos.boy(32, { garmentColor: '#8b6a48' }), z: 59 } }, script: function (a) {
    a.pl.at(4.6, PF, -1).hide(12).walkTo(1.5, PF, { speed: 0.9, note: 'Called by the balneator: the stop-box is leaking' }).until(19.5, 'inspect', { note: 'Looking at the puddle round the stop-box' })
      .pose('kneel+hammer', 12.5, { note: 'Wiping the joint clean and running bright new solder round it' }).pose('inspect', 3, { note: 'Dry. Good for another year.' }).walkTo(4.6, PF, { speed: 0.9 }).hide(LEAK);
    a.bo.at(4.6, PF, -1).hide(12.8).carry('pot', 'hands', '#4a4038').walkTo(0.35, PF, { speed: 0.9, note: 'Carrying the charcoal pot' }).face(1).carry(null).pose('crouch', 2.2, { note: 'Levering up the stone lid of the stop-box' })
      .pose('kneel', 13, { note: 'Blowing on the charcoal to keep the iron hot' }).pose('crouch', 2, { note: 'Dropping the lid back' }).carry('pot', 'hands', '#4a4038').walkTo(4.6, PF, { speed: 0.9 }).hide(LEAK);
  } });
  S.fx({ z: 3, name: 'S12 stop-box, puddle, solder', bbox: [-0.2, -0.8, 2.2, 0.5], minPx: 9 }, function (g, t) {
    var k = lk(t), r = seq(k, [[0, 0.05], [10, 0.5], [32, 0.5], [46, 0.05], [160, 0.05]]), lid = k > 19.5 && k < 34;
    g.ellipse(1.05, PF + 0.012, r, 0.022, { fill: '#a9cbd3', alpha: 0.75 });
    if (g.px > 30 && r > 0.15) g.ellipse(1.05, PF + 0.012, r * (0.4 + 0.5 * ((t * 0.7) % 1)), 0.012, { stroke: '#e6f4f8', lw: 'hair', alpha: 0.6 });
    if (!lid) return;
    g.rect(0.7, -0.68, 0.5, 0.83, { fill: '#2f2a28', stroke: INK, lw: 'fine' });                                   /* the open box */
    g.rect(0.7, -0.66, 0.5, 0.12, { fill: C.lead, stroke: INK, lw: 'hair' }); g.rect(0.88, -0.69, 0.14, 0.18, { fill: C.leadHi, stroke: INK, lw: 'hair' });   /* pipe + sleeve joint */
    var bead = XS.clamp((k - 22) / 8, 0, 1); if (bead > 0) g.ellipse(0.95, -0.53, 0.09 * bead, 0.035 * bead, { fill: '#dfe4e8', stroke: INK, lw: 'hair' });
    if (k > 22 && k < 31 && g.px > 40) g.circle(0.95, -0.5, 0.025, { fill: '#ffb347' });
    g.push().translate(1.25, PF).rotate(1.1); g.rect(0, 0, 0.52, 0.07, { fill: '#9d968a', stroke: INK, lw: 'fine' }); g.pop();   /* the lid, leaning */
  });
  S.emitter({ kind: 'wisp', x: 0.95, y: 0.2, size: 0.03, life: 1.6, vel: [0.05, 0.3], strands: 1, alpha: 0.6, minPx: 14, color: '#d9d2c4', on: function (t) { var k = lk(t); return k > 23 && k < 30; }, bbox: [0.5, 0, 1.6, 1.4] });

  /* ---------------- S2 the water tracer (loop 150 s) ---------------- */
  var d1 = B.d1, TR = [  /* x, y, wait (s) after arriving, colour while travelling to this point */
    [-2.1, -0.9, 0, '#3f8fe0'], [-2.1, 6.0, 3, '#3f8fe0'], [-1.6, 5.6, 0, '#3f8fe0'], [-1.6, -0.6, 0, '#3f8fe0'], [55.1, -0.6, 0, '#3f8fe0'], [55.1, -1.18, 0, '#3f8fe0'],
    [106.6, -1.18, 0, '#3f8fe0'], [111.2, -1.18, 0, '#3f8fe0'], [111.2, 4.9, 0, '#3f8fe0'], [113.0, 4.3, 4, '#3f8fe0'], [107.6, 2.6, 4, '#e0a030'], [109.3, 1.4, 6, '#e05030'],
    [106.2, 1.6, 0, '#e05030'], [105.4, 1.05, 0, '#e05030'], [105.6, 0.7, 0, '#e05030'], [103.8, 0.7, 0, '#e05030'], [104.6, 0.55, 0, '#8fa89a'], [104.6, d1(104.6) + 0.25, 0, '#8fa89a'],
    [12.0, d1(12.0) + 0.25, 0, '#8fa89a'], [-4.9, d1(-4.9) + 0.25, 0, '#8fa89a'], [-5.4, -2.5, 3, '#8fa89a']], TK = [], T = 0, i;
  for (i = 0; i < TR.length; i++) { if (i) { var d = Math.hypot(TR[i][0] - TR[i - 1][0], TR[i][1] - TR[i - 1][1]), v = i >= 18 ? 4.2 : i <= 1 ? 0.9 : 3.0; T += d / v; } TK.push([T, i]); T += TR[i][2]; TK.push([T, i]); }
  var TLOOP = 150, tp = [0, 0];
  function tracer(t, out) { var u = t % TLOOP; if (u > T) return null; for (var k = 1; k < TK.length; k++) if (u <= TK[k][0]) { var a = TK[k - 1], b = TK[k], f = b[0] > a[0] ? (u - a[0]) / (b[0] - a[0]) : 1, A = TR[a[1]], Bp = TR[b[1]];
    out[0] = A[0] + (Bp[0] - A[0]) * f; out[1] = A[1] + (Bp[1] - A[1]) * f; out[2] = Bp[3]; return out; } return null; }
  var tq = [0, 0, ''];
  S.mid({ z: 72, name: 'S2 water tracer', bbox: false }, function (g, t) {
    var p = tracer(t, tq); if (!p) return; var r = Math.max(0.09, 3.2 / g.px), ring = r * (1.6 + 0.5 * Math.sin(t * 6));
    if (!g.vis(p[0] - 1, p[1] - 1, p[0] + 1, p[1] + 1)) return;
    g.circle(p[0], p[1], ring, { stroke: p[2], lw: 1.4, alpha: 0.7 });
    g.path(function (c) { c.moveTo(p[0], p[1] + r * 1.7); c.quadraticCurveTo(p[0] + r * 1.1, p[1] - r * 0.1, p[0], p[1] - r); c.quadraticCurveTo(p[0] - r * 1.1, p[1] - r * 0.1, p[0], p[1] + r * 1.7); c.closePath(); }, { fill: p[2], stroke: INK, lw: 'fine' });
    if (g.px > 20) g.circle(p[0] - r * 0.3, p[1] + r * 0.2, r * 0.25, '#ffffff');
  });
  S.hotspot({ x: -2.1, y: -0.4, title: 'Follow a drop of water', minPx: 6, priority: 3, at: function (t) { var p = tracer(t, tq); return p ? [p[0], p[1] + 0.45] : [-2.1, -0.4]; },
    text: 'This marked drop goes the whole way: up the street tower, along the lead main under the building, into the cold tank, through the tepid tank (amber) and the boiler (red), out of the lion spout into the hot pool, and finally down the drain under the latrine seats to the sewer. From hillside spring to sewer in an afternoon.' });

  S.hotspot({ x: -1.0, y: 2.3, minPx: 18, priority: 4, title: 'A curse on the thief', stats: [['Curse tablets from the spring at Bath', 'about 130'], ['Material', 'lead sheet']],
    text: 'Press "Stop, thief!" twice: the second time the thief gets away and the owner buys a scrap of lead and scratches a curse on it, to be folded and nailed up at a shrine. About 130 such tablets came out of the sacred spring at Bath in Britain, many cursing whoever stole a bather\'s cloak or tunic; the habit is best documented there, not in Italy.' });
  /* ---------------- thief marker: a red chevron over Furax while the chase runs ---------------- */
  var thieves = S.people.filter(function (p) { return p.name === 'Furax'; });
  S.mid({ z: 73, name: 'thief marker', bbox: [-18, -1, 70, 4], minPx: 5 }, function (g, t) {
    if (!S.actionRunning('thief')) return; for (var i = 0; i < thieves.length; i++) { var p = thieves[i]; if (p.st.hidden || p._fv === 0) continue;
      var s = Math.max(0.12, 5 / g.px), x = p.st.x, y = p.st.y + (p.st.pose === 'sleep' || p.st.pose === 'fall' ? 0.7 : 2.0) + 0.08 * Math.sin(t * 8);
      g.poly([x - s, y + s * 1.2, x + s, y + s * 1.2, x, y], { fill: C.red, stroke: INK, lw: 'fine' }); }
  });

  /* ---------------- A6 rain: downpipes, splashes, puddles ---------------- */
  var PIPES = [[-0.55, 6.85, 0], [-8.45, 6.1, 0], [144.98, 3.9, 0], [110.75, 5.55, 3.4], [115.25, 5.55, 3.4]];
  S.back({ z: -4, name: 'downpipes', bbox: [-9, -0.1, 146, 7.1] }, function (g) {
    PIPES.forEach(function (p) { K.pipe(g, [[p[0] + 0.25, p[1]], [p[0], p[1] - 0.3], [p[0], p[2] + 0.15]], 0.11, { color: C.lead, every: 1.2, flanges: true });
      g.rect(p[0] - 0.2, p[1] - 0.05, 0.5, 0.12, { fill: C.lead, stroke: INK, lw: 'fine' });                                           /* the hopper head */
      if (g.px > 18) g.poly([p[0] - 0.08, p[2] + 0.15, p[0] + 0.22, p[2] + 0.04, p[0] + 0.22, p[2] + 0.12, p[0] + 0.08, p[2] + 0.2], { fill: C.lead, stroke: INK, lw: 'hair' }); });  /* the shoe */
  });
  function rainA(S) { return B.seq(S, 'rain'); }
  S.mid({ z: 47, name: 'downpipe flow', bbox: [-9, -0.1, 146, 7.1], minPx: 8 }, function (g) { var a = rainA(S); if (a < 4 || a > 33) return;
    PIPES.forEach(function (p) { if (!g.vis(p[0] - 1, p[2], p[0] + 1, p[1])) return; K.pipeFlow(g, [[p[0], p[1] - 0.3], [p[0], p[2] + 0.15]], { speed: -2.5, color: '#dff1f6', size: 0.04 });
      B.spout(g, p[0] + 0.22, p[2] + 0.1, p[0] + 0.55, p[2] + 0.01, 0.04, '#dff1f6', g.t, p[0]); });
  });
  PIPES.forEach(function (p) { S.emitter({ kind: 'spray', x: p[0] + 0.55, y: p[2] + 0.02, rate: 14, life: 0.4, vel: [0.3, 1.2], spread: 1.0, size: 0.03, minPx: 12, on: function (t, S) { var a = rainA(S); return a > 5 && a < 32; }, bbox: [p[0], p[2], p[0] + 1.2, p[2] + 0.8] }); });
  var PUD = [[-0.1, 0, 0.7], [-7.9, 0, 0.6], [-4.6, 0, 0.5], [22.6, 0, 0.8], [29.3, 0, 0.6], [33.8, 0, 0.7], [145.9, 0, 0.6], [149.6, 0, 0.8], [111.2, 3.4, 0.5]];
  S.mid({ z: 8, name: 'puddles', bbox: [-9, -0.1, 151, 3.6], minPx: 6 }, function (g, t) { var a = rainA(S); if (a < 6) return; var k = seq(a, [[6, 0], [24, 1], [36, 1], [40, 0.6]]), i;
    for (i = 0; i < PUD.length; i++) { var p = PUD[i]; if (p[0] < g.view.x0 - 1 || p[0] > g.view.x1 + 1) continue; var w = p[2] * k;
      g.ellipse(p[0], p[1] + 0.012, w, 0.025, { fill: '#9fb9c4', alpha: 0.8 }); g.ellipse(p[0] - w * 0.3, p[1] + 0.02, w * 0.35, 0.008, { fill: '#e8f3f6', alpha: 0.7 });
      if (g.px > 20 && S.state.rain > 0.5) for (var q = 0; q < 2; q++) { var f = (t * 1.6 + q * 0.5 + i * 0.37) % 1; g.ellipse(p[0] + (XS.hash(i, Math.floor(t * 1.6 + q * 0.5)) - 0.5) * w, p[1] + 0.015, 0.03 + 0.15 * f, 0.006 + 0.012 * f, { stroke: '#f4fbfc', lw: 'hair', alpha: 1 - f }); } }
  });

  /* ---------------- roof antefixes ---------------- */
  function antefix(g, x, y, s) {
    g.path(function (c) { c.moveTo(x - 0.1 * s, y); c.lineTo(x - 0.12 * s, y + 0.12 * s); c.quadraticCurveTo(x - 0.11 * s, y + 0.26 * s, x, y + 0.3 * s); c.quadraticCurveTo(x + 0.11 * s, y + 0.26 * s, x + 0.12 * s, y + 0.12 * s); c.lineTo(x + 0.1 * s, y); c.closePath(); }, { fill: C.terra, stroke: INK, lw: 'hair' });
    if (g.px * s > 40) { var c = g.ctx; c.beginPath(); for (var k = -2; k <= 2; k++) { c.moveTo(x, y + 0.04 * s); c.lineTo(x + k * 0.045 * s, y + 0.24 * s); } g.paint({ stroke: C.terraSh, lw: 'hair' }); g.circle(x, y + 0.06 * s, 0.03 * s, { fill: C.terraSh }); }
  }
  var EAVES = [[-16.4, 6.2], [-8.6, 6.15], [-0.4, 6.9], [9.9, 6.9], [14.9, 3.66], [19.2, 3.95], [50.8, 3.95], [110.6, 5.6], [115.4, 5.6], [145.2, 3.95]];
  S.front({ z: 8, name: 'antefixes at the cut eaves', bbox: [-17, 3.5, 146, 7.5], minPx: 7 }, function (g) { EAVES.forEach(function (e) { antefix(g, e[0], e[1] + 0.14, 1); }); });
  S.back({ z: -5, name: 'antefixes along the palaestra eave', bbox: [19, 3.3, 51, 3.8], minPx: 12 }, function (g) { for (var x = 19.6; x < 50.6; x += 0.45) antefix(g, x, 3.33, 0.75); });
});
