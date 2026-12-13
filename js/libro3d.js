/* =============================================================
   LIBRO 3D · motor de paso de páginas
   -------------------------------------------------------------
   Muestra un libro abierto (dos páginas) o una sola página en
   pantallas estrechas, y pasa las hojas con un giro 3D real:
     - la hoja se divide en tiras encadenadas para curvarse,
     - cada tira se sombrea según su ángulo,
     - la hoja proyecta sombra sobre las páginas de debajo,
     - se puede arrastrar con el dedo o el ratón.
   No contiene contenido: lo pide a la aplicación con op.pagina(j).
   ============================================================= */
(function () {
  "use strict";

  var REDUCIR = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var BX = 14, BT = 8, BB = 10;      // márgenes de las tapas alrededor de las páginas
  var INTERACTIVOS = "button, a, input, textarea, select, label, .opcion, [data-accion]";

  function suaveSeno(t) { return -(Math.cos(Math.PI * t) - 1) / 2; }
  function limitar(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rad(g) { return g * Math.PI / 180; }

  function Libro3D(raiz, op) {
    this.raiz = raiz;
    this.op = op;
    this.pos = 0;
    this.modo = null;
    this.animando = false;
    this.cerrado = false;
    this.volante = null;
    this._construir();
    this._medir();
    var self = this, t;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(function () { if (!self.animando) self._medir(true); }, 160);
    });
    this._gestos();
  }

  Libro3D.prototype._construir = function () {
    this.raiz.innerHTML =
      '<div class="l3-marco">' +
        '<div class="l3-libro">' +
          '<div class="l3-sombra-mesa"></div>' +
          '<div class="l3-tabla l3-tabla-izq"></div><div class="l3-tabla l3-tabla-der"></div>' +
          '<div class="l3-canto l3-canto-izq"></div><div class="l3-canto l3-canto-der"></div>' +
          '<div class="l3-pag l3-pag-izq"></div>' +
          '<div class="l3-pag l3-pag-der"></div>' +
          '<div class="l3-lomo"></div>' +
          '<div class="l3-proyeccion l3-proy-izq"></div><div class="l3-proyeccion l3-proy-der"></div>' +
        "</div>" +
      "</div>";
    this.marco = this.raiz.querySelector(".l3-marco");
    this.libro = this.raiz.querySelector(".l3-libro");
    this.pagIzq = this.raiz.querySelector(".l3-pag-izq");
    this.pagDer = this.raiz.querySelector(".l3-pag-der");
    this.proyIzq = this.raiz.querySelector(".l3-proy-izq");
    this.proyDer = this.raiz.querySelector(".l3-proy-der");
    this.cantoIzq = this.raiz.querySelector(".l3-canto-izq");
    this.cantoDer = this.raiz.querySelector(".l3-canto-der");
  };

  /* ---------- Tamaño y modo ---------- */
  Libro3D.prototype._medir = function (repintar) {
    var vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    var reserva = this.op.reservaAlto ? this.op.reservaAlto() : 170;
    var altoDisp = Math.max(340, vh - reserva);
    var doble = vw >= 860 && vw / altoDisp > 1.2;
    var pw, ph;
    if (doble) {
      pw = Math.min((vw - 90) / 2, altoDisp * 0.7, 560);
      ph = Math.min(pw / 0.7, altoDisp);
    } else {
      pw = Math.min(vw - 30, 560);
      ph = Math.min(altoDisp, pw * 1.62);
    }
    this.pw = Math.round(pw);
    this.ph = Math.round(ph);
    this.raiz.style.setProperty("--pw", this.pw + "px");
    this.raiz.style.setProperty("--ph", this.ph + "px");

    var modo = doble ? "doble" : "simple";
    if (modo !== this.modo) {
      var anterior = this.modo;
      this.modo = modo;
      this.raiz.setAttribute("data-modo", modo);
      if (anterior && this.op.cambioModo) this.pos = this.op.cambioModo(modo, this.pos, anterior);
      repintar = true;
    }
    if (repintar && this.cargado) {
      if (this.cerrado) this._prepararCerrado(); else this._pintar();
    }
  };

  /* ---------- Posiciones ---------- */
  Libro3D.prototype.total = function () { return this.op.total(); };
  Libro3D.prototype.posMax = function () {
    var n = this.total();
    return this.modo === "doble" ? Math.floor(n / 2) : n - 1;
  };
  Libro3D.prototype.visibles = function (pos) {
    if (pos === undefined) pos = this.pos;
    return this.modo === "doble" ? { izq: 2 * pos - 1, der: 2 * pos } : { izq: null, der: pos };
  };
  Libro3D.prototype.posDePagina = function (j) {
    return this.modo === "doble" ? Math.floor((j + 1) / 2) : j;
  };

  /* ---------- Pintado de páginas estáticas ---------- */
  Libro3D.prototype._papel = function (j, lado) {
    var info = this.op.pagina(j, lado);
    return '<div class="l3-papel lado-' + lado + " " + (info.clase || "") + '"><div class="l3-hoja">' + info.html + "</div></div>";
  };

  Libro3D.prototype._ponerPagina = function (el, j, lado) {
    el.innerHTML = j === null ? "" : this._papel(j, lado);
    el.setAttribute("data-j", j === null ? "" : j);
    if (j !== null && this.op.alMontar) this.op.alMontar(el.firstChild, j);
  };

  Libro3D.prototype._pintar = function () {
    var v = this.visibles();
    this._ponerPagina(this.pagIzq, v.izq, "izq");
    this._ponerPagina(this.pagDer, v.der, "der");
    this._cantos();
    this.libro.style.transform = "";
    this.libro.classList.remove("cerrado");
  };

  Libro3D.prototype._cantos = function () {
    var max = this.posMax() || 1;
    var f = this.pos / max;
    var izq = this.modo === "doble" ? 2 + 9 * f : 0;
    var der = 2 + 9 * (1 - f);
    this.cantoIzq.style.width = izq + "px";
    this.cantoDer.style.width = der + "px";
  };

  Libro3D.prototype.cargar = function (pos, cerrado) {
    this.cargado = true;
    this.pos = limitar(pos || 0, 0, this.posMax());
    this._quitarVolante();
    this.cerrado = !!cerrado;
    if (this.cerrado) this._prepararCerrado(); else this._pintar();
  };

  /* ---------- Hoja que gira ---------- */
  /* opciones: frente (html), dorso (html), ancho, alto, arriba, origen (x del lomo),
               tiras, rigida, clase */
  Libro3D.prototype._crearVolante = function (o) {
    var n = o.tiras, W = o.ancho, w = W / n;
    var raiz = document.createElement("div");
    raiz.className = "l3-volante " + (o.clase || "");
    raiz.style.left = o.origen + "px";
    raiz.style.top = (o.arriba || 0) + "px";
    var padre = raiz, tiras = [];
    for (var i = 0; i < n; i++) {
      var tira = document.createElement("div");
      tira.className = "l3-tira";
      tira.style.width = (w + (i < n - 1 ? 1.5 : 0)) + "px";
      tira.style.height = o.alto + "px";
      if (i > 0) tira.style.left = w + "px";
      tira.innerHTML =
        '<div class="l3-cara l3-frente"><div class="l3-recorte" style="width:' + W + "px;left:" + (-i * w) + 'px">' + o.frente + '</div><div class="l3-luz"></div></div>' +
        '<div class="l3-cara l3-dorso"><div class="l3-recorte" style="width:' + W + "px;left:" + (-(W - (i + 1) * w)) + 'px">' + o.dorso + '</div><div class="l3-luz"></div></div>';
      padre.appendChild(tira);
      tiras.push({ el: tira, luzF: tira.children[0].lastChild, luzD: tira.children[1].lastChild });
      padre = tira;
    }
    this.libro.appendChild(raiz);
    return { raiz: raiz, tiras: tiras, n: n, w: w, W: W, rigida: !!o.rigida, curva: o.curva || 0 };
  };

  Libro3D.prototype._quitarVolante = function () {
    if (this.volante) { this.volante.raiz.remove(); this.volante = null; }
    this.proyIzq.style.opacity = 0;
    this.proyDer.style.opacity = 0;
    this.libro.classList.remove("girando");
  };

  /* t: 0 = hoja plana a la derecha del lomo, 1 = plana a la izquierda */
  Libro3D.prototype._aplicar = function (t) {
    var v = this.volante;
    if (!v) return;
    var base = -180 * t;
    var delta = v.rigida ? 0 : -v.curva * Math.sin(2 * Math.PI * t);
    var raizAng = v.rigida ? base : base - (v.n - 1) * delta / 2;
    if (raizAng > 0) raizAng = 0;
    if (raizAng < -180) raizAng = -180;
    var acum = raizAng, x = 0, alturaMax = 0;
    var sombra = function (a) { return 0.34 * (1 - Math.abs(Math.cos(rad(a)))); };
    for (var i = 0; i < v.n; i++) {
      var tr = v.tiras[i];
      var giro = i === 0 ? raizAng : delta;
      tr.el.style.transform = "rotateY(" + giro + "deg)";
      var a0 = acum, a1 = acum + (i < v.n - 1 ? delta : 0);
      var s0 = sombra(a0), s1 = sombra(a1);
      // brillo suave en la zona curvada
      var brillo = v.rigida ? 0 : Math.min(0.22, Math.abs(delta) / 40) * (1 - Math.abs(Math.cos(rad(a0))));
      tr.luzF.style.background = "linear-gradient(90deg, rgba(70,40,75," + s0.toFixed(3) + "), rgba(70,40,75," + s1.toFixed(3) + ")), linear-gradient(90deg, transparent, rgba(255,250,240," + brillo.toFixed(3) + "))";
      tr.luzD.style.background = "linear-gradient(90deg, rgba(70,40,75," + s1.toFixed(3) + "), rgba(70,40,75," + s0.toFixed(3) + "))";
      x += v.w * Math.cos(rad(a0));
      alturaMax = Math.max(alturaMax, Math.abs(Math.sin(rad(a0))));
      if (i < v.n - 1) acum += delta;
    }
    // Sombras proyectadas sobre las páginas de debajo
    var fuerza = Math.sin(Math.PI * t) * 0.42;
    var ancho = 30 + 90 * alturaMax;
    if (x >= 0) {
      this.proyDer.style.opacity = 1;
      this.proyDer.style.background = "linear-gradient(90deg, transparent " + Math.max(0, x - 2) + "px, rgba(60,30,62," + fuerza.toFixed(3) + ") " + x + "px, transparent " + (x + ancho) + "px)";
      this.proyIzq.style.opacity = 1;
      this.proyIzq.style.background = "linear-gradient(270deg, rgba(60,30,62," + (fuerza * 0.35).toFixed(3) + "), transparent " + (40 * alturaMax + 10) + "px)";
    } else {
      var px = -x;
      this.proyIzq.style.opacity = 1;
      this.proyIzq.style.background = "linear-gradient(270deg, transparent " + Math.max(0, px - 2) + "px, rgba(60,30,62," + fuerza.toFixed(3) + ") " + px + "px, transparent " + (px + ancho) + "px)";
      this.proyDer.style.opacity = 1;
      this.proyDer.style.background = "linear-gradient(90deg, rgba(60,30,62," + (fuerza * 0.35).toFixed(3) + "), transparent " + (40 * alturaMax + 10) + "px)";
    }
    this.t = t;
  };

  Libro3D.prototype._animar = function (desde, hasta, duracion, extra) {
    var self = this;
    if (REDUCIR) duracion = 1;
    return new Promise(function (resolver) {
      var inicio = null;
      function paso(ahora) {
        if (inicio === null) inicio = ahora;
        var p = limitar((ahora - inicio) / duracion, 0, 1);
        var e = suaveSeno(p);
        var t = desde + (hasta - desde) * e;
        self._aplicar(t);
        if (extra) extra(t, e);
        if (p < 1) requestAnimationFrame(paso); else resolver();
      }
      requestAnimationFrame(paso);
    });
  };

  /* Prepara el giro de una hoja entre dos posiciones (cualquier distancia) */
  Libro3D.prototype._prepararGiro = function (desde, hasta) {
    var vd = this.visibles(desde), vh = this.visibles(hasta);
    var dir = hasta > desde ? 1 : -1;
    var doble = this.modo === "doble";
    var frente, dorso, tInicio, tFin;
    var scrollF = 0;

    if (dir > 0) {
      frente = this._papel(vd.der, "der");
      dorso = doble ? this._papel(vh.izq, "izq") : '<div class="l3-papel lado-izq reverso"></div>';
      var hojaActual = this.pagDer.querySelector(".l3-hoja");
      if (hojaActual) scrollF = hojaActual.scrollTop;
      this._ponerPagina(this.pagDer, vh.der, "der");
      tInicio = 0; tFin = 1;
    } else {
      frente = this._papel(vh.der, "der");
      dorso = doble ? this._papel(vd.izq, "izq") : '<div class="l3-papel lado-izq reverso"></div>';
      if (doble) this._ponerPagina(this.pagIzq, vh.izq, "izq");
      tInicio = 1; tFin = 0;
    }

    this.volante = this._crearVolante({
      frente: frente, dorso: dorso,
      ancho: this.pw, alto: this.ph, arriba: 0,
      origen: doble ? this.pw : 0,
      tiras: REDUCIR ? 1 : (doble ? 12 : 10),
      curva: doble ? 4.2 : 5,
      clase: "l3-volante-papel"
    });
    if (scrollF) {
      var r = this.volante.raiz.querySelectorAll(".l3-frente .l3-hoja");
      for (var i = 0; i < r.length; i++) r[i].scrollTop = scrollF;
    }
    this.libro.classList.add("girando");
    this._aplicar(tInicio);
    return { dir: dir, desde: desde, hasta: hasta, tInicio: tInicio, tFin: tFin };
  };

  Libro3D.prototype._terminarGiro = function (giro, completado) {
    if (completado) this.pos = giro.hasta;
    this._quitarVolante();
    this._pintar();
    if (completado && this.op.alCambiar) this.op.alCambiar(this.pos, giro.dir);
  };

  /* ---------- API pública ---------- */
  Libro3D.prototype.puede = function (dir) {
    if (this.animando || this.cerrado) return false;
    var dest = this.pos + dir;
    if (dest < 0 || dest > this.posMax()) return false;
    return this.op.puede ? this.op.puede(dir, this.pos) : true;
  };

  Libro3D.prototype.pasar = function (dir) {
    if (!this.puede(dir)) return Promise.resolve(false);
    return this.irA(this.pos + dir);
  };

  Libro3D.prototype.irA = function (destino) {
    var self = this;
    destino = limitar(destino, 0, this.posMax());
    if (this.animando || this.cerrado || destino === this.pos) return Promise.resolve(false);
    this.animando = true;
    var giro = this._prepararGiro(this.pos, destino);
    var dur = this.modo === "doble" ? 1050 : 850;
    return this._animar(giro.tInicio, giro.tFin, dur).then(function () {
      self._terminarGiro(giro, true);
      self.animando = false;
      return true;
    });
  };

  /* ---------- Tapa: abrir y cerrar ---------- */
  Libro3D.prototype._volanteTapa = function (dorsoHTML) {
    var doble = this.modo === "doble";
    var html = this.op.tapa ? this.op.tapa() : "";
    var ancho = doble ? this.pw + BX : this.pw;
    var alto = doble ? this.ph + BT + BB : this.ph;
    var interior = doble
      ? '<div class="l3-interior-tapa"><div class="l3-interior-papel" style="left:' + BX + "px;top:" + BT + "px;width:" + this.pw + "px;height:" + this.ph + 'px">' + dorsoHTML + "</div></div>"
      : '<div class="l3-papel lado-izq reverso"></div>';
    return this._crearVolante({
      frente: '<div class="l3-tapa-frente">' + html + "</div>",
      dorso: interior,
      ancho: ancho, alto: alto, arriba: doble ? -BT : 0,
      origen: doble ? this.pw : 0,
      tiras: 1, rigida: true, clase: "l3-volante-tapa"
    });
  };

  Libro3D.prototype._prepararCerrado = function () {
    this._quitarVolante();
    var v = this.visibles();
    this._ponerPagina(this.pagIzq, v.izq, "izq");
    this._ponerPagina(this.pagDer, v.der, "der");
    this._cantos();
    this.libro.classList.add("cerrado");
    this.libro.style.transform = this.modo === "doble" ? "translateX(" + (-this.pw / 2) + "px)" : "";
    this.volante = this._volanteTapa(v.izq !== null ? this._papel(v.izq, "izq") : "");
    this._aplicar(0);
    this.proyIzq.style.opacity = 0; this.proyDer.style.opacity = 0;
  };

  /* Rectángulo de la tapa cerrada, para la animación desde la estantería */
  Libro3D.prototype.rectTapa = function () {
    return this.volante ? this.volante.raiz.firstChild.getBoundingClientRect() : this.libro.getBoundingClientRect();
  };

  Libro3D.prototype.abrir = function () {
    var self = this;
    if (!this.cerrado) return Promise.resolve();
    this.animando = true;
    var doble = this.modo === "doble";
    var desplaz = -this.pw / 2;
    this.libro.classList.add("abriendo");
    return this._animar(0, 1, doble ? 1300 : 1000, function (t, e) {
      if (doble) self.libro.style.transform = "translateX(" + (desplaz * (1 - e)) + "px)";
      self.proyIzq.style.opacity = 0;
    }).then(function () {
      self.cerrado = false;
      self.libro.classList.remove("abriendo");
      self._quitarVolante();
      self._pintar();
      self.animando = false;
    });
  };

  Libro3D.prototype.cerrar = function () {
    var self = this;
    if (this.cerrado || this.animando) return Promise.resolve();
    this.animando = true;
    var doble = this.modo === "doble";
    var v = this.visibles();
    this.volante = this._volanteTapa(v.izq !== null ? this._papel(v.izq, "izq") : "");
    this._aplicar(1);
    this.libro.classList.add("cerrado", "abriendo");
    var desplaz = -this.pw / 2;
    return this._animar(1, 0, doble ? 1100 : 850, function (t, e) {
      if (doble) self.libro.style.transform = "translateX(" + (desplaz * e) + "px)";
      self.proyIzq.style.opacity = 0;
    }).then(function () {
      self.cerrado = true;
      self.libro.classList.remove("abriendo");
      self.animando = false;
    });
  };

  /* ---------- Gestos: arrastrar, tocar los bordes, teclado lo gestiona la app ---------- */
  Libro3D.prototype._gestos = function () {
    var self = this;
    var g = null;

    function xLomo() {
      var r = self.libro.getBoundingClientRect();
      return self.modo === "doble" ? r.left + self.pw : r.left;
    }

    this.libro.addEventListener("pointerdown", function (e) {
      if (self.animando || self.cerrado || e.button > 0) return;
      if (e.target.closest(INTERACTIVOS)) return;
      var enPagina = e.target.closest(".l3-pag");
      if (!enPagina) return;
      g = { x0: e.clientX, y0: e.clientY, id: e.pointerId, lado: enPagina.classList.contains("l3-pag-izq") ? "izq" : "der", activo: false, t0: performance.now() };
    });

    this.libro.addEventListener("pointermove", function (e) {
      if (!g || e.pointerId !== g.id) return;
      var dx = e.clientX - g.x0, dy = e.clientY - g.y0;
      if (!g.activo) {
        if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) {
          if (Math.abs(dy) > 14) g = null; // desplazamiento vertical: no es un giro
          return;
        }
        var dir = dx < 0 ? 1 : -1;
        if (self.modo === "doble" && ((dir > 0 && g.lado !== "der") || (dir < 0 && g.lado !== "izq"))) { g = null; return; }
        if (!self.puede(dir)) { g = null; return; }
        g.activo = true;
        g.dir = dir;
        self.animando = true;
        g.giro = self._prepararGiro(self.pos, self.pos + dir);
        try { self.libro.setPointerCapture(e.pointerId); } catch (err) {}
      }
      var t;
      if (self.modo === "doble") {
        var rel = limitar((e.clientX - xLomo()) / self.pw, -1, 1);
        t = Math.acos(rel) / Math.PI;
      } else {
        var avance = (g.x0 - e.clientX) / (self.pw * 0.85);
        t = g.dir > 0 ? avance : 1 + avance;
      }
      t = limitar(t, 0.001, 0.999);
      g.t = t;
      self._aplicar(t);
    });

    function soltar(e) {
      if (!g || e.pointerId !== g.id) return;
      var gesto = g; g = null;
      if (!gesto.activo) {
        // toque sin arrastre: pasar página si se toca cerca del borde exterior
        var r = self.libro.getBoundingClientRect();
        var x = e.clientX - r.left;
        var zona = self.modo === "doble" ? 0.16 : 0.24;
        var anchoTotal = r.width;
        if (performance.now() - gesto.t0 < 500 && Math.abs(e.clientY - gesto.y0) < 10) {
          if (x > anchoTotal * (1 - zona)) self.op.pedirPaso && self.op.pedirPaso(1);
          else if (x < anchoTotal * zona) self.op.pedirPaso && self.op.pedirPaso(-1);
        }
        return;
      }
      var t = gesto.t === undefined ? gesto.giro.tInicio : gesto.t;
      var avance = gesto.dir > 0 ? t : 1 - t;
      var completar = avance > 0.28;
      var fin = completar ? gesto.giro.tFin : gesto.giro.tInicio;
      var dur = 260 + 520 * Math.abs(fin - t);
      self._animar(t, fin, dur).then(function () {
        self._terminarGiro(gesto.giro, completar);
        self.animando = false;
      });
    }
    this.libro.addEventListener("pointerup", soltar);
    this.libro.addEventListener("pointercancel", soltar);
  };

  window.Libro3D = Libro3D;
})();
