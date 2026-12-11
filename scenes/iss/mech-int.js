/* ISS part — interior mechanisms (dossier §4.5–4.7, 4.17, S2): life-support flows in Tranquility (urine → water,
   oxygen generator), water dispenser in Unity, cabin fans, exercise machines that move only when someone uses them,
   and the lights-down tint of the night block (B8).  All dynamic. */
XS.part('iss', function (S) {
  var G = S.G, P = G.pal, K = XS.kit, INK = XS.INK, PI = Math.PI, sin = Math.sin, cos = Math.cos, BY = G.BY;
  function using(act, S) { var r = false; (G.crew || []).forEach(function (c) { if (r) return; var o = G.crewState(c, S); if (o.act === act && !(c.visitor && !(S.state.visitors > 0.5))) r = o; }); return r; }
  /* S2: a toilet visit (C10 at 200 s, C5 at 470 s) sends a batch of urine to the processor 10 s later; 60 s of
     distillation; product water on to the water processor; at the next meal the Unity dispenser serves it. */
  function batch(S) { var d = G.tday(S), b = -1; [200, 470].forEach(function (t0) { if (d >= t0 + 10 && d < t0 + 130) b = d - t0 - 10; }); return b; }
  S.mid({ z: 30, name: 'ECLSS flows B', bbox: [132.3, -32.3, 139, -27.7], minPx: 9 }, function (g) {
    var b = batch(S), y = BY;
    // toilet → urine processor (yellow), processor → water processor (pale blue), → brine (brown)
    if (b >= 0 && b < 20) G.flow(g, [[133.7, y - 0.6], [133.7, y - 1.05], [133.5, y - 1.3], [133.5, y - 1.55]], P.urine, 0.05, 0.5);
    if (b >= 0 && b < 80) { var sp = S.t * 4; g.circle(133.5, y - 1.62, 0.18, { fill: '#c9cdd6', stroke: INK, lw: 'hair' }); if (g.px > 20) g.line(133.5, y - 1.62, 133.5 + 0.16 * cos(sp), y - 1.62 + 0.16 * sin(sp), { stroke: INK, lw: 'fine' }); }
    if (b >= 60 && b < 110) { G.flow(g, [[133.75, y - 1.55], [134.1, y - 1.15], [134.6, y - 1.15], [134.6, y - 1.4]], '#bfe6f5', 0.05, 0.5); G.flow(g, [[133.75, y - 1.7], [134.5, y - 1.75], [135.4, y - 1.6]], P.brine, 0.04, 0.3, { gap: 0.3 }); }
    // product-water tank bellows: rises 2 cm per batch (drawn x10)
    var lev = b < 0 ? 0.3 : 0.3 + Math.min(1, b / 110) * 0.2; g.rect(134.95, y - 1.95, 0.18, 0.6, { fill: '#e9e7df', stroke: INK, lw: 'hair' }); g.rect(134.97, y - 1.93, 0.14, 0.56 * lev, { fill: P.water });
    // oxygen generator overhead: steady stream of small white bubbles into the cabin, a hydrogen vent line
    if (g.px > 14) for (var i = 0; i < 4; i++) { var u = ((S.t * 0.25 + i / 4) % 1); g.circle(133.5 + 0.1 * sin(u * 9 + i), y + 1.2 - u * 0.7, 0.025 + 0.02 * u, { fill: '#fff', stroke: '#9fd0ee', lw: 'hair', alpha: 1 - u }); }
    G.flow(g, [[133.5, y + 1.6], [133.5, y + 2.1], [132.6, y + 2.1]], '#c9cdd6', 0.03, 0.2, { gap: 0.25, alpha: 0.6 });
    // litres-today counter
    if (g.px > 50) { var lit = (G.tday(S) > 210 ? 1.2 : 0) + (G.tday(S) > 480 ? 1.2 : 0) + 2.4 * Math.floor(S.t / 720); g.rect(134.1, y - 0.38, 0.4, 0.12, { fill: '#2c3040' }); g.text(lit.toFixed(1) + ' L', 134.3, y - 0.32, { size: 0.06, fill: '#7fe08a', font: 'mono', align: 'center' }); }
  });
  /* water dispenser in Unity: blue dots into a pouch at mealtimes */
  S.mid({ z: 30, name: 'dispenser A', bbox: [-2.3, -0.4, -0.8, 1.2], minPx: 16 }, function (g) {
    var d = G.tday(S); if (!((d > 10 && d < 60) || (d > 280 && d < 320) || (d > 545 && d < 600))) return;
    G.flow(g, [[-1.52, 0.3], [-1.52, 0.05], [-1.52, -0.05]], P.water, 0.03, 0.35, { gap: 0.08 });
    g.rrect(-1.6, -0.25, 0.16, 0.2, 0.04, { fill: '#d3a53a', stroke: INK, lw: 'hair' });
  });
  /* cabin fans (Zvezda, Unity, Destiny, Harmony, Tranquility) */
  var FANS = [[-27.7, 1.55, 0.2], [-0.6, 1.85, 0.13], [8.6, 1.85, 0.13], [14.0, 1.9, 0.13], [-15.0, 1.1, 0.13], [135.0, -27.9, 0.12]];
  S.mid({ z: 31, name: 'fans', bbox: false, minPx: 22 }, function (g) {
    FANS.forEach(function (f, i) { if (!g.vis(f[0] - 0.3, f[1] - 0.3, f[0] + 0.3, f[1] + 0.3)) return; K.fan(g, f[0], f[1], f[2], S.t * (6 + i), { blades: 4, guard: true }); });
  });
  /* exercise machines: BD-2 belt (Zvezda floor), CEVIS pedals (Destiny), ARED bar (Tranquility), VELO pedals */
  S.mid({ z: 32, name: 'exercise', bbox: false, minPx: 14 }, function (g) {
    var i, off;
    if (g.vis(-28, -1.5, -26, -0.5)) { var run = using('run', S) && (G.tday(S) % 720 > 270 && G.tday(S) < 360 || G.tday(S) > 450 && G.tday(S) < 540); off = run ? (S.t * 2.6) % 0.18 : 0; for (i = 0; i < 6; i++) g.line(-27.42 + ((i * 0.18 + off) % 0.95), -1.02, -27.42 + ((i * 0.18 + off) % 0.95), -1.08, { stroke: '#8d93a0', lw: 'fine' }); }
    if (g.vis(3.8, -1.3, 5.2, 0)) { var cy = using('cycle', S), a = cy ? S.t * 5 : 0.6; g.circle(4.35, -0.75, 0.12, { fill: '#8d93a0', stroke: INK, lw: 'hair' }); g.line(4.35 + 0.15 * cos(a), -0.75 + 0.15 * sin(a), 4.35 - 0.15 * cos(a), -0.75 - 0.15 * sin(a), { stroke: INK, lw: 'fine' }); }
    if (g.vis(136, -31.5, 139, -28.5)) { var wt = using('weights', S), yb = BY + 0.45 + (wt ? 0.22 * sin(S.t * 1.8) : -0.2); g.rect(136.75, yb, 1.25, 0.06, { fill: '#5a606c', stroke: INK, lw: 'hair' }); g.line(136.9, yb, 136.9, BY + 0.95, { stroke: '#8d93a0', lw: 'hair' }); g.line(137.85, yb, 137.85, BY + 0.95, { stroke: '#8d93a0', lw: 'hair' }); g.circle(137.0, BY + 0.85, 0.08, { fill: '#3a3f52' }); g.circle(137.75, BY + 0.85, 0.08, { fill: '#3a3f52' }); }
    if (g.vis(-25, -1.2, -24, -0.2)) { var vy = using('cycle', S), b2 = vy ? -S.t * 5 : 0.3; g.line(-24.75 + 0.12 * cos(b2), -0.55 + 0.12 * sin(b2), -24.75 - 0.12 * cos(b2), -0.55 - 0.12 * sin(b2), { stroke: INK, lw: 'fine' }); }
  });
  /* night (B8): lights dimmed in every module, laptops glow for the first 20 s, then only fans and dots */
  S.fx({ z: 40, name: 'lights down', bbox: false, minPx: 3 }, function (g) {
    var d = G.tday(S), k = d < 630 ? 0 : d < 640 ? (d - 630) / 10 : d < 705 ? 1 : d < 715 ? 1 - (d - 705) / 10 : 0; if (k <= 0) return;
    G.mods.forEach(function (m) { var b = m.bbox; if (!b || !g.vis(b[0], b[1], b[2], b[3])) return; g.poly(G.shellGeom(m).fill, { fill: '#0a1436', alpha: 0.16 * k }); });
    (G.rings || []).forEach(function (R) { if (g.vis(R.cx - R.r, R.cy - R.r, R.cx + R.r, R.cy + R.r)) g.circle(R.cx, R.cy, R.r, { fill: '#0a1436', alpha: 0.16 * k }); });
  });
});
