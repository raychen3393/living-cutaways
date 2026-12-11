/* COLOSSEUM part — the far half of the bowl, beyond the cut (dossier 2.8).
   Every seat row is an ellipse; looking west in orthographic projection it becomes a horizontal band that ends
   exactly on the two cut profiles. Things at ellipse angle th (0 = west gate) project to x = radius * sin(th). */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, hash = XS.hash, PI = Math.PI, sin = Math.sin, cos = Math.cos;
  var HAZE = '#dfe4de';
  function hz(c, k) { return XS.col.mix(c, HAZE, k == null ? 0.24 : k); }
  var FINK = hz('#1c2436', 0.45);
  C.hz = hz; C.FINK = FINK;
  var PAL = {
    ima: ['#f4efe4', '#f4efe4', '#f4efe4', '#ece4d2', '#e6dcc4'].map(function (c) { return hz(c, 0.1); }),
    media: ['#e6dcc4', '#efe6d0', '#f2ecdc', '#e6dcc4', '#d9c9a6', '#8a6a4a', '#6f8a62', '#efe6d0'].map(function (c) { return hz(c, 0.14); }),
    summa: col.pull.concat(['#b8a98a', '#6b5d50', '#4f5665']).map(function (c) { return hz(c, 0.2); }),
    wood: col.stola.concat(['#e6d9bd', '#8f7d5f', '#b8402f', '#e0a52e']).map(function (c) { return hz(c, 0.3); })
  };
  var SEAT = { ima: hz(col.marble, 0.1), media: hz(col.marbleSh, 0.12), summa: hz('#cfc8b8', 0.2), wood: hz(col.timber, 0.35) };
  var SKIN = hz('#c99a72', 0.2);
  var THS = [-70, -50, -30, -10, 0, 10, 30, 50, 70].map(function (d) { return d * PI / 180; });

  /* base: air of the bowl painted as the far seating in marble; arena wall, west gate, podium beyond */
  S.back({ z: -50, name: 'far bowl base', bbox: [-76, 0, 76, 48.2] }, function (g) {
    var i, x;
    g.path(function (c) { C.bowlPath(c); }, { fill: hz(col.marbleSh, 0.25) });
    /* far arena wall: red-veined marble slabs, parapet, net posts and net, roller */
    g.rect(-24, 0, 48, 3.6, { fill: hz('#cdc3b0', 0.1) });   /* r3: warm grey marble, so the sand below is the brightest strip */
    for (i = 0; i < 24; i++) { x = 23.9 * sin((-88 + i * 7.65) * PI / 180); var w = 3.1 * cos((-88 + i * 7.65) * PI / 180); if (i % 2) g.rect(x, 0.25, Math.max(0.1, w), 3.0, { fill: hz(col.vein, 0.35), alpha: 0.55 }); }
    g.path(function (c) { c.moveTo(-24, 0); for (var xx = -24; xx <= 24; xx += 2) c.lineTo(xx, 0.32 + 0.06 * Math.sin(xx * 1.3)); c.lineTo(24, 0); c.closePath(); }, { fill: '#f6e6b8' });   // sand raked up against the far wall
    g.rect(-24, 3.6, 48, 1.0, { fill: hz(col.marbleSh, 0.1), stroke: FINK, lw: 'fine' }); g.line(-24, 3.6, 24, 3.6, { stroke: FINK, lw: 'fine' });
    g.rect(-24, 4.6, 48, 0.22, { fill: hz('#efe8d8', 0.05), stroke: FINK, lw: 'hair' });            // the ivory roller
    if (g.px > 5) {
      for (i = -9; i <= 9; i++) { x = 24 * sin(i * 10 * PI / 180); g.line(x, 4.6, x, 7.1, { stroke: hz(col.bronze, 0.3), lw: 'fine' }); }
      g.line(-24, 7.1, 24, 7.1, { stroke: hz(col.rope, 0.3), lw: 'hair' });
      if (g.px > 14) { var c = g.ctx; c.beginPath(); for (x = g.visX0(-24); x < g.visX1(24); x += 0.35) { c.moveTo(x, 4.82); c.lineTo(x + 1.3, 7.1); c.moveTo(x + 1.3, 4.82); c.lineTo(x, 7.1); } g.paint({ stroke: hz(col.rope, 0.35), lw: 'hair', alpha: 0.5 }); }
    }
    /* west gate (Porta Triumphalis, traditional name): dark arch on the long axis, 94 m away */
    K.arch(g, 0, 0, 4.6, 2.3, { legs: 3.7, fill: hz('#3a3230', 0.25), color: hz(col.trav, 0.2), thick: 0.5 });
    g.rect(-2.3, 0, 4.6, 0.05, hz(col.sand, 0.1));
    /* service doors in the far wall */
    [-19, -11, 11, 19].forEach(function (dx) { g.rect(dx - 0.4, 0, 0.8, 1.9, { fill: hz('#5a4028', 0.25), stroke: FINK, lw: 'hair' }); });
    /* podium beyond: three platforms seen edge-on, the wall behind them */
    g.rect(-30, 4.3, 60, 1.6, { fill: hz(col.marbleSh, 0.2) }); g.line(-30, 5.9, 30, 5.9, { stroke: FINK, lw: 'hair' });
    if (g.px > 6) { var cc = g.ctx; cc.beginPath(); for (i = 0; i < 150; i++) { x = 27.5 * sin((-80 + i * 1.07) * PI / 180); if (hash(i, 71) < 0.8) cc.rect(x - 0.2, 4.62, 0.4, 0.7); } g.paint({ fill: hz(col.toga, 0.1) });
      if (g.px > 18) { cc.beginPath(); for (i = 0; i < 150; i++) { x = 27.5 * sin((-80 + i * 1.07) * PI / 180); if (hash(i, 71) < 0.8) { cc.moveTo(x + 0.12, 5.42); cc.arc(x, 5.42, 0.12, 0, 6.3); } } g.paint({ fill: SKIN }); } }
    /* balteus walls between the banks */
    g.rect(-37.1, 8.98, 74.2, 2.02, { fill: hz(col.marble, 0.12) }); g.line(-37.1, 8.98, 37.1, 8.98, { stroke: FINK, lw: 'hair' }); g.line(-37.1, 11.0, 37.1, 11.0, { stroke: FINK, lw: 'hair' });
    g.rect(-62.7, 30.8, 125.4, 3.8, { fill: hz(col.travSh, 0.2) }); g.line(-62.7, 30.8, 62.7, 30.8, { stroke: FINK, lw: 'hair' });
  });

  /* the high wall under the summa cavea: doors, windows and statue niches alternating round the ring */
  S.back({ z: -46, name: 'far high wall', bbox: [-51.7, 18.9, 51.7, 23.95] }, function (g) {
    g.rect(-51.6, 18.92, 103.2, 4.98, { fill: hz(col.stucco, 0.16) }); g.rect(-51.6, 18.92, 103.2, 0.9, { fill: hz(col.dado, 0.4) });
    g.line(-51.6, 23.9, 51.6, 23.9, { stroke: FINK, lw: 'fine' }); g.line(-51.6, 18.92, 51.6, 18.92, { stroke: FINK, lw: 'fine' });
    if (g.px < 4) return;
    for (var i = -19; i <= 19; i++) {
      var th = i * 4.5 * PI / 180, x = 51.6 * sin(th), k = cos(th), m = ((i % 3) + 3) % 3;
      if (m === 0) g.rect(x - 0.7 * k, 18.92, 1.4 * k, 2.2, { fill: hz('#3a3230', 0.3), stroke: FINK, lw: 'hair' });
      else if (m === 1) g.rect(x - 0.3 * k, 20.6, 0.6 * k, 0.9, { fill: hz('#4a4440', 0.3), stroke: FINK, lw: 'hair' });
      else { g.rect(x - 0.45 * k, 19.9, 0.9 * k, 1.8, { fill: hz(col.dado, 0.5), stroke: FINK, lw: 'hair' }); if (g.px > 10) g.rect(x - 0.16 * k, 20.0, 0.32 * k, 1.3, hz(col.marble, 0.1)); }
    }
  });

  /* r4: life on the far praecinctio (high wall foot, y 18.92): a painted wedge number over every door, a red border band,
     ushers in green at the doors, latecomers standing in the doorways, a water seller and an awning-shade line */
  function farCo(i, gc) { var o = XS.costume.romanPleb(i, { garmentColor: gc, top: gc }); ['garmentColor', 'top', 'skin', 'hair', 'bottom', 'shoes', 'belt', 'hatColor'].forEach(function (k) { if (typeof o[k] === 'string' && o[k][0] === '#') o[k] = hz(o[k], 0.25); }); return o; }
  S.back({ z: -45.9, name: 'far high wall life', bbox: [-51.7, 18.9, 51.7, 23.95], minPx: 7 }, function (g) {
    var i, th, x, k, m, n = 0, ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
    g.rect(-51.6, 23.2, 103.2, 0.16, { fill: hz('#a8432f', 0.3) }); g.rect(-51.6, 19.82, 103.2, 0.08, { fill: hz('#a8432f', 0.3) });
    for (i = -19; i <= 19; i++) {
      th = i * 4.5 * PI / 180; x = 51.6 * sin(th); k = cos(th); m = ((i % 3) + 3) % 3;
      if (m !== 0) { var h2 = hash(i, 78);
        /* painted panels between the doors: a red frame with a garland swag */
        if (k > 0.3) { g.rect(x - 0.9 * k, 21.85, 1.8 * k, 1.05, { stroke: hz('#a8432f', 0.3), lw: 'fine' }); if (g.px > 10) g.path(function (cc) { cc.moveTo(x - 0.8 * k, 22.75); cc.quadraticCurveTo(x, 22.2, x + 0.8 * k, 22.75); }, { stroke: hz('#5f8a3a', 0.3), lw: 'fine' }); }
        if (g.px > 20 && k > 0.4 && h2 < 0.45) K.person(g, x + (h2 - 0.2) * k, 18.92, { costume: farCo(i + 40, ['#8a7558', '#e9e2d0', '#7d8468', '#b5683f'][i & 3]), pose: h2 < 0.15 ? 'point' : h2 < 0.3 ? 'talk' : 'stand', facing: h2 < 0.22 ? 1 : -1, scale: 0.96, t: 0 });
        continue; }
      if (g.px > 9) g.text(ROM[(i + 19) / 3 | 0], x, 21.55, { size: 0.42, fill: hz('#8a3b2c', 0.25), align: 'center' });
      var h = hash(i, 77);
      if (g.px > 20 && k > 0.45 && h < 0.55) K.person(g, x + (h - 0.3) * 0.5 * k, 18.92, { costume: farCo(i, h < 0.3 ? '#8a7558' : '#e9e2d0'), pose: h < 0.25 ? 'lean' : 'stand', facing: x > 0 ? -1 : 1, scale: 0.95, t: 0 });
      if (g.px > 20 && k > 0.35 && h > 0.4) K.person(g, x + 1.0 * k * (x > 0 ? -1 : 1), 18.92, { costume: farCo(i + 3, '#3f6a4a'), pose: h > 0.8 ? 'point' : 'attention', facing: x > 0 ? -1 : 1, scale: 0.97, t: 0 });
    }
    /* a water seller and two men arguing over a seat on the walkway */
    if (g.px <= 20) return;
    K.person(g, 9.5, 18.92, { costume: farCo(5, '#7d8468'), pose: 'stand', carry: 'pail', facing: 1, scale: 0.95, t: 0 });
    K.person(g, -14.2, 18.92, { costume: farCo(6, '#b5683f'), pose: 'point', facing: 1, scale: 0.97, t: 0 }); K.person(g, -13.5, 18.92, { costume: farCo(7, '#e9e2d0'), pose: 'talk', facing: -1, scale: 0.97, t: 0 });
  });

  /* crowd: one head-and-shoulders mark per spectator, placed at equal steps (0.45 m of bench each) round the ellipse.
     Seen from the cut, a man at angle th shows his shoulders foreshortened to 0.46*cos(th) (min 0.24 side-on). */
  var cache = {}, HAIR = ['#3a2a20', '#5a3f2a', '#24201f', '#6b4a30', '#8a8478'].map(function (c) { return hz(c, 0.15); });
  function heads(bank) {
    if (cache[bank]) return cache[bank];
    var b = C.R[bank], pal = PAL[bank], lists = pal.map(function () { return []; }), hl = HAIR.map(function () { return []; }), k, i;
    for (k = 0; k < b.n; k++) {
      var X = b.x + b.tr * (k + 0.5), y = b.y + b.ri * k, n = Math.round(PI * (X + 8) / 0.45), lastH = -1e9;
      for (i = 1; i < n; i++) {
        var th = -PI / 2 + PI * i / n, ck = cos(th), h = hash(i, k * 7 + b.n);
        if (h > 0.955 || (ck < 0.3 && hash(i, k) > ck * 3.6)) continue;
        var j, skip = false; for (j = 0; j < THS.length; j++) if (Math.abs(th - THS[j]) < 0.016) skip = true;
        if (skip) continue;
        var x = X * sin(th), w = Math.max(0.24, 0.46 * ck), dy = (hash(i, k + 31) - 0.5) * 0.06;
        if (bank === 'media' && k >= 11 && k <= 14 && x > 38.4 && x < 41.6) continue;   // the schoolboys' wedge (people in stories-r2.js)
        lists[Math.floor(hash(k, i * 3 + 1) * pal.length)].push(x, y + dy, w);
        if (x - lastH > 0.2) { hl[Math.floor(hash(i, k * 5 + 2) * HAIR.length)].push(x + (hash(i, k) - 0.5) * 0.04, y + dy); lastH = x; }
      }
    }
    return (cache[bank] = { body: lists.map(function (l) { return new Float32Array(l); }), hair: hl.map(function (l) { return new Float32Array(l); }) });
  }
  C.farHeads = heads;
  ['ima', 'media', 'summa', 'wood'].forEach(function (bank) {
    var b = C.R[bank], XM = b.x + b.tr * b.n, YM = b.y + b.ri * b.n, pal = PAL[bank];
    /* base: the seat rows */
    S.back({ z: -44.5, name: 'far seats ' + bank, bbox: [-XM, b.y, XM, YM + 1.2] }, function (g) {
      var k;
      g.push(); g.clip(function (cc) { C.bowlPath(cc); });
      if (bank === 'wood') g.rect(-75.7, 34.6, 151.4, 6.4, { fill: hz('#5b4a3a', 0.3) });      // the shaded gallery under the portico roof
      for (k = 0; k < b.n; k++) { var X = b.x + b.tr * (k + 1), y = b.y + b.ri * k; g.rect(-X, y, 2 * X, b.ri, { fill: (k % 2) ? SEAT[bank] : XS.col.shade(SEAT[bank], -0.04) }); }
      g.pop();
    });
    /* the people, in 8 slices across so each static item stays cheap and is culled on its own */
    for (var q = 0; q < 8; q++) (function (q) {
      var sx0 = -XM + 2 * XM * q / 8, sx1 = -XM + 2 * XM * (q + 1) / 8;
      S.back({ z: -44, name: 'far crowd ' + bank + ' ' + q, bbox: [sx0 - 0.4, b.y, sx1 + 0.4, YM + 1.2], minPx: 2.2 }, function (g) {
        var c = g.ctx, k, v = g.view, px = g.px, ci, i, L = heads(bank), a;
        var x0 = Math.max(v.x0 - 1, sx0), x1 = Math.min(v.x1 + 1, sx1), y0 = v.y0 - 1, y1 = v.y1 + 1, close = px >= 14;
        if (x1 <= x0) return;
        g.push(); g.clip(function (cc) { C.bowlPath(cc); });
        for (ci = 0; ci < L.body.length; ci++) {
          a = L.body[ci]; c.beginPath();
          for (i = 0; i < a.length; i += 3) { var bx = a[i], by = a[i + 1], bw = a[i + 2]; if (bx < x0 || bx >= x1 || by < y0 || by > y1) continue;
            if (close) { c.moveTo(bx - bw / 2, by + 0.1); c.lineTo(bx - bw / 2, by + 0.6); c.quadraticCurveTo(bx - bw / 2, by + 0.74, bx - bw / 4, by + 0.74); c.lineTo(bx + bw / 4, by + 0.74); c.quadraticCurveTo(bx + bw / 2, by + 0.74, bx + bw / 2, by + 0.6); c.lineTo(bx + bw / 2, by + 0.1); c.closePath(); }
            else c.rect(bx - bw / 2, by + 0.12, bw, 0.62); }
          g.paint({ fill: pal[ci], stroke: px > 30 ? FINK : undefined, lw: 'hair' });
        }
        /* the backs of the row in front: one shadow band per riser, so the rows read as rows of people */
        c.beginPath(); for (k = 0; k < b.n; k++) { var Xk = b.x + b.tr * (k + 1), yk = b.y + b.ri * k; if (yk < y0 || yk > y1) continue; var r0 = Math.max(-Xk, x0), r1 = Math.min(Xk, x1); if (r1 > r0) c.rect(r0, yk, r1 - r0, 0.13); }
        g.paint({ fill: hz('#3a3430', 0.35), alpha: 0.35 });
        /* heads: dark hair blobs at any zoom (the dots that make a crowd), a face disc and hair cap close up */
        var hr = close ? 0.115 : 0.13;
        if (close) { c.beginPath();
          for (ci = 0; ci < L.hair.length; ci++) { a = L.hair[ci]; for (i = 0; i < a.length; i += 2) { if (a[i] < x0 || a[i] >= x1 || a[i + 1] < y0 || a[i + 1] > y1) continue; c.moveTo(a[i] + hr, a[i + 1] + 0.88); c.arc(a[i], a[i + 1] + 0.88, hr, 0, 6.3); } }
          g.paint({ fill: SKIN, stroke: px > 40 ? FINK : undefined, lw: 'hair' }); }
        for (ci = 0; ci < L.hair.length; ci++) {
          a = L.hair[ci]; c.beginPath();
          for (i = 0; i < a.length; i += 2) { var hx = a[i], hy = a[i + 1]; if (hx < x0 || hx >= x1 || hy < y0 || hy > y1) continue;
            if (close) { c.moveTo(hx + hr * 1.05, hy + 0.9); c.arc(hx, hy + 0.9, hr * 1.05, 0, PI); } else c.rect(hx - hr, hy + 0.76, hr * 2, hr * 2); }
          g.paint({ fill: (bank === 'wood' && ci === 4) ? hz('#e9dfc8', 0.2) : HAIR[ci] });
        }
        if (bank === 'summa' && px > 30) { c.beginPath(); a = L.hair[0]; for (i = 0; i < a.length; i += 10) { if (a[i] > 0 && a[i] >= x0 && a[i] < x1) c.rect(a[i] - 0.22, a[i + 1] + 0.98, 0.44, 0.06); } g.paint({ fill: hz('#d8c27a', 0.1) }); }   // straw hats on the sunny side
        g.pop();
      });
    })(q);
    S.back({ z: -43.9, name: 'far scalaria ' + bank, bbox: [-XM, b.y, XM, YM + 1.2] }, function (g) {
      var px = g.px, i, k;
      g.push(); g.clip(function (cc) { C.bowlPath(cc); });
      /* scalaria: radial stairs between the wedges fan out towards the cut */
      for (i = 0; i < THS.length; i++) {
        var s0 = sin(THS[i]), wv = Math.max(0.25, 0.9 * cos(THS[i]));
        g.poly([b.x * s0 - wv / 2, b.y, b.x * s0 + wv / 2, b.y, XM * s0 + wv / 2, YM, XM * s0 - wv / 2, YM], { fill: XS.col.shade(SEAT[bank], 0.06) });
        if (px > 12) for (k = 0; k < b.n * 2; k++) { var f = k / (b.n * 2), xx = (b.x + (XM - b.x) * f) * s0, yy = b.y + (YM - b.y) * f; g.line(xx - wv / 2, yy, xx + wv / 2, yy, { stroke: FINK, lw: 'hair', alpha: 0.6 }); }
      }
      g.pop();
    });
  });

  /* the far crowd reacts too: a sample of one spectator in four throws up both arms (or waves a cloth) when the
     cut-profile figures do, with the same wave travelling outward from the podium at 15 m/s (C.crowdAt) */
  var RX = null;
  function reactors() {
    if (RX) return RX; var o = [], n = 0;
    ['ima', 'media', 'summa', 'wood'].forEach(function (bank) { var H = heads(bank).hair, ci, i;
      for (ci = 0; ci < H.length; ci++) for (i = 0; i < H[ci].length; i += 2) { if ((n++ % 4) !== 0) continue; var x = H[ci][i], y = H[ci][i + 1]; if (Math.abs(x) > 23 && Math.abs(x) < 31 && y < 11) continue; /* not over the boxes */ o.push(x, y, Math.hypot(Math.abs(x) * 0.6, y - 4.6) + 4, n); } });
    return (RX = new Float32Array(o));
  }
  var REACT_ON = { cheer: 1, half: 1, clap: 2, mercy: 3, point: 4, grab: 1, token: 1 };
  S.mid({ z: -5, name: 'far crowd reactions', bbox: [-76, 5, 76, 42], minPx: 3 }, function (g, t) {
    var R = reactors(), c = g.ctx, v = g.view, i, px = g.px, arms = [], cloth = [];
    var any = S.actionRunning('bout') || S.actionRunning('beasts') || S.actionRunning('mountain') || S.actionRunning('parade') || S.actionRunning('sparsio');
    if (!any) { var u0 = XS.loop(t, 14) * 14; if (u0 > 9.9 || u0 < 4.9) return; }    // idle bout: only near its two hits
    c.beginPath();
    var step = px < 9 ? 16 : 4;   /* at overview half the sample is plenty */
    if (XS.rt && XS.rt.cam && XS.rt.cam.moving) step *= 4;   /* r3: a sparser sample while the camera pans */
    var hands = [];
    for (i = 0; i < R.length; i += step) {
      var x = R[i], y = R[i + 1]; if (x < v.x0 - 1 || x > v.x1 + 1 || y < v.y0 - 2 || y > v.y1 + 1) continue;
      var ev = C.crowdAt(S, R[i + 2], R[i + 3]); if (!ev) continue; var k = REACT_ON[ev]; if (!k) continue;
      var w = 0.06 * Math.sin(t * 9 + R[i + 3]);
      /* r4: cheer = short bent arms (shoulder, elbow out, hand up) with hands; clap = forearms meeting in front of the chest
         (the old long strokes met above the head and read as letters "V" and "A") */
      if (k === 1) { w *= 0.6; c.moveTo(x - 0.14, y + 0.58); c.lineTo(x - 0.23, y + 0.72); c.lineTo(x - 0.17 + w, y + 0.9); c.moveTo(x + 0.14, y + 0.58); c.lineTo(x + 0.23, y + 0.72); c.lineTo(x + 0.17 - w, y + 0.9); if (px > 20) hands.push(x - 0.17 + w, y + 0.92, x + 0.17 - w, y + 0.92); }
      else if (k === 2) { var cl = 0.03 + Math.abs(Math.sin(t * 7 + R[i + 3])) * 0.06; c.moveTo(x - 0.15, y + 0.6); c.lineTo(x - 0.16, y + 0.46); c.lineTo(x - cl, y + 0.56); c.moveTo(x + 0.15, y + 0.6); c.lineTo(x + 0.16, y + 0.46); c.lineTo(x + cl, y + 0.56); if (px > 20) hands.push(x - cl, y + 0.56, x + cl, y + 0.56); }
      else if (k === 3) { c.moveTo(x + 0.12, y + 0.95); c.lineTo(x + 0.2 + w, y + 1.4); cloth.push(x + 0.2 + w, y + 1.4); }
      else { c.moveTo(x + 0.12, y + 0.9); c.lineTo(x + 0.08, y + 1.35); }
    }
    g.paint({ stroke: hz('#b07a55', 0.15), lwWorld: 0.055, minLw: 0.9, cap: 'round', join: 'round' });
    if (cloth.length) { c.beginPath(); for (i = 0; i < cloth.length; i += 2) c.rect(cloth[i] - 0.05, cloth[i + 1] - 0.02, 0.26, 0.17); g.paint({ fill: '#f7f4ec' }); }
    if (hands.length) { c.beginPath(); for (i = 0; i < hands.length; i += 2) { c.moveTo(hands[i] + 0.055, hands[i + 1]); c.arc(hands[i], hands[i + 1], 0.05, 0, 6.3); } g.paint({ fill: hz('#c08a62', 0.1) }); }
  });

  /* r4: the far mast heads show above the cloth's top edge (cloth is MID z 7): head, iron band, sheave block and the
     rope lead down onto the cloth, so the far masts read as standing poles that carry the awning */
  S.mid({ z: 8, name: 'far mast heads', bbox: [-79, 54.8, 79, 57.2], minPx: 2 }, function (g) {
    var c = g.ctx, i, x, top = 56.9;
    c.beginPath(); for (i = -59; i <= 59; i++) { x = 78.1 * sin(i * 1.5 * PI / 180); if (Math.abs(x) > 77.6) continue; c.moveTo(x, 55.0); c.lineTo(x, top); }
    g.paint({ stroke: hz(col.timberDk, 0.25), lwWorld: 0.36, minLw: 1 });
    if (g.px > 5) { c.beginPath(); for (i = -59; i <= 59; i++) { x = 78.1 * sin(i * 1.5 * PI / 180); if (Math.abs(x) > 77.6) continue; c.rect(x - 0.24, top - 0.5, 0.48, 0.14); } g.paint({ fill: hz('#3b3a42', 0.25) });
      c.beginPath(); for (i = -59; i <= 59; i++) { x = 78.1 * sin(i * 1.5 * PI / 180); if (Math.abs(x) > 77.6) continue; var d = x > 0 ? -1 : 1; c.moveTo(x + d * 0.15, top - 0.25); c.lineTo(x * 0.975, 55.35); } g.paint({ stroke: hz(col.rope, 0.2), lw: 'hair' }); }
  });

  /* vomitoria in the three ring walls; boys' wedge marker */
  S.back({ z: -42, name: 'far vomitoria', bbox: [-63, 8.9, 63, 33.1], minPx: 3 }, function (g) {
    [[37.1, 8.98, 2.0], [51.6, 18.92, 0], [62.7, 30.8, 2.2]].forEach(function (w) {
      if (!w[2]) return;
      for (var i = -4; i <= 4; i++) { var th = (i * 20 + 10) * PI / 180, k = Math.max(0.3, cos(th)), x = w[0] * sin(th); g.rect(x - 0.8 * k, w[1], 1.6 * k, w[2], { fill: hz('#332c2a', 0.25), stroke: FINK, lw: 'hair' }); }
    });
  });

  /* far colonnade, portico entablature, attic inner face, far masts */
  S.back({ z: -40, name: 'far colonnade', bbox: [-78.3, 34.5, 78.3, 57.2] }, function (g) {
    var i, th, x, k, c = g.ctx;
    g.push(); g.clip(function (cc) { C.bowlPath(cc, 56.5); });
    /* attic inner face above the roof terrace, catwalk, sailors' gear */
    g.rect(-75.7, 42.6, 151.4, 5.5, { fill: hz(col.travSh, 0.22) }); g.rect(-75.7, 47.5, 151.4, 0.6, { fill: hz(col.trav, 0.15), stroke: FINK, lw: 'hair' });
    g.line(-75.7, 46.3, 75.7, 46.3, { stroke: hz(col.timberDk, 0.3), lw: 'fine' });
    if (g.px > 7) for (i = -38; i <= 38; i++) { x = 75.7 * sin(i * 2.25 * PI / 180); g.line(x, 45.6, x, 46.3, { stroke: hz(col.timberDk, 0.3), lw: 'hair' }); }
    /* r3: the attic's 40 windows (one bay in two, foreshortened), flat pilasters between, the socket holes for the masts
       through the cornice, and lamp-black streaks under them */
    if (g.px > 4) { c.beginPath(); for (i = -19; i <= 19; i++) { th = (i * 4.5 + (i % 2 ? 0 : 2.25)) * PI / 180; x = 75.7 * sin(th); k = cos(th); if (i % 2 === 0) c.rect(x - 0.7 * k, 43.6, 1.4 * k, 1.7); } g.paint({ fill: hz('#a9c9de', 0.25), stroke: FINK, lw: 'hair' }); }
    if (g.px > 7) { c.beginPath(); for (i = -38; i <= 38; i++) { th = i * 2.25 * PI / 180; x = 75.7 * sin(th); k = cos(th); c.rect(x - 0.12 * k, 42.6, 0.24 * k, 4.9); } g.paint({ fill: hz(col.trav, 0.2) });
      c.beginPath(); for (i = -59; i <= 59; i++) { th = i * 1.5 * PI / 180; x = 75.7 * sin(th); k = cos(th); c.rect(x - 0.2 * k, 47.62, 0.4 * k, 0.32); } g.paint({ fill: hz('#3a3230', 0.3) }); }
    /* r4: the attic inner face is a working place: rope coils and blocks on the catwalk, belaying pins in a rail, a hauling
       line down from each window, and fleet sailors at intervals along the catwalk (y 46.3) */
    if (g.px > 6) {
      c.beginPath(); for (i = -19; i <= 19; i += 2) { th = (i * 4.5 + 2.25) * PI / 180; x = 75.7 * sin(th); k = cos(th); c.moveTo(x + 0.3 * k, 45.3); c.lineTo(x + 0.4 * k, 42.6); } g.paint({ stroke: hz(col.rope, 0.25), lw: 'hair' });
      for (i = -18; i <= 18; i += 3) { th = i * 4.5 * PI / 180; x = 75.7 * sin(th); k = Math.max(0.35, cos(th)); g.ellipse(x + 0.9 * k, 46.42, 0.32 * k, 0.12, { fill: hz(col.rope, 0.2), stroke: FINK, lw: 'hair' }); g.ellipse(x + 0.9 * k, 46.47, 0.18 * k, 0.05, { fill: hz('#6b5a3a', 0.25) }); }
      c.beginPath(); for (i = -38; i <= 38; i += 2) { x = 75.7 * sin(i * 2.25 * PI / 180); c.moveTo(x, 46.75); c.lineTo(x, 47.05); } g.paint({ stroke: hz(col.timberDk, 0.3), lw: 'fine' });
    }
    if (g.px > 20) for (i = -16; i <= 16; i += 4) { th = (i * 4.5 + 1.1) * PI / 180; x = 75.7 * sin(th); var hh = hash(i, 91), sc = C.cos.sailor(300 + i + 20);
      ['garmentColor', 'top', 'skin', 'hair', 'bottom', 'hatColor'].forEach(function (key) { if (typeof sc[key] === 'string' && sc[key][0] === '#') sc[key] = hz(sc[key], 0.25); });
      K.person(g, x, 46.3, { costume: sc, pose: hh < 0.3 ? 'haul' : hh < 0.6 ? 'lean' : hh < 0.8 ? 'point' : 'stand', facing: hh < 0.5 ? 1 : -1, scale: 0.95, t: 0 }); }
    g.pop();
    /* far masts beyond the wall top */
    /* r3: drawn as 0.4 m timber poles with head blocks (as hairlines they read as rain) */
    c.beginPath(); for (i = -59; i <= 59; i++) { x = 78.1 * sin(i * 1.5 * PI / 180); c.moveTo(x, 48.1); c.lineTo(x, 56.9); } g.paint({ stroke: hz(col.timberDk, 0.35), lwWorld: 0.4, minLw: 1 });
    if (g.px > 8) { c.beginPath(); for (i = -59; i <= 59; i++) { x = 78.1 * sin(i * 1.5 * PI / 180); c.rect(x - 0.26, 56.4, 0.52, 0.16); } g.paint({ fill: hz('#3b3a42', 0.3) }); }
    /* r4: the mast feet: each mast passes through its socket in the cornice (a dark collar and the stone lip), so the
       pole reads as standing on the corbel below and not as a rod hanging from the cloth */
    c.beginPath(); for (i = -59; i <= 59; i++) { x = 78.1 * sin(i * 1.5 * PI / 180); c.rect(x - 0.34, 47.95, 0.68, 0.45); } g.paint({ fill: hz('#4a3d33', 0.3), stroke: FINK, lw: 'hair' });
    /* columns: grey granite and green cipollino alternating, 80 round the ring, about 40 visible */
    for (i = -20; i <= 20; i++) {
      th = i * 4.5 * PI / 180; x = 63.1 * sin(th); k = Math.max(0.35, cos(th));
      var w = 0.8 * (0.6 + 0.4 * k), cc2 = hz(i % 2 ? col.cipollino : col.granite, 0.2);
      g.rect(x - w / 2, 34.6, w, 5.9, { fill: cc2, stroke: FINK, lw: 'hair' }); g.rect(x + w * 0.1, 34.6, w * 0.4, 5.9, { fill: XS.col.shade(cc2, -0.12) });
      g.rect(x - w * 0.7, 40.4, w * 1.4, 0.6, { fill: hz(col.marble, 0.15), stroke: FINK, lw: 'hair' }); g.rect(x - w * 0.65, 34.6, w * 1.3, 0.25, { fill: hz(col.marble, 0.15) });
    }
    g.rect(-63.6, 41.0, 127.2, 1.2, { fill: hz(col.timber, 0.25), stroke: FINK, lw: 'fine' }); g.line(-63.6, 41.5, 63.6, 41.5, { stroke: FINK, lw: 'hair' });
    g.rect(-75.7, 42.2, 151.4, 0.4, { fill: hz(col.lead, 0.3), stroke: FINK, lw: 'hair' });
    /* gallery ends: where the portico roof underside shows beside the last columns */
    [-1, 1].forEach(function (s) { g.rect(Math.min(63.6 * s, 75.7 * s), 41.0, 12.1, 1.2, { fill: hz('#6b543a', 0.25) }); if (g.px > 8) for (var j = 0; j < 13; j++) g.rect(Math.min((64 + j * 0.9) * s, (64.25 + j * 0.9) * s), 41.85, 0.25, 0.35, hz(col.timberDk, 0.2)); });
    /* attic windows lighting the back gangway (one bay in two) */
    if (g.px > 6) for (i = -19; i <= 19; i += 2) { th = (i * 4.5 + 2.25) * PI / 180; x = 75.7 * sin(th); k = cos(th); if (Math.abs(x) < 66) g.rect(x - 0.65 * k, 40.2, 1.3 * k, 0.8, { fill: '#f3f1e2' }); }
  });

  /* ====================== boxes beyond the cut ====================== */
  S.back({ z: -30, name: 'pulvinar', bbox: [-30.5, 3.3, -23.5, 10.3] }, function (g) {
    /* marble box projecting from the podium on the short axis, 6.6 m beyond the cut. Floor y 4.3 */
    g.rect(-30, 3.4, 6, 0.9, { fill: col.marble, stroke: INK, lw: 'obj' }); g.rect(-30, 3.4, 6, 0.25, { fill: col.vein, stroke: INK, lw: 'hair' });
    g.rect(-29.4, 4.3, 4.8, 4.6, { fill: '#6d2e3a' }); g.shade(-29.4, 8.0, 4.8, 0.9, 0.25);   // hanging behind the seats
    if (g.px > 14) for (var q = 0; q < 9; q++) g.line(-29.2 + q * 0.55, 4.4, -29.2 + q * 0.55, 8.8, { stroke: '#57222d', lw: 'hair' });
    [-29.7, -28.1, -25.9, -24.3].forEach(function (x) { K.column(g, x, 4.3, 4.6, { order: 'corinthian', d: 0.3, color: col.marble }); });
    g.path(function (c) { c.moveTo(-30.3, 9.0); c.quadraticCurveTo(-27, 10.3, -23.7, 9.0); c.lineTo(-23.7, 8.7); c.quadraticCurveTo(-27, 9.2, -30.3, 8.7); c.closePath(); }, { fill: col.purple, stroke: INK, lw: 'obj' });
    if (g.px > 10) { for (var j = 0; j < 12; j++) g.poly([-30.2 + j * 0.55, 8.72 + 0.22 * Math.sin(j / 11 * PI), -29.92 + j * 0.55, 8.4 + 0.22 * Math.sin(j / 11 * PI), -29.65 + j * 0.55, 8.74 + 0.22 * Math.sin((j + 1) / 11 * PI)], { fill: col.gilt, stroke: INK, lw: 'hair' }); }
    g.circle(-27, 9.85, 0.22, { fill: col.gilt, stroke: INK, lw: 'fine' });
    /* a dais 0.5 m high so the party is seen over the balustrade; gilded sella for the emperor, benches for the suite */
    g.rect(-29.6, 4.3, 5.2, 0.5, { fill: col.marbleSh, stroke: INK, lw: 'fine' }); g.rect(-29.6, 4.72, 5.2, 0.08, { fill: col.purple, stroke: INK, lw: 'hair' });
    g.rect(-27.45, 4.8, 0.9, 0.46, { fill: col.gilt, stroke: INK, lw: 'fine' }); g.rect(-27.55, 4.8, 0.12, 1.5, { fill: col.gilt, stroke: INK, lw: 'fine' }); g.rect(-27.45, 5.26, 0.9, 0.08, { fill: col.purple, stroke: INK, lw: 'hair' });
    g.rect(-26.2, 4.8, 1.5, 0.46, { fill: col.marbleSh, stroke: INK, lw: 'fine' }); g.rect(-29.3, 4.8, 1.4, 0.46, { fill: col.marbleSh, stroke: INK, lw: 'fine' });
  });
  S.back({ z: -30, name: 'magistrates box', bbox: [23.5, 3.3, 30.5, 9.2] }, function (g) {
    g.rect(24, 3.4, 6, 0.9, { fill: col.marble, stroke: INK, lw: 'obj' });
    [24.3, 29.7].forEach(function (x) { g.rect(x - 0.05, 4.3, 0.1, 4.0, { fill: col.timber, stroke: INK, lw: 'fine' }); });
    g.path(function (c) { c.moveTo(23.8, 8.3); c.quadraticCurveTo(27, 8.9, 30.2, 8.3); c.lineTo(30.2, 8.05); c.quadraticCurveTo(27, 8.45, 23.8, 8.05); c.closePath(); }, { fill: col.linen, stroke: INK, lw: 'obj' });
    g.rect(24.3, 4.3, 5.4, 0.5, { fill: col.marbleSh, stroke: INK, lw: 'fine' }); g.rect(24.75, 4.8, 0.55, 0.46, { fill: '#f6f1e4', stroke: INK, lw: 'fine' }); g.rect(25.55, 4.8, 0.55, 0.46, { fill: '#f6f1e4', stroke: INK, lw: 'fine' });   // curule stools
    g.rect(26.4, 4.8, 3.3, 0.46, { fill: col.marbleSh, stroke: INK, lw: 'fine' });       // the Vestals' bench
  });
  /* the side balustrades of both boxes stand between us and the occupants: MID z 20 (occupants are z 10, people on the cut z 50) */
  S.mid({ z: 20, name: 'box balustrades', bbox: [-30.5, 4.2, 30.5, 5.3], minPx: 3 }, function (g) {
    [-30.1, 23.9].forEach(function (x0) {
      g.rect(x0, 4.3, 6.2, 0.8, { fill: col.marble, stroke: INK, lw: 'fine' }); g.rect(x0, 5.02, 6.2, 0.1, { fill: col.marbleSh, stroke: INK, lw: 'hair' });
      if (g.px > 12) for (var i = 0; i < 14; i++) g.rect(x0 + 0.25 + i * 0.44, 4.42, 0.2, 0.5, { fill: col.marbleSh, stroke: INK, lw: 'hair' });
    });
  });
});
