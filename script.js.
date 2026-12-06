
// MENU POUR TELEPHONE
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");

    menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

// FERMER LE MENU APRÈS UN CLIC
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.textContent = "☰";
    });
});

// BARRE DE RECHERCHE
const searchInput = document.getElementById("searchInput");
const tipCards = document.querySelectorAll(".tip-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCards = 0;

    tipCards.forEach(card => {
        const content = card.textContent.toLowerCase();
        const keywords = card.dataset.search || "";

        const matches =
            content.includes(searchText) ||
            keywords.toLowerCase().includes(searchText);

        card.style.display = matches ? "block" : "none";

        if (matches) {
            visibleCards++;
        }
    });

    noResults.style.display = visibleCards === 0 ? "block" : "none";
});

// ANNÉE AUTOMATIQUE DANS LE FOOTER
document.getElementById("year").textContent =
    new Date().getFullYear();
