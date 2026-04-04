import { useEffect, useState } from 'react';

const emptyForm = {
  date: '',
  description: '',
  category: '',
  amount: '',
  type: 'expense',
};

export function TransactionFormModal({
  isOpen,
  mode,
  initialTransaction,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (!isOpen) return;

    if (initialTransaction) {
      setForm({
        ...initialTransaction,
        amount: String(initialTransaction.amount),
      });
      return;
    }

    setForm({
      ...emptyForm,
      date: new Date().toISOString().slice(0, 10),
    });
  }, [initialTransaction, isOpen]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      ...initialTransaction,
      ...form,
      amount: Number(form.amount),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal__header">
          <div>
            <p className="label">{mode === 'edit' ? 'Edit transaction' : 'Add transaction'}</p>
            <h3>{mode === 'edit' ? 'Update financial activity' : 'Create a new entry'}</h3>
          </div>
          <button className="button button--ghost button--small" onClick={onClose}>
            Close
          </button>
        </div>

        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Date
            <input name="date" type="date" value={form.date} onChange={handleChange} required />
          </label>

          <label>
            Description
            <input
              name="description"
              type="text"
              value={form.description}
              onChange={handleChange}
              placeholder="Salary Deposit"
              required
            />
          </label>

          <label>
            Category
            <input
              name="category"
              type="text"
              value={form.category}
              onChange={handleChange}
              placeholder="Salary, Food, Rent..."
              required
            />
          </label>

          <label>
            Amount
            <input
              name="amount"
              type="number"
              step="0.01"
              min="0"
              value={form.amount}
              onChange={handleChange}
              placeholder="0.00"
              required
            />
          </label>

          <label>
            Type
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>

          <div className="form-actions">
            <button type="submit" className="button button--primary">
              {mode === 'edit' ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
