/* ISS part — the crew (dossier §5.1–5.5).  Eleven people follow the compressed 720 s day (eight 90 s blocks) along
   the navigation-node graph in station coordinates (X, P, H), drawn in whichever view's slab they are in:
   A–A (X, H) · D–D (130+P, H) · B–B (130+P, −30+H) · C–C (112+X, −30+H).  Passing through a shared node (Unity,
   Harmony, Tranquility's port end) they hop between views.  Each person is ONE followable S.person driven by a pure
   function of the day clock (G.crewState); actions.js may take a person over through G.crewOverride(code, S, base).
   Spacewalkers have a suited double that is shown only while outside. */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, C = XS.costume, PI = Math.PI, sin = Math.sin, cos = Math.cos, atan2 = Math.atan2;
  /* ---------------- navigation nodes (dossier 5.2), station coords ---------------- */
  var N = {
    PRG: [-32.0, 0, 0], ZTC: [-29.3, 0, 0], ZTR: [-26.9, 0, -0.1], ZTB: [-25.7, 0, 0.25], ZVL: [-24.6, 0, -0.3], ZCP: [-23.3, 0, 0], ZEL: [-22.0, 0.3, 0], ZVZ: [-21.0, 0.3, 0], ZND: [-18.4, 0, 0],
    ZWC: [-27.9, 0.6, 0], ZKY: [-27.0, 0.7, 0.1], PSK: [-18.4, 0, 3.0], NK1: [-18.4, 0, -3.0], NK2: [-18.4, 0, -6.0], NKC: [-19.0, 0, -7.9], NKA: [-18.4, 0, -12.9], PRI: [-18.4, 0, -16.6],
    ZA1: [-14.0, 0, 0], ZA2: [-9.5, 0, 0], ZAN: [-5.9, 0, 0], PM1: [-3.7, 0, 0], RSV: [-5.9, 0, -4.0], SOY: [-5.9, 0, -10.8],
    UGL: [-1.5, 0, 0.2], UCN: [0, 0, 0], UFW: [1.6, 0, 0], LB1: [4.2, 0.4, -0.3], LB3: [6.3, 0.5, 0], LB4: [7.4, 0, -0.5], LB6: [9.7, 0.5, 0], HCQ: [12.6, 0, 0], HWK: [14.8, 0, 0], HCN: [16.3, 0, 0], HFW: [17.5, 0, 0], PM2: [19.4, 0, 0], DRB: [23.2, 0, 0],
    PM3: [16.3, 0, 3.6], DRA: [16.3, 0, 7.2], CYG: [0, 0, -5.0], CQP: [12.6, 1.48, 0], CQS: [12.6, -1.48, 0], CQO: [12.6, 0, 1.5], CQD: [12.6, 0, -1.5],
    CO1: [16.3, -3.6, 0], CO2: [16.3, -5.8, 0], CO3: [16.3, -7.9, 0], COS: [16.3, -7.4, -1.5],
    KB1: [16.3, 3.8, 0], KB2: [16.3, 7.6, 0], KB3: [16.3, 9.3, 0], KBA: [16.3, 11.6, -0.4], ELM: [16.3, 4.75, 4.2],
    QEQ: [0, -3.8, 0], QCL: [0, -6.5, 0], QEX: [0, -6.6, -1.6],
    TQ1: [0, 3.5, 0], TQ2: [0, 4.6, 0], TQA: [0, 7.4, 0.3], BSH: [0, 9.6, 0], TQT: [0, 4.55, 1.25], CUP: [0, 7.6, -2.6],
    PM4: [4.0, 7.6, 0], PM5: [7.0, 7.6, 0], BEA: [-4.2, 7.6, 0],
    E1: [0, -8.2, 0], E2: [0, -6.5, 2.4], E3: [5.0, -4.0, 4.4], E4: [9.5, -6.0, 6.4], E5: [9.5, -20.0, 6.4]
  };
  var VIEW = {}, k;
  for (k in N) VIEW[k] = 'A';
  'CO1 CO2 CO3 COS KB1 KB2 KB3 KBA ELM E3 E4 E5 CQP CQS CQO CQD'.split(' ').forEach(function (c) { VIEW[c] = 'D'; });
  'QEQ QCL QEX TQ1 TQ2 TQA BSH TQT CUP E1 E2'.split(' ').forEach(function (c) { VIEW[c] = 'B'; });
  'PM4 PM5 BEA'.split(' ').forEach(function (c) { VIEW[c] = 'C'; });
  var SHARED = { UCN: 'AB', HCN: 'AD', TQA: 'BC' };
  function W(c, v) { var n = N[c]; v = v || VIEW[c]; if (v === 'A') return [n[0], n[2]]; if (v === 'D') return [130 + n[1], n[2]]; if (v === 'B') return [130 + n[1], -30 + n[2]]; return [112 + n[0], -30 + n[2]]; }
  G.nodeW = W; G.nodes = N;
  var EDGES = ('PRG-ZTC ZTC-ZTR ZTR-ZTB ZTB-ZVL ZVL-ZCP ZCP-ZEL ZEL-ZVZ ZVZ-ZND ZTR-ZWC ZTR-ZKY ZND-PSK ZND-NK1 NK1-NK2 NK2-NKC NKC-NKA NKA-PRI ' +
    'ZND-ZA1 ZA1-ZA2 ZA2-ZAN ZAN-PM1 PM1-UGL ZAN-RSV RSV-SOY UGL-UCN UCN-UFW UFW-LB1 LB1-LB3 LB3-LB4 LB4-LB6 LB6-HCQ HCQ-HWK HWK-HCN HCN-HFW HFW-PM2 PM2-DRB ' +
    'HCN-PM3 PM3-DRA UCN-CYG HCQ-CQP HCQ-CQS HCQ-CQO HCQ-CQD HCN-CO1 CO1-CO2 CO2-CO3 CO3-COS HCN-KB1 KB1-KB2 KB2-KB3 KB3-KBA KB1-ELM ' +
    'UCN-QEQ QEQ-QCL QCL-QEX UCN-TQ1 TQ1-TQ2 TQ2-TQA TQA-BSH TQ2-TQT TQA-CUP TQA-PM4 PM4-PM5 TQA-BEA QEX-E1 E1-E2 E2-E3 E3-E4 E4-E5').split(' ');
  var ADJ = {}; EDGES.forEach(function (e) { var p = e.split('-'); (ADJ[p[0]] = ADJ[p[0]] || []).push(p[1]); (ADJ[p[1]] = ADJ[p[1]] || []).push(p[0]); });
  function route(a, b) {   // BFS over the node graph
    if (a === b) return [a]; var prev = {}, q = [a], seen = {}, i; seen[a] = 1;
    while (q.length) { var c = q.shift(); if (c === b) break; (ADJ[c] || []).forEach(function (n) { if (!seen[n]) { seen[n] = 1; prev[n] = c; q.push(n); } }); }
    var out = [b]; while (out[0] !== a) { if (!prev[out[0]]) return [a, b]; out.unshift(prev[out[0]]); } return out;
  }
  G.route = route;
  /* polyline of world legs for a node route; view hops are zero-length jumps */
  function legs(path, offA, offB) {
    var L = [], cv = VIEW[path[0]], cur = W(path[0], SHARED[path[0]] && cv !== VIEW[path[0]] ? cv : VIEW[path[0]]), i;
    cur = [cur[0] + offA[0], cur[1] + offA[1]];
    for (i = 1; i < path.length; i++) {
      var a = path[i - 1], b = path[i], ev = VIEW[a] === VIEW[b] ? VIEW[a] : (SHARED[a] && SHARED[a].indexOf(VIEW[b]) >= 0 ? VIEW[b] : SHARED[b] && SHARED[b].indexOf(VIEW[a]) >= 0 ? VIEW[a] : VIEW[b]);
      if (ev !== cv) { var j = SHARED[a] && SHARED[a].indexOf(ev) >= 0 ? W(a, ev) : W(b, ev); L.push({ jump: true, x0: cur[0], y0: cur[1], x1: j[0], y1: j[1] }); cur = j; cv = ev; }
      var to = W(b, ev); if (i === path.length - 1) to = [to[0] + offB[0], to[1] + offB[1]];
      L.push({ x0: cur[0], y0: cur[1], x1: to[0], y1: to[1], a: a, b: b }); cur = to;
    }
    return L;
  }
  G.crewLegs = legs;

  /* ---------------- roster (dossier 5.1) and timetable (5.3) ---------------- */
  var CREW = [
    { code: 'C1', name: 'Commander (cosmonaut)', role: 'Station commander', cos: C.astronautIVA(1, { top: '#26346a', bottom: '#26346a', sleeves: 'short', hair: '#9aa0ac', hairStyle: 'short' }) },
    { code: 'C2', name: 'Flight engineer (cosmonaut)', role: 'Flight engineer', cos: C.astronautIVA(2, { top: '#8ab8e6', bottom: '#26346a', legs: 'short', moustache: true }) },
    { code: 'C3', name: 'Flight engineer (astronaut)', role: 'Flight engineer, rides the Soyuz', cos: C.astronautIVA(3, { top: '#7a2a3a', bottom: '#9a8a5a', hairStyle: 'ponytail', hair: '#2a1c14' }) },
    { code: 'C4', name: 'Spacewalker EV1', role: 'Astronaut, spacewalker EV1', cos: C.astronautIVA(4, { top: '#26305a', bottom: '#8a8f9a', legs: 'short', hairStyle: 'bald', build: 1.06 }), eva: '#c8332b' },
    { code: 'C5', name: 'Spacewalker EV2 (European)', role: 'Astronaut, spacewalker EV2', cos: C.astronautIVA(5, { top: '#3a7a4a', bottom: '#20222c', hair: '#e8d08a' }), eva: null },
    { code: 'C6', name: 'Robotics officer (Japanese)', role: 'Astronaut, robotics and Kibo', cos: C.astronautIVA(6, { top: '#f4f1e8', bottom: '#26346a', glasses: true, hair: '#1a1a1a' }) },
    { code: 'C7', name: 'Science and medical officer', role: 'Astronaut, science and medical officer', cos: C.astronautIVA(7, { top: '#e8803a', bottom: '#8a8f9a', hairStyle: 'afro', hair: '#b8502a' }) },
    { code: 'C8', name: 'Arriving commander', role: 'Astronaut, Dragon B commander', cos: C.astronautIVA(8, { top: '#20222c', bottom: '#9a8a5a' }), visitor: true },
    { code: 'C9', name: 'Arriving pilot', role: 'Astronaut, Dragon B pilot', cos: C.astronautIVA(9, { top: '#8ac6ee', bottom: '#5a606c', hairStyle: 'long', hair: '#ecd27a' }), visitor: true },
    { code: 'C10', name: 'Mission specialist (Canadian)', role: 'Astronaut, mission specialist', cos: C.astronautIVA(10, { top: '#c8332b', bottom: '#8a8f9a', legs: 'short' }), visitor: true },
    { code: 'C11', name: 'Mission specialist (cosmonaut)', role: 'Cosmonaut, mission specialist', cos: C.astronautIVA(11, { top: '#26346a', bottom: '#26346a' }), visitor: true }
  ];
  /* activity: [node, act, note, extra].  acts: eat work glove type run runT2 cycle weights photo garden radio suit sleep sleepBag eva tour */
  var TT = {
    C1: [['ZTB', 'eat', 'Breakfast at Zvezda\'s table, then the morning call with Moscow'], ['PRG', 'shuttle', 'Unloading the Progress freighter, bag by bag', { to: 'ZA1' }], ['ZCP', 'type', 'At the central post, commanding the Russian segment'], ['ZTR', 'run', 'Running on the BD-2 treadmill, held down by bungees'], ['NK2', 'work', 'Flying the European Robotic Arm from Nauka'], ['ZVZ', 'work', 'Servicing the Vozdukh carbon-dioxide scrubber'], ['ZTB', 'eat', 'Dinner at Zvezda\'s table'], ['ZKY', 'sleep', 'Asleep in his cabin in Zvezda']],
    C2: [['ZTB', 'eat', 'Breakfast: tinned fish and tea from a bag'], ['NK1', 'glove', 'Working at the Nauka glovebox'], ['PRG', 'work', 'Coupling water hoses to the Progress tanks'], ['ZTB', 'eat', 'Lunch at Zvezda\'s table'], ['ZVL', 'cycle', 'Pedalling the VELO bike'], ['SOY', 'work', 'Checking the Soyuz lifeboat'], ['ZTB', 'eat', 'Dinner at Zvezda\'s table'], ['NKC', 'sleep', 'Asleep in the Nauka cabin']],
    C3: [['UGL', 'eat', 'Breakfast in Unity'], ['TQT', 'runT2', 'Running on the T2 treadmill, harnessed to the belt'], ['LB3', 'glove', 'An experiment in Destiny\'s glovebox'], ['UGL', 'eat', 'Lunch in Unity'], ['PM5', 'work', 'Stock-taking in the Leonardo store-room'], ['PM5', 'work', 'Stowing bags in Leonardo'], ['CUP', 'photo', 'Photographing Earth from the Cupola with a long lens', { rot: PI }], ['CQD', 'sleep', 'Asleep in a Harmony crew cabin', { rot: PI / 2 }]],
    C4: [['UGL', 'eat', 'Breakfast in Unity before a spacewalk'], ['QEQ', 'suit', 'Getting into the spacesuit in Quest'], ['E5', 'eva', 'Spacewalk: working on a camera stanchion on the starboard truss'], ['E5', 'eva', 'Spacewalk: driving bolts with the pistol-grip tool'], ['E5', 'eva', 'Spacewalk: routing a cable along the truss'], ['QEQ', 'drink', 'Out of the suit after six hours, drinking a whole bag of water'], ['UGL', 'eat', 'Dinner in Unity'], ['CQP', 'sleep', 'Asleep in a Harmony crew cabin']],
    C5: [['UGL', 'eat', 'Breakfast in Unity before a spacewalk'], ['QEQ', 'suit', 'Suited first, waiting in the crew lock for EV1', { off: [-2.5, -0.15] }], ['E5', 'eva', 'Spacewalk: fetching a tool bag', { off: [3.5, 0.4] }], ['E5', 'eva', 'Spacewalk: holding the cable clamp', { off: [3.5, 0.4] }], ['E5', 'eva', 'Spacewalk: photographing the work site', { off: [3.5, 0.4] }], ['TQ1', 'work', 'Out of the suit; a long-awaited visit to the toilet'], ['UGL', 'eat', 'Dinner in Unity'], ['CQS', 'sleep', 'Asleep in a Harmony crew cabin']],
    C6: [['UGL', 'eat', 'Breakfast in Unity'], ['KB2', 'glove', 'At the Kibo glovebox'], ['KBA', 'work', 'Loading small satellites into the Kibo airlock'], ['TQA', 'weights', 'Squats on the ARED weight machine'], ['CUP', 'type', 'At the Cupola robotics station, watching the spacewalkers through the windows', { rot: PI }], ['KB3', 'type', 'Driving the Kibo arm from its console'], ['UGL', 'eat', 'Dinner in Unity: a wobbling sphere of tea'], ['CQO', 'sleep', 'Asleep in a Harmony crew cabin; reads by head-torch first', { rot: -PI / 2 }]],
    C7: [['UGL', 'eat', 'Breakfast in Unity'], ['CO2', 'garden', 'Harvesting lettuce in the Veggie garden'], ['QEQ', 'work', 'Closing the Quest hatches behind the spacewalkers'], ['LB1', 'cycle', 'Cycling on the CEVIS bike'], ['CO3', 'radio', 'Talking to a school by amateur radio'], ['HWK', 'work', 'Giving a haircut with clippers on a vacuum hose'], ['UGL', 'eat', 'Dinner in Unity'], ['COS', 'sleep', 'Asleep in the Columbus sleeping bag']],
    C8: [['HWK', 'eat', 'Breakfast in Harmony'], ['LB4', 'work', 'A first look through Destiny\'s window'], ['DRB', 'work', 'Unpacking the Dragon'], ['UGL', 'eat', 'Lunch in Unity'], ['DRA', 'work', 'Fetching cargo bags from behind the seats of the docked Dragon'], ['TQT', 'runT2', 'Running on the T2 treadmill'], ['UGL', 'eat', 'Dinner in Unity'], ['DRB', 'sleep', 'Asleep in a Dragon seat']],
    C9: [['HWK', 'eat', 'Breakfast in Harmony'], ['KB1', 'tour', 'Being shown round Kibo — a somersault for fun'], ['LB6', 'type', 'Learning the robotics station'], ['UGL', 'eat', 'Lunch in Unity'], ['ELM', 'work', 'Searching the Kibo store for a lost item'], ['HWK', 'work', 'Getting a haircut; the hair floats straight up'], ['UGL', 'eat', 'Dinner in Unity'], ['KB2', 'sleep', 'Asleep in a bag tied to Kibo\'s wall']],
    C10: [['HWK', 'eat', 'Breakfast in Harmony'], ['PM4', 'work', 'Lost in Leonardo with a stowage list'], ['TQ2', 'work', 'Getting the toilet briefing'], ['TQA', 'weights', 'Taking turns on the ARED'], ['CO1', 'work', 'Running an experiment in Columbus'], ['CUP', 'photo', 'A first look at Earth from the Cupola', { rot: PI }], ['UGL', 'eat', 'Dinner in Unity'], ['QEQ', 'sleep', 'Asleep in a bag in Quest']],
    C11: [['ZTB', 'eat', 'Breakfast at Zvezda\'s table'], ['ZA2', 'tour', 'Being shown round Zarya'], ['ZA2', 'work', 'Taking stock in Zarya with a barcode reader: every bag has a code'], ['ZTB', 'eat', 'Lunch at Zvezda\'s table'], ['PRI', 'work', 'Checking Prichal\'s hatch seals with a leak detector'], ['ZTR', 'run', 'Running on the BD-2 treadmill'], ['ZTB', 'eat', 'Dinner at Zvezda\'s table'], ['PRI', 'sleep', 'Asleep in Prichal']]
  };
  /* slot offsets so people sharing a node do not overlap (world metres), with a body angle each */
  var SLOT = [[0, 0, 0], [0.95, 0.3, PI], [-0.6, -0.25, 0.25], [0.55, -0.55, -1.5], [1.6, 0.45, 1.5], [2.0, -0.35, 0.3], [-0.4, 0.55, -0.3], [1.3, -0.05, PI]];
  /* Unity meals (S1): fixed places round the galley table (x -2.2..-0.6, top -0.36), foot loops on the deck, a ring of
     people at mixed angles; sc < 1 = the far side of the aisle (drawn a little smaller), so heads do not stack. */
  /* r4: no heap. Near side (scale 1) stand at the table ends and beyond; far side (0.8) behind the table, whose front
     panel is redrawn over them (mid z 55.5 below); everyone at least ~0.55 m apart along x, nobody upside down. */
  var DINE = [[-2.55, -0.27, 0, 1, 1], [-0.25, -0.27, 0.1, -1, 1], [-1.45, -0.1, 0, 1, 0.8], [0.6, -0.27, -0.05, -1, 1],
    [-1.95, -0.1, 0, -1, 0.8], [-0.9, -0.1, 0, -1, 0.8], [1.35, -0.27, 0.15, -1, 1], [2.05, 0.3, -0.2, -1, 0.82]];
  var EVAN = { QCL: 1, QEX: 1, E1: 1, E2: 1, E3: 1, E4: 1, E5: 1 };
  var SPEED = 0.6, MAXT = 38;

  /* ---------------- build each person's 720 s plan ---------------- */
  CREW.forEach(function (c) {
    var tt = TT[c.code], plan = [], b;
    var slotOf = function (blk, node) { var n = 0, mine = 0; CREW.forEach(function (o) { var a = TT[o.code][blk]; if (a[0] === node) { if (o === c) mine = n; n++; } }); return SLOT[mine % SLOT.length]; };
    var pos = function (blk) { var a = tt[blk], s = slotOf(blk, a[0]), ex = a[3] || {}, o = ex.off || [s[0], s[1]]; if (a[1] === 'sleep' || a[1] === 'runT2' || a[1] === 'photo') o = [0, 0];
      if (a[0] === 'UGL' && a[1] === 'eat') { var n = 0, mine = 0, w = W('UGL'); CREW.forEach(function (q) { var b2 = TT[q.code][blk]; if (b2[0] === 'UGL' && b2[1] === 'eat') { if (q === c) mine = n; n++; } }); var d = DINE[mine % DINE.length]; return { node: a[0], off: [d[0] - w[0], d[1] - w[1]], rot: d[2], fc: d[3], sc: d[4] }; }
      return { node: a[0], off: o, rot: ex.rot != null ? ex.rot : s[2] }; };
    for (b = 0; b < 8; b++) {
      var t0 = b * 90, from = pos((b + 7) % 8), to = pos(b), act = tt[b];
      var path = route(from.node, to.node), L = legs(path, from.off, to.off), len = 0;
      L.forEach(function (l) { if (!l.jump) len += Math.hypot(l.x1 - l.x0, l.y1 - l.y0); });
      /* zero-g translation: at every node (hatch, rack bay) a short stop to grab a rail and turn, then a push-off */
      var nleg = 0; L.forEach(function (l) { if (!l.jump && Math.hypot(l.x1 - l.x0, l.y1 - l.y0) > 0.05) nleg++; });
      var PA = 0.9, sp = Math.max(SPEED, len / Math.max(10, MAXT - PA * nleg)), t = t0, first = true, sing = b === 2 && c.eva !== undefined, back = b === 5 && c.eva !== undefined;
      var dest = 'On the way to ' + (act[2].split(/[,:;]/)[0]).toLowerCase();
      L.forEach(function (l) {
        var dd = Math.hypot(l.x1 - l.x0, l.y1 - l.y0), d = l.jump ? 0 : dd / sp, ev = !!(EVAN[l.a] && EVAN[l.b]) || (l.a === 'QCL' && EVAN[l.b]) || (EVAN[l.a] && l.b === 'QCL') || sing || back;
        if (!l.jump && dd > 0.05) {
          var pd = l.a === 'QCL' && l.b === 'QEX' ? 8 : PA, hatch = /^(PM|ZND|ZAN|UFW|HFW|HCN|UCN|TQ1|TQA|QEQ|QCL|KB1|CO1|RSV|NK1|ZTC|ZA1)/.test(l.a || '');
          if (!first || hatch) { plan.push({ k: 'h', t0: t, t1: t + pd, x: l.x0, y: l.y0, act: 'grab', rot: Math.atan2(l.y1 - l.y0, l.x1 - l.x0) - PI / 2, eva: ev, note: pd > 2 ? 'In the crew lock while the air is pumped out' : hatch ? 'Pulling through the hatch, hand on the rim' : 'Grabbing a handrail to turn the corner' }); t += pd; }
          first = false;
        }
        plan.push({ k: 'm', t0: t, t1: t + d, x0: l.x0, y0: l.y0, x1: l.x1, y1: l.y1, eva: ev, note: ev && (sing || back) && !EVAN[l.b] ? (sing ? 'Suited up, floating to the crew lock' : 'Back inside, still in the suit') : dest }); t += d;
      });
      var end = W(to.node); end = [end[0] + to.off[0], end[1] + to.off[1]];
      if (act[1] === 'shuttle') {   // S10: four round trips per block are too many at drawn speed; do as many as fit
        var A = end, Bp = W(act[3].to), rt = legs(route(to.node, act[3].to), [0, 0], [0, 0]), back = legs(route(act[3].to, to.node), [0, 0], [0, 0]);
        while (t < t0 + 90 - 4) {
          plan.push({ k: 'h', t0: t, t1: Math.min(t + 6, t0 + 90), x: A[0], y: A[1], act: 'work', note: 'Unstrapping a cargo bag in the Progress', rot: 0 }); t += 6;
          [rt, back].forEach(function (seq, si) { seq.forEach(function (l) { if (t >= t0 + 90) return; var d = Math.hypot(l.x1 - l.x0, l.y1 - l.y0) / 1.0; plan.push({ k: 'm', t0: t, t1: Math.min(t + d, t0 + 90), x0: l.x0, y0: l.y0, x1: l.x1, y1: l.y1, carry: si === 0 ? 'bag' : null, note: si === 0 ? 'Carrying a bag forward to Zarya' : 'Back for the next bag', cut: t + d > t0 + 90 }); t += d; }); if (si === 0 && t < t0 + 80) { plan.push({ k: 'h', t0: t, t1: t + 8, x: Bp[0], y: Bp[1], act: 'work', note: 'Stowing the bag behind a wall panel in Zarya', rot: 0.2 }); t += 8; } });
        }
        continue;
      }
      if (act[1] === 'runT2') end = [134.55, -28.75];
      if (c.eva !== undefined && act[1] === 'suit') {   // suit-up in Quest: clothes first, the suit for the last part of the block
        var ts = Math.max(t, t0 + 40);
        plan.push({ k: 'h', t0: t, t1: ts, x: end[0], y: end[1], act: 'work', note: 'Getting into the suit: legs in, then up into the hard upper torso', rot: to.rot });
        plan.push({ k: 'h', t0: ts, t1: t0 + 90, x: end[0], y: end[1], act: 'suit', note: 'Suited, helmet locked: breathing pure oxygen to purge nitrogen from the blood', rot: 0, eva: true });
        continue;
      }
      if (c.eva !== undefined && b === 5) {   // doffing after the spacewalk
        var td2 = Math.min(t0 + 88, t + 18);
        plan.push({ k: 'h', t0: t, t1: td2, x: end[0], y: end[1], act: 'suit', note: 'Helmet off, gloves off — climbing out of the suit after six hours', rot: 0, eva: true });
        plan.push({ k: 'h', t0: td2, t1: t0 + 90, x: end[0], y: end[1], act: act[1], note: act[2], rot: to.rot });
        continue;
      }
      if (c.code === 'C10' && b === 7) {   // S11: cannot sleep — floats to the Cupola at 660 for half a minute of night Earth
        plan.push({ k: 'h', t0: t, t1: 660, x: end[0], y: end[1], act: 'sleep', note: act[2], rot: to.rot }); t = 660;
        var cup = W('CUP'), goL = legs(route(to.node, 'CUP'), to.off, [0, 0]), backL = legs(route('CUP', to.node), [0, 0], to.off);
        goL.forEach(function (l) { var d = l.jump ? 0 : Math.hypot(l.x1 - l.x0, l.y1 - l.y0) / 0.9; plan.push({ k: 'm', t0: t, t1: t + d, x0: l.x0, y0: l.y0, x1: l.x1, y1: l.y1, note: 'Can\'t sleep: off to the Cupola in the dark' }); t += d; });
        plan.push({ k: 'h', t0: t, t1: 700, x: cup[0], y: cup[1], act: 'look', note: 'Awake at night, watching city lights and lightning slide past below', rot: PI }); t = 700;
        backL.forEach(function (l) { var d = l.jump ? 0 : Math.hypot(l.x1 - l.x0, l.y1 - l.y0) / 1.0; plan.push({ k: 'm', t0: t, t1: t + d, x0: l.x0, y0: l.y0, x1: l.x1, y1: l.y1, note: 'Back to the sleeping bag' }); t += d; });
        plan.push({ k: 'h', t0: t, t1: 720, x: end[0], y: end[1], act: 'sleep', note: act[2], rot: to.rot });
        continue;
      }
      plan.push({ k: 'h', t0: t, t1: t0 + 90, x: end[0], y: end[1], act: act[1], note: act[2], rot: to.rot, fc: to.fc, sc: to.sc, eva: act[1] === 'eva' });
    }
    // truncate segments that overrun the block end (shuttle) so the next block starts on time
    c.plan = plan; c.tt = tt;
  });
  G.crew = CREW; G.crewByCode = {}; CREW.forEach(function (c) { G.crewByCode[c.code] = c; });

  /* ---------------- evaluator ---------------- */
  var HOLD = {
    eat: { pose: 'floatWork', prop: 'cup' }, work: { pose: 'floatWork' }, glove: { pose: 'floatWork' }, type: { pose: 'floatWork', prop: 'tablet' }, drink: { pose: 'floatWork', prop: 'bottle' },
    garden: { pose: 'floatWork' }, radio: { pose: 'floatWork', prop: 'radio' }, photo: { pose: 'floatWork', prop: 'camera' }, suit: { pose: 'float' }, tour: { pose: 'float' },
    sleep: { pose: 'floatWork' }, grab: { pose: 'float+reach' }, look: { pose: 'floatWork' }, listen: { pose: 'listen' }, weights: { pose: 'pump', upright: 1 }, cycle: { pose: 'sit', upright: 1 }, run: { pose: 'run', upright: 1 }, runT2: { pose: 'run' }, eva: { pose: 'floatWork' }
  };
  var OUT = {};
  G.crewState = function (c, S, td) {
    var t = td == null ? G.tday(S) : td, p = c.plan, lo = 0, hi = p.length - 1, s;
    while (lo < hi) { var m = (lo + hi + 1) >> 1; if (p[m].t0 <= t) lo = m; else hi = m - 1; }
    s = p[lo]; var o = OUT[c.code] || (OUT[c.code] = {});
    o.carry = null; o.prop = undefined; o.u = null; o.scale = 1; o.hidden = false; o.eva = !!s.eva; o.act = s.act || 'move'; o.seg = s;
    if (s.k === 'm') {
      var f = s.t1 > s.t0 ? XS.clamp((t - s.t0) / (s.t1 - s.t0), 0, 1) : 1, dx = s.x1 - s.x0, dy = s.y1 - s.y0;
      /* push off hand over hand, glide head-first, then reach for the next rail */
      var gg = f - 0.85, e = f < 0.25 ? 2.5 * f * f : f < 0.85 ? 0.15625 + 1.25 * (f - 0.25) : 0.90625 + 1.25 * (gg - gg * gg / 0.3);
      var D = Math.hypot(dx, dy);
      o.x = s.x0 + dx * e; o.y = s.y0 + dy * e; o.facing = 1; o.note = s.note; o.carry = s.carry || null;
      o.rot = D < 0.01 ? 0 : atan2(dy, dx) - PI / 2;
      if (f < 0.28) { o.pose = 'float+ladder'; o.u = D * e * 1.6; } else if (f > 0.86) o.pose = 'float+reach'; else o.pose = 'float';
      if (o.carry) { o.pose = 'float'; o.u = null; }
    } else {
      var h = HOLD[s.act] || HOLD.work; o.x = s.x; o.y = s.y; o.pose = h.pose; o.prop = h.prop; o.rot = h.upright ? 0 : (s.rot || 0); o.note = s.note; o.facing = s.fc || ((c.code.length + lo) % 2 ? 1 : -1); o.scale = s.sc || 1;
      if (h.upright) { o.y = s.y - 0.85; }
      if (s.act === 'run') o.u = S.t * 2.6;
      if (s.act === 'runT2') { o.hidden = true; o.u = S.t * 2.6; }
      if (s.act === 'eat' && t >= 48 && t < 66) { o.pose = 'listen'; o.prop = undefined; o.note = 'Daily planning conference: the whole crew listens to the ground on the space-to-ground loop'; }
      if (s.act === 'sleep') { o.facing = 1; o.note = s.note; }
      if (s.act === 'tour' && c.code === 'C9') o.rot = (t * 0.7) % (2 * PI);
    }
    return o;
  };
  /* who is visible: visitors only while Dragon B is aboard; spacewalkers swap to their suited double outside */
  CREW.forEach(function (c) {
    var ev = function (t, S, suited) {
      var base = G.crewState(c, S), o = G.crewOverride ? (G.crewOverride(c.code, S, base, suited) || base) : base;
      var hide = o.hidden || (c.visitor && !(S.state.visitors > 0.5) && !o.force) || (!!o.eva !== !!(suited === true)) || (!!o.launch !== (suited === 'launch'));
      return { scale: o.scale || 1, pose: o.pose, at: [o.x, o.y], rot: o.rot, facing: o.facing, prop: o.prop, carry: o.carry, note: o.note, hidden: hide, u: o.u == null ? undefined : o.u };
    };
    c.person = S.person({ name: c.name, role: c.role, costume: c.cos, z: 55, at: function (t, S) { var e = ev(t, S, false); return e.at; },
      pose: function (t, S) { return ev(t, S, false); }, note: function (t, S) { return ev(t, S, false).note; } });
    if (c.visitor) {   // Dragon pressure suit for boarding and arrival (A1)
      c.launch = S.person({ name: c.name + ' (in the Dragon suit)', role: c.role, costume: XS.costume.astronautLaunch(c.code.length * 13 + c.code.charCodeAt(1), { garmentColor: '#f2f1ea', top: '#f2f1ea', bottom: '#f2f1ea', trim: '#3a3f52', stripe: '#3a3f52', shoes: '#20222c', hat: 'none', hair: c.cos.hair, hairStyle: c.cos.hairStyle, skin: c.cos.skin }), z: 55, at: function (t, S) { return ev(t, S, 'launch').at; },
        pose: function (t, S) { return ev(t, S, 'launch'); }, note: function (t, S) { return ev(t, S, 'launch').note; } });
    }
    if (c.eva !== undefined) {
      var suit = C.astronautEVA(c.code === 'C4' ? 41 : 51, { stripe: c.eva || '#f2f1ea' });
      c.suited = S.person({ name: c.name + ' (in the suit)', role: c.role, costume: suit, z: 56, at: function (t, S) { return ev(t, S, true).at; },
        pose: function (t, S) { return ev(t, S, true); }, note: function (t, S) { return ev(t, S, true).note; } });
    }
  });
  if (S.state.visitors == null) S.state.visitors = 1;
  /* T2 runners: the treadmill hangs on Tranquility's overhead, so its runner is drawn on a frame turned upside down */
  var T2F = S.frame(function () { return [134.55, -28.75, PI]; }, { bbox: [133.5, -30.8, 135.6, -28.5] });
  CREW.forEach(function (c) {
    if (!c.tt.some(function (a) { return a[1] === 'runT2'; })) return;
    S.person({ name: c.name, role: c.role, costume: c.cos, z: 55, frame: T2F, at: [0, 0],
      pose: function (t, S) { var o = G.crewState(c, S), ov = G.crewOverride && G.crewOverride(c.code, S, o); var on = o.act === 'runT2' && !ov && !(c.visitor && !(S.state.visitors > 0.5));
        return { pose: 'run', u: S.t * 2.6, facing: 1, hidden: !on, note: 'Running on the T2 treadmill, harness and bungees pulling down at 70 % body weight; upside down to us, which in orbit makes no difference' }; },
      note: 'Running on the T2 treadmill' });
  });

  /* ---------------- props that belong to the crew's day ---------------- */
  var BAGC = { C1: '#5f7fae', C2: '#7f8fb0', C3: '#7a5a6a', C4: '#5a6a8a', C5: '#4a7a5a', C6: '#8a8fa0', C7: '#c98a5a', C8: '#6a6f7a', C9: '#5f7fae', C10: '#9a4a4a', C11: '#5f7fae' };
  S.mid({ z: 44, name: 'sleeping bags', bbox: false, minPx: 8 }, function (g) {
    var d = G.tday(S); if (d < 640 && d > 30) return;
    CREW.forEach(function (c) { var o = G.crewState(c, S); if (o.act !== 'sleep' || o.hidden || (c.visitor && !(S.state.visitors > 0.5))) return; if (!g.vis(o.x - 1, o.y - 1.2, o.x + 1, o.y + 1.2)) return;
      g.push().translate(o.x, o.y).rotate(o.rot || 0); g.rrect(-0.3, -0.9, 0.6, 1.7, 0.25, { fill: BAGC[c.code], stroke: INK, lw: 'fine' }); if (g.px > 30) { g.line(-0.3, 0.35, 0.3, 0.35, { stroke: INK, lw: 'hair' }); g.line(0, -0.9, 0, 0.35, { stroke: '#c9cdd6', lw: 'hair' }); } g.pop(); });
  });
  /* T2 runner hangs head-down from the treadmill on Tranquility's overhead (drawn here; the person is hidden) */
  S.mid({ z: 54, name: 'T2 runner', bbox: [132, -31, 137, -27], minPx: 6 }, function (g) {
    var x = 134.55, y = -30 + 1.15 + 0.1; g.rect(x - 0.6, y, 1.2, 0.08, { fill: '#3a3f52', stroke: INK, lw: 'hair' });
    var off = (S.t * 2.6) % 0.2; if (g.px > 20) for (var i = 0; i < 6; i++) g.line(x - 0.6 + ((i * 0.2 + off) % 1.2), y, x - 0.6 + ((i * 0.2 + off) % 1.2), y + 0.08, { stroke: '#8d93a0', lw: 'hair' });
    CREW.forEach(function (c) { var o = G.crewState(c, S); if (o.act !== 'runT2' || (c.visitor && !(S.state.visitors > 0.5))) return; if (G.crewOverride && G.crewOverride(c.code, S, o)) return;
      if (g.px > 18) { g.line(x - 0.15, y - 0.7, x - 0.45, y, { stroke: '#5a606c', lw: 'hair' }); g.line(x + 0.15, y - 0.7, x + 0.45, y, { stroke: '#5a606c', lw: 'hair' }); } });
  });
  /* haircut (S6): vacuum hose from clippers, hairs drifting to the nozzle, in Harmony's work area during B6 */
  S.mid({ z: 57, name: 'haircut', bbox: [13, -1.5, 16.5, 1.5], minPx: 20 }, function (g) {
    var d = G.tday(S); if (d < 470 || d > 535 || !(S.state.visitors > 0.5)) return; var a = G.crewState(G.crewByCode.C7, S), b = G.crewState(G.crewByCode.C9, S);
    if (a.act !== 'work' || b.act !== 'work') return;
    g.spline([[14.6, -0.9], [14.4, -0.4], [a.x + 0.2, a.y + 0.3]], { stroke: '#7f8794', lwWorld: 0.04, minLw: 1 });
    for (var i = 0; i < 6; i++) { var u = ((S.t * 0.4 + i / 6) % 1), hx = XS.lerp(b.x, 14.6, u), hy = XS.lerp(b.y + 0.7, -0.9, u); g.line(hx, hy, hx + 0.03, hy + 0.02, { stroke: '#ecd27a', lw: 'fine' }); }
  });
  /* r4: front panel of the Unity galley table, drawn over the far-side diners so they sit behind it */
  S.mid({ z: 55.5, name: 'unity table front', bbox: [-2.3, -1.05, -0.5, -0.3], minPx: 10 }, function (g) {
    g.rect(-2.2, -0.62, 1.6, 0.27, { fill: '#c9cdd6', stroke: INK, lw: 'fine' }); g.line(-2.15, -0.42, -0.65, -0.42, { stroke: '#8d93a0', lw: 'hair' });
    g.rect(-1.45, -0.97, 0.1, 0.35, { fill: '#8d93a0', stroke: INK, lw: 'hair' });
    if (g.px > 30) { g.rect(-2.05, -0.56, 0.28, 0.12, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.rect(-1.05, -0.56, 0.28, 0.12, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.circle(-1.6, -0.5, 0.035, { fill: '#5a606c' }); }   // can warmer doors, latch
  });
  /* Zvezda / Unity dinner extras: floating pouches and the tortilla frisbee (S1) */
  S.mid({ z: 57, name: 'dinner', bbox: [-27, -1.5, 0, 1.5], minPx: 18 }, function (g) {
    var d = G.tday(S); if (d < 560 || d > 625) return;
    var u = (d % 12) / 2; if (u < 1) { var x = XS.lerp(-2.0, -0.6, u), y = 0.3 + 0.25 * sin(u * PI); g.ellipse(x, y, 0.12, 0.04, { fill: '#e8d08a', stroke: INK, lw: 'hair' }, u * 9); }
    var w = 0.05 + 0.01 * sin(S.t * 5); g.ellipse(-1.2, 0.55 + 0.05 * sin(S.t * 0.7), w, 0.05 + 0.01 * cos(S.t * 5), { fill: '#b9741f', alpha: 0.9 });
    [[-25.9, 0.1], [-25.5, 0.15], [-1.9, -0.25], [-1.3, -0.25]].forEach(function (q, i) { g.rect(q[0] - 0.05, q[1] - 0.06, 0.1, 0.13, { fill: i % 2 ? '#c9cdd6' : '#d3a53a', stroke: INK, lw: 'hair' }); });
  });
});
