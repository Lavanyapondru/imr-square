
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="imr-footer">

      {/* MAIN FOOTER */}

      <div className="container">

        <div className="row imr-footer-main g-5">

          {/* COMPANY DETAILS */}

          <div className="col-lg-4 col-md-6 col-12">

            <div className="imr-footer-brand">

              <a href="/" className="imr-footer-logo">
                <img
                  src="/images/logo.png"
                  alt="IMR SQUARE Realty & Build"
                />
              </a>

            </div>

            <p className="imr-footer-description">
              IMR SQUARE Realty & Build is a real estate
              company based in Guntur, Andhra Pradesh,
              committed to helping customers find quality
              properties and valuable investment opportunities.
            </p>

            <div className="imr-footer-socials">

              <a
                href="#facebook"
                aria-label="Facebook"
                className="imr-footer-social"
              >
                <i className="bi bi-facebook"></i>
              </a>

              <a
                href="#instagram"
                aria-label="Instagram"
                className="imr-footer-social"
              >
                <i className="bi bi-instagram"></i>
              </a>

              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="imr-footer-social"
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
                className="imr-footer-social"
              >
                <i className="bi bi-youtube"></i>
              </a>

            </div>

          </div>

          {/* QUICK LINKS */}

          <div className="col-lg-2 col-md-6 col-6">

            <h3 className="imr-footer-heading">
              Quick Links
            </h3>

            <ul className="imr-footer-links">

              <li>
                <a href="/">Home</a>
              </li>

              <li>
                <a href="/about">About Us</a>
              </li>

              <li>
                <a href="/projects">Our Projects</a>
              </li>

              <li>
                <a href="/properties/villas">Properties</a>
              </li>

              <li>
                <a href="/gallery">Gallery</a>
              </li>

              <li>
                <a href="/contact">Contact Us</a>
              </li>

            </ul>

          </div>

          {/* SERVICES */}

          <div className="col-lg-2 col-md-6 col-6">

            <h3 className="imr-footer-heading">
              Our Services
            </h3>

            <ul className="imr-footer-links">

              <li>
                <a href="/services">
                  Property Development
                </a>
              </li>

              <li>
                <a href="/services">
                  Residential Plots
                </a>
              </li>

              <li>
                <a href="/services">
                  Luxury Villas
                </a>
              </li>

              <li>
                <a href="/services">
                  Investment Advisory
                </a>
              </li>

              <li>
                <a href="/services">
                  Property Management
                </a>
              </li>

              <li>
                <a href="/services">
                  Land Procurement
                </a>
              </li>

            </ul>

          </div>

          {/* CONTACT DETAILS */}

          <div className="col-lg-4 col-md-6 col-12">

            <h3 className="imr-footer-heading">
              Contact Us
            </h3>

            <div className="imr-footer-contact">

              <div className="imr-footer-contact-item">

                <div className="imr-footer-contact-icon">
                  <i className="bi bi-geo-alt"></i>
                </div>

                <div>
                  <span>Our Location</span>

                  <p>
                    Guntur, Andhra Pradesh
                    <br />
                    522005, India
                  </p>
                </div>

              </div>

              <div className="imr-footer-contact-item">

                <div className="imr-footer-contact-icon">
                  <i className="bi bi-telephone"></i>
                </div>

                <div>
                  <span>Call Us</span>

                  <a href="tel:+919247949782">
                    +91 92479 49782
                  </a>
                </div>

              </div>

              <div className="imr-footer-contact-item">

                <div className="imr-footer-contact-icon">
                  <i className="bi bi-envelope"></i>
                </div>

                <div>
                  <span>Email Us</span>

                  <a href="mailto:imrsquare29@gmail.com">
                    imrsquare29@gmail.com
                  </a>
                </div>

              </div>

            </div>

            {/* WHATSAPP BUTTON */}

            <a
              href="https://wa.me/919247949782?text=Hello%20IMR%20SQUARE%20Realty%20%26%20Build%2C%20I%20am%20interested%20in%20your%20properties."
              target="_blank"
              rel="noopener noreferrer"
              className="imr-footer-whatsapp"
            >

              <i className="bi bi-whatsapp"></i>

              Chat With Us

              <i className="bi bi-arrow-up-right"></i>

            </a>

          </div>

        </div>

        {/* FOOTER BOTTOM */}

        <div className="imr-footer-bottom">

          <p>
            © {currentYear} IMR SQUARE Realty & Build.
            All Rights Reserved.
          </p>

          <div className="imr-footer-legal">

            <a href="/privacy-policy">
              Privacy Policy
            </a>

            <span className="imr-footer-legal-divider"></span>

            <a href="/terms">
              Terms & Conditions
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
