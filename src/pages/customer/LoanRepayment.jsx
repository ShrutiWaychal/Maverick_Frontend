import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";
import LoanApplicationService from "../../services/LoanApplicationService";
import LoanRepaymentService from "../../services/LoanRepaymentService";
import UserService from "../../services/UserService";
import { useNavigate } from "react-router-dom"; 

export default function LoanRepayment() {
  const [repayableLoans, setRepayableLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    applicationId: "",
    amountPaid: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  // --- Solution: Moved fetch function outside of useEffect ---
  const fetchRepayableLoans = useCallback(async () => {
    try {
      const profileRes = await UserService.getMyProfile();
      const userId = profileRes.data.userId;
      const applicationsRes = await LoanApplicationService.getApplicationsByUser(userId);
      
      const filteredLoans = applicationsRes.data.filter(
        app => app.status === 'Approved' || app.status === 'Disbursed'
      );
      setRepayableLoans(filteredLoans);
      setError(""); // Clear any previous errors on successful fetch
    } catch (err) {
      setError("Could not load your list of active loans.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRepayableLoans();
  }, [fetchRepayableLoans]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (!formData.applicationId || !formData.amountPaid) {
      setError("Please select a loan and enter a payment amount.");
      setLoading(false);
      return;
    }
    
    const repaymentData = {
      applicationId: parseInt(formData.applicationId),
      amountPaid: parseFloat(formData.amountPaid),
      paymentDate: new Date().toISOString().split('T')[0],
    };

    try {
      await LoanRepaymentService.addRepayment(repaymentData);
      setSuccess(`Your payment of ₹${repaymentData.amountPaid.toFixed(2)} has been successfully processed! Redirecting you...`);
      setFormData({ applicationId: "", amountPaid: "" });
      
      await fetchRepayableLoans();

      setTimeout(() => {
        navigate("/customer/my-loans");
      }, 3000);

    } catch (err) {
      setError(err.response?.data?.message || "An error occurred while processing your payment.");
    } finally {
      setLoading(false);
    }
  };

  const isFormDisabled = success !== "";

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Make a Loan Repayment"
        description="Select one of your active loans to make a payment."
      />
      <div className="container-fluid px-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title mb-4">New Repayment</h5>
                
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Select Loan to Repay</Form.Label>
                    <Form.Select name="applicationId" value={formData.applicationId} onChange={handleChange} required disabled={isFormDisabled}>
                      <option value="">Select an active loan...</option>
                      {repayableLoans.map(loan => (
                        <option key={loan.applicationId} value={loan.applicationId}>
                          Loan App #{loan.applicationId} - (Amount: ₹{loan.requestedAmount})
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Payment Amount (₹)</Form.Label>
                    <Form.Control type="number" name="amountPaid" value={formData.amountPaid} onChange={handleChange} placeholder="0.00" required disabled={isFormDisabled} />
                  </Form.Group>

                  <div className="d-grid">
                    <Button variant="success" type="submit" disabled={loading || isFormDisabled}>
                      {loading ? 'Processing...' : 'Pay Now'}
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