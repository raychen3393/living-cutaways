/* TYPHOON part — multi-step stories (dossier §5.3): S1 dinner for the wardroom, S3 freezer to pot (with the galley
   hoist), S5 reactor-compartment transit and dosimetry, S9 the messenger's tea round.  Walking 1.2 m/s, ladders 0.5. */
XS.part('typhoon', function (S) {
  var T = S.T, C = T.C, K = XS.kit, INK = C.ink, F = T.F, cs = T.cos, D1 = T.D1, D2 = T.D2, D3 = T.D3, CU = T.CU, CL = T.CL, L = T.LAD;
  S.state.hoist = 0;

  /* S1 — Dinner for the wardroom (90 s) */
  S.story({ name: 'S1 dinner for the wardroom', loop: 90,
    actors: { cook: { name: 'Matros Abdulov', role: 'Cook', costume: cs.cook(400) }, stew: { name: 'Starshina Pyatkov', role: 'Wardroom steward', costume: XS.costume.steward(401) } },
    script: function (a) {
      a.cook.at(82.1, D2, -1).note('Ladling borscht into the red tureen').pose('stir', 6).carry('pot', 'hands', '#c0392b').walkTo(80.35, D2, { note: 'Tureen to the serving hatch' })
        .pose('reach', 2, { note: 'Passing the tureen through the hatch' }).carry(null).walkTo(82.1, D2).until(90, 'stir', { note: 'Back at the range' });
      a.stew.at(79.45, D2, -1).note('Waiting at the serving hatch').until(8.2, 'stand').pose('reach', 2, { note: 'Taking the tureen through the hatch' }).carry('pot', 'hands', '#c0392b')
        .walkTo(77.6, D2, { note: 'Borscht for table 2' }).pose('reach', 8, { note: 'Serving four bowls at table 2' }).walkTo(74.4, D2).pose('reach', 8, { note: 'Serving table 1' }).carry(null)
        .pose('reach', 6, { note: 'Collecting the empty plates' }).carry('tray', 'tray').walkTo(79.45, D2, { note: 'Dirty plates back to the hatch' }).pose('reach', 3, { note: 'Stack through the hatch to the washer-up' }).carry(null).until(90, 'stand');
    } });

  /* S3 — From freezer to pot (150 s): a box of fish along the stores deck, past the sleepers, up the hand hoist */
  S.story({ name: 'S3 freezer to pot', loop: 150,
    actors: { sail: { name: 'Matros Belousov', role: 'Stores sailor', costume: cs.sail(402) }, cook: { role: 'Galley hand', costume: cs.cook(403) } },
    script: function (a) {
      a.sail.at(71.4, D3, -1).note('Taking a box of frozen fish from the freezer').pose('reach', 4).carry('box', 'hands', '#cfe3ea')
        .walkTo(75.8, D3, { note: 'Along the stores deck' }).walkTo(84.6, D3, { speed: 0.8, note: 'On tiptoe past the officers’ cabins: people are asleep' })
        .pose('reach', 2, { note: 'Loading the box into the galley hoist' }).carry(null).pose('pump', 8, { note: 'Hauling on the hand chain: the box rises 2.5 m' }).pose('stand', 4, { note: 'Waiting for the knock from the galley' })
        .walkTo(71.4, D3, { note: 'Back to the stores' }).until(150, 'stand', { note: 'Helping the supply michman count tins' });
      a.cook.at(85.0, D2, -1).until(26, 'stand', { note: 'Waiting for the hoist' }).pose('reach', 3, { note: 'Unloading the fish box from the hoist' }).carry('box', 'hands', '#cfe3ea').pose('hammer', 1.2, { note: 'Two knocks on the hoist: received' })
        .walkTo(83.2, D2).carry(null).pose('reach', 3).walkTo(85.0, D2).until(150, 'stand');
    },
    update: function (t, A, S) { var u = t - 16; S.state.hoist = u < 0 ? 0 : u < 8 ? u / 8 : u < 13 ? 1 : u < 21 ? 1 - (u - 13) / 8 : 0; } });
  S.mid({ z: 30, name: 'galley hoist car', bbox: [84.6, 2.6, 85.6, 6.3], minPx: 6 }, function (g, t) {
    var y = D3 + 0.05 + S.state.hoist * (D2 - D3), box = S.state.hoist > 0.02 && S.state.hoist < 0.999 || (S.t % 150) > 16 && (S.t % 150) < 26;
    g.line(85.0, 6.3, 85.0, y + 0.55, { stroke: INK, lw: 'hair' }); g.rect(84.72, y, 0.56, 0.06, F('#8c96a0', 'hair')); g.rect(84.72, y, 0.04, 0.55, '#8c96a0'); g.rect(85.24, y, 0.04, 0.55, '#8c96a0');
    if (box) g.rect(84.8, y + 0.06, 0.4, 0.3, F('#cfe3ea', 'hair'));
    K.wheel(g, 85.0, 6.5, 0.12, S.state.hoist * 20, { spokes: 4, color: 'steel' });
  });

  /* S5 — Reactor-compartment transit and dosimetry (100 s) */
  S.story({ name: 'S5 reactor transit', loop: 100,
    actors: { m: { name: 'Michman Tarasov', role: 'Turbine michman', costume: cs.mich(404) } },
    script: function (a) {
      a.m.at(118.0, D1, -1).note('Leaving the control station').pose('stand', 4).walkTo(113.5, D1).pose('turn', 2, { note: 'Spinning the hand-wheel of door 113' })
        .walkTo(109.5, D1, { speed: 1.4, note: 'Brisk walk through the shielded passage: nobody lingers' }).pose('inspect', 2, { note: 'A glance through the viewing port' })
        .walkTo(102.2, D1, { speed: 1.4 }).pose('talk', 4, { note: 'Shows his pencil dosimeter; the dosimetrist logs it' }).walkTo(100.4, D1).pose('turn', 2, { note: 'Door 100: opened, stepped through, shut behind him' })
        .walkTo(98.35, D1).face(1).pose('talk', 20, { note: 'A cigarette and a word in the smoking room' })
        .walkTo(100.4, D1).pose('turn', 2).walkTo(112.6, D1, { speed: 1.4, note: 'Back through the passage' }).pose('turn', 2).walkTo(118.0, D1).until(100, 'stand', { note: 'Back at the control station' });
    } });

  /* S9 — The messenger's tea round (150 s): GKP -> trunk T-B -> D1 -> ladder 85.6 -> galley, and back */
  var down = [[81.55, CU], [81.1, CU], [81.1, CL], [81.0, CL], [81.0, D1], [L.b, D1], [L.b, D2], [84.2, D2]];
  S.story({ name: 'S9 tea round', loop: 150,
    actors: { msg: { name: 'Matros Kuzmin', role: 'Messenger', costume: cs.sail(47) } },
    script: function (a) {
      a.msg.at(81.55, CU, 1).note('Waiting for an errand').pose('attention', 20).walkTo(down, { note: 'Down to the galley for tea' })
        .pose('reach', 8, { note: 'The cook fills six tea glasses in their metal holders' }).carry('tray', 'tray')
        .walkTo(down.slice().reverse(), { speed: 0.8, note: 'Carrying the tea back up, very carefully' })
        .walkTo(77.9, CU).pose('reach', 2, { note: 'Tea for the planesmen' }).walkTo(79.9, CU).pose('reach', 2, { note: 'Tea for the engineer' }).walkTo(82.6, CU).pose('reach', 2, { note: 'Tea for the watch officer' })
        .walkTo(85.75, CU + 0.2).face(-1).pose('reach', 2, { note: 'Tea for the commander' }).carry(null).walkTo(81.55, CU).until(150, 'attention', { note: 'Back at his post by the ladder' });
    } });
});
