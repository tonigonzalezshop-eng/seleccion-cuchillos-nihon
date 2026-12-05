/* ============================================================================
 *  knivesCatalog.js — ÚNICO archivo que necesitas editar.
 *  ----------------------------------------------------------------------------
 *  Aquí están TODOS los cuchillos, precios, enlaces y textos del Asesor.
 *  Todos los productos son reales (nihonyastore.com). Para añadir uno nuevo,
 *  copia un bloque { ... } de la lista «knives» y cambia sus datos.
 *
 *  Tras editar:  npm run build  → vuelve a subir la carpeta dist/ a Hostinger.
 * ==========================================================================*/

/* ---------------------------------------------------------------- Tienda -- */
export const store = {
  name: 'NihonyaStore',
  baseUrl: 'https://nihonyastore.com',
  currency: 'EUR',
  locale: 'es-ES',
  // Se añade a cada enlace de producto para medir conversiones en Analytics.
  utm: 'utm_source=asesor&utm_medium=web&utm_campaign=asesor_cuchillos',
  // '_top'  → abre la ficha en la ventana principal (ideal si va en <iframe>)
  // '_blank'→ abre en pestaña nueva
  linkTarget: '_top',
  collectionUrl: 'https://nihonyastore.com',
  // Dedicatoria: el carrito no tiene campo de notas, así que el cliente la envía
  // por WhatsApp o email desde el resumen. Mientras los dos estén vacíos, la
  // dedicatoria no se muestra.
  //   whatsapp: número con prefijo y sin espacios ni «+», p. ej. '34600111222'
  //   email:    dirección de atención al cliente
  contact: { whatsapp: '34744404580', email: 'original@nihonyastore.com' },
};

/* -------------------------------------------------------------- Cuchillos --
 *  type:       gyuto | santoku | nakiri | bunka | deba | yanagiba | petty | pan
 *              (define la silueta SVG que se dibuja)
 *  steelType:  'inox'    → acero inoxidable, fácil cuidado
 *              'carbon'  → acero de alto carbono, para entusiastas
 *  image:      (opcional) foto en public/images/ → './images/archivo.webp'
 *  Ficha (opcionales; se muestran las 4 primeras que existan, en este orden):
 *    lengthMm · steel · hrc · thicknessMm · finish · handle · angle
 *  careNote:   (opcional) texto bajo el precio; si falta se usa uno según steelType
 *  match:      qué respuestas del test favorecen a este cuchillo
 *              use  → ids de las opciones del paso 1
 *              feel → ids de las opciones del paso 2
 * -------------------------------------------------------------------------*/
export const knives = [
  {
    id: 'gyuto-jp-210',
    name: 'Gyuto NIHON JP-210',
    kanji: '牛刀',
    type: 'gyuto',
    placeholder: false, // ✔ datos reales
    price: 124,
    url: 'https://nihonyastore.com/gyuto-nihon-jp-210-acero-sld-22-cm',
    image: './images/gyuto-nihon-jp-210.webp',
    tagline: 'Cuchillo de chef japonés',
    lengthMm: 220,
    thicknessMm: 2.1,
    finish: 'Alto pulido',
    handle: 'Ébano y compuesto verde',
    steel: 'SLD · Damasco',
    steelType: 'inox', // SLD: cuidado sencillo → grupo «Mínimo mantenimiento»
    careNote: 'Lavado a mano y secado inmediato',
    hrc: '62±2',
    angle: 15,
    highlights: ['Todo uso diario', 'Carne, pescado y verdura', 'Mango de ébano'],
    match: { use: ['proteinas', 'diario'], feel: ['equilibrio', 'precision', 'contundencia'] },
  },
  {
    id: 'gyuto-jp-155',
    name: 'Gyuto NIHON JP-155',
    kanji: '牛刀',
    type: 'gyuto',
    placeholder: false, // ✔ datos reales
    price: 412,
    url: 'https://nihonyastore.com/gyuto-nihon-jp-155-acero-zdp-189-20-cm',
    image: './images/gyuto-jp-155.webp',
    tagline: 'Filo extremo para entusiastas',
    lengthMm: 200,
    steel: 'Núcleo ZDP-189',
    hrc: '64±2',
    thicknessMm: 3,
    angle: 15, // 15° ± 1 por lado (ficha del fabricante)
    weightG: 170,
    finish: 'Damasco · alto pulido',
    handle: 'Imitación marfil y carbono',
    steelType: 'carbon', // ZDP-189: acero en polvo muy duro → grupo «Ritual / entusiasta»
    careNote: 'Acero en polvo muy duro · evitar golpes y torsiones',
    highlights: ['Filo de larga duración', 'Precisión en todo uso', 'Acero en polvo ZDP-189'],
    match: { use: ['diario', 'proteinas'], feel: ['precision', 'equilibrio', 'contundencia'] },
  },
  {
    id: 'santoku-tsuchime-170',
    name: 'Santoku Tsuchime 170',
    kanji: '三徳',
    type: 'santoku',
    placeholder: false, // ✔ datos reales
    price: 51,
    url: 'https://nihonyastore.com/nihon-santoku-tsuchime-170-mm',
    image: './images/santoku-tsuchime-170.webp',
    tagline: 'Cuchillo japonés polivalente',
    lengthMm: 170,
    steel: 'Inoxidable',
    finish: 'Martillado tsuchime',
    handle: 'Madera Shiraki',
    steelType: 'inox',
    careNote: 'Lavado a mano y secado inmediato',
    highlights: ['Verdura, carne y pescado', 'Acabado martillado', 'Mango tradicional'],
    match: { use: ['diario', 'verduras'], feel: ['precision', 'equilibrio'] },
  },
  {
    id: 'nakiri-jp-168',
    name: 'Nakiri Aogami n.º 2 · JP-168',
    kanji: '菜切',
    type: 'nakiri',
    placeholder: false, // ✔ datos reales
    price: 344,
    url: 'https://nihonyastore.com/cuchillo-nakiri-jp-168-acero-al-carbono',
    image: './images/nakiri-jp-168.webp',
    tagline: 'Especialista en verduras',
    lengthMm: 187,
    steel: 'Aogami #2',
    hrc: '62±2',
    thicknessMm: 4.1,
    finish: 'Alto pulido',
    handle: 'Almez y cuerno de búfalo',
    steelType: 'carbon',
    careNote: 'Acero al carbono · lavar a mano y secar al momento',
    highlights: ['Picado vertical', 'Acero Aogami #2', 'Desarrolla pátina'],
    match: { use: ['verduras'], feel: ['contundencia', 'equilibrio'] },
  },
  {
    id: 'nakiri-tsuchime-170',
    name: 'Nakiri Tsuchime 170',
    kanji: '菜切',
    type: 'nakiri',
    placeholder: false, // ✔ datos reales
    price: 54,
    url: 'https://nihonyastore.com/nihon-nakiri-tsuchime-170-mm',
    image: './images/nakiri-tsuchime-170.webp',
    tagline: 'Cortes verticales para verduras',
    lengthMm: 170,
    steel: 'Inoxidable',
    finish: 'Martillado tsuchime',
    handle: 'Madera Shiraki',
    steelType: 'inox',
    careNote: 'Lavado a mano y secado inmediato',
    highlights: ['Picado vertical', 'Cortes uniformes', 'Fácil cuidado'],
    match: { use: ['verduras'], feel: ['equilibrio', 'contundencia'] },
  },
  {
    id: 'yanagiba-jp-126',
    name: 'Yanagiba NIHON JP-126',
    kanji: '柳刃',
    type: 'yanagiba',
    placeholder: false, // ✔ datos reales
    price: 195,
    url: 'https://nihonyastore.com/yanagiba-nihon-jp-126-acero-aogami-2-27-cm',
    image: './images/yanagiba-jp-126.webp',
    tagline: 'El cuchillo del sashimi',
    lengthMm: 270,
    steel: 'Núcleo Aogami #2',
    hrc: '62±2',
    thicknessMm: 4.2,
    angle: 15, // 15° ± 1 por lado (ficha del fabricante)
    weightG: 192,
    finish: 'Alto pulido',
    handle: 'Almez y cuerno de búfalo',
    steelType: 'carbon',
    careNote: 'Acero al carbono · secar al momento y aceitar si no se usa',
    highlights: ['Sashimi y sushi', 'Cortes largos de un trazo', 'Desarrolla pátina'],
    match: { use: ['proteinas'], feel: ['precision'] },
  },
  {
    id: 'yanagiba-aogami-240',
    name: 'Yanagiba Aogami n.º 2 · 240',
    kanji: '柳刃',
    type: 'yanagiba',
    placeholder: false, // ✔ datos reales
    price: 345,
    url: 'https://nihonyastore.com/nihon-yanagiba-aogami-no-2-240-mm',
    image: './images/yanagiba-aogami-240.webp',
    tagline: 'Sashimi en formato manejable',
    lengthMm: 240,
    steel: 'Aogami #2',
    hrc: '61–63',
    finish: 'Pulido tradicional',
    handle: 'Madera tradicional',
    steelType: 'carbon',
    careNote: 'Acero al carbono · no inoxidable, secar al momento',
    highlights: ['Sashimi y sushi', 'Hoja de 240 mm, más manejable', 'Desarrolla pátina'],
    match: { use: ['proteinas'], feel: ['precision', 'equilibrio'] },
  },
  {
    id: 'small-deba-tsuchime-120',
    name: 'Small Deba Tsuchime 120',
    kanji: '出刃',
    type: 'deba',
    placeholder: false, // ✔ datos reales
    price: 44,
    url: 'https://nihonyastore.com/small-deba-tsuchime-120-mm',
    image: './images/small-deba-tsuchime-120.webp',
    tagline: 'Compacto para pescado',
    lengthMm: 120,
    steel: 'Inoxidable',
    finish: 'Martillado tsuchime',
    handle: 'Madera Shiraki',
    steelType: 'inox',
    careNote: 'Lavado a mano y secado inmediato',
    highlights: ['Pescado pequeño', 'Cortes controlados', 'Hoja compacta'],
    match: { use: ['proteinas'], feel: ['contundencia'] },
  },
];

/* ------------------------------------------------------------------ Test -- */
export const quiz = [
  {
    id: 'use',
    step: '01',
    kanji: '料理',
    question: '¿Qué cocinas con más frecuencia?',
    options: [
      { id: 'proteinas', label: 'Carne y pescado', hint: 'Cortes precisos', icon: 'fish' },
      { id: 'verduras', label: 'Verduras', hint: 'Picado rápido', icon: 'leaf' },
      { id: 'diario', label: 'De todo', hint: 'Uso diario versátil', icon: 'bowl' },
    ],
  },
  {
    id: 'feel',
    step: '02',
    kanji: '感触',
    question: '¿Qué sensación buscas al cortar?',
    options: [
      { id: 'precision', label: 'Ligereza', hint: 'Precisión quirúrgica', icon: 'feather' },
      { id: 'equilibrio', label: 'Equilibrio', hint: 'Tradicional y neutro', icon: 'balance' },
      { id: 'contundencia', label: 'Contundencia', hint: 'Peso que trabaja por ti', icon: 'weight' },
    ],
  },
  {
    id: 'care',
    step: '03',
    kanji: '手入',
    question: '¿Cuánto mantenimiento quieres?',
    options: [
      { id: 'inox', label: 'Mínimo', hint: 'Inoxidable · fácil cuidado', icon: 'shield' },
      { id: 'carbon', label: 'Ritual', hint: 'Alto carbono · para entusiastas', icon: 'flame' },
    ],
  },
];

// Pesos del algoritmo de recomendación (súbelos/bájalos para ajustar).
export const scoring = { use: 4, feel: 2, care: 3 };

/* --------------------------------------------------- Comparador anatomía -- */
export const anatomy = {
  gyuto: {
    label: 'Gyuto', kanji: '牛刀', tip: 'Punta aguda', curve: 'Vientre curvo',
    angle: 15, motion: 'rock', motionLabel: 'Mecedora', length: '180–270 mm',
    bestFor: ['Carne', 'Pescado', 'Todo uso'],
  },
  santoku: {
    label: 'Santoku', kanji: '三徳', tip: 'Pie de oveja', curve: 'Curva suave',
    angle: 15, motion: 'push', motionLabel: 'Empuje hacia delante', length: '160–180 mm',
    bestFor: ['Verdura', 'Carne', 'Pescado'],
  },
  nakiri: {
    label: 'Nakiri', kanji: '菜切', tip: 'Punta cuadrada', curve: 'Filo recto',
    angle: 15, motion: 'chop', motionLabel: 'Empuje vertical', length: '160–180 mm',
    bestFor: ['Verdura', 'Hierbas', 'Juliana'],
  },
  bunka: {
    label: 'Bunka', kanji: '文化', tip: 'K-tip invertida', curve: 'Filo casi plano',
    angle: 12, motion: 'push', motionLabel: 'Empuje + punta', length: '165–190 mm',
    bestFor: ['Verdura', 'Detalle', 'Todo uso'],
  },
  deba: {
    label: 'Deba', kanji: '出刃', tip: 'Punta robusta', curve: 'Vientre curvo',
    angle: 15, motion: 'chop', motionLabel: 'Corte controlado', length: '105–210 mm',
    bestFor: ['Pescado', 'Limpieza', 'Porciones'],
  },
  yanagiba: {
    label: 'Yanagiba', kanji: '柳刃', tip: 'Punta afilada', curve: 'Filo largo y recto',
    angle: 15, motion: 'pull', motionLabel: 'Tirón largo', length: '210–330 mm',
    bestFor: ['Sashimi', 'Sushi', 'Filetes finos'],
  },
};
// Hojas que aparecen en el comparador (Bunka está definido arriba: añádelo aquí cuando lo vendas).
export const anatomyOrder = ['gyuto', 'santoku', 'nakiri', 'deba', 'yanagiba'];

/* ------------------------------------------------------ Guía de cuidado -- */
export const careGuide = [
  {
    id: 'wash', kanji: '洗', title: 'Lavado a mano', icon: 'wash',
    tips: ['Agua tibia y jabón suave', 'Nunca en lavavajillas', 'Del lomo hacia el filo'],
  },
  {
    id: 'dry', kanji: '乾', title: 'Secado inmediato', icon: 'dry',
    tips: ['Paño de algodón seco', 'Sin dejarlo en remojo', 'Carbono: gota de aceite de camelia'],
  },
  {
    id: 'board', kanji: '板', title: 'Tabla de madera o goma', icon: 'board',
    tips: ['Hinoki, nogal o goma', 'Evita vidrio, mármol y bambú duro', 'Nada de raspar con el filo'],
  },
  {
    id: 'stone', kanji: '砥', title: 'Piedra de afilar', icon: 'stone',
    tips: ['#1000: recuperar el filo', '#3000–5000: afilado fino', '#10000: pulido espejo · mantén 15°'],
  },
];

/* ---------------------------------------------------------- Complementos --
 *  Productos que aparecen bajo la «Guía de cuidado».
 *  care: id de la tarjeta de cuidado con la que se relacionan ('board' | 'stone' | 'wash' | 'dry'),
 *        o '' si no pertenece a ninguna (entonces usa kanji + category propios)
 *  note: (opcional) frase corta destacada bajo el nombre
 *  specs: 2–4 datos cortos que se muestran como etiquetas
 *  line: explicación de 1 línea (se usa en «Crea tu set»)
 *  packaging: cómo llega (paso «Así lo recibirás»). Vacío = «En su embalaje original»
 *  placeholder: true → producto aún no disponible: no aparece en ningún sitio.
 * -------------------------------------------------------------------------*/
export const accessories = [
  {
    id: 'tabla-acacia-35x25',
    packaging: 'En caja de cartón a su medida',
    line: 'Madera que respeta el filo · la ranura recoge los jugos',
    care: 'board',
    category: 'Tabla de corte',
    name: 'Tabla de acacia 35 × 25 cm',
    price: 39.99,
    url: 'https://nihonyastore.com/tabla-de-cortar-de-madera-maciza-con-ranura',
    image: './images/tabla-acacia-35x25.webp',
    specs: ['Acacia natural', '35 × 25 cm', 'Grosor 2,6 cm', 'Ranura para líquidos'],
  },
  {
    id: 'tabla-acacia-mango-41x22',
    packaging: 'En caja de cartón a su medida',
    line: 'Ligera y con asa · para cortar y servir en la mesa',
    care: 'board',
    category: 'Tabla de corte',
    name: 'Tabla de acacia con mango 41 × 22 cm',
    price: 39.9,
    url: 'https://nihonyastore.com/tabla-de-corte-de-acacia-con-mango-nihon',
    image: './images/tabla-acacia-mango-41x22.webp',
    specs: ['Acacia natural', '41 × 22 cm', 'Grosor 1,9 cm', 'Asa para colgar'],
  },
  {
    id: 'piedra-xinzuo-1000-5000',
    packaging: 'En caja de cartón rígida',
    line: 'Doble cara: recupera el filo (#1000) y lo afina (#5000)',
    care: 'stone',
    category: 'Piedra de afilar',
    name: 'Piedra XINZUO grano 1000 / 5000',
    price: 39.99,
    url: 'https://nihonyastore.com/set-de-piedra-de-afilar-xinzuo-grano-10005000',
    image: './images/piedra-xinzuo-1000-5000.webp',
    specs: ['#1000 afilado', '#5000 pulido fino', 'Base de madera', 'Guía de ángulo'],
  },
  {
    id: 'piedra-hezhen-3000-10000',
    packaging: 'En caja de cartón rígida',
    line: 'Para el acabado: filo fino y pulido espejo',
    care: 'stone',
    category: 'Piedra de afilar',
    name: 'Piedras HEZHEN grano 3000 / 10000',
    price: 49.99,
    url: 'https://nihonyastore.com/piedra-de-afilar-hezhen-grano-3000-10000',
    image: './images/piedra-hezhen-3000-10000.webp',
    specs: ['#3000 afilado fino', '#10000 pulido espejo', 'Solo con agua', 'Con estuche'],
  },
  {
    id: 'delantal-heritage',
    packaging: 'En su embalaje original',
    line: 'Lona y cuero para el ritual en la cocina',
    care: '', // no pertenece a un gesto de cuidado
    kanji: '前掛',
    category: 'Equipo de cocina',
    name: 'Delantal Heritage NIHON',
    price: 34.99,
    url: 'https://nihonyastore.com/delantal-heritage-nihon',
    image: './images/delantal-heritage.webp',
    specs: ['Lona y cuero de plena flor', '3 bolsillos', 'Tirantes cruzados'],
  },
  {
    id: 'panuelo-marfil-renacer',
    packaging: 'En su embalaje original',
    line: 'Furoshiki marfil para envolver el regalo',
    care: '',
    kanji: '風呂敷',
    category: 'Envolver y regalar',
    name: 'Pañuelo NIHON Marfil · Renacer y Gratitud',
    note: 'Envuelve tu cuchillo para regalarlo',
    price: 24.99,
    url: 'https://nihonyastore.com/panuelo-nihon-marfil-renacer-y-gratitud',
    image: './images/panuelo-marfil-renacer.webp',
    specs: ['70 × 70 cm', 'Satinado efecto seda', 'Furoshiki reutilizable'],
  },
  {
    id: 'panuelo-negro-circulo',
    packaging: 'En su embalaje original',
    line: 'Furoshiki negro con ensō dorado',
    care: '',
    kanji: '風呂敷',
    category: 'Envolver y regalar',
    name: 'Pañuelo NIHON Negro · Círculo Infinito',
    note: 'Envuelve tu cuchillo para regalarlo',
    price: 24.99,
    url: 'https://nihonyastore.com/panuelo-nihon-negro-circulo-infinito',
    image: './images/panuelo-negro-circulo.webp',
    specs: ['70 × 70 cm', 'Ensō dorado y olas seigaiha', 'Furoshiki reutilizable'],
  },
  {
    id: 'panuelo-azul-calma',
    packaging: 'En su embalaje original',
    line: 'Furoshiki azul marino con olas doradas',
    care: '',
    kanji: '風呂敷',
    category: 'Envolver y regalar',
    name: 'Pañuelo NIHON Azul Marino · Calma y Protección',
    note: 'Envuelve tu cuchillo para regalarlo',
    price: 24.99,
    url: 'https://nihonyastore.com/panuelo-nihon-azul-marino-calma-y-proteccion',
    image: './images/panuelo-azul-calma.webp',
    specs: ['70 × 70 cm', 'Olas seigaiha doradas', 'Furoshiki reutilizable'],
  },
];

/* ---------------------------------------------- Packaging y regalo --
 *  gift.enabled: pon false para ocultar el aviso de regalo en toda la web.
 * -------------------------------------------------------------------------*/
export const gift = {
  enabled: true,
  value: 24.99, // precio del pañuelo: se muestra como «valorado en …»
  short: 'Pañuelo NIHON de regalo',
  long: 'Cada pedido incluye un pañuelo NIHON de regalo',
  detail: 'Uno de nuestros 3 diseños, elegido al azar',
};

export const packaging = [
  { image: './images/packaging-caja-cerrada.webp', title: 'Caja NIHON', caption: 'Negro mate con relieve' },
  { image: './images/packaging-caja-abierta.webp', title: 'Interior en satén', caption: 'Tu cuchillo, protegido' },
  { image: './images/packaging-furoshiki-negro.webp', title: 'Envuelto en furoshiki', caption: 'La tradición japonesa del regalo' },
  { image: './images/packaging-furoshiki-regalo.webp', title: 'Pañuelo de regalo', caption: 'Para usar una y otra vez' },
];

/* =========================================================================
 *  CREA TU SET / REGALO
 * =========================================================================*/

/* Paso 1 · Motivo. gift: true muestra la dedicatoria con la tarjeta japonesa.
 *  seal: kanji del sello rojo de la tarjeta · sample: texto de ejemplo. */
export const occasions = [
  { id: 'personal', kanji: '己', label: 'Para mí', hint: 'Uso personal', icon: 'grip', gift: false },
  {
    id: 'celebracion', kanji: '寿', label: 'Regalo especial', hint: 'Boda, aniversario…', icon: 'gift', gift: true,
    seal: '寿', sample: 'Para que cada comida juntos sea una celebración.',
  },
  {
    id: 'chef', kanji: '匠', label: 'Regalo para chef', hint: 'Profesional o apasionado', icon: 'flame', gift: true,
    seal: '匠', sample: 'Para unas manos que cocinan con alma.',
  },
];

/* Paso 3 · Ritual de cuidado: ids de «accessories» que se ofrecen (en este orden).
 */
export const ritualItems = [
  'piedra-xinzuo-1000-5000',
  'piedra-hezhen-3000-10000',
  'tabla-acacia-35x25',
  'tabla-acacia-mango-41x22',
  'delantal-heritage',
];

/* Paso 4 · Presentación: cómo llega cada cosa (solo informativo, no suma al precio). */
export const delivery = {
  knife: {
    kanji: '箱',
    title: 'Cada cuchillo, en su Caja NIHON',
    line: 'Negro mate con relieve e interior en satén, envuelta en un furoshiki',
    images: ['./images/packaging-caja-abierta.webp', './images/packaging-furoshiki-negro.webp'],
  },
  othersTitle: 'Los complementos, en su propio embalaje',
  othersDefault: 'En su embalaje original',
  // Sugerencia de furoshiki cuando el set es un regalo o no lleva cuchillo
  wrapHint: '¿Es un regalo? Envuélvelo en un furoshiki y presúmelo como en Japón',
};

/* Paso 4 (opcional) · Furoshiki a elegir: ids de «accessories». */
export const wrapItems = ['panuelo-marfil-renacer', 'panuelo-negro-circulo', 'panuelo-azul-calma'];

export const configurator = {
  storageKey: 'nihon-set-v1', // recuerda el set del cliente si vuelve a la página
  // Los botones de compra del resumen abren cada producto en pestaña nueva
  // para no perder el set mientras se añade todo al carrito.
  linkTarget: '_blank',
  maxMessage: 160, // caracteres máximos de la dedicatoria
  // Texto que acompaña a los botones de enviar la dedicatoria (resumen final)
  dedicationNote: 'Haz tu pedido y envíanos la dedicatoria con tu nombre: la incluiremos en el paquete',
  steps: [
    { id: 'motivo', kanji: '由', label: 'Motivo', question: '¿Para quién es?' },
    { id: 'hoja', kanji: '刃', label: 'Hoja', question: 'Elige la hoja principal', hint: 'Puedes elegir más de una' },
    { id: 'ritual', kanji: '研', label: 'Ritual', question: 'Completa el ritual de cuidado', hint: 'Opcional' },
    { id: 'presentacion', kanji: '包', label: 'Presentación', question: 'Así lo recibirás' },
  ],
};

/* =========================================================================
 *  PACKS
 *  Cualquier set de «Crea tu set» con minItems piezas o más es un pack
 *  (lleva las monedas de packBonus).
 *  Descuento: no hay código en la tienda; el cliente lo pide por WhatsApp
 *  (store.contact.whatsapp) desde el resumen. Los precios se muestran
 *  siempre sin descontar.
 *  enabled: false → oculta el aviso del descuento, el botón de WhatsApp
 *  y la línea del descuento en las tarjetas de packs.
 * =========================================================================*/
export const packDiscount = {
  enabled: true,
  percent: 3,
  minItems: 2,
};

// Regalo extra que llevan todos los packs (enabled: false para ocultarlo)
export const packBonus = {
  enabled: true,
  kanji: '銭',
  text: 'Monedas japonesas auténticas', // línea del resumen y de las tarjetas
  short: 'monedas japonesas', // aviso: «… + monedas japonesas de regalo»
};

/* Ideas de packs (sección bajo «Complementos»). Son sugerencias: el cliente
 *  las abre en «Crea tu set» y puede cambiarlas.
 *  items: ids de cuchillos o complementos · occasion: motivo preseleccionado */

export const packs = [
  {
    id: 'iniciacion',
    kanji: '初',
    name: 'Pack Iniciación Nihon',
    tagline: 'Tu primer cuchillo japonés, listo para durar',
    items: ['santoku-tsuchime-170', 'tabla-acacia-35x25', 'piedra-xinzuo-1000-5000'],
    occasion: 'personal',
  },
  {
    id: 'ritual',
    kanji: '研',
    name: 'Pack Ritual de Mantenimiento',
    tagline: 'Del filo perdido al pulido espejo',
    items: ['piedra-xinzuo-1000-5000', 'piedra-hezhen-3000-10000'],
    occasion: 'personal',
  },
  {
    id: 'maestro',
    kanji: '匠',
    name: 'Pack Regalo Maestro',
    tagline: 'El set completo para quien vive la cocina',
    items: ['gyuto-jp-155', 'piedra-hezhen-3000-10000', 'tabla-acacia-mango-41x22', 'delantal-heritage'],
    occasion: 'chef',
  },
  {
    id: 'pescado',
    kanji: '刺',
    name: 'Pack Maestro del Pescado',
    tagline: 'Desespinar, filetear y cortar sashimi',
    items: ['small-deba-tsuchime-120', 'yanagiba-jp-126', 'tabla-acacia-35x25'],
    occasion: 'personal',
  },
];

/* ------------------------------------------------------- Textos de la UI -- */
export const copy = {
  brand: 'NihonyaStore',
  heroEyebrow: 'Asesor de cuchillos',
  heroTitle: 'Encuentra la hoja\nque corta como tú',
  heroKanji: '包丁',
  heroCta: 'Empezar el test',
  nav: { quiz: 'Test', anatomy: 'Anatomía', care: 'Cuidado', set: 'Crea tu set' },
  tabs: { advisor: 'Asesor de cuchillos', set: 'Crea tu set · Regalo' },
  setTitle: 'Crea tu set o regalo perfecto',
  setSummaryTitle: 'Tu set',
  packsTitle: 'Packs y regalos',
  packsHint: 'Ideas para empezar, cuidar o regalar · o crea el tuyo',
  packagingTitle: 'Así llega tu pedido',
  quizTitle: 'Encuentra tu hoja ideal',
  anatomyTitle: 'Anatomía de la hoja',
  careTitle: 'Cuidado en 4 gestos',
  careHint: 'Pasa el ratón o toca cada tarjeta',
  accessoriesTitle: 'Complementos para tu cuchillo',
  resultEyebrow: 'Tu hoja ideal',
  resultCta: 'Ver en la tienda',
  resultRestart: 'Repetir test',
  resultAlt: 'También te encaja',
  footer: 'Cuchillería de tradición japonesa · Seleccionada por NihonyaStore',
};
