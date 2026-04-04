import { formatCurrency } from '../utils/finance';

const cardConfig = [
  {
    key: 'balance',
    label: 'Total Balance',
    accent: 'teal',
  },
  {
    key: 'income',
    label: 'Income',
    accent: 'blue',
  },
  {
    key: 'expenses',
    label: 'Expenses',
    accent: 'orange',
  },
];

export function SummaryCards({ summary }) {
  return (
    <section className="summary-grid">
      {cardConfig.map((card) => (
        <article key={card.key} className={`summary-card summary-card--${card.accent}`}>
          <p>{card.label}</p>
          <strong>{formatCurrency(summary[card.key])}</strong>
          <span>
            {card.key === 'balance'
              ? 'Net position after all tracked transactions'
              : card.key === 'income'
                ? 'Money coming in across salary and side work'
                : 'Outgoing spend across categories'}
          </span>
        </article>
      ))}
    </section>
  );
}
