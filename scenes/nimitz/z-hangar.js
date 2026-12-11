/* NIMITZ part — hangar bays 1-3 (Z13-Z15), fo'c'sle (Z16), forward block (Z17), jet shop + avionics (Z18), fantail test stand (Z19).
   Hangar far wall: pale grey over a haze-grey dado, three elevator doorways (sky and sea beyond), conflag booths, overhead services.
   Rolling elevator doors and divisional doors are MID items driven by S.state.zebra (general quarters) and S.state.unrep. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, HD = N.HD, HT = N.HANGTOP, FD = N.FD, cl = XS.clamp, sm = XS.smooth;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var Y = HD + 0.05, L01 = N.L01, L02 = N.L02;
  N.doorShut = function () { var st = S.state; return Math.max(cl(st.zebra * 1.25, 0, 1)); };

  /* ======================= HANGAR FAR WALL (BACK) ======================= */
  function doorway(g, x0, x1) { var w = x1 - x0, hz = 10.6;
    g.rect(x0, hz, w, HT - hz, '#a9cfe6'); g.rect(x0, hz + 2.2, w, HT - hz - 2.2, '#93c1df'); g.rect(x0, HD, w, hz - HD, '#2b6496'); g.rect(x0, hz - 0.5, w, 0.5, '#3b77a8');
    if (g.px > 4) { for (var i = 0; i < 7; i++) { var x = x0 + 1 + XS.hash(i, x0) * (w - 3); g.ellipse(x, HD + 0.6 + XS.hash(i, 3) * 2, 0.9, 0.08, { fill: '#e8f3f7', alpha: 0.7 }); } g.ellipse(x0 + w * 0.6, 13.7, 2.6, 0.5, { fill: '#f4f8f8', alpha: 0.8 }); }
    g.line(x0, hz, x1, hz, { stroke: '#d8ecf4', lw: 'fine' });
    // jambs, pockets, door track
    g.rect(x0 - 0.5, HD, 0.5, HT - HD, F('#9aa3a8')); g.rect(x1, HD, 0.5, HT - HD, F('#9aa3a8')); g.rect(x0 - 0.5, HT - 0.35, w + 1, 0.35, F('#6f787e'));
    if (g.px > 7) { for (var x = x0; x < x1; x += 1.2) g.rect(x, HT - 0.3, 0.6, 0.22, '#e8cf3a'); g.rect(x0, HD + 0.02, w, 0.08, '#e8cf3a'); } }
  function wall(g, x0, x1) { var x, i;
    g.rect(x0, HD, x1 - x0, 16.08 - HD, '#d5d9d6'); g.rect(x0, HD, x1 - x0, 1.2, C.hull); g.rect(x0, HD, x1 - x0, 0.1, C.nonskid);
    g.rect(x0, HT, x1 - x0, 16.08 - HT, '#9aa2a6'); g.shade(x0, HT - 0.6, x1 - x0, 0.6, 0.12);
    if (g.px > 3) for (x = Math.ceil(x0 / 3) * 3; x < x1; x += 3) { g.line(x, HT, x, 16.08, { stroke: '#6f787e', lw: 'hair' }); g.line(x, HD + 1.2, x, HT, { stroke: '#c3c8c6', lw: 'hair' }); }
    N.EL.forEach(function (e) { if (e.x1 > x0 && e.x0 < x1) doorway(g, e.x0, e.x1); });
    // overhead services: AFFF main (red), cable trays, high-bay lights, drop tanks and spare blades triced up
    g.line(x0, 15.2, x1, 15.2, { stroke: C.fire, lwWorld: 0.2, minLw: 1 }); g.line(x0, 15.42, x1, 15.42, { stroke: '#59626c', lwWorld: 0.08, minLw: 1 });
    for (x = Math.ceil(x0 / 6) * 6 + 1; x < x1; x += 6) { g.rect(x - 0.3, 15.0, 0.6, 0.22, F('#e9e8d8', 'hair')); if (g.px > 10) g.poly([x - 0.3, 15.0, x + 0.3, 15.0, x + 1.1, 13.9, x - 1.1, 13.9], { fill: '#fffbe0', alpha: 0.18 }); }
    function inDoor(a, b) { return N.EL.some(function (e) { return b > e.x0 - 0.6 && a < e.x1 + 0.6; }); }
    if (g.px > 5) for (x = Math.ceil(x0 / 18) * 18 + 7; x < x1 - 6; x += 18) { if (inDoor(x, x + 5.5)) continue; N.dropTank(g, x, 14.6, 5.5); g.line(x + 1, 14.85, x + 1, 15.4, { stroke: INK, lw: 'hair' }); g.line(x + 4.5, 14.7, x + 4.5, 15.4, { stroke: INK, lw: 'hair' }); }
    if (g.px > 8) for (x = Math.ceil(x0 / 25) * 25 + 12; x < x1; x += 25) { if (inDoor(x - 0.4, x + 1.7)) continue; N.fireStn(g, x, HD); g.circle(x + 1.3, HD + 1.6, 0.35, F(C.fire, 'hair')); }
    // tie-down lines on the deck (seen as a yellow edge)
    if (g.px > 10) for (x = Math.ceil(x0 / 2.4) * 2.4; x < x1; x += 2.4) g.rect(x, HD, 0.5, 0.03, '#e8cf3a');
  }
  [[62, 131], [131, 201], [201, 270]].forEach(function (b, i) { S.back({ z: -80, name: 'hangar wall bay ' + (i + 1), bbox: [b[0], HD, b[1], 16.1] }, function (g) { wall(g, b[0], b[1]); }); });
  // conflag booths and maintenance mezzanine windows (01/02 level offices on the far wall)
  S.back({ z: -70, name: 'conflag booths + mezzanines', bbox: [62, HD, 270, 16] }, function (g) {
    // conflag stations: raised armoured cabs on steel legs, reached by a vertical ladder; the watch looks down the bay
    [66.6, 197.8, 222].forEach(function (x) { var py = HD + 3.1, i;
      g.rect(x - 1.45, HD, 0.14, py - HD, F('#59636e', 'hair')); g.rect(x + 1.31, HD, 0.14, py - HD, F('#59636e', 'hair'));       // legs
      if (g.px > 6) { g.line(x - 1.38, HD + 0.4, x + 1.38, py - 0.3, { stroke: '#59636e', lw: 'hair' }); g.line(x + 1.38, HD + 0.4, x - 1.38, py - 0.3, { stroke: '#59636e', lw: 'hair' }); }
      K.ladder(g, x + 1.9, HD, py + 0.05, { w: 0.4, color: '#8a9499' });
      g.rect(x - 1.7, py - 0.16, 3.9, 0.16, F('#3a424c', 'hair'));                                                                     // platform
      g.rect(x - 1.5, py, 3.0, 2.45, F('#6f7a82', 'obj')); g.rect(x - 1.5, py, 3.0, 0.95, '#59636e');                                 // cab: steel lower panel
      g.rect(x - 1.32, py + 1.05, 2.64, 1.15, '#3d4f5c'); g.rect(x - 1.32, py + 1.05, 2.64, 1.15, { fill: '#9cc7d6', alpha: 0.35 });   // glazing (dark interior)
      g.rect(x - 1.55, py + 2.45, 3.1, 0.14, F('#3a424c', 'hair')); g.rect(x + 1.5, py, 0.1, 2.45, '#3a424c');
      if (g.px > 7) { g.line(x - 0.44, py + 1.05, x - 0.44, py + 2.2, { stroke: INK, lw: 'hair' }); g.line(x + 0.44, py + 1.05, x + 0.44, py + 2.2, { stroke: INK, lw: 'hair' });
        g.rect(x - 1.2, py + 0.3, 1.0, 0.42, F(C.fire, 'hair')); g.rect(x + 0.05, py + 0.25, 1.1, 0.55, F('#e8e6d8', 'hair')); g.circle(x, py + 2.75, 0.13, F('#cf2f27', 'hair'));
        K.railing(g, x + 1.55, py, x + 2.2, py, { h: 0.9, posts: 0.6, color: '#8a9499' }); }
      if (g.px > 14) { g.text('CONFLAG', x - 0.7, py + 0.51, { size: 0.15, fill: '#f4f4ee', font: 'mono', minPx: 4 }); N.gaugeRow(g, x + 0.2, py + 0.6, 4, 0.06, x); for (i = 0; i < 4; i++) g.rect(x + 0.18 + i * 0.24, py + 0.32, 0.12, 0.12, i % 2 ? '#2fa84f' : '#e8cf3a'); } });
    [[132.5, 145]].forEach(function (m) { g.rect(m[0], 12.3, m[1] - m[0], 2.3, F('#b9c2c4', 'fine')); for (var x = m[0] + 0.4; x < m[1] - 1; x += 2.0) { g.rect(x, 12.7, 1.6, 1.5, '#f4f0d8'); g.rect(x, 12.7, 1.6, 1.5, { stroke: INK, lw: 'hair' }); } g.rect(m[0], 12.3, m[1] - m[0], 0.12, '#59636e'); });
    // ensign hung flat on the far wall of bay 3
    var fx = 204, fy = 11.6, w = 7.2, h = 3.8, i; for (i = 0; i < 13; i++) g.rect(fx, fy + i * h / 13, w, h / 13, i % 2 ? '#f4f2ea' : '#c0282d'); g.rect(fx, fy + h * 6 / 13, w * 0.4, h * 7 / 13, '#283a78');
    if (g.px > 10) for (i = 0; i < 20; i++) g.circle(fx + 0.25 + (i % 5) * 0.55, fy + h * 6 / 13 + 0.22 + ((i / 5) | 0) * 0.45, 0.06, '#f4f2ea'); g.rect(fx, fy, w, h, { stroke: INK, lw: 'hair' });
    // basketball hoop folded against the forward bulkhead, tool cribs, El 2 control pedestal
    g.rect(62.2, 12.4, 0.12, 2.4, '#59636e'); g.rect(62.3, 13.0, 1.2, 0.9, F('#f4f4ee', 'hair')); g.arc(63.9, 13.0, 0.25, PI, 2 * PI, { stroke: '#e0662a', lw: 'fine' });
    g.rect(68, Y, 2.5, 2.2, F('#c8ccc4')); if (g.px > 8) { for (i = 0; i < 4; i++) g.line(68, Y + 0.5 * i + 0.4, 70.5, Y + 0.5 * i + 0.4, { stroke: '#59636e', lw: 'hair' }); g.dots([68.4, Y + 1.8, 68.8, Y + 1.8, 69.2, Y + 1.8, 69.6, Y + 1.8], 0.06, '#c0282d'); }
    g.rect(143.8, Y, 0.8, 1.2, F('#59636e')); g.rect(143.9, Y + 0.9, 0.6, 0.25, '#2fa84f');
    g.rect(226, Y, 3.5, 2.4, F('#b9c2c4')); g.rect(226, Y, 3.5, 2.4, { stroke: INK, lw: 'hair' }); if (g.px > 8) for (i = 0; i < 6; i++) g.line(226.3 + i * 0.6, Y, 226.3 + i * 0.6, Y + 2.4, { stroke: '#59636e', lw: 'hair' });
  });

  /* ======================= HANGAR AIRCRAFT + GSE (BACK) ======================= */
  S.back({ z: -60, name: 'bay 1 equipment', bbox: [62, HD, 131, 15.6] }, function (g) {
    var i; for (i = 0; i < 6; i++) { var cx = 63.4 + (i % 3) * 1.3, cy = Y + 0.62 + ((i / 3) | 0) * 1.25; g.circle(cx, cy, 0.6, F('#eef0ec')); if (g.px > 10) g.circle(cx, cy, 0.42, { stroke: '#8a9296', lw: 'hair' }); }
    // F/A-18C with radome hinged open, on its wheels, B-4 stand at the nose
    N.hornet(g, 94.3, Y, { type: 'C', modex: 302, fold: 1, tank: false, canopy: 1 });
    g.poly([89.6, Y + 2.1, 90.2, Y + 3.9, 91.1, Y + 4.0, 90.8, Y + 2.3], F(C.acLo)); if (g.px > 6) { g.rect(90.4, Y + 1.8, 0.9, 0.9, F('#59636e', 'hair')); g.circle(90.85, Y + 2.25, 0.32, F('#c9ced2', 'hair')); }
    N.stand(g, 88.6, Y, 1.4, 1.6);
    // MH-60R with blades and tail folded, a cowling open, work stand
    N.helo(g, 109.2, Y, { r: true }); N.stand(g, 113.6, Y, 1.6, 2.6); g.poly([114.2, Y + 3.6, 115.4, Y + 4.5, 116.0, Y + 4.2], F(C.acLo, 'hair'));
    N.forklift(g, 76.5, Y, { face: 1 }); N.cart(g, 101.6, Y, 1.4, 0.9, '#2f8a5a'); N.cart(g, 125.5, Y, 1.6, 1.0); N.tractor(g, 127, Y, { face: -1 });
    K.toolbox(g, 99.2, Y); K.toolbox(g, 116.6, Y);
  });
  // jacked F/A-18E: landing-gear drop check (gear cycles every 20 s)
  S.mid({ z: 20, name: 'drop-check jet', bbox: [68, HD, 90, 14] }, function (g, t) { var u = XS.loop(t, 20), gear = u < 0.3 ? 1 : u < 0.45 ? 1 - sm((u - 0.3) / 0.15) : u < 0.75 ? 0 : u < 0.9 ? sm((u - 0.75) / 0.15) : 1;
    [72.5, 78.8, 82.2].forEach(function (x) { g.rect(x - 0.35, Y, 0.7, 0.15, F(C.gse, 'hair')); g.rect(x - 0.1, Y + 0.15, 0.2, 0.78, F(C.gse, 'hair')); });
    N.hornet(g, 83.4, Y + 0.9, { face: 1, type: 'E', modex: 214, fold: 1, gear: gear, tank: false, canopy: 1 });
    N.cart(g, 86.8, Y, 1.5, 1.1, '#e2b21c'); if (g.px > 8) K.cable(g, [86.9, Y + 0.9], [81.5, Y + 2.0], 0.5, { color: '#2a2f38' }); });
  S.back({ z: -60, name: 'bay 2 aircraft', bbox: [131, HD, 201, 15.6] }, function (g) {
    N.prowler(g, 181.6, Y, { fold: 1, far: 0.32 }); N.e2(g, 175.2, Y, { fold: 1, far: 0.05 });
    // pallet staging next to divisional door 2
    for (var i = 0; i < 3; i++) { K.pallet(g, 195.7 + (i % 2) * 1.4, Y + ((i / 2) | 0) * 1.25, 1.2); K.crate(g, 195.8 + (i % 2) * 1.4, Y + 0.15 + ((i / 2) | 0) * 1.25, 1.0, 1.0, { color: '#c9a56a' }); }
    N.cart(g, 190.5, Y, 1.4, 0.9, '#2f8a5a');
  });
  S.back({ z: -60, name: 'bay 3 aircraft + GSE', bbox: [201, HD, 270, 15.6] }, function (g) { var i;
    // GSE pool against the far wall behind the Hornets
    for (i = 0; i < 3; i++) N.tractor(g, 229 + i * 3.3, Y, { face: 1, color: N.farTone(C.gse, 0.12) });
    for (i = 0; i < 6; i++) g.line(239.5 + i * 0.25, Y, 239.8 + i * 0.25, Y + 2.6, { stroke: '#c8a018', lw: Math.max(1, g.px * 0.07) });
    // MH-60S in phase maintenance: rotor head stripped, blades in a rack
    N.helo(g, 205.5, Y, {}); N.stand(g, 209.2, Y, 2.2, 3.1);
    g.rect(214.5, Y, 6.6, 0.15, F('#59636e')); for (i = 0; i < 4; i++) g.rect(214.6, Y + 0.3 + i * 0.28, 6.4, 0.12, F('#3a3f48', 'hair'));
    N.hornet(g, 230.2, Y, { type: 'C', modex: 306, fold: 1, tank: true });
    N.hornet(g, 259.4, Y, { face: 1, type: 'E', modex: 216, fold: 1, tank: false });
    if (g.px > 5) { g.rect(252.0, Y + 1.6, 1.6, 0.6, F('#59636e', 'hair')); g.rect(255.2, Y + 1.5, 1.2, 0.7, F('#59636e', 'hair')); }
    N.stand(g, 251.8, Y, 1.6, 1.5); K.toolbox(g, 245.2, Y); N.cart(g, 266.6, Y, 1.4, 0.9, '#2f8a5a');
    // engine removal trailer with an F414
    g.rect(220.5, Y + 0.3, 5.0, 0.16, F(C.gse)); g.circle(221.2, Y + 0.2, 0.2, F('#22262e')); g.circle(224.8, Y + 0.2, 0.2, F('#22262e')); N.f414(g, 220.8, Y + 1.0, 3.9);
  });

  /* ======================= DOORS (MID, state driven) ======================= */
  S.mid({ z: 2, name: 'elevator rolling doors', bbox: [95, HD, 267, HT] }, function (g) { var s = N.doorShut(), un = S.state.unrep || 0;
    N.EL.forEach(function (e, i) { var w = e.x1 - e.x0, f = Math.max(0.06, s * (i === 0 ? 1 - un : 1)), hw = w / 2 * f;
      [[e.x0, 1], [e.x1, -1]].forEach(function (d) { var xa = d[1] > 0 ? d[0] : d[0] - hw; g.rect(xa, HD, hw, HT - 0.35 - HD, F('#8a939a', 'obj'));
        if (g.px > 4) for (var y = HD + 0.9; y < HT - 0.4; y += 0.9) g.line(xa, y, xa + hw, y, { stroke: '#6a7378', lw: 'hair' }); }); });
    // the hangar darkens to its sodium lights when sealed
    if (s > 0.05) g.rect(62, HD, 208, HT - HD, { fill: '#3a2a10', alpha: 0.16 * s }); });
  S.mid({ z: 66, name: 'divisional doors', bbox: [128, HD, 204, 16] }, function (g) { var s = N.doorShut();
    N.DIV.forEach(function (x) { var w = 0.6 + 1.0 * s; g.rect(x - w / 2, HD, w, HT - HD, F(XS.col.mix('#9aa3a8', '#6f787e', s), 'obj')); g.rect(x - 1.2, HT - 0.25, 2.4, 0.25, F('#4a535c', 'hair'));
      if (g.px > 8) { g.line(x, HD + 0.3, x, HT - 0.3, { stroke: '#59636e', lw: 'hair' }); g.rect(x - w / 2, HD + 3.5, w, 0.12, '#e8cf3a'); } }); });

  /* ======================= HANGAR PEOPLE ======================= */
  N.crew([
    // bay 1
    ['G', 78.5, Y, 'crouch+inspect', 1, 'Aviation machinist', 'Under the jacked Super Hornet, watching the main gear swing up into its well.'], ['G', 81.0, Y, 'point', -1, 'Hydraulics mechanic', 'Calls "gear coming down" over the scream of the hydraulic jenny.'],
    ['G', 89.2, Y + 1.6, 'reach', -1, 'Avionics technician', 'On the B-4 stand, sliding a radar module out of the open nose.'], ['G', 88.0, Y, 'read', 1, 'Avionics technician', 'Reading the fault code back from the maintenance manual.'],
    ['G', 113.9, Y + 2.6, 'turn', 1, 'Helicopter mechanic', 'Torquing an engine mount on the Seahawk, one marked bolt at a time.'], ['G', 111.0, Y, 'inspect', 1, 'Helicopter mechanic', 'Checking the folded rotor blades for nicks.'], ['N', 117.5, Y, 'write', -1, 'Plane captain', 'Writes up the helicopter\'s daily inspection.'],
    ['B', 122.5, Y, 'stand', -1, 'Hangar handler ("hangar rat")', 'Waiting with chocks for the next move.'], ['B', 124.0, Y, 'talk', -1, 'Hangar handler'], ['Y', 120.0, Y, 'point', 1, 'Hangar deck director', 'Plans the next re-spot of bay 1 with chalk on a deck plan.'],
    ['W', 102.5, Y, 'inspect', -1, 'Safety petty officer', 'Walks the bay looking for frayed chains and dropped tools.'], ['G', 70.8, Y, 'write', 1, 'Tool-control petty officer', 'Every tool signed out is signed back in: a lost wrench can wreck an engine.'],
    // bay 2
    ['G', 186.0, Y, 'crouch+inspect', 1, 'Aviation machinist', 'Checking the Prowler\'s tyre pressures.'], ['N', 183.0, Y, 'scrub', -1, 'Plane captain', 'Wiping hydraulic fluid off the Prowler\'s belly.'], ['G', 177.0, Y + 0.0, 'reach', 1, 'Airframes mechanic'],
    ['G', 189.5, Y, 'turn', -1, 'Structural mechanic'], ['S', 196.5, Y, 'write', 1, 'Supply petty officer', 'Counting pallets against the load list.'], ['S', 194.2, Y, 'read', 1, 'Storekeeper', 'Checking stock numbers on the boxes.'],
    // bay 3
    ['G', 209.8, Y + 3.1, 'reach', 1, 'Helicopter mechanic', 'Stripping the rotor head for its phase inspection.'], ['G', 212.2, Y, 'inspect', -1, 'Helicopter mechanic'], ['G', 217.0, Y, 'crouch+inspect', 1, 'Helicopter mechanic', 'Counting blade grip bolts on the rack.'],
    ['G', 223.5, Y, 'turn', -1, 'Power-plants mechanic', 'Capping the fuel lines of the engine on the removal trailer.'], ['G', 233.0, Y, 'kneel+hammer', 1, 'GSE mechanic', 'Fixing a tractor\'s tow hitch.'], ['G', 236.4, Y, 'inspect', 1, 'GSE mechanic'],
    ['G', 252.5, Y + 1.5, 'reach', 1, 'Power-plants mechanic', 'Head inside the engine bay of the Super Hornet.'], ['G', 254.5, Y, 'read', -1, 'Power-plants mechanic'], ['B', 262.5, Y, 'stand', -1, 'Hangar handler'], ['B', 264.0, Y, 'lean', -1, 'Hangar handler'],
    ['S', 222.0, HD + 3.1, 'inspect', -1, 'Conflagration station watch'], ['W', 244.0, Y, 'inspect', 1, 'Safety observer'], ['Y', 248.5, Y, 'talk', 1, 'Hangar deck petty officer']
  ], { z: 50 });
  N.crew([['S', 66.6, HD + 3.1, 'inspect', 1, 'Conflagration station watch', 'Watches the bay through armoured glass, a hand near the foam sprinkler switches.'],
    ['K', 135.5, 12.45, 'sit+type', 1, 'Maintenance officer', 'In the maintenance office over bay 2.'], ['S', 140.3, 12.45, 'phone', -1, 'Maintenance control chief', 'Juggling which jets will be up for the next launch.'], ['S', 143.4, 12.45, 'write', 1, 'Quality assurance inspector']], { z: 15 });
  // r4: the maintenance-office staff stand BEHIND the window: the sill and lower wall panel are drawn over their legs
  S.mid({ z: 16, name: 'mezzanine sill', bbox: [132.4, 12.2, 145.1, 13.2], minPx: 4 }, function (g) { g.rect(132.5, 12.3, 12.5, 0.72, F('#b9c2c4', 'fine')); g.rect(132.5, 12.3, 12.5, 0.12, '#59636e');
    g.rect(132.5, 12.94, 12.5, 0.08, F('#d8dcdc', 'hair')); if (g.px > 10) for (var x = 132.9; x < 144; x += 2.0) g.rect(x + 0.3, 12.5, 1.0, 0.3, { fill: '#a9b2b4', stroke: INK, lw: 'hair' }); });
  // joggers on laps of the hangar, and two sailors carrying a mattress
  [0, 7].forEach(function (o, i) { S.walker({ role: 'Off watch', note: 'Running laps of the hangar between shifts: about six laps to the mile.', costume: N.cos('T', 400 + i), route: [[64, Y], [268, Y]], mode: 'pingpong', speed: 2.8, offset: o * 11 }); });
  S.walker({ role: 'Sailor', note: 'Moving a mattress to a new rack: everyone carries their own bedding.', costume: N.cos('S', 410), carry: 'plank', route: [[203, Y], [268, Y]], mode: 'pingpong', speed: 1.0 });

  /* ======================= Z16 FO'C'SLE ======================= */
  var FY = L01 + 0.07;
  S.back({ z: -60, name: "fo'c'sle gear", bbox: [6, L01, 46, 16.1] }, function (g) { var i, x;
    g.rect(8, L01, 38, 0.07, '#3a3f48');
    // hawsepipe bolster and the chain run, painted black
    g.poly([11.5, L01, 14.0, L01, 13.4, L01 + 0.6, 11.9, L01 + 0.6], F('#59636e')); g.rect(12.0, L01 - 0.02, 1.2, 0.08, '#141820');
    for (x = 13.2; x < 26.2; x += 0.72) { var odd = Math.round((x - 13.2) / 0.72) % 2; if (odd) g.rect(x, FY + 0.12, 0.72, 0.08, '#22262e'); else g.rrect(x, FY, 0.72, 0.32, 0.12, { fill: x > 20 && x < 22 ? '#c0282d' : '#22262e', stroke: INK, lw: 'hair' }); }
    // stoppers (white, red pelican hooks)
    [18, 21].forEach(function (s) { g.rect(s - 0.4, FY, 0.8, 0.45, F('#f4f4ee')); g.arc(s, FY + 0.5, 0.3, 0, PI, { stroke: '#c0282d', lw: Math.max(1, g.px * 0.07) }); });
    // windlass control stand, capstan head beside the wildcat, chain pipe down to the locker
    g.rect(29.4, FY, 0.8, 1.2, F('#59636e')); g.rect(29.5, FY + 1.0, 0.6, 0.25, '#e8cf3a'); g.circle(31.6, FY + 0.55, 0.55, F('#8a939a')); g.rect(31.1, FY, 1.0, 0.25, F('#59636e'));
    g.rect(28.2, N.D2 + 2.0, 0.6, FY - N.D2 - 2.0, '#3a3f48');
    // mooring bitts, line coils, bell, folding chairs, round fairlead openings in the far wall showing sky
    [34.5, 41.5].forEach(function (b) { g.rect(b, FY, 0.4, 0.9, F('#8a939a')); g.rect(b + 0.8, FY, 0.4, 0.9, F('#8a939a')); g.circle(b + 0.6, 13.6, 0.45, F('#a9cfe6', 'obj')); });
    for (i = 0; i < 4; i++) { g.ellipse(36.2 + i * 1.3, FY + 0.18, 0.6, 0.18, F('#c9b58a', 'hair')); g.ellipse(36.2 + i * 1.3, FY + 0.38, 0.55, 0.15, F('#d8c79a', 'hair')); }
    g.rect(40, FY + 1.6, 0.12, 0.5, '#59636e'); K.bell(g, 40.4, FY + 1.55, 0.25);
    for (i = 0; i < 8; i++) g.rect(43.0 + (i % 2) * 0.1, FY + 0.05 + i * 0.08, 0.6, 0.05, '#59636e');
    // far-side bow plating seen through the cut void, the hawse-pipe mouth (bolster) and the housed stockless anchor drawn as MID (fo'c'sle anchor)
    g.push(); N.hullClip(g); g.rect(5, 3.0, 9, 4.9, N.farTone(C.hull, 0.2)); if (g.px > 6) for (var py = 3.4; py < 7.9; py += 1.5) g.line(5, py, 14, py, { stroke: N.farTone(C.hullSh, 0.2), lw: 'hair' }); g.pop();
    g.ellipse(12.2, 7.75, 0.75, 0.42, F(N.farTone('#59636e', 0.2), 'fine')); g.ellipse(12.2, 7.72, 0.42, 0.24, '#141820');
    if (g.px > 5) g.line(12.2, 8.1, 12.6, L01, { stroke: N.farTone('#30343c', 0.3), lwWorld: 0.5, minLw: 1, dash: [4, 3] });   // hawse pipe up to the fo'c'sle deck (beyond)
    if (g.px > 12) { g.text("FANCY WORK", 24, 15.2, { size: 0.0001, minPx: 99 }); for (i = 0; i < 5; i++) g.circle(33 + i * 0.25, FY + 1.05, 0.06, '#f4f4ee'); }
  });
  // wildcat (5-whelp sprocket, turns during the anchor action)
  S.mid({ z: 10, name: 'wildcat', bbox: [25.5, L01, 28.6, 13.5] }, function (g, t) { var a = S.state.anchor ? S.state.anchorA : 0;
    g.rect(26.0, FY, 2.0, 0.3, F('#59636e')); K.gear(g, 27, FY + 1.0, 0.85, 5, a, { color: '#30343c' }); g.circle(27, FY + 1.0, 0.3, F('#8a939a', 'hair')); K.valve(g, 28.2, FY + 1.5, 0.45, { angle: a * 0.3 });
    g.arc(27, FY + 1.0, 0.95, 0.4, 2.7, { stroke: '#c0282d', lw: 'fine' }); });
  N.crew([
    ['H', 15.5, FY, 'scrub', 1, "Boatswain's mate", 'Polishing the brass on the chain stopper. The fo\'c\'sle is the deck department\'s showpiece.'], ['H', 23.5, FY, 'kneel+hammer', -1, "Boatswain's mate", 'Needle-gunning a rust bloom off a deck fitting; sparks and grit everywhere.'],
    ['H', 33.0, FY, 'sweep', 1, "Boatswain's mate"], ['H', 38.5, FY, 'crouch', 1, "Boatswain's mate", 'Painting red lead on a bare patch before the grey goes on.'], ['H', 44.5, FY, 'reach', -1, "Boatswain's mate", 'Re-whipping the end of a mooring line.'],
    ['H', 31.2, FY, 'inspect', -1, "Boatswain's mate", 'Greasing the wildcat\'s brake band.'], ['K', 28.5, FY, 'drink', 1, 'Chief boatswain\'s mate', 'Coffee in one hand, pointing out a missed spot with the other.'],
    ['S', 19.0, FY, 'stand', 1, 'Anchor watch', 'Stands by the stoppers: a sailor has watched this chain since the ship left port.'], ['S', 20.5, FY, 'lookout', -1, 'Anchor watch'],
    ['K', 42.0, FY, 'reach', 1, 'Chaplain', 'Setting out folding chairs for this evening\'s service.']
  ]);

  /* ======================= Z17 FORWARD BLOCK ======================= */
  S.back({ z: -60, name: 'forward block fittings', bbox: [5, HD, 62, 16.1], minPx: 3 }, function (g) { var i;
    // bosun's locker: shelves of shackles, paint tins, coils of line, fenders
    g.push(); N.hullClip(g); K.shelf(g, 10, Y, 4, 2.2, { rows: 4, goods: 'tins' }); K.shelf(g, 14.5, Y, 3, 2.2, { rows: 3, goods: 'parts' }); for (i = 0; i < 3; i++) g.ellipse(19 + i * 0.9, Y + 0.3 + (i % 2) * 0.3, 0.45, 0.28, F('#c9b58a', 'hair')); g.ellipse(21.0, Y + 1.5, 0.3, 0.7, F('#3a3f48', 'hair')); g.pop();
    N.racks(g, 22.6, 45.6, Y, {});
    // 46-62 main deck: passage and lounge
    K.table(g, 48, Y, 2, { items: 'papers' }); K.chair(g, 47.6, Y); K.chair(g, 50.4, Y, { facing: -1 }); K.screen(g, 53, Y + 1.2, 1.4, 0.8, { kind: 'text' }); N.lockers(g, 56, Y, 12);
    // sail loft and paint locker (01 level)
    var y1 = L01 + 0.07; K.table(g, 47, y1, 3.2, { cloth: '#d8cfb0' }); g.rect(47.9, y1 + 0.78, 0.6, 0.35, F('#3a3f48', 'hair')); g.rect(51.0, y1, 2.2, 1.8, F('#e9e2cc', 'hair'));
    for (i = 0; i < 3; i++) g.rect(54.5 + i * 2.4, y1, 2.0, 1.9, F('#e8cf3a')); if (g.px > 10) for (i = 0; i < 3; i++) { g.poly([55.5 + i * 2.4, y1 + 1.5, 55.8 + i * 2.4, y1 + 1.2, 55.5 + i * 2.4, y1 + 0.9, 55.2 + i * 2.4, y1 + 1.2], '#c0282d'); }
    // staterooms (02 level): 2 rooms with bunks, desks
    var y2 = L02 + 0.07; [46.4, 54.4].forEach(function (x) { K.bunk(g, x, y2, 2.0, { tiers: 2, gap: 0.9 }); K.table(g, x + 2.6, y2, 1.2, { items: 'papers' }); K.chair(g, x + 3.2, y2); N.lockers(g, x + 4.4, y2, 3); g.rect(x + 7.6, y2, 0.12, 2.4, '#59636e'); });
  });
  N.crew([
    ['H', 12.5, Y, 'reach', 1, "Boatswain's mate", 'Restocking shackles in the bosun\'s locker.'], ['T', 48.0, Y, 'sit+read', 1, 'Off watch'], ['T', 50.4, Y, 'sit+eat', -1, 'Off watch'],
    ['S', 48.3, L01 + 0.07, 'sit+type', 1, "Sailmaker's mate", 'Stitching a canvas cover on the loft sewing machine.'], ['S', 55.2, L01 + 0.07, 'inspect', 1, 'Paint locker petty officer', 'Logging every can of flammable paint in and out.'],
    ['K', 49.6, L02 + 0.07, 'sit+write', 1, 'Officer', 'Doing paperwork in a two-man stateroom.'], ['K', 46.9, L02 + 0.97 + 0.07, 'sleep', 1, 'Officer', 'Asleep after the night watch.'], ['S', 35, Y, 'mop', 1, 'Compartment cleaner', 'Mopping the passage deck before the eight o\'clock inspection, a metre at a time.', { minPx: 0, at: function (t) { return [35 + 1.1 * Math.sin(t * 0.3), Y]; }, facing: function (t) { return Math.cos(t * 0.3) >= 0 ? 1 : -1; } }]
  ]);
  N.crew([['T', 29.0, Y + N.RACK[1], 'sleep', 1, 'Off watch', 'Day-sleeper behind a half-drawn curtain.'], ['T', 39.5, Y + N.RACK[0], 'sleep', -1, 'Off watch']]);

  /* ======================= Z18 JET SHOP + AVIONICS ======================= */
  S.back({ z: -60, name: 'jet shop', bbox: [270, HD, 318, 16.1] }, function (g) { var i;
    // engine rail track, bridge crane rails
    g.rect(270, Y, 48, 0.08, '#59636e'); if (g.px > 6) for (i = 271; i < 318; i += 1.2) g.rect(i, Y, 0.12, 0.1, '#30343c');
    g.rect(270, 12.6, 48, 0.25, F('#e2b21c', 'hair'));
    // three engines on build stands
    [276, 285, 301].forEach(function (x, k) { g.rect(x - 0.2, Y, 0.3, 1.2, F(C.gse, 'hair')); g.rect(x + 3.3, Y, 0.3, 1.2, F(C.gse, 'hair')); g.rect(x - 0.5, Y + 1.1, 4.6, 0.12, F(C.gse, 'hair')); N.f414(g, x, Y + 1.75, k === 1 ? 3.0 : 3.9); });
    // parts washer, borescope cart, blade shelves, tool board
    g.rect(292, Y, 2.0, 1.1, F('#8a939a')); g.rect(292.1, Y + 1.1, 1.8, 0.4, F('#59636e', 'hair')); N.cart(g, 295.2, Y, 1.0, 1.0, '#3a4656'); K.screen(g, 295.3, Y + 1.25, 0.8, 0.55, { kind: 'graph' });
    K.shelf(g, 307, Y, 4, 2.4, { rows: 4, goods: 'boxes' }); K.shelf(g, 311.5, Y, 3, 2.4, { rows: 4, goods: 'parts' }); g.rect(315, Y + 1.0, 2.4, 1.6, F('#e9e8d8', 'hair'));
    // roller door at the hangar bulkhead (open) and the fantail door
    g.rect(270.1, HD + 4.4, 1.2, 0.6, F('#8a939a', 'hair')); g.rect(316.8, Y, 1.1, 4.0, F('#59636e')); g.rect(317, Y, 0.8, 3.6, '#a9cfe6');
    // avionics shops (02 level)
    var y2 = L02 + 0.07; for (i = 0; i < 7; i++) { var x = 271.5 + i * 4.0; K.table(g, x, y2, 2.4, { items: 'instruments' }); K.rack(g, x + 0.1, y2 + 0.85, 1.0, 1.2, { seed: i }); K.screen(g, x + 1.2, y2 + 0.85, 0.9, 0.6, { kind: 'graph', seed: i }); g.rect(x, y2, 2.4, 0.03, '#3a6a9a'); }
    g.rect(300, y2, 3.2, 2.5, F('#eef4f6', 'hair')); g.rect(300.2, y2 + 0.9, 2.8, 1.2, '#cfe6ee');
    K.shelf(g, 304.5, y2, 4, 2.2, { rows: 4, goods: 'files' }); K.rack(g, 309.5, y2, 3, 2.3, { seed: 9 });
  });
  // bridge crane: chain hoist carrying an afterburner module back and forth
  S.mid({ z: 30, name: 'jet shop crane', bbox: [270, 9, 318, 13] }, function (g, t) { var u = XS.pingpong(t, 50), x = 277 + 22 * sm(cl(u * 1.4 - 0.2, 0, 1)), lift = 0.6 + 0.6 * sm(cl(1 - Math.abs(u - 0.5) * 4, 0, 1));
    g.rect(x - 0.6, 12.35, 1.2, 0.35, F('#e2b21c')); g.line(x, 12.35, x, Y + 1.6 + lift, { stroke: '#30343c', lw: 'fine' }); K.hook(g, x, 12.35, Y + 1.6 + lift, { falls: 2 });
    g.rect(x - 0.9, Y + 0.8 + lift, 1.8, 0.75, F('#4a4f58')); if (g.px > 10) for (var i = 0; i < 5; i++) g.line(x - 0.9 + i * 0.4, Y + 0.8 + lift, x - 0.9 + i * 0.4, Y + 1.55 + lift, { stroke: '#2a2f38', lw: 'hair' }); });
  N.crew([
    ['G', 275.5, Y, 'turn', 1, 'Jet engine mechanic', 'Torquing a flange on the F414 build-up, to a figure on the work card.'], ['G', 280.5, Y, 'turn', -1, 'Jet engine mechanic'],
    ['G', 284.6, Y, 'crouch+inspect', 1, 'Borescope operator', 'Eye to the borescope, hunting for nicks on compressor blades.'], ['G', 288.5, Y, 'lever', -1, 'Crane operator', 'Walking the crane pendant along the shop.'],
    ['G', 300.5, Y, 'inspect', 1, 'Jet engine mechanic'], ['G', 293.0, Y, 'scrub', 1, 'Jet engine mechanic', 'Cleaning parts in the solvent washer.'],
    ['S', 272.5, L02 + 0.07, 'sit+type', 1, 'Avionics technician'], ['S', 280.4, L02 + 0.07, 'sit+write', 1, 'Avionics technician', 'Testing a radar circuit card at the bench.'], ['S', 288.6, L02 + 0.07, 'sit+type', 1, 'Avionics technician'], ['M', 301.6, L02 + 0.07, 'inspect', 1, 'Calibration technician', 'In the clean room, white smock on.']
  ]);

  /* ======================= Z19 FANTAIL TEST STAND ======================= */
  // test cycle 120 s: idle 0-20 · mil 20-30 · afterburner 30-38 · idle
  N.testPow = function () { var u = S.state.testT; return u < 20 ? 0.2 : u < 30 ? 0.7 : u < 38 ? 1 : 0.2; };
  // crew aft of the nozzle clear forward from 3 s before the run-up until the engine is back at idle
  N.testClear = function () { var u = S.state.testT; return u > 16 && u < 40; };
  function blastAt(x0, x1) { return function () { return N.testClear() ? [x1, Y] : [x0, Y]; }; }
  S.back({ z: -60, name: 'fantail', bbox: [318, HD, 331, 13.5] }, function (g) { var i;
    g.rect(318.5, Y, 2.0, 2.4, F('#59636e')); g.rect(318.7, Y + 1.2, 1.6, 0.9, '#8fc2d4'); if (g.px > 10) N.gaugeRow(g, 318.9, Y + 1.0, 4, 0.07, 3);
    g.rect(320, Y, 6, 0.2, F('#3a3f48')); g.poly([320.3, Y + 0.2, 321, Y + 1.6, 321.5, Y + 1.6, 321.1, Y + 0.2], F('#3a3f48', 'hair')); g.poly([325.7, Y + 0.2, 325, Y + 1.6, 324.5, Y + 1.6, 324.9, Y + 0.2], F('#3a3f48', 'hair'));
    g.rect(319.6, Y + 1.3, 0.5, 1.2, F('#c9ced2', 'hair')); if (g.px > 8) for (i = 0; i < 5; i++) g.line(319.6, Y + 1.4 + i * 0.25, 320.1, Y + 1.4 + i * 0.25, { stroke: '#59636e', lw: 'hair' });
    N.f414(g, 320.2, Y + 1.9, 3.9);
    K.railing(g, 327, Y, 330.5, Y, { h: 1.05, style: 'mesh' }); [328.6, 329.6].forEach(function (b) { g.rect(b, Y, 0.35, 0.7, F('#8a939a')); });
    g.circle(327.45, Y + 0.6, 0.35, { stroke: '#e0662a', lwWorld: 0.12 });   // r4: lifebuoy hung low on the rail, out of the plume line
    g.rect(318.6, Y + 2.7, 1.8, 0.1, '#30343c');
    // BLAST AREA: hatched deck stripe aft of the nozzle, a hazard chain on two stanchions and a sign
    for (i = 0; i < 16; i++) g.rect(324.4 + i * 0.38, Y - 0.01, 0.19, 0.07, i % 2 ? '#1c1c1c' : '#f0c419');
    [324.5, 326.9].forEach(function (b) { g.rect(b - 0.04, Y, 0.08, 1.0, F('#f0c419', 'hair')); g.rect(b - 0.09, Y, 0.18, 0.05, '#30343c'); });
    if (g.px > 6) { var cp = [], u; for (u = 0; u <= 1.0001; u += 0.1) cp.push([324.5 + 2.4 * u, Y + 0.95 - 0.28 * Math.sin(u * PI)]); g.polyline(cp, { stroke: '#d9a400', lw: g.px > 40 ? 2 : 1, dash: g.px > 40 ? [3, 2] : null }); }
    g.rect(324.6, Y + 0.45, 0.62, 0.36, F('#f0c419', 'hair')); g.text('DANGER', 324.91, Y + 0.7, { size: 0.09, fill: '#b01e1e', weight: 700, minPx: 4 }); g.text('JET BLAST', 324.91, Y + 0.56, { size: 0.08, fill: '#1c1c1c', weight: 700, minPx: 4 });
  });
  S.fx({ z: 5, name: 'test-stand plume', bbox: [323, 8, 352, 13.5] }, function (g, t) { var p = N.testPow(); var x = 324.1, y = Y + 1.9;
    if (p > 0.5) { N.plume(g, x, y, p > 0.9 ? 12 : 5, p > 0.9 ? 1 : 0, t); if (p > 0.9) { for (var i = 0; i < 5; i++) g.ellipse(x + 1.3 + i * 1.1, y, 0.25, 0.18, { fill: '#fff4c8', alpha: 0.7 }); g.rect(334, -0.3, 16, 0.6, { fill: '#eaf6f6', alpha: 0.5 + 0.2 * sin(t * 20) }); } }
    else g.ellipse(x + 1.5, y, 1.0, 0.15, { fill: '#cfd8dc', alpha: 0.3 }); });
  N.crew([
    ['G', 319.0, Y, 'sit+type', 1, 'Test cell operator', 'Watching exhaust temperature as the engine is run up.'], ['G', 319.9, Y, 'inspect', 1, 'Test cell operator', 'Checks the intake screen at idle; stands back of the console at power.', { minPx: 0, at: blastAt(319.9, 316.6) }],
    ['G', 321.4, Y, 'stand', 1, 'Test crew', 'Double hearing protection, fire bottle at her feet. Clears forward of the bulkhead at power: nobody stands beside the engine then.', { minPx: 0, at: blastAt(321.4, 317.5) }],
    ['G', 326.5, Y, 'inspect', -1, 'Test crew', 'Checks the nozzle at idle; clears forward of the bulkhead before the run-up.', { minPx: 0, at: blastAt(326.5, 312.9) }],
    ['S', 329.0, Y, 'lookout', 1, 'Aft lookout', 'Binoculars on the wake at idle; steps inside the jet shop door while the engine is at power.', { minPx: 0, at: blastAt(329.0, 313.8) }],
    ['W', 327.8, Y, 'stand', -1, 'Fire watch', 'Stands by the blast-area chain at idle, with the fire bottle behind the bulkhead at power.', { minPx: 0, at: blastAt(327.8, 317.2) }]
  ]);
  S.person({ role: 'Sailor', note: function () { return N.testPow() > 0.5 ? 'Retreated behind the booth while the engine roars.' : 'Watching the wake at the rail while the engine idles.'; }, costume: N.cos('S', 415), at: function () { return N.testClear() ? [315.9, Y] : [330.0, Y]; }, pose: 'lean', facing: 1 });
  N.crew([['S', 197.8, HD + 3.1, 'phone', -1, 'Conflagration station watch', 'Reports "Conflag two, all secure" to Damage Control Central every hour.']]);
});
