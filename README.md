# Navy Design System

Design system untuk mockup HTML (vanilla JS, tanpa build). Diekstrak dari aplikasi Restaurant Table Booking.

## Struktur repo

```
navy-design-system/
├── css/
│   ├── ds.css          ← bundle (pakai ini)
│   ├── tokens.css  base.css  components.css  dashboard.css  restaurant.css  static.css
├── js/
│   ├── ds.js           ← look engine, modal, dropdown, Tabulator helper, rsPop
│   └── ds-boot.js      ← tema + dark mode sebelum paint (taruh di <head>)
├── assets/logo.svg     ← placeholder, ganti dengan logo asli
├── templates/
│   ├── app-shell.html  ← halaman daftar lengkap (sidebar, header, tabel, modal)
│   └── login.html
├── vendor/             ← salinan lokal Font Awesome & Tabulator CSS (untuk showcase)
├── index.html          ← showcase interaktif semua komponen
└── build.sh            ← gabungkan modul css/ menjadi css/ds.css
```

## Pakai lewat jsDelivr

Ganti `USERNAME` dengan akun GitHub kamu. Setelah membuat tag rilis (misalnya `v1.0.0`), ganti `@main` dengan `@v1.0.0` agar versi terkunci.

```html
<script src="https://cdn.jsdelivr.net/gh/USERNAME/navy-design-system@main/js/ds-boot.js"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/tabulator-tables@6.3.1/dist/css/tabulator.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/USERNAME/navy-design-system@main/css/ds.css">
...
<script src="https://cdn.jsdelivr.net/npm/tabulator-tables@6.3.1/dist/js/tabulator.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/USERNAME/navy-design-system@main/js/ds.js"></script>
```

Versi minified otomatis tersedia: ganti `ds.css` dengan `ds.min.css` atau `ds.js` dengan `ds.min.js`.

Showcase bisa dibuka lewat GitHub Pages (Settings → Pages → branch `main`, folder `/`).

## Mengubah CSS

Edit modul di `css/`, lalu jalankan `./build.sh` untuk membangun ulang `css/ds.css`.

## Catatan cache jsDelivr

Cache `@main` bisa tertahan hingga 12 jam. Untuk perubahan langsung, buat tag baru atau buka
`https://purge.jsdelivr.net/gh/USERNAME/navy-design-system@main/css/ds.css`.
