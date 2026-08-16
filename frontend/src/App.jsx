import { useState } from "react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";

import "./App.css";


function App() {
  const [page, setPage] = useState(
    localStorage.getItem("access_token")
      ? "dashboard"
      : "login"
  );

  const [username, setUsername] = useState(
    localStorage.getItem("username") || ""
  );


  function handleLogin(loggedInUsername) {
    setUsername(loggedInUsername);
    setPage("dashboard");
  }


  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("username");

    setUsername("");
    setPage("login");
  }


  if (page === "login") {
    return (
      <Login
        onLogin={handleLogin}
        goToRegister={() => setPage("register")}
      />
    );
  }


  if (page === "register") {
    return (
      <Register
        goToLogin={() => setPage("login")}
      />
    );
  }


  return (
    <div className="app">

      <nav className="navbar">

        <h2>Finance Manager</h2>

        <div className="nav-links">

          <button
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>

          <button
            onClick={() => setPage("transactions")}
          >
            Transactions
          </button>

          <span>
            {username}
          </span>

          <button
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </nav>


      <main className="main-content">

        {page === "dashboard" && (
          <Dashboard />
        )}

        {page === "transactions" && (
          <Transactions />
        )}

      </main>

    </div>
  );
}


export default App;