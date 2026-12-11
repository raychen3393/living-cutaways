/* NIMITZ part — ladders + nav graph, wanderers, the looping stories (dossier §5.5: S1 man-up, S3 bread, S4 ordnance lane,
   S7 working party, S9 engineering rover, S10 greenie board, S13 reveille) and the actions "gq" (General Quarters, §6.5)
   and "unrep" (UNREP and VERTREP, §6.4). Ladders are drawn here at 68° (steeper than 56°, so walkers climb them). */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, cl = XS.clamp, sm = XS.smooth;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var FDy = N.FD, GY = N.GAL + 0.07, HY = N.HD + 0.05, Y2 = N.D2 + 0.07, Y3 = N.D3 + 0.07, Y4 = N.D4 + 0.07, G2 = -2.4, RUN = 1 / Math.tan(68 * PI / 180);
  // ladder table: [bottom x, bottom y, top y, dir]; top x = bottom x + dir * run. 'v' = vertical trunk ladder
  var LAD = { d2hF: [65.6, Y2, HY, 1], d2hA: [268.6, Y2, HY, -1], hgF: [124.6, HY, GY, 'v'], hgA: [237.2, HY, GY, 'v'], gfd: [197.6, GY, FDy, 1],
    d3d2F: [59.2, Y3, Y2, 1], d3d2M: [148.4, Y3, Y2, 1], d3d2A: [288.2, Y3, Y2, -1], d3d2B: [233.6, Y3, Y2, 1], d4d3: [174.4, Y4, Y3, 1], mmr: [177.4, G2, Y4, -1], aux: [192.4, G2, Y4, -1],
    d4d3A: [236.8, Y4, Y3, 1], d3d4B: [252.2, Y4, Y3, -1], d3d2C: [239.0, Y3, Y2, 1], d2d3C: [250.2, Y3, Y2, -1], d4d3S: [304.0, Y4, Y3, -1], galA: [287.4, GY, FDy, -1] };
  function top(l) { var h = l[2] - l[1]; return l[3] === 'v' ? l[0] : l[0] + l[3] * h * RUN; }
  N.LAD = LAD; N.ladTop = function (k) { return top(LAD[k]); };
  // route legs: going up = [bottom, top]; going down = [top, bottom]
  function up(k) { var l = LAD[k]; return [[l[0], l[1]], [top(l), l[2]]]; }
  function down(k) { var l = LAD[k]; return [[top(l), l[2]], [l[0], l[1]]]; }
  S.back({ z: -50, name: 'ladders' }, function (g) { Object.keys(LAD).forEach(function (k) { var l = LAD[k]; if (l[3] === 'v') { K.ladder(g, l[0], l[1], l[2], { w: 0.5, color: '#8a9499' }); g.rect(l[0] - 0.45, l[1], 0.9, l[2] - l[1], { fill: '#59636e', alpha: 0.18 }); } else N.ladderWell(g, l[0], l[1], l[2], l[3]); }); });

  /* ======================= NAV GRAPH + WANDERERS ======================= */
  S.floor('hang', 63, 269, HY, { label: 'the hangar' }); S.floor('d2', 22.5, 330, Y2, { label: 'the second deck' }); S.floor('d3f', 31.5, 109.5, Y3, { label: 'the third deck' }); S.floor('d3m', 124.5, 330, Y3, { label: 'the third deck' });
  S.floor('galF', 125.3, 225.6, GY, { label: 'the gallery deck' });
  S.link('d2', LAD.d2hF[0], 'hang', top(LAD.d2hF), 'ladder'); S.link('d2', LAD.d2hA[0], 'hang', top(LAD.d2hA), 'ladder');
  S.link('hang', LAD.hgF[0], 'galF', LAD.hgF[0] + 0.7, 'ladder', { via: [[LAD.hgF[0], GY]] }); S.link('hang', LAD.hgA[0], 'galF', 225.2, 'ladder', { via: [[LAD.hgA[0], GY], [236.0, GY]] });
  S.link('d3f', LAD.d3d2F[0], 'd2', top(LAD.d3d2F), 'ladder'); S.link('d3m', LAD.d3d2M[0], 'd2', top(LAD.d3d2M), 'ladder'); S.link('d3m', LAD.d3d2A[0], 'd2', top(LAD.d3d2A), 'ladder');
  var wcos = function (i, r) { return N.cos(r.pick(['S', 'S', 'S', 'E', 'G', 'B', 'R', 'P', 'Y', 'N', 'K', 'T', 'M', 'C']), 700 + i); };
  S.wander({ n: 26, floors: ['hang', 'd2', 'd3f', 'd3m', 'galF'], costume: wcos, role: 'Crew', roam: 0.5, seed: 68, minPx: 4,
    notes: ['On the way to a watch station.', 'Heading for the mess deck.', 'Carrying a work order to the shop.', 'Going to the ship\'s store before it shuts.', 'Off to the gym after a twelve-hour shift.', 'Delivering a message by hand.', 'Looking for a chief with a signature.'] });
  ['d2', 'd3m', 'hang'].forEach(function (f, i) { S.poi(f, [180, 214, 150][i], { pose: 'talk', dur: [4, 9], note: 'Swapping news in the passageway.' }); });
  S.poi('d2', 183, { pose: 'stand', dur: [5, 10], note: 'Queueing at the ship\'s store.' }); S.poi('d2', 110, { pose: 'drink', dur: [4, 8], facing: -1, note: 'A cup of "bug juice" at the drinks station.' }); S.poi('d3m', 212.6, { pose: 'read', dur: [6, 12], note: 'Browsing the library shelves.' });

  /* ======================= S1 — MAN UP (pilot: ready room 3 → catapult) ======================= */
  var A2X = 136;
  S.story({ name: 'S1 man up', loop: 150, actors: {
      pilot: { name: 'Lt Maya "Doc" Okafor', role: 'Super Hornet pilot', costume: N.cos('F', 801) },
      pc: { name: 'AN Jaylen Brooks', role: 'Plane captain (brown shirt)', costume: N.cos('N', 802) } },
    script: function (a) {
      var P = a.pilot.at(156.0, GY, -1).note('Zipping her g-suit and grabbing the helmet bag.').pose('strap', 8).carry('bag', 'hang')
        .note('Down the gallery passage to the island ladder.').walkTo(LAD.gfd[0], GY, { speed: 1.4 })
        .note('Up the ladder to the flight deck.').walkTo(top(LAD.gfd), FDy).carry(null).note('Helmet on, visor down.').pose('reach', 3, { facing: -1 })
        .note('Walking forward behind the foul line, giving every intake a wide berth.').walkTo([[190, FDy], [150, FDy], [A2X + 3.4, FDy]], { speed: 1.5 });
      var tArr = P.time();
      P.note('Walk-round: nose gear, intakes, a tug on each missile.').pose('inspect', 5, { facing: -1 }).walkTo(A2X - 2, FDy, { speed: 0.6 }).pose('crouch+inspect', 5, { facing: 1 }).walkTo(A2X + 1, FDy, { speed: 0.6 }).pose('reach', 4)
        .note('Up the boarding ladder.').walkTo(A2X + 1.4, FDy + 2.6, { speed: 0.5 });
      var tIn = P.time(); P.note('Strapped in; the canopy closes.').hide(150 - tIn - 0.1);
      a.pc.at(A2X + 4.5, FDy, -1).note('Wiping the canopy one last time.').pose('scrub', 5).until(tArr, 'scrub').note('Salutes the pilot at man-up.').pose('salute', 3)
        .until(tIn, 'stand').note('Helps her strap in, then pulls the boarding ladder up.').walkTo(A2X + 1.8, FDy).pose('reach', 14).note('Signals "start engines": fingers held up, hand whirling.').walkTo(A2X + 5.5, FDy).pose('wave', Math.max(1, 148 - tIn - 20), { facing: -1 });
    } });

  /* ======================= S3 — BREAD (bakery to the Junkyard) ======================= */
  S.story({ name: 'S3 bread', loop: 180, actors: {
      baker: { name: 'CS2 Rosa Delgado', role: 'Baker (culinary specialist)', costume: N.cos('C', 811) },
      att: { role: 'Mess attendant', costume: N.cos('S', 812, { garment: 'apron', garmentColor: '#f4f4ee' }) },
      blue: { name: 'ABH3 Marcus Hill', role: 'Plane handler (blue shirt)', costume: N.cos('B', 813) } },
    script: function (a) {
      a.baker.at(210.2, Y2, -1).note('Pulling a tray of rolls from the convection oven.').pose('reach', 10).carry('tray').note('Racking the rolls.').walkTo(211.4, Y2).pose('reach', 4).carry(null).walkTo(210.2, Y2).pose('stir', 40).wait(126, 'stand');
      a.att.at(218.4, Y2, 1).wait(16, 'stand').carry('tray').note('Carrying fresh rolls along the serving line.').walkTo(226.2, Y2, { speed: 0.9 }).pose('reach', 3).carry(null).walkTo(218.4, Y2).wait(150, 'stand');
      a.blue.at(230.6, Y2, -1).wait(28, 'stand').note('Taking box lunches from the speed line for the tractor drivers.').pose('reach', 3).carry('box')
        .note('Up to the hangar, then the long ladder trunk on the far wall.')        .walkTo([[262, Y2], [LAD.d2hA[0], Y2], [top(LAD.d2hA), HY], [LAD.hgA[0], HY], [LAD.hgA[0], GY], [236.0, GY]], { speed: 1.2 })
        .walkTo([[230, GY], [LAD.gfd[0] + 2, GY]], { speed: 1.2 }).walkTo([[LAD.gfd[0], GY], [top(LAD.gfd), FDy]], { speed: 1.0 })
        .note('Out into the wind to the Junkyard.').walkTo([[236, FDy], [243.2, FDy]], { speed: 1.4 }).note('Handing out sandwiches: tractor drivers cannot leave their stations.').carry(null).pose('reach', 6, { facing: 1 })
        .note('Eating his own sitting on a tow bar.').pose('sit+eat', 25, { facing: -1 }).walkTo([[236, FDy], [top(LAD.gfd), FDy], [LAD.gfd[0], GY], [236.0, GY], [LAD.hgA[0], GY], [LAD.hgA[0], HY], [top(LAD.d2hA), HY], [LAD.d2hA[0], Y2], [230.6, Y2]], { speed: 1.3 });
    } });

  /* ======================= S4 — ORDNANCE LANE (synchronised with the forward weapons elevator) ======================= */
  // the lower-stage platform (N.wel) is at the 2nd deck for u = 30..44 of its 60 s cycle: four reds push the skid across the lane
  N.laneX = function (t) { var u = t % 60; return u < 31 ? 84.2 : u < 39 ? 84.2 + 5.8 * sm((u - 31) / 8) : u < 44 ? 90 : 84.2; };
  S.mid({ z: 48, name: 'ordnance-lane skid', bbox: [82, N.D2, 92, N.D2 + 2], minPx: 4 }, function (g, t) { var u = t % 60; if (u < 31 || u > 43) return; N.skid(g, N.laneX(t), Y2, { n: 4 }); });
  [[-2.0, 'Aviation ordnanceman', 'Pushing a skid of four bombs across the mess deck between the two weapons elevators.'], [-1.4, 'Aviation ordnanceman', null], [1.5, 'Aviation ordnanceman', null], [2.0, 'Ordnance team leader', 'Calls the pace: "Easy, easy... stop."']].forEach(function (p, i) {
    S.person({ role: p[1], note: p[2] || 'Hands on the skid, eyes on the diners.', costume: N.cos('R', 820 + i), z: 49, hidden: function (t) { var u = t % 60; return u < 29 || u > 45; }, at: function (t) { return [N.laneX(t) + p[0], Y2]; }, pose: function (t) { var u = t % 60; return { pose: u > 31 && u < 39 ? 'push' : 'stand', facing: p[0] < 0 ? 1 : -1, u: N.laneX(t) * 1.3 }; } }); });
  S.person({ name: 'MA2 Kevin Park', role: 'Master-at-arms', costume: N.cos('K', 825), at: [93.0, Y2], facing: -1, pose: function (t) { var u = t % 60; return u > 29 && u < 44 ? { pose: 'guard', note: 'Holding the chow line back while bombs cross the ordnance lane.' } : { pose: 'stand', note: 'Watching the ordnance lane between the elevators.' }; } });

  /* ======================= S7 — STORES WORKING PARTY (hand-to-hand chain) ======================= */
  for (var i = 0; i < 7; i++) (function (k) { var x = 196.0 - k * 1.1; S.person({ role: 'Working party', note: k === 6 ? 'Petty officer counting boxes as they pass: one every two seconds.' : 'Passing boxes hand to hand from the pallet staging area.', costume: N.cos(k === 6 ? 'K' : 'S', 830 + k), at: [x, HY], facing: -1, pose: function (t) { var u = (t + k * 0.5) % 2; return k === 6 ? { pose: 'write', carry: null } : { pose: u < 1 ? 'reach' : 'carryStand', carry: u < 1 ? null : 'box' }; } }); })(i);

  /* ======================= S9 — ENGINEERING ROVER ======================= */
  S.story({ name: 'S9 rover', loop: 300, actors: { rov: { name: 'FN Ella Novak', role: 'Engineering rover ("sounding and security")', costume: N.cos('E', 840, { prop: 'clipboard' }) } },
    script: function (a) {
      a.rov.at(172.5, Y2, 1).note('Signing out at DC Central: sounding and security round.').pose('write', 6)
        .note('Down to the third deck.').walkTo([[top(LAD.d3d2M) + 0.3, Y2]], { speed: 1.3 }).walkTo([[top(LAD.d3d2M), Y2], [LAD.d3d2M[0], Y3]])
        .walkTo([[top(LAD.d4d3), Y3], [LAD.d4d3[0], Y4]], { speed: 1.2 }).walkTo([[top(LAD.mmr), Y4], [LAD.mmr[0], G2]])
        .note('Engine room upper level: checking the gauge board.').walkTo(157.6, G2, { speed: 1.2 }).pose('inspect', 6, { facing: -1 })
        .note('Through the watertight door into auxiliary machinery: undog, step over the coaming, re-dog.').walkTo(179.4, G2).pose('turn', 4, { facing: 1 }).walkTo(181.4, G2).pose('turn', 3, { facing: -1 })
        .note('Reading the evaporator salinity panel.').walkTo(191.6, G2).pose('write', 6)
        .note('Up to the 4th deck and aft, round the weapons elevator trunk.').walkTo([[LAD.aux[0], G2], [top(LAD.aux), Y4]]).walkTo(LAD.d4d3A[0], Y4, { speed: 1.3 }).walkTo(top(LAD.d4d3A), Y3)
        .walkTo(LAD.d3d2C[0], Y3).walkTo(top(LAD.d3d2C), Y2).walkTo(top(LAD.d2d3C), Y2, { speed: 1.3 }).walkTo(LAD.d2d3C[0], Y3).walkTo(top(LAD.d3d4B), Y3).walkTo(LAD.d3d4B[0], Y4)
        .walkTo(313.8, Y4, { speed: 1.3 }).note('Calling in from after steering on the sound-powered phone.').pose('phone', 8, { facing: 1 })
        .note('Back up to the second deck centre passage.').walkTo(LAD.d4d3S[0], Y4, { speed: 1.3 }).walkTo(top(LAD.d4d3S), Y3).walkTo(LAD.d3d2A[0], Y3, { speed: 1.3 }).walkTo(top(LAD.d3d2A), Y2)
        .walkTo(172.5, Y2, { speed: 1.3 });
    } });

  /* ======================= S13 — REVEILLE TO WATCH ======================= */
  S.story({ name: 'S13 reveille', loop: 240, actors: { s: { name: 'MM3 Tyrell Grant', role: "Machinist's mate", costume: N.cos('E', 850) } },
    script: function (a) {
      a.s.at(271.0, Y3 + N.RACK[1] + 0.1, 1).note('Rolling out of a middle rack under red light.').pose('sleep', 14).teleport(270.6, Y3).note('Pulling on coveralls.').pose('reach', 6)
        .note('Up to the aft mess deck for breakfast.').walkTo([[LAD.d3d2A[0], Y3], [top(LAD.d3d2A), Y2]], { speed: 1.2 }).walkTo(226.2, Y2, { speed: 1.2 }).carry('tray').pose('stand', 3).walkTo(246.15, Y2, { speed: 1.0 })
        .carry(null).note('Breakfast: twenty minutes of quiet before a six-hour watch.').pose('sit+eat', 40, { facing: 1 })
        .carry('tray').note('Tray to the scullery window.').walkTo(229.2, Y2).carry(null).pose('reach', 2)
        .note('Down to engine room 2 to relieve the watch.').walkTo([[LAD.d3d2B[0] + RUN * 2.8, Y2], [LAD.d3d2B[0], Y3]], { speed: 1.2 }).walkTo([[top(LAD.d4d3A), Y3], [LAD.d4d3A[0], Y4]], { speed: 1.2 }).walkTo(233.1, Y4)
        .walkTo([[232.6, Y4], [233.4, G2]]).walkTo(215.0, G2, { speed: 1.2 }).note('"I relieve you." A handshake, and the log changes hands.').pose('talk', 10, { facing: -1 })
        .pose('write', 40).walkTo([[233.4, G2], [232.6, Y4]], { speed: 1.2 }).walkTo([[LAD.d4d3A[0], Y4], [top(LAD.d4d3A), Y3]]).walkTo(LAD.d3d2B[0], Y3).walkTo(top(LAD.d3d2B), Y2).walkTo(top(LAD.d3d2A), Y2, { speed: 1.3 }).walkTo(LAD.d3d2A[0], Y3).walkTo(271.0, Y3, { speed: 1.2 }).teleport(271.0, Y3 + N.RACK[1] + 0.1).pose('sleep', 6);
    } });

  /* ======================= S10 — GREENIE BOARD (tied to each trap) ======================= */
  S.person({ name: 'Lt j.g. Sam Whitley', role: 'Squadron duty officer, ready room 2', costume: N.cos('F', 860), at: function (t, S) { var u = S.state.trapT; return [u > 16 && u < 30 ? 140.3 : 143.2, GY]; }, facing: function (t, S) { var u = S.state.trapT; return u > 16 && u < 30 ? 1 : -1; },
    pose: function (t, S) { var u = S.state.trapT; return u > 12 && u < 16 ? { pose: 'phone', note: 'Taking the LSO\'s grade by phone: "OK, three wire."' } : u > 16 && u < 30 ? { pose: 'reach', note: 'Sticking a coloured square on the greenie board.' } : { pose: 'stand', note: 'Waiting for the next pass to be graded.' }; } });

  /* ======================= GENERAL QUARTERS ======================= */
  S.action({ id: 'gq', label: 'General Quarters', desc: 'The gong, the 1MC, and 5,000 people running to battle stations: watertight doors dog shut (Zebra), hangar doors close.', duration: 80, cooldown: 5,
    // r4 camera: a short tour of the battle: the repair party at the mess deck, DC Central's board, the hangar doors rolling shut, helmets on the bridge
    camera: function (p, u) { if (u > 62) return null; return u < 13 ? { x: 104, y: 7, w: 34 } : u < 26 ? { x: 172, y: 6.5, w: 30 } : u < 42 ? { x: 166, y: 12, w: 80 } : u < 52 ? { x: 248, y: 6.5, w: 34 } : { x: 212, y: 32, w: 34 }; } });
  var gqt = function () { return S.actionRunning('gq') ? S.actionTime('gq') : -1; };
  S.fx({ z: 20, name: 'GQ tint + 1MC', bbox: false }, function (g, t) { var u = gqt(); if (u < 0) return; var v = g.view;
    if (u < 6 && (u % 2) < 0.8) g.rect(Math.max(v.x0, 0), Math.max(v.y0, -11.3), Math.min(v.x1, 333) - Math.max(v.x0, 0), Math.min(v.y1, 16.1) - Math.max(v.y0, -11.3), { fill: '#d01818', alpha: 0.08 });
    var msg = u < 45 ? 'General quarters, general quarters. All hands man your battle stations.' : u < 65 ? 'All stations manned and ready. Material condition Zebra set.' : 'Secure from general quarters.';
  });
  // 1MC ribbon: screen-fixed overlay, word-wrapped to the viewport so it is never clipped on a phone
  S.overlay({ labels: false }, function (c, W, H) { var u = gqt(); if (u < 0) return;
    var msg = '1MC  \u00b7  ' + (u < 45 ? 'General quarters, general quarters. All hands man your battle stations.' : u < 65 ? 'All stations manned and ready. Material condition Zebra set.' : 'Secure from general quarters.');
    var fs = W < 520 ? 13 : 15, maxW = Math.min(W - 24, 900), i;
    c.font = fs + 'px ' + ((XS.fonts && XS.fonts.mono) || 'ui-monospace, Menlo, Consolas, monospace');
    var lines = XS.wrapText(c, msg, maxW - 20);
    var lh = fs + 5, bh = lines.length * lh + 12, y0 = Math.round(H * 0.06); c.fillStyle = 'rgba(28,35,64,0.82)'; c.fillRect(0, y0, W, bh);
    c.fillStyle = '#ffd84a'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (i = 0; i < lines.length; i++) c.fillText(lines[i], W / 2, y0 + 6 + lh / 2 + i * lh); });
  // repair parties fall in at their lockers; runners heading for battle stations ("up and forward starboard, down and aft port")
  var REP = [[100, Y2], [200, Y2], [250, Y2], [70, HY], [265, HY]];
  S.back({ z: -45, name: 'repair lockers' }, function (g) { REP.forEach(function (r) { g.rect(r[0] - 0.9, r[1], 1.8, 2.0, F('#c9ced2')); if (g.px > 8) { g.circle(r[0] - 0.45, r[1] + 1.7, 0.14, F('#c0282d', 'hair')); g.circle(r[0], r[1] + 1.7, 0.14, F('#c0282d', 'hair')); g.rect(r[0] - 0.7, r[1] + 0.2, 0.5, 1.1, F('#e8e8d8', 'hair')); g.rect(r[0] + 0.1, r[1] + 0.2, 0.6, 0.15, '#b8875a'); } }); });
  REP.forEach(function (r, k) { for (var j = 0; j < 6; j++) (function (j) { var sx = r[0] + (j % 2 ? 9 : -9) + j * 1.3, fx = r[0] + (j - 2.5) * 0.85;
    S.person({ role: j === 0 ? 'Repair locker leader' : ['Hose team', 'Investigator', 'Shoring team', 'Phone talker', 'Hose team'][j - 1], note: function () { var u = gqt(); return u < 30 ? 'Running to the repair locker: flash hood on, trousers tucked in.' : u < 65 ? 'Repair party manned and ready.' : 'Securing from general quarters.'; },
      costume: N.cos('S', 900 + k * 10 + j, { hat: j === 0 ? 'helmet' : 'hood', hatColor: j === 0 ? '#c0282d' : '#ece4cc' }), z: 52, hidden: function () { var u = gqt(); return u < 0 || u > 78; },
      at: function () { var u = gqt(), f = cl((u - 1 - j * 0.6) / 9, 0, 1), b = cl((u - 66) / 10, 0, 1); var x = XS.lerp(sx, fx, sm(f)); x = XS.lerp(x, sx, sm(b)); return [x, r[1]]; },
      pose: function () { var u = gqt(), mv = (u > 1 && u < 11 + j * 0.6) || u > 66; return { pose: mv ? 'run' : j === 4 ? 'phone' : j === 0 && u > 30 ? 'point' : 'stand', facing: (u > 66 ? sx > fx : sx < fx) ? 1 : -1, u: u * 3.2 }; } }); })(j); });
  // corpsmen spread litters on the mess tables (battle dressing stations)
  [104, 112, 250].forEach(function (x, k) { S.person({ role: 'Hospital corpsman', costume: N.cos('M', 960 + k), z: 52, hidden: function () { var u = gqt(); return u < 8 || u > 70; }, at: [x, Y2], facing: k % 2 ? -1 : 1, pose: function () { return gqt() < 25 ? 'run' : 'crouch+inspect'; }, note: 'Turning the mess deck into a battle dressing station.' }); });
  S.mid({ z: 47, name: 'GQ litters', bbox: [100, N.D2, 256, N.D2 + 1.2], minPx: 5 }, function (g) { var u = gqt(); if (u < 25 || u > 70) return; [104.6, 112.6, 250.6].forEach(function (x) { g.rect(x, Y2 + 0.8, 1.9, 0.12, F('#5a7a4a', 'hair')); }); });

  /* ======================= UNREP AND VERTREP ======================= */
  S.action({ id: 'unrep', label: 'UNREP and VERTREP', desc: 'A supply ship comes alongside to starboard: span wires, fuel hoses and pallets across, while two helicopters shuttle netted loads to the deck.', duration: 90, cooldown: 5,
    camera: function (p, u) { if (u > 84) return null; return u < 14 ? { x: 200, y: 22, w: 150 } : u < 46 ? { x: 130, y: 20, w: 90 } : u < 70 ? { x: 250, y: 25, w: 120 } : { x: 120, y: 15, w: 60 }; } });
  var ut = function () { return S.actionRunning('unrep') ? S.actionTime('unrep') : -1; };
  S.onUpdate(function (t, dt, S) { var u = ut(), st = S.state; var target = S.actionRunning('anchor') ? 0 : u >= 0 && u < 84 ? 6.7 : 12.9; st.speed += (target - st.speed) * Math.min(1, dt * 0.4); st.unrep = u >= 0 && u < 86 ? cl(Math.min(u / 4, (86 - u) / 4), 0, 1) : 0; });
  N.supX = function (u) { return u < 0 ? 900 : u < 20 ? 90 + 520 * Math.pow(1 - u / 20, 2) : u < 80 ? 90 : 90 - 400 * Math.pow((u - 80) / 10, 2); };
  // fast combat support ship (generic, no real name): forward house + bridge, four goalpost kingposts with STREAM rigs,
  // after house with funnel, helicopter hangar and flight deck aft. Drawn beyond the carrier in the far tone.
  function supply(g, u, clipFD) { var x = N.supX(u) - 15, f = N.farTone('#8e979c', 0.18), sh = N.farTone('#6f787e', 0.18), lt = N.farTone('#b4bcbf', 0.18), dk = N.farTone('#4a5058', 0.2),
      ink = N.farTone(INK, 0.3), win = N.farTone('#2f3a48', 0.3), gl = N.farTone('#9cc7d6', 0.3), red = N.farTone('#7a2f2a', 0.3), FL = { fill: f, stroke: ink, lw: 'hair' }, i, k, px = g.px;
    // hull: raked bow, sheer forward, transom aft; boot-topping at the waterline
    g.poly([x - 12, 14.2, x + 30, 12.6, x + 200, 12.2, x + 214, 12.4, x + 214, 3.0, x + 206, 0, x + 6, 0, x - 4, 4, x - 12, 14.2], { fill: f, stroke: ink, lw: 'fine' });
    g.poly([x + 6, 0, x + 206, 0, x + 207, 0.9, x + 4.6, 0.9], red);
    g.line(x - 11, 13.6, x + 213, 11.7, { stroke: lt, lw: 'hair' });
    if (px > 3) { g.rect(x - 7, 9.6, 1.4, 1.0, dk); for (i = 0; i < 26; i++) g.circle(x + 8 + i * 7.6, 9.3, 0.25, win); }   // hawse pipe, portholes
    // forecastle: anchor windlass, jackstaff
    g.rect(x - 8, 14.0, 4, 0.8, sh); g.line(x - 11.4, 14.2, x - 11.6, 17.5, { stroke: ink, lw: 'hair' });
    // forward house: five levels, bridge with wings, mast and radars
    g.rect(x - 2, 12.6, 20, 12, FL); g.rect(x - 1, 24.6, 17, 2.8, FL); g.rect(x - 4, 26.4, 23, 0.6, sh);
    g.rect(x - 0.5, 25.4, 16, 1.2, gl); if (px > 3) for (k = x + 1.5; k < x + 15; k += 2) g.line(k, 25.4, k, 26.6, { stroke: ink, lw: 'hair' });
    for (i = 0; i < 4; i++) for (k = 0; k < 8; k++) g.rect(x + 0.4 + k * 2.2, 14 + i * 2.6, 1.0, 0.8, win);
    g.rect(x + 6.6, 27.4, 0.5, 9, sh); g.rect(x + 4.5, 33, 4.7, 0.35, sh); g.ellipse(x + 6.85, 36.8, 2.4, 0.35, lt); g.circle(x + 6.85, 30.5, 0.7, lt);
    g.line(x + 6.85, 36, x - 11.5, 17.5, { stroke: ink, lw: 'hair' }); g.line(x + 6.85, 36, x + 40, 31, { stroke: ink, lw: 'hair' });
    // lifeboat on davits
    g.rrect(x + 18.5, 20.5, 6, 1.6, 0.6, { fill: N.farTone('#e0762a', 0.3), stroke: ink, lw: 'hair' }); g.line(x + 19, 22.1, x + 19, 23.2, { stroke: ink, lw: 'hair' }); g.line(x + 24, 22.1, x + 24, 23.2, { stroke: ink, lw: 'hair' });
    // cargo deck: containers, pallets, fuel trunks along the deck
    for (i = 0; i < 9; i++) { var cx = x + 32 + i * 9.8; if (Math.abs(cx - (x + 65)) < 4 || Math.abs(cx - (x + 120)) < 4) continue; g.rect(cx, 12.5, 6, 2.6, { fill: [N.farTone('#6f8f74', 0.3), N.farTone('#a06a4a', 0.3), N.farTone('#5f7fa0', 0.3)][i % 3], stroke: ink, lw: 'hair' }); }
    if (px > 3) g.line(x + 30, 13.4, x + 180, 13.0, { stroke: dk, lw: 1.2 });
    // goalpost kingposts with crossheads, sliding padeyes and hanging hose saddles / cargo rigs
    [25, 65, 120, 175].forEach(function (d, j) { var kx = x + d; g.rect(kx - 2.6, 12.4, 0.8, 18, FL); g.rect(kx + 1.8, 12.4, 0.8, 18, FL); g.rect(kx - 3.2, 29.6, 6.4, 1.2, FL); g.rect(kx - 0.9, 30.8, 1.8, 1.6, sh);
      g.rect(kx - 0.4, 16 + j % 2 * 2, 0.8, 10, dk);                                                                 // sliding padeye track
      if (px > 2.5) { g.line(kx, 29.6, kx + (j % 2 ? -5 : 5), 22.5, { stroke: ink, lw: 'hair' }); g.line(kx + (j % 2 ? -5 : 5), 22.5, kx + (j % 2 ? -5 : 5), 19.5, { stroke: ink, lw: 'hair' });
        if (j !== 1) { for (k = 0; k < 3; k++) g.circle(kx + 2.2 - k * 1.6, 27 - k * 2.1, 0.45, { fill: dk }); } else g.rect(kx - 5.8, 18.2, 1.6, 1.3, N.farTone('#c9a56a', 0.3)); }
      g.rect(kx - 3, 12.4, 6, 1.6, sh); });                                                                             // winch house at the foot
    // after house with funnel
    g.rect(x + 132, 12.3, 34, 8.6, FL); g.rect(x + 136, 20.9, 24, 3.2, FL); for (k = 0; k < 11; k++) g.rect(x + 134 + k * 2.9, 15.6, 1.2, 0.8, win);
    g.poly([x + 146, 24.1, x + 147.5, 31.5, x + 156.5, 31.5, x + 157, 24.1], { fill: lt, stroke: ink, lw: 'hair' }); g.rect(x + 147.2, 31.5, 9.6, 0.9, dk);
    // helicopter hangar and flight deck aft, safety nets, ensign staff
    g.rect(x + 182, 12.2, 11, 7.6, FL); g.rect(x + 183, 12.2, 9, 6.4, N.farTone('#59636e', 0.3)); g.rect(x + 193, 12.0, 21, 0.4, sh);
    if (px > 3) { for (k = x + 194; k < x + 213; k += 1.2) g.line(k, 12.4, k + 0.6, 12.9, { stroke: dk, lw: 'hair' }); g.circle(x + 203, 12.45, 1.2, { stroke: N.farTone('#f1f1ea', 0.3), lw: 'hair' }); }
    g.line(x + 213.6, 12.4, x + 213.6, 17, { stroke: ink, lw: 'hair' }); g.rect(x + 213.6, 15.6, 2.2, 1.3, N.farTone('#c0282d', 0.3)); g.rect(x + 213.6, 16.3, 0.9, 0.6, N.farTone('#283a78', 0.3));
    // wash along the waterline
    g.poly([x - 6, 0.4, x + 30, 0.9, x + 214, 0.6, x + 240, 0.2, x + 214, -0.4, x - 6, -0.3], { fill: '#e8f3f7', alpha: 0.55 }); }
  S.under({ z: -44, name: 'supply ship', bbox: [-400, -1, 700, 34] }, function (g) { var u = ut(); if (u < 0 || u > 90) return; supply(g, u); });
  // the same ship seen through the open hangar doorways
  S.mid({ z: 0.5, name: 'supply ship in doorways', bbox: [95, 8, 267, 15.7] }, function (g) { var u = ut(); if (u < 0 || u > 90) return; N.EL.forEach(function (e) { g.push(); g.clipRect(e.x0, 8, e.x1 - e.x0, 7.7); supply(g, u); g.rect(e.x0, 8, e.x1 - e.x0, 1.6, { fill: '#f4f8f8', alpha: 0.7 }); g.pop(); }); });
  // El 1 is lowered to the hangar deck as a cargo receiving station: pallets from the span-wire rig land on it and are struck below
  var E1 = N.EL[0]; N.el1Y = function (u) { if (u < 6 || u > 90) return FDy; if (u < 16.3) return FDy - 10.95 * N.trap(u - 6, 10.3, 1.5); if (u < 76) return HY - 0.05; if (u < 86.3) return HY - 0.05 + 10.95 * N.trap(u - 76, 10.3, 1.5); return FDy; };
  S.mid({ z: 0.7, name: 'El 1 platform (UNREP)', bbox: [95, 7, 123, 19.2] }, function (g, t) { var u = ut(); if (u < 5 || u > 88) return; var y = N.el1Y(u), w = E1.x1 - E1.x0, i, n = u < 40 ? 0 : Math.min(6, Math.floor((u - 40) / 6) + 1);
    g.push(); g.clipRect(E1.x0, 8, w, 7.7);
    g.rect(E1.x0 + 3.9, HY, 0.22, 11, F('#7d878c', 'hair')); g.rect(E1.x1 - 4.1, HY, 0.22, 11, F('#7d878c', 'hair'));
    if (y < FDy - 0.5) [E1.x0 + 0.6, E1.x0 + 1.0, E1.x1 - 1.0, E1.x1 - 0.6].forEach(function (x) { g.line(x, y, x, 18.2, { stroke: '#30343c', lw: 'hair' }); });
    g.rect(E1.x0, y - 0.9, w, 0.9, F(N.farTone('#6f787e', 0.1), 'obj')); g.rect(E1.x0, y - 0.07, w, 0.07, C.deck); if (g.px > 6) g.rect(E1.x0, y - 0.2, w, 0.06, '#e8cf3a');
    // netted pallets stacking up as they arrive, struck below at the end by a forklift
    var gone = u > 64 ? Math.min(n, Math.floor((u - 64) / 2)) : 0;
    for (i = gone; i < n; i++) { var px = E1.x0 + 5 + (i % 3) * 1.6, py = y + ((i / 3) | 0) * 1.3; g.rect(px, py, 1.4, 1.25, F('#c9a56a', 'hair')); if (g.px > 10) { g.line(px, py + 0.6, px + 1.4, py + 0.6, { stroke: '#8a6a3a', lw: 'hair' }); g.line(px + 0.7, py, px + 0.7, py + 1.25, { stroke: '#8a6a3a', lw: 'hair' }); } }
    if (u > 20 && u < 76) { K.person(g, E1.x0 + 11, y, { costume: N.cos('B', 991), pose: u > 40 ? 'push' : 'stand', facing: -1, t: t, u: t * 0.8, seed: 991 }); K.person(g, E1.x0 + 14.5, y, { costume: N.cos('Y', 992), pose: (u * 0.5 | 0) % 2 ? 'wave' : 'point', facing: -1, t: t, seed: 992 });
      if (u > 62) { var fx = E1.x0 + 2 + 6 * XS.pingpong(u, 4); N.forklift(g, fx, y, { face: -1 }); } }
    g.pop();
    if ((u < 16.3 || u > 76) && (t * 3 | 0) % 2) { g.circle(E1.x0 + 0.2, 19.25, 0.22, '#e23a2a'); g.circle(E1.x1 - 0.2, 19.25, 0.22, '#e23a2a'); }
    if (y < FDy - 0.05) { for (i = 0; i <= 10; i++) g.line(E1.x0 + i * w / 10, 19, E1.x0 + i * w / 10, 20.1, { stroke: '#e8e8e0', lw: Math.max(1, g.px * 0.05) }); g.line(E1.x0, 20.05, E1.x1, 20.05, { stroke: '#30343c', lw: 'hair' }); } });
  // span wires (athwartships, so near-vertical in elevation), trolleys with netted pallets, fuel hose saddles
  var STN = [100, 140, 250];
  S.mid({ z: 0.6, name: 'span wires + cargo', bbox: [90, 8, 260, 30] }, function (g, t) { var u = ut(); if (u < 20 || u > 84) return; var off = N.supX(u) - 90;
    g.push(); g.clip(function (c) { c.rect(80, 19.2, 190, 14); N.EL.forEach(function (e) { c.rect(e.x0, 8, e.x1 - e.x0, 7.7); }); });
    STN.forEach(function (x, k) { var ey = k === 0 ? 10.6 : 14.5, kx = x + off, tension = cl((u - 26) / 6, 0, 1) * cl((84 - u) / 4, 0, 1), sag = 2.2 * (1 - tension) + 0.5;
      if (u < 26) { var f = cl((u - 20) / 2, 0, 1); g.quad(x, ey, x - 3, 26, XS.lerp(x, kx, f), XS.lerp(ey, 28.5, f), { stroke: '#e0762a', minLw: 2, lwWorld: 0.04 }); return; }
      g.quad(kx, 28.5, (kx + x) / 2 - sag, 21, x, ey, { stroke: '#30343c', lwWorld: 0.06, minLw: 2 });
      if (k === 0 && u > 30) { g.quad(kx - 0.6, 27.6, x - 2.2, 20, x - 0.3, 13.8, { stroke: '#141418', lwWorld: 0.18, minLw: 2.6 }); for (var s = 0; s < 3; s++) g.circle(x - 0.4 - 1.2 * Math.sin(PI * (s + 1) / 4), 27.6 - (s + 1) * 3.4, 0.3, F('#30343c', 'hair')); }
      if (u > 36 && u < 80) { var p = ((u - 36 + k * 2) % 6) / 6, py = 28.5 - (28.5 - ey) * p, px = XS.lerp(kx, x, p) - sag * 4 * p * (1 - p); g.line(px, py + 0.3, px, py - 0.6, { stroke: INK, lw: 'hair' }); g.rect(px - 0.6, py - 1.8, 1.2, 1.2, F('#c9a56a', 'hair')); } });
    g.pop(); if (u > 30) K.pipeFlow(g, [[100, 13.8], [100, 9]], { speed: 1.5, color: C.jp }); });
  // VERTREP: two MH-60S shuttling netted pallets from the supply ship's deck to the drop zone aft (one drop every 12 s)
  [0, 6].forEach(function (off, k) { var fr = S.frame(function (t, S) { var u = ut(); if (u < 30 || u > 82) return [900, 200, 0, 1]; var c = ((u - 30 + off) % 12) / 12, sx = N.supX(u) - 15 + 195;
      var x, y; if (c < 0.15) { x = sx; y = 22; } else if (c < 0.45) { var q = (c - 0.15) / 0.3; x = XS.lerp(sx, 300, sm(q)); y = 22 + 18 * sin(PI * q); } else if (c < 0.7) { x = 300 + k * 6; y = 27; } else { var q2 = (c - 0.7) / 0.3; x = XS.lerp(300 + k * 6, sx, sm(q2)); y = 27 + 14 * sin(PI * q2); } return [x, y, 0.05 * sin(c * 12), 1]; }, { bbox: [150, 10, 520, 50] });
    S.mid({ z: 63, frame: fr, name: 'vertrep helo ' + k }, function (g, t) { var u = ut(); if (u < 30 || u > 82) return; var c = ((u - 30 + off) % 12) / 12; N.helo(g, -5, -0.5, { rotor: 1, far: k ? 0.15 : 0 }); if (c < 0.7) { var drop = c > 0.45 ? 6 * (1 - (0.7 - c) / 0.25 * 0.0) : 6; g.line(0, -0.4, 0, -drop, { stroke: INK, lw: 'hair' }); g.rect(-0.7, -drop - 1.3, 1.4, 1.3, F('#c9a56a', 'hair')); } }); });
  S.mid({ z: 45, name: 'vertrep drop zone', bbox: [292, 19, 312, 22], minPx: 3 }, function (g) { var u = ut(); if (u < 34 || u > 86) return; var n = Math.min(5, Math.floor((u - 34) / 12) + 1); for (var i = 0; i < n; i++) g.rect(296 + (i % 3) * 1.6, FDy + ((i / 3) | 0) * 1.3, 1.3, 1.25, F('#c9a56a', 'hair')); });
  [['G', 304, 'Landing signalman enlisted (LSE)', 'Directing the hovering Seahawk with hand signals.', 'wave'], ['B', 298, 'Plane handler', 'Pallet jack under the load before the next one arrives.', 'push'], ['R', 300, 'Cargo handler', 'Cutting the net free.', 'crouch']].forEach(function (p, i) {
    S.person({ role: p[2], note: p[3], costume: N.cos(p[0], 970 + i), at: [p[1], FDy], z: 46, facing: -1, hidden: function () { var u = ut(); return u < 30 || u > 86; }, pose: p[4] }); });
  // flags: Romeo at the dip / close up on the starboard yardarm, Bravo while fuelling
  S.mid({ z: 4, name: 'signal flags', bbox: [205, 45, 215, 52], minPx: 3 }, function (g, t) { var u = ut(); if (u < 0 || u > 88) return; var y = u < 20 ? 47.5 : 49.2, w = 0.15 * sin(t * 4);
    g.rect(210.5, y, 1.4, 1.0, '#c0282d'); g.rect(210.5, y + 0.42, 1.4, 0.16, '#e8cf3a'); g.rect(211.12, y, 0.16, 1.0, '#e8cf3a'); g.line(210.5, y + 1.0, 210.5, 50, { stroke: INK, lw: 'hair' });
    if (u > 30 && u < 80) g.poly([210.5, y - 1.4, 211.9 + w, y - 1.1, 211.4, y - 0.7, 211.9 - w, y - 0.3, 210.5, y - 0.2], '#c0282d'); });
  // boatswain's mates hauling the messenger in a tug-of-war line on the hangar sponson
  for (var j = 0; j < 8; j++) (function (j) { S.person({ role: "Boatswain's mate", note: 'Hauling the messenger hand over hand: kapok life vest and hard hat at the rail.', costume: N.cos('O', 980 + j), at: [104 + j * 1.0, HY], facing: 1, z: 31,
      hidden: function () { var u = ut(); return u < 18 || u > 88; }, pose: function () { var u = ut(); return u < 36 ? 'haul' : 'stand'; } }); })(j);
});
