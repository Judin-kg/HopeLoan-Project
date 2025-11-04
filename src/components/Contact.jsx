// src/components/Contact.jsx
import React, { useEffect, useState } from "react";
import "../styles/Contact.css";
import AOS from "aos";
import "aos/dist/aos.css";
import bg from "../assets/contact.png";

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 900, once: true });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, phone, message } = formData;
    const subject = encodeURIComponent(`New message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
    );

    // Open the user's default email client (like Gmail, Outlook, etc.)
    window.location.href = `mailto:sheenap0721@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="contact-page"
      style={{ backgroundImage: `url(${bg})` }}
      id="contact"
    >
      <div className="contact-overlay" />

      <div className="contact-card" data-aos="fade-up">
        <div className="contact-header">
          <h2>
            Contact <span>Us</span>
          </h2>
          <p>
            Have questions? Reach out — we’re here to help with loans, takeovers
            and advice.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="row">
            <label className="input-wrap">
              <input
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
              />
              <span className="label">Full name</span>
            </label>

            <label className="input-wrap">
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
              <span className="label">Email address</span>
            </label>
          </div>

          <label className="input-wrap full">
            <input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
            />
            <span className="label">Phone (optional)</span>
          </label>

          <label className="input-wrap full">
            <textarea
              name="message"
              rows="5"
              required
              value={formData.message}
              onChange={handleChange}
            />
            <span className="label">Your message</span>
          </label>

          <div className="form-footer">
            <button type="submit" className="service-btn">
              Send Message
            </button>
            <div className="contact-info">
              <div>
               <strong>8129530721</strong>
              </div>
              <div>sheenap0721@gmail.com</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;

