
import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import ConfirmModal from "../../components/common/ConfirmModal";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Alert, Form, Button } from "react-bootstrap";
import AccountService from "../../services/AccountService";
import { Link } from "react-router-dom";

export default function AccountsList() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filterStatus, setFilterStatus] = useState("Active");
  
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingAccountId, setDeletingAccountId] = useState(null);
  
  const fetchAccountsByStatus = useCallback(async (status) => {
    setLoading(true);
    setError("");
    try {
      const response = await AccountService.getAccountsByStatus(status);
      setAccounts(response.data);
    } catch (err) {
      console.error("Failed to fetch accounts:", err);
      setError(`Could not retrieve accounts with status "${status}".`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAccountsByStatus(filterStatus);
  }, [filterStatus, fetchAccountsByStatus]);

  const promptForDelete = (accountId) => {
    setDeletingAccountId(accountId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    setLoading(true);
    try {
      await AccountService.deleteAccount(deletingAccountId);
      setIsDeleteModalOpen(false);
      fetchAccountsByStatus(filterStatus);
    } catch (err) {
      console.error("Failed to delete account:", err);
      setError("Failed to delete account. Ensure it has no pending transactions or loans.");
      setLoading(false);
    }
  };

  const columns = [
    { header: "Account Number", accessor: "accountNumber", key: "accountNumber" },
    { header: "User ID", accessor: "userId", key: "userId" },
    { header: "Type", accessor: "accountType", key: "accountType" },
    { header: "Balance", accessor: "balance", key: "balance", render: (acc) => `₹${acc.balance.toFixed(2)}` },
    { header: "Status", accessor: "status", key: "status" },
    {
      header: "Actions",
      render: (account) => (
        <button className="btn btn-sm btn-outline-danger" onClick={() => promptForDelete(account.accountId)}>
          <i className="bi bi-trash-fill"></i> Delete
        </button>
      ),
    },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Account Management"
        description="View and manage customer bank accounts."
      >
        {/* Ad hoc account creation is removed. Admin should go to the requests page. */}
        <Link to="/admin/account-requests" className="btn btn-primary">
          <i className="bi bi-person-plus-fill me-2"></i> View New Account Requests
        </Link>
      </PageHeader>

      <div className="card m-4">
        <div className="card-header">
<div className="d-flex align-items-center gap-2" style={{ width: '250px' }}>
    <label htmlFor="statusFilter" className="form-label mb-0">Filter by Status:</label>
    <Form.Select
        id="statusFilter"
        className="form-select form-select-sm"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
    >
        <option value="Active">Active</option>
        <option value="Closed">Closed</option>
    </Form.Select>
</div>
        </div>
        <div className="card-body">
          {error ? (
            <Alert variant="danger">{error}</Alert>
          ) : (
            <DataTable columns={columns} data={accounts} />
          )}
        </div>
      </div>

      <ConfirmModal
        show={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        body={`Are you sure you want to delete this account? This is a permanent action.`}
      />
    </AppLayout>
  );
}