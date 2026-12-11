/* OILRIG part: people outside the zone files — helideck crew (Z01), telecom technician on the mast (Z02),
   the spider deck and under-deck crews (Z28: scaffolders, rope access, blasters), the wanderers who walk the green
   escape routes on the three process decks, and small under-deck fittings they work on. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, K = XS.kit, C = R.C, INK = C.ink, cs = R.cos, sin = Math.sin;

  /* ---------------- Z01 helideck ---------------- */
  function tabard(k, s, txt) { return cs(k, s, { garment: 'hivis', garmentColor: '#e8e020' }); }
  S.person({ name: 'Dougie Fraser', role: 'Helicopter landing officer (HLO)', costume: tabard('DK', 501), at: [-46.6, 57], facing: -1,
    pose: function (t, S) { var h = R.heliT(S); return h > 20 && h < 36 ? { pose: 'pointUp', note: 'Watching the helicopter in: he can wave it off with a red light' } : h >= 36 && h < 90 ? { pose: 'wave', note: 'Signalling passengers to walk round the front of the helicopter, never near the tail rotor' } : { pose: 'lookout', prop: 'radio', note: 'Standing by at the stair head, radio in hand: the next flight is due at 12:31' }; } });
  [[-70.4, 55.8], [-45.6, 55.8]].forEach(function (p, k) {
    S.person({ role: 'Helideck fireman', costume: XS.costume.firefighter(510 + k, { top: '#b9bdbf', bottom: '#b9bdbf', hat: 'helmet', hatColor: '#d9dcd8' }), at: p, facing: k ? -1 : 1,
      pose: function (t, S) { var h = R.heliT(S); return h > 15 && h < 98 ? 'guard' : 'stand'; }, note: 'At a foam monitor in a silver proximity suit, ready if a helicopter crashes or burns' });
  });
  S.person({ role: 'Helideck assistant (HDA)', costume: tabard('DK', 512), at: [-43.6, 52], pose: 'push', facing: -1, carry: 'suitcase', note: 'With the baggage trolley on the roof walkway, waiting for the flight' });
  S.back({ z: -20, name: 'Z01 foam platforms + trolley', bbox: [-72, 52, -42, 57] }, function (g) {
    [-70.4, -45.6].forEach(function (x) { g.rect(x - 0.8, 55.7, 1.6, 0.1, { fill: '#8a949a', stroke: INK, lw: 'hair' }); g.line(x + (x < -60 ? 0.5 : -0.5), 55.8, x + (x < -60 ? 0.5 : -0.5), 56.9, { stroke: C.fire, lw: 'fine' }); g.circle(x + (x < -60 ? 0.6 : -0.6), 56.9, 0.12, C.fire); });
    g.rect(-44.6, 52, 1.6, 0.6, { fill: '#9aa3a8', stroke: INK, lw: 'hair' }); g.circle(-44.3, 52.1, 0.1, '#2a2d33'); g.circle(-43.3, 52.1, 0.1, '#2a2d33');
    if (g.px > 14) { g.rect(-44.5, 52.6, 0.6, 0.4, { fill: '#2f4a7a', stroke: INK, lw: 'hair' }); g.rect(-43.8, 52.6, 0.5, 0.35, { fill: '#7a2f2a', stroke: INK, lw: 'hair' }); }
  });

  /* ---------------- Z02 telecom technician ---------------- */
  S.person({ role: 'Telecom technician', costume: cs('CN', 520, { pack: 'pack', packColor: '#2a2d33' }), at: [-37.4, 57.42], pose: 'press', facing: 1, note: 'Clipped on to the mast with twin lanyards, re-terminating a microwave feeder cable' });

  /* ---------------- Z28 spider deck + under-deck ---------------- */
  S.back({ z: -18, name: 'Z28 scaffold cage + blast tent + rope anchors', bbox: [-33, 11, 15, 22.6] }, function (g) {
    var i, y;
    // hanging tube-and-fitting scaffold under the deck, three lifts of boards
    for (i = 0; i < 5; i++) { var x = -6 + i * 4; g.line(x, 12, x, 22.4, { stroke: '#9aa3a8', lw: 'fine' }); }
    [13.5, 16, 18.5].forEach(function (yy) { g.line(-6.2, yy, 10.2, yy, { stroke: '#9aa3a8', lw: 'fine' }); g.rect(-6, yy, 16, 0.08, '#a0784a'); });
    if (g.px > 6) for (i = 0; i < 4; i++) g.line(-6 + i * 4, 13.5, -2 + i * 4, 18.5, { stroke: '#9aa3a8', lw: 'hair' });
    K.ladder(g, 9.4, 13.5, 18.5, { color: '#9aa3a8' });
    if (g.px > 20) { g.rect(-5.7, 14.3, 0.35, 0.25, { fill: '#2f8a4a', stroke: INK, lw: 'hair' }); g.text('SAFE', -5.52, 14.43, { size: 0.07, fill: '#fff' }); }
    // white shrink-wrap blasting habitat on the spider deck, grit hose and extractor
    g.poly([-32, 11, -26, 11, -26, 13.6, -29, 14.1, -32, 13.6], { fill: '#eef0ec', stroke: INK, lw: 'fine' }); g.shade(-27.4, 11, 1.4, 2.8, 0.1);
    K.pipe(g, [[-25.9, 11.5], [-24.6, 11.3], [-23.8, 11.4]], 0.1, { color: '#2a2d33' });
    g.rect(-24.0, 11, 1.0, 0.9, { fill: C.yellow, stroke: INK, lw: 'hair' });                                              // grit pot
    // overside-work board at the stair head
    if (g.px > 16) { g.rect(-13.6, 22.6, 1.2, 0.6, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); if (g.px > 40) g.text('MEN WORKING OVERSIDE', -13.0, 22.95, { size: 0.06, fit: 1.1, fill: '#c8372b', font: 'display' }); }
    // rope-access anchors and ropes on the row-3 leg node
    [14.0, 14.6].forEach(function (x) { g.line(x, 22.4, x, 9.0, { stroke: '#c8372b', lw: 'fine' }); });
    // liferaft canisters on tilting racks
    [-44, 44].forEach(function (x) { for (i = 0; i < 2; i++) g.rrect(x - 0.6 + i * 0.7, 20.5, 0.6, 1.0, 0.25, { fill: '#f3f1ea', stroke: INK, lw: 'hair' }); });
  });
  // the blaster inside the tent is a silhouette behind the plastic
  S.mid({ z: 60, name: 'Z28 tent sheen', bbox: [-32, 11, -26, 14.2], minPx: 4 }, function (g, t) { g.poly([-32, 11, -26, 11, -26, 13.6, -29, 14.1, -32, 13.6], { fill: '#eef0ec', alpha: 0.55 + 0.05 * sin(t * 3) }); });
  S.emitter({ kind: 'dust', x: -25.0, y: 12.2, rate: 4, life: 3, color: '#c9c2b0', minPx: 6, bbox: [-27, 11, -20, 16], on: function () { return true; } });
  var SC = function (s) { return cs('CN', s, { pack: 'pack', packColor: '#2a2d33' }); };
  S.person({ role: 'Scaffolder', costume: SC(530), at: [-2.0, 16], pose: 'carryStand', carry: 'pipe', facing: 1, note: 'Passing a 6.4 m scaffold tube up to the next lift' });
  S.person({ role: 'Scaffolder', costume: SC(531), at: [0.4, 18.5], pose: 'reach', facing: -1, note: 'Taking the tube from below, clipped on to the tube above' });
  S.person({ role: 'Scaffolder', costume: SC(532), at: [5.0, 18.5], pose: 'turn', facing: 1, note: 'Tightening a coupler with the podger spanner on his lanyard' });
  S.person({ role: 'Scaffolder', costume: SC(533), at: [-11.6, 11], pose: 'haul', facing: -1, note: 'Sending boards up on the gin-wheel rope' });
  S.person({ role: 'Rope-access technician', costume: cs('VS', 534, { top: '#2a2a2a', bottom: '#2a2a2a', garmentColor: '#2a2a2a', hat: 'helmet', hatColor: '#c8372b' }), at: [14.0, 13.2], pose: 'hang', facing: 1, note: 'Hanging on two ropes, taking ultrasonic thickness readings on a weld' });
  S.person({ role: 'Rope-access technician', costume: cs('VS', 535, { top: '#2a2a2a', bottom: '#2a2a2a', garmentColor: '#2a2a2a', hat: 'helmet', hatColor: '#c8372b' }), at: [14.6, 10.6], pose: 'hang', facing: -1, note: 'Recording readings on the test set: wall thickness in millimetres' });
  S.person({ role: 'Blaster-painter', costume: cs('CN', 536, { hat: 'divinghelmet', hatColor: '#d9dcd8' }), at: [-29.5, 11], pose: 'aim', prop: 'hose', facing: -1, z: 55, note: 'Inside the tent, grit-blasting rust back to bright steel' });
  S.person({ role: 'Blaster-painter', costume: cs('CN', 537), at: [-23.6, 11], pose: 'lever', facing: -1, note: 'Minding the grit pot and the air supply to his mate\'s helmet' });

  /* ---------------- wanderers on the process decks ---------------- */
  var WF = ['cellarW', 'cellarWB', 'cellarE', 'modW', 'modWB', 'modE', 'upperW', 'upperE'];
  S.wander({ n: 8, floors: WF, roam: 0.5, seed: 61, costume: function (i, r) { return cs(['PR', 'PR', 'MT', 'MT', 'PR', 'MT', 'CN', 'DK'][i], 600 + i); },
    role: function (i) { return ['Production technician', 'Production technician', 'Mechanical technician', 'Electrician', 'Production technician', 'Instrument technician', 'Pipefitter', 'Roustabout'][i]; },
    notes: ['On the green escape route, checking his area', 'Walking to the next job on the permit', 'Heading for the tea shack', 'Carrying out a gas-detector check'], speed: [1.1, 1.4] });
  S.wander({ n: 3, floors: ['upperW', 'upperE'], roam: 0.6, seed: 62, costume: function (i) { return cs('DK', 620 + i); }, role: 'Roustabout', carry: 'toolbox',
    notes: ['Fetching slings from the rigging loft', 'Taking a toolbox to the pipe deck'], speed: [1.0, 1.3] });
});
