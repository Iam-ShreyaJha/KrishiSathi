// import React from 'react';

// const teamMembers = [
//     { name: "Shreya Jha", role: "Team Lead & Development" },
//     { name: "Shreya Singh", role: "AI/ML Model Specialist" },
//     { name: "Shreyansh Singh", role: "Frontend Development" },
//     { name: "Shashank Tiwari", role: "Backend & Data Integration" }
// ];

// const AboutPage = () => {
//   return (
//     <div className="about-page-wrapper">
      
//       {/* 1. HERO BANNER (Top Section) */}
//       <div className="about-hero-header">
//           <div className="about-hero-content">
//               <h1 className="about-title-text">About Us</h1>
//               <p className="about-subtitle-text">KrishiSathi is built by a passionate team of final year engineering students dedicated to leveraging technology for farmer welfare.</p>
//           </div>
//           <div className="about-hero-overlay"></div>
//       </div>

//       {/* 2. OUR TEAM SECTION (Simple Box) */}
//       <section className="about-section-padding">
//         <div className="about-container">
          
//           <h2 className="about-section-heading">Our Story and Team</h2>
          
//           <div className="team-simple-box">
            
//             <p className="team-story-text">
//                 KrishiSathi started as a final year project by four engineering students who shared a common vision: to bridge the technological gap for Indian farmers. We noticed the need for reliable, accessible, and quick information regarding crop diseases, market prices, and government schemes. Our platform provides predictive models and instant assistance, combining our skills in software development and machine learning for the welfare of the agricultural community.
//             </p>

//             <h3 className="team-title">Meet the Founders</h3>
//             <ul className="team-list-simple">
//                 {teamMembers.map((member, index) => (
//                     <li key={index}>
//                         <span className="member-name-text">{member.name}</span>
//                         <span className="member-role-text">{member.role}</span>
//                     </li>
//                 ))}
//             </ul>
            
//           </div>
//         </div>
//       </section>

//       {/* 3. VISION, MISSION, VALUES SECTION */}
//       <section className="about-section-padding about-vision-bg">
//         <div className="about-container">
//             <h2 className="about-section-heading">Our Core Principles</h2>
            
//             <div className="vmv-grid">
//                 {/* Vision */}
//                 <div className="vmv-card">
//                     <div className="vmv-icon">👁️</div>
//                     <h3 className="vmv-title">Our Vision</h3>
//                     <p>To make predictive, data-driven agricultural insights accessible to every farmer, ensuring smarter decisions and resilient yields.</p>
//                 </div>

//                 {/* Mission */}
//                 <div className="vmv-card">
//                     <div className="vmv-icon">🎯</div>
//                     <h3 className="vmv-title">Our Mission</h3>
//                     <p>To revolutionize agriculture by providing high-accuracy AI tools and instant, multilingual chatbot support to minimize risks and maximize profitability.</p>
//                 </div>
                
//                 {/* Values */}
//                 <div className="vmv-card">
//                     <div className="vmv-icon">💚</div>
//                     <h3 className="vmv-title">Our Values</h3>
//                     <p>Innovation, Integrity, and Farmer-First approach guide everything we do, ensuring ethical development and meaningful impact in the ecosystem.</p>
//                 </div>
//             </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default AboutPage;
import React from 'react';

const teamMembers = [
  { name: "Shreya Jha", role: "Team Lead & Development" },
  { name: "Shreya Singh", role: "Frontend Development" },
  { name: "Shreyansh Singh", role: "AI/ML Model Specialist" },
  { name: "Shashank Tiwari", role: "Backend & Data Integration" }
];

const AboutPage = () => {
  return (
    <div className="about-page-wrapper">
      
      {/* 1️⃣ HERO SECTION */}
      <section className="about-hero-header">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content animate-slide-up">
          <h1 className="about-title-text">About Us</h1>
          <p className="about-subtitle-text">
            KrishiSathi is built by a passionate team of final year engineering students dedicated to leveraging technology for farmer welfare.
          </p>
        </div>
      </section>

      {/* 2️⃣ OUR TEAM SECTION */}
      <section className="about-section-padding">
        <div className="about-container">
          <h2 className="about-section-heading">Our Story and Team</h2>

          <div className="team-simple-box">
            <p className="team-story-text">
              KrishiSathi started as a final year project by four engineering students who shared a common vision: to bridge the technological gap for Indian farmers. We noticed the need for reliable, accessible, and quick information regarding crop diseases, market prices, and government schemes. Our platform provides predictive models and instant assistance, combining our skills in software development and machine learning for the welfare of the agricultural community.
            </p>

            <h3 className="team-title">Meet the Founders</h3>
            <ul className="team-list-simple">
              {teamMembers.map((member, index) => (
                <li key={index}>
                  <span className="member-name-text">{member.name}</span>
                  <span className="member-role-text">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3️⃣ VISION / MISSION / VALUES */}
      <section className="about-section-padding about-vision-bg">
        <div className="about-container">
          <h2 className="about-section-heading">Our Core Principles</h2>
          <div className="vmv-grid">
            <div className="vmv-card">
              <div className="vmv-icon">👁️</div>
              <h3 className="vmv-title">Our Vision</h3>
              <p>To make predictive, data-driven agricultural insights accessible to every farmer, ensuring smarter decisions and resilient yields.</p>
            </div>

            <div className="vmv-card">
              <div className="vmv-icon">🎯</div>
              <h3 className="vmv-title">Our Mission</h3>
              <p>To revolutionize agriculture by providing high-accuracy AI tools and instant, multilingual chatbot support to minimize risks and maximize profitability.</p>
            </div>
            
            <div className="vmv-card">
              <div className="vmv-icon">💚</div>
              <h3 className="vmv-title">Our Values</h3>
              <p>Innovation, Integrity, and Farmer-First approach guide everything we do, ensuring ethical development and meaningful impact in the ecosystem.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
