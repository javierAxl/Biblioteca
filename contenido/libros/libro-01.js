/* =============================================================
   LIBRO 01 · ¿Cómo me enamoré de ti?
   -------------------------------------------------------------
   Texto original de Javier, sin cambios: mismas palabras,
   misma puntuación y mismo orden. Solo se ha repartido en páginas.
   «Capítulo I, II, III» son separadores de maquetación, no texto nuevo.

   Tipos de página que usa este libro (estilo "romance"):
     { tipo: "capitulo",  numero, titulo, ilustracion }
     { tipo: "texto",     parrafos: [...], capitular, resaltar: [...], adorno }
         resaltar → fragmentos EXACTOS del párrafo que se destacan en cursiva
         adorno   → ramita | mariposa | corazon (pequeño detalle al final)
     { tipo: "destacada", texto, ilustracion, tamano: "media" | "grande" }
     { tipo: "climax",    texto, ilustracion }
   Ilustraciones: cuaderno, caminos, rosaAbierta, ramita, destello, mariposa, ramoCorazon
   ============================================================= */

window.BIBLIOTECA_LIBROS = window.BIBLIOTECA_LIBROS || [];
window.BIBLIOTECA_LIBROS.push({
  "id": "libro-01",
  "orden": 1,
  "numero": "01",
  "titulo": "¿Cómo me enamoré de ti?",
  "descripcion": "El principio de todo, contado página a página.",
  "estado": "disponible",
  "desbloqueaCon": null,
  "estilo": "romance",
  "portada": {
    "colores": [
      "#d0809f",
      "#9c4f78"
    ],
    "motivo": "mariposa",
    "adorno": "corona",
    "imagen": null,
    "lema": "Libro primero"
  },
  "paginas": [
    {
      "tipo": "capitulo",
      "numero": "Capítulo",
      "titulo": "I",
      "ilustracion": "cuaderno"
    },
    {
      "tipo": "texto",
      "parrafos": [
        "Todo comenzó con un período lleno de indecisiones. No sabíamos qué clases llevar, qué horarios elegir ni cómo organizarnos. Al final, terminamos coincidiendo en todas las clases, sin imaginar que aquella decisión nos daría la oportunidad de compartir prácticamente todos los días."
      ]
    },
    {
      "tipo": "texto",
      "capitular": false,
      "parrafos": [
        "Al principio, ni siquiera yo tenía claros mis sentimientos. Me preguntaba constantemente: ¿Será que sí me gusta? ¿O será simplemente un capricho mío? ¿Y si me estoy haciendo ilusiones? ¿Y si intento acercarme y me manda a la verga? Jajaja."
      ],
      "resaltar": [
        "¿Será que sí me gusta?",
        "¿O será simplemente un capricho mío?",
        "¿Y si me estoy haciendo ilusiones?",
        "¿Y si intento acercarme y me manda a la verga?"
      ]
    },
    {
      "tipo": "texto",
      "capitular": false,
      "parrafos": [
        "Poco a poco, y sin saber realmente qué pasaba por tu cabeza, fui intentando acercarme más a vos. Lo hacía con bastante miedo, porque quería conocerte, pero al mismo tiempo me preocupaba acercarme demasiado y terminar provocando que te alejaras.",
        "Aun así, seguí intentándolo. Y vos, de una u otra manera, me diste la oportunidad de conocernos un poquito más."
      ],
      "adorno": "ramita"
    },
    {
      "tipo": "capitulo",
      "numero": "Capítulo",
      "titulo": "II",
      "ilustracion": "caminos"
    },
    {
      "tipo": "texto",
      "parrafos": [
        "Con el tiempo empecé a buscar cualquier excusa para interactuar con vos. Cualquier conversación, cualquier coincidencia o cualquier pequeño momento se convertía en una oportunidad para acercarme un poquito más."
      ],
      "adorno": "mariposa"
    },
    {
      "tipo": "texto",
      "capitular": false,
      "parrafos": [
        "Recuerdo que incluso hubo un momento en el que me preguntaste en qué plan me estaba acercando a vos, si solamente como amigos o si buscaba algo más. No te voy a mentir, me dio bastante miedo esa pregunta. No sabía exactamente qué responder ni cómo ibas a tomarlo, pero también me hizo sentir feliz notar que no parecías estar en desacuerdo con la posibilidad de que hubiera algo más entre nosotros."
      ],
      "resaltar": [
        "me hizo sentir feliz"
      ]
    },
    {
      "tipo": "destacada",
      "texto": "Y así, entre conversaciones, coincidencias y pequeños momentos, aquello que al principio consideraba un posible capricho comenzó a convertirse en algo mucho más real.",
      "ilustracion": "ramita"
    },
    {
      "tipo": "capitulo",
      "numero": "Capítulo",
      "titulo": "III",
      "ilustracion": "rosaAbierta"
    },
    {
      "tipo": "texto",
      "parrafos": [
        "Empecé a disfrutar de tenerte cerca, de verte todos los días, de escucharte hablar, de verte sonreír y hasta de hacerte estresar de vez en cuando, jajaja. Me gustaba poder compartir tiempo con vos, pero, sobre todo, me gustaba sentir que podía ser yo mismo cuando estaba a tu lado."
      ],
      "resaltar": [
        "me gustaba sentir que podía ser yo mismo cuando estaba a tu lado"
      ]
    },
    {
      "tipo": "destacada",
      "texto": "Y creo que fue precisamente ahí donde todo terminó de cobrar sentido.",
      "ilustracion": "destello",
      "tamano": "grande"
    },
    {
      "tipo": "texto",
      "parrafos": [
        "No hubo un momento exacto en el que decidiera enamorarme de vos. Simplemente, entre tantos días compartidos, tantas conversaciones y tantos pequeños detalles, mis sentimientos fueron creciendo hasta que ya no pude seguir preguntándome si realmente me gustabas."
      ],
      "adorno": "corazon"
    },
    {
      "tipo": "destacada",
      "texto": "La respuesta estaba frente a mí desde hacía tiempo.",
      "ilustracion": "mariposa",
      "tamano": "grande"
    },
    {
      "tipo": "climax",
      "texto": "Me estaba enamorando de vos.",
      "ilustracion": "ramoCorazon"
    }
  ],
  "final": {
    "titulo": "Fin del libro primero",
    "mensaje": ""
  }
});
