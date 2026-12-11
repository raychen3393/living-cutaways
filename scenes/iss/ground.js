/* ISS part — ground segment: nine framed control-room insets along the bottom of the sheet (dossier §3 "Ground-segment
   insets", §5.6, S13, S14).  Floor y −80, ceiling y −74.6, title strip y −65…−63.  Rooms static (BACK), screens and
   people dynamic.  Oblique rule: a console row runs into the page, each further seat +0.35 m x, +0.28 m y. */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, C = XS.costume, TAU = XS.TAU, sin = Math.sin, cos = Math.cos;
  var FL = -80, CE = -74.6, DX = 0.35, DY = 0.28;
  var GR = G.ground = {
    FL: FL, CE: CE,
    insets: [
      { id: 'G1', x0: -66, x1: -36, title: 'G1  HOUSTON — STATION FLIGHT CONTROL', sky: '#9fc6e6', wall: '#d9d4c6', land: '#8c9a6a' },
      { id: 'G2', x0: -30, x1: -10, title: 'G2  CAPSULE CONTROL — CALIFORNIA', sky: '#b9d6ea', wall: '#e4e6ea', land: '#b9a37a' },
      { id: 'G3', x0: -4, x1: 16, title: 'G3  PAYLOAD OPERATIONS — ALABAMA', sky: '#a9cbe4', wall: '#d6dbe0', land: '#7f9a5a' },
      { id: 'G4', x0: 22, x1: 36, title: 'G4  ROBOTICS — QUEBEC', sky: '#c6d6e4', wall: '#dcd6ce', land: '#eef2f4' },
      { id: 'G5', x0: 42, x1: 62, title: 'G5  A SCHOOL HALL, ANYWHERE', sky: '#a6d0ee', wall: '#f0e2b8', land: '#7fa85a' },
      { id: 'G6', x0: 68, x1: 88, title: 'G6  EUROPEAN CONTROL — NEAR MUNICH', sky: '#b4cfe6', wall: '#e2e2dc', land: '#6f8f5a' },
      { id: 'G7', x0: 94, x1: 128, title: 'G7  RUSSIAN MISSION CONTROL — MOSCOW REGION', sky: '#b9c2cc', wall: '#d8cfb8', land: '#7a8a6a', ceil: -71 },
      { id: 'G8', x0: 134, x1: 154, title: 'G8  JAPANESE CONTROL — TSUKUBA', sky: '#2a3460', wall: '#e6e8ec', land: '#3a4a3a' },
      { id: 'G9', x0: 160, x1: 190, title: 'G9  RELAY GROUND TERMINAL — NEW MEXICO DESERT', sky: '#9ccbee', wall: '#e8dcc2', land: '#d9b98a', outdoor: true }
    ]
  };
  GR.byId = {}; GR.insets.forEach(function (q) { GR.byId[q.id] = q; });
  /* B5 school contact and the morning conference (dossier 5.3 / S14) */
  GR.contact = function (S) { var d = G.tday(S); return d >= 360 && d < 445; };
  GR.conference = function (S) { var d = G.tday(S); return d >= 48 && d < 66; };   // Daily Planning Conference, everyone at breakfast
  function R(g, x, y, w, h, f, lw) { g.rect(x, y, w, h, { fill: f, stroke: INK, lw: lw || 'fine' }); }

  /* the rest of the building beyond the cut, above the room: storeys of windows, roofs, trees */
  var UP = { G1: [2, '#c9c2b0'], G2: ['shed', '#d6d8dc'], G3: [1, '#cfc8b8'], G4: [2, '#b9a68a'], G5: ['pitch', '#c98a6a'], G6: [2, '#e0ddd2'], G7: [1, '#c8b89a'], G8: [2, '#c9ccd2'] };
  function upper(g, q, y0) {
    var u = UP[q.id], x0 = q.x0 + 1.5, x1 = q.x1 - 1.5, w = x1 - x0, i, j, r = XS.rand(q.x0 * 7 + 3), night = q.id === 'G8';
    if (!u) return;
    if (u[0] === 'shed') { for (i = 0; i < 4; i++) g.poly([x0 + i * w / 4, y0, x0 + i * w / 4, y0 + 4.2, x0 + (i + 1) * w / 4, y0 + 2.6, x0 + (i + 1) * w / 4, y0], { fill: u[1], stroke: INK, lw: 'fine' }); if (g.px > 6) for (i = 0; i < 4; i++) g.line(x0 + i * w / 4 + 0.2, y0 + 3.9, x0 + i * w / 4 + 0.2, y0 + 2.8, { stroke: '#9fd0ee', lw: 'obj' }); }
    else if (u[0] === 'pitch') { g.poly([x0 - 0.5, y0, x0 + w / 2, y0 + 4.5, x1 + 0.5, y0], { fill: u[1], stroke: INK, lw: 'fine' }); if (g.px > 8) for (i = 1; i < 8; i++) g.line(x0 - 0.5 + i * 0.35 * 3, y0 + i * 0.03, x0 - 0.5 + i * 1.05, y0 + 0.02, { stroke: '#a86a4a', lw: 'hair' }); g.rect(x0 + w * 0.7, y0 + 1.8, 0.9, 2.6, { fill: '#a85a3a', stroke: INK, lw: 'fine' }); }
    else { var n = u[0], sh = 3.6; g.rect(x0, y0, w, n * sh, { fill: XS.col.mix(u[1], q.sky, 0.25), stroke: INK, lw: 'fine' }); g.rect(x0 - 0.3, y0 + n * sh, w + 0.6, 0.35, { fill: XS.col.shade(u[1], -0.2), stroke: INK, lw: 'hair' });
      if (g.px > 3) for (j = 0; j < n; j++) for (i = 0; i < Math.floor(w / 1.8); i++) { var lit = night ? r() < 0.7 : r() < 0.15; g.rect(x0 + 0.5 + i * 1.8, y0 + j * sh + 1.0, 1.1, 1.6, { fill: lit ? '#f6dc8a' : XS.col.mix('#5a6a80', q.sky, 0.35), stroke: INK, lw: 'hair' }); }
      g.shade(x0 + w - 1.2, y0, 1.2, n * sh, 0.12); }
    // trees in front of the facade
    if (g.px > 3) for (i = 0; i < 3; i++) { var tx = x0 + w * (0.15 + 0.35 * i) + r() * 2; K.tree(g, tx, y0, 3.2 + r() * 2.5, { type: q.id === 'G4' || q.id === 'G7' ? 'conifer' : 'round', seed: q.x0 + i }); }
    if (night && g.px > 3) for (i = 0; i < 12; i++) g.circle(q.x0 + r() * (q.x1 - q.x0), -66 - r() * 3, 0.05, { fill: '#fff' });
  }
  /* ---------------- frames, sky, building section ---------------- */
  GR.insets.forEach(function (q) {
    var ce = q.ceil || CE;
    S.back({ z: -30, name: q.id + ' frame', bbox: [q.x0 - 0.4, -82.4, q.x1 + 0.4, -62.6] }, function (g) {
      g.rect(q.x0, -82, q.x1 - q.x0, 19, { fill: q.sky });
      // distant landscape band
      var r = XS.rand(q.x0 * 3 + 11), pts = [q.x0, -76], x;
      for (x = q.x0; x <= q.x1; x += 1.5) pts.push(x, -75.2 + r() * 1.6 + (q.id === 'G6' ? 2.2 * sin((x - q.x0) * 0.35) + 1.6 : 0));
      pts.push(q.x1, -76); g.poly(pts, { fill: XS.col.mix(q.land, q.sky, 0.45) });
      if (!q.outdoor) {
        // cut building: earth below, floor slab, walls, roof slab
        g.rect(q.x0, -82, q.x1 - q.x0, 1.6, { cut: 'earth' });
        g.rect(q.x0 + 0.5, FL - 0.4, q.x1 - q.x0 - 1, ce - FL + 0.4, { fill: q.wall });
        K.room(g, q.x0 + 0.5, FL, q.x1 - q.x0 - 1, ce - FL, { wall: q.wall, floor: '#8a8f9a', floorH: 0.1, ceil: 0.5, skirt: false });
        g.rect(q.x0 + 0.5, ce, q.x1 - q.x0 - 1, 0.45, { cut: 'concrete' });
        g.rect(q.x0, FL - 0.4, 0.5, ce - FL + 0.85, { cut: 'concrete' }); g.rect(q.x1 - 0.5, FL - 0.4, 0.5, ce - FL + 0.85, { cut: 'concrete' });
        g.rect(q.x0 + 0.5, FL - 0.4, q.x1 - q.x0 - 1, 0.4, { cut: 'concrete' });
        // floor plane receding into the page (the oblique rows stand on it)
        g.rect(q.x0 + 0.5, FL, q.x1 - q.x0 - 1, 1.5, { fill: XS.col.mix('#8a8f9a', q.wall, 0.55) }); g.line(q.x0 + 0.5, FL + 1.5, q.x1 - 0.5, FL + 1.5, { stroke: INK, lw: 'hair', alpha: 0.5 });
        if (g.px > 10) for (x = q.x0 + 1.5; x < q.x1 - 0.5; x += 1.2) g.line(x, FL, x + 1.9, FL + 1.5, { stroke: '#7a7f8a', lw: 'hair', alpha: 0.35 });
        upper(g, q, ce + 0.45);
        // roof plant
        if (g.px > 4) { R(g, q.x1 - 5, ce + 0.45, 2.2, 0.9, '#c9ccd2'); R(g, q.x0 + 2, ce + 0.45, 1.2, 0.6, '#b9bcc4'); if (g.px > 10) K.fan(g, q.x1 - 3.9, ce + 0.9, 0.35, 0.3, { blades: 4 }); }
        // ceiling lights
        if (g.px > 8) for (x = q.x0 + 2; x < q.x1 - 1.5; x += 2.6) g.rect(x, ce - 0.08, 1.2, 0.08, { fill: '#fffbe0', stroke: INK, lw: 'hair' });
      } else {
        g.rect(q.x0, -82, q.x1 - q.x0, 2, { cut: 'sand' });
      }
      // title strip
      g.rect(q.x0, -65, q.x1 - q.x0, 2, { fill: '#121a33' });
      g.text(q.title, q.x0 + 0.7, -64, { size: 0.62, fill: '#dfe6f5', font: 'display', spacing: 0.08, minPx: 4, align: 'left', fit: q.x1 - q.x0 - 1.4 });
      g.rect(q.x0, -82, q.x1 - q.x0, 19, { stroke: P.sheet, lw: 'fine' });
    });
  });

  /* ---------------- shared furniture ---------------- */
  /* a console seat seen side-on: desk to the person's front (facing -1 = toward the front wall on the left) */
  function seat(g, x, y, f, mon, seed, lighter) {
    var dx = f < 0 ? -1 : 1;
    K.chair(g, x, y, { type: 'office', facing: f });
    var dX = x + dx * 0.55, w = 0.9, x0 = dx > 0 ? dX : dX - w;
    R(g, x0, y + 0.72, w, 0.06, lighter ? '#a9aab0' : '#8a8478'); R(g, x0 + (dx > 0 ? w - 0.08 : 0), y, 0.08, 0.72, '#6a6f7a');
    var n = mon || 2, i; for (i = 0; i < n; i++) { var mx = x0 + 0.08 + i * (w - 0.2) / Math.max(1, n - 1) * (n > 1 ? 1 : 0) + (n === 1 ? w / 2 - 0.2 : 0); R(g, mx - 0.02, y + 0.78, 0.04, 0.12, '#3a3f4f', 'hair'); K.screen(g, mx - 0.2, y + 0.9, 0.4, 0.3, { seed: seed + i, kind: ['lines', 'graph', 'text', 'map'][(seed + i) % 4] }); }
    if (g.px > 40) { g.rect(x0 + w * 0.5 - 0.04, y + 0.78, 0.08, 0.1, { fill: '#f4f1e8', stroke: INK, lw: 'hair' }); }
  }
  /* oblique row of seats: n deep, starting at (x,y) */
  function rowStatic(g, x, n, f, mon, seed) { for (var k = n - 1; k >= 0; k--) seat(g, x + k * DX, FL + k * DY, f, mon, seed + k * 3, k > 0); }
  /* people builder that keeps z ordering: deeper = lower z */
  function sitRow(x, n, f, cos_, o) {
    o = o || {}; var k, ps = [];
    for (k = 0; k < n; k++) {
      (function (k) {
        var stand = o.stand && o.stand(k);
        ps.push(S.person({ costume: typeof cos_ === 'function' ? cos_(k) : cos_, role: o.role ? (typeof o.role === 'function' ? o.role(k) : o.role) : 'Flight controller',
          note: o.note ? (typeof o.note === 'function' ? o.note(k) : o.note) : 'Watching the telemetry on the console',
          at: [x + k * DX, FL + k * DY], facing: f, z: 48 - k, minPx: 3,
          pose: o.pose ? o.pose(k) : (stand ? 'stand' : function (t) { var c = (t * 0.07 + k * 0.37 + x) % 1; return c < 0.55 ? 'sit+type' : c < 0.75 ? 'sit' : c < 0.9 ? 'sit+read' : 'sit+drink'; }) }));
      })(k);
    }
    return ps;
  }
  /* big wall screen on the far wall (dynamic content): kind 'track' world map with ground track and station dot */
  function trackMap(g, x, y, w, h, S) {
    g.rect(x, y, w, h, { fill: '#0e2340', stroke: INK, lw: 'fine' }); if (w * g.px < 20) return;
    g.push(); g.clipRect(x, y, w, h);
    var r = XS.rand(5), i, j;
    if (G.landPolys && w * g.px > 60) { var cc = g.ctx; cc.beginPath(); G.landPolys.forEach(function (f) { if (f.c === 'i' && f.l1 - f.l0 < 30) return; for (var k = 0; k < f.p.length; k += 2) { var mx = x + w * (f.p[k] + 180) / 360, my = y + h * (Math.max(-75, Math.min(75, f.p[k + 1])) + 75) / 150; cc[k ? 'lineTo' : 'moveTo'](mx, my); } cc.closePath(); }); g.paint({ fill: '#3a6a4a', stroke: '#5f8a6a', lw: 'hair' }); }
    else for (i = 0; i < 7; i++) g.ellipse(x + w * (0.08 + i * 0.14 + r() * 0.05), y + h * (0.3 + r() * 0.4), w * (0.04 + r() * 0.05), h * (0.08 + r() * 0.14), { fill: '#3a6a4a' });
    var ph = G.phi(S), sh = x + w * ((0.55 - ph) % 1 + 1) % 1;   // night shadow band
    g.rect(sh, y, w * 0.45, h, { fill: '#000', alpha: 0.35 }); g.rect(sh - w, y, w * 0.45, h, { fill: '#000', alpha: 0.35 });
    var c = g.ctx; for (j = 0; j < 3; j++) { c.beginPath(); for (i = 0; i <= 40; i++) { var u = i / 40, xx = x + w * u, yy = y + h * (0.5 + 0.38 * sin(TAU * (u * 1.0 + j * 0.25) - ph * TAU * 0.25)); c[i ? 'lineTo' : 'moveTo'](xx, yy); } g.paint({ stroke: j ? '#f0c64a' : '#ffffff', lw: j ? 'hair' : 'fine', alpha: j ? 0.5 : 0.9 }); }
    var ux = (ph * 1.0) % 1, sx = x + w * ux, sy = y + h * (0.5 + 0.38 * sin(TAU * ux - ph * TAU * 0.25));
    g.circle(sx, sy, Math.max(0.06, h * 0.04), { fill: '#ffd36a', stroke: INK, lw: 'hair' });
    g.pop();
  }
  GR.trackMap = trackMap;
  function camView(g, x, y, w, h, S, seed) {   // live camera: Earth limb from the station
    g.rect(x, y, w, h, { fill: G.night(S) > 0.5 ? '#0a1030' : '#1f4f86', stroke: INK, lw: 'fine' }); if (w * g.px < 20) return;
    g.push(); g.clipRect(x, y, w, h); g.rect(x, y + h * 0.62, w, h * 0.38, { fill: '#0b1020' }); g.line(x, y + h * 0.62, x + w, y + h * 0.62, { stroke: '#9fd0ee', lw: 'fine' });
    var u = (S.t * 0.05 + seed) % 1; for (var i = 0; i < 4; i++) { var cx = x + w * ((u + i * 0.27) % 1); g.ellipse(cx, y + h * (0.25 + 0.08 * i), w * 0.08, h * 0.05, { fill: '#f4f4ef', alpha: 0.8 }); }
    g.pop();
  }

  /* ======================= G1 Houston (x −66…−36) ======================= */
  var CS = ['FLIGHT', 'CAPCOM', 'ADCO', 'ETHOS', 'SPARTAN', 'CRONUS', 'ROBO', 'EVA', 'SURGEON', 'OSO', 'ISO', 'PLUTO', 'VVO', 'TOPO', 'GC', 'PAO'];
  var G1rows = [-62, -58.6, -55.2, -51.8];   // four tiered rows, three consoles deep (round 2: was 5x5 and piled up)
  S.back({ z: -20, name: 'G1 houston', bbox: [-66, -81, -36, -74] }, function (g) {
    // tiered floor steps for the rows
    G1rows.forEach(function (x, i) { if (i) g.rect(x - 1.3, FL, 2.6, 0.12 * i, { fill: '#7a7f8a' }); });
    G1rows.forEach(function (x, i) { rowStatic(g, x, 3, -1, 3, 10 + i * 17); });
    // plaques
    if (g.px > 30) G1rows.forEach(function (x, i) { for (var k = 0; k < 3; k++) { var s = CS[(i * 3 + k) % CS.length]; g.rect(x - 1.0 + k * DX, FL + 0.82 + k * DY, 0.36, 0.07, { fill: '#2c3040' }); g.text(s, x - 0.82 + k * DX, FL + 0.855 + k * DY, { size: 0.045, fill: '#f0c64a', minPx: 5 }); } });
    // flight director's raised desk
    g.rect(-49.4, FL, 2.8, 0.45, { fill: '#7a7f8a', stroke: INK, lw: 'fine' }); seat(g, -47.6, FL + 0.45, -1, 3, 91, false);
    if (g.px > 40) { g.rect(-49.0, FL + 1.25, 0.06, 0.25, { fill: '#555' }); g.rect(-49.0, FL + 1.42, 0.2, 0.12, { fill: '#c8332b' }); g.rect(-49, FL + 1.48, 0.1, 0.06, { fill: '#3d6fb0' }); }   // little flag
    if (g.px > 40) { g.circle(-55.3, FL + 1.0, 0.07, { fill: '#c98a3a', stroke: INK, lw: 'hair' }); g.circle(-55.3, FL + 1.1, 0.05, { fill: '#c98a3a', stroke: INK, lw: 'hair' }); }  // plush toy
    // coffee machine
    R(g, -46.9, FL, 0.7, 1.5, '#4a4f5f'); if (g.px > 20) { R(g, -46.8, FL + 0.9, 0.5, 0.4, '#2c3040'); g.circle(-46.55, FL + 1.1, 0.06, { fill: '#e85a4a' }); }
    // glass wall and gallery
    g.rect(-45.1, FL, 0.2, CE - FL, { fill: '#9fd0ee', alpha: 0.5 }); g.line(-45, FL, -45, CE, { stroke: INK, lw: 'fine' }); g.line(-44.9, FL + 1, -44.9, CE - 0.4, { stroke: '#fff', lw: 'hair', alpha: 0.7 });
    [0, 1, 2].forEach(function (i) { R(g, -44.6 + i * 2.6, FL, 2.6 * (3 - i) + 0.8, 0.45 * (i + 1), '#8a8478'); });
    K.door(g, -38.4, FL + 1.35, 1.0, 2.1, { type: 'panel', color: '#8a7058' });
    // front wall screen frames (contents dynamic)
    g.rect(-65.3, FL + 1.6, 0.25, 3.0, { fill: '#2c3040' });
  });
  S.mid({ z: 10, name: 'G1 screens', bbox: [-65.5, -78.6, -48, -75], minPx: 3 }, function (g) {
    trackMap(g, -65.0, FL + 1.8, 6.0, 2.5, S); camView(g, -58.6, FL + 2.4, 3.6, 1.9, S, 0.3);
    g.rect(-54.6, FL + 2.4, 4.4, 1.9, { fill: '#1f2c3c', stroke: INK, lw: 'fine' });
    if (g.px > 10) { var d = G.tday(S) / 720; for (var i = 0; i < 8; i++) g.rect(-54.4 + i * 0.52, FL + 2.6 + (i % 3) * 0.5, 0.48, 0.32, { fill: ['#3d6fb0', '#5ad07a', '#f0c64a', '#c98a3a'][i % 4], alpha: 0.85 }); g.line(-54.4 + d * 4.0, FL + 2.45, -54.4 + d * 4.0, FL + 4.2, { stroke: '#e85a4a', lw: 'fine' }); }
    var alt = S.state.alt; if (g.px > 14) g.text('ALT ' + alt.toFixed(1) + ' km', -52.4, FL + 4.5, { size: 0.22, fill: '#ffd36a', font: 'mono', minPx: 5, halo: '#1f2c3c' });
  });
  // controllers: 5 rows x 5 (one empty -> 24) + FD + 1 at coffee = 26
  var houston = [];
  G1rows.forEach(function (x, i) {
    houston = houston.concat(sitRow(x, 3, -1, function (k) { return (i + k) % 3 === 1 ? C.office(i * 7 + k + 60, { hat: 'headset', garment: 'none' }) : C.flightController(i * 7 + k); }, {
      role: function (k) { return CS[(i * 3 + k) % CS.length] + ' controller'; },
      note: function (k) { return ['Watching the ' + CS[(i * 3 + k) % CS.length] + ' displays', 'Listening on the voice loops', 'Typing up a console log'][k % 3]; },
      pose: function (k) { return function (t, S) { if (S.actionRunning('rotation') && S.actionTime('rotation') > 115 && S.actionTime('rotation') < 125) return 'clap'; if (S.actionRunning('eva') && S.actionTime('eva') > 117 && S.actionTime('eva') < 121) return 'clap'; var c = (t * 0.05 + k * 0.29 + i * 0.13) % 1; if (GR.conference(S)) return 'sit+phone'; return c < 0.6 ? 'sit+type' : c < 0.8 ? 'sit' : c < 0.92 ? 'sit+read' : 'sit+drink'; }; }
    }));
  });
  S.person({ name: 'Dana Whitfield', role: 'Flight director', costume: C.office(4, { top: '#f4f1e8', garment: 'none', hat: 'headset', vest: true, trim: '#5a4a6a' }), at: [-47.2, FL + 0.45], facing: -1, z: 49,
    pose: function (t, S) { var d = G.tday(S); if (S.actionRunning('rotation') || S.actionRunning('capture')) return 'point'; return (d % 60) < 20 ? 'stand' : (d % 60) < 30 ? 'point' : 'sit+phone'; }, note: 'Has the final word on everything the station does today' });
  // visitors in the gallery (12, two children at the glass)
  [[-44.2, 0, 'child'], [-43.7, 0, 'child'], [-43.0, 0.45], [-42.2, 0.45], [-41.4, 0.45], [-40.6, 0.45], [-42.4, 0.9], [-41.6, 0.9], [-40.8, 0.9], [-40.0, 0.9], [-39.4, 0], [-37.6, 0]].forEach(function (q, i) {
    S.person({ costume: q[2] ? C.child(i + 2) : C.mix(['tourist', 'office', 'commuter'], i + 30), role: q[2] ? 'Young visitor' : 'Visitor in the viewing gallery', at: [q[0], FL + q[1]], facing: -1, z: 47 - i * 0.1, minPx: 3,
      pose: q[2] ? 'lean' : function (t) { var c = (t * 0.06 + i * 0.41) % 1; return q[1] > 0 && c < 0.6 ? 'sit' : c < 0.8 ? 'point' : c < 0.9 ? 'photo' : 'talk'; },
      note: q[2] ? 'Nose pressed to the glass of the gallery' : 'Watching mission control at work' });
  });
  /* S13: shift change every 240 s — three incoming controllers walk in, brief, the outgoing three leave */
  S.floor('g1', -46.3, -37.0, FL, { label: 'the Houston gallery corridor', wander: false });
  S.story({ name: 'houston shift change', loop: 240,
    actors: { a: { name: 'Lee Ortega', role: 'Incoming controller (ETHOS)', costume: C.flightController(41) }, b: { name: 'Sam Kowal', role: 'Incoming controller (ADCO)', costume: C.flightController(42) }, c: { name: 'Priya Natarajan', role: 'Outgoing controller', costume: C.flightController(43) } },
    script: function (a) {
      a.a.at(-38.0, FL, -1).hide(20).note('Arriving for the shift').walkTo(-52.3, FL, { speed: 1.2 }).pose('point', 15, { note: 'Handover brief: what changed in the last eight hours' }).pose('talk', 6).walkTo(-38.0, FL, { speed: 1.2, note: 'Off to fetch the shift log' }).hide(120);
      a.b.at(-38.0, FL, -1).hide(24).walkTo(-57.0, FL, { speed: 1.2 }).pose('point', 15, { note: 'Handover brief at the ADCO console' }).pose('listen', 6).walkTo(-38.0, FL, { speed: 1.2 }).hide(110);
      a.c.at(-60.0, FL, 1).hide(60).walkTo(-46.5, FL, { speed: 1.2, note: 'Shift over — eight hours on console' }).pose('drink', 8, { note: 'A coffee before the drive home' }).walkTo(-38.0, FL, { speed: 1.2 }).hide(140);
    } });

  /* ======================= G2 capsule control (x −30…−10) ======================= */
  S.back({ z: -20, name: 'G2 capsule', bbox: [-30, -81, -10, -74] }, function (g) {
    // rear glass onto the factory floor, rocket stage on a cradle
    g.rect(-29.4, FL + 2.6, 18.8, 2.7, { fill: '#c9d6e2' }); g.rrect(-27.5, FL + 3.0, 13.0, 1.6, 0.8, { fill: '#f2f1ea', stroke: INK, lw: 'fine' }); g.rect(-15.0, FL + 3.0, 0.6, 1.6, { fill: '#3a3f52' });
    if (g.px > 8) for (var i = 0; i < 9; i++) g.circle(-27.0 + i * 0.4, FL + 3.15, 0.15, { fill: '#555b6e', stroke: INK, lw: 'hair' });
    R(g, -26, FL + 2.6, 0.4, 0.4, '#5a606c'); R(g, -17, FL + 2.6, 0.4, 0.4, '#5a606c');
    g.line(-29.4, FL + 2.6, -10.6, FL + 2.6, { stroke: INK, lw: 'fine' });
    // standing-height desks, three rows into the page
    [-25.5, -21.0, -16.5].forEach(function (x, j) { for (var k = 3; k >= 0; k--) { var xx = x + k * DX, yy = FL + k * DY; R(g, xx, yy + 1.05, 2.0, 0.07, '#3a3f4f'); R(g, xx + 0.95, yy, 0.1, 1.05, '#5a606c'); K.screen(g, xx + 0.2, yy + 1.15, 0.65, 0.45, { seed: j * 9 + k, kind: 'graph' }); K.screen(g, xx + 1.1, yy + 1.15, 0.65, 0.45, { seed: j * 9 + k + 4, kind: 'lines' }); } });
    g.rect(-29.4, FL + 1.8, 0.25, 0.6, { fill: '#2c3040' });
  });
  S.mid({ z: 10, name: 'G2 approach screen', bbox: [-29.5, -78.5, -26, -76], minPx: 4 }, function (g) {
    var x = -29.3, y = FL + 1.7, w = 3.0, h = 1.6; g.rect(x, y, w, h, { fill: '#10203a', stroke: INK, lw: 'fine' }); if (g.px < 8) return;
    g.poly([x + 0.2, y + h / 2, x + w - 0.2, y + h - 0.2, x + w - 0.2, y + 0.2], { stroke: '#5ad07a', lw: 'hair' }); g.line(x + 0.2, y + h / 2, x + w - 0.2, y + h / 2, { stroke: '#5ad07a', lw: 'hair', dash: [3, 3] });
    var on = S.actionRunning('rotation'), at = on ? S.actionTime('rotation') : -1, r = at > 45 ? XS.clamp(1 - (at - 45) / 40, 0, 1) : 1;
    if (on && at > 45) g.circle(x + 0.2 + (w - 0.4) * r, y + h / 2 + 0.1 * sin(at) * r, 0.07, { fill: '#ffd36a' });
  });
  var g2 = 0;
  [-25.5, -21.0, -16.5].forEach(function (x, j) {
    for (var k = 0; k < 5 && g2 < 15; k++, g2++) (function (k, n) {
      var standing = (k + j) % 2 === 0;
      S.person({ costume: C.office(60 + n, { top: ['#2c3040', '#3a3f4f', '#1f2433', '#4a4f5f'][n % 4], hat: 'headset', bottom: '#2c2f3a', garment: 'none' }), role: ['Flight director (capsule)', 'Guidance officer', 'Communications', 'Life-support officer', 'Recovery coordinator'][n % 5],
        at: [x + 2.2 + k * DX, FL + k * DY], facing: -1, z: 48 - k, minPx: 3,
        pose: function (t, S) { var r = S.actionRunning('rotation') ? S.actionTime('rotation') : -1; if (r > 65 && r < 69) return n === 0 ? 'pointUp' : 'lookout'; if (r > 115 && r < 125) return 'clap'; return standing ? ((t * 0.05 + n * 0.3) % 1 < 0.7 ? 'type' : 'talk') : 'sit+type'; },
        note: 'Watching the capsule\'s systems on the touch screens' });
    })(k, g2);
  });
  S.person({ costume: C.office(77, { top: '#5a606c', hat: 'headset' }), role: 'Capsule communicator', note: 'Talking to the crew in the capsule', at: [-11.8, FL], facing: -1, z: 49, pose: 'phone' });

  /* ======================= G3 payload operations (x −4…16) ======================= */
  S.back({ z: -20, name: 'G3 payload', bbox: [-4, -81, 16, -74] }, function (g) {
    [-0.5, 4.0, 8.5].forEach(function (x, i) { rowStatic(g, x, 4, -1, 2, 200 + i * 11); });
    R(g, 12.5, FL, 1.8, 2.0, '#e9e7df'); if (g.px > 12) K.shelf(g, 12.6, FL + 0.1, 1.6, 1.8, { goods: 'files' });
    R(g, -3.4, FL + 4.2, 6.5, 0.7, '#2c3040'); g.text('DAYS OF CONTINUOUS SCIENCE OPS', -0.15, FL + 4.73, { size: 0.16, fill: '#9fd0ee', minPx: 5, align: 'center' });
  });
  S.mid({ z: 10, name: 'G3 screen wall', bbox: [-3.5, -78.4, 3.2, -75.2], minPx: 4 }, function (g) {
    var i, x, y, k; for (i = 0; i < 12; i++) { x = -3.4 + (i % 6) * 1.1; y = FL + 2.0 + Math.floor(i / 6) * 1.1; g.rect(x, y, 1.0, 0.95, { fill: '#10203a', stroke: INK, lw: 'hair' }); if (g.px < 14) continue;
      k = i % 3; if (k === 0) { var fl = 0.25 + 0.05 * sin(S.t * 3 + i); g.circle(x + 0.5, y + 0.48, fl, { fill: '#5aa0ff', alpha: 0.8 }); g.circle(x + 0.5, y + 0.48, fl * 0.5, { fill: '#cfe3ff' }); }
      else if (k === 1) { g.rect(x + 0.4, y + 0.1, 0.2, 0.2, { fill: '#8a6a4a' }); g.line(x + 0.5, y + 0.3, x + 0.5, y + 0.65, { stroke: '#5f9a5a', lw: 'fine' }); g.ellipse(x + 0.38, y + 0.7, 0.15, 0.07, { fill: '#6fc05a' }); g.ellipse(x + 0.62, y + 0.74, 0.15, 0.07, { fill: '#6fc05a' }); }
      else { g.poly([x + 0.5, y + 0.15, x + 0.75, y + 0.48, x + 0.5, y + 0.82, x + 0.25, y + 0.48], { fill: '#bfe6f5', stroke: '#9fd0ee', lw: 'hair' }); } }
    if (g.px > 10) { var days = 8400 + Math.floor((S.t) / 720); g.text(String(days), -0.15, FL + 4.38, { size: 0.24, fill: '#ffd36a', font: 'mono', minPx: 5, align: 'center' }); }
  });
  var g3 = 0;
  [-0.5, 4.0, 8.5].forEach(function (x, i) { sitRow(x, 4, -1, function (k) { return C.mix(['office', 'scientist'], 300 + i * 5 + k); }, { role: ['Payload operations director', 'Science planner', 'Payload communicator', 'Experiment engineer'][i % 4], note: function (k) { return ['Watching a flame experiment\'s video', 'Planning tomorrow\'s experiment timeline', 'Checking the plant chamber\'s camera', 'Talking a crew member through a procedure'][k % 4]; } }); });
  S.person({ costume: 'scientist', role: 'Visiting principal investigator', note: 'Came in to see her experiment run live', at: [13.2, FL], facing: -1, pose: 'inspect', z: 49 });
  S.person({ costume: C.office(318, { top: '#8a6a5a' }), role: 'Shift lead', note: 'Walking the rows with a coffee', at: [11.5, FL], facing: -1, pose: 'drink', z: 49 });

  /* ======================= G4 robotics (x 22…36) ======================= */
  S.back({ z: -20, name: 'G4 robotics', bbox: [22, -81, 36, -74] }, function (g) {
    [25.0, 29.5].forEach(function (x, i) { rowStatic(g, x, 2, -1, 3, 400 + i * 7); });
    // 1:10 model of the arm on a side desk
    R(g, 32.6, FL + 0.75, 2.4, 0.08, '#8a8478'); R(g, 32.7, FL, 0.1, 0.75, '#6a6f7a'); R(g, 34.8, FL, 0.1, 0.75, '#6a6f7a');
    G.armDraw(g, [[33.0, FL + 0.9], [33.7, FL + 1.5], [34.5, FL + 1.1]], 0.05);
  });
  S.mid({ z: 10, name: 'G4 arm model screen', bbox: [22.4, -78.3, 26.2, -75.6], minPx: 4 }, function (g) {
    var x = 22.6, y = FL + 1.9, w = 3.4, h = 2.2; g.rect(x, y, w, h, { fill: '#18243e', stroke: INK, lw: 'fine' }); if (g.px < 10) return;
    var A = G.arm3(S), sc = 0.11, ox = x + 1.6 - 16 * sc, oy = y + 0.3 - 2 * sc; g.push(); g.clipRect(x, y, w, h);
    G.armDraw(g, [[ox + A.B[0] * sc, oy + A.B[2] * sc], [ox + A.E[0] * sc, oy + A.E[2] * sc], [ox + A.T[0] * sc, oy + A.T[2] * sc]], 0.06);
    g.rect(ox + 2 * sc, oy - 1 * sc, 20 * sc, 3 * sc, { stroke: '#9fd0ee', lw: 'hair' }); g.pop();
  });
  [[25.9, 0, 'Robotics flight controller'], [26.25, 1, 'Robotics engineer'], [30.4, 0, 'Arm trajectory planner'], [30.75, 1, 'Dextre specialist']].forEach(function (q, i) {
    S.person({ costume: C.office(430 + i, { top: ['#5a6a4a', '#3a4a6a', '#6a3a3a', '#4a4a4a'][i], hat: 'headset' }), role: q[2], at: [q[0], FL + q[1] * DY], facing: -1, z: 48 - q[1],
      pose: function (t, S) { if ((S.actionRunning('capture') && S.actionTime('capture') < 50 || S.actionRunning('eva')) && i < 2) return 'point'; return 'sit+type'; }, note: 'Driving the station arm from the ground, frame by frame' });
  });
  S.person({ costume: C.office(441, { top: '#7a5a3a' }), role: 'Robotics team lead', note: 'Holding a mug and watching the arm model', at: [33.2, FL], facing: -1, pose: 'drink', z: 49 });
  S.person({ costume: C.office(442, { top: '#3a5a6a' }), role: 'Trainee', note: 'Learning the arm\'s joint limits', at: [32.0, FL], facing: 1, pose: 'listen', z: 49 });

  /* ======================= G5 school hall (x 42…62) ======================= */
  S.back({ z: -20, name: 'G5 school', bbox: [42, -81, 62, -74] }, function (g) {
    // blank banner, wall bars, radio table
    g.rect(47, FL + 3.6, 8, 0.8, { fill: '#f4f4ef', stroke: INK, lw: 'fine' }); if (g.px > 10) { g.line(47, FL + 4.4, 46.6, CE - 0.1, { stroke: INK, lw: 'hair' }); g.line(55, FL + 4.4, 55.4, CE - 0.1, { stroke: INK, lw: 'hair' }); }
    if (g.px > 6) for (var i = 0; i < 6; i++) g.rect(42.7 + i * 0.25, FL, 0.08, 3.2, { fill: '#c9a26a' });
    K.table(g, 56.5, FL, 2.2, { h: 0.75, items: 'papers' }); R(g, 56.8, FL + 0.8, 0.7, 0.3, '#3a3f4f'); if (g.px > 20) { K.gauge(g, 57.0, FL + 0.95, 0.08, 0.6); g.circle(57.3, FL + 0.95, 0.05, { fill: '#e85a4a' }); }
    G.laptop(g, 58.2, FL + 0.8, 0, 2); R(g, 57.9, FL + 0.75, 0.06, 0.45, '#555'); g.circle(57.93, FL + 1.25, 0.06, { fill: '#2c3040' });
    // model of the station on the teacher's desk
    if (g.px > 10) { g.rect(44.4, FL + 0.75, 1.4, 0.06, { fill: '#8a6a4a' }); g.rect(44.5, FL, 0.06, 0.75, { fill: '#8a6a4a' }); g.rect(45.7, FL, 0.06, 0.75, { fill: '#8a6a4a' }); g.rect(44.7, FL + 0.95, 1.0, 0.04, { fill: P.truss }); g.rect(44.8, FL + 0.82, 0.8, 0.08, { fill: '#f2f1ea' }); g.rect(44.6, FL + 0.85, 0.2, 0.25, { fill: P.cell }); g.rect(45.6, FL + 0.85, 0.2, 0.25, { fill: P.cell }); }
    // roof mast for the rotator
    R(g, 59.7, CE + 0.45, 0.12, 1.6, '#8d93a0');
    // coax down the wall
    g.polyline([[59.76, CE + 0.45], [59.76, CE], [61.2, CE - 0.3], [61.2, FL + 0.9], [58.2, FL + 0.9]], { stroke: '#2c3040', lw: 'fine' });
  });
  /* the banner doubles as the projection screen: the live downlink from the Cupola during the pass, the pass time otherwise */
  S.mid({ z: 9, name: 'G5 screen', bbox: [46.8, -76.6, 55.2, -75.4], minPx: 3 }, function (g) {
    var x = 47.05, y = FL + 3.65, w = 7.9, h = 0.7;
    if (!GR.contact(S)) { g.text('NEXT PASS OVERHEAD — GET YOUR QUESTION CARD READY', x + w / 2, y + h / 2, { size: 0.22, fill: '#3a3f52', align: 'center', baseline: 'middle', font: 'display', fit: w - 0.3 }); return; }
    camView(g, x, y, w, h, S, 3);
    if (g.px > 10) { g.rect(x + w * 0.62, y + h * 0.35, w * 0.3, h * 0.5, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.circle(x + w * 0.7, y + h * 0.62, h * 0.12, { fill: '#c8a078' }); g.text('LIVE FROM THE STATION', x + 0.15, y + h - 0.12, { size: 0.12, fill: '#fff', align: 'left', baseline: 'middle' }); }
  });
  S.mid({ z: 10, name: 'G5 yagi', bbox: [57, -73.4, 62.5, -70.4], minPx: 3 }, function (g) {
    var d = G.tday(S), a = d >= 360 && d < 445 ? XS.map(d, 360, 440, 0.25, 2.9) : 0.25, x = 59.76, y = CE + 2.1, L = 2.0, ca = cos(a);
    g.line(x - ca * L / 2, y, x + ca * L / 2, y, { stroke: '#3a3f52', lw: 'obj' });
    for (var i = 0; i < 7; i++) { var u = -L / 2 + i * L / 6, hh = 0.5 - i * 0.04; g.line(x + ca * u, y - hh, x + ca * u, y + hh, { stroke: '#3a3f52', lw: 'fine' }); }
    g.circle(x, y, 0.1, { fill: '#5a606c', stroke: INK, lw: 'hair' });
  });
  var kidsX0 = 47.0;
  for (var ci = 0; ci < 20; ci++) (function (i) {
    var row = Math.floor(i / 7), col = i % 7, home = [47.4 + col * 0.95 + row * DX, FL + (row + 1) * DY];
    S.person({ costume: C.child(500 + i), role: 'Pupil with a question card', minPx: 3, z: 46 - row,
      at: function (t, S) { if (!GR.contact(S)) return home; var n = Math.floor((G.tday(S) - 360) / 6), slot = i - n; if (slot < 0) return home; if (slot === 0) return [56.1, FL]; return [55.4 - slot * 0.5, FL]; },
      facing: function (t, S) { return GR.contact(S) ? 1 : -1; },
      pose: function (t, S) { if (!GR.contact(S)) return (G.tday(S) > 440 && G.tday(S) < 450) ? 'wave' : (i % 5 === 0 ? 'kneel+pointUp' : 'kneel'); var n = Math.floor((G.tday(S) - 360) / 6), slot = i - n, ph = (G.tday(S) - 360) % 6; if (slot < 0) return i % 3 ? 'kneel' : 'kneel+clap'; if (slot === 0) return ph < 4 ? 'read' : 'listen'; return 'stand'; },
      note: function (t, S) { if (!GR.contact(S)) return 'Waiting for the station to rise over the horizon'; var n = Math.floor((G.tday(S) - 360) / 6); return i === n ? 'Asking the crew a question on the radio' : i > n ? 'Queuing for the microphone' : 'Has asked a question — what did the astronaut say?'; } });
  })(ci);
  S.person({ name: 'Ms Achebe', role: 'Teacher', costume: C.office(520, { top: '#8a3a5a', garment: 'skirt' }), at: [45.0, FL], facing: 1, z: 49, pose: function (t, S) { return GR.contact(S) ? 'listen' : 'point'; }, note: 'Pointing at a model of the station between passes' });
  S.person({ name: 'Mr Halloran', role: 'Radio amateur', costume: C.office(521, { top: '#5a6a4a', hat: 'cap', hatColor: '#3a3f4f', vest: true }), at: [57.4, FL], facing: -1, z: 49, pose: function (t, S) { return GR.contact(S) ? 'sit+phone' : 'sit+type'; }, note: function (t, S) { return GR.contact(S) ? 'Keeping the radio on frequency as the station passes overhead' : 'Typing the next pass time into the tracking program'; } });

  /* ======================= G6 Europe (x 68…88) ======================= */
  S.back({ z: -20, name: 'G6 europe', bbox: [68, -81, 88, -74] }, function (g) {
    // window onto Alpine foothills
    g.rect(80.5, FL + 1.6, 6.0, 2.4, { fill: '#b4cfe6', stroke: INK, lw: 'fine' }); g.poly([80.5, FL + 1.6, 81.8, FL + 3.2, 83.1, FL + 2.4, 84.6, FL + 3.6, 86.5, FL + 2.5, 86.5, FL + 1.6], { fill: '#8a9aa8' }); g.poly([84.2, FL + 3.3, 84.6, FL + 3.6, 85.0, FL + 3.3], { fill: '#fff' }); g.rect(80.5, FL + 1.6, 6.0, 0.5, { fill: '#6f8f5a' });
    g.line(83.5, FL + 1.6, 83.5, FL + 4.0, { stroke: INK, lw: 'fine' });
    [71.5, 75.8].forEach(function (x, i) { rowStatic(g, x, 5, -1, 2, 600 + i * 9); });
    // wall screen: Columbus rack map
    g.rect(68.8, FL + 2.0, 3.4, 2.0, { fill: '#18243e', stroke: INK, lw: 'fine' }); if (g.px > 10) for (var i = 0; i < 8; i++) g.rect(69.0 + i * 0.38, FL + 2.5, 0.32, 1.1, { fill: ['#3d6fb0', '#5ad07a', '#f0c64a', '#3d6fb0'][i % 4], alpha: 0.8 });
  });
  [71.5, 75.8].forEach(function (x, i) { sitRow(x, 5, -1, function (k) { return C.office(610 + i * 5 + k, { top: ['#f4f1e8', '#bfd4e6', '#8aa0b8', '#e8d8c0'][k % 4], hat: 'headset', scarf: k === 2 }); }, { role: ['Columbus flight director', 'Systems engineer', 'Ground controller', 'Payload operator', 'Communications'][i * 2 % 5], note: 'Watching Columbus\'s racks from 400 km away' }); });
  S.person({ costume: C.office(630, { top: '#e8d040', bottom: '#2c2f3a' }), role: 'Controller arriving for the night shift', note: 'Just cycled in — still in cycling gear', at: [79.0, FL], facing: -1, z: 49, carry: 'bag', pose: function (t) { return { pose: 'walk', u: (t * 0.6) % 50 }; } });
  S.person({ costume: C.office(631, { top: '#6a4a6a' }), role: 'Shift lead', note: 'Briefing the next shift', at: [79.8, FL], facing: -1, z: 49, pose: 'talk' });

  /* ======================= G7 Moscow (x 94…128, ceiling −71, balcony −76) ======================= */
  var BAL = -76;
  S.back({ z: -20, name: 'G7 moscow', bbox: [94, -81, 128, -70] }, function (g) {
    // balcony slab and railing at the back
    g.rect(119.5, BAL - 0.35, 8.0, 0.35, { cut: 'concrete' }); K.railing(g, 119.5, BAL, 127.5, BAL, { h: 1.0, posts: 0.6, color: '#8a6a4a' });
    R(g, 127.0, FL, 0.5, BAL - FL - 0.35, '#b9b3a2'); K.stairs(g, 127.1, FL, 121.0, BAL - 0.35, { steps: 14, color: '#8a8478' });
    // four long rows of wooden-topped consoles with green lamps
    [99.5, 103.6, 107.7, 111.8, 115.9].forEach(function (x, i) {
      for (var k = 5; k >= 0; k--) { var xx = x + k * DX, yy = FL + k * DY; K.chair(g, xx, yy, { type: 'office', facing: -1 }); R(g, xx - 1.45, yy + 0.72, 0.95, 0.08, '#8a5a3a'); R(g, xx - 1.45, yy, 0.9, 0.72, '#6a6052'); K.screen(g, xx - 1.35, yy + 0.82, 0.38, 0.3, { seed: i * 13 + k, kind: 'text', color: '#7fe08a' }); if (g.px > 20) { g.line(xx - 0.72, yy + 0.8, xx - 0.72, yy + 1.05, { stroke: '#a08a3a', lw: 'fine' }); g.ellipse(xx - 0.72, yy + 1.06, 0.12, 0.05, { fill: '#2f8a4a', stroke: INK, lw: 'hair' }); } }
    });
    g.rect(94.8, FL + 1.8, 0.25, 5.8, { fill: '#2c3040' });
  });
  S.mid({ z: 10, name: 'G7 map screen', bbox: [95, -78.4, 105, -72], minPx: 3 }, function (g) {
    trackMap(g, 95.2, FL + 2.0, 9.4, 5.2, S);
    if (S.actionRunning('reboost') && g.px > 8) { var t = S.actionTime('reboost'), s = t < 5 ? 'BURN IN ' + Math.ceil(5 - t) : t < 25 ? 'BURN ' + (t - 5).toFixed(0) + ' s' : 'ALT ' + S.state.alt.toFixed(1) + ' km'; g.text(s, 99.9, FL + 7.6, { size: 0.35, fill: '#ffd36a', font: 'mono', align: 'center', minPx: 5 }); }
  });
  [99.5, 103.6, 107.7, 111.8, 115.9].forEach(function (x, i) { sitRow(x, 6, -1, function (k) { return k % 4 === 3 ? C.office(700 + i * 9 + k, { top: '#5a5a6a', bottom: '#2c2f3a' }) : C.office(700 + i * 9 + k, { top: '#2c2f3a', bottom: '#2c2f3a', collar: '#f4f1e8', tie: true }); },
    { role: ['Shift flight director', 'Ballistics', 'Motion control', 'Life support', 'Communications', 'Russian segment systems', 'Docking specialist', 'Power'][i * 2 % 8], note: 'Commanding the Russian segment', pose: function (k) { return function (t, S) { if (S.actionRunning('rotation') && S.actionTime('rotation') > 115 && S.actionTime('rotation') < 125) return 'clap'; if (S.actionRunning('reboost') && S.actionTime('reboost') < 30) return 'sit+read'; return (t * 0.04 + k * 0.31 + i * 0.2) % 1 < 0.7 ? 'sit+type' : 'sit+phone'; }; } }); });
  // 6 rows x... count: 8+8+7+7 = 30 controllers
  for (var bi = 0; bi < 14; bi++) (function (i) {
    S.person({ costume: C.mix(['tourist', 'office', 'commuter'], 760 + i), role: i % 4 === 0 ? 'Press photographer' : 'Guest on the balcony', at: [120.0 + i * 0.52, BAL], facing: -1, z: 30, minPx: 3,
      pose: function (t) { var c = (t * 0.05 + i * 0.37) % 1; return i % 4 === 0 ? (c < 0.5 ? 'photo' : 'stand') : c < 0.5 ? 'lean' : c < 0.75 ? 'talk' : 'point'; }, note: i % 4 === 0 ? 'Photographing the main hall' : 'Watching from the visitors\' balcony' });
  })(bi);
  S.floor('g7', 96.0, 118.6, FL, { wander: false });
  S.walker({ name: 'Galina Petrova', role: 'Tea trolley', costume: C.office(790, { top: '#c8c0b0', garment: 'apron', garmentColor: '#f4f1e8' }), route: [[118.6, FL], [96.5, FL]], mode: 'pingpong', speed: 0.5, carry: 'tray', z: 45,
    stops: [{ i: 1, dur: 20, pose: 'reach', note: 'Pouring tea for the front row' }], note: 'Pushing the tea trolley along the back of the hall, once per orbit' });

  /* ======================= G8 Japan (x 134…154) ======================= */
  S.back({ z: -20, name: 'G8 japan', bbox: [134, -81, 154, -74] }, function (g) {
    [138.4, 143.2].forEach(function (x, i) { rowStatic(g, x, 6, -1, 2, 800 + i * 9); });
    R(g, 150.0, FL + 2.6, 2.8, 0.08, '#8a6a4a');  // shelf with a daruma
    g.circle(150.6, FL + 2.88, 0.2, { fill: '#c8332b', stroke: INK, lw: 'fine' }); if (g.px > 30) { g.circle(150.6, FL + 2.93, 0.09, { fill: '#f4f1e8' }); g.circle(150.57, FL + 2.94, 0.02, { fill: INK }); }
  });
  S.mid({ z: 10, name: 'G8 porch cameras', bbox: [134.4, -78.4, 138.6, -75], minPx: 4 }, function (g) {
    for (var i = 0; i < 4; i++) camView(g, 134.6 + (i % 2) * 2.0, FL + 2.0 + Math.floor(i / 2) * 1.3, 1.9, 1.2, S, i * 0.21);
  });
  [138.4, 143.2].forEach(function (x, i) { sitRow(x, 6, -1, function (k) { return C.office(810 + i * 6 + k, { top: '#a9cbe4', bottom: '#2c2f3a', hat: 'headset' }); }, { role: ['Kibo flight director', 'Kibo systems', 'Arm operator', 'Payload controller', 'Communications', 'Thermal'][i * 3 % 6], note: 'Watching the airlock cameras on the screen wall',
    pose: function (k) { return function (t, S) { var c = G.kiboCycle(S); if (c > 60 && c < 90) return 'sit+read'; return (t * 0.04 + k * 0.23) % 1 < 0.75 ? 'sit+type' : 'sit'; }; } }); });

  /* ======================= G9 relay terminal (x 160…190, outdoors) ======================= */
  /* parabolic dish in side view: (x, y) = head on the pedestal, axis elevated el radians toward +x */
  function dish(g, x, y, r, el, col, alpha) {
    var f = 0.6 * r, dep = r * r / (4 * f), pts = [], i, q;
    g.push(); g.alpha(alpha || 1); g.translate(x, y).rotate(el);
    for (i = 0; i <= 16; i++) { q = -r + 2 * r * i / 16; pts.push(q * q / (4 * f) - dep * 0.35, q); }
    g.rect(-dep * 0.35 - 0.9, -0.7, 0.9, 1.4, { fill: '#c9ccd2', stroke: INK, lw: 'fine' });
    g.poly(pts, { fill: col || '#f2f1ea', stroke: INK, lw: 'fine' });
    g.line(dep * 0.65, -r, dep * 0.65, r, { stroke: INK, lw: 'fine' });
    g.line(dep * 0.65, r * 0.95, f, 0, { stroke: '#8d93a0', lw: 'fine' }); g.line(dep * 0.65, -r * 0.95, f, 0, { stroke: '#8d93a0', lw: 'fine' });
    g.circle(f, 0, Math.max(0.12, r * 0.04), { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    g.pop();
  }
  S.back({ z: -20, name: 'G9 desert', bbox: [160, -82, 190, -63] }, function (g) {
    var r = XS.rand(909), i;
    // mesas
    g.poly([160, -76, 162, -73.8, 166, -73.8, 167.5, -76], { fill: '#c99a6a' }); g.poly([184, -76, 185.5, -74.6, 189.5, -74.6, 190, -76], { fill: '#c99a6a' });
    g.rect(160, -80, 30, 3.8, { fill: '#e2c48f' });
    // building in section
    g.rect(161, FL, 8.5, 3.2, { fill: '#e8dcc2' }); K.room(g, 161, FL, 8.5, 3.0, { wall: '#e8dcc2', floor: '#8a8f9a', skirt: false });
    g.rect(160.6, FL - 0.3, 0.4, 3.6, { cut: 'concrete' }); g.rect(169.5, FL - 0.3, 0.4, 3.6, { cut: 'concrete' }); g.rect(160.6, FL + 3.0, 9.3, 0.3, { cut: 'concrete' }); g.rect(160.6, FL - 0.3, 9.3, 0.3, { cut: 'concrete' });
    for (i = 0; i < 4; i++) K.rack(g, 161.5 + i * 1.0, FL, 0.7, 2.0, { seed: 900 + i });
    K.console(g, 166.0, FL, 1.4, 0.95, { seed: 950 }); K.door(g, 168.4, FL, 0.9, 2.1, { type: 'panel', color: '#8a7058' });
    // pedestals
    [[172.5, 4.6, 0.55], [181.0, 6.0, 1.0], [187.6, 3.4, 0.45]].forEach(function (q) { var hh = q[1]; g.poly([q[0] - 1.0, FL, q[0] + 1.0, FL, q[0] + 0.5, FL + hh, q[0] - 0.5, FL + hh], { fill: XS.col.mix('#d8d4c8', '#9ccbee', 1 - q[2]), stroke: INK, lw: 'fine' }); });
    // scrub
    for (i = 0; i < 14; i++) { var sx = 170 + r() * 19.5; if (g.px > 5) K.shrub(g, sx, FL, 0.6 + r() * 0.8); }
    for (i = 0; i < 6; i++) g.rect(160.5 + r() * 29, FL - 0.8 - r() * 0.8, 0.3, 0.12, { fill: '#c9a26a' });
  });
  S.mid({ z: 8, name: 'G9 dishes', bbox: [160, -80, 190, -64], minPx: 2 }, function (g) {
    var nod = 1.25 + 0.03 * sin(S.t * 0.05);
    dish(g, 187.6, FL + 3.4, 2.6, 0.95 + nod, '#e4e2dc', 0.6); dish(g, 172.5, FL + 4.6, 4.2, 0.95 + nod, '#ecebe4', 0.8); dish(g, 181.0, FL + 6.0, 9.0, 0.95 + nod, '#f2f1ea', 1);
  });
  for (var oi = 0; oi < 4; oi++) S.person({ costume: C.technician(940 + oi, { sleeves: 'short' }), role: ['Link operator', 'Modem technician', 'Scheduler', 'Network engineer'][oi], note: ['Watching the signal strength from the relay satellite', 'Swapping a modem card', 'Booking relay time for tonight\'s video downlink', 'Checking the fibre link to Houston'][oi], at: [161.9 + oi * 1.1, FL], facing: oi % 2 ? -1 : 1, z: 49, pose: ['inspect', 'reach', 'sit+type', 'phone'][oi] });
  S.person({ costume: C.engineerHiVis(945, { hat: 'sunhat' }), role: 'Antenna technician', note: 'Checking the bearings on a dish pedestal in the desert sun', at: [179.6, FL], facing: 1, z: 49, pose: 'inspect', prop: 'clipboard' });
  // roadrunner
  S.person({ critter: 'rat', name: 'Roadrunner', role: 'Local resident', note: 'A roadrunner sprinting between the scrub', scale: 0.9, z: 52, minPx: 6,
    at: function (t) { var u = XS.pingpong(t, 60); return [171 + u * 16, FL]; }, facing: function (t) { return (t % 60) < 30 ? 1 : -1; }, pose: 'walk' });

  /* ---------------- radio links: dashed lines from each roof to the relay symbol (fx) ---------------- */
  var roofs = [[-38, -66.4], [-12, -69.6], [14, -70.4], [34, -66.4], [59.8, -72.0], [86, -66.4], [126, -66.8], [152, -66.4]];
  S.fx({ z: 1, name: 'ground links', bbox: [-70, -74, 190, 46] }, function (g) {
    var pulse = GR.conference(S) || (S.actionRunning('rotation') && S.actionTime('rotation') > 115 && S.actionTime('rotation') < 125), a = pulse ? 0.55 : 0.12;
    if (g.px < 3) return;
    // G9 dishes -> relay satellite (the real path), drawn as a long faint dashed line
    g.line(181.0 - 3.5, FL + 10.6, -66, 43.5, { stroke: '#ffd36a', lw: 'hair', dash: [4, 6], alpha: pulse ? 0.5 : 0.18 });
    // station Ku dish -> relay
    g.line(1.2, 9.4, -66, 43.5, { stroke: '#ffd36a', lw: 'hair', dash: [4, 6], alpha: 0.22 });
    roofs.forEach(function (r) { g.line(r[0], r[1], r[0], r[1] + 3.5, { stroke: '#ffd36a', lw: 'hair', dash: [3, 3], alpha: a + 0.15 }); g.poly([r[0] - 0.3, r[1] + 3.2, r[0] + 0.3, r[1] + 3.2, r[0], r[1] + 3.8], { fill: '#ffd36a', alpha: a + 0.2 }); });
    // school contact: a solid line from Columbus's antenna to the Yagi
    if (GR.contact(S)) g.line(120.9, -1.0, 59.76, CE + 2.1, { stroke: '#9fe0a8', lw: 'fine', alpha: 0.6 });
  });
});
