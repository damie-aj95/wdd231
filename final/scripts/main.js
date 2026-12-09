import { displayDate } from "./date.js";

displayDate();

// SELECT HTML ELEMENTS
const featuredContainer = document.querySelector("#featured-dishes");
const visitMessage = document.querySelector("#visit-message");

// DISPLAY FEATURED DISHES
async function getFeaturedDishes() {
    try {
        const response = await fetch("data/recipes.json");

        if (!response.ok) {
            throw new Error("Could not load recipe data.");
        }

        const recipes = await response.json();

        // SELECT THE FIRST THREE RECIPES
        const featuredRecipes = recipes.slice(0, 3);

        featuredRecipes.forEach((recipe) => {
            const card = document.createElement("article");
            card.classList.add("dish-card");

            card.innerHTML = `
                <img
                    src="images/${recipe.image}"
                    alt="${recipe.name}"
                    loading="lazy"
                    width="400"
                    height="300"
                >

                <div class="dish-card-content">
                    <h3>${recipe.name}</h3>
                    <p>${recipe.description}</p>
                    <p><strong>Region:</strong> ${recipe.region}</p>
                </div>
            `;

            featuredContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading featured dishes:", error);

        featuredContainer.textContent =
            "Featured dishes could not be loaded.";
    }
}

// RUN FEATURED DISHES ONLY ON THE HOMEPAGE
if (featuredContainer) {
    getFeaturedDishes();
}

// REMEMBER THE VISITOR'S LAST VISIT
if (visitMessage) {
    const lastVisit = localStorage.getItem("lastVisit");
    const currentVisit = Date.now();

    if (!lastVisit) {
        visitMessage.textContent =
            "Welcome! Discover the delicious world of Nigerian food.";
    } else {
        visitMessage.textContent =
            "Welcome back! We are glad you are visiting again.";
    }

    localStorage.setItem("lastVisit", currentVisit);
}

// CONTROL THE RECIPE DIALOG
const recipeDialog = document.querySelector("#recipe-dialog");
const openDialogButton = document.querySelector("#open-dialog");
const closeDialogButton = document.querySelector("#close-dialog");

if (recipeDialog && openDialogButton && closeDialogButton) {
    openDialogButton.addEventListener("click", () => {
        recipeDialog.showModal();
    });

    closeDialogButton.addEventListener("click", () => {
        recipeDialog.close();
    });
}
