/* GUARDAR EN EL APARATO (service worker)
   - Voces (voces/*.mp3): se guardan para siempre y salen de ahí sin esperar. Cada archivo es una frase concreta
     (el nombre lleva una huella del texto), así que nunca se quedan viejas: se ignora el ?v=.
   - Páginas, js, css e imágenes: primero se piden a internet (para tener siempre la última versión);
     si no hay internet o tarda mucho, salen de lo guardado. */
var APP = 'familia-app-1', VOCES = 'familia-voces-1';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== APP && k !== VOCES; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function sinVersion(url) { return url.split('?')[0].split('#')[0]; }

/* Safari pide los audios a trozos (Range): se le da el trozo que pide */
function trozo(resp, range) {
  return resp.arrayBuffer().then(function (buf) {
    var m = /bytes=(\d*)-(\d*)/.exec(range || ''), total = buf.byteLength;
    if (!m) return new Response(buf, { status: 200, headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(total) } });
    var ini = m[1] === '' ? Math.max(0, total - (+m[2] || 0)) : +m[1], fin = m[1] !== '' && m[2] !== '' ? Math.min(+m[2], total - 1) : total - 1;
    if (ini >= total) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
    return new Response(buf.slice(ini, fin + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(fin - ini + 1), 'Content-Range': 'bytes ' + ini + '-' + fin + '/' + total, 'Accept-Ranges': 'bytes' } });
  });
}

function voz(req) {
  var clave = sinVersion(req.url), range = req.headers.get('range');
  return caches.open(VOCES).then(function (c) {
    return c.match(clave).then(function (r) {
      if (r) return range ? trozo(r, range) : r;
      return fetch(clave).then(function (n) {
        if (n.ok) { var copia = n.clone(); c.put(clave, copia); }
        return range && n.ok ? trozo(n.clone(), range) : n;
      });
    });
  });
}

function app(req) {
  return caches.open(APP).then(function (c) {
    var clave = sinVersion(req.url);
    var red = fetch(req).then(function (n) {
      // una respuesta que viene de una redirección no se puede devolver tal cual a una navegación
      if (n.redirected) n = new Response(n.body, { status: n.status, statusText: n.statusText, headers: n.headers });
      if (n.ok || n.type === 'opaque') c.put(clave, n.clone());
      return n;
    });
    // si internet tarda más de 4 s, lo guardado (si lo hay)
    var espera = new Promise(function (ok) { setTimeout(ok, 4000); }).then(function () { return c.match(clave); });
    return Promise.race([red.catch(function () { return null; }), espera]).then(function (r) {
      if (r) return r;
      return red.catch(function () { return c.match(clave); }).then(function (r2) { return r2 || Response.error(); });
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u = new URL(req.url);
  if (u.origin === location.origin && /\/voces\/[^\/]+\.mp3$/.test(u.pathname)) return e.respondWith(voz(req));
  // la propia web y las dos librerías de fuera (mqtt y el QR)
  if (u.origin === location.origin || /unpkg\.com|cdn\.jsdelivr\.net/.test(u.host)) e.respondWith(app(req));
});
