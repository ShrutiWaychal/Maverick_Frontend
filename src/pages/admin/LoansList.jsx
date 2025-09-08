import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import LoanService from "../../services/LoanService";
import { Modal, Button, Form } from "react-bootstrap"; // Using react-bootstrap for modals

// A simplified form component defined within this file for adding loans
const LoanProductForm = ({ onSubmit, onCancel }) => {
  const [loanType, setLoanType] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenureMonths, setTenureMonths] = useState(""); // Change the state variable name
  const [status, setStatus] = useState("Active");
    const [localError, setLocalError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedTenureMonths = parseInt(tenureMonths, 10);
    if (isNaN(parsedTenureMonths) || parsedTenureMonths <= 0) {
      alert("Tenure must be a positive number.");
      return;
    }

    onSubmit({ 
      loanType, 
      interestRate: parseFloat(interestRate), 
      tenureMonths: parsedTenureMonths, // Corrected the key name
      status 
    });
  };
  return (
    <Modal show onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title>Add New Loan Product</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Loan Type</Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g., Personal Loan"
              value={loanType}
              onChange={(e) => setLoanType(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Interest Rate (%)</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              placeholder="e.g., 8.5"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              required
            />
          </Form.Group>

          {/* --- NEW FIELD FOR TENURE --- */}
          <Form.Group className="mb-3">
            <Form.Label>Tenure (Months)</Form.Label>
            <Form.Control
              type="number"
              min="1" // Ensure a positive value
              placeholder="e.g., 60"
              value={tenureMonths}
              onChange={(e) => setTenureMonths(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </Form.Select>
          </Form.Group>
          <div className="d-flex justify-content-end gap-2 mt-4">
            <Button variant="secondary" onClick={onCancel}>Cancel</Button>
            <Button variant="primary" type="submit">Save Loan</Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default function LoansList() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // State for interest rate update modal
  const [isInterestModalOpen, setIsInterestModalOpen] = useState(false);
  const [editingLoan, setEditingLoan] = useState(null);
  const [newRate, setNewRate] = useState("");

  const fetchLoans = useCallback(async () => {
    setLoading(true);
    try {
      const response = await LoanService.getAllLoans();
      setLoans(response.data);
      setError("");
    } catch (err) {
      console.error("Failed to fetch loans:", err);
      setError("Could not retrieve the list of loans.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLoans();
  }, [fetchLoans]);

const handleSaveLoan = async (loanData) => {
    setLoading(true);
    try {
      // The loanData object here must contain 'tenure'
      // Example: { loanType: "Personal Loan", interestRate: 8.5, tenure: 60, status: "Active" }
      await LoanService.addLoan(loanData);
      setIsAddModalOpen(false);
      fetchLoans(); // Refresh list
    } catch (err) {
      console.error("Failed to save loan:", err);
      // The error you're seeing comes from this line
      alert("Failed to save loan: " + (err.response?.data?.message || "Please try again."));
      setLoading(false);
    }
  };

  const handleOpenInterestModal = (loan) => {
    setEditingLoan(loan);
    setNewRate(loan.interestRate);
    setIsInterestModalOpen(true);
  };

  const handleUpdateInterestRate = async () => {
    if (!editingLoan || !newRate) return;
    setLoading(true);
    try {
      await LoanService.updateInterestRate(editingLoan.loanId, parseFloat(newRate));
      setIsInterestModalOpen(false);
      fetchLoans(); // Refresh list
    } catch (err) {
      console.error("Failed to update rate:", err);
      alert("Failed to update interest rate: " + (err.response?.data?.message || "Please try again."));
      setLoading(false);
    }
  };

  const columns = [
    { header: "Loan Type", accessor: "loanType" },
    { header: "Interest Rate", render: (loan) => `${loan.interestRate.toFixed(2)}%` },
    { header: "Status", accessor: "status" },
    {
      header: "Actions",
      render: (loan) => (
        <button className="btn btn-sm btn-outline-primary" onClick={() => handleOpenInterestModal(loan)}>
          <i className="bi bi-percent"></i> Update Rate
        </button>
      ),
    },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Loan Products Management"
        description="Define and manage the loan products offered by the bank."
      />

      <div className="card m-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0">All Loan Products</h5>
          <button className="btn btn-primary" onClick={() => setIsAddModalOpen(true)}>
            <i className="bi bi-plus-lg"></i> Add New Loan
          </button>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={loans} />
          )}
        </div>
      </div>

      {isAddModalOpen && (
        <LoanProductForm
          onSubmit={handleSaveLoan}
          onCancel={() => setIsAddModalOpen(false)}
        />
      )}
      
      {isInterestModalOpen && editingLoan && (
         <Modal show onHide={() => setIsInterestModalOpen(false)} centered>
            <Modal.Header closeButton>
                <Modal.Title>Update Interest Rate for {editingLoan.loanType}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form.Group>
                    <Form.Label>New Interest Rate (%)</Form.Label>
                    <Form.Control 
                        type="number"
                        step="0.01"
                        value={newRate}
                        onChange={(e) => setNewRate(e.target.value)}
                    />
                </Form.Group>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={() => setIsInterestModalOpen(false)}>Cancel</Button>
                <Button variant="primary" onClick={handleUpdateInterestRate}>Save Changes</Button>
            </Modal.Footer>
         </Modal>
      )}

    </AppLayout>
  );
}
