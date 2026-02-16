import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../Css/Header.css";

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("loginTime");
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="app-header">
      <p id="title" onClick={() => navigate("/dashboard")}>
        TaskLink Pro
      </p>

      <nav id="navi">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "navlinking active-link" : "navlinking"
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/contacts"
          className={({ isActive }) =>
            isActive ? "navlinking active-link" : "navlinking"
          }
        >
          Contacts
        </NavLink>
        <NavLink
          to="/address"
          className={({ isActive }) =>
            isActive ? "navlinking active-link" : "navlinking"
          }
        >
          Address
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            isActive ? "navlinking active-link" : "navlinking"
          }
        >
          Tasks
        </NavLink>

        <div className="login-wrapper">
          <p id="login" onClick={toggleMenu}>
            Talha Ansari
            <img src="/accountCircle.svg" id="loginIcon" alt="User" />
          </p>

          <div className={`logout-menu ${menuOpen ? "open" : ""}`}>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
            <button
              className="cancel-btn"
              type="button"
              onClick={() => setMenuOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
