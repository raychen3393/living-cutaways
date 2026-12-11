/* TYPHOON part — the world around the boat: sky, ice canopy, water column, seabed and geology, wildlife.
   Everything here is drawn in WORLD coordinates (X right, Y up, Y=0 sea surface) through the frame T.env,
   in the dynamic UNDER band (behind the cached boat). Dossier §8. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, hash = XS.hash, sin = Math.sin, cos = Math.cos, TAU = XS.TAU, clamp = XS.clamp, lerp = XS.lerp;
  var E = T.env, VW = {}; T.BOWY = -42;   // r3: bowhead feeds under the ice edge, clear of the drawing sheet
  function W(z, name, fn, minPx) { S.under({ frame: E, z: z, name: name, minPx: minPx || 0 }, function (g, t) { T.viewW(S, g, VW); fn(g, t, VW); }); }

  /* ------------------------------ ice profile ------------------------------ */
  var IT = [[-600, 0.3], [-80, 0.3], [-72, 1.6], [-62, 3.8], [-52, 1.4], [-45, 0.2], [-18.5, 0.2], [-18, 0.08], [190, 0.08], [190.5, 0.25], [292, 0.25], [300, 2.0], [308, 0.25], [700, 0.25]];
  var IB = [[-600, -2.6], [-80, -2.6], [-70, -6.5], [-60, -11.5], [-50, -5], [-45, -1.7], [-18.5, -1.7], [-18, -0.72], [190, -0.72], [190.5, -2.2], [292, -2.2], [300, -6], [308, -2.2], [700, -2.2]];
  T.iceTop = function (X) { return T.interp(IT, X) + 0.08 * XS.noise(X * 0.35, 3); };
  T.iceBot = function (X) { return T.interp(IB, X) + 0.14 * XS.noise(X * 0.5, 7) - (X < -18 || X > 190 ? 0.12 * Math.abs(sin(X * 1.3)) : 0); };
  T.LEAD = [-18, 190];
  var plates = []; (function () { var x = -18, i = 0; while (x < 190) { var w = 5 + hash(i, 4) * 6; if (x + w > 187) w = 190 - x; plates.push({ x: x, w: w, h: hash(i, 9), i: i }); x += w; i++; } })();
  /* top of the boat in world Y at world X (for ice riding up on the hull) */
  /* r4: a broken plate rests on the hull (lowest of three bottom points touches; tilt follows the deck), or floats if it overhangs the boat's ends */
  function rest(x, w, tilt) { var tl = boatTopW(x), tm = boatTopW(x + w / 2), tr = boatTopW(x + w), sw = 0.05 * Math.sin(S.t * XS.TAU / 9); if (tl < -50 || tr < -50) return [-0.72 + sw, tilt * 0.25];
    var r = clamp(Math.atan2(tr - tl, w), -0.7, 0.7) + clamp(tilt, -0.1, 0.1), sn = Math.sin(r); return [Math.max(tl + w / 2 * sn, tm, tr - w / 2 * sn) - 0.02, r]; }
  function boatTopW(X) { var st = S.state; if (X < 0 || X > 172.8) return -99; var y = T.topY(X); if (X > 76.5 && X < 101.5) y = T.interp(T.SAIL, X); return st.Yk + y; }

  /* ------------------------------ SKY ------------------------------ */
  W(-100, 'sky', function (g, t, v) {
    if (v.y1 < -1) return; var x0 = v.x0 - 5, w = v.x1 - v.x0 + 10, i;
    var bands = ['#f2b9a0', '#d9b3a4', '#9fb0a6', '#6a9a98', '#3f7a86', '#356b80', '#2d5a78', '#284a6e', '#253a64', '#232a5a'], ys = [0, 5, 10, 16, 24, 34, 46, 60, 76, 94, 600];
    for (i = 0; i < bands.length; i++) { if (ys[i] > v.y1 || ys[i + 1] < v.y0) continue; g.rect(x0, ys[i], w, ys[i + 1] - ys[i] + 0.05, bands[i]); }
    g.poly([x0, 0, -40, 0, -150, 12, x0, 12], { fill: '#f6c8a0', alpha: 0.55 });
    /* sun with pillar */
    g.rect(-121.2, 0, 2.4, 30, { fill: '#ffe9c4', alpha: 0.28 }); g.ellipse(-120, 9, 2.6, 2.3, { fill: '#fff3d6' }); g.ellipse(-120, 9, 4.2, 3.6, { fill: '#fff3d6', alpha: 0.25 });
    /* aurora: two faint ribbons */
    if (v.y1 > 30) for (i = 0; i < 2; i++) { var pts = [], X; for (X = Math.floor(v.x0 / 20) * 20; X <= v.x1 + 20; X += 20) pts.push([X, 38 + i * 7 + 5 * sin(X * 0.021 + t * TAU / 20 + i * 2) + 2.5 * sin(X * 0.05 - t * 0.2)]); g.spline(pts, { stroke: '#8ff0b0', lwWorld: 5 - i * 1.5, alpha: 0.12 }); g.spline(pts, { stroke: '#c8ffd8', lwWorld: 1, alpha: 0.14 }); }
    if (v.y1 > 28) { var st = []; for (i = 0; i < 14; i++) st.push(150 + hash(i, 1) * 180, 30 + hash(i, 2) * 22); g.dots(st, 0.5 / Math.max(1, g.px * 0.4) + 0.12, { fill: '#f4f1e8' }); }
    /* far ice horizon: a pale line of distant hummocks */
    var c = g.ctx, X2; c.beginPath(); c.moveTo(x0, 0); for (X2 = Math.floor(v.x0 / 14) * 14; X2 < v.x1 + 14; X2 += 14) { c.lineTo(X2, 0.9 + 1.6 * hash(X2, 12)); c.lineTo(X2 + 7, 0.6 + hash(X2, 13)); } c.lineTo(v.x1 + 5, 0); c.closePath(); g.paint({ fill: '#c9d9e4' });
  });

  /* ------------------------------ WATER COLUMN ------------------------------ */
  W(-90, 'sea', function (g, t, v) {
    if (v.y0 > 1) return; var x0 = v.x0 - 5, w = v.x1 - v.x0 + 10, i, c = g.ctx, X;
    if (v.y1 > -30) g.rect(x0, -30, w, 30.2, C.seaS); if (v.y1 > -125 && v.y0 < -30) g.rect(x0, -125, w, 95.1, C.seaM); if (v.y0 < -125) { g.rect(x0, -420, w, 295.1, C.seaD); if (v.y0 < -170) g.rect(x0, -420, w, 250, { fill: '#2a2550', alpha: 0.25 }); }
    /* scalloped band edges */
    if (g.px > 1.2) { c.beginPath(); for (X = Math.floor(v.x0 / 8) * 8; X < v.x1 + 8; X += 8) { c.moveTo(X, -30); c.quadraticCurveTo(X + 4, -32.2, X + 8, -30); } g.paint({ fill: C.seaS }); }
    /* brighter water under the thin lead + light shafts */
    if (v.y1 > -30 && v.y0 < -0.7) g.rect(-18, -30, 208, 29.3, { fill: '#4fb0b8', alpha: 0.22 });
    if (g.px < 25 && v.y1 > -42) for (i = 0; i < 8; i++) { var sx = 2 + i * 24 + 6 * hash(i, 5), sw = 3.5 + 4 * hash(i, 6), a = 0.07 + 0.04 * sin(t * 0.4 + i * 1.7); g.poly([sx, -0.7, sx + sw, -0.7, sx + sw + 15, -42, sx + 13, -42], { fill: '#bfeee6', alpha: a }); }
    /* the layer: a wavering double hairline at 125 m */
    if (v.y0 < -120 && v.y1 > -130 && g.px > 1) { for (i = 0; i < 2; i++) { var pts = []; for (X = Math.floor(v.x0 / 6) * 6; X <= v.x1 + 6; X += 6) pts.push([X, T.LAYER - i * 0.7 + 0.4 * sin((X - 0.3 * t) * TAU / 25 + i)]); g.polyline(pts, { stroke: '#8fb6d6', lw: i ? 'hair' : 'fine', alpha: 0.6 }); } }
  });
  /* marine snow, drifting aft with the boat's way through the water */
  S.state.drift = 0; S.onUpdate(function (t, dt) { var st = S.state; st.drift += dt * (0.05 + st.rpm * 0.05); });
  W(-85, 'marine snow', function (g, t, v) {
    if (v.y0 > -1) return; var cell = g.px > 20 ? 6 : g.px > 8 ? 12 : 30, n = 3, pts = [], ix, iy, k, d = S.state.drift, fall = t * 0.04;
    var x0 = Math.floor((v.x0 - d) / cell), x1 = Math.floor((v.x1 - d) / cell), y0 = Math.floor((v.y0 + fall) / cell), y1 = Math.floor((Math.min(v.y1, -1) + fall) / cell);
    if ((x1 - x0) * (y1 - y0) > 900) return;
    for (ix = x0; ix <= x1; ix++) for (iy = y0; iy <= y1; iy++) for (k = 0; k < n; k++) { var Y = (iy + hash(ix * 3 + k, iy * 7 + 1)) * cell - fall; if (Y > -1.2 || Y < T.SEABED) continue; pts.push((ix + hash(ix + k * 13, iy)) * cell + d, Y); }
    g.dots(pts, Math.max(0.03, 0.8 / g.px), { fill: '#cfe8ee', alpha: 0.45 });
  }, 3);

  /* ------------------------------ SEABED AND GEOLOGY ------------------------------ */
  var SB = [[-700, -262], [-150, -262], [-100, -258], [-60, -249], [-20, -253], [40, -257], [90, -254], [140, -259], [149, -259], [151, -257.9], [153.5, -261], [161.5, -261], [164, -257.9], [166, -259.3], [200, -252], [250, -247], [300, -256], [330, -260], [800, -260]];
  T.bedY = function (X) { return T.interp(SB, X); };
  function bedPoly(dy, bottom, v) { var p = [], i; p.push(v.x0 - 6, bottom); for (i = 0; i < SB.length; i++) p.push(SB[i][0], SB[i][1] + dy); p.push(v.x1 + 6, bottom); return p; }
  W(-80, 'seabed', function (g, t, v) {
    if (v.y0 > -240) return; var i, X, c = g.ctx, bot = Math.min(v.y0 - 5, -330);
    g.poly(bedPoly(-7, bot, v), { fill: '#b7a57f' });
    /* dipping Mesozoic strata */
    g.push(); g.clip(function (c) { var p = bedPoly(-7, bot, v); c.moveTo(p[0], p[1]); for (i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); });
    /* r3: one quiet band of bedrock (a margin, not content): two low-contrast strata and faint bedding lines */
    g.rect(v.x0 - 6, bot, v.x1 - v.x0 + 12, -268 - bot, '#a3967c'); g.rect(v.x0 - 6, -300, v.x1 - v.x0 + 12, 14, { fill: '#958a74', alpha: 0.6 });
    if (g.px > 5) { c.beginPath(); for (i = 0; i < 24; i++) { var yy = -264 - i * 2.6; c.moveTo(v.x0 - 5, yy); c.lineTo(v.x1 + 5, yy); } g.paint({ stroke: INK, lw: 'hair', alpha: 0.12 }); }
    g.pop();
    /* glacial till with dropstones, soft mud on top */
    var till = [], mud = []; for (i = 0; i < SB.length; i++) { till.push(SB[i][0], SB[i][1] - 1); mud.push(SB[i][0], SB[i][1]); } for (i = SB.length - 1; i >= 0; i--) { till.push(SB[i][0], SB[i][1] - 7 - 1.5 * hash(i, 8)); mud.push(SB[i][0], SB[i][1] - 1); }
    g.poly(till, { fill: '#7b6a58', stroke: INK, lw: 'fine' }); g.poly(mud, { fill: '#6f7a5e' });
    g.polyline(SB, { stroke: INK, lw: 'cut' });
    if (g.px > 2.5) { var st = [], x0 = Math.floor(v.x0 / 3) * 3; for (X = x0; X < v.x1; X += 3) { var bx = X + 2 * hash(X, 1), by = T.bedY(bx) - 1.6 - 4.5 * hash(X, 2), r = 0.2 + 0.6 * hash(X, 3) * hash(X, 5); g.ellipse(bx, by, r * 1.3, r, { fill: hash(X, 4) > 0.5 ? '#9a9488' : '#5f5a56', stroke: INK, lw: 'hair' }); } }
    /* boulders proud of the bed, crusted with pink coralline algae; litter; life */
    if (g.px > 3) [[-84, 1.1], [-12, 0.7], [58, 0.9], [92, 1.3], [118, 0.6], [212, 1.0], [262, 0.8]].forEach(function (b) { var by = T.bedY(b[0]); g.ellipse(b[0], by + b[1] * 0.3, b[1], b[1] * 0.62, { fill: '#8f8a80', stroke: INK, lw: 'fine' }); g.ellipse(b[0] - b[1] * 0.2, by + b[1] * 0.62, b[1] * 0.5, b[1] * 0.2, { fill: '#d98fa0' }); if (g.px > 14) { g.line(b[0] + b[1] * 0.5, by + b[1] * 0.7, b[0] + b[1] * 0.6, by + b[1] * 1.3, { stroke: '#e8a070', lw: 1.5 }); g.circle(b[0] + b[1] * 0.6, by + b[1] * 1.35, 0.12, { fill: '#f2c090' }); } });
    if (g.px > 9) {
      var bs = [], xs = Math.floor(v.x0 / 1.5) * 1.5; for (X = xs; X < v.x1; X += 1.5) { var sx = X + hash(X, 21), sy = T.bedY(sx) + 0.05; if (hash(X, 22) > 0.45) { for (i = 0; i < 5; i++) { var a = i * TAU / 5 + hash(X, 23) * 3; g.line(sx, sy, sx + 0.14 * cos(a), sy + 0.05 * Math.abs(sin(a)) + 0.02, { stroke: '#d9b08a', lw: 'hair' }); } } else if (hash(X, 24) > 0.8) g.circle(sx, sy + 0.06, 0.07, { fill: '#7a4a6a', stroke: INK, lw: 'hair' }); }
      for (i = 0; i < 14; i++) { var qx = 60 + i * 1.45, qy = T.bedY(qx); g.sector(qx, qy + 0.02, 0.2, 0, Math.PI, { fill: '#e6c9a8', stroke: INK, lw: 'hair' }); }                 // Iceland scallop bed
      g.circle(182, T.bedY(182) + 0.25, 0.25, { fill: '#e07a2a', stroke: INK, lw: 'fine' }); g.push().translate(24, T.bedY(24) + 0.3).rotate(0.3); g.rrect(-0.45, -0.28, 0.9, 0.56, 0.05, { fill: '#7a4a32', stroke: INK, lw: 'fine' }); g.line(-0.15, -0.28, -0.15, 0.28, { stroke: INK, lw: 'hair' }); g.line(0.15, -0.28, 0.15, 0.28, { stroke: INK, lw: 'hair' }); g.pop();
      g.ellipse(92.9, T.bedY(92.9) + 0.25, 0.3, 0.18, { fill: '#5d6a78', stroke: INK, lw: 'fine' }); g.circle(93.05, T.bedY(92.9) + 0.3, 0.035, { fill: '#f4f1e8' });      // wolffish in its crevice
    }
  });

  /* ------------------------------ ICE CANOPY ------------------------------ */
  function plateDraw(g, X, Yb, w, th, rot, snow, col) { g.push().translate(X + w / 2, Yb + th / 2).rotate(rot); g.rect(-w / 2, -th / 2, w, th, { fill: col || '#bfe0ea', stroke: INK, lw: 'fine' }); if (snow) g.rect(-w / 2, th / 2 - 0.1, w, 0.1, '#ffffff'); if (g.px > 10) { var c = g.ctx, x; c.beginPath(); for (x = -w / 2 + 0.3; x < w / 2; x += 0.45) { c.moveTo(x, -th / 2 + 0.1); c.lineTo(x, th / 2 - 0.16); } g.paint({ stroke: '#8fbdd0', lw: 'hair', dash: [3, 2] }); } g.pop(); }
  W(-70, 'ice canopy', function (g, t, v) {
    if (v.y1 < -14 || v.y0 > 6) return; var c = g.ctx, X, i, st = S.state, step = g.px > 6 ? 1 : 2.5, sw = 0.05 * sin(t * TAU / 9);
    function slab(a, b) { a = Math.max(a, Math.floor(v.x0 / step) * step - step); b = Math.min(b, v.x1 + step); if (b <= a) return; c.beginPath(); c.moveTo(a, T.iceBot(a) + sw); for (X = a; X < b; X += step) c.lineTo(X, T.iceBot(X) + sw); c.lineTo(b, T.iceBot(b) + sw); c.lineTo(b, T.iceTop(b) + sw); for (X = b; X > a; X -= step) c.lineTo(X, T.iceTop(X) + sw); c.lineTo(a, T.iceTop(a) + sw); c.closePath(); g.paint({ fill: C.ice, stroke: INK, lw: 'obj' });
      /* underwater part tinted, snow on top, algae film beneath */
      c.beginPath(); c.moveTo(a, T.iceBot(a) + sw); for (X = a; X < b; X += step) c.lineTo(X, T.iceBot(X) + sw); c.lineTo(b, T.iceBot(b) + sw); c.lineTo(b, Math.min(0, T.iceTop(b))); c.lineTo(a, Math.min(0, T.iceTop(a))); c.closePath(); g.paint({ fill: C.iceK, alpha: 0.75 });
      c.beginPath(); c.moveTo(a, T.iceTop(a) + sw); for (X = a; X < b; X += step) c.lineTo(X, T.iceTop(X) + sw); c.lineTo(b, T.iceTop(b) + sw); g.paint({ stroke: '#ffffff', lwWorld: 0.22, minLw: 1.2 });
      if (g.px > 5) { c.beginPath(); c.moveTo(a, T.iceBot(a) + sw); for (X = a; X < b; X += step) c.lineTo(X, T.iceBot(X) + sw); g.paint({ stroke: '#7d8a4a', lwWorld: 0.07, minLw: 0.8 }); }
      if (g.px > 9) { c.beginPath(); for (X = Math.ceil(a / 0.5) * 0.5; X < b; X += 0.5) { var yb = T.iceBot(X), yt = Math.min(-0.05, T.iceTop(X) - 0.3); if (yt - yb > 0.3) { c.moveTo(X, yb + 0.12); c.lineTo(X, yb + 0.12 + (yt - yb) * (0.3 + 0.5 * hash(X * 2, 5))); } } g.paint({ stroke: '#86b8cc', lw: 'hair', dash: [4, 3] }); }
    }
    slab(-620, T.LEAD[0]); slab(T.LEAD[1], 720);
    /* pressure ridges: jumbled blocks above and (paler) below */
    if (g.px > 2) [[-62, 1], [300, 0.5]].forEach(function (r) { for (i = 0; i < 22; i++) { var bx = r[0] + (hash(i, 31) - 0.5) * 30 * r[1], up = i % 3 === 0, e = 1 - Math.abs(bx - r[0]) / (16 * r[1]); if (e < 0.05) continue; var by = up ? T.iceTop(bx) * (0.3 + 0.6 * hash(i, 32)) : T.iceBot(bx) * (0.15 + 0.8 * hash(i, 33)), w = (1 + 2 * hash(i, 34)) * (0.6 + 0.4 * r[1]); plateDraw(g, bx - w / 2, by, w, 0.5 + 0.7 * hash(i, 35), (hash(i, 36) - 0.5) * 1.6, up, up ? '#e9f5f8' : '#aed6de'); } });
    /* seal breathing holes */
    [-38, 228].forEach(function (hx) { g.poly([hx - 0.3, T.iceTop(hx) + 0.1, hx + 0.3, T.iceTop(hx) + 0.1, hx + 0.55, T.iceBot(hx) - 0.1, hx - 0.55, T.iceBot(hx) - 0.1], { fill: C.seaS, stroke: INK, lw: 'fine' }); g.ellipse(hx + 1.3, T.iceTop(hx) + 0.25, 1.1, 0.35, { fill: '#ffffff', stroke: '#b9cfdc', lw: 'fine' }); });
    /* the refrozen lead: thin grey plates. Broken plates ride up on the hull, tilt and slide; afterwards brash. */
    var br = st.ice, k = clamp(st.breakT / 6, 0, 1), dome = (!br && st.Yk > -27.2) ? 0.4 * clamp((st.Yk + 27.2) / 0.5, 0, 1) : 0;
    for (i = 0; i < plates.length; i++) {
      var p = plates[i], cx = p.x + p.w / 2; if (p.x > v.x1 || p.x + p.w < v.x0) continue;
      var yb = -0.72 + sw, rot = 0, w = p.w, x = p.x, col = '#9fbccb', top = boatTopW(cx), onSail = cx > 76 && cx < 102, a = 1;
      if (dome && onSail) yb += dome * (1 - Math.abs(cx - 89) / 14);
      if (br) {
        var lift = top - yb; w = p.w * (1 - 0.22 * k); x = p.x + p.w * 0.11 * k; rot = (p.h - 0.5) * 0.22 * k;
        if (lift > 0) {
          if (onSail) { var sl = clamp(lift / 2.2, 0, 1); rot = (cx < 89 ? 1 : -1) * 0.9 * sl; x += (cx < 89 ? -1 : 1) * 9 * XS.ease(sl, 'in'); yb = Math.max(yb, boatTopW(clamp(x + w / 2, 0, 172)) ); if (sl >= 1) { x = cx < 89 ? Math.min(x, 76.2 - w) : Math.max(x, 101.8); var R0 = rest(x, w, (p.h - 0.5) * 0.2); yb = R0[0]; rot = R0[1]; } }
          else { if (p.h < 0.42) { a = clamp(1 - (lift - 1.5) / 1.5, 0, 1); x += (lift - 1.5 > 0 ? (lift - 1.5) * 0.8 : 0); } w *= 0.55; if (x + w > 48.5 && x < 58.5) x = x + w / 2 < 53.5 ? 48.5 - w : 58.5; var R1 = rest(x, w, (p.h - 0.5) * 0.24 * clamp(lift / 1.5, 0, 1)); yb = R1[0]; rot = R1[1]; }
        }
      }
      if (a <= 0.02) continue; if (a < 1) g.alpha(a);
      plateDraw(g, x, yb, w, 0.8, rot, false, col); if (a < 1) g.alpha(1);
      if (!br && g.px > 14) { var ff = [], j; for (j = 0; j < 5; j++) ff.push(p.x + hash(i, j) * p.w, 0.12 + sw); g.dots(ff, 0.05, { fill: '#ffffff' }); }
    }
    if (br && g.px > 4) { var bp = []; for (i = 0; i < 60; i++) { var bx2 = -17 + hash(i, 51) * 206; if (bx2 > -1 && bx2 < 174 && st.Yk > -20) continue; bp.push(bx2, -0.15 + 0.2 * hash(i, 52) + 0.06 * sin(t * 1.3 + i)); } g.dots(bp, 0.22, { fill: '#e9f5f8', stroke: INK, lw: 'hair' }); }
    /* r3: jagged edges of the old pack at either side of the lead, with a few tilted blocks piled against them once broken */
    [[T.LEAD[0], 1], [T.LEAD[1], -1]].forEach(function (e) { var X0 = e[0], d = e[1], yb = T.iceBot(X0 - d * 0.6), yt = T.iceTop(X0 - d * 0.6), fl = [X0 - d * 0.6, yt + sw], k; for (k = 0; k <= 6; k++) { var yy = yt - (yt - yb) * k / 6; fl.push(X0 + d * (0.2 + 0.9 * hash(k, X0 | 0)), yy + sw); } fl.push(X0 - d * 0.6, yb + sw); g.poly(fl, { fill: '#cfe6ee', stroke: INK, lw: 'fine' });
      if (br) for (k = 0; k < 4; k++) plateDraw(g, X0 + d * (0.8 + k * 1.3) - 0.8, -0.6 + 0.35 * hash(k, 7) + (k % 2) * 0.3, 1.6, 0.6, d * (0.4 + 0.3 * hash(k, 8)), k % 2 === 0, '#bcd9e4'); });
    /* open crack breathing sea smoke */
    if (!br && g.px > 3) g.rect(29.8, -0.75, 0.5, 0.86, C.seaS);
  });

  /* ------------------------------ WILDLIFE (true size) ------------------------------ */
  function whale(g, x, y, len, dir, ph, o) {      // generic toothed/baleen whale side view, head at +x (flipped by dir)
    var L = len, h = L * (o.fat || 0.2), tail = 0.35 * sin(ph), c = g.ctx; g.push().translate(x, y).scale(dir, 1).rotate(0.05 * sin(ph * 0.5));
    /* r4: flukes are horizontal, so in side view they are a thin blade swept aft (not a fish's vertical fork) */
    function body(c) { c.moveTo(L * 0.5, h * (o.head || 0)); c.bezierCurveTo(L * 0.5, h * 0.7, L * 0.2, h * 0.62, 0, h * 0.5); c.bezierCurveTo(-L * 0.25, h * 0.4, -L * 0.38, h * 0.12 + tail * h * 0.3, -L * 0.46, tail * h + h * 0.04);
      c.quadraticCurveTo(-L * 0.53, tail * h * 1.3 + h * 0.1, -L * 0.6, tail * h * 1.45 + h * 0.02); c.quadraticCurveTo(-L * 0.53, tail * h * 1.3 - h * 0.05, -L * 0.45, tail * h - h * 0.08);
      c.bezierCurveTo(-L * 0.3, -h * 0.3, -L * 0.1, -h * 0.5, L * 0.15, -h * 0.48); c.bezierCurveTo(L * 0.35, -h * 0.46, L * 0.5, -h * 0.4, L * 0.5, h * (o.head || 0)); c.closePath(); }
    c.beginPath(); body(c); g.paint({ fill: o.col, stroke: INK, lw: 'fine' });
    if (L * g.px > 14) { g.push().translate(L * 0.17, -h * 0.3).rotate(0.5 + 0.15 * sin(ph)); g.path(function (c) { c.moveTo(0, h * 0.07); c.quadraticCurveTo(-L * 0.07, h * 0.09, -L * 0.15, -h * 0.01); c.quadraticCurveTo(-L * 0.08, -h * 0.1, 0, -h * 0.07); c.closePath(); }, { fill: XS.col.shade(o.col, -0.18), stroke: INK, lw: 'hair' }); g.pop(); g.circle(L * 0.36, h * 0.08, Math.max(0.03, L * 0.008), { fill: INK }); if (o.chin) g.ellipse(L * 0.4, -h * 0.3, L * 0.07, h * 0.1, { fill: '#e9eef0' }); if (o.mouth) g.quad(L * 0.5, h * 0.05, L * 0.34, h * 0.42, L * 0.2, -h * 0.18, { stroke: INK, lw: 'hair' }); if (o.melon) g.ellipse(L * 0.42, h * 0.34, L * 0.07, h * 0.24, { fill: XS.col.shade(o.col, 0.25) }); }
    if (o.bow && L * g.px > 30) {   /* r3 bowhead: baleen under the arched mouth line, big white chin with grey spots, blowhole bump, white tail-stock */
      var cc = g.ctx, u, P0 = [L * 0.5, h * 0.05], P1 = [L * 0.3, h * 0.78], P2 = [L * 0.1, -h * 0.22], B = function (s, k) { return (1 - s) * (1 - s) * P0[k] + 2 * (1 - s) * s * P1[k] + s * s * P2[k]; };
      cc.beginPath(); for (u = 0.05; u < 0.8; u += 0.045) { var bx = B(u, 0), by = B(u, 1); cc.moveTo(bx, by); cc.lineTo(bx, Math.max(by - h * 0.3, -h * 0.3)); } g.paint({ stroke: '#6a5a46', lw: 'hair' });
      g.quad(P0[0], P0[1], P1[0], P1[1], P2[0], P2[1], { stroke: '#10141c', lw: 'obj' });
      g.circle(L * 0.36, h * 0.08, Math.max(0.05, L * 0.012), { fill: o.col }); g.circle(L * 0.06, -h * 0.1, Math.max(0.03, L * 0.008), { fill: '#0a0c10' });
      g.push(); g.clip(function (c) { body(c); }); g.ellipse(L * 0.43, -h * 0.3, L * 0.09, h * 0.16, { fill: '#eef0ea' }, 0.15); if (L * g.px > 80) g.dots([L * 0.41, -h * 0.22, L * 0.45, -h * 0.29, L * 0.4, -h * 0.33, L * 0.46, -h * 0.2], L * 0.006, { fill: '#5a5f6a' }); g.pop(); g.quad(P0[0], P0[1], P1[0], P1[1], P2[0], P2[1], { stroke: '#10141c', lw: 'obj' });
      g.ellipse(L * 0.27, h * 0.56, L * 0.035, h * 0.07, { fill: o.col, stroke: INK, lw: 'hair' }); g.push(); g.clip(function (c) { body(c); }); g.ellipse(-L * 0.36, -h * 0.02, L * 0.05, h * 0.12, { fill: '#d9dcd6', alpha: 0.75 }); g.pop();
    }
    g.pop();
  }
  function seal(g, x, y, len, dir, up, col) { g.push().translate(x, y).scale(dir, 1); g.path(function (c) { c.moveTo(-len * 0.5, 0.02); c.quadraticCurveTo(-len * 0.3, len * 0.28, 0, len * 0.26); c.quadraticCurveTo(len * 0.3, len * 0.26, len * 0.42, len * (0.12 + 0.22 * up)); c.lineTo(len * 0.5, len * (0.1 + 0.22 * up)); c.quadraticCurveTo(len * 0.4, 0, len * 0.2, 0); c.closePath(); }, { fill: col, stroke: INK, lw: 'fine' }); if (len * g.px > 20) { g.circle(len * 0.44, len * (0.16 + 0.22 * up), 0.02, { fill: INK }); g.line(-len * 0.5, 0.03, -len * 0.6, 0.12, { stroke: INK, lw: 'fine' }); } g.pop(); }
  function bear(g, x, y, s, dir, ph, sit) { var c1 = '#efe6c8', L = 2.4 * s, H = 1.3 * s, i; g.push().translate(x, y).scale(dir, 1);
    if (sit) { g.ellipse(-L * 0.1, H * 0.42, L * 0.26, H * 0.44, { fill: c1, stroke: INK, lw: 'fine' }); g.ellipse(L * 0.12, H * 0.95, L * 0.14, H * 0.2, { fill: c1, stroke: INK, lw: 'fine' }, -0.3); g.rect(-L * 0.02, 0, L * 0.09, H * 0.4, { fill: c1, stroke: INK, lw: 'hair' }); }
    else { for (i = 0; i < 4; i++) { var lx = (i < 2 ? -L * 0.3 : L * 0.22) + (i % 2) * L * 0.08, sw = 0.25 * sin(ph + (i % 2 ? Math.PI : 0) + (i < 2 ? 0 : 1.5)); g.push().translate(lx, H * 0.55).rotate(sw); g.rrect(-L * 0.055, -H * 0.55, L * 0.11, H * 0.58, L * 0.04, { fill: i % 2 ? XS.col.shade(c1, -0.12) : c1, stroke: INK, lw: 'hair' }); g.pop(); }
      g.path(function (c) { c.moveTo(-L * 0.45, H * 0.6); c.quadraticCurveTo(-L * 0.42, H * 1.05, -L * 0.1, H); c.quadraticCurveTo(L * 0.2, H * 0.98, L * 0.38, H * 0.82); c.lineTo(L * 0.56, H * 0.7); c.lineTo(L * 0.56, H * 0.58); c.quadraticCurveTo(L * 0.3, H * 0.4, 0, H * 0.42); c.quadraticCurveTo(-L * 0.35, H * 0.4, -L * 0.45, H * 0.6); c.closePath(); }, { fill: c1, stroke: INK, lw: 'fine' });
      if (L * g.px > 12) { g.circle(L * 0.555, H * 0.64, 0.035 * s, { fill: INK }); g.circle(L * 0.46, H * 0.74, 0.025 * s, { fill: INK }); g.circle(L * 0.4, H * 0.86, 0.05 * s, { fill: c1, stroke: INK, lw: 'hair' }); } }
    g.pop(); }
  W(-60, 'wildlife under water', function (g, t, v) {
    var st = S.state, i, sc = -45 * clamp((st.Yk + 68) / 30, 0, 1);
    /* beluga pod */
    if (v.x0 < -20 && v.y0 < -10) for (i = 0; i < 7; i++) { var u = XS.pingpong(t + i * 9, 150), X = -138 + 62 * XS.smooth(u) + i * 3.2 + sc, dir = (XS.loop(t + i * 9, 150) < 0.5 ? 1 : -1), calf = i > 4, br = XS.loop(t + i * 21, 147), Y = -34 + 9 * sin(t * 0.11 + i * 1.3) + (i % 3) * 5 - (calf ? 2 : 0); if (br < 0.08) Y = lerp(Y, -3.2, sin(br / 0.08 * Math.PI)); whale(g, X, Y, calf ? 2 : 3.6 + 0.4 * hash(i, 2), dir, t * 2.2 + i, { col: calf ? '#aab4bc' : '#f1f3ee', fat: 0.22, head: 0.1, melon: true }); }
    /* bowhead */
    var bu = XS.pingpong(t, 325), bX = 320 - 110 * bu; if (v.x1 > 180) whale(g, bX, T.BOWY + 3 * sin(t * 0.07), 15, XS.loop(t, 325) < 0.5 ? -1 : 1, t * TAU / 6, { col: '#2a3040', fat: 0.3, head: 0.15, chin: false, mouth: false, bow: true });
    T.bowheadX = bX;
    /* ringed seal hunting under its hole, polar cod school */
    var sx = -34 + 7 * sin(t * 0.23), sy = -9 + 4 * sin(t * 0.31); seal(g, sx, sy, 1.3, cos(t * 0.23) > 0 ? 1 : -1, 0, '#8a8f8a');
    if (g.px > 4 && v.x0 < 30 && v.y1 > -14) { var flee = clamp((st.Yk + 40) / 20, 0, 1) * 14; for (i = 0; i < 46; i++) { var fx = -28 + 36 * hash(i, 61) + 2.5 * sin(t * 0.5 + i) - flee, fy = -3.2 - 4.6 * hash(i, 62) + 0.3 * sin(t * 0.9 + i * 2); K.fish(g, fx, fy, 0.22, { facing: sin(t * 0.2 + i) > 0 ? 1 : -1, phase: t * 3 + i, color: '#b9a98c' }); } }
    /* lion's mane jellyfish */
    if (g.px > 2.5) { var jx = 140 + 3 * sin(t * 0.05), jy = -40 + 0.4 * sin(t * 1.9), pu = 0.3 + 0.06 * sin(t * 1.9); g.sector(jx, jy, pu, 0, Math.PI, { fill: '#d98a5a', stroke: INK, lw: 'fine', alpha: 0.85 }); for (i = 0; i < 7; i++) g.bezier(jx - 0.25 + i * 0.08, jy, jx - 0.4 + i * 0.1, jy - 1.2, jx + 0.3 * sin(t + i), jy - 2.6, jx - 0.3 + i * 0.12 + 0.4 * sin(t * 0.7 + i), jy - 4, { stroke: '#e8b08a', lw: 'hair', alpha: 0.8 }); }
    /* Greenland shark, cod and haddock over the bed, halibut on it */
    if (v.y0 < -225) { var shx = 40 + 50 * XS.pingpong(t, 340); whale(g, shx, -236, 4, XS.loop(t, 340) < 0.5 ? 1 : -1, t * 0.8, { col: '#6a665e', fat: 0.14, head: 0.05 });
      if (g.px > 2.5) for (i = 0; i < 25; i++) { var cx = 100 + 160 * hash(i, 71) + 8 * sin(t * 0.07 + i), cy = -236 - 12 * hash(i, 72) + sin(t * 0.3 + i); K.fish(g, cx, Math.max(cy, T.bedY(cx) + 1), 0.6 + 0.3 * hash(i, 73), { facing: cos(t * 0.07 + i) > 0 ? 1 : -1, phase: t * 2 + i, color: '#8a8f72' }); }
      if (g.px > 6) [112, 176, 238].forEach(function (hx) { g.ellipse(hx, T.bedY(hx) + 0.07, 0.42, 0.08, { fill: '#5f5a4a', stroke: INK, lw: 'hair' }); }); }
  });
  W(-58, 'wildlife on the ice', function (g, t, v) {
    if (v.y1 < -1) return; var st = S.state, i, sf = st.Yk > -24;
    /* ringed seal at its hole (dives when the boat breaks through) */
    if (!sf) seal(g, -36, T.iceTop(-36) + 0.05, 1.3, -1, XS.loop(t, 8) < 0.25 ? 1 : 0, '#8a8f8a');
    seal(g, 196, T.iceTop(196) + 0.05, 2.3, 1, XS.loop(t, 13) < 0.2 ? 0.8 : 0.1, '#7d7468');
    /* walrus pair */
    [-141, -137.6].forEach(function (wx, k) { var y = T.iceTop(wx); g.ellipse(wx, y + 0.5, 1.5, 0.55, { fill: '#8a5f48', stroke: INK, lw: 'fine' }); g.circle(wx + 1.25, y + 0.75 + (k ? 0.08 * sin(t * 2) : 0), 0.38, { fill: '#96694f', stroke: INK, lw: 'fine' }); if (g.px > 8) { g.line(wx + 1.45, y + 0.55, wx + 1.5, y + 0.2, { stroke: '#f4f1e8', lw: 1.5 }); g.line(wx + 1.3, y + 0.52, wx + 1.33, y + 0.2, { stroke: '#f4f1e8', lw: 1.5 }); } });
    /* polar bear and two cubs: walk in from the right, sit by the seal hole, walk back */
    var u = XS.loop(t, 400), bx, dir = -1, sit = false, stare = sf && st.Yk > -16;
    if (u < 0.32) bx = lerp(302, 231, u / 0.32); else if (u < 0.68) { bx = 231; sit = true; } else { bx = lerp(231, 302, (u - 0.68) / 0.32); dir = 1; }
    if (stare) { sit = true; dir = -1; }
    var by = T.iceTop(bx) + 0.12; bear(g, bx, by, 1, dir, bx * 2.2, sit);
    for (i = 0; i < 2; i++) { var cxb = bx - dir * (2.6 + i * 1.5) + 0.3 * sin(t * 0.7 + i); if (stare) { g.push().translate(cxb, T.iceTop(cxb) + 0.1).rotate(dir * -1.1); bear(g, 0, 0, 0.36, dir, 0, false); g.pop(); } else bear(g, cxb, T.iceTop(cxb) + 0.1, 0.36, dir, cxb * 6, sit && i === 0); }
    if (g.px > 6) { var tr = [], X; for (X = bx + 1.5; X < 303; X += 0.7) tr.push(X, T.iceTop(X) + 0.13); g.dots(tr, 0.05, { fill: '#b9cfdc' }); }
    if (g.px > 10 && XS.loop(t, 4) < 0.35) g.circle(bx + dir * 1.6, by + 1.1 + XS.loop(t, 4), 0.12 + 0.3 * XS.loop(t, 4), { fill: '#ffffff', alpha: 0.5 });
    /* gulls */
    for (i = 0; i < 6; i++) { var a = t * (0.22 + 0.04 * i) + i * 2.1, gx = 60 + i * 26 + 22 * cos(a), gy = 12 + (i % 3) * 5 + 5 * sin(a * 1.3); K.bird(g, gx, gy, i < 4 ? 1.1 : 1.5, { facing: -sin(a) > 0 ? 1 : -1, phase: t * 5 + i, color: i < 4 ? '#ffffff' : '#e3e6ea' }); }
    /* spindrift: low snow streaks */
    if (g.px > 3) { var c = g.ctx, k; c.beginPath(); for (k = 0; k < 40; k++) { var px = v.x0 + ((hash(k, 91) * 600 + t * 4 * (0.7 + 0.6 * hash(k, 92))) % (v.x1 - v.x0 + 20)) - 10; if (px > -18 && px < 190 && st.ice) continue; var py = T.iceTop(px) + 0.25 + 0.5 * hash(k, 93); c.moveTo(px, py); c.lineTo(px + 1.6, py + 0.05); } g.paint({ stroke: '#ffffff', lw: 'fine', alpha: 0.7 }); }
  });

  /* ------------------------------ sonar: incoming sound arcs and the active ping (FX) ------------------------------ */
  S.fx({ frame: E, z: 5, name: 'sound arcs', minPx: 1.2 }, function (g, t) {
    var st = S.state, bow = T.s2w(S, 7.6, 4.6), i, q = 1 - 0.5 * st.quiet;
    function arcs(sx, sy, per, n, col, a0) { var d = Math.hypot(sx - bow[0], sy - bow[1]), ang = Math.atan2(bow[1] - sy, bow[0] - sx), j, mute = (sy > T.LAYER) !== (bow[1] > T.LAYER) ? 0.4 : 1; for (j = 0; j < n; j++) { var r = ((t + j * per / n) % per) * 40; if (r > d) continue; g.arc(sx, sy, r, ang - 0.22, ang + 0.22, { stroke: col, lw: 'fine', alpha: a0 * mute * (1 - r / d * 0.6) }); } }
    /* r4: the passive arcs stop at the light hull (clip = big box minus the boat outline, opposite winding) */
    if (g.px <= 20) { g.push(); g.clip(function (c) {
      c.moveTo(-2000, -2000); c.lineTo(2000, -2000); c.lineTo(2000, 2000); c.lineTo(-2000, 2000); c.closePath();
      var pts = [], k, P; T.TOP.forEach(function (q) { if (q[0] > 75 && q[0] < 103) return; if (q[0] >= 103 && !pts.sail) { pts.push([75.5, 18], [76.5, 26.6], [101.8, 26.6], [102.6, 18]); pts.sail = 1; } pts.push(q); });
      for (k = T.KEEL.length - 1; k >= 0; k--) pts.push(T.KEEL[k]);
      var area = 0, W = pts.map(function (q) { return T.s2w(S, q[0], q[1]); }); for (k = 0; k < W.length; k++) { P = W[(k + 1) % W.length]; area += W[k][0] * P[1] - P[0] * W[k][1]; }
      if (area > 0) W.reverse(); c.moveTo(W[0][0], W[0][1]); for (k = 1; k < W.length; k++) c.lineTo(W[k][0], W[k][1]); c.closePath();
    });
    arcs(-100 - 45 * clamp((st.Yk + 68) / 30, 0, 1), -34, 7, 3, '#e9fbff', 0.5); if (T.bowheadX) arcs(T.bowheadX - 6, T.BOWY, 25, 2, '#c9d8ff', 0.5); arcs(-60, -9, 11, 2, '#ffffff', 0.4);
    g.pop(); }
    var pt = t - st.pingT; if (pt >= 0 && pt < 9) { var R = pt * 60, fa = 1 - pt / 9; [[1, 'cut', 0.9], [0.9, 'obj', 0.55], [0.8, 'fine', 0.35]].forEach(function (r) { if (R * r[0] > 0.5) g.circle(bow[0], bow[1], R * r[0], r[1] === 'cut' ? { stroke: '#ffffff', lwWorld: 0.6, minLw: 1.6, alpha: r[2] * fa } : { stroke: '#ffffff', lw: r[1], alpha: r[2] * fa }); }); if (pt < 0.4) g.circle(bow[0], bow[1], 3 + pt * 20, { fill: '#ffffff', alpha: 0.5 * (1 - pt / 0.4) });
      [[-60, -11.5], [bow[0], T.SEABED], [T.bowheadX || 280, T.BOWY]].forEach(function (e) { var d = Math.hypot(e[0] - bow[0], e[1] - bow[1]), rr = (pt - d / 60) * 60; if (rr > 0 && rr < d) { var an = Math.atan2(bow[1] - e[1], bow[0] - e[0]); g.arc(e[0], e[1], rr, an - 0.4, an + 0.4, { stroke: '#ffe9a0', lw: 'obj', alpha: 0.8 * (1 - rr / d * 0.5) }); if (rr > 4) g.arc(e[0], e[1], rr * 0.93, an - 0.35, an + 0.35, { stroke: '#ffe9a0', lw: 'fine', alpha: 0.5 }); } }); }
    /* ice sounders: three upward beams from the boat with a travelling tick; depth sounder downward */
    if (st.quiet < 0.5 && g.px > 2 && st.Yk < -27) { var fast = st.man === 'surface' && st.mt < 12, per = fast ? 0.6 : 2; [[79, 25.4], [40, 17], [130, 16]].forEach(function (p, k) { var w = T.s2w(S, p[0], p[1]), top = -0.72, f = XS.pingpong(t + k * 0.3, per); g.line(w[0], w[1], w[0], top, { stroke: '#e9fbff', lw: 'hair', dash: [2, 4], alpha: 0.6 }); g.circle(w[0], lerp(w[1], top, f), 0.25, { fill: '#e9fbff', alpha: 0.8 }); });
      var d0 = T.s2w(S, 36, 0), f2 = XS.pingpong(t, 4); g.line(d0[0], d0[1], d0[0], T.bedY(d0[0]), { stroke: '#e9fbff', lw: 'hair', dash: [2, 5], alpha: 0.45 }); g.circle(d0[0], lerp(d0[1], T.bedY(d0[0]), f2), 0.3, { fill: '#e9fbff', alpha: 0.7 }); }
    /* upward TV lamp cone while searching for thin ice */
    if (st.tv > 0.05) { var w2 = T.s2w(S, 88.5, 26); g.poly([w2[0] - 0.3, w2[1], w2[0] + 0.3, w2[1], w2[0] + 5, -0.7, w2[0] - 5, -0.7], { fill: '#fff6c8', alpha: 0.16 * st.tv }); }
  });

  /* ------------------------------ r3: close-zoom life of the ice underside and the sea floor ------------------------------ */
  W(-69, 'ice close detail', function (g, t, v) {
    if (v.y1 < -14 || v.y0 > 3) return; var st = S.state, c = g.ctx, X, a = Math.max(v.x0, -600), b = Math.min(v.x1, 700), sw = 0.05 * sin(t * TAU / 9), alg = [], brine = [], i;
    if (b - a > 80) return;
    function lim(X) { var lead = X > T.LEAD[0] && X < T.LEAD[1]; if (lead && st.ice) return null; return lead ? [-0.72 + sw, 0.08 + sw, true] : [T.iceBot(X) + sw, T.iceTop(X) + sw, false]; }
    c.beginPath();
    for (X = Math.floor(a / 0.3) * 0.3; X < b; X += 0.3) { var L = lim(X); if (!L) continue; var h1 = hash(X * 10 | 0, 3), bot = L[0];
      c.moveTo(X, bot + 0.02); c.lineTo(X + 0.08, bot - 0.05 - 0.07 * h1); c.lineTo(X + 0.15, bot + 0.02); c.lineTo(X + 0.22, bot - 0.03 - 0.04 * hash(X * 10 | 0, 4)); c.lineTo(X + 0.3, bot + 0.02);
      if (h1 > 0.45) brine.push([X + 0.12, bot + 0.08, Math.min(0.9, (L[1] - bot) * (0.3 + 0.4 * hash(X * 10 | 0, 5)))]); }
    g.paint({ fill: '#7b6a32', alpha: 0.75 });
    c.beginPath(); brine.forEach(function (q) { c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[0] + 0.06, q[1] + q[2] * 0.5, q[0] - 0.02, q[1] + q[2]); if (q[2] > 0.3) { c.moveTo(q[0] + 0.02, q[1] + q[2] * 0.45); c.lineTo(q[0] + 0.1, q[1] + q[2] * 0.62); } }); g.paint({ stroke: '#f2fbfd', lw: 'hair', alpha: 0.85 });
    for (X = Math.floor(a / 0.9) * 0.9; X < b; X += 0.9) { var L2 = lim(X); if (!L2) continue; var hh = hash(X * 3 | 0, 9);
      if (hh > 0.86) { g.ellipse(X, L2[0] - 0.05, 0.22 + 0.2 * hh, 0.045, { fill: '#eef8ff', stroke: '#9fc6d8', lw: 'hair' }); g.line(X - 0.1, L2[0] - 0.035, X + 0.08, L2[0] - 0.035, { stroke: '#ffffff', lw: 'hair' }); }
      else if (hh > 0.62) { var ax = X + 0.3 * hh, ay = L2[0] - 0.1 - 0.03 * sin(t * 2 + X); g.arc(ax, ay, 0.035, 0.3, 3.6, { stroke: '#d97a5a', lw: 1.4 }); }
      if (!L2[2] && hash(X * 3 | 0, 11) > 0.55) g.ellipse(X + 0.4, L2[1] - 0.02, 0.5 + 0.4 * hh, 0.09 + 0.05 * hh, { fill: '#ffffff', stroke: '#c9dce6', lw: 'hair' }); }
    if (!st.ice && v.x0 < 31 && v.x1 > 29) { K.fish(g, 30.05 + 0.12 * sin(t * 0.7), -0.42, 0.2, { facing: 1, phase: t * 4, color: '#b9a98c' }); K.fish(g, 29.95, -0.62, 0.16, { facing: -1, phase: t * 4 + 1, color: '#c0b294' }); }
    if (!st.ice) [12, 47.5, 133, 171].forEach(function (cx) { if (cx < a || cx > b) return; g.rect(cx - 0.02, -0.72 + sw, 0.04, 0.8, { fill: '#2f8f9f', alpha: 0.7 }); K.fish(g, cx + 0.2, -0.86 + 0.04 * sin(t + cx), 0.18, { facing: -1, phase: t * 3 + cx, color: '#b9a98c' }); });
  }, 25);
  W(-79, 'seabed close detail', function (g, t, v) {
    if (v.y0 > -240 || v.x1 - v.x0 > 60) return; var X, c = g.ctx, a = v.x0, b = v.x1, pts = [], i;
    for (X = Math.floor(a / 0.12) * 0.12; X < b; X += 0.12) { var yb = T.bedY(X), k = X * 50 | 0; for (i = 0; i < 3; i++) pts.push(X + 0.12 * hash(k, i), yb - 0.05 - 0.9 * hash(k, i + 7)); }
    g.dots(pts, 0.018, { fill: '#3e4436', alpha: 0.6 });
    for (X = Math.floor(a / 0.7) * 0.7; X < b; X += 0.7) { var y = T.bedY(X), h = hash(X * 7 | 0, 41), h2 = hash(X * 7 | 0, 42);
      if (h > 0.84) { var r = 0.08 + 0.18 * h2; g.ellipse(X + r * 1.4, y + 0.01, r * 1.6, r * 0.25, { fill: '#2f3a2a', alpha: 0.45 }); g.ellipse(X, y + r * 0.55, r * 1.1, r * 0.7, { fill: h2 > 0.5 ? '#9a9488' : '#6a645c', stroke: INK, lw: 'hair' }); g.light(X - r * 0.8, y + r * 0.7, r * 0.6, r * 0.3, 0.25); }
      else if (h > 0.74) { var sx = X + 0.3, sh = 0.3 + 0.25 * h2, sw2 = 0.04 * sin(t * 0.6 + X); g.line(sx, y, sx + sw2, y + sh, { stroke: '#d9a070', lw: 'fine' }); g.ellipse(sx + sw2, y + sh * 0.75, 0.05, sh * 0.32, { fill: '#f0c0a0', stroke: '#a06a40', lw: 'hair' }); }
      else if (h > 0.62) { g.ellipse(X, y + 0.03, 0.12, 0.05, { fill: '#7a8460' }); g.ellipse(X, y + 0.02, 0.04, 0.02, { fill: '#1a1c16' }); }
      else if (h > 0.55) { var ang = h2 * 6; for (i = 0; i < 5; i++) { var aa = ang + i * TAU / 5; g.bezier(X, y + 0.02, X + 0.08 * cos(aa), y + 0.04, X + 0.14 * cos(aa + 0.3), y + 0.03, X + 0.2 * cos(aa + 0.5), y + 0.02 + 0.03 * Math.abs(sin(aa)), { stroke: '#c98a6a', lw: 'fine' }); } g.circle(X, y + 0.03, 0.04, { fill: '#d99a7a', stroke: INK, lw: 'hair' }); } }
    /* king crab (introduced to the Barents Sea in the 1960s) picking over the mud; a lost trawl door with its chain */
    var kx = 121.5 + 2.5 * sin(t * 0.03), ky = T.bedY(kx); if (kx > a - 2 && kx < b + 2) { for (i = 0; i < 6; i++) { var side = i < 3 ? -1 : 1, j = i % 3, lx = kx + side * (0.12 + j * 0.1), st2 = 0.04 * sin(t * 3 + i); g.polyline([[kx + side * 0.08, ky + 0.2], [lx + side * 0.22 + st2, ky + 0.32], [lx + side * 0.34 + st2, ky]], { stroke: '#8a3a2a', lw: 'obj' }); } g.ellipse(kx, ky + 0.22, 0.2, 0.13, { fill: '#a84a32', stroke: INK, lw: 'fine' }); g.dots([kx - 0.08, ky + 0.3, kx, ky + 0.32, kx + 0.08, ky + 0.3], 0.018, { fill: '#e0a080' }); }
    if (a < 128 && b > 125) { var ty = T.bedY(126.5); g.push().translate(126.5, ty + 0.35).rotate(-0.35); g.rrect(-0.75, -0.38, 1.5, 0.76, 0.08, { fill: '#8a5a3a', stroke: INK, lw: 'fine' }); g.rect(-0.75, -0.38, 1.5, 0.12, '#5a3a22'); g.line(-0.4, -0.38, -0.4, 0.38, { stroke: INK, lw: 'hair' }); g.line(0.3, -0.38, 0.3, 0.38, { stroke: INK, lw: 'hair' }); g.circle(-0.6, 0.25, 0.05, { fill: '#e3c23a' }); g.pop(); K.chain(g, [126.0, ty + 0.55], [128.4, T.bedY(128.4) + 0.02], { link: 0.08, sag: 0.25 }); g.ellipse(126.9, ty + 0.06, 0.5, 0.05, { fill: '#1a1c16', alpha: 0.35 }); }
  }, 20);
});
