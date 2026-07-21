import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ onLogout }) => {
  const navigate = useNavigate();

  const accountId = localStorage.getItem("account_id");
  const role = localStorage.getItem("role"); // USER | COACH

  const isLoggedIn = !!accountId;
  const isUser = role === "USER";
  const isCoach = role === "COACH";

  const [isOpen, setIsOpen] = useState(false);

  const go = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <div className="logo" onClick={() => go("/")}>
          <span className="logo-icon">●</span>
          <span className="logo-text">SmartHealth</span>
        </div>

        <div
          className={`hamburger ${isOpen ? "open" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>
      </div>

      {/* MENU */}
      <div className={`mobile-menu ${isOpen ? "open" : ""}`}>
        <ul className="nav-links">
          <li onClick={() => go("/")}>Home</li>
          <li onClick={() => go("/about")}>About</li>

          {/* USER MENU */}
          {isUser && (
            <>
              <li onClick={() => go("/user-dashboard")}>Dashboard</li>
              <li onClick={() => go("/activity-log")}>Activity Log</li>
              <li onClick={() => go("/health-reading")}>Health Reading</li>
              <li onClick={() => go("/diet-log")}>Diet Log</li>
              <li className="highlight-link" onClick={() => go("/my-plan")}>
                My Plan
              </li>
            </>
          )}

          {/* COACH MENU */}
          {isCoach && (
            <>
              <li onClick={() => go("/coach-dashboard")}>
                Coach Dashboard
              </li>
              <li onClick={() => go("/clients")}>My Clients</li>
              <li onClick={() => go("/plans")}>Plans</li>
            </>
          )}
        </ul>

        {/* AUTH BUTTONS */}
        {!isLoggedIn && (
          <div className="nav-right">
            <button className="btn-start" onClick={() => go("/login")}>
              Log In
            </button>
            <button className="btn-start" onClick={() => go("/signup")}>
              Sign Up
            </button>
          </div>
        )}

        {/* LOGOUT */}
        {isLoggedIn && (
          <div className="nav-right">
            <button
              className="btn-start"
              onClick={() => {
                if (onLogout) onLogout();
                localStorage.clear();
                go("/");
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
