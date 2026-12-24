# Landing page de Wiwis

Página estática, sin paso de compilación. Todo lo que se publica está en `site/`.

## Cambiar datos

Edita `site/config.js`: número de WhatsApp, precio, presentación y foto. Lo que esté vacío aparece en la página como "Pendiente", así que complétalo antes de publicar.

## Cambiar el logo

Reemplaza estos archivos conservando el nombre:

- `site/img/logo-horizontal.svg`: cabecera
- `site/img/logo-blanco-para-fondo-rosado.svg`: pie de página
- `site/img/icono.svg` y `site/img/icono.png`: ícono de la pestaña y del celular

La casita grande de la portada está dibujada dentro de `site/index.html`. Los colores están al inicio de `site/styles.css`.

## Verla en tu computadora

```sh
python3 -m http.server 8000 --directory site
```

Luego abre http://localhost:8000.

## Publicar en CloudFront

Necesitas un bucket de S3 privado y una distribución de CloudFront que lo use como origen (con Origin Access Control) y tenga `index.html` como *Default root object*. Después, para cada publicación:

```sh
aws s3 sync site/ s3://NOMBRE_DEL_BUCKET --delete
aws cloudfront create-invalidation --distribution-id ID_DE_DISTRIBUCION --paths "/*"
```

`--delete` borra del bucket lo que no esté en `site/`, así que usa un bucket solo para esta página.
