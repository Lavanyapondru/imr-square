
import React from "react";
import "./VillaSpecifications.css";

const specifications = [
  {
    icon: "bi-house",
    label: "Property Type",
    value: "Independent Villa",
  },
  {
    icon: "bi-building",
    label: "Architecture",
    value: "Contemporary Design",
  },
  {
    icon: "bi-door-open",
    label: "Bedroom Layout",
    value: "3 / 4 BHK",
  },
  {
    icon: "bi-droplet",
    label: "Bathrooms",
    value: "Premium Bathrooms",
  },
  {
    icon: "bi-layers",
    label: "Structure",
    value: "Multi-Level Living",
  },
  {
    icon: "bi-car-front",
    label: "Parking",
    value: "Private Parking",
  },
  {
    icon: "bi-tree",
    label: "Outdoor Space",
    value: "Garden & Open Areas",
  },
  {
    icon: "bi-stars",
    label: "Lifestyle",
    value: "Premium Living",
  },
];

const VillaSpecifications = () => {
  return (
    <section className="villa-specifications-section">
      <div className="container">

        {/* Section Heading */}
        <div className="villa-specifications-heading">
          <span className="villa-specifications-eyebrow">
            DESIGNED FOR COMFORT
          </span>

          <h2>
            Villa <span>Specifications</span>
          </h2>

          <p>
            Discover the thoughtful details and design elements that
            define a refined villa living experience.
          </p>
        </div>

        {/* Specifications Grid */}
        <div className="villa-specifications-grid">
          {specifications.map((item, index) => (
            <div
              className="villa-specification-item"
              key={index}
            >
              <div className="villa-specification-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>

              <div className="villa-specification-content">
                <span>{item.label}</span>
                <h3>{item.value}</h3>
              </div>

              <div className="villa-specification-arrow">
                <i className="bi bi-arrow-up-right"></i>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="villa-specifications-note">
          <i className="bi bi-info-circle"></i>
          <p>
            Specifications shown are illustrative. Actual project
            configurations and features are subject to confirmation.
          </p>
        </div>

      </div>
    </section>
  );
};

export default VillaSpecifications;
