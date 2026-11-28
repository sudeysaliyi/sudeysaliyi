const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.getElementById("site-nav");

if (navToggle && siteNav) {

  function setMenuOpen(isOpen) {
    siteNav.dataset.open = isOpen ? "true" : "false";
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  setMenuOpen(false);

  navToggle.addEventListener("click", function () {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  siteNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 761px)");

  desktopQuery.addEventListener("change", function (event) {
    if (event.matches) {
      setMenuOpen(false);
    }
  });
}
