/* ==========================================
   WEBSINT THEME MANAGER
========================================== */
console.log("Theme JS Loaded");

document.addEventListener("componentsLoaded", () => {
  const body = document.body;

  const themeBtn = document.getElementById("themeToggle");

  const STORAGE_KEY = "websint-theme";

  /* ======================================
       APPLY THEME
    ====================================== */

  function applyTheme(theme) {
    if (theme === "dark") {
      body.classList.add("dark");

      updateIcon(true);
    } else {
      body.classList.remove("dark");

      updateIcon(false);
    }
  }

  /* ======================================
       UPDATE ICON
    ====================================== */

  function updateIcon(isDark) {
    if (!themeBtn) return;

    const icon = themeBtn.querySelector("i");

    if (!icon) return;

    icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }

  /* ======================================
       LOAD SAVED THEME
    ====================================== */

  const savedTheme = localStorage.getItem(STORAGE_KEY);

  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    applyTheme(systemDark ? "dark" : "light");
  }

  /* ======================================
       TOGGLE
    ====================================== */

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      console.log("Theme Button Clicked");
      const dark = body.classList.toggle("dark");

      localStorage.setItem(
        STORAGE_KEY,

        dark ? "dark" : "light",
      );

      updateIcon(dark);
    });
  }
});
