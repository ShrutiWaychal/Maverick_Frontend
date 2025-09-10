// File: src/components/pages/OpenAccount.jsx

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import BranchService from "../../services/BranchService";
import UserService from "../../services/UserService";
import AccountRequestService from "../../services/AccountRequestService";
import PageHeader from "../../components/layout/PageHeader";
import { Form, Button, Row, Col, Alert, Spinner } from "react-bootstrap";

export default function OpenAccount() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({ accountType: "Savings", ifscCode: "" });
  const navigate = useNavigate();

  useEffect(() => {
    // Check if a token exists in local storage
    const token = localStorage.getItem("token");
    if (!token) {
      // Redirect to the login page if the user is not authenticated
      navigate("/login");
      return;
    }

    const fetchPrerequisites = async () => {
      setError("");
      setSuccess("");
      setLoading(true);
      try {
        const branchesRes = await BranchService.getAllBranches();
        setBranches(branchesRes.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load the necessary information for this page.");
      } finally {
        setLoading(false);
      }
    };
    fetchPrerequisites();
  }, [navigate]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!formData.accountType || !formData.ifscCode) {
      setError("Please select both an account type and a branch.");
      setLoading(false);
      return;
    }

    try {
      const requestData = {
        accountType: formData.accountType,
        ifscCode: formData.ifscCode,
      };
      await AccountRequestService.submitAccountRequest(requestData);
      setSuccess("Your account request has been submitted successfully! An employee will review it shortly.");
      setFormData({ accountType: "Savings", ifscCode: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit request.");
    } finally {
      setLoading(false);
    }
  };

  const isFormDisabled = success !== "";

  if (loading || branches.length === 0) {
    return <SpinnerOverlay />;
  }

  return (
    <AppLayout>
      <PageHeader
        title="Open a New Account"
        description="Request a new bank account by selecting your preferred type and branch."
      />
      <div className="container-fluid px-4">
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <div className="card shadow-sm">
              <div className="card-body p-4">
                <h5 className="card-title mb-4">Account Request Form</h5>
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Account Type</Form.Label>
                      <Form.Select name="accountType" value={formData.accountType} onChange={handleChange} required disabled={isFormDisabled}>
                        <option value="Savings">Savings</option>
                        <option value="Current">Current</option>
                        <option value="Business">Business</option>
                      </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Select Branch</Form.Label>
                    <Form.Select name="ifscCode" value={formData.ifscCode} onChange={handleChange} required disabled={isFormDisabled}>
                      <option value="">Select a branch...</option>
                      {branches.map(branch => (
                        <option key={branch.ifscCode} value={branch.ifscCode}>
                          {branch.branchName} ({branch.ifscCode})
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                  <div className="d-grid">
                    <Button variant="primary" type="submit" disabled={loading || isFormDisabled}>
                      {loading ? <Spinner size="sm" /> : "Submit Request"}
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

