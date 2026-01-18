// import React from 'react';
// // CRITICAL: Import Link for routing (allows page change)
// import { Link } from 'react-router-dom'; 

// const Header = () => {
//   return (
//     <header className="header-transparent">
      
//       {/* 1. THE MAIN WHITE BOX CONTAINER */}
//       <div className="navbar-main-box"> 
        
//         {/* Left Side: Logo (TEXT LOGO) */}
//         <div className="navbar-logo-area"> 
//           <Link to="/" className="navbar-logo">
//              KrishiSathi
//           </Link>
//         </div>

//         {/* Right Side: Links and Actions Wrapper */}
//         <div className="navbar-links-actions-wrapper">

//             {/* Middle: Navigation Links (Evenly Spaced) */}
//             <ul className="navbar-links">
//               {/* CRITICAL: About Us uses Link to change page */}
//               <li><Link to="/about" className="navbar-link-dark">About Us</Link></li>
              
//               {/* Other links use simple hash for smooth scrolling on the main page */}
//               <li><a href="#predict" className="navbar-link-dark">Predict</a></li>
//               <li><a href="#market" className="navbar-link-dark">Market Trends</a></li>
//               <li><a href="#schemes" className="navbar-link-dark">Schemes</a></li>
//               <li><a href="#contact" className="navbar-link-dark">Contact Us</a></li>
//             </ul>

//             {/* Right End: Login/Signup Button */}
//             <div className="navbar-actions">
//               <button className="navbar-login-btn-green">
//                 LOGIN / SIGNUP
//               </button>
//             </div>
            
//         </div>
        
//       </div>
//     </header>
//   );
// };
// export default Header;

import React from 'react';
// CRITICAL: Import Link for routing (allows page change)
import { Link } from 'react-router-dom'; 

// ⭐️ CRITICAL UPDATE: Accept the onLoginClick prop
const Header = ({ onLoginClick }) => {
  return (
    <header className="header-transparent">
      
      {/* 1. THE MAIN WHITE BOX CONTAINER */}
      <div className="navbar-main-box"> 
        
        {/* Left Side: Logo (TEXT LOGO) */}
        <div className="navbar-logo-area"> 
          <Link to="/" className="navbar-logo">
              KrishiSathi
          </Link>
        </div>

        {/* Right Side: Links and Actions Wrapper */}
        <div className="navbar-links-actions-wrapper">

            {/* Middle: Navigation Links (Evenly Spaced) */}
            <ul className="navbar-links">
              {/* CRITICAL: About Us uses Link to change page */}
              <li><Link to="/about" className="navbar-link-dark">About Us</Link></li>
              
              {/* Other links use simple hash for smooth scrolling on the main page */}
              <li><a href="#predict" className="navbar-link-dark">Predict</a></li>
              <li><a href="#market" className="navbar-link-dark">Market Trends</a></li>
              <li><a href="#schemes" className="navbar-link-dark">Schemes</a></li>
              {/* <li><a href="#contact" className="navbar-link-dark">Contact Us</a></li> */}
              <li><Link to="/contact" className="navbar-link-dark">Contact Us</Link></li>
            </ul>

            {/* Right End: Login/Signup Button */}
            <div className="navbar-actions">
              <button 
                className="navbar-login-btn-green"
                // ⭐️ CRITICAL UPDATE: Attach the prop function to the button's onClick event
                onClick={onLoginClick} 
              >
                LOGIN / SIGNUP
              </button>
            </div>
            
        </div>
        
      </div>
    </header>
  );
};

export default Header;