/* Logika halaman konsultasi-saya.html */

document.querySelectorAll('#konsulFilterPills .pill').forEach(p => {
  p.addEventListener('click', () => {
    document.querySelectorAll('#konsulFilterPills .pill').forEach(x => x.classList.remove('active'));
    p.classList.add('active');
    const f = p.dataset.filter;
    document.getElementById('secUpcoming').style.display = (f === 'semua' || f === 'upcoming') ? 'block' : 'none';
    document.getElementById('secDone').style.display = (f === 'semua' || f === 'done') ? 'block' : 'none';
  });
});
