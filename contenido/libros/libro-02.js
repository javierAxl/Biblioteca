/* =============================================================
   LIBRO 02 · ¿Qué me gusta de ti?
   -------------------------------------------------------------
   CONTENIDO PROVISIONAL. Todo el texto está marcado como
   "[Contenido provisional]" y se sustituirá por el definitivo.
   ============================================================= */

window.BIBLIOTECA_LIBROS = window.BIBLIOTECA_LIBROS || [];
window.BIBLIOTECA_LIBROS.push({
  id: "libro-02",
  orden: 2,
  numero: "02",
  titulo: "¿Qué me gusta de ti?",
  descripcion: "Una colección de pequeñas cosas que merecen ser nombradas.",
  estado: "disponible",
  desbloqueaCon: null,
  portada: { colores: ["#e39bab", "#bd6f86"], motivo: "flor", lema: "Libro segundo" },

  dedicatoria: "[Contenido provisional] Este libro todavía se está escribiendo. Pronto aquí habrá una dedicatoria de verdad.",

  paginas: [
    {
      tipo: "capitulo",
      numero: "Capítulo I",
      titulo: "Las pequeñas cosas",
      epigrafe: "[Contenido provisional] Una frase breve que abrirá este capítulo."
    },
    {
      tipo: "texto",
      titulo: "La primera",
      parrafos: [
        "[Contenido provisional] Aquí irá la primera cosa que me gusta de ti, contada con calma.",
        "[Contenido provisional] Cada página de este libro puede guardar un detalle distinto."
      ]
    },
    {
      tipo: "cita",
      texto: "[Contenido provisional] Un espacio para una frase que resuma todo lo demás.",
      autor: "Texto provisional"
    },
    {
      tipo: "texto",
      titulo: "Otra más",
      parrafos: [
        "[Contenido provisional] Aquí irá otro detalle. Puedes añadir tantas páginas como cosas quieras nombrar."
      ]
    }
  ],

  final: {
    titulo: "Fin del libro segundo",
    mensaje: "[Contenido provisional] Aquí irá el cierre definitivo de este libro."
  }
});
