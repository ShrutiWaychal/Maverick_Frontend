import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import EmptyState from "../../components/widgets/EmptyState";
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
        const fromISO = new Date(filters.from).toISOString();
        const toISO = new Date(filters.to).toISOString();
        response = await AuditLogService.getLogsBetween(fromISO, toISO);
      } else {
        // If no filter is applied, fetch all logs
        response = await AuditLogService.getAllLogs();
      }
      setLogs(response.data);
    } catch (err) {
      console.error("Failed to filter audit logs:", err);
      setError("Failed to retrieve audit logs for the selected filter.");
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
    { header: "Timestamp", accessor: "logTime", render: (log) => new Date(log.logTime).toLocaleString() },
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
              <input type="number" name="userId" className="form-control" value={filters.userId} onChange={handleFilterChange} placeholder="Enter User ID" />
            </div>
            <div className="col-md-3">
              <label className="form-label">By Keyword in Action</label>
              <input type="text" name="keyword" className="form-control" value={filters.keyword} onChange={handleFilterChange} placeholder="e.g., 'login', 'delete'" />
            </div>
            <div className="col-md-2">
              <label className="form-label">From Date</label>
              <input type="date" name="from" className="form-control" value={filters.from} onChange={handleFilterChange} />
            </div>
            <div className="col-md-2">
              <label className="form-label">To Date</label>
              <input type="date" name="to" className="form-control" value={filters.to} onChange={handleFilterChange} />
            </div>
            <div className="col-md-2 d-flex gap-2">
              <button className="btn btn-primary w-100" onClick={applyFilters}>Search</button>
              <button className="btn btn-secondary w-100" onClick={resetFilters}>Reset</button>
            </div>
          </div>
        </div>
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}
          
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