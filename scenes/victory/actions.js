/* HMS VICTORY part: actions.js — the six buttons (dossier 6):
   quarters (A1 beat to quarters, rolling broadside) · anchor (A2 weigh anchor) · pump (A3 pump ship) ·
   hammocks (A4 pipe down hammocks: night, toggle) · dinner (A5 pipe to dinner and grog) · reef (A6 reef topsails). */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, TAU = Math.PI * 2, st = S.state;
  st.yardDrop = 0; st.reef = 0; st.night = 0; st.seaSpd = 2.6;
  function T(id) { return S.actionRunning(id) ? S.actionTime(id) : -1; }

  /* ---------- the registry ---------- */
  S.action({ id: 'quarters', label: 'Beat to quarters', desc: 'The drum rolls, every man runs to his gun, and the port battery fires a rolling broadside, twice.', duration: 125, cooldown: 5,
    camera: function (p, t) { return t < 20 ? { x: 30, y: 4, w: 46 } : { x: 34, y: 3.5, w: 34 }; } });
  S.action({ id: 'anchor', label: 'Weigh anchor', desc: 'The ship heaves to; about 260 men at the capstan bars heave in the cable with the messenger and nippers; the anchor is catted and fished.', duration: 90, cooldown: 5,
    camera: function (p, t) { return t < 72 ? { x: 42, y: 0, w: 44 } : { x: 54, y: 4, w: 22 }; } });
  S.action({ id: 'pump', label: 'Pump ship', desc: 'The chain pumps are manned and the bilge in the well is pumped out over the side.', duration: 45, cooldown: 3,
    camera: function () { return { x: 25, y: -0.5, w: 20 }; } });
  S.action({ id: 'hammocks', label: 'Pipe down hammocks', desc: 'Night falls: lanterns are lit, ports closed and 500 hammocks slung 14 inches apart. Press again for "Up all hammocks".', toggle: true,
    camera: function (p, t) { return t < 60 ? { x: 33, y: 1.5, w: 24 } : null; } });
  S.action({ id: 'dinner', label: 'Pipe to dinner', desc: 'Eight bells at noon: the mess cooks fetch the boiled beef and pease from the galley and the grog is served.', duration: 55, cooldown: 3,
    camera: function () { return { x: 35.5, y: 2.6, w: 26 }; } });
  S.action({ id: 'reef', label: 'Reef topsails', desc: 'Topmen lay aloft, the topsail yards are lowered, a reef is tied in and the yards are hoisted again.', duration: 86, cooldown: 3,
    camera: function (p, t) { return t < 18 || t > 60 ? { x: 30, y: 26, w: 60 } : { x: 28, y: 37, w: 36 }; } });

  /* ---------- continuous state ---------- */
  V.hamOn = false;
  S.onUpdate(function (t, dt) {
    var ta = T('anchor');
    var seaT = ta >= 0 && ta < 84 ? 0.15 : 2.6; st.seaSpd += XS.clamp(seaT - st.seaSpd, -0.25 * dt, 0.25 * dt);
    var nt = S.actionRunning('hammocks') ? 1 : 0; st.night += XS.clamp(nt - st.night, -dt / 14, dt / 14);
    var on = st.night > 0.5; if (on !== V.hamOn) { V.hamOn = on; V.dirty = true; S.redrawStatic(); }
    var tr = T('reef');
    st.yardDrop = tr < 0 ? 0 : XS.seq(tr, [[0, 0], [28, 0], [33, 1, 'inOut'], [52, 1], [58, 0, 'inOut']]);
    st.reef = tr < 0 ? Math.max(0, st.reef - dt / 6) : XS.seq(tr, [[0, 0], [33, 0], [40, 1, 'inOut'], [76, 1], [83, 0, 'inOut']]);
  });
  /* the topsail yard height: lowered 2 m to reef, then hoisted again with the reef tied in */
  V.topY = function (key) { var Y = V.YARD[key], m = V.MAST[Y.m]; return Y.y - st.drop * (Y.y - m.cap - 0.6) - 2.0 * st.yardDrop; };

  /* ============================== A1 BEAT TO QUARTERS ============================== */
  /* firing order: rolling broadside from forward aft on each deck; two broadsides at T 24 and T 96 */
  var GUNS = [];
  ['LGD', 'MGD', 'UGD', 'QD', 'FC'].forEach(function (d, di) { V.PORTS[d].slice().sort(function (a, b) { return b - a; }).forEach(function (x, i) { GUNS.push({ d: d, x: x, k: i * 0.75 + di * 0.25 }); }); });
  function sinceFire(gn, tq) { if (tq < 0) return -1; var a = tq - 24 - gn.k, b = tq - 96 - gn.k; return b >= 0 ? b : a >= 0 && a < 60 ? a : -1; }
  V.GUNS = GUNS; V.sinceFire = sinceFire;
  S.fx({ z: 5, name: 'broadside flashes', bbox: [-5, -0.5, 58, 10] }, function (g, t) {
    var tq = T('quarters'); if (tq < 20) return; var i;
    for (i = 0; i < GUNS.length; i++) {
      var gn = GUNS[i], s = sinceFire(gn, tq); if (s < 0 || s > 6) continue;
      var p = V.PORT[gn.d], y = dy(gn.d, gn.x) + p.sill;
      var cx = gn.x, cy = y + p.h * 0.5;
      if (s < 0.25) { var R = p.w * (0.55 + s * 1.6), pts = [], q; for (q = 0; q < 16; q++) { var ang = q * Math.PI / 8 + i, rr = q % 2 ? R * 0.42 : R * (0.8 + 0.2 * XS.hash(q, i)); pts.push(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr * 0.8); }
        g.poly(pts, { fill: '#f08a2c', stroke: '#b4521c', lw: 'fine' }); g.circle(cx, cy, R * 0.3, '#ffe07a'); }
      /* R4: the port puff itself is drawn (small, short, clipped to the deck) in z-guns 'gun deck smoke' */
    }
  });
  /* the battle smoke rising beyond the far side and rolling downwind */
  S.under({ z: 4, name: 'broadside smoke', bbox: [-20, 4, 115, 40] }, function (g, t) {
    var tq = T('quarters'); if (tq < 22) return; var i;
    for (i = 0; i < GUNS.length; i += 2) { var gn = GUNS[i], s = sinceFire(gn, tq); if (s < 0.1 || s > 30) continue; var x = gn.x + s * 1.6, y = 8 + s * 0.35 + (i % 5) * 0.4, r = (1.2 + s * 0.22) * (s > 26 ? (30 - s) / 4 : 1); V.puff(g, x, y, r, i, '#e8e5de', '#c9c5bc'); }
  });
  /* drummer and fifer, gun captains */
  V.p('QD', 18.0, function (t) { return { pose: XS.loop(t, 0.5) < 0.5 ? 'hammer' : 'attention', hidden: !(T('quarters') >= 0 && T('quarters') < 22) }; }, C.marine({ hat: 'kepi' }), { name: 'John Bond', role: 'Drummer, Royal Marines', note: 'Beating "Hearts of Oak", the call to quarters: every man to his gun in under ten minutes.', facing: 1, z: 60 });
  var CAPT = [['LGD', 33.6], ['LGD', 40.3], ['MGD', 35.0], ['MGD', 41.7], ['UGD', 33.8], ['LGD', 17.7]];
  CAPT.forEach(function (c, i) {
    V.p(c[0], c[1], function (t) { var tq = T('quarters'); if (tq < 0) return { pose: 'stand', hidden: true }; var g = GUNS.filter(function (gg) { return gg.d === c[0]; })[0], s = tq < 24 ? -1 : (tq - 24) % 72; return { pose: s >= 0 && s < 1.2 ? 'crouch' : s >= 0 && s < 30 ? 'haul' : 'aim', hidden: false }; },
      C.petty({ hat: i % 2 ? 'bandana' : 'none' }), { role: 'Gun captain', note: function () { var tq = T('quarters'); return tq < 24 ? '"Cast loose your guns!"' : (tq - 24) % 72 < 30 ? '"Sponge! Load with cartridge! Shot your gun!"' : '"Run out! Prime! Point!"'; }, facing: i % 2 ? 1 : -1, z: 58, minPx: 5 });
  });
  /* powder boys running up from the magazine scuttle to the guns */
  S.story({ name: 'powder boys', clock: function (t, S) { var tq = T('quarters'); return tq >= 6 ? tq - 6 : null; }, idleHidden: true, loop: 40,
    actors: { a: { name: 'Ned Sloan', role: 'Powder boy', costume: 'powderMonkey', scale: 0.8 }, b: { role: 'Powder boy', costume: 'powderMonkey', scale: 0.8 }, c: { role: 'Powder boy', costume: 'powderMonkey', scale: 0.8 } },
    script: function (a) {
      var yO = dy('ORL', 41.0), yL = dy('LGD', 42.3), yM = dy('MGD', 40.7);
      a.a.at(41.0, yO, 1).note('Collecting a cartridge through the slit in the wet screen.').pose('reach', 3).carry('box', 'hands', '#5a3e2a').note('Up the fore hatch with a cartridge case: never thrown, never run with an open case.').walkTo([[40.7, yO], [42.3, yL], [39.5, dy('LGD', 39.5)], [33.0, dy('LGD', 33)]], { speed: 2.6 }).carry(null).pose('reach', 2).walkTo([[42.3, yL], [40.7, yO], [41.0, yO]], { speed: 2.6 });
      a.b.at(41.0, yO, 1).wait(13).pose('reach', 3).carry('box', 'hands', '#5a3e2a').note('Two decks to climb: the middle gun deck takes 24-pound charges.').walkTo([[40.7, yO], [42.3, yL], [40.7, yM], [36.0, dy('MGD', 36)]], { speed: 2.6 }).carry(null).pose('reach', 2).walkTo([[40.7, yM], [42.3, yL], [40.7, yO], [41.0, yO]], { speed: 2.6 });
      a.c.at(41.0, yO, 1).wait(26).pose('reach', 3).carry('box', 'hands', '#5a3e2a').walkTo([[40.7, yO], [42.3, yL], [46.0, dy('LGD', 46)]], { speed: 2.6 }).carry(null).pose('reach', 1.5).walkTo([[42.3, yL], [40.7, yO], [41.0, yO]], { speed: 2.6 });
    } });

  /* ============================== A2 WEIGH ANCHOR ============================== */
  /* nipper boys: walk aft with the cable at its (display) speed, cast off at the main hatch, run forward for the next */
  var boys = {}, bi; for (bi = 0; bi < 8; bi++) boys['n' + bi] = { role: 'Nipper', costume: 'powderMonkey', scale: 0.82, note: 'Holding the nipper that binds cable to messenger; at the main hatch he casts it off and runs forward.' };
  S.story({ name: 'nippers', clock: function () { var ta = T('anchor'); return ta >= 10 && ta < 74 ? ta - 10 : null; }, idleHidden: true, loop: 58, actors: boys,
    script: function (a) { var k; for (k = 0; k < 8; k++) { var x0 = 52 - k * 2.5; a['n' + k].at(x0, dy('LGD', x0), -1).walkTo(V.path('LGD', x0, 32), { speed: 0.4 }).pose('reach', 0.01).walkTo(V.path('LGD', 32, 52), { speed: 2.5 }).walkTo(V.path('LGD', 52, x0), { speed: 0.4 }); } } });
  /* men coiling the cable down in the tier */
  [31.8, 32.8, 33.8, 35.0].forEach(function (x, i) { V.p('ORL', x, function () { return { pose: 'haul', hidden: !(T('anchor') > 10 && T('anchor') < 78) }; }, C.sailor(), { role: 'Cable tier man', note: 'Flaking the wet cable down in a great oval as it comes down the hatch: filthy, cold work.', facing: i % 2 ? 1 : -1, scale: 0.9, z: 55 }); });
  V.p('LGD', 19.9, function () { return { pose: 'point', hidden: !S.actionRunning('anchor') }; }, C.lieut(), { role: 'Lieutenant of the lower deck', note: '"Heave round! Heave and paul!" He runs the capstan, the boatswain runs the cable.', facing: 1, z: 58 });
  V.p('LGD', 17.6, function (t) { return { pose: 'drink', hidden: !S.actionRunning('anchor') }; }, C.marine({ hat: 'none' }), { role: 'Fifer, Royal Marines', note: 'Playing a jig on top of the capstan to keep the men stamping round in step.', facing: 1, z: 58, dy: 1.02, scale: 0.85 });
  /* the anchor: rises from the deep under the bow, is catted to the cathead and fished onto the channel */
  V.anchorPos = function (ta) {
    var h = XS.seq(ta, [[0, -14], [10, -14], [70, 0.4, 'inOut'], [74, 0.4], [82, 7.6, 'inOut'], [90, 7.6]]);
    var x = ta < 74 ? 58.4 : XS.seq(ta, [[74, 58.4], [82, 59.6, 'inOut'], [90, 57.8, 'inOut']]);
    return [x, h, ta > 82 ? XS.seq(ta, [[82, 0], [90, -1.2]]) : 0];
  };
  S.fx({ z: 2, name: 'anchor (near-side bow)', bbox: [52, -15, 66, 10] }, function (g, t) {
    var ta = T('anchor'); if (ta < 0) return; var p = V.anchorPos(ta), x = p[0], y = p[1];
    /* cable from the hawse to the ring (or the cat-fall from the cathead) */
    if (ta < 74) { var qx = (57.2 + x) / 2 + 0.9 + 0.4 * Math.max(0, -y) / 14, qy = (1.8 + y + 3.4) / 2 - 0.4, cab = function (cc) { cc.moveTo(57.2, 1.8); cc.quadraticCurveTo(qx, qy, x, y + 3.4); };   /* R3: a hawser, not a plank */
      g.path(cab, { stroke: INK, lwWorld: 0.2, minLw: 2.4 }); g.path(cab, { stroke: '#8a6e44', lwWorld: 0.15, minLw: 1.6 }); if (g.px > 12) g.path(cab, { stroke: '#5a4428', lwWorld: 0.15, minLw: 1.4, dash: [Math.max(2, g.px * 0.08), Math.max(2, g.px * 0.08)], dashOffset: -ta * g.px * 0.4 }); g.path(cab, { stroke: '#3a2c1a', lwWorld: 0.03, minLw: 0.6 }); } else g.line(54.8 + 1.5, 8.2, x, y + 3.3, { stroke: P.HEMP, lw: 2 });
    g.push().translate(x, y).rotate(p[2]);
    g.rect(-0.12, 0, 0.24, 3.0, { fill: '#2b2c30', stroke: INK, lw: 'fine' });                                   /* shank */
    g.path(function (c) { c.moveTo(-1.95, 1.1); c.quadraticCurveTo(-1.2, -0.25, 0, -0.1); c.quadraticCurveTo(1.2, -0.25, 1.95, 1.1); c.lineTo(1.75, 1.2); c.quadraticCurveTo(1.0, 0.15, 0, 0.18); c.quadraticCurveTo(-1.0, 0.15, -1.75, 1.2); c.closePath(); }, { fill: '#2b2c30', stroke: INK, lw: 'fine' });
    g.poly([-1.95, 1.1, -2.2, 1.6, -1.5, 1.35], { fill: '#2b2c30', stroke: INK, lw: 'hair' }); g.poly([1.95, 1.1, 2.2, 1.6, 1.5, 1.35], { fill: '#2b2c30', stroke: INK, lw: 'hair' });
    g.rect(-0.3, 2.65, 0.6, 0.24, { fill: P.OAK, stroke: INK, lw: 'fine' });                                       /* stock, end-on */
    g.circle(0, 3.25, 0.4, { stroke: '#2b2c30', lw: 3 }); g.circle(0, 3.25, 0.4, { stroke: INK, lw: 'hair' });     /* ring */
    g.pop();
    if (y < 0.3 && y > -1.2) { var k; for (k = 0; k < 3; k++) g.arc(x, 0, 0.6 + k * 0.5 + XS.loop(t, 1) * 0.4, 0, Math.PI, { stroke: P.FOAM, lw: 1, alpha: 0.7 }); }
  });

  /* ============================== A4 PIPE DOWN HAMMOCKS (night) ============================== */
  /* R3: hammocks are slung fore-and-aft from the beams, 14 in (0.36 m) apart athwartships, so in profile each bay shows
     a deep bank of overlapping swags, three rows deep, staggered: about 500 on the three gun decks */
  function hammockRow(g, d, x0, x1) {
    var gaps = V.GAPS[V.over(d, (x0 + x1) / 2)] || [], x, L, c = g.ctx, TONE = ['#f7f4ea', '#e2ddcf', '#cbc5b5'], n = 0;
    for (L = 2; L >= 0; L--) {
      for (x = x0 + L * 0.31; x + 1.85 <= x1; x += 0.95) {
        /* R4: hatchways are gratinged over at night and hammocks are slung across them too; only the mast partners stop a row */
        var bad = false; gaps.forEach(function (gp) { if (gp[1] - gp[0] > 1.15) return; if (x + 1.8 > gp[0] - 0.05 && x < gp[1] + 0.05) bad = true; }); if (bad) continue;
        if (!V.over(d, x) || !V.over(d, x + 1.85)) continue;
        if ((d !== 'UGD' && Math.abs(x + 0.9 - 17.6) < 1.3) || (d === 'LGD' && x > 21.0 && x < 28.0)) continue;
        var by = V.beamY(d, x + 0.9) - 0.04 - L * 0.19, x2 = x + 1.85, xa = x + 0.32, xb = x2 - 0.32, yT = by - 0.34 - 0.04 * XS.hash(x * 3, L), dep = 0.3 + 0.06 * XS.hash(x, L + 3);
        if (g.px > 8) { c.beginPath(); c.moveTo(x, by); c.lineTo(xa, yT + 0.05); c.moveTo(x, by); c.lineTo(xa, yT - 0.03); c.moveTo(x2, by); c.lineTo(xb, yT + 0.05); c.moveTo(x2, by); c.lineTo(xb, yT - 0.03); g.paint({ stroke: P.HEMP, lw: 'hair' }); }
        g.path(function (cc) { cc.moveTo(xa, yT); cc.quadraticCurveTo((xa + xb) / 2, yT + 0.06, xb, yT); cc.quadraticCurveTo(xb + 0.05, yT - dep, (xa + xb) / 2, yT - dep); cc.quadraticCurveTo(xa - 0.05, yT - dep, xa, yT); cc.closePath(); }, { fill: TONE[L], stroke: INK, lw: 'fine' });
        if (g.px > 6) g.path(function (cc) { cc.moveTo(xa + 0.15, yT - dep * 0.6); cc.quadraticCurveTo((xa + xb) / 2, yT - dep * 0.45, xb - 0.15, yT - dep * 0.6); cc.quadraticCurveTo(xb - 0.1, yT - dep * 0.98, (xa + xb) / 2, yT - dep * 0.98); cc.quadraticCurveTo(xa + 0.1, yT - dep * 0.98, xa + 0.15, yT - dep * 0.6); cc.closePath(); }, ['#c4bfb1', '#b2ad9f', '#a09a8c'][L]);
        if (L === 0 && g.px > 14) { var hx = XS.hash(x, 9) > 0.5 ? xa + 0.14 : xb - 0.14, my = yT + 0.02; g.circle(hx, my + 0.02, 0.1, { fill: ['#e0b48c', '#c98d6a', '#8a5a3c', '#efc9a8'][Math.floor(XS.hash(x, 2) * 4)], stroke: INK, lw: 'hair' }); if (XS.hash(x, 4) > 0.4) g.path(function (cc) { cc.moveTo(hx - 0.1, my + 0.06); cc.quadraticCurveTo(hx, my + 0.17, hx + 0.1, my + 0.06); }, { fill: ['#3a2a22', '#8a5a2c', '#2b2320', '#b0884a'][Math.floor(XS.hash(x, 6) * 4)] });
          var bx0 = hx < x + 0.9 ? hx + 0.12 : xa + 0.05, bx1 = hx < x + 0.9 ? xb - 0.05 : hx - 0.12; g.path(function (cc) { cc.moveTo(bx0, my - 0.02); cc.quadraticCurveTo((bx0 + bx1) / 2, my + 0.1, bx1, my - 0.02); cc.lineTo(bx1, my - 0.1); cc.quadraticCurveTo((bx0 + bx1) / 2, my - 0.02, bx0, my - 0.1); cc.closePath(); }, { fill: ['#8a3a34', '#2f4368', '#6a6a5a', '#5a6a4a'][Math.floor(XS.hash(x, 5) * 4)] }); }
        n++;
      }
    }
    return n;
  }
  [['LGD', 9.5, 31.5], ['LGD', 31.4, 53.6], ['MGD', 10, 31.5], ['MGD', 31.4, 56.4], ['UGD', 13, 28.4], ['UGD', 42.1, 47.6]].forEach(function (r) { S.back({ z: -10, name: 'hammocks ' + r[0] + ' ' + r[1] }, function (g) { if (!V.hamOn) return; hammockRow(g, r[0], r[1], r[2]); }); });
  /* R3: at night most of the men are in those hammocks: hide 85 % of the anonymous people on the gun decks
     (static ones through a flagged hidden fn, so lod.js paints them away too; wanderers by their position) */
  S.people.forEach(function (p, i) {
    var c = p.ctrl, o = p.o || {}, keep = XS.hash(i, 77); if (!c || p.critter || o.name || p.story) return;
    if (typeof c.pose === 'string' && /sleep|steer/.test(c.pose)) return; if (/Sentry|sentry|Master|Lieutenant|Surgeon|Midship|Carpenter|Gunner|Purser/.test(o.role || '')) return;
    var prev = p.hiddenFn, at = c.at;
    if (c.type === 0 && Array.isArray(at)) {
      if (at[0] < 9.5 || at[1] < 0.4 || at[1] > 11) return;
      if (at[1] > 7.0 ? keep > 0.55 && !/Royal Marines|Waister|Painter|Wash/.test(o.role || '') : keep > 0.9) return;   /* the watch on deck stays up */
      p.hiddenFn = function (t, S) { return st.night > 0.5 || (prev ? prev(t, S) : false); }; p.hiddenFn._flag = !prev || !!prev._flag;
    } else if (!p.hiddenFn && keep < 0.9) {
      p.hiddenFn = function () { return st.night > 0.5 && p.wx > 9.5 && p.wy > 0.4 && p.wy < 7.0; };
    }
  });
  /* at night the seated messes are in their hammocks instead (hide seated people on the two lower gun decks) */
  S.people.forEach(function (p) {
    var c = p.ctrl; if (!c || c.type !== 0 || typeof c.pose !== 'string' || c.pose.indexOf('sit') !== 0) return;
    var at = c.at; if (typeof at === 'function' || !at) return; if (at[0] < 9.5 || at[1] < 0.4 || at[1] > 4.6) return;
    var prev = p.hiddenFn; p.hiddenFn = function (t, S) { return st.night > 0.5 || (prev ? prev(t, S) : false); }; p.hiddenFn._flag = !prev || !!prev._flag;
  });
  /* night tint over the whole drawing, deck lanterns glow */
  S.fx({ z: 1, name: 'night tint', bbox: false }, function (g) {
    if (st.night < 0.02) return; var v = g.view; g.rect(v.x0 - 1, v.y0 - 1, v.x1 - v.x0 + 2, v.y1 - v.y0 + 2, { fill: '#0b1428', alpha: 0.5 * st.night });
  });
  /* every horn lantern that the static drawing hangs is remembered here, plus the night lanterns slung along the
     mess decks; after dark each throws its own warm pool through the tint */
  var LANT = {}, lt = V.lantern; V.lantern = function (g, d, x, o) { var k = d + ':' + Math.round(x * 10); if (!LANT[k]) LANT[k] = [x, V.beamY(d, x) - 0.28, d]; return lt(g, d, x, o); };
  var NIGHT = []; [['LGD', 12, 52, 8.4], ['MGD', 13, 54, 8.8], ['UGD', 16, 46, 10]].forEach(function (r) { for (var x = r[1]; x < r[2]; x += r[3]) { var ok = true; V.GAPS[r[0]].forEach(function (gp) { if (x > gp[0] - 0.5 && x < gp[1] + 0.5) ok = false; }); if (ok) NIGHT.push([x + 0.8, V.beamY(r[0], x + 0.8) - 0.3, r[0]]); } });
  S.fx({ z: 2, name: 'lantern light', bbox: [-6, -7, 58, 13] }, function (g, t) {
    /* R3: one flat warm band per lantern (deck to deckhead, its own bay), added with 'lighter'; the lit horn lantern on top */
    if (st.night < 0.3) return; var a = XS.clamp((st.night - 0.3) / 0.5, 0, 1), c = g.ctx, k, list = NIGHT.slice(); for (k in LANT) list.push(LANT[k]);
    var v = g.view, vis = list.filter(function (l) { return !(l[0] < v.x0 - 3 || l[0] > v.x1 + 3 || l[1] < v.y0 - 3 || l[1] > v.y1 + 3); });
    c.save(); c.globalCompositeOperation = 'lighter'; c.beginPath();
    vis.forEach(function (l) { var y0 = l[2] === 'HOLD' ? l[1] - 2.2 : dy(l[2], l[0]), y1 = V.ceil(l[2], l[0]) - 0.02; c.moveTo(l[0] - 0.35, y1); c.lineTo(l[0] + 0.35, y1); c.lineTo(l[0] + 1.25, y0); c.lineTo(l[0] - 1.25, y0); c.closePath(); });
    g.paint({ fill: '#3e2c10', alpha: 0.7 * a }); c.restore();
    vis.forEach(function (l) { V.horn(g, l[0], l[1] + 0.14, { drop: 0.14 }); });
  });

  /* ============================== A5 PIPE TO DINNER ============================== */
  var cooks = {}, ci; for (ci = 0; ci < 6; ci++) cooks['c' + ci] = { name: ['Jack Hurd', 'Sam Toms', 'Dan Rees', 'Will Ord', 'Abel Cox', 'Tom Ware'][ci], role: 'Cook of the mess', costume: C.sailor(), note: 'His week as mess cook: fetch the meat from the galley in the mess kid, by the brass tally on the net.' };
  var DEST = [['MGD', 36.6], ['MGD', 30.0], ['LGD', 32.48], ['LGD', 35.83], ['LGD', 39.18], ['LGD', 45.88]];
  S.story({ name: 'dinner', clock: function () { var td = T('dinner'); return td >= 4 ? td - 4 : null; }, idleHidden: true, loop: false, actors: cooks,
    script: function (a) {
      var k, yG = dy('MGD', 44.4), yL = dy('LGD', 42.3), yM = dy('MGD', 40.7);
      for (k = 0; k < 6; k++) { var d = DEST[k], ac = a['c' + k]; ac.at(43.4 - k * 0.45, yG, 1).wait(k * 2.2, 'stand').note('Queueing at the galley with the mess kid.').pose('reach', 2.5).carry('pot', 'hands').note('Carrying dinner to his mess: boiled salt beef, pease, and a duff on Thursdays.');
        if (d[0] === 'MGD') ac.walkTo(V.path('MGD', 43.4, d[1]), { speed: 1.1 }); else ac.walkTo([[41.0, yM], [40.7, yM], [42.3, yL], [41.6, dy('LGD', 41.6)]].concat(V.path('LGD', 41.6, d[1] + 0.6).slice(1)), { speed: 1.1 });
        ac.carry(null).pose('reach', 2).note('Shared out by the "Who shall have this?" game, so no one can pick the best piece.').pose('eat', 30); }
    } });
  /* the boatswain's call at noon */
  V.p('UGD', 30.6, function () { var td = T('dinner'); return { pose: 'drink', hidden: !(td >= 0 && td < 8) }; }, C.petty(), { role: "Boatswain's mate", note: 'Piping "Dinner" on his silver call. Grog follows at half past twelve.', facing: -1, z: 60 });
  /* R4: Pipe to dinner shows as an event: every empty mess table fills with men eating (and is empty again after),
     and a queue forms at the grog tub by the mainmast */
  var DINE = [['MGD', 31.33], ['MGD', 21.28], ['LGD', 15.73], ['LGD', 19.08], ['LGD', 22.43], ['LGD', 35.83]];
  DINE.forEach(function (tb, ti) { [[-0.8, 1], [0.8, -1], [-1.0, 1], [1.0, -1]].forEach(function (sx, k) {
    var t0 = 6 + ti * 1.3 + k * 0.7;
    V.p(tb[0], tb[1] + sx[0], function () { var td = T('dinner'); return { pose: (k + ti) % 3 === 2 ? 'sit+drink' : 'sit+eat', hidden: !(td >= t0 && td < 53) }; }, (k + ti) % 4 === 3 ? C.lands() : C.sailor(), { role: 'Seaman', note: 'Dinner: salt beef, pease and biscuit, eaten off a square wooden plate (hence "a square meal").', facing: sx[1], z: 47 + k, dy: k > 1 ? 0.05 : 0, minPx: 6 }); }); });
  [27.4, 28.05, 28.65, 29.3, 29.9].forEach(function (x, i) { V.p('UGD', x, function () { var td = T('dinner'); return { pose: i === 0 ? 'drink' : i === 3 ? 'talk' : 'stand', hidden: !(td >= 20 + i * 0.8 && td < 54) }; }, i % 2 ? C.lands() : C.sailor(), { role: 'Seaman', note: i === 0 ? 'His gill of grog: one part rum to three of water, drunk on the spot.' : 'Queueing for grog with his mess mug.', facing: -1, prop: 'mug', z: 57 }); });
  S.mid({ z: 56, name: 'grog tub', bbox: [26.0, 4.8, 27.0, 6.0] }, function (g) { var td = T('dinner'); if (td < 18) return; var y = dy('UGD', 26.5);
    g.path(function (c) { c.moveTo(26.12, y); c.lineTo(26.06, y + 0.55); c.lineTo(26.94, y + 0.55); c.lineTo(26.88, y); c.closePath(); }, { fill: '#8a6a40', stroke: INK, lw: 'fine' });
    if (g.px > 14) { g.line(26.09, y + 0.15, 26.91, y + 0.15, { stroke: P.COPPER, lw: 'fine' }); g.line(26.07, y + 0.42, 26.93, y + 0.42, { stroke: P.COPPER, lw: 'fine' }); }
    if (g.px > 30) g.text('THE KING GOD BLESS HIM', 26.5, y + 0.29, { size: 0.045, fill: P.GILT, align: 'center', fit: 0.8 }); });
  [26.15, 26.75].forEach(function (x, i) { V.p('UGD', x, function () { var td = T('dinner'); return { pose: i ? 'stir' : 'drink', hidden: !(td >= 20) }; }, i ? C.petty() : C.marine({ hat: 'none' }), { role: i ? "Purser's steward" : 'Marine', note: i ? 'Mixing grog in the tub: one part rum to three of water, a gill of rum a man.' : 'Guarding the grog tub. Anyone caught "sippers" goes in the bilboes.', facing: i ? -1 : 1, z: 58 }); });

  /* ============================== A6 REEF TOPSAILS ============================== */
  /* 1) topmen race up the near (weather) shrouds, out over the futtock shrouds and up the topmast shrouds;
     2) halliards eased, the yard comes down 2 m; 3) they lay out on the foot-ropes and tie the reef points;
     4) lay in and come down while the waisters run the yard back up. Each climber hands over to "his" yardman. */
  var ARR = {}, DEP = 52;
  var CL = { main: { key: 'mainTop', n: 6, deck: 'QD', sh: 'main' }, fore: { key: 'foreTop', n: 6, deck: 'FC', sh: 'fore' }, mizzen: { key: 'mizTop', n: 4, deck: 'POOP', sh: 'mizzen' } }, climbers = {};
  Object.keys(CL).forEach(function (m) { var k; ARR[CL[m].key] = []; for (k = 0; k < CL[m].n; k++) climbers[m + k] = { role: 'Topman', costume: C.sailor({ hat: k % 3 ? 'none' : 'bandana', sleeves: 'short' }), scale: 0.95, z: 31, note: '"Away aloft!" Up the weather shrouds, out over the futtocks (never through the lubber\'s hole) and up to the topsail yard.' }; });
  function climbRoute(m) {
    var M = V.MAST[m], s = V.SHR[m === 'main' ? 0 : m === 'fore' ? 1 : 2], xe = s[4] + s[5] * Math.floor(s[1] / 2), sx = function (y) { return s[2] + (xe - s[2]) * (s[3] - y) / (s[3] - s[6]); };
    var yr = s[7] + 0.45, yf = M.top - 2.2, a = V.mastX(M, M.top) - M.topL * 0.4 + 0.15 + 0.9, xr = V.mastX(M, M.xt) + 0.5, Y = V.YARD[CL[m].key], yy = Y.y - 2.0 - 0.95;
    var deckX = sx(yr), d = CL[m].deck;
    return { start: [deckX - 0.6, dy(d, deckX - 0.6)], pts: [[deckX, dy(d, deckX)], [deckX, yr], [sx(yf), yf], [V.mastX(M, M.top) - 0.15, M.top], [a, M.top], [a + (xr - a) * (yy - M.top) / (M.xt - M.top), yy]] };
  }
  S.story({ name: 'topmen aloft', clock: function () { var tr = T('reef'); return tr >= 0 ? tr : null; }, idleHidden: true, loop: false, actors: climbers,
    script: function (a) {
      Object.keys(CL).forEach(function (m) { var R = climbRoute(m), k;
        for (k = 0; k < CL[m].n; k++) { var ac = a[m + k], down = R.pts.slice().reverse(); down.push(R.start);
          ac.at(R.start[0] - k * 0.35, R.start[1], 1).wait(1 + k * 0.9, 'stand').walkTo([[R.start[0], R.start[1]]].concat(R.pts), { speed: 1.6, ladderSpeed: 1.05 });
          ARR[CL[m].key][k] = ac.time(); ac.hide(DEP + k * 0.6 - ac.time()).note('Laying in and coming down: the reef is tied in.').walkTo(down, { speed: 1.4, ladderSpeed: 1.0 }).pose('stand', 2).hide(30); }
      });
    } });
  /* yardmen out along the topsail yards (foot-ropes 0.95 m below) */
  ['mainTop', 'foreTop', 'mizTop'].forEach(function (key) {
    var Y = V.YARD[key], n = key === 'mizTop' ? 4 : 6, k;
    for (k = 0; k < n; k++) (function (k) {
      /* R4: uneven spacing and size, and each man at his own moment (not a metronomic row) */
      var u = (k + 0.5) / n - 0.5 + (XS.hash(k, key.length * 7) - 0.5) * 0.07, side = u < 0 ? -1 : 1, off = XS.hash(k, 41) * 2.4;
      S.person({ role: 'Topman', costume: C.sailor({ hat: k % 3 ? 'none' : 'bandana' }), scale: 0.91 + XS.hash(k, 5) * 0.08, z: 30, minPx: 4,
        note: k === 0 ? 'First man out to the weather yardarm: he passes the earing, the honour post.' : 'Lying over the yard on the foot-rope, tying his reef points with a reef knot.',
        at: function () { var tr = T('reef'), a0 = ARR[key][k] || 30, f = XS.clamp((tr - a0) / 2.5, 0, 1) * XS.clamp((DEP + k * 0.6 - tr) / 2.5, 0, 1); return [V.rigX(Y.m, V.topY(key)) + u * Y.len * 0.92 * f, V.topY(key) - 0.95]; },
        hidden: function () { var tr = T('reef'); return !(tr > (ARR[key][k] || 30) && tr < DEP + k * 0.6) || (tr > 35.5 && tr < 49.5); },
        pose: function () { var tr = T('reef'); return { pose: tr > 34 + off && tr < 50 - off * 0.5 ? (k % 3 === 1 ? 'inspect' : 'reach') : 'hang', facing: side * (tr > 42 + off ? -1 : 1) }; } });
    })(k);
  });
  /* R3: while the reef is tied in, the men lie belly-down over the yard, feet on the foot-rope, hands down at the reef
     points: seen from aft that is a row of rounded backs above the yard and legs braced below it */
  var JK = ['#2f4368', '#e9e2d0', '#9fb2c4', '#b9523f', '#d8d0bc', '#3a4f78'], HR = ['#3a2a22', '#8a5a2c', '#2b2320', '#b0884a', '#6a4a32'];
  S.mid({ z: 30, name: 'reefing topmen', bbox: false, minPx: 3 }, function (g, t) {
    var tr = T('reef'); if (tr < 33) return;
    ['mainTop', 'foreTop', 'mizTop'].forEach(function (key, ki) {
      var Y = V.YARD[key], yy = V.topY(key), xc = V.rigX(Y.m, yy), hl = Y.len / 2, fy = yy - 0.95, n = key === 'mizTop' ? 4 : 6, k, c = g.ctx;
      if (xc + hl < g.view.x0 || xc - hl > g.view.x1 || yy < g.view.y0 - 2 || fy > g.view.y1) return;
      /* foot-rope with its stirrups, drawn bold while men stand on it */
      c.beginPath(); c.moveTo(xc - hl, yy - 0.1); for (k = 0; k <= 32; k++) { var u = k / 32, x = xc - hl + u * 2 * hl; c.lineTo(x, fy - 0.1 * Math.abs(Math.sin(u * Math.PI * 4)) + 0.05); } c.lineTo(xc + hl, yy - 0.1); g.paint({ stroke: P.TAR, lwWorld: 0.04, minLw: 1.2 });
      for (k = 1; k < 8; k += 2) { var sx = xc - hl + k / 8 * 2 * hl; g.line(sx, yy - 0.05, sx, fy + 0.05, { stroke: P.TAR, lw: 'fine' }); }
      if (!(tr > 35.5 && tr < 49.5)) return;
      for (k = 0; k < n; k++) {
        var u2 = (k + 0.5) / n - 0.5 + (XS.hash(k, key.length * 7) - 0.5) * 0.07, x0 = xc + u2 * Y.len * 0.92, jc = JK[(k + ki * 2) % JK.length], hc = HR[(k * 3 + ki) % HR.length], bob = 0.03 * Math.sin(t * 2.2 + k * 1.3) + 0.05 * Math.max(0, Math.sin(t * 0.9 + k * 2.1));  /* R4: uneven spacing, each man at his own rhythm */
        if (g.px * 0.4 < 3) { g.rect(x0 - 0.15, fy, 0.3, yy + 0.3 - fy, jc); continue; }
        /* legs braced on the foot-rope, slightly apart */
        g.line(x0 - 0.13, fy, x0 - 0.1, yy - 0.12, { stroke: INK, lwWorld: 0.14, minLw: 2, cap: 'round' }); g.line(x0 + 0.13, fy, x0 + 0.1, yy - 0.12, { stroke: INK, lwWorld: 0.14, minLw: 2, cap: 'round' });
        g.line(x0 - 0.13, fy, x0 - 0.1, yy - 0.12, { stroke: '#e7e2d3', lwWorld: 0.1, minLw: 1.2, cap: 'round' }); g.line(x0 + 0.13, fy, x0 + 0.1, yy - 0.12, { stroke: '#d6d0c0', lwWorld: 0.1, minLw: 1.2, cap: 'round' });
        g.rect(x0 - 0.15, fy - 0.03, 0.12, 0.06, { fill: '#c98d6a', stroke: INK, lw: 'hair' }); g.rect(x0 + 0.03, fy - 0.03, 0.12, 0.06, { fill: '#c98d6a', stroke: INK, lw: 'hair' });
        /* rounded back over the yard, head bowed beyond it, elbows out where the hands go down to the points */
        g.path(function (cc) { cc.moveTo(x0 - 0.24, yy - 0.1); cc.quadraticCurveTo(x0 - 0.3, yy + 0.42 + bob, x0, yy + 0.44 + bob); cc.quadraticCurveTo(x0 + 0.3, yy + 0.42 + bob, x0 + 0.24, yy - 0.1); cc.closePath(); }, { fill: jc, stroke: INK, lw: 'fine' });
        g.circle(x0, yy + 0.43 + bob, 0.1, { fill: hc, stroke: INK, lw: 'hair' });
        if (g.px > 30) { g.line(x0, yy + 0.25 + bob, x0, yy - 0.02, { stroke: XS.col.shade(jc, -0.2), lw: 'hair' }); g.circle(x0 - 0.23, yy + 0.06, 0.05, { fill: jc, stroke: INK, lw: 'hair' }); g.circle(x0 + 0.23, yy + 0.06, 0.05, { fill: jc, stroke: INK, lw: 'hair' }); }
      }
    });
  });
  S.story({ name: 'halliards', clock: function () { var tr = T('reef'); return tr >= 51 ? tr - 51 : null; }, idleHidden: true, loop: false,
    actors: { h0: { role: 'Seaman on the halliards', costume: C.sailor() }, h1: { role: 'Seaman on the halliards', costume: C.sailor() }, h2: { role: 'Seaman on the halliards', costume: C.sailor() }, h3: { role: 'Seaman on the halliards', costume: C.sailor() }, h4: { role: 'Seaman on the halliards', costume: C.sailor() }, h5: { role: 'Seaman on the halliards', costume: C.sailor() } },
    script: function (a) { var k; for (k = 0; k < 6; k++) { var x0 = 27.6 - k * 0.7; a['h' + k].at(x0, dy('QD', x0), -1).note('"Stamp and go!" Running away with the topsail halliard to hoist the yard.').pose('haul', 1).walkTo(V.path('QD', x0, x0 - 9), { speed: 2.6 }).pose('stand', 4); } } });
});
