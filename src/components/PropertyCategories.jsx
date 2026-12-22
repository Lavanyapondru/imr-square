
import { useEffect, useRef, useState } from "react";
import "./PropertyCategories.css";

const categories = [
  {
    id: 1,
    title: "Luxury Villas",
    subtitle: "Premium Independent Living",
    description:
      "Experience elegant architecture, privacy, and thoughtfully designed homes for a premium lifestyle.",
    image: "/public/images/category-villas.jpg",
    icon: "bi-house-door",
    link: "/properties?category=villas",
  },
  {
    id: 2,
    title: "Residential Plots",
    subtitle: "Build Your Dream Home",
    description:
      "Explore residential plots in promising locations and create a home that reflects your vision.",
    image: "/public/images/category-plots.jpg",
    icon: "bi-layers",
    link: "/properties?category=plots",
  },
  {
    id: 3,
    title: "Apartments",
    subtitle: "Modern Urban Living",
    description:
      "Discover contemporary apartments designed for comfort, convenience, and everyday living.",
    image: "/public/images/category-apartments.jpg",
    icon: "bi-buildings",
    link: "/properties?category=apartments",
  },
  {
    id: 4,
    title: "Commercial Properties",
    subtitle: "Spaces for Business Growth",
    description:
      "Find commercial spaces suited for offices, retail businesses, and long-term investment.",
    image: "/public/images/category-commercial.jpg",
    icon: "bi-shop",
    link: "/properties?category=commercial",
  },
];

function PropertyCategories() {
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
      className="imr-categories-section"
      ref={sectionRef}
    >
      <div className="container">

        {/* HEADER */}

        <div
          className={`imr-categories-header ${
            visible ? "imr-categories-visible" : ""
          }`}
        >
          <span className="imr-categories-subtitle">
            EXPLORE BY CATEGORY
          </span>

          <div className="imr-categories-heading">
            <span></span>

            <h2>Property Categories</h2>

            <span></span>
          </div>

          <p>
            Discover properties that match your lifestyle,
            aspirations, and investment goals.
          </p>
        </div>

        {/* CATEGORY CARDS */}

        <div className="row g-4 imr-categories-grid">

          {categories.map((category, index) => (
            <div
              className="col-xl-3 col-lg-3 col-md-6 col-12"
              key={category.id}
            >
              <article
                className={`imr-category-card ${
                  visible ? "imr-categories-visible" : ""
                }`}
                style={{
                  transitionDelay: `${index * 150}ms`,
                }}
              >

                {/* IMAGE */}

                <div className="imr-category-image-wrapper">

                  <img
                    src={category.image}
                    alt={category.title}
                    className="imr-category-image"
                    loading="lazy"
                  />

                  <div className="imr-category-image-overlay"></div>

                  <span className="imr-category-subtitle">
                    {category.subtitle}
                  </span>

                </div>

                {/* ICON */}

                <div className="imr-category-icon">
                  <i className={`bi ${category.icon}`}></i>
                </div>

                {/* CONTENT */}

                <div className="imr-category-content">

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  {/* EXPLORE BUTTON */}

                  <a
                    href={category.link}
                    className="imr-category-explore"
                  >
                    Explore

                    <span className="imr-category-arrow">
                      <i className="bi bi-arrow-right"></i>
                    </span>
                  </a>

                </div>

              </article>
            </div>
          ))}

        </div>

        {/* VIEW ALL */}

        <div className="imr-categories-footer">

          <a
            href="/properties"
            className="imr-categories-view-all"
          >
            View All Property Categories

            <i className="bi bi-arrow-right"></i>
          </a>

        </div>

      </div>
    </section>
  );
}

export default PropertyCategories;
