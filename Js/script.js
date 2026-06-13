const themes = [
    {
        name: "light",
        message: "Light theme activated",
    },
    {
        name: "dark",
        message: "Dark theme activated",
    },
];

const themeSwitcherBtn = document.getElementById("theme-switcher-button");
const themeDropDown = document.getElementById("theme-dropdown");
const status = document.getElementById("status");

themeSwitcherBtn.addEventListener("click", () => {
    const expanded = themeSwitcherBtn.getAttribute("aria-expanded") === "true";

    themeSwitcherBtn.setAttribute("aria-expanded", String(!expanded));

    themeDropDown.hidden = expanded;
});

document.addEventListener("click", (event) => {
    const isClickInsideButton = themeSwitcherBtn.contains(event.target);
    const isClickInsideDropdown = themeDropDown.contains(event.target);

    if (isClickInsideButton || isClickInsideDropdown) return;

    themeSwitcherBtn.setAttribute("aria-expanded", "false");
    themeDropDown.hidden = true;
});

themeDropDown.addEventListener("click", (event) => {
    if (event.target.getAttribute("role") !== "menuitem") {
        return;
    }

    const selectedTheme = event.target.textContent.trim().toLowerCase();

    document.body.className = "";

    document.body.classList.add(`theme-${selectedTheme}`);

    const theme = themes.find((theme) => theme.name === selectedTheme);

    if (theme) {
        status.textContent = theme.message;
    }

    themeDropDown.hidden = true;

    themeSwitcherBtn.setAttribute("aria-expanded", "false");
});
