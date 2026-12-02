/* R235 · Detalles navideños del Panel de Socios (del 1 de diciembre al 6 de enero).
   Luces bajo la barra de arriba, gorro al robot del Mensaje del día, saludo de temporada,
   nieve sobre los bloques y una nevada suave. Fuera de temporada no hace nada. */
(function () {
  'use strict';
  var hoy = new Date(), m = hoy.getMonth() + 1, d = hoy.getDate();
  var forzar = /[?&]navidad=1\b/.test(location.search);
  if (!forzar && !(m === 12 || (m === 1 && d <= 6))) return;
  var D = document;
  D.documentElement.classList.add('navidad');
  var quieto = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ROJO = '#d71920', VERDE = '#1a7f3c', ORO = '#e0a526', AZUL = '#1f6fd1', COL = [ROJO, VERDE, ORO, AZUL];

  function luces() {
    var n = 22, w = 1000, cable = '', focos = '';
    for (var k = 0; k <= 80; k++) { var x = k * w / 80, y = 4 + Math.abs(Math.sin(k / 80 * Math.PI * 7)) * 8; cable += (k ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1) + ' '; }
    for (var i = 0; i < n; i++) {
      var t = (i + .5) / n, fx = t * w, fy = 4 + Math.abs(Math.sin(t * Math.PI * 7)) * 8;
      focos += '<g class="nv-foco f' + (i % 4 + 1) + '"><rect x="' + (fx - 2.5) + '" y="' + (fy - 1) + '" width="5" height="4" rx="1" fill="#55606e"/><ellipse cx="' + fx + '" cy="' + (fy + 8) + '" rx="4" ry="6" fill="' + COL[i % 4] + '"/></g>';
    }
    return '<svg viewBox="0 0 1000 26" preserveAspectRatio="none" aria-hidden="true"><path d="' + cable + '" fill="none" stroke="#3a4654" stroke-width="1.3" vector-effect="non-scaling-stroke"/>' + focos + '</svg>';
  }
  var GORRO = '<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M14 78 C 26 34, 62 6, 98 20 C 104 34, 100 50, 92 76 Z" fill="' + ROJO + '"/>' +
    '<path d="M98 20 C 110 26, 114 40, 108 52" fill="none" stroke="' + ROJO + '" stroke-width="12" stroke-linecap="round"/>' +
    '<circle cx="107" cy="58" r="11" fill="#fff" stroke="#e4e9ef" stroke-width="1.5"/><rect x="4" y="70" width="100" height="22" rx="11" fill="#fff" stroke="#e4e9ef" stroke-width="1.5"/></svg>';
  function copo(x, y, r, c) {
    var s = '';
    for (var a = 0; a < 3; a++) s += '<line x1="' + (x - r) + '" y1="' + y + '" x2="' + (x + r) + '" y2="' + y + '" transform="rotate(' + (a * 60) + ' ' + x + ' ' + y + ')"/>';
    return '<g stroke="' + c + '" stroke-width="1.6" stroke-linecap="round">' + s + '</g>';
  }
  var COPOS = '<svg viewBox="0 0 58 40" aria-hidden="true">' + copo(10, 12, 7, AZUL) + copo(34, 26, 9, AZUL) + copo(50, 8, 5, AZUL) + '</svg>';
  var PINO = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1 L11 6 H9 L12 10 H2 L5 6 H3 Z" fill="' + VERDE + '"/><rect x="6" y="10" width="2" height="3" fill="#8a5a2b"/><circle cx="7" cy="1.4" r="1.2" fill="' + ORO + '"/></svg>';
  function nieve(alto, borde) {
    var p = 'M0 ' + alto + ' V3 ', w = 200;
    for (var x = 0; x <= w; x += 20) p += 'Q' + (x + 10) + ' ' + (x % 40 ? 9 : 5) + ' ' + (x + 20) + ' 3 ';
    return '<svg viewBox="0 0 200 ' + alto + '" preserveAspectRatio="none" aria-hidden="true"><path d="' + p + 'V' + alto + ' Z" fill="#fff"' + (borde ? ' stroke="#dfe6ee" stroke-width="1" vector-effect="non-scaling-stroke"' : '') + '/></svg>';
  }

  // El gorro va encima de la cabeza del robot sin mover el robot de su lugar (se mide su posición).
  function ponerGorro(md, img, g) {
    var r = img.getBoundingClientRect(), c = md.getBoundingClientRect();
    if (!r.width) { if (!img.complete) img.addEventListener('load', pedir, { once: true }); return; }
    g.style.left = (r.left - c.left + r.width * .30).toFixed(1) + 'px';
    g.style.top = (r.top - c.top - r.height * .15).toFixed(1) + 'px';
    g.style.width = (r.width * .52).toFixed(1) + 'px';
  }
  function adornar() {
    var top = D.querySelector('#app .topbar');
    if (top && !top.querySelector(':scope > .nv-luces')) { var l = D.createElement('div'); l.className = 'nv-luces'; l.setAttribute('aria-hidden', 'true'); l.innerHTML = luces(); top.appendChild(l); }
    var md = D.querySelector('.sxg-msgdia');
    if (md) {
      var img = md.querySelector('img.sxg-msgdia-robot');
      var g = md.querySelector(':scope > .nv-gorro');
      if (img && !g) { g = D.createElement('span'); g.className = 'nv-gorro'; g.setAttribute('aria-hidden', 'true'); g.innerHTML = GORRO; md.appendChild(g); }
      if (img && g) ponerGorro(md, img, g);
      if (!md.querySelector('.nv-copos')) { var c = D.createElement('span'); c.className = 'nv-copos'; c.setAttribute('aria-hidden', 'true'); c.innerHTML = COPOS; md.appendChild(c); }
    }
    var sal = D.querySelector('.sxg-saludo > div');
    if (sal && !sal.querySelector('.nv-fiestas')) { var f = D.createElement('span'); f.className = 'nv-fiestas'; f.innerHTML = '<i>' + PINO + '</i>¡Felices fiestas! Gracias por vender con Sublicuentas'; sal.appendChild(f); }
    var kp = D.querySelectorAll('.sxg-kpi');
    for (var i = 0; i < kp.length; i++) if (!kp[i].querySelector(':scope > .nv-nieve')) { var n = D.createElement('span'); n.className = 'nv-nieve'; n.setAttribute('aria-hidden', 'true'); n.innerHTML = nieve(11, false); kp[i].appendChild(n); }
    var bar = D.querySelector('.sx-bottom-bar');
    if (bar && !bar.querySelector(':scope > .nv-nieve-barra')) { var b = D.createElement('span'); b.className = 'nv-nieve-barra'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = nieve(9, true); bar.appendChild(b); }
  }
  var pend = false;
  function pedir() { if (pend) return; pend = true; requestAnimationFrame(function () { pend = false; adornar(); }); }
  function iniciar() {
    adornar();
    new MutationObserver(pedir).observe(D.body, { childList: true, subtree: true });
    addEventListener('resize', pedir);
    if (!quieto) nevada();
  }

  // Nevada suave: pocos copos, encima del contenido pero sin recibir toques; se pausa si la pestaña no se ve.
  function nevada() {
    var cv = D.createElement('canvas'); cv.className = 'nv-nevada'; cv.setAttribute('aria-hidden', 'true'); D.body.appendChild(cv);
    var cx = cv.getContext && cv.getContext('2d'); if (!cx) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1), W = 0, H = 0, copos = [];
    function medir() { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    medir(); addEventListener('resize', medir);
    var cant = W < 700 ? 18 : 30;
    for (var i = 0; i < cant; i++) copos.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, v: .25 + Math.random() * .6, f: Math.random() * 6.28, a: .25 + Math.random() * .35 });
    var corriendo = false;
    function cuadro() {
      if (D.hidden) { corriendo = false; return; }
      cx.clearRect(0, 0, W, H);
      for (var j = 0; j < copos.length; j++) {
        var p = copos[j]; p.y += p.v; p.f += .015; p.x += Math.sin(p.f) * .3;
        if (p.y > H + 4) { p.y = -4; p.x = Math.random() * W; }
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.2832); cx.fillStyle = 'rgba(120,160,205,' + p.a.toFixed(2) + ')'; cx.fill();
      }
      requestAnimationFrame(cuadro);
    }
    function arrancar() { if (!corriendo && !D.hidden) { corriendo = true; requestAnimationFrame(cuadro); } }
    D.addEventListener('visibilitychange', arrancar); arrancar();
  }

  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
