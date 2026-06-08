/* ==========================================
   KARNUNG - Kartu Digital
   JavaScript: Navigation, Self-Reflection Game, Animations
   ========================================== */

// ---- STATE ----
let currentSlide = 1;
let scenarioIndex = 0;
let scenarioResponses = [];
let scenarioAnswered = false;

// ---- SCENARIO DATA ----
const scenarioData = [
  {
    scenario: "Kamu lagi sedih banget, tapi ada teman yang minta tolong. Apa yang kamu lakuin?",
    emoji: "😔",
    options: [
      {
        text: "Tetap bantu, meskipun lagi sakit hati",
        feedback: "Kamu tipe yang sering mengorbankan perasaan sendiri untuk orang lain. Kamu baik banget, tapi jangan lupa — perasaanmu juga penting lho. Nggak apa-apa kalau sesekali bilang 'aku lagi nggak baik-baik saja'."
      },
      {
        text: "Bilang jujur kalo lagi nggak bisa, tapi nanti bantu",
        feedback: "Kamu sudah mulai belajar menetapkan batasan yang sehat! Itu tanda kedewasaan emosional. Mengakui keterbatasan diri bukan egois — itu justru jujur pada diri sendiri."
      },
      {
        text: "Pura-pura baik-baik aja terus bantu tanpa bilang apa-apa",
        feedback: "Ini yang disebut Carl Rogers sebagai 'memakai topeng'. Kamu terbiasa menyembunyikan perasaan asli agar terlihat kuat. Tapi ingat ya — lama-lama itu melelahkan. Kamu boleh kok jujur tentang perasaanmu."
      },
      {
        text: "Diam aja dan menghindar karena nggak tahu harus bilang apa",
        feedback: "Kamu sedang dalam kondisi overwhelmed — dan itu wajar. Kadang otak kita butuh diam sebentar untuk memproses emosi. Nggak harus selalu punya jawaban. Istirahat dulu nggak apa-apa."
      }
    ]
  },
  {
    scenario: "Kamu lagi capek banget secara emosional, tapi orang-orang bilang 'kamu harus kuat'. Kamu ngerasain apa?",
    emoji: "😮‍💨",
    options: [
      {
        text: "Aku memang harus kuat, nggak boleh lemah",
        feedback: "Kamu sudah terlalu lama memegang standar 'harus kuat' dari orang lain. Rogers bilang, manusia nggak harus selalu kuat — boleh lelah, boleh sedih, boleh minta tolong. Lemah bukan berarti gagal, itu berarti kamu manusia."
      },
      {
        text: "Aku capek, tapi nggak tahu harus cerita ke siapa",
        feedback: "Perasaan ini sangat valid. Kadang yang bikin kita makin capek bukan masalahnya, tapi merasa sendirian dalam menghadapinya. Tapi percaya deh — ada orang yang siap mendengarkan. Mulai dari satu orang dulu, nggak harus banyak."
      },
      {
        text: "Ya udah, tahan aja. Nanti juga sembuh sendiri",
        feedback: "'Tahan terus' terdengar kuat, tapi sebenarnya itu cara menunda masalah. Emosi yang dipendam nggak hilang — cuma tertumpuk. Rogers percaya bahwa kejujuran pada diri sendiri adalah langkah pertama pemulihan."
      },
      {
        text: "Aku ngerasa bersalah karena nggak kuat seperti yang lain",
        feedback: "Kamu membandingkan diri dengan orang lain, padahal setiap orang punya batas yang beda. Perasaan bersalah ini justru menunjukkan kamu peduli — tapi tolong, beri dirimu belas kasih yang sama seperti yang kamu kasih ke orang lain."
      }
    ]
  },
  {
    scenario: "Kamu lagi overthinking malem-malem, terus ada notif chat dari seseorang. Reaksi kamu?",
    emoji: "🌙",
    options: [
      {
        text: "Wah, siapa ya? Langsung cek hp dengan harapan baru",
        feedback: "Kamu mencari koneksi di saat vulnerable. Itu manusiawi banget! Tapi hati-hati ya — jangan sampai ketergantungan sama validasi orang lain untuk merasa lebih baik. Kamu juga bisa jadi sumber kenyamanan untuk dirimu sendiri."
      },
      {
        text: "Nggak peduli, lagi fokus sama pikiran sendiri",
        feedback: "Kamu sedang dalam mode introspeksi — dan itu nggak salah. Tapi kalau overthinking udah terlalu lama, kadang distraksi sehat (bukan pelarian) bisa bantu. Ngobrol sama orang trusted bisa jadi langkah kecil."
      },
      {
        text: "Baca tapi nggak dibales, males ngobrol",
        feedback: "'Emotional withdrawal' — kamu menarik diri karena terlalu lelah secara emosional. Ini bentuk pertahanan diri, dan itu wajar. Tapi pastikan kamu nggak terjebak terlalu lama di sana. Kadang satu pesan singkat bisa jadi pintu keluar."
      },
      {
        text: "Dibales pura-pura seru biar nggak ada yang curiga",
        feedback: "'Masking' — kamu menyembunyikan keadaan aslimu demi menjaga image. Rogers akan bilang: kamu sedang menekan perasaan aslimu karena takut dihakimi. Kamu layak diterima apa adanya, tanpa topeng."
      }
    ]
  },
  {
    scenario: "Kamu lagi di keramaian, tapi ngerasa kesepian banget. Apa yang kamu lakuin?",
    emoji: "👥",
    options: [
      {
        text: "Pura-pura ikut seru aja biar nggak keliatan aneh",
        feedback: "Kamu expert dalam menyembunyikan perasaan — tapi itu melelahkan. Merasa kesepian di keramaian itu tanda kamu butuh koneksi yang bermakna, bukan sekadar kehadiran orang."
      },
      {
        text: "Cari sudut yang sepi dan scrolling hp",
        feedback: "Kamu butuh ruang aman untuk recharge, dan itu oke. Tapi pelan-pelan, cobalah buka satu percakapan kecil. Nggak harus deep talk — kadang obrolan ringan bisa memecah kesepian."
      },
      {
        text: "Pulang aja, nggak betah",
        feedback: "Kamu tahu batas dirimu dan memilih menjaga kenyamanan — itu bentuk self-care. Tapi pastikan kamu juga punya safe space untuk terhubung dengan orang, karena manusia butuh koneksi."
      },
      {
        text: "Nangis diam-diam karena nggak tahu kenapa bisa kesepian di antara banyak orang",
        feedback: "Ini yang disebut 'lonely in a crowd' — dan itu perasaan yang sangat valid. Kamu nggak perlu alasan spesifik untuk merasa sedih. Yang penting: kamu nggak sendirian. Ada yang mendengarkan."
      }
    ]
  },
  {
    scenario: "Ada yang bilang 'kamu terlihat kuat banget'. Kamu ngerespon apa di dalam hati?",
    emoji: "💪",
    options: [
      {
        text: "Terima kasih sambil senyum, padahal dalam hati lelah banget",
        feedback: "Kamu terbiasa jadi 'yang kuat' untuk semua orang, tapi siapa yang jadi kuat untukmu? Rogers bilang: kebutuhan untuk dipahami itu universal. Kamu juga berhak untuk tidak kuat."
      },
      {
        text: "Aku nggak sekuat yang kamu kira...",
        feedback: "Kamu sudah berani jujur — meskipun cuma di dalam hati. Itu langkah pertama! Kejujuran pada diri sendiri tentang kelemahan justru menunjukkan kekuatan yang sesungguhnya."
      },
      {
        text: "Ya udah, biar orang pikir aku kuat, nggak perlu cerita",
        feedback: "Kamu sedang mempertahankan 'ideal self' — versi diri yang menurut orang lain sempurna. Tapi Rogers mengingatkan: ada gap antara ideal self dan real self. Menutupi gap itu melelahkan."
      },
      {
        text: "Nangis karena nggak ada yang tahu aku lagi nggak baik-baik saja",
        feedback: "Terima kasih sudah jujur pada dirimu sendiri. Perasaan ini valid banget. Kadang yang kita butuhkan bukan orang yang bilang 'kamu kuat', tapi yang bertanya 'kamu baik-baik aja?'."
      }
    ]
  }
];

// ---- PATTERN MAPPING ----
const patternMap = [
  ['peoplePleaser', 'honest', 'masker', 'withdrawn'],
  ['masker', 'honest', 'masker', 'peoplePleaser'],
  ['peoplePleaser', 'withdrawn', 'withdrawn', 'masker'],
  ['masker', 'withdrawn', 'withdrawn', 'honest'],
  ['masker', 'honest', 'masker', 'honest']
];

const resultData = {
  peoplePleaser: {
    emoji: "🤍",
    title: "Tipe Pejuang Untuk Orang Lain",
    text: "Kamu tipe yang selalu mengutamakan orang lain, bahkan saat kamu lagi down. Kamu baik banget — tapi jangan lupa, kamu juga layak mendapat perhatian yang sama. Mulai dari bilang 'aku lagi nggak baik-baik' ke satu orang yang kamu percaya."
  },
  honest: {
    emoji: "🌱",
    title: "Tipe yang Sudah Belajar Jujur",
    text: "Kamu sedang dalam perjalanan menerima diri sendiri — dan itu luar biasa! Kamu sudah mulai berani mengakui perasaan asli, meskipun masih ragu-ragu. Teruskan ya, langkah kecilmu itu sebenarnya sangat berarti."
  },
  masker: {
    emoji: "🎭",
    title: "Tipe yang Pintar Menyembunyikan",
    text: "Kamu terbiasa memakai topeng karena takut dihakimi. Rogers akan bilang: kamu sedang menekan 'real self' demi 'ideal self'. Ingat, kamu nggak harus sempurna di mata orang lain. Kamu boleh menjadi dirimu sendiri."
  },
  withdrawn: {
    emoji: "🌙",
    title: "Tipe yang Butuh Ruang Aman",
    text: "Kamu sering menarik diri saat emosi lagi nggak stabil — dan itu bentuk pertahanan diri yang wajar. Tapi pastikan kamu nggak terjebak terlalu lama di kesendirian. Satu langkah kecil: kirim pesan ke orang yang kamu percaya."
  }
};

// ---- INITIALIZATION ----
document.addEventListener('DOMContentLoaded', () => {
  generateFloatingParticles();
  generateQRDots();
  generateSparkles();
  initScenario();
});

// ---- SLIDE NAVIGATION ----
function nextSlide(slideNumber) {
  const current = document.getElementById('slide' + currentSlide);
  const next = document.getElementById('slide' + slideNumber);
  if (!current || !next) return;

  current.classList.add('exit-up');
  current.classList.remove('active');

  setTimeout(() => {
    current.classList.remove('exit-up');
    next.classList.add('active');
    currentSlide = slideNumber;
    triggerSlideAnimations(slideNumber);

    if (slideNumber === 4) {
      startConfetti();
    }
  }, 400);
}

function restartFromSlide1() {
  const current = document.getElementById('slide' + currentSlide);
  const first = document.getElementById('slide1');

  current.classList.add('exit-up');
  current.classList.remove('active');

  setTimeout(() => {
    current.classList.remove('exit-up');
    first.classList.add('active');
    currentSlide = 1;
    scenarioIndex = 0;
    scenarioResponses = [];
    scenarioAnswered = false;
    initScenario();
    document.getElementById('confetti').innerHTML = '';
  }, 400);
}

function triggerSlideAnimations(slideNumber) {
  const slide = document.getElementById('slide' + slideNumber);
  const elements = slide.querySelectorAll('.content-card, .game-section, .moti-card, .closing-card');
  elements.forEach((el, i) => {
    el.style.animation = 'none';
    el.offsetHeight;
    el.style.animation = 'cardEnter 0.7s cubic-bezier(0.4, 0, 0.2, 1) ' + (0.1 + i * 0.15) + 's both';
  });
}

// ---- FLOATING PARTICLES ----
function generateFloatingParticles() {
  const container = document.getElementById('floatingDecor');
  const colors = ['#e8d5f5', '#d5f5e3', '#fdebd0', '#fadbd8', '#d6eaf8', '#d2b4de'];

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.classList.add('float-particle');
    const size = Math.random() * 12 + 4;
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = color;
    particle.style.left = (Math.random() * 100) + '%';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    container.appendChild(particle);
  }
}

// ---- QR DOTS ----
function generateQRDots() {
  const container = document.getElementById('qrDots');
  const colors = ['#e8d5f5', '#c9a0dc', '#b180d2', '#d2b4de'];

  for (let i = 0; i < 49; i++) {
    const dot = document.createElement('div');
    dot.classList.add('qr-dot');
    const filled = Math.random() > 0.4;
    if (filled) {
      dot.style.background = colors[Math.floor(Math.random() * colors.length)];
    } else {
      dot.style.background = 'transparent';
    }
    dot.style.animationDelay = (i * 0.05) + 's';
    container.appendChild(dot);
  }
}

// ---- SPARKLES ----
function generateSparkles() {
  const container = document.getElementById('sparkle1');
  for (let i = 0; i < 12; i++) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = (Math.random() * 100) + '%';
    sparkle.style.top = (Math.random() * 100) + '%';
    sparkle.style.animationDelay = (Math.random() * 3) + 's';
    sparkle.style.animationDuration = (2 + Math.random() * 2) + 's';
    const size = Math.random() * 6 + 4;
    sparkle.style.width = size + 'px';
    sparkle.style.height = size + 'px';
    container.appendChild(sparkle);
  }
}

// ---- SCENARIO GAME ----
function initScenario() {
  const container = document.getElementById('quizContainer');
  const result = document.getElementById('quizResult');
  const progress = document.getElementById('quizProgress');
  const gameTitle = document.querySelector('.game-title');
  const gameSubtitle = document.querySelector('.game-subtitle');

  gameTitle.textContent = '\uD83E\uDE9E Kenali Dirimu';
  gameSubtitle.textContent = 'Pilih perilaku yang paling sesuai dengan kamu';

  container.classList.remove('hidden');
  result.classList.add('hidden');
  progress.style.display = '';
  scenarioIndex = 0;
  scenarioResponses = [];

  renderScenario();
}

function renderScenario() {
  const container = document.getElementById('quizContainer');
  const data = scenarioData[scenarioIndex];

  scenarioAnswered = false;

  let optionsHtml = '';
  for (let i = 0; i < data.options.length; i++) {
    optionsHtml += '<button class="quiz-option" onclick="chooseScenario(' + i + ')" data-index="' + i + '">';
    optionsHtml += data.options[i].text;
    optionsHtml += '</button>';
  }

  container.innerHTML =
    '<div class="scenario-card">' +
      '<div class="scenario-emoji">' + data.emoji + '</div>' +
      '<div class="scenario-text">' + data.scenario + '</div>' +
    '</div>' +
    '<div class="quiz-options">' + optionsHtml + '</div>' +
    '<div class="scenario-feedback hidden" id="scenarioFeedback"></div>';

  updateScenarioProgress();
}

function chooseScenario(index) {
  if (scenarioAnswered) return;
  scenarioAnswered = true;

  const data = scenarioData[scenarioIndex];
  const options = document.querySelectorAll('.quiz-option');
  const feedbackEl = document.getElementById('scenarioFeedback');

  // Disable all options
  for (let i = 0; i < options.length; i++) {
    options[i].classList.add('disabled');
  }

  // Highlight chosen
  options[index].classList.add('correct');

  // Store response
  scenarioResponses.push({
    scenario: scenarioIndex,
    choice: index,
    feedback: data.options[index].feedback
  });

  // Show feedback
  feedbackEl.innerHTML =
    '<div class="feedback-card">' +
      '<div class="feedback-icon">\uD83D\uDCA1</div>' +
      '<p class="feedback-text">' + data.options[index].feedback + '</p>' +
    '</div>';
  feedbackEl.classList.remove('hidden');

  // Scroll to feedback
  setTimeout(function() {
    feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 300);

  // Next scenario or finish
  setTimeout(function() {
    scenarioIndex++;
    if (scenarioIndex < scenarioData.length) {
      renderScenario();
    } else {
      showScenarioResult();
    }
  }, 3000);
}

function updateScenarioProgress() {
  const fill = document.getElementById('progressFill');
  const text = document.getElementById('progressText');
  const progress = ((scenarioIndex + 1) / scenarioData.length) * 100;

  fill.style.width = progress + '%';
  text.textContent = (scenarioIndex + 1) + ' / ' + scenarioData.length;
}

function showScenarioResult() {
  const container = document.getElementById('quizContainer');
  const result = document.getElementById('quizResult');
  const progress = document.getElementById('quizProgress');

  container.innerHTML = '';
  progress.style.display = 'none';

  // Analyze patterns
  var patterns = {
    peoplePleaser: 0,
    honest: 0,
    masker: 0,
    withdrawn: 0
  };

  scenarioResponses.forEach(function(r, i) {
    if (patternMap[i] && patternMap[i][r.choice]) {
      patterns[patternMap[i][r.choice]]++;
    }
  });

  // Determine dominant pattern
  var sorted = Object.entries(patterns).sort(function(a, b) { return b[1] - a[1]; });
  var dominant = sorted[0][0];

  var r = resultData[dominant];
  var emoji = document.getElementById('resultEmoji');
  var title = document.getElementById('resultTitle');
  var text = document.getElementById('resultText');

  emoji.textContent = r.emoji;
  title.textContent = r.title;
  text.textContent = r.text;

  result.classList.remove('hidden');
}

// ---- CONFETTI ----
function startConfetti() {
  var container = document.getElementById('confetti');
  container.innerHTML = '';
  var colors = ['#e8d5f5', '#c9a0dc', '#d5f5e3', '#82e0aa', '#fdebd0', '#f0b27a', '#fadbd8', '#f1948a', '#d6eaf8', '#d2b4de'];

  for (var i = 0; i < 50; i++) {
    (function(index) {
      setTimeout(function() {
        var piece = document.createElement('div');
        piece.classList.add('confetti-piece');
        var color = colors[Math.floor(Math.random() * colors.length)];
        var size = Math.random() * 8 + 6;
        piece.style.width = size + 'px';
        piece.style.height = (size * 0.6) + 'px';
        piece.style.background = color;
        piece.style.left = (Math.random() * 100) + '%';
        piece.style.top = '-10px';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.animationDuration = (2 + Math.random() * 3) + 's';
        piece.style.animationDelay = (Math.random() * 0.5) + 's';
        container.appendChild(piece);

        setTimeout(function() { piece.remove(); }, 5000);
      }, index * 80);
    })(i);
  }
}

// ---- KEYBOARD NAVIGATION ----
document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    if (currentSlide < 4) nextSlide(currentSlide + 1);
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    if (currentSlide > 1) nextSlide(currentSlide - 1);
  }
});

// ---- TOUCH/SWIPE SUPPORT ----
var touchStartX = 0;
var touchStartY = 0;

document.addEventListener('touchstart', function(e) {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', function(e) {
  var dx = e.changedTouches[0].clientX - touchStartX;
  var dy = e.changedTouches[0].clientY - touchStartY;

  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 60) {
    if (dx < 0 && currentSlide < 4) {
      nextSlide(currentSlide + 1);
    } else if (dx > 0 && currentSlide > 1) {
      nextSlide(currentSlide - 1);
    }
  }
}, { passive: true });
