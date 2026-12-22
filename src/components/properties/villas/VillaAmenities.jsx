
import React from "react";
import "./VillaAmenities.css";

const amenitiesTop = [
  { icon: "bi-tree", title: "Landscaped Gardens" },
  { icon: "bi-water", title: "Water Features" },
  { icon: "bi-house-heart", title: "Premium Living" },
  { icon: "bi-car-front", title: "Private Parking" },
  { icon: "bi-sun", title: "Open Spaces" },
  { icon: "bi-shield-check", title: "Secure Community" },
];

const amenitiesBottom = [
  { icon: "bi-cup-hot", title: "Relaxation Spaces" },
  { icon: "bi-people", title: "Family Lifestyle" },
  { icon: "bi-flower1", title: "Green Surroundings" },
  { icon: "bi-lightbulb", title: "Modern Design" },
  { icon: "bi-bicycle", title: "Active Lifestyle" },
  { icon: "bi-stars", title: "Premium Experience" },
];

const AmenityRow = ({ items, direction }) => {
  return (
    <div className={`villa-amenity-track-wrapper ${direction}`}>
      <div className="villa-amenity-track">
        {[...items, ...items].map((item, index) => (
          <div
            className="villa-amenity-card"
            key={`${item.title}-${index}`}
            aria-hidden={index >= items.length ? "true" : undefined}
          >
            <div className="villa-amenity-icon">
              <i className={`bi ${item.icon}`}></i>
            </div>

            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

const VillaAmenities = () => {
  return (
    <section className="villa-amenities-section">
      <div className="container">
        <div className="villa-amenities-heading">
          <span>AMENITIES & LIFESTYLE</span>

          <h2>
            A Lifestyle Beyond <em>Ordinary</em>
          </h2>

          <p>
            Discover the thoughtful spaces and lifestyle concepts
            that make villa living truly special.
          </p>
        </div>
      </div>

      <div className="villa-amenities-marquee">
        <AmenityRow items={amenitiesTop} direction="villa-scroll-left" />
        <AmenityRow items={amenitiesBottom} direction="villa-scroll-right" />
      </div>
    </section>
  );
};

export default VillaAmenities;
