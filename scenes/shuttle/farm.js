/* SHUTTLE part — propellant farm close-up detail (round 3, review item 5): weld seams and a cut-away wedge through each
   vacuum-jacketed sphere (outer steel shell, perlite in vacuum, inner tank and its liquid), the stair that winds up to the
   relief-valve platform on top, a valve platform at the foot, frost on the LOX transfer line, the two LOX pumps running,
   fog off the hydrogen vaporiser, and a technician on each sphere's stair. Spheres: LOX (210,-0.5) r 10.5, LH2 (275,-0.5) r 10.75. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C, INK = XS.INK, CO = XS.costume, PI = Math.PI, cos = Math.cos, sin = Math.sin, GY = -12.8;
  function far(col, k) { return XS.col.mix(col, '#b8cfe2', k == null ? 0.22 : k); }
  var SPH = [{ id: 'LOX', cx: 210, cy: -0.5, r: 10.5, liq: '#7fb3dd', ri: 9.3, fill: 0.92 }, { id: 'LH2', cx: 275, cy: -0.5, r: 10.75, liq: '#dfe6f6', ri: 9.4, fill: 0.88 }];
  function stairPts(s) { var pts = [[s.cx - s.r - 13, GY]], k; for (k = 160; k >= 92; k -= 17) { var a = k * PI / 180; pts.push([s.cx + (s.r + 0.35) * cos(a), s.cy + (s.r + 0.35) * sin(a)]); } pts.push([s.cx - 1.6, s.cy + s.r]); return pts; }

  SPH.forEach(function (s, si) {
    var cx = s.cx, cy = s.cy, R = s.r;
    S.back({ z: -53.9, name: s.id + ' sphere detail', bbox: [cx - R - 14, GY, cx + R + 8, cy + R + 2], minPx: 6 }, function (g) {
      var i, a;
      // weld seams: latitude rings and meridian gores, clipped to the shell
      g.push(); g.clip(function (c) { c.arc(cx, cy, R - 0.02, 0, PI * 2); });
      g.path(function (c) { for (i = -5; i <= 5; i++) { if (!i) continue; var y = cy + R * sin(i * PI / 12), hw = Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy))); c.moveTo(cx - hw, y); c.lineTo(cx + hw, y); }
        for (i = 1; i < 4; i++) { var ex = R * cos(i * PI / 8); c.moveTo(cx + ex, cy); c.ellipse(cx, cy, ex, R, 0, 0, PI * 2); } }, { stroke: far('#b3ad9e'), lw: 'hair' });
      g.pop();
      // cut-away wedge, lower right: outer shell / perlite in vacuum / inner tank / liquid
      var a0 = -78 * PI / 180, a1 = -12 * PI / 180, ri = s.ri;
      g.path(function (c) { c.moveTo(cx, cy); c.arc(cx, cy, R, a0, a1); c.closePath(); }, { cut: 'insulation', stroke: INK, lw: 'obj' });
      g.path(function (c) { c.moveTo(cx, cy); c.arc(cx, cy, ri, a0, a1); c.closePath(); }, { fill: '#59606c', stroke: INK, lw: 'fine' });
      g.path(function (c) { c.moveTo(cx, cy); c.arc(cx, cy, ri - 0.08, a0, a1); c.closePath(); }, { fill: s.liq });
      g.path(function (c) { c.arc(cx, cy, R, a0, a1); }, { stroke: '#4b5160', lwWorld: 0.06 });
      if (g.px > 12) { var lx = cx + (ri + R) / 2 * cos(-45 * PI / 180), ly = cy + (ri + R) / 2 * sin(-45 * PI / 180);
        g.text('perlite in vacuum', lx + 1.6, ly - 0.6, { size: 0.32, fill: INK, align: 'left', halo: '#f4f3ee', minPx: 6 });
        g.text(s.id === 'LOX' ? 'liquid oxygen −183 °C' : 'liquid hydrogen −253 °C', cx + 3, cy - 3.2, { size: 0.34, fill: INK, halo: '#f4f3ee', minPx: 6 });
        for (i = 0; i < 4; i++) { a = (-70 + i * 18) * PI / 180; g.line(cx + ri * cos(a), cy + ri * sin(a), cx + R * cos(a), cy + R * sin(a), { stroke: '#8d949b', lw: 'hair', dash: [2, 2] }); } }   // inner-tank support rods
      // the stair: a straight flight from the ground, then winding up the shell to the top platform
      var P = stairPts(s);
      g.polyline(P, { stroke: far('#8d949b'), lwWorld: 0.18 }); g.polyline(P.map(function (q) { return [q[0], q[1] + 1.0]; }), { stroke: far('#c4533a'), lw: 'fine' });
      if (g.px > 10) for (i = 0; i < P.length - 1; i++) { var n = Math.max(1, Math.round(XS.dist(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]) / 1.2)), k; for (k = 0; k <= n; k++) { var x = XS.lerp(P[i][0], P[i + 1][0], k / n), y = XS.lerp(P[i][1], P[i + 1][1], k / n); g.line(x, y, x, y + 1.0, { stroke: far('#c4533a'), lw: 'hair' }); } }
      for (i = 1; i < 5; i++) { var px = XS.lerp(P[0][0], P[1][0], i / 5), py = XS.lerp(P[0][1], P[1][1], i / 5); g.rect(px - 0.08, GY, 0.16, py - GY, far('#8d949b')); }   // stair tower posts
      // relief valves and vent stack on the top platform
      g.rect(cx + 0.6, cy + R, 0.5, 0.9, { fill: far('#59606c'), stroke: INK, lw: 'hair' }); g.rect(cx + 1.3, cy + R, 0.4, 0.7, { fill: far('#c4533a'), stroke: INK, lw: 'hair' });
      // valve platform at the foot: grating, two valve wheels, a gauge
      var vx = cx + R * 0.55; g.rect(vx - 2, GY + 1.6, 4.5, 0.12, { fill: far('#59606c'), stroke: INK, lw: 'fine' }); K.railing(g, vx - 2, GY + 1.72, vx + 2.5, GY + 1.72, { h: 1.0, color: far('#e0c040') });
      g.rect(vx - 1.8, GY, 0.12, 1.6, far('#59606c')); g.rect(vx + 2.3, GY, 0.12, 1.6, far('#59606c'));
      [vx - 0.8, vx + 0.9].forEach(function (x) { g.rect(x - 0.15, GY + 0.3, 0.3, 1.3, { fill: far('#9aa3ad'), stroke: INK, lw: 'hair' }); g.circle(x, GY + 2.2, 0.32, { fill: 'none', stroke: C.red, lw: 'fine' }); g.line(x - 0.32, GY + 2.2, x + 0.32, GY + 2.2, { stroke: C.red, lw: 'hair' }); g.line(x, GY + 1.6, x, GY + 2.2, { stroke: INK, lw: 'hair' }); });
      g.circle(vx + 1.8, GY + 2.3, 0.18, { fill: '#f4f3ee', stroke: INK, lw: 'hair' });
      if (si === 0) {   // frost on the LOX transfer line, thickest near the pumps
        var r = XS.rand(9); for (i = 0; i < 40; i++) { var fx = r.range(150, 198), fk = (fx - 150) / 48; g.ellipse(fx, GY + 1.3 + r.range(-0.1, 0.1), 0.25 + 0.5 * fk, 0.22 + 0.18 * fk, { fill: '#f7fbff', alpha: 0.5 + 0.4 * fk }); }
      }
    });
    // a technician on the stair, reading gauges at the top (cleared off the farm for the launch)
    S.walker({ role: s.id === 'LOX' ? 'Propellant technician, LOX farm' : 'Propellant technician, hydrogen farm', costume: CO.technician(300 + si, { top: '#3f5f8f', bottom: '#3f5f8f', garment: 'overalls', garmentColor: '#3f5f8f', hat: 'hardhat', hatColor: '#f4f3ee' }),
      route: stairPts(s), mode: 'pingpong', speed: 0.8, minPx: 3,
      stops: [{ i: 0, dur: 20, pose: 'inspect', note: 'Checking the valve platform' }, { i: stairPts(s).length - 1, dur: 25, pose: 'write', note: 'Logging the tank pressure and the relief-valve setting' }],
      note: s.id === 'LOX' ? 'Climbs the 21 m sphere twice a shift; the stair rail is cold enough to frost a glove.' : 'Walks the hydrogen sphere: no pumps here, the vaporiser pushes the liquid out by its own boil-off.',
      hidden: function (t, S) { var p = X.ph(S); return p.run && p.a > 9 && p.a < 116; } });
  });

  // LOX pump house: two pumps with their motors' cooling fans turning while tanking (always idling slowly otherwise)
  S.mid({ z: 2, name: 'LOX pumps running', bbox: [192, GY, 198, GY + 4], minPx: 8 }, function (g, t) {
    var run = S.actionRunning('fill'), sp = run ? 9 : 1.2, i;
    [193.6, 196.4].forEach(function (x, k) {
      g.rect(x - 0.6, GY, 1.2, 0.25, { fill: '#59606c' }); g.rrect(x - 0.45, GY + 0.25, 0.9, 1.1, 0.15, { fill: '#3f7fc4', stroke: INK, lw: 'fine' });
      g.circle(x, GY + 1.75, 0.38, { fill: '#2b2d33', stroke: INK, lw: 'hair' });
      for (i = 0; i < 3; i++) { var a = t * sp + k + i * 2.094; g.line(x, GY + 1.75, x + 0.34 * cos(a), GY + 1.75 + 0.34 * sin(a), { stroke: '#b9bec3', lw: 'fine' }); }
      if (run) g.circle(x + 0.5, GY + 1.25, 0.08, { fill: '#50d050' });
    });
  });
  // fog rolling off the hydrogen vaporiser's finned tubes
  S.emitter({ kind: 'steam', x: 257, y: GY + 3.1, box: [2.6, 0.2], rate: 3, life: 5, size: 0.5, grow: 0.7, vel: [-0.2, -0.05], wind: -0.6, alpha: 0.4, minPx: 6, name: 'vaporiser fog' });
});
