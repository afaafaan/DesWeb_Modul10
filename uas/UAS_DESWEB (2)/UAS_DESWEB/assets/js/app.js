/* =========================================================
   MED-ALL — GLOBAL STATE & USER ACCOUNT MANAGER
   Mendukung pergantian nama pengguna secara dinamis di seluruh halaman
   ========================================================= */

// Lokasi file ini dipakai sebagai acuan agar link dinamis benar dari halaman mana pun
// (index.html di root maupun halaman di dalam pages/...), termasuk saat dibuka via file://
const MEDALL_SCRIPT_URL = document.currentScript ? document.currentScript.src : '';
const medallUrl = (pathFromRoot) =>
  new URL('../../' + pathFromRoot, MEDALL_SCRIPT_URL).href;

const MedAllApp = {
  getUser() {
    const loggedIn = localStorage.getItem('medall_logged_in') === 'true';
    const fullName = localStorage.getItem('medall_user_name') || 'Nadia Rahma';
    const firstName = fullName.trim().split(/\s+/)[0] || 'Nadia';
    const email = localStorage.getItem('medall_user_email') || 'nadia.rahma@example.com';
    const dob = localStorage.getItem('medall_user_dob') || '14 Mei 1998';
    const height = localStorage.getItem('medall_user_height') || '165 cm';
    const phone = localStorage.getItem('medall_user_phone') || '0812 •••• 4567';
    return { loggedIn, fullName, firstName, email, dob, height, phone };
  },

  login(nameInput, emailInput) {
    const cleanName = (nameInput || '').trim() || 'Nadia Rahma';
    const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '') || 'pengguna';
    const cleanEmail = (emailInput || '').trim() || `${slug}@example.com`;
    localStorage.setItem('medall_logged_in', 'true');
    localStorage.setItem('medall_user_name', cleanName);
    localStorage.setItem('medall_user_email', cleanEmail);
  },

  logout() {
    localStorage.setItem('medall_logged_in', 'false');
    window.location.href = medallUrl('index.html');
  },

  applyUserToDOM() {
    const user = this.getUser();

    // Update tombol header ("Masuk" vs "Nama · Akun saya")
    document.querySelectorAll('[data-header-account]').forEach(el => {
      if (user.loggedIn) {
        el.textContent = `${user.firstName} · Akun saya`;
        el.setAttribute('href', medallUrl('pages/akun/dashboard.html'));
      } else {
        el.textContent = 'Masuk';
        el.setAttribute('href', medallUrl('pages/auth/masuk.html'));
      }
    });

    // Update sapaan dinamis ("Halo, Nadia." / "Halo Budi, apa kabarmu hari ini?")
    document.querySelectorAll('[data-user-first]').forEach(el => {
      el.textContent = user.firstName;
    });

    document.querySelectorAll('[data-user-full]').forEach(el => {
      el.textContent = user.fullName;
    });

    document.querySelectorAll('[data-user-email]').forEach(el => {
      el.textContent = user.email;
    });

    // Isi otomatis input form jika punya atribut data-bind-user
    document.querySelectorAll('[data-bind-user="fullName"]').forEach(el => {
      if ('value' in el) el.value = user.fullName;
    });
    document.querySelectorAll('[data-bind-user="email"]').forEach(el => {
      if ('value' in el) el.value = user.email;
    });
    document.querySelectorAll('[data-bind-user="dob"]').forEach(el => {
      if ('value' in el) el.value = user.dob;
    });
    document.querySelectorAll('[data-bind-user="height"]').forEach(el => {
      if ('value' in el) el.value = user.height;
    });
    document.querySelectorAll('[data-bind-user="phone"]').forEach(el => {
      if ('value' in el) el.value = user.phone;
    });
  },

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
};

document.addEventListener('DOMContentLoaded', () => {
  MedAllApp.initAccessibility();
  MedAllApp.applyUserToDOM();
});
