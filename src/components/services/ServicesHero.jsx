
import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import "./ServicesHero.css";

const ServicesHero = () => {
  return (
    <section className="imr-services-hero">

      {/* BACKGROUND OVERLAY */}
      <div className="imr-services-hero-overlay"></div>

      {/* HERO CONTENT */}
      <div className="container">

        <div className="imr-services-hero-content">

          <span className="imr-services-hero-eyebrow">
            OUR PROFESSIONAL SERVICES
          </span>

          <h1>
            Real Estate Solutions
            <span> For Your Future</span>
          </h1>

          <div className="imr-services-hero-divider"></div>

          <p>
            From property selection and residential development
            to construction and real estate investment, IMR SQUARE
            Realty & Build offers solutions designed around
            your aspirations.
          </p>

          {/* BREADCRUMB */}
          <div className="imr-services-breadcrumb">

            <Link to="/">
              Home
            </Link>

            <ChevronRight size={16} />

            <span>Services</span>

          </div>

        </div>

      </div>

      {/* BOTTOM ACCENT */}
      <div className="imr-services-hero-bottom-line"></div>

    </section>
  );
};

export default ServicesHero;
