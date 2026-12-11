/* OILRIG part (loaded FIRST of the people files): the muster drill (A4) for EVERYBODY.
   Every static worker outside the temporary refuge, every deck wanderer and the named story actors leave their
   own post when the general alarm sounds, walk the real escape routes (ladders, stair towers, the drill-floor stair,
   the blast-wall airlocks, the accommodation stair core) to the mess (A3) or the muster lobby (A1), wait while the
   T-cards are counted, and walk back to exactly where they were. Nobody is duplicated.
   Mechanism: S.person / S.wander are wrapped here so later part files need no changes; stories are wrapped in
   muster-end.js (after they exist). Essential posts stay: the driller and one floorman (circulating), the CCR and
   radio room, the OIM, the medic, the heli admin, the crane drivers (hooks up, then they sit tight).
   R.MU.state(m, mt) gives a musterer's override at muster time mt (S.actionTime('muster')), or null. */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig, A = R.A, G = XS.GAIT, clamp = XS.clamp;
  var MU = R.MU = { list: [], slots: { A1: 0, A3: 0 } };
  var ESSENTIAL = /^Driller$|Control-room operator|installation manager|Radio operator|medic|Operations supervisor|Helicopter administrator|Crane operator|Muster checker|Fire team|diver|Bellman|vessel|ROV pilot \(DSV\)/i;

  /* ---------------- the escape-route router: any (x, y) on the platform -> polyline to a muster slot ---------------- */
  function coreDown(l0, l1) { var r = [], l; for (l = l0; l > l1; l--) { r.push([-37.2, A[l]]); r.push([-35.0, A[l - 1] + 1.75]); } r.push([-37.2, A[l1]]); return r; }
  function slot(dest) {
    var k = MU.slots[dest]++, n = dest === 'A1' ? 22 : 19, row = Math.floor(k / n) % 3, i = k % n;
    return dest === 'A1' ? [-53.1 + i * 0.45 + row * 0.21, 24] : [-53.2 + i * 0.45 + row * 0.21, 31];
  }
  function deckRoute(x, D) {
    if (D === 24) return [[-33.8, 24], [-34.7, 24], [-37.0, 24]];
    if (D === 32) return [[-33.8, 32], [-34.9, 32], [-36.6, 31]];
    return [[-33.8, 42], [-34.9, 42], [-36.0, 41.5]].concat(coreDown(6, 3));
  }
  function roofRoute() { return [[-44.6, 52], [-45.8, 52], [-42.3, 48.5], [-37.4, 48.5]].concat(coreDown(8, 3)); }
  R.musterRoute = function (x, y) {
    var p = [[x, y]], D, lv, i;
    function add(q) { for (var j = 0; j < q.length; j++) p.push(q[j]); }
    if (y < 8 || x > 50.6 || x < -72) return null;
    if (x < -34.45 && y < 52.3 && y >= 23.5) {                                     // inside the accommodation (the refuge)
      if (x > -37.5) return null;                                                  // in the stair core: hold on the stairs
      lv = 1; for (i = 1; i <= 8; i++) if (A[i] <= y + 0.35) lv = i;
      if (lv === 1 || lv === 3) return null;                                       // already at a muster station
      if (Math.abs(y - A[lv]) > 0.05) add([[x, A[lv]]]);
      add([[-37.4, A[lv]]]); add(lv === 2 ? coreDown(2, 1) : coreDown(lv, 3));
      return { pts: p, dest: lv === 2 ? 'A1' : 'A3' };
    }
    if (x < -34.45 || (x < -44 && y > 52)) {                                       // roof, helideck, mast, foam platforms
      if (x < -44 && y > 55) { if (Math.abs(y - 57) > 0.05) add([[x, 57]]); add([[-46.5, 57], [-45.2, 57], [-40.2, 52]]); }
      else if (y > 52.3) add([[x, 52]]);
      add(roofRoute()); return { pts: p, dest: 'A3' };
    }
    // the process side, x -34.45 .. +50.5
    if (y >= 76) { add([[-2.2, 78.5], [-3.6, 52]]); y = 52; x = -3.6; }            // monkeyboard: down the derrick ladder
    else if (y > 53.5 && x < -3) { add([[-5.0, 54.9], [-4.4, 52]]); y = 52; x = -4.4; }   // driller's cabin steps
    if (y > 51.5 && y < 53.5 && x > -9.5) { if (p[p.length - 1][1] !== 52) add([[x, 52]]); add([[-8.6, 52], [-9.0, 52], [-10.6, 50.6], [-19.2, 50.6], [-16.2, 47.6], [-19.2, 47.6], [-16.2, 44.8], [-19.2, 42]]); D = 42; }
    else if (y > 46.8 && y < 48.6 && x > -16.5 && x < -8.5) { add([[x, 47.6], [-13.4, 47.6], [-14.0, 47], [-19.0, 42]]); D = 42; }        // logging unit
    else if (y > 45.4 && y < 46.6 && x > -9 && x < 13) { add([[x, 46], [6.0, 46], [6.0, 42]]); D = 42; }                                 // BOP grating
    else if (y > 37 && y < 38 && x > -16 && x < -9) { add([[x, 37.35], [-9.6, 37.35], [-9.6, 42]]); D = 42; }                           // pit walkway
    else if (y > 27.7 && y < 28.7 && x > -9 && x < 12) { add([[x, 28.2], [-8.0, 28.2], [-8.0, 24]]); D = 24; }                          // wellbay grating
    else if (y > 27.7 && y < 28.5 && x > -27.6 && x < -16.4) { add([[x, 28], [-17.0, 28], [-22.0, 24]]); D = 24; }                      // utilities mezzanine
    else if (y < 23) {                                                              // spider deck, scaffold, ropes
      var xs = x;
      if (y > 11.6) { if (x > -6.5 && x < 10.5 && y > 13) { add([[9.4, y]]); xs = 9.4; } add([[xs, 11]]); }
      if (xs < 8) add([[-13, 11], [-19.5, 17.5], [-13, 24]]); else add([[30, 11], [23.5, 17.5], [30, 24]]);
      D = 24;
    } else {
      D = y >= 41.5 ? 42 : y >= 31.5 ? 32 : 24;
      if (y - D > 0.12) add([[x, D]]);
    }
    add(deckRoute(p[p.length - 1][0], D));
    return { pts: p, dest: D === 24 ? 'A1' : 'A3' };
  };

  /* ---------------- a path with per-segment speeds -> closed-form position, pose, u ---------------- */
  function plan(pts, fast) {
    var segs = [], T = 0, U = 0, i;
    for (i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); if (L < 0.01) continue;
      var ang = Math.atan2(Math.abs(dy), Math.abs(dx)), ty, v, cyc;
      if (L < 1.2 && Math.abs(dy) < 1.0 && Math.abs(dy) > 0.01) { ty = 0; v = 0.9; cyc = G.walk; }        // step off a skid / out of bed
      else if (ang > 56 * Math.PI / 180) { ty = 2; v = fast ? 0.55 : 0.45; cyc = G.ladder; }
      else if (ang > 8 * Math.PI / 180) { ty = 1; v = (fast ? 2.0 : 1.45) * 0.62; cyc = G.stairs; }
      else { ty = 0; v = fast ? 2.0 : 1.45; cyc = G.walk; }
      segs.push({ a: a, b: b, dx: dx, dy: dy, L: L, ty: ty, t0: T, dur: L / v, u0: U, du: L / (cyc * 1.75), slope: ty === 1 ? dy / Math.abs(dx || 1e-3) : 0 });
      T += L / v; U += L / (cyc * 1.75);
    }
    return { segs: segs, T: T, U: U };
  }
  var OUT = { x: 0, y: 0, pose: 'walk', u: 0, slope: 0, facing: 1, moving: true };
  function along(pl, tt, rev) {
    var segs = pl.segs, n = segs.length, i, s, k;
    if (!n) return null;
    if (rev) tt = pl.T - tt;
    for (i = 0; i < n - 1 && segs[i].t0 + segs[i].dur < tt; i++);
    s = segs[i]; k = clamp((tt - s.t0) / s.dur, 0, 1);
    OUT.x = s.a[0] + s.dx * k; OUT.y = s.a[1] + s.dy * k;
    OUT.pose = s.ty === 2 ? 'ladder' : 'walk'; OUT.u = rev ? pl.U - s.u0 - s.du * k : s.u0 + s.du * k;
    OUT.slope = rev ? -s.slope : s.slope;
    if (Math.abs(s.dx) > 0.05 && s.ty !== 2) OUT.facing = (s.dx > 0) === !rev ? 1 : -1;
    return OUT;
  }

  /* ---------------- a musterer ---------------- */
  var NOTES_OUT = ['General alarm, for exercise: making the job safe and heading for muster', 'Walking briskly to the refuge: nobody runs offshore', 'Following the green escape route to the airlock'];
  var NOTES_WAIT = ['Mustered: his T-card has been moved to MUSTERED', 'Mustered, waiting for the count to finish', 'Waiting in the refuge with a lifejacket bag'];
  function build(m, x, y) {
    var r = R.musterRoute(x, y);
    m.route = r; if (!r) return;
    m.sl = m.sl || {}; var s = m.sl[r.dest] || (m.sl[r.dest] = slot(r.dest)); r.pts.push(s);
    m.go = plan(r.pts, true); m.back = plan(r.pts, false);
    var h = XS.hash(m.seed, 5), h2 = XS.hash(m.seed, 7);
    m.t0 = 1.5 + h * 8; m.tA = m.t0 + m.go.T; m.tR = Math.max(150 + h2 * 7, m.tA + 4); m.tB = m.tR + m.back.T;
    m.waitPose = ['stand', 'listen', 'talk', 'stand'][Math.floor(h2 * 4)];
    m.facingWait = h > 0.5 ? 1 : -1;
  }
  // returns an override object for muster time mt, or null when the person is at their own post
  MU.state = function (m, mt) {
    if (mt < 0 || !m.route) return null;
    if (mt >= m.tB) return null;
    var o = m.o || (m.o = { pose: 'stand', u: undefined, facing: 1, at: [0, 0], note: '', carry: null, slope: 0, moving: false });
    if (mt < m.t0) return null;
    o.carry = null;
    if (mt < m.tA) { var q = along(m.go, mt - m.t0, false); o.pose = q.pose; o.u = q.u; o.facing = q.facing; o.at[0] = q.x; o.at[1] = q.y; o.slope = q.slope; o.moving = true; o.note = NOTES_OUT[m.seed % 3]; return o; }
    if (mt < m.tR) { var e = m.route.pts[m.route.pts.length - 1]; o.pose = m.waitPose; o.u = undefined; o.facing = m.facingWait; o.at[0] = e[0]; o.at[1] = e[1]; o.slope = 0; o.moving = false; o.note = mt < 150 ? NOTES_WAIT[m.seed % 3] : 'Exercise complete, stand down: going back to work'; return o; }
    var b = along(m.back, mt - m.tR, true); o.pose = b.pose; o.u = b.u; o.facing = b.facing; o.at[0] = b.x; o.at[1] = b.y; o.slope = b.slope; o.moving = true; o.note = 'Stand down: walking back to the job he left'; return o;
  };
  MU.mt = function (S) { return S.actionTime('muster'); };
  MU.arrived = function (mt) { var n = 0, all = 0; MU.list.forEach(function (m) { if (!m.route) return; all++; if (mt >= m.tA) n++; }); return [n, all]; };

  // apply an override to a person's state (slope/moving are not part of a pose object)
  function apply(p, o) { p.st.slope = o.slope; return { pose: o.pose, u: o.u, facing: o.facing, at: o.at, note: o.note, carry: null, prop: p.o.prop, hidden: false }; }
  MU.apply = apply; MU.build = build;

  /* ---------------- wrap S.person: static workers ---------------- */
  var person0 = S.person;
  S.person = function (o) {
    if (!o) return person0.call(S, o);
    var want = o.muster !== false && !o.frame && !o.critter && Array.isArray(o.at) && !ESSENTIAL.test(o.role || '') && !(o.name && ESSENTIAL.test(o.name));
    delete o.muster;
    if (!want || !R.musterRoute(o.at[0], o.at[1])) return person0.call(S, o);
    var m = { seed: MU.list.length * 7 + 3, kind: 'static', p: null }, pose0 = o.pose || 'stand', carry0 = o.carry || null;
    build(m, o.at[0], o.at[1]);
    o.pose = function (t, S) {
      var mt = S.actionTime('muster'), ov = MU.state(m, mt);
      if (ov) return apply(m.p, ov);
      if (m.p.st.slope) m.p.st.slope = 0;
      var r = typeof pose0 === 'function' ? pose0(t, S) : pose0;
      if (typeof r === 'string') r = { pose: r };
      else if (!r) r = { pose: 'stand' };
      var out = m.ret || (m.ret = {}); for (var k in out) delete out[k]; for (k in r) out[k] = r[k];
      if (!('carry' in out)) out.carry = carry0;
      if (!('prop' in out)) out.prop = m.p.o.prop;
      if (!out.at) out.at = m.home;
      if (mt >= 0 && mt < m.t0 && m.route) out.note = 'General alarm, for exercise: making the job safe';
      return out;
    };
    m.home = [o.at[0], o.at[1]];
    var p = person0.call(S, o); m.p = p; MU.list.push(m); return p;
  };

  /* ---------------- wrap S.wander: agents freeze where they are and muster from there ---------------- */
  var wander0 = S.wander, AG = [];
  S.wander = function (o) {
    var ps = wander0.call(S, o);
    if (o && o.muster === false) return ps;
    ps.forEach(function (p, i) {
      var a = p.ctrl.agent, m = { seed: 900 + AG.length * 13, kind: 'agent', p: p, a: a, key: null, route: null };
      AG.push(m); MU.list.push(m);
      var ret = {};
      p.ctrl = { type: 0, facing: null,
        at: function (t, S) { return [a.x, a.y]; },
        pose: function (t, S) {
          var mt = S.actionTime('muster'), ov = m.key != null && Math.abs(m.key - (S.t - mt)) < 0.5 ? MU.state(m, mt) : null;
          if (ov) return apply(p, ov);
          p.st.slope = a.slope; p.st.moving = a.moving;
          ret.pose = a.pose; ret.facing = a.facing; ret.u = a.moving ? a.u : undefined; ret.note = a.note; ret.carry = a.carry; ret.prop = a.prop; ret.hidden = a.hidden;
          return ret;
        } };
    });
    return ps;
  };
  S.onUpdate(function (t, dt, S) {
    var mt = S.actionTime('muster'); if (mt < 0) return;
    var key = S.t - mt;
    for (var i = 0; i < AG.length; i++) {
      var m = AG[i], a = m.a;
      if (m.key == null || Math.abs(m.key - key) > 0.5) {                           // not yet captured for this drill
        if (mt > 30) continue;                                                     // joined late (rewind): leave it
        if (a.state === 'link' || a.state === 'ride' || a.state === 'waitlift') continue;
        m.key = key; build(m, a.x, a.floor.y);
        if (m.route) { m.t0 += mt; m.tA += mt; m.tR = Math.max(m.tR, m.tA + 4); m.tB = m.tR + m.back.T; }
      }
      if (m.route && mt < m.tB) { a.state = 'idle'; a.timer = 2; a.moving = false; a.pose = 'stand'; a.x = m.route.pts[0][0]; a.y = m.route.pts[0][1]; }
    }
  });
});
