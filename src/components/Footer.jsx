// Footer.js
import React from "react";
import "../styles/Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h3>About HopeLoan</h3>
          <p>
            Empowering your financial future with trusted and transparent loan
            solutions designed for you.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="#home">Home</a><br />
          <a href="#about">About</a><br />
          <a href="#services">Services</a><br />
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>Email: sheenap0721@gmail.com</p>
          <p>Phone: +91 8129530721</p>
        </div>
      </div>

      <div className="footer-social">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaLinkedin /></a>
      </div>

      <div className="footer-bottom">
        <p>© 2025 HopeLoan. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

