/* LHC part — people (dossier 5): every zone, the BEAM / ACCESS split (S.state.ppl 0..1 brings the access crews in one by one),
   walkers, the tunnel cyclists, and stories S2 (patrol), S4 (cryo round), S5 (coffee run), S6 (visitors underground),
   S10 (napkin), S11 (disk swap), S12 (fire patrol), S13 (red phone). Costumes come from L.costume(code, seed). */
XS.part('lhc', function (S) {
  var K = XS.kit, L = S.L, C = L.C, INK = C.ink, CO = L.costume, TF = L.TF, CF = L.CF, BB = L.BBF, sd = 10;
  var ROLE = {
    SHIFT: 'ATLAS shifter', MEET: 'Physicist', OPS: 'Accelerator operator', IT: 'Data-centre technician', CAF: 'Lunch', BLK: 'Theorist', GLB: 'Visitor',
    VIS: 'Visitor', GUIDE: 'Guide', RD: 'Commuter', CRYS: 'Cryogenics operator', SRV: 'Services technician', RIG: 'Rigger', CRN: 'Crane technician',
    MUO: 'Muon-system physicist', MAG: 'Magnet technician', CRY: 'Cryogenics operator', VAC: 'Vacuum technician', ELE: 'Electrician', RFE: 'RF engineer',
    KCK: 'Kicker / collimation specialist', SUR: 'Surveyor', RP: 'Radiation protection', FB: 'Firefighter', TDAQ: 'Trigger and DAQ expert', ACC: 'Access guard',
    CLN: 'Cleaner', SAF: 'Safety officer'
  };
  var NOTE = {
    RIG: 'Checking slings and shackles on the next lift', CRN: 'Testing the crane pendant before a lift', MUO: 'Reconnecting gas and HV to a muon chamber',
    MAG: 'Working on the magnets while the beam is off', CRY: 'Checking helium temperatures and valve positions', VAC: 'Leak-testing a vacuum joint with helium',
    ELE: 'Locking out a power converter before work', RFE: 'Tuning a cavity coupler', KCK: 'Inspecting the jaws and kicker tanks', SUR: 'Measuring magnet positions to a tenth of a millimetre',
    RP: 'Surveying dose rates with a hand monitor', FB: 'On standby', TDAQ: 'Checking readout electronics', CLN: 'Cleaning the cavern floor', SAF: 'Signing off the work permits'
  };
  /* gates: [T] people appear once enough of the access crews have arrived (ppl rises 0→1 in a technical stop) */
  function T(th) { return function (t, S) { return S.state.ppl < th; }; }
  function B(th) { return function (t, S) { return S.state.ppl > th; }; }
  function P(code, x, y, pose, o) {
    o = o || {}; var s = sd++, spec = { costume: o.costume || CO(o.cc || code, s, o.cos), at: [x, y], pose: pose || 'stand', facing: o.f || (XS.hash(s, 2) > 0.5 ? 1 : -1), role: o.role || ROLE[code] || code, seed: s };
    var note = o.note || NOTE[code]; if (note) spec.note = note; if (o.name) spec.name = o.name; if (o.prop) spec.prop = o.prop; if (o.carry) spec.carry = o.carry; if (o.z != null) spec.z = o.z; if (o.frame) spec.frame = o.frame; if (o.nameSet) spec.nameSet = o.nameSet;
    if (o.t) spec.hidden = T(o.t === true ? 0.08 + XS.hash(s, 1) * 0.85 : o.t); else if (o.b) spec.hidden = B(o.b === true ? 0.3 : o.b); else if (o.hidden) spec.hidden = o.hidden;
    if (o.span && typeof spec.pose === 'string') return busy(code, x, y, spec, o.span, s);
    return S.person(spec);
  }
  /* r3: a 3–4 step work loop for a crew member (walk to the next job, do it, log it, walk on) instead of standing still.
     span = [x0, x1] of floor they may walk on (inside the bore / room); [x, x] = changes pose on the spot. */
  var TASK = {
    MAG: [['turn', 'Tightening a busbar clamp with a torque wrench'], ['kneel', 'Checking the alignment jack under the cryostat'], ['inspect', 'Reading the magnet cryostat gauge'], ['write', 'Logging the torque values on the work order']],
    CRY: [['inspect', 'Reading the helium temperature on the cryostat'], ['turn', 'Setting a valve on the cryogenic line (QRL)'], ['crouch+inspect', 'Looking for frost on a jumper connection'], ['write', 'Noting the valve positions']],
    CRYS: [['inspect', 'Reading a pressure gauge'], ['turn', 'Turning a hand valve a quarter turn'], ['write', 'Logging the reading']],
    VAC: [['kneel', 'Spraying helium round a flange to find a leak'], ['inspect', 'Watching the leak-detector display'], ['write', 'Recording the leak rate: tight']],
    ELE: [['turn', 'Locking out a breaker before work'], ['inspect', 'Checking a cable tray for damage'], ['write', 'Signing the lock-out tag']],
    RP: [['inspect', 'Surveying dose rates with a hand monitor'], ['crouch+inspect', 'Measuring close to the floor, where activation is highest'], ['write', 'Marking the dose map']],
    SUR: [['photo', 'Sighting the laser tracker on a target'], ['write', 'Writing down the offsets: a tenth of a millimetre'], ['inspect', 'Checking a fiducial target']],
    KCK: [['inspect', 'Inspecting a collimator jaw motor'], ['crouch+inspect', 'Checking the cooling-water connection'], ['write', 'Noting the jaw positions']],
    MUO: [['inspect', 'Checking the gas connection on a muon chamber'], ['reach', 'Reseating a high-voltage connector'], ['write', 'Ticking the chamber off the list'], ['crouch+inspect', 'Looking for a loose cable']],
    RIG: [['haul', 'Pulling a sling clear'], ['inspect', 'Checking shackles and slings'], ['point', 'Signalling to the crane driver']],
    CRN: [['inspect', 'Checking the hoist brake'], ['lever', 'Testing the crane pendant'], ['write', 'Signing the crane log']],
    TDAQ: [['kneel', 'Swapping a board in a readout crate'], ['inspect', 'Reading rack temperatures'], ['crouch+inspect', 'Tracing a fibre to its patch panel']],
    RFE: [['inspect', 'Checking klystron power'], ['type', 'Setting a cavity phase on the laptop'], ['write', 'Logging the waveguide readings']],
    SAF: [['write', 'Signing off a work permit'], ['inspect', 'Checking a fire door'], ['talk', 'Reminding a team about the confined-space rule']],
    CLN: [['mop', 'Mopping the cavern floor'], ['sweep', 'Sweeping up swarf'], ['mop', 'Mopping round the feet']],
    FB: [['inspect', 'Checking breathing-apparatus cylinders'], ['talk', 'Briefing the next team'], ['stand', 'On standby']]
  };
  function busy(code, x, y, spec, span, s) {
    var r = XS.rand(s * 31 + 5), tk = TASK[code] || [['inspect', spec.note || 'At work'], ['write', 'Making a note'], ['stand', 'Waiting for a colleague']];   // r4: longcoat kneel workaround removed (engine r3 drapes the coat)
    var lo = Math.max(span[0], x - 6), hi = Math.min(span[1], x + 6), pts = [x], n = tk.length, k;
    for (k = 1; k < n; k++) pts.push(hi - lo < 0.5 ? x : XS.clamp(x + r.range(-1, 1) * Math.min(5, (hi - lo) / 2), lo, hi));
    var a = {}, sp = Object.assign({}, spec); delete sp.at; delete sp.pose; delete sp.note; a.p = sp;
    var st0 = S.story({ name: 'busy ' + code + ' ' + s, actors: a, offset: r.range(0, 60), script: function (A) {
      var p = A.p, f = spec.facing; p.at(x, y, f).note(spec.pose !== 'stand' ? (spec.note || tk[0][1]) : tk[0][1]).pose(spec.pose === 'stand' ? tk[0][0] : spec.pose, r.range(7, 14));
      for (k = 1; k < n; k++) { if (Math.abs(pts[k] - pts[k - 1]) > 0.3) p.note('Walking to the next job').walkTo(pts[k], y, { speed: r.range(0.8, 1.2) }); p.note(tk[k][1]).pose(tk[k][0], r.range(6, 12), { facing: XS.hash(s, k) > 0.5 ? 1 : -1 }); }
      if (Math.abs(pts[n - 1] - x) > 0.3) p.note('Walking back').walkTo(x, y, { speed: r.range(0.8, 1.2) });
    } });
    return st0;
  }
  /* chairs for seated people (one static item per group) */
  function seats(name, list, type) { S.back({ z: -5, name: 'chairs ' + name }, function (g) { list.forEach(function (c) { K.chair(g, c[0], c[1], { type: type || 'office', facing: c[2] }); }); }); }

  /* =========================== SURFACE, B–B: control room, gallery, SDX1, bus stop, fire post =========================== */
  var cr = [], i;
  [173.4, 175.6, 177.8, 180.0, 182.2, 184.4, 186.6].forEach(function (x, k) { cr.push([x - 0.28, 0.3, 1]); });
  [176.4, 178.9, 181.4, 183.9, 186.4].forEach(function (x, k) { if (k) cr.push([x - 0.3, 0, 1]); });
  seats('control room', cr);
  var back = [['Inner detector', 'sit+type'], ['LAr calorimeter', 'sit+type'], ['Tile calorimeter', 'sit+read'], ['Muon systems', 'sit+type'], ['Detector control and safety', 'sit+type'], ['Trainee shifter', 'sit+write'], ['Trainee shifter', 'sit+drink']];
  back.forEach(function (b, k) { P('SHIFT', [173.4, 175.6, 177.8, 180.0, 182.2, 184.4, 186.6][k] - 0.28, 0.3, b[1], { f: 1, role: b[0], z: 44, note: k === 4 ? 'Glancing between the gas and cryogenics panels' : 'Watching the ' + b[0].toLowerCase() + ' monitoring', cos: k % 3 === 0 ? { hat: 'headset' } : null }); });
  var front = [['Run control', 'sit+type', { hat: 'headset' }], ['Trigger', 'sit+type'], ['Data quality', 'sit+read'], ['Luminosity and forward detectors', 'sit+type', { hat: 'headset' }]];
  front.forEach(function (b, k) { P('SHIFT', [178.9, 181.4, 183.9, 186.4][k] - 0.3, 0, b[1], { f: 1, role: b[0], z: 52, cos: b[2], note: k === 2 ? 'Leaning back, watching histograms fill' : 'On shift: ' + b[0].toLowerCase() }); });
  L.leader = P('SHIFT', 177.2, 0, function (t, S) { var q = S.state.seq, T0 = q === 'fill' ? S.state.sT : -1; return (T0 > 6 && T0 < 12) ? { pose: 'phone', prop: undefined, note: 'On the red phone to the accelerator control centre: injection is starting' } : { pose: 'drink', prop: undefined, note: 'Shift leader: coffee in hand, watching the whole room' }; }, { f: 1, name: 'Ingrid Solberg', role: 'Shift leader', z: 53 });
  P('SHIFT', 181.8, 0.3, 'stand', { f: -1, role: 'Run coordinator (visiting)', note: 'Dropped in to ask how the fill is going', z: 45 });
  P('SHIFT', 172.2, 0.78, 'sleep', { f: -1, role: 'Off-shift physicist', note: 'Between shifts: three 8-hour shifts a day', z: 46 });
  // meeting room (first floor)
  [[175.6, 1], [178, -1], [180.4, -1]].forEach(function (m, k) { P('MEET', m[0], 4.6, k === 1 ? 'talk' : 'sit+write', { f: m[1], note: 'In a video meeting with colleagues in three time zones' }); });
  seats('meeting', [[175.6, 4.6, 1], [180.4, 4.6, -1]]);
  // r4: visitors photographing the SX1 mural, a rigger on the crane walkway, a technician at the chamber rack
  [[2.6, 'photo', 1], [3.6, 'point', 1], [4.7, 'listen', -1], [5.6, 'photo', 1]].forEach(function (v, k) { P('VIS', v[0], 0, v[1], { f: v[2], cos: { hat: 'none' }, note: k === 2 ? 'Guide: the mural is ATLAS at true scale, 25 m high' : 'Photographing the ATLAS mural in the surface hall', role: k === 2 ? 'Visit guide' : undefined, z: 46 }); });
  P('CRN', -24, 13.62, 'inspect', { f: -1, note: 'Walking the crane rail: checking the end stops and the festoon cable', role: 'Crane technician' });
  P('MUO', -34.8, 0, 'write', { f: 1, note: 'Checking the spare-chamber inventory before the next stop', span: [-37.5, -31.5] });
  // V1 at the visitor gallery window
  for (i = 0; i < 8; i++) P('VIS', 165.9 + i * 0.44, 0, ['stand', 'point', 'listen', 'photo'][i % 4], { f: 1, cos: { hat: 'none' }, note: 'Watching the shifters through the glass', z: 48 + (i % 3) });
  P('GUIDE', 169.6, 0, 'talk', { f: -1, cos: { hat: 'none' }, name: 'Paolo Ferri', note: 'Guide: explaining what each desk watches' });
  // shuttle stop, SDX1 access desk and queue, fire post
  P('RD', 229.2, 0, 'sit', { f: 1, cc: 'MEET', role: 'Waiting for the shuttle', cos: { hat: 'none' } }); P('RD', 230.6, 0, 'phone', { f: 1, cc: 'MEET', role: 'Waiting for the shuttle' });
  seats('guard', [[263.9, 0, -1]]);
  P('ACC', 263.9, 0, 'sit+type', { f: -1, costume: XS.costume.guardModern(3), name: 'Karim Haddad', note: 'Checking badges, training records and dosimeters' });
  P('RP', 264.0, 0, 'reach', { f: 1, t: 0.15, note: 'Handing out personal dosimeters' });
  var fbPose = ['sit+read', 'sit+drink', 'stand', 'talk', 'inspect', 'phone'];
  seats('fire post', [[306.5, 0, 1], [308, 0, -1]], 'wood');
  for (i = 0; i < 6; i++) P('FB', [306.5, 308, 297, 299, 301.5, 310.6][i], i === 2 || i === 3 ? 0 : 0, fbPose[i], { f: i % 2 ? -1 : 1, b: i < 4 ? 0.5 : null, note: i === 4 ? 'Checking breathing-apparatus cylinders' : 'On standby at the fire post' });

  /* =========================== USA15 (always staffed: shielded from the beam) =========================== */
  S.wander({ n: 4, floors: ['u0', 'u1', 'u2', 'sdx'], costume: function (k) { return CO('TDAQ', 900 + k); }, role: 'Trigger and DAQ expert', seed: 51, roam: 0.6, notes: ['Checking a readout crate', 'On the way to swap a board', 'Reading rack temperatures'] });
  S.wander({ n: 2, floors: ['u0'], costume: function (k) { return CO('CRY', 920 + k); }, role: 'Cooling operator', seed: 52, roam: 0, notes: ['Reading a flow gauge on a cooling skid', 'On a round of the cooling stations'] });
  S.poi('u0', 226.2, { pose: 'inspect', dur: [4, 8], note: 'Reading the flow gauge on skid 1' }); S.poi('u0', 233.8, { pose: 'inspect', dur: [4, 8], note: 'Checking pump vibration' });
  S.poi('u1', 241, { pose: 'kneel', dur: [6, 12], note: 'Swapping a board in a readout crate' }); S.poi('u1', 255.6, { pose: 'type', dur: [6, 12], note: 'Laptop on the trolley, re-flashing a firmware image' });
  S.poi('u2', 244, { pose: 'inspect', dur: [5, 9], note: 'Reading the bubblers on the muon gas racks' });
  P('TDAQ', 250.2, BB.F1, 'phone', { f: -1, name: 'Mei Tanaka', note: 'On the phone to the control room: "try the run now"' });
  for (i = 0; i < 4; i++) P('TDAQ', 228 + i * 9.5, BB.F1, ['kneel', 'inspect', 'reach', 'crouch+inspect'][i], { t: true, span: [223.5, 270], cc: i < 2 ? 'TDAQ' : 'TDAQ', role: i < 2 ? 'Fibre technician' : 'Calorimeter electronics' });
  for (i = 0; i < 3; i++) P('ELE', 243 + i * 2.6, BB.F0, ['turn', 'inspect', 'write'][i], { t: true, span: [238, 256], note: 'Working on a toroid power converter during the stop' });

  /* =========================== SX1 hall, viewing platform =========================== */
  S.back({ z: -15, name: 'SX1 viewing platform' }, function (g) { g.rect(29.6, 5.8, 9, 0.2, { fill: '#7d8791', stroke: INK, lw: 'fine' }); K.railing(g, 29.6, 6, 38.6, 6, { h: 1.05, posts: 1.5, color: C.hvY }); K.stairs(g, 38.6, 0, 42, 5.8, { steps: 14, color: '#7d8791', rail: true }); });
  for (i = 0; i < 12; i++) P('VIS', 30 + i * 0.68, 6, ['point', 'stand', 'photo', 'listen'][i % 4], { f: -1, note: 'Looking down the shaft head from the viewing platform' });
  P('GUIDE', 38, 6, 'talk', { f: -1, name: 'Ana Ribeiro', note: 'Guide: "Every piece of ATLAS came down this hole"' });
  [[-38, 'lever', 'b'], [-34, 'inspect'], [-30.2, 'haul'], [-27.4, 'point'], [-36, 'haul', 't'], [-24, 'reach', 't'], [-22, 'talk', 't'], [24, 'inspect', 't'], [28, 'pointUp', 't']].forEach(function (r, k) {
    P(k === 0 ? 'CRN' : 'RIG', r[0], 0, r[1], { t: r[2] === 't' ? true : null, span: k === 0 ? null : (r[0] < 0 ? [-41, -19.5] : [21.5, 41]), note: k === 0 ? 'Crane technician on the pendant: test lift before the shift' : null });
  });
  P('CRN', -14, 13.5, 'inspect', { t: true, note: 'Up on the crane bridge checking the hoist brakes' }); P('CRN', 4, 13.5, 'strap', { t: true }); P('CRN', -40, 0, 'lever', { t: true });
  P('MUO', -32, 0, 'inspect', { t: true, span: [-41, -19.5] }); P('MUO', -29, 0, 'write', { t: true, prop: 'clipboard', span: [-41, -19.5] }); P('SAF', -20, 0, 'write', { t: true, prop: 'clipboard', span: [-41, -19.5] });

  /* =========================== UX15 cavern and the detector (access only) =========================== */
  var ux = [
    ['RIG', -24, CF, 'haul'], ['RIG', -21.5, CF, 'push'], ['RIG', -18.5, CF, 'point'], ['MUO', -22.6, CF, 'crouch+inspect'], ['MUO', -16, CF, 'inspect'], ['MUO', -14.6, CF, 'write'], ['MUO', -19.6, CF, 'talk'],
    ['SUR', -25, CF, 'photo'], ['SUR', -15.4, CF, 'stand'], ['RP', -23.2, CF, 'inspect'], ['RP', -17.4, CF, 'listen'], ['SAF', -25.8, CF, 'write'],
    ['MUO', -12.5, -66, 'inspect'], ['MUO', 1.2, -66, 'kneel'], ['MUO', 3.4, -66, 'talk'], ['MUO', 4.6, -66, 'listen'], ['MUO', 7.2, -66, 'reach'], ['MUO', 9.6, -66, 'crouch+inspect'], ['MUO', 12.2, -66, 'point'],
    ['MUO', -25.8, -76.4, 'inspect'], ['MUO', 25.8, -71.2, 'inspect'], ['MUO', -25.6, -84.2, 'reach'],
    ['MUO', 15.2, CF, 'inspect'], ['MUO', 17.5, CF, 'write'], ['MUO', 19.2, CF, 'kneel'], ['CRY', 18, -65.6, 'turn'], ['CRY', 21, -65.6, 'inspect'], ['ELE', 22.8, CF, 'turn'], ['ELE', 24, CF, 'inspect'], ['FB', 20.6, CF, 'stand'], ['FB', 21.8, CF, 'talk'],
    ['CRN', -19.8, L.RAIL + 1.46, 'inspect'], ['CRN', 20.0, L.RAIL + 1.46, 'lever'], ['RIG', -8, CF, 'push'], ['RIG', 6.5, CF, 'haul'], ['SUR', -3, CF, 'photo'], ['SUR', 2.4, CF, 'stand'], ['CLN', 10.5, CF, 'mop']
  ];
  ux.forEach(function (u, k) { P(u[0], u[1], u[2], u[3], { t: true, span: u[2] === CF ? [-25.6, 25.6] : u[2] === -66 ? (u[1] < -6 ? [-13, -6.5] : [0.5, 13]) : [u[1], u[1]], f: u[1] > 0 ? -1 : 1, prop: u[0] === 'SUR' && u[3] === 'stand' ? 'staff' : (u[0] === 'RP' ? 'radio' : undefined), cos: u[0] === 'FB' ? null : null }); });
  // visitors V3 on the side-A balcony (they came down PX15, see the B–B story) + guide
  for (i = 0; i < 5; i++) P('VIS', -26 + i * 0.75, -68, i % 2 ? 'point' : 'stand', { f: 1, t: 0.6, note: 'On the visitor balcony, 24 m above the cavern floor' });
  P('GUIDE', -22.6, -68, 'point', { f: 1, t: 0.6, note: 'Guide: pointing out a toroid coil', cos: { hat: 'hardhat', hatColor: '#f4f4f0' } });

  /* =========================== tunnel crews (access only) =========================== */
  var tun = [
    // LSS-L (Z9)
    ['MAG', -50, 'turn'], ['MAG', -46.5, 'inspect'], ['VAC', -40.5, 'kneel'], ['VAC', -38.8, 'inspect'], ['RP', -57.5, 'inspect'], ['RP', -33.5, 'write'],
    // arc (Z10)
    
    ['CRY', -140, 'inspect'], ['CRY', -126.4, 'turn'], ['CRY', -185, 'turn'], ['VAC', -131.6, 'crouch+inspect'], ['ELE', -152.4, 'inspect'], ['ELE', -154.2, 'write'], ['RP', -95, 'inspect'],
    ['SUR', -160, 'photo'], ['SUR', -146, 'stand'], ['SUR', -161.4, 'write'],
    // P7 (Z11), P6 (Z12), dump (Z13)
    ['KCK', -215, 'inspect'], ['KCK', -217.2, 'write'], ['KCK', -233, 'lever'], ['RP', -246, 'inspect'], ['ELE', -280, 'turn'], ['ELE', -282, 'inspect'], ['KCK', -292, 'inspect'], ['KCK', -300, 'crouch+inspect'],
    ['RP', -334.6, 'inspect'], ['RP', -331.8, 'write'],      // r4: in front of the shielding, not inside the TDE core
    // LSS-R (Z14), RF (Z15)
    ['MAG', 38, 'inspect'], ['MAG', 44, 'turn'], ['CRY', 55.7, 'inspect'], ['VAC', 64, 'kneel'], ['ELE', 72, 'turn'], ['ELE', 74, 'listen'], ['CRY', 112, 'inspect'], ['CRY', 130, 'turn'], ['ELE', 104, 'inspect'], ['ELE', 140, 'write']
  ];
  function boreSpan(x) { for (var q = 0; q < L.bores.length; q++) { var b = L.bores[q]; if (x > b[0] && x < b[1]) return [b[0] + 1.2, b[1] - 1.2]; } return [x, x]; }
  tun.forEach(function (u) { P(u[0], u[1], TF, u[2], { t: true, span: boreSpan(u[1]), prop: u[0] === 'SUR' && u[2] === 'stand' ? 'staff' : (u[0] === 'RP' ? 'radio' : undefined) }); });
  [[110, 'inspect'], [118, 'type'], [126, 'talk'], [134, 'listen']].forEach(function (u) { P('RFE', u[0], L.KG[2], u[1], { t: true, span: [L.KG[0] + 1, L.KG[1] - 1], note: 'Checking klystron power and the waveguide circulators' }); });
  S.back({ z: -12, name: 'survey tripods', bbox: [-192, TF, -144, TF + 1.8], minPx: 6 }, function (g) {
    [-159.4, -189].forEach(function (x) { g.line(x, TF, x - 0.35, TF + 0.02, { stroke: INK, lw: 'fine' }); g.polyline([[x - 0.35, TF], [x, TF + 1.35], [x + 0.35, TF]], { stroke: '#c9a04a', lw: 'obj' }); g.line(x, TF, x, TF + 1.35, { stroke: '#c9a04a', lw: 'fine' }); g.rect(x - 0.14, TF + 1.35, 0.28, 0.16, { fill: C.hvY, stroke: INK, lw: 'hair' }); });
  });
  // the survey leapfrog: fourth surveyor carries the spare tripod back and forth
  S.walker({ costume: CO('SUR', 77), role: 'Surveyor', note: 'Carrying the second tripod 30 m on, for the leapfrog', route: [[-163, TF], [-189, TF]], mode: 'pingpong', speed: 0.9, carry: 'pipe', hidden: T(0.4), stops: [{ i: 1, dur: 12, pose: 'kneel', note: 'Setting up the tripod over the next mark' }] });
  // fire & rescue patrol in the arc (S12, simplified as a walker)
  [0, 1.6].forEach(function (o, k) { S.walker({ costume: CO('FB', 80 + k, { ba: true }), role: 'Firefighter', name: k ? 'Luc Morand' : 'Sandrine Vuille', note: 'Fire patrol: testing the emergency phones and extinguishers', route: [[-72 - o, TF], [-120 - o, TF], [-196 - o, TF]], mode: 'pingpong', speed: 1.1, hidden: T(0.7), offset: 0, stops: [{ i: 1, dur: 8, pose: 'phone', note: 'Testing the green emergency phone' }] }); });
  // cyclists: the arc is 3 km between access points, so bicycles are the tunnel's transport
  /* r4: one convoy, same speed, 56 m apart, all riding towards Point 1 (they leave by the far door), so no two bikes ever overlap */
  var cyc = [{ code: 'MAG', ph: 0, v: 4.2 }, { code: 'ELE', ph: 13.3, v: 4.2 }, { code: 'SUR', ph: 26.7, v: 4.2 }];
  L.cycX = function (c, t) { var P0 = 40, u = ((t + c.ph) % P0) / (122 / c.v); return { x: -195 + 122 * Math.min(1, u), d: 1, off: u > 1 }; };
  cyc.forEach(function (c, k) {
    P(c.code, 0, 0, function (t, S) { var p = L.cycX(c, t); return { pose: 'ride', facing: p.d, at: [p.x, TF + 0.42], hidden: p.off || S.state.ppl < 0.3 + k * 0.2 }; }, { t: 0.3 + k * 0.2, note: 'Cycling to the next job: the nearest shaft is 1.5 km away', z: 52 });
  });
  S.mid({ z: 51, name: 'bicycles', bbox: [-197, TF, -71, TF + 1.2], minPx: 4 }, function (g, t) {
    if (S.state.ppl < 0.3) return;
    cyc.forEach(function (c, k) {
      var p = L.cycX(c, t); if (S.state.ppl < 0.3 + k * 0.2 || p.off) return; var x = p.x, a = -x / 0.33;
      K.wheel(g, x - 0.52, TF + 0.33, 0.33, a, { spokes: 8 }); K.wheel(g, x + 0.52, TF + 0.33, 0.33, a, { spokes: 8 });
      g.polyline([[x - 0.52, TF + 0.33], [x - 0.08, TF + 0.85], [x + 0.42, TF + 0.85], [x + 0.52, TF + 0.33]], { stroke: ['#2f6bd4', '#d4322c', '#3f9a4a'][k], lw: 'obj' }); g.line(x - 0.08, TF + 0.85, x, TF + 0.33, { stroke: ['#2f6bd4', '#d4322c', '#3f9a4a'][k], lw: 'obj' });
      g.rect(x + p.d * 0.5 - 0.12, TF + 1.0, 0.24, 0.12, { fill: '#2b3346' }); g.rect(x - p.d * 0.1 - 0.12, TF + 0.88, 0.24, 0.07, { fill: '#2b3346' });
    });
  });

  /* =========================== B–B cavern crews (access only) =========================== */
  [[192.2, -86.8], [217.6, -86.8], [192.2, -79.0], [217.6, -79.0], [192.4, -71.2], [217.4, -71.2]].forEach(function (p, k) { P('MUO', p[0], p[1], ['inspect', 'reach', 'crouch+inspect', 'write', 'inspect', 'point'][k], { t: true, f: p[0] < 205 ? 1 : -1, span: [p[0] - 0.6, p[0] + 0.6] }); });
  [[196, 'haul'], [214, 'haul'], [218.6, 'push'], [219.4, 'push']].forEach(function (p) { P('RIG', p[0], CF, p[1], { t: true, span: [191, 219] }); });
  P('CRN', 197.5, -60.3, 'inspect', { t: true }); P('CRN', 212, -60.3, 'lever', { t: true });

  /* =========================== surface A–A: plant, services, restaurant, globe, tram, data centre, CCC =========================== */
  P('CRYS', -97.6, 0, 'type', { f: -1, note: 'Watching compressor discharge temperatures in the SH1 cubicle' });
  seats('SH1', [[-97.6, 0, -1]]);
  P('CRYS', -106.6, 0, 'inspect', { note: 'Listening to compressor 3 through ear defenders', span: [-112, -102] });
  P('CRYS', -88, 0, 'inspect', { f: 1, note: 'Logging the pressure in a helium storage tank', span: [-92, -84] }); P('CRYS', -75.4, 0, 'turn', { f: 1, note: 'In cryo gloves at the liquid-nitrogen tank valve' }); P('CRYS', -66, 0, 'write', { prop: 'clipboard', span: [-70, -56] }); P('CRYS', -60, 0, 'listen', { span: [-64, -56] });
  [[50, 'inspect', 'Ventilation technician: checking fan bearing temperature'], [58.6, 'type', 'Electrician at the ventilation control panel'], [70, 'inspect', 'Gas technician swapping a cylinder'], [74.6, 'write', 'Gas technician logging mixture flows'], [90, 'turn', 'Electrician racking out a breaker (arc visor down)']].forEach(function (s, k) { P('SRV', s[0], 0, s[1], { note: s[2], cos: k === 4 ? { hat: 'welding' } : null }); });
  // restaurant (CAF): queue, tables, terrace, servers, cashiers
  var tx = []; for (i = 0; i < 9; i++) tx.push(-262 + i * 2.9);
  var cafC = function (k) { return XS.costume.mix(['office', 'physicist', 'tourist', 'scientist', 'commuter'], 600 + k); };
  for (i = 0; i < 8; i++) P('CAF', -274.6 + i * 0.72, 0, i % 3 ? 'carryStand' : 'stand', { costume: cafC(i), f: 1, carry: i % 3 ? 'tray' : undefined, role: 'In the lunch queue', note: 'Queueing for the plat du jour' });
  tx.forEach(function (x, k) { if (k !== 4) { P('CAF', x - 0.35, 0, ['sit+eat', 'sit+drink', 'sit+eat'][k % 3], { costume: cafC(20 + k), f: 1, role: 'Lunch', note: 'Arguing about systematics over lunch' }); P('CAF', x + 1.85, 0, k % 2 ? 'sit+eat' : 'sit', { costume: cafC(40 + k), f: -1, role: 'Lunch', note: 'Lunch: the restaurant is where half the physics gets argued out' }); } });
  for (i = 0; i < 6; i++) P('CAF', tx[i] + 0.75, 0, ['talk', 'drink', 'listen'][i % 3], { costume: cafC(60 + i), f: i % 2 ? 1 : -1, role: 'Coffee', z: 45, note: 'Standing with a coffee, mid-argument' });
  [-233.5, -229.5, -225.5].forEach(function (x, k) { P('CAF', x - 1.05, 0.12, 'sit+drink', { costume: cafC(80 + k), f: 1, role: 'On the terrace' }); P('CAF', x + 1.05, 0.12, 'sit+eat', { costume: cafC(90 + k), f: -1, role: 'On the terrace' }); P('CAF', x + 0.4, 0.12, k === 1 ? 'photo' : 'stand', { costume: k === 2 ? XS.costume.tourist(5, { top: '#e9b92b', bottom: '#2b3346' }) : cafC(95 + k), f: 1, role: k === 2 ? 'Cyclist (in full kit)' : 'On the terrace', z: 45 }); });
  [-272.4, -270.6].forEach(function (x, k) { P('CAF', x, 0, 'stir', { costume: XS.costume.chef(700 + k), f: -1, role: 'Server', note: 'Serving the plat du jour' }); });
  P('CAF', -271.6, 0, 'carryStand', { costume: XS.costume.waiter(710), f: 1, carry: 'pot', role: 'Server' });
  [-266.2, -263.8].forEach(function (x, k) { P('CAF', x, 0, 'type', { costume: XS.costume.waiter(720 + k), f: -1, role: 'Cashier' }); });
  seats('tills', [[-266.2, 0, -1], [-263.8, 0, -1]], 'stool');
  P('CAF', -275.2, 0, 'push', { costume: XS.costume.cleaner(730), role: 'Porter', note: 'Clearing trays from the conveyor', f: 1 }); P('CAF', -238, 0, 'sweep', { costume: XS.costume.cleaner(731), role: 'Porter' });
  // blackboard offices (BLK)
  P('BLK', -272.4, 6, function (t) { var u = t % 100; return u > 48 && u < 54 ? { pose: 'reach', note: 'Rubbing out half the board with a sleeve' } : { pose: 'write', note: 'Writing a Lagrangian on the blackboard' }; }, { f: -1, cc: 'MEET', name: 'Dr. Elias Brandt', cos: { hat: 'none', top: '#8a6a44' } });
  P('BLK', -268.6, 6, 'point', { f: -1, cc: 'MEET', cos: { hat: 'none', top: '#6b5442' }, note: 'Disagreeing, politely, with a factor of two' });
  P('BLK', -260.4, 6, 'sit+read', { f: -1, cc: 'MEET', cos: { hat: 'none' }, note: 'Reading the preprint everyone is talking about' });
  // r4: office floor: the argument spreads upstairs, a coffee machine, a laptop by the window; a drive swap at the tape library
  P('BLK', -262.2, 10, 'point', { f: 1, cc: 'MEET', cos: { hat: 'none', top: '#3a4660' }, note: 'Pointing at the "?" on the whiteboard: is it a 2σ fluke?' });
  P('BLK', -260.6, 10, 'talk', { f: -1, cc: 'MEET', cos: { hat: 'none' }, note: 'Arguing that it is not a fluke, with a coffee in hand', prop: 'cup' });
  P('BLK', -252.2, 10, 'press', { f: 1, cc: 'MEET', cos: { hat: 'none' }, note: 'At the coffee machine: the third espresso of the afternoon' });
  P('BLK', -273.6, 10, 'sit+type', { f: 1, cc: 'MEET', cos: { hat: 'none' }, note: 'Running a fit on a laptop by the window' }); seats('R1 upper', [[-273.6, 10, 1]]);
  P('IT', -288.9, 0.9, 'reach', { costume: XS.costume.technician(949, { top: '#2b3346', garment: 'none' }), f: -1, note: 'Swapping a tape drive in the library: the robot keeps working round her' });
  P('BLK', -268.4, 10, 'talk', { f: 1, cc: 'MEET', cos: { hat: 'none' } }); P('BLK', -265.6, 10, 'listen', { f: -1, cc: 'MEET', cos: { hat: 'none' } });
  // globe exhibition (GLB): families, a school class in bright anoraks, two guides in red
  for (i = 0; i < 16; i++) P('GLB', -201 + i * 1.8, 0, ['stand', 'point', 'photo', 'listen', 'talk', 'stand', 'pointUp', 'wave'][i % 8], { costume: XS.costume.mix(['tourist', 'tourist', 'child', 'office'], 800 + i), note: 'Exploring the exhibition' });
  for (i = 0; i < 12; i++) P('GLB', -196 + i * 1.3, 12, i < 11 ? ['listen', 'point', 'stand', 'wave'][i % 4] : 'talk', { costume: i < 11 ? XS.costume.child(820 + i, { top: ['#e94b3c', '#2fa35b', '#f2c14e', '#3d6fd0', '#e9794b', '#b04ad0'][i % 6] }) : XS.costume.office(831), role: i < 11 ? 'School pupil' : 'Teacher', f: 1, note: i < 11 ? 'On a school trip, counting the particles on the ceiling' : 'Keeping the class together' });
  P('GUIDE', -182, 12, 'talk', { f: -1, cos: { hat: 'none' }, note: 'Guide: explaining the universe projected overhead' }); P('GUIDE', -178, 0, 'point', { f: -1, cos: { hat: 'none' } });
  // road, tram terminus and gate (RD)
  [-127.4, -124.6].forEach(function (x, k) { P('RD', x, 0, k ? 'guard' : 'inspect', { costume: XS.costume.guardModern(850 + k), role: 'Gate guard', f: k ? -1 : 1, note: 'Checking badges at the gate' }); });
  for (i = 0; i < 7; i++) S.walker({ costume: XS.costume.mix(['commuter', 'office', 'physicist'], 870 + i), role: 'Arriving by tram', note: 'Off the tram and through the gate', route: [[-146 + i * 1.2, 0.25], [-131, 0.25], [i < 2 ? -160 : -122, 0]], mode: 'once', speed: 1.15 + i * 0.05, clock: (function (k) { return function (t) { var u = t % 150 - 10 - k * 1.1; return u >= 0 && u < 40 ? u : null; }; })(i), idleHidden: true });
  for (i = 0; i < 4; i++) S.walker({ costume: XS.costume.mix(['commuter', 'tourist', 'physicist'], 880 + i), role: 'Pedestrian', route: [[-164, 0], [-122, 0]], mode: 'pingpong', speed: 1.2 + 0.1 * i });
  // data centre (IT)
  [[-333, 'inspect'], [-326.6, 'type'], [-322, 'kneel'], [-309.4, 'strap'], [-305, 'inspect'], [-284.6, 'sit+type']].forEach(function (d, k) { P('IT', d[0], 0.9, d[1], { costume: XS.costume.technician(940 + k, { top: '#2b3346', garment: 'none' }), note: k === 3 ? 'Clipping on an anti-static wrist strap' : 'Replacing failed disks: the farm loses a few every day' }); });
  seats('DC', [[-284.6, 0.9, 1]]);
  // accelerator control centre (OPS): six at each island, the engineer in charge standing, three visitors
  var ops = [];
  [-386, -374, -362, -352].forEach(function (x, k) { [-3.0, -1.8, -0.6, 0.6, 1.8, 3.0].forEach(function (dx, j) { if (k === 3 && (j === 0 || j === 5)) return; ops.push([x + dx, 0, j < 3 ? 1 : -1]); }); });
  seats('CCC', ops);
  ops.forEach(function (o, k) { P('OPS', o[0], 0, ['sit+type', 'sit+read', 'sit+type', 'sit+drink'][k % 4], { f: o[2], z: 46, cos: { hat: 'none' }, note: 'Watching orbit, losses and the cryogenics for one machine of the chain' }); });
  P('OPS', -371, 0, function (t, S) { var q = S.state.seq, T0 = q === 'fill' ? S.state.sT : -1; return (T0 > 5 && T0 < 12) ? { pose: 'phone', note: 'Red phone to ATLAS: "injecting physics beam"' } : { pose: 'stand', note: 'Engineer in charge: decides when to inject, ramp and dump' }; }, { f: -1, cos: { hat: 'none', top: '#2b3346' }, name: 'Tomas Lindqvist', role: 'Engineer in charge', z: 53 });
  for (i = 0; i < 3; i++) P('VIS', -350.6 + i * 0.5, 0, ['listen', 'photo', 'point'][i], { f: -1, cos: { hat: 'none' }, note: 'Visiting the control centre' });

  /* =========================== stories =========================== */
  // S4 cryo operator's round (always)
  S.story({ name: 'S4 cryo round', actors: { c: { name: 'Bruno Keller', role: 'Cryogenics operator (ATLAS helium plant)', costume: CO('CRYS', 1001) } }, script: function (a) {
    a.c.at(-99.6, 0, -1).note('In the SH1 cubicle, reading the compressor screens').pose('inspect', 4).walkTo(-111.5, 0).note('Vibration pen on compressor 2').pose('crouch+inspect', 4)
       .walkTo(-82, 0).note('Checking the pressure on helium storage tank 2').pose('inspect', 5).walkTo(-74.6, 0).note('Wiping frost off the liquid-nitrogen level glass').pose('reach', 4).pose('pointUp', 2)
       .walkTo(-43, 0).note('Logging the PX16 line entry on a tablet').pose('write', 6, { prop: 'tablet' }).walkTo(-99.6, 0);
  } });
  // S5 the trainee's coffee run (bus at the stop 0–30 s, back at 118 s; see L.busX)
  S.story({ name: 'S5 coffee run', loop: 150, actors: { tr: { name: 'Noor Achebe', role: 'Trainee shifter', costume: CO('SHIFT', 1010) } }, script: function (a) {
    a.tr.at(184.6, 0, 1).note('Volunteered for the coffee run').pose('stand', 1).walkTo(190.8, 0, { speed: 1.6 }).walkTo(233, 0, { speed: 1.8 }).note('Waiting for the shuttle to the main site').until(30, 'stand')
        .hide(30).teleport(-273, 0).note('In the queue for the coffee machine').walkTo(-268.6, 0).pose('reach', 4).carry('drinks').note('Four coffees, one tray').walkTo(-236.4, 0, { speed: 1.4 }).until(92, 'stand')
        .hide(26).teleport(234, 0).carry('drinks').note('Back from the restaurant with the coffee').walkTo(190.8, 0, { speed: 1.6 }).walkTo(178.4, 0).pose('reach', 3, { note: 'Handing a cup to the shift leader' }).carry(null).walkTo(184.6, 0);
  } });
  // S10 lunch and the napkin calculation
  S.story({ name: 'S10 napkin', loop: 100, actors: { A: { name: 'Hiroshi Mori', role: 'Postdoc', costume: XS.costume.physicist(1020) }, Bp: { name: 'Clara Weiss', role: 'Senior physicist', costume: XS.costume.physicist(1021, { hair: '#d8d0c0' }) } }, script: function (a) {
    a.A.at(-265.4, 0, 1).carry('tray').note('Carrying lunch to table 5').walkTo(-250.75, 0).carry(null).pose('sit+write', 30, { facing: 1, note: 'Drawing a Feynman diagram on a napkin' }).pose('sit+eat', 20, { facing: 1, note: 'Leaning back: maybe it does cancel' })
       .pose('sit+write', 20, { facing: 1, note: 'Tearing the napkin in half and starting again' }).carry('tray').walkTo(-270.4, 0).note('Tray onto the conveyor').pose('reach', 2).carry(null).walkTo(-265.4, 0);
    a.Bp.at(-248.55, 0, -1).note('Shaking her head at the diagram').until(40, 'sit+drink').pose('sit+write', 12, { note: 'Taking the pen: "you dropped a factor of two"' }).pose('sit+eat', 20).until(100, 'sit');
  } });
  // S11 data-centre disk swap
  S.story({ name: 'S11 disk swap', loop: 80, actors: { i1: { role: 'Data-centre technician', costume: XS.costume.technician(1030, { top: '#2b3346', garment: 'none' }) }, i2: { role: 'Data-centre technician', costume: XS.costume.technician(1031, { top: '#2b3346', garment: 'none' }) } }, script: function (a) {
    a.i1.at(-331, 0.9, 1).note('Wheeling the spares trolley to rack 9').walkTo(-318.4, 0.9, { speed: 1.0 }).pose('reach', 16, { note: 'Pulling the disk with the amber LED' }).walkTo(-301.6, 0.9).pose('inspect', 10, { note: 'Watching the tape robot through the glass' }).walkTo(-331, 0.9);
    a.i2.at(-332.2, 0.9, 1).carry('box').walkTo(-319.6, 0.9, { speed: 1.0 }).pose('carryStand', 8).carry(null).pose('reach', 8, { note: 'Handing over the new disk' }).walkTo(-302.6, 0.9).pose('point', 10).walkTo(-332.2, 0.9);
  } });
  // S2 patrol: on "back to beam" two operators sweep the cavern floor pressing the patrol boxes
  S.back({ z: -12, name: 'patrol boxes', minPx: 5 }, function (g) { [-20, -7, 7, 20].forEach(function (x) { g.rect(x - 0.2, CF + 1.2, 0.4, 0.5, { fill: '#e8e8e8', stroke: INK, lw: 'hair' }); }); });
  S.mid({ z: 12, name: 'patrol box lamps', bbox: [-21, CF + 1, 21, CF + 2], minPx: 5 }, function (g) { var T0 = L.seqT('back'), done = S.state.mode === 0 && T0 < 0; [-20, -7, 7, 20].forEach(function (x, k) { var on = done || (T0 >= 0 && T0 > 3 + k * 4); g.circle(x, CF + 1.5, 0.1, { fill: on ? C.okG : '#e8a020' }); }); });
  S.story({ name: 'S2 patrol', loop: false, idleHidden: true, clock: function (t, S) { var T0 = L.seqT('back'); return T0 >= 0 ? T0 : null; },
    actors: { p1: { name: 'Elena Moretti', role: 'Machine operator on patrol', costume: CO('OPS', 1040, { prop: 'lantern', garment: 'hivis', garmentColor: C.hvY }) }, p2: { name: 'Jonas Becker', role: 'Machine operator on patrol', costume: CO('OPS', 1041, { garment: 'hivis', garmentColor: C.hvY }) } }, script: function (a) {
      a.p1.at(-26, CF, 1).note('Patrol: checking nobody is left in the cavern').walkTo(-20.4, CF, { speed: 2 }).pose('reach', 1).walkTo(-7.4, CF, { speed: 2.2 }).pose('reach', 1).walkTo(6.6, CF, { speed: 2.2 }).pose('reach', 1).walkTo(19.6, CF, { speed: 2.2 }).pose('reach', 1).walkTo(26, CF, { speed: 2 });
      a.p2.at(-26.8, CF, 1).note('Patrol: looking behind every rack and under the detector').walkTo(-12, CF, { speed: 1.9 }).pose('lookout', 2).walkTo(12, CF, { speed: 2.4 }).pose('lookout', 2).walkTo(26, CF, { speed: 2 });
    } });
  // S6 visitors underground (access only): SDX1 → goods lift (L.goodsY, 200 s timetable) → USA15 level 2 → the balcony door
  var vis = { g: { name: 'Ana Ribeiro', role: 'Guide', costume: CO('GUIDE', 1050) } }; for (i = 0; i < 6; i++) vis['v' + i] = { role: 'Visitor', costume: CO('VIS', 1051 + i) };
  S.story({ name: 'S6 visitors underground', loop: 200, idleHidden: true, clock: function (t, S) { return S.state.mode === 1 && S.state.ppl > 0.5 ? t % 200 : null; }, actors: vis, script: function (a) {
    ['g', 'v0', 'v1', 'v2', 'v3', 'v4', 'v5'].forEach(function (k, j) {
      var lx = -1.25 + j * 0.4;
      a[k].at(269.2 + j * 0.5, 0, 1).note(j ? 'Helmet on, through the airlock, into the goods lift' : 'Counting heads into the lift').until(3 + j * 0.8, 'stand').walkTo(277.5 + lx, 0).until(14, 'stand')
        .attach(L.goods, lx, 0).note('A long ride: 76 m down, about a minute and a quarter').until(91, j % 2 ? 'listen' : 'stand').attach(null, 277.5 + lx, BB.F2)
        .note('Along the level-2 walkway to the cavern balcony').until(91 + j * 2, 'stand').walkTo(222.6, BB.F2, { speed: 1.1 }).hide(200);
    });
  } });
});
