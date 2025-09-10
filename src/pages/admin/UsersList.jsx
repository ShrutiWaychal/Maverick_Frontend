import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import UserForm from "../../components/forms/UserForm";
import ConfirmModal from "../../components/common/ConfirmModal";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import UserService from "../../services/UserService";

export default function UsersList() {
  const [allUsers, setAllUsers] = useState([]); 
  const [filteredUsers, setFilteredUsers] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const [roleFilter, setRoleFilter] = useState("All"); 

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingUserId, setDeletingUserId] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await UserService.getAllUsers();
      setAllUsers(response.data);
      setError("");
    } catch (err) {
      console.error("Failed to fetch users:", err);
      setError("Could not retrieve the list of users. Please try again later.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);


  useEffect(() => {
    if (roleFilter === "All") {
      setFilteredUsers(allUsers);
    } else {
      const filtered = allUsers.filter(user => user.role === roleFilter);
      setFilteredUsers(filtered);
    }
  }, [roleFilter, allUsers]);


  const handleAddNew = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const promptForDelete = (userId) => {
    setDeletingUserId(userId);
    setIsDeleteModalOpen(true);
  };

  const handleSaveUser = async (userData) => {
    setLoading(true);
    try {
      if (editingUser) {
        await UserService.updateUser(editingUser.userId, userData);
      } else {
        await UserService.createUser(userData);
      }
      setIsModalOpen(false);
      fetchUsers();
    } catch (err) {
      alert("Failed to save user: " + (err.response?.data?.message || "Please try again."));
      setLoading(false);
    }
  };

  const confirmDelete = async () => {
    setLoading(true);
    try {
      await UserService.deleteUser(deletingUserId);
      setIsDeleteModalOpen(false);
      fetchUsers();
    } catch (err) {
      alert("Failed to delete user. It might be associated with other records.");
      setLoading(false);
    }
  };

  const columns = [
    { header: "User ID", accessor: "userId", key: "userId" },
{ 
    header: "Name", 
    accessor: "username", 
    key: "name",
    render: (user) => user.username.split("@")[0] // e.g., "david"
  },
    { header: "Email", accessor: "email", key: "email" },
    { header: "Role", accessor: "role", key: "role" },
    { header: "Status", accessor: "status", key: "status" },
    {
      header: "Actions",
      render: (user) => (
        <div>
          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(user)}>Edit</button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => promptForDelete(user.userId)}>Delete</button>
        </div>
      ),
    },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="User Management"
        description="Create, view, and manage all user accounts in the system."
      >
        <button className="btn btn-primary" onClick={handleAddNew}>
          <i className="bi bi-plus-lg me-2"></i> Add New User
        </button>
      </PageHeader>

      <div className="card m-4">
        <div className="card-header">
          {/* Filter Tabs */}
          <ul className="nav nav-tabs card-header-tabs">
            <li className="nav-item">
              <button className={`nav-link ${roleFilter === 'All' ? 'active' : ''}`} onClick={() => setRoleFilter('All')}>All Users</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${roleFilter === 'CUSTOMER' ? 'active' : ''}`} onClick={() => setRoleFilter('CUSTOMER')}>Customers</button>
            </li>
            <li className="nav-item">
              <button className={`nav-link ${roleFilter === 'EMPLOYEE' ? 'active' : ''}`} onClick={() => setRoleFilter('EMPLOYEE')}>Employees</button>
            </li>
          </ul>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={filteredUsers} />
          )}
        </div>
      </div>

      {isModalOpen && (
        <UserForm
          initialData={editingUser}
          onSubmit={handleSaveUser}
          onCancel={() => setIsModalOpen(false)}
        />
      )}

      <ConfirmModal
        show={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={confirmDelete}
        title="Confirm Deletion"
        body={`Are you sure you want to delete this user? This action cannot be undone.`}
      />
    </AppLayout>
  );
}