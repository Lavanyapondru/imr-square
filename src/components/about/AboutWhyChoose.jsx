
import React from "react";
import "./AboutWhyChoose.css";

const features = [
    {
        icon: "bi-shield-check",
        title: "Quality & Reliability",
        description:
            "A commitment to quality and dependable property solutions."
    },
    {
        icon: "bi-people",
        title: "Customer First",
        description:
            "Understanding your needs and helping you make informed choices."
    },
    {
        icon: "bi-transparency",
        title: "Transparent Approach",
        description:
            "Clear communication throughout your property journey."
    },
    {
        icon: "bi-house-heart",
        title: "Lasting Value",
        description:
            "Property options focused on long-term value and potential."
    }
];

const AboutWhyChoose = () => {
    return (
        <section className="imr-about-why">

            <div className="imr-about-why-container">

                {/* SECTION HEADER */}

                <div className="imr-about-why-header">

                    <span className="imr-about-why-eyebrow">
                        THE IMR SQUARE DIFFERENCE
                    </span>

                    <h2>
                        Why Choose <span>IMR SQUARE?</span>
                    </h2>

                    <p>
                        A thoughtful approach to real estate built around
                        quality, trust, transparency, and your aspirations.
                    </p>

                </div>

                {/* FEATURE CARDS */}

                <div className="imr-about-why-grid">

                    {features.map((feature, index) => (
                        <div
                            className="imr-about-why-card"
                            key={index}
                        >

                            <div className="imr-about-why-icon">
                                <i className={`bi ${feature.icon}`}></i>
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.description}</p>

                            <div className="imr-about-why-line"></div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
};

export default AboutWhyChoose;
