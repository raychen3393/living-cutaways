/* SHUTTLE part — flame-trench far-wall detail (round 3): patched and spalled refractory, scorch gradients, drains, a
   maintenance ledge with railings, inspection lamps, signs, a frog and an egret at the mouth; wet, steaming brick after
   a launch. Free wall spans (the PTCR and rubber room windows sit between them): -68..-44.5, -21.5..-21, 13.8..17.5, 48.5..81. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C, INK = XS.INK, lerp = XS.lerp, clamp = XS.clamp;
  var SPANS = [[-67.5, -45], [49, 80.3]];
  var LEDGE = -8.4;

  SPANS.forEach(function (sp, si) {
    var x0 = sp[0], x1 = sp[1], hot = si === 1;              // the north (booster) side takes the worst of the fire
    S.back({ z: -49.8, name: 'trench wall detail ' + si, bbox: [x0, -12.8, x1, -0.5], minPx: 9 }, function (g) {
      var r = XS.rand(41 + si), i, x, y, w, h;
      // replaced refractory: rectangular patches in paler new brick, every few metres, with crisp mortar edges
      for (i = 0; i < 9; i++) { w = r.range(0.9, 2.6); h = r.range(0.6, 1.8); x = r.range(x0 + 0.5, x1 - w - 0.5); y = r.range(-11.8, -2.6 - h);
        g.rect(x, y, w, h, { fill: r.chance(0.5) ? '#c98262' : '#a95c40', stroke: '#7d4632', lw: 'hair' }); }
      // spalled refractory: ragged scars showing the grey concrete behind, darker rims
      for (i = 0; i < 7; i++) { var cx = r.range(x0 + 1, x1 - 1), cy = r.range(-11.5, -3.5), rad = r.range(0.25, 0.8), pts = [], k;
        for (k = 0; k < 9; k++) { var a = k / 9 * XS.TAU, rr = rad * r.range(0.55, 1.1); pts.push(cx + Math.cos(a) * rr * 1.4, cy + Math.sin(a) * rr); }
        g.poly(pts, { fill: '#8f8a82', stroke: '#5a3a2c', lw: 'fine' }); if (g.px > 30) g.circle(cx + rad * 0.2, cy - rad * 0.1, rad * 0.2, '#6d6a64'); }
      // scorch gradient: darkest toward the deflector end, plus soot fans above the floor
      var n = 6, dx = (x1 - x0) / n; for (i = 0; i < n; i++) { var u = hot ? 1 - i / n : i / n; g.rect(x0 + i * dx, -12.8, dx + 0.02, 11.8, { fill: '#2d211e', alpha: 0.05 + 0.22 * u * u }); }
      // water streaks running down from the coping and the deluge outlets
      for (i = 0; i < 16; i++) { x = r.range(x0, x1); g.rect(x, r.range(-9, -4), 0.07, r.range(2, 6), { fill: '#6b5a52', alpha: 0.35 }); }
      // panel numbers stencilled on the pilasters
      for (x = Math.ceil(x0 / 10) * 10; x < x1; x += 10) g.text((x < 0 ? 'S' : 'N') + Math.abs(x / 10).toFixed(0), x + 0.25, -1.6, { size: 0.35, fill: '#f1efe8', alpha: 0.75, align: 'left', minPx: 6 });
      // a deluge feed along the wall top on the south side (the north side carries the two big mains already)
      if (!hot) K.pipe(g, [[x0, -1.6], [x1, -1.6]], 0.6, { color: '#3f7f66', flanges: true, every: 6 });
      // maintenance ledge: grating on brackets, two-rail handrail, a ladder down to the floor
      g.rect(x0, LEDGE - 0.12, x1 - x0, 0.12, { fill: '#59606c', stroke: INK, lw: 'fine' });
      for (x = x0 + 0.6; x < x1; x += 2.4) { g.line(x, LEDGE - 0.12, x - 0.0, LEDGE - 0.75, { stroke: '#59606c', lw: 'fine' }); g.line(x, LEDGE + 0.0, x, LEDGE + 1.07, { stroke: '#e0c040', lw: 'fine' }); }
      g.line(x0, LEDGE + 1.07, x1, LEDGE + 1.07, { stroke: '#e0c040', lw: 'fine' }); g.line(x0, LEDGE + 0.55, x1, LEDGE + 0.55, { stroke: '#e0c040', lw: 'hair' });
      var lx = hot ? x1 - 3 : x0 + 3; K.ladder(g, lx, -12.8, LEDGE - 0.1, { w: 0.45 });
      // drain grates at the foot of the wall, every 8 m, with rust streaks
      for (x = x0 + 3; x < x1 - 1; x += 8) { g.rect(x, -12.75, 0.9, 0.25, { fill: '#39424f', stroke: INK, lw: 'hair' }); if (g.px > 30) for (i = 1; i < 6; i++) g.line(x + i * 0.15, -12.75, x + i * 0.15, -12.5, { stroke: '#8d949b', lw: 'hair' }); g.rect(x + 0.3, -12.5, 0.3, 0.8, { fill: '#8a4c2c', alpha: 0.35 }); }
      // inspection lamps in caged housings along the ledge, cables looping between
      for (x = x0 + 4; x < x1 - 2; x += 9) { g.rect(x - 0.15, LEDGE + 1.3, 0.3, 0.3, { fill: '#e8e2b0', stroke: INK, lw: 'fine' }); g.line(x - 0.15, LEDGE + 1.45, x + 0.15, LEDGE + 1.45, { stroke: INK, lw: 'hair' });
        if (x + 9 < x1 - 2) g.path(function (c) { c.moveTo(x, LEDGE + 1.6); c.quadraticCurveTo(x + 4.5, LEDGE + 0.9, x + 9, LEDGE + 1.6); }, { stroke: '#2b2d33', lw: 'hair' }); }
      // signs
      var sx = hot ? 60 : -60;
      g.rect(sx - 0.7, -5.6, 1.4, 0.8, { fill: '#f4f1e8', stroke: INK, lw: 'fine' }); g.rect(sx - 0.7, -5.05, 1.4, 0.25, { fill: C.red });
      g.text('DANGER', sx, -4.93, { size: 0.14, fill: '#fff', align: 'center', minPx: 5 }); g.text('NO ENTRY', sx, -5.2, { size: 0.15, fill: INK, align: 'center', minPx: 5 }); g.text('DURING HAZARDOUS OPS', sx, -5.45, { size: 0.08, fill: INK, align: 'center', minPx: 5 });
      if (hot) { g.rect(70 - 0.6, -6.6, 1.2, 0.7, { fill: '#e0c040', stroke: INK, lw: 'fine' }); g.text('HEARING', 70, -6.15, { size: 0.12, fill: INK, align: 'center', minPx: 5 }); g.text('PROTECTION', 70, -6.4, { size: 0.12, fill: INK, align: 'center', minPx: 5 }); }
      // puddles on the floor in front, with a reflection line
      for (i = 0; i < 5; i++) { x = r.range(x0 + 1, x1 - 3); w = r.range(0.8, 2.2); g.ellipse(x, -12.62, w, 0.06, { fill: '#7fa3b3' }); if (g.px > 25) g.line(x - w * 0.5, -12.6, x + w * 0.2, -12.6, { stroke: '#d8e6ec', lw: 'hair' }); }
    });
  });

  /* the trench mouth: a frog in a puddle, an egret stalking the run-off */
  S.mid({ z: 5, name: 'trench-mouth wildlife', bbox: [-68, -12.9, -58, -11], minPx: 10 }, function (g, t) {
    var p = X.ph(S); if (p.T != null && p.T > -16) return;                            // gone at the first drum of water
    var hop = XS.loop(t, 11), fx = -63.5 + (hop > 0.9 ? (hop - 0.9) * 8 : 0), fy = -12.55 + (hop > 0.9 ? Math.sin((hop - 0.9) * 10 * Math.PI) * 0.18 : 0);
    g.ellipse(fx, fy + 0.06, 0.11, 0.06, { fill: '#5f8a3a', stroke: INK, lw: 'hair' }); g.circle(fx + 0.07, fy + 0.11, 0.025, '#e8d040');
    var ex = -66.2 + XS.pingpong(t, 40) * 2.4, peck = XS.loop(t, 6) > 0.85, ey = -12.55;
    g.line(ex - 0.08, ey, ex - 0.05, ey + 0.55, { stroke: '#2b2d33', lw: 'fine' }); g.line(ex + 0.06, ey, ex + 0.03, ey + 0.55, { stroke: '#2b2d33', lw: 'fine' });
    g.ellipse(ex, ey + 0.7, 0.28, 0.13, { fill: '#fbfaf3', stroke: INK, lw: 'hair' });
    var nx = ex + 0.24, ny = ey + 0.72, hx = peck ? ex + 0.55 : ex + 0.33, hy = peck ? ey + 0.35 : ey + 1.05;
    g.path(function (c) { c.moveTo(nx, ny); c.quadraticCurveTo(nx + 0.12, (ny + hy) / 2, hx, hy); }, { stroke: '#fbfaf3', lw: 2.4 });
    g.circle(hx, hy, 0.06, '#fbfaf3'); g.line(hx, hy, hx + 0.2, hy - (peck ? 0.12 : 0.02), { stroke: '#e0b020', lw: 'fine' });
  });

  /* after the fire: wet, steaming brick (launch a 75..118) */
  S.mid({ z: 6, name: 'trench steaming brick', bbox: [-68, -12.8, 81, -0.5], minPx: 4 }, function (g, t) {
    var p = X.ph(S); if (!p.run || p.a < 75) return; var k = clamp((p.a - 75) / 4, 0, 1) * clamp((120 - p.a) / 10, 0, 1); if (k <= 0) return;
    g.rect(-68, -12.8, 149, 12.2, { fill: '#2d211e', alpha: 0.25 * k });                // soaked dark
    var i, r = XS.rand(5); for (i = 0; i < 26; i++) { var x = r.range(-66, 79); if (x > -22 && x < 14) continue; var u = XS.loop(t + r() * 5, 3.5 + r() * 2);
      g.ellipse(x + u * 0.8, -11 + r.range(0, 8) + u * 2.5, 0.6 + u * 1.2, 0.35 + u * 0.6, { fill: '#f4f6f7', alpha: 0.35 * k * (1 - u) }); }
  });
});
