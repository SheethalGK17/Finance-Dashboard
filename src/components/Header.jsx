import { roles } from '../data/mockData';

export function Header({ role, setRole, theme, setTheme, onAddTransaction }) {
  const selectedRole = roles.find((item) => item.value === role);
  const canManageTransactions = role === 'admin';

  return (
    <header className="hero">
      <div className="hero__copy">
        <span className="eyebrow">Finance Dashboard UI</span>
        <h1>Track cash flow with clarity, not clutter.</h1>
        <p>
          A polished frontend dashboard with smart insights, responsive charts,
          transaction management, and role-based interactions built for the
          internship assignment.
        </p>
        <div className="hero__actions">
          <button
            className="button button--primary"
            onClick={onAddTransaction}
            disabled={!canManageTransactions}
            title={
              canManageTransactions
                ? 'Create a new transaction'
                : 'Switch to Admin to add transactions'
            }
          >
            Add Transaction
          </button>
          <button
            className="button button--ghost"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          >
            {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          </button>
        </div>
      </div>

      <div className="hero__panel">
        <div className="hero__panel-top">
          <div>
            <p className="label">Current role</p>
            <strong>{selectedRole?.label}</strong>
          </div>
          <select
            className="select"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            aria-label="Select role"
          >
            {roles.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
        <p className="muted">{selectedRole?.description}</p>
        <div className="role-note">
          {role === 'viewer'
            ? 'Viewer mode keeps the dashboard read-only for showcase clarity.'
            : 'Admin mode unlocks transaction creation and inline editing actions.'}
        </div>
      </div>
    </header>
  );
}
