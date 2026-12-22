/* ¿CUÁNTO CUESTA? Sale un producto navideño y cada uno dice su precio. ES5 (para la tele).
   Gana la ronda quien más se acerque SIN PASARSE (3 puntos). Si lo clava: 5 puntos. Si todos se pasan, 1 punto al que menos.
   Los precios son aproximados (España, Navidad de 2026): se pueden cambiar aquí mismo.
   Carga después de cartas-motor.js (usa MOTOR, G, H, enRato…). */
var PRODUCTOS = [
  { e: '🍬', n: 'Tableta de turrón de Jijona de marca (300 g)', v: 'una tableta de turrón de Jijona de marca', p: 9.5 },
  { e: '🎫', n: 'Décimo de la Lotería de Navidad', v: 'un décimo de la Lotería de Navidad', p: 20 },
  { e: '🦐', n: 'Kilo de langostinos cocidos', v: 'un kilo de langostinos cocidos', p: 12 },
  { e: '🎄', n: 'Árbol de Navidad artificial de 1,80 m', v: 'un árbol de Navidad artificial de un metro ochenta', p: 35 },
  { e: '👑', n: 'Roscón de Reyes de nata de pastelería (mediano)', v: 'un roscón de Reyes de nata, de pastelería', p: 24 },
  { e: '🍾', n: 'Botella de cava brut del súper', v: 'una botella de cava del supermercado', p: 7 },
  { e: '🥂', n: 'Botella de champán francés de marca', v: 'una botella de champán francés de marca', p: 42 },
  { e: '🍫', n: 'Caja de bombones de 400 g', v: 'una caja de bombones de cuatrocientos gramos', p: 12 },
  { e: '🍖', n: 'Jamón ibérico de cebo entero (8 kg)', v: 'un jamón ibérico de cebo entero', p: 195 },
  { e: '🍇', n: 'Kilo de uvas blancas', v: 'un kilo de uvas blancas', p: 4 },
  { e: '🍪', n: 'Caja de polvorones y mantecados (1 kg)', v: 'una caja de un kilo de polvorones y mantecados', p: 7 },
  { e: '🐑', n: 'Kilo de cordero lechal', v: 'un kilo de cordero lechal', p: 24 },
  { e: '🎅', n: 'Gorro de Papá Noel de bazar', v: 'un gorro de Papá Noel de bazar', p: 2 },
  { e: '💡', n: 'Tira de luces LED de 10 metros', v: 'una tira de luces de diez metros', p: 10 },
  { e: '🎮', n: 'PlayStation 5 nueva (con lector de discos)', v: 'una PlayStation 5 nueva, con lector de discos', p: 650 },
  { e: '📱', n: 'iPhone Pro nuevo (el más barato)', v: 'un iPhone Pro nuevo, el más barato', p: 1469 },
  { e: '🧦', n: 'Pack de 3 pares de calcetines navideños', v: 'un pack de tres pares de calcetines navideños', p: 9 },
  { e: '🦃', n: 'Pavo entero de 5 kg', v: 'un pavo entero de cinco kilos', p: 35 },
  { e: '🐟', n: 'Kilo de besugo en Navidad', v: 'un kilo de besugo en Navidad', p: 43 },
  { e: '🥚', n: 'Docena de huevos', v: 'una docena de huevos', p: 3 },
  { e: '⛽', n: 'Litro de gasolina', v: 'un litro de gasolina', p: 1.44 },
  { e: '☕', n: 'Café con leche en un bar', v: 'un café con leche en un bar', p: 1.8 },
  { e: '🥖', n: 'Barra de pan del súper', v: 'una barra de pan del supermercado', p: 0.6 },
  { e: '🎟️', n: 'Entrada de cine', v: 'una entrada de cine', p: 8 },
  { e: '🧥', n: 'Jersey navideño hortera', v: 'un jersey navideño hortera', p: 25 },
  { e: '🍷', n: 'Botella de Rioja crianza', v: 'una botella de Rioja crianza', p: 7.5 },
  { e: '🧀', n: 'Queso manchego curado (1 kg)', v: 'un kilo de queso manchego curado', p: 21 },
  { e: '🌰', n: 'Cucurucho de castañas asadas (docena)', v: 'un cucurucho de castañas asadas', p: 4 },
  { e: '🦞', n: 'Bogavante vivo (unos 600 g)', v: 'un bogavante vivo', p: 25 },
  { e: '🍭', n: 'Bolsa de 1 kg de chuches', v: 'una bolsa de un kilo de chuches', p: 8 },
  { e: '📺', n: 'Tele de 55 pulgadas 4K', v: 'una tele de cincuenta y cinco pulgadas', p: 380 },
  { e: '🍩', n: 'Chocolate con churros para dos', v: 'un chocolate con churros para dos', p: 10 },
  { e: '🐚', n: 'Lata de berberechos gallegos de lujo (30-40 piezas)', v: 'una lata de berberechos gallegos de lujo', p: 30 },
  { e: '🌺', n: 'Flor de Pascua mediana', v: 'una flor de Pascua mediana', p: 7 },
  { e: '🎉', n: 'Bolsa de cotillón de Nochevieja', v: 'una bolsa de cotillón de Nochevieja', p: 5 },
  { e: '🕯️', n: 'Vela aromática con olor a Navidad', v: 'una vela aromática con olor a Navidad', p: 12 },
  { e: '🎁', n: 'Rollo de papel de regalo (2 m)', v: 'un rollo de papel de regalo', p: 2 },
  { e: '🛷', n: 'Trineo de plástico para la nieve', v: 'un trineo de plástico para la nieve', p: 15 },
  { e: '🚂', n: 'Billete de Cercanías sencillo', v: 'un billete sencillo de Cercanías', p: 1.7 },
  { e: '🥜', n: 'Bolsa de 1 kg de frutos secos variados', v: 'una bolsa de un kilo de frutos secos', p: 12 }
];

/* El precio en palabras para el presentador: 6,5 → «6 euros con 50» */
function eurosTexto(p) { var e = Math.floor(p), c = Math.round((p - e) * 100); if (!e) return c + ' céntimos'; return (e === 1 ? 'un euro' : e + ' euros') + (c ? ' con ' + c : ''); }
function eurosCifra(p) { return (Math.round(p * 100) / 100).toFixed(p % 1 ? 2 : 0).replace('.', ',') + ' €'; }
function precioPregunta(it) { return '¿Cuánto cuesta ' + it.v + '?'; }
function precioRespuesta(it) { return '¡Cuesta ' + eurosTexto(it.p) + '!'; }
function todasFrasesPrecio() {
  var L = [];
  PRODUCTOS.forEach(function (it) { L.push(['presentador', precioPregunta(it)]); L.push(['presentador', precioRespuesta(it)]); });
  return L;
}

if (typeof CF === 'undefined') { var CF = {}; }
if (typeof MOTOR === 'undefined') { var MOTOR = {}; }
CF.precio = ['¡Buenas noches! Bienvenidos a ¿Cuánto cuesta? Escanead el código… y a ver quién hace la compra en esta casa.', '¡Vamos con ¿Cuánto cuesta? Escanead el código… y a ver quién hace la compra en esta casa.'];
if (typeof OPCIONES !== 'undefined') { OPCIONES.precio = { k: 'productos', l: [[8, '⚡ 8 productos'], [12, '🛒 12 productos']] }; MINJ.precio = 1; MAXJ.precio = 8; }

MOTOR.precio = {
  nuevo: function (jug, opc) {
    var n = (opc && opc.productos) || 8;
    G = { juego: 'precio', rondas: n, ronda: 0, items: barajar(PRODUCTOS.slice()).slice(0, n), fase: '', res: null, jugada: '',
      jug: jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: 0, dice: null }; }) };
    H.decir(mf('precioEmpieza'));
    MOTOR.precio.ronda();
  },
  actual: function () { var e = MOTOR.precio.espera(); return (e && jugadorDe(e)) || G.jug[0]; },
  item: function () { return G.items[G.ronda - 1]; },
  ronda: function () {
    var Pr = MOTOR.precio;
    G.ronda++; G.res = null; G.fase = 'adivinar';
    G.jug.forEach(function (j) { j.dice = null; });
    var it = Pr.item();
    G.jugada = 'Producto ' + G.ronda + ' de ' + G.rondas;
    H.decir(precioPregunta(it), null, true);
    // las máquinas dicen un precio con más o menos tino (Player 404 va a lo loco y Juanjo se los inventa)
    G.jug.forEach(function (j) {
      if (!j.maquina) return;
      enRato(function () {
        var g = 0; for (var i = 0; i < 6; i++) g += Math.random(); g = (g - 3) / 1.2;   // más o menos normal
        var d = it.p * Math.exp(g * (j.id === 'player404' ? .7 : j.id === 'juanjo' ? .5 : .32));
        Pr.decir(j, d < 10 ? Math.round(d * 10) / 10 : Math.round(d));
      }, 2500 + Math.random() * 4000);
    });
    H.cambio();
  },
  decir: function (j, v) {
    if (G.fase !== 'adivinar' || j.dice !== null || !(v >= 0) || v > 100000) return;
    j.dice = Math.round(v * 100) / 100;
    G.jugada = '🔒 ' + nombreDe(j) + ' ya ha dicho su precio';
    if (G.jug.every(function (x) { return x.dice !== null; })) { H.cambio(); enRato(MOTOR.precio.revelar, 1200); return; }
    H.cambio();
  },
  accion: function (id, m) {
    var j = jugadorDe(id); if (!j || j.maquina) return;
    if (m.t === 'precio') MOTOR.precio.decir(j, parseFloat(String(m.v).replace(',', '.')));
    else if (m.t === 'seguir' && G.fase === 'revelar') MOTOR.precio.tras();
  },
  revelar: function () {
    var it = MOTOR.precio.item(), p = it.p;
    var filas = G.jug.map(function (j) { return { id: j.id, dice: j.dice, dif: Math.round((j.dice - p) * 100) / 100, pasa: j.dice > p + 1e-9, pts: 0 }; });
    var buenos = filas.filter(function (f) { return !f.pasa; }), gana = [];
    if (buenos.length) { var mejor = Math.max.apply(null, buenos.map(function (f) { return f.dice; })); gana = buenos.filter(function (f) { return f.dice === mejor; }); gana.forEach(function (f) { f.pts = Math.abs(f.dif) < .005 ? 5 : 3; }); }
    else { var menos = Math.min.apply(null, filas.map(function (f) { return f.dif; })); gana = filas.filter(function (f) { return f.dif === menos; }); gana.forEach(function (f) { f.pts = 1; }); }
    filas.forEach(function (f) { jugadorDe(f.id).pts += f.pts; f.total = jugadorDe(f.id).pts; });
    filas.sort(function (a, b) { return a.dice - b.dice; });
    G.res = { p: p, filas: filas, gana: gana.map(function (f) { return f.id; }), clavado: gana.some(function (f) { return f.pts === 5; }), todosPasan: !buenos.length };
    G.fase = 'revelar';
    G.jugada = it.e + ' ' + it.n + ': ' + eurosCifra(p);
    H.decir(precioRespuesta(it), null, false, true);
    var g = gana[0] && jugadorDe(gana[0].id);
    if (G.res.clavado) H.decir(mf('precioClavado', nombreDe(g)), null, true);
    else if (G.res.todosPasan) H.decir(mf('precioTodosPasan'), null, true);
    else if (g) H.decir(mf('precioGana', nombreDe(g)), null, true);
    if (g && typeof Piques !== 'undefined') Piques.reaccion('bueno', g.id, .5);
    H.cambio();
    var yo = G; G.auto = setTimeout(function () { if (G === yo && G.fase === 'revelar') MOTOR.precio.tras(); }, 11000);
  },
  tras: function () {
    if (G.fase !== 'revelar') return;
    clearTimeout(G.auto);
    if (G.ronda >= G.rondas) {
      var orden = G.jug.slice().sort(function (x, y) { return y.pts - x.pts; });
      G.fase = 'fin';
      return H.fin(orden[0].id, empateFinal(orden, 'pts') + orden.map(function (j) { return nombreDe(j) + ': ' + j.pts + ' pts'; }).join(' · '));
    }
    MOTOR.precio.ronda();
  },
  espera: function () { if (G.fase !== 'adivinar') return null; var f = G.jug.filter(function (j) { return !j.maquina && j.dice === null; })[0]; return f ? f.id : null; },
  publico: function () {
    var it = MOTOR.precio.item();
    return { fase: G.fase, ronda: G.ronda, rondas: G.rondas, item: { e: it.e, n: it.n }, res: G.res, jugada: G.jugada, t: MOTOR.precio.espera(),
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: j.pts, ya: j.dice !== null }; }) };
  },
  privado: function (id) { var j = jugadorDe(id); return { dice: j ? j.dice : null }; }
};
