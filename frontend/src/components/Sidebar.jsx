function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <aside className="sidebar">
      <button
        className={currentPage === "dashboard" ? "active" : ""}
        onClick={() => setCurrentPage("dashboard")}
      >
        Dashboard
      </button>

      <button
        className={currentPage === "transactions" ? "active" : ""}
        onClick={() => setCurrentPage("transactions")}
      >
        Transactions
      </button>
    </aside>
  );
}

export default Sidebar;