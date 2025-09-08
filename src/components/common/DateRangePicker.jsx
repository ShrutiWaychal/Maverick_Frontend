import React from "react";
import PropTypes from "prop-types";

export default function DateRangePicker({ from = "", to = "", onChange, className = "" }) {
  return (
    <div className={`input-group ${className}`}>
      <span className="input-group-text"><i className="bi bi-calendar"></i></span>
      <input type="date" className="form-control" value={from} onChange={e => onChange("from", e.target.value)} />
      <input type="date" className="form-control" value={to} onChange={e => onChange("to", e.target.value)} />
    </div>
  );
}

DateRangePicker.propTypes = {
  from: PropTypes.string,
  to: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};
