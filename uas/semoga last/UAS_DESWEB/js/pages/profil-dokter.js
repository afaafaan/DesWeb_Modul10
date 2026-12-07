/* Logika halaman profil-dokter.html: isi profil dari doctorsDB + pilih jadwal.
   Butuh js/data/doctors-data.js (dimuat lebih dulu). */

const params = new URLSearchParams(window.location.search);
const docKey = params.get('doc') || 'maya';
const doc = doctorsDB[docKey] || doctorsDB.maya;

document.getElementById('bcSpec').textContent = doc.spec;
document.getElementById('bcName').textContent = doc.name;
document.getElementById('docEyebrow').textContent = `KONSULTASI / ${doc.spec.toUpperCase()} / ${doc.name.toUpperCase()}`;
document.getElementById('docRoleBadge').textContent = `${doc.spec.toUpperCase()} · PROFIL DEMO`;
document.getElementById('docFullName').textContent = doc.name;
document.getElementById('docExp').textContent = doc.exp;
document.getElementById('docClinic').textContent = doc.clinic;
document.getElementById('docAvatar').src = doc.img;
document.getElementById('docAbout').textContent = doc.about;
document.getElementById('docEdu').textContent = doc.edu;
document.getElementById('docLocation').textContent = doc.loc;
document.getElementById('docPrice').textContent = doc.price;
document.getElementById('docTags').innerHTML = doc.tags.map(t => `<span class="pill">${t}</span>`).join('');

let chosenDate = 'Kamis, 29 Oktober 2026';
let chosenTime = '10.00–10.30';

document.querySelectorAll('#datePills .pill').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#datePills .pill').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  chosenDate = b.dataset.date;
  document.getElementById('selectedDateLabel').textContent = chosenDate;
}));

document.querySelectorAll('#timePills .pill').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#timePills .pill').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  chosenTime = b.dataset.time;
}));

document.getElementById('btnLanjutBooking').addEventListener('click', () => {
  localStorage.setItem('medall_booking', JSON.stringify({
    docName: doc.name, docSpec: doc.spec, docExp: doc.exp.split('·')[0].trim(),
    docClinic: doc.clinic.split(',')[0], docPrice: doc.price, docImg: doc.img,
    date: chosenDate, time: chosenTime
  }));
});
