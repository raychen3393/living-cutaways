/* HMS VICTORY part: z-below.js — ORLOP (Z25 bread room, Z26 cockpit, Z27 after hanging magazine, Z28 sail room/wings,
   Z29 cable tier, Z30 fore hanging magazine + gunner's store, Z31 carpenter/boatswain stores) and HOLD (Z32 spirit and
   fish rooms, Z33 after hold, Z34 well + shot lockers (static), Z35 main hold, Z36 grand magazine, Z37 fore peak).
   Moving chain-pump chain and bilge level are in mech.js. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, D = 'ORL';
  function B(name, fn, z, o) { return S.back(Object.assign({ z: z == null ? -20 : z, name: name }, o), fn); }
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); }
  function f(x) { return dy(D, x); }
  function fa(x) { return dy('AFT', x); }
  var SC = 0.9;   /* orlop and hold people stoop a little: 1.55-1.65 m under the beams */
  function ph(x, y, pose, cos, o) { o = o || {}; if (!o.at) o.at = [x, y]; if (!o.pose) o.pose = pose; o.costume = cos; o.scale = o.scale || SC; if (o.facing == null) o.facing = XS.hash(x * 3.1, 9) > 0.5 ? 1 : -1; return S.person(o); }
  function po(x, pose, cos, o) { o = o || {}; return ph(x, f(x) + (o.dy || 0), pose, cos, o); }
  /* top of the stowage bed in the hold (shingle over iron ballast) */
  V.HOLDY = { aft: -5.05, well: -5.9, main: -4.9 };
  /* the rising floor of the fore peak (top of the stemson) */
  V.peakY = function (x) { return x < 51.8 ? -5.55 + (x - 49) * 0.23 : x < 53.6 ? -4.9 + (x - 51.8) * 0.67 : -3.7 + (x - 53.6) * 1.3; };
  var lantHold = function (g, x, y) { g.poly([x - 0.25, y - 0.3, x + 0.25, y - 0.3, x + 1.2, y - 2.4, x - 1.2, y - 2.4], { fill: '#f2d68e', alpha: 0.12 }); V.horn(g, x, y + 0.12, { drop: 0.12 }); };

  /* ============================== Z25 BREAD ROOM ============================== */
  B('bread room', function (g) {
    var x, y, i, r = XS.rand(25);
    var ya = fa(3), yo = f(3);
    /* tin-plate lining: pale grey with seams */
    g.push(); V.clipHull(g);
    g.rect(0.2, ya, 5.0, V.beamY('ORL', 3) - ya, { fill: '#c9ccc8' });
    if (g.px > 14) { var c = g.ctx; c.beginPath(); for (x = 0.4; x < 5.2; x += 0.45) { c.moveTo(x, ya); c.lineTo(x, 0.6); } for (y = ya + 0.32; y < 0.6; y += 0.32) { c.moveTo(0.2, y); c.lineTo(5.2, y); } g.paint({ stroke: '#a9aca8', lw: 'hair' }); }
    /* biscuit bags stacked to the deckhead, both storeys */
    [[ya, yo - 0.07], [yo, V.beamY('ORL', 3) - 0.02]].forEach(function (st, k) {
      for (y = st[0]; y + 0.42 < st[1]; y += 0.42) for (x = 0.4 + ((y * 7) % 2 > 1 ? 0.2 : 0); x + 0.8 < 5.0; x += 0.82) {
        if (k === 1 && x > 3.0 && y < st[0] + 0.9) continue;   /* a gap where the steward works */
        g.rrect(x, y, 0.8, 0.42, 0.12, { fill: XS.col.shade('#d8cba5', (r() - 0.5) * 0.2), stroke: INK, lw: 'hair' });
        if (g.px > 30) g.line(x + 0.68, y + 0.08, x + 0.74, y + 0.34, { stroke: '#a89a73', lw: 'hair' });
      }
    });
    g.pop();
    /* glazed lantern box in the bulkhead */
    box(g, 4.85, yo + 1.0, 0.3, 0.36, '#e9dca0'); if (g.px > 12) K.lamp(g, 5.0, yo + 1.18, { type: 'candle', on: true, pool: 0, size: 0.08 });
    /* scoop, bread bag and a broken biscuit on the floor */
    if (g.px > 20) { g.rrect(3.4, yo, 0.5, 0.55, 0.15, { fill: '#e1d6b6', stroke: INK, lw: 'hair' }); g.rect(3.95, yo, 0.25, 0.08, { fill: P.OAK, stroke: INK, lw: 'hair' }); }
    if (g.px > 60) { g.rect(4.3, yo, 0.09, 0.02, '#d9c48e'); g.dots([4.32, yo + 0.025, 4.36, yo + 0.027], 0.005, '#3a2a1a'); }
  });
  po(3.7, 'shovel', C.idler(), { name: 'Jack Haines', role: '"Jack in the bread room"', note: 'Scooping biscuit into the mess bags. Each man gets a pound a day, weevils included.', facing: 1, prop: 'ladle' });
  ph(2.4, fa(2.4), 'carryStand', C.steward({ garmentColor: '#8a7a62' }), { role: "Purser's steward", note: 'Counting bags out: everything aboard is charged against the purser.', facing: 1, carry: 'sack', minPx: 9 });

  /* ============================== Z26 AFTER COCKPIT ============================== */
  B('cockpit', function (g) {
    var y, i;
    /* row of deal cabins on the far side */
    [[5.4, 7.2, '#dbd3b6'], [7.2, 9.2, '#d3cbac'], [9.2, 11.2, '#dbd3b6'], [11.2, 12.8, '#d3cbac']].forEach(function (c, j) { V.hutch(g, D, c[0], c[1], { col: c[2], door: c[0] + 0.25 }); });
    /* steward's room shelves: cheeses, butter firkins, candles */
    if (g.px > 14) {
      y = f(6.2); g.rect(6.1, y + 1.0, 1.0, 0.04, { fill: P.OAK }); g.rect(6.1, y + 0.55, 1.0, 0.04, { fill: P.OAK });
      [6.2, 6.5, 6.8].forEach(function (x) { g.rrect(x, y + 1.04, 0.26, 0.14, 0.05, { fill: '#e8c869', stroke: INK, lw: 'hair' }); });
      [6.25, 6.65].forEach(function (x) { box(g, x, y + 0.59, 0.28, 0.34, '#9a7448', 'hair'); });
      /* dispensary: drawers, bottles, mortar, brass scales */
      y = f(12); for (i = 0; i < 4; i++) box(g, 11.9 + (i % 2) * 0.4, y + 0.3 + Math.floor(i / 2) * 0.28, 0.38, 0.26, '#b08d55', 'hair');
      K.bottles(g, 11.9, y + 0.95, 0.78); g.rect(11.9, y + 0.93, 0.8, 0.03, { fill: P.OAK });
      g.poly([12.0, y + 1.3, 12.18, y + 1.3, 12.14, y + 1.42, 12.04, y + 1.42], { fill: '#c9c2b0', stroke: INK, lw: 'hair' });
      g.line(12.5, y + 1.3, 12.5, y + 1.6, { stroke: P.GILT, lw: 'fine' }); g.line(12.32, y + 1.56, 12.68, y + 1.56, { stroke: P.GILT, lw: 'fine' }); g.arc(12.34, y + 1.42, 0.07, Math.PI, Math.PI * 2, { stroke: P.GILT, lw: 'fine' }); g.arc(12.66, y + 1.42, 0.07, Math.PI, Math.PI * 2, { stroke: P.GILT, lw: 'fine' });
      /* surgeon's cabin: cot and a shelf of books */
      y = f(10); g.rect(9.5, y + 1.25, 1.0, 0.04, { fill: P.OAK }); K.shelf(g, 9.5, y + 1.29, 1.0, 0.22, { goods: 'books', rows: 1 });
    }
    /* midshipmen's table of sea chests with a candle in a bottle */
    y = f(7.6);
    box(g, 6.5, y, 0.72, 0.5, '#6a4a30'); box(g, 7.98, y, 0.72, 0.5, '#5a3e2a');
    box(g, 6.5, y + 0.72, 2.2, 0.06, P.OAK); g.rect(6.6, y, 0.07, 0.72, { fill: P.OAKS }); g.rect(8.53, y, 0.07, 0.72, { fill: P.OAKS });
    if (g.px > 18) { g.rect(7.52, y + 0.78, 0.06, 0.16, { fill: '#3e5a3a', stroke: INK, lw: 'hair' }); K.lamp(g, 7.55, y + 1.0, { type: 'candle', on: true, pool: 0, size: 0.05 }); [7.0, 7.15, 8.1].forEach(function (x, j) { g.rect(x, y + 0.78, 0.08, 0.11, { fill: j === 2 ? '#e9e2d0' : '#b33', stroke: INK, lw: 'hair' }); }); }
    /* instrument chest, tubs, brazier waiting for quarters */
    y = f(10.6); box(g, 10.0, y, 0.8, 0.34, '#4f3a28');
    if (g.px > 22) { g.rect(10.05, y + 0.34, 0.7, 0.04, P.OAKS); g.line(10.15, y + 0.2, 10.65, y + 0.2, { stroke: P.GILT, lw: 'hair' }); }
    V.bucket(g, 11.05, y); V.bucket(g, 11.4, y); g.rect(12.95, f(13), 0.32, 0.3, { fill: '#3a3a3a', stroke: INK, lw: 'fine' });
    /* the knee where Nelson died, on the far side */
    y = f(13.6); g.poly([13.45, y + 0.15, 13.7, y + 0.15, 13.7, V.beamY(D, 13.6) - 0.3, 14.3, V.beamY(D, 13.6) - 0.05, 14.3, V.beamY(D, 13.6), 13.45, V.beamY(D, 13.6)], { fill: '#b08d55', stroke: P.OAKS, lw: 'fine' });
    /* caged starling, hammock of the mid asleep */
    if (g.px > 20) { var cy = V.beamY(D, 9) - 0.38; g.line(9.0, cy + 0.3, 9.0, cy + 0.38, { stroke: INK, lw: 'hair' }); g.rrect(8.88, cy, 0.24, 0.3, 0.1, { stroke: '#8a7a50', lw: 'fine' }); g.ellipse(9.0, cy + 0.1, 0.05, 0.035, '#2b2a30'); }
    V.lantern(g, D, 8.0, { pool: 0 }); V.lantern(g, D, 12.0, { pool: 0 });
  });
  B('cockpit hammock', function (g) { var by = V.beamY(D, 6.0), x0 = 5.4, x1 = 7.2; g.path(function (c) { c.moveTo(x0, by - 0.08); c.quadraticCurveTo((x0 + x1) / 2, by - 0.75, x1, by - 0.08); c.quadraticCurveTo((x0 + x1) / 2, by - 0.42, x0, by - 0.08); }, { fill: '#e2ddd0', stroke: INK, lw: 'fine' }); if (g.px > 16) { g.circle(5.85, by - 0.38, 0.09, '#e0b48c'); g.rect(6.0, by - 0.42, 0.9, 0.06, '#8a3a34'); } }, -15);
  po(6.95, 'sit+read', C.mid(), { name: 'John Pollard', role: 'Midshipman', note: 'Studying for his lieutenant\'s examination: six years at sea, a journal, and a grilling by three captains.', facing: 1 });
  po(8.25, 'sit', C.mid({ hat: 'none' }), { role: 'Midshipman', note: 'Playing cards for biscuit, by a candle in a bottle.', facing: -1 });
  po(7.4, 'sit+write', C.mid({ hat: 'none', build: 0.8 }), { role: 'Midshipman', note: 'Winning at cards. The stakes are tomorrow\'s grog.', facing: 1, minPx: 9, dy: 0.02 });
  V.beatty = po(9.9, 'sit+write', C.surgeon ? C.surgeon() : XS.costume.surgeon(V.seed()), { name: 'William Beatty', role: 'Surgeon', note: 'Writing up his sick book. Scurvy is almost unknown in this fleet, thanks to lemon juice.', facing: 1 });
  po(11.6, 'stand', XS.costume.surgeon(V.seed(), { garment: 'apron' }), { name: 'Neil Smith', role: "Surgeon's assistant", note: 'Rolling bandages and counting tourniquets.', facing: -1, prop: 'book' });
  po(8.0, 'inspect', C.warrant({ hat: 'none' }), { role: "Purser's clerk", note: 'Weighing out tobacco: two pounds a month, docked from wages.', facing: -1, minPx: 8 });
  po(5.9, 'sweep', C.boy(), { role: "Steward's boy", note: 'Sweeping the cockpit. No daylight reaches here; the lanterns burn day and night.', facing: 1, minPx: 9 });

  /* ============================== Z27 AFTER HANGING MAGAZINE ============================== */
  B('after hanging magazine', function (g) {
    var y0 = -1.9, y1 = V.beamY(D, 15.8) - 0.03, x, y;
    box(g, 14.55, y0, 2.6, y1 - y0, '#d7c9a6');
    g.rect(14.55, y0, 2.6, 0.08, { fill: P.COPPER, stroke: INK, lw: 'hair' });
    /* pigeon-holes of ready cartridges */
    for (y = y0 + 0.2; y < y1 - 0.25; y += 0.3) for (x = 14.75; x < 16.9; x += 0.3) {
      g.rect(x, y, 0.26, 0.26, { fill: '#b9a47a', stroke: P.OAKS, lw: 'hair' });
      if (g.px > 18 && XS.hash(x * 9, y * 7) > 0.2) g.rrect(x + 0.04, y + 0.03, 0.18, 0.2, 0.04, { fill: '#e8dfc4', stroke: INK, lw: 'hair' });
    }
    /* glazed light-box from the passage lantern */
    box(g, 16.85, f(17) + 0.6, 0.3, 0.4, '#f0e2a0'); if (g.px > 16) K.lamp(g, 17.35, f(17) + 0.85, { type: 'lantern', on: true, pool: 0, size: 0.12 });
    /* fearnought screen */
    g.rect(15.1, f(15.1), 0.9, 1.45, { fill: '#7c6b55', stroke: INK, lw: 'fine', alpha: 0.85 }); if (g.px > 20) g.line(15.55, f(15.1) + 0.5, 15.55, f(15.1) + 1.0, { stroke: INK, lw: 'fine' });
    if (g.px > 24) { g.rect(16.6, f(16.6) + 0.9, 0.14, 0.16, { fill: P.IRON, stroke: INK, lw: 'hair' }); g.arc(16.67, f(16.6) + 1.07, 0.05, 0, Math.PI, { stroke: P.IRON, lw: 'fine' }); }
  });
  V.sentryAft = po(17.7, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: 'Guarding the padlocked after magazine. Nobody passes without the gunner.', facing: -1 });

  /* ============================== Z28 SAIL ROOM, SLOP ROOM, WINGS ============================== */
  B('sail room', function (g) {
    var x, y, i = 0, r = XS.rand(28), tallies = ['M.TOPSL 2', 'F.COURSE', 'MIZ.TOPSL', 'M.STAYSL', 'F.TGSL', 'SPANKER', 'STDG SL', 'M.COURSE'];
    /* carpenter's walk: a narrow shelf along the far side with shot plugs, sheet lead, oakum */
    if (g.px > 8) { V.sheerLine(g, D, 17.3, 27, 1.05, { stroke: P.OAKS, lw: 'fine' }); }
    /* slatted racks on gratings, rolled sails */
    box(g, 18.0, f(18), 5.0, 0.12, P.OAKS, 'hair');
    for (y = f(20) + 0.14; y < f(20) + 1.3; y += 0.34) { var row = Math.round((y - f(20)) / 0.34); for (x = 18.1 + (row % 2) * 0.3; x + 1.6 < 23.0; x += 1.68) {
      g.rrect(x, y, 1.6, 0.32, 0.16, { fill: XS.col.shade(P.CANVAS, (r() - 0.5) * 0.18), stroke: INK, lw: 'hair' });
      if (g.px > 22) { g.line(x + 0.3, y, x + 0.3, y + 0.32, { stroke: P.CANVASS, lw: 'hair' }); g.line(x + 1.3, y, x + 1.3, y + 0.32, { stroke: P.CANVASS, lw: 'hair' }); }
      if (g.px > 44) { g.rect(x + 0.62, y + 0.06, 0.36, 0.14, { fill: '#c9a46a', stroke: INK, lw: 'hair' }); g.text(tallies[i % tallies.length], x + 0.8, y + 0.13, { size: 0.06, fill: INK, font: 'mono' }); }
      i++;
    } }
    [18.0, 20.5, 23.0].forEach(function (xx) { g.rect(xx - 0.04, f(xx), 0.08, 1.4, { fill: P.OAK, stroke: INK, lw: 'hair' }); });
    /* slop room: marines' clothing, shoes, blankets on shelves */
    y = f(23.6); box(g, 23.05, y, 1.3, 1.45, '#d6ccb0');
    if (g.px > 14) { [0.35, 0.75, 1.1].forEach(function (hh) { g.rect(23.1, y + hh, 1.2, 0.03, P.OAK); }); for (i = 0; i < 4; i++) { g.rect(23.15 + i * 0.28, y + 0.38, 0.24, 0.2, { fill: [P.MRED, '#e9e2d0', P.NAVY, '#7a6a55'][i], stroke: INK, lw: 'hair' }); g.rect(23.15 + i * 0.28, y + 0.78, 0.24, 0.14, { fill: ['#3a2a1f', '#9fb2c4', '#d8cba5', '#3a2a1f'][i], stroke: INK, lw: 'hair' }); } }
    /* main capstan step: iron saucer on a beam */
    y = f(17.6); box(g, 17.2, y, 0.8, 0.12, P.OAKS); g.ellipse(17.6, y + 0.17, 0.42, 0.07, { fill: P.IRON, stroke: INK, lw: 'fine' });
    /* the well casing: planked trunk with louvres */
    y = f(25); g.rect(22.5, y - 0.05, 0.08, V.beamY(D, 22.5) - y, { fill: P.OAKS, stroke: INK, lw: 'hair' }); g.rect(27.42, y - 0.05, 0.08, V.beamY(D, 27.4) - y, { fill: P.OAKS, stroke: INK, lw: 'hair' });
    /* rack of conical shot plugs, sheet lead roll and oakum */
    if (g.px > 16) { y = f(26); for (i = 0; i < 6; i++) { var px = 25.95 + i * 0.2, rr = 0.06 + (i % 3) * 0.025; g.poly([px - rr, y + 1.1, px + rr, y + 1.1, px + rr * 0.45, y + 1.4, px - rr * 0.45, y + 1.4], { fill: '#b08d55', stroke: INK, lw: 'hair' }); } g.rrect(25.9, y + 0.0, 0.5, 0.3, 0.12, { fill: P.LEAD, stroke: INK, lw: 'hair' }); g.rrect(26.5, y + 0.0, 0.45, 0.3, 0.14, { fill: '#a58a5a', stroke: INK, lw: 'hair' }); }
    V.lantern(g, D, 19.5, { pool: 0 }); V.lantern(g, D, 26.6, { pool: 0 });
  });
  po(20.0, 'inspect', C.petty({ hat: 'none' }), { role: "Sailmaker's mate", note: 'Checking the wooden tallies on the rolled sails. A ship carries two full suits and spares.', facing: 1 });
  po(21.6, 'sit+write', C.sailor(), { role: "Sailmaker's crew", note: 'Sewing a new bolt rope onto a staysail with a sailmaker\'s palm.', facing: -1, minPx: 8 });
  S.walker({ role: "Carpenter's mate", note: 'Walking the wings with lantern and maul: if a shot holes her at the waterline, he must find it first.', costume: C.idler(), carry: 'lantern', route: V.path(D, 17.6, 27.0), mode: 'pingpong', speed: 0.5, scale: SC, stops: [{ i: 0, dur: 6, pose: 'crouch+inspect' }, { i: V.path(D, 17.6, 27.0).length - 1, dur: 6, pose: 'inspect' }], minPx: 6 });

  /* ============================== Z29 CABLE TIER ============================== */
  V.coilTier = function (g, x0, x1, y, h, dia, o) {
    o = o || {}; var r = dia / 2, n = Math.round(h / dia), k, x, col = o.color || '#9b7f4f';
    for (k = 0; k < n; k++) {
      var yy = y + k * dia, inset = (k % 2) * r, wet = k < 2;
      var cc = wet ? XS.col.shade(col, -0.35 + k * 0.12) : XS.col.shade(col, (XS.hash(k, 3) - 0.5) * 0.12);
      g.rrect(x0 + inset * 0.4, yy, x1 - x0 - inset * 0.8, dia, r, { fill: cc, stroke: INK, lw: 'hair' });
      if (g.px * dia > 6) { var c = g.ctx; c.beginPath(); for (x = x0 + 0.1 + inset; x < x1 - 0.1; x += dia * 0.9) { c.moveTo(x, yy + dia * 0.1); c.lineTo(x + dia * 0.45, yy + dia * 0.9); } g.paint({ stroke: XS.col.shade(cc, -0.25), lw: 'hair' }); }
    }
    if (g.px > 10 && o.ends) { g.ellipse(x0 + 0.2, y + h * 0.5, 0.22, h * 0.5, { fill: XS.col.shade(col, -0.15), stroke: INK, lw: 'fine' }); g.ellipse(x1 - 0.2, y + h * 0.5, 0.22, h * 0.5, { fill: XS.col.shade(col, -0.2), stroke: INK, lw: 'fine' }); if (g.px > 18) for (k = 1; k < 4; k++) { g.ellipse(x0 + 0.2, y + h * 0.5, 0.22 * (1 - k * 0.22), h * 0.5 * (1 - k * 0.22), { stroke: INK, lw: 'hair' }); g.ellipse(x1 - 0.2, y + h * 0.5, 0.22 * (1 - k * 0.22), h * 0.5 * (1 - k * 0.22), { stroke: INK, lw: 'hair' }); } }
  };
  /* a coil cut by the centreline section: the two sides of the ring show the cut ends of every turn (tier on tier),
     with the eye of the coil between them and the far inside of the ring seen through it */
  V.coilCut = function (g, x0, x1, y, h, dia, eye, o) {
    o = o || {}; var r = dia / 2, n = Math.round(h / dia), k, x, col = o.color || '#9b7f4f', c = g.ctx, ex0 = (x0 + x1) / 2 - eye / 2, ex1 = (x0 + x1) / 2 + eye / 2;
    V.coilTier(g, ex0 - 0.3, ex1 + 0.3, y, h, dia, { color: XS.col.shade(col, -0.32) });
    [[x0, ex0], [ex1, x1]].forEach(function (b) {
      if (g.px * dia < 3) { g.rect(b[0], y, b[1] - b[0], h, { fill: XS.col.shade(col, -0.1), stroke: INK, lw: 'fine' }); return; }
      for (k = 0; k < n; k++) { var yy = y + r + k * dia * 0.92, cc = XS.col.shade(col, k < 2 ? -0.28 + k * 0.1 : (XS.hash(k, 5) - 0.5) * 0.1); c.beginPath(); for (x = b[0] + r + (k % 2) * r * 0.5; x <= b[1] - r + 0.01; x += dia) { c.moveTo(x + r, yy); c.arc(x, yy, r, 0, Math.PI * 2); } g.paint({ fill: cc, stroke: INK, lw: 'hair' });
        if (g.px * dia > 12) { c.beginPath(); for (x = b[0] + r + (k % 2) * r * 0.5; x <= b[1] - r + 0.01; x += dia) { c.moveTo(x - r * 0.5, yy - r * 0.2); c.lineTo(x + r * 0.5, yy + r * 0.25); c.moveTo(x - r * 0.15, yy - r * 0.6); c.lineTo(x + r * 0.35, yy + r * 0.05); } g.paint({ stroke: XS.col.shade(cc, -0.3), lw: 'hair' }); } }
    });
  };
  B('cable tier far coil', function (g) {
    var y = f(34);
    g.alpha(0.82); V.coilTier(g, 27.4, 36.6, y + 0.1, 1.14, 0.19, { color: '#8f7448' }); g.alpha(1);
  }, -22);
  B('cable tier', function (g) {
    var y = f(35), x;
    /* drainage battens */
    if (g.px > 8) for (x = 31.8; x < 40; x += 0.6) g.rect(x, f(x), 0.3, 0.08, { fill: P.OAKS, stroke: INK, lw: 'hair' });
    V.coilCut(g, 31.6, 39.7, y + 0.08, 1.14, 0.19, 3.6);
    /* stream cable and a hawser coiled on top, the messenger at the fore end */
    V.coilTier(g, 33.2, 37.8, y + 1.22, 0.22, 0.11, { color: '#b39a68' });
    if (g.px > 14) { V.coil(g, 38.6, f(38.6), 0.45, '#a68c5c'); V.coil(g, 38.6, f(38.6) + 0.22, 0.4, '#a68c5c'); }
    /* spare anchor stock, fenders and blocks against the far side */
    if (g.px > 10) { box(g, 27.8, f(28) + 0.9, 3.2, 0.24, '#7a5a3a', 'hair'); g.rect(28.1, f(28) + 0.88, 0.06, 0.28, P.IRON); g.rect(30.5, f(30.5) + 0.88, 0.06, 0.28, P.IRON); }
    if (g.px > 30) { g.text('XIV', 34.0, y + 0.7, { size: 0.09, fill: '#e9e2d0', font: 'mono' }); g.ellipse(35.4, f(35.4) + 0.03, 0.5, 0.03, { fill: '#6a8a9a', alpha: 0.6 }); }
    V.lantern(g, D, 33.0, { pool: 0 }); V.lantern(g, D, 38.0, { pool: 0 });
  }, -18);
  /* seamen asleep on the coils, a boatswain's mate looking for chafe, a boy after a rat */
  /* R4: the coils reach almost to the LGD beams, so the sleepers sit on the deck against the coil, not on top of it */
  po(31.3, 'sitGround', C.sailor(), { role: 'Seaman, watch below', note: 'Dozing with his back against the cable and his jacket rolled for a pillow: the quietest, darkest spot in the ship.', facing: -1, at: [31.3, f(31.3)], minPx: 7 });
  po(37.6, 'sit', C.sailor({ top: '#2f4368' }), { role: 'Seaman, watch below', note: 'Nodding off sitting on the messenger coil. He has the middle watch tonight.', facing: -1, at: [38.75, f(38.6) + 0.17], minPx: 8 });
  po(32.2, 'crouch+inspect', C.petty(), { name: 'Thomas Carter', role: "Boatswain's mate", note: 'Running his hand along the cable for chafe where it took the hawse.', facing: 1, carry: 'lantern' });
  S.walker({ role: "Ship's boy", note: 'After a rat. He gets a biscuit for every tail he brings the purser.', costume: C.boy(), route: V.path(D, 28.0, 30.5), mode: 'pingpong', speed: 1.6, scale: SC, offset: 3, stops: [{ i: 0, dur: 4, pose: 'crouch' }, { i: 1, dur: 3, pose: 'point' }], minPx: 8 });
  S.walker({ critter: 'rat', role: 'Rat', note: 'Ship rats breed in the hold and eat the bread, the cheese and the candles.', route: [[28.3, f(28.3)], [31.0, f(31.0)]], mode: 'pingpong', speed: 1.8, offset: 3.6, stops: [{ i: 1, dur: 3, pose: 'stand' }], scale: 0.6, minPx: 16 });
  S.person({ critter: 'victoryBeast', critterOpts: { kind: 'cat', color: '#8a6a4a' }, role: "Ship's cat", note: 'Watching the boy work, and the rat, with equal disdain.', at: [39.3, f(39.3) + 0.6], facing: -1, scale: 0.7, minPx: 14 });

  /* ============================== Z30 FORE HANGING MAGAZINE, GUNNER'S STOREROOM ============================== */
  B("gunner's store", function (g) {
    var x, y = f(43.7), i;
    /* fore hanging magazine on the far side behind the hatch */
    box(g, 40.1, -1.9, 1.85, V.beamY(D, 41) + 1.88, '#d7c9a6'); if (g.px > 12) for (var yy = -1.7; yy < V.beamY(D, 41) - 0.3; yy += 0.3) for (x = 40.25; x < 41.8; x += 0.3) g.rect(x, yy, 0.26, 0.26, { fill: '#b9a47a', stroke: P.OAKS, lw: 'hair' });
    g.rect(40.1, -1.9, 1.85, 0.08, { fill: P.COPPER, stroke: INK, lw: 'hair' });
    /* gunner's store: racks and pegs */
    g.rect(42.1, y + 1.1, 3.3, 0.04, P.OAK); g.rect(42.1, y + 0.6, 3.3, 0.04, P.OAK);
    if (g.px > 10) {
      for (i = 0; i < 8; i++) g.rect(42.2 + i * 0.4, y + 0.64, 0.3, 0.12, { fill: P.IRON, stroke: INK, lw: 'hair' });                                   /* gunlocks */
      for (i = 0; i < 5; i++) V.hangCoil(g, 42.4 + i * 0.6, y + 1.55, 0.13, i % 2 ? P.HEMP : '#7a6a4a');                                           /* breechings, slow match */
      [42.3, 42.5, 42.7].forEach(function (xx) { g.line(xx, y + 0.1, xx + 0.4, y + 1.45, { stroke: P.OAK, lw: 2 }); });                               /* rammers, sponges */
      g.ellipse(42.73, y + 1.48, 0.06, 0.12, { fill: '#2b2320' });
      for (i = 0; i < 3; i++) box(g, 43.6 + i * 0.5, y, 0.45, 0.32, '#6a4a30', 'hair');                                                                /* case-shot boxes */
      g.poly([45.0, y + 0.15, 45.4, y + 0.15, 45.4, y + 0.55, 45.0, y + 0.45], { fill: '#b08d55', stroke: INK, lw: 'hair' });                           /* ledger slope */
      if (g.px > 28) { for (i = 0; i < 4; i++) g.line(43.4 + i * 0.13, y + 1.14, 43.5 + i * 0.13, y + 1.55, { stroke: '#cfcfd4', lw: 1.4 }); }              /* cutlasses */
    }
    V.lantern(g, D, 43.4, { pool: 0 });
  });
  po(44.9, 'write', C.warrant({ hat: 'none' }), { role: "Gunner's yeoman", note: 'Entering flints in the ledger: every flint issued must be accounted for.', facing: -1 });
  po(44.1, 'listen', C.petty({ hat: 'none' }), { role: 'Quarter gunner', note: 'Drawing six new flints for the gunlocks of his four guns.', facing: 1, minPx: 8 });

  /* ============================== Z31 CARPENTER'S AND BOATSWAIN'S STOREROOMS ============================== */
  B('carpenter + boatswain stores', function (g) {
    var y = f(47.5), i, x;
    /* timber baulks and plank on the far side */
    for (i = 0; i < 4; i++) box(g, 45.7, y + 0.95 + i * 0.12, 4.1, 0.11, i % 2 ? '#c9a46a' : '#b8935b', 'hair');
    /* workbench with vice */
    box(g, 46.4, y + 0.72, 1.5, 0.08, P.OAK); g.rect(46.5, y, 0.08, 0.72, P.OAKS); g.rect(47.7, y, 0.08, 0.72, P.OAKS); box(g, 47.75, y + 0.8, 0.12, 0.14, P.IRON, 'hair');
    if (g.px > 14) {
      /* tool rack: adzes, augers, mauls with their painted silhouettes */
      g.rect(45.8, y + 1.45, 1.8, 0.02, P.OAK);
      [[45.95, 'adze'], [46.3, 'auger'], [46.65, 'maul'], [47.0, 'adze'], [47.35, 'saw']].forEach(function (tl) { var tx = tl[0], ty = y + 1.42; g.line(tx, ty, tx, ty - 0.32, { stroke: P.OAKS, lw: 1.4 }); if (tl[1] === 'adze') g.rect(tx - 0.06, ty - 0.36, 0.12, 0.05, P.IRON); else if (tl[1] === 'maul') g.rect(tx - 0.07, ty - 0.4, 0.14, 0.1, P.OAK); else if (tl[1] === 'saw') g.poly([tx - 0.02, ty, tx + 0.18, ty - 0.02, tx + 0.18, ty - 0.3, tx - 0.02, ty - 0.18], { fill: '#bfc3c7', stroke: INK, lw: 'hair' }); else g.line(tx, ty - 0.32, tx, ty - 0.42, { stroke: P.IRON, lw: 1.5 }); });
      /* kegs: nails and paint */
      [[48.1, '#9a7448'], [48.45, '#d9b25a'], [48.8, '#1d1f24'], [49.15, '#e7e2d3']].forEach(function (k) { box(g, k[0], y, 0.3, 0.38, '#9a7448', 'hair'); g.rect(k[0], y + 0.34, 0.3, 0.04, k[1]); });
      /* grindstone */
      g.circle(48.7, y + 0.62, 0.24, { fill: '#a9a394', stroke: INK, lw: 'fine' }); g.rect(48.55, y, 0.05, 0.6, P.OAKS); g.rect(48.82, y, 0.05, 0.6, P.OAKS);
    }
    /* trestles with a plank being sawn */
    box(g, 45.9, y + 0.5, 1.6 * 0 + 0.0001, 0.0001, P.OAK);
    /* boatswain's store: strings of blocks, coils on pins, tar barrels */
    y = f(52.5);
    if (g.px > 8) for (i = 0; i < 6; i++) { x = 50.5 + i * 0.7; g.line(x, V.beamY(D, x), x, V.beamY(D, x) - 0.7, { stroke: P.HEMP, lw: 'fine' }); for (var k = 0; k < 3; k++) { var bs = 0.08 + ((i + k) % 3) * 0.04; g.ellipse(x, V.beamY(D, x) - 0.2 - k * 0.24, bs * 0.7, bs, { fill: '#a58a5a', stroke: INK, lw: 'hair' }); } }
    for (i = 0; i < 5; i++) V.coil(g, 50.6 + i * 0.75, f(50.6 + i * 0.75), 0.32, i % 2 ? '#a68c5c' : P.HEMP);
    for (i = 0; i < 3; i++) V.coil(g, 50.95 + i * 0.75, f(50.95 + i * 0.75) + 0.2, 0.28, '#b39a68');
    box(g, 54.0, f(54), 0.4, 0.55, P.TAR, 'hair'); box(g, 54.45, f(54.4), 0.35, 0.5, '#5a3e2a', 'hair');
    /* slatted deal bulkhead lines */
    if (g.px > 16) for (x = 45.6; x < 55; x += 0.15) if (x > 50.1 || x < 45.9) g.line(x, f(x) + 1.62, x, f(x) + 1.66, { stroke: P.OAKS, lw: 'hair' });
    V.lantern(g, D, 47.0, { pool: 0 }); V.lantern(g, D, 52.5, { pool: 0 });
  });
  B('saw trestles', function (g) { var y = f(46.8); [46.2, 47.3].forEach(function (x) { g.poly([x - 0.2, y, x - 0.08, y, x, y + 0.5, x + 0.08, y, x + 0.2, y, x + 0.05, y + 0.55, x - 0.05, y + 0.55], { fill: P.OAK, stroke: INK, lw: 'hair' }); }); box(g, 45.8, y + 0.55, 2.1, 0.07, '#c9a46a', 'hair'); if (g.px > 30) for (var i = 0; i < 8; i++) g.circle(46.4 + XS.hash(i, 1) * 1.2, y + 0.02, 0.03, '#e0c88e'); }, -12);
  po(46.6, 'hammer', C.idler(), { name: 'William Bunce', role: 'Carpenter', note: 'Making a new pump handle: the carpenter is responsible for the hull, the masts, the pumps and the boats.', facing: 1, at: [46.9, f(46.9)] });
  po(48.4, 'turn', C.idler(), { role: "Carpenter's crew", note: 'Grinding an adze. The boy turns the stone, he holds the edge.', facing: 1, minPx: 8 });
  po(49.05, 'turn', C.boy(), { role: "Ship's boy", note: 'Turning the grindstone. Slowly.', facing: -1, minPx: 9 });
  po(51.4, 'write', C.petty({ hat: 'none' }), { role: "Boatswain's yeoman", note: 'Ticking off the blocks issued for the new rigging of the mizzen topmast.', facing: 1 });
  po(53.3, 'haul', C.sailor(), { role: 'Seaman', note: 'Drawing a coil of two-inch rope for the forecastle.', facing: -1, minPx: 8 });

  /* ============================== HOLD: Z32 SPIRIT ROOM AND FISH ROOM (aft platform) ============================== */
  B('spirit + fish rooms', function (g) {
    var y = fa(9), i, x;
    /* below the platform: shingle and the narrowing run */
    g.push(); V.clipHull(g); V.band(g, 1.5, 11.5, function (x) { return x < 8 ? -5.55 + (8 - x) * 0.26 : -5.55; }, function (x) { return fa(x) - 0.25; }, { fill: '#5a4732' });
    if (g.px > 10) { var r = XS.rand(32), c = g.ctx; c.beginPath(); for (i = 0; i < 160; i++) { x = 2.0 + r() * 9.5; var yy = -5.5 + r() * 0.5 + (x < 8 ? (8 - x) * 0.26 : 0); c.moveTo(x + 0.03, yy); c.arc(x, yy, 0.03, 0, Math.PI * 2); } g.paint({ fill: '#8a7a62' }); }
    g.pop();
    /* platform beams */
    g.rect(1.0, fa(6) - 0.3, 10.5, 0.24, { fill: P.HOLDS, stroke: INK, lw: 'fine' });
    /* spirit room puncheons on their bilges, bungs up, two tiers */
    for (i = 0; i < 5; i++) V.cask(g, 7.95 + i * 0.7, y, 0.66, 0.95, { color: '#7a5434' });
    for (i = 0; i < 3; i++) V.cask(g, 8.3 + i * 0.7, y + 0.86, 0.66, 0.95, { color: '#6d4a2e' });
    /* shelf of copper measures and the hand pump */
    if (g.px > 14) { g.rect(10.3, y + 1.3, 1.1, 0.03, P.OAK); [10.35, 10.6, 10.82, 11.0].forEach(function (mx, j) { var h = [0.22, 0.17, 0.12, 0.08][j]; g.rect(mx, y + 1.33, h * 0.8, h, { fill: P.COPPER, stroke: INK, lw: 'hair' }); }); g.rect(11.1, y + 0.9, 0.05, 0.6, P.COPPER); }
    /* fish room: coal sacks, a few firkins */
    for (i = 0; i < 4; i++) g.rrect(5.6 + i * 0.52, fa(6.5), 0.5, 0.42, 0.12, { fill: '#3a3632', stroke: INK, lw: 'hair' });
    for (i = 0; i < 3; i++) g.rrect(5.85 + i * 0.52, fa(6.5) + 0.4, 0.5, 0.42, 0.12, { fill: '#45403a', stroke: INK, lw: 'hair' });
    [6.0, 6.5, 7.0].forEach(function (fx) { V.cask(g, fx, fa(6.5) + 0.8, 0.32, 0.38, { color: '#9a7448' }); });
    /* padlock */
    if (g.px > 26) { g.rect(7.9, fa(7.8) + 1.0, 0.1, 0.12, { fill: P.IRON, stroke: INK, lw: 'hair' }); }
    lantHold(g, 9.6, fa(9.6) + 1.95);
  });
  ph(9.0, fa(9), 'kneel+hammer', C.petty({ hat: 'none' }), { role: "Master's mate of the hold", note: 'Drawing off the day\'s rum into a breaker: half a pint a man, mixed with three of water at noon.', facing: 1, minPx: 6, at: [10.7, fa(10.7)], pose: 'pump' });
  ph(10.0, fa(10), 'inspect', C.lieut(), { role: 'Lieutenant', note: 'Watching the rum drawn. The spirit room is opened only with an officer present.', facing: 1, minPx: 7, at: [7.35, fa(7.35)] });
  ph(6.3, fa(6.3), 'reach', C.steward({ garmentColor: '#8a7a62' }), { role: "Purser's steward", note: 'Fetching a firkin of butter. It has been in the hold since Malta and smells like it.', facing: 1, minPx: 8 });

  /* ============================== Z33 AFTER HOLD ============================== */
  B('after hold', function (g) {
    var yb = V.HOLDY.aft, i;
    g.rect(11.6, -5.55, 9.6, yb + 5.55, { fill: '#6a5a46' });   /* shingle bed */
    /* provisions in tiers, bilge and cuntline: beef/pork tierces, pease and oatmeal barrels, beer butts */
    V.caskTiers(g, 11.7, 16.4, yb, 0.85, 0.65, 4, { color: '#8a6a40', seed: 1 });
    V.caskTiers(g, 17.0, 21.1, yb, 1.3, 1.2, 1, { color: '#7a5a38', seed: 2 });
    /* butter firkins, cheeses in racks, cases of lemon juice */
    box(g, 15.25, yb + 2.4, 1.7, 0.05, P.OAK); [15.3, 15.62, 15.94, 16.26].forEach(function (x) { g.rrect(x, yb + 2.45, 0.3, 0.18, 0.06, { fill: '#e8c869', stroke: INK, lw: 'hair' }); });
    if (g.px > 14) { for (i = 0; i < 3; i++) box(g, 12.0 + i * 0.5, -2.7, 0.45, 0.32, '#c9a46a', 'hair'); if (g.px > 34) { g.text('1803', 12.27, yb + 0.33, { size: 0.08, fill: '#e9e2d0', font: 'mono' }); g.text('PORK', 13.12, yb + 0.33, { size: 0.07, fill: '#e9e2d0', font: 'mono' }); } }
    /* dunnage billets */
    if (g.px > 12) for (i = 0; i < 10; i++) { var dx = 11.8 + i * 0.95; g.rect(dx, yb - 0.04 + (i % 3) * 0.6, 0.35, 0.06, { fill: '#b08d55', stroke: INK, lw: 'hair' }); }
    lantHold(g, 15.8, V.beamY('HOLD', 15.8) + 0.05);
  });
  ph(14.6, -2.70, 'kneel', C.petty({ hat: 'none' }), { name: 'James Banks', role: "Master's mate of the hold", note: 'Chalking off casks on his slate: everything struck up must be logged by number.', facing: 1, minPx: 6 });
  /* R3: the parbuckle: a bight of rope round a pork tierce, both parts led to the two holders who haul it out */
  B('parbuckle', function (g) { var y = -3.85; V.cask(g, 17.75, y, 0.72, 0.56, { color: '#8a6a40' });
    g.path(function (c) { c.moveTo(17.95, y + 0.56); c.quadraticCurveTo(17.6, y + 0.3, 17.95, y + 0.02); }, { stroke: P.HEMP, lw: 2 });
    g.polyline([[17.95, y + 0.56], [18.9 - 0.5, y + 1.02], [20.2 - 0.5, y + 1.02]], { stroke: P.HEMP, lw: 2 }); g.polyline([[17.95, y + 0.02], [18.9 - 0.45, y + 0.95], [20.2 - 0.45, y + 0.95]], { stroke: P.HEMP, lw: 2 });
    if (g.px > 20) { g.polyline([[17.95, y + 0.56], [18.9 - 0.5, y + 1.02], [20.2 - 0.5, y + 1.02]], { stroke: P.INK, lw: 'hair' }); g.polyline([[17.95, y + 0.02], [18.9 - 0.45, y + 0.95], [20.2 - 0.45, y + 0.95]], { stroke: P.INK, lw: 'hair' }); }
  }, -12);
  ph(17.35, -3.85, 'lever', C.sailor(), { role: 'Holder', note: 'Rousing out a pork cask with a handspike: the holders are the strongest and least skilled men aboard.', facing: 1, minPx: 7 });
  ph(18.9, -3.85, 'haul', C.sailor({ top: '#7a6a55' }), { role: 'Holder', note: 'Taking the strain on the parbuckle rope.', facing: -1, minPx: 7 });
  ph(20.2, -3.85, 'haul', C.sailor(), { role: 'Holder', facing: -1, minPx: 8 });
  ph(12.9, -2.70, 'kneel+hammer', C.idler({ garmentColor: '#6a4a30' }), { role: 'Cooper', note: 'Driving down a loose hoop. A leaky cask of salt pork is a cask of nothing in a month.', facing: 1, minPx: 7 });

  /* ============================== Z34 WELL AND SHOT LOCKERS (static) ============================== */
  B('well + shot lockers', function (g) {
    var x, y, i, pts;
    /* shot lockers: stout bins full of round shot */
    [[21.3, 22.5], [27.5, 28.7]].forEach(function (b) {
      box(g, b[0], -6.0, b[1] - b[0], 2.8, '#5a4228');
      pts = []; for (y = -5.9; y < -3.4; y += 0.14) for (x = b[0] + 0.1 + ((y * 7.14) % 2 > 1 ? 0.07 : 0); x < b[1] - 0.06; x += 0.155) pts.push(x, y);
      if (g.px > 9) g.dots(pts, 0.072, P.IRON); else g.rect(b[0] + 0.05, -5.95, b[1] - b[0] - 0.1, 2.5, P.IRON);
      g.rect(b[0], -3.25, b[1] - b[0], 0.08, { fill: P.OAKS, stroke: INK, lw: 'hair' });
      if (g.px > 30) for (i = 0; i < 3; i++) g.line(b[0] + 0.2 + i * 0.4, -3.3, b[0] + 0.25 + i * 0.4, -4.2, { stroke: '#8a4f2a', lw: 1, alpha: 0.6 });
    });
    /* the well: louvred planked box */
    g.rect(22.5, -6.0, 5.0, dy('ORL', 25) - 0.4 + 6.0, { fill: '#3b2c1d' });
    if (g.px > 10) { var c = g.ctx; c.beginPath(); for (y = -5.3; y < -1.8; y += 0.22) { c.moveTo(22.55, y); c.lineTo(27.45, y + 0.04); } g.paint({ stroke: '#55412c', lw: 'fine' }); }
    g.rect(22.5, -6.0, 0.08, 5.0, { fill: P.OAKS, stroke: INK, lw: 'hair' }); g.rect(27.42, -6.0, 0.08, 5.0, { fill: P.OAKS, stroke: INK, lw: 'hair' });
    /* limber boards and the bottom roller housing; well ladder */
    g.rect(22.6, -6.05, 4.8, 0.08, { fill: P.HOLDS }); K.ladder(g, 27.1, -5.9, -1.5, { color: P.OAKS, w: 0.32 });
    /* elm-tree pump tube going down through the bottom */
    g.rect(26.15, -6.6, 0.3, dy('MGD', 26.3) + 0.9 + 6.6, { fill: '#8c6b45', stroke: INK, lw: 'fine' }); if (g.px > 14) g.rect(26.24, -6.6, 0.12, 0.6, { fill: P.SEA2, stroke: INK, lw: 'hair' });
    /* sounding rod on its line */
    if (g.px > 18) { g.line(24.41, dy('LGD', 24.4), 24.41, -5.4, { stroke: P.HEMP, lw: 'hair' }); g.rect(24.39, -5.85, 0.04, 0.45, { fill: P.IRON }); }
  }, -19);
  ph(21.7, -3.17, 'crouch+inspect', C.sailor(), { role: 'Seaman', note: 'Filling a canvas sling with 32-pound shot to be hoisted up the main hatch for the garlands.', facing: 1, minPx: 7 });
  ph(28.2, -3.17, 'crouch', C.sailor({ top: '#2f4368' }), { role: 'Seaman', note: 'Chipping rust off a shot: it must fit the bore with a quarter-inch to spare.', facing: -1, minPx: 8 });
  S.walker({ critter: 'rat', role: 'Rat', route: [[27.1, -5.6], [27.1, -2.4]], mode: 'pingpong', speed: 0.6, scale: 0.55, minPx: 18, offset: 2 });

  /* ============================== Z35 MAIN HOLD ============================== */
  B('main hold', function (g) {
    var yb = V.HOLDY.main, x, i, r = XS.rand(35);
    /* iron pigs either side of the keelson, then shingle */
    g.rect(28.8, -5.55, 11.6, 0.2, { fill: '#2b2c30', stroke: INK, lw: 'hair' });
    if (g.px > 14) { var c = g.ctx; c.beginPath(); for (x = 28.8; x < 40.4; x += 0.9) { c.moveTo(x, -5.55); c.lineTo(x, -5.35); } g.paint({ stroke: '#55575d', lw: 'hair' }); }
    g.rect(28.8, -5.35, 11.6, yb + 5.35, { fill: '#7a6e5c' });
    if (g.px > 10) { var c2 = g.ctx; c2.beginPath(); for (i = 0; i < 180; i++) { x = 28.9 + r() * 11.4; var yy = -5.32 + r() * 0.4; c2.moveTo(x + 0.025, yy); c2.arc(x, yy, 0.025, 0, Math.PI * 2); } g.paint({ fill: '#9d927c' }); }
    /* water: leaguers in three tiers, the upper tier butts; skip the hatch square where a cask is hoisted */
    V.caskTiers(g, 28.9, 38.4, yb, 1.5, 0.95, 3, { color: '#86683f', seed: 4, skip: function (x, t) { return (t === 1 && x > 28.0 && x < 31.2) || (t === 2 && (x < 31.3 || (x > 31.6 && x < 34.6))); } });
    /* R4: riders: a fourth tier of smaller casks chocked in up to the orlop beams, leaving one open working face (31.6-34.6)
       where the cooper draws water, and the hatch square clear for the stay tackle */
    var yr = yb + 3 * 0.95 * 0.87, ytop = V.beamY('HOLD', 36) - 0.02;
    V.caskTiers(g, 34.6, 38.4, yr, 0.9, Math.min(0.6, ytop - yr), 1, { color: '#7d613b', seed: 9 });
    if (g.px > 12) { [35.5, 36.4, 37.3].forEach(function (x) { g.rect(x, yr + 0.58, 0.08, Math.max(0.02, ytop - yr - 0.58), { fill: P.OAKS, stroke: INK, lw: 'hair' }); }); }
    /* green slime on the old casks; chalked numbers */
    if (g.px > 26) { for (i = 0; i < 6; i++) { var gx = 29.2 + i * 1.55; g.rect(gx, yb + 0.02, 1.0, 0.1, { fill: '#5d7a3a', alpha: 0.5 }); g.text(String(41 + i), gx + 0.55, yb + 0.5, { size: 0.12, fill: '#efe9da', font: 'mono' }); } }
    /* coal bin */
    box(g, 38.5, yb, 2.0, 1.9, '#4a3a28'); g.poly([38.6, yb + 0.05, 40.4, yb + 0.05, 40.4, yb + 1.1, 39.6, yb + 1.45, 38.6, yb + 1.2], { fill: '#26262a', stroke: INK, lw: 'hair' });
    if (g.px > 16) { var c3 = g.ctx; c3.beginPath(); for (i = 0; i < 40; i++) { x = 38.7 + XS.hash(i, 2) * 1.6; var cy = yb + 0.2 + XS.hash(i, 5) * 1.0; c3.moveTo(x + 0.05, cy); c3.arc(x, cy, 0.05, 0, Math.PI * 2); } g.paint({ fill: '#3a3a40' }); }
    lantHold(g, 34.0, V.beamY('HOLD', 34) + 0.05);
  });
  ph(33.1, -3.12, 'kneel', C.idler({ garmentColor: '#6a4a30' }), { role: "Cooper's mate", note: 'Drawing water from a leaguer with a "thief", a long copper siphon, into a breaker for the scuttlebutt.', facing: 1, minPx: 6 });
  ph(33.95, -3.12, 'crouch', C.boy(), { role: "Ship's boy", note: 'Holding the lantern for the cooper. No naked flame is allowed in the hold.', facing: -1, carry: 'lantern', minPx: 8 });
  ph(34.55, -3.12, 'kneel+hammer', C.sailor(), { role: 'Holder', note: 'Chocking the third tier with wedges and billets so nothing can shift in a seaway.', facing: 1, minPx: 8 });
  S.walker({ critter: 'rat', role: 'Rat', route: [[32.9, -3.12], [34.3, -3.12]], mode: 'pingpong', speed: 1.4, scale: 0.55, minPx: 18 });

  /* ============================== Z36 GRAND MAGAZINE ============================== */
  B('grand magazine', function (g) {
    var y = -4.4, x, i, t;
    /* copper lining */
    g.rect(40.56, y, 10.6, dy('ORL', 46) - 0.4 - y, { fill: '#c28a5e' });
    if (g.px > 12) { var c = g.ctx; c.beginPath(); for (x = 41.0; x < 51.2; x += 0.6) { c.moveTo(x, y); c.lineTo(x, -1.6); } for (var yy = y + 0.6; yy < -1.6; yy += 0.6) { c.moveTo(40.6, yy); c.lineTo(51.1, yy); } g.paint({ stroke: P.VERD, lw: 'hair', alpha: 0.7 }); }
    /* the pallating: raised slatted floor over the charcoal void */
    g.rect(40.56, y - 0.25, 10.6, 0.25, { fill: '#2b2622' }); if (g.px > 14) for (x = 40.8; x < 51.1; x += 0.5) g.rect(x, y - 0.22, 0.25, 0.2, { fill: '#5a4a3a' });
    /* powder room: barrels on their bilges, ends towards us, five high */
    for (t = 0; t < 5; t++) for (x = 40.85 + (t % 2) * 0.21; x < 46.2; x += 0.43) {
      var cx = x, cy = y + 0.21 + t * 0.37;
      if (g.px * 0.42 < 5) { g.rect(cx - 0.21, cy - 0.21, 0.42, 0.42, '#8a6a40'); continue; }
      g.circle(cx, cy, 0.2, { fill: XS.col.shade('#9a7448', (XS.hash(cx * 5, t) - 0.5) * 0.25), stroke: INK, lw: 'hair' });
      if (g.px > 22) { g.circle(cx, cy, 0.16, { stroke: P.COPPER, lw: 'hair' }); }
      if (g.px > 60) g.text(XS.hash(cx * 3, t) > 0.5 ? 'LG' : 'FG', cx, cy, { size: 0.07, fill: '#e9e2d0', font: 'mono' });
    }
    /* filling room: lead floor, trough, measures, cartridge racks */
    g.rect(46.55, y, 2.6, 0.06, { fill: P.LEAD });
    box(g, 46.8, y + 0.06, 1.2, 0.4, '#8a6a40'); g.poly([46.9, y + 0.46, 47.9, y + 0.46, 47.75, y + 0.6, 47.05, y + 0.6], { fill: '#2b2622' });
    if (g.px > 14) { g.rect(48.1, y + 0.9, 1.0, 0.04, P.OAK); g.rect(48.1, y + 1.4, 1.0, 0.04, P.OAK); for (i = 0; i < 5; i++) { g.rrect(48.15 + i * 0.19, y + 0.94, 0.15, 0.4, 0.05, { fill: '#e8dfc4', stroke: INK, lw: 'hair' }); g.rect(48.15 + i * 0.19, y + 1.44, 0.15, 0.3, { fill: '#5a3e2a', stroke: INK, lw: 'hair' }); } [47.0, 47.3].forEach(function (mx) { g.rect(mx, y + 0.62, 0.14, 0.16, { fill: P.COPPER, stroke: INK, lw: 'hair' }); }); }
    /* light room: lanterns behind glazed copper bay windows; foremast casing */
    box(g, 49.32, y, 1.85, dy('ORL', 50) - 0.4 - y, '#3a3026');
    [-3.6, -2.5].forEach(function (wy) { g.rect(49.0, wy, 0.42, 0.55, { fill: '#f3e6a8', stroke: P.COPPER, lw: 'obj' }); if (g.px > 10) K.lamp(g, 49.6, wy + 0.27, { type: 'lantern', on: true, pool: 0, size: 0.17 }); });
    V.bucket(g, 50.5, y);
  });
  ph(43.4, -4.4, 'push', XS.costume.powderMonkey(V.seed(), { top: '#e7e2d3', bottom: '#e7e2d3', build: 0.95, hat: 'none' }), { role: 'Yeoman of the powder room', note: 'Turning barrels end for end so the powder does not cake. Felt slippers, pockets empty, no iron anywhere.', facing: 1, pose: function (t) { return { pose: 'push', u: t * 0.2 }; } });
  ph(44.9, -4.4, 'crouch+inspect', C.sailor({ top: '#e7e2d3', hat: 'none' }), { role: "Yeoman's mate", note: 'Checking a barrel head for the large-grain mark: LG for the great guns, FG for priming.', facing: -1, minPx: 8 });
  ph(47.5, -4.34, 'hammer', C.idler({ garmentColor: '#6a4a30', hat: 'none' }), { role: "Cooper's mate", note: 'Tightening a copper hoop with a copper mallet. An iron tool here could strike a spark.', facing: 1, minPx: 7, prop: 'hammer', propColor: '#b87a4b' });
  ph(50.85, -4.4, 'reach', C.sailor({ hat: 'none' }), { role: 'Lamp trimmer', note: 'Trimming the wicks in the light room, which has its own ladder and never opens into the magazine.', facing: -1, minPx: 8 });
  po(41.0, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: 'At the magazine scuttle. Only the gunner, his yeoman and their mates go below.', facing: 1, at: [39.6, f(39.6)] });

  /* ============================== Z37 FORE PEAK ============================== */
  B('fore peak', function (g) {
    var i, x, py = -3.0;
    g.push(); V.clipHull(g);
    /* firewood billets heaped on the stemson below the platform */
    for (i = 0; i < 14; i++) { x = 51.0 + (i % 7) * 0.32; var yb = V.peakY(x); if (yb > py - 0.2) continue; g.circle(x, yb + 0.1 + Math.floor(i / 7) * 0.19, 0.09, { fill: '#b08d55', stroke: INK, lw: 'hair' }); }
    /* the fore platform: tar and pitch barrels, oakum bales, spare cordage */
    g.rect(51.25, py - 0.12, 4.0, 0.12, { fill: P.OAKS, stroke: INK, lw: 'fine' });
    for (i = 0; i < 3; i++) V.cask(g, 51.4 + i * 0.55, py, 0.5, 0.55, { color: i % 2 ? P.TAR : '#4a3626' });
    V.cask(g, 51.65, py + 0.55, 0.5, 0.55, { color: P.TAR });
    for (i = 0; i < 2; i++) g.rrect(53.15 + i * 0.66, py, 0.62, 0.45, 0.1, { fill: '#a58a5a', stroke: INK, lw: 'hair' });
    g.rrect(53.45, py + 0.45, 0.62, 0.42, 0.1, { fill: '#b39a68', stroke: INK, lw: 'hair' });
    V.coil(g, 52.6, py + 0.55, 0.3, P.HEMP);
    /* breast hooks across the bow */
    [-2.3, -1.75].forEach(function (by) { var bx = V.stemX(by) - 0.5; g.poly([bx - 1.0, by, bx + 0.6, by, bx + 0.6, by + 0.25, bx - 1.0, by + 0.15], { cut: 'oak' }); });
    g.pop();
    lantHold(g, 52.4, -1.95);
  });
  ph(52.75, -3.0, 'carryStand', C.boy(), { role: "Ship's boy", note: 'Fetching a bale of oakum for the caulkers.', facing: -1, carry: 'bale', minPx: 8 });

  /* ============================== NAV: orlop extras, aft platform, magazine flat ============================== */
  S.floor('AFT_fish', 5.5, 7.6, fa(6.5), { label: 'the fish room', wander: false });
  S.floor('MAG_flat', 40.7, 46.3, -4.4, { label: 'the grand magazine', wander: false });
  S.link(V.floorAt('ORL', 5.6), 5.6, 'AFT_fish', 5.6, 'ladder');
  S.link(V.floorAt('ORL', 41.2), 41.2, 'MAG_flat', 41.2, 'ladder');
  /* orlop wanderers: idlers about their trades */
  S.wander({ n: 8, floors: V.floorIds('ORL'), costume: function (i) { return i % 3 === 0 ? C.idler() : i % 3 === 1 ? C.petty({ hat: 'none' }) : C.sailor(); }, role: function (i) { return ['Idler', "Boatswain's mate", 'Seaman'][i % 3]; }, notes: ['Fetching stores for his part of ship.', 'On an errand for the purser.', 'Below with a chit from the boatswain.'], seed: 31, roam: 0.1 });
});
