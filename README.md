# Biblioteca romántica interactiva

Una web estática (HTML, CSS y JavaScript, sin dependencias ni build) pensada para publicarse en GitHub Pages.

> Los libros 1, 2 y 3 tienen el texto original de Javier, sin cambios. Los libros 4 y 5 son secretos (todavía sin contenido).

## Estructura

```
biblioteca/
├── index.html                  ← página única (puerta, biblioteca, lector, carta)
├── CONFIGURAR-CORREOS.md       ← guía paso a paso para activar los correos
├── .nojekyll                   ← evita que GitHub Pages procese el sitio con Jekyll
├── css/
│   └── estilos.css             ← todo el diseño (paleta, tipografía, animaciones, responsive)
├── js/
│   ├── config.js               ← EDITA AQUÍ: contraseña, textos, frases, EmailJS
│   ├── app.js                  ← lógica (vistas, biblioteca, lector, progreso, carta)
│   ├── notificaciones.js       ← envío de correos con la API REST de EmailJS
│   ├── libro3d.js              ← motor del libro abierto y del paso de páginas 3D
│   └── ornamentos.js           ← ilustraciones SVG (mariposa, anillo, flor…)
├── contenido/
│   └── libros/
│       ├── libro-01.js         ← libro 1 «¿Cómo me enamoré de ti?» (texto original, estilo «romance»)
│       ├── libro-02.js         ← libro 2 «¿Qué me gusta de ti?» (texto original, estilo «romance»)
│       ├── libro-03.js         ← libro 3 «Una pequeña pregunta» (texto original, sin cambios)
│       └── proximos.js         ← libros 4 y 5 (bloqueados, sin páginas todavía)
└── assets/
    └── img/                    ← imágenes (favicon, ilustración de ejemplo y fondo-biblioteca.svg)
```

## Ejecutar en local

Opción rápida: haz doble clic en `index.html`. Funciona sin servidor.

Opción recomendada (igual que en GitHub Pages), desde la carpeta del proyecto:

```bash
python3 -m http.server 8080
# o bien:  npx serve .
```

Y abre <http://localhost:8080> y escribe la contraseña de la biblioteca.

Para empezar la lectura desde cero, borra los datos del sitio en el navegador
(o en la consola: `localStorage.clear()`).

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub (puede ser privado si tu plan lo permite para Pages; si no, público).
2. Sube el contenido de esta carpeta a la raíz del repositorio (rama `main`).
3. En el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   rama `main`, carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la web estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

Todas las rutas son relativas, así que funciona tanto en la raíz como en una subcarpeta.

## Configurar EmailJS (para recibir los correos)

> Guía completa paso a paso: [CONFIGURAR-CORREOS.md](CONFIGURAR-CORREOS.md). Resumen:

1. Crea una cuenta gratuita en <https://www.emailjs.com>.
2. **Email Services → Add New Service**: conecta tu correo (Gmail, Outlook…). Copia el **Service ID**.
3. **Email Templates → Create New Template**. Configura:
   - **To Email**: tu dirección de correo (solo aquí, nunca en el código).
   - **Subject**: `{{asunto}}`
   - **Content**: solo `{{{contenido_html}}}` (tres llaves; la web envía el correo ya maquetado en HTML).
   Copia el **Template ID**. Puedes usar la misma plantilla para los dos eventos o crear dos.
4. **Account → General**: copia la **Public Key**.
5. Abre `js/config.js` y rellena:
   ```js
   emailjs: {
     publicKey: "TU_PUBLIC_KEY",
     serviceId: "TU_SERVICE_ID",
     plantillas: { respuesta: "TEMPLATE_ID", mensaje: "TEMPLATE_ID" },
     recaptchaSiteKey: "",   // opcional, ver abajo
     ...
   }
   ```
6. Seguridad recomendada en el panel de EmailJS:
   - **Account → Security** (lista de dominios permitidos): añade solo tu dominio de GitHub Pages
     (`https://TU-USUARIO.github.io`) y, si quieres, `http://localhost:8080`.
   - **reCAPTCHA (opcional)**: crea claves reCAPTCHA **v2 «No soy un robot»** en
     <https://www.google.com/recaptcha/admin> con tu dominio. Pega la **Site key** en `recaptchaSiteKey`
     y la **Secret key** en EmailJS: plantilla → **Settings → Enable reCAPTCHA V2 verification**.

### Qué es público y qué no

| Dato | ¿Puede ir en el código? |
|---|---|
| Public Key de EmailJS | Sí, es pública por diseño |
| Service ID y Template ID | Sí |
| Site key de reCAPTCHA | Sí |
| **Private Key** de EmailJS | **Nunca** |
| **Secret key** de reCAPTCHA | **Nunca** (va en el panel de EmailJS) |
| Contraseña de tu correo o de EmailJS | **Nunca** |
| Tu dirección de correo | No hace falta: se configura en la plantilla |

### Medidas anti‑spam incluidas

- Espera mínima entre mensajes (45 s) y máximo por hora (6), configurable.
- Campo trampa invisible para bots y tiempo mínimo antes de enviar.
- Bloqueo de navegadores automatizados (`navigator.webdriver`).
- Límite de longitud del mensaje (2000 caracteres).
- reCAPTCHA v2 opcional.
- Una respuesta a una pregunta solo se envía una vez (si se vuelve a leer con la misma respuesta, no se repite).

Si EmailJS no está configurado, la web lo dice claramente y **no finge** haber enviado nada.

## Cómo se lee un libro

- En pantallas anchas el libro se abre a doble página; en móvil se muestra una página con el mismo giro 3D.
- Se pasa de página con los botones, las flechas del teclado, tocando el borde exterior de la página
  o arrastrando la esquina con el dedo o el ratón (si se suelta antes de la mitad, la hoja vuelve a su sitio).
- En doble página, las preguntas siempre caen en la página derecha (se añade una viñeta decorativa si hace falta).
- El motor no usa librerías externas: la hoja se divide en tiras para curvarse y cada tira se sombrea según su ángulo.

## Editar contenidos

- **Títulos, descripciones, estado, orden, portada**: en el archivo de cada libro (`orden`, `titulo`,
  `descripcion`, `estado`, `portada.colores`, `portada.motivo`, `portada.imagen`).
- **Páginas**: lista `paginas` con tipos `capitulo`, `texto`, `cita`, `imagen` y `pregunta`
  (ver la cabecera de `libro-01.js`).
- **Imágenes**: guárdalas en `assets/img/` y escribe su ruta, p. ej. `"assets/img/foto.jpg"`.
- **Preguntas**: `notificar: true` envía correo; cada opción puede llevar `notificar: false`
  para no avisar con esa respuesta concreta.
- **Nuevo libro**: copia `libro-01.js`, cambia `id`, `orden` y contenido, y añade su
  `<script src="contenido/libros/libro-0X.js"></script>` en `index.html` junto a los demás.
- **Progresión**: un libro con `estado: "bloqueado"` y `desbloqueaCon: "libro-01"` se abre
  automáticamente al terminar el libro 1. Un libro sin páginas se muestra siempre como «Próximamente».
- **Contraseña, saludo y frases**: `js/config.js`.
- **Nota especial de la biblioteca**: `js/config.js` → `biblioteca.nota.mensaje` y `biblioteca.nota.pregunta`.
  Si `mensaje` queda vacío, la nota no se muestra. «Responder con una carta» abre la carta con la
  pregunta como contexto, y el correo (Evento 2) incluye esa pregunta en `{{pregunta}}`.

### Libro 1 y el estilo «romance»

El libro 1 usa el texto original sin cambios, repartido en tres capítulos («Capítulo I, II, III» son solo
separadores). Tipos de página propios: `capitulo` con `ilustracion`, `texto` con `resaltar` (fragmentos
exactos que se destacan en cursiva) y `adorno`, `destacada` (una frase importante a página completa) y
`climax` (la última frase, con el corazón de flores). Ver la cabecera de `libro-01.js`.

### Libro 3 y el estilo «carta»

El libro 3 «Una pequeña pregunta» se integró tal cual desde el proyecto original: mismo texto, mismo orden de páginas.
Usa `estilo: "carta"`, que da a sus páginas el papel rosado con bordes rasgados, las hojas de línea y las
gerberas que se mecen. Tipos de página propios:

- `carta`: `{ tipo: "carta", portada?: true, flores: ["rosa", "amarilla", "naranja", "fucsia"], parrafos: [...] }`.
  En los párrafos, `{{tiempo}}` se sustituye por el tiempo transcurrido desde `tiempoDesde` hasta el día en que se lee.
- `propuesta`: la pregunta final con botones «Sí» y «No» (el «No» se escapa, como en el original).
  Al pulsar «Sí» aparece el mensaje de agradecimiento, cae una lluvia de flores y se envía el **Evento 1**
  (si EmailJS está configurado; si no, lo dice claramente). Con `obligatoria: true` no se puede pasar
  de página hasta responder.

Si un texto no cabe en la página, se reduce un poco su tamaño automáticamente (nunca se recorta ni se resume).

### Corazón de línea rosa

El separador con el corazón dibujado de «Una pequeña pregunta» está en `js/ornamentos.js` como `corazon`, sin cambios.
Se reutiliza en las páginas de capítulo y en la página final de cada libro, y en la nota de la biblioteca.

### Libros secretos (4 y 5)

Un libro con `titulo: ""` y sin páginas se muestra como secreto: portada gris lavanda sin título,
un pequeño candado y debajo la frase de `biblioteca.fraseSecreto` en `js/config.js`. No se puede abrir.
Cuando tenga contenido, dale título y páginas y se mostrará como los demás.

### Fondo de la biblioteca

`assets/img/fondo-biblioteca.svg` es una ilustración vectorial ligera (unos 17 KB comprimida) con estanterías,
faroles, flores y destellos. Se puede cambiar por otra imagen con el mismo nombre (mejor en formato WebP o
JPG optimizado si es una foto o ilustración pintada) o editando la ruta en `.escena` dentro de `css/estilos.css`.

### Negrita y cursiva en el texto

Dentro de cualquier texto de un libro puedes escribir `**así**` para negrita y `*así*` para cursiva
(el libro 2 lo usa en su epílogo).

## Limitaciones

- Contraseñas: la de la biblioteca (`config.js`, `contrasenaHash`) y la del libro 3 (`libro-03.js`, `candado`) no están escritas
  en el código, solo su huella SHA-256. Así nadie las lee mirando el código, pero no es seguridad de banco: un número de
  6 cifras se puede adivinar probando con un programa. Para cambiarlas hay que generar la huella nueva
  (SHA-256 de `biblioteca-romantica|biblioteca|CONTRASEÑA` o `biblioteca-romantica|libro-03|CONTRASEÑA`).
  El libro 3, una vez abierto, queda abierto hasta que se recarga la página.
  Lo mismo con los textos de los libros: GitHub Pages sirve todo públicamente.
- El progreso se guarda en el navegador (`localStorage`): no se sincroniza entre dispositivos y se
  pierde si se borran los datos del sitio.
- Los límites anti‑spam del navegador se pueden saltar; la protección real está en la lista de dominios permitidos
  y reCAPTCHA de EmailJS, y en el límite mensual del plan gratuito de EmailJS.
- Las fuentes se cargan desde Google Fonts; sin conexión se usan fuentes de respaldo.
