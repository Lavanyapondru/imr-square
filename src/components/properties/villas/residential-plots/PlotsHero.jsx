
import React from "react";
import { Link } from "react-router-dom";
import "./PlotsHero.css";

const PlotsHero = () => {
  return (
    <section className="plots-hero-section">
      <div className="plots-hero-overlay"></div>

      <div className="container plots-hero-container">
        {/* BREADCRUMB */}
        <div className="plots-hero-breadcrumb">
          <Link to="/">Home</Link>
          <i className="bi bi-chevron-right"></i>
          <Link to="/properties/villas">Properties</Link>
          <i className="bi bi-chevron-right"></i>
          <span>Residential Plots</span>
        </div>

        {/* HERO CONTENT */}
        <div className="plots-hero-content">
          <span className="plots-hero-eyebrow">
            IMR SQUARE REALTY & BUILD
          </span>

          <h1>
            Find Your Perfect
            <span> Piece of Land</span>
          </h1>

          <p>
            Discover thoughtfully planned residential plots designed
            to inspire your dream home, future investment, and a
            lifestyle built around your vision.
          </p>

          <div className="plots-hero-buttons">
            <a href="#plot-projects" className="plots-hero-primary-btn">
              Explore Plots
              <i className="bi bi-arrow-right"></i>
            </a>

            <Link to="/contact" className="plots-hero-secondary-btn">
              Enquire Now
              <i className="bi bi-chat-dots"></i>
            </Link>
          </div>
        </div>

        {/* BOTTOM TAGLINE */}
        <div className="plots-hero-bottom">
          <span></span>
          <p>Build Your Vision. Create Your Future.</p>
        </div>
      </div>
    </section>
  );
};

export default PlotsHero;
