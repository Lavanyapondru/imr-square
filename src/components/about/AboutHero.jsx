
import React from "react";
import { Link } from "react-router-dom";
import "./AboutHero.css";

const AboutHero = () => {
    return (
        <section className="imr-about-hero">
            <div className="imr-about-hero-overlay"></div>

            <div className="imr-about-hero-container">
                <div className="imr-about-hero-content">

                    <span className="imr-about-eyebrow">
                        ABOUT OUR COMPANY
                    </span>

                    <h1>
                        About IMR SQUARE
                        <span> Realty & Build</span>
                    </h1>

                    <div className="imr-about-title-line"></div>

                    <p>
                        A trusted real estate company in Guntur, committed
                        to creating quality living spaces, lasting value,
                        and better lifestyles for our customers.
                    </p>

                    <nav className="imr-about-breadcrumb">
                        <Link to="/">
                            <i className="bi bi-house-door-fill"></i>
                            <span>Home</span>
                        </Link>

                        <i className="bi bi-chevron-right breadcrumb-arrow"></i>

                        <span className="breadcrumb-current">
                            About Us
                        </span>
                    </nav>

                </div>
            </div>

            <div className="imr-about-hero-bottom"></div>
        </section>
    );
};

export default AboutHero;
