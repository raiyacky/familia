/* Piezas comunes de los juegos de mesa. ES5 para que funcione también en el navegador de la tele.
   - Elegir quién juega: cada personaje es 👤 persona, 🤖 máquina o no juega.
   - Pasar el móvil entre personas (solo si juegan 2 o más personas).
   - Dado, avisos, confeti, ganador.
   - Mando de la tele: flechas para moverse y OK para pulsar. */
var J = FAMILIA, app = document.getElementById('app'), voz = true;

function porId(id) { return personaDe(id); }   // familia o invitado
function av(p, t) { return '<div class="avatar" style="' + estiloAvatar(p) + ';--t:' + t + 'px"></div>'; }
function mostrar(h, clase) { app.innerHTML = '<section class="pantalla ' + (clase || '') + '">' + h + '</section>'; Mesa.enfocar(); if (Mesa.alPintar) Mesa.alPintar(); }
function decir(t, quien, encolar, urgente) { if (voz && t) Narrador.decir(t, quien, encolar, urgente); }
function azar(a) { return a[Math.floor(Math.random() * a.length)]; }
function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function alternarVoz() {
  voz = !voz; var b = document.getElementById('btnVoz'); b.textContent = voz ? '🔊 Voz' : '🔈 Voz'; b.classList.toggle('on', voz);
  if (voz) Narrador.decir('¡Voz activada!'); else { try { speechSynthesis.cancel(); } catch (e) {} try { if (Narrador.audio) Narrador.audio.pause(); } catch (e) {} }
}

/* ¿Ha tocado alguien la pantalla o el mando? (sin eso, el navegador no deja sonar nada) */
document.addEventListener('pointerdown', function () { Mesa.tocado = true; }, true);
document.addEventListener('keydown', function () { Mesa.tocado = true; }, true);

var Mesa = {
  juego: '', roles: {}, jugadores: [],   // jugadores: [{id, maquina}]
  ROL: { humano: '👤 Persona', maquina: '🤖 Máquina', fuera: '✖ No juega' },

  /* Pantalla de inicio de cada juego. o = { juego, etq, titulo, emoji, texto, min, alEmpezar(jugadores), extra }  */
  inicio: function (o) {
    Mesa.o = o; Mesa.juego = o.juego;
    if (typeof Piques !== 'undefined') Piques.ambiente(
      function () { return Mesa.fase === 'inicio' ? 'sala' : Mesa.fase === 'juego' ? 'juego' : null; },
      function () { return Mesa.fase === 'inicio' ? J.filter(function (p) { return Mesa.roles[p.id] !== 'fuera'; }).map(function (p) { return p.id; }) : Mesa.jugadores.map(function (j) { return j.id; }); },
      function () { return voz && Mesa.tocado; });
    var guard = null; try { guard = JSON.parse(localStorage.getItem('mesa-jugadores-' + o.juego)); } catch (e) {}
    if (!guard) { guard = {}; FAMILIA.forEach(function (p) { guard[p.id] = 'humano'; }); }   // de serie, juega la familia entera
    InvGuardados.cargar(); J = todos();
    J.forEach(function (p) { if (!guard[p.id]) guard[p.id] = 'humano'; });   // los nuevos, juegan
    Mesa.roles = guard;
    // en los juegos de 4, el que sobra empieza fuera (se cambia con un toque)
    for (var x = J.length - 1; o.max && x >= 0 && Mesa.cuantos() > o.max; x--) guard[J[x].id] = 'fuera';
    Mesa.pintarInicio();
  },
  pintarInicio: function () {
    Mesa.fase = 'inicio';
    var o = Mesa.o, n = Mesa.cuantos(), h = Mesa.cuantos('humano');
    mostrar('<div class="etq">' + o.etq + '</div><div style="font-size:46px;line-height:1">' + o.emoji + '</div><h1>' + o.titulo + '</h1>' +
      '<p class="texto">' + o.texto + '</p>' +
      '<div class="roles">' + J.map(function (p) {
        var r = Mesa.roles[p.id];
        return '<div class="rol ' + (r === 'fuera' ? 'fuera' : '') + '">' + av(p, 42) + '<div class="nom"><b>' + p.nombre + '</b><small>' + Mesa.ROL[r].replace(/^\S+ /, '') + '</small></div><div class="tres">' +
          ['humano', 'maquina', 'fuera'].map(function (op) {
            return '<button class="' + (r === op ? 'si' : '') + '" title="' + Mesa.ROL[op] + '" onclick="Mesa.cambiarRol(\'' + p.id + '\',\'' + op + '\')">' + Mesa.ROL[op].split(' ')[0] + '</button>';
          }).join('') + (p.invitado ? '<button title="Quitar invitado" onclick="Mesa.borrarInvitado(\'' + p.id + '\')">🗑️</button>' : '') + '</div></div>';
      }).join('') + '</div>' +
      '<div class="inv-nuevo"><input id="invNombre" maxlength="18" placeholder="Nombre del invitado" onkeydown="if(event.keyCode===13){Mesa.nuevoInvitado();event.stopPropagation();}">' +
        '<button class="boton sec" onclick="Mesa.nuevoInvitado()">➕ Añadir invitado</button></div>' +
      (o.max && n > o.max ? '<p class="peq" style="color:#ff9a9a">En este juego caben como mucho ' + o.max + ' jugadores: quita a alguien (✖)</p>' : '') +
      (Mesa.sobra() ? '<button class="boton sec" onclick="Mesa.rotar()">☕ Que descanse otro</button>' : '') +
      '<p class="peq">👤 juega una persona · 🤖 juega la máquina · ✖ no juega. ' + (o.min > 1 ? 'Hacen falta ' + o.min + ' jugadores como mínimo.' : 'Se puede jugar solo.') + '</p>' +
      (o.extra ? o.extra() : '') +
      (o.tele ? '<a class="boton sec" href="' + o.tele + '">📺 ¿Jugáis con la tele? Únete con el código</a>' : '') +
      '<button class="boton" autofocus ' + (n < o.min || (o.max && n > o.max) || (!h && !o.sinPersonas) ? 'disabled' : '') + ' onclick="Mesa.empezar()">' +
        (n < o.min ? 'FALTAN JUGADORES' : o.max && n > o.max ? 'COMO MUCHO ' + o.max + ' JUGADORES' : !h && !o.sinPersonas ? 'PON AL MENOS UNA PERSONA' : '¡A JUGAR! (' + n + ')') + '</button>', 'arriba');
  },
  /* Invitados: se añaden con su nombre y se quedan guardados en este dispositivo para los demás juegos */
  nuevoInvitado: function () {
    var c = document.getElementById('invNombre'), p = InvGuardados.añadir(c ? c.value : '');
    J = todos(); Mesa.roles[p.id] = 'humano'; Mesa.pintarInicio();
    decir(mf('invitado'));
  },
  borrarInvitado: function (id) { InvGuardados.quitar(id); J = todos(); delete Mesa.roles[id]; Mesa.pintarInicio(); },
  cambiarRol: function (id, op) {
    Mesa.roles[id] = op;
    var foco = document.activeElement && document.activeElement.getAttribute('onclick');
    Mesa.pintarInicio();
    if (foco) { var b = app.querySelector('[onclick="' + foco + '"]'); if (b) b.focus(); }
  },
  /* ¿Hay más gente que sitios y alguien descansando? */
  sobra: function () { return !!Mesa.o.max && J.length > Mesa.o.max && Mesa.cuantos() === Mesa.o.max; },
  otraRotando: function () { decir(MF.revancha[0]); Mesa.rotar(); Mesa.empezar(); },
  /* En los juegos de 4: entra el primero que descansaba y descansa el siguiente de la lista */
  rotar: function () {
    if (!Mesa.sobra()) return;
    var esta = function (x) { return Mesa.roles[J[(x + J.length) % J.length].id] === 'fuera'; }, i = 0;
    while (!esta(i) || esta(i - 1)) i++;   // el que lleva más tiempo descansando
    var k = i; do { k = (k + 1) % J.length; } while (Mesa.roles[J[k].id] === 'fuera');
    Mesa.roles[J[i].id] = 'humano'; Mesa.roles[J[k].id] = 'fuera'; Mesa.pintarInicio();
  },
  cuantos: function (tipo) { var n = 0; for (var k in Mesa.roles) if (personaDe(k) && (tipo ? Mesa.roles[k] === tipo : Mesa.roles[k] !== 'fuera')) n++; return n; },
  empezar: function () {
    try { localStorage.setItem('mesa-jugadores-' + Mesa.juego, JSON.stringify(Mesa.roles)); } catch (e) {}
    Mesa.jugadores = todos().filter(function (p) { return Mesa.roles[p.id] && Mesa.roles[p.id] !== 'fuera'; }).map(function (p) { return { id: p.id, maquina: Mesa.roles[p.id] === 'maquina' }; });
    Mesa.ultimoHumano = null; Mesa.fase = 'juego';
    Mesa.o.alEmpezar(Mesa.jugadores);
  },
  humanos: function () { return Mesa.jugadores.filter(function (j) { return !j.maquina; }).length; },

  /* Antes del turno secreto de una persona: si hay varias personas, pantalla de «pasa el móvil» */
  pasa: function (id, cb, siempre) {
    if (Mesa.humanos() < 2 || (!siempre && Mesa.ultimoHumano === id)) { Mesa.ultimoHumano = id; cb(); return; }
    Mesa.ultimoHumano = id; Mesa._cb = cb;
    var p = porId(id);
    mostrar('<div class="pasa"><div class="etq">TURNO SECRETO</div><h1 style="margin:10px 0 14px">Pasa el móvil a</h1>' + av(p, 130) +
      '<h1 style="margin-top:12px;font-size:28px">' + p.nombre + '</h1></div><p class="peq">🙈 Que nadie más mire la pantalla</p>' +
      '<button class="boton" autofocus onclick="Mesa._cb()">' + ((Mesa.o && Mesa.o.pasaTexto) || 'SOY YO, VER MIS CARTAS') + '</button>');
  },

  /* Dado en 3D: un cubo de verdad que salta, da vueltas y cae en el número. cb(n) al terminar */
  CARAS: { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] },
  GIRO: { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] },   // giro del cubo para que mire cada cara
  htmlDado: function (n, chico) {
    n = n || 1; var g = Mesa.GIRO[n], caras = '';
    for (var c = 1; c <= 6; c++) { var s = ''; for (var i = 0; i < 9; i++) s += '<i' + (Mesa.CARAS[c].indexOf(i) >= 0 ? ' class="v"' : '') + '></i>'; caras += '<div class="cara c' + c + '">' + s + '</div>'; }
    return '<div class="dado ' + (chico ? 'chico' : '') + (Mesa.rodando ? ' rueda' : '') + '" id="dado" data-n="' + n + '" data-rx="' + g[0] + '" data-ry="' + g[1] + '">' +
      '<div class="sombra"></div><div class="salto"><div class="cubo" style="transform:rotateX(' + g[0] + 'deg) rotateY(' + g[1] + 'deg)">' + caras + '</div></div></div>';
  },
  rodando: false,
  tirar: function (cb, trucado) {
    var el = document.getElementById('dado'), n = trucado || 1 + Math.floor(Math.random() * 6);
    if (!el) { cb(n); return; }
    Mesa.rodando = true; Mesa.sale = n; if (Mesa.alTirar) Mesa.alTirar();
    var cubo = el.querySelector('.cubo'), g = Mesa.GIRO[n], rx = +el.getAttribute('data-rx') || 0, ry = +el.getAttribute('data-ry') || 0;
    // dos o tres vueltas completas en cada eje, y cae justo en la cara que toca
    var tx = g[0] + 360 * (Math.floor(rx / 360) + 2 + Math.floor(Math.random() * 2)), ty = g[1] + 360 * (Math.floor(ry / 360) + 2 + Math.floor(Math.random() * 2));
    el.setAttribute('data-rx', tx); el.setAttribute('data-ry', ty); el.setAttribute('data-n', n);
    el.classList.remove('rueda'); void el.offsetWidth; el.classList.add('rueda');
    cubo.style.transition = 'transform 1.25s cubic-bezier(.2,.65,.25,1)';
    cubo.style.transform = 'rotateX(' + tx + 'deg) rotateY(' + ty + 'deg)';
    Mesa.ruido('dado', 0); Mesa.ruido('dado', 620); Mesa.ruido('toc', 980); Mesa.ruido('toc', 1180);
    setTimeout(function () { Mesa.rodando = false; el.classList.remove('rueda'); if (Mesa.alTirar) Mesa.alTirar(); cb(n); }, 1350);
  },

  /* Ruiditos sintetizados (sin archivos): dado, toc, boing, meta. Solo si la voz está activada */
  ruido: function (tipo, retraso) {
    if (!voz) return;
    setTimeout(function () {
      try {
        var C = Mesa._ac || (Mesa._ac = new (window.AudioContext || window.webkitAudioContext)()), t = C.currentTime;
        if (C.state === 'suspended') C.resume();
        var o = C.createOscillator(), g = C.createGain(); o.connect(g); g.connect(C.destination);
        if (tipo === 'dado' || tipo === 'toc') {   // golpe seco de madera
          o.type = 'triangle'; o.frequency.setValueAtTime(tipo === 'dado' ? 420 : 300, t); o.frequency.exponentialRampToValueAtTime(90, t + .08);
          g.gain.setValueAtTime(tipo === 'dado' ? .35 : .2, t); g.gain.exponentialRampToValueAtTime(.001, t + .11); o.start(t); o.stop(t + .12);
        } else if (tipo === 'boing') {
          o.type = 'sine'; o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(620, t + .12); o.frequency.exponentialRampToValueAtTime(140, t + .45);
          g.gain.setValueAtTime(.3, t); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.start(t); o.stop(t + .5);
        } else if (tipo === 'meta') {
          o.type = 'square'; [523, 659, 784, 1047].forEach(function (f, i) { o.frequency.setValueAtTime(f, t + i * .09); });
          g.gain.setValueAtTime(.08, t); g.gain.setValueAtTime(.08, t + .34); g.gain.exponentialRampToValueAtTime(.001, t + .6); o.start(t); o.stop(t + .6);
        } else if (tipo === 'paso') {
          o.type = 'sine'; o.frequency.setValueAtTime(880, t); g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .05); o.start(t); o.stop(t + .06);
        }
      } catch (e) {}
    }, retraso || 0);
  },

  aviso: function (t, ms) {
    var v = document.querySelector('.aviso'); if (v) v.remove();
    var d = document.createElement('div'); d.className = 'aviso'; d.innerHTML = t; document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.remove(); }, ms || 2600);
  },

  /* Pantalla final con el ganador */
  ganador: function (id, detalle, otra) {
    var p = porId(id); Mesa.fase = 'fin'; Mesa.ganadorId = id;
    decir(mf('gana', p.nombre)); decir(reaccionDe(id), id, true);
    mostrar('<div class="etq">FIN DE LA PARTIDA</div><div class="cuerpos"><img src="' + p.img + '" style="--c:' + p.color + '"></div>' +
      '<h1>¡Gana ' + p.nombre + '!</h1>' + (detalle || '') +
      '<div class="botones"><button class="boton" autofocus onclick="Mesa.otra()">OTRA PARTIDA</button>' +
      (Mesa.sobra() ? '<button class="boton sec" onclick="Mesa.otraRotando()">☕ OTRA, Y DESCANSA OTRO</button>' : '') +
      '<a class="boton sec" href="mesa.html">← JUEGOS</a></div>');
    Mesa._otra = otra;
    confeti([p.color], 220);
  },
  otra: function () { decir(MF.revancha[0]); Mesa.fase = 'juego'; if (Mesa._otra) Mesa._otra(); else Mesa.pintarInicio(); },

  /* Mando de la tele / teclado: flechas para moverse entre botones y OK para pulsar */
  focos: function () {
    var l = app.querySelectorAll('button:not([disabled]),a[href],[data-sel],input'), r = [];
    for (var i = 0; i < l.length; i++) if (l[i].offsetParent !== null || l[i].getClientRects().length) r.push(l[i]);
    return r;
  },
  enfocar: function () {
    if (!Mesa.teclado) return;
    var a = app.querySelector('[autofocus]') || Mesa.focos()[0];
    if (a) try { a.focus(); } catch (e) {}
  },
  teclado: (function () { try { return sessionStorage.getItem('mesa-tele') === '1'; } catch (e) { return false; } })()   // en la tele, mando desde el principio
};

document.addEventListener('keydown', function (e) {
  var k = e.keyCode, l = Mesa.focos(); if (!l.length) return;
  if ([37, 38, 39, 40, 13].indexOf(k) < 0) return;
  Mesa.teclado = true;
  var a = document.activeElement, i = l.indexOf(a);
  if (k === 13) { if (i >= 0) { e.preventDefault(); a.click(); } else { l[0].focus(); e.preventDefault(); } return; }
  e.preventDefault();
  if (i < 0) { l[0].focus(); return; }
  // El más cercano en la dirección de la flecha
  var ra = a.getBoundingClientRect(), cx = ra.left + ra.width / 2, cy = ra.top + ra.height / 2, mejor = null, md = 1e9;
  l.forEach(function (b) {
    if (b === a) return;
    var r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, dx = x - cx, dy = y - cy, d;
    if (k === 37 && dx >= -2) return; if (k === 39 && dx <= 2) return; if (k === 38 && dy >= -2) return; if (k === 40 && dy <= 2) return;
    d = (k === 37 || k === 39) ? Math.abs(dx) + Math.abs(dy) * 2.5 : Math.abs(dy) + Math.abs(dx) * 2.5;
    if (d < md) { md = d; mejor = b; }
  });
  if (mejor) mejor.focus();
});

var confetiId = 0;
function confeti(colores, cuantos) {
  var c = document.getElementById('confeti'); if (!c) return;
  cuantos = cuantos || 150;
  var yo = ++confetiId, x = c.getContext('2d'), dpr = window.devicePixelRatio || 1;
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  var paleta = colores.concat(['#ffd36b', '#fff1c1', '#ffffff', '#39ff88']), ps = [];
  for (var i = 0; i < cuantos; i++) ps.push({ x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * .5, vx: (Math.random() - .5) * 2, vy: Math.random() * 2 + 1.5,
    r: Math.random() * 7 + 4, g: Math.random() * 6, vg: (Math.random() - .5) * .3, col: paleta[Math.floor(Math.random() * paleta.length)] });
  var f = 0;
  (function anim() {
    if (yo !== confetiId) return;
    x.clearRect(0, 0, innerWidth, innerHeight);
    ps.forEach(function (p) { p.vy += .04; p.x += p.vx + Math.sin(f / 15 + p.g) * .6; p.y += p.vy; p.g += p.vg;
      x.save(); x.translate(p.x, p.y); x.rotate(p.g); x.fillStyle = p.col; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); });
    if (++f < 300) requestAnimationFrame(anim); else x.clearRect(0, 0, innerWidth, innerHeight);
  })();
}

/* ---------- Baraja española de 40 cartas (Chinchón y Mentiroso) ---------- */
var PALOS = [
  { id: 'o', nombre: 'oros', e: '🪙', c: '#b8860b' },
  { id: 'c', nombre: 'copas', e: '🏆', c: '#c0262d' },
  { id: 'e', nombre: 'espadas', e: '⚔️', c: '#1f5fa8' },
  { id: 'b', nombre: 'bastos', e: '🪵', c: '#2f7d32' }
];
var NUMEROS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12];
var FIGURA = { 10: ['S', 'Sota'], 11: ['C', 'Caballo'], 12: ['R', 'Rey'] };
var NOMBRE_NUM = { 1: 'Ases', 2: 'Doses', 3: 'Treses', 4: 'Cuatros', 5: 'Cincos', 6: 'Seises', 7: 'Sietes', 10: 'Sotas', 11: 'Caballos', 12: 'Reyes' };
function nuevaBaraja() { var b = []; PALOS.forEach(function (p, pi) { NUMEROS.forEach(function (n, ni) { b.push({ p: pi, n: n, r: ni, k: p.id + n }); }); }); return barajar(b); }
function paloDe(c) { return PALOS[c.p]; }
function htmlCarta(c, o) {
  o = o || {};
  if (o.dorso) return '<div class="carta dorso" style="' + (o.w ? '--w:' + o.w + 'px' : '') + '"></div>';
  var p = paloDe(c), f = FIGURA[c.n], et = f ? f[0] : c.n;
  return '<div class="carta ' + (o.clase || '') + '" style="--pc:' + p.c + ';' + (o.w ? '--w:' + o.w + 'px' : '') + '"' + (o.attr || '') + '>' +
    '<span class="n">' + et + '</span><span class="p">' + p.e + '</span>' + (f ? '<span class="f">' + f[1] + '</span>' : '') + '<span class="n2">' + et + '</span></div>';
}
/* Carta grande del número que se está jugando en el Mentiroso */
function htmlCartaRonda(num, w) {
  if (!num) return '<div class="carta ronda nueva" style="--w:' + w + 'px"><span class="p">?</span><span class="f">NÚMERO NUEVO</span></div>';
  var f = FIGURA[num], et = f ? f[0] : num;
  return '<div class="carta ronda" style="--w:' + w + 'px"><span class="n">' + et + '</span><span class="p">' + et + '</span><span class="f">' + NOMBRE_NUM[num].toUpperCase() + '</span><span class="n2">' + et + '</span></div>';
}
/* Números de los que se tienen las cuatro cartas (se pueden quitar de la mano) */
function cuatroIguales(mano) { var c = {}, r = []; mano.forEach(function (x) { c[x.n] = (c[x.n] || 0) + 1; }); for (var n in c) if (c[n] === 4) r.push(+n); return r; }
function nombreCarta(c) { var f = FIGURA[c.n]; return (f ? f[1] : c.n) + ' de ' + paloDe(c).nombre; }
