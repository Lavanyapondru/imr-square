
import React from "react";
import "./ContactInfo.css";

const contactDetails = [
  {
    icon: "bi-telephone",
    title: "Call Us",
    subtitle: "Speak with our team",
    value: "+91 92479 49782",
    link: "tel:+919247949782",
    action: "Call Now",
  },
  {
    icon: "bi-envelope",
    title: "Email Us",
    subtitle: "Send us your enquiry",
    value: "imrsquare29@gmail.com",
    link: "mailto:imrsquare29@gmail.com",
    action: "Send Email",
  },
  {
    icon: "bi-geo-alt",
    title: "Visit Our Office",
    subtitle: "Our business location",
    value: "Guntur, Andhra Pradesh - 522005",
    link: "https://www.google.com/maps/search/?api=1&query=IMR+SQUARE+Realty+and+Build+Guntur+Andhra+Pradesh",
    action: "View Location",
  },
  {
    icon: "bi-whatsapp",
    title: "WhatsApp Us",
    subtitle: "Connect with us instantly",
    value: "+91 92479 49782",
    link: "https://wa.me/919247949782",
    action: "Chat With Us",
  },
];

const ContactInfo = () => {
  return (
    <section className="imr-contact-info-section">
      <div className="imr-contact-info-container">

        {/* SECTION HEADING */}

        <div className="imr-contact-info-heading">
          <span className="imr-contact-info-subtitle">
            GET IN TOUCH
          </span>

          <h2>
            We'd Love To <span>Hear From You</span>
          </h2>

          <div className="imr-contact-info-line"></div>

          <p>
            Have a question about a property or looking for the right
            investment opportunity? Connect with us through any of
            the following channels.
          </p>
        </div>

        {/* CONTACT CARDS */}

        <div className="imr-contact-info-grid">
          {contactDetails.map((item, index) => (
            <div className="imr-contact-info-card" key={index}>

              <div className="imr-contact-info-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>

              <h3>{item.title}</h3>

              <p className="imr-contact-info-subtext">
                {item.subtitle}
              </p>

              <div className="imr-contact-info-value">
                {item.value}
              </div>

              <a
                href={item.link}
                className="imr-contact-info-link"
                target={
                  item.icon === "bi-geo-alt" ||
                  item.icon === "bi-whatsapp"
                    ? "_blank"
                    : undefined
                }
                rel={
                  item.icon === "bi-geo-alt" ||
                  item.icon === "bi-whatsapp"
                    ? "noopener noreferrer"
                    : undefined
                }
              >
                {item.action}
                <i className="bi bi-arrow-right"></i>
              </a>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ContactInfo;
