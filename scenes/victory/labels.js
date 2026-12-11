/* HMS VICTORY part: labels.js — zone captions and hotspots H01-H84 (dossier 7). Figure B hotspots (H85-H88) are in figb.js.
   Row: [x, y, title, text, stats, minPx]. minPx 0 = headline pin shown at overview. */
XS.part('victory', function (S) {
  var V = XS.sc_victory;
  /* ---------- zone captions ---------- */
  [[35, 10.6, 16, 'WEATHER DECKS'], [36, 6.2, 14, 'UPPER GUN DECK'], [36, 4.1, 14, 'MIDDLE GUN DECK'], [36, 1.95, 14, 'LOWER GUN DECK'], [24, -0.25, 9, 'ORLOP'], [34.5, -1.95, 9, 'HOLD']].forEach(function (z) {
    S.zone({ x: z[0], y: z[1], w: z[2], title: z[3], minPx: 11, maxPx: 24 });
  });
  [[3, 7.8, 9, "Captain's quarters"], [2.5, 5.8, 11, "Admiral's quarters"], [3.5, 3.7, 9, 'Wardroom'], [15.5, 3.6, 8, "Marines' berth"], [46, 3.6, 7, 'Galley'], [51.5, 5.9, 7, 'Sick berth'],
   [4.5, 1.6, 8, 'Gunroom'], [37, 1.5, 12, 'Mess deck'], [9.5, -0.6, 8, 'Cockpit'], [3, -1.2, 4, 'Bread room'], [20.5, -0.4, 5, 'Sail room'], [34, -0.4, 9, 'Cable tier'], [43.8, -0.3, 4, "Gunner's store"],
   [47.8, -0.3, 4, "Carpenter's store"], [52.5, -0.3, 4, "Boatswain's store"], [9.5, -2.0, 4, 'Spirit room'], [16.4, -1.9, 8, 'After hold'], [25, -1.9, 5, 'Pump well'], [34.5, -2.4, 10, 'Main hold'], [45.8, -1.9, 10, 'Grand magazine'], [53, -1.9, 3, 'Fore peak']].forEach(function (z) {
    S.zone({ x: z[0], y: z[1], w: z[2] * 0.45, title: z[3], minPx: 26, maxPx: 80 });
  });

  /* ---------- hotspots ---------- */
  var H = [
    [25.0, 62.5, 'Main truck', 'The cap of the mainmast stands 205 ft (62.5 m) above the waterline. The mast is built in three overlapping lengths: lower mast, topmast and topgallant mast.', [['Height', '62.5 m']], 0],
    [25.0, 25.4, 'Main top', "A fir platform where topmen work the upper sails. Nelson would not station marksmen in Victory's tops, fearing musket flashes would set the sails alight.", null, 8],
    [27.5, 33.0, 'Main topsail', 'Topsails were the working sails of a ship of the line: set in almost all weathers and reefed as the wind rose. Victory could spread 6,510 square yards (5,440 m²) of canvas in all.', [['Sail area', '5,440 m²']], 6],
    [29.0, 23.2, 'Main yard', 'The largest spar that crosses a mast: 102 ft 4 in (31.2 m) long. Here it is braced round, so you see it foreshortened.', [['Length', '31.2 m']], 8],
    [22.0, 16.0, 'Shrouds and ratlines', 'Heavy tarred hemp shrouds hold each mast against the sideways pull of the sails; the rope rungs across them are ratlines. Victory\'s rigging used about 26 miles (42 km) of rope and 768 blocks.', [['Cordage', '42 km'], ['Blocks', '768']], 8],
    [38.0, 18.0, 'Mainstay', 'The mainstay braces the mainmast forwards. It is roughly 14 cm thick and kept black with Stockholm tar.', null, 10],
    [-3.0, 24.6, 'White Ensign', "Nelson was Vice-Admiral of the White, so his ships wore the White Ensign: St George's cross with the Union in the corner.", null, 6],
    [50.0, 56.2, "Vice-admiral's flag", "A vice-admiral flew his flag at the fore masthead. Nelson's was the white flag with the red St George's cross.", null, 6],
    [2.0, 19.0, 'Driver', "The big fore-and-aft sail on the mizzen, spread by a gaff above and a boom below, helps balance the ship's steering.", null, 8],
    [62.0, 22.0, 'Headsails', 'Jibs and staysails set on the stays ahead of the foremast pull the bow off the wind and help her turn.', null, 8],
    [70.7, 13.8, 'Bowsprit', 'A mast in its own right, angled up about 25 degrees and lashed down to the stem by the rope gammoning. It anchors the stays that hold up the foremast.', null, 8],
    [63.8, 7.0, 'Figurehead', 'Fitted in the 1800–1803 repair: two cupids holding the royal arms under a crown. It replaced a far larger carving of 1765.', null, 0],
    [58.5, 5.9, 'The heads', "The seamen's lavatories: open seats on the gratings over the bow wave, washed by the sea. A handful of seats, perhaps six, served more than 800 men.", null, 10],
    [54.8, 8.3, 'Cathead', 'A stout oak beam jutting from the bow with a three-sheave tackle for hoisting the anchor clear of the side. The anchor is "catted" here, then "fished" flat along the bulwark.', null, 12],
    [52.8, 8.0, '68-pounder carronade', "A short, light gun throwing a 68 lb (31 kg) ball. At Trafalgar Victory's port carronade opened her fire through the stern windows of the French flagship Bucentaure, loaded with a round shot and a keg of 500 musket balls.", [['Bore', '20.4 cm']], 12],
    [46.8, 8.8, 'Galley chimney', 'Smoke from the Brodie stove two decks below leaves here. The cowl is turned away from the wind.', null, 14],
    [42.4, 8.6, "Ship's bell", 'Struck every half hour: one bell for the first half hour of a four-hour watch, up to eight bells at its end.', null, 12],
    [35.0, 8.2, "Ship's boats", 'About half a dozen boats, from the launch (roughly 34 ft, 10.4 m) for anchors and water casks down to the little jolly boat, stowed one inside another on the skid beams over the waist.', [['Launch', 'c. 10.4 m']], 0],
    [36.0, 7.6, 'Hammock nettings', 'Each morning every hammock was lashed, carried up and packed into troughs along the rails, where the rolled canvas helped stop musket balls and splinters.', null, 14],
    [25.0, 8.4, 'Mainmast at the quarterdeck', "Here the lower mast is nearly a metre thick. It is a \"made mast\" of several fir trunks fitted together and bound with iron hoops. Before Trafalgar Nelson had his fleet paint the hoops yellow like the masts, to tell friend from foe in the smoke.", null, 12],
    [18.5, 7.4, 'Where Nelson fell', 'On 21 October 1805, at about 1.15 pm, a musket ball fired from the mizzen top of the French Redoutable struck Nelson here as he paced the quarterdeck with Hardy.', null, 0],
    [16.0, 8.5, 'Officer of the watch', 'A lieutenant commands the deck for each four-hour watch, with the speaking trumpet as his badge of office.', null, 14],
    [10.0, 8.4, 'Steering wheel', 'A double wheel so that four men, or eight in a gale, can heave together. A few turns of the wheel put the rudder hard over. It was shot away early at Trafalgar; the ship was then steered from the tiller three decks below by men hauling on tackles (numbers vary in accounts).', [['Diameter', '1.5 m']], 0],
    [11.5, 8.0, 'Binnacle', 'A cupboard holding two compasses with a lamp between, so the helmsman can read one from either side of the wheel.', null, 16],
    [8.6, 12.0, 'Mizzen mast', 'The smallest of the three masts carries the driver and the signal halliards. Its truck is roughly 152 ft (46 m) above the water.', null, 10],
    [-2.8, 10.4, 'Signal flags', 'Popham\'s telegraphic code of 1803 let numbered flags spell out words. "England expects that every man will do his duty" needed twelve hoists from here.', null, 10],
    [-5.3, 12.4, 'Stern lanterns', "Three great lanterns show the flagship's position to the fleet at night.", null, 12],
    [-4.0, 10.5, 'Heaving the log', 'A wooden float on a knotted line is thrown astern for 28 seconds; the number of knots that run out, 47 ft 3 in (14.4 m) apart, is the speed in sea miles per hour. Hence "knots".', null, 14],
    [1.0, 8.4, "Captain Hardy's cabin", 'The captain lives under the poop, one deck above his admiral. His furniture and even the cabin walls were struck below when the ship cleared for action.', null, 10],
    [0.0, 6.5, "Nelson's day cabin", "The admiral's office and sitting room, lit by the stern windows. Here, on the morning of Trafalgar, Nelson wrote his last diary entry and prayer.", null, 0],
    [6.0, 6.3, 'Dining cabin', 'Nelson dined his captains and officers here in turn at about 3 pm. Twelve-pounder guns shared the room.', null, 12],
    [10.6, 6.4, "Nelson's cot", 'The admiral slept in a hanging cot like a boxed hammock. Officers\' cots were sometimes used as their coffins.', null, 14],
    [20.25, 5.9, '12-pounder', "The upper deck's lighter guns: each piece about 1.7 tons, firing a 12 lb (5.4 kg) shot. Thirty stood on this deck.", [['Shot', '5.4 kg'], ['Guns', '30']], 12],
    [22.5, 5.6, 'Scuttlebutt', 'A cask of drinking water with a hole ("scuttle") cut in it, guarded by a marine. Sailors gathered here to talk, which is why office gossip is still called scuttlebutt.', null, 12],
    [33.5, 5.4, 'Holystoning', 'Decks were scrubbed white each morning with blocks of soft sandstone, sand and sea water. Large blocks were "bibles", small ones "prayer books".', null, 14],
    [33.0, 6.2, 'Punishment at the gangway', 'For flogging, a hatch grating was rigged upright here and all hands mustered to witness. Regulations allowed a captain to award a dozen lashes on his own authority, though more were often given.', null, 16],
    [51.5, 6.3, 'Sick berth', 'Placed forward under the forecastle for light and fresh air and near the heads. The sick lie in swinging cots that stay level as the ship rolls.', null, 12],
    [4.0, 4.3, 'Wardroom', 'Mess and living room of the lieutenants, master, marine officers, surgeon, purser and chaplain, with their cabins made of canvas screens along the sides.', null, 10],
    [17.6, 4.1, 'Main capstan, upper head', "The capstan's spindle runs through two decks so that two crowds of men can push at once. Bars slot into the square holes in the drumhead.", null, 14],
    [13.0, 4.0, 'Royal Marines', '146 marines served in Victory at Trafalgar: sentries, sharpshooters and landing troops. They berthed between the officers and the seamen.', [['Marines', '146']], 10],
    [27.9, 4.0, 'Entry port', "The ceremonial doorway in the ship's side on the middle gun deck, reached by a ladder of steps up the hull.", null, 14],
    [26.3, 3.9, 'Elm-tree pump', 'A lift pump bored from a single elm trunk, reaching down through the bottom of the ship to draw clean sea water for washing decks and fighting fires.', null, 14],
    [29.65, 3.8, '24-pounder', 'Twenty-eight of these stood on the middle gun deck, each piece weighing about 2.5 tons and served by a dozen men.', [['Shot', '10.9 kg'], ['Guns', '28']], 12],
    [46.6, 3.9, 'Brodie stove', "A wrought-iron range patented by Alexander Brodie in 1781. One fire boils the crew's food in two coppers, bakes in ovens, and roasts the officers' meat on spits turned by a fan in the chimney.", null, 0],
    [46.6, 4.5, 'The still', 'A small condenser on the stove distilled a few litres of fresh water a day from the steam, mostly for the sick.', null, 20],
    [42.9, 3.4, 'Harness cask', "The day's salt beef or pork, years old and hard as wood, soaks here before boiling. Each mess's meat goes in the copper in a net with a numbered tally.", null, 16],
    [51.8, 4.5, 'Bowsprit step', 'The heel of the bowsprit butts against these timbers deep inside the bow.', null, 14],
    [3.0, 2.85, 'Tiller', 'A beam roughly 8 m long that swings under the deck beams of the gunroom to turn the rudder. Its free end rides on a greased wooden arc, the sweep.', null, 12],
    [-0.6, 2.3, 'Rudder head', 'The rudder hangs on the sternpost by iron pintles and gudgeons and enters the hull through the helm port, sealed with a tarred canvas coat.', null, 14],
    [5.0, 1.6, 'Gunroom', "Aft on the lower gun deck: the gunner's territory, where he kept the small arms and an eye on the youngest boys.", null, 12],
    [17.6, 1.9, 'Main capstan', 'About 260 men on two decks pushed the bars to raise an anchor of some 4.5 tons with its cable. Iron pawls at the foot stop it spinning back. (In "Weigh anchor" the cable moves four times faster than life, for display.)', null, 0],
    [23.6, 1.8, 'Chain pump', 'An endless chain of leather discs running up a wooden tube lifts bilge water from the well, 7 m below, into this cistern. In a navy trial of the type, four men are said to have raised a ton of water in 43.5 seconds.', [['Lift', '7.3 m']], 0],
    [24.1, 1.7, '32-pounder', "The ship's heaviest long guns: thirty on this deck, each piece 2.75 tons and 9 ft 6 in (2.9 m) long, throwing a 32 lb (14.5 kg) shot. One crew of about 14 served a pair of guns, port and starboard, crossing to whichever side was engaged.", [['Shot', '14.5 kg'], ['Crew', 'c. 14 per pair']], 12],
    [36.0, 2.4, 'Fourteen inches', 'Each man was allowed 14 in (36 cm) of width to sling his hammock. With one watch always on deck, a man at sea usually had double.', [['Width', '36 cm']], 12],
    [35.8, 1.5, 'Mess table', 'Six to eight men ate at a table slung between two guns. Messmates chose each other, and could change mess once a month.', null, 12],
    [34.6, 1.8, 'Jeer capstan', 'The forward capstan hoisted the heavy lower yards, topmasts, boats and guns.', null, 14],
    [43.6, 1.9, 'Riding bitts', 'Massive oak posts running down into the hold. At anchor the cable takes a turn round the crosspiece, so the whole frame of the ship holds the strain.', null, 14],
    [48.0, 1.4, 'Messenger and nippers', 'The anchor cable was too thick to go round the capstan, so it was lashed with short "nippers" to an endless rope that did. Boys who walked aft holding them were called nippers too.', null, 12],
    [55.5, 1.9, 'Manger', 'A low barrier pens the bow so sea water coming in at the hawse holes drains away. It was also the handiest sty for the ship\'s pigs and goats.', null, 14],
    [57.0, 1.8, 'Hawse hole', "The cable leaves the ship through lead-lined holes in the bow. Victory's main cables were 24 in (61 cm) in circumference, about 19 cm thick.", [['Cable dia', '19 cm']], 14],
    [13.6, -0.6, 'Where Nelson died', 'Carried below to the cockpit, Nelson died against this timber at about 4.30 pm, having learned that the battle was won.', null, 0],
    [10.0, -0.6, 'Cockpit', 'The midshipmen\'s berth below the waterline became the operating theatre in action. Surgeon William Beatty treated over a hundred wounded here at Trafalgar.', null, 10],
    [11.9, -0.5, 'Dispensary', 'The surgeon\'s store of medicines: bark for fevers, laudanum for pain, and lemon juice, which had all but ended scurvy in the fleet.', null, 16],
    [15.8, -0.9, 'Hanging magazine', 'A small copper-lined magazine holding ready-made cartridges for the upper guns. Its only light comes through glass from a lantern outside.', null, 14],
    [20.5, -0.6, 'Sail room', 'Spare sails are kept dry on slatted racks, each rolled with a wooden tally. A full suit was some three dozen sails, and spares were carried.', null, 14],
    [26.5, 0.0, "Carpenter's walk", "A clear passage along the inside of the hull at the waterline, so the carpenter's crew could reach and plug shot holes with wooden cones, lead and oakum.", null, 16],
    [34.0, -0.6, 'Cable tier', 'The great hemp cables, each about 120 fathoms (220 m) long, are coiled here to drain. Wet cable stank, and it was the darkest, quietest berth in the ship.', null, 10],
    [43.8, -0.5, "Gunner's storeroom", 'Flints, gunlocks, priming tubes, slow match, breechings and tackles for 104 guns.', null, 14],
    [47.5, -0.4, "Carpenter's storeroom", 'Timber, sheet lead and copper, pitch, nails and pump parts. The carpenter was responsible for hull, masts, boats and pumps.', null, 14],
    [52.5, -0.4, "Boatswain's storeroom", 'Rope, blocks, tar and canvas. The boatswain answered for all rigging, anchors, cables and boats.', null, 14],
    [3.0, -1.5, 'Bread room', 'Ship\'s biscuit, baked ashore and stowed in a room lined with tin against rats and damp. The ration was 1 lb (0.45 kg) a man a day.', null, 10],
    [9.5, -2.5, 'Spirit room', 'Rum, brandy and wine under lock and a marine sentry. The daily issue was half a pint of spirits, watered into grog and served in two halves.', null, 10],
    [16.0, -4.0, 'After hold', 'Salt beef and pork, pease, oatmeal, butter and cheese in casks: Victory could stow food for about six months.', null, 10],
    [25.0, -5.3, 'Mainmast step', 'The heel of the mainmast sits in a block on the keelson. The mast is held by wedges at each deck and by its rigging, not fixed.', null, 14],
    [24.0, -5.0, 'Pump well', 'The lowest point of the hull, boxed in around the mast step. Bilge water collects here and its depth is sounded with an iron rod every watch.', null, 12],
    [28.1, -4.5, 'Shot locker', 'Round shot is stowed low beside the well, where its weight (well over 100 tons in all) steadies the ship.', null, 14],
    [34.0, -5.1, 'Ballast', 'Iron pigs laid along the keelson with shingle on top keep the ship upright under her towering rig; the casks are bedded into the shingle.', null, 14],
    [34.0, -3.6, 'Water casks', 'Roughly 300 tons of fresh water in casks. It soon turned green and foul, one reason beer, wine and grog were issued.', null, 10],
    [43.5, -3.2, 'Grand magazine', 'Around 35 tons of gunpowder in copper-hooped barrels, in a room lined with copper so that nothing can strike a spark and no rat can gnaw in. Everyone works in felt slippers.', [['Powder', 'c. 35 t']], 0],
    [47.8, -3.4, 'Filling room', "Here powder is scooped into flannel cartridges. A full charge for a 32-pounder is about a third of the shot's weight: 10 lb 11 oz (4.8 kg).", null, 12],
    [50.2, -3.4, 'Light room', 'No flame ever enters the magazine. Lanterns stand in this separate cell, entered from a different ladder, and shine through thick glass windows.', null, 12],
    [30.0, -7.2, 'Keel and copper', 'The keel is elm, about half a metre square, with a sacrificial false keel beneath. Below the waterline the hull is sheathed with 3,923 copper sheets against shipworm and weed.', [['Sheets', '3,923']], 10],
    [-0.6, -4.0, 'Rudder', 'Hung on the sternpost and worked from the wheel, four decks up, through ropes and the tiller. The blade is roughly 1.9 m wide at its foot.', null, 10],
    [40.0, -9.5, 'The ship', 'Laid down at Chatham on 23 July 1759 and launched on 7 May 1765. About 6,000 trees went into her, nine tenths of them oak. 821 people were aboard at Trafalgar.', [['Length', '69.3 m'], ['Gundeck', '56.7 m'], ['Beam', '15.8 m'], ['Guns', '104'], ['Crew', '821']], 0]
  ];
  H.forEach(function (h) { var o = { x: h[0], y: h[1], title: h[2], text: h[3] }; if (h[4]) o.stats = h[4]; if (h[5]) o.minPx = h[5]; else o.priority = 8; S.hotspot(o); });
});
/* performance: detail people (minPx 8-14 in the zone files) arrive a little later, at mid zoom, so the wide views stay
   inside the frame budget (see STATUS.md). */
XS.part('victory', function (S) {
  S.people.forEach(function (p) { var it = p.item; if (it && it.minPx >= 7.5 && it.minPx < 15) it.minPx = 33; });
});
