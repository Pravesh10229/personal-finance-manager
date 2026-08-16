import { useEffect, useState } from "react";

import StatCard from "../components/StatCard";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

import {
  getDashboard,
  getTransactions,
  getCategorySummary,
  createTransaction,
  deleteTransaction,
} from "../services/api";


function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const [
        dashboardData,
        transactionData,
        categoryData,
      ] = await Promise.all([
        getDashboard(),
        getTransactions(),
        getCategorySummary(),
      ]);

      setDashboard(dashboardData);
      setTransactions(transactionData);
      setCategories(categoryData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreateTransaction(transaction) {
    await createTransaction(transaction);
    await loadData();
  }

  async function handleDeleteTransaction(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteTransaction(id);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <div className="loading-screen">
        Loading dashboard...
      </div>
    );
  }

  return (
    <main className="dashboard">
      {error && (
        <div className="error-message page-error">
          {error}
        </div>
      )}

      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>
            Here's your current financial overview.
          </p>
        </div>
      </div>

      <section className="stats-grid">
        <StatCard
          title="Total Balance"
          value={dashboard?.balance}
          type="balance"
        />

        <StatCard
          title="Total Income"
          value={dashboard?.total_income}
          type="income"
        />

        <StatCard
          title="Total Expenses"
          value={dashboard?.total_expense}
          type="expense"
        />

        <div className="stat-card">
          <div className="stat-card-title">
            Transactions
          </div>

          <div className="stat-card-value">
            {dashboard?.transaction_count || 0}
          </div>
        </div>
      </section>

      <section className="dashboard-grid">
        <TransactionForm
          onTransactionCreated={
            handleCreateTransaction
          }
        />

        <div className="category-card">
          <h2>Expense Categories</h2>

          {categories.length === 0 ? (
            <div className="empty-state">
              No expense categories yet.
            </div>
          ) : (
            <div className="category-list">
              {categories.map((item) => (
                <div
                  className="category-row"
                  key={item.category}
                >
                  <span>{item.category}</span>

                  <strong>
                    ₹
                    {Number(
                      item.amount
                    ).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <TransactionList
        transactions={transactions}
        onDelete={handleDeleteTransaction}
      />
    </main>
  );
}

export default Dashboard;