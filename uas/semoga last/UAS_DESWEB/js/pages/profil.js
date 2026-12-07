/* Logika halaman profil.html */

document.getElementById('btnSimpanProfil').addEventListener('click', () => {
  const newName = document.getElementById('profNama').value.trim() || 'Nadia Rahma';
  const newEmail = document.getElementById('profEmail').value.trim();
  const newDob = document.getElementById('profDob').value.trim();
  const newHeight = document.getElementById('profHeight').value.trim();

  MedAllApp.login(newName, newEmail);
  localStorage.setItem('medall_user_dob', newDob);
  localStorage.setItem('medall_user_height', newHeight);
  MedAllApp.applyUserToDOM();
  alert(`Profil diperbarui! Nama sapaan di seluruh website kini menjadi "${MedAllApp.getUser().firstName}".`);
});
