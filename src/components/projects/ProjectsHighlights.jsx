
import React from "react";
import {
  House,
  ShieldCheck,
  MapPin,
  Gem,
} from "lucide-react";

import "./ProjectsHighlights.css";

const highlights = [
  {
    icon: <House />,
    title: "Thoughtful Planning",
    description:
      "Every project is thoughtfully planned to provide comfortable spaces, practical layouts, and a better lifestyle.",
  },
  {
    icon: <ShieldCheck />,
    title: "Quality & Reliability",
    description:
      "We focus on quality standards, dependable construction, and a transparent approach throughout every project.",
  },
  {
    icon: <MapPin />,
    title: "Prime Locations",
    description:
      "Our projects focus on promising locations with convenient access to essential facilities and everyday needs.",
  },
  {
    icon: <Gem />,
    title: "Lasting Value",
    description:
      "We aim to create properties that offer long-term value, comfort, and confidence for every investment.",
  },
];

const ProjectsHighlights = () => {
  return (
    <section className="imr-project-highlights">
      <div className="container">

        {/* SECTION HEADER */}
        <div className="imr-highlights-heading text-center">

          <span className="imr-highlights-eyebrow">
            OUR COMMITMENT
          </span>

          <h2>
            What Makes Our
            <span> Projects Special</span>
          </h2>

          <div className="imr-highlights-divider"></div>

          <p>
            Discover the values, planning, and dedication
            behind every IMR SQUARE project.
          </p>

        </div>

        {/* HIGHLIGHT CARDS */}
        <div className="row g-4 imr-highlights-grid">

          {highlights.map((item, index) => (
            <div
              className="col-lg-3 col-md-6 col-sm-6"
              key={index}
            >
              <div className="imr-highlight-card">

                <div className="imr-highlight-icon">
                  {item.icon}
                </div>

                <h4>{item.title}</h4>

                <p>{item.description}</p>

                <div className="imr-highlight-bottom-line"></div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ProjectsHighlights;
