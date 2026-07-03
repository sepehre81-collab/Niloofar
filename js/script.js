// =======================================
// Anniversary Website
// Part 1
// =======================================

// ------------ Elements ------------

const intro = document.getElementById("intro");
const timerSection = document.getElementById("timerSection");
const letterSection = document.getElementById("letterSection");
const letter = document.getElementById("letter");
const finalSection = document.getElementById("final");

const heart = document.getElementById("heart");
const nextBtn = document.getElementById("nextBtn");
const envelope = document.getElementById("envelope");

const piano = document.getElementById("piano");
const heartbeat = document.getElementById("heartbeat");

const typing = document.getElementById("typing");
// Timer

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

// =======================================
// Relationship Date
// فقط این تاریخ را بعدا تغییر بده
// =======================================

const loveDate = new Date("2025-07-04T03:14:00");

// =======================================
// Show One Section Only
// =======================================

function showSection(section) {
  document.querySelectorAll("section").forEach((sec) => {
    sec.style.display = "none";

    sec.classList.remove("show");
  });

  section.style.display = "flex";

  section.classList.add("show");

  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
}

// =======================================
// Start Page
// =======================================

showSection(intro);

// =======================================
// Timer
// =======================================

let timerInterval;

function startTimer() {
  updateTimer();

  timerInterval = setInterval(updateTimer, 1000);
}

function updateTimer() {
  const now = new Date();

  const diff = now - loveDate;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));

  const h = Math.floor(diff / (1000 * 60 * 60)) % 24;

  const m = Math.floor(diff / (1000 * 60)) % 60;

  const s = Math.floor(diff / 1000) % 60;

  days.textContent = d;

  hours.textContent = h;

  minutes.textContent = m;

  seconds.textContent = s;
}

// =======================================
// Floating Hearts
// =======================================

function createFloatingHearts() {
  setInterval(() => {
    const h = document.createElement("div");

    h.className = "heartFloat";

    h.innerHTML = "❤️";

    h.style.left = Math.random() * 100 + "vw";

    h.style.bottom = "-40px";

    h.style.fontSize = 20 + Math.random() * 35 + "px";

    h.style.animationDuration = 4 + Math.random() * 3 + "s";

    document.getElementById("floatingHearts").appendChild(h);

    setTimeout(() => {
      h.remove();
    }, 7000);
  }, 350);
}

// =======================================
// Heart Click
// =======================================

heart.addEventListener("click", () => {
  piano.play();
  heartbeat.play();

  heart.style.pointerEvents = "none";

  showSection(timerSection);

  startTimer();

  createFloatingHearts();
});

// =======================================
// Continue Button
// =======================================

nextBtn.addEventListener("click", () => {
  showSection(letterSection);
});

// =======================================
// Envelope
// =======================================

envelope.addEventListener("click", () => {
  showSection(letter);

  typeWriter();
});

// =======================================
// Part 2
// Letter + TypeWriter
// =======================================

const message = `

Dear Niloofar ❤️
Every moment with you
is a beautiful memory.

Thank you for every smile,
every laugh,
every little moment.

You make ordinary days
feel extraordinary.

Every second spent with you
is my favorite memory.

No matter what happens,
I always want you by my side.
Forever & Always.

`;

let index = 0;
let typingSpeed = 120;

// =======================================
// Type Writer
// =======================================

function typeWriter() {
  typing.innerHTML = "";

  index = 0;

  write();
}

function write() {
  if (index < message.length) {
    typing.innerHTML += message.charAt(index);

    index++;

    setTimeout(write, typingSpeed);
  } else {
    setTimeout(() => {
      startCelebration();
    }, 1500);
  }
}

// =======================================
// Celebration
// =======================================

function startCelebration() {
  createPetals();

  startFireworks();

  setTimeout(() => {
    showSection(finalSection);
  }, 3000);
}

// =======================================
// Rose Petals
// =======================================

function createPetals() {
  setInterval(() => {
    const petal = document.createElement("div");

    petal.className = "petal";

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.animationDuration = 5 + Math.random() * 5 + "s";

    petal.style.opacity = Math.random();

    petal.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.getElementById("petals").appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 10000);
  }, 180);
}

// =======================================
// Part 3
// Fireworks
// =======================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

const particles = [];
var fireworkInterval = null;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function startFireworks() {
  if (fireworkInterval) return;

  fireworkInterval = setInterval(() => {
    explode(random(100, canvas.width - 100), random(100, canvas.height / 2));
  }, 700);
}

function explode(x, y) {
  for (let i = 0; i < 90; i++) {
    particles.push({
      x: x,
      y: y,

      dx: random(-5, 5),
      dy: random(-5, 5),

      life: 100,

      size: random(2, 5),

      color: `hsl(${Math.random() * 360},100%,60%)`,
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];

    p.x += p.dx;
    p.y += p.dy;

    p.dy += 0.05;

    p.life--;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

// =======================================
// Auto Scroll
// =======================================

window.scrollTo({
  top: 0,
  behavior: "instant",
});

// =======================================
// Console
// =======================================

console.log("❤️ Anniversary Website Loaded Successfully ❤️");
