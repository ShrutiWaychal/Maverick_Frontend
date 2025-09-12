import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom"; 

export default function PageHeader({ title, description, children }) {
  return (
   
    <div className="page-header d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
      
      {/* Title and Description */}
      <div>
        <h2 className="mb-1">{title}</h2>
        {description && <p className="text-muted mb-0">{description}</p>}
      </div>

    
      <div className="d-flex gap-2">
        {children}
      </div>
      
    </div>
  );
}

PageHeader.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  children: PropTypes.node, 
};