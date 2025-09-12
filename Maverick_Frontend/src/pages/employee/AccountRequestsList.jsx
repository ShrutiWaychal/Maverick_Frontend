import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import EmptyState from "../../components/widgets/EmptyState";
import AccountRequestService from "../../services/AccountRequestService";
import { Alert, Button } from "react-bootstrap";

export default function AccountRequestsList() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  console.log("AccountRequestService:", AccountRequestService);

  // Format date to human-readable string
  const formatDate = (dateStr) => new Date(dateStr).toLocaleString();

  const fetchRequests = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await AccountRequestService.getPendingRequests();
      const mapped = response.data.map((req) => ({
        requestId: req.requestId,
        userId: req.userId || "-",
        username: req.username || "-",
        email: req.email || "-",
        accountType: req.accountType,
        branchName: req.branchName || req.ifscCode || "-",
        requestedOn: formatDate(req.requestedOn),
      }));
      setRequests(mapped);
    } catch (err) {
      console.error("Failed to fetch account requests:", err);
      setError("Could not retrieve pending account requests.");
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  const handleAction = async (action, requestId) => {
    setLoading(true);
    setError("");
    try {
      if (action === "approve") {
        await AccountRequestService.approveRequest(requestId);
      } else if (action === "reject") {
        await AccountRequestService.rejectRequest(requestId);
      }
      await fetchRequests();
    } catch (err) {
      console.error(`Failed to ${action} request:`, err);
      setError(
        `Failed to ${action} request: ` +
          (err.response?.data?.message || "Please try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { header: "Request ID", accessor: "requestId", key: "requestId" },
    { header: "User", accessor: "username", key: "username" },
    { header: "Email", accessor: "email", key: "email" },
    { header: "Account Type", accessor: "accountType", key: "accountType" },
    { header: "Branch", accessor: "branchName", key: "branchName" },
    { header: "Requested On", accessor: "requestedOn", key: "requestedOn" },
    {
      header: "Actions",
      render: (req) => (
        <div className="d-flex gap-2">
          <Button
            variant="success"
            size="sm"
            onClick={() => handleAction("approve", req.requestId)}
          >
            Approve
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => handleAction("reject", req.requestId)}
          >
            Reject
          </Button>
        </div>
      ),
    },
  ];

  return (
    <AppLayout>
      <PageHeader
        title="Account Requests"
        description="Review and process new account applications from customers."
      />

      <div className="card m-4">
        <div className="card-body">
          {loading && <SpinnerOverlay />}
          {error && <Alert variant="danger">{error}</Alert>}
          {requests.length > 0 ? (
            <DataTable columns={columns} data={requests} />
          ) : (
            !loading && (
              <EmptyState
                title="No Pending Requests"
                message="There are no new account requests to review at this time."
                icon="bi-check-circle"
              />
            )
          )}
        </div>
      </div>
    </AppLayout>
  );
}
