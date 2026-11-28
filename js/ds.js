/*! ds.js — Navy Design System, perilaku komponen tanpa framework (vanilla JS, ES2018).
 *  Diturunkan dari kode React aplikasi sumber. Muat di akhir <body> setelah ds.css.
 *  Isi: theme engine (palet · style · shape · sidebar · dark), rsPop (dialog + toast), dan perilaku deklaratif
 *  lewat atribut data-ds-* (menu, sidebar, modal, tab, dropdown cari, filter, dropzone, password, dll).
 *  API global: window.DS, window.rsPop, rsOk, rsErr, rsAsk.
 */
(function () {
  'use strict';
  var root = document.documentElement;
  var ls = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? (d === undefined ? null : d) : v; } catch (e) { return d === undefined ? null : d; } },
    set: function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} },
    json: function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  };
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  // ======================= PALET (40 palet, persis dari sumber) =======================
  var UI_THEMES = [
    // the app default — the Navy Blue base theme (css-styles.md :root), exact tokens incl. its dark + hover shades
    { id:'Navy',  name:'Navy Blue',            primary:'#001f3f', secondary:'#003366', bg:'#f5f5f5', card:'#FFFFFF', accent:'#0074D9', onAccent:'#FFFFFF', dark:'#001529', hover:'#002a52' },
    // Section 1 — Classic enterprise
    { id:'UI 1',  name:'Enterprise Navy',      primary:'#1E3A5F', secondary:'#4F6D8C', bg:'#F7F9FC', card:'#FFFFFF', accent:'#5B8DEF', onAccent:'#FFFFFF' },
    { id:'UI 2',  name:'Graphite & Cyan',      primary:'#2C313C', secondary:'#49515F', bg:'#F5F7FA', card:'#FFFFFF', accent:'#00B8D9', onAccent:'#FFFFFF' },
    { id:'UI 3',  name:'Forest Executive',     primary:'#234E52', secondary:'#52796F', bg:'#F8FAF8', card:'#FFFFFF', accent:'#84A98C', onAccent:'#FFFFFF' },
    { id:'UI 4',  name:'Walnut & Sand',        primary:'#4E3D32', secondary:'#7B6855', bg:'#FAF7F2', card:'#FFFFFF', accent:'#C49A6C', onAccent:'#FFFFFF' },
    { id:'UI 5',  name:'Emerald Corporate',    primary:'#0F766E', secondary:'#4CAF94', bg:'#F5FBFA', card:'#FFFFFF', accent:'#22C55E', onAccent:'#FFFFFF' },
    { id:'UI 6',  name:'Mocha Executive',      primary:'#5B4636', secondary:'#8B7355', bg:'#FCFAF7', card:'#FFFFFF', accent:'#D4A373', onAccent:'#FFFFFF' },
    { id:'UI 7',  name:'Charcoal & Soft Gold', primary:'#2B2F36', secondary:'#4A4F57', bg:'#F7F7F7', card:'#FFFFFF', accent:'#D4AF37', onAccent:'#222222' },
    // Section 2 — Latest SaaS 2026
    { id:'UIv1', name:'Zinc & Sky',           primary:'#18181B', secondary:'#3F3F46', bg:'#FAFAFA', card:'#FFFFFF', accent:'#0EA5E9', onAccent:'#FFFFFF' },
    { id:'UIv2', name:'Ink & Violet',         primary:'#0F0F12', secondary:'#27272A', bg:'#FAFAFA', card:'#FFFFFF', accent:'#8B5CF6', onAccent:'#FFFFFF' },
    { id:'UIv3', name:'Slate & Rose',         primary:'#1E293B', secondary:'#475569', bg:'#F8FAFC', card:'#FFFFFF', accent:'#F43F5E', onAccent:'#FFFFFF' },
    { id:'UIv4', name:'Stone & Amber',        primary:'#292524', secondary:'#57534E', bg:'#FAFAF9', card:'#FFFFFF', accent:'#F59E0B', onAccent:'#222222' },
    { id:'UIv5', name:'Mineral Teal',         primary:'#134E4A', secondary:'#5F7A78', bg:'#F4F7F6', card:'#FFFFFF', accent:'#2DD4BF', onAccent:'#134E4A' },
    { id:'UIv6', name:'Paper & Copper',       primary:'#3F2E24', secondary:'#6B5344', bg:'#FBF8F4', card:'#FFFFFF', accent:'#C47B4A', onAccent:'#FFFFFF' },
    { id:'UIv7', name:'Obsidian & Mint',      primary:'#111827', secondary:'#374151', bg:'#F9FAFB', card:'#FFFFFF', accent:'#34D399', onAccent:'#111827' },
    { id:'UIv8', name:'Cloud & Indigo Soft',  primary:'#312E81', secondary:'#4C51BF', bg:'#F5F5FF', card:'#FFFFFF', accent:'#818CF8', onAccent:'#FFFFFF' },
    // Section 3 — 2026 Trends
    { id:'UIv9',  name:'Aurora Violet',       primary:'#1A1025', secondary:'#3B2A52', bg:'#FAF8FC', card:'#FFFFFF', accent:'#A78BFA', onAccent:'#1A1025' },
    { id:'UIv10', name:'Midnight Neon',       primary:'#0A0A0F', secondary:'#1C1C28', bg:'#F7F7FB', card:'#FFFFFF', accent:'#22D3EE', onAccent:'#0A0A0F' },
    { id:'UIv11', name:'Soft Coral SaaS',     primary:'#1F2937', secondary:'#4B5563', bg:'#FFF9F7', card:'#FFFFFF', accent:'#FB7185', onAccent:'#FFFFFF' },
    { id:'UIv12', name:'Arctic Frost',        primary:'#0C4A6E', secondary:'#0369A1', bg:'#F0F9FF', card:'#FFFFFF', accent:'#38BDF8', onAccent:'#0C4A6E' },
    { id:'UIv13', name:'Quiet Olive',         primary:'#1C1917', secondary:'#44403C', bg:'#FAFAF5', card:'#FFFFFF', accent:'#A3B18A', onAccent:'#1C1917' },
    { id:'UIv14', name:'Ink & Lime',          primary:'#09090B', secondary:'#27272A', bg:'#FAFAFA', card:'#FFFFFF', accent:'#A3E635', onAccent:'#09090B' },
    { id:'UIv15', name:'Rose Quartz',         primary:'#3F1D2E', secondary:'#6B3A4F', bg:'#FDF8FA', card:'#FFFFFF', accent:'#E879A9', onAccent:'#FFFFFF' },
    { id:'UIv16', name:'Carbon Electric',     primary:'#111827', secondary:'#1F2937', bg:'#F8FAFC', card:'#FFFFFF', accent:'#6366F1', onAccent:'#FFFFFF' },
    { id:'UIv17', name:'Warm Terracotta',     primary:'#292524', secondary:'#57534E', bg:'#FFFBF5', card:'#FFFFFF', accent:'#E07A5F', onAccent:'#FFFFFF' },
    { id:'UIv18', name:'Ocean Deep',          primary:'#0B1D36', secondary:'#1B3A5F', bg:'#F4F8FC', card:'#FFFFFF', accent:'#14B8A6', onAccent:'#0B1D36' },
    // Section 4 — Designer Picks 2026
    { id:'UIv19', name:'Cloud Dancer',        primary:'#141414', secondary:'#2B2F36', bg:'#F0EEE9', card:'#FFFFFF', accent:'#BFD3E7', onAccent:'#141414' },
    { id:'UIv20', name:'Soft Ember Glow',     primary:'#2B1538', secondary:'#5A4B8A', bg:'#EDE7E3', card:'#FFFFFF', accent:'#FF6A3D', onAccent:'#FFFFFF' },
    { id:'UIv21', name:'Mood Mode Cyan',      primary:'#0B0D10', secondary:'#151A21', bg:'#F4F6F8', card:'#FFFFFF', accent:'#40E0FF', onAccent:'#0B0D10' },
    { id:'UIv22', name:'Neon Lime Pop',       primary:'#070A0F', secondary:'#1A1F2E', bg:'#F7F8FA', card:'#FFFFFF', accent:'#B6FF3B', onAccent:'#070A0F' },
    { id:'UIv23', name:'Laser Magenta',       primary:'#0F0A12', secondary:'#2A1A28', bg:'#FDF8FC', card:'#FFFFFF', accent:'#FF3BD4', onAccent:'#FFFFFF' },
    { id:'UIv24', name:'Holo Lilac AI',       primary:'#07070A', secondary:'#1A1528', bg:'#F3F0FF', card:'#FFFFFF', accent:'#B9A7FF', onAccent:'#07070A' },
    { id:'UIv25', name:'Plasma Teal',         primary:'#0A1214', secondary:'#163038', bg:'#F0FFFC', card:'#FFFFFF', accent:'#00F5D4', onAccent:'#0A1214' },
    { id:'UIv26', name:'Eco Digital',         primary:'#101417', secondary:'#316263', bg:'#F5F7F4', card:'#FFFFFF', accent:'#C36A4A', onAccent:'#FFFFFF' },
    { id:'UIv27', name:'Warm Mahogany',       primary:'#221A18', secondary:'#7A2E2A', bg:'#F5EFE7', card:'#FFFFFF', accent:'#C9A46B', onAccent:'#221A18' },
    { id:'UIv28', name:'Fiery Coral Ruby',    primary:'#1A0A0C', secondary:'#4A1520', bg:'#FFF8F7', card:'#FFFFFF', accent:'#FF5A4A', onAccent:'#FFFFFF' },
    { id:'UIv29', name:'Signal Blue Tech',    primary:'#0A0F1A', secondary:'#152040', bg:'#F5F7FF', card:'#FFFFFF', accent:'#3B7BFF', onAccent:'#FFFFFF' },
    { id:'UIv30', name:'Fig & Pear',          primary:'#2D1F24', secondary:'#5C3D45', bg:'#FBF7F2', card:'#FFFFFF', accent:'#A8C256', onAccent:'#2D1F24' },
    // Section 5 — X / SaaS product picks (Stripe/Linear/Vercel-school + warm analytics)
    { id:'UIv31', name:'Fintech Blurple',     primary:'#0A2540', secondary:'#425466', bg:'#F6F9FC', card:'#FFFFFF', accent:'#635BFF', onAccent:'#FFFFFF' },
    { id:'UIv32', name:'Violet Flow',         primary:'#1C1D22', secondary:'#44454D', bg:'#F7F8F8', card:'#FFFFFF', accent:'#5E6AD2', onAccent:'#FFFFFF' },
    { id:'UIv33', name:'Mono Pro',            primary:'#000000', secondary:'#525252', bg:'#FAFAFA', card:'#FFFFFF', accent:'#171717', onAccent:'#FFFFFF' },
    { id:'UIv34', name:'Warm Analytics',      primary:'#7C2D12', secondary:'#9A3412', bg:'#FFF7ED', card:'#FFFFFF', accent:'#F97316', onAccent:'#222222' },
    // Section 6 — brand palettes
    { id:'UIv35', name:'Ember & Teal',        primary:'#075056', secondary:'#233038', bg:'#FDF6E3', card:'#FFFFFF', accent:'#FF5B04', onAccent:'#233038' },
    // Section 7 - trust & security (checkout / payments / anything money-touching)
    { id:'UItrust', name:'Trust & Security',  primary:'#0F172A', secondary:'#1E293B', bg:'#F8FAFC', card:'#FFFFFF', accent:'#2563EB', onAccent:'#FFFFFF' }
  ];
  // picker filter buckets - derived from id so a new palette needs no extra field
  var THEME_SECTIONS = [['all','All'],['classic','Classic'],['saas','SaaS 2026'],['trend','Trends'],['designer','Designer'],['product','Product'],['brand','Brand'],['trust','Trust']];
  var themeSec = (id) => id === 'UItrust' ? 'trust' : id === 'Navy' || id.indexOf('UI ') === 0 ? 'classic'
    : ((n) => n <= 8 ? 'saas' : n <= 18 ? 'trend' : n <= 30 ? 'designer' : n <= 34 ? 'product' : 'brand')(+id.slice(3));
  var UI_STYLES = [['classic', 'Classic', 'fa-building-columns', 'Dark heads and the solid sidebar colour'], ['soft', 'Soft', 'fa-feather', 'Sidebar tint everywhere, white hairline panels']];
  var UI_SHAPES = [['squared', 'Squared', 'fa-square', 'Tight 4px corners'], ['rounded', 'Rounded', 'fa-circle', 'Soft 10–14px corners'], ['glass', 'Glass', 'fa-droplet', 'Frosted panels over a tinted backdrop']];
  var UI_SIDEBARS = [['navy', 'Navy', 'fa-moon', 'Dark navy, whatever the palette'], ['theme', 'Theme', 'fa-palette', 'The palette’s primary colour'], ['light', 'Light', 'fa-sun', 'A light panel that follows the page']];

  // ======================= THEME ENGINE — palet + style + shape + sidebar + dark =======================
  var findTheme = function (id) { return UI_THEMES.filter(function (t) { return t.id === id; })[0] || null; };
  var hexRgb = function (h) { var n = parseInt(String(h).slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(', '); };
  var lum = function (h) { return hexRgb(h).split(', ').reduce(function (s, c, i) { return s + [.299, .587, .114][i] * c; }, 0) / 255; };
  // palet -> variabel CSS (accent = tombol/aktif, primary = chrome Classic). bg/card tetap milik mode terang/gelap
  var themeVars = function (t) {
    return { '--navy-primary': t.primary, '--navy-dark': t.dark || t.primary, '--navy-light': t.secondary, '--navy-hover': t.hover || t.secondary, '--navy-accent': t.accent,
      '--navy-primary-rgb': hexRgb(t.primary), '--navy-light-rgb': hexRgb(t.secondary), '--navy-accent-rgb': hexRgb(t.accent), '--on-accent': t.onAccent };
  };
  var LOOK_KEYS = Object.keys(themeVars(UI_THEMES[0]));
  var customTheme = function (c) { return { primary: c.p, secondary: c.s, accent: c.a, onAccent: lum(c.a) > .6 ? '#111827' : '#FFFFFF' }; };
  var DEFAULT = { themeId: 'Navy', style: 'soft', shape: 'squared', sidebar: 'light' };   // bawaan aplikasi: Soft · Navy Blue · Squared · Light sidebar
  var subs = [];
  function resolveLook(pick) {
    var u = pick || {}, id = u.themeId || DEFAULT.themeId;
    var t = id === 'custom' && u.custom ? customTheme(u.custom) : findTheme(id) || findTheme('Navy');
    return { id: id, custom: u.custom || null, style: u.style || DEFAULT.style, shape: u.shape || DEFAULT.shape, sidebar: u.sidebar || DEFAULT.sidebar, vars: themeVars(t) };
  }
  function applyLook(L) {
    LOOK_KEYS.forEach(function (k) { root.style.setProperty(k, L.vars[k]); });
    root.setAttribute('data-ui', L.style); root.setAttribute('data-shape', L.shape); root.setAttribute('data-sb', L.sidebar);
    ls.set('app_look', JSON.stringify({ vars: L.vars, style: L.style, shape: L.shape, sidebar: L.sidebar }));   // dibaca boot snippet sebelum paint
    subs.forEach(function (cb) { try { cb(L); } catch (e) {} });
    syncThemeUi();
  }
  var pick = ls.json('ds_pick', {});
  function setLook(patch) {               // patch null = kembali ke default
    pick = patch === null ? {} : Object.assign({}, pick, patch);
    ls.set('ds_pick', JSON.stringify(pick));
    applyLook(resolveLook(pick));
  }
  function isDark() { return root.classList.contains('dark-mode'); }
  function setDark(on) {
    root.classList.toggle('dark-mode', !!on); ls.set('appThemeMode', on ? 'dark' : 'light');
    subs.forEach(function (cb) { try { cb(resolveLook(pick)); } catch (e) {} });
    syncThemeUi();
  }
  // nilai token saat ini (mis. untuk Chart.js): DS.css('--navy-accent-rgb')
  function cssVar(name) { return getComputedStyle(document.body).getPropertyValue(name).trim(); }

  // isi menu tema cepat (header / rail) — <div class="tool-menu theme-menu" data-ds-theme-menu></div>
  var STYLES = [['classic', 'Classic', 'fa-building-columns'], ['soft', 'Soft', 'fa-feather']];
  var SHAPES = [['squared', 'Squared', 'fa-square'], ['rounded', 'Rounded', 'fa-circle'], ['glass', 'Glass', 'fa-droplet']];
  var SIDEBARS = [['navy', 'Navy', 'fa-moon'], ['theme', 'Theme', 'fa-palette'], ['light', 'Light', 'fa-sun']];
  function themeMenuHtml() {
    var L = resolveLook(pick), d = isDark(), chips = function (label, key, list, cur) {
      return '<div class="theme-row"><small>' + label + '</small>' + list.map(function (x) {
        return '<button type="button" class="chip-btn' + (cur === x[0] ? ' on' : '') + '" data-ds-look="' + key + ':' + x[0] + '" aria-pressed="' + (cur === x[0]) + '"><i class="fas ' + x[2] + '"></i> ' + x[1] + '</button>'; }).join('') + '</div>';
    };
    var isDef = !pick.themeId && !pick.style && !pick.shape && !pick.sidebar;
    return '<div class="tool-head"><strong><i class="fas fa-palette"></i> Theme</strong><span class="tool-head-btns">'
      + '<button type="button" class="chip-btn' + (isDef ? ' on' : '') + '" data-ds-look="reset"><i class="fas fa-rotate-left"></i> Default</button>'
      + '<button type="button" class="chip-btn" data-ds="dark"><i class="fas fa-' + (d ? 'sun' : 'moon') + '"></i> ' + (d ? 'Light' : 'Dark') + '</button></span></div>'
      + chips('Style', 'style', STYLES, L.style) + chips('Shape', 'shape', SHAPES, L.shape) + chips('Sidebar', 'sidebar', SIDEBARS, L.sidebar)
      + '<div class="theme-grid">' + UI_THEMES.map(function (t) {
        return '<button type="button" title="' + esc(t.name) + '" aria-label="' + esc(t.name) + '" class="theme-sw' + (L.id === t.id ? ' on' : '') + '" data-ds-look="themeId:' + t.id + '" style="background:linear-gradient(135deg,' + t.primary + ' 50%,' + t.accent + ' 50%)"></button>'; }).join('') + '</div>';
  }
  function syncThemeUi() {
    $$('[data-ds-theme-menu]').forEach(function (m) { m.innerHTML = themeMenuHtml(); });
    $$('#sbMode, [data-ds="dark"][role="switch"]').forEach(function (b) { b.setAttribute('aria-checked', String(isDark())); });
    $$('[data-ds-look]').forEach(function (b) {
      var v = b.getAttribute('data-ds-look'), L = resolveLook(pick); if (v === 'reset') return;
      var kv = v.split(':'), on = kv[0] === 'themeId' ? L.id === kv[1] : L[kv[0]] === kv[1];
      b.classList.toggle(b.classList.contains('theme-sw') || b.classList.contains('chip-btn') ? 'on' : 'on', on);
    });
  }

  // ======================= FEEDBACK — overlay tulis, loadbar baca =======================
  var busyN = 0, busyEl = null;
  function busy(verb, note) {           // const off = DS.busy('Saving…'); ... off();
    busyN++;
    if (!busyEl) { busyEl = document.createElement('div'); busyEl.className = 'proc-ov'; busyEl.setAttribute('role', 'status'); busyEl.setAttribute('aria-live', 'polite'); }
    busyEl.innerHTML = '<div class="proc-card">' + (DS.logo ? '<img src="' + DS.logo + '" alt="">' : '') + '<div class="proc-bar"><i></i></div><span>' + esc(verb || 'Working…') + '</span>' + (note ? '<small>' + esc(note) + '</small>' : '') + '</div>';
    if (!busyEl.isConnected) document.body.appendChild(busyEl);
    var done = false;
    return function () { if (done) return; done = true; busyN = Math.max(0, busyN - 1); if (!busyN && busyEl) busyEl.remove(); };
  }
  window.rsOverlay = busy;   // rsPop.loading() menyerahkan dialog ke overlay ini
  var barEl = null;
  function loadbar(on) {
    if (on) { if (!barEl) { barEl = document.createElement('div'); barEl.className = 'top-loadbar'; barEl.innerHTML = '<span></span>'; } document.body.appendChild(barEl); }
    else if (barEl) barEl.remove();
  }

  // ======================= MODAL =======================
  function openModal(sel) {
    var ov = typeof sel === 'string' ? $(sel) : sel; if (!ov) return;
    ov.hidden = false; ov.classList.add('is-open'); ov._back = document.activeElement;
    var f = ov.querySelector('input:not([type=hidden]), select, textarea, button:not(.close-btn)'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
  }
  function closeModal(ov) {
    if (!ov) return; ov.hidden = true; ov.classList.remove('is-open');
    if (ov._back && ov._back.focus) try { ov._back.focus({ preventScroll: true }); } catch (e) {}
  }
  var openLayers = function () { return $$('.modal-overlay:not([hidden]), .rs-layer:not([hidden])').filter(function (x) { return x.offsetParent !== null || getComputedStyle(x).position === 'fixed'; }); };

  // ======================= SEARCHABLE DROPDOWN — <select class="ds-select"> jadi dropdown bisa dicari =======================
  function enhanceSelect(sel) {
    if (sel._ds) return sel._ds; var multi = sel.multiple, ph = sel.getAttribute('data-placeholder') || 'Select...';
    var box = document.createElement('div'); box.className = 'searchable-dropdown';
    box.innerHTML = '<input type="text" class="searchable-dropdown-input" role="combobox" aria-expanded="false" aria-autocomplete="list"><span class="searchable-dropdown-arrow"><i class="fas fa-chevron-down"></i></span>';
    sel.hidden = true; sel.parentNode.insertBefore(box, sel); box.appendChild(sel);
    var inp = box.firstChild, arrow = box.children[1], list = null, q = '';
    inp.placeholder = ph; inp.disabled = sel.disabled; inp.setAttribute('aria-label', sel.getAttribute('aria-label') || ph);
    var opts = function () { return Array.prototype.slice.call(sel.options).filter(function (o) { return o.value !== ''; }); };
    var shown = function () { var s = opts().filter(function (o) { return o.selected; }); return multi ? (s.length ? s.length + ' selected' : '') : (s[0] ? s[0].text : ''); };
    var render = function () {
      if (!list) return; var ql = q.toLowerCase(), hit = opts().filter(function (o) { return o.text.toLowerCase().indexOf(ql) !== -1; });
      list.innerHTML = (!multi && !sel.required ? '<div class="searchable-dropdown-item' + (!sel.value ? ' selected' : '') + '" role="option" data-v="">' + esc(ph) + '</div>' : '')
        + (hit.length ? hit.map(function (o) { return '<div class="searchable-dropdown-item' + (o.selected && !multi ? ' selected' : '') + '" role="option" aria-selected="' + o.selected + '" data-v="' + esc(o.value) + '">' + (multi ? '<input type="checkbox" tabindex="-1"' + (o.selected ? ' checked' : '') + '>' : '') + esc(o.text) + '</div>'; }).join('')
          : '<div class="searchable-dropdown-item no-results" role="option" aria-disabled="true">No results found</div>');
    };
    var open = function () { if (list || inp.disabled) return; list = document.createElement('div'); list.className = 'searchable-dropdown-list'; list.setAttribute('role', 'listbox'); box.appendChild(list); q = ''; inp.value = ''; render(); arrow.classList.add('open'); inp.setAttribute('aria-expanded', 'true'); };
    var close = function () { if (!list) return; list.remove(); list = null; arrow.classList.remove('open'); inp.setAttribute('aria-expanded', 'false'); inp.value = shown(); };
    var choose = function (v) {
      if (multi) { opts().forEach(function (o) { if (o.value === v) o.selected = !o.selected; }); render(); }
      else { sel.value = v; close(); }
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    };
    inp.addEventListener('click', function () { list ? close() : open(); });
    inp.addEventListener('input', function () { if (!list) open(); q = inp.value; render(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); }
      if (e.key === 'Enter' && list) { e.preventDefault(); var f = list.querySelector('.searchable-dropdown-item[data-v]:not([data-v=""])'); if (f) choose(f.getAttribute('data-v')); }
    });
    box.addEventListener('mousedown', function (e) { var it = e.target.closest('.searchable-dropdown-item[data-v]'); if (it) { e.preventDefault(); choose(it.getAttribute('data-v')); } });
    document.addEventListener('pointerdown', function (e) { if (list && !box.contains(e.target)) close(); });
    inp.value = shown();
    sel._ds = { refresh: function () { inp.value = shown(); }, open: open, close: close };
    return sel._ds;
  }

  // ======================= TABULATOR — default + helper sel (sama dengan Table kit aplikasi) =======================
  var pill = function (v, tone) { return '<span class="tb-pill ' + (tone || '') + '"><i></i>' + esc(v) + '</span>'; };
  var actBtn = function (act, icon, label, cls, off) { return '<button type="button" class="act ' + cls + '" data-act="' + act + '" title="' + esc(label) + '" aria-label="' + esc(label) + '"' + (off ? ' disabled' : '') + '><i class="fas ' + icon + '"></i></button>'; };
  var chip = function (icon, label, tone) { return '<span class="chip"' + (tone ? ' style="--c:' + tone + '"' : '') + '><i class="fas ' + icon + '"></i>' + label + '</span>'; };
  var TICK = { formatter: 'rowSelection', titleFormatter: 'rowSelection', titleFormatterParams: { rowRange: 'active' }, headerSort: false, resizable: false, frozen: true,
    headerHozAlign: 'center', hozAlign: 'center', width: 46, download: false, responsive: 0, cellClick: function (e, c) { c.getRow().toggleSelect(); } };
  function table(el, o, tick) {
    if (typeof Tabulator === 'undefined') { console.warn('DS.table: Tabulator belum dimuat'); return null; }
    var opts = Object.assign({ layout: 'fitColumns', responsiveLayout: 'collapse', pagination: 'local', paginationSize: 10, paginationSizeSelector: [10, 25, 50, 100, true],
      paginationCounter: 'rows', movableColumns: true, renderVertical: 'basic', columnDefaults: { vertAlign: 'middle' },
      placeholder: '<span class="tb-empty"><i class="fas fa-inbox"></i> No data yet</span>' }, tick ? { selectableRows: 'highlight', rowHeader: TICK } : { selectableRows: false }, o);
    return new Tabulator(typeof el === 'string' ? $(el) : el, opts);
  }

  // ======================= TOOLTIP sidebar (rail selalu, panel hanya saat dilipat) =======================
  var tip = null;
  function showTip(el) {
    var sb = el.closest('.sidebar'); if (!sb) return;
    var inRail = !!el.closest('.sb-rail'), folded = sb.classList.contains('collapsed');
    if (!inRail && !folded) return;
    var label = el.getAttribute('data-tip') || el.getAttribute('aria-label') || (el.querySelector('span') || {}).textContent; if (!label) return;
    if (!tip) { tip = document.createElement('b'); tip.className = 'sb-tip'; document.body.appendChild(tip); }
    var r = el.getBoundingClientRect(); tip.textContent = label; tip.style.top = (r.top + r.height / 2) + 'px'; tip.style.left = (r.right + 8) + 'px'; tip.classList.add('on');
  }
  var hideTip = function () { if (tip) tip.classList.remove('on'); };

  // ======================= DELEGASI KLIK =======================
  document.addEventListener('click', function (e) {
    var t = e.target, x;
    // tema
    if ((x = t.closest('[data-ds-look]'))) { var v = x.getAttribute('data-ds-look'); if (v === 'reset') setLook(null); else { var kv = v.split(':'), p = {}; p[kv[0]] = kv[1]; if (kv[0] === 'themeId') p.custom = null; setLook(p); } return; }
    if ((x = t.closest('[data-ds="dark"], #sbMode'))) { setDark(!isDark()); return; }
    // menu header (.tool-wrap): tombol pertama membuka/menutup, [data-close] di dalam menu menutup
    if ((x = t.closest('.tool-wrap > .tool-btn, .tool-wrap > .hdr-user'))) {
      var w = x.parentNode, was = w.classList.contains('open');
      $$('.tool-wrap.open').forEach(function (o) { if (o !== w && !o.contains(w)) o.classList.remove('open'); });
      w.classList.toggle('open', !was); x.setAttribute('aria-expanded', String(!was)); return;
    }
    if ((x = t.closest('.tool-menu [data-close], .tool-menu .menu-link, .tool-menu .lang-item'))) { var tw = x.closest('.tool-wrap'); if (tw) tw.classList.remove('open'); }
    // sidebar
    if ((x = t.closest('[data-ds="sb-collapse"]'))) {
      var sb = x.closest('.sidebar') || $('.sidebar');
      if (matchMedia('(max-width: 768px)').matches) closeDrawer(); else { sb.classList.toggle('collapsed'); ls.set('ds_sb', sb.classList.contains('collapsed') ? '1' : ''); }
      hideTip(); return;
    }
    if ((x = t.closest('[data-ds="sb-open"]'))) { var s2 = $('.sidebar'); if (s2) { s2.classList.add('mobile-open'); var ov = $('.sidebar-overlay'); if (ov) ov.classList.add('active'); } return; }
    if (t.closest('.sidebar-overlay')) { closeDrawer(); return; }
    if ((x = t.closest('.sb-user-btn'))) { var um = x.parentNode.querySelector('.sb-user-menu'); var o2 = !um.classList.contains('open'); um.classList.toggle('open', o2); x.setAttribute('aria-expanded', String(o2)); hideTip(); return; }
    if ((x = t.closest('.sidebar-menu button, .sb-rail-list > li > button[data-page]'))) {
      if (x.closest('[data-ds-nav="manual"]')) return;
      $$('.sidebar .active, .sb-rail .active').forEach(function (a) { if (a.tagName === 'BUTTON') a.classList.remove('active'); });
      x.classList.add('active'); if (matchMedia('(max-width: 768px)').matches) closeDrawer();
    }
    // header phone: ⋮
    if ((x = t.closest('.hdr-more-btn'))) { var h = x.closest('.header'); var on = !h.classList.contains('is-more'); h.classList.toggle('is-more', on); x.setAttribute('aria-expanded', String(on)); return; }
    // filter: toggle lipatan di phone
    if ((x = t.closest('.hf-toggle'))) { var st = x.closest('.hf-strip'); var o3 = !st.classList.contains('hf-open'); st.classList.toggle('hf-open', o3); x.setAttribute('aria-expanded', String(o3)); return; }
    // grup pilihan tunggal: hf-seg, dr-tabs, split-tabs, pipeline, tabs, chip-btn ber-grup, ui-choice/ui-pal
    if ((x = t.closest('.hf-seg > button'))) { swap(x, 'is-on'); }
    if ((x = t.closest('.pipeline-stage'))) { swap(x, 'active'); x.parentNode.querySelectorAll('.pipeline-stage').forEach(function (b) { b.setAttribute('aria-selected', String(b === x)); }); }
    if ((x = t.closest('.dr-tab, .ab-tab, .v360-tabs > button, .set-nav > button, .ui-choice, .ui-pal, [data-ds-group] > *'))) {
      var cls = x.matches('.dr-tab, .ab-tab, .ui-choice, .ui-pal') ? 'on' : 'active';
      if (x.parentNode.hasAttribute('data-ds-on')) cls = x.parentNode.getAttribute('data-ds-on');
      swap(x, cls); if (x.getAttribute('role') === 'tab') x.parentNode.querySelectorAll('[role=tab]').forEach(function (b) { b.setAttribute('aria-selected', String(b === x)); });
      var pane = x.getAttribute('data-tab'); if (pane) showPane(x.parentNode.getAttribute('data-panes') || x.closest('[data-panes]') && x.closest('[data-panes]').getAttribute('data-panes'), pane);
    }
    if ((x = t.closest('.split-tabs > button'))) {
      swap(x, 'on'); var m = x.closest('.modal-split'); if (m) m.classList.toggle('show-preview', x.getAttribute('data-pane') === 'preview');
    }
    // kartu lipat
    if ((x = t.closest('[data-ds="collapse"]'))) { var c = x.closest('.lte-card'); var col = c.classList.toggle('collapsed'); setIcon(x, 'fas fa-' + (col ? 'plus' : 'minus')); x.setAttribute('aria-label', col ? 'Expand' : 'Collapse'); return; }
    // password
    if ((x = t.closest('.pwd-eye, .lux-eye'))) { var inp = x.parentNode.querySelector('input'); var show = inp.type === 'password'; inp.type = show ? 'text' : 'password'; setIcon(x, 'fas ' + (show ? 'fa-eye-slash' : 'fa-eye')); x.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); return; }
    // modal
    if ((x = t.closest('[data-ds-open]'))) { openModal(x.getAttribute('data-ds-open')); return; }
    if ((x = t.closest('[data-ds-close], .modal-overlay .close-btn:not([data-ds-keep]), .rs-layer .close-btn:not([data-ds-keep])'))) { closeModal(x.closest('.modal-overlay, .rs-layer')); return; }
    if (t.classList && t.classList.contains('modal-overlay') && t.hasAttribute('data-ds-backdrop')) { closeModal(t); return; }
    // login: geser panel
    if ((x = t.closest('[data-ds="lux-up"], [data-ds="lux-in"]'))) { var lx = x.closest('.lux') || $('.lux'); lx.classList.toggle('up', x.getAttribute('data-ds') === 'lux-up'); return; }
    // tour
    if ((x = t.closest('.tour-dots > button'))) { swap(x, 'on'); }
  });
  function setIcon(btn, cls) { var i = btn.querySelector('i'); if (i) { var n = document.createElement('i'); n.className = cls; i.parentNode.replaceChild(n, i); } }
  function swap(btn, cls) { Array.prototype.forEach.call(btn.parentNode.children, function (b) { b.classList.toggle(cls, b === btn); }); }
  function showPane(group, key) { if (!group) return; $$('[data-pane-of="' + group + '"]').forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== key; }); }
  function closeDrawer() { var s = $('.sidebar'); if (s) s.classList.remove('mobile-open'); var o = $('.sidebar-overlay'); if (o) o.classList.remove('active'); }

  // klik di luar / Escape menutup menu + dropdown
  document.addEventListener('pointerdown', function (e) {
    $$('.tool-wrap.open').forEach(function (w) { if (!w.contains(e.target)) w.classList.remove('open'); });
    $$('.sb-user-menu.open').forEach(function (m) { if (!m.parentNode.contains(e.target)) m.classList.remove('open'); });
    $$('.header.is-more').forEach(function (h) { if (!h.contains(e.target)) h.classList.remove('is-more'); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (document.querySelector('.rs-pop-wrap, .searchable-dropdown-list')) return;
      var open = $$('.tool-wrap.open, .sb-user-menu.open'); if (open.length) { open.forEach(function (w) { w.classList.remove('open'); }); return; }
      var layers = openLayers(); if (layers.length && !busyN) closeModal(layers[layers.length - 1]);
    }
    // "/" lompat ke pencarian sidebar / header
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || '')) { var f = $('.hdr-search input') || $('.sb-find input'); if (f) { e.preventDefault(); f.focus(); } }
  });
  // tooltip sidebar
  document.addEventListener('mouseover', function (e) { var b = e.target.closest('.sb-rail-list > li > button, .sb-rail-list > li > .tool-wrap > .tool-btn, .sidebar.collapsed .sidebar-menu button, .sidebar.collapsed .sb-icon-btn'); if (b) showTip(b); });
  document.addEventListener('mouseout', function (e) { if (e.target.closest('.sidebar')) hideTip(); });
  // pencarian halaman di sidebar
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('.sb-find input')) {
      var q = t.value.trim().toLowerCase(), sb = t.closest('.sidebar'), any = false;
      $$('.sb-sec', sb).forEach(function (sec) {
        var n = 0; $$('.sidebar-menu li', sec).forEach(function (li) { var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1; li.hidden = !hit; if (hit) n++; });
        sec.hidden = !n; if (n) any = true;
      });
      var nh = $('.sb-nohit', sb); if (nh) { nh.hidden = any; var s = nh.querySelector('span'); if (s) s.textContent = t.value; }
    }
  });
  // dropzone
  document.addEventListener('dragover', function (e) { var d = e.target.closest('.rs-drop'); if (d) { e.preventDefault(); d.classList.add('is-over'); } });
  document.addEventListener('dragleave', function (e) { var d = e.target.closest('.rs-drop'); if (d) d.classList.remove('is-over'); });
  document.addEventListener('drop', function (e) { var d = e.target.closest('.rs-drop'); if (d) { d.classList.remove('is-over'); } });
  document.addEventListener('change', function (e) {
    var t = e.target, d = t.closest && t.closest('.rs-drop'); if (!d || t.type !== 'file') return;
    var f = t.files && t.files[0]; if (!f) return;
    var max = +(d.getAttribute('data-max-mb') || 3), err = d.querySelector('.rs-drop-err');
    if (err) err.remove(); d.classList.remove('is-err');
    if (f.size > max * 1048576) { d.classList.add('is-err'); d.insertAdjacentHTML('beforeend', '<span class="rs-drop-err"><i class="fas fa-circle-exclamation"></i> Too large — ' + max + ' MB max</span>'); return; }
    var s = d.querySelector('.rs-drop-txt strong'); if (s) s.textContent = f.name;
    var ic = d.querySelector('.rs-drop-ico'); if (ic && /^image\//.test(f.type)) ic.innerHTML = '<img src="' + URL.createObjectURL(f) + '" alt="">';
  });

  // ======================= POPUPS — rsPop: dialog bertema + toast pojok (porting 1:1 dari sumber) =======================
  // rsPop(o) | rsPop(title, text, icon) -> Promise {isConfirmed, isDenied, isDismissed, value, dismiss}. one dialog at a time, toasts stack.
  // o: title, text, html, icon (success|error|warning|info|question), input (text|number|email|tel|date|password|textarea|select), inputValue, inputPlaceholder,
  //    inputLabel, inputOptions, inputAttributes, inputValidator, preConfirm, showConfirmButton, showCancelButton, showDenyButton,
  //    confirmButtonText, cancelButtonText, denyButtonText, danger, focusCancel, allowOutsideClick, allowEscapeKey, width, timer, didOpen,
  //    help {title, steps[], acts[{label, href, icon, fn, arg}]} -> "how to fix it" steps + buttons that go there. toast:true -> corner toast
  var rsPop = (function () {
      var ICO = { success: 'fa-check', error: 'fa-xmark', warning: 'fa-exclamation', info: 'fa-info', question: 'fa-question' },
          cur = null, busy = null, tray = null, seq = 0;

      function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
      function node(tag, cls, html) { var e = document.createElement(tag); e.className = cls || ''; if (html != null) e.innerHTML = html; return e; }
      function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }   // **bold** in server text, rest escaped
      function ico(k) { return '<span class="rs-pop-ico"><i class="fas ' + (ICO[k] || ICO.info) + '"></i></span>'; }
      function fa(i) { return '<i class="' + esc(/\s/.test(i || '') ? i : 'fas ' + (i || 'fa-arrow-right')) + '"></i> '; }
      // button text: a leading icon tag is kept, the words are escaped (some labels carry a client name)
      function lbl(s) { var m = /^(<i class="[\w -]+"><\/i>)\s*([\s\S]*)$/.exec(String(s)); return m ? m[1] + ' ' + esc(m[2]) : esc(s); }
      function settle(r) { return Object.assign({ isConfirmed: false, isDenied: false, isDismissed: false, value: undefined }, r); }

      function toast(o) {
          if (!tray) { tray = node('div', 'rs-toasts'); tray.setAttribute('aria-live', 'polite'); document.body.appendChild(tray); }
          var t = node('div', 'rs-toast rs-pop-' + (ICO[o.icon] ? o.icon : 'info'), ico(o.icon) + '<div><b>' + esc(o.title || o.text || '') + '</b>' + (o.title && o.text ? '<p>' + esc(o.text) + '</p>' : '') + '</div>');
          t.setAttribute('role', o.icon === 'error' ? 'alert' : 'status');
          tray.appendChild(t);
          return new Promise(function (res) {
              var gone = function () { if (t._out) return; t._out = 1; t.classList.add('out'); setTimeout(function () { t.remove(); }, 200); res(settle({ isDismissed: true, dismiss: 'timer' })); };
              setTimeout(gone, o.timer || 2600);
              t.onclick = gone;
          });
      }

      function teardown(c, now) {
          document.removeEventListener('keydown', c.key, true);
          document.body.classList.remove('rs-pop-open');
          if (now) return c.wrap.remove();
          c.wrap.classList.add('out');
          setTimeout(function () { c.wrap.remove(); }, 160);
          if (c.back && c.back.isConnected && c.back.focus) try { c.back.focus({ preventScroll: true }); } catch (e) {}
      }
      function close(r) { if (!cur) return; var c = cur; cur = null; teardown(c); c.res(settle(r)); }
      function stopBusy() { if (!busy) return; var b = busy; busy = null; b.done(); b.res(settle({ isDismissed: true })); }

      // a "please wait" popup turns into the branded write overlay — one signal per write
      function loading() {
          var c = cur;
          if (!c) return;
          if (!window.rsOverlay) { c.pop.classList.add('rs-pop-busy'); return; }   // no overlay on this page -> bar inside the dialog
          cur = null; teardown(c, true);
          busy = { done: rsOverlay(c.title || 'Working…'), res: c.res };
      }
      function invalid(m) {
          if (!cur) return;
          cur.bad = !!m;
          cur.msg.hidden = !m;
          cur.msg.innerHTML = m ? '<i class="fas fa-circle-exclamation"></i> ' + esc(m) : '';
          if (cur.inp) { cur.inp.setAttribute('aria-invalid', m ? 'true' : 'false'); if (m) cur.inp.focus(); }
      }

      function open(o) {
          stopBusy();
          // a timed popup with nothing to answer is a toast
          if (o.toast || (o.timer && o.showConfirmButton === false && !o.showCancelButton && !o.input && !o.html)) return toast(o);
          var was = null;
          if (cur) { was = cur; cur = null; teardown(was, true); was.res(settle({ isDismissed: true })); }   // a new popup replaces the open one at once
          return new Promise(function (res) {
              var id = 'rsp' + (++seq), acts = (o.help && o.help.acts) || [], steps = (o.help && o.help.steps) || [],
                  wrap = node('div', 'rs-pop-wrap'), pop = node('div', 'rs-pop' + (ICO[o.icon] ? ' rs-pop-' + o.icon : '')), inp = null, c;
              pop.setAttribute('role', o.icon === 'error' || o.icon === 'warning' ? 'alertdialog' : 'dialog');
              pop.setAttribute('aria-modal', 'true');
              pop.setAttribute('aria-labelledby', id + 't');
              if (o.text) pop.setAttribute('aria-describedby', id + 'd');
              if (o.width) pop.style.maxWidth = typeof o.width === 'number' ? o.width + 'px' : o.width;
              pop.innerHTML = (o.allowEscapeKey === false || (o.allowOutsideClick === false && o.showConfirmButton === false && !o.showCancelButton) ? '' : '<button type="button" class="rs-pop-x" aria-label="Close"><i class="fas fa-xmark"></i></button>')
                  + '<div class="rs-pop-head">' + (ICO[o.icon] ? ico(o.icon) : '') + '<div class="rs-pop-hd"><h3 class="rs-pop-title" id="' + id + 't">' + esc(o.title || '') + '</h3>'
                  + (o.text ? '<p class="rs-pop-text" id="' + id + 'd">' + rich(o.text) + '</p>' : '') + '</div></div>'
                  + '<div class="rs-pop-body"></div><div class="rs-pop-msg" role="alert" hidden></div><div class="rs-pop-foot"></div><div class="rs-pop-wait"><i></i></div>';
              var body = pop.querySelector('.rs-pop-body'), foot = pop.querySelector('.rs-pop-foot');

              if (o.html != null && o.html !== '') o.html instanceof Node ? body.appendChild(o.html) : body.insertAdjacentHTML('beforeend', String(o.html));
              if (o.input) {
                  var f = node('div', 'rs-pop-field'), ops = o.inputOptions || {}, t = o.input;
                  inp = document.createElement(t === 'select' || t === 'textarea' ? t : 'input');
                  if (t === 'select') inp.innerHTML = (o.inputPlaceholder ? '<option value="">' + esc(o.inputPlaceholder) + '</option>' : '')
                      + Object.keys(ops).map(function (k) { return '<option value="' + esc(k) + '">' + esc(ops[k]) + '</option>'; }).join('');
                  else if (t === 'textarea') inp.rows = 4;
                  else inp.type = t;
                  inp.className = 'rs-pop-input';
                  inp.id = id + 'i';
                  if (o.inputPlaceholder && t !== 'select') inp.placeholder = o.inputPlaceholder;
                  Object.keys(o.inputAttributes || {}).forEach(function (k) { inp.setAttribute(k, o.inputAttributes[k]); });
                  if (o.inputValue != null) inp.value = o.inputValue;
                  if (o.inputLabel) f.appendChild(node('label', 'rs-pop-label', esc(o.inputLabel))).htmlFor = inp.id;
                  f.appendChild(inp);
                  body.appendChild(f);
              }
              if (steps.length) body.insertAdjacentHTML('beforeend', '<div class="rs-pop-help"><div class="rs-pop-help-h"><i class="fas fa-route"></i> ' + esc(o.help.title || 'How to fix it') + '</div><ol>'
                  + steps.map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ol></div>');

              var btn = function (cls, html, fn) { var b = node('button', 'btn ' + cls, html); b.type = 'button'; b.onclick = fn; foot.appendChild(b); return b; };
              acts.forEach(function (a, i) {   // first = the main way out. fn runs a function this page has, else href goes there
                  var k = i ? 'rs-pop-alt' : 'btn-primary', h = fa(a.icon) + esc(a.label);
                  if (a.fn && /^\w+$/.test(a.fn) && typeof window[a.fn] === 'function') btn(k, h, function () { close({ isDismissed: true, dismiss: 'act' }); window[a.fn](a.arg); });
                  else if (a.href && !/^\s*javascript:/i.test(a.href)) {
                      var l = node('a', 'btn ' + k, h);
                      l.href = a.href;
                      l.onclick = function (e) {   // same page, other tab -> just switch the tab (pages listen to hashchange)
                          close({ isDismissed: true, dismiss: 'act' });
                          if (l.pathname === location.pathname && l.search === location.search) { e.preventDefault(); if (l.hash !== location.hash) location.hash = l.hash; }
                      };
                      foot.appendChild(l);
                  }
              });
              var ways = foot.childElementCount,   // help buttons on screen -> OK reads "Close" and steps back
                  cancel = o.showCancelButton ? btn('rs-pop-ghost', lbl(o.cancelButtonText || 'Cancel'), function () { close({ isDismissed: true, dismiss: 'cancel' }); }) : null;
              if (o.showDenyButton) btn('rs-pop-alt', lbl(o.denyButtonText || 'No'), function () { close({ isDenied: true, value: false }); });
              var ok = o.showConfirmButton === false ? null : btn(o.danger ? 'btn-danger' : ways && !cancel ? 'rs-pop-ghost rs-pop-close' : 'btn-primary',
                  lbl(o.confirmButtonText || (ways ? 'Close' : 'OK')), confirm);

              function confirm() {
                  if (c.wait || cur !== c) return;
                  var v = inp ? inp.value : true;
                  invalid('');
                  c.wait = true;
                  Promise.resolve(inp && o.inputValidator ? o.inputValidator(v) : null)
                      .then(function (err) {
                          if (err) return invalid(err);
                          return Promise.resolve(o.preConfirm ? o.preConfirm(v) : undefined).then(function (pv) {
                              if (pv !== false && !c.bad) close({ isConfirmed: true, value: pv === undefined ? v : pv });
                          });
                      })
                      .catch(function (e) { invalid((e && e.message) || 'Something went wrong'); })
                      .finally(function () { c.wait = false; });
              }
              function trap(e) {
                  var f = [].filter.call(pop.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]'),
                      function (x) { return x.offsetParent !== null && x.tabIndex > -1; });
                  if (!f.length) return;
                  var a = f[0], z = f[f.length - 1], at = document.activeElement;
                  if (!pop.contains(at) || (e.shiftKey ? at === a : at === z)) { e.preventDefault(); (e.shiftKey && pop.contains(at) ? z : a).focus(); }
              }

              c = { wrap: wrap, pop: pop, inp: inp, msg: pop.querySelector('.rs-pop-msg'), res: res, title: o.title, back: (was && was.back) || document.activeElement, bad: false };
              c.key = function (e) {
                  if (cur !== c || document.querySelector('.sd-panel, .searchable-dropdown-list')) return;   // an open dropdown handles its own keys
                  var free = !pop.classList.contains('rs-pop-busy');
                  if (e.key === 'Escape' && free && o.allowEscapeKey !== false) { e.preventDefault(); e.stopPropagation(); close({ isDismissed: true, dismiss: 'esc' }); }
                  else if (e.key === 'Enter' && inp && e.target === inp && inp.tagName === 'INPUT') { e.preventDefault(); e.stopPropagation(); confirm(); }
                  else if (e.key === 'Tab') trap(e);
              };
              var x = pop.querySelector('.rs-pop-x');
              if (x) x.onclick = function () { close({ isDismissed: true, dismiss: 'close' }); };
              wrap.addEventListener('mousedown', function (e) { c.down = e.target === wrap; });
              wrap.addEventListener('click', function (e) {
                  if (e.target === wrap && c.down && o.allowOutsideClick !== false && !pop.classList.contains('rs-pop-busy')) close({ isDismissed: true, dismiss: 'backdrop' });
              });

              wrap.appendChild(pop);
              document.body.appendChild(wrap);
              document.body.classList.add('rs-pop-open');
              cur = c;
              document.addEventListener('keydown', c.key, true);
              if (inp && o.input === 'select' && window.rsSelect) rsSelect(inp);   // searchable, like every other picker
              var first = inp ? (o.input === 'select' && inp.parentNode.querySelector('.sd-trigger')) || inp : (o.focusCancel && cancel) || (ways && ok) || foot.querySelector('.btn-primary, .btn-danger') || ok || x;
              if (first) try { first.focus({ preventScroll: true }); } catch (e) {}
              if (o.didOpen) o.didOpen(pop);
              if (o.timer) setTimeout(function () { if (cur === c) close({ isDismissed: true, dismiss: 'timer' }); }, o.timer);
          });
      }

      var api = function (a, b, c) { return open(a && typeof a === 'object' ? a : { title: a, text: b, icon: c }); };
      api.toast = function (title, icon, text) { return toast({ title: title, icon: icon || 'info', text: text }); };
      api.confirm = function (o) {
          return open(Object.assign({ icon: o.danger ? 'warning' : 'question', showCancelButton: true, confirmButtonText: o.yes || 'Yes', cancelButtonText: o.no || 'Cancel', focusCancel: !!o.danger }, o))
              .then(function (r) { return r.isConfirmed; });
      };
      api.ask = function (o) {   // one field -> value, or null when dismissed
          return open(Object.assign({ icon: 'question', input: o.type || 'text', inputLabel: o.label, inputValue: o.value, inputPlaceholder: o.placeholder, inputOptions: o.options,
              inputValidator: o.validate, showCancelButton: true, confirmButtonText: o.yes || 'Save' }, o)).then(function (r) { return r.isConfirmed ? r.value : null; });
      };
      api.close = function () { stopBusy(); close({ isDismissed: true }); };
      api.loading = loading;
      api.invalid = invalid;
      api.isOpen = function () { return !!(cur || busy); };
      return api;
  })();

  // refused replies can carry help {title, steps, acts}; a popup showing that same message picks it up (for call sites that only have the string)
  var rsLastHelp = null;
  function rsKeepHelp(j) { if (j && j.help && j.message) rsLastHelp = { m: j.message, h: j.help }; return j; }   // call it on every API reply (rsApi / gsCall)
  function rsHelpFor(msg) { return rsLastHelp && msg && rsLastHelp.m === msg ? rsLastHelp.h : null; }

  function rsOk(msg) { rsPop({ toast: true, icon: 'success', title: msg, timer: 2200 }); }
  // msg = text or the api reply itself; help comes from the reply when the server sent one
  function rsErr(msg, title, help) {
      if (msg && typeof msg === 'object') { help = msg.help; msg = msg.message; }
      return rsPop({ icon: 'error', title: title || 'Not saved', text: msg || 'Something went wrong', help: help || rsHelpFor(msg) });
  }
  function rsAsk(title, text, yes, danger) { return rsPop.confirm({ title: title, text: text || '', yes: yes || 'Yes', danger: !!danger }); }
  // <a onclick="return rsConfirmLink(event, this, 'Reset?', 'There is no undo.', 'Reset')"> — asks in the popup, then follows the link
  function rsConfirmLink(e, a, title, text, yes) {
      if (e) e.preventDefault();
      rsAsk(title, text || '', yes || 'Continue', true).then(function (y) { if (y) location.href = a.href; });
      return false;
  }

  // ======================= FILTER HEADER <-> .hf-bar (phone) — pengganti portal React =======================
  function placeFilters() {
    var strip = $('.hf-strip'), bar = $('.hf-bar .head-filters'), head = $('.header .head-filters'); if (!strip || !bar || !head) return;
    var phone = matchMedia('(max-width: 768px)').matches, to = phone ? bar : head;
    if (strip.parentNode !== to) { [bar, head].forEach(function (h) { while (h.firstChild) h.firstChild.remove(); }); to.appendChild(strip); }
  }
  try { matchMedia('(max-width: 768px)').addEventListener('change', placeFilters); } catch (e) {}

  // ======================= INIT =======================
  function init() {
    applyLook(resolveLook(pick));
    if (ls.get('appThemeMode') === 'dark') root.classList.add('dark-mode');
    var sb = $('.sidebar'); if (sb && ls.get('ds_sb') === '1' && !sb.hasAttribute('data-ds-keep-open')) sb.classList.add('collapsed');
    $$('select.ds-select').forEach(enhanceSelect);
    placeFilters();
    // label .form-group menunjuk kontrolnya (klik label = fokus)
    var n = 0; $$('.form-group > label:not([for])').forEach(function (l) {
      var c = l.parentElement.querySelector('input:not([type=hidden]):not([type=checkbox]), textarea, select'); if (!c) return;
      if (!c.id) c.id = 'fg' + (++n); l.htmlFor = c.id;
    });
    syncThemeUi();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.DS = {
    themes: UI_THEMES, sections: THEME_SECTIONS, themeSec: themeSec, findTheme: findTheme, themeVars: themeVars, resolveLook: resolveLook, applyLook: applyLook,
    setLook: setLook, getLook: function () { return resolveLook(pick); }, setDark: setDark, isDark: isDark, onLook: function (cb) { subs.push(cb); }, css: cssVar,
    busy: busy, loadbar: loadbar, openModal: openModal, closeModal: closeModal, select: enhanceSelect,
    table: table, pill: pill, actBtn: actBtn, chip: chip, esc: esc, toast: function (t, icon, text) { return rsPop.toast(t, icon, text); },
    logo: null   // URL/data-URI logo untuk overlay proses
  };
  window.rsPop = rsPop; window.rsOk = rsOk; window.rsErr = rsErr; window.rsAsk = rsAsk;
})();
