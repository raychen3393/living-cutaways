/* ============================================================================================
   LHC — CERN Large Hadron Collider, Point 1 (ATLAS).  Composite working drawing (see dossiers/lhc.md).
   main.js        : registration, shared namespace XS.sc_lhc (ALL geometry + helpers), state, sky, geology,
                    tunnel bores + break marks, cavern/shaft shells (A-A), cross-section shells (B-B)
   z-detector.js  : ATLAS in A-A (side cut) and B-B (end-on), cavern fittings, event flashes
   z-tunnel.js    : everything inside the tunnel segments, bunches, quench, TIM, tractor
   plates.js      : the seven plates set in the rock
   z-surface.js   : surface buildings of A-A (hall SX1, plant, globe, restaurant, data centre, CCC), vehicles
   z-bb.js        : B-B: USA15, PX15 lifts, SDX1, SCX1 control room, fire post
   actions.js     : machine state sequencer + the five actions + HUD banner
   people.js      : people by zone, walkers, stories
   labels.js      : hotspots and zone titles
   World: metres, y up, y=0 ground at Point 1, x=0 the interaction point (A-A). B-B detector centre x=205.
   ============================================================================================ */
(function () {
  var L = XS.sc_lhc = {
    /* ---- datums ---- */
    G: 0, MOR: -8, WT: -3.5, VC: -57.1, BY: -78.5, TF: -79.45, TI: -80.15, TC: -76.35, CF: -92.0,
    /* ---- A-A civil ---- */
    CX0: -26.5, CX1: 26.5, WALL: 2, SLAB: -97, VT: 1.5,
    P14: [-18, 0], BO: [10.15, 10.6], P16: [7.7, 20.3], RAIL: -61.5,
    /* tunnel bores [x0,x1] and break gaps */
    bores: [[-62, -26.5], [-200, -68], [-262, -206], [-318, -268], [-326, -324], [26.5, 90], [96, 150]],
    brks: [
      { x0: -68, x1: -62, t: '≈ 210 m omitted: D1, TAN absorber, D2, Q4–Q7, dispersion suppressor' },
      { x0: -206, x1: -200, t: '≈ 6.4 km of ring omitted: rest of sector 8–1, Point 8 (LHCb), sector 7–8' },
      { x0: -268, x1: -262, t: '≈ 3.3 km omitted: sector 6–7' },
      { x0: -324, x1: -318, t: '≈ 600 m of dump line omitted' },
      { x0: 90, x1: 96, t: '≈ 10 km of ring omitted: sectors 1–2, 2–3, 3–4 via ALICE and Point 3' },
      { x0: 150, x1: 152, t: 'ring continues: 26,659 m back to where you started', end: 1 }
    ],
    /* arc cell: dipole start x (each 15.6 pitch, running -x) and SSS */
    MB: [-92.2, -107.8, -123.4, -145.6, -161.2, -176.8, -199.0],     // left end x of MB1..MB7
    SSS: [-76.6, -130.0, -183.4],                                    // left end x of SSS-1..3 (6.6 long)
    UD: [-358, -326, -72.0],                                         // dump cavern x0,x1,roof
    KG: [100, 146, -74, -69],                                        // klystron gallery
    /* ---- B-B ---- */
    BX: 205, B0: 190, B1: 220, BSPR: -66, BVR: 17.1, BVC: -74.2,
    U0: 222, U1: 284, UI: -90, UC: -70, UL: [-88.5, -82, -76],
    P15: [271.5, 280.6], DIV: 165,
    /* ---- plates ---- */
    PL: {
      MAP: [-392, -68, -282, -12, 'THE RING AND ITS INJECTORS'], QPS: [-274, -68, -214, -12, 'ONE CIRCUIT, 154 MAGNETS: SURVIVING A QUENCH'],
      DIP: [-196, -68, -132, -14, 'DIPOLE CROSS-SECTION  ×50'], EVT: [-124, -68, -70, -14, 'EVENT DISPLAY'],
      FILL: [40, -38, 100, -12, 'FILL MONITOR'], CRYO: [40, -68, 100, -44, 'MAKING 1.9 K'], CABLE: [108, -66, 158, -14, 'FROM CABLE TO FILAMENT']
    },
    /* ---- palette ---- */
    C: {
      ink: '#16233A', moraine: '#B7A483', wet: '#9E9684', pebble: '#D8D2C4', marl: ['#a3a59c', '#99959c'], sand: ['#bdb197', '#b3a78b'],
      conc: '#D9D6CC', concS: '#BDB9AE', tun: '#CFCDC2', tfloor: '#B9B6AA', dip: '#1F5FA8', dipS: '#174A85', dipL: '#4C86C9', trip: '#5E86A8',
      ss: '#C9CED3', ssS: '#9BA3AB', jack: '#E9B92B', jackS: '#C29216', warm: '#C8553A', septa: '#4E8A5A', rf: '#D5D9DC',
      pix: '#6A3FA0', sct: '#C2418F', trt: '#E8C84A', cu: '#C97A3A', lar: '#2E9C8F', hec: '#23786E', fcal: '#9A6B3A', tile: '#6F87A6', tileT: '#A9D0F0',
      tor: '#D6D8D2', torS: '#E08A2E', mdt: '#C4CAD0', tgc: '#9FB59A', iron: '#4A4F57', poly: '#EFE6C8', hs: '#8fae9a',
      he: '#7FD3E6', b1: '#5AA9FF', b2: '#FF6A5A', quench: '#F08A2A', paper: '#F3EBD8', evt: '#0F1722',
      hvO: '#F26B1D', hvY: '#F2D21D', hvG: '#7CC243', okG: '#2FA35B', red: '#D4322C', odh: '#2C6BD4'
    }
  };
  var C = L.C;
  /* B-B vault outline: y of the soffit at x */
  L.vaultY = function (x) { var dx = x - L.BX; return L.BVC + Math.sqrt(Math.max(0, L.BVR * L.BVR - dx * dx)); };
  /* bed surface: gentle dip to the right + wobble */
  L.bedY = function (x, y) { return y - 0.01 * x + 0.7 * Math.sin(x * 0.011 + y * 1.3) + 0.3 * Math.sin(x * 0.047 + y); };
  L.morY = function (x) { return -8 + 1.5 * Math.sin(x * 0.021 + 1) + 0.5 * Math.sin(x * 0.09); };
  /* plate frame: cream paper, double ink border, cartouche strip, brass pins. Static. */
  L.plateFrame = function (g, p, dark) {
    var x0 = p[0], y0 = p[1], x1 = p[2], y1 = p[3], w = x1 - x0, h = y1 - y0;
    g.rect(x0 + 0.5, y0 - 0.5, w, h, { fill: '#000', alpha: 0.18 });
    g.rect(x0, y0, w, h, { fill: C.paper, stroke: C.ink, lw: 'cut' });
    g.rect(x0 + 0.4, y0 + 0.4, w - 0.8, h - 0.8, { fill: dark ? C.evt : C.paper, stroke: C.ink, lw: 'fine' });
    g.rect(x0 + 0.4, y1 - 3.4, w - 0.8, 3, { fill: dark ? '#1c2a3d' : '#e9dfc6', stroke: C.ink, lw: 'fine' });
    g.text(p[4], (x0 + x1) / 2, y1 - 1.9, { size: 1.5, fit: w - 4, fill: dark ? '#dfe7f2' : C.ink, align: 'center', baseline: 'middle', font: 'display', weight: 700, spacing: 0.08, minPx: 4 });
    [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(function (c) { g.circle(c[0] + (c[0] === x0 ? 0.9 : -0.9), c[1] + (c[1] === y0 ? 0.9 : -0.9), 0.32, { fill: '#c9a04a', stroke: C.ink, lw: 'hair' }); });
  };
  /* scale bar inside a plate */
  L.scaleBar = function (g, x, y, len, label, col) {
    col = col || C.ink; g.line(x, y, x + len, y, { stroke: col, lw: 'obj' }); g.line(x, y - 0.4, x, y + 0.4, { stroke: col, lw: 'obj' }); g.line(x + len, y - 0.4, x + len, y + 0.4, { stroke: col, lw: 'obj' });
    g.text(label, x + len / 2, y + 0.9, { size: 0.9, fill: col, align: 'center', minPx: 5 });
  };
  /* small lettering helper (ink, engineering caption) */
  L.cap = function (g, s, x, y, size, o) { o = o || {}; return g.text(s, x, y, { size: size || 0.5, fill: o.fill || C.ink, align: o.align || 'center', baseline: 'middle', fit: o.fit, minPx: o.minPx || 5, maxPx: o.maxPx || ((size || 0.5) <= 0.8 ? 18 : 0), halo: o.halo, font: o.font || 'text', weight: o.weight, rot: o.rot, alpha: o.alpha }); };
  /* machine-state accessors (S.state set in build) */
  L.acc = function (S) { return S.state.acc; };
  L.cur = function (S) { return XS.clamp(S.state.E / 7000, 0, 1); };          // dipole current as a fraction of 11,850 A
  /* people: role code (dossier 5.1) -> costume. Underground everyone wears a hard hat; hat colour = team (legibility scheme). */
  L.HAT = { RIG: '#E9B92B', CRN: '#f4f4f0', MUO: '#f4f4f0', MAG: '#2f6bd4', CRY: '#e4f7fb', VAC: '#3f9a4a', ELE: '#d4322c', RFE: '#f4f4f0', KCK: '#f4f4f0', SUR: '#f4f4f0', RP: '#f4f4f0', TDAQ: '#f4f4f0', CLN: '#f4f4f0', SAF: '#f4f4f0', VIS: '#f2d21d', GUIDE: '#f4f4f0', OPS: '#f4f4f0', CRYS: '#f4f4f0', SRV: '#f4f4f0' };
  L.costume = function (code, seed, o) {
    var Cm = XS.costume, r = XS.rand(seed * 7 + 3), h = L.HAT[code], c, fl = ['#2b3346', '#4a5a6a', '#6b3a3a', '#2f4a3c', '#59616e'];
    switch (code) {
      case 'RIG': c = Cm.engineerHiVis(seed, { garment: 'hivis', garmentColor: C.hvO }); break;
      case 'CRN': c = Cm.engineerHiVis(seed, { garment: 'hivis', garmentColor: C.hvO, belt: '#2b3346' }); break;
      case 'MUO': c = Cm.physicist(seed, r.chance(0.5) ? { garment: 'longcoat', garmentColor: '#f4f4ee' } : { top: r.pick(fl), garment: 'none' }); break;
      case 'MAG': c = Cm.technician(seed, { garment: 'overalls', garmentColor: r.pick(['#2f5fa8', '#28508f', '#3a6cb8', '#2f5fa8']) }); break;
      case 'CRY': case 'CRYS': c = Cm.technician(seed, { garment: 'overalls', garmentColor: '#3d6fb0' }); break;
      case 'VAC': case 'CLN': c = Cm.technician(seed, { garment: 'overalls', garmentColor: '#8a9199' }); break;
      case 'ELE': c = Cm.technician(seed, { garment: 'overalls', garmentColor: '#6f767e' }); break;
      case 'SRV': c = Cm.technician(seed, { garment: 'overalls', garmentColor: r.chance(0.5) ? '#3f7a4a' : '#6f767e' }); break;
      case 'RFE': case 'TDAQ': case 'OPS': c = Cm.physicist(seed, { top: r.pick(fl), garment: 'none' }); break;
      case 'KCK': c = Cm.technician(seed, { garment: 'overalls', garmentColor: r.chance(0.6) ? '#f2f2ee' : '#2f5fa8' }); break;
      case 'SUR': c = Cm.technician(seed, { garment: 'hivis', garmentColor: C.hvG }); break;
      case 'RP': c = Cm.technician(seed, { garment: 'hivis', garmentColor: C.hvY }); break;
      case 'SAF': c = Cm.office(seed, { top: '#2b3346', garment: 'none' }); break;
      case 'FB': c = Cm.firefighter(seed, { hatColor: C.red }); break;
      case 'VIS': c = Cm.mix(['tourist', 'tourist', 'child', 'office'], seed); break;
      case 'GUIDE': c = Cm.office(seed, { top: '#c8322c', garment: 'none' }); break;
      default: c = Cm.physicist(seed, {});
    }
    if (h && (!o || o.hat !== false)) { c.hat = 'hardhat'; c.hatColor = h; }
    if (code === 'FB' && o && o.ba) { c.pack = 'tank'; c.packColor = '#c9ced3'; }
    if (o) for (var k in o) if (k !== 'ba') c[k] = o[k] === false ? 'none' : o[k];
    return c;
  };

  XS.registerScene({
    id: 'lhc', title: 'Large Hadron Collider', subtitle: 'Point 1 and the ATLAS detector, Run 3 · a composite working drawing',
    bounds: { x0: -400, y0: -125, x1: 320, y1: 70 }, home: { x: -40, y: -36, w: 722 }, nameSet: 'international', maxPx: 170, paper: '#efe9da',
    parts: ['z-detector.js', 'z-atlas.js', 'z-tunnel.js', 'plates.js', 'z-surface.js', 'z-bb.js', 'actions.js', 'people.js', 'labels.js', 'z-r2.js', 'z-r3.js'],
    background: function (g, view, t, S) {
      var K = XS.kit, c = g.ctx, x;
      K.sky(g, view, { y0: 0, y1: 70, top: '#9DC3DE', bottom: '#CFE3EE', bands: 4 });
      // Jura whaleback on the left, a hint of Alps on the right (declared unfolded panorama)
      c.beginPath(); c.moveTo(-405, 0); for (x = -400; x <= -120; x += 20) c.lineTo(x, 26 + 12 * Math.sin((x + 400) / 280 * 3.1) + 1.5 * Math.sin(x * 0.05)); c.lineTo(-90, 12); c.lineTo(40, 6); c.lineTo(40, 0); c.closePath(); g.paint({ fill: '#B9C9C2' });
      c.beginPath(); c.moveTo(-405, 0); for (x = -400; x <= -120; x += 20) c.lineTo(x, 17 + 9 * Math.sin((x + 400) / 280 * 3.1) + 1.2 * Math.sin(x * 0.07)); c.lineTo(-80, 7); c.lineTo(20, 0); c.closePath(); g.paint({ fill: '#9fb5a8' });
      c.beginPath(); c.moveTo(150, 0); c.lineTo(175, 9); c.lineTo(200, 14); c.lineTo(222, 19); c.lineTo(238, 24); c.lineTo(250, 30); c.lineTo(262, 22); c.lineTo(280, 17); c.lineTo(300, 12); c.lineTo(325, 9); c.lineTo(325, 0); c.closePath(); g.paint({ fill: '#c6d6de' });
      c.beginPath(); c.moveTo(238, 24); c.lineTo(250, 30); c.lineTo(262, 22); c.lineTo(255, 23.5); c.lineTo(249, 25.5); c.lineTo(244, 23); c.closePath(); g.paint({ fill: '#eef3f5' });
      c.beginPath(); c.moveTo(-405, 0); c.lineTo(-405, 3); for (x = -400; x <= 325; x += 25) c.lineTo(x, 2.2 + 1.2 * Math.sin(x * 0.03)); c.lineTo(325, 0); c.closePath(); g.paint({ fill: '#a9c79a' });
      g.rect(view.x0 - 2, view.y0 - 2, view.x1 - view.x0 + 4, -view.y0 + 2, { fill: '#99959c' });
      for (var i = 0; i < 7; i++) K.cloud(g, -460 + XS.loop(t, 420, i / 7) * 860, 44 + (i * 37 % 19), 22 + (i * 53 % 13), { color: '#f4f7f6', seed: i + 1 });
      // r2: the drawing is a sheet: paper outside the bounds (overview letter-box) instead of endless sky and rock
      var P = '#efe9da', x0 = -400, x1 = 320, y0 = -125, y1 = 70;
      if (view.y1 > y1) g.rect(view.x0 - 2, y1, view.x1 - view.x0 + 4, view.y1 - y1 + 2, { fill: P });
      if (view.y0 < y0) g.rect(view.x0 - 2, view.y0 - 2, view.x1 - view.x0 + 4, y0 - view.y0 + 2, { fill: P });
      if (view.x0 < x0) g.rect(view.x0 - 2, y0, x0 - view.x0 + 2, y1 - y0, { fill: P });
      if (view.x1 > x1) g.rect(x1, y0, view.x1 - x1 + 2, y1 - y0, { fill: P });
    },
    tour: [
      { x: -10, y: -35, w: 720, title: 'A machine too big to draw', text: 'A 27 km ring cannot fit on one sheet, so this is a composite: true scale between the zig-zag breaks, with magnified plates set into the rock.' },
      { x: 0, y: -2, w: 110, title: 'Point 1 at the surface', text: 'A plain steel hall hides two shafts. Around it stand the plant that feeds the detector: helium, argon, cooling water, air and power.' },
      { x: -4, y: -50, w: 150, title: '92 metres down', text: 'Shafts 18 m and 12.6 m across lead through moraine and molasse to a cavern big enough for a cathedral nave.' },
      { x: 0, y: -76, w: 60, title: 'ATLAS, cut open', onEnter: function (S) { S.L.forceAccess(); }, text: 'From the beam outwards: silicon trackers, a thin solenoid, two calorimeters, then air-core toroid magnets and muon chambers. 7,000 t in all. Shown during a technical stop: with beam on, nobody may be down here.' },
      { x: 0, y: -78.5, w: 9, onEnter: function (S) { S.L.forceBeam(); }, title: 'The collision point', text: 'Two beams a hundredth of a millimetre wide meet 30 million times a second. Watch a track fan out when an event is recorded.' },
      { x: -97, y: -42, w: 70, onEnter: function (S) { S.L.forceBeam(); }, title: 'What the detector sees', text: 'Each recorded collision is rebuilt as an event display: curled tracks, energy deposits, muons, and sometimes something missing.' },
      { x: -115, y: -78.4, w: 18, title: 'The bending magnets', onEnter: function (S) { S.L.forceAccess(); }, text: '1,232 superconducting dipoles, each 15 m long, hold 6.8 TeV protons on a circle. Here in a technical stop: crews cycle the tunnel while the magnets stay cold. Press "Quench a dipole" to see one protect itself.' },
      { x: -164, y: -42.5, w: 75, title: 'Inside a dipole', text: 'Two coils, two opposite fields, one iron yoke, bathed in superfluid helium at 1.9 K.' },
      { x: -327, y: -40, w: 125, title: 'The whole ring', text: 'Eight sectors, four experiments, and a chain of older accelerators that hand the beam up in energy step by step.' },
      { x: -250, y: -78, w: 40, title: 'Protecting the machine', text: 'Collimators shave off stray protons; when a fill ends, kicker magnets throw the beam into a graphite dump.' },
      { x: 240, y: -50, w: 150, onEnter: function (S) { S.L.forceAccess(); }, title: 'The cross section', text: 'The same cavern seen along the beam, with the service cavern beside it where electronics can be reached while beams circulate.' },
      { x: -288, y: 2.5, w: 68, title: 'Coffee, chalk and tape', text: 'The other half of the experiment: operators, shifters, a busy restaurant, blackboards, and robots filing the data on tape.' }
    ],
    reset: function (S) { S.redrawStatic(); },

    build: function (S) {
      var K = XS.kit, INK = C.ink, sin = Math.sin, i;
      S.L = L;
      /* ---- machine state (see actions.js for the sequencer). Initial: BEAM ON, stable beams ---- */
      S.state = {
        mode: 0, acc: 0, ppl: 0, seq: '', sT: 0, fast: 0, fullT: 0, camOff: -1, queue: [], idleT: 0, banner: 'STABLE BEAMS', sub: '13.6 TeV · 2,464 bunches per beam',
        nb1: 6, nb2: 6, probe: 0, E: 6800, sq: 1, adj: 1, stable: 1, lumi: 2.0, rf: 1, shotT: -99, shotN: -1,
        evN: 0, evT: -1.2, dumpT: -99, qT: -1, qn: [0, 0, 0], qK: [1.9, 1.9, 1.9], qCount: 3, valve: 0, tankP: 12,
        shield: 1, chamber: 0, chDir: 1, open: 0, openDir: 1, tok: 0, permit: 1, siren: 0, hist: [], histT: 0, fillT: 600, tape: 0, tapeT: -99
      };

      /* =========================== GEOLOGY (BACK, lowest z) =========================== */
      var beds = L.beds = [], rr = XS.rand(77), y = -8, n = 0;
      while (y > -128) { var th = rr.range(1.4, 6); beds.push({ y0: y, y1: y - th, k: n % 2, v: rr.int(0, 1), rib: rr.chance(0.25) }); y -= th; n++; }
      function strata(x0, x1) {
        S.back({ z: -60, name: 'strata ' + x0, bbox: [x0, -126, x1, 0.5] }, function (g) {
          var c = g.ctx, x, b, st = 15, k;
          // molasse beds
          for (k = 0; k < beds.length; k++) {
            b = beds[k]; c.beginPath(); c.moveTo(x0, L.bedY(x0, b.y0) + (k ? 0 : 3));
            for (x = x0; x <= x1 + 0.01; x += st) c.lineTo(x, k ? L.bedY(x, b.y0) : 0); for (x = x1; x >= x0 - 0.01; x -= st) c.lineTo(x, L.bedY(x, b.y1) - 0.05); c.closePath();
            g.paint({ fill: (b.k ? C.sand : C.marl)[b.v] });
            if (b.rib) { c.beginPath(); for (x = x0; x <= x1 + 0.01; x += st) c[x === x0 ? 'moveTo' : 'lineTo'](x, L.bedY(x, b.y1) + 0.15); g.paint({ stroke: '#e3d8bd', lw: 'fine' }); }
          }
          // bed texture (zoomed in): marl dashes, sandstone dots; bounded to the visible range
          if (g.px > 4.5) {
            var vx0 = Math.max(x0, g.visX0(x0)), vx1 = Math.min(x1, g.visX1(x1)), vy0 = g.visY0(-126), vy1 = g.visY1(-8), stp = g.px > 14 ? 1.5 : 3, pts = [];
            c.beginPath();
            for (k = 0; k < beds.length; k++) {
              b = beds[k]; if (b.y0 < vy0 - 4 || b.y1 > vy1 + 4) continue;
              for (var yy = b.y0 - 0.6; yy > b.y1 + 0.3; yy -= 1.1) for (x = Math.floor(vx0 / stp) * stp; x < vx1; x += stp) {
                var h1 = XS.hash(x * 7 + k, yy * 13); if (h1 > 0.55) continue; var px = x + h1 * stp * 1.6, py = L.bedY(px, yy) + (h1 - 0.3) * 0.5;
                if (b.k) pts.push(px, py); else { c.moveTo(px, py); c.lineTo(px + 0.5 + h1, py + 0.02); }
              }
            }
            g.paint({ stroke: '#6f7078', lw: 'hair', alpha: 0.55 }); g.dots(pts, 0.05, { fill: '#8d7a55', alpha: 0.7 });
          }
          // moraine: undulating base, wet below the water table, pebbles and boulders
          c.beginPath(); c.moveTo(x0, 0); for (x = x0; x <= x1 + 0.01; x += 5) c.lineTo(x, 0); for (x = x1; x >= x0 - 0.01; x -= 5) c.lineTo(x, L.morY(x)); c.closePath(); g.paint({ fill: C.moraine });
          c.beginPath(); c.moveTo(x0, L.WT); for (x = x0; x <= x1 + 0.01; x += 5) c.lineTo(x, L.WT + 0.3 * sin(x * 0.05)); for (x = x1; x >= x0 - 0.01; x -= 5) c.lineTo(x, L.morY(x)); c.closePath(); g.paint({ fill: C.wet });
          c.beginPath(); for (x = x0; x <= x1 + 0.01; x += 5) c[x === x0 ? 'moveTo' : 'lineTo'](x, L.morY(x)); g.paint({ stroke: INK, lw: 'fine' });
          if (g.px > 2.5) {
            var r2 = XS.rand(x0 + 999), nn = Math.round((x1 - x0) * (g.px > 8 ? 1.6 : 0.5));
            for (i = 0; i < nn; i++) { var bx = r2.range(x0, x1), by = r2.range(L.morY(bx) + 0.4, -0.9), br = r2.chance(0.08) ? r2.range(0.5, 1.0) : r2.range(0.12, 0.32); g.ellipse(bx, by, br, br * 0.7, { fill: r2.chance(0.2) ? '#8f8c86' : C.pebble, stroke: INK, lw: 'hair' }); }
          }
          if (g.px > 9) { c.beginPath(); for (x = Math.ceil(x0 / 2) * 2; x < x1; x += 2) { var wy = L.WT + 0.3 * sin(x * 0.05) - 0.3; c.moveTo(x, wy); c.lineTo(x + 0.5, wy); } g.paint({ stroke: '#4d86b3', lw: 'fine' }); }
          // topsoil and grass
          g.rect(x0, -0.5, x1 - x0, 0.5, { fill: '#5b4632' }); g.rect(x0, -0.12, x1 - x0, 0.14, { fill: '#7fa35a' }); g.line(x0, 0, x1, 0, { stroke: INK, lw: 'obj' });
        });
      }
      for (i = -400; i < 320; i += 90) strata(i, Math.min(320, i + 90));
      S.back({ z: -58, name: 'geology notes', minPx: 3 }, function (g) {
        L.cap(g, 'moraine (glacial till)', 130, -5.6, 1.1, { fill: '#5b4a2e' }); L.cap(g, 'water table', 136, -2.6, 0.7, { fill: '#2f6a99' });
        L.cap(g, 'molasse: marl and sandstone, c. 25–30 million years', 20, -106, 1.6, { fill: '#4c4a50' });
        L.cap(g, '… and 4 km of molasse, limestone and older rock below  ↓', -60, -112, 1.3, { fill: '#4c4a50' });
        // fossil leaf (generic) and two small faults
        g.ellipse(120, -100, 0.8, 0.35, { fill: '#8d7a55', stroke: INK, lw: 'hair' }, 0.4); g.line(119.3, -100.3, 120.7, -99.7, { stroke: INK, lw: 'hair' }); L.cap(g, 'fossil leaf impression', 120, -101.2, 0.45, { minPx: 9 });
        g.line(-230, -9, -226, -72, { stroke: INK, lw: 'fine', dash: [6, 4] }); g.line(130, -70, 133, -124, { stroke: INK, lw: 'fine', dash: [6, 4] });
      });

      /* =========================== TUNNEL BORES =========================== */
      L.bores.forEach(function (b) {
        S.back({ z: -42, name: 'bore ' + b[0], bbox: [b[0], L.TI - 0.4, b[1], L.TC + 0.4] }, function (g) {
          var x0 = b[0], x1 = b[1], c = g.ctx, x;
          g.rect(x0, L.TI, x1 - x0, 3.8, { fill: C.tun }); g.shade(x0, L.TC - 0.45, x1 - x0, 0.45, 0.2);
          g.rect(x0, L.TI, x1 - x0, 0.7, { fill: C.tfloor }); g.line(x0, L.TF, x1, L.TF, { stroke: INK, lw: 'fine' });
          if (g.px > 5) {   // lining segments, floor guide lines
            c.beginPath(); for (x = Math.ceil(Math.max(x0, g.visX0(x0)) / 1.4) * 1.4; x < Math.min(x1, g.visX1(x1)); x += 1.4) { c.moveTo(x, L.TF + 0.05); c.lineTo(x, L.TC); } g.paint({ stroke: '#b3b0a4', lw: 'hair' });
            g.line(x0, L.TF - 0.08, x1, L.TF - 0.08, { stroke: '#f4f2e8', lw: 'fine' }); g.line(x0, L.TF - 0.22, x1, L.TF - 0.22, { stroke: C.jack, lw: 'fine' });
          }
          // monorail I-beam and three cable-tray tiers on the far wall
          g.rect(x0, L.TC - 0.22, x1 - x0, 0.1, { fill: '#6a6f78' });
          if (g.px > 4) [-77.3, -77.0, -76.7].forEach(function (yy, j) { g.rect(x0, yy, x1 - x0, 0.07, { fill: ['#3d4654', '#59616e', '#3d4654'][j] }); });
          if (g.px > 14) { for (x = Math.ceil(x0 / 50) * 50; x < x1; x += 50) { g.rect(x + 2, L.TF + 1.1, 0.35, 0.5, { fill: C.okG, stroke: INK, lw: 'hair' }); } for (x = Math.ceil(x0 / 25) * 25 + 7; x < x1; x += 25) { g.rect(x, L.TF + 1.9, 0.2, 0.3, { fill: '#e8e8e8', stroke: INK, lw: 'hair' }); g.circle(x + 0.1, L.TF + 2.32, 0.09, { fill: C.odh }); } }
        });
        S.front({ name: 'lining ' + b[0], bbox: [b[0], L.TI - 0.4, b[1], L.TC + 0.4] }, function (g) {
          g.rect(b[0], L.TC, b[1] - b[0], 0.3, { cut: 'concrete', lw: 'obj' }); g.rect(b[0], L.TI - 0.3, b[1] - b[0], 0.3, { cut: 'concrete', lw: 'obj' });
        });
      });
      /* tunnel strip lights (dynamic: 1 in 5 lit with beam, all with access) */
      S.mid({ z: 1, name: 'tunnel lights', minPx: 3.5, bbox: [-326, L.TC - 0.6, 150, L.TC] }, function (g) {
        var a = S.state.acc, bi, x;
        for (bi = 0; bi < L.bores.length; bi++) {
          var b = L.bores[bi]; if (b[1] < g.view.x0 || b[0] > g.view.x1) continue;
          for (x = Math.ceil(Math.max(b[0], g.view.x0) / 5) * 5; x < Math.min(b[1], g.view.x1); x += 5) {
            var on = a > 0.5 ? (Math.abs(x) - 26) / 300 < (a - 0.5) * 4 : (Math.round(x / 5) % 5 === 0);
            g.rect(x - 0.6, L.TC - 0.36, 1.2, 0.08, { fill: on ? (a > 0.5 ? '#fff6d8' : '#cfe0ff') : '#8a8f96' });
            if (on && g.px > 8) g.poly([x - 0.6, L.TC - 0.36, x + 0.6, L.TC - 0.36, x + 1.5, L.TF, x - 1.5, L.TF], { fill: a > 0.5 ? '#fff6d8' : '#cfe0ff', alpha: 0.13 });
          }
        }
      });
      /* break marks */
      S.front({ z: 5, name: 'break marks' }, function (g) {
        function zig(x) { g.polyline([[x, L.TC + 1.4], [x, L.BY + 0.5], [x - 0.5, L.BY + 0.15], [x + 0.5, L.BY - 0.15], [x, L.BY - 0.5], [x, L.TI - 1.4]], { stroke: INK, lw: 'obj' }); }
        L.brks.forEach(function (b) {
          zig(b.x0 + 0.25); zig(b.x0 - 0.1); if (!b.end) { zig(b.x1 - 0.25); zig(b.x1 + 0.1); }
          var cx = (b.x0 + b.x1) / 2 + (b.end ? -14 : 0), w = 30;
          if (g.px > 3) { g.rect(cx - w / 2, L.TI - 3.0, w, 1.5, { fill: C.paper, stroke: INK, lw: 'fine' }); g.line((b.x0 + b.x1) / 2, L.TI - 1.5, (b.x0 + b.x1) / 2, L.TI - 0.5, { stroke: INK, lw: 'fine' }); L.cap(g, b.t, cx, L.TI - 2.25, 0.62, { fit: w - 1, minPx: 3 }); }
        });
        // section divider A-A | B-B
        g.line(L.DIV, -125, L.DIV, 70, { stroke: INK, lw: 'obj', dash: [14, 4, 2, 4] });
        [[44, 1], [-118, 1]].forEach(function (f) { g.rect(L.DIV - 13, f[0], 26, 3.2, { fill: C.paper, stroke: INK, lw: 'obj' }); L.cap(g, 'A–A ◄ │ ► B–B', L.DIV, f[0] + 1.6, 1.5, { weight: 700, minPx: 3 }); });
        L.cap(g, 'SECTION A–A  ·  ALONG THE BEAM', 0, 58, 5.5, { weight: 700, minPx: 3, font: 'display', spacing: 0.06 });
        L.cap(g, 'SECTION B–B  ·  ACROSS THE BEAM', 243, 58, 4.4, { weight: 700, minPx: 3, font: 'display', fit: 140 }); L.cap(g, 'the same collision point, turned 90°', 243, 52.5, 2.2, { minPx: 3, fit: 140 });
      });

      /* =========================== A-A: CAVERN, SHAFTS (interiors BACK, poché FRONT) =========================== */
      S.back({ z: -40, name: 'UX15 interior' }, function (g) {
        g.rect(L.CX0, L.CF, 53, 34.9, { fill: C.conc }); g.shade(L.CX0, L.VC - 0.9, 53, 0.9, 0.2);
        g.rect(L.CX0, L.CF, 53, 0.12, { fill: '#aeb2b0' });
        // corbels + crane rails, wall panel joints
        g.rect(L.CX0, L.RAIL - 1.0, 53, 1.0, { fill: C.concS, stroke: INK, lw: 'fine' }); g.rect(L.CX0, L.RAIL, 53, 0.18, { fill: '#3d4654' });
        if (g.px > 5) { var c = g.ctx, yy; c.beginPath(); for (yy = L.CF + 3; yy < L.RAIL - 1; yy += 3) { c.moveTo(L.CX0, yy); c.lineTo(L.CX1, yy); } g.paint({ stroke: '#c5c1b5', lw: 'hair' }); }
        // floor trenches (plates) and sump
        g.rect(-26.5, L.CF - 0.02, 2.5, 0.06, { fill: '#59616e' }); g.rect(24, L.CF - 0.02, 2.5, 0.06, { fill: '#59616e' });
      });
      S.back({ z: -40, name: 'shafts interior' }, function (g) {
        [L.P14, L.P16].forEach(function (p, k) {
          g.rect(p[0], L.VC - 0.1, p[1] - p[0], 57.2 + 0.1, { fill: k ? '#cfcbc0' : '#d4d0c5' }); g.shade(p[1] - 1.6, L.VC, 1.6, 57.1, 0.12); g.light(p[0], L.VC, 1.2, 57.1, 0.12);
          var c = g.ctx, yy; if (g.px > 3) { c.beginPath(); for (yy = -3; yy > L.VC; yy -= 3) { c.moveTo(p[0], yy); c.lineTo(p[1], yy); } g.paint({ stroke: '#bbb7ab', lw: 'hair' }); }
          if (g.px > 6 && !k) for (yy = -10; yy >= -50; yy -= 10) { g.line(p[1] - 1.2, yy, p[1], yy, { stroke: INK, lw: 'fine' }); L.cap(g, '−' + (-yy) + ' m', p[1] - 2.6, yy, 0.7, { minPx: 6 }); }
          g.poly([p[0], -8, p[0] + 2.5, -8, p[0] + 1.2, -12.5, p[0], -11.5], { fill: '#8d8f86', alpha: 0.35 });      // drip stain at the moraine base
        });
        // sump below the slab
        g.rect(22, -99, 3, 2.1, { fill: '#3b4250' }); g.rect(22, -99, 3, 0.9, { fill: '#4d86b3' });
      });
      S.front({ name: 'cut: UX15' }, function (g) {
        var W = function (x, y, w, h) { K.wall(g, x, y, w, h, 'concrete'); };
        W(-28.5, L.SLAB, 57, 5);
        [-28.5, 26.5].forEach(function (x) { W(x, L.CF, 2, L.TI - 0.3 - L.CF); W(x, L.TC + 0.3, 2, -55.6 - L.TC - 0.3); });
        W(-28.5, L.VC, 10.5, 1.5); W(0, L.VC, 7.7, 1.5); W(20.3, L.VC, 8.2, 1.5);
        W(-19, -55.6, 1, 55.9); W(0, -55.6, 1, 55.9); W(6.8, -55.6, 0.9, 55.9); W(20.3, -55.6, 0.9, 55.9);
        W(-20.5, -2, 1.5, 2.3); W(1, -2, 1.5, 2.3); W(5.3, -2, 1.5, 2.3); W(21.2, -2, 1.5, 2.3);
        W(21.6, -99.4, 0.4, 2.4); W(25, -99.4, 0.4, 2.4); W(21.6, -99.4, 3.8, 0.4);
        if (g.px > 12) { var pts = [], x, yy; for (x = -28; x < 28.4; x += 0.6) for (yy = -96.6; yy < -92.1; yy += 1.4) pts.push(x, yy); g.dots(pts, 0.05, { fill: '#c8c9c6' }); }
        // waterproof membrane + seep line outside the shaft linings
        [-19.05, 1.05, 6.75, 21.25].forEach(function (x) { g.line(x, -55.6, x, -2, { stroke: INK, lw: 'fine' }); });
      });
      S.back({ z: -41, name: 'vault ties + anchor adits', minPx: 2.5 }, function (g) {
        g.rect(-30, -40, 60, 3, { fill: '#b9b6aa', alpha: 0.55 }); g.rect(-30, -40, 60, 3, { stroke: INK, lw: 'hair', dash: [4, 3] });
        [-27, -24, -21, 2, 4, 6, 22, 24, 26, 27.5].forEach(function (x) { g.line(x, -55.6, x * 1.04, -38.5, { stroke: '#4a4f57', lw: 'fine' }); g.circle(x, -55.6, 0.18, { fill: '#4a4f57' }); });
        L.cap(g, 'anchor gallery: the vault hung from 38 ties while the cavern was dug', -33, -41.4, 0.7, { align: 'right', minPx: 6 });
      });

      /* =========================== B-B: CAVERN, USA15, PX15 shells =========================== */
      function vaultPts(r, x0, x1, n) { var p = [], k; for (k = 0; k <= n; k++) { var x = x0 + (x1 - x0) * k / n, dx = x - L.BX; p.push(x, L.BVC + Math.sqrt(Math.max(0, r * r - dx * dx))); } return p; }
      S.back({ z: -40, name: 'BB cavern interior' }, function (g) {
        var p = vaultPts(L.BVR, 190, 220, 24); p.push(220, L.CF, 190, L.CF); g.poly(p, { fill: C.conc });
        g.poly([192.5, L.RAIL, 195.6, L.RAIL, 195.6, L.RAIL - 0.5, 192.2, L.RAIL - 2], { fill: C.concS, stroke: INK, lw: 'fine' }); g.poly([217.5, L.RAIL, 214.4, L.RAIL, 214.4, L.RAIL - 0.5, 217.8, L.RAIL - 2], { fill: C.concS, stroke: INK, lw: 'fine' }); g.rect(194.6, L.RAIL, 1, 0.18, { fill: '#3d4654' }); g.rect(214.4, L.RAIL, 1, 0.18, { fill: '#3d4654' });
        g.shade(190, L.CF, 1.5, 26, 0.1); g.shade(218.5, L.CF, 1.5, 26, 0.14);
        // PX14 beyond the cut: pale ghost up to the surface
        g.rect(196, L.VC + 0.2, 18, 57, { fill: '#cfcbc0', alpha: 0.55 }); g.rect(196, L.VC + 0.2, 18, 57, { stroke: INK, lw: 'fine', dash: [7, 4] });
        L.cap(g, 'shaft PX14 (beyond the cut)', 205, -30, 1.1, { rot: Math.PI / 2, minPx: 4, alpha: 0.7 });
      });
      S.back({ z: -40, name: 'USA15 interior' }, function (g) {
        g.rect(L.U0, L.UI, 62, 20, { fill: '#cdd6c8' });
        L.UL.forEach(function (fy, k) { var top = k < 2 ? L.UL[k + 1] - 0.4 : L.UC; g.rect(L.U0, fy, 62, top - fy, { fill: ['#c9d3c4', '#d6dbd2', '#d2d6cc'][k] }); g.shade(L.U0, top - 0.4, 62, 0.4, 0.18); g.rect(L.U0, fy, 62, 0.08, { fill: k === 1 ? '#7d8791' : '#59616e' }); });
        g.rect(L.P15[0], L.UC - 0.1, 9.1, 70.1, { fill: '#c9c6bb' }); g.shade(L.P15[1] - 1, L.UC, 1, 70, 0.14);
        g.rect(L.P15[0], L.UL[0], 9.1, 18.5, { fill: '#bfc0b6' });
        // doorways through the UX15 wall (reveals)
        [L.UL[0], L.UL[1], L.UL[2]].forEach(function (fy) { g.rect(220, fy, 2, 2.2, { fill: '#6a665e' }); g.rect(220, fy, 2, 0.06, { fill: '#59616e' }); });
      });
      S.front({ name: 'cut: BB cavern' }, function (g) {
        var W = function (x, y, w, h) { K.wall(g, x, y, w, h, 'concrete'); };
        W(188, L.SLAB, 34, 5); W(188, L.CF, 2, 26);
        var ys = [L.CF, L.UL[0], L.UL[0] + 2.2, L.UL[1], L.UL[1] + 2.2, L.UL[2], L.UL[2] + 2.2, L.BSPR]; for (var k = 0; k < ys.length; k += 2) W(220, ys[k], 2, ys[k + 1] - ys[k]);
        var o = vaultPts(L.BVR + 1.5, 188, 222, 28), inn = vaultPts(L.BVR, 190, 220, 24), p = o.slice(), q;
        for (q = inn.length - 2; q >= 0; q -= 2) p.push(inn[q], inn[q + 1]); g.poly(p, { cut: 'concrete' });
        // USA15 lining, floors, PX15 lining
        W(L.U0, L.UC, 48.9, 1); W(281.2, L.UC, 3.8, 1); W(L.U0, L.UI - 1, 63, 1); W(L.U1, L.UI - 1, 1, 22);
        g.rect(L.U0, L.UI, 62, 1.5, { cut: 'concrete', lw: 'obj' });
        [L.UL[1], L.UL[2]].forEach(function (fy) { [[L.U0, 272.8], [275.2, 275.8], [279.2, L.U1]].forEach(function (s) { g.rect(s[0], fy - 0.4, s[1] - s[0], 0.4, { cut: 'concrete', lw: 'obj' }); }); });
        W(270.9, L.UC, 0.6, 70.3); W(280.6, L.UC, 0.6, 70.3);
      });
      S.back({ z: -41, name: 'BB ties', minPx: 2.5 }, function (g) {
        g.rect(190.5, -41.5, 3, 3, { fill: '#b9b6aa', stroke: INK, lw: 'hair' }); g.rect(216.5, -41.5, 3, 3, { fill: '#b9b6aa', stroke: INK, lw: 'hair' });
        for (var k = 0; k < 10; k++) { var x = 191.5 + k * 3, ty = L.vaultY(x) + 1.5, ax = k < 5 ? 192 : 218; g.line(x, ty, ax + (k % 5) * 0.2, -40, { stroke: '#4a4f57', lw: 'fine' }); }
      });

      /* =========================== beam-mode dimming (FX): tunnel + cavern go dark with beam =========================== */
      S.fx({ z: 2, name: 'beam dim', bbox: false }, function (g) {
        var a = (1 - S.state.acc) * 0.2; if (a < 0.01) return; var st = { fill: '#0b1530', alpha: a }, v = g.view, bi;
        for (bi = 0; bi < L.bores.length; bi++) { var b = L.bores[bi]; if (b[1] > v.x0 && b[0] < v.x1) g.rect(b[0], L.TI, b[1] - b[0], 3.8, st); }
        if (v.x0 < 27 && v.x1 > -27) { g.rect(L.CX0, L.CF, 53, 34.9, { fill: '#0b1530', alpha: a * 0.7 }); g.rect(L.P14[0], L.VC, 18, 57.1 * S.state.shield + 0.01, st); }
        if (v.x0 < L.UD[1] && v.x1 > L.UD[0]) g.rect(L.UD[0], L.TF, 32, L.UD[2] - L.TF, st);
        if (v.x0 < 146 && v.x1 > 100) g.rect(100, -74, 46, 5, { fill: '#0b1530', alpha: a * 0.5 });
        if (v.x1 > 190) { var k, x; g.ctx.beginPath(); g.ctx.moveTo(190, L.CF); for (k = 0; k <= 12; k++) { x = 190 + k * 2.5; g.ctx.lineTo(x, L.vaultY(x)); } g.ctx.lineTo(220, L.CF); g.ctx.closePath(); g.paint(st); }
      });
    }
  });
})();
