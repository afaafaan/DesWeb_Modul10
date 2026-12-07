/* Logika halaman komunitas.html */

const qThread = document.getElementById('cariThread');
const pThreads = document.querySelectorAll('#komunitasPills .pill');
const rows = document.querySelectorAll('.thread-row');
let catThread = 'semua';

// Tambahkan diskusi baru dari localStorage jika pengguna baru saja membuatnya
const customThreads = JSON.parse(localStorage.getItem('medall_custom_threads') || '[]');
const listContainer = document.getElementById('threadList');
customThreads.forEach(t => {
  const a = document.createElement('a');
  a.href = 'detail-thread.html';
  a.className = 'thread-row';
  a.dataset.cat = t.cat;
  a.dataset.title = t.title;
  a.style.paddingBottom = '1.25rem';
  a.style.borderBottom = '1px solid var(--border-sand)';
  a.innerHTML = `<span class="eyebrow" style="margin-bottom:0.25rem;">${t.cat.toUpperCase()}</span><h3 class="card-title-serif" style="margin-bottom:0.35rem;">${t.title}</h3><p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:0.45rem;">${t.body}</p><span class="article-meta">${t.author} · Baru saja · 0 balasan · 1 dukungan</span>`;
  listContainer.prepend(a);
});

function filterThreads() {
  const q = qThread.value.toLowerCase().trim();
  document.querySelectorAll('.thread-row').forEach(r => {
    const okCat = catThread === 'semua' || r.dataset.cat === catThread;
    const okTxt = r.dataset.title.toLowerCase().includes(q);
    r.style.display = (okCat && okTxt) ? 'block' : 'none';
  });
}
qThread.addEventListener('input', filterThreads);
pThreads.forEach(p => p.addEventListener('click', () => {
  pThreads.forEach(x => x.classList.remove('active'));
  p.classList.add('active');
  catThread = p.dataset.cat;
  filterThreads();
}));
