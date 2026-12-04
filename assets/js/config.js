/* ============================================================
   CONFIG — único lugar a editar para actualizar links y datos
   generales del manual. No hay links de Drive en ningún otro
   archivo: todos salen de acá.
   ============================================================ */
window.CONFIG = {

  /* Se muestra en el pie del índice y en "Reglas y soporte".
     Si no querés versionar, poné sólo la fecha de actualización. */
  version: "Diciembre 2026",
  actualizado: "2026-12-04",

  /* Carpeta raíz de todo el material (ruta de OneDrive sincronizado en la compu) */
  rutaRaiz: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual",
  /* Link de OneDrive a la carpeta raíz (ya no se muestra en el manual) */
  driveRoot: "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR-ID-CARPETA-RAIZ",

  /* Un link por elemento. La clave es el id del elemento en data.js. */
  drive: {
    "portada-curso-largo":  "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "portada-curso-corto":  "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "portadas-unidad":      "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "portada-unidad-0":     "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",

    "intro":                "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "outro":                "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "zocalo":               "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "cartel-animado":       "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "elementos":            "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "fondo-animado":        "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "pasos":                "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "punteo-caja":          "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "anotador":             "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "plantillas-texto":     "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",

    "subtitulos":           "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",

    "logo-rrhh":            "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
    "aprendizaje-rrhh":     "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR"
  },

  /* Carpeta de tipografías (para instalar las fuentes de toda la guía) */
  rutaFuentes: "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Gráfica\\Tipografías",

  /* Links sueltos */
  links: {
    fuentes: "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR-ID-FUENTES",
    marca: "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR-ID-MANUAL-MARCA"
  },

  /* Franja de requisitos del pie del panorama */
  requisitos: {
    apps: [
      { nombre: "Adobe After Effects", detalle: "2024 o superior" },
      { nombre: "Adobe Premiere Pro", detalle: "2024 o superior" },
      { nombre: "Adobe Illustrator", detalle: "sólo para piezas gráficas" },
      { nombre: "OneDrive", detalle: "sincronización de carpetas" }
    ],
    fuentes: [
      { nombre: "Fuente institucional — Regular / Medium / Bold", detalle: "instalar las 3" },
      { nombre: "Fuente secundaria — Regular / Bold", detalle: "sólo para cuerpos de texto" }
    ]
  },

  /* Reglas de marca innegociables */
  reglas: [
    { t: "No reescalar ni recortar el logo", d: "Se usa siempre en su bloque original, con el aire definido en el template." },
    { t: "No editar los archivos maestros", d: "Se trabaja siempre sobre una copia guardada en la carpeta del curso." },
    { t: "No agregar música ni locución a los elementos base", d: "El audio se suma en el armado final del curso, no en el elemento." }
  ],

  /* A quién consultar */
  contactos: [
    {
      nombre: "Evelyn Bumbaca",
      rol: "Referente de diseño audiovisual — templates, presets, exportación",
      canal: "Microsoft Teams",
      url: "https://teams.microsoft.com/l/chat/0/0?users=REEMPLAZAR@coto.com.ar"
    },
    {
      nombre: "Vanessa Maldonado",
      rol: "Referente de marca — excepciones de paleta, logo y tipografía",
      canal: "Microsoft Teams",
      url: "https://teams.microsoft.com/l/chat/0/0?users=REEMPLAZAR@coto.com.ar"
    },
    {
      nombre: "Damián Lencina",
      rol: "Responsable del sector",
      canal: "Microsoft Teams",
      url: "https://teams.microsoft.com/l/chat/0/0?users=REEMPLAZAR@coto.com.ar"
    }
  ],

  /* Changelog del manual */
  changelog: [
    { fecha: "2026-12-04", v: "Diciembre 2026", d: "Generadores de portadas e intro/outro con exportación en alta calidad, pasos con capturas ampliables y paletas de Recursos Humanos." },
    { fecha: "2026-08-14", v: "Ago 2026", d: "Primera versión navegable: panorama por categoría, fichas de los elementos, reglas y soporte." }
  ],

  /* Rutas de assets (relativas, carpeta autocontenida) */
  paths: { video: "assets/video/", poster: "assets/img/", img: "assets/img/" }
};
