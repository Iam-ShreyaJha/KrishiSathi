// frontend/src/sections/WhyChooseUs.jsx (Final Code)

import React from 'react';

// Data focusing on the core benefits of your AI platform
const pillars = [
  { 
    title: 'Precision Prediction', 
    icon: '💡', 
    description: 'Leverage AI for highly accurate crop disease diagnosis and yield forecasting, reducing risks and minimizing loss.' 
  },
  { 
    title: 'Profit Optimization', 
    icon: '📈', 
    description: 'Get real-time market price predictions and optimal selling times to ensure you earn maximum revenue on every harvest.' 
  },
  { 
    title: 'Instant Assistance', 
    icon: '💬', 
    description: 'Access 24/7 multilingual chatbot support for immediate answers and personalized guidance on farming queries.' 
  },
  { 
    title: 'Government Access', 
    icon: '📜', 
    description: 'Stay updated with personalized government schemes, subsidies, and application deadlines tailored to your land profile.' 
  },
];

const WhyChooseUs = () => {
  return (
    <section className="choose-us-section">
      <div className="choose-us-container">

        <h2 className="choose-us-title">
          Why Choose KrishiSathi?
        </h2>
        
        <p className="choose-us-subtitle">
          Empowering your farm with data-driven predictive intelligence and instant digital support.
        </p>

        {/* Four Feature Cards */}
        <div className="feature-grid">
          {pillars.map((pillar, index) => (
            <div key={index} className="feature-card">
              {/* Uses CSS class for the green circle styling */}
              <div className="feature-icon-container">{pillar.icon}</div> 
              <h3 className="feature-title">{pillar.title}</h3>
              <p className="feature-description">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* AI Reliability and Trust Block (Tailored Content)
        <div className="iso-block">
          <div className="iso-text">
            <h3 className="iso-title">AI Model Reliability & Data Security</h3>
            <p className="iso-description">
              Our commitment is to provide trustworthy, transparent service. We ensure the highest standards for the predictive models we use and the privacy of your valuable farm data.
            </p>
            <ul className="iso-list">
                <li>✓ Verified, high-accuracy prediction algorithms</li>
                <li>✓ Strict data privacy and non-sharing guarantees</li>
                <li>✓ Transparent model updates and performance reports</li>
                <li>✓ Commitment to farmer success and ethical AI practices</li>
            </ul>
          </div> */}
          
          {/* IMAGE PLACEHOLDER: Changed to reflect Data Trust
          <div className="iso-image-placeholder">
            <p>DATA PRIVACY & AI TRUST SEAL</p>
          </div>
        </div> */}

      </div>
    </section>
  );
};

export default WhyChooseUs;