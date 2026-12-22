
import React from "react";
import "./ProjectHighlights.css";

const highlights = [
  {
    icon: "bi-buildings",
    title: "Elegant Architecture",
    description:
      "Explore thoughtfully designed villa concepts that combine contemporary architecture with timeless elegance.",
  },
  {
    icon: "bi-layout-text-window",
    title: "Spacious Living",
    description:
      "Discover spacious layout concepts designed to create a comfortable and welcoming living environment.",
  },
  {
    icon: "bi-sun",
    title: "Natural Light & Air",
    description:
      "Experience design ideas that embrace natural light, openness, and a refreshing connection with the outdoors.",
  },
  {
    icon: "bi-tree",
    title: "Private Outdoor Spaces",
    description:
      "Imagine peaceful outdoor surroundings where you can relax, unwind, and enjoy moments with family.",
  },
  {
    icon: "bi-house-heart",
    title: "Modern Lifestyle",
    description:
      "A villa lifestyle concept that brings together privacy, comfort, functionality, and everyday convenience.",
  },
  {
    icon: "bi-gem",
    title: "Thoughtful Design",
    description:
      "Discover an approach to residential design focused on refined details, practical spaces, and lasting appeal.",
  },
];

const ProjectHighlights = () => {
  return (
    <section className="villa-highlights-section" id="villa-highlights">
      <div className="container">
        {/* Section Heading */}
        <div className="villa-highlights-heading">
          <span className="villa-highlights-eyebrow">
            THE VILLA EXPERIENCE
          </span>

          <h2>
            Project <span>Highlights</span>
          </h2>

          <p>
            Discover the elements that inspire a refined villa lifestyle,
            where thoughtful design, spacious living, and everyday comfort
            come together.
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="row g-4 villa-highlights-grid">
          {highlights.map((item, index) => (
            <div className="col-lg-4 col-md-6 col-12" key={index}>
              <div className="villa-highlight-card">
                <div className="villa-highlight-icon">
                  <i className={`bi ${item.icon}`}></i>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="villa-highlight-bottom-line"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectHighlights;
