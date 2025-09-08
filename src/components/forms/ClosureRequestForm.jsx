import React, { useState } from "react";
import PropTypes from "prop-types";

export default function ClosureRequestForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({
    accountId: initialValues.accountId || "",
    reason: initialValues.reason || "",
    requestDate: initialValues.requestDate || new Date().toISOString().split("T")[0],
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
        <label className="form-label">Account ID</label>
        <input
          type="text"
          name="accountId"
          className="form-control"
          value={form.accountId}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Reason for Closure</label>
        <textarea
          name="reason"
          className="form-control"
          rows="3"
          value={form.reason}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Request Date</label>
        <input
          type="date"
          name="requestDate"
          className="form-control"
          value={form.requestDate}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="btn btn-danger">Submit Request</button>
    </form>
  );
}

ClosureRequestForm.propTypes = {
  initialValues: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
};
