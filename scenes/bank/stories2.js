/* BANK part — more stories (dossier §5.3): S3 tourists find the Monument, S4 step-free journey (wheelchair + companion,
   lifts M1 and M2), S5 station supervisor's round, S9 the DLR agent's turnback, S11 escalator fitters stacking steps,
   S12 surveyors walking into the ghost station. Geometry from S.B only. */
XS.part('bank', function (S) {
  var B = S.B, C = B.C, K = XS.kit, INK = XS.INK, Cs = XS.costume, E = B.ESC, G = B.ground;
  var CEN = B.CEN, NOR = B.NOR, DLR = B.DLR, H = B.HALL, MID = B.MID, WK = B.WALK, LK = B.LINK, MON = B.MON, KWS = B.KWS, COL = B.COL;
  var dayClock = function (t, S) { return S.state.night > 0.5 ? null : t; };
  function bot(id) { return E[id].bot; } function top(id) { return E[id].top; }

  /* ---------- S3 tourists find the Monument (family of four, period 720) ---------- */
  var streetPts = [[337.6, G(337.6)]]; B.GP.forEach(function (p) { if (p[0] > 338 && p[0] < 492) streetPts.push([p[0], p[1]]); }); streetPts.push([COL.cx - 5.4, COL.base + 0.9]);
  var zig = [], yy, k; for (k = 0, yy = COL.ped; yy < COL.gal - 3.2; k++, yy += 1.67) zig.push([k % 2 ? COL.cx - 1.45 : COL.cx + 1.45, yy]);
  var fam = [['Mark', 'tourist', { top: '#d8342c', pack: 'pack' }, 'photo'], ['Ilse', 'tourist', { top: '#f0c12a' }, 'point'], ['Jonas', 'tourist', { top: '#58a8d8' }, 'wave'], ['Lotte', 'child', { top: '#58a8d8' }, 'wave']];
  var actors = {}; fam.forEach(function (f, i) { actors['f' + i] = { name: f[0] + ' Vermeulen', role: i === 3 ? 'Tourist (age 9, holding the map)' : 'Tourist', costume: Cs[f[1]](7300 + i, f[2]), prop: i === 3 ? 'scroll' : (i === 0 ? 'camera' : undefined), scale: i === 3 ? 0.75 : 1 }; });
  S.story({ name: 'tourists to the Monument', loop: 860, clock: dayClock, idleHidden: true, actors: actors,
    script: function (a) {
      fam.forEach(function (f, i) {
        var p = a['f' + i], sp = i === 3 ? 1.05 : 1.15;
        p.at(-31, CEN.plat, 1).wait(1 + i * 0.9, 'stand', { note: 'Off the eastbound Central line: "Monument? It says it is the same station!"' })
          .walkTo(-16, CEN.plat, { speed: sp }).walkTo(top('Bk')[0], MID.fl, { speed: sp, note: 'Following the signs for the Northern line' })
          .walkTo(bot('Bk')[0], bot('Bk')[1], { speed: 1.2 }).walkTo(B.LOBBY.x1, WK.fl, { speed: sp })
          .walkTo(NOR.x1 - 1, NOR.plat, { speed: sp, note: 'The whole length of the new Northern line platform' }).walkTo(bot('Ek')[0], NOR.plat, { speed: sp })
          .walkTo(top('Ek')[0], top('Ek')[1], { speed: 1.2, note: 'Up the 1933 escalators to Monument' }).walkTo(bot('Fk')[0], bot('Fk')[1], { speed: sp }).walkTo(top('Fk')[0], top('Fk')[1], { speed: 1.2 })
          .walkTo(298.6 + i * 0.4, LK.fl, { speed: sp, note: 'Along the Bank–Monument link' }).pose(i === 3 ? 'reach' : 'listen', 5, { note: i === 3 ? 'Dropping a coin in the guitarist\'s case' : 'Listening to the guitarist for a moment' })
          .walkTo(352, LK.fl, { speed: sp }).walkTo(362, MON.plat, { speed: sp }).walkTo(352, -2.7, { speed: 0.9, note: 'Up the stairs into Monument ticket hall' }).walkTo(339, -2.7, { speed: sp })
          .walkTo(streetPts, { speed: sp, note: 'Out into the street: the column is at the end of the road' }).walkTo(COL.cx + 1.45, COL.base + 0.9, { speed: 0.9 })
          .hide(24).teleport(zig[0][0], zig[0][1]).walkTo(zig.slice(1), { speed: i === 3 ? 1.15 : 1.0, note: '311 steps round the open well: about 4 minutes' })
          .walkTo(COL.cx + [-2.2, -1.2, 1.6, 2.5][i], COL.gal, { speed: 0.6 }).pose(f[3], 12, { note: i === 0 ? 'Photograph from the gallery, 45 m up' : 'Waving down at the street' }).wait(10, 'lean', { note: 'Getting their breath back' }).hide(400);
      });
    } });

  /* ---------- S4 step-free journey: Cannon Street door → M1 → low passage → M2 → DLR (period 300) ---------- */
  var M1x = (B.M1[0] + B.M1[1]) / 2 - 1.35, M2x = (B.M2[0] + B.M2[1]) / 2 - 1.35;
  var SF = [ // [t, x, y, state]  state: r roll, w wait, h hidden (in the lift)
    [0, 290.6, -1.8, 'r'], [25, 268.4, -1.8, 'w'], [29, 268.4, -1.8, 'r'], [47, M1x, -1.8, 'w'], [56, M1x, -1.8, 'h'], [78, M1x, -29.5, 'r'], [148, M2x, -29.5, 'w'],
    [155, M2x, -29.5, 'h'], [172, M2x, -41.4, 'r'], [214, 170, -41.4, 'w'], [250, 170, -41.4, 'h'], [300, 170, -41.4, 'h']];
  var SFN = { r: 'Rolling', w: 'Waiting', h: 'In the lift' }, NOTE4 = ['Through the Cannon Street doors: the only step-free way to the Northern line and DLR, since 2023', 'The wide gate, held open by staff', 'Waiting for lift M1: 27.7 m down to the Northern line', 'Inside lift M1', 'Along the low passage, behind the escalator feet', 'Waiting for lift M2, built between two live DLR tunnels', 'Inside lift M2', 'Out onto the DLR platform', 'Level boarding: no ramp needed on the DLR'];
  var sfOut = { x: 0, y: 0, dir: -1, mov: false, hid: true, seg: 0 };
  function sfAt(t, lag) {
    var s = ((t - lag) % 300 + 300) % 300, i; if (S.state.night > 0.5) { sfOut.hid = true; return sfOut; }
    for (i = 0; i < SF.length - 1; i++) if (s < SF[i + 1][0]) break;
    var a = SF[i], b = SF[i + 1], u = (s - a[0]) / (b[0] - a[0]);
    sfOut.seg = i; sfOut.hid = a[3] === 'h'; sfOut.mov = a[3] === 'r';
    sfOut.x = a[3] === 'r' ? a[1] + (b[1] - a[1]) * u : a[1]; sfOut.y = a[2]; if (a[3] === 'r' && b[1] !== a[1]) sfOut.dir = b[1] > a[1] ? 1 : -1;
    return sfOut;
  }
  var nsel = [0, 1, 1, 2, 3, 4, 5, 6, 7, 8, 8];
  var PW = [0, 0], PC = [0, 0];
  S.person({ name: 'Ruth Adeyemi', role: 'Wheelchair user (Cannon Street → DLR)', costume: Cs.office(7400, { top: '#3f8a4a', garment: 'none' }), z: 51,
    note: function (t) { return NOTE4[nsel[sfAt(t, 0).seg]] || ''; }, at: function (t) { var o = sfAt(t, 0); PW[0] = o.x; PW[1] = o.y; return PW; },
    facing: function (t) { return sfAt(t, 0).dir; }, pose: 'sit', hidden: function (t) { return sfAt(t, 0).hid; } });
  S.mid({ z: 50, name: 'wheelchair', bbox: [160, -42, 292, 0] }, function (g, t) {
    var o = sfAt(t, 0); if (o.hid || !g.vis(o.x - 1, o.y - 0.2, o.x + 1, o.y + 1.4)) return; var x = o.x, y = o.y, d = o.dir, a = o.mov ? -(o.x) / 0.3 * d : 0;
    K.wheel(g, x + d * 0.05, y + 0.3, 0.3, a, { spokes: 6, color: 'darkSteel' }); g.circle(x + d * 0.45, y + 0.08, 0.08, { fill: '#2b2f3a' });
    g.line(x - d * 0.2, y + 0.48, x + d * 0.38, y + 0.48, { stroke: '#2b2f3a', lw: 'obj' }); g.line(x - d * 0.22, y + 0.48, x - d * 0.28, y + 1.0, { stroke: '#2b2f3a', lw: 'obj' }); g.line(x + d * 0.38, y + 0.48, x + d * 0.45, y + 0.12, { stroke: '#2b2f3a', lw: 'fine' });
  });
  S.person({ name: 'Femi Adeyemi', role: 'Companion', costume: B.commuter(7401), z: 52, note: 'Along for the ride; carries the bags',
    at: function (t) { var o = sfAt(t, 0.9); PC[0] = o.x - o.dir * 0.9; PC[1] = o.y; return PC; }, facing: function (t) { return sfAt(t, 0.9).dir; },
    pose: function (t) { var o = sfAt(t, 0.9); return o.mov ? { pose: 'walk', u: t * 1.0 } : { pose: 'talk', u: 0 }; }, hidden: function (t) { return sfAt(t, 0.9).hid; } });

  /* ---------- S5 the station supervisor's round (period about 480) ---------- */
  S.story({ name: 'supervisor', clock: dayClock, idleHidden: true,
    actors: { s: { name: 'Gillian Okonedo', role: 'Station supervisor', costume: B.staff(7500, { tabard: undefined, top: '#1b2444', bottom: '#1b2444' }), prop: 'tablet' } },
    script: function (a) {
      var s = a.s, eA = E.A, eCL = E.CL, eND = E.ND, eCk = E.Ck, eBk = E.Bk;
      s.at(-14.6, H.fl, -1).wait(8, 'read', { note: 'Leaving the control room with the tablet: the 08:00 round' }).walkTo(eA.top[0], H.fl).walkTo(eA.bot[0], eA.bot[1], { speed: 1.2, note: 'Walking down the left of escalator bank A' })
        .walkTo(-16, CEN.plat).walkTo(-136, CEN.plat, { note: 'Along the westbound Central line platform' }).pose('inspect', 5, { note: 'Checking the convex mirror at the curve: the driver cannot see the back of the train' })
        .walkTo(-120.8, CEN.plat).pose('phone', 6, { note: 'Radio to Marta on the platform: "how is the crowd?"' }).walkTo(-68, CEN.plat).walkTo(eCL.top[0], eCL.top[1])
        .walkTo(eCL.bot[0], eCL.bot[1], { speed: 1.2, note: 'Down the 2022 escalators' }).walkTo(WK.x1 - 4, WK.fl, { speed: 2.0, note: 'Walking the 95 m walkway (and checking the emergency stop buttons)' })
        .walkTo(B.LOBBY.x1, WK.fl).walkTo(134, NOR.plat).pose('talk', 8, { note: 'A word with Kwame on the Northern line' }).walkTo(eND.top[0], eND.top[1])
        .walkTo(eND.bot[0], eND.bot[1], { speed: 1.2, note: 'Down the triple escalator to the DLR' }).walkTo(115, DLR.plat).pose('talk', 6, { note: 'Checking with the DLR agent: next train on time' })
        .walkTo(eCk.bot[0], eCk.bot[1]).walkTo(eCk.top[0], eCk.top[1], { speed: 1.0, note: 'Back up bank C' }).walkTo(eBk.bot[0], eBk.bot[1]).walkTo(eBk.top[0], eBk.top[1], { speed: 1.0 })
        .walkTo(22.6, MID.fl).pose('listen', 4, { note: 'Hearing the violinist out: pitch licence fine' }).walkTo(eA.bot[0], eA.bot[1]).walkTo(eA.top[0], eA.top[1], { speed: 1.0, note: 'Up bank A to the ticket hall' })
        .walkTo(-14.6, H.fl).wait(20, 'sit+type', { note: 'Back in the control room: writing up the round' }).hide(30);
    } });

  /* ---------- S9 the DLR agent: checks the train empty, closes the doors, rides it into the siding ---------- */
  var dlrClock = function (t, S) { if (S.state.night > 0.5) return null; return ((B.trainTime(S) - B.DLRARR[0]) % 120 + 120) % 120; };
  S.story({ name: 'DLR agent', clock: dlrClock, idleHidden: true, loop: 120,
    actors: { y: { name: 'Yusuf Demir', role: 'Passenger service agent', costume: Cs.stationStaff(83, { top: '#22252e', bottom: '#22252e', trim: '#d8342c', tabard: undefined }) } },
    script: function (a) {
      a.y.at(112, DLR.plat, 1).wait(4, 'stand', { note: 'DLR trains have no driver. Waiting for everyone to get off' }).walkTo(140, DLR.plat, { speed: 1.0, note: 'Walking two cars, checking the train is empty' })
        .pose('point', 2, { note: '"All change, please — this train terminates here"' }).walkTo(101.8, DLR.plat, { speed: 1.5 }).pose('reach', 2, { note: 'Pressing door-close at the last door panel' })
        .hide(70).teleport(128, DLR.plat).walkTo(112, DLR.plat, { speed: 1.0, note: 'Back from the departure side, ready for the next one' }).wait(20, 'stand');
    } });
  // his silhouette walking through the empty train while it waits in the headshunt
  S.mid({ z: 31, name: 'agent in train', bbox: [0, DLR.rail, 190, DLR.rail + 4], minPx: 6 }, function (g) {
    if (B.trainsOff()) return; var tt = B.trainTime(S);
    for (var k = 0; k < 2; k++) { var d = B.dlrAt(tt, k); if (d.tau < 31 || d.tau > 71) continue; var L = B.STOCK.dlr.n * B.STOCK.dlr.L, u = XS.clamp((d.tau - 31) / 40, 0, 1), x = d.x0 + 1.5 + (L - 3) * u, h = B.STOCK.dlr.h;
      g.push(); g.clipRect(x - 0.6, DLR.rail + h * 0.5, 1.2, h * 0.33); K.person(g, x, DLR.rail + h * 0.21, { pose: 'walk', u: d.tau * 1.2, facing: 1, costume: { top: '#22252e', bottom: '#22252e', skin: '#8a6a5a', hair: '#1a1a1a' } }); g.pop(); }
  });

  /* ---------- S11 escalator fitters, bank E: a step lifted out and stacked every 60 s ---------- */
  S.story({ name: 'fitters', loop: 60, clock: dayClock,
    actors: { f: { name: 'Danny Mertens', role: 'Escalator fitter', costume: Cs.technician(92, { garment: 'overalls', garmentColor: '#1f2a4a' }) } },
    script: function (a) {
      a.f.at(248.4, -17, -1).pose('crouch', 14, { note: 'Unbolting the next step from the chain: Gareth guides it up through the gap' }).carry('box', 'hands', '#9aa1aa').pose('carryStand', 2, { note: 'One step: about 20 kg of aluminium' })
        .walkTo(245.6, -17, { speed: 0.7 }).pose('reach', 2.5, { note: 'Stacking it with the others behind the hoarding' }).carry(null).walkTo(248.4, -17, { speed: 0.9 }).wait(34, 'crouch+inspect', { note: 'Measuring chain wear on the next link' });
    } });
  S.mid({ z: 40, name: 'step stack', bbox: [244, -17.1, 246, -15.8], minPx: 6 }, function (g, t) {
    var n = 1 + Math.floor(((S.t % 360) + 22) / 60) % 7; for (var i = 0; i < n; i++) g.rect(244.6, -17 + i * 0.16, 1.0, 0.14, { fill: '#9aa1aa', stroke: INK, lw: 'hair' });
  });

  /* ---------- S12 surveyors walk down into the ghost station, work, read the notice, leave (period 360) ---------- */
  var sz = [], s0 = KWS.stair; for (k = 0; k <= 18; k++) sz.push([k % 2 ? s0[0] + 0.3 : s0[1] - 0.3, s0[2] - (s0[2] - KWS.plat) * k / 18]);
  var SV = [['Ines Carvalho', 424.6, 1, 'read', 'Reading the faded shelter notice by torchlight'], ['Bill Trent', 415.9, -1, 'inspect', 'Laser-scanning the old island platform from the tripod'], ['Asha Rahman', 409.5, -1, 'pointUp', 'Torch along the cable bundles left by the 2016–22 works']];
  var sva = {}; SV.forEach(function (p, i) { sva['s' + i] = { name: p[0], role: 'Surveyor', costume: Cs.engineerHiVis(110 + i, { hat: 'hardhat' }), prop: 'torch' }; });
  S.story({ name: 'surveyors', loop: 360, actors: sva,
    script: function (a) {
      SV.forEach(function (p, i) {
        a['s' + i].at(sz[0][0], sz[0][1], 1).hide(2 + i * 4).walkTo(sz.slice(1), { speed: 1.25, note: 'Down the iron spiral from an office basement: the only way in' })
          .walkTo(p[1], KWS.plat, { speed: 0.9 }).face(p[2]).until(250 + i * 3, p[3], { note: p[4] }).walkTo(sz[sz.length - 1][0], KWS.plat, { speed: 0.9 })
          .walkTo(sz.slice().reverse().slice(1), { speed: 0.7, note: 'Back up to daylight' }).hide(360);
      });
    } });
  S.mid({ z: 60, name: 'kws torches', minPx: 4, bbox: [KWS.x0, KWS.inv, KWS.x1, KWS.crown] }, function (g) {
    var t = S.t, s = t % 360, y = KWS.plat + 1.3; if (s < 102 || s > 252) return;
    SV.forEach(function (p, i) { var a = 0.25 * Math.sin(t * 0.7 + i * 1.6), x = p[1] + p[2] * 0.3; g.poly([x, y, x + p[2] * 5, y + 1.6 + a * 4, x + p[2] * 5, y - 0.8 + a * 4], { fill: '#fff3c0', alpha: 0.16 }); });
    g.circle(431.5, KWS.plat + 1.5 + 0.5 * Math.sin(t * 2.3), 0.06, { fill: '#ff2a2a' });
  });
});
