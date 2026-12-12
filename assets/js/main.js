/*
 * Nomade — scripts communs à toutes les pages
 *  1. Bascule du thème clair / sombre (mémorisée dans localStorage)
 *  2. Menu de navigation mobile
 *  3. Année courante dans le pied de page
 */

/* 1. Thème ---------------------------------------------------------------- */
const root = document.documentElement;
const storageKey = "theme";
const systemQuery = window.matchMedia("(prefers-color-scheme: dark)");

function getPreferredTheme() {
  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }
  return systemQuery.matches ? "dark" : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  root.classList.toggle("dark", isDark);

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute(
      "aria-label",
      isDark ? "Activer le thème clair" : "Activer le thème sombre",
    );
  });
}

document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const nextTheme = root.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem(storageKey, nextTheme);
    applyTheme(nextTheme);
  });
});

// Bouton « suivre le système » : on oublie le choix mémorisé
document.querySelectorAll("[data-theme-system]").forEach((button) => {
  button.addEventListener("click", () => {
    localStorage.removeItem(storageKey);
    applyTheme(getPreferredTheme());
  });
});

// Si aucun choix n'est mémorisé, on suit les changements du système en direct
systemQuery.addEventListener("change", () => {
  if (!localStorage.getItem(storageKey)) {
    applyTheme(getPreferredTheme());
  }
});

applyTheme(getPreferredTheme());

/* 2. Menu mobile ---------------------------------------------------------- */
const menuButton = document.querySelector("[data-menu-button]");
const mobileMenu = document.querySelector("#mobile-menu");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  mobileMenu.classList.toggle("hidden", !open);
}

if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    setMenu(menuButton.getAttribute("aria-expanded") !== "true");
  });

  // Échap ferme le menu et rend le focus au bouton
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
  });

  // Le menu se referme si l'écran repasse en version bureau
  window.matchMedia("(min-width: 48rem)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

/* 3. Année du pied de page ------------------------------------------------ */
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
