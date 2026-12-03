import { places } from "../data/discover.mjs";

const discoverGrid = document.querySelector("#discover-grid");
const visitMessage = document.querySelector("#visit-message");

places.forEach((place, index) => {
  const card = document.createElement("article");

  card.className = `discover-card card-${index + 1}`;

  card.innerHTML = `
    <h2>${place.name}</h2>

    <figure>
      <img
        src="${place.image}"
        alt="${place.alt}"
        width="300"
        height="200"
        loading="lazy"
      >
    </figure>

    <address>${place.address}</address>

    <p>${place.description}</p>

    <button type="button">learn more</button>
  `;

  discoverGrid.appendChild(card);
});


const lastVisit = localStorage.getItem("lastVisit");
const currentVisit = Date.now();

if (!lastVisit) {
  visitMessage.textContent =
    "Welcome! Let us know if you have any questions.";
} else {
  const difference = currentVisit - Number(lastVisit);
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));

  if (days < 1) {
    visitMessage.textContent =
      "Back so soon! Awesome!";
  } else if (days === 1) {
    visitMessage.textContent =
      "You last visited 1 day ago.";
  } else {
    visitMessage.textContent =
      `You last visited ${days} days ago.`;
  }
}

localStorage.setItem("lastVisit", currentVisit);