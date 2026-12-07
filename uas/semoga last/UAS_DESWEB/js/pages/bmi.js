/* Logika halaman bmi.html */

document.getElementById('btnHitungBmi').addEventListener('click', () => {
  const w = parseFloat(document.getElementById('bmiBerat').value) || 62;
  const hCm = parseFloat(document.getElementById('bmiTinggi').value) || 165;
  const hM = hCm / 100;
  const bmi = w / (hM * hM);
  const formatted = bmi.toFixed(1).replace('.', ',');
  let kat = 'Rentang normal';
  if (bmi < 18.5) kat = 'Berat badan kurang';
  else if (bmi >= 25 && bmi < 30) kat = 'Berat badan berlebih';
  else if (bmi >= 30) kat = 'Obesitas';

  document.getElementById('bmiAngka').textContent = formatted;
  document.getElementById('bmiKategori').textContent = `kg/m² · ${kat}`;
  document.getElementById('bmiRumus').textContent = `${w} ÷ (${hM.toFixed(2).replace('.', ',')} × ${hM.toFixed(2).replace('.', ',')})`;
  document.getElementById('bmiBulat').textContent = `${formatted} kg/m²`;
});
