function StatCard({ title, value, type }) {
  return (
    <div className={`stat-card ${type || ""}`}>
      <div className="stat-card-title">{title}</div>

      <div className="stat-card-value">
        ₹{Number(value || 0).toLocaleString("en-IN")}
      </div>
    </div>
  );
}

export default StatCard;