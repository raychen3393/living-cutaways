/* ============================================================================================
   THE TOWER OF LONDON — Thursday 10 June 1540, about four in the afternoon.
   Stepped section A–A looking WEST (x to the right = NORTH), plus a lower register of true-scale details.
   main.js      : registration, shared namespace XS.sc_tower (= S.T): geometry, palette, helpers, costumes,
                  simulation state (tide, sluice, gates), sky, geology, far backdrop, water, sheet furniture.
   st-south.js  : cut structure + room shells, river wall to the Garden Tower and inmost ward (x -5 … 100)
   st-keep.js   : the White Tower (x 100 … 136)
   st-north.js  : green, St Peter, curtains, Mint, moat, Tower Hill (x 132 … 330)
   st-lower.js  : lower register: detail W, section B–B, detail C, key plan, title block
   z-*.js       : fittings, mechanisms and people per area;  stories.js / actions.js / labels.js
   Datum: y = 0 is Tudor mean high water of spring tides (approx). x = 0 is the river face of the wharf.
   ============================================================================================ */
(function () {
  var CD = XS.cutDefs;   // scene-local poché patterns (unique names, do not clash with the engine's)
  CD.twRag = { base: '#5d5848', mark: '#8d8771', kind: 'diag', gap: 8 };
  CD.twCaen = { base: '#8f866a', mark: '#c9c0a0', kind: 'diag', gap: 10 };
  CD.twBrick = { base: '#6e3524', mark: '#b06a52', kind: 'diag2', gap: 8 };
  CD.twOak = { base: '#5a4026', mark: '#9a7648', kind: 'grain' };
  CD.twAlluv = { base: '#6e6a5a', mark: '#928d79', kind: 'dash' };
  CD.twGravel = { base: '#bfa46e', mark: '#94794a', kind: 'pebble' };
  CD.twMade = { base: '#5b4a36', mark: '#8c775a', kind: 'stipple' };
  CD.twFill = { base: '#8d8672', mark: '#cfc8b0', kind: 'broken' };
  CD.twLoam = { base: '#a98d5c', mark: '#cdb486', kind: 'dots' };
  CD.twClay = { base: '#5e5648', mark: '#7e7562', kind: 'dash' };
  CD.twLead = { base: '#59626d', mark: '#59626d', kind: 'solid' };
  CD.twTile = { base: '#7c3f29', mark: '#b0603f', kind: 'fine' };
})();

XS.registerScene({
  id: 'tower',
  title: 'The Tower of London',
  subtitle: 'Thursday 10 June 1540, four in the afternoon: Section A–A looking west',
  bounds: { x0: -90, y0: -80, x1: 330, y1: 60 },
  home: { x: 120, y: -12, w: 414 },   // round 4: the whole sheet (engine home is exact now): both registers and the title block whole
  nameSet: 'tudor',
  maxPx: 160,
  paper: '#e9dfc6',
  parts: ['st-south.js', 'st-keep.js', 'st-north.js', 'st-lower.js', 'z-river.js', 'z-gate.js', 'z-keep.js', 'z-north.js', 'z-lower.js', 'stories.js', 'actions.js', 'labels.js'],

  background: function (g, view, t, S) {
    var K = XS.kit, d = S.state.dusk, mix = XS.col.mix, i;
    K.sky(g, view, { y0: -20, y1: 60, top: mix('#bcd3df', '#2b3157', d), bottom: mix('#efe6cf', '#6a5a7a', d), bands: 3 });
    if (d > 0.4) { g.alpha(d); K.stars(g, view, { n: 120, cell: 220 }); g.alpha(1); }
    // brown hearth-smoke haze over the City (right), two flat bands
    var hz = mix('#c9b79a', '#3b3550', d), hp = [222, 12], hx;
    for (hx = 222; hx <= 330; hx += 6) hp.push(hx, 12 + Math.min(1, (hx - 222) / 40) * (6.5 + 1.6 * Math.sin(hx * 0.21 + t * 0.01) + 1.1 * Math.sin(hx * 0.083)));
    hp.push(330, 12); g.poly(hp, { fill: hz, alpha: 0.28 });
    g.poly([246, 12, 262, 15.5, 290, 16.8, 330, 17.6, 330, 12], { fill: hz, alpha: 0.22 });
    for (i = 0; i < 4; i++) K.cloud(g, -130 + XS.loop(t, 480, i / 4) * 520, 44 + (i * 37 % 11), 16 + (i * 53 % 9), { color: mix('#f7f3e6', '#4a4a6e', d), alpha: 0.9 });
    if (view.y0 < -19) g.rect(view.x0 - 1, view.y0 - 1, view.x1 - view.x0 + 2, -19 - view.y0 + 1, '#e9dfc6');
  },

  tour: [
    { x: 120, y: -12, w: 414, title: 'The Tower, 10 June 1540', text: 'A cut from the Thames to Tower Hill on one afternoon in the reign of Henry VIII. The section steps sideways twice so that it can pass through the water gate, the White Tower and the chapel.' },
    { x: -8, y: 2, w: 70, title: 'River and wharf', text: 'The tide is rising. Guns line the quay, a crane lands a gun barrel from a lighter, and a covered barge is pulling for the channel under the wharf.' },
    { x: 38, y: 3, w: 34, title: "Traitors' Gate", text: "Under Edward I's river tower is a dock closed by lattice gates. Thomas Cromwell, arrested an hour ago, is about to step out onto these stairs." },
    { x: 62, y: 9, w: 30, title: 'The Garden Tower', text: 'The gate into the inner ward, with its portcullis hanging in the slot and the windlass in the chamber above. Later generations called it the Bloody Tower.' },
    { x: 116, y: 20, w: 62, title: 'The White Tower', text: "William the Conqueror's keep, 27 m high with walls 4.6 m thick, opened from basement well to lead roof. In 1540 it is an arsenal and an archive." },
    { x: 108.5, y: 21.5, w: 16, title: "St John's Chapel", text: 'Norman stone of about 1080, cut across its nave: aisles, gallery and tunnel vault. The chests hold the rolls of Chancery.' },
    { x: 141, y: 11, w: 26, title: 'Forge and green', text: "Smiths at work for the king's Ordnance on the green where a queen was beheaded four years ago." },
    { x: 180, y: 11, w: 30, title: 'St Peter ad Vincula', text: 'The parish chapel of the Tower, rebuilt in 1519–20. More, Fisher and Anne Boleyn lie under its floor.' },
    { x: 201, y: 9.5, w: 20, title: 'The Mint', text: 'Between the two curtain walls silver is melted, cut and struck by hand into groats, one hammer blow a coin.' },
    { x: 246, y: 7, w: 60, title: 'Moat and Tower Hill', text: 'A tidal moat, about 42 m across on this north arm (50 m and more on the landward west), then the common ground where the public scaffold stands waiting.' },
    { x: -28, y: -48.5, w: 110, title: 'The way in', text: 'The landward entrance, unrolled: the Lion Tower with the king\'s beasts, the Middle Tower, the bridge, and the Byward Tower with its portcullis and drawbridge.' }
  ],

  build: function (S) {
    var K = XS.kit, M = XS.mat, INK = XS.INK, mix = XS.col.mix, clamp = XS.clamp, TAU = XS.TAU, C = XS.costume;

    /* =====================================================================================
       SHARED NAMESPACE: every part file reads geometry from here (var T = S.T).
       ===================================================================================== */
    var T = XS.sc_tower = S.T = {};
    /* ---- palette (dossier 8.7) ---- */
    var P = T.P = {
      ink: '#1c2536', rag: '#a9a391', ragSh: '#8f8a78', ragDk: '#7d7868', caen: '#e6dcc0', caenSh: '#cfc4a4',
      lime: '#ece6d6', limeStreak: '#c9c2ad', limeSh: '#cfc8b4', brick: '#a8553c', brickSh: '#8a4330',
      oak: '#8a6a44', oakNew: '#b89462', oakDk: '#5a4026', daub: '#e3c98f', plaster: '#efe7d2', plasterSh: '#d4cab0',
      tile: '#b0603f', tileSh: '#8f4a30', lead: '#8d98a3', leadHi: '#b7c0c8', bronze: '#9a7a3a', iron: '#3a3f47',
      thames: '#6f7f66', thamesHi: '#8a9a7c', moat: '#5b6b55', moatHi: '#74846a', weed: '#8a9a52', slime: '#5f7355',
      grass: '#b9b06a', grassSh: '#a39a58', foliage: '#55683c', earth: '#9a8a66', cobble: '#8b8778', sett: '#9b968a', gravel: '#c9bd98',
      scarlet: '#c0282c', russet: '#8c4a2f', blue: '#3d5a8a', white: '#ece8dc', green: '#2f7a4f', greenW: '#f0ede0',
      fire: '#f08a2c', fireCore: '#ffe9a8', paper: '#e9dfc6', panel: '#f3ecd8', sky: '#cfdfe0', dark: '#3b3a45', gloom: '#6d6a5e'
    };
    T.fade = function (c, k) { var f = mix(c, '#dfe3dc', k == null ? 0.42 : k); return T.lit && T.lit() ? mix(f, '#454a6a', 0.58) : f; };   // beyond-plane backdrop tone (dusk-tinted during A6; static layers are redrawn when dusk crosses 0.5)

    /* ---- levels and stations (dossier section 2). All metres. ---- */
    T.L = { TH: 0, TL: -3.2, MOATMIN: -0.8 };
    T.WH = { x0: 0, x1: 24, top: 2.2, soffit: 1.6, bed: -4.0, sl0: 1.6, sl1: 2.6, sill: -3.4, gateH: 4.0, beam: 4.6, wl: 3.6 };   // wharf + sluice
    T.ST = { x0: 31, w1: 33.6, b1: 44, x1: 46, sill: -3.2, spring: 1.2, crown: 3.4, bed: -3.8, hall: 7.0, hallTop: 11.8, eaves: 12.2, ridge: 14.6, par: 13.6,
             stepX0: 37.5, stepY0: -3.4, stepX1: 46.5, stepY1: 2.4 };   // St Thomas's Tower
    T.WL = { x0: 46.5, x1: 56, y: 2.4 };                               // Water Lane
    T.GT = { x0: 56, x1: 67, y0: 2.4, y1: 4.6, pcx: 57.1, ch0: 57.4, ch1: 65.6, chY: 9.8, chTop: 17.0, roof: 17.3, par: 18.4,
             pcDown: 2.5, pcUp: 6.9, pcH: 4.7, wx: 58.6, wy: 10.9, sheaveY: 15.6 };   // Garden (Bloody) Tower
    T.IW = { x0: 67, step1: 80, y: 6.0, jh0: 92, jh1: 100, jhF1: 6.2, jhF2: 9.9, jhEaves: 14.2, jhRidge: 15.6 };
    T.WT = { x0: 100, x1: 132.6, gS: 6.0, gN: 8.5, fB: 5.2, f1: 11.0, f2: 17.5, fG: 23.0, vault: 27.25, roof: 29.8, walk: 31.0, bat: 33.4, tur: 39.5,
             sB: 104.6, s1: 104.0, s2: 103.7, cw0: 113.2, cw1: 115.6, nB: 128.0, n1: 128.6, n2: 129.2,
             vx0: 129.9, vx1: 133.2, vn: 131.55, vout: 134.9, vtop: 34.5, wellX: 121.0, wellBot: -7.0, wellW: -4.5,
             posts: [117.6, 119.9, 122.2, 124.5, 126.6] };
    T.NG = { s2: 150, cyW: 170, sp0: 172.0, sp1: 172.8, nave1: 180.9, pier: 181.3, ais0: 181.7, ais1: 187.7, sp2: 188.5, fl: 9.0, tie: 15.0, ridge: 16.4, ridgeX: 176.9,
             ic0: 190.5, ic1: 193.3, icTop: 18.2, icWalk: 16.6, ms: 7.0, mh0: 193.3, mh1: 198.6, ch0: 201.8, ch1: 207.0, chF1: 7.2, chF2: 10.2,
             oc0: 207.0, oc1: 209.6, ocTop: 14.0, ocWalk: 12.4, moat1: 249, scaf0: 296, scaf1: 302 };
    /* lower register: world = local + offset */
    T.LR = { top: -20, bot: -68, dy: -58, W: { x0: -82, x1: 45, dx: -80 }, B: { x0: 58, x1: 124, dx: 60 }, Cc: { x0: 136, x1: 158, dx: 138 }, KP: { x0: 170, x1: 226 }, TB: { x0: 238, x1: 322 }, pTop: -26, pBot: -66 };
    T.Wp = function (w, y) { return [w - 80, y - 58]; }; T.Bp = function (u, y) { return [u + 60, y - 58]; }; T.Cp = function (v, y) { return [v + 138, y - 58]; };

    /* ---- piecewise-linear profiles ---- */
    function pl(pts) { return function (x) { var i, n = pts.length; if (x <= pts[0][0]) return pts[0][1]; for (i = 1; i < n; i++) if (x <= pts[i][0]) { var a = pts[i - 1], b = pts[i]; return b[0] === a[0] ? b[1] : a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return pts[n - 1][1]; }; }
    T.pl = pl;
    // top of natural/made ground and beds along A–A (buildings sit on / in this)
    T.SURF = [[-90, -8], [-60, -7.6], [-30, -6.6], [-12, -5.2], [-2, -4.2], [0, -4.0], [24, -3.8], [37.5, -3.8], [37.5, -3.4], [46.5, 2.4], [56, 2.4], [67, 4.6], [80, 6.0], [100, 6.0], [100, 5.2], [132.6, 5.2], [132.6, 8.5], [150, 8.8], [172, 9.0], [190.5, 9.0], [190.5, 7.0], [209.6, 7.0], [209.6, -3.6], [215, -4.0], [229, -4.6], [243, -4.0], [249, -2.0], [252, 0.4], [258, 5.0], [264, 9.5], [272, 11.0], [300, 11.8], [330, 12.5]];
    T.surf = pl(T.SURF);
    T.clayTop = pl([[-90, -9], [0, -9], [30, -7], [130, -5], [210, -4.9], [250, -3.4], [330, -2]]);
    T.gravTop = pl([[30, -4.2], [56, 1.0], [67, 2.0], [80, 3.0], [100, 3.0], [132, 5.0], [172, 6.0], [210, 5.5], [264, 5.0], [330, 5.6]]);
    T.stepsWaterX = function (lv) { return 37.5 + (lv + 3.4) * 1.58; };

    /* ---- simulation state (S.reset restores this copy) ---- */
    S.state = {
      tp: 246.6, T: -0.9, B: -0.8, N: -0.8, hi: 0.0,     // tide phase (s of a 300 s cycle), Thames, basin/south moat, north moat, last high mark
      gate: 1,                                           // wharf sluice lift 0 (shut) … 1 (up 4 m)
      s1: 12, a1: 0,                                     // clock of the barge story; a1 = 1 while "Bring in the prisoner" is driving it
      pc: 1, pcV: 0, pcW: 1, pcWV: 0,                    // Garden Tower and Byward/Middle portcullises: 1 raised, 0 down (+ velocity for the free drop)
      db: 0, gl: 0, tg: 0,                               // drawbridges raised 0..1, gate leaves shut 0..1, Traitors' Gate leaves shut 0..1
      dusk: 0, alarm: 0, salute: 0, shot: 0,             // light level; alarm 0..1; time of the last gun (for birds, smoke)
      glN: [0, 0, 0], dbN: [0, 0, 0],                   // night: Lion, Middle, Byward gate leaves shut / drawbridges raised
      sph: 0,                                            // striking phase (s), advanced at double rate in the last push of A4
      wind: 1.2, cro: 0                                 // cro: crane cycle offset (s), set by the salute so the crane lifts a gun while it runs
    };
    T.tideAt = function (tp) { return -1.6 + 1.6 * Math.cos(TAU * tp / 300); };
    T.rising = function () { return Math.sin(TAU * S.state.tp / 300) < 0; };
    /* local water level at station x on A–A */
    T.wl = function (x) { var st = S.state; if (x < 1.6) return st.T; if (x < 2.6) return st.T + (st.B - st.T) * (x - 1.6); if (x < 150) return st.B; return st.N; };
    /* barge story clock helpers (see stories.js): the barge needs the sluice up and the river level with the basin */
    /* A6 night timeline (s): lock Lion / Middle / Byward leaves, raise their drawbridges, Garden Tower grille down, end */
    T.N = { gl: [43, 69.5, 90], db: [51, 66.5, 88.5], pcDown: 106, end: 122 };
    T.S1 = { wait: 43, land: 108, back: 228, out: 268, end: 312 };
    T.bargeInChannel = function () { var s = S.state.s1; return (s > T.S1.wait && s < 64) || (s > T.S1.back && s < T.S1.out); };

    S.onUpdate(function (t, dt) {
      var st = S.state, e;
      /* tide: free-running 300 s cycle; "Turn the tide" runs it 5x (one tide a minute); "Bring in the prisoner" hurries a low tide up to the sill */
      var rate = S.actionRunning('tide') ? 5 : 1;
      var okWater = st.T >= -0.86;
      if (st.a1 && !okWater && st.s1 < T.S1.wait + 1) rate = 9;
      st.tp = (st.tp + dt * rate) % 300; st.T = T.tideAt(st.tp);
      if (st.T > st.hi - 0.02 || st.tp < 2) st.hi = st.T; else st.hi = Math.max(st.T, st.hi - dt * 0.004);    // wet band dries slowly
      /* sluice keeper: gate up while the river stands at or above the impounded level (-0.8), down otherwise; never down on the barge */
      var shut = S.actionRunning('gates') && S.actionTime('gates') > 10 && S.actionTime('gates') < 37;
      var want = ((st.T >= -0.8) || T.bargeInChannel()) && !shut ? 1 : 0;
      st.gate = clamp(st.gate + clamp(want - st.gate, -dt / 6, dt / 8), 0, 1);
      if (st.gate > 0.12) st.B += (st.T - st.B) * (1 - Math.exp(-dt / 4));   // sluice up: the basin follows the river (the lattice lets it through)
      else st.B += (Math.max(st.T, -1.2) - st.B) * (1 - Math.exp(-dt / 400));   // sluice down: held, seeping out very slowly
      st.N += (clamp(st.B, -0.8, -0.2) - st.N) * (1 - Math.exp(-dt / 20));
      /* barge story clock with two holds: off the wharf until the gate is up, and in the basin until the next tide */
      var r1 = st.a1 ? 2 : 1, s = st.s1, canPass = st.gate > 0.9 && Math.abs(st.T - st.B) < 0.25 && okWater;
      if (s >= T.S1.wait - 0.5 && s < T.S1.wait && !canPass) r1 = 0;
      if (s >= T.S1.back - 0.5 && s < T.S1.back && !(canPass && (T.rising() || st.T > -0.3))) r1 = 0;
      st.s1 = s + dt * r1; if (st.s1 >= T.S1.end) { st.s1 = 0; }
      if (st.a1 && st.s1 > T.S1.back - 2) st.a1 = 0;
      /* portcullises: target from actions; free drop under gravity with two bounces, windlass speed otherwise */
      var gA = S.actionRunning('gates') ? S.actionTime('gates') : -1, nA = S.actionRunning('night') ? S.actionTime('night') : -1;
      var pcWant = 1, pcWWant = 1, dbWant = 0, glWant = 0, tgWant = 0;
      if (gA >= 0) { if (gA > 15 && gA < 37) pcWant = 0; if (gA > 7 && gA < 37) pcWWant = 0; if (gA > 4 && gA < 38) dbWant = 1; if (gA > 10 && gA < 38) { glWant = 1; tgWant = 1; } }   // round 4: staged so each shot of the A2 camera sees one gate move
      if (nA >= 0) { if (nA > T.N.pcDown && nA < T.N.end) pcWant = 0; if (nA > 8 && nA < T.N.end) tgWant = 1; }
      /* night: each gate locked and its drawbridge raised as the Gentleman Porter's party passes (times in T.N) */
      for (e = 0; e < 3; e++) { var on = nA >= 0 && nA < T.N.end;
        st.glN[e] = clamp(st.glN[e] + ((on && nA > T.N.gl[e]) ? dt / 3 : -dt / 6), 0, 1);
        st.dbN[e] = clamp(st.dbN[e] + ((on && nA > T.N.db[e]) ? dt / 7 : -dt / 8), 0, 1); }
      if (st.a1 && st.s1 > 172 && st.s1 < 196) pcWant = 0;
      st.pc = clamp(st.pc + clamp(pcWant - st.pc, -dt / (gA >= 0 ? 3.5 : 8), dt / 12), 0, 1);   // alarm: pawl knocked off, the grille runs down fast
      if (pcWWant < st.pcW && gA >= 0) {   // emergency drop: gravity on a 4.4 m travel, bounce twice
        st.pcWV -= 9.8 / 4.4 * dt; st.pcW += st.pcWV * dt; if (st.pcW <= 0) { st.pcW = 0; st.pcWV = st.pcWV < -0.35 ? -st.pcWV * 0.22 : 0; if (st.pcWV === 0) st.pcW = 0; }
      } else { st.pcWV = 0; st.pcW = clamp(st.pcW + clamp(pcWWant - st.pcW, -dt / 8, dt / 12), 0, 1); }
      st.db = clamp(st.db + clamp(dbWant - st.db, -dt / 8, dt / 10), 0, 1);
      st.gl = clamp(st.gl + clamp(glWant - st.gl, -dt / 8, dt / 8), 0, 1);
      st.tg = clamp(st.tg + clamp(tgWant - st.tg, -dt / 8, dt / 8), 0, 1);
      /* dusk for "Lock up for the night" */
      var dk = nA >= 0 && nA < T.N.end ? 1 : 0; e = Math.min(1, dt * 0.25); st.dusk += (dk - st.dusk) * e;
      st.alarm += (((gA >= 0 && gA < 38) ? 1 : 0) - st.alarm) * Math.min(1, dt * 2);
      if ((st.dusk > 0.5) !== !!T.litDrawn) S.redrawStatic();
    });
    T.pcY = function () { return T.GT.pcDown + (T.GT.pcUp - T.GT.pcDown) * S.state.pc; };   // y of the Garden Tower grille's feet
    T.dusk = function () { return S.state.dusk; };
    T.lit = function () { return S.state.dusk > 0.5; };

    /* ---- drawing helpers shared by the part files ---- */
    /* round 4: micro-loops for people who would otherwise hold one pose for a minute. T.fidget picks from a list of
       poses (or {pose, facing, prop} objects) in turn, each held `per` s, offset by seed. T.pace: a short pace away and
       back every `per` s ({dx, walk, dir}). */
    T.fidget = function (t, seed, list, per) { per = per || 7; var k = Math.floor((t + seed * 3.7) / per), v = list[((k % list.length) + list.length) % list.length]; return typeof v === 'string' ? { pose: v } : Object.assign({}, v); };
    T.pace = function (t, seed, amp, per) { per = per || 30; var u = XS.loop(t + seed * 5.3, per), w = Math.abs(amp) / 0.9 / per;   // walk at 0.9 m/s
      if (u < 0.5) return { dx: 0, walk: false, dir: amp > 0 ? 1 : -1 }; if (u < 0.5 + w) return { dx: amp * (u - 0.5) / w, walk: true, dir: amp > 0 ? 1 : -1 };
      if (u < 0.75) return { dx: amp, walk: false, dir: amp > 0 ? -1 : 1 }; if (u < 0.75 + w) return { dx: amp * (1 - (u - 0.75) / w), walk: true, dir: amp > 0 ? -1 : 1 }; return { dx: 0, walk: false, dir: amp > 0 ? 1 : -1 }; };
    T.cutR = function (g, x0, y0, x1, y1, m) { g.rect(x0, y0, x1 - x0, y1 - y0, { cut: m || 'twRag' }); };
    T.cutP = function (g, pts, m) { g.poly(pts, { cut: m || 'twRag' }); };
    /* round 4: chimney smoke now uses the engine's wisp emitters (r3); T.puff stays: the salute smoke is a closed-form
       function of each gun's firing time, so it scrubs and shoots exactly. */
    T.puff = function (g, x, y, r, alpha, seed) {
      if (r <= 0.02 || alpha <= 0.01) return; var i, rr = XS.rand(seed || 1), top = [];
      for (i = 0; i < 7; i++) { var ax = x + (i / 6 - 0.5) * r * 1.9, ay = y + Math.sin(i / 6 * Math.PI) * r * 0.55, ar = r * (0.32 + 0.22 * Math.sin(i / 6 * Math.PI)) * (0.85 + rr() * 0.3);
        g.ellipse(ax, ay, ar * 1.15, ar * 0.85, { fill: '#f2efe6', alpha: alpha }); top.push([ax, ay, ar]); }
      if (g.px * r > 12) top.forEach(function (q) { g.arc(q[0], q[1], q[2] * 0.95, 0.45, Math.PI - 0.45, { stroke: '#b9b6ac', lw: 'hair', alpha: alpha * 0.8 }); });
    };
    /* the infilled Norman ditch (c. 1070s, filled when the bailey was enlarged): tip lines of silt and dumped rubbish */
    T.normanDitch = function (g, r) {
      var pts = [139, 8.0, 141, 3.2, 145, 3.0, 147, 8.2], i, k, x, y;
      g.poly(pts, { fill: '#7d6a4c' });
      g.push(); g.clip(function (c) { c.moveTo(139, 8.0); c.lineTo(141, 3.2); c.lineTo(145, 3.0); c.lineTo(147, 8.2); c.closePath(); });
      var lens = ['#5e4e38', '#958a6c', '#6a5a40', '#a59a78', '#4f4232', '#8f8064', '#6e5e44'];
      for (k = 0; k < 7; k++) { var y0 = 3.2 + k * 0.72; g.path(function (c) { c.moveTo(138.5, y0 + 0.5); c.quadraticCurveTo(143, y0 - 0.45, 147.5, y0 + 0.55); c.lineTo(147.5, y0 + 1.3); c.quadraticCurveTo(143, y0 + 0.28, 138.5, y0 + 1.25); c.closePath(); }, { fill: lens[k] }); }
      for (k = 1; k < 8; k++) { var yy = 3.2 + k * 0.72; g.quad(138.5, yy + 0.5, 143, yy - 0.45, 147.5, yy + 0.55, { stroke: '#3a2e22', lw: 'hair', alpha: 0.6 }); }
      for (i = 0; i < 14; i++) { x = 140.2 + r() * 5.6; y = 3.4 + r() * 4.2; var w = 0.18 + r() * 0.3; g.poly([x, y, x + w * 0.3, y + w * 0.6, x + w, y + w * 0.5, x + w * 0.9, y - 0.02], { fill: '#a9a391', stroke: P.ink, lw: 'hair' }); }   // ragstone rubble
      if (g.px > 12) { for (i = 0; i < 10; i++) { x = 140.5 + r() * 5; y = 3.6 + r() * 4; g.poly([x, y, x + 0.18, y + 0.05, x + 0.22, y - 0.06], { fill: '#b0603f', stroke: P.ink, lw: 'hair' }); }        // potsherds
        for (i = 0; i < 8; i++) { x = 140.6 + r() * 5; y = 3.5 + r() * 4; g.ellipse(x, y, 0.07, 0.04, { fill: '#e8e2d0', stroke: '#8a8270', lw: 'hair' }); } }  // oyster shells
      if (g.px > 18) {   // a dog dumped in the ditch: skull, spine, ribs, legs
        var dx = 142.2, dy = 4.25; g.ellipse(dx - 0.42, dy + 0.06, 0.11, 0.07, { fill: '#ece4cc', stroke: P.ink, lw: 'hair' });
        g.line(dx - 0.3, dy + 0.06, dx + 0.35, dy + 0.1, { stroke: '#ece4cc', lw: 1.6 }); for (i = 0; i < 6; i++) g.line(dx - 0.2 + i * 0.07, dy + 0.08, dx - 0.22 + i * 0.07, dy - 0.08, { stroke: '#ece4cc', lw: 1 });
        g.line(dx - 0.15, dy + 0.06, dx - 0.25, dy - 0.2, { stroke: '#ece4cc', lw: 1.2 }); g.line(dx + 0.3, dy + 0.1, dx + 0.42, dy - 0.14, { stroke: '#ece4cc', lw: 1.2 }); g.line(dx + 0.35, dy + 0.1, dx + 0.6, dy + 0.2, { stroke: '#ece4cc', lw: 1 }); }
      g.pop();
      g.poly(pts, { stroke: P.ink, lw: 'fine' });
      if (g.px > 9) g.text('infilled Norman ditch', 143, 7.55, { size: 0.32, fill: '#f0e6cc', align: 'center', minPx: 5 });
    };
    /* masonry seen in elevation beyond the cut; o.far = paler backdrop */
    T.elev = function (g, x0, y0, x1, y1, o) {
      o = o || {}; var col = o.color || P.rag; if (o.far) col = T.fade(col, o.far === true ? 0.42 : o.far);
      if (g.px > 7 && !o.plain) K.ashlar(g, x0, y0, x1 - x0, y1 - y0, { color: col, course: o.course || 0.38, len: o.len || 0.8, seed: o.seed || 5 }); else g.rect(x0, y0, x1 - x0, y1 - y0, col);
      if (o.shade) g.shade(x1 - (x1 - x0) * o.shade, y0, (x1 - x0) * o.shade, y1 - y0, 0.14);
      if (o.outline !== false) g.rect(x0, y0, x1 - x0, y1 - y0, { stroke: o.far ? mix(P.ink, '#cfd6d6', 0.45) : P.ink, lw: o.far ? 'hair' : 'fine' });
    };
    /* crenellated parapet in elevation along y (top of wall); merlon 2.0, crenel 1.0 by default */
    T.crenel = function (g, x0, x1, y, h, o) {
      o = o || {}; var col = o.color || P.rag, mw = o.m || 2.0, cw = o.c || 1.0, x, c = g.ctx, ink = o.far ? mix(P.ink, '#cfd6d6', 0.45) : P.ink;
      if (o.far) col = T.fade(col, o.far === true ? 0.42 : o.far);
      c.beginPath(); c.moveTo(x0, y); c.lineTo(x0, y + h);
      for (x = x0; x < x1 - 0.01; x += mw + cw) { var a = Math.min(x1, x + mw), b = Math.min(x1, x + mw + cw); c.lineTo(a, y + h); if (a < x1) { c.lineTo(a, y + h * 0.45); c.lineTo(b, y + h * 0.45); if (b < x1) c.lineTo(b, y + h); } }
      c.lineTo(x1, y); c.closePath(); g.paint({ fill: col, stroke: ink, lw: o.far ? 'hair' : 'fine' });
    };
    /* a tower seen beyond the plane: body, shade on the right third, battlements, slits */
    T.farTower = function (g, x0, x1, y0, y1, o) {
      o = o || {}; var far = o.far == null ? 0.42 : o.far, col = T.fade(o.color || P.rag, far), w = x1 - x0, ink = mix(P.ink, '#cfd6d6', 0.4), i;
      g.rect(x0, y0, w, y1 - y0, col); if (g.px > 9) K.ashlar(g, x0, y0, w, y1 - y0, { color: col, course: 0.5, len: 1.1, seed: o.seed || 7 });
      if (o.round !== false) { g.shade(x0 + w * 0.68, y0, w * 0.32, y1 - y0, 0.13); g.light(x0, y0, w * 0.14, y1 - y0, 0.2); }
      g.rect(x0, y0, w, y1 - y0, { stroke: ink, lw: 'fine' });
      if (o.string) g.line(x0, y1 - 1.2, x1, y1 - 1.2, { stroke: ink, lw: 'hair' });
      if (o.cren !== false) T.crenel(g, x0 - 0.15, x1 + 0.15, y1, o.crenH || 1.2, { color: o.color || P.rag, far: far, m: o.m || 1.4, c: o.cc || 0.8 });
      var n = o.slits == null ? 2 : o.slits; if (g.px > 5) for (i = 0; i < n; i++) g.rect(x0 + w * (0.3 + 0.4 * (i % 2)) - 0.1, y0 + (y1 - y0) * (0.35 + 0.28 * i) , 0.2, 1.1, { fill: mix(P.dark, col, 0.35) });
    };
    /* close-studded timber framing with daub panels (Tudor London: ochre, not black-and-white) */
    T.frame = function (g, x, y, w, h, o) {
      o = o || {}; var oak = o.oak || P.oak, daub = o.daub || P.daub, far = o.far, ink = far ? mix(P.ink, '#cfd6d6', 0.4) : P.ink, sp = o.stud || 0.55, c = g.ctx, i;
      if (far) { oak = T.fade(oak, far); daub = T.fade(daub, far); }
      g.rect(x, y, w, h, daub);
      if (g.px > 5) { c.beginPath(); for (i = x + sp; i < x + w - 0.05; i += sp) { c.moveTo(i, y); c.lineTo(i, y + h); } g.paint({ stroke: oak, lwWorld: 0.16, minLw: 0.6 }); }
      var rails = o.rails || [0, 1]; for (i = 0; i < rails.length; i++) g.rect(x, y + (h - 0.22) * rails[i], w, 0.22, oak);
      g.rect(x, y, 0.22, h, oak); g.rect(x + w - 0.22, y, 0.22, h, oak);
      g.rect(x, y, w, h, { stroke: ink, lw: far ? 'hair' : 'fine' });
    };
    /* pitched tile roof in elevation: pts = flat polygon; draws courses when close */
    T.tileRoof = function (g, pts, o) {
      o = o || {}; var col = o.color || P.tile; if (o.far) col = T.fade(col, o.far);
      g.poly(pts, { fill: col, stroke: o.far ? mix(P.ink, '#cfd6d6', 0.4) : P.ink, lw: o.far ? 'hair' : 'fine' });
      if (g.px > 10) { var i, y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]); y0 = Math.min(y0, pts[i + 1]); y1 = Math.max(y1, pts[i + 1]); }
        g.push(); g.clip(function (c) { c.moveTo(pts[0], pts[1]); for (i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); }); var c2 = g.ctx; c2.beginPath(); for (var y = y0 + 0.3; y < y1; y += 0.3) { c2.moveTo(x0, y); c2.lineTo(x1, y); } g.paint({ stroke: XS.col.shade(col, -0.2), lw: 'hair', alpha: 0.7 }); g.pop(); }
    };
    /* cobbles / setts as a thin surface course along a (possibly sloping) line */
    T.paving = function (g, x0, y0, x1, y1, col, th) {
      th = th || 0.18; g.poly([x0, y0 - th, x1, y1 - th, x1, y1, x0, y0], { fill: col, stroke: P.ink, lw: 'fine' });
      if (g.px > 12) { var c = g.ctx, n = Math.round((x1 - x0) / 0.28), i; c.beginPath(); for (i = 1; i < n; i++) { var u = i / n, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; c.moveTo(x, y); c.lineTo(x, y - th); } g.paint({ stroke: XS.col.shade(col, -0.25), lw: 'hair' }); }
    };
    /* a lead ogee ("onion") cupola with gilt vane; x = centre, y = turret wall top */
    T.cupola = function (g, x, y, w, o) {
      o = o || {}; var far = o.far == null ? 0 : o.far, lead = far ? T.fade(P.lead, far) : P.lead, ink = far ? mix(P.ink, '#cfd6d6', 0.4) : P.ink, r = w / 2, h = o.h || 4.0;
      g.path(function (c) { c.moveTo(x - r * 0.8, y); c.bezierCurveTo(x - r * 1.25, y + h * 0.25, x - r * 1.0, y + h * 0.6, x - r * 0.25, y + h * 0.8); c.quadraticCurveTo(x - r * 0.05, y + h * 0.9, x, y + h); c.quadraticCurveTo(x + r * 0.05, y + h * 0.9, x + r * 0.25, y + h * 0.8); c.bezierCurveTo(x + r * 1.0, y + h * 0.6, x + r * 1.25, y + h * 0.25, x + r * 0.8, y); c.closePath(); }, { fill: lead, stroke: ink, lw: far ? 'fine' : 'obj' });
      if (g.px > 6) { g.path(function (c) { for (var i = -2; i <= 2; i++) { if (!i) continue; c.moveTo(x + i * r * 0.36, y); c.bezierCurveTo(x + i * r * 0.56, y + h * 0.25, x + i * r * 0.45, y + h * 0.6, x + i * r * 0.1, y + h * 0.82); } }, { stroke: XS.col.shade(lead, -0.25), lw: 'hair' });
        g.path(function (c) { c.moveTo(x + r * 0.45, y); c.bezierCurveTo(x + r * 1.1, y + h * 0.25, x + r * 0.9, y + h * 0.6, x + r * 0.2, y + h * 0.8); c.lineTo(x + r * 0.25, y + h * 0.8); c.bezierCurveTo(x + r * 1.0, y + h * 0.6, x + r * 1.25, y + h * 0.25, x + r * 0.8, y); c.closePath(); }, { fill: '#1c2536', alpha: 0.14 }); }
      g.line(x, y + h, x, y + h + 2.0, { stroke: ink, lw: 'fine' }); g.circle(x, y + h + 0.25, 0.16, { fill: '#d8b24a', stroke: ink, lw: 'hair' });
    };
    /* gilt vane with the royal arms: dynamic (yaws with the wind) */
    T.vane = function (g, x, y, ph, far) {
      var a = 0.14 * Math.sin(g.t * 0.7 + ph) + 0.05 * Math.sin(g.t * 2.3 + ph * 3), w = 1.25 * Math.cos(a);
      g.poly([x, y, x + w, y + 0.05, x + w, y + 0.75, x, y + 0.8], { fill: far ? '#d9c078' : '#d8b24a', stroke: far ? '#7c7f86' : P.ink, lw: 'hair' });
      if (g.px > 22) { g.rect(x + w * 0.1, y + 0.42, w * 0.4, 0.3, '#2f4f9a'); g.rect(x + w * 0.5, y + 0.42, w * 0.4, 0.3, '#b3262a'); g.rect(x + w * 0.1, y + 0.1, w * 0.4, 0.3, '#b3262a'); g.rect(x + w * 0.5, y + 0.1, w * 0.4, 0.3, '#2f4f9a'); }
      g.poly([x, y + 0.3, x - 0.5, y + 0.4, x, y + 0.5], { fill: '#d8b24a', stroke: P.ink, lw: 'hair' });
    };
    /* window seen in a far wall: small Tudor/medieval light; lit yellow at dusk by the fx layer (T.winLights) */
    T.win = function (g, x, y, w, h, o) { o = o || {}; var lit = T.lit() && !o.dark, f = lit ? '#f2c35a' : (o.fill || '#4a5560'); if (!g.measuring) T.litDrawn = T.lit(); g.rect(x, y, w, h, { fill: f, stroke: o.far ? '#7c7f86' : P.ink, lw: 'hair' }); if (o.arch) g.sector(x + w / 2, y + h, w / 2, 0, Math.PI, { fill: f, stroke: o.far ? '#7c7f86' : P.ink, lw: 'hair' }); if (g.px > 14 && w > 0.5) { g.line(x + w / 2, y, x + w / 2, y + h, { stroke: P.caenSh, lw: 'fine' }); } };

    /* ---- costumes of 1540 (dossier 5.1). No ruffs, no scarlet Tower warders. ---- */
    var CO = T.cos = {};
    function base(seed, o) { var b = C.medievalGuard(seed, { prop: undefined, hat: 'tudor', hatColor: '#23252f', top: '#8a7a62', bottom: '#8a8d94', garment: 'tunic', shoes: '#2e241e', belt: '#3a2a22' }), k; var r = XS.rand(seed * 7 + 3); b.beard = r.chance(0.55);
      b.hair = r.pick(['#2a2018', '#4a3423', '#6b4a2a', '#8a5a2a', '#b07a3a', '#5a5148', '#9a948a', '#1c1814', '#d8c8a0']); b.hatColor = r.pick(['#23252f', '#3a2a22', '#2f3a2a', '#4a2a2a', '#23252f']);   // round 4: fewer clones
      for (k in o) b[k] = o[k]; return b; }
    CO.warder = function (s, o) { return base(s, Object.assign({ garmentColor: P.russet, top: P.russet, trim: '#d8b24a', prop: 'halberd', bulk: 1.08 }, o)); };
    CO.yeoman = function (s, o) { return base(s, Object.assign({ garmentColor: P.scarlet, top: P.scarlet, bottom: '#f0ede0', trim: '#1a1a22', stripe: '#1a1a22', buttons: '#e8c04a', prop: 'halberd', bulk: 1.12 }, o)); };
    CO.soldier = function (s, o) { var r = XS.rand(s); return base(s, Object.assign({ garmentColor: r.chance(0.75) ? P.white : '#8d9096', top: P.white, tabard: null, crossbelts: null, sash: '#c0282c', hat: r.pick(['kettle', 'steel', 'kettle']), hatColor: '#9aa3ad', prop: r.pick(['pike', 'halberd', 'pike']), bottom: '#6a6458' }, o)); };
    CO.gunner = function (s, o) { var r = XS.rand(s); return base(s, Object.assign({ garmentColor: r.pick(['#5a6a7c', '#6b5a48', '#4f5d6e']), top: '#5a6a7c', bottom: '#5a5148', hat: r.pick(['tudor', 'coif', 'none']) }, o)); };
    CO.servant = function (s, o) { var r = XS.rand(s * 3 + 1), c = r.pick([P.blue, '#2f4f6a', '#4a5a7a', '#5a4a6a', '#3a5a4a', P.blue]); return base(s, Object.assign({ garmentColor: c, top: r.chance(0.5) ? c : '#d9d2bc', bottom: r.pick(['#8a8d94', '#6a6458', '#5a5148']), hat: XS.rand(s).pick(['tudor', 'none', 'coif', 'hood']) }, o)); };
    CO.labourer = function (s, o) { var r = XS.rand(s); return base(s, Object.assign({ garmentColor: r.pick(['#9a8a6a', '#8a7a62', '#7a6a52', '#a39474']), top: '#b8ab8c', bottom: '#b8a98a', legs: r.chance(0.5) ? 'bare' : 'long', hat: r.pick(['hood', 'hood', 'coif', 'none']), hatColor: '#8a7a5c', sleeves: r.chance(0.5) ? 'short' : 'long' }, o)); };
    CO.craft = function (s, o) { var r = XS.rand(s); return base(s, Object.assign({ garment: 'apron', garmentColor: r.pick(['#7a5c3c', '#6a4a30', '#8a7a62', '#5a4a3a']), top: r.pick(['#d9d2bc', '#c9b48a', '#b8ab8c', '#e6dcc0', '#9a8a6a']), bottom: r.pick(['#6a6458', '#5a5148', '#7a6a52']), hat: r.pick(['coif', 'none', 'coif']), hatColor: '#e6dfc8', sleeves: 'short' }, o)); };
    CO.mint = function (s, o) { var r = XS.rand(s * 5 + 2); return CO.craft(s, Object.assign({ garmentColor: r.pick(['#6a4a30', '#5a4a3a', '#7a5c3c']), hat: r.pick(['coif', 'none', 'hood', 'coif']), hatColor: r.pick(['#7a5c3c', '#e6dfc8', '#5a4a3a']), build: 0.85 + r() * 0.3 }, o)); };
    CO.clerk = function (s, o) { var r = XS.rand(s); return base(s, Object.assign({ garment: 'robe', garmentColor: r.pick(['#22242e', '#27324f', '#2c2a36']), top: '#22242e', bottom: '#22242e', hat: 'tudor', beard: r.chance(0.4) }, o)); };
    CO.officer = function (s, o) { return C.tudorNoble(s, Object.assign({ hat: 'tudor', hatColor: '#22242e' }, o)); };
    CO.courtier = function (s, o) { var r = XS.rand(s); return C.tudorNoble(s, Object.assign({ garmentColor: r.pick(['#22242e', '#7a1f2e', '#8c5a2a', '#3a2a4a']), cape: '#2a2630', hat: 'tudor', hatColor: '#22242e', prop: undefined }, o)); };
    CO.woman = function (s, o) { var r = XS.rand(s), h = r.int ? r.int(0, 3) : Math.floor(r() * 4);   // round 4: varied headgear, aprons and builds (the Green women were clones)
      var hat = ['coif', 'headscarf', 'hood', 'coif'][h], hc = hat === 'coif' ? r.pick(['#f0ede0', '#e6dcc0', '#f4f1e8']) : hat === 'hood' ? r.pick(['#3a3a40', '#6a3a2a', '#2f4a3a']) : r.pick(['#d8c8a0', '#b8483a', '#e6dcc0']);
      return C.servant(s * 2 + 1, Object.assign({ garment: 'dress', garmentColor: r.pick(['#a8483a', '#3f5f8a', '#4f7a4f', '#b8a98a', '#8a5a3a', '#6a4a6a']), top: r.pick(['#b8a98a', '#e6dcc0', '#8a7a62', '#c9b48a']), hat: hat, hatColor: hc, hairStyle: r.pick(['bun', 'long', 'bun']), build: 0.82 + r() * 0.2, beard: false, sash: null }, o)); };
    CO.lady = function (s, o) { return C.tudorLady(s, Object.assign({ hat: 'veil' }, o)); };
    CO.child = function (s, o) { var r = XS.rand(s); return r.chance(0.5) ? CO.woman(s, Object.assign({ child: true, build: 0.58 + r() * 0.12 }, o)) : base(s, Object.assign({ garmentColor: r.pick(['#6a7a5a', '#8a6a4a', P.blue, '#9a8a6a']), child: true, build: 0.56 + r() * 0.14, beard: false, hat: r.pick(['none', 'coif', 'tudor']) }, o)); };
    CO.bargeman = function (s, o) { return base(s, Object.assign({ garmentColor: P.green, top: P.green, bottom: P.greenW, stripe: P.greenW, hat: 'tudor', hatColor: P.green }, o)); };
    CO.waterman = function (s, o) { return base(s, Object.assign({ garmentColor: P.russet, top: '#a06040', bottom: '#6a6458', hat: 'cap', hatColor: '#5a4a3a' }, o)); };
    CO.sailor = function (s, o) { var r = XS.rand(s); return base(s, Object.assign({ garment: 'none', top: r.pick(['#b8ab8c', '#9a6a4a', '#6a7a8a']), bottom: '#b0a488', legs: 'short', barefoot: true, shoes: 'none', hat: 'cap', hatColor: r.pick(['#8a3a2a', '#5a6a4a', '#3a4a6a']) }, o)); };
    CO.cook = function (s, o) { return base(s, Object.assign({ garment: 'apron', garmentColor: '#f0ede0', top: '#d9d2bc', bottom: '#6a6458', hat: 'coif', hatColor: '#f0ede0', sleeves: 'short' }, o)); };
    CO.priest = function (s, o) { return base(s, Object.assign({ garment: 'robe', garmentColor: '#f4f1e8', top: '#22242e', bottom: '#22242e', hat: 'cap', hatColor: '#22242e', beard: false }, o)); };
    CO.towns = function (s) { var r = XS.rand(s * 13 + 1), k = r(); return k < 0.3 ? CO.woman(s) : k < 0.45 ? CO.servant(s, { hat: 'tudor' }) : k < 0.6 ? CO.clerk(s) : k < 0.72 ? CO.courtier(s, { cape: null }) : k < 0.85 ? CO.labourer(s) : CO.craft(s); };
    CO.gaoler = function (s, o) { return base(s, Object.assign({ garmentColor: '#6b4a30', top: '#6b4a30', bottom: '#5a5148', hat: 'tudor', bulk: 1.15 }, o)); };

    /* =====================================================================================
       GEOLOGY AND GROUND (BACK, lowest z). Sequence right, levels approximate (dossier 8.3).
       ===================================================================================== */
    function strip(g, x0, x1, top, bot, cut) {   // polygon between two profile functions, clipped under the surface
      var xs = [x0, x1], i, a = [], b = [];
      T.SURF.forEach(function (p) { if (p[0] > x0 && p[0] < x1) { xs.push(p[0] - 0.001); xs.push(p[0] + 0.001); } });
      for (i = Math.ceil(x0 / 6) * 6; i < x1; i += 6) xs.push(i);
      xs.sort(function (p, q) { return p - q; });
      for (i = 0; i < xs.length; i++) { var x = xs[i], s = T.surf(x), tt = Math.min(s, top(x)), bb = Math.min(tt, bot(x)); a.push(x, tt); b.push([x, bb]); }
      for (i = b.length - 1; i >= 0; i--) a.push(b[i][0], b[i][1]);
      g.poly(a, { cut: cut, stroke: false });
    }
    var BIG = function () { return 99; }, DEEP = function () { return -20; };
    S.back({ z: -90, name: 'geology', bbox: [-90, -20, 330, 13] }, function (g) {
      var v0 = g.visX0(-90), v1 = g.visX1(330); if (v1 <= v0) return;
      strip(g, -90, 330, T.clayTop, DEEP, 'twClay');
      strip(g, -90, 31, BIG, T.clayTop, 'twAlluv');
      strip(g, 30, 330, T.gravTop, T.clayTop, 'twGravel');
      strip(g, 30, 67, BIG, T.gravTop, 'twFill'); strip(g, 67, 210, BIG, T.gravTop, 'twMade'); strip(g, 249, 330, BIG, T.gravTop, 'twLoam');
      // layer boundaries as fine ink lines
      var c = g.ctx, x; c.beginPath(); for (x = -90; x <= 330; x += 3) { var y = Math.min(T.surf(x), T.clayTop(x)); if (x === -90) c.moveTo(x, y); else c.lineTo(x, y); } g.paint({ stroke: P.ink, lw: 'fine', alpha: 0.55 });
      c.beginPath(); for (x = 30; x <= 330; x += 2) { var y2 = Math.min(T.surf(x) - 0.02, T.gravTop(x)); if (x === 30) c.moveTo(x, y2); else c.lineTo(x, y2); } g.paint({ stroke: P.ink, lw: 'fine', alpha: 0.5 });
      // buried 13th-century river bank under the reclaimed ground
      g.line(30, -4, 56, 1, { stroke: '#3a3324', lw: 'fine', dash: [5, 4] });
      // bottom edge of the upper register
      g.rect(-90, -20, 420, 0.5, P.paper); g.line(-90, -19.5, 330, -19.5, { stroke: P.ink, lw: 'obj' });
    });
    S.back({ z: -88, name: 'geology detail', minPx: 7, bbox: [-90, -19, 330, 12] }, function (g) {
      var r = XS.rand(41), i, x, y;
      // made ground: pale occupation lenses, potsherds, bones; Roman floor fragment; the infilled Norman ditch
      for (i = 0; i < 46; i++) { x = 68 + r() * 120; y = T.gravTop(x) + 0.3 + r() * Math.max(0.2, T.surf(x) - T.gravTop(x) - 0.9); if (x > 99 && x < 136) continue; g.rect(x, y, 1.2 + r() * 3, 0.07, { fill: r.chance(0.5) ? '#b9a67c' : '#3a2e22', alpha: 0.8 }); }
      T.normanDitch(g, r);
      for (i = 0; i < 9; i++) g.rect(148.2 + i * 0.36, 6.2, 0.3, 0.12, i % 2 ? '#b0503a' : '#e6dcc0');           // tessellated pavement fragment
      g.line(148, 6.18, 151.6, 6.18, { stroke: P.ink, lw: 'hair' });
      if (g.px > 14) for (i = 0; i < 30; i++) { x = 69 + r() * 118; if (x > 99 && x < 136) continue; y = T.surf(x) - 0.5 - r() * 1.6; if (r.chance(0.5)) g.poly([x, y, x + 0.16, y + 0.07, x + 0.2, y - 0.04], { fill: '#b0603f', stroke: P.ink, lw: 'hair' }); else { g.line(x, y, x + 0.3, y + 0.05, { stroke: '#e8e0c8', lw: 1.5 }); g.circle(x, y, 0.035, '#e8e0c8'); } }
      // wharf fill: chalk blocks, oyster shells, pile tips
      for (i = 0; i < 26; i++) { x = 31 + r() * 34; y = T.gravTop(x) + 0.2 + r() * Math.max(0.1, T.surf(x) - T.gravTop(x) - 0.7); var cw = 0.25 + r() * 0.35, ch = 0.14 + r() * 0.12; if (y > T.surf(x) - 0.4 || (x > 46 && x < 56.5)) continue; g.poly([x, y, x + cw * 0.2, y + ch, x + cw * 0.85, y + ch * 0.9, x + cw, y + ch * 0.2], { fill: '#c9c2a8', stroke: '#6e6858', lw: 'hair' }); }   // chalk lumps (none under the Water Lane setts)
      // London Clay: septarian nodules, a fossil shell
      for (i = 0; i < 16; i++) { x = -84 + r() * 408; y = -19 + r() * (T.clayTop(x) + 18); g.ellipse(x, y, 0.5 + r() * 0.5, 0.2 + r() * 0.15, { fill: '#6d7782', stroke: '#434c57', lw: 'hair' }); }
      if (g.px > 20) { g.arc(64, -12, 0.25, 0.3, 5.2, { stroke: '#d8d2c0', lw: 1.2 }); g.arc(64.05, -12, 0.13, 0.3, 5.2, { stroke: '#d8d2c0', lw: 1 }); }
      // alluvium: peat lenses
      for (i = 0; i < 9; i++) { x = -86 + r() * 110; y = -8.8 + r() * (T.surf(x) + 8.3); g.ellipse(x, y, 2 + r() * 2, 0.12, { fill: '#3f3a2c', alpha: 0.7 }); }
      // river bed stones
      for (i = 0; i < 40; i++) { x = -89 + r() * 88; g.ellipse(x, T.surf(x) + 0.03, 0.12 + r() * 0.2, 0.06 + r() * 0.06, { fill: '#8a8676', stroke: P.ink, lw: 'hair' }); }
      // Roman riverside wall stub under the Garden Tower (approx position)
      K.ashlar(g, 63.5, 0.5, 2.5, 2.9, { color: '#9a9482', course: 0.3, len: 0.6 }); [1.1, 1.9, 2.7].forEach(function (yy) { g.rect(63.5, yy, 2.5, 0.12, '#b0503a'); }); g.rect(63.5, 0.5, 2.5, 2.9, { stroke: P.ink, lw: 'fine' });
    });
    /* surface finishes along A–A (seen, not cut): mud, cobbles, gravel, grass */
    S.back({ z: -70, name: 'surfaces', bbox: [-90, -9, 330, 13] }, function (g) {
      g.line(-90, -8, -60, -7.6); var c = g.ctx, i; c.beginPath(); T.SURF.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); g.paint({ stroke: P.ink, lw: 'obj' });
      T.paving(g, 46.5, 2.4, 56, 2.4, P.cobble); T.paving(g, 67, 4.6, 80, 6.0, P.cobble);
      g.rect(80, 5.86, 20, 0.14, { fill: P.gravel, stroke: P.ink, lw: 'hair' });
      g.poly([132.6, 8.5, 150, 8.8, 172, 9.0, 172, 8.82, 150, 8.62, 132.6, 8.32], { fill: P.grass, stroke: P.ink, lw: 'hair' });
      g.rect(158.8, 8.86, 2.4, 0.1, P.gravel); g.rect(188.5, 8.86, 2, 0.14, P.grass);
      g.rect(193.3, 6.86, 13.7, 0.14, { fill: '#6f675a', stroke: P.ink, lw: 'hair' });
      g.poly([249, -2, 252, 0.4, 258, 5, 264, 9.5, 272, 11, 300, 11.8, 330, 12.5, 330, 12.3, 300, 11.6, 272, 10.8, 264, 9.3, 258, 4.8, 252, 0.2, 249, -2.2], { fill: P.grass, stroke: P.ink, lw: 'hair' });
      g.poly([268, 10.3, 330, 12.52, 330, 12.4, 268, 10.18], { fill: '#c7b88e' });
      if (g.px > 10) { var r = XS.rand(7); c.beginPath(); for (i = 0; i < 160; i++) { var x = 133 + r() * 38, y = T.surf(x); if (r.chance(0.4)) { x = 250 + r() * 80; y = T.surf(x); } c.moveTo(x, y); c.lineTo(x + (r() - 0.5) * 0.12, y + 0.1 + r() * 0.14); } g.paint({ stroke: P.grassSh, lw: 'hair' }); }
    });

    /* =====================================================================================
       FAR BACKDROP beyond everything (very pale): London Bridge, the City edge, Old St Paul's
       ===================================================================================== */
    S.back({ z: -80, name: 'far skyline', bbox: [-90, -1, 330, 30] }, function (g) {
      var f = '#c9cfc8', f2 = '#b9c1bd', ink = '#8f979a', r = XS.rand(5), i, x;
      // London Bridge, about 750 m upstream: 19 arches, houses, the Drawbridge Gate with its poles
      g.rect(-90, 2.2, 42, 1.0, f2);
      for (i = 0; i < 12; i++) { x = -89.5 + i * 3.4; g.rect(x, -0.5, 1.5, 2.8, f2); g.poly([x - 0.5, -0.5, x + 2.0, -0.5, x + 1.5, 0.6, x, 0.6], f2); g.sector(x + 2.45, 2.2, 0.95, Math.PI, TAU, { fill: '#d9ddd2' }); }
      // round 4: the houses on the bridge as jettied, gabled timber houses of varied height and width, with windows,
      // jetty lines and chimneys; the Drawbridge Gate with traitors' heads on poles over it (H04)
      for (i = 0; i < 17; i++) { x = -89.6 + i * 2.45 + r() * 0.3; if (x > -66.2 && x < -60.8) { r(); r(); continue; } var h = 2.6 + r() * 3.0, w = 1.9 + r() * 0.45, fl = Math.max(2, Math.round(h / 1.25)), k;
        var hc = ['#cfd2c8', '#d4cfc0', '#c8ccc4', '#d0cbbd'][i % 4];
        g.rect(x, 3.2, w, h, hc); g.poly([x - 0.12, 3.2 + h, x + w / 2, 3.2 + h + 1.1 + (i % 3) * 0.25, x + w + 0.12, 3.2 + h], f2);
        if (g.px > 10) { for (k = 1; k < fl; k++) { var jy = 3.2 + k * h / fl; g.line(x - 0.06 * k, jy, x + w + 0.06 * k, jy, { stroke: ink, lw: 'hair' }); }
          for (k = 0; k < fl; k++) { var wy0 = 3.2 + k * h / fl + h / fl * 0.35; g.rect(x + 0.3, wy0, w * 0.32, h / fl * 0.4, '#a6aeb0'); g.rect(x + w * 0.58, wy0, w * 0.28, h / fl * 0.4, '#a6aeb0');
            if (g.px > 24) { g.line(x + 0.3 + w * 0.16, wy0, x + 0.3 + w * 0.16, wy0 + h / fl * 0.4, { stroke: ink, lw: 'hair' }); } }
          if (i % 2) g.rect(x + w * 0.7, 3.2 + h + 0.4, 0.3, 1.1, '#c4b4a8');
          g.rect(x, 3.2, w, h, { stroke: ink, lw: 'hair' }); } }
      g.rect(-65, 3.2, 3.6, 5.2, f2); T.crenel(g, -65.2, -61.2, 8.4, 0.6, { color: f2, far: 0.01, m: 0.6, c: 0.4 });
      if (g.px > 8) { g.path(function (c) { K.archPath(c, -63.2, 3.2, 1.6, 0.8, 1.4, 'pointed'); }, { fill: '#a6aeb0' }); g.rect(-64.4, 6.3, 0.4, 0.8, '#a6aeb0'); g.rect(-62.4, 6.3, 0.4, 0.8, '#a6aeb0'); }
      for (i = 0; i < 3; i++) { var px = -64.5 + i * 1.3, top = 10.6 + (i % 2) * 0.5;   // three heads on poles over the gate
        g.line(px, 8.7, px, top, { stroke: ink, lwWorld: 0.06, minLw: 0.8 }); g.circle(px, top + 0.15, 0.2, { fill: '#b8b0a2', stroke: ink, lw: 'hair' }); if (g.px > 20) g.rect(px - 0.18, top + 0.22, 0.36, 0.1, '#8f979a'); }
      if (g.px > 6) for (i = 0; i < 4; i++) { g.line(-64.9 + i * 1.3 + 0.6, 8.6, -64.9 + i * 1.3 + 0.62, 9.8, { stroke: ink, lw: 'hair' }); }
      g.rect(-80, 3.2, 3, 6.4, f2); g.poly([-80.2, 9.6, -78.5, 11.2, -76.8, 9.6], f2); if (g.px > 8) { g.path(function (c) { K.archPath(c, -78.5, 5.6, 1.2, 0.6, 2.2, 'pointed'); }, { fill: '#a6aeb0' }); g.line(-78.5, 5.6, -78.5, 7.6, { stroke: ink, lw: 'hair' }); g.rect(-80, 3.2, 3, 6.4, { stroke: ink, lw: 'hair' }); }     // the chapel/Nonsuch-site block (no Nonsuch House yet: 1577)
      // far bank haze line at the river
      g.rect(-90, 0.2, 42, 0.5, { fill: f, alpha: 0.6 });
      // City edge beyond Tower Hill: jettied houses, All Hallows Barking tower
      for (i = 0; i < 11; i++) { x = 304 + i * 2.5; var hh = 5 + r() * 4; g.rect(x, 12, 2.3, hh, i % 2 ? '#d5cbb2' : '#cdc6b4'); g.poly([x - 0.15, 12 + hh, x + 1.15, 12 + hh + 1.5, x + 2.45, 12 + hh], '#c4a898'); if (g.px > 6) { g.line(x, 12 + hh * 0.45, x + 2.3, 12 + hh * 0.45, { stroke: ink, lw: 'hair' }); g.rect(x + 0.5, 12 + hh * 0.55, 0.5, 0.7, '#9aa3a6'); g.rect(x + 1.4, 12 + hh * 0.55, 0.5, 0.7, '#9aa3a6'); } }
      g.rect(321, 12, 5, 13, f2); T.crenel(g, 320.8, 326.2, 25, 0.8, { color: f2, far: 0.01, m: 0.8, c: 0.5 }); g.rect(322.8, 20, 1.2, 2.2, '#9aa3a6');
      // Old St Paul's, 1.6 km away: tiny and pale, with the spire that stood until 1561
      // round 3: drawn as a haze silhouette, diminished (the sheet is 1:1 only on the cut plane), but its needle still
      // rises well above the White Tower's vanes (43 m) as the tallest thing in London should
      var sp = '#cfd4cf', spI = '#b3bab7';
      g.poly([287, 12, 287, 18.2, 288.5, 20.0, 311.5, 20.0, 313, 18.2, 313, 12], { fill: sp });                       // nave and choir roof
      g.poly([292, 12, 292, 21.5, 293.5, 23.0, 296.0, 23.0, 296.0, 12], { fill: sp });                                // west front towers
      // round 4: a square crossing tower with the spire rising straight from its top (no ring), corner pinnacles only
      g.rect(298.6, 12, 4.4, 16.5, sp); g.rect(298.6, 12, 4.4, 16.5, { stroke: spI, lw: 'hair' }); // crossing tower
      if (g.px > 6) { g.rect(299.4, 22.5, 0.7, 2.6, '#c3c9c5'); g.rect(301.5, 22.5, 0.7, 2.6, '#c3c9c5'); [298.75, 302.85].forEach(function (q) { g.poly([q - 0.15, 28.5, q, 29.8, q + 0.15, 28.5], { fill: sp, stroke: spI, lw: 'hair' }); }); }
      g.poly([298.8, 28.5, 300.8, 52.0, 302.8, 28.5], { fill: sp, stroke: spI, lw: 'hair' });                          // the lead spire
      if (g.px > 5) { g.line(300.8, 52.0, 300.8, 53.6, { stroke: spI, lw: 'hair' }); g.line(300.3, 53.0, 301.3, 53.0, { stroke: spI, lw: 'hair' }); }
      if (g.px > 7) { for (i = 0; i < 6; i++) g.rect(304 + i * 1.3, 15.5, 0.45, 2.6, '#c3c9c5'); }
      if (g.px > 7) g.text("Old St Paul's, 1.6 km beyond: drawn diminished", 300.8, 20.6, { size: 0.62, fill: '#6f7877', weight: 600, align: 'center', minPx: 6 });
      // two elms on Tower Hill
      K.tree(g, 281, 11.2, 8, { seed: 5, color: P.foliage }); K.tree(g, 312, 12.1, 7, { seed: 8, color: P.foliage });
    });

    /* =====================================================================================
       WATER (MID, low z: in front of the far walls, behind boats and people)
       ===================================================================================== */
    S.mid({ z: 2, name: 'thames', bbox: [-90, -8.2, 1.7, 0.4] }, function (g) {
      var st = S.state, d = st.dusk, col = mix(P.thames, '#2f3a4a', d * 0.6);
      g.push(); g.clip(function (c) { c.moveTo(-90, 6); T.SURF.forEach(function (p) { if (p[0] <= 0) c.lineTo(p[0], p[1]); }); c.lineTo(0, -4.0); c.lineTo(1.6, -4.0); c.lineTo(1.6, 6); c.closePath(); });
      K.water(g, -90, 1.6, st.T, { bottom: -8.2, amp: 0.07, len: 5, speed: -0.6, color: col, crest: mix(P.thamesHi, '#55607a', d * 0.6) });
      g.rect(g.visX0(-90), st.T - 0.36, g.visX1(1.6) - g.visX0(-90), 0.3, { fill: P.thamesHi, alpha: 0.35 });
      if (g.px > 5) { var c = g.ctx, i, x, n = 34, k = XS.loop(g.t, 9); c.beginPath(); for (i = 0; i < n; i++) { x = -88 + i * 2.6 + (i % 3) * 0.7; var yy = st.T - 0.5 - (i * 37 % 11) * 0.22 - k * 0.3, w = 0.7 * (1 - k * 0.4); if (yy < T.surf(x) + 0.2) continue; c.moveTo(x - w, yy); c.lineTo(x, yy + 0.12); c.lineTo(x + w, yy); } g.paint({ stroke: P.thamesHi, lw: 'hair', alpha: 0.8 * (1 - k) + 0.1 }); }
      g.pop();
    });
    S.mid({ z: 2, name: 'channel+basin water', bbox: [1.5, -4.1, 46, 0.4] }, function (g) {
      var st = S.state, B = st.B, xe = T.stepsWaterX(B);
      g.rect(2.6, -4.0, 21.4, B + 4.0, '#3f4f45');                                         // dark under the wharf bridge
      K.water(g, 24, 33.6, B, { bottom: -3.8, amp: 0.03, len: 3, color: P.moat, crest: P.moatHi });
      g.poly([33.6, -3.8, 37.5, -3.8, 37.5, -3.4, xe, B, 33.6, B], '#46564a');             // basin, gloomy
      g.line(33.6, B, xe, B, { stroke: P.moatHi, lw: 'fine' }); g.line(2.6, B, 24, B, { stroke: '#6a7a68', lw: 'fine' });
      // sluice: water between the leaves grades from river to basin level
      g.poly([1.6, -3.4, 2.6, -3.4, 2.6, B, 1.6, st.T], '#4a5a4c');
      // current chevrons through the tunnel when the gate is up: north on the flood, south on the ebb
      if (st.gate > 0.5 && g.px > 6) { var dir = T.rising() ? 1 : -1, sp = Math.min(1, Math.abs(st.T - st.B) * 6 + 0.25), k = XS.loop(g.t * sp, 3.2), i, c = g.ctx; c.beginPath(); for (i = 0; i < 7; i++) { var x = 3 + ((i + (dir > 0 ? k : 1 - k)) * 3.0) % 21, y = B - 0.35 - (i % 3) * 0.5; c.moveTo(x - 0.3 * dir, y + 0.14); c.lineTo(x, y); c.lineTo(x - 0.3 * dir, y - 0.14); } g.paint({ stroke: '#9fb09a', lw: 'fine', alpha: 0.7 }); }
    });
    S.mid({ z: 2, name: 'north moat', bbox: [209, -4.8, 252, 0] }, function (g) {
      var N = S.state.N; K.water(g, 209.6, 251.4 + (N + 0.8) * 1.2, N, { bottom: -4.7, amp: 0.02, len: 4, color: P.moat, crest: P.moatHi });
      if (g.px > 5) { [[211, 2.2], [246.5, 3.2], [226, 1.4], [238, 1.0]].forEach(function (p) { g.ellipse(p[0] + 0.3 * Math.sin(g.t * 0.2 + p[0]), N + 0.01, p[1], 0.05, { fill: P.weed }); }); g.line(209.7, N - 0.06, 249, N - 0.06, { stroke: '#3f4a3c', lw: 'hair', alpha: 0.5 }); }
    });
    /* wet band on the quay and river wall between the tide and the last high-water mark; tide gauge */
    S.mid({ z: 3, name: 'wet band + tide gauge', bbox: [-0.6, -4.2, 1.7, 0.6], minPx: 4 }, function (g) {
      var st = S.state; if (st.hi > st.T + 0.03) g.rect(0, st.T, 1.6, st.hi - st.T, { fill: '#1c2536', alpha: 0.28 });
      if (st.gate < 0.2 && st.B > st.T + 0.1) { g.rect(1.2, st.T, 0.45, st.B - st.T - 0.25, { fill: '#cfe0dc', alpha: 0.6 }); }   // weir leak through the wicket
    });

    /* =====================================================================================
       STEP LINES of the jogged section, and the ruled sheet line
       ===================================================================================== */
    S.front({ z: 40, name: 'step lines', bbox: [79, -19, 151, 60] }, function (g) {
      [[80, 'S1', 'cut steps about 45 m east'], [150, 'S2', 'cut steps about 70 m west']].forEach(function (s) {
        g.line(s[0], -19.5, s[0], 58, { stroke: P.ink, lw: 'fine', dash: [14, 4, 2, 4], alpha: 0.55 });
        g.circle(s[0], 55.5, 1.3, { fill: P.paper, stroke: P.ink, lw: 'fine' }); g.text(s[1], s[0], 55.5, { size: 1.3, align: 'center', baseline: 'middle', fill: P.ink, weight: 600, minPx: 4 });
        g.text(s[2], s[0] + 1.8, 55.4, { size: 0.8, fill: P.ink, baseline: 'middle', minPx: 6, alpha: 0.8 });
      });
      g.line(127, 34.9, 127, 46, { stroke: P.ink, lw: 'hair', dash: [8, 3, 2, 3], alpha: 0.5 }); g.line(136, 8.6, 136, 46, { stroke: P.ink, lw: 'hair', dash: [8, 3, 2, 3], alpha: 0.5 });
      g.text('S3: turret cut on its centre line', 127.3, 45.2, { size: 0.55, fill: P.ink, minPx: 7, alpha: 0.8 });
    });
  },

  reset: function (S) { if (S.T && S.T.litDrawn) S.redrawStatic(); }
});
