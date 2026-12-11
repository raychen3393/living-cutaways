/* HMS VICTORY part: stories2.js — more ROUTINE stories (dossier 5.5):
   S5 surgeon's round + loblolly boy · S9 sentry relief · S4 gunner's round · S12 cat and rat on the casks. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, C = V.C, dy = V.dy, R = V.route;
  function hideWhile(p, L, a, b) { if (!p) return; var prev = p.hiddenFn; p.hiddenFn = function (t, S2) { var c = XS.loop(t, L) * L; return (c >= a && c < b) || (prev ? prev(t, S2) : false); }; }

  /* ============================== S5 SURGEON'S ROUND (loop 150 s) ============================== */
  var L5 = 150, s5a = 0, s5b = 0;
  S.story({ name: "surgeon's round", loop: L5,
    actors: { b: { name: 'William Beatty', role: 'Surgeon', costume: C.surgeon ? C.surgeon() : XS.costume.surgeon(V.seed()), z: 57 },
              l: { name: 'Davy Price', role: 'Loblolly boy', costume: C.boy({ top: '#d8d2bf' }), scale: 0.85, z: 56 } },
    script: function (a) {
      a.b.at(9.9, dy('ORL', 9.9), 1).hide(40);
      s5a = a.b.time();
      a.b.note('Making his forenoon round of the sick berth, two decks up and the length of the ship forward.')
        .walkTo(R([['ORL', 9.9], ['ORL', 12.7], ['LGD', 11.7], ['LGD', 15.1], ['MGD', 13.5], ['UGD', 15.1], ['UGD', 48.6]]), { speed: 1.1, ladderSpeed: 0.6 })
        .pose('reach', 5, { facing: 1, note: 'Feeling the pulse of the fever case: "Another dose of bark, and keep him in the air."' })
        .walkTo(R([['UGD', 48.6], ['UGD', 51.2]]), { speed: 0.8 }).pose('crouch', 6, { note: 'Re-binding the splinted leg.' })
        .walkTo(R([['UGD', 51.2], ['UGD', 53.5]]), { speed: 0.8 }).pose('write', 6, { note: 'Writing the day\'s treatments in the sick book.' })
        .walkTo(R([['UGD', 53.5], ['UGD', 15.1], ['MGD', 13.5], ['LGD', 15.1], ['LGD', 11.7], ['ORL', 12.7], ['ORL', 9.9]]), { speed: 1.1, ladderSpeed: 0.6 });
      s5b = a.b.time();
      a.b.hide(Math.max(0.1, L5 - s5b));
      /* R4: waits beside the stove, not inside the open firebox (45.6-46.3) */
      a.l.at(44.1, dy('MGD', 44.1), 1).wait(30, 'stand', { note: 'Fetching broth from the galley for the sick.' })
        .walkTo(R([['MGD', 44.1], ['MGD', 40.7], ['UGD', 42.3], ['UGD', 49.9]]), { speed: 1.0, ladderSpeed: 0.55 })
        .pose('reach', 12, { facing: 1, note: 'Spooning broth into a man too weak to lift his head.' })
        .walkTo(R([['UGD', 49.9], ['UGD', 52.4]]), { speed: 0.7 }).pose('reach', 10, { note: 'Emptying the close-stool and swilling it with vinegar: the loblolly boy\'s lot.' })
        .walkTo(R([['UGD', 52.4], ['UGD', 42.3], ['MGD', 40.7], ['MGD', 44.1]]), { speed: 1.0, ladderSpeed: 0.55 }).until(L5, 'stand');
    } });
  hideWhile(V.beatty, L5, s5a, s5b);

  /* ============================== S9 SENTRY RELIEF (loop 120 s) ============================== */
  var L9 = 120, t9 = 0;
  var mar = function () { return C.marine({ prop: 'musket' }); };
  S.story({ name: 'sentry relief', loop: L9,
    actors: { c: { role: 'Corporal of Marines', costume: mar(), z: 57 }, r: { role: 'Private, Royal Marines', costume: mar(), z: 56 }, o: { role: 'Private, Royal Marines', costume: mar(), z: 55 } },
    script: function (a) {
      var down = R([['MGD', 20.4], ['MGD', 13.5], ['LGD', 15.1], ['LGD', 11.7], ['ORL', 12.7], ['ORL', 16.6]]);
      a.c.at(20.4, dy('MGD', 20.4), -1).wait(4, 'stand', { note: 'Marching the relief round the sentries, as every two hours, day and night.' })
        .walkTo(down, { speed: 0.9, gait: 'march', ladderSpeed: 0.55 });
      t9 = a.c.time();
      a.c.pose('salute', 4, { facing: 1, note: '"Relieve the sentry!" The old sentry passes on his orders: "Nobody below without the gunner."' })
        .walkTo(R([['ORL', 16.6], ['ORL', 12.7], ['LGD', 11.7], ['LGD', 15.1], ['MGD', 13.5], ['MGD', 20.4]]), { speed: 0.9, gait: 'march', ladderSpeed: 0.55 }).until(L9, 'stand');
      a.r.at(20.9, dy('MGD', 20.9), -1).wait(5, 'stand', { note: 'Going on sentry at the after magazine for two hours.' })
        .walkTo(R([['MGD', 20.9], ['MGD', 13.5], ['LGD', 15.1], ['LGD', 11.7], ['ORL', 12.7], ['ORL', 17.7]]), { speed: 0.9, gait: 'march', ladderSpeed: 0.55 })
        .until(L9, 'guard', { facing: -1, note: 'On sentry at the after magazine.' });
      a.o.at(17.7, dy('ORL', 17.7), -1).hide(t9).pose('salute', 4, { facing: -1, note: 'Relieved: two hours of standing in the dark by the magazine.' })
        .walkTo(R([['ORL', 17.7], ['ORL', 12.7], ['LGD', 11.7], ['LGD', 15.1], ['MGD', 13.5], ['MGD', 21.0]]), { speed: 0.9, gait: 'march', ladderSpeed: 0.55 }).hide(1);
      a.o.hide(Math.max(0.1, L9 - a.o.time()));
    } });
  hideWhile(V.sentryAft, L9, t9, L9);

  /* ============================== S4 GUNNER'S ROUND (loop 140 s) ============================== */
  var L4 = 140, g4a = 0, g4b = 0;
  S.story({ name: "gunner's round", loop: L4,
    actors: { g: { name: 'William Rivers', role: 'Gunner', costume: C.warrant(), z: 57 } },
    script: function (a) {
      a.g.at(2.6, dy('LGD', 2.6), 1).hide(20);
      g4a = a.g.time();
      a.g.note('Going round his guns: breechings, tackles, vents and tompions, every one.')
        .walkTo(R([['LGD', 2.6], ['LGD', 20.6]]), { speed: 1.0 }).pose('reach', 4, { facing: 1, note: 'Trying the breeching rope of a 32-pounder with his fist.' })
        .walkTo(R([['LGD', 20.6], ['LGD', 33.6]]), { speed: 1.0 }).pose('crouch', 4, { note: 'Pricking the vent: clear and dry.' })
        .walkTo(R([['LGD', 33.6], ['LGD', 42.3], ['ORL', 40.7]]), { speed: 1.0, ladderSpeed: 0.6 }).pose('talk', 6, { facing: 1, note: 'A word with the sentry at the magazine scuttle: his yeoman is filling cartridges inside.' })
        .walkTo(R([['ORL', 40.7], ['LGD', 42.3], ['LGD', 2.6]]), { speed: 1.0, ladderSpeed: 0.6 });
      g4b = a.g.time();
      a.g.hide(Math.max(0.1, L4 - g4b));
    } });
  hideWhile(V.rivers, L4, g4a, g4b);

  /* ============================== S12 CAT AND RAT ON THE CASKS (loop 44 s) ============================== */
  var CY = -2.17;   /* R3: on top of the third tier of leaguers */
  S.story({ name: 'cat and rat', loop: 44,
    actors: { r: { critter: 'rat', role: 'Rat', scale: 0.55, z: 40 }, c: { critter: 'victoryBeast', critterOpts: { kind: 'cat', color: '#3a3a40' }, name: 'Tom', role: "Ship's cat", scale: 0.7, z: 41 } },
    script: function (a) {
      a.r.at(37.0, CY, -1).wait(8, 'stand', { note: 'Gnawing at a cask of biscuit.' }).runTo(35.3, CY, { speed: 3.0 }).hide(28).teleport(37.0, CY).wait(5.2, 'stand');
      a.c.at(38.2, CY, -1).wait(2, 'stand', { note: 'Paid in rats.' }).walkTo(37.2, CY, { speed: 0.3, gait: 'sneak', note: 'Stalking along the cask heads.' }).wait(2.2, 'crouch')
        .runTo(35.5, CY, { speed: 3.6, note: 'Pounce!' }).wait(10, 'stand', { note: 'The rat has gone down between the casks. She waits.' })
        .walkTo(38.2, CY, { speed: 0.5 }).until(44, 'stand');
    } });
});
