const letterButton = document.querySelector("#open-letter");
const letterContent = document.querySelector("#letter-content");
const confettiLayer = document.querySelector("#confetti-layer");

function createConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const colors = ["#ce7893", "#e7bb72", "#b8a5d1", "#f0aaa7", "#fffdf9"];
  for (let index = 0; index < 48; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.7}s`;
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 220 - 110)}px`);
    confettiLayer.append(piece);
    window.setTimeout(() => piece.remove(), 3400);
  }
}

letterButton.addEventListener("click", () => {
  const opening = letterButton.getAttribute("aria-expanded") !== "true";
  letterButton.setAttribute("aria-expanded", String(opening));
  letterContent.hidden = !opening;
  letterButton.innerHTML = opening
    ? 'Cerrar mi carta <span aria-hidden="true">♡</span>'
    : 'Abrir mi carta <span aria-hidden="true">✉</span>';

  if (opening) {
    createConfetti();
    letterContent.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
});

const anniversary = new Date(2026, 11, 11);
const countdownLabel = document.querySelector("#countdown-label");
const countdown = document.querySelector("#countdown");
const countDays = document.querySelector("#count-days");
const countHours = document.querySelector("#count-hours");
const countMinutes = document.querySelector("#count-minutes");
const countSeconds = document.querySelector("#count-seconds");

function updateCountdown() {
  const now = new Date();
  const difference = anniversary.getTime() - now.getTime();

  if (difference <= 0) {
    const elapsedDays = Math.floor((now.getTime() - anniversary.getTime()) / 86_400_000);
    countdownLabel.textContent = elapsedDays === 0
      ? "¡Hoy celebramos nuestro primer mes!"
      : `Nuestro primer mes fue hace ${elapsedDays} ${elapsedDays === 1 ? "día" : "días"}`;
    countdown.replaceChildren();
    countdown.setAttribute("aria-label", countdownLabel.textContent);
    const heart = document.createElement("span");
    heart.className = "anniversary-heart-large";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = "♡";
    countdown.append(heart);
    return;
  }

  const days = Math.floor(difference / 86_400_000);
  const hours = Math.floor((difference % 86_400_000) / 3_600_000);
  const minutes = Math.floor((difference % 3_600_000) / 60_000);
  const seconds = Math.floor((difference % 60_000) / 1_000);
  countDays.textContent = String(days).padStart(2, "0");
  countHours.textContent = String(hours).padStart(2, "0");
  countMinutes.textContent = String(minutes).padStart(2, "0");
  countSeconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1_000);

// =========================================
// FUNCIONALIDAD DEL LIGHTBOX (FOTO AMPLIADA)
// =========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');
const memoryPhotos = document.querySelectorAll('.memory-photo');

// Abrir el lightbox al hacer clic en cualquier foto
memoryPhotos.forEach(photo => {
  photo.addEventListener('click', () => {
    lightboxImg.src = photo.src;
    // Pequeño delay para que el navegador procese la imagen antes de animar
    setTimeout(() => {
      lightbox.classList.add('active');
    }, 50);
  });
});

// Cerrar el lightbox
function closeLightbox() {
  lightbox.classList.remove('active');
  // Limpiar la imagen después de que termine la animación
  setTimeout(() => {
    lightboxImg.src = '';
  }, 400); 
}

// Cerrar al dar clic en la X
lightboxClose.addEventListener('click', closeLightbox);

// Cerrar al dar clic en el fondo oscuro (fuera de la foto)
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Cerrar presionando la tecla Escape (ESC)
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    closeLightbox();
  }
});