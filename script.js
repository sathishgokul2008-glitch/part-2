// ---------------------------
// ORIGINAL DATA (DO NOT MUTATE)
// ---------------------------
const recipes = [
  { name: "Spaghetti Bolognese", difficulty: "Medium", time: 45 },
  { name: "Grilled Cheese Sandwich", difficulty: "Easy", time: 10 },
  { name: "Chicken Curry", difficulty: "Hard", time: 60 },
  { name: "Pancakes", difficulty: "Easy", time: 20 },
  { name: "Caesar Salad", difficulty: "Easy", time: 15 },
  { name: "Beef Stroganoff", difficulty: "Hard", time: 50 },
  { name: "Omelette", difficulty: "Easy", time: 8 },
  { name: "Vegetable Stir Fry", difficulty: "Medium", time: 25 }
];

// ---------------------------
// STATE MANAGEMENT
// ---------------------------
let state = {
  filter: "ALL",
  sort: "NONE"
};

// ---------------------------
// PURE FILTER FUNCTION
// ---------------------------
function filterRecipes(recipeList, filterType) {
  switch (filterType) {
    case "EASY":
      return recipeList.filter(recipe => recipe.difficulty === "Easy");

    case "MEDIUM":
      return recipeList.filter(recipe => recipe.difficulty === "Medium");

    case "HARD":
      return recipeList.filter(recipe => recipe.difficulty === "Hard");

    case "QUICK":
      return recipeList.filter(recipe => recipe.time < 30);

    case "ALL":
    default:
      return recipeList;
  }
}

// ---------------------------
// PURE SORT FUNCTION
// ---------------------------
function sortRecipes(recipeList, sortType) {
  const sortedList = [...recipeList]; // clone to avoid mutation

  switch (sortType) {
    case "NAME":
      return sortedList.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

    case "TIME":
      return sortedList.sort((a, b) =>
        a.time - b.time
      );

    case "NONE":
    default:
      return sortedList;
  }
}

// ---------------------------
// RENDER FUNCTION
// ---------------------------
function renderRecipes(recipeList) {
  const container = document.getElementById("recipeContainer");
  container.innerHTML = "";

  recipeList.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";

    card.innerHTML = `
      <h3>${recipe.name}</h3>
      <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
      <p><strong>Time:</strong> ${recipe.time} minutes</p>
    `;

    container.appendChild(card);
  });
}

// ---------------------------
// CENTRAL UPDATE FUNCTION
// ---------------------------
function updateDisplay() {
  const filtered = filterRecipes(recipes, state.filter);
  const sorted = sortRecipes(filtered, state.sort);
  renderRecipes(sorted);
}

// ---------------------------
// EVENT LISTENERS
// ---------------------------

// Filter Buttons
document.getElementById("allBtn").addEventListener("click", () => {
  state.filter = "ALL";
  updateDisplay();
});

document.getElementById("easyBtn").addEventListener("click", () => {
  state.filter = "EASY";
  updateDisplay();
});

document.getElementById("mediumBtn").addEventListener("click", () => {
  state.filter = "MEDIUM";
  updateDisplay();
});

document.getElementById("hardBtn").addEventListener("click", () => {
  state.filter = "HARD";
  updateDisplay();
});

document.getElementById("quickBtn").addEventListener("click", () => {
  state.filter = "QUICK";
  updateDisplay();
});

// Sort Buttons
document.getElementById("nameSortBtn").addEventListener("click", () => {
  state.sort = "NAME";
  updateDisplay();
});

document.getElementById("timeSortBtn").addEventListener("click", () => {
  state.sort = "TIME";
  updateDisplay();
});

// ---------------------------
// INITIAL LOAD
// ---------------------------
updateDisplay();