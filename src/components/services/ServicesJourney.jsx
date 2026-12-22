
import React from "react";
import {
  MessageSquareText,
  Search,
  ClipboardCheck,
  KeyRound,
  ArrowRight,
} from "lucide-react";

import "./ServicesJourney.css";

const journeySteps = [
  {
    number: "01",
    icon: <MessageSquareText />,
    title: "Understand Your Needs",
    description:
      "We begin by understanding your property preferences, requirements, and future aspirations.",
  },
  {
    number: "02",
    icon: <Search />,
    title: "Explore Opportunities",
    description:
      "Discover property options, locations, and real estate opportunities that match your interests.",
  },
  {
    number: "03",
    icon: <ClipboardCheck />,
    title: "Personalized Guidance",
    description:
      "Explore your choices with guidance to help you make informed property decisions.",
  },
  {
    number: "04",
    icon: <KeyRound />,
    title: "Move Towards Ownership",
    description:
      "Take your next step toward finding a property that suits your lifestyle and investment goals.",
  },
];

const ServicesJourney = () => {
  return (
    <section className="imr-services-journey">

      <div className="container">

        {/* SECTION HEADER */}
        <div className="imr-journey-header text-center">

          <span className="imr-journey-eyebrow">
            YOUR PROPERTY JOURNEY
          </span>

          <h2>
            A Simple Path to
            <span> Your Property Goals</span>
          </h2>

          <div className="imr-journey-divider"></div>

          <p>
            We help you navigate your property journey
            through a thoughtful and customer-focused approach.
          </p>

        </div>

        {/* JOURNEY STEPS */}
        <div className="imr-journey-wrapper">

          <div className="imr-journey-connector"></div>

          <div className="row g-4">

            {journeySteps.map((step, index) => (
              <div
                className="col-lg-3 col-md-6"
                key={index}
              >

                <div className="imr-journey-card">

                  <span className="imr-journey-number">
                    {step.number}
                  </span>

                  <div className="imr-journey-icon">
                    {step.icon}
                  </div>

                  <h4>{step.title}</h4>

                  <p>{step.description}</p>

                  <div className="imr-journey-arrow">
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

export default ServicesJourney;
