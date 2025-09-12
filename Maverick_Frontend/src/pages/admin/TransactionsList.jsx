import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import TransactionService from "../../services/TransactionService";

export default function TransactionsList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // State for managing filter inputs
  const [filters, setFilters] = useState({
    accountId: "",
    type: "",
    from: "",
    to: "",
  });

  const fetchInitialTransactions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await TransactionService.getAllTransactions();
      setTransactions(response.data);
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
      setError("Could not retrieve initial transaction list.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInitialTransactions();
  }, [fetchInitialTransactions]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

const applyFilters = async () => {
    setLoading(true);
    setError("");
    try {
        const response = await TransactionService.getAllTransactions(); // Fetch all transactions first
        let filteredTransactions = response.data;

        if (filters.accountId) {
            filteredTransactions = filteredTransactions.filter(
                (txn) => txn.accountId.toString() === filters.accountId
            );
        }

        if (filters.type) {
            filteredTransactions = filteredTransactions.filter(
                (txn) => txn.transactionType === filters.type
            );
        }

        if (filters.from && filters.to) {
            const fromDate = new Date(filters.from);
            const toDate = new Date(filters.to);
            filteredTransactions = filteredTransactions.filter((txn) => {
                const txnDate = new Date(txn.transactionDate);
                return txnDate >= fromDate && txnDate <= toDate;
            });
        }

        setTransactions(filteredTransactions);
    } catch (err) {
        console.error("Failed to filter transactions:", err);
        setError("Failed to retrieve transactions for the selected filter.");
        setTransactions([]);
    } finally {
        setLoading(false);
    }
};
  
  const resetFilters = () => {
    setFilters({ accountId: "", type: "", from: "", to: "" });
    fetchInitialTransactions();
  };

  const columns = [
    { header: "Txn ID", accessor: "transactionId" },
    { header: "Date", accessor: "transactionDate" },
    { header: "Account ID", accessor: "accountId" },
    { header: "Type", accessor: "transactionType" },
    { header: "Amount", accessor: "amount", render: (txn) => `₹${txn.amount.toFixed(2)}` },
    { header: "Beneficiary Acc", accessor: "beneficiaryAccountNumber",render: txn => txn.beneficiaryAccountNumber || "-" },
    { header: "Description", accessor: "description" },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="System Transactions"
        description="View and filter all financial transactions across the bank."
      />

      <div className="card m-4">
        <div className="card-header">
          <h5 className="card-title">Filter Transactions</h5>
          <div className="row g-2 align-items-end">
            <div className="col-md-3">
              <label className="form-label">By Account ID</label>
              <input type="number" name="accountId" className="form-control" value={filters.accountId} onChange={handleFilterChange} placeholder="Enter Account ID"/>
            </div>
            <div className="col-md-2">
              <label className="form-label">By Type</label>
              <select name="type" className="form-select" value={filters.type} onChange={handleFilterChange}>
                <option value="">Any</option>
                <option value="DEPOSIT">Deposit</option>
                <option value="WITHDRAWAL">Withdrawal</option>
                <option value="TRANSFER">Transfer</option>
              </select>
            </div>
            <div className="col-md-2">
              <label className="form-label">From Date</label>
              <input type="date" name="from" className="form-control" value={filters.from} onChange={handleFilterChange}/>
            </div>
            <div className="col-md-2">
              <label className="form-label">To Date</label>
              <input type="date" name="to" className="form-control" value={filters.to} onChange={handleFilterChange}/>
            </div>
            <div className="col-md-3 d-flex gap-2">
                <button className="btn btn-primary w-100" onClick={applyFilters}>Apply Filters</button>
                <button className="btn btn-secondary w-100" onClick={resetFilters}>Reset</button>
            </div>
          </div>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={transactions} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}