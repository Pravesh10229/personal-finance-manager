import { useEffect, useState } from "react";

import {
  getTransactions,
  deleteTransaction,
  updateTransaction,
} from "../services/api";


function Transactions() {
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [typeFilter, setTypeFilter] = useState("all");

  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    amount: "",
    transaction_type: "income",
    category: "",
    transaction_date: "",
  });


  async function loadTransactions() {
    try {
      setLoading(true);
      setError("");

      const data = await getTransactions();

      setTransactions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    loadTransactions();
  }, []);


  function startEdit(transaction) {
    setEditingId(transaction.id);

    setEditForm({
      title: transaction.title,
      amount: transaction.amount,
      transaction_type: transaction.transaction_type,
      category: transaction.category,
      transaction_date: transaction.transaction_date,
    });
  }


  function cancelEdit() {
    setEditingId(null);

    setEditForm({
      title: "",
      amount: "",
      transaction_type: "income",
      category: "",
      transaction_date: "",
    });
  }


  function handleEditChange(event) {
    const { name, value } = event.target;

    setEditForm((current) => ({
      ...current,
      [name]: value,
    }));
  }


  async function saveEdit(id) {
    try {
      setError("");

      const updatedTransaction = await updateTransaction(
        id,
        {
          title: editForm.title,
          amount: Number(editForm.amount),
          transaction_type: editForm.transaction_type,
          category: editForm.category,
          transaction_date: editForm.transaction_date,
        }
      );

      setTransactions((current) =>
        current.map((transaction) =>
          transaction.id === id
            ? updatedTransaction
            : transaction
        )
      );

      setEditingId(null);

    } catch (err) {
      setError(err.message);
    }
  }


  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteTransaction(id);

      setTransactions((current) =>
        current.filter(
          (transaction) =>
            transaction.id !== id
        )
      );

    } catch (err) {
      setError(err.message);
    }
  }


  const filteredTransactions =
    transactions.filter((transaction) => {
      if (typeFilter === "all") {
        return true;
      }

      return (
        transaction.transaction_type ===
        typeFilter
      );
    });


  if (loading) {
    return (
      <div className="main-content">
        <h1>Transactions</h1>
        <p>Loading transactions...</p>
      </div>
    );
  }


  return (
    <div>

      <h1>Transactions</h1>


      {error && (
        <p className="error-message">
          {error}
        </p>
      )}


      {/* Filter */}

      <div
        style={{
          marginBottom: "20px",
        }}
      >

        <label>
          Filter by type:{" "}
        </label>

        <select
          value={typeFilter}
          onChange={(event) =>
            setTypeFilter(
              event.target.value
            )
          }
        >

          <option value="all">
            All
          </option>

          <option value="income">
            Income
          </option>

          <option value="expense">
            Expense
          </option>

        </select>

      </div>


      {/* No transactions */}

      {filteredTransactions.length === 0 ? (

        <p>
          No transactions found.
        </p>

      ) : (

        filteredTransactions.map(
          (transaction) => (

            <div
              key={transaction.id}
              className="transaction-card"
            >

              {/* EDIT MODE */}

              {editingId ===
              transaction.id ? (

                <div
                  style={{
                    width: "100%",
                  }}
                >

                  <h3>
                    Edit Transaction
                  </h3>


                  <div>
                    <label>
                      Title
                    </label>

                    <br />

                    <input
                      name="title"
                      type="text"
                      value={
                        editForm.title
                      }
                      onChange={
                        handleEditChange
                      }
                    />
                  </div>


                  <br />


                  <div>
                    <label>
                      Amount
                    </label>

                    <br />

                    <input
                      name="amount"
                      type="number"
                      step="0.01"
                      value={
                        editForm.amount
                      }
                      onChange={
                        handleEditChange
                      }
                    />
                  </div>


                  <br />


                  <div>
                    <label>
                      Type
                    </label>

                    <br />

                    <select
                      name="transaction_type"
                      value={
                        editForm.transaction_type
                      }
                      onChange={
                        handleEditChange
                      }
                    >

                      <option value="income">
                        Income
                      </option>

                      <option value="expense">
                        Expense
                      </option>

                    </select>
                  </div>


                  <br />


                  <div>
                    <label>
                      Category
                    </label>

                    <br />

                    <input
                      name="category"
                      type="text"
                      value={
                        editForm.category
                      }
                      onChange={
                        handleEditChange
                      }
                    />
                  </div>


                  <br />


                  <div>
                    <label>
                      Date
                    </label>

                    <br />

                    <input
                      name="transaction_date"
                      type="date"
                      value={
                        editForm.transaction_date
                      }
                      onChange={
                        handleEditChange
                      }
                    />
                  </div>


                  <br />


                  <button
                    onClick={() =>
                      saveEdit(
                        transaction.id
                      )
                    }
                  >
                    Save
                  </button>


                  <button
                    onClick={cancelEdit}
                    style={{
                      marginLeft: "10px",
                    }}
                  >
                    Cancel
                  </button>

                </div>

              ) : (

                /* NORMAL MODE */

                <>

                  <div>

                    <h3>
                      {transaction.title}
                    </h3>

                    <p>
                      Category:{" "}
                      {transaction.category}
                    </p>

                    <p>
                      Date:{" "}
                      {
                        transaction.transaction_date
                      }
                    </p>

                  </div>


                  <div>

                    <strong>
                      ₹
                      {Number(
                        transaction.amount
                      ).toLocaleString(
                        "en-IN"
                      )}
                    </strong>

                    <p>
                      {
                        transaction.transaction_type
                      }
                    </p>


                    <button
                      onClick={() =>
                        startEdit(
                          transaction
                        )
                      }
                    >
                      Edit
                    </button>


                    <button
                      onClick={() =>
                        handleDelete(
                          transaction.id
                        )
                      }
                      style={{
                        marginLeft: "10px",
                      }}
                    >
                      Delete
                    </button>

                  </div>

                </>

              )}

            </div>

          )
        )

      )}

    </div>
  );
}


export default Transactions;