import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import EmptyState from "../../components/widgets/EmptyState";
import { Link } from "react-router-dom";

import LoanApplicationService from "../../services/LoanApplicationService";
import UserService from "../../services/UserService";

export default function MyLoans() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyLoans = useCallback(async () => {
    try {
      const profileRes = await UserService.getMyProfile();
      const userId = profileRes.data.userId;
      const response = await LoanApplicationService.getApplicationsByUser(userId);
      // Sort by application ID to show newest first
      const sortedApps = response.data.sort((a, b) => b.applicationId - a.applicationId);
      setApplications(sortedApps);
    } catch (err) {
      console.error("Failed to fetch loan applications:", err);
      setError("Could not load your loan application history.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyLoans();
  }, [fetchMyLoans]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
      case 'Disbursed':
        return 'bg-success';
      case 'Pending':
        return 'bg-warning text-dark';
      case 'Rejected':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  };

const columns = [
    { header: "Application ID", accessor: "applicationId", key: "applicationId" },
    { header: "Applied On", accessor: "appliedOn", key: "appliedOn" },
    { header: "Amount (₹)", accessor: "requestedAmount", key: "requestedAmount", render: (app) => app.requestedAmount.toFixed(2) },
    { 
      // Change this column to display the outstanding balance
      header: "Outstanding Balance (₹)", 
      accessor: "outstandingBalance", 
      key: "outstandingBalance", 
      render: (app) => app.outstandingBalance ? `₹${app.outstandingBalance.toFixed(2)}` : 'N/A',
    },
    { header: "Purpose", accessor: "purpose", key: "purpose" },
    {
      header: "Status",
      accessor: "status",
      key: "status",
      render: (app) => (
        <span className={`badge ${getStatusBadge(app.status)}`}>
          {app.status}
        </span>
      ),
    },
        {
      header: "Actions",
      render: (app) => (
        // Only show the button if the loan is in a repayable state
        (app.status === 'Approved' || app.status === 'Disbursed') && (
          <Link to="/customer/loan-repayments" className="btn btn-sm btn-success">
            Make Payment
          </Link>
        )
      ),
    },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="My Loan Applications"
        description="Track the status of your loan applications here."
      >
        <Link to="/customer/loans" className="btn btn-success">
          <i className="bi bi-plus-lg me-2"></i>Apply for a New Loan
        </Link>
      </PageHeader>
      
      <div className="container-fluid px-4">
        {error && <div className="alert alert-danger">{error}</div>}
        
        <div className="card shadow-sm">
          <div className="card-body">
            {applications.length > 0 ? (
              <DataTable columns={columns} data={applications} />
            ) : (
              // Show an empty state message only if not loading and no applications are found
              !loading && <EmptyState 
                            title="No Loan Applications Found" 
                            message="You have not applied for any loans yet." 
                            icon="bi-file-earmark-text"
                          />
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}