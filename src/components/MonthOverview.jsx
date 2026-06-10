import { getWeek, weekPlannedTotal, weekSpentTotal } from '../lib/store.js';
import { formatWeekRange, isCurrentWeek, monthLabel, weeksOfMonth } from '../lib/dates.js';
import BudgetBar, { money } from './BudgetBar.jsx';

export default function MonthOverview({ state, weekKey, onSelectWeek, onSetBudget }) {
  const weeks = weeksOfMonth(weekKey);
  const weekly = state.budget.weekly;
  const monthBudget = weekly * weeks.length;

  const rows = weeks.map((wk) => {
    const week = getWeek(state, wk);
    return {
      wk,
      planned: weekPlannedTotal(week),
      spent: weekSpentTotal(week),
      itemCount: week.items.length,
      mealCount: Object.keys(week.meals).length,
    };
  });

  const totalPlanned = rows.reduce((s, r) => s + r.planned, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);

  return (
    <div className="panel">
      <h2 className="month-title">{monthLabel(weekKey)}</h2>

      <div className="budget-setting">
        <label htmlFor="weekly-budget">Weekly grocery budget</label>
        <div className="budget-input-wrap">
          <span>$</span>
          <input
            id="weekly-budget"
            type="number"
            min="0"
            step="5"
            value={weekly}
            onChange={(e) => onSetBudget(parseFloat(e.target.value) || 0)}
          />
          <span className="budget-month-note">≈ {money(monthBudget)} / month ({weeks.length} weeks)</span>
        </div>
      </div>

      <div className="budget-summary">
        <BudgetBar label="Month planned" amount={totalPlanned} budget={monthBudget} accent="fill-planned" />
        <BudgetBar label="Month spent" amount={totalSpent} budget={monthBudget} accent="fill-spent" />
      </div>

      <table className="month-table">
        <thead>
          <tr>
            <th>Week</th>
            <th>Items</th>
            <th>Meals</th>
            <th>Planned</th>
            <th>Spent</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.wk} className={r.wk === weekKey ? 'current-row' : ''}>
              <td>
                {formatWeekRange(r.wk)}
                {isCurrentWeek(r.wk) && <span className="now-badge">now</span>}
              </td>
              <td>{r.itemCount}</td>
              <td>{r.mealCount}/7</td>
              <td className={r.planned > weekly ? 'over-budget' : ''}>{money(r.planned)}</td>
              <td>{money(r.spent)}</td>
              <td>
                <button type="button" className="btn-secondary" onClick={() => onSelectWeek(r.wk)}>
                  Open
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
