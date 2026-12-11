/* NIMITZ part — hotspots (dossier §7, 82 pins: 12 headline pins without minPx) and zone captions. */
XS.part('nimitz', function (S) {
  [
    {"x": 166.0, "y": 19.3, "title": "Flight deck", "text": "332.8 m long and up to 76.8 m wide: 1.8 hectares (4.5 acres) of steel coated in gritty non-skid. It is the 04 level, about 19 m above the sea.", "stats": [["Length", "332.8 m"], ["Max width", "76.8 m"], ["Area", "1.8 ha"]], "priority": 9},
    {"x": 55.0, "y": 18.3, "title": "Catapult 1", "text": "A C-13 Mod 1 steam catapult. Two pistons under the deck drag a shuttle along a 99 m track with a 94.4 m power stroke, taking a 30-tonne jet from rest to about 150 knots in under 2.5 seconds.", "stats": [["Track", "99.0 m"], ["Power stroke", "94.4 m"], ["Cylinder bore", "457 mm"]], "priority": 9},
    {"x": 103.0, "y": 19.2, "title": "Shuttle and launch bar", "text": "The only part of the catapult above the deck. The aircraft's nose-gear launch bar drops into the shuttle's spreader; shuttle and pistons together weigh about 2.9 t.", "stats": [["Shuttle + pistons", "2,880 kg"]], "minPx": 9},
    {"x": 104.6, "y": 19.1, "title": "Holdback bar", "text": "Anchors the nose gear to the deck against full engine thrust and releases only when the catapult's pull exceeds a calibrated load, so the jet cannot creep forward before the shot.", "minPx": 16},
    {"x": 7.2, "y": 18.3, "title": "Water brakes", "text": "At the end of the stroke a tapered spear on each piston plunges into a water-filled cylinder. The water, squeezed out past the spear, stops the pistons from about 80 m/s in a few metres.", "minPx": 9},
    {"x": 60.0, "y": 18.3, "title": "Slotted cylinders", "text": "Each catapult has two cylinder rows built from bolted sections. A slot along the top lets the piston connect to the shuttle; a flexible steel sealing strip closes the slot ahead of and behind it.", "minPx": 9},
    {"x": 107.5, "y": 17.6, "title": "Launch valves", "text": "They admit accumulator steam behind the pistons. How fast they open is set by the capacity selector valve to suit each aircraft's weight and the wind over the deck.", "minPx": 9},
    {"x": 117.0, "y": 2.6, "title": "Steam accumulator", "text": "A lagged vessel part-filled with very hot water under pressure. When the launch valves open, falling pressure makes the water flash to steam, sustaining the push through the whole stroke. Steam comes from the reactor plant's secondary side.", "stats": [["Steam per launch", "≈ 600 kg (approx)"]], "minPx": 9},
    {"x": 115.5, "y": 17.4, "title": "Retraction engine", "text": "A hydraulic motor, drum and cable system that sends a \"grab\" up the track to latch the spent shuttle and haul it back to the start, ready for the next aircraft in under a minute.", "minPx": 9},
    {"x": 122.0, "y": 20.6, "title": "Jet blast deflector", "text": "Six hinged panels raised behind the aircraft to throw the exhaust upward, protecting everything aft. Seawater is pumped through the panels to keep them from overheating.", "stats": [["Panels", "6"], ["Raised angle", "≈ 50°"]], "minPx": 9},
    {"x": 75.2, "y": 19.6, "title": "\"The bubble\"", "text": "The Integrated Catapult Control Station: a low armoured-glass dome between the bow catapults from which the catapult officer can monitor and fire the shot. It retracts flush with the deck.", "minPx": 16},
    {"x": 96.0, "y": 19.9, "title": "The shooter", "text": "The catapult officer, in yellow. After checking the deck, the wind and the aircraft, the shooter returns the pilot's salute, touches the deck and points to the bow: the signal to fire.", "minPx": 16},
    {"x": 99.0, "y": 19.9, "title": "Weight board", "text": "A green-shirt holds up the aircraft's gross weight for the pilot and catapult crew to confirm. Too little steam and the jet falls into the sea; too much can tear out its nose gear.", "minPx": 16},
    {"x": 108.0, "y": 19.6, "title": "Final checkers", "text": "White jerseys with a checkerboard pattern. They give each aircraft a last inspection at full power for leaks, loose panels or control problems, and can stop any launch.", "minPx": 16},
    {"x": 84.0, "y": 18.9, "title": "Deck-edge station", "text": "A catapult operator in the catwalk holds both hands in the air to show they are off the controls, and presses the fire button only on the shooter's signal.", "minPx": 16},
    {"x": 100.0, "y": 21.5, "title": "F/A-18E Super Hornet", "text": "The air wing's strike fighter: 18.3 m long, with a maximum catapult weight near 30 t. Its wings fold to 9.9 m to save deck space.", "stats": [["Length", "18.3 m"], ["Span", "13.6 m"], ["Max launch", "≈ 29.9 t"]], "minPx": 16},
    {"x": 254.6, "y": 19.2, "title": "Arresting wire No.3", "text": "One of four cross-deck pendants, steel ropes about 36 mm thick stretched across the landing area on leaf springs. Pilots aim to catch the third.", "stats": [["Wires", "4"], ["Spacing", "≈ 12 m (approx)"], ["Breaking strength", "≈ 900 kN"]], "minPx": 9},
    {"x": 239.0, "y": 17.4, "title": "Arresting engine", "text": "Each wire is served by a 15 m, 43-ton hydraulic engine below the deck. The aircraft's pull drives a ram into fluid, forcing it through a control valve into an accumulator and turning motion into heat.", "stats": [["Length", "15.2 m"], ["Mass", "43 tons"], ["Max energy", "64 MJ"]], "priority": 9},
    {"x": 243.5, "y": 17.6, "title": "Crosshead and 18:1 reeving", "text": "The purchase cable passes 18 times between fixed and moving sheaves, so the 86 m of wire pulled out on deck in this drawing moves the ram less than 5 m.", "stats": [["Reeve", "18:1"], ["Ram dia", "508 mm"], ["Service stroke", "4.65 m"]], "minPx": 9},
    {"x": 246.0, "y": 18.2, "title": "Constant-runout valve", "text": "Set before every landing to the incoming aircraft's weight, it meters the fluid so that a light jet and a heavy one both stop in about the same distance.", "stats": [["Max runout", "104.9 m"]], "minPx": 9},
    {"x": 273.0, "y": 18.0, "title": "Sheave damper", "text": "A hydraulic cushion in the cable run that absorbs the whip-crack shock of the first instant of engagement, protecting cable and hook.", "stats": [["Stroke", "3.05 m"]], "minPx": 9},
    {"x": 200.0, "y": 20.2, "title": "Optical landing system", "text": "The \"meatball\": a stack of 12 light cells showing an amber ball. Keep the ball level with the green datum lights and you are on the 3.5° glideslope; red means dangerously low.", "stats": [["Cells", "12"], ["Glideslope", "3.5°"]], "minPx": 9},
    {"x": 286.0, "y": 20.2, "title": "LSO platform", "text": "Landing Signal Officers, experienced pilots in white, talk each aircraft down by radio and can order a wave-off with a hand-held \"pickle\" switch. They grade every single landing.", "minPx": 9},
    {"x": 290.0, "y": 18.0, "title": "Escape net", "text": "If an approach goes badly wrong, the LSOs dive off the platform into this padded net below the deck edge.", "minPx": 16},
    {"x": 330.0, "y": 18.6, "title": "The ramp", "text": "The rounded aft edge of the flight deck. An aircraft exactly on glideslope crosses it with only about 4 m between tailhook and steel.", "minPx": 16},
    {"x": 236.0, "y": 19.2, "title": "Barricade", "text": "For an aircraft that cannot trap (hook failure, damaged gear), stanchions here raise a tall nylon-webbing net across the deck within a few minutes to catch the whole aircraft.", "stats": [["Runout", "118 m"]], "minPx": 16},
    {"x": 176.0, "y": 21.0, "title": "A trap", "text": "From about 135 knots to a dead stop in roughly 2 seconds and under 100 m (86 m here, on wire No.3). The pilot goes to full power at touchdown, so that if the hook misses every wire (a \"bolter\") the jet can fly off the angled deck and try again.", "minPx": 9},
    {"x": 120.0, "y": 20.0, "title": "The angled deck", "text": "The landing area is canted about 9° to port, so landing aircraft never face the parked aircraft and catapults on the bow. The idea is British, from the early 1950s.", "minPx": 9},
    {"x": 159.0, "y": 13.5, "title": "Aircraft elevator", "text": "Four deck-edge elevators, each 360 m², carry two aircraft at a time between hangar and flight deck in well under half a minute.", "stats": [["Area", "360 m² (3,880 sq ft)"], ["Elevators", "4"], ["Lift", "≈ 11 m"]], "priority": 9},
    {"x": 275.0, "y": 19.3, "title": "Elevator 4", "text": "The only port-side elevator sits on the port quarter, in front of the cut plane, so it is shown here only as an outline.", "minPx": 16},
    {"x": 220.0, "y": 37.8, "title": "Primary Flight Control", "text": "\"Pri-Fly\", the carrier's control tower. The Air Boss and Mini Boss control everything on the flight deck and in the air close to the ship.", "priority": 9},
    {"x": 205.0, "y": 34.9, "title": "Navigation bridge", "text": "The ship is conned from here. The helmsman steers a 100,000-ton ship with a wheel smaller than a car's; engine orders go to the throttlemen far below.", "minPx": 16},
    {"x": 204.0, "y": 32.0, "title": "Flag bridge", "text": "When an admiral and staff are embarked, the strike group is commanded from this level, one deck below the captain's bridge.", "minPx": 16},
    {"x": 210.0, "y": 20.4, "title": "Flight Deck Control", "text": "The Handler tracks every aircraft on a scale model of the deck, the \"Ouija board\", using templates marked with nuts, bolts and pins to show fuel, weapons and maintenance status.", "stats": [["Scale", "1:192"]], "minPx": 16},
    {"x": 217.5, "y": 43.5, "title": "3-D air-search radar", "text": "The square planar array measures range, bearing and height of aircraft out to several hundred kilometres, turning once every four seconds.", "minPx": 9},
    {"x": 234.5, "y": 46.5, "title": "Long-range air-search radar", "text": "A 2-D radar on its own lattice mast abaft the island. It sweeps once every ten seconds or so.", "minPx": 16},
    {"x": 223.0, "y": 41.5, "title": "Precision approach radars", "text": "Two small dishes that track landing aircraft in bad weather and at night and can fly a suitably equipped jet all the way to touchdown automatically.", "minPx": 16},
    {"x": 208.5, "y": 62.5, "title": "Masthead", "text": "The top of the mast stands 74.4 m above the keel, about 63 m above the sea. The beehive antenna is the TACAN beacon that guides aircraft home.", "stats": [["Keel to mast", "74.4 m"]], "minPx": 16},
    {"x": 212.0, "y": 30.0, "title": "No funnel", "text": "Nothing burns to drive this ship, so the island has no smokestack. Two reactors let it steam for more than twenty years between refuellings.", "minPx": 9},
    {"x": 186.0, "y": 19.5, "title": "Bomb farm", "text": "Assembled weapons wait here on skids between the island and the deck edge, clear of the landing area, until the red-shirts load them.", "minPx": 16},
    {"x": 60.0, "y": 19.9, "title": "Purple shirts", "text": "Aviation fuels crews, the \"grapes\". They pump JP-5 jet fuel at about 750 litres a minute per hose from stations in the catwalks.", "minPx": 16},
    {"x": 150.0, "y": 19.9, "title": "Yellow shirts", "text": "Aircraft directors. Only a yellow-shirt may tell an aircraft to move; pilots follow their hand signals exactly, even to the deck edge.", "minPx": 16},
    {"x": 128.0, "y": 19.9, "title": "Blue shirts", "text": "Plane handlers carry chocks and tie-down chains, drive tractors and run the elevators. A parked jet gets at least six chains, more in rough weather.", "minPx": 16},
    {"x": 80.0, "y": 19.9, "title": "Red shirts", "text": "Ordnancemen (\"ordies\") assemble, move and load every weapon, mostly by muscle. Crash-and-salvage crews also wear red.", "minPx": 16},
    {"x": 64.0, "y": 19.9, "title": "Brown shirts", "text": "Plane captains, usually young sailors, each responsible for one aircraft's readiness and cleanliness.", "minPx": 16},
    {"x": 112.0, "y": 19.9, "title": "Green shirts", "text": "Catapult and arresting-gear crews, plus squadron maintenance troubleshooters and cargo handlers.", "minPx": 16},
    {"x": 248.0, "y": 20.4, "title": "Crash and salvage", "text": "A fire truck stands manned whenever aircraft are flying, with two rescuers in aluminised proximity suits ready to walk into a fire.", "minPx": 16},
    {"x": 231.0, "y": 22.0, "title": "\"Tilly\"", "text": "The crash crane can lift a damaged aircraft clear of the landing area so that others, short of fuel, can still land.", "minPx": 16},
    {"x": 237.0, "y": 23.0, "title": "E-2C Hawkeye", "text": "The air wing's airborne radar station. Its 7.3 m rotodome turns six times a minute. With the C-2 Greyhound (same 24.6 m span), it is the largest aircraft that routinely flies from the deck.", "stats": [["Span", "24.6 m"], ["Rotodome", "7.3 m"]], "minPx": 9},
    {"x": 272.0, "y": 21.5, "title": "C-2A Greyhound", "text": "The \"COD\" (carrier onboard delivery) brings mail, spare parts and passengers from shore.", "minPx": 16},
    {"x": 360.0, "y": 62.0, "title": "Plane guard", "text": "A helicopter with a rescue swimmer stays airborne off the starboard side during every launch and recovery.", "minPx": 16},
    {"x": 166.0, "y": 12.0, "title": "Hangar", "text": "About 208 m long, 33 m wide and about 8 m high (approx), it holds roughly half the air wing. The rest live on the flight deck.", "stats": [["Length", "≈ 208 m"], ["Width", "≈ 33 m"], ["Height", "≈ 7.6–8 m"]], "priority": 9},
    {"x": 131.0, "y": 12.0, "title": "Divisional doors", "text": "Two sets of huge sliding steel doors split the hangar into three bays to contain fire or blast.", "minPx": 9},
    {"x": 66.6, "y": 13.9, "title": "Conflag station", "text": "A watchstander in this armoured booth can release foam sprinklers over any part of the hangar and close the bay doors.", "minPx": 16},
    {"x": 79.0, "y": 10.5, "title": "Drop check", "text": "A jet on jacks has its landing gear swung up and down to test it after maintenance.", "minPx": 16},
    {"x": 27.0, "y": 11.6, "title": "Anchor windlass", "text": "The chain passes over this sprocket, the wildcat. A band brake controls a running chain; the stoppers forward take the load when the anchor is housed.", "priority": 9},
    {"x": 17.0, "y": 11.2, "title": "Anchor chain", "text": "Each link weighs 166 kg; each chain is 330 m long. The last lengths are painted yellow and red to warn that the chain is nearly all out.", "stats": [["Link", "166 kg"], ["Chain", "330 m"], ["Anchor", "27 t"]], "minPx": 9},
    {"x": 27.0, "y": 2.0, "title": "Chain locker", "text": "The chain stows itself in a heap as it comes in. Its \"bitter end\" is shackled to the ship.", "minPx": 16},
    {"x": 9.0, "y": 8.0, "title": "Anchor", "text": "Two 27-tonne stockless anchors, one each side of the bow. (30 short tons each.)", "minPx": 16},
    {"x": 324.0, "y": 10.0, "title": "Jet engine test stand", "text": "Repaired engines are bolted down here and run at full afterburner out over the wake before going back into an aircraft.", "minPx": 9},
    {"x": 285.0, "y": 10.0, "title": "Jet shop", "text": "The intermediate maintenance department can strip and rebuild engines and avionics at sea, so the ship does not depend on shore workshops.", "minPx": 9},
    {"x": 79.0, "y": 6.5, "title": "Galley", "text": "Culinary specialists serve some 18,000 meals a day (approx) from several galleys, almost around the clock during flight operations.", "priority": 9},
    {"x": 87.0, "y": 6.0, "title": "Ordnance lane", "text": "On this class, weapons change elevators here, crossing a corner of the mess deck on their way from the magazines to the flight deck.", "minPx": 16},
    {"x": 148.0, "y": 6.5, "title": "Medical", "text": "A hospital ward, operating room, intensive care, X-ray, laboratory and pharmacy, plus a dental clinic.", "minPx": 9},
    {"x": 172.0, "y": 6.5, "title": "Damage Control Central", "text": "The ship's fire, flooding and stability are tracked here on deck plans. At general quarters the ship sets material condition Zebra: maximum watertight closure.", "minPx": 9},
    {"x": 192.0, "y": 6.5, "title": "Barber shop", "text": "With more than 5,000 people aboard, the ship has barbers, a post office, shops, a laundry, chapels, gyms and its own television studio.", "minPx": 16},
    {"x": 40.0, "y": 5.0, "title": "Berthing", "text": "Enlisted sailors sleep in racks stacked three high, each with a curtain, a reading light and a shallow locker under the mattress.", "minPx": 9},
    {"x": 143.0, "y": 17.3, "title": "Ready room", "text": "Each squadron's home: briefings, debriefings, and a television showing every landing. The \"greenie board\" publicly displays each pilot's landing grades.", "minPx": 9},
    {"x": 181.0, "y": 17.3, "title": "Combat Direction Center", "text": "The ship's darkened tactical nerve centre, where radar, communications and weapons are coordinated.", "minPx": 9},
    {"x": 166.0, "y": 17.3, "title": "Air traffic control", "text": "CATCC controls aircraft beyond the Air Boss's visual pattern: departures, marshal stacks and night or bad-weather approaches.", "minPx": 16},
    {"x": 84.0, "y": -3.5, "title": "Magazines", "text": "Weapons are stored and assembled deep in the hull, below the waterline, behind protection and under sprinklers.", "priority": 9},
    {"x": 84.0, "y": 1.0, "title": "Weapons elevator", "text": "Lower-stage elevators lift from the magazines; upper-stage elevators continue to the flight deck. Armoured hatches close behind the platform at each deck.", "minPx": 9},
    {"x": 124.0, "y": -2.0, "title": "JP-5 pump room", "text": "The ship carries over 11,000 m³ of JP-5 (about 3 million US gallons), a jet fuel with a high flash point chosen for safety at sea. Purifiers spin out water and dirt before it goes to the deck.", "minPx": 9},
    {"x": 145.0, "y": -5.0, "title": "Reactor compartment (simplified diagram)", "text": "One of two pressurised-water reactors. Heat from the reactor is carried by water under pressure to a steam generator, which boils a separate supply of water to drive the turbines.", "priority": 9},
    {"x": 163.0, "y": -6.0, "title": "Main engine", "text": "Steam expands through a high-pressure and then a low-pressure turbine, is condensed back to water by seawater, and is pumped round again.", "priority": 9},
    {"x": 173.0, "y": -6.0, "title": "Reduction gear", "text": "Turbines spin fast; propellers must turn slowly. Double-reduction gearing joins the two. Four shafts share about 260,000 shaft horsepower.", "stats": [["Total", "≈ 194 MW"], ["Shafts", "4"]], "minPx": 9},
    {"x": 187.0, "y": -7.0, "title": "Distilling plant", "text": "Evaporators make around 1,500 m³ of fresh water a day (approx) from the sea, for the reactors' steam cycle, the catapults, the galleys and 5,000 showers.", "minPx": 9},
    {"x": 304.5, "y": -6.9, "title": "Propellers", "text": "Four five-bladed bronze propellers, each 7.6 m across and about 30 t. (Shown turning slower than life so the blades can be seen.)", "stats": [["Diameter", "7.6 m"], ["Blades", "5"], ["Speed", "30+ kn"]], "priority": 9},
    {"x": 312.0, "y": -6.0, "title": "Rudders", "text": "Two, each 8.8 m high and 6.7 m long, moved by hydraulic rams in the steering-gear room directly above.", "stats": [["Size", "8.8 × 6.7 m"]], "minPx": 9},
    {"x": 150.0, "y": -10.4, "title": "Double bottom", "text": "The space between the outer hull and the inner bottom is divided into tanks for fuel, feed water and ballast, and gives protection if the hull is holed.", "minPx": 9},
    {"x": 15.0, "y": -5.0, "title": "Bow", "text": "USS Nimitz, the first of ten ships of her class, was commissioned on 3 May 1975. She displaces about 100,000 tons fully loaded.", "stats": [["Commissioned", "1975"], ["Waterline length", "317 m"], ["Beam", "40.8 m"]], "minPx": 9},
    {"x": 238.0, "y": 6.5, "title": "Mess decks", "text": "Tables are bolted down and seats swing out on arms. At general quarters these spaces become battle dressing stations.", "minPx": 9}
  ].forEach(function (h) { S.hotspot(h); });
  [
    {"x": 118, "y": 22.6, "w": 34.1, "title": "FLIGHT DECK", "maxPx": 6},
    {"x": 166, "y": 12, "w": 20.2, "title": "HANGAR", "maxPx": 6},
    {"x": 212, "y": 43, "w": 20.2, "title": "ISLAND", "maxPx": 6},
    {"x": 84, "y": -4.8, "w": 28.6, "title": "MAGAZINES", "maxPx": 6},
    {"x": 194, "y": -4.8, "w": 28.6, "title": "MACHINERY", "maxPx": 6},
    {"x": 250, "y": 4, "w": 61.9, "title": "MESS DECKS \u00b7 BERTHING", "maxPx": 6},
    {"x": 60, "y": 18.2, "w": 4.4, "title": "CATAPULT 1", "minPx": 5, "maxPx": 22},
    {"x": 256, "y": 18.2, "w": 5.96, "title": "ARRESTING GEAR", "minPx": 5, "maxPx": 22},
    {"x": 143, "y": 18.2, "w": 4.79, "title": "READY ROOMS", "minPx": 5, "maxPx": 22},
    {"x": 179, "y": 18.2, "w": 4.79, "title": "CDC \u00b7 CATCC", "minPx": 5, "maxPx": 22},
    {"x": 212, "y": 18.2, "w": 3.62, "title": "WARDROOM", "minPx": 5, "maxPx": 22},
    {"x": 305, "y": 18.2, "w": 4.79, "title": "AFT GALLERY", "minPx": 5, "maxPx": 22},
    {"x": 27, "y": 15.3, "w": 3.62, "title": "FO'C'SLE", "minPx": 5, "maxPx": 22},
    {"x": 294, "y": 12.8, "w": 3.62, "title": "JET SHOP", "minPx": 5, "maxPx": 22},
    {"x": 324, "y": 12.8, "w": 3.23, "title": "FANTAIL", "minPx": 5, "maxPx": 22},
    {"x": 97, "y": 7.5, "w": 8.69, "title": "FORWARD GALLEY & MESS", "minPx": 5, "maxPx": 22},
    {"x": 145, "y": 7.5, "w": 3.23, "title": "MEDICAL", "minPx": 5, "maxPx": 22},
    {"x": 187, "y": 7.5, "w": 8.69, "title": "DC CENTRAL \u00b7 SERVICES", "minPx": 5, "maxPx": 22},
    {"x": 236, "y": 7.5, "w": 7.13, "title": "AFT GALLEY & MESS", "minPx": 5, "maxPx": 22},
    {"x": 285, "y": 7.5, "w": 7.91, "title": "CPO MESS \u00b7 BERTHING", "minPx": 5, "maxPx": 22},
    {"x": 45, "y": 4.7, "w": 3.62, "title": "BERTHING", "minPx": 5, "maxPx": 22},
    {"x": 103, "y": 4.7, "w": 1.67, "title": "GYM", "minPx": 5, "maxPx": 22},
    {"x": 166, "y": 4.7, "w": 2.45, "title": "SHOPS", "minPx": 5, "maxPx": 22},
    {"x": 257, "y": 4.7, "w": 3.23, "title": "LAUNDRY", "minPx": 5, "maxPx": 22},
    {"x": 124, "y": -0.9, "w": 2.06, "title": "JP-5", "minPx": 5, "maxPx": 22},
    {"x": 145, "y": -0.9, "w": 4.01, "title": "REACTOR 1", "minPx": 5, "maxPx": 22},
    {"x": 166, "y": -0.9, "w": 5.57, "title": "ENGINE ROOM 1", "minPx": 5, "maxPx": 22},
    {"x": 187, "y": -0.9, "w": 4.01, "title": "AUXILIARY", "minPx": 5, "maxPx": 22},
    {"x": 201, "y": -0.9, "w": 4.01, "title": "REACTOR 2", "minPx": 5, "maxPx": 22},
    {"x": 222, "y": -0.9, "w": 5.57, "title": "ENGINE ROOM 2", "minPx": 5, "maxPx": 22},
    {"x": 250, "y": -0.9, "w": 5.57, "title": "AFT MAGAZINES", "minPx": 5, "maxPx": 22},
    {"x": 300, "y": -9.8, "w": 7.91, "title": "PROPELLERS \u00b7 RUDDER", "minPx": 5, "maxPx": 22},
    {"x": 312, "y": 1.8, "w": 3.62, "title": "STEERING", "minPx": 5, "maxPx": 22}
  ].forEach(function (z) { S.zone(z); });
  /* blankets over the live sleepers (dark navy, or the odd grey/green issue blanket) */
  (function () { var N = XS.sc_nimitz, L = N.sleepers || []; if (!L.length) return; var chunks = {}; L.forEach(function (p) { var k = Math.floor(p[0] / 40); (chunks[k] = chunks[k] || []).push(p); });
    Object.keys(chunks).forEach(function (k) { var list = chunks[k], y0 = 1e9, y1 = -1e9; list.forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1] + 0.6); });
      S.mid({ z: 52, name: 'sleeper blankets ' + k, minPx: 12, bbox: [k * 40 - 3, y0 - 0.1, k * 40 + 43, y1] }, function (g) { list.forEach(function (p) { if (S.state.gqClear && p[3] !== '#cfe0ea') return; var x = p[0], y = p[1], f = p[2], x0 = f > 0 ? x - 1.05 : x - 0.45, w = 1.5;
        g.rrect(x0, y + 0.02, w, 0.3, 0.1, { fill: p[3], stroke: XS.INK, lw: 'hair' }); if (g.px > 30) g.line(x0 + 0.1, y + 0.24, x0 + w - 0.1, y + 0.24, { stroke: XS.col.shade(p[3], 0.25), lw: 'hair' }); }); }); }); })();
  /* cheap crowd LOD: every still interior figure (minPx 7) is painted as a two-tone tick figure into the cached BACK band
     between 2 and 12 px/m, so the decks look full at wide zoom at no per-frame cost */
  (function () { var N = XS.sc_nimitz, G = N.ghosts, chunks = {}; G.forEach(function (p) { var k = Math.floor(p[0] / 40); (chunks[k] = chunks[k] || []).push(p); });
    Object.keys(chunks).forEach(function (k) { var list = chunks[k], x0 = k * 40, y0 = 1e9, y1 = -1e9; list.forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1] + 2); });
      S.back({ z: 40, name: 'crowd LOD ' + k, minPx: 2, maxPx: 12, bbox: [x0 - 2, y0 - 0.2, x0 + 42, y1] }, function (g) {
        list.forEach(function (p) { if (S.state.gqClear && N.gqLeaves(String(p[2]), p[5])) return; var x = p[0], y = p[1], c = p[4] || {}, pose = String(p[2]), top = c.garmentColor && c.garment === 'hivis' ? c.garmentColor : c.top || '#2a3555', bot = c.bottom || '#2a3555', sk = c.skin || '#c8956a', hat = c.hat && c.hat !== 'none' ? (c.hatColor || top) : (c.hair || '#2a2a2a'), f = p[3] || 1, fine = g.px > 6;
          if (/^sleep|^lounge/.test(pose)) { var bx = f > 0 ? x - 1.55 : x; g.rrect(bx, y - 0.02, 1.55, 0.3, 0.12, /^sleep/.test(pose) ? (p[5] || '#3a4560') : top); g.circle(f > 0 ? x + 0.12 : x - 0.12, y + 0.14, 0.13, sk); return; }
          if (/^sit/.test(pose)) { g.rect(x - 0.05 * f, y + 0.4, 0.42 * f, 0.13, bot); g.rect(x + 0.32 * f - 0.06, y, 0.12, 0.46, bot); g.rrect(x - 0.19, y + 0.46, 0.38, 0.6, 0.12, top); g.circle(x + 0.02 * f, y + 1.18, 0.13, sk); g.rect(x - 0.12, y + 1.26, 0.25, 0.07, hat); return; }
          var low = /^(kneel|crouch|scrub|crawl)/.test(pose) ? 0.62 : 1;
          if (fine) { g.rect(x - 0.15, y, 0.12, 0.84 * low, bot); g.rect(x + 0.03, y, 0.12, 0.84 * low, bot); } else g.rect(x - 0.15, y, 0.3, 0.84 * low, bot);
          g.rrect(x - 0.2, y + 0.8 * low, 0.4, 0.64 * low, 0.1, top); g.circle(x + 0.02 * f, y + 1.56 * low, 0.13, sk); g.rect(x - 0.12, y + 1.64 * low, 0.25, 0.07, hat); });
        }); }); })();

  /* r4: idle life for every pose-only figure (not just N.crew standers): diners eat, drink and turn to talk; crouchers inspect and point;
     workers pause, talk, look round. And general quarters really empties the mess decks, the wardroom and the racks (trays left behind). */
  (function () { var N = XS.sc_nimitz, isl = function (p) { var a = p.ctrl.at; return a[0] > 195 && a[0] < 228 && a[1] > 27; };
    var gqT = function (S) { return S.actionRunning('gq') ? S.actionTime('gq') : -1; };
    S.state.gqClear = 0;
    S.onUpdate(function (t, dt, S) { var u = gqT(S), c = u > 9 && u < 70 ? 1 : 0; if (c !== S.state.gqClear) { S.state.gqClear = c; S.redrawStatic(); } });
    N.gqLeaves = function (pose, blanket) { return /^(sit\+eat|sit\+drink)$/.test(pose) || (/^sleep/.test(pose) && blanket !== '#cfe0ea'); };
    var VAR = { 'sit+eat': ['sit+eat', 'sit+eat', 'sit+drink', 'sit+talk', 'sit+eat', 'sit'], 'sit+drink': ['sit+drink', 'sit+eat', 'sit+talk', 'sit+eat', 'sit'], sit: ['sit', 'sit', 'sit+talk', 'sit'],
      'sit+write': ['sit+write', 'sit+write', 'sit+talk', 'sit+write', 'sit+drink'], 'sit+type': ['sit+type', 'sit+type', 'sit+type', 'sit+talk'], 'sit+read': ['sit+read', 'sit+read', 'sit+drink', 'sit+read'],
      crouch: ['crouch', 'crouch+inspect', 'crouch', 'crouch+point'], kneel: ['kneel', 'kneel+inspect', 'kneel', 'kneel+point'], 'crouch+inspect': ['crouch+inspect', 'crouch', 'crouch+inspect', 'crouch+point'],
      inspect: ['inspect', 'inspect', 'stand', 'inspect', 'talk'], reach: ['reach', 'reach', 'stand', 'reach'], write: ['write', 'write', 'stand', 'write', 'talk'], read: ['read', 'read', 'read', 'stand'], phone: ['phone', 'phone', 'talk', 'phone'],
      point: ['point', 'stand', 'talk', 'point'], wave: ['wave', 'stand', 'point', 'wave'], lean: ['lean', 'lean', 'talk'], listen: ['listen', 'talk', 'listen', 'stand'], talk: ['talk', 'listen', 'talk', 'stand'],
      cook: ['cook', 'cook', 'stir', 'cook'], stir: ['stir', 'stir', 'cook'], mop: ['mop', 'mop', 'stand'], sweep: ['sweep', 'sweep', 'stand'], type: ['type', 'type', 'talk'], lookout: ['lookout', 'lookout', 'point', 'lookout'], turn: ['turn', 'turn', 'stand'] };
    S.eachPerson(function (p) { var c = p.ctrl; if (!c || c.type !== 0) return; var pose = c.pose, a = c.at;
      if (typeof pose === 'string') { var v = VAR[pose]; if (v) { var ph = XS.hash(typeof a === 'function' ? p.seed : a[0] * 3.1, typeof a === 'function' ? 7 : a[1] * 1.7), per = 9 + ph * 9, off = ph * 100;
          c.pose = function (t) { return v[Math.floor((t + off) / per) % v.length]; }; } }
      if (typeof pose === 'string' && typeof a !== 'function' && N.gqLeaves(pose, null) && !/patient/i.test(p.role || '') && !p.hiddenFn) { var lag = 9 + XS.hash(a[0], a[1]) * 4;
        p.hiddenFn = function (t, S) { var u = gqT(S); return u > lag && u < 70; }; }
      if (typeof a !== 'function' && isl(p) && p.costume && !p._gqHat) { p._gqHat = [p.costume.hat, p.costume.hatColor]; (N.gqHats = N.gqHats || []).push(p); } });
    // de-overlap: still standers / workers on the same floor keep at least 0.55 m apart (sitters, sleepers and moving people are left alone)
    var rows = {}; S.eachPerson(function (p) { var c = p.ctrl; if (!c || c.type !== 0 || typeof c.at === 'function' || p.frame) return; var o = p.o || {}, ps = typeof o.pose === 'string' ? o.pose : '';
      if (/^(sit|sleep|lie|lounge|ladder|hang|swim|float|ride)/.test(ps) || o.hidden) return; var k = Math.round(c.at[1] * 20); (rows[k] = rows[k] || []).push(p); });
    Object.keys(rows).forEach(function (k) { var L = rows[k].sort(function (a, b) { return a.ctrl.at[0] - b.ctrl.at[0]; });
      for (var i = 1; i < L.length; i++) { var a = L[i - 1].ctrl.at, b = L[i].ctrl.at; if (b[0] - a[0] < 0.55 && b[0] - a[0] > -0.01) L[i].ctrl.at = [a[0] + 0.55, b[1]]; } });
    // bridge and island watchstanders put on helmets and flash gear at GQ
    S.onUpdate(function (t, dt, S) { var on = gqT(S) > 6 && gqT(S) < 70; if (on === N._gqHatsOn) return; N._gqHatsOn = on; (N.gqHats || []).forEach(function (p) { var c = p.costume;
      if (on) { c.hat = 'helmet'; c.hatColor = '#5f6b5c'; } else { c.hat = p._gqHat[0]; c.hatColor = p._gqHat[1]; } }); });
  })();
});
