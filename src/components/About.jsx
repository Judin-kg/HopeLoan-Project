import React from "react";
import "../styles/About.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import CountUp from "react-countup";
const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="about-section" id="about">
      <div className="about-container">
        <h1 className="about-title" data-aos="fade-down">
          About <span>Hope Loan Consultancy</span>
        </h1>

        <div className="about-content">
          <div className="about-text" data-aos="fade-right">
            <h2>Who <span>We  Are</span></h2>
            <p>
              Hope Loan Consultancy is your trusted financial partner dedicated
              to making dreams a reality. We specialize in offering expert loan
              consulting services for personal, home, business, and vehicle
              loans. Our goal is to simplify the loan process and provide
              financial solutions tailored to your unique needs.
            </p>

            <h2>Our  <span>Mission</span></h2>
            <p>
              To empower individuals and businesses by providing transparent,
              reliable, and affordable financial consulting services. We believe
              in building long-term trust through integrity, efficiency, and
              personalized guidance.
            </p>

            <h2>Why<span>Choose</span>Us?</h2>
            <ul>
              <li>✔ Expert financial guidance</li>
              <li>✔ Fast and transparent process</li>
              <li>✔ 100% customer satisfaction</li>
              <li>✔ Partnerships with top banks and NBFCs</li>
            </ul>
          </div>

          {/* <div className="about-image" data-aos="fade-left">
            <img
              src="https://images.unsplash.com/photo-1554224155-3d4e5e6e5f42"
              alt="Hope Loan Team"
            />
          </div> */}
          {/* ✅ Count-up Section */}
          <div className="about-stats" data-aos="fade-left">
            <div className="stat-card">
              <h1>
                <CountUp start={0} end={5} duration={10} />+
              </h1>
              <p>Years of Excellence</p>
            </div>
            <div className="stat-card">
              <h1>
                <CountUp start={0} end={2} duration={10} />+
              </h1>
              <p>Countries Served</p>
            </div>
            <div className="stat-card">
              <h1>
                <CountUp start={0} end={100} duration={10} />+
              </h1>
              <p>Loan Completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
