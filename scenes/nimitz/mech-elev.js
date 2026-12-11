/* NIMITZ part — aircraft elevator No.2 (animated; El 1 and El 3 rest at flight-deck level), weapons elevators, action "elevator".
   Clock e = S.state.elT (0..180 s, dossier §6.3): 0-4 horn, stanchions · 4-14.3 down · 16-34 jet pushed on tail-first ·
   37-47.3 up · 50-60 towed off to the Corral · then the platform is deck space until the next cycle.
   The platform hangs OUTBOARD of the far hull side, so it is drawn clipped to the hangar doorway and to the air above the deck. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, PI = Math.PI, FD = N.FD, HD = N.HD, sm = XS.smooth, cl = XS.clamp, E2 = N.EL[1];
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var el = N.elT, HNG = 134.45, RNG = 157, CNG = 171.5;
  var EV = N.elev = {
    y: function (e) { return e < 4 ? FD : e < 14.3 ? FD - 11 * N.trap(e - 4, 10.3, 1.5) : e < 37 ? HD : e < 47.3 ? HD + 11 * N.trap(e - 37, 10.3, 1.5) : FD; },
    jetX: function (e) { return e < 16 ? HNG : e < 34 ? HNG + (RNG - HNG) * sm((e - 16) / 18) : e < 50 ? RNG : e < 60 ? RNG + (CNG - RNG) * sm((e - 50) / 10) : CNG; },
    moving: function (e) { return (e > 2 && e < 16) || (e > 34 && e < 50); }
  };
  S.action({ id: 'elevator', label: 'Run aircraft elevator 2', desc: 'Horn, stanchions up: the 360 m² platform drops to the hangar, takes a Super Hornet and its tractor, and lifts them 11 m in well under half a minute.', duration: 60, cooldown: 3, onStart: function (S) { S.state.elT = 0; } ,
    camera: function (p, e) { if (e > 62) return null; return e < 14 ? { x: 159, y: 15, w: 44 } : e < 37 ? { x: 152, y: 13, w: 46 } : { x: 160, y: 15, w: 44 }; } });

  function rider(g, x, y, k, pose, f, seed) { K.person(g, x, y, { costume: N.cos(k, seed), pose: pose, facing: f, t: g.t, seed: seed }); }
  function platform(g, e, t) { var y = EV.y(e), jx = EV.jetX(e), on = e >= 28 && e < 54;
    // guide rails, hoist ropes
    g.rect(E2.x0 + 3.9, HD, 0.22, 11, F('#7d878c', 'hair')); g.rect(E2.x1 - 4.1, HD, 0.22, 11, F('#7d878c', 'hair'));
    if (y < FD - 0.5) [E2.x0 + 0.6, E2.x0 + 1.0, E2.x1 - 1.0, E2.x1 - 0.6].forEach(function (x) { g.line(x, y, x, 18.2, { stroke: '#30343c', lw: 'hair' }); });
    g.rect(E2.x0, y - 0.9, 25.9, 0.9, F(N.farTone('#6f787e', 0.1), 'obj')); g.rect(E2.x0, y - 0.07, 25.9, 0.07, C.deck); if (g.px > 6) { for (var x = E2.x0 + 1.5; x < E2.x1; x += 2.6) g.line(x, y - 0.85, x, y - 0.1, { stroke: INK, lw: 'hair' }); g.rect(E2.x0, y - 0.2, 25.9, 0.06, '#e8cf3a'); }
    // outboard deck-edge stanchions with chains, up whenever the platform is off the flight deck
    if (y < FD - 0.3 && g.px > 3) { for (var sx = E2.x0 + 0.3; sx < E2.x1; sx += 2.55) g.line(sx, y, sx, y + 1.0, { stroke: '#d8d8d0', lw: Math.max(1, g.px * 0.05) }); g.line(E2.x0 + 0.3, y + 0.95, E2.x1 - 0.3, y + 0.95, { stroke: '#30343c', lw: 'hair' }); g.line(E2.x0 + 0.3, y + 0.55, E2.x1 - 0.3, y + 0.55, { stroke: '#30343c', lw: 'hair' }); }
    if (e >= 34 && e < 60) { N.hornet(g, jx, y, { type: 'F', modex: 201, fold: 1, canopy: 0.8, pilot: true, tank: false, far: 0.06 }); N.tractor(g, jx - 9.1, y, { face: 1, bar: 3 });
      if (e < 50) { rider(g, jx - 9.3, y + 0.5, 'B', 'sit', 1, 81); rider(g, jx + 4.4, y, 'B', 'kneel', -1, 82); rider(g, jx + 7.5, y, 'B', 'kneel', 1, 83); rider(g, jx + 12.6, y, 'B', 'crouch', -1, 84); rider(g, jx - 4, y, 'Y', e > 36 && e < 48 ? 'crouch' : 'stand', 1, 85); if (g.px > 8) { g.line(jx + 5.6, y + 1, jx + 4.4, y, { stroke: '#3a3f48', lw: 'hair' }); g.line(jx + 6, y + 1, jx + 7.4, y, { stroke: '#3a3f48', lw: 'hair' }); } }
      else { rider(g, jx - 9.3, y + 0.5, 'B', 'sit', 1, 81); rider(g, jx + 15 , y, 'Y', 'wave', -1, 85); } }
    else if (e >= 60) { g.alpha(e > 170 ? (180 - e) / 10 : 1); N.hornet(g, CNG, FD, { type: 'F', modex: 201, fold: 1, tank: false, far: 0.1 }); g.alpha(1); }
    else if (e < 10) { g.alpha(1 - e / 10); N.hornet(g, CNG, FD, { type: 'F', modex: 201, fold: 1, tank: false, far: 0.1 }); g.alpha(1); }
    if (y < HD + 2 && XS.loop(t, 6.5) < 0.12 && g.px > 4) g.ellipse(E2.x0 + 8 + 9 * XS.hash(Math.floor(t / 6.5), 2), y - 1.1, 1.6, 0.35, { fill: '#ffffff', alpha: 0.6 });   // spray whipping under the edge
  }
  S.mid({ z: 1, name: 'El 2 platform (doorway)', bbox: [146, 8, 172, 15.7] }, function (g, t) { var e = el(); if (EV.y(e) > 16.6) return; g.push(); g.clipRect(145.6, HD - 0.95, 26.7, 7.7 + 0.95); platform(g, e, t); g.pop(); });   // slab shows below the sill when down
  S.mid({ z: 11, name: 'El 2 platform (above deck)', bbox: [140, 19, 182, 24.5] }, function (g, t) { var e = el(), y = EV.y(e), i; if (y > 13.4) { g.push(); g.clipRect(140, 19.0, 42, 6); platform(g, e, t); g.pop(); }
    // safety stanchions pop up along the deck edge whenever the platform leaves deck level; red beacons
    var up = e < 2 ? 0 : e < 3 ? e - 2 : e < 48 ? 1 : e < 49 ? 49 - e : 0; if (up > 0.02) { for (i = 0; i <= 10; i++) g.line(146 + i * 2.59, 19, 146 + i * 2.59, 19 + 1.1 * up, { stroke: '#e8e8e0', lw: Math.max(1, g.px * 0.05) }); g.line(146, 19 + 1.05 * up, 171.9, 19 + 1.05 * up, { stroke: '#30343c', lw: 'hair' }); g.line(146, 19 + 0.6 * up, 171.9, 19 + 0.6 * up, { stroke: '#30343c', lw: 'hair' }); }
    if (EV.moving(e) && (t * 3 | 0) % 2) { g.circle(146.2, 19.25, 0.22, '#e23a2a'); g.circle(171.7, 19.25, 0.22, '#e23a2a'); if (g.px > 3) { g.circle(146.2, 19.25, 0.8, { fill: '#e23a2a', alpha: 0.25 }); g.circle(171.7, 19.25, 0.8, { fill: '#e23a2a', alpha: 0.25 }); } }
  });
  // r4: while the platform travels past the gallery-deck band it is drawn in front of the cut (the elevator rides outboard of the ship's
  // side), so the jet, tractor and riders stay in view the whole way up and down
  S.fx({ z: -5, name: 'El 2 platform (travelling)', bbox: [140, 6, 182, 32] }, function (g, t) { var e = el(), y = EV.y(e); if (!(y > HD + 0.3 && y < FD - 0.05)) return;
    g.push(); g.clipRect(E2.x0 - 6, HD - 1, 26.9 + 12, 20); platform(g, e, t); g.pop(); });
  /* the jet while it is still inside the hangar (in front of the far wall), tractor pushing it tail-first */
  S.mid({ z: 30, name: 'hangar jet for El 2', bbox: [124, 8, 172, 13.2] }, function (g, t) { var e = el(), jx = EV.jetX(e); if (e >= 34 && e < 70) return; if (e >= 70 && e < 80) g.alpha((e - 70) / 10); var x = e >= 70 ? HNG : jx;
    N.hornet(g, x, HD + 0.05, { type: 'F', modex: 201, fold: 1, canopy: 0.8, pilot: e >= 14 && e < 34, tank: false }); N.tractor(g, x - 9.1, HD + 0.05, { face: 1, bar: 3 }); g.alpha(1);
    if (e >= 14.3 && e < 37 && g.px > 5) g.rect(145.6, HD - 0.02, 0.8, 0.08, '#8a939a'); });
  var HY = HD + 0.05;
  [[-9.3, 0.5, 'B', 'Tractor driver', 'Pushing the jet tail-first onto the elevator: the tow bar steers the nose wheel.', 'sit'], [-13.4, 0, 'Y', 'Hangar deck director', 'Walking backwards with a whistle: one long blast means stop.', 'wave'], [7.2, 0, 'B', 'Wing walker', 'Keeps pace with a wingtip, chock in hand.', 'walk'], [12.4, 0, 'B', 'Tail walker', 'The tail goes on first: she watches the gap to the platform edge.', 'walk']].forEach(function (p, i) {
    S.person({ role: p[3], note: p[4], costume: N.cos(p[2], 86 + i), z: 32, hidden: function () { var e = el(); return e >= 34 && e < 72; }, at: function () { var e = el(); return [(e >= 70 ? HNG : EV.jetX(e)) + p[0], HY + p[1]]; }, pose: function () { var e = el(), mv = e > 16 && e < 34; return { pose: p[5] === 'walk' ? (mv ? 'walk' : 'stand') : p[5], facing: i === 1 ? -1 : 1, u: mv ? EV.jetX(e) * 1.2 : 0 }; } }); });
  S.person({ name: 'ABH3 Tasha Greene', role: 'Elevator operator', costume: N.cos('B', 91), at: [144.3, HY], facing: 1, z: 31, pose: function () { var e = el(); return EV.moving(e) ? { pose: 'lever', note: 'Finger on the button the whole way: if she lets go, the platform stops.' } : { pose: 'phone', note: 'On the sound-powered phone to Flight Deck Control, waiting for the word to run El 2.' }; } });
  S.person({ role: 'Elevator operator (flight deck)', note: 'Works the flight-deck station of El 2 on the director\'s signal: an arm circling downward.', costume: N.cos('B', 92), at: [145.2, FD], facing: 1, z: 20, pose: function () { return EV.moving(el()) ? 'lever' : 'stand'; } });

  /* ================= weapons elevators ================= */
  // lower stage forward (x 82.5-86): 5th deck magazine → 2nd deck, 60 s cycle; aft (242.5-246) half a cycle later
  N.wel = function (t, off) { var u = (t + off) % 60; return u < 22 ? N.D5 : u < 30 ? N.D5 + 8.4 * N.trap(u - 22, 8, 1.5) : u < 44 ? N.D2 : u < 52 ? N.D2 - 8.4 * N.trap(u - 44, 8, 1.5) : N.D5; };
  S.back({ z: -45, name: 'weapons elevator trunks' }, function (g) {
    [[82.5, 86, N.IB, N.D2], [242.5, 246, N.IB + 3.5, N.D2]].forEach(function (r) { g.rect(r[0], r[2], r[1] - r[0], r[3] - r[2] + 2.6, '#59626c'); g.rect(r[0], r[2], 0.12, r[3] - r[2] + 2.6, C.poche); g.rect(r[1] - 0.12, r[2], 0.12, r[3] - r[2] + 2.6, C.poche);
      if (g.px > 6) { for (var y = r[2] + 0.5; y < r[3] + 2.4; y += 0.5) g.rect(r[0] + 0.12, y, 0.2, 0.25, y % 1 < 0.5 ? '#e8cf3a' : '#30343c'); g.rect(r[0] + 0.2, r[3] + 2.3, r[1] - r[0] - 0.4, 0.14, '#e8cf3a'); } });
    // upper stages: enclosed trunks against the far wall through the hangar (hazard-striped doors), 2nd deck doors
    [[88.5, 91.5], [230.5, 233.5], [184.5, 187.5]].forEach(function (r) { g.rect(r[0], N.D2, 3, 2.6, F('#8a939a', 'fine')); if (g.px > 6) for (var i = 0; i < 6; i++) g.poly([r[0] + i * 0.5, N.D2 + 2.3, r[0] + i * 0.5 + 0.25, N.D2 + 2.6, r[0] + i * 0.5 + 0.5, N.D2 + 2.6, r[0] + i * 0.5 + 0.25, N.D2 + 2.3], '#e8cf3a'); });
    g.rect(86, N.D2 + 0.07, 2.5, 0.05, '#e8cf3a'); g.rect(233.5, N.D2 + 0.07, 9, 0.05, '#e8cf3a');           // ordnance lane on the mess deck
  });
  S.mid({ z: 8, name: 'weapons elevator platforms', bbox: [82, -9.5, 247, 8], minPx: 2.5 }, function (g, t) {
    [[82.5, 0], [242.5, 30]].forEach(function (w) { var y = N.wel(t, w[1]), u = (t + w[1]) % 60; g.rect(w[0] + 0.15, y - 0.12, 3.2, 0.16, F(C.gse, 'fine')); if (u > 14 && u < 40) N.skid(g, w[0] + 1.75, y + 0.05, { n: 4 });
      [N.D4, N.D3].forEach(function (d) { var open = cl(1 - Math.abs(y - d) / 2.2, 0, 1); g.rect(w[0] + 0.1 - 1.6 * open, d - 0.14, 1.7, 0.14, '#3a424c'); g.rect(w[0] + 1.75 + 1.6 * open, d - 0.14, 1.7, 0.14, '#3a424c'); }); });
  });
});
