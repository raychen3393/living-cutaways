/* TOWER BRIDGE part: stories.js — the five actions and the scripted people tied to them and to the daily round:
   chain constables and watchmen (A1), leaf watchmen, the dung sweepers (S8), the walkway pickpocket (S6),
   chain painters on their cradle (S14), the crowd on the walkway during a lift, and the oiler's round in the pier (S9). */
XS.part('towerbridge', function (S) {
  var K = XS.kit, INK = XS.INK, T = S.T, C = T.C, PI = Math.PI, sin = Math.sin, clamp = XS.clamp, CO = XS.costume, st = S.state;
  S.action({ id: 'raise', label: 'Raise the bridge for a ship', desc: 'A barque is coming up on the flood: clear the road, draw the bolts, lift both leaves.', duration: 300, cooldown: 4,
    camera: function (p, time) {          // follow the sequence: road cleared, bolts drawn, leaves up, the barque through, down again
      var t = time != null ? time : p * 300;
      if (t < 20) return { x: -34, y: 14, w: 80 };       // r4: closer while the bells ring and the red flags go out at the north tower
      if (t < 38) return { x: 0, y: 14, w: 110 };
      if (t < 60) return { x: -40, y: 7, w: 46 };
      if (t < 112) return { x: 0, y: 24, w: 150 };
      if (t < 212) return { x: 0, y: 22, w: 120 };
      if (t < 282) return { x: 0, y: 18, w: 150 };
      return { x: 10, y: 24, w: 250 };
    } });
  S.action({ id: 'stoke', label: 'Stoke up and build pressure', desc: 'Monday, 5 a.m.: raise steam, start the pumps, charge all six accumulators.', duration: 75, cooldown: 4,
    camera: function () { return { x: 172, y: 18, w: 90 }; } });     // r4: the chimney, accumulator tower and engine arches together
  S.action({ id: 'tide', label: 'Turn the tide', desc: 'One full tide in a minute and a half: 6.4 m down and back.', duration: 90,
    camera: function () { return { x: -131, y: 2, w: 40 }; } });     // r4: at the north river stairs, where the skiff grounds, the tide board shows and the mudlarks come out
  S.action({ id: 'night', label: 'Night: light the gas', desc: 'Dusk over the Pool. The lamps come on from the abutments inward.', toggle: true });
  S.action({ id: 'fog', label: 'Fog on the Pool', desc: 'A London particular rolls up the river.', toggle: true });
  var tau = function () { return T.tau(); };
  var police = function (n) { return CO.bobby(n); };

  /* ---- A1: constables at the four chains, watchmen with bells and red flags ---- */
  [[-1, 33.6], [1, 33.6], [-1, 133.2], [1, 133.2]].forEach(function (c, k) {
    var s = c[0], a = c[1], x0 = s * (a + 0.7), x1 = s * a + 1.0;
    S.person({ role: 'Bridge constable', name: ['PC Abbott', 'PC Rendle', 'PC Mawson', 'PC Twigg'][k], costume: police(1100 + k), facing: -s, z: 63,
      at: function () { var t = tau(), y = T.roadY(s * a); if (t < 40 || t > 279) return [x0, y]; if (t < 46) return [XS.lerp(x0, x1 - 0.2, (t - 40) / 6), y]; if (t < 272) return [x1 - 0.2, y]; return [XS.lerp(x1 - 0.2, x0, clamp((t - 272) / 6, 0, 1)), y]; },
      pose: function () { var t = tau(); return t >= 40 && t < 46 ? { pose: 'walk', u: t * 1.1, facing: 1 } : t >= 46 && t < 48 ? 'haul' : t >= 272 && t < 278 ? { pose: 'walk', u: t * 1.1, facing: -1 } : t >= 48 && t < 272 ? 'guard' : 'stand'; },
      note: function () { var t = tau(); return t >= 40 && t < 48 ? 'Carrying the chain across the carriageway and hooking it to the far post.' : t >= 48 && t < 272 ? 'Holding the crowd at the chain: nobody crosses while the leaves are up.' : 'On point duty at the chain post, keeping the traffic moving.'; } });
    S.person({ role: 'Watchman', costume: T.cos.watchman(1110 + k), facing: -s, z: 63, at: [s * (a + 1.6), T.roadY(s * (a + 1.6))], propColor: C.sigRed,
      pose: function () { var t = tau(); return t >= 10 && t < 16 ? { pose: 'wave', prop: 'lantern' } : t >= 16 && t < 279 ? { pose: 'point', prop: 'flag' } : { pose: 'stand', prop: undefined }; },
      note: function () { var t = tau(); return t >= 10 && t < 16 ? 'Ringing the hand bell: the bridge is about to open.' : t >= 16 && t < 279 ? 'Showing the red flag to stop the road.' : 'Watching the road at the chain post.'; } });
  });
  /* the leaf watchmen: walk out to x = 20 and show the white "all clear" flag, then back behind the chain */
  [-1, 1].forEach(function (s, k) {
    S.person({ role: 'Leaf watchman', name: s < 0 ? 'Tom Grigg' : 'Albert Fenn', costume: T.cos.watchman(1120 + k), z: 50, propColor: '#f2efe6',   // r4: beyond the traffic (was drawn over passing horses)

      at: function () { var t = tau(), a = t < 40 || t > 279 ? 30.5 : XS.seq(t, [[40, 30.5], [45, 20, 'linear'], [49, 20], [53, 34.8, 'linear']]); return [s * a, T.roadY(s * a)]; },
      hidden: function () { var t = tau(); return (t >= 53 && t < 279) ? true : false; },
      pose: function () { var t = tau(); return t >= 40 && t < 45 ? { pose: 'run', u: t * 3.6, facing: s, prop: undefined } : t >= 45 && t < 49 ? { pose: 'wave', prop: 'flag', facing: s } : t >= 49 && t < 53 ? { pose: 'run', u: t * 3.6, facing: -s, prop: undefined } : { pose: 'stand', prop: undefined, facing: -s }; },
      note: function () { var t = tau(); return t >= 40 && t < 53 ? 'Running the leaf to make sure nobody and nothing is left on it.' : 'On the leaf, ready to clear it at the first bell.'; } });
  });

  /* ---- S8 dung patrol on the south leaf, cleared before a lift ---- */
  [0, 1].forEach(function (k) {
    var off = k * 2.2;
    S.person({ role: 'Road sweeper', name: k ? 'Sid Mudge' : 'Charlie Pask', costume: CO.victWorker(1130 + k, { hat: 'cap', garment: 'apron', garmentColor: '#8a7a5a' }), z: 62,
      at: function (t) { var tt = tau(); if (tt >= 10 && tt < 282) { var a = 36.4 + off * 0.5; return [a, T.roadY(a)]; } var a2 = 10 + off + 15 * XS.pingpong(t, 160); return [a2, T.roadY(a2)]; },
      pose: function (t) { var tt = tau(); if (tt >= 10 && tt < 282) return { pose: 'lean', prop: k ? 'shovel' : 'broom' }; var u = XS.loop(t, 9, k * 0.4); return u < 0.6 ? { pose: k ? 'shovel' : 'sweep', prop: undefined } : { pose: 'stand', prop: k ? 'shovel' : 'broom' }; },
      facing: function (t) { return XS.loop(t, 160) < 0.5 ? 1 : -1; }, note: function () { return tau() >= 10 && tau() < 282 ? 'Off the leaf with the cart: anything left there slides down the road as it tilts.' : 'Two men are paid only to keep the bascules clean of horse droppings.'; } });
  });
  S.mid({ z: 61, name: 'dung cart', bbox: [8, 8.5, 40, 11.5], minPx: 4 }, function (g, t) {
    var tt = tau(), a = tt >= 10 && tt < 282 ? 38.2 : 12.6 + 15 * XS.pingpong(t, 160); if (st.thS > 0.01 && a < 34.6) return;
    K.cart(g, a, T.roadY(a), { color: '#5a4a3a', w: 1.1, h: 0.5, r: 0.38, wheels: 2, load: 'earth', facing: -1, shaftL: 0.8 });
  });

  /* ---- S6 the pickpocket on the walkway (100 s loop) ---- */
  var WY = T.F3;
  S.story({ name: 'pickpocket', loop: 100,
    actors: { gent: { role: 'Gentleman', name: 'Mr Ambrose Kettle', costume: CO.victGent(1140, { hat: 'tophat' }) },
              dip: { role: 'Pickpocket', name: 'Artful Jem', costume: CO.victBoy(1141, { hat: 'cap', top: '#5d5345' }) },
              pc: { role: 'Walkway constable', name: 'PC Hoskins', costume: police(1142) } },
    script: function (a) {
      a.gent.at(-22, WY, 1).note('Strolling across to admire the view, watch-chain glinting.').walkTo(0, WY, { speed: 0.8 }).pose('lookout', 8, { note: 'Gazing down the Pool; his watch is no longer on its chain.' }).walkTo(22, WY, { speed: 0.8 }).pose('stand', 4).hide(100);
      a.dip.at(-24, WY, 1).note('Following a gentleman at a careful distance.').walkTo(-1.4, WY, { speed: 0.8 }).pose('reach', 1.5, { note: 'The dip: a hand in the gentleman\'s waistcoat pocket.' })
        .face(-1).walkTo(-14, WY, { speed: 1.6, note: 'Walking briskly away, not running yet.' }).runTo(-46.5, WY, { note: 'Off down the north tower stairs with the constable after him!' }).hide(100);
      a.pc.at(-26, WY, 1).note('Walking his beat on the walkway.').wait(36, 'guard').face(-1).wait(2, 'point', { note: 'Spotted him: blowing his whistle.' }).runTo(-46, WY, { note: 'After the boy!' }).wait(6, 'stand', { note: 'Lost him on the stairs.' }).walkTo(-26, WY, { speed: 1.0, note: 'Back to his beat, writing it up in his notebook.' }).wait(60, 'write');
    } });
  S.fx({ z: 20, name: 'whistle mark', bbox: [-30, 43, -20, 47], minPx: 6 }, function (g, t) {
    var u = t % 100; if (u < 36 || u > 40) return; var x = -26.3 + (u > 38 ? -(u - 38) * 3.6 : 0);
    g.text('!', x, WY + 2.3, { size: 0.6, fill: C.sigRed, weight: 700, halo: true });
  });

  /* ---- the walkway crowd during a lift ---- */
  for (var i = 0; i < 14; i++) (function (i) {
    var x = -11 + i * 1.6 + XS.hash(i, 9) * 0.6;
    S.person({ role: 'Sightseer', costume: CO.mix(['victGent', 'victLady', 'victBoy', 'victWorker', 'edwLady', 'child'], 1150 + i), at: [x, WY], facing: i % 2 ? 1 : -1, z: 49,
      pose: function (t) { var tt = tau(); return tt > 160 && tt < 200 ? (i % 3 ? 'pointUp' : 'cheer') : tt > 118 ? (i % 2 ? 'point' : 'lookout') : 'lean'; },
      hidden: function () { var tt = tau(); return tt < 60 + i * 3 || tt > 260; }, note: 'Came up to watch the ship go under; her mastheads will pass a couple of metres below the boards.' });
  })(i);

  /* ---- S14 painting the chain: two men on a bosun's cradle under the north long link, a rigger on the upper boom ---- */
  T.cradleA = function (t) { return 78 + 1.5 * Math.floor(XS.loop(t, 120) * 6); };
  S.mid({ z: 47, name: 'painters cradle', bbox: [-92, 18, -74, 32], minPx: 3 }, function (g, t) {
    var a = T.cradleA(t), y = T.chainLow(a) - 0.3, cy = y - 1.7;
    g.line(-(a - 1.2), y, -(a - 1.2), cy, { stroke: '#7a5a35', lw: 'fine' }); g.line(-(a + 1.2), T.chainLow(a + 1.2) - 0.3, -(a + 1.2), cy, { stroke: '#7a5a35', lw: 'fine' });
    g.rect(-(a + 1.4), cy - 0.1, 2.8, 0.12, { fill: C.timber, stroke: INK, lw: 'fine' });
    if (g.px > 8) { K.bucket(g, -(a - 0.9), cy + 0.02, { color: C.choc }); }
  });
  [0, 1].forEach(function (k) {
    S.person({ role: 'Painter', name: k ? 'Josh Belcher' : undefined, costume: CO.victWorker(1170 + k, { garment: 'overalls', garmentColor: '#d9d2c0', hat: 'cap' }), z: 48, minPx: 3,
      at: function (t) { var a = T.cradleA(t); return [-(a + (k ? 0.6 : -0.3)), T.chainLow(a) - 2.0]; }, facing: k ? 1 : -1,
      pose: function (t) { return XS.loop(t, 120) * 6 % 1 > 0.85 ? 'haul' : 'reach'; }, prop: 'tool', note: 'Three strokes of chocolate brown, then shift the cradle along the boom and do it again.' });
  });
  S.person({ role: 'Rigger', costume: CO.victWorker(1172, { hat: 'cap', top: '#4a4a52' }), z: 48, minPx: 4, at: [-70, T.chainUp(70) + 0.3], facing: -1, pose: 'haul', note: 'Walking the upper boom on a safety line, lowering a fresh kettle of paint to the cradle.' });

  /* ---- S9 the oiler's round in the north pier accumulator shaft (110 s) ---- */
  S.story({ name: 'accumulator round', loop: 110,
    actors: { att: { role: 'Hydraulic attendant', name: 'Percy Lamb', costume: T.cos.greaser(1180), prop: 'lantern', z: 56 } },
    script: function (a) {
      var A = T.ACC, xa = -(A[0] + 0.6);
      a.att.at(-40.0, 2.5, -1).note('Taking a lamp for the round of the pier accumulators.').wait(6, 'stand').walkTo(xa, 2.5, { speed: 0.8 })
        .walkTo([[xa - 0.01, -7.5]], { note: 'Down the ladder in the accumulator shaft.' }).pose('crouch+inspect', 10, { note: 'Feeling the gland of the ram for leaks.' })
        .pose('inspect', 5, { note: 'Tapping the gauge glass.' }).walkTo([[xa - 0.02, 2.5]], { note: 'Climbing back up.' }).walkTo(-38.5, 2.5, { speed: 0.8 })
        .pose('write', 8, { note: 'Chalking the stroke of each case on the slate.' }).walkTo(-40.0, 2.5, { speed: 0.8 }).wait(20, 'stand');
    } });

  /* ---- A5: the fog gong on each cabin, beaten every 3 s while the fog is down (round 4: gong at the gong-man's
     shoulder on the cabin's river corner, a clear back-swing and strike, shimmer rings; both drawn beyond the traffic) ---- */
  if (!XS.poses.tbGong) XS.poses.tbGong = function (P, t, u, ps) {
    XS.poses.stand(P, t, u, ps); var v = XS.loop(t, 3), k;
    if (v < 0.07) k = [0.36, 0.64]; else if (v < 0.45) k = [0.3 - (v - 0.07) * 0.4, 0.58]; else if (v < 0.75) k = [0.15, 0.55]; else { var w = (v - 0.75) / 0.25; k = [0.15 - w * 0.2, 0.55 + w * 0.42]; }
    if (v >= 0.93) { var w2 = (v - 0.93) / 0.07; k = [-0.05 + w2 * 0.41, 0.97 - w2 * 0.33]; }
    P.hnx = k[0]; P.hny = k[1]; P.hfx = 0.08; P.hfy = 0.5; P.lean = v < 0.07 ? 0.12 : 0.02; P.prop = 'hammer'; P.head = 0.05;
  };
  [-1, 1].forEach(function (s) {
    S.mid({ z: 60, name: 'fog gong ' + s, bbox: s < 0 ? [-34, 8, -30, 13] : [30, 8, 34, 13], minPx: 4 }, function (g, t) {
      if (st.fog < 0.3) return;
      // the gong hangs from a post at the corner of the WEST cabin (this side of the cut, so drawn over the traffic like the semaphore)
      var x = s * 32.2, y = T.ROAD + 1.12, u = XS.loop(t, 3);
      g.rect(s * 31.75 - 0.05, T.ROAD, 0.1, 1.85, { fill: '#39424e', stroke: INK, lw: 'hair' }); g.line(s * 31.75, T.ROAD + 1.8, x, T.ROAD + 1.8, { stroke: INK, lw: 'fine' }); g.line(x, T.ROAD + 1.8, x, y + 0.32, { stroke: INK, lw: 'hair' });
      g.circle(x, y, 0.32, { fill: C.brass, stroke: INK, lw: 'fine' }); g.circle(x, y, 0.1, '#8a6a2a'); if (g.px > 20) g.circle(x, y, 0.24, { stroke: '#8a6a2a', lw: 'hair' });
      if (u < 0.55) { var a = 1 - u / 0.55; for (var k = 1; k <= 3; k++) g.arc(x, y, 0.32 + k * 0.3 + u * 1.2, s < 0 ? -0.8 : PI - 0.8, s < 0 ? 0.8 : PI + 0.8, { stroke: INK, lw: 'fine', alpha: a }); }
      if (u < 0.1 && g.px > 10) g.circle(x, y, 0.36, { stroke: '#fff3c8', lw: 'fine', alpha: 1 - u * 10 });     // the shimmer of the struck rim
    });
  });

  [-1, 1].forEach(function (s) {
    S.person({ role: 'Gong man', costume: CO.victWorker(1790 + s, { hat: 'cap', garment: 'longcoat', garmentColor: '#2c3a4a' }), at: [s * 32.85, T.ROAD], facing: -s, z: 61, minPx: 3,
      pose: 'tbGong', hidden: function () { return st.fog < 0.3; },
      note: 'Beating the fog gong every three seconds so that ships feeling their way up the Pool know where the opening is.' });
  });
  /* ---- the boy on the south short link: climbed up the chain from the abutment, sitting astride the top chord and
     waving at the river, while a constable on the footway below orders him down ---- */
  var BX = 117.6;
  S.person({ role: 'Boy on the chain', costume: XS.costume.victBoy(1777), at: function () { return [BX, T.chainUp(BX) + 0.3]; }, facing: -1, z: 47, minPx: 3,
    pose: function (t) { var u = XS.loop(t, 30) * 30; return u < 9 ? 'sit' : u < 14 ? 'sit+point' : u < 22 ? 'sit' : 'sit+wave'; },
    hidden: function () { return st.night > 0.5 || st.fog > 0.5; },
    note: 'Climbed the short link from the abutment for a dare: the best view of the Pool for nothing.' });
  S.person({ role: 'City constable', costume: XS.costume.bobby(1778), at: function () { return [BX + 1.3, T.roadY(BX + 1.3)]; }, facing: -1, z: 44, minPx: 3,
    pose: function (t) { var u = XS.loop(t, 30) * 30; return u < 12 ? 'pointUp' : 'talk'; },
    hidden: function () { return st.night > 0.5 || st.fog > 0.5; },
    note: '"Come down off there, you young limb, before I fetch you down!"' });
});
