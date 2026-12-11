/* NIMITZ part — second deck (floor y 5.27, overhead 7.82) and third deck (floor 2.47, overhead 5.08):
   berthing (Z20, Z26), galleys and mess decks (Z21, Z24), medical and dental (Z22), DC Central and services (Z23),
   CPO mess (Z25), gym, shops, chapel, brig, laundry. Mechanisms: kettle steam, dish machine, package conveyor,
   washer drums, lathe, DC board YOKE→ZEBRA, watertight doors that dog shut at general quarters. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, cl = XS.clamp;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var Y2 = N.D2 + 0.07, Y3 = N.D3 + 0.07, T2 = N.HD - 0.18, T3 = N.D2 - 0.12;
  function split(x0, x1, fn) { var cuts = [x0].concat(N.BH.filter(function (b) { return b > x0 + 0.5 && b < x1 - 0.5; })).concat([x1]); for (var i = 0; i < cuts.length - 1; i++) fn(cuts[i] + 0.25, cuts[i + 1] - 0.25); }
  function racks(g, x0, x1, y, o) { split(x0, x1, function (a, b) { N.racks(g, a, b, y, o); }); }
  function kettle(g, x, y) { g.rect(x - 0.08, y, 0.16, 0.5, '#8a9296'); g.ellipse(x, y + 0.85, 0.45, 0.38, F('#c9ced2')); g.rect(x - 0.48, y + 1.1, 0.96, 0.08, F('#b9bfc0', 'hair')); g.line(x + 0.45, y + 1.18, x + 0.8, y + 1.55, { stroke: '#8a9296', lw: 'fine' }); }
  function oven(g, x, y) { g.rect(x, y, 1.0, 1.8, F('#c9ced2')); g.rect(x + 0.1, y + 0.2, 0.8, 0.65, F('#3a3f48', 'hair')); g.rect(x + 0.1, y + 1.0, 0.8, 0.65, F('#3a3f48', 'hair')); if (g.px > 14) { g.rect(x + 0.15, y + 1.05, 0.7, 0.55, '#e08a3a'); g.rect(x + 0.15, y + 0.25, 0.7, 0.55, '#d8783a'); } }
  function line(g, x0, x1, y) { g.rect(x0, y, x1 - x0, 0.88, F('#c9ced2')); g.rect(x0, y + 0.88, x1 - x0, 0.06, '#e8ecec'); g.rect(x0, y + 1.25, x1 - x0, 0.04, { fill: '#e8f4f8', alpha: 0.8 }); if (g.px > 10) for (var x = x0 + 0.2; x < x1 - 0.6; x += 0.8) g.rect(x, y + 0.88, 0.6, 0.07, ['#b86a2a', '#e8c86a', '#5a8a3a', '#9a3a2a', '#e8e0c0'][Math.round(x * 3) % 5]); }

  /* ======================= SECOND DECK ======================= */
  S.back({ z: -60, name: '2nd deck forward berthing + head', bbox: [22, N.D2, 70, T2] }, function (g) { var i;
    racks(g, 22.3, 46, Y2, {}); racks(g, 46, 56, Y2, { red: true });
    g.rect(56.5, Y2, 5.2, 0.05, '#2f5f88'); K.chair(g, 57.2, Y2, { type: 'arm' }); K.chair(g, 58.4, Y2, { type: 'arm' }); g.rect(59.6, Y2 + 0.9, 1.3, 0.8, F('#2a3442', 'hair')); K.screen(g, 59.7, Y2 + 1.0, 1.1, 0.6, { kind: 'graph', seed: 4 });
    // head: stainless sinks with mirrors, WC stall doors, showers
    for (i = 0; i < 3; i++) { K.sink(g, 62.6 + i * 0.9, Y2); g.rect(62.6 + i * 0.9, Y2 + 1.2, 0.7, 0.6, F('#cfe0e6', 'hair')); }
    for (i = 0; i < 3; i++) g.rect(65.6 + i * 0.75, Y2 + 0.15, 0.7, 1.8, F('#b9c6cc', 'hair')); g.rect(68.0, Y2, 1.8, 2.1, F('#e8f0f2', 'hair')); if (g.px > 12) for (i = 0; i < 6; i++) g.line(68.2 + i * 0.28, Y2 + 2.0, 68.2 + i * 0.28, Y2 + 0.2, { stroke: '#9cc7d6', lw: 'hair', dash: [2, 3] });
  });
  S.back({ z: -60, name: 'forward galley + mess', bbox: [70, N.D2, 124, T2] }, function (g) { var i;
    [71.2, 72.4, 73.6, 74.8].forEach(function (x) { kettle(g, x, Y2); }); g.rect(75.8, Y2, 2.4, 0.9, F('#59636e')); g.rect(75.8, Y2 + 0.9, 2.4, 0.06, '#2a2f38'); g.rect(75.9, Y2 + 1.6, 2.2, 0.5, F('#c9ced2', 'hair'));
    oven(g, 78.6, Y2); oven(g, 79.7, Y2); oven(g, 80.8, Y2); g.rect(81.9, Y2, 0.5, 0.95, F('#c9ced2')); g.rect(81.95, Y2 + 0.95, 0.4, 0.15, '#e8c050');
    // weapons elevator 82.5-86 is here; bakery and reefer door between the two weapons elevators, then the serving line
    g.rect(86.1, Y2, 2.2, 2.1, F('#eef0ec')); g.rect(87.9, Y2 + 0.9, 0.12, 0.35, '#59636e');
    line(g, 91.7, 94, Y2); g.rect(91.7, Y2 + 0.9, 0.2, 0.6, '#c9ced2');
    // ordnance lane: tables near it fold away
    N.messTables(g, 95.2, 117.5, Y2, 2.5, { top: '#d8d8cc' });
    g.rect(108.4, Y2, 1.3, 1.5, F('#e8ecec')); g.rect(108.5, Y2 + 1.0, 0.5, 0.35, '#f4f4ee'); g.rect(109.1, Y2 + 1.0, 0.5, 0.35, '#d8443a');
    // scullery: conveyor dish machine, tray return window
    g.rect(118.3, Y2, 4.6, 1.0, F('#c9ced2')); g.rect(118.6, Y2 + 1.0, 2.8, 0.9, F('#b9bfc0')); g.rect(118.3, Y2 + 1.35, 0.1, 0.8, '#59636e'); g.rect(122.9, Y2 + 0.9, 0.9, 0.9, F('#59636e', 'hair'));
    if (g.px > 10) for (i = 0; i < 9; i++) g.rect(118.4 + i * 0.5, Y2 + 0.95, 0.06, 0.25 + 0.05 * (i % 2), '#e8e8e0');
    N.fireStn(g, 100, Y2);
  });
  S.back({ z: -60, name: 'medical + dental', bbox: [124, N.D2, 166, T2] }, function (g) { var i;
    // sick call: six chairs, pharmacy window
    for (i = 0; i < 6; i++) K.chair(g, 125.0 + i * 0.75, Y2); g.rect(130.2, Y2 + 0.9, 2.2, 1.0, F('#cfe0e6')); g.rect(130.2, Y2, 2.2, 0.9, F('#e8ecec')); K.shelf(g, 132.6, Y2, 1.2, 2.0, { rows: 4, goods: 'bottles' });
    // operating room
    g.rect(136.2, Y2, 0.3, 0.8, '#8a9296'); g.rect(135.4, Y2 + 0.8, 2.0, 0.15, F('#7fb7a8')); g.line(136.4, T2, 136.4, Y2 + 2.0, { stroke: '#8a9296', lw: 'fine' }); g.ellipse(136.4, Y2 + 1.95, 0.4, 0.12, F('#f4f4ee'));
    g.rect(138.2, Y2, 0.7, 1.1, F('#8aa0b0')); K.screen(g, 138.25, Y2 + 1.15, 0.6, 0.45, { kind: 'graph', seed: 2 }); g.rect(139.4, Y2 + 0.9, 1.0, 0.06, '#c9ced2'); K.sink(g, 140.8, Y2);
    // ward: wheeled hospital beds (raised backrest, side rails), IV poles, bedside monitors, curtain track; ICU bay with monitors
    g.line(142.2, T2 - 0.35, 151.2, T2 - 0.35, { stroke: '#8a9296', lw: 'fine' });
    for (i = 0; i < 4; i++) { var x = 142.4 + i * 2.25, b = Y2 + 0.62;
      [x + 0.2, x + 1.75].forEach(function (wx) { g.line(wx, Y2 + 0.12, wx, b - 0.1, { stroke: '#8a9296', lw: 'fine' }); g.circle(wx, Y2 + 0.07, 0.07, F('#30343c', 'hair')); });
      g.rect(x, b - 0.12, 1.95, 0.12, F('#b9c2c4', 'hair')); g.rect(x + 0.05, b, 1.85, 0.16, F('#f4f4ee', 'hair')); g.poly([x + 0.05, b + 0.16, x + 0.55, b + 0.16, x + 0.25, b + 0.62, x + 0.05, b + 0.58], F('#f4f4ee', 'hair'));
      if (g.px > 14) g.rect(x + 0.6, b + 0.2, 0.9, 0.05, '#8a9296');                                                                   // side rail
      var ip = x + (i % 2 ? 2.05 : -0.1); g.line(ip, Y2, ip, Y2 + 1.9, { stroke: '#8a9296', lw: 'fine' }); g.rrect(ip - 0.1, Y2 + 1.6, 0.2, 0.3, 0.05, { fill: '#e8f4f8', stroke: INK, lw: 'hair' });
      if (g.px > 10) K.screen(g, x + 0.1, b + 0.95, 0.4, 0.3, { kind: 'graph', seed: 11 + i });
      if (i !== 2) { g.rect(x + (i === 0 ? 1.95 : -0.15), T2 - 0.35 - 1.9, 0.2, 1.9, { fill: '#9cc9c0', alpha: 0.75 }); } }
    for (i = 0; i < 3; i++) { g.line(151.6 + i * 0.8, Y2, 151.6 + i * 0.8, Y2 + 1.9, { stroke: '#8a9296', lw: 'fine' }); g.rect(151.45 + i * 0.8, Y2 + 1.6, 0.25, 0.3, { fill: '#e8f4f8', stroke: INK, lw: 'hair' }); K.screen(g, 151.7 + i * 0.8, Y2 + 1.2, 0.45, 0.35, { kind: 'graph', seed: 5 + i }); }
    // X-ray and lab
    g.rect(154.4, Y2 + 0.7, 2.0, 0.12, F('#c9ced2')); g.line(155.4, T2, 155.4, Y2 + 1.6, { stroke: '#8a9296', lw: 'fine' }); g.rect(155.1, Y2 + 1.4, 0.6, 0.35, F('#e8ecec', 'hair')); g.rect(156.8, Y2 + 0.8, 0.5, 0.9, F('#59636e', 'hair'));
    K.table(g, 157.6, Y2, 2.2, { items: 'instruments' }); g.circle(158.4, Y2 + 0.95, 0.15, F('#e8ecec', 'hair'));
    // dental: two chairs with lamps
    [161.2, 163.8].forEach(function (x) { g.rect(x, Y2, 0.25, 0.5, '#8a9296'); g.poly([x - 0.6, Y2 + 0.5, x + 0.9, Y2 + 0.5, x + 1.2, Y2 + 1.1, x + 0.8, Y2 + 0.65, x - 0.6, Y2 + 0.65], F('#3f8f9a')); g.line(x + 0.4, T2, x + 0.4, Y2 + 1.7, { stroke: '#8a9296', lw: 'fine' }); g.ellipse(x + 0.4, Y2 + 1.65, 0.22, 0.08, F('#f4f4ee', 'hair')); });
  });
  S.back({ z: -60, name: 'DC Central + services', bbox: [166, N.D2, 208, T2] }, function (g) { var i;
    // DC plates: deck plans under plexiglas
    for (i = 0; i < 4; i++) { g.rect(166.5 + i * 2.6, Y2 + 0.9, 2.4, 1.3, F('#eef2ee', 'hair')); if (g.px > 8) { g.poly([166.7 + i * 2.6, Y2 + 1.3, 168.6 + i * 2.6, Y2 + 1.2, 168.8 + i * 2.6, Y2 + 1.5, 166.7 + i * 2.6, Y2 + 1.6], { stroke: '#3a6a9a', lw: 'hair' }); g.circle(167.5 + i * 2.6, Y2 + 1.45, 0.08, '#c0282d'); } }
    N.consoles(g, 167.2, 3, 2.6, Y2, { kinds: ['lines', 'graph', 'text'], seed: 50, w: 1.2 });
    // ship's store, vending machines
    K.shelf(g, 178.4, Y2, 2.4, 2.0, { rows: 4, goods: 'boxes' }); K.shelf(g, 181.0, Y2, 2.0, 2.0, { rows: 4, goods: 'tins' }); g.rect(183.2, Y2, 1.0, 0.95, F('#8a6a4a'));
    // (upper-stage elevator 184.5-187.5)
    g.rect(187.6, Y2, 0.35, 1.8, F('#c0282d', 'hair'));
    // barber: three chairs and mirrors, hair on the deck
    [189.3, 191.6, 193.9].forEach(function (x) { g.rect(x - 0.1, Y2, 0.2, 0.45, '#8a9296'); g.rrect(x - 0.35, Y2 + 0.45, 0.7, 0.15, 0.05, F('#7a2f2a', 'hair')); g.rrect(x + 0.2, Y2 + 0.5, 0.15, 0.7, 0.05, F('#7a2f2a', 'hair')); g.rect(x - 0.5, Y2 + 1.2, 1.0, 0.8, F('#cfe6ee', 'hair')); if (g.px > 20) for (var k = 0; k < 6; k++) g.line(x - 0.4 + k * 0.13, Y2 + 0.02, x - 0.33 + k * 0.13, Y2 + 0.04, { stroke: '#4a3a2a', lw: 'hair' }); });
    // post office: counter, pigeon-holes, orange mail sacks; repair locker 5
    g.rect(196.6, Y2, 3.0, 0.95, F('#8a939a')); g.rect(196.6, Y2 + 1.2, 3.0, 0.9, F('#d8d3c4', 'hair')); if (g.px > 10) for (i = 0; i < 24; i++) g.rect(196.7 + (i % 8) * 0.37, Y2 + 1.25 + ((i / 8) | 0) * 0.28, 0.3, 0.22, XS.hash(i, 1) > 0.5 ? '#f4f0e0' : '#b9b29a');
    for (i = 0; i < 4; i++) K.sack(g, 200.2 + i * 0.7, Y2, 0.6, { color: '#e0762a' });
    g.rect(203.4, Y2, 4.3, 2.2, F('#c9ced2')); if (g.px > 8) { for (i = 0; i < 4; i++) g.circle(203.9 + i * 0.6, Y2 + 1.9, 0.15, F('#c0282d', 'hair')); for (i = 0; i < 3; i++) g.rect(203.7 + i * 0.9, Y2 + 0.3, 0.6, 1.2, F('#e8e8d8', 'hair')); g.rect(206.6, Y2, 0.9, 0.7, F('#c0282d', 'hair')); for (i = 0; i < 4; i++) g.rect(203.6, Y2 + 1.55 + i * 0.05, 3.0, 0.04, '#b8875a'); }
  });
  // DC Central status board: YOKE → ZEBRA at general quarters
  S.mid({ z: 3, name: 'DC board', bbox: [176.6, 7, 178, 7.7], minPx: 6 }, function (g) { var z = S.state.zebra > 0.95; g.rect(176.7, Y2 + 1.75, 1.2, 0.35, F(z ? '#c0282d' : '#2a3442', 'hair')); g.text(z ? 'ZEBRA' : 'YOKE', 177.3, Y2 + 1.92, { size: 0.2, fill: z ? '#ffffff' : '#e8d23a', font: 'mono', minPx: 5 }); });
  S.back({ z: -60, name: 'aft galley + mess', bbox: [208, N.D2, 264, T2] }, function (g) { var i;
    // speed line: griddle and fryers, pizza conveyor oven, main line, bakery racks
    oven(g, 208.5, Y2); oven(g, 209.6, Y2); g.rect(210.8, Y2, 0.9, 1.9, F('#c9ced2')); if (g.px > 10) for (i = 0; i < 6; i++) g.rect(210.85, Y2 + 0.2 + i * 0.28, 0.8, 0.04, '#b86a2a');
    g.rect(212, Y2, 2.4, 0.9, F('#59636e')); g.rect(212, Y2 + 0.9, 2.4, 0.06, '#2a2f38'); g.rect(214.5, Y2, 1.4, 0.95, F('#c9ced2')); g.rect(214.6, Y2 + 0.95, 0.5, 0.2, '#e8c050'); g.rect(215.3, Y2 + 0.95, 0.5, 0.2, '#e8c050');
    g.rect(216.2, Y2 + 0.6, 2.6, 0.55, F('#8a939a')); g.rect(216.4, Y2 + 0.7, 2.2, 0.35, '#e0762a'); g.rect(216.4, Y2, 0.1, 0.6, '#59636e'); g.rect(218.5, Y2, 0.1, 0.6, '#59636e');
    line(g, 219, 221.6, Y2); line(g, 223.4, 228, Y2);
    // package conveyor trunk at x 222
    g.rect(221.7, N.D3 - 0.2, 0.9, T2 - N.D3 + 0.2, F('#8a939a')); g.rect(221.8, N.D3, 0.7, T2 - N.D3 - 0.1, '#59626c');
    N.messTables(g, 234.2, 242.2, Y2, 2.5); N.messTables(g, 246.4, 262, Y2, 2.5);
    g.rect(262.2, Y2 + 1.0, 1.6, 1.0, F('#2a3442')); K.screen(g, 262.3, Y2 + 1.1, 1.4, 0.8, { kind: 'graph', seed: 9 });
    // birthday cake
    if (g.px > 12) { g.rect(248.25, Y2 + 0.78, 0.5, 0.2, F('#f4e8f0', 'hair')); g.rect(248.25, Y2 + 0.84, 0.5, 0.04, '#d84a8a'); g.line(248.5, Y2 + 0.98, 248.5, Y2 + 1.08, { stroke: '#e8c050', lw: 'fine' }); }
    N.fireStn(g, 230, Y2);
  });
  S.back({ z: -60, name: 'CPO mess + aft berthing + line store', bbox: [264, N.D2, 331, T2] }, function (g) { var i;
    for (i = 0; i < 6; i++) { var x = 265 + i * 2.5; K.chair(g, x - 0.1, Y2, { facing: 1 }); K.chair(g, x + 1.5, Y2, { facing: -1 }); K.table(g, x, Y2, 1.4, { cloth: '#f4f0e0', items: 'plates' }); }
    g.rect(279.2, Y2, 0.6, 1.4, F('#b8875a')); g.rect(279.3, Y2 + 1.4, 0.4, 0.3, F('#c9a04a', 'hair')); K.bell(g, 276.0, Y2 + 2.0, 0.15); for (i = 0; i < 3; i++) g.rect(266 + i * 4, Y2 + 1.5, 0.9, 0.6, F('#6b3f2a', 'hair'));
    g.push(); N.hullClip(g); racks(g, 280.3, 306, Y2, {}); K.shelf(g, 307, Y2, 4, 2.2, { rows: 3, goods: 'sacks' }); for (i = 0; i < 5; i++) g.ellipse(313 + i * 1.4, Y2 + 0.35, 0.65, 0.33, F('#c9b58a', 'hair')); K.shelf(g, 320.5, Y2, 3, 2.2, { rows: 3, goods: 'parts' }); g.pop();
  });

  /* moving galley details: kettle steam, dish-machine steam, package conveyor boxes */
  // r4: indoor steam as faint wisps that die well under the galley overhead (engine r3 made 'steam' opaque billows that rose into the hangar)
  S.emitter({ kind: 'wisp', x: 73, y: Y2 + 1.25, box: [3.6, 0.05], rate: 2.5, life: 2.2, vel: [0, 0.42], wind: 0.12, strands: 2, size: 0.1, spread: 0.05, color: '#e4e8e6', alpha: 0.45, minPx: 8, bbox: [70, Y2 + 1, 78, Y2 + 2.4], name: 'kettle steam' });
  S.emitter({ kind: 'wisp', x: 120, y: Y2 + 1.9, box: [2, 0.05], rate: 1.5, life: 1.6, vel: [0, 0.35], wind: 0.1, strands: 1, size: 0.08, spread: 0.04, color: '#e4e8e6', alpha: 0.45, minPx: 8, bbox: [118, Y2 + 1.7, 123, Y2 + 2.5], name: 'dish machine steam' });
  S.mid({ z: 4, name: 'package conveyor', bbox: [221.6, N.D3, 222.8, T2], minPx: 4 }, function (g, t) { for (var i = 0; i < 5; i++) { var y = N.D3 + ((t * 0.7 + i * 1.12) % (T2 - N.D3 - 0.5)); g.rect(221.85, y, 0.6, 0.06, '#8a939a'); g.rect(221.9, y + 0.06, 0.5, 0.36, F('#c9a56a', 'hair')); } });

  /* ======================= THIRD DECK ======================= */
  S.back({ z: -60, name: '3rd deck forward berthing + gym', bbox: [31, N.D3, 110, T3] }, function (g) { var i;
    racks(g, 31.3, 62, Y3, { red: true }); racks(g, 62, 82.3, Y3, {}); racks(g, 86.2, 96, Y3, { curtain: '#3a6a5a' });
    // gym: treadmills, bikes, weight rack, pull-up bar
    for (i = 0; i < 4; i++) { var x = 96.6 + i * 1.7; g.rect(x, Y3, 1.5, 0.22, F('#30343c', 'hair')); g.line(x + 0.2, Y3 + 0.22, x + 0.05, Y3 + 1.2, { stroke: '#59636e', lw: 'fine' }); g.rect(x - 0.1, Y3 + 1.15, 0.4, 0.15, F('#59636e', 'hair')); }
    for (i = 0; i < 2; i++) { var b = 103.8 + i * 1.3; g.circle(b, Y3 + 0.25, 0.25, F('#30343c', 'hair')); g.line(b, Y3 + 0.25, b - 0.2, Y3 + 0.8, { stroke: '#59636e', lw: 'fine' }); g.rect(b - 0.4, Y3 + 0.78, 0.35, 0.08, '#30343c'); }
    g.rect(106.6, Y3, 2.6, 1.0, F('#59636e')); if (g.px > 8) for (i = 0; i < 8; i++) g.rect(106.8 + i * 0.3, Y3 + 1.0, 0.12, 0.25 + (i % 3) * 0.06, '#22262e'); g.line(106.8, Y3 + 2.25, 109.0, Y3 + 2.25, { stroke: '#8a9296', lw: 'fine' });
  });
  S.back({ z: -60, name: '3rd deck midships shops', bbox: [124, N.D3, 208, T3] }, function (g) { var i;
    racks(g, 124.3, 138, Y3, {});
    // engineering offices
    for (i = 0; i < 4; i++) { K.table(g, 138.6 + i * 3.3, Y3, 1.6, { items: 'papers' }); K.screen(g, 139.0 + i * 3.3, Y3 + 0.8, 0.6, 0.4, { kind: 'text', seed: 60 + i }); K.shelf(g, 140.4 + i * 3.3, Y3, 1.2, 2.0, { rows: 4, goods: 'files' }); }
    // machine shop: lathes, mill, drill press, bar stock rack
    [153, 157.5].forEach(function (x) { g.rect(x, Y3, 2.5, 0.75, F('#4f6a7a')); g.rect(x, Y3 + 0.75, 0.6, 0.6, F('#4f6a7a')); g.rect(x + 2.1, Y3 + 0.75, 0.4, 0.4, F('#4f6a7a')); g.line(x + 0.6, Y3 + 0.95, x + 2.1, Y3 + 0.95, { stroke: '#c9ced2', lw: Math.max(1, g.px * 0.06) }); });
    g.rect(162, Y3, 1.2, 0.9, F('#4f6a7a')); g.rect(162.4, Y3 + 0.9, 0.4, 1.0, F('#4f6a7a')); g.rect(162.1, Y3 + 1.9, 1.0, 0.4, F('#4f6a7a'));
    g.rect(164.5, Y3, 0.5, 1.0, F('#4f6a7a')); g.rect(164.6, Y3 + 1.0, 0.3, 0.8, '#4f6a7a'); g.rect(164.4, Y3 + 1.8, 0.9, 0.35, F('#4f6a7a'));
    for (i = 0; i < 9; i++) g.line(167 + i * 0.1, Y3 + 0.1, 172, Y3 + 0.2 + i * 0.12, { stroke: '#8a9296', lw: 'fine' }); K.shelf(g, 173.5, Y3, 3, 2.1, { rows: 4, goods: 'parts' }); K.table(g, 177, Y3, 2.5, { items: 'tools' });
    // electrical shop with motor rewind bench
    K.table(g, 180.6, Y3, 3, { items: 'instruments' }); g.circle(182.0, Y3 + 1.1, 0.3, F('#b87333', 'hair')); K.rack(g, 186.2, Y3, 1.2, 2.0, { seed: 7 }); K.panel(g, 188.0, Y3 + 0.4, 1.4, 1.6, { seed: 8 }); K.table(g, 190, Y3, 2.6, { items: 'tools' });
    // TV studio and print shop
    g.rect(194.6, Y3, 3.4, 2.2, F('#2f5f88')); K.table(g, 195.2, Y3, 2.0, {}); g.line(199, Y3, 199.3, Y3 + 1.5, { stroke: '#30343c', lw: 'fine' }); g.rect(198.9, Y3 + 1.5, 0.8, 0.45, F('#30343c', 'hair')); K.lamp(g, 197, T3 - 0.2, { type: 'flood', on: true, cone: false });
    g.rect(202, Y3, 2.6, 1.3, F('#7d878c')); g.rect(202.2, Y3 + 1.3, 2.2, 0.3, F('#e8e8e0', 'hair')); K.shelf(g, 205, Y3, 2.6, 2.0, { rows: 4, goods: 'files' });
  });
  S.back({ z: -60, name: '3rd deck aft: chapel, brig, laundry, berthing', bbox: [208, N.D3, 331, T3] }, function (g) { var i;
    // chapel / library: shelves, computers, lectern
    K.shelf(g, 208.5, Y3, 2.6, 2.1, { rows: 5, goods: 'books' }); for (i = 0; i < 4; i++) { K.table(g, 211.6 + i * 1.4, Y3, 1.1, {}); K.screen(g, 211.8 + i * 1.4, Y3 + 0.8, 0.6, 0.4, { kind: 'text', seed: 70 + i }); } g.rect(218.6, Y3, 0.4, 1.1, F('#8a6a4a')); g.poly([218.4, Y3 + 1.1, 219.2, Y3 + 1.1, 219.1, Y3 + 1.25, 218.5, Y3 + 1.25], F('#8a6a4a', 'hair')); for (i = 0; i < 3; i++) K.bench(g, 219.6 + i * 0.85, Y3, 0.6);
    racks(g, 222.3, 237.9, Y3, {});
    // brig: two cells with bars
    g.rect(238.2, Y3, 4.0, 2.4, '#d8dcd6'); for (i = 0; i < 15; i++) g.line(238.3 + i * 0.26, Y3, 240.3 + i * 0.26, Y3 + 2.4, { stroke: '#59636e', lw: Math.max(1, g.px * 0.03) }); g.rect(240.2, Y3, 0.08, 2.4, '#59636e');
    racks(g, 246.2, 250, Y3, {});
    // laundry: washer-extractors, dryers, flatwork press, bag mountain
    for (i = 0; i < 2; i++) { g.rect(250.4 + i * 1.6, Y3, 1.5, 1.6, F('#c9ced2')); g.rect(250.4 + i * 1.6, Y3 + 1.6, 1.5, 0.15, F('#8a939a', 'hair')); }
    for (i = 0; i < 3; i++) { g.rect(253.8 + i * 1.3, Y3, 1.2, 1.7, F('#e8ecec')); g.circle(254.4 + i * 1.3, Y3 + 1.0, 0.38, F('#30343c', 'hair')); }
    g.rect(258, Y3, 3.0, 0.9, F('#8a939a')); g.ellipse(259.5, Y3 + 1.0, 1.4, 0.12, F('#b9bfc0', 'hair')); for (i = 0; i < 7; i++) K.sack(g, 261.2 + (i % 4) * 0.62, Y3 + ((i / 4) | 0) * 0.45, 0.6, { color: i % 2 ? '#3a4a6a' : '#e8e0d0' });
    g.push(); N.hullClip(g); racks(g, 264.3, 292, Y3, {}); K.shelf(g, 292.5, Y3, 4, 2.2, { rows: 4, goods: 'boxes' }); K.shelf(g, 297, Y3, 4, 2.2, { rows: 4, goods: 'crates' }); K.shelf(g, 301.5, Y3, 4, 2.2, { rows: 4, goods: 'mixed' }); g.pop();
  });
  // washer drums spinning, lathe swarf, dryer tumbling
  S.mid({ z: 4, name: 'laundry drums', bbox: [250, N.D3, 258, 4.5], minPx: 4 }, function (g, t) { var i; for (i = 0; i < 2; i++) { var cx = 251.15 + i * 1.6, cy = Y3 + 0.85; g.circle(cx, cy, 0.5, F('#59636e', 'hair')); g.circle(cx, cy, 0.42, '#cfe6ee'); for (var k = 0; k < 3; k++) { var a = t * 6 + k * 2.1 + i; g.circle(cx + cos(a) * 0.25, cy + sin(a) * 0.25, 0.11, '#ffffff'); } }
    for (i = 0; i < 3; i++) { var a2 = t * 2.6 + i; g.circle(254.4 + i * 1.3 + cos(a2) * 0.2, Y3 + 1.0 + sin(a2) * 0.2, 0.12, ['#3a4a6a', '#c0282d', '#e8e0d0'][i]); } });
  S.mid({ z: 4, name: 'lathe', bbox: [152, N.D3, 161, 4], minPx: 8 }, function (g, t) { var x = 153.6 + 0.9 * XS.pingpong(t, 14); g.rect(x, Y3 + 0.85, 0.3, 0.25, F('#c9ced2', 'hair')); for (var i = 0; i < 4; i++) { var a = t * 9 + i * 1.6; g.line(153.6, Y3 + 0.95 + sin(a) * 0.08, 155.1, Y3 + 0.95 - sin(a) * 0.08, { stroke: '#e8e8e0', lw: 'hair' }); } g.arc(x + 0.2, Y3 + 0.75, 0.12, 0, PI * 1.6, { stroke: '#c9a04a', lw: 'hair' }); });

  /* watertight doors on the 2nd and 3rd deck bulkheads: open normally, shut and dogged at Zebra */
  var DOORS = []; N.BH.forEach(function (x) { if (x > 22 && x < 318 && [110, 124].indexOf(x) < 0) { DOORS.push([x, Y2]); if (x > 31) DOORS.push([x, Y3]); } });
  S.mid({ z: 70, name: 'watertight doors', bbox: [22, N.D3, 318, N.HD], minPx: 5 }, function (g) { var z = S.state.zebra; if (z < 0.02) return;
    DOORS.forEach(function (d, i) { var f = cl(z * 1.6 - (d[0] / 330) * 0.6, 0, 1); if (f <= 0) return; g.push(); g.translate(d[0], d[1]); g.scale(f, 1); g.rrect(-0.33, 0.25, 0.66, 1.68, 0.2, F('#b9c2c2', 'fine')); g.pop(); if (f >= 1 && g.px > 18) N.wtDoor(g, d[0], d[1] - 0.07); }); });

  /* ======================= PEOPLE ======================= */
  var R = N.RACK;
  N.crew([
    // Z20 forward berthing
    ['T', 24.0, Y2 + R[0], 'sleep', 1, 'Off watch', 'Asleep: about 60 to 200 sailors share each berthing compartment.'], ['T', 30.2, Y2 + R[2], 'sleep', -1, 'Off watch'], ['S', 41.3, Y2 + R[1], 'sit+write', 1, 'Sailor', 'Writing a letter home in his rack, curtain half drawn.'],
    ['T', 57.2, Y2, 'sit+type', 1, 'Off watch', 'Playing a video game in the berthing lounge.'], ['T', 58.4, Y2, 'sit', 1, 'Off watch'], ['S', 60.3, Y2, 'lean', -1, 'Off watch'],
    ['S', 62.9, Y2, 'reach', 1, 'Sailor', 'Shaving at the stainless sink.'], ['S', 64.7, Y2, 'reach', 1, 'Sailor'], ['S', 52.0, Y2, 'stand', 1, 'Sailor', 'Folding laundry quietly: half the compartment is on red light for day sleepers.'], ['S', 36.5, Y2, 'mop', 1, 'Compartment cleaner', 'Swabbing the deck between rack rows.', { minPx: 0, at: function (t) { return [36.5 + 0.9 * Math.sin(t * 0.27 + 1), Y2]; }, facing: function (t) { return Math.cos(t * 0.27 + 1) >= 0 ? 1 : -1; } }],
    // Z21 galley and mess
    ['C', 71.8, Y2, 'stir', 1, 'Culinary specialist', 'Stirring a 300-litre steam kettle of soup.'], ['C', 74.2, Y2, 'stir', 1, 'Culinary specialist'], ['C', 77.0, Y2, 'stir', 1, 'Culinary specialist', 'Flipping eggs on the 2.4 m griddle.'], ['C', 79.7, Y2, 'reach', -1, 'Baker', 'Loading trays of rolls into the convection oven.'],
    ['C', 87.4, Y2, 'carryStand', -1, 'Culinary specialist', 'Bringing a case of milk out of the walk-in reefer.'], ['C', 92.6, Y2, 'stand', 1, 'Food service attendant', 'Serving on the line.'], ['C', 93.6, Y2, 'stand', 1, 'Food service attendant'],
    ['S', 119.5, Y2, 'scrub', 1, 'Food service attendant', 'Racking trays into the conveyor dish machine.'], ['S', 121.2, Y2, 'scrub', 1, 'Food service attendant'], ['K', 94.6, Y2, 'guard', 1, 'Master-at-arms', 'Keeps the chow line moving, and holds it when bombs cross the ordnance lane.'],
    ['S', 104.0, Y2, 'sweep', 1, 'Sweeper']
  ]);
  // diners at the forward mess tables
  // diners: mostly bare-headed in coveralls or PT kit; the odd flight-deck jersey, cranial off (on the table)
  N.diner = function (r, x, f, note) { var k = r() < 0.14 ? r.pick(['G', 'B', 'Y', 'P', 'R']) : r.pick(['S', 'S', 'S', 'T', 'S', 'F', 'K', 'S']), sd = (r() * 1e5) | 0;
    return [k, x, Y2, f > 0 || r() > 0.5 ? 'sit+eat' : 'sit+drink', f, 'Diner', note || (/[GBYPR]/.test(k) ? 'Straight off the flight deck: cranial on the table, twenty minutes for chow.' : null), { costume: N.cos(k, sd, { hat: 'none' }) }]; };
  (function () { var r = XS.rand(88), rows = []; for (var x = 95.2; x + 1.2 <= 117.5; x += 2.5) { if (x > 107.5 && x < 110) continue; rows.push(N.diner(r, x - 0.25, 1)); if (r() > 0.35) rows.push(N.diner(r, x + 1.45, -1)); } N.crew(rows); })();
  N.crew([
    // Z22 medical
    ['M', 125.0, Y2, 'sit', 1, 'Patient', 'Waiting at sick call with a wrapped hand.'], ['T', 125.75, Y2, 'sit', 1, 'Patient'], ['S', 127.25, Y2, 'sit+read', 1, 'Patient'], ['M', 131.2, Y2, 'stand', -1, "Pharmacy technician", 'Counting pills behind the pharmacy window.'],
    ['M', 135.0, Y2, 'mop', 1, 'Hospital corpsman', 'Cleaning the empty operating room after this morning\'s appendix.'], ['M', 139.8, Y2, 'inspect', 1, 'Doctor', 'Setting a forearm cast on a sailor who slipped on a ladder.', { costume: XS.costume.doctor(7) }], ['T', 140.6, Y2, 'sit', -1, 'Patient'],
    ['Q', 143.3, Y2 + 0.78, 'sleep', -1, 'Patient', 'Recovering in the ward after an appendectomy.'], ['Q', 147.8, Y2 + 0.78, 'sleep', -1, 'Patient', 'Sprained knee from a ladder slip; resting it up on a pillow.'], ['Q', 145.55, Y2 + 0.78, 'sleep', -1, 'Patient', 'Fever: kept in sick bay so the berthing compartment does not catch it.'], ['M', 150.0, Y2, 'write', 1, 'Hospital corpsman', 'Taking blood pressures on the ward round.'], ['M', 152.6, Y2, 'inspect', -1, 'ICU nurse'],
    ['M', 158.4, Y2, 'inspect', 1, 'Lab technician', 'Spinning blood samples in the centrifuge.'], ['T', 161.3, Y2 + 0.2, 'sleep', 1, 'Dental patient'], ['M', 162.3, Y2, 'inspect', -1, 'Dentist', 'A filling, at sea, at 25 knots.'], ['M', 164.6, Y2, 'stand', -1, 'Dental technician'],
    // Z23 DC Central + services
    ['K', 168.6, Y2, 'point', -1, 'Damage control assistant', 'Watches the deck plans: fire, flooding, list, and the condition of every watertight fitting.'], ['E', 170.6, Y2, 'phone', -1, 'DC phone talker'], ['E', 173.2, Y2, 'phone', -1, 'DC phone talker'], ['E', 175.3, Y2, 'sit+type', -1, 'Firemain operator'], ['S', 177.4, Y2, 'write', 1, 'DC plotter', 'Marks the plates in grease pencil, writing backwards from behind.'],
    ['S', 182.5, Y2, 'stand', -1, 'Store clerk'], ['T', 180.5, Y2, 'stand', 1, 'Customer'], ['S', 179.6, Y2, 'stand', 1, 'Customer'], ['G', 178.8, Y2, 'stand', 1, 'Customer'],
    ['T', 189.3, Y2, 'sit', 1, 'Customer', 'Getting a regulation haircut.'], ['S', 190.0, Y2, 'stir', -1, 'Barber', 'Clippers buzzing: a haircut every ten minutes.'], ['B', 191.6, Y2, 'sit', 1, 'Customer'], ['S', 192.3, Y2, 'stir', -1, 'Barber'], ['S', 195.4, Y2, 'read', -1, 'Waiting customer'],
    ['S', 197.4, Y2, 'stand', 1, 'Postal clerk', 'Sorting letters into pigeon-holes by division.'], ['S', 199.6, Y2, 'carryStand', -1, 'Postal clerk'],
    // Z24 aft galley and mess
    ['C', 208.9, Y2, 'reach', 1, 'Baker', 'Night-shift bread, ten thousand rolls a day.'], ['C', 212.6, Y2, 'stir', 1, 'Culinary specialist', 'Burgers on the speed line.'], ['C', 214.9, Y2, 'stir', 1, 'Culinary specialist', 'Fries out of the fryer.'], ['C', 217.4, Y2, 'reach', 1, 'Culinary specialist', 'Feeding pizzas into the conveyor oven.'],
    ['C', 220.2, Y2, 'stand', 1, 'Food service attendant'], ['C', 225.0, Y2, 'stand', 1, 'Food service attendant'], ['C', 226.6, Y2, 'stand', 1, 'Food service attendant'], ['S', 222.9, Y2, 'carryStand', 1, 'Working party', 'Unloading the package conveyor from the storerooms below.'], ['K', 229.4, Y2, 'guard', 1, 'Master-at-arms'],
    // Z25 CPO mess and aft berthing
    ['K', 264.9, Y2, 'sit+drink', 1, 'Chief petty officer', 'Coffee from the urn that is never empty.'], ['K', 266.5, Y2, 'sit+eat', -1, 'Chief petty officer'], ['K', 267.4, Y2, 'sit+drink', 1, 'Master chief', 'Pegging a cribbage hand.'], ['K', 269.0, Y2, 'sit', -1, 'Chief petty officer'], ['K', 272.4, Y2, 'sit+read', 1, 'Chief petty officer'], ['K', 277.0, Y2, 'stand', 1, 'Chief petty officer'],
    ['T', 283.0, Y2 + R[0], 'sleep', 1, 'Off watch'], ['T', 291.4, Y2 + R[2], 'sleep', -1, 'Off watch'], ['S', 298.0, Y2, 'stand', 1, 'Sailor'], ['S', 312.0, Y2, 'inspect', 1, "Boatswain's mate", 'Checking mooring lines in the line store.']
  ]);
  (function () { var r = XS.rand(89), rows = []; [[234.2, 242.2], [246.4, 262]].forEach(function (s) { for (var x = s[0]; x + 1.2 <= s[1]; x += 2.5) { if (r() > 0.25) rows.push(N.diner(r, x - 0.25, 1)); if (r() > 0.4) rows.push(N.diner(r, x + 1.45, -1, x > 248 && x < 250 ? 'Birthday cake at this table.' : null)); } }); N.crew(rows); })();
  N.crew([
    // 3rd deck
    ['T', 33.6, Y3 + R[1], 'sleep', 1, 'Off watch'], ['T', 44.0, Y3 + R[0], 'sleep', -1, 'Off watch'], ['T', 52.1, Y3 + R[2], 'sleep', 1, 'Off watch'], ['T', 66.0, Y3 + R[0], 'sleep', 1, 'Off watch'], ['S', 72.0, Y3, 'stand', 1, 'Sailor', 'Pulling on coveralls for the night shift.'], ['T', 79.0, Y3 + R[1], 'sit+read', -1, 'Off watch', 'Reading by the rack light.'],
    ['T', 97.2, Y3 + 0.22, function (t) { return { pose: 'run', u: t * 2.6 }; }, 1, 'Off watch', 'On the treadmill: four miles in a ship that never stops.'], ['T', 98.9, Y3 + 0.22, function (t) { return { pose: 'run', u: t * 2.6 }; }, 1, 'Off watch'], ['T', 103.8, Y3, 'sit', 1, 'Off watch', 'On the exercise bike.'], ['T', 107.5, Y3, 'lever', 1, 'Off watch', 'Lifting weights at the rack.'], ['T', 108.6, Y3, 'hang', 1, 'Off watch'],
    ['T', 128.0, Y3 + R[0], 'sleep', 1, 'Off watch'], ['K', 139.4, Y3, 'sit+type', 1, 'Engineering officer'], ['S', 142.7, Y3, 'sit+write', 1, 'Engineering yeoman'], ['K', 146.0, Y3, 'phone', 1, 'Reactor department chief'],
    ['S', 155.8, Y3, 'turn', -1, 'Machinery repairman', 'Turning a pump shaft on the lathe; swarf curls off the tool.'], ['S', 160.4, Y3, 'turn', -1, 'Machinery repairman'], ['S', 163.6, Y3, 'inspect', 1, 'Machinery repairman'], ['S', 178.0, Y3, 'hammer', 1, 'Hull technician'],
    ['S', 181.4, Y3, 'turn', 1, 'Electrician', 'Rewinding a motor coil.'], ['S', 191.2, Y3, 'inspect', 1, 'Electrician'],
    ['S', 196.2, Y3, 'sit+drink', 1, 'Broadcast journalist', 'Reading the ship\'s news on the closed-circuit TV studio set.'], ['S', 199.6, Y3, 'photo', -1, 'Camera operator'], ['S', 203.3, Y3, 'inspect', 1, 'Print shop operator'],
    ['S', 212.0, Y3, 'sit+type', 1, 'Sailor', 'Emailing home from the library computers.'], ['T', 214.8, Y3, 'sit+read', 1, 'Sailor'], ['K', 218.0, Y3, 'read', 1, 'Chaplain'],
    ['T', 226.0, Y3 + R[0], 'sleep', 1, 'Off watch'], ['T', 235.2, Y3 + R[2], 'sleep', -1, 'Off watch'], ['K', 247.4, Y3, 'guard', -1, 'Brig guard', 'Both cells are empty today.'],
    ['S', 251.4, Y3, 'reach', 1, 'Ship\'s serviceman', 'Loading a washer-extractor: the laundry washes about 2,000 kg a day (approx).'], ['S', 257.2, Y3, 'lever', 1, 'Ship\'s serviceman', 'Working the flatwork press.'], ['S', 260.6, Y3, 'carryStand', -1, 'Ship\'s serviceman'],
    ['T', 270.0, Y3 + R[1], 'sleep', 1, 'Off watch'], ['T', 280.0, Y3 + R[0], 'sleep', -1, 'Off watch'], ['S', 295.0, Y3, 'reach', 1, 'Storekeeper', 'Finding a spare part by its stock number.']
  ]);
});
