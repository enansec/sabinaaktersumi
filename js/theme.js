/**
 * Accessible Light / Dark Theme Engine
 * Respects OS prefers-color-scheme initially and persists explicit user toggles.
 */

const STORAGE_KEY = "sumi_site_theme";

export function initTheme() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function getPreferred() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      /* ignore */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme, persist = true) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");

    if (sunIcon) {
      if (isDark) sunIcon.removeAttribute("hidden");
      else sunIcon.setAttribute("hidden", "");
    }
    if (moonIcon) {
      if (isDark) moonIcon.setAttribute("hidden", "");
      else moonIcon.removeAttribute("hidden");
    }

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
    }

    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#080E0E" : "#0F766E");
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
      } catch {
        /* ignore */
      }
    }
  }

  applyTheme(getPreferred(), false);

  toggleBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (event) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {
        /* ignore */
      }
      applyTheme(event.matches ? "dark" : "light", false);
    });
}
