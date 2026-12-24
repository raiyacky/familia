/* Conexión entre la tele y los móviles a través de un servidor MQTT público y gratuito.
   La primera letra del código de sala indica qué servidor se usa, para que todos coincidan. */
var BROKERS = [
  { url: 'wss://broker.hivemq.com:8884/mqtt' },
  { url: 'wss://broker.emqx.io:8084/mqtt' },
  { url: 'wss://mqtt.eclipseprojects.io:443/mqtt' },
  { url: 'wss://public.cloud.shiftr.io:443', username: 'public', password: 'public' }
];
var LETRAS_BROKER = ['ABCDEFGH', 'JKMNPQRS', 'TUVW', 'XYZ'];
var LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
var brokerGanador = 2;   // el último que respondió a la tele

function nuevoCodigo(b) {
  var L = LETRAS_BROKER[brokerGanador], c = L.charAt(Math.floor(Math.random() * L.length));
  for (var i = 0; i < 3; i++) c += LETRAS.charAt(Math.floor(Math.random() * LETRAS.length));
  return c;
}
/* 10 + nº de servidor = «ese en concreto» (sala que ya existe); 0 o 1 = «el primero que responda» (sala nueva) */
function brokerDe(codigo) {
  for (var i = 0; i < LETRAS_BROKER.length; i++) if (LETRAS_BROKER[i].indexOf(codigo.charAt(0)) >= 0) return 10 + i;
  return 10;
}
function temasDe(codigo) {
  var base = 'juegos-familia-navidad-2026/' + codigo;
  return { sube: base + '/sube', baja: base + '/baja' };
}

/* Dirección corta para escribir en la tele (la misma para los dos juegos).
   Devuelve null dentro de Claude, donde la tele no se puede conectar. */
function dentroDeClaude() { return /claude/i.test(location.hostname + ' ' + (document.referrer || '')); }
function urlTele() {
  if (dentroDeClaude()) return null;
  var base = location.href.replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
  var local = location.protocol === 'file:' || /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname);
  return (base + (local ? 'tv.html' : 'tv')).replace(/^https?:\/\//, '').replace(/^www\./, '');
}
function htmlTele() {
  var u = urlTele();
  if (!u) return '<p class="texto" style="background:rgba(255,255,255,.1);padding:12px 14px;border-radius:12px">📺 Dentro de Claude la tele no se puede conectar. Funcionará cuando la app esté subida a internet; de momento, jugad pasando un móvil.</p>';
  return '<p class="texto"><b>1.</b> En el navegador de la tele escribe:</p>' +
    '<p style="background:#fff;color:#1a0620;padding:10px 16px;border-radius:12px;font:800 18px ui-monospace,Menlo,Consolas,monospace;word-break:break-all">' + u + '</p>' +
    '<p class="texto" style="font-size:13px;opacity:.65">Guárdala en favoritos de la tele y la próxima vez es un clic. Ahí se elige el juego con el mando.</p>';
}

/* RECUPERAR EL SITIO: si a alguien se le cierra la página del móvil a mitad de partida, toca su personaje y sigue donde estaba.
   Lo usan todos los mandos; la tele, al recibir «vuelvo», cambia el móvil viejo por el nuevo. */
var vuelvo = 0;   // hora a la que he pedido recuperar mi sitio
function pideVolver() { return Date.now() - vuelvo < 8000; }
function msgUnir(id) { var m = { t: 'unir', id: id }; if (pideVolver()) m.vuelvo = 1; return typeof unirCon === 'function' ? unirCon(id, m) : m; }
function cerrarVolver() { var d = document.getElementById('volver'); if (d) d.parentNode.removeChild(d); }
function siSoyYo(id) { cerrarVolver(); vuelvo = Date.now(); elegir(id); }
function volverComo(id) {   // va por encima de la página, para que no se borre si la tele manda novedades
  cerrarVolver();
  var p = porId(id), d = document.createElement('div'); d.id = 'volver';
  d.style.cssText = 'position:fixed;top:0;right:0;bottom:0;left:0;z-index:999;background:rgba(8,2,20,.94);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:24px;text-align:center';
  d.innerHTML = av(p, 110) + '<h1>¿Eres ' + p.nombre + '?</h1><p class="texto">Si se te ha cerrado la página, recuperas tu sitio en este móvil. Si no eres tú… ¡no hagas trampas! 😏</p>' +
    '<button class="boton" onclick="siSoyYo(\'' + id + '\')">SÍ, SOY YO</button><button class="boton sec" onclick="cerrarVolver()">No</button>';
  document.body.appendChild(d);
}
function htmlVolver(ids) {
  var ya = {};
  return '<p class="texto">¿Estabas jugando y se te ha cerrado? Toca tu personaje. Si no, espera a la siguiente.</p><div class="rejilla">' + ids.filter(function (id) { return porId(id) && !ya[id] && (ya[id] = 1); }).map(function (id) {
    return '<button onclick="volverComo(\'' + id + '\')">' + av(porId(id), 84) + porId(id).nombre + '</button>'; }).join('') + '</div>';
}
function valores(o) { var l = []; for (var k in o) l.push(o[k]); return l; }

/* Conecta al servidor b. cb(cliente) si conecta; cb(null) si no lo consigue en 8 s. */
function conectarBroker(b, cb) {
  var listo = false, cs = [], lista = b >= 10 ? [b - 10] : BROKERS.map(function (x, i) { return i; });
  function cerrar(menos) { cs.forEach(function (c) { if (c !== menos) try { c.end(true); } catch (e) {} }); }
  var t = setTimeout(function () { if (!listo) { listo = true; cerrar(); cb(null); } }, 8000);
  lista.forEach(function (i) {
    try {
      var o = { clientId: 'jf_' + Math.random().toString(16).slice(2, 10), keepalive: 30, reconnectPeriod: 2000, connectTimeout: 7000, clean: true };
      if (BROKERS[i].username) { o.username = BROKERS[i].username; o.password = BROKERS[i].password; }
      var c = mqtt.connect(BROKERS[i].url, o);
      cs.push(c);
      c.on('error', function () {});
      c.on('connect', function () { if (listo) return; listo = true; clearTimeout(t); brokerGanador = i; cerrar(c); cb(c); });
    } catch (e) {}
  });
}

/* VOCES: el presentador y cada personaje con su propia voz.
   - Elige las voces más naturales del dispositivo ("Mejorada/Premium/Natural/Neural")
     y evita las robóticas tipo Loquendo (Eddy, Flo, Grandpa, Rocko...).
   - Cada personaje: voz de hombre o mujer + su tono y su velocidad.
   - Habla a trozos: chispa en las exclamaciones, pausa dramática en los "…".
   Uso: Narrador.decir(texto)                      → presentador (corta lo anterior)
        Narrador.decir(texto, 'jefe')              → con la voz de El Jefe Calero
        Narrador.decir(texto, 'reina', true)       → lo dice cuando acabe lo anterior */
/* El «¡Buenas noches!» solo la primera vez que se abre un juego en la tele; después, cada juego entra con lo suyo */
function saludoTele(primeraVez, otrasVeces) {
  var ya = false;
  try { ya = !!sessionStorage.getItem('tele_saludo'); sessionStorage.setItem('tele_saludo', '1'); } catch (e) {}
  return ya ? otrasVeces : primeraVez;
}
var Narrador = {
  M: [], F: [], X: [],
  turno: 0, cola: [], hablando: false,
  perfiles: {
    presentador: { g: 'm', alt: 0, rate: 1.08, pitch: 1.0 },
    jefe:        { g: 'm', alt: 0, rate: .92,  pitch: .74 },
    reina:       { g: 'f', alt: 0, rate: .98,  pitch: 1.02 },
    dictadora:   { g: 'f', alt: 1, rate: 1.12, pitch: 1.22 },
    player404:   { g: 'm', alt: 1, rate: 1.18, pitch: 1.28 },
    juanjo:      { g: 'm', alt: 0, rate: 1.0,  pitch: .88 }
  },
  puntos: function (v) {
    var n = (v.name + ' ' + (v.voiceURI || '')).toLowerCase(), s = 0;
    if (/^es[-_]es/i.test(v.lang)) s += 40; else if (/^es/i.test(v.lang)) s += 10; else return -1;
    if (/natural|neural|online|premium|enhanced|mejorad|siri/.test(n)) s += 50;
    if (/google/.test(n)) s += 25;
    if (/compact|eloquence|espeak|grandpa|grandma|abuel|rocko|shelley|flo\b|reed|sandy|eddy|bells|bubbles|organ|zarvox|whisper|trinoids|bahh|boing|jester|superstar|wobble/.test(n)) s -= 60;
    if (v.localService === false) s += 3;
    return s;
  },
  genero: function (v) {
    var n = (v.name + ' ' + (v.voiceURI || '')).toLowerCase();
    if (/jorge|pablo|alvaro|álvaro|juan|diego|carlos|enrique|raul|raúl|dario|darío|sergio|jaime|arnau|elias|saul|teo\b|nil\b|male|hombre/.test(n) && !/female/.test(n)) return 'm';
    if (/monica|mónica|paulina|helena|laura|marisol|elvira|lucia|lucía|carmen|sara|conchita|ximena|dalia|marta|isabel|abril|estrella|irene|vera|triana|laia|lia\b|female|mujer/.test(n)) return 'f';
    return 'x';
  },
  elegir: function () {
    if (!window.speechSynthesis) return;
    var vs = speechSynthesis.getVoices().filter(function (v) { return Narrador.puntos(v) > 0; })
      .sort(function (a, b) { return Narrador.puntos(b) - Narrador.puntos(a); });
    Narrador.M = []; Narrador.F = []; Narrador.X = [];
    vs.forEach(function (v) { Narrador[Narrador.genero(v).toUpperCase()].push(v); });
    Narrador.voz = vs[0] || null;
  },
  /* Devuelve { voz, pitch } para un perfil; si no hay voz del género pedido, ajusta el tono */
  vozDe: function (pf) {
    var mismo = pf.g === 'm' ? Narrador.M : Narrador.F, otro = pf.g === 'm' ? Narrador.F : Narrador.M;
    var l = mismo.concat(Narrador.X), v = l[pf.alt] || l[0], tono = pf.pitch;
    if (!v) { v = otro[0] || null; if (v) tono = pf.g === 'm' ? tono * .78 : tono * 1.22; }
    return { voz: v, pitch: Math.max(.1, Math.min(2, tono)) };
  },
  /* Grabaciones: cada trozo de frase grabado está en voces/<quien>-<hash>.mp3 (ver voces/indice.js) */
  clave: function (quien, t) {
    var h = 0x811c9dc5;
    for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return quien + '-' + ('0000000' + h.toString(16)).slice(-8);
  },
  audio: null,
  limpiar: function (txt) {
    return String(txt).replace(/\.\.\./g, '…')
      .replace(/[☀-➿️‍]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]/g, '')
      .replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
  },
  /* La frase entera grabada de una vez (suena mucho más natural que por trozos) */
  entera: function (txt, quien) {
    var t = Narrador.limpiar(txt), k = Narrador.clave(quien || 'presentador', t);
    return { t: t, k: k, clip: (typeof VOCES !== 'undefined' && VOCES[k]) ? 'voces/' + k + '.mp3' + (typeof VOCES_V !== 'undefined' ? '?v=' + VOCES_V : '') : null };
  },
  trocear: function (txt, pf, quien) {
    var e = Narrador.entera(txt, quien);
    if (e.clip) return [{ t: e.t, clip: e.clip, voz: null, rate: 1, pitch: 1, pausa: 120 }];
    var limpio = Narrador.limpiar(txt);
    var trozos = limpio.match(/[^.!?…]+[.!?…]*/g) || [], out = [], vt = Narrador.vozDe(pf);
    trozos.forEach(function (t) {
      t = t.replace(/^\s+|\s+$/g, '');
      if (!t || !/[0-9a-záéíóúüñ]/i.test(t)) return;
      var fin = t.charAt(t.length - 1), r = (Math.random() - .5) * .06, rf = 1 + r, tf = 1 + r, pausa = 170;
      if (fin === '…') { rf = .86; tf = .96; pausa = 700; }          // suspense
      else if (fin === '!') { rf = 1.06 + r; tf = 1.1 + r; pausa = 260; } // subidón
      else if (fin === '?') { rf = .97; tf = 1.08; pausa = 350; }
      var k = Narrador.clave(quien || 'presentador', t), clip = (typeof VOCES !== 'undefined' && VOCES[k]) ? 'voces/' + k + '.mp3' + (typeof VOCES_V !== 'undefined' ? '?v=' + VOCES_V : '') : null;
      out.push({ t: t, clip: clip, voz: vt.voz, rate: pf.rate * rf, pitch: Math.max(.1, Math.min(2, vt.pitch * tf)), pausa: clip ? Math.round(pausa * .6) : pausa });
    });
    return out;
  },
  /* En iPhone, aviso una vez de que el modo silencio también calla las voces */
  aviso: function () {
    if (Narrador.avisado || !/iPhone|iPad|iPod/.test(navigator.userAgent)) return;
    Narrador.avisado = true;
    var d = document.createElement('div');
    d.innerHTML = '🔊 ¿No oyes las voces? Quita el <b>modo silencio</b> del iPhone (el botón del lateral) y sube el volumen.';
    d.style.cssText = 'position:fixed;z-index:99;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));padding:12px 14px;border-radius:14px;' +
      'background:rgba(20,10,30,.94);border:1px solid rgba(255,255,255,.25);color:#fff;font:600 14px/1.35 -apple-system,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.5)';
    d.onclick = function () { d.remove(); };
    document.body.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.remove(); }, 7000);
  },
  decir: function (txt, quien, encolar, urgente) {
    if (!window.speechSynthesis || !txt) return;
    if (!Narrador.voz) Narrador.elegir();
    // Safari 16.4+: que suene como un vídeo, aunque el iPhone esté en silencio
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    var q = Narrador.perfiles[quien] ? quien : 'presentador';
    var partes = Narrador.trocear(txt, Narrador.perfiles[q], q);
    /* Prioridades: nada se corta a medias. Lo que suena, termina.
       Los personajes van primero. Lo nuevo del presentador sustituye a lo que tenía pendiente (sin cortar lo que ya dice);
       si tiene que esperar demasiado, ya no viene a cuento y se salta. */
    var pers = q !== 'presentador', fid = ++Narrador.frases;
    /* Urgente (las bolas del bingo, el veredicto de una línea): va la primera de la cola, en cuanto termine
       la frase que esté sonando. Una bola nueva quita la anterior si aún no se ha dicho. */
    if (urgente) {
      partes.forEach(function (p) { p.pers = true; p.urg = true; p.fid = fid; });
      Narrador.cola = partes.concat(Narrador.cola.filter(function (p) { return !p.urg; }));
      if (!Narrador.hablando) Narrador.siguiente(Narrador.turno);
      return;
    }
    partes.forEach(function (p) { p.pers = pers; p.fid = fid; if (!pers) p.caduca = Date.now() + 9000; });
    if (!encolar && !pers) {   // lo pendiente del presentador se queda viejo (lo que ya suena, termina)
      var sonando = Narrador.actual && Narrador.hablando ? Narrador.actual.fid : -1;
      Narrador.cola = Narrador.cola.filter(function (p) { return p.pers || p.fid === sonando; });
    }
    if (pers) {   // los personajes, delante de lo que tenga pendiente el presentador
      var i = 0; while (i < Narrador.cola.length && Narrador.cola[i].pers) i++;
      Narrador.cola = Narrador.cola.slice(0, i).concat(partes, Narrador.cola.slice(i));
    } else Narrador.cola = Narrador.cola.concat(partes);
    if (!Narrador.hablando) Narrador.siguiente(Narrador.turno);
  },
  /* Tele: ¿deja el navegador sonar sin pulsar nada? Prueba con un audio casi sin volumen.
     Si sí, llama a cb() (y nos saltamos el «PULSA OK»). */
  probarAutoplay: function (cb) {
    try {
      var ks = typeof VOCES !== 'undefined' ? Object.keys(VOCES) : [];
      if (!ks.length) return;
      var a = new Audio('voces/' + ks[0] + '.mp3'); a.volume = 0.001;
      var pr = a.play();
      if (pr && pr.then) pr.then(function () { a.pause(); cb(); }, function () {});
    } catch (e) {}
  },
  frases: 0, actual: null, saltada: 0,
  siguiente: function (yo) {
    if (yo !== Narrador.turno) return;
    var p = Narrador.cola.shift();
    // presentador que ha esperado demasiado: se salta la frase entera
    while (p && !p.pers && (p.fid === Narrador.saltada || (p.caduca && Date.now() > p.caduca && (!Narrador.actual || Narrador.actual.fid !== p.fid)))) { Narrador.saltada = p.fid; p = Narrador.cola.shift(); }
    if (!p) { Narrador.hablando = false; Narrador.actual = null; return; }
    Narrador.actual = p;
    Narrador.hablando = true;
    var hecho = false;
    function fin() { if (hecho) return; hecho = true; setTimeout(function () { Narrador.siguiente(yo); }, p.pausa); }
    function sintetica() { Narrador.hablarSintetico(p, fin); }
    if (p.clip) {
      // Grabación realista: suena aunque el iPhone esté en silencio
      try {
        var a = Narrador.audio || (Narrador.audio = new Audio());
        a.onended = fin; a.onerror = function () { if (!hecho && yo === Narrador.turno) sintetica(); };
        a.src = p.clip;
        var pr = a.play();
        if (pr && pr.catch) pr.catch(function () { if (!hecho && yo === Narrador.turno) sintetica(); });
        setTimeout(fin, 7000 + p.t.length * 100);
      } catch (e) { sintetica(); }
      return;
    }
    sintetica();
  },
  /* Voz del propio móvil o tele, para lo que no está grabado */
  hablarSintetico: function (p, fin) {
    if (!window.speechSynthesis) { fin(); return; }
    Narrador.aviso();
    try {
      var u = new SpeechSynthesisUtterance(p.t);
      u.lang = (p.voz && p.voz.lang) || 'es-ES'; if (p.voz) u.voice = p.voz;
      u.rate = p.rate; u.pitch = p.pitch;
      u.onend = fin; u.onerror = fin;
      speechSynthesis.speak(u);
    } catch (e) { fin(); }
    setTimeout(fin, 1800 + p.t.length * 120 / p.rate);   // por si el navegador no avisa al terminar
  }
};
if (window.speechSynthesis) {
  Narrador.elegir();
  speechSynthesis.onvoiceschanged = Narrador.elegir;
}

/* EN LA TELE NADA SE SALE: si con mucha gente (o en una tele pequeña) una pantalla no cabe, se encoge lo justo.
   Se mide con offset*, que no hace caso de las animaciones. */
function encajar(sel) {
  var l = document.querySelectorAll(sel);
  for (var n = 0; n < l.length; n++) {
    var s = l[n], W = s.clientWidth, H = s.clientHeight, a = 1e9, b = -1e9, i = 1e9, d = -1e9;
    if (!W || !H) continue;
    for (var k = 0; k < s.children.length; k++) {
      var c = s.children[k]; if (!c.offsetWidth || /^(fixed|absolute)$/.test(getComputedStyle(c).position)) continue;
      a = Math.min(a, c.offsetTop); b = Math.max(b, c.offsetTop + c.offsetHeight);
      i = Math.min(i, c.offsetLeft); d = Math.max(d, c.offsetLeft + c.offsetWidth);
    }
    // el contenido va centrado, así que manda el lado que más se salga
    var alto = 2 * Math.max(H / 2 - a, b - H / 2), ancho = 2 * Math.max(W / 2 - i, d - W / 2), f = Math.min(1, H * .97 / alto, W * .98 / ancho);
    s.style.transform = f < .995 ? 'scale(' + f.toFixed(3) + ')' : '';
  }
}
