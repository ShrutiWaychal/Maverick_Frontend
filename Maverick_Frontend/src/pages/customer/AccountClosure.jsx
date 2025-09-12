import React, { useState, useEffect } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";

import AccountService from "../../services/AccountService";
import AccountClosureService from "../../services/AccountClosureService";

export default function AccountClosure() {
  const [myAccounts, setMyAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({ accountId: "", reason: "" });
  const [selectedAccountBalance, setSelectedAccountBalance] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const response = await AccountService.getMyAccounts();
        // Filter for only active accounts, as you can't close an already closed account
        const activeAccounts = response.data.filter(acc => acc.status === 'Active');
        setMyAccounts(activeAccounts);
      } catch (err) {
        console.error("Failed to fetch accounts:", err);
        setError("Could not load your account information.");
      } finally {
        setLoading(false);
      }
    };
    fetchAccounts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // When an account is selected, update the balance for our check
    if (name === "accountId") {
      const selectedAccount = myAccounts.find(acc => acc.accountId === parseInt(value));
      setSelectedAccountBalance(selectedAccount ? selectedAccount.balance : null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!formData.accountId || !formData.reason) {
      setError("Please select an account and provide a reason.");
      setLoading(false);
      return;
    }

    if (selectedAccountBalance !== 0) {
      setError("Account balance must be zero before you can request closure. Please transfer any remaining funds.");
      setLoading(false);
      return;
    }

    const closureRequest = {
      accountId: parseInt(formData.accountId),
      reason: formData.reason,
      status: "Pending", // Status is set to Pending on creation
    };

    try {
      await AccountClosureService.requestClosure(closureRequest);
      setSuccess("Your account closure request has been submitted successfully. An employee will review it shortly.");
    } catch (err) {
      console.error("Failed to submit closure request:", err);
      setError(err.response?.data?.message || "An error occurred while submitting your request.");
    } finally {
      setLoading(false);
    }
  };
  
  const isFormDisabled = success !== ""; // Disable form after successful submission

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Account Closure Request"
        description="Submit a formal request to close one of your bank accounts."
      />
      <div className="container-fluid px-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title mb-4">Closure Request Form</h5>
                
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                {/* Warning message about account balance */}
                {selectedAccountBalance !== null && selectedAccountBalance !== 0 && (
                    <Alert variant="warning">
                        <strong>Warning:</strong> This account has a balance of ₹{selectedAccountBalance.toFixed(2)}. Please ensure the balance is zero before submitting a closure request.
                    </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Select Account to Close</Form.Label>
                    <Form.Select name="accountId" value={formData.accountId} onChange={handleChange} required disabled={isFormDisabled}>
                      <option value="">Select an account...</option>
                      {myAccounts.map(acc => (
                        <option key={acc.accountId} value={acc.accountId}>
                          {acc.accountType} ({acc.accountNumber})
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Reason for Closure</Form.Label>
                    <Form.Control as="textarea" rows={3} name="reason" value={formData.reason} onChange={handleChange} required disabled={isFormDisabled} />
                  </Form.Group>

                  <div className="d-grid">
                    <Button 
                      variant="danger" 
                      type="submit" 
                      disabled={loading || selectedAccountBalance !== 0 || isFormDisabled}
                    >
                      {loading ? 'Submitting...' : 'Submit Closure Request'}
                    </Button>
                  </div>
                </Form>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </AppLayout>
  );
}