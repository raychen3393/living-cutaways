/* BATHS part (round 2) — soft appear / disappear for people.
   The engine shows or hides a person instantly. Here every person who can hide (story actors, walkers, people with a
   hidden function) is watched once per simulation step; when one changes state the real figure is held hidden and a
   copy is drawn with a falling (or rising) alpha for FADE seconds, so people step out of doorways and melt into them
   instead of popping. Purely visual: nothing here feeds back into S.state. Loaded last. */
XS.part('baths', function (S) {
  var FADE = 0.45, list = [], fading = [], KEYS = ['x', 'y', 'facing', 'pose', 't', 'u', 'costume', 'carry', 'carryHow', 'carryColor', 'prop', 'propColor', 'slope', 'moving', 'seed', 'rot', 'scale', 'phase0'];
  S.people.forEach(function (p) {
    if (p.critter || p.frame) return;
    if (!(p.hiddenFn || p.ctrl.type === 1)) return;
    var orig = p.hiddenFn;
    p._fv = -1; p._snap = {}; p._lastT = -1;
    p.hiddenFn = function (t, S) { var h = orig ? !!orig(t, S) : !!p.st.hidden; if (p._probe) return h; return h || (p._fv >= 0 && p._fv < 0.999); };
    list.push(p);
  });
  S.onUpdate(function (t, dt) {
    fading.length = 0;
    for (var i = 0; i < list.length; i++) {
      var p = list[i]; p._probe = true; var vis = S._evalPerson(p) && !p.st.frame; p._probe = false;
      if (p._fv < 0 || t < p._lastT || t - p._lastT > 1) p._fv = vis ? 1 : 0;                /* first step, rewind or jump: snap */
      else p._fv = XS.clamp(p._fv + (vis ? dt : -dt) / FADE, 0, 1);
      p._lastT = t;
      if (vis) { var s = p.st, n = p._snap; for (var k = 0; k < KEYS.length; k++) n[KEYS[k]] = s[KEYS[k]]; p._live = true; } else p._live = false;
      if (p._fv > 0.001 && p._fv < 0.999) fading.push(p);
    }
  });
  S.mid({ z: 50, name: 'fading people', bbox: false }, function (g) {
    var c = g.ctx, v = g.view;
    for (var i = 0; i < fading.length; i++) { var p = fading[i], s = p._live ? p.st : p._snap; if (s.x < v.x0 - 2 || s.x > v.x1 + 2 || s.y < v.y0 - 2 || s.y > v.y1 + 2) continue;
      c.globalAlpha = p._fv * p._fv; XS.drawPerson(g, s); }
    c.globalAlpha = 1;
  });
});
