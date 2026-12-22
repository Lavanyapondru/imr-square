
import React from "react";
import { ArrowRight, PhoneCall } from "lucide-react";
import { Link } from "react-router-dom";

import "./ProjectsCTA.css";

const ProjectsCTA = () => {
  return (
    <section className="imr-projects-cta">

      <div className="imr-projects-cta-overlay"></div>

      <div className="container">

        <div className="imr-projects-cta-content">

          <span className="imr-projects-cta-label">
            YOUR DREAM PROPERTY STARTS HERE
          </span>

          <h2>
            Find the Perfect Property
            <span> for Your Future</span>
          </h2>

          <p>
            Explore thoughtfully planned properties with IMR SQUARE.
            Let us help you find the right space for your lifestyle
            and investment goals.
          </p>

          <div className="imr-projects-cta-buttons">

            <Link
              to="/contact"
              className="imr-projects-cta-btn"
            >
              Enquire Now
              <ArrowRight size={18} />
            </Link>

            <a
              href="tel:+919247949782"
              className="imr-projects-cta-phone"
            >
              <PhoneCall size={18} />
              Call Us Today
            </a>

          </div>

        </div>

      </div>

      <div className="imr-projects-cta-bottom-line"></div>

    </section>
  );
};

export default ProjectsCTA;
