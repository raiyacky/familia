/* PARCHÍS: comentarios del presentador y piques entre personajes. {n} = nombre.
   Si cambias un texto, vuelve a grabar las voces (herramientas/). */
var PF = {
  comentario: [
    'Esto está muy tranquilo… demasiado tranquilo para ser un parchís familiar.',
    'Aquí se viene a ganar, no a hacer amigos.',
    'El parchís: el juego que más familias ha separado desde mil novecientos.',
    'Os veo con mucha calma. Eso es que alguien está tramando algo.',
    'Ojo, que en este tablero nadie está a salvo. Bueno, en los seguros sí.',
    'Más vueltas que una sobremesa de Navidad.',
    'Recordad: comer es de mala educación… menos en el parchís.',
    'Yo solo narro. Las enemistades corren de vuestra cuenta.'
  ],
  barrera: ['¡{n} pone barrera! Aquí no pasa ni el cartero.', '¡Barrera de {n}! Esto parece un atasco en Nochebuena.'],
  peligro: ['Uy… la ficha de {n} está a tiro. Yo no digo nada, pero ahí lo dejo.', 'Cuidado, {n}, que te están oliendo el cogote.'],
  salvado: ['¡Por los pelos! {n} se mete en el seguro.', '{n} se esconde en el seguro. Cobarde… pero listo.'],
  sinCinco: ['{n} sigue sin sacar un cinco. Las fichas de casa ya están criando polvo.', '¿Un cinco para {n}? Nada. El dado le tiene manía.'],
  pasillo: ['{n} entra en el pasillo. Esa ya no la pilla nadie.', 'Ficha de {n} en la recta final. Aquí ya no se come a nadie.'],
  tresDentro: ['{n} ya tiene tres fichas en la meta. ¡Que alguien haga algo!'],
  persecucion: ['Esto es una persecución en toda regla. ¡Corre, {n}, corre!']
};
var PP = {
  /* Cuando uno se come a otro: PP.come[quien come][a quien] */
  come: {
    jefe: {
      reina: ['Lo siento, Reina. En el parchís no hay matrimonio que valga.', 'Reina, a casa. Y ya que vas, pon la cafetera.'],
      dictadora: ['Dictadora, aquí el que manda soy yo. A casa.', '¿Ves, Dictadora? La experiencia es un grado.'],
      player404: ['Player, esto no tiene botón de reiniciar. A casa.', 'Player, game over. Así se dice, ¿no?']
    },
    reina: {
      jefe: ['Jefe, cariño, a casa. Y no protestes.', 'Jefe, te lo he dicho mil veces: no te pongas delante.'],
      dictadora: ['Dictadora, hija, a casa. Que te he criado yo.', 'Dictadora, esto es por no recoger tu cuarto.'],
      player404: ['Player, cielo, a casa. Y abrígate.', 'Player, lo siento, cariño… bueno, no tanto.']
    },
    dictadora: {
      jefe: ['¡Jefe, quedas detenido! Directo al calabozo.', 'Jefe, multa por circular despacio. A casa.'],
      reina: ['Reina, lo siento, pero la ley es la ley.', 'Reina, a casa. Y no me mires así.'],
      player404: ['Player, detenido. Tienes derecho a llorar.', 'Player, a casa. Y sin consola una semana.']
    },
    player404: {
      jefe: ['Jefe, te he hecho un speedrun. A casa.', 'Jefe, eso ha sido un headshot en toda regla.'],
      reina: ['Reina, perdón… es el juego, no soy yo.', 'Reina, no me castigues, ha sido sin querer. Bueno, un poco queriendo.'],
      dictadora: ['Dictadora, ¡zasca! Eso es skill.', 'Dictadora, te he pillado con lag. A casa.']
    }
  },
  /* Quejas de a quien se comen */
  comido: {
    jefe: ['¡Esto es un atraco a mano armada!', '¡Árbitro! ¡Eso es falta!'],
    reina: ['Muy bien… esta noche cena cada uno lo suyo.', 'Me acordaré de esto. Y lo sabéis.'],
    dictadora: ['¡Esto no va a quedar así! Venganza.', '¡Apunto tu nombre en mi libreta!'],
    player404: ['¡Lag! ¡Ha sido el lag!', '¡Noooo! ¡Reporta, reporta!']
  },
  /* Al meter una ficha en la meta */
  meta: {
    jefe: ['Una menos. Esto está chupado.'],
    reina: ['Una a casita, que hace frío.'],
    dictadora: ['Ficha en la meta. Misión cumplida.'],
    player404: ['¡Logro desbloqueado!']
  }
};
var pfUltima = {};
function pfAzar(l, clave) { if (!l) return ''; if (typeof sinRepetir === 'function') return sinRepetir(l); if (l.length < 2) return l[0]; var t; do t = l[Math.floor(Math.random() * l.length)]; while (t === pfUltima[clave]); pfUltima[clave] = t; return t; }
function pf(clave, nombre) { return pfAzar(PF[clave], clave).replace(/\{n\}/g, nombre || ''); }

/* Todas las frases, para grabar las voces */
function todasFrasesParchis() {
  var L = [], nombres = FAMILIA.map(function (p) { return p.nombre; });
  for (var k in PF) PF[k].forEach(function (t) {
    if (t.indexOf('{n}') >= 0) nombres.forEach(function (n) { L.push(['presentador', t.replace(/\{n\}/g, n)]); }); else L.push(['presentador', t]);
  });
  for (var de in PP.come) for (var a in PP.come[de]) PP.come[de][a].forEach(function (t) { L.push([de, t]); });
  ['comido', 'meta'].forEach(function (c) { for (var id in PP[c]) PP[c][id].forEach(function (t) { L.push([id, t]); }); });
  return L;
}

/* ---------- Más piques del parchís ---------- */
(function () {
  var masCome = {
    jefe: { reina: ['Reina, lo siento, pero esto es parchís, no la cena.', 'A casa, Reina. Y aprovecha para traer turrón.'],
      dictadora: ['Dictadora, aquí no hay placa que te salve. A casa.', 'Hija, esto es lo que llamo yo una detención.'],
      player404: ['Player, a casa, que ya es tarde para ti.', 'Player, te he hecho un… ¿cómo era? Un zasca.'] },
    reina: { jefe: ['Jefe, a casa, que ahí sí sabes estar.', 'Jefe, esto por dejar los calcetines en el salón.'],
      dictadora: ['Dictadora, a casa, que una madre siempre gana.', 'Hija, lo siento… pero me ha encantado.'],
      player404: ['Player, a casa a hacer la cama.', 'Player, cariño, esto es amor de madre. Del duro.'] },
    dictadora: { jefe: ['Jefe, documentación. ¿No la tiene? A casa.', 'Jefe, le he cazado en zona prohibida.'],
      reina: ['Mamá, no es personal. Es procedimiento.', 'Reina, queda usted detenida. Con cariño, pero detenida.'],
      player404: ['Player, te he pillado sin casco. A casa.', 'Player, al calabozo. Y sin wifi.'] },
    player404: { jefe: ['Jefe, a casa. Respawn en la base.', 'Jefe, eso ha sido un combo de los buenos.'],
      reina: ['Mamá, no te enfades… era un movimiento táctico.', 'Reina, a casa. Te quiero, ¿eh? Pero a casa.'],
      dictadora: ['Dictadora, ¿y ahora quién detiene a quién?', 'Dictadora, a casa. Ni tu placa te salva.'] }
  };
  for (var de in masCome) for (var a in masCome[de]) PP.come[de][a] = PP.come[de][a].concat(masCome[de][a]);
  PP.comido.jefe = PP.comido.jefe.concat(['¡Esto lo recurro!', 'Pues ahora no pago el roscón.', '¿A mí? ¿Al que paga la luz?']);
  PP.comido.reina = PP.comido.reina.concat(['Esto mañana en el desayuno lo hablamos.', 'Muy bonito comerse a tu madre en Navidad.', 'Ya no hay croquetas para nadie.']);
  PP.comido.dictadora = PP.comido.dictadora.concat(['Agresión a la autoridad. Lo apunto.', 'Esto es una emboscada en toda regla.', 'Nadie se come a la Dictadora. Nadie.']);
  PP.comido.player404 = PP.comido.player404.concat(['¡Me han campeado!', 'Esto es pay to win, seguro.', 'Vale, rage quit. Es broma. No lo es.']);
  PP.meta.jefe = PP.meta.jefe.concat(['A casita, como yo los domingos.', 'Otra para el Jefe. Aprended.']);
  PP.meta.reina = PP.meta.reina.concat(['Ficha recogida, como la cocina. Bueno, la cocina no.', 'Una más en casa. Así me gusta.']);
  PP.meta.dictadora = PP.meta.dictadora.concat(['Objetivo asegurado.', 'Ficha a salvo. Las vuestras, no tanto.']);
  PP.meta.player404 = PP.meta.player404.concat(['Checkpoint alcanzado.', 'Una ficha en la base. Easy.']);
  PF.comentario = PF.comentario.concat([
    'Si alguien se va a enfadar, que sea ahora, que todavía queda turrón.',
    'Este parchís lo van a estudiar en las universidades.',
    'Tranquilidad, que solo es un juego… un juego que decide quién friega.',
    'He visto más compañerismo en un atasco.',
    'Qué ambiente más tenso. Me encanta.',
    'Aquí cada ficha cuenta… y cada rencor también.'
  ]);
  PF.barrera = PF.barrera.concat(['{n} cierra el paso. Esto es la frontera.', 'Barrera de {n}. Que pase quien pueda… o sea, nadie.']);
  PF.peligro = PF.peligro.concat(['{n}, yo que tú no me quedaba ahí.', 'Esa ficha de {n} está pidiendo que se la coman.']);
  PF.sinCinco = PF.sinCinco.concat(['{n} y el cinco no se hablan desde hace rato.', 'Otro tiro sin cinco para {n}. Las fichas ya se están echando la siesta.']);
})();

/* ---------- Juanjo, el cuñado ---------- */
(function () {
  PP.come.juanjo = {
    jefe: ['A casa, cuñado. Tú que aún tienes casa.', 'Jefe, te como la ficha como me como tus langostinos.', 'Cuñado, descansa en paz. La ficha, digo. De momento.', 'Jefe, esto en la mili te lo hacían peor.'],
    reina: ['Hermana, esto es por la muñeca que me echaste encima en el ochenta y siete.', 'Reina, a casa. Y mira a ver cómo va el cordero.', 'Hermanita, la sangre tira. Tira tu ficha a casa.', 'Reina, te quiero mucho, pero la herencia y el parchís son la guerra.'],
    dictadora: ['Sobrina, a casa. Hoy detengo yo.', 'Agente, circule. Circule para atrás.', 'Dictadora, por todas las veces que me has hecho soplar.', 'Sobrina, tienes derecho a guardar silencio. Úsalo.'],
    player404: ['Sobrino, a casa. Total, no sales nunca.', 'Player, bienvenido a la vida. Así funciona, pero sin fichas.', 'Sobrino, esto duele menos que un divorcio. Poco menos.', 'Player, desconectado. Como en las comidas.']
  };
  var A = {
    jefe: ['Juanjo, a casa. Bueno, a la de alquiler.', 'Cuñado, por fin te veo irte de un sitio.', 'Juanjo, esto por el taladro que no me devolviste.'],
    reina: ['Juanjo, hermano, a casa. Y duerme un poco.', 'Juanjo, lo siento, pero mamá me quería más a mí.', 'Hermano, a casa. Te he guardado un táper.'],
    dictadora: ['Tío Juanjo, queda usted detenido. Las llaves del coche, también.', 'Juanjo, positivo. A casa andando.', 'Tío, por todas tus declaraciones falsas. A casa.'],
    player404: ['Tío Juanjo, eliminado del servidor.', 'Tío, a casa. Esto ni tú lo arreglas con un amigo.', 'Juanjo, has perdido otra vez. Vaya racha llevas.']
  };
  for (var de in A) PP.come[de].juanjo = A[de];
  PP.comido.juanjo = ['Otra vez en la calle. Este año no gano para mudanzas.', 'Tranquilos, que ya vengo desplumado de casa.', '¡Esto ya lo viví en el juzgado!', 'No me duele. El vino hace milagros.', 'Lo tenía todo calculado. Mentira, no me lo esperaba.'];
  PP.meta.juanjo = ['Una ficha en casa. Ya tiene más casa que yo.', 'Dentro. Y sin hipoteca.', 'Otra que llega. Se pone una ronda.'];
})();
PP.come.jefe.juanjo.push('Cuñado, a casa. Y no invites a nadie por el camino.');
PP.come.reina.juanjo.push('Juanjo, a casa, que has hecho corrillo en mitad del tablero.');
PP.come.dictadora.juanjo.push('Tío, disuelta la reunión. Cada ficha a su casa.');
PP.come.player404.juanjo.push('Tío, te he sacado del grupo.');
