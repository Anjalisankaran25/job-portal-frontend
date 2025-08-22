// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  if (!token) {
    // No token → redirect to login
    return <Navigate to="/login" />;
  }

  if (role && userRole !== role) {
    // Role mismatch → redirect to home or login
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
