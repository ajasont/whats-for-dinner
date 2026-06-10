import { useState } from 'react';
import { RECIPES } from '../data/recipes.js';
import { DAY_NAMES, formatDay } from '../lib/dates.js';

const recipeById = new Map(RECIPES.map((r) => [r.id, r]));

export default function MealCalendar({ week, weekKey, onChange }) {
  const [editingDay, setEditingDay] = useState(null);
  const [customText, setCustomText] = useState('');

  function setMeal(dayIndex, meal) {
    const meals = { ...week.meals };
    if (meal) meals[dayIndex] = meal;
    else delete meals[dayIndex];
    onChange({ ...week, meals });
    setEditingDay(null);
    setCustomText('');
  }

  return (
    <div className="panel">
      <div className="calendar">
        {DAY_NAMES.map((day, i) => {
          const meal = week.meals[i];
          const recipe = meal?.recipeId ? recipeById.get(meal.recipeId) : null;
          return (
            <div key={day} className="day-card">
              <div className="day-label">
                <strong>{day}</strong>
                <span>{formatDay(weekKey, i)}</span>
              </div>

              {meal ? (
                <div className="day-meal">
                  {recipe ? (
                    <>
                      <span className="day-meal-emoji">{recipe.emoji}</span>
                      <span className="day-meal-name">{recipe.name}</span>
                      <span className="day-meal-meta">{recipe.time} min</span>
                    </>
                  ) : (
                    <span className="day-meal-name">{meal.custom}</span>
                  )}
                  <button type="button" className="btn-remove" onClick={() => setMeal(i, null)} aria-label={`Clear ${day} meal`}>
                    ×
                  </button>
                </div>
              ) : editingDay === i ? (
                <form
                  className="day-edit"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (customText.trim()) setMeal(i, { custom: customText.trim() });
                  }}
                >
                  <select
                    value=""
                    onChange={(e) => e.target.value && setMeal(i, { recipeId: e.target.value })}
                    aria-label={`Pick recipe for ${day}`}
                  >
                    <option value="">Pick a recipe…</option>
                    {RECIPES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.emoji} {r.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="…or type your own (e.g. leftovers, takeout)"
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                  />
                  <div className="day-edit-buttons">
                    <button type="submit" className="btn-primary" disabled={!customText.trim()}>
                      Save
                    </button>
                    <button type="button" className="btn-secondary" onClick={() => setEditingDay(null)}>
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button type="button" className="day-add" onClick={() => setEditingDay(i)}>
                  + Plan dinner
                </button>
              )}
            </div>
          );
        })}
      </div>
      <p className="hint">
        Tip: the Meal Ideas tab suggests recipes based on your grocery list and can fill these days
        in for you.
      </p>
    </div>
  );
}
