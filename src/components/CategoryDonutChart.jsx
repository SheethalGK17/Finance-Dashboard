import { chartPalette } from '../data/mockData';
import { formatCurrency } from '../utils/finance';

function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function describeArc(x, y, radius, startAngle, endAngle) {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

  return ['M', start.x, start.y, 'A', radius, radius, 0, largeArcFlag, 0, end.x, end.y].join(' ');
}

export function CategoryDonutChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.amount, 0);

  if (!data.length || total === 0) {
    return <div className="empty-chart">No expense categories to visualize yet.</div>;
  }

  let startAngle = 0;

  return (
    <div className="chart-shell">
      <div className="chart-heading">
        <div>
          <p className="label">Categorical visualization</p>
          <h3>Spending breakdown</h3>
        </div>
        <span className="pill">Expense categories</span>
      </div>

      <div className="donut-layout">
        <svg viewBox="0 0 220 220" className="donut-chart" role="img" aria-label="Expense breakdown donut chart">
          <circle cx="110" cy="110" r="70" fill="none" stroke="var(--line)" strokeWidth="26" />
          {data.map((item, index) => {
            const angle = (item.amount / total) * 360;
            const segment = describeArc(110, 110, 70, startAngle, startAngle + angle);
            const color = chartPalette[index % chartPalette.length];
            startAngle += angle;

            return (
              <path
                key={item.category}
                d={segment}
                fill="none"
                stroke={color}
                strokeWidth="26"
                strokeLinecap="round"
              />
            );
          })}
          <text x="110" y="102" textAnchor="middle" className="donut-total-label">
            Total
          </text>
          <text x="110" y="126" textAnchor="middle" className="donut-total-value">
            {formatCurrency(total)}
          </text>
        </svg>

        <div className="legend">
          {data.map((item, index) => (
            <div key={item.category} className="legend__item">
              <span
                className="legend__swatch"
                style={{ backgroundColor: chartPalette[index % chartPalette.length] }}
              />
              <div>
                <strong>{item.category}</strong>
                <p>
                  {formatCurrency(item.amount)} • {((item.amount / total) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
