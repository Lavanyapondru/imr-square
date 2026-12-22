
import React from "react";
import "./ContactMap.css";

const ContactMap = () => {
  const mapQuery = "IMR SQUARE Realty & Build, Guntur, Andhra Pradesh";

  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    mapQuery
  )}`;

  return (
    <section className="contact-map-section">
      <div className="container">

        {/* Section Heading */}
        <div className="contact-map-heading">
          <span className="contact-map-subtitle">
            FIND OUR LOCATION
          </span>

          <h2>
            Visit <span>IMR SQUARE</span>
          </h2>

          <p>
            We welcome you to connect with our team for property
            enquiries, real estate consultation, and construction services.
          </p>
        </div>

        {/* Map and Office Details */}
        <div className="contact-map-wrapper">

          {/* Google Map */}
          <div className="contact-map-frame">
            <iframe
              title="IMR SQUARE Realty and Build Location in Guntur"
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Location Details */}
          <div className="contact-map-details">

            <div className="contact-map-icon">
              <i className="bi bi-geo-alt-fill"></i>
            </div>

            <span className="contact-map-label">
              OUR OFFICE LOCATION
            </span>

            <h3>IMR SQUARE Realty & Build</h3>

            <p className="contact-map-address">
              Guntur, Andhra Pradesh
              <br />
              India – 522005
            </p>

            <div className="contact-map-divider"></div>

            <div className="contact-map-detail-item">
              <i className="bi bi-telephone-fill"></i>
              <a href="tel:+919247949782">
                +91 92479 49782
              </a>
            </div>

            <div className="contact-map-detail-item">
              <i className="bi bi-envelope-fill"></i>
              <a href="mailto:imrsquare29@gmail.com">
                imrsquare29@gmail.com
              </a>
            </div>

            <p className="contact-map-note">
              Connect with us to schedule a property visit or
              discuss your real estate requirements.
            </p>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-map-directions-btn"
            >
              <i className="bi bi-map"></i>
              Get Directions
              <i className="bi bi-arrow-up-right"></i>
            </a>

          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactMap;
