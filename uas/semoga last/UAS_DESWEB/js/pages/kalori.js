/* Logika halaman kalori.html */

let goalAdj = 0;
document.querySelectorAll('#kalGoalPills .pill').forEach(p => {
  p.addEventListener('click', () => {
    document.querySelectorAll('#kalGoalPills .pill').forEach(x => x.classList.remove('active'));
    p.classList.add('active');
    goalAdj = parseInt(p.dataset.adj, 10) || 0;
  });
});

document.getElementById('btnHitungKal').addEventListener('click', () => {
  const age = parseFloat(document.getElementById('kalUsia').value) || 28;
  const gender = document.getElementById('kalGender').value;
  const h = parseFloat(document.getElementById('kalTinggi').value) || 165;
  const w = parseFloat(document.getElementById('kalBerat').value) || 62;
  const factor = parseFloat(document.getElementById('kalAktivitas').value) || 1.375;

  const bmr = gender === 'P' ? (10 * w + 6.25 * h - 5 * age - 161) : (10 * w + 6.25 * h - 5 * age + 5);
  const rawTotal = bmr * factor + goalAdj;
  const rounded = Math.round(rawTotal / 10) * 10;

  document.getElementById('kalTotal').textContent = rounded.toLocaleString('id-ID');
  document.getElementById('kalBmr').textContent = `${Math.round(bmr).toLocaleString('id-ID')} kkal`;
  document.getElementById('kalFaktor').textContent = `× ${String(factor).replace('.', ',')}`;
  document.getElementById('kalTdee').textContent = `${Math.round(rawTotal).toLocaleString('id-ID')} ≈ ${rounded.toLocaleString('id-ID')} kkal`;
});
