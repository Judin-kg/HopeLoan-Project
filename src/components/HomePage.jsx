import React from "react";
import Slider from "react-slick";
import "../styles/HomePage.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import slide1 from "../assets/home4.png";
import slide2 from "../assets/home1.png";
import slide3 from "../assets/home3.png";

const HomePage = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    arrows: false,
    pauseOnHover: false,
  };

  const slides = [
    {
      image: slide1,
      title: "Welcome to Hope Loan Consultancy",
      subtitle: "Your trusted partner for financial growth",
    },
    {
      image: slide2,
      title: "Empowering Dreams with the Right Finance",
      subtitle: "We connect you to the best loan solutions",
    },
    {
      image: slide3,
      title: "Fast, Transparent, and Reliable",
      subtitle: "Get your loan approved quickly and stress-free",
    },
  ];

  return (
    <div className="home-section" id="home">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div className="home-slide" key={index}>
            <img src={slide.image} alt={`Slide ${index + 1}`} className="slide-img" />
            <div className="slide-overlay"></div>
            <div className="slide-content">
              <h1 data-aos="fade-down">{slide.title}</h1>
              <p data-aos="fade-up">{slide.subtitle}</p>
              <button className="slide-btn" data-aos="zoom-in">Get Started</button>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HomePage;
