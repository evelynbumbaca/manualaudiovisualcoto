/* ============================================================
   DATA — categorías y elementos del manual.

   Cada elemento usa los mismos campos que la ficha. Lo que no
   se declara sale de BASE (contenido de ejemplo), así se puede
   ir completando elemento por elemento sin que la ficha quede
   incompleta.

   Para agregar un elemento: sumarlo a ELEMENTOS con su `id`,
   `nombre` y `tipo`, y agregar su link en CONFIG.drive con la
   misma clave que el `id`.

   Nombres de archivo esperados (ver README):
     imagen del elemento →  assets/img/img-[id].webp
     demo de cada paso   →  assets/video/demo-[id]-01.mp4 …
   ============================================================ */

window.TIPOS = [
  { id: "templates-cursos", nombre: "Templates cursos",       corto: "Cursos",  desc: "Portadas y estructura del curso." },
  { id: "templates-videos", nombre: "Templates videos",   corto: "Videos",  desc: "Piezas y recursos para armar videos." },
  { id: "plantillas",       nombre: "Presets y ajustes",      corto: "Presets", desc: "Configuraciones y plantillas que se importan." },
  { id: "marcas",           nombre: "Marcas animadas",        corto: "Marcas",  desc: "Firmas institucionales animadas." }
];

/* Contenido por defecto de la ficha (ejemplo, a reemplazar) */
window.BASE = {
  app: "After Effects",
  quees: "Descripción breve del elemento, en una línea.",
  cuando: "Momento del curso o del video en el que corresponde usarlo.",
  /* Cada paso lleva una imagen (assets/img/), mismo tamaño 16:9 */
  pasos: [
    { t: "Copiá y pegá", d: "Copiá y pegá el archivo dentro de la carpeta audiovisual del area correspondiente.", img: "paso-01.png" },
    { t: "Cambiá colores y textos", d: "Cambiá los colores de cada elemento y los textos.", img: "paso-02.png" },
    { t: "Exportá", d: "Exportá los elementos en la carpeta audiovisual del curso que estas creando.", img: "paso-03.png" }
  ],
  color: {
    pasos: [
      "Abrí la composición 00_COLOR: concentra todos los controles de color de la pieza.",
      "Cambiá el color desde los controles de efecto, no desde las capas individuales.",
      "Usá los 6 tonos de la paleta del área: no se mezclan paletas de distintas áreas."
    ],
    /* Paleta institucional de Recursos Humanos: 6 tonos,
       del más oscuro (1) al más claro (6). */
    paletaNombre: "Recursos Humanos",
    paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
    /* Qué posición de la paleta usa cada área de la pieza.
       `usa` son números del 1 al 6. */
    areas: [
      { area: "Fondo de la pieza", usa: [], nota: "Blanco" },
      { area: "Contenedor del título", usa: [1] },
      { area: "Líneas de los costados", usa: [4, 6] },
      { area: "Elemento a definir", usa: [2, 3] }
    ]
  },
  /* Márgenes: imagen en assets/img/margenes-[id].png y valores en px */
  margenes: { ancho: "", alto: "" },
  texto: {
    /* Tipografía y tamaño en px de cada nivel de texto (completar) */
    bloques: [
      { campo: "Título", fuente: "Faible Black", px: "129", alt: ["100", "80"], altNota: "Si el título es muy largo" },
      { campo: "Subtítulo", fuente: "Raleway Regular", px: "55" },
      { campo: "Texto", fuente: "", px: "" }
    ],
    pasos: [
      "Entrá a la composición de texto y desbloqueá sólo las capas marcadas EDIT.",
      "Escribí sobre el texto existente para conservar tamaño, tracking y posición.",
      "No muevas ni reescales el bloque de texto: el ancho ya está calculado."
    ],
    editables: [{ campo: "Texto principal", nota: "definir máx. de caracteres" }],
    bloqueados: [
      { campo: "Logo y su aire", nota: "" },
      { campo: "Familia y tamaño tipográfico", nota: "" },
      { campo: "Timing de la animación", nota: "" }
    ]
  },
  exportar: {
    formato: "MP4 · H.264",
    resolucion: "1920 × 1080 · 25 fps",
    destino: "Guía Audiovisual \\ Cursos \\ [curso] \\ [carpeta del elemento]",
    nombre: "[curso]_[elemento]_v[nn].mp4",
    extra: "Sin audio. Preset de exportación incluido en el proyecto."
  },
  importante: [
    { t: "No guardar sobre el archivo maestro", d: "Rompe el template para el resto del equipo. Siempre copia primero." },
    { t: "Respetar el largo de texto indicado", d: "Si se pasa, el texto se corta en el render y recién se ve al exportar." },
    { t: "Exportar sin pista de audio", d: "El sonido se suma en el armado final del curso." }
  ]
};

/* Exportar e Importante, compartidos por las portadas */
var PORTADA_EXPORT = {
  formato: "MP4 · H.264",
  resolucion: "2520 px × 1260 px",
  destino: "Proyectos e-learning\\Area Correspondiente\\Cursos correspondiente\\- Audiovisual\\Portadas",
  nombre: "portada-[nombre-del-curso].mp4",
  extra: "Nombre en minúsculas, sin tildes y con guiones en lugar de espacios. Ej.: portada-atencion-al-cliente.mp4"
};
var PORTADA_EXPORT_UNIDAD = Object.assign({}, PORTADA_EXPORT, {
  nombre: "portada-[nombre-de-la-unidad]-[número].mp4",
  extra: "Nombre en minúsculas, sin tildes y con guiones en lugar de espacios, terminado en el número de unidad. Ej.: portada-higiene-y-seguridad-3.mp4"
});
var PORTADA_EXPORT_UNIDAD0 = Object.assign({}, PORTADA_EXPORT, {
  nombre: "portada-[nombre-de-la-unidad]-0.mp4",
  extra: "Nombre en minúsculas, sin tildes y con guiones en lugar de espacios, terminado en 0. Ej.: portada-bienvenida-0.mp4"
});
var PORTADA_MARGENES = { img: "margenes-portadas.png", ancho: "328", alto: "101" };
var PORTADA_IMPORTANTE = [
  { t: "No guardar sobre el archivo maestro", d: "Rompe el template para el resto del equipo. Siempre copia primero." },
  { t: "Respetar tamaños de texto indicados", d: "" },
  { t: "Exportar con pista de audio", d: "Las portadas tienen música y sonido." }
];

const PORTADA_COLOR = {
  pasos: [
    "Abrí la composición 00_COLOR: concentra todos los controles de color de la pieza.",
    "Cambiá el color desde los controles de efecto, no desde las capas individuales.",
    "Usá los 6 tonos de la paleta del área: no se mezclan paletas de distintas áreas."
  ],
  paletaNombre: "Recursos Humanos",
  paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"]
};
const PORTADA_TEXTO = window.BASE.texto;
/* Portadas de curso: el título entra grande y después se reduce a su lugar final */
const PORTADA_TEXTO_CURSO = Object.assign({}, PORTADA_TEXTO, {
  bloques: [
    Object.assign({}, PORTADA_TEXTO.bloques[0], { campo: "Título (entrada, al centro)" }),
    { campo: "Título (lugar final)", fuente: PORTADA_TEXTO.bloques[0].fuente, px: "55" },
    { campo: "Área", fuente: "Raleway Regular", px: "55" }
  ]
});
/* Portadas de unidad: el fondo cambia con el número de unidad */
const PORTADA_UNIDAD_REGLAS = {
  porUnidad: [
    ["Unidad 0 y 1", 1, 4, 6, 5],
    ["Unidad 2", 2, 4, 6, 5],
    ["Unidad 3", 3, 5, 6, 5],
    ["Unidad 4", 4, 2, 1, 1],
    ["Unidad 5", 5, 2, 1, 1],
    ["Unidad 6", 6, 2, 1, 1]
  ],
  reglas: [
    { t: "Fondo", d: "La unidad 1 usa el tono 1 (el más oscuro) y cada unidad siguiente baja un tono hacia el más claro, hasta la unidad 6 (tono 6). Desde la unidad 7 se vuelve a empezar: 7 = tono 1, 8 = tono 2, etc. La unidad 0 usa el tono 1." },
    { t: "Líneas en fondos oscuros (unidades 1 a 3)", d: "Las líneas mantienen sus tonos (oscuras en tono 4, claras en tono 6). Si un tono queda a menos de 2 posiciones del fondo, pasa a fondo + 2. Ej.: con fondo tono 3, las líneas oscuras pasan a tono 5." },
    { t: "Líneas en fondos claros (unidades 4 a 6)", d: "Las líneas pasan a los tonos oscuros para que no se pierdan: las claras van en tono 1 y las oscuras en tono 2. Se mantienen así para las tres unidades, sin cambiar en cada una." },
    { t: "Rueda de título", d: "Rueda de título 1 al 50 % de opacidad (sube con el destello del título y desaparece al final); rueda de título 2 al 60 %. En fondos oscuros (unidades 1 a 3) usa el tono 5, el segundo más claro. En fondos claros (unidades 4 a 6) usa el tono 1, el más oscuro." },
    { t: "Título, «Unidad N» y logo de la rueda", d: "Siempre en blanco, en todas las unidades." }
  ]
};

window.ELEMENTOS = [
  /* ── Templates cursos ─────────────────────────────────── */
  { id: "portada-curso-corto", nombre: "Portada curso corto", tipo: "templates-cursos",
    exportar: PORTADA_EXPORT, importante: PORTADA_IMPORTANTE, margenes: PORTADA_MARGENES,
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Portadas",
    quees: "Portada de apertura para cursos de un solo módulo o cápsulas.",
    cuando: "Primer frame de cursos breves, sin división en unidades.",
    /* `img` = frame estático (lo que se ve en reposo)
       `anim` = WebP animado (corre al pasar el mouse y dentro de la ficha) */
    img: "img-portada-curso-corto.png",
    anim: "anim-portada-curso-corto.webp",
    texto: PORTADA_TEXTO_CURSO,
    color: {
      pasos: [
        "Abrí la composición 00_COLOR: concentra todos los controles de color de la pieza.",
        "Cambiá el color desde los controles de efecto, no desde las capas individuales.",
        "Usá los 6 tonos de la paleta del área: no se mezclan paletas de distintas áreas."
      ],
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      /* Imagen de referencia con los elementos marcados.
         En `areas`, x / y son el % de la imagen donde va el punto. */
      ref: "ref-portada-curso-corto.png",
      areas: [
        { area: "Contenedor del título", usa: [1], x: 50, y: 46.4 },
        { area: "Texto del título", usa: [], nota: "Blanco" },
        { area: "Líneas oscuras", usa: [4], x: 10.5, y: 20 },
        { area: "Líneas claras", usa: [6], x: 7.4, y: 45 },
        { area: "Rueda de unidad", usa: [1, 2, 3, 4, 5, 6], x: 82.5, y: 21.7 },
        { area: "Fondo de la pieza", usa: [], nota: "Blanco", x: 26, y: 62 },
        { area: "Bajada y logos", usa: [], nota: "Negro institucional", x: 23.3, y: 84.6 }
      ]
    } },

  { id: "portada-curso-largo", nombre: "Portada curso largo", tipo: "templates-cursos",
    exportar: PORTADA_EXPORT, importante: PORTADA_IMPORTANTE, margenes: PORTADA_MARGENES,
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Portadas",
    quees: "Portada de apertura para cursos de más de un módulo.",
    cuando: "Primer frame del curso, antes de la portada de unidad.",
    img: "img-portada-curso-largo.png",
    anim: "anim-portada-curso-largo.webp",
    texto: PORTADA_TEXTO_CURSO,
    color: Object.assign({}, PORTADA_COLOR, {
      ref: "img-portada-curso-largo.png",
      areas: [
        { area: "Forma de fondo", usa: [1], x: 15, y: 60 },
        { area: "Fondo claro", usa: [], nota: "Blanco", x: 70, y: 45 },
        { area: "Título y bajada", usa: [], nota: "Blanco", x: 22, y: 27 },
        { area: "Líneas claras", usa: [6], x: 90, y: 64.5 },
        { area: "Rueda de unidad", usa: [1, 2, 3, 4, 5, 6], x: 76.6, y: 22.5 },
        { area: "Logos", usa: [], nota: "Blanco", x: 24, y: 85 }
      ]
    }) },

  { id: "portadas-unidad", nombre: "Portadas de unidad", tipo: "templates-cursos",
    exportar: PORTADA_EXPORT_UNIDAD, importante: PORTADA_IMPORTANTE, margenes: PORTADA_MARGENES,
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Portadas",
    quees: "Portadas internas que separan las unidades de un curso.",
    cuando: "Al inicio de cada unidad, después de la portada del curso.",
    img: "img-portadas-unidad.png",
    anim: "anim-portadas-unidad.webp",
    texto: Object.assign({}, PORTADA_TEXTO, {
      pasos: PORTADA_TEXTO.pasos.concat(["Para cambiar el número de unidad, dentro de la composición hacé doble clic en la precomp Rueda de unidad y cambiá el número."])
    }),
    color: Object.assign({}, PORTADA_COLOR, PORTADA_UNIDAD_REGLAS, {
      ref: "img-portadas-unidad.png",
      areas: [
        { area: "Fondo de la pieza", usa: [1], nota: "Cambia con la unidad (ver tabla)", x: 20, y: 75 },
        { area: "Rueda de título", usa: [5], nota: "Tono 1 en fondos claros" },
        { area: "Título", usa: [], nota: "Blanco", x: 50, y: 51 },
        { area: "Líneas oscuras", usa: [4], x: 14.3, y: 16.7 },
        { area: "Líneas claras", usa: [6], x: 5.8, y: 30 },
        { area: "Rueda de unidad con texto 'Unidad 1'", usa: [1, 2, 3, 4, 5, 6], x: 75.8, y: 23 }
      ]
    }) },

  { id: "portada-unidad-0", nombre: "Portada de unidad 0", tipo: "templates-cursos",
    exportar: PORTADA_EXPORT_UNIDAD0, importante: PORTADA_IMPORTANTE, margenes: PORTADA_MARGENES,
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Portadas",
    quees: "Portada de la unidad introductoria del curso.",
    cuando: "Antes de la primera unidad de contenido, para presentar el curso.",
    img: "img-portada-unidad-0.png",
    anim: "anim-portada-unidad-0.webp",
    texto: PORTADA_TEXTO,
    color: Object.assign({}, PORTADA_COLOR, {
      reglas: [PORTADA_UNIDAD_REGLAS.reglas[3], PORTADA_UNIDAD_REGLAS.reglas[4]],
      ref: "img-portada-unidad-0.png",
      areas: [
        { area: "Fondo de la pieza", usa: [1], x: 20, y: 75 },
        { area: "Título", usa: [], nota: "Blanco", x: 50, y: 51 },
        { area: "Líneas oscuras", usa: [4], x: 14.3, y: 16.7 },
        { area: "Líneas claras", usa: [6], x: 5.8, y: 30 },
        { area: "Rueda de unidad", usa: [1, 2, 3, 4, 5, 6], x: 75.8, y: 21.4 }
      ]
    }) },

  /* ── Templates videos ─────────────────────────────────── */
  { id: "intro", nombre: "Intro", tipo: "templates-videos",
    img: "img-intro.png",
    anim: "anim-intro.webp",
    quees: "Cabecera animada de apertura del video.",
    cuando: "Primeros segundos de cada video del curso.",
    margenes: { subtitulo: "Margen de título de intro", img: "margenes-intro-crop.png", ancho: "31", alto: "50" },
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-intro.png",
      areas: [
        { area: "Fondo de la pieza", usa: [3], x: 62, y: 16 },
        { area: "Texto del título", usa: [], nota: "Blanco" },
        { area: "Líneas oscuras", usa: [1], x: 18.5, y: 29 },
        { area: "Líneas claras", usa: [6], x: 86, y: 84 }
      ]
    }),
    texto: Object.assign({}, window.BASE.texto, {
      bloques: [
        { campo: "Título", fuente: "Raleway Bold", px: "120", alt: ["100", "80"], altNota: "Si el título es muy largo" },
        { campo: "Subtítulo", fuente: "Raleway Regular", px: "55" },
        { campo: "Texto", fuente: "", px: "" }
      ]
    }) },

  { id: "outro", nombre: "Outro", tipo: "templates-videos",
    img: "img-outro.png",
    anim: "anim-outro.webp",
    quees: "Cierre animado con la firma del sector.",
    cuando: "Último bloque del video, después del contenido.",
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-outro.png",
      areas: [
        { area: "Fondo de la pieza", usa: [3], x: 21, y: 74 },
        { area: "Logo de Recursos Humanos", usa: [], nota: "Blanco", x: 42, y: 50 },
        { area: "Líneas oscuras (costado y línea inferior)", usa: [1], x: 15.9, y: 31.5 },
        { area: "Líneas claras (costado y arco)", usa: [6], x: 93.5, y: 78.7 }
      ]
    }) },

  { id: "zocalo", nombre: "Zócalo", tipo: "templates-videos",
    img: "img-zocalo.png",
    anim: "anim-zocalo.webp",
    quees: "Banda inferior para nombre, cargo o dato de referencia.",
    cuando: "Cuando aparece una persona hablando o hay un dato a sostener en pantalla.",
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-zocalo.png",
      areas: [
        { area: "Fondo del zócalo", usa: [3], x: 45, y: 70 },
        { area: "Zócalo blanco (detrás)", usa: [], nota: "Blanco", x: 22, y: 22 },
        { area: "Flecha punteada", usa: [5], x: 5, y: 68 },
        { area: "Círculo con borde oscuro y línea inferior", usa: [1], x: 86, y: 25 },
        { area: "Círculo chico y arco claro", usa: [6], x: 93, y: 58 }
      ]
    }) },

  { id: "cartel-animado", nombre: "Cartel animado", tipo: "templates-videos",
    img: "img-cartel-animado.png",
    anim: "anim-cartel-animado.webp",
    quees: "Cartel que entra en pantalla para destacar una idea corta.",
    cuando: "Para reforzar un concepto puntual dentro de una explicación.",
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-cartel-animado.png",
      areas: [
        { area: "Forma color", usa: [3], x: 49, y: 50 },
        { area: "Flechas (curva y punteada)", usa: [5], x: 74, y: 25 },
        { area: "Forma blanca, X, zigzag y círculo", usa: [], nota: "Blanco", x: 20.5, y: 51 }
      ]
    }) },

  { id: "elementos", nombre: "Elementos", tipo: "templates-videos",
    app: "Premiere Pro",
    img: "img-elementos.png",
    anim: "anim-elementos.mp4",
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Intro y elementos\\Elementos.mogrt",
    fijarPasos: true,
    quees: "Plantilla de gráficos animados con 9 elementos de señalización: Flecha, Flecha 2, Flecha con línea punteada, Línea punteada, Subrayar, Subrayar con línea punteada, Rectángulo con línea puntuada 1, Rectángulo con línea punteada 2 y Encerrar con línea punteada.",
    cuando: "Para señalar, subrayar o encerrar algo en pantalla.",
    pasos: [
      { t: "Arrastrá el elemento al proyecto", d: "Abrí la carpeta Guía Audiovisual \\ Intro y elementos y arrastrá el archivo Elementos (marcado en rojo) hasta el panel Proyecto de tu archivo de Premiere.", img: "paso-elementos-01.png", nota: "Cada vez que necesites usarlo tenés que volver a arrastrarlo desde la carpeta hacia el proyecto." },
      { t: "Llevalo a la línea de tiempo", d: "En Premiere abrí el panel Gráficos esenciales, en la pestaña Plantillas de gráficos (marcado en rojo). Arrastrá Elementos a una pista de video, por encima del material que querés señalar.", img: "paso-elementos-02.png" },
      { t: "Cambiá color, tamaño y posición", d: "Hacé doble clic sobre el elemento en la línea de tiempo: se abre el panel Propiedades. Ahí cambiás el color (Control de color), el tamaño (Escala) y la posición. Para elegir cuál usar, abrí el Control del menú desplegable: hay 9 elementos para usar como señalizadores.", img: "paso-elementos-03.png" }
    ],
    importante: [
      { t: "Arrastrar el elemento cada vez que se use", d: "Cada vez que lo necesites, volvé a arrastrarlo desde la carpeta hacia el proyecto de Premiere." }
    ],
    color: Object.assign({}, window.BASE.color, {
      pasos: [
        "Cambiá el color desde Control de color en el panel Gráficos esenciales.",
        "Usá un tono de la paleta del área: no se mezclan paletas de distintas áreas."
      ],
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      areas: [
        { area: "Elemento", usa: [], nota: "Control de color" }
      ]
    }),
    texto: { bloques: [], pasos: ["Este elemento no lleva texto."] },
    exportar: Object.assign({}, window.BASE.exportar, {
      destino: "Se exporta junto con el video en Premiere.",
      nombre: "—",
      extra: ""
    }) },

  { id: "fondo-animado", nombre: "Fondo animado", tipo: "templates-videos",
    img: "img-fondo-animado.png",
    anim: "anim-fondo-animado.webp",
    quees: "Fondo en movimiento sobre el que se montan los demás elementos.",
    cuando: "En bloques sin material filmado, como base de la composición.",
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-fondo-animado.png",
      areas: [
        { area: "Fondo", usa: [], nota: "Blanco", x: 44, y: 43 },
        { area: "Líneas oscuras y círculo", usa: [1], x: 20, y: 9 },
        { area: "Líneas claras", usa: [6], x: 8, y: 15 },
        { area: "Flecha punteada", usa: [5], x: 84.6, y: 6.6 },
        { area: "Rueda de colores", usa: [1, 2, 3, 4, 5, 6], x: 88, y: 16 }
      ]
    }) },

  { id: "transiciones", nombre: "Transiciones", tipo: "templates-videos",
    img: "img-transiciones.png",
    anim: "anim-transiciones.webp",
    quees: "Tres transiciones animadas para pasar de un bloque del video al siguiente: Transición 1, Transición 2 y Transición 3.",
    cuando: "Entre bloques o cambios de tema dentro del video.",
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-transiciones.png",
      areas: [
        { area: "Transición 1 · Forma fluida vertical", usa: [3], x: 78, y: 45 },
        { area: "Borde de la forma", usa: [], nota: "Blanco", x: 44, y: 42 }
      ]
    }) },

  { id: "pasos", nombre: "Pasos", tipo: "templates-videos",
    img: "img-pasos.png",
    anim: "anim-pasos.webp",
    quees: "Secuencia numerada para explicar un procedimiento.",
    cuando: "Cuando el contenido describe un proceso con orden fijo.",
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-pasos.png",
      areas: [
        { area: "Círculo número", usa: [1], x: 49, y: 50 },
        { area: "Forma blanca y línea punteada que encierra", usa: [], nota: "Blanco", x: 80, y: 50 }
      ]
    }) },

  { id: "punteo-caja", nombre: "Punteo caja", tipo: "templates-videos",
    img: "img-punteo-caja.png",
    anim: "anim-punteo-caja.webp",
    quees: "Listado con viñetas dentro de una caja contenedora.",
    cuando: "Para enumerar puntos sin orden obligatorio.",
    color: Object.assign({}, window.BASE.color, {
      paletaNombre: "Recursos Humanos",
      paleta: ["#50148C", "#6414AA", "#821EC8", "#9646D2", "#B473E1", "#C896F0"],
      ref: "ref-punteo-caja.png",
      areas: [
        { area: "Rectángulo", usa: [4], x: 57, y: 53 },
        { area: "Círculo del número", usa: [1], x: 22.5, y: 53 },
        { area: "Rectángulo fondo y círculos chicos", usa: [], nota: "Blanco", x: 89, y: 44 }
      ]
    }) },

  { id: "anotador", nombre: "Anotador", tipo: "templates-videos",
    img: "img-anotador.png",
    /* El video se muestra sobre violeta, pero la pieza real se exporta sin fondo (alfa) */
    anim: "anim-anotador.mp4",
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Portadas",
    quees: "Pieza tipo bloc de notas para ideas a retener.",
    cuando: "En síntesis, recordatorios o conclusiones de un bloque.",
    pasos: [
      window.BASE.pasos[0],
      { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Otros elementos, abrí la composición Anotador (marcada en la captura). Cambiá el título y los puntos de la lista en las capas de texto, y los colores con la paleta del área.", img: "paso-anotador-02.png", nota: "El fondo violeta de la vista previa es sólo de muestra: la pieza real no tiene fondo." },
      window.BASE.pasos[2]
    ],
    color: Object.assign({}, window.BASE.color, { areas: [] }),
    margenes: { sin: true },
    importante: [
      window.BASE.importante[0],
      window.BASE.importante[1],
      { t: "Exportar con alfa", d: "Canales RGB + Alfa. Si no, la pieza sale con fondo negro y no se puede superponer al video." }
    ],
    texto: Object.assign({}, window.BASE.texto, {
      bloques: [
        { campo: "Título", fuente: "Roboto Bold", px: "32", aclaracion: "Puede variar según las necesidades del contenido." },
        { campo: "Texto", fuente: "Roboto Regular", px: "26" }
      ]
    }) },

  { id: "botones", nombre: "Botones", tipo: "templates-videos",
    quees: "Set de botones para señalar acciones dentro de una pantalla.",
    cuando: "En tutoriales de sistemas, sobre capturas o grabaciones de pantalla." },

  { id: "contenedores", nombre: "Contenedores", tipo: "templates-videos",
    quees: "Marcos y cajas para encuadrar capturas, fotos o video.",
    cuando: "Cuando se muestra material que necesita marco institucional." },

  { id: "plantillas-texto", nombre: "Plantillas de texto", tipo: "templates-videos",
    app: "Premiere Pro",
    img: "img-plantillas-texto.png",
    anim: "anim-plantillas-texto.mp4",
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Intro y elementos\\Plantillas de texto",
    fijarPasos: true,
    quees: "Bloques de texto con jerarquía y animación ya definidas. Son 4 plantillas para elegir según lo que necesites mostrar: Pasos, Texto centrado, Checklist y Texto con ícono. En la vista previa se muestra solo una de las 4 (Texto con ícono).",
    cuando: "En títulos, subtítulos y citas dentro del video.",
    pasos: [
      { t: "Arrastrá las plantillas al proyecto", d: "Abrí la carpeta Plantillas de texto (Guía Audiovisual \\ Intro y elementos \\ Plantillas de texto) y arrastrá las plantillas hasta el panel Proyecto de tu archivo de Premiere. Hay 4 plantillas para elegir según lo que necesites mostrar: Pasos, Texto centrado, Checklist y Texto con ícono.", img: "paso-plantillas-01.png", nota: "Cada vez que necesites usar una plantilla tenés que volver a arrastrarla desde la carpeta hacia el proyecto." },
      { t: "Llevala a la línea de tiempo", d: "En Premiere abrí el panel Gráficos esenciales, en la pestaña Plantillas de gráficos (marcado en rojo). Arrastrá la plantilla a la línea de tiempo, sobre el lugar del video donde la necesitás.", img: "paso-plantillas-02.png" },
      { t: "Cambiá textos y colores", d: "Hacé doble clic sobre la plantilla en la línea de tiempo: se abre el panel Propiedades (marcado en rojo). Ahí cambiás los textos y los colores de la plantilla.", img: "paso-plantillas-03.png" },
      { t: "Guardá en la carpeta Export", d: "Lo que exportes con las plantillas va en la carpeta Export, dentro de la carpeta audiovisual del curso que estás creando (marcada en rojo), y no en la del área.", img: "paso-templates-export.png" }
    ],
    exportar: Object.assign({}, window.BASE.exportar, {
      formato: "MP4 · H.264",
      resolucion: "1920 × 1080 · velocidad de fotogramas del origen (ej.: 60 fps)",
      destino: "Proyectos e-learning\\Area Correspondiente\\Curso correspondiente\\- Audiovisual\\Export",
      nombre: "[nombre-de-la-secuencia].mp4",
      extra: "Se exporta desde la pestaña Exportar de Premiere, con el ajuste preestablecido «Coincidir con origen: velocidad de bits adaptable» (VBR, 1 pase). Audio AAC 128 kbps, 44 kHz, estéreo."
    }),
    importante: [
      { t: "Arrastrar la plantilla cada vez que se use", d: "Cada vez que necesites una plantilla, volvé a arrastrarla desde la carpeta hacia el proyecto de Premiere." }
    ] },

  /* ── Presets y ajustes ────────────────────────────────── */
  { id: "subtitulos", nombre: "Subtítulos", tipo: "plantillas",
    app: "Premiere Pro",
    quees: "Ajuste de estilo para los subtítulos del video.",
    cuando: "En todo video con voz, antes de exportar.",
    img: "img-subtitulos.png",
    zoom: { x: 50, y: 91, s: 2.2 },
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Estilo de subtítulo 1 - COTO.prtextstyle",
    sinPaleta: true,
    margenes: { ocultar: true },
    exportar: Object.assign({}, window.BASE.exportar, { destino: "", nombre: "" }),
    pasos: [
      { t: "Abrí Track Style", d: "Seleccioná un subtítulo de la pista y en el panel Propiedades, en Track Style, tocá el botón +.", img: "paso-subtitulos-01.png" },
      { t: "Importá el estilo", d: "Elegí Importar estilos, andá a la carpeta Guía Audiovisual, seleccioná Estilo de subtítulo 1 - COTO.prtextstyle y tocá Abrir.", img: "paso-subtitulos-02.png" },
      { t: "Aplicalo a la pista", d: "En Track Style elegí Estilo de subtítulo 1: se aplica a todos los subtítulos de la pista.", img: "paso-subtitulos-03.png", nota: "Por defecto va abajo al centro. Si tapa algo importante de la pantalla, en Align and Transform pasalo a la zona de arriba al centro." }
    ],
    texto: Object.assign({}, window.BASE.texto, {
      bloques: [
        { campo: "Estilo de subtítulo 1", fuente: "Arial Regular", px: "36" }
      ]
    }) },

  /* ── Marcas animadas ──────────────────────────────────── */
  { id: "logo-rrhh", nombre: "Logo Recursos Humanos", tipo: "marcas",
    /* mismo rojo que el fondo del video, para que la caja no se distinga del video */
    fondo: "#D62131",
    margenes: { ocultar: true },
    exportar: Object.assign({}, window.BASE.exportar, { destino: "", nombre: "" }),
    app: "After Effects",
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Logos animados\\Animación de logo RRHH",
    quees: "Firma animada de la Dirección de Recursos Humanos.",
    cuando: "En el cierre de toda pieza audiovisual de Recursos Humanos.",
    img: "img-logo-rrhh.png",
    anim: "anim-logo-rrhh.mp4",
    pasos: [
      { t: "Buscá el archivo", d: "En OneDrive abrí Guía Audiovisual\\Logos animados. Ahí está Animación de logo RRHH.", img: "paso-logos-rrhh-01.png" },
      { t: "Arrastralo a After Effects", d: "Arrastrá el archivo desde la carpeta al panel Proyecto y después llevá la composición del logo a la línea de tiempo de tu composición.", img: "paso-logos-02.png" }
    ],
    color: {
      titulo: "Paleta de la marca · 8 colores",
      fuente: "Colores tomados del BrandBook de la Dirección de Recursos Humanos (Logo · Color). No se cambian ni se alteran.",
      paletaNombre: "Dirección de Recursos Humanos",
      paleta: ["#CC2323", "#E6352F", "#FF5757", "#FF8888", "#424242", "#8B8B8B", "#BEBDBE", "#D8D9D9"],
      pasos: [],
      areas: []
    },
    importante: [
      { t: "No deformar la marca", d: "No condensar, estirar ni deformar el logo." },
      { t: "No alterar sus elementos", d: "No cambiar la relación entre texto y logo, los espacios, los colores ni la tipografía." },
      { t: "Sin efectos", d: "No aplicar sombras, brillos ni otros efectos." },
      { t: "Fondos con contraste", d: "Va sobre fondos plenos o imágenes que hagan contraste con el logo." },
      { t: "Tamaño mínimo", d: "113 px / 3 cm de alto total de la marca. El ancho varía según el contenido." },
      { t: "Con qué logos se combina", d: "Se puede usar sola o junto al logo de COTO. No se usa junto al logo de Somos Coto." }
    ],
    texto: {
      bloques: [
        { campo: "Tipografía del logo", fuente: "October Compressed Tamil · Medium y Regular", nota: "Ya está dentro del logo: no se reemplaza ni se edita." }
      ],
      pasos: ["La marca no lleva texto editable: se usa tal como viene.", "Va sobre distintos fondos, siempre que hagan contraste con el logo. Los fondos permitidos están en el manual de Comunicación interna."],
      editables: [],
      bloqueados: [
        { campo: "Proporción y aire del logo", nota: "" },
        { campo: "Colores de la marca", nota: "" },
        { campo: "Timing de la animación", nota: "" }
      ]
    }
  },
  { id: "aprendizaje-rrhh", nombre: "Logo Recursos Humanos Aprendizaje", tipo: "marcas",
    /* mismo rojo que el fondo del video, para que la caja no se distinga del video */
    fondo: "#D62131",
    margenes: { ocultar: true },
    exportar: Object.assign({}, window.BASE.exportar, { destino: "", nombre: "" }),
    app: "After Effects",
    rutaDrive: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Logos animados\\Animación de logo Aprendizaje RRHH",
    quees: "Firma animada de la Dirección de Recursos Humanos, sector Aprendizaje.",
    cuando: "En el cierre de toda pieza audiovisual del sector Aprendizaje.",
    img: "img-logo-rrhh-aprendizaje.png",
    anim: "anim-logo-rrhh-aprendizaje.mp4",
    pasos: [
      { t: "Buscá el archivo", d: "En OneDrive abrí Guía Audiovisual\\Logos animados. Ahí está Animación de logo Aprendizaje RRHH.", img: "paso-logos-aprendizaje-01.png" },
      { t: "Arrastralo a After Effects", d: "Arrastrá el archivo desde la carpeta al panel Proyecto y después llevá la composición del logo a la línea de tiempo de tu composición.", img: "paso-logos-02.png" }
    ],
    color: {
      titulo: "Paleta de la marca · 8 colores",
      fuente: "Colores tomados del BrandBook de la Dirección de Recursos Humanos (Logo · Color). No se cambian ni se alteran.",
      paletaNombre: "Dirección de Recursos Humanos",
      paleta: ["#CC2323", "#E6352F", "#FF5757", "#FF8888", "#424242", "#8B8B8B", "#BEBDBE", "#D8D9D9"],
      pasos: [],
      areas: []
    },
    importante: [
      { t: "No deformar la marca", d: "No condensar, estirar ni deformar el logo." },
      { t: "No alterar sus elementos", d: "No cambiar la relación entre texto y logo, los espacios, los colores ni la tipografía." },
      { t: "Sin efectos", d: "No aplicar sombras, brillos ni otros efectos." },
      { t: "Fondos con contraste", d: "Va sobre fondos plenos o imágenes que hagan contraste con el logo." },
      { t: "Tamaño mínimo", d: "113 px / 3 cm de alto total de la marca. El ancho varía según el contenido." },
      { t: "Con qué logos se combina", d: "Se puede usar sola o junto al logo de COTO. No se usa junto al logo de Somos Coto." }
    ],
    texto: {
      bloques: [
        { campo: "Tipografía del logo", fuente: "October Compressed Tamil · Medium y Regular", nota: "Ya está dentro del logo: no se reemplaza ni se edita." }
      ],
      pasos: ["La marca no lleva texto editable: se usa tal como viene.", "Va sobre distintos fondos, siempre que hagan contraste con el logo. Los fondos permitidos están en el manual de Comunicación interna."],
      editables: [],
      bloqueados: [
        { campo: "Proporción y aire del logo", nota: "" },
        { campo: "Colores de la marca", nota: "" },
        { campo: "Timing de la animación", nota: "" }
      ]
    }
  }
];

/* ── Exportación de los templates de video ───────────────────
   Destino común a todos los templates de video (salvo Elementos y
   Plantillas de texto). Los que se exportan con transparencia
   (todos menos Intro, Outro y Fondo animado) llevan el paso de
   export en alfa con su captura. */
(function () {
  var DESTINO = "Proyectos e-learning\\Area Correspondiente\\Curso correspondiente\\- Audiovisual\\Export";
  var SIN_DESTINO = ["elementos", "plantillas-texto"];
  var SIN_ALFA = ["intro", "outro", "fondo-animado"];
  var TEXTO_COMUN = ["punteo-caja", "zocalo", "cartel-animado", "fondo-animado", "pasos"];
  /* Paso 1 común a todos los templates de video: viven en el mismo proyecto de After, «Intro y elementos» */
  var PASO_COPIA = {
    t: "Copiá y pegá",
    d: "Copiá el archivo «Intro y elementos» de la carpeta Guía Audiovisual \\ Intro y elementos (en OneDrive - Coto Centro Integral de Comercialización) y pegalo dentro de la carpeta audiovisual del curso que estás creando (no la del área).",
    img: "paso-templates-01.png",
    nota: "En la captura está marcado en rojo el archivo del proyecto. Los videos exportados después van en la carpeta Export de esa misma carpeta audiovisual."
  };
  var PASO_ALFA = {
    t: "Exportá en alfa",
    d: "Exportá el elemento a la carpeta Export del apartado audiovisual del curso que estás creando (no la del área, que es más general). Se exporta con transparencia (alfa), sin fondo: en el módulo de salida elegí formato QuickTime y canales RGB + Alfa.",
    img: "paso-export-alfa.png",
    nota: "Como se ve en la captura: Formato QuickTime, Canales RGB + Alfa, Profundidad Millones de colores+ y Color Premultiplicado (con mate)."
  };
  var PASO_CARPETA = {
    t: "Guardá en la carpeta Export",
    d: "Todo lo que exportes va en la carpeta Export, dentro de la carpeta audiovisual del curso (marcada en rojo), y no en la del área.",
    img: "paso-templates-export.png"
  };
  var PASO_COLOR = {
    intro: { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición Intro (marcada en rojo). Cambiá el texto del título y el color del fondo desde el efecto Bote de pintura de la capa del sólido (también marcado).", img: "paso-intro-02.png" },
    outro: { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición Outro con logo de Aprendizaje (marcada en rojo). Cambiá los colores de las capas de líneas, círculo, óvalo y fondo (marcadas en la línea de tiempo).", img: "paso-outro-02.png" },
    "fondo-animado": { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición Fondo animado (marcada en rojo). Cambiá los colores de las capas de círculos, óvalos, rueda de colores, textura y fondo (marcadas en la línea de tiempo).", img: "paso-fondo-02.png" },
    zocalo: { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición Zócalo (marcada en rojo). Cambiá el color del zócalo en la capa «Zócalo color» (marcada en la línea de tiempo) y el texto desde la composición.", img: "paso-zocalo-02.png" },
    "cartel-animado": { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición Cartel animado (marcada en rojo). Cambiá el color del cartel en la capa «FORMA COLOR» (marcada en la línea de tiempo) y el texto desde la composición.", img: "paso-cartel-02.png" },
    transiciones: { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición de la transición, por ejemplo Transición 1 (marcada en rojo). Cambiá el color en las capas «FORMA FLUIDA VERTICAL» y en la «Capa de formas» (marcadas en la línea de tiempo).", img: "paso-transiciones-02.png" },
    pasos: { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición Pasos (marcada en rojo). Todas las capas marcadas son editables: cambiá el color del círculo, de la línea punteada y de la forma blanca, y el número o título en el texto.", img: "paso-pasos-02.png" },
    "punteo-caja": { t: "Cambiá colores y textos", d: "En el panel Proyecto, dentro de la carpeta Principal, abrí la composición Punteo caja (marcada en rojo). Todas las capas marcadas son editables: cambiá el número o título y la bajada en las capas de texto, y los colores en los círculos y rectángulos.", img: "paso-punteo-02.png" }
  };
  window.ELEMENTOS.forEach(function (e) {
    if (e.tipo !== "templates-videos") return;
    /* Márgenes: sólo la Intro los muestra */
    if (e.id !== "intro") e.margenes = Object.assign({}, e.margenes, { ocultar: true });
    /* Carpeta de los templates de video en OneDrive */
    if (!e.rutaDrive) e.rutaDrive = "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\Intro y elementos";
    if (e.fijarPasos) return; /* pasos propios (Premiere) */
    var p = (e.pasos || window.BASE.pasos).slice();
    p[0] = PASO_COPIA;
    if (PASO_COLOR[e.id]) p[1] = PASO_COLOR[e.id];
    /* Textos comunes de estos templates: número o título y bajada */
    if (TEXTO_COMUN.indexOf(e.id) >= 0) e.texto = Object.assign({}, window.BASE.texto, { bloques: [
      { campo: "Número o título", fuente: "Raleway Bold", px: "50" },
      { campo: "Bajada o subtítulo", fuente: "Roboto Light", px: "35" }
    ] });
    if (SIN_DESTINO.indexOf(e.id) >= 0) { e.pasos = p; return; }
    var ex = Object.assign({}, e.exportar || window.BASE.exportar);
    ex.destino = DESTINO;
    if (SIN_ALFA.indexOf(e.id) < 0) {
      p[p.length - 1] = PASO_ALFA;
      ex.formato = "QuickTime · RGB + Alfa";
      ex.nombre = "[curso]_[elemento]_v[nn].mov";
      ex.extra = "Se exporta en alfa (con transparencia, sin fondo) para poder montarlo sobre el video.";
    } else {
      p.pop(); /* Intro, Outro y Fondo animado: sin paso de exportar aparte, alcanza con el de la carpeta Export */
    }
    p.push(PASO_CARPETA);
    e.pasos = p;
    e.exportar = ex;
  });
})();

