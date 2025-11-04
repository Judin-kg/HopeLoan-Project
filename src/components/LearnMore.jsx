// import React, { useEffect, useState } from "react";
// import "../styles/LearnMore.css";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const LearnMore = () => {
//   const [showContent, setShowContent] = useState(false);

//   useEffect(() => {
//     AOS.init({ duration: 1000, once: true });
//     const timer = setTimeout(() => setShowContent(true), 2000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="learnmore-page" id="learnmore">
//       {showContent && (
//         <div className="learnmore-content" data-aos="fade-up">
//           <h1 className="learnmore-title">
//             Learn More About <span>Hope Loan</span>
//           </h1>
//           <p className="learnmore-desc">
//             At <strong>Hope Loan</strong>, we believe financial empowerment should be accessible to everyone. 
//             Our mission is simple — to help individuals, families, and businesses achieve their dreams 
//             through trusted, transparent, and flexible loan services. Over the years, we’ve witnessed 
//             countless stories of transformation where financial support became the stepping stone toward 
//             success. Whether you’re starting your first business, expanding your family home, or pursuing 
//             personal goals, Hope Loan is here to walk beside you at every step.
//           </p>

//           <p>
//             We understand that every customer’s journey is different. That’s why we’ve designed a range 
//             of customized loan solutions that cater to diverse needs — from small personal loans to 
//             large-scale business financing. Our process is guided by three principles: <em>clarity, 
//             compassion, and commitment</em>. We ensure that our customers always understand their options 
//             clearly, are treated with empathy, and receive unwavering support from our financial experts. 
//             Transparency isn’t just a policy; it’s the foundation of our trust.
//           </p>

//           <p>
//             Hope Loan began with a simple vision: to redefine how people experience borrowing. Instead 
//             of complex paperwork, confusing terms, or hidden fees, we offer straightforward, easy-to-understand 
//             products. Our digital-first approach allows clients to apply online, get quick approvals, 
//             and track loan progress effortlessly. The use of modern technology, combined with human touch, 
//             ensures that the entire journey — from application to repayment — remains smooth and stress-free.
//           </p>

//           <p>
//             In today’s dynamic world, financial needs evolve rapidly. People seek not only affordability 
//             but also flexibility and reliability. We continuously innovate to meet these expectations. 
//             Whether you are an entrepreneur looking to fund your next venture, a professional planning 
//             higher education, or a family securing a better future, Hope Loan offers the financial bridge 
//             you need to move forward with confidence.
//           </p>

//           <p>
//             Our <strong>home loan</strong> services are crafted for aspiring homeowners who want to 
//             transform dreams into reality. With competitive interest rates and flexible EMI plans, 
//             our team ensures that you can choose a plan perfectly suited to your budget. Similarly, 
//             our <strong>vehicle loans</strong> are designed for speed and convenience, helping you 
//             get behind the wheel without unnecessary delays. We’ve simplified the process so you can 
//             enjoy what matters most — the joy of ownership.
//           </p>

//           <p>
//             For entrepreneurs and growing enterprises, Hope Loan provides <strong>business loans</strong> 
//             that help fuel expansion and innovation. From setting up infrastructure to managing working 
//             capital, our tailored financial products empower businesses to scale sustainably. We believe 
//             that when businesses thrive, communities prosper. That’s why we take pride in being a reliable 
//             partner for MSMEs and startups across the nation.
//           </p>

//           <p>
//             Beyond lending, we focus deeply on <strong>financial education</strong>. Our experts regularly 
//             conduct workshops, webinars, and one-on-one sessions to help clients understand credit 
//             management, budgeting, and investment planning. Empowering our clients with financial knowledge 
//             ensures they make informed decisions that create lasting stability. Because at Hope Loan, 
//             success isn’t measured by disbursement numbers — it’s measured by the positive impact we make 
//             in people’s lives.
//           </p>

//           <p>
//             Our customer support network operates 24/7, offering guidance and quick resolutions to any query. 
//             Each customer is assigned a personal financial consultant who assists throughout the loan lifecycle. 
//             This personalized approach has helped us maintain a high satisfaction rate and long-term relationships 
//             built on mutual trust. We understand that behind every application, there’s a dream, a purpose, and a 
//             vision — and that understanding drives every decision we make.
//           </p>

//           <p>
//             As we move toward a more digital and connected future, Hope Loan continues to integrate smart 
//             technology like AI-driven eligibility assessments, instant document verification, and secure 
//             online transactions. These innovations make our services faster, safer, and more efficient. 
//             Yet, we never forget the human aspect. Our motto — “Technology with Heart” — captures our 
//             dedication to blending innovation with empathy.
//           </p>

//           <p>
//             Hope Loan is more than a financial institution — it’s a movement toward inclusive growth. 
//             We actively participate in social initiatives that promote financial literacy and 
//             women entrepreneurship. We partner with local communities, NGOs, and small business networks 
//             to create opportunities for those who are often underserved by traditional banks. Our vision 
//             is to ensure that financial assistance reaches every individual who dares to dream big.
//           </p>

//           <p>
//             When you choose Hope Loan, you choose trust, simplicity, and progress. Every interaction 
//             reflects our commitment to integrity and customer happiness. We aim not only to lend money 
//             but also to inspire confidence — the confidence that your dreams are achievable, your goals 
//             are valid, and your future is bright.
//           </p>

//           <p>
//             In the coming years, Hope Loan envisions becoming one of the most customer-centric financial 
//             brands in the country. We plan to expand our services, embrace sustainable banking practices, 
//             and invest in innovative products that empower individuals across all walks of life. 
//             Whether you are a first-time borrower or an experienced investor, our team is ready to guide 
//             you toward smarter financial decisions.
//           </p>

//           <p>
//             Join the Hope Loan family today and experience the difference — a transparent, caring, and 
//             future-ready approach to finance. Together, let’s build not just wealth but confidence, 
//             stability, and hope.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LearnMore;

import React, { useEffect, useState } from "react";
import "../styles/LearnMore.css";
import AOS from "aos";
import "aos/dist/aos.css";
import loanbg from "../assets/home4.png"; // 👈 your background image path
import { ReactTyped } from "react-typed";

const LearnMore = () => {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    const timer = setTimeout(() => setShowContent(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="learnmore-page" id="learn" style={{ backgroundImage: `url(${loanbg})` }}>
      {showContent && (
        <div className="learnmore-content" data-aos="fade-up">
          <h1 className="">
            Learn More About <span className="learnmore-title">Hope Loan</span>
          </h1>

          {/* <p className="learnmore-desc">
            
            At <strong>Hope Loan</strong>, we believe financial empowerment should be accessible to everyone. 
            Our mission is simple — to help individuals, families, and businesses achieve their dreams 
            through trusted, transparent, and flexible loan services. Over the years, we’ve witnessed 
            countless stories of transformation where financial support became the stepping stone toward 
            success. Whether you’re starting your first business, expanding your family home, or pursuing 
            personal goals, Hope Loan is here to walk beside you at every step.
          </p> */}
          <ReactTyped className="learnmore-desc"
            strings={[
              `At Hope Loan, we believe financial empowerment should be accessible to everyone. Our mission is simple — to help individuals, families, and businesses achieve their dreams through trusted, transparent, and flexible loan services. Over the years, we’ve witnessed countless stories of transformation where financial support became the stepping stone toward success. Whether you’re starting your first business, expanding your family home, or pursuing personal goals, Hope Loan is here to walk beside you at every step.

We understand that every customer’s journey is different. That’s why we’ve designed a range of customized loan solutions that cater to diverse needs — from small personal loans to large-scale business financing. Our process is guided by three principles: clarity, compassion, and commitment. We ensure that our customers always understand their options clearly, are treated with empathy, and receive unwavering support from our financial experts.

Hope Loan began with a simple vision: to redefine how people experience borrowing. Instead of complex paperwork, confusing terms, or hidden fees, we offer straightforward, easy-to-understand products. Our digital-first approach allows clients to apply online, get quick approvals, and track loan progress effortlessly. The use of modern technology, combined with human touch, ensures that the entire journey — from application to repayment — remains smooth and stress-free.

Our home loan services are crafted for aspiring homeowners who want to transform dreams into reality. With competitive interest rates and flexible EMI plans, our team ensures that you can choose a plan perfectly suited to your budget. Similarly, our vehicle loans are designed for speed and convenience, helping you get behind the wheel without unnecessary delays. We’ve simplified the process so you can enjoy what matters most — the joy of ownership.

For entrepreneurs and growing enterprises, Hope Loan provides business loans that help fuel expansion and innovation. From setting up infrastructure to managing working capital, our tailored financial products empower businesses to scale sustainably.

Beyond lending, we focus deeply on financial education. Our experts regularly conduct workshops, webinars, and one-on-one sessions to help clients understand credit management, budgeting, and investment planning. Empowering our clients with financial knowledge ensures they make informed decisions that create lasting stability.

When you choose Hope Loan, you choose trust, simplicity, and progress. Every interaction reflects our commitment to integrity and customer happiness. We aim not only to lend money but also to inspire confidence — the confidence that your dreams are achievable, your goals are valid, and your future is bright.`,
            ]}
            typeSpeed={25}
            backSpeed={10}
            showCursor={false}
          />

          {/* <p>
            We understand that every customer’s journey is different. That’s why we’ve designed a range 
            of customized loan solutions that cater to diverse needs — from small personal loans to 
            large-scale business financing. Our process is guided by three principles: <em>clarity, 
            compassion, and commitment</em>. We ensure that our customers always understand their options 
            clearly, are treated with empathy, and receive unwavering support from our financial experts.
          </p> */}

          {/* <p>
            Hope Loan began with a simple vision: to redefine how people experience borrowing. Instead 
            of complex paperwork, confusing terms, or hidden fees, we offer straightforward, easy-to-understand 
            products. Our digital-first approach allows clients to apply online, get quick approvals, 
            and track loan progress effortlessly. The use of modern technology, combined with human touch, 
            ensures that the entire journey — from application to repayment — remains smooth and stress-free.
          </p> */}

          {/* <p>
            Our <strong>home loan</strong> services are crafted for aspiring homeowners who want to 
            transform dreams into reality. With competitive interest rates and flexible EMI plans, 
            our team ensures that you can choose a plan perfectly suited to your budget. Similarly, 
            our <strong>vehicle loans</strong> are designed for speed and convenience, helping you 
            get behind the wheel without unnecessary delays. We’ve simplified the process so you can 
            enjoy what matters most — the joy of ownership.
          </p> */}

          {/* <p>
            For entrepreneurs and growing enterprises, Hope Loan provides <strong>business loans</strong> 
            that help fuel expansion and innovation. From setting up infrastructure to managing working 
            capital, our tailored financial products empower businesses to scale sustainably.
          </p> */}

          {/* <p>
            Beyond lending, we focus deeply on <strong>financial education</strong>. Our experts regularly 
            conduct workshops, webinars, and one-on-one sessions to help clients understand credit 
            management, budgeting, and investment planning. Empowering our clients with financial knowledge 
            ensures they make informed decisions that create lasting stability.
          </p>

          <p>
            When you choose Hope Loan, you choose trust, simplicity, and progress. Every interaction 
            reflects our commitment to integrity and customer happiness. We aim not only to lend money 
            but also to inspire confidence — the confidence that your dreams are achievable, your goals 
            are valid, and your future is bright.
          </p> */}
        </div>
      )}
    </div>
  );
};

export default LearnMore;
