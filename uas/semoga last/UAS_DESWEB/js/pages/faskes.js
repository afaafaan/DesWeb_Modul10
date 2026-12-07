/* Logika halaman faskes.html */

const fkQuery = document.getElementById('faskesQuery');
const fkPills = document.querySelectorAll('#faskesPills .pill');
const fkItems = document.querySelectorAll('.faskes-item');
let fkType = 'semua';

function filterFaskes() {
  const q = fkQuery.value.toLowerCase().trim();
  let shown = 0;
  fkItems.forEach(item => {
    const okType = fkType === 'semua' || (fkType === '24jam' ? item.dataset['24'] === 'true' : item.dataset.type === fkType);
    const okText = item.dataset.name.toLowerCase().includes(q) || item.dataset.type.toLowerCase().includes(q);
    const show = okType && okText;
    item.style.display = show ? 'block' : 'none';
    if (show) shown++;
  });
  document.getElementById('faskesCount').textContent = `${shown} fasilitas contoh di area pilihan`;
}
fkQuery.addEventListener('input', filterFaskes);
fkPills.forEach(p => p.addEventListener('click', () => {
  fkPills.forEach(x => x.classList.remove('active'));
  p.classList.add('active');
  fkType = p.dataset.type;
  filterFaskes();
}));
