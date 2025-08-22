import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import "../styles/Home.css"; // Reuse the home page CSS for background and navbar

function Layout() {
  const location = useLocation(); // Get current route

  return (
    <div className="home">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">JOBPORTAL</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* Show login button only on Home page */}
        {location.pathname === "/" && (
          <Link to="/login">
            <button className="btn-login">Login</button>
          </Link>
        )}
      </nav>

      {/* Page Content */}
      <Outlet /> {/* This is where the current page content will render */}
    </div>
  );
}

export default Layout;
