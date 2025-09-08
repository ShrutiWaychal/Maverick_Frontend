// // pages/admin/Dashboard.jsx
// import React, { useEffect, useState, useContext } from "react";
// import { Row, Col, Card } from "react-bootstrap";
// import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
// import StatCard from "../../components/widgets/StatCard";
// import KPIGrid from "../../components/widgets/KPIGrid";
// import EmptyState from "../../components/widgets/EmptyState";
// import { useAuth } from "../../components/context/AuthContext";


// import UserService from "../../services/UserService";
// import TransactionService from "../../services/TransactionService";
// import LoanService from "../../services/LoanService";
// import LoanApplicationService from "../../services/LoanApplicationService";
// import AccountClosureRequestService from "../../services/AccountClosureRequestService";

// const AdminDashboard = () => {
// const { user } = useAuth();

//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     totalTransactions: 0,
//     totalLoans: 0,
//     pendingLoanApplications: 0,
//     pendingClosures: 0,
//   });

//   const fetchStats = async () => {
//     try {
//       setLoading(true);

//       const [users, transactions, loans, pendingLoans, pendingClosures] =
//         await Promise.all([
//           UserService.getAllUsers(),
//           TransactionService.getAllTransactions(),
//           LoanService.getAllLoans(),
//           LoanApplicationService.getApplicationsByStatus("Pending"),
//           AccountClosureRequestService.getByStatus("Pending"),
//         ]);

//       setStats({
//         totalUsers: users.data.length,
//         totalTransactions: transactions.data.length,
//         totalLoans: loans.data.length,
//         pendingLoanApplications: pendingLoans.data.length,
//         pendingClosures: pendingClosures.data.length,
//       });
//     } catch (err) {
//       console.error("Error fetching dashboard stats:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchStats();
//   }, []);

//   if (loading) return <SpinnerOverlay />;

//   return (
//     <div className="admin-dashboard">
//       <h2 className="mb-4">Admin Dashboard</h2>

//       <Row className="mb-4">
//         <Col md={3}>
//           <StatCard
//             title="Total Users"
//             value={stats.totalUsers}
//             icon="bi-people"
//             variant="primary"
//           />
//         </Col>
//         <Col md={3}>
//           <StatCard
//             title="Total Transactions"
//             value={stats.totalTransactions}
//             icon="bi-cash-stack"
//             variant="success"
//           />
//         </Col>
//         <Col md={3}>
//           <StatCard
//             title="Total Loans"
//             value={stats.totalLoans}
//             icon="bi-bank2"
//             variant="warning"
//           />
//         </Col>
//         <Col md={3}>
//           <StatCard
//             title="Pending Loan Apps"
//             value={stats.pendingLoanApplications}
//             icon="bi-file-earmark-text"
//             variant="danger"
//           />
//         </Col>
//       </Row>

//       <Row>
//         <Col>
//           <KPIGrid
//             title="Pending Account Closures"
//             count={stats.pendingClosures}
//             description="Accounts awaiting admin approval"
//           />
//         </Col>
//       </Row>

//       <Row className="mt-4">
//         <Col>
//           {stats.totalUsers === 0 ? (
//             <EmptyState message="No users found." />
//           ) : (
//             <Card>
//               <Card.Header>Quick Overview</Card.Header>
//               <Card.Body>
//                 <p>
//                   Total Users: <strong>{stats.totalUsers}</strong>
//                 </p>
//                 <p>
//                   Total Transactions: <strong>{stats.totalTransactions}</strong>
//                 </p>
//                 <p>
//                   Total Loans: <strong>{stats.totalLoans}</strong>
//                 </p>
//                 <p>
//                   Pending Loan Applications:{" "}
//                   <strong>{stats.pendingLoanApplications}</strong>
//                 </p>
//                 <p>
//                   Pending Account Closures: <strong>{stats.pendingClosures}</strong>
//                 </p>
//               </Card.Body>
//             </Card>
//           )}
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default AdminDashboard;
// // src/admin/Dashboard.jsx
// import React, { useEffect, useState } from "react";
// import AppNavbar from "../../components/layout/AppNavbar";
// import StatCard from "../../components/widgets/StatCard";
// import DataTable from "../../components/common/DataTable";
// import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
// import EmptyState from "../../components/widgets/EmptyState";
// import userService from "../../services/UserService";
// import accountService from "../../services/AccountService";
// import loanService from "../../services/LoanService";
// import transactionService from "../../services/TransactionService";
// import loanApplicationService from "../../services/LoanApplicationService";

// export default function AdminDashboard() {
//   const handleLogout = () => console.log("logout");

//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     users: 0,
//     accounts: 0,
//     loans: 0,
//     transactions: 0,
//   });
//   const [recentTransactions, setRecentTransactions] = useState([]);
//   const [recentLoanApps, setRecentLoanApps] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // Fetch counts
//         const [usersRes, accountsRes, loansRes, transactionsRes] = await Promise.all([
//           userService.getAllUsers(),
//           accountService.getAccountsByStatus("ACTIVE"),
//           loanService.getAllLoans(),
//           transactionService.getAllTransactions(),
//         ]);

//         setStats({
//           users: usersRes.data.length,
//           accounts: accountsRes.data.length,
//           loans: loansRes.data.length,
//           transactions: transactionsRes.data.length,
//         });

//         // Fetch last 5 transactions
//         setRecentTransactions(transactionsRes.data.slice(-5).reverse());

//         // Fetch last 5 loan applications
//         const loanAppsRes = await loanApplicationService.getApplicationsByStatus("PENDING");
//         setRecentLoanApps(loanAppsRes.data.slice(-5).reverse());
//       } catch (err) {
//         console.error("Failed to fetch admin dashboard data", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   const txColumns = [
//     { key: "id", label: "Txn ID" },
//     { key: "accountId", label: "Account ID" },
//     { key: "type", label: "Type" },
//     { key: "amount", label: "Amount", render: row => `₹${row.amount}` },
//     { key: "status", label: "Status" },
//   ];

//   const loanColumns = [
//     { key: "id", label: "ID" },
//     { key: "userId", label: "User ID" },
//     { key: "loanType", label: "Loan Type" },
//     { key: "amount", label: "Amount" },
//     { key: "status", label: "Status" },
//   ];

//   if (loading) return <SpinnerOverlay />;

//   return (
//     <>
//       <AppNavbar role="ADMIN" userName="Admin" onLogout={handleLogout} />

//       <main className="container py-4">
//         <h1 className="h3 mb-4">Admin Dashboard</h1>

//         {/* Summary Cards */}
//         <div className="row g-3 mb-4">
//           <div className="col-12 col-md-6 col-xl-3">
//             <StatCard title="Users" value={stats.users} icon="bi-people" color="primary" />
//           </div>
//           <div className="col-12 col-md-6 col-xl-3">
//             <StatCard title="Accounts" value={stats.accounts} icon="bi-bank" color="success" />
//           </div>
//           <div className="col-12 col-md-6 col-xl-3">
//             <StatCard title="Loans" value={stats.loans} icon="bi-cash" color="warning" />
//           </div>
//           <div className="col-12 col-md-6 col-xl-3">
//             <StatCard title="Transactions" value={stats.transactions} icon="bi-wallet2" color="info" />
//           </div>
//         </div>

//         {/* Recent Transactions */}
//         <div className="mb-4">
//           <h5 className="mb-3">Recent Transactions</h5>
//           {recentTransactions.length > 0 ? (
//             <DataTable columns={txColumns} data={recentTransactions} rowsPerPage={5} />
//           ) : (
//             <EmptyState message="No recent transactions." />
//           )}
//         </div>

//         {/* Recent Loan Applications */}
//         <div className="mb-4">
//           <h5 className="mb-3">Pending Loan Applications</h5>
//           {recentLoanApps.length > 0 ? (
//             <DataTable columns={loanColumns} data={recentLoanApps} rowsPerPage={5} />
//           ) : (
//             <EmptyState message="No pending loan applications." />
//           )}
//         </div>

//         {/* Quick Actions */}
//         {/* <div className="bg-soft p-4 rounded">
//           <div className="d-flex flex-wrap gap-2">
//             <a href="/admin/users" className="btn btn-primary">
//               <i className="bi bi-people me-1"></i> Manage Users
//             </a>
//             <a href="/admin/accounts" className="btn btn-primary">
//               <i className="bi bi-bank me-1"></i> View Accounts
//             </a>
//             <a href="/admin/branches" className="btn btn-primary">
//               <i className="bi bi-building me-1"></i> Manage Branches
//             </a>
//             <a href="/admin/loans" className="btn btn-primary">
//               <i className="bi bi-cash me-1"></i> Manage Loans
//             </a>
//             <a href="/admin/transactions" className="btn btn-secondary">
//               <i className="bi bi-wallet2 me-1"></i> View Transactions
//             </a>
//             <a href="/admin/closures" className="btn btn-danger">
//               <i className="bi bi-x-circle me-1"></i> Account Closures
//             </a>
//             <a href="/admin/audit-logs" className="btn btn-primary">
//               <i className="bi bi-journal-text me-1"></i> Audit Logs
//             </a>
//           </div>
//         </div> */}
//       </main>
//     </>
//   );
// }
// src/pages/admin/AdminDashboard.jsx
// import React, { useEffect, useState } from "react";
// import AppLayout from "../../components/layout/AppLayout";
// import StatCard from "../../components/widgets/StatCard";
// import DataTable from "../../components/common/DataTable";
// import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
// import EmptyState from "../../components/widgets/EmptyState";

// import userService from "../../services/UserService";
// import accountService from "../../services/AccountService";
// import loanService from "../../services/LoanService";
// import transactionService from "../../services/TransactionService";
// import loanApplicationService from "../../services/LoanApplicationService";

// export default function AdminDashboard() {
//   const [loading, setLoading] = useState(true);
//   const [stats, setStats] = useState({
//     users: 0,
//     accounts: 0,
//     loans: 0,
//     transactions: 0,
//   });
//   const [recentTransactions, setRecentTransactions] = useState([]);
//   const [recentLoanApps, setRecentLoanApps] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         // Fetch counts
//         const [usersRes, accountsRes, loansRes, transactionsRes] = await Promise.all([
//           userService.getAllUsers(),
//           accountService.getAccountsByStatus("ACTIVE"),
//           loanService.getAllLoans(),
//           transactionService.getAllTransactions(),
//         ]);

//         setStats({
//           users: usersRes.data.length,
//           accounts: accountsRes.data.length,
//           loans: loansRes.data.length,
//           transactions: transactionsRes.data.length,
//         });

//         // Last 5 transactions
//         setRecentTransactions(transactionsRes.data.slice(-5).reverse());

//         // Last 5 pending loan applications
//         const loanAppsRes = await loanApplicationService.getApplicationsByStatus("PENDING");
//         setRecentLoanApps(loanAppsRes.data.slice(-5).reverse());
//       } catch (err) {
//         console.error("Failed to fetch admin dashboard data", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const txColumns = [
//     { key: "id", label: "Txn ID" },
//     { key: "accountId", label: "Account ID" },
//     { key: "type", label: "Type" },
//     { key: "amount", label: "Amount", render: row => `₹${row.amount}` },
//     { key: "status", label: "Status" },
//   ];

//   const loanColumns = [
//     { key: "id", label: "ID" },
//     { key: "userId", label: "User ID" },
//     { key: "loanType", label: "Loan Type" },
//     { key: "amount", label: "Amount" },
//     { key: "status", label: "Status" },
//   ];

//   if (loading) return <SpinnerOverlay />;

//   return (
//     <AppLayout>
//       <h1 className="h3 mb-4">Admin Dashboard</h1>

//       {/* Summary Cards */}
//       <div className="row g-3 mb-4">
//         <div className="col-12 col-md-6 col-xl-3">
//           <StatCard title="Users" value={stats.users} icon="bi-people" color="primary" />
//         </div>
//         <div className="col-12 col-md-6 col-xl-3">
//           <StatCard title="Accounts" value={stats.accounts} icon="bi-bank" color="success" />
//         </div>
//         <div className="col-12 col-md-6 col-xl-3">
//           <StatCard title="Loans" value={stats.loans} icon="bi-cash" color="warning" />
//         </div>
//         <div className="col-12 col-md-6 col-xl-3">
//           <StatCard title="Transactions" value={stats.transactions} icon="bi-wallet2" color="info" />
//         </div>
//       </div>

//       {/* Recent Transactions */}
//       <div className="mb-4">
//         <h5 className="mb-3">Recent Transactions</h5>
//         {recentTransactions.length > 0 ? (
//           <DataTable columns={txColumns} data={recentTransactions} rowsPerPage={5} />
//         ) : (
//           <EmptyState message="No recent transactions." />
//         )}
//       </div>

//       {/* Pending Loan Applications */}
//       <div className="mb-4">
//         <h5 className="mb-3">Pending Loan Applications</h5>
//         {recentLoanApps.length > 0 ? (
//           <DataTable columns={loanColumns} data={recentLoanApps} rowsPerPage={5} />
//         ) : (
//           <EmptyState message="No pending loan applications." />
//         )}
//       </div>
//     </AppLayout>
//   );
// }
import React, { useEffect, useState } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import KPIGrid from "../../components/widgets/KPIGrid";
import StatCard from "../../components/widgets/StatCard";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import UserService from "../../services/UserService";
import AccountService from "../../services/AccountService";
import LoanApplicationService from "../../services/LoanApplicationService";
import TransactionService from "../../services/TransactionService";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccounts: 0,
    pendingLoans: 0,
    totalTransactions: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [
          usersResponse,
          activeAccountsResponse,
          pendingLoansResponse,
          transactionsResponse,
        ] = await Promise.all([
          UserService.getAllUsers(),
          AccountService.getAccountsByStatus("Active"),
          LoanApplicationService.getApplicationsByStatus("Pending"),
          TransactionService.getAllTransactions(),
        ]);

        setStats({
          totalUsers: usersResponse.data.length,
          totalAccounts: activeAccountsResponse.data.length,
          pendingLoans: pendingLoansResponse.data.length,
          totalTransactions: transactionsResponse.data.length,
        });
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
        // --- IMPROVED ERROR HANDLING ---
        if (err.response) {
          // The request was made and the server responded with a status code
          // that falls out of the range of 2xx
          setError(`Error ${err.response.status}: ${err.response.data.message || 'Could not load data.'}`);
        } else if (err.request) {
          // The request was made but no response was received
          setError("Network Error: Could not connect to the server. Is it running?");
        } else {
          // Something happened in setting up the request that triggered an Error
          setError("An unexpected error occurred. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <SpinnerOverlay />;
  }

  return (
    <AppLayout>
      <PageHeader
        title="Admin Dashboard"
        description="A high-level overview of Maverick Bank's key metrics and activities."
      />

      <div className="px-4">
        {error ? (
          <div className="alert alert-danger">
            <strong>Failed to Load Dashboard</strong><br/>
            {error}
          </div>
        ) : (
          <KPIGrid>
            <StatCard
              title="Total Users"
              value={stats.totalUsers}
              icon="bi bi-people-fill"
              color="primary"
              linkTo="/admin/users"
              linkText="Manage Users"
            />
            <StatCard
              title="Active Accounts"
              value={stats.totalAccounts}
              icon="bi bi-wallet2"
              color="success"
              linkTo="/admin/accounts"
              linkText="View Accounts"
            />
            <StatCard
              title="Pending Loans"
              value={stats.pendingLoans}
              icon="bi bi-hourglass-split"
              color="warning"
              linkTo="/admin/loan-applications"
              linkText="Review Loans"
            />
            <StatCard
              title="All Transactions"
              value={stats.totalTransactions}
              icon="bi bi-arrow-left-right"
              color="info"
              linkTo="/admin/transactions"
              linkText="View Transactions"
            />
          </KPIGrid>
        )}
      </div>
    </AppLayout>
  );
}