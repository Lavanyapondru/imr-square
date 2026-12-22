
import React from "react";
import "./GalleryHero.css";

const GalleryHero = () => {
  return (
    <section className="imr-gallery-hero">
      <div className="imr-gallery-hero-overlay"></div>

      <div className="imr-gallery-hero-content">
        <span className="imr-gallery-hero-subtitle">
          IMR SQUARE REALTY & BUILD
        </span>

        <div className="imr-gallery-gold-line"></div>

        <h1>
          Our Property <span>Gallery</span>
        </h1>

        <p>
          Discover inspiring spaces, beautiful homes, and thoughtfully
          designed properties that bring your dream of ownership closer.
        </p>

        <div className="imr-gallery-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span className="imr-gallery-current">Gallery</span>
        </div>
      </div>

      <div className="imr-gallery-hero-bottom">
        <span>Discover Spaces. Imagine Possibilities.</span>
      </div>
    </section>
  );
};

export default GalleryHero;
