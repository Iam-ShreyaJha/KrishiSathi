// frontend/src/sections/Hero.jsx (With Typing Animation)

import React from 'react';
import TypingText from '../components/TypingText'; // <-- NEW IMPORT

const Hero = () => {
    // The text content is stored here
    const headlineText = "AI-Powered Precision Farming: Predicting Success, Protecting Yields.";

  return (
    <section className="hero-section">
      
      {/* 1. Background Layer: Static Image and Dark Overlay */}
      <div className="video-background-container">
        <img 
          className="hero-image" 
          src="/farming.png" 
          alt="Farming background"
        />
        <div className="hero-overlay"></div>
      </div>

      {/* 2. Foreground Content */}
      <div className="hero-content" style={{ textAlign: 'center' }}>
        
        {/* REPLACED STATIC H1 WITH ANIMATED TYPING COMPONENT */}
        <TypingText text={headlineText} speed={55} />
        
        <p style={{ fontSize: '1.25rem', marginBottom: '30px', maxWidth: '800px', margin: '0 auto 30px auto' }}>
          Get real-time price insights, personalized schemes, and instant Chatbot assistance—all in one place.
        </p>
        
        <button className="btn-hero-primary">
          Explore Features
        </button>
      </div>
    </section>
  );
};
export default Hero;