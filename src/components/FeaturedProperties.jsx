
import { useEffect, useRef, useState } from "react";
import "./FeaturedProperties.css";

const properties = [
  {
    id: 1,
    title: "Luxury Independent Villas",
    category: "Luxury Villas",
    status: "Premium Living",
    location: "Guntur, Andhra Pradesh",
    image: "/images/featured-villa.jpg",
    size: "3 BHK / 4 BHK",
    area: "Custom Built",
    price: "₹ Price on Request",
     path: "/properties/villas",
    description:
      "Discover thoughtfully designed villas with modern architecture, elegant interiors, and comfortable living spaces.",
  },
  {
    id: 2,
    title: "Premium Residential Plots",
    category: "Residential Plots",
    status: "Featured",
    location: "Guntur & Surroundings",
    image: "/images/featured-plots.jpg",
    size: "150 - 300 Sq. Yards",
    area: "Residential Layout",
    price: "₹ Price on Request",
     path: "/properties/villas",
    description:
      "Explore residential plots in promising locations with planned infrastructure and convenient access.",
  },
  {
    id: 3,
    title: "Modern Residential Apartments",
    category: "Apartments",
    status: "Modern Living",
    location: "Guntur, Andhra Pradesh",
    image: "/images/featured-apartments.jpg",
    size: "2 BHK / 3 BHK",
    area: "Contemporary Homes",
    price: "₹ Price on Request",
     path: "/properties/villas",
    description:
      "Find comfortable modern apartments designed to support everyday convenience and a quality lifestyle.",
  },
];

function FeaturedProperties() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="imr-featured-section"
      ref={sectionRef}
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div
          className={`imr-featured-header ${
            visible ? "imr-featured-visible" : ""
          }`}
        >
          <span className="imr-featured-subtitle">
            EXPLORE OUR PROPERTY COLLECTION
          </span>

          <div className="imr-featured-title-row">
            <span className="imr-featured-title-line"></span>

            <h2>Featured Properties</h2>

            <span className="imr-featured-title-line"></span>
          </div>

          <p>
            Discover premium villas, residential plots, and
            thoughtfully planned properties with IMR SQUARE
            Realty & Build.
          </p>
        </div>

        {/* PROPERTY CARDS */}

        <div className="row g-4 imr-featured-grid">

          {properties.map((property, index) => (
            <div
              className="col-lg-4 col-md-6"
              key={property.id}
            >
              <article
                className={`imr-property-card ${
                  visible ? "imr-featured-visible" : ""
                }`}
                style={{
                  transitionDelay: `${index * 180}ms`,
                }}
              >

                {/* IMAGE */}

                <div className="imr-property-image-wrapper">

                  <img
                    src={property.image}
                    alt={property.title}
                    className="imr-property-image"
                    loading="lazy"
                  />

                  <span className="imr-property-status">
                    {property.status}
                  </span>

                  <span className="imr-property-category">
                    {property.category}
                  </span>

                  <div className="imr-property-image-overlay"></div>

                </div>

                {/* CONTENT */}

                <div className="imr-property-content">

                  <div className="imr-property-location">

                    <i className="bi bi-geo-alt"></i>

                    <span>{property.location}</span>

                  </div>

                  <h3>{property.title}</h3>

                  <p className="imr-property-description">
                    {property.description}
                  </p>

                  {/* DETAILS */}

                  <div className="imr-property-details">

                    <div className="imr-property-detail">

                      <i className="bi bi-house-door"></i>

                      <div>
                        <span>Configuration</span>
                        <strong>{property.size}</strong>
                      </div>

                    </div>

                    <div className="imr-property-detail">

                      <i className="bi bi-rulers"></i>

                      <div>
                        <span>Property Type</span>
                        <strong>{property.area}</strong>
                      </div>

                    </div>

                  </div>

                  {/* PRICE */}

                  <div className="imr-property-price-row">

                    <div>
                      <span className="imr-property-price-label">
                        Starting Price
                      </span>

                      <h4>{property.price}</h4>
                    </div>

                    <span className="imr-property-price-icon">
                      <i className="bi bi-arrow-up-right"></i>
                    </span>

                  </div>

                  {/* BUTTONS */}

                  <div className="imr-property-actions">

                    <a
                       href={`${property.path}`}
                      className="imr-property-details-btn"
                    >
                      View Details

                      <i className="bi bi-arrow-right"></i>
                    </a>

                    <a
                      href={`https://wa.me/919247949782?text=${encodeURIComponent(
                        `Hello IMR SQUARE, I am interested in ${property.title}. Please share more details.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="imr-property-enquire-btn"
                    >
                      <i className="bi bi-whatsapp"></i>
                      Enquire
                    </a>

                  </div>

                </div>

              </article>
            </div>
          ))}

        </div>

        {/* VIEW ALL */}

        <div className="imr-featured-footer">

          <a
            href="/properties/villas"
            className="imr-featured-view-all"
          >
            Explore All Properties

            <i className="bi bi-arrow-right"></i>
          </a>

        </div>

      </div>
    </section>
  );
}

export default FeaturedProperties;
