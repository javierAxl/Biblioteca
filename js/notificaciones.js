/* =============================================================
   NOTIFICACIONES POR CORREO (EmailJS, API REST)
   -------------------------------------------------------------
   Se usa la API REST pública de EmailJS con fetch(), sin librerías.
   Nunca se simula un envío: si falta configuración, se devuelve
   { ok:false, motivo:"sin-configurar" } y la interfaz lo dice.
   ============================================================= */
(function () {
  var API = "https://api.emailjs.com/api/v1.0/email/send";
  var CLAVE_LIMITES = "biblioteca.envios.v1";

  function cfg() {
    return (window.BIBLIOTECA_CONFIG && window.BIBLIOTECA_CONFIG.emailjs) || {};
  }

  function plantillaDe(tipo) {
    var p = cfg().plantillas || {};
    return tipo === "respuesta" ? p.respuesta : p.mensaje;
  }

  function estaConfigurado(tipo) {
    var c = cfg();
    // un valor de ejemplo como "TU_PUBLIC_KEY" cuenta como no configurado
    function ok(v) { return typeof v === "string" && v.trim() !== "" && !/^TU_/i.test(v.trim()); }
    return ok(c.publicKey) && ok(c.serviceId) && ok(plantillaDe(tipo));
  }

  function fechaLegible(d) {
    try {
      return new Intl.DateTimeFormat("es", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
        hour: "2-digit", minute: "2-digit", timeZoneName: "short"
      }).format(d);
    } catch (e) {
      return d.toString();
    }
  }

  /* ---- Límites de frecuencia (por dispositivo) ---------------- */
  function leerEnvios(tipo) {
    try {
      var arr = JSON.parse(localStorage.getItem(CLAVE_LIMITES + "." + tipo) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function comprobarLimites(tipo) {
    var lim = cfg().limites || {};
    var espera = (lim.esperaEntreEnviosSegundos || 45) * 1000;
    var maxHora = lim.maximoPorHora || 6;
    var ahora = Date.now();
    var recientes = leerEnvios(tipo).filter(function (t) { return ahora - t < 3600000; });
    var ultimo = recientes[recientes.length - 1];
    if (ultimo && ahora - ultimo < espera) {
      return { ok: false, segundos: Math.ceil((espera - (ahora - ultimo)) / 1000) };
    }
    if (recientes.length >= maxHora) {
      return { ok: false, segundos: Math.ceil((3600000 - (ahora - recientes[0])) / 1000) };
    }
    return { ok: true };
  }

  function registrarEnvio(tipo) {
    var ahora = Date.now();
    var recientes = leerEnvios(tipo).filter(function (t) { return ahora - t < 3600000; });
    recientes.push(ahora);
    try { localStorage.setItem(CLAVE_LIMITES + "." + tipo, JSON.stringify(recientes)); } catch (e) {}
  }

  /* ---- Correo en HTML -----------------------------------------
     Las plantillas de EmailJS son HTML: los saltos de línea normales
     se pierden. Por eso además de las variables sueltas se envía
     «contenido_html», ya maquetado, que la plantilla muestra con
     {{{contenido_html}}} (tres llaves). Todo lo que escribe la persona
     se escapa aquí, así que no puede inyectar HTML en el correo. */
  function escHTML(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function conSaltos(t) { return escHTML(t).replace(/\r?\n/g, "<br>"); }
  function paginaVisible() {
    // en una prueba local no se envía la ruta del disco (incluye el usuario de Windows)
    return /^https?:/.test(location.protocol) ? location.href.split("#")[0] : "archivo local (prueba)";
  }
  function htmlCorreo(titulo, bloques, fecha) {
    var fila = function (etiqueta, valor, grande) {
      return '<p style="margin:0 0 14px"><span style="display:block;font-family:Arial,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a8823f">' +
        escHTML(etiqueta) + '</span><span style="font-size:' + (grande ? "20px" : "16px") + ';color:#3d2b44">' + conSaltos(valor) + "</span></p>";
    };
    return '<div style="font-family:Georgia,\'Times New Roman\',serif;line-height:1.55;color:#3d2b44;max-width:560px;padding:8px 4px">' +
      '<p style="margin:0 0 4px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#c06f93">Biblioteca</p>' +
      '<h2 style="margin:0 0 18px;font-weight:normal;font-style:italic;font-size:24px;color:#7a5c9e">' + escHTML(titulo) + "</h2>" +
      bloques.map(function (b) {
        if (b.carta) {
          return '<div style="margin:0 0 16px;padding:14px 18px;background:#fdf3f6;border-left:3px solid #e8709a;border-radius:4px;font-size:17px">' +
            conSaltos(b.carta) + (b.firma ? '<p style="margin:12px 0 0;font-style:italic;color:#7a5c9e">— ' + escHTML(b.firma) + "</p>" : "") + "</div>";
        }
        return fila(b.etiqueta, b.valor, b.grande);
      }).join("") +
      '<p style="margin:22px 0 0;padding-top:10px;border-top:1px solid #ecdbe3;font-family:Arial,sans-serif;font-size:12px;color:#8a7790">' +
        escHTML(fecha) + "<br>" + escHTML(paginaVisible()) + "</p></div>";
  }

  /* ---- Envío genérico ----------------------------------------- */
  function enviar(tipo, parametros, opciones) {
    opciones = opciones || {};
    if (!estaConfigurado(tipo)) {
      return Promise.resolve({ ok: false, motivo: "sin-configurar" });
    }
    if (navigator.webdriver) {
      return Promise.resolve({ ok: false, motivo: "automatizado" });
    }
    if (!opciones.saltarLimites) {
      var lim = comprobarLimites(tipo);
      if (!lim.ok) return Promise.resolve({ ok: false, motivo: "limite", segundos: lim.segundos });
    }

    var c = cfg();
    var ahora = new Date();
    var params = Object.assign({
      fecha: fechaLegible(ahora),
      fecha_iso: ahora.toISOString(),
      pagina: paginaVisible()
    }, parametros);
    if (opciones.html) params.contenido_html = htmlCorreo(params.tipo_evento, opciones.html, params.fecha);
    if (opciones.captcha) params["g-recaptcha-response"] = opciones.captcha;

    var cuerpo = {
      service_id: c.serviceId.trim(),
      template_id: plantillaDe(tipo).trim(),
      user_id: c.publicKey.trim(),
      template_params: params
    };

    return fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cuerpo)
    }).then(function (r) {
      return r.text().then(function (texto) {
        if (r.ok) {
          registrarEnvio(tipo);
          return { ok: true };
        }
        return { ok: false, motivo: "servicio", estado: r.status, detalle: texto };
      });
    }).catch(function (err) {
      return { ok: false, motivo: "red", detalle: String(err) };
    });
  }

  window.Notificaciones = {
    estaConfigurado: estaConfigurado,
    fechaLegible: fechaLegible,

    /* EVENTO 1: respuesta a una pregunta especial */
    enviarRespuesta: function (datos) {
      return enviar("respuesta", {
        tipo_evento: "Respuesta a una pregunta especial",
        asunto: "Nueva respuesta en «" + datos.libro + "»",
        libro: datos.libro,
        pregunta: datos.pregunta,
        respuesta: datos.respuesta,
        mensaje: "Pregunta: " + datos.pregunta + "\nRespuesta: " + datos.respuesta
      }, { saltarLimites: true, html: [
        { etiqueta: "Libro", valor: datos.libro },
        { etiqueta: "Pregunta", valor: datos.pregunta },
        { etiqueta: "Respuesta", valor: datos.respuesta, grande: true }
      ] });
    },

    /* EVENTO 2: mensaje personal */
    enviarMensaje: function (datos) {
      return enviar("mensaje", {
        tipo_evento: "Mensaje personal",
        asunto: "Te han escrito un mensaje desde la biblioteca",
        libro: "—",
        pregunta: datos.pregunta || "—",
        respuesta: "—",
        firma: datos.firma || "(sin firma)",
        mensaje: datos.mensaje
      }, { captcha: datos.captcha, html: (datos.pregunta ? [{ etiqueta: "En respuesta a", valor: datos.pregunta }] : [])
        .concat([{ carta: datos.mensaje, firma: datos.firma || "" }]) });
    }
  };
})();
