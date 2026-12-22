
import React, { useState } from "react";
import "./ContactForm.css";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  propertyInterest: "",
  message: "",
};

const ContactForm = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must contain at least 3 characters.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.propertyInterest) {
      newErrors.propertyInterest = "Please select a property interest.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your enquiry message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);

    // Frontend validation demo only.
    // Connect your backend API here to save enquiries.
    console.log("Validated Enquiry:", formData);

    setFormData(initialForm);
  };

  return (
    <section className="imr-contact-form-section">
      <div className="imr-contact-form-container">

        {/* LEFT CONTENT */}

        <div className="imr-contact-form-info">
          <span className="imr-contact-form-subtitle">
            LET'S CONNECT
          </span>

          <h2>
            Tell Us About Your <span>Dream Property</span>
          </h2>

          <div className="imr-contact-form-gold-line"></div>

          <p>
            Whether you're searching for your dream home, exploring
            residential plots, or looking for investment opportunities,
            we're here to help you take the next step.
          </p>

          <div className="imr-contact-form-benefits">

            <div className="imr-contact-form-benefit">
              <i className="bi bi-check-circle"></i>
              <span>Personalized Property Guidance</span>
            </div>

            <div className="imr-contact-form-benefit">
              <i className="bi bi-check-circle"></i>
              <span>Solutions Based On Your Requirements</span>
            </div>

            <div className="imr-contact-form-benefit">
              <i className="bi bi-check-circle"></i>
              <span>Friendly Enquiry Support</span>
            </div>

          </div>

          <div className="imr-contact-form-direct">
            <i className="bi bi-telephone"></i>

            <div>
              <span>Need Immediate Assistance?</span>
              <a href="tel:+919247949782">
                +91 92479 49782
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}

        <div className="imr-contact-form-card">

          <div className="imr-contact-form-card-heading">
            <h3>Send Your Enquiry</h3>
            <p>Fill in your details and tell us what you're looking for.</p>
          </div>

          {submitted && (
            <div className="imr-contact-form-success" role="status">
              <i className="bi bi-check-circle-fill"></i>
              Your enquiry details have passed validation successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>

            {/* NAME */}

            <div className="imr-contact-form-group">
              <label htmlFor="contact-name">
                Full Name <span>*</span>
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
                aria-invalid={!!errors.name}
              />

              {errors.name && (
                <small className="imr-contact-form-error">
                  {errors.name}
                </small>
              )}
            </div>

            {/* PHONE */}

            <div className="imr-contact-form-group">
              <label htmlFor="contact-phone">
                Phone Number <span>*</span>
              </label>

              <input
                id="contact-phone"
                type="tel"
                name="phone"
                placeholder="Enter 10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                autoComplete="tel"
                inputMode="numeric"
                maxLength={10}
                aria-invalid={!!errors.phone}
              />

              {errors.phone && (
                <small className="imr-contact-form-error">
                  {errors.phone}
                </small>
              )}
            </div>

            {/* EMAIL */}

            <div className="imr-contact-form-group">
              <label htmlFor="contact-email">
                Email Address <span>*</span>
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
                aria-invalid={!!errors.email}
              />

              {errors.email && (
                <small className="imr-contact-form-error">
                  {errors.email}
                </small>
              )}
            </div>

            {/* PROPERTY INTEREST */}

            <div className="imr-contact-form-group">
              <label htmlFor="contact-property">
                Property Interest <span>*</span>
              </label>

              <select
                id="contact-property"
                name="propertyInterest"
                value={formData.propertyInterest}
                onChange={handleChange}
                aria-invalid={!!errors.propertyInterest}
              >
                <option value="">
                  Select Property Interest
                </option>

                <option value="Villas">Villas</option>
                <option value="Residential Plots">
                  Residential Plots
                </option>
                <option value="Apartments">Apartments</option>
                <option value="Commercial Properties">
                  Commercial Properties
                </option>
                <option value="Construction Services">
                  Construction Services
                </option>
                <option value="Property Consultation">
                  Property Consultation
                </option>
                <option value="Other">Other</option>
              </select>

              {errors.propertyInterest && (
                <small className="imr-contact-form-error">
                  {errors.propertyInterest}
                </small>
              )}
            </div>

            {/* MESSAGE */}

            <div className="imr-contact-form-group">
              <label htmlFor="contact-message">
                Your Message <span>*</span>
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell us about your property requirements..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={!!errors.message}
              ></textarea>

              {errors.message && (
                <small className="imr-contact-form-error">
                  {errors.message}
                </small>
              )}
            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              className="imr-contact-form-submit"
            >
              Submit Enquiry
              <i className="bi bi-arrow-right"></i>
            </button>

            <div className="imr-contact-form-note">
              <i className="bi bi-shield-check"></i>
              Your information is intended for handling your enquiry.
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
