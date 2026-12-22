/* Los jugadores de la familia: los usan el menú y los juegos.
   cara: dónde está la cabeza dentro de la imagen (0–1), para recortar avatares redondos. */
const FAMILIA = [
  { id: "jefe",      nombre: "El Jefe Calero", corto: "Papá",          img: "img/jefe-calero.png", color: "#e3242b", cara: { x: .51, y: .17 } },
  { id: "reina",     nombre: "La Reina",       corto: "Mamá",          img: "img/reina.png",       color: "#ff8fb1", cara: { x: .57, y: .15 } },
  { id: "dictadora", nombre: "La Dictadora",   corto: "La Dictadora",  img: "img/dictadora.png",   color: "#e9c46a", cara: { x: .47, y: .16 } },
  { id: "player404", nombre: "Player 404",     corto: "Player 404",    img: "img/player404.png",   color: "#39ff88", cara: { x: .51, y: .15 } },
  { id: "juanjo",    nombre: "Juanjo",         corto: "Tío Juanjo",    img: "img/juanjo.png",      color: "#ff9f2e", cara: { x: .53, y: .205, zoom: 2.6 } },
];

/* Lo que dice cada uno, con su propia voz, cuando le toca ganar en los juegos */
const REACCIONES = {
  dictadora: ["Acepto el cargo. Y que nadie se levante.", "Era evidente. Aquí mando yo.", "Esto no se negocia.", "Lo acepto, porque lo digo yo.", "Silencio en la sala, que hablo yo."],
  player404: ["Esto lo arregla una actualización.", "Yo no he tocado nada.", "Ha sido culpa del internet.", "Error cuatrocientos cuatro: culpa no encontrada.", "¿Habéis probado a reiniciar la votación?"],
  reina:     ["Mira que os quiero, pero esto lo recordaré.", "¿Yo? Si yo no he hecho nada.", "Ay, qué cosas tenéis.", "Bueno, pero ¿habéis comido?", "Ya lo hago yo, como siempre."],
  juanjo:    ["¡Gracias, gracias! Firmo autógrafos a la salida.", "Yo eso ya lo sabía. Me lo dijo un amigo que trabaja en eso.", "Mentira todo. Bueno, casi todo.", "Esto con mi abogado no pasaba. Aunque también se quedó con la casa.", "Votadme, votadme. Más bajo que este año no voy a caer."],
  jefe:      ["Que lo revise el árbitro. Yo mientras me siento.", "¡Esto en mis tiempos no pasaba!", "¡Árbitro, esto es penalti!", "Pregúntale a tu madre.", "Yo ya estoy jubilado de esto."],
};
function reaccionDe(id) { const r = REACCIONES[id] || []; return typeof sinRepetir === 'function' ? sinRepetir(r) : r[Math.floor(Math.random() * r.length)]; }

/* Estilo para un avatar redondo centrado en la cara */
function estiloAvatar(p, zoom = p.cara.zoom || 3.2) {
  if (p.invitado) return `background-image:url('${p.img}');background-size:100% 100%;background-position:center;--c:${p.color}`;
  const px = ((p.cara.x * zoom - .5) / (zoom - 1)) * 100;
  const alto = zoom * 1.5;                       // las imágenes son 2:3
  const py = ((p.cara.y * alto - .5) / (alto - 1)) * 100;
  return `background-image:url('${p.img}');background-size:${zoom * 100}% auto;background-position:${px}% ${py}%;--c:${p.color}`;
}

/* INVITADOS: gente de fuera que se sienta a jugar. Avatar redondo de color con su inicial.
   En los juegos de mesa se guardan en el dispositivo; con la tele, cada invitado se apunta desde su móvil. */
var INVITADOS = [];
var COLORES_INV = ['#8b6cff', '#ff8a3d', '#3db8ff', '#c6f432', '#ff5fd2', '#2fe0c0', '#ffd23d', '#b0b0ff'];
function avatarInvitado(nombre, color) {
  var l = ((nombre || '?').replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]/g, '').charAt(0) || '?').toUpperCase();
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="' + color + '"/>' +
    '<text x="50" y="52" dy=".35em" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="56" fill="#1a0620">' + l + '</text></svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, '%27');
}
function limpiarNombre(n) { return String(n || '').replace(/[<>"'&\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18); }
/* Da de alta (o actualiza) un invitado y lo devuelve */
function registrarInvitado(id, nombre, color) {
  nombre = limpiarNombre(nombre) || 'Invitado';
  for (var i = 0; i < INVITADOS.length; i++) if (INVITADOS[i].id === id) {
    var p = INVITADOS[i]; if (p.nombre !== nombre || (color && p.color !== color)) { p.nombre = p.corto = nombre; if (color) p.color = color; p.img = avatarInvitado(nombre, p.color); }
    return p;
  }
  color = color || COLORES_INV[INVITADOS.length % COLORES_INV.length];
  var n = { id: id, nombre: nombre, corto: nombre, color: color, invitado: true, img: avatarInvitado(nombre, color), cara: { x: .5, y: .5 } };
  INVITADOS.push(n); return n;
}
function quitarInvitado(id) { INVITADOS = INVITADOS.filter(function (p) { return p.id !== id; }); }
function personaDe(id) { for (var i = 0; i < FAMILIA.length; i++) if (FAMILIA[i].id === id) return FAMILIA[i]; for (i = 0; i < INVITADOS.length; i++) if (INVITADOS[i].id === id) return INVITADOS[i]; return null; }
function todos() { return FAMILIA.concat(INVITADOS); }
function invitadosPublicos() { return INVITADOS.map(function (p) { return { id: p.id, nombre: p.nombre, color: p.color }; }); }
function recibirInvitados(l) { (l || []).forEach(function (x) { registrarInvitado(x.id, x.nombre, x.color); }); }
/* Los invitados guardados en este dispositivo (para los juegos de mesa) */
var InvGuardados = {
  leer: function () { try { return JSON.parse(localStorage.getItem('invitados')) || []; } catch (e) { return []; } },
  escribir: function (l) { try { localStorage.setItem('invitados', JSON.stringify(l)); } catch (e) {} },
  cargar: function () { InvGuardados.leer().forEach(function (x) { registrarInvitado(x.id, x.nombre, x.color); }); },
  añadir: function (nombre) {
    nombre = limpiarNombre(nombre) || 'Invitado ' + (InvGuardados.leer().length + 1);
    var p = registrarInvitado('inv' + Date.now().toString(36), nombre);
    var l = InvGuardados.leer(); l.push({ id: p.id, nombre: p.nombre, color: p.color }); InvGuardados.escribir(l);
    return p;
  },
  quitar: function (id) { InvGuardados.escribir(InvGuardados.leer().filter(function (x) { return x.id !== id; })); quitarInvitado(id); }
};

/* En el móvil (juegos con la tele): «Soy invitado». El id se guarda para volver a entrar como el mismo. */
function yoInvitado(nombre) {
  var g = null; try { g = JSON.parse(localStorage.getItem('yo-invitado')); } catch (e) {}
  nombre = limpiarNombre(nombre) || (g && g.nombre) || 'Invitado';
  var id = (g && g.id) || 'inv' + Math.random().toString(36).slice(2, 8);
  var p = registrarInvitado(id, nombre, g && g.color);
  try { localStorage.setItem('yo-invitado', JSON.stringify({ id: p.id, nombre: p.nombre, color: p.color })); } catch (e) {}
  return p;
}
function htmlSoyInvitado(fn) {
  var g = null; try { g = JSON.parse(localStorage.getItem('yo-invitado')); } catch (e) {}
  return '<div class="inv-nuevo" style="margin-top:14px"><input id="invNombre" maxlength="18" placeholder="Tu nombre" value="' + (g ? g.nombre : '') + '">' +
    '<button class="boton sec" onclick="' + fn + '(yoInvitado(document.getElementById(\'invNombre\').value).id)">🙋 Soy invitado</button></div>';
}
/* Lo que el móvil manda a la tele al unirse, si es invitado */
function unirCon(id, m) { var p = personaDe(id); if (p && p.invitado) m.nombre = p.nombre; return m; }
/* La tele, al recibir «unir» de un invitado */
function invitadoDe(m) { return m && typeof m.id === 'string' && /^inv[a-z0-9]{2,14}$/.test(m.id) && m.nombre ? registrarInvitado(m.id, m.nombre) : null; }

/* FRASES SIN REPETIR: elige al azar entre las que no han salido en los últimos 40 minutos
   (se recuerda en el aparato, así que vale aunque cambiéis de juego). Si ya han salido todas, la que salió hace más tiempo. */
var Usadas = { mapa: null, MIN: 40 * 60000,
  cargar: function () { if (Usadas.mapa) return; try { Usadas.mapa = JSON.parse(localStorage.getItem('frases-usadas') || '{}'); } catch (e) { Usadas.mapa = {}; } var ya = Date.now(); for (var k in Usadas.mapa) if (ya - Usadas.mapa[k] > 6 * 3600000) delete Usadas.mapa[k]; },
  ult: 0,
  marcar: function (k) { Usadas.cargar(); Usadas.ult = Math.max(Date.now(), Usadas.ult + 1); Usadas.mapa[k] = Usadas.ult; try { localStorage.setItem('frases-usadas', JSON.stringify(Usadas.mapa)); } catch (e) {} }
};
function claveFrase(x) { var t = typeof x === 'string' ? x : JSON.stringify(x[0] || x); return t.length > 70 ? t.slice(0, 70) : t; }
function libresDe(l) { Usadas.cargar(); var ya = Date.now(); return (l || []).filter(function (x) { var t = Usadas.mapa[claveFrase(x)]; return !t || ya - t > Usadas.MIN; }); }
function sinRepetir(l) {
  if (!l || !l.length) return l ? l[0] : undefined;
  Usadas.cargar();
  var ya = Date.now(), libres = l.filter(function (x) { var t = Usadas.mapa[claveFrase(x)]; return !t || ya - t > Usadas.MIN; }), x;
  if (libres.length) x = libres[Math.floor(Math.random() * libres.length)];
  else x = l.slice().sort(function (a, b) { return (Usadas.mapa[claveFrase(a)] || 0) - (Usadas.mapa[claveFrase(b)] || 0); })[0];
  Usadas.marcar(claveFrase(x));
  return x;
}


/* GUARDAR EN EL APARATO: la web y las voces se quedan guardadas (sw.js), así abre aunque falle internet
   y las voces suenan sin esperar. */
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
  try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) {}
}
/* Descarga de todas las voces, poco a poco y sin molestar. Solo en la tele: la marca tv.html
   (así los móviles no se bajan 60 MB). alAvance(hechas, total) */
/* Las páginas y archivos de la web (lo rellena herramientas/version.py) */
var ARCHIVOS_APP = ["bingo-comun.js", "bingo-frases.js", "bingo-mando.html", "bingo-tv.html", "bingo.css", "bingo.html", "blackjack.html", "cartas-mando.html", "cartas-motor.js", "cartas-tv.html", "cartas.html", "chinchon.html", "conexion.js", "dado-mando.html", "dado-red.js", "escoba.html", "familia.js", "frases.js", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512.png", "img/dictadora.png", "img/jefe-calero.png", "img/juanjo.png", "img/player404.png", "img/reina.png", "impostor-datos.js", "index.html", "mando.html", "manifest.json", "mentiroso.html", "mesa-frases.js", "mesa.css", "mesa.html", "mesa.js", "oca.html", "parchis-frases.js", "parchis.html", "piques.js", "precio-datos.js", "precio.html", "premios-datos.js", "premios-mando.html", "premios-tv.html", "premios.html", "quien.html", "renos-datos.js", "sw.js", "tv-quien.html", "tv.html", "voces/indice.js"];
var Precarga = { CACHE: 'familia-voces-1', activa: false,
  /* primero la web entera, para que abra cualquier juego aunque falle internet */
  guardarApp: function (base) {
    if (!ARCHIVOS_APP.length) return Promise.resolve();
    return caches.open('familia-app-1').then(function (c) {
      var lista = ARCHIVOS_APP.map(function (f) { return [base + f, base + f + '?g=' + Date.now(), {}]; })
        .concat(['https://unpkg.com/mqtt@4.3.7/dist/mqtt.min.js', 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'].map(function (u) { return [u, u, { mode: 'no-cors' }]; }));
      function uno() {
        var x = lista.shift(); if (!x) return Promise.resolve();
        return fetch(x[1], x[2]).then(function (r) { if (r.ok || r.type === 'opaque') return c.put(x[0], r); }).catch(function () {}).then(uno);
      }
      return Promise.all([uno(), uno(), uno()]);
    });
  },
  empezar: function (alAvance) {
    if (Precarga.activa || typeof VOCES === 'undefined' || !window.caches || !window.fetch) { if (alAvance) alAvance(-1, 0); return; }
    Precarga.activa = true;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    var base = location.href.split('#')[0].split('?')[0].replace(/[^\/]*$/, ''), todas = Object.keys(VOCES), total = todas.length;
    Precarga.guardarApp(base).then(function () { return caches.open(Precarga.CACHE); }).then(function (c) {
      return c.keys().then(function (ks) {
        var ya = {}; ks.forEach(function (r) { ya[r.url.split('?')[0]] = 1; });
        var faltan = todas.filter(function (k) { return !ya[base + 'voces/' + k + '.mp3']; }), hechas = total - faltan.length, fallos = 0;
        if (alAvance) alAvance(hechas, total);
        if (!faltan.length) return;
        function siguiente() {
          var k = faltan.shift(); if (!k) return Promise.resolve();
          var url = base + 'voces/' + k + '.mp3';
          return fetch(url).then(function (r) { if (!r.ok) throw 0; return c.put(url, r); })
            .then(function () { hechas++; if (alAvance) alAvance(hechas, total); }, function () { fallos++; if (fallos < 200) faltan.push(k); })
            .then(function () { return new Promise(function (ok) { setTimeout(ok, 30); }); })
            .then(siguiente);
        }
        return Promise.all([siguiente(), siguiente(), siguiente(), siguiente()]);
      });
    }).catch(function () { if (alAvance) alAvance(-1, 0); });
  }
};
// las demás páginas de la tele siguen descargando en silencio lo que falte
if (/^https?:$/.test(location.protocol) && !/\/tv(\.html)?$/.test(location.pathname)) {
  setTimeout(function () { try { if (localStorage.getItem('soy-la-tele') === '1') Precarga.empezar(); } catch (e) {} }, 6000);
}
