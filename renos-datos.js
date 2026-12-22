/* CARRERA DE RENOS (solo con la tele): cada uno agita su móvil y su reno corre en la tele.
   El móvil cuenta sacudidas y manda el total de esta carrera; la tele mueve los renos. */
var META_RENOS = 70;        // sacudidas para llegar a la meta
var TOPE_RENOS = 9;         // como mucho cuenta 9 sacudidas por segundo (por si alguien hace trampas)
var TIEMPO_RENOS = 30000;   // si nadie llega en 30 s, gana el que más lejos esté

if (typeof MF !== 'undefined') {
  MF.renosEmpieza = ['¡Bienvenidos a la Gran Carrera de Renos! Agarrad fuerte el móvil… que no quiero ver ninguno volando por el salón.'];
  MF.renosListos = ['¡Renos a la línea de salida! Agarrad fuerte el móvil.', '¡A sus puestos! Y cuidado con la lámpara.', '¡Preparados en la salida! Móvil bien agarrado, por favor.'];
  MF.renosYa = ['¡YA! ¡Agitad, agitad!'];
  MF.renosLider = ['¡{n} se pone en cabeza!', '¡Adelanta {n}! ¡Qué brazo!', '¡Ojo a {n}, que va lanzado!', '¡{n} toma el mando de la carrera!'];
  MF.renosFinal = ['¡Último tramo! ¡Que no os pare nadie!', '¡Se ve la meta! ¡A tope!'];
  MF.renosGana = ['¡{n} cruza la meta! ¡Qué reno, señores!', '¡Victoria para {n}! Ese brazo es de profesional.', '¡Gana {n}! Mañana no va a poder ni levantar la taza.'];
  MF.renosTiempo = ['¡Tiempo! Nadie ha llegado a la meta… gana el que más lejos ha llegado.'];
  MF.renosLento = ['El reno de {n} se ha parado a comer musgo.', '{n}, ¿estás agitando o saludando?'];
}
if (typeof MF_PERSONAJE !== 'undefined') MF_PERSONAJE.renos = {
  jefe: '¡Primero! Como en la mili, que yo corría que me las pelaba.', reina: '¡He ganado! Y sin despeinarme, que lo sepáis.',
  dictadora: '¡Primera! Exceso de velocidad, pero me lo perdono.', player404: '¡Primero! Speedrun de renos, récord mundial.',
  juanjo: '¡Primero! No corría tanto desde que me llegó la demanda.'
};
if (typeof CF === 'undefined') { var CF = {}; }
if (typeof MOTOR === 'undefined') { var MOTOR = {}; }
CF.renos = ['¡Buenas noches! Bienvenidos a la Gran Carrera de Renos. Escanead el código… y agarrad fuerte el móvil.', '¡Vamos con la Carrera de Renos! Escanead el código… y agarrad fuerte el móvil.'];
if (typeof OPCIONES !== 'undefined') { OPCIONES.renos = { k: 'carreras', l: [[3, '🦌 3 carreras'], [5, '🏆 5 carreras']] }; MINJ.renos = 1; MAXJ.renos = 8; }

var PUNTOS_RENOS = [6, 4, 3, 2, 1];   // los cinco puntúan

MOTOR.renos = {
  nuevo: function (jug, opc) {
    G = { juego: 'renos', carreras: (opc && opc.carreras) || 3, carrera: 0, fase: '', res: null, jugada: '', cuenta: 0, t0: 0,
      jug: jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: 0, sac: 0, meta: 0, vel: 0 }; }) };
    H.decir(mf('renosEmpieza'));
    MOTOR.renos.carrera();
  },
  actual: function () { return G.jug[0]; },
  carrera: function () {
    var R = MOTOR.renos;
    G.carrera++; G.res = null; G.fase = 'listos'; G.cuenta = 0; G.lider = null; G.dichoFinal = false;
    G.jug.forEach(function (j) { j.sac = 0; j.meta = 0; j.ult = 0; j.tUlt = 0; j.vel = 4.8 + Math.random() * 2.6; });
    G.jugada = 'Carrera ' + G.carrera + ' de ' + G.carreras;
    H.decir(mf('renosListos'), null, true);
    H.cambio();
    enRato(function () { G.fase = 'cuenta'; G.cuenta = 3; H.cambio(); }, 5000);
    enRato(function () { G.cuenta = 2; H.cambio(); }, 6000);
    enRato(function () { G.cuenta = 1; H.cambio(); }, 7000);
    enRato(R.salida, 8000);
  },
  salida: function () {
    G.fase = 'corre'; G.cuenta = 0; G.t0 = Date.now(); G.jugada = '¡A correr!';
    H.decir(mf('renosYa'), null, false, true);
    var yo = G;
    G.tick = setInterval(function () { if (G !== yo || G.fase !== 'corre') return clearInterval(yo.tick); MOTOR.renos.paso(); }, 250);
    H.cambio();
  },
  // cada cuarto de segundo: corren las máquinas, se mira quién va primero y se pinta
  paso: function () {
    var ahora = Date.now(), t = ahora - G.t0;
    G.jug.forEach(function (j) {
      if (!j.maquina || j.meta) return;
      var v = j.vel * (.75 + Math.random() * .5);
      if (j.id === 'player404' && Math.random() < .06) v = 0;   // se le cuelga el reno
      j.sac = Math.min(META_RENOS, j.sac + v / 4);
    });
    G.jug.forEach(function (j) { if (!j.meta && j.sac >= META_RENOS) j.meta = ahora; });
    var orden = MOTOR.renos.orden();
    if (orden[0].sac > 6 && orden[0].id !== G.lider && (!G.tLider || ahora - G.tLider > 3500)) {
      G.lider = orden[0].id; G.tLider = ahora;
      H.decir(mf('renosLider', nombreDe(orden[0])));
    }
    if (!G.dichoFinal && orden[0].sac > META_RENOS * .75) { G.dichoFinal = true; H.decir(mf('renosFinal')); }
    if (G.jug.some(function (j) { return j.meta; }) || t > TIEMPO_RENOS) return MOTOR.renos.llegada(t > TIEMPO_RENOS && !G.jug.some(function (j) { return j.meta; }));
    H.cambio();
  },
  orden: function () {
    return G.jug.slice().sort(function (a, b) { return (a.meta && b.meta) ? a.meta - b.meta : a.meta ? -1 : b.meta ? 1 : b.sac - a.sac; });
  },
  // el móvil manda cuántas sacudidas lleva en esta carrera
  sacudidas: function (j, n, c) {
    if (G.fase !== 'corre' || c !== G.carrera || j.meta || !(n > j.sac)) return;
    var ahora = Date.now(), maxNuevas = Math.max(1, (ahora - (j.tUlt || G.t0)) / 1000 * TOPE_RENOS);
    j.sac = Math.min(META_RENOS, j.sac + Math.min(n - j.sac, maxNuevas), n);
    j.tUlt = ahora;
  },
  accion: function (id, m) {
    var j = jugadorDe(id); if (!j || j.maquina) return;
    if (m.t === 'sac') MOTOR.renos.sacudidas(j, +m.n, +m.c);
    else if (m.t === 'seguir' && G.fase === 'llegada') MOTOR.renos.tras();
  },
  llegada: function (porTiempo) {
    clearInterval(G.tick);
    var orden = MOTOR.renos.orden();
    G.fase = 'llegada';
    G.res = { filas: orden.map(function (j, i) { var p = PUNTOS_RENOS[i] || 0; j.pts += p; return { id: j.id, pts: p, total: j.pts, sac: Math.round(j.sac), tiempo: j.meta ? Math.round((j.meta - G.t0) / 100) / 10 : null }; }), porTiempo: porTiempo };
    var g = orden[0];
    G.jugada = '🏁 ¡Gana ' + nombreDe(g) + '!';
    H.decir(porTiempo ? mf('renosTiempo') : mf('renosGana', nombreDe(g)), null, false, true);
    if (MF_PERSONAJE.renos[g.id] && !g.maquina) H.decir(MF_PERSONAJE.renos[g.id], g.id, true);
    var ult = orden[orden.length - 1];
    if (orden.length > 1 && Math.random() < .5) H.decir(mf('renosLento', nombreDe(ult)), null, true);
    if (typeof Piques !== 'undefined') Piques.reaccion('bueno', g.id, .4);
    H.cambio();
    var yo = G; G.auto = setTimeout(function () { if (G === yo && G.fase === 'llegada') MOTOR.renos.tras(); }, 12000);
  },
  tras: function () {
    if (G.fase !== 'llegada') return;
    clearTimeout(G.auto);
    if (G.carrera >= G.carreras) {
      var orden = G.jug.slice().sort(function (x, y) { return y.pts - x.pts; });
      G.fase = 'fin';
      return H.fin(orden[0].id, empateFinal(orden, 'pts') + orden.map(function (j) { return nombreDe(j) + ': ' + j.pts + ' pts'; }).join(' · '));
    }
    MOTOR.renos.carrera();
  },
  espera: function () { return null; },   // aquí nadie tiene turno: no se mete prisa
  publico: function () {
    return { fase: G.fase, carrera: G.carrera, carreras: G.carreras, cuenta: G.cuenta, res: G.res, jugada: G.jugada, meta: META_RENOS,
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: j.pts, sac: Math.round(j.sac * 10) / 10, meta: !!j.meta }; }) };
  },
  privado: function (id) { return { ok: 1 }; }
};
