
import React from "react";
import { Link } from "react-router-dom";
import "./VillasHero.css";

const VillasHero = () => {
  return (
    <section className="villas-hero">

      {/* Background Overlay */}
      <div className="villas-hero-overlay"></div>

      {/* Hero Content */}
      <div className="container villas-hero-container">
        <div className="villas-hero-content">

          {/* Eyebrow */}
          <span className="villas-hero-tag">
            <span className="villas-hero-line"></span>
            IMR SQUARE REALTY & BUILD
            <span className="villas-hero-line"></span>
          </span>

          {/* Heading */}
          <h1>
            Discover Luxury
            <br />
            <span>Villas & Premium Living</span>
          </h1>

          {/* Description */}
          <p>
            Experience thoughtfully designed villas that combine
            elegant architecture, modern comforts, and a lifestyle
            crafted around your dreams.
          </p>

          {/* Buttons */}
          <div className="villas-hero-buttons">

            <a href="#villa-projects" className="villas-hero-btn villas-btn-primary">
              Explore Villas
              <i className="bi bi-arrow-right"></i>
            </a>

            <Link to="/contact" className="villas-hero-btn villas-btn-outline">
              Enquire Now
              <i className="bi bi-chat-dots"></i>
            </Link>

          </div>

          {/* Breadcrumb */}
          <div className="villas-hero-breadcrumb">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <Link to="/properties/villas">Properties</Link>
            <i className="bi bi-chevron-right"></i>
            <span>Villas</span>
          </div>

        </div>
      </div>

      {/* Bottom Label */}
      <div className="villas-hero-bottom">
        <p>Luxury Living • Thoughtful Design • Exceptional Lifestyle</p>
      </div>

    </section>
  );
};

export default VillasHero;
