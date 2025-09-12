import React from "react";
import PropTypes from "prop-types";

export default function SearchBar({ value, onChange, className = "" }) {
  return (
    <div className={`input-group ${className}`}>
      <span className="input-group-text"><i className="bi bi-search"></i></span>
      <input
        type="text"
        className="form-control"
        placeholder="Search..."
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

SearchBar.propTypes = {
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  className: PropTypes.string,
};

