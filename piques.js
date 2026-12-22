/* PIQUES: los personajes de la familia se tiran pullas entre ellos, en menús, salas de espera y partidas.
   - Piques.ambiente(contexto, presentes, ok): cada poco, si nadie está hablando, salta un «beef» de 2 o 3 frases.
     contexto() → 'menu' | 'sala' | 'juego' | null (null = calladitos)
   - Piques.reaccion('malo'|'bueno'|'adelanta', id): otro personaje se ríe (o se pica) de lo que le pasa a id.
   Si cambias un texto, vuelve a grabar las voces (herramientas/). */
var PIQ = {
  /* Peleas que valen para cualquier momento */
  dialogos: [
    [['jefe', 'Player, ¿cuántas horas llevas con la consola hoy?'], ['player404', 'Las mismas que tú en el sofá, Jefe.'], ['jefe', 'Eso es descanso merecido. Lo tuyo es vicio.']],
    [['reina', 'Jefe, ¿has fregado lo de la comida?'], ['jefe', 'Estaba en remojo.'], ['reina', 'Lleva en remojo desde el martes.']],
    [['dictadora', 'Player, quedas detenido por ruido excesivo con los cascos.'], ['player404', '¿Con qué pruebas?'], ['dictadora', 'Con las que me invente.']],
    [['player404', 'Dictadora, ¿tú en la academia aprobaste por enchufe?'], ['dictadora', 'Repite eso y te multo.'], ['player404', 'Ves, eso es un sí.']],
    [['reina', 'Dictadora, cariño, ¿has comido?'], ['dictadora', 'Sí, mamá.'], ['reina', 'Pues come otra vez, que te veo flaca.']],
    [['jefe', 'Dictadora, en mis tiempos las multas las ponía yo.'], ['dictadora', 'En tus tiempos se multaba a caballo, Jefe.']],
    [['player404', 'Reina, ¿hay turrón?'], ['reina', 'Hay turrón para quien recoja la mesa.'], ['player404', 'Vale, pues no tengo hambre.']],
    [['jefe', 'Aquí el que manda soy yo.'], ['reina', 'Claro que sí, cariño.'], ['dictadora', 'Mientras ella te deje.']],
    [['dictadora', 'Jefe, te has quedado dormido otra vez.'], ['jefe', 'Estaba pensando con los ojos cerrados.'], ['player404', 'Y roncando para concentrarte.']],
    [['player404', 'Jefe, ¿te enseño a poner el wifi?'], ['jefe', 'Yo ya sé poner el wifi.'], ['reina', 'Lo pone desenchufando el router.']],
    [['reina', 'Player, ponte una chaqueta, que hace frío.'], ['player404', 'Mamá, estamos dentro de casa.'], ['reina', 'Pues por eso, que la calefacción cuesta dinero.']],
    [['dictadora', 'Atención todos: esta noche hay control de alcoholemia en el turrón.'], ['jefe', 'A mí no me sopla nadie.'], ['dictadora', 'Eso lo dicen todos.']],
    [['jefe', 'Player, cuando yo tenía tu edad ya trabajaba.'], ['player404', 'Y cuando yo tenga la tuya, ya habrá robots que trabajen.']],
    [['reina', 'Aquí nadie se levanta hasta que acabemos.'], ['dictadora', 'Eso es secuestro, mamá.'], ['reina', 'Eso es familia, hija.']],
    [['player404', 'Dictadora, tu uniforme te queda grande.'], ['dictadora', 'Tu ego sí que te queda grande.']],
    [['jefe', 'Reina, este año el cordero te ha salido un poco seco.'], ['reina', '¿Perdona?'], ['jefe', 'Nada, nada. Que estaba buenísimo.']],
    [['dictadora', 'Reina, ¿a quién quieres más, a mí o a Player?'], ['reina', 'A los dos igual.'], ['player404', 'O sea, a mí.']],
    [['player404', 'Jefe, en el juego te he puesto de nombre Abuelo Noob.'], ['jefe', 'Y yo a ti te he quitado la paga.']],
    [['reina', 'Jefe, ponte las gafas, que no ves.'], ['jefe', 'Veo perfectamente.'], ['dictadora', 'Le estás hablando a la lámpara, Jefe.']],
    [['dictadora', 'Player, documentación, por favor.'], ['player404', 'Soy tu hermano.'], ['dictadora', 'Eso no te libra de nada.']],
    [['jefe', 'Que conste que hoy gano yo.'], ['player404', 'Eso dijiste el año pasado.'], ['reina', 'Y el anterior.'], ['jefe', 'Pues este va en serio.']],
    [['player404', 'Reina, ¿por qué a la Dictadora le has puesto más croquetas?'], ['reina', 'Porque ella no se queja.'], ['dictadora', 'Y porque soy la favorita.']]
  ],
  /* En los menús, mientras se elige juego */
  menu: [
    [['player404', 'Venga, elegid ya, que me salgo del lobby.'], ['jefe', '¿Del qué?'], ['player404', 'Da igual, Jefe.']],
    [['dictadora', 'Propongo el parchís. Así me como a alguien legalmente.'], ['reina', 'Ay, hija, qué carácter.']],
    [['jefe', 'Al bingo, que es lo mío.'], ['player404', 'Lo tuyo es dormirte en el bingo.']],
    [['reina', 'Elegid algo rápido, que tengo el horno encendido.'], ['dictadora', 'Mamá, siempre tienes el horno encendido.']],
    [['player404', '¿Y si jugamos a algo donde yo gane?'], ['dictadora', 'Eso no existe, Player.']],
    [['jefe', 'Quien pierda, friega.'], ['reina', 'Eso, eso.'], ['player404', 'Ya empezamos con las apuestas ilegales.'], ['dictadora', 'Lo apruebo.']],
    [['dictadora', 'Que elija el Jefe, que si no luego se enfada.'], ['jefe', 'Yo no me enfado. Me indigno, que es distinto.']],
    [['reina', '¿Al mentiroso? Ahí me lucho yo.'], ['jefe', 'Ahí sí que me das miedo, Reina.']]
  ],
  /* En las salas de espera, mientras entra todo el mundo */
  sala: [
    [['jefe', '¿Cómo se escanea esto?'], ['player404', 'Con la cámara, Jefe. No con las gafas.']],
    [['reina', 'Esperad, que no encuentro el móvil.'], ['dictadora', 'Lo tienes en la mano, mamá.']],
    [['dictadora', 'Que entre todo el mundo, que no tenemos toda la noche.'], ['player404', 'Relájate, que esto no es un control de carretera.']],
    [['player404', 'Yo ya estoy dentro. Como siempre, el primero.'], ['jefe', 'Para lo único que eres el primero.']],
    [['jefe', 'A mí me ha salido un código raro.'], ['player404', 'Eso es la calculadora, Jefe.']],
    [['reina', 'Antes de empezar, ¿alguien quiere un polvorón?'], ['dictadora', 'Mamá, céntrate.'], ['reina', 'Bueno, pues me lo como yo.']],
    [['dictadora', 'Os aviso: hoy no hay piedad.'], ['reina', 'Nunca la hay contigo, hija.']],
    [['player404', 'Si pierdo, es porque la tele tiene lag.'], ['jefe', 'Ya tiene la excusa preparada.']]
  ],
  /* Cuando alguien tarda en jugar: PIQ.lento[quien mete prisa][a quien] */
  lento: {
    jefe: {
      reina: ['Reina, que es para hoy.', 'Reina, deja el horno un momento y juega, mujer.'],
      dictadora: ['Dictadora, ¿estás rellenando un atestado o qué? ¡Juega!', 'Dictadora, que esto no es una oposición. Tira ya.'],
      player404: ['Player, suelta el móvil y juega, que te estamos esperando.', 'Player, que esto no tiene botón de pausa.']
    },
    reina: {
      jefe: ['Jefe, despierta, que te toca.', 'Jefe, cariño, que te has vuelto a quedar dormido.'],
      dictadora: ['Dictadora, hija, que te toca. No le des tantas vueltas.', 'Dictadora, venga, que se enfría la cena.'],
      player404: ['Player, cielo, que te toca. Deja el WhatsApp.', 'Player, ¿juegas o te traigo la merienda?']
    },
    dictadora: {
      jefe: ['Jefe, te doy diez segundos o te multo por obstrucción.', 'Jefe, ¿le hacemos una prueba de reflejos? Porque no reaccionas.'],
      reina: ['Mamá, céntrate, que te toca.', 'Reina, que estás bloqueando la circulación.'],
      player404: ['Player, como no juegues ya, te detengo por lento.', 'Player, ¡que te toca! ¿Hola?']
    },
    player404: {
      jefe: ['Jefe, tienes más lag que el wifi del pueblo.', 'Jefe, ¿te pongo un tutorial de cómo jugar tu turno?'],
      reina: ['Reina, que te toca. Esto no es uno de tus audios de cinco minutos.', 'Mamá, ¡que te toca! Te estamos esperando todos.'],
      dictadora: ['Dictadora, AFK detectado. ¡Juega!', 'Dictadora, ¿te has quedado sin batería o qué?']
    }
  },
  /* Cuando el que tarda es un invitado */
  lentoInv: {
    jefe: ['Oye, que las visitas también tiran. Venga.', 'En esta casa se juega rápido, que luego hay que fregar.'],
    reina: ['Cariño, que te toca. Aquí no hace falta ser tan educado.', 'Tú tranquilo… pero juega, que se enfría todo.'],
    dictadora: ['Invitado, aquí no hay trato especial. Juega ya.', 'Te estoy cronometrando. Que lo sepas.'],
    player404: ['Bro, que te toca. AFK no vale.', 'Venga, que aquí las visitas no tienen tiempo extra.']
  },
  /* A los invitados, en la sala de espera */
  invitado: {
    jefe: ['Que sepas que en esta casa las visitas también friegan.', 'Bienvenido. Aquí el que manda soy yo. Bueno, más o menos.'],
    reina: ['¿Has comido? Que hay turrón de sobra.', 'Ponte cómodo, como si estuvieras en tu casa. Pero sin ganar.'],
    dictadora: ['Tengo al invitado vigilado. Un paso en falso y lo detengo.', 'Las normas también son para las visitas.'],
    player404: ['Bienvenido al lobby. Aquí no hay piedad.', 'Un jugador nuevo. Carne fresca.']
  },
  /* Y lo que contesta el que tarda */
  excusa: {
    jefe: ['¡Ya voy, ya voy! Que no encontraba las gafas.', 'Un momento, que estoy pensando la estrategia.'],
    reina: ['¡Ya voy! Que estaba mirando el horno.', 'Tranquilidad, que las prisas no son buenas.'],
    dictadora: ['Estoy analizando la jugada. Silencio.', 'A mí nadie me mete prisa. Nadie.'],
    player404: ['¡Ya voy! Estaba cargando.', 'Perdón, perdón, tenía lag.']
  },
  /* Reacciones de un personaje a lo que le pasa a otro */
  reaccion: {
    malo: {
      jefe: ['¡Ja! Eso te pasa por listo.', 'Eso es el karma, que no perdona.', 'Lo siento… bueno, la verdad es que no.'],
      reina: ['Ay, pobrecito… qué mala suerte. ¡Ja!', 'Eso te pasa por no ayudar en la cocina.', 'No pasa nada, cariño. Bueno, un poco sí.'],
      dictadora: ['Justicia divina. Me encanta.', 'Eso queda apuntado en mi libreta.', 'Te lo has ganado a pulso.'],
      player404: ['¡F en el chat!', 'Eso ha sido un fail de manual.', 'Clip de eso, por favor. Para la posteridad.']
    },
    bueno: {
      jefe: ['¡Eso es trampa! ¡Árbitro!', 'Qué suerte tiene la gente…', 'Eso no vale, que no estaba mirando.'],
      reina: ['Mira qué suerte… ya podrías tenerla para fregar.', 'Bueno, bueno, no te vengas arriba.', 'Disfrútalo, que dura poco.'],
      dictadora: ['Eso hay que revisarlo. Huele a fraude.', 'Sospechoso. Muy sospechoso.', 'Disfruta mientras puedas.'],
      player404: ['Hack. Eso es hack.', 'Qué suerte más rota.', 'Eso es pay to win.']
    },
    adelanta: {
      jefe: ['¡Eh, eh! ¡Que me adelantan por la derecha!', 'Ya me tocará a mí, ya.'],
      reina: ['Muy bonito, adelantar a tu madre.', 'Tú sigue así, que ya hablaremos en la cena.'],
      dictadora: ['¡Adelantamiento indebido! Multa.', 'Eso no va a quedar así.'],
      player404: ['Me está speedruneando todo el mundo.', 'Nerf a los demás, por favor.']
    }
  }
};

/* ---------- MÁS PIQUES (diciembre 2026) ---------- */
PIQ.dialogos = PIQ.dialogos.concat([
  [['reina', '¿Quién se ha comido el último polvorón?'], ['player404', 'Yo no he sido.'], ['dictadora', 'Tienes azúcar en la barbilla, Player.'], ['player404', 'Eso es nieve.']],
  [['jefe', 'Este año pongo yo el belén.'], ['reina', 'El año pasado pusiste al buey encima del portal.'], ['jefe', 'Era una perspectiva moderna.']],
  [['dictadora', 'Jefe, ¿cuántos turrones llevas?'], ['jefe', 'Uno.'], ['dictadora', 'He contado cuatro envoltorios.'], ['jefe', 'Eran pequeñitos.']],
  [['player404', 'Mamá, ¿me puedo levantar de la mesa?'], ['reina', 'Cuando acabe la sobremesa.'], ['player404', '¿Y eso cuándo es?'], ['jefe', 'En enero.']],
  [['reina', 'Dictadora, ¿y ese novio?'], ['dictadora', 'Mamá, por favor.'], ['player404', 'Uy, uy, uy…'], ['dictadora', 'Tú calla o te detengo.']],
  [['jefe', '¿Quién ha cambiado de canal?'], ['player404', 'Estabas dormido, Jefe.'], ['jefe', 'Estaba viendo el partido con los ojos cerrados.']],
  [['dictadora', 'Player, ¿cuánto te ha costado ese juego?'], ['player404', 'Era gratis.'], ['dictadora', '¿Y esas cuarenta compras dentro del juego?'], ['player404', 'Eso es otra cosa.']],
  [['reina', 'Este año la cena la hago más ligera.'], ['jefe', 'Eso dijiste el año pasado y hubo cinco platos.'], ['reina', 'Cinco platos ligeros.']],
  [['player404', 'Jefe, ¿tú sabías lo que es un meme?'], ['jefe', 'Claro. Lo que manda tu tía al grupo.'], ['player404', 'Bueno… técnicamente sí.']],
  [['dictadora', 'Mamá, has mandado el mismo audio tres veces al grupo.'], ['reina', 'Es que no sabía si había llegado.'], ['jefe', 'Llegó. Y duraba siete minutos.']],
  [['jefe', 'En mis tiempos con una naranja éramos felices en Navidad.'], ['player404', 'Y sin wifi. Qué miedo.'], ['reina', 'Y sin fregar tú nada, ¿verdad, Jefe?']],
  [['reina', 'Player, ese jersey de renos te lo regaló tu abuela.'], ['player404', 'Por eso lo guardo en un sitio muy seguro.'], ['dictadora', 'Debajo de la cama.']],
  [['dictadora', 'Atención: esta noche queda prohibido hablar de política.'], ['jefe', 'Pues yo opino que…'], ['dictadora', 'Primera advertencia, Jefe.']],
  [['player404', 'He calculado que si gano esta partida, gano el año.'], ['reina', '¿Y si pierdes?'], ['player404', 'Entonces el año no cuenta.']],
  [['jefe', 'Reina, ¿dónde está el mando?'], ['reina', 'Donde lo dejaste.'], ['jefe', 'Eso no me ayuda.'], ['dictadora', 'Lo tienes en el bolsillo, Jefe.']],
  [['reina', '¡Nadie toca los langostinos hasta que esté todo el mundo!'], ['player404', 'Pues el Jefe lleva tres.'], ['jefe', 'Chivato.']],
  [['dictadora', 'Player, he revisado tu historial de búsqueda.'], ['player404', '¿¡Qué!?'], ['dictadora', 'Es broma. Pero te has puesto blanco, ¿eh?']],
  [['jefe', '¿Por qué hay tanto papel de regalo por el suelo?'], ['reina', 'Porque alguien no ha reciclado.'], ['jefe', 'Ya. Alguien.'], ['player404', 'Alguien que se llama Jefe.']],
  [['player404', 'Reina, ¿puedo invitar a unos amigos a cenar?'], ['reina', '¿Cuántos?'], ['player404', 'Online. No comen.'], ['reina', 'Ah, pues entonces sí.']],
  [['reina', 'Jefe, este año vas tú a por el roscón.'], ['jefe', 'Yo voy. Pero sin cola.'], ['dictadora', 'El seis de enero, sin cola. Qué optimista.']],
  [['dictadora', '¿Quién ha dejado la luz del baño encendida?'], ['jefe', 'Eso sale en la factura, ¿eh?'], ['player404', 'Fuiste tú, Jefe.'], ['jefe', 'Pues sale en mi factura, que pago yo.']],
  [['jefe', 'Este turrón está duro.'], ['reina', 'Es turrón duro, Jefe. Se llama así.'], ['jefe', 'Pues que lo llamen turrón imposible.']],
  [['player404', 'Si me toca la lotería, me compro un ordenador nuevo.'], ['reina', '¿Y para tu madre?'], ['player404', 'Otro ordenador.']],
  [['dictadora', 'Si me toca la lotería, me jubilo mañana.'], ['jefe', 'Si llevas dos meses trabajando.'], ['dictadora', 'Por eso. Antes de cogerle cariño.']],
  [['reina', 'Si me toca la lotería, reparto entre todos.'], ['player404', '¡Esa es mi madre!'], ['reina', 'Después de pagar la reforma de la cocina.']],
  [['jefe', 'Si me toca la lotería, no me entero nadie.'], ['dictadora', 'Si lo vas contando ya, Jefe.']],
  [['player404', 'Dictadora, ¿tú tienes pistola?'], ['dictadora', 'Tengo una libreta. Y es peor.']],
  [['reina', 'Que nadie se vaya, que voy a sacar los dulces.'], ['jefe', 'No puedo más.'], ['reina', 'Hay hueco, siempre hay hueco.'], ['jefe', 'Bueno, uno.']],
  [['dictadora', 'Jefe, ¿te pongo la mascarilla del pelo de mamá?'], ['jefe', '¿Qué pelo?'], ['player404', 'Eso, ¿qué pelo?']],
  [['jefe', 'Player, ¿qué quieres ser de mayor?'], ['player404', 'Streamer.'], ['jefe', '¿Y eso da dinero?'], ['player404', 'A veces. Casi nunca.'], ['reina', 'Pues estudia, hijo.']],
  [['reina', 'Este año nadie me ayuda a poner la mesa.'], ['dictadora', 'Yo te ayudé.'], ['reina', 'Pusiste las servilletas.'], ['dictadora', 'Bien dobladas.']],
  [['player404', 'Jefe, te has puesto el jersey del revés.'], ['jefe', 'Es la moda.'], ['dictadora', 'La moda de 1987.']],
  [['dictadora', 'He puesto una multa al coche del vecino.'], ['reina', '¡Hija! ¿Por qué?'], ['dictadora', 'Por aparcar feo.']],
  [['jefe', 'Reina, el cordero está espectacular.'], ['reina', '¿Qué quieres?'], ['jefe', 'Nada… bueno, ver el fútbol después.']],
  [['player404', 'Mamá, ¿a qué hora cenamos?'], ['reina', 'A las diez.'], ['player404', '¿Y qué hago hasta entonces?'], ['reina', 'Ayudar.'], ['player404', 'Ah, pues mejor cenamos ya.']],
  [['reina', 'Dictadora, sonríe en la foto.'], ['dictadora', 'Estoy sonriendo.'], ['player404', 'Esa es su cara de interrogatorio.']],
  [['jefe', 'Antes las Navidades eran más bonitas.'], ['reina', 'Antes tenías pelo, Jefe.'], ['jefe', 'Por eso eran más bonitas.']],
  [['dictadora', 'Player, ¿has hecho la cama?'], ['player404', 'La cama se hace por la noche cuando me acuesto.'], ['dictadora', 'Eso es deshacerla.']],
  [['player404', 'Reina, ¿cuántos tuppers me llevo mañana?'], ['reina', 'Todos los que quepan.'], ['jefe', 'Y los devuelves, que ya van tres años.']],
  [['jefe', '¿Alguien sabe dónde están mis zapatillas?'], ['dictadora', 'En el lugar de los hechos: debajo del sofá.']],
  [['reina', '¿Os acordáis de cuando Player creía en los Reyes?'], ['player404', 'Mamá, no.'], ['dictadora', 'Hasta los doce años.'], ['player404', 'Once y medio.']],
  [['dictadora', '¿Os acordáis de cuando el Jefe se cayó del árbol poniendo la estrella?'], ['jefe', 'Fue un descenso controlado.'], ['reina', 'Rompiste tres bolas.']],
  [['player404', 'Jefe, te reto a una partida a la consola.'], ['jefe', 'Acepto. ¿Cuál es el botón de disparar?'], ['player404', 'Esto va a ser rápido.']],
  [['reina', 'Este año en Nochevieja no me duermo antes de las uvas.'], ['dictadora', 'Mamá, el año pasado te dormiste con la uva en la mano.'], ['reina', 'Estaba meditando.']],
  [['jefe', 'Cuando me jubile voy a viajar.'], ['reina', 'Al sofá.'], ['jefe', 'Y a la cocina, a ver qué hay.']],
  [['dictadora', 'He decidido que este año los regalos los reparto yo.'], ['player404', '¿Con multa incluida?'], ['dictadora', 'Si te portas mal, sí.']],
  [['player404', 'Reina, ¿por qué siempre tenemos sopa en Navidad?'], ['reina', 'Porque es tradición.'], ['jefe', 'Y porque sobró del año pasado.']],
  [['reina', 'Jefe, no te comas el turrón de la abuela.'], ['jefe', 'La abuela no se va a enterar.'], ['dictadora', 'Yo sí. Y tengo memoria.']],
  [['jefe', 'Dictadora, ¿tú me pondrías una multa a mí?'], ['dictadora', 'Ya te he puesto cuatro.'], ['jefe', '¿¡Cuándo!?'], ['dictadora', 'Mentalmente.']],
  [['player404', 'Esta familia necesita un parche.'], ['reina', '¿Un qué?'], ['player404', 'Una actualización, mamá.'], ['jefe', 'Lo que necesita es que alguien friegue.']]
]);
/* Durante las partidas */
PIQ.juego = [
  [['jefe', 'Esta partida la tengo controlada.'], ['player404', 'Lo mismo dijiste antes de perder la anterior.']],
  [['reina', 'Qué bien lo estamos pasando, ¿eh?'], ['dictadora', 'Tú porque vas ganando, mamá.']],
  [['player404', '¿Alguien más huele a trampa?'], ['dictadora', 'Yo huelo a polvorón. Y a envidia.']],
  [['dictadora', 'Que conste que estoy grabando la partida. Por si acaso.'], ['jefe', '¿Por si acaso qué?'], ['dictadora', 'Por si acaso tú.']],
  [['jefe', 'A mí esto me lo explicaron mal.'], ['reina', 'Te lo explicamos tres veces, Jefe.'], ['jefe', 'Pues mal las tres.']],
  [['player404', 'Voy a activar el modo concentración.'], ['reina', '¿Eso es cuando no oyes a tu madre?'], ['player404', 'Exacto.']],
  [['reina', '¿Quién va ganando?'], ['dictadora', 'Yo.'], ['player404', 'Por ahora.'], ['jefe', 'Moralmente, yo.']],
  [['dictadora', 'Jefe, no mires el móvil de los demás.'], ['jefe', 'Estaba mirando la hora.'], ['dictadora', 'En el móvil de Player.']],
  [['jefe', 'Que nadie se levante, que esto se pone interesante.'], ['reina', 'Me levanto a por más turrón.'], ['jefe', 'Bueno, eso sí.']],
  [['player404', 'Si gano, friego yo.'], ['reina', '¿De verdad?'], ['player404', 'No. Pero queda bonito decirlo.']],
  [['reina', 'Jugad limpio, que estamos en Navidad.'], ['dictadora', 'En Navidad se juega igual de sucio, mamá.']],
  [['dictadora', 'Si alguien hace trampas, lo sabré.'], ['player404', '¿Cómo?'], ['dictadora', 'Tengo métodos.']],
  [['jefe', 'Esto antes era más fácil.'], ['player404', 'Antes era con piedras, Jefe.']],
  [['player404', 'Estoy a un paso de la victoria.'], ['reina', 'Y a dos de fregar.']],
  [['reina', 'Ay, que me pongo nerviosa.'], ['jefe', 'Si es un juego, Reina.'], ['reina', 'Por eso. Los juegos son muy serios.']],
  [['dictadora', 'Esta partida va a acabar en juicio.'], ['jefe', 'Yo pido abogado.'], ['player404', 'Yo pido pizza.']],
  [['jefe', 'Me parece que alguien me tiene manía.'], ['dictadora', 'Todos, Jefe. Todos.']],
  [['player404', 'Tengo una estrategia secreta.'], ['reina', '¿Cuál?'], ['player404', 'Si la digo deja de ser secreta.'], ['dictadora', 'No tiene ninguna.']],
  [['reina', 'Al que gane le pongo más postre.'], ['jefe', '¡Así sí que juego!'], ['player404', 'Esto es soborno.'], ['dictadora', 'Lo apruebo igualmente.']],
  [['dictadora', 'Player, deja de sonreír así.'], ['player404', '¿Así cómo?'], ['dictadora', 'Como alguien que trama algo.']],
  [['jefe', 'Yo de joven era imbatible a esto.'], ['reina', 'De joven eras imbatible a dormirte en el sofá.']],
  [['player404', 'GG a todos. Bueno, todavía no, pero casi.'], ['jefe', '¿Qué es GG?'], ['player404', 'Que he ganado.'], ['dictadora', 'Que se cree que ha ganado.']],
  [['reina', 'Uy, qué mala suerte llevo hoy.'], ['jefe', 'Eso es por no dejarme el mando.']],
  [['dictadora', 'Se acerca el momento decisivo.'], ['player404', 'Pon música épica, tele.'], ['jefe', 'Que pongan el fútbol.']],
  [['jefe', 'Una más y nos vamos a la cama.'], ['reina', 'Eso has dicho tres veces.'], ['jefe', 'Y las tres lo decía en serio.']],
  [['player404', 'Esto lo estoy retransmitiendo en directo.'], ['dictadora', '¿A cuánta gente?'], ['player404', 'A dos. Y uno es mi otra cuenta.']],
  [['reina', 'Ni se os ocurra pelearos.'], ['dictadora', 'No nos peleamos. Debatimos con intensidad.']],
  [['jefe', '¿Puedo pedir tiempo muerto?'], ['dictadora', 'Esto no es baloncesto, Jefe.'], ['jefe', 'Pues debería.']]
];
PIQ.menu = PIQ.menu.concat([
  [['reina', '¿Jugamos a algo tranquilito?'], ['dictadora', 'Aquí no hay nada tranquilito, mamá.']],
  [['jefe', 'Que elija el que va perdiendo esta noche.'], ['player404', 'O sea, tú.']],
  [['player404', 'Al blackjack. Que tengo un sistema.'], ['dictadora', 'Tu sistema es perder rápido.']],
  [['dictadora', 'Al impostor. Detectar mentiras es mi trabajo.'], ['jefe', 'Pues ya estamos todos perdidos.']],
  [['reina', 'A la escoba, que ahí barro yo. Como siempre.'], ['jefe', 'Lo dice con segundas.']],
  [['jefe', 'A la carrera de renos, que tengo brazo.'], ['reina', 'Tienes brazo para el mando, Jefe.']],
  [['player404', '¿Y si cada uno juega a lo suyo en su móvil?'], ['reina', 'En esta casa se juega en familia.'], ['player404', 'Era broma, era broma.']],
  [['dictadora', 'Que elija mamá, que es su noche.'], ['reina', 'Ay, qué detalle, hija.'], ['dictadora', 'Así luego no se queja.']],
  [['jefe', '¿Hay algún juego donde se pueda jugar sentado?'], ['player404', 'Todos, Jefe.'], ['jefe', 'Pues cualquiera.']],
  [['reina', '¿Cuál es el de los precios? Ese lo gano yo seguro.'], ['jefe', 'Claro, si eres la que hace la compra.'], ['reina', 'Por eso, cariño. Por eso.']]
]);
PIQ.sala = PIQ.sala.concat([
  [['player404', 'Ya me he unido. Esperando a los boomers.'], ['jefe', '¿A los qué?'], ['reina', 'Nos está llamando viejos, Jefe.']],
  [['jefe', 'Me pide un permiso. ¿Le doy?'], ['dictadora', 'Depende. ¿Qué permiso?'], ['jefe', 'No sé, pone cosas en inglés.']],
  [['reina', '¿Hace falta ponerse las gafas para esto?'], ['player404', 'Para el código sí, mamá.']],
  [['dictadora', 'Voy a comprobar la identidad de todos los jugadores.'], ['player404', 'Somos los de siempre.'], ['dictadora', 'Eso lo decido yo.']],
  [['jefe', 'Se me ha apagado el móvil.'], ['reina', '¿Lo has cargado?'], ['jefe', 'En septiembre.']],
  [['player404', '¿Alguien me pasa la contraseña del wifi?'], ['jefe', 'Está en el router.'], ['player404', '¿Y el router dónde está?'], ['reina', 'Detrás de la planta.']],
  [['reina', 'Esperad, que voy a por la manta.'], ['dictadora', 'Mamá, que la partida dura diez minutos.'], ['reina', 'Por eso, no me voy a quedar fría.']],
  [['dictadora', 'Os doy un minuto para uniros. Luego empiezo yo sola.'], ['player404', 'Y ganas sola.'], ['dictadora', 'Exacto.']],
  [['jefe', 'Yo me pido el personaje del Jefe.'], ['player404', 'Eres el Jefe, Jefe.'], ['jefe', 'Por si acaso.']],
  [['reina', 'Qué bonito vernos a todos en la tele.'], ['player404', 'Salgo raro.'], ['dictadora', 'Sales como eres.']]
]);
['jefe', 'reina', 'dictadora', 'player404'].forEach(function (de) {
  var mas = {
    jefe: { reina: ['Reina, que esto no es la cola de la carnicería. Juega.', 'Reina, mujer, decide algo, que me hago viejo.', 'Reina, ¿estás pensando o rezando?'],
      dictadora: ['Dictadora, que no hace falta pedir una orden judicial. Juega.', 'Dictadora, ¿estás esperando refuerzos o qué?', 'Hija, que te toca, que no es un interrogatorio.'],
      player404: ['Player, ¿te has quedado congelado como tus juegos?', 'Player, que te toca. Sí, a ti, el de los cascos.', 'Player, que esto no se guarda solo.'] },
    reina: { jefe: ['Jefe, que te toca. Deja de mirar la tele.', 'Jefe, ¿quieres que te lo haga yo, como todo?', 'Cariño, que te estamos esperando. Todos.'],
      dictadora: ['Hija, juega ya, que pareces tu padre.', 'Dictadora, que esto no es una oposición, cielo.', 'Dictadora, que te toca. No me pongas esa cara.'],
      player404: ['Player, si no juegas ya, mañana no hay wifi.', 'Hijo, que te toca. ¿Quieres un bocadillo mientras?', 'Player, que te toca. Suelta el móvil… el otro móvil.'] },
    dictadora: { jefe: ['Jefe, le comunico que está usted bloqueando la partida.', 'Jefe, a la de tres le pongo la multa. Una…', 'Jefe, ¿necesita asistencia? Porque no se mueve.'],
      reina: ['Mamá, que la partida no espera como la cena.', 'Reina, le recuerdo que tiene usted un turno pendiente.', 'Mamá, deja de hablar y juega.'],
      player404: ['Player, eso es obstrucción a la partida. Delito grave.', 'Player, ¿te despierto con la sirena?', 'Player, juega ya o te requiso la consola.'] },
    player404: { jefe: ['Jefe, ¿te has quedado en pantalla de carga?', 'Jefe, que el botón es el de la pantalla, no el de la tele.', 'Jefe, a este ritmo acabamos en Reyes.'],
      reina: ['Mamá, que te toca. No hace falta consultarlo con la abuela.', 'Reina, que esto no es elegir melón en el mercado.', 'Mamá, juega ya, que se me acaba la batería.'],
      dictadora: ['Dictadora, ¿estás pidiendo permiso a la comisaría?', 'Dictadora, que te toca. Esto no es un control de carretera.', 'Dictadora, más lenta que un trámite. Juega.'] }
  }[de];
  for (var a in mas) PIQ.lento[de][a] = PIQ.lento[de][a].concat(mas[a]);
});
PIQ.excusa.jefe = PIQ.excusa.jefe.concat(['¡Que no me agobiéis, que así no pienso!', 'Estaba leyendo la letra pequeña.', 'Un momento, que se me ha bloqueado el dedo.', 'Ya voy. Es que el móvil este va a pedales.']);
PIQ.excusa.reina = PIQ.excusa.reina.concat(['Perdón, perdón, que estaba contestando a la tía.', 'Ya voy, cariño, que se me había ido el santo al cielo.', '¡Ya está! No me metáis prisa, que me lío.', 'Es que estaba pensando qué hay de cena mañana.']);
PIQ.excusa.dictadora = PIQ.excusa.dictadora.concat(['Una buena decisión requiere su tiempo.', 'Estaba redactando el informe de la jugada.', 'Silencio, que estoy calculando.', 'Ya voy. Y que no se repita el tono.']);
PIQ.excusa.player404 = PIQ.excusa.player404.concat(['Perdón, estaba en otra partida.', 'Ya voy, ya voy, que tenía el móvil al uno por ciento.', 'Es que me ha llegado una notificación importante.', 'Ya está. Estaba haciendo una captura para el grupo.']);
var MAS_REAC = {
  malo: { jefe: ['¡Eso! ¡Para que aprendas!', 'Esto me lo apunto para la cena.', 'Qué pena más grande. Qué alegría, digo.', 'Así se escribe la historia. Mal, pero se escribe.'],
    reina: ['Uy, uy, uy… qué disgusto. Para ti.', 'Bueno, hijo, otra vez será. O no.', 'Eso es por no comerte la verdura.', 'Ay, qué penita… qué penita más graciosa.'],
    dictadora: ['Caso cerrado. Culpable.', 'Lo vi venir desde la comisaría.', 'Eso queda en tu expediente.', 'Daño colateral. Me da igual.'],
    player404: ['Eso ha sido un speedrun al fracaso.', 'Game over, colega.', 'Le ha caído un nerf de los gordos.', 'Eso lo subo a internet.'] },
  bueno: { jefe: ['Bah, suerte de principiante.', 'Eso lo hago yo con los ojos cerrados.', 'Ya, ya… disfruta, que luego llego yo.', 'Pues yo también lo habría hecho.'],
    reina: ['Muy bien, cariño. Pero no te lo creas mucho.', 'Ole, ole. Ahora a fregar con esa energía.', 'Qué suerte… igualita que tu padre.', 'Bueno, bueno, que no se diga que no lo celebro.'],
    dictadora: ['Voy a pedir una revisión del vídeo.', 'Te estoy vigilando. Muy de cerca.', 'Eso no ha sido suerte. Ha sido delito.', 'Apuntado. Para la próxima auditoría.'],
    player404: ['Eso es RNG puro.', 'Reportado por hacks.', 'Vale, eso ha sido bastante pro. Pero me fastidia.', 'Qué rota está esa suerte, de verdad.'] },
  adelanta: { jefe: ['¡Respeta a tus mayores, hombre!', 'Me adelantan como a un domingo en la autovía.'],
    reina: ['Pues muy bonito. Ya verás mañana el desayuno.', 'A tu madre no se la adelanta, que lo sepas.'],
    dictadora: ['Exceso de velocidad. Lo dejo anotado.', 'Ni un adelantamiento más sin intermitente.'],
    player404: ['Me están haciendo un speedrun encima.', 'Eso es spawn kill, no vale.'] }
};
for (var ev in MAS_REAC) for (var q in MAS_REAC[ev]) PIQ.reaccion[ev][q] = PIQ.reaccion[ev][q].concat(MAS_REAC[ev][q]);
PIQ.invitado.jefe = PIQ.invitado.jefe.concat(['Tú siéntate donde quieras… menos en mi sitio del sofá.', 'Bienvenido. Si ganas, no vuelves a venir.']);
PIQ.invitado.reina = PIQ.invitado.reina.concat(['Qué alegría tenerte aquí. ¿Te pongo un platito de algo?', 'Tú juega tranquilo, que aquí somos muy buena gente. Casi siempre.']);
PIQ.invitado.dictadora = PIQ.invitado.dictadora.concat(['Te he buscado en la base de datos. Estás limpio. De momento.', 'Bienvenido. Aquí las trampas se pagan caras.']);
PIQ.invitado.player404 = PIQ.invitado.player404.concat(['Nuevo jugador en la partida. Que empiece el tutorial.', 'Te aviso: aquí el Jefe hace trampas sin saberlo.']);
PIQ.lentoInv.jefe = PIQ.lentoInv.jefe.concat(['Venga, que aquí no cobramos por hora.']);
PIQ.lentoInv.reina = PIQ.lentoInv.reina.concat(['Cielo, juega cuando quieras… pero que sea ya.']);
PIQ.lentoInv.dictadora = PIQ.lentoInv.dictadora.concat(['Último aviso para el invitado. Juegue.']);
PIQ.lentoInv.player404 = PIQ.lentoInv.player404.concat(['Que te toca, que tienes más lag que el Jefe.']);

/* ---------- JUANJO, EL CUÑADO (hermano de la Reina, recién divorciado) ----------
   Humor negro, trolas y vino. Las pullas del divorcio y del vino se las hace sobre todo él mismo. */
PIQ.dialogos = PIQ.dialogos.concat([
  [['juanjo', 'El divorcio ha sido de mutuo acuerdo.'], ['reina', '¿Ah, sí?'], ['juanjo', 'Sí. Ella y su abogado estaban de acuerdo.']],
  [['juanjo', 'Al final nos hemos repartido la casa.'], ['jefe', '¿A medias?'], ['juanjo', 'Ella se quedó con la de dentro y yo con la de fuera.']],
  [['juanjo', 'Lo bueno de divorciarse es que duermes en diagonal.'], ['player404', 'Yo duermo así desde siempre.'], ['juanjo', 'Lo tuyo es peor, sobrino.']],
  [['juanjo', 'Le pedí a mi ex que me devolviera los mejores años de mi vida.'], ['reina', '¿Y qué te dijo?'], ['juanjo', 'Que me quedara con el cambio.']],
  [['juanjo', 'Yo bebo solo en ocasiones especiales.'], ['dictadora', '¿Hoy qué se celebra?'], ['juanjo', 'Que es martes.'], ['player404', 'Hoy no es martes.'], ['juanjo', 'Pues más a mi favor.']],
  [['juanjo', 'El médico me ha dicho que deje el vino.'], ['reina', '¿Y qué has hecho?'], ['juanjo', 'Dejarlo. En la mesa, donde lo alcance.']],
  [['juanjo', 'El médico me quitó el alcohol, el tabaco y la sal.'], ['jefe', '¿Y ahora qué tal?'], ['juanjo', 'Mejor. He cambiado de médico.']],
  [['dictadora', 'Tío Juanjo, ¿cuántas copas llevas?'], ['juanjo', 'Dos.'], ['dictadora', 'Llevas cinco.'], ['juanjo', 'Entonces ya no sé contar. Será la sexta.']],
  [['dictadora', 'Tío, las llaves del coche. Encima de la mesa.'], ['juanjo', 'Sobrina, si el coche se lo quedó ella.'], ['dictadora', 'Mejor para el tráfico.']],
  [['juanjo', 'A mi entierro no quiero que venga nadie llorando.'], ['jefe', 'Tranquilo, cuñado.'], ['juanjo', '¿Tranquilo por qué?'], ['jefe', 'Por nada, por nada.']],
  [['juanjo', 'Yo cuando me muera quiero que me incineren.'], ['reina', '¡Ay, Juanjo, que es Navidad!'], ['juanjo', 'Con el alcohol que llevo, os ahorráis el gas.']],
  [['juanjo', 'Fui a un velatorio la semana pasada. Muy bien.'], ['reina', '¿Cómo que muy bien?'], ['juanjo', 'Hombre, el protagonista, regular. Pero el catering, de diez.']],
  [['juanjo', 'Mi abuelo murió en paz, dormido.'], ['player404', 'Qué bonito, tío.'], ['juanjo', 'Los que gritaban eran los del autobús que conducía.']],
  [['juanjo', 'Jefe, a tu edad yo no compraría turrón duro.'], ['jefe', '¿Por los dientes?'], ['juanjo', 'Por la fecha de caducidad. La tuya.']],
  [['juanjo', 'Cuñado, qué buena cara tienes.'], ['jefe', 'Gracias, Juanjo.'], ['juanjo', 'Le pega mucho al marco. Digo, a la foto.'], ['reina', '¡Juanjo!']],
  [['juanjo', 'Cuñado, ¿tú has hecho testamento?'], ['jefe', '¡Si estoy como un toro!'], ['juanjo', 'Ya, ya. Como los de las cinco de la tarde.']],
  [['juanjo', 'Yo de pequeño era adoptado.'], ['reina', 'Eso te lo dije yo para que lloraras.'], ['juanjo', '¿Y tardas cincuenta años en aclararlo?']],
  [['juanjo', 'A mí me quiso fichar el Real Madrid.'], ['jefe', 'Para limpiar el autobús.'], ['juanjo', 'Por algo se empieza, cuñado.']],
  [['juanjo', 'Yo estuve a punto de ir a la Luna.'], ['player404', '¿Y qué pasó, tío?'], ['juanjo', 'Que no había bar.']],
  [['juanjo', 'Este vino lo conozco yo. Es de una cosecha especial.'], ['reina', 'Es el de dos euros, Juanjo.'], ['juanjo', 'Especialmente barata.']],
  [['juanjo', 'Este jamón te lo conseguía yo a mitad de precio.'], ['jefe', 'El último que conseguiste ladraba.'], ['juanjo', 'Pero salió tierno.'], ['reina', '¡Juanjo, por Dios!']],
  [['juanjo', 'Player, ¿tú tienes novia?'], ['player404', 'No, tío.'], ['juanjo', 'Bien. Ahorra. Un abogado sale por un ojo de la cara.']],
  [['juanjo', 'Sobrino, yo de informática sé un montón.'], ['player404', 'Tío, me llamaste porque se te había roto internet.'], ['juanjo', 'Y se había roto.'], ['player404', 'Era la tostadora.']],
  [['juanjo', 'Sobrina, cuéntame un caso de los gordos.'], ['dictadora', 'Uno que decía que era ministro para no pagar una multa.'], ['juanjo', 'Colaba, ¿eh? Casi colaba.']],
  [['dictadora', 'Tío, ¿tienes antecedentes?'], ['juanjo', 'Uno. Treinta años de casado.'], ['dictadora', 'Eso no es un delito.'], ['juanjo', 'Pues me cayó condena.']],
  [['juanjo', 'Me he apuntado a una aplicación de ligar.'], ['reina', '¿Y qué has puesto en la foto?'], ['juanjo', 'Una mía. De 1994.'], ['player404', 'Eso es una estafa, tío.']],
  [['juanjo', 'He puesto en el perfil que soy cirujano.'], ['reina', '¡Pero si no lo eres!'], ['juanjo', 'Corto el jamón que es un primor. Es casi lo mismo.']],
  [['juanjo', 'Este año mi piso de soltero está precioso.'], ['reina', '¿Has comprado muebles?'], ['juanjo', 'Una silla. Y si vienes, la tuya la traes tú.']],
  [['juanjo', 'Hermana, ¿me puedo quedar a dormir?'], ['reina', 'Claro, unos días.'], ['jefe', 'Eso dijo en octubre.']],
  [['jefe', 'Juanjo, ¿tú no te ibas ya?'], ['juanjo', 'La última y me voy.'], ['jefe', 'Llevas diciendo eso desde Nochevieja.'], ['juanjo', 'De 2019.']],
  [['juanjo', 'Cuñado, eso no se hace así.'], ['jefe', '¿Tú lo has hecho alguna vez?'], ['juanjo', 'No. Pero he visto un vídeo.']],
  [['juanjo', 'El belén está mal puesto.'], ['reina', '¿Tú qué sabrás de belenes?'], ['juanjo', 'Yo sé de familias que duermen en una cuadra. He visto mi piso.']],
  [['juanjo', 'San José sí que era un santo.'], ['reina', 'Ay, qué bonito, Juanjo.'], ['juanjo', 'A mí me vienen con lo de la paloma y llamo al abogado.']],
  [['juanjo', 'Pobre pavo. Ayer tan tranquilo y hoy aquí, rodeado de familia.'], ['player404', 'Tío, como todos.'], ['juanjo', 'Pero a él ya no le duele.']],
  [['juanjo', 'Los Reyes me trajeron carbón un año.'], ['player404', '¿Te portaste mal?'], ['juanjo', 'No, no. Hice una barbacoa y triunfé.']],
  [['juanjo', 'Este año ya he hecho la lista de propósitos.'], ['reina', '¿Dejar de beber?'], ['juanjo', 'Dejar de hacer listas.']],
  [['juanjo', 'He dejado de beber tres veces este año.'], ['dictadora', '¿Tres?'], ['juanjo', 'Y las tres se me ha pasado durmiendo.']],
  [['juanjo', 'El agua es muy peligrosa. Mira el Titanic.'], ['player404', 'Eso fue un iceberg, tío.'], ['juanjo', 'Hielo. Y sin whisky. Una tragedia.']],
  [['juanjo', 'A mí la comida de mi hermana me recuerda a la de mi madre.'], ['reina', 'Ay, qué bonito.'], ['juanjo', 'También salíamos de urgencias. Que no, tonta, que está de muerte.']],
  [['juanjo', 'Yo soy muy familiar. Doy la vida por vosotros.'], ['dictadora', 'Tío, me debes cincuenta euros.'], ['juanjo', 'He dicho la vida. El dinero es otra cosa.']],
  [['jefe', 'Juanjo, ¿y mi taladro?'], ['juanjo', '¿Qué taladro?'], ['jefe', 'El que te dejé hace seis años.'], ['juanjo', 'Ese se lo quedó ella. Reclámale a su abogado.']],
  [['juanjo', 'Cuñado, tú y yo somos como hermanos.'], ['jefe', 'Ya.'], ['juanjo', '¿Me avalas un piso?'], ['jefe', 'Y como hermanos vamos a acabar. Sin hablarnos.']],
  [['juanjo', 'Lo mío con las mentiras es cosa del pasado.'], ['reina', '¿De verdad?'], ['juanjo', 'No.']],
  [['juanjo', 'Este chiste se lo conté a un señor en el hospital y se murió de risa.'], ['player404', '¿En serio?'], ['juanjo', 'Bueno, de risa… la familia no lo vio tan claro.']],
  [['juanjo', '¿Sabéis qué tienen en común mi matrimonio y el turrón duro?'], ['reina', 'Sorpréndeme.'], ['juanjo', 'Que empieza dulce y acabas perdiendo un diente.']],
  [['reina', 'Juanjo, tú lo que necesitas es una buena mujer.'], ['juanjo', 'Tuve una.'], ['reina', '¿Y qué pasó?'], ['juanjo', 'Que ella necesitaba un buen hombre.']],
  [['juanjo', 'Un brindis por los que ya no están.'], ['reina', 'Ay, sí…'], ['juanjo', 'Mi coche, mi casa y mi perro.'], ['jefe', 'Salud, cuñado.']],
  [['reina', 'Juanjo, me alegro de que estés aquí esta noche.'], ['juanjo', 'Y yo, hermana. No tenía otro sitio.'], ['reina', 'Ni falta que te hace.'], ['juanjo', 'Calla, que se me agua el vino.']]
]);
PIQ.juego = PIQ.juego.concat([
  [['juanjo', 'Yo a esto fui campeón de España.'], ['dictadora', '¿De qué año?'], ['juanjo', 'De uno que no sale en internet.']],
  [['juanjo', 'Voy a ganar, que ya me toca una buena.'], ['player404', 'Estadísticamente no funciona así, tío.'], ['juanjo', 'Eso le dije yo al juez.']],
  [['juanjo', '¿Jugamos con dinero?'], ['reina', 'Juanjo, tú no tienes dinero.'], ['juanjo', 'Por eso, no tengo nada que perder.']],
  [['juanjo', 'No estoy perdiendo. Estoy dando emoción.'], ['jefe', 'Eso decías del matrimonio.']],
  [['dictadora', 'Tío, estás haciendo trampas.'], ['juanjo', 'Yo no. Es el vino, que piensa por su cuenta.']],
  [['juanjo', 'Si pierdo esta, me voy de casa.'], ['player404', 'Tío, si ya te han echado.'], ['juanjo', 'Pues eso que llevo adelantado.']],
  [['juanjo', 'Cuñado, date prisa, que a tu edad no se compra ni fruta verde.'], ['jefe', 'Ya hablaremos en tu entierro, Juanjo.']],
  [['juanjo', '¿Cuánto queda?'], ['player404', 'Poco, tío.'], ['juanjo', 'Digo de vino.']],
  [['reina', 'Juanjo, ¿tú te has enterado de las reglas?'], ['juanjo', 'Perfectamente.'], ['reina', '¿Y a qué jugamos?'], ['juanjo', 'Esa pregunta es trampa.']],
  [['juanjo', 'Esto me recuerda al juicio.'], ['dictadora', '¿Por la tensión?'], ['juanjo', 'Porque todos sonreís y yo voy perdiendo.']],
  [['jefe', 'Juanjo, te toca.'], ['juanjo', '¿La lotería?'], ['jefe', 'No, fregar.'], ['juanjo', 'Uy, qué mal me ha sentado algo.']],
  [['juanjo', 'Os juro que esta vez digo la verdad.'], ['player404', 'Error. Archivo no encontrado.']]
]);
PIQ.menu = PIQ.menu.concat([
  [['juanjo', '¿Al mentiroso? Ahí soy profesional.'], ['reina', 'Eso sí que es verdad.'], ['juanjo', 'La única de hoy.']],
  [['juanjo', 'Yo juego a lo que sea, mientras tenga una mano libre.'], ['dictadora', '¿Para qué?'], ['juanjo', 'Para la copa, sobrina.']],
  [['juanjo', 'Al blackjack, que me queda un riñón por apostar.'], ['reina', '¡Juanjo!'], ['juanjo', 'El otro se lo quedó el abogado.']],
  [['juanjo', 'Este juego lo inventé yo.'], ['player404', 'Lo he programado yo, tío.'], ['juanjo', 'Con mi idea. Que conste.']],
  [['jefe', 'Elegid algo que Juanjo no sepa.'], ['juanjo', 'Imposible. Yo sé de todo.'], ['dictadora', 'Pues algo de estar callado.']],
  [['juanjo', 'A los precios no, que ya sé lo que vale todo.'], ['player404', '¿Por qué, tío?'], ['juanjo', 'Porque lo he tenido que comprar dos veces.']]
]);
PIQ.sala = PIQ.sala.concat([
  [['juanjo', 'He escaneado el código y me sale la carta de vinos.'], ['player404', 'Tío, ese es el de la botella.']],
  [['juanjo', 'Ya estoy dentro.'], ['dictadora', 'Aquí no sale, tío.'], ['juanjo', 'Digo del bar.']],
  [['juanjo', '¿Hay que poner el nombre de verdad?'], ['dictadora', '¿Tienes varios?'], ['juanjo', 'Tengo prisa, sobrina, otra pregunta.']],
  [['juanjo', 'Empezad sin mí, que voy a por hielo.'], ['reina', 'El hielo está aquí.'], ['juanjo', 'Pues a por lo que va encima.']],
  [['juanjo', 'Con este móvil no puedo, que es de segunda mano.'], ['jefe', '¿De quién era?'], ['juanjo', 'Aún no lo sabe.'], ['dictadora', 'Te he oído, tío.']],
  [['reina', 'Juanjo, ¿estás ya?'], ['juanjo', 'Estoy llegando.'], ['reina', 'Estás sentado a mi lado.'], ['juanjo', 'La costumbre, hermana.']]
]);
PIQ.lento.juanjo = {
  jefe: ['Cuñado, ¿juegas o llamamos a la funeraria?', 'Jefe, a este paso heredan antes de que tires.', 'Cuñado, parpadea si sigues con nosotros.', 'Jefe, he visto divorcios más rápidos. El mío, no.'],
  reina: ['Hermana, que se me calienta el vino.', 'Reina, juega, que mamá ya nos habría dado con la zapatilla.', 'Hermanita, a este paso me vuelvo a casar.', 'Reina, eso te lo decido yo más barato.'],
  dictadora: ['Sobrina, y luego dices que el lento conduciendo soy yo.', 'Dictadora, juega, que esto prescribe.', 'Agente, su turno. Y sin sirena, que me pongo nervioso.', 'Sobrina, así no me extraña que se os escapen.'],
  player404: ['Sobrino, que se me acaba la botella y no has tirado.', 'Player, ¿te has muerto? Porque me pido tu cuarto.', 'Sobrino, para ser informático vas a pedales.', 'Player, juega, que me quedan pocas Navidades. Y a tu padre, menos.']
};
PIQ.lento.jefe.juanjo = ['Juanjo, suelta la copa y juega.', 'Cuñado, que esto no es la barra del bar.', 'Juanjo, para opinar eres más rápido.', 'Juanjo, te toca. Y no, no hace falta que lo expliques.'];
PIQ.lento.reina.juanjo = ['Juanjo, hermano, que te toca. ¿Me oyes?', 'Juanjo, come algo y juega, que estás muy blanco.', 'Hermano, deja de contar batallitas, que es tu turno.', 'Juanjo, de pequeño ya eras así. Juega.'];
PIQ.lento.dictadora.juanjo = ['Tío Juanjo, ¿reflejos lentos? Sople aquí.', 'Juanjo, última advertencia antes del calabozo.', 'Tío, que te toca. A ti. No, al de al lado no, a ti.', 'Tío, tienes derecho a un turno. Úsalo.'];
PIQ.lento.player404.juanjo = ['Tío, ¿estás cargando o te has bloqueado?', 'Tío Juanjo, tu ping es de tres copas.', 'Juanjo, que te toca. Es el botón que ves doble.', 'Tío, te doy a reiniciar, ¿eh?'];
PIQ.excusa.juanjo = ['Ya voy, que estaba rellenando.', 'Es que tengo que mirar el móvil con un ojo cerrado.', 'Perdón, me llamaba mi abogado. Mentira, no me llama nadie.', 'Tranquilos, que las prisas me llevaron al altar.', 'Estaba dejando ventaja, que me dais pena.', 'Ya, ya. Es que uno de los dos botones no existe.'];
PIQ.invitado.juanjo = ['Bienvenido. No tendrás un sofá libre, ¿verdad?', '¿Visita? Perfecto. Otro al que contarle lo del divorcio.', 'Siéntate a mi lado, que yo te explico quién cae mal a quién.', 'Yo también vine de visita. En octubre.'];
PIQ.lentoInv.juanjo = ['Venga, que he estado en velatorios con más ritmo.', 'Tú tranquilo, que yo relleno mientras.', 'Juega ya, que el muerto al hoyo y el vivo al bollo.'];
PIQ.reaccion.malo.juanjo = ['Ánimo. De peores juzgados he salido yo.', 'Uy, eso huele peor que mi nevera de soltero.', 'Que alguien llame al cura. Y al del vino.', 'No llores, hombre, que siempre hay alguien peor. Mírame a mí.', 'Qué entierro más bonito te ha quedado.', 'Te lo advertí. Mentira, no te advertí nada.', 'Eso se cura con dos copas. Todo se cura con dos copas.'];
PIQ.reaccion.bueno.juanjo = ['Eso lo hice yo en el noventa y dos, y con una mano.', 'Disfruta, que luego viene el abogado y se lo lleva.', 'Con esa suerte me casaba yo otra vez. Bueno, no.', 'Eso te lo enseñé yo. Que conste.', 'Mira qué contento. Igualito que yo en la boda, pobrecito.', '¡A eso hay que brindar! A lo que sea, pero a brindar.', 'Potra. Eso es potra, y no de las de montar.'];
PIQ.reaccion.adelanta.juanjo = ['Pasa, pasa. Ya me adelantó hasta mi abogado.', 'Me dejan atrás. Este año es costumbre.', 'Yo no voy el último. Voy cerrando el grupo.', 'Corre, corre, que el que corre llega antes al hoyo.'];

/* Su otro lado: relaciones públicas nato, se habla con todo el mundo y no conoce la vergüenza */
PIQ.dialogos = PIQ.dialogos.concat([
  [['juanjo', 'He bajado a por hielo y me han invitado a una boda.'], ['reina', '¿De quién?'], ['juanjo', 'Ni idea. Soy el padrino.']],
  [['juanjo', 'Me llevo bien con todo el barrio.'], ['jefe', 'Si no vives en este barrio.'], ['juanjo', 'Imagínate en el mío.']],
  [['juanjo', 'El vecino del quinto es un encanto.'], ['reina', 'Llevamos aquí veinte años y no sé ni cómo se llama.'], ['juanjo', 'Paco. Mañana comemos con él.'], ['jefe', '¿Cómo que comemos?']],
  [['player404', 'Tío, ¿a quién saludas?'], ['juanjo', 'A ese señor.'], ['player404', '¿Lo conoces?'], ['juanjo', 'Todavía no.']],
  [['juanjo', 'Yo la vergüenza la perdí de joven.'], ['reina', '¿Y no la buscaste?'], ['juanjo', '¿Para qué? Si iba más ligero.']],
  [['dictadora', 'Tío, ¿por qué te saluda toda la comisaría?'], ['juanjo', 'Porque tengo don de gentes.'], ['dictadora', 'Te saludan por tu número de expediente.']],
  [['juanjo', 'En el último entierro acabé haciendo la conga.'], ['reina', '¡Juanjo!'], ['juanjo', 'La empezó la viuda, que conste.']],
  [['juanjo', 'Me colé en una boda y di el discurso.'], ['player404', '¿Y no te echaron?'], ['juanjo', 'Lloraron todos. El novio, el que más.']],
  [['juanjo', 'En el tanatorio reparto tarjetas.'], ['jefe', '¿Tarjetas de qué?'], ['juanjo', 'De contacto. La gente ahí está muy receptiva.']],
  [['reina', 'Juanjo, bájate de la silla.'], ['juanjo', 'Es que desde aquí se me oye mejor.'], ['reina', 'Se te oye desde Portugal.']],
  [['juanjo', 'Sobrino, tú lo que necesitas es salir y conocer gente.'], ['player404', 'Ya conozco gente. En línea.'], ['juanjo', 'Yo también. En la línea del autobús.']],
  [['juanjo', 'Player, ven, que te presento a una chica.'], ['player404', '¿Quién es?'], ['juanjo', 'No sé, está pasando por la calle.'], ['player404', '¡Tío, cierra la ventana!']],
  [['juanjo', 'Ayer canté en un karaoke.'], ['reina', '¡Qué bien!'], ['juanjo', 'Bueno, era una farmacia. Pero tenían micrófono.']],
  [['juanjo', 'Yo a los camareros los llamo a todos por su nombre.'], ['jefe', 'A todos los llamas «jefe».'], ['juanjo', 'Y todos contestan.']],
  [['juanjo', 'He hecho un grupo de WhatsApp con los de la cola del médico.'], ['reina', '¿Y qué tal?'], ['juanjo', 'Muy bien. Cada semana somos menos.']],
  [['dictadora', 'Tío, te has colado en la foto de otra familia.'], ['juanjo', 'Les faltaba alegría.'], ['dictadora', 'Era la foto de la esquela.']],
  [['juanjo', 'Yo ligo en cualquier sitio.'], ['reina', 'Pero si llevas meses solo.'], ['juanjo', 'Ligar, ligo. Lo que no hago es convencer.']],
  [['juanjo', 'El juez de mi divorcio es un tío majísimo.'], ['jefe', '¿Te dio la razón?'], ['juanjo', 'No, pero hemos quedado para el pádel.']],
  [['juanjo', 'Mañana vienen unos amigos míos a comer.'], ['reina', '¿Cuántos?'], ['juanjo', 'Dieciséis. Son del autobús de esta mañana.'], ['reina', '¡Juanjo!']],
  [['jefe', 'Juanjo, contigo no se puede ir a ningún sitio.'], ['juanjo', '¿Por la vergüenza?'], ['jefe', 'Porque tardamos una hora en cruzar la calle.']],
  [['juanjo', 'Le he dado dos besos al repartidor.'], ['reina', '¿Por qué?'], ['juanjo', 'Venía con cara de necesitarlos. Ahora se llama Kevin y cena con nosotros.']],
  [['juanjo', 'Esta familia sin mí sería un velatorio.'], ['dictadora', 'Tú has animado velatorios, tío.'], ['juanjo', 'Tres este año. Me llaman ya ellos.']]
]);
PIQ.juego = PIQ.juego.concat([
  [['juanjo', '¡Venga esas palmas, familia, que esto parece una notaría!'], ['jefe', 'Juanjo, siéntate, que tapas la tele.']],
  [['juanjo', 'Si gano, salgo al balcón a decirlo.'], ['reina', 'Ni se te ocurra.'], ['juanjo', 'Y si pierdo, también.']],
  [['juanjo', 'Estoy retransmitiendo la partida a los vecinos.'], ['player404', '¿Por internet?'], ['juanjo', 'Por el patio de luces.']],
  [['dictadora', 'Tío, baja la voz.'], ['juanjo', 'Es mi voz de confesionario.'], ['reina', 'El cura también se quejaba.']],
  [['juanjo', 'Yo cuando pierdo invito a todos.'], ['jefe', '¿A qué?'], ['juanjo', 'A tu nevera, cuñado.']]
]);
PIQ.menu = PIQ.menu.concat([
  [['juanjo', '¡Buenas noches, familia! ¿Cómo está el público?'], ['dictadora', 'Tío, somos cinco.'], ['juanjo', '¡Lleno absoluto!']],
  [['juanjo', 'Pasad, pasad, que hoy la primera copa la pone la casa.'], ['jefe', 'La casa es mía, Juanjo.'], ['juanjo', '¡Un aplauso para el dueño!']],
  [['juanjo', '¿Subo a los vecinos y hacemos equipos?'], ['reina', '¡Que no, Juanjo!'], ['juanjo', 'Tarde. Paco ya viene.']]
]);
PIQ.sala = PIQ.sala.concat([
  [['juanjo', '¡Vais todos en lista! Decid que venís de mi parte.'], ['player404', 'Tío, esto no es una discoteca.'], ['juanjo', 'Con esa actitud, no entras.']],
  [['juanjo', 'He pasado el código por el grupo del gimnasio.'], ['dictadora', '¿Tú vas al gimnasio?'], ['juanjo', 'Al bar del gimnasio. Gente estupenda.']]
]);
PIQ.invitado.juanjo = PIQ.invitado.juanjo.concat(['¡Hombre, mi mejor amigo! ¿Cómo te llamabas?', '¡Dos besos! Y otros dos, que estamos en Navidad.', 'Tú ya eres de la familia. Friegas después del postre.', 'Dame tu teléfono, que el verano que viene me quedo en tu casa.']);
PIQ.reaccion.malo.juanjo = PIQ.reaccion.malo.juanjo.concat(['¡Un aplauso para el caído! Más fuerte, que no lo oye.', 'Pasa la vergüenza conmigo, que yo no la uso.']);
PIQ.reaccion.bueno.juanjo = PIQ.reaccion.bueno.juanjo.concat(['¡Ese es amigo mío! ¡Lo he descubierto yo!', '¡Oe, oe, oe! Venga, cantad, no me dejéis solo.']);

/* ---------- EQUILIBRIO: todos hablan con todos, y no siempre empieza Juanjo ----------
   Para ver el reparto: node herramientas/contar-piques.js */
PIQ.dialogos = PIQ.dialogos.concat([
  [['jefe', 'Juanjo, ¿quién es el señor del salón?'], ['juanjo', 'Paco, el del quinto.'], ['jefe', '¿Y por qué lleva mi bata?']],
  [['jefe', 'Dictadora, detén a tu tío.'], ['dictadora', '¿Por qué delito?'], ['jefe', 'Me ha quitado el mando.'], ['juanjo', 'Te he puesto el fútbol, cuñado. De nada.']],
  [['jefe', 'Player, ¿tu tío sabe mandar fotos?'], ['player404', 'Demasiado bien.'], ['jefe', 'Ha mandado una de mi siesta al grupo del gimnasio.'], ['juanjo', 'Y llevas cuarenta corazones.']],
  [['jefe', 'Cuñado, ¿tú has trabajado alguna vez?'], ['juanjo', 'Claro. En muchos sitios.'], ['dictadora', 'Consta una mañana, en 2004.']],
  [['jefe', 'Yo a la edad de Player ya tenía bigote.'], ['player404', 'Y yo tengo wifi.'], ['juanjo', 'Quédate con el wifi, sobrino. El bigote no ayuda.']],
  [['jefe', 'Dictadora, ¿quién manda en esta casa?'], ['dictadora', 'Yo.'], ['jefe', 'Era por confirmar.']],
  [['jefe', 'Hija, hoy he aparcado perfecto.'], ['dictadora', 'Has ocupado dos plazas.'], ['juanjo', 'Por si viene una visita. Bien visto, cuñado.']],
  [['jefe', 'Juanjo, eres el hermano que nunca tuve.'], ['juanjo', 'Cuñado, que me emociono.'], ['jefe', 'Y qué tranquilo vivía.']],
  [['jefe', 'Player, ¿cuánto dura esa partida?'], ['player404', 'Cinco minutos.'], ['dictadora', 'Cinco minutos de Player son dos horas. Está medido.']],
  [['jefe', '¿Quién ha bajado la calefacción?'], ['dictadora', 'Yo. Por orden mía.'], ['juanjo', 'Pues yo tengo frío.'], ['jefe', 'Tú tienes un hielo en la mano, Juanjo.']],
  [['jefe', 'Cuñado, ¿de verdad conoces a todo el mundo?'], ['juanjo', 'Ponme a prueba.'], ['player404', 'Al técnico del router.'], ['juanjo', 'Manolo. Viene mañana a comer.']],
  [['dictadora', 'Tío Juanjo, nombre y apellidos.'], ['juanjo', '¿Los de hoy?'], ['dictadora', 'Empezamos mal.']],
  [['dictadora', 'Tío, ¿qué llevas en el bolsillo?'], ['juanjo', 'Nada.'], ['dictadora', 'Asoma una pata de jamón.'], ['juanjo', 'Es de compañía.']],
  [['dictadora', 'Player, tu habitación es zona catastrófica.'], ['player404', 'Está todo bajo control.'], ['juanjo', 'Sobrina, yo he entrado. Aquello tiene ecosistema propio.']],
  [['dictadora', 'Jefe, el cinturón.'], ['jefe', 'Si estoy en el sofá.'], ['dictadora', 'La seguridad no descansa.']],
  [['dictadora', 'Hay una denuncia por ruido.'], ['juanjo', '¿De quién?'], ['dictadora', 'De toda la calle.'], ['juanjo', '¿De toda? Entonces ha sido un éxito.']],
  [['dictadora', 'Mamá, el tío ha invitado a mi sargento a cenar.'], ['reina', '¿Y come de todo?'], ['dictadora', '¡Mamá!'], ['juanjo', 'Majísimo. Ya le he contado lo de tu disfraz de oveja.']],
  [['dictadora', 'Tío, ¿por qué llevas una foto mía en la cartera?'], ['juanjo', 'Por si me paran.'], ['dictadora', 'Eso es tráfico de influencias.'], ['juanjo', 'Eso es orgullo de tío.']],
  [['dictadora', 'Player, ¿quién ha cogido mi gorra?'], ['player404', 'Ha sido el tío.'], ['juanjo', 'He dirigido el tráfico un ratito. Han aplaudido.']],
  [['dictadora', 'Convoco consejo de familia.'], ['reina', '¿Qué pasa ahora?'], ['dictadora', 'Falta una croqueta.'], ['jefe', 'Yo no declaro sin mi abogado.']],
  [['dictadora', 'Mamá, siéntate.'], ['reina', 'Ahora voy.'], ['dictadora', 'Es una orden.'], ['reina', 'Y esto es una zapatilla.']],
  [['dictadora', 'Tío, sople aquí.'], ['juanjo', '¿Es tu cumpleaños?'], ['dictadora', 'Es un control.'], ['player404', 'Ha empañado la tele desde aquí.']],
  [['dictadora', 'Tío, mentir a la autoridad es delito.'], ['juanjo', '¿Y mentir a la familia?'], ['dictadora', 'Eso es Navidad.']],
  [['player404', 'Tío, ¿cuál es tu contraseña?'], ['juanjo', 'Uno, dos, tres, cuatro.'], ['player404', 'Eso no es nada seguro.'], ['juanjo', 'Por eso la digo en alto, para acordarme.']],
  [['player404', 'Tío, tienes un contacto que se llama «Señor del ascensor».'], ['juanjo', 'Gran persona.'], ['player404', '¿Y «Señor del ascensor dos»?'], ['juanjo', 'Su cuñado. Un pesado.']],
  [['player404', 'Dictadora, el tío te ha buscado novio.'], ['dictadora', '¿¡Cómo!?'], ['juanjo', 'Fontanero, buena planta y con furgoneta.'], ['dictadora', 'Queda usted detenido.']],
  [['player404', 'Mamá, el tío está haciendo un directo con mi cuenta.'], ['reina', '¿Y eso es malo?'], ['player404', 'Tiene más público que yo.']],
  [['player404', 'Jefe, le he puesto un temporizador a la tele.'], ['jefe', '¿Para qué?'], ['player404', 'Para ver si notas cuándo se apaga.'], ['jefe', '¿Se ha apagado?']],
  [['player404', 'Tío, me has avergonzado delante de mis amigos.'], ['juanjo', '¿Yo? ¿Por qué?'], ['player404', 'Porque les has cantado.'], ['juanjo', 'Y me han pedido otra. Ahí lo dejo.']],
  [['player404', 'Mamá, ¿de pequeño yo era mono?'], ['reina', 'Precioso.'], ['dictadora', 'Llorabas cuando se iba internet.'], ['player404', 'Y lo sigo haciendo.']],
  [['player404', 'Dictadora, voy a hackearte la libreta.'], ['dictadora', 'Es de papel.'], ['player404', 'Vaya nivel de seguridad.']],
  [['player404', 'Jefe, el tío dice que te gana al dominó.'], ['jefe', 'Ese no me gana ni con trampas.'], ['juanjo', 'Sin trampas, dirás. Con ellas, seguro.']],
  [['player404', 'Tío, eso que cuentas no sale en internet.'], ['juanjo', 'Porque lo viví antes de que hubiera internet.'], ['dictadora', 'Qué casualidad.']],
  [['player404', 'Mamá, ¿por qué duerme el tío en mi cuarto?'], ['reina', 'Porque es familia.'], ['player404', 'Es que ronca en varios idiomas.'], ['juanjo', 'He viajado mucho.']],
  [['reina', 'Juanjo, ¿a cuántos has invitado a cenar?'], ['juanjo', 'A pocos.'], ['reina', '¿Cuántos son pocos?'], ['dictadora', 'Hay cola en el portal, mamá.']],
  [['reina', 'Dictadora, hija, relaja esa cara.'], ['dictadora', 'Es mi cara de servicio.'], ['reina', 'Estás en zapatillas, cariño.']],
  [['reina', 'Player, baja la basura.'], ['player404', '¿Y por qué no baja el tío?'], ['reina', 'Porque tarda tres horas.'], ['juanjo', 'Es que en los contenedores hay muy buen ambiente.']],
  [['reina', '¿Quién ha fregado hoy?'], ['jefe', 'Yo he secado.'], ['juanjo', 'Yo he animado.'], ['reina', 'O sea, que he fregado yo.']],
  [['reina', 'Hija, no le pongas más multas a tu hermano.'], ['dictadora', 'Le he hecho un abono anual.'], ['player404', 'Con la quinta me regalan otra.']],
  [['reina', 'Juanjo, a ti de pequeño te perdí en la playa.'], ['juanjo', '¿Y cómo me encontraste?'], ['reina', 'Te trajeron entre doce. Ya tenías cuadrilla.']],
  [['reina', 'Player, ¿quieres croquetas?'], ['player404', '¿Cuántas quedan?'], ['reina', 'Dos.'], ['dictadora', 'Quedan requisadas.']],
  [['reina', 'Dictadora, acompaña a tu tío a casa.'], ['dictadora', '¿A cuál?'], ['juanjo', 'A la más cercana, sobrina. O sea, a esta.']]
]);
PIQ.juego = PIQ.juego.concat([
  [['jefe', 'Juanjo, deja de soplarme jugadas.'], ['juanjo', 'Es por ayudar.'], ['jefe', 'Es que soplas para los demás.']],
  [['dictadora', 'Tío, eso que has hecho no es legal.'], ['juanjo', 'En mi pueblo sí.'], ['dictadora', 'Tu pueblo es este.']],
  [['player404', 'Tío, llevas cinco minutos saludando.'], ['juanjo', 'Es mi calentamiento.'], ['jefe', 'Pues se nos enfría la partida.']],
  [['dictadora', 'Jefe, no te duermas, que vas ganando.'], ['jefe', '¿Voy ganando?'], ['player404', 'Ibas.']],
  [['player404', 'Dictadora, te estás poniendo roja.'], ['dictadora', 'Es la luz del árbol.'], ['juanjo', 'Sobrina, el árbol está apagado.']],
  [['reina', 'Juanjo, ¿tú con quién vas?'], ['juanjo', 'Con quien gane, hermana.'], ['player404', 'Eso es cambiarse de equipo.']],
  [['reina', 'Hija, deja ganar a tu hermano alguna vez.'], ['dictadora', 'Lo estudiaré.'], ['player404', 'Lleva veinte años estudiándolo.']],
  [['jefe', 'Dictadora, ¿cuál es el castigo por perder?'], ['dictadora', 'Fregar.'], ['jefe', '¿Y el premio por ganar?'], ['dictadora', 'Secar.']],
  [['player404', 'He visto trampas en directo.'], ['dictadora', '¿De quién?'], ['player404', 'Del tío.'], ['juanjo', 'Era un truco de magia, sobrino.']],
  [['jefe', 'Cuñado, para saber tanto, ganas poco.'], ['juanjo', 'Es que me da cosa humillaros.'], ['dictadora', 'Qué detalle, tío.']],
  [['dictadora', 'Tío, como vuelvas a cantar, te quedas sin turno.'], ['juanjo', '¿Y si canto bajito?'], ['reina', 'Tú no sabes bajito, Juanjo.']],
  [['reina', 'Player, ayuda a tu tío, que se ha perdido.'], ['player404', 'Tío, la partida es la de la pantalla.'], ['juanjo', '¿Y entonces a quién estaba saludando yo?']]
]);
PIQ.menu = PIQ.menu.concat([
  [['dictadora', 'Al que elija mal, lo multo.'], ['jefe', '¿Y cuál es el malo?'], ['dictadora', 'El que yo pierda.']],
  [['player404', 'Tío, elige tú.'], ['juanjo', 'Uno con público.'], ['player404', 'Aquí somos los que somos.'], ['juanjo', 'Abro la ventana y lo arreglo.']],
  [['jefe', 'Que no elija Juanjo, que la liamos.'], ['juanjo', '¿Cuándo la he liado yo?'], ['dictadora', 'El año pasado. Vino la patrulla.'], ['juanjo', 'Y se quedaron a cenar.']],
  [['reina', 'Player, pon uno que entienda tu padre.'], ['player404', 'Pues la tele apagada.'], ['jefe', 'Te he oído.']],
  [['dictadora', 'Tío, ¿a qué se te da bien jugar?'], ['juanjo', 'A todo.'], ['player404', '¿Y a qué ganas?'], ['juanjo', 'Eso ya es otra pregunta.']],
  [['reina', 'Dictadora, hija, ¿qué te apetece?'], ['dictadora', 'Ganar.'], ['reina', 'Digo de juego, cariño.']],
  [['player404', 'Mamá, quiero la revancha.'], ['reina', '¿Te has quedado con ganas de perder?'], ['juanjo', '¡Esa es mi hermana!']]
]);
PIQ.sala = PIQ.sala.concat([
  [['dictadora', 'Tío, deja de meter gente en la partida.'], ['juanjo', 'Son amigos.'], ['dictadora', '¿Cómo se llaman?'], ['juanjo', 'Dame un minuto y se lo pregunto.']],
  [['player404', 'Tío, eso que tienes es el mando del garaje.'], ['juanjo', 'Con razón se me abría la puerta y no el juego.']],
  [['jefe', 'Juanjo, ¿has entrado ya?'], ['juanjo', 'En muchos sitios, cuñado. En la partida, todavía no.']],
  [['reina', 'Jefe, ayuda a mi hermano con el móvil.'], ['jefe', '¿Yo?'], ['player404', 'Mamá, eso es sumar dos errores.']],
  [['dictadora', 'Jefe, le has dado al botón siete veces.'], ['jefe', 'Por si no se enteraba.'], ['dictadora', 'Se ha enterado hasta el vecino.']],
  [['jefe', 'Dictadora, no me sale el botón.'], ['dictadora', 'Donde pone jugar, Jefe.'], ['jefe', 'Ah. Qué escondido lo ponen.']],
  [['player404', 'Tío, ¿a quién llamas?'], ['juanjo', 'Al del código, para que me abra.'], ['player404', 'Es un QR, no un portero automático.']],
  [['reina', '¿Falta alguien?'], ['dictadora', 'Falta el tío.'], ['juanjo', 'Me estoy despidiendo del vecino.'], ['reina', 'Empezaste a las cinco, Juanjo.']],
  [['jefe', 'Reina, me pide una clave.'], ['reina', 'Cuatro letras, Jefe.'], ['player404', 'Las que salen en la tele. Gigantes.']],
  [['reina', 'Hija, ¿me has guardado sitio?'], ['dictadora', 'El mejor, mamá. Está acordonado.']]
]);
(function () {
  function mas(d, o) { for (var id in o) d[id] = d[id].concat(o[id]); }
  PIQ.lento.jefe.juanjo.push('Juanjo, deja de saludar y tira.');
  PIQ.lento.reina.juanjo.push('Juanjo, cuelga ya, que te toca. Luego le llamas.');
  PIQ.lento.dictadora.juanjo.push('Tío, circule. Está usted formando corrillo.');
  PIQ.lento.player404.juanjo.push('Tío, silencia el grupo del gimnasio y juega.');
  PIQ.lento.juanjo.jefe.push('Cuñado, el público se impacienta. Yo los entretengo, pero tira.');
  PIQ.lento.juanjo.reina.push('Hermana, que tengo a Paco en el rellano esperando el resultado.');
  PIQ.lento.juanjo.dictadora.push('Sobrina, alegría, que pareces una ventanilla un lunes.');
  PIQ.lento.juanjo.player404.push('Sobrino, en lo que tardas he hecho dos amigos.');
  mas(PIQ.reaccion.malo, {
    jefe: ['Eso en el fútbol es gol en propia puerta.', 'Tranquilo, que del suelo no se pasa.'],
    reina: ['Ay, cariño… ¿te pongo una tila?', 'Bueno, tú ya venías despeinado de casa.'],
    dictadora: ['Circulen, aquí no hay nada que ver. Bueno, sí.', 'Queda anotado como accidente leve. Muy gracioso, pero leve.'],
    player404: ['Eso ha sido un tutorial de lo que no hay que hacer.', 'Pulsa cualquier tecla para llorar.'] });
  mas(PIQ.reaccion.bueno, {
    jefe: ['Eso lo has aprendido de mí, no lo niegues.', 'Hasta un reloj parado acierta dos veces al día.'],
    reina: ['¡Mira qué bien! Lástima que no te salga así la tortilla.', 'Eso es que has cenado bien. O sea, gracias a mí.'],
    dictadora: ['Felicidades. Enséñame las manos.', 'Lo doy por válido. Con reservas.'],
    player404: ['Vale, ¿quién le ha pasado los trucos?', 'Eso no lo repites ni con partida guardada.'] });
  mas(PIQ.invitado, {
    jefe: ['Ponte cómodo. El mando de la tele, ni mirarlo.', 'Si te aburres, haz como que duermes. A mí me funciona.', '¿Eres del Atleti? Pues bienvenido. ¿No? Pues también, pero menos.', 'Aquí se cena a las diez y se discute desde las ocho.'],
    reina: ['Tú come, que en esta casa nadie se va con hambre. Es literal.', 'Te he preparado un táper. Sí, ya. Por si acaso.', 'Si te chillan, es cariño. Aquí nos queremos así.', '¿Tienes frío? Te traigo una manta. No era una pregunta.'],
    dictadora: ['La salida de emergencia es esa. La vas a necesitar.', 'Tranquilidad. Solo te he registrado el abrigo.', 'Tienes un aviso. Los demás van por el cuarto.', 'Aquí se respeta el turno, el sitio y a mí.'],
    player404: ['El wifi va bien si no respira nadie cerca del router.', 'Aviso: esta familia no tiene botón de silenciar.', 'Te he puesto en nivel fácil. Ya me lo agradecerás.', 'Si te haces amigo del tío Juanjo, ya no hay vuelta atrás.'] });
})();

var Piques = {
  ultimo: 0, bolsas: {},
  ok: function () { return true; },
  presentes: function () { return FAMILIA.map(function (p) { return p.id; }); },
  azar: function (l) { return l[Math.floor(Math.random() * l.length)]; },
  /* Saca un diálogo sin repetir hasta que se acaben, y solo con quien esté presente */
  sacar: function (ctx) {
    var hay = Piques.presentes(); if (hay.length < 2) return null;
    // si hay invitados, a veces se meten con ellos
    var fam = hay.filter(function (x) { return PIQ.invitado[x]; });
    if (ctx !== 'menu' && fam.length && fam.length < hay.length && Math.random() < .3) { var o = Piques.azar(fam); return [[o, sinRepetir(PIQ.invitado[o])]]; }
    var vale = function (L) { return (L || []).filter(function (d) { return d.every(function (l) { return hay.indexOf(l[0]) >= 0; }); }); };
    var propia = vale(PIQ[ctx]), comun = vale(PIQ.dialogos);
    // la del momento o la general; si una ya ha salido entera hace poco, la otra
    var lista = propia.length && Math.random() < .55 ? propia : comun;
    if (!libresDe(lista).length) lista = libresDe(propia).length ? propia : libresDe(comun).length ? comun : lista;
    if (!lista.length) return null;
    var b = Piques.bolsas[ctx] || [], d = null;
    d = sinRepetir(lista);   // no vuelve a salir hasta dentro de un buen rato
    return d;
  },
  hablar: function (lineas) {
    Piques.ultimo = Date.now();
    lineas.forEach(function (l) { Narrador.decir(l[1], l[0], true); });
    Piques.bocadillos(lineas);
  },
  /* Bocadillos en pantalla, uno detrás de otro */
  bocadillos: function (lineas) {
    var caja = document.getElementById('piques');
    if (!caja) { caja = document.createElement('div'); caja.id = 'piques'; document.body.appendChild(caja); }
    var t = 0;
    lineas.forEach(function (l) {
      var p = porIdPiq(l[0]), ms = 1300 + l[1].length * 62;
      setTimeout(function () {
        var d = document.createElement('div'); d.className = 'piq';
        d.innerHTML = '<div class="piq-cara" style="' + estiloAvatar(p) + ';border-color:' + p.color + '"></div><div><b style="color:' + p.color + '">' + p.nombre + '</b><br>' + l[1] + '</div>';
        caja.appendChild(d);
        while (caja.children.length > 3) caja.removeChild(caja.firstChild);
        setTimeout(function () { d.classList.add('fuera'); setTimeout(function () { if (d.parentNode) d.remove(); }, 400); }, ms + 2600);
      }, t);
      t += ms;
    });
  },
  /* Otro personaje (de los que están) reacciona a lo que le pasa a id */
  reaccion: function (ev, id, prob) {
    if (!Piques.ok() || Date.now() - Piques.ultimo < 9000 || Math.random() > (prob || .6)) return;
    var otros = Piques.presentes().filter(function (x) { return x !== id && PIQ.reaccion[ev][x]; });
    if (ev === 'adelanta') otros = PIQ.reaccion.adelanta[id] ? [id] : [];   // en «adelanta», se queja el adelantado (si no es invitado)
    if (!otros.length) return;
    var o = Piques.azar(otros);
    Piques.hablar([[o, sinRepetir(PIQ.reaccion[ev][o])]]);
  },
  /* Si alguien tarda más de 15 s en jugar su turno, los demás le meten prisa (y repiten cada 20 s, hasta 3 veces).
     quien() → id del que tiene que jugar ahora (una persona), o null */
  vigilar: function (quien) {
    Piques.quien = quien; if (Piques._v) return;
    var id = null, desde = 0, veces = 0;
    Piques._v = setInterval(function () {
      var q = null; try { q = Piques.quien(); } catch (e) {}
      if (q !== id) { id = q; desde = Date.now(); veces = 0; return; }
      if (!q || veces >= 3 || Narrador.hablando || !Piques.ok()) return;
      if (Date.now() - desde >= 15000 + veces * 20000) { veces++; Piques.prisa(q); }
    }, 1000);
  },
  prisa: function (id) {
    var inv = !PIQ.excusa[id];   // los invitados no tienen voz propia
    var otros = Piques.presentes().filter(function (x) { return x !== id && PIQ.lento[x] && (inv || PIQ.lento[x][id]); });
    if (!otros.length) return;
    var o = Piques.azar(otros), l = [[o, sinRepetir(inv ? PIQ.lentoInv[o] : PIQ.lento[o][id])]];
    if (!inv && Math.random() < .5) l.push([id, sinRepetir(PIQ.excusa[id])]);
    Piques.hablar(l);
  },
  /* Cada poco, si nadie está hablando, salta un pique */
  ambiente: function (contexto, presentes, ok) {
    if (presentes) Piques.presentes = presentes;
    if (ok) Piques.ok = ok;
    Piques.contexto = contexto;
    if (Piques._t) return;
    var CADA = { menu: [12000, 22000], sala: [10000, 18000], juego: [16000, 30000] };
    (function bucle(primera) {
      var ctx = Piques.contexto(), r = CADA[ctx] || CADA.juego, ms = primera ? 7000 + Math.random() * 5000 : r[0] + Math.random() * (r[1] - r[0]);
      Piques._t = setTimeout(function () {
        var c = Piques.contexto();
        if (c && Piques.ok() && !Narrador.hablando && Date.now() - Piques.ultimo > 9000 && document.visibilityState !== 'hidden') {
          var d = Piques.sacar(c); if (d) Piques.hablar(d);
        }
        bucle(false);
      }, ms);
    })(true);
  }
};
function porIdPiq(id) { return personaDe(id) || FAMILIA[0]; }

/* Estilo de los bocadillos (sirve en la tele y en el móvil) */
(function () {
  var s = document.createElement('style');
  s.textContent = '#piques{position:fixed;left:max(12px,1.5vw);bottom:max(14px,2.5vh);z-index:60;display:flex;flex-direction:column;gap:8px;max-width:min(92vw,560px);pointer-events:none}' +
    '.piq{display:flex;align-items:center;gap:10px;padding:8px 14px 8px 8px;border-radius:18px 18px 18px 4px;background:rgba(12,6,22,.93);border:1px solid rgba(255,255,255,.22);' +
    'color:#fff;font:600 clamp(13px,1.35vw,26px)/1.3 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;text-align:left;box-shadow:0 8px 24px rgba(0,0,0,.5);animation:piqEntra .3s ease-out}' +
    '.piq b{font-size:.8em;letter-spacing:.03em}' +
    '.piq-cara{flex:none;width:clamp(36px,3.4vw,64px);height:clamp(36px,3.4vw,64px);border-radius:50%;border:3px solid;background-repeat:no-repeat;background-color:#21102e}' +
    '.piq.fuera{opacity:0;transform:translateX(-20px);transition:all .4s}' +
    '@keyframes piqEntra{from{opacity:0;transform:translateY(16px) scale(.9)}}';
  document.head.appendChild(s);
})();

/* Todas las frases, para grabar las voces */
function todasFrasesPiques() {
  var L = [];
  ['dialogos', 'menu', 'sala', 'juego'].forEach(function (k) { PIQ[k].forEach(function (d) { d.forEach(function (l) { L.push([l[0], l[1]]); }); }); });
  for (var ev in PIQ.reaccion) for (var id in PIQ.reaccion[ev]) PIQ.reaccion[ev][id].forEach(function (t) { L.push([id, t]); });
  for (var de in PIQ.lento) for (var a in PIQ.lento[de]) PIQ.lento[de][a].forEach(function (t) { L.push([de, t]); });
  for (var ex in PIQ.excusa) PIQ.excusa[ex].forEach(function (t) { L.push([ex, t]); });
  ['lentoInv', 'invitado'].forEach(function (k) { for (var q in PIQ[k]) PIQ[k][q].forEach(function (t) { L.push([q, t]); }); });
  return L;
}
