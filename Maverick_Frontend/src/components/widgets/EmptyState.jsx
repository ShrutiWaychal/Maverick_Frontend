import React from "react";
import PropTypes from "prop-types";

export default function EmptyState({ message = "No data available." }) {
  return (
    <div className="alert alert-info text-center shadow-sm rounded py-3">
      <i className="bi bi-info-circle me-2"></i>
      {message}
    </div>
  );
}

EmptyState.propTypes = {
  message: PropTypes.string,
};
