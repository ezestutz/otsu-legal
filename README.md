# otsu-legal

Términos y condiciones y Política de privacidad de Otsu, publicados con GitHub Pages:

- https://otsu-app.com/terminos
- https://otsu-app.com/privacidad (este es el link para la ficha de Google Play)
- https://otsu-app.com/soporte (ayuda y contacto; es el link de soporte para las tiendas)

La app abre estas direcciones (otsu-mobile `src/legal.ts`). Si cambiás un texto de forma importante,
subí `OTSU_LEGAL_VERSION` en el servidor para que la app pida aceptarlo de nuevo.

El contacto público es soporte@otsu-app.com, que reenvía al Gmail de Eze (ImprovMX, plan gratis; registros MX y SPF
en Route 53). Cambiar solo ese email no cambia la fecha de los textos ni `OTSU_LEGAL_VERSION`.

## Página de inicio

- `index.html` + `inicio.css` (las páginas legales usan `estilo.css`).
- **Links de las tiendas:** se cargan en `tiendas.js`. Con el link vacío el botón dice "Próximamente en";
  con el link cargado dice "Descargala en" y abre la tienda.
- Google revisa esta página para verificar la marca: tienen que seguir el nombre, el logo, qué hace la app,
  "Tu cuenta y tus datos" y los links a privacidad y términos.
- El precio y el mes gratis están escritos en `index.html`: si cambian en la app, hay que cambiarlos acá.
- Las capturas (`img/capturas/`) son de la app con datos de ejemplo.

## Links de los negocios (otsu-app.com/b/...)

Cada negocio comparte `https://otsu-app.com/b/<negocio>` (link y QR desde la app).

- **Con la app instalada**, el teléfono abre la app directo en Reservar de ese negocio y esta web no aparece.
  - Android: lo autoriza `.well-known/assetlinks.json`, que tiene que listar cada app con la huella SHA-256 de
    la clave que la firma. Hoy: `com.otsu.app` con la clave de subida, y `com.otsu.app.piloto` (APK de prueba)
    con la clave de depuración pública de React Native. **Al salir a producción:** sumar a `com.otsu.app` la
    huella de la **clave de firma de apps de Google Play** (Play Console > Otsu > Integridad de la app > Firma
    de apps, después de subir la primera versión) y borrar el bloque de `com.otsu.app.piloto`.
  - iPhone (Universal Links): falta `.well-known/apple-app-site-association`, que necesita el Team ID de la
    cuenta de Apple Developer. La app ya pide el dominio (otsu-mobile `app.config.ts`, `associatedDomains`).
    Cuando haya Team ID, crear el archivo (sin extensión) con:
    `{"applinks":{"details":[{"appIDs":["TEAMID.com.otsu.app"],"components":[{"/":"/b/*"}]}]}}`
- **Sin la app**, GitHub Pages muestra `404.html` (atiende cualquier dirección que no existe):
  - Mientras `tiendas.js` no tenga links: "Este negocio toma turnos con Otsu. La app sale muy pronto", con los
    botones "Próximamente". Nunca un error de Google Play.
  - Con el link de Android cargado: un Android va directo a Google Play con el negocio guardado en el
    referrer de instalación, y al abrir la app por primera vez entra a ese negocio.
  - Con el link de iPhone cargado: un iPhone va al App Store. Apple no guarda de dónde vino, así que después
    de instalar hay que abrir el link de nuevo.
  - Una computadora ve la página con los botones de las tiendas. Sin precios ni reservas en la web
    (regla de Eze, 16/12/2026).
