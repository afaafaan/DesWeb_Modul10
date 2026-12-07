/* Logika halaman buat-diskusi.html */

document.getElementById('btnTerbitkan').addEventListener('click', () => {
  const list = JSON.parse(localStorage.getItem('medall_custom_threads') || '[]');
  list.push({
    title: document.getElementById('diskusiJudul').value,
    cat: document.getElementById('diskusiKategori').value,
    body: document.getElementById('diskusiIsi').value,
    author: document.getElementById('diskusiAuthor').value || MedAllApp.getUser().fullName
  });
  localStorage.setItem('medall_custom_threads', JSON.stringify(list));
  window.location.href = 'komunitas.html';
});
