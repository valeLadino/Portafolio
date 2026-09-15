let lang = localStorage.getItem("lang") || "es";

applyLang();

const hamburger = document.getElementById("hamburger-btn");
const navMenu = document.querySelector(".navbar nav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("open");
  });
});

document.getElementById("lang-btn").addEventListener("click", (e) => {
  e.preventDefault();
  lang = lang === "es" ? "en" : "es";
  localStorage.setItem("lang", lang);

  const elements = document.querySelectorAll("[data-es]");
  elements.forEach(el => el.classList.add("lang-fade"));

  setTimeout(() => {
    applyLang();
    elements.forEach(el => el.classList.remove("lang-fade"));
  }, 300);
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

const originalCards = Array.from(track.children);
for (let i = 0; i < 2; i++) {
  originalCards.forEach(card => track.appendChild(card.cloneNode(true)));
}

let loopWidth = 0;
let offset = 0;
let autoScrollSpeed = 0.5;
let autoScrollPaused = false;
let isDown = false;
let startX;
let dragStartOffset;

window.addEventListener("load", () => {
  const count = originalCards.length;
  loopWidth = track.children[count].offsetLeft - track.children[0].offsetLeft;
});

slider.addEventListener("mousedown", (e) => {
  autoScrollPaused = true;
  isDown = true;
  startX = e.pageX;
  dragStartOffset = offset;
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
  offset = dragStartOffset - (e.pageX - startX) * 2;
  if (loopWidth > 0) offset = ((offset % loopWidth) + loopWidth) % loopWidth;
  track.style.transform = `translateX(${-offset}px)`;
});

slider.addEventListener("touchstart", (e) => {
  autoScrollPaused = true;
  isDown = true;
  startX = e.touches[0].pageX;
  dragStartOffset = offset;
}, { passive: true });

slider.addEventListener("touchend", () => {
  isDown = false;
  autoScrollPaused = false;
});

slider.addEventListener("touchmove", (e) => {
  if (!isDown) return;
  offset = dragStartOffset - (e.touches[0].pageX - startX) * 2;
  if (loopWidth > 0) offset = ((offset % loopWidth) + loopWidth) % loopWidth;
  track.style.transform = `translateX(${-offset}px)`;
}, { passive: true });

function autoScroll() {
  if (!autoScrollPaused && loopWidth > 0) {
    offset += autoScrollSpeed;
    if (offset >= loopWidth) offset -= loopWidth;
    track.style.transform = `translateX(${-offset}px)`;
  }
  requestAnimationFrame(autoScroll);
}

autoScroll();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function(e) {

    const href = this.getAttribute("href");
    if (!href || href === "#") return;

    e.preventDefault();

    const target = document.querySelector(href);
    if(!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});