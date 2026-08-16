function TransactionList({
  transactions,
  onDelete,
}) {
  return (
    <div className="transactions-card">
      <div className="section-header">
        <h2>Recent Transactions</h2>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          No transactions found.
        </div>
      ) : (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <div
              className="transaction-row"
              key={transaction.id}
            >
              <div className="transaction-info">
                <strong>{transaction.title}</strong>

                <span>
                  {transaction.category} •{" "}
                  {transaction.transaction_date}
                </span>
              </div>

              <div className="transaction-right">
                <strong
                  className={
                    transaction.transaction_type === "income"
                      ? "income-text"
                      : "expense-text"
                  }
                >
                  {transaction.transaction_type === "income"
                    ? "+"
                    : "-"}
                  ₹
                  {Number(
                    transaction.amount
                  ).toLocaleString("en-IN")}
                </strong>

                <button
                  className="delete-button"
                  onClick={() =>
                    onDelete(transaction.id)
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TransactionList;