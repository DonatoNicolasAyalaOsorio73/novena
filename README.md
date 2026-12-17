# Fiesta Navideña (juego principal en la raíz)

La raíz del sitio es ahora **Fiesta Navideña**: trivia fácil de Navidad y cultura general, mímica (un jugador actúa y los demás adivinan) y votaciones locas, con podios parciales y final con premios calculados con los datos reales de la partida. El Desafío Bíblico sigue disponible en `biblico/`.

- Archivos: `index.html`, `nav.css`, `nav.js`, `nav-content.js`, `nav-config.js` (reglas de la sala) y la capa P2P `rtdb-shim.js`.
- Prueba local de 4 navegadores (anfitrión + 3 jugadores, 8 rondas): `tests/e2e-nav.cjs`.

# Modo actual: P2P sin cuentas (publicado)

La versión publicada **no usa Firebase**: `rtdb-shim.js` implementa la API que usa `app.js` y el navegador del anfitrión actúa como servidor de la sala; los jugadores se conectan por WebRTC con el broker gratuito de PeerJS (`vendor/peerjs.min.js`). No hay cuentas, claves ni base de datos que configurar.

- El anfitrión debe mantener su pestaña abierta durante la partida (si la recarga, la sala se restaura desde su navegador).
- Las reglas básicas (solo el anfitrión controla el estado, una respuesta por jugador y pregunta, plazo del servidor) se aplican en el navegador del anfitrión, no en un servidor independiente.
- Prueba local de 3 navegadores y 20 rondas: `tests/e2e-p2p.cjs` (requiere `peer` y `playwright-core`).
- El código de Firebase (`vendor/firebase-*`, `database.rules.json`, guía) se conserva por si luego se quiere migrar: basta restaurar los scripts de Firebase en `index.html` y rellenar `firebase-config.js`.

---

# Desafío Bíblico · Cristo en nosotros

Juego web original de preguntas y reflexión cristiana para proyectar desde un computador y jugar desde celulares. 20 afirmaciones, 77 versículos íntegros RV1909, explicaciones y aplicaciones cotidianas.

## Publicación gratuita (GitHub Pages + Firebase Spark)

No hace falta servidor propio, npm ni compilación para publicar. Firebase es el backend real; GitHub Pages sirve los archivos estáticos.

1. En [Firebase Console](https://console.firebase.google.com/) crea un proyecto nuevo (plan **Spark**, sin vincular cuenta de facturación; Analytics es opcional).
2. En **Configuración del proyecto → Tus apps → Web (</>)** registra una aplicación web. No necesitas Firebase Hosting.
3. En **Authentication → Sign-in method**, activa **Anonymous / Anónimo** y guarda.
4. En **Realtime Database → Create database**, selecciona una ubicación y empieza en modo bloqueado. Copia la URL exacta mostrada en la consola.
5. En la pestaña **Rules** de Realtime Database, reemplaza todo por el contenido de **database.rules.json** y publica las reglas. No actives reglas públicas de prueba ni Firestore.
6. Edita `firebase-config.js`: copia el objeto de configuración de la app web (apiKey, authDomain, projectId, appId y databaseURL exacta). Deja `USE_EMULATORS = false`. Son identificadores públicos de la aplicación web, no credenciales administrativas. Nunca incluyas una cuenta de servicio ni una clave privada.
7. En GitHub crea un repositorio **público**, por ejemplo `desafio-biblico`. Descomprime el ZIP y sube los archivos de dentro de la carpeta `desafio-biblico` a la raíz (no subas node_modules). En Settings → Pages → Build and deployment selecciona Deploy from a branch → main → /(root) → Save.
8. Abre la URL que aparezca en Pages, normalmente `https://donatonicolasayalaosorio73.github.io/novena/` si ese es tu usuario y repositorio. En Firebase Authentication → Settings → Authorized domains, agrega el dominio `donatonicolasayalaosorio73.github.io` si es necesario (sin https ni ruta). Verifica que la conexión cambie a En línea.
9. Abre el juego en un computador como anfitrión. Desde otro celular escanea el QR usando su cámara o comparte el enlace. Los participantes no requieren cuenta.

Referencia: https://firebase.google.com/docs/database/web/start · https://firebase.google.com/docs/auth/web/anonymous-auth · https://firebase.google.com/docs/database/security · https://docs.github.com/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Cómo dirigir la actividad

- Proyecta el navegador anfitrión y crea sala. El PIN aleatorio tiene seis dígitos; los celulares se conectan automáticamente al mismo proyecto real.
- Define 15, 20, 30, 45, 60, 90 o 120 segundos. Inicia cuando todos estén dentro. No se admiten nuevos participantes después del inicio; volver a cargar en la misma pestaña permite recuperar su sesión.
- Cada jugador selecciona una de tres opciones: verdad bíblica, creencia humana o verdad a medias. La última contiene una premisa verdadera y una conclusión incorrecta.
- El anfitrión puede cerrar una pregunta antes del plazo; de lo contrario se cierra automáticamente. La respuesta se muestra junto con los pasajes completos y la explicación.
- Una respuesta correcta da de 500 a 1.000 puntos según la velocidad; incorrecta, ausente o fuera de tiempo da cero. Los empates se ordenan por nombre, luego por identificador.
- El anfitrión decide cuándo continuar para dejar tiempo al debate. Tras la pregunta 20 se muestra el podio y el ranking.
- Al terminar, pulsa Cerrar sala para eliminar los datos de esa partida. Si una sala se abandona sin cerrar quedará almacenada: elimínala desde la consola Firebase cuando ya no la necesites. La sesión del anfitrión sobrevive a una recarga de la misma pestaña, no al cierre definitivo de su sesión de navegador.

## Seguridad y límites reales

Firebase Authentication anónima distingue sesiones. Las reglas impiden listar todas las salas, modificar la fase sin ser anfitrión, votar por otra identidad, repetir votos y responder fuera del tiempo. Las respuestas individuales solo las leen su dueño y el anfitrión; los nombres y resultados agregados están disponibles para usuarios autenticados que conozcan el PIN. No solicites datos personales: usa apodos. Aunque la puntuación se calcula desde las respuestas confirmadas, el anfitrión es una autoridad de confianza y puede editar el estado; no es un sistema antitrampas para competiciones con premios. El banco de preguntas está en el código público, igual que cualquier sitio estático. Los PIN sirven para conveniencia, no son secretos fuertes ni autentican a personas. Este es un juego para grupos de confianza.

El plan Spark tiene cuotas y límites de conexiones, almacenamiento y transferencia; consulta https://firebase.google.com/pricing y mantén el proyecto sin facturación. El juego necesita Internet. Si el anfitrión pierde la conexión, el reloj sigue visible pero el cierre y los resultados esperan su reconexión. Se recomienda un grupo pequeño o mediano y probar en la red del evento.

## Pruebas locales sin facturación

Requisitos: Node.js 20+ y Java 21 para los emuladores. En una terminal:
```sh
npm ci
npm test
npm run emulator
```
En otra terminal, cambia temporalmente `USE_EMULATORS` a `true` en firebase-config.js y ejecuta:
```sh
python -m http.server 8080
```
Visita http://localhost:8080 en dos ventanas privadas independientes o perfiles separados. El emulador es un backend Firebase real local, no una simulación de la interfaz. Para pruebas automatizadas, instala Playwright con `npm install --no-save playwright`, ejecuta `npx playwright install chromium` y `node tests/browser.cjs` mientras ambos servicios están activos. Devuelve USE_EMULATORS a false antes de publicar.

## Contenido y archivos

- index.html, style.css, app.js, logic.js: interfaz, sincronización y puntuación.
- questions.js: banco de 20 preguntas y textos completos.
- firebase-config.js: configuración de tu app.
- database.rules.json, firebase.json: reglas y entorno local.
- vendor/: Firebase JS SDK 10.14.1 (Apache 2.0) y QRCode.js 1.0.0 (MIT).
- tests/: pruebas de lógica y de navegador.
- guia.html: guía accesible desde la web.
- TEXTOS-Y-LICENCIAS.md: atribución del contenido.

Los textos se extrajeron del archivo de versículos de eBible.org: https://ebible.org/Scriptures/spaRV1909_vpl.zip, en la edición de dominio público https://ebible.org/spaRV1909/. Se conservan la ortografía histórica y la numeración. Las interpretaciones y ejemplos son explicaciones del juego, no parte de la Biblia. Algunas afirmaciones fueron reformuladas para distinguir con más precisión las tres categorías; se mantienen los veinte temas originales.
