import { RECIPES } from '../data/recipes.js';

// Alternate names the matcher should treat as the same ingredient.
const ALIASES = {
  spaghetti: ['pasta', 'noodles', 'linguine'],
  pasta: ['spaghetti', 'penne', 'noodles', 'macaroni', 'rotini', 'linguine'],
  'ramen noodles': ['ramen', 'instant noodles'],
  'canned tomatoes': ['crushed tomatoes', 'diced tomatoes', 'tomato can'],
  'tomato sauce': ['marinara', 'pasta sauce'],
  tomatoes: ['tomato', 'cherry tomatoes', 'roma tomatoes'],
  'bell pepper': ['bell peppers', 'peppers', 'red pepper', 'green pepper'],
  onion: ['onions', 'yellow onion', 'red onion', 'white onion'],
  potatoes: ['potato', 'russet potatoes', 'yukon potatoes'],
  'sweet potatoes': ['sweet potato', 'yams'],
  'chicken breast': ['chicken breasts', 'chicken'],
  'chicken thighs': ['chicken thigh', 'chicken'],
  'ground beef': ['beef mince', 'hamburger meat', 'minced beef'],
  'ground turkey': ['turkey mince', 'minced turkey'],
  'cheddar cheese': ['cheddar', 'shredded cheese', 'cheese'],
  mozzarella: ['mozzarella cheese', 'cheese'],
  parmesan: ['parmesan cheese', 'parmigiano'],
  feta: ['feta cheese'],
  lettuce: ['romaine', 'salad greens', 'mixed greens'],
  spinach: ['baby spinach'],
  'green onions': ['scallions', 'spring onions', 'green onion'],
  cilantro: ['coriander'],
  lime: ['limes'],
  lemon: ['lemons'],
  carrots: ['carrot', 'baby carrots'],
  eggs: ['egg', 'dozen eggs'],
  'chicken broth': ['chicken stock', 'broth', 'stock', 'vegetable broth'],
  'black beans': ['beans'],
  chickpeas: ['garbanzo beans', 'chick peas'],
  'white fish': ['cod', 'tilapia', 'halibut', 'fish'],
  salmon: ['salmon fillet', 'salmon filet'],
  shrimp: ['prawns'],
  steak: ['ribeye', 'sirloin', 'ny strip'],
  'pork chops': ['pork chop', 'pork'],
  bacon: ['turkey bacon'],
  sausage: ['italian sausage', 'sausages', 'bratwurst'],
  tortillas: ['tortilla', 'flour tortillas', 'corn tortillas', 'wraps'],
  'hamburger buns': ['burger buns', 'buns'],
  'pita bread': ['pita', 'pitas', 'flatbread'],
  bread: ['sandwich bread', 'sourdough', 'loaf'],
  rice: ['white rice', 'brown rice', 'jasmine rice', 'basmati rice', 'arborio rice'],
  'frozen peas': ['peas'],
  'frozen vegetables': ['frozen veggies', 'mixed vegetables'],
  corn: ['frozen corn', 'canned corn'],
  'coconut milk': ['coconut cream'],
  'curry paste': ['red curry paste', 'green curry paste', 'curry powder'],
  'soy sauce': ['tamari'],
  'peanut butter': ['pb'],
  mayonnaise: ['mayo'],
  'sour cream': ['crema'],
  'heavy cream': ['whipping cream', 'cream'],
  'greek yogurt': ['yogurt'],
  butter: ['unsalted butter', 'salted butter'],
  tuna: ['canned tuna', 'tuna can'],
  'bread crumbs': ['breadcrumbs', 'panko'],
  'taco seasoning': ['taco spice'],
  avocado: ['avocados'],
  mushrooms: ['mushroom', 'cremini', 'button mushrooms', 'portobello'],
  zucchini: ['courgette'],
  cabbage: ['coleslaw mix', 'slaw mix'],
  cucumber: ['cucumbers'],
  garlic: ['garlic cloves', 'minced garlic'],
  ginger: ['fresh ginger'],
  honey: [],
  'tortilla chips': ['chips', 'corn chips'],
  quinoa: [],
  lentils: ['red lentils', 'green lentils'],
  celery: [],
  broccoli: ['broccoli florets'],
};

function normalize(s) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// True if grocery item `itemName` satisfies recipe ingredient `ingredient`.
export function itemMatchesIngredient(itemName, ingredient) {
  const item = normalize(itemName);
  if (!item) return false;
  const candidates = [ingredient, ...(ALIASES[ingredient] || [])].map(normalize);
  return candidates.some((c) => item === c || item.includes(c) || c.includes(item));
}

// Scores every recipe against the grocery items for a week.
// Returns [{ recipe, have: [...], missing: [...], score }] sorted best-first.
export function scoreRecipes(items) {
  const names = items.map((i) => i.name);
  return RECIPES.map((recipe) => {
    const have = [];
    const missing = [];
    for (const ing of recipe.ingredients) {
      if (names.some((n) => itemMatchesIngredient(n, ing))) have.push(ing);
      else missing.push(ing);
    }
    return { recipe, have, missing, score: have.length / recipe.ingredients.length };
  }).sort((a, b) => b.score - a.score || a.missing.length - b.missing.length);
}
