import { formatCurrency } from '../utils/finance';

export function BalanceTrendChart({ data }) {
  if (!data.length) {
    return <div className="empty-chart">No monthly trend available yet.</div>;
  }

  const width = 520;
  const height = 240;
  const padding = 26;
  const values = data.map((item) => item.balance);
  const minValue = Math.min(...values, 0);
  const maxValue = Math.max(...values, 0);
  const range = maxValue - minValue || 1;

  const points = data.map((item, index) => {
    const x =
      padding + (index * (width - padding * 2)) / Math.max(1, data.length - 1);
    const y = height - padding - ((item.balance - minValue) / range) * (height - padding * 2);
    return { ...item, x, y };
  });

  const path = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');

  const areaPath = `${path} L ${points.at(-1).x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <div className="chart-shell">
      <div className="chart-heading">
        <div>
          <p className="label">Time-based visualization</p>
          <h3>Balance trend</h3>
        </div>
        <span className="pill">Monthly view</span>
      </div>

      <svg
        className="line-chart"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Monthly balance trend chart"
      >
        <defs>
          <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(11, 143, 135, 0.35)" />
            <stop offset="100%" stopColor="rgba(11, 143, 135, 0.02)" />
          </linearGradient>
        </defs>

        <path d={areaPath} fill="url(#trendFill)" />
        <path d={path} fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />

        {points.map((point) => (
          <g key={point.label}>
            <circle cx={point.x} cy={point.y} r="5" fill="var(--surface)" stroke="var(--accent)" strokeWidth="3" />
            <text x={point.x} y={height - 6} textAnchor="middle" className="chart-axis">
              {point.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="chart-footer">
        <span>Latest net balance: {formatCurrency(data.at(-1).balance)}</span>
        <span>Highest month: {formatCurrency(Math.max(...values))}</span>
      </div>
    </div>
  );
}
