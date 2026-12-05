(() => {
    const STORAGE_KEY = "portfolio-theme";
    const root = document.documentElement;
    const toggleBtn = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    function applyTheme(theme) {
        const isLight = theme === "light";
        root.setAttribute("data-bs-theme", theme);

        if (themeIcon) {
            themeIcon.className = isLight ? "ri-moon-line" : "ri-sun-line";
        }

        if (toggleBtn) {
            toggleBtn.setAttribute(
                "aria-label",
                isLight ? "Switch to dark theme" : "Switch to light theme"
            );
            toggleBtn.setAttribute("aria-pressed", String(isLight));
        }
    }

    const savedTheme = localStorage.getItem(STORAGE_KEY);
    const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
    applyTheme(initialTheme);

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            const currentTheme = root.getAttribute("data-bs-theme") === "light" ? "light" : "dark";
            const nextTheme = currentTheme === "light" ? "dark" : "light";
            localStorage.setItem(STORAGE_KEY, nextTheme);
            applyTheme(nextTheme);
        });
    }
})();
