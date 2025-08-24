# Recipe Finder Application

A modern, responsive web application for discovering delicious recipes from around the world. Built with HTML, CSS, and JavaScript, featuring API integration for real-time recipe data.

## Features

- 🔍 **Smart Search**: Search for recipes by ingredients, dish names, or keywords
- 🥗 **Diet Filters**: Filter by dietary preferences (vegetarian, vegan, gluten-free, keto, paleo)
- 🌍 **Cuisine Types**: Explore recipes from different cuisines (Italian, Mexican, Chinese, Indian, etc.)
- ❤️ **Favorites System**: Save your favorite recipes and view them in a dedicated section
- 🔐 **User Authentication**: Register and login to sync favorites across devices
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Fast Loading**: Optimized performance with loading indicators
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations
- 📖 **Detailed Recipes**: View ingredients, instructions, cooking time, and servings
- 🔗 **External Links**: Access original recipe sources
- 💾 **Local Storage**: Your favorites and account data are saved locally and persist between sessions
- 👤 **User Profiles**: Personalized experience with user-specific favorites

## APIs Used

### Primary API: TheMealDB (Free)

- **URL**: https://www.themealdb.com/api/json/v1/1
- **Cost**: Completely free
- **Features**:
  - Search recipes by name
  - Random recipe suggestions
  - Detailed recipe information including ingredients and instructions
  - No API key required

### Secondary API: Spoonacular (Optional)

- **URL**: https://api.spoonacular.com/recipes
- **Cost**: Free tier available (150 requests/day)
- **Features**:
  - Advanced search with diet and cuisine filters
  - Nutritional information
  - More comprehensive recipe database
  - Requires API key

## Setup Instructions

### Quick Start (Using Free API)

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start searching for recipes immediately!

The application works out of the box with TheMealDB's free API.

### Enhanced Setup (With Spoonacular API)

1. Sign up for a free account at [Spoonacular API](https://spoonacular.com/food-api)
2. Get your free API key (150 requests/day)
3. Open `script.js` and replace `YOUR_SPOONACULAR_API_KEY` with your actual API key:
   ```javascript
   this.apiKey = "your_actual_api_key_here";
   ```
4. Save the file and refresh your browser

### Local Development Server (Optional)

For the best experience, serve the files through a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## File Structure

```
Recipe_finder/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # JavaScript functionality and API integration
└── README.md           # This file
```

## How It Works

1. **Register/Login**: Create an account or login to sync your favorites across devices
2. **Search**: Enter ingredients or recipe names in the search box
3. **Filter**: Use dropdown menus to filter by diet type or cuisine
4. **Browse**: Click on any recipe card to view detailed information
5. **Favorite**: Click the heart icon on any recipe to add it to your favorites
6. **View Favorites**: Use the "Favorites" button in the header or toggle between "All Recipes" and "Favorites" views
7. **Explore**: Use the modal to see ingredients, instructions, and cooking details
8. **Sync**: Your favorites are automatically saved to your account and available on any device

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## API Rate Limits

- **TheMealDB**: No rate limits (free forever)
- **Spoonacular**: 150 requests/day (free tier)

## Troubleshooting

### No recipes found

- Try different search terms
- Check your internet connection
- Ensure API key is correctly set (for Spoonacular)

### Images not loading

- Some recipe images may not be available
- Placeholder images will be shown automatically

### API errors

- Check browser console for detailed error messages
- Verify API key is valid (for Spoonacular)
- Check if you've exceeded rate limits

### Authentication issues

- Ensure you're using a valid email format
- Password must be at least 6 characters long
- If you forgot your password, you'll need to register a new account (local storage only)
- Clear browser data if you encounter persistent login issues

## Customization

### Adding More APIs

You can easily add more recipe APIs by:

1. Creating new search methods in the `RecipeFinder` class
2. Normalizing the response data format
3. Adding the new source to the search flow

### Styling

Modify `style.css` to customize:

- Color scheme (change gradient colors)
- Fonts (update Google Fonts import)
- Layout (adjust grid columns, spacing)
- Animations (modify transitions and keyframes)

## Future Enhancements

- 🛒 Shopping list generation
- ⭐ Recipe ratings and reviews
- 👨‍🍳 User recipe submissions
- 📊 Nutritional information display
- 🔄 Recipe recommendations based on favorites
- 📱 Progressive Web App (PWA) features
- 🔄 Sync favorites across devices
- 🏷️ Custom recipe tags and categories

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to fork this project and submit pull requests for any improvements!
