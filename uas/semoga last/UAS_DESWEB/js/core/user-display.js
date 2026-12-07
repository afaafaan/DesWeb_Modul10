/* =========================================================
   MED-ALL — TAMPILKAN DATA PENGGUNA KE HALAMAN
   Mengisi elemen ber-atribut data-* dengan data akun:
   data-header-account, data-user-first, data-user-full,
   data-user-email, dan data-bind-user="..." (untuk input form).
   Dimuat SETELAH user-account.js
   ========================================================= */

Object.assign(MedAllApp, {
  applyUserToDOM() {
    const user = this.getUser();

    this.updateHeaderAccountButton(user);
    this.updateGreetings(user);
    this.fillFormInputs(user);
  },

  // Tombol header: "Masuk" vs "Nama · Akun saya"
  updateHeaderAccountButton(user) {
    document.querySelectorAll('[data-header-account]').forEach(el => {
      if (user.loggedIn) {
        el.textContent = `${user.firstName} · Akun saya`;
        el.setAttribute('href', 'dashboard.html');
      } else {
        el.textContent = 'Masuk';
        el.setAttribute('href', 'masuk.html');
      }
    });
  },

  // Sapaan dinamis ("Halo, Nadia." / nama lengkap / email)
  updateGreetings(user) {
    document.querySelectorAll('[data-user-first]').forEach(el => {
      el.textContent = user.firstName;
    });
    document.querySelectorAll('[data-user-full]').forEach(el => {
      el.textContent = user.fullName;
    });
    document.querySelectorAll('[data-user-email]').forEach(el => {
      el.textContent = user.email;
    });
  },

  // Isi otomatis input form yang punya atribut data-bind-user
  fillFormInputs(user) {
    const fields = {
      fullName: user.fullName,
      email: user.email,
      dob: user.dob,
      height: user.height,
      phone: user.phone
    };
    Object.entries(fields).forEach(([key, value]) => {
      document.querySelectorAll(`[data-bind-user="${key}"]`).forEach(el => {
        if ('value' in el) el.value = value;
      });
    });
  }
});
