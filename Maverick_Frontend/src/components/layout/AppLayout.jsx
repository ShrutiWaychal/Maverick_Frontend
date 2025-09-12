import React from "react";
import AppSidebar from "./AppSidebar";
import AppNavbar from "./AppNavbar";
import { useAuth } from "../context/AuthContext";

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="app-root d-flex min-vh-100">
      
      {user && <AppSidebar />}

      <div className="d-flex flex-column flex-grow-1">
        
        <AppNavbar user={user} onLogout={handleLogout} />

        <main
          className="flex-grow-1 p-4 overflow-auto"
          style={{ background: "var(--bg)" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
