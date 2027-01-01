/* R235 · Detalles navideños del Panel de Socios (R291: solo en diciembre; en enero ya no sale).
   Luces bajo la barra de arriba, gorro al robot del Mensaje del día, saludo de temporada,
   nieve sobre los bloques y una nevada suave. Fuera de temporada no hace nada. */
(function () {
  'use strict';
  var hoy = new Date(), m = hoy.getMonth() + 1, d = hoy.getDate();
  var forzar = /[?&]navidad=1\b/.test(location.search);
  if (!forzar && !(m === 12)) return; // R291: solo diciembre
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
    adornarLogin();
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
  // Reno: cuerpo café, astas, nariz roja; mira a la derecha.
  var RENO = '<svg viewBox="0 0 120 100" aria-hidden="true">' +
    '<path d="M70 18 L62 4 M66 12 L58 10 M70 18 L76 3 M73 10 L82 6" stroke="#7a4b23" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
    '<path d="M86 18 L84 4 M85 11 L78 8 M86 18 L94 5 M90 11 L98 10" stroke="#7a4b23" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
    '<ellipse cx="54" cy="58" rx="30" ry="18" fill="#a0652f"/><ellipse cx="50" cy="62" rx="16" ry="9" fill="#d9b48a"/>' +
    '<path d="M70 50 Q76 36 80 30" stroke="#a0652f" stroke-width="14" stroke-linecap="round" fill="none"/>' +
    '<ellipse cx="86" cy="26" rx="15" ry="12" fill="#a0652f"/><ellipse cx="99" cy="30" rx="8" ry="6" fill="#d9b48a"/>' +
    '<circle cx="106" cy="29" r="5.5" fill="' + ROJO + '"/><circle cx="104.5" cy="27.5" r="1.6" fill="#fff" opacity=".7"/>' +
    '<circle cx="88" cy="22" r="2.6" fill="#13243a"/><circle cx="88.8" cy="21.2" r=".9" fill="#fff"/>' +
    '<path d="M74 16 Q70 10 74 12" fill="#a0652f"/><path d="M75 22 Q66 18 72 26" fill="#7a4b23"/>' +
    '<path d="M70 44 Q86 48 76 54" stroke="' + ROJO + '" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="76" cy="56" r="3.4" fill="' + ORO + '"/>' +
    '<path d="M34 72 L26 92 M44 74 L42 94 M66 72 L72 92 M74 70 L86 88" stroke="#7a4b23" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M24 52 Q16 46 20 56" stroke="#a0652f" stroke-width="6" stroke-linecap="round" fill="none"/></svg>';
  var COPO_G = '<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="#9fbde0" stroke-width="2" stroke-linecap="round" fill="none">' +
    [0, 60, 120].map(function (a) { return '<g transform="rotate(' + a + ' 20 20)"><line x1="20" y1="2" x2="20" y2="38"/><path d="M15 7 L20 11 L25 7 M15 33 L20 29 L25 33"/></g>'; }).join('') + '</g></svg>';
  var renoListo = false;
  function adornarLogin() {
    var lg = D.getElementById('login');
    if (!lg || lg.classList.contains('hide') || !lg.offsetParent && getComputedStyle(lg).position !== 'fixed') return;
    var peek = lg.querySelector('.login-peek');
    if (peek && !peek.querySelector('.nv-gorro-login')) { var g = D.createElement('span'); g.className = 'nv-gorro-login'; g.setAttribute('aria-hidden', 'true'); g.innerHTML = GORRO; peek.appendChild(g); }
    var bub = D.getElementById('loginBubble');
    if (bub && !bub.dataset.nv) { bub.dataset.nv = '1'; var F = ['¡Feliz Navidad! 🎄', '¡Felices fiestas! 🎁', '¡Jo, jo, jo! 🎅', '¡Feliz Navidad! ⛄']; bub.textContent = F[Math.floor(Date.now() / 864e5) % F.length]; }
    var card = lg.querySelector('.login-card');
    if (card && !card.querySelector(':scope > .nv-nieve-card')) { var n = D.createElement('span'); n.className = 'nv-nieve-card'; n.setAttribute('aria-hidden', 'true'); n.innerHTML = nieve(12, false); card.appendChild(n); }
    var stage = lg.querySelector('.login-stage');
    if (stage && !lg.querySelector('.nv-copo-grande')) {
      [['left:-6%;top:10%;width:46px', 0], ['right:-4%;top:34%;width:34px', -4], ['left:4%;bottom:6%;width:28px', -8]].forEach(function (c) {
        var e = D.createElement('span'); e.className = 'nv-copo-grande'; e.setAttribute('aria-hidden', 'true'); e.style.cssText = c[0] + ';animation-delay:' + c[1] + 's'; e.innerHTML = COPO_G; stage.appendChild(e);
      });
    }
    if (!renoListo && !quieto) {
      renoListo = true;
      setTimeout(function () {
        var r = D.createElement('div'); r.className = 'nv-reno'; r.setAttribute('aria-hidden', 'true'); r.innerHTML = '<i>' + RENO + '</i>';
        D.body.appendChild(r); setTimeout(function () { r.remove(); }, 3800);
      }, 900);
    }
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
