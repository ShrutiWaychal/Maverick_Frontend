import React, { useState, useEffect } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import { Link } from "react-router-dom";


import UserService from "../../services/UserService";
import LoanApplicationService from "../../services/LoanApplicationService";
import AccountClosureService from "../../services/AccountClosureService";

export default function EmployeeDashboard() {
  const [stats, setStats] = useState({
    customerCount: 0,
    pendingLoans: 0,
    pendingClosures: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
       
        const [
          usersResponse,
          pendingLoansResponse,
          pendingClosuresResponse,
        ] = await Promise.all([
          UserService.getAllUsers(), 
          LoanApplicationService.getApplicationsByStatus("Pending"),
          AccountClosureService.getRequestsByStatus("Pending"),
        ]);


        const customers = usersResponse.data.filter(user => user.role === 'CUSTOMER');


        setStats({
          customerCount: customers.length,
          pendingLoans: pendingLoansResponse.data.length,
          pendingClosures: pendingClosuresResponse.data.length,
        });

      } catch (err) {
        console.error("Failed to load employee dashboard data:", err);
        setError("Could not load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []); 

  if (loading) {
    return <SpinnerOverlay />;
  }

  return (
    <AppLayout>
      <PageHeader
        title="Employee Dashboard"
        description="Overview of customer activities and pending tasks."
      />

      {error ? (
        <div className="alert alert-danger mx-4">{error}</div>
      ) : (
        <div className="row g-4 px-4">
          
          {/* Card for Total Customers */}
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h6 className="card-subtitle mb-2 text-muted">Total Customers</h6>
                <div className="d-flex align-items-center">
                  <i className="bi bi-people-fill fs-1 text-primary me-3"></i>
                  <h2 className="card-title display-4 fw-bold">{stats.customerCount}</h2>
                </div>
              </div>
              <div className="card-footer bg-white border-0">
                  <Link to="/employee/customers" className="btn btn-outline-primary btn-sm">Manage Customers</Link>
              </div>
            </div>
          </div>

          {/* Card for Pending Loan Applications */}
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h6 className="card-subtitle mb-2 text-muted">Pending Loan Apps</h6>
                <div className="d-flex align-items-center">
                  <i className="bi bi-hourglass-split fs-1 text-warning me-3"></i>
                  <h2 className="card-title display-4 fw-bold">{stats.pendingLoans}</h2>
                </div>
              </div>
               <div className="card-footer bg-white border-0">
                  <Link to="/employee/loans" className="btn btn-outline-warning btn-sm">Review Loans</Link>
              </div>
            </div>
          </div>

          {/* Card for Pending Account Closures */}
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h6 className="card-subtitle mb-2 text-muted">Pending Closures</h6>
                <div className="d-flex align-items-center">
                  <i className="bi bi-door-closed-fill fs-1 text-danger me-3"></i>
                  <h2 className="card-title display-4 fw-bold">{stats.pendingClosures}</h2>
                </div>
              </div>
               <div className="card-footer bg-white border-0">
                  <Link to="/employee/closures" className="btn btn-outline-danger btn-sm">Review Closures</Link>
              </div>
            </div>
          </div>

        </div>
      )}
    </AppLayout>
  );
}