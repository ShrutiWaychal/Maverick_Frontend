import React, { useState, useEffect } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

// Import necessary services
import AccountService from "../../services/AccountService";
import BeneficiaryService from "../../services/BeneficiaryService";
import TransactionService from "../../services/TransactionService";
import UserService from "../../services/UserService";

export default function Transfers() {
  const [myAccounts, setMyAccounts] = useState([]);
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [loading, setLoading] = useState(true);

  // State for the form and messages
  const [formData, setFormData] = useState({
    fromAccountId: "",
    toBeneficiaryId: "",
    amount: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadPrerequisites = async () => {
      try {
        const profileRes = await UserService.getMyProfile();
        const userId = profileRes.data.userId;

        const [accountsRes, beneficiariesRes] = await Promise.all([
          AccountService.getMyAccounts(),
          BeneficiaryService.getBeneficiariesByUserId(userId),
        ]);

        setMyAccounts(accountsRes.data);
        setBeneficiaries(beneficiariesRes.data);
      } catch (err) {
        console.error("Failed to load transfer data:", err);
        setError("Could not load your account and beneficiary details.");
      } finally {
        setLoading(false);
      }
    };
    loadPrerequisites();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // --- Frontend Validation ---
    const { fromAccountId, toBeneficiaryId, amount } = formData;
    const selectedAccount = myAccounts.find(acc => acc.accountId === parseInt(fromAccountId));
    const selectedBeneficiary = beneficiaries.find(ben => ben.beneficiaryId === parseInt(toBeneficiaryId));

    if (!selectedAccount || !selectedBeneficiary || !amount) {
      setError("Please fill out all required fields.");
      setLoading(false);
      return;
    }
    if (parseFloat(amount) <= 0) {
      setError("Transfer amount must be greater than zero.");
      setLoading(false);
      return;
    }
    if (selectedAccount.balance < parseFloat(amount)) {
      setError("Insufficient funds in the selected account.");
      setLoading(false);
      return;
    }

    // --- Prepare Transaction DTO ---
    const transactionDTO = {
      accountId: parseInt(fromAccountId),
      transactionType: "TRANSFER",
      amount: parseFloat(amount),
      beneficiaryAccountNumber: selectedBeneficiary.accountNumber,
      transactionDate: new Date().toISOString().split('T')[0], // Today's date
       description: formData.description || `Transfer to ${selectedBeneficiary.accountNumber}`
    };

    try {
      await TransactionService.createTransaction(transactionDTO);
      setSuccess(`Successfully transferred ₹${parseFloat(amount).toFixed(2)} to ${selectedBeneficiary.name}.`);
      setFormData({ fromAccountId: "", toBeneficiaryId: "", amount: "", description: "" }); // Reset form
      
      const updatedAccountsRes = await AccountService.getMyAccounts();
      setMyAccounts(updatedAccountsRes.data);
    } catch (err) {
      console.error("Transfer failed:", err);
      setError(err.response?.data?.message || "An error occurred during the transfer.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && myAccounts.length === 0) {
    return <SpinnerOverlay />;
  }

  return (
    <AppLayout>
      <PageHeader
        title="Fund Transfer"
        description="Send money to your saved beneficiaries securely."
      />
      <div className="container-fluid px-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title mb-4">New Transfer</h5>
                
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>From Account</Form.Label>
                    <Form.Select name="fromAccountId" value={formData.fromAccountId} onChange={handleChange} required>
                      <option value="">Select your account...</option>
                      {myAccounts.map(acc => (
                        <option key={acc.accountId} value={acc.accountId}>
                          {acc.accountType} ({acc.accountNumber}) - Balance: ₹{acc.balance.toFixed(2)}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>To Beneficiary</Form.Label>
                    <Form.Select name="toBeneficiaryId" value={formData.toBeneficiaryId} onChange={handleChange} required>
                      <option value="">Select a beneficiary...</option>
                      {beneficiaries.map(ben => (
                        <option key={ben.beneficiaryId} value={ben.beneficiaryId}>
                          {ben.name} ({ben.accountNumber})
                        </option>
                      ))}
                    </Form.Select>
                    <Form.Text>
                      Don't see who you're looking for? <Link to="/customer/beneficiaries">Manage Beneficiaries</Link>
                    </Form.Text>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Amount (₹)</Form.Label>
                    <Form.Control type="number" name="amount" value={formData.amount} onChange={handleChange} placeholder="0.00" required />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Description (Optional)</Form.Label>
                    <Form.Control as="textarea" rows={2} name="description" value={formData.description} onChange={handleChange} placeholder="e.g., Rent payment" />
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="primary" type="submit" disabled={loading}>
                      {loading ? 'Sending...' : 'Send Money'}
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