import React from "react";
import { useAuth } from "../../components/context/AuthContext";
import { useNavigate } from "react-router-dom";
import AppNavbar from "../../components/layout/AppNavbar";

export default function Homepage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="d-flex flex-column vh-100">
      {/* Navbar */}
      <AppNavbar
        userName={user?.email || "Guest"}
        onLogout={() => {
          navigate("/");
        }}
      />

      {/* Hero Section */}
      <main className="flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center px-4"
            style={{ 
              background: "linear-gradient(to right, #007bff, #265a81ff)", 
              color: "#fff",
              height: "70vh"
            }}>
        <h1 className="display-3 fw-bold mb-3 animate__animated animate__fadeInDown">
          Welcome to Maverick Bank
        </h1>
        <p className="lead mb-4 animate__animated animate__fadeInUp">
          Secure, fast, and convenient online banking at your fingertips.
        </p>

        {!user && (
          <div className="d-flex gap-3 animate__animated animate__fadeInUp animate__delay-1s">
            <button
              className="btn btn-light btn-lg shadow-sm"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              className="btn btn-outline-light btn-lg shadow-sm"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </div>
        )}
      </main>

      {/* Features Section */}
      <section className="container py-5">
        <h2 className="text-center mb-5">Why Choose Maverick Bank?</h2>
        <div className="row text-center">
          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm border-0 hover-shadow">
              <div className="card-body">
                <i className="bi bi-shield-lock display-4 mb-3 text-primary"></i>
                <h5 className="card-title">Secure Banking</h5>
                <p className="card-text">Your money is safe with advanced security systems.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm border-0 hover-shadow">
              <div className="card-body">
                <i className="bi bi-arrow-left-right display-4 mb-3 text-primary"></i>
                <h5 className="card-title">Fast Transfers</h5>
                <p className="card-text">Send money instantly to anyone, anytime.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm border-0 hover-shadow">
              <div className="card-body">
                <i className="bi bi-wallet2 display-4 mb-3 text-primary"></i>
                <h5 className="card-title">Manage Loans</h5>
                <p className="card-text">Easily track and manage your loans online.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm border-0 hover-shadow">
              <div className="card-body">
                <i className="bi bi-headset display-4 mb-3 text-primary"></i>
                <h5 className="card-title">24/7 Support</h5>
                <p className="card-text">We are here to help you anytime you need.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-light text-center py-3 mt-auto">
        &copy; {new Date().getFullYear()} Maverick Bank. All rights reserved.
      </footer>
    </div>
  );
}
