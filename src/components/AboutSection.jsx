
import { Link } from "react-router-dom";
import "./AboutSection.css";

const companyValues = [
  {
    icon: "bi-person-check",
    title: "Customer First",
    description: "Your goals guide every decision.",
  },
  {
    icon: "bi-layers",
    title: "Quality & Trust",
    description: "A commitment to dependable service.",
  },
  {
    icon: "bi-leaf",
    title: "Sustainable Growth",
    description: "Thoughtful spaces for the future.",
  },
];

function AboutSection() {
  return (
    <section className="imr-about-section">
      <div className="container">
        <div className="row align-items-center g-4 g-lg-5">

          {/* LEFT IMAGE */}

          <div className="col-lg-6">
            <div className="imr-about-image-wrapper">

              <img
                src="/public/images/about-villa.png"
                alt="Luxury residential property by IMR SQUARE Realty and Build"
                className="imr-about-image"
              />

              <div className="imr-about-image-overlay">
                <div className="imr-about-image-caption">
                  <span className="imr-about-caption-icon">
                    <i className="bi bi-buildings"></i>
                  </span>

                  <div>
                    <h4>IMR SQUARE</h4>
                    <p>Realty &amp; Build</p>
                  </div>
                </div>
              </div>

              <div className="imr-about-image-accent"></div>

            </div>
          </div>

          {/* RIGHT CONTENT */}

          <div className="col-lg-6">
            <div className="imr-about-content">

              <div className="imr-section-label">
                <span>ABOUT US</span>
                <div className="imr-section-label-line"></div>
              </div>

              <h2 className="imr-about-heading">
                About <span>IMR SQUARE</span>
              </h2>

              <p className="imr-about-description">
                IMR SQUARE Realty &amp; Build is a real estate
                company based in Guntur, Andhra Pradesh.
                We aim to help individuals and families
                discover properties that suit their dreams,
                lifestyle, and investment goals.
              </p>

              <p className="imr-about-description">
We offer quality plots and thoughtfully designed homes with trusted guidance, transparent service, and lasting value.
              </p>

              {/* FOUNDER */}

              <div className="imr-about-founder">
                <div className="imr-founder-icon">
                  <i className="bi bi-person-badge"></i>
                </div>

                <div className="imr-founder-details">
                  <span>FOUNDER</span>
                  <h4>Mr. Rajesh</h4>
                  <p>IMR SQUARE Realty &amp; Build</p>
                </div>
              </div>

              {/* COMPANY VALUES */}

              <div className="imr-about-values">

                {companyValues.map((value, index) => (
                  <div
                    className="imr-about-value"
                    key={index}
                  >
                    <div className="imr-value-icon">
                      <i className={`bi ${value.icon}`}></i>
                    </div>

                    <div className="imr-value-text">
                      <h5>{value.title}</h5>
                      <p>{value.description}</p>
                    </div>
                  </div>
                ))}

              </div>

              {/* KNOW MORE BUTTON */}

              <Link
                to="/about"
                className="imr-about-button"
              >
                Know More

                <span>
                  <i className="bi bi-arrow-right"></i>
                </span>
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutSection;
