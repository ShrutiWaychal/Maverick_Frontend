// src/pages/auth/Login.jsx

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { useAuth } from "../../components/context/AuthContext";
import UserService from "../../services/UserService";

export default function Login() {
  const { login, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      const result = await login({ email, password });

      if (!result.success) {
        setError(result.message || "Invalid credentials. Please try again.");
        return;
      }

      const role = result.role?.toUpperCase();

      switch (role) {
        case "ADMIN":
          navigate("/admin/dashboard");
          break;
        case "EMPLOYEE":
          navigate("/employee/dashboard");
          break;
        case "CUSTOMER":
          const profileRes = await UserService.getMyProfile();
          if (profileRes.data.status === "Active") {
            navigate("/customer/dashboard");
          } else {
            navigate("/customer/complete-profile");
          }
          break;
        default:
          setError("Login failed: Unknown user role.");
          logout();
          break;
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again later.");
      console.error("Login Error:", err);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg border-0" style={{ width: "450px" }}>
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <h3 className="fw-bold" style={{ color: "var(--primary)" }}>
              Maverick Bank Portal
            </h3>
            <p className="text-muted">Welcome back! Please log in to your account.</p>
          </div>
          <Form onSubmit={handleSubmit}>
            {error && <Alert variant="danger" className="p-2 text-center">{error}</Alert>}
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com" required />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
            </Form.Group>
            <div className="d-grid">
              <Button type="submit" variant="primary" size="lg" disabled={loading}>
                {loading ? (<><Spinner animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />Logging In...</>) : ("Login")}
              </Button>
            </div>
          </Form>
          <div className="text-center mt-4">
            <small className="text-muted">
              Don’t have an account? <Link to="/register">Register Here</Link>
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}
