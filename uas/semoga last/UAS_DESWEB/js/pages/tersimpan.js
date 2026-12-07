/* Logika halaman tersimpan.html */

document.getElementById('cariTersimpan').addEventListener('input', function() {
  const q = this.value.toLowerCase().trim();
  document.querySelectorAll('.saved-item').forEach(el => {
    el.style.display = el.dataset.title.toLowerCase().includes(q) ? 'flex' : 'none';
  });
});

document.querySelectorAll('#savedPills .pill').forEach(p => {
  p.addEventListener('click', () => {
    document.querySelectorAll('#savedPills .pill').forEach(x => x.classList.remove('active'));
    p.classList.add('active');
    const t = p.dataset.type;
    document.getElementById('savedArticlesSec').style.display = (t === 'semua' || t === 'artikel') ? 'block' : 'none';
    document.getElementById('savedThreadsSec').style.display = (t === 'semua' || t === 'diskusi') ? 'block' : 'none';
  });
});
