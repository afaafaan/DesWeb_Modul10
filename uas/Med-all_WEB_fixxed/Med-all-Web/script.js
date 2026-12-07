let currentUser = null;
let fontScale = 1;
let selectedSeverity = 'Ringan';
let selectedDoctor = { name: 'dr. Maya Putri', fee: 'Rp75.000', time: '10.00' };

// 1. NAVIGASI HALAMAN
function navigateTo(viewId) {
  document.querySelectorAll('.page-view').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById('view-' + viewId);
  if (target) target.classList.add('active');

  // Highlight navbar utama
  const navMap = {
    'beranda': 'beranda',
    'artikel': 'artikel',
    'detail-artikel': 'artikel',
    'konsultasi': 'konsultasi',
    'profil-dokter': 'konsultasi',
    'konsultasi-saya': 'konsultasi',
    'komunitas': 'komunitas',
    'detail-thread': 'komunitas'
  };
  const activeNav = navMap[viewId] || '';
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === activeNav);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 2. KONTROL UKURAN TEKS (A- / A / A+)
function changeFontScale(delta) {
  fontScale = Math.min(1.25, Math.max(0.84, +(fontScale + delta).toFixed(2)));
  document.documentElement.style.setProperty('--font-scale', fontScale);
  document.getElementById('fontResetBtn').classList.remove('active');
}

function resetFontScale() {
  fontScale = 1;
  document.documentElement.style.setProperty('--font-scale', 1);
  document.getElementById('fontResetBtn').classList.add('active');
}

// 3. KONTROL TEMA GELAP & TERANG
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  html.setAttribute('data-theme', nextTheme);
  document.getElementById('themeToggleBtn').textContent = nextTheme === 'dark' ? '☀️ Terang' : '🌙 Gelap';
}

// 4. LOGIN, SAPAAN DINAMIS & AKUN
function handleAccountClick() {
  if (currentUser) {
    navigateTo('dashboard');
  } else {
    navigateTo('login');
  }
}

function performLogin() {
  const nameVal = document.getElementById('loginNameInput').value.trim() || 'Alya';
  currentUser = nameVal;
  updateUserUI();
  navigateTo('dashboard');
}

function logoutUser() {
  currentUser = null;
  closeAccountModal();
  updateUserUI();
  navigateTo('beranda');
}

function updateUserUI() {
  const accBtn = document.getElementById('headerAccountBtn');
  const greeting = document.getElementById('greetingBadge');
  const dashLabel = document.getElementById('dashUserLabel');
  const aiLabel = document.getElementById('aiModeLabel');
  const modalText = document.getElementById('modalUserText');

  if (currentUser) {
    accBtn.textContent = 'Dashboard';
    greeting.innerHTML = `👋 Halo, <strong>${currentUser}</strong> — Selamat datang kembali di ruang sehatmu`;
    dashLabel.textContent = `AKUN AKTIF · ${currentUser.toUpperCase()}`;
    aiLabel.textContent = `MED ASK AI · ${currentUser.toUpperCase()}`;
    modalText.textContent = `Akun aktif · ${currentUser}`;
  } else {
    accBtn.textContent = 'Masuk';
    greeting.innerHTML = `👋 Halo, Sobat Sehat — Selamat datang di ruang sehatmu`;
    aiLabel.textContent = `MED ASK AI · MODE TAMU`;
  }
}

function openAccountModal() {
  document.getElementById('accountModal').classList.add('open');
}

function closeAccountModal() {
  document.getElementById('accountModal').classList.remove('open');
}

// 5. FILTER ARTIKEL & DOKTER
function selectCategory(btn, cat) {
  btn.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#articleListGrid .article-card').forEach(card => {
    card.style.display = (cat === 'Semua' || card.dataset.cat === cat) ? 'block' : 'none';
  });
}

function filterArticles() {
  const q = document.getElementById('articleSearch').value.toLowerCase();
  document.querySelectorAll('#articleListGrid .article-card').forEach(card => {
    card.style.display = card.innerText.toLowerCase().includes(q) ? 'block' : 'none';
  });
}

function filterDoctors(btn, spec) {
  btn.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('#doctorGrid .doctor-card').forEach(card => {
    card.style.display = (spec === 'Semua' || card.dataset.spec === spec) ? 'block' : 'none';
  });
}

// 6. PROFIL DOKTER & BOOKING
function openDoctorProfile(name, meta, fee, img) {
  selectedDoctor.name = name;
  selectedDoctor.fee = fee;
  document.getElementById('docProfileName').textContent = name;
  document.getElementById('docProfileMeta').textContent = meta;
  document.getElementById('docProfileFee').textContent = fee;
  document.getElementById('docProfileImg').src = img;
  navigateTo('profil-dokter');
}

function pickSlot(btn) {
  btn.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function pickTime(btn) {
  btn.parentElement.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedDoctor.time = btn.textContent;
}

function confirmBooking() {
  document.getElementById('bookedDocName').textContent = selectedDoctor.name;
  document.getElementById('bookedFee').textContent = selectedDoctor.fee;
  document.getElementById('bookedTime').textContent = selectedDoctor.time;
  navigateTo('konsultasi-saya');
}

// 7. CEK GEJALA
function pickSeverity(btn, level) {
  selectedSeverity = level;
  document.querySelectorAll('.sev-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function showSymptomSummary() {
  const keluhan = document.getElementById('symptomInput').value.trim() || 'Sakit kepala';
  const durasi = document.getElementById('symptomDuration').value;
  document.getElementById('summarySymptomTitle').textContent = keluhan;
  document.getElementById('summarySymptomMeta').textContent = `${selectedSeverity} · ${durasi}`;
  navigateTo('ringkasan-gejala');
}

function saveSymptomToDashboard() {
  const keluhan = document.getElementById('summarySymptomTitle').textContent;
  const list = document.getElementById('dashboardHistoryList');
  const item = document.createElement('div');
  item.className = 'card';
  item.innerHTML = `<strong>Cek gejala · ${keluhan}</strong><div class="article-meta">${selectedSeverity} · Baru saja disimpan</div>`;
  list.prepend(item);
  if (!currentUser) {
    currentUser = 'Alya';
    updateUserUI();
  }
  navigateTo('dashboard');
}

// 8. MED ASK AI
function sendAiPrompt(text) {
  document.getElementById('aiInput').value = text;
  handleAiSend();
}

function handleAiSend() {
  const input = document.getElementById('aiInput');
  const q = input.value.trim();
  if (!q) return;

  const box = document.getElementById('aiChatBox');
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-user';
  userDiv.innerHTML = `<div style="font-size:0.75rem; opacity:0.8; margin-bottom:4px;">${currentUser || 'Kamu'} · Baru saja</div>${q}`;
  box.appendChild(userDiv);

  const aiDiv = document.createElement('div');
  aiDiv.className = 'chat-ai';
  aiDiv.innerHTML = `
    <span class="eyebrow">MED ASK AI · BARU SAJA</span>
    <h3 style="font-size:1.2rem; margin-bottom:6px;">Langkah sederhana yang bisa dicoba.</h3>
    <p style="margin-bottom:8px;">Terkait pertanyaanmu mengenai <em>"${q}"</em>, mulailah dengan mengamati pola harianmu, mencukupi cairan, dan beristirahat cukup.</p>
    <p class="article-meta">Jawaban AI adalah edukasi umum. Konsultasikan dengan dokter di menu Konsultasi bila keluhan berlanjut.</p>
  `;
  box.appendChild(aiDiv);
  input.value = '';
}

// 9. KOMUNITAS
function toggleNewThreadBox() {
  const box = document.getElementById('newThreadBox');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

function publishThread() {
  const title = document.getElementById('newThreadTitle').value.trim();
  if (!title) return;
  const feed = document.getElementById('communityFeed');
  const card = document.createElement('div');
  card.className = 'card';
  card.style.cursor = 'pointer';
  card.onclick = () => navigateTo('detail-thread');
  card.innerHTML = `<span class="eyebrow">KEBIASAAN SEHAT</span><h3 style="font-size:1.3rem; margin-bottom:6px;">${title}</h3><p class="article-meta">${currentUser || 'Anggota'} · 0 balasan · Baru saja</p>`;
  feed.prepend(card);
  document.getElementById('newThreadTitle').value = '';
  document.getElementById('newThreadBody').value = '';
  toggleNewThreadBox();
}

function incrementSupport() {
  const el = document.getElementById('supportCount');
  el.textContent = parseInt(el.textContent, 10) + 1;
}

function sendReply() {
  const inp = document.getElementById('replyInput');
  const txt = inp.value.trim();
  if (!txt) return;
  const wrap = document.getElementById('threadReplies');
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = `<strong>${currentUser || 'Kamu'}</strong> <span class="article-meta">· Baru saja</span><p style="margin-top:6px;">${txt}</p>`;
  wrap.appendChild(div);
  inp.value = '';
}
