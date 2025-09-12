import React from "react";
import PropTypes from "prop-types";

export default function SpinnerOverlay({ fullScreen = true }) {
  return (
    <div
      className={`d-flex justify-content-center align-items-center ${
        fullScreen ? "vh-100 bg-light bg-opacity-50" : "py-3"
      }`}
    >
      <div className="spinner-border text-primary" role="status" aria-label="Loading">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

SpinnerOverlay.propTypes = {
  fullScreen: PropTypes.bool,
};
