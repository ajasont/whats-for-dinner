import { useRef, useState } from 'react';
import { addDays, formatWeekRange, isCurrentWeek, weekKeyFor } from './lib/dates.js';
import { exportState, getWeek, importStateFile, updateWeek, useAppState } from './lib/store.js';
import GroceryList from './components/GroceryList.jsx';
import MealIdeas from './components/MealIdeas.jsx';
import MealCalendar from './components/MealCalendar.jsx';
import MonthOverview from './components/MonthOverview.jsx';

const TABS = [
  { id: 'groceries', label: '🛒 Groceries' },
  { id: 'ideas', label: '💡 Meal Ideas' },
  { id: 'calendar', label: '📅 Week Plan' },
  { id: 'month', label: '📊 Month & Budget' },
];

export default function App() {
  const [state, setState] = useAppState();
  const [weekKey, setWeekKey] = useState(() => weekKeyFor(new Date()));
  const [tab, setTab] = useState('groceries');
  const fileInput = useRef(null);

  const week = getWeek(state, weekKey);
  const setWeek = (newWeek) => setState((s) => updateWeek(s, weekKey, () => newWeek));

  return (
    <div className="app">
      <header>
        <div className="title-row">
          <h1>🍽️ What's for Dinner?</h1>
          <div className="data-actions">
            <button type="button" className="btn-secondary" onClick={() => exportState(state)}>
              Export
            </button>
            <button type="button" className="btn-secondary" onClick={() => fileInput.current?.click()}>
              Import
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="application/json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) importStateFile(f, setState);
                e.target.value = '';
              }}
            />
          </div>
        </div>

        <div className="week-nav">
          <button type="button" onClick={() => setWeekKey(addDays(weekKey, -7))} aria-label="Previous week">
            ←
          </button>
          <div className="week-label">
            <strong>{formatWeekRange(weekKey)}</strong>
            {!isCurrentWeek(weekKey) && (
              <button type="button" className="btn-link" onClick={() => setWeekKey(weekKeyFor(new Date()))}>
                back to this week
              </button>
            )}
          </div>
          <button type="button" onClick={() => setWeekKey(addDays(weekKey, 7))} aria-label="Next week">
            →
          </button>
        </div>

        <nav className="tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? 'active' : ''}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {tab === 'groceries' && (
          <GroceryList week={week} onChange={setWeek} weeklyBudget={state.budget.weekly} />
        )}
        {tab === 'ideas' && <MealIdeas week={week} onChange={setWeek} />}
        {tab === 'calendar' && <MealCalendar week={week} weekKey={weekKey} onChange={setWeek} />}
        {tab === 'month' && (
          <MonthOverview
            state={state}
            weekKey={weekKey}
            onSelectWeek={(wk) => {
              setWeekKey(wk);
              setTab('groceries');
            }}
            onSetBudget={(weekly) => setState((s) => ({ ...s, budget: { ...s.budget, weekly } }))}
          />
        )}
      </main>

      <footer>
        Data is saved in this browser. Use Export / Import to share your plan between devices.
      </footer>
    </div>
  );
}
