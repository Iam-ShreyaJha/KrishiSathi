// frontend/src/sections/ProductPlatforms.jsx (Final Code)

import React from 'react';

// Custom List Item Component (for the checklist)
const StyledFeatureListItem = ({ children }) => (
    <li style={{ color: '#4b5563', fontSize: '1rem', fontWeight: 500, marginBottom: '12px' }}>
        ✓ {children}
    </li>
);

const FeatureItem = ({ icon, title, description, features }) => (
    <div className="product-feature-box">
        <div className="feature-header">
            <span className="feature-icon">{icon}</span>
            <h3 className="product-feature-name" style={{ color: '#1f2937', fontWeight: 'bold' }}>{title}</h3> 
        </div>
        <p className="product-feature-description">{description}</p>
        <ul className="product-features-list">
            {features.map((f, i) => (
                <StyledFeatureListItem key={i}>{f}</StyledFeatureListItem>
            ))}
        </ul>
    </div>
);

const ProductPlatforms = () => {
  return (
    <section className="products-section"> 
        
        {/* The main content container */}
        <div className="products-container"> 

          <h2 className="section-title" style={{color: '#1f2937'}}>
            KrishiSathi's Core AI Services
          </h2>
          
          <p className="section-subtitle" style={{color: '#4b5563'}}>
            Leveraging AI and data science to give farmers unparalleled advantage in yield management and profitability.
          </p>

          <div className="features-grid-4">
              
              {/* Box 1: CROP DISEASE PREDICTION */}
              <FeatureItem
                  icon="🔬"
                  title="Crop Disease Prediction"
                  description="Use our diagnostic tool to instantly detect diseases from crop images and receive precise treatment plans from our AI engine."
                  features={[
                      "Real-time visual analysis",
                      "Treatment recommendations",
                      "Preventive health alerts",
                      "Pest management guidance",
                  ]}
              />

              {/* Box 2: CROP PRICE PREDICTION */}
              <FeatureItem
                  icon="💰"
                  title="Crop Price Prediction"
                  description="Forecast future market prices for your harvest based on seasonal, historical, and national demand data to maximize your profits."
                  features={[
                      "7-day market trend reports",
                      "Best time-to-sell alerts",
                      "Regional price comparisons",
                      "Supply chain analysis",
                  ]}
              />
              
              {/* Box 3: GOVERNMENT SCHEMES & UPDATES */}
              <FeatureItem
                  icon="📜"
                  title="Govt Schemes & Updates"
                  description="Stay informed with the latest agricultural government schemes, subsidies, and application deadlines personalized to your land profile."
                  features={[
                      "Personalized scheme matching",
                      "Application process guidance",
                      "Real-time circular updates",
                      "Subsidy eligibility checker",
                  ]}
              />

              {/* Box 4: MULTILINGUAL CHATBOT SUPPORT */}
              <FeatureItem
                  icon="💬"
                  title="Multilingual Chatbot Support"
                  description="Get instant answers to all your farming queries in your local language, supported by our advanced, trained AI model."
                  features={[
                      "24/7 technical assistance",
                      "Multiple regional languages",
                      "Voice command compatibility",
                      "Symptom diagnosis via chat",
                  ]}
              />

          </div>
        </div>
    </section>
  );
};

export default ProductPlatforms;