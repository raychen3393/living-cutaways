/* NIMITZ part — round-2 stories and set pieces (dossier §5.5, §6.5, §6.6):
   S2 trap-crew walk-back + LSO debrief · S6 engine change (bay 3 → jet shop) · S8 mail call (C-2 ramp → post office → berthing)
   S11 radar technician aloft (SPS-67 stops while he is up) · S12 FOD walk-down · S14 man-overboard drill "Oscar"
   GQ weapons (RAM launcher on the bow sponson, Sea Sparrow + illuminators aft) · action "anchor" (let go and weigh). */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, cl = XS.clamp, sm = XS.smooth;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var FDy = N.FD, GY = N.GAL + 0.07, HY = N.HD + 0.05, Y2 = N.D2 + 0.07, LAD = N.LAD, top = N.ladTop;

  /* ======================= S2 — the trap aircraft's pilot walks back ======================= */
  // story time runs from the moment the canopy is open (trapT 26) until the next trap touches down (trapT 5.4)
  function s2clock() { var tt = S.state.trapT; return tt >= 26 ? tt - 26 : tt < 5.4 ? tt + 34 : null; }
  var JX = N.WIRES[2] - 125 - N.HOOKDX;                       // parked nose-wheel x of the trapped jet
  S.story({ name: 'S2 trap crew', loop: false, clock: s2clock, idleHidden: true, actors: {
      pilot: { name: 'Lt Cdr Raf "Tank" Ibarra', role: 'Super Hornet pilot, just trapped', costume: N.cos('A', 1201) } },
    script: function (a) {
      a.pilot.at(JX + 0.4, FDy + 2.3, -1).note('Canopy up, unstrapping, a thumbs-up to the plane captain.').pose('sit', 1.2)
        .note('Down the boarding ladder.').walkTo(JX + 0.4, FDy)
        .note('Hands the plane captain the gripe sheet: "Good jet, no gripes."').pose('talk', 1.6, { facing: -1 })
        .note('Walking aft behind the foul line to the island hatch, helmet bag in hand, to the ready room for the LSO debrief.').carry('bag', 'hang').walkTo(198.2, FDy, { speed: 2.35 }); } });
  S.person({ role: 'Aviation fuels ("grape")', costume: N.cos('P', 1202), z: 66, hidden: function () { var c = s2clock(); return c == null || c > 20; },
    at: function () { var c = s2clock() || 0; return [JX + 9 - 4 * sm(cl(c / 8, 0, 1)), FDy]; }, facing: -1,
    pose: function () { var c = s2clock() || 0; return { pose: c < 8 ? 'haul' : 'crouch', u: c, note: c < 8 ? 'Dragging a fuel hose over from the deck-edge station.' : 'Coupling the hose to the single-point refuelling receptacle: hot refuel for the next event.' }; } });
  // LSO debrief in ready room 2 (the grade has already gone up on the greenie board)
  function deb() { var tt = S.state.trapT; return tt > 12 && tt < 38; }
  S.person({ role: 'Landing signal officer', name: 'Lt Sam "Dutch" Vermeer', costume: N.cos('W', 1203, { hat: 'none' }), at: [146.6, GY], facing: -1, prop: 'book', hidden: function () { return !deb(); },
    pose: function () { return { pose: (S.t * 0.4 | 0) % 2 ? 'talk' : 'point', note: 'Debriefing the last pass from the LSO book: "little high in the middle, OK three-wire."' }; } });
  S.person({ role: 'Pilot at the debrief', costume: N.cos('A', 1204, { hat: 'none' }), at: [144.9, GY], facing: 1, hidden: function () { return !deb(); }, pose: 'listen', note: 'Hearing the grade on his last approach: every trap is graded and posted.' });

  /* ======================= S6 — engine change: bay 3 → jet shop (240 s) ======================= */
  var e6 = function (t) { return XS.loop(t, 240) * 240; };
  N.s6X = function (u) { return u < 8 ? 251 + 3 * sm(u / 8) : u < 18 ? 254 : u < 44 ? 254 + 29 * N.trap(u - 18, 26, 4) : 283; };
  S.mid({ z: 34, name: 'S6 engine change', bbox: [236, N.HD, 300, 12] }, function (g, t) { var u = e6(t), x = N.s6X(u), Y = HY;
    if (u > 230) return;
    // engine trailer (yellow, four castors) with the F414 cradled on it; tow tractor + driver while moving
    g.rect(x - 2.6, Y + 0.32, 5.2, 0.18, F(C.gse, 'fine')); [-2.2, -0.8, 0.8, 2.2].forEach(function (d) { g.circle(x + d, Y + 0.16, 0.16, F('#22262e', 'hair')); });
    [-1.6, 1.4].forEach(function (d) { g.rect(x + d - 0.1, Y + 0.5, 0.2, 0.32, F(C.gse, 'hair')); });
    N.f414(g, x - 2, Y + 1.25, 3.9);
    if (u >= 14 && u < 46) { N.tractor(g, x + 4.6, Y, { face: 1, bar: 1.4 }); K.person(g, x + 4.4, Y + 0.5, { costume: N.cos('B', 1210), pose: 'sit', facing: 1, t: t, seed: 1210 }); }
    if (u < 8 && g.px > 8) { g.line(x - 2, Y + 1.25, 251, Y + 1.25, { stroke: '#59636e', lw: 'hair', dash: [3, 3] }); }
    if (u >= 46 && u < 70 && g.px > 6) { var lift = sm(cl((u - 50) / 8, 0, 1)) * 0.8; g.line(x, 12.9, x, Y + 1.7 + lift, { stroke: '#30343c', lw: 'fine' }); g.rect(x - 0.3, Y + 1.7 + lift, 0.6, 0.2, F('#e8cf3a', 'hair')); }
  });
  S.story({ name: 'S6 engine change', loop: 240, actors: {
      a: { name: 'AD1 Grace Whitfield', role: 'Aviation machinist\'s mate, power-plants', costume: N.cos('G', 1211) },
      b: { role: 'Aviation machinist\'s mate', costume: N.cos('G', 1212) } },
    script: function (a) {
      a.a.at(249.2, HY, 1).note('Watching the F414 slide out of the tail on the removal rails: 1.7 tonnes, 3.9 m long.').pose('crouch+inspect', 8)
        .note('Checking the engine is strapped to the trailer.').pose('reach', 6).note('Walking beside the trailer as it is towed aft to the jet shop.').walkTo(281, HY, { speed: 1.1 })
        .note('Hooking the jet shop\'s bridge crane to the engine lifting points.').pose('reach', 18, { facing: 1 }).note('Logging the engine serial number for the build-up work.').pose('write', 12, { prop: 'clipboard' })
        .note('Back to bay 3 for the next job.').walkTo(249.2, HY, { speed: 1.2 });
      a.b.at(256.6, HY, -1).note('Unbolting the last engine mount.').pose('kneel+hammer', 14).note('Walking ahead of the tow, guiding it through the bay 3 door.').walkTo(286, HY, { speed: 1.15 })
        .note('Steadying the engine as the crane takes the weight.').pose('lever', 20, { facing: -1 }).wait(20, 'talk').walkTo(256.6, HY, { speed: 1.2 }); } });

  /* ======================= S8 — mail call (260 s) ======================= */
  var GA = LAD.galA, HA = LAD.hgA, DA = LAD.d2hA;
  S.story({ name: 'S8 mail call', loop: 260, actors: {
      m1: { name: 'ABH3 Tomas Reyes', role: 'Plane handler on a mail run', costume: N.cos('B', 1220) },
      m2: { role: 'Plane handler', costume: N.cos('B', 1221) },
      clerk: { name: 'LS2 Dana Kowalski', role: 'Postal clerk (logistics specialist)', costume: N.cos('S', 1222) },
      ord: { name: 'AN Priya Natarajan', role: 'Division mail orderly', costume: N.cos('S', 1223) },
      rd: { role: 'Sailor off watch', costume: N.cos('T', 1224) } },
    script: function (a) {
      var route = [[286.3, FDy], [GA[0], GA[1]], [HA[0], GY], [HA[0], HY], [top('d2hA'), HY], [DA[0], DA[1]], [203.5, Y2]];
      a.m1.at(277.5, FDy, 1).note('Unloading orange mail sacks from the C-2\'s ramp: the ship\'s first mail in nine days.').pose('reach', 6).carry('sack', 'shoulder', '#e0762a')
        .note('Carrying the mail down to the post office: flight deck, gallery deck, hangar, second deck.').walkTo(route, { speed: 1.4 }).note('Dumping the sack on the post office counter.').carry(null).pose('reach', 3).hide(1);
      a.m2.at(279, FDy, -1).pose('reach', 9).carry('sack', 'shoulder', '#e0762a').walkTo(route, { speed: 1.35 }).carry(null).pose('reach', 3).hide(1);
      var arrive = a.m1.time();
      a.clerk.at(199.0, Y2, 1).note('Waiting for the mail sacks.').until(arrive, 'stand').note('Sorting letters into the pigeon-holes by division and department.').pose('reach', 26).pose('write', 6, { prop: 'clipboard' });
      a.ord.at(206.5, Y2, -1).until(arrive + 22, 'stand', { note: 'Waiting outside the post office: "Mail call!"' }).note('Signing for her division\'s bundle.').walkTo(201.5, Y2).pose('write', 4, { prop: 'clipboard' }).carry('books', 'hands')
        .note('Taking the division\'s mail forward to the berthing compartment.').walkTo(61.5, Y2, { speed: 1.7 }).note('Handing out letters at the racks.').pose('reach', 4, { facing: -1 }).carry(null).pose('talk', 6, { facing: -1 }).hide(4);
      a.rd.at(59.0, Y2, 1).until(a.ord.time() - 14, 'sit', { note: 'Sitting on the edge of a bottom rack, hoping.' }).note('A letter from home, read twice.').pose('sit+read', 30).note('Opening a parcel of homemade biscuits and passing them round.').pose('sit+eat', 12); } });

  /* ======================= S11 — radar technician aloft (200 s) ======================= */
  var A0 = 8, A1 = A0 + 17.8, A2 = A1 + 30, A3 = A2 + 17.8;   // climb, work, climb down
  N.aloft = function () { var u = XS.loop(S.t, 200) * 200; return u > A0 - 2 && u < A3 + 2; };
  S.story({ name: 'S11 man aloft', loop: 200, actors: { tech: { name: 'ET2 Ben Lindqvist', role: 'Electronics technician, man aloft', costume: N.cos('S', 1230, { hat: 'hardhat', hatColor: '#f1f1ea', pack: 'pack', packColor: '#30343c' }) } },
    script: function (a) {
      a.tech.at(210.6, 39.35, -1).note('On the island roof: the "man aloft" chit is signed and the SPS-67 radar on his platform is tagged out and stopped.').pose('strap', 6)
        .walkTo(208.5, 39.35).note('Climbing the mast ladder inside its cage, clipped on to the fall-arrest rail.').walkTo(208.5, 48.14)
        .note('Clipped to the platform rail: swapping a lamp and checking a waveguide flange 48 m above the sea.').pose('reach', 18, { facing: 1 }).pose('crouch+inspect', 12, { facing: -1 })
        .note('Climbing back down; the radar can be restarted once he is off the mast.').walkTo(208.5, 39.35).walkTo(210.6, 39.35).pose('phone', 8).hide(200 - A3 - 10); } });

  /* ======================= S12 — FOD walk-down (once every 300 s, 120 s long) ======================= */
  function fod() { var u = XS.loop(S.t, 300, 0.55) * 300; return u < 120 ? u : -1; }
  var JS = ['Y', 'G', 'B', 'P', 'R', 'N', 'W', 'B', 'G', 'R', 'B', 'N', 'P', 'Y', 'G', 'W', 'R', 'B', 'N', 'G', 'B', 'R', 'P', 'G', 'N', 'B', 'W', 'R', 'G', 'B', 'Y', 'N'];
  JS.forEach(function (k, i) { var dx = (XS.hash(i, 51) - 0.5) * 7, ph = XS.hash(i, 52) * 9;
    S.person({ role: 'FOD walk-down', costume: N.cos(k, 1240 + i), z: 30 + (i % 4) * 10, minPx: 3, hidden: function () { return fod() < 0; },
      at: function () { var u = fod(); return [36 + dx + 0.9 * Math.max(0, u - 6), FDy]; }, facing: 1,
      pose: function () { var u = fod(), stoop = XS.loop(u + ph, 9) < 0.18; return u < 6 ? { pose: 'listen', u: 0, note: 'Mustered at the bow: "FOD walk-down, shoulder to shoulder, eyes on the deck."' } : stoop ? { pose: 'crouch', u: 0, note: 'Picking up a stray safety-wire clipping: a 2-cm scrap can wreck a jet engine.' } : { pose: 'walk', u: (u - 6) * 0.9, note: 'Walking slowly aft in a line across the deck, eyes down, looking for foreign object debris.' }; } }); });

  /* ======================= S14 — man overboard drill "Oscar" (every 600 s) ======================= */
  function mob() { var u = XS.loop(S.t, 600, 0.12) * 600; return u < 95 ? u : -1; }
  N.dummyPos = function (u) { if (u < 3) return [327.5, HY + 1.4]; if (u < 4.2) { var q = (u - 3) / 1.2; return [327.5 + 6 * q, HY + 1.4 + 3 * q - 9.6 * q * q]; } var d = Math.min(1, (u - 4.2) / 25); return [333.5 + 16 * sm(d), -0.15 + 0.2 * sin(u * 1.7)]; };
  N.mobHelo = function (t) { var u = mob(); if (u < 8 || u > 92) return null; var p = N.dummyPos(Math.min(u, 72)); return [sm(cl((u - 8) / 18, 0, 1)) * (1 - sm(cl((u - 78) / 14, 0, 1))), p[0] + 1.5, 13.5]; };
  S.person({ name: 'BM3 Kayla Oduya', role: "Boatswain's mate (drill)", costume: N.cos('O', 1260), at: [326.8, HY], facing: 1, z: 55, hidden: function () { return mob() < 0; },
    pose: function () { var u = mob(); return u < 3 ? { pose: 'carryStand', note: 'Holding "Oscar", the man-overboard dummy, ready to heave it over the fantail rail.' } : u < 4.5 ? { pose: 'aim', note: '"Man overboard, port side!"' } : { pose: 'point', note: 'Pointing at the dummy without taking her eyes off it: the first rule of man overboard.' }; } });
  S.person({ role: 'Aft lookout', costume: N.cos('S', 1261, { hat: 'headset' }), at: [329.6, HY], facing: 1, z: 55, hidden: function () { return mob() < 0; },
    pose: function () { var u = mob(); return u < 4 ? { pose: 'lookout', note: 'Watching the wake.' } : { pose: u < 12 ? 'phone' : 'point', note: u < 12 ? 'Calling the bridge on the sound-powered phone: "Man overboard, port quarter!"' : 'Keeping a pointing arm on the dummy for the helicopter crew.' }; } });
  S.mid({ z: 58, name: 'Oscar dummy', bbox: [325, -1.5, 352, 13] }, function (g, t) { var u = mob(); if (u < 0) return; var p = N.dummyPos(u), r = 0.28;
    if (u > 72 && u < 80) p = [p[0], -0.15 + (13.2 - 0.6) * sm((u - 72) / 8)]; if (u >= 80) return;
    g.push().translate(p[0], p[1]).rotate(u < 4.2 ? u * 4 : 0.2); g.rrect(-0.7, -0.22, 1.4, 0.44, 0.2, F('#e8762a', 'hair')); g.circle(0.85, 0.05, 0.2, F('#e8762a', 'hair')); g.pop();
    if (u > 4.2 && u < 72 && g.px > 3) g.ellipse(p[0], -0.1, 1.2 + 0.3 * sin(t * 2), 0.12, { fill: '#f4f8f8', alpha: 0.7 });
    if (u > 4.2 && u < 4.8) g.ellipse(p[0], 0.2, 1.4, 0.6, { fill: '#ffffff', alpha: 0.8 });
    if (u > 4.2 && u < 40 && (t * 2 | 0) % 2 && g.px > 3) g.circle(p[0] + 1.2, 0.4, 0.18, '#ffe96a');   // smoke-and-flame marker lit
  });
  // Oscar flag at the island yardarm
  S.mid({ z: 4, name: 'Oscar flag', bbox: [214, 45, 218, 50], minPx: 3 }, function (g, t) { var u = mob(); if (u < 6 || u > 90) return; var y = 48.6 - 1.2 * (1 - sm(cl((u - 6) / 4, 0, 1)));
    g.poly([215, y, 216.4, y, 216.4, y + 1.0], '#c0282d'); g.poly([215, y, 215, y + 1.0, 216.4, y + 1.0], '#f2c81e'); g.rect(215, y, 1.4, 1.0, { stroke: INK, lw: 'hair' }); });
  // rescue swimmer on the hoist, under the plane-guard helo while it hovers (the helo frame reads N.mobHelo)
  S.mid({ z: 60, name: 'rescue swimmer', bbox: [325, -1.5, 356, 16] }, function (g, t) { var u = mob(); if (u < 30 || u > 80) return; var p = N.dummyPos(Math.min(u, 72)), hx = p[0] + 1.5, hy = 13.5,
      ext = u < 42 ? sm((u - 30) / 12) : u < 64 ? 1 : 1 - sm((u - 64) / 14), sy = hy - 0.6 - (hy - 0.6 - 0.2) * ext;
    g.line(hx, hy - 0.4, hx, sy + 1.6, { stroke: INK, lw: 'hair' }); K.person(g, hx, sy, { costume: N.cos('M', 1262, { top: '#3a3f48', bottom: '#3a3f48', hat: 'none' }), pose: ext > 0.95 ? 'swim' : 'hang', facing: -1, t: t, u: t, seed: 1262 }); });

  /* ======================= GQ weapons: RAM (bow sponson), Sea Sparrow + Mk 95 illuminators (stern sponson) ======================= */
  N.gqW = function () { var g = S.actionRunning('gq') ? S.actionTime('gq') : -1; return g < 0 ? 0 : g < 10 ? 0 : g < 35 ? sm((g - 10) / 25) : g < 66 ? 1 : g < 80 ? 1 - sm((g - 66) / 14) : 0; };
  S.front({ z: 4, name: 'weapon sponsons', bbox: [-4, 13.6, 338, 18.8] }, function (g) {
    g.poly([-3.2, 15.55, 1.75, 15.55, 1.5, 16.1, -3.0, 16.1], F('#6f787e', 'fine')); g.poly([1.75, 15.55, 1.2, 14.4, 0.5, 15.55], F('#6f787e', 'hair'));          // bow sponson + knee
    g.poly([330.9, 14.6, 337.4, 14.6, 337.2, 15.15, 330.9, 15.15], F('#6f787e', 'fine')); g.poly([330.9, 14.6, 330.9, 13.4, 332.4, 14.6], F('#6f787e', 'hair'));       // stern sponson
    if (g.px > 6) { K.railing(g, -3.0, 16.1, 1.4, 16.1, { h: 0.9, posts: 0.9, color: '#8a9499' }); K.railing(g, 331.2, 15.15, 337.2, 15.15, { h: 0.9, posts: 0.9, color: '#8a9499' }); }
  });
  S.mid({ z: 8, name: 'RAM + Sea Sparrow launchers', bbox: [-4, 15, 338, 18.8] }, function (g, t) { var w = N.gqW(), tr = w * (0.9 + 0.1 * sin(t * 0.7)), el = w * 30 * PI / 180, m = '#9aa3a8';
    // RAM Mk 49: pedestal, 21-cell launcher box; training changes its apparent width
    var bx = -0.8, by = 16.1; g.rect(bx - 0.5, by, 1.0, 0.7, F('#7d878c', 'fine')); g.push().translate(bx, by + 1.05).rotate(el);
    var bw = 2.2 * (1 - 0.45 * tr), bh = 0.95; g.rect(-bw / 2, -bh / 2, bw, bh, F(m, 'fine')); if (g.px > 10) for (var i = 0; i < 4; i++) g.circle(-bw / 2 + 0.05, -0.32 + i * 0.21, 0.07, '#30343c'); g.pop();
    g.rect(bx + 0.9, by, 0.6, 1.6, F('#cfd5d6', 'hair')); g.circle(bx + 1.2, by + 1.8, 0.26, F('#eef0ec', 'hair'));                                                                // FLIR / radome
    // NATO Sea Sparrow Mk 29: 8-cell box on a trainable mount; two Mk 95 illuminator dishes slewing
    var sx = 333.6, sy = 15.15; g.rect(sx - 0.5, sy, 1.0, 0.9, F('#7d878c', 'fine')); g.push().translate(sx, sy + 1.35).rotate(-el);
    var sw = 3.4 * (1 - 0.4 * tr); g.rect(-sw / 2, -0.55, sw, 1.1, F(m, 'fine')); if (g.px > 8) { g.line(-sw / 2, 0, sw / 2, 0, { stroke: INK, lw: 'hair' }); for (i = 1; i < 4; i++) g.line(-sw / 2 + i * sw / 4, -0.55, -sw / 2 + i * sw / 4, 0.55, { stroke: INK, lw: 'hair' }); } g.pop();
    [335.6, 336.6].forEach(function (x, k) { var a = w * (0.5 + 0.3 * sin(t * 0.9 + k)); g.rect(x - 0.12, sy, 0.24, 1.2, F('#7d878c', 'hair')); g.push().translate(x, sy + 1.45).rotate(a); g.ellipse(0, 0, 0.18, 0.5, F('#eef0ec', 'hair')); g.pop(); });
    if (w > 0.9 && (t * 2 | 0) % 2 && g.px > 4) { g.circle(bx, by + 2.2, 0.14, '#e23a2a'); g.circle(sx, sy + 2.4, 0.14, '#e23a2a'); }
  });

  /* ======================= action "anchor": let go the starboard anchor, then weigh (§4.7, §6.6) ======================= */
  var FY = N.L01 + 0.07;
  S.action({ id: 'anchor', label: 'Let go the anchor', desc: 'In an anchorage (not at sea): "Let go!" A maul knocks off the stopper, 27 tonnes of anchor and 166-kg links roar out through the hawse; then the wildcat weighs it home.', duration: 52, cooldown: 4,
    camera: function (p, u) { if (u > 49) return null; return u < 4 ? { x: 22, y: 10, w: 38 } : u < 12 ? { x: 14, y: -6, w: 66 } : u < 26 ? { x: 24, y: 10, w: 40 } : { x: 16, y: 0, w: 58 }; } });
  var at = function () { return S.actionRunning('anchor') ? S.actionTime('anchor') : -1; };
  N.anchorRun = function () { return at() >= 0; };
  S.state.anchor = 0; S.state.anchorA = 0;
  S.onUpdate(function (t, dt, S) { var u = at(), st = S.state; st.anchor = u >= 0 ? 1 : 0;
    var w = u < 0 ? 0 : u < 4 ? 0 : u < 20 ? 9.4 * (u < 6 ? (u - 4) / 2 : u > 17 ? (20 - u) / 3 : 1) : u >= 26 && u < 48 ? -2.6 * cl(Math.min(u - 26, 48 - u) / 1.5, 0, 1) : 0;   // rad/s
    st.anchorA += w * dt; if (u >= 0) st.speed += (0 - st.speed) * Math.min(1, dt * 0.8); });
  N.anchorY = function (u) { if (u < 4) return 8; if (u < 9.5) { var q = (u - 4) / 5.5; return 8 - 40 * q * q; } if (u < 26) return -32; if (u < 46) return -32 + 40 * N.trap(u - 26, 20, 3); return 8; };
  N.chainPaid = function () { var u = at(); return u < 0 ? 0 : XS.clamp((8 - N.anchorY(u)) / 40, 0, 1); };
  // Navy stockless anchor (no stock): shank, crown with two pivoting flukes, shackle. x, y = crown bottom; h = height; f = fluke tilt
  N.stockless = function (g, x, y, h, col, f) { var w = h * 0.55, st = { fill: col, stroke: INK, lw: 'fine' };
    g.push().translate(x, y); g.rect(-h * 0.06, h * 0.22, h * 0.12, h * 0.68, st);
    g.push().translate(0, h * 0.2).rotate(f || 0); g.poly([-w / 2, h * 0.02, -w * 0.38, -h * 0.12, w * 0.38, -h * 0.12, w / 2, h * 0.02, w * 0.12, h * 0.1, -w * 0.12, h * 0.1], st);
    g.poly([-w / 2, h * 0.02, -w * 0.5, h * 0.36, -w * 0.32, h * 0.2, -w * 0.2, h * 0.06], st); g.poly([w / 2, h * 0.02, w * 0.5, h * 0.36, w * 0.32, h * 0.2, w * 0.2, h * 0.06], st); g.pop();
    g.rect(-h * 0.09, h * 0.84, h * 0.18, h * 0.08, st); g.circle(0, h * 0.97, h * 0.06, { stroke: col, lwWorld: h * 0.03, minLw: 1 }); g.pop(); };
  N.HAWSE = [12.2, 8.95];   // r4: housed with the crown just above the 2nd deck, shank up the hawse pipe   // hawse-pipe mouth on the far-side bow plating (beyond the cut)
  // the anchor and chain are beyond the cut: seen through the void behind the stem plating, hidden by the hull below it, seen again under the keel
  // r4: the void beside the stem is empty, so its back wall is the far-side shell plating: show that plating with the hawse mouth and pipe
  S.mid({ z: 4, name: 'far bow plating + hawse', bbox: [8, 5.2, 16, 10.8] }, function (g) { var pl = N.farTone('#8e979c', 0.3), ink = N.farTone(INK, 0.45);
    g.push(); N.hullClip(g); g.rect(8, 5.3, 7.2, 2.5, pl); if (g.px > 6) { for (var x = 9; x < 15.2; x += 0.9) g.line(x, 5.3, x, 7.8, { stroke: N.farTone('#6f787e', 0.3), lw: 'hair' }); g.line(8, 6.55, 15.2, 6.55, { stroke: N.farTone('#6f787e', 0.3), lw: 'hair' }); }
    g.rect(8, 5.3, 7.2, 2.5, { stroke: ink, lw: 'hair' }); g.pop();
    // hawse pipe rising through the bosun's locker to the fo'c'sle deck (dashed: beyond the cut)
    g.poly([11.75, 7.82, 12.65, 7.82, 13.6, 10.8, 12.7, 10.8], { fill: N.farTone('#7d878c', 0.3), stroke: ink, lw: 'hair', dash: [4, 3] });
    g.ellipse(N.HAWSE[0], 7.75, 0.55, 0.18, { fill: N.farTone('#30343c', 0.3), stroke: ink, lw: 'hair' }); });
  S.mid({ z: 5, name: 'anchor + chain', bbox: [2, -40, 16, 11] }, function (g, t) { var u = at(), run = u >= 4 && u <= 47, y = run ? N.anchorY(u) - 2.65 : 5.35, hx = N.HAWSE[0], hy = N.HAWSE[1], x = hx - 0.2 - (3.4 - y) * 0.02;
    var cy = Math.max(-42, y + 3.9), ch = N.farTone('#30343c', 0.25), col = N.farTone('#3a3f48', 0.25);
    function draw() { if (cy < hy - 0.1) { g.line(hx, hy, x, cy, { stroke: ch, lwWorld: 0.22, minLw: 1.6 }); if (g.px > 8) for (var k = cy; k < hy; k += 0.72) g.rect(x + (hx - x) * (k - cy) / (hy - cy) - 0.12, k, 0.24, 0.36, N.farTone('#4a4f58', 0.25)); }
      if (y > -46) N.stockless(g, x, y, 4.0, col, run ? 0.12 * Math.sin(t * 0.7) : 0); }
    g.push(); g.clipRect(5, run ? 2.5 : 5.25, 9, run ? 7.0 : 2.57); N.hullClip(g); draw(); g.pop();
    if (run) { g.push(); var c = g.ctx; c.beginPath(); c.rect(-60, -60, 120, 90); N.hullPath(c); c.clip('evenodd'); draw(); g.pop(); } });
  S.back({ z: 9, name: 'mast ladder cage', bbox: [207.6, 39.3, 209.4, 52.6], minPx: 6 }, function (g) { K.ladder(g, 208.5, 39.3, 52.5, { w: 0.42, color: '#59636e' }); if (g.px > 14) for (var y = 41; y < 52; y += 0.9) g.arc(208.5, y, 0.4, PI, 2 * PI, { stroke: '#59636e', lw: 'hair' }); });
  S.emitter({ kind: 'spray', x: 8.6, y: 0.2, rate: 70, life: 1.0, vel: [0, 5], spread: 1.4, size: 0.14, on: function () { var u = at(); return u > 5.6 && u < 6.8; }, bbox: [0, -1, 18, 8], name: 'anchor splash' });
  S.emitter({ kind: 'dust', x: 20, y: FY + 0.3, box: [12, 0.2], rate: 16, life: 1.6, vel: [0.3, 0.6], size: 0.2, grow: 1.8, color: '#9a5a3a', alpha: 0.28, style: 'disc', on: function () { var u = at(); return u > 4.5 && u < 19; }, bbox: [10, FY, 36, 16], name: 'rust dust' });
  S.emitter({ kind: 'spark', x: 13.0, y: FY + 0.2, rate: 30, life: 0.4, vel: [1, 1.5], on: function () { var u = at(); return u > 4.5 && u < 17; }, bbox: [9, FY, 18, 13], minPx: 4 });
  S.emitter({ kind: 'spray', x: 11.4, y: 7.4, rate: 40, life: 0.8, vel: [-2.5, -1.5], spread: 0.4, size: 0.09, color: '#7fd0a0', on: function () { var u = at(); return u > 27 && u < 46; }, bbox: [2, 0, 14, 9], name: 'hawse wash' });
  [['H', 18.0, 'Stopper man', 'kneel+hammer'], ['H', 28.4, 'Brake man', 'turn'], ['K', 30.8, 'First lieutenant', 'point'], ['H', 12.6, 'Hose team', 'aim']].forEach(function (p, i) {
    S.person({ role: p[2], costume: N.cos(p[0], 1270 + i, i === 1 ? { hat: 'goggles' } : {}), at: [p[1], FY], facing: i === 2 ? -1 : i === 3 ? -1 : 1, z: 56, prop: i === 3 ? 'hose' : undefined, hidden: function () { return at() < 0; },
      pose: function () { var u = at();
        if (i === 0) return u < 4 ? { pose: 'kneel+hammer', note: '"Let go!" One swing of the maul knocks the pelican hook off the stopper.' } : { pose: 'stand', note: 'Clear of the chain: a parting link can kill.' };
        if (i === 1) return { pose: u > 14 && u < 20 ? 'turn' : 'stand', note: u < 20 ? 'Goggles on, hand on the brake wheel, ready to check the chain at the right scope.' : 'Brake on: "Ninety fathoms on deck."' };
        if (i === 2) return { pose: u < 20 ? 'point' : 'stand', note: 'Reporting the chain\'s direction and strain to the bridge.' };
        return { pose: u > 26 && u < 46 ? 'aim' : 'stand', note: 'Hosing mud off each link as the chain comes home through the hawse.' }; } }); });

  /* ======================= 4th deck: main switchboards, load centres, ventilation fan rooms (were empty) ======================= */
  var D4y = N.D4 + 0.07;
  function swbd(g, x0, x1, seed) { for (var x = x0; x + 0.9 <= x1; x += 0.95) { var h = 2.0; g.rect(x, D4y, 0.9, h, F('#9aa6a8', 'hair')); g.rect(x + 0.06, D4y + 1.2, 0.78, 0.6, F('#c9d2d2', 'hair'));
      if (g.px > 10) { var k = XS.hash(x, seed); g.circle(x + 0.25, D4y + 1.5, 0.11, F('#f3f1e4', 'hair')); g.circle(x + 0.62, D4y + 1.5, 0.11, F('#f3f1e4', 'hair')); g.rect(x + 0.2, D4y + 0.55, 0.5, 0.42, F('#59636e', 'hair')); g.rect(x + 0.38, D4y + 0.72, 0.14, 0.08, k > 0.2 ? '#2fa84f' : '#c0282d'); g.rect(x + 0.1, D4y + 1.88, 0.7, 0.06, '#e8e6d8'); } } }
  S.back({ z: -40, name: '4th deck switchgear + fan rooms', bbox: [138, N.D4, 236, N.D3] }, function (g) {
    swbd(g, 153.5, 166, 1); swbd(g, 169, 178.5, 2); swbd(g, 209.5, 222, 3); swbd(g, 225.5, 234.5, 4);
    g.rect(166.5, D4y, 2.2, 0.8, F('#e0e0d6', 'hair')); g.rect(222.4, D4y, 2.8, 0.75, F('#c8b99a', 'hair'));                                      // rubber mat + desk
    // ventilation fan rooms: vane-axial fans in ducts, filters
    [[140, 150.5], [182, 192.5], [196, 206.5]].forEach(function (r) { K.duct(g, [[r[0], 1.25], [r[1], 1.25]], 1.0, { color: '#b9c2c4' }); for (var x = r[0] + 2; x < r[1] - 1; x += 4) { g.rrect(x - 0.8, 0.6, 1.6, 1.3, 0.3, F('#6f8fa0', 'fine')); g.circle(x, 1.25, 0.45, F('#4f6f80', 'hair')); }
      g.rect(r[0] + 0.3, D4y, 1.4, 0.5, F('#8a939a', 'hair')); });
  });
  N.crew([['E', 167.2, D4y, 'sit+write', 1, 'Electrician\'s mate, switchboard watch', 'Logging volts, amps and frequency off the main switchboard every hour.'], ['E', 160, D4y, 'inspect', -1, 'Electrician\'s mate', 'Thermal-imaging a breaker for hot spots.'],
    ['E', 223.6, D4y, 'sit+type', -1, 'Electrical load dispatcher', 'Shedding galley and laundry loads so the catapult pumps have power.'], ['E', 214, D4y, 'turn', 1, 'Electrician\'s mate', 'Racking out a breaker for maintenance, rubber gloves on.'],
    ['S', 145, D4y, 'inspect', 1, 'Machinist\'s mate, A-gang', 'Changing filters in a ventilation fan room.'], ['S', 188, D4y, 'reach', -1, 'Machinist\'s mate', 'Greasing a fan bearing.'], ['S', 201, D4y, 'stand', 1, 'Sounding and security watch', 'Checking the space on her rounds.', { prop: 'torch' }]]);
  [{ x: -0.8, y: 18.0, title: 'RAM launcher', text: 'A 21-round Rolling Airframe Missile launcher on the bow sponson: the last-ditch defence against sea-skimming missiles. It trains and elevates at general quarters.', minPx: 10 },
   { x: 333.6, y: 17.2, title: 'Sea Sparrow', text: 'An 8-cell NATO Sea Sparrow launcher with two Mk 95 illuminator dishes that "paint" the target for the missile seeker.', minPx: 10 },
   { x: 160, y: 1.6, title: 'Main switchboards', text: 'Eight turbine generators feed switchboards like these; electricians shed loads such as galleys and laundry when the catapults and radars need power.', minPx: 12 },
   { x: 208.5, y: 50.5, title: 'Man aloft', text: 'Before anyone climbs the mast the radars on it are switched off and tagged out: a rotating antenna radiates enough energy to injure.', minPx: 12 }].forEach(function (h) { S.hotspot(h); });
});
