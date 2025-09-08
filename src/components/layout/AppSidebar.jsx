
import React from "react";
import { useAuth } from "../context/AuthContext";
import { NavLink, useNavigate } from "react-router-dom";

import {
  BsHouseDoorFill,
  BsFileEarmarkTextFill,
  BsArrowLeftRight,
  BsPeopleFill,
  BsWalletFill,
  BsDoorClosedFill,
  BsListCheck,
  BsPersonCircle,
  BsHeadset,
  BsGearFill,
  BsBank2,
  BsClockHistory,
  BsBoxArrowRight
} from "react-icons/bs";

const navLinks = {
  ADMIN: [
    { label: "Dashboard", href: "/admin/dashboard", icon: <BsHouseDoorFill /> },
    { label: "Users", href: "/admin/users", icon: <BsPeopleFill /> },
    { label: "Branches", href: "/admin/branches", icon: <BsBank2 /> },
    { label: "Accounts", href: "/admin/accounts", icon: <BsFileEarmarkTextFill /> },
    { label: "Loan Products", href: "/admin/loans", icon: <BsWalletFill /> },
    { label: "Loan Applications", href: "/admin/loan-applications", icon: <BsFileEarmarkTextFill /> },
    { label: "Transactions", href: "/admin/transactions", icon: <BsArrowLeftRight /> },
    { label: "Closure Requests", href: "/admin/closures", icon: <BsDoorClosedFill /> },
    { label: "Audit Logs", href: "/admin/audit-logs", icon: <BsClockHistory /> },
  ],
  EMPLOYEE: [
    { label: "Dashboard", href: "/employee/dashboard", icon: <BsHouseDoorFill /> },
    { label: "Customers", href: "/employee/customers", icon: <BsPeopleFill /> },
    { label: "Accounts", href: "/employee/accounts", icon: <BsFileEarmarkTextFill /> },
    { label: "Loan Applications", href: "/employee/loans", icon: <BsWalletFill /> },
    { label: "Branches", href: "/employee/branches", icon: <BsBank2 /> },
    { label: "Closure Requests", href: "/employee/closures", icon: <BsDoorClosedFill /> },

  ],
  CUSTOMER: [
    { label: "Dashboard", href: "/customer/dashboard", icon: <BsHouseDoorFill /> },
    { label: "Accounts", href: "/customer/accounts", icon: <BsFileEarmarkTextFill /> },
    { label: "Transfers", href: "/customer/transfers", icon: <BsArrowLeftRight /> },
    { label: "Beneficiaries", href: "/customer/beneficiaries", icon: <BsPeopleFill /> },
    { label: "My Loans", href: "/customer/my-loans", icon: <BsWalletFill /> },
    { label: "Close Account", href: "/customer/account-closure", icon: <BsDoorClosedFill /> },
    { label: "Transactions", href: "/customer/transactions", icon: <BsListCheck /> }, // full history
    { label: "Profile", href: "/customer/profile", icon: <BsPersonCircle /> },        // view/update personal info
    { label: "Support", href: "/customer/support", icon: <BsHeadset /> },             // raise service requests
    { label: "Settings", href: "/customer/settings", icon: <BsGearFill /> },
    // The problematic line has been removed from here.
  ],
};

export default function AppSidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role || "CUSTOMER";
  const links = navLinks[role] || [];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    
    <aside className="app-sidebar" style={{ background: 'var(--primary)', borderRight: 'none' }}>
      <div className="d-flex flex-column h-100 p-3">
        
        {/* Sidebar Header */}
        <div className="text-center mb-3">
          <h5 className="text-white fw-bold">Maverick Bank</h5>
        </div>

        {/* Navigation Links */}
        <nav className="flex-grow-1">
          <ul className="list-group list-group-flush">
            {links.map((link) => (
              <li key={link.href}>
                {/* NavLink will automatically get the 'active' class */}
                <NavLink
                  to={link.href}
                  
                  className="list-group-item list-group-item-action bg-transparent text-white d-flex align-items-center gap-3 hover-bg-light"
                >
                  {link.icon}
                  <span>{link.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Info and Logout Button at the bottom */}
        <div className="mt-auto border-top border-secondary pt-3">
          <div className="text-white mb-2 small">
            <div>Signed in as:</div>
            <strong className="d-block text-truncate">{user?.email}</strong>
          </div>
          <button className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2" onClick={handleLogout}>
            <BsBoxArrowRight />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
}