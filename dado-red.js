/* DADO EN EL MÓVIL (Oca y Parchís): la partida va en la tele/ordenador y cada uno tira el dado
   (y en el Parchís elige ficha) desde su móvil. Sala con código y QR, como el Bingo.
   El juego le da: DadoRed.iniciar({ juego, estado() → {t, accion:'tirar'|'elegir'|null, ops:[{i,txt}], dado, txt}, tirar(), elegir(i) })
   En la tele se activa solo; en el ordenador/móvil, con el botón de la pantalla de inicio. */
var DadoRed = {
  o: null, cliente: null, temas: null, codigo: null, activo: false, v: 0, ultimo: '',
  iniciar: function (o) {
    DadoRed.o = o;
    Mesa.alPintar = DadoRed.publicar; Mesa.alTirar = DadoRed.publicar;
    var tele = false; try { tele = sessionStorage.getItem('mesa-tele') === '1' || sessionStorage.getItem('dado-red') === '1'; } catch (e) {}
    if (tele) DadoRed.activar();
  },
  cargar: function (src, cb) { var s = document.createElement('script'); s.src = src; s.onload = cb; s.onerror = cb; document.head.appendChild(s); },
  activar: function () {
    if (DadoRed.activo) return; DadoRed.activo = true;
    try { sessionStorage.setItem('dado-red', '1'); } catch (e) {}
    var guardado = null; try { guardado = sessionStorage.getItem('dado-sala'); } catch (e) {}
    // sin sala guardada, el código sale al conectar: así es del servidor que ha respondido
    DadoRed.codigo = guardado;
    DadoRed.temas = null;
    DadoRed.error = false;
    DadoRed.repintar();
    var listos = 0, sigue = function () {
      if (++listos < 2) return;
      if (typeof mqtt === 'undefined') { DadoRed.error = true; return DadoRed.repintar(); }
      (function probar(n) {
        conectarBroker(DadoRed.codigo ? brokerDe(DadoRed.codigo) : 0, function (c) {
          if (!c) { DadoRed.codigo = null; DadoRed.error = n > 1; DadoRed.repintar(); return setTimeout(function () { probar(n + 1); }, n > 1 ? 3000 : 0); }   // sala nueva en otro servidor, sin rendirse
          if (!DadoRed.codigo) DadoRed.codigo = nuevoCodigo();
          try { sessionStorage.setItem('dado-sala', DadoRed.codigo); } catch (e) {}
          DadoRed.temas = temasDe('D' + DadoRed.codigo);
          DadoRed.cliente = c; DadoRed.error = false;
          c.subscribe(DadoRed.temas.sube, { qos: 1 });
          c.on('message', function (t, m) { try { DadoRed.recibir(JSON.parse(m.toString())); } catch (e) {} });
          c.on('connect', function () { DadoRed.ultimo = ''; DadoRed.publicar(); });
          DadoRed.ultimo = ''; DadoRed.publicar(); DadoRed.repintar();
          // por si a algún móvil se le ha perdido un mensaje, se repite el último cada 3 s
          setInterval(function () { if (DadoRed.paquete && c.connected) c.publish(DadoRed.temas.baja, DadoRed.paquete, { qos: 1, retain: true }); }, 3000);
        });
      })(1);
    };
    if (typeof mqtt === 'undefined') DadoRed.cargar('https://unpkg.com/mqtt@4.3.7/dist/mqtt.min.js', sigue); else sigue();
    if (typeof qrcode === 'undefined') DadoRed.cargar('https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js', function () { sigue(); DadoRed.repintar(); }); else sigue();
  },
  // vuelve a dibujar la pantalla actual para que salga el código
  repintar: function () {
    var caja = document.getElementById('dadoRed'); if (caja) caja.outerHTML = DadoRed.html(caja.getAttribute('data-grande') === '1');
  },
  url: function () { return location.href.replace(/[^\/]*([?#].*)?$/, '') + 'dado-mando.html?sala=' + DadoRed.codigo; },
  /* Cajita con el QR y el código. grande = pantalla de inicio */
  html: function (grande) {
    if (!DadoRed.activo) return '<div id="dadoRed" data-grande="' + (grande ? 1 : 0) + '"><button class="boton sec" onclick="DadoRed.activar()">📱 Tirar el dado desde los móviles</button></div>';
    var qr = '';
    if (typeof qrcode !== 'undefined' && DadoRed.codigo) { var q = qrcode(0, 'M'); q.addData(DadoRed.url()); q.make(); qr = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }); }
    return '<div id="dadoRed" class="dado-red ' + (grande ? 'grande' : '') + '" data-grande="' + (grande ? 1 : 0) + '">' + (qr ? '<div class="qr">' + qr + '</div>' : '') +
      '<div><b>📱 Dado en el móvil</b><br><span class="peq">' + (DadoRed.error ? 'Sin conexión. Reintentando…' : !DadoRed.codigo ? 'Conectando…' : grande ? 'Escanead el QR o entrad en<br>' + DadoRed.url().replace(/^https?:\/\//, '').replace(/\?.*$/, '') + ' con el código' : 'Código') + '</span>' +
      '<div class="cod">' + (DadoRed.codigo || '····') + '</div></div></div>';
  },
  estado: function () {
    var e = { juego: DadoRed.o.juego, inv: invitadosPublicos(), f: Mesa.fase || 'inicio', jug: Mesa.fase === 'inicio' ? [] : Mesa.jugadores, ganador: Mesa.ganadorId || null, sobra: Mesa.sobra(), rodando: Mesa.rodando, sale: Mesa.rodando ? Mesa.sale : null };
    if (Mesa.fase === 'inicio') {
      var n = Mesa.cuantos(), h = Mesa.cuantos('humano');
      e.jug = J.filter(function (p) { return Mesa.roles[p.id] !== 'fuera'; }).map(function (p) { return { id: p.id, maquina: Mesa.roles[p.id] === 'maquina' }; });
      e.max = Mesa.o.max || 0; e.puedeEmpezar = n >= Mesa.o.min && h > 0 && (!e.max || n <= e.max);
    }
    if (Mesa.fase === 'juego') { var g = DadoRed.o.estado(); for (var k in g) e[k] = g[k]; }
    return e;
  },
  publicar: function () {
    if (!DadoRed.cliente || !DadoRed.o) return;
    var e = DadoRed.estado(), j = JSON.stringify(e);
    if (j === DadoRed.ultimo) return;
    DadoRed.ultimo = j; e.v = ++DadoRed.v; DadoRed.paquete = JSON.stringify(e);
    DadoRed.cliente.publish(DadoRed.temas.baja, DadoRed.paquete, { qos: 1, retain: true });
  },
  recibir: function (m) {
    if (m.t === 'hola') { DadoRed.ultimo = ''; return DadoRed.publicar(); }   // un móvil nuevo pide cómo va la partida
    var e = DadoRed.estado();
    if (m.t === 'empezar' && e.f === 'inicio' && e.puedeEmpezar) return Mesa.empezar();
    if (m.t === 'otra' && e.f === 'fin') return Mesa.otra();
    if (m.t === 'juega' && e.sobra && e.f === 'inicio' && Mesa.roles[m.quien]) return Mesa.cambiarRol(m.quien, Mesa.roles[m.quien] === 'fuera' ? 'humano' : 'fuera');
    if (m.t === 'quien' && e.sobra && e.f === 'fin') return Mesa.elegirQuien();
    if (e.f !== 'juego' || m.id !== e.t) return;   // solo puede tirar a quien le toca
    if (m.t === 'tirar' && e.accion === 'tirar') DadoRed.o.tirar();
    if (m.t === 'elegir' && e.accion === 'elegir') DadoRed.o.elegir(m.i);
  }
};
