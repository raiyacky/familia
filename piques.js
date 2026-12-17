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
    if (ctx !== 'menu' && fam.length && fam.length < hay.length && Math.random() < .3) { var o = Piques.azar(fam); return [[o, Piques.azar(PIQ.invitado[o])]]; }
    var lista = (PIQ[ctx] && Math.random() < .55 ? PIQ[ctx] : PIQ.dialogos).filter(function (d) { return d.every(function (l) { return hay.indexOf(l[0]) >= 0; }); });
    if (!lista.length) return null;
    var b = Piques.bolsas[ctx] || [], d = null;
    for (var i = 0; i < 20 && !d; i++) { var c = Piques.azar(lista); if (b.indexOf(c) < 0) d = c; }
    d = d || Piques.azar(lista); b.push(d); if (b.length > 12) b.shift(); Piques.bolsas[ctx] = b;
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
    Piques.hablar([[o, Piques.azar(PIQ.reaccion[ev][o])]]);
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
    var o = Piques.azar(otros), l = [[o, Piques.azar(inv ? PIQ.lentoInv[o] : PIQ.lento[o][id])]];
    if (!inv && Math.random() < .5) l.push([id, Piques.azar(PIQ.excusa[id])]);
    Piques.hablar(l);
  },
  /* Cada poco, si nadie está hablando, salta un pique */
  ambiente: function (contexto, presentes, ok) {
    if (presentes) Piques.presentes = presentes;
    if (ok) Piques.ok = ok;
    Piques.contexto = contexto;
    if (Piques._t) return;
    var CADA = { menu: [14000, 26000], sala: [12000, 22000], juego: [20000, 38000] };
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
  ['dialogos', 'menu', 'sala'].forEach(function (k) { PIQ[k].forEach(function (d) { d.forEach(function (l) { L.push([l[0], l[1]]); }); }); });
  for (var ev in PIQ.reaccion) for (var id in PIQ.reaccion[ev]) PIQ.reaccion[ev][id].forEach(function (t) { L.push([id, t]); });
  for (var de in PIQ.lento) for (var a in PIQ.lento[de]) PIQ.lento[de][a].forEach(function (t) { L.push([de, t]); });
  for (var ex in PIQ.excusa) PIQ.excusa[ex].forEach(function (t) { L.push([ex, t]); });
  ['lentoInv', 'invitado'].forEach(function (k) { for (var q in PIQ[k]) PIQ[k][q].forEach(function (t) { L.push([q, t]); }); });
  return L;
}
