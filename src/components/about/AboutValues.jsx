
import React from "react";
import "./AboutValues.css";

const values = [
    {
        icon: "bi-shield-check",
        title: "Integrity",
        description:
            "We believe in honesty, transparency, and building lasting trust."
    },
    {
        icon: "bi-gem",
        title: "Quality",
        description:
            "We value quality, thoughtful planning, and attention to detail."
    },
    {
        icon: "bi-people",
        title: "Customer Commitment",
        description:
            "We put customer aspirations and satisfaction at the heart of our work."
    },
    {
        icon: "bi-graph-up-arrow",
        title: "Growth",
        description:
            "We aim to create opportunities and lasting value through real estate."
    }
];

const AboutValues = () => {
    return (
        <section className="imr-about-values">

            <div className="imr-about-values-container">

                <div className="imr-about-values-header">
                    <span className="imr-about-values-eyebrow">
                        WHAT WE STAND FOR
                    </span>

                    <h2>
                        Our Core <span>Values</span>
                    </h2>

                    <p>
                        The principles that guide our decisions,
                        shape our relationships, and define our commitment.
                    </p>
                </div>

                <div className="imr-about-values-grid">

                    {values.map((value, index) => (
                        <div className="imr-about-value-item" key={index}>

                            <div className="imr-about-value-icon">
                                <i className={`bi ${value.icon}`}></i>
                            </div>

                            <h3>{value.title}</h3>

                            <p>{value.description}</p>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
};

export default AboutValues;
