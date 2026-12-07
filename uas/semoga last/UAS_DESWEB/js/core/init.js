/* =========================================================
   MED-ALL — INISIALISASI GLOBAL
   Dijalankan di semua halaman. Dimuat PALING AKHIR di antara
   file js/core/*.
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  MedAllApp.initAccessibility();
  MedAllApp.applyUserToDOM();
});
