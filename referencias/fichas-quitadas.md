# Fichas quitadas de "Templates videos"

Se quitaron el 4 de diciembre de 2026 a pedido de Evelyn. Quedan **pendientes de rehacer**.

Para restaurarlas: pegar este bloque en `assets/js/data.js` (dentro de `window.ELEMENTOS`, antes de la ficha `plantillas-texto`)
y agregar en `assets/js/config.js` (objeto de links de OneDrive) estas dos líneas:

```js
"botones":              "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
"contenedores":         "https://REEMPLAZAR-LINK-ONEDRIVE/REEMPLAZAR",
```

## Entradas originales (data.js)

```js
  { id: "botones", nombre: "Botones", tipo: "templates-videos",
    quees: "Set de botones para señalar acciones dentro de una pantalla.",
    cuando: "En tutoriales de sistemas, sobre capturas o grabaciones de pantalla." },

  { id: "contenedores", nombre: "Contenedores", tipo: "templates-videos",
    quees: "Marcos y cajas para encuadrar capturas, fotos o video.",
    cuando: "Cuando se muestra material que necesita marco institucional." },
```
