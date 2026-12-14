// Konfigurasi
const CONFIG = {
  examDuration: 30 * 60, // 30 menit dalam detik
  gasEndpoint: "https://script.google.com/macros/s/AKfycbxuO4bCT8PKhXk4Pop-wySU9TK2XVrZN7n86Mjnk9p1tM4X3STSONQN70s7JvcwCFBv/exec" // Update setelah deploy
};

// State
let state = {
  user: null,
  currentQuestion: 0,
  answers: {},
  timeLeft: CONFIG.examDuration,
  timerInterval: null
};

// Inisialisasi
document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage();
  setupEventListeners();
  if (state.user) {
    showPage("exam-page");
    startTimer();
    renderExam();
  } else {
    showPage("login-page");
  }
});

function setupEventListeners() {
  document.getElementById("login-form").addEventListener("submit", handleLogin);
  document.getElementById("prev-btn").addEventListener("click", () => navigate(-1));
  document.getElementById("next-btn").addEventListener("click", () => navigate(1));
  document.getElementById("finish-btn").addEventListener("click", submitExam);
  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}

function handleLogin(e) {
  e.preventDefault();
  state.user = {
    nama: document.getElementById("nama").value.trim(),
    kelas: document.getElementById("kelas").value.trim(),
    nis: document.getElementById("nis").value.trim()
  };
  state.timeLeft = CONFIG.examDuration;
  saveToLocalStorage();
  showPage("exam-page");
  startTimer();
  renderExam();
}

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

function startTimer() {
  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    updateTimerDisplay();
    saveToLocalStorage();
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      alert("Waktu habis! Jawaban akan dikirim otomatis.");
      submitExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(state.timeLeft / 60).toString().padStart(2, "0");
  const s = (state.timeLeft % 60).toString().padStart(2, "0");
  document.getElementById("timer").textContent = `${m}:${s}`;
  if (state.timeLeft < 300) document.getElementById("timer").style.color = "var(--danger)";
}

function renderExam() {
  document.getElementById("display-nama").textContent = state.user.nama;
  document.getElementById("display-nis").textContent = state.user.nis;
  renderQuestionNav();
  renderQuestion(state.currentQuestion);
}

function renderQuestionNav() {
  const nav = document.getElementById("question-nav");
  nav.innerHTML = "";
  QUESTIONS.forEach((q, idx) => {
    const btn = document.createElement("button");
    btn.className = "nav-btn";
    btn.textContent = idx + 1;
    if (idx === state.currentQuestion) btn.classList.add("active");
    if (state.answers[q.id]) btn.classList.add("answered");
    btn.onclick = () => {
      saveCurrentAnswer();
      state.currentQuestion = idx;
      renderExam();
    };
    nav.appendChild(btn);
  });
  
  const progress = ((Object.keys(state.answers).length) / QUESTIONS.length) * 100;
  document.getElementById("progress-fill").style.width = `${progress}%`;
  document.getElementById("progress-text").textContent = `Soal ${state.currentQuestion + 1} dari ${QUESTIONS.length}`;
  
  document.getElementById("prev-btn").disabled = state.currentQuestion === 0;
  document.getElementById("next-btn").textContent = state.currentQuestion === QUESTIONS.length - 1 ? "Selesai & Kirim" : "Selanjutnya";
}

function renderQuestion(index) {
  const q = QUESTIONS[index];
  const container = document.getElementById("question-container");
  let html = `<div class="question-text">`;
  
  if (q.question.text) html += `<p>${q.question.text}</p>`;
  if (q.question.math) html += `<p>$${q.question.math}$</p>`;
  if (q.question.img) html += `<img src="${q.question.img}" class="question-img" alt="Gambar Soal">`;
  html += `</div>`;

  if (q.type === "pg" || q.type === "true-false") {
    q.options.forEach(opt => {
      const isChecked = state.answers[q.id] === opt.id ? "checked" : "";
      let label = opt.text || "";
      if (opt.math) label = `$${opt.math}$`;
      html += `
        <label class="option-item">
          <input type="radio" name="q_${q.id}" value="${opt.id}" ${isChecked} onchange="saveCurrentAnswer()">
          <span>${label}</span>
        </label>`;
    });
  } else if (q.type === "multiple") {
    const currentAns = state.answers[q.id] || [];
    q.options.forEach(opt => {
      const isChecked = currentAns.includes(opt.id) ? "checked" : "";
      let label = opt.text || "";
      if (opt.math) label = `$${opt.math}$`;
      html += `
        <label class="option-item">
          <input type="checkbox" name="q_${q.id}" value="${opt.id}" ${isChecked} onchange="saveCurrentAnswer()">
          <span>${label}</span>
        </label>`;
    });
  } else if (q.type === "matching") {
    const currentAns = state.answers[q.id] || {};
    q.options.forEach(pair => {
      const selected = currentAns[pair.id] || "";
      let leftLabel = pair.left.text || "";
      if (pair.left.math) leftLabel = `$${pair.left.math}$`;
      
      html += `<div class="matching-row"><span>${leftLabel}</span><select onchange="saveCurrentAnswer()" data-pair="${pair.id}">`;
      html += `<option value="">-- Pilih Jawaban --</option>`;
      pair.choices.forEach(choice => {
        const isSelected = selected === choice ? "selected" : "";
        html += `<option value="${choice}" ${isSelected}>${choice}</option>`;
      });
      html += `</select></div>`;
    });
  }

  container.innerHTML = html;
  
  // Render KaTeX
  if (window.renderMathInElement) {
    renderMathInElement(container, {
      delimiters: [{ left: "$", right: "$", display: false }],
      throwOnError: false
    });
  }
}

function saveCurrentAnswer() {
  const q = QUESTIONS[state.currentQuestion];
  if (q.type === "pg" || q.type === "true-false") {
    const selected = document.querySelector(`input[name="q_${q.id}"]:checked`);
    if (selected) state.answers[q.id] = selected.value;
  } else if (q.type === "multiple") {
    const checked = Array.from(document.querySelectorAll(`input[name="q_${q.id}"]:checked`)).map(el => el.value);
    state.answers[q.id] = checked;
  } else if (q.type === "matching") {
    const selects = document.querySelectorAll(`.matching-row select`);
    const ans = {};
    selects.forEach(sel => {
      if (sel.value) ans[sel.dataset.pair] = sel.value;
    });
    state.answers[q.id] = ans;
  }
  saveToLocalStorage();
  renderQuestionNav();
}

function navigate(direction) {
  saveCurrentAnswer();
  const newIndex = state.currentQuestion + direction;
  if (newIndex >= 0 && newIndex < QUESTIONS.length) {
    state.currentQuestion = newIndex;
    renderExam();
  } else if (newIndex >= QUESTIONS.length) {
    submitExam();
  }
}

function submitExam() {
  if (!confirm("Apakah Anda yakin ingin menyelesaikan ujian? Jawaban tidak dapat diubah setelah dikirim.")) return;
  
  saveCurrentAnswer();
  clearInterval(state.timerInterval);
  
  // Hitung Skor
  let totalScore = 0;
  let maxScore = 0;
  const summary = [];

  QUESTIONS.forEach(q => {
    maxScore += q.score;
    let isCorrect = false;
    let userAns = state.answers[q.id];

    if (q.type === "pg" || q.type === "true-false") {
      isCorrect = userAns === q.answer;
    } else if (q.type === "multiple") {
      const sortedUser = (userAns || []).sort().join(",");
      const sortedCorrect = q.answer.sort().join(",");
      isCorrect = sortedUser === sortedCorrect;
    } else if (q.type === "matching") {
      const userPairs = Object.entries(userAns || {}).sort((a,b) => a[0].localeCompare(b[0]));
      const correctPairs = Object.entries(q.answer).sort((a,b) => a[0].localeCompare(b[0]));
      isCorrect = JSON.stringify(userPairs) === JSON.stringify(correctPairs);
    }

    if (isCorrect) totalScore += q.score;
    summary.push({ id: q.id, correct: isCorrect });
  });

  const finalScore = Math.round((totalScore / maxScore) * 100);
  
  // Tampilkan Hasil Sementara
  showPage("result-page");
  document.getElementById("final-score").textContent = finalScore;
  
  let summaryHtml = "<h3>Ringkasan Jawaban</h3>";
  summary.forEach(s => {
    summaryHtml += `<div class="summary-item">
      <span>Soal ${s.id}</span>
      <span class="${s.correct ? 'summary-correct' : 'summary-wrong'}">${s.correct ? 'Benar' : 'Salah'}</span>
    </div>`;
  });
  document.getElementById("answer-summary").innerHTML = summaryHtml;

  // Kirim ke Google Apps Script
  sendToGoogleDrive(finalScore);
}

function sendToGoogleDrive(score) {
  const statusEl = document.getElementById("submission-status");
  statusEl.className = "status-message status-loading";
  statusEl.textContent = "Mengirim jawaban ke server...";

  const payload = {
    timestamp: new Date().toISOString(),
    user: state.user,
    score: score,
    answers: state.answers
  };

  // Gunakan no-cors jika endpoint GAS tidak mengatur header CORS dengan sempurna, 
  // tetapi untuk membaca respons, GAS harus mengembalikan header yang benar.
  fetch(CONFIG.gasEndpoint, {
    method: "POST",
    mode: "no-cors", // Diperlukan untuk GAS Web App agar tidak diblokir browser
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  }).then(() => {
    // Karena mode no-cors, kita asumsikan sukses jika tidak ada network error
    statusEl.className = "status-message status-success";
    statusEl.textContent = "✅ Jawaban berhasil dikirim dan disimpan ke Google Drive!";
    localStorage.removeItem(`exam_progress_${state.user.nis}`);
  }).catch(err => {
    console.error(err);
    statusEl.className = "status-message status-error";
    statusEl.textContent = "❌ Gagal mengirim. Silakan hubungi pengawas ujian.";
  });
}

function saveToLocalStorage() {
  if (state.user) {
    localStorage.setItem(`exam_progress_${state.user.nis}`, JSON.stringify(state));
  }
}

function loadFromLocalStorage() {
  // Cari session aktif (sederhana: ambil dari NIS jika ada di URL atau prompt, 
  // di sini kita cek semua key localStorage yang cocok pola)
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith("exam_progress_")) {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && saved.user) {
        state = saved;
        break;
      }
    }
  }
}
