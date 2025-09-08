// src/pages/customer/MyAccounts.jsx

import React, { useState, useEffect } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import AccountService from "../../services/AccountService";
import { Modal, Button, Form, Row, Col, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";


export default function MyAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();


  // State for the statement download modal
  const [showStatementModal, setShowStatementModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [statementParams, setStatementParams] = useState({ from: '', to: '' });
  const [modalError, setModalError] = useState("");

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await AccountService.getMyAccounts();
        setAccounts(response.data);
      } catch (err) {
        console.error("Failed to fetch accounts:", err);
        setError("Could not load your account information.");
      } finally {
        setLoading(false);
      }
    };
    fetchAccounts();
  }, []);

  const openStatementModal = (account) => {
    setSelectedAccount(account);
    setStatementParams({ from: '', to: '' });
    setModalError("");
    setShowStatementModal(true);
  };

  const handleStatementParamsChange = (e) => {
    setStatementParams({ ...statementParams, [e.target.name]: e.target.value });
  };

  const handleDownloadStatement = async () => {
    setModalError("");
    if (!statementParams.from || !statementParams.to) {
      setModalError("Please select both a start and end date.");
      return;
    }
    
    setLoading(true);

    try {
      const response = await AccountService.getAccountStatement(
        selectedAccount.accountId,
        statementParams.from,
        statementParams.to,
        "pdf"
      );

      // Create a Blob from the PDF stream
      const file = new Blob([response.data], { type: 'application/pdf' });
      // Build a URL from the file
      const fileURL = URL.createObjectURL(file);
      // Create a temporary link to trigger the download
      const link = document.createElement('a');
      link.href = fileURL;
      link.download = `Account-Statement-${selectedAccount.accountNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setShowStatementModal(false); // Close modal on success
    } catch (err) {
      console.error("Failed to download statement:", err);
      setModalError("Could not generate your statement. Please try again or adjust your date range.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && accounts.length === 0) {
    return <SpinnerOverlay />;
  }

  return (
    <AppLayout>
      <PageHeader
        title="My Accounts"
        description="View your account details and download statements."
      />

      {error ? (
        <div className="alert alert-danger mx-4">{error}</div>
      ) : (
        <div className="container-fluid px-4">
          <div className="row g-4">
            {accounts.map((account) => (
              <div className="col-md-6" key={account.accountId}>
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h5 className="card-title">{account.accountType} Account</h5>
                        <h6 className="card-subtitle mb-2 text-muted">{account.accountNumber}</h6>
                      </div>
                      <span className={`badge bg-${account.status === 'Active' ? 'success' : 'secondary'}`}>
                        {account.status}
                      </span>
                    </div>
                    <div className="mt-3">
                      <p className="mb-1 small text-muted">Current Balance</p>
                      <h2 className="display-5 fw-bold">₹{account.balance.toFixed(2)}</h2>
                    </div>
                  </div>
<div className="card-footer bg-white border-0 d-flex justify-content-end gap-2">
  <button
    className="btn btn-outline-primary"
    onClick={() => navigate(`/customer/accounts/${account.accountId}`)}
  >
    View Details
  </button>
  <button
    className="btn btn-primary"
    onClick={() => openStatementModal(account)}
  >
    Download Statement
  </button>
</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Account Statement Modal */}
      {selectedAccount && (
        <Modal show={showStatementModal} onHide={() => setShowStatementModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Generate Statement</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Select a date range for your statement for account <strong>{selectedAccount.accountNumber}</strong>.</p>
            {modalError && <Alert variant="danger">{modalError}</Alert>}
            <Row>
              <Col>
                <Form.Group>
                  <Form.Label>Start Date</Form.Label>
                  <Form.Control type="date" name="from" value={statementParams.from} onChange={handleStatementParamsChange} />
                </Form.Group>
              </Col>
              <Col>
                <Form.Group>
                  <Form.Label>End Date</Form.Label>
                  <Form.Control type="date" name="to" value={statementParams.to} onChange={handleStatementParamsChange} />
                </Form.Group>
              </Col>
            </Row>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowStatementModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleDownloadStatement} disabled={loading}>
              {loading ? 'Generating...' : 'Generate PDF'}
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </AppLayout>
  );
}