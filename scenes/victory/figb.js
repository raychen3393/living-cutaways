/* HMS VICTORY part: figb.js — Figure B, the midship section inset at the mainmast looking forward (dossier 2.12, 4.1, Z39).
   Local coordinates B:(u, v) → world (25 + u, −24.6 + v); port side on the LEFT. Six guns (LGD/MGD/UGD, both sides) run the
   great-gun drill on a 90 s cycle with phase offsets 0…75 s: dumb-show drill in ROUTINE, live firing during "quarters". */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, INK = P.INK, TAU = Math.PI * 2, st = S.state;
  var OX = 25, OY = -24.6;
  function W(u, v) { return [OX + u, OY + v]; }
  /* half-breadth of the outside of the hull */
  var HB = [[-7.6, 0.26], [-6.9, 0.26], [-6.3, 1.6], [-5.5, 3.6], [-4.5, 5.4], [-3.5, 6.6], [-2.5, 7.3], [-1.5, 7.7], [-0.5, 7.85], [0.5, 7.9], [1.3, 7.9], [2.85, 7.7], [4.0, 7.35], [5.0, 7.0], [6.2, 6.6], [7.1, 6.3], [8.6, 6.15], [9.0, 6.12]];
  function lerpT(tab, v) { var i; if (v <= tab[0][0]) return tab[0][1]; for (i = 1; i < tab.length; i++) if (v <= tab[i][0]) { var a = tab[i - 1], b = tab[i]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]); } return tab[tab.length - 1][1]; }
  var TH = [[-7.6, 0.25], [-6.3, 0.5], [-1.5, 0.55], [0, 0.62], [2.85, 0.55], [5.0, 0.45], [7.1, 0.38], [9.0, 0.30]];
  var hb = function (v) { return lerpT(HB, v); }, hi = function (v) { return Math.max(0.25, hb(v) - lerpT(TH, v)); };
  var DB = V.DB = { ORL: { v: -1.35, cam: 0, bd: 0.33 }, LGD: { v: 0.70, cam: 0.15, bd: 0.40 }, MGD: { v: 2.85, cam: 0.17, bd: 0.35 }, UGD: { v: 5.0, cam: 0.20, bd: 0.30 }, QD: { v: 7.1, cam: 0.20, bd: 0.25 } };
  function dv(d, u) { var D = DB[d]; return D.v - D.cam * (u / 7.9) * (u / 7.9); }
  /* ports: sill and height above the deck at the side */
  var BP = { LGD: { s: 0.62, h: 0.86 }, MGD: { s: 0.60, h: 0.81 }, UGD: { s: 0.55, h: 0.76 } };
  function portV(d) { var y = dv(d, 7.6); return [y + BP[d].s, y + BP[d].s + BP[d].h]; }
  /* gun geometry per deck: out/in = carriage front |u|, mo = muzzle beyond the carriage front, L = piece, cl = carriage length */
  var GB = { LGD: { out: 6.30, inn: 3.95, mo: 2.30, L: 2.9, cl: 1.8, ax: 1.05, tf: 0.48, tr: 0.41, br: 0.55, ch: 0.75 },
             MGD: { out: 6.10, inn: 3.90, mo: 2.25, L: 2.9, cl: 1.7, ax: 1.00, tf: 0.46, tr: 0.40, br: 0.50, ch: 0.70 },
             UGD: { out: 5.75, inn: 3.85, mo: 2.05, L: 2.65, cl: 1.5, ax: 0.93, tf: 0.40, tr: 0.35, br: 0.42, ch: 0.62 } };
  /* the piece sits with its trunnions over the front axle and the breech over the rear steps (mo = muzzle beyond the
     carriage front); run out = carriage front against the inner face of the sill; run in = out minus the recoil travel */
  Object.keys(GB).forEach(function (d) { var G = GB[d], trav = G.out - G.inn; G.mo = G.L - G.cl + 0.12; G.out = hi(portV(d)[0]) - 0.06; G.inn = G.out - trav; });

  /* ============================== PANEL (back) ============================== */
  S.back({ z: -48, name: 'figB panel' }, function (g) {
    var x0 = 12, y0 = -34, x1 = 38, y1 = -14;
    g.rect(x0, y0, x1 - x0, y1 - y0, { fill: P.PAPER, stroke: INK, lw: 'cut' }); g.rect(x0 + 0.25, y0 + 0.25, x1 - x0 - 0.5, y1 - y0 - 0.5, { stroke: INK, lw: 'hair' });
    /* sky and sea within the frame */
    var nt = V.hamOn;  /* R4: the inset darkens with the scene at night */
    g.rect(x0 + 0.4, OY, x1 - x0 - 0.8, y1 - 0.4 - OY, { fill: nt ? '#1b2a44' : '#d4e3e6' }); g.rect(x0 + 0.4, y0 + 0.4, x1 - x0 - 0.8, OY - y0 - 0.4, { fill: nt ? '#13263a' : '#4d8ea4' });
    g.rect(x0 + 0.4, y0 + 0.4, x1 - x0 - 0.8, 2.5, { fill: nt ? '#0f1f31' : '#3e7d94' }); g.line(x0 + 0.4, OY, x1 - 0.4, OY, { stroke: P.FOAM, lw: 1.2 });
    [[x0 + 0.5, y0 + 0.5], [x1 - 0.5, y0 + 0.5], [x0 + 0.5, y1 - 0.5], [x1 - 0.5, y1 - 0.5]].forEach(function (p) { g.circle(p[0], p[1], 0.14, { fill: P.GILT, stroke: INK, lw: 'hair' }); });
    /* title cartouche */
    g.rect(x0 + 0.7, y0 + 0.7, 9.6, 1.5, { fill: P.PAPER, stroke: INK, lw: 'fine' });
    g.text('MIDSHIP SECTION AT THE MAINMAST', x0 + 5.5, y0 + 1.65, { size: 0.42, fill: INK, font: 'display', weight: 700, fit: 9.2 });
    g.text('looking forward · port side on the left · Figure B', x0 + 5.5, y0 + 1.1, { size: 0.3, fill: INK, font: 'text', fit: 9.2 });
    /* scale bar */
    var sx = x1 - 6.5, sy = y0 + 1.0, i; for (i = 0; i < 5; i++) g.rect(sx + i, sy, 1, 0.18, { fill: i % 2 ? P.PAPER : INK, stroke: INK, lw: 'hair' }); g.text('0', sx, sy + 0.45, { size: 0.28, fill: INK }); g.text('5 m', sx + 5, sy + 0.45, { size: 0.28, fill: INK });
  });
  /* interiors: fills between decks, the beam beyond each deck, hanging knees, pillars, far port lids */
  function inner(c, v0, v1) { var v, s = 0.25; c.moveTo(OX - hi(v0), OY + v0); for (v = v0; v <= v1 + 1e-6; v += s) c.lineTo(OX - hi(v), OY + v); for (v = v1; v >= v0 - 1e-6; v -= s) c.lineTo(OX + hi(v), OY + v); c.closePath(); }
  S.back({ z: -44, name: 'figB interiors' }, function (g) {
    g.path(function (c) { inner(c, -6.05, -1.35); }, { fill: P.HOLD });
    g.path(function (c) { inner(c, -1.35, 0.6); }, { fill: P.WHITE });
    g.path(function (c) { inner(c, 0.6, 2.75); }, { fill: P.WALL }); g.path(function (c) { inner(c, 2.75, 4.9); }, { fill: P.WALL }); g.path(function (c) { inner(c, 4.9, 7.0); }, { fill: P.WALL });
    ['ORL', 'LGD', 'MGD', 'UGD', 'QD'].forEach(function (d) {
      var D = DB[d], w = hi(D.v) - 0.02, k, pts = [];
      for (k = -10; k <= 10; k++) { var u = w * k / 10; pts.push(OX + u, OY + dv(d, u) - 0.1); } for (k = 10; k >= -10; k--) { var u2 = w * k / 10; pts.push(OX + u2, OY + dv(d, u2) - 0.1 - D.bd); }
      g.poly(pts, { fill: '#a8875a', stroke: P.OAKS, lw: 'hair' });                                                         /* the beam beyond, lengthwise */
      if (d !== 'ORL') [-1, 1].forEach(function (s) { var x = OX + s * (w - 0.05), y = OY + dv(d, w) - 0.1 - D.bd; g.poly([x, y, x - s * 0.7, y, x, y - 0.9], { fill: '#b08d55', stroke: P.OAKS, lw: 'hair' }); });
      g.shade(OX - w, OY + dv(d, 0) - 0.1 - D.bd - 0.3, 2 * w, 0.3, 0.12);
    });
    /* pillars on the centreline (behind the mast), well bulkheads, sounding of the far side */
    [[0.7, 2.45], [2.85, 4.6]].forEach(function (p) { g.rect(OX + 1.4, OY + p[0], 0.18, p[1] - p[0], { fill: '#a8875a', stroke: INK, lw: 'hair' }); g.rect(OX - 1.58, OY + p[0], 0.18, p[1] - p[0], { fill: '#a8875a', stroke: INK, lw: 'hair' }); });
    g.rect(OX - 1.6, OY - 5.55, 3.2, 4.2, { fill: '#3b2c1d' });
    /* port reveals: what you see through the open ports */
    ['LGD', 'MGD', 'UGD'].forEach(function (d) { var pv = portV(d); [-1, 1].forEach(function (s) { var a = OX + s * hi(pv[0]) , b = OX + s * (hb(pv[0]) + 0.05); g.rect(Math.min(a, b), OY + pv[0], Math.abs(b - a), pv[1] - pv[0], { fill: V.hamOn ? P.BLACK : P.PORTSKY }); }); });
    /* hold: iron pigs, shingle, leaguers end-on */
    g.rect(OX - 3.0, OY - 5.55, 6.0, 0.25, { fill: '#2b2c30' }); g.path(function (c) { c.moveTo(OX - 4.2, OY - 5.3); c.lineTo(OX + 4.2, OY - 5.3); c.lineTo(OX + 5.0, OY - 4.9); c.lineTo(OX - 5.0, OY - 4.9); c.closePath(); }, { fill: '#7a6e5c' });
    var t, k2; for (t = 0; t < 3; t++) for (k2 = -4; k2 <= 4; k2++) { var cu = k2 * 0.97 + (t % 2) * 0.48, cv = -4.9 + 0.475 + t * 0.84; if (Math.abs(cu) < 1.9 || Math.abs(cu) + 0.5 > hi(cv)) continue; g.circle(OX + cu, OY + cv, 0.47, { fill: XS.col.shade('#86683f', (XS.hash(k2, t) - 0.5) * 0.2), stroke: INK, lw: 'hair' }); if (g.px > 20) { g.circle(OX + cu, OY + cv, 0.38, { stroke: P.OAKS, lw: 'hair' }); g.rect(OX + cu - 0.03, OY + cv + 0.42, 0.06, 0.05, P.OAKS); } }
    /* orlop: cable coil end-on, a lantern */
    g.ellipse(OX - 4.6, OY - 0.7, 1.3, 0.62, { fill: '#9b7f4f', stroke: INK, lw: 'fine' }); g.ellipse(OX - 4.6, OY - 0.7, 0.6, 0.28, { fill: '#7a6240', stroke: INK, lw: 'hair' });
    g.rect(OX + 3.4, OY - 1.35, 1.8, 1.3, { fill: '#d7c9a6', stroke: INK, lw: 'fine' });
    [['ORL', -2.6], ['LGD', 2.6], ['MGD', -2.6], ['UGD', 2.6]].forEach(function (l) { K.lamp(g, OX + l[1], OY + dv(l[0], 0) + (l[0] === 'ORL' ? 1.4 : 1.6), { type: 'lantern', on: true, pool: 0, size: 0.13, drop: 0.1 }); });
    /* gun garlands on the far side */
    ['LGD', 'MGD', 'UGD'].forEach(function (d) { var y = OY + dv(d, 2) + 0.12, i; for (i = 0; i < 6; i++) g.circle(OX - 2.6 + i * 0.16, y, 0.065, P.IRON); });
  });

  /* ============================== CUT STRUCTURE (front) ============================== */
  S.front({ z: 3, name: 'figB hull cut' }, function (g) {
    /* side of the hull, split at the port openings */
    var cuts = [-7.6]; ['LGD', 'MGD', 'UGD'].forEach(function (d) { var pv = portV(d); cuts.push(pv[0], pv[1]); }); cuts.push(8.6);
    [-1, 1].forEach(function (s) {
      for (var i = 0; i < cuts.length; i += 2) {
        var v0 = cuts[i], v1 = cuts[i + 1], pts = [], v, st2 = 0.2;
        for (v = v0; v < v1; v += st2) pts.push(OX + s * hb(v), OY + v); pts.push(OX + s * hb(v1), OY + v1);
        for (v = v1; v > v0; v -= st2) pts.push(OX + s * hi(v), OY + v); pts.push(OX + s * hi(v0), OY + v0);
        g.poly(pts, { cut: 'oak' });
      }
      /* copper below the waterline */
      var cp = [], v2; for (v2 = -7.6; v2 <= 0; v2 += 0.25) cp.push([OX + s * (hb(v2) + 0.03), OY + v2]); g.polyline(cp, { stroke: P.SHEATH, lw: 3 }); g.polyline(cp, { stroke: P.VERD, lw: 'hair' });
      /* wales: thicker bands at the waterline */
      g.line(OX + s * hb(-0.4), OY - 0.4, OX + s * hb(1.2), OY + 1.2, { stroke: P.BLACK, lw: 4 });
      /* port lids open, hinged up */
      ['LGD', 'MGD', 'UGD'].forEach(function (d) { var pv = portV(d), x = OX + s * hb(pv[1]), y = OY + pv[1]; g.poly([x, y, x + s * 0.12, y, x + s * 0.12 + s * 0.6, y + 0.75, x + s * 0.6, y + 0.75], { fill: P.RED, stroke: INK, lw: 'fine' }); if (g.px > 14) g.line(x + s * 0.6, y + 0.75, x - s * 0.2, y + 1.1, { stroke: P.HEMP, lw: 'hair' }); });
      /* bulwark rail and hammock netting */
      g.rect(OX + s * hb(8.6) - 0.3 * (s > 0 ? 1 : 0), OY + 8.6, 0.3, 0.1, { fill: P.BLACK, stroke: INK, lw: 'fine' });
      g.rrect(OX + s * (hi(8.6) - 0.05) - (s > 0 ? 0.55 : 0), OY + 8.7, 0.55, 0.5, 0.15, { fill: '#e2ddd0', stroke: INK, lw: 'fine' });
    });
    /* decks cut across with camber; well bulkheads; keel, keelson */
    ['ORL', 'LGD', 'MGD', 'UGD', 'QD'].forEach(function (d) { var w = hi(DB[d].v), k, pts = []; for (k = -10; k <= 10; k++) { var u = w * k / 10; if (d === 'ORL' && Math.abs(u) < 1.6) continue; pts.push(OX + u, OY + dv(d, u)); } for (k = 10; k >= -10; k--) { var u2 = w * k / 10; if (d === 'ORL' && Math.abs(u2) < 1.6) continue; pts.push(OX + u2, OY + dv(d, u2) - 0.1); }
      if (d === 'ORL') { g.rect(OX - w, OY - 1.45, w - 1.6, 0.1, { fill: '#b8a67c', stroke: INK, lw: 'obj' }); g.rect(OX + 1.6, OY - 1.45, w - 1.6, 0.1, { fill: '#b8a67c', stroke: INK, lw: 'obj' }); } else g.poly(pts, { fill: P.DECK, stroke: INK, lw: 'obj' }); });
    g.rect(OX - 1.66, OY - 5.55, 0.1, 4.2, { cut: 'oak' }); g.rect(OX + 1.56, OY - 5.55, 0.1, 4.2, { cut: 'oak' });
    g.poly([OX - 0.26, OY - 7.6, OX + 0.26, OY - 7.6, OX + 0.26, OY - 6.9, OX + 2.0, OY - 6.25, OX + 2.0, OY - 6.05, OX - 2.0, OY - 6.05, OX - 2.0, OY - 6.25, OX - 0.26, OY - 6.9], { cut: 'oak' });
    g.rect(OX - 0.25, OY - 6.05, 0.5, 0.5, { cut: 'oak' });
    /* the mainmast passing through every deck, broken off above */
    g.rect(OX - 0.5, OY - 5.55, 1.0, 14.9, { fill: P.MAST, stroke: INK, lw: 'obj' }); g.rect(OX + 0.15, OY - 5.55, 0.35, 14.9, { fill: P.MASTS });
    var i; for (i = 0; i < 8; i++) g.rect(OX - 0.52, OY - 4.6 + i * 1.75, 1.04, 0.1, { fill: P.OCHRES, stroke: INK, lw: 'hair' });
    g.path(function (c) { c.moveTo(OX - 0.7, OY + 9.35); c.quadraticCurveTo(OX - 0.3, OY + 9.6, OX, OY + 9.35); c.quadraticCurveTo(OX + 0.3, OY + 9.1, OX + 0.7, OY + 9.35); c.lineTo(OX + 0.7, OY + 9.1); c.lineTo(OX - 0.7, OY + 9.1); c.closePath(); }, { fill: P.PAPER });
    /* chain pump tubes */
    [-0.55, 0.55].forEach(function (u) { g.rect(OX + u - 0.12, OY - 5.5, 0.24, 6.3, { fill: '#8c6b45', stroke: INK, lw: 'fine' }); });
  });

  /* ============================== GUNS AND DRILL (mid) ============================== */
  var OFFS = [0, 15, 30, 45, 60, 75], GUNSB = [];
  ['LGD', 'MGD', 'UGD'].forEach(function (d, di) { [-1, 1].forEach(function (s, si) { GUNSB.push({ d: d, s: s, ph: OFFS[di * 2 + si] }); }); });
  V.figbCycle = function (gn, t) { var tq = S.actionRunning('quarters') ? S.actionTime('quarters') : -1; return { c: XS.loop(t + gn.ph, 90) * 90, live: tq > 20 }; };
  /* carriage front |u| for cycle time c */
  function gunU(G, c, live) {
    if (live) { if (c < 0.55) return XS.lerp(G.out, G.inn, XS.ease(c / 0.55, 'out')); }
    else if (c < 12) return XS.lerp(G.out, G.inn, XS.ease(c / 12, 'inOut'));
    if (c < 44) return G.inn; if (c < 62) return XS.lerp(G.inn, G.out, (c - 44) / 18); return G.out;
  }
  GUNSB.forEach(function (gn) {
    var G = GB[gn.d], s = gn.s;
    gn.u = function (t) { var cy = V.figbCycle(gn, t); return gunU(G, cy.c, cy.live); };
    S.mid({ z: 52, name: 'figB gun ' + gn.d + s, bbox: [OX + s * 9.2, OY + DB[gn.d].v - 0.5, OX + s * 3.2, OY + DB[gn.d].v + 2] }, function (g, t) {
      var cy = V.figbCycle(gn, t), c = cy.c, fu = gunU(G, c, cy.live), yd = OY + dv(gn.d, 5.2), fx = OX + s * fu, rx = fx - s * G.cl;
      var jump = cy.live && c < 0.6 ? 0.05 * Math.sin(c / 0.6 * Math.PI) : 0, ang = (G.out - fu) / G.tf * s;
      /* breeching: from ringbolts at the side through the cascabel; slack bight when out, taut when in */
      var sx = OX + s * (hi(dv(gn.d, 7)) - 0.05), syb = yd + 0.55, cx = rx - s * 0.05, cyy = yd + G.ax + jump, slack = Math.max(0, (G.out - fu) < 2 ? (2.3 - (G.out - fu)) * 0.12 : 0);
      g.quad(sx, syb, (sx + cx) / 2, (syb + cyy) / 2 - slack * 2.4, cx, cyy, { stroke: P.HEMP, lw: 1.6 });
      /* side tackle and train tackle */
      if (g.px > 10) { g.line(sx, yd + 0.85, fx - s * 0.2, yd + G.ch * 0.8, { stroke: '#c2a46a', lw: 'fine' }); g.line(rx, yd + 0.25, OX + s * 1.9, yd + 0.05, { stroke: '#c2a46a', lw: 'fine' }); }
      g.push().translate(0, jump);
      /* carriage: stepped elm cheek */
      var y0 = yd + G.tr * 0.5, ch = G.ch;
      g.poly([fx, y0, rx, y0, rx, y0 + ch * 0.45, rx + s * G.cl * 0.25, y0 + ch * 0.45, rx + s * G.cl * 0.25, y0 + ch * 0.62, rx + s * G.cl * 0.5, y0 + ch * 0.62, rx + s * G.cl * 0.5, y0 + ch * 0.8, fx - s * G.cl * 0.25, y0 + ch * 0.8, fx - s * G.cl * 0.25, y0 + ch, fx, y0 + ch], { fill: P.OCHRE, stroke: INK, lw: 'fine' });
      if (g.px > 18) { g.line(rx + s * 0.05, y0 + 0.08, fx - s * 0.05, y0 + 0.08, { stroke: P.OCHRES, lw: 'hair' }); g.poly([rx + s * 0.25, y0 + ch * 0.62, rx + s * 0.7, y0 + ch * 0.62, rx + s * 0.25, y0 + ch * 0.62 + 0.14], { fill: P.OAK, stroke: INK, lw: 'hair' }); }
      /* trucks (rotating) */
      [[fx - s * 0.32, G.tf / 2], [rx + s * 0.3, G.tr / 2]].forEach(function (tk) { var r = tk[1], a = ang * (G.tf / 2) / r, cx0 = tk[0], cy0 = yd + r; g.circle(cx0, cy0, r, { fill: '#8a6a45', stroke: INK, lw: 'fine' }); if (g.px > 12) { g.line(cx0 - r * 0.8 * Math.cos(a), cy0 - r * 0.8 * Math.sin(a), cx0 + r * 0.8 * Math.cos(a), cy0 + r * 0.8 * Math.sin(a), { stroke: P.OAKS, lw: 'hair' }); g.line(cx0 + r * 0.8 * Math.sin(a), cy0 - r * 0.8 * Math.cos(a), cx0 - r * 0.8 * Math.sin(a), cy0 + r * 0.8 * Math.cos(a), { stroke: P.OAKS, lw: 'hair' }); } g.circle(cx0, cy0, r * 0.22, { fill: P.IRON }); });
      /* the piece: trunnions at 0.43 from the breech */
      var bx = fx - s * (G.L - G.mo), mx = fx + s * G.mo, ay = yd + G.ax, rb = G.br / 2, rm = G.br * 0.34;
      g.poly([bx, ay - rb, bx + (mx - bx) * 0.3, ay - rb * 0.92, bx + (mx - bx) * 0.32, ay - rb * 0.8, mx - s * 0.18, ay - rm, mx - s * 0.08, ay - rm * 1.25, mx, ay - rm * 1.2, mx, ay + rm * 1.2, mx - s * 0.08, ay + rm * 1.25, mx - s * 0.18, ay + rm, bx + (mx - bx) * 0.32, ay + rb * 0.8, bx + (mx - bx) * 0.3, ay + rb * 0.92, bx, ay + rb], { fill: P.IRON, stroke: INK, lw: 'fine' });
      g.circle(bx - s * 0.08, ay, 0.07, { fill: P.IRON, stroke: INK, lw: 'hair' });
      if (g.px > 14) { g.line(bx, ay + rb * 0.6, mx, ay + rm * 0.85, { stroke: P.IRONL, lw: 'hair' }); g.circle(bx + (mx - bx) * 0.43, ay - 0.02, 0.07, { fill: P.IRON, stroke: P.IRONL, lw: 'hair' }); g.rect(bx + s * 0.12 - 0.05, ay + rb - 0.02, 0.1, 0.06, { fill: '#5b4a2a' }); }
      g.pop();
      /* the staff (sponge / rammer) in the bore, sticking out through the port */
      var op = c >= 12 && c < 44 && c > 5, ins = 0;
      if (op) { ins = c < 22 ? 1.6 + 0.6 * Math.sin((c - 12) * 1.9) : 1.2 + 1.3 * Math.abs(Math.sin((c - 22) * 0.45)); var hx = mx - s * ins, ex = hx + s * 3.2; g.line(hx, ay + jump, ex, ay + jump + 0.15, { stroke: '#a8875a', lw: 2.2 }); g.rect(hx - (s > 0 ? 0.3 : 0), ay - 0.07, 0.3, 0.14, { fill: c < 22 ? '#d9cdb8' : P.OAK, stroke: INK, lw: 'hair' }); }
      /* firing: vent jet, muzzle flash, smoke */
      if (cy.live) {
        if (c < 0.08) { g.poly([mx, ay - 0.15, mx + s * 2.5, ay, mx, ay + 0.15], { fill: '#ffe9a8', stroke: '#f08a2c', lw: 1 }); g.line(bx + s * 0.12, ay + rb, bx + s * 0.12, ay + rb + 0.4, { stroke: '#ffd36b', lw: 3 }); }
        if (c < 9) { var r = (1.5 + Math.min(c, 2) * 1.25) * (c > 7 ? (9 - c) / 2 : 1); V.puff(g, OX + s * 9.0 + s * c * 0.3, ay + c * 0.25, r * 0.5, 1, '#e7e4dc', '#c8c4bb'); V.puff(g, OX + s * 9.6 + s * c * 0.45, ay + 0.4 + c * 0.35, r * 0.36, 2, '#dcd9d1', '#bdb9b0'); if (c < 4) V.puff(g, mx + s * 0.3, ay + 0.6 + c * 0.2, (0.3 + c * 0.15) * 0.6, 3, '#d4d1c9', '#b5b1a8'); }
      }
    });
    /* the crew: captain, sponger/rammer, loader, two tacklemen, powder boy */
    var yd = OY + dv(gn.d, 5.2), sc = gn.d === 'UGD' ? 0.98 : 0.95;
    function cyc(t) { return V.figbCycle(gn, t).c; }
    function rear(t) { return OX + s * (gn.u(t) - G.cl); }
    S.person({ role: 'Gun captain', costume: C.petty({ hat: 'bandana' }), scale: sc, z: 54, minPx: 5, facing: s,
      note: function (t) { var c = cyc(t); return c < 5 ? '"Stop your vent!"' : c < 22 ? '"Sponge your gun!"' : c < 44 ? '"Load with cartridge... shot your gun!"' : c < 62 ? '"Run out!"' : c < 70 ? 'Priming: quill tube in the vent, powder in the pan, lock cocked.' : c < 84 ? '"Point your gun!"' : '"Make ready!" Waiting for the roll.'; },
      at: function (t) { var c = cyc(t), off = c > 84 || c < 1 ? 1.1 : 0.55; return [rear(t) - s * off, yd]; },
      pose: function (t) { var c = cyc(t); return c < 1 || c > 84 ? 'crouch' : c >= 62 && c < 70 ? 'inspect' : c >= 70 ? 'aim' : 'stand'; } });
    S.person({ role: 'Sponger and rammer', costume: C.sailor({ sleeves: 'short' }), scale: sc, z: 50, minPx: 5, facing: s,
      note: 'Wets the lambswool sponge in the fire bucket and twists it home to kill any spark before the next cartridge goes in.',
      at: function (t) { return [OX + s * Math.min(gn.u(t) + G.mo - 0.55, hi(DB[gn.d].v + 1) - 0.45), yd]; },
      pose: function (t) { var c = cyc(t); return c >= 12 && c < 44 ? 'push' : 'stand'; } });
    S.person({ role: 'Loader', costume: C.sailor(), scale: sc, z: 51, minPx: 6, facing: s,
      note: 'Enters the cartridge seam down, then the 32 lb shot in both hands, then a wad.',
      at: function (t) { return [OX + s * Math.min(gn.u(t) + G.mo - 1.15, hi(DB[gn.d].v + 1) - 1.0), yd]; },
      pose: function (t) { var c = cyc(t); return c >= 22 && c < 44 ? 'reach' : c >= 44 && c < 62 ? 'haul' : 'stand'; } });
    [0.35, 1.0].forEach(function (k, j) {
      S.person({ role: 'Tackle man', costume: C.sailor({ top: j ? '#e9e2d0' : '#2f4368' }), scale: sc, z: 47 + j, minPx: 6,
        note: 'Tailing on the side tackle: walking the gun out until the carriage thumps against the sill.',
        at: function (t) { var c = cyc(t), x = OX + s * (gn.u(t) - G.cl * 0.5 + 0.2 - k * 0.9); return [x, yd]; },
        pose: function (t) { var c = cyc(t); return { pose: c >= 44 && c < 62 ? 'haul' : c >= 70 && c < 84 ? 'lever' : 'stand', facing: c >= 44 && c < 62 ? s : -s }; } });
    });
    S.person({ role: 'Powder boy', costume: 'powderMonkey', scale: 0.78, z: 49, minPx: 6, facing: -s,
      note: 'Brings one cartridge at a time in a closed wooden case, and sits on it until it is wanted.',
      at: function (t) { var c = cyc(t), x = c < 18 ? OX + s * 1.9 : c < 24 ? OX + s * XS.lerp(1.9, gn.u(t) + G.mo - 1.6, (c - 18) / 6) : c < 30 ? OX + s * (gn.u(t) + G.mo - 1.6) : c < 36 ? OX + s * XS.lerp(gn.u(t) + G.mo - 1.6, 1.9, (c - 30) / 6) : OX + s * 1.9; return [x, yd]; },
      pose: function (t) { var c = cyc(t); return c < 18 || c > 36 ? { pose: 'sit', carry: null, facing: -s } : c < 24 ? { pose: 'walk', u: c * 1.2, carry: 'box', facing: s } : c < 30 ? { pose: 'reach', carry: null, facing: s } : { pose: 'walk', u: c * 1.2, carry: null, facing: -s }; } });
  });
  /* other people in B: holders, orlop, quarterdeck */
  [[-3.6, -3.07, 'kneel+hammer', 'Holder', 'Chocking a leaguer with dunnage so it cannot roll.'], [3.4, -3.07, 'crouch', 'Holder', null], [-5.8, -1.35, 'sitGround', 'Seaman, watch below', 'Dozing sitting up on the cable coil.'], [4.3, -1.35, 'inspect', "Gunner's mate", 'Checking the padlock on the hanging magazine.'], [-3.0, 7.1, 'lookout', 'Lieutenant', 'Watching the gun drill below through the grating.'], [3.8, 7.1, 'stand', 'Marine', null]].forEach(function (m, i) {
    var y = m[1] === -1.35 ? OY - 1.35 + (m[2] === 'sitGround' ? 0.58 : 0) : m[1] === 7.1 ? OY + dv('QD', m[0]) : OY + m[1];
    S.person({ role: m[3], note: m[4] || undefined, costume: m[3] === 'Marine' ? C.marine({ prop: 'musket' }) : m[3] === 'Lieutenant' ? C.lieut() : C.sailor(), at: [OX + m[0], y], pose: m[2], facing: m[0] < 0 ? 1 : -1, scale: i < 4 ? 0.9 : 1, minPx: 6, z: 45 });
  });
  /* hammocks end-on in the night state */
  S.mid({ z: 46, name: 'figB hammocks', bbox: [OX - 7, OY + 0.6, OX + 7, OY + 5] }, function (g) {
    if (st.night < 0.5) return; ['LGD', 'MGD'].forEach(function (d) { var y = OY + DB[d].v + (d === 'LGD' ? 2.15 : 2.0) - 0.1 - DB[d].bd - 0.35, u; for (u = -6.6; u <= 6.6; u += 0.36) { if (Math.abs(u) < 0.8) continue; g.ellipse(OX + u, y - 0.15, 0.17, 0.15, { fill: '#e2ddd0', stroke: INK, lw: 'hair' }); } });
  });
  /* hotspots H85-H88 */
  [[-5.2, 1.8, 'Gun drill', 'Follow one crew through the cycle: stop the vent, worm, sponge, load cartridge, load shot and wad, ram, run out, prime, point, fire. A crack crew took about 90 seconds. Only the key hands of each crew are drawn; a full crew for the pair was about 14.', 0],
   [-3.4, 1.3, 'Breeching', 'A hemp rope about 7 cm thick, through a ring on the back of the gun and bolted to the ship\'s side, stops nearly 3 tons of recoiling gun after about 2.4 m.', 12],
   [-7.6, 2.0, 'The wooden wall', 'At the waterline the side is about 0.6 m of oak: outer planking, frames set almost touching, and inner planking.', 12],
   [0.0, 9.0, 'Inboard-profile licence', 'The main drawing is cut along the centreline. A few rooms that lie to one side are shown where they fall along the length, and this cross-section shows what the long view cannot.', 10]].forEach(function (h) { var o = { x: OX + h[0], y: OY + h[1], title: h[2], text: h[3] }; if (h[4]) o.minPx = h[4]; S.hotspot(o); });
  S.zone({ x: OX, y: OY - 8.6, w: 9, title: 'FIGURE B', minPx: 6, maxPx: 40 });
});
