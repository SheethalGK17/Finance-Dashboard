import { formatCurrency, formatDate } from '../utils/finance';

export function TransactionsSection({
  transactions,
  searchTerm,
  setSearchTerm,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy,
  categories,
  role,
  onEdit,
  onClearFilters,
}) {
  const hasFilters = searchTerm || typeFilter !== 'all' || categoryFilter !== 'all';

  return (
    <section className="panel">
      <div className="section-heading section-heading--responsive">
        <div>
          <p className="label">Transactions</p>
          <h2>Recent activity</h2>
        </div>
        <div className="filter-row">
          <input
            className="search"
            type="search"
            placeholder="Search description or category"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            aria-label="Search transactions"
          />

          <select className="select" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            className="select"
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select className="select" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option value="date-desc">Newest</option>
            <option value="date-asc">Oldest</option>
            <option value="amount-desc">Highest amount</option>
            <option value="amount-asc">Lowest amount</option>
            <option value="category">Category A-Z</option>
          </select>
        </div>
      </div>

      {transactions.length ? (
        <div className="table-shell">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td>{formatDate(transaction.date)}</td>
                  <td>{transaction.description}</td>
                  <td>{transaction.category}</td>
                  <td>
                    <span className={`type-badge type-badge--${transaction.type}`}>
                      {transaction.type}
                    </span>
                  </td>
                  <td className={transaction.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </td>
                  <td>
                    {role === 'admin' ? (
                      <button
                        className="button button--ghost button--small"
                        onClick={() => onEdit(transaction)}
                      >
                        Edit
                      </button>
                    ) : (
                      <span className="muted">Read only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <h3>No transactions match the current view.</h3>
          <p>
            {hasFilters
              ? 'Try clearing filters or adjusting your search.'
              : 'Add a transaction to start building your dashboard history.'}
          </p>
          {hasFilters ? (
            <button className="button button--primary" onClick={onClearFilters}>
              Clear filters
            </button>
          ) : null}
        </div>
      )}
    </section>
  );
}
