import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import DataTable from "../../components/common/DataTable";
import { Link } from "react-router-dom";
import AccountService from "../../services/AccountService";
import TransactionService from "../../services/TransactionService";

export default function CustomerDashboard() {
  const [accounts, setAccounts] = useState([]);
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [accountsRes, transactionsRes] = await Promise.all([
        AccountService.getMyAccounts(),
        TransactionService.getMyTransactions(),
      ]);
      setAccounts(accountsRes.data);
      
      // Sort and get the 5 most recent transactions
      const sortedTransactions = transactionsRes.data.sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate));
      setRecentTransactions(sortedTransactions.slice(0, 5));
    } catch (err) {
      if (err.response && err.response.status === 404) {
        // This is expected if the user has no accounts yet
        setAccounts([]);
        setRecentTransactions([]);
      } else {
        setError("Could not load your dashboard information.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const txColumns = [
    { header: "Date", accessor: "transactionDate", key: "transactionDate" },
    { header: "Description", accessor: "description", key: "description" },
    { header: "Amount (₹)", accessor: "amount", key: "amount", render: (txn) => `₹${txn.amount?.toFixed(2)}` },
    { header: "Type", accessor: "transactionType", key: "transactionType" },
  ];

  if (loading) return <SpinnerOverlay />;

  return (
    <AppLayout>
      <PageHeader title="Customer Dashboard" description="Your financial overview." />
      <div className="container-fluid px-4">
        {error && <div className="alert alert-danger">{error}</div>}
        
        {/* My Accounts Section */}
        <div className="card shadow-sm mb-4">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="card-title mb-0">My Accounts</h5>
            <Link to="/customer/open-account" className="btn btn-primary btn-sm">
              Open New Account
            </Link>
          </div>
          <div className="card-body">
            {accounts.length > 0 ? (
              <div className="row">
                {accounts.map((acc) => (
                  <div className="col-md-6 mb-3" key={acc.accountId}>
                    <div className="p-3 border rounded">
                      <h6>
                        <Link to={`/customer/accounts/${acc.accountId}`}>
                          {acc.accountType}
                        </Link>
                      </h6>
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
                <Link to="/customer/open-account" className="btn btn-primary">
                  Open a New Account
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Recent Transactions Section */}
        {accounts.length > 0 && (
          <div className="card shadow-sm mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-0">Recent Transactions</h5>
              <Link to="/customer/transactions" className="btn btn-outline-secondary btn-sm">
                View All Transactions
              </Link>
            </div>
            <div className="card-body">
              {recentTransactions.length > 0 ? (
                <DataTable columns={txColumns} data={recentTransactions} />
              ) : (
                <div className="text-center p-4 text-muted">No recent transactions to display.</div>
              )}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}