import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import BranchService from "../../services/BranchService";

export default function EmployeeBranchesList() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBranches = useCallback(async () => {
    setLoading(true);
    try {
      const response = await BranchService.getAllBranches();
      setBranches(response.data);
      setError("");
    } catch (err) {
      console.error("Failed to fetch branches:", err);
      setError("Could not retrieve the list of branches. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBranches();
  }, [fetchBranches]);

  // Define the columns for the data table (no Actions column)
  const columns = [
    { header: "IFSC Code", accessor: "ifscCode", key: "ifscCode" },
    { header: "Bank Name", accessor: "bankName", key: "bankName" },
    { header: "Branch Name", accessor: "branchName", key: "branchName" },
    { header: "Address", accessor: "branchAddress", key: "branchAddress" },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Bank Branches"
        description="View and search for all bank branch details."
      />

      <div className="card m-4">
        <div className="card-header">
          <h5 className="card-title mb-0">All Branches</h5>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={branches} />
          )}
        </div>
      </div>
    </AppLayout>
  );
}