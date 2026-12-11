/* BAGGER part: hotspots (dossier section 7, 72 pins) and zone captions.
   Pins on moving parts follow them: fb = boom-local b:(s, n), fs = superstructure m:, fu = substructure m:, fw = wheel centre + offset. */
XS.part('bagger', function (S) {
  var G = XS.sc_bagger, cos = Math.cos;
  function fb(s, n) { return function () { return G.bw(s, n); }; }
  function fs(x, y) { return function () { return G.sw(x, y); }; }
  function fu(x, y) { return function () { return G.uw(x, y); }; }
  function fw(dx, dy) { return function () { var w = G.bw(G.WS, G.WN); return [w[0] + dx * cos(S.state.phi), w[1] + dy]; }; }
  function fcab() { var p = G.cabPos(); return G.sw(p[0], p[1] + 3.2); }
  var H = [
    // ---- headline pins (no minPx) ----
    [fw(0, 0), 'Bucket wheel', 'The wheel is 21.6 m across, taller than a six-storey building, and carries 18 buckets. It turns only about three to four times a minute, but that still means a bucket empties roughly every second.', [['Diameter', '21.6 m'], ['Buckets', '18']], 0, 9],
    [fb(32, 3), 'Wheel boom', 'The lattice boom holds the wheel about 72 m out from the machine\'s centre. It is hinged at the tower and hangs from ropes, so the wheel can be raised and lowered through the face.', [['Max outreach', '72.2 m']], 0, 8],
    [fcab, 'Operator\'s cab', 'The excavator operator sits beside the wheel in a cab that hangs on a levelling linkage, so the floor stays flat as the boom rises and falls. From here one person steers the cut with two joysticks.', null, 0, 8],
    [[-28, 99], '96 metres', 'At 96 m this machine and its sister Bagger 288 are listed as the tallest land vehicles. The Statue of Liberty with its pedestal is 93 m.', [['Height', '96 m']], 0, 8, true],
    [fs(62, 30), 'Counterweight', 'A box of ballast at the end of the rear boom balances the wheel, the gearbox and the load of soil 72 m out on the other side.', null, 0, 7],
    [fs(22, 38.5), 'Transformers', 'The machine is all-electric and takes its power from the mine\'s grid through a cable. Transformers on board step the supply down for motors, drives and lighting.', [['External supply', '16.56 MW']], 0, 7],
    [fu(-23, 2), 'Twelve crawlers', 'The excavator stands on 12 crawler tracks arranged in three groups of four. On its sister machine each track is 3.8 m wide.', [['Crawlers', '12'], ['Track width (288)', '3.8 m']], 0, 8],
    [[40, 12], 'Connecting bridge', 'A conveyor bridge carries the spoil from under the excavator to the loading car. The maker gives 138.75 m from the machine\'s centre to the discharge pulley.', [['Centre to discharge', '138.75 m']], 0, 7],
    [[140, 5], 'Loading car', 'The loading car straddles the bench conveyor and runs on rails laid on the conveyor\'s sleepers, keeping pace as the excavator works along the face.', null, 0, 6],
    [[0, 52], '14 200 tonnes', 'The service weight of 14 200 t makes this the heaviest land vehicle in the record books, about 700 t heavier than Bagger 288.', [['Service weight', '14 200 t']], 0, 9],
    [[-104, 46], 'Cutting height', 'The maker gives a maximum cutting height of 51 m above the machine\'s level and 17 m below it. The face drawn here is 44 m high.', [['High cut', '51 m'], ['Deep cut', '17 m']], 0, 6],
    [[600, -240], 'Lignite seam', 'The brown coal formed from swamp forests between about 30 and 5 million years ago. At Hambach the seams reach up to 100 m thick; 70 m is drawn here.', [['Seam', 'up to 100 m']], 0, 6],
    [[1240, -296], 'Pit floor', 'Hambach reached 411 m below the pit edge, with its deepest point 299 m below sea level, the lowest man-made point in the state of North Rhine-Westphalia.', [['Depth', 'up to 411 m']], 0, 6],
    [[1740, -120], 'Spreader', 'The overburden travels by belt round the pit to a spreader, a machine with a long discharge boom that tips it in layers to refill the worked-out side.', null, 0, 5],
    [[1500, 150], 'Sophienhöhe', 'The hill on the horizon is man-made from the mine\'s first overburden. It stands about 200 m above the plain and has been planted with more than 10 million trees since 1978.', [['Height', 'about 200 m']], 0, 5],
    [[-415, 95], 'Viewpoint', 'From the rim the excavators look like toys. The pit is so wide that the machine in front of you may be more than a kilometre away.', null, 0, 5],
    // ---- machine detail ----
    [fw(-9, 5), 'Buckets', 'Each bucket has a nominal capacity of 6.6 m³ (maker\'s figure; you will often see 15 m³ quoted), about as much as a small skip. On machines like this the backs are often chain mesh, so that sticky clay falls out instead of caking.', [['Nominal volume', '6 600 l']], 10, 5],
    [fw(-10.6, -5), 'Teeth', 'Replaceable steel teeth along each bucket lip do the actual cutting and take the wear. They are held in pockets by wedges so a gang with sledgehammers can change them at the face.', null, 12, 5],
    [fw(-3, -8), 'Discharges per minute', 'The maker\'s data sheet gives 48.8 to 72.6 bucket discharges per minute. Divide by 18 buckets and you get the wheel speed: 2.7 to 4 revolutions per minute.', [['Discharges', '48.8–72.6 /min']], 12, 4],
    [fb(60, 4.6), 'Discharge chute', 'Past the top of the wheel the soil slides out of each bucket onto a fixed chute inside the wheel and down onto the boom conveyor. A stationary ring plate keeps it from falling out earlier.', null, 12, 4],
    [fb(64.2, 2.5), 'Wheel gearbox', 'Three electric motors feed one gearbox that slows them down to the wheel\'s few revolutions per minute. Fluid couplings between motors and gearbox slip if the wheel hits something it cannot cut.', [['Motors', '3 × 1 120–1 680 kW (type data)']], 12, 5],
    [fb(56, 6.5), 'Wheel motors', 'The maker lists three wheel motors of 1 120 to 1 680 kW each for this class of machine: up to about 5 MW just to turn the wheel.', null, 14, 4],
    [fb(22, 0.6), 'Boom conveyor', 'A rubber belt 3.2 m wide runs inside the boom and carries the spoil back to the centre of the machine. All belts on board are the same width.', [['Belt width', '3.2 m']], 8, 5],
    [fb(37, 0.9), 'Bucket rhythm', 'Look closely at the belt near the wheel: the load arrives as separate heaps, one per bucket, about a second apart. By the time it reaches the tower they have shaken into an even ribbon.', null, 12, 4],
    [fs(-8, 23), 'Boom pivot', 'The whole wheel boom swings up and down about this hinge pin. The counterweight boom behind the tower is fixed; only the wheel boom moves.', null, 10, 5],
    [fs(1, 25), 'Transfer hood', 'The boom conveyor throws its load into this hood on the machine\'s turning axis. Because the drop is exactly on the axis, the superstructure can slew to any angle without interrupting the flow.', null, 10, 5],
    [fs(0, 17), 'Central chute', 'The spoil falls about 13 m through the middle of the slewing bearing. Ledges inside catch a cushion of soil, so falling stones hit soil rather than steel.', null, 10, 5],
    [fs(-12, 31.5), 'Main control cabin', 'The machine foreman watches every belt, drive and chute from here and talks to the mine\'s control room by radio. The excavator needs only five people per shift.', [['Crew per shift', '5']], 8, 6],
    [fu(0, 14.6), 'Slewing bearing', 'The entire upper machine, thousands of tonnes of booms, masts and counterweight, rests on a ring of steel balls and turns on it like a crane. (The ring is drawn about 20 m across; the exact figure was not found.)', null, 10, 5],
    [fs(11.5, 16.5), 'Slew drives', 'Electric motors turn small pinions that walk around a large toothed ring, swinging the wheel sideways through the ground. The swing, not the forward travel, is what does the digging.', null, 12, 5],
    [fs(8, 18.4), 'Why it speeds up at the ends', 'As the boom swings away from straight ahead, each bite gets thinner. The controls speed the swing up toward the ends of the arc so the conveyor stays evenly loaded.', null, 14, 4],
    [fs(-5.6, 16.5), 'Central lubrication', 'Pumps push grease through small pipes to bearings all over the machine, from the ball race to the mast-head sheaves, so nobody has to climb 90 m with a grease gun every day.', null, 14, 4],
    [fs(-2.9, 18.8), 'Slip rings', 'Power and signals cross from the fixed base to the turning superstructure through a stack of sliding ring contacts, because a fixed cable would wind up and tear.', null, 16, 4],
    [fu(-6, 11), 'Substructure', 'A welded steel platform joins the three crawler groups and carries the slewing bearing. Resting on three points, it sits firmly even when the bench is not perfectly flat.', null, 8, 5],
    [fu(5, 1.2), 'Ground pressure', 'Spread over twelve wide tracks, 14 200 t presses on the ground with only about 17 N per cm², about the pressure of a car tyre on the road, which is why it can drive on sand.', [['Ground pressure', '≈ 17 N/cm²']], 10, 5],
    [fu(20, 2.4), 'Travel drives', 'Every crawler has its own electric motor. Top speed is 10 m per minute, 0.6 km/h; while working it creeps at a fraction of that.', [['Speed', '2–10 m/min']], 12, 4],
    [fu(-15, 6), 'Steering', 'To steer, the machine turns a whole crawler group against the others. The sister machine Bagger 288 needs a curve of about 50 m radius.', null, 12, 4],
    [fu(-14, 4.8), 'A gentle slope only', 'The sister machine can climb no more than about 1 in 18. Bulldozers and graders keep the bench smooth and level in front of it.', [['Max gradient (288)', '≈ 1 : 18']], 16, 3],
    [fs(0, 34), 'Tower', 'The central tower carries the hinges of both masts and transfers the pull of the boom ropes down into the turntable.', null, 6, 5],
    [fs(-17, 72), 'Front mast', 'The forward-leaning mast holds the pulley block from which the wheel boom hangs. Its tip is the highest point of the machine, 96 m above the ground.', [['Height', '96 m']], 5, 5],
    [function () { var tk = G.tackle(), st = S.state; return [((G.M1[0] + tk.t[0]) / 2) * cos(st.phi) - st.A, (G.M1[1] + tk.t[1]) / 2]; }, 'Boom suspension', 'Many turns of wire rope between the mast head and a travelling pulley block multiply the winch\'s pull, in the same way as a block and tackle on a sailing ship.', null, 6, 5],
    [fs(0, 88.5), 'Mast tie', 'The front mast leans toward the wheel, the back mast toward the counterweight; a pair of stays between their heads makes them pull against each other.', null, 6, 4],
    [fs(46, 58), 'Backstays', 'These stays carry the pull of the wheel boom down to the ballast at the end of the counterweight boom, so the forces balance across the turntable.', null, 6, 4],
    [fs(44, 41), 'Hoist winches', 'Electric winches reel the boom ropes in and out to raise or lower the wheel. Brakes hold the boom the instant the motors stop.', null, 8, 5],
    [fs(25, 42.4), 'Drive converters', 'Electronic converters control the speed of the slew, hoist and travel motors smoothly, so a 14 200 t machine can be positioned to within centimetres.', null, 10, 4],
    [fs(31, 38.8), 'Power demand', 'With everything running the machine needs 16.56 MW, as much as a town of several tens of thousands of people.', [['Demand', '16.56 MW']], 12, 4],
    [fs(18, 33.5), 'Workshop', 'Small repairs are done on board: there is a bench, welding gear and a stock of spare conveyor rollers, since each belt runs on hundreds of them.', null, 10, 4],
    [fs(28, 33.5), 'Crew room', 'The shift has a room with a table, kettle and lockers inside the counterweight boom. Shifts run round the clock; the machine stops only for maintenance and belt moves.', null, 10, 4],
    [fs(4, 31.5), '293', 'The mine numbers its machines. This one was ordered in 1991 and went into service on 7 July 1995 together with spreader 761.', [['In service', '7 July 1995']], 6, 5],
    [fs(-2, 40), 'Builder and type', 'The maker calls the type SRs 8000. Wikipedia names TAKRAF as the builder; the machine was earlier known as MAN TAKRAF RB293.', [['Type', 'SRs 8000']], 8, 4],
    [[70, 13.5], 'Telescopic joint', 'The bridge is in two parts that slide one inside the other. The excavator can therefore move several metres toward the face or back without the loading car moving.', null, 8, 5],
    [fu(76, 9.6), 'Belt-to-belt transfer', 'Where the inner bridge belt ends, the spoil drops onto a second belt in the outer bridge. However far the bridge is extended, the first belt always ends above the second.', null, 12, 4],
    [[139, 8.5], 'Loading hopper', 'The last belt on the machine pours into a hopper that centres the stream on the bench conveyor. Rubber-cushioned rollers underneath take the impact.', null, 10, 4],
    [[139, 2.2], 'Bench conveyor', 'This belt runs along the bench, at right angles to the picture, and joins the mine\'s network of conveyors. Overburden goes to the dump on the far side of the pit; coal goes to the bunker.', null, 8, 5],
    [[200, 30], '240 000 m³ a day', 'The machine is rated at 240 000 m³ of solid ground per day. That would cover a football pitch more than 30 m deep.', [['Daily output', '240 000 m³']], 3, 6],
    [[149, 12.5], '225 metres', 'From the tip of the wheel to the end of the bridge the machine measures 225 m, more than two football pitches end to end.', [['Length', '225 m'], ['Width (sister 288)', '46 m']], 3, 6],
    [[54, 9.5], 'Cable reel car', 'A motor-driven drum on its own crawlers pays out and reels in the supply cable as the excavator moves, keeping it from being dragged or run over.', null, 8, 5],
    [[95, 0.6], 'Trailing cable', 'The excavator is plugged in. A high-voltage cable as thick as an arm lies on the bench between the machine and the nearest switch kiosk; flags mark it for drivers.', null, 8, 4],
    [[171, 4], 'Switch kiosk', 'Skid-mounted switchgear stands beside the conveyor and is dragged along as the bench advances. Equipment of this size in the Rhenish mines is typically supplied at 30 kV.', null, 8, 4],
    [[236, 3], 'Visitors', 'Guided tours bring visitors down onto the benches. Everyone wears a helmet and vest and stays behind the tape, well outside the swing of the wheel.', null, 6, 4],
    // ---- the face and the ground ----
    [[-92, 31], 'Terrace cut', 'The face is too high to cut in one pass, so the wheel takes it in several terraces from the top down, each roughly half a wheel-diameter high.', null, 5, 5],
    [function () { return [-85 - S.state.Af, 15]; }, 'Sickle-shaped chips', 'Because the wheel swings in an arc while it turns, each bucket peels off a curved slice that is thickest straight ahead and thins out to the sides.', null, 10, 4],
    [[-150, 49], 'Reuver clay', 'Grey Pliocene clay a few million years old. Clay layers like this seal off the water-bearing sands from one another. Leaves and seeds are preserved in it.', null, 3, 4],
    [[-140, 20], 'Sands and gravels', 'Most of what Bagger 293 digs is not coal but the sand, gravel and clay above it, which the mine calls mixed soil. At Hambach about 6.2 m³ of overburden is moved for every tonne of coal.', [['Overburden : coal', '6.2 : 1']], 3, 5],
    [[-450, 70], 'Terrace gravels', 'Ice Age gravels laid down by the Rhine and Maas lie under the fertile loess of the plain. They are full of groundwater, which is why the mine must pump.', null, 2, 4],
    [[-470, 89], 'Loess', 'A few metres of wind-blown Ice Age silt make this one of Germany\'s most fertile farm soils. The mine strips it separately and spreads it again on the reclaimed land.', null, 3, 4],
    [[-470, 30], 'Dewatering wells', 'Rings of wells with pumps at the bottom lower the groundwater so that the benches stay dry and the slopes stable. Across the Rhenish lignite district the wells lift hundreds of millions of cubic metres of water a year.', [['Pumped (whole district)', 'hundreds of millions m³/yr']], 1.5, 5],
    [[-230, -80], 'Fault', 'The strata are broken by faults along which blocks of ground have dropped. The mine\'s geologists map them carefully because a seam can jump many metres across one.', null, 1.2, 4],
    [[470, -38], 'A network of belts', 'Every bench has its own conveyor. They meet at a collecting point at the pit\'s edge, where belts can be switched to send each excavator\'s load to the right spreader or to the coal bunker.', null, 1.5, 4],
    [[1100, -235], 'Coal output', 'Hambach produced up to about 40 million tonnes of lignite a year, burned in nearby power stations. Digging began in 1978 and the first coal came out in 1984; coal extraction is scheduled to end in 2029.', [['Output', 'up to ≈ 40 Mt/year']], 1.2, 5],
    [[1850, -70], 'Refilled ground', 'The dump rises in tiers. When the mine closes, the remaining hole is planned to become a lake of about 40 km², filled over decades with water piped from the Rhine.', [['Planned lake', '≈ 40 km²']], 1, 4],
    [[-300, 150], 'Power stations', 'The plumes on the horizon come from cooling towers of the lignite power stations the mine supplies, among them Niederaussem and Neurath.', null, 1, 4]
  ];
  H.forEach(function (h) {
    var o = { title: h[1], text: h[2], priority: h[5] }; if (h[3]) o.stats = h[3]; if (h[4]) o.minPx = h[4];
    if (typeof h[0] === 'function') { o.at = h[0]; var p0 = h[0](); o.x = p0[0]; o.y = p0[1]; } else { o.x = h[0][0]; o.y = h[0][1]; }
    if (h[6]) o.at = function () { var st = S.state; return [G.M1[0] * cos(st.phi) - st.A, G.M1[1] + 3]; };
    S.hotspot(o);
  });
  G.nHot = H.length;

  /* ---------------- zone captions ---------------- */
  [
    [-70, 5, 24, 'Bucket wheel', 3, 30], [-38, 38, 34, 'Wheel boom', 3.5, 30], [0, 103, 40, 'Tower and masts', 3, 22], [30, 25.5, 32, 'Counterweight boom', 3, 26],
    [0, -6, 60, 'Crawlers and turntable', 3, 26], [96, 23, 50, 'Connecting bridge', 3, 26], [140, 20, 18, 'Loading car', 9, 40], [54, 12.5, 18, 'Cable reel car', 8, 40],
    [255, 8, 70, 'Service area and visitors', 3, 24], [-95, 52, 40, 'The face', 2, 14], [-240, 56, 140, 'Bench 1', 1.5, 9], [-455, 104, 120, 'The rim', 1.2, 9],
    [620, -10, 300, 'Lower benches', 0.4, 4], [940, -262, 400, 'Main lignite seam', 0.4, 4], [1600, -180, 300, 'Inner dump and spreader', 0.4, 5], [1500, 185, 300, 'Sophienhöhe', 0.4, 3],
    [-300, 172, 160, 'Power stations', 0.4, 3], [-150, -150, 300, 'Water-bearing sands', 0.4, 4], [690, -580, 500, 'Old sea-floor sands, clay and slate below the coal', 0.3, 2]
  ].forEach(function (z) { S.zone({ x: z[0], y: z[1], w: z[2], title: z[3], minPx: z[4], maxPx: z[5] }); });
});
