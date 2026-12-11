/* SHUTTLE part — the orbiter, cut on its plane of symmetry. Nose up, belly (black tiles) to the RIGHT facing the tank,
   payload-bay doors and tail fin to the LEFT. In every room "up" is toward the nose; a deck's own floor is its right-hand wall. */
XS.part('shuttle', function (S) {
  var K = XS.kit, M = XS.mat, X = XS.sc_shuttle, C = X.C, INK = XS.INK, lerp = XS.lerp, sin = Math.sin, cos = Math.cos, PI = Math.PI, F = X.flat;
  var FD = X.FD, MD = X.MD, BAY = X.BAY, SL = X.SL, STRUCT = '#3d4654';

  /* ---------- beyond the cut, outside the fuselage silhouette: port OMS pod and its engine ---------- */
  X.sback({ z: -28, name: 'OMS pod (beyond)', bbox: [-12.8, 19.0, -9, 26] }, function (g) {
    var e = [-11.3, 21.2], x = [-11.9, 19.3];
    g.poly([e[0] - 0.2, e[1], e[0] + 0.25, e[1] - 0.1, x[0] + 0.6, x[1] + 0.1, x[0] - 0.55, x[1] + 0.4], { fill: '#aeb3b8', stroke: INK, lw: 'obj' });          // niobium OMS bell
    g.poly(F(X.OMS), { fill: C.orbW, stroke: INK, lw: 'obj' }); g.shadePoly([-12.6, 22, -12.6, 20, -11, 19.6, -9.1, 20.4, -9.1, 21.2, -11, 20.6, -12, 21], 0.14);
    // broken-out window: OMS propellant tank, helium sphere, aft RCS spheres
    g.path(function (c) { c.moveTo(-12.3, 23.8); c.lineTo(-12.05, 22.3); c.lineTo(-12.2, 21.4); c.lineTo(-11.6, 20.7); c.lineTo(-11.2, 21.0); c.lineTo(-11.2, 25.2); c.lineTo(-11.8, 25.3); c.closePath(); }, { fill: '#59606c', stroke: INK, lw: 'fine' });
    g.rrect(-11.95, 22.6, 0.7, 2.4, 0.3, { fill: '#c7b98a', stroke: INK, lw: 'fine' }); g.light(-11.9, 22.9, 0.12, 1.8, 0.3);
    g.circle(-11.55, 21.9, 0.33, { fill: C.pHe, stroke: INK, lw: 'fine' }); g.circle(-11.75, 21.15, 0.24, { fill: '#b08a5a', stroke: INK, lw: 'hair' });
    // aft RCS jets: up-firing trio on the edge, aft-firing pair, side-firing quartet on the face
    if (g.px > 12) { g.dots([-12.6, 20.7, -12.6, 21.0, -12.6, 21.3], 0.1, { fill: C.tile, stroke: INK, lw: 'hair' }); g.dots([-12.2, 19.75, -11.8, 19.7], 0.1, { fill: C.tile, stroke: INK, lw: 'hair' }); g.dots([-12.3, 20.2, -12.0, 20.15, -11.7, 20.1, -11.4, 20.05], 0.09, { fill: '#f4f6f7', stroke: INK, lw: 'hair' }); }
    if (g.px > 50) g.text('paper rain covers', -12.0, 19.95, { size: 0.09, fill: INK, align: 'center' });
  });

  /* ---------- interior base tones (everything inside the structure line) ---------- */
  X.sback({ z: -26, name: 'orbiter interior base', bbox: [-11.4, 20.4, -5.3, 53.3] }, function (g) {
    g.push(); g.clip(function (c) { X.trace(c, X.ORBIN); });
    g.rect(-11.5, 49.59, 6.2, 3.7, C.primerS);                         // nose section
    g.rect(-11.5, 44.41, 6.2, 5.18, '#5d6746');                        // forward fuselage shell round the crew module
    g.rect(-11.5, 26.0, 6.2, 18.41, '#c5c7bf');                        // payload bay (doors closed: one tone down)
    g.rect(BAY.x1, 26.0, 1.0, 18.41, C.primerS);                       // under the bay liner: lower fuselage
    g.rect(-11.5, 20.4, 6.2, 5.6, C.aft);                              // aft compartment
    g.pop();
  });

  /* =========================== NOSE: RCC cap, forward RCS, nose-gear well (Z05) =========================== */
  X.sback({ z: -20, name: 'nose', bbox: [-9.2, 49.6, -5.6, 53.3] }, function (g) {
    var i;
    g.push(); g.clip(function (c) { X.trace(c, X.ORBIN); });
    g.rect(-6.9, 49.6, 1.3, 2.0, { fill: C.primer, stroke: INK, lw: 'fine' });                                 // nose-gear well
    g.poly([-7.6, 52.55, -6.6, 52.55, -6.4, 53.3, -7.7, 53.3], { fill: '#e8e0c8' });                           // insulation blankets behind the cap
    for (i = 0; i < 5; i++) g.line(-9, 49.9 + i * 0.55, -5.6, 49.9 + i * 0.55, { stroke: C.primer, lw: 'fine' });   // frames
    g.pop();
    // forward RCS: fuel and oxidiser spheres (a second pair beyond), helium, thruster valves
    g.circle(-7.3, 50.5, 0.45, { fill: '#8d7a56', stroke: INK, lw: 'hair' }); g.circle(-7.3, 51.5, 0.42, { fill: '#8a6a52', stroke: INK, lw: 'hair' });
    g.circle(-7.45, 50.35, 0.485, { fill: '#c7b98a', stroke: INK, lw: 'obj' }); g.light(-7.75, 50.45, 0.2, 0.2, 0.35); g.circle(-7.45, 51.35, 0.485, { fill: '#b08a5a', stroke: INK, lw: 'obj' }); g.light(-7.75, 51.45, 0.2, 0.2, 0.3);
    g.circle(-6.6, 51.75, 0.2, { fill: C.pHe, stroke: INK, lw: 'fine' }); g.circle(-6.95, 52.15, 0.2, { fill: C.pHe, stroke: INK, lw: 'fine' });
    if (g.px > 14) { K.pipe(g, [[-7.45, 51.85], [-7.45, 52.3], [-7.0, 52.5]], 0.05, { color: '#b08a5a' }); K.pipe(g, [[-7.9, 50.5], [-8.15, 51.0], [-8.15, 51.6]], 0.05, { color: '#c7b98a' });
      g.dots([-8.2, 51.0, -8.14, 51.3, -8.05, 51.6], 0.1, { fill: C.tile, stroke: INK, lw: 'hair' });                                        // up-firing jets on the left flank
      g.dots([-7.0, 50.9, -6.8, 50.9, -6.6, 50.9, -6.4, 50.9], 0.11, { fill: '#f4f6f7', stroke: INK, lw: 'hair' });                           // side-firing jets under paper covers
      g.dots([-7.25, 52.45, -6.98, 52.6, -6.7, 52.4], 0.07, { fill: '#f4f6f7', stroke: INK, lw: 'hair' }); }
    // nose landing gear, retracted forward: oleo strut, twin wheels, up-lock, actuator
    K.bar(g, [[-6.2, 49.8], [-6.35, 51.0]], 0.13, '#c9ced6'); g.circle(-6.35, 51.0, 0.405, { fill: '#2b2d33', stroke: INK, lw: 'obj' }); g.circle(-6.35, 51.0, 0.17, { fill: '#c9ced6', stroke: INK, lw: 'hair' });
    K.bar(g, [[-6.75, 49.75], [-6.3, 50.4]], 0.06, C.pHyd); g.circle(-6.2, 49.8, 0.1, { fill: '#59606c', stroke: INK, lw: 'hair' });
    if (g.px > 22) { g.arc(-6.35, 51.5, 0.09, 0, PI, g.ink('fine')); g.rect(-9.05, 49.75, 0.3, 0.4, { fill: '#b9b5a6', stroke: INK, lw: 'hair' }); }                          // up-lock hook; star-tracker door
  });

  /* =========================== CREW MODULE (Z01 flight deck, Z02 middeck, Z03 equipment bays) =========================== */
  function seat(g, hx, hy, dz) {              // launch seat: back horizontal (head to the left), pan vertical going up from the hips
    var o = dz * 0.15; g.push().translate(o, o);
    g.rrect(hx - 1.08, hy - 0.2, 1.12, 0.09, 0.03, { fill: '#5a6a80', stroke: INK, lw: 'fine' }); g.rrect(hx - 1.25, hy - 0.22, 0.22, 0.13, 0.04, { fill: '#3c4250', stroke: INK, lw: 'hair' });
    g.rrect(hx - 0.02, hy - 0.2, 0.09, 0.5, 0.03, { fill: '#5a6a80', stroke: INK, lw: 'fine' });
    g.line(hx - 0.9, hy - 0.2, hx - 0.9, hy - 0.42, { stroke: '#8d949b', lw: 'obj' }); g.line(hx - 0.2, hy - 0.2, hx - 0.2, hy - 0.42, { stroke: '#8d949b', lw: 'obj' }); g.line(hx - 1.0, hy - 0.42, hx + 0.37, hy - 0.42, { stroke: '#8d949b', lw: 'obj' });
    g.pop();
  }
  X.drawSeat = seat;
  X.sback({ z: -19, name: 'flight deck', bbox: [-11.1, 44.5, -8.6, 49.7] }, function (g) {
    var i, j, c = g.ctx;
    g.push(); g.clip(function (c) { X.trace(c, X.CM); });
    g.rect(FD.x0, 44.56, 2.36, 5.1, C.cabin); g.shade(FD.x0, 44.56, 2.36, 0.25, 0.1); g.shade(-8.95, 44.56, 0.27, 4.4, 0.1);
    // daylight from the forward windows falls across the seats
    g.lightPoly([-10.9, 47.3, -9.5, 49.1, -8.8, 47.6, -10.3, 46.2], 0.28);
    // forward equipment behind the instrument panel
    g.rect(-9.6, 48.55, 0.95, 1.0, { fill: '#59606c' });
    // overhead panels on the left wall (circuit-breaker fields)
    g.rect(-11.02, 45.6, 0.2, 1.6, { fill: '#3c4250', stroke: INK, lw: 'fine' }); if (g.px > 45) { var p = []; for (i = 0; i < 9; i++) for (j = 0; j < 3; j++) p.push(-10.98 + j * 0.06, 45.7 + i * 0.17); g.dots(p, 0.015, { fill: '#d7dbe0' }); }
    // overhead window (far one) in the left wall
    g.rect(-11.03, 44.85, 0.1, 0.55, { fill: '#a9d4ea', stroke: INK, lw: 'fine' });
    // main instrument panel: a wedge with three CRTs, 8-ball, tape meters, glareshield
    g.poly([-8.85, 48.5, -10.15, 48.07, -10.07, 47.83, -8.77, 48.26], { fill: '#3c4250', stroke: INK, lw: 'obj' }); g.line(-10.2, 48.0, -10.02, 47.76, { stroke: INK, lw: 'obj' });
    if (g.px > 22) { for (i = 0; i < 3; i++) { var u = 0.2 + i * 0.25; g.rect(lerp(-8.82, -10.1, u) - 0.07, lerp(48.36, 47.93, u) - 0.06, 0.14, 0.12, { fill: '#3fcf6a' }); } g.circle(-9.98, 48.0, 0.06, { fill: '#c9a86a', stroke: INK, lw: 'hair' }); }
    if (g.px > 70) { g.rect(-9.0, 48.33, 0.1, 0.05, '#e0503a'); g.text('8:55', -8.95, 48.35, { size: 0.045, fill: '#fff', align: 'center', baseline: 'middle' }); }
    g.line(-9.2, 48.6, -10.3, 48.2, { stroke: '#e0c040', lw: 'fine' });                                              // handhold bar over the panel
    // centre console between the front seats
    g.rect(-9.15, 46.9, 0.47, 1.15, { fill: '#454b5a', stroke: INK, lw: 'fine' }); if (g.px > 40) { p = []; for (i = 0; i < 8; i++) for (j = 0; j < 3; j++) p.push(-9.07 + j * 0.13, 47.0 + i * 0.13); g.dots(p, 0.02, { fill: '#c9ced6' }); }
    // seats: commander (far) + pilot (near) at y 47.0; MS2 (far) + MS1 (near) at 45.75
    seat(g, -9.05, 47.0, 1); seat(g, -9.05, 47.0, -1); seat(g, -9.05, 45.75, 1); seat(g, -9.05, 45.75, -1);
    // hand controller on a stalk, rudder pedals
    g.line(-9.45, 47.2, -9.45, 47.5, { stroke: '#3c4250', lw: 'obj' }); g.rrect(-9.5, 47.48, 0.1, 0.14, 0.03, { fill: '#23252b' }); g.rect(-8.86, 47.82, 0.12, 0.2, { fill: '#8d949b', stroke: INK, lw: 'hair' });
    // aft crew station on the bulkhead: RMS hand controllers, two CCTV monitors, switch panels
    g.rect(-10.75, 44.56, 1.5, 0.3, { fill: '#454b5a', stroke: INK, lw: 'fine' }); g.rect(-10.05, 44.62, 0.16, 0.18, { fill: '#2f5f4a' }); g.rect(-9.82, 44.62, 0.16, 0.18, { fill: '#2f5f4a' });
    g.line(-9.9, 44.86, -9.9, 45.0, { stroke: '#23252b', lw: 'obj' }); g.line(-9.55, 44.86, -9.55, 44.98, { stroke: '#23252b', lw: 'obj' });
    // inter-deck opening in the floor wall (dark reveal)
    g.rect(-8.74, 45.0, 0.12, 0.7, '#6b6f6a');
    if (g.px > 60) {   // cue cards, Velcro squares, the last streamer
      g.dots([-10.6, 46.3, -10.4, 47.9, -9.3, 45.2, -10.8, 45.3], 0.025, { fill: '#3f7fc4' }); g.dots([-10.55, 46.3, -10.35, 47.9, -9.25, 45.2], 0.025, { fill: '#e0c040' });
      g.rect(-10.7, 47.55, 0.04, 0.3, { fill: '#d8402f' }); g.text('REMOVE BEFORE FLIGHT', -10.68, 47.7, { size: 0.03, fill: '#fff', rot: PI / 2, align: 'center', baseline: 'middle' });
      g.rect(-9.75, 47.25, 0.14, 0.1, { fill: '#f4f1e8', stroke: INK, lw: 'hair' });
    }
    g.pop();
  });
  X.sback({ z: -19, name: 'middeck', bbox: [-8.8, 44.5, -5.9, 49.7] }, function (g) {
    var i, j, p, AL = X.AIRLOCK, H = X.HATCH;
    g.push(); g.clip(function (c) { X.trace(c, X.CM); });
    g.rect(MD.x0, 44.56, 2.03, 3.44, '#e2dfd2'); g.shade(MD.x0, 44.56, 0.25, 3.44, 0.1);
    // ---- far (port) wall, forward to aft: galley, side hatch, jettison handle, waste collection system ----
    g.rect(-8.5, 47.42, 0.95, 0.58, { fill: '#b9bec3', stroke: INK, lw: 'fine' }); g.rect(-8.42, 47.5, 0.4, 0.3, { fill: '#59606c', stroke: INK, lw: 'hair' });
    if (g.px > 40) { g.rect(-7.95, 47.5, 0.32, 0.12, { fill: '#e8e4d6', stroke: INK, lw: 'hair' }); g.rect(-7.95, 47.68, 0.32, 0.12, { fill: '#e8e4d6', stroke: INK, lw: 'hair' }); g.dots([-8.35, 47.88, -8.2, 47.88], 0.025, { fill: '#3f7fc4' }); g.dots([-8.1, 47.88], 0.025, { fill: C.red }); }
    // WCS compartment (behind the airlock): door, privacy curtain, commode with thigh bars
    g.rect(-8.6, 44.56, 0.95, 1.05, { fill: '#cfcbbd', stroke: INK, lw: 'fine' }); g.rect(-8.5, 44.6, 0.3, 0.95, { fill: '#9fb0c4', alpha: 0.8 });
    g.rrect(-8.12, 44.6, 0.4, 0.42, 0.08, { fill: '#e8e4d6', stroke: INK, lw: 'fine' }); g.ellipse(-7.92, 45.02, 0.15, 0.04, { fill: '#59606c' }); g.line(-8.1, 45.15, -7.75, 45.15, { stroke: '#8d949b', lw: 'obj' });
    // side hatch, OPEN: the White Room beyond, bright
    g.circle(H[0], H[1], 0.6, { fill: '#8d949b', stroke: INK, lw: 'obj' });
    g.circle(H[0], H[1], 0.51, { fill: S.state.hatch ? '#b9bec3' : '#fbfbf6', stroke: INK, lw: 'obj' });
    if (!S.state.hatch) { g.rect(H[0] - 0.36, H[1] - 0.36, 0.72, 0.1, { fill: '#e2dfd2' }); if (g.px > 30) { g.line(H[0] - 0.3, H[1] + 0.2, H[0] + 0.3, H[1] + 0.2, { stroke: '#cfd6da', lw: 'fine' }); g.rect(H[0] + 0.1, H[1] - 0.05, 0.12, 0.3, { fill: C.astro, stroke: INK, lw: 'hair' }); g.rect(H[0] + 0.24, H[1] - 0.05, 0.12, 0.3, { fill: C.astro, stroke: INK, lw: 'hair' }); } }
    else { g.circle(H[0], H[1] + 0.1, 0.125, { fill: '#a9d4ea', stroke: INK, lw: 'fine' }); g.line(H[0] - 0.3, H[1] - 0.2, H[0] + 0.3, H[1] - 0.2, { stroke: '#59606c', lw: 'obj' }); }
    g.rect(-8.47, 46.95, 0.24, 0.2, { fill: '#e0c040', stroke: INK, lw: 'fine' }); if (g.px > 30) { g.line(-8.47, 46.95, -8.23, 47.15, { stroke: '#23252b', lw: 'obj' }); g.line(-8.39, 46.95, -8.23, 47.08, { stroke: '#23252b', lw: 'obj' }); }
    // escape pole stowed along the ceiling (left wall); fire extinguisher; inter-deck ladder
    g.line(-8.58, 45.75, -8.58, 47.9, { stroke: '#c9ced6', lw: 2.2 }); g.line(-8.58, 45.75, -8.58, 47.9, { stroke: INK, lw: 'hair' });
    g.rrect(-8.56, 47.2, 0.1, 0.26, 0.04, { fill: '#d8402f', stroke: INK, lw: 'hair' });
    K.ladder(g, -8.52, 44.95, 45.75, { w: 0.24, color: '#c9ced6', rung: 0.2 });
    // ---- launch seats 5, 6, 7 above the airlock ----
    seat(g, -6.95, 46.33, 1); seat(g, -6.95, 46.33, 0); seat(g, -6.95, 46.33, -1);
    // ---- internal airlock: far half as rings and a tint, two EVA suits inside, work platform on top ----
    g.rrect(AL[0] + 0.04, AL[1], AL[2] - AL[0] - 0.04, AL[3] - AL[1], 0.2, { fill: '#d7dbe0', alpha: 0.28 });
    for (i = 1; i < 5; i++) g.line(AL[0] + i * 0.41, AL[1] + 0.05, AL[0] + i * 0.41, AL[3] - 0.05, { stroke: '#8d949b', lw: 'fine' });
    for (i = 0; i < 2; i++) { var sx = -8.0 + i * 0.7; g.rrect(sx - 0.2, 44.7, 0.4, 0.75, 0.12, { fill: '#f4f6f7', stroke: INK, lw: 'fine' }); g.circle(sx, 45.62, 0.17, { fill: '#f4f6f7', stroke: INK, lw: 'fine' }); g.rect(sx - 0.1, 45.55, 0.2, 0.12, { fill: '#c9a86a' }); g.rect(sx - 0.14, 44.95, 0.28, 0.2, { fill: '#d7dbe0', stroke: INK, lw: 'hair' }); }
    g.line(-8.6, 45.9, -6.8, 45.9, { stroke: '#e0c040', lw: 'obj' });
    g.rect(-8.3, 46.16, 1.5, 0.05, { fill: '#b08a5a', stroke: INK, lw: 'hair' });
    // ---- forward locker wall: 7 across, two latches each; behind it avionics bays 1 and 2 ----
    g.rect(-8.68, 48.5, 2.03, 1.09, '#59606c');
    for (i = 0; i < 6; i++) { g.rect(-8.6 + i * 0.33, 48.6 + (i % 2) * 0.42, 0.27, 0.36, { fill: '#23252b', stroke: INK, lw: 'hair' }); if (g.px > 40) g.dots([-8.55 + i * 0.33, 48.9 + (i % 2) * 0.42, -8.47 + i * 0.33, 48.9 + (i % 2) * 0.42], 0.015, { fill: i % 3 ? '#3fcf6a' : '#e0c040' }); }
    g.rect(-8.68, 48.0, 2.03, 0.5, { fill: C.nomex, stroke: INK, lw: 'fine' });
    for (i = 0; i < 7; i++) { g.rect(-8.66 + i * 0.287, 48.03, 0.27, 0.44, { fill: C.nomex, stroke: INK, lw: 'hair' }); if (g.px > 45) { g.dots([-8.6 + i * 0.287, 48.08, -8.46 + i * 0.287, 48.08], 0.018, { fill: '#8d949b' }); g.rect(-8.58 + i * 0.287, 48.3, 0.1, 0.05, { fill: '#3f7fc4' }); } }
    if (g.px > 85) { g.text('DAY 1 MENU', -7.95, 48.2, { size: 0.03, fill: INK, align: 'center' }); g.text('ASCENT POCKET', -7.36, 48.2, { size: 0.026, fill: INK, align: 'center' }); }
    // ---- lower equipment bay under the middeck floor: water tanks, fan, LiOH canisters, wet trash ----
    g.rect(-6.65, 44.56, 0.64, 5.03, '#7d8468');
    for (i = 0; i < 4; i++) { g.rrect(-6.56, 45.02 + i * 0.95, 0.39, 0.9, 0.16, { fill: i === 3 ? '#9a9f8e' : '#c9ced6', stroke: INK, lw: 'fine' }); g.light(-6.52, 45.2 + i * 0.95, 0.06, 0.55, 0.4); }
    g.rect(-6.58, 48.86, 0.5, 0.45, { fill: '#8d949b', stroke: INK, lw: 'fine' }); g.circle(-6.33, 49.08, 0.15, { fill: '#59606c', stroke: INK, lw: 'hair' });
    g.rect(-6.6, 44.66, 0.5, 0.32, { fill: '#6b5d4a', stroke: INK, lw: 'hair' });
    if (g.px > 30) { g.circle(-6.2, 47.55, 0.11, { fill: '#e8e4d6', stroke: INK, lw: 'hair' }); g.circle(-6.2, 47.8, 0.11, { fill: '#e8e4d6', stroke: INK, lw: 'hair' }); g.line(-6.1, 45.0, -6.1, 48.8, { stroke: '#2aa39a', lw: 'fine' }); }
    g.pop();
  });
  /* crew-module walls and decks that the plane cuts (thin: people show between them) */
  X.sfront({ z: 9, name: 'cut:crew module', bbox: [-11.2, 44.3, -5.9, 49.7] }, function (g) {
    var cm = X.CM.concat([X.CM[0]]);
    g.polyline(cm, { stroke: '#2c3340', lwWorld: 0.07, minLw: 1.4, join: 'round' });
    g.rect(-8.71, 44.56, 0.06, 0.44, { fill: '#2c3340' }); g.rect(-8.71, 45.7, 0.06, 3.2, { fill: '#2c3340' });                   // flight-deck floor with the inter-deck opening
    g.rect(-6.68, 44.56, 0.06, 5.03, { fill: '#2c3340' });                                                                          // middeck floor
    g.rect(-11.1, 44.41, 5.1, 0.15, { cut: 'aluminium', lw: 'obj' });                                                               // Xo 582 bulkhead
    g.rect(-10.6, 44.4, 0.5, 0.17, { fill: '#a9d4ea', stroke: INK, lw: 'fine' });                                                   // aft windows looking down the bay
    // airlock shell in section, hatch rings
    var AL = X.AIRLOCK; g.rrect(AL[0] + 0.04, AL[1], AL[2] - AL[0] - 0.04, AL[3] - AL[1], 0.2, { stroke: '#2c3340', lwWorld: 0.05, minLw: 1.1 });
    g.rect(-8.16, 46.12, 1.0, 0.08, { fill: '#59606c' }); g.rect(-8.16, 44.5, 1.0, 0.1, { fill: '#59606c' });
    // sleep station on the starboard wall, in FRONT of the cut: phantom outline, four bunks
    var ph = { stroke: INK, lw: 'fine', dash: [9, 3, 2, 3, 2, 3], alpha: 0.75 };
    g.rect(-8.6, 46.2, 1.9, 1.8, ph); for (var i = 1; i < 4; i++) g.line(-8.6 + i * 0.475, 46.2, -8.6 + i * 0.475, 48.0, ph);
    if (g.px > 40) for (i = 0; i < 4; i++) { g.rrect(-8.52 + i * 0.475, 46.4, 0.3, 1.3, 0.12, { stroke: INK, lw: 'hair', dash: [3, 3], alpha: 0.6 }); g.circle(-8.37 + i * 0.475, 47.85, 0.05, { stroke: INK, lw: 'hair', alpha: 0.6 }); }
  });

  /* =========================== PAYLOAD BAY (Z06), TUNNEL (Z04), SPACELAB (Z07), FUEL CELLS (Z08) =========================== */
  X.sback({ z: -20, name: 'payload bay', bbox: [-11.2, 26, -5.4, 44.5] }, function (g) {
    var y, i;
    // ring frames every 1.4 m where the liner is cut, sill longeron, radiators on the door inner faces
    for (y = 27.0; y < 44.3; y += 1.4) { g.rect(BAY.x0, y - 0.06, 4.58, 0.12, { fill: C.primer }); g.rect(-6.26, y - 0.09, 0.78, 0.18, { fill: C.primer, stroke: INK, lw: 'hair' }); }
    g.rect(BAY.x1 - 0.06, 26.12, 0.06, 18.29, { fill: '#e8e6dd', stroke: INK, lw: 'hair' });                                         // beta-cloth liner on the floor side
    for (i = 0; i < 4; i++) { g.rect(-11.02, 26.6 + i * 4.38, 0.12, 4.2, { fill: '#d7e0e6', stroke: INK, lw: 'fine' }); if (g.px > 40) for (y = 26.7 + i * 4.38; y < 30.7 + i * 4.38; y += 0.25) g.line(-11.02, y, -10.9, y, { stroke: '#2aa39a', lw: 'hair' }); }
    // RMS stowed on the port sill (beyond): shoulder, elbow with camera, wrist, end effector, three pedestals
    K.bar(g, [[-9.7, 41.9], [-9.7, 35.5]], 0.33, '#f1efe8'); K.bar(g, [[-9.7, 35.5], [-9.7, 28.4]], 0.33, '#f1efe8'); K.bar(g, [[-9.7, 28.4], [-9.7, 26.9]], 0.3, '#e2dfd2');
    [41.9, 35.6, 28.6].forEach(function (y) { g.rect(-10.4, y - 0.15, 0.6, 0.3, { fill: '#8d949b', stroke: INK, lw: 'fine' }); });
    g.rect(-9.92, 41.7, 0.44, 0.5, { fill: '#c9a86a', stroke: INK, lw: 'fine' }); g.circle(-9.7, 35.5, 0.24, { fill: '#c9a86a', stroke: INK, lw: 'fine' }); g.rect(-9.5, 35.6, 0.25, 0.18, { fill: '#3c4250', stroke: INK, lw: 'hair' }); g.circle(-9.7, 28.4, 0.2, { fill: '#c9a86a', stroke: INK, lw: 'fine' });
    g.rect(-9.86, 26.6, 0.32, 0.36, { fill: '#d7dbe0', stroke: INK, lw: 'fine' });
    // floodlights and TV cameras; trunnion latches on the sill
    [43.9, 37.5, 28.0].forEach(function (y) { g.rect(-10.82, y, 0.22, 0.14, { fill: '#e8e4d6', stroke: INK, lw: 'hair' }); });
    g.rect(-10.7, 43.6, 0.25, 0.2, { fill: '#3c4250', stroke: INK, lw: 'hair' }); g.rect(-10.7, 26.5, 0.25, 0.2, { fill: '#3c4250', stroke: INK, lw: 'hair' });
    // lower fuselage under the liner: truss frames, the ghost of the port main wheel
    for (y = 26.6; y < 36.2; y += 1.4) { g.line(-6.2, y, -5.55, y + 0.7, { stroke: C.primer, lw: 'obj' }); g.line(-6.2, y + 1.4, -5.55, y + 0.7, { stroke: C.primer, lw: 'obj' }); }
    g.circle(-6.0, 31.5, 0.5, { fill: '#2b2d33', stroke: INK, lw: 'fine', alpha: 0.55 }); g.circle(-6.0, 31.5, 0.2, { fill: '#8d949b', alpha: 0.6 });
    // fuel cells (three, staggered) and the cryogenic reactant spheres under the bay floor
    g.rect(-6.16, 41.2, 0.4, 1.14, { fill: '#8f8a6a', stroke: INK, lw: 'hair' }); g.rect(-6.1, 40.0, 0.4, 1.14, { fill: '#8f8a6a', stroke: INK, lw: 'hair' });
    g.rect(-6.2, 42.0, 0.42, 1.15, { fill: '#c9b05a', stroke: INK, lw: 'fine' }); if (g.px > 30) { g.line(-6.2, 42.4, -5.78, 42.4, g.ink('hair')); g.line(-6.2, 42.8, -5.78, 42.8, g.ink('hair')); g.dots([-6.1, 43.05, -5.95, 43.05], 0.03, { fill: '#3fcf6a' }); }
    g.circle(-6.9, 40.4, 0.58, { fill: '#e7e2d6', stroke: INK, lw: 'obj' }); g.circle(-6.9, 38.0, 0.58, { fill: '#e7e2d6', stroke: INK, lw: 'obj' });
    g.circle(-6.8, 39.2, 0.465, { fill: '#cfe0ea', stroke: INK, lw: 'obj' }); g.circle(-6.8, 36.9, 0.465, { fill: '#cfe0ea', stroke: INK, lw: 'obj' });
    g.light(-7.25, 40.55, 0.2, 0.3, 0.4); g.light(-7.25, 38.15, 0.2, 0.3, 0.4);
    if (g.px > 16) { K.pipe(g, [[-6.9, 40.98], [-6.9, 41.6], [-6.2, 42.2]], 0.05, { color: C.pLh2b }); K.pipe(g, [[-6.5, 39.5], [-6.3, 41.0], [-6.05, 42.0]], 0.05, { color: C.pLox }); K.pipe(g, [[-5.95, 43.15], [-5.95, 44.3]], 0.04, { color: '#2aa39a' }); }
    if (g.px > 60) { g.text('H₂', -6.9, 40.4, { size: 0.2, fill: INK, align: 'center', baseline: 'middle' }); g.text('O₂', -6.8, 39.2, { size: 0.18, fill: INK, align: 'center', baseline: 'middle' }); }
    g.shade(-11.2, 26, 5.8, 18.5, 0.1);                                                                                                  // unlit: doors closed since L-2 days
  });
  function tunnelPath(c, r) { c.moveTo(-7.66 - r, 43.2); c.lineTo(-7.66 - r, 42.0); c.lineTo(-8.55 - r, 40.6); c.lineTo(-8.55 - r, 36.4); c.lineTo(-8.55 + r, 36.4); c.lineTo(-8.55 + r, 40.6); c.lineTo(-7.66 + r, 42.0); c.lineTo(-7.66 + r, 43.2); c.closePath(); }
  function labPath(c, d) { var a = SL.x0 + d, b = SL.x1 - d; c.moveTo(-8.55 - 0.65 + d, 36.4 - d); c.lineTo(a, SL.cy1); c.lineTo(a, SL.cy0); c.lineTo(-8.55 - 0.9, 29.4 + d); c.lineTo(-8.55 + 0.9, 29.4 + d); c.lineTo(b, SL.cy0); c.lineTo(b, SL.cy1); c.lineTo(-8.55 + 0.65 - d, 36.4 - d); c.closePath(); }
  X.sback({ z: -18, name: 'tunnel + Spacelab interior', bbox: [-10.7, 29.3, -6.4, 44.5] }, function (g) {
    var i, y, c = g.ctx;
    // tunnel adapter and tunnel: white quilted insulation outside, pale interior, handrail and lights
    g.rect(-8.46, 43.2, 1.6, 1.21, { fill: '#f4f1e8', stroke: INK, lw: 'fine' }); g.rect(-8.36, 43.25, 1.4, 1.16, { fill: '#e9e3cf' }); g.rect(-8.62, 43.5, 0.16, 0.6, { fill: '#8d949b', stroke: INK, lw: 'hair' });
    g.path(function (c) { tunnelPath(c, 0.65); }, { fill: '#f4f1e8', stroke: INK, lw: 'fine' }); g.path(function (c) { tunnelPath(c, 0.51); }, { fill: '#e9e3cf' });
    g.polyline([[-7.3, 43.2], [-7.3, 42.0], [-8.19, 40.6], [-8.19, 36.6]], { stroke: '#e0c040', lw: 'fine' });
    for (y = 37.2; y < 43; y += 1.5) g.rect(y > 41.3 ? -8.1 : -9.0, y, 0.12, 0.2, { fill: '#fffbe0', stroke: INK, lw: 'hair' });
    // Spacelab: orange-gold primer shell inside, sub-floor machinery, six rack fronts on the far wall, overhead stowage
    g.path(function (c) { labPath(c, 0); }, { fill: '#f4f1e8', stroke: INK, lw: 'obj' });
    g.path(function (c) { labPath(c, 0.1); }, { fill: '#8a7f62' });
    g.push(); g.clip(function (c) { labPath(c, 0.1); });
    g.rect(SL.floor, 29.4, 0.9, 7, '#5d5f58');                                                                                          // sub-floor
    g.rect(-7.2, 34.2, 0.5, 0.9, { fill: '#8d949b', stroke: INK, lw: 'hair' }); g.circle(-6.95, 32.9, 0.22, { fill: '#59606c', stroke: INK, lw: 'hair' }); g.rrect(-7.22, 30.9, 0.45, 1.1, 0.15, { fill: '#c9ced6', stroke: INK, lw: 'hair' }); g.line(-7.0, 30.3, -7.0, 35.5, { stroke: '#2aa39a', lw: 'fine' });
    g.rect(-10.5, 30.2, 0.6, 5.4, '#b5b0a0');                                                                                            // overhead stowage containers
    for (y = 30.4; y < 35.4; y += 0.62) g.rect(-10.44, y, 0.5, 0.52, { fill: '#e8e4d6', stroke: INK, lw: 'hair' });
    g.rrect(-10.52, 31.1, 0.62, 1.0, 0.1, { fill: '#9aa3ad', stroke: INK, lw: 'fine' }); g.circle(-10.3, 33.6, 0.15, { fill: '#2b3a55', stroke: INK, lw: 'fine' });            // scientific airlock, viewport
    // racks, top (forward) to bottom: workbench, fluid physics, furnace | life science, glovebox, stowage
    var RH = [0.56, 1.05, 1.05, 1.05, 1.05, 0.56], ry = 35.56;
    for (i = 0; i < 6; i++) { ry -= RH[i]; var h = RH[i], x0 = -9.88, w = 2.56;
      g.rect(x0, ry + 0.02, w, h - 0.04, { fill: ['#b9bec3', '#aab4c0', '#c2b9a6', '#b4c0b6', '#c5c7bf', '#d2cdbb'][i], stroke: INK, lw: 'fine' });
      if (i === 0) { g.rect(x0 + 0.2, ry + 0.12, 0.6, 0.32, { fill: '#2f5f4a', stroke: INK, lw: 'hair' }); g.rect(x0 + 1.0, ry + 0.1, 0.9, 0.12, { fill: '#59606c', stroke: INK, lw: 'hair' }); }
      if (i === 1) { g.circle(x0 + 0.8, ry + 0.52, 0.3, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.circle(x0 + 0.8, ry + 0.52, 0.2, { fill: '#7fb8d8', stroke: INK, lw: 'hair' }); g.rect(x0 + 1.5, ry + 0.2, 0.8, 0.6, { fill: '#8d949b', stroke: INK, lw: 'hair' }); }
      if (i === 2) { g.rect(x0 + 0.3, ry + 0.2, 1.2, 0.5, { fill: '#59606c', stroke: INK, lw: 'fine' }); g.rect(x0 + 0.3, ry + 0.75, 1.2, 0.08, { fill: '#e0c040' }); if (g.px > 30) for (var k = 0; k < 6; k++) g.line(x0 + 0.35 + k * 0.2, ry + 0.75, x0 + 0.45 + k * 0.2, ry + 0.83, { stroke: '#23252b', lw: 'fine' }); g.circle(x0 + 2.0, ry + 0.5, 0.12, { fill: C.red, stroke: INK, lw: 'hair' }); }
      if (i === 3) { g.rect(x0 + 0.15, ry + 0.1, 0.7, 0.85, { fill: '#e8eef2', stroke: INK, lw: 'fine' }); g.rect(x0 + 0.95, ry + 0.1, 0.7, 0.85, { fill: '#e8eef2', stroke: INK, lw: 'fine' }); g.rect(x0 + 0.75, ry + 0.4, 0.05, 0.25, '#59606c'); g.rect(x0 + 1.55, ry + 0.4, 0.05, 0.25, '#59606c'); g.rect(x0 + 1.8, ry + 0.15, 0.6, 0.7, { fill: '#8d949b', stroke: INK, lw: 'hair' }); if (g.px > 25) { for (k = 0; k < 4; k++) g.line(x0 + 1.85, ry + 0.25 + k * 0.15, x0 + 2.35, ry + 0.25 + k * 0.15, g.ink('hair')); } }
      if (i === 4) { g.rrect(x0 + 0.4, ry + 0.15, 1.7, 0.75, 0.1, { fill: '#a9c4d4', stroke: INK, lw: 'fine' }); g.circle(x0 + 0.9, ry + 0.45, 0.16, { fill: '#23252b', stroke: INK, lw: 'hair' }); g.circle(x0 + 1.6, ry + 0.45, 0.16, { fill: '#23252b', stroke: INK, lw: 'hair' }); }
      if (i === 5) { for (k = 0; k < 4; k++) { g.rect(x0 + 0.1 + k * 0.62, ry + 0.08, 0.56, 0.4, { fill: '#e8e4d6', stroke: INK, lw: 'hair' }); g.rect(x0 + 0.33 + k * 0.62, ry + 0.24, 0.1, 0.06, { fill: '#3f7fc4' }); } }
    }
    // centre aisle furniture: handrail, foot loops, ergometer stowed flat, folded chair
    g.line(-7.4, 30.4, -7.4, 35.4, { stroke: '#e0c040', lw: 'fine' }); if (g.px > 25) { g.rect(-7.6, 30.25, 0.25, 0.5, { fill: '#59606c', stroke: INK, lw: 'hair' }); g.circle(-7.5, 30.9, 0.16, { stroke: '#3c4250', lw: 'obj' }); }
    g.rect(SL.x0, 29.4, 4.1, 7, { fill: '#10182c', alpha: 0.42 });                                                                     // sealed and dark on the pad
    g.pop();
    g.rect(-8.8, 29.45, 0.5, 0.12, { fill: '#7fb8d8', stroke: INK, lw: 'hair' });                                                       // end-cone viewport
    g.rect(-6.5, 32.75, 0.24, 0.3, { fill: '#8d949b', stroke: INK, lw: 'fine' });                                                       // keel fitting
  });
  // status LEDs and the cold glow of the running freezer (the only light in the lab)
  S.mid({ z: 3, name: 'Spacelab LEDs', bbox: [-10, 30, -7.3, 35.6], minPx: 9 }, function (g, t) {
    if (S.state.veh) return; var i; g.rect(-9.73, 32.0, 1.5, 0.85, { fill: '#bfe6ff', alpha: 0.18 + 0.05 * sin(t * 2) });
    for (i = 0; i < 9; i++) if (sin(t * (1 + i * 0.37) + i) > -0.3) g.circle(-9.7 + (i * 0.83) % 2.3, 30.5 + (i * 1.31) % 4.9, 0.03, { fill: i % 4 ? '#3fcf6a' : '#e0c040' });
  });
  X.sfront({ z: 9, name: 'cut:tunnel + Spacelab shells', bbox: [-10.7, 29.3, -6.4, 44.5] }, function (g) {
    var st = { stroke: '#2c3340', lwWorld: 0.05, minLw: 1.1 };
    g.line(-8.46, 43.2, -8.46, 44.41, st); g.line(-6.86, 43.2, -6.86, 44.41, st); g.line(-8.46, 43.2, -8.31, 43.2, st); g.line(-7.01, 43.2, -6.86, 43.2, st);
    g.polyline([[-8.31, 43.2], [-8.31, 42.0], [-9.2, 40.6], [-9.2, 36.4]], st); g.polyline([[-7.01, 43.2], [-7.01, 42.0], [-7.9, 40.6], [-7.9, 36.4]], st);
    if (g.px > 14) { g.rect(-8.36, 42.9, 0.1, 0.2, '#8d949b'); g.rect(-7.06, 42.9, 0.1, 0.2, '#8d949b'); g.rect(-9.25, 36.6, 0.1, 0.2, '#8d949b'); g.rect(-7.95, 36.6, 0.1, 0.2, '#8d949b'); }     // bellows
    g.path(function (c) { labPath(c, 0.03); }, { stroke: '#2c3340', lwWorld: 0.07, minLw: 1.4 });
    g.rect(SL.floor - 0.03, 30.2, 0.06, 5.4, { fill: '#2c3340' });                                                                        // module floor
    g.rect(-11.1, 26.0, 5.6, 0.12, { cut: 'aluminium', lw: 'obj' });                                                                     // Xo 1307 bulkhead
    [34.9, 30.9].forEach(function (y) { g.rect(-10.86, y, 0.3, 0.26, { fill: '#59606c', stroke: INK, lw: 'fine' }); });                  // trunnion latches
  });

  /* =========================== AFT COMPARTMENT (Z09), ENGINES (Z10, M3) =========================== */
  X.sback({ z: -20, name: 'aft compartment', bbox: [-11.2, 20.4, -5.4, 26.1] }, function (g) {
    var E = X.ENG, i;
    g.push(); g.clip(function (c) { X.trace(c, X.ORBIN); });
    // thrust structure: titanium truss from each gimbal up to the bulkhead
    K.bar(g, [E[0].o, [-10.8, 25.9]], 0.12, '#a89f80'); K.bar(g, [E[0].o, [-6.4, 25.9]], 0.12, '#a89f80'); K.bar(g, [E[1].o, [-5.9, 25.9]], 0.12, '#a89f80'); K.bar(g, [E[1].o, [-9.0, 25.9]], 0.1, '#a89f80'); K.bar(g, [E[0].o, E[1].o], 0.1, '#a89f80');
    // helium spheres: three large and several small tucked between
    [[-10.3, 25.3, 0.5], [-6.3, 24.3, 0.5], [-8.2, 25.45, 0.5], [-9.25, 25.55, 0.33], [-7.3, 25.5, 0.33], [-10.55, 22.2, 0.33], [-6.1, 23.3, 0.3], [-9.3, 24.1, 0.33]].forEach(function (s) { g.circle(s[0], s[1], s[2], { fill: C.pHe, stroke: INK, lw: 'fine' }); g.light(s[0] - s[2] * 0.6, s[1] + s[2] * 0.1, s[2] * 0.4, s[2] * 0.5, 0.35); });
    // main propulsion manifolds: LH2 at y 25.3 with three drops, LOX at 24.8; fill-and-drain to the T-0 plate
    K.pipe(g, [[-5.6, 25.4], [-9.5, 25.3]], 0.43, { color: C.pLh2, flanges: true, every: 1.3 }); K.pipe(g, [[-5.9, 24.8], [-9.9, 24.8]], 0.43, { color: '#9fb8d6', flanges: true, every: 1.3 });
    K.pipe(g, [[-9.3, 25.1], [-9.15, 23.0]], 0.3, { color: C.pLh2 }); K.pipe(g, [[-6.9, 25.1], [-6.6, 22.6]], 0.3, { color: C.pLh2 });
    K.pipe(g, [[-9.9, 24.6], [-10.6, 23.2]], 0.3, { color: '#9fb8d6' }); K.pipe(g, [[-7.6, 24.6], [-7.9, 22.4]], 0.3, { color: '#9fb8d6' });
    K.pipe(g, [[-8.6, 25.2], [-8.6, 23.8]], 0.2, { color: C.pLh2 });
    g.circle(-8.6, 23.4, 0.45, { fill: '#d7dbe0', stroke: INK, lw: 'obj' }); g.circle(-8.6, 23.4, 0.14, { fill: '#59606c', stroke: INK, lw: 'hair' }); if (g.px > 30) g.dots([-8.85, 23.6, -8.35, 23.6, -8.85, 23.2, -8.35, 23.2], 0.05, { fill: '#8d949b', stroke: INK, lw: 'hair' });   // T-0 umbilical plate (LH2)
    if (g.px > 20) { g.line(-9.0, 25.52, -9.0, 25.08, { stroke: C.pLh2b, lw: 2 }); g.line(-7.2, 25.52, -7.2, 25.08, { stroke: C.pLh2b, lw: 2 }); g.rect(-6.1, 24.56, 0.25, 0.5, { fill: '#f4f6f7', alpha: 0.85 }); }   // red bands; frost on the bare LOX flange
    // APUs with hydrazine spheres, exhaust ducts to the dorsal slots; water-spray boilers
    [[-10.5, 24.5], [-10.5, 23.75], [-10.05, 23.0]].forEach(function (a, i) { g.rect(a[0] - 0.25, a[1] - 0.22, 0.5, 0.45, { fill: '#b08a3a', stroke: INK, lw: 'fine' }); g.circle(a[0] + 0.5, a[1], 0.2, { fill: '#e0a030', stroke: INK, lw: 'hair' }); if (g.px > 22) K.pipe(g, [[a[0] - 0.25, a[1]], [-10.95, a[1] + 0.1], [-10.95, 24.9]], 0.07, { color: '#6b5d4a' }); });
    g.rrect(-10.95, 25.25, 0.3, 0.6, 0.12, { fill: '#9aa3ad', stroke: INK, lw: 'hair' });
    // avionics bays 4-6
    for (i = 0; i < 3; i++) g.rect(-6.18, 22.4 + i * 0.55, 0.4, 0.48, { fill: '#8d949b', stroke: INK, lw: 'fine' });
    if (g.px > 70) { g.rect(-9.9, 25.75, 0.1, 0.07, { fill: '#3fcf6a' }); g.text('INSP', -9.85, 25.785, { size: 0.03, fill: '#10301c', align: 'center', baseline: 'middle' }); }
    g.pop();
  });
  /* one main engine in its own frame: x = lateral r (toward the belly), y = -s (down the axis). sect = cut open. */
  X.drawEngine = function (g, e, sect, gim, pw, t) {
    var N = X.NOZ, i, c = g.ctx, col = sect ? '#c9ced6' : '#b9bec3';
    g.push().translate(e.o[0], e.o[1]).rotate(Math.atan2(e.p[1], e.p[0]) + (gim || 0));
    // low-pressure pumps and their ducts
    g.rrect(1.15 - 0.23, 0.0, 0.46, 0.61, 0.1, { fill: '#aab4c0', stroke: INK, lw: 'fine' }); g.rrect(-1.15 - 0.23, 0.05, 0.46, 0.46, 0.1, { fill: '#9fb8d6', stroke: INK, lw: 'fine' });
    K.pipe(g, [[1.15, 0.0], [1.1, -0.25], [0.75, -0.3]], 0.16, { color: C.pLh2 }); K.pipe(g, [[-1.15, 0.05], [-1.1, -0.3], [-0.75, -0.4]], 0.16, { color: '#9fb8d6' });
    // gimbal actuators up to the thrust structure
    K.bar(g, [[0.9, -0.6], [1.5, 0.9]], 0.08, C.pHyd); K.bar(g, [[-0.9, -0.6], [-1.5, 0.9]], 0.08, C.pHyd);
    // nozzle
    var L = [], R = []; for (i = 0; i < N.length; i++) { L.push([-N[i][1], -N[i][0]]); R.push([N[i][1], -N[i][0]]); }
    var wob = pw > 0.55 && pw < 0.8 ? 0.04 * sin(t * 50) : 0;
    g.path(function (c) { c.moveTo(L[0][0], L[0][1]); for (i = 1; i < 7; i++) c.lineTo(L[i][0] - (i === 6 ? wob : 0), L[i][1]); for (i = 6; i >= 0; i--) c.lineTo(R[i][0] + (i === 6 ? wob : 0), R[i][1]); c.closePath(); }, { fill: sect ? (pw > 0.05 ? XS.col.mix('#2f3644', '#5b4652', Math.min(1, pw)) : '#2f3644') : '#9a8f78', stroke: INK, lw: sect ? 'cut' : 'obj' });
    if (!sect) { g.shadePoly([0.3, -1.4, 1.15, -4.27, 0.45, -4.27, 0.1, -1.4], 0.18);
      for (i = 1; i < 9; i++) { var s = 1.5 + i * 0.3, r = X.interp(N, s); g.line(-r, -s, r, -s, { stroke: '#6f6654', lw: 'fine' }); }                 // hat-band stiffeners
      if (g.px > 28) { c.beginPath(); for (i = -9; i <= 9; i++) { c.moveTo(i * 0.03, -1.4); c.lineTo(i * 0.125, -4.27); } g.paint({ stroke: '#7d7460', lw: 'hair' }); } }
    else { if (pw > 0.05) { var gl = Math.min(1, pw * 1.4); g.polyline(L.map(function (p) { return [p[0] + 0.07, p[1]]; }), { stroke: '#ff9a4a', lwWorld: 0.1, minLw: 1.5, alpha: gl }); g.polyline(R.map(function (p) { return [p[0] - 0.07, p[1]]; }), { stroke: '#ff9a4a', lwWorld: 0.1, minLw: 1.5, alpha: gl });
        g.polyline(L.map(function (p) { return [p[0] + 0.15, p[1]]; }), { stroke: '#ffd27a', lwWorld: 0.05, minLw: 1, alpha: gl * 0.8 }); g.polyline(R.map(function (p) { return [p[0] - 0.15, p[1]]; }), { stroke: '#ffd27a', lwWorld: 0.05, minLw: 1, alpha: gl * 0.8 }); }   // hot inner wall, the bell stays opaque (r4)
      g.polyline(L, { stroke: '#d98a4a', lw: 'fine' }); g.polyline(R, { stroke: '#d98a4a', lw: 'fine' }); if (g.px > 40) { g.polyline(L.map(function (p) { return [p[0] + 0.04, p[1]]; }), { stroke: '#8d949b', lw: 'hair' }); g.polyline(R.map(function (p) { return [p[0] - 0.04, p[1]]; }), { stroke: '#8d949b', lw: 'hair' }); } }
    g.rect(-1.19, -4.3, 2.38, 0.07, { fill: '#8d949b', stroke: INK, lw: 'hair' }); g.rect(-0.36, -1.45, 0.72, 0.09, { fill: '#8d949b', stroke: INK, lw: 'hair' });       // coolant manifolds
    // main combustion chamber and powerhead
    g.poly([-0.33, -0.75, 0.33, -0.75, 0.22, -1.1, 0.29, -1.35, -0.29, -1.35, -0.22, -1.1], { fill: sect ? '#b87a4a' : '#c9a23a', stroke: INK, lw: 'obj' });
    if (sect) g.poly([-0.22, -0.78, 0.22, -0.78, 0.13, -1.17, 0.2, -1.35, -0.2, -1.35, -0.13, -1.17], { fill: pw > 0.05 ? '#ffffff' : '#2f3644' });
    g.rrect(-0.55, -0.75, 1.1, 0.5, 0.14, { fill: sect ? '#9aa3ad' : '#c9a23a', stroke: INK, lw: 'obj' });
    if (sect && g.px > 30) { c.beginPath(); for (i = -8; i <= 8; i++) { c.moveTo(i * 0.025, -0.75); c.lineTo(i * 0.025, -0.45); } g.paint({ stroke: '#59606c', lw: 'hair' }); }   // injector posts
    g.rect(-0.12, -0.25, 0.24, 0.25, { fill: '#8d949b', stroke: INK, lw: 'fine' }); g.circle(0, 0, 0.15, { fill: '#d7dbe0', stroke: INK, lw: 'obj' });                          // gimbal bearing
    // high-pressure turbopumps with their preburners
    g.rrect(0.47, -1.32, 0.56, 1.12, 0.1, { fill: sect ? '#d7dbe0' : '#c9a23a', stroke: INK, lw: 'obj' }); g.rrect(0.615, -0.2, 0.27, 0.35, 0.08, { fill: '#b87a4a', stroke: INK, lw: 'fine' });
    g.rrect(-1.055, -1.2, 0.61, 0.9, 0.1, { fill: sect ? '#c7d6e6' : '#c9a23a', stroke: INK, lw: 'obj' }); g.rrect(-0.845, -0.3, 0.19, 0.35, 0.06, { fill: '#b87a4a', stroke: INK, lw: 'fine' });
    if (sect && g.px > 18) {   // rotors: shaft, three fuel impellers / double-entry LOX impeller, turbine discs; blade strobe when running
      var sp = pw > 0 ? t * 19 : 0;
      g.line(0.75, -1.25, 0.75, -0.25, { stroke: '#59606c', lw: 'obj' }); for (i = 0; i < 3; i++) g.poly([0.55, -1.2 + i * 0.25, 0.95, -1.2 + i * 0.25, 0.82, -1.05 + i * 0.25, 0.68, -1.05 + i * 0.25], { fill: '#8d949b', stroke: INK, lw: 'hair' });
      g.rect(0.56, -0.48, 0.38, 0.07, { fill: '#b87a4a', stroke: INK, lw: 'hair' }); g.rect(0.56, -0.36, 0.38, 0.07, { fill: '#b87a4a', stroke: INK, lw: 'hair' });
      g.line(-0.75, -1.15, -0.75, -0.35, { stroke: '#59606c', lw: 'obj' }); g.poly([-0.98, -0.85, -0.52, -0.85, -0.66, -0.7, -0.52, -0.55, -0.98, -0.55, -0.84, -0.7], { fill: '#8d949b', stroke: INK, lw: 'hair' }); g.rect(-0.9, -1.12, 0.3, 0.1, { fill: '#8d949b', stroke: INK, lw: 'hair' });
      g.rect(-0.94, -0.48, 0.38, 0.06, { fill: '#b87a4a', stroke: INK, lw: 'hair' });
      if (pw > 0 && g.px > 60) for (i = 0; i < 3; i++) { var bx = 0.2 * sin(sp + i * 2.1); g.line(0.75 + bx, -1.2 + i * 0.25, 0.75 + bx, -1.07 + i * 0.25, { stroke: '#fff', lw: 'fine' }); g.line(-0.75 + bx, -0.84, -0.75 + bx, -0.56, { stroke: '#fff', lw: 'fine' }); }
    }
    // valves, pogo suppressor, engine controller, hot-gas ducts
    g.circle(-0.4, -0.1, 0.15, { fill: '#9fb8d6', stroke: INK, lw: 'fine' }); g.circle(0.38, -0.95, 0.1, { fill: '#59606c', stroke: INK, lw: 'hair' }); g.circle(-0.4, -1.0, 0.1, { fill: '#59606c', stroke: INK, lw: 'hair' });
    g.rect(-1.5, -1.25, 0.37, 0.6, { fill: '#8d949b', stroke: INK, lw: 'fine' }); if (g.px > 50) g.dots([-1.4, -0.75, -1.3, -0.75], 0.02, { fill: pw > 0 ? '#3fcf6a' : '#e0c040' });
    if (!sect && g.px > 24) { K.pipe(g, [[0.3, -0.3], [0.9, -1.5], [0.5, -1.45]], 0.05, { color: '#d7dbe0' }); K.pipe(g, [[-0.2, -0.2], [-0.9, -1.4], [-0.4, -1.5]], 0.05, { color: '#d7dbe0' }); K.pipe(g, [[0.1, -0.8], [1.2, -0.9], [1.2, -0.2]], 0.04, { color: '#d7dbe0' }); }
    g.pop();
  };
  X.sback({ z: -16, name: 'engines', bbox: [-12.4, 17.3, -5.4, 23.5] }, function (g) {
    var E = X.ENG;
    // base heat shield (beyond): black tiles with white pleated dome seals round each engine
    g.poly([-5.9, 20.6, -11.1, 21.6, -11.1, 21.0, -5.9, 20.0], { fill: C.tile, stroke: INK, lw: 'fine' });
    X.drawEngine(g, E[1], false, 0, 0, 0);
    g.ellipse(-7.25, 20.95, 0.75, 0.22, { fill: '#f4f1e8', stroke: INK, lw: 'fine' }, -0.19);
    X.drawEngine(g, E[0], true, 0, 0, 0);
    g.ellipse(-9.95, 21.45, 0.75, 0.22, { fill: '#f4f1e8', stroke: INK, lw: 'fine' }, -0.19);
  });
  /* body flap and base heat shield in section, fin, structure ring: the main orbiter poche */
  X.sfront({ z: 7, name: 'cut:orbiter shell', bbox: [-11.5, 18, -5.3, 53.4] }, function (g) {
    var i, y, c = g.ctx;
    X.ring(g, X.ORB, X.ORBIN, { fill: STRUCT });
    // thermal protection: black tiles on the belly, white blankets on top, grey carbon-carbon nose cap
    g.polyline(X.BELLY.map(function (p) { return [p[0] - 0.045, p[1]]; }), { stroke: C.tile, lwWorld: 0.11, minLw: 1.8, join: 'round' });
    g.polyline(X.DORSAL.slice(0, 9).map(function (p) { return [p[0] + 0.03, p[1]]; }), { stroke: C.orbW, lwWorld: 0.07, minLw: 1.2, join: 'round' });
    g.polyline([[-7.6, 52.74], [-6.98, 53.16], [-6.42, 52.56]], { stroke: C.rcc, lwWorld: 0.1, minLw: 1.8, join: 'round' });
    g.polyline([[-5.9, 20.64], [-11.1, 21.64]], { stroke: C.tile, lwWorld: 0.1, minLw: 1.5 });
    g.polyline(X.ORB.concat([X.ORB[0]]), { stroke: INK, lw: 'obj', join: 'round' });
    // windows: forward panes along the sloping roof, overhead window; black tiles round the frames
    g.polyline([[-10.95, 47.42], [-10.28, 48.27], [-9.42, 49.08]], { stroke: C.tile, lwWorld: 0.22, minLw: 2 }); g.polyline([[-10.88, 47.5], [-10.3, 48.25], [-9.5, 49.0]], { stroke: '#a9d4ea', lwWorld: 0.13, minLw: 1.4 });
    if (g.px > 22) for (i = 1; i < 3; i++) { var u = i / 3; g.line(lerp(-10.98, -9.4, u), lerp(47.3, 49.2, u) - 0.1, lerp(-10.8, -9.3, u), lerp(47.5, 49.25, u) - 0.25, { stroke: C.tile, lw: 'obj' }); }
    g.rect(-11.27, 44.85, 0.2, 0.55, { fill: '#a9d4ea', stroke: INK, lw: 'fine' });
    // tile joints, quilting and frame tees at close zoom
    if (g.px > 45) { c.beginPath(); for (y = Math.max(26.2, g.visY0(26.2)); y < Math.min(44.4, g.visY1(44.4)); y += 0.15) { c.moveTo(-5.55, y); c.lineTo(-5.45, y); } g.paint({ stroke: '#59606c', lw: 'hair' }); }
    if (g.px > 26) { c.beginPath(); for (y = 26.6; y < 44.3; y += 0.7) { c.moveTo(-5.66, y); c.lineTo(-5.85, y); c.moveTo(-10.93, y); c.lineTo(-10.75, y); } g.paint({ stroke: STRUCT, lw: 'obj' }); }
    // payload-bay door hinge line and centreline latches (dots on the door edge)
    if (g.px > 18) { var p = []; for (y = 26.8; y < 44.2; y += 1.15) p.push(-11.12, y); g.dots(p, 0.05, { fill: '#8d949b', stroke: INK, lw: 'hair' }); }
    // nose-gear doors and RCS jet mouths in the skin
    g.line(-5.62, 49.65, -5.86, 51.55, { stroke: '#e8731a', lw: 'fine', dash: [3, 2] });
    // body flap: honeycomb slab hinged under the engines, black tiles on its right face
    g.poly([-5.55, 20.59, -5.9, 20.6, -6.03, 18.24, -5.68, 18.22], { fill: '#d7dbe0', stroke: INK, lw: 'cut' }); g.polyline([[-5.56, 20.55], [-5.69, 18.26]], { stroke: C.tile, lwWorld: 0.1, minLw: 1.6 });
    if (g.px > 30) for (y = 18.4; y < 20.5; y += 0.14) g.line(-5.98, y, -5.66, y, { stroke: '#8d949b', lw: 'hair' });
    g.circle(-5.72, 20.6, 0.1, { fill: '#59606c', stroke: INK, lw: 'hair' });
    // APU exhaust slots
    g.rect(-11.17, 24.8, 0.08, 0.25, { fill: '#6b5d4a' });
  });
  /* vertical tail, cut on the centreline: two spars, ribs, split rudder/speed brake, drag-chute canister */
  X.sfront({ z: 6, name: 'cut:tail fin', bbox: [-19.4, 15.8, -11, 26.6] }, function (g) {
    var T = X.TAIL, i, c = g.ctx, tin = X.inset([T[0], T[4], T[3], T[2], T[1]], 0.12);
    g.poly(F(T), { fill: C.orbW, stroke: INK, lw: 'cut' });
    g.poly(F(tin), { fill: '#a7b07a' });
    g.push(); g.clip(function (c) { X.trace(c, tin); });
    for (i = 0; i < 16; i++) { var u = i / 16; g.line(lerp(-11.14, -19.2, u), lerp(26.4, 18.8, u), lerp(-11.5, -19.2, u), lerp(20.4, 16.0, u), { stroke: C.primerS, lw: 'fine' }); }     // ribs every 0.6 m
    g.line(-12.2, 25.3, -12.5, 19.4, { stroke: C.primerS, lw: 'obj' }); g.line(-15.2, 22.5, -15.6, 17.9, { stroke: STRUCT, lw: 'obj' });                                   // front and rear spars
    // rudder / speed brake: aft 40 % of the chord, in two pieces, four rotary actuators on the hinge line
    g.poly([-15.3, 22.4, -19.3, 18.7, -19.3, 15.9, -15.7, 17.75], { fill: '#e2dfd2', alpha: 0.75 }); g.line(-17.2, 20.6, -17.5, 16.9, { stroke: INK, lw: 'fine' });
    g.dots([-15.33, 21.9, -15.4, 20.8, -15.5, 19.6, -15.58, 18.4], 0.14, { fill: C.pHyd, stroke: INK, lw: 'hair' });
    g.line(-15.6, 18.3, -11.8, 21.0, { stroke: C.pHyd, lw: 'fine' });
    g.pop();
    g.rect(-11.9, 20.75, 0.5, 0.45, { fill: C.pHyd, stroke: INK, lw: 'fine' });                                                   // power-drive unit at the fin root
    g.rrect(-11.95, 19.95, 0.65, 0.7, 0.12, { fill: '#e8e0c8', stroke: INK, lw: 'fine' }); if (g.px > 30) g.line(-11.9, 20.3, -11.35, 20.3, { stroke: C.red, lw: 'fine' });   // drag-chute pack
    g.poly([-11.3, 25.3, -11.6, 25.0, -11.3, 24.7], { fill: '#b08a5a', alpha: 0.45 });                                            // APU exhaust stains
  });
});
