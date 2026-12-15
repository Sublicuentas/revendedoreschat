// R235 · Detalles navideños del Panel de Socios: solo en temporada, decorativos y cargados con caché nueva.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const R = (f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
test('navidad: temporada 1 dic – 6 ene, sin tocar botones, sin difuminados', () => {
  const js = R('assets/navidad.js'), css = R('assets/navidad.css');
  assert.match(js, /if \(!forzar && !\(m === 12 \|\| \(m === 1 && d <= 6\)\)\) return;/);
  assert.match(css, /\.nv-nevada\{position:fixed;inset:0;z-index:40;pointer-events:none\}/);
  assert.doesNotMatch(css, /gradient\(/);
  assert.doesNotMatch(js, /Naara|Libni/);
});
test('navidad: index y service worker la cargan', () => {
  const html = R('index.html'), sw = R('service-worker.js');
  assert.match(html, /assets\/navidad\.css\?v=20261201-r235/);
  assert.match(html, /<script src="assets\/navidad\.js\?v=20261201-r235" defer><\/script>/);
  assert.match(sw, /const CACHE='sublicuentas-socios-r2[3-9][0-9]-[a-z]+';/);
  assert.match(sw, /'\.\/assets\/navidad\.css','\.\/assets\/navidad\.js'/);
});
test('navidad en la entrada: gorro al robot, saludo navideño y un reno que cruza una sola vez', () => {
  const js = R('assets/navidad.js'), css = R('assets/navidad.css');
  assert.match(js, /if \(!renoListo && !quieto\) \{\n      renoListo = true;/);
  assert.match(js, /'¡Feliz Navidad! 🎄'/);
  assert.match(css, /\.nv-reno i\{display:block;animation:nvRenoY \.6s cubic-bezier\(\.3,0,\.7,1\) 6\}/);
  assert.match(css, /\.nv-reno\{position:fixed;[^}]*pointer-events:none;animation:nvRenoX 3\.6s linear both\}/);
});
