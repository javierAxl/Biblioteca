/* =============================================================
   BIBLIOTECA ROMÁNTICA · lógica principal
   No hace falta editar este archivo para cambiar contenidos:
   usa js/config.js y la carpeta contenido/.
   ============================================================= */
(function () {
  "use strict";

  var CONFIG = window.BIBLIOTECA_CONFIG;
  var ORN = window.ORNAMENTOS;
  var NOTI = window.Notificaciones;
  var REDUCIR = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var LIBROS = (window.BIBLIOTECA_LIBROS || []).slice().sort(function (a, b) {
    return (a.orden || 0) - (b.orden || 0);
  });

  /* ---------------------------------------------------------
     Utilidades
     --------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function esperar(ms) { return new Promise(function (r) { setTimeout(r, REDUCIR ? 0 : ms); }); }
  function libroPorId(id) { return LIBROS.filter(function (l) { return l.id === id; })[0]; }

  /* ---------------------------------------------------------
     Progreso (localStorage). Nunca se guarda la contraseña.
     --------------------------------------------------------- */
  var CLAVE = "biblioteca.progreso.v1";
  var Progreso = {
    datos: { completados: {}, paginas: {}, respuestas: {} },
    cargar: function () {
      try {
        var d = JSON.parse(localStorage.getItem(CLAVE) || "null");
        if (d && typeof d === "object") {
          this.datos.completados = d.completados || {};
          this.datos.paginas = d.paginas || {};
          this.datos.respuestas = d.respuestas || {};
          // Reordenación (dic. 2026): «Una pequeña pregunta» pasó de libro-02 a libro-03
          // y «¿Qué me gusta de ti?» de libro-03 a libro-02. Se intercambia el progreso una vez.
          if ((d.version || 1) < 2) {
            ["completados", "paginas", "respuestas"].forEach(function (k) {
              var o = this.datos[k], t = o["libro-02"];
              if (o["libro-03"] !== undefined) o["libro-02"] = o["libro-03"]; else delete o["libro-02"];
              if (t !== undefined) o["libro-03"] = t; else delete o["libro-03"];
            }, this);
            this.datos.version = 2;
            this.guardar();
          }
        }
        this.datos.version = 2;
      } catch (e) {}
    },
    guardar: function () {
      try { localStorage.setItem(CLAVE, JSON.stringify(this.datos)); } catch (e) {}
    },
    completar: function (id) {
      if (!this.datos.completados[id]) this.datos.completados[id] = new Date().toISOString();
      delete this.datos.paginas[id];
      this.guardar();
    },
    pagina: function (id, i) {
      if (i === undefined) return this.datos.paginas[id];
      this.datos.paginas[id] = i; this.guardar();
    },
    respuesta: function (libroId, preguntaId, valor) {
      var r = this.datos.respuestas[libroId] = this.datos.respuestas[libroId] || {};
      if (valor === undefined) return r[preguntaId];
      r[preguntaId] = valor; this.guardar();
    }
  };

  /* Estado efectivo de un libro, combinando su configuración y el progreso */
  function estadoDe(libro) {
    var tieneContenido = libro.paginas && libro.paginas.length > 0;
    if (Progreso.datos.completados[libro.id]) return "completado";
    if (!tieneContenido) return libro.estado === "bloqueado" ? "bloqueado" : "proximamente";
    if (libro.estado === "disponible") return "disponible";
    if (libro.estado === "bloqueado") {
      return libro.desbloqueaCon && Progreso.datos.completados[libro.desbloqueaCon] ? "disponible" : "bloqueado";
    }
    return "proximamente";
  }

  var ETIQUETAS = {
    disponible: "Disponible",
    completado: "Leído",
    bloqueado: "Bloqueado",
    proximamente: "Próximamente"
  };

  /* ---------------------------------------------------------
     Vistas y transiciones
     --------------------------------------------------------- */
  var vistaActual = null;
  function mostrarVista(id) {
    var nueva = document.getElementById(id);
    if (vistaActual === nueva) return Promise.resolve();
    var anterior = vistaActual;
    vistaActual = nueva;
    if (anterior) {
      anterior.classList.remove("activa");
      anterior.classList.add("saliendo");
    }
    return esperar(anterior ? 420 : 0).then(function () {
      if (anterior) { anterior.classList.remove("saliendo"); anterior.hidden = true; }
      nueva.hidden = false;
      // forzar reflow para que la transición de entrada se aplique
      void nueva.offsetWidth;
      nueva.classList.add("activa");
      window.scrollTo(0, 0);
      var foco = nueva.querySelector("[data-foco]");
      if (foco) setTimeout(function () { foco.focus({ preventScroll: true }); }, 50);
    });
  }

  function aviso(texto) {
    var cont = $("#avisos");
    var el = document.createElement("div");
    el.className = "aviso";
    el.setAttribute("role", "status");
    el.innerHTML = '<span class="aviso-icono">' + ORN.mariposa + "</span><span>" + esc(texto) + "</span>";
    cont.appendChild(el);
    requestAnimationFrame(function () { el.classList.add("visible"); });
    setTimeout(function () {
      el.classList.remove("visible");
      setTimeout(function () { el.remove(); }, 500);
    }, 3600);
  }

  /* ---------------------------------------------------------
     Huella SHA-256 (sin librerías, funciona también abriendo
     index.html con doble clic). Se usa para comparar contraseñas
     sin tenerlas escritas en el código.
     --------------------------------------------------------- */
  function sha256(texto) {
    var b = unescape(encodeURIComponent(texto)), i, j;
    var K = [], H = [], primo = 2, n = 0;
    function frac(x) { return ((x - Math.floor(x)) * 4294967296) | 0; }
    while (n < 64) {
      for (j = 2; j * j <= primo; j++) if (primo % j === 0) break;
      if (j * j > primo) { if (n < 8) H[n] = frac(Math.pow(primo, 1 / 2)); K[n++] = frac(Math.pow(primo, 1 / 3)); }
      primo++;
    }
    var bytes = [];
    for (i = 0; i < b.length; i++) bytes.push(b.charCodeAt(i));
    var bits = bytes.length * 8;
    bytes.push(0x80);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (i = 7; i >= 0; i--) bytes.push(i > 3 ? 0 : (bits >>> (i * 8)) & 255);
    function rot(x, r) { return (x >>> r) | (x << (32 - r)); }
    for (i = 0; i < bytes.length; i += 64) {
      var w = [], a = H.slice();
      for (j = 0; j < 64; j++) {
        if (j < 16) w[j] = (bytes[i + 4 * j] << 24) | (bytes[i + 4 * j + 1] << 16) | (bytes[i + 4 * j + 2] << 8) | bytes[i + 4 * j + 3];
        else {
          var s0 = rot(w[j - 15], 7) ^ rot(w[j - 15], 18) ^ (w[j - 15] >>> 3);
          var s1 = rot(w[j - 2], 17) ^ rot(w[j - 2], 19) ^ (w[j - 2] >>> 10);
          w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
        }
        var t1 = (a[7] + (rot(a[4], 6) ^ rot(a[4], 11) ^ rot(a[4], 25)) + ((a[4] & a[5]) ^ (~a[4] & a[6])) + K[j] + w[j]) | 0;
        var t2 = ((rot(a[0], 2) ^ rot(a[0], 13) ^ rot(a[0], 22)) + ((a[0] & a[1]) ^ (a[0] & a[2]) ^ (a[1] & a[2]))) | 0;
        a = [(t1 + t2) | 0, a[0], a[1], a[2], (a[3] + t1) | 0, a[4], a[5], a[6]];
      }
      for (j = 0; j < 8; j++) H[j] = (H[j] + a[j]) | 0;
    }
    return H.map(function (x) { return ("00000000" + (x >>> 0).toString(16)).slice(-8); }).join("");
  }
  function claveCorrecta(ambito, valor, hash) {
    return !!hash && sha256("biblioteca-romantica|" + ambito + "|" + String(valor).trim()) === hash;
  }

  /* ---------------------------------------------------------
     1. Pantalla de contraseña
     --------------------------------------------------------- */
  function iniciarPuerta() {
    var b = CONFIG.bienvenida;
    $("#puerta-antetitulo").textContent = b.antetitulo;
    $("#puerta-titulo").textContent = b.titulo;
    $("#puerta-mensaje").textContent = b.mensaje;
    $("#puerta-pista").textContent = b.pista || "";
    $("#puerta-mariposa").innerHTML = ORN.mariposa;
    $$(".divisor-svg").forEach(function (d) { d.innerHTML = ORN.divisor; });

    var form = $("#form-puerta");
    var campo = $("#campo-llave");
    var error = $("#puerta-error");
    var tarjeta = $(".puerta-tarjeta");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valor = campo.value;
      campo.value = ""; // no conservamos lo escrito
      if (claveCorrecta("biblioteca", valor, CONFIG.contrasenaHash)) {
        error.textContent = "";
        form.querySelector("button").disabled = true;
        tarjeta.classList.add("abriendo");
        document.body.classList.add("luz-entrada");
        esperar(1100).then(function () {
          renderBiblioteca();
          return mostrarVista("vista-biblioteca");
        }).then(function () {
          document.body.classList.remove("luz-entrada");
        });
      } else {
        error.textContent = b.error;
        tarjeta.classList.remove("temblor");
        void tarjeta.offsetWidth;
        tarjeta.classList.add("temblor");
        campo.focus();
      }
    });
  }

  /* ---------------------------------------------------------
     Candado de un libro (contraseña propia, p. ej. el libro 3).
     Una vez abierto, queda abierto mientras dure la visita.
     --------------------------------------------------------- */
  var Candado = { abiertos: {}, libro: null, origen: null };

  function pedirCandado(libro, origen) {
    var dlg = $("#candado");
    Candado.libro = libro; Candado.origen = origen;
    $("#candado-antetitulo").textContent = "Libro " + libro.numero + " · «" + libro.titulo + "»";
    $("#candado-pista").innerHTML = libro.candado.pista ? '<span class="candado-pista-icono">' + ORN.llave + "</span><span><strong>Pista:</strong> " + esc(libro.candado.pista) + "</span>" : "";
    $("#candado-error").textContent = "";
    $("#campo-candado").value = "";
    dlg.classList.remove("cerrando");
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    setTimeout(function () { $("#campo-candado").focus(); }, 60);
  }

  function cerrarCandado() {
    var dlg = $("#candado");
    if (!dlg.open) return Promise.resolve();
    dlg.classList.add("cerrando");
    return esperar(260).then(function () { dlg.classList.remove("cerrando"); dlg.close ? dlg.close() : dlg.removeAttribute("open"); });
  }

  function iniciarCandado() {
    $("#candado-sello").innerHTML = ORN.candado;
    $("#candado-corazon").innerHTML = ORN.corazon;
    $("#candado-cerrar").innerHTML = ORN.cerrar;
    var dlg = $("#candado");
    dlg.addEventListener("click", function (e) { if (e.target === this) cerrarCandado(); });
    dlg.addEventListener("cancel", function (e) { e.preventDefault(); cerrarCandado(); });
    $("#candado-cerrar").addEventListener("click", cerrarCandado);
    $("#form-candado").addEventListener("submit", function (e) {
      e.preventDefault();
      var campo = $("#campo-candado"), valor = campo.value, l = Candado.libro;
      campo.value = "";
      if (l && claveCorrecta(l.id, valor, l.candado.hash)) {
        Candado.abiertos[l.id] = true;
        dlg.classList.add("abierto");
        esperar(700).then(cerrarCandado).then(function () {
          dlg.classList.remove("abierto");
          var tapa = Candado.origen && Candado.origen.closest(".libro");
          if (tapa) { var t = tapa.querySelector(".tapa-candado-llave"); if (t) t.remove(); var p = tapa.querySelector(".libro-pista"); if (p) p.remove(); }
          abrirLibro(l, Candado.origen);
        });
      } else {
        $("#candado-error").textContent = "Esa no es la contraseña… pero no pasa nada, inténtalo otra vez.";
        var papel = dlg.querySelector(".carta-papel");
        papel.classList.remove("temblor"); void papel.offsetWidth; papel.classList.add("temblor");
        campo.focus();
      }
    });
  }

  /* ---------------------------------------------------------
     2. Biblioteca
     --------------------------------------------------------- */
  function estiloColores(libro) {
    var p = libro.portada || {};
    var c = p.colores || ["#c9a0c0", "#9c7aa8"];
    return "--c1:" + esc(c[0]) + ";--c2:" + esc(c[1]) + ";";
  }

  /* Tapa delantera (se usa en la estantería y en el lector) */
  /* Un libro sin título y sin páginas se muestra como «secreto»:
     sin nombre ni descripción, con un pequeño candado. */
  function esSecreto(libro) { return !libro.titulo && !(libro.paginas && libro.paginas.length); }

  function frenteTapa(libro, extra) {
    var p = libro.portada || {};
    if (esSecreto(libro)) {
      return (
        '<div class="libro-tapa tapa-secreta">' +
          '<div class="tapa-lomo" aria-hidden="true"></div>' +
          '<div class="tapa-marco">' +
            '<span class="tapa-numero">Nº ' + esc(libro.numero) + "</span>" +
            '<span class="tapa-candado">' + ORN.candado + "</span>" +
            '<span class="tapa-lema">' + esc(p.lema || "") + "</span>" +
          "</div>" +
          '<div class="tapa-brillo" aria-hidden="true"></div>' +
          (extra || "") +
        "</div>"
      );
    }
    var foto = p.imagen
      ? ' style="background-image:linear-gradient(180deg,rgba(40,20,45,.1),rgba(40,20,45,.5)),url(' + esc(p.imagen) + ');background-size:cover;background-position:center;"'
      : "";
    return (
      '<div class="libro-tapa"' + foto + ">" +
        '<div class="tapa-lomo" aria-hidden="true"></div>' +
        '<div class="tapa-marco">' +
          '<span class="tapa-numero">Nº ' + esc(libro.numero) + "</span>" +
          '<span class="tapa-motivo' + (p.adorno && ORN[p.adorno] ? " con-adorno" : "") + '">' +
            (p.adorno && ORN[p.adorno] ? '<span class="tapa-adorno">' + ORN[p.adorno] + "</span>" : "") +
            (ORN[p.motivo] || ORN.mariposa) + "</span>" +
          '<span class="tapa-titulo">' + esc(libro.titulo) + "</span>" +
          '<span class="tapa-lema">' + esc(p.lema || "") + "</span>" +
        "</div>" +
        '<div class="tapa-brillo" aria-hidden="true"></div>' +
        (extra || "") +
      "</div>"
    );
  }

  /* Libro físico: caja 3D con tapa, lomo, cantos y parte superior */
  function libroFisico(libro, extraTapa, extra3d) {
    return (
      '<div class="libro-3d" style="' + estiloColores(libro) + '">' +
        '<div class="caja caja-trasera"></div>' +
        '<div class="caja caja-hojas"></div>' +
        '<div class="caja caja-arriba"></div>' +
        '<div class="caja caja-lomo"><span>' + (esSecreto(libro) ? "✦" : esc(libro.titulo)) + "</span></div>" +
        frenteTapa(libro, extraTapa) +
        (extra3d || "") +
      "</div>"
    );
  }

  function renderBiblioteca() {
    var bcfg = CONFIG.biblioteca;
    $("#bib-saludo").textContent = bcfg.saludo;
    $("#bib-subtitulo").textContent = bcfg.subtitulo;
    var frases = CONFIG.frases || [];
    $("#bib-frase").textContent = frases.length ? "«" + frases[Math.floor(Math.random() * frases.length)] + "»" : "";
    $("#bib-firma").textContent = bcfg.firma || "";
    $("#bib-ramita").innerHTML = ORN.ramita;
    var nota = bcfg.nota || {};
    $("#nota-mensaje").textContent = nota.mensaje || "";
    $("#nota-pregunta").textContent = nota.pregunta || "";
    $("#nota").hidden = !nota.mensaje;

    var estantes = $("#estanteria");
    estantes.innerHTML = "";
    var completados = 0;

    LIBROS.forEach(function (libro, i) {
      var estado = estadoDe(libro);
      if (estado === "completado") completados++;
      var enCurso = estado === "disponible" && Progreso.pagina(libro.id) != null;
      var abrible = estado === "disponible" || estado === "completado";

      var secreto = esSecreto(libro);
      var art = document.createElement("article");
      art.className = "libro estado-" + estado + (secreto ? " libro-secreto" : "") + (Lector.recienCompletado === libro.id ? " recien" : "");
      art.style.setProperty("--retraso", i * 110 + "ms");

      var chip;
      if (estado === "bloqueado") chip = ORN.candado + "Bloqueado";
      else if (estado === "proximamente") chip = ORN.reloj + "Próximamente";
      else if (enCurso) chip = "En lectura";
      else chip = ETIQUETAS[estado];

      var pista = "";
      if (abrible && libro.candado && !Candado.abiertos[libro.id]) pista = "Tiene candado";
      if (estado === "bloqueado") {
        var prev = libroPorId(libro.desbloqueaCon);
        var sinContenido = !(libro.paginas && libro.paginas.length);
        pista = sinContenido ? "Todavía hay una historia por descubrir" : (prev ? "Se abre al terminar «" + prev.titulo + "»" : "");
      }

      art.innerHTML =
        '<div class="libro-escena">' +
          '<span class="libro-sombra" aria-hidden="true"></span>' +
          '<button class="libro-boton" type="button" aria-label="' +
            esc("Libro " + libro.numero + ": " + (secreto ? "todavía por descubrir" : libro.titulo) + " (" + ETIQUETAS[estado] + ")") + '"' +
            (abrible ? "" : ' aria-disabled="true"') + ">" +
            libroFisico(libro,
              !abrible && !secreto ? '<span class="tapa-estado" aria-hidden="true">' + (estado === "bloqueado" ? ORN.candado : ORN.reloj) + "</span>" :
              abrible && libro.candado && !Candado.abiertos[libro.id] ? '<span class="tapa-estado tapa-candado-llave" aria-hidden="true">' + ORN.candado + "</span>" : "",
              estado === "completado" ? '<span class="cinta" aria-hidden="true"></span>' : "") +
          "</button>" +
        "</div>" +
        '<div class="repisa" aria-hidden="true"></div>' +
        '<div class="libro-info">' +
          '<span class="libro-num">Libro ' + esc(libro.numero) + "</span>" +
          (secreto
            ? '<p class="libro-misterio">' + esc(CONFIG.biblioteca.fraseSecreto || "¿Qué podría esconderse aquí?") + "</p>"
            : "<h3>" + esc(libro.titulo) + "</h3>" +
              "<p>" + esc(libro.descripcion || "") + "</p>" +
              '<span class="chip chip-' + estado + '">' + chip + "</span>" +
              (pista ? '<span class="libro-pista">' + esc(pista) + "</span>" : "")) +
        "</div>";

      var boton = art.querySelector(".libro-boton");
      boton.addEventListener("click", function () {
        if (abrible && libro.candado && !Candado.abiertos[libro.id]) pedirCandado(libro, boton.querySelector(".libro-3d"));
        else if (abrible) abrirLibro(libro, boton.querySelector(".libro-3d"));
        else if (estado === "bloqueado") aviso(pista || "Este libro todavía está cerrado con llave.");
        else aviso("Este libro todavía se está escribiendo. Muy pronto.");
      });
      boton.addEventListener("pointermove", function (e) {
        var r = boton.getBoundingClientRect();
        boton.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        boton.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      });

      estantes.appendChild(art);
    });
    Lector.recienCompletado = null;

    var total = LIBROS.length;
    $("#progreso-texto").innerHTML = "<strong>" + completados + "</strong> de " + total + " libros leídos";
    $("#progreso-barra").style.setProperty("--p", (total ? completados / total : 0) * 100 + "%");
    $("#progreso-puntos").innerHTML = LIBROS.map(function (l) {
      var e = estadoDe(l);
      return '<span class="punto punto-' + e + '" title="' + esc((esSecreto(l) ? "Libro " + l.numero : l.titulo) + " · " + ETIQUETAS[e]) + '"></span>';
    }).join("");

    $("#estado-correo").hidden = NOTI.estaConfigurado("mensaje");
  }

  /* ---------------------------------------------------------
     3. Lector: contenido de las páginas
     --------------------------------------------------------- */
  var Lector = { libro: null, seq: [], seleccion: {}, respondidas: {}, motor: null, recienCompletado: null };

  function construirSecuencia(libro, modo) {
    var seq = [{ tipo: "portada" }];
    (libro.paginas || []).forEach(function (p, i) {
      // En doble página, las preguntas caen siempre en la página derecha
      if (modo === "doble" && esInteractiva(p) && seq.length % 2 === 1) seq.push({ tipo: "vineta" });
      seq.push({ tipo: "pagina", i: i });
    });
    seq.push({ tipo: "final" });
    return seq;
  }

  function esInteractiva(p) { return p && (p.tipo === "pregunta" || p.tipo === "propuesta"); }

  function mismoElemento(a, b) { return a && b && a.tipo === b.tipo && a.i === b.i; }
  function indiceEnSecuencia(el) {
    for (var j = 0; j < Lector.seq.length; j++) if (mismoElemento(Lector.seq[j], el)) return j;
    return 0;
  }
  function paginaDe(j) {
    var el = Lector.seq[j];
    return el && el.tipo === "pagina" ? Lector.libro.paginas[el.i] : null;
  }

  function capituloDe(j) {
    for (var k = j; k >= 0; k--) {
      var p = paginaDe(k);
      if (p && p.tipo === "capitulo") {
        var romano = /^[IVXLC]+$/.test(p.titulo || "");
        return (p.numero ? p.numero + (romano ? " " : " · ") : "") + (p.titulo || "");
      }
    }
    return "";
  }

  function folio(j, lado) {
    return '<footer class="pg-folio"><span class="folio-adorno">' + ORN.divisor + "</span><span>" + j + "</span></footer>";
  }

  function cabeza(j, lado) {
    var texto = lado === "izq" ? Lector.libro.titulo : capituloDe(j);
    return '<header class="pg-cabeza">' + esc(texto || Lector.libro.titulo) + "</header>";
  }

  /* Devuelve { html, clase } para la página j de la secuencia */
  function htmlDePagina(j, lado) {
    var l = Lector.libro;
    if (j < 0 || j >= Lector.seq.length) {
      return { clase: "guarda", html: '<div class="guarda-motivo">' + ORN.mariposa + "</div>" };
    }
    var el = Lector.seq[j];
    var tema = l.estilo ? " tema-" + l.estilo : "";
    if (el.tipo === "portada") return { clase: "pg-portadilla" + tema, html: htmlPortadilla(l) };
    if (el.tipo === "final") return { clase: "pg-final-papel" + tema, html: htmlFinal(l) };
    if (el.tipo === "vineta") {
      return { clase: "pg-vineta", html: '<div class="vineta">' + ORN.flor + '<span class="vineta-linea">' + ORN.divisor + "</span></div>" + folio(j, lado) };
    }
    var p = l.paginas[el.i];
    var cuerpo = htmlPagina(p, el.i);
    var conCabeza = p.tipo === "texto" || p.tipo === "imagen" || (l.estilo === "romance" && p.tipo === "carta" && !p.portada);
    var clase = "pg-" + (p.tipo || "texto") + (l.estilo ? " estilo-" + l.estilo : "");
    var zoom = ajusteDe(j, lado, clase, conCabeza, cuerpo);
    return {
      clase: clase,
      html: (l.estilo === "carta" && (p.tipo === "carta" || p.tipo === "propuesta") ? decoracionCarta(p.flores) : "") +
        (conCabeza ? cabeza(j, lado) : "") + '<div class="pg-cuerpo"' + (zoom < 1 ? ' style="zoom:' + zoom + '"' : "") + ">" + cuerpo + "</div>" + folio(j, lado)
    };
  }

  /* Reduce el tamaño del contenido hasta que quepa en la página sin
     barra de desplazamiento (como en la carta original de «Una pequeña pregunta»).
     El resultado se guarda para que la hoja que gira y la página fija
     se vean exactamente iguales. */
  var AJUSTES = {};
  function ajusteDe(j, lado, clase, conCabeza, cuerpo) {
    var m = Lector.motor;
    if (!m || !m.pw) return 1;
    var clave = Lector.libro.id + "|" + j + "|" + m.pw + "x" + m.ph + "|" + m.modo;
    if (AJUSTES[clave]) return AJUSTES[clave];
    var med = m.raiz.querySelector(".l3-medidor");
    if (!med) {
      med = document.createElement("div");
      med.className = "l3-medidor";
      med.setAttribute("aria-hidden", "true");
      m.raiz.appendChild(med);
    }
    med.innerHTML = '<div class="l3-papel lado-' + lado + " " + clase + '"><div class="l3-hoja">' +
      (conCabeza ? '<header class="pg-cabeza">·</header>' : "") + '<div class="pg-cuerpo">' + cuerpo + '</div><footer class="pg-folio"></footer></div></div>';
    var hoja = med.querySelector(".l3-hoja"), c = med.querySelector(".pg-cuerpo");
    var z = 1;
    while (hoja.scrollHeight > hoja.clientHeight + 1 && z > 0.7) {
      z = Math.round((z - 0.03) * 100) / 100;
      c.style.zoom = z;
    }
    med.innerHTML = "";
    AJUSTES[clave] = z;
    return z;
  }

  function htmlPortadilla(l) {
    var guardada = Progreso.pagina(l.id);
    var reanudar = typeof guardada === "number" && guardada >= 0 && guardada < l.paginas.length
      ? '<button class="boton boton-suave" type="button" data-accion="reanudar">Continuar en la página guardada</button>'
      : "";
    return (
      '<div class="portadilla">' +
        '<span class="portadilla-motivo' + ((l.portada || {}).adorno ? " con-adorno" : "") + '">' +
          ((l.portada || {}).adorno && ORN[l.portada.adorno] ? '<span class="tapa-adorno">' + ORN[l.portada.adorno] + "</span>" : "") +
          (ORN[(l.portada || {}).motivo] || ORN.mariposa) + "</span>" +
        '<span class="antetitulo">Libro ' + esc(l.numero) + "</span>" +
        "<h1>" + esc(l.titulo) + "</h1>" +
        (l.estilo === "romance" ? '<div class="separador-corazon">' + ORN.corazon + "</div>" : '<div class="divisor-svg">' + ORN.divisor + "</div>") +
        (l.dedicatoria ? '<p class="dedicatoria">' + esc(l.dedicatoria) + "</p>" : "") +
        '<div class="acciones">' +
          '<button class="boton" type="button" data-accion="comenzar">Comenzar a leer ' + ORN.flecha + "</button>" +
          reanudar +
        "</div>" +
        '<p class="portadilla-pista">Pasa las páginas con las flechas, tocando el borde o arrastrando la esquina.</p>' +
      "</div>"
    );
  }

  /* **negrita** y *cursiva* escritas dentro del texto (como en el original) */
  function formato(h) {
    return h.replace(/\*\*(.+?)\*\*/g, '<strong class="negrita">$1</strong>')
            .replace(/\*(.+?)\*/g, '<em class="cursiva">$1</em>');
  }

  function resaltar(t, frases) {
    var h = formato(esc(t));
    (frases || []).forEach(function (f) {
      var e = esc(f);
      if (e && h.indexOf(e) >= 0) h = h.replace(e, '<em class="resalte">' + e + "</em>");
    });
    return h;
  }

  function htmlPagina(p) {
    switch (p.tipo) {
      case "capitulo":
        return '<div class="pag-capitulo">' +
          (p.ilustracion && ORN[p.ilustracion]
            ? '<span class="cap-ilus">' + ORN[p.ilustracion] + "</span>"
            : '<span class="cap-motivo">' + ORN.mariposa + "</span>") +
          '<span class="antetitulo">' + esc(p.numero || "") + "</span>" +
          "<h2>" + esc(p.titulo || "") + "</h2>" +
          '<div class="separador-corazon">' + ORN.corazon + "</div>" +
          (p.epigrafe ? '<p class="epigrafe">' + esc(p.epigrafe) + "</p>" : "") +
          "</div>";
      case "cita":
        return '<div class="pag-cita"><blockquote><p>' + esc(p.texto) + "</p>" +
          (p.autor ? "<cite>" + esc(p.autor) + "</cite>" : "") + "</blockquote></div>";
      case "imagen":
        return '<div class="pag-imagen">' + figura(p) + "</div>";
      case "destacada":
        return '<div class="pag-destacada' + (p.tamano === "grande" ? " grande" : "") + '">' +
          (p.ilustracion && ORN[p.ilustracion] ? '<span class="dest-ilus">' + ORN[p.ilustracion] + "</span>" : "") +
          "<p>" + resaltar(p.texto, p.resaltar) + "</p>" +
          '<span class="dest-corazon" aria-hidden="true">' + ORN.corazon + "</span>" +
          "</div>";
      case "climax":
        return '<div class="pag-climax">' +
          '<span class="climax-ilus">' + (ORN[p.ilustracion] || ORN.ramoCorazon) + "</span>" +
          "<p>" + resaltar(p.texto) + "</p>" +
          "</div>";
      case "pregunta":
        return htmlPregunta(p);
      case "carta":
        return htmlCarta(p);
      case "propuesta":
        return htmlPropuesta(p);
      default:
        return '<div class="pag-texto">' +
          (p.titulo ? "<h2>" + esc(p.titulo) + "</h2>" : "") +
          (p.titulo ? '<span class="separador">' + ORN.divisor + "</span>" : "") +
          (p.parrafos || []).map(function (t, i) {
            var capitular = i === 0 && p.capitular !== false && /^[A-Za-zÀ-ÿ]/.test(t);
            return "<p" + (capitular ? ' class="capitular"' : "") + ">" + resaltar(t, p.resaltar) + "</p>";
          }).join("") +
          (p.imagen ? figura(p.imagen) : "") +
          (p.adorno && ORN[p.adorno] ? '<span class="pag-adorno adorno-' + esc(p.adorno) + '" aria-hidden="true">' + ORN[p.adorno] + "</span>" : "") +
          "</div>";
    }
  }

  /* ---- «Una pequeña pregunta» (libro 3): páginas de carta con hojas y gerberas ---- */
  var GERBERA = {
    rosa: ["#f5a3c7", "#fcc8dc"], amarilla: ["#ffe08a", "#fff0b8"],
    naranja: ["#ffb394", "#ffd2bd"], fucsia: ["#ee7aa6", "#f8a9c6"]
  };
  function gerbera(color) {
    var c = GERBERA[color] || GERBERA.rosa, p = "";
    for (var i = 0; i < 24; i++) p += '<ellipse cx="50" cy="20" rx="5" ry="17" fill="' + (i % 2 ? c[1] : c[0]) + '" transform="rotate(' + i * 15 + ' 50 50)"/>';
    return '<svg viewBox="0 0 100 100" class="gerbera">' + p + '<circle cx="50" cy="50" r="11" fill="#7a3b5a"/><circle cx="50" cy="50" r="6" fill="#f2c14e"/></svg>';
  }
  var HOJA_CARTA = '<svg viewBox="0 0 120 170" class="hoja-svg" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M8 170C10 115 30 60 96 8"/><path d="M38 104C18 94 8 72 10 48c30 4 44 28 28 56z"/><path d="M62 64C46 52 42 30 50 10c24 10 30 36 12 54z"/><path d="M26 138c-14-6-20-20-18-34 20 2 28 18 18 34z"/></svg>';
  var CORAZON = ORN.corazon; // separador original de «Una pequeña pregunta» (ver ornamentos.js)

  function decoracionCarta(flores) {
    // retraso negativo según el reloj: la hoja que gira y la página fija se mecen a la vez
    var fase = -(Date.now() % 5000);
    return '<span class="carta-hoja carta-hoja-a" aria-hidden="true">' + HOJA_CARTA + "</span>" +
      '<span class="carta-hoja carta-hoja-b" aria-hidden="true">' + HOJA_CARTA + "</span>" +
      (flores || []).map(function (c, i) {
        return '<div class="carta-flor f' + i + '" aria-hidden="true" style="animation-delay:' + (fase - [0, 1500, 3000, 2000][i % 4]) + 'ms">' + gerbera(c) + "</div>";
      }).join("");
  }

  /* Tiempo transcurrido desde libro.tiempoDesde (lógica original de «Una pequeña pregunta») */
  function fraseTiempo(inicio, hoy) {
    hoy = hoy || new Date();
    var ini = new Date(inicio.anio, inicio.mes - 1, inicio.dia);
    var fin = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
    var DIA = 864e5, extra = inicio.extra || 0;
    var dias = Math.round((fin - ini) / DIA) + extra;
    var meses = (fin.getFullYear() - ini.getFullYear()) * 12 + fin.getMonth() - ini.getMonth();
    var ancla = new Date(ini.getFullYear(), ini.getMonth() + meses, ini.getDate());
    if (ancla > fin) { meses--; ancla = new Date(ini.getFullYear(), ini.getMonth() + meses, ini.getDate()); }
    var resto = Math.round((fin - ancla) / DIA) + extra;
    var partes = [];
    if (meses > 0) partes.push(meses + " " + (meses === 1 ? "mes" : "meses"));
    if (resto > 0 || !partes.length) partes.push(resto + " " + (resto === 1 ? "día" : "días"));
    return "han pasado " + dias + " " + (dias === 1 ? "día" : "días") + (meses > 0 ? "; es decir, " + partes.join(" y ") : "");
  }

  function textoCarta(t) {
    var h = esc(t);
    if (h.indexOf("{{tiempo}}") >= 0) {
      var ini = Lector.libro.tiempoDesde;
      h = h.replace("{{tiempo}}", ini ? esc(fraseTiempo(ini)) : "");
    }
    return h;
  }

  // con el estilo del libro 1, el primer párrafo lleva letra capital (si empieza por letra)
  function parrafoCarta(p) {
    return function (t, i) {
      var cap = i === 0 && !p.portada && p.tipo === "carta" && Lector.libro.estilo === "romance" && /^[A-Za-zÀ-ÿ]/.test(t);
      return "<p" + (cap ? ' class="capitular"' : "") + ">" + textoCarta(t) + "</p>";
    };
  }

  function htmlCarta(p) {
    return '<div class="carta-pagina">' +
      '<div class="carta-texto' + (p.portada ? " carta-portada" : "") + '">' +
        (p.parrafos || []).map(parrafoCarta(p)).join("") +
      "</div></div>";
  }

  function htmlPropuesta(p) {
    var previa = Progreso.respuesta(Lector.libro.id, p.id);
    var respondida = Lector.respondidas[p.id] || (previa && previa.respuesta === p.si);
    return '<div class="carta-pagina" data-propuesta="' + esc(p.id) + '">' +
      '<div class="carta-texto">' +
        (p.parrafos || []).map(parrafoCarta(p)).join("") +
        '<h2 class="carta-pregunta">' + esc(p.pregunta) + "</h2>" +
        '<div class="carta-botones">' + (respondida
          ? '<p class="carta-gracias">' + esc(p.gracias) + "</p>"
          : '<button type="button" class="carta-si" data-si>' + esc(p.si) + '</button><button type="button" class="carta-no" data-no>' + esc(p.no) + "</button>") +
        "</div>" +
        '<p class="estado-envio" aria-live="polite"></p>' +
        CORAZON + '<p class="carta-firma">' + esc(p.firma) + "</p>" +
      "</div></div>";
  }

  function lluvia(cantidad) {
    if (REDUCIR) return;
    var caja = document.createElement("div");
    caja.className = "lluvia";
    caja.setAttribute("aria-hidden", "true");
    var emojis = ["🌼", "🌸", "💛", "🌷", "✨"];
    for (var i = 0; i < (cantidad || 50); i++) {
      var e = document.createElement("span");
      e.textContent = emojis[i % emojis.length];
      e.style.left = Math.random() * 100 + "vw";
      e.style.animationDuration = 3 + Math.random() * 4 + "s";
      e.style.animationDelay = Math.random() * 2 + "s";
      e.style.fontSize = 18 + Math.random() * 22 + "px";
      caja.appendChild(e);
    }
    document.body.appendChild(caja);
    setTimeout(function () { caja.remove(); }, 9500);
  }

  /* «Sí» en la propuesta → EVENTO 1 (respuesta a pregunta especial) */
  function aceptarPropuesta(p, cont) {
    var libro = Lector.libro;
    Lector.seleccion[p.id] = p.si;
    Lector.respondidas[p.id] = true;
    Progreso.respuesta(libro.id, p.id, { respuesta: p.si, fecha: new Date().toISOString(), enviada: false });
    // actualizar la página guardada en caché para que conserve el agradecimiento al girar
    $(".carta-botones", cont).innerHTML = '<p class="carta-gracias">' + esc(p.gracias) + "</p>";
    lluvia(50);
    actualizarControles();
    var estado = $(".estado-envio", cont);
    if (!NOTI.estaConfigurado("respuesta")) {
      estado.className = "estado-envio aviso-config";
      estado.innerHTML = "Respuesta guardada. El aviso por correo aún necesita configuración (EmailJS).";
      return;
    }
    function enviar() {
      estado.className = "estado-envio enviando";
      estado.innerHTML = '<span class="puntos-carga"><i></i><i></i><i></i></span>';
      NOTI.enviarRespuesta({ libro: "Libro " + libro.numero + " · " + libro.titulo, pregunta: p.pregunta, respuesta: p.si }).then(function (r) {
        Progreso.respuesta(libro.id, p.id, { respuesta: p.si, fecha: new Date().toISOString(), enviada: r.ok });
        if (r.ok) { estado.className = "estado-envio ok"; estado.textContent = ""; }
        else {
          estado.className = "estado-envio error";
          estado.innerHTML = "No se pudo enviar el aviso (" + esc(motivoTexto(r)) + "). " + '<button type="button" class="enlace">Reintentar</button>';
          estado.querySelector("button").addEventListener("click", function (e) { e.stopPropagation(); enviar(); });
        }
      });
    }
    enviar();
  }

  function figura(img) {
    return '<figure><img src="' + esc(img.src) + '" alt="' + esc(img.alt || "") + '" loading="lazy" draggable="false">' +
      (img.pie ? "<figcaption>" + esc(img.pie) + "</figcaption>" : "") + "</figure>";
  }

  function htmlPregunta(p) {
    var previa = Progreso.respuesta(Lector.libro.id, p.id);
    var actual = Lector.seleccion[p.id] || (previa && previa.respuesta);
    return '<div class="pag-pregunta" data-pregunta="' + esc(p.id) + '">' +
      '<span class="cap-motivo">' + ORN.flor + "</span>" +
      '<span class="antetitulo">Una pregunta</span>' +
      "<h2>" + esc(p.pregunta) + "</h2>" +
      (p.ayuda ? '<p class="ayuda">' + esc(p.ayuda) + "</p>" : "") +
      '<div class="opciones" role="radiogroup" aria-label="' + esc(p.pregunta) + '">' +
        (p.opciones || []).map(function (o, i) {
          var sel = actual === o.texto;
          return '<button type="button" role="radio" class="opcion' + (sel ? " elegida" : "") + '" aria-checked="' + (sel ? "true" : "false") +
            '" data-opcion="' + i + '"><span class="opcion-marca"></span><span>' + esc(o.texto) + "</span></button>";
        }).join("") +
      "</div>" +
      '<p class="estado-envio" aria-live="polite"></p>' +
      "</div>";
  }

  function htmlFinal(l) {
    var siguiente = LIBROS.filter(function (x) {
      return x.desbloqueaCon === l.id && x.estado === "bloqueado" && x.paginas && x.paginas.length;
    })[0];
    var f = l.final || {};
    return '<div class="pag-final">' +
      '<div class="final-mariposas" aria-hidden="true">' +
        "<span>" + ORN.mariposa + "</span><span>" + ORN.mariposa + "</span><span>" + ORN.mariposa + "</span>" +
      "</div>" +
      (l.estilo === "romance" ? '<span class="final-ilus" aria-hidden="true">' + ORN.ramoCorazon + "</span>" : "") +
      '<span class="antetitulo">Has terminado el libro ' + esc(l.numero) + "</span>" +
      "<h1>" + esc(f.titulo || "Fin") + "</h1>" +
      '<div class="separador-corazon">' + ORN.corazon + "</div>" +
      (f.mensaje ? '<p class="final-mensaje">' + esc(f.mensaje) + "</p>" : "") +
      (siguiente ? '<p class="final-desbloqueo">' + ORN.llave + "<span>Se ha abierto un libro nuevo: <strong>«" + esc(siguiente.titulo) + "»</strong></span></p>" : "") +
      '<div class="acciones">' +
        '<button class="boton" type="button" data-accion="biblioteca">Volver a la biblioteca</button>' +
        '<button class="boton boton-suave" type="button" data-accion="escribir">' + ORN.sobre + " Escribir un mensaje</button>" +
        '<button class="boton boton-texto" type="button" data-accion="releer">Leer de nuevo</button>' +
      "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------
     4. Lector: navegación, progreso y preguntas
     --------------------------------------------------------- */
  function visiblesJ(pos, modo) {
    var m = modo || Lector.motor.modo;
    var v = m === "doble" ? [2 * pos - 1, 2 * pos] : [pos];
    return v.filter(function (j) { return j >= 0 && j < Lector.seq.length; });
  }

  function preguntaVisible() {
    var js = visiblesJ(Lector.motor.pos);
    for (var k = 0; k < js.length; k++) {
      var p = paginaDe(js[k]);
      if (esInteractiva(p)) return p;
    }
    return null;
  }

  function preguntaPendiente() {
    var p = preguntaVisible();
    if (!p || p.obligatoria === false) return null;
    return Lector.respondidas[p.id] ? null : p;
  }

  function crearMotor() {
    Lector.motor = new window.Libro3D($("#libro3d"), {
      reservaAlto: function () { return window.innerWidth < 600 ? 196 : 236; },
      total: function () { return Lector.seq.length; },
      pagina: htmlDePagina,
      tapa: function () { return '<div style="' + estiloColores(Lector.libro) + 'height:100%">' + frenteTapa(Lector.libro) + "</div>"; },
      alMontar: enlazarPagina,
      puede: function (dir) { return dir < 0 || !preguntaPendiente(); },
      pedirPaso: function (dir) { if (dir > 0) avanzar(); else Lector.motor.pasar(-1); },
      alCambiar: alCambiarPagina,
      cambioModo: function (modo, pos, anterior) {
        var js = visiblesJ(pos, anterior);
        var principal = null;
        js.forEach(function (j) { if (!principal && Lector.seq[j].tipo === "pagina") principal = Lector.seq[j]; });
        if (!principal) principal = Lector.seq[js[js.length - 1]] || Lector.seq[0];
        Lector.seq = construirSecuencia(Lector.libro, modo);
        var j = indiceEnSecuencia(principal);
        setTimeout(actualizarControles, 0);
        return modo === "doble" ? Math.floor((j + 1) / 2) : j;
      }
    });
  }

  function prepararLector(libro, cerrado) {
    Lector.libro = libro;
    Lector.seleccion = {};
    Lector.respondidas = {};
    (libro.paginas || []).forEach(function (p) {
      var r = esInteractiva(p) && Progreso.respuesta(libro.id, p.id);
      if (r) { Lector.seleccion[p.id] = r.respuesta; if (r.enviada || p.notificar === false || p.tipo === "propuesta") Lector.respondidas[p.id] = true; }
    });
    $("#lector-titulo").textContent = "Libro " + libro.numero + " · " + libro.titulo;
    $("#vista-lector").style.cssText = estiloColores(libro);
    if (!Lector.motor) crearMotor();
    Lector.seq = construirSecuencia(libro, Lector.motor.modo);
    Lector.motor.cargar(0, cerrado);
    actualizarControles();
  }

  function alCambiarPagina(pos) {
    var js = visiblesJ(pos);
    var ultimo = js[js.length - 1];
    var libro = Lector.libro;
    // guardar la página de contenido visible
    var contenido = null;
    js.forEach(function (j) { var el = Lector.seq[j]; if (el.tipo === "pagina" && contenido === null) contenido = el.i; });
    if (contenido !== null) Progreso.pagina(libro.id, contenido);
    // ¿se ha llegado al final?
    if (Lector.seq[ultimo] && Lector.seq[ultimo].tipo === "final" && !Progreso.datos.completados[libro.id]) {
      Progreso.completar(libro.id);
      Lector.recienCompletado = libro.id;
      celebrar();
    }
    actualizarControles();
  }

  function actualizarControles() {
    if (!Lector.motor || !Lector.libro) return;
    var m = Lector.motor, pos = m.pos, js = visiblesJ(pos);
    var n = Lector.seq.length, ultimo = js[js.length - 1];
    var pct = n > 1 ? (ultimo / (n - 1)) * 100 : 0;
    $("#lector-progreso").style.setProperty("--p", pct + "%");
    $("#lector-progreso").setAttribute("aria-valuenow", Math.round(pct));

    var nums = js.filter(function (j) { return j > 0; });
    var texto;
    if (!nums.length) texto = "Portada";
    else if (nums.length === 1) texto = "Página " + nums[0] + " de " + (n - 1);
    else texto = "Páginas " + nums[0] + "–" + nums[1] + " de " + (n - 1);
    $("#lector-contador").textContent = texto;
    $("#lector-capitulo").textContent = capituloDe(ultimo);

    $("#btn-anterior").disabled = pos <= 0;
    var sig = $("#btn-siguiente");
    var p = preguntaVisible();
    var alFinal = pos >= m.posMax();
    sig.disabled = alFinal || (!!p && p.obligatoria !== false && !Lector.respondidas[p.id] && !Lector.seleccion[p.id]);
    var etiqueta = "Siguiente";
    if (p && p.tipo === "propuesta") sig.disabled = alFinal || (!Lector.respondidas[p.id] && p.obligatoria !== false);
    else if (p && !Lector.respondidas[p.id] && p.notificar !== false) etiqueta = "Responder";
    else if (pos === m.posMax() - 1) etiqueta = "Terminar";
    sig.querySelector(".texto").textContent = etiqueta;
  }

  function avanzar() {
    var m = Lector.motor;
    if (!m || m.animando || m.cerrado) return;
    var p = preguntaVisible();
    if (p && p.tipo === "propuesta") {
      if (Lector.respondidas[p.id] || p.obligatoria === false) m.pasar(1);
      return;
    }
    if (p && !Lector.respondidas[p.id]) { responderYAvanzar(p); return; }
    m.pasar(1);
  }

  /* Respuesta a pregunta especial → EVENTO 1 */
  function responderYAvanzar(p) {
    var libro = Lector.libro;
    var seleccion = Lector.seleccion[p.id];
    var hoja = Lector.motor.raiz.querySelector('.l3-pag [data-pregunta="' + p.id + '"]');
    var estado = hoja ? hoja.querySelector(".estado-envio") : null;
    var boton = $("#btn-siguiente");
    function mostrar(clase, html) { if (estado) { estado.className = "estado-envio " + clase; estado.innerHTML = html; } }

    if (!seleccion) {
      if (p.obligatoria === false) { Lector.respondidas[p.id] = true; Lector.motor.pasar(1); }
      return;
    }
    var previa = Progreso.respuesta(libro.id, p.id);
    var opcion = (p.opciones || []).filter(function (o) { return o.texto === seleccion; })[0] || {};
    var debeNotificar = p.notificar !== false && opcion.notificar !== false;
    var yaEnviada = previa && previa.respuesta === seleccion && previa.enviada;

    if (!debeNotificar || yaEnviada) {
      Progreso.respuesta(libro.id, p.id, { respuesta: seleccion, fecha: new Date().toISOString(), enviada: !!yaEnviada });
      Lector.respondidas[p.id] = true;
      Lector.motor.pasar(1);
      return;
    }

    if (!NOTI.estaConfigurado("respuesta")) {
      Progreso.respuesta(libro.id, p.id, { respuesta: seleccion, fecha: new Date().toISOString(), enviada: false });
      if (p.__avisadoUnaVez) { Lector.respondidas[p.id] = true; actualizarControles(); Lector.motor.pasar(1); return; }
      p.__avisadoUnaVez = true;
      mostrar("aviso-config", "Respuesta guardada en este dispositivo. <strong>El aviso por correo aún necesita configuración</strong> (EmailJS), así que no se ha enviado ningún correo.");
      boton.querySelector(".texto").textContent = "Continuar";
      return;
    }

    boton.disabled = true;
    mostrar("enviando", '<span class="puntos-carga"><i></i><i></i><i></i></span> Enviando tu respuesta…');
    NOTI.enviarRespuesta({ libro: "Libro " + libro.numero + " · " + libro.titulo, pregunta: p.pregunta, respuesta: seleccion })
      .then(function (r) {
        Progreso.respuesta(libro.id, p.id, { respuesta: seleccion, fecha: new Date().toISOString(), enviada: r.ok });
        if (r.ok) {
          Lector.respondidas[p.id] = true;
          mostrar("ok", "Respuesta enviada. Gracias.");
          esperar(900).then(function () { actualizarControles(); Lector.motor.pasar(1); });
        } else {
          mostrar("error", "No se pudo enviar el aviso (" + esc(motivoTexto(r)) + "). Tu respuesta queda guardada aquí. " +
            '<button type="button" class="enlace" data-accion="reintentar">Reintentar</button> · ' +
            '<button type="button" class="enlace" data-accion="seguir">Continuar igualmente</button>');
          if (estado) enlazarAcciones(estado);
          boton.disabled = false;
          boton.querySelector(".texto").textContent = "Reintentar";
        }
      });
  }

  function motivoTexto(r) {
    if (r.motivo === "red") return "sin conexión";
    if (r.motivo === "limite") return "espera " + r.segundos + " s";
    if (r.motivo === "automatizado") return "navegador automatizado";
    if (r.motivo === "sin-configurar") return "falta configurar EmailJS";
    return "el servicio respondió con un error" + (r.estado ? " " + r.estado : "");
  }

  function enlazarAcciones(ctx) {
    $$("[data-accion]", ctx).forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        var a = b.getAttribute("data-accion");
        var m = Lector.motor;
        if (a === "comenzar") m.pasar(1);
        else if (a === "reanudar") {
          var i = Progreso.pagina(Lector.libro.id);
          var j = indiceEnSecuencia({ tipo: "pagina", i: i });
          m.irA(m.posDePagina(j));
        }
        else if (a === "biblioteca") volverABiblioteca();
        else if (a === "escribir") abrirCarta();
        else if (a === "releer") m.irA(0);
        else if (a === "reintentar") avanzar();
        else if (a === "seguir") {
          var p = preguntaVisible();
          if (p) Lector.respondidas[p.id] = true;
          m.pasar(1);
        }
      });
    });
  }

  function enlazarPagina(papel) {
    enlazarAcciones(papel);
    var prop = $("[data-propuesta]", papel);
    if (prop) {
      var id = prop.getAttribute("data-propuesta");
      var pp = (Lector.libro.paginas || []).filter(function (x) { return x.id === id; })[0];
      var si = $("[data-si]", prop), no = $("[data-no]", prop);
      if (si) si.addEventListener("click", function (e) { e.stopPropagation(); aceptarPropuesta(pp, prop); });
      if (no) {
        // como en el original: el «No» se escapa
        ["mouseenter", "touchstart"].forEach(function (ev) {
          no.addEventListener(ev, function (e) {
            if (e.type === "touchstart") e.preventDefault();
            var x = (Math.random() - 0.5) * 200, y = (Math.random() - 0.5) * 120;
            no.style.transform = "translate(" + x + "px, " + y + "px) rotate(" + x / 12 + "deg)";
          }, { passive: false });
        });
        no.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); });
      }
    }
    $$(".opcion", papel).forEach(function (o) {
      o.addEventListener("click", function (e) {
        e.stopPropagation();
        var cont = o.closest("[data-pregunta]");
        var id = cont.getAttribute("data-pregunta");
        var p = (Lector.libro.paginas || []).filter(function (x) { return x.id === id; })[0];
        $$(".opcion", cont).forEach(function (x) { x.classList.remove("elegida"); x.setAttribute("aria-checked", "false"); });
        o.classList.add("elegida");
        o.setAttribute("aria-checked", "true");
        var texto = p.opciones[+o.getAttribute("data-opcion")].texto;
        if (Lector.seleccion[id] !== texto) {
          Lector.seleccion[id] = texto;
          var previa = Progreso.respuesta(Lector.libro.id, id);
          if (!(previa && previa.respuesta === texto && previa.enviada)) delete Lector.respondidas[id];
        }
        p.__avisadoUnaVez = false;
        var est = $(".estado-envio", cont);
        est.textContent = ""; est.className = "estado-envio";
        actualizarControles();
      });
    });
  }

  /* Celebración al terminar un libro */
  function celebrar() {
    if (REDUCIR) return;
    var capa = document.createElement("div");
    capa.className = "celebracion";
    document.body.appendChild(capa);
    var colores = ["#f3c6d6", "#e2d3f6", "#e9d4a6", "#ffffff", "#d9a0b6"];
    for (var i = 0; i < 34; i++) {
      var d = document.createElement("span");
      d.className = i % 3 === 0 ? "chispa" : "petalo";
      d.style.background = colores[i % colores.length];
      capa.appendChild(d);
      var ang = Math.random() * Math.PI * 2, dist = 120 + Math.random() * 260;
      d.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { transform: "translate(calc(-50% + " + Math.cos(ang) * dist + "px), calc(-50% + " + (Math.sin(ang) * dist * 0.7 + 140) + "px)) scale(1) rotate(" + (Math.random() * 540 - 270) + "deg)", opacity: 0 }
      ], { duration: 2200 + Math.random() * 1400, easing: "cubic-bezier(.15,.7,.3,1)", delay: Math.random() * 300, fill: "forwards" });
    }
    for (var k = 0; k < 3; k++) {
      var b = document.createElement("span");
      b.className = "mariposa-libre";
      b.innerHTML = ORN.mariposa;
      capa.appendChild(b);
      var dx = (k - 1) * 220 + (Math.random() * 60 - 30);
      b.animate([
        { transform: "translate(-50%,-50%) scale(.4)", opacity: 0 },
        { opacity: 1, offset: 0.2 },
        { transform: "translate(calc(-50% + " + dx * 0.4 + "px), calc(-50% - 160px)) scale(.9) rotate(" + (k - 1) * 12 + "deg)", offset: 0.55 },
        { transform: "translate(calc(-50% + " + dx + "px), calc(-50% - 420px)) scale(.7) rotate(" + (k - 1) * -8 + "deg)", opacity: 0 }
      ], { duration: 3600, easing: "ease-in-out", delay: 200 + k * 180, fill: "forwards" });
    }
    setTimeout(function () { capa.remove(); }, 4600);
  }

  /* ---------------------------------------------------------
     Apertura y cierre del libro
     --------------------------------------------------------- */
  function abrirLibro(libro, origen) {
    if (Lector.ocupado) return;
    Lector.ocupado = true;
    var vista = $("#vista-lector");
    prepararLector(libro, true);

    if (REDUCIR || !origen) {
      mostrarVista("vista-lector").then(function () { return Lector.motor.abrir(); })
        .then(function () { Lector.ocupado = false; actualizarControles(); });
      return;
    }

    // Mostrar el lector invisible para medir dónde quedará la tapa
    vista.hidden = false;
    vista.classList.add("midiendo");
    Lector.motor._medir(true);
    var destino = Lector.motor.rectTapa();
    var r = origen.getBoundingClientRect();

    var vuela = document.createElement("div");
    vuela.className = "libro-volando";
    vuela.style.left = r.left + "px";
    vuela.style.top = r.top + "px";
    vuela.style.width = r.width + "px";
    vuela.style.height = r.height + "px";
    var copia = origen.cloneNode(true);
    vuela.appendChild(copia);
    document.body.appendChild(vuela);
    document.body.classList.add("abriendo-libro");

    var sx = destino.width / r.width, sy = destino.height / r.height;
    var dx = destino.left - r.left, dy = destino.top - r.top;
    var curva = "cubic-bezier(.45,.05,.2,1)";
    copia.animate([{ transform: getComputedStyle(origen).transform === "none" ? "none" : getComputedStyle(origen).transform }, { transform: "rotateY(0deg) rotateX(0deg)" }],
      { duration: 900, easing: curva, fill: "forwards" });
    vuela.animate([
      { transform: "translate(0,0) scale(1,1)" },
      { transform: "translate(" + dx * 0.5 + "px," + (dy * 0.5 - 30) + "px) scale(" + (1 + (sx - 1) * 0.5) + "," + (1 + (sy - 1) * 0.5) + ")", offset: 0.5 },
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")" }
    ], { duration: 900, easing: curva, fill: "forwards" }).finished.then(function () {
      // cambio instantáneo de vista: el libro del lector ocupa el mismo lugar
      var bib = $("#vista-biblioteca");
      bib.classList.remove("activa"); bib.hidden = true;
      vista.classList.remove("midiendo");
      vista.classList.add("activa", "sin-transicion");
      vistaActual = vista;
      vuela.remove();
      document.body.classList.remove("abriendo-libro");
      requestAnimationFrame(function () { vista.classList.remove("sin-transicion"); });
      return esperar(80).then(function () { return Lector.motor.abrir(); });
    }).then(function () {
      Lector.ocupado = false;
      actualizarControles();
    });
  }

  function volverABiblioteca() {
    if (Lector.ocupado || !Lector.motor || Lector.motor.animando) return;
    Lector.ocupado = true;
    var cerrar = Lector.motor.cerrado ? Promise.resolve() : Lector.motor.cerrar();
    cerrar.then(function () { return esperar(150); }).then(function () {
      renderBiblioteca();
      return mostrarVista("vista-biblioteca");
    }).then(function () { Lector.ocupado = false; });
  }

  function iniciarLector() {
    $("#btn-volver").addEventListener("click", volverABiblioteca);
    $("#btn-anterior").addEventListener("click", function () { Lector.motor.pasar(-1); });
    $("#btn-siguiente").addEventListener("click", avanzar);
    $("#btn-volver").innerHTML = '<span class="flecha-atras">' + ORN.flecha + "</span><span>Biblioteca</span>";
    $("#btn-anterior").innerHTML = '<span class="flecha-atras">' + ORN.flecha + '</span><span class="texto">Anterior</span>';
    $("#btn-siguiente").innerHTML = '<span class="texto">Siguiente</span>' + ORN.flecha;

    document.addEventListener("keydown", function (e) {
      if (vistaActual !== $("#vista-lector") || $("#carta").open) return;
      if (e.target.closest && e.target.closest("input,textarea")) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); avanzar(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); Lector.motor.pasar(-1); }
      else if (e.key === "Escape") volverABiblioteca();
    });
  }

  /* ---------------------------------------------------------
     5. Carta: mensaje personal → EVENTO 2
     --------------------------------------------------------- */
  var captchaId = null, captchaCargado = false, abiertaEn = 0, recienEnviado = false;

  function cargarCaptcha() {
    var key = CONFIG.emailjs.recaptchaSiteKey;
    if (!key || captchaCargado) return;
    captchaCargado = true;
    window.__bibliotecaCaptcha = function () {
      captchaId = window.grecaptcha.render("captcha", { sitekey: key, theme: "light" });
    };
    var s = document.createElement("script");
    s.src = "https://www.google.com/recaptcha/api.js?onload=__bibliotecaCaptcha&render=explicit&hl=es";
    s.async = true; s.defer = true;
    document.head.appendChild(s);
  }

  var contextoCarta = null;
  function abrirCarta(contexto) {
    var dlg = $("#carta");
    contextoCarta = typeof contexto === "string" ? contexto : null;
    $("#carta-intro").textContent = contextoCarta || "Escribe lo que quieras. Llegará directamente a mi correo.";
    var configurado = NOTI.estaConfigurado("mensaje");
    $("#carta-config").hidden = configurado;
    $("#carta-enviar").disabled = !configurado;
    $("#carta-estado").textContent = "";
    $("#carta-estado").className = "carta-estado";
    $("#captcha").hidden = !CONFIG.emailjs.recaptchaSiteKey;
    if (configurado) cargarCaptcha();
    abiertaEn = Date.now();
    recienEnviado = false;
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    setTimeout(function () { $("#carta-texto").focus(); }, 60);
  }

  function cerrarCarta() {
    var dlg = $("#carta");
    dlg.classList.add("cerrando");
    esperar(260).then(function () {
      dlg.classList.remove("cerrando");
      if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
    });
  }

  function iniciarCarta() {
    var max = CONFIG.emailjs.limites.longitudMaximaMensaje || 2000;
    var texto = $("#carta-texto");
    texto.maxLength = max;
    $("#carta-sello").innerHTML = ORN.mariposa;
    $("#carta-cerrar").innerHTML = ORN.cerrar;
    $$(".btn-carta").forEach(function (b) {
      b.insertAdjacentHTML("afterbegin", ORN.sobre);
      b.addEventListener("click", function () { abrirCarta(); });
    });
    $("#nota-responder").addEventListener("click", function () { abrirCarta((CONFIG.biblioteca.nota || {}).pregunta); });
    $("#nota-sello").innerHTML = ORN.mariposa;
    $(".nota-separador").innerHTML = ORN.corazon;
    $("#carta-cerrar").addEventListener("click", cerrarCarta);
    $("#carta").addEventListener("click", function (e) { if (e.target === this) cerrarCarta(); });
    $("#carta").addEventListener("cancel", function (e) { e.preventDefault(); cerrarCarta(); });

    function contar() { $("#carta-contador").textContent = texto.value.length + " / " + max; }
    texto.addEventListener("input", contar);
    texto.addEventListener("input", function () {
      if (!recienEnviado) return;
      recienEnviado = false;
      $("#carta-enviar").disabled = !NOTI.estaConfigurado("mensaje");
      $("#carta-estado").textContent = "";
      $("#carta-estado").className = "carta-estado";
    });
    contar();

    $("#form-carta").addEventListener("submit", function (e) {
      e.preventDefault();
      var estado = $("#carta-estado");
      var boton = $("#carta-enviar");
      var mensaje = texto.value.trim();
      var firma = $("#carta-firma").value.trim().slice(0, 80);

      function mostrar(clase, html) { estado.className = "carta-estado " + clase; estado.innerHTML = html; }

      if (!NOTI.estaConfigurado("mensaje")) {
        mostrar("error", "El envío aún necesita configuración. No se ha enviado nada.");
        return;
      }
      // Trampa anti‑bots: campo invisible que una persona nunca rellena
      if ($("#carta-web").value) { mostrar("error", "No se pudo enviar."); return; }
      if (Date.now() - abiertaEn < 3000) { mostrar("error", "Tómate un momento antes de enviarlo."); return; }
      if (mensaje.length < 2) {
        // justo después de un envío correcto se mantiene el aviso de éxito
        if (recienEnviado) return;
        mostrar("error", "Escribe algo antes de enviarlo."); texto.focus(); return;
      }

      var token = null;
      if (CONFIG.emailjs.recaptchaSiteKey) {
        token = window.grecaptcha && captchaId !== null ? window.grecaptcha.getResponse(captchaId) : "";
        if (!token) { mostrar("error", "Marca la casilla «No soy un robot» antes de enviar."); return; }
      }

      boton.disabled = true;
      boton.classList.add("enviando");
      mostrar("enviando", '<span class="puntos-carga"><i></i><i></i><i></i></span> Enviando tu mensaje…');

      NOTI.enviarMensaje({ mensaje: mensaje, firma: firma, captcha: token, pregunta: contextoCarta }).then(function (r) {
        boton.classList.remove("enviando");
        boton.disabled = false;
        if (window.grecaptcha && captchaId !== null) window.grecaptcha.reset(captchaId);
        if (r.ok) {
          texto.value = ""; contar();
          recienEnviado = true;
          boton.disabled = true;   // se vuelve a activar al escribir otro mensaje
          mostrar("ok", "Tu mensaje ha llegado. Gracias por escribir.");
          $("#carta").classList.add("enviada");
          esperar(1800).then(function () { $("#carta").classList.remove("enviada"); });
        } else if (r.motivo === "limite") {
          mostrar("error", "Has enviado un mensaje hace muy poco. Podrás enviar otro en " + r.segundos + " segundos.");
        } else {
          mostrar("error", "No se pudo enviar (" + esc(motivoTexto(r)) + "). Tu texto sigue aquí; inténtalo de nuevo en un momento.");
        }
      });
    });
  }

  /* ---------------------------------------------------------
     6. Partículas suaves de fondo
     --------------------------------------------------------- */
  function iniciarParticulas() {
    var canvas = $("#particulas");
    if (REDUCIR || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w, h, parts = [];
    var colores = ["255,214,232", "226,206,255", "246,226,180", "255,255,255"];

    function medir() {
      w = canvas.width = innerWidth * dpr;
      h = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      var n = Math.round(Math.min(34, (innerWidth * innerHeight) / 38000));
      parts = [];
      for (var i = 0; i < n; i++) parts.push(nueva(true));
    }
    function nueva(inicio) {
      return {
        x: Math.random() * w,
        y: inicio ? Math.random() * h : h + 10,
        r: (Math.random() * 1.6 + 0.6) * dpr,
        vy: (Math.random() * 0.18 + 0.06) * dpr,
        vx: (Math.random() - 0.5) * 0.1 * dpr,
        fase: Math.random() * Math.PI * 2,
        c: colores[Math.floor(Math.random() * colores.length)]
      };
    }
    var activo = true;
    document.addEventListener("visibilitychange", function () {
      activo = !document.hidden;
      if (activo) requestAnimationFrame(paso);
    });
    function paso(t) {
      if (!activo) return;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.vy;
        p.x += p.vx + Math.sin(t / 2400 + p.fase) * 0.12 * dpr;
        if (p.y < -10) parts[i] = p = nueva(false);
        var a = 0.35 + Math.sin(t / 900 + p.fase) * 0.3;
        var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, "rgba(" + p.c + "," + a + ")");
        g.addColorStop(1, "rgba(" + p.c + ",0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(paso);
    }
    addEventListener("resize", medir);
    medir();
    requestAnimationFrame(paso);
  }

  /* ---------------------------------------------------------
     Arranque
     --------------------------------------------------------- */
  function arrancar() {
    Progreso.cargar();
    $("#carga-mariposa").innerHTML = ORN.mariposa;
    $$(".mariposa-flotante").forEach(function (m) { m.innerHTML = ORN.mariposa; });
    $$(".guirnalda").forEach(function (g) { g.innerHTML = ORN.guirnalda; });
    iniciarPuerta();
    iniciarCandado();
    iniciarLector();
    iniciarCarta();
    iniciarParticulas();

    var fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fuentes, new Promise(function (r) { setTimeout(r, 2500); })])
      .then(function () { return esperar(700); })
      .then(function () {
        $("#carga").classList.add("oculta");
        mostrarVista("vista-puerta");
        setTimeout(function () { $("#carga").remove(); }, 900);
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", arrancar);
  else arrancar();
})();
