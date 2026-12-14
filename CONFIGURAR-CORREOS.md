# Cómo activar los correos de la biblioteca (EmailJS)

La biblioteca ya trae la integración con EmailJS hecha (archivo `js/notificaciones.js`).
No hay que programar nada: solo crear la cuenta, preparar dos plantillas y pegar 4 datos en `js/config.js`.

Te llegarán correos en dos casos:

- **A. Respuesta a una pregunta especial**: cuando se responde la pregunta final de un libro
  (ahora mismo, el «¡Sí quiero! 💛» del libro 3, «Una pequeña pregunta»).
- **B. Mensaje personal**: cuando se usa «Escríbeme» o «Responder con una carta» en la nota de la biblioteca.

Mientras falten datos, la web muestra «necesita configuración» y **no finge** que envió nada.

---

## 1. Qué cuenta crear

Una cuenta gratuita en **https://www.emailjs.com** (botón *Sign Up*). Puedes registrarte con el mismo
correo en el que quieres recibir los mensajes. El plan gratuito tiene un límite mensual de envíos
(consúltalo en *Account → Subscription*); para este uso suele sobrar.

## 2. Qué servicio configurar y 3. cómo conectar tu correo

1. En el panel: **Email Services → Add New Service**.
2. Elige tu proveedor (por ejemplo **Gmail**) y pulsa **Connect Account**.
   Se abre la ventana de Google: inicia sesión y acepta el permiso de enviar correos.
   *Tu contraseña la pone Google, nunca EmailJS ni la web.*
3. Pulsa **Create Service**. Verás un **Service ID** (algo como `service_xxxxxxx`). Cópialo.

## 4. Qué plantillas crear

Crea **dos plantillas** en **Email Templates → Create New Template** (el plan gratuito permite dos).

En **las dos**, en la pestaña *Settings* o en el panel derecho:

- **To Email**: tu dirección de correo. **Solo aquí**, nunca en el código de la web.
- **From Name**: por ejemplo `Biblioteca`.

### Contenido de las dos plantillas (A y B)

El cuerpo de las plantillas de EmailJS es HTML, así que los saltos de línea escritos a mano se pierden y
todo llega en una sola línea. Por eso la web envía el correo **ya maquetado** en una variable.

En **cada** plantilla:

- **Subject**: `{{asunto}}`
- **Content**: borra todo lo que haya y deja **solo** esta línea (con **tres** llaves a cada lado):

```
{{{contenido_html}}}
```

Si el editor tiene un modo de código (*Code* o `< >`), pégala ahí; si no, escríbela en el editor normal.
Con tres llaves EmailJS muestra el HTML tal cual; con dos se vería el código en vez del diseño.
La web escapa todo lo que escribe la persona, así que no se puede colar HTML ajeno en el correo.

El correo llega con un diseño sencillo: título, la pregunta (si la hay), el mensaje con sus párrafos
y la firma, y al pie la fecha. Las variables sueltas (`{{mensaje}}`, `{{firma}}`, `{{pregunta}}`,
`{{respuesta}}`, `{{libro}}`, `{{fecha}}`, `{{pagina}}`) siguen disponibles si prefieres armar tu propia plantilla.

Guarda cada una y copia su **Template ID** (algo como `template_xxxxxxx`).

> Las palabras entre llaves dobles son las variables que envía la web. Puedes cambiar el texto de
> alrededor, pero escribe las variables tal cual.

## 5. Qué identificadores y claves obtener

| Dato | Dónde está | ¿Es público? |
|---|---|---|
| **Public Key** | *Account → General → Public Key* | Sí. Está pensada para ir en la web. |
| **Service ID** | *Email Services* | Sí |
| **Template ID** (A y B) | *Email Templates* | Sí |
| Site key de reCAPTCHA (opcional) | Google reCAPTCHA | Sí |
| **Private Key** de EmailJS | *Account → General* | **No. Nunca la pegues en la web ni me la envíes.** |
| Secret key de reCAPTCHA (opcional) | Google reCAPTCHA | **No.** Va dentro del panel de EmailJS, no en el código. |
| Contraseña de tu correo | — | **Nunca** se usa ni se pide. |

La web no necesita la Private Key, así que no hace falta ningún servidor (backend):
todo funciona en GitHub Pages.

## 6. Dónde colocar cada dato

Abre `js/config.js` y rellena el bloque `emailjs` (entre las comillas):

```js
emailjs: {
  publicKey: "PEGA_AQUÍ_LA_PUBLIC_KEY",
  serviceId: "service_xxxxxxx",
  plantillas: {
    respuesta: "template_de_la_plantilla_A",
    mensaje:   "template_de_la_plantilla_B"
  },
  recaptchaSiteKey: "",   // opcional
  ...
}
```

Nada más. No hay que tocar otros archivos.

### Seguridad recomendada (en el panel de EmailJS)

- **Account → Security → Domains** (lista de dominios permitidos): añade tu dirección de GitHub Pages,
  por ejemplo `https://TU-USUARIO.github.io`, y para pruebas en tu PC `http://localhost:8080`.
  Así, aunque alguien copie la Public Key, no podrá enviar desde otra web.
- **No actives** la opción que exige la Private Key en todas las peticiones: la web no la usa
  (y no debe usarla), así que los envíos fallarían.
- **reCAPTCHA (opcional)**: crea claves *reCAPTCHA v2 «No soy un robot»* en
  https://www.google.com/recaptcha/admin con tu dominio. La *Site key* va en `recaptchaSiteKey`;
  la *Secret key* va en EmailJS, en la plantilla B → *Settings* → verificación reCAPTCHA.
  Activa reCAPTCHA solo en la plantilla B (la A se envía sola al pulsar «Sí» y no muestra casilla).

La web además limita los envíos (espera entre mensajes, máximo por hora, campo trampa para bots
y longitud máxima), configurable en `limites`.

## 7. Qué necesito que me pases

Solo si quieres que lo deje configurado yo:

1. La **Public Key**.
2. El **Service ID**.
3. Los dos **Template ID** (A y B).
4. (Opcional) la **Site key** de reCAPTCHA.
5. La dirección donde estará publicada la web (o el repositorio de GitHub), para revisar los dominios.

**No me envíes** la Private Key, la Secret key de reCAPTCHA ni ninguna contraseña. Tu dirección de
correo tampoco hace falta: se escribe solo en las plantillas de EmailJS.

## 8. Cómo comprobar que los correos llegan

Hazlo desde la web publicada (o desde un servidor local, ver README), **no** abriendo el archivo con
doble clic: si configuraste la lista de dominios, las pruebas desde un archivo local se rechazan.

1. Abre la biblioteca y entra con la contraseña.
2. Pulsa **Escríbeme**, escribe «Prueba 1», espera unos segundos y pulsa **Enviar**.
   - Si dice «Tu mensaje ha llegado», revisa tu bandeja de entrada **y la carpeta de spam**.
   - Si muestra un error, el texto indica la causa (datos incompletos, límite, servicio…).
3. Para la respuesta especial: lee el libro 3 hasta el final y pulsa «¡Sí quiero! 💛».
   Debe llegar el correo de la plantilla A. *Ojo: esto queda guardado como respondido en ese navegador.*
   Para repetir la prueba, abre la web en una ventana de incógnito.
4. En el panel de EmailJS, **Email History** muestra cada envío y si falló.

Hasta que no hagas esta prueba con tus datos reales, **no se puede afirmar que los correos funcionan**:
lo que está comprobado es que la web arma y envía la petición correctamente a EmailJS
(probado con un servidor simulado).

### Si algo falla

| Síntoma | Causa probable |
|---|---|
| «necesita configuración» | Falta algún dato en `js/config.js` o hay un error al copiarlo. |
| Error 400 / 422 | Template ID o Service ID mal copiados, o la plantilla no tiene «To Email». |
| Error 403 | El dominio no está en la lista permitida, o se activó la exigencia de Private Key. |
| No llega, pero dice enviado | Mira spam y *Email History* en EmailJS. |
