import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import EmptyState from "../../components/widgets/EmptyState";
import { Alert } from "react-bootstrap";
import AuditLogService from "../../services/AuditLogService";

export default function AuditLogsList() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [filters, setFilters] = useState({
    userId: "",
    keyword: "",
    from: "",
    to: "",
  });

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // Convert date to yyyy-MM-dd for backend
  const encodeDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return d.toISOString().split("T")[0]; // yyyy-MM-dd
  };

  const applyFilters = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      let response;

      if (filters.userId) {
        response = await AuditLogService.getLogsByUserId(filters.userId);
      } else if (filters.keyword) {
        response = await AuditLogService.getLogsByKeyword(filters.keyword);
      } else if (filters.from && filters.to) {
        const fromDate = encodeDate(filters.from);
        const toDate = encodeDate(filters.to);
        response = await AuditLogService.getLogsBetween(fromDate, toDate);
      } else {
        response = await AuditLogService.getAllLogs();
      }

      setLogs(response.data);
    } catch (err) {
      console.error("Failed to fetch audit logs:", err);
      setError("Failed to retrieve audit logs. Please check your backend or filters.");
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const resetFilters = () => {
    setFilters({ userId: "", keyword: "", from: "", to: "" });
    setError("");
  };

  const columns = [
    { header: "Log ID", accessor: "logId" },
    { header: "User ID", accessor: "userId" },
    { header: "Action", accessor: "action" },
    { 
      header: "Timestamp", 
      accessor: "logTime", 
      render: log => new Date(log.logTime).toLocaleString()
    },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Audit Logs"
        description="Monitor significant user actions and system events for security and compliance."
      />

      <div className="card m-4">
        <div className="card-header">
          <h5 className="card-title">Search Audit Logs</h5>
          <div className="row g-2 align-items-end">
            <div className="col-md-3">
              <label className="form-label">By User ID</label>
              <input
                type="number"
                name="userId"
                className="form-control"
                value={filters.userId}
                onChange={handleFilterChange}
                placeholder="Enter User ID"
              />
            </div>
            <div className="col-md-3">
              <label className="form-label">By Keyword</label>
              <input
                type="text"
                name="keyword"
                className="form-control"
                value={filters.keyword}
                onChange={handleFilterChange}
                placeholder="e.g., login, delete"
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">From Date</label>
              <input
                type="date"
                name="from"
                className="form-control"
                value={filters.from}
                onChange={handleFilterChange}
              />
            </div>
            <div className="col-md-2">
              <label className="form-label">To Date</label>
              <input
                type="date"
                name="to"
                className="form-control"
                value={filters.to}
                onChange={handleFilterChange}
              />
            </div>
            <div className="col-md-2 d-flex gap-2">
              <button className="btn btn-primary w-100" onClick={applyFilters}>
                Search
              </button>
              <button className="btn btn-secondary w-100" onClick={resetFilters}>
                Reset
              </button>
            </div>
          </div>
        </div>
        <div className="card-body">
          {error && <Alert variant="danger">{error}</Alert>}

          {logs.length === 0 && !loading && !error ? (
            <EmptyState
              title="No Logs Found"
              message="No audit logs match your search criteria."
              icon="bi bi-x-circle"
            />
          ) : (
            <DataTable columns={columns} data={logs} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}
