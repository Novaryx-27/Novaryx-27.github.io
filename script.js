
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

// Ajouter la base de données au menu
if (navigation && !navigation.querySelector('a[href="database.html"]')) {
  const databaseLink = document.createElement("a");
  databaseLink.href = "database.html";
  databaseLink.textContent = "Base de données";
  navigation.appendChild(databaseLink);
}

// Ajouter le lien au pied de page
const footerLinks = document.querySelector(".footer-links");

if (footerLinks && !footerLinks.querySelector('a[href="database.html"]')) {
  const databaseLink = document.createElement("a");
  databaseLink.href = "database.html";
  databaseLink.textContent = "Base de données";
  footerLinks.appendChild(databaseLink);
}

// Menu mobile
if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}

// Recherche et filtres
function filterGuides() {
  if (!searchInput || !emptyMessage) return;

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

if (searchInput) {
  searchInput.addEventListener("input", filterGuides);
}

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

    if (categories.includes(target) && searchInput) {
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
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Retour en haut
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 400);
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
