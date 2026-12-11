/* TITANIC part — the named idle-loop stories of dossier §5.3 (S1, S3, S4, S5, S6, S8, S10, S11, S12, S14) and the
   lookout relief of Action A1. S2 (barrows) lives in z-boilers, the plate run in z-lower-pax, S9 (bugler) in actions.js.
   Stories that pass a funnel casing or run along the side decks "hide" for that stretch: the route is beyond the cut. */
XS.part('titanic', function (S) {
  var T = S.T, K = XS.kit, C = T.COL, INK = XS.INK, DK = T.DK, Y = T.Y, CO = T.CO, Cs = XS.costume, PL = DK.plate;
  var y = function (d, x) { return Y(d, x); };
  var gsDown = function (from, to) { var pts = [], dks = ['boat', 'A', 'B', 'C', 'D', 'E'], i = dks.indexOf(from), j = dks.indexOf(to), k;
    for (k = i; k < j; k++) { var y0 = Y(dks[k], 91), y1 = Y(dks[k + 1], 91), ym = (y0 + y1) / 2; pts.push([96.0, ym], [94.4, ym], [91.0, y1]); } return pts; };
  var gsUp = function (from, to) { var pts = [], dks = ['boat', 'A', 'B', 'C', 'D', 'E'], i = dks.indexOf(from), j = dks.indexOf(to), k;
    for (k = i; k > j; k--) { var y0 = Y(dks[k], 91), y1 = Y(dks[k - 1], 91), ym = (y0 + y1) / 2; pts.push([94.4, ym], [96.0, ym], [91.0, y1]); } return pts; };

  /* ---- S1 (idle trickle): two men of the next watch go below early through the tunnel ---- */
  S.story({ name: 'S1 early reliefs', loop: 180, actors: { a: { role: 'Leading fireman', costume: CO.greaser(1600, { top: '#e9e4d6', bottom: '#3a3a40', hat: 'flatcap', hatColor: '#2a2a30' }) },
      b: { role: 'Trimmer', costume: CO.greaser(1601, { top: '#5a5a5a', bottom: '#2a2a30' }) } }, script: function (a) {
    [a.a, a.b].forEach(function (p, i) { var x0 = 25.6 + i * 1.0;
      p.at(x0, y('E', x0), 1).wait(4 + i * 40, 'sit', { note: 'Lacing his boots in the forecastle: he goes below early to see how the fires stand.' })
        .walkTo([[27.4, y('E', 27.4)]], { speed: 1.2, note: 'To the firemen\'s spiral stair' }).note('Down the spiral stair: 63 steps round a steel column').hide(14).teleport(28.6, -8.9)
        .walkTo([[58.4, -8.9]], { speed: 1.3, note: 'Through the firemen\'s tunnel, under Nos. 2 and 3 holds, so the stokers never pass a passenger' })
        .walkTo([[59.2, PL], [63.2 + i * 1.4, PL]], { speed: 1.2, note: 'Into Boiler Room 6' }).pose('talk', 8, { note: 'Asking the leading hand how the fires are burning' })
        .walkTo([[59.2, PL], [58.4, -8.9]], { speed: 1.2 }).walkTo([[28.6, -8.9]], { speed: 1.3, note: 'Back to the forecastle for his tea before the watch' }).hide(14).teleport(27.4, y('E', 27.4))
        .walkTo([[x0, y('E', x0)]], { speed: 1.1 }); });
  } });

  /* ---- S3 greaser's round in the reciprocating engine room ---- */
  var cyl = [171.2, 167.0, 163.6, 160.2];
  S.story({ name: 'S3 greaser round', actors: { g: { name: 'Thomas Ranger', role: 'Greaser', costume: CO.greaser(1610), prop: 'tool' } }, script: function (a) {
    var g = a.g; g.at(172.0, 1.15, -1).note('Starting his round on the top gallery');
    cyl.forEach(function (x, i) { g.walkTo([[x + 0.4, 1.15]], { speed: 0.8, note: 'Filling the lubricators on the cylinder covers' }).pose('reach', 6, { note: ['Low-pressure cylinder: 97 in bore', 'Intermediate: 84 in', 'High-pressure: 54 in', 'Forward low-pressure: 97 in'][i] }); });
    g.walkTo([[158.6, 1.15], [158.3, -4.6]], { note: 'Down the long ladder to the middle gallery' });
    cyl.slice().reverse().forEach(function (x) { g.walkTo([[x - 0.3, -4.6]], { speed: 0.8, note: 'Feeling each crosshead guide with the back of his hand, timing the touch to the stroke' }).pose('reach', 4); });
    g.walkTo([[172.6, -4.6], [172.9, -8.0]], { note: 'Down to the floor plates' });
    cyl.forEach(function (x) { g.walkTo([[x + 0.6, -8.0]], { speed: 0.8, note: 'A dab of oil in each crank-pin cup as the crank comes over: 75 times a minute' }).pose('crouch+inspect', 4); });
    g.walkTo([[177.3, -8.0], [177.9, DK.tank + 0.57], [179.6, DK.tank + 0.57]], { speed: 1.0, note: 'Aft through the watertight door to the thrust block' }).pose('inspect', 6, { note: 'Reading the oil-bath thermometer of the thrust block: 41 °C, all well' })
      .walkTo([[177.9, DK.tank + 0.57], [177.3, -8.0], [158.6, -8.0]], { speed: 1.1, note: 'Back to the starting platform to report' }).pose('salute', 2, { note: '"All cool, sir."' })
      .walkTo([[172.6, -8.0], [172.9, -4.6], [158.6, -4.6], [158.3, 1.15], [172.0, 1.15]], { speed: 1.0, note: 'Up again to begin the next round' });
  } });

  /* ---- S4 a saddle of mutton from the cold room to the galley (the plate run in z-lower-pax takes it on to the saloon) ---- */
  S.story({ name: 'S4 dinner course', actors: { b: { name: 'Alfred Maytum', role: 'Chief butcher', costume: Cs.cook(1620, { garment: 'apron', garmentColor: '#8fa6c9', hat: 'cap' }) },
      r: { role: 'Roast cook', costume: CO.cook(1621) } }, script: function (a) {
    a.b.at(217.4, y('orlop', 217.4), 1).pose('reach', 5, { note: 'Lifting a saddle of mutton off its hook in the meat room, at minus 7 °C' }).carry('food', 'shoulder', '#c96a5a')
      .walkTo([[214.8, y('orlop', 214.8)]], { speed: 1.0, note: 'Shouldering it for the walk forward' }).note('Up the stores stair to G deck').hide(6).teleport(213.6, y('G', 213.6))
      .walkTo([[191.2, y('G', 191.2)]], { speed: 1.1, note: 'Forward along G deck, past the third-class cabins' }).note('Up the service stair to D deck').hide(8).teleport(171.4, y('D', 171.4))
      .note('Round the engine casing').hide(6).teleport(159.7, y('D', 159.7)).walkTo([[157.9, y('D', 157.9)]], { speed: 0.9, note: 'Into the galley' })
      .pose('press', 3, { note: 'Laying it on the roast cook\'s block' }).carry(null).pose('talk', 4, { note: '"Twenty-four saddles tonight, chef."' })
      .walkTo([[159.7, y('D', 159.7)]], { speed: 1.1 }).hide(6).teleport(171.4, y('D', 171.4)).hide(8).teleport(191.2, y('G', 191.2))
      .walkTo([[213.6, y('G', 213.6)]], { speed: 1.2, note: 'Back aft to the butcher\'s shop' }).hide(6).teleport(214.8, y('orlop', 214.8)).walkTo([[217.4, y('orlop', 217.4)]], { speed: 1.0 }).wait(6, 'inspect', { note: 'Checking the thermometer in the meat room' });
    var tb = a.b.time();
    a.r.at(156.4, y('D', 156.4), 1).until(tb * 0.48, 'stir', { note: 'Basting the roasts' }).pose('reach', 4, { note: 'Taking the mutton to the oven' }).pose('crouch', 8, { note: 'Sliding the tray into the range oven: 230 °C' }).until(tb, 'stir', { note: 'Basting' });
  } });

  /* ---- S5 a Marconigram: purser's office -> pneumatic tube -> Marconi room; an ice report walked to the bridge ---- */
  S.story({ name: 'S5 marconigram', loop: 100, actors: {
      p: { role: 'First-class passenger', costume: CO.gent(1630, { hat: 'none' }) },
      c: { role: 'Purser\'s clerk', costume: CO.clerk(1631) },
      br: { name: 'Harold Bride', role: 'Junior Marconi operator', costume: CO.clerk(1201, { top: '#f4f1ea', hat: 'none', moustache: false }) } }, script: function (a) {
    a.p.at(89.5, y('C', 89.5), -1).walkTo([[84.6, y('C', 84.6)]], { speed: 0.9, note: 'To the purser\'s enquiry office' }).pose('write', 9, { note: 'Writing a Marconigram to New York: "Arriving Wednesday, all well"' })
      .pose('press', 3, { note: 'Paying 12s 6d for the first ten words' }).walkTo([[90.0, y('C', 90.0)]], { speed: 0.9 }).hide(80);
    a.c.at(82.6, y('C', 82.6), 1).until(13, 'sit+write').pose('press', 3, { note: 'Rolling the form into a brass carrier and dropping it in the pneumatic tube to the Marconi room' }).wait(84, 'sit+write', { note: 'Counting the words of the next form' });
    a.br.at(81.3, y('boat', 81.3), 1).until(17, 'sit+write', { note: 'Writing up the log. He is 22; Phillips is 25.' }).pose('press', 3, { note: 'The carrier drops out of the tube: he counts the words and hands it to Phillips' })
      .wait(40, 'sit+write', { note: 'Taking down an incoming message as Phillips calls it out' }).pose('stand', 2, { note: 'An ice report: it must go to the bridge' })
      .walkTo([[79.3, y('boat', 79.3)]], { speed: 1.2, note: 'Out on deck with the message' }).note('Forward along the boat deck past the funnel').hide(5).teleport(72.8, y('boat', 72.8))
      .walkTo([[60.8, y('boat', 60.8)]], { speed: 1.3, note: 'Through the officers\' house to the bridge' }).pose('press', 4, { facing: -1, note: 'Handing the ice report to the officer of the watch' })
      .walkTo([[72.8, y('boat', 72.8)]], { speed: 1.2, note: 'Back to the Marconi room' }).hide(5).teleport(79.3, y('boat', 79.3)).walkTo([[81.3, y('boat', 81.3)]], { speed: 1.0 }).until(100, 'sit+write', { note: 'Back at the log' });
  } });

  /* ---- S6 dressing for dinner: a couple from their B-deck stateroom down the Grand Staircase to the reception room ---- */
  S.story({ name: 'S6 dressing for dinner', loop: 200, actors: {
      l: { name: 'Mrs Helen Bishop', role: 'First-class passenger', costume: CO.evLady(1640) },
      m: { name: 'Mr Dickinson Bishop', role: 'First-class passenger', costume: CO.evGent(1641) },
      k: { role: 'Lady\'s maid', costume: Cs.stewardess(1642) } }, script: function (a) {
    var bx = 82.4, by = y('B', bx), down = [[85.9, y('B', 85.9)], [91.0, y('B', 91)]].concat(gsDown('B', 'D'));
    a.l.at(bx, by, -1).pose('stand', 26, { note: 'Her maid fastens her necklace' }).walkTo(down.slice(0, 5), { speed: 0.8, note: 'Down the Grand Staircase, holding her train' })
      .pose('talk', 8, { note: 'Greeting friends on the C-deck landing, under the clock' }).walkTo(down.slice(5).concat([[101.2, y('D', 101.2)]]), { speed: 0.8, note: 'Into the reception room' })
      .pose('sit+drink', 40, { note: 'A small glass of sherry before dinner' }).pose('talk', 4, { note: '"My gloves! I\'ve left my gloves."' })
      .walkTo([[96.2, y('D', 96.2)], [91.0, y('D', 91)]].concat(gsUp('D', 'B')).concat([[bx, by]]), { speed: 0.9, note: 'Back up to the stateroom for her evening gloves' }).until(200, 'press', { note: 'Pulling on long white gloves' });
    a.m.at(bx - 0.8, by, 1).pose('press', 26, { note: 'Fighting a collar stud' }).walkTo(down.slice(0, 5), { speed: 0.8, note: 'Down the Grand Staircase' })
      .pose('listen', 8).walkTo(down.slice(5).concat([[102.0, y('D', 102.0)]]), { speed: 0.8 })
      .pose('sit+drink', 44, { facing: -1, note: 'Sherry, and talk of the ship\'s fine run today: 546 miles noon to noon' })
      .walkTo([[96.2, y('D', 96.2)], [91.0, y('D', 91)]].concat(gsUp('D', 'B')).concat([[bx - 0.8, by]]), { speed: 0.9, note: 'Following his wife back upstairs' }).until(200, 'stand', { note: 'Waiting, watch in hand' });
    a.k.at(bx + 0.6, by, -1).pose('press', 26, { note: 'Fastening the necklace' }).pose('stand', 2).walkTo([[84.8, by]], { speed: 0.7 }).until(200, 'stir', { note: 'Folding the day clothes into the wardrobe' });
  } });

  /* ---- S8 children chase a hoop on the forward well deck; the lookout waves back ---- */
  var hoopKeys = [[0, 39.2], [4.8, 51.2], [7.5, 51.2], [12.3, 39.2], [60, 39.2]];
  var hoopX = function (u) { for (var i = 1; i < hoopKeys.length; i++) if (u <= hoopKeys[i][0]) { var a = hoopKeys[i - 1], b = hoopKeys[i]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); } return 39.2; };
  S.story({ name: 'S8 hoop', loop: 60, actors: {
      b: { role: 'Third-class child', name: 'Eino Panula', costume: CO.kid(1650) }, s: { role: 'Third-class child', costume: CO.kid(1651) },
      m: { role: 'Third-class passenger', costume: Cs.edwLady(1652, { hat: 'headscarf', garmentColor: '#5a4a5a' }) } }, script: function (a) {
    a.b.at(39.2, y('C', 39.2), 1).walkTo([[51.2, y('C', 51.2)]], { speed: 2.5, note: 'Bowling a hoop down the well deck' }).pose('cheer', 2.7)
      .walkTo([[39.2, y('C', 39.2)]], { speed: 2.5 }).pose('stand', 2).walkTo([[40.6, y('C', 40.6)]], { speed: 1.2 })
      .pose('pointUp', 6, { note: 'Staring up at the crow\'s nest, 16 m above the deck. The lookout waves.' }).pose('wave', 3).walkTo([[39.2, y('C', 39.2)]], { speed: 1.2 }).until(60, 'talk');
    a.s.at(38.4, y('C', 38.4), 1).walkTo([[50.4, y('C', 50.4)]], { speed: 2.45, note: 'Chasing her brother and the hoop' }).pose('cheer', 2.9).walkTo([[38.4, y('C', 38.4)]], { speed: 2.45 }).until(28, 'stand').pose('pointUp', 6).until(60, 'cheer');
    a.m.at(37.9, y('C', 37.9), 1).until(14, 'stand', { note: 'Watching the children from the foot of the forecastle ladder' }).pose('wave', 3, { note: '"Not so near the rail!"' }).until(60, 'stand');
  } });
  S.mid({ z: 52, name: 'hoop', minPx: 7, bbox: [38, 10, 53, 13.5] }, function (g, t) {
    var x = hoopX(XS.loop(t, 60) * 60) + 0.55, yy = Y('C', x) + 0.33; g.circle(x, yy, 0.32, { stroke: '#8a5a32', lw: 'fine' }); if (g.px > 20) g.line(x - 0.6, yy + 0.3, x - 0.25, yy + 0.05, { stroke: '#6b4a2a', lw: 'hair' });
  });

  /* ---- S10 the Sea Post Office: sorting, bagging, a full bag lowered to the mail room ---- */
  S.story({ name: 'S10 mail', loop: 80, actors: {
      a: { name: 'Oscar Woody', role: 'Sea Post clerk (US)', costume: CO.clerk(1660) }, b: { name: 'Jago Smith', role: 'Sea Post clerk (British)', costume: CO.clerk(1661) } }, script: function (a) {
    a.a.at(45.9, y('G', 45.9), -1).pose('reach', 14, { note: 'Sorting letters into the pigeon-holes: about 3,400 sacks of mail aboard' }).pose('strap', 4, { note: 'Tying a bundle for New York' })
      .walkTo([[47.6, y('G', 47.6)]], { speed: 0.8 }).pose('reach', 3, { note: 'Dropping it in a bag on the hanging frame' }).pose('strap', 5, { note: 'The bag is full: sealing it with lead' }).carry('sack', 'back', '#b9a27a')
      .walkTo([[49.3, y('G', 49.3)], [48.75, -4.29]], { note: 'Lowering the bag down the iron stair to the mail room' }).walkTo([[45.6, -4.29]], { speed: 0.9 }).pose('reach', 2, { note: 'Stacking it with the registered mail' }).carry(null)
      .pose('stand', 2).carry('sack', 'back', '#d9c9a0').walkTo([[48.75, -4.29], [49.3, y('G', 49.3)]], { note: 'Hauling up a fresh unsorted bag' }).walkTo([[47.4, y('G', 47.4)]], { speed: 0.8 })
      .pose('reach', 3, { note: 'Tipping a cascade of letters onto the sorting table' }).carry(null).walkTo([[45.9, y('G', 45.9)]], { speed: 0.8 }).until(80, 'reach');
    a.b.at(44.2, y('G', 44.2), -1).until(80, 'write', { note: 'Sorting at the second rack, ticking each bag on the way-bill. Five clerks work 13-hour days.' });
  } });

  /* ---- S11 the stand-by quartermaster reads the taffrail log at the stern and telephones the bridge ---- */
  S.story({ name: 'S11 taffrail log', loop: 240, actors: { q: { name: 'George Rowe', role: 'Quartermaster', costume: CO.seaman(1670, { garment: 'longcoat', garmentColor: '#1f2a44' }) } }, script: function (a) {
    a.q.at(62.35, y('boat', 62.35), 1).wait(40, 'stand', { note: 'Stand-by quartermaster in the wheelhouse' }).walkTo([[72.8, y('boat', 72.8)]], { speed: 1.2, note: 'Off to the stern to read the patent log' })
      .note('Aft along the whole boat deck and down through the second-class entrance: 200 m').hide(105).teleport(236.0, y('B', 236.0))
      .walkTo([[265.6, y('B', 265.6)]], { speed: 1.2, note: 'Across the poop to the taffrail' }).pose('inspect', 8, { note: 'Reading the Walker log: the rotor trailing 100 m astern counts the miles run' })
      .pose('write', 5, { note: 'Noting the reading: 260 miles since noon' }).walkTo([[259.2, y('B', 259.2)]], { speed: 1.0 }).pose('phone', 8, { note: 'Telephoning the reading to the bridge from the docking bridge' })
      .walkTo([[236.0, y('B', 236.0)]], { speed: 1.2 }).note('Back to the bridge').hide(40).teleport(72.8, y('boat', 72.8)).walkTo([[62.35, y('boat', 62.35)]], { speed: 1.2 }).until(240, 'stand');
  } });

  /* ---- S12 a Turkish bath circuit, with a plunge in the swimming bath ---- */
  var F = function (x) { return Y('F', x); }, W = function (x) { return Y(0.2, x); };
  S.story({ name: 'S12 turkish bath', loop: 170, actors: { b: { name: 'Colonel Archibald Gracie', role: 'First-class passenger', costume: CO.bather(1680) },
      att: { role: 'Turkish-bath attendant', costume: CO.stew(1681, { top: '#f4f1e4' }) } }, script: function (a) {
    a.b.at(88.0, F(88), -1).pose('sit', 6, { note: 'Starting the circuit in the Moorish cooling room' }).walkTo([[84.6, F(84.6)]], { speed: 0.7, note: 'Into the temperate room' })
      .pose('sit', 18, { note: 'Temperate room, about 50 °C' }).walkTo([[82.4, F(82.4)]], { speed: 0.7 }).pose('sit', 18, { note: 'Hot room: dry air at 70 °C' })
      .walkTo([[80.2, F(80.2)]], { speed: 0.7 }).pose('sit', 10, { note: 'Lost in the cloud of the steam room' }).walkTo([[92.25, F(92.25)]], { speed: 0.8, note: 'Past the shampooing slab to the electric bath' })
      .pose('stand', 16, { note: 'In the electric bath cabinet: bathed in the heat of 48 light bulbs' }).walkTo([[79.2, F(79.2)]], { speed: 1.0, note: 'Off for a plunge in the swimming bath' })
      .note('Along the F-deck corridor past the uptake casing').hide(7).teleport(70.2, F(70.2)).walkTo([[69.6, W(69.6)]], { gait: 'swim', speed: 1.0, note: 'In he goes: sea water, warmed' })
      .walkTo([[62.2, W(62.2)]], { gait: 'swim', speed: 0.8, note: 'One length of the pool: 9 m' }).walkTo([[69.6, W(69.6)]], { gait: 'swim', speed: 0.8 }).teleport(70.2, F(70.2)).pose('stand', 3, { note: 'Wrapped in a towel' })
      .hide(7).teleport(79.2, F(79.2)).walkTo([[87.4, F(87.4)]], { speed: 0.9, note: 'Back to a couch in the cooling room' }).until(170, 'sit+drink', { note: 'Turkish coffee on a couch, as the attendant promised' });
    a.att.at(89.9, F(89.9), -1).until(141, 'stand', { note: 'Waiting with towels. A ticket costs 4 shillings.' }).walkTo([[88.1, F(88.1)]], { speed: 0.6 }).carry('tray').pose('reach', 4, { note: 'Bringing a cup of Turkish coffee' }).carry(null).walkTo([[89.9, F(89.9)]], { speed: 0.6 }).until(170, 'stand');
  } });

  /* ---- S14 third-class tea service: plates dealt down a table, tea poured from an enamel pot ---- */
  S.story({ name: 'S14 third-class tea', loop: 70, actors: { s: { role: 'Third-class steward', costume: CO.stew(1690, { top: '#f4f1e4' }) } }, script: function (a) {
    a.s.at(142.3, F(142.3), -1).pose('press', 3, { note: 'At the serving hatch: a stack of twelve plates and a 2-gallon enamel teapot' }).carry('tray')
      .walkTo([[128.4, F(128.4)], [126.4, F(126.4)]], { speed: 1.0, note: 'Through the watertight door in bulkhead H' }).walkTo([[123.6, F(123.6)]], { speed: 0.9 })
      .pose('stir', 2, { note: 'Dealing plates down the table like cards' }).walkTo([[121.2, F(121.2)]], { speed: 0.5 }).pose('stir', 2).walkTo([[119.0, F(119.0)]], { speed: 0.5 }).pose('reach', 2).carry('jug')
      .walkTo([[122.4, F(122.4)]], { speed: 0.4, note: 'Pouring tea into the mugs held up along the row' }).pose('stir', 3).carry('tray')
      .walkTo([[126.4, F(126.4)], [128.4, F(128.4)], [142.3, F(142.3)]], { speed: 1.0, note: 'Back to the hatch with the empties' }).carry(null).until(70, 'stand');
  } });

  /* ---- A1: the lookouts change in the crow's nest, climbing the ladder inside the foremast ---- */
  var mx = function (yy) { return T.mastX(0, yy); }, BY = 13.1, NY = 28.5;
  var climbUp = [[35.4, Y('B', 35.4)], [mx(BY) + 0.05, BY + 0.05], [mx(NY) - 0.3, NY], [37.6, NY]];
  var LKC = [{ hat: 'flatcap', hatColor: '#3a3a40', hair: '#c8a060' }, { hat: 'none', hair: '#1a1410', beard: true }, { hat: 'beret', hair: '#7a4a2a', moustache: true }, { hat: 'cap', hair: '#2a2420' }];
  var lk = {}; ['n0', 'n1', 'o0', 'o1'].forEach(function (k, i) { lk[k] = { role: i < 2 ? 'Lookout, oncoming' : 'Lookout, going below', costume: CO.seaman(i < 2 ? 1700 + i : 97 + i - 2, Object.assign({ garment: 'longcoat', garmentColor: i < 2 ? '#2a3550' : '#1f2a44' }, LKC[i])),
    name: i === 2 ? 'Archie Jewell' : i === 3 ? 'George Symons' : undefined }; });
  /* staggered so that no more than three men are ever in the nest and nobody passes on the ladder:
     Lee climbs (6-21), Jewell goes down (24-38), Fleet climbs (39-54), Symons goes down (57-71) */
  var START = [6, 39], LEAVE = [24, 57];
  S.story({ name: 'A1 lookouts', actors: lk, clock: function () { return S.actionRunning('watch') ? S.actionTime('watch') : null; }, idleHidden: true, loop: false, script: function (a) {
    [a.n0, a.n1].forEach(function (p, i) { p.at(30.5 + i * 1.2, Y('B', 30.5 + i * 1.2), 1).until(START[i], 'stand', { note: i ? 'Waiting at the foot of the mast until the ladder is clear' : 'Turned out for the lookout' }).walkTo(climbUp.slice(0, 3), { speed: 1.2, note: 'Up the iron ladder inside the hollow foremast: 15 m' })
      .walkTo([[37.9 - i * 0.4, NY]], { speed: 0.6 }).until(75, 'salute', { note: 'In the crow\'s nest: "Keep a sharp lookout for small ice and growlers"' }); });
    [a.o0, a.o1].forEach(function (p, i) { p.at(37.85 - i * 0.35, NY, -1).until(LEAVE[i] - 2, 'stand', { note: 'Handing over the watch' }).pose('talk', 2)
      .walkTo([[mx(NY) - 0.3, NY], [mx(BY) + 0.05, BY + 0.05], [34.5 - i, Y('B', 34.5 - i)]], { speed: 1.2, note: 'Down inside the mast, frozen after two hours aloft' }).until(75, 'stand'); });
  } });
  /* the hollow foremast drawn cut open while the lookouts climb */
  S.mid({ z: 42, name: 'mast tube', minPx: 5, bbox: [35, 12.8, 39.5, 28.8] }, function (g) {
        var p0 = mx(BY), p1 = mx(NY - 0.1); g.poly([p0 - 0.3, BY, p0 + 0.3, BY, p1 + 0.2, NY - 0.1, p1 - 0.2, NY - 0.1], { fill: '#f0dcae', stroke: INK, lw: 'fine' });
    if (g.px > 10) { var c = g.ctx, yy; c.beginPath(); for (yy = BY + 0.3; yy < NY - 0.2; yy += 0.3) { var xx = mx(yy); c.moveTo(xx - 0.16, yy); c.lineTo(xx + 0.16, yy); } g.paint({ stroke: '#6a4a2a', lw: 'fine' }); }
  });

  /* ---- crowd LOD: below 20 px/m (figures under ~35 px tall) about half of the anonymous, stationary extras are left out,
     so the wide views stay inside the 4 ms script budget. Named people, walkers, wanderers and story actors always draw. ---- */
  S.people.forEach(function (p) { var o = p.o || {}; if (o.name || o.route || p.story || !o.at || typeof o.at === 'function' || o.critter || o.minPx) return;
    if (XS.hash(p.id, 17) < 0.62) p.item.minPx = 20; });
});
