/* ============================================================
   CATEGORÍAS DE LOS PREMIOS DE LA FAMILIA 2026
   e: emoji · t: nombre del premio · d: por qué se da
   Puedes cambiarlas, quitarlas o añadir las que quieras.
   La última se entrega al final de la gala: mejor que sea la bonita.
   ============================================================ */
var CATEGORIAS = [
  { e: "🎭", t: "Drama del Año",           d: "por echarle más teatro a la vida que nadie" },
  { e: "🤡", t: "Payaso Oficial",          d: "por hacernos reír, o por intentarlo con todas sus fuerzas" },
  { e: "🐌", t: "Tardón de Oro",           d: "por hacernos esperar siempre, pero con estilo" },
  { e: "🐏", t: "Cabezota del Año",        d: "por no dar su brazo a torcer ni una sola vez" },
  { e: "🤦", t: "Despiste del Año",        d: "por el olvido o la metedura de pata más gorda de 2026" },
  { e: "😤", t: "Mejor Rabieta", f: 1,     d: "por el enfado más épico del año" },
  { e: "🎤", t: "Artista Incomprendido",   d: "por cantar, bailar o actuar sin que nadie se lo pida" },
  { e: "🤫", t: "Secreto a Voces",         d: "por no saber guardar un secreto ni cinco minutos" },
  { e: "🧠", t: "Mejor Consejo",           d: "por el consejo que más nos ha servido este año" },
  { e: "❤️", t: "Corazón de Oro",          d: "por estar siempre ahí cuando hace falta" },
];

/* Recuento: votos = { idVotante: { indiceCategoria: idVotado } }
   Devuelve por categoría el conteo y los ganadores, y el medallero final. */
function recuentoPremios(votos, ids) {
  var porCat = CATEGORIAS.map(function (c, i) {
    var conteo = {}; ids.forEach(function (id) { conteo[id] = 0; });
    for (var v in votos) { var a = votos[v][i]; if (a && conteo.hasOwnProperty(a)) conteo[a]++; }
    var max = 0; for (var k in conteo) max = Math.max(max, conteo[k]);
    var gan = max > 0 ? ids.filter(function (id) { return conteo[id] === max; }) : [];
    return { conteo: conteo, gan: gan, max: max };
  });
  var trofeos = {}; ids.forEach(function (id) { trofeos[id] = []; });
  porCat.forEach(function (r, i) { r.gan.forEach(function (id) { trofeos[id].push(i); }); });
  var medallero = ids.slice().sort(function (a, b) { return trofeos[b].length - trofeos[a].length; })
    .map(function (id) { return { id: id, premios: trofeos[id] }; });
  return { porCat: porCat, medallero: medallero };
}
/* «Premio al Drama del Año» / «Premio a la Mejor Rabieta» (f: 1 = femenino) */
function premioAl(c) { return (c.f ? 'Premio a la ' : 'Premio al ') + c.t; }
function azarDe(a) { return a[Math.floor(Math.random() * a.length)]; }

/* Frases del narrador para darle gracia a la gala */
var GALA = {
  nominados: [
    "Y los nominados son… todos menos el que vota. Lo cual ya dice mucho de esta familia.",
    "Atención a los nominados. Caras de sorpresa, por favor, que esto sale por la tele. Bueno, más o menos.",
    "Aquí tenemos a los candidatos. Uno se lo merece. Los demás… también un poquito.",
    "Mirad qué nivelazo de nominados. La academia ha trabajado mucho. La academia sois vosotros, ojo.",
  ],
  sobre: [
    "Me pasan el sobre… a ver, a ver… madre mía.",
    "Abrimos el sobre… y el premio es para…",
    "Redoble de tambor… que alguien haga el redoble, que no tenemos presupuesto…",
    "Ojo con esto… que viene curva…",
  ],
  ganador: [
    "¡Venga, un aplauso! Tienes treinta segundos de discurso. Ni uno más.",
    "¡Que suba al escenario! Bueno, que se levante del sofá, que tampoco pedimos milagros.",
    "¡Merecidísimo! O eso dicen los votos. Yo no me meto.",
    "¡Lo sabíamos todos! Esto estaba más cantado que un villancico.",
    "¡Qué barbaridad! Recoge tu estatuilla imaginaria, por favor.",
  ],
  empate: "¡Empate! El premio se comparte. Medio trofeo para cada uno, y no os peleéis.",
  bienvenida: "¡Buenas noches, buenas noches! Bienvenidos a la gala de los Premios de la Familia. Esto empieza ya.",
  bienvenidaOtra: "¡Bienvenidos a la gala de los Premios de la Familia! Esto empieza ya.",
  ultimo: "Y llegamos al último premio de la noche. El bonito. El que importa. ",
  cierre: function (n, nombre) {
    return "¡Y hasta aquí la gala! Con " + n + (n === 1 ? " estatuilla" : " estatuillas") + ", el gran triunfador de la noche es… ¡" + nombre + "! Gracias a todos, sois un público maravilloso. ¡Feliz Navidad y buenas noches!";
  },
  desierto: "¡Vaya! Nadie ha recibido votos. Premio desierto… como el salón cuando toca recoger.",
};
