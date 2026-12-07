/* Logika halaman med-ask.html */

const chatStream = document.getElementById('chatStream');
const inputMedAsk = document.getElementById('inputMedAsk');

function sendQuickPrompt(text) {
  if (!text.trim()) return;
  const userDiv = document.createElement('div');
  userDiv.className = 'card-sand';
  userDiv.style.padding = '1.1rem 1.3rem';
  userDiv.innerHTML = `<span class="eyebrow" style="margin-bottom:0.25rem;">KAMU · BARU SAJA</span><p style="font-size:0.94rem;">${text}</p>`;
  chatStream.appendChild(userDiv);

  const botDiv = document.createElement('div');
  botDiv.className = 'card-soft';
  botDiv.style.padding = '1.25rem 1.35rem';
  botDiv.innerHTML = `<span class="eyebrow" style="margin-bottom:0.45rem;">MED-ASK · BARU SAJA</span><p style="font-size:0.93rem;margin-bottom:0.5rem;">Terima kasih sudah berbagi informasi mengenai "${text}". Langkah aman berikutnya adalah mencatat pola harian (jam tidur, asupan air, serta keluhan penyerta) dan mendiskusikannya dengan dokter bila keluhan berlanjut.</p><span class="article-meta">Informasi edukasi umum · Bukan diagnosis medis.</span>`;
  chatStream.appendChild(botDiv);
  inputMedAsk.value = '';
}

document.getElementById('btnKirimChat').addEventListener('click', () => sendQuickPrompt(inputMedAsk.value));
inputMedAsk.addEventListener('keydown', e => { if (e.key === 'Enter') sendQuickPrompt(inputMedAsk.value); });
document.getElementById('btnHapusChat').addEventListener('click', () => { chatStream.innerHTML = ''; });
document.getElementById('btnChatBaru').addEventListener('click', () => { location.reload(); });
