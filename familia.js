/* Los jugadores de la familia: los usan el menú y los juegos.
   cara: dónde está la cabeza dentro de la imagen (0–1), para recortar avatares redondos. */
const FAMILIA = [
  { id: "jefe",      nombre: "El Jefe Calero", corto: "Papá",          img: "img/jefe-calero.png", color: "#e3242b", cara: { x: .51, y: .17 } },
  { id: "reina",     nombre: "La Reina",       corto: "Mamá",          img: "img/reina.png",       color: "#ff8fb1", cara: { x: .57, y: .15 } },
  { id: "dictadora", nombre: "La Dictadora",   corto: "La Dictadora",  img: "img/dictadora.png",   color: "#e9c46a", cara: { x: .47, y: .16 } },
  { id: "player404", nombre: "Player 404",     corto: "Player 404",    img: "img/player404.png",   color: "#39ff88", cara: { x: .51, y: .15 } },
];

/* Lo que dice cada uno, con su propia voz, cuando le toca ganar en los juegos */
const REACCIONES = {
  dictadora: ["Era evidente. Aquí mando yo.", "Esto no se negocia.", "Lo acepto, porque lo digo yo.", "Silencio en la sala, que hablo yo."],
  player404: ["Yo no he tocado nada.", "Ha sido culpa del internet.", "Error cuatrocientos cuatro: culpa no encontrada.", "¿Habéis probado a reiniciar la votación?"],
  reina:     ["¿Yo? Si yo no he hecho nada.", "Ay, qué cosas tenéis.", "Bueno, pero ¿habéis comido?", "Ya lo hago yo, como siempre."],
  jefe:      ["¡Esto en mis tiempos no pasaba!", "¡Árbitro, esto es penalti!", "Pregúntale a tu madre.", "Yo ya estoy jubilado de esto."],
};
function reaccionDe(id) { const r = REACCIONES[id] || []; return r[Math.floor(Math.random() * r.length)]; }

/* Estilo para un avatar redondo centrado en la cara */
function estiloAvatar(p, zoom = 3.2) {
  const px = ((p.cara.x * zoom - .5) / (zoom - 1)) * 100;
  const alto = zoom * 1.5;                       // las imágenes son 2:3
  const py = ((p.cara.y * alto - .5) / (alto - 1)) * 100;
  return `background-image:url('${p.img}');background-size:${zoom * 100}% auto;background-position:${px}% ${py}%;--c:${p.color}`;
}
