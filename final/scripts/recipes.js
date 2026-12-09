
const recipeContainer = document.querySelector("#recipe-container");

// GET RECIPE DATA
async function getRecipes() {
    try {
        const response = await fetch("data/recipes.json");

        if (!response.ok) {
            throw new Error("Could not load recipe data.");
        }

        const recipes = await response.json();

        displayRecipes(recipes);
    } catch (error) {
        console.error("Error loading recipes:", error);

        recipeContainer.innerHTML =
            "<p>Sorry, recipes could not be loaded. Please try again later.</p>";
    }
}

// DISPLAY RECIPE CARDS
export function displayRecipes(recipes) {
    recipeContainer.innerHTML = "";

    recipes.forEach((recipe) => {
        const card = document.createElement("article");
        card.classList.add("recipe-card");

        card.innerHTML = `
            <img
                src="images/${recipe.image}"
                alt="${recipe.name}"
                loading="lazy"
                width="400"
                height="300"
            >

            <div class="recipe-content">
                <h2>${recipe.name}</h2>
                <p>${recipe.description}</p>
                <p><strong>Region:</strong> ${recipe.region}</p>
                <p><strong>Category:</strong> ${recipe.category}</p>
                <p><strong>Preparation time:</strong> ${recipe.preparationTime}</p>
            </div>
        `;

        recipeContainer.appendChild(card);
    });
}

// LOAD RECIPES
getRecipes();
