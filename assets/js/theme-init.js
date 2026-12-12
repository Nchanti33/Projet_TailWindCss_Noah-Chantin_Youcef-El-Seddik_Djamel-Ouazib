/*
 * Chargé de manière synchrone dans <head> : applique le thème AVANT
 * l'affichage de la page pour éviter un flash de thème clair.
 * Priorité : 1) choix mémorisé dans localStorage  2) préférence système.
 */
(function () {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = saved === "dark" || (saved !== "light" && prefersDark);
  document.documentElement.classList.toggle("dark", isDark);
})();
