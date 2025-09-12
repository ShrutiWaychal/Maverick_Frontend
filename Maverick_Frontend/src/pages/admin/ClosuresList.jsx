import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Alert, Button } from "react-bootstrap";
import AccountClosureService from "../../services/AccountClosureService";

export default function ClosuresList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [filterStatus, setFilterStatus] = useState("Pending");

  const fetchRequests = useCallback(async (status) => {
    setLoading(true);
    setError("");
    setSuccessMsg("");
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

  const handleApprove = async (requestId) => {
    setProcessingId(requestId);
    setError("");
    setSuccessMsg("");
    try {
      await AccountClosureService.approveClosure(requestId);
      setSuccessMsg(`Request ${requestId} approved. Account is now closed.`);
      fetchRequests(filterStatus);
    } catch (err) {
      console.error("Failed to approve request:", err);
      setError(err.response?.data?.message || "Failed to approve request.");
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (requestId) => {
    setProcessingId(requestId);
    setError("");
    setSuccessMsg("");
    try {
      await AccountClosureService.rejectClosure(requestId);
      setSuccessMsg(`Request ${requestId} rejected.`);
      fetchRequests(filterStatus);
    } catch (err) {
      console.error("Failed to reject request:", err);
      setError(err.response?.data?.message || "Failed to reject request.");
    } finally {
      setProcessingId(null);
    }
  };

  const columns = [
    { header: "Request ID", accessor: "requestId" },
    { header: "Account ID", accessor: "accountId" },
    { header: "Reason for Closure", accessor: "reason" },
    {
      header: "Date Requested",
      accessor: "requestDate",
      render: (row) =>
        row.requestDate ? new Date(row.requestDate).toLocaleDateString() : "",
    },
    { header: "Status", accessor: "status" },
    {
      header: "Actions",
      render: (row) => {
        if (row.status === "Pending") {
          return (
            <div className="btn-group btn-group-sm">
              <Button
                variant="success"
                size="sm"
                disabled={processingId === row.requestId}
                onClick={() => handleApprove(row.requestId)}
              >
                {processingId === row.requestId ? "Processing..." : "Approve"}
              </Button>
              <Button
                variant="danger"
                size="sm"
                disabled={processingId === row.requestId}
                onClick={() => handleReject(row.requestId)}
              >
                {processingId === row.requestId ? "Processing..." : "Reject"}
              </Button>
            </div>
          );
        } else {
          return <span className="text-muted">No actions</span>;
        }
      },
    },
  ];

  if (loading) return <SpinnerOverlay />;

  return (
    <AppLayout>
      <PageHeader
        title="Account Closure Requests"
        description="Approve or reject customer account closure requests."
      />

      <div className="card m-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0">Filter Requests</h5>
          <div className="d-flex align-items-center gap-2">
            <label htmlFor="statusFilter" className="form-label mb-0">
              Status:
            </label>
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
          <Alert variant="info">
            <i className="bi bi-info-circle-fill me-2"></i>
            Approve or reject requests submitted by customers.
          </Alert>

          {error && <Alert variant="danger">{error}</Alert>}
          {successMsg && <Alert variant="success">{successMsg}</Alert>}

          <DataTable columns={columns} data={requests} />
        </div>
      </div>
    </AppLayout>
  );
}
