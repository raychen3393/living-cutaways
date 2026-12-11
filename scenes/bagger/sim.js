/* BAGGER part: simulation. Integrates S.state (wheel, slew, luff, travel, belts, feed history) and defines the five actions.
   Machine actions are exclusive: the first one started owns S.state.mode until it ends; others started meanwhile only run their people. */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, DEG = G.DEG, sin = Math.sin, cos = Math.cos, abs = Math.abs, clamp = XS.clamp;
  var W0 = (2 * sin(G.PHIMAX)) / 28;            // slew law: dphi/dt = W0 / cos(phi) -> 28 s per one-way sweep
  var TH3 = G.TH[2] * DEG, TH4 = G.TH[3] * DEG;
  G.W0 = W0;

  function toward(v, tgt, rate, dt) { var d = tgt - v, m = rate * dt; return abs(d) <= m ? tgt : v + (d > 0 ? m : -m); }
  /* sweep phi one step in direction st.pdir with the 1/cos law; mult speeds it up. returns true when an end stop is reached */
  function sweep(st, dt, mult) {
    st.phi += st.pdir * W0 * (mult || 1) / cos(st.phi) * dt;
    if (st.phi >= G.PHIMAX) { st.phi = G.PHIMAX; return true; } if (st.phi <= -G.PHIMAX) { st.phi = -G.PHIMAX; return true; } return false;
  }
  function slewTo(st, tgt, dt, mult) { var d = tgt - st.phi, stp = W0 * (mult || 1) / cos(st.phi) * dt; if (abs(d) <= stp) { st.phi = tgt; return true; } st.phi += d > 0 ? stp : -stp; st.pdir = d > 0 ? 1 : -1; return false; }
  function mine(id) { return S.state.mode === id && S.actionRunning(id); }

  S.action({ id: 'cut', label: 'Slew and take a new cut', desc: 'Finish the sweep, creep forward 0.6 m on all twelve crawlers, then swing back cutting a fresh chip. Watch for the boulder.', duration: 62, cooldown: 2,
    camera: function (p, time) { return { x: -64, y: 22, w: 64 }; },
    onStart: function (S) { if (S.state.mode === 'idle') { S.state.mode = 'cut'; S.state.pdir = 1; S.state.pdwell = 0; } }, onEnd: function (S) { if (S.state.mode === 'cut') { S.state.mode = 'idle'; S.state.pdir = 1; S.state.pdwell = 0; S.state.a1n++; } } });
  S.action({ id: 'crawl', label: 'Crawl 6 m', desc: 'The machine backs 6 m off the face (press again to walk it back in) at its real working speed: 6 m a minute, 0.36 km/h. Flat out it manages 0.6 km/h.', duration: 78, cooldown: 2,
    camera: function () { var st = S.state, a0 = st.cA0 == null ? st.A : st.cA0; return { x: -6 - a0, y: 9, w: 84 }; },   // fixed on the start, so the stake and the growing dimension stay in frame
    onStart: function (S) { var st = S.state; if (st.mode === 'idle') { st.mode = 'crawl'; st.tgtA = st.backed ? st.Af : st.Af - 6; st.cA0 = st.A; } }, onEnd: function (S) { var st = S.state; if (st.mode === 'crawl') { st.mode = 'idle'; st.backed = st.A < st.Af - 0.05 ? 1 : 0; st.stairUp = 0; } } });
  S.action({ id: 'shift', label: 'Shift change by bus', desc: 'The relief crew of five arrives, climbs aboard and takes over without the wheel ever stopping. (Walking is shown about 1.3 times faster than life.)', duration: 180, cooldown: 2,
    camera: function (p, time) { var b = G.busPos && G.busPos(); if (time < 24 && b) return { x: b[0] - 6, y: 8, w: 60 }; if (time < 40 && b) return { x: (b[0] + 30) / 2, y: 12, w: 110 }; if (time > 62 && time < 145) return { x: 78, y: 12, w: 56 }; return { x: 10, y: 22, w: 130 }; } });   // closer on the bridge stair while the crews swap
  S.action({ id: 'teeth', label: 'Maintenance stop: change the bucket teeth', desc: 'Wheel out of the cut, belts run empty, machine backs off (shown about ten times faster than life), wheel down, locked out, and a gang with sledgehammers changes teeth. A real change of all teeth takes hours.', duration: 112, cooldown: 3,
    camera: function (p, time) { var st = S.state; if (time > 38 && time < 86) return { x: -44 - st.Af, y: 5.5, w: 25 }; return { x: -50 - st.A, y: 13, w: 64 }; },
    onStart: function (S) { var st = S.state; if (st.mode === 'idle') { st.mode = 'teeth'; st.tgtA = Math.min(st.A, st.Af - 22); } }, onEnd: function (S) { var st = S.state; if (st.mode === 'teeth') { st.mode = 'idle'; st.lock = 0; st.backed = st.A < st.Af - 0.05 ? 1 : 0; } } });
  S.action({ id: 'night', label: 'Night shift lighting', desc: 'Two in the morning: the machine lights up from the wheel head back, and every bench conveyor becomes a string of lamps.', toggle: true });

  S.onUpdate(function (t, dt) {
    var st = S.state, tau, wtgt = 1, thT = TH3, cut = 0, prevA = st.A, prevPhi = st.phi, b1 = 1, b2 = 1, b3 = 1, L0 = G.tackleLen(st.th);
    st.horn = 0; st.lock = 0; st.stairUp = 0;
    if (mine('cut')) {
      tau = S.actionTime('cut');
      if (tau < 16) { if (st.phi < G.PHIMAX) { var rem = sin(G.PHIMAX) - sin(st.phi), need = rem / Math.max(0.3, 13.5 - tau); st.pdir = 1; sweep(st, dt, Math.max(1, Math.min(4, need / W0))); cut = st.A >= st.Af - 0.05 ? 1 : 0; } }
      else if (tau < 22) { if (st.Af < 11.4 || st.A < st.Af) st.A = Math.min(st.A + 0.1 * dt, st._a1 == null ? st.A + 1 : st._a1); }
      else if (tau < 24) { st.horn = (tau < 22.5 || (tau > 23 && tau < 23.5)) ? 1 : 0; }
      else if (tau < 52) { st.pdir = -1; sweep(st, dt, 1); cut = 1; if (prevPhi > 0 && st.phi <= 0 && st.A > st.Af) st.Af = st.A; if (prevPhi > 0 && st.phi <= 0) st.boulder = 0; }
      else if (tau < 54) { }
      else { thT = TH3; }   // wheel stays in its slice: no hoist-out demo, so it never hangs clear of the crescent
      if (tau < 16.05) st._a1 = Math.min(st.A + 0.6, 12.0);
      if (tau >= 54) cut = 0;
    } else if (mine('crawl')) {
      tau = S.actionTime('crawl');
      if (tau < 12) { slewTo(st, 0, dt, 5); thT = TH3 + 2 * DEG; st.horn = (tau > 8 && tau < 11.6 && (tau % 1.2) < 0.9) ? 1 : 0; st.stairUp = clamp((tau - 8) / 3, 0, 1); }
      else if (tau < 73) { thT = TH3 + 2 * DEG; st.A = toward(st.A, st.tgtA, 0.1, dt); st.stairUp = 1; }
      else { st.stairUp = clamp(1 - (tau - 73) / 3, 0, 1); st.horn = tau < 74 ? 1 : 0; }
    } else if (mine('teeth')) {
      tau = S.actionTime('teeth');
      if (tau < 10) { slewTo(st, 0, dt, 5); thT = TH3 + 1 * DEG; }
      else if (tau < 24) { st.phi = toward(st.phi, 0, 0.2, dt); st.A = toward(st.A, st.tgtA, 1.7, dt); thT = tau < 14 ? TH3 + 1 * DEG : TH4 + 0.35 * DEG; }
      else if (tau < 90) { thT = TH4 + 0.35 * DEG; }
      else { thT = TH3 + 1 * DEG; if (tau > 96) st.A = toward(st.A, st.Af, 1.7, dt); }
      wtgt = (tau > 15 && tau < 94) ? 0 : 1;
      st.lock = (tau > 24 && tau < 86) ? 1 : 0;
      if (tau > 40 && tau < 80) { var k = (tau - 40) % 12; if (k > 8 && tau < 78) { st.wa -= (60 * DEG / 4) * dt; st.horn = (k * 4 % 1) < 0.5 ? 2 : 0; } }
      if (tau > 16) b1 = 0; if (tau > 32) b2 = 0; if (tau > 46) b3 = 0;
      if (tau > 88) b3 = 1; if (tau > 91) b2 = 1; if (tau > 94) b1 = 1;
      if ((tau > 87.4 && tau < 88) || (tau > 90.4 && tau < 91) || (tau > 93.4 && tau < 94) || (tau > 96.4 && tau < 97)) st.horn = 1;
    } else {
      // idle production loop: sweep to and fro with a 2 s dwell at each end
      // at each reversal the twelve crawlers advance the machine one chip (0.6 m in 6 s, dossier M5), so every sweep peels a
      // fresh 0.6 m off the face; once the bridge is fully extended (Af > 11.4) the face is simply re-swept until A1 moves the conveyor
      if (st.pdwell > 0) { st.pdwell -= dt; if (st.adv > 0) { var sa = Math.min(st.adv, 0.1 * dt); st.A += sa; st.adv -= sa; } }
      else { if (sweep(st, dt, 1)) { st.pdir = -st.pdir; st.adv = (st.Af < 11.4 && st.A > st.Af - 0.05 && st.A < st.Af + 0.1 && abs(st.th - TH3) < 0.01 && st.wspd > 0.9) ? 0.6 : 0; st.pdwell = st.adv > 0 ? 6 : 2; } else cut = 1; }
      if (st.A < st.Af - 0.05) cut = 0;
    }
    // luffing: rate 0.9 deg/s (a 10 m terrace step in ~14 s, sped up as flagged in the dossier)
    st.th = toward(st.th, thT, 0.9 * DEG * (mine('teeth') ? 1.1 : 1), dt);
    st.drum += (G.tackleLen(st.th) - L0) * 12 / 1.2;
    st.wspd += (wtgt - st.wspd) * Math.min(1, dt * 0.55); if (abs(st.wspd - wtgt) < 0.004) st.wspd = wtgt;
    st.wa -= G.WOM * st.wspd * dt;
    st.cut = cut * st.wspd;
    st.b1 += (b1 - st.b1) * Math.min(1, dt * 1.2); st.b2 += (b2 - st.b2) * Math.min(1, dt * 1.2); st.b3 += (b3 - st.b3) * Math.min(1, dt * 1.2);
    st.trav += st.A - prevA;
    // the face IS the wheel's cut: in slice 3 with the wheel turning, the section profile recedes wherever the swinging wheel
    // reaches past it (its outer teeth at x = -83 cos(phi) - A pass the face at -83 - Af), i.e. over the last ~7 deg before phi = 0
    if (abs(st.th - TH3) < 0.6 * DEG && st.wspd > 0.5) { var fa = st.A - 83 * (1 - cos(st.phi)); if (fa > st.Af) st.Af = fa; }
    // feed history ring, 0.25 s per slot
    st.facc += dt; while (st.facc >= 0.25) { st.facc -= 0.25; st.fi = (st.fi + 1) % st.feed.length; st.feed[st.fi] = st.cut > 0.5 ? 1 : 0; }
    if (st.boulder >= 0) { st.boulder += dt; if (st.boulder > 60) st.boulder = -1; }
    // night
    var nt = S.actionRunning('night') ? 1 : 0; st.night += (nt - st.night) * Math.min(1, dt * 0.5); st.lights = nt ? Math.min(1, st.lights + dt / 6) : Math.max(0, st.lights - dt / 2);
  });

  /* ---- derived values used by the drawing parts ---- */
  /* bucket fill 0..1 for a bucket at angle beta (degrees, ccw from +x, 0..360) */
  G.bucketFill = function (beta) {
    var st = S.state, dps = G.RPM * 6;   // degrees per second
    if (beta <= 270 && beta > 185) return G.feedAt(0) * (270 - beta) / 85;
    if (beta <= 185 && beta > 78) return G.feedAt((228 - beta) / dps);
    if (beta <= 78 && beta > 12) return G.feedAt((228 - beta) / dps) * (beta - 12) / 66;
    return 0;
  };
  /* load on the path `tau` seconds downstream of the discharge point */
  G.load = function (tau) { return G.feedAt(tau + 4); };
  /* position of something that left the buckets `age` seconds ago: {leg, u(0..1 along the leg)} ; legs: 0 chute,1 belt1,2 drop,3 belt2,4 xfer,5 belt3,6 hopper,7 bench conveyor */
  G.pathLeg = function (age) {
    var T = G.TAU, seq = [T.chute, T.b1, T.drop, T.b2, T.xfer, T.b3, T.hop], i; if (age < 0) return null;
    for (i = 0; i < seq.length; i++) { if (age < seq[i]) return { leg: i, u: age / seq[i] }; age -= seq[i]; }
    return { leg: 7, u: age / 13 };
  };
  /* world position along the material path at a given age (s) */
  G.pathPos = function (age) {
    var q = G.pathLeg(age); if (!q) return null; var u = q.u, A = S.state.A, p, a, b;
    switch (q.leg) {
      case 0: a = G.bw(G.WS - 2.5, G.WN + 5.5); b = G.bw(60, 1.0); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u * u];
      case 1: return G.bw(60 - 69 * u, 0.75 + 0.3 * u);
      case 2: a = G.bw(-9.8, 1.0); return [a[0] * (1 - u) + (-A + 0.2) * u + 0.6 * sin(u * 9), a[1] + (10.6 - a[1]) * u * u];
      case 3: return [G.BELT2.x0 + 2 + (G.BELT2.x1 - G.BELT2.x0 - 2) * u - A, G.BELT2.y0 + 0.2 + (G.BELT2.y1 - G.BELT2.y0) * u];
      case 4: return [G.BELT2.x1 - A + 0.8 * u, G.BELT2.y1 + 0.2 - 1.4 * u * u];
      case 5: p = (G.BELT2.x1 - A + 0.8 - G.BELT3.x0) / (G.BELT3.x1 - G.BELT3.x0); p = p + (1 - p) * u; return [G.BELT3.x0 + (G.BELT3.x1 - G.BELT3.x0) * p, G.BELT3.y0 + 0.2 + (G.BELT3.y1 - G.BELT3.y0) * p];
      case 6: return [G.BELT3.x1 + 1.0 * u, G.BELT3.y1 + 0.2 - 10.5 * u * u];
      default: return G.oblique(138.75, 1.95, u * 13 * 7.5);
    }
  };
});
