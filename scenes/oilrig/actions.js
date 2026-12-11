/* OILRIG part: the action buttons (dossier 6). The choreography lives with each mechanism:
   trip  -> mech-drill.js (R.drill)            heli   -> vessels.js (helicopter) + mech-top.js (crane cradle)
   lift  -> mech-top.js (R.craneW, own clock)  muster -> mech-top.js (lifeboat 1) + stories.js
   flare -> mech-top.js (R.flareLen) + z-process.js (flow markers stop)  */
XS.part('oilrig', function (S) {
  var R = XS.sc_oilrig;
  S.action({ id: 'trip', label: 'Trip pipe', desc: 'Pull three 28.5 m stands out of the hole, check the well is static, and run them back.', duration: 150, cooldown: 3,
    onStart: function (S) { S.state.tripT0 = R.drill(S).T; },
    camera: function () { return { x: 3, y: 77, w: 80 }; } });
  S.action({ id: 'heli', label: 'Helicopter: crew change', desc: 'The crane is cradled, 19 arrive and 19 leave with the rotors still turning.', duration: 125, cooldown: 5,
    camera: function (p, time, S) { if (S.state.heliQuiet === S.actionCount('heli')) return null; var o = R.heli(S); return o.on && !o.deck ? { x: o.x, y: Math.max(40, o.y), w: 70 } : { x: -52, y: 58, w: 50 }; } });
  S.action({ id: 'lift', label: 'Crane lift from the supply boat', desc: 'The west crane snatches the food container off the heaving deck. It waits if a helicopter is about.', duration: 95, cooldown: 3,
    onStart: function (S) { var h = S.actionRunning('heli') ? Math.max(0, 126 - S.actionTime('heli')) : 0; S.state.liftT0 = S.t + h; S.state.liftDone = 0; },
    update: function (p, time, S) { if (R.liftT(S) > 78) S.state.liftDone = 1; }, onEnd: function (S) { if (R.liftT(S) < 0 || R.liftT(S) > 78) S.state.liftDone = 1; },
    camera: function (p, time, S) { if (R.liftT(S) < 0) return { x: -60, y: 32, w: 90 }; var st = R.craneW(S); return { x: XS.clamp(st.hx + 6, -90, -32), y: XS.clamp(st.hookY - 6, 14, 48), w: 80 }; } });
  S.action({ id: 'muster', label: 'Muster drill and lifeboat launch', desc: 'General alarm, for exercise: everyone walks to muster, and lifeboat 1 is lowered, run and recovered.', duration: 180, cooldown: 5,
    camera: function (p, time, S) { if (time < 92) return { x: -40, y: 38, w: 80 }; var o = R.lb1(S); return { x: XS.clamp(o.x - 4, -95, -55), y: XS.clamp(o.y * 0.6 + 6, 6, 24), w: 48 }; } });
  S.action({ id: 'bell', label: 'Diving bell run', desc: 'The two divers climb into the bell, it is hoisted 131 m into the dive ship and mated to the chambers, and the fresh team goes down.', duration: 75, cooldown: 3,
    camera: function () { return { x: 192, y: Math.min(R.BELL.y + 4, 2), w: 42 }; } });
  // round 4: people who only exist while a story clock runs (arrivals, late departures, muster checker, relief man) are parked
  // at their first scripted spot while hidden, so following one frames the helideck or their post instead of the sea at (0, 0)
  S.eachPerson(function (p) { var tr = p.track, sg = tr && tr.segs && tr.segs[0]; if (p.ctrl && p.ctrl.idleHidden && sg && !sg.frame && p.st.x === 0 && p.st.y === 0) { p.st.x = sg.x0; p.st.y = sg.y0; p.wx = sg.x0; p.wy = sg.y0; } });
  S.action({ id: 'flare', label: 'Flare up (blowdown)', desc: 'A gas detector trips the process: the plant empties its gas to the flare, then restarts.', duration: 60, cooldown: 5,
    camera: function (p, time, S) { var L = R.flareLen(S); return { x: 92 + L * 0.2, y: 84 + L * 0.5, w: 72 + L * 1.1 }; } });
});
