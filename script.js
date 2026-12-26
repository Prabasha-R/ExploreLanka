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

function filterDestinations() {
  const keyword = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  destinationCards.forEach(card => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesKeyword = card.dataset.name.toLowerCase().includes(keyword);
    const show = matchesCategory && matchesKeyword;
    card.classList.toggle("hidden", !show);
    if (show) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeCategory = button.dataset.filter;
    styleFilter.value = activeCategory;
    filterDestinations();
  });
});

styleFilter.addEventListener("change", () => {
  activeCategory = styleFilter.value;
  filterButtons.forEach(button => button.classList.toggle("active", button.dataset.filter === activeCategory));
  filterDestinations();
});

searchForm.addEventListener("submit", event => {
  event.preventDefault();
  filterDestinations();
  document.querySelector("#destinations").scrollIntoView({ behavior: "smooth" });
});

searchInput.addEventListener("input", filterDestinations);

// Demo booking dialog
const bookingDialog = document.querySelector("#bookingDialog");
const selectedPackage = document.querySelector("#selectedPackage");
const bookingMessage = document.querySelector("#bookingMessage");

document.querySelectorAll(".book-button").forEach(button => {
  button.addEventListener("click", () => {
    selectedPackage.textContent = button.dataset.package;
    bookingMessage.textContent = "";
    bookingDialog.showModal();
  });
});

document.querySelector("#dialogClose").addEventListener("click", () => bookingDialog.close());
bookingDialog.addEventListener("click", event => {
  if (event.target === bookingDialog) bookingDialog.close();
});

document.querySelector("#bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  bookingMessage.textContent = "Thanks! Your demo enquiry has been recorded on this page.";
  event.target.reset();
});

// Demo contact form (no backend/email delivery connected)
document.querySelector("#contactForm").addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#contactMessage").textContent =
    "Thank you! Your message has been received in this demo.";
  event.target.reset();
});


