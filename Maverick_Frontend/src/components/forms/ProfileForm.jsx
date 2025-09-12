import React, { useState } from "react";
import PropTypes from "prop-types";

export default function ProfileForm({ initialValues = {}, onSubmit }) {
  const [form, setForm] = useState({
    name: initialValues.name || initialValues.username?.split("@")[0] || "",
    email: initialValues.email || "",
    contactNumber: initialValues.contactNumber || "",
    address: initialValues.address || "",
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
        <label className="form-label">Name</label>
        <input
          type="text"
          name="username"
          className="form-control"
          value={form.name}
          onChange={handleChange}
          required
        />
      </div>


      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={form.email}
          onChange={handleChange}
          required
          disabled
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Contact Number</label>
        <input
          type="text"
          name="contactNumber"
          className="form-control"
          value={form.contactNumber}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Address</label>
        <textarea
          name="address"
          className="form-control"
          rows="2"
          value={form.address}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="btn btn-primary">Update Profile</button>
    </form>
  );
}

ProfileForm.propTypes = {
  initialValues: PropTypes.object,
  onSubmit: PropTypes.func.isRequired,
};
