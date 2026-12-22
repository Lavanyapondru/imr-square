
import React from "react";
import { ArrowRight, PhoneCall, Building2 } from "lucide-react";
import { Link } from "react-router-dom";

import "./ServicesCTA.css";

const ServicesCTA = () => {
  return (
    <section className="imr-services-cta">

      {/* DECORATIVE BACKGROUND */}
      <div className="imr-services-cta-decoration"></div>

      <div className="container">

        <div className="imr-services-cta-content">

          {/* ICON */}
          <div className="imr-services-cta-icon">
            <Building2 />
          </div>

          {/* EYEBROW */}
          <span className="imr-services-cta-eyebrow">
            YOUR PROPERTY JOURNEY STARTS HERE
          </span>

          {/* HEADING */}
          <h2>
            Looking for the Right
            <span> Real Estate Solution?</span>
          </h2>

          {/* DESCRIPTION */}
          <p>
            Whether you are exploring residential properties,
            planning your dream villa, or looking for investment
            opportunities, IMR SQUARE Realty & Build is here
            to help you take the next step.
          </p>

          {/* BUTTONS */}
          <div className="imr-services-cta-buttons">

            <Link
              to="/contact"
              className="imr-services-cta-primary"
            >
              Enquire Now
              <ArrowRight size={18} />
            </Link>

            <a
              href="tel:+919247949782"
              className="imr-services-cta-secondary"
            >
              <PhoneCall size={18} />
              Call Us Today
            </a>

          </div>

        </div>

      </div>

      {/* BOTTOM GOLD LINE */}
      <div className="imr-services-cta-bottom-line"></div>

    </section>
  );
};

export default ServicesCTA;
