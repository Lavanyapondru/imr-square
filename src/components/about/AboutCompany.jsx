
import React from "react";
import "./AboutCompany.css";

const AboutCompany = () => {
    return (
        <section className="imr-about-company">
            <div className="imr-about-company-container">

                {/* LEFT IMAGE */}

                <div className="imr-about-company-image-wrapper">
                    <div className="imr-about-company-image">
                        <img
                            src="/public/images/about-company-villa.png"
                            alt="Luxury villa by IMR SQUARE Realty and Build"
                        />
                    </div>

                    <div className="imr-about-company-experience">
                        <span className="experience-icon">
                            <i className="bi bi-buildings"></i>
                        </span>

                        <div>
                            <h3>IMR SQUARE</h3>
                            <p>Realty & Build</p>
                        </div>
                    </div>

                    <div className="imr-about-company-image-decoration"></div>
                </div>

                {/* RIGHT CONTENT */}

                <div className="imr-about-company-content">

                    <span className="imr-about-company-eyebrow">
                        WHO WE ARE
                    </span>

                    <h2>
                        Building Dreams.
                        <span> Creating Lasting Value.</span>
                    </h2>

                    <div className="imr-about-company-divider"></div>

                    <p className="imr-about-company-description">
                        IMR SQUARE Realty & Build is committed to helping
                        people discover spaces that reflect their dreams,
                        aspirations, and lifestyles.
                    </p>

                    <p className="imr-about-company-description">
                        With a focus on quality, transparency, and thoughtful
                        development, we aim to create lasting value through
                        every property we offer. Our goal is to make finding
                        the right property a confident and rewarding journey.
                    </p>

                    {/* COMPANY HIGHLIGHTS */}

                    <div className="imr-about-company-highlights">

                        <div className="imr-about-highlight">
                            <span className="highlight-icon">
                                <i className="bi bi-shield-check"></i>
                            </span>
                            <div>
                                <h4>Quality & Trust</h4>
                                <p>Building confidence through quality.</p>
                            </div>
                        </div>

                        <div className="imr-about-highlight">
                            <span className="highlight-icon">
                                <i className="bi bi-people"></i>
                            </span>
                            <div>
                                <h4>Customer Focus</h4>
                                <p>Your needs are at the heart of our work.</p>
                            </div>
                        </div>

                        <div className="imr-about-highlight">
                            <span className="highlight-icon">
                                <i className="bi bi-house-check"></i>
                            </span>
                            <div>
                                <h4>Thoughtful Properties</h4>
                                <p>Spaces selected with care and purpose.</p>
                            </div>
                        </div>

                        <div className="imr-about-highlight">
                            <span className="highlight-icon">
                                <i className="bi bi-graph-up-arrow"></i>
                            </span>
                            <div>
                                <h4>Long-Term Value</h4>
                                <p>Property choices for tomorrow's growth.</p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default AboutCompany;
