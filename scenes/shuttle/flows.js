/* SHUTTLE part — quiet working loops (dossier M14, M20):
   fuel-cell reactants and product water (H2 red, O2 blue, water teal) in the orbiter's mid-fuselage,
   and the data link: pulses from the T-0 umbilical down through the platform to the PTCR racks and on toward the firing room. */
XS.part('shuttle', function (S) {
  var K = XS.kit, X = XS.sc_shuttle, C = X.C;
  /* M14 fuel cells: drawn in the vehicle frame so the loops sway and fly with it */
  var H2 = [[-6.9, 40.98], [-6.9, 41.6], [-6.2, 42.2]], O2 = [[-6.5, 39.5], [-6.3, 41.0], [-6.05, 42.0]], WAT = [[-5.95, 43.15], [-5.95, 44.3]];
  S.mid({ z: 4, frame: X.veh, name: 'fuel-cell flows', bbox: false, minPx: 24 }, function (g) {
    var p = X.ph(S); if (p.gone) return;
    K.pipeFlow(g, H2, { speed: 0.25, color: '#ff8a7a', size: 0.035, dash: 0.06, gap: 0.12 });
    K.pipeFlow(g, O2, { speed: 0.25, color: '#9fd0ff', size: 0.035, dash: 0.06, gap: 0.12 });
    K.pipeFlow(g, WAT, { speed: 0.1, color: '#7ff0e0', size: 0.03, dash: 0.04, gap: 0.2 });   // about one drop every two seconds
  });
  /* M20 data pulses: one a second; two a second once the orbiter's computers run the count (T-31 s); none after T-0 */
  var DATA = [[-8.6, 21.0], [-8.6, 10.5], [16.8, 10.5], [16.8, 0.3], [21.0, 0.3], [21.0, -2.6], [26.0, -2.6]], OFF = [[19.5, -2.2], [-60, -2.2], [-68.4, -1.0]];
  S.mid({ z: 3, name: 'data pulses', bbox: [-70, -3, 27, 22], minPx: 6 }, function (g) {
    var p = X.ph(S); if (p.T != null && p.T >= 0 || p.gone) return; var fast = p.T != null && p.T > -31;
    var o = { speed: fast ? 30 : 15, color: '#7fe0ff', size: 0.09, dash: 0.35, gap: 14.65 };
    K.pipeFlow(g, DATA, o); K.pipeFlow(g, OFF, o);
  });
});
