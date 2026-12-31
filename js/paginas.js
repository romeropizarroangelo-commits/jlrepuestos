// JL Repuestos · páginas de contenido (cada repuesto y la lista completa). Sin datos de nadie: solo comodidad.
(function () {
  'use strict';

  // Botón «Compartir»: abre el menú de compartir del celular; en computadora copia el enlace.
  document.querySelectorAll('[data-compartir]').forEach(function (boton) {
    var texto = boton.querySelector('span') || boton, original = texto.textContent;
    boton.addEventListener('click', function () {
      var datos = { title: document.title, text: boton.getAttribute('data-compartir') || document.title, url: location.href.split('#')[0] };
      var aviso = function (t) { texto.textContent = t; setTimeout(function () { texto.textContent = original; }, 2200); };
      if (navigator.share) { navigator.share(datos).catch(function () {}); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(datos.url).then(function () { aviso('Enlace copiado'); }, function () { aviso('No se pudo copiar'); });
      } else { window.prompt('Copia el enlace:', datos.url); }
    });
  });

  // Lista completa: filtro por nombre o código (sin tildes, espacios, guiones ni puntos).
  var filtro = document.getElementById('filtro');
  if (filtro) {
    var limpio = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
    var soloCodigo = function (s) { return limpio(s).replace(/[^a-z0-9]/g, ''); };
    var filas = [].slice.call(document.querySelectorAll('.lista li')).map(function (li) {
      var t = limpio(li.textContent + ' ' + (li.getAttribute('data-c') || '')); return { li: li, texto: t, junto: t.replace(/[^a-z0-9]/g, '') };
    });
    var secciones = [].slice.call(document.querySelectorAll('.marca-sec'));
    var info = document.getElementById('filtro-info'), marcas = document.querySelector('.marcas');
    var aplicar = function () {
      var q = limpio(filtro.value.trim()), palabras = q.split(/\s+/).filter(Boolean), junto = soloCodigo(q), n = 0;
      filas.forEach(function (f) {
        var ok = !q || palabras.every(function (p) { return f.texto.indexOf(p) >= 0; }) || (junto.length >= 3 && f.junto.indexOf(junto) >= 0);
        f.li.hidden = !ok; if (ok) n++;
      });
      secciones.forEach(function (s) { s.hidden = !s.querySelector('.lista li:not([hidden])'); });
      if (marcas) marcas.hidden = !!q;
      info.textContent = !q ? '' : n === 0 ? 'No encontramos repuestos con «' + filtro.value.trim() + '». Escríbenos por WhatsApp y lo buscamos.' : n === 1 ? '1 repuesto encontrado' : n + ' repuestos encontrados';
    };
    filtro.addEventListener('input', aplicar);
    var pedido = new URLSearchParams(location.search).get('q');
    if (pedido) { filtro.value = pedido; aplicar(); }
  }
})();
