
import React from "react";
import { Link } from "react-router-dom";
import "./FeaturedVillaProject.css";

const FeaturedVillaProject = () => {
  const project = {
    name: "Luxury Villa Living",
    subtitle: "A New Perspective on Elegant Living",
    location: "Guntur, Andhra Pradesh",
    description:
      "Discover a lifestyle where contemporary architecture meets timeless elegance. Explore thoughtfully designed villa spaces, peaceful surroundings, and modern living concepts crafted to bring comfort and sophistication together.",
    image: "/images/featured-villa.jpg",
    highlights: [
      "Elegant Architectural Design",
      "Spacious Living Concepts",
      "Modern Lifestyle Features",
      "Comfortable Private Spaces",
    ],
    features: [
      {
        icon: "bi-house-door",
        title: "Villa Lifestyle",
        text: "Premium residential living",
      },
      {
        icon: "bi-stars",
        title: "Modern Design",
        text: "Contemporary architecture",
      },
      {
        icon: "bi-geo-alt",
        title: "Location",
        text: "Guntur, Andhra Pradesh",
      },
    ],
  };

  return (
    <section className="featured-villa-section" id="villa-projects">
      <div className="container">

        {/* Section Heading */}
        <div className="featured-villa-section-heading">
          <span className="featured-villa-eyebrow">
            EXPLORE OUR VILLAS
          </span>

          <h2>
            Discover Your <span>Dream Villa</span>
          </h2>

          <p>
            Explore elegant residential spaces designed for a
            comfortable and inspiring lifestyle.
          </p>
        </div>

        {/* Featured Project */}
        <div className="featured-villa-card">

          {/* Image */}
          <div className="featured-villa-image">
            <img src={project.image} alt="Luxury villa residential project" />

            <div className="featured-villa-image-badge">
              <i className="bi bi-gem"></i>
              Featured Property
            </div>
          </div>

          {/* Content */}
          <div className="featured-villa-content">

            <span className="featured-villa-location">
              <i className="bi bi-geo-alt-fill"></i>
              {project.location}
            </span>

            <h3>{project.name}</h3>

            <h4>{project.subtitle}</h4>

            <p className="featured-villa-description">
              {project.description}
            </p>

            {/* Features */}
            <div className="featured-villa-features">
              {project.features.map((feature, index) => (
                <div className="featured-villa-feature" key={index}>
                  <div className="featured-villa-feature-icon">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>

                  <div>
                    <h5>{feature.title}</h5>
                    <p>{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="featured-villa-highlights">
              <h5>Project Highlights</h5>

              <ul>
                {project.highlights.map((highlight, index) => (
                  <li key={index}>
                    <i className="bi bi-check-circle-fill"></i>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {/* Buttons */}
            <div className="featured-villa-buttons">
              <Link to="/contact" className="featured-villa-enquiry-btn">
                Enquire Now
                <i className="bi bi-arrow-right"></i>
              </Link>

              <a
                href="https://wa.me/919247949782?text=Hello%20IMR%20SQUARE%2C%20I%20am%20interested%20in%20your%20villa%20properties."
                target="_blank"
                rel="noopener noreferrer"
                className="featured-villa-whatsapp-btn"
              >
                <i className="bi bi-whatsapp"></i>
                WhatsApp
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedVillaProject;
