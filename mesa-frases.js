/* Lo que dice el presentador (y los personajes) en los juegos de mesa.
   {n} = nombre del jugador. Todas estas frases se graban con voz realista
   (herramientas/guion-voces.js llama a todasFrasesMesa). */
var MF = {
  empieza: ['¡Empieza la partida! Suerte a todos… la vais a necesitar.', '¡Que empiece el juego! Aquí no se regala nada, ni en Navidad.', '¡Vamos allá! Que gane el mejor… o el que tenga más morro.'],
  turno: ['Le toca a {n}.', 'Turno de {n}.', '{n}, tu turno.'],
  gana: ['¡Y el ganador es… {n}! Enhorabuena.', '¡{n} gana la partida! Aplausos, por favor.', '¡Se acabó! ¡{n} se lleva la victoria!'],
  revancha: ['¿Revancha? ¡Así me gusta!'],
  invitado: ['¡Tenemos invitado! Aquí se pierde con educación.', '¡Sangre nueva en la mesa! Que no se confíe nadie.', '¡Un invitado! Familia, comportaos… un poquito.'],

  /* La Oca */
  oca: ['¡De oca a oca y tiro porque me toca!'],
  puente: ['¡De puente a puente y tiro porque me lleva la corriente!'],
  dados: ['¡De dado a dado y tiro porque me ha tocado!'],
  posada: ['¡A la posada! La Reina te sienta a comer. Un turno sin tirar.'],
  pozo: ['¡Al pozo! Dos turnos sin tirar. Y nadie te va a sacar, que lo sepas.'],
  laberinto: ['¡El laberinto! Te has perdido buscando el mando de la tele. Vuelves a la treinta.'],
  carcel: ['¡A la cárcel! La Dictadora te ha detenido. Dos turnos sin tirar.'],
  muerte: ['¡Oh, no! Se ha caído el wifi. Vuelta a empezar desde la casilla uno.'],
  rebote: ['¡Te has pasado! Rebotas hacia atrás.'],
  papanoel: ['¡Papá Noel te ha visto portarte bien! Te lleva hasta la siete.'],
  mando: ['¡Has encontrado el mando de la tele! Vuelve a tirar.'],
  regalo: ['¡Un regalo! Avanzas tres casillas.'],
  trineo: ['¡Al trineo de Papá Noel! Vuelas un buen trozo.'],
  carbon: ['¡Carbón! Los Reyes te han traído carbón. Cuatro casillas atrás.'],
  siesta: ['¡El sofá del Jefe! Te quedas frito en la siesta. Un turno sin tirar.'],
  cambio: ['¡La Dictadora ordena un cambio! Te cambias el sitio con {n}.'],
  cambioNada: ['¡Ya vas el primero! La Dictadora te deja en paz… por ahora.'],
  tobogan: ['¡Tobogán! Te resbalas con el papel de regalo hasta la treinta y cuatro.'],
  quemado: ['¡Se te ha quemado el turrón! Diez casillas para atrás.'],
  karaoke: ['¡Karaoke de villancicos! Cantas tan mal que todos los demás retroceden dos casillas.'],
  casi: ['¡Uy, casi! El Jefe te manda a por el periódico. Vuelves a la cincuenta y cinco.'],
  sinTirar: ['Este turno, {n} se queda sin tirar.'],

  /* Parchís */
  seis: ['¡Seis! Vuelve a tirar.'],
  tresSeis: ['¡Tres seises seguidos! Eso es mucha suerte… Esa ficha vuelve a casa.'],
  sale: ['¡Un cinco! Ficha fuera.'],
  come: ['¡{n} se come una ficha! Y se cuenta veinte.'],
  comido: ['¡Ñam! Ficha a casa. Eso duele.'],
  casa: ['¡Ficha en la meta! Y se cuenta diez.'],
  sinMover: ['No se puede mover nada. Paso.'],

  /* Chinchón */
  cierra: ['¡{n} cierra! Se acabó la ronda. A contar puntos.'],
  menosDiez: ['¡Y cierra sin dejarse ni una! Menos diez puntos.'],
  chinchon: ['¡Chinchón! ¡Siete cartas en escalera! ¡{n} gana la partida de golpe!'],
  eliminado: ['{n} se ha pasado de puntos. ¡Fuera de la partida!'],
  ronda: ['Nueva ronda. Barajando…'],

  /* El Mentiroso */
  pillado: ['¡Pillado! {n} mentía como un bellaco. Se lleva el montón.'],
  cuatro: ['¡{n} tenía los cuatro iguales y se los quita de encima!'],
  verdad: ['¡Pues era verdad! {n} se lleva el montón por desconfiado.'],
  sinCartas: ['¡{n} se ha quedado sin cartas!'],

  /* Bingo */
  bingoEmpieza: ['¡Empieza el bingo! Cartones preparados, lápices en mano… ¡que gire el bombo!'],
  linea: ['¡Línea! ¡{n} canta línea!'],
  bingo: ['¡Bingo! ¡{n} canta bingo! ¡Se acabó la partida!'],
  lineaMala: ['Uy… esa línea no está bien. Falsa alarma. Seguimos.'],
  bingoMalo: ['Uy, uy, uy… ese bingo no está completo. Seguimos jugando.'],
  lineaOk: ['¡Línea correcta! Muy bien.'],
  bingoOk: ['¡Bingo correcto! ¡Tenemos ganador!'],
  cantaBingo: ['¡Bingo! ¡{n} canta bingo!'],
  comprobando: ['¡Alto todo el mundo! Vamos a comprobarlo…'],
  lineaFavor: ['¡Línea correcta a favor de {n}! Seguimos jugando… ahora, a por el bingo.'],
  bingoFavor: ['¡Bingo correcto a favor de {n}! ¡Enhorabuena!'],
  gritoLinea: ['¡Línea!'],
  gritoBingo: ['¡Bingo!'],

  /* La Escoba */
  escoba: ['¡ESCOBA de {n}! Ha barrido la mesa entera.', '¡{n} hace escoba! Mesa limpia, más limpia que la cocina en Nochebuena.'],
  escobaMano: ['¡La mesa ya sumaba quince! Escoba de regalo para {n}.'],
  sieteOros: ['¡{n} se lleva el siete de oros! El guindis, la carta más deseada.', '¡Ojo! El siete de oros se va para {n}.'],
  cuentaEscoba: ['¡Se acabaron las cartas! Vamos a contar los puntos.'],

  /* Blackjack */
  bjEmpieza: ['¡Bienvenidos al casino de la familia! Cada uno empieza con cien turrones. Que no se entere el Jefe de Hacienda.'],
  bjApuestas: ['¡Hagan sus apuestas!', 'Señoras y señores… ¡hagan juego!', '¡Venga, que la banca no espera! A apostar.'],
  bjBlackjack: ['¡BLACKJACK de {n}! Veintiuno a la primera.', '¡{n} saca blackjack! La banca llora.'],
  bjPasa: ['¡{n} se pasa de veintiuno! Turrones para la banca.', '{n} ha pedido una de más… ¡y se pasa!'],
  bjDobla: ['¡{n} dobla la apuesta! Hay que tener valor.', '¡{n} va con todo y dobla! Esto se pone serio.'],
  bjBancaPasa: ['¡La banca se pasa! Hoy paga la casa.', '¡La banca revienta! Turrones para todos.'],
  bjBancaBJ: ['¡Blackjack de la banca! La casa siempre gana.'],
  bjBancaGana: ['La banca gana esta ronda. Lo siento, familia.', 'Ronda para la banca. Los turrones se quedan en casa.'],
  bjQuiebra: ['¡{n} se ha quedado sin turrones! Fuera de la mesa.'],

  /* ¿Cuánto cuesta? */
  precioEmpieza: ['¡Empieza ¿Cuánto cuesta? Vamos a ver quién hace la compra en esta casa… y quién vive en otro planeta.'],
  precioGana: ['¡Esta ronda es para {n}! Ese sí que va al supermercado.', '¡{n} es quien más se acerca sin pasarse!', '¡Punto para {n}! Eso es tener los precios en la cabeza.'],
  precioClavado: ['¡CLAVADO! ¡{n} lo ha clavado al céntimo! ¿Trabajas en el súper o qué?'],
  precioTodosPasan: ['¡Os habéis pasado todos! Qué ricos sois en esta casa. Punto de consolación para el que menos.']
};

/* Lo que gritan los personajes con su propia voz */
var MF_PERSONAJE = {
  mentiroso: { jefe: '¡Mentiroso! ¡Eso es penalti!', reina: '¡Mentiroso! A mí no me engañas, que te he parido.', dictadora: '¡Mentiroso! Queda usted detenido.', player404: '¡Mentiroso! Te he pillado el bug.', juanjo: '¡Mentiroso! Y de esto sé más que nadie.' },
  linea:     { jefe: '¡Línea!', reina: '¡Línea!', dictadora: '¡Línea!', player404: '¡Línea!', juanjo: '¡Línea!' },
  bingo:     { jefe: '¡Bingo!', reina: '¡Bingo!', dictadora: '¡Bingo!', player404: '¡Bingo!', juanjo: '¡Bingo!' },
  escoba:    { jefe: '¡Escoba! Así se barre, y no como en esta casa.', reina: '¡Escoba! Si es que barrer, siempre barro yo.', dictadora: '¡Escoba! Despejado el lugar de los hechos.', player404: '¡Escoba! Mesa limpia, full clear.', juanjo: '¡Escoba! Me lo llevo todo, como mi ex.' },
  blackjack: { jefe: '¡Veintiuno! Como en mis tiempos.', reina: '¡Veintiuno! Y sin mirar, que lo sepáis.', dictadora: '¡Veintiuno! Exactamente lo que marca el reglamento.', player404: '¡Veintiuno! Speedrun de blackjack.', juanjo: '¡Veintiuno! Los mismos vinos que llevo hoy.' },
  cierro:    { jefe: 'Cierro. Y no se hable más.', reina: 'Cierro, que se enfría la cena.', dictadora: 'Cierro. Fin de la discusión.', player404: 'Cierro. GG.', juanjo: 'Cierro. Como los bares, el último.' }
};

/* Bingo: cómo se canta cada bola */
var APODOS = { 1: 'El primero.', 6: '¡Los Reyes Magos!', 12: '¡Las uvas!', 15: 'La niña bonita.', 22: 'Los dos patitos.', 24: '¡Nochebuena!', 25: '¡Navidad!',
  31: '¡Nochevieja!', 33: 'La edad de Cristo.', 44: 'Cuatro y cuatro.', 55: 'Los dos cincos.', 66: 'Seis y seis.', 77: 'Las dos banderitas.', 88: 'Las gafas del Jefe.', 90: '¡El abuelo!' };
function cantoBola(n) { return '¡El ' + n + '!' + (APODOS[n] ? ' ' + APODOS[n] : ''); }

/* Elige una frase al azar y pone el nombre */
function mf(clave, nombre) {
  var l = MF[clave] || [clave], t = typeof sinRepetir === 'function' ? sinRepetir(l) : l[Math.floor(Math.random() * l.length)];
  return t.replace(/\{n\}/g, nombre || '');
}

/* Para grabar: todas las frases posibles, ya con los nombres puestos */
function todasFrasesMesa() {
  var L = [], nombres = FAMILIA.map(function (p) { return p.nombre; });
  for (var k in MF) MF[k].forEach(function (t) {
    if (t.indexOf('{n}') >= 0) nombres.forEach(function (n) { L.push(['presentador', t.replace(/\{n\}/g, n)]); });
    else L.push(['presentador', t]);
  });
  for (var q in MF_PERSONAJE) for (var id in MF_PERSONAJE[q]) L.push([id, MF_PERSONAJE[q][id]]);
  for (var b = 1; b <= 90; b++) L.push(['presentador', cantoBola(b)]);
  return L;
}
