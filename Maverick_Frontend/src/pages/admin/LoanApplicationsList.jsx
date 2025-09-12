import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import LoanApplicationService from "../../services/LoanApplicationService";

export default function LoanApplicationsList() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Default to showing pending applications as they need action
  const [filterStatus, setFilterStatus] = useState("Pending");

  const fetchApplications = useCallback(async (status) => {
    setLoading(true);
    setError("");
    try {
      const response = await LoanApplicationService.getApplicationsByStatus(status);
      setApplications(response.data);
    } catch (err) {
      console.error("Failed to fetch loan applications:", err);
      setError(`Could not retrieve applications with status "${status}".`);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications(filterStatus);
  }, [filterStatus, fetchApplications]);

  // --- Action Handlers ---

  const handleAction = async (action, applicationId) => {
    // A single handler for all actions to reduce code repetition
    setLoading(true);
    try {
      switch (action) {
        case 'approve':
          await LoanApplicationService.approveLoan(applicationId);
          break;
        case 'reject':
          await LoanApplicationService.rejectLoan(applicationId);
          break;
        case 'disburse':
          await LoanApplicationService.disburseLoan(applicationId);
          break;
        default:
          throw new Error("Invalid action");
      }
      fetchApplications(filterStatus); // Refresh the list after action
    } catch (err) {
      console.error(`Failed to ${action} loan:`, err);
      alert(`Failed to ${action} loan: ` + (err.response?.data?.message || "Please try again."));
      setLoading(false); // Stop loading only on error
    }
  };

  const columns = [
    { header: "App ID", accessor: "applicationId" },
    { header: "User ID", accessor: "userId" },
    { header: "Loan ID", accessor: "loanId" },
    { header: "Amount", accessor: "requestedAmount", render: (app) => `₹${app.requestedAmount.toFixed(2)}` },
    { header: "Purpose", accessor: "purpose" },
    { header: "Applied On", accessor: "appliedOn" },
    { header: "Status", accessor: "status" },
   {
  header: "Actions",
  render: (app) => (
    <div className="d-flex gap-2">
      {app.status === 'Pending' && ( // This is the crucial check
        <>
          <button className="btn btn-sm btn-success" onClick={() => handleAction('approve', app.applicationId)}>
            Approve
          </button>
          <button className="btn btn-sm btn-danger" onClick={() => handleAction('reject', app.applicationId)}>
            Reject
          </button>
        </>
      )}
      {app.status === 'Approved' && ( // Only show Disburse for Approved
        <button className="btn btn-sm btn-primary" onClick={() => handleAction('disburse', app.applicationId)}>
          Disburse
        </button>
      )}
    </div>
  ),
},
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Loan Applications"
        description="Review, approve, and manage all customer loan applications."
      />

      <div className="card m-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0">Filter Applications</h5>
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="statusFilter" className="form-label mb-0">Status:</label>
            <select
              id="statusFilter"
              className="form-select w-auto"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Disbursed">Disbursed</option>
            </select>
          </div>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={applications} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}