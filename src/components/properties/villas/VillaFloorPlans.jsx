
import React, { useState } from "react";
import "./VillaFloorPlans.css";

const floorPlans = [
  {
    id: 1,
    type: "3 BHK",
    title: "3 Bedroom Villa",
    subtitle: "Comfortable Family Living",
    area: "Add Area Details",
    image: "/public/images/villa-3bhk-floorplan.png",
  },
  {
    id: 2,
    type: "4 BHK",
    title: "4 Bedroom Villa",
    subtitle: "Spacious Luxury Living",
    area: "Add Area Details",
    image: "/public/images/villa-4bhk-floorplan.png",
  },
];

const VillaFloorPlans = () => {
  const [activePlan, setActivePlan] = useState("All");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const filteredPlans =
    activePlan === "All"
      ? floorPlans
      : floorPlans.filter((plan) => plan.type === activePlan);

  const closeModal = () => setSelectedPlan(null);

  return (
    <section className="villa-floorplans-section" id="villa-floorplans">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="villa-floorplans-heading">
          <span className="villa-floorplans-eyebrow">
            THOUGHTFULLY DESIGNED SPACES
          </span>

          <h2>
            Explore Our <span>Floor Plans</span>
          </h2>

          <p>
            Discover spacious layout concepts designed to bring together
            functionality, comfort, and elegant villa living.
          </p>
        </div>

        {/* FILTER TABS */}
        <div className="villa-floorplans-tabs">
          {["All", "3 BHK", "4 BHK"].map((tab) => (
            <button
              key={tab}
              type="button"
              className={activePlan === tab ? "active" : ""}
              onClick={() => setActivePlan(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* FLOOR PLAN CARDS */}
        <div className="row g-4 villa-floorplans-grid">
          {filteredPlans.map((plan) => (
            <div className="col-lg-6 col-md-6 col-12" key={plan.id}>
              <div className="villa-floorplan-card">

                <div className="villa-floorplan-image">
                  <img
                    src={plan.image}
                    alt={`${plan.title} floor plan`}
                    loading="lazy"
                  />

                  <span className="villa-floorplan-badge">
                    {plan.type}
                  </span>

                  <button
                    type="button"
                    className="villa-floorplan-zoom"
                    onClick={() => setSelectedPlan(plan)}
                    aria-label={`View ${plan.title} floor plan`}
                  >
                    <i className="bi bi-arrows-fullscreen"></i>
                    View Plan
                  </button>
                </div>

                <div className="villa-floorplan-content">
                  <div>
                    <span className="villa-floorplan-subtitle">
                      {plan.subtitle}
                    </span>

                    <h3>{plan.title}</h3>
                  </div>

                  <div className="villa-floorplan-area">
                    <i className="bi bi-rulers"></i>
                    <span>{plan.area}</span>
                  </div>

                  <button
                    type="button"
                    className="villa-floorplan-view-btn"
                    onClick={() => setSelectedPlan(plan)}
                  >
                    View Floor Plan
                    <i className="bi bi-arrow-up-right"></i>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* NOTE */}
        <div className="villa-floorplans-note">
          <i className="bi bi-info-circle"></i>
          <p>
            Floor plans and configurations shown are sample placeholders.
            Actual layouts, dimensions, and built-up areas must be confirmed
            against the approved project plans.
          </p>
        </div>

      </div>


{/* FLOOR PLAN MODAL */}
{selectedPlan && (
  <div
    className="villa-floorplan-modal"
    onClick={closeModal}
    role="dialog"
    aria-modal="true"
  >
    <div className="villa-floorplan-modal-content">

      {/* CLOSE BUTTON */}
      <button
        type="button"
        className="villa-floorplan-close-btn"
        onClick={closeModal}
        aria-label="Close floor plan"
      >
        &times;
      </button>

      {/* IMAGE - CLICK TO CLOSE */}
      <img
        className="villa-floorplan-popup-image"
        src={selectedPlan.image}
        alt={selectedPlan.title}
        onClick={closeModal}
      />

    </div>
  </div>
)}

    </section>
  );
};

export default VillaFloorPlans;
