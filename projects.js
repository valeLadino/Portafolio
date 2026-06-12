/* ========================= */
/* 🌎 IDIOMA */
/* ========================= */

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

filters.forEach(button => {

  button.addEventListener("click", () => {

    filters.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const filter = button.dataset.filter;

    projects.forEach(project => {

    const shouldShow =
      filter === "all" ||
      project.dataset.category === filter;

    if (shouldShow) {

      project.style.display = "block";

      requestAnimationFrame(() => {
        project.classList.remove("hide");
      });

    } else {

      project.classList.add("hide");

      setTimeout(() => {

        project.style.display = "none";

      }, 350);

    }

  });

  });

});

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