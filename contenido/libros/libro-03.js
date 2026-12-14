/* =============================================================
   LIBRO 03 · Una pequeña pregunta
   -------------------------------------------------------------
   Contenido ORIGINAL proporcionado por Javier (proyecto «Si--main»).
   Los textos se copian tal cual, en el mismo orden. No los edites
   aquí si no es para cambiarlos tú mismo.

   Elementos especiales que se conservan:
     - estilo: "carta"   → papel rosado con bordes rasgados, hojas y gerberas
     - flores            → colores de las gerberas de cada página
                           (rosa | amarilla | naranja | fucsia)
     - {{tiempo}}        → se sustituye por el tiempo transcurrido desde
                           "tiempoDesde" hasta el día en que se lee
     - tipo "propuesta"  → la pregunta final con los botones «Sí» y «No»
                           (el «No» se escapa, como en el original). Al
                           pulsar «Sí» llega un aviso por correo (EmailJS).
   ============================================================= */

window.BIBLIOTECA_LIBROS = window.BIBLIOTECA_LIBROS || [];
window.BIBLIOTECA_LIBROS.push({
  id: "libro-03",
  orden: 3,
  numero: "03",
  titulo: "Una pequeña pregunta",
  descripcion: "Un libro corto que guarda una sola pregunta. Muy especial.",
  estado: "disponible",
  desbloqueaCon: null,
  /* PRUEBA: estilo del libro 1. Para volver al diseño original de la carta
     (papel rasgado, gerberas y hojas) cambia "romance" por "carta". */
  estilo: "romance",
  portada: { colores: ["#a98bd2", "#7b5fae"], motivo: "anillo", lema: "Tercer libro" },

  /* Candado: para abrir este libro hay que escribir una contraseña.
     Solo se guarda su huella (SHA-256 de
     "biblioteca-romantica|libro-03|" + contraseña), no la contraseña. */
  candado: {
    hash: "6b62ae2c8391a741004775e55968afc80e829fbf3373ee9da57f3dedb57e6a01",
    pista: "El día que leíste por primera vez este libro"
  },

  // Fecha desde la que se cuentan los días ("extra" suma días al resultado)
  tiempoDesde: {"dia":27,"mes":6,"anio":2026,"extra":0},

  paginas: [
    {
      "tipo": "carta",
      "portada": true,
      "flores": [
        "rosa",
        "amarilla"
      ],
      "parrafos": [
        "Holaaaa, Ashley.",
        "Quiero contarte algo."
      ]
    },
    {
      "tipo": "carta",
      "flores": [
        "naranja"
      ],
      "parrafos": [
        "Recuerdo cuando te vi por primera vez. Te miré y pensé: «Qué muchacha tan bonita».",
        "Poco tiempo después, Dani nos presentó por encima. Llevábamos Cálculo y apenas hablamos; prácticamente no interactuamos durante ese período.",
        "Después seguimos siendo compañeros en POO. Aunque te vi algunas veces en clase, nunca hablamos, más que todo porque yo nunca me acerqué."
      ]
    },
    {
      "tipo": "carta",
      "flores": [],
      "parrafos": [
        "Luego llegó el siguiente período y volvimos a ser compañeros en Física y Sistemas. Fue entonces cuando empecé a hablar más con vos, sobre todo en Física.",
        "Recuerdo que por esas fechas yo andaba pensando muchas cosas y te recomendé que no cancelaras la clase, que podíamos pasarla y que lo intentaras. Y sí, me hiciste caso, jajaja.",
        "También recuerdo aquella vez que salimos a comer pupusas. Me sentía bastante extraño porque todas se llevaban bien y yo andaba de infiltrado, jajaja. Pero, cuando terminaron las clases, dejamos de hablar."
      ]
    },
    {
      "tipo": "carta",
      "flores": [
        "amarilla",
        "fucsia"
      ],
      "parrafos": [
        "Comenzó otro período y, sinceramente, no sé en qué momento empezamos a hablar más seguido. Recuerdo que me pediste que te pasara las fotos de las clases por el trabajo y esas cosas. Yo andaba bastante raro durante ese período, como en un modo en el que nada me importaba demasiado.",
        "Sin darme cuenta, ese período también terminó y nosotros empezamos a hablar casi a diario. No sé en qué momento te volviste parte de mi día a día."
      ]
    },
    {
      "tipo": "carta",
      "flores": [
        "fucsia"
      ],
      "parrafos": [
        "Poco a poco, el interés que tenía en vos fue creciendo, hasta llegar al punto en el que me preguntaba si realmente me gustabas o si simplemente era un capricho mío.",
        "Me acuerdo de cuando me dijiste: «¿Tan rápido me estás proponiendo una cita?». Yo pensé que me ibas a decir que no. Pero, llegado a ese punto, ya había algo que tenía claro: Ashley me gusta."
      ]
    },
    {
      "tipo": "carta",
      "flores": [
        "rosa",
        "naranja",
        "amarilla"
      ],
      "parrafos": [
        "Durante ese tiempo aprendí muchas cosas sobre mí. Me di cuenta de que me gusta estudiar, que me gusta tener tu compañía, que me gusta cuando te reís, cuando me regañás y cuando me reclamás. Me encanta cuando llevás el pelo suelto.",
        "Son pequeños detalles que, aunque quizá para vos no signifiquen demasiado, para mí se han vuelto especiales.",
        "Me di cuenta de que sos una persona increíble y de que, sin planearlo, empezaste a ocupar un lugar muy importante en mi vida."
      ]
    },
    {
      "tipo": "carta",
      "flores": [],
      "parrafos": [
        "Cuando me dijiste por mensaje, el 7 de julio, que yo también te había empezado a gustar, no me viste, pero me emocioné muchísimo. No te imaginás lo feliz que me hizo saberlo.",
        "Llegó un punto en el que iba a clases únicamente por verte; las clases casi me daban igual. Lo que más me importaba era tener la oportunidad de verte, hablar con vos y compartir un rato a tu lado."
      ]
    },
    {
      "tipo": "carta",
      "flores": [
        "amarilla"
      ],
      "parrafos": [
        "Después me operaron y, claro, uno se da cuenta de la preocupación de las personas que lo rodean cuando pasa por momentos así. Pero hay algo que recuerdo especialmente: la sonrisa que vi en tu rostro el día que llegaste a mi casa.",
        "Esa sonrisa solo la había visto de una manera parecida en el rostro de mi mamá cuando me vio sin vendas. En ese momento pensé que, aunque tal vez no lo diga con palabras, soy lo suficientemente importante para vos como para que te preocupés por mí.",
        "Tenía muchísimas ganas de abrazarte y decirte cuánto te quiero, pero al mismo tiempo me daba pena hacerlo porque mi hermano estaba ahí."
      ]
    },
    {
      "tipo": "carta",
      "flores": [
        "rosa",
        "fucsia"
      ],
      "parrafos": [
        "Ahora que ha pasado más tiempo, mis sentimientos no han hecho más que confirmarse. Me he dado cuenta de que lo que siento por vos no es algo pequeño ni pasajero. Te quiero, y te quiero mucho.",
        "A veces pienso en aquella muchacha que vi por primera vez en marzo y de la que pensé: «Qué bonita es». Y me cuesta creer que ahora esa misma muchacha sea alguien a quien quiero tener a mi lado, alguien con quien quisiera compartir muchas más cosas.",
        "Y, aunque las cosas no se den como espero, siento que vale la pena intentarlo. Porque vos sos una persona que vale la pena, y lo que siento por vos es lo suficientemente importante como para atreverme a dar este paso."
      ]
    },
    {
      "tipo": "carta",
      "flores": [],
      "parrafos": [
        "Por eso quiero decirte algo, Ashley.",
        "Desde el 27 de junio, cuando terminé de confirmar que realmente me gustabas, hasta el día de hoy, en el que te entrego esta carta, {{tiempo}}. Durante todo ese tiempo no has dejado de ser una de las personas más importantes en mi vida.",
        "Han sido días en los que me has hecho reír, emocionarme, llorar, enojarme y estresarme a veces, jajaja. Pero, a pesar de todo, seguís siendo alguien muy especial para mí. Alguien a quien quiero, alguien cuya compañía disfruto y alguien con quien quisiera seguir construyendo recuerdos."
      ]
    },
    {
      "tipo": "carta",
      "flores": [
        "naranja",
        "amarilla"
      ],
      "parrafos": [
        "No sé qué nos depara el futuro ni puedo asegurar cómo saldrán las cosas. Pero sí sé lo que siento hoy y lo que quiero intentar con vos.",
        "Por eso quiero dejar de darle tantas vueltas y preguntarte algo que llevo tiempo queriendo decirte."
      ]
    },
    {
      "tipo": "propuesta",
      "id": "l2-propuesta",
      "notificar": true,
      "obligatoria": true,
      "flores": [
        "rosa",
        "amarilla",
        "fucsia",
        "naranja"
      ],
      "parrafos": [
        "Ashley, quiero ser tu novio.",
        "Quiero seguir conociéndote, compartir más momentos con vos, acompañarte y demostrarte con hechos todo eso que hoy intento expresarte con palabras.",
        "Así que quiero preguntarte, con todo el cariño y la sinceridad que siento por vos:"
      ],
      "pregunta": "¿Ashley, te gustaría ser mi novia?",
      "si": "¡Sí quiero! 💛",
      "no": "Déjame pensarlo…",
      "firma": "Te amo mucho, Ashley.",
      "gracias": "Gracias, Ashley. Prometo cuidar esto con hechos. 🌼"
    }
  ],

  final: {
    titulo: "Fin del tercer libro",
    mensaje: ""
  }
});
