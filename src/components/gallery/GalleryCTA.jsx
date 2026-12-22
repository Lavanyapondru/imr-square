
import React from "react";
import { Link } from "react-router-dom";
import "./GalleryCTA.css";

const GalleryCTA = () => {
  return (
    <section className="imr-gallery-cta-section">
      <div className="imr-gallery-cta-container">

        {/* DECORATIVE ELEMENT */}

        <div className="imr-gallery-cta-decoration">
          <span></span>
        </div>

        {/* CONTENT */}

        <div className="imr-gallery-cta-content">
          <span className="imr-gallery-cta-subtitle">
            YOUR DREAM PROPERTY AWAITS
          </span>

          <h2>
            Found Your <span>Dream Space?</span>
          </h2>

          <p>
            Every great journey begins with the right place.
            Let IMR SQUARE Realty & Build help you discover
            a property that feels like home.
          </p>

          {/* BUTTONS */}

          <div className="imr-gallery-cta-buttons">
            <Link
              to="/contact"
              className="imr-gallery-cta-primary"
            >
              Enquire Now
              <i className="bi bi-arrow-right"></i>
            </Link>

            <a
              href="tel:+919247949782"
              className="imr-gallery-cta-secondary"
            >
              <i className="bi bi-telephone"></i>
              Call Us Today
            </a>
          </div>
        </div>

        {/* BRAND SIGNATURE */}

        <div className="imr-gallery-cta-signature">
          IMR SQUARE <span>REALTY & BUILD</span>
        </div>

      </div>
    </section>
  );
};

export default GalleryCTA;
