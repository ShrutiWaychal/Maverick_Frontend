import React, { useState, useEffect, useMemo } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import TransactionService from "../../services/TransactionService";
import AccountService from "../../services/AccountService"; 

export default function MyTransactions() {
  const [allTransactions, setAllTransactions] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const [filters, setFilters] = useState({ from: "", to: "" });

  useEffect(() => {
    const loadData = async () => {
      try {
       
        const [transactionsRes, accountsRes] = await Promise.all([
          TransactionService.getMyTransactions(),
          AccountService.getMyAccounts(),
        ]);
        
        // Sort transactions by date, newest first
        const sortedTransactions = transactionsRes.data.sort((a, b) => 
          new Date(b.transactionDate) - new Date(a.transactionDate)
        );

        setAllTransactions(sortedTransactions);
        setAccounts(accountsRes.data);
      } catch (err) {
        console.error("Failed to load transaction data:", err);
        setError("Could not load your transaction history.");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Memoized value to avoid re-calculating on every render
  const accountMap = useMemo(() => {
    return accounts.reduce((map, account) => {
      map[account.accountId] = account.accountNumber;
      return map;
    }, {});
  }, [accounts]);
  
  const filteredTransactions = useMemo(() => {
    if (!filters.from && !filters.to) {
      return allTransactions;
    }
    return allTransactions.filter(txn => {
      const txnDate = new Date(txn.transactionDate);
      const fromDate = filters.from ? new Date(filters.from) : null;
      const toDate = filters.to ? new Date(filters.to) : null;

      if (fromDate && txnDate < fromDate) return false;
      if (toDate && txnDate > toDate) return false;
      return true;
    });
  }, [allTransactions, filters]);


  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };
  
  const resetFilters = () => {
    setFilters({ from: "", to: "" });
  };


  const columns = [
    { header: "Date", accessor: "transactionDate", key: "transactionDate", render: (txn) => new Date(txn.transactionDate).toLocaleDateString() },
    { header: "Account", accessor: "accountId", key: "accountId", render: (txn) => accountMap[txn.accountId] || txn.accountId },
    { header: "Description", accessor: "description", key: "description", render: (txn) => txn.description || txn.transactionType },
    { header: "Type", accessor: "transactionType", key: "transactionType" },
    {
      header: "Amount (₹)",
      accessor: "amount",
      key: "amount",
      render: (txn) => (
        <span className={`fw-bold ${txn.transactionType === 'Deposit' ? 'text-success' : 'text-danger'}`}>
          {txn.transactionType === 'Deposit' ? '+' : '-'} {txn.amount.toFixed(2)}
        </span>
      ),
    },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="My Transaction History"
        description="View all your past transactions and filter by date."
      />

      <div className="card m-4">
        <div className="card-header">
          <h5 className="card-title">Filter Transactions</h5>
          <div className="row g-2 align-items-end">
            <div className="col-md-3">
              <label className="form-label">From Date</label>
              <input type="date" name="from" className="form-control" value={filters.from} onChange={handleFilterChange} />
            </div>
            <div className="col-md-3">
              <label className="form-label">To Date</label>
              <input type="date" name="to" className="form-control" value={filters.to} onChange={handleFilterChange} />
            </div>
            <div className="col-md-2">
              <button className="btn btn-secondary w-100" onClick={resetFilters}>Reset Filters</button>
            </div>
          </div>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={filteredTransactions} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}