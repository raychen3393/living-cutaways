/* HMS VICTORY part: z-guns.js — the port battery of Figure A seen from the breech (dossier 2.13, 4.1 reduced version),
   and the A1 "Beat to quarters" set piece built on it: clearing for action (cabin bulkheads, furniture and mess tables
   struck), gun crews at every gun, the rolling broadside with recoil and run-out, powder boys, smoke in the decks.
   Reads V.GUNS / V.sinceFire from actions.js. State flags (derived each step, not persisted): V.gunsLive, V.cleared. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK;
  function T(id) { return S.actionRunning(id) ? S.actionTime(id) : -1; }
  V.gunsLive = false; V.cleared = false;

  /* gun ports in Nelson's quarters too: the admiral lived among 12-pounders */
  S.back({ z: -39, name: 'ports: nelson' }, function (g) { V.ports(g, 'UGD', 1.5, 12.6); });

  /* which guns stay painted (fixtures in front of them would be over-drawn by a moving gun) */
  var FIXED = { 'LGD:24.1': 1, 'MGD:46.4': 1, 'MGD:26.3': 1 };
  var SKIP = {};
  /* the recoil state of a gun: 0 run out … 1 run in (recoiled) */
  V.gunInK = function (gn, tq) {
    var s = V.sinceFire(gn, tq);
    if (s < 0) return 0; if (s < 0.5) return XS.ease(s / 0.5, 'out'); if (s < 40) return 1; if (s < 58) return 1 - (s - 40) / 18; return 0;
  };
  var BY = {}; V.GUNS.forEach(function (gn) { BY[gn.d + ':' + gn.x] = gn; });
  function guns(g, d, xa, xb, live) {
    var xs = V.PORTS[d], i, tq = live ? T('quarters') : -1;
    for (i = 0; i < xs.length; i++) {
      var x = xs[i], key = d + ':' + x; if (x < xa || x >= xb || key in SKIP) continue;
      if (d === 'UGD' && x > 12.6 && x < 12.9) continue;
      var fixed = !!FIXED[key];
      if (live && fixed) continue; if (!live && V.gunsLive && !fixed) continue;
      var k = live ? V.gunInK(BY[key], tq) : 0, sh = live && k > 0.6 && V.sinceFire(BY[key], tq) < 0.6 ? 0.04 * Math.sin(V.sinceFire(BY[key], tq) * 60) : 0;
      if (d === 'QD' || d === 'FC') V.gunRear(g, d, x + sh, k, { col: d === 'FC' ? '#7a5a38' : P.OCHRE });
      else V.gunRear(g, d, x + sh, k);
    }
  }
  var SEG = [['LGD', -1, 14], ['LGD', 14, 30], ['LGD', 30, 44], ['LGD', 44, 57], ['MGD', 5, 14], ['MGD', 14, 30], ['MGD', 30, 44], ['MGD', 44, 58],
    ['UGD', 1.5, 14], ['UGD', 14, 30], ['UGD', 30, 44], ['UGD', 44, 56], ['QD', 10.8, 29], ['FC', 42, 56]];
  SEG.forEach(function (r) {
    var y0 = dy(r[0], (r[1] + r[2]) / 2) - 0.5;
    S.back({ z: -24, name: 'guns ' + r[0] + ' ' + r[1] }, function (g) { guns(g, r[0], r[1], r[2], false); });
    S.mid({ z: 4, name: 'guns live ' + r[0] + ' ' + r[1], bbox: [r[1] - 1, y0, r[2] + 1, y0 + 2.4] }, function (g) { if (!V.gunsLive) return; guns(g, r[0], r[1], r[2], true); });
  });

  /* ---------------- A1 timeline flags ---------------- */
  S.onUpdate(function () {
    var tq = T('quarters'), live = tq >= 6 && tq < 123, clr = tq >= 9 && tq < 121;
    if (live !== V.gunsLive || clr !== V.cleared) { V.gunsLive = live; V.cleared = clr; V.dirty = true; S.redrawStatic(); }
  });
  /* clearing for action: cabin bulkheads come down, furniture goes to the hold, mess tables are triced up to the beams */
  var CABIN_BULK = { 'QD:2.4': 1, 'QD:7.4': 1, 'UGD:3.2': 1, 'UGD:9.2': 1, 'UGD:12.6': 1, 'MGD:9.6': 1, 'LGD:9.2': 1 };
  function wrap(band, name, fn) { S.items[band].forEach(function (it) { if (it.name === name) { var o = it.fn; it.fn = function (g, t, dt) { return fn(o, g, t, dt); }; } }); }
  wrap('front', 'cut:bulkheads', function (o, g, t, dt) { var keep = V.BULK; if (V.cleared) V.BULK = keep.filter(function (b) { return !CABIN_BULK[b[1] + ':' + b[0]]; }); try { o(g, t, dt); } finally { V.BULK = keep; } });
  ["nelson's quarters", 'wardroom', "hardy's cabin"].forEach(function (n) { wrap('back', n, function (o, g, t, dt) { if (!V.cleared) return o(g, t, dt); }); });
  var mt = V.messTable; V.messTable = function (g, d, x, up) { return mt(g, d, x, up || V.cleared); };
  S.back({ z: -21, name: 'cleared cabins' }, function (g) {
    if (!V.cleared) return;
    /* bare decks: sand strewn for grip, a few struck screens stowed flat, fire buckets */
    [['UGD', -2.6, 12.4], ['MGD', -2.0, 9.4], ['QD', -3.4, 7.2]].forEach(function (r) {
      var x; for (x = r[1] + 0.8; x < r[2]; x += 2.3) { var y = dy(r[0], x); K.bucket(g, x, y, { color: '#6a4a30' }); }
      if (g.px > 12) { var c = g.ctx; c.beginPath(); for (x = r[1]; x < r[2]; x += 0.23) { var yy = dy(r[0], x) + 0.012; c.moveTo(x, yy); c.lineTo(x + 0.08, yy); } g.paint({ stroke: '#e3d39c', lw: 1.2 }); }
    });
  });
  /* hide the seated messes and the cabin people while the ship is at quarters */
  function sitter(p) { var c = p.ctrl; return c && c.type === 0 && typeof c.pose === 'string' && /^(sit|sleep|lounge|sitGround)/.test(c.pose) && Array.isArray(c.at); }
  function inCabin(p) { var c = p.ctrl; if (!c || c.type !== 0 || !Array.isArray(c.at)) return false; var x = c.at[0], y = c.at[1]; return (x < 12.5 && y > 4.6 && y < 7.0) || (x < 9.5 && y > 2.6 && y < 4.4) || (x < 7.3 && y > 7.0 && y < 9.0); }
  S.people.forEach(function (p) {
    if (!(sitter(p) && p.ctrl.at[0] > 9.5 && p.ctrl.at[1] > 0.4 && p.ctrl.at[1] < 7.2) && !inCabin(p)) return;
    var prev = p.hiddenFn; p.hiddenFn = function (t, S) { return V.cleared || (prev ? prev(t, S) : false); }; p.hiddenFn._flag = !prev || !!prev._flag;
  });

  /* weighing anchor: the messes round the main capstan (LGD and MGD) clear out of the way of the bars, tables triced up */
  V.capClear = false;
  S.onUpdate(function () { var c = S.actionRunning('anchor'); if (c !== V.capClear) { V.capClear = c; V.dirty = true; S.redrawStatic(); } });
  var mt2 = V.messTable; V.messTable = function (g, d, x, up) { return mt2(g, d, x, up || (V.capClear && Math.abs(x - 17.6) < 4.2 && (d === 'LGD' || d === 'MGD'))); };
  S.people.forEach(function (p) {
    var c = p.ctrl; if (!c || c.type !== 0 || !Array.isArray(c.at) || typeof c.pose === 'function') return; var x = c.at[0], y = c.at[1];
    if (Math.abs(x - 17.6) > 3.9 || !((y > 0.5 && y < 1.4) || (y > 2.7 && y < 3.5))) return;
    var prev = p.hiddenFn; p.hiddenFn = function (t, S) { return V.capClear || (prev ? prev(t, S) : false); }; p.hiddenFn._flag = !prev || !!prev._flag;
  });

  /* ---------------- gun crews: two men at every gun of the three gun decks ---------------- */
  V.GUNS.forEach(function (gn, gi) {
    if (gn.d === 'QD' || gn.d === 'FC' || FIXED[gn.d + ':' + gn.x]) return; if (gn.d === 'MGD' && gn.x < 6) return;
    var G = V.GUN[gn.d];
    [-1, 1].forEach(function (side, j) {
      S.person({ role: j ? 'Loader' : 'Sponger', costume: C.sailor({ top: j ? '#e9e2d0' : undefined, sleeves: 'short', hat: XS.hash(gi, j) > 0.6 ? 'bandana' : 'none' }), z: 52 + j, minPx: 5, scale: gn.d === 'UGD' ? 0.97 : 1,
        note: function (t, S) { var tq = T('quarters'), s = V.sinceFire(gn, tq); return s < 0 ? (tq < 24 ? '"Cast loose your guns!" Breechings cast off, tackles hooked, tompion out.' : 'Gun loaded and run out, waiting for the order to fire.') : s < 1 ? 'Clear of the recoil: two and a half tons of gun leap back two metres.' : s < 40 ? (j ? 'Cartridge, shot, wad, rammed home.' : 'Worming and sponging out the bore so no spark is left.') : '"Run out your gun!" Tailing on the side tackle.'; },
        at: function (t, S) { var tq = T('quarters'), k = tq < 0 ? 0 : V.gunInK(gn, tq); return [gn.x - 0.22 * k + side * (G.tk * 0.5 + 0.38 + 0.1 * k), dy(gn.d, gn.x) - 0.14 * k]; },
        hidden: function () { return !V.gunsLive; },
        pose: function (t, S) {
          var tq = T('quarters'), s = V.sinceFire(gn, tq), pz;
          if (s < 0) pz = tq < 16 ? 'haul' : 'crouch'; else if (s < 0.9) pz = 'crouch'; else if (s < 40) pz = j ? (XS.loop(s, 9) < 0.5 ? 'reach' : 'stand') : (s < 28 ? 'push' : 'stand'); else if (s < 58) pz = 'haul'; else pz = 'crouch';
          return { pose: pz, facing: pz === 'haul' ? side : -side };
        } });
    });
  });

  /* ---------------- more powder boys: one per deck group, each on his own loop ---------------- */
  var PB = [['LGD', 22.0, 0], ['LGD', 47.5, 9], ['MGD', 31.0, 4], ['MGD', 49.6, 17], ['UGD', 36.0, 6], ['UGD', 23.5, 21]], pa = {};
  PB.forEach(function (b, i) { pa['p' + i] = { role: 'Powder boy', costume: 'powderMonkey', scale: 0.8, note: 'Running a cartridge in its wooden case from the magazine passage to his gun. One case, one cartridge, no running into the sentries.' }; });
  S.story({ name: 'powder boys 2', clock: function () { var tq = T('quarters'); return tq >= 8 && tq < 120 ? tq - 8 : null; }, idleHidden: true, loop: 46, actors: pa,
    script: function (a) {
      var yO = dy('ORL', 41.0), yL = dy('LGD', 42.3), yM = dy('MGD', 40.7), yU = dy('UGD', 42.3);
      PB.forEach(function (b, i) {
        var ac = a['p' + i], up = [[40.7, yO], [42.3, yL]]; if (b[0] !== 'LGD') up.push([40.7, yM]); if (b[0] === 'UGD') up.push([42.3, yU]);
        var back = up.slice().reverse(); back.push([41.0, yO]);
        ac.at(41.0, yO, 1).wait(b[2] % 23, 'stand').pose('reach', 2).carry('box', 'hands', '#5a3e2a').walkTo(up.concat([[b[1], dy(b[0], b[1])]]), { speed: 2.7 }).carry(null).pose('reach', 1.2).walkTo([[up[up.length - 1][0], up[up.length - 1][1]]].concat(back.slice(1)), { speed: 2.9 });
      });
    } });

  /* ---------------- carpenters striking the bulkheads ---------------- */
  var ca = { k0: { role: "Carpenter's crew", costume: C.idler() }, k1: { role: "Carpenter's crew", costume: C.idler() }, k2: { role: "Carpenter's crew", costume: C.idler() }, k3: { role: "Carpenter's crew", costume: C.idler() } };
  S.story({ name: 'clear for action', clock: function () { var tq = T('quarters'); return tq >= 2 && tq < 40 ? tq - 2 : null; }, idleHidden: true, loop: false, actors: ca,
    script: function (a) {
      [['UGD', 3.4, 15.1, 'MGD', 13.5], ['UGD', 9.0, 15.1, 'MGD', 13.5], ['MGD', 9.8, 13.5, 'LGD', 15.1], ['QD', 7.0, 12.4, 'POOP', 10.75]].forEach(function (r, i) {
        var ac = a['k' + i]; ac.at(r[1], dy(r[0], r[1]), 1).note('"Clear for action!" Unshipping a panelled bulkhead: it goes down to the hold with the admiral\'s furniture.').pose('hammer', 3 + i).carry('plank', 'shoulder', '#6f8595').walkTo(V.path(r[0], r[1], r[2]), { speed: 1.3 });
        if (r[3] !== 'POOP') ac.walkTo([[r[4], dy(r[3], r[4])]], { speed: 0.8 }); ac.carry(null).hide(40);
      });
    } });

  /* ---------------- smoke: in the decks after each discharge, and the fighting haze ---------------- */
  /* R4: inside the decks the smoke is a few small, short-lived (≈2.5 s), half-transparent puffs per gun, clipped to that
     deck's own height so it never crosses the beams into the deck above; the big opaque billows are only outboard
     ('battle smoke banks', behind the hull) and above the weather decks. */
  var DECKS = { LGD: 1, MGD: 1, UGD: 1, QD: 0, FC: 0 };
  S.fx({ z: 6, name: 'gun deck smoke', bbox: [-4, -0.5, 58, 13] }, function (g, t) {
    var tq = T('quarters'); if (tq < 24) return; var list = V.GUNS;
    Object.keys(DECKS).forEach(function (d) {
      var inside = DECKS[d], act = [], i;
      for (i = 0; i < list.length; i++) { var gn = list[i]; if (gn.d !== d) continue; var s = V.sinceFire(gn, tq); if (s > 0.1 && s < (inside ? 2.6 : 5)) act.push([gn, s, i]); }
      if (!act.length) return;
      var xs = act.map(function (a) { return a[0].x; }), xa = Math.min.apply(null, xs) - 2.5, xb = Math.max.apply(null, xs) + 1.5;
      g.push();
      g.clip(function (c) { var n = 6, k, x; for (k = 0; k <= n; k++) { x = xa + (xb - xa) * k / n; c[k ? 'lineTo' : 'moveTo'](x, dy(d, x) + 0.05); }
        for (k = n; k >= 0; k--) { x = xa + (xb - xa) * k / n; c.lineTo(x, inside ? V.ceil(d, x) - 0.02 : dy(d, x) + 3.2); } c.closePath(); });
      g.alpha(inside ? 0.5 : 0.8);
      act.forEach(function (a) {
        var gn = a[0], s = a[1], k = a[2], p = V.PORT[d], y0 = dy(d, gn.x) + p.sill + p.h * 0.5, L = inside ? 2.6 : 5, f = s > L - 0.8 ? (L - s) / 0.8 : 1;
        var r = (0.16 + Math.min(s, 1.2) * 0.2) * f, cy = inside ? Math.min(V.ceil(d, gn.x) - 0.12 - r * 0.6, y0 + s * 0.12) : y0 + s * 0.3;
        V.puff(g, gn.x - s * 0.14, cy, r, k, '#e3e0d8', '#c3bfb6');
        if (g.px > 6 && s > 0.6) V.puff(g, gn.x - 0.25 - s * 0.3, cy + 0.04, r * 0.6, k + 3, '#d8d5cd', '#b9b5ac');
      });
      g.pop();
    });
    /* a faint haze hanging along each gun deck while firing (translucent disc band, under the beams) */
    var hz = Math.max(XS.seq(tq, [[24, 0], [30, 1], [60, 0.6], [84, 0.1], [96, 0.1], [102, 1], [122, 0]]), 0);
    if (hz > 0.02) ['LGD', 'MGD', 'UGD'].forEach(function (d) { V.band(g, 9.5, 54, function (x) { return V.ceil(d, x) - 0.75; }, function (x) { return V.ceil(d, x) - 0.05; }, { fill: '#d9d6cf', alpha: 0.16 * hz }, 6); });
  });
  S.under({ z: 5, name: 'battle smoke banks', bbox: [-25, 2, 115, 34] }, function (g, t) {
    var tq = T('quarters'); if (tq < 24) return; var i, list = V.GUNS;
    for (i = 0; i < list.length; i += 2) { var gn = list[i], s = V.sinceFire(gn, tq); if (s < 0.2 || s > 40) continue; var x = gn.x + s * 1.3 + (i % 3) * 0.8, y = 3 + s * 0.42 + (i % 4) * 0.6, r = (1.3 + s * 0.26) * (s > 35 ? (40 - s) / 5 : 1); V.puff(g, x, y, r, i, i % 3 ? '#ebe8e1' : '#dedad2', '#c6c2b9'); }
  });
});
