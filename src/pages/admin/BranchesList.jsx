import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import BranchForm from "../../components/forms/BranchForm";
import ConfirmModal from "../../components/common/ConfirmModal";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import BranchService from "../../services/BranchService";

export default function BranchesList() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingBranchIfsc, setDeletingBranchIfsc] = useState(null);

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

  const handleAddNew = () => {
    setEditingBranch(null);
    setIsModalOpen(true);
  };

  const handleEdit = (branch) => {
    setEditingBranch(branch);
    setIsModalOpen(true);
  };

  const promptForDelete = (ifscCode) => {
    setDeletingBranchIfsc(ifscCode);
    setIsDeleteModalOpen(true);
  };

  const handleSaveBranch = async (branchData) => {
    setLoading(true);
    try {
      if (editingBranch) {
        await BranchService.updateBranch(editingBranch.ifscCode, branchData);
      } else {
        await BranchService.addBranch(branchData);
      }
      setIsModalOpen(false);
      fetchBranches();
    } catch (err) {
      console.error("Failed to save branch:", err);
      alert("Failed to save branch: " + (err.response?.data?.message || "Please check the details. IFSC code must be unique."));
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    setLoading(true);
    try {
      await BranchService.deleteBranch(deletingBranchIfsc);
      setIsDeleteModalOpen(false);
      fetchBranches();
    } catch (err) {
      console.error("Failed to delete branch:", err);
      alert("Failed to delete branch. It may be associated with active accounts.");
      setLoading(false);
    }
  };

  const columns = [
    { header: "IFSC Code", accessor: "ifscCode", key: "ifscCode" },
    { header: "Bank Name", accessor: "bankName", key: "bankName" },
    { header: "Branch Name", accessor: "branchName", key: "branchName" },
    { header: "Address", accessor: "branchAddress", key: "branchAddress" },
    {
      header: "Actions",
      render: (branch) => (
        <div>
          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(branch)}>
            <i className="bi bi-pencil-fill"></i> Edit
          </button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => promptForDelete(branch.ifscCode)}>
            <i className="bi bi-trash-fill"></i> Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Branch Management"
        description="Manage all bank branches, including their locations and details."
      />

      <div className="card m-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0">All Branches</h5>
          <button className="btn btn-primary" onClick={handleAddNew}>
            <i className="bi bi-plus-lg"></i> Add Branch
          </button>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={branches} />
          )}
        </div>
      </div>

      {isModalOpen && (
        <BranchForm
          initialData={editingBranch}
          onSubmit={handleSaveBranch}
          onCancel={() => setIsModalOpen(false)}
        />
      )}

      <ConfirmModal
        show={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        body={`Are you sure you want to delete this branch? This action cannot be undone.`}
      />
    </AppLayout>
  );
}
// import React, { useEffect, useState } from "react";
// import AppNavbar from "../../components/layout/AppNavbar";
// import DataTable from "../../components/common/DataTable";
// import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
// import EmptyState from "../../components/widgets/EmptyState";
// import { branches as dummyBranches } from "../../data/branches";

// export default function BranchesList() {
//   const handleLogout = () => console.log("logout");

//   const [loading, setLoading] = useState(true);
//   const [branches, setBranches] = useState([]);
//   const [searchKeyword, setSearchKeyword] = useState("");

//   const fetchBranches = () => {
//     setLoading(true);
//     setTimeout(() => {
//       setBranches(dummyBranches);
//       setLoading(false);
//     }, 500);
//   };

//   useEffect(() => fetchBranches(), []);

//   const handleSearch = () => {
//     setLoading(true);
//     setTimeout(() => {
//       if (!searchKeyword.trim()) setBranches(dummyBranches);
//       else {
//         const filtered = dummyBranches.filter(
//           (b) =>
//             b.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
//             b.city.toLowerCase().includes(searchKeyword.toLowerCase())
//         );
//         setBranches(filtered);
//       }
//       setLoading(false);
//     }, 300);
//   };

//   const columns = [
//     { key: "id", label: "ID" },
//     { key: "name", label: "Branch Name" },
//     { key: "city", label: "City" },
//     { key: "manager", label: "Manager" },
//     { key: "status", label: "Status" },
//   ];

//   if (loading) return <SpinnerOverlay />;

//   return (
//     <>
//       <AppNavbar role="ADMIN" userName="Admin" onLogout={handleLogout} />
//       <main className="container py-4">
//         <h1 className="h3 mb-4">Branches List</h1>

//         <div className="mb-3 d-flex gap-2">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Search branches..."
//             value={searchKeyword}
//             onChange={(e) => setSearchKeyword(e.target.value)}
//           />
//           <button className="btn btn-primary" onClick={handleSearch}>
//             Search
//           </button>
//         </div>

//         {branches.length > 0 ? (
//           <DataTable columns={columns} data={branches} rowsPerPage={10} />
//         ) : (
//           <EmptyState message="No branches found." />
//         )}
//       </main>
//     </>
//   );
// }
