/* =============================================================
   CONFIGURACIÓN GENERAL DE LA BIBLIOTECA
   -------------------------------------------------------------
   Este es el único archivo que necesitas tocar para cambiar
   la contraseña, las frases y la conexión con EmailJS.
   ============================================================= */

window.BIBLIOTECA_CONFIG = {

  /* -----------------------------------------------------------
     CONTRASEÑA DE ENTRADA
     La contraseña NO está escrita aquí: solo se guarda su «huella»
     (un hash SHA-256). Así nadie la ve al mirar el código.
     Ojo: no es seguridad de banco; alguien con conocimientos y
     paciencia podría adivinar un número de 6 cifras probando.
     Para cambiarla, pide que te generen la huella nueva
     (fórmula: SHA-256 de "biblioteca-romantica|biblioteca|" + contraseña).
     Lo que se escribe en el campo NO se guarda en ningún sitio.
     ----------------------------------------------------------- */
  contrasenaHash: "2e2b88f7707e0f25ebe0edad13339b4b4570335a71506be2b8064a78b8e28a6e",

  /* -----------------------------------------------------------
     TEXTOS DE LA PANTALLA DE BIENVENIDA
     ----------------------------------------------------------- */
  bienvenida: {
    antetitulo: "Una biblioteca hecha a mano",
    titulo: "Para ti",
    mensaje: "Detrás de esta puerta hay unos libros que solo existen para una persona. Escribe la llave y entra despacio.",
    pista: "",
    error: "Esa no es la llave… pero no pasa nada, inténtalo otra vez."
  },

  /* -----------------------------------------------------------
     TEXTOS DE LA BIBLIOTECA
     ----------------------------------------------------------- */
  biblioteca: {
    saludo: "Esta biblioteca es tuya", // cámbialo por el saludo que prefieras
    subtitulo: "Cada libro guarda algo. Ábrelos en orden, sin prisa.",
    firma: "", // p. ej. "— J." (se muestra bajo la frase del día)

    // Frase bajo los libros todavía secretos (sin título)
    fraseSecreto: "¿Qué podría esconderse aquí?",

    /* Nota especial que aparece dentro de la estantería.
       Al pulsar el botón se abre la carta para responder la pregunta
       (la pregunta llega en el correo junto al mensaje). */
    nota: {
      mensaje: "Nuestra historia apenas comienza... y todavía nos quedan tantas páginas por escribir, tantos momentos por descubrir y tantos recuerdos por crear.",
      pregunta: "¿Qué crees que nos espera en las próximas páginas?"
    }
  },

  /* Frases románticas (de ejemplo). Se elige una distinta en cada
     visita. Añade, quita o reescribe las que quieras. */
  frases: [
    "Hay historias que merecen ser contadas despacio.",
    "Algunas palabras solo encuentran su lugar cuando alguien las lee.",
    "Lo bonito no siempre hace ruido.",
    "Cada página es una forma de decir: pensé en ti.",
    "Lo mejor de una biblioteca es que siempre queda un libro por abrir."
  ],

  /* -----------------------------------------------------------
     EMAILJS (notificaciones por correo)
     -------------------------------------------------------------
     Todos estos valores son PÚBLICOS por diseño: EmailJS está
     pensado para usarse desde el navegador y estos identificadores
     se pueden ver en el código de cualquier página que lo use.

     NUNCA pongas aquí:
       - tu "Private Key" de EmailJS (Account > Security)
       - la contraseña de tu correo o de tu cuenta de EmailJS
       - la "Secret key" de reCAPTCHA (esa va en el panel de EmailJS)

     Tu dirección de correo NO va aquí: se configura dentro de la
     plantilla de EmailJS (campo "To Email"). Así no aparece en el
     código de la página.

     Mientras estos campos estén vacíos, la página mostrará que el
     envío "necesita configuración" y no fingirá enviar nada.
     ----------------------------------------------------------- */
  emailjs: {
    publicKey: "hVQel1OlZ9YJmJA1h",          // Account > General > Public Key   (pública)
    serviceId: "service_wrfrpvy",          // Email Services > Service ID      (pública)
    plantillas: {
      respuesta: "template_2wyg128",        // Template ID para respuestas a preguntas especiales
      mensaje: "template_iqfp70m"           // Template ID para mensajes personales (puede ser la misma)
    },

    /* reCAPTCHA v2 (opcional pero recomendado). Pon aquí la
       "Site key" (pública). La "Secret key" se pega en EmailJS:
       Email Templates > tu plantilla > Settings > reCAPTCHA. */
    recaptchaSiteKey: "",

    /* Límites anti‑spam aplicados en el navegador */
    limites: {
      esperaEntreEnviosSegundos: 45,  // tiempo mínimo entre dos envíos
      maximoPorHora: 6,               // envíos máximos por hora y dispositivo
      longitudMaximaMensaje: 2000     // caracteres
    }
  }
};
