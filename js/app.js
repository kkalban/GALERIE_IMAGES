// ==========================
// Gestion du thème clair / sombre
// ==========================
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Vérifier préférence système
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Charger depuis localStorage sinon utiliser préférence système
let savedTheme = localStorage.getItem("theme");
if (!savedTheme) {
  savedTheme = prefersDark ? "dark" : "light";
}
applyTheme(savedTheme);

// Fonction pour appliquer un thème
function applyTheme(theme) {
  if (theme === "dark") {
    root.classList.add("theme-dark");
    themeToggle.setAttribute("aria-checked", "true");
    themeToggle.textContent = "☀️";
  } else {
    root.classList.remove("theme-dark");
    themeToggle.setAttribute("aria-checked", "false");
    themeToggle.textContent = "🌙";
  }
  localStorage.setItem("theme", theme);
}

// Toggle au clic
themeToggle.addEventListener("click", () => {
  const currentTheme = root.classList.contains("theme-dark") ? "dark" : "light";
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

// ==========================
// Animation fade-in au chargement
// ==========================
window.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card.fade-in");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("visible");
    }, index * 200); // délai échelonné
  });
});

// ==========================
// Exemple basique pour les boutons "Ajouter au panier"
// ==========================
document.querySelectorAll(".card__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const product = btn.closest(".card").querySelector(".card__title").textContent;
    alert(`${product} ajouté au panier !`);
  });
});
