/* Logika halaman detail-thread.html */

let likes = 24;
document.getElementById('btnDukungThread').addEventListener('click', () => {
  likes++;
  document.getElementById('dukungCount').textContent = likes;
});
document.getElementById('btnKirimBalasan').addEventListener('click', () => {
  const txt = document.getElementById('replyText').value.trim();
  if (!txt) return;
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `<div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;"><strong>${MedAllApp.getUser().fullName}</strong><span class="article-meta">Baru saja</span></div><p style="font-size:0.92rem;color:var(--text-secondary);">${txt}</p>`;
  document.getElementById('replyList').appendChild(div);
  document.getElementById('replyText').value = '';
});
