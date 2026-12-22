
import "./TrustHighlights.css";

const highlights = [
  {
    icon: "bi-buildings",
    title: "Trusted",
    subtitle: "Realty Partner",
  },
  {
    icon: "bi-geo-alt",
    title: "Prime",
    subtitle: "Locations",
  },
  {
    icon: "bi-cone-striped",
    title: "Quality",
    subtitle: "Construction",
  },
  {
    icon: "bi-handshake",
    title: "Transparent",
    subtitle: "Deals",
  },
  {
    icon: "bi-leaf",
    title: "Long-Term",
    subtitle: "Value",
  },
];

const TrustHighlights = () => {
  return (
    <section className="imr-trust-section">
      <div className="container">

        <div className="imr-trust-wrapper">

          {highlights.map((item, index) => (
            <div
              className="imr-trust-item"
              key={index}
            >

              <div className="imr-trust-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>

              <div className="imr-trust-text">
                <h5>{item.title}</h5>
                <p>{item.subtitle}</p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default TrustHighlights;
