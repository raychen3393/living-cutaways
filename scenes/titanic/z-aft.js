/* TITANIC part — aft of the machinery (Z17, Z18, Z33, Z36 and the after ends of D–G decks): cold stores, stores, after peak,
   second- and third-class cabins aft, second-class dining saloon and stair/lift stack, third-class general room, steering gear,
   aft well deck, poop and docking bridge. */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, Cs = XS.costume, P = T.P, W = T.W, CO = T.CO, sin = Math.sin;

  /* ================= Z17 refrigerated rooms and stores above the shaft tunnels ================= */
  var COLD = [['BEEF', 0], ['MUTTON', 1], ['POULTRY & GAME', 2], ['FISH', 3], ['ICE', 4]], COLD2 = [['DAIRY', 5], ['FRUIT', 6], ['VEGETABLES', 7], ['FLOWERS', 8], ['WINES', 9]];
  function coldRow(g, list, y, h) {
    list.forEach(function (rm, i) { var x = 214.5 + i * 3.24, w = 3.0, k = rm[1], j;
      g.rect(x, y, w, h, { fill: k === 9 ? '#b9a88a' : '#dfe9ec' }); g.rect(x, y, w, 0.06, { fill: '#8a8f98' });
      if (g.px > 5) { var c = g.ctx; c.beginPath(); for (j = 0; j < 7; j++) { c.moveTo(x + 0.2 + j * 0.42, y + h - 0.12); c.lineTo(x + 0.2 + j * 0.42 + 0.3, y + h - 0.12); } g.paint({ stroke: '#ffffff', lw: 2.2 }); }       // frosted brine grid
      if (g.px > 7) {
        if (k === 0) for (j = 0; j < 4; j++) { g.line(x + 0.5 + j * 0.66, y + h - 0.12, x + 0.5 + j * 0.66, y + h - 0.35, { stroke: INK, lw: 'hair' }); g.path(function (c) { var xx = x + 0.5 + j * 0.66; c.moveTo(xx - 0.2, y + h - 0.35); c.quadraticCurveTo(xx - 0.32, y + h - 1.2, xx - 0.1, y + h - 1.9); c.lineTo(xx + 0.12, y + h - 1.9); c.quadraticCurveTo(xx + 0.3, y + h - 1.1, xx + 0.2, y + h - 0.35); c.closePath(); }, { fill: '#a23a3a', stroke: INK, lw: 'fine' }); g.line(x + 0.5 + j * 0.66, y + h - 0.5, x + 0.5 + j * 0.66, y + h - 1.7, { stroke: '#f2d6c8', lw: 'fine' }); }
        else if (k === 1) for (j = 0; j < 5; j++) g.ellipse(x + 0.4 + j * 0.55, y + h - 1.0, 0.17, 0.5, { fill: '#c06a5a', stroke: INK, lw: 'fine' });
        else if (k === 2) { for (j = 0; j < 8; j++) g.ellipse(x + 0.3 + j * 0.34, y + h - 0.7, 0.1, 0.2, { fill: j % 2 ? '#d9b48a' : '#8a6a4a', stroke: INK, lw: 'hair' }); K.crate(g, x + 0.3, y, 1.0, 0.6, {}); K.crate(g, x + 1.5, y, 1.1, 0.8, {}); }
        else if (k === 3) { for (j = 0; j < 3; j++) K.crate(g, x + 0.2 + j * 0.9, y, 0.8, 0.45, { color: '#b9c9d6' }); K.sack(g, x + 0.4, y + 0.45, 0.6, { n: 2, color: '#8a9aa6' }); }
        else if (k === 4) { for (j = 0; j < 8; j++) g.rect(x + 0.2 + (j % 4) * 0.66, y + Math.floor(j / 4) * 0.55, 0.6, 0.5, { fill: '#cfeaf2', stroke: '#8fbccc', lw: 'fine' }); }
        else if (k === 5) { K.shelf(g, x + 0.15, y, 1.3, h - 0.5, { goods: 'jars', rows: 3 }); for (j = 0; j < 3; j++) K.crate(g, x + 1.6, y + j * 0.42, 1.1, 0.4, { label: 'EGGS' }); }
        else if (k === 6) { for (j = 0; j < 6; j++) K.crate(g, x + 0.2 + (j % 3) * 0.9, y + Math.floor(j / 3) * 0.6, 0.85, 0.55, { color: j % 2 ? '#d99a3a' : '#c9a66a' }); }
        else if (k === 7) { K.sack(g, x + 0.2, y, 0.7, { n: 9, per: 3 }); K.barrel(g, x + 2.5, y, 0.9, {}); }
        else if (k === 8) { for (j = 0; j < 4; j++) { g.rect(x + 0.3 + j * 0.65, y, 0.5, 0.3, { fill: '#e9e4d6', stroke: INK, lw: 'fine' }); g.circle(x + 0.45 + j * 0.65, y + 0.45, 0.14, ['#d9627a', '#f2d24a', '#f4f1e4', '#b85ac9'][j]); g.circle(x + 0.65 + j * 0.65, y + 0.42, 0.11, ['#f4f1e4', '#d9627a', '#f2a24a', '#f2d24a'][j]); } }
        else { K.shelf(g, x + 0.1, y, 2.8, h - 0.4, { goods: 'bottles', rows: 4 }); }
        // enamel name plate over the door, clear of the contents
        var pw = Math.min(w - 0.4, 0.3 + rm[0].length * 0.1); g.rect(x + w / 2 - pw / 2, y + h - 0.36, pw, 0.26, { fill: '#f4f1e4', stroke: '#3a5a6a', lw: 'fine' });
        g.text(rm[0], x + w / 2, y + h - 0.23, { size: 0.15, fill: '#1f3a4a', align: 'center', minPx: 5, fit: pw - 0.08, weight: 600 }); }
    });
  }
  S.back({ z: -60, name: 'cold rooms orlop', bbox: [214.2, -4.4, 248.2, -1.9] }, function (g) {
    g.rect(214.35, DK.orlop, 16.3, 2.24, { fill: '#e6dcb8' }); coldRow(g, COLD, DK.orlop, 2.24);
    g.rect(230.82, DK.orlop, 17.2, 2.24, { fill: '#b9a88a' }); if (g.px > 6) { K.shelf(g, 231.2, DK.orlop, 3.4, 1.9, { goods: 'sacks', rows: 3 }); K.shelf(g, 235, DK.orlop, 3.4, 1.9, { goods: 'tins', rows: 4 }); K.barrel(g, 239.4, DK.orlop, 0.95, {}); K.barrel(g, 240.4, DK.orlop, 0.95, {}); K.sack(g, 241.5, DK.orlop, 0.8, { n: 9, per: 3 }); K.shelf(g, 244.4, DK.orlop, 3.2, 1.9, { goods: 'crates', rows: 3 }); }
    T.lampRow(g, 231.5, 247.5, -2.35, 4);
  });
  S.front({ z: 11, name: 'cork insulation', bbox: [214.2, -4.4, 231, 1.2] }, function (g) {
    for (var i = 1; i < 5; i++) { var x = 214.5 + i * 3.24 - 0.24; g.rect(x, DK.orlop, 0.24, 2.1, { cut: 'insulation', lw: 'fine' }); g.rect(x, Y('G', x), 0.24, 2.25, { cut: 'insulation', lw: 'fine' }); }
  });
  T.item(S, { x0: 214.3, x1: 248.1, y0: -1.85, y1: 0.45, name: 'cold rooms G' }, function (g) {
    g.rect(214.35, -1.85, 16.3, 2.23, { fill: '#e6dcb8' }); coldRow(g, COLD2, -1.85, 2.2);
    T.rm(g, 230.82, 248, 'G', 'F', '#c9c0a8', '#6f5a48'); if (g.px > 6) { K.shelf(g, 231.2, -1.85, 4, 1.9, { goods: 'boxes', rows: 4 }); K.shelf(g, 236, -1.85, 4, 1.9, { goods: 'jars', rows: 4 }); K.sack(g, 241, -1.85, 0.8, { n: 12, per: 4 }); K.barrel(g, 245, -1.85, 0.95, {}); K.barrel(g, 246, -1.85, 0.95, {}); }
    T.lampRow(g, 231.5, 247.5, 0.05, 4);
  });
  S.back({ z: -60, name: 'after peak', bbox: [248, -9.2, 259.2, -0.5] }, function (g) {
    g.poly([248.2, -8.2, 251, -7.6, 254.05, -6.2, 254.05, -4.1, 255.7, -3.25, 258.5, -3.25, 258.8, -1.0, 248.2, -1.0], { fill: C.redlead }); g.poly([248.2, -8.2, 251, -7.6, 254.05, -6.2, 254.05, -4.1, 255.7, -3.6, 248.2, -3.6], { fill: '#5f8a6a' });
    g.text('AFTER PEAK TANK', 252.4, -2.2, { size: 0.3, fill: '#e6f2e8', align: 'center', minPx: 6 });
  });
  P('orlop', 216.3, Cs.cook(401, { garment: 'apron', garmentColor: '#8fa6c9', hat: 'cap' }), 'reach', { role: 'Butcher', note: 'Lifting a saddle of mutton off its hook for tonight\'s first-class dinner.', facing: 1 });
  P('orlop', 219.3, Cs.cook(402, { garment: 'apron', garmentColor: '#8fa6c9', hat: 'cap' }), 'stand', { role: 'Butcher', carry: 'sack', carryColor: '#a23a3a', note: 'Shouldering a side of beef.' });
  P('orlop', 233, CO.greaser(403), 'inspect', { role: 'Storekeeper', note: 'Issuing dry stores: 10,000 lb of sugar and 250 barrels of flour came aboard.', prop: 'clipboard' });
  P('G', 236.6, CO.greaser(404), 'reach', { role: 'Storekeeper' }); P('G', 228.6, Cs.steward(405), 'stand', { role: 'Wine steward', carry: 'basket', note: 'Fetching claret and hock for dinner.' }); P('G', 222, Cs.cook(406, { build: 0.85, hat: 'cap' }), 'stand', { role: 'Baker\'s boy', carry: 'box' });
  T.W('tank', [217, 244.5], CO.greaser(408, { hat: 'none' }), { role: 'Greaser', note: 'His mate on the round: a lamp and an oil can, feeling each bearing cap with the flat of his hand.', prop: 'lantern', speed: 0.7, offset: 18, stops: [{ i: 1, dur: 7, pose: 'inspect' }] });
  T.W('tank', [216, 246.5], CO.greaser(407), { role: 'Greaser', note: 'Walks the shaft tunnel feeling every bearing for heat and topping up the oil wells.', prop: 'tool', speed: 0.8, stops: [{ i: 0, dur: 5, pose: 'crouch+inspect' }, { i: 1, dur: 6, pose: 'crouch+inspect' }] }).forEach;

  /* ================= cabins aft on G, F, E, D; engineers' mess ================= */
  T.item(S, { x0: 195, x1: 214.3, y0: -1.85, y1: 0.45, name: 'G cabins aft' }, function (g) { T.cabins(g, 195.2, 214.2, 'G', 3, 51); T.lampRow(g, 196, 214, 0.1, 3.4); });
  T.item(S, { x0: 177.7, x1: 259, y0: 0.58, y1: 3.0, name: 'F deck aft' }, function (g) {
    T.rm(g, 177.78, 178, 'F', 'E', C.panel); T.rm(g, 184, 190, 'F', 'E', '#e2d8c0', '#6f5a48', { dado: C.oak });
    K.table(g, 185.0, 0.58, 3.4, { cloth: true, items: 'food' }); K.bench(g, 185.1, 0.58, 3.2); if (g.px > 7) { K.shelf(g, 188.7, 0.58, 1.1, 1.9, { goods: 'bottles', rows: 3 }); K.clock(g, 186.7, 2.55, 0.16); }
    T.cabins(g, 190, 201.6, 'F', 2, 52); T.rm(g, 201.6, 206, 'F', 'E', C.oak, '#8d2f37', { panel: 0.5 }); T.cabins(g, 206, 215, 'F', 2, 53); T.cabins(g, 215, 248, 'F', 3, 54); T.rm(g, 248.2, 259, 'F', 'E', '#b9b4a6');
    if (g.px > 6) { K.shelf(g, 249, 0.58, 3, 2, { goods: 'sacks', rows: 3 }); K.shelf(g, 253, 0.58, 3, 2, { goods: 'boxes', rows: 4 }); }
    T.lampRow(g, 185, 258, 2.75, 3.6);
  });
  T.item(S, { x0: 184, x1: 259, y0: 3.17, y1: 5.75, name: 'E deck aft' }, function (g) { T.cabins(g, 184, 201.6, 'E', 2, 55); T.rm(g, 203.6, 206, 'E', 'D', C.oak, '#8d2f37', { panel: 0.5 }); T.cabins(g, 206, 215, 'E', 2, 56); T.cabins(g, 215, 250, 'E', 3, 57); T.rm(g, 250, 259, 'E', 'D', '#b9b4a6'); if (g.px > 6) K.shelf(g, 251, 3.17, 6, 2.1, { goods: 'mixed', rows: 4 }); T.lampRow(g, 185, 258, 5.4, 3.6); });
  T.item(S, { x0: 184, x1: 259.1, y0: 5.92, y1: 9.0, name: 'D deck aft' }, function (g) {
    // second-class dining saloon: oak panelling, long tables, fixed swivel chairs in crimson leather
    T.rm(g, 184.1, 201.6, 'D', 'C', C.oak, '#7a6a52', { panel: 1.1, dado: '#9a6f3f', dadoH: 1.1 });
    for (var x = 186.6; x < 199; x += 4.4) { K.table(g, x, 5.92, 3.2, { cloth: true, items: 'plates' }); if (g.px > 7) for (var k = 0; k < 4; k++) { var cx = x + 0.4 + k * 0.8; g.rect(cx - 0.03, 5.92, 0.06, 0.42, { fill: '#3a2a24' }); g.rrect(cx - 0.2, 6.34, 0.4, 0.1, 0.04, { fill: '#8d2f37', stroke: INK, lw: 'hair' }); g.rrect(cx - 0.22, 6.44, 0.08, 0.45, 0.03, { fill: '#6B2F23', stroke: INK, lw: 'hair' }); } }
    if (g.px > 6) { g.rect(184.4, 5.92, 1.5, 1.25, { fill: '#4a2f23', stroke: INK, lw: 'fine' }); g.rect(184.45, 6.75, 1.4, 0.08, '#f4f1e4'); [188, 192.4, 196.8].forEach(function (xx) { K.window(g, xx + 1.2, 7.3, 0.5, 0.5, { type: 'porthole', frame: 'brass' }); }); K.shelf(g, 199.7, 5.92, 1.6, 1.1, { goods: 'bottles', rows: 2 }); }
    T.rm(g, 203.6, 206, 'D', 'C', C.oak, '#8d2f37', { panel: 0.5 }); T.cabins(g, 206, 220, 'D', 2, 58); T.cabins(g, 220, 250, 'D', 3, 59); T.rm(g, 250, 259.05, 'D', 'C', '#b9b4a6'); if (g.px > 6) K.shelf(g, 251, 5.92, 6, 2.3, { goods: 'crates', rows: 4 });
    T.lampRow(g, 185, 258, 8.6, 3.6);
  });
  /* second-class stair and lift stack (F deck to the boat deck) */
  S.back({ z: -45, name: '2nd class lift trunk', bbox: [201.4, 0.8, 206.2, 20.8] }, function (g) {
    var s0 = T.s(203); g.rect(201.6, DK.F + s0, 2.0, 19.3, { fill: '#3b3a45' }); g.rect(202.5, DK.F + s0, 0.05, 19.3, { fill: '#55585f' });
    g.rect(201.3, DK.boat + s0 + 2.5, 2.6, 0.25, { fill: C.white, stroke: INK, lw: 'fine' });
    T.S2.decks.forEach(function (d, i) { if (i === T.S2.decks.length - 1) return; var y0 = DK[d] + s0, y1 = DK[T.S2.decks[i + 1]] + s0, ym = (y0 + y1) / 2;
      g.rect(203.65, y0, 2.3, y1 - y0 - 0.2, { fill: C.oak }); K.stairs(g, T.S2.x0, y0, T.S2.x1, ym, { color: 'oak', rail: { h: 0.9, color: 'oak', rails: 1, posts: 0.8 } }); K.stairs(g, T.S2.x1, ym, T.S2.x0, y1, { color: 'oak', rail: { h: 0.9, color: 'oak', rails: 1, posts: 0.8 } }); g.rect(T.S2.x1 - 0.1, ym - 0.1, 0.5, 0.1, { fill: '#8d2f37', stroke: INK, lw: 'hair' }); });
  });
  S.front({ z: 14, name: '2nd lift trunk walls', bbox: [201.4, 3, 204, 21] }, function (g) { var s0 = T.s(203); T.S2.decks.forEach(function (d, i) { if (!i) return; var y = DK[d] + s0; g.rect(201.55, y - 0.75, 0.1, 0.75, { fill: C.steel }); g.rect(203.55, y - 0.75, 0.1, 0.75, { fill: C.steel }); }); g.rect(201.55, DK.boat + s0 + 2.3, 2.1, 0.12, { fill: C.steel }); });

  /* ================= Z18 C deck under the poop: general room, steering gear; aft well; poop ================= */
  T.item(S, { x0: 234.5, x1: 263.2, y0: 9.12, y1: 11.7, name: 'general room + steering' }, function (g) {
    T.rm(g, 234.6, 236, 'C', 'B', C.third, C.thirdFloor); T.rm(g, 236, 251, 'C', 'B', C.third, C.thirdFloor, { panel: 1.0 }); T.rm(g, 251, 263, 'C', 'B', C.mach, '#4a4a56');
    g.rect(250.96, 9.12, 0.08, 2.54, { fill: '#d8d2c2', stroke: INK, lw: 'hair' });
    // teak slatted benches and tables, piano, posters
    g.rect(238.0, 9.12, 1.4, 1.2, { fill: '#3a2a24', stroke: INK, lw: 'fine' }); g.rect(238.0, 9.9, 1.5, 0.1, { fill: '#f4f1e4', stroke: INK, lw: 'hair' });
    [240.6, 244.2, 247.6].forEach(function (x) { K.bench(g, x - 0.1, 9.12, 2.2, { back: true, color: 'teak' }); K.table(g, x + 0.3, 9.12, 1.4, { color: 'teak', h: 0.72 }); });
    if (g.px > 8) { [[241, '#c9d6e2'], [245.5, '#e2d6c9'], [249, '#d6e2c9']].forEach(function (p) { g.rect(p[0], 10.5, 0.6, 0.8, { fill: p[1], stroke: INK, lw: 'fine' }); }); [237, 243, 246.8].forEach(function (x) { K.window(g, x, 10.5, 0.45, 0.45, { type: 'porthole', frame: 'brass' }); }); }
    // steering flat: rudder head, toothed quadrant, two three-cylinder engines
    g.rect(258.9, 9.12, 1.2, 0.6, { fill: '#55685c', stroke: INK, lw: 'obj' }); g.rect(254.0, 9.12, 0.5, 0.8, { fill: '#55685c', stroke: INK, lw: 'fine' });
    [252.3, 261.0].forEach(function (x, i) { g.rect(x, 9.12, 1.7, 0.3, { fill: '#55685c', stroke: INK, lw: 'fine' }); [0, 1, 2].forEach(function (k) { g.rect(x + 0.1 + k * 0.52, 9.42, 0.44, 1.0, { fill: C.enamel, stroke: INK, lw: 'fine' }); }); if (g.px > 20 && i) g.text('STAND BY', x + 0.85, 10.6, { size: 0.12, fill: '#c2332b', align: 'center' }); });
    T.lampRow(g, 237, 262, 11.4, 3.6);
  });
  /* rudder stock: from the rudder head up through the counter (shown through the poché) into the steering flat */
  S.front({ z: 31, name: 'rudder stock', bbox: [259, 0.5, 260, 12.2] }, function (g) {
    var top = 8.95 + T.s(259.5); g.rect(259.25, 0.9, 0.5, top - 0.9, { fill: '#7d8490', stroke: INK, lw: 'fine' }); g.light(259.27, 0.9, 0.12, top - 0.9, 0.25);
    if (g.px > 6) { g.rect(259.1, 0.9, 0.8, 0.35, { fill: '#5a606c', stroke: INK, lw: 'hair' }); g.rect(259.1, 8.6 + T.s(259.5), 0.8, 0.5, { fill: '#5a606c', stroke: INK, lw: 'hair' }); }
    if (g.px > 14) g.text('rudder stock', 259.5, 5.2, { size: 0.26, fill: '#e8e0c8', align: 'center', rot: Math.PI / 2, minPx: 6, halo: '#1B1D24' });
  });
  /* the quadrant, seen side-on: a tiller arm keyed to the stock, buffer springs, and a toothed sector driven by the pinion of the engine in gear */
  S.mid({ z: 6, name: 'steering quadrant', minPx: 5, bbox: [252, 8.9, 261, 12.4] }, function (g, t) {
    var s0 = T.s(256), ang = S.state.rud * 14, y = 10.05 + s0, xs = 259.5, L = 4.1, xe = xs - L * Math.cos(ang), c = g.ctx, x;
    g.rect(259.25, 9.0 + T.s(259.5), 0.5, 1.75, { fill: '#7d8490', stroke: INK, lw: 'fine' });                  /* stock head in the flat */
    g.rect(xe, y, xs - xe, 0.22, { fill: C.bright, stroke: INK, lw: 'fine' });                                   /* tiller arm */
    g.rrect(xs - 0.4, y - 0.1, 0.8, 0.42, 0.08, { fill: '#6d7480', stroke: INK, lw: 'fine' });                      /* boss on the stock */
    var sx0 = xe - 0.25 + 1.2 * Math.sin(ang) * 0, sw = 0.5; g.rect(xe - sw, y + 0.24, sw + 0.5, 0.36, { fill: '#8a9098', stroke: INK, lw: 'fine' });  /* sector rim */
    if (g.px > 10) { c.beginPath(); for (x = xe - sw + 0.04; x < xe + 0.5; x += 0.1) { c.moveTo(x, y + 0.6); c.lineTo(x, y + 0.68); } g.paint({ stroke: INK, lw: 'hair' });
      [0.35, 0.65].forEach(function (f) { var xm = xe + (xs - xe) * f; c.beginPath(); c.moveTo(xm - 0.35, y + 0.22); for (var k = 0; k < 6; k++) c.lineTo(xm - 0.35 + (k + 0.5) * 0.117, y + 0.22 + (k % 2 ? 0.08 : 0.3)); c.lineTo(xm + 0.35, y + 0.22); g.paint({ stroke: '#3a4050', lw: 'fine' }); }); }
    var px0 = xe - 0.05; K.gear(g, px0, y + 0.85, 0.2, 9, -ang * 12, { color: 'brass' });                           /* pinion on its vertical shaft */
    g.line(252.6, y + 0.85, px0, y + 0.85, { stroke: '#4a4d5e', lw: 'obj' });
    if (g.px > 12) [0, 1, 2].forEach(function (k) { g.rect(252.47 + k * 0.52, 10.42 + s0 + 0.06 * sin(ang * 40 + t * 3 + k * 2.1), 0.3, 0.2, { fill: C.brass, stroke: INK, lw: 'hair' }); });
  });
  T.item(S, { x0: 220, x1: 234.5, y0: 9.12, y1: 13, name: 'aft well deck' }, function (g) {
    [[222, 226], [229, 233]].forEach(function (h) { g.rect(h[0], 9.12, h[1] - h[0], 0.6, { fill: '#b9b09a', stroke: INK, lw: 'fine' }); g.rect(h[0] - 0.08, 9.72, h[1] - h[0] + 0.16, 0.14, { fill: '#9a927e', stroke: INK, lw: 'fine' }); });
    g.rect(227.1, 9.12, 0.9, 1.5, { fill: C.white, stroke: INK, lw: 'obj' }); K.bar(g, [[227.55, 10.5], [223.8, 12.6]], 0.22, 'white'); g.line(223.8, 12.6, 223.8, 10.2, { stroke: INK, lw: 'hair' });
    K.stairs(g, 233.4, 9.12, 234.8, 11.86, { color: 'iron', rail: { h: 0.9, color: '#d9d6cc' } }); K.stairs(g, 221.2, 9.12, 219.8, 11.86, { color: 'iron', rail: { h: 0.9, color: '#d9d6cc' } });
  });
  T.item(S, { x0: 234.5, x1: 267.4, y0: 11.86, y1: 16.5, name: 'poop fittings' }, function (g) {
    var y = 11.86; K.capstan(g, 244, y, 0.45, 0, { bars: 0 }); K.capstan(g, 262, y, 0.45, 0, { bars: 0 });
    // capstan bars unshipped at sea, stowed upright in a rack against the rail
    [245.3, 263.2].forEach(function (x) { for (var k = 0; k < 4; k++) g.line(x + k * 0.14, y, x + 0.25 + k * 0.14, y + 1.7, { stroke: INK, lwWorld: 0.08 }), g.line(x + k * 0.14, y, x + 0.25 + k * 0.14, y + 1.7, { stroke: '#b8874f', lwWorld: 0.05 }); g.rect(x - 0.08, y + 1.05, 0.75, 0.08, { fill: '#6a4a2a', stroke: INK, lw: 'hair' }); });
    [238, 248.5, 253, 264].forEach(function (x) { g.rrect(x, y, 0.3, 0.5, 0.1, { fill: '#2a2d38', stroke: INK, lw: 'fine' }); g.rrect(x + 0.5, y, 0.3, 0.5, 0.1, { fill: '#2a2d38', stroke: INK, lw: 'fine' }); });
    K.bench(g, 240, y, 1.8, { back: true, color: 'teak' }); K.bench(g, 250, y, 1.8, { back: true, color: 'teak' });
    // docking bridge on stanchions
    g.rect(255.8, y + 2.25, 2.6, 0.12, { fill: C.steel }); g.rect(255.9, y, 0.1, 2.25, { fill: C.white, stroke: INK, lw: 'hair' }); g.rect(258.2, y, 0.1, 2.25, { fill: C.white, stroke: INK, lw: 'hair' }); K.railing(g, 255.8, y + 2.37, 258.4, y + 2.37, { h: 1.0, posts: 0.9, rails: 2, color: '#d9d6cc' });
    K.ladder(g, 255.6, y, y + 2.37, { color: 'iron' }); K.steeringWheel(g, 257.1, y + 3.2, 0.5, 0.3); g.rect(256.2, y + 2.37, 0.14, 1.0, { fill: C.brass, stroke: INK, lw: 'hair' }); g.circle(256.27, y + 3.45, 0.18, { fill: C.brass, stroke: INK, lw: 'fine' }); g.rect(257.8, y + 2.37, 0.14, 1.0, { fill: C.brass, stroke: INK, lw: 'hair' }); g.circle(257.87, y + 3.45, 0.18, { fill: C.brass, stroke: INK, lw: 'fine' });
    g.rect(266.75, y, 0.07, 3.6, { fill: C.mast, stroke: INK, lw: 'hair' });
  });
  S.mid({ z: 30, name: 'ensign', bbox: [266, 14, 270, 17.2] }, function (g) { K.flag(g, 266.8, 16.75, 1.8, 0.9, { colors: ['#1f3a7a'], pole: 0, wind: 1 }); var u0 = 266.85, v0 = 16.35, uw = 0.62, vh = 0.4; g.rect(u0, v0, uw, vh, '#1f3a7a'); g.line(u0, v0, u0 + uw, v0 + vh, { stroke: '#fff', lw: 'fine' }); g.line(u0, v0 + vh, u0 + uw, v0, { stroke: '#fff', lw: 'fine' });
    g.rect(u0, v0 + vh / 2 - 0.06, uw, 0.12, '#fff'); g.rect(u0 + uw / 2 - 0.06, v0, 0.12, vh, '#fff'); g.rect(u0, v0 + vh / 2 - 0.035, uw, 0.07, '#c2332b'); g.rect(u0 + uw / 2 - 0.035, v0, 0.07, vh, '#c2332b'); });
  // people aft
  [[237.2, 'sit', 'l'], [238.9, 'sit', 'l', 'Playing the piano: a girl from Athlone with one tune and plenty of nerve'], [241.2, 'sit', 'g', 'Playing draughts'], [242.2, 'sit', 'g', 'Losing at draughts'], [244.8, 'sit', 'l', 'Knitting'], [245.8, 'sit+read', 'g'], [248.2, 'sit', 'l'], [249, 'stand', 'k'], [246.8, 'talk', 'g'], [239.8, 'listen', 'k'], [243.3, 'stand', 'l']].forEach(function (d, i) {
    P('C', d[0], d[2] === 'l' ? Cs.edwLady(420 + i, { hat: i % 2 ? 'headscarf' : 'none', garmentColor: ['#6a5a4a', '#5a4a5a', '#4a5a5a'][i % 3] }) : d[2] === 'k' ? CO.kid(420 + i) : Cs.edw3rd(420 + i), d[1], { role: 'Third-class passenger', note: d[3] || 'In the general room under the poop.', facing: i % 2 ? -1 : 1 }); });
  T.W('C', [236.5, 250], Cs.steward(431, { top: '#f4f1e4' }), { role: 'Third-class steward', speed: 0.8, carry: 'tray', stops: [{ i: 1, dur: 4, pose: 'stand' }] });
  [[236, 'lean'], [241, 'sit'], [247.2, 'talk'], [248.1, 'listen'], [251, 'sit'], [253.6, 'lean'], [259.6, 'lean'], [265.2, 'point']].forEach(function (d, i) { P('B', d[0], i % 3 === 1 ? Cs.edwLady(440 + i, { hat: 'headscarf', garmentColor: '#5a4a4a' }) : Cs.edw3rd(440 + i), d[1], { role: 'Third-class passenger', note: i > 4 ? 'Watching the wake run straight back to the horizon.' : 'On the poop: third class\'s open-air promenade.', facing: i > 4 ? 1 : (i % 2 ? 1 : -1) }); });
  S.person({ costume: CO.kid(449), at: [244.05, 11.86 + 1.06], pose: 'sit', facing: 1, role: 'Child', note: 'Perched on top of the after capstan, the best seat on the poop. Nobody has told him to get down yet.' });
  T.W('B', [239, 255], CO.kid(450), { role: 'Child', speed: 2.6, note: 'Chasing his sister round the capstan.' }); T.W('B', [241, 257], CO.kid(451), { role: 'Child', speed: 2.6, offset: 1.2 });
  P('C', 254.7, CO.greaser(452), 'inspect', { role: 'Greaser', note: 'Oiling the steering engine. One engine is in gear; the other stands by.' }); P('C', 261.4, CO.seaman(453), 'stand', { role: 'Quartermaster', note: 'Stand-by quartermaster at the after station.' });
  P('C', 224.5, CO.seaman(454), 'kneel+hammer', { role: 'Able seaman', note: 'Driving home a hatch-batten wedge on No. 5 hatch.', dy: 0.74 }); P('C', 231, CO.seaman(455), 'stand', { role: 'Able seaman', dy: 0.74 });
  // second-class saloon: stewards laying up, first families
  [[187.2, 'stir'], [191.5, 'inspect'], [195.8, 'stand'], [199.2, 'stir']].forEach(function (d, i) { P('D', d[0], Cs.steward(460 + i), d[1], { role: 'Second-class saloon steward', note: 'Laying for the six o\'clock dinner.', carry: i === 2 ? 'tray' : undefined }); });
  [[188.6, 'sit'], [189.4, 'sit'], [193.2, 'sit'], [197.6, 'sit'], [198.4, 'sit']].forEach(function (d, i) { P('D', d[0], i % 2 ? Cs.edw2nd(470 + i) : Cs.edwLady(470 + i, { hat: 'none', garmentColor: '#4a5a6a' }), d[1], { role: 'Second-class passenger', note: 'Early for dinner.', facing: i % 2 ? -1 : 1 }); });
  P('F', 185.6, CO.greaser(480, { top: '#e9e4d6', hat: 'none' }), 'sit+eat', { role: 'Junior engineer, off watch', note: 'Engineers eat in their own mess beside the engine casing.', facing: 1 }); P('F', 186.6, CO.greaser(481, { top: '#e9e4d6', hat: 'none' }), 'sit+drink', { role: 'Engineer, off watch', facing: 1 }); P('F', 187.6, CO.greaser(482, { top: '#e9e4d6', hat: 'none' }), 'sit+read', { role: 'Electrician, off watch', facing: -1 }); P('F', 188.4, Cs.steward(483), 'stand', { role: 'Engineers\' mess steward', carry: 'tray' });
  [[192, 'F', 2], [197, 'F', 2], [209, 'F', 2], [218, 'F', 3], [226, 'F', 3], [240, 'F', 3], [188, 'E', 2], [195, 'E', 2], [210, 'E', 2], [222, 'E', 3], [236, 'E', 3], [246, 'E', 3], [208, 'D', 2], [214, 'D', 2], [224, 'D', 3], [232, 'D', 3], [243, 'D', 3], [199, 'G', 3], [207, 'G', 3]].forEach(function (d, i) {
    var poses = ['stand', 'sit', 'read', 'talk', 'sit+read', 'lean'], w = d[2] === 2 ? (i % 2 ? Cs.edw2nd(500 + i) : Cs.edwLady(500 + i, { hat: 'none', garmentColor: '#5a5a6a' })) : (i % 3 === 0 ? Cs.edwLady(500 + i, { hat: 'headscarf', garmentColor: '#6a5a4a' }) : i % 3 === 1 ? Cs.edw3rd(500 + i) : CO.kid(500 + i));
    P(d[1], d[0], w, poses[i % 6], { role: d[2] === 2 ? 'Second-class passenger' : 'Third-class passenger', note: d[2] === 2 ? 'Dressing for dinner at six.' : undefined }); });
  T.W('E', [216, 249], CO.seaman(520, { hat: 'peaked' }), { role: 'Master-at-arms', note: 'On patrol through the third-class alleyways.', speed: 0.9 });
});
