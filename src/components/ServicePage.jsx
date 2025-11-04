import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { ReactTyped } from "react-typed";
import "../styles/ServicePage.css";
import { Link } from "react-router-dom";

const ServicePage = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: false });
  }, []);

  return (
    <div className="service-page" id="services">
      <div className="service-card" data-aos="fade-up">
        <div className="service-overlay">
          <h1 className="service-title">
            <ReactTyped
              strings={[
                "Our Premium Loan Services",
                "Fast, Reliable, and Secure",
                "Helping You Achieve Financial Freedom",
              ]}
              typeSpeed={70}
              backSpeed={30}
              loop
            />
          </h1>

          <p className="service-description">
            <ReactTyped
              strings={[
                "We provide instant personal loans, business support loans, and housing finance services across 6 countries.",
                "Our experienced team ensures transparent processing and flexible repayment options to match your needs.",
                "Over 20 successful projects and 10 years of trusted financial experience.",
              ]}
              typeSpeed={70}
              backSpeed={25}
              loop
            />
          </p>

          <button className="service-btn" data-aos="zoom-in">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServicePage;

