import React, { useState } from "react";
import { register } from "../api/authService";
import "../styles/Auth.css"; // shared styles for login & register

const RegisterForm = () => {
  const [activeRole, setActiveRole] = useState("ROLE_CANDIDATE"); // default active tab
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(formData.username, formData.email, formData.password, activeRole);
      alert(`${activeRole === "ROLE_CANDIDATE" ? "Candidate" : "Recruiter"} registered successfully!`);
    } catch (err) {
      console.error(err);
      alert("Registration failed!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>

        {/* Role Switch Tabs */}
        <div className="role-tabs">
          <button
            className={activeRole === "ROLE_CANDIDATE" ? "active" : ""}
            onClick={() => setActiveRole("ROLE_CANDIDATE")}
            type="button"
          >
            Candidate
          </button>
          <button
            className={activeRole === "ROLE_RECRUITER" ? "active" : ""}
            onClick={() => setActiveRole("ROLE_RECRUITER")}
            type="button"
          >
            Recruiter
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn-primary">Register</button>
        </form>

        <p className="auth-switch">
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterForm;
