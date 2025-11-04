import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/Faqs.css";

const Faqs = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const faqs = [
    {
      question: "What types of loans do you offer?",
      answer:
        "We provide Home, Personal, Business, Vehicle, and Purchase Loans designed to fit your financial goals.",
    },
    {
      question: "How long does it take for loan approval?",
      answer:
        "Usually, we process and approve loans within 24–48 hours after receiving complete documentation.",
    },
    {
      question: "Can I transfer my existing loan to Hope Loan Consultancy?",
      answer:
        "Yes, with our Loan Takeover option, you can transfer your loan and save money with lower EMIs.",
    },
    {
      question: "Are there any hidden charges?",
      answer:
        "No, our loan process is 100% transparent with no hidden costs involved.",
    },
    {
      question: "Do you offer business loans for startups?",
      answer:
        "Yes, we offer business loans tailored for both startups and established enterprises.",
    },
  ];

  return (
    <div className="faq-section" id="faqs">
      <div className="faq-header" data-aos="fade-down">
        <h1>FAQs</h1>
        <p>Clear answers to your most common queries</p>
      </div>

      <div className="faq-card-container">
        {faqs.map((faq, index) => (
          <div
            className="faq-card"
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <input type="checkbox" id={`faq-${index}`} />
            <label htmlFor={`faq-${index}`} className="faq-question">
              {faq.question}
            </label>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faqs;

