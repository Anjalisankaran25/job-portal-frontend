import React from "react";
import "../styles/Home.css";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Find Your Dream Job</h1>
          <p>Explore thousands of job opportunities from top companies.</p>
          <button className="btn-primary">Get Started</button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>Easy to Apply</h3>
          <p>Submit applications quickly and efficiently.</p>
        </div>
        <div className="feature-card">
          <h3>Verified Companies</h3>
          <p>Work with trusted and top-rated companies.</p>
        </div>
        <div className="feature-card">
          <h3>Career Guidance</h3>
          <p>Get advice and tips to grow your career.</p>
        </div>
      </section>
    </>
  );
}

export default Home;
