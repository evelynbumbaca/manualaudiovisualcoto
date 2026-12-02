# Manual Audiovisual — Aprendizaje RRHH

Carpeta autocontenida. Vanilla HTML + CSS + JS, cero dependencias externas
(sin CDN, sin fuentes remotas, sin librerías). Funciona abriendo `index.html`
o servida desde cualquier servidor interno con rutas relativas.

## Instalar en el sitio de manuales

1. Descargar el repositorio (Code → Download ZIP) y descomprimir.
2. Copiar la carpeta **completa** como subcarpeta del sitio, por ejemplo
   `/manuales/punteo/`. No copiar solo `index.html`: necesita `assets/`.
3. No cambiar la estructura interna de carpetas. Todas las rutas son
   relativas, así que funciona en cualquier ubicación sin tocar código.
4. Enlazar desde el índice del sitio a `/manuales/punteo/index.html`.

No requiere servidor especial, base de datos ni build: son archivos estáticos.

## Publicar en GitHub Pages

1. Crear un repositorio y subir todo el contenido de esta carpeta a la raíz.
2. Settings → Pages → Source: `Deploy from a branch`, rama `main`, carpeta `/ (root)`.
3. En uno o dos minutos queda en `https://<usuario>.github.io/<repo>/`.

## Estructura

```
index.html                 shell: índice lateral, topbar, contenedor de vistas
assets/css/tokens.css      paleta, tema oscuro + tema claro, tipografía, escalas
assets/css/layout.css      shell, sidebar, topbar, responsive
assets/css/components.css  tarjetas, píldoras, ficha, pasos, bloques
assets/js/config.js        ← LINKS DE DRIVE, versión, changelog, contactos, reglas
assets/js/data.js          ← categorías y elementos (contenido de las fichas)
assets/js/app.js           router por hash, buscador, copiado, lazy video, tema
assets/img/                logo, imágenes de elementos, posters (a completar)
assets/video/              demos .mp4 (a completar)
```

## Actualizar links de OneDrive

Todo en `assets/js/config.js`:

- `driveRoot` — carpeta raíz del material
- `drive["<id-del-elemento>"]` — un link por elemento (la clave es el `id` de `data.js`)
- `links.fuentes`, `links.marca`
- `contactos[].url` — links de Teams (reemplazar los mails en la URL)

No hay ningún link fuera de ese archivo.

## Agregar o editar elementos

`assets/js/data.js` tiene dos partes:

- `window.TIPOS` — las categorías del panorama y de los filtros.
- `window.BASE` — contenido por defecto de la ficha (pasos, color, texto,
  exportar, importante). Es contenido de ejemplo: lo que un elemento no
  declara, lo hereda de acá, así ninguna ficha queda vacía mientras se carga.
- `window.ELEMENTOS` — un objeto por elemento. Mínimo: `id`, `nombre`, `tipo`.
  Cualquier campo que se agregue pisa el de `BASE`.

El `id` define la URL (`#/e/<id>`) y también los nombres de archivo esperados.

## Assets a reemplazar

Los recuadros punteados son placeholders: muestran el nombre exacto del
archivo esperado. Al dejar el archivo con ese nombre en la carpeta, el
placeholder desaparece solo.

- Imagen/GIF del elemento (tarjeta + cabecera de ficha):
  `assets/img/img-[id].webp`
- Demos de cada paso: `assets/video/demo-[id]-01.mp4`, `-02`, `-03`
  MP4 H.264, 720p, sin audio, carga diferida.
- Posters de los demos: `assets/img/poster-[id]-01.webp` (mismo nombre que el
  video, prefijo `poster-`, extensión `.webp`).

Ejemplo para la portada de curso largo:

```
assets/img/img-portada-curso-largo.webp
assets/video/demo-portada-curso-largo-01.mp4
assets/img/poster-portada-curso-largo-01.webp
```

## Tema

Arranca en modo oscuro; el botón de la barra superior cambia a modo claro y la
preferencia queda guardada en el navegador (`localStorage`). Los dos temas se
definen en `tokens.css` (`:root` = oscuro, `[data-theme="light"]` = claro).

## Tipografía

`--font-ui` arranca con `"Coto Sans"` como marcador de la fuente
institucional. Cambiar ese primer nombre por el real; el fallback
(`Segoe UI` → Arial) cubre las máquinas donde no esté instalada. Si se embebe
la fuente, agregar `@font-face` local y los archivos en `assets/fonts/` —
nunca por CDN.

## Atajos

- `/` enfoca el buscador
- `Esc` cierra el índice en mobile
