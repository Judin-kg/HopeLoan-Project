import React, { useEffect } from "react";
import feather from "feather-icons";
import "./KsfePaperWork.css";

const KsfePaperWork = () => {
  useEffect(() => {
    // Initialize Feather Icons
    feather.replace();

    // Initialize VANTA globe
    if (window.VANTA) {
      window.VANTA.GLOBE({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        scale: 1.0,
        scaleMobile: 1.0,
        color: "#0ea5e9",
        backgroundColor: "#0f172a",
      });
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document
          .querySelector(this.getAttribute("href"))
          .scrollIntoView({ behavior: "smooth" });
      });
    });

    // Scroll animation for cards
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".hover-3d").forEach((card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(card);
    });
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Navigation */}
      <nav className="glass-effect fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <i data-feather="trending-up" className="text-primary mr-2"></i>
              <span className="text-xl font-bold gradient-text">
                KSFE | PAPER WORK
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-primary transition">Home</a>
              <a href="#services" className="hover:text-primary transition">Services</a>
              <a href="#about" className="hover:text-primary transition">About</a>
              <a href="#contact" className="hover:text-primary transition">Contact</a>
            </div>
            <button className="bg-primary px-6 py-2 rounded-full hover:bg-primary/80 transition">
              Apply Now
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div id="vanta-bg" className="absolute inset-0"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Premium Loan</span> Solutions
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300">
            Your trusted partner for all types of loans with seamless paperwork and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary px-8 py-3 rounded-full hover:bg-primary/80 transition hover-3d">
              Get Started
            </button>
            <button className="glass-effect px-8 py-3 rounded-full hover:bg-white/10 transition hover-3d">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Premium Services</h2>
            <p className="text-gray-400 text-lg">
              Comprehensive loan solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "briefcase", color: "primary", title: "Business Loan", text: "Fuel your business growth with flexible options" },
              { icon: "home", color: "secondary", title: "Home Loan", text: "Make your dream home a reality with best rates" },
              { icon: "user", color: "primary", title: "Personal Loan", text: "Quick personal loans for immediate needs" },
              { icon: "refresh-cw", color: "secondary", title: "Loan Takeover", text: "Transfer existing loans to better terms" },
              { icon: "shopping-cart", color: "primary", title: "Purchase Loan", text: "Finance big purchases with ease" },
              { icon: "layers", color: "secondary", title: "All Types of Loans", text: "Complete loan solutions for everyone" },
            ].map((card, i) => (
              <div key={i} className="glass-effect rounded-2xl p-8 hover-3d reflection">
                <div className={`w-16 h-16 bg-${card.color}/20 rounded-xl flex items-center justify-center mb-6`}>
                  <i data-feather={card.icon} className={`text-${card.color} w-8 h-8`}></i>
                </div>
                <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                <p className="text-gray-400 mb-6">{card.text}</p>
                <button className={`text-${card.color} hover:text-${card.color}/80 transition`}>
                  Explore →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default KsfePaperWork;
