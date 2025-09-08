// import React, { useState, useEffect } from "react";
// import AppNavbar from "../../components/layout/AppNavbar";
// import DataTable from "../../components/common/DataTable";

// import { loans } from "../../data/loans";
// import { loanApplications } from "../../data/LoanApplication";


// export default function MyLoans() {
//   const handleLogout = () => console.log("logout");

//   const [loanTypes, setLoanTypes] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [selectedLoan, setSelectedLoan] = useState("");
//   const [repayments, setRepayments] = useState([]);
//   const [form, setForm] = useState({ loanTypeId: "", amount: "", termMonths: "" });
//   const [msg, setMsg] = useState("");

//   // ---------------- Load Loan Types & Applications ----------------
//   useEffect(() => {
//     setLoanTypes(loans); // dummy loans as loan types
//     setApplications(loanApplications); // dummy applications
//   }, []);

//   // ---------------- Load Repayments for Selected Loan ----------------
//   useEffect(() => {
//     if (!selectedLoan) {
//       setRepayments([]);
//       return;
//     }

//     // Dummy repayments (you can enhance with a separate file if needed)
//     const dummyRepayments = [
//       { id: 1, date: "2025-08-01", amount: 1000, status: "Paid" },
//       { id: 2, date: "2025-08-15", amount: 1000, status: "Paid" },
//     ];

//     setRepayments(dummyRepayments);
//   }, [selectedLoan]);

//   // ---------------- Form Handlers ----------------
//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleApplyLoan = (e) => {
//     e.preventDefault();
//     setMsg("✅ Loan application submitted!");
//     // Add to local state for demo
//     const newApplication = {
//       id: applications.length + 1,
//       applicationId: `LA${1000 + applications.length + 1}`,
//       customerName: "Dummy Customer",
//       amount: form.amount,
//       type: loanTypes.find((l) => l.id.toString() === form.loanTypeId)?.name || "N/A",
//       status: "Pending",
//     };
//     setApplications([newApplication, ...applications]);
//     setForm({ loanTypeId: "", amount: "", termMonths: "" });
//   };

//   const handleRepayment = (e) => {
//     e.preventDefault();
//     if (!selectedLoan) {
//       setMsg("Please select a loan first.");
//       return;
//     }
//     setMsg("✅ Repayment successful!");
//     // Add dummy repayment
//     const newRepayment = {
//       id: repayments.length + 1,
//       date: new Date().toISOString().split("T")[0],
//       amount: parseFloat(form.amount),
//       status: "Paid",
//     };
//     setRepayments([newRepayment, ...repayments]);
//     setForm({ ...form, amount: "" });
//   };

//   // ---------------- Table Columns ----------------
//   const applicationColumns = [
//     { key: "applicationId", label: "Application ID" },
//     { key: "type", label: "Loan Type" },
//     { key: "amount", label: "Amount" },
//     { key: "status", label: "Status" },
//   ];

//   const repaymentColumns = [
//     { key: "id", label: "ID" },
//     { key: "date", label: "Date" },
//     { key: "amount", label: "Amount" },
//     { key: "status", label: "Status" },
//   ];

//   return (
//     <>
//       <AppNavbar role="CUSTOMER" userName="Customer" onLogout={handleLogout} />

//       <main className="container py-4">
//         <h1 className="h3 mb-4">My Loans</h1>
//         {msg && <div className="alert alert-info">{msg}</div>}

//         {/* Loan Application Form */}
//         <div className="card mb-4">
//           <div className="card-body">
//             <h5 className="card-title">Apply for a Loan</h5>
//             <form className="row g-3" onSubmit={handleApplyLoan}>
//               <div className="col-md-4">
//                 <label className="form-label">Loan Type</label>
//                 <select
//                   className="form-select"
//                   name="loanTypeId"
//                   value={form.loanTypeId}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">-- Select Loan Type --</option>
//                   {loanTypes.map((lt) => (
//                     <option key={lt.id} value={lt.id}>
//                       {lt.name} ({lt.interestRate}%)
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Amount</label>
//                 <input
//                   type="number"
//                   name="amount"
//                   className="form-control"
//                   value={form.amount}
//                   onChange={handleChange}
//                   required
//                   min="1000"
//                 />
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Term (months)</label>
//                 <input
//                   type="number"
//                   name="termMonths"
//                   className="form-control"
//                   value={form.termMonths}
//                   onChange={handleChange}
//                   required
//                   min="6"
//                 />
//               </div>
//               <div className="col-12">
//                 <button type="submit" className="btn btn-primary">
//                   Apply Now
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>

//         {/* Loan Applications Table */}
//         <h5 className="mb-3">My Loan Applications</h5>
//         <DataTable columns={applicationColumns} data={applications} rowsPerPage={5} />

//         {/* Loan Repayments */}
//         <div className="card mt-4 mb-4">
//           <div className="card-body">
//             <h5 className="card-title">Repayments</h5>
//             <form className="row g-3 mb-3" onSubmit={handleRepayment}>
//               <div className="col-md-6">
//                 <label className="form-label">Select Loan</label>
//                 <select
//                   className="form-select"
//                   value={selectedLoan}
//                   onChange={(e) => setSelectedLoan(e.target.value)}
//                 >
//                   <option value="">-- Select Loan --</option>
//                   {applications
//                     .filter((a) => ["Approved", "Disbursed"].includes(a.status))
//                     .map((a) => (
//                       <option key={a.id} value={a.id}>
//                         {a.type} - ₹{a.amount} ({a.status})
//                       </option>
//                     ))}
//                 </select>
//               </div>
//               <div className="col-md-6">
//                 <label className="form-label">Amount (₹)</label>
//                 <input
//                   type="number"
//                   className="form-control"
//                   value={form.amount}
//                   onChange={(e) => setForm({ ...form, amount: e.target.value })}
//                   min="1"
//                 />
//               </div>
//               <div className="col-12">
//                 <button type="submit" className="btn btn-success">
//                   Pay Now
//                 </button>
//               </div>
//             </form>

//             {selectedLoan && (
//               <>
//                 <h6 className="mt-4">Repayment History</h6>
//                 <DataTable columns={repaymentColumns} data={repayments} rowsPerPage={5} />
//               </>
//             )}
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }
// import React, { useState, useEffect } from "react";
// import DataTable from "../../components/common/DataTable";
// import AppLayout from "../../components/layout/AppLayout";

// // Services
// import LoanService from "../../services/LoanService";
// import LoanApplicationService from "../../services/LoanApplicationService";
// import LoanRepaymentService from "../../services/LoanRepaymentService";
// import UserService from "../../services/UserService";

// export default function MyLoans() {
//   const [loanTypes, setLoanTypes] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [selectedLoan, setSelectedLoan] = useState("");
//   const [repayments, setRepayments] = useState([]);
//   const [form, setForm] = useState({ loanTypeId: "", amount: "", termMonths: "" });
//   const [msg, setMsg] = useState("");
//   const [userId, setUserId] = useState(null);

//   // ---------------- Load Loan Types & Applications ----------------
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const profileRes = await UserService.getMyProfile();
//         setUserId(profileRes.data.userId);

//         const [loansRes, appsRes] = await Promise.all([
//           LoanService.getAllLoans(),
//           LoanApplicationService.getApplicationsByUser(profileRes.data.userId),
//         ]);

//         setLoanTypes(loansRes.data);
//         setApplications(appsRes.data);
//       } catch (err) {
//         console.error("Failed to load loans/applications:", err);
//         setMsg("❌ Could not load loan information.");
//       }
//     };
//     fetchData();
//   }, []);

//   // ---------------- Load Repayments for Selected Loan ----------------
//   useEffect(() => {
//     const fetchRepayments = async () => {
//       if (!selectedLoan) {
//         setRepayments([]);
//         return;
//       }
//       try {
//         const res = await LoanRepaymentService.getRepaymentsByApplication(selectedLoan);
//         setRepayments(res.data);
//       } catch (err) {
//         console.error("Failed to load repayments:", err);
//         setMsg("❌ Could not load repayment history.");
//       }
//     };
//     fetchRepayments();
//   }, [selectedLoan]);

//   // ---------------- Form Handlers ----------------
//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleApplyLoan = async (e) => {
//     e.preventDefault();
//     setMsg("");
//     try {
//       const loanApp = {
//         userId,
//         loanId: parseInt(form.loanTypeId),
//         requestedAmount: parseFloat(form.amount),
//         termMonths: parseInt(form.termMonths),
//       };
//       await LoanApplicationService.applyLoan(loanApp);
//       setMsg("✅ Loan application submitted!");
//       // refresh applications
//       const appsRes = await LoanApplicationService.getApplicationsByUser(userId);
//       setApplications(appsRes.data);
//       setForm({ loanTypeId: "", amount: "", termMonths: "" });
//     } catch (err) {
//       console.error("Loan application failed:", err);
//       setMsg("❌ Failed to apply for loan.");
//     }
//   };

//   const handleRepayment = async (e) => {
//     e.preventDefault();
//     if (!selectedLoan) {
//       setMsg("Please select a loan first.");
//       return;
//     }
//     setMsg("");
//     try {
//       const repayment = {
//         applicationId: parseInt(selectedLoan),
//         amountPaid: parseFloat(form.amount),
//       };
//       await LoanRepaymentService.addRepayment(repayment);
//       setMsg("✅ Repayment successful!");
//       // refresh repayments
//       const res = await LoanRepaymentService.getRepaymentsByApplication(selectedLoan);
//       setRepayments(res.data);
//       setForm({ ...form, amount: "" });
//     } catch (err) {
//       console.error("Repayment failed:", err);
//       setMsg("❌ Failed to process repayment.");
//     }
//   };

//   // ---------------- Table Columns ----------------
//   const applicationColumns = [
//     { key: "applicationId", label: "Application ID" },
//     { key: "loanType", label: "Loan Type" },
//     { key: "requestedAmount", label: "Amount" },
//     { key: "status", label: "Status" },
//   ];

//   const repaymentColumns = [
//     { key: "repaymentId", label: "ID" },
//     { key: "paymentDate", label: "Date" },
//     { key: "amountPaid", label: "Amount" },
//   ];

//   return (
//     <AppLayout role="CUSTOMER" userName="Customer">
//       <main className="container py-4">
//         <h1 className="h3 mb-4">My Loans</h1>
//         {msg && <div className="alert alert-info">{msg}</div>}

//         {/* Loan Application Form */}
//         <div className="card mb-4">
//           <div className="card-body">
//             <h5 className="card-title">Apply for a Loan</h5>
//             <form className="row g-3" onSubmit={handleApplyLoan}>
//               <div className="col-md-4">
//                 <label className="form-label">Loan Type</label>
//                 <select
//                   className="form-select"
//                   name="loanTypeId"
//                   value={form.loanTypeId}
//                   onChange={handleChange}
//                   required
//                 >
//                   <option value="">-- Select Loan Type --</option>
//                   {loanTypes.map((lt) => (
//                     <option key={lt.loanId} value={lt.loanId}>
//                       {lt.loanType} ({lt.interestRate}%)
//                     </option>
//                   ))}
//                 </select>
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Amount</label>
//                 <input
//                   type="number"
//                   name="amount"
//                   className="form-control"
//                   value={form.amount}
//                   onChange={handleChange}
//                   required
//                   min="1000"
//                 />
//               </div>
//               <div className="col-md-4">
//                 <label className="form-label">Term (months)</label>
//                 <input
//                   type="number"
//                   name="termMonths"
//                   className="form-control"
//                   value={form.termMonths}
//                   onChange={handleChange}
//                   required
//                   min="6"
//                 />
//               </div>
//               <div className="col-12">
//                 <button type="submit" className="btn btn-primary">
//                   Apply Now
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>

//         {/* Loan Applications Table */}
//         <h5 className="mb-3">My Loan Applications</h5>
//         <DataTable columns={applicationColumns} data={applications} rowsPerPage={5} />

//         {/* Loan Repayments */}
//         <div className="card mt-4 mb-4">
//           <div className="card-body">
//             <h5 className="card-title">Repayments</h5>
//             <form className="row g-3 mb-3" onSubmit={handleRepayment}>
//               <div className="col-md-6">
//                 <label className="form-label">Select Loan</label>
//                 <select
//                   className="form-select"
//                   value={selectedLoan}
//                   onChange={(e) => setSelectedLoan(e.target.value)}
//                 >
//                   <option value="">-- Select Loan --</option>
//                   {applications
//                     .filter((a) => ["Approved", "Disbursed"].includes(a.status))
//                     .map((a) => (
//                       <option key={a.applicationId} value={a.applicationId}>
//                         App #{a.applicationId} - ₹{a.requestedAmount} ({a.status})
//                       </option>
//                     ))}
//                 </select>
//               </div>
//               <div className="col-md-6">
//                 <label className="form-label">Amount (₹)</label>
//                 <input
//                   type="number"
//                   className="form-control"
//                   value={form.amount}
//                   onChange={(e) => setForm({ ...form, amount: e.target.value })}
//                   min="1"
//                 />
//               </div>
//               <div className="col-12">
//                 <button type="submit" className="btn btn-success">
//                   Pay Now
//                 </button>
//               </div>
//             </form>

//             {selectedLoan && (
//               <>
//                 <h6 className="mt-4">Repayment History</h6>
//                 <DataTable columns={repaymentColumns} data={repayments} rowsPerPage={5} />
//               </>
//             )}
//           </div>
//         </div>
//       </main>
//     </AppLayout>
//   );
// }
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