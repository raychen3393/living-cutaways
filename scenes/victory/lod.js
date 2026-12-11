/* HMS VICTORY part: lod.js — level of detail for the crowd of extras (runs last).
   Below LIVE px/m every anonymous, stationary figure (fixed position, fixed pose, no time-based visibility) is painted
   into the cached static layer with the engine's own figure code, so ~200 people cost nothing per frame at wide and
   mid zoom; above LIVE the real, animated, followable person takes over. Visibility that depends on the night /
   quarters / capstan flags is honoured because those flags trigger S.redrawStatic(). */
XS.part('victory', function (S) {
  var V = XS.sc_victory, K = XS.kit, LIVE = 58, BIN = 8, bins = {};
  S.people.forEach(function (p) {
    var c = p.ctrl, o = p.o || {};
    if (!c || c.type !== 0 || typeof c.pose !== 'string' || !Array.isArray(c.at) || p.frame || p.critter || o.name || typeof c.facing === 'function') return;
    if (p.hiddenFn && !p.hiddenFn._flag) return;
    if (/^(walk|run|stairs|ladder|march|push|swim|crawl)/.test(c.pose)) return;
    var m0 = o.minPx || 0, key = Math.floor(c.at[0] / BIN) + ':' + (c.at[1] < -1.6 ? 'h' : c.at[1] < 1.6 ? 'l' : c.at[1] < 4 ? 'm' : c.at[1] < 6.5 ? 'u' : 'w');
    (bins[key] = bins[key] || []).push({ p: p, m0: m0 });
    p.item.minPx = Math.max(p.item.minPx, LIVE);
  });
  var n = 0;
  Object.keys(bins).forEach(function (key) {
    var list = bins[key]; n += list.length;
    list.sort(function (a, b) { return (a.p.item.z - b.p.item.z) || (a.p.item.seq - b.p.item.seq); });
    S.back({ z: 60, name: 'painted people ' + key, maxPx: LIVE, minPx: 4 }, function (g) {
      for (var i = 0; i < list.length; i++) {
        var e = list[i], p = e.p, st = p.st, c = p.ctrl; if (g.px < e.m0 * 0.7) continue; if (p.hiddenFn && p.hiddenFn(S.t, S)) continue;
        K.person(g, c.at[0], c.at[1], { costume: p.costume, pose: c.pose, facing: (p.o && p.o.facing) || 1, t: p.phase, carry: st.carry, carryHow: st.carryHow, carryColor: st.carryColor, prop: st.prop, propColor: st.propColor, scale: st.scale, seed: st.seed });
      }
    });
  });
  V.paintedPeople = n;
});
