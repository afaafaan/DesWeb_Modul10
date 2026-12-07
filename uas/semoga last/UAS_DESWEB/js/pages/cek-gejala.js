/* Logika halaman cek-gejala.html */

document.querySelectorAll('[data-q]').forEach(group => {
  group.querySelectorAll('.pill').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

document.getElementById('btnHasilGejala').addEventListener('click', () => {
  const hasDanger = Array.from(document.querySelectorAll('[data-q] .pill.active')).some(b => b.dataset.val === 'yes');
  const keluhan = document.getElementById('keluhanUtama').value || 'Keluhanmu';
  if (hasDanger) {
    document.getElementById('hasilGejalaJudul').textContent = 'Segera periksakan diri ke fasilitas kesehatan.';
    document.getElementById('hasilGejalaDesc').textContent = `Terdapat tanda penyerta pada "${keluhan}" yang perlu dievaluasi langsung oleh tenaga medis.`;
    document.getElementById('hasilGejalaSaran').textContent = '• Kunjungi klinik atau IGD terdekat. • Hindari berkendara sendirian. • Bawa catatan gejala yang dirasakan.';
  } else {
    document.getElementById('hasilGejalaJudul').textContent = 'Perhatikan kondisi dan pantau perubahan.';
    document.getElementById('hasilGejalaDesc').textContent = `"${keluhan}" tergolong ringan tanpa tanda bahaya mendadak. Tetap pantau perkembangan dalam 24 jam.`;
    document.getElementById('hasilGejalaSaran').textContent = '• Istirahat di tempat nyaman. • Minum air dan makan teratur. • Catat durasi serta gejala penyerta.';
  }
});
