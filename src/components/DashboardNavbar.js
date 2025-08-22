import React from "react";
import "./DashboardNavbar.css";

function DashboardNavbar({ onLogout, username }) {
  return (
    <nav className="dashboard-navbar">
      <div className="navbar-left">JOBPORTAL</div>
      <div className="navbar-right">
        {username && <span className="username">Hello, {username}</span>}
        <button onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default DashboardNavbar;

