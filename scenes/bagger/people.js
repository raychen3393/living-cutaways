/* BAGGER part: people and stories.
   The superstructure slews (x foreshortened by cos phi) and the whole machine travels (A), so people on the machine
   cannot use S.walker/S.story routes. G.mp() is a small story builder whose waypoints carry a coordinate kind:
     'w' world, 'u' substructure m: (moves with A), 's' superstructure m: (slews), 'b' boom-local b:(s, n) (luffs),
     'c' relative to the operator's cab floor (levelled).
   Same-kind legs are interpolated in their own frame, so a walker on the boom stays on the boom while it luffs. */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, cos = Math.cos, abs = Math.abs, hyp = Math.hypot;
  var HV = C.hivis, WH = '#f4f2ea';

  /* ---------------- costumes (dossier section 5) ---------------- */
  var CO = {
    staff: function (s, o) { return XS.costume.construction(s, Object.assign({ top: HV, bottom: HV, garment: 'none', stripe: '#dcdcdc', hat: 'hardhat', hatColor: WH, shoes: '#22252b', boots: true }, o || {})); },
    fitter: function (s, o) { return CO.staff(s, Object.assign({ bottom: '#2a3a5c', hat: 'hardhat', hatColor: WH }, o || {})); },
    elec: function (s, o) { return XS.costume.construction(s, Object.assign({ top: '#2a3a5c', bottom: '#2a3a5c', garment: 'hivis', garmentColor: HV, hat: 'hardhat', hatColor: WH, trim: '#3a6ac8', shoes: '#22252b', boots: true }, o || {})); },
    boss: function (s, o) { return CO.staff(s, Object.assign({ hatColor: WH, trim: '#3c9a4a' }, o || {})); },
    surveyor: function (s) { return XS.costume.construction(s, { top: '#b8d23a', bottom: '#3a4250', garment: 'none', hat: 'hardhat', hatColor: WH, stripe: '#dcdcdc' }); },
    visitor: function (s) { var r = XS.rand(s * 7 + 1); return XS.costume[r.pick(['tourist', 'tourist', 'commuter', 'office'])](s, { garment: 'hivis', garmentColor: '#e8d21e', hat: 'hardhat', hatColor: '#c8322c' }); },
    driver: function (s) { return XS.costume.construction(s, { top: '#7a7d80', bottom: '#3a3d42', garment: 'hivis', garmentColor: HV, hat: 'cap', hatColor: '#3a3d42' }); },
    driller: function (s) { return XS.costume.construction(s, { top: '#b83a2a', bottom: '#b83a2a', garment: 'none', hat: 'hardhat', hatColor: '#e8c21e' }); },
    forester: function (s) { return XS.costume.farmer(s, { top: '#4a6a3a', garment: 'hivis', garmentColor: HV, hat: 'none' }); },
    public: function (s) { var r = XS.rand(s * 3 + 5); return XS.costume[r.pick(['tourist', 'commuter', 'tourist', 'child', 'office'])](s); }
  };
  G.CO = CO;

  /* ---------------- coordinate kinds ---------------- */
  var KM = {
    w: function (x, y) { return [x, y]; },
    u: function (x, y) { return [x - S.state.A, y]; },
    s: function (x, y) { var st = S.state; return [x * cos(st.phi) - st.A, y]; },
    b: function (s, n) { return G.bw(s, n); },
    f: function (x, y) { return [x - S.state.Af, y]; },
    c: function (x, y) { var p = G.cabPos(), st = S.state; return [(p[0] + x) * cos(st.phi) - st.A, p[1] + y]; }
  };
  function W(p) { return KM[p[2] || 'w'](p[0], p[1]); }
  G.mapK = W;

  /* ---------------- G.mp: machine-aware story builder ---------------- */
  G.mp = function (spec) {
    var segs = [], cur = null, T = 0, U = 0, st = { carry: undefined, prop: undefined, note: undefined, facing: spec.facing || 1 };
    var B = {
      at: function (x, y, k, f) { cur = [x, y, k || 'w']; if (f) st.facing = f; return B; },
      note: function (n) { st.note = n; return B; },
      carry: function (c) { st.carry = c || undefined; return B; },
      prop: function (p) { st.prop = p; return B; },
      face: function (f) { st.facing = f; return B; },
      go: function (pts, o) {
        o = o || {}; if (o.note) st.note = o.note; var sp = o.speed || spec.speed || 1.3, list = [], i, tot = 0;
        if (typeof pts[0] === 'number') pts = [pts];
        for (i = 0; i < pts.length; i++) {
          var a = cur, b = [pts[i][0], pts[i][1], pts[i][2] || cur[2]], wa = W(a), wb = W(b), dx = wb[0] - wa[0], dy = wb[1] - wa[1], L = hyp(dx, dy);
          var ang = Math.atan2(abs(dy), abs(dx)) * 180 / Math.PI, pose = o.gait || (ang > 56 ? 'ladder' : ang > 12 ? 'stairs' : 'walk'), v = pose === 'ladder' ? 0.5 : pose === 'stairs' ? sp * 0.62 : sp;
          list.push({ a: a, b: b, L: L, d: Math.max(0.05, L / v), pose: pose }); tot += L / v; cur = b;
        }
        var scale = o.dur ? o.dur / Math.max(0.05, tot) : 1;
        list.forEach(function (q) { q.d *= scale; segs.push({ k: 'walk', a: q.a, b: q.b, t0: T, d: q.d, L: q.L, u0: U, pose: q.pose, note: st.note, carry: st.carry, prop: o.prop !== undefined ? o.prop : st.prop, facing: st.facing }); T += q.d; U += q.L; });
        return B;
      },
      pose: function (p, d, o) { o = o || {}; if (o.note) st.note = o.note; if (o.facing) st.facing = o.facing; segs.push({ k: 'hold', a: cur, t0: T, d: d, pose: p, note: st.note, carry: st.carry, prop: o.prop !== undefined ? o.prop : st.prop, facing: st.facing, u: o.u }); T += d; return B; },
      hide: function (d) { segs.push({ k: 'hide', a: cur, t0: T, d: d }); T += d; return B; },
      until: function (t, p, o) { return B.pose(p || 'stand', Math.max(0.01, t - T), o); },
      time: function () { return T; },
      done: function () {
        var loop = spec.loop || T, off = spec.offset || 0, cache = { t: -1, r: null };
        function ev(t) {
          if (cache.t === t) return cache.r; cache.t = t;
          var tau = spec.clock ? spec.clock(t, S) : ((t + off) % loop + loop) % loop, r;
          if (tau == null || tau < 0) { cache.r = { hidden: true, at: W(segs[0].a), pose: 'stand', facing: 1 }; return cache.r; }
          var i, sg = segs[segs.length - 1];
          for (i = 0; i < segs.length; i++) if (tau < segs[i].t0 + segs[i].d) { sg = segs[i]; break; }
          if (sg.k === 'walk') {
            var f = XS.clamp((tau - sg.t0) / sg.d, 0, 1), p, wa = W(sg.a), wb = W(sg.b);
            if (sg.a[2] === sg.b[2]) p = KM[sg.a[2]](sg.a[0] + (sg.b[0] - sg.a[0]) * f, sg.a[1] + (sg.b[1] - sg.a[1]) * f);
            else p = [wa[0] + (wb[0] - wa[0]) * f, wa[1] + (wb[1] - wa[1]) * f];
            var fc = abs(wb[0] - wa[0]) > 0.05 ? (wb[0] > wa[0] ? 1 : -1) : sg.facing;
            r = { at: p, pose: sg.pose, u: sg.u0 + sg.L * f, facing: fc, note: sg.note, carry: sg.carry, prop: sg.prop, hidden: false };
          } else if (sg.k === 'hide') r = { at: W(sg.a), pose: 'stand', hidden: true, facing: 1 };
          else r = { at: W(sg.a), pose: sg.pose, facing: sg.facing, note: sg.note, carry: sg.carry, prop: sg.prop, hidden: false, u: sg.u != null ? sg.u : undefined };
          if (spec.hiddenIf && spec.hiddenIf(t, tau)) r.hidden = true;
          cache.r = r; return r;
        }
        var o = { name: spec.name, role: spec.role, costume: spec.costume, note: spec.note, seed: spec.seed, z: spec.z, minPx: spec.minPx, scale: spec.scale,
          at: function (t) { return ev(t).at; },
          hidden: function (t) { return ev(t).hidden; },
          pose: function (t) { var r = ev(t), p = typeof r.pose === 'function' ? r.pose(t) : r.pose; return { pose: p, facing: r.facing, u: r.u, carry: r.carry, prop: r.prop, note: r.note }; } };
        if (spec.u) o.pose = (function (pf) { return function (t) { var r = pf(t); if (r.u == null) r.u = t * 0.9; return r; }; })(o.pose);
        return S.person(o);
      }
    };
    return B;
  };
  /* a person who stays put on the machine (kind k), optional pose function of t */
  function stay(o, x, y, k, pose, f) { return G.mp(o).at(x, y, k, f || o.facing || 1).pose(pose, 1e6).done(); }

  /* ---------------- shared route pieces (m: coordinates) ---------------- */
  var FL = { th: 15.12, deck: 20.05, room: 30.42, eh0: 36.62, eh1: 40.44, cab: 30.1, gal: 7.85, ring: 14.45, bri: 9.25, head: 48.05 };
  /* tower stair: zig-zag flights x -3 .. 0.5, landings every 3.3 m */
  function towerUp(y0, y1, x0) { var pts = [], y = y0, left = x0 !== -3; while (y < y1 - 0.1) { y = Math.min(y + 3.3, y1); pts.push([left ? -3 : 0.5, y, 's']); left = !left; } return pts; }
  function towerDown(y0, y1, x0) { var pts = [], y = y0, left = x0 !== -3; while (y > y1 + 0.1) { y = Math.max(y - 3.3, y1); pts.push([left ? -3 : 0.5, y, 's']); left = !left; } return pts; }
  var groundToDeck = [[27, 3.9, 'u'], [21, FL.gal, 'u'], [13.5, FL.ring, 'u'], [16.5, FL.ring, 'u'], [12.8, FL.deck, 's']];
  var deckToGround = [[16.5, FL.ring, 'u'], [13.5, FL.ring, 'u'], [21, FL.gal, 'u'], [27, 3.9, 'u'], [33, 0, 'u']];
  var deckToBoom = [[-11.5, FL.deck, 's'], [-8.6, 23.7, 's'], [0.6, 0.35, 'b']];
  var boomToDeck = [[-8.6, 23.7, 's'], [-11.5, FL.deck, 's']];

  G.FL = FL; G.towerUp = towerUp; G.towerDown = towerDown; G.boomToDeck = boomToDeck; G.deckToBoom = deckToBoom;
  var shiftT = function () { return S.actionRunning('shift') ? S.actionTime('shift') : -1; };

  /* ======================= DUTY CREW (5) and the relief crew of action A3 ======================= */
  var crew = [
    { key: 'op', name: 'Jens Bongartz', role: 'Excavator operator', costume: CO.staff(11), note: 'Driving the cut: one joystick slews and hoists the boom, the other crawls the machine. Eyes on the wheel.', pose: 'sit+type', at: [0.25, 0.05, 'c'], f: -1 },
    { key: 'fm', name: 'Heike Esser', role: 'Machine foreman', costume: CO.boss(12, { hairStyle: 'bun' }), note: 'Watching the belt mimic and the chute cameras; on the radio to the mine control room.', pose: 'sit+type', at: [-12.6, FL.cab, 's'], f: -1 },
    { key: 'lo', name: 'Murat Yilmaz', role: 'Loading operator', costume: CO.staff(13), note: 'Keeping the loading car centred under the bridge end and the stream centred on the bench belt.', pose: 'sit+type', at: [144.4, 6.62, 'w'], f: -1 }
  ];
  crew.forEach(function (c, i) {
    var hand = [96, 92, 84][i];
    G.mp({ name: c.name, role: c.role, costume: c.costume, note: c.note, hiddenIf: function (t) { var tt = shiftT(); return tt >= hand + 8 || (i === 0 && G.coffeeAway && G.coffeeAway(t)); } }).at(c.at[0], c.at[1], c.at[2], c.f).pose(c.pose, 1e6).done();
  });

  /* A3 relief crew: off the bus at (218, 0), up to their stations, hand over, stay until the action ends */
  var BUS = [80, 0, 'w'];
  function relief(spec, route, station, hand) {
    var b = G.mp({ name: spec.name, role: spec.role, costume: spec.costume, clock: function () { var tt = shiftT(); return tt >= 22 ? tt - 22 : null; } });
    b.at(BUS[0], 0, 'w', -1).note('Just off the crew bus with a rucksack and lunch bag').carry('bag').pose('strap', 4 + spec.k * 1.2).go(route, { dur: hand - 28 - 4 - spec.k * 1.2, note: 'Walking out to take over (walking shown faster than life)' })
      .carry(null).pose(spec.hpose || 'talk', 14, { note: spec.hnote, facing: -1 }).pose(station[3] || 'sit+type', 1e5, { note: spec.dnote, facing: station[4] || -1 });
    return b.done();
  }
  function outgoing(spec, from, route, H, appear) {
    appear = appear == null ? H + 8 : appear; var lead = H + 10 - appear;
    var b = G.mp({ name: spec.name, role: spec.role + ' (going off shift)', costume: spec.costume, clock: function () { var tt = shiftT(); return tt >= appear ? tt - appear : null; } });
    b.at(from[0], from[1], from[2], 1).pose(appear < H ? 'sit+drink' : 'talk', lead, { note: 'Handing over: what the machine did this shift, what to watch' }).go(route, { dur: 170 - H - 10, note: 'Off shift, walking back to the bus (shown faster than life)' }).pose('wave', 3).hide(100);
    return b.done();
  }
  var R1 = [[60, 0, 'w'], [33, 0, 'u']].concat(groundToDeck);
  var towerTo30 = [[0.5, FL.deck, 's']].concat(towerUp(FL.deck, 29.9, 0.5));
  relief({ k: 0, name: 'Tobias Krings', role: 'Excavator operator (relief)', costume: CO.staff(21), hnote: 'Standing beside the seat while the old operator finishes the sweep', dnote: 'Took the joysticks at the end of the sweep; the wheel never stopped.' },
    R1.concat(deckToBoom, [[44, 0.35, 'b'], [0.25, 0.05, 'c']]), [0.25, 0.05, 'c'], 96);
  relief({ k: 1, name: 'Sandra Pütz', role: 'Machine foreman (relief)', costume: CO.boss(22, { hairStyle: 'ponytail' }), hnote: 'Bent over the logbook with the outgoing foreman', dnote: 'Reading the shift log, then the belt mimic.' },
    R1.concat(towerTo30, [[-11.4, FL.cab, 's']]), [-12.6, FL.cab, 's'], 92);
  relief({ k: 2, name: 'Ali Demir', role: 'Loading operator (relief)', costume: CO.staff(23), hnote: 'Thumbs-up through the cab door', dnote: 'Settled in the loading-car cab.' },
    [[146.2, 0, 'w'], [146.2, 6.62, 'w'], [145.5, 6.62, 'w']], [144.4, 6.62, 'w'], 84);
  relief({ k: 3, name: 'Peter Lövenich', role: 'Shift electrician (relief)', costume: CO.elec(24), hnote: 'Swapping the bunch of keys for the switch rooms', dnote: 'Signing the electrical log in the crew room.', hpose: 'reach' },
    R1.concat(towerTo30, [[26.5, FL.room, 's']]), [26.5, FL.room, 's', 'stand'], 92);
  relief({ k: 4, name: 'Marco Schmitz', role: 'Shift fitter (relief)', costume: CO.fitter(25), hnote: 'Taking over the radio and the belt report', dnote: 'Pouring a first coffee before the belt round.', hpose: 'talk' },
    R1.concat(towerTo30, [[30.2, FL.room, 's']]), [30.2, FL.room, 's', 'drink'], 92);
  var backR1 = [[44, 0.35, 'b'], [0.6, 0.35, 'b']].concat(boomToDeck, [[12.8, FL.deck, 's']], deckToGround, [[60, 0, 'w'], [BUS[0], 0, 'w']]);
  var backTower = function (x) { return [[-3, 29.9, 's']].concat(towerDown(29.9, FL.deck, -3), [[12.8, FL.deck, 's']], deckToGround, [[60, 0, 'w'], [BUS[0], 0, 'w']]); };
  outgoing({ name: 'Jens Bongartz', role: 'Excavator operator', costume: crew[0].costume }, [-0.6, 0.05, 'c'], [[44, 0.35, 'b']].concat(backR1.slice(1)), 96);
  outgoing({ name: 'Heike Esser', role: 'Machine foreman', costume: crew[1].costume }, [-12.6, FL.cab, 's'], backTower(), 92);
  outgoing({ name: 'Murat Yilmaz', role: 'Loading operator', costume: crew[2].costume }, [144.4, 6.62, 'w'], [[146.2, 6.62, 'w'], [146.2, 0, 'w'], [BUS[0], 0, 'w']], 84);
  outgoing({ name: 'Uwe Hammes', role: 'Shift electrician', costume: CO.elec(26) }, [27.4, FL.room, 's'], [[0, 29.9, 's']].concat(backTower().slice(0)), 92, 40);
  outgoing({ name: 'Rolf Dahmen', role: 'Shift fitter', costume: CO.fitter(27) }, [29.2, FL.room, 's'], [[0, 29.9, 's']].concat(backTower().slice(0)), 92, 40);

  G.mp({ name: 'Jörg Esser', role: 'Hydraulic fitter', costume: CO.fitter(33, { hat: 'hardhat' }), note: 'On the step ladder under the substructure, checking a weeping hose on the steering hydraulics.' }).at(-16.35, 3.65, 'u', 1).pose('reach', 1e6).done();
  S.person({ name: 'Peter Lövenich', role: 'Dump surveyor', costume: CO.surveyor(660), at: [1812, -145], facing: -1, pose: 'photo', note: 'Checking the height of the new spoil tier against the plan with a GNSS rover.' });
  S.person({ name: 'Hanna Bröhl', role: 'Spreader attendant', costume: CO.staff(661), at: [1756, -145], facing: 1, pose: function (t) { return { pose: (t % 40) < 20 ? 'inspect' : 'phone', prop: undefined, note: (t % 40) < 20 ? 'Walking round the crawlers, checking the travel drives' : 'Radioing the spreader operator: tier is 1 m high on the left' }; } });
  /* ======================= STORIES on the machine ======================= */
  /* S3 the greaser's round (about 5 minutes) */
  G.mp({ name: 'Klaus Wirtz', role: 'Lubrication technician', costume: CO.fitter(31, { hat: 'hardhat' }), offset: 40 })
    .at(-5.2, FL.th, 's', -1).note('At the central grease station: topping up the pump reservoir').pose('pump', 8)
    .prop('tool').go([[-7.5, FL.th, 's'], [-11.5, FL.deck, 's']].concat(deckToBoom.slice(1)), { note: 'Grease gun and rag in hand, off to the pivot' })
    .pose('crouch+inspect', 8, { note: 'Greasing the boom pivot pin', facing: -1 })
    .go([[52, 0.35, 'b'], [53.5, 3.85, 'b'], [57.4, 3.85, 'b']], { note: 'Walking the boom walkway out to the wheel drive platform' })
    .pose('turn', 12, { note: 'Pumping grease at the drive-platform distributor: the lines run to the wheel bearing, he watches for fresh grease at the seal', facing: -1 })
    .go([[53.5, 3.85, 'b'], [52, 0.35, 'b'], [0.6, 0.35, 'b']].concat(boomToDeck, [[0.5, FL.deck, 's']], towerUp(FL.deck, 46.4, 0.5), [[-2, FL.head, 's']]), { note: 'Back along the boom and up the tower stair' })
    .pose('reach', 8, { note: 'Greasing the mast-foot hinges on the tower head', facing: -1 })
    .go([[0.5, 46.4, 's']].concat(towerDown(46.4, FL.deck, 0.5), [[12.8, FL.deck, 's'], [16.5, FL.ring, 'u'], [9.5, FL.ring, 'u']]), { note: 'Down to the ring gallery' })
    .pose('crouch+inspect', 10, { note: 'Checking the grease collar on the ball race and wiping it clean', facing: -1 })
    .go([[16.5, FL.ring, 'u'], [12.8, FL.deck, 's'], [-11.5, FL.deck, 's'], [-7.5, FL.th, 's'], [-5.2, FL.th, 's']], { note: 'Back to the grease station' })
    .pose('write', 10, { note: 'Ticking off the round on the lubrication chart', facing: -1 }).done();

  /* S4 electrician's inspection: E-house meter, down to the bench, reel car, culvert, kiosk, and back */
  G.mp({ name: 'Andreas Heinen', role: 'Shift electrician', costume: CO.elec(41), offset: 0 })
    .at(19.5, FL.eh0, 's', 1).note('Reading the 30 kV meters in the switch room').pose('inspect', 10, { prop: 'clipboard' })
    .go([[11, FL.eh0, 's'], [9.5, 36.5, 's'], [-3, 36.4, 's']].concat(towerDown(36.4, FL.deck, -3), [[12.8, FL.deck, 's']], deckToGround, [[54, 0, 'w']]), { note: 'Rounds: down the tower to the bench' })
    .pose('inspect', 10, { note: 'Checking the slip-ring housing on the cable reel car', facing: 1 })
    .go([[90, 0, 'w'], [128, 0, 'w']], { note: 'Following the trailing cable along its flags' })
    .pose('crouch+inspect', 5, { note: 'Looking into the culvert where the cable passes under the bench conveyor' })
    .go([[170, 0, 'w']]).pose('reach', 6, { note: 'Opening the kiosk door to read the feeder relay' }).pose('phone', 8, { note: 'Radioing the readings to the mine control room', prop: 'radio' })
    .go([[128, 0, 'w'], [60, 0, 'w'], [33, 0, 'u']].concat(groundToDeck, [[0.5, FL.deck, 's']], towerUp(FL.deck, 36.5, 0.5), [[9.5, 36.5, 's'], [19.5, FL.eh0, 's']]), { note: 'Walking back up to the E-house' }).done();

  /* S5 belt patrol and a seized idler (bridge walkway) */
  var S5 = G.mp({ name: 'Dirk Lambertz', role: 'Belt attendant (fitter)', costume: CO.fitter(51), offset: 10 })
    .at(2, FL.bri, 'u', 1).note('Walking the bridge belt, touching each idler with the back of his glove').go([[57, FL.bri, 'u']], { speed: 0.8 });
  var S5smoke = [S5.time(), 0];
  S5.pose('lookout', 3, { note: 'That idler is smoking: a seized bearing' }).pose('phone', 4, { note: 'Radioing the foreman', prop: 'radio' })
    .pose('kneel+hammer', 15, { note: 'Pulling the seized idler roller out of its frame' });
  S5smoke[1] = S5.time();
  S5.carry('pipe').go([[60, FL.bri, 'u']]).pose('reach', 3, { note: 'Fetching a spare roller from the rack on the handrail' }).go([[57, FL.bri, 'u']]).carry(null).pose('kneel+hammer', 8, { note: 'Dropping the new roller into the frame' })
    .go([[78, FL.bri, 'u'], [80, 7.75, 'w'], [131, 7.75, 'w']], { note: 'On over the telescopic joint and along the outer bridge' })
    .pose('wave', 4, { note: 'Waving to the loading operator' }).go([[80, 7.75, 'w'], [78, FL.bri, 'u'], [2, FL.bri, 'u']], { note: 'Walking back along the bridge' });
  var S5T = S5.time(); S5.done();
  S.emitter({ kind: 'wisp', strands: 2, wind: 0.5, spread: 0.08, at: function (t) { return [57.4 - S.state.A, 9.9]; }, on: function (t) { var tau = ((t + 10) % S5T); return tau > S5smoke[0] - 12 && tau < S5smoke[1]; }, rate: 2, life: 3, size: 0.05, vel: [0.1, 0.45], color: '#9a9a98', alpha: 0.6, minPx: 6, bbox: [40, 9, 80, 14] });   // thin wisp off the seized idler (r3 smoke puffs would hide the kneeling fitter)

  /* S13 the mast climber: up mast 1's ladder to the obstruction light, every 5 minutes */
  G.mp({ name: 'Nicole Faßbender', role: 'Electrician (day maintenance)', costume: CO.elec(61, { hairStyle: 'ponytail' }), loop: 300, offset: 120 })
    .at(-3.6, FL.head, 's', -1).note('Clipping onto the fall-arrest rail at the mast foot').pose('strap', 6)
    .go([[-13.6, 66.5, 's']], { gait: 'ladder', dur: 20, note: 'Climbing mast 1 (shown about four times faster than life)' }).pose('ladder', 6, { note: 'Resting on a mast platform', u: 0 })
    .go([[-25.8, 92.6, 's']], { gait: 'ladder', dur: 24 }).go([[-27, 94.2, 's']])
    .pose('reach', 12, { note: 'Changing the lamp in the red obstruction light, 96 m up' }).pose('lookout', 18, { note: 'Looking out over the pit to the cooling towers' })
    .go([[-25.8, 92.6, 's'], [-3.6, FL.head, 's']], { gait: 'ladder', dur: 40, note: 'Climbing down' }).pose('inspect', 150, { note: 'Checking the wind gauge on the tower head', facing: 1 }).done();

  /* ======================= on-duty machine people (fixed posts) ======================= */
  stay({ name: 'Bernd Kreutzer', role: 'Fitter', costume: CO.fitter(71), note: 'Listening to the wheel-gearbox bearings through a stethoscope rod held against the casing.' }, 59.5, 3.85, 'b', 'reach', -1);
  stay({ name: 'Lena Hilgers', role: 'Lubrication technician', costume: CO.fitter(72, { hairStyle: 'ponytail' }), note: 'Reading the oil temperatures on the gearbox cooler.' }, 54.9, 3.85, 'b', 'inspect', 1);
  stay({ name: 'Stefan Offermann', role: 'Fitter', costume: CO.fitter(73), note: 'Checking the belt-1 scraper through the inspection door of the transfer hood.' }, 4.6, FL.deck, 's', 'crouch+inspect', -1);
  stay({ name: 'Achim Röder', role: 'Fitter', costume: CO.fitter(74), note: 'Topping up the hydraulic power pack for the brakes and steering.' }, 8.3, FL.th, 's', 'inspect', 1);
  stay({ name: 'Frank Engels', role: 'Electrician', costume: CO.elec(75), note: 'Noting the readings at the 30 kV cable termination box.' }, 14.2, FL.gal, 'u', 'write', 1);
  stay({ name: 'Hans Peters', role: 'Fitter', costume: CO.fitter(76), note: 'Greasing the idler and checking the track tensioner of crawler C1.' }, -40.2, 0, 'u', 'reach', 1);
  stay({ name: 'Sabine Mertens', role: 'Electrician', costume: CO.elec(77, { hairStyle: 'bun' }), note: 'Reading the transformer oil temperature.' }, 16.6, FL.eh0, 's', 'inspect', 1);
  stay({ name: 'Thomas Jansen', role: 'Electrician', costume: CO.elec(78), note: 'Updating a drive parameter on the laptop at the desk.' }, 28.2, FL.eh1, 's', 'sit+type', -1);
  stay({ name: 'Lukas Breuer', role: 'Apprentice electrician', costume: CO.elec(79), note: 'Watching how the converter is set up and asking questions.' }, 26.6, FL.eh1, 's', 'listen', 1);
  stay({ name: 'Werner Kaulen', role: 'Fitter', costume: CO.fitter(80), note: 'Running a rag along the hoist rope as it comes off the drum, feeling for broken wires.' }, 46.8, FL.eh0, 's', 'inspect', -1);
  stay({ name: 'Georg Thelen', role: 'Fitter', costume: CO.fitter(81), note: 'Grinding the burr off a shackle pin.' }, 17.0, FL.room, 's', 'weld', 1);
  stay({ name: 'Ralf Nießen', role: 'Fitter', costume: CO.fitter(82), note: 'Sorting shackles and bolts at the workbench.' }, 13.2, FL.room, 's', 'inspect', -1);
  stay({ name: 'Karl-Heinz Jöris', role: 'Fitter (off duty)', costume: CO.fitter(83), note: 'Coffee break: on his second cup.' }, 28.7, FL.room, 's', 'sit+drink', -1);
  stay({ name: 'Jürgen Esser', role: 'Belt fitter', costume: CO.fitter(84), note: 'Shovelling spillage from the walkway back onto the bridge belt.' }, 30, FL.bri, 'u', 'shovel', -1);

  /* ======================= ON THE BENCH (world) ======================= */
  // person for scale at the foot of the crawlers, looking up
  S.person({ name: 'Paula Weber', role: 'Trainee surveyor', costume: CO.surveyor(90), at: function () { return [-6 - S.state.A, 0]; }, pose: 'pointUp', facing: -1, note: 'Standing at the foot of the crawlers for scale: the tracks alone are taller than she is.' });
  // cable handlers (S12): tending the trailing cable
  G.mp({ name: 'Volker Bündgen', role: 'Cable handler', costume: CO.staff(91), offset: 0 }).at(86, 0, 'w', 1).note('Lifting the trailing cable out of a rut with an insulated hook').pose('haul', 8, { prop: 'staff' }).go([[90, 0, 'w']], { speed: 0.5 }).pose('crouch', 6, { note: 'Setting a fallen flag tripod upright' })
    .pose('wave', 3, { note: 'Signalling the reel car' }).go([[86, 0, 'w']]).pose('stand', 20, { note: 'Watching the cable as the machine works' }).done();
  G.mp({ name: 'Ingo Kremer', role: 'Cable handler', costume: CO.staff(92), offset: 0 }).at(88, 0, 'w', -1).pose('haul', 8, { prop: 'staff', note: 'Walking the cable loop sideways with an insulated hook' }).go([[92, 0, 'w']], { speed: 0.5 }).pose('stand', 9).go([[88, 0, 'w']]).pose('talk', 20).done();
  // belt patrollers on the bench conveyor + pickup
  stay({ name: 'Emre Kaya', role: 'Belt patroller', costume: CO.staff(93), note: 'Walking the bench conveyor with a torch and an ear for squealing idlers.' }, 151.5, 0, 'w', 'inspect', -1);
  S.walker({ name: 'Hendrik Classen', role: 'Belt patroller', costume: CO.staff(94), route: [[150, 0], [160, 0]], mode: 'pingpong', speed: 0.8, stops: [{ i: 1, dur: 8, pose: 'crouch+inspect', note: 'Listening to an idler' }] });
  // kiosk: day electrician
  stay({ name: 'Martina Gehlen', role: 'Electrician (day maintenance)', costume: CO.elec(95), note: 'Testing the earth spike connection at the switch kiosk.' }, 177.8, 0, 'w', 'crouch+inspect', -1);
  // service area: drivers, lube truck, safety officer, photographer
  stay({ name: 'Günter Lenzen', role: 'Lube-truck driver', costume: CO.driver(96), note: 'Reeling out the grease hose for the next refill.' }, 194.5, 0, 'w', 'haul', 1);
  stay({ name: 'Robert Schäfer', role: 'Safety officer', costume: CO.boss(97), note: 'Watching the tape line: nobody steps inside the 25 m zone of the wheel.' }, 222.5, 0, 'w', 'guard', -1);
  stay({ name: 'Ute Kleinen', role: 'Mine photographer', costume: CO.staff(98, { hairStyle: 'bun' }), note: 'Photographing the wheel with a long lens for the mine newsletter.' }, 220.8, 0, 'w', 'photo', -1);
  G.mp({ name: 'Detlef Busch', role: 'Visitor-coach driver', costume: CO.driver(99), note: 'Leaning on the coach, waiting for the tour to finish.', hiddenIf: function (t) { var q = G.tourQ(t); return q < 16 || q > 556; } }).at(263.3, 0, 'w', 1).pose('lean', 1e6).done();
  stay({ name: 'Bernd Moll', role: 'Pickup driver', costume: CO.driver(102), note: 'Filling in the vehicle log.' }, 299.3, 0, 'w', 'write', 1);
  // tooth gang waiting by the lorry (S8); they walk in during action A4
  /* A4 tooth gang: 8 fitters wait by the lorry; during the stop three work on the scissor lift at the lowest buckets,
     two shuttle new teeth from the tracked carrier, the gang leader signals, one gauges lips, one minds the tool crate.
     Every 12 s (in step with the barring drive in sim.js, tau 48/60/72) everybody steps back while the wheel indexes. */
  var LIFTY = 2.62;
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (i) {
    // (the wheel is backed 22 m off the face for the stop, so its lowest bucket rests at about x -49 - Af, clear of the section; the lift stands beside it)
    var x0 = 266 + i * 0.95, role = ['leader', 'shuttle', 'lift', 'shuttle', 'gauge', 'lift', 'pin', 'crate'][i];
    var tx = { leader: -37.8, shuttle: i === 1 ? -39.2 : -40.6, lift: [0, 0, -45.1, 0, 0, -43.6][i], gauge: -52.2, pin: -47.4, crate: -42.0 }[role], back = -35.2 + (i % 4) * 0.75;
    var onLift = role === 'lift', wp = ['inspect', 'talk', 'listen', 'inspect', 'lean', 'talk', 'listen', 'stand'][i];
    var b = G.mp({ name: XS.name('german', 300 + i), role: i === 0 ? 'Fitter, tooth-change gang leader' : 'Fitter, tooth-change gang', costume: CO.fitter(110 + i), clock: function () { var tt = G.teethT(); return tt < 0 ? 0 : tt; } });
    b.at(x0, 0, 'w', -1).note(i % 2 ? 'Checking new teeth against the gauge' : 'Waiting by the lorry for the tooth change').pose(wp, 24)
      .go([[back, 0, 'f']], { dur: 10, note: 'Walking in to the wheel once it is locked out (shown fast)' });
    function goIn() { if (onLift) b.go([[-46.1, 0, 'f'], [tx, LIFTY, 'f']], { dur: 2.2 }); else b.go([[tx, 0, 'f']], { dur: 1.4 }); }
    function goOut() { if (onLift) b.go([[-46.1, 0, 'f'], [back, 0, 'f']], { dur: 1.8 }); else b.go([[back, 0, 'f']], { dur: 1.4 }); }
    goIn();
    [48, 60, 72, 84].forEach(function (T, k) {
      var work = { leader: 'point', shuttle: 'walk', lift: ['hammer', 'lever', 'reach'][(i + k) % 3], pin: ['lever', 'hammer', 'crouch'][k % 3], gauge: 'inspect', crate: 'crouch' }[role];
      var nt = { leader: 'Calling the next bucket and watching the stand-back line', shuttle: 'Carrying a new tooth from the carrier to the lift', gauge: 'Holding the template against the bucket lip to check the wear', crate: 'Handing out wedges and drift pins from the tool crate',
        pin: ['Prising spilt soil out of the next bucket with a bar', 'Driving a stuck drift pin out of a tooth adapter', 'Collecting the worn teeth into a skip'][k % 3],
        lift: { hammer: 'Knocking out the locking wedge with a sledgehammer', lever: 'Levering the worn tooth out with a bar', reach: 'Offering up a new tooth and driving the wedge home' }[work] }[role];
      if (role === 'shuttle') { var t0 = b.time(); while (b.time() < T - 6) { b.carry('box').go([[-42.6, 0, 'f']], { note: nt }).pose('reach', 1.2, { note: 'Passing the tooth up to the lift' }).carry(null).go([[tx, 0, 'f']]).pose('crouch', 1.2, { note: 'Picking up the next tooth from the pallet' }); } b.until(T - 2, 'stand'); }
      else b.until(T - 2, work, { note: nt, facing: role === 'crate' ? 1 : -1 });
      if (k < 3) { goOut(); b.until(T + 2, 'stand', { note: 'Stepped back behind the painted line while the barring drive indexes the wheel 60 degrees', facing: -1 }); goIn(); }
    });
    if (onLift) b.go([[-46.1, 0, 'f']], { dur: 2 });
    b.go([[x0, 0, 'w']], { dur: 16, note: 'Tools out, head count done; walking back to the lorry' }).pose(wp, 1e5);
    b.done();
  });

  /* S6 visitors' tour: 24 visitors + 2 guides in the pen (226..250). Every 10 minutes the coach leaves with one group
     and brings the next: they file off at the door (x 252), walk to the tape, and file back at the end. */
  var TQ = function (t) { return ((t + 60) % 600 + 600) % 600; }; G.tourQ = TQ;
  function visitor(o, x, k, pose, facing) {
    var d = Math.abs(x - 252) / 1.1, a0 = 14 + k * 0.7, a1 = a0 + d, b0 = 528 + k * 0.6, b1 = b0 + d, dir = x < 252 ? -1 : 1;
    o.at = function (t) { var q = TQ(t); if (q > a0 && q < a1) return [252 + (x - 252) * (q - a0) / d, o._y || 0]; if (q > b0 && q < b1) return [x + (252 - x) * (q - b0) / d, o._y || 0]; return [x, o._y || 0]; };
    o.hidden = function (t) { var q = TQ(t); return q < a0 || q > b1; };
    var base = o.pose;
    o.pose = function (t) { var q = TQ(t); if (q > a0 && q < a1) return { pose: 'walk', u: (q - a0) * 1.1, facing: dir, note: 'Walking from the coach to the visitors\' tape' }; if (q > b0 && q < b1) return { pose: 'walk', u: (q - b0) * 1.1, facing: -dir, note: 'Tour over: back to the coach' };
      var r = typeof base === 'function' ? base(t) : { pose: base }; if (r.facing == null) r.facing = facing; return r; };
    if (o._ride) o.pose = (function (pf) { return function (t) { var r = pf(t); r.pose = 'ride'; return r; }; })(o.pose);
    return S.person(o);
  }
  visitor({ name: 'Monika Ohlert', role: 'Tour guide', costume: CO.boss(130, { hairStyle: 'bun' }), note: function (t) { return (t % 60) < 20 ? 'Pointing up at the wheel: 21.6 m across, taller than a six-storey house.' : 'Holding up a bucket tooth for scale.'; },
    pose: function (t) { return { pose: (t % 60) < 20 ? 'pointUp' : 'carryStand' }; } }, 228.2, 0, null, -1);
  G.mp({ name: 'Rainer Schulte', role: 'Tour guide', costume: CO.boss(131), note: 'Counting heads', loop: 90, hiddenIf: function (t) { var q = TQ(t); return q < 36 || q > 534; } }).at(250, 0, 'w', -1).pose('point', 6, { note: 'Counting heads: twenty-four' }).go([[244, 0, 'w']], { speed: 0.7 }).pose('talk', 20, { note: 'Answering questions about the 12 crawlers' })
    .go([[236, 0, 'w']]).pose('point', 10).go([[250, 0, 'w']]).pose('listen', 30).done();
  var VP = ['photo', 'pointUp', 'listen', 'photo', 'talk', 'listen', 'clap', 'photo', 'point', 'listen', 'talk', 'listen', 'photo', 'wave', 'stand', 'listen', 'lookout', 'listen', 'talk', 'drink', 'listen', 'stand'];
  VP.forEach(function (p, k) { var x = 229.6 + k * 0.93 + XS.hash(k, 9) * 0.4; visitor({ name: XS.name('german', 400 + k), role: 'Visitor', costume: CO.visitor(400 + k), pose: p, note: ['Photographing the wheel', 'Trying to count the buckets', 'Listening to the guide', 'Asking how much it weighs'][k % 4] }, x, k + 1, p, XS.hash(k, 3) > 0.3 ? -1 : 1); });
  var mia = { name: 'Mia', role: 'Visitor (age 6)', costume: XS.costume.child(450, { garment: 'hivis', garmentColor: '#e8d21e', hat: 'hardhat', hatColor: '#c8322c' }), pose: 'ride', scale: 0.62, note: 'On her dad\'s shoulders, waving at the excavator operator.' }; mia._y = 1.32; mia._ride = 1;
  visitor(mia, 241.0, 12, 'ride', -1);
  visitor({ name: 'Jan', role: 'Visitor', costume: CO.visitor(451), pose: 'carryStand', note: 'Carrying his daughter on his shoulders.' }, 241.1, 12, 'carryStand', -1);
  G.mp({ name: 'Herbert Lammertz', role: 'Visitor', costume: CO.visitor(452), loop: 70, hiddenIf: function (t) { var q = TQ(t); return q < 38 || q > 532; } }).at(226.4, 0, 'w', -1).pose('listen', 20, { note: 'Listening to the guide' }).go([[214.4, 0, 'w']], { speed: 0.75, note: 'Pacing out a crawler length along the tape: 15 m is 20 paces' }).pose('point', 5, { note: 'Twenty paces, and that is one crawler!' }).go([[226.4, 0, 'w']]).pose('talk', 20).done();

  // well W3 pump swap (S11): crane truck at 319; crew of 5

  // dozer & plant operators (inside vehicles are implied); bench 1 crew, surveyors (S7), geologist (S14)
  G.mp({ name: 'Bettina Classen', role: 'Surveyor', costume: CO.surveyor(150), loop: 200 }).at(-129.6, 44, 'w', -1).pose('photo', 30, { note: 'Sighting the prism through the total station' }).pose('write', 12, { note: 'Noting the reading' })
    .pose('pointUp', 40, { note: 'Watching the survey drone fly its pattern over the face' }).pose('write', 18).go([[-123, 44, 'w']]).pose('inspect', 100).done();
  G.mp({ name: 'Moritz Becker', role: 'Survey assistant', costume: CO.surveyor(151), loop: 200 }).at(-118, 44, 'w', -1).pose('stand', 30, { prop: 'staff', note: 'Holding the prism pole plumb on the berm' }).go([[-111.5, 44, 'w']], { speed: 0.6 }).pose('stand', 30, { prop: 'staff' })
    .go([[-118, 44, 'w']]).pose('stand', 120, { prop: 'staff' }).done();
  stay({ name: 'Lisa Krüger', role: 'Surveyor (drone pilot)', costume: CO.surveyor(152), note: 'Flying the survey drone over the face with a hand controller.' }, -133, 44, 'w', 'phone', 1);
  stay({ name: 'Ole Brandt', role: 'Surveyor', costume: CO.surveyor(153), note: 'Checking the berm height with a levelling staff.' }, -110.5, 44, 'w', 'inspect', -1);
  G.mp({ name: 'Dr. Katrin Vogt', role: 'Mine geologist', costume: CO.boss(160, { hairStyle: 'ponytail' }), loop: 160 }).at(-343.5, 44, 'w', 1).pose('kneel+hammer', 20, { note: 'Tapping the Reuver clay with a geologist\'s hammer' }).pose('crouch+inspect', 14, { note: 'Splitting a slab: a fossil leaf impression!' })
    .pose('talk', 10, { note: 'Showing the leaf to her assistant' }).pose('write', 16, { note: 'Bagging and labelling the sample' }).pose('photo', 12, { note: 'Photographing it with a scale card' }).pose('inspect', 88).done();
  stay({ name: 'Jonas Esser', role: 'Geology assistant', costume: CO.staff(161), note: 'Holding the sample bags and the scale card.' }, -341.0, 44, 'w', 'listen', -1);
  [[-292.8, 'Belt patroller', 'inspect', 1], [-287.6, 'Belt fitter', 'kneel+hammer', -1], [-299.4, 'Shifting-crawler operator', 'stand', 1], [-229.2, 'Grader driver (refuelling from the bowser)', 'press', 1], [-250.6, 'Well attendant', 'inspect', 1], [-112.6, 'Berm checker', 'lookout', -1]].forEach(function (b, k) {
    stay({ name: XS.name('german', 500 + k), role: b[1], costume: CO.staff(500 + k), note: b[1] + ' on bench 1.' }, b[0], 44, 'w', b[2], b[3]);
  });

  // rim viewpoint public (12), farmer + planters (7)
  var RP = ['lookout', 'photo', 'point', 'listen', 'lean', 'talk', 'drink', 'read', 'lookout', 'talk', 'photo'];
  RP.forEach(function (p, k) { S.person({ name: XS.name('german', 600 + k), role: k < 2 ? 'Cyclist' : k < 6 ? 'Day-tripper' : 'Pensioner', costume: CO.public(600 + k), at: [-420.4 + k * 1.2, 93.25], pose: p, facing: k % 3 === 2 ? -1 : 1, note: 'At the public viewpoint, looking down into the pit.' }); });
  S.person({ name: 'Bello', role: 'Dog', critter: 'dog', at: [-407.6, 93.25], facing: 1, note: 'Not interested in excavators.' });
  [[-444.3, 98], [-446.8, 96.46], [-441.2, 98], [-437.4, 96.63], [-430.4, 92]].forEach(function (p, k) { S.person({ name: XS.name('german', 650 + k), role: 'Forester (planting the bund)', costume: CO.forester(650 + k), at: p, pose: k % 2 ? 'shovel' : 'kneel', facing: k % 2 ? 1 : -1, note: 'Planting young oaks and hornbeams on the noise bund.' }); });
  S.person({ name: 'Hubert Görtz', role: 'Farmer', costume: XS.costume.farmer(660), at: [-490.5, 92.4], pose: 'inspect', facing: 1, note: 'Checking the sugar beet before the lifting starts next month.' });

  // lower benches, coal and dump (tiny figures)
  [[446, -42, 'Belt patroller'], [452, -42, 'Belt patroller'], [826, -136, 'Pump attendant'], [1066, -250, 'Coal sampler'], [1072, -250, 'Coal sampler'], [1105, -250, 'Belt patroller'], [1239.5, -299.2, 'Pump-barge attendant'], [660, -88, 'Belt fitter'], [980, -190, 'Belt patroller'], [503, -42, 'Well attendant'],
   [1690, -145, 'Spreader crew', 'kneel+hammer', 'Knocking a track-pad pin home on the counterweight crawler'], [1712, -145, 'Spreader crew', 'phone', 'Radioing the dozer: the new tier is a metre high on the left'],
   [1760, -145, 'Spreader crew', 'reach', 'Checking the tension of a crawler track'], [1648, -145, 'Dump dozer driver (on his break)', 'write', 'Filling in the dozer logbook during his break'], [1735, -145, 'Spreader crew', 'shovel', 'Shovelling spilt spoil off the crawler frame'],
   [1772, -145, 'Belt fitter', 'crouch+inspect', 'Checking the idlers under the receiving belt']].forEach(function (b, k) {
    S.person({ name: XS.name('german', 700 + k), role: b[2], costume: CO.staff(700 + k), at: [b[0], b[1]], pose: b[3] || ['inspect', 'walk', 'stand', 'crouch+inspect', 'write'][k % 5], u: 0, facing: k % 2 ? 1 : -1, note: b[4] || (b[2] + ' in the lower part of the pit.') });
  });
});
XS.part('bagger', function (S) {
  var G = XS.sc_bagger;
  /* A2 crawler watcher: walks beside crawler group C with a radio while the machine travels */
  S.person({ name: 'Bernd Schiffer', role: 'Crawler watcher', costume: G.CO.staff(170), seed: 170,
    at: function () { return [-30.5 - S.state.A, 0]; },
    hidden: function () { return !(S.state.mode === 'crawl' && S.actionRunning('crawl')); },
    pose: function (t) { var moving = Math.abs(S.state.A - S.state.tgtA) > 0.05 && S.actionTime('crawl') > 12; return { pose: moving ? 'walk' : 'phone', u: -S.state.A * 1.0, facing: S.state.tgtA < S.state.A ? -1 : 1, prop: 'radio', note: moving ? 'Walking beside crawler group C, watching the tracks and the planum' : 'Radioing the operator: all clear around the crawlers' }; } });
});
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C;
  /* S7 survey drone: lifts off from its case at (-134, 44), flies a lawn-mower pattern over the face, lands (in step with the surveyors' 200 s loop) */
  var R = [[-134, 44.4], [-134, 52], [-110, 70]], i; for (i = 0; i < 4; i++) { var y = 70 - i * 6; R.push([-110 + (i % 2) * 0, y], [-62, y], [-62, y - 3], [-110, y - 3]); } R.push([-134, 52], [-134, 44.4]);
  var LEN = XS.pathLen(R), out = [0, 0];
  S.mid({ z: 45, name: 'survey drone', bbox: [-140, 43, -55, 74], minPx: 3 }, function (g, t) {
    var tau = t % 200; if (tau < 42 || tau > 84) return; var u = XS.clamp((tau - 42) / 42, 0, 1), p = XS.along(R, u * LEN, out), x = p[0], y = p[1], s = 0.25;
    g.rect(x - s, y - 0.05, 2 * s, 0.1, { fill: '#2b2d33', stroke: C.ink, lw: 'hair' }); g.rect(x - 0.08, y - 0.12, 0.16, 0.08, { fill: '#e8c21e' });
    var w = Math.abs(Math.sin(t * 40)) * 0.18 + 0.04; g.line(x - s - w, y + 0.09, x - s + w, y + 0.09, { stroke: C.ink, lw: 'hair' }); g.line(x + s - w, y + 0.09, x + s + w, y + 0.09, { stroke: C.ink, lw: 'hair' });
  });
});
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, C = G.C, INK = C.ink;
  /* wildlife (LOD): kestrel on the mast-1 head rail, magpie nest in a lower-chord node of the boom, skylarks over the fields, crows behind the tractor */
  S.mid({ z: 44, name: 'kestrel', bbox: [-60, 85, 30, 100], minPx: 10 }, function (g, t) {
    var p = G.sw(-26.5, 95.16), x = p[0], y = p[1], h = (t % 7) < 0.6 ? 0.03 : 0;   // perched on the head-platform rail, facing the face
    g.push().translate(x, y).scale(1.2, 1.2).translate(-x, -y);   // 0.4 m from tail to crown (a kestrel is 31-37 cm long)
    g.poly([x + 0.02, y + 0.05, x + 0.09, y - 0.16, x + 0.15, y - 0.15, x + 0.1, y + 0.06], { fill: '#8a5a32', stroke: INK, lw: 'hair' });          // tail
    g.ellipse(x - 0.02, y + 0.17, 0.085, 0.15, { fill: '#c0703a', stroke: INK, lw: 'hair' }, 0.25);                                                   // body
    g.ellipse(x + 0.02, y + 0.15, 0.06, 0.12, { fill: '#8a4a26' }, 0.35); if (g.px > 25) g.dots([x - 0.05, y + 0.2, x - 0.02, y + 0.12, x - 0.06, y + 0.1], 0.012, { fill: '#3a2414' });   // folded wing, spots
    g.circle(x - 0.06 - h, y + 0.33, 0.06, { fill: '#8f969c', stroke: INK, lw: 'hair' }); g.poly([x - 0.11 - h, y + 0.34, x - 0.16 - h, y + 0.31, x - 0.11 - h, y + 0.3], { fill: '#e8c21e' });
    g.line(x - 0.02, y + 0.03, x - 0.02, y, { stroke: '#e8c21e', lw: 'hair' }); g.line(x + 0.02, y + 0.03, x + 0.02, y, { stroke: '#e8c21e', lw: 'hair' });
    g.pop();
  });
  S.mid({ z: 23, name: 'magpie nest', bbox: [-70, 10, 20, 35], minPx: 12 }, function (g, t) {
    var p = G.bw(30, -2.55), x = p[0], y = p[1], c = g.ctx, i; g.ellipse(x, y + 0.25, 0.45, 0.28, { fill: '#5a4430', stroke: INK, lw: 'hair' });
    if (g.px > 25) { c.beginPath(); for (i = 0; i < 9; i++) { var a = i * 0.7; c.moveTo(x - 0.5 + 0.1 * i, y + 0.1 + 0.05 * (i % 3)); c.lineTo(x - 0.3 + 0.1 * i, y + 0.45 - 0.04 * (i % 2)); } g.paint({ stroke: '#3a2a1c', lw: 'hair' }); }
    if ((t % 40) < 25) { var bx = x + 0.35; g.ellipse(bx, y + 0.62, 0.16, 0.08, { fill: '#1c2026' }); g.poly([bx - 0.12, y + 0.62, bx - 0.42, y + 0.7, bx - 0.4, y + 0.64], { fill: '#1c2026' }); g.ellipse(bx + 0.02, y + 0.6, 0.08, 0.04, { fill: '#f4f2ea' }); g.circle(bx + 0.16, y + 0.68, 0.06, { fill: '#1c2026' }); }
  });
  S.flock({ kind: 'bird', n: 3, area: [-505, 100, -440, 118], size: 0.35, minPx: 5, color: '#6a5a40' });
  S.flock({ kind: 'bird', n: 4, area: [-495, 93, -478, 98], size: 0.5, minPx: 5, color: '#1c2026', speed: 2 });
});
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, FL = G.FL;
  /* S9 the operator's coffee (every 10 minutes, never during the shift change): a fitter walks out and stands in,
     the operator walks the boom, the tower stair and the counterweight boom to the crew room and carries the mug back. */
  var LOOP = 600, OFF = 360, Ta = 0, Tr = 0;   // first coffee run starts at t = 240 s, so the operator is in his seat when the scene opens
  function clk(t) { if (S.actionRunning('shift')) return null; var tau = ((t + OFF) % LOOP); return tau; }
  var walkOut = [[-11.5, FL.deck, 's']].concat(G.deckToBoom.slice(1), [[44, 0.35, 'b'], [0.9, 0.05, 'c']]);
  var si = G.mp({ name: 'Ingrid Lennartz', role: 'Fitter (standing in for the operator)', costume: G.CO.fitter(180, { hairStyle: 'bun' }), clock: function (t) { var x = clk(t); return x == null || x > Tr + 60 ? null : x; } });
  si.at(-5, FL.deck, 's', -1).pose('stand', 1).note('Walking out along the boom to stand in at the wheel').go(walkOut);
  Ta = si.time();
  si.pose('talk', 4, { note: 'Taking over the joysticks for ten minutes' }).go([[0.25, 0.05, 'c']], { dur: 1 });
  var op = G.mp({ name: 'Jens Bongartz', role: 'Excavator operator (coffee break)', costume: G.CO.staff(11), clock: function (t) { var x = clk(t); return x == null || x < Ta + 4 ? null : x - Ta - 4; } });
  op.at(0.25, 0.05, 'c', 1).note('Coffee break: off along the boom walkway').go([[44, 0.35, 'b'], [0.6, 0.35, 'b']].concat(G.boomToDeck, [[0.5, FL.deck, 's']], G.towerUp(FL.deck, 29.9, 0.5), [[30.6, FL.room, 's']]))
    .pose('reach', 10, { note: 'Pouring a coffee from the machine in the crew room', facing: 1 }).prop('mug').pose('drink', 10, { note: 'Looking out of the crew-room window at the face', facing: -1 })
    .go([[-3, 29.9, 's']].concat(G.towerDown(29.9, FL.deck, -3), [[-11.5, FL.deck, 's']], G.deckToBoom.slice(1), [[44, 0.35, 'b'], [0.9, 0.05, 'c']]), { note: 'Carrying the mug all the way back to the wheel cab' });
  Tr = Ta + 4 + op.time();
  op.pose('talk', 3, { note: 'Back in the cab: anything happen?', facing: -1 }).go([[0.25, 0.05, 'c']], { dur: 1 }).pose('sit+drink', 30, { note: 'Back in the seat with his coffee', facing: -1 });
  var Te = Ta + 4 + op.time(); op.done();
  si.until(Tr, 'sit+type', { note: 'Steering the cut while the operator fetches a coffee', facing: -1 }).pose('talk', 3, { note: 'Handing the joysticks back' })
    .go([[44, 0.35, 'b'], [0.6, 0.35, 'b']].concat(G.boomToDeck, [[-5, FL.deck, 's']]), { note: 'Walking back to the deck' }).hide(1);
  si.done();
  G.coffeeAway = function (t) { var x = clk(t); return x != null && x >= Ta + 4 && x < Te; };
});
