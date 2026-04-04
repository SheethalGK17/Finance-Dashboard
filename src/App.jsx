import { useEffect, useMemo, useState } from 'react';
import { BalanceTrendChart } from './components/BalanceTrendChart';
import { CategoryDonutChart } from './components/CategoryDonutChart';
import { Header } from './components/Header';
import { InsightsPanel } from './components/InsightsPanel';
import { SummaryCards } from './components/SummaryCards';
import { TransactionFormModal } from './components/TransactionFormModal';
import { TransactionsSection } from './components/TransactionsSection';
import { mockTransactions } from './data/mockData';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  calculateSummary,
  getCategories,
  getInsights,
  groupExpensesByCategory,
  groupTransactionsByMonth,
  sortTransactions,
} from './utils/finance';

function createTransactionId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `txn-${Date.now()}`;
}

function App() {
  const [transactions, setTransactions] = useLocalStorage(
    'finance-dashboard-transactions',
    mockTransactions
  );
  const [role, setRole] = useLocalStorage('finance-dashboard-role', 'admin');
  const [theme, setTheme] = useLocalStorage('finance-dashboard-theme', 'light');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const filteredTransactions = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filtered = transactions.filter((transaction) => {
      const matchesSearch =
        !normalizedSearch ||
        transaction.description.toLowerCase().includes(normalizedSearch) ||
        transaction.category.toLowerCase().includes(normalizedSearch);
      const matchesType = typeFilter === 'all' || transaction.type === typeFilter;
      const matchesCategory =
        categoryFilter === 'all' || transaction.category === categoryFilter;

      return matchesSearch && matchesType && matchesCategory;
    });

    return sortTransactions(filtered, sortBy);
  }, [categoryFilter, searchTerm, sortBy, transactions, typeFilter]);

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const monthlyData = useMemo(() => groupTransactionsByMonth(transactions), [transactions]);
  const categoryData = useMemo(() => groupExpensesByCategory(transactions), [transactions]);
  const insights = useMemo(() => getInsights(transactions), [transactions]);
  const categories = useMemo(() => getCategories(transactions), [transactions]);

  const openCreateModal = () => {
    if (role !== 'admin') return;
    setModalMode('create');
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  const openEditModal = (transaction) => {
    setModalMode('edit');
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSaveTransaction = (transaction) => {
    if (modalMode === 'edit') {
      setTransactions((current) =>
        current.map((item) => (item.id === transaction.id ? transaction : item))
      );
    } else {
      setTransactions((current) => [
        {
          ...transaction,
          id: createTransactionId(),
        },
        ...current,
      ]);
    }

    setIsModalOpen(false);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setSortBy('date-desc');
  };

  return (
    <div className="app-shell">
      <div className="background-orb background-orb--one" />
      <div className="background-orb background-orb--two" />

      <main className="page">
        <Header
          role={role}
          setRole={setRole}
          theme={theme}
          setTheme={setTheme}
          onAddTransaction={openCreateModal}
        />

        <SummaryCards summary={summary} />

        <section className="charts-grid">
          <BalanceTrendChart data={monthlyData} />
          <CategoryDonutChart data={categoryData} />
        </section>

        <InsightsPanel insights={insights} />

        <TransactionsSection
          transactions={filteredTransactions}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
          categories={categories}
          role={role}
          onEdit={openEditModal}
          onClearFilters={handleClearFilters}
        />
      </main>

      <TransactionFormModal
        isOpen={isModalOpen}
        mode={modalMode}
        initialTransaction={editingTransaction}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTransaction}
      />
    </div>
  );
}

export default App;
