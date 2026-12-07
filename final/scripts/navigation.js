
// SELECT HTML ELEMENTS
const menuButton = document.querySelector("#menu-btn");
const navigation = document.querySelector("#nav-menu");
const navigationLinks = document.querySelectorAll("#nav-menu a");

// OPEN AND CLOSE MOBILE NAVIGATION
menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuButton.textContent = isOpen ? "X" : "☰";
});

// CLOSE NAVIGATION AFTER CLICKING A LINK
navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");

        menuButton.textContent = "☰";
    });
});

// CLOSE NAVIGATION WHEN ESCAPE IS PRESSED
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");

        menuButton.textContent = "☰";
    }
});

// RESET NAVIGATION WHEN SCREEN BECOMES LARGER
window.addEventListener("resize", () => {
    if (window.innerWidth >= 700) {
        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");

        menuButton.textContent = "☰";
    }
});
