import React, { useState, useEffect, useCallback } from "react";
import AppLayout from "../../components/layout/AppLayout";
import PageHeader from "../../components/layout/PageHeader";
import DataTable from "../../components/common/DataTable";
import SpinnerOverlay from "../../components/widgets/SpinnerOverlay";
import UserForm from "../../components/forms/UserForm"; 
import UserService from "../../services/UserService";
import AccountService from "../../services/AccountService";
import { Form } from "react-bootstrap";

export default function CustomersList() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [customerTypeFilter, setCustomerTypeFilter] = useState("all"); // all / registered / account
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch all customers and their account count
  const fetchAllCustomers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await UserService.getAllUsers();
      const customersOnly = response.data.filter(u => u.role === "CUSTOMER");

      // Fetch account count for each customer
      const customersWithAccountCount = await Promise.all(
        customersOnly.map(async user => {
          try {
            const accountsResponse = await AccountService.getAccountsByUserId(user.userId);
            return { ...user, accountCount: accountsResponse.data.length };
          } catch (err) {
            console.error("Failed to fetch accounts for user", user.userId, err);
            return { ...user, accountCount: 0 };
          }
        })
      );

      setCustomers(customersWithAccountCount);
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

  // Search functionality
  const handleSearch = async () => {
    if (!searchKeyword.trim()) {
      fetchAllCustomers();
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await UserService.searchCustomers(searchKeyword);
      const filtered = response.data.filter(u => u.role === "CUSTOMER");
      
      const customersWithAccountCount = await Promise.all(
        filtered.map(async user => {
          try {
            const accountsResponse = await AccountService.getAccountsByUserId(user.userId);
            return { ...user, accountCount: accountsResponse.data.length };
          } catch {
            return { ...user, accountCount: 0 };
          }
        })
      );

      setCustomers(customersWithAccountCount);
    } catch (err) {
      console.error("Search failed:", err);
      setError("Search failed or no customers found.");
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  // Save new customer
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

  // Filter customers by type
  const filteredCustomers = customers.filter(user => {
    if (customerTypeFilter === "all") return true;
    if (customerTypeFilter === "registered") return user.accountCount === 0;
    if (customerTypeFilter === "account") return user.accountCount > 0;
  });

  // DataTable columns
  const columns = [
    { header: "Name", key: "name", render: user => user.name || user.username.split('@')[0] },
    { header: "Email", accessor: "email", key: "email" },
    { header: "Contact Number", accessor: "contactNumber", key: "contactNumber",render: user => user.contactNumber || "-" },
    { header: "Address", accessor: "address", key: "address",render: user => user.address || "-"  },
    { header: "Status", accessor: "status", key: "status" },
    { header: "Customer Type", key: "customerType", render: user => user.accountCount > 0 ? "Account Customer" : "Registered Customer" },
  ];

  return (
    <AppLayout>
      {loading && <SpinnerOverlay />}

      <PageHeader
        title="Customer Management"
        description="View and onboard new customers."
      />

      <div className="card m-4">
        <div className="card-header d-flex justify-content-between align-items-center flex-wrap gap-2">
          
          <div className="d-flex align-items-center gap-2">
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Search by name or email..."
              value={searchKeyword}
              onChange={e => setSearchKeyword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              style={{ width: "250px" }}
            />
            <button className="btn btn-primary btn-sm" onClick={handleSearch}>Search</button>

            <Form.Select
              size="sm"
              value={customerTypeFilter}
              onChange={e => setCustomerTypeFilter(e.target.value)}
              style={{ width: "180px" }}
            >
              <option value="all">All Customers</option>
              <option value="registered">Registered Only</option>
              <option value="account">Account Customers</option>
            </Form.Select>
          </div>

          <button className="btn btn-primary btn-sm" onClick={() => setIsModalOpen(true)}>
            <i className="bi bi-plus-lg me-1"></i> Add New Customer
          </button>

        </div>

        <div className="card-body">
          {error ? (
            <div className="alert alert-danger">{error}</div>
          ) : (
            <DataTable columns={columns} data={filteredCustomers} rowsPerPage={10} />
          )}
        </div>
      </div>

      {isModalOpen && (
        <UserForm
          onSubmit={handleSaveCustomer}
          onCancel={() => setIsModalOpen(false)}
          restrictToCustomer={true} // hides Role selection
        />
      )}
    </AppLayout>
  );
}
