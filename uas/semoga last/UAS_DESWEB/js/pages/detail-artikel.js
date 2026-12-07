/* Logika halaman detail-artikel.html */

document.getElementById('btnSimpanArt').addEventListener('click', function() {
  this.textContent = 'Tersimpan di koleksi ✓';
  this.classList.remove('btn-outline');
  this.classList.add('btn-primary');
});
