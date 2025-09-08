import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../components/context/AuthContext";


/**
 * RoleGuard - restricts access to specific roles
 * Props:
 *  - allowedRoles: ["ADMIN", "EMPLOYEE", "CUSTOMER"]
 */
export default function RoleGuard({ allowedRoles, children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  // Safe check in case role is missing
  if (!user?.role || !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
