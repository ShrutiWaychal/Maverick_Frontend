import React from "react";
import PropTypes from "prop-types";

export default function StatCard({
  title,
  value,
  icon = "bi-bar-chart",
  color = "primary",
  footer,
  className = "",
}) {
  return (
    <div className={`card h-100 border-0 shadow-sm ${className}`}>
      <div className="card-body d-flex flex-column justify-content-between">
        <div className="d-flex align-items-center justify-content-between">
          <h6 className="mb-0 text-muted">{title}</h6>
          <span className={`icon-circle bg-${color} bg-opacity-10 text-${color}`}>
            <i className={`bi ${icon}`} role="img" aria-label={title} />
          </span>
        </div>
        <div className="h3 fw-bold mt-2">{value}</div>
        {footer && <small className="text-muted">{footer}</small>}
      </div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.string,
  color: PropTypes.string,
  footer: PropTypes.string,
  className: PropTypes.string,
};
