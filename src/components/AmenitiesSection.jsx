
import { useEffect, useRef, useState } from "react";
import "./AmenitiesSection.css";

const amenities = [
  {
    id: 1,
    title: "Landscaped Gardens",
    description:
      "Enjoy peaceful green spaces, beautiful surroundings, and refreshing outdoor moments.",
    icon: "bi-tree",
  },
  {
    id: 2,
    title: "Gym & Fitness",
    description:
      "Stay active and healthy with thoughtfully planned fitness and wellness spaces.",
    icon: "bi-heart-pulse",
  },
  {
    id: 3,
    title: "Swimming Pool",
    description:
      "Relax, refresh, and enjoy leisure time with family in a welcoming pool environment.",
    icon: "bi-water",
  },
  {
    id: 4,
    title: "Clubhouse",
    description:
      "Connect with your community and enjoy comfortable spaces for gatherings and celebrations.",
    icon: "bi-house-heart",
  },
  {
    id: 5,
    title: "Sports Area",
    description:
      "Make room for recreation, outdoor activities, and an active lifestyle.",
    icon: "bi-trophy",
  },
  {
    id: 6,
    title: "Kids Play Area",
    description:
      "Create joyful childhood memories in dedicated spaces for play and recreation.",
    icon: "bi-balloon",
  },
];

function AmenitiesSection() {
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
      className="imr-amenities-section"
      ref={sectionRef}
    >
      <div className="container">

        {/* SECTION INTRO */}

        <div
          className={`imr-amenities-heading ${
            visible ? "imr-amenities-visible" : ""
          }`}
        >
          <span className="imr-amenities-subtitle">
            COMFORT • CONVENIENCE • LIFESTYLE
          </span>

          <div className="imr-amenities-heading-line"></div>

          <h2>
            Amenities for a <span>Better Lifestyle</span>
          </h2>

          <p>
            Thoughtfully planned spaces that bring comfort,
            recreation, and everyday happiness closer to home.
          </p>
        </div>

        {/* AMENITIES GRID */}

        <div className="row g-4 imr-amenities-grid">

          {amenities.map((amenity, index) => (
            <div
              className="col-lg-4 col-md-6 col-12"
              key={amenity.id}
            >
              <div
                className={`imr-amenity-card ${
                  visible ? "imr-amenity-card-visible" : ""
                }`}
                style={{
                  "--amenity-delay": `${index * 120}ms`,
                }}
              >

                {/* ICON */}

                <div className="imr-amenity-icon-wrapper">

                  <div className="imr-amenity-icon">
                    <i className={`bi ${amenity.icon}`}></i>
                  </div>

                </div>

                {/* CONTENT */}

                <div className="imr-amenity-content">

                  <h3>{amenity.title}</h3>

                  <p>{amenity.description}</p>

                </div>

                {/* DECORATIVE ACCENT */}

                <div className="imr-amenity-bottom-line"></div>

              </div>
            </div>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}

        <div
          className={`imr-amenities-footer ${
            visible ? "imr-amenities-visible" : ""
          }`}
        >
          <span className="imr-amenities-footer-icon">
            <i className="bi bi-stars"></i>
          </span>

          <p>
            More than a home, a lifestyle designed around you.
          </p>
        </div>

      </div>
    </section>
  );
}

export default AmenitiesSection;
