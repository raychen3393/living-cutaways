/* TITANIC part — people the zone files left out: the engine-room, turbine-room and dynamo-room watch (Z14–Z16),
   the quintet in the reception room and the Captain's dinner party (Action A2). Stories live in stories.js. */
XS.part('titanic', function (S) {
  var T = S.T, Y = T.Y, DK = T.DK, CO = T.CO, Cs = XS.costume, ER = -8.0, TR = DK.tank + 0.57, DR = DK.tank;
  var eng = function (s, o) { return Cs.shipOfficer(s, Object.assign({ top: '#1f2a44', bottom: '#1f2a44', hat: 'peaked', cuffs: '#d8a93b' }, o || {})); };
  var P = function (x, y, cs, pose, o) { o = o || {}; o.costume = cs; o.pose = pose; o.at = [x, y]; return S.person(o); };

  /* Z14 reciprocating engine room: starting platform, floor and galleries */
  P(159.0, ER, eng(1500, { moustache: true }), function (t) { var a = T.aT('slow'); return a >= 0 && (a < 4 || (a >= 30 && a < 34)) ? 'lever' : 'inspect'; }, { facing: 1, name: 'John Hesketh', role: 'Second Engineer (engineer of the watch)',
    note: function () { var a = T.aT('slow'); return a >= 0 && a < 34 ? 'Answering the telegraph: throttling the main stop valve by hand.' : 'At the starting platform, one eye on the telegraph dial and one on the gauges.'; } });
  P(157.95, ER, eng(1501, { hat: 'none' }), 'write', { facing: -1, role: 'Junior engineer', note: 'Writing up the engine-room log: revolutions, steam, vacuum, every hour.' });
  P(161.9, ER, CO.greaser(1502), 'crouch+inspect', { facing: 1, role: 'Greaser', note: 'Watching a crank-pin oil cup: the crank swings past his face 75 times a minute.' });
  P(169.1, ER, CO.greaser(1503, { hat: 'none' }), function (t) { return XS.loop(t, 9, 0.3) < 0.6 ? 'mop' : 'stand'; }, { facing: -1, role: 'Greaser', note: 'Wiping oil off the floor plates. Everything here is kept bright.' });
  P(165.3, -4.6, CO.greaser(1504), 'reach', { facing: 1, role: 'Greaser', note: 'Feeling a crosshead guide for heat with the back of his hand.' });
  P(170.4, 1.15, CO.greaser(1505, { top: '#e9e4d6' }), 'inspect', { facing: -1, role: 'Greaser', note: 'Topping up the lubricators on the cylinder tops.' });
  P(170.55, T.Y('D', 170.5) + 1.3, CO.greaser(1507, { top: '#5a6a8a' }), function (t) { return { pose: 'ladder', u: XS.pingpong(t, 14) * 2.2 }; }, { facing: 1, z: 30, role: 'Greaser', note: 'On the casing ladder, checking the skylight gear and the vent fans.' });
  P(175.3, ER, CO.greaser(1506), 'turn', { facing: -1, role: 'Refrigerating greaser', note: 'Minding the CO2 compressors that chill the brine for the cold rooms.' });
  /* Z15 turbine room, Z16 dynamo room */
  P(181.0, TR, eng(1510), 'inspect', { facing: 1, role: 'Junior engineer', note: function () { return S.state.turb > 0.5 ? 'Watching the vacuum gauge: the turbine needs 28 inches of vacuum.' : 'The change-over valves have sent the exhaust straight to the condensers; the turbine is idling.'; } });
  P(192.2, TR, CO.greaser(1511), 'turn', { facing: -1, role: 'Greaser', note: 'Adjusting a feed-pump valve: condensed steam goes back to the boilers as feed water.' });
  P(191.8, -1.85, CO.greaser(1512, { hat: 'none' }), 'hammer', { facing: 1, role: 'Engine-room fitter', note: 'Making a new gland nut on the workshop bench.' });
  P(200.8, DR, CO.greaser(1515, { top: '#5a4a3a', bottom: '#5a4a3a' }), 'inspect', { facing: 1, role: 'Electrician', note: 'Checking the brushes of a 400 kW dynamo: four of them light the whole ship at 100 volts.' });
  P(208.6, DR, CO.greaser(1516, { top: '#5a4a3a', bottom: '#5a4a3a' }), 'write', { facing: -1, role: 'Electrician', note: 'Logging the load: 10,000 lamps and 562 electric heaters.' });
  P(197.4, DR, CO.greaser(1518, { top: '#5a4a3a', bottom: '#5a4a3a' }), 'sweep', { facing: 1, role: 'Electrician\'s mate', note: 'Sweeping carbon dust from round the brush gear.' });
  P(204.9, DR, CO.greaser(1519, { top: '#e9e4d6', hat: 'none' }), 'turn', { facing: -1, role: 'Greaser', note: 'Feeding oil to the main bearings of a dynamo engine.' });
  P(211.2, DR, CO.greaser(1520, { top: '#5a4a3a', bottom: '#5a4a3a' }), 'listen', { facing: 1, role: 'Electrician', note: 'Taking an order from the switchboard gallery.' });
  P(203.4, DR, eng(1521), 'inspect', { facing: 1, role: 'Junior electrical engineer', note: 'Watching the tachometers: the sets run at 325 revolutions a minute.' });
  P(212.6, -4.29, eng(1517, { hat: 'none' }), 'lever', { facing: 1, name: 'Peter Sloan', role: 'Chief Electrician', note: 'At the main switchboard.' });

  /* A2: the quintet plays in the reception room, the Captain dines in the restaurant */
  var din = function () { return T.din(); };
  [[98.0, 'violin'], [98.8, 'violin'], [99.7, 'viola'], [96.2, 'piano']].forEach(function (d, i) {
    P(d[0], Y('D', d[0]), Cs.bandsman(1520 + i), function (t) { return d[1] === 'piano' ? 'sit+type' : { pose: 'eat', prop: 'baton' }; }, { facing: i === 3 ? 1 : -1, z: 52,
      hidden: function () { return din() < 18; }, name: i === 0 ? 'Wallace Hartley' : undefined, role: 'Musician (' + d[1] + ')', note: i === 0 ? 'Bandmaster, 33, leading the quintet: waltzes and selections from the light operas.' : 'Playing for the guests gathering before dinner.' }); });
  P(166.55, Y('B', 166.5), CO.officer(1525, { hair: '#f0f0f0', beard: true, cuffs: '#d8a93b', hat: 'none' }), function (t) { return (t % 9) < 3 ? 'sit+drink' : (t % 9) < 6 ? 'sit+eat' : 'sit'; }, { facing: -1,
    hidden: function () { return din() < 40; }, name: 'Captain Edward J. Smith', role: 'Master, dining out', note: 'Tonight he is the guest of the Widener family at a private party in the restaurant, not at his own table in the saloon.' });
  T.captainAway = function () { return din() >= 40; };

  /* Z36 the second-class lift: one car, F deck to the boat deck (about 17 m), on a fixed 80 s round of calls */
  var LX = 202.6, ly = function (d) { return Y(d, LX); };
  var LK = [[0, 'F'], [6, 'F'], [16, 'C'], [24, 'C'], [36, 'boat'], [44, 'boat'], [52, 'B'], [60, 'B'], [72, 'F'], [80, 'F']];
  T.lift2Y = function (t) { var u = XS.loop(t, 80) * 80, i; for (i = 1; i < LK.length; i++) if (u <= LK[i][0]) { var a = LK[i - 1], b = LK[i], k = (u - a[0]) / (b[0] - a[0]); k = k * k * (3 - 2 * k); return ly(a[1]) + (ly(b[1]) - ly(a[1])) * k; } return ly('F'); };
  T.lift2Open = function (t) { var u = XS.loop(t, 80) * 80; for (var i = 0; i < LK.length - 1; i++) if (LK[i][1] === LK[i + 1][1] && u >= LK[i][0] && u < LK[i + 1][0]) return Math.min(1, Math.min(u - LK[i][0], LK[i + 1][0] - u) / 1.2); return 0; };
  var car2 = S.frame(function (t) { return [LX, T.lift2Y(t), 0, 1]; }, { bbox: [201.4, 0.4, 203.8, 23.5] });
  S.mid({ z: 40, name: 'lift 2 car', minPx: 4, bbox: [201.5, 0.4, 203.7, 24] }, function (g, t) {
    var yc = T.lift2Y(t), top = ly('boat') + 2.75, op = T.lift2Open(t), INK = XS.INK;
    g.line(LX - 0.25, yc + 2.25, LX - 0.25, top, { stroke: '#2a2d36', lw: 'hair' }); g.line(LX + 0.25, yc + 2.25, LX + 0.25, top, { stroke: '#2a2d36', lw: 'hair' });
    g.rect(LX - 0.8, yc, 1.6, 2.25, { fill: '#b98a52', stroke: INK, lw: 'fine' }); g.rect(LX - 0.72, yc + 0.06, 1.44, 2.1, { fill: '#e9d2a6' }); g.rect(LX - 0.8, yc + 2.15, 1.6, 0.1, { fill: '#6b4a2a' });
    if (g.px > 10) { var c = g.ctx, x, w = 1.44 * (1 - 0.75 * op); c.beginPath(); for (x = LX - 0.72; x <= LX - 0.72 + w + 0.001; x += w / 6) { c.moveTo(x, yc + 0.05); c.lineTo(x, yc + 2.12); } g.paint({ stroke: '#8a6a3a', lw: 'hair' }); }
    g.rect(LX - 0.3, top - 0.1, 0.6, 0.5, { fill: '#55585f', stroke: INK, lw: 'hair' }); g.circle(LX, top + 0.1, 0.22, { fill: '#8a8f98', stroke: INK, lw: 'hair' });
    // guide rails, counterweight running opposite the car, folding landing gates at each stop
    g.rect(LX - 0.92, ly('F'), 0.05, top - ly('F'), { fill: '#8a8f98' }); g.rect(LX + 0.87, ly('F'), 0.05, top - ly('F'), { fill: '#8a8f98' });
    var cw = ly('F') + ly('boat') - yc + 0.4; g.line(LX + 0.78, cw + 1.0, LX + 0.78, top, { stroke: '#2a2d36', lw: 'hair' }); g.rect(LX + 0.68, cw, 0.2, 1.0, { fill: '#4a4d58', stroke: INK, lw: 'hair' });
    if (g.px > 10) ['F', 'E', 'D', 'C', 'B', 'A', 'boat'].forEach(function (d) { var y = ly(d), c = g.ctx, x, here = Math.abs(yc - y) < 0.05; g.rect(LX - 0.95, y + 2.3, 1.9, 0.08, { fill: here ? '#ffd76a' : '#b8a070', stroke: INK, lw: 'hair' });
      if (!(here && op > 0.3)) { c.beginPath(); for (x = LX - 0.95; x < LX + 0.95; x += 0.19) { c.moveTo(x, y); c.lineTo(x + 0.19, y + 2.3); c.moveTo(x + 0.19, y); c.lineTo(x, y + 2.3); } g.paint({ stroke: 'rgba(200,170,110,0.6)', lw: 'hair' }); } });
  });
  S.person({ frame: car2, at: [0.35, 0.02], costume: CO.bellboy(1530), facing: -1, z: 41, pose: function (t) { return T.lift2Open(t) > 0.5 ? 'point' : 'stand'; }, role: 'Lift attendant (second class)',
    note: 'The only lift in second class: six decks from F to the boat deck. A rare luxury in 1912.' });
  S.person({ frame: car2, at: [-0.3, 0.02], costume: Cs.edw2nd(1531), facing: 1, z: 41, hidden: function (t) { var u = XS.loop(t, 80) * 80; return !(u > 21 && u < 47); }, role: 'Second-class passenger', note: 'Going up for a walk on the boat deck before dinner.' });
});
