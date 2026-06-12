let lang = localStorage.getItem("lang") || "es";

applyLang();

document.getElementById("lang-btn").addEventListener("click", (e) => {
  e.preventDefault();
  lang = lang === "es" ? "en" : "es";
  localStorage.setItem("lang", lang);
  applyLang();
});

function applyLang() {
  document.querySelectorAll("[data-es]").forEach(el => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });
}

document.getElementById("home-btn").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

const video = document.querySelector(".hero-video");

document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;

  video.style.transform = `translate(${x}px, ${y}px) scale(1.02)`;
});

/* ========================= */
/* 🎮 DRAG SCROLL PROYECTOS */
/* ========================= */

const slider = document.querySelector(".projects");
const track = document.querySelector(".projects-track");

/* duplicamos automáticamente */
track.innerHTML += track.innerHTML;

const loopWidth = track.scrollWidth / 2;

/* iniciar aproximadamente centrado */
window.addEventListener("load", () => {
  slider.scrollLeft = loopWidth / 2;
});

let autoScrollSpeed = 0.5;
let autoScrollPaused = false;

let isDown = false;
let startX;
let scrollLeft;

/* ========================= */
/* 🎮 DRAG */
/* ========================= */

slider.addEventListener("mousedown", (e) => {

  autoScrollPaused = true;

  isDown = true;
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;

});

slider.addEventListener("mouseleave", () => {
  isDown = false;
});

slider.addEventListener("mouseup", () => {

  isDown = false;
  autoScrollPaused = false;

});

slider.addEventListener("mousemove", (e) => {

  if (!isDown) return;

  e.preventDefault();

  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;

  slider.scrollLeft = scrollLeft - walk;

});

/* ========================= */
/* 🎬 AUTO SCROLL */
/* ========================= */

function autoScroll() {

  if (!autoScrollPaused) {

    slider.scrollLeft += autoScrollSpeed;

    if (slider.scrollLeft >= loopWidth) {
      slider.scrollLeft -= loopWidth;
    }

    if (slider.scrollLeft <= 0) {
      slider.scrollLeft += loopWidth;
    }

  }

  requestAnimationFrame(autoScroll);

}

autoScroll();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    e.preventDefault();

    const target =
      document.querySelector(
        this.getAttribute("href")
      );

    if(!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});