
import React from "react";
import {
  ClipboardList,
  MapPinned,
  HardHat,
  KeyRound,
  ArrowRight,
} from "lucide-react";

import "./ProjectsProcess.css";

const processSteps = [
  {
    number: "01",
    icon: <ClipboardList />,
    title: "Planning & Design",
    description:
      "Every project begins with thoughtful planning, smart layouts, and a vision for comfortable living.",
  },
  {
    number: "02",
    icon: <MapPinned />,
    title: "Location & Development",
    description:
      "We focus on promising locations and carefully planned developments for better property opportunities.",
  },
  {
    number: "03",
    icon: <HardHat />,
    title: "Quality & Construction",
    description:
      "Our approach emphasizes quality standards, attention to detail, and reliable project execution.",
  },
  {
    number: "04",
    icon: <KeyRound />,
    title: "Your Property Journey",
    description:
      "We help customers explore property options and move forward with confidence toward ownership.",
  },
];

const ProjectsProcess = () => {
  return (
    <section className="imr-project-process">
      <div className="container">

        {/* SECTION HEADER */}
        <div className="imr-process-header text-center">

          <span className="imr-process-eyebrow">
            FROM VISION TO VALUE
          </span>

          <h2>
            Our Development
            <span> Process</span>
          </h2>

          <div className="imr-process-divider"></div>

          <p>
            Discover the journey behind our projects,
            from thoughtful planning to property ownership.
          </p>

        </div>

        {/* PROCESS STEPS */}
        <div className="imr-process-wrapper">

          <div className="imr-process-line"></div>

          <div className="row g-4">

            {processSteps.map((step, index) => (
              <div
                className="col-lg-3 col-md-6"
                key={index}
              >
                <div className="imr-process-card">

                  {/* STEP NUMBER */}
                  <div className="imr-process-number">
                    {step.number}
                  </div>

                  {/* ICON */}
                  <div className="imr-process-icon">
                    {step.icon}
                  </div>

                  {/* CONTENT */}
                  <h4>{step.title}</h4>

                  <p>{step.description}</p>

                  {/* ARROW */}
                  <div className="imr-process-arrow">
                    <ArrowRight size={18} />
                  </div>

                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default ProjectsProcess;
