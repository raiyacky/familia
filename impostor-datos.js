/* EL IMPOSTOR DEL BELÉN (tele + móviles). Lo secreto (palabra, quién es el impostor y su pista) solo va al móvil de cada uno, nunca a la tele.
   Con pista, al impostor le sale la categoría en su móvil; sin pista, nada.
   a todos les sale la misma palabra en el móvil… menos a uno, el impostor.
   Si solo juegan personas (G.persona), las pistas y la acusación son en voz alta: el móvil solo enseña la palabra y la tele lleva el resto.
   Si juega alguna máquina, por turnos cada uno escribe una pista; luego se sigue igual.
   Al final de cada ronda todos votan en secreto en el móvil y el impostor puede escribir la palabra. Si la acierta o le pillan, se acaba; si no, otra ronda con la misma palabra. */
var CATS_IMP = {
  comida: { n: 'comida y bebida', gen: ['rico', 'mesa', 'cena', 'calorías', 'plato', 'postre', 'brindis', 'dulce'] },
  navidad: { n: 'cosas de Navidad', gen: ['diciembre', 'tradición', 'adorno', 'ilusión', 'luces', 'fiesta', 'brillante', 'familia'] },
  casa: { n: 'cosas de casa', gen: ['salón', 'cocina', 'mueble', 'útil', 'diario', 'mamá', 'limpiar', 'sofá'] },
  personajes: { n: 'personajes', gen: ['famoso', 'cuento', 'barba', 'traje', 'mágico', 'niños', 'viaje', 'tele'] },
  lugares: { n: 'lugares', gen: ['lejos', 'gente', 'viaje', 'frío', 'calle', 'paseo', 'grande', 'vacaciones'] },
  animales: { n: 'animales', gen: ['patas', 'grande', 'pequeño', 'campo', 'salvaje', 'ruido', 'rápido', 'documental'] },
  objetos: { n: 'objetos', gen: ['útil', 'mano', 'comprar', 'perderlo', 'cajón', 'antiguo', 'regalo', 'metal'] },
  profesiones: { n: 'profesiones', gen: ['trabajo', 'sueldo', 'madrugar', 'uniforme', 'herramientas', 'clientes', 'estudiar', 'cansado'] },
  deportes: { n: 'deportes y juegos', gen: ['sudar', 'ganar', 'equipo', 'entrenar', 'agujetas', 'competir', 'campeón', 'puntos'] },
  espana: { n: 'cosas muy de España', gen: ['tradición', 'fiesta', 'turistas', 'sol', 'pueblo', 'típico', 'verano', 'alegría'] },
  ropa: { n: 'ropa', gen: ['armario', 'talla', 'ponerse', 'tienda', 'color', 'lavar', 'moda', 'cajón'] },
  naturaleza: { n: 'la naturaleza', gen: ['aire libre', 'bonito', 'foto', 'campo', 'cielo', 'excursión', 'verde', 'peligro'] }
};
var PALABRAS_IMP = [
  { p: 'Turrón', c: 'comida', m: ['almendra', 'Jijona', 'tableta', 'duro', 'blando'] },
  { p: 'Polvorón', c: 'comida', m: ['se deshace', 'harina', 'Estepa', 'migas', 'mantecado'] },
  { p: 'Roscón', c: 'comida', m: ['Reyes', 'sorpresa', 'haba', 'nata', 'fruta escarchada'] },
  { p: 'Langostinos', c: 'comida', m: ['marisco', 'pelar', 'cola', 'cóctel', 'Huelva'] },
  { p: 'Uvas', c: 'comida', m: ['doce', 'campanadas', 'pepitas', 'atragantarse', 'suerte'] },
  { p: 'Cava', c: 'comida', m: ['burbujas', 'brindis', 'copa', 'corcho', 'catalán'] },
  { p: 'Jamón', c: 'comida', m: ['pata', 'cortar', 'ibérico', 'cuchillo', 'bellota'] },
  { p: 'Cordero', c: 'comida', m: ['horno', 'asado', 'lechal', 'balar', 'oveja'] },
  { p: 'Chocolate', c: 'comida', m: ['churros', 'cacao', 'taza', 'caliente', 'negro'] },
  { p: 'Mazapán', c: 'comida', m: ['Toledo', 'figuritas', 'almendra', 'azúcar', 'anguila'] },
  { p: 'Árbol', c: 'navidad', m: ['bolas', 'verde', 'estrella', 'montar', 'ramas'] },
  { p: 'Belén', c: 'navidad', m: ['figuritas', 'musgo', 'pastores', 'portal', 'buey'] },
  { p: 'Lotería', c: 'navidad', m: ['décimo', 'gordo', 'niños cantando', 'bombo', 'suerte'] },
  { p: 'Villancico', c: 'navidad', m: ['cantar', 'pandereta', 'peces', 'zambomba', 'coro'] },
  { p: 'Calcetín', c: 'navidad', m: ['pie', 'chimenea', 'colgar', 'regalo pobre', 'par'] },
  { p: 'Campanadas', c: 'navidad', m: ['reloj', 'Sol', 'doce', 'cuartos', 'medianoche'] },
  { p: 'Carta', c: 'navidad', m: ['escribir', 'pedir', 'sobre', 'buzón', 'deseos'] },
  { p: 'Cotillón', c: 'navidad', m: ['matasuegras', 'gorrito', 'confeti', 'Nochevieja', 'bolsa'] },
  { p: 'Espumillón', c: 'navidad', m: ['brillo', 'colgar', 'tira', 'dorado', 'pelusa'] },
  { p: 'Nieve', c: 'navidad', m: ['blanca', 'frío', 'muñeco', 'copos', 'trineo'] },
  { p: 'Sofá', c: 'casa', m: ['siesta', 'cojines', 'mando', 'sentarse', 'manta'] },
  { p: 'Mando de la tele', c: 'casa', m: ['pilas', 'canal', 'perdido', 'botones', 'pelea'] },
  { p: 'Horno', c: 'casa', m: ['calor', 'asar', 'grados', 'bandeja', 'cocina'] },
  { p: 'Lavavajillas', c: 'casa', m: ['platos', 'pastilla', 'cargar', 'agua', 'después de cenar'] },
  { p: 'Manta', c: 'casa', m: ['frío', 'sofá', 'abrigar', 'lana', 'peli'] },
  { p: 'Tupper', c: 'casa', m: ['sobras', 'tapa', 'nevera', 'devolver', 'plástico'] },
  { p: 'Zapatillas', c: 'casa', m: ['pies', 'andar por casa', 'cómodas', 'abuelo', 'chancla'] },
  { p: 'Papá Noel', c: 'personajes', m: ['barba', 'rojo', 'trineo', 'chimenea', 'Laponia'] },
  { p: 'Reyes Magos', c: 'personajes', m: ['camellos', 'Oriente', 'tres', 'cabalgata', 'carbón'] },
  { p: 'Pastor', c: 'personajes', m: ['ovejas', 'cayado', 'belén', 'monte', 'rebaño'] },
  { p: 'Muñeco de nieve', c: 'personajes', m: ['zanahoria', 'bufanda', 'derretirse', 'bolas', 'blanco'] },
  { p: 'Elfo', c: 'personajes', m: ['orejas', 'ayudante', 'juguetes', 'verde', 'pequeño'] },
  { p: 'Cartero real', c: 'personajes', m: ['cartas', 'paje', 'centro comercial', 'niños', 'cola'] },
  { p: 'Estación de esquí', c: 'lugares', m: ['pistas', 'remonte', 'nieve', 'botas', 'caerse'] },
  { p: 'Centro comercial', c: 'lugares', m: ['compras', 'gente', 'tiendas', 'aparcar', 'rebajas'] },
  { p: 'Puerta del Sol', c: 'lugares', m: ['reloj', 'Madrid', 'oso', 'campanadas', 'gente'] },
  { p: 'Mercadillo navideño', c: 'lugares', m: ['puestos', 'figuritas', 'plaza', 'gorros', 'pasear'] },
  { p: 'Pista de hielo', c: 'lugares', m: ['patines', 'resbalar', 'caídas', 'frío', 'vueltas'] },
  { p: 'Casa de los abuelos', c: 'lugares', m: ['cocido', 'visita', 'pueblo', 'fotos antiguas', 'propina'] }
];
/* 300 y pico palabras más, por categorías: palabra|cinco pistas (las usa la máquina cuando juega) */
var MAS_PALABRAS_IMP = {
  comida: [
    'Tortilla de patatas|cebolla|huevos|sartén|darle la vuelta|pincho',
    'Croquetas|bechamel|freír|madre|jamón|congelador',
    'Paella|arroz|domingo|Valencia|marisco|socarrat',
    'Gazpacho|tomate|verano|frío|Andalucía|vaso',
    'Churros|desayuno|aceite|feria|mojar|madrugada',
    'Queso|ratón|manchego|leche|agujeros|cuña',
    'Lentejas|cuchara|hierro|lunes|chorizo|si quieres las comes',
    'Cocido|garbanzos|sopa|puchero|invierno|tocino',
    'Pizza|italiana|horno|porciones|masa|repartidor',
    'Hamburguesa|pan|carne|patatas|lechuga|rápida',
    'Helado|verano|cucurucho|bola|frío|vainilla',
    'Aceitunas|hueso|aperitivo|olivo|verde|anchoa',
    'Boquerones|vinagre|mar|aperitivo|raspa|fritos',
    'Pulpo|patas|Galicia|pimentón|ventosas|cocer',
    'Percebes|roca|caros|Galicia|feos|marisco',
    'Gambas|plancha|pelar|cabeza|marisco|rosa',
    'Caldo|taza|caliente|resfriado|pollo|invierno',
    'Canelones|sobras|bechamel|rollitos|Cataluña|gratinar',
    'Macarrones|tomate|niños|pasta|queso|tubo',
    'Ensaladilla|mayonesa|patata|bar|atún|guisantes',
    'Bocadillo|pan|recreo|calamares|papel de aluminio|excursión',
    'Chorizo|picante|pimentón|rojo|matanza|rodaja',
    'Morcilla|Burgos|negra|arroz|sangre|parrilla',
    'Flan|huevo|tembloroso|caramelo|postre|molde',
    'Natillas|galleta|canela|cuchara|postre|amarillas',
    'Arroz con leche|canela|abuela|postre|remover|limón',
    'Magdalena|desayuno|mojar|papelito|esponjosa|horno',
    'Café|mañana|taza|despertar|leche|cortado',
    'Cerveza|espuma|bar|fría|caña|Juanjo',
    'Vino|copa|tinto|bodega|barrica|uva',
    'Sidra|escanciar|Asturias|manzana|desde arriba|botella',
    'Mandarina|pelar|gajos|naranja|invierno|vitamina',
    'Piña|tropical|corona|rodajas|pinchos|dulce',
    'Sandía|verano|pepitas|enorme|roja|playa',
    'Aguacate|tostada|verde|hueso|moderno|guacamole',
    'Castañas|asadas|otoño|cucurucho|calle|humo',
    'Peladillas|almendra|blancas|bautizo|duras|diente',
    'Caracoles|lentos|salsa|palillo|concha|lluvia'
  ],
  navidad: [
    'Villancicos en la puerta|vecinos|aguinaldo|cantar|timbre|pandereta',
    'Aguinaldo|dinero|abuelos|sobre|niños|propina',
    'Zambomba|ruido|instrumento|frotar|piel|villancico',
    'Pandereta|sonajas|mano|ritmo|villancico|redonda',
    'Corona de Adviento|velas|domingos|puerta|cuatro|ramas',
    'Estrella de Oriente|brilla|guiar|cielo|cola|punta del árbol',
    'Cabalgata|caramelos|carrozas|calle|noche mágica|paraguas al revés',
    'Cena de empresa|jefe|vergüenza|copas|compañeros|al día siguiente',
    'Amigo invisible|regalo|secreto|sorteo|diez euros|papelito',
    'Cesta de Navidad|empresa|jamón|mimbre|botellas|sorteo',
    'Luces de Navidad|calle|encender|alcalde|bombillas|enredadas',
    'Papel de regalo|celo|envolver|romper|tijeras|rollo',
    'Muérdago|beso|colgar|planta|puerta|película',
    'Flor de Pascua|roja|maceta|diciembre|se muere en enero|hojas',
    'Carbón dulce|malo|negro|azúcar|Reyes|broma',
    'Misa del gallo|iglesia|noche|medianoche|cura|frío',
    'Nochebuena|cena|familia|veinticuatro|discusión|langostinos',
    'Inocentada|broma|veintiocho|muñeco|espalda|picar',
    'Propósitos de Año Nuevo|gimnasio|enero|dejar de fumar|mentira|lista',
    'Matasuegras|soplar|fiesta|ruido|se desenrolla|cotillón',
    'Rebajas|enero|colas|descuento|ropa|empujones',
    'Portal|cuna|pastores|techo|estrella|buey'
  ],
  casa: [
    'Lavadora|calcetines|girar|ropa|centrifugar|tambor',
    'Frigorífico|frío|imanes|luz|comida|abrir por si acaso',
    'Aspiradora|ruido|polvo|bolsa|cable|gato asustado',
    'Microondas|calentar|pitido|girar|minuto|plato',
    'Plancha|arrugas|vapor|camisa|quemar|tabla',
    'Escoba|barrer|bruja|palo|suelo|recogedor',
    'Fregona|cubo|suelo mojado|escurrir|español|palo',
    'Ducha|agua|cantar|champú|cortina|mañana',
    'Bañera|espuma|relax|patito|agua|tapón',
    'Váter|cadena|trono|papel|tapa|móvil',
    'Espejo|reflejo|guapo|siete años|cristal|baño',
    'Cama|dormir|sábanas|colchón|hacerla|lunes',
    'Almohada|cabeza|plumas|guerra|dormir|babas',
    'Lámpara|luz|genio|bombilla|techo|encender',
    'Alfombra|pelusas|pisar|volar|suelo|sacudir',
    'Cortinas|ventana|anillas|tapar|vecinos|tela',
    'Persiana|subir|cuerda|mañana|atascada|luz',
    'Balcón|macetas|vecinos|bandera|tender|asomarse',
    'Ascensor|botones|incómodo|subir|vecino|el tiempo',
    'Escalera|subir|peldaños|cansancio|portal|gato negro',
    'Trastero|cajas|polvo|olvidado|bici vieja|llave',
    'Garaje|coche|puerta|mando|columna|arañazo',
    'Enchufe|corriente|dos agujeros|cargar|pared|calambre',
    'Router|luces|internet|apagar y encender|Player|rincón',
    'Despertador|cinco minutos más|odio|mañana|sonar|lunes',
    'Sartén|freír|mango|aceite|antiadherente|huevo',
    'Cafetera|mañana|italiana|cápsula|vapor|cocina',
    'Batidora|mayonesa|ruido|puré|vaso|salpicar',
    'Tendedero|pinzas|ropa|sol|patio|bragas de la vecina',
    'Cajón de los cables|enredo|por si acaso|cargador viejo|desastre|móvil antiguo'
  ],
  personajes: [
    'Ratoncito Pérez|diente|moneda|almohada|noche|roedor',
    'Caperucita Roja|lobo|cesta|abuela|bosque|capa',
    'Blancanieves|manzana|enanitos|espejo|madrastra|dormida',
    'Cenicienta|zapato|medianoche|calabaza|baile|hermanastras',
    'Pinocho|nariz|madera|mentira|grillo|marioneta',
    'Drácula|colmillos|sangre|murciélago|ajo|castillo',
    'Frankenstein|tornillos|monstruo|verde|laboratorio|rayo',
    'Don Quijote|molinos|Mancha|caballero|libro gordo|loco',
    'Sancho Panza|burro|gordito|escudero|refranes|Mancha',
    'Cristóbal Colón|carabelas|América|huevo|estatua|dedo',
    'Cleopatra|Egipto|nariz|serpiente|reina|leche de burra',
    'Napoleón|bajito|francés|mano en el pecho|sombrero|isla',
    'Robin Hood|flechas|ricos y pobres|bosque|arco|mallas verdes',
    'Tarzán|liana|grito|selva|taparrabos|monos',
    'Momia|vendas|Egipto|pirámide|papel higiénico|maldición',
    'Fantasma|sábana|susto|castillo|cadenas|transparente',
    'Bruja|escoba|verruga|caldero|gato negro|hechizo',
    'Pirata|parche|loro|tesoro|pata de palo|barco',
    'Vaquero|sombrero|caballo|pistola|desierto|botas',
    'Sirena|cola|mar|cantar|escamas|marinero',
    'Dragón|fuego|alas|princesa|cueva|escamas',
    'Vampiro|colmillos|noche|ataúd|ajo|capa',
    'Hombre lobo|luna llena|pelos|aullar|noche|afeitarse',
    'Superhéroe|capa|poderes|mallas|salvar|antifaz',
    'Extraterrestre|verde|platillo|planeta|antenas|teléfono',
    'El Coco|dormir|niños|miedo|debajo de la cama|nana',
    'Genio de la lámpara|tres deseos|frotar|humo|azul|atrapado'
  ],
  lugares: [
    'Playa|arena|sombrilla|toalla|olas|nevera portátil',
    'Piscina|cloro|bañador|tirarse|flotador|corte de digestión',
    'Aeropuerto|maletas|esperar|avión|control|retraso',
    'Estación de tren|andén|vías|despedida|billete|maleta',
    'Hospital|médicos|batas|camilla|urgencias|silencio',
    'Colegio|niños|recreo|pizarra|mochila|deberes',
    'Biblioteca|silencio|libros|estudiar|estanterías|carné',
    'Supermercado|carrito|cola|ofertas|pasillo|bolsa',
    'Gimnasio|pesas|sudor|enero|cuota|espejos',
    'Peluquería|tijeras|revistas|cotilleo|secador|tinte',
    'Cárcel|barrotes|rejas|preso|visita|patio',
    'Cementerio|flores|silencio|noviembre|cipreses|lápidas',
    'Iglesia|campanas|boda|cura|banco|velas',
    'Museo|cuadros|silencio|no tocar|entrada|cansancio',
    'Zoo|jaulas|animales|excursión|cacahuetes|monos',
    'Circo|payasos|carpa|trapecio|leones|palomitas',
    'Parque de atracciones|montaña rusa|colas|gritos|algodón de azúcar|marearse',
    'Cine|palomitas|oscuro|pantalla|entrada|película',
    'Teatro|telón|actores|aplausos|butaca|obra',
    'Discoteca|música|noche|bailar|portero|luces',
    'Gasolinera|coche|manguera|caro|depósito|viaje',
    'Farmacia|cruz verde|pastillas|receta|guardia|pañuelos',
    'Ayuntamiento|alcalde|balcón|papeleo|plaza|bandera',
    'Comisaría|policía|denuncia|calabozo|robo|DNI',
    'Desierto|arena|camello|sed|calor|espejismo',
    'Castillo|torres|foso|rey|almenas|princesa',
    'Isla desierta|náufrago|palmera|coco|botella|solo',
    'Camping|tienda|mosquitos|linterna|saco de dormir|chanclas',
    'Bar de la esquina|cañas|tapa|Juanjo|barra|servilletas en el suelo',
    'Dentista|boca abierta|miedo|taladro|muelas|anestesia'
  ],
  animales: [
    'Perro|ladrar|pasear|hueso|fiel|correa',
    'Gato|siete vidas|uñas|bigotes|sofá arañado|leche',
    'Caballo|galopar|crines|montar|herradura|establo',
    'Vaca|leche|manchas|prado|cuernos|cencerro',
    'Cerdo|jamón|barro|rosa|rabo rizado|hucha',
    'Gallina|huevos|corral|plumas|cobarde|caldo',
    'Burro|orejas|tozudo|carga|rebuznar|belén',
    'Oveja|lana|contar para dormir|rebaño|blanca|balar',
    'Cabra|monte|cuernos|barba|legión|queso',
    'Conejo|orejas|zanahoria|chistera|saltar|madriguera',
    'León|melena|selva|rey|rugido|circo',
    'Tigre|rayas|garras|selva|naranja|felino',
    'Elefante|trompa|memoria|enorme|colmillos|cacharrería',
    'Jirafa|cuello|manchas|alta|hojas|sabana',
    'Mono|plátano|árbol|travieso|rabo|selva',
    'Cocodrilo|dientes|río|bolso|lágrimas|verde',
    'Serpiente|veneno|lengua|reptar|manzana|piel',
    'Tiburón|aleta|dientes|mar|película|música de miedo',
    'Delfín|saltar|listo|mar|acuario|sonrisa',
    'Ballena|enorme|chorro|mar|cantar|Jonás',
    'Pingüino|hielo|esmoquin|frío|andar gracioso|pájaro que no vuela',
    'Oso|miel|hibernar|peluche|abrazo|bosque',
    'Lobo|aullar|luna|manada|cuento|soplar',
    'Zorro|astuto|cola|rojo|gallinas|antifaz',
    'Ardilla|bellotas|cola|parque|rápida|árbol',
    'Erizo|pinchos|bola|carretera|pequeño|noche',
    'Tortuga|lenta|caparazón|vieja|liebre|lechuga',
    'Loro|hablar|repetir|pirata|colores|jaula',
    'Paloma|plaza|migas|estatua|paz|mensajera',
    'Búho|noche|ojos|sabio|árbol|girar la cabeza',
    'Mosquito|picar|verano|zumbido|noche|zapatilla',
    'Cucaracha|asco|zapatilla|negra|correr|cocina de noche',
    'Araña|tela|ocho patas|rincón|miedo|mosca',
    'Abeja|miel|flor|aguijón|rayas|panal',
    'Mariposa|alas|gusano|flores|estómago|colores',
    'Hormiga|fila|trabajadora|pequeña|migas|verano',
    'Reno|cuernos|trineo|nariz roja|nieve|Laponia',
    'Camello|joroba|desierto|Reyes|sed|escupir',
    'Toro|cuernos|plaza|bravo|rojo|Osborne en la carretera',
    'Avestruz|esconder la cabeza|plumas|correr|huevo gigante|patas largas'
  ],
  objetos: [
    'Paraguas|lluvia|abrir|perderlo|varillas|viento',
    'Gafas|ver|cristales|nariz|perdidas en la cabeza|óptica',
    'Reloj|hora|muñeca|agujas|tarde|suizo',
    'Llaves|puerta|perderlas|bolsillo|cerradura|llavero',
    'Cartera|dinero|tarjetas|bolsillo|vacía|tickets',
    'Maleta|viaje|ruedas|no cierra|ropa|aeropuerto',
    'Mochila|espalda|cole|cremallera|libros|excursión',
    'Tijeras|cortar|dos dedos|papel|peligro|costurero',
    'Martillo|clavo|golpe|dedo hinchado|herramienta|cuadro torcido',
    'Taladro|ruido|pared|domingo|vecino|broca',
    'Destornillador|estrella|girar|mueble sueco|mango|caja',
    'Linterna|oscuro|pilas|apagón|camping|luz',
    'Mechero|fuego|vela|prestar y perder|gas|bolsillo',
    'Vela|cera|apagón|soplar|tarta|mecha',
    'Globo|inflar|explotar|fiesta|helio|colores',
    'Pelota|botar|redonda|parque|vecino enfadado|patada',
    'Bicicleta|pedales|casco|cadena|cuesta|ruedas',
    'Patinete|ruedas|acera|eléctrico|equilibrio|caída',
    'Guitarra|cuerdas|flamenco|hoguera|acordes|serenata',
    'Piano|teclas|blanco y negro|cola|concierto|mudanza',
    'Tambor|ruido|palillos|procesión|regalo odioso|ritmo',
    'Cámara de fotos|sonreíd|flash|recuerdo|carrete|turista',
    'Abanico|calor|aire|bolso|flamenca|abuela',
    'Barómetro|tiempo|presión|pared antigua|aguja|lluvia',
    'Imán|nevera|metal|atraer|polos|recuerdo de viaje',
    'Sacacorchos|botella|girar|vino|cajón|brazos arriba',
    'Hucha|cerdito|ahorrar|monedas|romper|ranura',
    'Peluche|abrazar|niño|suave|feria|oso',
    'Silbato|árbitro|pitar|policía|aire|recreo',
    'Lupa|detective|aumentar|cristal|abuelo|letra pequeña',
    'Calculadora|números|examen|sumar|botones|contable',
    'Bolígrafo|tinta|mordido|escribir|azul|préstamo eterno',
    'Taza|asa|desayuno|café|mensaje gracioso|desconchada',
    'Cubo de la basura|bolsa|a quién le toca|olor|bajar|tapa',
    'Mascarilla|boca|pandemia|gomas|hospital|orejas'
  ],
  profesiones: [
    'Bombero|manguera|fuego|camión rojo|escalera|calendario',
    'Policía|multa|sirena|placa|esposas|uniforme',
    'Médico|bata|receta|letra fea|consulta|sala de espera',
    'Enfermera|jeringuilla|tiritas|hospital|turno de noche|vena',
    'Profesor|pizarra|deberes|vacaciones|exámenes|tiza',
    'Camarero|bandeja|propina|bar|la cuenta|no te mira',
    'Cocinero|gorro|fogones|cuchillos|receta|tele',
    'Fontanero|tubería|fuga|llave inglesa|caro|desatascar',
    'Electricista|cables|calambre|enchufe|apagón|cinta aislante',
    'Albañil|ladrillo|cemento|andamio|obra|bocata a las diez',
    'Pintor|brocha|cuadro|escalera|manchas|rodillo',
    'Carpintero|madera|serrucho|lápiz en la oreja|san José|serrín',
    'Mecánico|coche|grasa|motor|factura|taller',
    'Taxista|volante|atajo|blanco|contador|conversación',
    'Piloto|avión|cabina|gafas de sol|volar|turbulencias',
    'Marinero|barco|nudos|puerto|tatuaje|olas',
    'Astronauta|espacio|casco|flotar|Luna|cohete',
    'Payaso|nariz roja|circo|zapatones|risa|miedo',
    'Mago|chistera|conejo|baraja|truco|varita',
    'Cantante|micrófono|gira|voz|fans|gallo',
    'Futbolista|gol|millones|botas|tatuajes|autógrafo',
    'Árbitro|silbato|tarjetas|insultos|campo|penalti',
    'Torero|capote|plaza|traje de luces|valiente|montera',
    'Juez|toga|martillo|sentencia|juicio|orden en la sala',
    'Abogado|juicio|pleitos|defender|maletín|Juanjo',
    'Cartero|cartas|moto amarilla|buzón|certificado|perro',
    'Panadero|harina|madrugar|barra|horno|masa',
    'Carnicero|cuchillo|filetes|delantal|turno|picada',
    'Pescadero|hielo|escamas|merluza|olor|botas de agua',
    'Peluquero|tijeras|flequillo|solo las puntas|tinte|charla',
    'Veterinario|animales|vacuna|perro|collar de plástico|bata',
    'Detective|lupa|gabardina|pistas|misterio|seguir',
    'Espía|secreto|gafas oscuras|micrófono|doble vida|martini',
    'Político|promesas|votos|discurso|corbata|mitin',
    'Presentador de la tele|micrófono|sonrisa|programa|pinganillo|guion'
  ],
  deportes: [
    'Fútbol|balón|once|gol|domingo|penalti',
    'Baloncesto|canasta|altos|botar|triple|zapatillas',
    'Tenis|raqueta|red|pelota amarilla|Nadal|tierra',
    'Pádel|cristal|pala|cuñados|parejas|codo dolorido',
    'Golf|hoyo|palos|césped|ricos|carrito',
    'Natación|piscina|gorro|brazadas|cloro|calles',
    'Ciclismo|pedales|sillín|puerto|maillot|siesta en julio',
    'Boxeo|guantes|ring|puñetazo|campana|nariz rota',
    'Judo|cinturón|kimono|tatami|llave|Japón',
    'Esquí|nieve|bastones|botas|pierna rota|remonte',
    'Surf|ola|tabla|neopreno|playa|equilibrio',
    'Maratón|correr|cuarenta y dos|dorsal|agotado|meta',
    'Gimnasia rítmica|cinta|aro|maillot|elasticidad|mazas',
    'Yoga|esterilla|postura|respirar|relax|crujir',
    'Zumba|música|sudar|monitora|caderas|perdido en el paso',
    'Petanca|bolas|jubilados|arena|parque|boliche',
    'Dardos|diana|bar|puntería|pared|pluma',
    'Billar|taco|bolas|tiza|agujeros|tapete',
    'Bolos|pleno|zapatos alquilados|pista|tirar|dedos',
    'Ajedrez|rey|tablero|jaque|caballo|pensar mucho',
    'Escalada|roca|cuerda|arnés|vértigo|magnesio',
    'Paracaidismo|avión|saltar|miedo|cielo|cuerda',
    'Fórmula uno|coches|curva|boxes|casco|motor',
    'Pesca|caña|paciencia|río|gusano|mentir con el tamaño'
  ],
  espana: [
    'Siesta|sofá|dormir|calor|después de comer|baba',
    'Flamenco|tacones|palmas|guitarra|olé|lunares',
    'Feria de Abril|Sevilla|casetas|rebujito|farolillos|sevillanas',
    'San Fermín|toros|pañuelo|Pamplona|correr|blanco y rojo',
    'Las Fallas|Valencia|fuego|petardos|ninots|marzo',
    'Semana Santa|procesión|torrijas|capirote|vela|tambores',
    'La Tomatina|rojo|Buñol|guerra|agosto|manchado',
    'Camino de Santiago|concha|ampollas|bastón|peregrino|albergue',
    'Sagrada Familia|Barcelona|Gaudí|torres|obras eternas|turistas',
    'La Alhambra|Granada|patio|leones|fuentes|árabe',
    'Acueducto de Segovia|arcos|romanos|piedra|cochinillo|agua',
    'Verbena del pueblo|orquesta|agosto|baile|churros|plaza',
    'Operación bikini|dieta|junio|lechuga|playa|fracaso',
    'Puente de diciembre|atasco|fiesta|viaje|días libres|calendario',
    'Gente en la terraza|cañas|sol|bar|sillas|camarero',
    'Tapas|bar|pequeñas|compartir|palillo|barra',
    'Sobremesa|horas|café|discutir|licor|mantel',
    'Botijo|agua fresca|barro|pitorro|pueblo|verano',
    'Castañuelas|manos|clac clac|bailaora|madera|dedos',
    'Mantilla|peineta|encaje|boda|negra|madrina',
    'Tuna|capa|universidad|pandereta|canciones|leotardos',
    'Chiringuito|playa|sardinas|sangría|arena|verano',
    'Romería|virgen|carro|campo|caminar|botas',
    'Pasodoble|baile|orquesta|pareja|plaza|abuelos'
  ],
  ropa: [
    'Bufanda|cuello|frío|lana|abuela|rayas',
    'Guantes|dedos|frío|lana|perder uno|manos',
    'Gorro de lana|cabeza|pompón|invierno|orejas|pelo aplastado',
    'Abrigo|perchero|invierno|botones|gordo|cuello',
    'Jersey navideño|renos|feo|picor|foto|lana',
    'Pijama|dormir|cuadros|sofá|domingo|cómodo',
    'Bata de casa|guatiné|zapatillas|cinturón|mañana|rulos',
    'Corbata|nudo|boda|cuello|jefe|ahoga',
    'Vaqueros|azules|bolsillos|rotos|cremallera|apretados',
    'Minifalda|corta|piernas|sesenta|frío|medias',
    'Bañador|playa|marca|verano|braguero|piscina',
    'Calzoncillos|goma|regalo de madre|cajón|cuadros|debajo',
    'Tacones|alto|dolor|boda|ruido|equilibrio',
    'Chanclas|playa|dedo|verano|ruido|piscina',
    'Botas de agua|charcos|goma|lluvia|barro|niños',
    'Sombrero|cabeza|ala|sol|saludar|copa',
    'Boina|vasco|pueblo|cabeza|redonda|abuelo',
    'Delantal|cocina|manchas|barbacoa|atar|la Reina',
    'Vestido de novia|blanco|cola|velo|una sola vez|caro',
    'Leotardos|picor|niñas|frío|piernas|colegio',
    'Uniforme|igual|colegio|trabajo|Dictadora|botones'
  ],
  naturaleza: [
    'Volcán|lava|erupción|cráter|montaña|humo',
    'Arcoíris|colores|lluvia|arco|sol|olla de oro',
    'Tormenta|rayos|truenos|lluvia|miedo|debajo de la manta',
    'Luna llena|noche|redonda|lobos|mareas|blanca',
    'Terremoto|temblar|suelo|escala|grietas|susto',
    'Cascada|agua|caída|ruido|roca|foto',
    'Bosque|árboles|setas|lobo|perderse|hojas',
    'Montaña|cima|subir|nieve|mochila|bocadillo arriba',
    'Setas|otoño|cesta|venenosas|sombrero|bosque',
    'Cactus|pinchos|desierto|sin regar|maceta|verde',
    'Girasol|amarillo|pipas|sol|campo|gira',
    'Rosa roja|espinas|amor|pétalos|ramo|San Valentín',
    'Niebla|no se ve|blanca|coche|faros|mañana',
    'Granizo|bolas|hielo|coche abollado|ruido|nube',
    'Huracán|viento|nombre propio|ojo|tejados|peligro',
    'Pino|piñas|verde|agujas|resina|bosque',
    'Musgo|verde|húmedo|roca|belén|suave',
    'Estrella fugaz|deseo|cielo|verano|rápida|noche',
    'Eclipse|gafas|sol tapado|raro|oscuro|gallos confundidos',
    'Oasis|desierto|palmeras|agua|camellos|sombra'
  ]
};
for (var cImp in MAS_PALABRAS_IMP) MAS_PALABRAS_IMP[cImp].forEach(function (l) { var t = l.split('|'); PALABRAS_IMP.push({ p: t[0], c: cImp, m: t.slice(1) }); });

if (typeof MF !== 'undefined') {
  MF.impEmpieza = ['¡Bienvenidos a El Impostor del Belén! Entre nosotros hay alguien que no sabe de qué hablamos… y va a disimular.'];
  MF.impRonda = ['Mirad vuestra palabra en el móvil… y que nadie vea la pantalla del de al lado.', 'Palabra repartida. Miradla a escondidas… que os conozco.', 'Nueva palabra. Uno de vosotros no la tiene… y va a mentir con todo el descaro.'];
  MF.impPistas = ['Todos tienen su palabra. Ahora, por turnos, una pista. Ni muy clara… ni muy rara.', '¡Pistas! Que el impostor no se entere de la palabra… pero que se note que vosotros sí.'];
  MF.impTurno = ['Te toca, {n}. Una pista.', '{n}, tu pista. Sin dar demasiadas pistas.', 'Turno de {n}. A ver qué se inventa.'];
  MF.impVotar = ['¡Se acabaron las pistas! Votad en el móvil: ¿quién es el impostor?', 'Momento de la verdad. ¿Quién de vosotros no tenía ni idea? ¡A votar!'];
  MF.impHablar = ['Ya la habéis visto todos. Ahora, en voz alta y por orden, una pista cada uno. Empieza {n}.', 'Tapad el móvil y afilad la lengua. Una pista cada uno, en voz alta. Empieza {n}.'];
  MF.impPillado = ['¡Pillado! {n} era el impostor. Se acabó el teatro.', '¡{n} era el impostor! Le habéis cazado con las manos en el turrón.'];
  MF.impAcierta = ['¡El impostor ha adivinado la palabra! Era {n}… y os la ha colado delante de las narices.', '¡Se acabó! El impostor sabe la palabra. Era {n}, y vosotros mirando para otro lado.'];
  MF.impAmbos = ['¡Pillado! {n} era el impostor… pero también ha adivinado la palabra. Aquí ha ganado todo el mundo.'];
  MF.impEscapa = ['¡El impostor se escapa! Era {n}… y os ha engañado a todos.', '¡Os la ha colado! El impostor era {n}. Qué cara más dura.'];
  MF.impInocente = ['{n} no era el impostor. Qué feo, acusar a un inocente. ¡Eliminado de la partida!', 'Habéis echado a {n}… y no era. Pedid perdón, por lo menos. ¡Fuera de la partida!'];
  MF.impRecuento = ['¡Votos sobre la mesa! A ver quién ha señalado a quién.', 'Se abren las urnas. Aquí se acaban las amistades.'];
  MF.impEmpate = ['¡Empate! Los sospechosos están en pantalla. Que se defiendan… y se vota otra vez.', 'No os ponéis de acuerdo ni para acusar. ¡Empate! Toca volver a votar.'];
  MF.impDesempate = ['¡Desempate! Votad solo entre los sospechosos.'];
  MF.impDos = ['Solo quedan dos… ¡y uno es el impostor! Era {n}. Os ha ido echando de uno en uno.', '¡Gana el impostor! Era {n}, y habéis eliminado a todos los demás vosotros solitos.'];
  MF.impSigue = ['El impostor sigue entre vosotros. ¿Otra ronda de pistas?', 'Y el impostor, ahí sentado, tan tranquilo. ¿Seguimos?'];
  MF.impSeguimos = ['¿Otra palabra… o lo dejamos aquí?', '¿Otra palabra… o ya os habéis mentido bastante por hoy?', '¿Otra palabra? Que alguno todavía tiene que vengarse.'];
}
if (typeof MF_PERSONAJE !== 'undefined') MF_PERSONAJE.impostor = {
  jefe: 'Yo no he sido. Y si he sido, no me acuerdo.', reina: '¿Yo, impostora? Con lo que yo hago por esta familia.',
  dictadora: 'Me acojo a mi derecho a no declarar.', player404: 'Error 404: culpa no encontrada.',
  juanjo: '¿Mentir yo? Lo juro por mi matrimonio.'
};
function todasFrasesImpostor() { var L = []; PALABRAS_IMP.forEach(function (w) { L.push(['presentador', 'La palabra era… ' + w.p + '.']); }); return L; }

if (typeof CF === 'undefined') { var CF = {}; }
if (typeof MOTOR === 'undefined') { var MOTOR = {}; }
CF.impostor = ['¡Buenas noches! Bienvenidos a El Impostor del Belén. Escanead el código… y que empiecen las mentiras.', '¡Vamos con El Impostor! Escanead el código… y que empiecen las mentiras.'];
if (typeof OPCIONES !== 'undefined') { OPCIONES.impostor = { k: 'pista', l: [['con', '💡 Con pista'], ['sin', '🙈 Sin pista']],
  mas: [{ k: 'orden', l: [['azar', '🎲 Orden al azar'], ['mano', '✋ Orden a mano']] }] }; MINJ.impostor = 3; MAXJ.impostor = 8; }

function normImp(t) { return String(t || '').toLowerCase().replace(/./g, function (c) { return 'áàäâéèëêíìïîóòöôúùüû'.indexOf(c) >= 0 ? 'aaaaeeeeiiiioooouuuu'['áàäâéèëêíìïîóòöôúùüû'.indexOf(c)] : c; }).replace(/[^a-zñ0-9 ]/g, ' ').replace(/^\s*(el|la|los|las|un|una|unos|unas)\s+/, '').replace(/\s+/g, ' ').trim(); }
/* Orden de los turnos: al azar, o el que hayáis elegido (los que falten por elegir van detrás) */
function ordenImp(ids, opc) {
  if (!opc || opc.orden !== 'mano') return barajar(ids);
  var l = (opc.lista || []).filter(function (id) { return ids.indexOf(id) >= 0; });
  return l.concat(ids.filter(function (id) { return l.indexOf(id) < 0; }));
}
function tocaOrden(lista, id) { var i = lista.indexOf(id); if (i >= 0) lista.splice(i, 1); else lista.push(id); }
function limpiaPista(t) { return String(t || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 24); }

/* Palabras que ya han salido en este aparato: no vuelven hasta que hayan salido todas */
function usadasImp() { try { return JSON.parse(localStorage.getItem('impostor-usadas')) || []; } catch (e) { return []; } }
/* Se da por buena aunque cambie singular/plural o falte el final («muñeco» por «Muñeco de nieve», «Noel» por «Papá Noel»),
   pero no con una parte que valga para cualquier cosa («Navidad» por «Luces de Navidad», «estación» por «Estación de esquí») */
var APELLIDOS_IMP = ['noel', 'mago', 'perez', 'quijot', 'panza', 'colon', 'hood', 'fermin'];
var SUELTAS_IMP = ['don', 'san', 'papa', 'semana', 'hombr', 'gent', 'amigo', 'casa', 'puerta', 'puent', 'isla', 'bar', 'luc', 'luz'];
function trozosImp(t) { return normImp(t).split(' ').filter(function (x) { return x && ['de', 'del', 'la', 'el', 'los', 'las', 'en', 'un', 'una', 'y', 'con'].indexOf(x) < 0; }).map(function (x) { return x.length < 4 ? x : x.replace(/(es|s)$/, '').replace(/e$/, ''); }); }
function mismaImp(dicho, buena) {
  var a = trozosImp(dicho), b = trozosImp(buena), en = function (l) { return function (x) { return l.indexOf(x) >= 0; }; };
  if (!a.length || !a.every(en(b))) return false;
  if (b.every(en(a)) || a.some(en(APELLIDOS_IMP))) return true;
  if (a.indexOf(b[0]) < 0 || (a.length === 1 && SUELTAS_IMP.indexOf(b[0]) >= 0)) return false;
  return a.length > 1 || PALABRAS_IMP.filter(function (w) { return trozosImp(w.p)[0] === b[0]; }).length === 1;
}
function genericasImp() { var l = []; for (var c in CATS_IMP) l = l.concat(CATS_IMP[c].gen); return l; }
MOTOR.impostor = {
  nuevo: function (jug, opc) {
    G = { juego: 'impostor', sinPista: !!opc && opc.pista === 'sin', persona: jug.every(function (j) { return !j.maquina; }), opc: opc, ronda: 0, usadas: usadasImp(), ultImp: null, fase: '', res: null, jugada: '',
      jug: jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: 0 }; }) };
    H.decir(mf('impEmpieza'));
    MOTOR.impostor.palabra();
  },
  actual: function () { return G.orden ? jugadorDe(G.orden[G.turno % G.orden.length]) || G.jug[0] : G.jug[0]; },
  /* Palabra e impostor nuevos. Duran las rondas que hagan falta: hasta que él la acierte o le pillen */
  palabra: function () {
    var I = MOTOR.impostor;
    G.ronda = 1; G.res = null; G.nada = null; G.fallos = []; G.elim = []; G.votos = {}; G.fase = 'palabra';
    var libres = PALABRAS_IMP.filter(function (w) { return G.usadas.indexOf(w.p) < 0; }); if (!libres.length) { G.usadas = []; libres = PALABRAS_IMP.slice(); }
    G.w = libres[Math.floor(Math.random() * libres.length)]; G.usadas.push(G.w.p); try { localStorage.setItem('impostor-usadas', JSON.stringify(G.usadas)); } catch (e) {}
    var cand = G.jug.filter(function (j) { return j.id !== G.ultImp; }); var imp = cand[Math.floor(Math.random() * cand.length)];
    G.imp = imp.id; G.ultImp = imp.id;
    G.jug.forEach(function (j) { j.visto = j.maquina; j.pistas = []; j.voto = null; });
    G.orden = ordenImp(G.jug.map(function (j) { return j.id; }), G.opc);
    G.turno = 0; G.jugada = 'Palabra nueva';
    H.decir(mf('impRonda'), null, true);
    H.cambio();
  },
  visto: function (j) { if (G.fase !== 'palabra' || j.visto) return; j.visto = true; H.cambio(); if (G.jug.every(function (x) { return x.visto; })) enRato(MOTOR.impostor.pistas, 1200); },
  pistas: function () {
    if (G.fase !== 'palabra') return;
    if (G.persona) { G.fase = 'hablar'; H.decir(mf('impHablar', nombreDe(MOTOR.impostor.actual())), null, true); return H.cambio(); }
    G.fase = 'pistas'; H.decir(mf('impPistas'), null, true); MOTOR.impostor.turnoPista();
  },
  /* Solo personas: la pista se dice en voz alta y se pasa al siguiente (desde su móvil o con el mando de la tele) */
  siguiente: function () {
    if (G.fase !== 'hablar') return;
    G.turno++;
    if (G.turno >= G.orden.length) return MOTOR.impostor.votar();
    H.decir(mf('impTurno', nombreDe(MOTOR.impostor.actual())), null, false, true);
    H.cambio();
  },
  turnoPista: function () {
    var j = MOTOR.impostor.actual();
    G.jugada = '✍️ ' + nombreDe(j) + ' está pensando su pista…';
    H.cambio();
    if (j.maquina) { var t = G.ronda + '|' + G.turno; enRato(function () { if (G.fase === 'pistas' && G.ronda + '|' + G.turno === t) MOTOR.impostor.darPista(j, MOTOR.impostor.pistaMaquina(j)); }, 2500 + Math.random() * 2500); }
    else H.decir(mf('impTurno', nombreDe(j)), null, true);
  },
  pistaMaquina: function (j) {
    var dichas = []; G.jug.forEach(function (x) { x.pistas.forEach(function (p) { dichas.push(normImp(p)); }); });
    var sinDecir = function (p) { return dichas.indexOf(normImp(p)) < 0 && (j.id === G.imp || normImp(p).indexOf(normImp(G.w.p)) < 0); };   // ni repetir ni decir la palabra
    var l = (j.id !== G.imp ? G.w.m : G.sinPista ? genericasImp() : CATS_IMP[G.w.c].gen).filter(sinDecir);
    if (!l.length) l = CATS_IMP[G.w.c].gen.filter(sinDecir);
    if (!l.length) l = genericasImp().filter(sinDecir);
    if (!l.length) l = ['mmm… ni idea'];
    return l[Math.floor(Math.random() * l.length)];
  },
  darPista: function (j, txt) {
    txt = limpiaPista(txt);
    if (G.fase !== 'pistas' || MOTOR.impostor.actual() !== j || !txt) return;
    if (j.id !== G.imp && normImp(txt).indexOf(normImp(G.w.p)) >= 0) return;   // no vale decir la palabra
    j.pistas.push(txt); G.turno++;
    if (G.turno >= G.orden.length) return MOTOR.impostor.votar();
    MOTOR.impostor.turnoPista();
  },
  /* Final de la ronda: votan en secreto en su móvil los que siguen en juego. El impostor también (para disimular) y además puede escribir la palabra.
     Con «cand» es un desempate: se vota solo entre esos, y el impostor ya no puede volver a probar la palabra en esta ronda */
  votar: function (cand) {
    G.desempate = !!cand; G.cand = cand || G.orden.slice();
    G.fase = 'votar'; G.jugada = '🗳️ ¡A votar!'; G.dijo = ''; G.nada = null;
    H.decir(mf(cand ? 'impDesempate' : 'impVotar'), null, true);
    G.jug.forEach(function (j) {
      if (G.orden.indexOf(j.id) < 0) return;
      j.voto = null;
      if (!j.maquina) return;
      enRato(function () {
        var otros = G.cand.filter(function (x) { return x !== j.id; }), otra = PALABRAS_IMP.filter(function (w) { return w.c === G.w.c && w.p !== G.w.p; });
        var v = j.id !== G.imp && otros.indexOf(G.imp) >= 0 && Math.random() < .45 ? G.imp : otros[Math.floor(Math.random() * otros.length)];
        MOTOR.impostor.votarA(j, v, j.id !== G.imp ? '' : Math.random() < .1 + .08 * G.ronda ? G.w.p : otra[Math.floor(Math.random() * otra.length)].p);
      }, 2000 + Math.random() * 3500);
    });
    H.cambio();
  },
  votarA: function (j, id, dice) {
    if (G.fase !== 'votar' || j.voto !== null || id === j.id || G.orden.indexOf(j.id) < 0 || G.cand.indexOf(id) < 0) return;
    if (j.id === G.imp && !G.desempate) G.dijo = limpiaPista(dice);
    j.voto = id;
    H.cambio();
    if (G.orden.every(function (x) { return jugadorDe(x).voto !== null; })) enRato(MOTOR.impostor.recuento, 1200);
  },
  /* Primero se enseña quién ha votado a quién y luego qué pasa */
  recuento: function () {
    if (G.fase !== 'votar') return;
    var votos = {}, quien = {}; G.orden.forEach(function (id) { var v = jugadorDe(id).voto; quien[id] = v; votos[v] = (votos[v] || 0) + 1; });
    var max = 0, mas = []; for (var id in votos) { if (votos[id] > max) { max = votos[id]; mas = [id]; } else if (votos[id] === max) mas.push(id); }
    G.votos = votos; G.nada = { votos: votos, quien: quien, mas: mas, acus: null };
    G.fase = 'recuento'; G.jugada = '🗳️ La votación';
    H.decir(mf('impRecuento'), null, false, true);
    H.cambio();
    enRato(MOTOR.impostor.veredicto, 5500);
  },
  veredicto: function () {
    if (G.fase !== 'recuento') return;
    var mas = G.nada.mas, pillado = mas.length === 1 && mas[0] === G.imp, acierta = !!G.dijo && mismaImp(G.dijo, G.w.p);
    if (pillado || acierta) return MOTOR.impostor.resolver(pillado, acierta);
    if (G.dijo) G.fallos.push(G.dijo);   // solo lo ve él en su móvil
    G.dijo = '';
    if (mas.length > 1) { G.fase = 'empate'; H.decir(mf('impEmpate'), null, false, true); return H.cambio(); }
    // el más votado no era el impostor: eliminado. Su voto se guarda, por si había acertado
    G.elim.push(mas[0]); G.orden = G.orden.filter(function (x) { return x !== mas[0]; }); G.nada.acus = mas[0];
    H.decir(mf('impInocente', nombreDe(jugadorDe(mas[0]))), null, false, true);
    if (G.orden.length <= 2) return MOTOR.impostor.resolver(false, false, true);
    G.fase = 'sigue';
    H.decir(mf('impSigue'), null, true);
    H.cambio();
  },
  desempatar: function () { if (G.fase === 'empate') MOTOR.impostor.votar(G.nada.mas.slice()); },
  /* Otra ronda de pistas con la misma palabra */
  seguir: function () {
    if (G.fase !== 'sigue') return;
    G.ronda++; G.turno = 0; G.nada = null;
    if (!G.persona) { G.fase = 'pistas'; return MOTOR.impostor.turnoPista(); }
    G.fase = 'hablar'; H.decir(mf('impTurno', nombreDe(MOTOR.impostor.actual())), null, false, true); H.cambio();
  },
  rendirse: function () { if (G.fase === 'sigue' || G.fase === 'empate') MOTOR.impostor.resolver(false, false); },
  /* Se acaba la palabra: +2 a quien haya votado al impostor si le pillan; +3 al impostor si la acierta, si os rendís o si solo quedan dos.
     Cuenta el último voto de cada uno, también el de los eliminados */
  resolver: function (pillado, acierta, dos) {
    var imp = jugadorDe(G.imp);
    var filas = G.jug.map(function (j) {
      var p = j.id === G.imp ? (acierta || !pillado ? 3 : 0) : pillado && j.voto === G.imp ? 2 : 0;
      j.pts += p;
      return { id: j.id, voto: j.voto, votos: G.votos[j.id] || 0, pts: p, total: j.pts };
    });
    G.res = { imp: G.imp, palabra: G.w.p, pillado: pillado, acierta: acierta, dos: !!dos, dijo: G.dijo || null, filas: filas };
    G.fase = 'revelar'; G.jugada = 'La palabra era «' + G.w.p + '»';
    H.decir(mf(pillado && acierta ? 'impAmbos' : pillado ? 'impPillado' : acierta ? 'impAcierta' : dos ? 'impDos' : 'impEscapa', nombreDe(imp)), null, !!dos, !dos);
    if (pillado && MF_PERSONAJE.impostor[imp.id]) H.decir(MF_PERSONAJE.impostor[imp.id], imp.id, true);
    H.decir('La palabra era… ' + G.w.p + '.', null, true);
    H.decir(mf('impSeguimos'), null, true);
    if (typeof Piques !== 'undefined') Piques.reaccion(pillado && !acierta ? 'malo' : 'bueno', imp.id, .5);
    H.cambio();
  },
  accion: function (id, m) {
    var j = jugadorDe(id), I = MOTOR.impostor; if (!j || j.maquina) return;
    if (m.t === 'visto') I.visto(j);
    else if (m.t === 'dicho') { if (G.fase === 'hablar' && G.orden[G.turno] === id) I.siguiente(); }
    else if (m.t === 'pista') I.darPista(j, m.v);
    else if (m.t === 'voto') I.votarA(j, m.id, m.v);
    else if (m.t === 'seguir') I.seguir();
    else if (m.t === 'desempatar') I.desempatar();
    else if (m.t === 'rendirse') I.rendirse();
    else if (m.t === 'otraPalabra') I.tras();
    else if (m.t === 'acabar') I.acabar();
  },
  tras: function () { if (G.fase === 'revelar') MOTOR.impostor.palabra(); },
  acabar: function () {
    if (G.fase !== 'revelar') return;
    var orden = G.jug.slice().sort(function (x, y) { return y.pts - x.pts; }), emp = orden.slice(1).filter(function (j) { return j.pts === orden[0].pts; });
    G.fase = 'fin';
    H.fin(orden[0].id, (emp.length ? '🤝 Empate a puntos con ' + emp.map(nombreDe).join(' y ') + '<br>' : '') + orden.map(function (j) { return nombreDe(j) + ': ' + j.pts + ' pts'; }).join(' · '));
  },
  espera: function () {
    var h = function (f) { var j = G.jug.filter(function (x) { return !x.maquina && f(x); })[0]; return j ? j.id : null; };
    if (G.fase === 'palabra') return h(function (x) { return !x.visto; });
    if (G.fase === 'pistas') { var a = MOTOR.impostor.actual(); return a.maquina ? null : a.id; }
    // en la votación no se mete prisa a nadie en concreto: el impostor tarda más (escribe) y se le notaría
    return null;
  },
  publico: function () {
    return { fase: G.fase, persona: G.persona, ronda: G.ronda, sinPista: G.sinPista, orden: G.orden, elim: G.elim, cand: G.fase === 'votar' ? G.cand : null, desempate: !!G.desempate, turno: G.turno, res: G.res, nada: G.nada, jugada: G.jugada,
      t: G.fase === 'pistas' || G.fase === 'hablar' ? MOTOR.impostor.actual().id : null,
      jug: G.jug.map(function (j) { return { id: j.id, maquina: j.maquina, pts: j.pts, visto: j.visto, pistas: j.pistas, votado: j.voto !== null }; }) };
  },
  privado: function (id) {
    var j = jugadorDe(id); if (!j) return { ok: 1 };
    var soy = id === G.imp;
    return { imp: soy, palabra: soy ? null : G.w.p, pista: soy && !G.sinPista ? CATS_IMP[G.w.c].n : null, fallos: soy ? G.fallos : [], voto: j.voto };
  }
};
