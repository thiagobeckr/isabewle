/* ===========================
   CANVAS DAS ESTRELAS
=========================== */

const starsCanvas = document.getElementById("stars");
const starsCtx = starsCanvas.getContext("2d");

function resizeStars() {
  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;
}
resizeStars();
window.addEventListener("resize", resizeStars);

let stars = [];

for (let i = 0; i < 250; i++) {
  stars.push({
    x: Math.random() * starsCanvas.width,
    y: Math.random() * starsCanvas.height,
    radius: Math.random() * 1.5,
    alpha: Math.random(),
    speed: Math.random() * 0.02
  });
}

/* ===========================
   CANVAS DOS FOGOS
=========================== */

const fireworksCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fireworksCanvas.getContext("2d");

function resizeFireworks() {
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
}
resizeFireworks();
window.addEventListener("resize", resizeFireworks);

let fireworks = [];

class Firework {
  constructor() {
    this.x = Math.random() * fireworksCanvas.width;
    this.y = Math.random() * fireworksCanvas.height * 0.6;
    this.particles = [];
    this.color = ["#ff4d6d", "#c77dff", "#e0aaff", "#ffffff", "#9d4edd"]
      [Math.floor(Math.random() * 5)];

    const count = 40 + Math.floor(Math.random() * 20);

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = Math.random() * 5 + 2;

      this.particles.push({
        x: this.x,
        y: this.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        radius: Math.random() * 3 + 1
      });
    }
  }

  update() {
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.97;
      p.vy *= 0.97;
      p.alpha -= 0.02;
    });

    this.particles = this.particles.filter(p => p.alpha > 0);
  }

  draw() {
    this.particles.forEach(p => {
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      fwCtx.fillStyle = hexToRgba(this.color, p.alpha);
      fwCtx.fill();
    });
  }
}

function hexToRgba(hex, alpha) {
  const bigint = parseInt(hex.replace("#", ""), 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r},${g},${b},${alpha})`;
}

function animateFireworks() {
  fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

  fireworks.forEach((fw, index) => {
    fw.update();
    fw.draw();
    if (fw.particles.length === 0) {
      fireworks.splice(index, 1);
    }
  });

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

/* ===========================
   LOOP DAS ESTRELAS
=========================== */

function animateStars() {
  starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);

  stars.forEach(star => {
    starsCtx.beginPath();
    starsCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    starsCtx.fillStyle = `rgba(199,125,255,${star.alpha})`;
    starsCtx.fill();

    star.alpha += star.speed;
    if (star.alpha >= 1 || star.alpha <= 0) star.speed *= -1;
  });

  requestAnimationFrame(animateStars);
}

animateStars();

/* ===========================
   ELEMENTOS DO DOM
=========================== */

const texto = document.getElementById("texto");
const finalText = document.getElementById("finalText");
const purpleBg = document.getElementById("purpleBg");
const nebula = document.getElementById("nebula");
const lightCore = document.getElementById("lightCore");

/* ===========================
   TROCA DE TEXTO
=========================== */

function trocarTexto(novoTexto) {
  texto.style.opacity = 0;
  setTimeout(() => {
    texto.innerText = novoTexto;
    texto.style.opacity = 1;
  }, 1500);
}

setTimeout(() => trocarTexto("Antes de você..."), 2000);
setTimeout(() => trocarTexto("O universo era apenas silêncio."), 8000);

/* ===========================
   FUNDO ROXO + NEBULOSA
=========================== */

setTimeout(() => {
  purpleBg.style.opacity = 1;
  nebula.style.opacity = 1;
}, 12000);

/* ===========================
   EFEITOS DE EMOJIS
=========================== */

const effects = document.createElement("div");
effects.id = "effects";
document.body.appendChild(effects);

function startEffects() {
  setInterval(() => {
    const el = document.createElement("div");
    el.classList.add("floating");

    const emojis = ["💜", "❤️", "🌸", "🌷", "💖", "💕"];
    el.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = (20 + Math.random() * 40) + "px";
    el.style.animationDuration = (5 + Math.random() * 5) + "s";

    effects.appendChild(el);
    setTimeout(() => el.remove(), 10000);
  }, 300);
}

/* ===========================
   FASE FINAL
=========================== */

setTimeout(() => {
  texto.style.opacity = 0;
  lightCore.classList.add("grow");
}, 16000);

setTimeout(() => {
  finalText.style.opacity = 1;
  finalText.style.transform = "translate(-50%, -50%) scale(1)";

  startEffects();

  // Inicia fogos épicos
  setInterval(() => {
    fireworks.push(new Firework());
  }, 400);

}, 20000);