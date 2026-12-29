import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  initAudioPlayer();
  initEnvelope();
  initScrollReveal();
  initCountdown();
  createGiftsAnimation();
  initGallerySlideshow();
});

// 6. Gallery Slideshow
function initGallerySlideshow() {
  const slides = document.querySelectorAll('.gallery-slide');
  if (slides.length === 0) return;

  let currentSlide = 0;

  setInterval(() => {
    // Remove active class from current slide
    slides[currentSlide].classList.remove('active');

    // Move to next slide
    currentSlide = (currentSlide + 1) % slides.length;

    // Add active class to new slide
    slides[currentSlide].classList.add('active');
  }, 3500); // Change image every 3.5 seconds
}

// 1. Scroll Reveal Animation using Intersection Observer
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        return;
      } else {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });
}

// 2. Countdown Timer
function initCountdown() {
  // Set the date we're counting down to
  const countDownDate = new Date("Feb 13, 2027 18:00:00").getTime();

  // Update the count down every 1 second
  const x = setInterval(function () {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    // Time calculations for days, hours, minutes and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Output the result in the elements
    const dEl = document.getElementById("days");
    const hEl = document.getElementById("hours");
    const mEl = document.getElementById("minutes");
    const sEl = document.getElementById("seconds");

    if (dEl) dEl.innerHTML = days < 10 ? '0' + days : days;
    if (hEl) hEl.innerHTML = hours < 10 ? '0' + hours : hours;
    if (mEl) mEl.innerHTML = minutes < 10 ? '0' + minutes : minutes;
    if (sEl) sEl.innerHTML = seconds < 10 ? '0' + seconds : seconds;

    // If the count down is over, write some text 
    if (distance < 0) {
      clearInterval(x);
      document.getElementById("countdown").innerHTML = "<div class='gold-text cinzel-font text-xl'>¡El gran día ha llegado!</div>";
    }
  }, 1000);
}

// 3. Audio Player Logic
function initAudioPlayer() {
  const audio = document.getElementById("bg-music");
  const playBtn = document.getElementById("play-music-btn");
  const playIcon = document.getElementById("play-icon");
  const pauseIcon = document.getElementById("pause-icon");
  const musicText = document.getElementById("music-text");

  if (!playBtn || !audio) return;

  const updateUI = (playing) => {
    playIcon.style.display = playing ? "none" : "block";
    pauseIcon.style.display = playing ? "block" : "none";
    playBtn.classList.toggle("pulse-anim", playing);
    playBtn.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
    if (musicText) {
      musicText.textContent = playing ? "Pausar" : "Reproducir";
    }
  };

  audio.addEventListener("play", () => updateUI(true));
  audio.addEventListener("pause", () => updateUI(false));

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(e => console.log("Audio play prevented by browser:", e));
    } else {
      audio.pause();
    }
  });
}

// 3b. Interactive Envelope Welcome Screen
function initEnvelope() {
  const overlay = document.getElementById("envelope-overlay");
  const sealBtn = document.getElementById("envelope-seal");
  const audio = document.getElementById("bg-music");

  if (!overlay) return;

  document.documentElement.classList.add("envelope-locked");
  document.body.classList.add("envelope-locked");

  let hasOpened = false;
  let finished = false;

  const unlockAndHide = () => {
    if (finished) return;
    finished = true;
    document.documentElement.classList.remove("envelope-locked");
    document.body.classList.remove("envelope-locked");
    overlay.hidden = true;
  };

  const openEnvelope = () => {
    if (hasOpened) return;
    hasOpened = true;

    // Fire .play() synchronously inside the user gesture to bypass mobile autoplay blocks
    if (audio && audio.paused) {
      audio.play().catch(e => console.log("Audio play prevented by browser:", e));
    }

    overlay.classList.add("opening");

    setTimeout(() => {
      overlay.classList.add("fade-out");
      overlay.addEventListener("transitionend", (e) => {
        if (e.target === overlay && e.propertyName === "opacity") {
          unlockAndHide();
        }
      });
      // Safety fallback in case transitionend doesn't fire
      setTimeout(unlockAndHide, 1150);
    }, 550);
  };

  overlay.addEventListener("click", openEnvelope);
  if (sealBtn) {
    sealBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openEnvelope();
    });
  }
}

// 4. Create falling gifts (envelopes and bows/gifts)
function createGiftsAnimation() {
  const containers = document.querySelectorAll('.gifts-anim-container');
  if (containers.length === 0) return;

  const itemCount = 15; // less items than petals so it's not too crowded
  const images = ['src/assets/sobres.png', 'src/assets/regalos.png']; // User said "sobres y moños", regalos.png contains gifts with bows

  containers.forEach(container => {
    for (let i = 0; i < itemCount; i++) {
      const item = document.createElement('div');
      item.classList.add('gift-anim-item');

      // Randomly pick envelope or gift
      const randomImage = images[Math.floor(Math.random() * images.length)];
      item.style.backgroundImage = `url('${randomImage}')`;

      // Randomize properties
      const size = Math.random() * 20 + 20; // 20px to 40px, bigger than petals
      const left = Math.random() * 100; // 0% to 100%
      const animDuration = Math.random() * 7 + 7; // 7s to 14s, slightly slower
      const animDelay = Math.random() * 5; // 0s to 5s

      item.style.width = `${size}px`;
      item.style.height = `${size}px`;
      item.style.left = `${left}%`;
      item.style.animationDuration = `${animDuration}s`;
      item.style.animationDelay = `${animDelay}s`;

      container.appendChild(item);
    }
  });
}
