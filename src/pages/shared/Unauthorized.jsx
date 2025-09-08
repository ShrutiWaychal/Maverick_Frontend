import React from "react";

export default function Unauthorized() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 text-danger">403</h1>
      <p className="lead">You don’t have permission to view this page.</p>
      <a href="/" className="btn btn-primary mt-3">Go Home</a>
    </div>
  );
}
