/* ============================================================
   APP — router por hash, índice lateral, buscador/filtro,
   copiado de links, carga diferida de videos, tema claro/oscuro.
   Sin dependencias externas.
   ============================================================ */
(function () {
  "use strict";

  var C = window.CONFIG, TIPOS = window.TIPOS, BASE = window.BASE;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  };

  /* Completa cada elemento con el contenido por defecto de BASE */
  var ELS = window.ELEMENTOS.map(function (e) {
    var o = {}, k;
    for (k in BASE) if (Object.prototype.hasOwnProperty.call(BASE, k)) o[k] = BASE[k];
    for (k in e) if (Object.prototype.hasOwnProperty.call(e, k)) o[k] = e[k];
    o.img = o.img || "img-" + o.id + ".webp";
    o.pasos = o.pasos.map(function (p, i) {
      var q = {}, kk;
      for (kk in p) if (Object.prototype.hasOwnProperty.call(p, kk)) q[kk] = p[kk];
      q.video = q.video || "demo-" + o.id + "-" + (i + 1 < 10 ? "0" : "") + (i + 1) + ".mp4";
      return q;
    });
    return o;
  });

  var state = { q: "", tipo: "todos" };

  /* ── helpers ──────────────────────────────────────────── */
  function tipoNombre(id) {
    for (var i = 0; i < TIPOS.length; i++) if (TIPOS[i].id === id) return TIPOS[i].nombre;
    return id;
  }
  function driveUrl(el) { return (C.drive && C.drive[el.id]) || C.driveRoot; }
  /* Ruta en la carpeta sincronizada de la compu */
  function rutaLocal(el) {
    return el.rutaDrive || "OneDrive - Coto Centro Integral de Comercializacion Sociedad Anonima (Coto C.I.C.S.A)\\Guía Audiovisual\\" + tipoNombre(el.tipo);
  }
  function byId(id) {
    for (var i = 0; i < ELS.length; i++) if (ELS[i].id === id) return ELS[i];
    return null;
  }
  function filtering() { return !!state.q || state.tipo !== "todos"; }
  function matches(el) {
    if (state.tipo !== "todos" && el.tipo !== state.tipo) return false;
    if (!state.q) return true;
    var hay = [el.nombre, tipoNombre(el.tipo), el.app, el.quees, el.cuando].join(" ").toLowerCase();
    return norm(hay).indexOf(norm(state.q)) !== -1;
  }
  /* Búsqueda insensible a tildes: "zocalo" encuentra "Zócalo" */
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function posterFor(video) { return video.replace(/^demo-/, "poster-").replace(/\.mp4$/, ".webp"); }

  /* ── índice lateral ───────────────────────────────────── */
  function renderFilters() {
    var opts = [{ id: "todos", nombre: "Todos" }].concat(TIPOS.map(function (t) {
      return { id: t.id, nombre: t.corto || t.nombre };
    }));
    $("#filters").innerHTML = opts.map(function (o) {
      return '<button class="chip" type="button" data-tipo="' + o.id + '" aria-pressed="' + (state.tipo === o.id) + '">' + esc(o.nombre) + "</button>";
    }).join("");
  }

  function renderNav() {
    var current = (location.hash.match(/^#\/e\/(.+)$/) || [])[1];
    var html = "", total = 0;
    TIPOS.forEach(function (t) {
      var list = ELS.filter(function (e) { return e.tipo === t.id && matches(e); });
      if (!list.length) return;
      total += list.length;
      html += '<div class="nav-group"><h3>' + esc(t.nombre) + "<span>" + list.length + "</span></h3><ul class='nav-list'>" +
        list.map(function (e) {
          return '<li><a href="#/e/' + e.id + '"' + (current === e.id ? ' aria-current="page"' : "") + ">" + esc(e.nombre) + "</a></li>";
        }).join("") + "</ul></div>";
    });
    if (!total) html = '<p class="nav-empty">Sin resultados para “' + esc(state.q) + "”.</p>";
    $("#nav").innerHTML = html;
  }

  /* ── PANORAMA ─────────────────────────────────────────── */
  function viewPanorama() {
    var any = false;
    var groups = TIPOS.map(function (t) {
      var list = ELS.filter(function (e) { return e.tipo === t.id && matches(e); });
      if (!list.length && filtering()) return "";
      any = any || !!list.length;
      var body = list.length
        ? '<div class="grid">' + list.map(cardHtml).join("") + "</div>"
        : '<div class="empty">Todavía no hay elementos cargados en esta categoría.</div>';
      return '<section class="group">' +
        '<div class="group-head"><span class="pill pill--azul">' + esc(t.nombre) + '</span>' +
        '<span class="count">' + list.length + " elemento" + (list.length === 1 ? "" : "s") + "</span>" +
        '<span class="rule"></span><span class="hint muted">' + esc(t.desc) + "</span></div>" + body + "</section>";
    }).join("");

    if (!any && filtering()) groups = '<div class="empty">Ningún elemento coincide con la búsqueda.</div>';

    return '<div class="page-head"><span class="dotgrid"></span>' +
      '<span class="pill pill--ghost">Manual Audiovisual</span>' +
      "<h1>Todo el stock de elementos</h1>" +
      '<p class="lede">Buscá el elemento que necesitás, entrá a su ficha y seguí los pasos. Los archivos fuente viven en las carpetas sincronizadas de la compu; este manual sólo explica cómo usarlos.</p></div>' +
      groups + stripHtml();
  }

  /* Zoom hacia un punto: centra el punto en el cuadro sin salirse de los bordes de la imagen */
  function zoomAttr(e) {
    var bg = e.fondo ? "background:" + e.fondo + ";" : "";
    if (!e.zoom) return bg ? ' style="' + esc(bg) + '"' : "";
    var z = e.zoom, k = z.s;
    var c = function (p) { return Math.max((1 - k) * 100, Math.min(0, 50 - p * k)).toFixed(2) + "%"; };
    return ' style="' + esc(bg) + '--ztx:' + c(z.x) + ';--zty:' + c(z.y) + ';--zs:' + k + '"';
  }

  function cardHtml(e) {
    return '<a class="card" href="#/e/' + e.id + '">' +
      '<figure class="media' + (e.zoom ? " media--zoom" : "") + (e.tipo === "templates-cursos" ? " media--cover" : "") + '" data-img="' + esc(C.paths.img + e.img) + '"' +
      zoomAttr(e) +
      (e.anim ? ' data-anim="' + esc(C.paths.img + e.anim) + '"' : "") + ">" +
      '<figcaption class="media-ph"><span class="dotgrid"></span>' +
      '<span class="fname">' + esc(e.img) + "</span>" +
      '<span class="spec">Imagen o GIF del elemento</span></figcaption></figure>' +
      '<div class="card-body"><div class="card-top"><span class="pill pill--celeste">' + esc(tipoNombre(e.tipo)) + "</span></div>" +
      "<h3>" + esc(e.nombre) + "</h3><p>" + esc(e.quees) + "</p>" +
      '<div class="card-foot"><span class="mono">' + esc(e.app) + '</span><span class="go">Ver ficha <svg class="ico" aria-hidden="true"><use href="#i-right"></use></svg></span></div></div></a>';
  }

  /* Slot de imagen/gif: muestra el nombre esperado del archivo
     hasta que exista; después se reemplaza por la imagen real.
     El hero arranca con el frame estático (liviano) y cambia al
     animado cuando terminó de descargarse, para no dejar el
     recuadro vacío ni saltar de alto. */
  function mediaHtml(e, mod) {
    return '<div>' +
      '<figure class="media ' + mod + (e.zoom ? " media--zoom" : "") + (mod === "media--hero" && e.tipo !== "templates-cursos" && e.tipo !== "templates-videos" && !e.zoom ? " media--framed" : "") + '" data-img="' + esc(C.paths.img + e.img) + '"' +
      zoomAttr(e) +
      (e.anim ? ' data-anim="' + esc(C.paths.img + e.anim) + '" data-autoplay="1"' : "") + ">" +
      '<figcaption class="media-ph"><span class="dotgrid"></span>' +
      '<span class="fname">' + esc(e.img) + "</span>" +
      '<span class="spec">Imagen o GIF del elemento</span></figcaption></figure></div>';
  }

  function stripHtml() {
    var r = C.requisitos;
    var li = function (x) { return "<li><span><b>" + esc(x.nombre) + "</b>" + (x.detalle ? "<span class='muted'>" + esc(x.detalle) + "</span>" : "") + "</span></li>"; };
    return '<section class="strip"><span class="ring"></span><span class="dotgrid"></span>' +
      '<div class="strip-grid">' +
        "<div><h3>Apps necesarias</h3><ul>" + r.apps.map(li).join("") + "</ul></div>" +
        "<div><h3>Fuentes a instalar</h3><ul>" + r.fuentes.map(li).join("") + "</ul>" +
          '<p class="note">Se descargan de <span class="mono">' + esc(C.rutaFuentes) + "</span></p>" +
          '<button class="btn btn--sm" type="button" data-copy="' + esc(C.rutaFuentes) + '"><svg class="ico" aria-hidden="true"><use href="#i-copy"></use></svg>Copiar ruta</button></div>' +
        "<div><h3>Carpeta de material</h3>" +
          '<p class="note">Todos los archivos fuente están en las carpetas sincronizadas de la compu. El manual no los contiene.</p>' +
          '<div class="actions">' +
          '<a class="btn" href="' + esc(C.driveRoot) + '" target="_blank" rel="noopener"><svg class="ico" aria-hidden="true"><use href="#i-folder"></use></svg>Abrir carpeta raíz</a>' +
          '<button class="btn btn--sm" type="button" data-copy="' + esc(C.driveRoot) + '"><svg class="ico" aria-hidden="true"><use href="#i-copy"></use></svg>Copiar link</button>' +
          "</div></div></div></section>";
  }

  /* Generadores de video por ficha (las portadas sin generador muestran "en preparación") */
  var GENERADORES = {
    "portadas-unidad": "Generador portada de unidad.dc.html",
    "portada-unidad-0": "Generador portada de unidad.dc.html#unidad-0",
    "portada-curso-corto": "Generador portada de curso.dc.html#corto",
    "portada-curso-largo": "Generador portada de curso.dc.html#largo",
    "intro": "Generador intro y outro.dc.html#intro",
    "outro": "Generador intro y outro.dc.html#outro",
    "fondo-animado": "Generador intro y outro.dc.html#fondo"
  };
  function genCta(e) {
    var url = GENERADORES[e.id];
    if (e.tipo !== "templates-cursos" && !url) return "";
    return url
      ? '<div class="gen-cta-wrap"><small>Elegí el área y escribí los textos. Descarga en MP4.</small><a class="gen-cta" href="' + esc(url) + '"><span class="gen-cta__ico"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"></path></svg></span>' +
        '<b>Generar video</b><svg class="gen-cta__arr" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M13 6l6 6-6 6"></path></svg></a></div>'
      : '<div class="gen-cta-wrap"><small>En preparación para esta portada.</small><span class="gen-cta gen-cta--off"><b>Generar video</b></span></div>';
  }

  /* ── FICHA (componente canónico) ──────────────────────── */
  function viewFicha(e) {
    var ruta = rutaLocal(e);
    var idx = ELS.indexOf(e);
    var prev = ELS[idx - 1], next = ELS[idx + 1];

    var anchors = [
      ['donde', 'Dónde está'], ['uso', 'Cómo se usa'], ['color', 'Paleta'],
      ["texto", "Cambiar texto"], ["margenes", "Márgenes"], ["exportar", "Exportar"], ["importante", "Importante"]
    ].filter(function (a) { return !(a[0] === "margenes" && e.margenes && e.margenes.ocultar) && !(a[0] === "color" && e.sinPaleta); }).map(function (a) { return '<button type="button" data-anchor="' + a[0] + '">' + a[1] + "</button>"; }).join("");

    var pasos = e.pasos.map(function (p, i) {
      return '<li class="step"><span class="step-n">' + (i + 1) + "</span>" +
        '<div class="step-body"><h4>' + esc(p.t) + "</h4><p>" + esc(p.d) + "</p>" +
        (p.nota ? '<p class="inline-note">' + esc(p.nota) + "</p>" : "") + "</div>" +
        (p.img ? stepImg(p.img) : demoHtml(p.video)) + "</li>";
    }).join("");

    var pasosLista = function (arr) {
      return '<ol class="fieldlist">' + arr.map(function (s, i) {
        return "<li><span class='mono muted'>" + (i + 1) + ".</span><span>" + esc(s) + "</span></li>";
      }).join("") + "</ol>";
    };

    /* Paleta del curso: 6 tonos numerados del más claro al más oscuro */
    var pal = e.color.paleta || [];
    var ramp = pal.length
      ? '<ul class="ramp">' + pal.map(function (hex, i) {
          return '<li><span class="ramp-chip" style="background:' + esc(hex) + '"></span>' +
            '<b>' + (i + 1) + '</b><span class="mono muted">' + esc(hex) + "</span></li>";
        }).join("") + "</ul>" +
        (e.color.fuente ? '<p class="note">' + esc(e.color.fuente) + "</p>" : '<p class="ramp-ends"><span>1 · más oscuro</span><span>' + pal.length + " · más claro</span></p>")
      : "";

    /* Letras corridas (A, B, C…) sólo para las áreas marcadas en la imagen */
    var num = {}, nn = 0;
    e.color.areas.forEach(function (a, i) {
      if (typeof a.x === "number" && typeof a.y === "number") {
        num[i] = String.fromCharCode(65 + nn); nn++;
      }
    });

    /* Qué posición de la paleta usa cada área */
    var areas = '<table class="ref"><thead><tr><th style="width:30px"></th><th>Área de la pieza</th><th>Color que usa</th></tr></thead><tbody>' +
      e.color.areas.map(function (a, i) {
        var usa = (a.usa || []).map(function (n) {
          var hex = pal[n - 1] || "#888";
          return '<span class="use"><i style="background:' + esc(hex) + '"></i>' + n + "</span>";
        }).join("");
        if (!usa) usa = '<span class="muted">—</span>';
        return "<tr><td>" + (num[i] ? '<span class="rown">' + num[i] + "</span>" : "") +
          "</td><td>" + esc(a.area) + '</td><td><span class="uses">' + usa +
          (a.nota ? '<span class="muted">' + esc(a.nota) + "</span>" : "") + "</span></td></tr>";
      }).join("") + "</tbody></table>";
    var sw = function (n) { var hex = pal[n - 1] || "#888"; return '<span class="use"><i style="background:' + esc(hex) + '"></i>' + n + "</span>"; };
    var porUnidad = e.color.porUnidad ? '<div><p class="subhead">Colores según el número de unidad</p><table class="ref"><thead><tr><th>Unidad</th><th>Fondo</th><th>Líneas oscuras</th><th>Líneas claras</th><th>Rueda de título</th></tr></thead><tbody>' +
      e.color.porUnidad.map(function (r) { return "<tr><td>" + esc(r[0]) + '</td><td><span class="uses">' + sw(r[1]) + '</span></td><td><span class="uses">' + sw(r[2]) + '</span></td><td><span class="uses">' + sw(r[3]) + '</span></td><td><span class="uses">' + sw(r[4]) + "</span></td></tr>"; }).join("") + "</tbody></table></div>" : "";
    var reglas = e.color.reglas ? '<div><p class="subhead">Reglas de color (para reproducir en After Effects)</p><table class="ref"><tbody>' +
      e.color.reglas.map(function (r) { return "<tr><td style=\"width:32%\"><b>" + esc(r.t) + "</b></td><td>" + esc(r.d) + "</td></tr>"; }).join("") + "</tbody></table></div>" : "";

    /* Imagen de referencia con los elementos marcados */
    var annot = "";
    if (e.color.ref) {
      var dots = e.color.areas.map(function (a, i) {
        if (!num[i]) return "";
        return '<span class="annot-dot" style="left:' + a.x + "%;top:" + a.y + '%" title="' + esc(a.area) + '">' + num[i] + "</span>";
      }).join("");
      annot = '<div class="annot"><img src="' + esc(C.paths.img + e.color.ref) + '" alt="">' + dots + "</div>";
    }

    var campos = function (arr, tipo) {
      if (!arr.length) return "<p class='muted' style='font-size:13px'>No aplica en este elemento.</p>";
      return '<ul class="fieldlist">' + arr.map(function (f) {
        return "<li><span class='" + (tipo === "si" ? "yes" : "no") + "'>" + (tipo === "si" ? "✓" : "✕") + "</span><span>" + esc(f.campo) +
          (f.nota ? " <code>" + esc(f.nota) + "</code>" : "") + "</span></li>";
      }).join("") + "</ul>";
    };

    var exp = [
      ["Formato", e.exportar.formato], ["Resolución", e.exportar.resolucion],
      ["Destino", e.exportar.destino], ["Nombre del archivo", e.exportar.nombre]
    ].filter(function (r) { return r[1]; }).map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("");

    return '<article class="ficha">' +

      '<header class="ficha-head"><span class="dotgrid"></span>' +
        '<div class="meta-row"><span class="pill">' + esc(tipoNombre(e.tipo)) + "</span>" +
        '<span class="tag mono">' + esc(e.app) + "</span>" +
        (e.archivo ? '<span class="tag mono">' + esc(e.archivo) + "</span>" : "") + "</div>" +
        "<h1>" + esc(e.nombre) + "</h1></header>" +

      mediaHtml(e, "media--hero") + genCta(e) +

      '<div class="anchors">' + anchors + "</div>" +

      '<dl class="twoline">' +
        "<div><dt>Qué es</dt><dd>" + esc(e.quees) + "</dd></div>" +
        "<div><dt>Cuándo usarlo</dt><dd>" + esc(e.cuando) + "</dd></div>" +
      "</dl>" +

      '<section class="sec" id="sec-donde"><div class="sec-head"><h2>Dónde está</h2><span class="rule"></span></div>' +
        '<div class="panel where"><div class="path"><b>Carpeta</b><code>' + esc(ruta) + "</code></div>" +
        '<p class="note">Se abre desde el Explorador de archivos de la compu, en la carpeta sincronizada de OneDrive.</p>' +
        '<div class="actions">' +
          '<button class="btn btn--primary btn--sm" type="button" data-copy="' + esc(ruta) + '"><svg class="ico" aria-hidden="true"><use href="#i-copy"></use></svg>Copiar ruta</button>' +
        "</div></div></section>" +

      '<section class="sec" id="sec-uso"><div class="sec-head"><h2>Cómo se usa</h2><span class="rule"></span></div>' +
        '<ol class="steps">' + pasos + "</ol></section>" +

      (e.sinPaleta ? "" : '<section class="sec" id="sec-color"><details class="coll" open><summary>Paleta</summary><div class="coll-body">' +
        '<div><p class="subhead">' + esc(e.color.titulo || "Paleta de ejemplo · 6 tonos") + "</p>" + ramp + "</div>" +
        (e.color.areas.length ? '<div><p class="subhead">Colores de elementos</p>' + annot + areas + "</div>" : "") + porUnidad + reglas + "</div></details></section>") +

      '<section class="sec" id="sec-texto"><details class="coll" open><summary>Cambiar texto</summary><div class="coll-body">' +
        ((e.texto.bloques || []).length ? '<div class="tipo-grid">' + e.texto.bloques.map(function (b) {
          return '<div class="panel tipo-card"><p class="subhead">' + esc(b.campo) + '</p><dl>' +
            '<div><dt>Tipografía</dt><dd' + (b.fuente ? "" : ' class="blank"') + '>' + esc(b.fuente || "—") + "</dd></div>" +
            (b.nota ? '<div><dt>Uso</dt><dd>' + esc(b.nota) + "</dd></div>" : '<div><dt>Tamaño</dt><dd class="mono' + (b.px ? "" : " blank") + '">' + esc(b.px ? b.px + " px" : "— px") + "</dd></div>") +
            (b.aclaracion ? '<div><dt>Nota</dt><dd>' + esc(b.aclaracion) + "</dd></div>" : "") +
            (b.alt && b.alt.length ? '<div><dt>' + esc(b.altNota || "Alternativas") + '</dt><dd class="mono">' + b.alt.map(function (v) { return esc(v) + " px"; }).join(" · ") + "</dd></div>" : "") +
            "</dl></div>";
        }).join("") + "</div>" : pasosLista(e.texto.pasos)) + "</div></details></section>" +

      (function () {
        var m = e.margenes || {}, img = m.img || "margenes-" + e.id + ".png";
        function val(v) { return v ? esc(v) + " px" : "— px"; }
        if (m.ocultar) return "";
        if (m.sin) return '<section class="sec" id="sec-margenes"><details class="coll" open><summary>Márgenes</summary><div class="coll-body">' +
          "<p class='muted' style='font-size:14px'>Este elemento no tiene márgenes.</p></div></details></section>";
        return '<section class="sec" id="sec-margenes"><details class="coll" open><summary>Márgenes</summary><div class="coll-body">' +
          '<div class="marg">' + (m.subtitulo ? '<div class="subhead" style="margin-bottom:0">' + esc(m.subtitulo) + "</div>" : "") +
            '<figure class="demo demo--img marg-img"><img src="' + esc(C.paths.img + img) + '" alt="" onerror="this.remove()">' +
              '<figcaption class="demo-ph"><span class="dotgrid"></span><span class="fname">' + esc(img) + '</span><span class="spec">Imagen con márgenes marcados</span></figcaption></figure>' +
            '<dl class="panel marg-vals">' +
              '<div><dt>Margen de ancho</dt><dd class="mono' + (m.ancho ? "" : " blank") + '">' + val(m.ancho) + "</dd></div>" +
              '<div><dt>Margen de alto</dt><dd class="mono' + (m.alto ? "" : " blank") + '">' + val(m.alto) + "</dd></div>" +
            "</dl></div></div></details></section>";
      })() +

      '<section class="sec" id="sec-exportar"><details class="coll" open><summary>Exportar</summary><div class="coll-body">' +
        (exp ? '<table class="ref"><tbody>' + exp + "</tbody></table>" : "") +
        (e.exportar.extra ? '<p class="muted" style="font-size:13px">' + esc(e.exportar.extra) + "</p>" : "") +
      "</div></details></section>" +

      '<section class="sec errors" id="sec-importante"><div class="errors-head"><span class="pill pill--alert">Importante</span>' +
        '<span class="muted" style="font-size:12px">Específico de este elemento</span></div><ul>' +
        e.importante.map(function (x) {
          return '<li><svg class="ico" aria-hidden="true"><use href="#i-alert"></use></svg><div><b>' + esc(x.t) + "</b>" + (x.d ? "<span>" + esc(x.d) + "</span>" : "") + "</div></li>";
        }).join("") + "</ul></section>" +

      '<footer class="ficha-foot"><div class="side">' +
        (prev ? '<a class="btn btn--sm" href="#/e/' + prev.id + '"><svg class="ico" aria-hidden="true"><use href="#i-left"></use></svg>' + esc(prev.nombre) + "</a>" : "") +
        (next ? '<a class="btn btn--sm" href="#/e/' + next.id + '">' + esc(next.nombre) + '<svg class="ico" aria-hidden="true"><use href="#i-right"></use></svg></a>' : "") +
      '</div><a class="btn btn--sm" href="#/panorama">Volver al inicio</a></footer>' +

      "</article>";
  }

  function stepImg(src) {
    return '<figure class="demo demo--img"><img src="' + esc(C.paths.img + src) + '" alt="" loading="lazy"></figure>';
  }
  function demoHtml(video) {
    return '<figure class="demo" data-video="' + esc(C.paths.video + video) + '" data-poster="' + esc(C.paths.poster + posterFor(video)) + '">' +
      '<figcaption class="demo-ph"><span class="dotgrid"></span>' +
      '<span class="badge"><svg class="ico" aria-hidden="true"><use href="#i-play"></use></svg></span>' +
      '<span class="fname">' + esc(video) + "</span>" +
      '<span class="spec">MP4 H.264 · 720p · sin audio</span></figcaption></figure>';
  }

  /* ── PALETAS POR ÁREA ─────────────────────────────────── */
  function viewColores() {
    var P = window.PALETAS || [];
    return '<div class="page-head"><span class="dotgrid"></span><span class="pill pill--ghost">Paletas por área</span>' +
      "<h1>Códigos de color</h1>" +
      '<p class="lede">Cada área usa su paleta de 6 tonos, del más oscuro al más claro. Tocá un tono para copiar el código. No se mezclan paletas de distintas áreas.</p></div>' +
      '<div class="pal-list">' + P.map(function (p) {
        return '<div class="pal-row"><b class="pal-name">' + esc(p.area) + '</b><div class="pal-sw">' +
          p.colores.map(function (c, i) {
            return '<button type="button" class="pal-chip" data-copy="' + esc(c) + '" title="Copiar ' + esc(c) + '">' +
              '<span class="pal-col" style="background:' + esc(c) + '"></span><span class="mono">' + (i + 1) + " · " + esc(c) + "</span></button>";
          }).join("") + "</div></div>";
      }).join("") + "</div>";
  }

  /* ── REGLAS Y SOPORTE ─────────────────────────────────── */
  function viewReglas() {
    return '<div class="page-head"><span class="dotgrid"></span><span class="pill pill--ghost">Reglas y soporte</span>' +
      "<h1>Reglas innegociables</h1>" +
      '<p class="lede">Si un curso necesita una excepción, se pide antes de producir la pieza. No se resuelve editando el elemento.</p></div>' +
      '<div class="stack">' +
      '<ol class="rules">' + C.reglas.map(function (r) { return "<li><div><b>" + esc(r.t) + "</b><span>" + esc(r.d) + "</span></div></li>"; }).join("") + "</ol>" +

      '<section><div class="sec-head"><h2>A quién consultar</h2><span class="rule"></span></div>' +
        '<div class="people">' + C.contactos.map(function (p) {
          return '<div class="person"><b>' + esc(p.nombre) + '</b><span class="role">' + esc(p.rol) + "</span>" +
            (p.url ? '<a class="btn btn--sm" href="' + esc(p.url) + '" target="_blank" rel="noopener"><svg class="ico" aria-hidden="true"><use href="#i-external"></use></svg>' + esc(p.canal || "Abrir chat") + "</a>" : "") +
            "</div>";
        }).join("") + "</div></section>" +

      '<section><div class="sec-head"><h2>Versión y changelog</h2><span class="rule"></span>' +
        '<span class="hint mono">' + esc(C.version) + " · act. " + esc(C.actualizado) + "</span></div>" +
        '<div class="panel"><ul class="log">' + C.changelog.map(function (l) {
          return '<li><span class="date">' + esc(l.fecha) + '</span><span class="v">' + esc(l.v) + "</span><span>" + esc(l.d) + "</span></li>";
        }).join("") + "</ul></div></section></div>";
  }

  /* ── página de inicio ─────────────────────────────────── */
  function viewInicio() {
    var tipos = TIPOS.map(function (t, i) {
      var n = ELS.filter(function (e) { return e.tipo === t.id; }).length;
      return '<li class="rv" style="--i:' + i + '"><span class="home-n mono" data-n="' + n + '">' + n + "</span><div><b>" + esc(t.nombre) + "</b><span>" + esc(t.desc) + "</span></div></li>";
    }).join("");
    var ficha = ["Dónde está el archivo", "Cómo se usa, paso a paso", "Paleta y colores de cada área", "Tipografías y tamaños", "Márgenes", "Cómo se exporta", "Qué no se toca"]
      .map(function (x, i) { return '<li class="rv" style="--i:' + i + '">' + x + "</li>"; }).join("");
    var mosaic = ["img-intro.png", "img-zocalo.png", "img-pasos.png", "img-cartel-animado.png"]
      .map(function (f, i) { return '<figure class="home-tile home-tile--' + (i + 1) + '"><img src="' + esc(C.paths.img + f) + '" alt="" loading="lazy"></figure>'; }).join("");
    return '<section class="home">' +
      '<div class="home-aura" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '<div class="home-top"><div class="home-intro">' +
        '<p class="home-eyebrow">Aprendizaje · Recursos Humanos</p>' +
        '<h1 aria-label="Manual Audiovisual"><span class="hw" aria-hidden="true"><span style="--i:0">Manual</span></span> <span class="hw" aria-hidden="true"><span style="--i:1">Audiovisual</span></span></h1>' +
        '<p class="home-lead">Reúne los templates, presets y marcas que usa el equipo para producir el material audiovisual de los cursos. Cada elemento tiene su ficha con todo lo necesario para usarlo sin salir de la línea gráfica.</p>' +
        '<div class="home-actions"><a class="home-cta" href="#/panorama"><span>Ingresar al manual</span><span class="home-cta-ico"><svg class="ico" aria-hidden="true"><use href="#i-right"></use></svg></span></a></div>' +
      '</div><div class="home-mosaic" aria-hidden="true"><span class="dotgrid home-dots"></span><span class="home-orb home-orb--1"></span><span class="home-orb home-orb--2"></span><span class="home-orb home-orb--3"></span><span class="home-orb home-orb--4"></span>' + mosaic + "</div></div>" +
      '<div class="home-grid rv-group">' +
        '<div><h2 class="home-h rv">Qué contiene</h2><ul class="home-tipos">' + tipos + "</ul></div>" +
        '<div><h2 class="home-h rv">Cada ficha incluye</h2><ul class="home-ficha">' + ficha + "</ul>" +
          '<p class="home-note rv" style="--i:7">Los archivos fuente están en OneDrive, en <span class="mono">Guía Audiovisual</span>. El manual indica la ruta de cada uno.</p></div>' +
      "</div>" +
      '<p class="home-foot rv"><a class="home-link" href="#/reglas">Reglas y soporte</a></p>' +
    "</section>";
  }

  /* ── motion de la portada: parallax suave, números que cuentan, aparición al hacer scroll ── */
  function initHome() {
    var home = $(".home");
    if (!home) return;
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var rvs = $$(".home .rv");
    if (calm || !("IntersectionObserver" in window)) {
      rvs.forEach(function (n) { n.classList.add("in"); });
      return;
    }
    // aparición escalonada al entrar en pantalla + conteo de los números
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        en.target.classList.add("in");
        var num = en.target.querySelector(".home-n[data-n]");
        if (num) countUp(num, +num.dataset.n, 260 + (parseInt(en.target.style.getPropertyValue("--i"), 10) || 0) * 90);
      });
    }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });
    rvs.forEach(function (n) { io.observe(n); });

    // parallax del mosaico según el mouse (con inercia)
    var box = $(".home-top");
    var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!box || !fine) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    function tick() {
      raf = 0;
      if (!document.body.contains(box)) return;
      cx += (tx - cx) * .08; cy += (ty - cy) * .08;
      box.style.setProperty("--mx", cx.toFixed(3)); box.style.setProperty("--my", cy.toFixed(3));
      if (Math.abs(tx - cx) > .002 || Math.abs(ty - cy) > .002) raf = requestAnimationFrame(tick);
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    home.addEventListener("pointermove", function (ev) {
      tx = (ev.clientX / window.innerWidth - .5) * 2; ty = (ev.clientY / window.innerHeight - .5) * 2; kick();
    });
    home.addEventListener("pointerleave", function () { tx = 0; ty = 0; kick(); });
  }
  function countUp(el, to, delay) {
    var t0 = 0, dur = 900;
    el.textContent = "0";
    function step(now) {
      if (!document.body.contains(el)) return;
      if (!t0) t0 = now;
      var k = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    }
    setTimeout(function () { requestAnimationFrame(step); }, delay);
  }

  /* ── router ───────────────────────────────────────────── */
  function route() {
    var h = location.hash || "#/inicio";
    if (h.indexOf("#/inicio") === 0) return { view: "inicio" };
    var m = h.match(/^#\/e\/(.+)$/);
    if (m) { var el = byId(m[1]); if (el) return { view: "ficha", el: el }; }
    if (h.indexOf("#/reglas") === 0) return { view: "reglas" };
    if (h.indexOf("#/colores") === 0) return { view: "colores" };
    return { view: "panorama" };
  }

  function render() {
    var r = route(), main = $("#main"), crumbs = $("#crumbs"), actions = $("#topbar-actions");
    document.body.classList.toggle("is-home", r.view === "inicio");
    if (r.view === "inicio") { main.innerHTML = viewInicio(); crumbs.innerHTML = ""; actions.innerHTML = ""; window.scrollTo(0, 0); closeNav(); initHome(); return; }

    if (r.view === "ficha") {
      main.innerHTML = viewFicha(r.el);
      crumbs.innerHTML = '<a href="#/panorama">Manual Audiovisual</a><span class="sep">/</span><span>' + esc(tipoNombre(r.el.tipo)) +
        '</span><span class="sep">/</span><strong>' + esc(r.el.nombre) + "</strong>";
      actions.innerHTML = '<a class="btn btn--sm" href="#/panorama"><svg class="ico" aria-hidden="true"><use href="#i-left"></use></svg>Inicio</a>' +
        '<button class="btn btn--sm btn--primary" type="button" data-copy="' + esc(rutaLocal(r.el)) + '"><svg class="ico" aria-hidden="true"><use href="#i-copy"></use></svg>Copiar ruta</button>';
    } else if (r.view === "colores") {
      main.innerHTML = viewColores();
      crumbs.innerHTML = '<a href="#/panorama">Manual Audiovisual</a><span class="sep">/</span><strong>Paletas por área</strong>';
      actions.innerHTML = '<a class="btn btn--sm" href="#/panorama"><svg class="ico" aria-hidden="true"><use href="#i-left"></use></svg>Inicio</a>';
    } else if (r.view === "reglas") {
      main.innerHTML = viewReglas();
      crumbs.innerHTML = '<a href="#/panorama">Manual Audiovisual</a><span class="sep">/</span><strong>Reglas y soporte</strong>';
      actions.innerHTML = '<a class="btn btn--sm" href="#/panorama"><svg class="ico" aria-hidden="true"><use href="#i-left"></use></svg>Inicio</a>';
    } else {
      main.innerHTML = viewPanorama();
      crumbs.innerHTML = "";
      actions.innerHTML = '<span class="tag mono">' + ELS.length + " elementos</span>" +
        '<a class="btn btn--sm" href="#/reglas">Reglas y soporte</a>';
    }

    renderNav();
    loadImages();
    observeDemos();
    window.scrollTo(0, 0);
    closeNav();
  }

  /* ── imágenes: si el archivo existe, reemplaza el placeholder ── */
  function loadImages() {
    $$(".media[data-img]").forEach(function (fig) {
      var probe = new Image();
      probe.onload = function () {
        if (fig.dataset.imgDone) return;
        fig.dataset.imgDone = "1";
        var ph = $(".media-ph", fig);
        if (ph) ph.remove();
        probe.alt = "";
        probe.decoding = "async";
        /* Sólo el hero toma la proporción real del archivo: así el
           cambio al animado no mueve el alto. Las tarjetas mantienen
           16/9 recortado para que la grilla quede pareja. */
        if (fig.classList.contains("media--framed")) {
          fig.style.gridTemplateColumns = "minmax(0," + probe.naturalWidth + "px)";
        } else if (fig.classList.contains("media--hero")) {
          fig.style.aspectRatio = probe.naturalWidth + " / " + probe.naturalHeight;
        }
        fig.insertBefore(probe, fig.firstChild);
        /* Tarjetas: la imagen entra completa (contain) y el espacio
           sobrante toma el color del borde de la imagen, así no se corta
           ni quedan franjas que desentonen. */
        if (!fig.classList.contains("media--hero") || fig.classList.contains("media--framed")) {
          try {
            var cv = document.createElement("canvas"); cv.width = cv.height = 1;
            var cx = cv.getContext("2d");
            cx.drawImage(probe, 2, 2, 1, 1, 0, 0, 1, 1);
            var p = cx.getImageData(0, 0, 1, 1).data;
            if (p[3] > 200) fig.style.backgroundColor = "rgb(" + p[0] + "," + p[1] + "," + p[2] + ")";
          } catch (err) {}
        }
        fig.classList.add("is-loaded");
        if (fig.dataset.autoplay) preloadAnim(fig, true);
      };
      probe.src = fig.dataset.img;
    });
  }

  /* Descarga el animado aparte y lo muestra recién cuando está
     listo: el frame estático queda visible mientras baja. */
  var animCache = {};
  function preloadAnim(fig, autoplay) {
    var url = fig.dataset.anim;
    if (!url) return;
    if (animCache[url] === "ready") { if (autoplay || fig.dataset.hover) showAnim(fig); return; }
    if (animCache[url] === "loading") return;
    animCache[url] = "loading";
    if (/\.mp4$/i.test(url)) {
      var pv = document.createElement("video");
      pv.muted = true; pv.preload = "auto";
      pv.oncanplaythrough = function () { animCache[url] = "ready"; if (autoplay || fig.dataset.hover) showAnim(fig); };
      pv.onerror = function () { animCache[url] = "error"; };
      pv.src = url;
      return;
    }
    var pre = new Image();
    pre.onload = function () {
      animCache[url] = "ready";
      if (autoplay || fig.dataset.hover) showAnim(fig);
    };
    pre.onerror = function () { animCache[url] = "error"; };
    pre.src = url;
  }

  function showAnim(fig) {
    var img = $("img", fig);
    if (!img) return;
    img.dataset.playing = "1";
    if (/\.mp4$/i.test(fig.dataset.anim)) {
      var v = $("video", fig);
      if (!v) {
        v = document.createElement("video");
        v.muted = true; v.setAttribute("muted", ""); v.autoplay = true; v.loop = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
        v.className = "media-vid";
        v.addEventListener("playing", function () { if (img.dataset.playing) fig.classList.add("is-playing"); });
        v.addEventListener("canplay", function () { if (img.dataset.playing && v.paused) v.play().catch(function () {}); });
        v.src = fig.dataset.anim;
        fig.insertBefore(v, img.nextSibling);
      } else {
        v.currentTime = 0;
      }
      v.play().catch(function () {});
      return;
    }
    img.src = fig.dataset.anim;
  }

  function stopAnim(fig) {
    var img = $("img", fig);
    if (!img || !img.dataset.playing) return;
    delete img.dataset.playing;
    var v = $("video", fig);
    if (v) { v.pause(); fig.classList.remove("is-playing"); return; }
    img.src = fig.dataset.img;
  }

  /* ── carga diferida de videos ─────────────────────────── */
  var io = null;
  function observeDemos() {
    var nodes = $$(".demo[data-video]");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) { nodes.forEach(loadDemo); return; }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { loadDemo(en.target); io.unobserve(en.target); }
      });
    }, { rootMargin: "200px 0px" });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function loadDemo(fig) {
    if (fig.dataset.loaded) return;
    fig.dataset.loaded = "1";
    var v = document.createElement("video");
    v.controls = true; v.muted = true; v.playsInline = true; v.preload = "metadata";
    v.setAttribute("poster", fig.dataset.poster);
    v.src = fig.dataset.video;
    /* Mientras el MP4 no exista, queda visible el placeholder con el nombre esperado. */
    v.addEventListener("error", function () { v.remove(); fig.dataset.missing = "1"; }, true);
    v.addEventListener("loadedmetadata", function () {
      var ph = $(".demo-ph", fig); if (ph) ph.remove();
      fig.style.borderStyle = "solid";
    });
    fig.insertBefore(v, fig.firstChild);
  }

  /* ── tema ─────────────────────────────────────────────── */
  var THEME_KEY = "manual-av-tema";
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (err) {}
    var b = $("#theme-btn");
    if (b) b.setAttribute("aria-label", t === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
  }

  /* ── interacciones ────────────────────────────────────── */
  function copyText(text, btn) {
    var done = function (ok) {
      if (!ok) return;
      /* guarda el contenido original una sola vez (un segundo clic no lo pisa) y vuelve rápido */
      if (btn._t) clearTimeout(btn._t); else btn._old = btn.innerHTML;
      btn.classList.add("is-ok");
      btn.innerHTML = '<svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>Copiado';
      btn._t = setTimeout(function () { btn.innerHTML = btn._old; btn.classList.remove("is-ok"); btn._t = 0; }, 650);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
    } else fallback();

    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      ta.remove(); done(ok);
    }
  }

  function openNav() { document.body.classList.add("nav-open"); $("#scrim").hidden = false; }
  function closeNav() { document.body.classList.remove("nav-open"); $("#scrim").hidden = true; }

  /* Capturas de los pasos: clic para verlas a tamaño completo */
  function closeLightbox() { var l = document.querySelector(".lightbox"); if (l) l.remove(); }
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeLightbox(); });

  document.addEventListener("click", function (ev) {
    var zi = ev.target.closest(".demo--img img");
    if (zi) {
      var lb = document.createElement("div"); lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Imagen ampliada");
      lb.innerHTML = '<img alt=""><button type="button" aria-label="Cerrar">×</button>';
      lb.firstChild.src = zi.currentSrc || zi.src;
      lb.addEventListener("click", closeLightbox);
      document.body.appendChild(lb);
      return;
    }
    if (ev.target.closest("#theme-btn")) {
      setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
      return;
    }

    var copyBtn = ev.target.closest("[data-copy]");
    if (copyBtn) { copyText(copyBtn.getAttribute("data-copy"), copyBtn); return; }

    var chip = ev.target.closest("[data-tipo]");
    if (chip) {
      state.tipo = chip.getAttribute("data-tipo");
      renderFilters(); renderNav();
      if (route().view !== "panorama") location.hash = "#/panorama"; else render();
      return;
    }

    var anchor = ev.target.closest("[data-anchor]");
    if (anchor) {
      var sec = document.getElementById("sec-" + anchor.getAttribute("data-anchor"));
      if (sec) window.scrollTo({ top: sec.getBoundingClientRect().top + window.pageYOffset - 104, behavior: "smooth" });
      return;
    }

    if (ev.target.closest("#menu-btn")) { openNav(); return; }
    if (ev.target.closest("#scrim")) { closeNav(); return; }
    if (ev.target.closest(".sidebar a")) { closeNav(); }
  });

  /* Al pasar el mouse sobre la tarjeta corre el animado; al salir
     vuelve al frame estático. El estático no se saca de pantalla
     hasta que el animado terminó de descargar. */
  document.addEventListener("mouseover", function (ev) {
    var fig = ev.target.closest && ev.target.closest(".media[data-anim]");
    if (!fig || fig.dataset.autoplay || fig.dataset.hover) return;
    fig.dataset.hover = "1";
    preloadAnim(fig, false);
  });
  document.addEventListener("mouseout", function (ev) {
    var fig = ev.target.closest && ev.target.closest(".media[data-anim]");
    if (!fig || fig.dataset.autoplay) return;
    if (ev.relatedTarget && fig.contains(ev.relatedTarget)) return;
    delete fig.dataset.hover;
    stopAnim(fig);
  });

  $("#q").addEventListener("input", function (ev) {
    state.q = ev.target.value.trim();
    renderNav();
    if (route().view === "panorama") {
      $("#main").innerHTML = viewPanorama();
      loadImages();
      observeDemos();
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "/" && document.activeElement !== $("#q")) { ev.preventDefault(); $("#q").focus(); }
    if (ev.key === "Escape") { closeNav(); if (document.activeElement === $("#q")) $("#q").blur(); }
  });

  window.addEventListener("hashchange", render);

  /* ── init ─────────────────────────────────────────────── */
  var saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch (err) {}
  setTheme(saved === "light" ? "light" : "dark");
  $("#ver-tag").textContent = C.version;
  renderFilters();
  render();
})();
