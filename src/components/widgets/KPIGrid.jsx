import React from "react";
import PropTypes from "prop-types";

// We change this component to accept 'children' instead of a 'stats' array.
export default function KPIGrid({ children, className = "" }) {
  // We remove the mapping logic and simply render the children.
  return (
    <div className={`row g-3 ${className}`}>
      {React.Children.map(children, (child) => (
        <div className="col-12 col-sm-6 col-lg-3">
          {child}
        </div>
      ))}
    </div>
  );
}

KPIGrid.propTypes = {
  // We now expect 'children' instead of a 'stats' array.
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};