# Handoff: Guía web interna Coto capacitaciones + generadores de video

## Overview
Sitio interno (manual audiovisual de Aprendizaje RRHH) con fichas por elemento (portadas, intro, outro, fondo animado, zócalos, etc.) y **generadores de video en el navegador**: el usuario elige área, escribe textos y descarga un MP4 con la animación original, recoloreada y con los textos dibujados encima.

## About the Design Files
Los archivos de este paquete son **referencias de diseño hechas en HTML**: prototipos que muestran el aspecto y el comportamiento esperados, no código de producción para copiar tal cual. La tarea es **recrearlos en el entorno del codebase destino** con sus patrones y librerías. Si no hay entorno todavía, elegir el más adecuado (recomendado: sitio estático + React/Vite o vanilla JS, sin backend; todo corre en el cliente).

- `index.html` + `assets/` es el sitio (vanilla HTML/CSS/JS, router por hash). Ver `README-sitio-original.md`.
- `Generador *.dc.html` son prototipos en formato "Design Component": un template con `{{ holes }}` y una clase `Component` (estilo componente de clase React con `renderVals()`). `support.js` es el runtime que los hace abrir en el navegador. **En producción, portar la lógica de la clase a componentes normales**; la lógica de dibujo (canvas/WebGL) se puede reutilizar casi literal.

## Fidelity
**Alta fidelidad.** Colores, tipografías, tamaños, tiempos y posiciones de las animaciones están medidos cuadro a cuadro contra los renders de After Effects. Respetar los números exactos que están en el código.

## Arquitectura de los generadores (común a todos)
1. **Video base** (`assets/videos/*-base.mp4`): render de After Effects con audio y **sin capas de texto**. Se carga como blob (`fetch` → `URL.createObjectURL`) para evitar canvas "tainted".
2. **Recolor por WebGL**: cada cuadro se sube como textura. Un fragment shader proyecta cada píxel sobre la "línea de paleta" del render (6 tonos de oscuro a claro + blanco) y lo remapea al mismo punto de la paleta del área elegida (`assets/js/paletas.js`). Conserva el residuo (antialias, brillos) y no toca píxeles sin croma (blancos y grises).
3. **Texto en canvas 2D** encima del resultado WebGL, con las curvas de animación medidas (posiciones, escalas, opacidades por cuadro).
4. **Exportación en tiempo real**: `canvas.captureStream()` + audio del video vía `AudioContext.createMediaElementSource` → `MediaStreamDestination` → `MediaRecorder` (MP4 H.264/AAC si el navegador lo soporta, si no WebM). En el generador de intro/outro se usa `requestVideoFrameCallback` + `captureStream(0)` + `track.requestFrame()` para grabar exactamente un cuadro por cuadro del video (evita tirones). **Recomendación para producción**: pasar a render offline cuadro por cuadro (WebCodecs `VideoEncoder` + muxer MP4, p. ej. `mp4-muxer`) para tener salida perfecta y más rápida que tiempo real; aplicar esto a todos los generadores.
5. Funciona en Chrome/Edge. La pestaña tiene que quedar visible mientras graba (con la versión offline esto deja de importar).

## Pantallas

### 1. Sitio / ficha (`index.html`, `assets/js/app.js`, `assets/css/*`)
- Ficha: título, video/animación hero a ancho completo del contenedor (los tipos `templates-cursos` y `templates-videos` no usan `media--framed`).
- **CTA "Generar video"** debajo del video, sólo si el `id` está en `GENERADORES` (`app.js`):
  - `portadas-unidad`, `portada-unidad-0` → `Generador portada de unidad.dc.html` (0 con `#0`)
  - `portada-curso-corto` / `portada-curso-largo` → `Generador portada de curso.dc.html#corto|#largo`
  - `intro` / `outro` / `fondo-animado` → `Generador intro y outro.dc.html#intro|#outro|#fondo`
  - Layout: fila flex `justify-content:space-between; flex-wrap:wrap; gap:12px 24px`. Izquierda: texto de ayuda 16px, color `--muted`, "Elegí el área y escribí los textos. Descarga en MP4.". Derecha (`margin-left:auto`): botón píldora.
  - Botón: fondo `#fff`, texto `#0E1620` 16px/800, `padding:8px 22px 8px 8px`, `border-radius:999px`. Círculo izquierdo 34×34 `#0E1620` con ícono play blanco. Flecha a la derecha que se corre 3px en hover.
  - Glow: `0 0 0 1px rgba(95,168,211,.3), 0 0 12px 0 rgba(95,168,211,.4), 0 0 28px 2px rgba(95,168,211,.14)`. Hover: `translateY(-1px)` y glow `.5 / 16px 1px .5 / 36px 4px .2`. Active: `scale(.98)`.
  - Sin generador: píldora punteada deshabilitada + "En preparación para esta portada."

### 2. Layout común de los generadores
- Fondo `#181D24`, texto `#E7EEF6`, secundario `#93A4B8`, bordes `#2A323D` / `#333C49`, superficies `#212932` / `#1C232B`, acento `#5FA8D3` (hover `#7FBCE2`). UI en Segoe UI → Arial.
- Header: "← Volver a la ficha" (píldora), "Todos los elementos", título de la página, chip "Prototipo".
- Main: flex-wrap. Aside de controles `flex:1 1 300px`, columna de video `flex:999 1 460px`. En pantallas angostas los controles quedan arriba y el video abajo. Padding `clamp(18px,3vw,32px)`.
- Video: canvas con la resolución del render, escalado a 100% del ancho, radio 14px.
- Debajo: Reproducir/Pausa, Sonido sí/no, barra de tiempo y contador.
- Debajo de eso: estado a la izquierda (14px `#93A4B8`) y botón **"Descargar video"** a la derecha, con el mismo estilo que el CTA de la ficha (blanco, círculo oscuro con ícono de descarga). Mientras graba muestra "Generando N%".
- Caja "Límites del prototipo" al final.

### 3. Generador portada de unidad (2520 × 1260)
- Controles: área, número de unidad (o Unidad 0), título.
- **Color de fondo por unidad**: Unidad 1 = tono más oscuro, cada unidad siguiente un tono más claro (cíclico). Unidad 0 = tono 1.
- Líneas fijas: oscuras → tono 1 o 2 sobre fondos claros, tono 5 si quedan muy cerca del fondo.
- Rueda de título: tono 5 (fondos claros) o tono 1 (fondos oscuros) al 30% de opacidad. Rueda "Unidad N" en Roboto Bold 40px.
- Título blanco en **Faible Black** 129px → 100 → 80px si no entra.
- Las letras crecen sincronizadas con el "sonidito": una letra cada ~80ms. Escala por letra con curva medida `[0,.67,1.45,1.93,2.16,1.93,1.82,1.15,1.03,1,1]` cada 0,12s desde t=2,04s, interpolada Catmull-Rom.
- Archivo: `portada-nombre-de-la-unidad-3.mp4` / `portada-nombre-0.mp4`.

### 4. Generador portada de curso (2520 × 1260; `#corto` / `#largo`)
- Controles: tipo, área, título. El área se autocompleta con el nombre del área.
- Título blanco en **Faible Black** 129 → 100 → 80px.
- **Corto**: el título va al centro y después entra en una píldora con un tamaño **40% menor** que el del centro (`bigS*0.6`). La píldora escala con la misma proporción (`pk = pS/55`; ancho = texto + 83·pk; alto = 100·pk) y su **borde inferior queda fijo en y=643**. El área va en Raleway Regular 55px, en negro.
- **Largo**: el título final queda a un tamaño cuyo ancho iguala al del original (≈61px en Faible Black, calculado como `324 / ancho("Curso largo")`). El área va en Raleway Regular 55px, en el color del contenedor.
- Archivo: `portada-nombre-del-curso.mp4`.

### 5. Generador intro / outro / fondo animado (1920 × 1080)
- Selector segmentado: Intro | Outro | Fondo animado (sincronizado con el hash de la URL).
- Paleta fuente del render (`SRCPAL`): `#28006D #410A9F #5A14D1 #783CDB #9678E6 #BCA5F1`. Coincide con la paleta de **Administración**: falta confirmar si los renders son de RRHH.
- **Intro** (10s, 25fps): un único campo de título; si está vacío se usa "Escribí el título acá". Tipografía **Raleway Bold 700** blanca con brillo (`shadowBlur = max(8, S*0.09)`, rgba(255,255,255,.8)).
  - Mosaico: separación entre filas 1,425·S, hueco entre repeticiones 0,88·S, filas alternas corridas medio período, movimiento hacia la derecha.
  - Fases por número de cuadro `f`:
    - f<37: S=200, horizontal, x0 = 800+500(t−0,72), y0=320, con parpadeo
    - f<72: S=118, x0 = 184+295(t−2,0), y0=240
    - f<100: S=200, rotación 20°, x0 = −400+500(t−2,88), blur 2px
    - f<126: S=240, 20°, x0 = −300+600(t−4,0), y0=100, blur 2,5px
    - f<149: S=126, 20°, x0 = 315(t−5,04)
    - después: título único centrado a 96px (80/64 si no entra en 1520px), zoom +7,8px de letra por segundo, baseline centrada en y≈546
  - Parpadeo: 40% con destellos de 2 cuadros cada 5 hasta el cuadro 15, después 0,4 → 0,65 → 0,87 → 1. Titileo en los cuadros 220–232 (tabla en `glitch()`).
  - Archivo: `intro-titulo.mp4`.
- **Outro** (4s) y **Fondo animado** (60s): sólo recolor por área; el blanco y el logo no cambian. Archivos: `outro-area.mp4`, `fondo-animado-area.mp4`.

## State (por generador)
`tipo`, `area`, `titulo` (+ `unidad`, `sin0` en unidad), `playing`, `sound`, `time`, `dur`, `ready`, `exporting`, `progress`, `status`. Cambiar el área sólo re-sube los uniforms del shader. Cambiar el texto invalida la caché de sprites de texto.

## Design tokens
- Paletas por área: `assets/js/paletas.js` (6 tonos de oscuro a claro por área).
- UI: ver colores en "Layout común" y `assets/css/tokens.css` para el sitio.
- Radios: 999px (píldoras), 14px (video), 12px (cajas), 10px (inputs).

## Assets
- `assets/videos/*-base.mp4`: renders base (unidad, curso corto/largo, intro, outro, fondo animado).
- `assets/fonts/Faible-Black.(woff2|woff|ttf)`: títulos de portadas. `basis33.ttf` (+ licencia) se entregó pero hoy no se usa.
- Raleway (400/700/800) y Roboto Bold están en `assets/fonts/` (con sus licencias). React, ReactDOM y Babel (que usa `support.js`) están en `assets/vendor/`, declarados en `window.__resources` de cada página. **Los generadores no hacen ningún pedido externo**: funcionan sin internet.
- `assets/img/`: imágenes y animaciones de las fichas. `paso-01..03` son capturas genéricas que hay que reemplazar.

## Pendientes conocidos
- Confirmar la paleta de los renders de intro/outro/fondo (¿Administración o RRHH?).
- Probar visualmente las unidades 4–6 (fondos claros).
- Exportación offline cuadro por cuadro (WebCodecs) para eliminar los tirones.
- Confirmar la fuente de la rueda "Unidad N" (hoy Roboto Bold, local).
- OneDrive (no Google Drive) para los links de `config.js`.

## Files
- `capturas/`: capturas de cada pantalla (panorama, fichas, los tres generadores). Son de referencia: el canvas del video puede salir vacío o con la fuente de respaldo en la captura.
- `referencias/renders-finales/`: renders de After Effects **con** textos (unidad, intro, curso corto) para comparar la salida del generador cuadro a cuadro.
- `referencias/mediciones/`: hojas de cuadros con grilla usadas para medir tiempos, tamaños y posiciones de la intro, el outro y el fondo animado.
- `referencias/marca/`: brandbook RRHH, códigos de color (fuente de `paletas.js`), logo.
- `referencias/after-effects/Portadas-Para-manual.aep`: proyecto fuente de las portadas (capas EDIT, 00_COLOR, precomp "Rueda de unidad").
- `referencias/premiere/`: `Elementos.mogrt` y el estilo de subtítulo COTO.
- `referencias/fuentes/`: paquetes completos de Faible y Basis33 tal como se entregaron.
- `plantilla-carga/`: CSV de elementos y de colores por área, para cargar contenido.
- `PDF Portada curso corto.dc.html` + `doc-page.js`: ficha imprimible de ejemplo.
- Nota del proyecto: se usa **OneDrive** (no Google Drive). Faltan las capturas marcadas del "Cómo se usa" (Explorador copiando el template en OneDrive, After Effects con 00_COLOR y Controles de efectos, composición de texto con capas EDIT, Cola de procesamiento / Media Encoder H.264, precomp Rueda de unidad), recortadas a 16:9 y marcadas en rojo.
- `index.html`, `assets/js/app.js` (router, fichas, CTA `genCta`, `GENERADORES`), `assets/js/data.js` (contenido), `assets/js/config.js` (links), `assets/js/paletas.js`
- `assets/css/tokens.css`, `layout.css`, `components.css` (`.gen-cta*`)
- `Generador portada de unidad.dc.html`, `Generador portada de curso.dc.html`, `Generador intro y outro.dc.html`, `support.js` (runtime de los prototipos)
