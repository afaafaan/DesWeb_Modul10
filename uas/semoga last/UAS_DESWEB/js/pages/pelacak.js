/* Logika halaman pelacak.html */

let currentWater = 1500;
function updateWaterUI() {
  document.getElementById('waterVal').textContent = currentWater.toLocaleString('id-ID');
  const pct = Math.min(100, Math.round((currentWater / 2000) * 100));
  document.getElementById('waterBar').style.width = pct + '%';
}
function addWater(ml) { currentWater += ml; updateWaterUI(); }
function resetWater() { currentWater = 0; updateWaterUI(); }
document.querySelectorAll('#pelacakTabs .pill').forEach(p => p.addEventListener('click', () => {
  document.querySelectorAll('#pelacakTabs .pill').forEach(x => x.classList.remove('active'));
  p.classList.add('active');
}));
