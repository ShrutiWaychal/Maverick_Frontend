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
          usersRes,
          accountsRes,
          loansRes,
          txRes,
        ] = await Promise.all([
          UserService.getAllUsers(),
          AccountService.getAccountsByStatus("Active"),
          LoanApplicationService.getApplicationsByStatus("Pending"),
          TransactionService.getAllTransactions(),
        ]);

        setStats({
          totalUsers: usersRes.data.length,
          totalAccounts: accountsRes.data.length,
          pendingLoans: loansRes.data.length,
          totalTransactions: txRes.data.length,
        });
      } catch (err) {
        console.error("Dashboard fetch failed:", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <SpinnerOverlay />;

  const infoBoxes = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      description: "All registered users",
      link: "/admin/users",
    },
    {
      title: "Active Accounts",
      value: stats.totalAccounts,
      description: "Currently active bank accounts",
      link: "/admin/accounts",
    },
    {
      title: "Pending Loans",
      value: stats.pendingLoans,
      description: "Loans awaiting approval",
      link: "/admin/loan-applications",
    },
    {
      title: "All Transactions",
      value: stats.totalTransactions,
      description: "Total transactions processed",
      link: "/admin/transactions",
    },
  ];

  return (
    <AppLayout>
      <PageHeader
        title="Admin Dashboard"
        description="Quick overview of Maverick Bank's key metrics."
      />

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3 px-4">
        {infoBoxes.map((box, idx) => (
          <div className="col-md-3" key={idx}>
            <Link to={box.link} style={{ textDecoration: "none" }}>
              <div className="card shadow-sm p-3 h-100 hover-shadow" style={{ cursor: "pointer" }}>
                <div className="card-body">
                  <h6 className="text-muted">{box.title}</h6>
                  <h3 className="mb-1">{box.value}</h3>
                  <small className="text-secondary">{box.description}</small>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
