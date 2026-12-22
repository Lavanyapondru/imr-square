
import { useEffect, useRef, useState } from "react";
import "./Testimonials.css";

const reviews = [
  {
    id: 1,
    name: "Ramesh Kumar",
    location: "Guntur, Andhra Pradesh",
    category: "Residential Plot Buyer",
    initial: "R",
    rating: 5,
    review:
      "My experience with IMR SQUARE was very good. The team explained the property details clearly and guided us throughout the process. Their professional approach made our property search much easier.",
  },
  {
    id: 2,
    name: "Srinivas Rao",
    location: "Vijayawada, Andhra Pradesh",
    category: "Villa Buyer",
    initial: "S",
    rating: 5,
    review:
      "We were looking for a quality residential property and received helpful guidance from the team. Their attention to customer requirements and transparent communication made a positive impression.",
  },
  {
    id: 3,
    name: "Lakshmi Devi",
    location: "Guntur, Andhra Pradesh",
    category: "Property Investor",
    initial: "L",
    rating: 5,
    review:
      "The team provided clear information about the property and location. Their customer-focused approach and professional assistance made the entire property enquiry process comfortable.",
  },
];

function Testimonials() {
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
      className="imr-testimonials-section"
      ref={sectionRef}
    >
      <div className="container">

        {/* SECTION HEADER */}

        <div
          className={`imr-testimonials-header ${
            visible ? "imr-testimonials-visible" : ""
          }`}
        >
          <span className="imr-testimonials-subtitle">
            CUSTOMER EXPERIENCES
          </span>

          <div className="imr-testimonials-heading">

            <span className="imr-testimonials-line"></span>

            <h2>Testimonials & Client Reviews</h2>

            <span className="imr-testimonials-line"></span>

          </div>

          <p>
            Building lasting relationships through trust,
            quality, and professional real estate guidance.
          </p>
        </div>

        {/* REVIEW CARDS */}

        <div className="row g-4">

          {reviews.map((review, index) => (
            <div
              className="col-lg-4 col-md-6 col-12"
              key={review.id}
            >

              <article
                className={`imr-testimonial-card ${
                  visible ? "imr-testimonials-visible" : ""
                }`}
                style={{
                  transitionDelay: `${index * 180}ms`,
                }}
              >

                {/* QUOTE ICON */}

                <div className="imr-testimonial-top">

                  <div className="imr-testimonial-quote">
                    <i className="bi bi-quote"></i>
                  </div>

                  <div className="imr-testimonial-stars">

                    {[...Array(review.rating)].map(
                      (_, starIndex) => (
                        <i
                          className="bi bi-star-fill"
                          key={starIndex}
                        ></i>
                      )
                    )}

                  </div>

                </div>

                {/* REVIEW */}

                <p className="imr-testimonial-review">
                  "{review.review}"
                </p>

                {/* DIVIDER */}

                <div className="imr-testimonial-divider"></div>

                {/* CUSTOMER DETAILS */}

                <div className="imr-testimonial-customer">

                  <div className="imr-testimonial-avatar">
                    {review.initial}
                  </div>

                  <div className="imr-testimonial-customer-info">

                    <h3>{review.name}</h3>

                    <span className="imr-testimonial-category">
                      {review.category}
                    </span>

                    <span className="imr-testimonial-location">

                      <i className="bi bi-geo-alt"></i>

                      {review.location}

                    </span>

                  </div>

                </div>

                {/* VERIFIED STYLE LABEL */}

                <div className="imr-testimonial-footer">

                  <i className="bi bi-chat-quote"></i>

                  <span>Customer Experience</span>

                </div>

              </article>

            </div>
          ))}

        </div>

        {/* BOTTOM CTA */}

        <div
          className={`imr-testimonials-cta ${
            visible ? "imr-testimonials-visible" : ""
          }`}
        >

          <div className="imr-testimonials-cta-content">

            <span>
              YOUR PROPERTY JOURNEY STARTS HERE
            </span>

            <h3>
              Let Us Help You Find Your Dream Property
            </h3>

            <p>
              Connect with IMR SQUARE Realty & Build
              for personalized property guidance.
            </p>

          </div>

          <a
            href="https://wa.me/919247949782?text=Hello%20IMR%20SQUARE%2C%20I%20would%20like%20to%20know%20more%20about%20your%20properties."
            target="_blank"
            rel="noopener noreferrer"
            className="imr-testimonials-cta-btn"
          >

            Enquire Now

            <i className="bi bi-arrow-right"></i>

          </a>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;
