/* PIQUES: los cuatro personajes se tiran pullas entre ellos, en menús, salas de espera y partidas.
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
