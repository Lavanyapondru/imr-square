
import React from "react";
import "./ContactHero.css";

const ContactHero = () => {
  return (
    <section className="imr-contact-hero">
      <div className="imr-contact-hero-overlay"></div>

      <div className="imr-contact-hero-content">
        <span className="imr-contact-hero-subtitle">
          IMR SQUARE REALTY & BUILD
        </span>

        <div className="imr-contact-gold-line"></div>

        <h1>
          Contact <span>Us</span>
        </h1>

        <p>
          Let's find the perfect space for your future.
          Connect with our team and take the first step
          towards your dream property.
        </p>

        <div className="imr-contact-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span className="imr-contact-current">Contact Us</span>
        </div>
      </div>

      <div className="imr-contact-hero-bottom">
        <span>We're Here To Help You Find Your Dream Property</span>
      </div>
    </section>
  );
};

export default ContactHero;
