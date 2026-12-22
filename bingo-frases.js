/* BINGO: lo que dicen el presentador y los personajes durante la partida en la tele.
   {n} = nombre de quien canta / gana. Si cambias un texto, vuelve a grabar las voces (herramientas/). */

var BF = {
  bienvenida: ['¡Buenas noches! Bienvenidos al Bingo de la Familia. Escanead el código… y que empiece el pique.'],
  bienvenidaOtra: ['¡Bienvenidos al Bingo de la Familia! Escanead el código… y que empiece el pique.'],
  empieza: [
    '¡Empieza el bingo! Cartones preparados, dedos en la pantalla… ¡que gire el bombo!',
    '¡Señoras y señores, arranca el bingo más tenso de la Navidad! Aquí no hay familia, hay cartones.',
    '¡Bienvenidos al bingo! Recordad: si no marcáis vosotros, no marca nadie. Yo solo canto.'
  ],
  comentario: [
    'Esto está muy tranquilo… demasiado tranquilo.',
    '¿Estáis marcando o estáis mirando el WhatsApp?',
    'Qué silencio… se oye hasta el turrón.',
    'Os veo muy concentrados. Me gusta. Me da un poco de miedo, pero me gusta.',
    'Que nadie se duerma, que la bola no espera a nadie.',
    'Yo solo saco bolas. Si no os tocan, las reclamaciones al bombo.',
    'Ojo, que el bombo hoy viene con ganas de guerra.',
    'Este bombo da más vueltas que una sobremesa de Navidad.',
    'Respirad, que aún queda partida para rato.',
    'Atención, que esto empieza a calentarse.',
    'Si alguien tiene que ir al baño, que aguante. Esto no para.',
    'Mirad bien vuestros cartones, que luego vienen los lloros.'
  ],
  cercaLinea: [
    'Huele a línea… alguien está muy, muy cerca.',
    'Uy… a alguien le está temblando el dedo.',
    'Cuidado, que hay un cartón pidiendo guerra.'
  ],
  cercaBingo: [
    'Huele a bingo… a alguien le falta una sola. ¡Una!',
    'Esto se acaba… hay un cartón a punto de reventar.',
    'Silencio… que alguien está a una bola de la gloria.'
  ],
  dormido: [
    '¿Nadie canta? Porque yo veo cosas…',
    'Que alguien mire bien su cartón… yo no digo nada, pero ahí lo dejo.',
    'Ay, ay… hay alguien que no está marcando. Y le va a doler.'
  ],
  mitadSin: ['¡Mitad del bombo! Cuarenta y cinco bolas… y aquí no canta nadie.'],
  mitadCon: ['¡Mitad del bombo! Y el bingo sigue sin dueño.'],
  comprobando: [
    '¡Alto todo el mundo! Vamos a comprobarlo…',
    'Quietos todos. Que nadie toque nada… comprobando.',
    'A ver, a ver… que esto hay que mirarlo con lupa…'
  ],
  cantaLinea: ['¡{n} canta línea!', '¡Atención! ¡{n} dice que tiene línea!'],
  cantaBingo: ['¡{n} canta bingo!', '¡Ojo! ¡{n} dice que tiene bingo!'],
  lineaFavor: [
    '¡Línea correcta a favor de {n}! Seguimos jugando… ahora, a por el bingo.',
    '¡Comprobado! Línea para {n}. Los demás… a por el bingo, que aún hay esperanza.'
  ],
  bingoFavor: [
    '¡Bingo correcto a favor de {n}! ¡Enhorabuena!',
    '¡Bingo comprobado! {n} se lleva la partida. ¡Qué nivel, qué arte!'
  ],
  lineaMala: [
    'Uy… esa línea no está bien. Falsa alarma. Seguimos.',
    'Pues no. Esa línea no es. Qué vergüenza más bonita.',
    'Línea falsa. En el bingo de mi pueblo esto se paga con una ronda.'
  ],
  bingoMalo: [
    'Uy, uy, uy… ese bingo no está completo. Seguimos jugando.',
    '¡Bingo falso! El bombo no perdona… y yo tampoco.'
  ]
};

/* Los personajes, con su propia voz */
var BP = {
  linea: {
    jefe: ['¡Línea! ¡Golazo!', '¡Línea! ¡Toma, toma y toma!'],
    reina: ['¡Línea! ¡Ay, que me ha tocado!', '¡Línea! Ya os lo decía yo.'],
    dictadora: ['¡Línea! ¡Que nadie se mueva!', '¡Línea! Y no se discute.'],
    player404: ['¡Línea! ¡Combo!', '¡Línea! Nivel desbloqueado.']
  },
  bingo: {
    jefe: ['¡Bingo! ¡Bingo, bingo, bingo!', '¡Bingo! ¡Esto es de Champions!'],
    reina: ['¡Bingo! ¡Ay, que lo tengo, que lo tengo!', '¡Bingo! Y ahora todos a poner la mesa.'],
    dictadora: ['¡Bingo! Fin de la partida. Por orden mía.', '¡Bingo! Ya podéis aplaudir.'],
    player404: ['¡Bingo! ¡Victoria épica!', '¡Bingo! G G, familia.']
  },
  /* Cuando el que canta se equivoca */
  falsoPropio: {
    jefe: ['Me he equivocado de casilla. Pasa en las mejores familias.', 'Eso ha sido culpa del árbitro.'],
    reina: ['Ay, que me he liado.', 'Bueno, bueno, no pasa nada, que yo estaba haciendo la cena.'],
    dictadora: ['No ha sido un error. Era una prueba para vosotros.', 'Eso no ha pasado. Que conste en acta.'],
    player404: ['Era una prueba. Obviamente.', 'Lag. Ha sido el lag.']
  },
  /* Cuando otro canta en falso ({n} = el que se ha equivocado) */
  burlaFalsa: {
    jefe: ['¡Ja! {n}, ¡tarjeta amarilla!', '¡Fuera de juego, {n}!'],
    reina: ['Ay, {n}… si es que no miras.', '{n}, cariño, ¿te traigo las gafas?'],
    dictadora: ['{n}, eso es delito. Queda anotado.', 'Multa para {n} por cantar en falso.'],
    player404: ['Error de usuario, {n}. Clásico.', 'Te ha fallado el sistema, {n}.']
  },
  /* Cuando otro canta línea de verdad */
  celosLinea: {
    jefe: ['¡Tongo! ¡Esto es tongo!', 'Línea para {n}… ¡pues que revisen el VAR!'],
    reina: ['Bueno, bueno, {n}… que aún queda el bingo.', 'Muy bien, {n}. Ahora no te vengas arriba.'],
    dictadora: ['Línea para {n}. Lo permito… por esta vez.', '{n}, disfrútalo, que te dura poco.'],
    player404: ['Suerte de principiante, {n}.', '{n} tiene hack. Lo sé.']
  },
  /* Cuando otro gana el bingo */
  pierde: {
    jefe: ['¡Árbitro! ¡Que revisen el VAR!', 'Esto en mis tiempos no pasaba.'],
    reina: ['Bueno, {n}, enhorabuena… pero friegas tú.', 'Muy bien, {n}. Y ahora, ¿quién quiere turrón?'],
    dictadora: ['Exijo la revancha. Inmediatamente.', '{n}, esto no va a quedar así.'],
    player404: ['Me desconecto. Ha sido el lag.', 'Pido revancha. Al mejor de tres.']
  },
  /* Piques durante la partida: BP.pique[quien][a quien] */
  pique: {
    jefe: {
      reina: ['Reina, deja de mirar mi cartón, que te veo.', 'Reina, que esto no es la cocina. Aquí no mandas tú.'],
      dictadora: ['Dictadora, menos órdenes y más marcar.', 'Dictadora, con ese cartón no llegas ni a la línea.'],
      player404: ['Player, suelta la consola y marca, que se te pasan.', 'Player, en mis tiempos el bingo se jugaba con garbanzos.']
    },
    reina: {
      jefe: ['Jefe, ponte las gafas, que no ves los números.', 'Jefe, ¿estás marcando o te has dormido otra vez?'],
      dictadora: ['Dictadora, a mí no me mires así, que te he criado yo.', 'Dictadora, marca más despacio, que te vas a equivocar.'],
      player404: ['Player, cariño, ¿has comido algo? Que te veo flojo.', 'Player, deja de reírte y marca, que se te escapa el bingo.']
    },
    dictadora: {
      jefe: ['Jefe, ese cartón no lo vas a cantar en la vida.', 'Jefe, silencio, que me desconcentras.'],
      reina: ['Reina, ni se te ocurra cantar antes que yo.', 'Reina, estás bajo vigilancia. Te lo aviso.'],
      player404: ['Player, como cantes en falso, te multo.', 'Player, quedas detenido por mirar mi cartón.']
    },
    player404: {
      jefe: ['Jefe, tu cartón va más lento que tu wifi.', 'Jefe, ¿te pongo un tutorial para marcar?'],
      reina: ['Reina, esto no es el Candy Crush, ¿eh?', 'Reina, si ganas tú, es hack. Lo sé.'],
      dictadora: ['Dictadora, tu cartón tiene lag.', 'Dictadora, te veo nerviosa. Muy nerviosa.']
    }
  },
  /* Cuando sale una bola que va por alguien */
  apodo: {
    88: { jefe: ['¡Oye! Sin faltar, que las gafas son de leer.'] },
    90: { jefe: ['¿Abuelo? ¿Quién ha dicho abuelo?'] },
    15: { reina: ['La niña bonita soy yo, que conste.'] },
    24: { reina: ['¡Nochebuena! Y yo con el horno encendido.'] },
    44: { player404: ['Cuarenta y cuatro. Casi cuatrocientos cuatro. Casi.'] }
  }
};

/* Al azar, pero sin repetir la última frase de esa lista */
function bfAzar(l) {
  if (l.length < 2) return l[0];
  if (typeof sinRepetir === 'function') return sinRepetir(l);
  var t; do { t = l[Math.floor(Math.random() * l.length)]; } while (t === l._ultima);
  l._ultima = t; return t;
}
function bf(clave, nombre) { return bfAzar(BF[clave]).replace(/\{n\}/g, nombre || ''); }
function bp(clave, id, nombre) { var l = BP[clave][id]; return l ? bfAzar(l).replace(/\{n\}/g, nombre || '') : ''; }

/* Para grabar: todas las frases, ya con los nombres puestos */
function todasFrasesBingo() {
  var L = [], nombres = FAMILIA.map(function (p) { return p.nombre; });
  var poner = function (quien, t) {
    if (t.indexOf('{n}') >= 0) nombres.forEach(function (n) { L.push([quien, t.replace(/\{n\}/g, n)]); });
    else L.push([quien, t]);
  };
  for (var k in BF) BF[k].forEach(function (t) { poner('presentador', t); });
  ['linea', 'bingo', 'falsoPropio', 'burlaFalsa', 'celosLinea', 'pierde'].forEach(function (c) {
    for (var id in BP[c]) BP[c][id].forEach(function (t) { poner(id, t); });
  });
  for (var de in BP.pique) for (var a in BP.pique[de]) BP.pique[de][a].forEach(function (t) { L.push([de, t]); });
  for (var b in BP.apodo) for (var id2 in BP.apodo[b]) BP.apodo[b][id2].forEach(function (t) { L.push([id2, t]); });
  return L;
}

/* ---------- Más piques del bingo ---------- */
(function () {
  var mas = {
    jefe: { reina: ['Reina, deja de contar los números en voz alta, que me lías.', 'Reina, ¿ese número lo has marcado o lo has soñado?'],
      dictadora: ['Dictadora, que esto no es un control, no hace falta mirar tanto.', 'Hija, relájate, que es un bingo, no una persecución.'],
      player404: ['Player, que se te ha pasado el número. Otra vez.', 'Player, ¿quieres que te marque yo el cartón?'] },
    reina: { jefe: ['Jefe, que no se marca con el dedo de la cuchara.', 'Jefe, como cantes en falso, esta noche duermes en el sofá.'],
      dictadora: ['Dictadora, no pongas esa cara, que se te quedará así.', 'Hija, deja algo para los demás.'],
      player404: ['Player, siéntate bien, que te vas a destrozar la espalda.', 'Player, cariño, eso no es un tres, es un ocho.'] },
    dictadora: { jefe: ['Jefe, le estoy vigilando el cartón. Ni se le ocurra.', 'Jefe, como cante en falso, se queda sin postre.'],
      reina: ['Mamá, no hagas trampas con el bolígrafo.', 'Reina, ese número no ha salido. Lo he visto.'],
      player404: ['Player, sé lo que tramas.', 'Player, a la mínima, al calabozo.'] },
    player404: { jefe: ['Jefe, que ese número es el de la tele, no el del bingo.', 'Jefe, tu cartón va en modo fácil y aun así no avanzas.'],
      reina: ['Mamá, no me mires el cartón, que te veo.', 'Reina, si ganas tú, pido revisión.'],
      dictadora: ['Dictadora, relájate, que esto no es un tiroteo.', 'Dictadora, tu cartón da pena. Lo digo con cariño.'] }
  };
  for (var de in mas) for (var a in mas[de]) BP.pique[de][a] = BP.pique[de][a].concat(mas[de][a]);
  BP.pierde.jefe = BP.pierde.jefe.concat(['Pues yo tenía casi todo. Casi.', 'Me ha faltado uno. Siempre me falta uno.']);
  BP.pierde.reina = BP.pierde.reina.concat(['Bueno, {n}, pues ya sabes a quién le toca el café.', 'Enhorabuena, {n}… por esta vez.']);
  BP.pierde.dictadora = BP.pierde.dictadora.concat(['{n}, te estaré vigilando el próximo cartón.', 'Esto es un escándalo. Quiero ver las bolas.']);
  BP.pierde.player404 = BP.pierde.player404.concat(['{n} ha tenido suerte. Yo tenía estrategia.', 'Vale, GG, {n}. Pero que conste que me dolió.']);
  BP.celosLinea.jefe = BP.celosLinea.jefe.concat(['{n}, esa línea la estaba cantando yo por dentro.']);
  BP.celosLinea.reina = BP.celosLinea.reina.concat(['Muy bien, {n}, cariño. Ahora déjanos a los demás.']);
  BP.celosLinea.dictadora = BP.celosLinea.dictadora.concat(['{n}, voy a comprobar esa línea con lupa.']);
  BP.celosLinea.player404 = BP.celosLinea.player404.concat(['{n}, eso es suerte de novato. Clarísimo.']);
})();

/* ---------- Juanjo, el cuñado ---------- */
(function () {
  var J = {
    linea: ['¡Línea! ¡Y con dos vinos encima!', '¡Línea! Lo único que me sale recto hoy.'],
    bingo: ['¡Bingo! ¡Esto no se lo cuento a mi abogada!', '¡Bingo! ¡Que alguien avise a mi ex, que he ganado algo!'],
    falsoPropio: ['Bueno, mentí. Tampoco es la primera vez.', 'Es que veo dos cartones. Y en uno tenía bingo.'],
    burlaFalsa: ['{n}, para mentir hay que tener cara. Aprende de mí.', '¡Ja! {n}, ni yo la cuelo tan mal.'],
    celosLinea: ['Línea para {n}. A mí la suerte me dejó por otro.', '{n}, disfrútalo. Lo mío también empezó bien.', 'Yo la tenía antes que {n}, pero no he querido decir nada.'],
    pierde: ['Enhorabuena, {n}. Yo ya estoy acostumbrado a perderlo todo.', 'Bien, {n}. ¿Se puede pagar en vino?', 'Peor fue el divorcio, {n}. Allí ni canté línea.', 'Me ha faltado un número. El de un buen abogado.']
  };
  for (var c in J) BP[c].juanjo = J[c];
  BP.pique.juanjo = {
    jefe: ['Cuñado, marca ya, que a tu edad cada bola cuenta.', 'Jefe, ese cartón te lo relleno yo más barato.', 'Cuñado, no te duermas, que luego hay que tomarte el pulso.', 'Jefe, el noventa es tu número. Y tu tensión.'],
    reina: ['Hermana, déjame ganar, que este año ya he perdido una casa.', 'Reina, de pequeña ya hacías trampas, que me acuerdo.', 'Hermanita, menos marcar y más croquetas.', 'Reina, mamá siempre dijo que el guapo era yo.'],
    dictadora: ['Sobrina, no me mires así, que he venido en taxi.', 'Dictadora, ¿el cartón lleva denuncia incluida?', 'Sobrina, si gano, ¿me quitas la multa?', 'Agente, le juro que solo ha sido un cartón y medio.'],
    player404: ['Sobrino, eso con una máquina de bar lo hacía yo a tu edad.', 'Player, marca, que no te cases. Digo, que no te canses.', 'Sobrino, tú y yo solos en Navidad. Lo tuyo tiene cura.', 'Player, ese número salió. Fíate de mí. Es broma, no te fíes.']
  };
  var A = {
    jefe: ['Juanjo, ese cartón lo sujetas del revés.', 'Cuñado, menos hablar y más marcar.', 'Juanjo, la bola es la del bombo, no la de tu copa.'],
    reina: ['Juanjo, hermano, bebe agua entre bola y bola.', 'Juanjo, eso no es una ficha, es una aceituna.', 'Juanjo, que te conozco desde que naciste. Eso no ha salido.'],
    dictadora: ['Tío Juanjo, sople aquí antes de cantar.', 'Juanjo, tengo un expediente con tu nombre. Tomo dos.', 'Tío, cantar en falso es perjurio. Otra vez.'],
    player404: ['Tío Juanjo, tu cartón tiene fake news.', 'Tío, vas borroso. Y no es la tele.', 'Juanjo, necesitas un parche de la verdad.']
  };
  for (var de in A) BP.pique[de].juanjo = A[de];
  BP.apodo[13] = { juanjo: ['¡El trece! El día que me casé.'] };
  BP.apodo[50] = { juanjo: ['¿Cincuenta por ciento? Eso se llevó mi ex. El cincuenta… y el coche.'] };
  BP.apodo[69] = { juanjo: ['El sesenta y nueve. No digo nada, que está mi hermana delante.'] };
})();
BP.pique.jefe.juanjo.push('Cuñado, no cantes, que todavía no has marcado ni uno.');
BP.pique.reina.juanjo.push('Juanjo, deja de hablar con el del bombo.');
BP.pique.dictadora.juanjo.push('Tío, invitar a una ronda no cuenta como línea.');
BP.pique.player404.juanjo.push('Tío, eso no es un cartón, es la cuenta del bar.');
