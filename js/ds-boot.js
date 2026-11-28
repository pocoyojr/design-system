/*! ds-boot.js — tempel INLINE di <head> (sebelum ds.css selesai dimuat) agar tema terpasang sebelum paint, tanpa kedip.
 *  Membaca pilihan terakhir yang disimpan ds.js (app_look + appThemeMode). Default: Soft · Navy Blue · Squared · Light sidebar. */
(function () {
  var r = document.documentElement, L = null;
  try { L = JSON.parse(localStorage.getItem('app_look') || 'null'); } catch (e) {}
  var v = (L && L.vars) || {};
  Object.keys(v).forEach(function (k) { if (k.indexOf('--') === 0) r.style.setProperty(k, v[k]); });
  r.setAttribute('data-ui', (L && L.style) || r.getAttribute('data-ui') || 'soft');
  r.setAttribute('data-shape', (L && L.shape) || r.getAttribute('data-shape') || 'squared');
  r.setAttribute('data-sb', (L && L.sidebar) || r.getAttribute('data-sb') || 'light');
  try { if (localStorage.getItem('appThemeMode') === 'dark') r.classList.add('dark-mode'); } catch (e) {}
})();
