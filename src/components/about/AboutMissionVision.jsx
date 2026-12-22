
import React from "react";
import "./AboutMissionVision.css";

const AboutMissionVision = () => {
    return (
        <section className="imr-mission-vision">

            <div className="imr-mv-container">

                {/* SECTION HEADER */}

                <div className="imr-mv-header">

                    <span className="imr-mv-eyebrow">
                        WHAT DRIVES US
                    </span>

                    <h2>
                        Our Mission <span>&</span> Vision
                    </h2>

                    <p>
                        Guided by purpose, driven by quality, and committed
                        to building a better future through real estate.
                    </p>

                </div>

                {/* MISSION AND VISION CARDS */}

                <div className="imr-mv-grid">

                    {/* MISSION */}

                    <div className="imr-mv-card imr-mv-mission">

                        <div className="imr-mv-icon">
                            <i className="bi bi-bullseye"></i>
                        </div>

                        <span className="imr-mv-label">
                            OUR MISSION
                        </span>

                        <h3>
                            Creating Spaces.
                            <span> Enriching Lives.</span>
                        </h3>

                        <p>
                            Our mission is to help customers find quality
                            properties through a commitment to transparency,
                            thoughtful planning, and customer-focused real
                            estate solutions.
                        </p>

                        <div className="imr-mv-card-line"></div>

                    </div>

                    {/* VISION */}

                    <div className="imr-mv-card imr-mv-vision">

                        <div className="imr-mv-icon">
                            <i className="bi bi-eye"></i>
                        </div>

                        <span className="imr-mv-label">
                            OUR VISION
                        </span>

                        <h3>
                            Building a
                            <span> Better Tomorrow.</span>
                        </h3>

                        <p>
                            Our vision is to become a trusted real estate
                            brand known for quality developments, meaningful
                            customer relationships, and properties that
                            create lasting value.
                        </p>

                        <div className="imr-mv-card-line"></div>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default AboutMissionVision;
