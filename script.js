/* =====================================================
   ✏️  EDIT BAGIAN INI SAJA UNTUK MENGUBAH ISI WEBSITE
   ===================================================== */
const CONFIG = {
  age: 23,
  typedText: "Terima kasih sudah lahir ke dunia dan hadir di hidupku. Hari ini semuanya tentang kamu.",

  message:
`Selamat ulang tahun yang ke-23,🌻ndoro putri Davina Resita Yuana Putri🌻.

Aku bersyukur  bisa kenal dan dekat sama kamu. Kamu orang yang bikin hari-hariku lebih tenang, lebih lucu, dan lebih berwarna🌈.

Semoga di umur yang baru ini kamu selalu sehat, dilancarkan semua urusan kamu,dilancarkan semua tujuan kamu, dan impian-impianmu satu per satu jadi nyata. Apa pun yang terjadi, aku akan terus ada di sisimu💞.`,

  // Foto: taruh file di folder yang sama dengan dashboard.html
  // (1.jpg, 2.jpg, dst). Foto yang tidak ditemukan otomatis disembunyikan.
  photos: [
    { src: "1.jpg", caption: "Favoritku" },
    { src: "2.jpg", caption: "Senyummu" },
    { src: "3.jpg", caption: "Kita" },
    { src: "4.jpg", caption: "Hari itu" },
    { src: "5.jpg", caption: "Bahagia" },
    { src: "6.jpg", caption: "Selalu" }
  ],

  timeline: [
    { date: "Pertama kali bertemu", text: "Awal dari cerita yang sekarang paling aku syukuri😇" },
    { date: "ketika pikiran sama -sama penuh", text: " melepaskan semua apa yang ada di pikiran kita bersama and membeli kopi bareng 🫶🏻" },
    { date: "Momen favorit",        text: "Ketawa bareng tanpa alasan, itu favoritku😊" },
    { date: "Hari ini",             text: "Merayakan kamu yang ke-23 tahun🥳" }
  ],

  // Kartu doa: depan = judul, belakang = isi doa
  wishes: [
    { front: "Untuk Kesehatanmu",  back: "Semoga kamu selalu sehat, kuat, dan jarang sakit😷." },
    { front: "Untuk Mimpimu",      back: "Semoga di lancarakan untuk pergi  kerja di jepang🌸🎌." },
    { front: "Untuk Hatimu",       back: "Semoga hatimu selalu tenang dan dikelilingi orang baik👨🏻‍👩🏻‍👧🏻‍👦🏻." },
    { front: "Untuk Kita",         back: "Semoga kita terus tumbuh bareng, sampai jauh ke depan🏡." }
  ],

  secretTitle: "Aku Sayang Kamu",
  secretText:
`Terima kasih sudah jadi kamu.
Kalau kamu baca ini, coba lihat ke sekitarmu...
mungkin ada sesuatu yang sudah menunggumu hari ini.

Selamat ulang tahun, 🌻Davina Resita Yuana Putri🌻.`,

  // ---------- KUIS PEMBUKA ----------
  // "answer" = nomor jawaban benar (0 = a, 1 = b, 2 = c, 3 = d, 4 = e)
  quizTag: "Kuis Kecil Untuk Resita",
  quizWrong: [
    "Hmm, coba diingat lagi ya 🤔",
    "Belum tepat, ayo coba lagi!",
    "Masa lupa sih? Pikir lagi pelan-pelan 😄",
    "Dikit lagi, coba pilihan yang lain!"
  ],
  quizRight: ["Betul sekali!", "Pintar!", "Tepat!", "Ingatannya bagus!", "Sempurna!"],
  quizDone: "Semua benar! Kamu memang paling tahu cerita kita 💙",
  quiz: [
    {
      q: "Berapa lama kita sudah dekat?",
      options: ["7 tahun lebih", "3 tahun lebih", "5 tahun", "2 tahun lebih", "4 tahun"],
      answer: 3
    },
    {
      q: "Berapa lama kita sudah saling kenal?",
      options: ["4 tahun", "6 tahun", "7 tahun", "2 tahun", "3 tahun"],
      answer: 2
    },
    {
      q: "Kapan pertama kali kita saling canggung saat ngobrol?",
      options: [
        "Waktu naik motor",
        "Waktu pertama kali jemput Resita",
        "Waktu di rumah Mas Aprin",
        "Waktu Indonesia Bagian Barat",
        "Waktu di Taman Mojosongo"
      ],
      answer: 4   // ⚠️ GANTI angka ini kalau jawaban yang benar bukan "b"
    },
    {
      q: "Kapan Mas Aprin pertama kali jemput Ndoro Putri Resita?",
      options: [
        "Pada saat KKN",
        "Pada saat main ke Taman Jaya Wijaya",
        "Pada saat magang di RS Boyolali",
        "Pada saat main ke Balaikota",
        "Pada saat ke rumah Mas Aprin"
      ],
      answer: 0
    },
    {
      q: "Siapa nama lengkap Mas Aprin?",
      options: [
        "Aprin Dewi Surya Nugroho",
        "Aprin Dwi Suyo Nugroho",
        "Aprin Dwi Surya Nugraha",
        "Aprin Dewi Suryo Nugraha",
        "Aprin Dwi Suryo Nugraho"
      ],
      answer: 4
    }
  ]
};
/* ================== SELESAI EDIT ================== */


const $ = (id) => document.getElementById(id);

/* ---------- Isi konten ---------- */
$("ageNum").textContent = CONFIG.age;
$("messageCard").textContent = CONFIG.message;
$("secretTitle").textContent = CONFIG.secretTitle;
$("secretText").textContent = CONFIG.secretText;

CONFIG.timeline.forEach((t) => {
  const d = document.createElement("div");
  d.className = "tl-item";
  d.innerHTML = `<div class="tl-date"></div><div class="tl-text"></div>`;
  d.querySelector(".tl-date").textContent = t.date;
  d.querySelector(".tl-text").textContent = t.text;
  $("timeline").appendChild(d);
});

CONFIG.photos.forEach((p) => {
  const f = document.createElement("div");
  f.className = "polaroid";
  const img = new Image();
  img.src = p.src;
  img.alt = p.caption;
  img.loading = "lazy";
  img.onerror = () => f.remove(); // foto belum ada → kartu disembunyikan
  const cap = document.createElement("span");
  cap.textContent = p.caption;
  f.append(img, cap);
  f.addEventListener("click", () => {
    $("lbImg").src = p.src;
    $("lbCap").textContent = p.caption;
    $("lightbox").classList.remove("hidden");
  });
  $("gallery").appendChild(f);
});

CONFIG.wishes.forEach((w) => {
  const d = document.createElement("div");
  d.className = "wish";
  d.innerHTML = `<div class="front"></div><div class="back"></div>`;
  d.querySelector(".front").textContent = w.front;
  d.querySelector(".back").textContent = w.back;
  d.addEventListener("click", () => d.classList.toggle("flip"));
  $("wishes").appendChild(d);
});

$("lbClose").addEventListener("click", () => $("lightbox").classList.add("hidden"));
$("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") $("lightbox").classList.add("hidden");
});

/* ---------- Bintang & balon latar ---------- */
for (let i = 0; i < 70; i++) {
  const s = document.createElement("i");
  s.className = "star";
  s.style.left = Math.random() * 100 + "vw";
  s.style.top = Math.random() * 100 + "vh";
  s.style.animationDelay = Math.random() * 3 + "s";
  s.style.animationDuration = 2 + Math.random() * 3 + "s";
  $("stars").appendChild(s);
}

const BALLOON_COLORS = ["#2b5fd9", "#8ab8ff", "#7a1030", "#c2415f"];
function spawnBalloon() {
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.left = Math.random() * 100 + "vw";
  b.style.background = BALLOON_COLORS[(Math.random() * BALLOON_COLORS.length) | 0];
  b.style.animationDuration = 11 + Math.random() * 7 + "s";
  const sc = 0.7 + Math.random() * 0.7;
  b.style.transform = `scale(${sc})`;
  $("balloons").appendChild(b);
  setTimeout(() => b.remove(), 19000);
}
setInterval(spawnBalloon, 1800);

/* ---------- Confetti & kembang api ---------- */
const canvas = $("fx");
const ctx = canvas.getContext("2d");
let parts = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener("resize", resize);
resize();

const COLORS = ["#2b5fd9", "#8ab8ff", "#7a1030", "#c2415f", "#ffd98a", "#ffffff"];

function confetti(n = 160) {
  for (let i = 0; i < n; i++) {
    parts.push({
      x: Math.random() * canvas.width, y: -20,
      vx: (Math.random() - 0.5) * 4, vy: Math.random() * 4 + 2,
      size: Math.random() * 8 + 4, color: COLORS[(Math.random() * COLORS.length) | 0],
      rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, life: 260, type: "c"
    });
  }
}
function firework(x, y) {
  const color = COLORS[(Math.random() * COLORS.length) | 0];
  for (let i = 0; i < 70; i++) {
    const a = (Math.PI * 2 * i) / 70, s = Math.random() * 5 + 2;
    parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, size: 3, color, life: 80, type: "s" });
  }
}
(function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  parts = parts.filter((p) => p.life > 0);
  for (const p of parts) {
    p.x += p.vx; p.y += p.vy; p.life--;
    ctx.globalAlpha = Math.min(1, p.life / 40);
    ctx.fillStyle = p.color;
    if (p.type === "c") {
      p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      ctx.restore();
    } else {
      p.vy += 0.06;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
})();

/* ---------- Efek ketik ---------- */
function typeWriter(el, text, speed = 45) {
  let i = 0;
  (function tick() {
    if (i <= text.length) { el.textContent = text.slice(0, i++); setTimeout(tick, speed); }
  })();
}

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("show")),
  { threshold: 0.15 }
);

/* ---------- Tiup lilin → buka web ---------- */
let opened = false;
function blowCandles() {
  if (opened) return;
  opened = true;
  $("cake").classList.add("out");
  $("blowBtn").disabled = true;
  setTimeout(() => confetti(240), 500);
  setTimeout(() => {
    $("intro").classList.add("leaving");
    $("main").classList.remove("hidden");
    $("musicBtn").classList.remove("hidden");
    confetti(200);
    setTimeout(() => typeWriter($("typed"), CONFIG.typedText), 700);
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    tryPlayMusic();
  }, 1800);
  setTimeout(() => $("intro").remove(), 3000);
}
$("blowBtn").addEventListener("click", blowCandles);
$("cake").addEventListener("click", blowCandles);

/* ---------- Hadiah terakhir ---------- */
$("surpriseBtn").addEventListener("click", () => {
  $("secret").classList.remove("hidden");
  $("surpriseBtn").classList.add("hidden");
  $("secret").scrollIntoView({ behavior: "smooth", block: "center" });
  confetti(300);
  let n = 0;
  const t = setInterval(() => {
    firework(Math.random() * canvas.width * 0.8 + canvas.width * 0.1, Math.random() * canvas.height * 0.5 + 60);
    if (++n > 14) clearInterval(t);
  }, 350);
});

addEventListener("click", (e) => { if (opened) firework(e.clientX, e.clientY); });

/* ---------- Musik ---------- */
const bgm = $("bgm");
function tryPlayMusic() {
  bgm.play().then(() => $("musicBtn").classList.add("playing")).catch(() => {});
}
$("musicBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  if (bgm.paused) { bgm.play(); $("musicBtn").classList.add("playing"); }
  else { bgm.pause(); $("musicBtn").classList.remove("playing"); }
});

/* ---------- Kuis pembuka ---------- */
let qi = 0;
let quizLocked = false;
$("quizTag").textContent = CONFIG.quizTag;

function renderQuiz() {
  const item = CONFIG.quiz[qi];
  $("quizCount").textContent = `Pertanyaan ${qi + 1} dari ${CONFIG.quiz.length}`;
  $("quizBar").style.width = (qi / CONFIG.quiz.length) * 100 + "%";
  $("quizQ").textContent = item.q;
  $("quizMsg").textContent = "";
  const box = $("quizOpts");
  box.innerHTML = "";
  item.options.forEach((text, i) => {
    const b = document.createElement("button");
    b.className = "opt";
    b.innerHTML = "<b></b><span></span>";
    b.querySelector("b").textContent = String.fromCharCode(97 + i);
    b.querySelector("span").textContent = text;
    b.addEventListener("click", () => pickAnswer(b, i));
    box.appendChild(b);
  });
}

function pickAnswer(btn, i) {
  if (quizLocked) return;
  const item = CONFIG.quiz[qi];
  if (i === item.answer) {
    quizLocked = true;
    btn.classList.add("right");
    $("quizMsg").textContent = CONFIG.quizRight[(Math.random() * CONFIG.quizRight.length) | 0];
    confetti(40);
    setTimeout(() => {
      qi++;
      quizLocked = false;
      if (qi < CONFIG.quiz.length) renderQuiz();
      else finishQuiz();
    }, 1100);
  } else {
    btn.classList.add("wrong");
    btn.disabled = true;
    $("quizMsg").textContent = CONFIG.quizWrong[(Math.random() * CONFIG.quizWrong.length) | 0];
  }
}

function finishQuiz() {
  $("quizBar").style.width = "100%";
  $("quizCount").textContent = "Selesai";
  $("quizQ").textContent = CONFIG.quizDone;
  $("quizOpts").innerHTML = "";
  $("quizMsg").textContent = "";
  confetti(180);
  setTimeout(() => {
    $("quiz").classList.add("leaving");
    setTimeout(() => $("quiz").remove(), 1100);
  }, 2200);
}

renderQuiz();

/* ---------- Video ---------- */
const memVideo = $("memVideo");
if (memVideo) {
  memVideo.addEventListener("play", () => {
    bgm.pause();
    $("musicBtn").classList.remove("playing");
  });
  memVideo.addEventListener("click", (e) => e.stopPropagation());
}