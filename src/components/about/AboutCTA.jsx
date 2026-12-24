
import React from "react";
import { Link } from "react-router-dom";
import "./AboutCTA.css";

const AboutCTA = () => {
    return (
        <section className="imr-about-cta">

            <div className="imr-about-cta-overlay"></div>

            <div className="imr-about-cta-container">

                <span className="imr-about-cta-eyebrow">
                    YOUR DREAM PROPERTY STARTS HERE
                </span>

                <h2>
                    Let's Build Your
                    <span> Dream Together.</span>
                </h2>

                <p>
                    Discover thoughtfully selected properties and take
                    the next step toward a place you can proudly call home.
                </p>

                <div className="imr-about-cta-buttons">

                    <Link
                        to="/properties/villas"
                        className="imr-about-cta-primary"
                    >
                        Explore Properties
                        <i className="bi bi-arrow-right"></i>
                    </Link>

                    <Link
                        to="/contact"
                        className="imr-about-cta-secondary"
                    >
                        Contact Us
                    </Link>

                </div>

            </div>

            <div className="imr-about-cta-bottom"></div>

        </section>
    );
};

export default AboutCTA;
