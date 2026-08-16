import { useState } from "react";

function TransactionForm({ onTransactionCreated }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    transaction_type: "expense",
    category: "",
    transaction_date: new Date()
      .toISOString()
      .split("T")[0],
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!form.title.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!form.amount || Number(form.amount) <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    if (!form.category.trim()) {
      setError("Please enter a category.");
      return;
    }

    setLoading(true);

    try {
      await onTransactionCreated({
        ...form,
        amount: Number(form.amount),
      });

      setForm({
        title: "",
        amount: "",
        transaction_type: "expense",
        category: "",
        transaction_date: new Date()
          .toISOString()
          .split("T")[0],
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-card">
      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit}>
        <label>Title</label>

        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Salary or Coffee"
        />

        <label>Amount</label>

        <input
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          placeholder="Enter amount"
          min="0"
          step="0.01"
        />

        <label>Type</label>

        <select
          name="transaction_type"
          value={form.transaction_type}
          onChange={handleChange}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <label>Category</label>

        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="e.g. Food"
        />

        <label>Date</label>

        <input
          type="date"
          name="transaction_date"
          value={form.transaction_date}
          onChange={handleChange}
        />

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <button
          className="primary-button"
          type="submit"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Transaction"}
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;