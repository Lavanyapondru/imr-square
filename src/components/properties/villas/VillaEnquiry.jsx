
import React, { useState } from "react";
import "./VillaEnquiry.css";

const VillaEnquiry = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Schedule a Villa Visit",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSuccess(true);

    console.log("Villa Enquiry:", formData);
  };

  const whatsappMessage = encodeURIComponent(
    "Hello IMR SQUARE Realty & Build, I am interested in your villa properties. Please share more details."
  );

  return (
    <section className="villa-enquiry-section" id="villa-enquiry">
      <div className="container">
        <div className="villa-enquiry-wrapper">

          {/* LEFT CONTENT */}
          <div className="villa-enquiry-content">
            <span className="villa-enquiry-eyebrow">
              YOUR DREAM HOME STARTS HERE
            </span>

            <h2>
              Find Your Perfect <span>Villa Lifestyle</span>
            </h2>

            <p>
              Explore thoughtfully designed homes, discover your ideal
              living space, and connect with our team to take the next
              step towards your dream property.
            </p>

            <div className="villa-enquiry-benefits">
              <div>
                <i className="bi bi-house-check"></i>
                <span>Explore Villa Properties</span>
              </div>

              <div>
                <i className="bi bi-calendar-check"></i>
                <span>Schedule a Property Visit</span>
              </div>

              <div>
                <i className="bi bi-chat-dots"></i>
                <span>Personalized Property Assistance</span>
              </div>
            </div>

            <a
              href={`https://wa.me/919247949782?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="villa-enquiry-whatsapp"
            >
              <i className="bi bi-whatsapp"></i>
              Enquire on WhatsApp
            </a>
          </div>

          {/* RIGHT FORM */}
          <div className="villa-enquiry-form-wrapper">
            <div className="villa-enquiry-form-heading">
              <span>GET IN TOUCH</span>
              <h3>Schedule a Villa Visit</h3>
              <p>Share your details and our team can follow up.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="villa-enquiry-form-group">
                <label htmlFor="villa-name">Full Name *</label>
                <input
                  type="text"
                  id="villa-name"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={3}
                />
              </div>

              <div className="villa-enquiry-form-row">
                <div className="villa-enquiry-form-group">
                  <label htmlFor="villa-phone">Mobile Number *</label>
                  <input
                    type="tel"
                    id="villa-phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

                      setFormData({
                        ...formData,
                        phone: value,
                      });

                      setSuccess(false);
                    }}
                    required
                    pattern="[0-9]{10}"
                  />
                </div>

                <div className="villa-enquiry-form-group">
                  <label htmlFor="villa-email">Email Address *</label>
                  <input
                    type="email"
                    id="villa-email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="villa-enquiry-form-group">
                <label htmlFor="villa-interest">Enquiry Type</label>
                <select
                  id="villa-interest"
                  name="interest"
                  value={formData.interest}
                  onChange={handleChange}
                >
                  <option>Schedule a Villa Visit</option>
                  <option>Villa Pricing & Availability</option>
                  <option>Villa Floor Plans</option>
                  <option>General Property Enquiry</option>
                </select>
              </div>

              <div className="villa-enquiry-form-group">
                <label htmlFor="villa-message">Message</label>
                <textarea
                  id="villa-message"
                  name="message"
                  rows="3"
                  placeholder="Tell us what you are looking for..."
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="villa-enquiry-submit">
                Submit Enquiry
                <i className="bi bi-arrow-right"></i>
              </button>

              {success && (
                <div className="villa-enquiry-success">
                  <i className="bi bi-check-circle-fill"></i>
                  Thank you! Your enquiry details have been validated.
                  Please contact us via WhatsApp to send your enquiry.
                </div>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VillaEnquiry;
