import React, { useState, useEffect } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import LoanService from "../../services/LoanService";
import LoanApplicationService from "../../services/LoanApplicationService";
import UserService from "../../services/UserService";

export default function ApplyForLoan() {
  const [availableLoans, setAvailableLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    loanId: "",
    requestedAmount: "",
    purpose: "", // 1. Add 'purpose' to the form state
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPrerequisites = async () => {
      try {
        const [loansResponse, profileResponse] = await Promise.all([
            LoanService.getLoansByStatus("Active"),
            UserService.getMyProfile()
        ]);
        
        setAvailableLoans(loansResponse.data);
        setUserId(profileResponse.data.userId);
      } catch (err) {
        setError("Could not load the necessary information for this page.");
      } finally {
        setLoading(false);
      }
    };
    fetchPrerequisites();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!formData.loanId || !formData.requestedAmount || !formData.purpose) {
      setError("Please fill out all fields.");
      setLoading(false);
      return;
    }

    const applicationData = {
      userId: userId,
      loanId: parseInt(formData.loanId),
      requestedAmount: parseFloat(formData.requestedAmount),
      purpose: formData.purpose, // 2. Include 'purpose' in the submitted data
      status: "Pending",
    };

    try {
      await LoanApplicationService.applyLoan(applicationData);
      setSuccess("Your loan application has been submitted successfully! You will be redirected to your loans page.");
      setTimeout(() => navigate("/customer/my-loans"), 3000);
    } catch (err) {
      console.error("Loan application failed:", err);
      setError(err.response?.data?.message || "An error occurred while submitting your application.");
    } finally {
      setLoading(false);
    }
  };

  const isFormDisabled = success !== "";

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Apply for a Loan"
        description="Choose a loan product and fill out the form to submit your application."
      />
      <div className="container-fluid px-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title mb-4">New Loan Application</h5>
                
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Choose Loan Type</Form.Label>
                    <Form.Select name="loanId" value={formData.loanId} onChange={handleChange} required disabled={isFormDisabled}>
                      <option value="">Select a loan product...</option>
                      {availableLoans.map(loan => (
                        <option key={loan.loanId} value={loan.loanId}>
                          {loan.loanType} (Interest Rate: {loan.interestRate.toFixed(2)}%)
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Requested Amount (₹)</Form.Label>
                    <Form.Control type="number" name="requestedAmount" value={formData.requestedAmount} onChange={handleChange} placeholder="e.g., 50000" required disabled={isFormDisabled} />
                  </Form.Group>

                  {/* 3. Add the new 'Purpose' text area to the form */}
                  <Form.Group className="mb-3">
                    <Form.Label>Purpose of Loan</Form.Label>
                    <Form.Control as="textarea" rows={3} name="purpose" value={formData.purpose} onChange={handleChange} placeholder="e.g., For personal expenses, home renovation, etc." required disabled={isFormDisabled} />
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="primary" type="submit" disabled={loading || isFormDisabled}>
                      {loading ? 'Submitting...' : 'Submit Application'}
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