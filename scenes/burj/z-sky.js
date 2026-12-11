/* BURJ part — the upper tower: sky lobbies L43 / L76 / L123 (pools, lounges), corporate suites L112–154,
   At.mosphere L122 with its spiral stair, At the Top L124–125 + terrace, At the Top SKY L148 (and W2's terrace beyond),
   The Lounge L152–154, broadcast floors L156–159 (steel above ~600 m), upper plant L160–163; their people. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, F = G.F, CO = G.CO, C = XS.costume, hash = XS.hash, sin = Math.sin;
  function st(fill, lw) { return { fill: fill, stroke: INK, lw: lw || 'fine' }; }
  var hair = { stroke: INK, lw: 'hair' };
  function fy(n) { return Y[n] + 0.09; }
  function P_(o) { if (o.minPx === undefined) o.minPx = 3.5; return S.person(o); }
  var suitC = function (s) { return C.mix(['office', 'office', 'gulfMan', 'gulfWoman', 'office', 'commuter'], s); };

  /* ======================= OFFICES (corporate suites) ======================= */
  /* kinds: width, draw(g,x,y,w,n), who(x,w,n) → [[x, pose, note, facing]] */
  var OK = {
    open: { w: 2.6, draw: function (g, x, y, w, n) { F.desk(g, x + 0.35, y, 1.6, 1); K.chair(g, x + 0.15, y, { type: 'office', facing: 1, color: '#3d424c' }); if (g.px > 14 && hash(n, x) > 0.6) g.rect(x + 1.55, y + 0.76, 0.12, 0.14, st('#f4f1e8', 'hair')); },
      who: function (x, w, n) { var r = hash(n * 3, x); return r < 0.62 ? [[x + 0.15, r < 0.08 ? 'sit+sleep' : r < 0.2 ? 'sit+phone' : 'sit+type', r < 0.08 ? 'Asleep at the desk: the Tokyo call was at four this morning.' : r < 0.2 ? 'On a headset, half in Arabic, half in English.' : 'Dual monitors, a spreadsheet and a view of the Gulf.', 1]] : []; } },
    board: { w: 6.0, draw: function (g, x, y, w, n) { K.table(g, x + 0.9, y, 3.6, { h: 0.74, color: '#3b2a22', items: 'papers' }); K.chair(g, x + 0.6, y, { type: 'office', facing: 1, color: '#22252c' }); K.chair(g, x + 4.8, y, { type: 'office', facing: -1, color: '#22252c' }); K.screen(g, x + 5.0, y + 1.2, 0.95, 0.65, { kind: 'graph', seed: n }); },
      who: function (x, w, n) { return [[x + 5.3, 'point', 'Presenting the quarter: the line on the screen goes up, mostly.', -1], [x + 0.6, 'sit+write', 'Taking notes in a boardroom 420 m up.', 1], [x + 2.1, 'sit+listen', 'Listening to the presentation.', 1], [x + 3.4, 'sit+drink', 'Coffee, and a question saved for the end.', -1]]; } },
    recep: { w: 3.8, draw: function (g, x, y, w, n) { g.rect(x + 0.4, y, 2.2, 1.05, st('#e7dfcf')); g.rect(x + 0.4, y + 1.0, 2.2, 0.06, '#d6a94a'); g.rect(x + 0.3, y + 1.4, 2.4, 1.1, st('#f6f7f7', 'hair')); if (g.px > 8) { g.circle(x + 1.2, y + 1.95, 0.32, ['#2f6fb2', '#c8372d', '#3f8f5a', '#d6a94a'][n % 4]); g.poly([x + 1.7, y + 1.6, x + 2.3, y + 1.6, x + 2.0, y + 2.3], ['#1b2238', '#59616d', '#7a5c3a'][n % 3]); } F.plant(g, x + 3.3, y, 1.3); },
      who: function (x, w, n) { return [[x + 1.4, 'talk', 'Reception: "Your meeting is on the left, past the putting green."', 1], [x + 3.0, hash(n, 4) > 0.5 ? 'wait' : 'stand', 'A visitor, early, admiring the view.', -1]]; } },
    pantry: { w: 3.2, draw: function (g, x, y, w, n) { F.kitchen(g, x + 0.2, y, 1.8, '#d9dfe2'); K.table(g, x + 2.2, y, 0.8, { h: 1.0, color: '#c9cfd3' }); if (g.px > 12) { g.rect(x + 0.4, y + 0.93, 0.25, 0.35, st('#22252c', 'hair')); g.rect(x + 1.6, y + 0.93, 0.12, 0.16, '#f4f1e8'); } },
      who: function (x, w, n) { return [[x + 2.6, 'drink', 'Karak tea in the pantry: the real fuel of the office.', -1]]; } },
    green: { w: 4.0, draw: function (g, x, y, w, n) { g.rect(x + 0.2, y + 0.02, 3.6, 0.1, st('#4f9a4a', 'hair')); g.circle(x + 3.3, y + 0.12, 0.05, '#22252c'); g.line(x + 3.3, y + 0.12, x + 3.3, y + 0.9, hair); g.poly([x + 3.3, y + 0.9, x + 3.62, y + 0.82, x + 3.3, y + 0.74], '#c8372d'); },
      who: function (x, w, n) { return [[x + 0.8, 'lean', 'Lining up a putt on the miniature green. Twelve feet, slight break to the left.', 1]]; } },
    family: { w: 6.0, draw: function (g, x, y, w, n) { F.rug(g, x + 0.2, y, 5.5, '#8c2f2a'); if (g.px > 10) for (var i = 0; i < 11; i++) g.rect(x + 0.3 + i * 0.5, y + 0.09, 0.25, 0.04, '#d6a94a'); F.sofa(g, x + 0.4, y, 2.4, '#7a5c3a', 1); K.table(g, x + 3.4, y, 1.8, { h: 0.74, color: '#3b2a22', items: 'papers' }); K.chair(g, x + 5.4, y, { type: 'arm', facing: -1, color: '#5a4638' }); F.art(g, x + 1.0, y + 1.6, 1.6, 1.0, 77); },
      who: function (x, w, n) { return [[x + 5.4, 'sit+read', 'A family office: three generations of decisions, made on Persian rugs.', -1], [x + 1.4, 'sit+drink', 'Arabic coffee, poured from a dallah.', 1]]; } },
    design: { w: 6.0, draw: function (g, x, y, w, n) { K.table(g, x + 0.3, y, 3.0, { h: 0.9, color: '#eef1f2' }); var i; for (i = 0; i < 6; i++) g.rect(x + 0.6 + i * 0.45, y + 0.9, 0.2, 0.2 + hash(i, 3) * 0.7, st(['#f4f1e8', '#c9cfd3', '#d6a94a'][i % 3], 'hair')); g.poly([x + 4.0, y + 0.9, x + 5.6, y + 1.5, x + 5.6, y + 1.6, x + 4.0, y + 1.0], st('#f4f1e8', 'hair')); g.line(x + 4.8, y, x + 4.8, y + 1.2, { stroke: '#59616d', lw: 'obj' }); },
      who: function (x, w, n) { return [[x + 1.4, 'inspect', 'A design studio: card models of towers that may never be built.', 1], [x + 4.4, 'write', 'Drawing by hand, still the fastest way to think.', 1]]; } },
    fitout: { w: 7.6, draw: function (g, x, y, w, n) { var i; for (i = 0; i < 6; i++) g.rect(x + 0.3, y + i * 0.03, 2.4, 0.03, i % 2 ? '#e9e6dc' : '#d9d4c4'); g.rect(x + 3.2, y, 0.06, G.top(n) - y - 0.1, '#b9c0c4'); g.rect(x + 3.9, y, 0.06, G.top(n) - y - 0.1, '#b9c0c4'); g.rect(x + 3.95, y, 1.3, G.top(n) - y - 0.1, { fill: '#e9e6dc', stroke: INK, lw: 'hair' }); K.ladder(g, x + 5.9, y, y + 2.2, { color: '#8d969c' }); g.rect(x + 6.6, y, 0.2, 1.1, '#3d424c'); g.line(x + 6.7, y + 1.15, x + 0.2, y + 1.15, { stroke: '#c8372d', lw: 'hair', alpha: 0.7 }); g.circle(x + 6.7, y + 1.15, 0.06, '#c8372d'); },
      who: function (x, w, n) { return [[x + 2.4, 'carryStand', 'Fit-out: plasterboard comes up in the service lift, eight sheets at a time.', 1], [x + 5.9, 'reach', 'Fixing a ceiling track along the red line of a laser level.', 1], [x + 4.6, 'hammer', 'Screwing board to the studs.', -1]]; } },
    studio: { w: 4.0, draw: function (g, x, y, w, n) { g.rect(x + 0.2, y, 1.4, 0.75, st('#22252c')); g.rect(x + 2.6, y, 0.12, 1.4, st('#59616d', 'hair')); g.rect(x + 2.4, y + 1.35, 0.55, 0.35, st('#22252c', 'hair')); g.line(x + 3.5, y, x + 3.5, y + 2.2, hair); g.rect(x + 3.3, y + 2.2, 0.4, 0.25, st('#f4f1e8', 'hair')); },
      who: function (x, w, n) { return [[x + 0.9, 'talk', 'A news presenter, with 540 m of skyline behind her instead of a green screen.', 1], [x + 3.0, 'photo', 'Camera operator: "Thirty seconds."', -1]]; } }
  };
  /* round 3: more office life — meeting rooms with whiteboards, the printer corner, the lunchtime microwave queue */
  OK.meet = { w: 4.4, draw: function (g, x, y, w, n) { F.roundTable(g, x + 2.0, y, 1.3, '#eef1f2'); K.chair(g, x + 1.0, y, { type: 'office', facing: 1, color: '#3d5a80' }); K.chair(g, x + 3.0, y, { type: 'office', facing: -1, color: '#3d5a80' });
      g.rect(x + 0.4, y + 1.1, 1.9, 1.0, st('#fbfcfc', 'hair')); if (g.px > 10) { var r = XS.rand(n * 5 + 1), c = g.ctx, i; c.beginPath(); for (i = 0; i < 4; i++) { var yy = y + 1.9 - i * 0.2; c.moveTo(x + 0.55, yy); c.lineTo(x + 0.6 + r() * 1.2, yy); } g.paint({ stroke: r() > 0.5 ? '#2f6fb2' : '#c8372d', lw: 'hair' }); g.rect(x + 1.6, y + 1.25, 0.5, 0.35, { stroke: '#3f8f5a', lw: 'hair' }); }
      g.rect(x + 3.9, y, 0.05, G.top(n) - y - 0.2, { fill: '#cfe3ea', stroke: '#8fa9b5', lw: 'hair' }); },
    who: function (x, w, n) { return [[x + 1.0, 'sit+write', 'Stand-up meeting, sitting down.', 1], [x + 3.0, 'sit+drink', 'Waiting to say "let\'s take this offline".', -1], [x + 1.6, 'point', 'At the whiteboard: boxes, arrows and a word underlined three times.', -1]]; } };
  OK.print = { w: 2.8, draw: function (g, x, y, w, n) { g.rect(x + 0.3, y, 1.1, 1.0, st('#d9dfe2')); g.rect(x + 0.35, y + 1.0, 1.0, 0.12, st('#c9cfd3', 'hair')); g.rect(x + 0.45, y + 0.55, 0.8, 0.06, '#22252c'); if (g.px > 10) { g.rect(x + 1.0, y + 0.85, 0.2, 0.06, '#5fd08a'); g.rect(x + 0.5, y + 0.62, 0.55, 0.05, '#f4f1e8'); } g.rect(x + 1.7, y, 0.8, 0.75, st('#b9c0c4', 'hair')); for (var i = 0; i < 3; i++) g.rect(x + 1.75, y + 0.75 + i * 0.06, 0.7, 0.05, '#f4f1e8'); },
    who: function (x, w, n) { return [[x + 1.6, 'inspect', 'Paper jam in tray 2. There is always a paper jam in tray 2.', -1]]; } };
  OK.micro = { w: 3.6, draw: function (g, x, y, w, n) { F.kitchen(g, x + 0.2, y, 1.6, '#d9dfe2'); g.rect(x + 0.4, y + 0.93, 0.55, 0.35, st('#22252c', 'hair')); if (g.px > 10) { g.rect(x + 0.46, y + 0.98, 0.32, 0.25, '#ffe6a0'); g.text('0:47', x + 0.88, y + 1.2, { size: 0.08, fill: '#5fd08a', font: 'mono' }); } g.rect(x + 1.25, y + 0.93, 0.35, 0.5, st('#c9cfd3', 'hair')); },
    who: function (x, w, n) { return [[x + 0.7, 'reach', 'Lunch: forty-seven seconds on full power.', 1], [x + 2.0, 'phone', 'Next in the microwave queue.', -1], [x + 2.7, 'talk', 'Third in the queue, with biryani.', -1], [x + 3.3, 'listen', 'Fourth, and getting hungry.', -1]]; } };
  var OPLAN = {};
  function officePlan(n) {
    if (OPLAN[n]) return OPLAN[n];
    var bays = G.bays(n), out = [], r = XS.rand(n * 17 + 5), i;
    if (bays.length === 1) { out.push({ k: n === 144 ? 'studio' : r() > 0.5 ? 'recep' : 'open', x: 11.9, w: 3.8 }); return (OPLAN[n] = out); }
    for (i = 1; i < bays.length; i++) {
      var a = bays[i][0] + 0.2, b = bays[i][1] - 0.6, x = a, seq;
      if (n === 130) seq = ['fitout']; else if (n === 128) seq = ['family', 'open']; else if (n === 133) seq = ['design', 'pantry']; else if (n === 117) seq = ['green', 'open', 'open'];
      else if (b - a < 5) seq = r.pick([['open'], ['pantry'], ['print'], ['micro'], ['open'], ['recep']]);
      else seq = r.pick([['recep', 'open', 'print'], ['open', 'open', 'pantry'], ['board', 'open'], ['open', 'board'], ['meet', 'open'], ['open', 'meet', 'print'], ['micro', 'open'], ['open', 'print', 'open'], ['meet', 'micro']]);
      for (var j = 0; j < seq.length; j++) { var k = seq[j], w = OK[k].w; if (x + w > b + 0.3) { if (k !== 'open' && x + OK.open.w <= b + 0.3) { k = 'open'; w = OK.open.w; } else continue; } out.push({ k: k, x: x, w: w }); x += w; if (j === seq.length - 1 && x + OK.open.w <= b) seq.push('open'); }
    }
    return (OPLAN[n] = out);
  }
  var OFFICES = []; for (var n = 112; n < 155; n++) if (G.type(n) === 'office') OFFICES.push(n);
  OFFICES.forEach(function (n) {
    var y = fy(n), pl = officePlan(n), tip = G.tip(n), top = G.top(n);
    S.back({ z: -30, name: 'office' + n, bbox: [11.5, Y[n], tip, Y[n + 1]], minPx: 3.5 }, function (g) {
      var px = g.px;
      g.rect(11.6, y - 0.02, tip - 11.9, 0.05, '#9aa3ad');                                                              // carpet tile
      if (G.bays(n).length > 1) { var lv = n % 4;                                     // lift lobby: four seeded layouts
        if (lv === 0) { F.plant(g, 13.0, y, 1.0); if (px > 7) { K.bench(g, 13.8, y, 1.2, { color: '#c9cfd3' }); g.rect(15.2, y + 1.2, 0.3, 0.45, st('#c9cfd3', 'hair')); } }
        else if (lv === 1) { g.rect(12.4, y, 0.35, 1.1, st('#e9eef0', 'hair')); g.rect(12.45, y + 1.1, 0.25, 0.35, st('#8fd0e8', 'hair')); g.rect(13.4, y + 1.1, 1.6, 1.0, st('#b08d60', 'hair')); if (px > 9) for (var q = 0; q < 5; q++) g.rect(13.5 + (q % 3) * 0.5, y + 1.2 + Math.floor(q / 3) * 0.45, 0.35, 0.35, ['#f4f1e8', '#e3c62f', '#8fd0e8', '#f4b8c0', '#f4f1e8'][q]); F.plant(g, 15.4, y, 0.8); }
        else if (lv === 2) { F.sofa(g, 12.3, y, 2.0, ['#3d5a80', '#59616d', '#8c2f2a'][n % 3], 1); F.art(g, 12.6, y + 1.5, 1.4, 0.8, n); }
        else { g.rect(12.5, y, 1.5, 0.9, st('#d9dfe2', 'hair')); g.rect(12.5, y + 0.9, 1.5, 0.05, '#59616d'); if (px > 9) { g.rect(12.7, y + 0.95, 0.3, 0.4, st('#22252c', 'hair')); g.rect(13.3, y + 0.95, 0.12, 0.16, '#f4f1e8'); } F.plant(g, 15.2, y, 1.2); } if (px > 5) { g.rect(16.2, y, 0.05, top - y - 0.2, { fill: '#cfe3ea', stroke: '#8fa9b5', lw: 'hair' }); } }
      pl.forEach(function (m) { OK[m.k].draw(g, m.x, y, m.w, n); });
      if (px > 12) for (var x = 17; x < tip - 1; x += 3) g.rect(x, top - 0.08, 1.2, 0.06, '#fff8e0');                        // ceiling light lines
    });
    pl.forEach(function (m, i) {
      OK[m.k].who(m.x, m.w, n).forEach(function (w, j) {
        var seed = n * 71 + i * 7 + j, pose = w[1];
        P_({ role: m.k === 'fitout' ? 'Fit-out carpenter' : m.k === 'studio' && j === 0 ? 'News presenter' : m.k === 'studio' ? 'Camera operator' : m.k === 'recep' && j === 0 ? 'Receptionist' : 'Office worker, level ' + n, note: w[2],
          costume: m.k === 'fitout' ? C.construction(seed) : m.k === 'recep' && j === 0 ? CO.hstaff(seed) : suitC(seed), at: [w[0], y], facing: w[3], pose: pose === 'sit+sleep' ? 'sit+read' : pose === 'sit+phone' ? 'sit+drink' : pose === 'sit+listen' ? 'sit' : pose === 'wait' ? 'stand' : pose,
          prop: pose === 'sit+phone' ? 'phone' : m.k === 'design' && j === 1 ? 'clipboard' : undefined });
      });
    });
  });
  /* night cleaners: they only appear when the lights are on after dark */
  [116, 127, 141, 150].forEach(function (n, i) { if (G.type(n) !== 'office') return; var y = fy(n), tip = G.tip(n);
    S.walker({ role: 'Night cleaner', note: 'Empty bins, vacuum, wipe the glass: one floor an hour, after everyone has gone.', costume: C.cleaner ? C.cleaner(960 + i) : 'cleaner', route: [[17, y], [tip - 1.5, y]], mode: 'pingpong', speed: 0.5, gait: 'push', stops: [{ i: 1, dur: 20, pose: 'mop' }], hidden: function (t, S) { return S.state.night < 0.7; } }); });
  /* the office floors' moving people: a tea boy, a cleaner, an IT technician, two handshakes */
  S.floor('off117', 16.5, 24.2, fy(117), { label: 'level 117' }); S.floor('off114', 16.5, 24.2, fy(114), { label: 'level 114' });
  S.walker({ name: 'Rajesh', role: 'Tea boy', note: 'Twenty-two cups of karak, no sugar in three of them; he knows which.', costume: C.waiter(830), route: [[16.6, fy(119)], [24.1, fy(119)]], mode: 'pingpong', speed: 0.8, carry: 'tray', stops: [{ i: 1, dur: 4, pose: 'carryStand' }] });
  P_({ role: 'IT technician', note: 'Under a desk, untangling twelve cables to find one.', costume: C.technician(831), at: [19.5, fy(115)], facing: -1, pose: 'crawl' });
  P_({ role: 'Cleaner', note: 'Vacuuming carpet at 470 m.', costume: CO.keeper(832), at: function (t) { return [17 + 2.6 * XS.pingpong(t, 18), fy(127)]; }, facing: function (t) { return (t % 18) < 9 ? 1 : -1; }, pose: 'sweep' });
  P_({ role: 'Executive', note: 'Shaking hands on the deal; the countdown clock on the wall has just reached zero.', costume: C.gulfMan(833), at: [21.8, fy(120)], facing: 1, pose: 'talk' });
  P_({ role: 'Executive', note: 'Shaking hands on the deal.', costume: C.office(834), at: [22.5, fy(120)], facing: -1, pose: 'talk' });
  S.back({ z: -29, name: 'deal clock', bbox: [22, fy(120) + 1.6, 23.2, fy(120) + 2.2], minPx: 12 }, function (g) { var y = fy(120); g.rect(22.1, y + 1.7, 1.0, 0.4, st('#11141c', 'hair')); g.text('00:00:00', 22.6, y + 1.9, { size: 0.16, fill: '#ff5a6a', font: 'mono' }); });

  /* sunk pool basin (back: tiled interior + flush coping; front: the concrete tank cut by the section) */
  /* round 4: the pool hall's back wall is a glazed screen (to the changing rooms and the far wing's view), with a
     towel rack, a clock and hanging plants above the water, instead of a blank 5 m wall */
  G.poolWall = function (g, x0, x1, y, top, k) {
    var px = g.px, a = x0 + 0.4, b = x1 - 0.4, y0 = y + 0.9, y1 = top - 0.35, x;
    g.rect(a, y0, b - a, y1 - y0, st('#cfe4ea', 'hair')); if (px > 4) { g.ctx.beginPath(); for (x = a + 1.5; x < b; x += 1.5) { g.ctx.moveTo(x, y0); g.ctx.lineTo(x, y1); } g.paint({ stroke: '#8d969c', lw: 'hair' }); g.line(a, y0 + 1.1, b, y0 + 1.1, { stroke: '#8d969c', lw: 'hair' }); }
    if (px > 6) { for (x = a + 0.75; x < b - 0.5; x += 3.0) g.poly([x - 0.4, y1 + 0.01, x + 0.4, y1 + 0.01, x + 0.25, y1 - 0.35, x - 0.25, y1 - 0.35], { fill: '#e0f0f3', alpha: 0.6 });   // sky reflections in the panes
      g.circle((a + b) / 2, y1 - 0.45, 0.22, st('#f4f1e8', 'hair')); g.line((a + b) / 2, y1 - 0.45, (a + b) / 2, y1 - 0.3, { stroke: INK, lw: 'hair' });
      for (x = a + 2.2; x < b; x += 4.6) { g.line(x, top - 0.02, x, top - 0.45, { stroke: '#59616d', lw: 'hair' }); F.plant(g, x, top - 0.85, 0.5); } }
    if (px > 9) { g.rect(a + 0.2, y0 - 0.02, 1.6, 0.06, '#59616d'); for (x = 0; x < 4; x++) g.rect(a + 0.3 + x * 0.38, y0 - 0.5 + 0.04, 0.3, 0.5, ['#f4f1e8', '#39c0c8', '#f4f1e8', '#e3c62f'][(x + k) % 4]); }
  };
  G.poolBasin = function (g, x0, x1, y) {
    var px = g.px; g.rect(x0, y - 1.3, x1 - x0, 1.3, '#1f6f78'); g.rect(x0, y - 1.3, x1 - x0, 0.25, '#195c64');
    if (px > 8) { var c = g.ctx, xx; c.beginPath(); for (xx = x0 + 0.5; xx < x1; xx += 0.5) { c.moveTo(xx, y - 1.3); c.lineTo(xx, y); } g.paint({ stroke: '#2b8792', lw: 'hair' }); g.line(x0 + 0.6, y - 1.18, x1 - 0.6, y - 1.18, { stroke: '#0f3f46', lwWorld: 0.12, minLw: 0.6 }); K.ladder(g, x1 - 0.35, y - 1.25, y + 0.9, { color: '#c9cfd3', w: 0.3 }); }
    g.rect(x0 - 0.4, y - 0.02, 0.45, 0.08, st('#e8dfcf', 'hair')); g.rect(x1 - 0.05, y - 0.02, 0.45, 0.08, st('#e8dfcf', 'hair'));
  };
  [[43, 25.6, 40.6], [76, 20.6, 32.6]].forEach(function (pl) {
    var y = Y[pl[0]];
    S.front({ z: 1, name: 'pool basin ' + pl[0], bbox: [pl[1] - 0.6, y - 1.8, pl[2] + 0.6, y + 0.2] }, function (g) {
      g.rect(pl[1] - 0.3, y - 1.75, pl[2] - pl[1] + 0.6, 0.35, { cut: 'concrete', lw: 'obj' });
      g.rect(pl[1] - 0.3, y - 1.4, 0.3, 1.4, { cut: 'concrete', lw: 'obj' }); g.rect(pl[2], y - 1.4, 0.3, 1.4, { cut: 'concrete', lw: 'obj' });
      if (g.px > 10) g.line(pl[1] - 0.3, y - 1.77, pl[2] + 0.3, y - 1.77, { stroke: '#2b3a67', lw: 'fine', dash: [3, 2] });     // waterproofing membrane
    });
  });
  /* ======================= SKY LOBBY 43: lounge, coffee bar, raised pool, jacuzzi ======================= */
  (function () {
    var n = 43, y = fy(n), top = G.top(n), x0 = 25.6, x1 = 40.6, wl = y - 0.12;
    S.back({ z: -30, name: 'sky43', bbox: [11.5, Y[n], 43, Y[n + 1]], minPx: 3 }, function (g) {
      var px = g.px;
      g.rect(12, y, 3.5, 1.05, st('#e7dfcf')); F.plant(g, 15.2, y, 1.4);                                                    // lift-lobby reception
      g.rect(16.6, y, 2.6, 1.0, st('#5a4638')); g.rect(16.6, y + 1.0, 2.6, 0.07, '#d6a94a'); if (px > 9) { g.rect(17.0, y + 1.07, 0.5, 0.45, st('#59616d', 'hair')); g.rect(18.3, y + 1.07, 0.2, 0.25, st('#f4f1e8', 'hair')); }  // coffee bar + machine
      F.sofa(g, 20.0, y, 2.2, '#b08d60', 1); K.table(g, 22.4, y, 0.7, { h: 0.45, color: '#3b2a22' }); F.sofa(g, 23.0, y, 1.6, '#b08d60', -1);
      /* sunk pool: the basin drops 1.35 m through the slab into the ceiling void of the refuge floor below; water dynamic */
      G.poolWall(g, x0, x1, y, top, 1); G.poolBasin(g, x0, x1, y);
      g.rect(41.0, y, 1.6, 0.95, st('#d8cfc0')); g.rect(41.15, y + 0.15, 1.3, 0.8, '#39c0c8');                                            // jacuzzi at the nose
      K.chair(g, 24.4, y, { type: 'stool', color: '#f4f1e8' }); g.rect(24.1, y + 0.46, 0.08, 1.4, '#f4f1e8'); g.rect(23.9, y + 1.85, 0.75, 0.08, st('#f4f1e8', 'hair'));   // lifeguard's high chair
      if (px > 11) { g.rect(26.0, y + 2.2, 1.3, 0.35, st('#c8372d', 'hair')); g.text('NO DIVING', 26.65, y + 2.37, { size: 0.15, fill: '#ffffff' }); for (var i = 0; i < 3; i++) g.rect(19.5 + i * 0.25, y + 0.55, 0.2, 0.12 - i * 0.03, ['#f4f1e8', '#39c0c8', '#f4f1e8'][i]); }
    });
    S.mid({ z: 30, name: 'pool43 water', bbox: [x0, y, x1 + 2, top], minPx: 4 }, function (g, t) {
      K.water(g, x0, x1, wl, { bottom: y - 1.3, amp: 0.03, len: 1.2, speed: 0.5, color: '#2a97a3', alpha: 0.6, bands: 1 });
      if (g.px > 8) { var c = g.ctx, i; c.beginPath(); for (i = 0; i < 14; i++) { var cx = x0 + ((i * 1.13 + t * 0.15 * (i % 3 + 1)) % (x1 - x0)); c.moveTo(cx, top - 0.05); c.lineTo(cx + 0.5 + 0.2 * sin(t + i), top - 0.08); } g.paint({ stroke: '#bff2f4', lw: 'fine', alpha: 0.6 }); }   // caustics on the ceiling
      if (g.px > 6) g.ellipse(41.8, y + 0.95, 0.5, 0.04, { fill: '#e9fbfc', alpha: 0.4 + 0.3 * sin(t * 6) });
    });
    S.floor('sky43', 12.4, 24.0, y, { label: 'sky lobby 43' });
    S.walker({ name: 'Maryam Al Suwaidi', role: 'Swimmer', note: 'Forty lengths before breakfast, twenty before dinner, 160 m above the ground.', costume: C.tourist(840, { garment: 'none', top: '#1f3a8a', bottom: '#1f3a8a', legs: 'bare', sleeves: 'none', hat: 'cap', hatColor: '#f4f1e8', shoes: 'none' }), route: [[x0 + 1.2, wl - 0.25], [x1 - 1.4, wl - 0.25]], mode: 'pingpong', speed: 0.9, gait: 'swim', z: 29 });
    /* swimmers lie along the surface (swim gait, body horizontal, legs under the water tint); nobody walks the pool floor */
    [[x0 + 2.0, x0 + 7.5, 0.45, 'Slow breaststroke, head up, talking to the swimmer alongside.'], [x0 + 6.0, x1 - 2.5, 0.6, 'Cooling off after work.']].forEach(function (a, i) {
      S.walker({ role: 'Swimmer', note: a[3], costume: C.tourist(842 + i, { garment: 'none', legs: 'bare', sleeves: 'none', hat: i ? 'cap' : 'none', hatColor: '#c8372d', shoes: 'none', pack: '' }), route: [[a[0], wl - 0.25], [a[1], wl - 0.25]], mode: 'pingpong', speed: a[2], gait: 'swim', z: 29 }); });
    P_({ role: 'Swimmer (aged 5)', note: 'Armbands on, toes in the water at the steps; dad is right there.', costume: C.child(841, { garment: 'none', sleeves: 'none', legs: 'bare', shoes: 'none', pack: '' }), at: [x1 - 0.55, y], facing: -1, pose: function (t) { return XS.loop(t, 14) < 0.5 ? 'sitGround' : 'cheer'; }, z: 29 });
    P_({ role: 'Lifeguard', note: 'Watching the lengths. Nobody has ever needed rescuing here; she watches anyway.', costume: C.tourist(845, { top: '#c8372d', bottom: '#22252c', hat: 'cap', hatColor: '#c8372d' }), at: [24.4, y + 1.9], facing: 1, pose: 'sit' });
    P_({ role: 'In the jacuzzi', costume: C.tourist(846, { garment: 'none', sleeves: 'none', hat: 'none' }), at: [41.8, y + 0.2], facing: -1, pose: 'sitGround' });
    P_({ role: 'Barista', note: 'Flat whites for the lift queue.', costume: C.waiter(847), at: [17.9, y], facing: 1, pose: 'stir', z: 20 });
    P_({ role: 'Resident', note: 'Reading the paper on the sofa.', costume: CO.resident(848), at: [20.9, y], facing: 1, pose: 'sit+read' });
    P_({ role: 'Resident', costume: CO.resident(849), at: [23.6, y], facing: -1, pose: 'sit+drink' });
    P_({ role: 'Sky-lobby receptionist', costume: CO.hstaff(850), at: [13.5, y], facing: 1, pose: 'type', z: 20 });
    S.wander({ n: 3, floors: ['sky43'], costume: ['gulfWoman', 'office', 'tourist'], role: 'Resident changing lifts', carry: 'bag', seed: 851, notes: ['Shuttle up from the ground; now waiting for a local lift to level 61.', 'Groceries, changing lifts like changing trains.'] });
  })();

  /* ======================= SKY LOBBY 76: pool to the glass, library corner, play corner ======================= */
  (function () {
    var n = 76, y = fy(n), top = G.top(n), x0 = 20.6, x1 = 32.6, wl = y - 0.12;
    S.back({ z: -30, name: 'sky76', bbox: [11.5, Y[n], 34, Y[n + 1]], minPx: 3 }, function (g) {
      K.shelf(g, 12.2, y, 1.6, 2.2, { goods: 'books', rows: 5 }); K.chair(g, 14.4, y, { type: 'arm', facing: -1, color: '#8c2f2a' });
      g.rect(16.6, y + 0.02, 3.4, 0.06, '#e3c62f'); g.rrect(17.0, y + 0.08, 0.7, 0.45, 0.1, st('#c8372d', 'hair')); g.rrect(18.2, y + 0.08, 0.5, 0.5, 0.25, st('#2f6fb2', 'hair')); g.poly([19.0, y + 0.08, 19.8, y + 0.08, 19.0, y + 0.9], st('#3f8f5a', 'hair'));   // play corner
      G.poolWall(g, x0, x1, y, top, 2); G.poolBasin(g, x0, x1, y);
    });
    S.mid({ z: 30, name: 'pool76 water', bbox: [x0, y, x1, top], minPx: 4 }, function (g, t) { K.water(g, x0, x1, wl, { bottom: y - 1.3, amp: 0.03, len: 1.2, speed: 0.5, color: '#2a97a3', alpha: 0.6, bands: 1 }); });
    S.walker({ role: 'Swimmer', note: 'Lengths towards the glass: it feels like swimming off the edge of the building.', costume: C.tourist(860, { garment: 'none', legs: 'bare', sleeves: 'none', hat: 'cap', hatColor: '#e3c62f', shoes: 'none' }), route: [[x0 + 1.2, wl - 0.25], [x1 - 1.3, wl - 0.25]], mode: 'pingpong', speed: 0.8, gait: 'swim', z: 29 });
    S.walker({ role: 'Swimmer', note: 'Backstroke would be quicker if he stopped looking at the view.', costume: C.tourist(861, { garment: 'none', legs: 'bare', sleeves: 'none', hat: 'none', shoes: 'none', pack: '' }), route: [[x0 + 3.0, wl - 0.25], [x1 - 3.5, wl - 0.25]], mode: 'pingpong', speed: 0.5, gait: 'swim', z: 29 });
    P_({ role: 'Reader', note: 'The library corner: three shelves, one armchair, a long way down.', costume: CO.resident(862), at: [14.4, y], facing: -1, pose: 'sit+read' });
    P_({ role: 'Nanny', note: 'Keeping three children and a shape-sorter in order.', costume: CO.keeper(863), at: [16.9, y], facing: 1, pose: 'kneel' });
    [17.6, 18.5, 19.4].forEach(function (x, i) { P_({ role: 'Child', costume: C.child(864 + i), at: [x, y], facing: i % 2 ? -1 : 1, pose: i === 1 ? 'sitGround' : i ? 'cheer' : 'crouch' }); });
    S.floor('sky76', 12.4, 20.0, y, { label: 'sky lobby 76' });
    S.wander({ n: 2, floors: ['sky76'], costume: ['gulfMan', 'office'], role: 'Resident changing lifts', seed: 868 });
  })();
  /* W2's terrace at L73 (beyond, left): parasols and loungers on the pool deck */
  S.back({ z: -33, name: 'W2 terrace 73', bbox: [-29, Y[73], -25, Y[73] + 3], minPx: 3 }, function (g) { var y = Y[73]; [-27.8, -26.6].forEach(function (x, i) { g.line(x, y, x, y + 2.0, hair); g.poly([x - 0.6, y + 2.0, x + 0.6, y + 2.0, x, y + 2.35], i ? '#f4f1e8' : '#c8372d'); }); });

  /* ======================= L122 At.mosphere: spiral stair, kitchen, grill tables ======================= */
  (function () {
    var n = 122, y = fy(n), top = G.top(n), y3 = fy(123);
    S.back({ z: -30, name: 'atmosphere', bbox: [11.5, Y[n], 25, Y[n + 2]], minPx: 3 }, function (g) {
      var px = g.px, i;
      if (px > 4) G.spiral(g, 13.5, y + 0.09, y3, 1.2, { color: '#8a6a45', column: '#d6a94a', rail: '#d6a94a', turn: 16 });   // cantilevered spiral stair 123 → 122
      g.rect(15.2, y, 3.6, 0.92, st('#c9cfd3')); g.rect(15.2, y + 1.6, 3.6, 0.8, st('#b9c0c4', 'hair')); if (px > 9) { for (i = 0; i < 3; i++) g.rect(15.4 + i * 1.1, y + 0.92, 0.8, 0.04, '#22252c'); g.rect(17.9, y + 1.55, 0.7, 0.04, '#e8742a'); }   // induction line + pass with heat lamp
      g.rect(18.9, y, 0.15, 2.6, st('#4a2f24', 'hair'));
      for (i = 0; i < 2; i++) F.diningSet(g, 20.4 + i * 2.6, y, 0.9);
      if (px > 6) { for (i = 0; i < 4; i++) { var lx = 19.8 + i * 1.4; g.line(lx, top, lx, top - 0.8, hair); g.ellipse(lx, top - 0.9, 0.16, 0.12, st('#e0a445', 'hair')); } }   // amber blown-glass lamps
    });
    var who = [[16.0, 'stir', 'Commis chef chopping shallots, 442 m up.', 1, 'chef'], [17.1, 'inspect', 'Head chef plating with tweezers.', 1, 'chef'], [18.4, 'point', '"Service!"', 1, 'chef'],
      [19.4, 'sit+eat', 'Grill at 442 m.', 1], [21.4, 'sit+drink', 'A birthday: one candle on a very small cake.', -1], [22.0, 'sit+eat', 'Afternoon tea, three tiers.', 1], [24.0, 'kneel', 'He is on one knee. She has not noticed yet: she is looking at the view.', -1]];
    who.forEach(function (w, i) { P_({ role: w[4] ? 'Chef' : i === 6 ? 'Proposing' : 'Diner', note: w[2], costume: w[4] ? C.chef(870 + i) : C.mix(['office', 'gulfWoman', 'tourist', 'gulfMan'], 870 + i), at: [w[0], y], facing: w[3], pose: w[1], prop: i === 6 ? 'cup' : undefined }); });
    S.floor('atmos', 19.2, 24.4, y, { label: 'At.mosphere' });
    S.walker({ role: 'Waiter', note: 'Plates from the pass to the window tables.', costume: C.waiter(878), route: [[19.3, y], [24.3, y]], mode: 'pingpong', speed: 0.9, carry: 'tray', stops: [{ i: 1, dur: 3, pose: 'carryStand' }, { i: 0, dur: 4, pose: 'carryStand' }] });
  })();

  /* ======================= SKY LOBBY 123 (corporate) ======================= */
  (function () {
    var n = 123, y = fy(n);
    S.back({ z: -30, name: 'sky123', bbox: [11.5, Y[n], 25, Y[n + 1]], minPx: 3 }, function (g) {
      g.rect(15.8, y, 2.4, 1.05, st('#e7dfcf')); F.sofa(g, 19.0, y, 2.2, '#59616d', 1); K.table(g, 21.4, y, 0.7, { h: 0.45, color: '#3b2a22' }); K.shelf(g, 22.6, y, 1.6, 2.0, { goods: 'books', rows: 4 }); F.plant(g, 24.5, y, 1.4);
      if (g.px > 8) { g.rect(16.0, y + 1.8, 2.0, 0.6, st('#11141c', 'hair')); g.text('↑ 124–154   ↓ 112–121', 17.0, y + 2.1, { size: 0.16, fill: '#fff3c4', font: 'mono' }); }
    });
    P_({ role: 'Sky-lobby receptionist', costume: CO.hstaff(880), at: [17.2, y], facing: -1, pose: 'type', z: 20 });
    P_({ role: 'Security', costume: CO.sec(881), at: [15.2, y], facing: 1, pose: 'attention', prop: 'radio' });
    P_({ name: 'Khalid', role: 'Courier', note: 'A document tube for level 139, signed for at 447 m.', costume: C.tourist(882, { top: '#3f8f5a', hat: 'cap', hatColor: '#3f8f5a' }), at: [18.6, y], facing: -1, pose: 'write', prop: 'clipboard' });
    P_({ role: 'Office worker', costume: suitC(883), at: [19.8, y], facing: 1, pose: 'sit+phone' === 'x' ? 'sit' : 'sit+read' });
    S.floor('sky123', 12.4, 24.2, y, { label: 'sky lobby 123' });
    S.wander({ n: 4, floors: ['sky123'], costume: ['office', 'office', 'gulfMan', 'gulfWoman'], role: 'Office worker changing lifts', seed: 884, notes: ['Off the express, waiting for a local lift.'] });
  })();

  /* ======================= L124 / L125 At the Top + terrace ======================= */
  (function () {
    var y4 = fy(124), y5 = fy(125), tip = G.tip(124);
    S.back({ z: -30, name: 'at the top', bbox: [11.5, Y[124], 25.2, Y[126]], minPx: 2.5 }, function (g) {
      var px = g.px, i;
      g.rect(11.6, y4 - 0.02, tip - 11.9, 0.05, '#2a2d34'); if (px > 8) for (i = 0; i < 5; i++) { var mx = 15.6 + i * 1.0; g.poly([mx, y4 + 0.04, mx + 0.3, y4 + 0.04, mx + 0.15, y4 + 0.09], '#d6a94a'); }    // inlaid direction markers
      K.stairs(g, 12.2, y4, 15.4, y5, { steps: 18, color: '#59616d', rail: true });                                                   // internal stair to 125
      [16.4, 18.4].forEach(function (x) { F.telescope(g, x, y4); });
      g.rect(19.2, y4, 1.0, 1.0, st('#22252c')); if (px > 7) g.rect(19.3, y4 + 0.1, 0.8, 0.8, '#3f6fa8');                              // "step-on" glass-floor illusion screen
      /* terrace: timber deck, 3 m frameless glass wind screen with slots */
      g.rect(tip, y4 - 0.04, 25 - tip - 0.3, 0.06, '#b08d60'); if (px > 9) for (i = 0; i < 10; i++) g.line(tip + i * 0.45, y4 - 0.04, tip + i * 0.45, y4 + 0.02, hair);
      g.rect(24.45, y4, 0.08, 3.0, { fill: '#cfe3ea', stroke: '#7d9aa9', lw: 'hair', alpha: 0.8 }); if (px > 10) g.rect(24.43, y4 + 1.45, 0.12, 0.25, '#bfd7e3');
      /* L125: exhibition wall, VR station, kiosk, down-lift queue rail */
      F.art(g, 16.0, y5 + 1.0, 1.8, 1.1, 124); F.art(g, 18.2, y5 + 1.0, 1.4, 1.1, 125);
      g.rect(19.6, y5, 0.7, 1.4, st('#d6a94a', 'hair')); K.railing(g, 12.2, y5, 15.2, y5, { h: 0.9, color: '#8d969c', posts: 1.5 });
    });
    S.floor('deck124', 15.6, 20.3, y4, { label: 'the At the Top deck' }); S.floor('terr124', 20.55, 24.2, y4, { label: 'the outdoor terrace' }); S.floor('deck125', 12.3, 20.0, y5, { label: 'the upper gallery' });
    S.link('deck124', 20.3, 'terr124', 20.55, 'door'); S.link('deck124', 15.6, 'deck125', 12.4, 'stairs', { via: [[15.4, y4], [12.2, y5]] });
    S.poi('deck124', 16.4, { pose: 'inspect', dur: [6, 12], facing: 1, note: 'Looking through an electronic telescope: it can show the same view by night.' });
    S.poi('deck124', 18.4, { pose: 'inspect', dur: [6, 12], facing: 1, note: 'On tiptoe at the telescope.' });
    S.poi('terr124', 24.0, { pose: 'photo', dur: [5, 10], facing: 1, note: 'A photo through the slot in the wind screen: 452 m, no reflections.' });
    S.poi('terr124', 23.2, { pose: 'point', dur: [4, 8], facing: 1, note: 'Pointing out the Palm, far off in the haze.' });
    S.poi('deck125', 19.0, { pose: 'reach', dur: [4, 8], facing: 1, note: 'Buying a gold-wrapped souvenir from the kiosk.' });
    S.wander({ n: 12, floors: ['deck124', 'terr124', 'deck125'], costume: ['tourist', 'tourist', 'child', 'gulfWoman', 'tourist', 'gulfMan'], role: 'Visitor at the top', seed: 890, idlePoses: ['photo', 'point', 'stand', 'phone', 'talk', 'pointUp'] });
    P_({ role: 'Guide', note: 'A teal sash and an answer for everything: "Yes, it does sway. No, you cannot feel it."', costume: CO.guide(903), at: [17.5, y4], facing: -1, pose: 'talk' });
    P_({ role: 'Visitor', note: 'Lying on the floor for the perfect upward angle.', costume: C.tourist(904), at: [21.4, y4 + 0.05], facing: -1, pose: 'sleep' });
    P_({ role: 'Visitor', note: 'Will not go near the glass. Has been standing by the stairs for twenty minutes.', costume: C.office(905), at: [15.0, y4], facing: -1, pose: 'lean' });
    P_({ role: 'Cleaner', note: 'Wiping fingerprints off the glass. Forever.', costume: CO.keeper(906), at: [24.1, y4], facing: 1, pose: 'scrub' });
    [16.6, 17.4, 18.2].forEach(function (x, i) { P_({ role: 'VR visitor', note: 'In a headset, "flying" over the desert, arms out.', costume: C.tourist(907 + i, { hat: 'headset' }), at: [x, y5], facing: 1, pose: i === 1 ? 'cheer' : 'reach' }); });
    P_({ role: 'Shop staff', costume: CO.guide(910), at: [20.1, y5], facing: -1, pose: 'talk' });
  })();

  /* ======================= L148 At the Top SKY, and W2's terrace beyond ======================= */
  (function () {
    var n = 148, y = fy(n);
    S.back({ z: -30, name: 'sky deck', bbox: [11.5, Y[n], 16, Y[n + 1]], minPx: 3 }, function (g) { g.rect(11.6, y - 0.02, 4.1, 0.05, '#2a2d34'); F.sofa(g, 12.0, y, 1.8, '#3b3f47', 1); g.rect(14.3, y, 0.8, 0.9, st('#5a4638', 'hair')); if (g.px > 10) { g.rect(14.4, y + 0.9, 0.25, 0.3, st('#d6a94a', 'hair')); g.rect(14.75, y + 0.9, 0.22, 0.08, st('#7a5c3a', 'hair')); } });
    P_({ role: 'Host', note: 'Arabic coffee from a brass dallah, and dates, at 555 m.', costume: CO.guide(911), at: [15.2, y], facing: -1, pose: 'drink', prop: 'cup' });
    P_({ role: 'Guest', costume: C.tourist(912), at: [12.6, y], facing: 1, pose: 'sit+drink' }); P_({ role: 'Guest', costume: C.gulfWoman(913), at: [13.4, y], facing: 1, pose: 'sit' });
    var wy = Y[148] + 0.1, wx0 = G.w2x(Y[147] + 0.1), wx1 = G.w2x(Y[148] + 0.1);
    var NT = Math.max(2, Math.min(4, Math.floor((wx1 - wx0) / 1.2)));      // round 4: spaced ≥ 1.2 m so they no longer merge into one blob
    for (var i = 0; i < NT; i++) P_({ role: 'Visitor on the level-148 terrace', note: 'On the open-air terrace of the far wing, 555 m up.', costume: C.mix(['tourist', 'tourist', 'gulfMan', 'gulfWoman'], 915 + i), at: [wx0 + 0.3 + (wx1 - wx0 - 0.6) * (i + 0.5) / NT, wy], facing: i % 2 ? 1 : -1, pose: ['photo', 'point', 'phone', 'lookout'][i], scale: 0.85, z: 4, minPx: 5 });
  })();

  /* ======================= L149–154: suites, The Lounge (three linked levels) ======================= */
  (function () {
    [152, 153, 154].forEach(function (n) {
      var y = fy(n);
      S.back({ z: -30, name: 'lounge' + n, bbox: [11.5, Y[n], 16, Y[n + 1]], minPx: 3 }, function (g) {
        if (n === 152) { g.rect(12.0, y, 2.2, 1.1, st('#3b2a22')); g.rect(12.0, y + 1.1, 2.2, 0.07, '#d6a94a'); K.shelf(g, 12.0, y + 1.5, 2.2, 1.2, { goods: 'bottles', rows: 3 }); F.roundTable(g, 15.0, y, 0.8); }
        else if (n === 153) { F.sofa(g, 12.0, y, 1.8, '#5d4b55', 1); F.roundTable(g, 14.8, y, 0.8); if (g.px > 9) { g.rect(14.7, y + 0.77, 0.06, 0.5, '#d6a94a'); [0.95, 1.1, 1.25].forEach(function (h) { g.ellipse(14.73, y + h, 0.16, 0.02, st('#f4f1e8', 'hair')); }); } }
        else { K.chair(g, 12.6, y, { type: 'arm', facing: 1, color: '#5d4b55' }); F.roundTable(g, 14.4, y, 0.7); F.plant(g, 15.4, y, 1.0); }
      });
    });
    P_({ role: 'Bartender', note: 'The highest bar in the building, at 575 m.', costume: C.waiter(925), at: [13.1, fy(152)], facing: 1, pose: 'stir', z: 20 });
    P_({ role: 'Guest', costume: C.office(926), at: [14.4, fy(152)], facing: 1, pose: 'sit+drink' });
    P_({ role: 'Guest', note: 'High tea: three tiers, scones, a long way to fall if you drop one.', costume: C.gulfWoman(927), at: [13.0, fy(153)], facing: 1, pose: 'sit+eat' });
    P_({ name: 'Samir', role: 'Oud player', note: 'Tuning up for the evening set on level 154, the highest occupied floor.', costume: C.gulfMan(928), at: [12.6, fy(154)], facing: 1, pose: 'sit+type' });
    P_({ role: 'Guest', costume: C.tourist(929), at: [15.0, fy(154)], facing: -1, pose: 'listen' });
  })();

  /* ======================= L156–159 broadcast floors (steel above ~600 m) ======================= */
  var COMMS = [156, 157, 158, 159];
  COMMS.forEach(function (n) {
    var y = fy(n), hw = G.hw(Y[n] + 0.1), top = Y[n + 1] - 0.35;
    S.back({ z: -29, name: 'comms' + n, bbox: [-hw, Y[n], hw, Y[n + 1]], minPx: 3 }, function (g) {
      var px = g.px, x;
      g.line(-hw + 0.5, top - 0.35, hw - 0.5, top - 0.35, { stroke: '#8d969c', lwWorld: 0.2, minLw: 0.6 });                             // cable ladder
      if (px > 6) { var c = g.ctx; c.beginPath(); for (x = -hw + 1; x < hw - 1; x += 0.4) { c.moveTo(x, top - 0.45); c.lineTo(x, top - 0.25); } g.paint({ stroke: '#59616d', lw: 'hair' }); }
      K.pipe(g, [[-0.6, y + 2.2], [-0.6, top - 0.35]], 0.12, { color: '#3d424c' }); K.pipe(g, [[-0.25, y + 2.2], [-0.25, Y[n + 1]]], 0.1, { color: '#d6a94a' });   // waveguide and coax heading for the spire
      if (n === 156) { for (x = 4.5; x < hw - 1.2; x += 0.9) g.rect(x, y, 0.8, 0.8, st('#2b3140', 'hair')); g.rect(-hw + 0.8, y, 1.8, 2.0, st('#d7dcde')); if (px > 8) g.text('UPS', 6.3, y + 1.1, { size: 0.3, fill: '#d7dcde' }); }   // UPS batteries + CRAC unit
      if (n === 157) { [-1.6, 0.6, 2.8].forEach(function (bx) { K.ibeam(g, bx - 0.5, Y[157] + 0.0, bx + 0.5, Y[157] + 0.0, 0.5, { color: '#7a5c3a' }); }); if (px > 10) { g.rect(-0.9, y + 1.6, 1.2, 0.35, st('#d6a94a', 'hair')); g.text('strand jacks ×3 stood here', -0.3, y + 1.78, { size: 0.09, fill: INK }); } }
    });
    S.mid({ z: 12, name: 'racks' + n, bbox: [-hw, Y[n], hw, Y[n] + 2.3], minPx: 5 }, function (g) {
      var x0 = n === 156 ? -hw + 3.0 : -hw + 0.8, x1 = n === 156 ? 4.2 : hw - 0.8, x;
      for (x = x0; x < x1 - 0.6; x += 0.7) { if (x > -1.0 && x < 0.1) continue; K.rack(g, x, y, 0.6, 2.0, { seed: n * 40 + Math.round(x * 3), rate: 1.5 }); }
    });
  });
  P_({ role: 'Broadcast engineer', note: 'Watching a spectrum analyser: one transmitter has drifted a few kilohertz.', costume: C.technician(930), at: [-6.0, fy(157)], facing: 1, pose: 'inspect', prop: 'tablet', z: 20 });
  P_({ role: 'Broadcast engineer', note: 'Laptop on the floor, configuring a link.', costume: C.technician(931), at: [3.5, fy(158)], facing: -1, pose: 'sitGround', z: 20 });
  P_({ role: 'Broadcast engineer', note: 'Re-terminating a coax cable.', costume: C.technician(932), at: [-3.0, fy(159)], facing: 1, pose: 'crouch+inspect', z: 20 }); P_({ role: 'Broadcast engineer', costume: C.technician(933), at: [-2.0, fy(159)], facing: -1, pose: 'reach', z: 20 });
  S.walker({ role: 'Security guard', note: 'Rounds of the broadcast floors: every door tried, every log signed.', costume: CO.sec(934), route: [[-8.6, fy(156)], [8.6, fy(156)]], mode: 'pingpong', speed: 0.9, z: 20, stops: [{ i: 1, dur: 5, pose: 'inspect' }] });

  /* ======================= L160–163 upper plant: spire fans, light controllers, test link ======================= */
  [160, 161, 162, 163].forEach(function (n) {
    var y = fy(n), hw = G.hw(Y[n] + 0.1);
    S.back({ z: -29, name: 'upmech' + n, bbox: [-hw, Y[n], hw, Y[n + 1]], minPx: 3 }, function (g) {
      var px = g.px;
      if (n === 160) { K.panel(g, -6.6, y, 1.6, 2.0, { color: '#59616d' }); K.panel(g, -4.8, y, 1.2, 2.0, { color: '#3d424c' }); if (px > 10) g.text('OBSTRUCTION LIGHTS', -5.0, y + 2.25, { size: 0.16, fill: '#59616d', font: 'mono' }); }
      if (n === 161) { g.rect(-6.4, y, 0.9, 1.4, st('#b9c0c4', 'hair')); if (px > 9) { g.rect(-6.1, y + 0.7, 0.3, 0.3, '#d6a94a'); g.text('LIGHTNING TEST LINK', -4.4, y + 1.1, { size: 0.15, fill: '#59616d', font: 'mono', align: 'left' }); } }
      if (n === 162) { g.circle(-5.5, y + 1.0, 0.45, st('#22252c')); g.circle(5.5, y + 1.0, 0.45, st('#22252c')); }                     // porthole doors to tiny balconies
      if (n === 163) { g.rect(-1.6, Y[n + 1] - 0.9, 1.0, 0.5, st('#e3c62f', 'hair')); }                                                     // hatch into the spire
    });
    if (n === 161 || n === 163) S.mid({ z: 12, name: 'spire fan' + n, bbox: [-5.5, Y[n], -2.5, Y[n] + 3], minPx: 5 }, function (g, t) { g.rect(-5.3, y, 2.2, 0.15, '#59616d'); K.fan(g, -4.2, y + 1.3, 1.0, t * (n === 161 ? 9 : 7), { blades: 6, guard: true }); });
  });
  P_({ role: 'Rigger', note: 'Checking harness and lanyards before the climb into the spire.', costume: C.construction(940, { top: '#c8372d', hat: 'hardhat', hatColor: '#c8372d', pack: 'pack' }), at: [-1.5, fy(160)], facing: 1, pose: 'strap', z: 20 });
  P_({ role: 'Lighting technician', note: 'Testing the strobe controller: 40 flashes a minute, every light in step.', costume: C.technician(941), at: [-4.2, fy(160)], facing: -1, pose: 'inspect', z: 20 });
  P_({ role: 'Rigger', costume: C.construction(942, { top: '#c8372d', hat: 'hardhat', hatColor: '#c8372d' }), at: [5.6, fy(162)], facing: 1, pose: 'turn', z: 20 });

  /* ======================= zone captions for the upper rooms ======================= */
  var Z = function (x, y, w, title, a, b, col) { S.zone({ x: x, y: y, w: w, title: title, minPx: a, maxPx: b, color: col }); }, LT = '#f1e3c2';   // light ink on dark rooms
  Z(30, 166, 30, 'SKY LOBBY 43 · POOL', 6, 24); Z(24, 281, 22, 'SKY LOBBY 76', 6, 24); Z(20.6, 446, 8.4, 'AT.MOSPHERE · L122', 7, 26, LT); Z(18.2, 451, 3.8, 'SKY LOBBY 123', 7, 26);
  Z(18.2, 455.0, 3.8, 'AT THE TOP', 7, 26, LT); Z(0, 611, 18, 'BROADCAST L156–159', 6, 24);
  /* sky lobbies as junctions (round 3): call panels and route signs on the core wall, people queueing to change lifts */
  [[43, 'LOCAL LIFTS 44–72 ▸', 'SHUTTLE TO G ▸'], [76, 'LOCAL LIFTS 77–108 ▸', 'SHUTTLE TO G ▸']].forEach(function (q) {
    var n = q[0], y = fy(n);
    S.back({ z: -29, name: 'junction signs ' + n, bbox: [11.5, y, 13, y + 2.8], minPx: 7 }, function (g) {
      g.rect(11.6, y + 2.1, 1.3, 0.5, st('#1b2238', 'hair')); g.text(q[1], 12.25, y + 2.45, { size: 0.12, fit: 1.2, fill: '#f4f1e8', font: 'mono', minPx: 4 }); g.text(q[2], 12.25, y + 2.24, { size: 0.1, fit: 1.2, fill: '#e3c62f', font: 'mono', minPx: 4 });
      g.rect(11.65, y + 1.0, 0.2, 0.32, st('#c9cfd3', 'hair')); g.circle(11.75, y + 1.22, 0.04, '#5fd08a'); g.circle(11.75, y + 1.1, 0.04, '#f4f1e8');
    });
  });
  [[43, 12.25, 'Changing from the shuttle to the local for level 61, with the shopping.', 'bag'], [43, 12.85, 'Next in the queue: "Is this the one for 52?"', 'suitcase'], [43, 13.45, 'Back from school, changing lifts like changing trains.', null],
   [76, 12.3, 'Waiting for the local to level 94. The display says 40 seconds.', 'bag'], [76, 12.9, 'Just off the shuttle: second leg of the trip home.', null]].forEach(function (q, i) {
    P_({ role: 'Resident changing lifts', note: q[2], costume: i === 2 ? C.child(890) : CO.resident(885 + i), at: [q[1], fy(q[0])], facing: -1, pose: 'stand', carry: q[3] || undefined, z: 22 });
  });
  /* Easter egg: once every ten minutes a harnessed figure stands on the tip platform for twenty seconds */
  S.person({ role: 'Somebody on the very top', note: 'A harnessed rope-access specialist at 828 m, arms out. People really have stood here, roped on.', costume: C.construction(999, { top: '#e8742a', hat: 'hardhat', hatColor: '#f4f1e8', pack: 'pack' }), at: function (t) { return [G.sway(828, t, S), 828.0]; }, pose: 'cheer', facing: 1, minPx: 2, hidden: function (t) { var u = t % 600; return u < 300 || u > 320; } });
});
