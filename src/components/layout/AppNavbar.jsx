import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import NotificationsDropdown from "../../pages/customer/NotificationsDropdown";

export default function AppNavbar({ user, onLogout }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

  const getDashboardPath = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return "/admin/dashboard";
      case "employee":
        return "/employee/dashboard";
      case "customer":
        return "/customer/dashboard";
      default:
        return "/";
    }
  };

  const getProfilePath = (role) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return "/admin/profile";
      case "employee":
        return "/employee/profile";
      case "customer":
        return "/customer/profile";
      default:
        return "/";
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow-sm sticky-top"
      style={{ background: "var(--primary)" }}
    >
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2" href="/">
          <span className="fw-bold fs-4">Maverick Bank</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          {user ? (
            <div className="d-flex align-items-center gap-2">
              
              {/* Customer Notifications */}
              {user?.role?.toLowerCase() === "customer" && (
                <NotificationsDropdown userId={user.userId} />
              )}

              {/* User Dropdown */}
              <div className="dropdown">
                <button
                  className="btn btn-outline-light btn-sm dropdown-toggle d-flex align-items-center gap-2"
                  type="button"
                  onClick={toggleDropdown}
                  aria-expanded={dropdownOpen}
                >
                  <i className="bi bi-person-circle" style={{ fontSize: "1.2rem" }} />
                  <span>Hello, {user.name}</span>
                </button>
                <ul
                  className={`dropdown-menu dropdown-menu-end shadow ${
                    dropdownOpen ? "show" : ""
                  }`}
                >
                  <li>
                    <a className="dropdown-item" href={getDashboardPath(user.role)}>
                      Dashboard
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href={getProfilePath(user.role)}>
                      My Profile
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={onLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <button
                className="btn btn-light btn-sm"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="btn btn-outline-light btn-sm"
                onClick={() => navigate("/register")}
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
