/* BURJ part — lifts. 14 cars that show the zoning (no lift runs the full height). Closed-form timetables
   (G.timetable: trapezoid speed profile, 1 m/s²), machine + sheave above each shaft, 8 ropes, counterweight running
   opposite, travelling cable. G.LIFT[id] = {st(t) → {y,door,v}, frame, x, w, h} for stories and actions. */
XS.part('burj', function (S) {
  var G = XS.sc_burj, K = XS.kit, P = G.P, Y = G.Y, INK = XS.INK, C = XS.costume, SH = G.SH;
  G.LIFT = {};
  /* the express ride (action 'ride'): 8 s boarding, 55.2 s travel over 452 m, doors at the top */
  G.rideState = function (at, out) {
    out.v = 0;
    if (at < 8) { out.y = G.CON; out.door = at < 5 ? 1 : 1 - (at - 5) / 3; }
    else if (at < 63.2) { var s = G.legPos(452, 10, 1, at - 8); out.y = G.CON + s; out.v = (G.legPos(452, 10, 1, at - 7.9) - s) * 10; out.door = 0; }
    else { out.y = 447.0; out.door = XS.clamp((at - 63.6) / 2.5, 0, 1); }
    return out;
  };
  var paxCos = []; for (var i = 0; i < 40; i++) paxCos.push(XS.costume.mix(['tourist', 'tourist', 'office', 'gulfMan', 'gulfWoman', 'child', 'commuter'], 900 + i));
  function cabin(g, x0, y, w, h, door, L, seed) {
    var px = g.px, col = L.pale ? '#b8c0c6' : (L.col || '#dfe3e5');
    g.rect(x0, y - 0.12, w, h + 0.24, { fill: col, stroke: L.pale ? '#7d8790' : INK, lw: L.pale ? 'hair' : 'fine' });
    if (px < 3.5 || L.pale) return;
    g.rect(x0 + 0.12, y, w - 0.24, h - 0.1, L.inner || '#f3ead6');
    if (px > 5 && L.pax) for (var i = 0; i < L.pax; i++) { var hx = XS.hash(seed, i); if (hx < 0.25) continue; K.person(g, x0 + 0.35 + (w - 0.7) * (i + 0.5) / L.pax, y, { costume: L.staff ? L.staff : paxCos[(seed * 7 + i * 3) % 40], pose: L.riding && hx > 0.7 ? 'pointUp' : 'stand', facing: i % 2 ? 1 : -1, seed: seed * 10 + i }); }
    if (L.cargo && px > 5) K.crate(g, x0 + 0.3, y, 0.9, 0.8);
    /* doors: two leaves sliding apart, seen from the shaft side as translucent stainless */
    var dw = (w - 0.24) / 2 * (1 - door); if (dw > 0.03) { g.rect(x0 + 0.12, y, dw, h - 0.3, { fill: '#cfd5d8', stroke: INK, lw: 'hair', alpha: 0.55 }); g.rect(x0 + w - 0.12 - dw, y, dw, h - 0.3, { fill: '#cfd5d8', stroke: INK, lw: 'hair', alpha: 0.55 }); }
    if (px > 9) g.rect(x0 + 0.12, y + h - 0.3, w - 0.24, 0.2, L.riding ? '#3d6fd0' : '#fff3c4');
  }
  function addLift(L) {
    var sh = SH[L.sh], w = L.w || 2.2, h = L.h || 2.5, x0 = (L.x !== undefined ? L.x : (sh[0] + sh[1]) / 2 - 0.2) - w / 2 + (L.pale ? 0.35 : 0), cx = x0 + w / 2;
    var tt = G.timetable(L.stops, L.v, 1.0, L.dwell || 9, L.off || 0), lo = Math.min.apply(null, L.stops), hi = Math.max.apply(null, L.stops), top = L.top || hi + 6, tmp = { y: 0, door: 0, v: 0 };
    var st = L.id === 'OBS-1' ? function (t) { if (S.actionRunning('ride')) return G.rideState(S.actionTime('ride'), tmp); return tt(t); } : tt;
    var carH = L.double ? h + 5.05 : h, shx1 = L.x !== undefined ? L.x + w / 2 + 0.6 : sh[1];
    L.st = st; L.x = cx; L.w = w; L.h = h; L.lo = lo; L.hi = hi; L.topY = top;
    L.frame = S.frame(function (t) { return [cx, st(t).y]; }, { bbox: [x0 - 1, lo - 1, x0 + w + 1, hi + carH + 2] });
    G.LIFT[L.id] = L;
    S.mid({ z: L.pale ? 8 : 12, name: 'lift ' + L.id, bbox: [x0 - 0.3, lo - 3.5, shx1 + 0.2, top + 3], minPx: L.pale ? 2 : 0.9 }, function (g, t) {
      var s = st(t), y = s.y, px = g.px, ang = -y / 0.8, cwx = shx1 - 0.55, ycw = lo + hi - y + (top - hi - carH) * 0.3;
      if (px < 2.2) { g.rect(x0, y, w, carH, L.pale ? '#aab3ba' : '#f1f3f4'); return; }
      /* ropes: car → sheave → counterweight; always taut */
      if (!L.rack) {
        g.line(cx - 0.25, y + carH, cx - 0.25, top + 0.9, { stroke: '#30363f', lw: 'hair' }); g.line(cwx + 0.2, ycw + 3, cwx + 0.2, top + 0.9, { stroke: '#30363f', lw: 'hair' });
        if (px > 14) for (var k = 1; k < 4; k++) g.line(cx - 0.25 + k * 0.05, y + carH, cx - 0.25 + k * 0.05, top + 0.9, { stroke: '#30363f', lw: 'hair' });
        if (g.vis(cwx - 0.2, ycw, cwx + 0.6, ycw + 3)) { g.rect(cwx, ycw, 0.42, 3, { fill: '#3b424c', stroke: INK, lw: 'hair' }); if (px > 12) for (k = 1; k < 8; k++) g.line(cwx, ycw + k * 0.37, cwx + 0.42, ycw + k * 0.37, { stroke: '#59616d', lw: 'hair' }); }
        if (px > 4 && !L.pale && g.vis(x0, top - 1, shx1, top + 3)) {             // machine: gearless motor, grooved sheave, deflector, controller
          g.rect(x0 - 0.1, top - 0.25, shx1 - x0 + 0.1, 0.25, { fill: '#59616d', stroke: INK, lw: 'hair' });
          K.pulley(g, cx + 0.45, top + 0.95, 0.75, ang, { color: '#c8372d' }); g.rect(cx - 0.9, top, 0.9, 1.5, { fill: '#3d5a80', stroke: INK, lw: 'fine' });
          if (px > 9) { g.rect(cx + 0.3, top, 0.3, 0.3, '#59616d'); g.circle(cwx + 0.2, top + 0.45, 0.28, { fill: '#8d969c', stroke: INK, lw: 'hair' }); }
        }
        if (px > 6) g.quad(cx + 0.5, y, cx + 0.8, y - 3 - (y - lo) * 0.5, cwx - 0.15, (y + lo) / 2 + 2, { stroke: '#22252c', lw: 'hair' });       // travelling cable loop
      } else { g.line(cx + w / 2 + 0.12, lo, cx + w / 2 + 0.12, hi + h + 1, { stroke: '#30363f', lw: 'fine', dash: [2, 2] }); }
      if (!g.vis(x0, y - 1, x0 + w, y + carH + 1)) return;
      var seed = Math.floor((t + (L.off || 0)) / 40) + L.id.length * 5;
      cabin(g, x0, y, w, h, s.door, L, seed);
      if (L.double) { cabin(g, x0, y + 5.05, w, h, s.door, L, seed + 3); g.rect(x0 + 0.2, y + h + 0.12, w - 0.4, 5.05 - h - 0.24, { fill: '#8d969c', stroke: INK, lw: 'hair' }); if (px > 8) { g.line(x0 + 0.2, y + h + 0.12, x0 + w - 0.2, y + 4.93, { stroke: INK, lw: 'hair' }); g.line(x0 + w - 0.2, y + h + 0.12, x0 + 0.2, y + 4.93, { stroke: INK, lw: 'hair' }); } }
      if (px > 7) { g.rect(x0 - 0.1, y + carH + 0.12, w + 0.2, 0.16, { fill: '#59616d', stroke: INK, lw: 'hair' }); g.rect(x0 - 0.16, y + 0.4, 0.14, 0.3, '#22252c'); g.rect(x0 + w + 0.02, y + 0.4, 0.14, 0.3, '#22252c'); }
    });
  }
  var staffSvc = C.technician ? C.technician(4) : 'technician';
  [
    { id: 'OBS-1', sh: 'obs', stops: [G.CON, 447.0], v: 10, dwell: 25, double: true, pax: 3, top: 462.2, inner: '#2c3350', riding: true, off: 12 },
    { id: 'OBS-2', sh: 'obs', stops: [G.CON, 447.0], v: 10, dwell: 25, double: true, pale: true, top: 462.2, off: 52 },
    { id: 'SVC', sh: 'svc', stops: [G.B1, Y[1], Y[41], Y[74], Y[110], Y[138], Y[64], Y[17]], v: 9, dwell: 10, w: 2.4, h: 3.0, pax: 2, staff: staffSvc, cargo: true, top: 519.3, inner: '#c9cfd3' },
    { id: 'SHU-43', sh: 'shu', stops: [0, Y[43]], v: 7, dwell: 14, pax: 3, top: Y[45], off: 5 },
    { id: 'SHU-76', sh: 'shu', stops: [0, Y[76]], v: 7, dwell: 14, pale: true, top: Y[78], off: 31 },
    { id: 'H-LOW', sh: 'loc', stops: [G.CON, 0, Y[3], Y[6], Y[39], Y[8], Y[1]], v: 4, pax: 2, top: Y[42] - 0.5, inner: '#a5855a' },
    { id: 'R-LOW', sh: 'loc2', stops: [0, Y[12], Y[21], Y[30], Y[37], Y[26], Y[15]], v: 4, pax: 2, top: Y[42] - 0.5, off: 17 },
    { id: 'R-MID-A', sh: 'loc', stops: [Y[43], Y[50], Y[61], Y[72], Y[57]], v: 3.5, pax: 2, top: Y[75] - 0.5 },
    { id: 'R-MID-B', sh: 'loc2', stops: [Y[43], Y[47], Y[66], Y[54]], v: 3.5, pax: 3, top: Y[75] - 0.5, off: 23 },
    { id: 'R-HIGH-A', sh: 'loc', stops: [Y[76], Y[83], Y[96], Y[108], Y[90]], v: 3.5, pax: 2, top: Y[111] - 0.5, off: 9 },
    { id: 'R-HIGH-B', sh: 'loc2', stops: [Y[76], Y[79], Y[101], Y[87]], v: 3.5, pax: 2, top: Y[111] - 0.5, off: 40 },
    { id: 'C-LOW', sh: 'loc', stops: [Y[123], Y[117], Y[112], Y[120]], v: 2.5, pax: 3, top: Y[125] + 0.3, off: 3 },
    { id: 'C-HIGH', sh: 'loc2', stops: [Y[123], Y[130], Y[141], Y[148], Y[154], Y[135]], v: 4, pax: 2, top: Y[155] + 0.4 - 0.5 },
    { id: 'SVC-UP', sh: 'svc', stops: [Y[141], Y[156], Y[150]], v: 2.5, w: 1.8, h: 2.3, pax: 1, staff: staffSvc, top: Y[156] + 3.4 },
    { id: 'SPIRE', sh: 'loc', x: 3.3, stops: [Y[160], 636.9 - 2.4 + 2.4], v: 1, w: 1.2, h: 2.2, rack: true, pax: 0, dwell: 30, top: 640 }
  ].forEach(addLift);
  /* stacked local lifts share a hoistway: each zone's machine sits on its own machine-room slab, with the next zone's
     pit above it. Cut slab (front) + stencil (back) so the machine no longer floats in an open shaft. */
  var STACK = [['loc', 'H-LOW', 'R-MID-A'], ['loc', 'R-MID-A', 'R-HIGH-A'], ['loc', 'R-HIGH-A', 'C-LOW'], ['loc2', 'R-LOW', 'R-MID-B'], ['loc2', 'R-MID-B', 'R-HIGH-B'], ['loc2', 'R-HIGH-B', 'C-HIGH']];
  STACK.forEach(function (q) {
    var L = G.LIFT[q[1]], U = G.LIFT[q[2]]; if (!L || !U) return; var a = SH[q[0]][0], b = SH[q[0]][1], ys = L.topY + 2.35;
    S.front({ z: 1, name: 'machine slab ' + q[1], bbox: [a - 0.1, ys - 0.1, b + 0.1, ys + 0.5], minPx: 3 }, function (g) { g.rect(a, ys, b - a, 0.35, { cut: 'concrete', lw: 'fine' }); });
    S.back({ z: -27, name: 'machine room ' + q[1], bbox: [a, L.topY - 0.3, b, ys + 3], minPx: 8 }, function (g) {
      g.rect(a + 0.1, L.topY - 0.25, b - a - 0.2, ys - L.topY + 0.25, { fill: '#c9cdd0', alpha: 0.55 });
      g.text('MACHINE ROOM · ' + q[1], (a + b) / 2, ys - 0.25, { size: 0.16, fill: '#3a424c', font: 'mono', fit: b - a - 0.3, minPx: 5 });
      g.text('▲ SHAFT CONTINUES: ' + q[2], (a + b) / 2, ys + 0.6, { size: 0.15, fill: '#e3c62f', font: 'mono', fit: b - a - 0.3, minPx: 5 });
    });
  });
  /* machine rooms that the hotspots point at: the OBS machine room in the core at L126–127, the SVC head at L139 */
  S.back({ z: -28, name: 'machine rooms', bbox: [-8, 460, 1, 524], minPx: 3 }, function (g) {
    G.box(g, -7.6, 460.2, 0.8, 468.5, '#c9cdd0'); g.rect(-7.6, 460.2, 8.4, 0.1, '#8d969c'); G.box(g, -7.6, 518.3, -4.8, 523.5, '#c9cdd0');
    if (g.px > 6) { K.rack(g, -7.3, 460.3, 1.6, 2.1, { seed: 3 }); K.rack(g, -1.2, 460.3, 1.6, 2.1, { seed: 5 }); K.ibeam(g, -7.4, 467.6, 0.6, 467.6, 0.3, { color: '#e3c62f' }); g.text('OBS MACHINE ROOM', -3.4, 466.6, { size: 0.3, fill: '#59616d', font: 'mono', minPx: 6, fit: 2.5 }); }
  });
  S.person({ name: 'Farid Haddad', role: 'Lift engineer', note: 'Plugged into the controller of the busiest lift in the building: two decks, 10 m/s.', costume: C.technician(21, { top: '#8d969c', hat: 'none' }), at: [-6.2, 460.3], facing: -1, pose: 'inspect', prop: 'tablet' });
});
