/* HMS VICTORY part: stories.js — looping ROUTINE stories (dossier 5.5):
   S8 Nelson and Hardy · S7a water from the hold (stay tackle) · S3 sounding the well · S2 heaving the log. */
XS.part('victory', function (S) {
  var V = XS.sc_victory, P = V.P, K = XS.kit, C = V.C, dy = V.dy, INK = P.INK, TAU = Math.PI * 2;
  function Y(d, x) { return dy(d, x); }
  function along(d, x0, x1) { return V.path(d, x0, x1).slice(1); }

  /* ============================== S8 NELSON AND HARDY (loop 160 s) ============================== */
  var nelson = XS.costume.georgianOfficer(7, { build: 0.95, hat: 'bicorne', epaulettes: true, garmentColor: P.NAVY, top: P.NAVY });
  var hardy = XS.costume.georgianOfficer(8, { build: 1.1, hat: 'bicorne', epaulettes: true, garmentColor: P.NAVY, top: P.NAVY });
  S.story({ name: 'Nelson and Hardy', loop: 160,
    actors: { n: { name: 'Horatio Nelson', role: 'Vice-Admiral of the White', costume: nelson, z: 56 }, h: { name: 'Thomas Masterman Hardy', role: 'Captain of HMS Victory', costume: hardy, z: 55 }, s: { name: 'John Pasco', role: 'Signal lieutenant', costume: C.lieut(), z: 54 } },
    script: function (a) {
      var q = function (x) { return [x, Y('QD', x)]; };
      a.n.at(14.0, Y('QD', 14), 1).note('Pacing the weather side of the quarterdeck with Hardy, his empty right sleeve pinned across his chest.')
        .walkTo(along('QD', 14, 23.5), { speed: 0.8 }).walkTo(along('QD', 23.5, 14), { speed: 0.8 }).walkTo(along('QD', 14, 23.5), { speed: 0.8 })
        .pose('lookout', 7, { facing: 1, note: 'Telescope to his good eye, looking for the French topsails off Cádiz.' })
        .pose('listen', 6, { note: 'The signal lieutenant reports: the frigates have the enemy in sight.' })
        .walkTo(along('QD', 23.5, 13.5), { speed: 1.0, note: 'Going below to write.' }).walkTo([[15.1, Y('UGD', 15.1)]], { speed: 1.0 })
        .walkTo(along('UGD', 15.1, 0.6), { speed: 1.0 }).pose('sit+write', 22, { facing: -1, note: 'Writing left-handed at the round table in his day cabin: he lost his right arm at Tenerife in 1797.' })
        .walkTo(along('UGD', 0.6, 15.1), { speed: 1.0 }).walkTo([[13.5, Y('QD', 13.5)]], { speed: 0.9 }).walkTo(along('QD', 13.5, 14.0), { speed: 0.8 });
      a.h.at(14.6, Y('QD', 14.6), 1).note('Six foot four of captain beside his five-foot-six admiral.')
        .walkTo(along('QD', 14.6, 24.1), { speed: 0.8 }).walkTo(along('QD', 24.1, 14.6), { speed: 0.8 }).walkTo(along('QD', 14.6, 24.1), { speed: 0.8 })
        .pose('point', 7, { facing: 1 }).pose('listen', 6).walkTo(along('QD', 24.1, 18.5), { speed: 0.8 }).until(150, 'stand', { facing: -1, note: 'Commanding the deck while the admiral is below.' }).walkTo(along('QD', 18.5, 14.6), { speed: 0.8 });
      a.s.at(-1.0, Y('POOP', -1.0), -1).until(24, 'write', { note: 'Copying a signal into the log on his slate.' }).pose('lookout', 12, { note: 'Watching the repeating frigate for signals from the inshore squadron.' }).until(60, 'write', { note: 'Copying a signal into the log on his slate.' })
        .walkTo(along('POOP', -1.0, 10.75), { speed: 1.3 }).walkTo([[12.4, Y('QD', 12.4)]], { speed: 1.0 }).walkTo(along('QD', 12.4, 22.4), { speed: 1.3 })
        .pose('salute', 2, { facing: 1 }).pose('talk', 5, { note: 'Reporting the frigates\' signal.' })
        .walkTo(along('QD', 22.4, 12.4), { speed: 1.2 }).walkTo([[10.75, Y('POOP', 10.75)]], { speed: 1.0 }).walkTo(along('POOP', 10.75, -1.0), { speed: 1.2 });
    } });

  /* ============================== S7a WATER FROM THE HOLD (loop 70 s) ============================== */
  var HX = 29.8, CB = -3.95, UG = Y('UGD', HX);
  V.caskHoist = function (t) {
    var c = XS.loop(t, 70) * 70, y = c < 8 ? CB : c < 44 ? XS.lerp(CB, UG + 0.15, (c - 8) / 36) : UG, x = c < 44 ? HX : c < 48 ? XS.lerp(HX, 30.6, (c - 44) / 4) : c < 62 ? XS.lerp(30.6, 22.9, (c - 48) / 14) : 22.9;
    return { c: c, x: x, y: y, roll: c >= 48 && c < 62, hook: c < 46, show: c < 64 };
  };
  S.mid({ z: 45, name: 'stay tackle + leaguer', bbox: [22, CB - 0.2, 31.5, 21] }, function (g, t) {
    var h = V.caskHoist(t); if (!h.show) return;
    if (h.hook) { var hy = h.y + 1.2; g.line(HX, 20.5, HX, hy + 0.9, { stroke: P.HEMP, lw: 'fine' }); g.line(HX + 0.12, 20.5, HX + 0.12, hy + 0.9, { stroke: P.HEMP, lw: 'fine' }); g.ellipse(HX + 0.06, hy + 1.1, 0.1, 0.2, { fill: P.OAK, stroke: INK, lw: 'hair' }); g.line(HX + 0.06, hy + 0.9, h.x - 0.4, h.y + 0.6, { stroke: P.HEMP, lw: 'fine' }); g.line(HX + 0.06, hy + 0.9, h.x + 0.4, h.y + 0.6, { stroke: P.HEMP, lw: 'fine' });
      g.ellipse(HX + 0.06, 20.6, 0.14, 0.28, { fill: P.OAK, stroke: INK, lw: 'hair' }); if (h.c > 8) g.polyline([[HX + 0.18, 20.4], [HX + 0.4, UG + 0.5], [28.0, UG + 0.9]], { stroke: P.HEMP, lw: 'fine' }); }
    if (h.roll) { var a = -(h.x - 30.6) / 0.47; g.circle(h.x, h.y + 0.47, 0.47, { fill: '#86683f', stroke: INK, lw: 'fine' }); g.circle(h.x, h.y + 0.47, 0.38, { stroke: P.IRON, lw: 'hair' }); g.line(h.x, h.y + 0.47, h.x + 0.4 * Math.cos(a), h.y + 0.47 + 0.4 * Math.sin(a), { stroke: P.OAKS, lw: 'fine' }); }
    else V.cask(g, h.x - 0.75, h.y, 1.5, 0.95, { color: '#86683f' });
  });
  S.story({ name: 'water from the hold', loop: 70,
    actors: { h1: { role: 'Holder', costume: C.sailor(), scale: 0.9 }, h2: { role: 'Holder', costume: C.sailor({ top: '#7a6a55' }), scale: 0.9 }, r: { role: 'Seaman', costume: C.sailor({ top: '#2f4368' }) },
              f0: { role: 'Seaman on the fall', costume: C.sailor() }, f1: { role: 'Seaman on the fall', costume: C.sailor() }, f2: { role: 'Seaman on the fall', costume: C.sailor() }, f3: { role: 'Seaman on the fall', costume: C.sailor() } },
    script: function (a) {
      a.h1.at(28.9, CB, 1).note('Slinging a 150-gallon leaguer in can-hooks under the main hatch.').pose('haul', 8).pose('point', 10, { facing: 1, note: '"Hoist away!"' }).pose('crouch', 52, { note: 'Waiting for the next one.' });
      a.h2.at(31.0, CB, -1).pose('haul', 8).pose('stand', 62, { facing: -1 });
      var k; for (k = 0; k < 4; k++) a['f' + k].at(28.0 - k * 0.6, UG, -1).wait(8, 'stand', { note: 'Tailing on the stay-tackle fall.' }).walkTo(along('UGD', 28.0 - k * 0.6, 22.0 - k * 0.6), { speed: 6 / 36, note: 'Walking away with the fall: about a quarter of a metre a second.' }).pose('stand', 4).walkTo(along('UGD', 22.0 - k * 0.6, 28.0 - k * 0.6), { speed: 1.0 }).until(70, 'stand');
      a.r.at(31.2, UG, -1).until(48, 'stand', { note: 'Waiting to land the cask.' }).walkTo(along('UGD', 31.2, 23.5), { speed: 7.7 / 14, gait: 'push', note: 'Rolling the leaguer aft to fill the scuttlebutt.' }).pose('reach', 3).walkTo(along('UGD', 23.5, 31.2), { speed: 1.2 }).until(70, 'stand');
    } });

  /* ============================== S3 SOUNDING THE WELL (loop 120 s) ============================== */
  S.story({ name: 'sounding the well', loop: 120,
    actors: { m: { name: 'Henry Bartholomew', role: "Carpenter's mate", costume: C.idler(), carry: 'lantern', scale: 0.95 } },
    script: function (a) {
      a.m.at(47.0, Y('ORL', 47), -1).note('Off to sound the well, as every watch.').walkTo(along('ORL', 47, 29.9), { speed: 1.0 })
        .walkTo([[28.3, Y('LGD', 28.3)]], { speed: 0.8 }).walkTo(along('LGD', 28.3, 24.6), { speed: 1.0 })
        .pose('haul', 6, { facing: -1, note: 'Lowering the iron sounding rod down the pipe to the bottom of the well, 6.6 m below.' }).pose('read', 4, { note: '"Ten inches!" He reads the wet mark against his rule.' })
        .walkTo(along('LGD', 24.6, 19.9), { speed: 1.0 }).walkTo([[20.9, Y('MGD', 20.9)]], { speed: 0.5 }).walkTo([[19.9, Y('UGD', 19.9)]], { speed: 0.5 })
        .walkTo(along('UGD', 19.9, 15.1), { speed: 1.0 }).walkTo([[13.5, Y('QD', 13.5)]], { speed: 0.9 }).walkTo(along('QD', 13.5, 15.6), { speed: 1.0 })
        .pose('salute', 4, { facing: 1, note: 'Reporting to the officer of the watch: "Ten inches in the well, sir."' })
        .walkTo(along('QD', 15.6, 13.5), { speed: 1.0 }).walkTo([[15.1, Y('UGD', 15.1)]], { speed: 0.9 }).walkTo(along('UGD', 15.1, 19.9), { speed: 1.0 })
        .walkTo([[20.9, Y('MGD', 20.9)]], { speed: 0.5 }).walkTo([[19.9, Y('LGD', 19.9)]], { speed: 0.5 }).walkTo(along('LGD', 19.9, 28.3), { speed: 1.0 })
        .walkTo([[29.9, Y('ORL', 29.9)]], { speed: 0.8 }).walkTo(along('ORL', 29.9, 47), { speed: 1.0 });
    } });

  /* ============================== S2 HEAVING THE LOG (loop 60 s) ============================== */
  var PY = Y('POOP', -3.6);
  S.story({ name: 'heaving the log', loop: 60,
    actors: { mid: { role: 'Midshipman', costume: C.mid(), z: 58 }, qm: { role: "Quartermaster's mate", costume: C.petty(), z: 57 }, boy: { role: "Ship's boy", costume: C.boy(), z: 59 } },
    script: function (a) {
      a.mid.at(-3.5, PY, -1).wait(2, 'stand', { note: 'About to heave the log over the lee quarter.' }).pose('reach', 2, { note: 'Throws the log-ship over the side.' }).pose('hang', 12, { note: 'Letting the line run through his fingers, counting knots.' }).pose('point', 2, { note: '"Stop!" He nips the line: "Five knots and two fathoms."' }).pose('haul', 10, { note: 'Hauling in the line.' })
        .walkTo(along('POOP', -3.5, 10.75), { speed: 1.2 }).walkTo([[12.4, Y('QD', 12.4)]], { speed: 0.9 }).pose('write', 5, { facing: 1, note: 'Chalking the speed on the log-board at the binnacle.' }).walkTo([[10.75, Y('POOP', 10.75)]], { speed: 0.9 }).walkTo(along('POOP', 10.75, -3.5), { speed: 1.2 }).until(60, 'stand');
      a.qm.at(-2.75, PY, -1).wait(2).pose('pointUp', 26, { note: 'Holding the log reel up high so the line runs free.' }).pose('turn', 10, { note: 'Winding in.' }).until(60, 'stand');
      a.boy.at(-2.0, PY, -1).wait(4).pose('read', 1, { note: '"Turn!" He turns the 28-second sand glass.' }).pose('stand', 7, { note: 'Watching the sand run out.' }).pose('point', 2, { note: '"Stop!"' }).until(60, 'stand');
    } });
  S.mid({ z: 20, name: 'log line', minPx: 5, bbox: [-19, -0.5, -2, 12] }, function (g, t) {
    var c = XS.loop(t, 60) * 60; if (c < 4 || c > 30) return;
    var run = c < 18 ? (c - 4) / 14 : 1 - (c - 20) / 10; run = XS.clamp(run, 0, 1); if (c >= 18 && c < 20) run = 1;
    var ex = -4.0 - 14 * run, ey = Math.max(0.1, 9.9 - 10 * run);
    g.quad(-3.0, PY + 1.9, (ex - 3) / 2, (ey + PY + 1.9) / 2 - 0.6, ex, ey, { stroke: P.HEMP, lw: 'hair' });
    g.sector(ex, ey, 0.15, Math.PI, Math.PI * 1.5, { fill: P.OAK, stroke: INK, lw: 'hair' });
    if (g.px > 14) { var k; for (k = 1; k < 5; k++) { var u = k / 5; g.circle(-3 + (ex + 3) * u, PY + 1.9 + (ey - PY - 1.9) * u - 0.6 * 4 * u * (1 - u), 0.03, P.MRED); } }
  });
});
