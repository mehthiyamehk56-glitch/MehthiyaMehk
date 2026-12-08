// Shared theme and navigation functions

const themeButton = document.getElementById("themeButton");

if (localStorage.getItem("coldboxTheme") === "light") {
    document.body.classList.add("light-mode");
}

function updateThemeButton() {
    if (themeButton) {
        themeButton.textContent =
            document.body.classList.contains("light-mode")
                ? "Dark theme"
                : "Light theme";
    }
}

updateThemeButton();

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        const theme = document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

        localStorage.setItem("coldboxTheme", theme);
        updateThemeButton();
    });
}

// Mobile menu

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("open");
    });
}

// Shared storage helper

function readColdBoxData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

function saveColdBoxData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// Dashboard information

const dashboardTarget = document.getElementById("dashboardTarget");

if (dashboardTarget) {
    const target = readColdBoxData("coldboxTarget", null);
    const results = readColdBoxData("coldboxResults", null);

    dashboardTarget.textContent = target
        ? target.name
        : "Not selected";

    document.getElementById("dashboardChecks").textContent =
        results ? results.checks.length : "0";

    document.getElementById("dashboardFindings").textContent =
        results ? results.findings.length : "0";

    document.getElementById("dashboardDate").textContent =
        results ? new Date(results.date).toLocaleDateString() : "Not started";
}