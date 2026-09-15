/* ========================= */
/* 🌎 IDIOMA */
/* ========================= */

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

    const text = el.getAttribute(`data-${lang}`);

    if (text) {
      el.textContent = text;
    }

  });

}

/* ========================= */
/* 🎨 FILTROS */
/* ========================= */

const filters = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

let filterTimer = null;

filters.forEach(button => {

  button.addEventListener("click", () => {

    filters.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    if (filterTimer) clearTimeout(filterTimer);

    projects.forEach(project => {
      project.style.transitionDelay = "0ms";
      project.classList.add("hide");
    });

    filterTimer = setTimeout(() => {
      let visibleIndex = 0;

      projects.forEach(project => {
        const shouldShow =
          filter === "all" ||
          project.dataset.category === filter;

        if (shouldShow) {
          project.style.display = "block";
          project.style.transitionDelay = `${visibleIndex * 60}ms`;
          visibleIndex++;
        } else {
          project.style.display = "none";
        }
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          projects.forEach(project => {
            if (project.style.display !== "none") {
              project.classList.remove("hide");
            }
          });
        });
      });
    }, 350);

  });

});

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

/* ========================= */
/* 🔍 LIGHTBOX */
/* ========================= */

const lightbox =
  document.getElementById("lightbox");

const lightboxImg =
  document.getElementById("lightbox-img");

const closeLightbox =
  document.getElementById("close-lightbox");

document
  .querySelectorAll(".zoomable")
  .forEach(img => {

    img.addEventListener("click", () => {

      console.log("CLICK EN IMAGEN");

      lightboxImg.src = img.src;

      lightbox.classList.add("active");

    });

  });

closeLightbox.addEventListener("click", () => {

  lightbox.classList.remove("active");

});

lightbox.addEventListener("click", (e) => {

  if(e.target === lightbox){

    lightbox.classList.remove("active");

  }

});

document.addEventListener("keydown", (e) => {

  if(e.key === "Escape"){

    lightbox.classList.remove("active");

  }

});