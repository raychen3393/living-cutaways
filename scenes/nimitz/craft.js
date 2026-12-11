/* NIMITZ part — bespoke aircraft, vehicles and weapons (pure drawing helpers on XS.sc_nimitz; nothing is created here).
   Conventions: side-view aircraft are drawn facing LEFT (the bow) by default; o.face = 1 mirrors them.
   (x, y) is where the local pivot lands: by default the nose-wheel contact point on the deck.
   Generic low-visibility grey, plain star-and-bar and modex numbers only. */
XS.part('nimitz', function (S) {
  var N = XS.sc_nimitz, C = N.C, K = XS.kit, INK = XS.INK, sin = Math.sin, cos = Math.cos, PI = Math.PI;
  function tone(c, far) { return far ? N.farTone(c, far) : c; }
  function F(c, lw) { return { fill: c, stroke: INK, lw: lw || 'fine' }; }
  function enter(g, x, y, o, pivot) { g.push().translate(x, y); if (o.face === 1) g.scale(-1, 1); if (o.pitch) g.rotate(-o.pitch); if (o.scale) g.scale(o.scale, o.scale); g.translate(-pivot[0], -pivot[1]); }
  N.wheel = function (g, x, r, far) { g.circle(x, r, r, F('#22262e', 'fine')); if (g.px * r > 3) g.circle(x, r, r * 0.45, { fill: tone('#c9ced2', far) }); };
  N.roundel = function (g, x, y, r) { if (g.px * r < 1.6) return; g.rect(x - r * 2.2, y - r * 0.4, r * 4.4, r * 0.8, '#6d767c'); g.circle(x, y, r, '#6d767c'); if (g.px * r > 5) { var p = [], i; for (i = 0; i < 10; i++) { var a = PI / 2 + i * PI / 5, rr = i % 2 ? r * 0.38 : r * 0.9; p.push(x + cos(a) * rr, y + sin(a) * rr); } g.poly(p, '#b9c1c4'); } };
  N.plume = function (g, x, y, len, ab, t) {   // afterburner / exhaust plume pointing +x from (x, y)
    if (len <= 0.1) return; var fl = 0.92 + 0.08 * sin(t * 47), L = len * fl, i;
    if (ab > 0.02) { g.poly([x, y + 0.34, x + L * 0.25, y + 0.42, x + L, y, x + L * 0.25, y - 0.42, x, y - 0.34], { fill: '#f49a3a', alpha: 0.75 * ab }); g.poly([x, y + 0.24, x + L * 0.7, y, x, y - 0.24], { fill: '#fff1b8', alpha: 0.9 * ab }); g.poly([x, y + 0.3, x + L * 0.16, y + 0.2, x + L * 0.16, y - 0.2, x, y - 0.3], { fill: '#8fb7ff', alpha: 0.8 * ab });
      if (g.px > 5) for (i = 0; i < 4; i++) { var dx = x + L * (0.2 + i * 0.16), w = 0.26 * (1 - i * 0.18); g.poly([dx - w * 1.4, y, dx, y + w, dx + w * 1.4, y, dx, y - w], { fill: '#ffffff', alpha: 0.85 * ab }); } }
    else { g.poly([x, y + 0.3, x + L, y + 0.55, x + L, y - 0.55, x, y - 0.3], { fill: '#e9eef0', alpha: 0.22 }); }
  };
  /* ---------- F/A-18 side view. Pivot default = nose wheel contact. Local n = metres aft of the nose. ---------- */
  N.HOOKDX = 11.46;   // hook point aft of the nose wheel when dragging on deck
  N.hornet = function (g, x, y, o) { o = o || {}; var far = o.far || 0, top = tone(C.ac, far), lo = tone(C.acLo, far), sh = tone(C.acSh, far), t = g.t, two = o.type === 'F', gear = o.gear == null ? 1 : o.gear, sq = o.squat || 0, NG = 4.6, k;
    var sc = o.type === 'C' ? 0.935 : 1, piv = o.pivot || [NG, 0];
    g.push().translate(x, y); if (o.face === 1) g.scale(-1, 1); if (o.pitch) g.rotate(-o.pitch); g.scale(sc, sc); g.translate(-piv[0], -piv[1]);
    if (g.px * 18 * sc < 16) { g.poly([0, 2.2, 3.7, 2.9, 5.5, 3.5, 7.2, 3.05, 12, 2.9, 13.8, 4.9, 15.6, 4.9, 15.9, 2.75, 18.3, 2.5, 18.3, 1.95, 11, 1.4, 5, 1.65], { fill: top, stroke: INK, lw: 'hair' }); if (gear > 0.5) { g.rect(4.5, 0, 0.25, 1.6, '#2a2f38'); g.rect(10.2, 0, 0.4, 1.4, '#2a2f38'); } if (o.ab) N.plume(g, 18.3, 2.22, o.abLen || 6, o.ab, t); g.pop(); return; }
    if (o.ab || o.mil) N.plume(g, 18.3, 2.22, o.abLen || (o.ab ? 6 : 3), o.ab || 0, t);
    // far-side fin, stabilator
    g.poly([12.3, 2.9, 14.3, 4.75, 15.9, 4.75, 16.2, 2.75], F(sh, 'hair'));
    // landing gear (behind fuselage)
    if (gear > 0.02) { var gl = gear; g.line(NG, 1.7, NG, 0.3 + sq + (1 - gl) * 1.2, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.14) }); g.push().translate(0, sq + (1 - gl) * 1.2); N.wheel(g, NG, 0.28, far); g.pop();
      if (o.bar != null) { var ba = o.bar; g.line(NG - 0.05, 0.5 + sq, NG - 0.85, 0.75 + sq - 0.68 * ba, { stroke: '#e8e8e0', lw: Math.max(1, g.px * 0.09) }); }
      g.line(10.0, 1.5, 10.4, 0.42 + (1 - gl) * 0.9, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.17) }); g.push().translate(0, (1 - gl) * 0.95); N.wheel(g, 10.4, 0.37, far); g.pop();
      if (g.px > 12 && gl > 0.9) { g.poly([4.2, 1.72, 4.9, 1.72, 4.75, 1.2], F(lo, 'hair')); g.poly([9.4, 1.42, 10.6, 1.42, 10.2, 0.95], F(lo, 'hair')); } }
    // hook
    if (o.hook != null) { var ha = -0.07 + o.hook * (o.hookA || 0.86); g.line(14.5, 1.6, 14.5 + 2.2 * cos(ha), 1.6 - 2.2 * sin(ha), { stroke: '#30343c', lw: Math.max(1.2, g.px * 0.1) }); if (g.px > 10) g.circle(14.5 + 2.2 * cos(ha), 1.6 - 2.2 * sin(ha), 0.1, '#30343c'); }
    // stores under the centreline and the near wing
    if (o.tank !== false) { g.path(function (c) { c.moveTo(8.4, 1.05); c.quadraticCurveTo(9.2, 1.36, 11, 1.36); c.lineTo(13, 1.3); c.lineTo(13.9, 1.05); c.lineTo(13, 0.8); c.lineTo(11, 0.76); c.quadraticCurveTo(9.2, 0.76, 8.4, 1.05); c.closePath(); }, F(lo, 'hair')); }
    // fuselage
    g.path(function (c) { c.moveTo(0, 2.2); c.quadraticCurveTo(1.2, 2.55, 2.4, 2.68); c.lineTo(3.7, 2.85); c.lineTo(7.2, 3.1); c.lineTo(9, 3.0); c.lineTo(12, 2.9); c.lineTo(15, 2.75); c.lineTo(17.5, 2.6); c.lineTo(17.5, 1.85); c.lineTo(14, 1.55); c.lineTo(11, 1.4); c.lineTo(8.1, 1.35); c.lineTo(7.8, 1.78); c.lineTo(5, 1.65); c.lineTo(2.5, 1.8); c.quadraticCurveTo(1, 1.95, 0, 2.2); c.closePath(); }, { fill: top, stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(0.3, 2.1); c.lineTo(2.5, 1.8); c.lineTo(5, 1.65); c.lineTo(7.8, 1.78); c.lineTo(8.1, 1.35); c.lineTo(11, 1.4); c.lineTo(14, 1.55); c.lineTo(17.5, 1.85); c.lineTo(17.5, 2.05); c.lineTo(8.3, 1.85); c.lineTo(5, 1.95); c.closePath(); }, { fill: lo });
    g.poly([17.5, 2.6, 18.3, 2.5, 18.3, 1.95, 17.5, 1.85], F(o.ab ? '#7a5a48' : '#4a4f58', 'fine'));                 // nozzle
    g.poly([7.75, 2.2, 8.15, 1.36, 8.75, 1.36, 8.55, 2.2], F('#262b34', 'hair'));                                      // intake
    if (o.cover && g.px > 6) g.poly([7.75, 2.2, 8.15, 1.36, 8.75, 1.36, 8.55, 2.2], F('#c92a2a', 'hair'));
    g.line(0, 2.2, 2.2, 2.25, { stroke: sh, lw: 'hair' }); if (g.px > 14) { g.line(2.45, 1.82, 2.45, 2.68, { stroke: sh, lw: 'hair' }); g.line(4.3, 2.55, 8.2, 2.6, { stroke: INK, lw: 'hair' }); }
    // canopy (hinged at the rear) and crew
    var co = o.canopy || 0, cl = two ? 8.6 : 7.2;
    function crew() { g.circle(5.05, 3.12, 0.22, F(o.helm || '#e8e8e0', 'hair')); if (g.px > 20) g.rect(4.85, 3.05, 0.2, 0.1, '#30343c'); if (two) g.circle(6.6, 3.12, 0.22, F('#e8e8e0', 'hair')); }
    if (o.pilot && co > 0.05) crew();
    g.push().translate(cl, 3.08).rotate(-co * 0.6).translate(-cl, -3.08);
    g.path(function (c) { c.moveTo(3.7, 2.85); c.quadraticCurveTo(4.3, 3.5, 5.4, 3.52); c.quadraticCurveTo(cl - 1, 3.5, cl, 3.08); c.closePath(); }, { fill: tone('#7fb2c6', far), stroke: INK, lw: 'fine', alpha: 0.92 });
    if (g.px > 10) { g.line(4.55, 3.42, 4.45, 2.9, { stroke: INK, lw: 'hair' }); g.path(function (c) { c.moveTo(4.2, 3.2); c.quadraticCurveTo(4.9, 3.42, 5.6, 3.4); }, { stroke: '#e6f4f8', lw: 'hair' }); }
    g.pop(); if (o.pilot && co <= 0.05) crew();
    // wing, LEX, near fin, stabilator
    var fo = o.fold || 0;
    g.poly([8.3, 2.62, 13.5, 2.5, 13.5, 2.36, 8.3, 2.42], F(sh, 'fine'));
    if (fo > 0.02) g.poly([10.4, 2.56, 13.3, 2.46, 13.3 + 0.2 * fo, 2.46 + 1.85 * fo, 11.2, 2.56 + 1.8 * fo], F(top, 'fine'));
    else if (o.aam !== false) { g.rect(9.6, 2.5, 3.2, 0.14, F('#eef0ec', 'hair')); g.poly([9.6, 2.5, 9.25, 2.57, 9.6, 2.64], F('#eef0ec', 'hair')); }
    if (o.bombs && g.px > 5) { for (k = 0; k < o.bombs; k++) { g.rect(9.2 + k * 0.1, 1.86 - k * 0.38, 0.9, 0.5, F(sh, 'hair')); N.bomb(g, 8.6 + k * 0.15, 1.62 - k * 0.38, 2.4); } }
    g.poly([11.9, 2.9, 13.8, 4.9, 15.6, 4.9, 15.9, 2.75], F(top, 'obj')); if (g.px > 12) { g.line(14.5, 2.85, 14.9, 4.9, { stroke: INK, lw: 'hair' }); g.rect(13.9, 4.55, 1.5, 0.1, sh); }
    g.push().translate(16.6, 2.25).rotate(o.stab || 0); g.poly([-1.5, 0.05, 0.4, 0.14, 2.3, -0.06, 1.9, -0.17, -0.6, -0.12], F(top, 'fine')); g.pop();
    N.roundel(g, 9.4, 2.15, 0.2);
    g.pop();
    if (o.modex && g.px > 16) { var mx = x + (o.face === 1 ? 1 : -1) * (NG - 2.9) * sc; g.text(String(o.modex), mx, y + 2.22 * sc, { size: 0.42, fill: '#5f686e', minPx: 5, weight: 700 }); }
  };
  /* ---------- nose-on / tail-on view of a parked jet with folded wings. x = centreline, y = deck ---------- */
  N.jetFront = function (g, x, y, o) { o = o || {}; var far = o.far || 0, top = tone(C.ac, far), lo = tone(C.acLo, far), sh = tone(C.acSh, far), pr = o.type === 'EA', hw = pr ? 3.6 : o.type === 'C' ? 3.9 : 4.6, s = o.type === 'C' ? 0.93 : 1;
    g.push().translate(x, y).scale(s, s);
    if (g.px * 9 < 12) { g.rect(-hw, 2.3, hw * 2, 0.3, top); g.ellipse(0, 2.2, 1.1, 0.9, { fill: top, stroke: INK, lw: 'hair' }); g.rect(-hw, 2.4, 0.2, 2, top); g.rect(hw - 0.2, 2.4, 0.2, 2, top); g.rect(-1.7, 0, 0.3, 1.5, '#2a2f38'); g.rect(1.4, 0, 0.3, 1.5, '#2a2f38'); g.pop(); return; }
    [-1, 1].forEach(function (d) { g.line(d * 1.5, 1.5, d * 1.62, 0.4, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.15) }); g.rrect(d * 1.62 - 0.14, 0, 0.28, 0.74, 0.1, F('#22262e')); });
    g.line(0, 1.6, 0, 0.3, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.12) }); g.rrect(-0.2, 0, 0.4, 0.56, 0.08, F('#22262e'));
    if (!pr) [-1, 1].forEach(function (d) { g.poly([d * 0.75, 2.85, d * 1.0, 2.85, d * 2.25, 4.9, d * 2.05, 4.9], F(top, 'fine')); g.poly([d * 0.9, 2.3, d * 3.2, 2.05, d * 3.2, 2.17, d * 0.9, 2.45], F(sh, 'hair')); });
    else { g.poly([-0.12, 2.9, 0.12, 2.9, 0.1, 4.75, -0.1, 4.75], F(top, 'fine')); g.ellipse(0, 4.85, 0.32, 0.22, F(top, 'fine')); g.poly([-2.6, 2.75, 2.6, 2.75, 2.6, 2.63, -2.6, 2.63], F(sh, 'hair')); }
    // wings: inner panels level, outer panels folded up (Hornet) or over the back (Prowler)
    g.poly([-hw, 2.42, hw, 2.42, hw, 2.6, -hw, 2.6], F(top, 'fine'));
    [-1, 1].forEach(function (d) { if (pr) g.poly([d * hw, 2.55, d * (hw - 0.15), 2.7, d * 0.6, 3.75, d * 0.7, 3.6], F(lo, 'fine')); else g.poly([d * hw, 2.5, d * (hw - 0.18), 2.5, d * (hw - 0.4), 4.45, d * (hw - 0.22), 4.45], F(lo, 'fine'));
      if (o.stores !== false) { g.rect(d * 2.6 - 0.07, 2.0, 0.14, 0.42, sh); g.circle(d * 2.6, 1.82, pr ? 0.36 : 0.2, F(pr ? lo : '#5f6b3e', 'hair')); } });
    if (pr) { g.ellipse(0, 2.25, 1.25, 1.0, F(top, 'obj')); g.ellipse(-0.42, 2.95, 0.5, 0.42, F(tone('#c8a84a', far), 'fine')); g.ellipse(0.42, 2.95, 0.5, 0.42, F(tone('#c8a84a', far), 'fine')); [-1, 1].forEach(function (d) { g.ellipse(d * 1.05, 1.75, 0.34, 0.45, F('#262b34', 'hair')); }); g.line(0.1, 3.3, 0.35, 4.0, { stroke: sh, lw: 'fine' }); }
    else { g.path(function (c) { c.moveTo(-1.0, 2.6); c.lineTo(-1.25, 1.45); c.lineTo(1.25, 1.45); c.lineTo(1.0, 2.6); c.quadraticCurveTo(0, 3.0, -1.0, 2.6); c.closePath(); }, F(top, 'obj'));
      [-1, 1].forEach(function (d) { g.rect(d * 0.86 - 0.3, 1.5, 0.6, 0.72, F(o.cover ? '#c92a2a' : '#262b34', 'hair')); });
      g.ellipse(0, 2.2, 0.42, 0.5, F(lo, 'hair')); g.path(function (c) { c.moveTo(-0.48, 2.75); c.quadraticCurveTo(0, 3.75, 0.48, 2.75); c.closePath(); }, F(tone('#7fb2c6', far), 'fine')); }
    if (o.chains !== false && g.px > 9) { [[-1.6, -3.4], [1.6, 3.4], [-1.6, -0.2], [1.6, 0.2], [0, -1.2], [0, 1.2]].forEach(function (c) { g.line(c[0], c[0] ? 1.0 : 0.9, c[1], 0, { stroke: '#3a3f48', lw: 'hair' }); }); g.rect(-1.95, 0, 0.2, 0.16, C.gse); g.rect(1.75, 0, 0.2, 0.16, C.gse); }
    g.pop(); };
  /* ---------- EA-6B side ---------- */
  N.prowler = function (g, x, y, o) { o = o || {}; var far = o.far || 0, top = tone(C.ac, far), lo = tone(C.acLo, far), sh = tone(C.acSh, far), NG = 3.4, fo = o.fold == null ? 1 : o.fold;
    enter(g, x, y, o, [NG, 0]);
    g.line(NG, 1.6, NG, 0.3, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.16) }); N.wheel(g, NG, 0.3, far); g.line(8.6, 1.6, 8.9, 0.4, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.18) }); N.wheel(g, 8.9, 0.4, far);
    g.path(function (c) { c.moveTo(0, 2.3); c.quadraticCurveTo(0.6, 3.0, 2.0, 3.25); c.lineTo(3.0, 3.9); c.quadraticCurveTo(5, 4.2, 7.0, 3.55); c.lineTo(10, 3.1); c.lineTo(14, 2.75); c.lineTo(18.2, 2.75); c.lineTo(18.2, 2.3); c.lineTo(12, 1.75); c.lineTo(9.8, 1.35); c.lineTo(5.2, 1.3); c.lineTo(2.2, 1.45); c.quadraticCurveTo(0.6, 1.7, 0, 2.3); c.closePath(); }, { fill: top, stroke: INK, lw: 'obj' });
    g.path(function (c) { c.moveTo(3.0, 3.25); c.lineTo(3.3, 3.9); c.quadraticCurveTo(5, 4.15, 6.9, 3.55); c.lineTo(6.9, 3.25); c.closePath(); }, F(tone('#c8a84a', far), 'fine')); if (g.px > 8) g.line(4.9, 3.25, 4.9, 4.05, { stroke: INK, lw: 'fine' });
    g.line(2.2, 3.3, 1.5, 4.0, { stroke: sh, lw: Math.max(1, g.px * 0.08) });                                                // refuelling probe
    g.poly([4.2, 2.2, 5.6, 2.2, 5.9, 1.45, 4.4, 1.45], F('#262b34', 'hair')); g.poly([9.6, 1.9, 11.6, 1.9, 11.9, 1.5, 9.6, 1.4], F('#4a4f58', 'hair'));
    g.poly([13.2, 2.8, 15.6, 5.0, 17.9, 5.0, 18.0, 2.75], F(top, 'obj')); g.ellipse(16.6, 5.05, 1.25, 0.3, F(top, 'fine'));
    g.poly([15.4, 2.7, 18.6, 2.75, 18.6, 2.6, 15.4, 2.55], F(sh, 'fine'));
    g.poly([6.6, 2.55, 11.8, 2.45, 11.8, 2.3, 6.6, 2.35], F(sh, 'fine')); if (fo > 0.05) g.poly([7.4, 2.5, 11.4, 2.42, 11.0, 2.45 + 1.25 * fo, 8.0, 2.5 + 1.2 * fo], F(lo, 'fine'));
    g.path(function (c) { c.moveTo(6.2, 1.25); c.quadraticCurveTo(8, 1.5, 10.6, 1.25); c.quadraticCurveTo(8, 0.95, 6.2, 1.25); c.closePath(); }, F(lo, 'hair'));   // jamming pod
    if (g.px > 10) K.propeller(g, 6.15, 1.25, 0.22, g.t * 3, { blades: 4 });
    N.roundel(g, 10.6, 2.4, 0.2); g.pop(); };
  /* ---------- E-2C Hawkeye / C-2A Greyhound side. o.cod, o.fold, o.prop (0..1 running), o.dome (angle), o.ramp ---------- */
  N.e2 = function (g, x, y, o) { o = o || {}; var far = o.far || 0, top = tone(o.cod ? '#aab2b6' : C.ac, far), lo = tone(C.acLo, far), sh = tone(C.acSh, far), NG = 2.6, t = g.t, fo = o.fold == null ? 1 : o.fold, i;
    enter(g, x, y, o, [NG, 0]);
    g.line(NG, 1.5, NG, 0.3, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.14) }); N.wheel(g, NG, 0.28, far); g.line(8.3, 1.8, 8.3, 0.4, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.2) }); N.wheel(g, 8.3, 0.42, far);
    var fat = o.cod ? 0.35 : 0;
    g.path(function (c) { c.moveTo(0, 2.1); c.quadraticCurveTo(0.5, 2.9, 1.9, 3.15); c.lineTo(2.8, 3.55 + fat); c.lineTo(11.5, 3.55 + fat); c.lineTo(17.2, 3.3); c.lineTo(17.4, 2.75); c.lineTo(o.cod ? 12.6 : 13.2, 1.45 - fat * 0.4); c.lineTo(3, 1.35 - fat * 0.4); c.quadraticCurveTo(0.8, 1.5, 0, 2.1); c.closePath(); }, { fill: top, stroke: INK, lw: 'obj' });
    g.poly([1.9, 3.15, 2.8, 3.55 + fat, 3.6, 3.55 + fat, 3.5, 3.05], F(tone('#7fb2c6', far), 'hair'));
    if (g.px > 9) for (i = 0; i < (o.cod ? 5 : 3); i++) g.circle(5.5 + i * 1.5, 2.75, 0.17, F(tone('#7fb2c6', far), 'hair'));
    if (o.cod && o.ramp) g.poly([12.6, 1.35, 17.0, 2.7, 16.4, 0.05, 15.9, 0.05], F(sh, 'fine'));                           // cargo ramp down
    // tail: four fins (two big outer, two small inner) on a horizontal stabiliser
    g.poly([14.6, 3.5, 18.0, 3.72, 18.0, 3.55, 14.6, 3.32], F(sh, 'fine')); g.poly([16.2, 2.9, 16.5, 5.6, 17.8, 5.6, 18.1, 2.9], F(top, 'obj')); g.poly([15.2, 3.5, 15.4, 4.9, 16.2, 4.9, 16.3, 3.55], F(lo, 'hair'));
    // wing root + nacelle + propeller
    g.poly([5.6, 3.7, 9.6, 3.7, 9.6, 3.5, 5.6, 3.5], F(sh, 'fine'));
    if (fo > 0.5) g.poly([8.2, 3.62, 16.4, 4.3, 16.5, 3.75, 8.4, 3.2], F(lo, 'fine'));                                     // wing folded aft along the fuselage
    g.path(function (c) { c.moveTo(4.4, 2.9); c.quadraticCurveTo(4.6, 3.45, 5.6, 3.45); c.lineTo(10.2, 3.2); c.lineTo(10.6, 2.6); c.lineTo(5.4, 2.3); c.quadraticCurveTo(4.5, 2.4, 4.4, 2.9); c.closePath(); }, F(top, 'fine'));
    g.poly([4.4, 2.9, 4.0, 2.9, 4.15, 3.1, 4.5, 3.1], F('#3a3f48', 'hair'));
    if (o.prop) { g.ellipse(4.15, 2.9, 0.28, 2.05, { fill: '#dfe6e8', alpha: 0.4 }); g.ellipse(4.15, 2.9, 0.1, 2.05 * Math.abs(sin(t * 31)), { fill: '#3a3f48', alpha: 0.35 }); }
    else if (g.px > 5) for (i = 0; i < 4; i++) { var a = i * PI / 4 + 0.3; g.line(4.15, 2.9 - 2.0 * sin(a), 4.15, 2.9 + 2.0 * sin(a), { stroke: '#3a3f48', lw: Math.max(1, g.px * 0.07 * (1 + i % 2)) }); }
    if (!o.cod) { g.poly([8.6, 3.55, 9.2, 4.9, 10.4, 4.9, 11.0, 3.55], F(sh, 'fine')); var w = 3.65; g.ellipse(9.8, 5.2, w, 0.42, F(top, 'obj')); g.ellipse(9.8, 5.3, w * 0.96, 0.2, { fill: lo });
      if (g.px > 4) { var da = o.dome || 0; for (i = 0; i < 4; i++) { var dx = sin(da + i * PI / 2) * w * 0.95; if (cos(da + i * PI / 2) > -0.1) g.line(9.8 + dx, 4.84, 9.8 + dx, 5.56, { stroke: sh, lw: 'fine' }); } } }
    N.roundel(g, 11.8, 2.6, 0.22); g.pop(); };
  /* ---------- MH-60 Seahawk side. o.rotor: 0 folded, 1 turning; o.hoist ---------- */
  N.helo = function (g, x, y, o) { o = o || {}; var far = o.far || 0, top = tone(o.color || C.ac, far), sh = tone(C.acSh, far), t = g.t, i, NG = 3.2;
    enter(g, x, y, o, [NG, 0]);
    g.line(NG, 1.3, NG, 0.4, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.16) }); N.wheel(g, NG, 0.36, far); var tw = o.r ? 7.6 : 11.2; g.line(tw, 1.55, tw, 0.25, { stroke: '#dfe3e3', lw: Math.max(1, g.px * 0.1) }); N.wheel(g, tw, 0.22, far);
    g.path(function (c) { c.moveTo(0, 1.6); c.quadraticCurveTo(0.2, 2.5, 1.6, 2.9); c.lineTo(2.6, 3.35); c.lineTo(7.2, 3.35); c.lineTo(8.2, 2.6); c.lineTo(13.4, 2.35); c.lineTo(14.9, 4.6); c.lineTo(15.3, 4.6); c.lineTo(14.6, 2.0); c.lineTo(8.4, 1.55); c.lineTo(7.2, 1.05); c.lineTo(1.4, 1.05); c.quadraticCurveTo(0.2, 1.1, 0, 1.6); c.closePath(); }, { fill: top, stroke: INK, lw: 'obj' });
    g.poly([0.7, 2.35, 1.6, 2.9, 2.6, 2.9, 2.6, 1.9, 1.0, 1.9], F(tone('#7fb2c6', far), 'hair')); g.rect(3.6, 1.5, 2.2, 1.4, F(o.door ? '#2f343c' : top, 'hair')); if (g.px > 8) g.rect(4.2, 2.2, 0.8, 0.5, F(tone('#7fb2c6', far), 'hair'));
    g.poly([3.0, 3.35, 3.6, 3.9, 7.0, 3.9, 7.4, 3.35], F(sh, 'fine')); g.rect(4.95, 3.9, 0.3, 0.45, F('#3a3f48', 'hair'));
    if (o.rotor) { g.ellipse(5.1, 4.42, 8.2, 0.22, { fill: '#dfe6e8', alpha: 0.38 }); g.line(5.1 - 8.2 * Math.abs(cos(t * 27)), 4.42, 5.1 + 8.2 * Math.abs(cos(t * 27)), 4.42, { stroke: '#3a3f48', lw: 'fine', alpha: 0.6 }); g.circle(15.0, 4.3, 1.6, { fill: '#dfe6e8', alpha: 0.35 }); }
    else { for (i = 0; i < 4; i++) g.line(5.3, 4.36 - i * 0.05, 13.6, 3.3 + i * 0.16, { stroke: '#3a3f48', lw: Math.max(1, g.px * 0.08) }); if (g.px > 6) g.line(15.0, 3.0, 15.1, 5.5, { stroke: '#3a3f48', lw: 'fine' }); }
    if (o.hoist) { g.line(4.0, 3.0, 4.0, 3.0 - o.hoist, { stroke: INK, lw: 'hair' }); }
    N.roundel(g, 9.6, 2.25, 0.18); g.pop(); };
  /* ---------- vehicles and loads (x = centre or left as noted, y = deck) ---------- */
  N.tractor = function (g, x, y, o) { o = o || {}; var d = o.face || -1; g.push().translate(x, y).scale(d, 1);
    g.rrect(-1.5, 0.22, 3.0, 0.72, 0.12, F(o.color || C.gse, 'obj')); g.rect(-1.5, 0.22, 3.0, 0.16, { fill: '#b88f12' }); N.wheel(g, -0.95, 0.3); N.wheel(g, 0.95, 0.3);
    if (g.px > 10) { g.rect(-0.2, 0.94, 0.5, 0.3, F('#30343c', 'hair')); g.line(0.75, 0.94, 0.95, 1.45, { stroke: INK, lw: 'fine' }); g.circle(0.98, 1.5, 0.14, { stroke: INK, lw: 'fine' }); g.rect(1.3, 0.6, 0.12, 0.14, '#f4f1e8'); }
    if (o.huffer) { g.rrect(-1.4, 0.94, 1.5, 0.75, 0.1, F('#d8a81a', 'fine')); if (g.px > 9) g.circle(-0.65, 1.3, 0.2, F('#30343c', 'hair')); }
    if (o.bar) g.line(1.5, 0.4, 1.5 + o.bar, 0.35, { stroke: '#e2b21c', lw: Math.max(1.2, g.px * 0.1) });
    g.pop(); };
  N.bomb = function (g, x, y, len, o) { o = o || {}; var r = len * 0.075, col = o.color || '#69744a'; g.path(function (c) { c.moveTo(x, y); c.quadraticCurveTo(x + len * 0.12, y + r * 1.3, x + len * 0.35, y + r); c.lineTo(x + len * 0.8, y + r * 0.6); c.lineTo(x + len * 0.8, y - r * 0.6); c.lineTo(x + len * 0.35, y - r); c.quadraticCurveTo(x + len * 0.12, y - r * 1.3, x, y); c.closePath(); }, F(col, 'hair'));
    if (!o.bare) g.poly([x + len * 0.8, y + r * 0.5, x + len, y + r * 1.5, x + len, y - r * 1.5, x + len * 0.8, y - r * 0.5], F('#8a9296', 'hair')); if (g.px > 10) g.rect(x + len * 0.1, y - r * 1.02, len * 0.035, r * 2.04, o.inert ? '#3f76b8' : '#e8cf3a'); };
  N.missile = function (g, x, y, len) { g.rect(x, y - 0.07, len, 0.14, F('#eef0ec', 'hair')); g.poly([x, y - 0.07, x - 0.3, y, x, y + 0.07], F('#d8dad4', 'hair')); if (g.px > 10) { g.poly([x + len - 0.5, y + 0.07, x + len, y + 0.3, x + len, y - 0.3, x + len - 0.5, y - 0.07], F('#c8ccc8', 'hair')); g.poly([x + 0.5, y + 0.07, x + 0.9, y + 0.22, x + 0.9, y - 0.22, x + 0.5, y - 0.07], F('#c8ccc8', 'hair')); } };
  N.skid = function (g, x, y, o) { o = o || {}; var n = o.n == null ? 4 : o.n, i; g.rect(x - 1.2, y + 0.28, 2.4, 0.1, F(C.gse, 'fine')); g.circle(x - 0.9, y + 0.14, 0.14, F('#22262e', 'hair')); g.circle(x + 0.9, y + 0.14, 0.14, F('#22262e', 'hair'));
    if (g.px > 5) { g.line(x + 1.2, y + 0.33, x + 1.8, y + 0.7, { stroke: C.gse, lw: 'fine' }); for (i = 0; i < n; i++) N.bomb(g, x - 1.1 + (i % 2) * 0.08, y + 0.52 + (i >> 1) * 0.36, o.len || 2.2, o); } };
  N.forklift = function (g, x, y, o) { o = o || {}; var d = o.face || 1; g.push().translate(x, y).scale(d, 1); g.rrect(-1.3, 0.25, 2.2, 0.9, 0.1, F(C.gse, 'obj')); N.wheel(g, -0.8, 0.3); N.wheel(g, 0.55, 0.32); g.rect(-1.0, 1.15, 0.1, 0.95, '#30343c'); g.rect(0.2, 1.15, 0.1, 0.95, '#30343c'); g.rect(-1.1, 2.05, 1.5, 0.1, F('#30343c', 'hair'));
    g.rect(0.95, 0.1, 0.12, 2.3, F('#30343c', 'hair')); var fy = o.lift || 0.15; g.rect(1.0, fy, 1.1, 0.08, F('#30343c', 'hair')); if (o.load) K.crate(g, 1.1, fy + 0.08, 0.95, 0.85, {}); g.pop(); };
  N.fireTruck = function (g, x, y) { g.rrect(x - 2.3, y + 0.3, 4.6, 1.15, 0.12, F('#f1f1ea', 'obj')); g.rect(x - 2.3, y + 0.3, 4.6, 0.3, F('#cf2f27', 'hair')); g.push().translate(0, y); N.wheel(g, x - 1.5, 0.36); N.wheel(g, x + 1.4, 0.36); g.pop();
    g.rect(x - 2.2, y + 1.0, 1.1, 0.42, F('#7fb2c6', 'hair')); g.line(x - 0.6, y + 1.45, x - 1.9, y + 1.95, { stroke: '#cf2f27', lw: Math.max(1.3, g.px * 0.12) }); if (g.px > 10) { g.circle(x + 1.0, y + 1.0, 0.28, F('#cf2f27', 'hair')); g.rect(x + 1.6, y + 1.45, 0.3, 0.16, '#3f76b8'); } };
  N.crashCrane = function (g, x, y) { g.rrect(x - 4.5, y + 0.5, 8.4, 1.5, 0.15, F(C.gse, 'obj')); g.push().translate(0, y); N.wheel(g, x - 3.3, 0.62); N.wheel(g, x + 2.7, 0.62); g.pop(); g.rect(x - 4.3, y + 2.0, 1.6, 1.3, F('#d8a81a', 'fine')); g.rect(x - 4.1, y + 2.4, 1.1, 0.7, F('#7fb2c6', 'hair'));
    K.bar(g, [[x + 2.6, y + 2.2], [x - 5.6, y + 5.4]], 0.55, C.gse); g.line(x - 5.6, y + 5.4, x - 5.6, y + 3.9, { stroke: INK, lw: 'fine' }); g.rect(x - 5.8, y + 3.6, 0.4, 0.3, F('#30343c', 'hair')); g.rect(x + 1.2, y + 2.0, 2.4, 1.0, F('#b88f12', 'fine')); if (g.px > 8) K.bar(g, [[x + 1.8, y + 3.0], [x - 2.2, y + 4.0]], 0.2, 'steel'); };
  N.f414 = function (g, x, y, len, o) { o = o || {}; var r = len * 0.115; g.rect(x, y - r, len * 0.62, r * 2, F('#c9ced2', 'fine')); g.poly([x + len * 0.62, y + r, x + len, y + r * 0.82, x + len, y - r * 0.82, x + len * 0.62, y - r], F('#4a4f58', 'fine')); g.rect(x - len * 0.03, y - r * 1.05, len * 0.06, r * 2.1, F('#e8ecec', 'hair'));
    if (g.px > 9) { for (var i = 1; i < 7; i++) g.line(x + i * len * 0.09, y - r, x + i * len * 0.09, y + r, { stroke: INK, lw: 'hair' }); g.line(x + len * 0.1, y - r * 1.1, x + len * 0.6, y - r * 1.25, { stroke: '#b98a3a', lw: 'fine' }); } };
  N.engineCan = function (g, x, y) { g.rrect(x, y, 4.2, 1.2, 0.3, F('#eef0ec', 'fine')); if (g.px > 8) { g.line(x + 1.0, y, x + 1.0, y + 1.2, { stroke: INK, lw: 'hair' }); g.line(x + 3.2, y, x + 3.2, y + 1.2, { stroke: INK, lw: 'hair' }); g.line(x, y + 0.6, x + 4.2, y + 0.6, { stroke: '#8a9296', lw: 'hair' }); } };
  N.stand = function (g, x, y, w, h) { g.rect(x, y + h - 0.08, w, 0.08, F(C.gse, 'fine')); g.line(x + 0.05, y, x + 0.05, y + h, { stroke: C.gse, lw: Math.max(1, g.px * 0.06) }); g.line(x + w - 0.05, y, x + w - 0.05, y + h, { stroke: C.gse, lw: Math.max(1, g.px * 0.06) }); g.line(x, y, x + w, y + h, { stroke: '#b88f12', lw: 'hair' }); if (g.px > 8) K.railing(g, x, y + h, x + w, y + h, { h: 0.9, color: C.gse, posts: w }); };
  N.dropTank = function (g, x, y, len) { g.path(function (c) { c.moveTo(x, y); c.quadraticCurveTo(x + len * 0.2, y + 0.4, x + len * 0.5, y + 0.34); c.lineTo(x + len, y); c.lineTo(x + len * 0.5, y - 0.34); c.quadraticCurveTo(x + len * 0.2, y - 0.4, x, y); c.closePath(); }, F(C.acLo, 'hair')); };
  N.cart = function (g, x, y, w, h, col) { g.rrect(x, y + 0.2, w, h, 0.06, F(col || C.gse, 'fine')); g.circle(x + 0.2, y + 0.12, 0.12, '#22262e'); g.circle(x + w - 0.2, y + 0.12, 0.12, '#22262e'); };
});
