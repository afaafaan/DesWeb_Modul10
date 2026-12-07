/* =========================================================
   MED-ALL — AKSESIBILITAS (mode gelap & ukuran huruf)
   Dimuat SETELAH user-account.js
   ========================================================= */

Object.assign(MedAllApp, {
  initAccessibility() {
    if (localStorage.getItem('medall_dark') === 'true') {
      document.body.classList.add('dark-mode');
    }
    const fontSize = localStorage.getItem('medall_font') || 'normal';
    if (fontSize === 'lg') document.documentElement.classList.add('font-lg');
    if (fontSize === 'sm') document.documentElement.classList.add('font-sm');
  },

  toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('medall_dark', isDark ? 'true' : 'false');
  },

  setFontSize(size) {
    document.documentElement.classList.remove('font-sm', 'font-lg');
    if (size === 'lg') document.documentElement.classList.add('font-lg');
    if (size === 'sm') document.documentElement.classList.add('font-sm');
    localStorage.setItem('medall_font', size);
  }
});
