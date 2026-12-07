/* =========================================================
   MED-ALL — AKUN PENGGUNA (data, login, logout)
   Membuat objek global MedAllApp. File ini harus dimuat PERTAMA.
   Data disimpan di localStorage.
   ========================================================= */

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
    window.location.href = 'index.html';
  }
};
