// frontend/src/components/Footer.jsx (Finalized Code)

import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-top">
        <div className="footer-branding">
          <div className="footer-logo">KrishiSathi</div> 
          {/* New Header Text */}
          <h2 className="footer-tagline">Cultivating Tomorrow</h2>
        </div>

        <div className="footer-links-grid">
          {/* Quick Links */}
          <div className="footer-column">
            <h3 className="column-title">Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h3 className="column-title">Explore</h3>
            <ul>
              <li><a href="#products">Products</a></li>
              <li><a href="#services">Services</a></li>
              {/* Add more relevant links here if needed */}
            </ul>
          </div>

          {/* Legal (New Section) */}
          <div className="footer-column">
            <h3 className="column-title">Legal</h3>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              {/* Add more relevant links here if needed */}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="footer-column">
            <h3 className="column-title">Contact Us</h3>
            <p className="contact-info">
              <a href="mailto:jhashreya0205@gmail.com">jhashreya0205@gmail.com</a>
            </p>
            {/* You can add a phone number here if needed */}
            {/* <p className="contact-info">+91 98765 43210</p> */}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          KrishiSathi. All Rights Reserved. © 2025
        </p>
        {/* We are removing the follow us section */}
      </div>
    </footer>
  );
};

export default Footer;