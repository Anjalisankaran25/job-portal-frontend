import React, { useState } from "react";
//import { Link } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/authService";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
   const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(username, password);

       // Save token in localStorage
      const { accessToken, tokenType, role } = res;
      localStorage.setItem("token", `${tokenType} ${accessToken}`);
      localStorage.setItem("role", role);

      setMessage("✅ Login successful! Token saved. Token & role: ",res.token,res.role);
      console.log("JWT:", res.token);

      // Redirect based on role
      if (role === "RECRUITER") navigate("/recruiter");
      else if (role === "CANDIDATE") navigate("/candidate");
      else if (role === "ADMIN") navigate("/admin");
      else navigate("/");

    } catch (err) {
      setMessage("❌ Login failed. Check credentials.");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Sign In</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Sign In</button>
      <p>{message}</p>

      {/* Register link */}
      <p style={{ marginTop: "10px", color: "#ccc" }}>
        Don’t have an account?{" "}
        <Link to="/register" style={{ color: "#4f5dfc", fontWeight: "bold", textDecoration: "none" }}>
          Sign Up
        </Link>
      </p>
    </form>
  );
}

export default LoginForm;
