/* BANK part — rolling stock, the compressed timetable (master loop 240 s), track, platform nosings, far-layer strips.
   Liveries are deliberately plain: pale grey bodies, doors in the line colour as an identification code only. No logos.
   Exposes on B: STOCK, SVC, trainAt(id, t, k), trainTime(S) (the clock all trains run from; actions may override). */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, clamp = XS.clamp;
  var WC = B.WC, CEN = B.CEN, NOR = B.NOR, DLR = B.DLR, MON = B.MON;
  var T = B.TLOOP = 240;

  var STOCK = B.STOCK = {
    central: { n: 8, L: 16.25, h: 2.87, door: C.central, doors: [0.12, 0.37, 0.63, 0.88], dw: [0.7, 1.5, 1.5, 0.7], name: '1992 Tube Stock, 8 cars, 130 m' },
    wc: { n: 4, L: 16.25, h: 2.87, door: C.wc, doors: [0.12, 0.37, 0.63, 0.88], dw: [0.7, 1.5, 1.5, 0.7], name: '1992 Tube Stock, 4 cars, 65 m' },
    northern: { n: 6, L: 17.77, h: 2.875, door: '#2b2c33', doors: [0.1, 0.36, 0.64, 0.9], dw: [0.7, 1.5, 1.5, 0.7], name: '1995 Tube Stock, 6 cars, 107 m' },
    district: { n: 7, L: 16.78, h: 3.68, door: C.district, doors: [0.2, 0.5, 0.8], dw: [1.6, 1.6, 1.6], gang: true, name: 'S7 Stock, 7 cars, 117 m' },
    circle: { n: 7, L: 16.78, h: 3.68, door: C.circle, doors: [0.2, 0.5, 0.8], dw: [1.6, 1.6, 1.6], gang: true, name: 'S7 Stock, 7 cars, 117 m' },
    dlr: { n: 6, L: 14.35, h: 3.47, door: C.dlrL, doors: [0.3, 0.72], dw: [1.5, 1.5], gang: true, nocab: true, name: 'DLR articulated units, about 86 m' }
  };
  Object.keys(STOCK).forEach(function (k) { STOCK[k].len = STOCK[k].n * STOCK[k].L; });

  /* draw a train: x0 = left end, rail = rail-top y. o: door 0..1, dir (+1 = moving/facing right: headlights right), far (0..1 lighten), s (distance for wheel rotation) */
  /* passengers seen through the windows: varied coats, hair and skin; some standing on the straps, newspapers, phones */
  var PXC = ['#3d4a66', '#2e3038', '#7a2f3a', '#2f7f84', '#b08d5a', '#5a6b3a', '#c9c2b2', '#d8342c'], PXH = ['#2a2420', '#5a3a22', '#b08a4a', '#8a8a8a', '#a34a2a'], PXS = ['#e7bf9e', '#c99a7a', '#8a5a3a', '#5e3b26'];
  var BK = { b: [[], [], [], [], [], [], [], []], h: [[], [], [], [], []], s: [[], [], [], []], paper: [], glow: [], strap: [] };
  B.trainPax = function (g, segs, wy0, wy1, base, salt, far) {
    var k, j, q, c = g.ctx, peak = 0.22 + 0.25 * (S.state.surge || 0);
    for (k in BK) { if (Array.isArray(BK[k][0])) BK[k].forEach(function (a) { a.length = 0; }); else BK[k].length = 0; }
    for (j = 0; j < segs.length; j += 2) for (var hx = segs[j] + 0.35; hx < segs[j + 1] - 0.3; hx += 0.62) {
      var hv = XS.hash(Math.round(hx * 7) + base, salt); if (hv > 0.78) continue;
      var h2 = XS.hash(Math.round(hx * 7) + base, salt + 9), stand = h2 < peak, hy = stand ? wy1 - 0.24 : wy0 + 0.16 + (hv > 0.4 ? 0.3 : 0), x = hx + (h2 - 0.5) * 0.14;
      BK.b[Math.floor(h2 * 97) % 8].push(x, hy, stand); BK.s[Math.floor(hv * 53) % 4].push(x, hy); BK.h[Math.floor(h2 * 71) % 5].push(x, hy);
      if (stand) BK.strap.push(x + 0.12, hy); else if (h2 > 0.88) BK.paper.push(x, hy); else if (h2 > 0.74) BK.glow.push(x, hy);
    }
    var wash = function (col) { return far ? B.far(col, far) : col; };
    var tw = function (x) { var f = x * 13.7 - Math.floor(x * 13.7); return 0.32 + 0.14 * f; };   // r4: torso width varies
    BK.b.forEach(function (a, ci) { if (!a.length) return; c.beginPath(); for (q = 0; q < a.length; q += 3) { var w = tw(a[q]); if (c.roundRect) c.roundRect(a[q] - w / 2, wy0, w, a[q + 1] - wy0 - 0.1, [0, 0, 0.1, 0.1]); else c.rect(a[q] - w / 2, wy0, w, a[q + 1] - wy0 - 0.1); } g.paint({ fill: wash(PXC[ci]) }); });
    if (g.px > 55 && !far) { c.beginPath(); BK.b.forEach(function (a) { for (q = 0; q < a.length; q += 3) { var w = tw(a[q]), top = a[q + 1] - 0.1, k = (a[q] * 7.3) % 1;
        c.moveTo(a[q] - 0.07, top); c.lineTo(a[q], top - 0.09); c.lineTo(a[q] + 0.07, top);                                              // collar
        if (k < 0.35) { c.moveTo(a[q] - w / 2 + 0.04, top - 0.02); c.lineTo(a[q] + w / 2 - 0.03, Math.max(wy0 + 0.05, top - 0.42)); } } });   // bag strap
      g.paint({ stroke: 'rgba(20,22,30,0.55)', lw: 'hair' }); }
    if (BK.strap.length) { c.beginPath(); for (q = 0; q < BK.strap.length; q += 2) { c.moveTo(BK.strap[q], BK.strap[q + 1] - 0.05); c.lineTo(BK.strap[q] + 0.04, wy1 - 0.02); } g.paint({ stroke: wash('#3d4a66'), lw: 'fine' }); }
    BK.s.forEach(function (a, ci) { if (a.length) g.dots(a, 0.13, { fill: wash(PXS[ci]) }); });
    BK.h.forEach(function (a, ci) { if (!a.length) return; c.beginPath(); for (q = 0; q < a.length; q += 2) { c.moveTo(a[q] + 0.135, a[q + 1] + 0.02); c.arc(a[q], a[q + 1] + 0.02, 0.135, 0, Math.PI, false); c.closePath(); } g.paint({ fill: wash(PXH[ci]) }); });
    if (BK.paper.length) { c.beginPath(); for (q = 0; q < BK.paper.length; q += 2) c.rect(BK.paper[q] - 0.17, BK.paper[q + 1] - 0.34, 0.34, 0.24); g.paint({ fill: wash('#ebe6d6'), stroke: INK, lw: 'hair' }); }
    if (BK.glow.length && g.px > 20) g.dots(BK.glow.map(function (v, n) { return n % 2 ? v - 0.22 : v + 0.08; }), 0.04, { fill: '#9fe8ff' });
  };
  function drawTrain(g, st, x0, rail, o) {
    var far = o.far || 0, body = far ? B.far(C.train, far) : C.train, dcol = far ? B.far(st.door, far * 0.8) : st.door, L = st.L, h = st.h, i, j, c = g.ctx;
    var a = g.view.x0 - L, b = g.view.x1 + L;
    if (g.px < 3.2) {
      g.rect(x0, rail + 0.25, st.len, h - 0.25, { fill: body, stroke: INK, lw: 'fine' });
      c.beginPath(); for (i = 0; i < st.n; i++) for (j = 0; j < st.doors.length; j++) c.rect(x0 + (i + st.doors[j]) * L - st.dw[j] / 2, rail + h * 0.2, st.dw[j], h * 0.7); g.paint({ fill: dcol });
      return;
    }
    var fl = rail + h * 0.21, wy0 = rail + h * 0.5, wy1 = rail + h * 0.83, door = o.door || 0, det = g.px > 9 && far < 0.3;   // a lightly-washed far train (Monument eastbound) still shows its passengers
    for (i = 0; i < st.n; i++) {
      var cx = x0 + i * L; if (cx > b || cx + L < a) continue;
      var gap = st.gang ? 0.06 : 0.16, bx = cx + gap, bw = L - 2 * gap;
      if (i > 0 && !st.gang) { g.rect(cx - gap - 0.02, rail + 0.45, 2 * gap + 0.04, h - 0.47, far ? B.far('#3a3d44', far) : '#3a3d44'); if (g.px > 20) g.rect(cx - gap, rail + 0.9, 2 * gap, 0.5, '#d8b43a'); }   // r4: inter-car barrier fills the gap
      // bogies and underframe
      if (!far) {
        g.rect(bx + 2.6, rail + 0.12, bw - 5.2, 0.42, { fill: '#3a3f4c' });
        for (j = 0; j < 2; j++) { var bcx = cx + (j ? 0.83 : 0.17) * L; g.rect(bcx - 1.25, rail + 0.2, 2.5, 0.3, { fill: '#2b2f3a' }); for (var w = -1; w <= 1; w += 2) { g.circle(bcx + w * 0.95, rail + 0.35, 0.35, { fill: '#555b68', stroke: INK, lw: 'fine' }); if (g.px > 14) { var an = -(o.s || 0) / 0.35 + w; g.line(bcx + w * 0.95 - Math.cos(an) * 0.3, rail + 0.35 - Math.sin(an) * 0.3, bcx + w * 0.95 + Math.cos(an) * 0.3, rail + 0.35 + Math.sin(an) * 0.3, { stroke: '#aab0ba', lw: 'hair' }); } } }
      }
      // body: rounded roof
      g.path(function (c) { var r = Math.min(0.55, h * 0.2); c.moveTo(bx, rail + 0.45); c.lineTo(bx, rail + h - r); c.quadraticCurveTo(bx, rail + h, bx + r, rail + h); c.lineTo(bx + bw - r, rail + h); c.quadraticCurveTo(bx + bw, rail + h, bx + bw, rail + h - r); c.lineTo(bx + bw, rail + 0.45); c.closePath(); }, { fill: body, stroke: INK, lw: 'obj' });
      g.rect(bx, rail + 0.45, bw, 0.22, far ? B.far('#6d7480', far) : '#6d7480'); g.rect(bx + 0.3, rail + h - 0.2, bw - 0.6, 0.12, far ? B.far('#c3c7cb', far) : '#c3c7cb');
      // windows: lit interior, with heads at close zoom
      var segs = [bx + 0.5]; for (j = 0; j < st.doors.length; j++) { var dx = cx + st.doors[j] * L; segs.push(dx - st.dw[j] / 2 - 0.25, dx + st.dw[j] / 2 + 0.25); } segs.push(bx + bw - 0.5);
      c.beginPath(); for (j = 0; j < segs.length; j += 2) if (segs[j + 1] - segs[j] > 0.5) c.rect(segs[j], wy0, segs[j + 1] - segs[j], wy1 - wy0); g.paint({ fill: far ? B.far(far < 0.3 ? '#ecd79a' : '#f3e6b8', far) : '#f3e6b8', stroke: INK, lw: 'hair' });
      if (det && !o.empty) B.trainPax(g, segs, wy0, wy1, i * 31, st.n + (o.seed || 0), far);
      // doors: leaves slide apart
      for (j = 0; j < st.doors.length; j++) {
        var ddx = cx + st.doors[j] * L, dw = st.dw[j], op = door * dw * 0.48, dh = h * 0.69;
        if (door > 0.02) g.rect(ddx - dw / 2, fl, dw, dh, far ? B.far('#f7edc8', far) : '#f7edc8');
        if (dw > 1) { g.rect(ddx - dw / 2 - op, fl, dw / 2, dh, { fill: dcol, stroke: INK, lw: 'hair' }); g.rect(ddx + op, fl, dw / 2, dh, { fill: dcol, stroke: INK, lw: 'hair' }); if (det) { g.rect(ddx - dw / 2 - op + 0.12, fl + dh * 0.5, dw / 2 - 0.24, dh * 0.38, '#cfe0e4'); g.rect(ddx + op + 0.12, fl + dh * 0.5, dw / 2 - 0.24, dh * 0.38, '#cfe0e4'); } }
        else { g.rect(ddx - dw / 2 - door * dw * 0.9, fl, dw, dh, { fill: dcol, stroke: INK, lw: 'hair' }); if (det) g.rect(ddx - dw / 2 - door * dw * 0.9 + 0.12, fl + dh * 0.5, dw - 0.24, dh * 0.38, '#cfe0e4'); }
      }
      // ends: cab (or DLR front window) and lights
      var endL = i === 0, endR = i === st.n - 1;
      if ((endL || endR) && !far) {
        var ex = endL ? bx : bx + bw, sg = endL ? 1 : -1, lead = (o.dir || 1) === (endL ? -1 : 1);
        if (!st.nocab) { g.rect(Math.min(ex, ex + sg * 1.3), fl, 1.3, h * 0.69, { fill: XS.col.shade(body, -0.06), stroke: INK, lw: 'hair' }); g.rect(Math.min(ex + sg * 0.25, ex + sg * 1.05), wy0, 0.8, wy1 - wy0, '#9fc0cc'); }
        else g.rect(Math.min(ex + sg * 0.15, ex + sg * 1.0), wy0 - 0.2, 0.85, wy1 - wy0 + 0.2, '#9fc0cc');
        g.circle(ex + sg * 0.12, rail + 0.85, 0.11, { fill: lead ? '#fffbe0' : '#e0282a' });
        if (lead && Math.abs(o.v || 0) > 0.2 && g.px > 5) g.poly([ex, rail + 0.95, ex - sg * 7, rail + 1.9, ex - sg * 7, rail + 0.1, ex, rail + 0.75], { fill: '#fff6c0', alpha: 0.16 });
      }
    }
  }
  B.drawTrain = drawTrain;

  /* ---- kinematics: approach 11 m/s, brake 1.1 m/s2 (55 m, 10 s); depart at `acc` to 14 m/s ---- */
  function approach(tau) { var s = -tau; return s < 10 ? 0.55 * s * s : 55 + 11 * (s - 10); }
  function depart(u, acc) { var tm = 14 / acc; return u < tm ? 0.5 * acc * u * u : 0.5 * acc * tm * tm + 14 * (u - tm); }
  function tau(t, a, lead) { return ((t - a + lead) % T + T) % T - lead; }
  var op = [{ y0: 0 }];
  function openings(xs, hw, y0, y1) { return xs.map(function (x) { return [x - hw, y0, 2 * hw, y1 - y0]; }); }
  var SVC = B.SVC = {
    wc7: { stock: 'wc', rail: WC.rail, dir: 1, out: -1, stop: WC.stop, arr: [10, 130], dwell: 40, acc: 1.3, clips: [[-345, -284.4, 1], [WC.x0, WC.buf - 0.5, 1]], dest: 'WATERLOO' },
    wc8: { stock: 'wc', rail: WC.rail + 0.5, dir: 1, out: -1, stop: WC.stop, arr: [70, 190], dwell: 40, acc: 1.3, far: 0.35, rects: openings(WC.xp, 1.05, WC.plat + 0.5, WC.plat + 2.4) },
    cenW: { stock: 'central', rail: CEN.rail, dir: -1, out: -1, stop: CEN.stop, arr: [20, 100, 180], dwell: 25, acc: 1.3, clips: [[B.J1, CEN.x1, 1]], dest: 'WEST RUISLIP' },
    cenE: { stock: 'central', rail: CEN.rail + 0.5, dir: 1, out: 1, stop: -17, arr: [60, 140, 220], dwell: 25, acc: 1.3, far: 0.35, rects: openings([-130, -95, -30], 1.05, CEN.plat + 0.5, CEN.plat + 2.4) },
    norS: { stock: 'northern', rail: NOR.rail, dir: 1, out: 1, stop: NOR.stop, arr: [30, 120, 210], dwell: 28, acc: 1.3, clips: [[NOR.x0, NOR.x1, 1]], dest: 'MORDEN via Bank' },
    norN: { stock: 'northern', rail: NOR.rail + 1.0, dir: -1, out: -1, stop: 80, arr: [75, 165], dwell: 28, acc: 1.3, far: 0.5, rects: openings(NOR.adits, 1.5, NOR.plat + 1.0, NOR.plat + 3.3) },
    dcW: { stock: 'district', alt: 'circle', rail: MON.rail, dir: -1, out: -1, stop: MON.stopW, arr: [15, 105, 195], dwell: 25, acc: 1.0, clips: [[337, 520, 1]], dest: 'WIMBLEDON' },
    dcE: { stock: 'circle', alt: 'district', rail: MON.rail + 0.5, dir: 1, out: 1, stop: MON.stopE, arr: [60, 150], dwell: 25, acc: 1.0, far: 0.22, clips: [[337, 520, 1]], z: 18 }
  };
  B.trainTime = function (S) { return S.t; };
  /* state of arrival k of a service at loop time t: {x0 (left end), v, door, tau, present} */
  var out = { x0: 0, v: 0, door: 0, tau: 0, st: null };
  function stateOf(sv, t, k) {
    var st = STOCK[sv.alt && (k % 2) ? sv.alt : sv.stock], ta = tau(t, sv.arr[k], 60), xs = sv.dir > 0 ? sv.stop - st.len : sv.stop, x, v = 0, door = 0;
    if (ta < 0) { x = xs - sv.dir * approach(ta); v = sv.dir * Math.min(11, 1.1 * -ta); }
    else if (ta <= sv.dwell) { x = xs; door = Math.min(clamp((ta - 1.5) / 2, 0, 1), clamp((sv.dwell - 1 - ta) / 2, 0, 1)); }
    else { var u = ta - sv.dwell; x = xs + sv.out * depart(u, sv.acc); v = sv.out * Math.min(14, sv.acc * u); }
    out.x0 = x; out.v = v; out.door = door; out.tau = ta; out.st = st; return out;
  }
  B.trainAt = function (id, t, k) { return stateOf(SVC[id], t, k || 0); };
  /* seconds until the next arrival of a service (for the dot-matrix boards) */
  B.nextIn = function (id, t) { var sv = SVC[id], best = 1e9, i; for (i = 0; i < sv.arr.length; i++) { var d = ((sv.arr[i] - t) % T + T) % T; if (d < best) best = d; } return best; };
  B.atPlatform = function (id, t) { var sv = SVC[id], i; for (i = 0; i < sv.arr.length; i++) { var ta = tau(t, sv.arr[i], 60); if (ta >= 0 && ta <= sv.dwell) return i + 1; } return 0; };

  Object.keys(SVC).forEach(function (id) {
    var sv = SVC[id], len = STOCK[sv.stock].len, bb;
    if (sv.clips) bb = [sv.clips[0][0], sv.rail - 0.2, sv.clips[sv.clips.length - 1][1], sv.rail + 4]; else bb = [sv.rects[0][0], sv.rail, sv.rects[sv.rects.length - 1][0] + 4, sv.rail + 4];
    S.mid({ z: sv.z || (sv.far ? 20 : 30), name: 'train:' + id, bbox: bb }, function (g) {
      if (B.trainsOff && B.trainsOff()) return;
      var t = B.trainTime(S), k, r;
      for (k = 0; k < sv.arr.length; k++) {
        var s = stateOf(sv, t, k); if (s.tau < -50 || s.tau > sv.dwell + 50) continue;
        var x0 = s.x0, st = s.st, o = { door: s.door, dir: s.tau <= sv.dwell ? sv.dir : sv.out, far: sv.far, v: s.v, s: x0, seed: k };
        var list = sv.clips || sv.rects;
        for (r = 0; r < list.length; r++) {
          var q = list[r], cx0 = q[0], cx1 = sv.clips ? q[1] : q[0] + q[2];
          if (x0 > cx1 || x0 + st.len < cx0 || !g.vis(cx0, sv.rail - 1, cx1, sv.rail + 5)) continue;
          g.push(); if (sv.clips) g.clipRect(cx0, sv.rail - 0.5, cx1 - cx0, 5); else g.clipRect(q[0], q[1], q[2], q[3]);
          drawTrain(g, st, x0, sv.rail, o); g.pop();
        }
      }
    });
  });
  /* ---- DLR: arrives P10 from the right, empties, runs into the headshunt, reverses, returns on the far track to P9 ---- */
  var DARR = B.DLRARR = [40, 160], dout = { x0: 0, far: false, door: 0, dir: -1, v: 0, tau: 0 };
  function sm(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
  B.dlrAt = function (t, k) {
    var ta = tau(t, DARR[k], 50), o = dout, run = DLR.stop - DLR.hs.front; o.tau = ta; o.door = 0; o.v = 0; o.far = ta >= 72; o.dir = ta < 72 ? -1 : 1;
    if (ta < 0) { o.x0 = DLR.stop + approach(ta); o.v = -5; }
    else if (ta <= 30) { o.x0 = DLR.stop; o.door = Math.min(clamp((ta - 1.5) / 2, 0, 1), clamp((29 - ta) / 2, 0, 1)); }
    else if (ta <= 52) { o.x0 = DLR.stop - run * sm((ta - 30) / 22); o.v = -4; }
    else if (ta <= 72) o.x0 = DLR.hs.front;
    else if (ta <= 94) { o.x0 = DLR.hs.front + run * sm((ta - 72) / 22); o.v = 4; }
    else if (ta <= 124) { o.x0 = DLR.stop; o.door = Math.min(clamp((ta - 95.5) / 2, 0, 1), clamp((123 - ta) / 2, 0, 1)); }
    else { o.x0 = DLR.stop + depart(ta - 124, 1.0); o.v = 5; }
    return o;
  };
  var dlrRects = openings(DLR.xp, 1.2, DLR.plat + 1.0, DLR.plat + 2.5);
  S.mid({ z: 30, name: 'train:dlr', bbox: [0, DLR.inv, B.F2, DLR.crown] }, function (g) {
    if (B.trainsOff && B.trainsOff()) return;
    var t = B.trainTime(S), st = STOCK.dlr, k, r;
    for (var pass = 0; pass < 2; pass++) for (k = 0; k < 2; k++) {      // far-track train first, so the near one covers it
      var d = B.dlrAt(t, k); if (d.tau < -45 || d.tau > 165 || (pass === 0) !== !!d.far) continue;
      var o = { door: d.door, dir: d.dir, v: d.v, s: d.x0, seed: k };
      if (d.x0 < 84) { g.push(); g.clipRect(2.2, DLR.rail - 0.5, 81.8, 5); drawTrain(g, st, d.x0, DLR.rail, o); g.pop(); }
      if (!d.far) {
        if (d.x0 + st.len > 95) { g.push(); g.clipRect(DLR.x0, DLR.rail - 0.5, DLR.x1 - DLR.x0, 5); drawTrain(g, st, d.x0, DLR.rail, o); g.pop(); }
        if (d.x0 + st.len > 218) { g.push(); g.clipRect(218, DLR.rail - 0.5, B.F2 - 218, 5); o.far = 0.45; drawTrain(g, st, d.x0, DLR.rail, o); g.pop(); }
      } else {
        o.far = 0.5;
        for (r = 0; r < dlrRects.length; r++) { var q = dlrRects[r]; if (d.x0 > q[0] + q[2] || d.x0 + st.len < q[0]) continue; g.push(); g.clipRect(q[0], q[1], q[2], q[3]); drawTrain(g, st, d.x0, DLR.rail + 1.0, o); g.pop(); }
        if (d.x0 + st.len > 218) { g.push(); g.clipRect(218, DLR.rail - 0.5, B.F2 - 218, 5); drawTrain(g, st, d.x0, DLR.rail, o); g.pop(); }
      }
    }
  });

  /* ---- track (static). LU: four rails (outer positive on porcelain pots, centre negative); DLR: one shrouded third rail ---- */
  function track(g, x0, x1, rail, kind) {
    K.track(g, x0, x1, rail, { ballast: false, sleeperColor: kind === 'mon' ? 'timberDark' : 'concreteDark' });
    if (g.px < 5) return;
    if (kind === 'dlr') { g.rect(x0, rail + 0.04, x1 - x0, 0.13, C.yellow); if (g.px > 20) { var c = g.ctx, a = g.visX0(x0), b = g.visX1(x1), x; c.beginPath(); c.moveTo(a, rail - 0.05); for (x = Math.ceil(a / 12.5) * 12.5; x < b; x += 12.5) { c.lineTo(x - 0.4, rail - 0.05); c.lineTo(x + 0.4, rail - 0.11); } c.lineTo(b, rail - 0.11); g.paint({ stroke: '#d24a2a', lw: 'fine' }); } return; }
    g.rect(x0, rail + 0.03, x1 - x0, 0.075, '#8b5a3c'); g.line(x0, rail + 0.038, x1, rail + 0.038, { stroke: '#b9c0c8', lw: 'hair' });
    if (g.px > 22) { var pts = [], aa = g.visX0(x0), bb = g.visX1(x1), xx; for (xx = Math.ceil(aa / 3) * 3; xx < bb; xx += 3) pts.push(xx, rail - 0.02); g.dots(pts, 0.07, { fill: '#f1efe6', stroke: INK, lw: 'hair' }); }
    if (kind === 'nor' && g.px > 16) { var c2 = g.ctx, a2 = g.visX0(x0), b2 = g.visX1(x1), x2; c2.beginPath(); for (x2 = Math.floor(a2 / 25) * 25; x2 < b2; x2 += 25) { c2.moveTo(x2, rail - 0.08); c2.lineTo(x2 + 24.2, rail - 0.08); c2.lineTo(x2 + 25, rail - 0.14); c2.moveTo(x2, rail - 0.14); c2.lineTo(x2 + 24.2, rail - 0.14); c2.lineTo(x2 + 25, rail - 0.08); } g.paint({ stroke: '#d8a23a', lw: 'fine' }); }
  }
  S.back({ z: -30, name: 'track:leg1' }, function (g) {
    track(g, WC.run.x0, -284.4, WC.rail); track(g, WC.x0, WC.x1, WC.rail); track(g, CEN.run.x0, CEN.x1, CEN.rail);
    // W&C buffer stops: hydraulic rams and a red lamp
    g.rect(WC.x1, WC.rail, 0.5, 1.3, { fill: '#b33a2c', stroke: INK, lw: 'fine' }); g.rect(WC.x1 + 0.5, WC.rail + 0.55, 1.8, 0.28, { fill: '#9aa3ad', stroke: INK, lw: 'hair' }); g.rect(WC.x1 + 2.3, WC.rail - 0.1, 0.7, 1.6, { fill: '#4b5261', stroke: INK, lw: 'fine' }); g.circle(WC.x1 + 0.25, WC.rail + 1.5, 0.14, { fill: '#ff3b30', stroke: INK, lw: 'hair' });
    // suicide pit under the Central and W&C platform tracks
    g.rect(CEN.x0 + 2, CEN.inv + 0.1, CEN.x1 - CEN.x0 - 4, CEN.rail - CEN.inv - 0.45, '#22242b'); g.rect(WC.x0 + 2, WC.inv + 0.1, WC.x1 - WC.x0 - 4, WC.rail - WC.inv - 0.45, '#22242b');
  });
  S.back({ z: -30, name: 'track:leg2' }, function (g) {
    track(g, NOR.x0, NOR.x1, NOR.rail, 'nor'); track(g, DLR.hs.x0 + 3, DLR.hs.x1, DLR.rail, 'dlr'); track(g, DLR.x0, DLR.x1, DLR.rail, 'dlr');
    g.rect(2.4, DLR.rail, 0.5, 1.3, { fill: '#b33a2c', stroke: INK, lw: 'fine' }); g.circle(2.65, DLR.rail + 1.55, 0.13, { fill: '#ff3b30' }); g.circle(2.65, DLR.rail + 1.0, 0.13, { fill: '#ff3b30' });
  });
  S.back({ z: -30, name: 'track:leg3' }, function (g) { g.rect(B.F2 + 2, MON.inv, B.X1 - B.F2, 0.38, '#5b554d'); track(g, B.F2 + 2, B.X1, MON.rail, 'mon'); });

  /* ---- platform edges (front band: a thin nosing slab on piers; trains pass behind it, people stand on it) ---- */
  function nosing(g, x0, x1, y, o) {
    o = o || {}; g.rect(x0, y - 0.3, x1 - x0, 0.3, { fill: o.col || C.terrazzo, stroke: INK, lw: 'fine' }); g.rect(x0, y - 0.07, x1 - x0, 0.07, '#f4f2ea'); g.rect(x0, y - 0.13, x1 - x0, 0.06, C.yellow);
    if (g.px > 7) { var c = g.ctx, a = g.visX0(x0), b = g.visX1(x1), x; c.beginPath(); for (x = x0 + Math.ceil((a - x0) / 3.2) * 3.2 + 0.4; x < b; x += 3.2) c.rect(x, o.base, 0.35, y - 0.3 - o.base); g.paint({ fill: '#55585f' }); }
    if (o.gap && g.px > 26) { var a2 = g.visX0(x0), b2 = g.visX1(x1), xx; for (xx = x0 + Math.ceil((a2 - x0) / 8) * 8 + 2; xx < b2; xx += 8) g.text('MIND THE GAP', xx, y - 0.2, { size: 0.13, fill: '#2a2a2a', font: 'display', weight: 700, minPx: 4 }); }
  }
  S.front({ z: 2, name: 'nosing:leg1' }, function (g) { nosing(g, WC.x0, WC.x1 + 3, WC.plat, { base: WC.inv }); nosing(g, CEN.x0, CEN.x1, CEN.plat, { base: CEN.inv, gap: true }); });
  S.front({ z: 2, name: 'nosing:leg2' }, function (g) { nosing(g, NOR.x0, NOR.x1, NOR.plat, { base: NOR.inv, col: C.floorNew }); nosing(g, DLR.x0, DLR.x1, DLR.plat, { base: DLR.inv, col: '#8e9399' }); });
  S.front({ z: 2, name: 'nosing:leg3' }, function (g) { nosing(g, MON.x0, MON.x1, MON.plat, { base: MON.inv, col: '#8d8478' }); });

  /* ---- dot-matrix "next train" boards (plain text) ---- */
  function board(x, y, id, line) {
    S.mid({ z: 12, minPx: 9, name: 'board:' + id, bbox: [x - 2, y - 0.1, x + 2, y + 0.8] }, function (g) {
      g.rect(x - 1.9, y, 3.8, 0.62, { fill: '#15171c', stroke: INK, lw: 'fine' }); g.line(x - 1.2, y + 0.62, x - 1.2, y + 1.1, { stroke: INK, lw: 'fine' }); g.line(x + 1.2, y + 0.62, x + 1.2, y + 1.1, { stroke: INK, lw: 'fine' });
      var t = B.trainTime(S), n = id === 'dlr' ? Math.min(((40 + 94 - t) % 120 + 120) % 120, 999) : B.nextIn(id, t), here = id !== 'dlr' && B.atPlatform(id, t);
      var txt = here ? line + '  *** STAND CLEAR ***' : '1 ' + line + '  ' + (n < 10 ? 'due' : Math.ceil(n / 20) + ' min');
      if (S.state.night > 0.5) txt = 'NO SERVICE  ·  ENGINEERING HOURS';
      if (S.actionRunning && S.actionRunning('pigeon') && id === 'wc7') txt = 'W&C: SEVERE DELAYS (PIGEON)';
      g.text(txt, x, y + 0.31, { size: 0.26, fit: 3.6, fill: '#ffb000', font: 'mono', minPx: 4 });
    });
  }
  board(-240, WC.plat + 2.9, 'wc7', 'WATERLOO'); board(-205, WC.plat + 2.9, 'wc7', 'WATERLOO');
  board(-115, CEN.plat + 2.9, 'cenW', 'WEST RUISLIP'); board(-50, CEN.plat + 2.9, 'cenW', 'EALING BROADWAY');
  board(118, NOR.plat + 3.6, 'norS', 'MORDEN via Bank'); board(160, NOR.plat + 3.6, 'norS', 'MORDEN via Bank');
  board(140, DLR.plat + 2.9, 'dlr', 'LEWISHAM'); board(400, MON.plat + 3.2, 'dcW', 'WIMBLEDON'); board(440, MON.plat + 3.2, 'dcW', 'EALING BROADWAY');
  /* W&C starting signal + trainstop at the west headwall: red until 4 s before departure */
  S.mid({ z: 12, minPx: 6, name: 'wc signal', bbox: [-264, WC.rail - 0.3, -262, WC.plat + 3] }, function (g) {
    var t = B.trainTime(S), k = B.atPlatform('wc7', t), green = false; if (k) { var s = B.trainAt('wc7', t, k - 1); green = s.tau > SVC.wc7.dwell - 4; } if (S.actionRunning('pigeon')) green = false;
    g.rect(-263.5, WC.plat + 1.7, 0.5, 1.0, { fill: '#1b1d24', stroke: INK, lw: 'fine' }); g.circle(-263.25, WC.plat + 2.45, 0.15, { fill: green ? '#3a1512' : '#ff3b30' }); g.circle(-263.25, WC.plat + 1.98, 0.15, { fill: green ? '#34d058' : '#12301a' });
    g.line(-263.25, WC.plat + 1.7, -263.25, WC.plat, { stroke: INK, lw: 'obj' });
    if (g.px > 20) { g.rect(-263.3, WC.rail - 0.12, 0.3, 0.12, '#f2c230'); g.line(-263.15, WC.rail - 0.06, -263.15 + (green ? 0.22 : 0), WC.rail + (green ? -0.02 : 0.2), { stroke: '#f2c230', lw: 2 }); }
  });
});
