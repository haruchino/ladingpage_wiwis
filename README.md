# Sitio web de Wiwis

Catálogo de pastelería de Wiwis, que empieza con galletas. Está hecho con Astro y TypeScript, y se compila a archivos estáticos en `dist/` para S3 y CloudFront.

## Comandos

Requiere Node.js 22.23.4 o superior.

```sh
npm install
npm run dev       # desarrollo en http://localhost:4321
npm run build     # revisa tipos y compila en dist/
npm run preview   # sirve dist/
npm test          # filtros, mensajes, horario y función de CloudFront
npm run deploy    # compila, sube a S3 e invalida CloudFront
```

## Carpetas

```
src/
  data/         lo que cambia el negocio: productos, zonas, horario, reseñas, textos legales
  styles/       tokens.css (colores y letras de la marca) y global.css
  components/   secciones y piezas de la página
  pages/        rutas: /, /categorias/x/, /ocasiones/x/, /legales/x/, 404, robots.txt, sitemap.xml
  lib/          lógica sin interfaz: filtros, mensajes de WhatsApp, horario
  scripts/      interacción en el navegador
  assets/       logo, letras y fotos de galletas
deploy/         caché, cabeceras, función de CloudFront y script de publicación
```

## Antes de publicar

1. En `src/data/sitio.ts`, pon el número de WhatsApp, el horario y el servicio de correo.
2. En `src/data/productos.ts` y `src/data/zonas.ts`, marca `confirmado: true` lo que sí vendes y pon los precios.
3. En `src/data/legales.ts`, completa y revisa los textos, y márcalos como confirmados.
4. En `src/data/sitio.ts`, cambia `borrador` a `false`. Se oculta todo lo no confirmado y los buscadores pueden indexar el sitio.

## Agregar productos

Copia un producto en `src/data/productos.ts`. Para usar una foto, guárdala en `src/assets/galletas/` y escribe su nombre en `foto`; Astro genera los tamaños.

Para una línea nueva, como tortas, agrégala en `src/data/categorias.ts` y en `CategoriaId` (`src/data/tipos.ts`). Su página y su filtro aparecen cuando tenga productos.

## Cambiar el logo

Reemplaza los archivos de `src/assets/marca/` y los íconos de `public/` conservando los nombres. La casita grande está en `src/components/Portada.astro` y la imagen para compartir es `public/og.png` (1200 × 630).

## Publicar en AWS

Se configura una sola vez:

1. Crea un bucket de S3 privado, solo para este sitio, y una distribución de CloudFront que lo use como origen con Origin Access Control (OAC).
2. En la distribución, pon `index.html` como *Default root object*.
3. Crea una CloudFront Function con `deploy/cloudfront-function.js` (runtime `cloudfront-js-2.0`), publícala y asóciala al evento *Viewer request* del comportamiento por defecto.
4. Aplica el resto de `deploy/cloudfront-headers.json`: comportamientos, páginas de error y cabeceras. El bloque `responseHeadersPolicy` se puede crear así:

   ```sh
   node -p "JSON.stringify(require('./deploy/cloudfront-headers.json').responseHeadersPolicy)" > /tmp/politica.json
   aws cloudfront create-response-headers-policy --response-headers-policy-config file:///tmp/politica.json
   ```

   Si activas las novedades por correo, agrega el dominio del proveedor a `form-action` en esa política.
5. Copia `.env.example` como `.env` y complétalo.

En cada publicación, `npm run deploy` compila y ejecuta estos comandos:

```sh
aws s3 sync dist/assets "s3://$S3_BUCKET/assets" --cache-control "public, max-age=31536000, immutable"
aws s3 sync dist "s3://$S3_BUCKET" --delete --exclude "assets/*" --exclude "*.png" --exclude "*.svg" --cache-control "no-cache"
aws s3 sync dist "s3://$S3_BUCKET" --exclude "*" --include "*.png" --include "*.svg" --exclude "assets/*" --cache-control "public, max-age=86400"
aws cloudfront create-invalidation --distribution-id "$CLOUDFRONT_ID" --paths "/*"
```
