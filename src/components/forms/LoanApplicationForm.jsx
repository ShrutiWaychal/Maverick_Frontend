import React, { useState } from "react";
import PropTypes from "prop-types";

export default function LoanApplicationForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({
    userId: initialValues.userId || "",
    loanType: initialValues.loanType || "Home Loan",
    amount: initialValues.amount || "",
    tenure: initialValues.tenure || "",
    status: initialValues.status || "Pending",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="p-3">
      <div className="mb-3">
        <label className="form-label">User ID</label>
        <input
          type="text"
          name="userId"
          className="form-control"
          value={form.userId}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Loan Type</label>
        <select
          name="loanType"
          className="form-select"
          value={form.loanType}
          onChange={handleChange}
        >
          <option>Home Loan</option>
          <option>Car Loan</option>
          <option>Personal Loan</option>
          <option>Education Loan</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Loan Amount</label>
        <input
          type="number"
          name="amount"
          className="form-control"
          value={form.amount}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Tenure (in months)</label>
        <input
          type="number"
          name="tenure"
          className="form-control"
          value={form.tenure}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Status</label>
        <select
          name="status"
          className="form-select"
          value={form.status}
          onChange={handleChange}
        >
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary">Submit</button>
    </form>
  );
}

LoanApplicationForm.propTypes = {
  initialValues: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
};
