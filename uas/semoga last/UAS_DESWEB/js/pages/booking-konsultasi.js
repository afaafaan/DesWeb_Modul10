/* Logika halaman booking-konsultasi.html */

const savedBk = JSON.parse(localStorage.getItem('medall_booking') || 'null');
let selectedMethod = 'Chat online · 30 menit';
if (savedBk) {
  document.getElementById('bkDocName').textContent = savedBk.docName;
  document.getElementById('bkDocMeta').textContent = `${savedBk.docSpec} · ${savedBk.docExp}`;
  document.getElementById('bkDocClinic').textContent = `${savedBk.docClinic} · Profil demo`;
  document.getElementById('bkDocImg').src = savedBk.docImg;
  document.getElementById('bkDate').value = savedBk.date;
  document.getElementById('bkTime').value = savedBk.time;
  document.getElementById('bkFeeLabel').textContent = `Chat ${savedBk.docName}`;
  document.getElementById('bkFeeVal').textContent = savedBk.docPrice;
  document.getElementById('bkTotalVal').textContent = savedBk.docPrice;
}

document.querySelectorAll('#bkMethodPills .pill').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#bkMethodPills .pill').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  selectedMethod = b.dataset.method;
}));

document.getElementById('btnConfirmBooking').addEventListener('click', () => {
  const pName = document.getElementById('bkPatientName').value || MedAllApp.getUser().fullName;
  const dDate = document.getElementById('bkDate').value;
  const dTime = document.getElementById('bkTime').value;
  const kel = document.getElementById('bkKeluhan').value;
  const docName = document.getElementById('bkDocName').textContent;
  const docPrice = document.getElementById('bkTotalVal').textContent;

  document.getElementById('confDocName').textContent = docName;
  document.getElementById('confDocMeta').textContent = document.getElementById('bkDocMeta').textContent;
  document.getElementById('confDocClinic').textContent = document.getElementById('bkDocClinic').textContent;
  document.getElementById('confDocImg').src = document.getElementById('bkDocImg').src;
  document.getElementById('confPatient').textContent = `${pName} · 28 tahun`;
  document.getElementById('confMethod').textContent = selectedMethod;
  document.getElementById('confDate').textContent = dDate;
  document.getElementById('confTime').textContent = `${dTime} WIB`;
  document.getElementById('confTotal').textContent = docPrice;
  document.getElementById('confKeluhan').textContent = `Keluhan awal: ${kel}`;
  document.getElementById('confSummaryLine').textContent = `${dDate} · ${dTime} WIB · ${selectedMethod.split('·')[0].trim()}`;

  document.getElementById('bookingFormView').style.display = 'none';
  document.getElementById('bookingConfirmedView').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
