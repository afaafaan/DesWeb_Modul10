/* Logika halaman konsultasi.html */

const searchDoc = document.getElementById('cariDokter');
const dayFilter = document.getElementById('filterJadwal');
const docPills = document.querySelectorAll('#dokterPills .pill');
const docCards = document.querySelectorAll('#dokterGrid .doctor-card');
let activeSpec = 'semua';

function filterDoctors() {
  const q = searchDoc.value.toLowerCase().trim();
  const d = dayFilter.value;
  let count = 0;
  docCards.forEach(c => {
    const okSpec = activeSpec === 'semua' || c.dataset.spec === activeSpec;
    const okDay = d === 'semua' || c.dataset.day === d;
    const okName = c.dataset.name.toLowerCase().includes(q) || c.dataset.spec.toLowerCase().includes(q);
    const show = okSpec && okDay && okName;
    c.style.display = show ? 'flex' : 'none';
    if (show) count++;
  });
  document.getElementById('dokterCount').textContent = `${count} profil contoh · Urutkan: Jadwal terdekat`;
}

searchDoc.addEventListener('input', filterDoctors);
dayFilter.addEventListener('change', filterDoctors);
docPills.forEach(p => p.addEventListener('click', () => {
  docPills.forEach(x => x.classList.remove('active'));
  p.classList.add('active');
  activeSpec = p.dataset.spec;
  filterDoctors();
}));
