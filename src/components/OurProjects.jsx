
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./OurProjects.css";

const projects = [
  {
    id: 1,
    title: "Luxury Villas",
    category: "PREMIUM RESIDENTIAL",
    description:
      "Discover thoughtfully designed villas offering comfort, elegance, and a lifestyle of your choice.",
    image: "/public/images/project-villa.jpg",
    icon: "bi-house-door",
    link: "/properties/villas",
  },
  {
    id: 2,
    title: "Residential Plots",
    category: "SMART INVESTMENTS",
    description:
      "Explore residential plots in promising locations and take the first step toward your dream home.",
    image: "/public/images/project-plots.jpg",
    icon: "bi-grid-3x3-gap",
    link: "/properties/plots",
  },
  {
    id: 3,
    title: "Premium Apartments",
    category: "MODERN LIVING",
    description:
      "Experience modern living spaces designed around convenience, quality, and everyday comfort.",
    image: "/public/images/project-apartments.jpg",
    icon: "bi-buildings",
    link: "/properties/apartments",
  },
];

function OurProjects() {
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
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="imr-projects-section"
      ref={sectionRef}
    >
      <div className="container">

        {/* SECTION HEADING */}

        <div
          className={`imr-projects-heading ${
            visible ? "imr-projects-visible" : ""
          }`}
        >
          <div className="imr-projects-title-line"></div>

          <h2>
            Our <span>Projects</span>
          </h2>

          <div className="imr-projects-title-line"></div>

          <p>
            Thoughtfully planned residential projects
            for a better lifestyle.
          </p>
        </div>

        {/* PROJECT CARDS */}

        <div className="row g-4 imr-projects-row">

          {projects.map((project, index) => (
            <div
              className="col-lg-4 col-md-6 col-12"
              key={project.id}
            >
              <div
                className={`imr-project-card ${
                  visible ? "imr-project-card-visible" : ""
                }`}
                style={{
                  "--project-delay": `${index * 180}ms`,
                }}
              >

                {/* IMAGE */}

                <div className="imr-project-image-wrapper">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="imr-project-image"
                    loading="lazy"
                  />

                  <div className="imr-project-image-overlay"></div>

                  <span className="imr-project-category">
                    {project.category}
                  </span>

                  <div className="imr-project-image-icon">
                    <i className={`bi ${project.icon}`}></i>
                  </div>

                </div>

                {/* CARD CONTENT */}

                <div className="imr-project-card-content">

                  <div className="imr-project-card-text">

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                  </div>

                  <Link
                    to={project.link}
                    className="imr-project-arrow"
                    aria-label={`Explore ${project.title}`}
                  >
                    <i className="bi bi-arrow-right"></i>
                  </Link>

                </div>

                <div className="imr-project-card-bottom"></div>

              </div>
            </div>
          ))}

        </div>

        {/* VIEW ALL BUTTON */}

        <div
          className={`imr-projects-footer ${
            visible ? "imr-projects-visible" : ""
          }`}
        >
          <Link
            to="/projects"
            className="imr-projects-view-all"
          >
            Explore All Projects

            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

      </div>
    </section>
  );
}

export default OurProjects;
