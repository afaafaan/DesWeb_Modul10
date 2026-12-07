/* Logika halaman masuk.html */

function switchAuthTab(mode) {
  const isDaftar = mode === 'daftar';
  document.getElementById('tabMasuk').classList.toggle('active', !isDaftar);
  document.getElementById('tabDaftar').classList.toggle('active', isDaftar);
  document.getElementById('btnSubmitAuth').textContent = isDaftar ? 'Buat akun & masuk →' : 'Masuk ke dashboard →';
  document.getElementById('authSwitchHint').textContent = isDaftar ? 'Sudah punya akun?' : 'Belum punya akun?';
}

function quickLogin(fullName) {
  MedAllApp.login(fullName, '');
  MedAllApp.applyUserToDOM();
  document.getElementById('modalUserName').textContent = MedAllApp.getUser().firstName;
  document.getElementById('welcomeModal').classList.add('open');
}

document.getElementById('authForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nama = document.getElementById('loginNama').value;
  const email = document.getElementById('loginEmail').value;
  MedAllApp.login(nama, email);
  MedAllApp.applyUserToDOM();
  document.getElementById('modalUserName').textContent = MedAllApp.getUser().firstName;
  document.getElementById('welcomeModal').classList.add('open');
});
