import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/LoginPage.css"; // reuse your animated login page CSS
import { register } from "../api/authService";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai"; // eye icon

function RegisterPage() {
  const [activeRole, setActiveRole] = useState("ROLE_CANDIDATE"); // default tab
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("❌ Passwords do not match!");
      return;
    }
    try {
      await register(formData.username, formData.email, formData.password, activeRole);
      setMessage("✅ Registration successful! You can now login.");
      setFormData({ username: "", email: "", password: "", confirmPassword: "" });
    } catch (err) {
      console.error(err);
      setMessage("❌ Registration failed. Try again.");
    }
  };

  /*const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Data:", { ...formData, role: activeRole });
    // Call your registration API here
  };*/

  return (
    <div className="login-page"> {/* animated background */}
      <div className="login-container"> {/* glassmorphic container */}
        <h2 style={{ color: "#fff" }}>Sign Up</h2>

        {/* Role tabs */}
        <div className="role-tabs" style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
          <button
            type="button"
            className={activeRole === "ROLE_CANDIDATE" ? "active-tab" : ""}
            onClick={() => setActiveRole("ROLE_CANDIDATE")}
          >
            Candidate
          </button>
          <button
            type="button"
            className={activeRole === "ROLE_RECRUITER" ? "active-tab" : ""}
            onClick={() => setActiveRole("ROLE_RECRUITER")}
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
{/* Password field with show/hide */}
<div style={{ position: "relative" }}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ paddingRight: "190px" }}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              {showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </span>
          </div>

          {/* Confirm Password field with show/hide */}
          <div style={{ position: "relative" }}>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Re-enter Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              style={{ paddingRight: "190px" }}
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                color: "#fff",
              }}
            >
              {showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
            </span>
          </div>

          <button type="submit">Sign Up</button>
        </form>

        {/* Feedback message */}
{message && (
  <p
    style={{
      color: message.startsWith("✅") ? "lightgreen" : "red",
      textAlign: "center",
      marginTop: "10px",
    }}
  >
    {message}
  </p>
)}

<p style={{ marginTop: "15px" }}>
  Already have an account?{" "}
  <Link to="/login" style={{ color: "#4f5dfc", fontWeight: "bold" }}>
    Sign In
  </Link>
</p>
      </div>
    </div>
  );
}

export default RegisterPage;
