/* NIMITZ part — gallery deck (03 level, floor y 16.27, headroom to 18.75): ready rooms (Z08), CATCC / CDC / flag plot (Z09),
   "dirty-shirt" wardroom (Z10), aft gallery staterooms, air-wing office and LSO shack (Z12).
   Z06 (cat trough), Z07 (launch valve room) and Z11 (arresting engines) are drawn by mech-cat.js / mech-trap.js. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, PI = Math.PI, cl = XS.clamp;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var Y = N.GAL + 0.07, TOP = N.GALTOP;

  /* ======================= Z08 READY ROOMS ======================= */
  var RR = [[125, 137, ['#c0282d', '#22262e'], 'chequer'], [137, 149, ['#2f5fa8', '#e2b21c'], 'stripe'], [149, 160, ['#2e8b4a', '#e8e8e0'], 'diamond']];
  function chair(g, x) { g.rect(x - 0.32, Y, 0.08, 0.46, '#3a3f48'); g.rrect(x - 0.36, Y + 0.42, 0.72, 0.12, 0.05, F('#6b4a32', 'hair')); g.rrect(x + 0.18, Y + 0.45, 0.2, 0.85, 0.08, F('#6b4a32', 'hair')); if (g.px > 18) g.rect(x - 0.4, Y + 0.65, 0.45, 0.04, '#8a6a4a'); }
  S.back({ z: -60, name: 'ready rooms', bbox: [125, N.GAL, 160, TOP] }, function (g) {
    RR.forEach(function (r, k) { var x0 = r[0], x1 = r[1], i, x;
      // squadron-colour stripe in the deck tile (plain geometric patterns only)
      for (x = x0; x < x1; x += 0.5) g.rect(x, Y - 0.05, 0.5, 0.05, r[2][(Math.round(x * 2) + (r[3] === 'chequer' ? 0 : 1)) % 2]);
      // briefing display on the forward bulkhead, PLAT monitor high in the corner
      g.rect(x0 + 0.25, Y + 0.9, 1.8, 1.1, F('#2a3442')); K.screen(g, x0 + 0.35, Y + 1.0, 1.6, 0.9, { kind: k === 0 ? 'map' : 'text', seed: k });
      g.rect(x0 + 2.4, Y + 1.85, 0.8, 0.55, F('#2a3442', 'hair'));
      // chairs: 4 rows x 6 seen as one line of high-backed chairs facing forward
      for (i = 0; i < 6; i++) chair(g, x0 + 3.4 + i * 1.05);
      // greenie board on the far wall
      g.rect(x0 + 3.2, Y + 1.5, 4.2, 0.9, F('#f4f2e6', 'hair'));
      // coffee mess, lockers with helmets, g-suits on hooks
      g.rect(x1 - 4.3, Y, 1.2, 0.9, F('#8a939a', 'hair')); if (g.px > 14) for (i = 0; i < 5; i++) { g.rect(x1 - 4.2 + i * 0.22, Y + 1.25, 0.12, 0.14, ['#c0282d', '#2f5fa8', '#f4f4ee', '#e2b21c', '#2e8b4a'][i]); } g.rect(x1 - 4.0, Y + 0.9, 0.3, 0.38, F('#30343c', 'hair'));
      if (k === 1) { g.rect(x1 - 2.9, Y, 0.6, 1.4, F('#c0282d', 'hair')); g.rect(x1 - 2.85, Y + 0.85, 0.5, 0.45, '#fff6c8'); }
      N.lockers(g, x1 - 2.2, Y, 5, { h: 1.6 }); if (g.px > 10) for (i = 0; i < 5; i++) { g.circle(x1 - 2.0 + i * 0.42, Y + 1.85, 0.15, F(['#e8e8e0', '#3a4a6a', '#e8e8e0', '#59603a', '#e8e8e0'][i], 'hair')); g.rect(x1 - 2.1 + i * 0.42, Y + 0.5, 0.22, 0.9, { fill: '#59603a', alpha: 0.9 }); }
      // duty officer's desk by the door
      K.table(g, x1 - 6.6, Y, 1.4, { items: 'papers' }); g.rect(x1 - 6.0, Y + 0.78, 0.25, 0.15, '#22262e');
    }); });
  // greenie board fills up as traps happen; PLAT screen shows the approaching jet in sync with the trap
  S.mid({ z: 3, name: 'greenie boards + PLAT', bbox: [125, 17.5, 160, 18.7], minPx: 5 }, function (g, t) { var n = S.state.trapN || 0, tt = S.state.trapT;
    RR.forEach(function (r, k) { var x0 = r[0] + 3.3, i, j;
      for (j = 0; j < 4; j++) for (i = 0; i < 12; i++) { var idx = j * 12 + i, h = XS.hash(idx + k * 50, 5), on = idx < 30 + n + k * 3; if (!on) continue;
        g.rect(x0 + i * 0.33, Y + 1.58 + j * 0.2, 0.28, 0.16, h < 0.6 ? '#2fa84f' : h < 0.85 ? '#e2c21c' : h < 0.95 ? '#7a5230' : '#2f5fa8'); }
      var px = r[0] + 2.8, py = Y + 2.12; g.rect(px - 0.35, py - 0.22, 0.7, 0.45, '#5a6a72'); g.line(px - 0.35, py, px + 0.35, py, { stroke: '#e8e8e0', lw: 'hair' }); g.line(px, py - 0.22, px, py + 0.22, { stroke: '#e8e8e0', lw: 'hair' });
      if (tt > -6 && tt < 5.4) { var s = 0.05 + 0.25 * cl((tt + 6) / 11.4, 0, 1); g.rect(px - s / 2, py - s * 0.15, s, s * 0.3, '#22262e'); } });
  });
  N.crew([
    // room 1: a six-pilot brief
    ['K', 126.6, Y, 'point', 1, 'Flight lead', 'Briefing the next strike event: weather, tanker, targets, emergencies.', { costume: N.cos('F', 501) }],
    ['F', 128.4, Y, 'sit+write', -1, 'Pilot', 'Copying frequencies onto a kneeboard card.'], ['F', 129.45, Y, 'sit', -1, 'Pilot'], ['F', 130.5, Y, 'sit+write', -1, 'Weapons systems officer'], ['F', 131.55, Y, 'sit', -1, 'Pilot'], ['F', 132.6, Y, 'sit+drink', -1, 'Pilot'],
    // room 2: watching the PLAT
    ['F', 140.4, Y, 'sit', -1, 'Pilot', function (t, S) { var tt = S.state.trapT; return tt > 3 && tt < 12 ? 'Cheering a three-wire on the PLAT.' : 'Watching the landing TV, ready to heckle.'; }], ['F', 141.45, Y, 'sit+drink', -1, 'Pilot'], ['F', 143.55, Y, 'sit', -1, 'Electronic warfare officer'], ['F', 144.6, Y, 'sit+eat', -1, 'Pilot', 'Popcorn from the ready-room machine.'],
    ['F', 142.6, Y, 'phone', 1, 'Squadron duty officer', 'Takes every LSO grade by phone and posts it on the greenie board.'],
    // room 3: suiting up
    ['F', 154.0, Y, 'strap', 1, 'Pilot', 'Zipping the g-suit and buckling the harness before man-up.'], ['F', 155.5, Y, 'strap', -1, 'Pilot'], ['F', 157.6, Y, 'reach', 1, 'Pilot', 'Taking a helmet bag down from the locker.'], ['G', 158.6, Y, 'inspect', -1, 'Aircrew survival equipmentman', 'Fitting a helmet and checking the oxygen mask.'],
    ['K', 153.2, Y, 'write', 1, 'Maintenance control chief', 'Clipboard of which jets are up and which are broken.']
  ]);

  /* ======================= Z09 CATCC / CDC / FLAG PLOT ======================= */
  S.back({ z: -60, name: 'CATCC + CDC', bbox: [160, N.GAL, 199, TOP] }, function (g) { var i;
    // CATCC status board: rows of side numbers and fuel states in yellow grease pencil
    g.rect(160.4, Y + 1.5, 5.2, 0.95, F('#0d1520', 'hair')); if (g.px > 8) for (i = 0; i < 8; i++) for (var j = 0; j < 6; j++) if (XS.hash(i, j) > 0.2) g.rect(160.6 + j * 0.85, Y + 1.6 + i * 0.1, 0.55 - XS.hash(j, i) * 0.2, 0.04, '#e8d23a');
    N.consoles(g, 166.0, 4, 1.95, Y, { kinds: ['radar', 'radar', 'lines', 'radar'], seed: 3 });
    g.rect(160.4, Y, 1.4, 0.75, F('#3a4656')); g.rect(160.6, Y + 0.75, 1.0, 0.05, '#e8e8e0');
    // CDC: four large displays on the forward bulkhead, three rows of consoles seen as one line, EW module aft
    for (i = 0; i < 4; i++) { g.rect(174.3 + i * 1.5, Y + 1.25, 1.4, 1.0, F('#0d1520', 'hair')); K.screen(g, 174.4 + i * 1.5, Y + 1.32, 1.2, 0.86, { kind: i % 2 ? 'radar' : 'map', seed: 10 + i }); }
    N.consoles(g, 174.6, 5, 2.15, Y, { kinds: ['radar', 'lines', 'radar', 'graph', 'text'], seed: 20 });
    N.consoles(g, 186.2, 2, 1.8, Y, { kinds: ['graph', 'graph'], seed: 30, color: '#2f3a4a' });
    // flag plot: chart table, two displays
    g.rect(191.0, Y + 1.2, 1.6, 1.0, F('#0d1520', 'hair')); K.screen(g, 191.1, Y + 1.28, 1.4, 0.85, { kind: 'map', seed: 41 }); g.rect(193.0, Y + 1.2, 1.6, 1.0, F('#0d1520', 'hair')); K.screen(g, 193.1, Y + 1.28, 1.4, 0.85, { kind: 'radar', seed: 42 });
    g.rect(194.2, Y, 2.6, 0.85, F('#59636e')); g.rect(194.3, Y + 0.85, 2.4, 0.06, '#d9e6ea'); g.rect(197.5, Y, 0.5, 1.0, F('#3a3f48', 'hair'));
    // "darken ship" curtains at the doors, red lamps
    [174, 190].forEach(function (x) { g.rect(x + 0.1, Y, 0.35, 2.2, { fill: '#1c2436', alpha: 0.9 }); g.circle(x + 0.3, TOP - 0.25, 0.06, '#e23a2a'); });
    // console glow pools
    g.rect(160, Y, 39, 0.03, '#2a3a4a');
  });
  S.fx({ z: 1, name: 'CDC screen glow', bbox: [160, N.GAL, 199, TOP], minPx: 4 }, function (g, t) { for (var i = 0; i < 12; i++) { var x = 166.5 + i * 2.6; if (x > 198) break; g.ellipse(x, Y + 1.25, 0.9, 0.5, { fill: i % 3 ? '#4fd07a' : '#e0a83a', alpha: 0.06 + 0.03 * sin(t * 1.3 + i) }); } });
  var cdc = [];
  [167.35, 169.3, 171.25, 173.2].forEach(function (x, i) { cdc.push(['E', x - 0.05, Y, 'sit+type', -1, ['Approach controller', 'Marshal controller', 'Departure controller', 'Final controller'][i], ['Talks an aircraft down the radar approach, mile by mile.', 'Stacks returning jets at assigned heights and distances behind the ship.', 'Hands launched jets off to the strike controllers.', 'Calls "three-quarter mile, call the ball" as a jet comes into sight.'][i]]); });
  cdc.push(['K', 161.2, Y, 'write', 1, 'Air operations officer', 'Updates the board: every airborne jet, its fuel, its tanker.'], ['S', 162.6, Y, 'write', 1, 'Status board keeper', 'Writes backwards in yellow grease pencil on the edge-lit board.'], ['E', 164.6, Y, 'phone', -1, 'CATCC supervisor'], ['E', 166.8, Y, 'stand', -1, 'Controller (relief)']);
  [175.95, 178.1, 180.25, 182.4, 184.55].forEach(function (x, i) { cdc.push(['E', x, Y, 'sit+type', -1, ['Air intercept controller', 'Surface watch', 'Track supervisor', 'Link operator', 'Identification supervisor'][i]]); });
  cdc.push(['E', 187.5, Y, 'sit+type', -1, 'Electronic warfare operator', 'Watching waterfall displays for radar emissions.'], ['E', 189.3, Y, 'sit+type', -1, 'Electronic warfare supervisor'], ['K', 183.6, Y, 'sit+drink', -1, 'Tactical action officer', 'Commands the ship\'s defence for the captain from the centre chair.'],
    ['E', 177.0, Y, 'stand', -1, 'Watch supervisor'], ['E', 181.4, Y, 'listen', 1, 'Radar systems controller'], ['S', 186.0, Y, 'walk', 1, 'Messenger'], ['K', 192.0, Y, 'point', -1, 'Flag operations officer', 'Plotting the strike group\'s ships on the chart table.'],
    ['K', 195.5, Y, 'inspect', -1, 'Flag watch officer'], ['K', 197.0, Y, 'drink', -1, 'Staff officer', 'Third coffee of the watch.']);
  N.crew(cdc);

  /* ======================= Z10 WARDROOM ======================= */
  S.back({ z: -60, name: 'dirty-shirt wardroom', bbox: [199, N.GAL, 226, TOP] }, function (g) { var i, x;
    g.rect(199, Y - 0.04, 27, 0.06, '#2f4f86');
    // serving line with steam table, salad bar, soft-serve machine, drinks
    g.rect(201, Y, 6, 0.9, F('#c9ced2')); g.rect(201, Y + 0.9, 6, 0.06, '#e8ecec'); g.rect(201, Y + 1.25, 6, 0.04, { fill: '#e8f4f8', alpha: 0.8 }); for (i = 0; i < 6; i++) g.rect(201.3 + i * 0.95, Y + 0.9, 0.7, 0.08, ['#b86a2a', '#e8c86a', '#5a8a3a', '#9a3a2a', '#e8e0c0', '#c86a3a'][i]);
    g.rect(207.4, Y, 1.4, 0.9, F('#c9ced2')); if (g.px > 10) for (i = 0; i < 4; i++) g.rect(207.5 + i * 0.32, Y + 0.9, 0.26, 0.1, ['#5aa04a', '#c0282d', '#e8d8a0', '#e08a3a'][i]);
    g.rect(209.2, Y, 0.8, 1.6, F('#e8ecec')); g.rect(209.3, Y + 1.0, 0.6, 0.35, '#c9ced2'); g.rect(210.3, Y, 0.9, 1.4, F('#d8dcdc')); g.rect(210.4, Y + 1.0, 0.3, 0.3, '#d8443a'); g.rect(210.8, Y + 1.0, 0.3, 0.3, '#e8902a');
    // six tables with blue cloths
    for (i = 0; i < 6; i++) { x = 212.2 + i * 2.1; K.chair(g, x - 0.1, Y, { facing: 1 }); K.chair(g, x + 1.5, Y, { facing: -1 }); K.table(g, x, Y, 1.4, { cloth: '#2f5fa8', items: i % 2 ? 'plates' : 'food' }); }
    g.rect(214.0, Y + 1.7, 1.2, 0.7, F('#2a3442', 'hair')); g.rect(214.1, Y + 1.78, 1.0, 0.54, '#5a6a72');
    g.rect(224.2, Y + 0.9, 1.4, 0.8, F('#59636e', 'hair')); g.rect(224.3, Y + 1.0, 1.2, 0.6, '#d8dcdc');
  });
  var wr = [];
  for (var i = 0; i < 6; i++) { var x = 212.2 + i * 2.1; if (i === 5) continue; wr.push([i % 3 === 0 ? 'F' : i % 3 === 1 ? 'K' : 'F', x - 0.1, Y, 'sit+eat', 1, i % 3 === 1 ? 'Officer' : 'Pilot', i === 0 ? 'Eating in a flight suit: allowed here, hence "dirty-shirt" wardroom.' : null]); wr.push([i === 2 ? 'Y' : i === 4 ? 'Y' : 'F', x + 1.5, Y, 'sit+drink', -1, i === 2 || i === 4 ? 'Catapult officer' : 'Pilot', i === 2 ? 'Jersey sleeves rolled, grabbing ten minutes between launches.' : null]); }
  wr.push(['C', 203.0, Y, 'stir', 1, 'Culinary specialist', 'Ladling chili from the steam table.'], ['C', 205.5, Y, 'stand', 1, 'Culinary specialist'], ['S', 224.8, Y, 'scrub', 1, 'Mess attendant', 'Scraping trays at the scullery window.'], ['S', 209.6, Y, 'reach', 1, 'Mess attendant', 'Refilling the soft-serve machine.']);
  N.crew(wr);
  S.walker({ role: 'Officer', note: 'Carrying a tray from the line to a table.', costume: N.cos('K', 520), carry: 'tray', route: [[204, Y], [222, Y]], mode: 'pingpong', speed: 1.0 });

  /* ======================= Z12 AFT GALLERY ======================= */
  S.back({ z: -60, name: 'aft gallery rooms', bbox: [286, N.GAL, 331, TOP] }, function (g) { var i;
    // air wing maintenance office: status board, desks
    g.rect(286.6, Y + 1.3, 5.0, 1.0, F('#f4f2e6', 'hair')); if (g.px > 8) for (i = 0; i < 18; i++) g.rect(286.8 + (i % 9) * 0.54, Y + 1.45 + ((i / 9) | 0) * 0.45, 0.42, 0.3, XS.hash(i, 9) > 0.25 ? '#2fa84f' : '#c0282d');
    for (i = 0; i < 3; i++) { K.table(g, 287 + i * 3.4, Y, 1.6, { items: 'papers' }); K.screen(g, 287.4 + i * 3.4, Y + 0.8, 0.6, 0.4, { kind: 'text', seed: i }); }
    // two-man staterooms: bunks, fold-down desk, sink, safe, lockers
    [298, 304].forEach(function (x, k) { K.bunk(g, x + 0.3, Y, 2.0, { tiers: 2, gap: 0.95 }); K.table(g, x + 2.7, Y, 1.0, { items: 'papers' }); K.sink(g, x + 4.0, Y); N.lockers(g, x + 4.8, Y, 2, { h: 1.9 }); g.rect(x + 2.8, Y + 1.2, 0.5, 0.4, F('#59636e', 'hair')); });
    // LSO shack: trend-analysis boards, the book
    g.rect(310.5, Y + 1.0, 6.5, 1.3, F('#f4f2e6', 'hair')); if (g.px > 8) for (i = 0; i < 40; i++) g.rect(310.7 + (i % 10) * 0.62, Y + 1.12 + ((i / 10) | 0) * 0.28, 0.5, 0.18, ['#2fa84f', '#2fa84f', '#2fa84f', '#e2c21c', '#7a5230', '#2f5fa8'][(XS.hash(i, 3) * 6) | 0]);
    K.table(g, 311, Y, 2.4, { items: 'papers' }); K.chair(g, 312.2, Y);
    // knee-knocker frames in the aft passage
    if (g.px > 10) for (i = 318.5; i < 330; i += 3) { g.rect(i, Y, 0.12, TOP - Y, '#9aa3a8'); g.rect(i - 0.1, Y, 0.32, 0.35, '#9aa3a8'); }
    K.shelf(g, 319.5, Y, 3, 2.0, { rows: 4, goods: 'boxes' }); K.locker(g, 324, Y, 1.4, 2.0);
  });
  // dust shaken from the overhead at every trap
  S.fx({ z: 3, name: 'trap thump dust', bbox: [298, N.GAL, 311, TOP], minPx: 8 }, function (g) { var u = S.state.trapT - 5.4; if (u < 0 || u > 2.5) return; for (var i = 0; i < 14; i++) { var x = 298.5 + XS.hash(i, 1) * 11, y = TOP - 0.1 - u * u * 0.6 - XS.hash(i, 2) * 0.3; if (y > Y) g.circle(x, y, 0.025, { fill: '#b9b29a', alpha: 1 - u / 2.5 }); } });
  N.crew([
    ['S', 287.6, Y, 'sit+type', 1, 'Maintenance controller', 'Tracking every aircraft\'s status on the board.'], ['S', 291.0, Y, 'sit+write', 1, 'Yeoman'], ['K', 293.6, Y, 'phone', -1, 'Air wing maintenance officer'],
    ['K', 299.3, Y + 0.12, 'sleep', 1, 'Officer', function (t, S) { var u = S.state.trapT - 5.4; return u > 0 && u < 3 ? 'Asleep under the landing area: the overhead just thumped as a jet trapped.' : 'Asleep with eye-mask and ear-plugs: 30 t of jet lands over his head every minute.'; }],
    ['K', 303.4, Y, 'sit+write', -1, 'Officer', 'Writing an evaluation at the fold-down desk.'], ['K', 305.3, Y, 'reach', 1, 'Officer'],
    ['W', 312.2, Y, 'sit+write', 1, 'LSO', 'Entering today\'s grades into each pilot\'s trend sheet.'], ['W', 315.5, Y, 'point', -1, 'CAG LSO', 'Reviewing a pilot\'s last ten passes before a debrief.']
  ]);
});
