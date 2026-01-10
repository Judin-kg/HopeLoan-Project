import React, { useEffect, useState } from "react";
import "../styles/Testimonials.css";
import AOS from "aos";
import "aos/dist/aos.css";
import testmonial from "../assets/testimonial1.jpg";
import testmonial1 from "../assets/testimonial2.jpg";
import testmonial2 from "../assets/testimonial3.jpg";   
import testmonial3 from "../assets/testimonial4.jpg";    
const testimonials = [
  {
    name: "Rahul Mehta",
    title: "Business Owner",
    image: testmonial1, 
    short:
      "Hope Loan Consultancy made my business expansion easy.",
    full:
      "Hope Loan Consultancy made my business expansion easy. Their expert guidance helped me secure a business loan faster than expected. I appreciate their professionalism and quick response at every step.",
  },
  {
    name: "Anjali Sharma",
    title: "Home Buyer",
    image: testmonial,
    short: "Professional, transparent, and very helpful!",
    full:
      "Professional, transparent, and very helpful! The team explained every step of the home loan process and got me the best deal. I felt confident and supported throughout the process.",
  },
  {
    name: "Vikas Nair",
    title: "Entrepreneur",
    image: testmonial3 ,
    short: "Their personalized consulting saved me time and money.",
    full:
      "Their personalized consulting and strong connections with banks saved me both time and money. Hope Loan Consultancy truly understands client needs and offers tailored financial advice that delivers results.",
  },
  {
    name: "Priya Iyer",
    title: "Freelancer",
    image:testmonial2,
    short: "Efficient and trustworthy services.",
    full:
      "Efficient and trustworthy services. They not only guided me through the loan process but also helped me manage repayments effectively. Highly recommended for anyone seeking reliable consultancy.",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
  }, []);

  return (
    <div className="testimonials-section" id="testimonials">
      <h1 className="testimonials-title" data-aos="fade-down">
        Client <span>Testimonials</span>
      </h1>

      <div className="testimonial-container">
        {testimonials.map((item, index) => (
        //   <div
        //     className={`testimonial-card ${activeIndex === index ? "active" : ""}`}
        //     key={index}
        //     data-aos="fade-up"
        //     data-aos-delay={index * 200}
        //     onMouseEnter={() => setActiveIndex(index)}
        //     onMouseLeave={() => setActiveIndex(null)}
        //   >
        //     <img src={item.image} alt={item.name} className="testimonial-img" />
        //     <h3>{item.name}</h3>
        //     <p className="title">{item.title}</p>

        //     {/* Short Feedback */}
        //     <p className="feedback short">{item.short}</p>

        //     {/* Full Feedback on Hover */}
        //     <p className={`feedback full ${activeIndex === index ? "visible" : ""}`}>
        //       “{item.full}”
        //     </p>
        //   </div>
        <div
  className={`testimonial-card ${activeIndex === index ? "active" : ""}`}
  key={index}
  data-aos="fade-up"
  data-aos-delay={index * 200}
  onMouseEnter={() => setActiveIndex(index)}
  onMouseLeave={() => setActiveIndex(null)}
>
  {/* Full-size background image */}
  <img src={item.image} alt={item.name} className="testimonial-bg" />

  {/* Overlay Content */}
  <div className="testimonial-content">
    <img src={item.image} alt={item.name} className="testimonial-img" />
    <h3>{item.name}</h3>
    <p className="title">{item.title}</p>

    <p className="feedback short">{item.short}</p>
    <p className={`feedback full ${activeIndex === index ? "visible" : ""}`}>
      “{item.full}”
    </p>
  </div>
</div>

        ))}
      </div>
    </div>
  );
};

export default Testimonials;


