import { useMemo, useState } from 'react';
import { CATALOG, CATEGORIES, lookupCatalog } from '../data/catalog.js';
import { newId, weekPlannedTotal, weekSpentTotal } from '../lib/store.js';
import BudgetBar, { money } from './BudgetBar.jsx';

export default function GroceryList({ week, onChange, weeklyBudget }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Other');

  const suggestions = useMemo(() => {
    const q = name.trim().toLowerCase();
    if (q.length < 2) return [];
    const inList = new Set(week.items.map((i) => i.name.toLowerCase()));
    return CATALOG.filter(
      (c) => c.name.toLowerCase().includes(q) && !inList.has(c.name.toLowerCase())
    ).slice(0, 5);
  }, [name, week.items]);

  function addItem(itemName, itemPrice, itemCategory) {
    const trimmed = itemName.trim();
    if (!trimmed) return;
    const catalogHit = lookupCatalog(trimmed);
    onChange({
      ...week,
      items: [
        ...week.items,
        {
          id: newId(),
          name: trimmed,
          price: itemPrice ?? catalogHit?.price ?? 0,
          category: itemCategory ?? catalogHit?.category ?? category,
          qty: 1,
          purchased: false,
        },
      ],
    });
    setName('');
    setPrice('');
    setCategory('Other');
  }

  function updateItem(id, patch) {
    onChange({
      ...week,
      items: week.items.map((i) => (i.id === id ? { ...i, ...patch } : i)),
    });
  }

  function removeItem(id) {
    onChange({ ...week, items: week.items.filter((i) => i.id !== id) });
  }

  const planned = weekPlannedTotal(week);
  const spent = weekSpentTotal(week);
  const remaining = weeklyBudget - planned;

  const grouped = CATEGORIES.map((cat) => ({
    category: cat,
    items: week.items.filter((i) => i.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="panel">
      <div className="budget-summary">
        <BudgetBar label="Planned" amount={planned} budget={weeklyBudget} accent="fill-planned" />
        <BudgetBar label="Spent (checked off)" amount={spent} budget={weeklyBudget} accent="fill-spent" />
        <p className={`remaining ${remaining < 0 ? 'over-budget' : ''}`}>
          {remaining >= 0
            ? `${money(remaining)} left to plan this week`
            : `${money(-remaining)} over budget — consider trimming the list`}
        </p>
      </div>

      <form
        className="add-item-form"
        onSubmit={(e) => {
          e.preventDefault();
          addItem(name, price === '' ? undefined : parseFloat(price) || 0);
        }}
      >
        <div className="add-item-name">
          <input
            type="text"
            placeholder="Add an item (e.g. chicken breast)…"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Item name"
          />
          {suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((s) => (
                <li key={s.name}>
                  <button type="button" onClick={() => addItem(s.name, s.price, s.category)}>
                    <span>{s.name}</span>
                    <span className="suggestion-meta">
                      {s.category} · {money(s.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <input
          type="number"
          min="0"
          step="0.01"
          placeholder="$ est."
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          aria-label="Estimated price"
          className="price-input"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button type="submit" className="btn-primary">
          Add
        </button>
      </form>

      {week.items.length === 0 ? (
        <p className="empty-note">
          Your list is empty. Add ingredients you want to buy this week, then check the Meal Ideas
          tab to see what you can make with them.
        </p>
      ) : (
        grouped.map((group) => (
          <div key={group.category} className="category-group">
            <h3>
              {group.category}
              <span className="category-total">
                {money(group.items.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0))}
              </span>
            </h3>
            <ul className="item-list">
              {group.items.map((item) => (
                <li key={item.id} className={item.purchased ? 'purchased' : ''}>
                  <label className="item-check">
                    <input
                      type="checkbox"
                      checked={item.purchased}
                      onChange={(e) => updateItem(item.id, { purchased: e.target.checked })}
                    />
                    <span className="item-name">{item.name}</span>
                  </label>
                  <div className="item-controls">
                    <div className="qty-control">
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, { qty: Math.max(1, (item.qty || 1) - 1) })}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.qty || 1}</span>
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, { qty: (item.qty || 1) + 1 })}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.price === 0 ? '' : item.price}
                      placeholder="0.00"
                      onChange={(e) => updateItem(item.id, { price: parseFloat(e.target.value) || 0 })}
                      className="price-input"
                      aria-label={`Price of ${item.name}`}
                    />
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      ×
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}
