
import React from "react";
import {
  ShieldCheck,
  MapPin,
  BadgeCheck,
  Handshake,
} from "lucide-react";

import "./ServicesWhyChoose.css";

const reasons = [
  {
    icon: <ShieldCheck />,
    title: "Trusted Property Partner",
    description:
      "We aim to build lasting relationships through dependable service and a transparent approach.",
  },
  {
    icon: <MapPin />,
    title: "Promising Locations",
    description:
      "Explore property opportunities in locations selected with convenience and future potential in mind.",
  },
  {
    icon: <BadgeCheck />,
    title: "Quality-Focused Approach",
    description:
      "We value thoughtful planning, attention to detail, and quality throughout the property journey.",
  },
  {
    icon: <Handshake />,
    title: "Customer-Centric Service",
    description:
      "Our approach focuses on understanding your needs and helping you explore suitable property solutions.",
  },
];

const ServicesWhyChoose = () => {
  return (
    <section className="imr-services-why">

      <div className="container">

        <div className="row align-items-center g-5">

          {/* LEFT IMAGE */}
          <div className="col-lg-5">

            <div className="imr-services-why-image">

              <img
                src="/public/images/why-choose-imr.png"
                alt="Premium residential property by IMR SQUARE"
              />

              <div className="imr-services-why-image-accent"></div>

              <div className="imr-services-why-image-label">
                <span>IMR SQUARE</span>
                <p>Building Trust. Creating Value.</p>
              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}
          <div className="col-lg-7">

            <div className="imr-services-why-content">

              <span className="imr-services-why-eyebrow">
                WHY CHOOSE US
              </span>

              <h2>
                Your Property Journey,
                <span> Our Commitment</span>
              </h2>

              <div className="imr-services-why-divider"></div>

              <p className="imr-services-why-intro">
                At IMR SQUARE Realty & Build, we believe real estate
                is more than property. It is about trust, thoughtful
                decisions, and creating opportunities for your future.
              </p>

              {/* REASONS GRID */}
              <div className="row g-4 imr-services-why-grid">

                {reasons.map((reason, index) => (
                  <div className="col-md-6" key={index}>

                    <div className="imr-services-why-item">

                      <div className="imr-services-why-icon">
                        {reason.icon}
                      </div>

                      <h4>{reason.title}</h4>

                      <p>{reason.description}</p>

                    </div>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ServicesWhyChoose;
