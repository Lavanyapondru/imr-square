
import React from "react";
import { Link } from "react-router-dom";
import "./ProjectsHero.css";

const ProjectsHero = () => {
    return (
        <section className="imr-projects-hero">

            {/* GREEN OVERLAY */}
            <div className="imr-projects-hero-overlay"></div>

            {/* CONTENT CONTAINER */}
            <div className="imr-projects-hero-container">

                <div className="imr-projects-hero-content">

                    {/* EYEBROW */}
                    <span className="imr-projects-eyebrow">
                        EXPLORE OUR DEVELOPMENTS
                    </span>

                    {/* HEADING */}
                    <h1>
                        Our Exclusive
                        <span> Projects</span>
                    </h1>

                    {/* GOLD UNDERLINE */}
                    <div className="imr-projects-title-line"></div>

                    {/* DESCRIPTION */}
                    <p>
                        Thoughtfully planned developments designed to bring
                        together modern living, comfort, quality, and
                        lasting value for your future.
                    </p>

                    {/* BREADCRUMB */}
                    <nav className="imr-projects-breadcrumb">

                        <Link to="/">
                            <i className="bi bi-house-door-fill"></i>
                            <span>Home</span>
                        </Link>

                        <i className="bi bi-chevron-right projects-breadcrumb-arrow"></i>

                        <span className="projects-breadcrumb-current">
                            Projects
                        </span>

                    </nav>

                </div>

            </div>

            {/* BOTTOM ACCENT */}
            <div className="imr-projects-hero-bottom"></div>

        </section>
    );
};

export default ProjectsHero;
