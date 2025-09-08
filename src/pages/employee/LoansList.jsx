import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import LoanApplicationService from "../../services/LoanApplicationService";

export default function EmployeeLoansList() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  // A single handler for all actions to reduce code repetition
  const handleAction = async (action, applicationId) => {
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
      fetchApplications(filterStatus); 
    } catch (err) {
      console.error(`Failed to ${action} loan:`, err);
      alert(`Failed to ${action} loan: ` + (err.response?.data?.message || "Please try again."));
      setLoading(false); 
    }
  };

  const columns = [
    { header: "App ID", accessor: "applicationId", key: "applicationId" },
    { header: "User ID", accessor: "userId", key: "userId" },
    { header: "Loan ID", accessor: "loanId", key: "loanId" },
    { header: "Amount", accessor: "requestedAmount", key: "requestedAmount", render: (app) => `₹${app.requestedAmount.toFixed(2)}` },
    { header: "Purpose", accessor: "purpose", key: "purpose" },
    { header: "Applied On", accessor: "appliedOn", key: "appliedOn" },
    { header: "Status", accessor: "status", key: "status" },
    {
      header: "Actions",
      render: (app) => (
        <div className="d-flex gap-2">
          {app.status === 'Pending' && (
            <>
              <button className="btn btn-sm btn-success" onClick={() => handleAction('approve', app.applicationId)}>
                Approve
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => handleAction('reject', app.applicationId)}>
                Reject
              </button>
            </>
          )}
          {app.status === 'Approved' && (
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
        title="Manage Loan Applications"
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