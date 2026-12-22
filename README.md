# otsu-legal

Términos y condiciones y Política de privacidad de Otsu, publicados con GitHub Pages:

- https://otsu-app.com/terminos
- https://otsu-app.com/privacidad (este es el link para la ficha de Google Play)

La app abre estas direcciones (otsu-mobile `src/legal.ts`). Si cambiás un texto de forma importante,
subí `OTSU_LEGAL_VERSION` en el servidor para que la app pida aceptarlo de nuevo.

## Página de inicio

- `index.html` + `inicio.css` (las páginas legales usan `estilo.css`).
- **Links de las tiendas:** se cargan en `tiendas.js`. Con el link vacío el botón dice "Próximamente en";
  con el link cargado dice "Descargala en" y abre la tienda.
- Google revisa esta página para verificar la marca: tienen que seguir el nombre, el logo, qué hace la app,
  "Tu cuenta y tus datos" y los links a privacidad y términos.
- El precio y el mes gratis están escritos en `index.html`: si cambian en la app, hay que cambiarlos acá.
- Las capturas (`img/capturas/`) son de la app con datos de ejemplo.
