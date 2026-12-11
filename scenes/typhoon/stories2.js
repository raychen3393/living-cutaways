/* TYPHOON part — round-2 stories (dossier §5.3): S2 bread run (plate B-B), S4 sauna circuit, S6 watch relief at the
   planes, S7 cut finger, S11 engine-room round, S12 canary care and the letter home.  (S8 torpedo drill is the
   drill(t) cycle in z-bow.js; S10 film night is the B-B mess phase in plates.js.)  Walking ~1.2 m/s, ladders 0.5 m/s.
   Watertight doors: an actor pauses with 'turn' at every bulkhead door he passes. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, cs = T.cos, D1 = T.D1, D2 = T.D2, D3 = T.D3, CU = T.CU, CL = T.CL, L = T.LAD, BY = T.BBY;
  var hair = function (c) { return { fill: c, stroke: INK, lw: 'hair' }; };

  /* ---------------- S7 — cut finger (240 s): galley -> wardroom -> sick bay -> back, bandaged ---------------- */
  S.back({ z: -29, name: 'sick-bay stool', bbox: [68.6, 5.1, 69.2, 5.6] }, function (g) { K.chair(g, 68.9, D2, { type: 'stool', color: '#d9dcd6' }); });
  S.story({ name: 'S7 cut finger', loop: 240,
    actors: { cook: { name: 'Matros Gainullin', role: 'Galley hand', costume: cs.cook(141) }, doc: { name: 'Major med. sl. Kravets', role: "Ship's doctor", costume: cs.doc(123) } },
    script: function (a) {
      a.cook.at(83.0, D2, -1).note('Chopping cabbage and beetroot for 160 men').pose('hammer', 70, { prop: 'tool' }).prop(undefined)
        .pose('stand', 2, { note: 'Ouch — a nicked finger. The chef waves him off to the doctor' })
        .walkTo(69.4, D2, { note: 'Finger held up, a muttered apology to the officers at dinner' })
        .wait(1, 'stand').walkTo(68.9, D2, { facing: 1 }).face(1).pose('sit+reach', 28, { note: 'Cut cleaned with spirit and bandaged. A scar to show at home' })
        .walkTo(83.0, D2, { note: 'Back to the galley with a white bandage, held up like a trophy' }).face(-1)
        .until(240, 'stir', { note: 'Light duty now: the chef gives him the stirring' });
      var arrive = 70 + 2 + (83.0 - 68.9) / 1.3 + 1.5;
      a.doc.at(69.55, D2, -1).until(arrive, 'read', { note: 'Reading a medical journal between patients' })
        .pose('inspect', 10, { note: 'Cleaning the cut' }).pose('reach', 14, { note: 'Bandaging the finger; a note in the medical log' })
        .pose('write', 6, { note: 'Entering it in the medical log' }).until(240, 'read', { note: 'Back to his journal' });
    } });

  /* ---------------- S11 — engine-room round (120 s), replaces the round-1 pacing walker ---------------- */
  S.story({ name: 'S11 engine-room round', loop: 120,
    actors: { m: { name: 'Michman Kolesnik', role: 'Turbine watch', costume: cs.mich(203) } },
    script: function (a) {
      a.m.at(118.0, D1, -1).note('Starting his hourly round').pose('write', 4, { prop: 'clipboard' }).prop(undefined)
        .walkTo([[114.0, D1], [114.0, D2]], { note: 'Down ladder 114 to the turbine raft' })
        .walkTo(116.3, D2).pose('reach', 2.5, { note: 'Oil-can squirt on the HP turbine bearing' })
        .walkTo(118.6, D2).pose('reach', 2.5, { note: 'LP turbine forward bearing: warm, not hot' })
        .walkTo(122.3, D2).pose('inspect', 4, { note: 'Hand on the gearbox casing, listening for a change in the whine' })
        .walkTo([[130.0, D2], [130.0, D3]], { note: 'Down ladder 130 to the condenser flat' })
        .walkTo(122.6, D3).pose('crouch+inspect', 4, { note: 'Hot-well sight glass: condensate level steady' })
        .walkTo(126.0, D3).pose('inspect', 3, { note: 'Feed pump: pressure and gland leak-off' })
        .walkTo([[130.0, D3], [130.0, D1]], { note: 'Up to the turbogenerator flat' })
        .walkTo(128.4, D1).pose('inspect', 4, { note: 'Turbogenerator No. 1: volts, amps, bearing temperature' })
        .walkTo(118.0, D1).pose('write', 6, { prop: 'clipboard', note: 'Writing the round into the log' }).until(120, 'stand', { note: 'Back at the control station' });
    } });

  /* ---------------- S6 — watch relief at the planes (360 s = two watches, compressed) ----------------
     Two pairs of planesmen alternate: each pair climbs up through trunk T-B and the command-module ladder, stands
     behind the man it relieves for a handover, takes the seat; the relieved man goes down to the lounge. */
  var up = [[74.4, D1], [81.0, D1], [81.0, CL], [81.1, CL], [81.1, CU], [81.55, CU]];
  function relief(a, seat, rest, off, first) {
    var dn = up.slice().reverse();
    if (first) {   // sits at start, relieved at t=45+off, rests, returns for t=225+off
      a.at(seat, CU, -1).until(45 + off, 'sit+steer', { note: 'Flying the boat with an aircraft-style yoke: tiny movements, constantly' })
        .pose('talk', 4, { note: 'Handover: course, depth, trim, "the planes are yours"' })
        .walkTo(dn.slice(1).concat([[rest, D1]]), { note: 'Off watch: down to the lounge' }).face(-1)
        .until(200 + off, 'read', { note: 'Off watch: reading the boat\'s wall newspaper by the aquarium' })
        .walkTo([[81.0, D1]].concat(up.slice(2, 5)).concat([[seat + 0.55, CU]]), { note: 'Going on watch' }).face(-1)
        .until(221 + off, 'listen', { note: 'Standing behind the man he relieves, reading his instruments over his shoulder' })
        .walkTo(seat, CU).face(-1).until(360, 'sit+steer', { note: 'On watch' });
    } else {       // rests at start, comes up for t=45+off, sits until 225+off, then rests
      a.at(rest, D1, 1).until(14 + off, 'read', { note: 'Off watch, killing time before his watch' })
        .walkTo([[81.0, D1]].concat(up.slice(2, 5)).concat([[seat + 0.55, CU]]), { note: 'Going on watch' }).face(-1)
        .until(45 + off, 'listen', { note: 'Standing behind the man he relieves, reading his instruments over his shoulder' })
        .walkTo(seat, CU).face(-1).until(225 + off, 'sit+steer', { note: 'On watch: holding depth to half a metre' })
        .pose('talk', 4, { note: 'Handover to the next watch' })
        .walkTo(dn.slice(1).concat([[rest, D1]]), { note: 'Off watch: down to the lounge' }).face(1)
        .until(360, 'read', { note: 'Off watch' });
    }
  }
  S.story({ name: 'S6 watch relief', loop: 360,
    actors: { a1: { name: 'Michman Zhukov', role: 'Planesman (rudder)', costume: cs.mich(43) }, b1: { name: 'Michman Ryabov', role: 'Planesman (rudder)', costume: cs.mich(63) },
              a2: { name: 'Michman Osipov', role: 'Planesman (hydroplanes)', costume: cs.mich(44) }, b2: { name: 'Michman Tkach', role: 'Planesman (hydroplanes)', costume: cs.mich(64) } },
    script: function (a) {
      relief(a.a1, 77.75, 73.4, 0, true); relief(a.b1, 77.75, 74.0, 0, false);
      relief(a.a2, 78.45, 74.6, 9, true); relief(a.b2, 78.45, 75.2, 9, false);
    } });

  /* ---------------- S4 — sauna circuit (120 s) ---------------- */
  S.story({ name: 'S4 sauna circuit', loop: 120,
    actors: { m: { name: 'Starshina Ilyin', role: 'Off watch, sauna', costume: cs.bath(130) } },
    script: function (a) {
      a.m.at(85.75, D1, 1).note('Sauna time after a turbine watch').walkTo(87.0, D1).pose('reach', 3, { note: 'Hanging his red breathing canister on its hook — it never leaves his reach' })
        .walkTo(88.6, D1).pose('scrub', 5, { note: 'A quick shower first' })
        .walkTo(89.8, D1).pose('stand', 34, { note: 'In the steam: about 90 °C by the thermometer (approx)' })
        .walkTo(88.75, D1).until(58, 'stand', { note: 'Under the tip-bucket, waiting for it to fill…' }).pose('cheer', 2.5, { note: 'Brrr! Cold sea-water shower' })
        .walkTo(87.3, D1).face(-1).pose('drink', 30, { note: 'Tea from a glass in a metal holder, steam rising off his shoulders' })
        .walkTo(85.75, D1).until(120, 'stand', { note: 'Back to the gym side, pink and calm' });
    } });

  /* ---------------- S12 — canary care and the letter home (200 s) ---------------- */
  S.mid({ z: 58, name: 'canary flight', bbox: [72.8, 8.3, 76.6, 9.8], minPx: 14 }, function (g, t) {
    var k = t % 200; if (k < 40 || k > 48) return; var u = (k - 40) / 8, p = u < 0.5 ? u * 2 : 2 - u * 2, x = 75.9 - 2.5 * XS.smooth(p), y = 8.95 + 0.55 * Math.sin(p * Math.PI) + 0.04 * Math.sin(t * 30);
    K.bird(g, x, y, 0.14, { facing: u < 0.5 ? -1 : 1, phase: t * 6, color: '#f2d33a' });
  });
  S.story({ name: 'S12 letter home', loop: 200,
    actors: { m: { name: 'Michman Panteleev', role: 'Writing a letter home', costume: cs.mich(153, { hat: 'none' }) } },
    script: function (a) {
      a.m.at(89.5, D2, 1).until(140, 'sit+write', { note: 'Writing page six. Mail leaves the boat only when she comes home' })
        .pose('sit+reach', 4, { note: 'Folding the letter' }).pose('reach', 4, { note: 'Into the biscuit tin under his pillow with the others' })
        .pose('sit+read', 8, { note: 'A long look at the photograph of his wife and daughter' }).until(200, 'sit+write', { note: 'Starting the next letter' });
    } });

  /* ---------------- S2 — bread run (plate B-B, 120 s): bakery D2 -> ladder 71 -> crew mess D1 ---------------- */
  S.story({ name: 'S2 bread run', loop: 120,
    actors: { h: { name: 'Matros Shevchuk', role: "Baker's helper", costume: cs.cook(336) } },
    script: function (a) {
      a.h.at(68.6, BY + D2, 1).note('Racking eight loaves from the oven').pose('reach', 8).carry('basket', 'hands', '#c98a3e')
        .walkTo([[70.85, BY + D2], [70.85, BY + D1]], { note: 'Up ladder 71 with a basket of hot bread' })
        .walkTo(69.6, BY + D1).pose('hammer', 8, { prop: 'tool', note: 'Slicing bread at the counter' }).prop(undefined)
        .walkTo(72.0, BY + D1).pose('reach', 2, { note: 'Bread for table 1' }).walkTo(73.6, BY + D1).pose('reach', 2, { note: 'Table 2' })
        .walkTo(75.2, BY + D1).pose('reach', 2, { note: 'Table 3' }).walkTo(76.8, BY + D1).pose('reach', 2, { note: 'Table 4: the smell reaches the cabins through the ventilation' }).carry(null)
        .walkTo([[70.85, BY + D1], [70.85, BY + D2]], { note: 'Back down for the next batch' }).walkTo(68.6, BY + D2).until(120, 'reach', { note: 'Kneading the next batch' });
    } });
});
