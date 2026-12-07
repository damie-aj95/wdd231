const today = new Date();

document.querySelector("#year").textContent =
    today.getFullYear();

document.querySelector("#current-date").textContent =
    today.toLocaleDateString();