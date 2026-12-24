// CloudFront Function, runtime cloudfront-js-2.0, evento viewer-request.
// S3 con OAC no resuelve carpetas: /categorias/galletas/ debe pedirse como .../index.html.
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  if (uri.endsWith('/')) {
    request.uri = uri + 'index.html';
    return request;
  }

  // Sin extensión: se redirige a la versión con barra final, la única canónica.
  if (!uri.split('/').pop().includes('.')) {
    var pares = [];
    for (var clave in request.querystring) {
      var item = request.querystring[clave];
      (item.multiValue || [item]).forEach(function (v) {
        pares.push(v.value === '' ? clave : clave + '=' + v.value);
      });
    }
    // Una sola barra inicial: "//otro-sitio" sería una redirección externa.
    var destino = uri.replace(/^\/+/, '/') + '/' + (pares.length ? '?' + pares.join('&') : '');
    return { statusCode: 301, statusDescription: 'Moved Permanently', headers: { location: { value: destino } } };
  }

  return request;
}
