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
/* Si el primero empata con otros, se dice en el resultado final */
function empateFinal(orden, campo) { var e = orden.slice(1).filter(function (j) { return j[campo] === orden[0][campo]; }); return e.length ? '🤝 Empate en lo más alto con ' + e.map(nombreDe).join(' y ') + '<br>' : ''; }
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
      if (cartas.some(function (c, i) { return !c || cartas.indexOf(c) !== i; })) return;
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

/* Opciones de la sala y número de jugadores de cada juego */
var OPCIONES = {
  chinchon: { k: 'limite', l: [[50, '⚡ Rápida (50 puntos)'], [100, '🃏 Normal (100 puntos)']] },
  escoba: { k: 'meta', l: [[15, '⚡ A 15 puntos'], [21, '🧹 A 21 puntos']] },
  blackjack: { k: 'rondas', l: [[5, '⚡ 5 rondas'], [10, '🎰 10 rondas']] }
};
/* Grupos de opciones de un juego (algunos tienen más de uno) y sus botones; poner = lo que hace cada botón con el valor */
function gruposOpciones(juego) { var o = OPCIONES[juego]; return o ? [o].concat(o.mas || []) : []; }
function claveOpcion(juego, v) { var k = null; gruposOpciones(juego).forEach(function (g) { if (g.l.some(function (x) { return x[0] === v; })) k = g.k; }); return k; }
function htmlOpciones(juego, opc, poner) {
  return gruposOpciones(juego).map(function (g) {
    return '<div class="botones">' + g.l.map(function (x) {
      return '<button class="boton sec" style="' + (opc[g.k] === x[0] ? 'background:rgba(255,211,107,.3)' : '') + '" onclick="' + poner(typeof x[0] === 'string' ? "\'" + x[0] + "\'" : x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div>';
  }).join('');
}
var MINJ = { blackjack: 1 }, MAXJ = { chinchon: 5, mentiroso: 8, escoba: 4, blackjack: 7 };

/* ===== LA ESCOBA =====
   Cada uno juega una carta: si con ella y cartas de la mesa suma 15, se las lleva. Si deja la mesa vacía: ¡escoba!
   Valores: del 1 al 7 lo que pone, sota 8, caballo 9, rey 10.
   Al final de cada reparto: 1 punto por escoba, por más cartas, por más oros, por más sietes y por el siete de oros. */
function valorEscoba(c) { return c.n <= 7 ? c.n : c.n - 2; }
function esSieteOros(c) { return c.p === 0 && c.n === 7; }
/* Todas las formas de llevarse cartas de la mesa con la carta c */
function bazasEscoba(mesa, c) {
  var falta = 15 - valorEscoba(c), r = [], n = mesa.length;
  for (var m = 1; m < (1 << n); m++) {
    var s = 0, l = [];
    for (var i = 0; i < n && s <= falta; i++) if (m & (1 << i)) { s += valorEscoba(mesa[i]); l.push(mesa[i]); }
    if (s === falta) r.push(l);
  }
  return r;
}
function textoCartas(l) { return l.map(function (c) { var f = FIGURA[c.n]; return (f ? f[0] : c.n) + paloDe(c).e; }).join(' + '); }

MOTOR.escoba = {
  nuevo: function (jug, opc) {
    G = { juego: 'escoba', meta: (opc && opc.meta) || 15, jug: barajar(jug).map(function (j) { return { id: j.id, maquina: j.maquina, pts: 0, mano: [], bazas: [], escobas: 0 }; }),
      mano0: -1, res: null, ganador: null, jugada: '', ult: null };
    H.decir(mf('empieza'));
    MOTOR.escoba.ronda();
  },
  actual: function () { return G.jug[G.t]; },
  ronda: function () {
    var E = MOTOR.escoba;
    G.mazo = nuevaBaraja(); G.mesa = G.mazo.splice(0, 4); G.res = null; G.ult = null; G.ultimoLleva = null; G.jugada = '';
    G.jug.forEach(function (j) { j.mano = []; j.bazas = []; j.escobas = 0; });
    G.mano0 = (G.mano0 + 1) % G.jug.length; G.t = G.mano0;
    // si la mesa ya suma 15, se la lleva quien reparte (el de antes de la mano): escoba
    var suma = 0; G.mesa.forEach(function (c) { suma += valorEscoba(c); });
    if (suma === 15) {
      var rep = G.jug[(G.mano0 + G.jug.length - 1) % G.jug.length];
      rep.bazas = G.mesa; rep.escobas++; G.mesa = []; G.ultimoLleva = rep;
      G.jugada = '🧹 La mesa sumaba 15: escoba para ' + nombreDe(rep);
      H.decir(mf('escobaMano', nombreDe(rep)), null, true);
    }
    E.repartir();
    E.turno(true);
  },
  repartir: function () { G.jug.forEach(function (j) { j.mano = G.mazo.splice(0, 3); }); },
  turno: function (primero) {
    var a = MOTOR.escoba.actual(); G.fase = 'jugar';
    if (a.maquina) { H.cambio(); enRato(MOTOR.escoba.maquina, 1900); return; }
    if (!primero) H.decir(mf('turno', nombreDe(a)), null, true);
    H.cambio();
  },
  accion: function (id, m) {
    var E = MOTOR.escoba, a = E.actual();
    if (m.t === 'seguir') { if (G.fase === 'ronda') E.tras(); return; }
    if (a.id !== id || a.maquina || G.fase !== 'jugar' || m.t !== 'jugar') return;
    var c = cartaDe(a, m.k); if (!c) return;
    var lleva = [], suma = valorEscoba(c);
    for (var i = 0; i < (m.lleva || []).length; i++) {
      var x = G.mesa.filter(function (y) { return y.k === m.lleva[i]; })[0];
      if (!x || lleva.indexOf(x) >= 0) return;
      lleva.push(x); suma += valorEscoba(x);
    }
    if (lleva.length && suma !== 15) return;
    E.jugar(a, c, lleva);
  },
  jugar: function (a, c, lleva) {
    if (G.fase !== 'jugar') return;
    var E = MOTOR.escoba, n = nombreDe(a);
    a.mano = sin(a.mano, c); G.fase = 'espera';
    if (lleva.length) {
      G.mesa = G.mesa.filter(function (x) { return lleva.indexOf(x) < 0; });
      a.bazas = a.bazas.concat([c], lleva); G.ultimoLleva = a;
      var escoba = !G.mesa.length;
      if (escoba) a.escobas++;
      G.ult = { id: a.id, c: c, lleva: lleva, escoba: escoba };
      G.jugada = (escoba ? '🧹 ¡ESCOBA! ' : '') + n + ' se lleva ' + textoCartas(lleva) + ' con el ' + textoCartas([c]);
      if (escoba) {
        H.decir(MF_PERSONAJE.escoba[a.id], a.id); H.decir(mf('escoba', n), null, true); H.aviso('🧹 ¡ESCOBA de ' + n + '!');
        if (typeof Piques !== 'undefined') Piques.reaccion('bueno', a.id, .6);
      } else if (esSieteOros(c) || lleva.some(esSieteOros)) H.decir(mf('sieteOros', n), null, true);
    } else {
      G.mesa.push(c);
      G.ult = { id: a.id, c: c, lleva: [], escoba: false };
      G.jugada = n + ' deja el ' + textoCartas([c]) + ' en la mesa';
    }
    E.siguiente();
  },
  siguiente: function () {
    var E = MOTOR.escoba;
    G.t = (G.t + 1) % G.jug.length;
    if (G.jug.every(function (j) { return !j.mano.length; })) {
      if (G.mazo.length) { H.cambio(); enRato(function () { E.repartir(); G.jugada = '🃏 Tres cartas más para cada uno'; E.turno(true); }, 1300); return; }
      H.cambio(); enRato(E.finRonda, 1600); return;
    }
    E.turno();
  },
  finRonda: function () {
    var resto = null;
    if (G.mesa.length && G.ultimoLleva) { G.ultimoLleva.bazas = G.ultimoLleva.bazas.concat(G.mesa); resto = { id: G.ultimoLleva.id, n: G.mesa.length }; G.mesa = []; }
    var d = G.jug.map(function (j) {
      return { j: j, cartas: j.bazas.length, oros: j.bazas.filter(function (c) { return c.p === 0; }).length,
        sietes: j.bazas.filter(function (c) { return c.n === 7; }).length, sieteOros: j.bazas.some(esSieteOros) };
    });
    var unico = function (campo) {   // quien tiene más (si hay empate, nadie)
      var max = -1, quien = null;
      d.forEach(function (x) { if (x[campo] > max) { max = x[campo]; quien = x; } else if (x[campo] === max) quien = null; });
      return quien;
    };
    var mc = unico('cartas'), mo = unico('oros'), ms = unico('sietes');
    var filas = d.map(function (x) {
      var s = x.j.escobas + (x === mc ? 1 : 0) + (x === mo ? 1 : 0) + (x === ms ? 1 : 0) + (x.sieteOros ? 1 : 0);
      x.j.pts += s;
      return { id: x.j.id, escobas: x.j.escobas, cartas: x.cartas, oros: x.oros, sietes: x.sietes, sieteOros: x.sieteOros,
        masCartas: x === mc, masOros: x === mo, masSietes: x === ms, suma: s, pts: x.j.pts };
    });
    var top = Math.max.apply(null, G.jug.map(function (j) { return j.pts; }));
    var lideres = G.jug.filter(function (j) { return j.pts === top; });
    G.ganador = top >= G.meta && lideres.length === 1 ? lideres[0].id : null;
    G.res = { filas: filas, resto: resto };
    G.fase = 'ronda'; G.ult = null;
    H.decir(mf('cuentaEscoba'), null, true);
    H.cambio();
  },
  tras: function () {
    if (G.ganador) {
      var orden = G.jug.slice().sort(function (x, y) { return y.pts - x.pts; }).map(function (j) { return nombreDe(j) + ': ' + j.pts; }).join(' · ');
      G.fase = 'fin'; return H.fin(G.ganador, orden);
    }
    H.decir(mf('ronda'));
    MOTOR.escoba.ronda();
  },
  /* La máquina: busca la mejor baza; si no hay, tira la carta que menos peligro deja en la mesa */
  maquina: function () {
    var E = MOTOR.escoba, a = E.actual(), mejor = null, mp = -1e9;
    var nota = function (l, c) {
      var t = [c].concat(l), p = 2 + t.length;
      t.forEach(function (x) { if (x.p === 0) p += 1.5; if (x.n === 7) p += 3; if (esSieteOros(x)) p += 25; });
      if (l.length === G.mesa.length) p += 100;
      return p;
    };
    a.mano.forEach(function (c) {
      bazasEscoba(G.mesa, c).forEach(function (l) { var p = nota(l, c); if (p > mp) { mp = p; mejor = { c: c, l: l }; } });
      var suma = valorEscoba(c); G.mesa.forEach(function (x) { suma += valorEscoba(x); });
      var p = -valorEscoba(c) * .1 - (suma >= 5 && suma <= 14 ? 30 : 0) - (c.n === 7 ? 8 : 0) - (c.p === 0 ? 2 : 0) - (esSieteOros(c) ? 40 : 0);
      if (p > mp) { mp = p; mejor = { c: c, l: [] }; }
    });
    E.jugar(a, mejor.c, mejor.l);
  },
  espera: function () { var a = MOTOR.escoba.actual(); return G.fase === 'jugar' && !a.maquina ? a.id : null; },
  publico: function () {
    return { fase: G.fase, t: MOTOR.escoba.actual().id, meta: G.meta, mesa: G.mesa, mazo: G.mazo.length, jugada: G.jugada, ult: G.ult, res: G.res,
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: j.pts, n: j.mano.length, bazas: j.bazas.length, escobas: j.escobas }; }) };
  },
  privado: function (id) { var j = jugadorDe(id); return j ? { mano: ordenarCartas(j.mano) } : null; }
};

/* ===== BLACKJACK (baraja francesa) =====
   Todos contra la banca. Cada uno empieza con 100 turrones 🍫 y apuesta en cada ronda.
   Pides cartas para acercarte a 21 sin pasarte. La banca pide hasta 17. Blackjack (21 con dos cartas) paga 3 a 2. */
var PALOS_F = [{ e: '♠', c: '#1b1b2a' }, { e: '♥', c: '#c0262d' }, { e: '♦', c: '#c0262d' }, { e: '♣', c: '#1b1b2a' }];
var LETRA_F = { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' };
function barajaFrancesa() { var b = []; for (var s = 0; s < 4; s++) for (var n = 1; n <= 13; n++) b.push({ f: 1, s: s, n: n, k: 'f' + s + '_' + n }); return barajar(b); }
function htmlCartaF(c, o) {
  o = o || {};
  if (!c || o.dorso) return htmlCarta(null, { dorso: true, w: o.w });
  var p = PALOS_F[c.s], et = LETRA_F[c.n] || c.n;
  return '<div class="carta francesa ' + (o.clase || '') + '" style="--pc:' + p.c + ';' + (o.w ? '--w:' + o.w + 'px' : '') + '"' + (o.attr || '') + '>' +
    '<span class="n">' + et + '</span><span class="p">' + p.e + '</span><span class="n2">' + et + '</span></div>';
}
function nombreF(c) { return ({ 1: 'un as', 11: 'una jota', 12: 'una reina', 13: 'un rey' })[c.n] || 'un ' + c.n; }
function valorBJ(mano) {
  var s = 0, ases = 0;
  mano.forEach(function (c) { if (!c) return; if (c.n === 1) { ases++; s += 11; } else s += Math.min(10, c.n); });
  while (s > 21 && ases) { s -= 10; ases--; }
  return s;
}
function blandaBJ(mano) { var s = 0, ases = 0; mano.forEach(function (c) { if (c.n === 1) ases++; s += Math.min(10, c.n); }); return ases > 0 && s + 10 <= 21; }
var APUESTAS = [10, 25, 50];

MOTOR.blackjack = {
  nuevo: function (jug, opc) {
    G = { juego: 'blackjack', rondas: (opc && opc.rondas) || 5, ronda: 0, mazo: barajaFrancesa(), banca: [], tapada: true, fase: '', jugada: '', t: 0,
      jug: jug.map(function (j) { return { id: j.id, maquina: j.maquina, fichas: 100, apuesta: 0, mano: [], estado: '', res: null, ganado: 0, fuera: false }; }) };
    H.decir(mf('bjEmpieza'));
    MOTOR.blackjack.apuestas();
  },
  vivos: function () { return G.jug.filter(function (j) { return !j.fuera; }); },
  actual: function () { return G.jug[G.t] || G.jug[0]; },
  carta: function () { if (G.mazo.length < 8) { G.mazo = barajaFrancesa(); H.aviso('🔀 Se baraja de nuevo'); } return G.mazo.shift(); },
  apuestas: function () {
    var B = MOTOR.blackjack;
    G.ronda++; G.banca = []; G.tapada = true; G.fase = 'apostar'; G.t = -1;
    G.jugada = 'Ronda ' + G.ronda + ' de ' + G.rondas + ': ¡hagan sus apuestas!';
    G.jug.forEach(function (j) { j.apuesta = 0; j.mano = []; j.estado = ''; j.res = null; j.ganado = 0; });
    H.decir(mf('bjApuestas'), null, true);
    B.vivos().forEach(function (j) {
      if (!j.maquina) return;
      enRato(function () {
        var l = APUESTAS.filter(function (x) { return x <= j.fichas; }), c = l.length ? l[Math.floor(Math.random() * l.length)] : j.fichas;
        if (j.fichas <= 30) c = j.fichas;   // con poco, a por todas
        B.apostar(j, c);
      }, 900 + Math.random() * 1800);
    });
    H.cambio();
  },
  apostar: function (j, c) {
    if (G.fase !== 'apostar' || j.apuesta || j.fuera) return;
    c = Math.min(Math.floor(c), j.fichas); if (!(c > 0)) return;
    j.apuesta = c; j.fichas -= c;
    G.jugada = nombreDe(j) + ' apuesta ' + c + ' 🍫';
    if (MOTOR.blackjack.vivos().every(function (x) { return x.apuesta > 0; })) return MOTOR.blackjack.repartir();
    H.cambio();
  },
  repartir: function () {
    var B = MOTOR.blackjack, v = B.vivos();
    G.fase = 'reparto'; G.jugada = '🃏 Repartiendo…';
    v.forEach(function (j) { j.mano.push(B.carta()); }); G.banca.push(B.carta());
    v.forEach(function (j) { j.mano.push(B.carta()); }); G.banca.push(B.carta());
    v.forEach(function (j) { if (valorBJ(j.mano) === 21) { j.estado = 'bj'; H.decir(MF_PERSONAJE.blackjack[j.id], j.id, true); H.decir(mf('bjBlackjack', nombreDe(j)), null, true); } });
    H.cambio();
    // si la banca tiene blackjack, se acaba la ronda en seguida
    if (valorBJ(G.banca) === 21) { enRato(function () { G.tapada = false; H.decir(mf('bjBancaBJ'), null, true); MOTOR.blackjack.resolver(); }, 1800); return; }
    G.t = -1; enRato(B.siguiente, 1500);
  },
  siguiente: function () {
    var B = MOTOR.blackjack;
    do { G.t++; } while (G.t < G.jug.length && (G.jug[G.t].fuera || G.jug[G.t].estado));
    if (G.t >= G.jug.length) return B.banca();
    var a = G.jug[G.t]; G.fase = 'jugar';
    G.jugada = nombreDe(a) + ' tiene ' + valorBJ(a.mano) + '. ¿Pide o se planta?';
    if (a.maquina) { H.cambio(); enRato(B.maquina, 1500); return; }
    H.decir(mf('turno', nombreDe(a)), null, true);
    H.cambio();
  },
  accion: function (id, m) {
    var B = MOTOR.blackjack, j = jugadorDe(id); if (!j || j.maquina) return;
    if (m.t === 'apostar') return B.apostar(j, m.c === 'todo' ? j.fichas : +m.c);
    if (G.fase !== 'jugar' || B.actual() !== j) return;
    if (m.t === 'pedir') B.pedir(j); else if (m.t === 'plantarse') B.plantar(j); else if (m.t === 'doblar') B.doblar(j);
  },
  pedir: function (a) {
    if (G.fase !== 'jugar' || a.estado || MOTOR.blackjack.actual() !== a) return;
    var B = MOTOR.blackjack, c = B.carta(); a.mano.push(c);
    var v = valorBJ(a.mano), n = nombreDe(a);
    G.jugada = n + ' pide… y sale ' + nombreF(c) + '. Tiene ' + v + '.';
    if (v > 21) { a.estado = 'pasa'; G.jugada = '💥 ' + n + ' saca ' + nombreF(c) + ' y se pasa: ' + v; H.decir(mf('bjPasa', n), null, true); if (typeof Piques !== 'undefined') Piques.reaccion('malo', a.id, .5); }
    else if (v === 21) a.estado = 'planta';
    if (a.estado) { G.fase = 'espera'; H.cambio(); enRato(B.siguiente, 1500); return; }
    H.cambio();
    if (a.maquina) enRato(B.maquina, 1400);
  },
  plantar: function (a) {
    if (G.fase !== 'jugar' || a.estado || MOTOR.blackjack.actual() !== a) return;
    a.estado = 'planta'; G.fase = 'espera';
    G.jugada = '✋ ' + nombreDe(a) + ' se planta con ' + valorBJ(a.mano);
    H.cambio(); enRato(MOTOR.blackjack.siguiente, 1200);
  },
  doblar: function (a) {
    if (G.fase !== 'jugar' || a.estado || MOTOR.blackjack.actual() !== a || a.mano.length !== 2 || a.fichas < a.apuesta) return;
    a.fichas -= a.apuesta; a.apuesta *= 2;
    H.decir(mf('bjDobla', nombreDe(a)), null, true);
    var c = MOTOR.blackjack.carta(); a.mano.push(c);
    var v = valorBJ(a.mano);
    a.estado = v > 21 ? 'pasa' : 'planta'; G.fase = 'espera';
    G.jugada = '💰 ' + nombreDe(a) + ' dobla a ' + a.apuesta + ' 🍫, saca ' + nombreF(c) + ' y tiene ' + v + (v > 21 ? ': ¡se pasa!' : '');
    H.cambio(); enRato(MOTOR.blackjack.siguiente, 1700);
  },
  banca: function () {
    var B = MOTOR.blackjack;
    G.fase = 'banca'; G.tapada = false; G.t = -1;
    G.jugada = 'La banca destapa: tiene ' + valorBJ(G.banca);
    H.cambio();
    var vivosJ = B.vivos().filter(function (j) { return j.estado !== 'pasa' && j.estado !== 'bj'; });
    if (!vivosJ.length) { enRato(B.resolver, 1600); return; }
    (function paso() {
      enRato(function () {
        if (valorBJ(G.banca) < 17) {
          var c = B.carta(); G.banca.push(c);
          G.jugada = 'La banca pide… ' + nombreF(c) + '. Tiene ' + valorBJ(G.banca) + '.';
          H.cambio(); paso();
        } else B.resolver();
      }, 1400);
    })();
  },
  resolver: function () {
    var B = MOTOR.blackjack, vb = valorBJ(G.banca), bbj = G.banca.length === 2 && vb === 21, alguno = false;
    G.tapada = false;
    if (vb > 21) H.decir(mf('bjBancaPasa'), null, true);
    B.vivos().forEach(function (j) {
      var v = valorBJ(j.mano), bj = j.estado === 'bj', ap = j.apuesta;
      if (j.estado === 'pasa') { j.res = 'pierde'; j.ganado = -ap; }
      else if (bj && !bbj) { j.res = 'bj'; j.fichas += Math.round(ap * 2.5); j.ganado = Math.round(ap * 1.5); }
      else if (bbj && !bj) { j.res = 'pierde'; j.ganado = -ap; }
      else if (vb > 21 || v > vb) { j.res = 'gana'; j.fichas += ap * 2; j.ganado = ap; }
      else if (v === vb) { j.res = 'empate'; j.fichas += ap; j.ganado = 0; }
      else { j.res = 'pierde'; j.ganado = -ap; }
      if (j.ganado > 0) alguno = true;
    });
    if (!alguno && vb <= 21) H.decir(mf('bjBancaGana'), null, true);
    B.vivos().forEach(function (j) { if (j.fichas <= 0) { j.fuera = true; H.decir(mf('bjQuiebra', nombreDe(j)), null, true); if (typeof Piques !== 'undefined') Piques.reaccion('malo', j.id, .8); } });
    G.fase = 'resultado';
    G.jugada = 'La banca tiene ' + vb + (vb > 21 ? ': ¡se pasa!' : bbj ? ': ¡blackjack!' : '');
    H.cambio();
    enRato(B.tras, 6500);
  },
  tras: function () {
    var B = MOTOR.blackjack;
    if (G.ronda >= G.rondas || !B.vivos().length) {
      var orden = G.jug.slice().sort(function (x, y) { return y.fichas - x.fichas; });
      G.fase = 'fin';
      return H.fin(orden[0].id, (orden[0].fichas <= 0 ? '🎩 Os habéis arruinado todos: en realidad, gana la banca<br>' : empateFinal(orden, 'fichas')) + orden.map(function (j) { return nombreDe(j) + ': ' + j.fichas + ' 🍫'; }).join(' · '));
    }
    B.apuestas();
  },
  /* La máquina juega «de libro», más o menos */
  maquina: function () {
    var B = MOTOR.blackjack, a = B.actual(); if (G.fase !== 'jugar' || a.estado) return;
    var v = valorBJ(a.mano), u = Math.min(10, G.banca[0].n === 1 ? 11 : G.banca[0].n), blanda = blandaBJ(a.mano);
    if (a.mano.length === 2 && (v === 10 || v === 11) && u < 10 && a.fichas >= a.apuesta) return B.doblar(a);
    var pide = v <= 11 || (blanda && v <= 17) || (v <= 16 && u >= 7) || (v === 12 && u <= 3);
    if (pide) B.pedir(a); else B.plantar(a);
  },
  espera: function () {
    if (G.fase === 'apostar') { var f = MOTOR.blackjack.vivos().filter(function (j) { return !j.maquina && !j.apuesta; })[0]; return f ? f.id : null; }
    var a = MOTOR.blackjack.actual(); return G.fase === 'jugar' && !a.maquina ? a.id : null;
  },
  publico: function () {
    var a = G.jug[G.t];
    return { fase: G.fase, t: a ? a.id : null, ronda: G.ronda, rondas: G.rondas, jugada: G.jugada,
      banca: G.tapada ? [G.banca[0] || null, null].slice(0, G.banca.length) : G.banca, vb: G.tapada ? (G.banca[0] ? valorBJ([G.banca[0]]) : 0) : valorBJ(G.banca),
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, fichas: j.fichas, apuesta: j.apuesta, mano: j.mano, v: valorBJ(j.mano), estado: j.estado, res: j.res, ganado: j.ganado, fuera: j.fuera }; }) };
  },
  privado: function () { return { ok: 1 }; }   // en el blackjack no hay nada secreto
};

/* Frases de entrada de los juegos nuevos */
CF.escoba = ['¡Buenas noches! Bienvenidos a la Escoba. Escanead el código… y a sumar quince.', '¡Vamos con la Escoba! Escanead el código… y a sumar quince.'];
CF.blackjack = ['¡Buenas noches! Bienvenidos al casino de la familia. Escanead el código y sentaos a la mesa.', '¡Vamos con el Blackjack! Escanead el código y sentaos a la mesa.'];
