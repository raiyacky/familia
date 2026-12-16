/* Bingo: lo que comparten la pantalla única, la tele y los móviles.
   Cada cartón sale de un código de 4 cifras: la tele reparte códigos y cada móvil dibuja el suyo. */
function rngDe(semilla) { var a = semilla >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function codigoCarton() { return String(1000 + Math.floor(Math.random() * 9000)); }

/* 3 filas × 9 columnas, 5 números por fila, todas las columnas con alguno (1-9, 10-19 … 80-90) */
function carton(codigo) {
  var r = rngDe(Number(codigo) * 2654435761 + 12345), filas, i, c, usadas;
  do {
    filas = [0, 1, 2].map(function () { var cols = [0, 1, 2, 3, 4, 5, 6, 7, 8]; for (var i = 8; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = cols[i]; cols[i] = cols[j]; cols[j] = t; } return cols.slice(0, 5); });
    usadas = {}; filas.forEach(function (f) { f.forEach(function (c) { usadas[c] = 1; }); });
  } while (Object.keys(usadas).length < 9);
  var m = [[], [], []];
  for (c = 0; c < 9; c++) {
    var lo = c === 0 ? 1 : c * 10, hi = c === 8 ? 90 : c * 10 + 9, pool = [];
    for (i = lo; i <= hi; i++) pool.push(i);
    var cuantos = filas.filter(function (f) { return f.indexOf(c) >= 0; }).length, elegidos = [];
    while (elegidos.length < cuantos) { var k = Math.floor(r() * pool.length); elegidos.push(pool.splice(k, 1)[0]); }
    elegidos.sort(function (a, b) { return a - b; });
    for (var f = 0; f < 3; f++) m[f][c] = filas[f].indexOf(c) >= 0 ? elegidos.shift() : 0;
  }
  return m;
}
/* salidas = { numero: 1 } */
function estadoCarton(m, salidas) {
  var lineas = m.map(function (f) { return f.every(function (n) { return !n || salidas[n]; }); });
  return { linea: lineas.some(Boolean), bingo: lineas.every(Boolean), faltan: m.reduce(function (s, f) { return s + f.filter(function (n) { return n && !salidas[n]; }).length; }, 0) };
}
function aMapa(lista) { var o = {}; (lista || []).forEach(function (n) { o[n] = 1; }); return o; }
/* o = { salidas (marcadas en rojo), ultima, marcas (las que marca el jugador), tocar (código del cartón: se puede tocar),
         verde (al comprobar: verde lo que ha salido, rojo lo que falta), cw (ancho), cf (letra), unidad ('px' o 'vw') } */
function htmlCarton(m, o) {
  o = o || {};
  var med = function (v) { return o.unidad === 'u' ? 'calc(' + v + '*var(--u))' : v + (o.unidad || 'px'); };   // 'u' = unidad de la tele
  return '<div class="carton" style="' + (o.cw ? '--cw:' + med(o.cw) + ';' : '') + (o.cf ? '--cf:' + med(o.cf) : '') + '">' + [0, 1, 2].map(function (f) {
    return m[f].map(function (n) {
      if (!n) return '<span class="v"></span>';
      var cl = o.verde ? (o.salidas[n] ? 'ok' : 'falta') : ((o.salidas && o.salidas[n]) || (o.marcas && o.marcas[n]) ? 'm ' : '') + (o.ultima === n ? 'u' : '');
      return '<span class="' + cl + '"' + (o.tocar ? ' data-sel tabindex="0" onclick="tocar(\'' + o.tocar + '\',' + n + ')"' : '') + '>' + n + '</span>';
    }).join('');
  }).join('') + '</div>';
}
