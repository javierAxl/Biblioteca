/* =============================================================
   LIBROS 04 y 05 · Bloqueados (todavía sin contenido)
   -------------------------------------------------------------
   Cuando tengas el contenido de uno de estos libros:
     1. Copia libro-01.js como libro-0X.js con sus páginas.
     2. Bórralo de esta lista.
     3. Añade <script src="contenido/libros/libro-0X.js"></script>
        en index.html, junto a los demás.
     4. Elige su estado:
          "disponible" → se puede leer desde ya
          "bloqueado"  → se abrirá solo al terminar el libro de
                         desbloqueaCon (progresión).
   Mientras un libro no tenga título ni páginas se muestra como secreto:
   sin nombre, gris lavanda, con candado y la frase de config.js
   (biblioteca.fraseSecreto). Al darle título y páginas se muestra normal.
   ============================================================= */

window.BIBLIOTECA_LIBROS = window.BIBLIOTECA_LIBROS || [];
window.BIBLIOTECA_LIBROS.push(
  {
    id: "libro-04",
    orden: 4,
    numero: "04",
    titulo: "",          // sin título: el libro se muestra como secreto
    descripcion: "",
    estado: "bloqueado",
    desbloqueaCon: "libro-03",
    portada: { colores: ["#a49bbb", "#787091"], motivo: "constelacion", lema: "Libro cuarto" },
    paginas: []
  },
  {
    id: "libro-05",
    orden: 5,
    numero: "05",
    titulo: "",
    descripcion: "",
    estado: "bloqueado",
    desbloqueaCon: "libro-04",
    portada: { colores: ["#aea6c2", "#817a98"], motivo: "horizonte", lema: "Libro quinto" },
    paginas: []
  }
);
