
import React, { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import "../styles/Navbar.css";
import hopeloanlogo from "../assets/hopeloanlogo.png";
const Navabar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Navbar expand="lg" className={`tile-navbar ${scrolled ? "scrolled" : ""}`}>
      <Container>
        <Navbar.Brand href="#" className="brand-logo">
          <img
            src={hopeloanlogo}
            alt=""
            className="nav-logo"
          />
          
        
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link style={{color:"silver"}} href="#home" className="nav-item-animated">Home</Nav.Link>
            <Nav.Link style={{color:"silver"}} href="#about" className="nav-item-animated">About</Nav.Link>
            <Nav.Link style={{color:"silver"}} href="#services" className="nav-item-animated">Services</Nav.Link>
            <Nav.Link style={{color:"silver"}} href="#testimonials" className="nav-item-animated">Testimonials</Nav.Link>
            <Nav.Link style={{color:"silver"}} href="#faqs" className="nav-item-animated">FAQs</Nav.Link>
             <Nav.Link style={{color:"silver"}} href="#contact" className="nav-item-animated">Contact</Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navabar;




