import React, { useState } from "react";
import PropTypes from "prop-types";

export default function TransactionForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({
    fromAccount: initialValues.fromAccount || "",
    toAccount: initialValues.toAccount || "",
    amount: initialValues.amount || "",
    description: initialValues.description || "",
    method: initialValues.method || "NEFT",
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
        <label className="form-label">From Account</label>
        <input
          type="text"
          name="fromAccount"
          className="form-control"
          value={form.fromAccount}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">To Account</label>
        <input
          type="text"
          name="toAccount"
          className="form-control"
          value={form.toAccount}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Amount</label>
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
        <label className="form-label">Description</label>
        <textarea
          name="description"
          className="form-control"
          rows="2"
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Transfer Method</label>
        <select
          name="method"
          className="form-select"
          value={form.method}
          onChange={handleChange}
        >
          <option>NEFT</option>
          <option>RTGS</option>
          <option>IMPS</option>
          <option>UPI</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary">Transfer</button>
    </form>
  );
}

TransactionForm.propTypes = {
  initialValues: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
};
