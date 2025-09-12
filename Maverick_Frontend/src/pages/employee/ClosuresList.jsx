import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import AccountClosureService from "../../services/AccountClosureService";

export default function EmployeeClosuresList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Default to showing pending requests as they need the most attention
  const [filterStatus, setFilterStatus] = useState("Pending");

  const fetchRequests = useCallback(async (status) => {
    setLoading(true);
    setError("");
    try {
      const response = await AccountClosureService.getRequestsByStatus(status);
      setRequests(response.data);
    } catch (err) {
      console.error("Failed to fetch closure requests:", err);
      setError(`Could not retrieve requests with status "${status}".`);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests(filterStatus);
  }, [filterStatus, fetchRequests]);

  const columns = [
    { header: "Request ID", accessor: "requestId", key: "requestId" },
    { header: "Account ID", accessor: "accountId", key: "accountId" },
    { header: "Reason for Closure", accessor: "reason", key: "reason" },
    { header: "Date Requested", accessor: "requestDate", key: "requestDate" },
    { header: "Status", accessor: "status", key: "status" },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Account Closure Requests"
        description="Review customer requests to close their bank accounts."
      />

      <div className="card m-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0">Filter Requests</h5>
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
            </select>
          </div>
        </div>
        <div className="card-body">
            <div className="alert alert-info" role="alert">
                <i className="bi bi-info-circle-fill me-2"></i>
                This is a read-only view for reviewing customer requests.
            </div>
          {error ? (
            <div className="alert alert-danger mt-3">{error}</div>
          ) : (
            <DataTable columns={columns} data={requests} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}