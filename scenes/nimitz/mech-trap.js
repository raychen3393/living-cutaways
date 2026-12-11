/* NIMITZ part — arrested recovery (Mk 7 Mod 3): the trap aircraft, cross-deck pendants, arresting engines (Z11),
   LSO platform team, deck status, and the action "trap".  Clock tt = S.state.trapT (-20..40 s, dossier §4.2):
   <5.4 approach down the 3.5° glideslope at 55 m/s · 5.4 touchdown · 5.51 hook takes wire No.3 · runout 2.2 s / 86 m ·
   7.7-9.5 rollback, hook up · 9.5-22 taxi clear, wire retracts · 20 deck green again. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI, FD = N.FD, sm = XS.smooth, cl = XS.clamp, GAL = N.GAL + 0.07;
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  var tt = N.trapT, TD = 5.4, EN = 5.51, RO = 2.2, W3 = N.WIRES[2];
  var TR = N.trapK = {
    hookX: function (t) { if (t < EN) return N.HOOKX + 55 * (TD - t); var u = t - EN; if (u < RO) return W3 - 86 * (1 - (1 - u / RO) * (1 - u / RO)); if (t < 9.5) return W3 - 86 + 2 * sm((t - EN - RO) / 1.6); return W3 - 84 - 41 * sm(cl((t - 9.5) / 12.5, 0, 1)); },
    hookY: function (t) { return t < TD ? FD + N.GS * (this.hookX(t) - N.HOOKX) + (t > 1.5 && t < 3.3 ? -0.6 * sin(PI * (t - 1.5) / 1.8) : 0) : FD; },
    out: function (t) { if (t < EN) return 0; if (t < 9.5) return (W3 - Math.min(W3, this.hookX(t))) / 86; return cl(1 - (t - 9.5) / 10.5, 0, 1) * (84 / 86); },     // wire paid out 0..1 (engine crosshead follows)
    visible: function (t) { return t > -1.3 && t < 40; }
  };
  N.deckGreen = function () { var t = tt(); return t < TD || t >= 20; };
  S.action({ id: 'trap', label: 'Recover an aircraft (trap)', desc: 'A Super Hornet flies the ball down the glideslope and catches the three-wire: 135 knots to zero in two seconds.', duration: 35, cooldown: 3, onStart: function (S) { S.state.trapT = -6; },
    // r4 camera: ride down the glideslope with the jet, hold on the wires for the catch and the runout, then let go
    camera: function (p, e, S) { var c = S.state.trapT; if (e > 30 || c < -7 || c > 22) return null;
      if (c < 3.2) { var cc = Math.max(c, -1.2), hx = TR.hookX(cc + 0.5); return { x: Math.min(hx - 2, 900), y: TR.hookY(cc + 0.5) + 1, w: 75 }; }
      if (c < 12) return { x: 252, y: 22, w: 75 }; return { x: 232, y: 22, w: 90 }; } });

  /* ================= Z11 arresting engine room (static) ================= */
  function engine(g, ex, ghost) { var y = 17.5, f = ghost ? '#aab3b6' : '#8f9aa0';
    g.rect(ex, GAL, 15.2, 0.22, F('#59636e', 'hair')); g.rect(ex + 0.2, y - 0.62, 14.8, 0.1, F('#6a7480', 'hair')); g.rect(ex + 0.2, y + 0.52, 14.8, 0.1, F('#6a7480', 'hair'));             // bed and rails
    [0.3, 5, 9.5, 14.8].forEach(function (d) { g.rect(ex + d, GAL + 0.22, 0.2, y - 0.62 - GAL - 0.22, '#59636e'); });
    g.circle(ex + 0.9, y, 0.5, F(f, 'obj')); g.circle(ex + 0.9, y, 0.36, { stroke: INK, lw: 'hair' }); g.circle(ex + 0.9, y, 0.1, F('#30343c', 'hair'));                                 // fixed sheave bank
    g.rrect(ex + 2, y - 0.375, 5.6, 0.75, 0.12, F(f, 'obj')); if (g.px > 8) { g.rect(ex + 7.5, y - 0.45, 0.25, 0.9, F('#59636e', 'hair')); g.rect(ex + 1.9, y - 0.45, 0.22, 0.9, F('#59636e', 'hair')); }   // main engine cylinder
    g.rrect(ex + 3.2, GAL + 0.3, 4.5, 0.6, 0.3, F('#3f76b8', 'fine')); g.rrect(ex + 8.2, GAL + 0.3, 2.4, 0.5, 0.25, F('#d8d4c2', 'hair')); g.rrect(ex + 10.9, GAL + 0.3, 2.4, 0.5, 0.25, F('#d8d4c2', 'hair'));   // accumulator + air flasks
    g.rect(ex + 3.4, y + 0.42, 1.5, 0.5, F('#b9a24a', 'fine')); K.pipe(g, [[ex + 4.1, y + 0.4], [ex + 4.1, GAL + 0.9]], 0.16, { color: 'steel' });                                         // constant-runout valve
    g.rect(ex + 12.6, GAL + 0.95, 1.6, 0.9, F('#7d8a8f', 'hair')); if (g.px > 10) { for (var i = 0; i < 7; i++) g.line(ex + 12.75 + i * 0.22, GAL + 0.98, ex + 12.75 + i * 0.22, GAL + 1.82, { stroke: INK, lw: 'hair' }); K.pipe(g, [[ex + 13.4, GAL + 1.85], [ex + 13.4, 18.6]], 0.1, { color: C.sw }); }
    g.rect(ex + 1.5, GAL + 0.02, 12, 0.05, '#3a2a20'); }
  S.back({ z: -50, name: 'Z11 arresting engines', bbox: [226, 16.2, 286, 18.76] }, function (g) {
    g.rect(228, 17.3, 7, 0.7, { fill: '#b3bbbd' }); g.rect(268.5, 17.3, 1.4, 0.7, { fill: '#b3bbbd' }); g.circle(228.6, 17.65, 0.45, { fill: '#a3acaf' });     // ends of engines 1 and 4 beyond
    engine(g, 232); engine(g, 252);
    // sheave damper, barricade stowage
    g.rect(270, 17.75, 3.6, 0.5, F('#8f9aa0', 'fine')); g.rect(273.6, 17.92, 2.2, 0.16, F('#dfe3e3', 'hair')); g.circle(276, 18.0, 0.32, F('#8f9aa0', 'fine')); g.rect(270, GAL, 0.3, 1.5, '#59636e'); g.rect(273.2, GAL, 0.3, 1.5, '#59636e');
    g.rect(276.8, GAL, 9, 1.1, F('#8a9296', 'fine')); if (g.px > 8) { for (var x = 277; x < 285.6; x += 0.5) g.line(x, GAL + 1.1, x + 0.25, GAL + 1.55, { stroke: '#d8c9a8', lw: 'fine' }); g.rect(276.9, GAL + 1.1, 8.8, 0.4, { fill: '#d8c9a8', alpha: 0.7 }); }
    N.fireStn(g, 248.8, GAL); N.fireStn(g, 227, GAL);
    if (g.px > 6) { g.line(233, 18.0, 233, 18.6, { stroke: '#30343c', lw: 'fine' }); g.line(233, 18.6, 254.6, 18.6, { stroke: '#30343c', lw: 'hair', dash: [5, 4] }); g.line(253, 18.0, 253, 18.6, { stroke: '#30343c', lw: 'fine' }); g.line(253, 18.6, 266.8, 18.6, { stroke: '#30343c', lw: 'hair', dash: [5, 4] }); }
  });
  S.mid({ z: 6, name: 'arresting engine motion', bbox: [226, 16.2, 286, 18.76] }, function (g, t) { var o = TR.out(tt()), y = 17.5;
    [[232, o], [252, 0]].forEach(function (e) { var cx = e[0] + 14 - 4.6 * e[1];
      g.rect(cx - 6.4, y - 0.25, 6.4, 0.5, F('#e6eaea', 'fine')); g.rect(cx - 6.4, y + 0.08, 6.4, 0.07, '#ffffff');                                   // ram (polished)
      g.rect(cx - 0.2, y - 0.6, 0.9, 1.2, F('#59636e', 'obj')); g.circle(cx + 0.25, y, 0.46, F('#8f9aa0', 'fine')); g.circle(cx + 0.25, y, 0.1, '#30343c');   // crosshead and its sheaves
      if (g.px > 5) { g.line(e[0] + 0.9, y + 0.48, cx + 0.25, y + 0.45, { stroke: '#30343c', lw: 'hair' }); g.line(e[0] + 0.9, y - 0.48, cx + 0.25, y - 0.45, { stroke: '#30343c', lw: 'hair' }); g.line(e[0] + 0.9, y + 0.3, cx + 0.25, y + 0.28, { stroke: '#30343c', lw: 'hair' }); }
      if (g.px > 8) { K.gauge(g, e[0] + 5.4, GAL + 1.25, 0.2, 0.3 + 0.5 * e[1], { redline: 0.9 }); g.circle(e[0] + 4.15, y + 0.67, 0.2, F('#f3f1e4', 'hair')); g.line(e[0] + 4.15, y + 0.67, e[0] + 4.15 + 0.16 * cos(1.1), y + 0.67 + 0.16 * sin(1.1), { stroke: '#b02a20', lw: 'hair' }); } });
    var c = tt(), k = c > EN && c < EN + 0.9 ? sin(PI * (c - EN) / 0.9) : 0; g.rect(273.6 - 2 * k, 17.92, 2.2, 0.16, F('#dfe3e3', 'hair')); g.circle(276 - 2 * k, 18.0, 0.32, F('#8f9aa0', 'fine'));
  });

  /* ================= on deck: wires, the trap aircraft ================= */
  // cross-deck pendants: 35 mm wire held 5-14 cm off the deck on bowed springs. Once hooked, both arms of the V project onto the
  // line from the deck-edge sheaves (at the wire's rest position) to the hook; drawn as a light steel line over a dark core.
  function wireLine(g, pts) { var w = Math.max(3, g.px * 0.09); g.polyline(pts, { stroke: '#1c2026', lw: w + 1.6, cap: 'round' }); g.polyline(pts, { stroke: '#c9ced2', lw: w * 0.55, cap: 'round' }); }
  var WP = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]];
  S.mid({ z: 44, name: 'wires', bbox: [160, 18.9, 282, 20.6], minPx: 3 }, function (g, t) { var c = tt(), hx = TR.hookX(c), i, j;
    for (i = 0; i < 4; i++) { var x = N.WIRES[i]; if (i === 2 && c > EN && c < 20) continue; var lift = i === 2 && c > 19 && c < 21 ? 0.25 * sin(PI * (c - 19) / 2) : 0;
      g.rect(x - 0.45, 19.0, 0.9, 0.1 + lift, { fill: '#2a2f36' }); g.ellipse(x, 19.12 + lift, 0.2, 0.06, { fill: '#c9ced2', stroke: '#1c2026', lw: 'hair' });
      if (g.px > 14) { g.path(function (k) { k.moveTo(x - 0.45, 19.0); k.quadraticCurveTo(x, 19.16, x + 0.45, 19.0); }, { stroke: '#e8cf3a', lw: 'fine' }); } }
    if (c > EN && c < 9.3) { var hy = FD + 0.12 + (c < EN + RO ? 0.45 * sin(PI * (c - EN) / RO) : 0); for (j = 0; j < 9; j++) { var u = j / 8; WP[j][0] = W3 + (hx - W3) * u; WP[j][1] = 19.22 + (hy - 19.22) * u + 0.25 * u * (1 - u) * 4 * (c < EN + RO ? 1 : 0.3); } wireLine(g, WP); }
    else if (c >= 9.3 && c < 20) { var o = TR.out(c), xe = W3 - 86 * o; for (j = 0; j < 9; j++) { var u2 = j / 8; WP[j][0] = W3 + (xe - W3) * u2; WP[j][1] = 19.22 + 0.14 * sin(u2 * 9 + t * 14) * (1 - u2) * u2 * 4; } wireLine(g, WP); g.circle(xe, 19.1, Math.max(0.12, 2 / g.px), { fill: '#c9ced2', stroke: '#1c2026', lw: 'hair' }); }
  });
  S.mid({ z: 62, name: 'trap aircraft', bbox: [100, 17, 640, 48] }, function (g, t) { var c = tt(); if (!TR.visible(c)) return; var hx = TR.hookX(c), hy = TR.hookY(c);
    if (c > 36) g.alpha(cl((40 - c) / 4, 0, 1));
    if (c < TD) N.hornet(g, hx, hy, { type: 'E', modex: 410, pilot: true, hook: 1, hookA: 1.0, pitch: 0.14 + 0.012 * sin(t * 2.3), pivot: [15.81, -0.16], mil: true, abLen: 2.5 + (c > 1.5 && c < 3.3 ? 1.5 : 0), tank: true, aam: true });
    else { var run = c < EN + RO, nose = c < EN + RO ? -0.03 * sin(PI * cl((c - TD) / 0.8, 0, 1)) : 0;
      N.hornet(g, hx - N.HOOKDX, FD, { type: 'E', modex: 410, pilot: true, hook: c < 8.4 ? 1 : 1 - sm((c - 8.4) / 1), pitch: c < TD + 0.25 ? 0.14 * (1 - (c - TD) / 0.25) : nose, pivot: c < TD + 0.25 ? [10.4, 0] : null, squat: run ? 0.25 : 0, mil: c < 8, abLen: run ? 4 : 2, fold: sm(cl((c - 10) / 3, 0, 1)), canopy: sm(cl((c - 24) / 2, 0, 1)), tank: true, aam: true }); }
    g.alpha(1);
  });
  S.emitter({ kind: 'smoke', at: function () { return [TR.hookX(tt()) - 5, FD + 0.2]; }, rate: 60, life: 1.3, vel: [3, 0.8], spread: 0.8, size: 0.3, grow: 2.4, color: '#c9c6c0', alpha: 0.6, on: function () { var c = tt(); return c >= TD && c < TD + 0.35; }, bbox: [230, 19, 280, 24], name: 'tyre smoke' });
  S.emitter({ kind: 'spark', at: function () { return [TR.hookX(tt()), FD + 0.06]; }, rate: 120, life: 0.35, vel: [6, 1.5], on: function () { var c = tt(); return c >= TD && c < EN + 0.15; }, bbox: [245, 19, 275, 22], name: 'hook sparks' });

  /* ================= people: LSOs, hook runner, director ================= */
  var LS = [['Controlling LSO', 286.1, 'Lt Sam "Dutch" Vermeer', 'Pickle switch held high, handset to his ear, talking the pilot down: "You\'re a little low... power."'], ['Backup LSO', 286.9, null, 'Second pickle in hand: either of them can wave the jet off.'], ['CAG LSO', 284.6, null, 'The air wing\'s senior LSO, arms folded, watching.'],
    ['LSO writer', 285.35, null, 'Writes the grade in the book as the controlling LSO dictates: "little high in the middle, OK three-wire".'], ['LSO under training', 287.8, null, 'Learning to see a good pass from a bad one.']];
  LS.forEach(function (l, i) { S.person({ name: l[2] || undefined, role: l[0], note: l[3], costume: N.cos('W', 50 + i, i === 3 ? {} : { hat: i % 2 ? 'cranial' : 'headset' }), at: [l[1], FD], z: 72, prop: i === 3 ? 'clipboard' : i < 2 ? 'radio' : undefined,
    pose: function () { var c = tt(), look = c < TD ? 1 : -1; if (c > -4 && c < TD) return { pose: i === 0 ? 'pointUp' : i === 2 ? 'stand' : i === 3 ? 'stand' : 'lookout', facing: 1 }; if (c >= TD && c < 9.5) return { pose: i === 0 ? 'point' : 'stand', facing: -1 }; if (c >= 9.5 && c < 20) return { pose: i === 3 ? 'write' : i === 0 ? 'talk' : 'listen', facing: i === 3 ? 1 : -1 }; return { pose: i === 4 ? 'talk' : 'stand', facing: i % 2 ? 1 : -1 }; } }); });
  S.person({ role: 'Hook spotter', note: '"Gear down, hook down, clear deck." Binoculars on every aircraft in the groove.', costume: N.cos('G', 56), at: [284.5, FD], z: 72, facing: 1, pose: 'lookout', prop: 'binoculars' });
  S.person({ role: 'Hook runner', costume: N.cos('G', 57), z: 58, at: function () { var c = tt(); if (c < 9.5 || c > 19) return [246, FD]; if (c < 13.5) return [246 - 60 * (c - 9.5) / 4 * 0.9, FD]; if (c < 15) return [192, FD]; return [192 + 54 * (c - 15) / 4, FD]; },
    pose: function () { var c = tt(); if (c < 9.5 || c > 19) return { pose: 'kneel', facing: -1, u: 0, note: 'Behind the foul line until the jet stops.' }; if (c < 13.5) return { pose: 'run', facing: -1, u: (c - 9.5) * 3.4, note: 'Sprinting out to check the wire is clear of the hook.' }; if (c < 15) return { pose: 'wave', facing: 1, u: 0, note: 'Wire clear: signals the deck-edge operator to retract.' }; return { pose: 'run', facing: 1, u: (c - 15) * 3.4, note: 'Back behind the foul line before the next one.' }; } });
  S.person({ role: 'Aircraft director', costume: N.cos('Y', 58), z: 64, at: function () { var c = tt(); var hx = TR.hookX(Math.max(c, EN + RO)); return [c < 7.6 || c > 30 ? 176 : Math.min(176, hx - N.HOOKDX - 7), FD]; },
    pose: function () { var c = tt(); if (c > 7.6 && c < 9.5) return { pose: 'pointUp', facing: 1, note: '"Hook up": thumb jerked up into the palm.' }; if (c >= 9.5 && c < 22) return { pose: 'wave', facing: 1, note: 'Brisk "come ahead, fold wings": the landing area must be clear in seconds.' }; return { pose: 'stand', facing: 1, note: 'Waiting forward of the wires for the next trap.' }; } });
  [[120.5, 'B', 'kneel', 'Chocks in the moment the jet stops; then chains.'], [124.8, 'B', 'kneel', 'Four chains in ten seconds.'], [128.5, 'R', 'cheer', 'De-arm crew: pins in, hands up to show the pilot.'], [116.2, 'N', 'salute', 'Plane captain meeting her jet.']].forEach(function (p, i) { S.person({ costume: N.cos(p[1], 60 + i), at: [p[0], FD], z: 66, facing: i % 2 ? -1 : 1, note: p[3], hidden: function () { var c = tt(); return c < 22.5 || c > 37; }, pose: p[2] }); });
  /* Z11 crew */
  N.crew([
    ['G', 236.4, GAL, 'phone', 1, 'Arresting engine operator (wire 3)', '"Set two-seven-zero, Hornet." Sets the aircraft weight on the constant-runout valve before every pass.'], ['G', 256.4, GAL, 'turn', 1, 'Arresting engine operator (wire 2)', 'Dialling the weight setting: thousands of pounds.'],
    ['G', 244.4, GAL, 'inspect', -1, 'Gear crew', 'Checking the fluid level sight glass: 1,440 litres of ethylene glycol.'], ['G', 229, GAL, 'reach', 1, 'Gear crew', 'Greasing a fairlead sheave.'], ['G', 263.5, GAL, 'crouch', -1, 'Gear crew', 'Emptying a drip pan.'], ['G', 271.5, GAL, 'inspect', 1, 'Gear crew', 'Watching the sheave damper kick at each engagement.'],
    ['Y', 249, GAL, 'write', 1, 'Gear maintenance chief', 'Counts traps: each cross-deck pendant is replaced after about a hundred.', { prop: 'clipboard', costume: N.cos('Y', 66, { hat: 'none' }) }], ['S', 280, GAL, 'stand', -1, 'Fire watch', 'Hydraulic fluid mist and hot metal: someone always stands fire watch.', { prop: 'extinguisher' }]
  ]);
});
