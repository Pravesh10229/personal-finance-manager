function Navbar({ username, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        Finance Manager
      </div>

      <div className="navbar-user">
        <span>{username}</span>

        <button
          className="logout-button"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;