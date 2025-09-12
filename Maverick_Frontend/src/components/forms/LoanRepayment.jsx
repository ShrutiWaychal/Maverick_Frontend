import React, { useState } from "react";
import PropTypes from "prop-types";

export default function LoanRepaymentForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({
    loanId: initialValues.loanId || "",
    amount: initialValues.amount || "",
    repaymentDate: initialValues.repaymentDate || "",
    method: initialValues.method || "NetBanking",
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
        <label className="form-label">Loan ID</label>
        <input
          type="text"
          name="loanId"
          className="form-control"
          value={form.loanId}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Repayment Amount</label>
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
        <label className="form-label">Repayment Date</label>
        <input
          type="date"
          name="repaymentDate"
          className="form-control"
          value={form.repaymentDate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Payment Method</label>
        <select
          name="method"
          className="form-select"
          value={form.method}
          onChange={handleChange}
        >
          <option>NetBanking</option>
          <option>UPI</option>
          <option>Debit Card</option>
          <option>Credit Card</option>
        </select>
      </div>

      <button type="submit" className="btn btn-success">Repay Loan</button>
    </form>
  );
}

LoanRepaymentForm.propTypes = {
  initialValues: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
};
