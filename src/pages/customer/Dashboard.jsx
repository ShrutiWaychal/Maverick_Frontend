// src/pages/customer/CustomerDashboard.jsx

// src/pages/customer/Dashboard.jsx
import React, { useState, useEffect } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Link } from "react-router-dom";
import AccountService from "../../services/AccountService";
import TransactionService from "../../services/TransactionService";

export default function CustomerDashboard() {
  const [accounts, setAccounts] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [accountsRes, transactionsRes] = await Promise.all([
          AccountService.getMyAccounts(),
          TransactionService.getMyTransactions(),
        ]);
        setAccounts(accountsRes.data);
        const sorted = transactionsRes.data.sort((a,b) => new Date(b.transactionDate) - new Date(a.transactionDate));
        setRecentTransactions(sorted.slice(0, 5));
      } catch (err) {
        if (err.response && err.response.status === 404) {
          // This is expected if the user has no accounts yet
          setAccounts([]);
        } else {
          setError("Could not load your dashboard information.");
        }
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <SpinnerOverlay />;

  return (
    <AppLayout>
      <PageHeader title="Customer Dashboard" description="Your financial overview." />
      <div className="container-fluid px-4">
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="card shadow-sm">
          <div className="card-header"><h5 className="card-title mb-0">My Accounts</h5></div>
          <div className="card-body">
            {accounts.length > 0 ? (
              <div className="row">
                {accounts.map(acc => (
                  <div className="col-md-6 mb-3" key={acc.accountId}>
                    <div className="p-3 border rounded">
                      <h6>{acc.accountType}</h6>
                      <p className="small mb-2">{acc.accountNumber}</p>
                      <h3>₹{acc.balance.toFixed(2)}</h3>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-4">
                <h4>Welcome to Maverick Bank!</h4>
                <p>You don't have any accounts yet. Get started by opening your first account.</p>
                <Link to="/customer/open-account" className="btn btn-primary">Open a New Account</Link>
              </div>
            )}
          </div>
        </div>
        {/* Recent Transactions can be displayed here if accounts exist */}
      </div>
    </AppLayout>
  );
}