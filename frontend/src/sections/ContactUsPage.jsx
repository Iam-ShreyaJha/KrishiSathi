// src/sections/ContactUsPage.jsx

import React, { useState } from 'react'; 
// Components ko parent folder se import karna
import Header from '../components/Header';
import Footer from '../components/Footer';
// CSS ko src folder se import karna (Jahan index.css hai)
import '../index.css'; 

// --- Sub-Components: GetInTouchHeader ---
const GetInTouchHeader = ({ backgroundImage }) => (
    <section 
        className="get-in-touch-header" 
        style={{ backgroundImage: `url(${backgroundImage})` }}
    >
        <h1>Get in Touch</h1>
        <p>Have questions or need support? Contact us today and our team will assist you promptly with all your agricultural technology needs.</p>
    </section>
);

// --- Sub-Components: ContactInfoBoxes ---
const ContactInfoBoxes = () => (
    <section className="contact-info-section">
        <div className="contact-box location-box">
            <div className="icon">📍</div>
            <h3>Our Location</h3>
            <p>IMS Engineering College, opposite NH-24,</p>
            <p>Ghaziabad, Uttar Pradesh, India</p>
        </div>
        <div className="contact-box email-box">
            <div className="icon">✉️</div>
            <h3>Email Address</h3>
            <p>info@krishisathi.com</p>
        </div>
    </section>
);

// --- Sub-Components: ContactForm ---
const ContactForm = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Implement actual server-side submission logic here
        alert('Message sent successfully!');
    };

    return (
        <section className="contact-form-section">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="tel" placeholder="Mobile Number" />
                <input type="text" placeholder="Location" />
                
                <select defaultValue="" required>
                    <option value="" disabled>Select Purpose</option>
                    <option>General Inquiry</option>
                    <option>Support</option>
                    <option>Partnership</option>
                </select>
                
                <textarea placeholder="Description / Message" rows="5" required></textarea>
                
                <div className="captcha-placeholder">
                    <input type="checkbox" id="robot-check" required />
                    <label htmlFor="robot-check">I'm not a robot</label>
                </div>

                <button type="submit">Send Message</button>
            </form>
        </section>
    );
};

// --- Sub-Components: FAQItem ---
const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false); 

    return (
        <div className="faq-item">
            <button className="faq-question" onClick={() => setIsOpen(!isOpen)}>
                {question}
                <span className={`arrow ${isOpen ? 'open' : ''}`}>&#9660;</span> 
            </button>
            {/* Answer is shown only when isOpen is true */}
            {isOpen && <div className="faq-answer">{answer}</div>}
        </div>
    );
};

// --- Sub-Components: FAQSection ---
const FAQSection = () => {
    const faqs = [
        { q: "What is KrishiSathi, and how does it help farmers?", a: "KrishiSathi is a user-friendly platform that leverages artificial intelligence to assist farmers by predicting crop yields and market prices, diagnosing crop diseases from images, and providing real-time agricultural advice and government scheme updates in multiple regional languages." },
        { q: "How does KrishiSathi detect crop diseases?", a: "KrishiSathi uses advanced Convolutional Neural Networks (CNNs) to analyze photos of crops uploaded by farmers, enabling early and accurate detection of diseases and helping select the best treatment strategies." },
        { q: "In which languages can farmers interact with KrishiSathi?", a: "Farmers can communicate with KrishiSathi in several regional languages through both text and voice interfaces, ensuring ease of use and inclusivity for users with different levels of digital literacy." },
        { q: "How accurate are KrishiSathi's predictions for crop yields and market prices?", a: "KrishiSathi achieves up to 87% accuracy in crop yield predictions and 92% accuracy in disease identification, with its market trend forecasts powered by state-of-the-art AI models such as LSTM, ensuring reliable support for farmers." },
        { q: "What makes KrishiSathi unique compared to other agricultural tools?", a: "Unlike existing solutions, KrishiSathi unifies predictive analytics, image-based diagnostics, and multilingual support within a single platform, making it accessible, comprehensive, and highly valuable for smallholder and medium-scale farmers across various regions." }
    ];

    return (
        <section className="faq-container">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
                {faqs.map((faq, index) => (
                    <FAQItem key={index} question={faq.q} answer={faq.a} />
                ))}
            </div>
        </section>
    );
};


// --- Main Contact Us Page Component ---
const ContactUsPage = () => {
    // 🛑 Final Image Path Fix: Assumes connectwithus.png is directly in the 'public' folder.
    const backgroundImagePath = '/connectwithus.png'; 

    return (
        <div className="contact-us-page">
            {/* Header and Footer are rendered here as per your App.jsx structure */}
            <Header /> 
            <main>
                <GetInTouchHeader backgroundImage={backgroundImagePath} />
                <ContactInfoBoxes />
                <ContactForm />
                <FAQSection />
            </main>
            
        </div>
    );
};

export default ContactUsPage;