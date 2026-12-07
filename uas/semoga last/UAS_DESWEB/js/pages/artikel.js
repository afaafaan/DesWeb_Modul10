/* Logika halaman artikel.html */

const searchInput = document.getElementById('searchArtikel');
const pills = document.querySelectorAll('#artikelPills .pill');
const cards = document.querySelectorAll('#artikelGrid .article-card');
let activeCat = 'semua';

function filterArtikel() {
  const q = searchInput.value.toLowerCase().trim();
  let shown = 0;
  cards.forEach(c => {
    const matchCat = activeCat === 'semua' || c.dataset.cat === activeCat;
    const matchText = c.dataset.title.toLowerCase().includes(q) || c.dataset.cat.toLowerCase().includes(q);
    const ok = matchCat && matchText;
    c.style.display = ok ? 'flex' : 'none';
    if (ok) shown++;
  });
  document.getElementById('artikelCount').textContent = `Menampilkan ${shown} dari 42 artikel`;
}
searchInput.addEventListener('input', filterArtikel);
pills.forEach(p => p.addEventListener('click', () => {
  pills.forEach(x => x.classList.remove('active'));
  p.classList.add('active');
  activeCat = p.dataset.cat;
  filterArtikel();
}));
