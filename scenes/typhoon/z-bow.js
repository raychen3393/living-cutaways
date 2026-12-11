/* TYPHOON part — the bow: Z1 sonar dome, Z2 torpedo room (M10 loading machine, 5 people), Z3 missile compartment,
   bow planes (M3). Also defines the crew costume helpers T.cos used by every later part. Dossier §2.6, §2.7, §3 Z1–Z3. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, clamp = XS.clamp, sin = Math.sin, cos = Math.cos, TAU = XS.TAU, CO = XS.costume;

  /* ------------------------------ costumes (dossier §5.1) ------------------------------ */
  /* r3: Soviet submariners at sea wore light-blue cotton "RB" working overalls with a name/post patch on the chest
     (officers the same, with small shoulder tabs); engineering ratings often blue-grey coveralls. Hats vary:
     forage caps (pilotka, drawn as the soft 'beret'), peaked caps, bare heads, headsets. Telnyashka shows only at the neck. */
  var RB = ['#86a3cf', '#7d9bc9', '#93add6', '#7795c2'], hatOf = function (s) { var k = s % 7; return k < 3 ? 'beret' : k < 5 ? 'none' : k === 5 ? 'cap' : 'none'; };
  var base = function (seed, o) { return CO.submariner(seed, Object.assign({ hat: hatOf(seed), hatColor: '#1d2436', belt: null, shoes: '#20222c', stripe: null, top: RB[seed % 4], bottom: RB[(seed + 1) % 4], collar: '#f4f4f0' }, o)); };
  T.RB = RB;
  T.cos = {
    off: function (s, o) { return base(s, Object.assign({ collar: '#f4f4f0', epaulettes: '#1d2a4a', hat: s % 3 === 0 ? 'peaked' : s % 3 === 1 ? 'beret' : 'none', hatColor: '#1b2238', moustache: s % 3 === 0, buttons: true }, o)); },
    mich: function (s, o) { return base(s, Object.assign({ collar: '#ffffff', stripe: s % 2 ? null : '#2b4f9a', moustache: s % 2 === 0 }, o)); },
    sail: function (s, o) { return base(s, Object.assign({ build: 0.97, bulk: 0.9 }, s % 5 === 2 ? { top: '#5f7189', bottom: '#5f7189', garment: 'overalls', garmentColor: '#5f7189', hat: s % 2 ? 'beret' : 'none', hatColor: '#2b3346' } : s % 5 === 4 ? { stripe: '#2b4f9a', collar: '#ffffff' } : {}, o)); },
    eng: function (s, o) { return base(s, Object.assign({ top: '#5f7189', bottom: '#5f7189', garment: 'overalls', garmentColor: s % 2 ? '#5f7189' : '#6b7a8c', hat: s % 3 ? 'beret' : 'none', hatColor: '#2b3346' }, o)); },
    off2: function (s, o) { return base(s, Object.assign({ top: '#e9e6dc', stripe: '#2b4f9a', bottom: RB[s % 4], hat: 'none', belt: null }, o)); },       // off watch: telnyashka + RB trousers
    cook: function (s, o) { return CO.cook(s, Object.assign({ hat: 'cap', hatColor: '#f4f1e8', bottom: '#f4f1e6' }, o)); },
    chef: function (s, o) { return CO.cook(s, Object.assign({ hat: 'chef', moustache: true }, o)); },
    white: function (s, o) { return CO.subReactor(s, Object.assign({ belt: C.pdu }, o)); },
    doc: function (s, o) { return CO.doctor(s, Object.assign({ hat: 'cap', hatColor: '#f4f1e8' }, o)); },
    bath: function (s, o) { return CO.bather(s, Object.assign({ hat: 'none' }, o)); },
    sleep: function (s, o) { return base(s, Object.assign({ top: '#e9e6dc', stripe: '#2b4f9a', bottom: '#8c8f98', hat: 'none', belt: null, shoes: 'none', barefoot: true }, o)); },
    coat: function (s, o) { return CO.submariner(s, Object.assign({ stripe: null, top: '#15181f', bottom: '#15181f', garment: 'longcoat', garmentColor: '#15181f', collar: '#6a4a2c', hat: 'cap', hatColor: '#15181f', boots: true, shoes: '#3a3a3a' }, o)); }
  };
  var cs = T.cos;

  /* ============================ Z1 — bow sonar dome ============================ */
  S.back({ z: -30, name: 'sonar dome', bbox: [0, 0, 12.5, 16.5] }, function (g) {
    var c = g.ctx, i;
    /* torpedo tubes (beyond the centreline cut, seen from outside) and their bow shutters */
    [9.7, 10.9, 12.1].forEach(function (y, k) { g.rect(3.4, y - 0.35, 8.2, 0.7, F('#7d8a86', 'fine')); g.light(3.4, y + 0.12, 8.2, 0.12, 0.25); g.shade(3.4, y - 0.35, 8.2, 0.16, 0.2); g.rect(3.3, y - 0.42, 0.25, 0.84, F(C.brass, 'fine')); if (g.px > 14) { for (i = 0; i < 4; i++) g.rect(5 + i * 1.6, y - 0.4, 0.12, 0.8, F('#5f6c6a', 'hair')); T.stencil(g, String(k * 2 + 1), 7.3, y, 0.3, '#e9eef0'); } g.rect(1.05 + k * 0.1 - (k === 0 ? 0.2 : 0), y - 0.38, 0.5, 0.76, F('#3a424e', 'fine')); });
    /* pedestal, cable trunk, the array itself */
    g.poly([9.4, 3.4, 11, 3.2, 11, 5.9, 9.6, 5.8], F('#6a7480', 'obj')); K.pipe(g, [[10.6, 5.6], [12, 6.4], [12, 7.8]], 0.35, { color: '#59616e' });
    g.circle(7.6, 4.6, 3.0, { fill: '#5a5348', stroke: INK, lw: 'obj' }); g.push(); g.clip(function (c) { c.arc(7.6, 4.6, 2.97, 0, TAU); });
    g.shade(7.6, 1.6, 3.2, 6, 0.14); g.light(4.6, 5.6, 3.5, 2, 0.1);
    if (g.px > 7) { c.beginPath(); for (i = -11; i <= 11; i++) { c.moveTo(7.6 + i * 0.25, 1.6); c.lineTo(7.6 + i * 0.25, 7.6); } g.paint({ stroke: '#2f2a24', lw: 'hair' }); }
    if (g.px > 30) { c.beginPath(); for (i = -14; i <= 14; i++) { c.moveTo(4.6, 4.6 + i * 0.21); c.lineTo(10.6, 4.6 + i * 0.21); } g.paint({ stroke: '#2f2a24', lw: 'hair', alpha: 0.7 }); }
    g.rect(4.6, 4.45, 6, 0.3, { fill: '#8a7a5c', alpha: 0.6 }); g.pop();
    if (g.px > 20) { [[9.7, 3.6], [10.4, 3.5], [10.1, 5.5]].forEach(function (a) { g.rect(a[0], a[1], 0.3, 0.1, F('#d9dcd6', 'hair')); }); }
    /* anechoic wedges on the baffle behind the array */
    /* r4: rubber baffle lining as short horizontal slots (was a sawtooth that read as a glitch) */
    g.rect(10.72, 0.5, 0.3, 7.1, F('#3b4252', 'hair')); if (g.px > 9) for (i = 0; i < 18; i++) { var y = 0.75 + i * 0.4; if (y > 7.4) break; g.rrect(10.77, y, 0.2, 0.08, 0.03, { fill: '#0e131c' }); }
    /* r4: frame webs, stringers and the array's baffle plate in the flooded bow */
    g.push(); g.clip(T.hullPath);
    [1.3, 2.6, 3.9].forEach(function (x) { g.rect(x - 0.07, 0, 0.14, 9.0, { fill: '#556877', stroke: INK, lw: 'hair' }); if (g.px > 14) [2.2, 4.6, 7.0].forEach(function (y) { g.circle(x, y, 0.2, '#425666'); }); });
    [1.2, 8.3].forEach(function (y) { g.rect(0, y - 0.05, 10.7, 0.1, { fill: '#556877', stroke: INK, lw: 'hair' }); });
    g.rect(9.55, 1.3, 0.22, 6.7, F('#6a7480', 'fine')); if (g.px > 14) for (i = 0; i < 6; i++) g.circle(9.66, 1.8 + i * 1.15, 0.05, { fill: INK });
    g.rect(9.1, 1.3, 1.62, 0.12, F('#6a7480', 'hair')); g.rect(9.1, 7.88, 1.62, 0.12, F('#6a7480', 'hair'));
    g.pop();
  });
  S.front({ z: 6, name: 'bow cut details', bbox: [0, 0, 28, 17.2] }, function (g) {
    g.rect(11.02, 0.3, 0.16, 7.5, F(C.steel, 'obj'));                                     // baffle / dome bulkhead
    g.rect(20.95, 0.2, 0.1, 7.5, F(C.steel, 'fine')); g.rect(26.95, 0.3, 0.1, 16.4, { fill: C.steel, alpha: 0.6 });
    /* acoustic window: the lighter band of hull skin round the forefoot */
    g.path(function (c) { T.smooth(c, T.KEEL.slice(2, 6), true); }, { stroke: '#8fb6c2', lwWorld: 0.22, minLw: 2 });
    /* torpedo loading trunk and forward access trunk through the casing */
    g.poly([18.3, 14.1, 18.42, 14.1, 17.5, 16.8, 17.38, 16.8], F(C.titan, 'fine')); g.poly([19.6, 14.1, 19.72, 14.1, 19.5, 16.8, 19.38, 16.8], F(C.titan, 'fine')); g.rect(17.3, 16.75, 2.4, 0.14, F('#3a424e', 'fine'));
    g.rect(23.55, 14.1, 0.1, 2.8, F(C.titan, 'fine')); g.rect(24.35, 14.1, 0.1, 2.8, F(C.titan, 'fine'));
    /* trunk T-A stub to the main hulls */
    g.rect(25.3, 8.0, 1.6, 0.1, F(C.titan, 'fine')); g.rect(25.3, 9.2, 1.6, 0.1, F(C.titan, 'fine'));
  });

  /* ============================ Z2 — torpedo room ============================ */
  var TIER = [9.3, 10.3, 11.3, 12.3];
  function torpedo(g, x, y, drill) {   // 7.6 m x 0.533 m weapon, nose to the left
    g.rrect(x, y - 0.267, 7.2, 0.533, 0.26, F(C.torp, 'fine')); g.light(x + 0.3, y + 0.08, 6.6, 0.08, 0.3); g.poly([x + 7.1, y - 0.26, x + 7.6, y - 0.1, x + 7.6, y + 0.1, x + 7.1, y + 0.26], F('#33483a', 'fine'));
    if (drill) { g.rect(x + 0.3, y - 0.267, 0.3, 0.533, '#f4f1e8'); g.rect(x + 0.6, y - 0.267, 0.3, 0.533, C.fire); g.rect(x + 0.9, y - 0.267, 0.3, 0.533, '#f4f1e8'); } else g.rect(x + 0.35, y - 0.267, 0.5, 0.533, '#55705a');
    if (g.px > 16) { g.rect(x + 7.25, y - 0.36, 0.3, 0.72, { stroke: INK, lw: 'hair' }); g.line(x + 2.6, y - 0.26, x + 2.6, y + 0.26, { stroke: INK, lw: 'hair' }); g.line(x + 5.2, y - 0.26, x + 5.2, y + 0.26, { stroke: INK, lw: 'hair' }); }
  }
  S.back({ z: -30, name: 'torpedo room', bbox: [9.5, 7.8, 26, 17] }, function (g) {
    var tm = T.TM, i, c = g.ctx;
    g.push(); g.clip(function (c) { T.capsule(c, tm, 0.06); });
    /* reload stowage on the far side: four tiers of cradles (tier 3 holds the drill weapon, drawn live) */
    for (i = 0; i < 4; i++) { var y = TIER[i]; g.rect(12.9, y - 0.42, 7.9, 0.1, F('#7a8690', 'hair')); [13.6, 16.8, 20].forEach(function (x) { g.poly([x - 0.3, y - 0.42, x + 0.3, y - 0.42, x + 0.2, y - 0.2, x - 0.2, y - 0.2], F('#8c96a0', 'hair')); }); if (i !== 2) torpedo(g, 13, y, false); if (g.px > 30 && i !== 2) g.text(String(7 + i * 2), 16.2, y, { size: 0.22, fill: '#f4f1e8', font: 'mono' }); }
    [13.1, 20.7].forEach(function (x) { g.rect(x - 0.06, 8.9, 0.12, 4.4, F('#7a8690', 'hair')); });
    /* near-side cradles are cut away: their sawn ends */
    if (g.px > 18) for (i = 0; i < 4; i++) g.rect(12.7, TIER[i] - 0.5, 0.14, 0.14, F(C.steel, 'hair'));
    /* overhead rail for the loading machine */
    g.rect(12, 13.3, 12, 0.14, F('#59616e', 'fine')); if (g.px > 16) for (i = 0; i < 12; i++) g.rect(12.4 + i, 13.44, 0.08, 0.16, { fill: '#59616e' });
    /* breech ends of three tubes with flood/dry lamps and the tube plate */
    [9.7, 10.9, 12.1].forEach(function (y) { g.rect(11.0, y - 0.36, 0.55, 0.72, F('#7d8a86', 'fine')); });
    if (g.px > 14) { T.stencil(g, 'ТА 1–6', 11.9, 12.95, 0.22, '#e3c23a'); }
    /* drain / vent manifold: green pipes and nine valves */
    if (g.px > 9) { for (i = 0; i < 3; i++) { K.pipe(g, [[12.1 + i * 0.3, 9.0], [12.1 + i * 0.3, 9.3 + i * 0.12], [11.6, 9.3 + i * 0.12]], 0.07, { color: C.seaPipe }); } if (g.px > 26) for (i = 0; i < 9; i++) g.circle(12.1 + (i % 3) * 0.3, 9.02 + ((i / 3) | 0) * 0.1, 0.045, { fill: C.fire }); }
    /* fire-control junction boxes, lockers, desk, fold-down bunks, door to trunk T-A */
    g.rect(13.4, 12.75, 0.9, 0.5, F('#8c96a0', 'hair')); g.rect(14.6, 12.75, 0.6, 0.5, F('#8c96a0', 'hair'));
    K.locker(g, 21, 8.9, 1.5, 1.9, { color: C.green }); K.table(g, 22.7, 8.9, 1.1, { h: 0.78, items: 'papers', color: 'steel' }); K.chair(g, 23.2, 8.9, { type: 'stool' });
    g.rect(21, 12.2, 3, 0.1, F('#59616e', 'fine')); g.rect(21.05, 12.3, 2.9, 0.16, F('#8f95a8', 'hair')); g.rect(21, 11.4, 3, 0.1, F('#59616e', 'fine')); g.rect(21.05, 11.5, 2.9, 0.16, F('#8f95a8', 'hair'));
    g.ellipse(25.15, 10.0, 0.12, 0.6, F('#c9c6b4', 'fine')); g.rect(19.0, 13.6, 0.9, 0.6, { fill: '#3a424e' }); K.ladder(g, 24, 8.9, 16.7, { w: 0.42, color: 'steel' });
    for (i = 0; i < 4; i++) T.strip(g, 13.5 + i * 3, 13.55); K.clock(g, 20.2, 12.95, 0.16); T.kit(g, 24.2, 8.9);
    if (g.px > 34) { g.rect(22.85, 9.68, 0.08, 0.1, F('#c9c6b4', 'hair')); g.rect(23.5, 9.68, 0.12, 0.12, F('#b96a3a', 'hair')); g.line(23.56, 9.8, 23.56, 9.98, { stroke: '#3f9a5a', lw: 1.2 }); g.circle(23.52, 10.0, 0.05, { fill: '#3f9a5a' }); g.circle(23.62, 9.96, 0.045, { fill: '#3f9a5a' }); g.rect(12.5, 8.9, 0.16, 0.16, F('#59616e', 'hair')); }
    g.pop();
  });
  /* M10 / S8: the loading-machine drill, one cycle every 180 s. D = phase values shared with the people below */
  function drill(t) {
    var u = t % 180, o = { door: 0, cx: 21, wx: 13, wy: 11.3, lamp: 0, u: u };
    o.door = u < 4 ? 0 : u < 9 ? (u - 4) / 5 : u < 50 ? 1 : u < 54 ? 1 - (u - 50) / 4 : u < 70 ? 0 : u < 74 ? (u - 70) / 4 : u < 94 ? 1 : u < 98 ? 1 - (u - 94) / 4 : 0;
    o.cx = u < 4 ? 21 : u < 20 ? 21 - (u - 4) * 0.3125 : u < 104 ? 16 : u < 120 ? 16 + (u - 104) * 0.3125 : 21;
    o.wy = u < 20 ? 11.3 : u < 26 ? 11.3 + 0.4 * (u - 20) / 6 : u < 30 ? 11.7 + 0.4 * (u - 26) / 4 : u < 94 ? 12.1 : u < 98 ? 12.1 - 0.4 * (u - 94) / 4 : u < 104 ? 11.7 - 0.4 * (u - 98) / 6 : 11.3;
    o.wx = u < 30 ? 13 : u < 50 ? 13 - 9.2 * XS.smooth((u - 30) / 20) : u < 74 ? 3.8 : u < 94 ? 3.8 + 9.2 * XS.smooth((u - 74) / 20) : 13;
    o.lamp = u > 50 && u < 70 ? 1 : 0; return o;
  }
  T.drill = drill;
  S.mid({ z: 20, name: 'loading machine', bbox: [9.5, 8.5, 25, 14] }, function (g) {
    var d = drill(S.t), i;
    g.push(); g.clipRect(11.55, 8, 14, 6); torpedo(g, d.wx, d.wy, true); g.pop();
    /* carriage on the overhead rail, chain hoist down to the weapon, rammer trolley behind it */
    g.rect(d.cx - 0.7, 13.0, 1.4, 0.3, F(C.hyd, 'fine')); g.circle(d.cx - 0.45, 13.3, 0.09, F('#3a424e', 'hair')); g.circle(d.cx + 0.45, 13.3, 0.09, F('#3a424e', 'hair'));
    if (d.u > 20 && d.u < 104 && d.wx > 11) { K.chain(g, [d.cx - 0.4, 13.0], [d.wx + 2.6, d.wy + 0.27], { link: 0.08 }); K.chain(g, [d.cx + 0.4, 13.0], [d.wx + 5.2, d.wy + 0.27], { link: 0.08 }); }
    if (d.u > 26 && d.u < 98) { var rx = d.wx + 7.6; g.rect(rx, 12.1 - 0.12, Math.max(0.2, 21.4 - rx), 0.24, F('#c9c6b4', 'hair')); g.rect(21.4, 11.8, 1.2, 0.6, F(C.hyd, 'fine')); }
    /* breech door 3 swings on its far-side hinge; flood/dry lamps */
    [9.7, 10.9, 12.1].forEach(function (y, k) { var op = k === 2 ? d.door : 0, w = 0.1 + 0.7 * sin(op * Math.PI / 2); g.ellipse(11.62 + w * 0.5 * (op > 0 ? 1 : 0), y, Math.max(0.06, w * 0.5), 0.39, F(C.brass, 'fine')); if (g.px > 18 && op < 0.1) g.circle(11.7, y, 0.1, { stroke: '#7a5a20', lw: 'obj' });
      if (g.px > 12) { g.circle(11.85, y + 0.5, 0.05, { fill: k === 2 && d.lamp ? '#ff5a3c' : '#5a2a22' }); g.circle(12.0, y + 0.5, 0.05, { fill: k === 2 && d.lamp ? '#2a5a34' : '#5fe07a' }); } });
  });
  S.person({ name: 'Kapitan-leitenant Orlov', role: 'Torpedo officer', costume: cs.off(11), at: [23.2, T.TM.floor], facing: -1, pose: function (t) { var u = t % 180; return u < 4 ? { pose: 'sit+phone', note: 'Ordering the loading drill by intercom' } : { pose: 'sit+write', note: 'Writing up the weapon log. 22 weapons: 6 in the tubes, 16 on the racks.' }; } });
  S.person({ role: 'Torpedoman', costume: cs.sail(12), at: [12.35, T.TM.floor], facing: -1, pose: function (t) { var d = drill(t); return d.door > 0 && d.door < 1 ? { pose: 'turn', note: 'Working the breech-door locking ring' } : { pose: 'kneel', note: 'Greasing the breech door of tube 5', prop: 'sponge' }; } });
  S.person({ role: 'Torpedoman', costume: cs.sail(13), at: [13.0, T.TM.floor], facing: -1, pose: function (t) { var d = drill(t); return d.u > 26 && d.u < 98 ? { pose: 'point', note: 'Guiding the training weapon into the tube' } : { pose: 'reach', note: 'Brushing grease on the door seal' }; } });
  S.person({ name: 'Michman Savchenko', role: 'Torpedo michman', costume: cs.mich(14), at: function (t) { var d = drill(t); return [clamp(d.cx + 0.2, 16.2, 21.2), T.TM.floor]; }, facing: -1, pose: function (t) { var d = drill(t); return d.u > 4 && d.u < 120 ? { pose: d.u < 20 || d.u > 104 ? 'walk' : 'lever', u: d.cx * 1.4, prop: undefined, note: 'Driving the loading carriage: a dry drill with a training weapon' } : { pose: 'write', prop: 'clipboard', u: 0, note: 'Checking the tag on a reload' }; } });
  S.walker({ role: 'Torpedo-room sailor', costume: cs.sail(15), route: [[20.2, T.TM.floor], [22.4, T.TM.floor]], mode: 'pingpong', speed: 0.3, prop: 'mop', stops: [{ i: 0, dur: 7, pose: 'mop', note: 'Mopping the deck plates' }, { i: 1, dur: 7, pose: 'mop', note: 'Mopping the deck plates' }] });

  /* ============================ Z3 — missile compartment ============================ */
  S.back({ z: -32, name: 'beyond the tubes', bbox: [20, 0, 67, 17] }, function (g) {
    var c = g.ctx, x, i;
    /* outside of the port main hull: a long pale cylinder */
    g.path(function (c) { c.moveTo(66, 9.9); c.lineTo(23, 9.9); c.quadraticCurveTo(21, 9.9, 21, 6.3); c.quadraticCurveTo(21, 2.7, 23, 2.7); c.lineTo(66, 2.7); c.closePath(); }, F('#93a2a8', 'fine'));
    g.light(23, 8.3, 43, 0.8, 0.22); g.shade(23, 2.7, 43, 1.6, 0.2);
    if (g.px > 5) { c.beginPath(); for (x = 23.4; x < 66; x += 1.2) { c.moveTo(x, 2.75); c.lineTo(x, 9.85); } g.paint({ stroke: '#73838a', lw: 'hair' }); }
    /* air flasks above the port hull, seen pale */
    for (i = 0; i < 3; i++) g.rrect(30, 14.7 + i * 0.58, 2.3, 0.45, 0.2, F('#7f9fd0', 'hair'));
    /* port tube row, offset and lighter */
    T.TUBES.forEach(function (tx) { g.rect(tx + 0.45 - T.TUBE_R, 0.6, T.TUBE_R * 2, 16.1, F('#8d9a8a', 'hair')); g.light(tx + 0.45 - T.TUBE_R + 0.3, 0.6, 0.4, 16.1, 0.2); });
    /* tie frames tube-to-hull and tube-to-tube */
    if (g.px > 4) [3, 8, 13].forEach(function (y) { for (i = 0; i < 9; i++) K.lattice(g, T.TUBES[i] + T.TUBE_R, y + 0.25, T.TUBES[i + 1] - T.TUBE_R, y + 0.25, 0.5, { bays: 1, color: '#6f7f7a' }); });
    if (g.px > 10) { g.line(27.5, 4, 66, 4, { stroke: '#3a424e', lw: 1.2 }); g.line(27.5, 9, 66, 9, { stroke: C.fresh, lw: 1.2 }); }
  });
  S.back({ z: -28, name: 'tube contents', bbox: [29, 0.4, 66, 17] }, function (g) {
    T.TUBES.forEach(function (tx, i) {
      if (!g.vis(tx - 1.5, 0.5, tx + 1.5, 17)) return;
      g.rect(tx - T.TUBE_R, T.TUBE_Y0, T.TUBE_R * 2, 16.25, '#dfe2d2'); g.shade(tx + 0.6, T.TUBE_Y0, T.TUBE_R - 0.6, 16.25, 0.1);
      /* generic missile outline only: plain cylinder, rounded cap, three faint stage joints */
      g.path(function (c) { c.moveTo(tx - 1.2, 0.9); c.lineTo(tx + 1.2, 0.9); c.lineTo(tx + 1.2, 15.3); c.quadraticCurveTo(tx + 1.2, 16.5, tx, 16.5); c.quadraticCurveTo(tx - 1.2, 16.5, tx - 1.2, 15.3); c.closePath(); }, F(C.missile, 'fine'));
      g.push(); g.clipRect(tx - 1.25, 14.6, 2.5, 2); g.path(function (c) { c.moveTo(tx - 1.2, 14.6); c.lineTo(tx + 1.2, 14.6); c.lineTo(tx + 1.2, 15.3); c.quadraticCurveTo(tx + 1.2, 16.5, tx, 16.5); c.quadraticCurveTo(tx - 1.2, 16.5, tx - 1.2, 15.3); c.closePath(); }, F(C.mcap, 'fine')); g.pop();
      g.light(tx - 1.0, 0.9, 0.35, 14.2, 0.2); g.shade(tx + 0.6, 0.9, 0.6, 14.2, 0.14);
      if (g.px > 6) [6.3, 10.2, 12.9].forEach(function (y) { g.line(tx - 1.2, y, tx + 1.2, y, { stroke: INK, lw: 'hair', alpha: 0.5 }); });
      if (g.px > 14) T.stencil(g, String(i * 2 + 1), tx, 8.2, 0.5, '#e9eef0', { alpha: 0.8 });
    });
  });
  function lid(g, tx) { g.path(function (c) { c.moveTo(tx - 1.55, 16.78); c.lineTo(tx + 1.55, 16.78); c.lineTo(tx + 1.55, 17.0); c.quadraticCurveTo(tx, 17.24, tx - 1.55, 17.0); c.closePath(); }, F('#3a4350', 'obj')); if (g.px > 12) g.rect(tx - 1.3, 16.72, 2.6, 0.07, { fill: '#8c96a0' }); }
  S.front({ z: 8, name: 'missile tubes cut', bbox: [29, 0, 66.5, 17.4] }, function (g) {
    T.TUBES.forEach(function (tx, i) {
      if (!g.vis(tx - 1.7, 0, tx + 1.7, 17.4)) return; var r = T.TUBE_R, w = Math.max(0.07, 2 / g.px);
      g.rect(tx - r - w / 2, 1.0, w, 15.75, { fill: C.tube, stroke: INK, lw: 'fine' }); g.rect(tx + r - w / 2, 1.0, w, 15.75, { fill: C.tube, stroke: INK, lw: 'fine' });
      g.path(function (c) { c.moveTo(tx - r, 1.1); c.quadraticCurveTo(tx, 0.0, tx + r, 1.1); }, { stroke: C.tube, lwWorld: 0.09, minLw: 2 });
      g.rect(tx - r - 0.12, 16.3, 0.3, 0.45, F('#3f4a3c', 'fine')); g.rect(tx + r - 0.18, 16.3, 0.3, 0.45, F('#3f4a3c', 'fine'));     // hatch-ring forging
      if (g.px > 9) [3.6, 6.2, 8.8, 11.4, 14].forEach(function (y) { g.rect(tx - r - 0.06, y, 0.12, 0.1, '#8a977e'); g.rect(tx + r - 0.06, y, 0.12, 0.1, '#8a977e'); });
      if (i !== 6) lid(g, tx);
      if (g.px > 24) { g.rect(tx + 1.42, 16.2, 0.1, 0.5, F(C.hyd, 'hair')); }
    });
  });
  /* hatch 7 (index 6): raised 95° about its aft hinge by a hydraulic ram in action "hatch" */
  S.mid({ z: 70, name: 'hatch 7', bbox: [50, 16, 58, 21] }, function (g) {
    var st = S.state, tx = T.TUBES[6], a = st.lid * 95 * Math.PI / 180, hx = tx + 1.5, hy = 16.9;
    if (st.lid > 0.02) { var ex = hx - 1.0 * cos(a), ey = hy + 1.0 * sin(a); K.bar(g, [[tx + 1.25, 16.3], [ex, ey]], 0.09, '#c9c6b4'); }
    g.push().translate(hx, hy).rotate(-a); g.translate(-hx, -hy); lid(g, tx); if (st.lid > 0.3) { g.rect(tx - 1.3, 16.74, 2.6, 0.05, '#e9e4c8'); g.rect(tx - 1.45, 16.78, 0.25, 0.12, F(C.hyd, 'hair')); } g.pop();
    if (st.lamp && XS.loop(S.t, 1) < 0.5) g.circle(77.2, 19.4, 0.5, { fill: '#ffb030', alpha: 0.5 });
    if (st.lamp) g.circle(77.2, 19.4, 0.14, F('#ffb030', 'hair'));
  });
  /* r4: while lid 13 is up the casing deck is open over the tube: dark round hole (drawn over the cut skin) with the missile nose below */
  S.fx({ z: 1, name: 'open hatch hole', bbox: [51.5, 16.2, 55, 17.6] }, function (g) {
    var st = S.state, tx = T.TUBES[6], k = clamp(st.lid * 3, 0, 1), yt = T.topY(tx) + 0.17; if (st.lid < 0.02) return;
    var hw = 1.28 * k; g.rect(tx - hw, 16.62, 2 * hw, yt - 16.62, { fill: '#141920', stroke: INK, lw: 'fine' });
    g.push(); g.clipRect(tx - hw, 16.62, 2 * hw, yt - 16.62); g.path(function (c) { c.moveTo(tx - 0.95, 16.3); c.quadraticCurveTo(tx - 0.6, 16.9, tx, 16.98); c.quadraticCurveTo(tx + 0.6, 16.9, tx + 0.95, 16.3); }, { fill: '#cfd0c2', stroke: INK, lw: 'fine' }); g.pop();
    g.rect(tx - hw - 0.12, yt - 0.06, 0.12, 0.1, '#8c96a0'); g.rect(tx + hw, yt - 0.06, 0.12, 0.1, '#8c96a0');
  });


  /* ============================ bow planes (M3): starboard plane is nearer than the cut — a ghost ============================ */
  S.fx({ z: 1, name: 'bow plane ghost', bbox: [18, 7.5, 26, 11], maxPx: 60 }, function (g) {
    var st = S.state, e = st.bowExt, P = T.BPLANE;
    g.rrect(20.2, 8.85, 3.6, 0.7, 0.2, { stroke: '#e9eef0', lw: 'fine', dash: [4, 3], alpha: 0.7 });
    if (e < 0.03) return; g.push().translate(P.x, P.y).rotate(st.bowTilt * Math.PI / 180); g.alpha(0.25 + 0.3 * e);
    g.path(function (c) { c.moveTo(-1.7 * e, 0); c.quadraticCurveTo(-0.6 * e, 0.3, 1.7 * e, 0.04); c.lineTo(1.7 * e, -0.04); c.quadraticCurveTo(-0.6 * e, -0.3, -1.7 * e, 0); c.closePath(); }, { fill: '#cfd9dc', stroke: '#f4f7f8', lw: 'fine', dash: [5, 3] }); g.pop();
  });
});
