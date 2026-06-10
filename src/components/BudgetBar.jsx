export function money(n) {
  return `$${n.toFixed(2)}`;
}

export default function BudgetBar({ label, amount, budget, accent }) {
  const pct = budget > 0 ? Math.min((amount / budget) * 100, 100) : 0;
  const over = budget > 0 && amount > budget;
  return (
    <div className="budget-bar">
      <div className="budget-bar-header">
        <span>{label}</span>
        <span className={over ? 'over-budget' : ''}>
          {money(amount)} / {money(budget)}
          {over && ` (${money(amount - budget)} over)`}
        </span>
      </div>
      <div className="budget-track">
        <div
          className={`budget-fill ${over ? 'fill-over' : accent || ''}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
