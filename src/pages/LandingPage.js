import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="company-name">Paradise Nursery Co.</h1>
          <p className="company-description">
            Welcome to Paradise Nursery, where green dreams come to life! We are
            your premier destination for high-quality houseplants that bring
            nature's beauty into your home. Our carefully curated collection
            features plants perfect for beginners and seasoned plant enthusiasts
            alike. From air-purifying snake plants to vibrant flowering
            beauties, we help you create your own indoor paradise. With over 10
            years of experience, we're committed to providing healthy plants and
            expert care advice to help your green friends thrive.
          </p>
          <Link to="/products" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
