// Common grocery items with typical price estimates (USD).
// Used for quick-add suggestions and for pricing missing recipe ingredients.

export const CATEGORIES = [
  'Produce',
  'Meat & Seafood',
  'Dairy & Eggs',
  'Bakery',
  'Pantry',
  'Frozen',
  'Beverages',
  'Snacks',
  'Household',
  'Other',
];

export const CATALOG = [
  // Produce
  { name: 'Onion', category: 'Produce', price: 0.9 },
  { name: 'Garlic', category: 'Produce', price: 0.7 },
  { name: 'Tomatoes', category: 'Produce', price: 2.5 },
  { name: 'Bell pepper', category: 'Produce', price: 1.5 },
  { name: 'Carrots', category: 'Produce', price: 1.5 },
  { name: 'Celery', category: 'Produce', price: 2.0 },
  { name: 'Potatoes', category: 'Produce', price: 4.0 },
  { name: 'Sweet potatoes', category: 'Produce', price: 3.0 },
  { name: 'Broccoli', category: 'Produce', price: 2.5 },
  { name: 'Spinach', category: 'Produce', price: 3.0 },
  { name: 'Lettuce', category: 'Produce', price: 2.5 },
  { name: 'Cucumber', category: 'Produce', price: 1.0 },
  { name: 'Zucchini', category: 'Produce', price: 1.5 },
  { name: 'Mushrooms', category: 'Produce', price: 3.0 },
  { name: 'Avocado', category: 'Produce', price: 1.5 },
  { name: 'Lemon', category: 'Produce', price: 0.8 },
  { name: 'Lime', category: 'Produce', price: 0.5 },
  { name: 'Bananas', category: 'Produce', price: 1.8 },
  { name: 'Apples', category: 'Produce', price: 4.0 },
  { name: 'Cilantro', category: 'Produce', price: 1.0 },
  { name: 'Green onions', category: 'Produce', price: 1.2 },
  { name: 'Ginger', category: 'Produce', price: 1.0 },
  { name: 'Cabbage', category: 'Produce', price: 2.0 },
  { name: 'Corn', category: 'Produce', price: 1.5 },

  // Meat & Seafood
  { name: 'Chicken breast', category: 'Meat & Seafood', price: 8.0 },
  { name: 'Chicken thighs', category: 'Meat & Seafood', price: 6.5 },
  { name: 'Ground beef', category: 'Meat & Seafood', price: 7.0 },
  { name: 'Ground turkey', category: 'Meat & Seafood', price: 6.0 },
  { name: 'Steak', category: 'Meat & Seafood', price: 12.0 },
  { name: 'Pork chops', category: 'Meat & Seafood', price: 7.5 },
  { name: 'Bacon', category: 'Meat & Seafood', price: 6.5 },
  { name: 'Sausage', category: 'Meat & Seafood', price: 5.5 },
  { name: 'Salmon', category: 'Meat & Seafood', price: 11.0 },
  { name: 'Shrimp', category: 'Meat & Seafood', price: 10.0 },
  { name: 'White fish', category: 'Meat & Seafood', price: 9.0 },

  // Dairy & Eggs
  { name: 'Eggs', category: 'Dairy & Eggs', price: 4.0 },
  { name: 'Milk', category: 'Dairy & Eggs', price: 3.5 },
  { name: 'Butter', category: 'Dairy & Eggs', price: 4.5 },
  { name: 'Cheddar cheese', category: 'Dairy & Eggs', price: 4.5 },
  { name: 'Mozzarella', category: 'Dairy & Eggs', price: 4.0 },
  { name: 'Parmesan', category: 'Dairy & Eggs', price: 5.0 },
  { name: 'Cream cheese', category: 'Dairy & Eggs', price: 3.0 },
  { name: 'Sour cream', category: 'Dairy & Eggs', price: 2.5 },
  { name: 'Greek yogurt', category: 'Dairy & Eggs', price: 4.5 },
  { name: 'Heavy cream', category: 'Dairy & Eggs', price: 4.0 },
  { name: 'Feta', category: 'Dairy & Eggs', price: 4.5 },

  // Bakery
  { name: 'Bread', category: 'Bakery', price: 3.0 },
  { name: 'Tortillas', category: 'Bakery', price: 3.0 },
  { name: 'Hamburger buns', category: 'Bakery', price: 2.5 },
  { name: 'Pita bread', category: 'Bakery', price: 3.0 },
  { name: 'Baguette', category: 'Bakery', price: 2.5 },

  // Pantry
  { name: 'Rice', category: 'Pantry', price: 3.5 },
  { name: 'Pasta', category: 'Pantry', price: 1.5 },
  { name: 'Spaghetti', category: 'Pantry', price: 1.5 },
  { name: 'Quinoa', category: 'Pantry', price: 5.0 },
  { name: 'Black beans', category: 'Pantry', price: 1.2 },
  { name: 'Chickpeas', category: 'Pantry', price: 1.2 },
  { name: 'Lentils', category: 'Pantry', price: 2.0 },
  { name: 'Canned tomatoes', category: 'Pantry', price: 1.5 },
  { name: 'Tomato sauce', category: 'Pantry', price: 2.0 },
  { name: 'Chicken broth', category: 'Pantry', price: 2.5 },
  { name: 'Olive oil', category: 'Pantry', price: 8.0 },
  { name: 'Soy sauce', category: 'Pantry', price: 3.0 },
  { name: 'Salsa', category: 'Pantry', price: 3.0 },
  { name: 'Peanut butter', category: 'Pantry', price: 3.5 },
  { name: 'Flour', category: 'Pantry', price: 3.0 },
  { name: 'Sugar', category: 'Pantry', price: 3.0 },
  { name: 'Oats', category: 'Pantry', price: 4.0 },
  { name: 'Cereal', category: 'Pantry', price: 4.5 },
  { name: 'Taco seasoning', category: 'Pantry', price: 1.0 },
  { name: 'Curry paste', category: 'Pantry', price: 3.5 },
  { name: 'Coconut milk', category: 'Pantry', price: 2.5 },
  { name: 'Tuna', category: 'Pantry', price: 1.5 },
  { name: 'Mayonnaise', category: 'Pantry', price: 4.0 },
  { name: 'Ramen noodles', category: 'Pantry', price: 0.5 },
  { name: 'Bread crumbs', category: 'Pantry', price: 2.0 },
  { name: 'Honey', category: 'Pantry', price: 5.0 },
  { name: 'Tortilla chips', category: 'Snacks', price: 3.5 },

  // Frozen
  { name: 'Frozen peas', category: 'Frozen', price: 2.0 },
  { name: 'Frozen vegetables', category: 'Frozen', price: 2.5 },
  { name: 'Frozen pizza', category: 'Frozen', price: 5.5 },
  { name: 'Ice cream', category: 'Frozen', price: 5.0 },

  // Beverages
  { name: 'Coffee', category: 'Beverages', price: 9.0 },
  { name: 'Orange juice', category: 'Beverages', price: 4.0 },
  { name: 'Sparkling water', category: 'Beverages', price: 5.0 },

  // Household
  { name: 'Paper towels', category: 'Household', price: 6.0 },
  { name: 'Dish soap', category: 'Household', price: 3.5 },
  { name: 'Trash bags', category: 'Household', price: 7.0 },
];

const catalogByName = new Map(CATALOG.map((c) => [c.name.toLowerCase(), c]));

export function lookupCatalog(name) {
  return catalogByName.get(name.toLowerCase()) || null;
}
