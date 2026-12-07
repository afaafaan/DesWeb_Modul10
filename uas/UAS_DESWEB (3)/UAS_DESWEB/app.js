/* =========================================================
   MED-ALL — GLOBAL STATE & PROTOTYPE ACCOUNT MANAGER
   Menyesuaikan tombol header ("Masuk", "Akun", "Dashboard", "Beranda")
   serta panel modal "Ruang sehat milikmu." sesuai mockup.
   ========================================================= */

const MedAllApp = {
  getUser() {
    const loggedIn = localStorage.getItem('medall_logged_in') === 'true';
    const fullName = localStorage.getItem('medall_user_name') || 'Alya';
    const firstName = fullName.trim().split(/\s+/)[0] || 'Alya';
    const email = localStorage.getItem('medall_user_email') || 'alya@example.com';
    return { loggedIn, fullName, firstName, email };
  },

  login(nameInput, emailInput) {
    const cleanName = (nameInput || '').trim() || 'Alya';
    const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$/g, '') || 'alya';
    const cleanEmail = (emailInput || '').trim() || `${slug}@example.com`;
    localStorage.setItem('medall_logged_in', 'true');
    localStorage.setItem('medall_user_name', cleanName);
    localStorage.setItem('medall_user_email', cleanEmail);
  },

  logout() {
    localStorage.setItem('medall_logged_in', 'false');
    window.location.href = 'index.html';
  },

  injectAccountModal() {
    if (document.getElementById('accountPrivacyModal')) return;
    const user = this.getUser();
    const modalHTML = `
      <div class="modal-backdrop" id="accountPrivacyModal">
        <div class="modal-box">
          <h2 class="serif-title" style="font-size:1.85rem;margin-bottom:0.45rem;">Ruang sehat milikmu.</h2>
          <p style="font-weight:600;color:var(--forest);margin-bottom:0.9rem;">Akun contoh · <span data-user-first>${user.firstName}</span></p>
          <p style="font-size:0.92rem;color:var(--text-secondary);margin-bottom:0.9rem;">Riwayat tersimpan selama sesi prototipe ini. Informasi kesehatanmu tidak dikirim ke layanan medis.</p>
          <p style="font-size:0.92rem;color:var(--text-secondary);margin-bottom:1.5rem;">Di aplikasi nyata, kamu dapat mengelola izin, mengunduh, dan menghapus data dari pengaturan akun.</p>
          <a href="dashboard.html" class="btn btn-primary btn-block" style="margin-bottom:0.75rem;">Kembali ke dashboard</a>
          <button type="button" class="btn btn-ghost-link btn-block" onclick="MedAllApp.logout()">Keluar dari akun</button>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modalEl = document.getElementById('accountPrivacyModal');
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) modalEl.classList.remove('open');
    });
  },

  openAccountModal() {
    this.injectAccountModal();
    this.applyUserToDOM();
    document.getElementById('accountPrivacyModal').classList.add('open');
  },

  applyUserToDOM() {
    const user = this.getUser();
    const path = window.location.pathname.split('/').pop() || 'index.html';

    // Update tombol kanan atas sesuai konteks halaman & mockup
    document.querySelectorAll('[data-header-account]').forEach(el => {
      if (path === 'masuk.html') {
        el.textContent = 'Beranda';
        el.setAttribute('href', 'index.html');
        el.onclick = null;
      } else if ((path === 'cek-gejala.html' || path === 'med-ask.html') && user.loggedIn) {
        el.textContent = 'Dashboard';
        el.setAttribute('href', 'dashboard.html');
        el.onclick = null;
      } else if (user.loggedIn || path === 'dashboard.html') {
        el.textContent = 'Akun';
        el.setAttribute('href', '#akun');
        el.onclick = (e) => {
          e.preventDefault();
          MedAllApp.openAccountModal();
        };
      } else {
        el.textContent = 'Masuk';
        el.setAttribute('href', 'masuk.html');
        el.onclick = null;
      }
    });

    // Update elemen yang bergantung pada status login / mode tamu
    document.querySelectorAll('[data-guest-only]').forEach(el => {
      el.style.display = user.loggedIn ? 'none' : '';
    });
    document.querySelectorAll('[data-auth-only]').forEach(el => {
      el.style.display = user.loggedIn ? '' : 'none';
    });

    document.querySelectorAll('[data-user-first]').forEach(el => {
      el.textContent = user.firstName;
    });
    document.querySelectorAll('[data-user-full]').forEach(el => {
      el.textContent = user.fullName;
    });
    document.querySelectorAll('[data-user-email]').forEach(el => {
      el.textContent = user.email;
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  MedAllApp.applyUserToDOM();
});