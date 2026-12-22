
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./HeroSlider.css";

const slides = [
  {
    id: 1,
    image: "/public/images/hero-villa.jpg",
    subtitle: "PREMIUM REAL ESTATE SOLUTIONS",
    title: (
      <>
        Build Your
        <br />
        Dream Home
        <br />
        with IMR SQUARE
      </>
    ),
    description:
      "Premium plots, villas and residential projects in Guntur and surrounding areas.",
    button: "Explore Projects",
  },
  {
    id: 2,
    image: "/public/images/hero-plots.jpg",
    subtitle: "PRIME LOCATIONS • SMART INVESTMENTS",
    title: (
      <>
        Find Your
        <br />
        Perfect Plot
        <br />
        for Tomorrow
      </>
    ),
    description:
      "Discover thoughtfully planned residential plots in promising locations.",
    button: "View Properties",
  },
  {
    id: 3,
    image: "/public/images/hero-investment.jpg",
    subtitle: "QUALITY • TRUST • VALUE",
    title: (
      <>
        Invest Today.
        <br />
        Build Your
        <br />
        Better Future.
      </>
    ),
    description:
      "Explore quality real estate opportunities with IMR SQUARE Realty & Build.",
    button: "Contact Us",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Automatic slide rotation

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Next slide

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Previous slide

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const current = slides[currentSlide];

  // Button destination

  const buttonPath = [
    "/projects",
    "/properties/residential-plots",
    "/contact",
  ];

  return (
    <section className="imr-hero">

      {/* BACKGROUND IMAGE */}

      <div
        className="imr-hero-background"
        style={{
          backgroundImage: `url("${current.image}")`,
        }}
      />

      {/* OVERLAY */}

      <div className="imr-hero-overlay" />

      {/* HERO CONTENT */}

      <div className="container imr-hero-container">

        <div className="imr-hero-content">

          <span className="imr-hero-subtitle">
            {current.subtitle}
          </span>

          <h1 className="imr-hero-title">
            {current.title}
          </h1>

          <p className="imr-hero-description">
            {current.description}
          </p>

          {/* BUTTONS */}

          <div className="imr-hero-buttons">

            <Link
              to={buttonPath[currentSlide]}
              className="imr-hero-primary-btn"
            >
              {current.button}

              <i className="bi bi-arrow-right"></i>
            </Link>

            <button
              className="imr-hero-video-btn"
              onClick={() =>
                window.open(
                  "https://www.youtube.com/results?search_query=luxury+real+estate+villa",
                  "_blank"
                )
              }
            >
              <span className="imr-play-icon">
                <i className="bi bi-play-fill"></i>
              </span>

              Watch Video
            </button>

          </div>

        </div>

      </div>

      {/* PREVIOUS ARROW */}

      <button
        className="imr-hero-arrow imr-hero-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <i className="bi bi-chevron-left"></i>
      </button>

      {/* NEXT ARROW */}

      <button
        className="imr-hero-arrow imr-hero-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <i className="bi bi-chevron-right"></i>
      </button>

      {/* SLIDE DOTS */}

      <div className="imr-hero-dots">

        {slides.map((slide, index) => (
          <button
            key={slide.id}
            className={`imr-hero-dot ${
              currentSlide === index ? "active" : ""
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}

      </div>

    </section>
  );
};

export default HeroSlider;
