import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import UserService from "../../services/UserService";
import AccountService from "../../services/AccountService";
import LoanApplicationService from "../../services/LoanApplicationService";
import TransactionService from "../../services/TransactionService";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccounts: 0,
    pendingLoans: 0,
    totalTransactions: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          usersResponse,
          activeAccountsResponse,
          pendingLoansResponse,
          transactionsResponse,
        ] = await Promise.all([
          UserService.getAllUsers(),
          AccountService.getAccountsByStatus("Active"),
          LoanApplicationService.getApplicationsByStatus("Pending"),
          TransactionService.getAllTransactions(),
        ]);

        setStats({
          totalUsers: usersResponse.data.length,
          totalAccounts: activeAccountsResponse.data.length,
          pendingLoans: pendingLoansResponse.data.length,
          totalTransactions: transactionsResponse.data.length,
        });
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
        if (err.response) {
          setError(`Error ${err.response.status}: ${err.response.data.message || 'Could not load data.'}`);
        } else if (err.request) {
          setError("Network Error: Could not connect to the server. Is it running?");
        } else {
          setError("An unexpected error occurred. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <SpinnerOverlay />;

  return (
    <AppLayout>
      <PageHeader
        title="Admin Dashboard"
        description="Quick overview of key bank metrics."
      />

      <div className="px-4 row g-3">
        {error ? (
          <div className="alert alert-danger">
            <strong>Failed to Load Dashboard</strong><br />
            {error}
          </div>
        ) : (
          <>
            {/* Total Users Card */}
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6 className="text-muted">Total Users</h6>
                  <h3>{stats.totalUsers}</h3>
                </div>
                <div className="card-footer bg-white border-0">
                  <Link to="/admin/users" className="btn btn-outline-primary btn-sm">
                    Manage Users
                  </Link>
                </div>
              </div>
            </div>

            {/* Active Accounts Card */}
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6 className="text-muted">Active Accounts</h6>
                  <h3>{stats.totalAccounts}</h3>
                </div>
                <div className="card-footer bg-white border-0">
                  <Link to="/admin/accounts" className="btn btn-outline-success btn-sm">
                    View Accounts
                  </Link>
                </div>
              </div>
            </div>

            {/* Pending Loans Card */}
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6 className="text-muted">Pending Loans</h6>
                  <h3>{stats.pendingLoans}</h3>
                </div>
                <div className="card-footer bg-white border-0">
                  <Link to="/admin/loan-applications" className="btn btn-outline-warning btn-sm">
                    Review Loans
                  </Link>
                </div>
              </div>
            </div>

            {/* Total Transactions Card */}
            <div className="col-md-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h6 className="text-muted">All Transactions</h6>
                  <h3>{stats.totalTransactions}</h3>
                </div>
                <div className="card-footer bg-white border-0">
                  <Link to="/admin/transactions" className="btn btn-outline-info btn-sm">
                    View Transactions
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}
