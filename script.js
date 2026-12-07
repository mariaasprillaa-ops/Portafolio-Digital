// =========================================================
// Portfolio · JavaScript
// 1) Open and close the menu on phones
// 2) Show the current year in the footer
// 3) Visual extras: highlight current section + fade-in on scroll
// =========================================================

// 1. Mobile menu
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("abierto");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a section is selected
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuButton.setAttribute("aria-expanded", false);
  });
});

// 2. Current year in the footer
document.getElementById("anio").textContent = new Date().getFullYear();

// 3. Visual extras
document.documentElement.classList.add("js");

// 3a. Highlight the menu link of the section being viewed
const links = [...menu.querySelectorAll("a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      links.forEach((l) => l.classList.toggle("activo", l.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
links.forEach((l) => {
  const target = document.querySelector(l.getAttribute("href"));
  if (target) spy.observe(target);
});

// 3b. Fade-in when elements enter the screen
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); reveal.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".card, .puesto, .grupos > div, .historia, .dato, .texto, section h2").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 3) * 80 + "ms";
    reveal.observe(el);
  });
}
