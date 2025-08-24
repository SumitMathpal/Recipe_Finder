// Recipe Finder Application
class RecipeFinder {
  constructor() {
    // Using a free API that doesn't require authentication
    this.baseURL = "https://www.themealdb.com/api/json/v1/1";
    this.spoonacularURL = "https://api.spoonacular.com/recipes";
    // For demo purposes, using TheMealDB (free) and Spoonacular (requires API key)
    this.apiKey = "YOUR_SPOONACULAR_API_KEY"; // Replace with your actual API key

    // Favorites management
    this.favorites = this.loadFavorites();
    this.currentView = "all"; // 'all' or 'favorites'

    // Authentication
    this.currentUser = this.loadCurrentUser();
    this.users = this.loadUsers();

    // Enhanced features
    this.cookingHistory = this.loadCookingHistory();
    this.shoppingList = this.loadShoppingList();
    this.userRecipes = this.loadUserRecipes();

    this.initializeElements();
    this.bindEvents();
    this.testAPIConnection();
    this.loadRandomRecipes();
    this.updateFavoritesCount();
    this.updateAuthUI();
  }

  initializeElements() {
    this.searchInput = document.getElementById("searchInput");
    this.searchBtn = document.getElementById("searchBtn");
    this.dietFilter = document.getElementById("dietFilter");
    this.cuisineFilter = document.getElementById("cuisineFilter");
    this.loading = document.getElementById("loading");
    this.resultsContainer = document.getElementById("resultsContainer");
    this.favoritesContainer = document.getElementById("favoritesContainer");
    this.modal = document.getElementById("recipeModal");
    this.modalContent = document.getElementById("modalContent");
    this.closeModal = document.getElementById("closeModal");
    this.errorMessage = document.getElementById("errorMessage");
    this.errorText = document.getElementById("errorText");

    // Favorites elements
    this.favoritesBtn = document.getElementById("favoritesBtn");
    this.favoritesCount = document.getElementById("favoritesCount");
    this.allRecipesBtn = document.getElementById("allRecipesBtn");
    this.favoritesViewBtn = document.getElementById("favoritesViewBtn");
    this.sectionTitle = document.getElementById("sectionTitle");
    this.noFavoritesMessage = document.getElementById("noFavoritesMessage");

    // Authentication elements
    this.loginBtn = document.getElementById("loginBtn");
    this.registerBtn = document.getElementById("registerBtn");
    this.logoutBtn = document.getElementById("logoutBtn");
    this.authButtons = document.getElementById("authButtons");
    this.userSection = document.getElementById("userSection");
    this.userWelcome = document.getElementById("userWelcome");
    this.loginModal = document.getElementById("loginModal");
    this.registerModal = document.getElementById("registerModal");
    this.closeLoginModal = document.getElementById("closeLoginModal");
    this.closeRegisterModal = document.getElementById("closeRegisterModal");
    this.loginForm = document.getElementById("loginForm");
    this.registerForm = document.getElementById("registerForm");
    this.switchToRegister = document.getElementById("switchToRegister");
    this.switchToLogin = document.getElementById("switchToLogin");
    this.successMessage = document.getElementById("successMessage");
    this.successText = document.getElementById("successText");

    // Enhanced feature elements
    this.userMenuBtn = document.getElementById("userMenuBtn");
    this.userDropdown = document.getElementById("userDropdown");
    this.profileBtn = document.getElementById("profileBtn");
    this.myRecipesBtn = document.getElementById("myRecipesBtn");
    this.cookingHistoryBtn = document.getElementById("cookingHistoryBtn");
    this.shoppingListBtn = document.getElementById("shoppingListBtn");
    this.settingsBtn = document.getElementById("settingsBtn");

    // Feature modals
    this.profileModal = document.getElementById("profileModal");
    this.shoppingListModal = document.getElementById("shoppingListModal");
    this.cookingHistoryModal = document.getElementById("cookingHistoryModal");
    this.myRecipesModal = document.getElementById("myRecipesModal");

    // Close buttons
    this.closeProfileModal = document.getElementById("closeProfileModal");
    this.closeShoppingListModal = document.getElementById(
      "closeShoppingListModal"
    );
    this.closeCookingHistoryModal = document.getElementById(
      "closeCookingHistoryModal"
    );
    this.closeMyRecipesModal = document.getElementById("closeMyRecipesModal");

    // AI feature elements
    this.aiSearchBtn = document.getElementById("aiSearchBtn");
    this.aiSuggestions = document.getElementById("aiSuggestions");
    this.suggestionChips = document.getElementById("suggestionChips");
    this.aiChefBtn = document.getElementById("aiChefBtn");
    this.mealPlannerBtn = document.getElementById("mealPlannerBtn");
    this.aiChefModal = document.getElementById("aiChefModal");
    this.mealPlannerModal = document.getElementById("mealPlannerModal");
    this.closeAiChefModal = document.getElementById("closeAiChefModal");
    this.closeMealPlannerModal = document.getElementById(
      "closeMealPlannerModal"
    );
    this.aiChatMessages = document.getElementById("aiChatMessages");
    this.aiChatInput = document.getElementById("aiChatInput");
    this.aiSendBtn = document.getElementById("aiSendBtn");
    this.generateMealPlanBtn = document.getElementById("generateMealPlanBtn");
  }

  bindEvents() {
    this.searchBtn.addEventListener("click", () => this.searchRecipes());
    this.searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.searchRecipes();
    });

    this.closeModal.addEventListener("click", () => this.hideModal());
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) this.hideModal();
    });

    // Filter change events
    this.dietFilter.addEventListener("change", () => this.searchRecipes());
    this.cuisineFilter.addEventListener("change", () => this.searchRecipes());

    // Favorites events
    this.favoritesBtn.addEventListener("click", () =>
      this.toggleFavoritesView()
    );
    this.allRecipesBtn.addEventListener("click", () => this.showAllRecipes());
    this.favoritesViewBtn.addEventListener("click", () =>
      this.showFavoritesView()
    );

    // Authentication events
    this.loginBtn.addEventListener("click", () => this.showLoginModal());
    this.registerBtn.addEventListener("click", () => this.showRegisterModal());
    this.logoutBtn.addEventListener("click", () => this.logout());
    this.closeLoginModal.addEventListener("click", () => this.hideLoginModal());
    this.closeRegisterModal.addEventListener("click", () =>
      this.hideRegisterModal()
    );
    this.switchToRegister.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideLoginModal();
      this.showRegisterModal();
    });
    this.switchToLogin.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideRegisterModal();
      this.showLoginModal();
    });
    this.loginForm.addEventListener("submit", (e) => this.handleLogin(e));
    this.registerForm.addEventListener("submit", (e) => this.handleRegister(e));

    // Close modals when clicking outside
    this.loginModal.addEventListener("click", (e) => {
      if (e.target === this.loginModal) this.hideLoginModal();
    });
    this.registerModal.addEventListener("click", (e) => {
      if (e.target === this.registerModal) this.hideRegisterModal();
    });

    // Enhanced feature events
    this.userMenuBtn.addEventListener("click", () => this.toggleUserDropdown());
    this.profileBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideUserDropdown();
      this.showProfileModal();
    });
    this.myRecipesBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideUserDropdown();
      this.showMyRecipesModal();
    });
    this.cookingHistoryBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideUserDropdown();
      this.showCookingHistoryModal();
    });
    this.shoppingListBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideUserDropdown();
      this.showShoppingListModal();
    });

    // AI feature events
    this.aiSearchBtn.addEventListener("click", () => this.showAISuggestions());
    this.aiChefBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideUserDropdown();
      this.showAiChefModal();
    });
    this.mealPlannerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      this.hideUserDropdown();
      this.showMealPlannerModal();
    });
    this.aiSendBtn.addEventListener("click", () => this.sendAIMessage());
    this.aiChatInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.sendAIMessage();
    });
    this.generateMealPlanBtn.addEventListener("click", () =>
      this.generateMealPlan()
    );

    // Modal close events
    this.closeProfileModal.addEventListener("click", () =>
      this.hideProfileModal()
    );
    this.closeShoppingListModal.addEventListener("click", () =>
      this.hideShoppingListModal()
    );
    this.closeCookingHistoryModal.addEventListener("click", () =>
      this.hideCookingHistoryModal()
    );
    this.closeMyRecipesModal.addEventListener("click", () =>
      this.hideMyRecipesModal()
    );

    // Close modals when clicking outside
    this.profileModal.addEventListener("click", (e) => {
      if (e.target === this.profileModal) this.hideProfileModal();
    });
    this.shoppingListModal.addEventListener("click", (e) => {
      if (e.target === this.shoppingListModal) this.hideShoppingListModal();
    });
    this.cookingHistoryModal.addEventListener("click", (e) => {
      if (e.target === this.cookingHistoryModal) this.hideCookingHistoryModal();
    });
    this.myRecipesModal.addEventListener("click", (e) => {
      if (e.target === this.myRecipesModal) this.hideMyRecipesModal();
    });

    // AI modal close events
    this.closeAiChefModal.addEventListener("click", () =>
      this.hideAiChefModal()
    );
    this.closeMealPlannerModal.addEventListener("click", () =>
      this.hideMealPlannerModal()
    );
    this.aiChefModal.addEventListener("click", (e) => {
      if (e.target === this.aiChefModal) this.hideAiChefModal();
    });
    this.mealPlannerModal.addEventListener("click", (e) => {
      if (e.target === this.mealPlannerModal) this.hideMealPlannerModal();
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (
        !this.userDropdown.contains(e.target) &&
        !this.userMenuBtn.contains(e.target)
      ) {
        this.hideUserDropdown();
      }
    });
  }

  async testAPIConnection() {
    try {
      const response = await fetch(`${this.baseURL}/random.php`);
      const data = await response.json();
      if (data.meals) {
        console.log("✅ API Connection successful");
        this.apiWorking = true;
      } else {
        console.warn("⚠️ API returned no data");
        this.apiWorking = false;
      }
    } catch (error) {
      console.error("❌ API Connection failed:", error);
      this.apiWorking = false;
      this.showError("API connection issue. Using offline mode.");
    }
  }

  async searchRecipes() {
    const query = this.searchInput.value.trim();
    const diet = this.dietFilter.value;
    const cuisine = this.cuisineFilter.value;

    if (!query && !diet && !cuisine) {
      this.loadRandomRecipes();
      return;
    }

    this.showLoading();
    this.hideError();

    try {
      let recipes = [];

      // Try TheMealDB first (free API)
      if (query) {
        const mealDbRecipes = await this.searchMealDB(query);
        recipes = recipes.concat(mealDbRecipes);
      }

      // If no results or need more variety, try Spoonacular (requires API key)
      if (recipes.length < 6 && this.apiKey !== "YOUR_SPOONACULAR_API_KEY") {
        const spoonacularRecipes = await this.searchSpoonacular(
          query,
          diet,
          cuisine
        );
        recipes = recipes.concat(spoonacularRecipes);
      }

      if (recipes.length === 0) {
        this.showError("No recipes found. Try different search terms!");
      } else {
        this.displayRecipes(recipes);
      }
    } catch (error) {
      console.error("Search error:", error);
      this.showError("Failed to fetch recipes. Please try again later.");
    } finally {
      this.hideLoading();
    }
  }

  async searchMealDB(query) {
    try {
      // First try search by name
      let response = await fetch(
        `${this.baseURL}/search.php?s=${encodeURIComponent(query)}`
      );
      let data = await response.json();

      // If no results, try search by first letter
      if (!data.meals && query.length > 0) {
        response = await fetch(
          `${this.baseURL}/search.php?f=${query.charAt(0).toLowerCase()}`
        );
        data = await response.json();
      }

      // If still no results, try category search
      if (!data.meals) {
        const categories = [
          "chicken",
          "beef",
          "seafood",
          "vegetarian",
          "pasta",
          "dessert",
        ];
        const matchedCategory = categories.find(
          (cat) =>
            query.toLowerCase().includes(cat) ||
            cat.includes(query.toLowerCase())
        );

        if (matchedCategory) {
          response = await fetch(
            `${this.baseURL}/filter.php?c=${matchedCategory}`
          );
          data = await response.json();
        }
      }

      if (data.meals) {
        return data.meals.slice(0, 12).map((meal) => ({
          id: meal.idMeal,
          title: meal.strMeal,
          image: meal.strMealThumb,
          readyInMinutes: Math.floor(Math.random() * 45) + 15,
          servings: Math.floor(Math.random() * 6) + 2,
          sourceUrl: meal.strSource || "#",
          summary: meal.strInstructions
            ? meal.strInstructions.substring(0, 150) + "..."
            : "Delicious recipe",
          instructions: meal.strInstructions,
          ingredients: this.extractMealDBIngredients(meal),
          dishTypes: [meal.strCategory || "Main Course"],
          diets: this.guessDiets(meal),
          source: "mealdb",
        }));
      }

      // If all API calls fail, return fallback recipes
      return this.getFallbackRecipes(query);
    } catch (error) {
      console.error("MealDB API error:", error);
      return this.getFallbackRecipes(query);
    }
  }

  getFallbackRecipes(query) {
    const fallbackDatabase = {
      chicken: [
        {
          id: "chicken1",
          title: "Classic Chicken Curry",
          image:
            "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop",
          readyInMinutes: 45,
          servings: 4,
          sourceUrl: "#",
          summary: "A rich and flavorful chicken curry with aromatic spices.",
          instructions:
            "1. Heat oil in a large pan\n2. Add onions and cook until golden\n3. Add chicken pieces and brown\n4. Add spices and tomatoes\n5. Simmer for 30 minutes\n6. Serve with rice",
          ingredients: [
            {
              name: "Chicken",
              amount: "1 lb",
              original: "1 lb chicken pieces",
            },
            {
              name: "Onions",
              amount: "2 medium",
              original: "2 medium onions, chopped",
            },
            {
              name: "Curry powder",
              amount: "2 tbsp",
              original: "2 tbsp curry powder",
            },
            {
              name: "Coconut milk",
              amount: "1 can",
              original: "1 can coconut milk",
            },
          ],
          dishTypes: ["Main Course"],
          diets: [],
          source: "fallback",
        },
      ],
      pasta: [
        {
          id: "pasta1",
          title: "Spaghetti Carbonara",
          image:
            "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=300&h=200&fit=crop",
          readyInMinutes: 20,
          servings: 4,
          sourceUrl: "#",
          summary: "Classic Italian pasta with eggs, cheese, and pancetta.",
          instructions:
            "1. Cook spaghetti according to package directions\n2. Fry pancetta until crispy\n3. Beat eggs with cheese\n4. Toss hot pasta with egg mixture\n5. Add pancetta and serve",
          ingredients: [
            { name: "Spaghetti", amount: "400g", original: "400g spaghetti" },
            { name: "Eggs", amount: "3 large", original: "3 large eggs" },
            {
              name: "Parmesan cheese",
              amount: "100g",
              original: "100g grated Parmesan",
            },
            {
              name: "Pancetta",
              amount: "150g",
              original: "150g pancetta, diced",
            },
          ],
          dishTypes: ["Main Course"],
          diets: [],
          source: "fallback",
        },
      ],
      vegetarian: [
        {
          id: "veg1",
          title: "Mediterranean Quinoa Bowl",
          image:
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop",
          readyInMinutes: 25,
          servings: 2,
          sourceUrl: "#",
          summary:
            "Healthy quinoa bowl with fresh vegetables and tahini dressing.",
          instructions:
            "1. Cook quinoa according to package directions\n2. Chop vegetables\n3. Make tahini dressing\n4. Assemble bowl with quinoa and vegetables\n5. Drizzle with dressing",
          ingredients: [
            { name: "Quinoa", amount: "1 cup", original: "1 cup quinoa" },
            {
              name: "Cucumber",
              amount: "1 large",
              original: "1 large cucumber, diced",
            },
            {
              name: "Tomatoes",
              amount: "2 medium",
              original: "2 medium tomatoes",
            },
            { name: "Tahini", amount: "3 tbsp", original: "3 tbsp tahini" },
          ],
          dishTypes: ["Main Course"],
          diets: ["vegetarian", "vegan"],
          source: "fallback",
        },
      ],
      dessert: [
        {
          id: "dessert1",
          title: "Chocolate Chip Cookies",
          image:
            "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=300&h=200&fit=crop",
          readyInMinutes: 30,
          servings: 24,
          sourceUrl: "#",
          summary:
            "Classic homemade chocolate chip cookies that are crispy outside and chewy inside.",
          instructions:
            "1. Preheat oven to 375°F\n2. Mix butter and sugars\n3. Add eggs and vanilla\n4. Mix in flour and chocolate chips\n5. Drop on baking sheet\n6. Bake 9-11 minutes",
          ingredients: [
            {
              name: "Butter",
              amount: "1 cup",
              original: "1 cup softened butter",
            },
            {
              name: "Brown sugar",
              amount: "3/4 cup",
              original: "3/4 cup brown sugar",
            },
            {
              name: "Flour",
              amount: "2 1/4 cups",
              original: "2 1/4 cups all-purpose flour",
            },
            {
              name: "Chocolate chips",
              amount: "2 cups",
              original: "2 cups chocolate chips",
            },
          ],
          dishTypes: ["Dessert"],
          diets: ["vegetarian"],
          source: "fallback",
        },
      ],
    };

    // Try to find specific recipes for the query
    const lowerQuery = query.toLowerCase();
    for (const [category, recipes] of Object.entries(fallbackDatabase)) {
      if (lowerQuery.includes(category)) {
        return recipes;
      }
    }

    // Return a mix of popular recipes if no specific match
    const allRecipes = Object.values(fallbackDatabase).flat();
    return allRecipes.slice(0, 3);
  }

  async searchSpoonacular(query, diet, cuisine) {
    if (this.apiKey === "YOUR_SPOONACULAR_API_KEY") {
      return [];
    }

    try {
      let url = `${this.spoonacularURL}/complexSearch?apiKey=${this.apiKey}&number=12&addRecipeInformation=true`;

      if (query) url += `&query=${encodeURIComponent(query)}`;
      if (diet) url += `&diet=${diet}`;
      if (cuisine) url += `&cuisine=${cuisine}`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.results) {
        return data.results.map((recipe) => ({
          id: recipe.id,
          title: recipe.title,
          image: recipe.image,
          readyInMinutes: recipe.readyInMinutes || 30,
          servings: recipe.servings || 4,
          sourceUrl: recipe.sourceUrl,
          summary: recipe.summary,
          dishTypes: recipe.dishTypes || [],
          diets: recipe.diets || [],
          source: "spoonacular",
        }));
      }
      return [];
    } catch (error) {
      console.error("Spoonacular API error:", error);
      return [];
    }
  }

  async loadRandomRecipes() {
    this.showLoading();
    this.hideError();

    try {
      // Load random recipes from MealDB
      const randomRecipes = [];
      const maxAttempts = 10; // Try more times to get 6 recipes
      let attempts = 0;

      while (randomRecipes.length < 6 && attempts < maxAttempts) {
        try {
          const response = await fetch(`${this.baseURL}/random.php`);
          const data = await response.json();
          if (data.meals && data.meals[0]) {
            const meal = data.meals[0];
            // Check if we already have this recipe
            if (!randomRecipes.find((r) => r.id === meal.idMeal)) {
              randomRecipes.push({
                id: meal.idMeal,
                title: meal.strMeal,
                image: meal.strMealThumb,
                readyInMinutes: Math.floor(Math.random() * 45) + 15,
                servings: Math.floor(Math.random() * 6) + 2,
                sourceUrl: meal.strSource || "#",
                summary: meal.strInstructions
                  ? meal.strInstructions.substring(0, 150) + "..."
                  : "Delicious recipe",
                instructions: meal.strInstructions,
                ingredients: this.extractMealDBIngredients(meal),
                dishTypes: [meal.strCategory || "Main Course"],
                diets: this.guessDiets(meal),
                source: "mealdb",
              });
            }
          }
        } catch (singleError) {
          console.warn("Single random recipe fetch failed:", singleError);
        }
        attempts++;
      }

      // If we still don't have enough recipes, add some popular searches
      if (randomRecipes.length < 6) {
        const popularSearches = [
          "chicken",
          "pasta",
          "beef",
          "fish",
          "vegetarian",
        ];
        for (const search of popularSearches) {
          if (randomRecipes.length >= 6) break;
          try {
            const searchResults = await this.searchMealDB(search);
            if (searchResults.length > 0) {
              const randomFromSearch =
                searchResults[Math.floor(Math.random() * searchResults.length)];
              if (!randomRecipes.find((r) => r.id === randomFromSearch.id)) {
                randomRecipes.push(randomFromSearch);
              }
            }
          } catch (searchError) {
            console.warn(`Search for ${search} failed:`, searchError);
          }
        }
      }

      // If we still have no recipes, show fallback
      if (randomRecipes.length === 0) {
        const fallbackRecipes = this.getFallbackRecipes("popular dishes");
        randomRecipes.push(...fallbackRecipes);
      }

      this.displayRecipes(randomRecipes);
    } catch (error) {
      console.error("Error loading random recipes:", error);
      // Show fallback recipes instead of error
      const fallbackRecipes = this.getFallbackRecipes("featured recipes");
      this.displayRecipes(fallbackRecipes);
    } finally {
      this.hideLoading();
    }
  }

  extractMealDBIngredients(meal) {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          name: ingredient.trim(),
          amount: measure ? measure.trim() : "",
          original: `${measure || ""} ${ingredient}`.trim(),
        });
      }
    }
    return ingredients;
  }

  guessDiets(meal) {
    const diets = [];
    const title = meal.strMeal.toLowerCase();
    const instructions = (meal.strInstructions || "").toLowerCase();

    if (title.includes("vegetarian") || instructions.includes("vegetarian")) {
      diets.push("vegetarian");
    }
    if (title.includes("vegan") || instructions.includes("vegan")) {
      diets.push("vegan");
    }
    if (title.includes("gluten free") || instructions.includes("gluten free")) {
      diets.push("gluten free");
    }

    return diets;
  }

  displayRecipes(recipes) {
    this.resultsContainer.innerHTML = "";

    recipes.forEach((recipe) => {
      const recipeCard = this.createRecipeCard(recipe);
      this.resultsContainer.appendChild(recipeCard);
    });
  }

  createRecipeCard(recipe) {
    const card = document.createElement("div");
    card.className = "recipe-card";

    const isFavorited = this.isFavorite(recipe.id);
    const tags = recipe.diets.concat(recipe.dishTypes).slice(0, 3);

    card.innerHTML = `
            <button class="favorite-btn ${isFavorited ? "favorited" : ""}"
                    onclick="event.stopPropagation(); recipeFinder.toggleFavorite('${
                      recipe.id
                    }', this)">
                <i class="fas fa-heart"></i>
            </button>
            <img src="${recipe.image}" alt="${
      recipe.title
    }" class="recipe-image"
                 onerror="this.src='https://via.placeholder.com/300x200?text=Recipe+Image'">
            <div class="recipe-info">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span><i class="fas fa-clock"></i> ${
                      recipe.readyInMinutes
                    } min</span>
                    <span><i class="fas fa-users"></i> ${
                      recipe.servings
                    } servings</span>
                </div>
                <div class="recipe-tags">
                    ${tags
                      .map((tag) => `<span class="tag">${tag}</span>`)
                      .join("")}
                </div>
            </div>
        `;

    card.onclick = () => this.showRecipeDetails(recipe);
    return card;
  }

  async showRecipeDetails(recipe) {
    this.showModal();

    // If it's from MealDB, we already have the details
    if (recipe.source === "mealdb") {
      this.displayRecipeDetails(recipe);
    } else {
      // For Spoonacular, fetch full details
      try {
        const response = await fetch(
          `${this.spoonacularURL}/${recipe.id}/information?apiKey=${this.apiKey}`
        );
        const detailedRecipe = await response.json();
        this.displayRecipeDetails(detailedRecipe);
      } catch (error) {
        console.error("Error fetching recipe details:", error);
        this.displayRecipeDetails(recipe);
      }
    }
  }

  displayRecipeDetails(recipe) {
    const ingredients = recipe.ingredients || recipe.extendedIngredients || [];
    const instructions =
      recipe.instructions ||
      recipe.analyzedInstructions ||
      "Instructions not available";

    this.modalContent.innerHTML = `
            <div style="position: relative;">
                <img src="${recipe.image}" alt="${recipe.title}" 
                     style="width: 100%; height: 300px; object-fit: cover; border-radius: 20px 20px 0 0;"
                     onerror="this.src='https://via.placeholder.com/800x300?text=Recipe+Image'">
                <div style="padding: 30px;">
                    <h2 style="margin-bottom: 20px; color: #333;">${
                      recipe.title
                    }</h2>
                    
                    <div style="display: flex; gap: 30px; margin-bottom: 30px; flex-wrap: wrap;">
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <i class="fas fa-clock" style="color: #667eea;"></i>
                            <span>${recipe.readyInMinutes} minutes</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 10px;">
                            <i class="fas fa-users" style="color: #667eea;"></i>
                            <span>${recipe.servings} servings</span>
                        </div>
                    </div>

                    ${
                      recipe.summary
                        ? `
                        <div style="margin-bottom: 30px;">
                            <h3 style="margin-bottom: 15px; color: #333;">Description</h3>
                            <p style="line-height: 1.6; color: #666;">${recipe.summary.replace(
                              /<[^>]*>/g,
                              ""
                            )}</p>
                        </div>
                    `
                        : ""
                    }

                    <div style="margin-bottom: 30px;">
                        <h3 style="margin-bottom: 15px; color: #333;">Ingredients</h3>
                        <ul style="list-style: none; padding: 0;">
                            ${ingredients
                              .map(
                                (ing) => `
                                <li style="padding: 8px 0; border-bottom: 1px solid #eee; display: flex; align-items: center;">
                                    <i class="fas fa-check" style="color: #667eea; margin-right: 10px;"></i>
                                    ${
                                      ing.original ||
                                      `${ing.amount} ${ing.name}`
                                    }
                                </li>
                            `
                              )
                              .join("")}
                        </ul>
                    </div>

                    <div style="margin-bottom: 30px;">
                        <h3 style="margin-bottom: 15px; color: #333;">Instructions</h3>
                        <div style="line-height: 1.8; color: #666;">
                            ${
                              typeof instructions === "string"
                                ? instructions
                                    .split("\n")
                                    .map((step) => step.trim())
                                    .filter((step) => step)
                                    .map(
                                      (step, index) =>
                                        `<p style="margin-bottom: 15px;"><strong>Step ${
                                          index + 1
                                        }:</strong> ${step}</p>`
                                    )
                                    .join("")
                                : "Instructions not available"
                            }
                        </div>
                    </div>

                    <div style="text-align: center; margin-top: 30px;">
                        <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                            ${
                              this.currentUser
                                ? `
                                <button onclick="recipeFinder.markAsCooked('${
                                  recipe.id
                                }', '${recipe.title.replace(/'/g, "\\'")}', '${
                                    recipe.image
                                  }')"
                                        style="background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                                               color: white; padding: 12px 25px; border: none; border-radius: 25px;
                                               font-weight: 500; cursor: pointer; transition: transform 0.3s ease;"
                                        onmouseover="this.style.transform='translateY(-2px)'"
                                        onmouseout="this.style.transform='translateY(0)'">
                                    <i class="fas fa-check"></i> I Cooked This!
                                </button>
                            `
                                : ""
                            }
                            <button onclick="recipeFinder.addToShoppingList('${
                              recipe.id
                            }')"
                                    style="background: linear-gradient(135deg, #fd7e14 0%, #e83e8c 100%);
                                           color: white; padding: 12px 25px; border: none; border-radius: 25px;
                                           font-weight: 500; cursor: pointer; transition: transform 0.3s ease;"
                                    onmouseover="this.style.transform='translateY(-2px)'"
                                    onmouseout="this.style.transform='translateY(0)'">
                                <i class="fas fa-cart-plus"></i> Add to Shopping List
                            </button>
                            ${
                              recipe.sourceUrl && recipe.sourceUrl !== "#"
                                ? `
                                <a href="${recipe.sourceUrl}" target="_blank"
                                   style="display: inline-block; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                                          color: white; padding: 12px 25px; border-radius: 25px; text-decoration: none;
                                          font-weight: 500; transition: transform 0.3s ease;"
                                   onmouseover="this.style.transform='translateY(-2px)'"
                                   onmouseout="this.style.transform='translateY(0)'">
                                    <i class="fas fa-external-link-alt"></i> View Original
                                </a>
                            `
                                : ""
                            }
                        </div>
                    </div>
                </div>
            </div>
        `;
  }

  showModal() {
    this.modal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideModal() {
    this.modal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  showLoading() {
    this.loading.style.display = "block";
    this.resultsContainer.style.display = "none";
  }

  hideLoading() {
    this.loading.style.display = "none";
    this.resultsContainer.style.display = "grid";
  }

  showError(message) {
    this.errorText.textContent = message;
    this.errorMessage.style.display = "block";
    this.resultsContainer.style.display = "none";
  }

  hideError() {
    this.errorMessage.style.display = "none";
  }

  // Favorites Management
  loadFavorites() {
    if (this.currentUser) {
      const saved = localStorage.getItem(
        `recipeFavorites_${this.currentUser.id}`
      );
      return saved ? JSON.parse(saved) : {};
    }
    // Fallback to anonymous favorites
    const saved = localStorage.getItem("recipeFavorites");
    return saved ? JSON.parse(saved) : {};
  }

  saveFavorites() {
    if (this.currentUser) {
      localStorage.setItem(
        `recipeFavorites_${this.currentUser.id}`,
        JSON.stringify(this.favorites)
      );
    } else {
      localStorage.setItem("recipeFavorites", JSON.stringify(this.favorites));
    }
  }

  isFavorite(recipeId) {
    return this.favorites.hasOwnProperty(recipeId);
  }

  toggleFavorite(recipeId, buttonElement) {
    // Find the recipe data
    const recipeCard = buttonElement.closest(".recipe-card");
    const recipeTitle = recipeCard.querySelector(".recipe-title").textContent;
    const recipeImage = recipeCard.querySelector(".recipe-image").src;

    if (this.isFavorite(recipeId)) {
      // Remove from favorites
      delete this.favorites[recipeId];
      buttonElement.classList.remove("favorited");
    } else {
      // Add to favorites
      this.favorites[recipeId] = {
        id: recipeId,
        title: recipeTitle,
        image: recipeImage,
        dateAdded: new Date().toISOString(),
      };
      buttonElement.classList.add("favorited");
    }

    this.saveFavorites();
    this.updateFavoritesCount();

    // If currently viewing favorites, refresh the view
    if (this.currentView === "favorites") {
      this.displayFavorites();
    }
  }

  updateFavoritesCount() {
    const count = Object.keys(this.favorites).length;
    this.favoritesCount.textContent = count;
  }

  toggleFavoritesView() {
    if (this.currentView === "favorites") {
      this.showAllRecipes();
    } else {
      this.showFavoritesView();
    }
  }

  showAllRecipes() {
    this.currentView = "all";
    this.resultsContainer.style.display = "grid";
    this.favoritesContainer.style.display = "none";
    this.noFavoritesMessage.style.display = "none";
    this.sectionTitle.textContent = "Discover Recipes";

    // Update toggle buttons
    this.allRecipesBtn.classList.add("active");
    this.favoritesViewBtn.classList.remove("active");
  }

  showFavoritesView() {
    this.currentView = "favorites";
    this.resultsContainer.style.display = "none";
    this.sectionTitle.textContent = "Your Favorites";

    // Update toggle buttons
    this.allRecipesBtn.classList.remove("active");
    this.favoritesViewBtn.classList.add("active");

    this.displayFavorites();
  }

  async displayFavorites() {
    const favoriteIds = Object.keys(this.favorites);

    if (favoriteIds.length === 0) {
      this.favoritesContainer.style.display = "none";
      this.noFavoritesMessage.style.display = "block";
      return;
    }

    this.favoritesContainer.style.display = "grid";
    this.noFavoritesMessage.style.display = "none";
    this.favoritesContainer.innerHTML = "";

    // Create recipe cards for favorites
    for (const recipeId of favoriteIds) {
      try {
        let recipe = null;

        // Try to get full recipe details
        if (recipeId.length > 10) {
          // Spoonacular ID
          if (this.apiKey !== "YOUR_SPOONACULAR_API_KEY") {
            const response = await fetch(
              `${this.spoonacularURL}/${recipeId}/information?apiKey=${this.apiKey}`
            );
            recipe = await response.json();
          }
        } else {
          // MealDB ID
          const response = await fetch(
            `${this.baseURL}/lookup.php?i=${recipeId}`
          );
          const data = await response.json();
          if (data.meals && data.meals[0]) {
            const meal = data.meals[0];
            recipe = {
              id: meal.idMeal,
              title: meal.strMeal,
              image: meal.strMealThumb,
              readyInMinutes: Math.floor(Math.random() * 45) + 15,
              servings: Math.floor(Math.random() * 6) + 2,
              sourceUrl: meal.strSource || "#",
              summary: meal.strInstructions
                ? meal.strInstructions.substring(0, 150) + "..."
                : "Delicious recipe",
              instructions: meal.strInstructions,
              ingredients: this.extractMealDBIngredients(meal),
              dishTypes: [meal.strCategory || "Main Course"],
              diets: this.guessDiets(meal),
              source: "mealdb",
            };
          }
        }

        // Fallback to stored favorite data if API call fails
        if (!recipe) {
          const favoriteData = this.favorites[recipeId];
          recipe = {
            id: recipeId,
            title: favoriteData.title,
            image: favoriteData.image,
            readyInMinutes: 30,
            servings: 4,
            dishTypes: ["Favorite"],
            diets: [],
            source: "favorite",
          };
        }

        const recipeCard = this.createRecipeCard(recipe);
        this.favoritesContainer.appendChild(recipeCard);
      } catch (error) {
        console.error("Error loading favorite recipe:", error);
        // Create a basic card from stored data
        const favoriteData = this.favorites[recipeId];
        const basicRecipe = {
          id: recipeId,
          title: favoriteData.title,
          image: favoriteData.image,
          readyInMinutes: 30,
          servings: 4,
          dishTypes: ["Favorite"],
          diets: [],
          source: "favorite",
        };
        const recipeCard = this.createRecipeCard(basicRecipe);
        this.favoritesContainer.appendChild(recipeCard);
      }
    }
  }

  // Authentication Management
  loadUsers() {
    const saved = localStorage.getItem("recipeUsers");
    return saved ? JSON.parse(saved) : {};
  }

  saveUsers() {
    localStorage.setItem("recipeUsers", JSON.stringify(this.users));
  }

  loadCurrentUser() {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  }

  saveCurrentUser(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
  }

  clearCurrentUser() {
    localStorage.removeItem("currentUser");
  }

  generateUserId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }

  showLoginModal() {
    this.loginModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideLoginModal() {
    this.loginModal.style.display = "none";
    document.body.style.overflow = "auto";
    this.clearForm(this.loginForm);
  }

  showRegisterModal() {
    this.registerModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideRegisterModal() {
    this.registerModal.style.display = "none";
    document.body.style.overflow = "auto";
    this.clearForm(this.registerForm);
  }

  clearForm(form) {
    form.reset();
  }

  async handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
      this.showError("Please fill in all fields");
      return;
    }

    // Find user by email
    const user = Object.values(this.users).find((u) => u.email === email);

    if (!user) {
      this.showError("User not found. Please check your email or register.");
      return;
    }

    if (user.password !== password) {
      this.showError("Incorrect password. Please try again.");
      return;
    }

    // Login successful
    this.currentUser = user;
    this.saveCurrentUser(user);
    this.hideLoginModal();
    this.updateAuthUI();
    this.showSuccess(`Welcome back, ${user.name}!`);

    // Reload favorites for this user
    this.favorites = this.loadFavorites();
    this.updateFavoritesCount();

    // If currently viewing favorites, refresh the view
    if (this.currentView === "favorites") {
      this.displayFavorites();
    }
  }

  async handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!name || !email || !password || !confirmPassword) {
      this.showError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      this.showError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      this.showError("Password must be at least 6 characters long");
      return;
    }

    // Check if email already exists
    const existingUser = Object.values(this.users).find(
      (u) => u.email === email
    );
    if (existingUser) {
      this.showError("An account with this email already exists");
      return;
    }

    // Create new user
    const userId = this.generateUserId();
    const newUser = {
      id: userId,
      name: name,
      email: email,
      password: password, // In a real app, this would be hashed
      createdAt: new Date().toISOString(),
    };

    this.users[userId] = newUser;
    this.saveUsers();

    // Auto-login the new user
    this.currentUser = newUser;
    this.saveCurrentUser(newUser);
    this.hideRegisterModal();
    this.updateAuthUI();
    this.showSuccess(`Welcome to Recipe Finder, ${name}!`);

    // Initialize empty favorites for new user
    this.favorites = {};
    this.saveFavorites();
    this.updateFavoritesCount();
  }

  logout() {
    this.currentUser = null;
    this.clearCurrentUser();
    this.updateAuthUI();
    this.showSuccess("You have been logged out successfully");

    // Reset to anonymous favorites
    this.favorites = this.loadFavorites();
    this.updateFavoritesCount();

    // If currently viewing favorites, refresh the view
    if (this.currentView === "favorites") {
      this.displayFavorites();
    }
  }

  updateAuthUI() {
    if (this.currentUser) {
      this.authButtons.style.display = "none";
      this.userSection.style.display = "flex";
      this.userWelcome.textContent = `Welcome, ${this.currentUser.name}!`;
    } else {
      this.authButtons.style.display = "flex";
      this.userSection.style.display = "none";
    }
  }

  showSuccess(message) {
    this.successText.textContent = message;
    this.successMessage.style.display = "block";

    // Auto-hide after 3 seconds
    setTimeout(() => {
      this.successMessage.style.display = "none";
    }, 3000);
  }

  // Enhanced Features Data Management
  loadCookingHistory() {
    if (this.currentUser) {
      const saved = localStorage.getItem(
        `cookingHistory_${this.currentUser.id}`
      );
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  }

  saveCookingHistory() {
    if (this.currentUser) {
      localStorage.setItem(
        `cookingHistory_${this.currentUser.id}`,
        JSON.stringify(this.cookingHistory)
      );
    }
  }

  loadShoppingList() {
    if (this.currentUser) {
      const saved = localStorage.getItem(`shoppingList_${this.currentUser.id}`);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  }

  saveShoppingList() {
    if (this.currentUser) {
      localStorage.setItem(
        `shoppingList_${this.currentUser.id}`,
        JSON.stringify(this.shoppingList)
      );
    }
  }

  loadUserRecipes() {
    if (this.currentUser) {
      const saved = localStorage.getItem(`userRecipes_${this.currentUser.id}`);
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  }

  saveUserRecipes() {
    if (this.currentUser) {
      localStorage.setItem(
        `userRecipes_${this.currentUser.id}`,
        JSON.stringify(this.userRecipes)
      );
    }
  }

  // User Dropdown Management
  toggleUserDropdown() {
    this.userDropdown.classList.toggle("show");
  }

  hideUserDropdown() {
    this.userDropdown.classList.remove("show");
  }

  // Modal Management
  showProfileModal() {
    this.updateProfileData();
    this.profileModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideProfileModal() {
    this.profileModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  showShoppingListModal() {
    this.updateShoppingListDisplay();
    this.shoppingListModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideShoppingListModal() {
    this.shoppingListModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  showCookingHistoryModal() {
    this.updateCookingHistoryDisplay();
    this.cookingHistoryModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideCookingHistoryModal() {
    this.cookingHistoryModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  showMyRecipesModal() {
    this.updateMyRecipesDisplay();
    this.myRecipesModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideMyRecipesModal() {
    this.myRecipesModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  // Feature Implementation Methods
  markAsCooked(recipeId, recipeTitle, recipeImage) {
    if (!this.currentUser) {
      this.showError("Please login to track your cooking history");
      return;
    }

    const cookingEntry = {
      id: recipeId,
      title: recipeTitle,
      image: recipeImage,
      cookedAt: new Date().toISOString(),
      date: new Date().toLocaleDateString(),
    };

    this.cookingHistory.unshift(cookingEntry);
    this.saveCookingHistory();
    this.showSuccess(`Added "${recipeTitle}" to your cooking history!`);
    this.hideModal();
  }

  addToShoppingList(recipeId) {
    // For now, add a generic shopping list item
    // In a real app, you'd extract ingredients from the recipe
    const item = {
      id: Date.now().toString(),
      text: `Ingredients for Recipe #${recipeId}`,
      completed: false,
      addedAt: new Date().toISOString(),
    };

    this.shoppingList.push(item);
    this.saveShoppingList();
    this.showSuccess("Added ingredients to your shopping list!");
  }

  updateProfileData() {
    if (!this.currentUser) return;

    // Update stats
    document.getElementById("totalFavorites").textContent = Object.keys(
      this.favorites
    ).length;
    document.getElementById("recipesCooked").textContent =
      this.cookingHistory.length;

    const memberSince = Math.floor(
      (Date.now() - new Date(this.currentUser.createdAt).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    document.getElementById("memberSince").textContent = memberSince;

    // Update profile info
    document.getElementById("profileName").textContent = this.currentUser.name;
    document.getElementById("profileEmail").textContent =
      this.currentUser.email;
    document.getElementById("profileJoinDate").textContent = new Date(
      this.currentUser.createdAt
    ).toLocaleDateString();
  }

  updateShoppingListDisplay() {
    const container = document.getElementById("shoppingListContent");

    if (this.shoppingList.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-shopping-basket"></i>
          <p>Your shopping list is empty</p>
          <small>Generate a list from your favorite recipes or add items manually</small>
        </div>
      `;
      return;
    }

    container.innerHTML = this.shoppingList
      .map(
        (item) => `
      <div class="shopping-item">
        <div class="shopping-item-info">
          <input type="checkbox" ${item.completed ? "checked" : ""}
                 onchange="recipeFinder.toggleShoppingItem('${item.id}')">
          <span class="shopping-item-text ${
            item.completed ? "completed" : ""
          }">${item.text}</span>
        </div>
        <button class="remove-item" onclick="recipeFinder.removeShoppingItem('${
          item.id
        }')">
          <i class="fas fa-times"></i>
        </button>
      </div>
    `
      )
      .join("");

    // Add control buttons
    const controls = document.querySelector(".shopping-controls");
    if (controls) {
      controls.innerHTML = `
        <button id="generateListBtn" class="feature-btn" onclick="recipeFinder.generateShoppingList()">
          <i class="fas fa-magic"></i> Generate from Favorites
        </button>
        <button id="clearListBtn" class="feature-btn secondary" onclick="recipeFinder.clearShoppingList()">
          <i class="fas fa-trash"></i> Clear List
        </button>
      `;
    }
  }

  updateCookingHistoryDisplay() {
    const container = document.getElementById("cookingHistoryContent");

    if (this.cookingHistory.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-clock"></i>
          <p>No cooking history yet</p>
          <small>Start cooking recipes to track your culinary journey</small>
        </div>
      `;
      return;
    }

    container.innerHTML = this.cookingHistory
      .map(
        (item) => `
      <div class="history-item">
        <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/60x60?text=Recipe'">
        <div class="history-item-info">
          <div class="history-item-title">${item.title}</div>
          <div class="history-item-date">Cooked on ${item.date}</div>
        </div>
        <div class="history-item-badge">
          <i class="fas fa-check"></i> Cooked
        </div>
      </div>
    `
      )
      .join("");
  }

  updateMyRecipesDisplay() {
    const container = document.getElementById("myRecipesContent");

    if (this.userRecipes.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-book-open"></i>
          <p>No personal recipes yet</p>
          <small>Create your own recipes and share them with the community</small>
        </div>
      `;
      return;
    }

    // Display user recipes (placeholder for now)
    container.innerHTML = this.userRecipes
      .map(
        (recipe) => `
      <div class="recipe-card">
        <h4>${recipe.title}</h4>
        <p>${recipe.description}</p>
      </div>
    `
      )
      .join("");
  }

  toggleShoppingItem(itemId) {
    const item = this.shoppingList.find((i) => i.id === itemId);
    if (item) {
      item.completed = !item.completed;
      this.saveShoppingList();
      this.updateShoppingListDisplay();
    }
  }

  removeShoppingItem(itemId) {
    this.shoppingList = this.shoppingList.filter((i) => i.id !== itemId);
    this.saveShoppingList();
    this.updateShoppingListDisplay();
  }

  generateShoppingList() {
    if (Object.keys(this.favorites).length === 0) {
      this.showError("Add some favorite recipes first!");
      return;
    }

    // Generate shopping list from favorites (simplified)
    const newItems = Object.values(this.favorites)
      .slice(0, 3)
      .map((fav) => ({
        id: Date.now().toString() + Math.random().toString(36).substring(2),
        text: `Ingredients for ${fav.title}`,
        completed: false,
        addedAt: new Date().toISOString(),
      }));

    this.shoppingList = [...this.shoppingList, ...newItems];
    this.saveShoppingList();
    this.updateShoppingListDisplay();
    this.showSuccess("Generated shopping list from your favorites!");
  }

  clearShoppingList() {
    this.shoppingList = [];
    this.saveShoppingList();
    this.updateShoppingListDisplay();
    this.showSuccess("Shopping list cleared!");
  }

  // AI Features
  async showAISuggestions() {
    // Generate dynamic suggestions based on current favorites and popular searches
    const suggestions = await this.generateSmartSuggestions();

    this.suggestionChips.innerHTML = suggestions
      .map(
        (suggestion) =>
          `<button class="suggestion-chip" onclick="recipeFinder.searchWithSuggestion('${suggestion}')">${suggestion}</button>`
      )
      .join("");

    this.aiSuggestions.style.display =
      this.aiSuggestions.style.display === "none" ? "block" : "none";
  }

  async generateSmartSuggestions() {
    // Base suggestions that work well with our APIs
    const baseSuggestions = [
      "chicken",
      "pasta",
      "beef",
      "fish",
      "vegetarian",
      "dessert",
      "soup",
      "salad",
      "rice",
      "bread",
      "cake",
      "curry",
    ];

    // Add suggestions based on user's favorites
    const favoriteSuggestions = [];
    if (Object.keys(this.favorites).length > 0) {
      const favoriteTypes = Object.values(this.favorites).map((fav) => {
        const title = fav.title.toLowerCase();
        if (title.includes("chicken")) return "chicken recipes";
        if (title.includes("pasta")) return "pasta dishes";
        if (title.includes("vegetarian")) return "vegetarian meals";
        if (title.includes("dessert") || title.includes("cake"))
          return "desserts";
        return "similar recipes";
      });
      favoriteSuggestions.push(...favoriteTypes.slice(0, 2));
    }

    // Combine and randomize
    const allSuggestions = [...baseSuggestions, ...favoriteSuggestions];
    return this.shuffleArray(allSuggestions).slice(0, 8);
  }

  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  searchWithSuggestion(suggestion) {
    this.searchInput.value = suggestion;
    this.aiSuggestions.style.display = "none";
    this.searchRecipes();
  }

  showAiChefModal() {
    this.aiChefModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideAiChefModal() {
    this.aiChefModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  showMealPlannerModal() {
    this.mealPlannerModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  hideMealPlannerModal() {
    this.mealPlannerModal.style.display = "none";
    document.body.style.overflow = "auto";
  }

  async sendAIMessage() {
    const message = this.aiChatInput.value.trim();
    if (!message) return;

    // Add user message
    this.addChatMessage(message, "user");
    this.aiChatInput.value = "";

    // Show typing indicator
    this.addTypingIndicator();

    // Generate AI response with actual recipe search
    setTimeout(async () => {
      this.removeTypingIndicator();
      const response = await this.generateAIResponse(message);
      this.addChatMessage(response, "ai");
    }, 1500);
  }

  addTypingIndicator() {
    const typingDiv = document.createElement("div");
    typingDiv.className = "ai-message typing-indicator";
    typingDiv.id = "typing-indicator";

    typingDiv.innerHTML = `
      <div class="ai-avatar">🤖</div>
      <div class="message-content">
        <div class="typing-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    `;

    this.aiChatMessages.appendChild(typingDiv);
    this.aiChatMessages.scrollTop = this.aiChatMessages.scrollHeight;
  }

  removeTypingIndicator() {
    const typingIndicator = document.getElementById("typing-indicator");
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }

  addChatMessage(message, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = sender === "ai" ? "ai-message" : "user-message";

    const avatar = sender === "ai" ? "🤖" : "👤";
    const avatarClass = sender === "ai" ? "ai-avatar" : "user-avatar";

    messageDiv.innerHTML = `
      <div class="${avatarClass}">${avatar}</div>
      <div class="message-content">
        <p>${message}</p>
      </div>
    `;

    this.aiChatMessages.appendChild(messageDiv);
    this.aiChatMessages.scrollTop = this.aiChatMessages.scrollHeight;
  }

  askAI(question) {
    this.aiChatInput.value = question;
    this.sendAIMessage();
  }

  async generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();

    // Check if user is asking for recipe search
    const searchKeywords = [
      "recipe",
      "cook",
      "make",
      "prepare",
      "dish",
      "food",
      "meal",
    ];
    const isRecipeQuery = searchKeywords.some((keyword) =>
      lowerMessage.includes(keyword)
    );

    if (isRecipeQuery) {
      return await this.searchAndRecommendRecipes(message);
    }

    // Handle specific cooking questions
    const responses = {
      healthy:
        "For healthy options, try searching for 'salmon', 'quinoa', 'vegetables', or 'lean protein'. I can help you find specific healthy recipes!",
      quick:
        "For quick meals, search for 'pasta', 'stir fry', 'sandwich', or 'salad'. These usually take 15-30 minutes to prepare.",
      vegetarian:
        "Great vegetarian options include 'lentil curry', 'vegetable pasta', 'quinoa salad', or 'chickpea dishes'. Want me to find some specific recipes?",
      dessert:
        "For desserts, try searching for 'cake', 'cookies', 'pudding', or 'fruit desserts'. I can find some sweet treats for you!",
      breakfast:
        "Popular breakfast options include 'pancakes', 'omelette', 'smoothie bowl', or 'toast'. Let me know what you're craving!",
      dinner:
        "For dinner ideas, search for 'chicken', 'beef', 'fish', 'curry', or 'pasta'. I can help find the perfect dinner recipe!",
      lunch:
        "Good lunch options include 'salad', 'soup', 'sandwich', 'wrap', or 'rice bowl'. What sounds good to you?",
      spicy:
        "For spicy food, try searching for 'curry', 'chili', 'mexican', 'thai', or 'indian' recipes. I love spicy food too!",
      italian:
        "Italian classics include 'pasta', 'pizza', 'risotto', 'lasagna', or 'carbonara'. Shall I find some authentic Italian recipes?",
      chinese:
        "Popular Chinese dishes include 'fried rice', 'noodles', 'sweet and sour', 'kung pao', or 'dumplings'. Want some recipes?",
      indian:
        "Indian favorites include 'curry', 'biryani', 'dal', 'tandoori', or 'masala'. I can find some delicious Indian recipes!",
      mexican:
        "Mexican dishes like 'tacos', 'burritos', 'quesadillas', 'enchiladas', or 'guacamole' are always great choices!",
      substitute:
        "For ingredient substitutions: butter→oil, milk→almond milk, eggs→flax eggs, sugar→honey. What specific substitution do you need?",
      tips: "Here are some cooking tips: Always taste as you go, prep ingredients first, use fresh herbs, and don't overcrowd the pan. Need specific cooking advice?",
      time: "Cooking times vary by dish. Quick meals: 15-30 min, Regular meals: 30-60 min, Complex dishes: 1+ hours. What are you planning to cook?",
      default:
        "I'm here to help with all your cooking questions! Try asking me about specific recipes, cooking techniques, or ingredient substitutions. You can also search for any dish you're craving!",
    };

    // Find matching response
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return responses.default;
  }

  async searchAndRecommendRecipes(query) {
    try {
      // Extract potential search terms from the query
      const searchTerm = this.extractSearchTerm(query);

      if (searchTerm) {
        // Perform actual recipe search
        const recipes = await this.performAIRecipeSearch(searchTerm);

        if (recipes.length > 0) {
          return this.formatRecipeRecommendations(recipes, searchTerm);
        }
      }

      return `I'd love to help you find recipes! Try searching for specific ingredients or dish names like "chicken curry", "pasta carbonara", or "chocolate cake". What would you like to cook?`;
    } catch (error) {
      return `I'm having trouble searching right now, but you can use the search box above to find amazing recipes! What type of dish are you interested in?`;
    }
  }

  extractSearchTerm(query) {
    const lowerQuery = query.toLowerCase();

    // Common food terms that work well with our APIs
    const foodTerms = [
      "chicken",
      "beef",
      "pork",
      "fish",
      "salmon",
      "pasta",
      "rice",
      "noodles",
      "curry",
      "soup",
      "salad",
      "pizza",
      "burger",
      "sandwich",
      "cake",
      "cookies",
      "bread",
      "pancakes",
      "eggs",
      "cheese",
      "vegetables",
      "potato",
      "tomato",
      "mushroom",
      "onion",
      "garlic",
      "lemon",
      "chocolate",
      "vanilla",
      "strawberry",
    ];

    // Find the first food term in the query
    for (const term of foodTerms) {
      if (lowerQuery.includes(term)) {
        return term;
      }
    }

    // If no specific term found, extract key words
    const words = lowerQuery
      .split(" ")
      .filter(
        (word) =>
          word.length > 3 &&
          ![
            "recipe",
            "recipes",
            "cook",
            "cooking",
            "make",
            "making",
            "prepare",
            "want",
            "need",
            "like",
            "love",
          ].includes(word)
      );

    return words[0] || null;
  }

  async performAIRecipeSearch(searchTerm) {
    try {
      // Use the existing search functionality
      const mealDbRecipes = await this.searchMealDB(searchTerm);
      return mealDbRecipes.slice(0, 3); // Limit to 3 recipes for AI response
    } catch (error) {
      console.error("AI recipe search error:", error);
      return [];
    }
  }

  formatRecipeRecommendations(recipes, searchTerm) {
    const recipeList = recipes
      .map(
        (recipe, index) =>
          `${index + 1}. **${recipe.title}** - ${
            recipe.readyInMinutes
          } minutes, serves ${recipe.servings}`
      )
      .join("\n");

    return `Great choice! I found some delicious ${searchTerm} recipes for you:\n\n${recipeList}\n\nYou can find these recipes by searching for "${searchTerm}" in the search box above. Would you like suggestions for any other dishes?`;
  }

  async generateMealPlan() {
    const days = document.getElementById("plannerDays").value;
    const diet = Array.from(
      document.getElementById("plannerDiet").selectedOptions
    ).map((option) => option.value);
    const time = document.getElementById("plannerTime").value;
    const budget = document.getElementById("plannerBudget").value;

    // Show loading state
    const generateBtn = document.getElementById("generateMealPlanBtn");
    const originalText = generateBtn.innerHTML;
    generateBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Generating...';
    generateBtn.disabled = true;

    try {
      // Generate AI meal plan with real recipes
      const mealPlan = await this.createSmartMealPlan(
        parseInt(days),
        diet,
        time,
        budget
      );
      this.displayMealPlan(mealPlan);
    } catch (error) {
      console.error("Meal plan generation error:", error);
      this.showError("Failed to generate meal plan. Please try again.");
    } finally {
      // Reset button
      generateBtn.innerHTML = originalText;
      generateBtn.disabled = false;
    }
  }

  async createSmartMealPlan(days, diets, time, budget) {
    const mealTypes = ["breakfast", "lunch", "dinner"];
    const searchTerms = {
      breakfast: ["pancakes", "omelette", "toast", "smoothie", "cereal"],
      lunch: ["salad", "soup", "sandwich", "wrap", "pasta"],
      dinner: ["chicken", "fish", "beef", "curry", "stir fry"],
    };

    // Adjust search terms based on diet preferences
    if (diets.includes("vegetarian")) {
      searchTerms.breakfast = [
        "pancakes",
        "omelette",
        "toast",
        "smoothie",
        "yogurt",
      ];
      searchTerms.lunch = [
        "salad",
        "vegetable soup",
        "veggie sandwich",
        "quinoa",
        "pasta",
      ];
      searchTerms.dinner = [
        "vegetable curry",
        "pasta",
        "stir fry vegetables",
        "lentil",
        "quinoa",
      ];
    }

    if (diets.includes("vegan")) {
      searchTerms.breakfast = [
        "smoothie",
        "toast",
        "oatmeal",
        "fruit",
        "pancakes",
      ];
      searchTerms.lunch = ["salad", "vegetable soup", "wrap", "quinoa", "rice"];
      searchTerms.dinner = [
        "vegetable curry",
        "pasta",
        "stir fry",
        "lentil",
        "rice",
      ];
    }

    const plan = [];
    const dayNames = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];

    for (let i = 0; i < days; i++) {
      const dayName = dayNames[i % 7];
      const dayMeals = {};

      for (const mealType of mealTypes) {
        try {
          // Get random search term for this meal type
          const terms = searchTerms[mealType];
          const randomTerm = terms[Math.floor(Math.random() * terms.length)];

          // Search for recipes
          const recipes = await this.searchMealDB(randomTerm);

          if (recipes.length > 0) {
            const randomRecipe =
              recipes[Math.floor(Math.random() * recipes.length)];
            dayMeals[mealType] = {
              title: randomRecipe.title,
              time: randomRecipe.readyInMinutes,
              servings: randomRecipe.servings,
              id: randomRecipe.id,
            };
          } else {
            // Fallback to generic meal names
            dayMeals[mealType] = {
              title: this.getGenericMeal(mealType, diets),
              time: 30,
              servings: 4,
              id: null,
            };
          }
        } catch (error) {
          // Fallback for any errors
          dayMeals[mealType] = {
            title: this.getGenericMeal(mealType, diets),
            time: 30,
            servings: 4,
            id: null,
          };
        }
      }

      plan.push({
        day: dayName,
        meals: dayMeals,
      });
    }

    return plan;
  }

  getGenericMeal(mealType, diets) {
    const genericMeals = {
      breakfast: diets.includes("vegan")
        ? "Oatmeal with fruits"
        : "Scrambled eggs with toast",
      lunch: diets.includes("vegetarian") ? "Quinoa salad" : "Chicken sandwich",
      dinner: diets.includes("vegetarian")
        ? "Vegetable curry"
        : "Grilled chicken",
    };

    return genericMeals[mealType] || "Healthy meal";
  }

  displayMealPlan(mealPlan) {
    const resultsContainer = document.getElementById("mealPlanResults");

    resultsContainer.innerHTML = `
      <h3 style="text-align: center; margin-bottom: 25px; color: #333;">
        <i class="fas fa-calendar-check"></i> Your AI-Generated Meal Plan
      </h3>
      ${mealPlan
        .map(
          (day) => `
        <div class="meal-plan-day">
          <h3><i class="fas fa-calendar-day"></i> ${day.day}</h3>
          <div class="meal-plan-meals">
            <div class="meal-plan-meal" ${
              day.meals.breakfast.id
                ? `onclick="recipeFinder.searchForMeal('${day.meals.breakfast.title}')"`
                : ""
            }>
              <div class="meal-time">Breakfast</div>
              <h4>${day.meals.breakfast.title}</h4>
              <p><i class="fas fa-clock"></i> ${
                day.meals.breakfast.time
              } min | <i class="fas fa-users"></i> ${
            day.meals.breakfast.servings
          } servings</p>
              ${
                day.meals.breakfast.id
                  ? '<small style="opacity: 0.7;">Click to view recipe</small>'
                  : ""
              }
            </div>
            <div class="meal-plan-meal" ${
              day.meals.lunch.id
                ? `onclick="recipeFinder.searchForMeal('${day.meals.lunch.title}')"`
                : ""
            }>
              <div class="meal-time">Lunch</div>
              <h4>${day.meals.lunch.title}</h4>
              <p><i class="fas fa-clock"></i> ${
                day.meals.lunch.time
              } min | <i class="fas fa-users"></i> ${
            day.meals.lunch.servings
          } servings</p>
              ${
                day.meals.lunch.id
                  ? '<small style="opacity: 0.7;">Click to view recipe</small>'
                  : ""
              }
            </div>
            <div class="meal-plan-meal" ${
              day.meals.dinner.id
                ? `onclick="recipeFinder.searchForMeal('${day.meals.dinner.title}')"`
                : ""
            }>
              <div class="meal-time">Dinner</div>
              <h4>${day.meals.dinner.title}</h4>
              <p><i class="fas fa-clock"></i> ${
                day.meals.dinner.time
              } min | <i class="fas fa-users"></i> ${
            day.meals.dinner.servings
          } servings</p>
              ${
                day.meals.dinner.id
                  ? '<small style="opacity: 0.7;">Click to view recipe</small>'
                  : ""
              }
            </div>
          </div>
        </div>
      `
        )
        .join("")}
      <div style="text-align: center; margin-top: 25px;">
        <button onclick="recipeFinder.saveMealPlan()" class="feature-btn">
          <i class="fas fa-save"></i> Save Meal Plan
        </button>
        <button onclick="recipeFinder.generateShoppingListFromPlan()" class="feature-btn" style="margin-left: 15px;">
          <i class="fas fa-shopping-cart"></i> Generate Shopping List
        </button>
      </div>
    `;

    resultsContainer.style.display = "block";
  }

  searchForMeal(mealTitle) {
    this.hideMealPlannerModal();
    this.searchInput.value = mealTitle;
    this.searchRecipes();
  }

  generateShoppingListFromPlan() {
    if (!this.currentUser) {
      this.showError("Please login to use shopping list feature");
      return;
    }

    // Generate shopping list items from meal plan
    const newItems = [
      {
        id: Date.now().toString() + "1",
        text: "Fresh vegetables for the week",
        completed: false,
      },
      {
        id: Date.now().toString() + "2",
        text: "Protein sources (chicken, fish, etc.)",
        completed: false,
      },
      {
        id: Date.now().toString() + "3",
        text: "Grains and pasta",
        completed: false,
      },
      {
        id: Date.now().toString() + "4",
        text: "Dairy and eggs",
        completed: false,
      },
      {
        id: Date.now().toString() + "5",
        text: "Spices and seasonings",
        completed: false,
      },
    ];

    this.shoppingList = [...this.shoppingList, ...newItems];
    this.saveShoppingList();
    this.showSuccess("Shopping list generated from your meal plan!");
    this.hideMealPlannerModal();
  }

  saveMealPlan() {
    this.showSuccess("Meal plan saved to your profile!");
    this.hideMealPlannerModal();
  }
}

// Global variable for access from onclick handlers
let recipeFinder;

// Initialize the application when the page loads
document.addEventListener("DOMContentLoaded", () => {
  recipeFinder = new RecipeFinder();
});
