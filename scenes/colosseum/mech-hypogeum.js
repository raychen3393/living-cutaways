/* COLOSSEUM part — the hypogeum: cage lifts (M1), scenery platform (M2), trapdoors, lamps (M11),
   corridor fittings (Z2–Z16) and the crews who work there. All machinery is muscle, rope, timber and lead;
   every mechanism is a reconstruction (after H.-J. Beste and the 2015 working replica). */
XS.part('colosseum', function (S) {
  var C = S.C, K = XS.kit, INK = XS.INK, col = C.col, PI = Math.PI, TAU = XS.TAU, sin = Math.sin, cos = Math.cos, CO = XS.costume, hash = XS.hash;
  var L = C.LIFT, P = C.PEG;

  /* ---------------- costumes shared by all the people files ---------------- */
  var SK = ['#c68a5c', '#b97a4e', '#d9a877', '#8a5636', '#e0b58a', '#a86a42'];
  C.cos = {
    loin: function (i) { var sk = SK[i % SK.length]; return CO.romanSlave(i, { skin: sk, garment: 'nude-modest', garmentColor: '#cfc3a8', top: sk, bottom: sk, sleeves: 'none', belt: null, bulk: 1.08 }); },
    stage: function (i) { return CO.romanSlave(i, { garmentColor: '#7b5a3c', top: '#7b5a3c', garment: i % 2 ? 'apron' : 'tunic', belt: '#3f2f22' }); },
    keeper: function (i) { return CO.romanPleb(i, { garmentColor: '#b98f45', top: '#6b4a30', belt: '#3f2f22', boots: '#8a6a4a' }); },
    /* r4: sand men vary: off-white, oatmeal, sand-dust brown, a few in caps */
    haren: function (i) { var gc = ['#efe9da', '#d9cdb0', '#c2ae88', '#e6dcc4', '#b9a68a'][i % 5]; return CO.romanSlave(i, { garmentColor: gc, top: gc, belt: ['#8a6a4a', '#5c4630', '#a8432f'][i % 3], hat: i % 4 === 1 ? 'cap' : undefined, hatColor: '#d8d0bc' }); },
    slave: function (i) { return CO.romanSlave(i, { garmentColor: ['#8f8672', '#7d8468', '#9a8a70'][i % 3] }); },
    sailor: function (i) { return CO.romanPleb(i, { garmentColor: i % 3 ? col.sailor : '#cfc6b0', top: col.sailor, belt: col.rope, hat: i % 2 ? 'cap' : 'none', hatColor: '#d8d0bc', shoes: 'none', barefoot: true }); },
    usher: function (i) { return CO.romanPleb(i, { garmentColor: '#3f6a4a', top: '#3f6a4a', prop: 'rod' }); },
    senator: function (i) { return CO.romanSenator(i); },
    knight: function (i) { return CO.romanCitizen(i, { garmentColor: col.toga, trim: col.clavus }); },
    citizen: function (i) { return CO.romanCitizen(i, hash(i, 3) < 0.2 ? { cape: ['#8a6a4a', '#5f7a56', '#7a5a4a'][i % 3] } : {}); },
    pullatus: function (i) { var c = col.pull[i % col.pull.length]; return CO.romanPleb(i, { garment: hash(i, 4) < 0.5 ? 'cloak' : 'tunic', garmentColor: c, top: c, hat: hash(i, 5) < 0.14 ? 'straw' : 'none' }); },
    woman: function (i) { var c = col.stola[i % col.stola.length]; return CO.romanWoman(i, { garmentColor: c, hat: hash(i, 6) < 0.45 ? 'veil' : 'none', hatColor: XS.col.shade(c, 0.25) }); },
    referee: function (i) { return CO.romanCitizen(i, { garment: 'robe', garmentColor: '#f4efe4', trim: col.clavus, stripe: col.clavus, prop: 'staff' }); },
    musician: function (i) { return CO.romanPleb(i, { garment: 'robe', garmentColor: '#4f7fb0', top: '#4f7fb0', belt: '#e0d6bc' }); },
    lictor: function (i) { return CO.romanCitizen(i, { garmentColor: col.toga, prop: 'rod', propColor: '#8a5a36' }); },
    praetorian: function (i) { return CO.romanPleb(i, { garmentColor: '#f1ece2', top: '#f1ece2', cape: '#7a2a2a', belt: '#5c4630', prop: 'gladius' }); },
    vestal: function (i) { return CO.romanWoman(i, { garmentColor: '#f7f4ec', hat: 'veil', hatColor: '#f7f4ec', trim: '#7a2a5a', sash: '#b8402f' }); },
    soldier: function (i) { return CO.romanPleb(i, { garmentColor: '#e9dfc8', top: '#e9dfc8', cape: '#7b5a3c', belt: '#3f2f22', prop: 'staff' }); },
    vendor: function (i) { return CO.romanPleb(i); },
    /* r4: three distinct hunters: red tunic, ochre tunic with a dark cap of hair, white tunic with a small round shield */
    hunter: function (i) { var k = i % 3; var o = CO.romanPleb(i, { garmentColor: ['#b9533c', '#d6b56f', '#f1ece2'][k], top: ['#b9533c', '#d6b56f', '#f1ece2'][k], trim: ['#7a2c1e', '#3f6a8a', '#c9953a'][k], belt: ['#5c4630', '#3b2a1c', '#8a6a3a'][k], boots: ['#b9a27a', '#8a7050', '#cbb58c'][k], prop: 'spear' });
      if (k === 2) { o.shield = 'round'; o.shieldColor = '#8a6a3a'; } if (k === 1) o.beard = o.beard || 'short'; return o; },
    glad: function (type, i) {
      var base = { hat: 'gladiator', hatColor: col.bronze, shield: 'scutum', shieldColor: '#a8243a', prop: 'gladius', garmentColor: '#efe6d0', belt: col.bronze, bulk: 1.14 };
      if (type === 'thraex') { base.shield = 'round'; base.shieldColor = '#27375f'; base.prop = 'cutlass'; base.boots = '#b8bcc4'; base.trim = '#c9953a'; base.hatColor = '#b8bcc4'; base.garmentColor = '#2f4a7a'; base.belt = '#b8bcc4'; }   /* r4: steel helmet and greaves, blue loincloth: unlike the bronze murmillo */
      if (type === 'retiarius') { base.hat = 'none'; base.shield = null; base.prop = 'trident'; }
      if (type === 'secutor') { base.hat = 'greathelm'; base.hatColor = '#9a9aa0'; base.shieldColor = '#3f6a4a'; }
      if (type === 'hoplomachus') { base.hat = 'galea'; base.shield = 'round'; base.shieldColor = col.bronze; base.prop = 'spear'; base.boots = col.bronze; }
      if (type === 'provocator') { base.shieldColor = '#c9953a'; }
      var o = CO.gladiator(i, base); if (type === 'retiarius') { o.shield = null; o.hat = 'none'; } return o;
    }
  };
  /* lift fraction a moment ago, to know whether (and which way) a capstan is turning */
  C.liftDir = function (S, side) { var a = C.liftFrac(S, side), t = C.aT(S, 'beasts'), b; if (t >= 0) b = XS.seq(Math.max(0, t - 0.3), [[0, 0], [3, 0], [36, 1, 'linear'], [66.5, 1], [74, 0, 'linear'], [75, 0]]); else if (side > 0) { var u = XS.loop(S.t - 0.3, 120) * 120; b = XS.seq(u, [[0, 0], [20, 0], [30, 0.307, 'linear'], [35, 0.307], [43, 0, 'linear'], [120, 0]]); } else b = 0; return a > b + 1e-5 ? 1 : a < b - 1e-5 ? -1 : 0; };
  C.pegDir = function (S) { var st = S.state, up = S.actionRunning('mountain'); return up ? (st.hatch >= 1 && st.peg < 1 ? 1 : 0) : (st.peg > 0 ? -1 : 0); };
  C.beastOut = function (S) { var t = C.aT(S, 'beasts'); return t >= 38; };

  /* ---------------- local drawing helpers ---------------- */
  C.cage = function (g, x, y, w, h, gate, o) {   // side view; gate 0..1 raised (on the +x end unless o.flip)
    o = o || {}; var i, c = g.ctx;
    g.rect(x, y, w, 0.08, { fill: col.timberDk, stroke: INK, lw: 'fine' }); g.rect(x, y + h - 0.08, w, 0.08, { fill: col.timberDk, stroke: INK, lw: 'fine' });
    g.rect(x, y, 0.08, h, { fill: col.timberDk, stroke: INK, lw: 'fine' }); g.rect(x + w - 0.08, y, 0.08, h, { fill: col.timberDk, stroke: INK, lw: 'fine' });
    if (g.px > 9) { c.beginPath(); for (i = 1; i < w / 0.1 - 0.5; i++) { c.moveTo(x + i * 0.1, y + 0.08); c.lineTo(x + i * 0.1, y + h - 0.08); } g.paint({ stroke: '#2b2a33', lw: g.px > 40 ? 1.2 : 'hair' }); }
    if (gate > 0) { var gx = o.flip ? x - 0.05 : x + w - 0.05; g.rect(gx, y + h * gate, 0.1, h, { fill: '#2b2a33', stroke: INK, lw: 'hair' }); }
  };
  /* r3: proper quadrupeds instead of the kit cat scaled up. H = shoulder height; facing +1 = head to +x */
  function leg(g, x0, y0, x1, y1, w, fill) { g.line(x0, y0, x1, y1, { stroke: INK, lwWorld: w + 1.6 / g.px, cap: 'round' }); g.line(x0, y0, x1, y1, { stroke: fill, lwWorld: w, cap: 'round' }); }
  /* r4: jointed limb: a polyline of joints with a width per segment (outline pass, then fill), plus a paw */
  function limb(g, P, W, fill) { var i; for (i = 1; i < P.length; i++) g.line(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], { stroke: INK, lwWorld: W[i - 1] + 1.6 / g.px, cap: 'round' });
    for (i = 1; i < P.length; i++) g.line(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], { stroke: fill, lwWorld: W[i - 1], cap: 'round' }); }
  function foreLeg(g, sx, sy, px, py, f, H, fill) { var ex = (sx + px) / 2 - f * 0.08 * H, ey = py + 0.42 * H; limb(g, [[sx, sy], [ex, ey], [px, py + 0.04 * H]], [0.2 * H, 0.12 * H], fill); g.ellipse(px + f * 0.05 * H, py + 0.035 * H, 0.09 * H, 0.04 * H, { fill: fill, stroke: INK, lw: 'hair' }); }
  function hindLeg(g, hx, hy, px, py, f, H, fill) { var kx = hx + f * 0.14 * H, ky = hy - 0.3 * H, ax = px - f * 0.14 * H, ay = py + 0.26 * H; limb(g, [[hx, hy], [kx, ky], [ax, ay], [px, py + 0.04 * H]], [0.26 * H, 0.14 * H, 0.1 * H], fill); g.ellipse(px + f * 0.05 * H, py + 0.035 * H, 0.09 * H, 0.04 * H, { fill: fill, stroke: INK, lw: 'hair' }); }
  C.bigCat = function (g, x, y, H, kind, o) {
    var f = o.facing || 1, ph = (o.phase || 0) * TAU, mv = o.moving, lion = kind === 'lion', base = lion ? '#c99a55' : '#d9b04a', dk = XS.col.shade(base, -0.25);
    var sw = function (k) { return mv ? 0.28 * H * sin(ph + k) : 0; }, lift = function (k) { return mv ? Math.max(0, 0.08 * H * cos(ph + k)) : 0; };
    var hipX = x - f * 0.5 * H, shX = x + f * 0.42 * H, by = y + 0.68 * H, lw = 0.13 * H;
    if (g.px * H < 5) { g.rect(x - 0.7 * H, y + 0.3 * H, 1.4 * H, 0.5 * H, base); return; }
    /* far legs (darker), tail */
    hindLeg(g, hipX, by, hipX + f * sw(PI) - f * 0.05 * H, y + lift(PI), f, H, dk); foreLeg(g, shX, by, shX + f * sw(0), y + lift(0), f, H, dk);
    var tx = x - f * 0.78 * H; g.bezier(tx, by + 0.12 * H, tx - f * 0.35 * H, by + 0.1 * H, tx - f * 0.45 * H, y + 0.2 * H + (mv ? 0.1 * H * sin(ph * 0.5) : 0), tx - f * 0.62 * H, y + 0.45 * H, { stroke: INK, lwWorld: 0.07 * H + 1.4 / g.px, cap: 'round' });
    g.bezier(tx, by + 0.12 * H, tx - f * 0.35 * H, by + 0.1 * H, tx - f * 0.45 * H, y + 0.2 * H + (mv ? 0.1 * H * sin(ph * 0.5) : 0), tx - f * 0.62 * H, y + 0.45 * H, { stroke: base, lwWorld: 0.07 * H, cap: 'round' });
    if (lion) g.ellipse(tx - f * 0.64 * H, y + 0.45 * H, 0.07 * H, 0.1 * H, { fill: '#6b4320', stroke: INK, lw: 'hair' });
    /* body: chest deeper than the loins */
    g.path(function (c) { c.moveTo(hipX - f * 0.32 * H, by + 0.1 * H); c.quadraticCurveTo(x, by + 0.36 * H, shX + f * 0.3 * H, by + 0.22 * H); c.quadraticCurveTo(shX + f * 0.42 * H, by - 0.12 * H, shX + f * 0.1 * H, by - 0.28 * H);
      c.quadraticCurveTo(x, by - 0.2 * H, hipX - f * 0.1 * H, by - 0.2 * H); c.quadraticCurveTo(hipX - f * 0.4 * H, by - 0.12 * H, hipX - f * 0.32 * H, by + 0.1 * H); c.closePath(); }, { fill: base, stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(hipX, by - 0.16 * H); c.quadraticCurveTo(x, by - 0.22 * H, shX + f * 0.1 * H, by - 0.26 * H); c.lineTo(shX, by - 0.12 * H); c.quadraticCurveTo(x, by - 0.08 * H, hipX, by - 0.16 * H); c.closePath(); }, { fill: '#000', alpha: 0.12 });
    /* near legs */
    hindLeg(g, hipX - f * 0.04 * H, by - 0.05 * H, hipX + f * sw(0.0 + PI * 0.9) * 0.9, y + lift(PI * 0.9), f, H, base); foreLeg(g, shX + f * 0.04 * H, by - 0.05 * H, shX + f * sw(PI * 0.1 + PI), y + lift(PI * 1.1), f, H, base);
    /* r4: darker belly line under the body and pale chest */
    g.path(function (c) { c.moveTo(hipX + f * 0.05 * H, by - 0.17 * H); c.quadraticCurveTo(x, by - 0.27 * H, shX, by - 0.24 * H); c.quadraticCurveTo(x, by - 0.17 * H, hipX + f * 0.05 * H, by - 0.17 * H); c.closePath(); }, { fill: XS.col.shade(base, -0.3), alpha: 0.6 });
    /* head */
    var hx = shX + f * 0.42 * H, hy = by + 0.3 * H + (o.roar ? 0.05 * H : 0);
    if (lion) { g.circle(hx - f * 0.08 * H, hy - 0.02 * H, 0.33 * H, { fill: '#7a4a22', stroke: INK, lw: 'fine' }); if (g.px * H > 30) g.circle(hx - f * 0.12 * H, hy + 0.05 * H, 0.22 * H, { fill: '#8f5a2a' }); }
    g.circle(hx, hy, 0.17 * H, { fill: base, stroke: INK, lw: 'fine' });
    g.ellipse(hx + f * 0.15 * H, hy - 0.05 * H, 0.1 * H, 0.08 * H, { fill: XS.col.shade(base, 0.2), stroke: INK, lw: 'hair' });
    g.circle(hx - f * 0.06 * H, hy + 0.16 * H, 0.05 * H, { fill: base, stroke: INK, lw: 'hair' });
    if (g.px * H > 25) { g.circle(hx + f * 0.06 * H, hy + 0.04 * H, 0.022 * H, INK); g.circle(hx + f * 0.24 * H, hy - 0.04 * H, 0.025 * H, INK); }
    /* r4: leopard rosettes: broken dark rings with a tawny centre (not plain dots) */
    if (!lion && g.px * H > 14) { var i, r = XS.rand(7), c = g.ctx, rr = 0.045 * H; c.beginPath();
      for (i = 0; i < 16; i++) { var qx = hipX - f * 0.25 * H + f * r() * 1.0 * H, qy = by - 0.12 * H + r() * 0.34 * H, a0 = r() * 6.3; c.moveTo(qx + rr * cos(a0), qy + rr * sin(a0)); c.arc(qx, qy, rr, a0, a0 + 2.0); c.moveTo(qx + rr * cos(a0 + 2.6), qy + rr * sin(a0 + 2.6)); c.arc(qx, qy, rr, a0 + 2.6, a0 + 5.4); }
      g.paint({ stroke: '#3a2c1a', lwWorld: 0.02 * H + 0.5 / g.px }); }
  };
  C.ostrich = function (g, x, y, o) {
    var f = o.facing || 1, ph = sin((o.phase || 0) * TAU), lc = '#d9a894';
    leg(g, x, y + 1.25, x - 0.12 + ph * 0.3, y, 0.07, XS.col.shade(lc, -0.2)); leg(g, x, y + 1.25, x + 0.12 - ph * 0.3, y, 0.08, lc);
    g.ellipse(x - f * 0.1, y + 1.45, 0.55, 0.34, { fill: '#2b2a33', stroke: INK, lw: 'fine' });
    g.path(function (c) { c.moveTo(x - f * 0.55, y + 1.5); c.quadraticCurveTo(x - f * 0.8, y + 1.55, x - f * 0.75, y + 1.3); c.quadraticCurveTo(x - f * 0.6, y + 1.35, x - f * 0.5, y + 1.38); c.closePath(); }, { fill: '#f1ece2', stroke: INK, lw: 'hair' });
    g.quad(x + f * 0.35, y + 1.6, x + f * 0.55, y + 2.0, x + f * 0.45, y + 2.4, { stroke: INK, lwWorld: 0.1 + 1.4 / g.px, cap: 'round' }); g.quad(x + f * 0.35, y + 1.6, x + f * 0.55, y + 2.0, x + f * 0.45, y + 2.4, { stroke: lc, lwWorld: 0.1, cap: 'round' });
    g.ellipse(x + f * 0.5, y + 2.45, 0.12, 0.08, { fill: lc, stroke: INK, lw: 'hair' }); g.poly([x + f * 0.6, y + 2.47, x + f * 0.72, y + 2.42, x + f * 0.6, y + 2.4], { fill: '#c98a5a', stroke: INK, lw: 'hair' });
  };
  C.goat = function (g, x, y, o) {
    var f = o.facing || 1, ph = (o.phase || 0) * TAU, mv = o.moving, cl = '#e8e0cc', s = mv ? 0.12 * sin(ph) : 0;
    leg(g, x - f * 0.25, y + 0.45, x - f * 0.25 - f * s, y, 0.06, '#cfc6b0'); leg(g, x + f * 0.2, y + 0.45, x + f * 0.2 + f * s, y, 0.06, '#cfc6b0');
    leg(g, x - f * 0.3, y + 0.45, x - f * 0.3 + f * s, y, 0.07, cl); leg(g, x + f * 0.25, y + 0.45, x + f * 0.25 - f * s, y, 0.07, cl);
    g.ellipse(x, y + 0.55, 0.38, 0.18, { fill: cl, stroke: INK, lw: 'fine' });
    g.line(x + f * 0.3, y + 0.6, x + f * 0.42, y + 0.78, { stroke: INK, lwWorld: 0.12 + 1.4 / g.px, cap: 'round' }); g.line(x + f * 0.3, y + 0.6, x + f * 0.42, y + 0.78, { stroke: cl, lwWorld: 0.12, cap: 'round' });
    g.ellipse(x + f * 0.5, y + 0.8, 0.12, 0.07, { fill: cl, stroke: INK, lw: 'hair' }, f * -0.4);
    g.quad(x + f * 0.42, y + 0.86, x + f * 0.32, y + 1.02, x + f * 0.22, y + 0.95, { stroke: '#6b5a44', lw: 1.4 });
    g.line(x + f * 0.55, y + 0.74, x + f * 0.55, y + 0.66, { stroke: '#a89a80', lw: 1.2 });
    g.line(x - f * 0.38, y + 0.6, x - f * 0.46, y + 0.7, { stroke: INK, lw: 'fine' });
  };
  C.beast = function (g, kind, x, y, o) {   // lion / leopard / bear from the kit quadrupeds
    o = o || {};
    if (kind === 'lion' || kind === 'leopard') { C.bigCat(g, x, y, kind === 'lion' ? 0.95 : 0.66, kind, o); }
    else if (kind === 'bear') K.dog(g, x, y, { h: 1.05, color: '#6b4a30', facing: o.facing || 1, phase: o.phase || 0, moving: o.moving });
    else if (kind === 'ostrich') C.ostrich(g, x, y, o);
    else if (kind === 'goat') C.goat(g, x, y, o);
    else if (kind === 'hare') { K.cat(g, x, y, { h: 0.26, color: '#a8875f', facing: o.facing || 1, phase: o.phase || 0, moving: true }); }
  };
  /* the "mountain" set piece standing on the platform deck (deck top at y) */
  C.hill = function (g, y) {   /* r3: a 4.3 m wooded crag with a dark outline so it reads against the west gate */
    var P0 = [-1.8, 0, -1.7, 0.9, -1.35, 1.5, -1.1, 2.3, -0.7, 2.8, -0.45, 3.7, 0.0, 4.3, 0.35, 3.9, 0.6, 3.1, 1.0, 2.6, 1.3, 1.8, 1.6, 1.1, 1.8, 0];
    var pts = []; for (var i = 0; i < P0.length; i += 2) pts.push(P0[i], y + P0[i + 1] * 0.9);   // must clear the deck when lowered
    g.poly(pts, { fill: '#6f7c62', stroke: INK, lw: 'obj' });
    g.poly([0.0, y + 3.87, 0.35, y + 3.5, 0.6, y + 2.8, 1.0, y + 2.35, 1.3, y + 1.6, 1.6, y + 1.0, 1.8, y, 0.8, y, 0.5, y + 1.35, 0.2, y + 2.35], { fill: '#000', alpha: 0.18 });
    if (g.px > 9) { g.polyline([[-1.35, y + 1.35], [-0.5, y + 1.2], [0.1, y + 1.8], [1.0, y + 2.35]], g.ink('fine')); g.polyline([[-0.7, y + 2.5], [0.0, y + 2.7], [0.6, y + 2.8]], g.ink('fine')); g.polyline([[-1.7, y + 0.9], [-0.8, y + 0.75]], g.ink('hair')); }
    g.path(function (c) { c.moveTo(-0.4, y); c.lineTo(-0.4, y + 0.85); c.quadraticCurveTo(0, y + 1.25, 0.4, y + 0.85); c.lineTo(0.4, y); c.closePath(); }, { fill: '#2a2a26', stroke: INK, lw: 'fine' });   // the hidden door
    K.tree(g, -1.25, y + 1.3, 2.3, { type: 'poplar', seed: 4 }); K.tree(g, 0.05, y + 3.7, 0.95, { type: 'round', seed: 7 }); K.tree(g, 1.1, y + 2.2, 1.6, { type: 'round', seed: 9 });
    K.shrub(g, -0.9, y + 2.5, 0.55); K.shrub(g, 0.55, y + 2.75, 0.5); K.shrub(g, 1.45, y + 1.05, 0.5); K.shrub(g, -1.6, y + 0.85, 0.45);
    if (g.px > 6) { g.ellipse(-0.25, y + 3.25, 0.22, 0.12, { fill: '#9a9282', stroke: INK, lw: 'hair' }); g.ellipse(0.85, y + 1.9, 0.25, 0.14, { fill: '#9a9282', stroke: INK, lw: 'hair' }); }
  };

  function capstan(g, cx, r, ang, y0, y1, dr, yd0, yd1) {   // section view: shaft, drum with rope turns, two sets of four bars
    var i, lv;
    g.rect(cx - 0.3, -6, 0.6, 0.14, { fill: col.travSh, stroke: INK, lw: 'fine' }); g.rect(cx - 0.22, -5.92, 0.44, 0.1, { fill: col.bronze, stroke: INK, lw: 'hair' });
    for (lv = 0; lv < 2; lv++) { var by = lv ? -2.0 : -5.0, a0 = ang + PI / 8 + lv * PI / 4;
      for (i = 0; i < 4; i++) { var a = a0 + i * PI / 2; if (sin(a) > 0) g.rect(Math.min(cx, cx + r * cos(a)), by - 0.05, Math.abs(r * cos(a)), 0.1, { fill: XS.col.shade(col.timber, -0.25), stroke: INK, lw: 'hair' }); } }
    g.rect(cx - 0.16, y0, 0.32, y1 - y0, { fill: col.timber, stroke: INK, lw: 'obj' }); g.rect(cx + 0.04, y0, 0.12, y1 - y0, { fill: '#000', alpha: 0.12 });
    g.rect(cx - dr, yd0, dr * 2, yd1 - yd0, { fill: col.timberDk, stroke: INK, lw: 'obj' });
    if (g.px > 12) for (i = 0; i < 6; i++) { var yy = yd0 + 0.06 + i * (yd1 - yd0 - 0.1) / 6 + XS.loop(ang / TAU, 1) * 0.02; g.line(cx - dr, yy, cx + dr, yy + 0.05, { stroke: col.rope, lw: 1.3 }); }
    for (lv = 0; lv < 2; lv++) { by = lv ? -2.0 : -5.0; a0 = ang + PI / 8 + lv * PI / 4; g.rect(cx - 0.24, by - 0.14, 0.48, 0.28, { fill: col.timberDk, stroke: INK, lw: 'fine' });
      for (i = 0; i < 4; i++) { a = a0 + i * PI / 2; if (sin(a) <= 0) { g.rect(Math.min(cx, cx + r * cos(a)), by - 0.06, Math.abs(r * cos(a)), 0.12, { fill: col.timber, stroke: INK, lw: 'fine' }); } } }
  }
  function sheave(g, x, y, a) { g.circle(x, y, 0.14, { fill: col.timberDk, stroke: INK, lw: 'fine' }); if (g.px > 25) { g.line(x - 0.1 * cos(a), y - 0.1 * sin(a), x + 0.1 * cos(a), y + 0.1 * sin(a), { stroke: col.bronze, lw: 'fine' }); g.circle(x, y, 0.03, col.bronze); } }
  var ROPE = { stroke: col.rope, lw: 1.4 };

  /* ---------------- mezzanine working floors in G and B (cut timber) ---------------- */
  S.front({ z: -3, name: 'mezzanines', bbox: [-21, -3.3, 21, -2.95] }, function (g) {
    [[3.1, 5.5], [18.1, 20.9]].forEach(function (e) { [-1, 1].forEach(function (s) {
      var x0 = Math.min(e[0] * s, e[1] * s), w = e[1] - e[0], i;
      g.rect(x0, -3.07, w, 0.07, { cut: 'timber', lw: 'fine' });
      if (g.px > 10) for (i = 0; i < w / 0.45; i++) g.rect(x0 + 0.12 + i * 0.45, -3.25, 0.12, 0.18, { cut: 'oak', lw: 'hair' });
    }); });
  });

  /* ---------------- M1: the two cage lifts ---------------- */
  [-1, 1].forEach(function (s) {
    var N = s > 0, kind = N ? 'leopard' : 'lion';
    function X(x) { return x * s; }
    S.mid({ z: 12, name: 'lift ' + s, bbox: N ? [13, -6.1, 21, 0.2] : [-21, -6.1, -13, 0.2], minPx: 2.5 }, function (g, t) {
      var f = C.liftFrac(S, s), cy = L.yLo + (L.yHi - L.yLo) * f, ang = C.capAngle(S, s), i, cw = -1.3 - 4.1 * f, x0 = Math.min(X(L.x0), X(L.x1));
      /* guide frame: oak posts, cross-braced */
      g.rect(X(15.65) - 0.09, -6, 0.18, 5.5, { fill: col.timberDk, stroke: INK, lw: 'fine' }); g.rect(X(17.35) - 0.09, -6, 0.18, 5.5, { fill: col.timberDk, stroke: INK, lw: 'fine' });
      if (g.px > 8) { g.line(X(15.65), -6, X(17.35), -4.2, { stroke: '#5b452e', lw: 'fine' }); g.line(X(17.35), -6, X(15.65), -4.2, { stroke: '#5b452e', lw: 'fine' }); g.line(X(15.65), -0.9, X(17.35), -0.9, { stroke: '#5b452e', lw: 1.5 }); }
      /* counterweight: lead pigs on a rope in the wall groove, moving opposite to the cage */
      g.line(X(15.74), -0.65, X(15.74), cw, ROPE); for (i = 0; i < 4; i++) g.rect(X(15.74) - 0.12, cw - 0.2 - i * 0.19, 0.24, 0.17, { fill: col.lead, stroke: INK, lw: 'hair' });
      /* cage, its load and the bridle */
      if (!C.beastOut(S) || C.aT(S, 'beasts') > (N ? 64.6 : 65)) C.beast(g, kind, X(L.cx) + (N ? 0.25 * sin(t * 1.3) : 0), cy + 0.08, { facing: N ? (cos(t * 1.3) > 0 ? 1 : -1) : s * -1, phase: t * (N ? 0.9 : 0), moving: N });
      C.cage(g, x0, cy, 1.6, 1.1, C.gateFrac(S), { flip: N });
      g.line(X(L.x0 + 0.2), cy + 1.1, X(L.cx), cy + 1.3, ROPE); g.line(X(L.x1 - 0.2), cy + 1.1, X(L.cx), cy + 1.3, ROPE);
      /* haul rope: drum -> wall slot -> chase sheave -> head sheaves -> bridle */
      g.polyline([[X(19.3), -3.7], [X(17.75), -3.7], [X(17.75), -0.65], [X(16.5), -0.65], [X(16.5), cy + 1.3]], ROPE);
      g.polyline([[X(16.4), cy + 1.3], [X(16.4), -0.72], [X(15.9), -0.65], [X(15.74), -0.65]], { stroke: col.rope, lw: 1 });
      sheave(g, X(17.75), -3.7, ang * 1.4); sheave(g, X(17.75), -0.65, ang * 1.4); sheave(g, X(16.5), -0.65, ang * 1.4); sheave(g, X(15.9), -0.65, -ang * 1.4);
      /* capstan in corridor B, pawl post beside the drum */
      capstan(g, X(L.capX), 1.25, ang, -6, -0.9, 0.2, -4.0, -3.4);
      g.rect(X(18.5) - 0.06, -4.6, 0.12, 1.4, { fill: col.timberDk, stroke: INK, lw: 'hair' }); g.line(X(18.5), -3.6, X(19.3), -3.45 + 0.04 * sin(ang * 8), { stroke: '#2b2a33', lw: 1.5 });
      if (g.px > 34) g.text(N ? 'XV' : 'XIV', X(L.capX), -1.2, { size: 0.2, fill: '#f1e3c0', align: 'center' });
      /* trapdoor leaf: swings down about its hinge to rest on the cage sill and make a ramp */
      var a = C.leafFrac(S) * L.leafA;
      g.push().translate(X(L.hinge[0]), L.hinge[1]).rotate(-a * s);
      g.rect(Math.min(0, s * L.leaf), -0.07, L.leaf, 0.1, { cut: 'timber', lw: 'fine' }); g.rect(Math.min(0, s * L.leaf), 0.03, L.leaf, 0.07, { fill: col.sand, stroke: INK, lw: 'hair' });
      g.pop();
      g.circle(X(L.hinge[0]), L.hinge[1], 0.07, { fill: '#2b2a33' });
      /* prop beam and latch pin under the free edge while shut */
      if (a < 0.02) g.line(X(14.6), -0.2, X(14.75), -1.85, { stroke: col.timberDk, lw: 2 });
    });
    /* daylight falling through the open trap into corridors D and C, hard-edged */
    S.mid({ z: 3, name: 'trap daylight ' + s, bbox: N ? [13, -6.1, 19, 0] : [-17, -6.1, -11, 0], minPx: 3 }, function (g) {
      var a = C.leafFrac(S); if (a < 0.05) return; var w = 2.9 * a;
      g.poly([X(13.4), -0.1, X(13.4) + s * w, -0.1, X(13.4) + s * w + 2.6, -5.0, X(13.4) + 2.6, -5.0], { fill: '#fff3c8', alpha: 0.22 });
    });
    /* r4: the trap opening under the leaf was empty (sky showed through as a pale-blue "glazed" band): the shaft's dark
       void, the timber trimmer beams that frame the opening, and the leaf's own planks seen from below */
    S.back({ z: -12, name: 'trap opening ' + s, bbox: N ? [13.3, -0.55, 16.4, -0.05] : [-16.4, -0.55, -13.3, -0.05] }, function (g) {
      var xa = Math.min(X(13.4), X(16.3));
      g.rect(xa, -0.52, 2.9, 0.45, { fill: '#2e2624' });
      g.rect(xa, -0.52, 2.9, 0.12, { fill: col.timberDk, stroke: INK, lw: 'fine' });
      if (g.px > 10) for (var k = 0; k < 6; k++) g.rect(xa + 0.1 + k * 0.48, -0.36, 0.3, 0.12, { fill: '#5b452e', stroke: INK, lw: 'hair' });
    });
    /* latch man's perch in corridor D */
    /* r4: a proper latch platform: plank deck on two posts from the floor, a hand rail, and a ladder up from corridor D's floor */
    S.back({ z: -14, name: 'perch ' + s, bbox: N ? [12.6, -6.05, 14.2, -0.9] : [-14.2, -6.05, -12.6, -0.9], minPx: 4 }, function (g) {
      var xa = Math.min(X(12.75), X(13.75)), i;
      g.rect(xa, -2.0, 1.0, 0.1, { fill: col.timber, stroke: INK, lw: 'fine' });
      [12.8, 13.65].forEach(function (x) { g.rect(Math.min(X(x), X(x + 0.08)), -6, 0.08, 4.0, { fill: col.timberDk, stroke: INK, lw: 'hair' }); });
      g.line(X(12.8), -1.05, X(13.73), -1.05, { stroke: col.timberDk, lw: 1.6 }); g.line(X(12.8), -1.9, X(12.8), -1.05, { stroke: col.timberDk, lw: 1.2 });
      g.line(X(13.95), -6, X(13.75), -1.9, { stroke: col.timber, lw: 1.4 }); g.line(X(14.25), -6, X(14.05), -1.9, { stroke: col.timber, lw: 1.4 });
      if (g.px > 8) for (i = 1; i < 14; i++) { var yy = -6 + i * 0.3, d = (yy + 6) / 4.1 * 0.2; g.line(X(13.95 - d), yy, X(14.25 - d), yy, { stroke: col.timber, lw: 'fine' }); }
    });
    S.emitter({ kind: 'dust', x: X(14.2), y: -0.4, box: [1.2, 0.2], rate: 14, life: 1.6, vel: [0, -1.5], gravity: -3, size: 0.06, color: col.sand, band: 'mid', z: 14, minPx: 8, name: 'trap sand ' + s, on: function (t, S) { var a = C.aT(S, 'beasts'); return a > 30 && a < 33.5; } });
    /* straw fire-brands at the back of the cage */
    S.emitter({ kind: 'flame', x: X(17.5), y: -1.4, rate: 14, life: 0.5, size: 0.12, band: 'mid', z: 60, minPx: 8, name: 'straw torch ' + s, on: function (t, S) { var a = C.aT(S, 'beasts'); return a > 36.8 && a < 39.5; } });
  });

  /* ---------------- M2: the scenery platform in gallery H and its two capstans in G ---------------- */
  S.back({ z: -14, name: 'pegma trestles', bbox: [-2.3, -6, 2.3, -5.3], minPx: 5 }, function (g) {
    [-1.4, 1.4].forEach(function (x) { g.poly([x - 0.35, -6, x, -5.6, x + 0.35, -6], { stroke: col.timberDk, lw: 2 }); g.rect(x - 0.4, -5.66, 0.8, 0.07, { fill: col.timber, stroke: INK, lw: 'hair' }); });
  });
  S.mid({ z: 10, name: 'pegma', bbox: [-5.6, -6.1, 5.6, 3.2], minPx: 2.5 }, function (g) {
    var f = S.state.peg, y = C.pegY(S), hf = S.state.hatch, i, angN = f * P.turns * TAU;
    /* guide grooves, corner ropes up to the head sheaves, through the walls to the G capstans */
    [-1, 1].forEach(function (s) {
      g.rect(Math.min(s * 2.18, s * 2.3), -6, 0.12, 5.3, { fill: '#2a2424' });
      g.polyline([[s * 1.8, y], [s * 2.0, -0.7], [s * 2.7, -0.78], [s * 2.7, -3.8], [s * 4.1, -3.8]], ROPE);
      sheave(g, s * 2.0, -0.7, angN * s); sheave(g, s * 2.7, -3.8, angN * s); sheave(g, s * 2.7, -0.78, angN * s);
      capstan(g, s * P.capX, 1.05, angN * s, -6, -0.9, 0.225, -4.2, -3.5);
      g.rect(Math.min(s * 2.02, s * 2.2), y - 0.3, 0.18, 0.3, { fill: col.timberDk, stroke: INK, lw: 'hair' });       // guide shoes
    });
    C.hill(g, y);
    g.rect(-P.w, y - 0.25, P.w * 2, 0.25, { cut: 'timber', lw: 'obj' });
    if (g.px > 10) for (i = 0; i < 4; i++) g.rect(-1.6 + i * 1.0, y - 0.42, 0.2, 0.18, { fill: col.timberDk, stroke: INK, lw: 'hair' });
    /* arena hatch: four deck panels slide sideways on greased runners under the fixed deck */
    [-1, 1].forEach(function (s) { for (i = 0; i < 2; i++) { var x = s * (i * 0.95 + hf * 1.9), dy = -0.3 * Math.min(1, hf * 5);
      g.rect(Math.min(x, x + s * 0.95), -0.22 + dy, 0.95, 0.07, { cut: 'timber', lw: 'fine' }); g.rect(Math.min(x, x + s * 0.95), -0.15 + dy, 0.95, 0.15, { fill: col.sand, stroke: INK, lw: 'fine' }); } });
  });
  S.mid({ z: 2, name: 'hatch daylight', bbox: [-2.4, -6.1, 5, 0], minPx: 3 }, function (g) {
    var hf = S.state.hatch; if (hf < 0.05) return; g.poly([-1.9 * hf, -0.2, 1.9 * hf, -0.2, 1.9 * hf + 2.4, -4.8, -1.9 * hf + 2.9, -6, -1.9 * hf + 1.2, -6], { fill: '#fff3c8', alpha: 0.2 });
  });
  S.emitter({ kind: 'dust', x: -1.9, y: -0.5, box: [3.8, 0.1], rate: 16, life: 1.8, vel: [0, -1.2], gravity: -3, size: 0.05, color: col.sand, band: 'mid', z: 14, minPx: 8, name: 'hatch sand', on: function (t, S) { return S.state.hatch > 0.02 && S.state.hatch < 0.98; } });

  /* ---------------- M11: lamp brackets (static) and flames (flicker, flat colour) ---------------- */
  S.back({ z: -13, name: 'lamp brackets', bbox: [-22.8, -3.6, 22.8, -1], minPx: 8 }, function (g) {
    C.LAMPS.forEach(function (p) { g.line(p[0] - 0.18, p[1] - 0.12, p[0] + 0.12, p[1] - 0.12, { stroke: '#1d1a1c', lw: 1.5 }); g.ellipse(p[0], p[1] - 0.07, 0.13, 0.055, { fill: col.bronze, stroke: INK, lw: 'hair' }); });
  });
  S.mid({ z: 4, name: 'lamp flames', bbox: [-22.8, -3.6, 22.8, -1], minPx: 5 }, function (g, t) {
    var c = g.ctx, i; c.beginPath();
    for (i = 0; i < C.LAMPS.length; i++) { var p = C.LAMPS[i], h = 0.16 * (1 + 0.1 * sin(t * 44 + i * 2.1)); c.moveTo(p[0] + 0.07, p[1] - 0.02); c.quadraticCurveTo(p[0] + 0.14, p[1] + h * 0.5, p[0] + 0.1, p[1] + h); c.quadraticCurveTo(p[0] + 0.02, p[1] + h * 0.5, p[0] + 0.07, p[1] - 0.02); }
    g.paint({ fill: col.flame });
  });

  /* ---------------- corridor fittings (static) ---------------- */
  S.back({ z: -15, name: 'fittings south', bbox: [-22.8, -6, -2.3, -0.5], minPx: 4 }, function (g) {
    var i;
    /* Z3 G south: prop store — painted wooden trees, a ship's prow left from old shows */
    g.poly([-5.4, -6, -5.05, -4.3, -4.7, -6], { fill: '#5f8a4a', stroke: INK, lw: 'fine' }); g.rect(-5.1, -6, 0.1, 0.5, col.timberDk);
    g.path(function (c) { c.moveTo(-3.2, -3.0); c.lineTo(-3.2, -2.3); c.quadraticCurveTo(-3.3, -1.5, -3.9, -1.35); c.quadraticCurveTo(-3.55, -2.1, -3.75, -3.0); c.closePath(); }, { fill: '#a8432f', stroke: INK, lw: 'fine' }); if (g.px > 20) g.circle(-3.42, -2.0, 0.09, { fill: '#f1ece2', stroke: INK, lw: 'hair' });
    /* Z5 F south: gladiators' waiting corridor — bench, armour pegs, Nemesis shrine (conjectural) */
    g.rect(-8.7, -5.55, 1.7, 0.1, { fill: col.timber, stroke: INK, lw: 'fine' }); g.rect(-8.6, -6, 0.1, 0.45, col.timberDk); g.rect(-7.2, -6, 0.1, 0.45, col.timberDk);
    g.rect(-8.7, -3.5, 2.4, 0.07, { fill: col.timberDk, stroke: INK, lw: 'hair' });
    g.rrect(-8.5, -4.75, 0.62, 1.05, 0.12, { fill: '#a8243a', stroke: INK, lw: 'fine' }); g.circle(-8.19, -4.22, 0.1, { fill: col.bronze, stroke: INK, lw: 'hair' });
    g.rect(-7.75, -4.25, 0.5, 0.52, { fill: '#27375f', stroke: INK, lw: 'fine' });
    if (g.px > 10) { [-7.05, -6.7].forEach(function (x, k) { g.path(function (c) { c.arc(x, -3.85, 0.17, PI, 0, true); c.lineTo(x + 0.22, -4.0); c.lineTo(x - 0.22, -4.0); c.closePath(); }, { fill: k ? '#9a9aa0' : col.bronze, stroke: INK, lw: 'hair' }); if (!k) g.poly([x - 0.1, -3.7, x, -3.5, x + 0.12, -3.7], { fill: col.bronze, stroke: INK, lw: 'hair' }); });
      g.line(-6.45, -6, -6.45, -4.3, { stroke: col.timberDk, lw: 1.5 }); g.polyline([[-6.57, -4.1], [-6.57, -4.3], [-6.33, -4.3], [-6.33, -4.1]], { stroke: '#9a9aa0', lw: 1.2 }); g.line(-6.45, -4.3, -6.45, -4.05, { stroke: '#9a9aa0', lw: 1.2 }); }
    g.path(function (c) { K.archPath(c, -8.1, -2.9, 0.6, 0.3, 0.6, 'round'); }, { fill: '#2a2424', stroke: '#6a5140', lw: 'fine' }); if (g.px > 16) { g.rect(-8.2, -2.9, 0.2, 0.42, { fill: col.marbleSh, stroke: INK, lw: 'hair' }); g.circle(-8.1, -2.4, 0.07, col.marbleSh); }
    if (g.px > 40) { g.polyline([[-6.9, -4.9], [-6.9, -5.2], [-7.0, -5.45]], { stroke: '#c9bfae', lw: 'hair' }); g.line(-6.9, -5.2, -6.8, -5.45, { stroke: '#c9bfae', lw: 'hair' }); g.circle(-6.9, -4.84, 0.05, { stroke: '#c9bfae', lw: 'hair' }); g.text('XIII', -6.6, -5.1, { size: 0.12, fill: '#c9bfae' }); }
    /* Z7 E south: sand store — bins, baskets, rakes, handcart, saffron-water amphorae and a bronze funnel */
    g.rect(-11.9, -6, 1.3, 1.0, { fill: col.timber, stroke: INK, lw: 'obj' }); g.path(function (c) { c.moveTo(-11.85, -5.0); c.quadraticCurveTo(-11.2, -4.55, -10.65, -5.0); c.closePath(); }, { fill: col.sand, stroke: INK, lw: 'fine' });
    K.amphora(g, -9.8, -6, { h: 1.1 }); K.amphora(g, -10.2, -6, { h: 1.05 }); if (g.px > 14) g.poly([-9.95, -4.8, -9.65, -4.8, -9.76, -5.0, -9.84, -5.0], { fill: col.bronze, stroke: INK, lw: 'hair' });
    if (g.px > 8) { g.line(-11.8, -4.9, -11.7, -3.2, { stroke: col.timberDk, lw: 1.4 }); g.line(-11.85, -3.2, -11.55, -3.2, { stroke: col.timberDk, lw: 2 }); K.bucket(g, -10.5, -6); }
    /* Z13 B south and Z15 A south: tallow, lead pipe on hooks along corridor A */
    K.bucket(g, -18.4, -6); g.rect(-22.75, -1.25, 1.2, 0.1, { fill: col.lead, stroke: INK, lw: 'hair' });
    g.rect(-22.1, -5.9, 0.7, 0.6, { fill: col.lead, stroke: INK, lw: 'fine' });   // hypogeum trough fed by the pipe
    C.cage(g, -22.65, -5.85, 0.9, 0.9, 0);
  });
  S.back({ z: -15, name: 'fittings north', bbox: [2.3, -6, 22.8, -0.5], minPx: 4 }, function (g) {
    var i;
    /* Z4 G north: spare rope coils, tallow bucket, twelve lead counterweight pigs */
    for (i = 0; i < 3; i++) g.ellipse(3.5, -5.9 + i * 0.16, 0.3, 0.1, { fill: col.rope, stroke: INK, lw: 'fine' });
    for (i = 0; i < 12; i++) g.rect(5.0 + (i % 2) * 0.24, -6 + Math.floor(i / 2) * 0.13, 0.22, 0.12, { fill: col.lead, stroke: INK, lw: 'hair' });
    /* Z6 F north: meat hooks with joints, straw, water tub, hooked poles, a torch in a bracket */
    g.line(6.4, -4.2, 8.6, -4.2, { stroke: '#2b2a33', lw: 1.4 }); [7.9, 8.4].forEach(function (x) { g.line(x, -4.2, x, -4.42, { stroke: '#2b2a33', lw: 1 }); g.ellipse(x, -4.66, 0.13, 0.26, { fill: '#a8432f', stroke: INK, lw: 'hair' }); });
    g.path(function (c) { c.moveTo(6.35, -6); c.quadraticCurveTo(6.6, -5.5, 7.0, -6); c.closePath(); }, { fill: '#d8c27a', stroke: INK, lw: 'hair' });
    g.line(8.6, -6, 8.45, -3.9, { stroke: col.timberDk, lw: 1.3 });
    /* Z8 E north: scenery flats — a painted temple front, a wooden city gate; carpenter's bench with a glue pot */
    g.poly([9.55, -6, 9.55, -3.6, 10.5, -3.0, 11.45, -3.6, 11.45, -6], { fill: '#eadfc6', stroke: INK, lw: 'fine' }); for (i = 0; i < 4; i++) g.rect(9.7 + i * 0.5, -5.9, 0.16, 2.2, { fill: '#d6c9ac', stroke: INK, lw: 'hair' }); g.poly([9.6, -3.62, 10.5, -3.08, 11.4, -3.62], { fill: '#b8402f', stroke: INK, lw: 'hair' });
    g.rect(10.0, -6, 1.8, 0.75, { fill: 'rgba(0,0,0,0)' }); K.table(g, 10.0, -6, 1.8, { h: 0.8, color: 'timber', items: 'tools' });
    /* Z10 D north: drain gulley; Z14 B north; Z16 A north */
    K.bucket(g, 20.5, -6); g.rect(21.55, -1.25, 1.2, 0.1, { fill: col.lead, stroke: INK, lw: 'hair' });
    C.cage(g, 21.75, -5.85, 0.9, 0.9, 0);
  });
  /* Z6: two rolling cages seen end-on, a pacing leopard and a sitting bear */
  S.mid({ z: 8, name: 'keeper cages', bbox: [6.3, -6, 8.7, -4.6], minPx: 5 }, function (g, t) {
    var fast = XS.loop(t, 70) > 0.5 && XS.loop(t, 70) < 0.66 ? 2.4 : 1, px = 6.95 + 0.22 * sin(t * 1.1 * fast);
    g.push(); g.clipRect(6.48, -5.8, 0.98, 1.1); C.beast(g, 'leopard', px, -5.72, { facing: cos(t * 1.1 * fast) > 0 ? 1 : -1, phase: t * 0.8 * fast, moving: true }); g.pop();
    var rear = XS.loop(t, 70) > 0.42 && XS.loop(t, 70) < 0.5;
    g.ellipse(7.95, -5.35 + (rear ? 0.12 : 0), 0.33, 0.4 + (rear ? 0.1 : 0), { fill: '#6b4a30', stroke: INK, lw: 'fine' }); g.circle(7.95, -4.85 + (rear ? 0.2 : 0), 0.2, { fill: '#6b4a30', stroke: INK, lw: 'fine' }); g.circle(7.8, -4.68 + (rear ? 0.2 : 0), 0.07, '#6b4a30'); g.circle(8.1, -4.68 + (rear ? 0.2 : 0), 0.07, '#6b4a30'); g.ellipse(7.95, -4.9 + (rear ? 0.2 : 0), 0.08, 0.06, '#c9a877');
    C.cage(g, 6.45, -5.8, 1.02, 1.12, 0); C.cage(g, 7.5, -5.8, 0.95, 1.12, 0);
    [6.6, 7.3, 7.65, 8.3].forEach(function (x) { g.circle(x, -5.88, 0.12, { fill: col.timberDk, stroke: INK, lw: 'fine' }); });
  });
  K_torch();
  function K_torch() { S.emitter({ kind: 'flame', x: 8.45, y: -3.85, rate: 9, life: 0.5, size: 0.1, band: 'mid', z: 9, minPx: 9, name: 'keeper torch' }); }

  /* =========================== PEOPLE of the hypogeum =========================== */
  /* capstan crews: four men per level walk the bars round. Their x is the bar end seen in section. */
  function crew(cx, r, floorY, lvl, angFn, dirFn, mk, seed, roleTxt, noteBusy) {
    for (var k = 0; k < 4; k++) (function (k) {
      var a0 = PI / 8 + lvl * PI / 4 + k * PI / 2, rr = r - 0.12, idle = ['talk', 'lean', 'drink', 'stand'][(k + lvl + seed) % 4];
      S.person({ role: roleTxt, costume: C.cos.loin(seed * 8 + lvl * 4 + k), z: sin(a0) > 0 ? 46 : 52,
        at: function (t) { return [cx + rr * cos(angFn() + a0), floorY]; },
        pose: function (t) { var d = dirFn(), a = angFn() + a0, v = -sin(a) * d * mk;
          if (d) return { pose: 'push', facing: v >= 0 ? 1 : -1, u: Math.abs(angFn()) * rr * 0.8 + k, prop: undefined, note: noteBusy };
          return { pose: idle, facing: k % 2 ? 1 : -1, prop: idle === 'drink' ? 'cup' : undefined, note: 'Waiting at the bars for the horn' }; } });
    })(k);
  }
  [-1, 1].forEach(function (s) {
    var angL = function () { return C.capAngle(S, s); }, dirL = function () { return C.liftDir(S, s); };
    crew(s * L.capX, 1.25, -6, 0, angL, dirL, s, s > 0 ? 1 : 2, 'Capstan hand, lift ' + (s > 0 ? 'XV' : 'XIV'), 'Walking the bar round: about ten seconds a turn, 3¼ turns a lift');
    crew(s * L.capX, 1.25, -3, 1, angL, dirL, s, s > 0 ? 3 : 4, 'Capstan hand, upper level', 'Eight men to a capstan, four on each floor');
    var angP = function () { return S.state.peg * P.turns * TAU * s; }, dirP = function () { return C.pegDir(S); };
    crew(s * P.capX, 1.05, -6, 0, angP, dirP, s, s > 0 ? 5 : 6, 'Platform capstan hand', 'Sixteen men raise the scenery platform 5.2 m');
    crew(s * P.capX, 1.05, -3, 1, angP, dirP, s, s > 0 ? 7 : 8, 'Platform capstan hand', 'Sixteen men raise the scenery platform 5.2 m');
    /* overseer with rod and horn, lamp boy */
    S.person({ name: s > 0 ? 'Felix' : 'Hermes', role: 'Overseer of lift ' + (s > 0 ? 'XV' : 'XIV'), costume: C.cos.stage(40 + s), at: [s * 20.55, -6], facing: -s, prop: 'rod',
      pose: function () { var d = C.liftDir(S, s), t = C.aT(S, 'beasts'); return { pose: t >= 2 && t < 3.5 ? 'drink' : d ? 'point' : 'stand', prop: t >= 2 && t < 3.5 ? 'cup' : 'rod', note: d ? 'Calling the step' : 'Listening for the signal from above' }; } });
    /* latch man on his perch in D */
    S.person({ role: 'Latch man', costume: C.cos.stage(50 + s), at: [s * 13.25, -1.9], facing: s, pose: function () { var t = C.aT(S, 'beasts'); return (t > 29.5 && t < 33) ? { pose: 'reach', note: 'Pulling the pin: the leaf drops on its check rope' } : (t > 66 && t < 69.5) ? { pose: 'reach', note: 'Hauling the leaf shut on its rope behind the beast' } : { pose: 'sit', note: 'On his platform by the latch: one pin holds the trapdoor shut' }; } });
    /* runner in corridor A */
    S.walker({ role: 'Runner', note: 'Carries orders between the arena door and the lift crews', costume: C.cos.slave(60 + s), route: [[s * 22.5, -6], [s * 21.7, -6]], mode: 'pingpong', speed: 0.5, stops: [{ i: 0, dur: 6, pose: 'listen' }, { i: 1, dur: 5, pose: 'talk' }], minPx: 6 });
  });
  /* Z2: stage hands dressing the hill, foreman with a wax tablet, the boy who waters the shrubs. They ride the platform. */
  var pf = S.frame(function () { return [0, C.pegY(S)]; }, { bbox: [-2.3, -6, 2.3, 1] });
  S.person({ name: 'Onesimus', role: 'Foreman of the scenery', note: 'Ticking off the set pieces for the afternoon on a wax tablet', costume: C.cos.stage(71), at: [2.0, -6], facing: -1, pose: function () { return S.actionRunning('mountain') && S.state.hatch < 1 ? 'pointUp' : 'write'; }, prop: 'tablet', z: 60 });
  S.person({ role: 'Stage hand', note: 'Steadying the cypress in its tub', costume: C.cos.stage(72), frame: pf, at: [-1.2, 0], facing: -1, pose: 'reach', z: 60 });
  S.person({ role: 'Stage hand', note: 'Pinning the painted canvas rocks to the frame', costume: C.cos.stage(73), frame: pf, at: [1.55, 0], facing: -1, pose: 'hammer', z: 60 });
  S.person({ role: 'Boy', note: 'Watering the real shrubs so they last the day', costume: CO.romanSlave(74, { child: true, build: 0.7 }), frame: pf, at: [0.75, 0], facing: -1, pose: 'crouch', prop: 'jug', z: 60 });
  S.person({ role: 'Stage hand', costume: C.cos.stage(75), at: [-2.05, -6], facing: 1, pose: function () { return C.pegDir(S) ? 'pointUp' : 'inspect'; }, note: 'Watching the guide shoes in their grooves', z: 60 });
  /* Z5: gladiators waiting, trainer, medicus, oilers, guard (ST12 "Bandage" is the two seated here) */
  S.person({ name: 'Priscus', role: 'Retiarius, waiting', note: 'Net and trident, no helmet: the lightest armed of all', costume: C.cos.glad('retiarius', 3), at: [-6.7, -6], facing: -1, pose: 'stand' });
  S.person({ name: 'Verus', role: 'Secutor, waiting', note: 'His smooth helmet gives the net nothing to catch on', costume: C.cos.glad('secutor', 4), at: [-7.3, -6], facing: 1, pose: 'strap' });
  S.person({ name: 'Eutychus', role: 'Medicus (the troupe’s doctor)', costume: CO.romanCitizen(81, { garment: 'tunic', garmentColor: '#d9cdb8' }), at: [-8.0, -6], facing: -1, pose: function (t) { var u = XS.loop(t, 80) * 80;
    if (u < 26) return { pose: 'crouch+inspect', note: 'Unrolling a linen bandage round a cut forearm: wine to clean it, then honey' };
    if (u < 40) return { pose: 'talk', note: 'Telling him to keep it dry and come back tomorrow' };
    return { pose: 'crouch', note: 'Packing lint and bandages back in his box' }; } });
  S.person({ name: 'Flamma', role: 'Provocator, has fought', note: 'Head down on the bench while the doctor works', costume: C.cos.glad('provocator', 5), at: [-8.45, -6], facing: 1, pose: function (t) { return XS.loop(t, 80) > 0.8 ? { pose: 'sit+drink', prop: 'cup', note: 'Raises the cup to Nemesis before he drinks' } : { pose: 'sit', prop: null, note: 'Head down on the bench while the doctor works' }; }, prop: null });
  /* Z6: keepers */
  /* the animal keeper is ST11 'The bear's dinner' in stories-r2.js */
  S.person({ role: 'Boy with a water skin', costume: CO.romanSlave(92, { child: true, build: 0.72 }), at: [6.42, -6], facing: 1, pose: 'stand', carry: 'jug', minPx: 6 });
  /* Z7 / Z8 */
  S.person({ role: 'Harenarius', note: 'Filling baskets with clean river sand', costume: C.cos.haren(101), at: [-10.4, -6], facing: -1, pose: 'shovel' });
  S.person({ role: 'Clerk', note: 'Counting baskets out, and back in', costume: CO.romanCitizen(102, { garment: 'tunic' }), at: [-9.7, -6], facing: -1, pose: 'write', prop: 'tablet', z: 44 });
  S.person({ role: 'Carpenter', note: 'Squaring a new brace for a scenery flat', costume: C.cos.stage(111), at: [11.6, -6], facing: -1, pose: 'hammer' });
  S.person({ role: 'Scene painter', note: 'Touching up the columns of a canvas temple', costume: C.cos.stage(112), at: [9.75, -5.3], facing: 1, pose: 'reach', prop: 'tool', z: 48 });
  S.back({ z: -14, name: 'painter steps', bbox: [9.5, -6, 10.1, -5.2], minPx: 7 }, function (g) { K.stairs(g, 10.05, -6, 9.6, -5.3, { color: 'timber', steps: 3 }); });
  S.person({ role: 'Sweeper', costume: C.cos.slave(121), at: [14.2, -6], facing: -1, pose: 'sweep', note: 'Clearing the sand that falls each time the trap opens' });
  S.person({ role: 'Plumber', note: 'Soldering a joint in the lead pipe that feeds the spray tank', costume: C.cos.stage(131), at: [-22.1, -6], facing: -1, pose: 'reach', prop: 'ladle', minPx: 6 });
  /* ST10 lamp boy: visits each lamp in turn with an oil jug */
  S.story({ name: 'lamp boy', actors: { boy: { name: 'Lucius', role: 'Lamp boy', costume: CO.romanSlave(141, { child: true, build: 0.74 }) } }, script: function (a) {
    var b = a.boy.at(-20.2, -6, 1).carry('jug', 'hands').note('No daylight down here: every lamp needs oil twice a day');
    [-20.2, -13.8, -7.5, 0.9, 7.5, 13.8, 20.2].forEach(function (x) { b.walkTo(x, -6, { speed: 1.1 }).pose('reach', 5, { note: 'Topping up the lamp and trimming the wick' }); });
    b.note('Back for more oil').walkTo(-20.2, -6, { speed: 1.5 });
  } });
  /* rats along the drain covers */
  S.walker({ critter: 'rat', role: 'Rat', route: [[-1.9, -6], [1.9, -6]], mode: 'pingpong', speed: 1.1, minPx: 12 });
  S.walker({ critter: 'rat', role: 'Rat', route: [[21.6, -6], [22.7, -6]], mode: 'pingpong', speed: 0.8, minPx: 12 });
  S.walker({ critter: 'rat', role: 'Rat', route: [[-14.8, -6], [-12.8, -6]], mode: 'pingpong', speed: 1.3, minPx: 12 });
});
