export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

export function getMonthLabel(date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: '2-digit',
  }).format(new Date(date));
}

export function calculateSummary(transactions) {
  return transactions.reduce(
    (summary, transaction) => {
      if (transaction.type === 'income') {
        summary.income += transaction.amount;
      } else {
        summary.expenses += transaction.amount;
      }

      summary.balance = summary.income - summary.expenses;
      return summary;
    },
    { balance: 0, income: 0, expenses: 0 }
  );
}

export function groupTransactionsByMonth(transactions) {
  const monthMap = new Map();

  transactions
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .forEach((transaction) => {
      const key = getMonthLabel(transaction.date);
      const current = monthMap.get(key) ?? { label: key, income: 0, expenses: 0 };

      if (transaction.type === 'income') {
        current.income += transaction.amount;
      } else {
        current.expenses += transaction.amount;
      }

      current.balance = current.income - current.expenses;
      monthMap.set(key, current);
    });

  return Array.from(monthMap.values());
}

export function groupExpensesByCategory(transactions) {
  const categoryMap = new Map();

  transactions
    .filter((transaction) => transaction.type === 'expense')
    .forEach((transaction) => {
      categoryMap.set(
        transaction.category,
        (categoryMap.get(transaction.category) ?? 0) + transaction.amount
      );
    });

  return Array.from(categoryMap.entries())
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function getInsights(transactions) {
  const monthlyData = groupTransactionsByMonth(transactions);
  const categoryData = groupExpensesByCategory(transactions);
  const latestMonth = monthlyData.at(-1);
  const previousMonth = monthlyData.at(-2);
  const topCategory = categoryData[0];

  const monthlyDelta =
    latestMonth && previousMonth
      ? latestMonth.expenses - previousMonth.expenses
      : 0;

  return {
    topCategory,
    monthlyDelta,
    monthlyData,
    avgExpense:
      transactions.filter((transaction) => transaction.type === 'expense').reduce(
        (total, transaction) => total + transaction.amount,
        0
      ) /
      Math.max(
        1,
        transactions.filter((transaction) => transaction.type === 'expense').length
      ),
  };
}

export function getCategories(transactions) {
  return Array.from(new Set(transactions.map((transaction) => transaction.category))).sort();
}

export function sortTransactions(transactions, sortBy) {
  const sorted = transactions.slice();

  sorted.sort((a, b) => {
    if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'amount-desc') return b.amount - a.amount;
    if (sortBy === 'amount-asc') return a.amount - b.amount;
    if (sortBy === 'category') return a.category.localeCompare(b.category);
    return 0;
  });

  return sorted;
}
