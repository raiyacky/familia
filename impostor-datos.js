/* EL IMPOSTOR DEL BELÉN (tele + móviles). Lo secreto (palabra, quién es el impostor y su pista) solo va al móvil de cada uno, nunca a la tele.
   Con pista, al impostor le sale la categoría en su móvil; sin pista, nada.
   a todos les sale la misma palabra en el móvil… menos a uno, el impostor.
   Por turnos cada uno escribe una pista; luego se vota quién es el impostor. Si le pillan, aún puede salvarse adivinando la palabra. */
var CATS_IMP = {
  comida: { n: 'comida y bebida', gen: ['rico', 'mesa', 'cena', 'calorías', 'plato', 'postre', 'brindis', 'dulce'] },
  navidad: { n: 'cosas de Navidad', gen: ['diciembre', 'tradición', 'adorno', 'ilusión', 'luces', 'fiesta', 'brillante', 'familia'] },
  casa: { n: 'cosas de casa', gen: ['salón', 'cocina', 'mueble', 'útil', 'diario', 'mamá', 'limpiar', 'sofá'] },
  personajes: { n: 'personajes', gen: ['famoso', 'cuento', 'barba', 'traje', 'mágico', 'niños', 'viaje', 'tele'] },
  lugares: { n: 'lugares', gen: ['lejos', 'gente', 'viaje', 'frío', 'calle', 'paseo', 'grande', 'vacaciones'] }
};
var PALABRAS_IMP = [
  { p: 'Turrón', c: 'comida', m: ['almendra', 'Jijona', 'tableta', 'duro', 'blando'] },
  { p: 'Polvorón', c: 'comida', m: ['se deshace', 'harina', 'Estepa', 'migas', 'mantecado'] },
  { p: 'Roscón', c: 'comida', m: ['Reyes', 'sorpresa', 'haba', 'nata', 'fruta escarchada'] },
  { p: 'Langostinos', c: 'comida', m: ['marisco', 'pelar', 'cola', 'cóctel', 'Huelva'] },
  { p: 'Uvas', c: 'comida', m: ['doce', 'campanadas', 'pepitas', 'atragantarse', 'suerte'] },
  { p: 'Cava', c: 'comida', m: ['burbujas', 'brindis', 'copa', 'corcho', 'catalán'] },
  { p: 'Jamón', c: 'comida', m: ['pata', 'cortar', 'ibérico', 'cuchillo', 'bellota'] },
  { p: 'Cordero', c: 'comida', m: ['horno', 'asado', 'lechal', 'balar', 'oveja'] },
  { p: 'Chocolate', c: 'comida', m: ['churros', 'cacao', 'taza', 'caliente', 'negro'] },
  { p: 'Mazapán', c: 'comida', m: ['Toledo', 'figuritas', 'almendra', 'azúcar', 'anguila'] },
  { p: 'Árbol', c: 'navidad', m: ['bolas', 'verde', 'estrella', 'montar', 'ramas'] },
  { p: 'Belén', c: 'navidad', m: ['figuritas', 'musgo', 'pastores', 'portal', 'buey'] },
  { p: 'Lotería', c: 'navidad', m: ['décimo', 'gordo', 'niños cantando', 'bombo', 'suerte'] },
  { p: 'Villancico', c: 'navidad', m: ['cantar', 'pandereta', 'peces', 'zambomba', 'coro'] },
  { p: 'Calcetín', c: 'navidad', m: ['pie', 'chimenea', 'colgar', 'regalo pobre', 'par'] },
  { p: 'Campanadas', c: 'navidad', m: ['reloj', 'Sol', 'doce', 'cuartos', 'medianoche'] },
  { p: 'Carta', c: 'navidad', m: ['escribir', 'pedir', 'sobre', 'buzón', 'deseos'] },
  { p: 'Cotillón', c: 'navidad', m: ['matasuegras', 'gorrito', 'confeti', 'Nochevieja', 'bolsa'] },
  { p: 'Espumillón', c: 'navidad', m: ['brillo', 'colgar', 'tira', 'dorado', 'pelusa'] },
  { p: 'Nieve', c: 'navidad', m: ['blanca', 'frío', 'muñeco', 'copos', 'trineo'] },
  { p: 'Sofá', c: 'casa', m: ['siesta', 'cojines', 'mando', 'sentarse', 'manta'] },
  { p: 'Mando de la tele', c: 'casa', m: ['pilas', 'canal', 'perdido', 'botones', 'pelea'] },
  { p: 'Horno', c: 'casa', m: ['calor', 'asar', 'grados', 'bandeja', 'cocina'] },
  { p: 'Lavavajillas', c: 'casa', m: ['platos', 'pastilla', 'cargar', 'agua', 'después de cenar'] },
  { p: 'Manta', c: 'casa', m: ['frío', 'sofá', 'abrigar', 'lana', 'peli'] },
  { p: 'Tupper', c: 'casa', m: ['sobras', 'tapa', 'nevera', 'devolver', 'plástico'] },
  { p: 'Zapatillas', c: 'casa', m: ['pies', 'andar por casa', 'cómodas', 'abuelo', 'chancla'] },
  { p: 'Papá Noel', c: 'personajes', m: ['barba', 'rojo', 'trineo', 'chimenea', 'Laponia'] },
  { p: 'Reyes Magos', c: 'personajes', m: ['camellos', 'Oriente', 'tres', 'cabalgata', 'carbón'] },
  { p: 'Pastor', c: 'personajes', m: ['ovejas', 'cayado', 'belén', 'monte', 'rebaño'] },
  { p: 'Muñeco de nieve', c: 'personajes', m: ['zanahoria', 'bufanda', 'derretirse', 'bolas', 'blanco'] },
  { p: 'Elfo', c: 'personajes', m: ['orejas', 'ayudante', 'juguetes', 'verde', 'pequeño'] },
  { p: 'Cartero real', c: 'personajes', m: ['cartas', 'paje', 'centro comercial', 'niños', 'cola'] },
  { p: 'Estación de esquí', c: 'lugares', m: ['pistas', 'remonte', 'nieve', 'botas', 'caerse'] },
  { p: 'Centro comercial', c: 'lugares', m: ['compras', 'gente', 'tiendas', 'aparcar', 'rebajas'] },
  { p: 'Puerta del Sol', c: 'lugares', m: ['reloj', 'Madrid', 'oso', 'campanadas', 'gente'] },
  { p: 'Mercadillo navideño', c: 'lugares', m: ['puestos', 'figuritas', 'plaza', 'gorros', 'pasear'] },
  { p: 'Pista de hielo', c: 'lugares', m: ['patines', 'resbalar', 'caídas', 'frío', 'vueltas'] },
  { p: 'Casa de los abuelos', c: 'lugares', m: ['cocido', 'visita', 'pueblo', 'fotos antiguas', 'propina'] }
];

if (typeof MF !== 'undefined') {
  MF.impEmpieza = ['¡Bienvenidos a El Impostor del Belén! Entre nosotros hay alguien que no sabe de qué hablamos… y va a disimular.'];
  MF.impRonda = ['Mirad vuestra palabra en el móvil… y que nadie vea la pantalla del de al lado.', 'Palabra repartida. Miradla a escondidas… que os conozco.', 'Nueva palabra. Uno de vosotros no la tiene… y va a mentir con todo el descaro.'];
  MF.impPistas = ['Todos tienen su palabra. Ahora, por turnos, una pista. Ni muy clara… ni muy rara.', '¡Pistas! Que el impostor no se entere de la palabra… pero que se note que vosotros sí.'];
  MF.impTurno = ['Te toca, {n}. Una pista.', '{n}, tu pista. Sin dar demasiadas pistas.', 'Turno de {n}. A ver qué se inventa.'];
  MF.impVotar = ['¡Se acabaron las pistas! Votad en el móvil: ¿quién es el impostor?', 'Momento de la verdad. ¿Quién de vosotros no tenía ni idea? ¡A votar!'];
  MF.impPillado = ['¡Pillado! {n} era el impostor. Pero ojo… si adivina la palabra, se salva.', '¡{n} era el impostor! Le habéis cazado. Última oportunidad: que adivine la palabra.'];
  MF.impSeSalva = ['¡Increíble! El impostor ha adivinado la palabra. Se lleva los puntos igual.'];
  MF.impNoAdivina = ['¡No la adivina! Victoria para los demás.'];
  MF.impEscapa = ['¡El impostor se escapa! Era {n}… y os ha engañado a todos.', '¡Os la ha colado! El impostor era {n}. Qué cara más dura.'];
  MF.impEmpate = ['¡Empate en la votación! Y con el empate… el impostor se escapa.'];
}
if (typeof MF_PERSONAJE !== 'undefined') MF_PERSONAJE.impostor = {
  jefe: 'Yo no he sido. Y si he sido, no me acuerdo.', reina: '¿Yo, impostora? Con lo que yo hago por esta familia.',
  dictadora: 'Me acojo a mi derecho a no declarar.', player404: 'Error 404: culpa no encontrada.',
  juanjo: '¿Mentir yo? Lo juro por mi matrimonio.'
};
function todasFrasesImpostor() { var L = []; PALABRAS_IMP.forEach(function (w) { L.push(['presentador', 'La palabra era… ' + w.p + '.']); }); return L; }

if (typeof CF === 'undefined') { var CF = {}; }
if (typeof MOTOR === 'undefined') { var MOTOR = {}; }
CF.impostor = ['¡Buenas noches! Bienvenidos a El Impostor del Belén. Escanead el código… y que empiecen las mentiras.', '¡Vamos con El Impostor! Escanead el código… y que empiecen las mentiras.'];
if (typeof OPCIONES !== 'undefined') { OPCIONES.impostor = { k: 'rondas', l: [[3, '🤫 3 rondas'], [5, '🕵️ 5 rondas']],
  mas: [{ k: 'pista', l: [['con', '💡 Con pista'], ['sin', '🙈 Sin pista']] }, { k: 'orden', l: [['azar', '🎲 Orden al azar'], ['mano', '✋ Orden a mano']] }] }; MINJ.impostor = 3; MAXJ.impostor = 8; }

function normImp(t) { return String(t || '').toLowerCase().replace(/./g, function (c) { return 'áàäâéèëêíìïîóòöôúùüû'.indexOf(c) >= 0 ? 'aaaaeeeeiiiioooouuuu'['áàäâéèëêíìïîóòöôúùüû'.indexOf(c)] : c; }).replace(/[^a-zñ0-9 ]/g, ' ').replace(/^\s*(el|la|los|las|un|una|unos|unas)\s+/, '').replace(/\s+/g, ' ').trim(); }
/* Orden de los turnos: al azar, o el que hayáis elegido (los que falten por elegir van detrás) */
function ordenImp(ids, opc) {
  if (!opc || opc.orden !== 'mano') return barajar(ids);
  var l = (opc.lista || []).filter(function (id) { return ids.indexOf(id) >= 0; });
  return l.concat(ids.filter(function (id) { return l.indexOf(id) < 0; }));
}
function tocaOrden(lista, id) { var i = lista.indexOf(id); if (i >= 0) lista.splice(i, 1); else lista.push(id); }
function limpiaPista(t) { return String(t || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24); }

function genericasImp() { var l = []; for (var c in CATS_IMP) l = l.concat(CATS_IMP[c].gen); return l; }
MOTOR.impostor = {
  nuevo: function (jug, opc) {
    G = { juego: 'impostor', rondas: (opc && opc.rondas) || 3, sinPista: !!opc && opc.pista === 'sin', opc: opc, ronda: 0, usadas: [], ultImp: null, fase: '', res: null, jugada: '',
      jug: jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: 0 }; }) };
    H.decir(mf('impEmpieza'));
    MOTOR.impostor.ronda();
  },
  actual: function () { return G.orden ? jugadorDe(G.orden[G.turno % G.orden.length]) || G.jug[0] : G.jug[0]; },
  ronda: function () {
    var I = MOTOR.impostor;
    G.ronda++; G.res = null; G.fase = 'palabra';
    var libres = PALABRAS_IMP.filter(function (w) { return G.usadas.indexOf(w.p) < 0; }); if (!libres.length) { G.usadas = []; libres = PALABRAS_IMP.slice(); }
    G.w = libres[Math.floor(Math.random() * libres.length)]; G.usadas.push(G.w.p);
    var cand = G.jug.filter(function (j) { return j.id !== G.ultImp; }); var imp = cand[Math.floor(Math.random() * cand.length)];
    G.imp = imp.id; G.ultImp = imp.id;
    G.jug.forEach(function (j) { j.visto = j.maquina; j.pistas = []; j.voto = null; });
    G.orden = ordenImp(G.jug.map(function (j) { return j.id; }), G.opc);
    G.vueltas = G.jug.length <= 5 ? 2 : 1; G.turno = 0;
    G.jugada = 'Ronda ' + G.ronda + ' de ' + G.rondas;
    H.decir(mf('impRonda'), null, true);
    H.cambio();
    if (G.jug.every(function (j) { return j.visto; })) enRato(I.pistas, 2500);
  },
  visto: function (j) { if (G.fase !== 'palabra' || j.visto) return; j.visto = true; H.cambio(); if (G.jug.every(function (x) { return x.visto; })) enRato(MOTOR.impostor.pistas, 1200); },
  pistas: function () { if (G.fase !== 'palabra') return; G.fase = 'pistas'; H.decir(mf('impPistas'), null, true); MOTOR.impostor.turnoPista(); },
  turnoPista: function () {
    var j = MOTOR.impostor.actual();
    G.jugada = '✍️ ' + nombreDe(j) + ' está pensando su pista…';
    H.cambio();
    if (j.maquina) { var t = G.turno; enRato(function () { if (G.fase === 'pistas' && G.turno === t) MOTOR.impostor.darPista(j, MOTOR.impostor.pistaMaquina(j)); }, 2500 + Math.random() * 2500); }
    else H.decir(mf('impTurno', nombreDe(j)), null, true);
  },
  pistaMaquina: function (j) {
    var dichas = []; G.jug.forEach(function (x) { x.pistas.forEach(function (p) { dichas.push(normImp(p)); }); });
    var l = (j.id !== G.imp ? G.w.m : G.sinPista ? genericasImp() : CATS_IMP[G.w.c].gen).filter(function (p) { return dichas.indexOf(normImp(p)) < 0; });
    if (!l.length) l = genericasImp();
    return l[Math.floor(Math.random() * l.length)];
  },
  darPista: function (j, txt) {
    txt = limpiaPista(txt);
    if (G.fase !== 'pistas' || MOTOR.impostor.actual() !== j || !txt) return;
    if (j.id !== G.imp && normImp(txt).indexOf(normImp(G.w.p)) >= 0) return;   // no vale decir la palabra
    j.pistas.push(txt); G.turno++;
    if (G.turno >= G.orden.length * G.vueltas) return MOTOR.impostor.votar();
    MOTOR.impostor.turnoPista();
  },
  votar: function () {
    G.fase = 'votar'; G.jugada = '🗳️ ¡A votar!';
    H.decir(mf('impVotar'), null, true);
    G.jug.forEach(function (j) {
      if (!j.maquina) return;
      enRato(function () {
        var otros = G.jug.filter(function (x) { return x.id !== j.id; });
        var v = j.id !== G.imp && Math.random() < .45 ? G.imp : otros[Math.floor(Math.random() * otros.length)].id;
        MOTOR.impostor.votarA(j, v);
      }, 2000 + Math.random() * 3500);
    });
    H.cambio();
  },
  votarA: function (j, id) {
    if (G.fase !== 'votar' || j.voto !== null || id === j.id || !jugadorDe(id)) return;
    j.voto = id; G.jugada = '🗳️ ' + nombreDe(j) + ' ya ha votado';
    H.cambio();
    if (G.jug.every(function (x) { return x.voto !== null; })) enRato(MOTOR.impostor.recuento, 1200);
  },
  recuento: function () {
    if (G.fase !== 'votar') return;
    var votos = {}; G.jug.forEach(function (j) { votos[j.voto] = (votos[j.voto] || 0) + 1; });
    var max = 0, mas = []; for (var id in votos) { if (votos[id] > max) { max = votos[id]; mas = [id]; } else if (votos[id] === max) mas.push(id); }
    G.votos = votos;
    var imp = jugadorDe(G.imp);
    if (mas.length === 1 && mas[0] === G.imp) {
      G.fase = 'adivina'; G.jugada = '🕵️ ¡Pillado! ¿Adivinará la palabra?';
      H.decir(mf('impPillado', nombreDe(imp)), null, false, true);
      if (MF_PERSONAJE.impostor[imp.id]) H.decir(MF_PERSONAJE.impostor[imp.id], imp.id, true);
      H.cambio();
      if (imp.maquina) enRato(function () {
        var otra = PALABRAS_IMP.filter(function (w) { return w.c === G.w.c && w.p !== G.w.p; });
        MOTOR.impostor.adivinar(imp, Math.random() < .35 || !otra.length ? G.w.p : otra[Math.floor(Math.random() * otra.length)].p);
      }, 4000);
      return;
    }
    MOTOR.impostor.resolver(false, false, mas.length > 1);
  },
  adivinar: function (j, txt) {
    if (G.fase !== 'adivina' || j.id !== G.imp || !limpiaPista(txt)) return;
    G.dijo = limpiaPista(txt);
    MOTOR.impostor.resolver(true, normImp(txt) === normImp(G.w.p), false);
  },
  resolver: function (pillado, acierta, empate) {
    var imp = jugadorDe(G.imp);
    var filas = G.jug.map(function (j) {
      var p = 0;
      if (j.id === G.imp) p = !pillado ? 3 : acierta ? 2 : 0;
      else if (j.voto === G.imp) p = 2;
      j.pts += p;
      return { id: j.id, voto: j.voto, votos: G.votos[j.id] || 0, pts: p, total: j.pts, pistas: j.pistas };
    });
    G.res = { imp: G.imp, palabra: G.w.p, cat: CATS_IMP[G.w.c].n, pillado: pillado, acierta: acierta, empate: empate, dijo: G.dijo || null, filas: filas };
    G.dijo = null; G.fase = 'revelar';
    G.jugada = 'La palabra era «' + G.w.p + '»';
    if (pillado) H.decir(acierta ? mf('impSeSalva') : mf('impNoAdivina'), null, false, true);
    else H.decir(empate ? mf('impEmpate') : mf('impEscapa', nombreDe(imp)), null, false, true);
    H.decir('La palabra era… ' + G.w.p + '.', null, true);
    if (typeof Piques !== 'undefined') Piques.reaccion(pillado && !acierta ? 'malo' : 'bueno', imp.id, .5);
    H.cambio();
    var yo = G; G.auto = setTimeout(function () { if (G === yo && G.fase === 'revelar') MOTOR.impostor.tras(); }, 25000);
  },
  accion: function (id, m) {
    var j = jugadorDe(id), I = MOTOR.impostor; if (!j || j.maquina) return;
    if (m.t === 'visto') I.visto(j);
    else if (m.t === 'pista') I.darPista(j, m.v);
    else if (m.t === 'voto') I.votarA(j, m.id);
    else if (m.t === 'adivina') I.adivinar(j, m.v);
    else if (m.t === 'seguir' && G.fase === 'revelar') I.tras();
  },
  tras: function () {
    if (G.fase !== 'revelar') return;
    clearTimeout(G.auto);
    if (G.ronda >= G.rondas) {
      var orden = G.jug.slice().sort(function (x, y) { return y.pts - x.pts; });
      G.fase = 'fin';
      return H.fin(orden[0].id, orden.map(function (j) { return nombreDe(j) + ': ' + j.pts + ' pts'; }).join(' · '));
    }
    MOTOR.impostor.ronda();
  },
  espera: function () {
    var h = function (f) { var j = G.jug.filter(function (x) { return !x.maquina && f(x); })[0]; return j ? j.id : null; };
    if (G.fase === 'palabra') return h(function (x) { return !x.visto; });
    if (G.fase === 'pistas') { var a = MOTOR.impostor.actual(); return a.maquina ? null : a.id; }
    if (G.fase === 'votar') return h(function (x) { return x.voto === null; });
    if (G.fase === 'adivina') { var i = jugadorDe(G.imp); return i.maquina ? null : i.id; }
    return null;
  },
  publico: function () {
    return { fase: G.fase, ronda: G.ronda, rondas: G.rondas, sinPista: G.sinPista, orden: G.orden, vueltas: G.vueltas, res: G.res, jugada: G.jugada,
      t: G.fase === 'pistas' ? MOTOR.impostor.actual().id : null, imp: G.fase === 'adivina' ? G.imp : null,
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: j.pts, visto: j.visto, pistas: j.pistas, votado: j.voto !== null }; }) };
  },
  privado: function (id) {
    var j = jugadorDe(id); if (!j) return { ok: 1 };
    return { imp: id === G.imp, palabra: id === G.imp ? null : G.w.p, pista: id === G.imp && !G.sinPista ? CATS_IMP[G.w.c].n : null, voto: j.voto };
  }
};
