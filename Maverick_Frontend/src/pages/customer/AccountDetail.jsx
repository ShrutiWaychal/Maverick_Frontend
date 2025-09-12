import React, { useState, useEffect, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import DataTable from "../../components/common/DataTable";
import { Alert, Button, Row, Col, Form } from "react-bootstrap";
import AccountService from "../../services/AccountService";
import TransactionService from "../../services/TransactionService";

export default function AccountDetail() {
  const { accountId } = useParams();
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const refreshAccountDetails = useCallback(async () => {
    // This function is correct and does not need changes
    if (!accountId) return;
    try {
      setLoading(true);
      const [accRes, txRes] = await Promise.all([
        AccountService.getMyAccount(accountId),
        TransactionService.getTransactionsByAccountId(accountId),
      ]);
      const sortedTransactions = txRes.data.sort((a, b) => new Date(b.transactionDate) - new Date(a.transactionDate));
      setAccount(accRes.data);
      setTransactions(sortedTransactions);
    } catch (err) {
      setError("Failed to load account details.");
    } finally {
      setLoading(false);
    }
  }, [accountId]);

  useEffect(() => {
    refreshAccountDetails();
  }, [refreshAccountDetails]);

  // THIS IS THE CORRECTED FUNCTION
  const handleTransaction = async (type) => {
    setError("");
    setSuccess("");
    if (!amount || parseFloat(amount) <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }
    
    setLoading(true);
    
    // We build the complete DTO that the backend's /add endpoint expects
    const transactionDTO = {
      accountId: parseInt(accountId),
      amount: parseFloat(amount),
      transactionDate: new Date().toISOString().split('T')[0], // format: YYYY-MM-DD
      transactionType: type.toUpperCase(), // "DEPOSIT" or "WITHDRAWAL"
      description: type.toUpperCase(),
    };

    try {
      // We now call the single, correct 'createTransaction' method for all types
      await TransactionService.createTransaction(transactionDTO);
      
      setSuccess(`✅ ${type} of ₹${transactionDTO.amount.toFixed(2)} was successful!`);
      setAmount(""); // Clear the input field
      refreshAccountDetails(); // Refresh all data on the page
    } catch (err) {
      console.error(`${type} failed:`, err);
      setError(err.response?.data?.message || `An error occurred during the ${type.toLowerCase()}.`);
    } finally {
      setLoading(false);
    }
  };

  const txColumns = [
    { header: "Date", accessor: "transactionDate", key: "transactionDate" },
    { header: "Description", accessor: "description", key: "description" },
    { header: "Amount (₹)", accessor: "amount", key: "amount", render: (txn) => `₹${txn.amount?.toFixed(2)}` },
  ];

  if (loading && !account) {
    return <SpinnerOverlay />;
  }

  return (
    <AppLayout>
      <PageHeader
        title={account ? `${account.accountType} Account` : "Account Details"}
        description={account ? `Details for account ending in ${account.accountNumber.slice(-4)}` : ""}
      >
        <Link to="/customer/my-accounts" className="btn btn-outline-secondary">
          Back to All Accounts
        </Link>
      </PageHeader>
      
      <div className="container-fluid px-4">
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        {account && (
  <div className="card mb-4 shadow-sm">
    <div className="card-body">
      <Row>

        <Col>
          <p className="text-muted mb-1">Current Balance</p>
          <h3 className="fw-bold">₹{account.balance?.toFixed(2)}</h3>
        </Col>
      </Row>
      <Row className="mt-2">
        <Col>
          <p className="text-muted mb-1">Account Number</p>
          <h5>{account.accountNumber}</h5>
        </Col>
                        <Col>
          <p className="text-muted mb-1">Branch Name</p>
          <h5>{account.branchName}</h5>
        </Col>
        <Col>
          <p className="text-muted mb-1">Status</p>
          <h5><span className={`badge bg-success`}>{account.status}</span></h5>
        </Col>
        <Col>
          <p className="text-muted mb-1">IFSC Code</p>
          <h5>{account.ifscCode}</h5>
        </Col>

      </Row>
    </div>
  </div>
)}

      

        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Quick Actions</h5>
            <Row className="g-3 align-items-center">
              <Col md={4}>
                <Form.Control type="number" placeholder="Enter amount" value={amount} onChange={(e) => setAmount(e.target.value)} min="1" disabled={loading} />
              </Col>
              <Col md={8} className="d-flex gap-2">
                <Button variant="success" onClick={() => handleTransaction('DEPOSIT')} disabled={loading || !amount}>Deposit</Button>
                <Button variant="danger" onClick={() => handleTransaction('WITHDRAWAL')} disabled={loading || !amount}>Withdraw</Button>
              </Col>
            </Row>
          </div>
        </div>

        <div className="card shadow-sm">
            <div className="card-body">
                <h5 className="card-title">Transaction History</h5>
                <DataTable columns={txColumns} data={transactions} />
            </div>
        </div>
      </div>
    </AppLayout>
  );
}