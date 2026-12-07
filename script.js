
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");
const searchInput = document.getElementById("search-input");
const guideCards = document.querySelectorAll(".guide-card");
const filterButtons = document.querySelectorAll(".filter-button");
const emptyMessage = document.getElementById("empty-message");
const backToTop = document.getElementById("back-to-top");

let activeFilter = "all";

const categories = [
  "pvp",
  "construction",
  "redstone",
  "survie"
];

// Menu mobile
menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Fermer le menu
navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.textContent = "☰";
  });
});

// Recherche et filtres
function filterGuides() {
  const query = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  guideCards.forEach(card => {
    const category = card.dataset.category;
    const searchableText =
      (card.textContent + " " + card.dataset.search).toLowerCase();

    const matchesSearch = searchableText.includes(query);
    const matchesCategory =
      activeFilter === "all" || category === activeFilter;

    const visible = matchesSearch && matchesCategory;
    card.hidden = !visible;

    if (visible) visibleCount++;
  });

  emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterGuides);

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.toggle("active", item === button);
    });

    filterGuides();
  });
});

// Navigation des catégories vers les guides filtrés
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", () => {
    const target = link.getAttribute("href").slice(1);

    if (categories.includes(target)) {
      activeFilter = target;
      searchInput.value = "";

      filterButtons.forEach(button => {
        button.classList.toggle(
          "active",
          button.dataset.filter === target
        );
      });

      filterGuides();

      setTimeout(() => {
        document.getElementById("guides").scrollIntoView({
          behavior: "smooth"
        });
      }, 50);
    }
  });
});

// Année automatique
document.getElementById("year").textContent =
  new Date().getFullYear();

// Retour en haut
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
