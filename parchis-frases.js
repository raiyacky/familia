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
function pfAzar(l, clave) { if (!l) return ''; if (l.length < 2) return l[0]; var t; do t = l[Math.floor(Math.random() * l.length)]; while (t === pfUltima[clave]); pfUltima[clave] = t; return t; }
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
