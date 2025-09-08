import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import UserForm from "../../components/forms/UserForm"; 
import UserService from "../../services/UserService";

export default function CustomersList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchAllCustomers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await UserService.getAllUsers();
      const filteredCustomers = response.data.filter((user) => user.role === "CUSTOMER");
      setCustomers(filteredCustomers);
    } catch (err) {
      console.error("Failed to fetch customers:", err);
      setError("Could not retrieve the list of customers.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllCustomers();
  }, [fetchAllCustomers]);

  const handleSearch = async () => {
    if (!searchKeyword.trim()) {
      fetchAllCustomers();
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await UserService.searchCustomers(searchKeyword);
      setCustomers(response.data);
    } catch (err) {
      console.error("Failed to search customers:", err);
      setError("Search failed or no customers found.");
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveCustomer = async (customerData) => {
    setLoading(true);
    try {
      await UserService.createUser(customerData);
      setIsModalOpen(false); 
      fetchAllCustomers(); 
    } catch (err) {
      console.error("Failed to create customer:", err);
      alert("Failed to create customer: " + (err.response?.data?.message || "Please try again."));
      setLoading(false);
    }
  };

  const columns = [
    { header: "Username", accessor: "username", key: "username" },
    { header: "Email", accessor: "email", key: "email" },
    { header: "Contact Number", accessor: "contactNumber", key: "contactNumber" },
    { header: "Address", accessor: "address", key: "address" },
    { header: "Status", accessor: "status", key: "status" },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}
      <PageHeader
        title="Customer Management"
        description="View and onboard new customers."
      />

      <div className="card m-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <div className="input-group" style={{ maxWidth: "400px" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search by name, email..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="btn btn-primary" onClick={handleSearch}>Search</button>
          </div>
          {/* Add New Customer Button */}
          <button className=" btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <i className="bi bi-plus-lg"></i> Add New Customer
          </button>
        </div>
        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={customers} />
          )}
        </div>
      </div>
      
      {/* Conditionally render the UserForm in a modal */}
      {isModalOpen && (
        <UserForm
          onSubmit={handleSaveCustomer}
          onCancel={() => setIsModalOpen(false)}
          restrictToCustomer={true} // This new prop hides the Role field
        />
      )}
      
    </AppLayout>
  );
}