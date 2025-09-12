// src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Auth
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Homepage from "../pages/auth/Homepage";

// Shared
import Profile from "../pages/shared/Profile";
import NotFound from "../pages/shared/NotFound";
import Unauthorized from "../pages/shared/Unauthorized";

// Admin Pages
import AdminDashboard from "../pages/admin/Dashboard";
import UsersList from "../pages/admin/UsersList";
import AccountsList from "../pages/admin/AccountsList";
import BranchesList from "../pages/admin/BranchesList";
import LoansList from "../pages/admin/LoansList";
import ClosuresList from "../pages/admin/ClosuresList";
import TransactionsList from "../pages/admin/TransactionsList";
import AuditLogsList from "../pages/admin/AuditLogsList";
import LoanApplicationsList from "../pages/admin/LoanApplicationsList";
import AccountRequestsList from "../pages/admin/AccountRequestList";
import AdminProfile from "../pages/admin/AdminProfile";

// Employee Pages
import EmployeeDashboard from "../pages/employee/Dashboard";
import CustomersList from "../pages/employee/CustomersList";
import EmployeeAccountsList from "../pages/employee/AccountsList";
import EmployeeLoansList from "../pages/employee/LoansList";
import EmployeeClosuresList from "../pages/employee/ClosuresList";
import EmployeeBranchesList from "../pages/employee/BranchesList";
import EmployeeProfile from "../pages/employee/EmployeeProfile";

// Customer Pages
import CustomerDashboard from "../pages/customer/Dashboard";
import Transfers from "../pages/customer/Transfers";
import Beneficiaries from "../pages/customer/Beneficiaries";
import MyAccounts from "../pages/customer/MyAccounts";
// import CustomerLoans from "../pages/customer/Loans";
import LoanRepayments from "../pages/customer/LoanRepayment";
import AccountClosure from "../pages/customer/AccountClosure";
import MyTransactions from "../pages/customer/MyTransactions";
import MyLoans from "../pages/customer/MyLoans";
import ApplyForLoan from "../pages/customer/Loans";
import LoanRepayment from "../pages/customer/LoanRepayment";
import AccountDetail from "../pages/customer/AccountDetail";
import OpenAccount from "../pages/customer/OpenAccount";
import CompleteProfile from "../pages/customer/CompleteProfile";
import CustomerProfile from "../pages/customer/CustomerProfile";
// Guards
import ProtectedRoute from "./ProtectedRoute";
import RoleGuard from "./RoleGuard";

export default function AppRoutes() {
  return (
    <Routes>
              {/* Default page */}
        <Route path="/" element={<Homepage />} />

      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Profile */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
       
      <Route
        path="/admin/loan-applications"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <LoanApplicationsList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />

<Route path="/admin/profile" element={<AdminProfile />} />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <UsersList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/accounts"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <AccountsList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route path="/admin/account-requests" 
      element={<AccountRequestsList />} />
      <Route
        path="/admin/branches"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <BranchesList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/loans"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <LoansList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/closures"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <ClosuresList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/transactions"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <TransactionsList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/audit-logs"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["ADMIN"]}>
              <AuditLogsList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />

      {/* Employee Routes */}
      <Route
        path="/employee/dashboard"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["EMPLOYEE"]}>
              <EmployeeDashboard />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route path="/employee/profile" element={<EmployeeProfile />} />
      {/* // Add new Employee route
<Route
  path="/employee/account-requests"
  element={
    <ProtectedRoute>
      <RoleGuard allowedRoles={["EMPLOYEE", "ADMIN"]}>
        <AccountRequestsList />
      </RoleGuard>
    </ProtectedRoute>
  }
/> */}

      <Route
        path="/employee/customers"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["EMPLOYEE"]}>
              <CustomersList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/accounts"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["EMPLOYEE"]}>
              <EmployeeAccountsList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/loans"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["EMPLOYEE"]}>
              <EmployeeLoansList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/branches"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["EMPLOYEE"]}>
              <EmployeeBranchesList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/employee/closures"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["EMPLOYEE"]}>
              <EmployeeClosuresList />
            </RoleGuard>
          </ProtectedRoute>
        }
      />

      {/* Customer Routes */}
      <Route
        path="/customer/dashboard"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <CustomerDashboard />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route path="/customer/profile" element={<CustomerProfile />} />
      
<Route
  path="/customer/open-account"
  element={
    <ProtectedRoute>
      <RoleGuard allowedRoles={["CUSTOMER"]}>
        <OpenAccount />
      </RoleGuard>
    </ProtectedRoute>
  }
/>
<Route
  path="/customer/complete-profile"
  element={
    <ProtectedRoute>
      <RoleGuard allowedRoles={["CUSTOMER"]}>
        <CompleteProfile />
      </RoleGuard>
    </ProtectedRoute>
  }
/>
      <Route
        path="/customer/transactions"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <MyTransactions />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/accounts/:accountId"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <AccountDetail />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/transfers"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <Transfers />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
   <Route
        path="/customer/accounts"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <MyAccounts />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/beneficiaries"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <Beneficiaries />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/loans"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <ApplyForLoan />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/loan-repayments"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <LoanRepayment />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
            <Route
        path="/customer/my-loans"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <MyLoans />
            </RoleGuard>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/account-closure"
        element={
          <ProtectedRoute>
            <RoleGuard allowedRoles={["CUSTOMER"]}>
              <AccountClosure />
            </RoleGuard>
          </ProtectedRoute>
        }
      />

      {/* Fallback Routes */}
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
