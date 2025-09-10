import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Form, Alert, Modal, Button } from "react-bootstrap";
import AccountService from "../../services/AccountService";
import TransactionService from "../../services/TransactionService";
import { Link } from "react-router-dom";

export default function EmployeeAccountsList() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [filterStatus, setFilterStatus] = useState("Active");

  const [selectedAccount, setSelectedAccount] = useState(null);
  const [txnType, setTxnType] = useState(null);
  const [amount, setAmount] = useState("");

  // Fetch accounts by status
  const fetchAccounts = useCallback(async (status) => {
    setLoading(true);
    setError("");
    try {
      const response = await AccountService.getAccountsByStatus(status);
      setAccounts(response.data);
    } catch (err) {
      console.error("Failed to fetch accounts:", err);
      setError("Could not load accounts. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAccounts(filterStatus);
  }, [filterStatus, fetchAccounts]);

  // Handle Deposit / Withdrawal
  const handleTransaction = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccessMsg("");

    if (!amount || parseFloat(amount) <= 0) {
      setError("Amount must be greater than zero.");
      setLoading(false);
      return;
    }

    try {
      const transactionDTO = {
        accountId: selectedAccount.accountId,
        transactionType: txnType,
        amount: parseFloat(amount),
        transactionDate: new Date().toISOString().split('T')[0],
        description: `${txnType} by Employee`,
      };

      await TransactionService.createTransaction(transactionDTO);

      setSuccessMsg(`${txnType} of ₹${amount} for account ${selectedAccount.accountNumber} was successful!`);

      setSelectedAccount(null);
      setTxnType(null);
      setAmount("");
      fetchAccounts(filterStatus);

    } catch (err) {
      console.error("Transaction failed:", err);
      setError(err.response?.data?.message || "Transaction failed. Please check the amount and try again.");
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { header: "Account Number", accessor: "accountNumber", key: "accountNumber" },
    { header: "Customer ID", accessor: "userId", key: "userId" },
    { header: "Type", accessor: "accountType", key: "accountType" },
    { 
      header: "Balance", 
      accessor: "balance", 
      key: "balance", 
      render: acc => `₹${acc.balance.toFixed(2)}`
    },
    { header: "Branch", accessor: "branchName", key: "branchName" },
    { header: "IFSC Code", accessor: "ifscCode", key: "ifscCode" },
    { 
      header: "Created At", 
      accessor: "createdAt", 
      key: "createdAt", 
      render: acc => acc.createdAt ? new Date(acc.createdAt).toLocaleDateString() : "-" 
    },
    { header: "Status", accessor: "status", key: "status" },
    // {
    //   header: "Actions",
    //   key: "actions",
    //   render: acc => (
    //     <div className="btn-group btn-group-sm">
    //       <button
    //         className="btn btn-success"
    //         onClick={() => { setSelectedAccount(acc); setTxnType("Deposit"); setAmount(""); setError(""); setSuccessMsg(""); }}
    //       >
    //         Deposit
    //       </button>
    //       <button
    //         className="btn btn-danger"
    //         onClick={() => { setSelectedAccount(acc); setTxnType("Withdrawal"); setAmount(""); setError(""); setSuccessMsg(""); }}
    //       >
    //         Withdraw
    //       </button>
    //     </div>
    //   ),
    // },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}

      <main className="container py-4">
        <PageHeader
          title="Customer Accounts"
          description="Manage deposits and withdrawals for all bank accounts."
        >
          <div className="d-flex align-items-center gap-2">
            <div className="d-flex align-items-center gap-2" style={{ width: '250px' }}>
              <Form.Label htmlFor="statusFilter" className="mb-0">Filter by Status:</Form.Label>
              <Form.Select
                id="statusFilter"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="form-select form-select-sm"
              >
                <option value="Active">Active</option>
                <option value="Closed">Closed</option>
                <option value="Frozen">Frozen</option>
              </Form.Select>
            </div>
            <Link to="/admin/account-requests" className="btn btn-primary">
              <i className="bi bi-person-plus-fill me-2"></i> View New Account Requests
            </Link>
          </div>
        </PageHeader>

        {error && <Alert variant="danger" className="mx-4">{error}</Alert>}
        {successMsg && <Alert variant="success" className="mx-4">{successMsg}</Alert>}

        <div className="card m-4">
          <div className="card-body">
            <DataTable columns={columns} data={accounts} rowsPerPage={10} stickyHeader />
          </div>
        </div>

        {/* Transaction Modal
        <Modal show={!!selectedAccount} onHide={() => setSelectedAccount(null)} centered>
          <Form onSubmit={handleTransaction}>
            <Modal.Header closeButton>
              <Modal.Title>
                {txnType} - Account {selectedAccount?.accountNumber}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Form.Group className="mb-3">
                <Form.Label>Amount (₹)</Form.Label>
                <Form.Control
                  type="number"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  required
                  min="1"
                />
              </Form.Group>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setSelectedAccount(null)}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" disabled={loading || !amount}>
                {loading ? 'Processing...' : 'Confirm'}
              </Button>
            </Modal.Footer>
          </Form>
        </Modal> */}
      </main>
    </AppLayout>
  );
}
