// import React from 'react';
// // CRITICAL: Import React Router components
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 

// // Import all necessary components
// import Header from './components/Header';
// import Footer from './components/Footer'; 
// import Hero from './sections/Hero';
// import ProductPlatforms from './sections/ProductPlatforms';
// import WhyChooseUs from './sections/WhyChooseUs'; 
// import CTABanner from './sections/CTABanner'; 

// // Import the About Page component
// import AboutPage from './AboutPage'; 


// // Home Page Component (All landing page sections)
// const HomePage = () => (
//     <main>
//         <Hero />
//         <ProductPlatforms />
//         <WhyChooseUs /> 
//         <CTABanner /> 
//     </main>
// );

// // Main App component with Router
// function App() {
//   return (
//     <Router>
//         <div style={{ minHeight: '100vh', backgroundColor: '#f7f7f7', fontFamily: 'Poppins, Arial, sans-serif' }}>
            
//             {/* Header and Footer are rendered outside Routes so they always show */}
//             <Header /> 
            
//             <Routes>
//                 {/* Route for the Main Landing Page (/) */}
//                 <Route path="/" element={<HomePage />} />
                
//                 {/* Route for the About Us Page (/about) */}
//                 <Route path="/about" element={<AboutPage />} />
//             </Routes>
            
//             <Footer />
//         </div>
//     </Router>
//   );
// }
// export default App;
// import React, { useState } from 'react'; 
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 

// // Import all necessary components
// import Header from './components/Header';
// import Footer from './components/Footer'; 
// import Hero from './sections/Hero';
// import ProductPlatforms from './sections/ProductPlatforms';
// import WhyChooseUs from './sections/WhyChooseUs'; 
// import CTABanner from './sections/CTABanner'; 
// import LoginSignupForm from './components/LoginSignupForm'; // <-- NEW: Import the Form component

// // Import the About Page component
// import AboutPage from './AboutPage'; 

// // Home Page Component (All landing page sections)
// const HomePage = () => (
//     <main>
//         <Hero />
//         <ProductPlatforms />
//         <WhyChooseUs /> 
//         <CTABanner /> 
//     </main>
// );

// // Main App component with Router
// function App() {
//     // ⭐️ State to control the visibility of the Login/Signup Form
//     const [showLoginForm, setShowLoginForm] = useState(false);

//     // Function to open the form
//     const handleOpenLogin = () => {
//         setShowLoginForm(true);
//     };

//     // Function to close the form
//     const handleCloseLogin = () => {
//         setShowLoginForm(false);
//     };

//     return (
//         <Router>
//             <div style={{ minHeight: '100vh', backgroundColor: '#f7f7f7', fontFamily: 'Poppins, Arial, sans-serif' }}>
                
//                 {/* Pass the function to the Header component */}
//                 <Header onLoginClick={handleOpenLogin} /> 
                
//                 <Routes>
//                     <Route path="/" element={<HomePage />} />
//                     <Route path="/about" element={<AboutPage />} />
                    
//                 </Routes>
                
//                 <Footer />

//                 {/* ⭐️ Conditionally render the Form */}
//                 {showLoginForm && <LoginSignupForm onClose={handleCloseLogin} />}
//             </div>
//         </Router>
//     );
// }
// export default App;
// src/App.jsx

// src/App.jsx

import React, { useState } from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 

// Import all necessary components
import Header from './components/Header';
import Footer from './components/Footer'; 
import Hero from './sections/Hero';
import ProductPlatforms from './sections/ProductPlatforms';
import WhyChooseUs from './sections/WhyChooseUs'; 
import CTABanner from './sections/CTABanner'; 
import LoginSignupForm from './components/LoginSignupForm'; 

// Import Page Components
import AboutPage from './AboutPage'; 
// 🛑 FIX APPLIED: ContactUsPage ko 'sections' folder se import kiya gaya hai
import ContactUsPage from './sections/ContactUsPage'; 

// Home Page Component (All landing page sections)
const HomePage = () => (
    <main>
        <Hero />
        <ProductPlatforms />
        <WhyChooseUs /> 
        <CTABanner /> 
    </main>
);

// Main App component with Router
function App() {
    // State and Handlers
    const [showLoginForm, setShowLoginForm] = useState(false);

    const handleOpenLogin = () => {
        setShowLoginForm(true);
    };

    const handleCloseLogin = () => {
        setShowLoginForm(false);
    };

    return (
        <Router>
            <div style={{ minHeight: '100vh', backgroundColor: '#f7f7f7', fontFamily: 'Poppins, Arial, sans-serif' }}>
                
                <Header onLoginClick={handleOpenLogin} /> 
                
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    {/* Route for Contact Us Page */}
                    <Route path="/contact" element={<ContactUsPage />} />
                    
                </Routes>
                
                <Footer />

                {/* Conditionally render the Form */}
                {showLoginForm && <LoginSignupForm onClose={handleCloseLogin} />}
            </div>
        </Router>
    );
}
export default App;