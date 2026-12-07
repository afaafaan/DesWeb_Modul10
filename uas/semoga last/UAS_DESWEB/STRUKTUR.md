# Struktur Proyek MED-ALL

```
index.html, dashboard.html, ...   -> halaman (nama file tidak berubah, link antar halaman aman)
style.css                         -> hanya daftar @import (urutan = urutan cascade)
css/
  base/        variables, dark-mode, font-size, reset
  layout/      header, container, sidebar-layout, footer
  components/  buttons, cards-forms, doctor-card, map, toggle-switch, modal
  pages/       home-hero, home-sections, home-support, + css khusus halaman
  responsive/  responsive.css (media query tablet & HP)
js/
  core/        user-account -> user-display -> accessibility -> init  (dimuat di semua halaman, urutan penting)
  data/        doctors-data.js
  pages/       satu file js per halaman (bmi.js, kalori.js, masuk.js, dst)
```
