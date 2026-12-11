/* OILRIG part (loaded after every people file): the muster drill, part 2.
   - Story actors (S1..S14) pause their story when the alarm sounds, muster from wherever they are and resume
     the story exactly where they left it (their story clock is shifted by the drill's length).
   - Red alarm beacons on every deck, the PA caption, and live T-card counters in the CCR and the muster lobby. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, MU = R.MU, C = R.C, INK = C.ink, A = R.A;

  /* ---------------- stories: freeze, muster, resume ---------------- */
  var nS = 0;
  S.stories.forEach(function (st) {
    if (!/^S\d/.test(st.name)) return;
    st.people.forEach(function (p) {
      if (p.frame) return;
      var c0 = p.ctrl, m = { seed: 1500 + (nS++) * 17, kind: 'story', p: p, key: null, route: null, shift: 0, cur: null, ft: 0 }, ret = {}, tmp = { x: 0, y: 0 };
      MU.list.push(m);
      function base(t, S) { var tt = c0.clock ? c0.clock(t, S) : t + (c0.offset || 0); return tt; }
      function evalAt(tt) { if (c0.loop) tt = ((tt % c0.loop) + c0.loop) % c0.loop; c0.track.eval(tt, p.st); }
      p.ctrl = { type: 0, facing: null,
        at: function (t, S) {
          var mt = S.actionTime('muster'), st = p.st; m.cur = null;
          if (mt >= 0) {
            var key = S.t - mt;
            if (m.key == null || Math.abs(m.key - key) > 0.5) {                     // capture where the story stands at the alarm
              m.key = key; m.ft = base(key, S) - m.shift; evalAt(m.ft);
              var still = !st.hidden; build(m, st.x, st.y, still);
            }
            if (mt < m.tB) {
              m.cur = m.route ? MU.state(m, mt) : null;
              if (!m.cur) { evalAt(m.ft); if (st.moving) { st.moving = false; st.pose = 'stand'; } return [st.x, st.y]; }
              return m.cur.at;
            }
            if (m.lastKey !== m.key) { m.shift += m.tB; m.lastKey = m.key; }
          }
          var tt = base(t, S); if (tt == null || tt < 0) { st.hidden = !!c0.idleHidden; tt = 0; }
          evalAt(tt - m.shift);
          return [st.x, st.y];
        },
        pose: function (t, S) {
          if (m.cur) return MU.apply(p, m.cur);
          var st = p.st; ret.pose = st.pose; ret.facing = st.facing; ret.u = st.moving ? st.u : undefined; ret.carry = st.carry; ret.prop = st.prop; ret.note = st.note; ret.hidden = st.hidden;
          if (!st.moving) p.st.moving = false;
          return ret;
        } };
      function build(m, x, y, still) {
        m.route = null; m.tB = 150;
        if (!still) return;
        MU.build(m, x, y);
        if (m.route) { m.t0 = 0.6; m.tA = m.t0 + m.go.T; m.tR = Math.max(m.tR, m.tA + 4); m.tB = m.tR + m.back.T; }
        else m.tB = 150;
      }
    });
  });
  // the shift above must be applied once per drill even if nobody looks at the actor: do it in the sim step
  S.onUpdate(function (t, dt, S) {
    var mt = S.actionTime('muster'); if (mt < 0) return;
    MU.list.forEach(function (m) { if (m.kind === 'story' && m.key != null && mt >= m.tB && m.lastKey !== m.key) { m.shift += m.tB; m.lastKey = m.key; } });
  });

  /* ---------------- beacons, PA, counters ---------------- */
  var BEAC = [[-33.6, 26.4], [-16.4, 26.4], [-8.6, 26.4], [12.4, 26.4], [19.4, 26.4], [35.4, 26.4], [-33.6, 34.4], [-16.4, 34.4], [-8.6, 34.4], [12.4, 34.4], [19.4, 34.4], [35.4, 34.4],
    [-33.6, 44.4], [-9.4, 44.6], [13.4, 44.4], [36.0, 44.4], [-8.5, 55.6], [12.4, 55.6], [-12.5, 21.6], [14.5, 21.6], [-36.0, 54.0], [-44.6, 50.6], [-44.6, 32.6], [-44.6, 25.6]];
  function alarm() { var mt = S.actionTime('muster'); return S.actionRunning('muster') && mt < 150 ? mt : -1; }
  S.fx({ z: 6, name: 'muster beacons', bbox: [-60, 8, 52, 60], minPx: 2 }, function (g, t) {
    var mt = alarm(); if (mt < 0) return;
    var on = (t * 2.4) % 1 < 0.5, r = Math.max(0.16, 2.2 / g.px);
    for (var i = 0; i < BEAC.length; i++) { var b = BEAC[i]; g.rect(b[0] - 0.09, b[1] - 0.12, 0.18, 0.12, '#3a3f46'); g.circle(b[0], b[1] + 0.06, 0.12, on ? '#ff3a24' : '#7a1d16'); if (on) g.circle(b[0], b[1] + 0.06, r * 2.2, { fill: '#ff4a2a', alpha: 0.18 }); }
  });
  function counter(g, x, y, w, mt) {
    var ar = MU.arrived(mt), missing = ar[1] - ar[0], n = 180 - missing, done = missing === 0;
    g.rect(x, y, w, w * 0.42, { fill: '#14181d', stroke: INK, lw: 'fine' });
    g.text(done ? 'ALL 180' : 'POB 180', x + w / 2, y + w * 0.31, { size: w * 0.1, fill: done ? '#5fe08a' : '#f0c419', font: 'mono', align: 'center' });
    g.text('MUSTERED ' + n, x + w / 2, y + w * 0.13, { size: w * 0.11, fill: done ? '#5fe08a' : '#ff7a5a', font: 'mono', align: 'center' });
  }
  S.mid({ z: 12, name: 'muster counters', bbox: [-53, 24, -37, 41], minPx: 8 }, function (g, t) {
    var mt = S.actionTime('muster'); if (!S.actionRunning('muster') || mt > 165) return;
    counter(g, -39.6, A[5] + 1.85, 0.9, mt);          // CCR, beside the fire-and-gas matrix
    counter(g, -50.15, A[1] + 1.55, 0.8, mt);         // muster lobby, beside the T-card board
  });
  // round 3: the PA caption is a screen-fixed S.overlay pill (hidden with Labels off, like every overlay)
  S.overlay({ name: 'muster PA caption' }, function (c, W, H, S) {
    if (!S.actionRunning('muster') || S.actionTime('muster') >= 160) return;
    var mt = S.actionTime('muster'), ar = MU.arrived(mt), txt = mt < 12 ? 'GENERAL ALARM - FOR EXERCISE, FOR EXERCISE - GO TO YOUR MUSTER STATION' : mt < 150 ? (ar[0] < ar[1] ? 'MUSTERING - ' + (180 - (ar[1] - ar[0])) + ' OF 180 ACCOUNTED FOR' : 'ALL 180 ACCOUNTED FOR - LIFEBOAT 1 EXERCISE IN PROGRESS') : 'EXERCISE COMPLETE - STAND DOWN';
    c.font = '600 13px ui-monospace, Menlo, Consolas, monospace'; var w = Math.min(W - 24, c.measureText(txt).width + 24), x = (W - w) / 2, y = 54;
    c.fillStyle = 'rgba(246,241,230,0.94)'; c.strokeStyle = '#b5261e'; c.lineWidth = 1.5;
    c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, 26, 13); else c.rect(x, y, w, 26); c.fill(); c.stroke();
    c.fillStyle = '#b5261e'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, W / 2, y + 13, W - 36);
  });
});
