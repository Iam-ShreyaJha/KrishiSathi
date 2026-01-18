// import React, { useState } from 'react';

// const LoginSignupForm = ({ onClose }) => {
//   const [isLogin, setIsLogin] = useState(true); // true for Login, false for Signup
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   // Add more states for other fields if needed for Signup

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // ----------------------------------------------------
//     // TODO: Add your actual Login/Signup logic here (e.g., API calls)
//     // ----------------------------------------------------
    
//     console.log(`Submitting ${isLogin ? 'Login' : 'Signup'}:`, { email, password });
//     alert(`Successfully submitted ${isLogin ? 'Login' : 'Signup'}! (Placeholder)`);
//     onClose(); // Close the form after submission
//   };

//   return (
//     // The 'modal-overlay' and 'modal-content' classes need corresponding CSS
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <button className="close-button" onClick={onClose}>
//           &times;
//         </button>
        
//         <h2>{isLogin ? 'Farmer Login' : 'Farmer Signup'}</h2>
        
//         <form onSubmit={handleSubmit}>
//           {/* Extra field for Signup */}
//           {!isLogin && (
//             <input type="text" placeholder="Full Name" required />
//           )}

//           <input 
//             type="email" 
//             placeholder="Email / Phone Number" 
//             required 
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <input 
//             type="password" 
//             placeholder="Password" 
//             required 
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
          
//           <button type="submit">
//             {isLogin ? 'Login' : 'Signup'}
//           </button>
//         </form>

//         <p>
//           {isLogin ? "Don't have an account?" : "Already have an account?"}
//           <button 
//             className="toggle-button" 
//             type="button" // Use type="button" to prevent form submission
//             onClick={() => setIsLogin(!isLogin)}
//           >
//             {isLogin ? 'Signup' : 'Login'}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default LoginSignupForm;
import React, { useState } from 'react';

const LoginSignupForm = ({ onClose }) => {
  // State to toggle between Login (true) and Signup (false)
  const [isLogin, setIsLogin] = useState(true); 
  
  // States for Signup fields
  const [fullName, setFullName] = useState(''); 
  const [language, setLanguage] = useState('en'); 
  const [state, setState] = useState(''); 
  const [primaryCrop, setPrimaryCrop] = useState('');

  // States for common fields
  // IMPORTANT: Changed 'email' state name to 'loginIdentifier' for clarity
  // as it now holds EITHER Email OR Phone Number
  const [loginIdentifier, setLoginIdentifier] = useState(''); 
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!isLogin) {
      // --- SIGNUP LOGIC ---
      console.log("Signup Request:", { fullName, language, state, primaryCrop, loginIdentifier, password });
      // TODO: Call your Signup API endpoint here
    } else {
      // --- LOGIN LOGIC ---
      console.log("Login Request:", { loginIdentifier, password });
      // TODO: Call your Login API endpoint here
    }

    // Placeholder alert and close
    alert(`${isLogin ? 'Login' : 'Signup'} submitted! (Placeholder)`);
    onClose(); 
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
          &times;
        </button>
        
        {/* Title changes based on view */}
        <h2>{isLogin ? 'Farmer Login' : 'Farmer Signup'}</h2>
        
        <form onSubmit={handleSubmit}>
          
          {/* ⭐️ START OF SIGNUP ONLY FIELDS (Visible when isLogin is false) */}
          {!isLogin && (
            <>
              {/* Full Name */}
              <input 
                type="text" 
                placeholder="Full Name" 
                required 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              {/* Preferred Language */}
              <select 
                required
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="">Select Preferred Language</option>
                <option value="en">English</option>
                <option value="hi">Hindi</option>
                <option value="mr">Marathi</option>
                {/* Add all relevant languages */}
              </select>
              {/* State (Location) */}
              <select 
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
              >
                <option value="">Select Your State (राज्य)</option>
                <option value="UP">Uttar Pradesh</option>
                <option value="MH">Maharashtra</option>
                <option value="PB">Punjab</option>
                {/* Add all relevant Indian states here */}
              </select>
              {/* Primary Crop */}
              <select 
                required
                value={primaryCrop}
                onChange={(e) => setPrimaryCrop(e.target.value)}
              >
                <option value="">Select Primary Crop (मुख्य फ़सल)</option>
                <option value="WHEAT">Wheat (गेहूँ)</option>
                <option value="RICE">Rice (चावल)</option>
                <option value="SUGARCANE">Sugarcane (गन्ना)</option>
                {/* Add common crops here */}
              </select>
            </>
          )}
          {/* ⭐️ END OF SIGNUP ONLY FIELDS */}

          {/* Email / Phone Number (Visible in BOTH views) */}
          {/* 🚨 FIX: Changed type to "text" to avoid automatic email validation error on phone numbers */}
          <input 
            type="text" 
            placeholder="Email Address or Phone Number" /* Updated placeholder for clarity */
            required 
            value={loginIdentifier} /* State variable name updated */
            onChange={(e) => setLoginIdentifier(e.target.value)} /* State function name updated */
          />

          {/* Password (Visible in BOTH views) */}
          <input 
            type="password" 
            placeholder="Password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          {/* Submit Button text changes based on view */}
          <button type="submit">
            {isLogin ? 'Login' : 'Signup'}
          </button>
        </form>

        {/* Toggle link (Visible in BOTH views) */}
        <p>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button 
            className="toggle-button" 
            type="button" 
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Signup' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginSignupForm;