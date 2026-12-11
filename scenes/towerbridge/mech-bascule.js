/* TOWER BRIDGE part: mech-bascule.js — the opening span and everything that works it:
   the two leaves (web, ballast box, deck, parapet, lamps, nose bolts), rack quadrants, pivot bearings, buffers,
   the pier machinery rooms (three-cylinder hydraulic engines, gear trains, pinions), pier accumulators,
   the control cabins with interlocked levers, river semaphores, chain barriers; and the people of those rooms.
   Machinery is drawn in a-coordinates under g.scale(s, 1), so the south pier is the true mirror image of the north. */
XS.part('towerbridge', function (S) {
  var K = XS.kit, M = XS.mat, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, cos = Math.cos, clamp = XS.clamp, CO = XS.costume;
  var PX = T.PX, PY = T.PY, DEG = PI / 180, H1 = function (u) { return XS.hash((u * 97) | 0, 7); };

  /* ---- shared costumes for the bridge staff ---- */
  T.cos = {
    driver: function (n) { return CO.victEngineer(n, { top: C.navy, bottom: '#1e2436', hat: 'peaked', hatColor: C.navy, garment: 'none', buttons: true }); },
    watchman: function (n) { return CO.victWorker(n, { top: C.navy, bottom: '#2a2f3d', hat: 'peaked', hatColor: C.navy, garment: 'longcoat', garmentColor: C.navy }); },
    greaser: function (n) { return CO.victWorker(n, { top: C.overall, bottom: C.overall, hat: 'flatcap', garment: 'overalls', garmentColor: C.overall }); },
    stoker: function (n) { return CO.victStoker(n, { top: '#9a9a8e', bottom: '#5b5246', hat: 'flatcap' }); },
    engineman: function (n) { return CO.victEngineer(n, { top: '#2b3550', hat: n % 2 ? 'bowler' : 'flatcap' }); },
    attendant: function (n) { return CO.victWorker(n, { top: C.navy, bottom: C.navy, hat: 'kepi', hatColor: C.navy, garment: 'none', buttons: true }); },
    labourer: function (n) { return CO.navvy(n, { hat: 'flatcap' }); }
  };

  /* ---- leaf outline in pivot-local a-coords (da = a - PX: negative towards mid-river) ---- */
  var LA = []; for (var i0 = 0; i0 < T.LEAF.length; i0 += 2) LA.push(-T.LEAF[i0], T.LEAF[i0 + 1]);
  var MAINWEB = LA.slice(0, 24).concat([1.98, -2.3, 0.98, 1.0]);          // leaf from nose back to just behind the pivot
  function sideXf(g, s) { g.push(); if (s < 0) g.scale(-1, 1); }
  T.leafPt = function (s, u, v) { var th = T.th(s), da = -u, x = da * cos(-th) - v * sin(-th), y = da * sin(-th) + v * cos(-th); return [s * (PX + x), PY + y]; };   // world position of a leaf point

  [-1, 1].forEach(function (s) {
    var nm = s < 0 ? 'N' : 'S', st = S.state;
    function bb(a0, y0, a1, y1) { return s > 0 ? [a0, y0, a1, y1] : [-a1, y0, -a0, y1]; }

    /* ================= rack quadrant and the leaf tail (beyond the cut, on the outer girders) =================
       The quadrants and tail frame swing in the chamber BEHIND the machinery room and the accumulator shaft (those
       rooms are nearer the viewer). So they are drawn depth-tinted in the chamber, and as dashed hidden lines where
       they pass behind those rooms, except through a small "window" in the room's back wall where the pinions bite. */
    function qtClip(g, holes, win) {
      var R = T.MR, A = T.ACC, c = g.ctx; g.push(); c.beginPath();
      if (!holes) c.rect(15, -25, 50, 60);
      c.rect(R[0], 2.3, R[2] - R[0] + 0.6, R[3] - 2.3 + 0.05); c.rect(A[0], A[1], A[2] - A[0], 2.3 - A[1]);
      if (win) c.rect(46.2, 4.1, 3.2, 3.9);                 // the window onto the rack/pinion mesh (the quadrant only: the tail box stays hidden)
      c.clip('evenodd');
    }
    function drawQT(g, s, hid, part) {
      var th = T.th(s), R = T.RACKR, c = g.ctx, k, u, a0 = -10 * DEG, a1 = 83 * DEG, px = g.px, an;
      g.translate(PX, PY); g.rotate(-th);
      if (hid) {
        var hs = { stroke: '#3b3029', lw: 'fine', dash: [5, 3], alpha: 0.75 };
        if (part !== 'tail') g.path(function (c2) { c2.arc(0, 0, R + 0.3, a0, a1, false); c2.arc(0, 0, R - 0.85, a1, a0, true); c2.closePath(); }, hs);
        if (part !== 'quad') { g.line(0.6, 0.85, 15, 0.85, hs); g.line(1.9, -2.15, 15, -2.15, hs); g.rect(9.98, -2.3, 5.02, 3.3, hs); }
        return;
      }
      if (part === 'tail') { drawTail(); return; }
      // sector plate with lightening holes: rim band, spokes back to the girder
      g.path(function (c2) { c2.arc(0, 0, R + 0.12, a0, a1, false); c2.arc(0, 0, R - 0.85, a1, a0, true); c2.closePath(); }, { fill: '#6e6058', stroke: INK, lw: 'obj' });
      [a0 + 0.02, 20 * DEG, 50 * DEG, a1 - 0.02].forEach(function (an) { K.bar(g, [[2.2 * cos(an * 0.3), 2.2 * sin(an * 0.3)], [(R - 0.8) * cos(an), (R - 0.8) * sin(an)]], 0.34, '#62544b'); });
      K.bar(g, [[(R - 5.5) * cos(a0), (R - 5.5) * sin(a0)], [(R - 5.5) * cos(35 * DEG), (R - 5.5) * sin(35 * DEG)], [(R - 5.5) * cos(a1), (R - 5.5) * sin(a1)]], 0.26, '#62544b');
      if (px > 9) for (k = 0; k < 12; k++) { an = a0 + (a1 - a0) * (k + 0.5) / 12; g.circle((R - 0.4) * cos(an), (R - 0.4) * sin(an), 0.2, { fill: '#4e4039', stroke: INK, lw: 'hair' }); }
      if (px > 5) { var nT = px > 26 ? 540 : px > 12 ? 180 : 60, n = Math.round((a1 - a0) / (2 * PI / nT)); c.beginPath(); for (k = 0; k <= n; k++) { an = a0 + (a1 - a0) * k / n; c.moveTo((R + 0.1) * cos(an), (R + 0.1) * sin(an)); c.lineTo((R + 0.3) * cos(an), (R + 0.3) * sin(an)); } g.paint({ stroke: INK, lwWorld: Math.min(0.09, (a1 - a0) * R / n * 0.5), minLw: 0.6 }); }
      if (part === 'quad') return;
      drawTail();
      function drawTail() {
      // tail: an open frame (inner girder drawn broken away) and the ballast box: lead pigs below, cast-iron kentledge above
      K.bar(g, [[0.6, 0.85], [15, 0.85]], 0.3, C.choc); K.bar(g, [[1.9, -2.15], [15, -2.15]], 0.3, C.choc);
      if (px > 4) { c.beginPath(); for (u = 3.4; u < 9.9; u += 2.2) { c.moveTo(u, -2.1); c.lineTo(u, 0.8); c.moveTo(u, -2.1); c.lineTo(u + 2.2, 0.8); } g.paint({ stroke: C.choc, lwWorld: 0.14, minLw: 1 }); }
      g.rect(9.98, -2.3, 5.02, 3.3, { fill: '#5d6b7a', stroke: INK, lw: 'obj' }); g.rect(9.98, -0.1, 5.02, 1.1, { fill: '#5a2f28', stroke: INK, lw: 'fine' });
      g.rect(9.98, -2.3, 5.02, 0.35, { fill: '#000', alpha: 0.15 });
      if (px > 9) { c.beginPath(); for (k = 1; k < 7; k++) { c.moveTo(9.98, -2.3 + k * 0.31); c.lineTo(15, -2.3 + k * 0.31); } for (u = 10.4; u < 15; u += 0.42) { c.moveTo(u, -2.3); c.lineTo(u, -0.1); } for (u = 10.6; u < 15; u += 0.62) { c.moveTo(u, -0.1); c.lineTo(u, 1.0); } c.moveTo(9.98, 0.45); c.lineTo(15, 0.45); g.paint({ stroke: '#2e3742', lw: 'hair' }); }
      if (px > 30) { var rv = []; for (k = 0; k < 14; k++) rv.push(10.05, -2.2 + k * 0.24, 14.93, -2.2 + k * 0.24); g.dots(rv, 0.025, '#aab2bb'); g.text('adj. 14 Mar', 12.5, 0.72, { size: 0.16, fill: '#e8e2cf', minPx: 6, alpha: 0.8 }); }
      }
    }
    S.mid({ z: 9, name: 'quadrant+tail ' + nm, bbox: bb(20, -10, 51, 22) }, function (g) {
      sideXf(g, s);
      qtClip(g, false, true); g.alpha(0.82); g.push(); drawQT(g, s, false, 'quad'); g.pop(); g.pop();
      qtClip(g, false, false); g.alpha(0.82); g.push(); drawQT(g, s, false, 'tail'); g.pop(); g.pop();
      qtClip(g, true, true); g.alpha(1); g.push(); drawQT(g, s, true, 'quad'); g.pop(); g.pop();
      qtClip(g, true, false); g.alpha(1); g.push(); drawQT(g, s, true, 'tail'); g.pop(); g.pop();
      g.pop();
    });

    /* ================= the leaf ================= */
    S.mid({ z: 20, name: 'leaf ' + nm, bbox: bb(-1.5, -10, 50.5, 47) }, function (g) {
      var th = T.th(s), c = g.ctx, u, k, px = g.px;
      sideXf(g, s); g.translate(PX, PY); g.rotate(-th);
      // far parapet (lattice, 1.1 m) and lamp standards: they tilt with the leaf
      if (px > 3) { c.beginPath(); for (u = 4; u < 34.4; u += 1.3) { var t0 = T.leafTop(u), t1 = T.leafTop(Math.min(34.52, u + 1.3)); c.moveTo(-u, t0 + 0.1); c.lineTo(-u - 1.3, t1 + 1.1); c.moveTo(-u, t0 + 1.1); c.lineTo(-u - 1.3, t1 + 0.1); } g.paint({ stroke: C.choc, lw: 'fine' }); }
      g.polyline([[-4, T.leafTop(4) + 1.1], [-14.52, 3.25], [-24.52, 3.55], [-34.52, 3.7]], { stroke: C.chocSh, lwWorld: 0.12, minLw: 1 });
      [3.5, 10.5, 18.5, 26.5].forEach(function (lu) { var y0 = T.leafTop(lu); g.rect(-lu - 0.06, y0, 0.12, 4.3, { fill: C.chocSh, stroke: INK, lw: 'fine' }); g.line(-lu - 0.4, y0 + 3.9, -lu + 0.4, y0 + 3.9, { stroke: INK, lw: 'fine' }); K.lamp(g, -lu, y0 + 4.55, { type: 'lantern', size: 0.28, on: st.night > 0.4, pool: 0 }); });
      // main girder web with stiffeners; curved lower flange
      g.poly(MAINWEB, { fill: C.choc, stroke: INK, lw: 'obj' });
      g.lightPoly([-0.52, 1.70, -14.52, 2.15, -24.52, 2.45, -34.52, 2.60, -34.52, 2.3, -24.52, 2.15, -14.52, 1.85, -0.52, 1.4], 0.1);
      if (px > 3.5) { c.beginPath(); for (u = 1.2; u < 34; u += 1.5) { c.moveTo(-u, T.leafBot(u) + 0.1); c.lineTo(-u, T.leafTop(u) - 0.25); } g.paint({ stroke: C.chocSh, lw: 'fine' }); }
      g.polyline([[-34.52, 1.70], [-29.52, 1.40], [-24.52, 0.90], [-19.52, 0.20], [-14.52, -0.80], [-9.52, -2.10], [-4.04, -3.80], [-1.52, -4.00], [1.98, -2.30]], { stroke: C.chocSh, lwWorld: 0.3, minLw: 1.4 });
      if (px > 18) { var rv = []; for (u = 0.9; u < 34.3; u += 0.3) rv.push(-u, T.leafBot(u) + 0.32, -u, T.leafTop(u) - 0.4); g.dots(rv, 0.03, C.chocHi); }
      // cross girders cut by the section plane (I-sections) and the deck: buckled plates and wood-block paving
      for (u = 2.6; u < 31; u += 3.6) { var ty = T.leafTop(u) - 0.3, d = Math.min(0.95, (ty - T.leafBot(u)) * 0.6); g.rect(-u - 0.2, ty - d, 0.4, 0.09, { fill: '#2b2f3a' }); g.rect(-u - 0.05, ty - d, 0.1, d, { fill: '#2b2f3a' }); g.rect(-u - 0.2, ty - 0.09, 0.4, 0.09, { fill: '#2b2f3a' }); }
      g.poly([-0.52, 1.70, -14.52, 2.15, -24.52, 2.45, -34.52, 2.60, -34.52, 2.36, -24.52, 2.21, -14.52, 1.91, -0.52, 1.46], { fill: C.paving, stroke: INK, lw: 'cut' });
      if (px > 20) {
        // wood-block paving cut by the plane: creosoted deal blocks on end, 9 in long, on a concrete bed; and beyond, the kerb and footway
        c.beginPath(); for (u = 0.7; u < 34.5; u += 0.23) { var tt = T.leafTop(u); c.moveTo(-u, tt); c.lineTo(-u, tt - 0.14); } g.paint({ stroke: '#2f2722', lw: 'hair' });
        c.beginPath(); c.moveTo(-0.52, 1.56); for (u = 0.52; u <= 34.52; u += 1) c.lineTo(-u, T.leafTop(u) - 0.14); g.paint({ stroke: '#6e665c', lw: 'fine' });
        if (px > 45) { var dts = []; for (u = 0.8; u < 34.4; u += 0.11) dts.push(-u, T.leafTop(u) - 0.19 - H1(u) * 0.03); g.dots(dts, 0.012, '#8d877c'); }
        c.beginPath(); for (u = 0.52; u <= 34.52; u += 1) { if (u === 0.52) c.moveTo(-u, T.leafTop(u) + 0.15); else c.lineTo(-u, T.leafTop(u) + 0.15); } g.paint({ stroke: '#2f2722', lw: 'fine' });   // kerb top, beyond
        g.poly([-0.52, 1.85, -14.52, 2.30, -24.52, 2.60, -34.52, 2.75, -34.52, 2.62, -24.52, 2.47, -14.52, 2.17, -0.52, 1.72], { fill: '#8f877a', alpha: 0.55 });   // footway flags beyond the kerb
        // gully grating by the kerb, steel nose plate over the joint, and the day's litter (swept off when the leaf lifts)
        g.rect(-17.3, T.leafTop(17) - 0.02, 0.5, 0.04, { fill: '#2b2f3a' });
        if (th < 0.03) { g.ellipse(-6.2, T.leafTop(6.2) + 0.03, 0.12, 0.04, '#6b5435'); g.ellipse(-6.05, T.leafTop(6.05) + 0.05, 0.08, 0.035, '#5a4630'); g.ellipse(-11.6, T.leafTop(11.6) + 0.02, 0.09, 0.03, '#6b5435');
          g.push().translate(-22.4, T.leafTop(22.4) + 0.02).rotate(0.2); g.rrect(-0.07, -0.01, 0.14, 0.03, 0.012, { fill: '#a08cb0', stroke: INK, lw: 'hair' }); g.rect(0.05, 0.01, 0.06, 0.012, '#a08cb0'); g.pop(); }
      }
      if (px > 12) { g.rect(-34.52 + (s > 0 ? 0 : 0.0), T.leafTop(34.52) - 0.02, 0.45, 0.05, { fill: '#6b6f76', stroke: INK, lw: 'hair' }); if (px > 40) g.dots([-34.42, T.leafTop(34.4) + 0.005, -34.2, T.leafTop(34.2) + 0.005], 0.012, '#c9ced1'); }
      // nose: four hydraulic bolts in the south leaf, sockets in the north
      if (s > 0) {
        if (px > 5) {
          var bx = -34.52 - 0.45 * st.bolt;
          // bolt cylinder: flanged cast body with its gland at the nose end; the tapered steel bolt is the ram
          g.rect(-33.6, 1.84, 1.5, 0.3, { fill: C.mgreen, stroke: INK, lw: 'fine' });
          g.rect(-33.62, 1.8, 0.1, 0.38, { fill: XS.col.shade(C.mgreen, -0.2), stroke: INK, lw: 'hair' }); g.rect(-32.2, 1.8, 0.1, 0.38, { fill: XS.col.shade(C.mgreen, -0.2), stroke: INK, lw: 'hair' });
          g.rect(-33.85, 1.87, 0.25, 0.24, { fill: C.brass, stroke: INK, lw: 'hair' });       // gland
          g.poly([bx, 1.93, bx + 0.12, 1.88, -33.85, 1.88, -33.85, 2.10, bx + 0.12, 2.10, bx, 2.05], { fill: C.bright, stroke: INK, lw: 'fine' });
          if (px > 20) { g.light(bx + 0.15, 2.04, -33.85 - bx - 0.15, 0.04, 0.4); g.line(-32.1, 2.04, -30.6, 2.04, { stroke: C.copper, lw: 1.4 }); g.line(-30.6, 2.04, -30.6, 1.4, { stroke: C.copper, lw: 1.4 }); g.line(-32.1, 1.92, -31.0, 1.92, { stroke: C.copper, lw: 1.2 }); g.line(-31.0, 1.92, -31.0, 1.4, { stroke: C.copper, lw: 1.2 });
            if (px > 40) g.dots([-33.57, 2.12, -33.57, 1.82, -32.15, 2.12, -32.15, 1.82], 0.014, '#c9ced1'); }
        }
      } else if (px > 5) {
        // socket box: a cast-steel bell-mouthed socket for each bolt, faced with a renewable bronze bush
        g.rect(-34.5, 1.8, 0.62, 0.38, { fill: '#3b3f48', stroke: INK, lw: 'fine' }); g.rect(-34.5, 1.88, 0.45, 0.22, { fill: '#17181d' });
        g.poly([-34.5, 1.84, -34.4, 1.88, -34.4, 2.1, -34.5, 2.14], { fill: C.brass, stroke: INK, lw: 'hair' });
      }
      g.pop();
      // fixed pivot bearing: bearing girder cut by the plane, pedestal, ring of live rollers, the 21 in shaft
      sideXf(g, s);
      g.rect(PX - 0.45, 5.6, 0.9, 1.3, { cut: 'steel', lw: 'obj' });
      g.poly([PX - 0.7, 6.9, PX + 0.7, 6.9, PX + 0.5, PY - 0.1, PX - 0.5, PY - 0.1], { fill: C.mgreen, stroke: INK, lw: 'obj' });
      g.circle(PX, PY, 0.62, { fill: '#39424e', stroke: INK, lw: 'obj' });
      if (px > 14) { var rp = []; for (k = 0; k < 20; k++) rp.push(PX + 0.44 * cos(k * PI / 10 - th * 0.5), PY + 0.44 * sin(k * PI / 10 - th * 0.5)); g.dots(rp, 0.055, C.bright); }
      g.circle(PX, PY, 0.27, { fill: C.bright, stroke: INK, lw: 'fine' });
      g.push().translate(PX, PY).rotate(-th); g.rect(-0.05, 0.14, 0.1, 0.14, '#39424e'); g.pop();
      if (px > 16) { g.rect(PX + 0.75, 6.55, 0.5, 0.08, { fill: C.brass, stroke: INK, lw: 'hair' }); g.rect(PX - 0.2, PY + 0.62, 0.14, 0.2, { fill: C.brass, stroke: INK, lw: 'hair' }); }   // drip tray, oil cup
      g.pop();
    });

    /* ================= hydraulic buffers at the foot of the chamber ================= */
    S.mid({ z: 14, name: 'buffers ' + nm, bbox: bb(32.8, -9.1, 36, -6.2), minPx: 4 }, function (g) {
      var th = T.th(s), comp = clamp((th - 85 * DEG) / DEG, 0, 1) * 0.25;
      sideXf(g, s); g.translate(34.0, -8.9); g.rotate(-0.12);
      g.rect(-0.3, 0, 0.6, 1.0, { fill: C.mgreen, stroke: INK, lw: 'obj' }); g.rect(-0.36, 0.9, 0.72, 0.14, { fill: C.mgreen, stroke: INK, lw: 'fine' });
      g.rect(-0.14, 1.0, 0.28, 0.6 - comp, { fill: C.bright, stroke: INK, lw: 'fine' }); g.rect(-0.26, 1.55 - comp, 0.52, 0.12, { fill: '#39424e', stroke: INK, lw: 'fine' });
      if (g.px > 30) { g.rect(0.16, 0.15, 0.08, 0.6, { fill: '#e8eef0', stroke: INK, lw: 'hair' }); g.rect(0.17, 0.16, 0.06, 0.42 + comp * 0.4, '#5f8ea0'); g.rect(-0.3, 0.45, 0.6, 0.05, { fill: '#000', alpha: 0.2 }); g.text('WATER', -0.06, 0.62, { size: 0.08, fill: '#e8e2cf', font: 'mono', minPx: 5 }); }
      g.pop();
    });

    /* ================= pier machinery room: fixed fittings (BACK) ================= */
    S.back({ z: -24, name: 'engine room fit ' + nm, bbox: bb(37.5, 2.3, 50.2, 8.4) }, function (g) {
      var R = T.MR, c = g.ctx, k;
      // pipe trenches under chequer plate; pressure main in from the tower riser, stop valve, branches; return main low down
      K.pipe(g, T.mp(s, [[38.3, 8.3], [38.3, 7.2], [42.4, 7.2], [42.4, 4.1]]), 0.19, { color: C.press, flanges: g.px > 10 });
      K.pipe(g, T.mp(s, [[42.4, 7.2], [46.2, 7.2], [46.2, 3.4]]), 0.12, { color: C.press });
      K.pipe(g, T.mp(s, [[38.75, 8.3], [38.75, 3.0], [47.5, 3.0]]), 0.22, { color: C.ret, flanges: g.px > 10 });
      K.valve(g, s * 40.2, 7.2, 0.5, { type: 'wheel' });
      // gauge board, desk with the engine log, tool rack, rag bin, stove with flue, speaking tube
      g.rect(T.xl(s, 39.2, 1.5), 4.6, 1.5, 0.9, { fill: C.timber, stroke: INK, lw: 'fine' });
      K.table(g, T.xl(s, 38.0, 1.2), R[1], 1.2, { items: 'papers', h: 1.0, color: 'oak' });
      K.stove(g, T.xl(s, 39.5, 0.6), R[1], 0.6, 0.85, { flue: 2.6, fire: true });
      if (g.px > 9) { K.shelf(g, T.xl(s, 48.3, 1.4), 4.0, 1.4, 1.2, { goods: 'parts', rows: 2 }); K.bucket(g, s * 49.3, R[1], { size: 0.4 }); g.line(s * 37.8, 8.3, s * 37.8, 4.2, { stroke: C.brass, lw: 1.3 }); g.circle(s * 37.8, 4.15, 0.08, C.brass); K.bell(g, s * 38.0, 6.6, 0.14, {}); }
      // opening in the room's back wall onto the rack quadrant in the chamber beyond (the pinions bite through it)
      T.rect(g, s, 46.2, 4.1, 3.2, 3.9, { fill: '#4a3c35', stroke: INK, lw: 'fine' }); T.rect(g, s, 46.2, 7.6, 3.2, 0.4, { fill: '#000', alpha: 0.2 });
      // gas pendants
    });
    T.lamps.push([s * 40.5, 7.4, 0.13, 2.4, 8.3], [s * 44, 7.4, 0.13, 2.4, 8.3], [s * 47.6, 7.4, 0.13, 2.4, 8.3], [s * 50, 6.5, 0.12, 2.2], [s * 33.2, 2, 0.12, 2.2], [s * 43.5, 1.8, 0.12, 2]);

    /* ================= pier machinery: engines, gear train, pinions (MID, behind the leaf) ================= */
    var F1 = [PX + 13.3 * cos(-3 * DEG), PY + 13.3 * sin(-3 * DEG)], F2 = [PX + 13.3 * cos(-10 * DEG), PY + 13.3 * sin(-10 * DEG)];
    var dCS = -150 * DEG, CS = [F1[0] + 1.3 * cos(dCS), F1[1] + 1.3 * sin(dCS)], dA = -125 * DEG, EA = [CS[0] + 1.45 * cos(dA), CS[1] + 1.45 * sin(dA)];
    var dI = 185 * DEG, ID = [CS[0] + 1.95 * cos(dI), CS[1] + 1.95 * sin(dI)], dB = -120 * DEG, EB = [ID[0] + 1.0 * cos(dB), ID[1] + 1.0 * sin(dB)];
    T.gearPts = { F1: F1, F2: F2, CS: CS, EA: EA, EB: EB, ID: ID };
    function engine(g, cx, cy, ang, r, tx, ty, bore) {      // three single-acting oscillating cylinders on one three-throw crank
      var k, px = g.px;
      g.poly([tx - 0.9, T.MR[1], tx + 0.9, T.MR[1], tx + 0.5, ty + 0.15, tx - 0.5, ty + 0.15], { fill: C.mgreen, stroke: INK, lw: 'obj' });                 // trunnion standard
      g.poly([cx - 0.75, T.MR[1], cx + 0.75, T.MR[1], cx + 0.3, cy, cx - 0.3, cy], { fill: XS.col.shade(C.mgreen, -0.15), stroke: INK, lw: 'obj' });          // crank pedestal (A-frame)
      for (k = 2; k >= 0; k--) {
        var a = ang + k * 2.0944, qx = cx + r * cos(a), qy = cy + r * sin(a), d = Math.hypot(qx - tx, qy - ty), ux = (qx - tx) / d, uy = (qy - ty) / d, sh = k * 0.07;
        K.bar(g, [[tx + ux * 0.5, ty + uy * 0.5], [qx, qy]], bore * 0.45, C.bright);
        K.bar(g, [[tx - ux * 0.35, ty - uy * 0.35], [tx + ux * 0.95, ty + uy * 0.95]], bore * 1.9, XS.col.shade(C.mgreen, 0.12 - sh * 2), { cap: 'butt' });
        if (px > 20) { g.circle(tx + ux * 0.95, ty + uy * 0.95, bore * 0.6, { fill: C.brass, stroke: INK, lw: 'hair' }); g.circle(qx, qy, 0.07, { fill: C.brass, stroke: INK, lw: 'hair' }); }
      }
      g.circle(tx, ty, 0.16, { fill: C.brass, stroke: INK, lw: 'fine' });
      g.circle(cx, cy, r + 0.12, { fill: '#39424e', stroke: INK, lw: 'obj' }); g.circle(cx + r * cos(ang), cy + r * sin(ang), 0.09, { fill: C.bright, stroke: INK, lw: 'hair' });
      if (px > 12) g.rect(tx - 0.28, ty + 0.2, 0.56, 0.3, { fill: C.brass, stroke: INK, lw: 'hair' });       // valve chest
      // r4: makers' plate, brass oil-cup lids, a sight-feed lubricator dripping onto the crank pins, the greaser's waste, and a lever stand with its pressure gauge
      var dir = tx > cx ? 1 : -1, fl = T.MR[1];
      if (px > 14) {
        g.rrect(cx - 0.3, fl + 0.3, 0.6, 0.2, 0.05, { fill: C.brass, stroke: INK, lw: 'hair' });                  // makers' plate on the A-frame
        if (px > 55) { g.text('ARMSTRONG MITCHELL', cx, fl + 0.44, { size: 0.042, fill: '#3a2a10', minPx: 4, weight: 700 }); g.text('ELSWICK 1893', cx, fl + 0.36, { size: 0.042, fill: '#3a2a10', minPx: 4, weight: 700 }); }
        [[tx, ty + 0.52], [cx - 0.28, cy + 0.18], [cx + 0.28, cy + 0.18]].forEach(function (q) { g.rect(q[0] - 0.05, q[1], 0.1, 0.07, { fill: '#a07a2a', stroke: INK, lw: 'hair' }); g.arc(q[0], q[1] + 0.07, 0.05, 0, PI, { stroke: INK, lw: 'hair' }); g.poly([q[0] - 0.05, q[1] + 0.07, q[0] + 0.05, q[1] + 0.07, q[0], q[1] + 0.12], { fill: C.brass }); });
        var lx = cx - dir * 0.05, ly = cy + 0.55;                                                                  // sight-feed lubricator over the crank
        g.line(lx, cy + 0.2, lx, ly, { stroke: C.brass, lw: 'fine' }); g.rect(lx - 0.07, ly, 0.14, 0.2, { fill: '#cfe0e0', stroke: INK, lw: 'hair' }); g.rect(lx - 0.08, ly + 0.2, 0.16, 0.04, { fill: C.brass, stroke: INK, lw: 'hair' });
        if (px > 30) { var dd = XS.loop(g.t, 1.4, cx); g.circle(lx, ly + 0.15 - dd * 0.12, 0.012, '#b38a2a'); }
        g.poly([cx - dir * 0.55, fl + 0.9, cx - dir * 0.4, fl + 0.95, cx - dir * 0.38, fl + 0.7, cx - dir * 0.5, fl + 0.62, cx - dir * 0.58, fl + 0.72], { fill: '#e8e2cf', stroke: INK, lw: 'hair' });   // cotton waste tucked in the frame
        var sx = tx + dir * 1.15; g.rect(sx - 0.05, fl, 0.1, 1.05, { fill: '#39424e', stroke: INK, lw: 'hair' }); K.gauge(g, sx, fl + 1.15, 0.12, S.state.psi / 1000, {});
        g.line(sx, fl + 0.6, sx + dir * 0.18, fl + 1.0 + (S.state.demand > 0.05 ? 0.05 : -0.1), { stroke: INK, lwWorld: 0.035 }); g.circle(sx + dir * 0.18, fl + 1.0 + (S.state.demand > 0.05 ? 0.05 : -0.1), 0.035, C.brass);
      }
    }
    S.mid({ z: 10, name: 'pier machinery ' + nm, bbox: bb(37.5, 2.4, 50.2, 8.4), minPx: 2.5 }, function (g) {
      var th = T.th(s), aP = th * T.RACKR / T.PINR, aCS = K.meshAngle(aP, 74, 22, dCS), aA = K.meshAngle(aCS, 96, 20, dA), aI = K.meshAngle(aCS, 96, 60, dI), aB = K.meshAngle(aI, 60, 20, dB), px = g.px;
      sideXf(g, s);
      g.clipRect(T.MR[0], T.MR[1] - 0.05, T.MR[2] - T.MR[0] + 0.6, T.MR[3] - T.MR[1] + 0.05);
      // second rack-pinion shaft (driven by the west engine set, in front of the cut)
      K.gear(g, F2[0], F2[1], 0.5, 12, aP + 0.2, { color: '#55595e', hub: 0.2 });
      engine(g, EB[0], EB[1], aB, 0.345, EB[0] - 1.25, 3.05, 0.19);
      engine(g, EA[0], EA[1], aA, 0.345, EA[0] + 1.25, 3.05, 0.216);
      K.gear(g, ID[0], ID[1], 0.75, 60, aI, { color: 'iron', spokes: 5 });
      K.gear(g, EB[0], EB[1], 0.25, 20, aB, { color: 'brass' }); K.gear(g, EA[0], EA[1], 0.25, 20, aA, { color: 'brass' });
      K.gear(g, F1[0], F1[1], 1.0, 74, aP, { color: 'iron', spokes: 6 });
      K.gear(g, CS[0], CS[1], 1.2, 96, aCS, { color: 'darkSteel', spokes: 6 });
      // brake drum and strap on the countershaft, weighted lever
      g.circle(CS[0], CS[1], 0.6, { fill: '#6b6f76', stroke: INK, lw: 'obj' }); if (px > 10) { g.arc(CS[0], CS[1], 0.66, 0.3, PI + 0.6, { stroke: '#2a2630', lw: 2 }); g.line(CS[0] + 0.63, CS[1] + 0.2, CS[0] + 1.5, CS[1] - 0.5, { stroke: INK, lw: 'obj' }); g.rect(CS[0] + 1.4, CS[1] - 0.75, 0.25, 0.3, { fill: '#2a2630' }); }
      K.gear(g, CS[0], CS[1], 0.3, 22, aCS, { color: 'brass' });
      K.gear(g, F1[0], F1[1], 0.5, 12, aP, { color: C.bright, hub: 0.2 });
      g.pop();
    });
    S.mid({ z: 11, name: 'pier gauges ' + nm, bbox: bb(39, 4.5, 41, 5.6), minPx: 14 }, function (g) {
      K.gauge(g, s * 39.55, 5.05, 0.17, S.state.psi / 1000, {}); K.gauge(g, s * 39.95, 5.05, 0.17, T.th(s) / T.OPEN * 0.9 + 0.02, {}); K.gauge(g, s * 40.35, 5.05, 0.17, (s < 0 ? st.hPN : st.hPS), {});
    });

    /* ================= pier accumulators (through the second window) ================= */
    S.mid({ z: 6, name: 'pier accumulators ' + nm, bbox: bb(40.4, -8.1, 46.6, 2.4), minPx: 2.5 }, function (g) {
      var h = s < 0 ? st.hPN : st.hPS, k, A = T.ACC;
      sideXf(g, s); g.clipRect(A[0], A[1], A[2] - A[0], A[3] - A[1]);
      for (k = 0; k < 2; k++) {
        var cx = 42.0 + k * 3.0, hb = -6.9 + 4.6 * clamp(h - k * 0.02, 0, 1), top = hb + 3.4;
        g.rect(cx - 0.28, top, 0.56, 0.9, { fill: C.bright, stroke: INK, lw: 'fine' }); g.rect(cx - 0.2, top, 0.1, 0.9, '#f1f3f4');             // ram
        g.rect(cx - 0.375, -7.8, 0.75, 4.6, { fill: '#39424e', stroke: INK, lw: 'obj' });                                                       // cylinder
        if (g.px > 6) { g.rect(cx - 0.375, -7.8, 0.12, 4.6, { fill: '#556070' }); g.rect(cx - 0.5, -7.85, 1.0, 0.18, { fill: '#2b3038', stroke: INK, lw: 'fine' });            // foot flange
          g.rect(cx - 0.5, -3.35, 1.0, 0.16, { fill: '#2b3038', stroke: INK, lw: 'fine' }); g.rect(cx - 0.34, -3.19, 0.68, 0.14, { fill: C.brass, stroke: INK, lw: 'hair' });   // gland flange and brass gland
          if (g.px > 14) { g.rect(cx - 0.3, -3.27, 0.6, 0.06, '#5a3a22'); for (var b2 = -1; b2 <= 1; b2 += 2) { g.line(cx + b2 * 0.42, -3.35, cx + b2 * 0.42, -3.0, { stroke: INK, lwWorld: 0.03 }); g.rect(cx + b2 * 0.42 - 0.04, -3.02, 0.08, 0.05, INK); }
            if (s > 0) g.text('20 in', cx, -5.4, { size: 0.12, fill: '#cfd3d6', minPx: 5, font: 'mono' }); } }
        g.rect(cx - 1.45, hb, 2.9, 3.4, { fill: '#6b4a3a', stroke: INK, lw: 'obj' }); g.rect(cx + 0.6, hb, 0.85, 3.4, { fill: '#000', alpha: 0.16 });
        if (g.px > 7) for (var y = hb + 0.55; y < top; y += 0.57) g.line(cx - 1.45, y, cx + 1.45, y, { stroke: '#3d2720', lw: 'fine' });
        g.rect(cx - 1.6, top + 0.6, 3.2, 0.26, { fill: '#39424e', stroke: INK, lw: 'obj' }); g.line(cx - 1.4, top + 0.6, cx - 1.4, top, { stroke: INK, lw: 'obj' }); g.line(cx + 1.4, top + 0.6, cx + 1.4, top, { stroke: INK, lw: 'obj' });
      }
      g.pop();
    });

    /* ================= control cabin (on the east cutwater, seen in the tower recess) ================= */
    var CA0 = 32.95, CA1 = 36.3, CY = T.ROAD;
    S.back({ z: -30, name: 'cabin ' + nm, bbox: bb(32.5, 8.9, 36.6, 13.4) }, function (g) {
      var lit = T.lit();
      T.rect(g, s, CA0, CY, CA1 - CA0, 2.9, { fill: '#e7dcbd', stroke: INK, lw: 'obj' }); T.rect(g, s, CA0, CY, CA1 - CA0, 0.9, '#3f5a48');
      g.poly(T.mx(s, [CA0 - 0.25, CY + 2.9, CA1 + 0.25, CY + 2.9, CA1 - 0.5, CY + 3.9, CA0 + 0.5, CY + 3.9]), { fill: C.slate, stroke: INK, lw: 'obj' });
      K.window(g, T.xl(s, CA0 + 0.25, 1.1), CY + 1.2, 1.1, 1.3, { type: 'grid', cols: 2, rows: 2, lit: lit }); K.window(g, T.xl(s, CA0 + 1.9, 1.1), CY + 1.2, 1.1, 1.3, { type: 'grid', cols: 2, rows: 2, lit: lit });
      if (g.px > 12) { K.clock(g, s * (CA0 + 1.62), CY + 2.45, 0.16); K.stove(g, T.xl(s, CA1 - 0.55, 0.42), CY, 0.42, 0.6, { flue: 2.2, fire: true }); K.chair(g, s * (CA1 - 1.0), CY, { type: 'stool' }); }
    });
    S.mid({ z: 16, name: 'cabin levers ' + nm, bbox: bb(32.9, 9, 36.4, 12), minPx: 9 }, function (g) {
      var tau = T.tau(), cols = [C.sigRed, '#2f5fa8', '#22252e', '#6b4a2e', C.sigGreen, '#d6b63c'], k;
      var pulled = [st.closed, st.chain > 0.9 ? 1 : 0, 1 - st.bolt, 0, st.sem, 0], w = s < 0 ? st.wN : st.wS, vl = clamp(w / 0.02, -1, 1);
      for (k = 0; k < 6; k++) { var a = CA0 + 0.5 + k * 0.24, an = (-0.25 + 0.5 * pulled[k]) * s; g.line(s * a, CY + 0.1, s * a + sin(an) * 1.4, CY + 0.1 + cos(an) * 1.4, { stroke: cols[k], lwWorld: 0.07, minLw: 1.2 }); g.circle(s * a + sin(an) * 1.4, CY + 0.1 + cos(an) * 1.4, 0.05, C.bright); }
      for (k = 0; k < 2; k++) { a = CA0 + 2.2 + k * 0.3; an = -vl * 0.4 * s; g.line(s * a, CY + 0.1, s * a + sin(an) * 1.6, CY + 0.1 + cos(an) * 1.6, { stroke: C.bright, lwWorld: 0.08, minLw: 1.4 }); g.circle(s * a + sin(an) * 1.6, CY + 0.1 + cos(an) * 1.6, 0.07, C.brass); }
      g.rect(T.xl(s, CA0 + 0.3, 2.5), CY, 2.5, 0.22, { fill: '#39424e', stroke: INK, lw: 'fine' });
      if (g.px > 24) {
        K.sign(g, T.xl(s, CA0 + 0.2, 0.9), CY + 2.5, 0.9, 0.2, st.bolt > 0.5 ? 'BOLTS IN' : 'BOLTS OUT', { color: '#f3efe2', text: '#27304a', size: 0.11 });
        K.sign(g, T.xl(s, CA0 + 2.05, 1.1), CY + 2.5, 1.1, 0.2, st.chain > 0.9 ? 'ROAD CLOSED' : (s < 0 ? st.hPN : st.hPS) > 0.9 ? 'ACCUMULATORS FULL' : 'CHARGING', { color: '#f3efe2', text: '#27304a', size: 0.1 });
        K.gauge(g, s * (CA0 + 1.4), CY + 2.05, 0.14, T.th(s) / T.OPEN * 0.95, {});
      }
    });
    /* river semaphore (the west cabin's mast, in front of the cut: drawn over the leaf) */
    S.mid({ z: 60, name: 'semaphore ' + nm, bbox: bb(29, 9, 34, 24), minPx: 2.5 }, function (g) {
      var a = s * 31.4, y0 = 9.0, an = -st.sem * 0.78, n = st.night;
      // r4: the mast stands west of the cut (nearer than the road traffic), so it is shown broken off above the vehicles
      g.rect(a - 0.08, y0 + 4.6, 0.16, 8.0, { fill: '#e8e2cf', stroke: INK, lw: 'fine' });
      g.poly([a - 0.14, y0 + 4.75, a - 0.05, y0 + 4.5, a + 0.03, y0 + 4.68, a + 0.14, y0 + 4.45, a + 0.14, y0 + 4.7, a - 0.14, y0 + 4.9], { fill: '#e8e2cf', stroke: INK, lw: 'hair' });
      g.push().translate(a, y0 + 11.9).rotate(s < 0 ? an : -an); if (s > 0) g.scale(-1, 1);
      g.rect(0, -0.16, 1.6, 0.32, { fill: C.sigRed, stroke: INK, lw: 'fine' }); g.rect(1.15, -0.16, 0.14, 0.32, '#f4f1e8'); g.circle(-0.35, 0.05, 0.15, { fill: C.sigRed, stroke: INK, lw: 'hair' }); g.circle(-0.35, -0.3, 0.15, { fill: C.sigGreen, stroke: INK, lw: 'hair' });
      g.pop();
      g.circle(a, y0 + 11.9, 0.1, INK); g.poly([a - 0.2, y0 + 12.6, a + 0.2, y0 + 12.6, a, y0 + 13.1], { fill: '#39424e', stroke: INK, lw: 'hair' });
      if (n > 0.4) K.lamp(g, a - s * 0.38, y0 + 11.9, { type: 'bulb', size: 0.2, pool: 0, glow: st.sem > 0.5 ? C.sigGreen : C.sigRed });
    });

    /* ================= chain barriers: tower portal and abutment arch ================= */
    [33.6, 133.2].forEach(function (ba, bi) {
      S.mid({ z: 62, name: 'barrier ' + nm + bi, bbox: bb(ba - 1.6, 8.4, ba + 1.6, 11), minPx: 5 }, function (g) {
        var up = st.chain, y0 = T.roadY(s * ba), ten = clamp((up - 0.75) / 0.25, 0, 1);
        // far post with the small hydraulic tensioning cylinder; near post lower down the picture (oblique)
        g.rect(s * ba - 0.07, y0, 0.14, 1.15, { fill: '#2a2630', stroke: INK, lw: 'fine' }); g.rect(s * ba - 0.14, y0 + 0.35, 0.1, 0.5, { fill: C.mgreen, stroke: INK, lw: 'hair' });
        if (up > 0.02) { var nx = s * ba + 1.0, ny = y0 + 0.75; g.rect(nx - 0.06, y0 - 0.02, 0.12, 0.95, { fill: '#2a2630', stroke: INK, lw: 'fine' }); K.chain(g, [s * ba, y0 + 1.05], [s * ba + (nx - s * ba) * Math.min(1, up / 0.75), y0 + 1.05 + (ny + 0.15 - y0 - 1.05) * Math.min(1, up / 0.75)], { link: 0.09, sag: 0.3 * (1 - ten) + 0.02 }); }
        else if (g.px > 12) K.chain(g, [s * ba, y0 + 1.05], [s * ba + 0.05, y0 + 0.15], { link: 0.09, sag: 0.02 });
      });
    });

    /* ================= people of the pier ================= */
    var tauF = function () { return T.tau(); }, MRY = T.MR[1];
    function stepY(a) { var p = T.chamberPts(), i; for (i = 6; i < p.length - 4; i += 4) if (a >= p[i - 2] && a <= p[i]) return p[i + 1 - 2]; return -9; }
    S.person({ name: s < 0 ? 'Bert Hollis' : 'Sam Catt', role: 'Bridge driver', costume: T.cos.driver(101 + s), at: [s * (CA0 + 1.75), CY], facing: -s, z: 18,
      note: function (t) { var tau = tauF(); return tau < 0 ? 'Waiting for the bell. Six interlocked levers, two valve handles.' : tau < 52 ? 'Road signals to danger; waiting for the chains.' : tau < 56 ? 'Pulling lever 3: nose bolts out.' : tau < 118 ? 'Valve levers forward: the leaf is rising.' : tau < 208 ? 'Bridge open. Holding her on the buffers.' : tau < 270 ? 'Valve levers back: lowering.' : 'Bolts home, road clear.'; },
      pose: function () { var tau = tauF(); return (tau > 9 && tau < 14) || (tau > 50 && tau < 120) || (tau > 204 && tau < 276) ? 'lever' : tau >= 0 ? 'inspect' : 'stand'; } });
    var idle = function (t) { return s > 0 && tauF() < 0 && T.sigIdle ? T.sigIdle(t) : null; };     // S10 routine (z-life.js)
    S.person({ role: 'Signalman', name: s > 0 ? 'Walter Ince' : undefined, costume: T.cos.driver(111 + s), at: function (t) { var i = idle(t); return [i ? i.x : s * (CA0 + 0.25), CY]; }, facing: function (t) { var i = idle(t); return i ? i.f : -s; }, z: 18, prop: 'telescope',
      note: function (t) { var i = idle(t); return i ? i.note : 'Watching for the black ball that a ship hoists to ask for the bridge.'; },
      pose: function (t) { var i = idle(t); if (i) return i.pose; var tau = tauF(); return tau >= 115 && tau < 122 ? 'wave' : XS.loop(t + s, 23) < 0.55 || (tau >= 0 && tau < 10) ? 'lookout' : 'stand'; } });
    S.person({ name: s < 0 ? 'Alf Pym' : 'George Tibbs', role: "Engine driver's mate", costume: T.cos.greaser(121 + s), at: [s * 40.9, MRY], facing: -s, z: 5,
      note: function () { return S.state.demand > 0.05 ? 'Hand on the stop valve while the engines run.' : 'Standing by the stop valve on the 6 in pressure main.'; }, pose: function () { return S.state.demand > 0.05 ? 'turn' : 'inspect'; } });
    S.walker({ role: 'Greaser', costume: T.cos.greaser(131 + s), z: 5, route: T.mp(s, [[47.2, MRY], [44.2, MRY], [48.9, MRY]]), mode: 'loop', speed: 0.7, prop: 'tool', note: 'Oil for the gear teeth and the crank pins.', stops: [{ i: 0, dur: 6, pose: 'reach', note: 'Oiling the countershaft bearing' }, { i: 1, dur: 5, pose: 'crouch', note: 'Feeling a trunnion for heat' }, { i: 2, dur: 4, pose: 'inspect' }] });
    S.person({ role: 'Fitter', costume: T.cos.greaser(141 + s), at: [s * 45.9, MRY], facing: s, z: 5, hidden: function () { return S.state.demand < 0.02; }, pose: 'lever', note: 'Standing by the strap brake during the lift.' });
    if (s < 0) {
      // north chamber: greaser on the steps (retreats to the refuge before a lift), labourer baling the sump
      S.person({ name: 'Joe Darke', role: 'Chamber greaser', costume: T.cos.greaser(151), z: 55, prop: 'lantern',
        at: function () { var tau = tauF(); return tau > 6 && tau < 284 ? [-50.25, 2.75] : [-44.6, stepY(44.6)]; }, facing: 1,
        pose: function () { var tau = tauF(); return tau > 6 && tau < 284 ? 'stand' : 'inspect'; }, note: function () { var tau = tauF(); return tau > 6 && tau < 284 ? 'In the refuge niche: stand clear when the bell rings.' : 'Looking over the tail girders by lamplight.'; } });
      S.person({ role: 'Labourer', costume: T.cos.labourer(152), at: [-35.75, -9], facing: 1, pose: 'lever', note: 'Hand-pumping the seepage out of the sump.', hidden: function () { var tau = tauF(); return tau > 20 && tau < 280; } });
      S.person({ critter: 'rat', role: 'Rat', at: [-33.6, -9], facing: -1, minPx: 14 });
    } else {
      // south chamber: ballast trimming while idle
      S.person({ role: 'Labourer', costume: T.cos.labourer(153), at: function () { var tau = tauF(); return tau > 20 && tau < 280 ? [50.25, 2.75] : [41.8, stepY(41.8)]; }, facing: -1, carry: 'box', carryHow: 'hands', carryColor: '#5d6b7a', pose: 'carryStand', note: 'A pig of lead weighs about a hundredweight. A few more or less trims the balance of the leaf.' });
      S.person({ role: 'Buffer man', name: 'Ned Pryor', costume: T.cos.greaser(155), at: [35.25, -9], facing: -1, pose: 'inspect', prop: 'lantern', z: 15, minPx: 4, note: 'Hand lamp up to the gauge glass of the hydraulic buffer: the water must stand at the mark before the leaf comes down on it.', hidden: function () { var tau = tauF(); return tau > 20 && tau < 280; } });
      S.person({ role: 'Painter', costume: CO.victWorker(154, { garment: 'overalls', garmentColor: '#d9d2c0' }), at: [47.3, stepY(47.3)], facing: -1, pose: 'reach', prop: 'tool', note: 'Red lead on the chamber ironwork.', hidden: function () { var tau = tauF(); return tau > 20 && tau < 280; } });
    }
    S.person({ role: 'Fitter', costume: T.cos.greaser(161 + s), at: [s * 36.3, 2.9], facing: -s, pose: 'reach', prop: 'tool', z: 55, minPx: 6, note: 'A long-spouted can for the oil cups of the pivot bearing.', hidden: function () { return T.th(s) > 0.02; } });
  });

  /* ---- chamber fittings (BACK): ladders, refuge, pig stack, hazard board ---- */
  S.back({ z: -22, name: 'chamber fittings', minPx: 5 }, function (g) {
    [-1, 1].forEach(function (s) {
      K.ladder(g, s * 32.95, -9, 3.3, { color: 'iron', w: 0.36 });
      T.rect(g, s, 49.7, 2.75, 1.1, 2.1, { fill: '#3f3531', stroke: INK, lw: 'fine' });       // refuge niche
      T.rect(g, s, 36.0, 2.9 - 0.12, 1.3, 0.12, { fill: '#55595e', stroke: INK, lw: 'fine' }); // bearing inspection platform
      if (g.px > 12) K.sign(g, T.xl(s, 36.9, 2.6), 0.9, 2.6, 0.5, 'STAND CLEAR WHEN BELL RINGS', { color: '#f3efe2', text: C.sigRed, size: 0.16 });
      /* round 4: the river-side wall of the chamber was bare boarding. Now: a whitewashed height scale, a gas bracket
         with a tin reflector, the drain main on brackets with drip trays, a tool board, and a ladder up to the gangway
         over the tail pit (the gangway the greasers use to reach the tail girders). */
      var X = function (a, w) { return T.xl(s, a, w || 0); }, k, y;
      T.rect(g, s, 33.75, -8.9, 0.34, 9.6, { fill: '#e9e5da', stroke: INK, lw: 'hair' });                                 // whitewashed scale, feet above the floor
      if (g.px > 14) { var c = g.ctx; c.beginPath(); for (k = 0; k <= 31; k++) { y = -8.9 + k * 0.3048; c.moveTo(s * 33.75, y); c.lineTo(s * (33.75 + (k % 5 ? 0.12 : 0.22)), y); } g.paint({ stroke: INK, lw: 'hair' });
        for (k = 5; k <= 30; k += 5) g.text(String(k), s * 33.98, -8.9 + k * 0.3048 + 0.08, { size: 0.11, fill: INK, minPx: 5, font: 'mono' }); }
      // gas bracket: wall plate, swan-neck arm, fishtail burner, a tin reflector behind it
      g.rect(X(36.2, 0.12), -1.4, 0.12, 0.3, { fill: C.brass, stroke: INK, lw: 'hair' }); g.polyline([[s * 36.26, -1.25], [s * 36.6, -1.25], [s * 36.7, -1.05]], { stroke: C.brass, lwWorld: 0.04, minLw: 0.8 });
      g.poly(T.mx(s, [36.4, -1.45, 37.0, -1.45, 37.1, -0.55, 36.3, -0.55]), { fill: '#c8ccc8', stroke: INK, lw: 'hair' });          // tin reflector
      g.ellipse(s * 36.7, -0.95, 0.07, 0.1, '#ffd98a'); g.ellipse(s * 36.7, -0.97, 0.035, 0.05, '#fff3c8');
      if (g.px > 10) g.ellipse(s * 36.7, -0.95, 0.7, 0.55, { fill: '#ffd98a', alpha: 0.12 });
      // drain main along the wall: brackets every 1.5 m, each with a drip tray (the glands always weep)
      K.pipe(g, [[s * 33.3, -4.6], [s * 40.4, -4.6]], 0.16, { color: C.ret, flanges: g.px > 9, every: 2.4 });
      for (k = 0; k < 5; k++) { var ax = 34.1 + k * 1.5; g.rect(X(ax - 0.05, 0.1), -4.75, 0.1, 0.4, { fill: '#3b3e46', stroke: INK, lw: 'hair' });
        g.poly(T.mx(s, [ax - 0.25, -5.05, ax + 0.25, -5.05, ax + 0.2, -5.17, ax - 0.2, -5.17]), { fill: '#6b6f76', stroke: INK, lw: 'hair' }); if (g.px > 20) g.rect(X(ax - 0.18, 0.36), -5.08, 0.36, 0.03, '#4a5a48'); }
      // tool board: painted outlines so a missing spanner shows
      T.rect(g, s, 34.6, -3.6, 2.4, 1.3, { fill: '#8a6a44', stroke: INK, lw: 'fine' });
      if (g.px > 12) { for (k = 0; k < 5; k++) { var tx = 34.85 + k * 0.42; g.line(s * tx, -2.55, s * tx, -3.3 + (k % 2) * 0.15, { stroke: '#2b2f3a', lwWorld: 0.04 }); g.circle(s * tx, -2.55, 0.06, { stroke: '#2b2f3a', lwWorld: 0.025 }); }
        g.rect(X(36.95 - 0.12, 0.08), -3.35, 0.08, 0.7, '#6b4a2e'); g.rect(X(36.85 - 0.12, 0.28), -2.75, 0.28, 0.1, '#3b3e46');      // hammer
        g.text('TOOLS TO BE RETURNED', s * 35.8, -3.48, { size: 0.08, fill: '#efe6c8', minPx: 5 }); }
      // gangway over the tail pit and the iron ladder up to it
      T.rect(g, s, 37.4, -1.3, 3.0, 0.12, { fill: C.timber, stroke: INK, lw: 'fine' }); K.railing(g, Math.min(s * 37.4, s * 40.4), -1.18, Math.max(s * 37.4, s * 40.4), -1.18, { color: '#3b3e46', h: 0.9, posts: 1.0 });
      K.ladder(g, s * 37.8, -9, -1.2, { color: 'iron', w: 0.36 });
    });
    if (g.px > 8) { for (var i = 0; i < 10; i++) g.rect(39.6 + (i % 4) * 0.42 + (i > 7 ? 0.2 : 0), -6.9 + Math.floor(i / 4) * 0.16, 0.4, 0.15, { fill: '#5d6b7a', stroke: INK, lw: 'hair' }); g.rect(44.5, -1.72, 3.2, 0.1, { fill: C.timber, stroke: INK, lw: 'hair' }); }
  });
  /* ---- round 4: timber step-ladders up the stepped brick of the chamber's landward side (the men stood on bare poché) ---- */
  S.front({ z: 0.6, name: 'chamber stairs', minPx: 6 }, function (g) {
    var p = T.chamberPts(), i;
    [-1, 1].forEach(function (s) {
      for (i = 6; i + 3 < p.length - 2; i += 4) { var na = p[i], py = p[i + 1], ny = p[i + 3]; if (ny - py < 0.3 || na > 50.7) continue; var run = Math.min(0.9 * (ny - py), na - p[i - 2] - 0.05);
        K.stairs(g, s * (na - run), py, s * na, ny, { color: C.timber, thick: 0.12, rail: false }); }
    });
  });
  /* ---- water dripping from the lifting noses ---- */
  [-1, 1].forEach(function (s) {
    S.emitter({ kind: 'drip', at: function () { return T.leafPt(s, 34.3, 1.7); }, rate: 5, life: 1.3, minPx: 5, bbox: s < 0 ? [-37, 3, 1, 44] : [-1, 3, 37, 44], on: function () { var th = T.th(s), w = s < 0 ? S.state.wN : S.state.wS; return th > 0.03 && th < 0.9 && w > 0; } });
  });
});
