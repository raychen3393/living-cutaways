/* HMS VICTORY part: z-lgd.js — lower gun deck (32-pounders), "the gundeck".
   Z19 gunroom and tiller (static parts) · Z20 LGD aft · Z21 mainmast and chain-pump cisterns (static) · Z22 mess deck ·
   Z23 riding bitts and cable run · Z24 manger and hawse. Moving parts of capstans, pumps and steering are in mech.js. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, p = V.p, D = 'LGD';
  function B(name, fn, z, o) { return S.back(Object.assign({ z: z == null ? -20 : z, name: name }, o), fn); }
  function box(g, x, y, w, h, col, lw) { g.rect(x, y, w, h, { fill: col, stroke: INK, lw: lw || 'fine' }); }
  function f(x) { return dy(D, x); }
  V.MESS_LGD = [15.73, 19.08, 22.43, 32.48, 35.83, 39.18, 45.88];

  /* ============================== Z19 GUNROOM ============================== */
  B('gunroom', function (g) {
    var i;
    V.hutch(g, D, 0.4, 2.3, { col: '#d3ccb2', door: 1.5 });
    /* stern chase port (closed) beside the rudder head */
    g.rect(0.05, f(0.2) + 0.6, 0.22, 0.8, { fill: P.RED, stroke: INK, lw: 'fine' });
    /* long table made of sea chests, arms chests, pike rack on the far wall, bread barge */
    for (i = 0; i < 4; i++) box(g, 3.0 + i * 0.82, f(3.5 + i * 0.8), 0.78, 0.44, i % 2 ? '#6a4a30' : '#5a3e2a');
    box(g, 6.9, f(7.2), 1.4, 0.5, '#5c6b4f'); box(g, 7.1, f(7.2) + 0.5, 1.2, 0.45, '#56654a');
    box(g, 2.4, f(2.6) + 0.3, 2.3, 0.05, P.OAK, 'hair'); if (g.px > 9) for (i = 0; i < 20; i++) { var x = 2.5 + i * 0.11; g.line(x, f(x) + 0.3, x, V.beamY(D, x) - 0.3, { stroke: '#b99a66', lw: 1 }); }
    if (g.px > 14) { box(g, 8.45, f(8.5), 0.5, 0.36, P.LEAD); g.rect(1.3, V.beamY(D, 1.5) - 0.6, 0.4, 0.3, { fill: '#8f6d43', stroke: INK, lw: 'hair' }); }
    /* the sweep: greased oak arc under the beams on which the tiller end rides (end-on block + far half curving away) */
    var sy = V.beamY(D, 7.0); g.rect(6.88, sy - 0.14, 0.25, 0.12, { fill: P.OAKS, stroke: INK, lw: 'fine' }); g.path(function (c) { c.moveTo(7.0, sy - 0.08); c.quadraticCurveTo(8.2, sy - 0.02, 8.9, sy - 0.16); }, { stroke: P.OAKS, lw: 2 });
    /* relieving tackles coiled on the far wall */
    if (g.px > 12) { V.hangCoil(g, 5.5, f(5.5) + 1.5, 0.16); V.hangCoil(g, 6.0, f(6) + 1.5, 0.16); g.circle(5.5, f(5.5) + 1.54, 0.06, P.OAKS); g.circle(6.0, f(6) + 1.54, 0.06, P.OAKS); }
    g.rect(9.17, f(9.2), 0.06, 1.62, { fill: P.CANVAS, stroke: INK, lw: 'hair' });
    if (g.px > 8) { box(g, 6.27, f(6.3), 0.34, 0.42, P.OAKS, 'hair'); }
    V.lantern(g, D, 4.5);
  });
  V.rivers = p(D, 2.6, 'kneel+point', C.warrant(), { name: 'William Rivers', role: 'Gunner', note: 'Keeper of the guns, powder and small arms, and of the youngest boys, who live here under his eye.', facing: 1 });
  [3.2, 4.0, 4.85, 5.65].forEach(function (x, i) { p(D, x + 0.1, i === 1 ? 'sit+write' : 'sit+read', i < 2 ? C.mid({ hat: 'none', build: 0.7 }) : C.boy(), { role: i < 2 ? 'Volunteer, first class' : "Ship's boy", note: 'Navigation sums on a slate: the day\'s work, by dead reckoning.', facing: i % 2 ? -1 : 1, dy: 0.02, prop: i === 1 ? undefined : 'book', minPx: i > 1 ? 9 : 0 }); });
  /* R4: the quarter gunners sit up to their work at the arms chest (a stool, the lead box), not sprawled feet-to-feet */
  p(D, 8.6, 'sit+read', C.petty(), { role: 'Quarter gunner', note: 'Making wads: rings of old rope-yarn that hold the shot in the barrel.', facing: -1 });
  p(D, 6.45, 'sit+write', C.petty(), { role: 'Quarter gunner', note: 'Filling goose quills with powder paste to make priming tubes.', facing: 1, minPx: 9 });
  p(D, 7.55, 'reach', C.petty(), { role: 'Yeoman of the powder room', note: 'Greasing the sweep so the tiller slides easily.', facing: 1, minPx: 9 });
  S.walker({ critter: 'rat', role: 'Mouse', route: [[3, f(3) + 0.44], [6.2, f(6.2) + 0.44]], mode: 'pingpong', speed: 0.9, minPx: 24, stops: [{ i: 1, dur: 6, pose: 'stand' }], critterOpts: {}, scale: 0.6 });

  /* ============================== Z20 LGD AFT ============================== */
  B('LGD aft', function (g) {
    V.MESS_LGD.forEach(function (x) { if (x < 23) V.messTable(g, D, x); });
    [10.2, 12.1, 16.6, 20.0].forEach(function (x, j) { V.bag(g, D, x, j); });
    /* mess shelves on the far wall with bowls, square plates and horn mugs */
    [16.0, 19.4].forEach(function (x) { if (g.px > 18) K.shelf(g, x - 0.4, f(x) + 1.25, 0.8, 0.32, { goods: 'tins', rows: 1 }); });
    if (g.px > 10) { g.line(11.6, f(11.6), 11.6, f(11.6) + 0.9, { stroke: P.IRON, lw: 'fine' }); g.line(13.4, f(13.4) + 0.9, 15.2, f(15.2) + 0.9, { stroke: P.HEMP, lw: 'fine' }); }
    V.lantern(g, D, 13.0); V.lantern(g, D, 20.6);
  });
  V.mess(D, 15.73, { n: 6, notes: ['Scrimshaw: scratching a ship on a whale tooth with a sail needle.', 'Yarning about the chase to the West Indies.', 'Sewing.'], poses: ['sit+write', 'sit', 'sit', 'sit+drink'] });
  V.mess(D, 19.08, { n: 6, notes: ['Asleep sitting up.', 'Mending a hammock clew.', 'Whittling a model of the ship.'], poses: ['sit', 'sit+write', 'sit+read', 'sit'], shift: 1 });
  V.mess(D, 22.43, { n: 4, notes: ['Waiting for dinner. It is pork and pease today.'], poses: ['sit', 'sit+drink', 'sit', 'sit'] });
  p(D, 10.0, 'sit+violin', C.sailor(), { role: 'Fiddler', note: 'Scraping out "The Sailor\'s Hornpipe" on a fiddle with three strings.', facing: 1 });
  p(D, 10.9, 'dance', C.sailor(), { role: 'Seaman', note: 'Dancing a hornpipe between the guns.', facing: -1 }); p(D, 11.45, 'dance', C.sailor(), { role: 'Seaman', note: 'Dancing: the Navy thinks it good exercise.', facing: -1, phase: 0.4, minPx: 8 });
  p(D, 13.1, 'guard', C.marine({ prop: 'musket' }), { role: 'Marine sentry', note: 'At the cockpit ladder. Below him are the spirit room and the after magazine.', facing: -1 });
  p(D, 9.8, 'clap', C.boy(), { role: "Ship's boy", facing: 1, minPx: 10 }); p(D, 21.3, 'run', C.boy(), { role: "Ship's boy", note: 'Skylarking.', facing: 1, minPx: 12, pose: function (t) { return { pose: 'run', u: t * 2 }; } });
  [[16.8, 'stand', -1], [14.2, 'talk', 1], [12.9, 'lean', 1]].forEach(function (a) { p(D, a[0], a[1], C.sailor(), { role: 'Seaman, watch below', facing: a[2], minPx: 11 }); });

  /* ============================== Z21 MAINMAST, PUMP CISTERNS (static) ============================== */
  B('pump cisterns', function (g) {
    var y = f(23.6);
    /* shot garland ring round the mainmast */
    box(g, 24.25, y + 0.1, 1.5, 0.1, P.OAK, 'hair'); if (g.px > 14) { var pts = [], i; for (i = 0; i < 9; i++) pts.push(24.35 + i * 0.165, y + 0.26); g.dots(pts, 0.078, P.IRON); }
    /* pump dales: square wooden pipes leading to the ship's side */
    g.rect(22.4, y + 0.22, 0.65, 0.22, { fill: P.OAKS, stroke: INK, lw: 'hair' });
    /* turned stanchions carrying the crank shafts */
    [19.2, 21.0, 22.6, 26.0, 28.2].forEach(function (x) { g.rect(x - 0.05, f(x), 0.1, 1.05, { fill: P.OAK, stroke: INK, lw: 'fine' }); g.rect(x - 0.1, f(x), 0.2, 0.08, { fill: P.OAKS, stroke: INK, lw: 'hair' }); g.rect(x - 0.08, f(x) + 0.97, 0.16, 0.14, { fill: P.IRON, stroke: INK, lw: 'hair' }); });
    /* sounding pipe */
    g.rect(24.38, y, 0.06, 0.5, { fill: P.LEAD, stroke: INK, lw: 'hair' });
  }, -14);
  p(D, 26.9, 'stand', C.sailor(), { role: 'Seaman', facing: -1, minPx: 10 }); p(D, 21.8, 'lean', C.sailor(), { role: 'Seaman', note: 'Leaning on a pump crank he is glad not to be turning.', facing: 1, minPx: 9 });
  p(D, 27.6, 'crouch+inspect', C.petty(), { role: 'Quarter gunner', note: 'Greasing the pump-shaft bearings with tallow.', facing: -1, minPx: 9 });

  /* ============================== Z22 MESS DECK ============================== */
  B('mess deck', function (g) {
    V.MESS_LGD.forEach(function (x) { if (x > 23 && x < 42) V.messTable(g, D, x); });
    /* hammock battens under the beams with hooks every 14 inches; ditty bags and hats on pegs */
    if (g.px > 18) { var x, c = g.ctx; c.beginPath(); for (x = 31.6; x < 40.5; x += 0.36) { c.moveTo(x, V.beamY(D, x)); c.lineTo(x, V.beamY(D, x) - 0.06); } g.paint({ stroke: P.IRON, lw: 'fine' }); [31.7, 34.0, 36.8, 40.3].forEach(function (xx, j) { V.bag(g, D, xx, j); }); [33.3, 36.6, 40.0].forEach(function (xx) { K.shelf(g, xx - 0.4, f(xx) + 1.25, 0.8, 0.32, { goods: 'tins', rows: 1 }); }); }
    if (g.px > 10) { g.line(28.2, f(28.2), 28.2, f(28.2) + 0.9, { stroke: P.IRON, lw: 'fine' }); g.line(31.4, f(31.4), 31.4, f(31.4) + 0.9, { stroke: P.IRON, lw: 'fine' }); g.line(29.95, f(30) + 0.9, 31.4, f(31.4) + 0.9, { stroke: P.HEMP, lw: 'fine' }); }
    /* bread barges and a water cask being rolled */
    if (g.px > 14) [33.4, 36.75, 40.1].forEach(function (x) { box(g, x, f(x), 0.42, 0.3, P.LEAD, 'hair'); });
    V.lantern(g, D, 33.3); V.lantern(g, D, 38.4); V.lantern(g, D, 27.2, { pool: 1.5 });
  });
  V.mess(D, 32.48, { n: 6, notes: ['"Who shall have this?" One man turns his back and names who gets each portion, so nobody can pick.', 'Tapping weevils out of a biscuit.', 'Carving a spoon from a beef bone.'], poses: ['sit', 'sit+eat', 'sit', 'sit+drink'] });
  V.mess(D, 35.83, { n: 6, notes: ['Playing crown and anchor with a home-made board.', 'A Maltese seaman: about 22 nationalities serve in Victory.', 'Splicing an eye in his knife lanyard.'], poses: ['sit+write', 'sit', 'sit+read', 'sit'], shift: 3 });
  V.mess(D, 39.18, { n: 6, notes: ['An American, pressed out of a merchantman off Lisbon.', 'Singing, quietly, a forebitter with forty verses.', 'Sewing a sea-bag.'], poses: ['sit', 'sit', 'sit+eat', 'sit+drink'], shift: 2 });
  S.walker({ role: "Cooper's mate", note: 'Rolling an empty water cask to the main hatch to be struck down into the hold.', costume: C.idler(), route: V.path(D, 33.6, 31.6), mode: 'pingpong', speed: 0.4, gait: 'push', stops: [{ i: 1, dur: 7, pose: 'stand' }, { i: 0, dur: 9, pose: 'talk' }], minPx: 6 });
  S.mid({ z: 49, name: 'rolled cask', minPx: 6, bbox: [30.6, 0.6, 34, 1.8] }, function (g, t) { var w = S.people, x = 32.2; g.circle(x - 0.9, f(x) + 0.36, 0.36, { fill: '#9a7448', stroke: INK, lw: 'fine' }); if (g.px > 16) { g.circle(x - 0.9, f(x) + 0.36, 0.28, { stroke: P.OAKS, lw: 'hair' }); g.circle(x - 0.9, f(x) + 0.36, 0.03, P.INK); } });
  p(D, 30.6, 'carryStand', C.steward({ garmentColor: '#8a7a62' }), { role: "Purser's steward", note: 'With a lantern and a list, checking the mess numbers.', facing: 1, carry: 'lantern', minPx: 8 });
  [[34.6 + 1.9, 'stand', -1], [29.6, 'talk', 1], [41.4, 'lean', -1], [37.6, 'sitGround', 1], [27.9, 'listen', -1], [34.0, 'sitGround', -1], [31.2, 'stand', 1], [40.4, 'crouch', 1]].forEach(function (a, i) { p(D, a[0], a[1], i % 4 === 3 ? C.boy() : C.sailor(), { role: i % 4 === 3 ? "Ship's boy" : 'Seaman, watch below', facing: a[2], minPx: 11 }); });

  /* ============================== Z23 RIDING BITTS AND CABLE RUN ============================== */
  B('riding bitts', function (g) {
    V.messTable(g, D, 45.88);
    [43.6, 46.2].forEach(function (x) { var y = f(x); g.rect(x - 0.28, y, 0.55, 1.35, { fill: P.OAK, stroke: INK, lw: 'obj' }); g.rect(x - 0.3, y + 1.3, 0.6, 0.08, { fill: P.IRON, stroke: INK, lw: 'hair' }); g.rect(x + 0.27, y + 0.62, 0.45, 0.45, { fill: P.OAKS, stroke: INK, lw: 'obj' }); g.poly([x + 0.72, y, x + 1.5, y, x + 0.72, y + 0.62], { fill: P.OAK, stroke: INK, lw: 'fine' }); if (g.px > 30) { g.arc(x + 0.5, y + 0.62, 0.14, 0.4, 2.7, { stroke: '#2f2118', lw: 'hair' }); g.arc(x + 0.5, y + 0.62, 0.28, 0.6, 2.5, { stroke: '#2f2118', lw: 'hair' }); } });
    /* rollers in the deck, deck stoppers on ringbolts, hawse bucklers */
    if (g.px > 10) { [48.5, 52.0].forEach(function (x) { g.rrect(x - 0.3, f(x), 0.6, 0.16, 0.08, { fill: P.OAKS, stroke: INK, lw: 'hair' }); }); [44.6, 47.4, 49.0, 51.2].forEach(function (x) { g.circle(x, f(x) + 0.05, 0.05, { stroke: P.IRON, lw: 'fine' }); g.path(function (c) { c.moveTo(x, f(x) + 0.05); c.quadraticCurveTo(x + 0.3, f(x) + 0.16, x + 0.6, f(x) + 0.04); }, { stroke: P.HEMP, lw: 1.3 }); }); }
    V.lantern(g, D, 47.6); V.lantern(g, D, 52.4, { pool: 1.6 });
  }, -14);
  V.mess(D, 45.88, { n: 6, notes: ['Forecastle men mess together: the oldest hands in the ship.', 'Explaining how it was done in the last war.'], poses: ['sit', 'sit+drink', 'sit', 'sit+eat'], costume: C.old, shift: 1 });
  p(D, 48.0, 'crouch+inspect', C.petty(), { role: 'Quarter gunner', note: 'Checking a breeching for chafe where it passes through the ringbolt.', facing: -1 });
  p(D, 51.3, 'kneel', C.sailor(), { role: 'Seaman', note: 'Working tallow into a truck axle so the gun will run out freely.', facing: -1, minPx: 8 }); p(D, 52.2, 'crouch', C.sailor(), { role: 'Seaman', facing: -1, minPx: 10 });
  [[42.9, 'stand', 1], [49.0, 'talk', -1], [44.7, 'lean', -1], [53.0, 'stand', -1]].forEach(function (a) { p(D, a[0], a[1], C.sailor(), { role: 'Seaman, watch below', facing: a[2], minPx: 11 }); });

  /* ============================== Z24 MANGER AND HAWSE ============================== */
  B('manger', function (g) {
    /* hawse hole, lead-lined, plugged, with its canvas hawse bag */
    var hx = V.stemX(1.9) - 0.5; g.circle(hx, 1.9, 0.27, { fill: P.LEAD, stroke: INK, lw: 'fine' }); g.circle(hx, 1.9, 0.19, { fill: P.CANVASS, stroke: INK, lw: 'hair' }); g.circle(hx - 0.55, 2.0, 0.24, { fill: P.LEAD, stroke: INK, lw: 'hair', alpha: 0.6 });
    /* hay, a coop of ducks */
    g.rrect(54.0, f(54.2), 0.9, 0.5, 0.08, { fill: '#c9b05a', stroke: INK, lw: 'fine' }); if (g.px > 20) { g.line(54.3, f(54.2), 54.3, f(54.2) + 0.5, { stroke: P.HEMP, lw: 'hair' }); g.line(54.6, f(54.2), 54.6, f(54.2) + 0.5, { stroke: P.HEMP, lw: 'hair' }); }
    box(g, 55.9, f(56) + 0.0, 0.7, 0.42, '#b99a66'); if (g.px > 20) for (var i = 1; i < 7; i++) g.line(55.9 + i * 0.1, f(56) + 0.03, 55.9 + i * 0.1, f(56) + 0.4, { stroke: INK, lw: 'hair' });
  });
  S.person({ critter: 'victoryBeast', role: 'Pig', note: 'The manger doubles as the sty. Sea water coming in at the hawse holes washes it out.', at: [54.9, f(54.9)], facing: -1, scale: 0.4, critterOpts: { kind: 'pig', seed: 0 }, z: 30, minPx: 10 });
  S.person({ critter: 'victoryBeast', role: 'Goat', note: 'Tethered to a ringbolt.', at: [55.6, f(55.6)], facing: 1, scale: 0.5, critterOpts: { kind: 'goat', seed: 1 }, z: 30, minPx: 10 });
  p(D, 54.4, 'shovel', C.boy(), { role: "Ship's boy", note: 'Mucking out the manger with a wooden shovel.', facing: 1 });
  p(D, 56.0, 'stand', C.idler({ garmentColor: '#7a3a34' }), { role: 'Butcher', note: 'An able seaman who was a butcher ashore. Sharpening his knife: the pig knows.', facing: -1, prop: 'tool', minPx: 8 });
});
