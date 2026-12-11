XS.part('towerbridge', function (S) {
  var T = S.T, st = S.state;
  /* hotspots: [x, y, title, text, stats, minPx, priority, dossier no.] (dossier section 7) */
  var H = [
    [
    0.0,
    9.9,
    "Where the leaves meet",
    "Two bascule leaves each reach 100 ft (30.5 m) from their pier to meet at mid-river, closing a 200 ft (61 m) gap. When shut they are locked nose to nose by four hydraulic bolts.",
    [
    [
    "Opening",
    "61 m"
    ],
    [
    "Each leaf overhang",
    "30.5 m"
    ]
    ],
    0,
    8,
    1
    ],
    [
    1.8,
    9.3,
    "Nose bolts",
    "Four tapered steel bolts carried in the south leaf are shot by small hydraulic cylinders into sockets in the north leaf, so the two noses cannot move apart or step under a passing wheel. The cabin levers cannot admit water to the lifting engines until an indicator shows the bolts withdrawn.",
    null,
    16,
    5,
    2
    ],
    [
    -34.5,
    7.3,
    "The pivot shaft",
    "Each leaf turns on one solid steel shaft 21 in (53 cm) thick and 48 ft (14.6 m) long weighing about 25 tons. It rides on rings of steel rollers carried by eight girders spanning the pier.",
    [
    [
    "Diameter",
    "0.53 m"
    ],
    [
    "Length",
    "14.6 m"
    ],
    [
    "Mass",
    "≈25 t"
    ]
    ],
    0,
    8,
    3
    ],
    [
    -47.0,
    6.6,
    "Counterweight box",
    "The short tail of each leaf carries about 350–380 tons of lead and cast iron (sources differ). It balances the long arm so exactly that the engines only fight friction, inertia and wind.",
    [
    [
    "Ballast",
    "≈350–380 tons"
    ],
    [
    "Whole leaf",
    "≈1,100–1,200 tons"
    ]
    ],
    8,
    5,
    4
    ],
    [
    -42.0,
    -3.0,
    "Bascule chamber",
    "The French word bascule means see-saw. As the roadway arm rises, the tail swings down through a quarter-circle into this brick cavern inside the pier, its floor about 9 m below high water.",
    null,
    0,
    8,
    5
    ],
    [
    -36.5,
    18.0,
    "Rack quadrant",
    "A toothed steel arc of about 13 m radius is riveted to each outer girder of the leaf; two per leaf. Turning the pinions against the racks rotates the whole leaf. (Its exact placing here is reconstructed.)",
    null,
    8,
    5,
    6
    ],
    [
    -47.6,
    5.0,
    "Pinions",
    "Eight pinions about 1 m across, four to each leaf, drive the racks. They are the only part of the original drive still at work today.",
    null,
    16,
    5,
    7
    ],
    [
    -44.9,
    4.0,
    "Hydraulic bascule engines",
    "Each pier holds two pairs of three-cylinder water engines with plungers 8½ in and 7½ in in diameter. Either pair can work its leaf alone, so one breakdown never stops the bridge.",
    [
    [
    "Engines",
    "8 in all"
    ],
    [
    "Working pressure",
    "750 lb/in² (5.2 MPa)"
    ]
    ],
    8,
    5,
    8
    ],
    [
    -34.0,
    -8.3,
    "Hydraulic buffers",
    "Should a driver overrun, automatic valves cut off the water near each end of the travel, and beyond those the leaf lands on water-filled buffers like the recoil cylinders of a naval gun.",
    null,
    16,
    5,
    9
    ],
    [
    -43.5,
    -3.0,
    "Pier accumulators",
    "Two of the bridge's six accumulators stand in each pier, close to the engines, so that full pressure is on hand the instant the valve opens instead of arriving down the mains: over 100 m of pipe from the engine house to the south pier, and nearly 400 m (up the towers and over the walkway) to the north pier.",
    null,
    8,
    5,
    10
    ],
    [
    150.0,
    18.0,
    "Engine-house accumulators",
    "Each ram is 20 in (51 cm) across. To press water to 750 lb/in² it has to carry a weight case of roughly 100 tons, which the pumps lift and gravity lets down.",
    [
    [
    "Ram",
    "20 in"
    ],
    [
    "Load",
    "≈105 tons each (calculated)"
    ]
    ],
    0,
    8,
    11
    ],
    [
    150.0,
    25.5,
    "Accumulator tower",
    "The three-storey brick tower on the east side of the southern approach exists only to give the weight cases room to rise. A chain from the cases throttles the pumping engines as they near the top.",
    null,
    8,
    5,
    12
    ],
    [
    144.8,
    31.0,
    "Chimney",
    "The square, slightly tapering stack beside the accumulator tower carried away the boiler smoke. The boilers could burn around 20–25 tons of coal in a week.",
    null,
    8,
    5,
    13
    ],
    [
    165.0,
    2.5,
    "Pumping engine No. 1",
    "A horizontal tandem-compound steam engine of 360 hp by Sir W. G. Armstrong, Mitchell & Co. of Elswick, Newcastle. Steam works first in the small high-pressure cylinder, then again in the large low-pressure one on the same rod.",
    [
    [
    "Power",
    "360 hp"
    ],
    [
    "Built",
    "1894"
    ]
    ],
    0,
    8,
    14
    ],
    [
    158.9,
    2.5,
    "Force pumps",
    "The piston rod runs straight on through the cylinders into the pump plungers, so every stroke of steam is a stroke of water at 750 lb/in², fifteen times the pressure of a London water main of the day (approx).",
    null,
    16,
    5,
    15
    ],
    [
    167.0,
    2.5,
    "Flywheel",
    "The heavy flywheel carries the engine over its dead centres and evens out the turning effort. The flywheels are painted green and bear the maker's crest on the boss.",
    null,
    16,
    5,
    16
    ],
    [
    177.8,
    2.5,
    "Engine No. 2 and the standby rule",
    "Two engines were installed but one could do the work; the other stood ready in steam. A third, of 150 hp, was added in 1941–42 as wartime insurance and is now preserved in Norfolk.",
    null,
    8,
    5,
    17
    ],
    [
    166.0,
    3.6,
    "Governor",
    "Spinning weights fly outward as the engine speeds up and close the steam supply, holding the engine at a steady pumping speed, here about 36 revolutions a minute (a reconstructed figure).",
    null,
    16,
    5,
    18
    ],
    [
    188.0,
    3.5,
    "Lancashire boiler",
    "A Lancashire boiler is a long riveted drum with two furnace tubes running through the water from end to end. Coal burns on grates inside the tubes; the hot gas then passes back under and along the sides of the shell before reaching the chimney.",
    [
    [
    "Shell",
    "≈30 ft × 7 ft 6 in (9.1 × 2.3 m) (approx)"
    ]
    ],
    0,
    8,
    19
    ],
    [
    192.7,
    3.3,
    "Furnace doors",
    "Stokers fed each fire little and often by hand, working in shifts round the clock, since a ship could call for the bridge at any hour.",
    null,
    16,
    5,
    20
    ],
    [
    192.8,
    4.1,
    "Gauge glass",
    "The glass tube shows the water level inside the boiler. Letting the level fall below the furnace crowns was the surest way to a boiler explosion.",
    null,
    16,
    5,
    21
    ],
    [
    203.0,
    3.0,
    "Coal store",
    "Coal came up the river by lighter and through the streets by cart, and was wheeled to the boilers in small trucks on rails.",
    null,
    8,
    5,
    22
    ],
    [
    150.0,
    3.0,
    "Pressure manifold",
    "Here the pump deliveries, the two engine-house accumulators and the outgoing mains meet. A weighted relief valve protects the system if the cases reach the top of their stroke.",
    null,
    8,
    5,
    23
    ],
    [
    100.0,
    7.4,
    "High-pressure mains",
    "Two 6 in pipes with flexible joints carry pressure water along the southern span to the south pier. A 7 in pipe brings the spent water back to be pumped again.",
    [
    [
    "Pressure pipes",
    "2 × 6 in"
    ],
    [
    "Return",
    "1 × 7 in"
    ]
    ],
    8,
    5,
    24
    ],
    [
    0.0,
    43.25,
    "The long way round",
    "To reach the north pier the pressure pipes climb the south tower, cross the river under the high-level footway 43 m up, and descend the north tower. No pipe could cross at road level: the road opens.",
    null,
    8,
    5,
    25
    ],
    [
    -43.5,
    26,
    "Hydraulic passenger lift",
    "Each tower had two lifts with cars 13 ft by 6 ft holding 20–25 people. A short hydraulic ram pulls chains over multiplying pulleys, hauling 20 to 25 passengers up 35 m in about a minute and a half.",
    [
    [
    "Lifts",
    "4"
    ],
    [
    "Capacity",
    "20–25 each"
    ]
    ],
    0,
    8,
    26
    ],
    [
    -38.1,
    14.0,
    "Lift \"jigger\"",
    "The ram moves only about 3.5 m; ten falls of chain multiply that tenfold. The same accumulators that raise the bridge raise the passengers.",
    null,
    16,
    5,
    27
    ],
    [
    -46.0,
    30.0,
    "Tower stairs",
    "Free to all, and about 200 steps from the roadway to the walkway. Most people simply waited the few minutes for the bridge to close.",
    null,
    8,
    5,
    28
    ],
    [
    0.0,
    44.5,
    "High-level footways",
    "Two covered footbridges 10 ft wide let pedestrians cross while the bascules were up. They were closed in 1910, little used and with a poor reputation, and reopened to visitors in 1982.",
    [
    [
    "Height",
    "floor ≈143 ft (43.6 m) above high water"
    ],
    [
    "Clear headway beneath",
    "≈140 ft (42.7 m) above high water to the underside (Wolfe Barry)"
    ]
    ],
    0,
    8,
    29
    ],
    [
    -26.0,
    46.0,
    "Cantilever and suspended span",
    "Each footbridge is built as two 55 ft cantilevers reaching out from the towers with a 120 ft girder hung between their tips: 230 ft in all.",
    null,
    8,
    5,
    30
    ],
    [
    10.0,
    46.0,
    "The high-level ties",
    "The side-span chains pull the tower tops landward with enormous force. Two flat steel ties, each 301 ft long and built of eight plates 2 ft deep and 1 in thick, run through the walkways and link the north and south chains so the pulls balance each other.",
    [
    [
    "Length",
    "91.7 m"
    ]
    ],
    8,
    5,
    31
    ],
    [
    -45.9,
    46.0,
    "Chain-to-tie pin",
    "Chain and tie meet on a pin about 30 in (76 cm) thick resting on rollers, which lets the joint creep to and fro as the steel expands in the sun and as loads cross.",
    null,
    16,
    5,
    32
    ],
    [
    -78.0,
    27.0,
    "Suspension \"chains\"",
    "They are not chains but stiffened steel girders: each has an upper and lower boom braced with diagonals so that it will not flex under a passing wagon as a simple chain would. Each side span is 270 ft (82.3 m).",
    null,
    0,
    8,
    33
    ],
    [
    -108.0,
    10.3,
    "Two links, one hinge",
    "Every chain is made of a short link from the abutment tower and a long link from the main tower, pinned together near the roadway.",
    null,
    8,
    5,
    34
    ],
    [
    -97.0,
    9.0,
    "Suspension rods",
    "Solid steel rods 5½ to 6 in thick hang the cross-girders of the deck from the chains. Each was tested with a pull of 200 tons before leaving the works.",
    null,
    16,
    5,
    35
    ],
    [
    -92.0,
    7.6,
    "Cross girders",
    "The side-span deck sits on girders 61 ft long weighing 22 tons apiece, topped with steel troughs, concrete and wood-block paving that was kind to hooves and quiet under iron tyres.",
    null,
    8,
    5,
    36
    ],
    [
    -160.0,
    -2.0,
    "Anchorage",
    "The chains' pull ends in the ground. At the north end the land ties are pinned to a girder 40 ft long and 4 ft square buried in a mass of concrete.",
    null,
    8,
    5,
    37
    ],
    [
    -41.0,
    55.0,
    "Stone over steel",
    "The towers look medieval but are steel-framed. The Cornish granite and Portland stone are a skin that carries only its own weight, added to harmonise with the Tower of London next door.",
    [
    [
    "Tower height",
    "213 ft (65 m)"
    ]
    ],
    0,
    8,
    38
    ],
    [
    -35.05,
    34.0,
    "Tower columns",
    "Four octagonal steel columns 5 ft 6 in across stand in each tower, tied by plate girders 6 ft deep at each landing and cross-braced against a design wind of 56 lb per square foot.",
    null,
    8,
    5,
    39
    ],
    [
    -41.0,
    14.0,
    "The archway",
    "The road passes through each tower under a tall arch. The opening span's carriageway is 32 ft wide with two footways of 8 ft 6 in.",
    null,
    8,
    5,
    40
    ],
    [
    -33.5,
    10.0,
    "Chain barrier",
    "Before a lift a constable stretched a chain across the entrance to each pier. A small hydraulic cylinder pulled it taut, and only then was the cabin lever for the bolts unlocked.",
    null,
    16,
    5,
    41
    ],
    [
    -34.6,
    11.8,
    "Control cabin",
    "The levers are interlocked like those of a railway signal box: signals, barriers, bolts and lifting valves can only be worked in the safe order. Indicators show whether the bolts are home and the accumulators full.",
    null,
    8,
    5,
    42
    ],
    [
    -31.5,
    21,
    "Semaphore signal",
    "By day a red semaphore arm on each cabin told ships whether the bridge was open; by night red lights meant shut and green lights open. In fog a gong was beaten.",
    null,
    8,
    5,
    43
    ],
    [
    0.0,
    30.0,
    "Asking for the bridge",
    "A ship wanting the bridge hoisted a black ball at least 2 ft across (two red lights at night). River traffic has legal priority over road traffic to this day.",
    null,
    8,
    5,
    44
    ],
    [
    20.0,
    -0.5,
    "The standby tug",
    "The Act of Parliament obliged the Corporation to keep a steam tug on station to help any vessel in difficulty at the bridge. The duty lasted into the 1960s.",
    null,
    8,
    5,
    45
    ],
    [
    0.0,
    20.0,
    "A minute to open",
    "In the 1890s the leaves swung through about 82–86° (sources differ) in about a minute to a minute and a half, their tips moving at around 2 ft a second. Including clearing the road, a lift held up traffic for about six minutes.",
    [
    [
    "Lifts in first year",
    "6,160"
    ],
    [
    "≈17 a day"
    ]
    ],
    0,
    8,
    46
    ],
    [
    0.0,
    2.0,
    "Headway",
    "Shut, the bridge clears high water by about 29 ft (8.8 m) at the centre, enough for barges and small steamers. Open, there is about 140 ft (42.7 m) under the walkways.",
    null,
    8,
    5,
    47
    ],
    [
    -41.0,
    -13.0,
    "Caisson foundations",
    "Each pier stands on twelve wrought-iron caissons, bottomless boxes sunk through the river bed by digging inside them. The big ones are 28 ft square. They went about 21 ft into the bed, 5 to 10 ft into London Clay.",
    null,
    0,
    8,
    48
    ],
    [
    -54.5,
    -17.3,
    "Undercut footing",
    "Below the caissons' cutting edge the clay was dug another 7 ft down and 5 ft outward and filled with concrete, spreading the load. Each pier was designed to carry 70,000 tons without settling.",
    null,
    16,
    5,
    49
    ],
    [
    -41.0,
    -6.0,
    "A pier the size of a church",
    "Each pier is 185 ft long and 70 ft wide: bigger in plan than many parish churches. The Act allowed no more, and required 160 ft of clear channel to be left open during the eight years of building.",
    null,
    8,
    5,
    50
    ],
    [
    -29.8,
    -4.0,
    "Granite facing",
    "Courses of Cornish granite 2 to 2½ ft thick face the piers over brickwork and concrete.",
    [
    [
    "Whole bridge",
    "235,000 cu ft of granite and Portland stone"
    ],
    [
    "31 million bricks"
    ]
    ],
    16,
    5,
    51
    ],
    [
    0.0,
    -12.5,
    "London Clay",
    "Stiff blue-grey clay about 50 million years old underlies London. Watertight and firm, it is the same stratum that made the tube railways possible.",
    null,
    8,
    5,
    52
    ],
    [
    10.0,
    -10.2,
    "Thames ballast",
    "A bed of flint gravel and sand left by the ice-age river lies over the clay. Dredged \"Thames ballast\" went into the concrete of half Victorian London.",
    null,
    16,
    5,
    53
    ],
    [
    -126.0,
    -3.0,
    "Tideway",
    "Here the Thames is an arm of the sea. Spring tides rise and fall about 6.5 m twice a day; the greatest range recorded at the time was 25 ft.",
    null,
    8,
    5,
    54
    ],
    [
    -138.0,
    -2.0,
    "Dead Man's Hole",
    "A recess by the north abutment steps where bodies taken from the river were laid out until claimed.",
    null,
    16,
    5,
    55
    ],
    [
    128.0,
    -3.0,
    "Mudlarks",
    "Children and the very poor worked the foreshore at low water for coal, rope, copper nails and anything else that would sell for a few pence.",
    null,
    8,
    5,
    56
    ],
    [
    130.0,
    0.0,
    "Coal lighter",
    "A dumb barge with no engine or sail, carrying up to about 80 tons, worked up on the tide by a lighterman with long sweeps.",
    null,
    8,
    5,
    57
    ],
    [
    -80.0,
    0.0,
    "Driving a barge",
    "Licensed lightermen \"drove\" loaded barges by the tide alone, steering with a pair of oars up to 9 m long. The flood carried them up, the ebb down.",
    null,
    8,
    5,
    58
    ],
    [
    -16,
    3,
    "Thames sailing barge",
    "Flat-bottomed, with tan sails and leeboards, sailed by a man and a boy. Her mast lowers in a tabernacle so she can \"shoot\" bridges without stopping, and without troubling Tower Bridge to open.",
    null,
    8,
    5,
    59
    ],
    [
    0.0,
    35.0,
    "Barque under tow",
    "Deep-sea sailing ships still came up to the Pool in the 1890s, towed by tugs with their sails furled. Their masts are why the bridge had to open rather than merely arch over.",
    null,
    8,
    5,
    60
    ],
    [
    60.0,
    0.0,
    "Pool of London",
    "The stretch below London Bridge was the heart of the port: wharves and warehouses lined both banks and ships lay at buoys in tiers. Tower Bridge had to cross it without shutting it.",
    null,
    8,
    5,
    61
    ],
    [
    -92.0,
    13.0,
    "Gas lamps",
    "The bridge was lit by gas. Lamplighters made the round at dusk and dawn.",
    null,
    8,
    5,
    62
    ],
    [
    -100.0,
    9.0,
    "Horse bus",
    "A two-horse omnibus carried 26 passengers, twelve inside and fourteen on the roof seats. About 8,000 vehicles and 60,000 walkers crossed daily in the first year.",
    null,
    8,
    5,
    63
    ],
    [
    70.0,
    9.0,
    "Hansom cab",
    "The two-wheeled cab with its driver perched behind was London's taxi. A good horse trotted it along at about 8 mph.",
    null,
    8,
    5,
    64
    ],
    [
    20.0,
    9.5,
    "Clearing up",
    "Two men were employed simply to sweep horse droppings from the bascules, which otherwise slid down the road when it tilted.",
    null,
    16,
    5,
    65
    ],
    [
    226.0,
    3.0,
    "Stables",
    "Horses were kept under the southern approach, with a blacksmith nearby, to help with heavy loads and clear obstructions.",
    null,
    8,
    5,
    66
    ],
    [
    213.0,
    3.0,
    "Workshop",
    "The eighty-strong staff included carpenters, plumbers and a blacksmith as well as the fifty or so men who worked the machinery. Leather cup-packings for the hydraulic rams were made and fitted here.",
    null,
    8,
    5,
    67
    ],
    [
    238.0,
    3.0,
    "Mess room",
    "The bridge was manned round the clock in shifts. A resident cook fed the men.",
    null,
    8,
    5,
    68
    ],
    [
    138.5,
    18.5,
    "Bridge Master",
    "The Bridge Master, at first a naval officer, commanded the traffic of road and river, while the Superintendent Engineer answered for the machinery. Both lived on the bridge.",
    null,
    8,
    5,
    69
    ],
    [
    41,
    31,
    "Engineer's office",
    "John Wolfe Barry was the engineer and Horace Jones the architect; Jones died in 1887 and the towers were finished to George Stevenson's more Gothic detail. Barry's partner on the calculations was Henry Marc Brunel, son of Isambard.",
    null,
    8,
    5,
    70
    ],
    [
    -138.7,
    21.0,
    "Abutment tower",
    "The smaller towers on each shore carry the landward ends of the chains over rollers and down to the anchorages.",
    null,
    8,
    5,
    71
    ],
    [
    -41.0,
    62.0,
    "Roofs and finials",
    "Slate roofs, iron cresting and stone turrets top a structure that used some 11,000 tons of steel in its towers and walkways.",
    [
    [
    "All iron and steel",
    "nearly 12,000 tons"
    ]
    ],
    8,
    5,
    72
    ],
    [
    -60.0,
    20.0,
    "Chocolate brown",
    "In its early years the ironwork was painted a chocolate brown. The red, white and blue dates from the Queen's Silver Jubilee in 1977.",
    null,
    8,
    5,
    73
    ],
    [
    175.0,
    9.0,
    "The southern approach",
    "The approach climbs at 1 in 40, the northern at 1 in 60. The whole crossing with approaches is about half a mile long.",
    null,
    8,
    5,
    74
    ],
    [
    0.0,
    60.0,
    "Opening day",
    "The Prince of Wales opened the bridge on 30 June 1894, eight years after the foundation stone. It had cost £1,184,000 and the labour of 432 men at a time; ten died building it.",
    null,
    8,
    5,
    75
    ],
    [
    -70.0,
    24.0,
    "Painters",
    "Repainting never really stopped: with thousands of tons of exposed steel beside a tidal, smoky river, rust was the bridge's oldest enemy.",
    null,
    8,
    5,
    76
    ],
    [
    165.0,
    0.2,
    "Smoke flue",
    "A brick tunnel under the engine-room floor leads the boiler gases to the foot of the chimney.",
    null,
    16,
    5,
    77
    ],
    [
    -44.8,
    25.0,
    "From water to oil",
    "In 1974–76 the steam plant gave way to electric pumps driving oil-hydraulic motors on the original pinions. The old engines are kept on show beneath the southern approach.",
    null,
    8,
    5,
    78
    ]
    ];
  var follow = { 45: function () { return [T.tugX(), st.tide + 4.5]; }, 59: function (t) { var z = T.bargeZ(t), d = T.depth(Math.max(z, -50)); return [-16 * d.s, d.wl + 3 * d.s]; } };
  H.forEach(function (h) {
    var o = { x: h[0], y: h[1], title: h[2], text: h[3], priority: h[6] };
    if (h[4]) o.stats = h[4]; if (h[5]) o.minPx = h[5]; if (follow[h[7]]) o.at = follow[h[7]];
    S.hotspot(o);
  });
  /* zone captions */
  [[-41, 62, 22, 'North Tower'], [41, 62, 22, 'South Tower'], [0, 24, 60, 'The Opening Span'], [-88, 36, 80, 'North Side Span'], [88, 36, 80, 'South Side Span'],
   [0, 50.5, 60, 'High-Level Walkways'], [-210, 30, 110, 'North Approach'], [215, 36, 110, 'South Approach'], [0, -4.5, 36, 'River Thames'], [0, -34, 50, 'London Clay']].forEach(function (z) {
    S.zone({ x: z[0], y: z[1], w: z[2], title: z[3], maxPx: 9, size: 12 });   // quiet at overview: 12 px caps
  });
  [[-41, -5.5, 14, 'Bascule chamber'], [41, -5.5, 14, 'Bascule chamber'], [-44, 8.9, 10, 'Engine room'], [44, 8.9, 10, 'Engine room'], [150, 7.0, 10, 'Valve house'], [169, 7.0, 20, 'Pumping engines'],
   [194, 7.0, 20, 'Boiler house'], [213, 6.8, 10, 'Workshop'], [226, 6.6, 10, 'Stables'], [238.5, 6.4, 10, 'Mess room'], [251, 6.2, 10, 'Lamp room'], [264, 6.0, 10, 'Let warehouse'],
   [138.7, 27.5, 9, "Bridge Master's tower"], [-138.7, 27.5, 9, 'Watch tower'], [-210, 4.2, 60, 'Bonded vaults'], [150, 28.5, 8, 'Accumulator tower']].forEach(function (z) {
    S.zone({ x: z[0], y: z[1], w: z[2], title: z[3], minPx: 6, maxPx: 40 });
  });
});
