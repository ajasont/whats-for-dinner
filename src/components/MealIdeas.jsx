import { useMemo, useState } from 'react';
import { ALL_TAGS } from '../data/recipes.js';
import { scoreRecipes } from '../lib/matching.js';
import { lookupCatalog } from '../data/catalog.js';
import { newId } from '../lib/store.js';
import { DAY_NAMES } from '../lib/dates.js';
import { money } from './BudgetBar.jsx';

export default function MealIdeas({ week, onChange }) {
  const [tagFilter, setTagFilter] = useState('');
  const [readyOnly, setReadyOnly] = useState(false);

  const scored = useMemo(() => scoreRecipes(week.items), [week.items]);

  const filtered = scored.filter(({ recipe, missing }) => {
    if (tagFilter && !recipe.tags.includes(tagFilter)) return false;
    if (readyOnly && missing.length > 0) return false;
    return true;
  });

  function addMissing(missing) {
    const newItems = missing.map((ing) => {
      const hit = lookupCatalog(ing);
      return {
        id: newId(),
        name: hit?.name || ing,
        price: hit?.price || 0,
        category: hit?.category || 'Other',
        qty: 1,
        purchased: false,
      };
    });
    onChange({ ...week, items: [...week.items, ...newItems] });
  }

  function planMeal(recipeId, dayIndex) {
    onChange({ ...week, meals: { ...week.meals, [dayIndex]: { recipeId } } });
  }

  const plannedRecipeIds = new Set(
    Object.values(week.meals).map((m) => m.recipeId).filter(Boolean)
  );

  return (
    <div className="panel">
      {week.items.length === 0 && (
        <p className="empty-note">
          Add some ingredients to your grocery list first — meal ideas are ranked by how many
          ingredients you already have on your list.
        </p>
      )}

      <div className="filters">
        <select value={tagFilter} onChange={(e) => setTagFilter(e.target.value)} aria-label="Filter by tag">
          <option value="">All styles</option>
          {ALL_TAGS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <label className="checkbox-filter">
          <input type="checkbox" checked={readyOnly} onChange={(e) => setReadyOnly(e.target.checked)} />
          Only meals I have everything for
        </label>
      </div>

      <div className="recipe-grid">
        {filtered.map(({ recipe, have, missing, score }) => {
          const missingCost = missing.reduce((s, ing) => s + (lookupCatalog(ing)?.price || 0), 0);
          return (
            <div key={recipe.id} className={`recipe-card ${plannedRecipeIds.has(recipe.id) ? 'planned' : ''}`}>
              <div className="recipe-header">
                <span className="recipe-emoji">{recipe.emoji}</span>
                <div>
                  <h3>{recipe.name}</h3>
                  <p className="recipe-meta">
                    {recipe.time} min · serves {recipe.servings} · {recipe.tags.join(', ')}
                  </p>
                </div>
                <span className={`match-badge ${score === 1 ? 'match-full' : score >= 0.5 ? 'match-good' : ''}`}>
                  {Math.round(score * 100)}%
                </span>
              </div>

              <div className="ingredient-tags">
                {have.map((ing) => (
                  <span key={ing} className="ing have" title="On your list">
                    ✓ {ing}
                  </span>
                ))}
                {missing.map((ing) => (
                  <span key={ing} className="ing missing" title="Not on your list">
                    {ing}
                  </span>
                ))}
              </div>

              <div className="recipe-actions">
                {missing.length > 0 ? (
                  <button type="button" className="btn-secondary" onClick={() => addMissing(missing)}>
                    Add {missing.length} missing (~{money(missingCost)})
                  </button>
                ) : (
                  <span className="ready-note">✓ Ready to cook</span>
                )}
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value !== '') planMeal(recipe.id, Number(e.target.value));
                  }}
                  aria-label={`Plan ${recipe.name} for a day`}
                >
                  <option value="">Plan for…</option>
                  {DAY_NAMES.map((d, i) => (
                    <option key={d} value={i}>
                      {d}
                      {week.meals[i] ? ' (replaces current)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="empty-note">No recipes match those filters — try clearing them.</p>
        )}
      </div>
    </div>
  );
}
