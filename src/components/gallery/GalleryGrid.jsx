
import React, { useState, useEffect } from "react";
import "./GalleryGrid.css";

const galleryImages = [
  {
    image: "/images/luxury-villas.png",
    title: "Luxury Villa Living",
    category: "Villas",
  },
  {
    image: "/images/hero-villa.jpg",
    title: "Elegant Villa Architecture",
    category: "Villas",
  },
  {
    image: "/images/about-villa.png",
    title: "Beautiful Residential Homes",
    category: "Villas",
  },
  {
    image: "/images/featured-villa.jpg",
    title: "Premium Villa Property",
    category: "Villas",
  },
  {
    image: "/images/category-villas.jpg",
    title: "Exclusive Villa Collection",
    category: "Villas",
  },
  {
    image: "/images/green-meadows.png",
    title: "Green Meadows Living",
    category: "Plots",
  },
  {
    image: "/images/hero-plots.jpg",
    title: "Premium Residential Plots",
    category: "Plots",
  },
  {
    image: "/images/featured-plots.jpg",
    title: "Investment Plot Opportunities",
    category: "Plots",
  },
  {
    image: "/images/category-plots.jpg",
    title: "Residential Plot Development",
    category: "Plots",
  },
  {
    image: "/images/featured-apartments.jpg",
    title: "Modern Apartment Living",
    category: "Apartments",
  },
  {
    image: "/images/project-apartments.jpg",
    title: "Urban Apartment Homes",
    category: "Apartments",
  },
  {
    image: "/images/category-apartments.jpg",
    title: "Contemporary Apartments",
    category: "Apartments",
  },
  {
    image: "/images/category-commercial.jpg",
    title: "Commercial Property Spaces",
    category: "Construction",
  },
  {
    image: "/images/project-villa.jpg",
    title: "Residential Development",
    category: "Construction",
  },
  {
    image: "/images/project-plots.jpg",
    title: "Planned Property Development",
    category: "Construction",
  },
  {
    image: "/images/hero-investment.jpg",
    title: "Real Estate Investment",
    category: "Construction",
  },
];

const categories = [
  "All Images",
  "Villas",
  "Plots",
  "Apartments",
  "Construction",
];

const GalleryGrid = () => {
  const [activeCategory, setActiveCategory] = useState("All Images");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All Images"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  // Open image popup
  const openLightbox = (index) => {
    setSelectedImage(index);
  };

  // Close image popup
  const closeLightbox = () => {
    setSelectedImage(null);
  };

  // Previous image
  const showPrevious = () => {
    setSelectedImage((prev) =>
      prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  };

  // Next image
  const showNext = () => {
    setSelectedImage((prev) =>
      prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (selectedImage === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, filteredImages.length]);

  return (
    <section className="imr-gallery-grid-section">
      <div className="imr-gallery-grid-container">

        {/* SECTION HEADING */}

        <div className="imr-gallery-grid-heading">
          <span className="imr-gallery-grid-subtitle">
            OUR PROPERTY COLLECTION
          </span>

          <h2>
            Explore Our <span>Gallery</span>
          </h2>

          <div className="imr-gallery-grid-line"></div>

          <p>
            Discover beautiful properties, inspiring architecture,
            and spaces designed for a better tomorrow.
          </p>
        </div>

        {/* CATEGORY FILTERS */}

        <div className="imr-gallery-filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category
                  ? "imr-gallery-filter active"
                  : "imr-gallery-filter"
              }
              onClick={() => {
                setActiveCategory(category);
                closeLightbox();
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* IMAGE GRID */}

        <div className="imr-gallery-image-grid">
          {filteredImages.map((item, index) => (
            <div
              className="imr-gallery-image-card"
              key={`${item.image}-${index}`}
              onClick={() => openLightbox(index)}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.title}`}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openLightbox(index);
                }
              }}
            >
              <div className="imr-gallery-image-wrapper">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="imr-gallery-image-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>

                  <div className="imr-gallery-view-icon">
                    <i className="bi bi-arrows-fullscreen"></i>
                    <span>View Image</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* IMAGE COUNT */}

        <div className="imr-gallery-image-count">
          Showing <span>{filteredImages.length}</span> properties
        </div>
      </div>

      {/* LIGHTBOX */}

      {selectedImage !== null && (
        <div
          className="imr-gallery-lightbox"
          onClick={closeLightbox}
        >
          <div
            className="imr-gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            {/* CLOSE BUTTON */}

            <button
              className="imr-gallery-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image popup"
            >
              <i className="bi bi-x-lg"></i>
            </button>

            {/* PREVIOUS BUTTON */}

            <button
              className="imr-gallery-lightbox-prev"
              onClick={showPrevious}
              aria-label="Previous image"
            >
              <i className="bi bi-chevron-left"></i>
            </button>

            {/* LARGE IMAGE */}

            <div className="imr-gallery-lightbox-image">
              <img
                src={filteredImages[selectedImage].image}
                alt={filteredImages[selectedImage].title}
              />
            </div>

            {/* NEXT BUTTON */}

            <button
              className="imr-gallery-lightbox-next"
              onClick={showNext}
              aria-label="Next image"
            >
              <i className="bi bi-chevron-right"></i>
            </button>

            {/* IMAGE DETAILS */}

            <div className="imr-gallery-lightbox-details">
              <span>{filteredImages[selectedImage].category}</span>

              <h3>{filteredImages[selectedImage].title}</h3>

              <p>
                Image {selectedImage + 1} of {filteredImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GalleryGrid;
