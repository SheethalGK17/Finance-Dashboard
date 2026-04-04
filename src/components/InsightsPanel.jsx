import { formatCurrency } from '../utils/finance';

export function InsightsPanel({ insights }) {
  const hasMonthlyComparison = insights.monthlyData.length >= 2;
  const monthlyDirection = insights.monthlyDelta <= 0 ? 'down' : 'up';

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="label">Insights</p>
          <h2>Quick observations</h2>
        </div>
      </div>

      <div className="insight-grid">
        <article className="insight-card">
          <span className="insight-card__tag">Highest spending category</span>
          <strong>{insights.topCategory?.category ?? 'No data yet'}</strong>
          <p>
            {insights.topCategory
              ? `${formatCurrency(insights.topCategory.amount)} has gone into this category so far.`
              : 'Add expense activity to unlock this insight.'}
          </p>
        </article>

        <article className="insight-card">
          <span className="insight-card__tag">Monthly comparison</span>
          <strong>
            {hasMonthlyComparison
              ? `${monthlyDirection === 'down' ? 'Lower' : 'Higher'} than last month`
              : 'Not enough data'}
          </strong>
          <p>
            {hasMonthlyComparison
              ? `Spending is ${monthlyDirection} by ${formatCurrency(Math.abs(insights.monthlyDelta))} compared to the previous month.`
              : 'At least two months of activity are needed for comparison.'}
          </p>
        </article>

        <article className="insight-card">
          <span className="insight-card__tag">Useful observation</span>
          <strong>Average expense: {formatCurrency(insights.avgExpense || 0)}</strong>
          <p>
            Smaller recurring costs are adding up. Reviewing subscriptions,
            food, and transport can improve monthly breathing room.
          </p>
        </article>
      </div>
    </section>
  );
}
