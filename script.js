const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Destination category filters and search
const destinationCards = [...document.querySelectorAll(".destination-card")];
const filterButtons = [...document.querySelectorAll(".filter")];
const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#destinationSearch");
const styleFilter = document.querySelector("#styleFilter");
const emptyState = document.querySelector("#emptyState");
let activeCategory = "all";

