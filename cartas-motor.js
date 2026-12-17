/* Lógica de Chinchón y Mentiroso, sin pantalla. ES5 (para el navegador de la tele).
   - analizar(), puntos()… los usan chinchon.html, la tele y los móviles.
   - MOTOR.mentiroso y MOTOR.chinchon: la partida que lleva la tele cuando se juega con móviles.
     La tele les pasa unos «ganchos» (H) para hablar, avisar, publicar los cambios y acabar. */

/* ---------- Chinchón: puntos y jugadas ---------- */
function puntos(c) { return c.n <= 7 ? c.n : 10; }
function sin(mano, c) { return mano.filter(function (x) { return x !== c; }); }
function ordenarCartas(m) { return m.slice().sort(function (x, y) { return x.r - y.r || x.p - y.p; }); }

/* Mejor forma de juntar las cartas: la que deja menos puntos sueltos */
function analizar(mano) {
  var n = mano.length, cand = [], a, b, c;
  var porNum = {};
  mano.forEach(function (x, i) { (porNum[x.n] = porNum[x.n] || []).push(i); });
  for (var k in porNum) {
    var l = porNum[k];
    if (l.length >= 3) {
      for (a = 0; a < l.length; a++) for (b = a + 1; b < l.length; b++) for (c = b + 1; c < l.length; c++) cand.push((1 << l[a]) | (1 << l[b]) | (1 << l[c]));
      if (l.length === 4) cand.push((1 << l[0]) | (1 << l[1]) | (1 << l[2]) | (1 << l[3]));
    }
  }
  for (var p = 0; p < 4; p++) {
    var s = []; mano.forEach(function (x, i) { if (x.p === p) s.push(i); });
    s.sort(function (x, y) { return mano[x].r - mano[y].r; });
    for (a = 0; a < s.length; a++) {
      var m = 1 << s[a], len = 1;
      for (b = a + 1; b < s.length && mano[s[b]].r === mano[s[b - 1]].r + 1; b++) { m |= 1 << s[b]; len++; if (len >= 3) cand.push(m); }
    }
  }
  var memo = {};
  function mejor(rest) {
    if (!rest) return { d: 0, m: [] };
    if (memo[rest]) return memo[rest];
    var i0 = 0; while (!(rest & (1 << i0))) i0++;
    var r = mejor(rest & ~(1 << i0)), res = { d: r.d + puntos(mano[i0]), m: r.m };
    cand.forEach(function (cm) {
      if ((cm & (1 << i0)) && (cm & rest) === cm) { var q = mejor(rest & ~cm); if (q.d < res.d) res = { d: q.d, m: [cm].concat(q.m) }; }
    });
    return memo[rest] = res;
  }
  var r = mejor((1 << n) - 1), usadas = 0;
  var grupos = r.m.map(function (cm) { usadas |= cm; var g = []; for (var i = 0; i < n; i++) if (cm & (1 << i)) g.push(mano[i]); return ordenarCartas(g); });
  var sueltas = ordenarCartas(mano.filter(function (x, i) { return !(usadas & (1 << i)); }));
  return { dead: r.d, grupos: grupos, sueltas: sueltas, chinchon: esChinchon(mano) };
}
function esChinchon(m) {
  if (m.length !== 7) return false;
  var o = m.slice().sort(function (x, y) { return x.r - y.r; });
  for (var i = 1; i < 7; i++) if (o[i].p !== o[0].p || o[i].r !== o[i - 1].r + 1) return false;
  return true;
}
function nombreUno(n) { return { 1: 'as', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 10: 'sota', 11: 'caballo', 12: 'rey' }[n]; }
function dichoCartas(cuantas, num) { return cuantas === 1 ? 'un ' + nombreUno(num) : cuantas + ' ' + NOMBRE_NUM[num].toLowerCase(); }

/* Frases de entrada en la tele (se graban con herramientas/) */
var CF = {
  mentiroso: ['¡Buenas noches! Bienvenidos al Mentiroso. Escanead el código… y a mentir con cariño.', '¡Vamos con el Mentiroso! Escanead el código… y a mentir con cariño.'],
  chinchon: ['¡Buenas noches! Bienvenidos al Chinchón. Escanead el código y coged sitio en la mesa.', '¡Vamos con el Chinchón! Escanead el código y coged sitio en la mesa.']
};
function todasFrasesCartas() { var L = []; for (var k in CF) CF[k].forEach(function (t) { L.push(['presentador', t]); }); return L; }

/* ---------- Partidas en red (las lleva la tele) ---------- */
var H = { decir: function () {}, aviso: function () {}, cambio: function () {}, fin: function () {} };
var G = null, MOTOR = {};
function nombreDe(j) { return porId(j.id).nombre; }
function jugadorDe(id) { for (var i = 0; i < G.jug.length; i++) if (G.jug[i].id === id) return G.jug[i]; return null; }
function cartaDe(j, k) { for (var i = 0; i < j.mano.length; i++) if (j.mano[i].k === k) return j.mano[i]; return null; }
function enRato(f, ms) { var yo = G; setTimeout(function () { if (G === yo && G.fase !== 'fin') f(); }, ms); }   // no sigue si la partida ha acabado o ha empezado otra

/* ===== EL MENTIROSO ===== */
MOTOR.mentiroso = {
  nuevo: function (jug) {
    var b = nuevaBaraja();
    G = { juego: 'mentiroso', jug: barajar(jug).map(function (j) { return { id: j.id, maquina: j.maquina, mano: [] }; }), t: 0, pila: [], num: null, ultima: null, pendiente: null, fase: '', rev: null, jugada: '' };
    b.forEach(function (c, i) { G.jug[i % G.jug.length].mano.push(c); });
    H.decir(mf('empieza'));
    MOTOR.mentiroso.turno(true);
  },
  actual: function () { return G.jug[G.t]; },
  turno: function (primero) {
    var a = MOTOR.mentiroso.actual();
    if (a.maquina) { G.fase = 'maquina'; H.cambio(); enRato(MOTOR.mentiroso.maquina, 1800); return; }
    G.fase = G.ultima ? 'decidir' : 'jugar';
    if (!primero) H.decir(mf('turno', nombreDe(a)), null, true);
    H.cambio();
  },
  siguiente: function () { G.t = (G.t + 1) % G.jug.length; MOTOR.mentiroso.turno(); },
  accion: function (id, m) {
    var M = MOTOR.mentiroso, a = M.actual();
    if (a.id !== id || a.maquina) return;
    if (G.fase === 'decidir' && m.t === 'acusar') return M.acusar();
    if (G.fase === 'decidir' && m.t === 'creo') return M.meLoCreo();
    if (G.fase === 'jugar' && m.t === 'quitar') return M.quitar(a, +m.num);
    if (G.fase === 'jugar' && m.t === 'echar') {
      var num = G.num || +m.num;
      if (NUMEROS.indexOf(num) < 0 || !m.cartas || m.cartas.length < 1 || m.cartas.length > 4) return;
      var cartas = m.cartas.map(function (k) { return cartaDe(a, k); });
      if (cartas.some(function (c) { return !c; })) return;
      M.echar(a, cartas, num);
    }
  },
  echar: function (j, cartas, num) {
    j.mano = j.mano.filter(function (c) { return cartas.indexOf(c) < 0; });
    G.pila = G.pila.concat(cartas); G.num = num;
    G.ultima = { j: j, cartas: cartas, num: num };
    G.pendiente = j.mano.length === 0 ? j : null;
    G.jugada = nombreDe(j) + ' echa ' + cartas.length + (cartas.length === 1 ? ' carta' : ' cartas') + ' y dice: «' + dichoCartas(cartas.length, num) + '»';
    MOTOR.mentiroso.siguiente();
  },
  /* Los cuatro iguales fuera de la mano. Devuelve true si con eso gana */
  quitar: function (j, num) {
    if (j.mano.filter(function (c) { return c.n === num; }).length !== 4) return;
    j.mano = j.mano.filter(function (c) { return c.n !== num; });
    H.decir(mf('cuatro', nombreDe(j)), null, true); if (typeof Piques !== 'undefined') Piques.reaccion('bueno', j.id, .5);
    G.jugada = '🗑️ ' + nombreDe(j) + ' se quita los cuatro ' + NOMBRE_NUM[num].toLowerCase();
    if (!j.mano.length) { H.decir(mf('sinCartas', nombreDe(j)), null, true); MOTOR.mentiroso.fin(j.id, 'Se ha quitado sus últimas cartas: los cuatro ' + NOMBRE_NUM[num].toLowerCase() + '.'); return true; }
    H.cambio();
  },
  meLoCreo: function () {
    if (G.pendiente) { var g = G.pendiente; H.decir(mf('sinCartas', nombreDe(g))); return MOTOR.mentiroso.fin(g.id, 'Se ha quedado sin cartas y nadie le ha pillado.'); }
    G.fase = 'jugar'; H.cambio();
  },
  acusar: function () {
    var a = MOTOR.mentiroso.actual(), u = G.ultima, mentira = u.cartas.some(function (c) { return c.n !== u.num; });
    var pierde = mentira ? u.j : a, gana = mentira ? a : u.j;
    H.decir(MF_PERSONAJE.mentiroso[a.id], a.id);
    H.decir(mf(mentira ? 'pillado' : 'verdad', nombreDe(pierde)), null, true); if (typeof Piques !== 'undefined') Piques.reaccion('malo', pierde.id, .7);
    G.rev = { acusa: a.id, de: u.j.id, cartas: u.cartas, num: u.num, mentira: mentira, pierde: pierde.id, n: G.pila.length };
    pierde.mano = pierde.mano.concat(G.pila);
    G.pila = []; G.num = null; G.ultima = null; G.jugada = '';
    var pend = G.pendiente; G.pendiente = null;
    var finDe = !mentira && pend && pend.mano.length === 0 ? pend : null;
    G.fase = 'revelar'; H.cambio();
    enRato(function () {
      G.rev = null;
      if (finDe) { H.decir(mf('sinCartas', nombreDe(finDe))); return MOTOR.mentiroso.fin(finDe.id, 'Dijo la verdad con su última carta.'); }
      G.t = G.jug.indexOf(gana); MOTOR.mentiroso.turno();
    }, 7000);
  },
  fin: function (id, detalle) { G.fase = 'fin'; H.fin(id, detalle); },
  maquina: function () {
    var M = MOTOR.mentiroso, a = M.actual();
    var cuatro = cuatroIguales(a.mano); for (var q = 0; q < cuatro.length; q++) if (M.quitar(a, cuatro[q])) return;
    if (G.ultima) {
      var u = G.ultima, tengo = a.mano.filter(function (c) { return c.n === u.num; }).length;
      var p = tengo + u.cartas.length > 4 ? 1 : G.pendiente ? .85 : .1 + .13 * tengo + .08 * (u.cartas.length - 1);
      if (Math.random() < p) return M.acusar();
      if (G.pendiente) return M.meLoCreo();
    }
    var cuenta = {}; a.mano.forEach(function (c) { cuenta[c.n] = (cuenta[c.n] || 0) + 1; });
    var num = G.num, cartas;
    if (!num) { num = a.mano[0].n; for (var k in cuenta) if (cuenta[k] > cuenta[num]) num = +k; }
    var buenas = a.mano.filter(function (c) { return c.n === num; });
    var rara = function (ya) {
      var l = a.mano.filter(function (c) { return ya.indexOf(c) < 0 && c.n !== G.num; });
      if (!l.length) l = a.mano.filter(function (c) { return ya.indexOf(c) < 0; });
      return l.sort(function (x, y) { return cuenta[x.n] - cuenta[y.n]; })[0];
    };
    if (buenas.length) {
      cartas = buenas.slice(0, 3);
      if (cartas.length < 3 && a.mano.length > 4 && Math.random() < .25) cartas.push(rara(cartas));
    } else {
      cartas = [rara([])];
      if (a.mano.length > 3 && Math.random() < .35) cartas.push(rara(cartas));
    }
    M.echar(a, cartas, num);
  },
  publico: function () {
    var u = G.ultima;
    return { fase: G.fase, t: MOTOR.mentiroso.actual().id, pila: G.pila.length, num: G.num, jugada: G.jugada,
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, n: j.mano.length }; }),
      ultima: u ? { id: u.j.id, n: u.cartas.length, num: u.num } : null, pendiente: G.pendiente ? G.pendiente.id : null, rev: G.rev };
  },
  privado: function (id) { var j = jugadorDe(id); return j ? { mano: ordenarCartas(j.mano) } : null; }
};

/* ===== CHINCHÓN ===== */
MOTOR.chinchon = {
  nuevo: function (jug, opc) {
    G = { juego: 'chinchon', limite: (opc && opc.limite) || 100, jug: barajar(jug).map(function (j) { return { id: j.id, maquina: j.maquina, pts: 0, fuera: false, mano: [] }; }), mano0: 0, res: null, ganador: null, jugada: '' };
    H.decir(mf('empieza'));
    MOTOR.chinchon.ronda();
  },
  vivos: function () { return G.jug.filter(function (j) { return !j.fuera; }); },
  actual: function () { return G.jug[G.t]; },
  ronda: function () {
    G.mazo = nuevaBaraja(); G.desc = []; G.robada = null; G.vueltas = 0; G.res = null; G.jugada = '';
    MOTOR.chinchon.vivos().forEach(function (j) { j.mano = G.mazo.splice(0, 7); });
    G.desc.push(G.mazo.shift());
    do { G.mano0 = (G.mano0 + 1) % G.jug.length; } while (G.jug[G.mano0].fuera);
    G.t = G.mano0;
    MOTOR.chinchon.turno(true);
  },
  turno: function (primero) {
    var a = MOTOR.chinchon.actual(); G.fase = 'robar'; G.robada = null; G.deDescarte = false;
    if (a.maquina) { H.cambio(); enRato(MOTOR.chinchon.maquina, 1500); return; }
    if (!primero) H.decir(mf('turno', nombreDe(a)), null, true);
    H.cambio();
  },
  siguiente: function () {
    do { G.t = (G.t + 1) % G.jug.length; } while (G.jug[G.t].fuera);
    if (G.t === G.mano0) G.vueltas++;
    MOTOR.chinchon.turno();
  },
  robar: function (deDescarte) {
    var a = MOTOR.chinchon.actual();
    if (!G.mazo.length) { var top = G.desc.pop(); G.mazo = barajar(G.desc); G.desc = [top]; H.aviso('Se acabó el mazo: se barajan los descartes'); }
    if (deDescarte && !G.desc.length) deDescarte = false;
    var c = deDescarte ? G.desc.pop() : G.mazo.shift();
    a.mano.push(c); G.robada = c; G.deDescarte = deDescarte; G.fase = 'descartar';
    G.jugada = nombreDe(a) + (deDescarte ? ' coge el ' + nombreCarta(c) + ' del descarte' : ' roba del mazo');
  },
  tirar: function (c, cerrar) {
    var a = MOTOR.chinchon.actual();
    a.mano = sin(a.mano, c); G.desc.push(c); G.fase = 'espera';
    G.jugada = nombreDe(a) + ' tira el ' + nombreCarta(c) + (cerrar ? ' y ¡CIERRA!' : '');
    if (cerrar) return MOTOR.chinchon.cierra(a);
    MOTOR.chinchon.siguiente();
  },
  accion: function (id, m) {
    var C = MOTOR.chinchon, a = C.actual();
    if (m.t === 'seguir') { if (G.fase === 'ronda') C.tras(); return; }
    if (a.id !== id || a.maquina) return;
    if (G.fase === 'robar' && m.t === 'robar') { C.robar(!!m.desc); H.cambio(); return; }
    if (G.fase === 'descartar' && m.t === 'tirar') {
      var c = cartaDe(a, m.k); if (!c) return;
      if (G.deDescarte && c === G.robada) return;
      var cerrar = !!m.cerrar && analizar(sin(a.mano, c)).dead <= 5;
      C.tirar(c, cerrar);
    }
  },
  cierra: function (a) {
    var an = analizar(a.mano);
    H.decir(MF_PERSONAJE.cierro[a.id], a.id);
    if (an.chinchon) { H.decir(mf('chinchon', nombreDe(a)), null, true); return MOTOR.chinchon.finRonda(a, true); }
    H.decir(mf('cierra', nombreDe(a)), null, true); if (typeof Piques !== 'undefined') Piques.reaccion('bueno', a.id, .6);
    if (an.dead === 0) H.decir(mf('menosDiez'), null, true);
    MOTOR.chinchon.finRonda(a, false);
  },
  maquina: function () {
    var C = MOTOR.chinchon, a = C.actual(), top = G.desc[G.desc.length - 1], ahora = analizar(a.mano).dead, conTop = 1e9;
    if (top) a.mano.concat([top]).forEach(function (c) { if (c !== top) conTop = Math.min(conTop, analizar(sin(a.mano.concat([top]), c)).dead); });
    C.robar(top && conTop < ahora);
    H.cambio();
    enRato(function () {
      var mejor = null, md = 1e9;
      a.mano.forEach(function (c) {
        if (G.deDescarte && c === G.robada) return;
        var d = analizar(sin(a.mano, c)).dead * 10 - puntos(c);
        if (d < md) { md = d; mejor = c; }
      });
      var queda = analizar(sin(a.mano, mejor));
      C.tirar(mejor, queda.dead === 0 || queda.dead <= 2 || (queda.dead <= 5 && G.vueltas >= 3));
    }, 1800);
  },
  finRonda: function (cerrador, chinchon) {
    var C = MOTOR.chinchon;
    C.vivos().forEach(function (j) {
      var an = analizar(j.mano), suma = an.dead;
      if (j === cerrador) suma = an.dead === 0 ? -10 : an.dead;
      j.pts += suma; j.ultima = suma; j.an = an;
    });
    G.ganador = chinchon ? cerrador.id : null;
    C.vivos().forEach(function (j) { if (j.pts > G.limite) { j.fuera = true; j.recien = true; H.decir(mf('eliminado', nombreDe(j)), null, true); if (typeof Piques !== 'undefined') Piques.reaccion('malo', j.id, .8); } });
    var quedan = C.vivos();
    if (!chinchon && quedan.length === 1) G.ganador = quedan[0].id;
    if (!chinchon && quedan.length === 0) G.ganador = G.jug.slice().sort(function (x, y) { return x.pts - y.pts; })[0].id;
    G.res = { cierra: cerrador.id, chinchon: chinchon, filas: G.jug.filter(function (j) { return j.an; }).map(function (j) {
      return { id: j.id, grupos: j.an.grupos, sueltas: j.an.sueltas, ultima: j.ultima, pts: j.pts, fuera: j.fuera };
    }) };
    G.jug.forEach(function (j) { j.an = null; j.recien = false; });
    G.fase = 'ronda'; H.cambio();
  },
  tras: function () {
    if (G.ganador) {
      var orden = G.jug.slice().sort(function (x, y) { return x.pts - y.pts; }).map(function (j) { return nombreDe(j) + ': ' + j.pts; }).join(' · ');
      G.fase = 'fin'; return H.fin(G.ganador, orden);
    }
    H.decir(mf('ronda'));
    MOTOR.chinchon.ronda();
  },
  publico: function () {
    var a = MOTOR.chinchon.actual();
    return { fase: G.fase, t: a.id, limite: G.limite, mazo: G.mazo.length, top: G.desc[G.desc.length - 1] || null, jugada: G.jugada, res: G.res,
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: j.pts, fuera: j.fuera, n: j.mano.length }; }) };
  },
  privado: function (id) {
    var j = jugadorDe(id); if (!j) return null;
    var mio = MOTOR.chinchon.actual() === j;
    return { mano: j.mano, robada: mio && G.robada ? G.robada.k : null, deDescarte: mio && G.deDescarte };
  }
};
