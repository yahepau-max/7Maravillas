// Datos globales: maravillas, blogs, guías (rutas a imágenes y pdfs deben existir en /assets)
const maravillas = [
  {
    nombre: "Pirámides de Giza",
    slug: "giza",
    imagen: "assets/images/piramidedegiza.jpg",
    descripcion: "La única maravilla antigua aún existente.",
    intro: "La Gran Pirámide de Giza (Pirámide de Keops) es la mayor de las pirámides de la meseta de Giza. Construida como tumba real en torno a 2560 a.C., destaca por su precisión constructiva y su escala monumental; sigue siendo objeto de estudio por sus técnicas y alineaciones astronómicas.",
    galeria: ["assets/images/piramidedegiza.jpg","assets/images/piramidedegiza.jpg"],
    timeline: [
      {año:"c.2600 a.C.", texto:"Planes y organización de la necrópolis de Giza."},
      {año:"c.2560 a.C.", texto:"Construcción de la Gran Pirámide de Keops, núcleo del conjunto."},
      {año:"c.2000 a.C.", texto:"Uso y cambios menores en la meseta durante el Imperio Medio y el Nuevo Imperio."},
      {año:"Siglo XIX", texto:"Exploraciones europeas y primeras mediciones científicas modernas."},
      {año:"Finales del Siglo XX", texto:"Estudios con tecnología láser y geofísica que refinan su cronología."}
    ],
    curiosidades: ["Construida como tumba real", "Alineamiento astronómico exacto"],
    coords: [29.9792, 31.1342]
  },
  {
    nombre: "Jardines Colgantes de Babilonia",
    slug: "babilonia",
    imagen: "assets/images/jardinesbabilonia3.jpeg",
    descripcion: "Un paraíso verde en medio del desierto.",
    intro: "Los Jardines Colgantes de Babilonia son una descripción clásica de un jardín en terrazas que habría sido construido para recrear paisajes verdes en la capital neo-babilónica. Su existencia exacta y localización siguen siendo debatidas, pero las fuentes antiguas los presentan como un prodigio de ingeniería hidráulica y estética.",
    galeria: ["assets/images/babilonia1.jpg","assets/images/babilonia2.jpg"],
    timeline: [
      {año:"c.700-600 a.C.", texto:"Descripciones clásicas que sitúan la tradición de jardines en la corte neo-babilónica."},
      {año:"c.600 a.C.", texto:"Periodo atribuido por algunas fuentes a Nabucodonosor II; posible época de esplendor."},
      {año:"c.539 a.C.", texto:"Conquista persa y cambios en la administración de la ciudad."},
      {año:"Siglos XIX-XX", texto:"Arqueólogos modernos debaten la ubicación e interpretación de las fuentes clásicas."}
    ],
    curiosidades: ["Descripciones muy románticas", "No hay evidencia arqueológica concluyente"],
    coords: [32.5364, 44.4200]
  },
  // Agregar las 5 restantes (Estatua de Zeus, Templo de Artemisa, Mausoleo de Halicarnaso, Coloso de Rodas, Faro de Alejandría)
  {
    nombre: "Estatua de Zeus",
    slug: "zeus",
    imagen: "assets/images/estatuazeus.jpg",
    descripcion: "Una obra maestra del escultor Fidias.",
    intro: "La Estatua de Zeus en Olimpia, obra de Fidias, era una icónica representación del dios realizada en marfil y oro. Ubicada en el templo de Olimpia, simbolizaba la devoción y el esplendor artístico de la Grecia clásica y atrajo peregrinos y visitantes por su grandiosidad.",
    galeria: ["assets/images/zeus1.jpg"],
    timeline: [
      {año:"c.450-435 a.C.", texto:"Proyecto y creación de la obra por Fidias en Olimpia."},
      {año:"c.395 d.C.", texto:"Posible traslado o deterioro durante las invasiones y cambios religiosos."},
      {año:"Edad Media", texto:"Referencias de viajeros sobre su desaparición y leyendas asociadas."},
      {año:"Siglo XIX", texto:"Estudios artísticos que reconstruyen su aspecto gracias a descripciones antiguas."}
    ],
    curiosidades: ["Tenía incrustaciones de oro y marfil"],
    coords: [37.6386, 21.6300]
  },
  {
    nombre: "Templo de Artemisa",
    slug: "artemisa",
    imagen: "assets/images/temploartemisa.jpg",
    descripcion: "Una de las construcciones más bellas del mundo antiguo.",
    intro: "El Templo de Artemisa en Éfeso fue famoso por su ornamentación y tamaño. Dedicado a la diosa Artemisa, pasó por varias reconstrucciones y era un centro religioso y comercial que exhibía la riqueza artística de la región jónica.",
    galeria: ["assets/images/artemisa1.jpg"],
    timeline: [
      {año:"c.600-550 a.C.", texto:"Primera construcción monumental en Éfeso, fase arcaica."},
      {año:"c.356 a.C.", texto:"Incendio provocado por Heróstrato; el templo es famoso por este suceso."},
      {año:"c.323-550 a.C.", texto:"Reconstrucciones y reformas posteriores que aumentaron su riqueza ornamental."},
      {año:"Siglo III d.C.", texto:"Deterioro y saqueos en periodos tardíos; ruinas divulgadas por viajeros."}
    ],
    curiosidades: ["Famoso por su grandiosidad"],
    coords: [37.9497, 27.3636]
  },
  {
    nombre: "Mausoleo de Halicarnaso",
    slug: "mausoleo",
    imagen: "assets/images/Mausoleoheli.jpg",
    descripcion: "Un sepulcro monumental que dio nombre al término 'mausoleo'.",
    intro: "El Mausoleo de Halicarnaso fue un monumento funerario erigido para Mausolo y su esposa Artemisia. Integraba esculturas y relieves de gran calidad, y su diseño influyó en la arquitectura funeraria posterior; hoy lo recordamos por sus esculturas dispersas en museos." ,
    galeria: ["assets/images/mausoleo1.jpg"],
    timeline: [
      {año:"c.352-350 a.C.", texto:"Construcción y confirmación del monumento funerario para Mausolo."},
      {año:"c.4º-7º d.C.", texto:"Períodos de uso y reformulación del entorno funerario."},
      {año:"Edad Media", texto:"Saqueos y reutilización de materiales; piezas dispersadas."},
      {año:"Siglo XIX", texto:"Excavaciones y traslado de esculturas a museos europeos."}
    ],
    curiosidades: ["Estructura de mármol tallada con esculturas"],
    coords: [37.0386, 27.4241]
  },
  {
    nombre: "Coloso de Rodas",
    slug: "rodas",
    imagen: "assets/images/colosorodas.jpg",
    descripcion: "Una gigantesca estatua que guardaba la entrada del puerto.",
    intro: "El Coloso de Rodas era una enorme estatua con función conmemorativa y protectora del puerto de Rodas. Erigida para celebrar una victoria, su escala la convirtió en símbolo de ingeniería y prestigio; quedó destruida tras un terremoto, pero su fama perduró en relatos antiguos.",
    galeria: ["assets/images/rodas1.jpg"],
    timeline: [
      {año:"c.305-280 a.C.", texto:"Período de construcción después de la victoria que motivó su erección."},
      {año:"c.226 a.C.", texto:"Terremoto que provocó su caída y ruina parcial."},
      {año:"Siglos siguientes", texto:"Restos y relatos sobre la estatua, y su comercio legendario de metales."},
      {año:"Siglo XX", texto:"Investigaciones históricas que documentan su tamaño y probable ubicación."}
    ],
    curiosidades: ["Se derrumbó tras un terremoto"],
    coords: [36.4511, 28.2278]
  },
  {
    nombre: "Faro de Alejandría",
    slug: "faro",
    imagen: "assets/images/Faro de Alejandría1.jpg",
    descripcion: "Un ejemplo temprano de ingeniería y navegación.",
    intro: "El Faro de Alejandría (Faro de Faros) guiaba a las naves hacia el puerto. Era una obra pionera en la arquitectura de señalización marítima y combinaba un diseño funcional con un impacto simbólico en la ciudad de Alejandría.",
    galeria: ["assets/images/1Faro de Alejandría.jpg"],
    timeline: [
      {año:"c.280 a.C.", texto:"Construcción encabezada por Sostrato de Cnido en la isla de Faros."},
      {año:"Siglos I-V d.C.", texto:"Mantenimiento y uso continuado como punto de referencia para la navegación."},
      {año:"Siglos XIII-XIV", texto:"Daños acumulados por terremotos sucesivos y ruina final."},
      {año:"Siglo XX", texto:"Restos arqueológicos y estudios sobre su estructura y funciones."}
    ],
    curiosidades: ["Sirvió como guía para marineros durante siglos"],
    coords: [31.2135, 29.8853]
  }
];

const blogs = [
  {titulo:"La ingeniería detrás de la Gran Pirámide", img:"assets/images/piramideguiza2.jpg", excerpt:"Un vistazo técnico a su construcción", slug:"ingenieria-piramide"},
  {titulo:"Mitos sobre los Jardines Colgantes", img:"assets/images/jardinesbabilonia2.jpeg", excerpt:"¿Realmente existieron así?", slug:"mitos-jardines"},
  {titulo:"Exploraciones modernas en Giza", img:"assets/images/piramideguiza3.jpeg", excerpt:"Cómo la tecnología revela secretos ocultos", slug:"exploraciones-giza"},
  {titulo:"Arqueología digital: recreando el Faro", img:"assets/images/Faro de Alejandría1.jpg", excerpt:"Modelos 3D y realidad aumentada para el patrimonio", slug:"arqueologia-digital-faro"},
  {titulo:"Rutas y mapas históricos", img:"assets/images/baner.jpg", excerpt:"Cómo se desplazaban las civilizaciones antiguas", slug:"rutas-mapas"},
  {titulo:"Conservación y turismo responsable", img:"assets/images/turismo.jpeg", excerpt:"Buenas prácticas para visitar sitios patrimoniales", slug:"conservacion-turismo"}
];

// Guías de estudio: cada guía apunta a PDF y tiene niveles
const guias = maravillas.map(m => ({
  nombre: m.nombre,
  slug: m.slug,
  imagen: m.imagen,
  resumen: m.descripcion,
  pdf: `assets/guides/${m.slug}.pdf`, // asegúrate de crear esos pdfs
  audio: `assets/guides/${m.slug}.mp3`, // opcional
  niveles: [
    {nivel: "Básico", duracion: "15 min", contenido: "Resumen y datos esenciales"},
    {nivel: "Intermedio", duracion: "30 min", contenido: "Historia y contexto"},
    {nivel: "Avanzado", duracion: "60 min", contenido: "Fuentes, investigaciones y debates"}
  ]
}));
