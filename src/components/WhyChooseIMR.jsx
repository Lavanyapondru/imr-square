
import { useEffect, useRef, useState } from "react";
import "./WhyChooseIMR.css";

const strengths = [
  {
    icon: "bi-shield-check",
    title: "Trust & Transparency",
    description:
      "Clear communication, honest guidance, and transparent property dealings at every step.",
  },
  {
    icon: "bi-geo-alt",
    title: "Strategic Locations",
    description:
      "Explore property opportunities in promising locations across Guntur and surrounding areas.",
  },
  {
    icon: "bi-buildings",
    title: "Quality Development",
    description:
      "Thoughtfully planned properties with a focus on quality, functionality, and lasting value.",
  },
  {
    icon: "bi-people",
    title: "Customer First Approach",
    description:
      "Personalized support to help every customer make confident real estate decisions.",
  },
];

const stats = [
  {
    value: 10,
    suffix: "+",
    label: "Projects",
  },
  {
    value: 500,
    suffix: "+",
    label: "Happy Customers",
  },
  {
    value: 15,
    suffix: "+",
    label: "Prime Locations",
  },
  {
    value: 100,
    suffix: "%",
    label: "Commitment",
  },
];

function AnimatedCounter({ value, suffix, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let animationFrame;
    const duration = 1800;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCount(
        Math.floor(easedProgress * value)
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [value, start]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

function WhyChooseIMR() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="imr-why-section"
      ref={sectionRef}
    >
      <div className="container">

        {/* MAIN CONTENT */}

        <div className="row align-items-center g-5">

          {/* LEFT IMAGE */}

          <div className="col-lg-6">

            <div
              className={`imr-why-image-area ${
                visible ? "imr-why-visible" : ""
              }`}
            >

              <div className="imr-why-image-frame">

                <img
                  src="/public/images/why-choose-imr.png"
                  alt="Luxury real estate development by IMR SQUARE Realty and Build"
                  className="imr-why-main-image"
                />

              </div>

              {/* IMAGE BADGE */}

              <div className="imr-why-image-badge">

                <div className="imr-why-badge-icon">
                  <i className="bi bi-buildings"></i>
                </div>

                <div>
                  <h4>Building Better Futures</h4>

                  <p>Trust • Quality • Value</p>
                </div>

              </div>

              {/* DECORATIVE GOLD CIRCLE */}

              <div className="imr-why-decoration"></div>

            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div className="col-lg-6">

            <div
              className={`imr-why-content ${
                visible ? "imr-why-visible" : ""
              }`}
            >

              <span className="imr-why-subtitle">
                WHY CHOOSE IMR SQUARE
              </span>

              <div className="imr-why-heading-line"></div>

              <h2>
                Your Trusted Partner
                <span> in Real Estate</span>
              </h2>

              <p className="imr-why-intro">
                At IMR SQUARE Realty & Build, we believe
                every property decision deserves clarity,
                confidence, and professional guidance.
                We help customers explore opportunities
                that match their goals and aspirations.
              </p>

              {/* STRENGTHS */}

              <div className="imr-why-strengths">

                {strengths.map((item, index) => (
                  <div
                    className="imr-why-strength"
                    key={index}
                  >

                    <div className="imr-why-strength-icon">
                      <i className={`bi ${item.icon}`}></i>
                    </div>

                    <div className="imr-why-strength-info">

                      <h3>{item.title}</h3>

                      <p>{item.description}</p>

                    </div>

                  </div>
                ))}

              </div>

              {/* CTA */}

              <a
                href="/about"
                className="imr-why-button"
              >
                Discover Our Company

                <i className="bi bi-arrow-right"></i>

              </a>

            </div>

          </div>

        </div>

        {/* STATISTICS */}

        <div
          className={`imr-why-stats ${
            visible ? "imr-why-stats-visible" : ""
          }`}
        >

          <div className="row g-0">

            {stats.map((stat, index) => (
              <div
                className="col-lg-3 col-6"
                key={index}
              >

                <div className="imr-why-stat-item">

                  <h3>
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      start={visible}
                    />
                  </h3>

                  <p>{stat.label}</p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseIMR;
