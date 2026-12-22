
import React from "react";
import {
  Building2,
  Map,
  House,
  HardHat,
  Handshake,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

import "./RealEstateServices.css";

const services = [
  {
    icon: <Building2 />,
    title: "Residential Properties",
    description:
      "Discover thoughtfully designed residential properties that combine comfort, convenience, and modern living.",
    number: "01",
  },
  {
    icon: <Map />,
    title: "Residential Plots",
    description:
      "Explore residential plots in promising locations and take the first step toward building your dream home.",
    number: "02",
  },
  {
    icon: <House />,
    title: "Villa Development",
    description:
      "Experience elegant villa concepts designed around spacious living, architectural beauty, and lifestyle.",
    number: "03",
  },
  {
    icon: <HardHat />,
    title: "Construction Services",
    description:
      "Explore construction solutions focused on thoughtful planning, functional design, and quality execution.",
    number: "04",
  },
  {
    icon: <Handshake />,
    title: "Property Consultation",
    description:
      "Get guidance to explore property options and make informed decisions based on your requirements.",
    number: "05",
  },
  {
    icon: <TrendingUp />,
    title: "Real Estate Investment",
    description:
      "Explore real estate opportunities with a focus on location, property potential, and long-term value.",
    number: "06",
  },
];

const RealEstateServices = () => {
  // Duplicate cards to create a seamless continuous scrolling loop
  const scrollingServices = [...services, ...services];

  return (
    <section className="imr-real-estate-services">

      {/* SECTION HEADER */}
      <div className="container">

        <div className="imr-services-section-heading text-center">

          <span className="imr-services-section-eyebrow">
            WHAT WE OFFER
          </span>

          <h2>
            Our Real Estate
            <span> Services</span>
          </h2>

          <div className="imr-services-section-divider"></div>

          <p>
            Comprehensive real estate solutions designed to help
            you discover opportunities, build your future,
            and move closer to your property goals.
          </p>

        </div>

      </div>

      {/* INFINITE RIGHT TO LEFT SLIDER */}
      <div className="imr-services-marquee">

        <div className="imr-services-track">

          {scrollingServices.map((service, index) => (
            <div
              className="imr-service-slide"
              key={`${service.number}-${index}`}
            >

              <div className="imr-service-card">

                {/* CARD NUMBER */}
                <span className="imr-service-number">
                  {service.number}
                </span>

                {/* ICON */}
                <div className="imr-service-icon">
                  {service.icon}
                </div>

                {/* TITLE */}
                <h3>{service.title}</h3>

                {/* DESCRIPTION */}
                <p>{service.description}</p>

                {/* BOTTOM ARROW */}
                <div className="imr-service-card-bottom">

                  <span>Explore Service</span>

                  <div className="imr-service-arrow">
                    <ArrowUpRight size={18} />
                  </div>

                </div>

                {/* GOLD ACCENT */}
                <div className="imr-service-card-accent"></div>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* BOTTOM NOTE */}
      <div className="container">

        <div className="imr-services-slider-note">
          <span></span>
          Explore our services and discover the right property solution for you.
          <span></span>
        </div>

      </div>

    </section>
  );
};

export default RealEstateServices;
