# otsu-legal

Términos y condiciones y Política de privacidad de Otsu, publicados con GitHub Pages:

- https://otsu-app.com/terminos
- https://otsu-app.com/privacidad (este es el link para la ficha de Google Play)

La app abre estas direcciones (otsu-mobile `src/legal.ts`). Si cambiás un texto de forma importante,
subí `OTSU_LEGAL_VERSION` en el servidor para que la app pida aceptarlo de nuevo.

## Links de los negocios (otsu-app.com/b/...)

- `.well-known/assetlinks.json`: le dice a Android que los links `https://otsu-app.com/b/<negocio>` los abre la app
  Otsu (`com.otsu.app`) directo, sin preguntar. Tiene que tener la huella SHA-256 de cada clave que firma la app:
  la clave de subida (ya está) y la **clave de firma de apps de Google Play**, que se copia de Play Console >
  Otsu > Prueba y lanzamiento > Configuración > Integridad de la app > Firma de apps, después de subir la primera versión.
- `404.html`: GitHub Pages la muestra para cualquier dirección que no existe, así que atiende `/b/<negocio>` cuando la app
  no está instalada: un Android va a Google Play con el negocio guardado (la app lo abre al instalarse) y una
  computadora o un iPhone ven "Reservá desde la app Otsu". Sin precios ni reservas en la web (regla de Eze, 16/12/2026).
